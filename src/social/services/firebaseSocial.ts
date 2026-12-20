import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { get, onValue, ref, runTransaction, set, update } from 'firebase/database';
import { ADMIN_EMAIL, auth, db } from '../../firebase';
import {
  type CallSession,
  type FirebaseDbUsageStats,
  type FriendRequest,
  type LangCode,
  type SocialChat,
  type SocialComment,
  type SocialMessage,
  type SocialNotification,
  type SocialPost,
  type SocialReport,
  type SocialStory,
  type SocialUser,
  type StorageQuotaState,
  type SystemSettings,
  FIREBASE_AUTO_CLEAN_THRESHOLD,
  FIREBASE_RTDB_LIMIT_BYTES,
  QUOTA_LOCK_BYTES,
  SOCIAL_ADMIN_EMAIL,
  canAccessChat,
  isChatMember,
  isPhantomDmChat,
  isPhantomGuestUser,
  isValidRealUid,
  normalizeUsername,
} from '../core/socialCore';
import { sqliteStore } from '../db/sqliteStore';

export { auth, ADMIN_EMAIL };

export function isSocialAdmin(user: SocialUser | null, fbUser: User | null): boolean {
  const email = (fbUser?.email || user?.email || '').trim().toLowerCase();
  return email === SOCIAL_ADMIN_EMAIL;
}

export function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return '';
  if (digits.startsWith('00964')) return '0' + digits.slice(5);
  if (digits.startsWith('964') && digits.length >= 12) return '0' + digits.slice(3);
  return digits;
}

export function formatFriendlyAuthError(err: unknown, lang: LangCode = 'ckb'): string {
  const raw = err instanceof Error ? err.message : String(err || '');
  const codeMatch = raw.match(/auth\/[a-z0-9-]+/i);
  const code = codeMatch ? codeMatch[0].toLowerCase() : '';

  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return lang === 'en'
      ? 'Incorrect username/phone/email or password.'
      : lang === 'ar'
        ? 'اسم المستخدم أو كلمة المرور غير صحيحة.'
        : 'یوزەرنەیم / ژمارە یان وشەی نهێنی هەڵەیە.';
  }
  if (code === 'auth/email-already-in-use') {
    return lang === 'en'
      ? 'This account is already registered. Try signing in.'
      : lang === 'ar'
        ? 'هذا الحساب مسجل مسبقاً، قم بتسجيل الدخول.'
        : 'ئەم هەژمارە پێشتر تۆمارکراوە، تکایە چوونەژوورەوە بەکاربهێنە.';
  }
  if (code === 'auth/weak-password') {
    return lang === 'en'
      ? 'Password must be at least 6 characters.'
      : lang === 'ar'
        ? 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.'
        : 'وشەی نهێنی دەبێت لانیکەم ٦ پیت یان ژمارە بێت.';
  }
  if (code === 'auth/invalid-email') {
    return lang === 'en'
      ? 'Please enter a valid username, phone number, or email.'
      : lang === 'ar'
        ? 'يرجى إدخال اسم مستخدم أو رقم هاتف أو بريد صحيح.'
        : 'تکایە یوزەرنەیم، ژمارەی مۆبایل یان ئیمێڵێکی دروست بنووسە.';
  }
  if (code === 'auth/too-many-requests') {
    return lang === 'en'
      ? 'Too many failed attempts. Please wait a moment and try again.'
      : lang === 'ar'
        ? 'محاولات كثيرة جداً، يرجى الانتظار قليلاً.'
        : 'هەوڵی هەڵەی زۆر درا، تکایە کەمێک چاوەڕێ بکە.';
  }
  if (code === 'auth/network-request-failed') {
    return lang === 'en'
      ? 'No internet connection for sign in.'
      : lang === 'ar'
        ? 'لا يوجد اتصال بالإنترنت لتسجيل الدخول.'
        : 'هێڵی ئینتەرنێت نییە بۆ چوونەژوورەوە.';
  }
  return raw;
}

function buildSyntheticEmail(username: string, phone: string): string {
  if (phone) return `p_${phone}@kuchat.ayoubi.site`;
  return `u_${username}@kuchat.ayoubi.site`;
}

async function resolveIdentifierToAuthEmail(identifierRaw: string): Promise<string> {
  const trimmed = identifierRaw.trim();
  if (!trimmed) throw new Error('auth/invalid-email');

  if (trimmed.includes('@') && !trimmed.startsWith('@')) {
    return trimmed.toLowerCase();
  }

  const digits = normalizePhoneDigits(trimmed);
  const cleanUser = normalizeUsername(trimmed);

  if (db && (typeof navigator === 'undefined' || navigator.onLine)) {
    try {
      if (digits.length >= 8) {
        const phoneSnap = await get(ref(db, `kuchat/auth_lookup/phone_${digits}`));
        if (phoneSnap.exists() && phoneSnap.val()) return String(phoneSnap.val());
      }
      if (cleanUser) {
        const userLook = await get(ref(db, `kuchat/auth_lookup/user_${cleanUser}`));
        if (userLook.exists() && userLook.val()) return String(userLook.val());
      }
    } catch {
      // fall through to deterministic fallback
    }
  }

  if (digits.length >= 8 && /^[+\d\s-]+$/.test(trimmed)) {
    return `p_${digits}@kuchat.ayoubi.site`;
  }
  if (cleanUser) {
    return `u_${cleanUser}@kuchat.ayoubi.site`;
  }
  throw new Error('auth/invalid-email');
}

export async function signInKuchatAccount(identifier: string, password: string): Promise<User> {
  if (!auth) throw new Error('Firebase Auth unavailable');
  const authEmail = await resolveIdentifierToAuthEmail(identifier);
  const cred = await signInWithEmailAndPassword(auth, authEmail, password);
  return cred.user;
}

export async function registerKuchatAccount(params: {
  displayName: string;
  username: string;
  contact: string; // email OR phone number (optional if username only)
  password: string;
}): Promise<{ fbUser: User; profile: SocialUser }> {
  if (!auth) throw new Error('Firebase Auth unavailable');

  const cleanHandle = normalizeUsername(params.username);
  if (!cleanHandle || cleanHandle.length < 2) {
    throw new Error('یوزەرنەیم دەبێت لانیکەم ٢ پیتی ئینگلیزی بێت (نموونە: amin_rst)');
  }
  if (params.password.length < 6) {
    throw new Error('auth/weak-password');
  }

  const contact = params.contact.trim();
  const isRealEmail = contact.includes('@') && contact.includes('.');
  const phoneDigits = !isRealEmail ? normalizePhoneDigits(contact) : '';
  const authEmail = isRealEmail ? contact.toLowerCase() : buildSyntheticEmail(cleanHandle, phoneDigits);

  // Check if username already taken in RTDB
  if (db && (typeof navigator === 'undefined' || navigator.onLine)) {
    try {
      const takenSnap = await get(ref(db, `kuchat/usernames/${cleanHandle}`));
      if (takenSnap.exists()) {
        throw new Error('ئەم یوزەرنەیمە (@' + cleanHandle + ') پێشتر گیراوە، دانەیەکی تر هەڵبژێرە.');
      }
    } catch (err) {
      if (err instanceof Error && err.message.includes('گیراوە')) throw err;
    }
  }

  const cred = await createUserWithEmailAndPassword(auth, authEmail, params.password);
  try {
    await updateProfile(cred.user, { displayName: params.displayName.trim() });
  } catch {}

  const now = Date.now();
  const profile: SocialUser = {
    uid: cred.user.uid,
    username: cleanHandle,
    displayName: params.displayName.trim(),
    email: isRealEmail ? authEmail : undefined,
    phone: phoneDigits || undefined,
    bio: '',
    isAdmin: isSocialAdmin(null, cred.user),
    createdAt: now,
    lastSeenAt: now,
    updatedAt: now,
    version: 1,
  };

  sqliteStore.upsertUser(profile);
  sqliteStore.setMeta('active_uid', profile.uid);

  if (db) {
    await pushUserRemote(profile);
    await set(ref(db, `kuchat/auth_lookup/user_${cleanHandle}`), authEmail);
    if (phoneDigits.length >= 8) {
      await set(ref(db, `kuchat/auth_lookup/phone_${phoneDigits}`), authEmail);
    }
  }

  return { fbUser: cred.user, profile };
}

