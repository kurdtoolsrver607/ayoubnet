export type LangCode = 'ckb' | 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';
export type MediaKind = 'none' | 'image' | 'video' | 'audio' | 'file';

export const QUOTA_LOCK_BYTES = 9_900_000_000; // 9.90 GB hard limit (stops before 10 GB)
export const R2_PRESIGN_WORKER_URL_DEFAULT = 'https://offnet-r2-presign.kooora-taqana.workers.dev';
export const R2_PUBLIC_BASE_URL_DEFAULT = 'https://pub-319cba0e27394192bcc60d41e329d122.r2.dev';
export const STORAGE_LOCKED_MESSAGE_KU = 'سیستم وەستاوە لە چاکردندایە';
export const SOCIAL_ADMIN_EMAIL = 'tafteshok@gmail.com';
export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
export const FIREBASE_RTDB_LIMIT_BYTES = 1_000_000_000; // 1.00 GB Firebase Spark Realtime Database limit
export const FIREBASE_AUTO_CLEAN_THRESHOLD = 0.85; // Auto-clean before account reaches 85% of 1 GB

export interface FirebaseDbUsageStats {
  totalBytes: number;
  limitBytes: number;
  postsBytes: number;
  postsCount: number;
  postsMediaCount: number;
  messagesBytes: number;
  messagesCount: number;
  messagesMediaCount: number;
  chatsCount: number;
  storiesBytes: number;
  storiesCount: number;
  usersBytes: number;
  usersCount: number;
  measuredAt: number;
}

export interface SystemSettings {
  inlineDbMediaMode: boolean;
  autoCleanChatsEnabled?: boolean;
  autoCleanDays?: number;
  lastChatCleanupAt?: number;
  updatedAt: number;
  updatedBy?: string;
}

export type PostBgTheme = 'none' | 'ocean' | 'sunset' | 'emerald' | 'violet' | 'crimson';
export type ChatWallpaperTheme = 'default' | 'midnight' | 'emerald' | 'sunset' | 'aurora';

export interface PostPollOption {
  id: string;
  text: string;
  voterUids: string[];
}

export interface PostPoll {
  question: string;
  options: PostPollOption[];
}

export interface SocialUser {
  uid: string;
  username: string; // lowercase handle without @, e.g. amin_rst
  displayName: string;
  email?: string;
  phone?: string; // used for offline tel: direct calling
  bio?: string;
  avatarUrl?: string;
  isAdmin?: boolean;
  blocked?: boolean;
  bannedUntil?: number;
  banReason?: string;
  verified?: boolean;
  isPlus?: boolean;
  frameStyle?: 'none' | 'gold' | 'neon' | 'royal' | 'ruby' | 'emerald';
  badgeStyle?: 'check' | 'crown' | 'star' | 'diamond' | 'bolt';
  ghostMode?: boolean;
  friendsOnlyMessages?: boolean;
  moodStatus?: string;
  chatWallpaper?: ChatWallpaperTheme;
  snapStreak?: number;
  followersCount?: number;
  followingCount?: number;
  statusNote?: string;
  statusNoteUpdatedAt?: number;
  lastSeenAt: number;
  createdAt?: number;
  updatedAt: number;
  version: number;
}

export interface FriendRequest {
  id: string;
  fromUid: string;
  fromUsername: string;
  fromName: string;
  fromAvatar?: string;
  toUid: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: number;
  updatedAt: number;
}

export interface SocialPost {
  id: string;
  clientId: string;
  authorUid: string;
  authorUsername: string;
  authorName: string;
  authorAvatar?: string;
  text: string;
  mediaKind: MediaKind;
  mediaUrl?: string;
  mediaMime?: string;
  mediaSizeBytes?: number;
  likesCount: number;
  commentsCount: number;
  viewsCount?: number;
  likedByMe?: boolean;
  bgTheme?: PostBgTheme;
  pinned?: boolean;
  feeling?: string;
  location?: string;
  editedAt?: number;
  repostOf?: {
    id: string;
    authorName: string;
    authorUsername: string;
    text: string;
  };
  reactions?: Record<string, string[]>;
  poll?: PostPoll;
  mentions: string[];
  createdAt: number;
  updatedAt: number;
  version: number;
  deleted?: boolean;
  syncStatus: 'synced' | 'queued' | 'failed';
}

