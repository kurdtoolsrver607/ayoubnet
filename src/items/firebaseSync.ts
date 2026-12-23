import { initializeApp, getApps, deleteApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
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
  remove,
  type Database,
} from 'firebase/database';
import { firebaseConfig } from '../firebase';
import type {
  AppSettings,
  AuthUserProfile,
  CompanyLocation,
  HistoryEntry,
  ItemRecord,
  StaffMember,
  StaffPermissions,
  SyncMutation,
  UserRole,
  Warehouse,
} from './types';
import { DEFAULT_SETTINGS, DEFAULT_WAREHOUSES, FULL_PERMISSIONS, PRESET_PERMISSIONS } from './types';
import { enqueueMutation, loadQueue, removeQueueMutation } from './offlineDb';
import { removeUndefined, uid } from './feedback';

const ROOT_ADMIN_EMAILS = new Set([
  'tafteshok@gmail.com',
  'abdulla.rengar3@gmail.com',
  'kooora.taqana@gmail.com',
]);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Database | null = null;

function ensureFirebase(): { app: FirebaseApp; auth: Auth; db: Database } | null {
  if (app && auth && db) return { app, auth, db };
  try {
    app = getApps().find((a) => a.name === 'items_finder') ||
          getApps()[0] ||
          initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getDatabase(app);
    return { app, auth, db };
  } catch (err) {
    console.warn('Firebase init note:', err);
    return null;
  }
}

export function isRootAdminEmail(email?: string | null): boolean {
  return !!email && ROOT_ADMIN_EMAILS.has(email.trim().toLowerCase());
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  const fb = ensureFirebase();
  if (!fb) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(fb.auth, cb);
}

export function normalizeUsername(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9._-]/g, '');
}

/**
 * Maps a simple username (no @ required) to an internal Firebase Auth email
 * so staff/cashiers only need a username + password while passwords stay hashed in Firebase Auth.
 */
export function loginIdToEmail(loginId: string): string {
  const clean = loginId.trim().toLowerCase();
  if (clean.includes('@')) return clean;
  const u = normalizeUsername(clean);
  return `${u || clean}@items.ayoubi.site`;
}

export async function signInEmail(loginIdOrEmail: string, password: string): Promise<User> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  const mappedEmail = loginIdToEmail(loginIdOrEmail);
  const res = await signInWithEmailAndPassword(fb.auth, mappedEmail, password);
  return res.user;
}

export async function signInGoogle(): Promise<User> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const res = await signInWithPopup(fb.auth, provider);
  return res.user;
}

export async function resetPassword(email: string): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase unavailable');
  await sendPasswordResetEmail(fb.auth, email.trim());
}

export async function logoutItems(): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) return;
  await signOut(fb.auth);
}

export async function resolveUserProfile(user: User): Promise<AuthUserProfile | null> {
  const email = (user.email || '').toLowerCase();
  if (isRootAdminEmail(email)) {
    return {
      uid: user.uid,
      email,
      name: user.displayName || email.split('@')[0] || 'Admin',
      role: 'admin',
      canDelete: true,
      permissions: { ...FULL_PERMISSIONS },
    };
  }

  const fb = ensureFirebase();
  if (!fb) return null;

  try {
    const snap = await get(ref(fb.db, `items/staff_by_uid/${user.uid}`));
    if (snap.exists()) {
      const data = snap.val() as StaffMember;
      if (data.active !== false) {
        const isAdmin = data.role === 'admin';
        const perms: StaffPermissions = isAdmin
          ? { ...FULL_PERMISSIONS }
          : {
              ...PRESET_PERMISSIONS.cashier,
              ...(data.permissions || {}),
              canDelete: data.permissions?.canDelete ?? data.canDelete === true,
            };
        return {
          uid: user.uid,
          username: data.username || (email.endsWith('@items.ayoubi.site') ? email.replace('@items.ayoubi.site', '') : undefined),
          email: data.email || email,
          name: data.name || data.username || user.displayName || email.split('@')[0] || 'Staff',
          role: isAdmin ? 'admin' : 'staff',
          canDelete: isAdmin || perms.canDelete,
          permissions: perms,
        };
      }
    }
  } catch (err) {
    console.warn('Staff lookup note:', err);
  }

  return null;
}