export async function resetKuchatPassword(email: string): Promise<void> {
  if (!auth) throw new Error('Firebase Auth unavailable');
  await sendPasswordResetEmail(auth, email.trim().toLowerCase());
}

export async function fetchRemoteUserByUid(uid: string): Promise<SocialUser | null> {
  if (!db || !uid || uid === 'boot_user' || uid.startsWith('usr_')) return null;
  try {
    const snap = await get(ref(db, `kuchat/users/${uid}`));
    if (!snap.exists()) return null;
    const raw = snap.val() as SocialUser;
    if (!raw || typeof raw !== 'object') return null;
    const user: SocialUser = { ...raw, uid };
    if (isPhantomGuestUser(user)) return null;
    sqliteStore.upsertUser(user, true);
    return user;
  } catch {
    return null;
  }
}

export async function syncAuthLookupRemote(
  username: string,
  phone?: string,
  authEmail?: string | null
): Promise<void> {
  if (!db || !authEmail) return;
  const cleanHandle = normalizeUsername(username);
  const phoneDigits = phone ? normalizePhoneDigits(phone) : '';
  try {
    if (cleanHandle) {
      await set(ref(db, `kuchat/auth_lookup/user_${cleanHandle}`), authEmail.toLowerCase());
    }
    if (phoneDigits.length >= 8) {
      await set(ref(db, `kuchat/auth_lookup/phone_${phoneDigits}`), authEmail.toLowerCase());
    }
  } catch {
    // ignore offline errors
  }
}

export async function signOutFirebaseUser(): Promise<void> {
  if (!auth) return;
  try {
    await signOut(auth);
  } catch {
    // ignore offline signout error
  }
}

export function subscribeFirebaseAuth(cb: (user: User | null) => void): () => void {
  if (!auth) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, cb);
}

// ---------- REMOTE RTDB WRITES (called by Outbox / Online actions) ----------

export async function pushUserRemote(user: SocialUser): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  if (isPhantomGuestUser(user)) return;
  const cleanHandle = normalizeUsername(user.username || user.displayName || user.uid);
  const payload = {
    uid: user.uid,
    username: cleanHandle,
    displayName: user.displayName,
    email: user.email || '',
    phone: user.phone || '',
    bio: user.bio || '',
    avatarUrl: user.avatarUrl || '',
    isAdmin: Boolean(user.isAdmin),
    blocked: Boolean(user.blocked),
    bannedUntil: Number(user.bannedUntil) || 0,
    banReason: user.banReason || '',
    verified: Boolean(user.verified),
    isPlus: Boolean(user.isPlus),
    frameStyle: user.frameStyle || 'none',
    badgeStyle: user.badgeStyle || 'check',
    ghostMode: Boolean(user.ghostMode),
    friendsOnlyMessages: Boolean(user.friendsOnlyMessages),
    moodStatus: user.moodStatus || '',
    chatWallpaper: user.chatWallpaper || 'default',
    snapStreak: Number(user.snapStreak) || 0,
    followersCount: Number(user.followersCount) || 0,
    followingCount: Number(user.followingCount) || 0,
    statusNote: user.statusNote || '',
    statusNoteUpdatedAt: Number(user.statusNoteUpdatedAt) || 0,
    createdAt: Number(user.createdAt) || Number(user.updatedAt) || Date.now(),
    lastSeenAt: user.lastSeenAt || Date.now(),
    updatedAt: user.updatedAt || Date.now(),
    version: user.version || 1,
  };
  await set(ref(db, `kuchat/users/${user.uid}`), payload);
  if (cleanHandle) {
    await set(ref(db, `kuchat/usernames/${cleanHandle}`), user.uid);
  }
}

export async function deleteUserAccountRemote(user: SocialUser): Promise<void> {
  if (!user.uid) return;
  sqliteStore.deleteUserLocal(user.uid);
  if (!db) return;
  const cleanHandle = normalizeUsername(user.username || user.displayName || user.uid);
  const phoneDigits = user.phone ? normalizePhoneDigits(user.phone) : '';
  await set(ref(db, `kuchat/users/${user.uid}`), null);
  if (cleanHandle) {
    await set(ref(db, `kuchat/usernames/${cleanHandle}`), null);
    await set(ref(db, `kuchat/auth_lookup/user_${cleanHandle}`), null);
  }
  if (phoneDigits.length >= 8) {
    await set(ref(db, `kuchat/auth_lookup/phone_${phoneDigits}`), null);
  }
  await set(ref(db, `kuchat/notifications/${user.uid}`), null);
  await set(ref(db, `kuchat/friend_requests/${user.uid}`), null);
}

export async function toggleFollowRemote(followerUid: string, targetUid: string, following: boolean): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  const followRef = ref(db, `kuchat/follows/${followerUid}/${targetUid}`);
  await set(followRef, following ? true : null);
  const delta = following ? 1 : -1;
  await runTransaction(ref(db, `kuchat/users/${targetUid}/followersCount`), (c) => Math.max(0, (Number(c) || 0) + delta));
  await runTransaction(ref(db, `kuchat/users/${followerUid}/followingCount`), (c) => Math.max(0, (Number(c) || 0) + delta));
}

export async function pushPostRemote(post: SocialPost): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  const postRef = ref(db, `kuchat/posts/${post.id}`);

  let existing: Partial<SocialPost> | null = null;
  try {
    const snap = await get(postRef);
    if (snap.exists()) {
      existing = snap.val() as Partial<SocialPost>;
      if ((Number(existing.version) || 0) > post.version) return;
      if (
        (Number(existing.version) || 0) === post.version &&
        (Number(existing.updatedAt) || 0) > post.updatedAt
      ) {
        return;
      }
    }
  } catch {
    // proceed with write
  }

  await set(postRef, {
    id: post.id,
    clientId: post.clientId,
    authorUid: post.authorUid,
    authorUsername: post.authorUsername,
    authorName: post.authorName,
    authorAvatar: post.authorAvatar || '',
    text: post.text || '',
    mediaKind: post.mediaKind || 'none',
    mediaUrl: post.mediaUrl || '',
    mediaMime: post.mediaMime || '',
    mediaSizeBytes: post.mediaSizeBytes || 0,
    likesCount: existing?.likesCount ?? post.likesCount ?? 0,
    commentsCount: existing?.commentsCount ?? post.commentsCount ?? 0,
    viewsCount: existing?.viewsCount ?? post.viewsCount ?? 0,
    bgTheme: post.bgTheme || 'none',
    pinned: Boolean(post.pinned),
    feeling: post.feeling || '',
    location: post.location || '',
    editedAt: post.editedAt || 0,
    repostOf: post.repostOf || null,
    reactions: post.reactions || {},
    poll: post.poll || null,
    mentions: post.mentions || [],
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    version: post.version,
    deleted: Boolean(post.deleted),
  });
}

export async function deletePostRemote(postId: string): Promise<void> {
  if (!db || !postId) return;
  await set(ref(db, `kuchat/posts/${postId}`), null);
  await set(ref(db, `kuchat/post_comments/${postId}`), null);
}

export async function pushCommentRemote(comment: SocialComment): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  await set(ref(db, `kuchat/post_comments/${comment.postId}/${comment.id}`), {
    id: comment.id,
    clientId: comment.clientId,
    postId: comment.postId,
    authorUid: comment.authorUid,
    authorUsername: comment.authorUsername,
    authorName: comment.authorName,
    text: comment.text,
    createdAt: comment.createdAt,
    updatedAt: comment.updatedAt,
    version: comment.version,
    deleted: Boolean(comment.deleted),
  });
  await runTransaction(ref(db, `kuchat/posts/${comment.postId}/commentsCount`), (c) => (Number(c) || 0) + 1);
}

export async function togglePostLikeRemote(postId: string, delta: number): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  await runTransaction(ref(db, `kuchat/posts/${postId}/likesCount`), (c) => Math.max(0, (Number(c) || 0) + delta));
}

