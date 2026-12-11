import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { get, onValue, ref, runTransaction, set, update } from 'firebase/database';
import { ADMIN_EMAIL, auth, db } from '../../firebase';
import {
  type CallSession,
  type SocialChat,
  type SocialComment,
  type SocialMessage,
  type SocialNotification,
  type SocialPost,
  type SocialReport,
  type SocialStory,
  type SocialUser,
  type StorageQuotaState,
  QUOTA_LOCK_BYTES,
  normalizeUsername,
} from '../core/socialCore';
import { sqliteStore } from '../db/sqliteStore';

export { auth, ADMIN_EMAIL };

export function isSocialAdmin(user: SocialUser | null, fbUser: User | null): boolean {
  if (user?.isAdmin) return true;
  const email = (fbUser?.email || user?.email || '').toLowerCase();
  if (!email) return false;
  return email === ADMIN_EMAIL.toLowerCase() || email === 'tafteshok@gmail.com';
}

export async function signInFirebaseUser(email: string, password: string): Promise<User> {
  if (!auth) throw new Error('Firebase Auth unavailable');
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

export async function registerFirebaseUser(email: string, password: string): Promise<User> {
  if (!auth) throw new Error('Firebase Auth unavailable');
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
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
    verified: Boolean(user.verified),
    isPlus: Boolean(user.isPlus),
    frameStyle: user.frameStyle || 'none',
    badgeStyle: user.badgeStyle || 'check',
    followersCount: Number(user.followersCount) || 0,
    followingCount: Number(user.followingCount) || 0,
    lastSeenAt: user.lastSeenAt || Date.now(),
    updatedAt: user.updatedAt || Date.now(),
    version: user.version || 1,
  };
  await set(ref(db, `kuchat/users/${user.uid}`), payload);
  if (cleanHandle) {
    await set(ref(db, `kuchat/usernames/${cleanHandle}`), user.uid);
  }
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
  await runTransaction(postRef, (curr) => {
    const existing = curr as Partial<SocialPost> | null;
    if (existing && (Number(existing.version) || 0) > post.version) {
      return curr;
    }
    if (
      existing &&
      (Number(existing.version) || 0) === post.version &&
      (Number(existing.updatedAt) || 0) > post.updatedAt
    ) {
      return curr;
    }
    return {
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
      mentions: post.mentions || [],
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      version: post.version,
      deleted: Boolean(post.deleted),
    };
  });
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
    createdAt: story.createdAt,
    expiresAt: story.expiresAt,
    updatedAt: story.updatedAt,
    version: story.version,
    deleted: Boolean(story.deleted),
  });
}

export async function pushChatRemote(chat: SocialChat): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  const cleanHandle = normalizeUsername(chat.handle || chat.title || chat.id);
  const inviteCode = (chat.inviteCode || '').trim().toUpperCase();
  await set(ref(db, `kuchat/chats/${chat.id}`), {
    id: chat.id,
    clientId: chat.clientId,
    kind: chat.kind,
    title: chat.title,
    handle: cleanHandle,
    description: chat.description || '',
    avatarUrl: chat.avatarUrl || '',
    createdBy: chat.createdBy,
    memberUids: chat.memberUids || [],
    adminUids: chat.adminUids || [],
    bannedUids: chat.bannedUids || [],
    isPrivate: Boolean(chat.isPrivate),
    inviteCode,
    lastMessagePreview: chat.lastMessagePreview || '',
    lastMessageAt: chat.lastMessageAt || Date.now(),
    updatedAt: chat.updatedAt,
    version: chat.version,
  });
  if (cleanHandle) {
    await set(ref(db, `kuchat/chat_handles/${cleanHandle}`), chat.id);
  }
  if (inviteCode) {
    await set(ref(db, `kuchat/chat_invites/${inviteCode}`), chat.id);
  }
}

export async function joinChatRemote(chatId: string, uid: string): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  await runTransaction(ref(db, `kuchat/chats/${chatId}/memberUids`), (curr) => {
    const arr = Array.isArray(curr) ? (curr as string[]) : [];
    if (!arr.includes(uid)) return [...arr, uid];
    return arr;
  });
}

