import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  getDatabase,
  ref,
  onValue,
  get,
  set,
  update,
  push,
  remove,
  runTransaction,
  serverTimestamp,
  type Database,
} from 'firebase/database';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAfL6z1wyRAmI07-cDb11cLf1s-6hCSIvM",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "myapp-59c7a.firebaseapp.com",
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || "https://myapp-59c7a-default-rtdb.firebaseio.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "myapp-59c7a",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "myapp-59c7a.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "367383957201",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:367383957201:web:3d87ce87ffe814dcfffff0",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-06Z7472FD7"
};

const _EM_B64 = "YWJkdWxsYS5yZW5nYXIzQGdtYWlsLmNvbQ==";

const decodeSecureStr = (encoded: string): string => {
  try {
    return atob(encoded);
  } catch {
    return '';
  }
};

export const ADMIN_EMAIL = decodeSecureStr(_EM_B64);

export const GOOGLE_DRIVE_WEBAPP_URL =
  import.meta.env.VITE_DRIVE_UPLOAD_URL ||
  'https://script.google.com/macros/s/AKfycbyZemTXs24vWzkQRmZY3VDLCFBPiHVHIqlNfWBQ-YrjvWAQxwykjfV6621v8Vy7PqFBzw/exec';

export function extractDriveFileId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
                url.match(/[?&]id=([a-zA-Z0-9_-]+)/) ||
                url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

export function getDirectDriveImageUrl(url: string): string {
  const fileId = extractDriveFileId(url);
  if (fileId) {
    return `https://lh3.googleusercontent.com/d/${fileId}=s1200`;
  }
  return url;
}

function isLikelyImageFile(file: File): boolean {
  if (file.type && file.type.startsWith('image/')) return true;
  const lower = (file.name || '').toLowerCase();
  return /\.(jpe?g|png|webp|gif|bmp|heic|heif|avif|svg)$/.test(lower);
}

export async function compressImage(
  file: File,
  maxWidth = 1200,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!isLikelyImageFile(file)) {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const fallbackUrl = String(e.target?.result || '');
      const img = new Image();
      img.onload = () => {
        let width = img.naturalWidth || img.width || 800;
        let height = img.naturalHeight || img.height || 600;

        if (width > maxWidth || height > maxWidth) {
          if (width >= height) {
            height = Math.max(1, Math.round((height * maxWidth) / width));
            width = maxWidth;
          } else {
            width = Math.max(1, Math.round((width * maxWidth) / height));
            height = maxWidth;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(fallbackUrl);
          return;
        }

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = () => resolve(fallbackUrl);
      img.src = fallbackUrl;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function uploadToGoogleDrive(
  file: File,
  onProgress?: (pct: number) => void,
  forceDrive = false
): Promise<{ url: string; fileId?: string; backupUrl?: string }> {
  if (onProgress) onProgress(15);

  // Images are stored inside the database itself (compressed). This always works for every
  // visitor, unlike Drive links that need public sharing and are often blocked as hotlinks.
  if (!forceDrive && isLikelyImageFile(file)) {
    let inline: string | null = null;
    const steps: Array<[number, number]> = [
      [1280, 0.78],
      [1024, 0.68],
      [820, 0.58],
      [640, 0.48],
      [480, 0.4],
      [340, 0.34],
      [240, 0.28],
    ];
    for (const [w, q] of steps) {
      try {
        inline = await compressImage(file, w, q);
      } catch (err) {
        console.debug('Compression notice:', err);
      }
      if (inline && inline.length <= 420_000) break;
    }
    if (inline && inline.startsWith('data:image/') && inline.length <= 1_100_000) {
      if (onProgress) onProgress(100);
      return { url: inline };
    }
    if (onProgress) onProgress(100);
    throw new Error('نەتوانرا وێنەکە پاشەکەوت بکرێت، تکایە دووبارە هەوڵبدەرەوە');
  }

  // Other files (video): Google Drive Apps Script
  try {
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = reader.result as string;
        resolve(res.includes(',') ? res.split(',')[1] : res);
      };
      reader.onerror = () => reject(new Error('نەتوانرا فایلەکە بخوێندرێتەوە'));
      reader.readAsDataURL(file);
    });

    if (onProgress) onProgress(50);

    const safeName = file.name.replace(/[^\w.-]/g, '_');
    const payload = {
      file: base64,
      base64: base64,
      name: safeName,
      filename: safeName,
      type: file.type || 'application/octet-stream',
      mimeType: file.type || 'application/octet-stream',
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 35000);
    if (onProgress) onProgress(70);

    const res = await fetch(GOOGLE_DRIVE_WEBAPP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    }).finally(() => clearTimeout(timeoutId));

    if (onProgress) onProgress(88);

    const text = await res.text();
    let data: Record<string, unknown> = {};
    try {
      data = JSON.parse(text);
    } catch {
      if (text.startsWith('http')) data = { url: text.trim() };
    }

    const fileId = (data.fileId || data.id || data.file_id || '') as string;
    let driveUrl = (data.url || data.fileUrl || data.downloadUrl || data.viewUrl || '') as string;
    if (!driveUrl && fileId) driveUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;

    if (driveUrl) {
      if (onProgress) onProgress(100);
      return { url: driveUrl, fileId: fileId || undefined };
    }
  } catch (driveErr) {
    console.warn('Google Drive Apps Script upload warning:', driveErr);
  }

  if (onProgress) onProgress(100);
  throw new Error('نەتوانرا فایلەکە باربکرێت بۆ گووگڵ درایڤ. تکایە دووبارە هەوڵبدەرەوە.');
}

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Database | null = null;
const storage = null;
let analytics: Analytics | null = null;
let initError: string | null = null;