export async function incrementPostViewRemote(postId: string): Promise<void> {
  if (!db || !postId) return;
  try {
    await runTransaction(ref(db, `kuchat/posts/${postId}/viewsCount`), (c) => (Number(c) || 0) + 1);
  } catch {
    // ignore offline errors
  }
}

export async function fetchRemotePostById(postId: string): Promise<SocialPost | null> {
  if (!db || !postId) return null;
  try {
    const snap = await get(ref(db, `kuchat/posts/${postId}`));
    if (!snap.exists()) return null;
    const raw = snap.val() as Partial<SocialPost>;
    if (!raw || raw.deleted) return null;
    return {
      ...(raw as SocialPost),
      id: postId,
      clientId: raw.clientId || postId,
      mentions: Array.isArray(raw.mentions) ? raw.mentions : [],
      syncStatus: 'synced',
    };
  } catch {
    return null;
  }
}

export async function sendFriendRequestRemote(from: SocialUser, toUid: string): Promise<void> {
  if (!db || !toUid || from.uid === toUid) return;
  const now = Date.now();
  const reqObj: FriendRequest = {
    id: `${from.uid}_${toUid}`,
    fromUid: from.uid,
    fromUsername: from.username,
    fromName: from.displayName,
    fromAvatar: from.avatarUrl || '',
    toUid,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };
  await set(ref(db, `kuchat/friend_requests/${toUid}/${from.uid}`), reqObj);
  await pushNotificationRemote({
    id: `frq_${now}_${from.uid.slice(0, 6)}`,
    recipientUid: toUid,
    kind: 'friend_request',
    title: `${from.displayName} داواکاری هاوڕێیەتی بۆ ناردیت`,
    body: `@${from.username}`,
    actorUid: from.uid,
    actorName: from.displayName,
    actorAvatar: from.avatarUrl || '',
    read: false,
    createdAt: now,
  });
}

export async function respondFriendRequestRemote(
  toUid: string,
  fromUid: string,
  action: 'accepted' | 'rejected',
  responder?: SocialUser
): Promise<void> {
  if (!db || !toUid || !fromUid) return;
  if (action === 'rejected') {
    await set(ref(db, `kuchat/friend_requests/${toUid}/${fromUid}`), null);
    return;
  }
  const now = Date.now();
  await update(ref(db, `kuchat/friend_requests/${toUid}/${fromUid}`), {
    status: 'accepted',
    updatedAt: now,
  });
  await set(ref(db, `kuchat/friends/${toUid}/${fromUid}`), true);
  await set(ref(db, `kuchat/friends/${fromUid}/${toUid}`), true);
  await toggleFollowRemote(toUid, fromUid, true);
  await toggleFollowRemote(fromUid, toUid, true);
  if (responder) {
    await pushNotificationRemote({
      id: `fra_${now}_${toUid.slice(0, 6)}`,
      recipientUid: fromUid,
      kind: 'friend_request',
      title: `${responder.displayName} داواکاری هاوڕێیەتییەکەتی پەسەندکرد ✓`,
      body: `@${responder.username} · ئێستا دەتوانن نامە بۆ یەکتر بنێرن`,
      actorUid: responder.uid,
      actorName: responder.displayName,
      actorAvatar: responder.avatarUrl || '',
      read: false,
      createdAt: now,
    });
  }
}

export function subscribeFriends(currentUid: string, cb: (friendUids: string[]) => void): () => void {
  if (!db || !currentUid) {
    cb([]);
    return () => {};
  }
  try {
    return onValue(
      ref(db, `kuchat/friends/${currentUid}`),
      (snap) => {
        const val = snap.val() as Record<string, boolean> | null;
        if (!val) {
          cb([]);
          return;
        }
        cb(
          Object.entries(val)
            .filter(([, ok]) => Boolean(ok))
            .map(([uid]) => uid)
        );
      },
      () => cb([])
    );
  } catch {
    return () => {};
  }
}

export async function checkUsersAreFriendsRemote(uidA: string, uidB: string): Promise<boolean> {
  if (!db || !uidA || !uidB || uidA === uidB) return true;
  try {
    const friendSnap = await get(ref(db, `kuchat/friends/${uidA}/${uidB}`));
    if (friendSnap.exists() && Boolean(friendSnap.val())) return true;
    const [f1, f2] = await Promise.all([
      get(ref(db, `kuchat/follows/${uidA}/${uidB}`)),
      get(ref(db, `kuchat/follows/${uidB}/${uidA}`)),
    ]);
    return Boolean(f1.exists() && f1.val() && f2.exists() && f2.val());
  } catch {
    return false;
  }
}

export function subscribeFriendRequests(
  currentUid: string,
  cb: (requests: FriendRequest[]) => void
): () => void {
  if (!db || !currentUid) {
    cb([]);
    return () => {};
  }
  try {
    return onValue(
      ref(db, `kuchat/friend_requests/${currentUid}`),
      (snap) => {
        const val = snap.val() as Record<string, FriendRequest> | null;
        if (!val) {
          cb([]);
          return;
        }
        const list = Object.values(val)
          .filter((r) => r && r.status === 'pending')
          .sort((a, b) => b.createdAt - a.createdAt);
        cb(list);
      },
      () => cb([])
    );
  } catch {
    return () => {};
  }
}

export async function pushStoryRemote(story: SocialStory): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  await set(ref(db, `kuchat/stories/${story.id}`), {
    id: story.id,
    clientId: story.clientId,
    authorUid: story.authorUid,
    authorUsername: story.authorUsername,
    authorName: story.authorName,
    authorAvatar: story.authorAvatar || '',
    caption: story.caption || '',
    mediaKind: story.mediaKind || 'none',
    mediaUrl: story.mediaUrl || '',
    mediaSizeBytes: story.mediaSizeBytes || 0,
    bgGradient: story.bgGradient || '',
    stickerText: story.stickerText || '',
    viewerUids: story.viewerUids || [],
    createdAt: story.createdAt,
    expiresAt: story.expiresAt,
    updatedAt: story.updatedAt,
    version: story.version,
    deleted: Boolean(story.deleted),
  });
}

export async function deleteStoryRemote(storyId: string): Promise<void> {
  if (!db || !storyId) return;
  await set(ref(db, `kuchat/stories/${storyId}`), null);
}

function buildUidBoolMap(uids?: string[]): Record<string, true> {
  const map: Record<string, true> = {};
  if (!Array.isArray(uids)) return map;
  uids.forEach((uid) => {
    if (isValidRealUid(uid)) map[uid] = true;
  });
  return map;
}

export async function pushChatRemote(chat: SocialChat): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  if (isPhantomDmChat(chat)) return;
  const cleanHandle = normalizeUsername(chat.handle || chat.title || chat.id);
  const inviteCode = (chat.inviteCode || '').trim().toUpperCase();
  const memberUids = Array.from(new Set((chat.memberUids || []).filter(isValidRealUid)));
  const adminUids = Array.from(new Set((chat.adminUids || []).filter(isValidRealUid)));
  const bannedUids = Array.from(new Set((chat.bannedUids || []).filter(isValidRealUid)));
  const pendingJoinUids = Array.from(
    new Set((chat.pendingJoinUids || []).filter((id) => isValidRealUid(id) && !memberUids.includes(id)))
  );
  if (chat.kind === 'dm' && memberUids.length !== 2) return;

  const memberMap = buildUidBoolMap(memberUids);
  const adminMap = buildUidBoolMap([chat.createdBy, ...adminUids]);
  const bannedMap = buildUidBoolMap(bannedUids);
  const pendingJoinMap = buildUidBoolMap(pendingJoinUids);

  // Track removed members so user_chats index stays accurate
  let prevMembers: string[] = [];
  try {
    const prevSnap = await get(ref(db, `kuchat/chats/${chat.id}/memberUids`));
    if (prevSnap.exists() && Array.isArray(prevSnap.val())) {
      prevMembers = (prevSnap.val() as string[]).filter(isValidRealUid);
    }
  } catch {
    // ignore read error
  }

  await set(ref(db, `kuchat/chats/${chat.id}`), {
    id: chat.id,
    clientId: chat.clientId,
    kind: chat.kind,
    title: chat.title,
    handle: cleanHandle,
    description: chat.description || '',
    avatarUrl: chat.avatarUrl || '',
    createdBy: chat.createdBy,
    memberUids,
    memberMap,
    adminUids,
    adminMap,
    bannedUids,
    bannedMap,
    pendingJoinUids,
    pendingJoinMap,
    isPrivate: Boolean(chat.isPrivate),
    inviteCode,
    pinnedMessageId: chat.pinnedMessageId || '',
    lastMessagePreview: chat.lastMessagePreview || '',
    lastMessageAt: chat.lastMessageAt || Date.now(),
    updatedAt: chat.updatedAt,
    version: chat.version,
  });

  // Sync per-user chat index (best effort)
  const indexUpdates: Record<string, true | null> = {};
  memberUids.forEach((uid) => {
    indexUpdates[`kuchat/user_chats/${uid}/${chat.id}`] = true;
  });
  prevMembers.forEach((uid) => {
    if (!memberUids.includes(uid)) {
      indexUpdates[`kuchat/user_chats/${uid}/${chat.id}`] = null;
    }
  });
  if (Object.keys(indexUpdates).length > 0) {
    try {
      await update(ref(db), indexUpdates);
    } catch {
      // ignore if user_chats rules reject writing peer index
    }
  }

  if (chat.kind !== 'dm') {
    if (cleanHandle) {
      await set(ref(db, `kuchat/chat_handles/${cleanHandle}`), chat.id);
    }
    if (inviteCode) {
      await set(ref(db, `kuchat/chat_invites/${inviteCode}`), chat.id);
    }
  }
}