export interface SocialComment {
  id: string;
  clientId: string;
  postId: string;
  authorUid: string;
  authorUsername: string;
  authorName: string;
  text: string;
  createdAt: number;
  updatedAt: number;
  version: number;
  deleted?: boolean;
  syncStatus: 'synced' | 'queued' | 'failed';
}

export interface SocialStory {
  id: string;
  clientId: string;
  authorUid: string;
  authorUsername: string;
  authorName: string;
  authorAvatar?: string;
  caption: string;
  mediaKind: 'none' | 'image' | 'video';
  mediaUrl?: string;
  mediaSizeBytes?: number;
  bgGradient?: string;
  stickerText?: string;
  viewerUids?: string[];
  createdAt: number;
  expiresAt: number;
  updatedAt: number;
  version: number;
  deleted?: boolean;
  syncStatus: 'synced' | 'queued' | 'failed';
}

export interface SocialChat {
  id: string;
  clientId: string;
  kind: 'dm' | 'group' | 'channel';
  title: string;
  handle: string; // @handle without leading @
  description?: string;
  avatarUrl?: string;
  createdBy: string;
  memberUids: string[];
  adminUids?: string[];
  bannedUids?: string[];
  pendingJoinUids?: string[];
  isPrivate?: boolean;
  inviteCode?: string;
  pinnedMessageId?: string;
  lastMessagePreview?: string;
  lastMessageAt: number;
  updatedAt: number;
  version: number;
  syncStatus: 'synced' | 'queued' | 'failed';
}

export interface SocialMessage {
  id: string;
  clientId: string;
  chatId: string;
  senderUid: string;
  senderUsername: string;
  senderName: string;
  text: string;
  mediaKind: MediaKind;
  mediaUrl?: string;
  mediaMime?: string;
  mediaSizeBytes?: number;
  replyToId?: string;
  replyToPreview?: string;
  replyToSender?: string;
  mentions: string[];
  reactions?: Record<string, string[]>;
  expiresAt?: number;
  seen?: boolean;
  viewsCount?: number;
  editedAt?: number;
  deleted?: boolean;
  createdAt: number;
  updatedAt: number;
  version: number;
  syncStatus: 'synced' | 'queued' | 'failed';
}

export interface SocialReport {
  id: string;
  clientId: string;
  targetType: 'post' | 'message' | 'user' | 'chat';
  targetId: string;
  chatId?: string;
  targetPreview: string;
  reporterUid: string;
  reporterUsername: string;
  reason: string;
  status: 'open' | 'resolved' | 'dismissed';
  createdAt: number;
  updatedAt: number;
  version: number;
  syncStatus: 'synced' | 'queued' | 'failed';
}

export interface SocialNotification {
  id: string;
  recipientUid: string;
  kind:
    | 'follow'
    | 'like'
    | 'comment'
    | 'friend_request'
    | 'mention'
    | 'reply'
    | 'call'
    | 'system'
    | 'group_invite';
  title: string;
  body: string;
  actorUid?: string;
  actorName?: string;
  actorAvatar?: string;
  refChatId?: string;
  refPostId?: string;
  read: boolean;
  createdAt: number;
}

export type OutboxOperation =
  | 'UPSERT_USER'
  | 'TOGGLE_FOLLOW'
  | 'CREATE_POST'
  | 'UPDATE_POST'
  | 'DELETE_POST'
  | 'TOGGLE_LIKE'
  | 'CREATE_COMMENT'
  | 'CREATE_STORY'
  | 'UPDATE_STORY'
  | 'DELETE_STORY'
  | 'CREATE_CHAT'
  | 'UPDATE_CHAT'
  | 'JOIN_CHAT'
  | 'SEND_MESSAGE'
  | 'EDIT_MESSAGE'
  | 'DELETE_MESSAGE'
  | 'CREATE_REPORT'
  | 'RESOLVE_REPORT';

