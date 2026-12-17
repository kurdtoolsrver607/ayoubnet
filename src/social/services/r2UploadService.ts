import { auth, db } from '../../firebase';
import { ref, get, set, runTransaction } from 'firebase/database';
import {
  type MediaKind,
  type StorageQuotaState,
  QUOTA_LOCK_BYTES,
  R2_PRESIGN_WORKER_URL_DEFAULT,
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
  const saved = sqliteStore.getMeta('r2_worker_url');
  if (saved && saved.trim()) return saved.trim().replace(/\/+$/, '');
  const envUrl = (import.meta.env.VITE_R2_PRESIGN_WORKER_URL || '').trim();
  if (envUrl) return envUrl.replace(/\/+$/, '');
  return R2_PRESIGN_WORKER_URL_DEFAULT;
}

export function setWorkerBaseUrlOverride(url: string): void {
  const clean = url.trim().replace(/\/+$/, '');
  sqliteStore.setMeta('r2_worker_url', clean || R2_PRESIGN_WORKER_URL_DEFAULT);
}

function inferMimeType(blobType: string, filename: string, kind: MediaKind): string {
  const cleanBlobType = (blobType || '').trim();
  if (cleanBlobType) return cleanBlobType;

  const lower = filename.toLowerCase();
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.gif')) return 'image/gif';
  if (lower.endsWith('.mp4')) return 'video/mp4';
  if (lower.endsWith('.mov')) return 'video/quicktime';
  if (lower.endsWith('.webm')) return kind === 'audio' ? 'audio/webm' : 'video/webm';
  if (lower.endsWith('.m4a')) return 'audio/mp4';
  if (lower.endsWith('.mp3')) return 'audio/mpeg';
  if (lower.endsWith('.ogg')) return 'audio/ogg';
  if (lower.endsWith('.pdf')) return 'application/pdf';
  return 'application/octet-stream';
}

function sanitizeKeySegment(raw: string, fallback = 'item'): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/^_+|_+$/g, '');
  return cleaned || fallback;
}

export async function checkWorkerHealth(): Promise<{
  ok: boolean;
  service?: string;
  bucket?: string;
  url: string;
  error?: string;
}> {
  const workerUrl = getWorkerBaseUrl();
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    let res = await fetch(`${workerUrl}/health`, { method: 'GET', signal: controller.signal }).finally(() =>
      window.clearTimeout(timer)
    );
    if (res.status === 404) {
      res = await fetch(`${workerUrl}/`, { method: 'GET' });
    }
    if (!res.ok) {
      return { ok: false, url: workerUrl, error: `HTTP ${res.status}` };
    }
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      service?: string;
      bucket?: string;
    };
    return {
      ok: Boolean(data.ok ?? true),
      service: data.service || 'r2-presign-worker',
      bucket: data.bucket || 'offnet',
      url: workerUrl,
    };
  } catch (err) {
    return {
      ok: false,
      url: workerUrl,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function fetchQuotaState(): Promise<StorageQuotaState> {
  const cached = sqliteStore.getCachedQuota();
  const workerUrl = getWorkerBaseUrl();

  // 1. Check Firebase RTDB authoritative kuchat/storage_quota first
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
      // fall through
    }
  }

  // 2. Optional Worker /quota probe if custom worker exposes it
  if (workerUrl && (typeof navigator === 'undefined' || navigator.onLine)) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 4000);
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
        if (typeof data.usedBytes === 'number') {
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
          return state;
        }
      }
    } catch {
      // deployed worker only serves /health + POST /; safe to ignore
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
      // ignore if offline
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
    throw new Error('ناونیشانی Cloudflare R2 Worker دانەنراوە.');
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

  const safeKind = sanitizeKeySegment(kind, 'file');
  const safeUid = sanitizeKeySegment(uid, 'anon');
  const safeFilename = sanitizeKeySegment(filename, `media_${Date.now()}.bin`);
  const objectKey = `kuchat/${safeKind}/${safeUid}/${Date.now()}_${safeFilename}`;
  const requestedContentType = inferMimeType(blob.type, safeFilename, kind);

  const presignBody = JSON.stringify({
    key: objectKey,
    fileName: safeFilename,
    filename: safeFilename,
    contentType: requestedContentType,
    expiresIn: 300,
    sizeBytes: blob.size,
    kind: safeKind,
    uid: safeUid,
  });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
  };

  // Primary: POST directly to deployed Worker root URL (accepts { key, contentType, expiresIn })
  let presignRes = await fetch(workerUrl, {
    method: 'POST',
    headers,
    body: presignBody,
  });

  // Fallback for /presign route if a custom multi-route worker is used
  if (presignRes.status === 404 || presignRes.status === 405) {
    presignRes = await fetch(`${workerUrl}/presign`, {
      method: 'POST',
      headers,
      body: presignBody,
    });
  }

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
    ok?: boolean;
    uploadUrl?: string;
    publicUrl?: string;
    key?: string;
    contentType?: string;
  };

  if (!presignData.uploadUrl) {
    throw new Error('Worker did not return uploadUrl');
  }

  if (onProgress) onProgress(35);

  // CRITICAL: PUT Content-Type MUST exactly match the signed contentType from the Worker!
  const signedContentType = presignData.contentType || requestedContentType;
  const putRes = await fetch(presignData.uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': signedContentType,
    },
    body: blob,
  });

  if (!putRes.ok && putRes.status !== 200 && putRes.status !== 204) {
    throw new Error(`Cloudflare R2 upload failed (${putRes.status})`);
  }

  if (onProgress) onProgress(85);

  // Update Firebase RTDB + SQLite quota tally after confirmed PUT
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

  const cachedNow = sqliteStore.getCachedQuota();
  const nextUsed = cachedNow.usedBytes + blob.size;
  sqliteStore.setCachedQuota({
    ...cachedNow,
    usedBytes: nextUsed,
    objectCount: cachedNow.objectCount + 1,
    locked: cachedNow.manualLock || nextUsed >= QUOTA_LOCK_BYTES,
    updatedAt: Date.now(),
  });

  if (onProgress) onProgress(100);

  const finalKey = presignData.key || objectKey;
  const publicUrl = presignData.publicUrl || `${getR2PublicBaseUrl()}/${finalKey.replace(/^\/+/, '')}`;

  return {
    publicUrl,
    objectKey: finalKey,
    sizeBytes: blob.size,
    mimeType: signedContentType,
  };
}

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('نەتوانرا فایلەکە بکرێت بە کۆد'));
    reader.readAsDataURL(blob);
  });
}