/**
 * Creates a Firebase Auth account for a new staff/cashier/viewer using ONLY
 * a username + password (mapped internally to username@items.ayoubi.site) via
 * a temporary secondary Firebase App instance so the Admin remains signed in.
 */
export async function createStaffAccount(params: {
  name: string;
  username: string;
  password: string;
  role: UserRole;
  permissions: StaffPermissions;
}): Promise<StaffMember> {
  const cleanUser = normalizeUsername(params.username);
  if (!cleanUser || cleanUser.length < 3) {
    throw new Error('Username must be at least 3 English letters or digits.');
  }
  const authEmail = loginIdToEmail(cleanUser);
  const tempName = `items_staff_creator_${Date.now()}`;
  const tempApp = initializeApp(firebaseConfig, tempName);
  try {
    const tempAuth = getAuth(tempApp);
    const cred = await createUserWithEmailAndPassword(tempAuth, authEmail, params.password);
    const isAdmin = params.role === 'admin';
    const perms = isAdmin ? { ...FULL_PERMISSIONS } : { ...params.permissions };
    const member: StaffMember = {
      uid: cred.user.uid,
      username: cleanUser,
      email: authEmail,
      name: params.name.trim() || cleanUser,
      role: params.role,
      active: true,
      canDelete: isAdmin || perms.canDelete,
      permissions: perms,
      createdAt: Date.now(),
    };
    await signOut(tempAuth).catch(() => {});
    return member;
  } finally {
    await deleteApp(tempApp).catch(() => {});
  }
}

export async function pushMutation(op: 'set' | 'remove', path: string, data?: unknown): Promise<boolean> {
  const cleanData = data !== undefined ? removeUndefined(data) : undefined;
  const mut: SyncMutation = {
    id: uid('mut'),
    op,
    path,
    data: cleanData,
    createdAt: Date.now(),
  };

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    await enqueueMutation(mut);
    return false;
  }

  const fb = ensureFirebase();
  if (!fb) {
    await enqueueMutation(mut);
    return false;
  }

  try {
    const targetRef = ref(fb.db, `items/${path}`);
    if (op === 'set') await set(targetRef, cleanData);
    else await remove(targetRef);
    return true;
  } catch (err) {
    console.warn(`RTDB ${op} queued offline for items/${path}:`, err);
    await enqueueMutation(mut);
    return false;
  }
}

export async function flushSyncQueue(): Promise<{ flushed: number; remaining: number }> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    const q = await loadQueue();
    return { flushed: 0, remaining: q.length };
  }
  const fb = ensureFirebase();
  if (!fb) {
    const q = await loadQueue();
    return { flushed: 0, remaining: q.length };
  }

  const queue = await loadQueue();
  let flushed = 0;
  for (const mut of queue) {
    try {
      const targetRef = ref(fb.db, `items/${mut.path}`);
      if (mut.op === 'set') await set(targetRef, mut.data);
      else await remove(targetRef);
      await removeQueueMutation(mut.id);
      flushed++;
    } catch (err) {
      console.warn('Flush stopped at mutation:', mut.path, err);
      break;
    }
  }
  const remaining = (await loadQueue()).length;
  return { flushed, remaining };
}

export interface LiveHandlers {
  onRecords: (list: ItemRecord[]) => void;
  onCompanyLocations: (list: CompanyLocation[]) => void;
  onWarehouses: (list: Warehouse[]) => void;
  onHistory: (list: HistoryEntry[]) => void;
  onStaff: (list: StaffMember[]) => void;
  onSettings: (s: AppSettings) => void;
  onError?: (err: Error) => void;
}