export interface OutboxItem {
  id: string;
  clientId: string;
  op: OutboxOperation;
  entityId: string;
  payloadJson: string;
  localBlobKey?: string;
  attempts: number;
  nextRetryAt: number;
  status: 'pending' | 'syncing' | 'failed';
  lastError?: string;
  createdAt: number;
}

export interface StorageQuotaState {
  usedBytes: number;
  limitBytes: number;
  locked: boolean;
  manualLock: boolean;
  objectCount: number;
  updatedAt: number;
  source: 'worker' | 'firebase' | 'cache';
}

export type CallMode = 'online' | 'offline_direct' | 'offline_group';
export type CallMediaType = 'audio' | 'video';
export type CallStatus = 'ringing' | 'connecting' | 'connected' | 'ended' | 'declined' | 'offline_ready';

export interface CallSession {
  id: string;
  mode: CallMode;
  mediaType: CallMediaType;
  chatId: string;
  chatTitle: string;
  callerUid: string;
  callerName: string;
  callerUsername: string;
  calleeUid?: string;
  calleePhone?: string;
  status: CallStatus;
  offerSdp?: string;
  answerSdp?: string;
  createdAt: number;
  updatedAt: number;
}

export interface VersionedEntity {
  updatedAt: number;
  version: number;
}

/**
 * Normalizes a @username or group @handle to lowercase alphanumeric + underscore.
 */
export function normalizeUsername(raw: string): string {
  return raw
    .trim()
    .replace(/^@+/, '')
    .toLowerCase()
    .replace(/[^a-z0-9_.-]/g, '')
    .slice(0, 32);
}

/**
 * Extracts unique @mentions from any text body.
 */
export function parseMentions(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/@([a-zA-Z0-9_.-]{2,32})/g);
  if (!matches) return [];
  const set = new Set<string>();
  for (const m of matches) {
    const clean = normalizeUsername(m);
    if (clean) set.add(clean);
  }
  return Array.from(set);
}

/**
 * Generates a collision-resistant client ID for offline idempotency.
 */
export function generateClientId(prefix = 'kc'): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 12)
      : Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  return `${prefix}_${Date.now()}_${rand}`;
}

/**
 * Deterministic Last-Write-Wins conflict resolver.
 * Higher `version` wins; ties broken by higher `updatedAt`.
 */
export function resolveLwwConflict<T extends VersionedEntity>(local: T, remote: T): 'local' | 'remote' {
  const localVer = Number(local.version) || 0;
  const remoteVer = Number(remote.version) || 0;
  if (remoteVer > localVer) return 'remote';
  if (localVer > remoteVer) return 'local';
  const localTs = Number(local.updatedAt) || 0;
  const remoteTs = Number(remote.updatedAt) || 0;
  return remoteTs >= localTs ? 'remote' : 'local';
}

/**
 * Exponential backoff with bounded cap (2s -> 4s -> 8s -> ... max 120s).
 */
export function computeRetryBackoffMs(attempts: number): number {
  const safeAttempts = Math.max(0, Math.min(attempts, 10));
  return Math.min(120_000, 2_000 * Math.pow(2, safeAttempts));
}

/**
 * Hard 9.90 GB non-text storage lock check.
 */
export function isMediaUploadLocked(
  quota: Pick<StorageQuotaState, 'usedBytes' | 'limitBytes' | 'locked' | 'manualLock'>,
  incomingBytes = 0
): boolean {
  const limit = quota.limitBytes > 0 ? Math.min(quota.limitBytes, QUOTA_LOCK_BYTES) : QUOTA_LOCK_BYTES;
  if (quota.manualLock || quota.locked) return true;
  if (quota.usedBytes >= limit) return true;
  if (incomingBytes > 0 && quota.usedBytes + incomingBytes > limit) return true;
  return false;
}

/**
 * Deduplicates an entity array by clientId/id, preserving newer version/updatedAt.
 */