try {
  app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getDatabase(app);

  if (typeof window !== 'undefined' && app) {
    isSupported().then((supported) => {
      if (supported && app) {
        analytics = getAnalytics(app);
      }
    }).catch(() => {});
  }
} catch (err: unknown) {
  initError = err instanceof Error ? err.message : String(err);
  console.warn('Firebase initialization note:', initError);
}

export { app, auth, db, storage, analytics, initError };

export interface VisitorStats {
  unique: number;
  opens: number;
}

export interface DayStats {
  unique: number;
  opens: number;
}

export interface Post {
  id: string;
  type: 'text' | 'image' | 'video' | 'code' | 'file';
  title?: string;
  category?: 'general' | 'programming' | 'posts' | 'electronics';
  text?: string;
  url?: string;
  backupUrl?: string;
  path?: string;
  fileName?: string;
  fileSize?: number;
  fileMime?: string;
  fileSource?: 'database' | 'drive' | 'link';
  fileData?: string;
  likes?: number;
  views?: number;
  t?: number | { toDate?: () => Date; seconds?: number } | null;
}

export const MAX_DB_FILE_BYTES = 5 * 1024 * 1024; // 5 MB max for RTDB storage

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('نەتوانرا فایلەکە بخوێندرێتەوە'));
    reader.readAsDataURL(file);
  });
}

export function downloadDataUrlFile(dataUrl: string, fileName = 'download'): void {
  try {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) return;
    const header = dataUrl.slice(0, commaIdx);
    const mimeMatch = header.match(/data:([^;]+);base64/i);
    const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    const b64 = dataUrl.slice(commaIdx + 1);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blob = new Blob([bytes], { type: mime });
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objUrl;
    a.download = fileName.replace(/[/\\?%*:|"<>]/g, '_') || 'download';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
  } catch (err) {
    console.warn('File download error:', err);
  }
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export interface StoreItem {
  id: string;
  kind: 'product' | 'app'; // product (Amazon-style goods) or app (PlayStore-style app)
  title: string;
  category: string;
  description: string;
  priceType: 'free' | 'paid';
  price: number; // selling price
  costPrice: number; // cost to owner (لەسەر خۆت بەچەندە)
  currency: 'IQD' | 'USD';
  // App specific
  downloadUrl?: string;
  appVersion?: string;
  appPlatform?: 'android' | 'windows' | 'ios' | 'web' | 'all';
  appSize?: string;
  // Media
  imageUrl?: string;
  backupUrl?: string;
  // Metrics
  views?: number;
  orders?: number;
  downloads?: number;
  t?: number | { toDate?: () => Date; seconds?: number } | null;
}

export interface SiteSettings {
  name: string;
  subtitle: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  name: 'Ayoubi',
  subtitle: 'پلاتفۆرمی فەرمی ئەیوبی بۆ بازرگانی، دروستکردنی وێبسایت و ئەپ، دیزاینی وێنە و ڤیدیۆ، و سیستمە دەستکردەکان.',
};

export const safeStorage = {
  get: (key: string): string | null => {
    try {
      return typeof window !== 'undefined' && window.localStorage ? window.localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  },
  set: (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch {}
  },
  remove: (key: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {}
  },
  getSession: (key: string): string | null => {
    try {
      return typeof window !== 'undefined' && window.sessionStorage ? window.sessionStorage.getItem(key) : null;
    } catch {
      return null;
    }
  },
  setSession: (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.setItem(key, value);
      }
    } catch {}
  },
  removeSession: (key: string): void => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.removeItem(key);
      }
    } catch {}
  },
};

