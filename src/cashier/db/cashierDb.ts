import type { CashierDatabaseSnapshot } from '../types';
import { createInitialDemoSnapshot } from './demoSeed';

const IDB_NAME = 'ayoubi_cashier_erp_v1';
const IDB_VERSION = 1;
const STORE_NAME = 'snapshot';
const SNAPSHOT_KEY = 'main';

function openIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadCashierDb(): Promise<CashierDatabaseSnapshot> {
  const idb = await openIdb();
  if (idb) {
    const saved = await new Promise<CashierDatabaseSnapshot | null>((resolve) => {
      try {
        const tx = idb.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(SNAPSHOT_KEY);
        req.onsuccess = () => resolve((req.result as CashierDatabaseSnapshot) ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    if (saved && Array.isArray(saved.products) && saved.settings) {
      return saved;
    }
  }
  const seeded = createInitialDemoSnapshot();
  await saveCashierDb(seeded);
  return seeded;
}

export async function saveCashierDb(snapshot: CashierDatabaseSnapshot): Promise<void> {
  const idb = await openIdb();
  if (!idb) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = idb.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(snapshot, SNAPSHOT_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}
