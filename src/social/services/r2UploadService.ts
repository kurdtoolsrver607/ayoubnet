import { auth, db } from '../../firebase';
import { ref, get, set, runTransaction } from 'firebase/database';
import {
  type MediaKind,
  type StorageQuotaState,
  QUOTA_LOCK_BYTES,
  R2_PUBLIC_BASE_URL_DEFAULT,
  STORAGE_LOCKED_MESSAGE_KU,
  isMediaUploadLocked,
} from '../core/socialCore';
import { sqliteStore } from '../db/sqliteStore';

export class QuotaLockedError extends Error {
  public readonly code = 'STORAGE_QUOTA_LOCKED';
  constructor(message = STORAGE_LOCKED_MESSAGE_KU) {
    super(message);
    this.name = 'QuotaLockedError';
  }
}

export function getR2PublicBaseUrl(): string {
  return (import.meta.env.VITE_R2_PUBLIC_BASE_URL || R2_PUBLIC_BASE_URL_DEFAULT).replace(/\/+$/, '');
}

export function getWorkerBaseUrl(): string {
  const envUrl = (import.meta.env.VITE_R2_PRESIGN_WORKER_URL || '').trim();
  if (envUrl) return envUrl.replace(/\/+$/, '');
  const saved = sqliteStore.getMeta('r2_worker_url');
  return (saved || '').trim().replace(/\/+$/, '');
}

export function setWorkerBaseUrlOverride(url: string): void {
  sqliteStore.setMeta('r2_worker_url', url.trim().replace(/\/+$/, ''));
}

export async function fetchQuotaState(): Promise<StorageQuotaState> {
  const cached = sqliteStore.getCachedQuota();
  const workerUrl = getWorkerBaseUrl();

  // 1. Try Cloudflare Worker authoritative R2 tally if configured and online
  if (workerUrl && (typeof navigator === 'undefined' || navigator.onLine)) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 5000);
      const res = await fetch(`${workerUrl}/quota`, { method: 'GET', signal: controller.signal }).finally(() =>
        window.clearTimeout(timer)
      );
      if (res.ok) {
        const data = (await res.json()) as {
          usedBytes?: number;
          limitBytes?: number;
          locked?: boolean;
          manualLock?: boolean;
          objectCount?: number;
        };
        const usedBytes = Number(data.usedBytes) || 0;
        const limitBytes = Number(data.limitBytes) || QUOTA_LOCK_BYTES;
        const manualLock = Boolean(data.manualLock) || cached.manualLock;
        const state: StorageQuotaState = {
          usedBytes,
          limitBytes,
          manualLock,
          locked: manualLock || Boolean(data.locked) || usedBytes >= limitBytes,
          objectCount: Number(data.objectCount) || 0,
          updatedAt: Date.now(),
          source: 'worker',
        };
        sqliteStore.setCachedQuota(state);
        if (db) {
          void set(ref(db, 'kuchat/storage_quota'), {
            usedBytes: state.usedBytes,
            limitBytes: state.limitBytes,
            locked: state.locked,
            manualLock: state.manualLock,
            objectCount: state.objectCount,
            updatedAt: state.updatedAt,
          }).catch(() => {});
        }
        return state;
      }
    } catch {
      // fall through to Firebase RTDB quota state
    }
  }

  // 2. Fallback to Firebase RTDB kuchat/storage_quota
  if (db && (typeof navigator === 'undefined' || navigator.onLine)) {
    try {
      const snap = await get(ref(db, 'kuchat/storage_quota'));
      if (snap.exists()) {
        const val = snap.val() as Partial<StorageQuotaState>;
        const usedBytes = Number(val.usedBytes) || 0;
        const limitBytes = QUOTA_LOCK_BYTES;
        const manualLock = Boolean(val.manualLock);
        const state: StorageQuotaState = {
          usedBytes,
          limitBytes,
          manualLock,
          locked: manualLock || Boolean(val.locked) || usedBytes >= limitBytes,
          objectCount: Number(val.objectCount) || 0,
          updatedAt: Number(val.updatedAt) || Date.now(),
          source: 'firebase',
        };
        sqliteStore.setCachedQuota(state);
        return state;
      }
    } catch {
      // fall through to cached SQLite quota
    }
  }

  return cached;
}