export async function joinChatRemote(chatId: string, uid: string): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  if (!isValidRealUid(uid)) return;

  // Enforce Private group & Ban rules before joining
  const snap = await get(ref(db, `kuchat/chats/${chatId}`));
  if (!snap.exists()) throw new Error('گروپ نەدۆزرایەوە');
  const raw = snap.val() as Partial<SocialChat>;
  if (raw.kind === 'dm') throw new Error('ناتوانیت بچیتە ناو چاتی تایبەتی خەڵکی تر');
  const banned = Array.isArray(raw.bannedUids) ? raw.bannedUids : [];
  if (banned.includes(uid)) throw new Error('تۆ لەم گروپە باندکراویت');
  const alreadyMember =
    (Array.isArray(raw.memberUids) && raw.memberUids.includes(uid)) ||
    raw.createdBy === uid ||
    (Array.isArray(raw.adminUids) && raw.adminUids.includes(uid));
  if (raw.isPrivate && !alreadyMember) {
    throw new Error('ئەم گروپە تایبەتە — پێویستی بە پەسەندکردنی ئەدمینە');
  }

  await runTransaction(ref(db, `kuchat/chats/${chatId}/memberUids`), (curr) => {
    const arr = Array.isArray(curr) ? (curr as string[]) : [];
    if (!arr.includes(uid)) return [...arr, uid];
    return arr;
  });
  await update(ref(db, `kuchat/chats/${chatId}`), {
    [`memberMap/${uid}`]: true,
    [`pendingJoinMap/${uid}`]: null,
  }).catch(() => {});
  await set(ref(db, `kuchat/user_chats/${uid}/${chatId}`), true).catch(() => {});
}

export async function requestJoinPrivateChatRemote(chatId: string, uid: string): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  if (!isValidRealUid(uid) || !chatId) return;
  await runTransaction(ref(db, `kuchat/chats/${chatId}/pendingJoinUids`), (curr) => {
    const arr = Array.isArray(curr) ? (curr as string[]) : [];
    if (!arr.includes(uid)) return [...arr, uid];
    return arr;
  });
  await set(ref(db, `kuchat/chats/${chatId}/pendingJoinMap/${uid}`), true).catch(() => {});
}

export async function pushMessageRemote(msg: SocialMessage): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  if (!isValidRealUid(msg.senderUid)) return;

  // Verify sender belongs to the chat for DMs and private groups
  try {
    const chatSnap = await get(ref(db, `kuchat/chats/${msg.chatId}`));
    if (chatSnap.exists()) {
      const chatData = chatSnap.val() as Partial<SocialChat>;
      const members = Array.isArray(chatData.memberUids) ? chatData.memberUids : [];
      const fullMeta = {
        kind: chatData.kind || 'group',
        isPrivate: Boolean(chatData.isPrivate),
        createdBy: chatData.createdBy || '',
        memberUids: members,
        adminUids: Array.isArray(chatData.adminUids) ? chatData.adminUids : [],
      };
      if ((fullMeta.kind === 'dm' || fullMeta.isPrivate) && !isChatMember(fullMeta, msg.senderUid)) {
        throw new Error('ڕێگەت پێنادرێت نامە بۆ ئەم چاتە بنێریت');
      }
      if (fullMeta.kind !== 'dm' && Array.isArray(chatData.bannedUids) && chatData.bannedUids.includes(msg.senderUid)) {
        throw new Error('تۆ لەم گروپە باندکراویت');
      }
    }
  } catch (err) {
    if (err instanceof Error && (err.message.includes('ڕێگەت') || err.message.includes('باندکراویت'))) {
      throw err;
    }
  }

  const msgRef = ref(db, `kuchat/messages/${msg.chatId}/${msg.id}`);

  try {
    const snap = await get(msgRef);
    if (snap.exists()) {
      const existing = snap.val() as Partial<SocialMessage>;
      if ((Number(existing.version) || 0) > msg.version) return;
      if (
        (Number(existing.version) || 0) === msg.version &&
        (Number(existing.updatedAt) || 0) > msg.updatedAt
      ) {
        return;
      }
    }
  } catch {
    // proceed with write
  }

  const isDel = Boolean(msg.deleted);
  await set(msgRef, {
    id: msg.id,
    clientId: msg.clientId,
    chatId: msg.chatId,
    senderUid: msg.senderUid,
    senderUsername: msg.senderUsername,
    senderName: msg.senderName,
    text: isDel ? '' : msg.text || '',
    mediaKind: isDel ? 'none' : msg.mediaKind || 'none',
    mediaUrl: isDel ? '' : msg.mediaUrl || '',
    mediaMime: isDel ? '' : msg.mediaMime || '',
    mediaSizeBytes: isDel ? 0 : msg.mediaSizeBytes || 0,
    replyToId: msg.replyToId || '',
    replyToPreview: msg.replyToPreview || '',
    replyToSender: msg.replyToSender || '',
    mentions: msg.mentions || [],
    reactions: isDel ? {} : msg.reactions || {},
    expiresAt: msg.expiresAt || 0,
    editedAt: msg.editedAt || 0,
    deleted: isDel,
    createdAt: msg.createdAt,
    updatedAt: msg.updatedAt,
    version: msg.version,
  });

  await update(ref(db, `kuchat/chats/${msg.chatId}`), {
    lastMessagePreview: isDel ? '' : (msg.text || `[${msg.mediaKind}]`).slice(0, 90),
    lastMessageAt: msg.createdAt,
    updatedAt: Math.max(msg.updatedAt, Date.now()),
  });
}

export async function pushReportRemote(report: SocialReport): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  await set(ref(db, `kuchat/reports/${report.id}`), {
    id: report.id,
    clientId: report.clientId,
    targetType: report.targetType,
    targetId: report.targetId,
    chatId: report.chatId || '',
    targetPreview: report.targetPreview || '',
    reporterUid: report.reporterUid,
    reporterUsername: report.reporterUsername,
    reason: report.reason,
    status: report.status,
    createdAt: report.createdAt,
    updatedAt: report.updatedAt,
    version: report.version,
  });
}

export async function pushNotificationRemote(notif: SocialNotification): Promise<void> {
  if (!db) return;
  try {
    await set(ref(db, `kuchat/notifications/${notif.recipientUid}/${notif.id}`), {
      id: notif.id,
      recipientUid: notif.recipientUid,
      kind: notif.kind,
      title: notif.title,
      body: notif.body,
      actorUid: notif.actorUid || '',
      actorName: notif.actorName || '',
      actorAvatar: notif.actorAvatar || '',
      refChatId: notif.refChatId || '',
      refPostId: notif.refPostId || '',
      read: Boolean(notif.read),
      createdAt: notif.createdAt,
    });
  } catch {
    // ignore offline errors for notifications
  }
}

