import {
  type OutboxItem,
  type OutboxOperation,
  type SocialChat,
  type SocialComment,
  type SocialMessage,
  type SocialPost,
  type SocialReport,
  type SocialStory,
  type SocialUser,
  type StorageQuotaState,
  STORAGE_LOCKED_MESSAGE_KU,
  computeRetryBackoffMs,
  generateClientId,
  isMediaUploadLocked,
  isPhantomDmChat,
  isPhantomGuestUser,
} from '../core/socialCore';
import {
  deleteOfflineMediaBlob,
  getOfflineMediaBlob,
  saveOfflineMediaBlob,
  sqliteStore,
} from '../db/sqliteStore';
import {
  deletePostRemote,
  deleteStoryRemote,
  joinChatRemote,
  pushChatRemote,
  pushCommentRemote,
  pushMessageRemote,
  pushNotificationRemote,
  pushPostRemote,
  pushReportRemote,
  pushStoryRemote,
  pushUserRemote,
  toggleFollowRemote,
  togglePostLikeRemote,
} from '../services/firebaseSocial';
import {
  QuotaLockedError,
  fetchQuotaState,
  isInlineDbMediaModeEnabled,
  uploadMediaSmart,
} from '../services/r2UploadService';

export interface OutboxFlushSummary {
  processed: number;
  succeeded: number;
  failed: number;
  quotaLockedHit: boolean;
}

class OutboxSyncManager {
  private flushing = false;
  private retryTimer: number | null = null;
  private statusListeners = new Set<(syncing: boolean) => void>();

  public subscribeSyncing(cb: (syncing: boolean) => void): () => void {
    this.statusListeners.add(cb);
    return () => {
      this.statusListeners.delete(cb);
    };
  }

  private setSyncing(val: boolean): void {
    this.statusListeners.forEach((cb) => {
      try {
        cb(val);
      } catch {}
    });
  }

  public startLifecycleListeners(): () => void {
    if (typeof window === 'undefined') return () => {};
    const onOnline = () => {
      void this.flushQueue(true);
    };
    window.addEventListener('online', onOnline);
    const interval = window.setInterval(() => {
      if (navigator.onLine) void this.flushQueue(false);
    }, 15_000);

    return () => {
      window.removeEventListener('online', onOnline);
      window.clearInterval(interval);
      if (this.retryTimer !== null) {
        window.clearTimeout(this.retryTimer);
      }
    };
  }

  public async enqueueAndMaybeSync(params: {
    op: OutboxOperation;
    entityId: string;
    clientId: string;
    payload: unknown;
    mediaBlob?: Blob | null;
    mediaFilename?: string;
    quota?: StorageQuotaState;
  }): Promise<{ syncedNow: boolean; error?: string }> {
    let localBlobKey = '';
    if (params.mediaBlob) {
      const q = params.quota || sqliteStore.getCachedQuota();
      if (!isInlineDbMediaModeEnabled() && isMediaUploadLocked(q, params.mediaBlob.size)) {
        throw new QuotaLockedError(STORAGE_LOCKED_MESSAGE_KU);
      }
      localBlobKey = `blob_${params.clientId}`;
      await saveOfflineMediaBlob(
        localBlobKey,
        params.mediaBlob,
        params.mediaFilename || `kuchat_${Date.now()}.bin`
      );
    }

    const item: OutboxItem = {
      id: generateClientId('obx'),
      clientId: params.clientId,
      op: params.op,
      entityId: params.entityId,
      payloadJson: JSON.stringify(params.payload),
      localBlobKey: localBlobKey || undefined,
      attempts: 0,
      nextRetryAt: 0,
      status: 'pending',
      createdAt: Date.now(),
    };

    sqliteStore.enqueueOutbox(item);

    if (typeof navigator === 'undefined' || navigator.onLine) {
      const summary = await this.flushQueue(true);
      const stillQueued = sqliteStore.listOutbox().find((i) => i.id === item.id);
      if (!stillQueued) return { syncedNow: true };
      return { syncedNow: false, error: stillQueued.lastError || (summary.quotaLockedHit ? STORAGE_LOCKED_MESSAGE_KU : undefined) };
    }

    return { syncedNow: false };
  }