export function dedupeByClientId<T extends { id: string; clientId?: string; updatedAt: number; version: number }>(
  items: T[]
): T[] {
  const map = new Map<string, T>();
  for (const item of items) {
    const key = item.clientId || item.id;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, item);
    } else {
      const winner = resolveLwwConflict(existing, item);
      if (winner === 'remote') map.set(key, item);
    }
  }
  return Array.from(map.values());
}

/**
 * Formats bytes using clean tabular units (B, KB, MB, GB).
 */
export function formatBytes(bytes: number): string {
  const val = Math.max(0, Number(bytes) || 0);
  if (val < 1024) return `${val} B`;
  if (val < 1024 * 1024) return `${(val / 1024).toFixed(1)} KB`;
  if (val < 1_000_000_000) return `${(val / (1024 * 1024)).toFixed(2)} MB`;
  return `${(val / 1_000_000_000).toFixed(2)} GB`;
}

/**
 * Formats call elapsed seconds into MM:SS.
 */
export function formatCallDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Checks whether browser allows WebRTC getUserMedia (HTTPS or localhost).
 */
export function isSecureCallContext(loc?: { protocol?: string; hostname?: string }, isSecureCtx?: boolean): boolean {
  if (typeof isSecureCtx === 'boolean' && isSecureCtx) return true;
  const protocol = loc?.protocol || '';
  const hostname = loc?.hostname || '';
  if (protocol === 'https:') return true;
  if (hostname === 'localhost' || hostname === '127.0.0.1') return true;
  return false;
}

export function detectMediaKind(blobOrFile: Pick<Blob, 'type'>, filename = ''): MediaKind {
  const mime = (blobOrFile.type || '').toLowerCase();
  const lower = (filename || '').toLowerCase();
  if (
    mime.startsWith('image/') ||
    /\.(jpe?g|png|webp|gif|bmp|heic|heif|avif|svg)$/.test(lower)
  ) {
    return 'image';
  }
  if (
    mime.startsWith('video/') ||
    /\.(mp4|mov|webm|m4v|mkv|3gp|avi)$/.test(lower)
  ) {
    return 'video';
  }
  if (
    mime.startsWith('audio/') ||
    /\.(mp3|m4a|ogg|wav|aac|opus|flac)$/.test(lower)
  ) {
    return 'audio';
  }
  return 'file';
}

/**
 * Builds an invite or post/reel share link under ayoubi.site/social.
 */
export function buildShareLink(params: {
  joinHandle?: string;
  postId?: string;
  reelId?: string;
  userHandle?: string;
}): string {
  const base =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'ayoubi.site' || window.location.hostname.endsWith('.ayoubi.site'))
      ? `${window.location.origin}/social/`
      : typeof window !== 'undefined' && window.location.origin
        ? `${window.location.origin}/social/`
        : 'https://ayoubi.site/social/';

  const search = new URLSearchParams();
  if (params.joinHandle) search.set('join', `@${normalizeUsername(params.joinHandle)}`);
  if (params.postId) search.set('post', params.postId);
  if (params.reelId) search.set('reel', params.reelId);
  if (params.userHandle) search.set('u', `@${normalizeUsername(params.userHandle)}`);
  const qs = search.toString();
  return qs ? `${base}?${qs}` : base;
}

export function formatRelativeTime(ts: number, lang: LangCode = 'ckb'): string {
  if (!ts) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 45) return lang === 'en' ? 'Just now' : lang === 'ar' ? 'الآن' : 'ئێستا';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return lang === 'en' ? `${diffMin}m` : lang === 'ar' ? `منذ ${diffMin} د` : `${diffMin} خولەک`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return lang === 'en' ? `${diffHr}h` : lang === 'ar' ? `منذ ${diffHr} س` : `${diffHr} کاتژمێر`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return lang === 'en' ? `${diffDay}d` : lang === 'ar' ? `منذ ${diffDay} ي` : `${diffDay} ڕۆژ`;
  try {
    return new Date(ts).toLocaleDateString(lang === 'en' ? 'en-US' : lang === 'ar' ? 'ar-IQ' : 'ckb-IQ');
  } catch {
    return new Date(ts).toLocaleDateString();
  }
}