export async function findRemoteChatByHandle(handle: string): Promise<SocialChat | null> {
  if (!db) return null;
  const clean = normalizeUsername(handle);
  if (!clean) return null;
  try {
    const idSnap = await get(ref(db, `kuchat/chat_handles/${clean}`));
    if (!idSnap.exists()) return null;
    const chatId = String(idSnap.val() || '');
    if (!chatId) return null;
    const chatSnap = await get(ref(db, `kuchat/chats/${chatId}`));
    if (!chatSnap.exists()) return null;
    const raw = chatSnap.val() as Partial<SocialChat>;
    return {
      id: chatId,
      clientId: raw.clientId || chatId,
      kind: raw.kind || 'group',
      title: raw.title || clean,
      handle: raw.handle || clean,
      description: raw.description || '',
      avatarUrl: raw.avatarUrl || '',
      createdBy: raw.createdBy || '',
      memberUids: Array.isArray(raw.memberUids) ? raw.memberUids : [],
      adminUids: Array.isArray(raw.adminUids) ? raw.adminUids : [],
      bannedUids: Array.isArray(raw.bannedUids) ? raw.bannedUids : [],
      pendingJoinUids: Array.isArray(raw.pendingJoinUids) ? raw.pendingJoinUids : [],
      isPrivate: Boolean(raw.isPrivate),
      inviteCode: raw.inviteCode || '',
      lastMessagePreview: raw.lastMessagePreview || '',
      lastMessageAt: Number(raw.lastMessageAt) || 0,
      updatedAt: Number(raw.updatedAt) || Date.now(),
      version: Number(raw.version) || 1,
      syncStatus: 'synced',
    };
  } catch {
    return null;
  }
}

export async function findRemoteChatByInviteCode(code: string): Promise<SocialChat | null> {
  if (!db) return null;
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) return null;
  try {
    const idSnap = await get(ref(db, `kuchat/chat_invites/${cleanCode}`));
    if (!idSnap.exists()) return null;
    const chatId = String(idSnap.val() || '');
    if (!chatId) return null;
    const chatSnap = await get(ref(db, `kuchat/chats/${chatId}`));
    if (!chatSnap.exists()) return null;
    const raw = chatSnap.val() as Partial<SocialChat>;
    return {
      id: chatId,
      clientId: raw.clientId || chatId,
      kind: raw.kind || 'group',
      title: raw.title || cleanCode,
      handle: raw.handle || cleanCode.toLowerCase(),
      description: raw.description || '',
      avatarUrl: raw.avatarUrl || '',
      createdBy: raw.createdBy || '',
      memberUids: Array.isArray(raw.memberUids) ? raw.memberUids : [],
      adminUids: Array.isArray(raw.adminUids) ? raw.adminUids : [],
      bannedUids: Array.isArray(raw.bannedUids) ? raw.bannedUids : [],
      pendingJoinUids: Array.isArray(raw.pendingJoinUids) ? raw.pendingJoinUids : [],
      isPrivate: Boolean(raw.isPrivate),
      inviteCode: raw.inviteCode || cleanCode,
      lastMessagePreview: raw.lastMessagePreview || '',
      lastMessageAt: Number(raw.lastMessageAt) || 0,
      updatedAt: Number(raw.updatedAt) || Date.now(),
      version: Number(raw.version) || 1,
      syncStatus: 'synced',
    };
  } catch {
    return null;
  }
}

export async function findRemoteUserByUsername(username: string): Promise<SocialUser | null> {
  if (!db) return null;
  const clean = normalizeUsername(username);
  if (!clean) return null;
  try {
    const uidSnap = await get(ref(db, `kuchat/usernames/${clean}`));
    if (!uidSnap.exists()) return null;
    const uid = String(uidSnap.val() || '');
    if (!uid) return null;
    const uSnap = await get(ref(db, `kuchat/users/${uid}`));
    if (!uSnap.exists()) return null;
    return uSnap.val() as SocialUser;
  } catch {
    return null;
  }
}

// ---------- REALTIME SUBSCRIPTIONS (hydrate SQLite store cleanly) ----------

