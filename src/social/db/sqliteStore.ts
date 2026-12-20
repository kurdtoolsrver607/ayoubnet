import initSqlJs, { type Database, type SqlValue } from 'sql.js';
import {
  type OutboxItem,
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
  isChatMember,
  isPhantomDmChat,
  isPhantomGuestUser,
  isValidRealUid,
  normalizeUsername,
  resolveLwwConflict,
} from '../core/socialCore';

const IDB_NAME = 'kuchat_local_db_v1';
const IDB_VERSION = 1;
const STORE_SNAPSHOT = 'sqlite_snapshot';
const STORE_BLOBS = 'offline_blobs';
const SNAPSHOT_KEY = 'kuchat_main_sqlite';

function openIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_SNAPSHOT)) {
          db.createObjectStore(STORE_SNAPSHOT);
        }
        if (!db.objectStoreNames.contains(STORE_BLOBS)) {
          db.createObjectStore(STORE_BLOBS);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbGet<T>(storeName: string, key: string): Promise<T | null> {
  const idb = await openIdb();
  if (!idb) return null;
  return new Promise((resolve) => {
    try {
      const tx = idb.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbSet(storeName: string, key: string, val: unknown): Promise<void> {
  const idb = await openIdb();
  if (!idb) return;
  return new Promise((resolve) => {
    try {
      const tx = idb.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      store.put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbDelete(storeName: string, key: string): Promise<void> {
  const idb = await openIdb();
  if (!idb) return;
  return new Promise((resolve) => {
    try {
      const tx = idb.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      store.delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function saveOfflineMediaBlob(blobKey: string, fileOrBlob: Blob, filename: string): Promise<void> {
  await idbSet(STORE_BLOBS, blobKey, {
    blob: fileOrBlob,
    filename,
    type: fileOrBlob.type || 'application/octet-stream',
    size: fileOrBlob.size,
    createdAt: Date.now(),
  });
}

export async function getOfflineMediaBlob(
  blobKey: string
): Promise<{ blob: Blob; filename: string; type: string; size: number } | null> {
  return idbGet<{ blob: Blob; filename: string; type: string; size: number }>(STORE_BLOBS, blobKey);
}

export async function deleteOfflineMediaBlob(blobKey: string): Promise<void> {
  await idbDelete(STORE_BLOBS, blobKey);
}

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  uid TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  display_name TEXT NOT NULL,
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  bio TEXT DEFAULT '',
  avatar_url TEXT DEFAULT '',
  is_admin INTEGER DEFAULT 0,
  extra_json TEXT DEFAULT '{}',
  last_seen_at INTEGER DEFAULT 0,
  updated_at INTEGER DEFAULT 0,
  version INTEGER DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);

CREATE TABLE IF NOT EXISTS follows (
  follower_uid TEXT NOT NULL,
  following_uid TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (follower_uid, following_uid)
);

CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY,
  client_id TEXT UNIQUE NOT NULL,
  author_uid TEXT NOT NULL,
  author_username TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_avatar TEXT DEFAULT '',
  text TEXT DEFAULT '',
  media_kind TEXT DEFAULT 'none',
  media_url TEXT DEFAULT '',
  media_mime TEXT DEFAULT '',
  media_size_bytes INTEGER DEFAULT 0,
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  liked_by_me INTEGER DEFAULT 0,
  mentions_json TEXT DEFAULT '[]',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  version INTEGER DEFAULT 1,
  deleted INTEGER DEFAULT 0,
  sync_status TEXT DEFAULT 'synced'
);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at DESC);

CREATE TABLE IF NOT EXISTS post_comments (
  id TEXT PRIMARY KEY,
  client_id TEXT UNIQUE NOT NULL,
  post_id TEXT NOT NULL,
  author_uid TEXT NOT NULL,
  author_username TEXT NOT NULL,
  author_name TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  version INTEGER DEFAULT 1,
  deleted INTEGER DEFAULT 0,
  sync_status TEXT DEFAULT 'synced'
);
CREATE INDEX IF NOT EXISTS idx_comments_post ON post_comments(post_id, created_at ASC);

CREATE TABLE IF NOT EXISTS stories (
  id TEXT PRIMARY KEY,
  client_id TEXT UNIQUE NOT NULL,
  author_uid TEXT NOT NULL,
  author_username TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_avatar TEXT DEFAULT '',
  caption TEXT DEFAULT '',
  media_kind TEXT DEFAULT 'none',
  media_url TEXT DEFAULT '',
  media_size_bytes INTEGER DEFAULT 0,
  bg_gradient TEXT DEFAULT '',
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  version INTEGER DEFAULT 1,
  deleted INTEGER DEFAULT 0,
  sync_status TEXT DEFAULT 'synced'
);
CREATE INDEX IF NOT EXISTS idx_stories_expires ON stories(expires_at DESC);

CREATE TABLE IF NOT EXISTS chats (
  id TEXT PRIMARY KEY,
  client_id TEXT UNIQUE NOT NULL,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  handle TEXT NOT NULL,
  description TEXT DEFAULT '',
  avatar_url TEXT DEFAULT '',
  created_by TEXT NOT NULL,
  member_uids_json TEXT DEFAULT '[]',
  last_message_preview TEXT DEFAULT '',
  last_message_at INTEGER DEFAULT 0,
  updated_at INTEGER NOT NULL,
  version INTEGER DEFAULT 1,
  sync_status TEXT DEFAULT 'synced'
);
CREATE INDEX IF NOT EXISTS idx_chats_handle ON chats(handle);
CREATE INDEX IF NOT EXISTS idx_chats_last ON chats(last_message_at DESC);

CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  client_id TEXT UNIQUE NOT NULL,
  chat_id TEXT NOT NULL,
  sender_uid TEXT NOT NULL,
  sender_username TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  text TEXT DEFAULT '',
  media_kind TEXT DEFAULT 'none',
  media_url TEXT DEFAULT '',
  media_mime TEXT DEFAULT '',
  media_size_bytes INTEGER DEFAULT 0,
  reply_to_id TEXT DEFAULT '',
  reply_to_preview TEXT DEFAULT '',
  reply_to_sender TEXT DEFAULT '',
  mentions_json TEXT DEFAULT '[]',
  edited_at INTEGER DEFAULT 0,
  deleted INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  version INTEGER DEFAULT 1,
  sync_status TEXT DEFAULT 'synced'
);
CREATE INDEX IF NOT EXISTS idx_messages_chat ON messages(chat_id, created_at ASC);

CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY,
  client_id TEXT UNIQUE NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  chat_id TEXT DEFAULT '',
  target_preview TEXT DEFAULT '',
  reporter_uid TEXT NOT NULL,
  reporter_username TEXT NOT NULL,
  reason TEXT NOT NULL,
  status TEXT DEFAULT 'open',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  version INTEGER DEFAULT 1,
  sync_status TEXT DEFAULT 'synced'
);

CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  recipient_uid TEXT NOT NULL,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  ref_chat_id TEXT DEFAULT '',
  ref_post_id TEXT DEFAULT '',
  read INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS outbox_queue (
  id TEXT PRIMARY KEY,
  client_id TEXT UNIQUE NOT NULL,
  op TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  local_blob_key TEXT DEFAULT '',
  attempts INTEGER DEFAULT 0,
  next_retry_at INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending',
  last_error TEXT DEFAULT '',
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_outbox_status ON outbox_queue(status, next_retry_at ASC);

CREATE TABLE IF NOT EXISTS kv_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

function safeParseJson<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== 'string' || !raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export class KuchatSqliteStore {
  private db: Database | null = null;
  private initPromise: Promise<void> | null = null;
  private persistTimer: number | null = null;
  public engineMode: 'sqlite-wasm' | 'memory-fallback' = 'sqlite-wasm';
  private listeners = new Set<() => void>();

  // Memory fallback maps if WASM fails in an exotic environment
  private memUsers = new Map<string, SocialUser>();
  private memPosts = new Map<string, SocialPost>();
  private memComments = new Map<string, SocialComment>();
  private memStories = new Map<string, SocialStory>();
  private memChats = new Map<string, SocialChat>();
  private memMessages = new Map<string, SocialMessage>();
  private memReports = new Map<string, SocialReport>();
  private memNotifs = new Map<string, SocialNotification>();
  private memOutbox = new Map<string, OutboxItem>();
  private memKv = new Map<string, string>();
  private memFollows = new Set<string>();

  public subscribeChange(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private emitChange(): void {
    this.listeners.forEach((cb) => {
      try {
        cb();
      } catch {
        // ignore listener errors
      }
    });
  }

  public async init(): Promise<void> {
    if (this.initPromise) return this.initPromise;
    this.initPromise = (async () => {
      try {
        const loader =
          typeof initSqlJs === 'function'
            ? initSqlJs
            : (initSqlJs as unknown as { default?: typeof initSqlJs }).default;

        if (!loader) throw new Error('sql.js initializer unavailable');

        const SQL = await loader({
          locateFile: (file: string) => `/social/${file}`,
        });

        const savedBytes = await idbGet<Uint8Array>(STORE_SNAPSHOT, SNAPSHOT_KEY);
        this.db = savedBytes && savedBytes.byteLength > 0 ? new SQL.Database(savedBytes) : new SQL.Database();
        this.db.run(SCHEMA_SQL);
        try {
          this.db.run("ALTER TABLE users ADD COLUMN extra_json TEXT DEFAULT '{}'");
        } catch {}
        try {
          this.db.run("ALTER TABLE chats ADD COLUMN extra_json TEXT DEFAULT '{}'");
        } catch {}
        try {
          this.db.run("ALTER TABLE posts ADD COLUMN extra_json TEXT DEFAULT '{}'");
        } catch {}
        try {
          this.db.run("ALTER TABLE stories ADD COLUMN extra_json TEXT DEFAULT '{}'");
        } catch {}
        try {
          this.db.run("ALTER TABLE messages ADD COLUMN extra_json TEXT DEFAULT '{}'");
        } catch {}
        try {
          this.db.run("ALTER TABLE notifications ADD COLUMN extra_json TEXT DEFAULT '{}'");
        } catch {}
        this.engineMode = 'sqlite-wasm';

        if (typeof window !== 'undefined') {
          const flushSync = () => {
            void this.flushNow();
          };
          window.addEventListener('pagehide', flushSync);
          document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') flushSync();
          });
        }
      } catch (err) {
        console.warn('KUCHAT SQLite WASM fallback note:', err);
        this.db = null;
        this.engineMode = 'memory-fallback';
      }
    })();
    return this.initPromise;
  }

  private schedulePersist(): void {
    this.emitChange();
    if (!this.db) return;
    if (this.persistTimer !== null) {
      window.clearTimeout(this.persistTimer);
    }
    this.persistTimer = window.setTimeout(() => {
      this.persistTimer = null;
      void this.flushNow();
    }, 350);
  }

  public async flushNow(): Promise<void> {
    if (!this.db) return;
    try {
      const exported = this.db.export();
      await idbSet(STORE_SNAPSHOT, SNAPSHOT_KEY, exported);
    } catch {
      // ignore IndexedDB quota errors silently
    }
  }

  private queryAll<T extends Record<string, SqlValue>>(sql: string, params: SqlValue[] = []): T[] {
    if (!this.db) return [];
    const stmt = this.db.prepare(sql);
    const rows: T[] = [];
    try {
      stmt.bind(params);
      while (stmt.step()) {
        rows.push(stmt.getAsObject() as T);
      }
    } finally {
      stmt.free();
    }
    return rows;
  }

  private runSql(sql: string, params: SqlValue[] = []): void {
    if (!this.db) return;
    this.db.run(sql, params);
  }

  // ---------- KV META ----------
  public getMeta(key: string): string | null {
    if (!this.db) return this.memKv.get(key) ?? null;
    const rows = this.queryAll<{ value: string }>('SELECT value FROM kv_meta WHERE key = ?', [key]);
    return rows[0]?.value ?? null;
  }

  public setMeta(key: string, value: string): void {
    if (!this.db) {
      this.memKv.set(key, value);
      this.emitChange();
      return;
    }
    this.runSql('INSERT OR REPLACE INTO kv_meta (key, value) VALUES (?, ?)', [key, value]);
    this.schedulePersist();
  }

  public getCachedQuota(): StorageQuotaState {
    const raw = this.getMeta('storage_quota');
    const parsed = safeParseJson<Partial<StorageQuotaState>>(raw, {});
    const usedBytes = Number(parsed.usedBytes) || 0;
    const limitBytes = QUOTA_LOCK_BYTES;
    const manualLock = Boolean(parsed.manualLock);
    return {
      usedBytes,
      limitBytes,
      manualLock,
      locked: manualLock || Boolean(parsed.locked) || usedBytes >= limitBytes,
      objectCount: Number(parsed.objectCount) || 0,
      updatedAt: Number(parsed.updatedAt) || 0,
      source: 'cache',
    };
  }

  public setCachedQuota(quota: StorageQuotaState): void {
    this.setMeta('storage_quota', JSON.stringify(quota));
  }

  // ---------- USERS ----------
  public upsertUser(user: SocialUser, authoritativeRemote = false): void {
    if (isPhantomGuestUser(user)) return;
    const normalized: SocialUser = {
      ...user,
      username: normalizeUsername(user.username || user.displayName || user.uid),
    };
    if (!this.db) {
      const existing = this.memUsers.get(normalized.uid);
      if (!existing || authoritativeRemote || resolveLwwConflict(existing, normalized) === 'remote') {
        this.memUsers.set(normalized.uid, normalized);
        this.emitChange();
      }
      return;
    }
    const existing = this.getUserByUid(normalized.uid);
    if (existing) {
      const hasPendingLocalUserWrite =
        authoritativeRemote &&
        this.listOutbox().some((ob) => ob.op === 'UPSERT_USER' && ob.entityId === normalized.uid);
      if ((!authoritativeRemote || hasPendingLocalUserWrite) && resolveLwwConflict(existing, normalized) === 'local') {
        return;
      }
    }

    const extraJson = JSON.stringify({
      blocked: Boolean(normalized.blocked),
      bannedUntil: Number(normalized.bannedUntil) || 0,
      banReason: normalized.banReason || '',
      verified: Boolean(normalized.verified),
      isPlus: Boolean(normalized.isPlus),
      frameStyle: normalized.frameStyle || 'none',
      badgeStyle: normalized.badgeStyle || 'check',
      ghostMode: Boolean(normalized.ghostMode),
      friendsOnlyMessages: Boolean(normalized.friendsOnlyMessages),
      moodStatus: normalized.moodStatus || '',
      chatWallpaper: normalized.chatWallpaper || 'default',
      snapStreak: Number(normalized.snapStreak) || 0,
      followersCount: Number(normalized.followersCount) || 0,
      followingCount: Number(normalized.followingCount) || 0,
      statusNote: normalized.statusNote || '',
      statusNoteUpdatedAt: Number(normalized.statusNoteUpdatedAt) || 0,
      createdAt: Number(normalized.createdAt) || Number(existing?.createdAt) || Number(normalized.updatedAt) || Date.now(),
    });

    this.runSql(
      `INSERT OR REPLACE INTO users (uid, username, display_name, email, phone, bio, avatar_url, is_admin, extra_json, last_seen_at, updated_at, version)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        normalized.uid,
        normalized.username,
        normalized.displayName,
        normalized.email || '',
        normalized.phone || '',
        normalized.bio || '',
        normalized.avatarUrl || '',
        normalized.isAdmin ? 1 : 0,
        extraJson,
        normalized.lastSeenAt || Date.now(),
        normalized.updatedAt || Date.now(),
        normalized.version || 1,
      ]
    );
    this.schedulePersist();
  }

  public isFollowing(followerUid: string, followingUid: string): boolean {
    if (!this.db) return this.memFollows.has(`${followerUid}:${followingUid}`);
    const rows = this.queryAll<{ c: number }>(
      'SELECT COUNT(*) as c FROM follows WHERE follower_uid = ? AND following_uid = ?',
      [followerUid, followingUid]
    );
    return Number(rows[0]?.c || 0) > 0;
  }

  public listFollowingUids(followerUid: string): string[] {
    if (!this.db) {
      return Array.from(this.memFollows)
        .filter((k) => k.startsWith(`${followerUid}:`))
        .map((k) => k.split(':')[1]);
    }
    return this.queryAll<{ following_uid: string }>(
      'SELECT following_uid FROM follows WHERE follower_uid = ?',
      [followerUid]
    ).map((r) => String(r.following_uid));
  }

  public toggleFollowLocal(followerUid: string, followingUid: string): boolean {
    const currently = this.isFollowing(followerUid, followingUid);
    const next = !currently;
    if (!this.db) {
      const k = `${followerUid}:${followingUid}`;
      if (next) this.memFollows.add(k);
      else this.memFollows.delete(k);
      this.emitChange();
      return next;
    }
    if (next) {
      this.runSql('INSERT OR IGNORE INTO follows (follower_uid, following_uid, created_at) VALUES (?, ?, ?)', [
        followerUid,
        followingUid,
        Date.now(),
      ]);
    } else {
      this.runSql('DELETE FROM follows WHERE follower_uid = ? AND following_uid = ?', [followerUid, followingUid]);
    }
    this.schedulePersist();
    return next;
  }

  public getUserByUid(uid: string): SocialUser | null {
    if (!this.db) return this.memUsers.get(uid) ?? null;
    const rows = this.queryAll<Record<string, SqlValue>>('SELECT * FROM users WHERE uid = ?', [uid]);
    return rows[0] ? this.mapUserRow(rows[0]) : null;
  }

  public getUserByUsername(username: string): SocialUser | null {
    const clean = normalizeUsername(username);
    if (!this.db) {
      for (const u of this.memUsers.values()) {
        if (u.username === clean) return u;
      }
      return null;
    }
    const rows = this.queryAll<Record<string, SqlValue>>('SELECT * FROM users WHERE username = ?', [clean]);
    return rows[0] ? this.mapUserRow(rows[0]) : null;
  }

  public listUsers(): SocialUser[] {
    if (!this.db) {
      return Array.from(this.memUsers.values())
        .filter((u) => !isPhantomGuestUser(u))
        .sort((a, b) => b.lastSeenAt - a.lastSeenAt);
    }
    return this.queryAll<Record<string, SqlValue>>('SELECT * FROM users ORDER BY last_seen_at DESC LIMIT 200')
      .map((r) => this.mapUserRow(r))
      .filter((u) => !isPhantomGuestUser(u));
  }

  public deleteUserLocal(uid: string): void {
    if (!uid) return;
    if (!this.db) {
      this.memUsers.delete(uid);
      this.emitChange();
      return;
    }
    this.runSql('DELETE FROM users WHERE uid = ?', [uid]);
    this.runSql('DELETE FROM follows WHERE follower_uid = ? OR following_uid = ?', [uid, uid]);
    this.schedulePersist();
  }

  public purgeOldChatMessagesLocal(cutoffMs: number): number {
    if (!this.db) {
      let deleted = 0;
      for (const [id, m] of this.memMessages.entries()) {
        if ((m.createdAt || 0) < cutoffMs) {
          this.memMessages.delete(id);
          deleted++;
        }
      }
      if (deleted > 0) this.emitChange();
      return deleted;
    }
    const rows = this.queryAll<{ c: number }>('SELECT COUNT(*) as c FROM messages WHERE created_at < ?', [cutoffMs]);
    const count = Number(rows[0]?.c || 0);
    if (count > 0) {
      this.runSql('DELETE FROM messages WHERE created_at < ?', [cutoffMs]);
      this.schedulePersist();
    }
    return count;
  }

  private mapUserRow(r: Record<string, SqlValue>): SocialUser {
    const extra = safeParseJson<Partial<SocialUser>>(r.extra_json, {});
    return {
      uid: String(r.uid || ''),
      username: String(r.username || ''),
      displayName: String(r.display_name || ''),
      email: String(r.email || '') || undefined,
      phone: String(r.phone || '') || undefined,
      bio: String(r.bio || '') || undefined,
      avatarUrl: String(r.avatar_url || '') || undefined,
      isAdmin: Number(r.is_admin) === 1,
      blocked: Boolean(extra.blocked),
      bannedUntil: Number(extra.bannedUntil) || 0,
      banReason: extra.banReason || '',
      verified: Boolean(extra.verified),
      isPlus: Boolean(extra.isPlus),
      frameStyle: extra.frameStyle || 'none',
      badgeStyle: extra.badgeStyle || 'check',
      ghostMode: Boolean(extra.ghostMode),
      friendsOnlyMessages: Boolean(extra.friendsOnlyMessages),
      moodStatus: extra.moodStatus || '',
      chatWallpaper: extra.chatWallpaper || 'default',
      snapStreak: Number(extra.snapStreak) || 0,
      followersCount: Number(extra.followersCount) || 0,
      followingCount: Number(extra.followingCount) || 0,
      statusNote: extra.statusNote || '',
      statusNoteUpdatedAt: Number(extra.statusNoteUpdatedAt) || 0,
      createdAt: Number(extra.createdAt) || Number(r.updated_at) || 0,
      lastSeenAt: Number(r.last_seen_at) || 0,
      updatedAt: Number(r.updated_at) || 0,
      version: Number(r.version) || 1,
    };
  }

  // ---------- POSTS & COMMENTS ----------
  public upsertPost(post: SocialPost): void {
    if (!this.db) {
      const existing = this.memPosts.get(post.id);
      if (!existing || resolveLwwConflict(existing, post) === 'remote') {
        this.memPosts.set(post.id, post);
        this.emitChange();
      }
      return;
    }
    const existingRows = this.queryAll<Record<string, SqlValue>>('SELECT updated_at, version FROM posts WHERE id = ? OR client_id = ?', [
      post.id,
      post.clientId,
    ]);
    if (existingRows[0]) {
      const localMeta = {
        updatedAt: Number(existingRows[0].updated_at) || 0,
        version: Number(existingRows[0].version) || 1,
      };
      if (resolveLwwConflict(localMeta, post) === 'local') return;
    }

    const postExtra = JSON.stringify({
      bgTheme: post.bgTheme || 'none',
      pinned: Boolean(post.pinned),
      feeling: post.feeling || '',
      location: post.location || '',
      editedAt: post.editedAt || 0,
      repostOf: post.repostOf || null,
      reactions: post.reactions || {},
      poll: post.poll || null,
      viewsCount: Number(post.viewsCount) || 0,
    });

    this.runSql(
      `INSERT OR REPLACE INTO posts (
        id, client_id, author_uid, author_username, author_name, author_avatar,
        text, media_kind, media_url, media_mime, media_size_bytes,
        likes_count, comments_count, liked_by_me, mentions_json,
        created_at, updated_at, version, deleted, sync_status, extra_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        post.id,
        post.clientId,
        post.authorUid,
        post.authorUsername,
        post.authorName,
        post.authorAvatar || '',
        post.text || '',
        post.mediaKind || 'none',
        post.mediaUrl || '',
        post.mediaMime || '',
        post.mediaSizeBytes || 0,
        post.likesCount || 0,
        post.commentsCount || 0,
        post.likedByMe ? 1 : 0,
        JSON.stringify(post.mentions || []),
        post.createdAt,
        post.updatedAt,
        post.version || 1,
        post.deleted ? 1 : 0,
        post.syncStatus || 'synced',
        postExtra,
      ]
    );
    this.schedulePersist();
  }

  public listPosts(limit = 100): SocialPost[] {
    if (!this.db) {
      return Array.from(this.memPosts.values())
        .filter((p) => !p.deleted)
        .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.createdAt - a.createdAt)
        .slice(0, limit);
    }
    return this.queryAll<Record<string, SqlValue>>(
      'SELECT * FROM posts WHERE deleted = 0 ORDER BY created_at DESC LIMIT ?',
      [limit]
    )
      .map((r) => {
        const extra = safeParseJson<Partial<SocialPost>>(r.extra_json, {});
        return {
          id: String(r.id),
          clientId: String(r.client_id),
          authorUid: String(r.author_uid),
          authorUsername: String(r.author_username),
          authorName: String(r.author_name),
          authorAvatar: String(r.author_avatar || '') || undefined,
          text: String(r.text || ''),
          mediaKind: (String(r.media_kind || 'none') as SocialPost['mediaKind']),
          mediaUrl: String(r.media_url || '') || undefined,
          mediaMime: String(r.media_mime || '') || undefined,
          mediaSizeBytes: Number(r.media_size_bytes) || 0,
          likesCount: Number(r.likes_count) || 0,
          commentsCount: Number(r.comments_count) || 0,
          viewsCount: Number(extra.viewsCount) || 0,
          likedByMe: Number(r.liked_by_me) === 1,
          bgTheme: extra.bgTheme || 'none',
          pinned: Boolean(extra.pinned),
          feeling: extra.feeling || undefined,
          location: extra.location || undefined,
          editedAt: extra.editedAt || undefined,
          repostOf: extra.repostOf || undefined,
          reactions: extra.reactions || {},
          poll: extra.poll || undefined,
          mentions: safeParseJson<string[]>(r.mentions_json, []),
          createdAt: Number(r.created_at) || 0,
          updatedAt: Number(r.updated_at) || 0,
          version: Number(r.version) || 1,
          deleted: Number(r.deleted) === 1,
          syncStatus: (String(r.sync_status || 'synced') as SocialPost['syncStatus']),
        };
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.createdAt - a.createdAt);
  }

  public deletePostLocal(postId: string): void {
    if (!postId) return;
    if (!this.db) {
      this.memPosts.delete(postId);
      for (const [cid, c] of this.memComments.entries()) {
        if (c.postId === postId) this.memComments.delete(cid);
      }
      this.emitChange();
      return;
    }
    this.runSql('DELETE FROM post_comments WHERE post_id = ?', [postId]);
    this.runSql('DELETE FROM posts WHERE id = ?', [postId]);
    this.schedulePersist();
  }

  public upsertComment(c: SocialComment): void {
    if (!this.db) {
      this.memComments.set(c.id, c);
      this.emitChange();
      return;
    }
    this.runSql(
      `INSERT OR REPLACE INTO post_comments (
        id, client_id, post_id, author_uid, author_username, author_name, text,
        created_at, updated_at, version, deleted, sync_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        c.id,
        c.clientId,
        c.postId,
        c.authorUid,
        c.authorUsername,
        c.authorName,
        c.text,
        c.createdAt,
        c.updatedAt,
        c.version || 1,
        c.deleted ? 1 : 0,
        c.syncStatus || 'synced',
      ]
    );
    this.schedulePersist();
  }

  public listComments(postId: string): SocialComment[] {
    if (!this.db) {
      return Array.from(this.memComments.values())
        .filter((c) => c.postId === postId && !c.deleted)
        .sort((a, b) => a.createdAt - b.createdAt);
    }
    return this.queryAll<Record<string, SqlValue>>(
      'SELECT * FROM post_comments WHERE post_id = ? AND deleted = 0 ORDER BY created_at ASC',
      [postId]
    ).map((r) => ({
      id: String(r.id),
      clientId: String(r.client_id),
      postId: String(r.post_id),
      authorUid: String(r.author_uid),
      authorUsername: String(r.author_username),
      authorName: String(r.author_name),
      text: String(r.text || ''),
      createdAt: Number(r.created_at) || 0,
      updatedAt: Number(r.updated_at) || 0,
      version: Number(r.version) || 1,
      deleted: Number(r.deleted) === 1,
      syncStatus: String(r.sync_status || 'synced') as SocialComment['syncStatus'],
    }));
  }

  // ---------- STORIES ----------
  public upsertStory(s: SocialStory): void {
    if (!this.db) {
      this.memStories.set(s.id, s);
      this.emitChange();
      return;
    }
    const storyExtra = JSON.stringify({
      stickerText: s.stickerText || '',
      viewerUids: s.viewerUids || [],
    });
    this.runSql(
      `INSERT OR REPLACE INTO stories (
        id, client_id, author_uid, author_username, author_name, author_avatar,
        caption, media_kind, media_url, media_size_bytes, bg_gradient,
        created_at, expires_at, updated_at, version, deleted, sync_status, extra_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        s.id,
        s.clientId,
        s.authorUid,
        s.authorUsername,
        s.authorName,
        s.authorAvatar || '',
        s.caption || '',
        s.mediaKind || 'none',
        s.mediaUrl || '',
        s.mediaSizeBytes || 0,
        s.bgGradient || '',
        s.createdAt,
        s.expiresAt,
        s.updatedAt,
        s.version || 1,
        s.deleted ? 1 : 0,
        s.syncStatus || 'synced',
        storyExtra,
      ]
    );
    this.schedulePersist();
  }

  public listActiveStories(): SocialStory[] {
    const now = Date.now();
    if (!this.db) {
      return Array.from(this.memStories.values())
        .filter((s) => !s.deleted && s.expiresAt > now)
        .sort((a, b) => b.createdAt - a.createdAt);
    }
    return this.queryAll<Record<string, SqlValue>>(
      'SELECT * FROM stories WHERE deleted = 0 AND expires_at > ? ORDER BY created_at DESC LIMIT 40',
      [now]
    ).map((r) => {
      const extra = safeParseJson<Partial<SocialStory>>(r.extra_json, {});
      return {
        id: String(r.id),
        clientId: String(r.client_id),
        authorUid: String(r.author_uid),
        authorUsername: String(r.author_username),
        authorName: String(r.author_name),
        authorAvatar: String(r.author_avatar || '') || undefined,
        caption: String(r.caption || ''),
        mediaKind: String(r.media_kind || 'none') as SocialStory['mediaKind'],
        mediaUrl: String(r.media_url || '') || undefined,
        mediaSizeBytes: Number(r.media_size_bytes) || 0,
        bgGradient: String(r.bg_gradient || '') || undefined,
        stickerText: extra.stickerText || undefined,
        viewerUids: Array.isArray(extra.viewerUids) ? extra.viewerUids : [],
        createdAt: Number(r.created_at) || 0,
        expiresAt: Number(r.expires_at) || 0,
        updatedAt: Number(r.updated_at) || 0,
        version: Number(r.version) || 1,
        deleted: Number(r.deleted) === 1,
        syncStatus: String(r.sync_status || 'synced') as SocialStory['syncStatus'],
      };
    });
  }

  public deleteStoryLocal(storyId: string): void {
    if (!storyId) return;
    if (!this.db) {
      this.memStories.delete(storyId);
      this.emitChange();
      return;
    }
    this.runSql('DELETE FROM stories WHERE id = ?', [storyId]);
    this.schedulePersist();
  }

  public purgeExpiredStoriesLocal(now = Date.now()): void {
    if (!this.db) {
      let changed = false;
      for (const [id, s] of this.memStories.entries()) {
        if (s.deleted || s.expiresAt <= now) {
          this.memStories.delete(id);
          changed = true;
        }
      }
      if (changed) this.emitChange();
      return;
    }
    const rows = this.queryAll<{ c: number }>('SELECT COUNT(*) as c FROM stories WHERE deleted = 1 OR expires_at <= ?', [now]);
    if (Number(rows[0]?.c || 0) > 0) {
      this.runSql('DELETE FROM stories WHERE deleted = 1 OR expires_at <= ?', [now]);
      this.schedulePersist();
    }
  }

  // ---------- CHATS & GROUPS ----------
  public upsertChat(chat: SocialChat): void {
    if (isPhantomDmChat(chat)) return;
    const normalizedHandle = normalizeUsername(chat.handle || chat.title || chat.id);
    const clean: SocialChat = { ...chat, handle: normalizedHandle };
    if (!this.db) {
      const existing = this.memChats.get(clean.id);
      if (!existing || resolveLwwConflict(existing, clean) === 'remote') {
        this.memChats.set(clean.id, clean);
        this.emitChange();
      }
      return;
    }
    const existingRows = this.queryAll<Record<string, SqlValue>>(
      'SELECT updated_at, version FROM chats WHERE id = ? OR client_id = ?',
      [clean.id, clean.clientId]
    );
    if (existingRows[0]) {
      const localMeta = {
        updatedAt: Number(existingRows[0].updated_at) || 0,
        version: Number(existingRows[0].version) || 1,
      };
      if (resolveLwwConflict(localMeta, clean) === 'local') return;
    }

    const chatExtra = JSON.stringify({
      adminUids: clean.adminUids || [],
      bannedUids: clean.bannedUids || [],
      pendingJoinUids: clean.pendingJoinUids || [],
      isPrivate: Boolean(clean.isPrivate),
      inviteCode: clean.inviteCode || '',
      pinnedMessageId: clean.pinnedMessageId || '',
    });

    this.runSql(
      `INSERT OR REPLACE INTO chats (
        id, client_id, kind, title, handle, description, avatar_url, created_by,
        member_uids_json, last_message_preview, last_message_at, updated_at, version, sync_status, extra_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        clean.id,
        clean.clientId,
        clean.kind,
        clean.title,
        clean.handle,
        clean.description || '',
        clean.avatarUrl || '',
        clean.createdBy,
        JSON.stringify(clean.memberUids || []),
        clean.lastMessagePreview || '',
        clean.lastMessageAt || 0,
        clean.updatedAt || Date.now(),
        clean.version || 1,
        clean.syncStatus || 'synced',
        chatExtra,
      ]
    );
    this.schedulePersist();
  }

  public listChats(): SocialChat[] {
    if (!this.db) {
      return Array.from(this.memChats.values())
        .filter((c) => !isPhantomDmChat(c))
        .sort((a, b) => b.lastMessageAt - a.lastMessageAt);
    }
    return this.queryAll<Record<string, SqlValue>>(
      'SELECT * FROM chats ORDER BY last_message_at DESC, updated_at DESC'
    )
      .map((r) => this.mapChatRow(r))
      .filter((c) => !isPhantomDmChat(c));
  }

  public getChatById(chatId: string): SocialChat | null {
    if (!this.db) return this.memChats.get(chatId) ?? null;
    const rows = this.queryAll<Record<string, SqlValue>>('SELECT * FROM chats WHERE id = ?', [chatId]);
    return rows[0] ? this.mapChatRow(rows[0]) : null;
  }

  public findChatByHandle(handle: string): SocialChat | null {
    const clean = normalizeUsername(handle);
    if (!this.db) {
      for (const c of this.memChats.values()) {
        if (c.handle === clean) return c;
      }
      return null;
    }
    const rows = this.queryAll<Record<string, SqlValue>>('SELECT * FROM chats WHERE handle = ? LIMIT 1', [clean]);
    return rows[0] ? this.mapChatRow(rows[0]) : null;
  }

  public findDmChatBetween(uidA: string, uidB: string): SocialChat | null {
    if (!uidA || !uidB || uidA === uidB) return null;
    const matches = this.listChats().filter(
      (c) => c.kind === 'dm' && c.memberUids.includes(uidA) && c.memberUids.includes(uidB)
    );
    if (matches.length === 0) return null;
    matches.sort((a, b) => {
      const aHas = a.lastMessagePreview ? 1 : 0;
      const bHas = b.lastMessagePreview ? 1 : 0;
      if (aHas !== bHas) return bHas - aHas;
      if ((b.lastMessageAt || 0) !== (a.lastMessageAt || 0)) return (b.lastMessageAt || 0) - (a.lastMessageAt || 0);
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
    return matches[0];
  }

  public clearSessionDataOnLogout(): void {
    if (!this.db) {
      this.memChats.clear();
      this.memMessages.clear();
      this.memNotifs.clear();
      this.memFollows.clear();
      this.memOutbox.clear();
      this.emitChange();
      return;
    }
    this.runSql('DELETE FROM messages');
    this.runSql('DELETE FROM chats');
    this.runSql('DELETE FROM notifications');
    this.runSql('DELETE FROM follows');
    this.runSql('DELETE FROM outbox_queue');
    this.runSql('DELETE FROM meta WHERE key = ?', ['active_uid']);
    this.schedulePersist();
  }

  public purgePhantomAndDuplicateData(currentUid?: string): number {
    let removed = 0;
    const activeUid = isValidRealUid(currentUid) ? currentUid! : '';

    if (!this.db) {
      for (const [uid, u] of this.memUsers.entries()) {
        if (isPhantomGuestUser(u)) {
          this.memUsers.delete(uid);
          removed++;
        }
      }
      const dmGroups = new Map<string, SocialChat[]>();
      const validChatIds = new Set<string>();
      for (const [id, c] of this.memChats.entries()) {
        const shouldDropDm = c.kind === 'dm' && (!activeUid || !c.memberUids.includes(activeUid));
        const shouldDropGroup = c.kind !== 'dm' && activeUid && !isChatMember(c, activeUid);
        if (isPhantomDmChat(c) || shouldDropDm || shouldDropGroup) {
          this.memChats.delete(id);
          for (const [mk, m] of this.memMessages.entries()) {
            if (m.chatId === id) this.memMessages.delete(mk);
          }
          removed++;
          continue;
        }
        validChatIds.add(id);
        if (c.kind === 'dm') {
          const key = [...c.memberUids].sort().join('__');
          const arr = dmGroups.get(key) || [];
          arr.push(c);
          dmGroups.set(key, arr);
        }
      }
      for (const [mk, m] of this.memMessages.entries()) {
        if (!validChatIds.has(m.chatId)) {
          this.memMessages.delete(mk);
          removed++;
        }
      }
      dmGroups.forEach((arr) => {
        if (arr.length <= 1) return;
        arr.sort((a, b) => {
          const aHas = a.lastMessagePreview ? 1 : 0;
          const bHas = b.lastMessagePreview ? 1 : 0;
          if (aHas !== bHas) return bHas - aHas;
          return (b.lastMessageAt || 0) - (a.lastMessageAt || 0);
        });
        const keep = arr[0];
        arr.slice(1).forEach((dup) => {
          for (const [mk, m] of this.memMessages.entries()) {
            if (m.chatId === dup.id) {
              this.memMessages.set(mk, { ...m, chatId: keep.id });
            }
          }
          this.memChats.delete(dup.id);
          removed++;
        });
      });
      if (removed > 0) this.emitChange();
      return removed;
    }

    const allUsers = this.queryAll<Record<string, SqlValue>>('SELECT * FROM users').map((r) => this.mapUserRow(r));
    allUsers.forEach((u) => {
      if (isPhantomGuestUser(u)) {
        this.runSql('DELETE FROM users WHERE uid = ?', [u.uid]);
        this.runSql('DELETE FROM follows WHERE follower_uid = ? OR following_uid = ?', [u.uid, u.uid]);
        removed++;
      }
    });

    const allChats = this.queryAll<Record<string, SqlValue>>('SELECT * FROM chats').map((r) => this.mapChatRow(r));
    const dmGroups = new Map<string, SocialChat[]>();
    const validChatIds = new Set<string>();
    allChats.forEach((c) => {
      const shouldDropDm = c.kind === 'dm' && (!activeUid || !c.memberUids.includes(activeUid));
      const shouldDropGroup = c.kind !== 'dm' && activeUid && !isChatMember(c, activeUid);
      if (isPhantomDmChat(c) || shouldDropDm || shouldDropGroup) {
        this.runSql('DELETE FROM messages WHERE chat_id = ?', [c.id]);
        this.runSql('DELETE FROM chats WHERE id = ?', [c.id]);
        removed++;
        return;
      }
      validChatIds.add(c.id);
      if (c.kind === 'dm') {
        const key = [...c.memberUids].sort().join('__');
        const arr = dmGroups.get(key) || [];
        arr.push(c);
        dmGroups.set(key, arr);
      }
    });

    if (validChatIds.size === 0) {
      this.runSql('DELETE FROM messages');
    } else {
      const msgChats = this.queryAll<{ chat_id: string }>('SELECT DISTINCT chat_id FROM messages');
      msgChats.forEach((row) => {
        if (!validChatIds.has(String(row.chat_id))) {
          this.runSql('DELETE FROM messages WHERE chat_id = ?', [String(row.chat_id)]);
          removed++;
        }
      });
    }

    dmGroups.forEach((arr) => {
      if (arr.length <= 1) return;
      arr.sort((a, b) => {
        const aHas = a.lastMessagePreview ? 1 : 0;
        const bHas = b.lastMessagePreview ? 1 : 0;
        if (aHas !== bHas) return bHas - aHas;
        if ((b.lastMessageAt || 0) !== (a.lastMessageAt || 0)) return (b.lastMessageAt || 0) - (a.lastMessageAt || 0);
        return (b.updatedAt || 0) - (a.updatedAt || 0);
      });
      const keep = arr[0];
      arr.slice(1).forEach((dup) => {
        this.runSql('UPDATE messages SET chat_id = ? WHERE chat_id = ?', [keep.id, dup.id]);
        this.runSql('DELETE FROM chats WHERE id = ?', [dup.id]);
        removed++;
      });
    });

    if (removed > 0) this.schedulePersist();
    return removed;
  }

  public deleteChatLocal(chatId: string): void {
    if (!this.db) {
      this.memChats.delete(chatId);
      for (const [k, m] of this.memMessages.entries()) {
        if (m.chatId === chatId) this.memMessages.delete(k);
      }
      this.emitChange();
      return;
    }
    this.runSql('DELETE FROM messages WHERE chat_id = ?', [chatId]);
    this.runSql('DELETE FROM chats WHERE id = ?', [chatId]);
    this.schedulePersist();
  }

  private mapChatRow(r: Record<string, SqlValue>): SocialChat {
    const extra = safeParseJson<Partial<SocialChat>>(r.extra_json, {});
    return {
      id: String(r.id),
      clientId: String(r.client_id),
      kind: String(r.kind) as SocialChat['kind'],
      title: String(r.title),
      handle: String(r.handle),
      description: String(r.description || '') || undefined,
      avatarUrl: String(r.avatar_url || '') || undefined,
      createdBy: String(r.created_by),
      memberUids: safeParseJson<string[]>(r.member_uids_json, []),
      adminUids: Array.isArray(extra.adminUids) ? extra.adminUids : [],
      bannedUids: Array.isArray(extra.bannedUids) ? extra.bannedUids : [],
      pendingJoinUids: Array.isArray(extra.pendingJoinUids) ? extra.pendingJoinUids : [],
      isPrivate: Boolean(extra.isPrivate),
      inviteCode: extra.inviteCode || undefined,
      pinnedMessageId: extra.pinnedMessageId || undefined,
      lastMessagePreview: String(r.last_message_preview || '') || undefined,
      lastMessageAt: Number(r.last_message_at) || 0,
      updatedAt: Number(r.updated_at) || 0,
      version: Number(r.version) || 1,
      syncStatus: String(r.sync_status || 'synced') as SocialChat['syncStatus'],
    };
  }

  // ---------- MESSAGES ----------
  public upsertMessage(msg: SocialMessage): void {
    if (!this.db) {
      const existing = this.memMessages.get(msg.id);
      if (!existing || resolveLwwConflict(existing, msg) === 'remote') {
        this.memMessages.set(msg.id, msg);
        this.emitChange();
      }
      return;
    }
    const existingRows = this.queryAll<Record<string, SqlValue>>(
      'SELECT updated_at, version FROM messages WHERE id = ? OR client_id = ?',
      [msg.id, msg.clientId]
    );
    if (existingRows[0]) {
      const localMeta = {
        updatedAt: Number(existingRows[0].updated_at) || 0,
        version: Number(existingRows[0].version) || 1,
      };
      if (resolveLwwConflict(localMeta, msg) === 'local') return;
    }

    const msgExtra = JSON.stringify({
      reactions: msg.reactions || {},
      expiresAt: msg.expiresAt || 0,
    });

    this.runSql(
      `INSERT OR REPLACE INTO messages (
        id, client_id, chat_id, sender_uid, sender_username, sender_name,
        text, media_kind, media_url, media_mime, media_size_bytes,
        reply_to_id, reply_to_preview, reply_to_sender, mentions_json,
        edited_at, deleted, created_at, updated_at, version, sync_status, extra_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        msg.id,
        msg.clientId,
        msg.chatId,
        msg.senderUid,
        msg.senderUsername,
        msg.senderName,
        msg.text || '',
        msg.mediaKind || 'none',
        msg.mediaUrl || '',
        msg.mediaMime || '',
        msg.mediaSizeBytes || 0,
        msg.replyToId || '',
        msg.replyToPreview || '',
        msg.replyToSender || '',
        JSON.stringify(msg.mentions || []),
        msg.editedAt || 0,
        msg.deleted ? 1 : 0,
        msg.createdAt,
        msg.updatedAt,
        msg.version || 1,
        msg.syncStatus || 'synced',
        msgExtra,
      ]
    );
    this.schedulePersist();
  }

  public listMessages(chatId: string, limit = 150): SocialMessage[] {
    const now = Date.now();
    if (!this.db) {
      return Array.from(this.memMessages.values())
        .filter((m) => m.chatId === chatId && (!m.expiresAt || m.expiresAt > now))
        .sort((a, b) => a.createdAt - b.createdAt)
        .slice(-limit);
    }
    return this.queryAll<Record<string, SqlValue>>(
      'SELECT * FROM messages WHERE chat_id = ? ORDER BY created_at ASC LIMIT ?',
      [chatId, limit]
    )
      .map((r) => {
        const extra = safeParseJson<Partial<SocialMessage>>(r.extra_json, {});
        return {
          id: String(r.id),
          clientId: String(r.client_id),
          chatId: String(r.chat_id),
          senderUid: String(r.sender_uid),
          senderUsername: String(r.sender_username),
          senderName: String(r.sender_name),
          text: String(r.text || ''),
          mediaKind: String(r.media_kind || 'none') as SocialMessage['mediaKind'],
          mediaUrl: String(r.media_url || '') || undefined,
          mediaMime: String(r.media_mime || '') || undefined,
          mediaSizeBytes: Number(r.media_size_bytes) || 0,
          replyToId: String(r.reply_to_id || '') || undefined,
          replyToPreview: String(r.reply_to_preview || '') || undefined,
          replyToSender: String(r.reply_to_sender || '') || undefined,
          mentions: safeParseJson<string[]>(r.mentions_json, []),
          reactions: extra.reactions || {},
          expiresAt: Number(extra.expiresAt) || undefined,
          editedAt: Number(r.edited_at) || undefined,
          deleted: Number(r.deleted) === 1,
          createdAt: Number(r.created_at) || 0,
          updatedAt: Number(r.updated_at) || 0,
          version: Number(r.version) || 1,
          syncStatus: String(r.sync_status || 'synced') as SocialMessage['syncStatus'],
        };
      })
      .filter((m) => !m.expiresAt || m.expiresAt > now);
  }

  // ---------- REPORTS ----------
  public upsertReport(rep: SocialReport): void {
    if (!this.db) {
      this.memReports.set(rep.id, rep);
      this.emitChange();
      return;
    }
    this.runSql(
      `INSERT OR REPLACE INTO reports (
        id, client_id, target_type, target_id, chat_id, target_preview,
        reporter_uid, reporter_username, reason, status, created_at, updated_at, version, sync_status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        rep.id,
        rep.clientId,
        rep.targetType,
        rep.targetId,
        rep.chatId || '',
        rep.targetPreview || '',
        rep.reporterUid,
        rep.reporterUsername,
        rep.reason,
        rep.status,
        rep.createdAt,
        rep.updatedAt,
        rep.version || 1,
        rep.syncStatus || 'synced',
      ]
    );
    this.schedulePersist();
  }

  public listReports(): SocialReport[] {
    if (!this.db) {
      return Array.from(this.memReports.values()).sort((a, b) => b.createdAt - a.createdAt);
    }
    return this.queryAll<Record<string, SqlValue>>('SELECT * FROM reports ORDER BY created_at DESC LIMIT 100').map(
      (r) => ({
        id: String(r.id),
        clientId: String(r.client_id),
        targetType: String(r.target_type) as SocialReport['targetType'],
        targetId: String(r.target_id),
        chatId: String(r.chat_id || '') || undefined,
        targetPreview: String(r.target_preview || ''),
        reporterUid: String(r.reporter_uid),
        reporterUsername: String(r.reporter_username),
        reason: String(r.reason),
        status: String(r.status) as SocialReport['status'],
        createdAt: Number(r.created_at) || 0,
        updatedAt: Number(r.updated_at) || 0,
        version: Number(r.version) || 1,
        syncStatus: String(r.sync_status || 'synced') as SocialReport['syncStatus'],
      })
    );
  }

  // ---------- NOTIFICATIONS ----------
  public upsertNotification(n: SocialNotification): void {
    if (!this.db) {
      this.memNotifs.set(n.id, n);
      this.emitChange();
      return;
    }
    const extraJson = JSON.stringify({
      actorUid: n.actorUid || '',
      actorName: n.actorName || '',
      actorAvatar: n.actorAvatar || '',
    });
    this.runSql(
      `INSERT OR REPLACE INTO notifications (id, recipient_uid, kind, title, body, ref_chat_id, ref_post_id, read, created_at, extra_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        n.id,
        n.recipientUid,
        n.kind,
        n.title,
        n.body,
        n.refChatId || '',
        n.refPostId || '',
        n.read ? 1 : 0,
        n.createdAt,
        extraJson,
      ]
    );
    this.schedulePersist();
  }

  public listNotifications(uid: string): SocialNotification[] {
    if (!this.db) {
      return Array.from(this.memNotifs.values())
        .filter((n) => n.recipientUid === uid || n.recipientUid === 'all')
        .sort((a, b) => b.createdAt - a.createdAt);
    }
    return this.queryAll<Record<string, SqlValue>>(
      'SELECT * FROM notifications WHERE recipient_uid = ? OR recipient_uid = ? ORDER BY created_at DESC LIMIT 80',
      [uid, 'all']
    ).map((r) => {
      const extra = safeParseJson<Partial<SocialNotification>>(r.extra_json, {});
      return {
        id: String(r.id),
        recipientUid: String(r.recipient_uid),
        kind: String(r.kind) as SocialNotification['kind'],
        title: String(r.title),
        body: String(r.body),
        actorUid: extra.actorUid || undefined,
        actorName: extra.actorName || undefined,
        actorAvatar: extra.actorAvatar || undefined,
        refChatId: String(r.ref_chat_id || '') || undefined,
        refPostId: String(r.ref_post_id || '') || undefined,
        read: Number(r.read) === 1,
        createdAt: Number(r.created_at) || 0,
      };
    });
  }

  public markNotificationRead(id: string): void {
    if (!this.db) {
      const item = this.memNotifs.get(id);
      if (item && !item.read) {
        item.read = true;
        this.emitChange();
      }
      return;
    }
    this.runSql('UPDATE notifications SET read = 1 WHERE id = ?', [id]);
    this.schedulePersist();
  }

  public markAllNotificationsRead(uid: string): void {
    if (!this.db) {
      for (const n of this.memNotifs.values()) {
        if (n.recipientUid === uid || n.recipientUid === 'all') n.read = true;
      }
      this.emitChange();
      return;
    }
    this.runSql('UPDATE notifications SET read = 1 WHERE recipient_uid = ? OR recipient_uid = ?', [uid, 'all']);
    this.schedulePersist();
  }

  // ---------- OFFLINE OUTBOX QUEUE ----------
  public enqueueOutbox(item: OutboxItem): void {
    if (!this.db) {
      this.memOutbox.set(item.clientId, item);
      this.emitChange();
      return;
    }
    this.runSql(
      `INSERT OR REPLACE INTO outbox_queue (
        id, client_id, op, entity_id, payload_json, local_blob_key,
        attempts, next_retry_at, status, last_error, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        item.id,
        item.clientId,
        item.op,
        item.entityId,
        item.payloadJson,
        item.localBlobKey || '',
        item.attempts || 0,
        item.nextRetryAt || 0,
        item.status || 'pending',
        item.lastError || '',
        item.createdAt,
      ]
    );
    this.schedulePersist();
  }

  public listOutbox(): OutboxItem[] {
    if (!this.db) {
      return Array.from(this.memOutbox.values()).sort((a, b) => a.createdAt - b.createdAt);
    }
    return this.queryAll<Record<string, SqlValue>>('SELECT * FROM outbox_queue ORDER BY created_at ASC').map((r) => ({
      id: String(r.id),
      clientId: String(r.client_id),
      op: String(r.op) as OutboxItem['op'],
      entityId: String(r.entity_id),
      payloadJson: String(r.payload_json),
      localBlobKey: String(r.local_blob_key || '') || undefined,
      attempts: Number(r.attempts) || 0,
      nextRetryAt: Number(r.next_retry_at) || 0,
      status: String(r.status || 'pending') as OutboxItem['status'],
      lastError: String(r.last_error || '') || undefined,
      createdAt: Number(r.created_at) || 0,
    }));
  }

  public updateOutboxItem(item: OutboxItem): void {
    this.enqueueOutbox(item);
  }

  public removeOutboxItem(id: string): void {
    if (!this.db) {
      for (const [k, v] of this.memOutbox.entries()) {
        if (v.id === id) this.memOutbox.delete(k);
      }
      this.emitChange();
      return;
    }
    this.runSql('DELETE FROM outbox_queue WHERE id = ?', [id]);
    this.schedulePersist();
  }

  public getStats(): { posts: number; chats: number; messages: number; outboxPending: number } {
    if (!this.db) {
      return {
        posts: Array.from(this.memPosts.values()).filter((p) => !p.deleted).length,
        chats: this.memChats.size,
        messages: this.memMessages.size,
        outboxPending: this.memOutbox.size,
      };
    }
    const p = this.queryAll<{ c: number }>('SELECT COUNT(*) as c FROM posts WHERE deleted = 0')[0]?.c || 0;
    const ch = this.queryAll<{ c: number }>('SELECT COUNT(*) as c FROM chats')[0]?.c || 0;
    const m = this.queryAll<{ c: number }>('SELECT COUNT(*) as c FROM messages')[0]?.c || 0;
    const o = this.queryAll<{ c: number }>('SELECT COUNT(*) as c FROM outbox_queue')[0]?.c || 0;
    return { posts: Number(p), chats: Number(ch), messages: Number(m), outboxPending: Number(o) };
  }
}

export const sqliteStore = new KuchatSqliteStore();