  public async flushQueue(forceAll = false): Promise<OutboxFlushSummary> {
    if (this.flushing) return { processed: 0, succeeded: 0, failed: 0, quotaLockedHit: false };
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return { processed: 0, succeeded: 0, failed: 0, quotaLockedHit: false };
    }

    const items = sqliteStore.listOutbox();
    if (items.length === 0) return { processed: 0, succeeded: 0, failed: 0, quotaLockedHit: false };

    this.flushing = true;
    this.setSyncing(true);

    let processed = 0;
    let succeeded = 0;
    let failed = 0;
    let quotaLockedHit = false;
    let quota: StorageQuotaState = sqliteStore.getCachedQuota();

    try {
      quota = await fetchQuotaState();
    } catch {
      // use cached quota
    }

    try {
      const now = Date.now();
      for (const item of items) {
        if (!forceAll && item.nextRetryAt > now) continue;
        processed++;

        try {
          sqliteStore.updateOutboxItem({ ...item, status: 'syncing' });
          await this.executeOutboxItem(item, quota);
          if (item.localBlobKey) {
            await deleteOfflineMediaBlob(item.localBlobKey);
          }
          sqliteStore.removeOutboxItem(item.id);
          succeeded++;
        } catch (err) {
          failed++;
          const msg = err instanceof Error ? err.message : String(err);
          if (err instanceof QuotaLockedError || msg.includes(STORAGE_LOCKED_MESSAGE_KU)) {
            quotaLockedHit = true;
          }
          const attempts = item.attempts + 1;
          const nextRetryAt = Date.now() + computeRetryBackoffMs(attempts);
          sqliteStore.updateOutboxItem({
            ...item,
            attempts,
            nextRetryAt,
            status: 'failed',
            lastError: msg,
          });
        }
      }
    } finally {
      this.flushing = false;
      this.setSyncing(false);
    }