export function subscribeKuchatRealtime(
  currentUid: string,
  onQuotaUpdate?: (quota: StorageQuotaState) => void,
  onIncomingCall?: (call: CallSession | null) => void
): () => void {
  if (!db) return () => {};
  const unsubs: Array<() => void> = [];

  try {
    unsubs.push(
      onValue(
        ref(db, 'kuchat/users'),
        (snap) => {
          const val = (snap.val() as Record<string, SocialUser> | null) || {};
          const validRemoteUids = new Set<string>();
          Object.entries(val).forEach(([uid, u]) => {
            if (!u || typeof u !== 'object') return;
            const full: SocialUser = { ...u, uid };
            if (isPhantomGuestUser(full)) {
              if (db && currentUid && currentUid !== 'boot_user' && !currentUid.startsWith('usr_')) {
                void set(ref(db, `kuchat/users/${uid}`), null).catch(() => {});
              }
              sqliteStore.deleteUserLocal(uid);
              return;
            }
            validRemoteUids.add(uid);
            sqliteStore.upsertUser(full, true);
          });
          if (validRemoteUids.size > 0) {
            sqliteStore.listUsers().forEach((lu) => {
              if (lu.uid !== currentUid && !validRemoteUids.has(lu.uid)) {
                sqliteStore.deleteUserLocal(lu.uid);
              }
            });
          }
        },
        () => {}
      )
    );

    unsubs.push(
      onValue(
        ref(db, 'kuchat/posts'),
        (snap) => {
          const val = (snap.val() as Record<string, SocialPost> | null) || {};
          const remoteIds = new Set(Object.keys(val));
          Object.entries(val).forEach(([id, p]) => {
            if (!p || typeof p !== 'object') return;
            if (p.deleted) {
              sqliteStore.deletePostLocal(id);
              return;
            }
            sqliteStore.upsertPost({
              ...p,
              id,
              clientId: p.clientId || id,
              mentions: Array.isArray(p.mentions) ? p.mentions : [],
              syncStatus: 'synced',
            });
          });
          sqliteStore.listPosts(120).forEach((lp) => {
            if (lp.syncStatus === 'synced' && !remoteIds.has(lp.id)) {
              sqliteStore.deletePostLocal(lp.id);
            }
          });
        },
        () => {}
      )
    );

    unsubs.push(
      onValue(
        ref(db, 'kuchat/stories'),
        (snap) => {
          const val = (snap.val() as Record<string, SocialStory> | null) || {};
          const now = Date.now();
          const remoteIds = new Set(Object.keys(val));
          sqliteStore.purgeExpiredStoriesLocal(now);
          Object.entries(val).forEach(([id, s]) => {
            if (!s || typeof s !== 'object') return;
            if (s.deleted || (Number(s.expiresAt) || 0) <= now) {
              sqliteStore.deleteStoryLocal(id);
              if (db) void set(ref(db, `kuchat/stories/${id}`), null).catch(() => {});
              return;
            }
            sqliteStore.upsertStory({
              ...s,
              id,
              clientId: s.clientId || id,
              syncStatus: 'synced',
            });
          });
          sqliteStore.listActiveStories().forEach((ls) => {
            if (ls.syncStatus === 'synced' && !remoteIds.has(ls.id)) {
              sqliteStore.deleteStoryLocal(ls.id);
            }
          });
        },
        () => {}
      )
    );

    const isRealUser = isValidRealUid(currentUid);

    const normalizeRemoteChat = (id: string, c: Partial<SocialChat>): SocialChat => ({
      ...c,
      id,
      clientId: c.clientId || id,
      kind: c.kind || 'group',
      title: c.title || id,
      handle: c.handle || id,
      createdBy: c.createdBy || '',
      memberUids: Array.isArray(c.memberUids) ? c.memberUids : [],
      adminUids: Array.isArray(c.adminUids) ? c.adminUids : [],
      bannedUids: Array.isArray(c.bannedUids) ? c.bannedUids : [],
      pendingJoinUids: Array.isArray(c.pendingJoinUids) ? c.pendingJoinUids : [],
      isPrivate: Boolean(c.isPrivate),
      lastMessageAt: Number(c.lastMessageAt) || 0,
      updatedAt: Number(c.updatedAt) || 0,
      version: Number(c.version) || 1,
      syncStatus: 'synced',
    });

    const ingestChatIfAllowed = (id: string, raw: Partial<SocialChat>, visibleSet?: Set<string>): boolean => {
      if (!raw || typeof raw !== 'object') return false;
      const fullChat = normalizeRemoteChat(id, raw);
      if (isPhantomDmChat(fullChat)) {
        if (db && isRealUser) {
          void set(ref(db, `kuchat/chats/${id}`), null).catch(() => {});
        }
        sqliteStore.deleteChatLocal(id);
        return false;
      }
      // Strict privacy & joined-only enforcement: only store DMs with currentUid and groups/channels currentUid actually joined
      if (!isRealUser || !isChatMember(fullChat, currentUid)) {
        sqliteStore.deleteChatLocal(id);
        return false;
      }
      if (visibleSet) visibleSet.add(id);
      sqliteStore.upsertChat(fullChat);
      return true;
    };

    // Primary indexed subscription (works cleanly with strict per-user RTDB rules)
    const perChatUnsubs = new Map<string, () => void>();
    if (isRealUser && db) {
      unsubs.push(
        onValue(
          ref(db, `kuchat/user_chats/${currentUid}`),
          (snap) => {
            const indexMap = (snap.val() as Record<string, boolean> | null) || {};
            const activeIds = new Set(Object.keys(indexMap).filter((k) => Boolean(indexMap[k])));

            // Remove listeners for chats user left/lost access to
            perChatUnsubs.forEach((unsubFn, cid) => {
              if (!activeIds.has(cid)) {
                unsubFn();
                perChatUnsubs.delete(cid);
                sqliteStore.deleteChatLocal(cid);
              }
            });

            // Attach listeners for each joined chat / DM
            activeIds.forEach((cid) => {
              if (perChatUnsubs.has(cid) || !db) return;
              const ufn = onValue(
                ref(db, `kuchat/chats/${cid}`),
                (cSnap) => {
                  if (!cSnap.exists()) {
                    sqliteStore.deleteChatLocal(cid);
                    return;
                  }
                  ingestChatIfAllowed(cid, cSnap.val() as Partial<SocialChat>);
                },
                () => {
                  sqliteStore.deleteChatLocal(cid);
                }
              );
              perChatUnsubs.set(cid, ufn);
            });
          },
          () => {}
        )
      );
      unsubs.push(() => {
        perChatUnsubs.forEach((u) => {
          try {
            u();
          } catch {}
        });
        perChatUnsubs.clear();
      });
    }

    // Legacy fallback listener (for chats created before user_chats index; ignored gracefully when RTDB rules lock root)
    if (isRealUser) {
      unsubs.push(
        onValue(
          ref(db, 'kuchat/chats'),
          (snap) => {
            const val = (snap.val() as Record<string, SocialChat> | null) || {};
            const visibleRemoteIds = new Set<string>();
            Object.entries(val).forEach(([id, c]) => {
              if (!c || typeof c !== 'object') return;
              ingestChatIfAllowed(id, c, visibleRemoteIds);
            });
            sqliteStore.listChats().forEach((lc) => {
              if (lc.syncStatus === 'synced' && !visibleRemoteIds.has(lc.id) && !perChatUnsubs.has(lc.id)) {
                sqliteStore.deleteChatLocal(lc.id);
              }
            });
            sqliteStore.purgePhantomAndDuplicateData(currentUid);
          },
          () => {}
        )
      );
    }

    unsubs.push(
      onValue(
        ref(db, 'kuchat/reports'),
        (snap) => {
          const val = snap.val() as Record<string, SocialReport> | null;
          if (!val) return;
          Object.entries(val).forEach(([id, r]) => {
            if (!r || typeof r !== 'object') return;
            sqliteStore.upsertReport({ ...r, id, clientId: r.clientId || id, syncStatus: 'synced' });
          });
        },
        () => {}
      )
    );

    if (isRealUser) {
      unsubs.push(
        onValue(
          ref(db, `kuchat/notifications/${currentUid}`),
          (snap) => {
            const val = snap.val() as Record<string, SocialNotification> | null;
            if (!val) return;
            Object.entries(val).forEach(([id, n]) => {
              if (!n || typeof n !== 'object') return;
              sqliteStore.upsertNotification({ ...n, id });
            });
          },
          () => {}
        )
      );
    }

    unsubs.push(
      onValue(
        ref(db, 'kuchat/storage_quota'),
        (snap) => {
          if (!snap.exists()) return;
          const v = snap.val() as Partial<StorageQuotaState>;
          const usedBytes = Number(v.usedBytes) || 0;
          const limitBytes = QUOTA_LOCK_BYTES;
          const manualLock = Boolean(v.manualLock);
          const next: StorageQuotaState = {
            usedBytes,
            limitBytes,
            manualLock,
            locked: manualLock || Boolean(v.locked) || usedBytes >= limitBytes,
            objectCount: Number(v.objectCount) || 0,
            updatedAt: Number(v.updatedAt) || Date.now(),
            source: 'firebase',
          };
          sqliteStore.setCachedQuota(next);
          if (onQuotaUpdate) onQuotaUpdate(next);
        },
        () => {}
      )
    );

    if (onIncomingCall && isRealUser) {
      unsubs.push(
        onValue(
          ref(db, 'kuchat/calls'),
          (snap) => {
            const val = snap.val() as Record<string, CallSession> | null;
            if (!val) {
              onIncomingCall(null);
              return;
            }
            const now = Date.now();
            const active = Object.values(val)
              .filter(
                (c) =>
                  c &&
                  c.status === 'ringing' &&
                  c.callerUid !== currentUid &&
                  now - (Number(c.createdAt) || 0) < 60_000 &&
                  c.calleeUid === currentUid
              )
              .sort((a, b) => b.createdAt - a.createdAt)[0];
            onIncomingCall(active || null);
          },
          () => {}
        )
      );
    }
  } catch {
    // offline safe
  }

  return () => {
    unsubs.forEach((u) => {
      try {
        u();
      } catch {}
    });
  };
}

export function subscribeChatMessagesRealtime(chatId: string, currentUid?: string): () => void {
  if (!db || !chatId || !isValidRealUid(currentUid)) return () => {};
  let cancelled = false;
  let unsub: (() => void) | null = null;

  const attach = () => {
    if (cancelled || !db) return;
    unsub = onValue(
      ref(db, `kuchat/messages/${chatId}`),
      (snap) => {
        if (cancelled) return;
        const val = snap.val() as Record<string, SocialMessage> | null;
        if (!val) return;
        Object.entries(val).forEach(([id, m]) => {
          if (!m || typeof m !== 'object') return;
          sqliteStore.upsertMessage({
            ...m,
            id,
            clientId: m.clientId || id,
            mentions: Array.isArray(m.mentions) ? m.mentions : [],
            syncStatus: 'synced',
          });
        });
      },
      () => {}
    );
  };

  try {
    const localChat = sqliteStore.getChatById(chatId);
    if (localChat) {
      if (!canAccessChat(localChat, currentUid) || !isChatMember(localChat, currentUid)) {
        return () => {};
      }
      attach();
    } else {
      // Verify membership remotely before reading any messages
      void get(ref(db, `kuchat/chats/${chatId}`))
        .then((snap) => {
          if (cancelled || !snap.exists()) return;
          const raw = snap.val() as Partial<SocialChat>;
          const meta = {
            kind: raw.kind || 'group',
            isPrivate: Boolean(raw.isPrivate),
            createdBy: raw.createdBy || '',
            memberUids: Array.isArray(raw.memberUids) ? raw.memberUids : [],
            adminUids: Array.isArray(raw.adminUids) ? raw.adminUids : [],
          };
          if (canAccessChat(meta, currentUid) && isChatMember(meta, currentUid)) {
            attach();
          }
        })
        .catch(() => {});
    }
  } catch {
    return () => {};
  }

  return () => {
    cancelled = true;
    if (unsub) {
      try {
        unsub();
      } catch {}
    }
  };
}

