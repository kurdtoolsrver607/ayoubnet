import type {
  AppSettings,
  AuthUserProfile,
  CompanyLocation,
  HistoryEntry,
  ItemRecord,
  StaffMember,
  SyncMutation,
  Warehouse,
} from './types';
import { DEFAULT_SETTINGS, DEFAULT_WAREHOUSES } from './types';

const DB_NAME = 'ayoubi_items_finder_v1';
const DB_VERSION = 1;

export interface LocalSnapshot {
  records: ItemRecord[];
  companyLocations: CompanyLocation[];
  warehouses: Warehouse[];
  history: HistoryEntry[];
  staff: StaffMember[];
  settings: AppSettings;
  queue: SyncMutation[];
}

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('kv')) {
          db.createObjectStore('kv');
        }
        if (!db.objectStoreNames.contains('queue')) {
          db.createObjectStore('queue', { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

async function kvGet<T>(key: string, fallback: T): Promise<T> {
  const db = await openDb();
  if (!db) {
    try {
      const raw = localStorage.getItem(`items_kv_${key}`);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('kv', 'readonly');
      const req = tx.objectStore('kv').get(key);
      req.onsuccess = () => resolve(req.result !== undefined ? (req.result as T) : fallback);
      req.onerror = () => resolve(fallback);
    } catch {
      resolve(fallback);
    }
  });
}

async function kvSet<T>(key: string, value: T): Promise<void> {
  const db = await openDb();
  if (!db) {
    try {
      localStorage.setItem(`items_kv_${key}`, JSON.stringify(value));
    } catch {}
    return;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function loadLocalSnapshot(): Promise<LocalSnapshot> {
  const [records, companyLocations, warehouses, history, staff, settings, queue] = await Promise.all([
    kvGet<ItemRecord[]>('records', []),
    kvGet<CompanyLocation[]>('companyLocations', []),
    kvGet<Warehouse[]>('warehouses', DEFAULT_WAREHOUSES),
    kvGet<HistoryEntry[]>('history', []),
    kvGet<StaffMember[]>('staff', []),
    kvGet<AppSettings>('settings', DEFAULT_SETTINGS),
    loadQueue(),
  ]);
  return {
    records: Array.isArray(records) ? records : [],
    companyLocations: Array.isArray(companyLocations) ? companyLocations : [],
    warehouses: Array.isArray(warehouses) && warehouses.length > 0 ? warehouses : DEFAULT_WAREHOUSES,
    history: Array.isArray(history) ? history : [],
    staff: Array.isArray(staff) ? staff : [],
    settings: { ...DEFAULT_SETTINGS, ...settings, fieldToggles: { ...DEFAULT_SETTINGS.fieldToggles, ...(settings?.fieldToggles || {}) }, printColumns: { ...DEFAULT_SETTINGS.printColumns, ...(settings?.printColumns || {}) } },
    queue,
  };
}

export const saveLocalRecords = (records: ItemRecord[]) => kvSet('records', records);
export const saveLocalCompanyLocations = (list: CompanyLocation[]) => kvSet('companyLocations', list);
export const saveLocalWarehouses = (list: Warehouse[]) => kvSet('warehouses', list);
export const saveLocalHistory = (list: HistoryEntry[]) => kvSet('history', list.slice(0, 500));
export const saveLocalStaff = (list: StaffMember[]) => kvSet('staff', list);
export const saveLocalSettings = (settings: AppSettings) => kvSet('settings', settings);

export async function loadQueue(): Promise<SyncMutation[]> {
  const db = await openDb();
  if (!db) {
    try {
      const raw = localStorage.getItem('items_sync_queue');
      return raw ? (JSON.parse(raw) as SyncMutation[]) : [];
    } catch {
      return [];
    }
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('queue', 'readonly');
      const req = tx.objectStore('queue').getAll();
      req.onsuccess = () => {
        const list = (req.result || []) as SyncMutation[];
        list.sort((a, b) => a.createdAt - b.createdAt);
        resolve(list);
      };
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

export async function enqueueMutation(mut: SyncMutation): Promise<void> {
  const db = await openDb();
  if (!db) {
    try {
      const curr = await loadQueue();
      curr.push(mut);
      localStorage.setItem('items_sync_queue', JSON.stringify(curr));
    } catch {}
    return;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('queue', 'readwrite');
      tx.objectStore('queue').put(mut);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function removeQueueMutation(id: string): Promise<void> {
  const db = await openDb();
  if (!db) {
    try {
      const curr = await loadQueue();
      localStorage.setItem('items_sync_queue', JSON.stringify(curr.filter((m) => m.id !== id)));
    } catch {}
    return;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction('queue', 'readwrite');
      tx.objectStore('queue').delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function saveCachedAuthProfile(profile: AuthUserProfile | null): void {
  try {
    if (!profile) localStorage.removeItem('items_auth_profile');
    else localStorage.setItem('items_auth_profile', JSON.stringify(profile));
  } catch {}
}

export function loadCachedAuthProfile(): AuthUserProfile | null {
  try {
    const raw = localStorage.getItem('items_auth_profile');
    return raw ? (JSON.parse(raw) as AuthUserProfile) : null;
  } catch {
    return null;
  }
}