export function formatPostDate(t: unknown): string {
  if (!t) return '';
  try {
    let date: Date | null = null;
    if (typeof t === 'object' && t !== null) {
      if ('toDate' in t && typeof (t as { toDate?: () => Date }).toDate === 'function') {
        date = (t as { toDate: () => Date }).toDate();
      } else if ('seconds' in t && typeof (t as { seconds?: number }).seconds === 'number') {
        date = new Date((t as { seconds: number }).seconds * 1000);
      }
    } else if (typeof t === 'number') {
      date = new Date(t);
    } else if (typeof t === 'string') {
      date = new Date(t);
    }

    if (!date || isNaN(date.getTime())) return '';

    try {
      return date.toLocaleDateString('ckb-IQ', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      try {
        return date.toLocaleDateString('ar-IQ', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
      } catch {
        return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
      }
    }
  } catch {
    return '';
  }
}

export interface PostDateTimeInfo {
  date: string;
  time: string;
  full: string;
}

export function formatPostDateTime(
  t: unknown,
  lang: 'ku' | 'ar' | 'en' = 'ku'
): PostDateTimeInfo {
  if (!t) return { date: '', time: '', full: '' };
  try {
    let date: Date | null = null;
    if (typeof t === 'object' && t !== null) {
      if ('toDate' in t && typeof (t as { toDate?: () => Date }).toDate === 'function') {
        date = (t as { toDate: () => Date }).toDate();
      } else if ('seconds' in t && typeof (t as { seconds?: number }).seconds === 'number') {
        date = new Date((t as { seconds: number }).seconds * 1000);
      }
    } else if (typeof t === 'number') {
      date = new Date(t);
    } else if (typeof t === 'string') {
      date = new Date(t);
    }

    if (!date || isNaN(date.getTime())) return { date: '', time: '', full: '' };

    const locale = lang === 'en' ? 'en-US' : lang === 'ar' ? 'ar-IQ' : 'ckb-IQ';

    let dateStr = '';
    let timeStr = '';

    try {
      dateStr = date.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      dateStr = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
    }

    try {
      timeStr = date.toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    } catch {
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      timeStr = `${hours}:${minutes}`;
    }

    return {
      date: dateStr,
      time: timeStr,
      full: `${dateStr} • ${timeStr}`,
    };
  } catch {
    return { date: '', time: '', full: '' };
  }
}

function getTimeMs(val: unknown): number {
  if (!val) return 0;
  if (typeof val === 'number') return val;
  if (typeof val === 'string') return new Date(val).getTime() || 0;
  if (typeof val === 'object' && val !== null) {
    const o = val as { toDate?: () => Date; seconds?: number };
    if (typeof o.toDate === 'function') return o.toDate().getTime();
    if (typeof o.seconds === 'number') return o.seconds * 1000;
  }
  return 0;
}

export async function togglePostLike(postId: string): Promise<{ isLiked: boolean; delta: number }> {
  if (!db || !postId) return { isLiked: false, delta: 0 };
  const key = `liked_${postId}`;
  const alreadyLiked = safeStorage.get(key) === '1';
  const isLiked = !alreadyLiked;
  const delta = isLiked ? 1 : -1;

  if (isLiked) {
    safeStorage.set(key, '1');
  } else {
    safeStorage.remove(key);
  }

  try {
    const likesRef = ref(db, `site_posts/${postId}/likes`);
    await runTransaction(likesRef, (curr) => Math.max(0, (Number(curr) || 0) + delta));
  } catch (err) {
    console.debug('togglePostLike note:', err);
  }

  return { isLiked, delta };
}

export async function recordPostView(postId: string): Promise<void> {
  if (!db || !postId) return;
  const key = `viewed_${postId}`;
  if (safeStorage.get(key) === '1') return;

  safeStorage.set(key, '1');

  try {
    const viewsRef = ref(db, `site_posts/${postId}/views`);
    await runTransaction(viewsRef, (curr) => (Number(curr) || 0) + 1);
  } catch (err) {
    console.debug('recordPostView note:', err);
  }
}

export const PUBLIC_SITE_DOMAIN = 'https://ayoubi.site';

export function getPostShareUrl(postId: string): string {
  if (!postId) return PUBLIC_SITE_DOMAIN;

  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'ayoubi.site' || host.endsWith('ayoubi.site')) {
      const port = window.location.port ? `:${window.location.port}` : '';
      return `${window.location.protocol}//${host}${port}/?post=${encodeURIComponent(postId)}`;
    }
  }

  // Default to public domain so anyone clicking on the link directly opens ayoubi.site without Google login
  return `${PUBLIC_SITE_DOMAIN}/?post=${encodeURIComponent(postId)}`;
}

