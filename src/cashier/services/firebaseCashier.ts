import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { get, ref, remove, set } from 'firebase/database';
import { auth, db } from '../../firebase';
import {
  clearLoginGuard,
  isAuthorizedAdminEmail,
  readLoginGuard,
  recordFailedLogin,
} from '../core/security';
import type {
  AuditLog,
  CashierDatabaseSnapshot,
  Customer,
  ExpenseRecord,
  Product,
  SaleInvoice,
  StoreSettings,
  SyncQueueItem,
} from '../types';

export { auth, db };

export function subscribeCashierAuth(cb: (user: User | null) => void): () => void {
  if (!auth) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, cb);
}

export interface AdminLoginResult {
  ok: boolean;
  user?: User;
  lockedForSec?: number;
  error?: 'locked' | 'invalid' | 'unauthorized' | 'unavailable';
}

/**
 * Real Firebase Auth sign-in strictly locked to tafteshok@gmail.com with exponential lockout.
 */
export async function signInAuthorizedAdmin(
  email: string,
  password: string
): Promise<AdminLoginResult> {
  const guard = readLoginGuard();
  if (guard.lockedUntil > Date.now()) {
    return {
      ok: false,
      error: 'locked',
      lockedForSec: Math.ceil((guard.lockedUntil - Date.now()) / 1000),
    };
  }

  if (!auth) {
    return { ok: false, error: 'unavailable' };
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!isAuthorizedAdminEmail(normalizedEmail)) {
    const next = recordFailedLogin();
    return {
      ok: false,
      error: 'invalid',
      lockedForSec: next.lockedUntil > Date.now() ? Math.ceil((next.lockedUntil - Date.now()) / 1000) : undefined,
    };
  }

  try {
    const cred = await signInWithEmailAndPassword(auth, normalizedEmail, password);
    if (!isAuthorizedAdminEmail(cred.user.email)) {
      await signOut(auth).catch(() => {});
      recordFailedLogin();
      return { ok: false, error: 'invalid' };
    }
    clearLoginGuard();
    return { ok: true, user: cred.user };
  } catch {
    const next = recordFailedLogin();
    return {
      ok: false,
      error: 'invalid',
      lockedForSec: next.lockedUntil > Date.now() ? Math.ceil((next.lockedUntil - Date.now()) / 1000) : undefined,
    };
  }
}

export async function sendAdminResetLink(email: string): Promise<void> {
  if (!auth) return;
  const clean = email.trim().toLowerCase();
  if (!clean) return;
  try {
    await sendPasswordResetEmail(auth, clean);
  } catch {
    // Keep generic behavior to prevent account enumeration
  }
}

export async function signOutCashierAdmin(): Promise<void> {
  if (!auth) return;
  await signOut(auth).catch(() => {});
}

export async function pushPathRemote(path: string, payload: unknown, method: 'set' | 'remove' = 'set'): Promise<void> {
  if (!db) throw new Error('Firebase RTDB offline');
  const nodeRef = ref(db, `cashier/${path}`);
  if (method === 'remove') {
    await remove(nodeRef);
  } else {
    await set(nodeRef, payload);
  }
}

export async function flushCashierSyncQueue(
  queue: SyncQueueItem[]
): Promise<{ remaining: SyncQueueItem[]; syncedCount: number }> {
  if (!db || !navigator.onLine || queue.length === 0) {
    return { remaining: queue, syncedCount: 0 };
  }
  const remaining: SyncQueueItem[] = [];
  let syncedCount = 0;

  for (const item of queue) {
    try {
      await pushPathRemote(item.path, item.payload, item.method);
      syncedCount++;
    } catch (err) {
      remaining.push({
        ...item,
        attempts: item.attempts + 1,
        lastError: err instanceof Error ? err.message : String(err),
      });
    }
  }
  return { remaining, syncedCount };
}

export async function pullRemoteCatalogSnapshot(): Promise<{
  products?: Product[];
  customers?: Customer[];
  invoices?: SaleInvoice[];
  expenses?: ExpenseRecord[];
  settings?: StoreSettings;
  auditLogs?: AuditLog[];
} | null> {
  if (!db || !navigator.onLine) return null;
  try {
    const snap = await get(ref(db, 'cashier'));
    if (!snap.exists()) return null;
    const val = snap.val() as Partial<CashierDatabaseSnapshot>;
    return {
      products: val.products ? (Array.isArray(val.products) ? val.products : Object.values(val.products)) : undefined,
      customers: val.customers ? (Array.isArray(val.customers) ? val.customers : Object.values(val.customers)) : undefined,
      invoices: val.invoices ? (Array.isArray(val.invoices) ? val.invoices : Object.values(val.invoices)) : undefined,
      expenses: val.expenses ? (Array.isArray(val.expenses) ? val.expenses : Object.values(val.expenses)) : undefined,
      settings: val.settings,
      auditLogs: val.auditLogs ? (Array.isArray(val.auditLogs) ? val.auditLogs : Object.values(val.auditLogs)) : undefined,
    };
  } catch {
    return null;
  }
}