export async function updateFirebaseQuotaOverride(patch: {
  usedBytes?: number;
  manualLock?: boolean;
}): Promise<StorageQuotaState> {
  const current = sqliteStore.getCachedQuota();
  const nextUsed = patch.usedBytes !== undefined ? Math.max(0, patch.usedBytes) : current.usedBytes;
  const nextManual = patch.manualLock !== undefined ? patch.manualLock : current.manualLock;
  const nextState: StorageQuotaState = {
    usedBytes: nextUsed,
    limitBytes: QUOTA_LOCK_BYTES,
    manualLock: nextManual,
    locked: nextManual || nextUsed >= QUOTA_LOCK_BYTES,
    objectCount: current.objectCount,
    updatedAt: Date.now(),
    source: 'firebase',
  };
  sqliteStore.setCachedQuota(nextState);

  if (db && (typeof navigator === 'undefined' || navigator.onLine)) {
    try {
      await set(ref(db, 'kuchat/storage_quota'), {
        usedBytes: nextState.usedBytes,
        limitBytes: nextState.limitBytes,
        manualLock: nextState.manualLock,
        locked: nextState.locked,
        objectCount: nextState.objectCount,
        updatedAt: nextState.updatedAt,
      });
    } catch {
      // ignore if offline or rule-restricted
    }
  }
  return nextState;
}

export interface R2UploadResult {
  publicUrl: string;
  objectKey: string;
  sizeBytes: number;
  mimeType: string;
}

export async function uploadMediaToR2(
  blob: Blob,
  filename: string,
  kind: MediaKind,
  uid: string,
  quotaState?: StorageQuotaState,
  onProgress?: (pct: number) => void
): Promise<R2UploadResult> {
  const quota = quotaState || (await fetchQuotaState());

  // Enforce strict 9.90 GB stop BEFORE any presign or PUT
  if (isMediaUploadLocked(quota, blob.size)) {
    throw new QuotaLockedError(STORAGE_LOCKED_MESSAGE_KU);
  }

  const workerUrl = getWorkerBaseUrl();
  if (!workerUrl) {
    throw new Error(
      'ناونیشانی Cloudflare R2 Worker دانەنراوە (VITE_R2_PRESIGN_WORKER_URL). تکایە سەرەتا Worker دابمەزرێنە بۆ ئەوەی هیچ کلیلێکی نهێنی لە کڕیاردا نەبێت.'
    );
  }

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    throw new Error('OFFLINE_MEDIA_QUEUED');
  }

  if (onProgress) onProgress(12);

  let idToken = '';
  try {
    if (auth?.currentUser) {
      idToken = await auth.currentUser.getIdToken();
    }
  } catch {
    idToken = '';
  }

  const mimeType = blob.type || 'application/octet-stream';
  const presignRes = await fetch(`${workerUrl}/presign`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
    },
    body: JSON.stringify({
      filename,
      contentType: mimeType,
      sizeBytes: blob.size,
      kind,
      uid,
    }),
  });

  if (presignRes.status === 503) {
    const lockedQuota: StorageQuotaState = {
      ...quota,
      locked: true,
      updatedAt: Date.now(),
      source: 'worker',
    };
    sqliteStore.setCachedQuota(lockedQuota);
    throw new QuotaLockedError(STORAGE_LOCKED_MESSAGE_KU);
  }

  if (!presignRes.ok) {
    const errText = await presignRes.text().catch(() => '');
    throw new Error(`R2 presign failed (${presignRes.status}): ${errText || 'Check Worker config'}`);
  }

  const presignData = (await presignRes.json()) as {
    uploadUrl: string;
    publicUrl: string;
    key: string;
  };

  if (onProgress) onProgress(35);

  const putRes = await fetch(presignData.uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': mimeType,
    },
    body: blob,
  });

  if (!putRes.ok) {
    throw new Error(`Cloudflare R2 upload failed (${putRes.status})`);
  }

  if (onProgress) onProgress(85);

  // Confirm upload to Worker / Firebase quota tracker
  try {
    await fetch(`${workerUrl}/confirm-upload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
      },
      body: JSON.stringify({
        key: presignData.key,
        sizeBytes: blob.size,
      }),
    });
  } catch {
    // non-fatal; update Firebase RTDB counter below too
  }

  if (db) {
    try {
      await runTransaction(ref(db, 'kuchat/storage_quota'), (curr) => {
        const c = (curr as Partial<StorageQuotaState>) || {};
        const nextUsed = (Number(c.usedBytes) || 0) + blob.size;
        return {
          usedBytes: nextUsed,
          limitBytes: QUOTA_LOCK_BYTES,
          manualLock: Boolean(c.manualLock),
          locked: Boolean(c.manualLock) || nextUsed >= QUOTA_LOCK_BYTES,
          objectCount: (Number(c.objectCount) || 0) + 1,
          updatedAt: Date.now(),
        };
      });
    } catch {
      // ignore if offline
    }
  }

  if (onProgress) onProgress(100);

  return {
    publicUrl: presignData.publicUrl || `${getR2PublicBaseUrl()}/${presignData.key}`,
    objectKey: presignData.key,
    sizeBytes: blob.size,
    mimeType,
  };
}