export async function getPostById(postId: string): Promise<Post | null> {
  if (!db || !postId) return null;
  try {
    const snap = await get(ref(db, `site_posts/${postId}`));
    if (snap.exists()) {
      return {
        id: postId,
        ...(snap.val() as Omit<Post, 'id'>),
      };
    }
  } catch (err) {
    console.debug('getPostById note:', err);
  }
  return null;
}

export function subscribeSiteSettings(onUpdate: (settings: SiteSettings) => void): () => void {
  const localSaved = safeStorage.get('ayoubi_site_settings');
  if (localSaved) {
    try {
      onUpdate(JSON.parse(localSaved));
    } catch {}
  } else {
    onUpdate(DEFAULT_SITE_SETTINGS);
  }

  if (!db) return () => {};

  return onValue(
    ref(db, 'site_settings/site'),
    (snap) => {
      if (snap.exists()) {
        const data = snap.val() as SiteSettings;
        safeStorage.set('ayoubi_site_settings', JSON.stringify(data));
        onUpdate(data);
      }
    },
    () => {}
  );
}

export async function updateSiteSettings(settings: SiteSettings): Promise<void> {
  safeStorage.set('ayoubi_site_settings', JSON.stringify(settings));
  if (!db) return;
  try {
    await update(ref(db, 'site_settings/site'), settings);
  } catch (err) {
    console.debug('Save settings to firebase error:', err);
  }
}

// Track visitor safely
export async function trackVisitor(): Promise<void> {
  if (!db) return;
  try {
    const day = new Date().toLocaleDateString('en-CA');
    const n = !safeStorage.get('v');
    const d = safeStorage.get('d') !== day;
    const o = !safeStorage.getSession('o');

    if (!n && !d && !o) return;

    await runTransaction(ref(db, 'site_stats/total'), (curr) => {
      const c = (curr as VisitorStats) || { unique: 0, opens: 0 };
      return {
        unique: (Number(c.unique) || 0) + (n ? 1 : 0),
        opens: (Number(c.opens) || 0) + (o ? 1 : 0),
      };
    });
    await runTransaction(ref(db, `site_stats/d${day}`), (curr) => {
      const c = (curr as DayStats) || { unique: 0, opens: 0 };
      return {
        unique: (Number(c.unique) || 0) + (d ? 1 : 0),
        opens: (Number(c.opens) || 0) + (o ? 1 : 0),
      };
    });

    safeStorage.set('v', '1');
    safeStorage.set('d', day);
    safeStorage.setSession('o', '1');
  } catch (err) {
    console.debug('Visitor count skipped or restricted:', err);
  }
}

