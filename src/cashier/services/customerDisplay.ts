import type { CartItem, CashierLang, CashierTheme } from '../types';

export interface CustomerDisplayState {
  storeName: string;
  lang: CashierLang;
  theme: CashierTheme;
  items: CartItem[];
  subtotalIqd: number;
  discountIqd: number;
  taxIqd: number;
  grandTotalIqd: number;
  grandTotalUsd: number;
  exchangeRate: number;
  customerName?: string;
  lastChangeIqd?: number;
  updatedAt: number;
}

const CHANNEL_NAME = 'ayoubi_cashier_customer_display_v1';
const STORAGE_KEY = 'ayoubi_cashier_customer_display_state_v1';

export function broadcastCustomerDisplay(state: CustomerDisplayState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage(state);
      ch.close();
    }
  } catch {}
}

export function subscribeCustomerDisplay(cb: (state: CustomerDisplayState) => void): () => void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) cb(JSON.parse(raw) as CustomerDisplayState);
  } catch {}

  let ch: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    ch = new BroadcastChannel(CHANNEL_NAME);
    ch.onmessage = (ev) => {
      if (ev.data) cb(ev.data as CustomerDisplayState);
    };
  }

  const onStorage = (ev: StorageEvent) => {
    if (ev.key === STORAGE_KEY && ev.newValue) {
      try {
        cb(JSON.parse(ev.newValue) as CustomerDisplayState);
      } catch {}
    }
  };
  window.addEventListener('storage', onStorage);

  return () => {
    ch?.close();
    window.removeEventListener('storage', onStorage);
  };
}