export function isUserBanned(u?: SocialUser | null): boolean {
  if (!u) return false;
  if (u.blocked) return true;
  if (u.bannedUntil && u.bannedUntil > Date.now()) return true;
  return false;
}

export function formatBanRemaining(u?: SocialUser | null): string {
  if (!u) return '';
  if (u.blocked) return 'باندی هەمیشەیی';
  if (!u.bannedUntil || u.bannedUntil <= Date.now()) return '';
  const diffDays = Math.ceil((u.bannedUntil - Date.now()) / (24 * 60 * 60 * 1000));
  const dateStr = new Date(u.bannedUntil).toLocaleDateString();
  return `${diffDays} ڕۆژ ماوە (تا ${dateStr})`;
}

export function isPhantomGuestUser(
  u?: Pick<SocialUser, 'uid' | 'username' | 'displayName'> | null
): boolean {
  if (!u || !u.uid) return true;
  if (u.uid === 'boot_user' || u.uid.startsWith('usr_')) return true;
  const uname = normalizeUsername(u.username || '');
  const dname = (u.displayName || '').trim();
  if (uname === 'kuchat_user') return true;
  if (uname.startsWith('kurd_') && (!dname || dname === 'ئەندامی KUCHAT' || dname === 'KUCHAT')) {
    return true;
  }
  return false;
}

export function isValidRealUid(uid?: string | null): boolean {
  if (!uid || typeof uid !== 'string') return false;
  const trimmed = uid.trim();
  if (!trimmed) return false;
  if (trimmed === 'boot_user' || trimmed.startsWith('usr_')) return false;
  return true;
}

export function isChatAdmin(
  chat?: Pick<SocialChat, 'createdBy' | 'adminUids'> | null,
  uid?: string | null
): boolean {
  if (!chat || !isValidRealUid(uid)) return false;
  if (chat.createdBy === uid) return true;
  return Array.isArray(chat.adminUids) && chat.adminUids.includes(uid!);
}

export function isChatMember(
  chat?: Pick<SocialChat, 'kind' | 'createdBy' | 'memberUids' | 'adminUids'> | null,
  uid?: string | null
): boolean {
  if (!chat || !isValidRealUid(uid)) return false;
  if (Array.isArray(chat.memberUids) && chat.memberUids.includes(uid!)) return true;
  if (chat.kind !== 'dm') {
    return isChatAdmin(chat, uid);
  }
  return false;
}

export function canAccessChat(
  chat?: Pick<SocialChat, 'kind' | 'isPrivate' | 'createdBy' | 'memberUids' | 'adminUids'> | null,
  uid?: string | null
): boolean {
  if (!chat || !isValidRealUid(uid)) return false;
  if (chat.kind === 'dm') {
    const members = Array.isArray(chat.memberUids) ? Array.from(new Set(chat.memberUids.filter(isValidRealUid))) : [];
    return members.length === 2 && members.includes(uid!);
  }
  if (chat.isPrivate) {
    return isChatMember(chat, uid);
  }
  return true;
}

export function isPhantomDmChat(
  c?: Pick<SocialChat, 'id' | 'kind' | 'handle' | 'title' | 'memberUids'> | null
): boolean {
  if (!c) return true;
  if (c.kind !== 'dm') return false;
  const members = Array.isArray(c.memberUids) ? Array.from(new Set(c.memberUids.filter(Boolean))) : [];
  if (members.length !== 2) return true;
  if (members.some((id) => !isValidRealUid(id))) return true;
  const h = (c.handle || '').toLowerCase();
  if (h.startsWith('kuchat_dm_') || h.includes('_dm_kurd_') || h.startsWith('dm_kurd_')) {
    return true;
  }
  return false;
}

export function makeDeterministicDmId(uidA: string, uidB: string): string {
  const pair = [uidA.trim(), uidB.trim()].sort();
  return `dm_${pair[0]}__${pair[1]}`;
}

export function isInternalDmHandle(handle?: string): boolean {
  if (!handle) return false;
  const h = handle.toLowerCase();
  return h.includes('_dm_') || h.startsWith('dm_');
}