export function subscribeItemsData(handlers: LiveHandlers): () => void {
  const fb = ensureFirebase();
  if (!fb) return () => {};

  const unsubs: Array<() => void> = [];

  const handleErr = (err: Error) => {
    console.warn('RTDB listener notice:', err.message);
    handlers.onError?.(err);
  };

  unsubs.push(
    onValue(
      ref(fb.db, 'items/records'),
      (snap) => {
        const val = snap.val() as Record<string, ItemRecord> | null;
        if (!val || typeof val !== 'object') {
          handlers.onRecords([]);
          return;
        }
        const list = Object.values(val)
          .filter((v): v is ItemRecord => !!v && typeof v === 'object' && !!v.id)
          .map((item) => ({
            ...item,
            locations: Array.isArray(item.locations)
              ? item.locations
              : item.locations && typeof item.locations === 'object'
                ? Object.values(item.locations as unknown as Record<string, ItemRecord['locations'][number]>)
                : [],
            extraBarcodes: Array.isArray(item.extraBarcodes) ? item.extraBarcodes : [],
          }))
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        handlers.onRecords(list);
      },
      handleErr
    )
  );

  unsubs.push(
    onValue(
      ref(fb.db, 'items/company_locations'),
      (snap) => {
        const val = snap.val() as Record<string, CompanyLocation> | null;
        if (!val || typeof val !== 'object') {
          handlers.onCompanyLocations([]);
          return;
        }
        const list = Object.values(val)
          .filter((v): v is CompanyLocation => !!v && typeof v === 'object' && !!v.id)
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        handlers.onCompanyLocations(list);
      },
      handleErr
    )
  );

  unsubs.push(
    onValue(
      ref(fb.db, 'items/warehouses'),
      (snap) => {
        const val = snap.val() as Record<string, Warehouse> | null;
        if (!val || typeof val !== 'object') {
          handlers.onWarehouses(DEFAULT_WAREHOUSES);
          return;
        }
        const list = Object.values(val)
          .filter((v): v is Warehouse => !!v && typeof v === 'object' && !!v.id)
          .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
        handlers.onWarehouses(list.length > 0 ? list : DEFAULT_WAREHOUSES);
      },
      handleErr
    )
  );

  unsubs.push(
    onValue(
      ref(fb.db, 'items/history'),
      (snap) => {
        const val = snap.val() as Record<string, HistoryEntry> | null;
        if (!val || typeof val !== 'object') {
          handlers.onHistory([]);
          return;
        }
        const list = Object.values(val)
          .filter((v): v is HistoryEntry => !!v && typeof v === 'object' && !!v.id)
          .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
          .slice(0, 300);
        handlers.onHistory(list);
      },
      handleErr
    )
  );

  unsubs.push(
    onValue(
      ref(fb.db, 'items/staff_by_uid'),
      (snap) => {
        const val = snap.val() as Record<string, StaffMember> | null;
        if (!val || typeof val !== 'object') {
          handlers.onStaff([]);
          return;
        }
        const list = Object.values(val)
          .filter((v): v is StaffMember => !!v && typeof v === 'object' && !!v.uid)
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        handlers.onStaff(list);
      },
      handleErr
    )
  );

  unsubs.push(
    onValue(
      ref(fb.db, 'items/settings'),
      (snap) => {
        if (snap.exists()) {
          const remote = snap.val() as Partial<AppSettings>;
          handlers.onSettings({
            ...DEFAULT_SETTINGS,
            ...remote,
            fieldToggles: { ...DEFAULT_SETTINGS.fieldToggles, ...(remote.fieldToggles || {}) },
            printColumns: { ...DEFAULT_SETTINGS.printColumns, ...(remote.printColumns || {}) },
          });
        }
      },
      handleErr
    )
  );

  return () => {
    unsubs.forEach((fn) => fn());
  };
}