export function subscribePostCommentsRealtime(postId: string): () => void {
  if (!db || !postId) return () => {};
  try {
    return onValue(
      ref(db, `kuchat/post_comments/${postId}`),
      (snap) => {
        const val = snap.val() as Record<string, SocialComment> | null;
        if (!val) return;
        Object.entries(val).forEach(([id, c]) => {
          if (!c || typeof c !== 'object') return;
          sqliteStore.upsertComment({
            ...c,
            id,
            clientId: c.clientId || id,
            syncStatus: 'synced',
          });
        });
      },
      () => {}
    );
  } catch {
    return () => {};
  }
}

function readInlineModeFallback(): boolean {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const v = window.localStorage.getItem('kuchat_inline_db_media');
      if (v === '1') return true;
      if (v === '0') return false;
    }
  } catch {}
  const meta = sqliteStore.getMeta('inline_db_media_mode');
  if (meta === '0') return false;
  return true;
}

function persistInlineModeFallback(enabled: boolean): void {
  const flag = enabled ? '1' : '0';
  sqliteStore.setMeta('inline_db_media_mode', flag);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('kuchat_inline_db_media', flag);
    }
  } catch {}
}

export function getCachedSystemSettings(): SystemSettings {
  const autoCleanRaw = sqliteStore.getMeta('auto_clean_chats_enabled');
  return {
    inlineDbMediaMode: readInlineModeFallback(),
    autoCleanChatsEnabled: autoCleanRaw === '0' ? false : true,
    autoCleanDays: Number(sqliteStore.getMeta('auto_clean_days')) || 7,
    lastChatCleanupAt: Number(sqliteStore.getMeta('last_chat_cleanup_at')) || 0,
    updatedAt: Number(sqliteStore.getMeta('system_settings_updated_at')) || 0,
    updatedBy: sqliteStore.getMeta('system_settings_updated_by') || undefined,
  };
}

export async function pushSystemSettingsRemote(settings: SystemSettings): Promise<void> {
  persistInlineModeFallback(settings.inlineDbMediaMode);
  const autoClean = settings.autoCleanChatsEnabled !== false;
  const cleanDays = Math.max(1, Number(settings.autoCleanDays) || 7);
  const lastCleanup = Number(settings.lastChatCleanupAt) || 0;

  sqliteStore.setMeta('auto_clean_chats_enabled', autoClean ? '1' : '0');
  sqliteStore.setMeta('auto_clean_days', String(cleanDays));
  sqliteStore.setMeta('last_chat_cleanup_at', String(lastCleanup));
  sqliteStore.setMeta('system_settings_updated_at', String(settings.updatedAt));
  if (settings.updatedBy) {
    sqliteStore.setMeta('system_settings_updated_by', settings.updatedBy);
  }
  if (!db) throw new Error('Firebase RTDB offline');
  await set(ref(db, 'kuchat/system_settings'), {
    inlineDbMediaMode: Boolean(settings.inlineDbMediaMode),
    autoCleanChatsEnabled: autoClean,
    autoCleanDays: cleanDays,
    lastChatCleanupAt: lastCleanup,
    updatedAt: settings.updatedAt || Date.now(),
    updatedBy: settings.updatedBy || SOCIAL_ADMIN_EMAIL,
  });
}

export function subscribeSystemSettings(cb: (settings: SystemSettings) => void): () => void {
  cb(getCachedSystemSettings());
  if (!db) return () => {};
  try {
    return onValue(
      ref(db, 'kuchat/system_settings'),
      (snap) => {
        if (!snap.exists()) return;
        const val = snap.val() as Partial<SystemSettings>;
        const next: SystemSettings = {
          inlineDbMediaMode: val.inlineDbMediaMode !== false,
          autoCleanChatsEnabled: val.autoCleanChatsEnabled !== false,
          autoCleanDays: Math.max(1, Number(val.autoCleanDays) || 7),
          lastChatCleanupAt: Number(val.lastChatCleanupAt) || 0,
          updatedAt: Number(val.updatedAt) || Date.now(),
          updatedBy: val.updatedBy || undefined,
        };
        persistInlineModeFallback(next.inlineDbMediaMode);
        sqliteStore.setMeta('auto_clean_chats_enabled', next.autoCleanChatsEnabled ? '1' : '0');
        sqliteStore.setMeta('auto_clean_days', String(next.autoCleanDays));
        sqliteStore.setMeta('last_chat_cleanup_at', String(next.lastChatCleanupAt || 0));
        sqliteStore.setMeta('system_settings_updated_at', String(next.updatedAt));
        if (next.updatedBy) sqliteStore.setMeta('system_settings_updated_by', next.updatedBy);
        cb(next);
      },
      () => {}
    );
  } catch {
    return () => {};
  }
}

function measureUtf8JsonBytes(val: unknown): number {
  if (val === null || val === undefined) return 0;
  try {
    const str = JSON.stringify(val);
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str).length;
    }
    return str.length;
  } catch {
    return 0;
  }
}

export async function measureFirebaseDatabaseUsage(): Promise<FirebaseDbUsageStats> {
  const empty: FirebaseDbUsageStats = {
    totalBytes: 0,
    limitBytes: FIREBASE_RTDB_LIMIT_BYTES,
    postsBytes: 0,
    postsCount: 0,
    postsMediaCount: 0,
    messagesBytes: 0,
    messagesCount: 0,
    messagesMediaCount: 0,
    chatsCount: 0,
    storiesBytes: 0,
    storiesCount: 0,
    usersBytes: 0,
    usersCount: 0,
    measuredAt: Date.now(),
  };
  const rtdb = db;
  if (!rtdb) return empty;

  try {
    const [postsSnap, commentsSnap, messagesSnap, chatsSnap, storiesSnap, usersSnap, notifsSnap] = await Promise.all([
      get(ref(rtdb, 'kuchat/posts')),
      get(ref(rtdb, 'kuchat/post_comments')),
      get(ref(rtdb, 'kuchat/messages')),
      get(ref(rtdb, 'kuchat/chats')),
      get(ref(rtdb, 'kuchat/stories')),
      get(ref(rtdb, 'kuchat/users')),
      get(ref(rtdb, 'kuchat/notifications')),
    ]);

    const postsVal = postsSnap.exists() ? (postsSnap.val() as Record<string, Partial<SocialPost>>) : {};
    const commentsVal = commentsSnap.exists() ? commentsSnap.val() : null;
    const messagesVal = messagesSnap.exists()
      ? (messagesSnap.val() as Record<string, Record<string, Partial<SocialMessage>>>)
      : {};
    const chatsVal = chatsSnap.exists() ? (chatsSnap.val() as Record<string, Partial<SocialChat>>) : {};
    const storiesVal = storiesSnap.exists() ? (storiesSnap.val() as Record<string, Partial<SocialStory>>) : {};
    const usersVal = usersSnap.exists() ? (usersSnap.val() as Record<string, Partial<SocialUser>>) : {};
    const notifsVal = notifsSnap.exists() ? notifsSnap.val() : null;

    const postsList = Object.values(postsVal || {});
    const postsMediaCount = postsList.filter((p) => p && !p.deleted && Boolean(p.mediaUrl)).length;

    let messagesCount = 0;
    let messagesMediaCount = 0;
    Object.values(messagesVal || {}).forEach((bucket) => {
      if (!bucket || typeof bucket !== 'object') return;
      Object.values(bucket).forEach((m) => {
        if (!m) return;
        messagesCount++;
        if (!m.deleted && m.mediaUrl) messagesMediaCount++;
      });
    });

    const postsBytes = measureUtf8JsonBytes(postsVal) + measureUtf8JsonBytes(commentsVal);
    const messagesBytes = measureUtf8JsonBytes(messagesVal) + measureUtf8JsonBytes(chatsVal);
    const storiesBytes = measureUtf8JsonBytes(storiesVal);
    const usersBytes = measureUtf8JsonBytes(usersVal) + measureUtf8JsonBytes(notifsVal);
    const totalBytes = postsBytes + messagesBytes + storiesBytes + usersBytes;

    return {
      totalBytes,
      limitBytes: FIREBASE_RTDB_LIMIT_BYTES,
      postsBytes,
      postsCount: postsList.length,
      postsMediaCount,
      messagesBytes,
      messagesCount,
      messagesMediaCount,
      chatsCount: Object.keys(chatsVal || {}).length,
      storiesBytes,
      storiesCount: Object.keys(storiesVal || {}).length,
      usersBytes,
      usersCount: Object.keys(usersVal || {}).length,
      measuredAt: Date.now(),
    };
  } catch {
    return empty;
  }
}