function compressImageToCompactDataUrl(blob: Blob): Promise<{ dataUrl: string; mimeType: string; sizeBytes: number }> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      try {
        const steps: Array<[number, number]> = [
          [960, 0.68],
          [760, 0.56],
          [580, 0.44],
          [420, 0.34],
        ];
        let bestUrl = '';
        let bestMime = 'image/webp';

        for (const [maxDim, quality] of steps) {
          let w = img.naturalWidth || img.width || 800;
          let h = img.naturalHeight || img.height || 600;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.max(1, Math.round((h * maxDim) / w));
              w = maxDim;
            } else {
              w = Math.max(1, Math.round((w * maxDim) / h));
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) continue;
          ctx.drawImage(img, 0, 0, w, h);

          let encoded = canvas.toDataURL('image/webp', quality);
          let mime = 'image/webp';
          if (!encoded.startsWith('data:image/webp')) {
            encoded = canvas.toDataURL('image/jpeg', quality);
            mime = 'image/jpeg';
          }
          bestUrl = encoded;
          bestMime = mime;
          if (encoded.length <= 145_000) break;
        }

        if (!bestUrl) {
          reject(new Error('نەتوانرا وێنەکە بچووک بکرێتەوە'));
          return;
        }
        const approxBytes = Math.round((bestUrl.length * 3) / 4);
        resolve({ dataUrl: bestUrl, mimeType: bestMime, sizeBytes: approxBytes });
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      void readBlobAsDataUrl(blob)
        .then((dataUrl) =>
          resolve({
            dataUrl,
            mimeType: blob.type || 'image/jpeg',
            sizeBytes: blob.size,
          })
        )
        .catch(reject);
    };
    img.src = objectUrl;
  });
}

export async function encodeMediaForDatabase(
  blob: Blob,
  filename: string,
  kind: MediaKind,
  onProgress?: (pct: number) => void
): Promise<R2UploadResult> {
  if (onProgress) onProgress(25);

  if (kind === 'image' || blob.type.startsWith('image/')) {
    const compressed = await compressImageToCompactDataUrl(blob);
    if (compressed.dataUrl.length > 900_000) {
      throw new Error('وێنەکە زۆر گەورەیە بۆ پاشەکەوتکردن لە داتابەیسدا.');
    }
    if (onProgress) onProgress(100);
    return {
      publicUrl: compressed.dataUrl,
      objectKey: `db_inline_${Date.now()}_${sanitizeKeySegment(filename, 'img')}`,
      sizeBytes: compressed.sizeBytes,
      mimeType: compressed.mimeType,
    };
  }

  // Audio / Voice notes / Short Videos encoded directly into compact database payload
  const maxRawBytes = 2_400_000;
  if (blob.size > maxRawBytes) {
    throw new Error(
      'لە مۆدی داتابەیسدا (بەبێ ستۆرەیج) ڤیدیۆ یان فایل دەبێت کەمتر بێت لە 2.4 MB؛ تکایە کلیپێکی کورتتر هەڵبژێرە یان لە سیتینگ ستۆرەیجی R2 هەڵبکە.'
    );
  }
  const dataUrl = await readBlobAsDataUrl(blob);
  if (onProgress) onProgress(100);
  return {
    publicUrl: dataUrl,
    objectKey: `db_inline_${Date.now()}_${sanitizeKeySegment(filename, 'media')}`,
    sizeBytes: blob.size,
    mimeType: inferMimeType(blob.type, filename, kind),
  };
}

export function isInlineDbMediaModeEnabled(): boolean {
  return sqliteStore.getMeta('inline_db_media_mode') === '1';
}

export async function uploadMediaSmart(
  blob: Blob,
  filename: string,
  kind: MediaKind,
  uid: string,
  quotaState?: StorageQuotaState,
  forceInlineDbMode?: boolean,
  onProgress?: (pct: number) => void
): Promise<R2UploadResult> {
  const inlineMode =
    typeof forceInlineDbMode === 'boolean' ? forceInlineDbMode : isInlineDbMediaModeEnabled();
  if (inlineMode) {
    return encodeMediaForDatabase(blob, filename, kind, onProgress);
  }
  return uploadMediaToR2(blob, filename, kind, uid, quotaState, onProgress);
}