    return { processed, succeeded, failed, quotaLockedHit };
  }

  private async executeOutboxItem(item: OutboxItem, quota: StorageQuotaState): Promise<void> {
    const payload = JSON.parse(item.payloadJson) as Record<string, unknown>;

    // Upload deferred offline media via smart router (Inline DB code or Cloudflare R2)
    let uploadedUrl = '';
    if (item.localBlobKey) {
      const stored = await getOfflineMediaBlob(item.localBlobKey);
      if (stored) {
        const senderUid = String(payload.authorUid || payload.senderUid || payload.uid || 'anon');
        const kind = (String(payload.mediaKind || 'file') as SocialPost['mediaKind']);
        const res = await uploadMediaSmart(stored.blob, stored.filename, kind, senderUid, quota);
        uploadedUrl = res.publicUrl;
      }
    }

    switch (item.op) {
      case 'UPSERT_USER': {
        const user = payload as unknown as SocialUser;
        if (isPhantomGuestUser(user)) break;
        await pushUserRemote(user);
        sqliteStore.upsertUser(user);
        break;
      }

      case 'TOGGLE_FOLLOW': {
        const { followerUid, targetUid, following } = payload as {
          followerUid: string;
          targetUid: string;
          following: boolean;
        };
        if (
          !followerUid ||
          !targetUid ||
          followerUid === 'boot_user' ||
          followerUid.startsWith('usr_') ||
          targetUid === 'boot_user' ||
          targetUid.startsWith('usr_')
        ) {
          break;
        }
        await toggleFollowRemote(followerUid, targetUid, following);
        break;
      }

      case 'CREATE_POST':
      case 'UPDATE_POST': {
        const post = {
          ...(payload as unknown as SocialPost),
          ...(uploadedUrl ? { mediaUrl: uploadedUrl } : {}),
          syncStatus: 'synced' as const,
        };
        await pushPostRemote(post);
        sqliteStore.upsertPost(post);
        if (item.op === 'CREATE_POST') {
          await this.notifyMentions(post.mentions, post.authorName, post.text, { refPostId: post.id });
        }
        break;
      }

      case 'DELETE_POST': {
        const post = payload as unknown as SocialPost;
        await deletePostRemote(post.id || item.entityId);
        sqliteStore.deletePostLocal(post.id || item.entityId);
        break;
      }

      case 'TOGGLE_LIKE': {
        const { postId, delta } = payload as { postId: string; delta: number };
        await togglePostLikeRemote(postId, delta);
        break;
      }

      case 'CREATE_COMMENT': {
        const comment = { ...(payload as unknown as SocialComment), syncStatus: 'synced' as const };
        await pushCommentRemote(comment);
        sqliteStore.upsertComment(comment);
        break;
      }

      case 'CREATE_STORY':
      case 'UPDATE_STORY': {
        const story = {
          ...(payload as unknown as SocialStory),
          ...(uploadedUrl ? { mediaUrl: uploadedUrl } : {}),
          syncStatus: 'synced' as const,
        };
        await pushStoryRemote(story);
        sqliteStore.upsertStory(story);
        break;
      }

      case 'DELETE_STORY': {
        const story = payload as unknown as SocialStory;
        await deleteStoryRemote(story.id || item.entityId);
        sqliteStore.deleteStoryLocal(story.id || item.entityId);
        break;
      }

      case 'CREATE_CHAT':
      case 'UPDATE_CHAT': {
        const chat = { ...(payload as unknown as SocialChat), syncStatus: 'synced' as const };
        if (isPhantomDmChat(chat)) break;
        await pushChatRemote(chat);
        sqliteStore.upsertChat(chat);
        break;
      }

      case 'JOIN_CHAT': {
        const { chatId, uid } = payload as { chatId: string; uid: string };
        if (!uid || uid === 'boot_user' || uid.startsWith('usr_')) break;
        const local = sqliteStore.getChatById(chatId);
        if (local?.isPrivate && !local.memberUids.includes(uid)) break;
        await joinChatRemote(chatId, uid);
        break;
      }

      case 'SEND_MESSAGE':
      case 'EDIT_MESSAGE':
      case 'DELETE_MESSAGE': {
        const msg = {
          ...(payload as unknown as SocialMessage),
          ...(uploadedUrl ? { mediaUrl: uploadedUrl } : {}),
          syncStatus: 'synced' as const,
        };
        await pushMessageRemote(msg);
        sqliteStore.upsertMessage(msg);
        if (item.op === 'SEND_MESSAGE' && !msg.deleted) {
          await this.notifyMentions(msg.mentions, msg.senderName, msg.text, { refChatId: msg.chatId });
        }
        break;
      }

      case 'CREATE_REPORT':
      case 'RESOLVE_REPORT': {
        const rep = { ...(payload as unknown as SocialReport), syncStatus: 'synced' as const };
        await pushReportRemote(rep);
        sqliteStore.upsertReport(rep);
        break;
      }
    }
  }

  private async notifyMentions(
    mentions: string[] | undefined,
    fromName: string,
    previewText: string,
    target: { refChatId?: string; refPostId?: string }
  ): Promise<void> {
    if (!mentions || mentions.length === 0) return;
    for (const handle of mentions) {
      const user = sqliteStore.getUserByUsername(handle);
      if (!user) continue;
      await pushNotificationRemote({
        id: generateClientId('ntf'),
        recipientUid: user.uid,
        kind: 'mention',
        title: `@${handle} — ${fromName}`,
        body: (previewText || '').slice(0, 100),
        refChatId: target.refChatId,
        refPostId: target.refPostId,
        read: false,
        createdAt: Date.now(),
      });
    }
  }
}

export const outboxSync = new OutboxSyncManager();