export async function cleanupOldChatMessagesRemote(
  maxAgeDays = 7
): Promise<{ deletedCount: number; deletedBytes: number; scannedChats: number }> {
  const cutoff = Date.now() - Math.max(1, maxAgeDays) * 24 * 60 * 60 * 1000;
  const localDeleted = sqliteStore.purgeOldChatMessagesLocal(cutoff);
  const rtdb = db;
  if (!rtdb) return { deletedCount: localDeleted, deletedBytes: 0, scannedChats: 0 };

  let remoteDeleted = 0;
  let deletedBytes = 0;
  let scannedChats = 0;
  try {
    const snap = await get(ref(rtdb, 'kuchat/messages'));
    if (!snap.exists()) return { deletedCount: localDeleted, deletedBytes: 0, scannedChats: 0 };
    const buckets = snap.val() as Record<string, Record<string, Partial<SocialMessage>>> | null;
    if (!buckets) return { deletedCount: localDeleted, deletedBytes: 0, scannedChats: 0 };

    const deleteOps: Array<Promise<void>> = [];
    Object.entries(buckets).forEach(([chatId, msgs]) => {
      if (!msgs || typeof msgs !== 'object') return;
      scannedChats++;
      Object.entries(msgs).forEach(([msgId, m]) => {
        const createdAt = Number(m?.createdAt) || 0;
        if (createdAt > 0 && createdAt < cutoff) {
          remoteDeleted++;
          deletedBytes += measureUtf8JsonBytes(m);
          deleteOps.push(set(ref(rtdb, `kuchat/messages/${chatId}/${msgId}`), null));
        }
      });
    });

    if (deleteOps.length > 0) {
      await Promise.all(deleteOps);
    }
  } catch {
    // ignore remote cleanup failures
  }

  return { deletedCount: Math.max(localDeleted, remoteDeleted), deletedBytes, scannedChats };
}

export async function enforceFirebaseCapAutoCleanRemote(
  maxAgeDays = 7
): Promise<{ triggeredByCap: boolean; deletedCount: number; deletedBytes: number; usage: FirebaseDbUsageStats }> {
  let usage = await measureFirebaseDatabaseUsage();
  const thresholdBytes = Math.floor((usage.limitBytes || FIREBASE_RTDB_LIMIT_BYTES) * FIREBASE_AUTO_CLEAN_THRESHOLD);
  if (usage.totalBytes < thresholdBytes) {
    return { triggeredByCap: false, deletedCount: 0, deletedBytes: 0, usage };
  }
  const cleanRes = await cleanupOldChatMessagesRemote(maxAgeDays);
  usage = await measureFirebaseDatabaseUsage();
  return {
    triggeredByCap: true,
    deletedCount: cleanRes.deletedCount,
    deletedBytes: cleanRes.deletedBytes,
    usage,
  };
}

export async function deleteChatRemote(chatId: string): Promise<void> {
  if (!db || !chatId) return;
  try {
    const snap = await get(ref(db, `kuchat/chats/${chatId}`));
    if (snap.exists()) {
      const raw = snap.val() as Partial<SocialChat>;
      const indexUpdates: Record<string, null> = {};
      const members = Array.isArray(raw.memberUids) ? raw.memberUids : [];
      members.forEach((uid) => {
        if (isValidRealUid(uid)) {
          indexUpdates[`kuchat/user_chats/${uid}/${chatId}`] = null;
        }
      });
      if (raw.kind !== 'dm') {
        if (raw.handle) indexUpdates[`kuchat/chat_handles/${normalizeUsername(raw.handle)}`] = null;
        if (raw.inviteCode) indexUpdates[`kuchat/chat_invites/${raw.inviteCode.trim().toUpperCase()}`] = null;
      }
      if (Object.keys(indexUpdates).length > 0) {
        await update(ref(db), indexUpdates).catch(() => {});
      }
    }
    await set(ref(db, `kuchat/chats/${chatId}`), null);
    await set(ref(db, `kuchat/messages/${chatId}`), null);
  } catch {
    // ignore
  }
}

export async function broadcastGlobalNotificationRemote(
  users: SocialUser[],
  title: string,
  body: string
): Promise<number> {
  if (!db || !title.trim()) return 0;
  let count = 0;
  const now = Date.now();
  for (const u of users) {
    if (!u.uid) continue;
    await pushNotificationRemote({
      id: `glb_${now}_${u.uid.slice(0, 6)}`,
      recipientUid: u.uid,
      kind: 'system',
      title: title.trim(),
      body: body.trim(),
      read: false,
      createdAt: now,
    });
    count++;
  }
  return count;
}

export async function cleanupPhantomRemoteRecordsRemote(
  currentUid: string,
  isAdmin: boolean
): Promise<number> {
  let cleaned = sqliteStore.purgePhantomAndDuplicateData(currentUid);
  const rtdb = db;
  if (!rtdb || !currentUid || currentUid === 'boot_user' || currentUid.startsWith('usr_')) {
    return cleaned;
  }

  try {
    const [usersSnap, chatsSnap] = await Promise.all([
      get(ref(rtdb, 'kuchat/users')),
      get(ref(rtdb, 'kuchat/chats')),
    ]);

    const ops: Array<Promise<void>> = [];

    if (usersSnap.exists()) {
      const usersObj = usersSnap.val() as Record<string, SocialUser>;
      Object.entries(usersObj).forEach(([uid, u]) => {
        if (!u || typeof u !== 'object' || isPhantomGuestUser({ ...u, uid })) {
          cleaned++;
          ops.push(set(ref(rtdb, `kuchat/users/${uid}`), null));
          if (u?.username) {
            ops.push(set(ref(rtdb, `kuchat/usernames/${normalizeUsername(u.username)}`), null));
          }
        }
      });
    }

    if (chatsSnap.exists()) {
      const chatsObj = chatsSnap.val() as Record<string, SocialChat>;
      const dmGroups = new Map<string, Array<{ id: string; chat: SocialChat }>>();

      Object.entries(chatsObj).forEach(([id, c]) => {
        if (!c || typeof c !== 'object') return;
        const members = Array.isArray(c.memberUids) ? c.memberUids : [];
        const full: SocialChat = { ...c, id, clientId: c.clientId || id, memberUids: members, syncStatus: 'synced' };

        if (isPhantomDmChat(full)) {
          cleaned++;
          ops.push(set(ref(rtdb, `kuchat/chats/${id}`), null));
          ops.push(set(ref(rtdb, `kuchat/messages/${id}`), null));
          return;
        }

        if (full.kind === 'dm' && members.includes(currentUid)) {
          const key = [...members].sort().join('__');
          const arr = dmGroups.get(key) || [];
          arr.push({ id, chat: full });
          dmGroups.set(key, arr);
        }
      });

      dmGroups.forEach((arr) => {
        if (arr.length <= 1) return;
        arr.sort((a, b) => {
          const aHas = a.chat.lastMessagePreview ? 1 : 0;
          const bHas = b.chat.lastMessagePreview ? 1 : 0;
          if (aHas !== bHas) return bHas - aHas;
          if ((b.chat.lastMessageAt || 0) !== (a.chat.lastMessageAt || 0)) {
            return (b.chat.lastMessageAt || 0) - (a.chat.lastMessageAt || 0);
          }
          return (b.chat.updatedAt || 0) - (a.chat.updatedAt || 0);
        });
        arr.slice(1).forEach((dup) => {
          // Only auto-remove empty duplicate DM rooms so real message history is never lost
          if (!dup.chat.lastMessagePreview) {
            cleaned++;
            ops.push(set(ref(rtdb, `kuchat/chats/${dup.id}`), null));
            sqliteStore.deleteChatLocal(dup.id);
          }
        });
      });
    }

    if (ops.length > 0) {
      await Promise.all(ops);
    }
  } catch {
    // ignore permission or offline issues
  }
  return cleaned;
}