// Subscribe to visitor stats
export function subscribeStats(
  onUpdate: (stats: { total: VisitorStats; today: DayStats }) => void
): () => void {
  if (!db) {
    onUpdate({ total: { unique: 0, opens: 0 }, today: { unique: 0, opens: 0 } });
    return () => {};
  }

  const day = new Date().toLocaleDateString('en-CA');
  let currentTotal: VisitorStats = { unique: 0, opens: 0 };
  let currentToday: DayStats = { unique: 0, opens: 0 };

  const unsubTotal = onValue(
    ref(db, 'site_stats/total'),
    (snap) => {
      currentTotal = (snap.val() as VisitorStats) || { unique: 0, opens: 0 };
      onUpdate({ total: currentTotal, today: currentToday });
    },
    () => {}
  );

  const unsubToday = onValue(
    ref(db, `site_stats/d${day}`),
    (snap) => {
      currentToday = (snap.val() as DayStats) || { unique: 0, opens: 0 };
      onUpdate({ total: currentTotal, today: currentToday });
    },
    () => {}
  );

  return () => {
    unsubTotal();
    unsubToday();
  };
}

// Subscribe to posts (Realtime Database — zero permission errors, live push)
export function subscribePosts(onUpdate: (posts: Post[]) => void): () => void {
  if (!db) {
    onUpdate([]);
    return () => {};
  }

  return onValue(
    ref(db, 'site_posts'),
    (snapshot) => {
      const raw = snapshot.val() as Record<string, Omit<Post, 'id'>> | null;
      if (!raw || typeof raw !== 'object') {
        onUpdate([]);
        return;
      }
      const list: Post[] = Object.entries(raw)
        .filter(([, v]) => v && typeof v === 'object')
        .map(([id, data]) => ({
          id,
          ...data,
        }));
      list.sort((a, b) => getTimeMs(b.t) - getTimeMs(a.t));
      onUpdate(list.slice(0, 50));
    },
    (err) => {
      console.warn('Posts subscription notice:', err);
      onUpdate([]);
    }
  );
}

// Send Password Reset Email
export async function sendAdminPasswordReset(email: string): Promise<void> {
  if (!auth) throw new Error('سیستەمی فایربەیس دەستپێنەکراوە');
  await sendPasswordResetEmail(auth, email);
}

// Create new post with optional file, title, category, and directUrl
export async function createPost(
  type: 'text' | 'image' | 'video' | 'code' | 'file',
  text: string,
  title: string = '',
  category: 'general' | 'programming' | 'posts' | 'electronics' = 'general',
  file?: File | null,
  onProgress?: (pct: number) => void,
  directUrl?: string,
  preloadedData?: { url: string; fileId?: string; backupUrl?: string } | null,
  fileMeta?: {
    fileName?: string;
    fileSize?: number;
    fileMime?: string;
    fileSource?: 'database' | 'drive' | 'link';
    fileData?: string;
  }
): Promise<void> {
  if (!db) throw new Error('Database not initialized');

  let downloadUrl: string | undefined = directUrl?.trim();
  let filePath: string | undefined;
  let backupUrl: string | undefined;
  let fileData: string | undefined = fileMeta?.fileData;
  const fileSource = fileMeta?.fileSource;

  if (type === 'file' && fileSource === 'database') {
    if (!fileData && file) {
      if (file.size > MAX_DB_FILE_BYTES) {
        throw new Error('قەبارەی فایلەکە لە ٥ مێگابایت گەورەترە — تکایە گووگڵ درایڤ یان لینکی ڕاستەوخۆ هەڵبژێرە.');
      }
      if (onProgress) onProgress(35);
      fileData = await readFileAsDataUrl(file);
      if (onProgress) onProgress(85);
    }
    downloadUrl = undefined;
  } else if (type === 'file' && fileSource === 'link') {
    if (!downloadUrl || !/^https?:\/\//i.test(downloadUrl)) {
      throw new Error('تکایە لینکێکی دروست (https://...) بنووسە.');
    }
  } else if (preloadedData && preloadedData.url) {
    downloadUrl = preloadedData.url;
    filePath = preloadedData.fileId;
    backupUrl = preloadedData.backupUrl;
  } else if (file && (type === 'image' || type === 'video' || type === 'file')) {
    const uploadRes = await uploadToGoogleDrive(file, onProgress, type === 'file');
    downloadUrl = uploadRes.url;
    filePath = uploadRes.fileId;
    backupUrl = uploadRes.backupUrl;
  }

  const docData: Record<string, unknown> = {
    type,
    title: title.trim(),
    category: category || 'general',
    text: text.trim(),
    likes: 0,
    views: 0,
    t: serverTimestamp(),
  };

  if (downloadUrl) docData.url = downloadUrl;
  if (filePath) docData.path = filePath;
  if (backupUrl) docData.backupUrl = backupUrl;
  if (type === 'file') {
    const resolvedName = fileMeta?.fileName || file?.name;
    const resolvedSize = fileMeta?.fileSize ?? file?.size;
    const resolvedMime = fileMeta?.fileMime || file?.type;
    if (resolvedName) docData.fileName = resolvedName;
    if (typeof resolvedSize === 'number' && resolvedSize > 0) docData.fileSize = resolvedSize;
    if (resolvedMime) docData.fileMime = resolvedMime;
    if (fileSource) docData.fileSource = fileSource;
    if (fileData) docData.fileData = fileData;
  }

  const newRef = push(ref(db, 'site_posts'));
  await set(newRef, docData);
  if (onProgress) onProgress(100);
}