export async function pushMessageRemote(msg: SocialMessage): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  const msgRef = ref(db, `kuchat/messages/${msg.chatId}/${msg.id}`);
  await runTransaction(msgRef, (curr) => {
    const existing = curr as Partial<SocialMessage> | null;
    if (existing && (Number(existing.version) || 0) > msg.version) return curr;
    if (
      existing &&
      (Number(existing.version) || 0) === msg.version &&
      (Number(existing.updatedAt) || 0) > msg.updatedAt
    ) {
      return curr;
    }
    return {
      id: msg.id,
      clientId: msg.clientId,
      chatId: msg.chatId,
      senderUid: msg.senderUid,
      senderUsername: msg.senderUsername,
      senderName: msg.senderName,
      text: msg.text || '',
      mediaKind: msg.mediaKind || 'none',
      mediaUrl: msg.mediaUrl || '',
      mediaMime: msg.mediaMime || '',
      mediaSizeBytes: msg.mediaSizeBytes || 0,
      replyToId: msg.replyToId || '',
      replyToPreview: msg.replyToPreview || '',
      replyToSender: msg.replyToSender || '',
      mentions: msg.mentions || [],
      editedAt: msg.editedAt || 0,
      deleted: Boolean(msg.deleted),
      createdAt: msg.createdAt,
      updatedAt: msg.updatedAt,
      version: msg.version,
    };
  });

  await update(ref(db, `kuchat/chats/${msg.chatId}`), {
    lastMessagePreview: msg.deleted ? '' : (msg.text || `[${msg.mediaKind}]`).slice(0, 90),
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
          const val = snap.val() as Record<string, SocialUser> | null;
          if (!val) return;
          Object.entries(val).forEach(([uid, u]) => {
            if (!u || typeof u !== 'object') return;
            sqliteStore.upsertUser({ ...u, uid });
          });
        },
        () => {}
      )
    );

    unsubs.push(
      onValue(
        ref(db, 'kuchat/posts'),
        (snap) => {
          const val = snap.val() as Record<string, SocialPost> | null;
          if (!val) return;
          Object.entries(val).forEach(([id, p]) => {
            if (!p || typeof p !== 'object') return;
            sqliteStore.upsertPost({
              ...p,
              id,
              clientId: p.clientId || id,
              mentions: Array.isArray(p.mentions) ? p.mentions : [],
              syncStatus: 'synced',
            });
          });
        },
        () => {}
      )
    );

    unsubs.push(
      onValue(
        ref(db, 'kuchat/stories'),
        (snap) => {
          const val = snap.val() as Record<string, SocialStory> | null;
          if (!val) return;
          Object.entries(val).forEach(([id, s]) => {
            if (!s || typeof s !== 'object') return;
            sqliteStore.upsertStory({
              ...s,
              id,
              clientId: s.clientId || id,
              syncStatus: 'synced',
            });
          });
        },
        () => {}
      )
    );

    unsubs.push(
      onValue(
        ref(db, 'kuchat/chats'),
        (snap) => {
          const val = snap.val() as Record<string, SocialChat> | null;
          if (!val) return;
          Object.entries(val).forEach(([id, c]) => {
            if (!c || typeof c !== 'object') return;
            sqliteStore.upsertChat({
              ...c,
              id,
              clientId: c.clientId || id,
              memberUids: Array.isArray(c.memberUids) ? c.memberUids : [],
              syncStatus: 'synced',
            });
          });
        },
        () => {}
      )
    );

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

    if (currentUid) {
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

    if (onIncomingCall) {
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
                  (!c.calleeUid || c.calleeUid === currentUid)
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

export function subscribeChatMessagesRealtime(chatId: string): () => void {
  if (!db || !chatId) return () => {};
  try {
    return onValue(
      ref(db, `kuchat/messages/${chatId}`),
      (snap) => {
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
  } catch {
    return () => {};
  }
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