// Delete post
export async function deletePost(post: Post): Promise<void> {
  if (!db) throw new Error('سیستەمی داتابەیس دەستپێنەکراوە');
  await remove(ref(db, `site_posts/${post.id}`));
}

// ----------------- STORE SERVICES -----------------

// Subscribe to store items
export function subscribeStoreItems(onUpdate: (items: StoreItem[]) => void): () => void {
  if (!db) {
    onUpdate([]);
    return () => {};
  }

  return onValue(
    ref(db, 'site_store'),
    (snapshot) => {
      const raw = snapshot.val() as Record<string, Omit<StoreItem, 'id'>> | null;
      if (!raw || typeof raw !== 'object') {
        onUpdate([]);
        return;
      }
      const list: StoreItem[] = Object.entries(raw)
        .filter(([, v]) => v && typeof v === 'object')
        .map(([id, data]) => ({
          id,
          ...data,
        }));
      list.sort((a, b) => getTimeMs(b.t) - getTimeMs(a.t));
      onUpdate(list.slice(0, 100));
    },
    (err) => {
      console.warn('Store subscription notice:', err);
      onUpdate([]);
    }
  );
}

// Create store item
export async function createStoreItem(data: Omit<StoreItem, 'id' | 't'>): Promise<string> {
  if (!db) throw new Error('Database not initialized');
  const cleanData: Record<string, unknown> = {
    views: 0,
    downloads: 0,
    orders: 0,
    t: serverTimestamp(),
  };
  Object.entries(data).forEach(([k, v]) => {
    if (v !== undefined) cleanData[k] = v;
  });
  const newRef = push(ref(db, 'site_store'));
  await set(newRef, cleanData);
  return newRef.key || '';
}

// Delete store item
export async function deleteStoreItem(itemId: string): Promise<void> {
  if (!db) throw new Error('Database not initialized');
  await remove(ref(db, `site_store/${itemId}`));
}

// Record store item view (unique per device)
export async function recordStoreItemView(itemId: string): Promise<void> {
  if (!db || !itemId) return;
  const key = `store_viewed_${itemId}`;
  if (safeStorage.get(key) === '1') return;
  safeStorage.set(key, '1');

  try {
    await runTransaction(ref(db, `site_store/${itemId}/views`), (curr) => (Number(curr) || 0) + 1);
  } catch (err) {
    console.debug('recordStoreItemView error:', err);
  }
}

// Record store item action (order or download)
export async function recordStoreItemAction(itemId: string, action: 'order' | 'download'): Promise<void> {
  if (!db || !itemId) return;
  try {
    const field = action === 'order' ? 'orders' : 'downloads';
    await runTransaction(ref(db, `site_store/${itemId}/${field}`), (curr) => (Number(curr) || 0) + 1);
  } catch (err) {
    console.debug('recordStoreItemAction error:', err);
  }
}

// Auth helpers
export { signInWithEmailAndPassword, signOut, onAuthStateChanged };
export type { User };
