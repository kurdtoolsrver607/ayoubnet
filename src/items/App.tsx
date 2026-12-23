import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Zap,
  Search,
  ListChecks,
  Bell,
  Settings,
  Camera,
  Sun,
  Moon,
  Wifi,
  WifiOff,
  RefreshCw,
  Download,
  Plus,
  X,
} from 'lucide-react';
import { DICTS, getDir } from './i18n';
import type {
  AppSettings,
  AppTab,
  AuthUserProfile,
  CompanyLocation,
  FieldToggles,
  HistoryAction,
  HistoryChange,
  HistoryEntry,
  ItemRecord,
  Lang,
  LocationType,
  StaffMember,
  ThemeMode,
  UndoSnapshot,
  Warehouse,
} from './types';
import { DEFAULT_SETTINGS, DEFAULT_WAREHOUSES } from './types';
import {
  loadLocalSnapshot,
  saveCachedAuthProfile,
  saveLocalCompanyLocations,
  saveLocalHistory,
  saveLocalRecords,
  saveLocalSettings,
  saveLocalStaff,
  saveLocalWarehouses,
} from './offlineDb';
import {
  flushSyncQueue,
  logoutItems,
  pushMutation,
  removeStrict,
  resolveUserProfile,
  setStrict,
  subscribeAuth,
  subscribeItemsData,
} from './firebaseSync';
import { findItemByBarcode, formatLocationLabel, normalizeText } from './search';
import { daysUntilExpiry, playFeedback, uid } from './feedback';
import { AuthGate } from './components/AuthGate';
import { QuickEntryView } from './components/QuickEntryView';
import { SearchView } from './components/SearchView';
import { ListsView, AlertsView } from './components/ListsAndAlertsView';
import { AdminAndSettingsView } from './components/AdminAndSettingsView';
import { BarcodeScannerModal, useLaserBarcodeListener } from './components/BarcodeScanner';
import { ItemEditorModal } from './components/ItemEditorModal';
import { CompanyLocationEditorModal } from './components/CompanyLocationEditorModal';
import { PrintCenterModal } from './components/PrintCenter';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type ItemsWindow = Window & {
  __itemsDeferredInstallPrompt?: BeforeInstallPromptEvent | null;
};

function usePWAInstall() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(() =>
    typeof window !== 'undefined' ? (window as ItemsWindow).__itemsDeferredInstallPrompt || null : null
  );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const win = window as ItemsWindow;
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);
    setIsIOS(/iphone|ipad|ipod/.test(navigator.userAgent.toLowerCase()));

    if (win.__itemsDeferredInstallPrompt) {
      setDeferred(win.__itemsDeferredInstallPrompt);
    }

    const onReady = () => {
      if (win.__itemsDeferredInstallPrompt) {
        setDeferred(win.__itemsDeferredInstallPrompt);
      }
    };
    const onBefore = (e: Event) => {
      e.preventDefault();
      const promptEv = e as BeforeInstallPromptEvent;
      win.__itemsDeferredInstallPrompt = promptEv;
      setDeferred(promptEv);
    };
    const onInstalled = () => {
      win.__itemsDeferredInstallPrompt = null;
      setIsInstalled(true);
      setDeferred(null);
    };
    const mq = window.matchMedia('(display-mode: standalone)');
    const onMqChange = (ev: MediaQueryListEvent) => {
      if (ev.matches) {
        win.__itemsDeferredInstallPrompt = null;
        setIsInstalled(true);
        setDeferred(null);
      }
    };
    window.addEventListener('items-install-ready', onReady);
    window.addEventListener('beforeinstallprompt', onBefore);
    window.addEventListener('appinstalled', onInstalled);
    mq.addEventListener?.('change', onMqChange);
    return () => {
      window.removeEventListener('items-install-ready', onReady);
      window.removeEventListener('beforeinstallprompt', onBefore);
      window.removeEventListener('appinstalled', onInstalled);
      mq.removeEventListener?.('change', onMqChange);
    };
  }, []);

  const install = async () => {
    const win = window as ItemsWindow;
    const promptEv = deferred || win.__itemsDeferredInstallPrompt || null;
    if (!promptEv) return false;
    await promptEv.prompt();
    const { outcome } = await promptEv.userChoice;
    if (outcome === 'accepted') {
      win.__itemsDeferredInstallPrompt = null;
      setIsInstalled(true);
      setDeferred(null);
    } else {
      win.__itemsDeferredInstallPrompt = null;
      setDeferred(null);
    }
    return true;
  };

  return { isInstallable: !!deferred, isInstalled, isIOS, install };
}

export const App: React.FC = () => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('items_lang') as Lang | null;
      return saved === 'ar' || saved === 'en' ? saved : 'ku';
    } catch {
      return 'ku';
    }
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem('items_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [tab, setTab] = useState<AppTab>('quick');
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<AuthUserProfile | null>(null);
  const [unauthorizedUser, setUnauthorizedUser] = useState<{ uid: string; email: string } | null>(null);

  // Data stores
  const [items, setItems] = useState<ItemRecord[]>([]);
  const [companyLocations, setCompanyLocations] = useState<CompanyLocation[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>(DEFAULT_WAREHOUSES);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  // Sync & connectivity
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [pendingSync, setPendingSync] = useState(0);
  const [syncing, setSyncing] = useState(false);

  // UI overlays & flows
  const [toast, setToast] = useState<{ msg: string; tone: 'ok' | 'warn' | 'err'; undo?: boolean } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [lastUndo, setLastUndo] = useState<UndoSnapshot | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ItemRecord | null>(null);
  const [editingCompanyLoc, setEditingCompanyLoc] = useState<CompanyLocation | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [printState, setPrintState] = useState<{
    open: boolean;
    mode: 'a4' | 'labels';
    items: ItemRecord[];
    title?: string;
  }>({ open: false, mode: 'a4', items: [] });

  // Barcode scan lookup prompt
  const [unknownBarcodePrompt, setUnknownBarcodePrompt] = useState<string | null>(null);
  const [foundBarcodePrompt, setFoundBarcodePrompt] = useState<ItemRecord | null>(null);
  const [prefillBarcode, setPrefillBarcode] = useState('');
  const [prefillItem, setPrefillItem] = useState<ItemRecord | null>(null);
  const [searchPrefillQuery, setSearchPrefillQuery] = useState('');

  // Hidden "2027" triple-click Admin trigger
  const [adminSubTabSeed, setAdminSubTabSeed] = useState<'prefs' | 'warehouses' | 'staff' | 'history' | 'backup'>('prefs');
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const tap2027Ref = useRef<number[]>([]);

  const handle2027Tap = () => {
    const now = Date.now();
    const recent = [...tap2027Ref.current.filter((ts) => now - ts < 1500), now];
    tap2027Ref.current = recent;
    if (recent.length >= 3) {
      tap2027Ref.current = [];
      if (user?.isRootAdmin) {
        setAdminSubTabSeed('staff');
        setTab('settings');
      } else {
        setAdminModalOpen(true);
      }
    }
  };

  const pwaInstall = usePWAInstall();
  const handleInstallClick = async () => {
    const prompted = await pwaInstall.install();
    if (prompted) return;
    if (pwaInstall.isIOS) {
      setInstallGuideOpen(true);
      return;
    }
    const inIframe = typeof window !== 'undefined' && window.self !== window.top;
    notify(
      inIframe
        ? (lang === 'en' ? 'Open the link directly in Chrome to install.' : lang === 'ar' ? 'افتح الرابط مباشرة في Chrome للتثبيت.' : 'بۆ دامەزراندن، لینکەکە ڕاستەوخۆ لە Chrome بکەرەوە.')
        : (lang === 'en' ? 'Refresh the page (Ctrl+F5) or check if already installed.' : lang === 'ar' ? 'أعد تحميل الصفحة (Ctrl+F5) أو تأكد أنه غير مثبّت مسبقاً.' : 'تکایە پەڕەکە نوێ بکەرەوە (Ctrl+F5) یان پێشتر دابەزێندراوە.'),
      'warn'
    );
  };
  const t = DICTS[lang];

  const setLang = (next: Lang) => {
    setLangState(next);
    try { localStorage.setItem('items_lang', next); } catch {}
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('items_theme', next); } catch {}
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.dir = getDir(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e0a1f' : '#6d28d9');
  }, [theme]);

  const notify = useCallback((msg: string, tone: 'ok' | 'warn' | 'err' = 'ok', showUndo = false) => {
    setToast({ msg, tone, undo: showUndo });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), showUndo ? 4800 : 2800);
  }, []);

  // Load IndexedDB cache only after authenticated user session is confirmed
  useEffect(() => {
    if (!user) return;
    loadLocalSnapshot().then((snap) => {
      setItems(snap.records);
      setCompanyLocations(snap.companyLocations);
      setWarehouses(snap.warehouses);
      setHistory(snap.history);
      setStaff(snap.staff);
      setSettings(snap.settings);
      setPendingSync(snap.queue.length);
    });
  }, [user]);

  // Auth listener
  useEffect(() => {
    const unsub = subscribeAuth(async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setUnauthorizedUser(null);
        setAuthReady(true);
        return;
      }
      const profile = await resolveUserProfile(fbUser);
      if (profile) {
        setUser(profile);
        setUnauthorizedUser(null);
        saveCachedAuthProfile(profile);
        if (!profile.permissions.canEntry) {
          setTab('search');
        }
      } else {
        setUser(null);
        setUnauthorizedUser({ uid: fbUser.uid, email: fbUser.email || '' });
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Connectivity + auto queue flush
  const triggerFlush = useCallback(async () => {
    if (!navigator.onLine) return;
    setSyncing(true);
    try {
      const res = await flushSyncQueue();
      setPendingSync(res.remaining);
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    const onOnline = () => {
      setIsOnline(true);
      if (user && !user.isOfflineCached) triggerFlush();
    };
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [user, triggerFlush]);

  // Live RTDB sync when signed in online
  useEffect(() => {
    if (!user || user.isOfflineCached) return;
    triggerFlush();

    const unsub = subscribeItemsData({
      onRecords: (list) => {
        setItems(list);
        saveLocalRecords(list);
      },
      onCompanyLocations: (list) => {
        setCompanyLocations(list);
        saveLocalCompanyLocations(list);
      },
      onWarehouses: (list) => {
        setWarehouses(list);
        saveLocalWarehouses(list);
      },
      onHistory: (list) => {
        setHistory(list);
        saveLocalHistory(list);
      },
      onStaff: (list) => {
        setStaff(list);
        saveLocalStaff(list);
      },
      onSettings: (s) => {
        setSettings(s);
        saveLocalSettings(s);
      },
    });
    return unsub;
  }, [user, triggerFlush]);

  // Helper to log change history locally + cloud (optional via settings.historyEnabled)
  const logHistory = useCallback(
    async (
      action: HistoryAction,
      targetName: string,
      summary: string,
      changes?: HistoryChange[]
    ) => {
      if (!user || settings.historyEnabled === false) return;
      const entry: HistoryEntry = {
        id: uid('log'),
        action,
        targetName,
        summary,
        changes: changes && changes.length > 0 ? changes : undefined,
        actorUid: user.uid,
        actorName: user.name,
        actorUsername: user.username,
        actorEmail: user.email,
        timestamp: Date.now(),
      };
      setHistory((prev) => {
        const next = [entry, ...prev].slice(0, 500);
        saveLocalHistory(next);
        return next;
      });
      if (!user.isOfflineCached) {
        const ok = await pushMutation('set', `history/${entry.id}`, entry);
        if (!ok) setPendingSync((c) => c + 1);
      }
    },
    [user, settings.historyEnabled]
  );

  // Barcode handling (Camera + USB/OTG Laser)
  const handleBarcodeResult = useCallback(
    (code: string, matched: ItemRecord | null) => {
      const canEntryNow = user?.isRootAdmin || !!user?.permissions?.canEntry;
      if (matched) {
        playFeedback('scan', settings.soundEnabled, settings.vibrateEnabled);
        if (tab === 'quick' && canEntryNow) {
          setPrefillItem(matched);
          notify(`${t.barcodeFoundTitle}: ${matched.name}`, 'ok');
        } else if (tab === 'search') {
          setSearchPrefillQuery(code);
          notify(`${t.barcodeFoundTitle}: ${matched.name}`, 'ok');
        } else {
          setFoundBarcodePrompt(matched);
        }
      } else {
        playFeedback('warning', settings.soundEnabled, settings.vibrateEnabled);
        setUnknownBarcodePrompt(code);
      }
    },
    [user, settings.soundEnabled, settings.vibrateEnabled, tab, t.barcodeFoundTitle, notify]
  );

  useLaserBarcodeListener(
    (code) => {
      if (!user) return;
      const matched = findItemByBarcode(items, code);
      handleBarcodeResult(code, matched);
    },
    !!user && !scannerOpen
  );

  // Save Company Location (Mode A)
  const handleSaveCompanyLocation = async (params: {
    company: string;
    warehouseId: string;
    locationType: LocationType;
    number: string;
    note?: string;
    forceDuplicate?: boolean;
  }): Promise<'saved' | 'duplicate'> => {
    if (!user) return 'saved';
    const dup = companyLocations.some(
      (c) =>
        normalizeText(c.company) === normalizeText(params.company) &&
        c.warehouseId === params.warehouseId &&
        c.locationType === params.locationType &&
        normalizeText(c.number) === normalizeText(params.number)
    );
    if (dup && !params.forceDuplicate) {
      playFeedback('warning', settings.soundEnabled, settings.vibrateEnabled);
      return 'duplicate';
    }

    const wh = warehouses.find((w) => w.id === params.warehouseId) || warehouses[0];
    const entry: CompanyLocation = {
      id: uid('cl'),
      company: params.company,
      warehouseId: wh.id,
      warehouseName: wh.name,
      locationType: params.locationType,
      number: params.number,
      note: params.note,
      createdAt: Date.now(),
      createdBy: user.uid,
      createdByName: user.name,
    };

    const next = [entry, ...companyLocations];
    setCompanyLocations(next);
    saveLocalCompanyLocations(next);

    const locLbl = formatLocationLabel(params.locationType, params.number, lang);
    setLastUndo({
      id: uid('u'),
      label: `${params.company} · ${locLbl}`,
      kind: 'created_company_loc',
      companyLocId: entry.id,
      timestamp: Date.now(),
    });

    if (!user.isOfflineCached) {
      const ok = await pushMutation('set', `company_locations/${entry.id}`, entry);
      if (!ok) setPendingSync((c) => c + 1);
    }
    logHistory('company_loc_add', params.company, `${locLbl} (${wh.name})`);
    playFeedback('success', settings.soundEnabled, settings.vibrateEnabled);
    notify(`${t.saved}: ${params.company} - ${locLbl}`, 'ok', true);
    return 'saved';
  };

  // Save Item Entry (Modes B & C)
  const handleSaveItemEntry = async (params: {
    name: string;
    scientificName?: string;
    company?: string;
    warehouseId: string;
    locationType: LocationType;
    number: string;
    barcode?: string;
    buyPrice?: number | null;
    sellPrice?: number | null;
    currency: 'IQD' | 'USD';
    quantity?: number | null;
    expiryDate?: string;
    batch?: string;
    imageUrl?: string;
    note?: string;
    forceDuplicate?: boolean;
  }): Promise<'saved' | 'duplicate'> => {
    if (!user) return 'saved';
    const wh = warehouses.find((w) => w.id === params.warehouseId) || warehouses[0];
    const now = Date.now();

    // Find if item already exists by exact name (+ company if given) OR exact barcode
    const existing = items.find((it) => {
      if (params.barcode && it.barcode && it.barcode === params.barcode) return true;
      const sameName = normalizeText(it.name) === normalizeText(params.name);
      if (!sameName) return false;
      if (params.company && it.company) {
        return normalizeText(it.company) === normalizeText(params.company);
      }
      return true;
    });

    if (existing) {
      const sameSpot = (existing.locations || []).some(
        (l) =>
          l.warehouseId === wh.id &&
          l.type === params.locationType &&
          normalizeText(l.number) === normalizeText(params.number)
      );
      if (sameSpot && !params.forceDuplicate) {
        playFeedback('warning', settings.soundEnabled, settings.vibrateEnabled);
        return 'duplicate';
      }

      const newLoc = {
        id: uid('loc'),
        warehouseId: wh.id,
        warehouseName: wh.name,
        type: params.locationType,
        number: params.number,
        quantity: params.quantity ?? null,
        batch: params.batch,
        expiryDate: params.expiryDate,
        note: params.note,
        addedAt: now,
        addedBy: user.uid,
        addedByName: user.name,
      };

      const updated: ItemRecord = {
        ...existing,
        scientificName: params.scientificName || existing.scientificName,
        company: params.company || existing.company,
        barcode: params.barcode || existing.barcode,
        buyPrice: params.buyPrice !== null && params.buyPrice !== undefined ? params.buyPrice : existing.buyPrice,
        sellPrice: params.sellPrice !== null && params.sellPrice !== undefined ? params.sellPrice : existing.sellPrice,
        currency: params.currency || existing.currency,
        quantity: params.quantity !== null && params.quantity !== undefined ? params.quantity : existing.quantity,
        expiryDate: params.expiryDate || existing.expiryDate,
        batch: params.batch || existing.batch,
        imageUrl: params.imageUrl || existing.imageUrl,
        note: params.note || existing.note,
        locations: [...(existing.locations || []), newLoc],
        updatedAt: now,
        updatedBy: user.uid,
        updatedByName: user.name,
      };

      const nextList = [updated, ...items.filter((i) => i.id !== existing.id)];
      setItems(nextList);
      saveLocalRecords(nextList);

      const locLbl = formatLocationLabel(params.locationType, params.number, lang);
      setLastUndo({
        id: uid('u'),
        label: `${updated.name} · ${locLbl}`,
        kind: 'added_location',
        itemId: existing.id,
        locationId: newLoc.id,
        previousItem: existing,
        timestamp: now,
      });

      if (!user.isOfflineCached) {
        const ok = await pushMutation('set', `records/${updated.id}`, updated);
        if (!ok) setPendingSync((c) => c + 1);
      }
      logHistory('location_add', updated.name, `${locLbl} (${wh.name})`);
      playFeedback('success', settings.soundEnabled, settings.vibrateEnabled);
      notify(`${t.saved}: ${updated.name} - ${locLbl}`, 'ok', true);
      return 'saved';
    }

    const newLoc = {
      id: uid('loc'),
      warehouseId: wh.id,
      warehouseName: wh.name,
      type: params.locationType,
      number: params.number,
      quantity: params.quantity ?? null,
      batch: params.batch,
      expiryDate: params.expiryDate,
      note: params.note,
      addedAt: now,
      addedBy: user.uid,
      addedByName: user.name,
    };

    const record: ItemRecord = {
      id: uid('itm'),
      name: params.name,
      scientificName: params.scientificName,
      company: params.company,
      barcode: params.barcode,
      buyPrice: params.buyPrice ?? null,
      sellPrice: params.sellPrice ?? null,
      currency: params.currency,
      quantity: params.quantity ?? null,
      expiryDate: params.expiryDate,
      batch: params.batch,
      imageUrl: params.imageUrl,
      note: params.note,
      locations: [newLoc],
      createdAt: now,
      updatedAt: now,
      createdBy: user.uid,
      createdByName: user.name,
      updatedBy: user.uid,
      updatedByName: user.name,
    };

    const nextList = [record, ...items];
    setItems(nextList);
    saveLocalRecords(nextList);

    const locLbl = formatLocationLabel(params.locationType, params.number, lang);
    setLastUndo({
      id: uid('u'),
      label: `${record.name} · ${locLbl}`,
      kind: 'created_item',
      itemId: record.id,
      timestamp: now,
    });

    if (!user.isOfflineCached) {
      const ok = await pushMutation('set', `records/${record.id}`, record);
      if (!ok) setPendingSync((c) => c + 1);
    }
    logHistory('item_add', record.name, `${locLbl} (${wh.name})`);
    playFeedback('success', settings.soundEnabled, settings.vibrateEnabled);
    notify(`${t.saved}: ${record.name} - ${locLbl}`, 'ok', true);
    return 'saved';
  };

  // Undo last quick entry
  const handleUndo = async () => {
    if (!lastUndo || !user) return;
    const snap = lastUndo;
    setLastUndo(null);

    if (snap.kind === 'created_company_loc' && snap.companyLocId) {
      const next = companyLocations.filter((c) => c.id !== snap.companyLocId);
      setCompanyLocations(next);
      saveLocalCompanyLocations(next);
      if (!user.isOfflineCached) await pushMutation('remove', `company_locations/${snap.companyLocId}`);
    } else if (snap.kind === 'created_item' && snap.itemId) {
      const next = items.filter((i) => i.id !== snap.itemId);
      setItems(next);
      saveLocalRecords(next);
      if (!user.isOfflineCached) await pushMutation('remove', `records/${snap.itemId}`);
    } else if (snap.kind === 'added_location' && snap.previousItem) {
      const restored = snap.previousItem;
      const next = [restored, ...items.filter((i) => i.id !== restored.id)];
      setItems(next);
      saveLocalRecords(next);
      if (!user.isOfflineCached) await pushMutation('set', `records/${restored.id}`, restored);
    }

    logHistory('undo', snap.label, t.undone);
    playFeedback('undo', settings.soundEnabled, settings.vibrateEnabled);
    notify(t.undone, 'warn');
  };

  const handleUpdateItem = async (
    updated: ItemRecord,
    actionNote: string,
    actionType: HistoryAction,
    changes?: HistoryChange[]
  ) => {
    if (!user) return;
    const next = [updated, ...items.filter((i) => i.id !== updated.id)];
    setItems(next);
    saveLocalRecords(next);
    if (!user.isOfflineCached) {
      const ok = await pushMutation('set', `records/${updated.id}`, updated);
      if (!ok) setPendingSync((c) => c + 1);
    }
    logHistory(actionType, updated.name, actionNote, changes);
    playFeedback('success', settings.soundEnabled, settings.vibrateEnabled);
    notify(t.saved, 'ok');
  };

  const handleDeleteItem = async (item: ItemRecord) => {
    if (!user || !user.canDelete) return;
    const next = items.filter((i) => i.id !== item.id);
    setItems(next);
    saveLocalRecords(next);
    setSelectedIds((prev) => {
      const copy = new Set(prev);
      copy.delete(item.id);
      return copy;
    });
    if (!user.isOfflineCached) {
      const ok = await pushMutation('remove', `records/${item.id}`);
      if (!ok) setPendingSync((c) => c + 1);
    }
    logHistory('item_delete', item.name, item.company || '');
    notify(t.delete, 'warn');
  };

  const handleUpdateCompanyLoc = async (updated: CompanyLocation, prev: CompanyLocation) => {
    if (!user) return;
    const enriched: CompanyLocation = {
      ...updated,
      updatedAt: Date.now(),
      updatedBy: user.uid,
      updatedByName: user.name,
    };
    const next = [enriched, ...companyLocations.filter((c) => c.id !== enriched.id)];
    setCompanyLocations(next);
    saveLocalCompanyLocations(next);
    if (!user.isOfflineCached) {
      const ok = await pushMutation('set', `company_locations/${enriched.id}`, enriched);
      if (!ok) setPendingSync((c) => c + 1);
    }
    const changes: HistoryChange[] = [];
    if (prev.company !== enriched.company) changes.push({ field: t.company, from: prev.company, to: enriched.company });
    const oldLoc = `${formatLocationLabel(prev.locationType, prev.number, lang)} (${prev.warehouseName})`;
    const newLoc = `${formatLocationLabel(enriched.locationType, enriched.number, lang)} (${enriched.warehouseName})`;
    if (oldLoc !== newLoc) changes.push({ field: t.locations, from: oldLoc, to: newLoc });
    if ((prev.note || '') !== (enriched.note || '')) changes.push({ field: t.note, from: prev.note || '—', to: enriched.note || '—' });
    logHistory(
      'company_loc_edit',
      enriched.company,
      changes.map((c) => `${c.field}: ${c.from} → ${c.to}`).join(' · ') || newLoc,
      changes
    );
    playFeedback('success', settings.soundEnabled, settings.vibrateEnabled);
    notify(t.saved, 'ok');
  };

  const handleDeleteCompanyLoc = async (cl: CompanyLocation) => {
    if (!user || !user.canDelete) return;
    const next = companyLocations.filter((x) => x.id !== cl.id);
    setCompanyLocations(next);
    saveLocalCompanyLocations(next);
    if (!user.isOfflineCached) {
      await pushMutation('remove', `company_locations/${cl.id}`);
    }
    logHistory('company_loc_delete', cl.company, formatLocationLabel(cl.locationType, cl.number, lang));
  };

  const handleDeleteHistoryEntries = async (ids: string[]) => {
    if (!user?.isRootAdmin || ids.length === 0) return;
    const idSet = new Set(ids);
    const next = history.filter((h) => !idSet.has(h.id));
    setHistory(next);
    saveLocalHistory(next);
    if (!user.isOfflineCached) {
      for (const id of ids) {
        await removeStrict(`history/${id}`).catch(() => {});
      }
    }
  };

  const handleClearAllHistory = async () => {
    if (!user?.isRootAdmin) return;
    setHistory([]);
    saveLocalHistory([]);
    if (!user.isOfflineCached) {
      await removeStrict('history').catch(() => {});
    }
  };

  const handleUpdateSettings = async (next: AppSettings) => {
    setSettings(next);
    saveLocalSettings(next);
    if (user && user.role === 'admin' && !user.isOfflineCached) {
      await pushMutation('set', 'settings', next);
    }
  };

  const handleUpdateFieldToggles = (ft: FieldToggles) => {
    const next = { ...settings, fieldToggles: ft };
    setSettings(next);
    saveLocalSettings(next);
  };

  const handleSaveWarehouse = async (w: Warehouse) => {
    const next = [...warehouses.filter((x) => x.id !== w.id), w];
    setWarehouses(next);
    saveLocalWarehouses(next);
    if (user && !user.isOfflineCached) await pushMutation('set', `warehouses/${w.id}`, w);
  };

  const handleDeleteWarehouse = async (id: string) => {
    const next = warehouses.filter((w) => w.id !== id);
    setWarehouses(next);
    saveLocalWarehouses(next);
    if (user && !user.isOfflineCached) await pushMutation('remove', `warehouses/${id}`);
  };

  const handleSaveStaff = async (m: StaffMember) => {
    if (!user?.isRootAdmin) throw new Error(t.adminOnlyNote);
    await setStrict(`staff_by_uid/${m.uid}`, m);
    const next = [m, ...staff.filter((s) => s.uid !== m.uid)];
    setStaff(next);
    saveLocalStaff(next);
  };

  const handleDeleteStaff = async (targetUid: string) => {
    if (!user?.isRootAdmin) return;
    await removeStrict(`staff_by_uid/${targetUid}`).catch(() => {});
    const next = staff.filter((s) => s.uid !== targetUid);
    setStaff(next);
    saveLocalStaff(next);
  };

  const handleImportItems = async (newItems: ItemRecord[]) => {
    const merged = [...newItems, ...items];
    setItems(merged);
    saveLocalRecords(merged);
    if (user && !user.isOfflineCached) {
      for (const it of newItems) {
        await pushMutation('set', `records/${it.id}`, it);
      }
    }
    logHistory('import', 'Excel', `${newItems.length} items`);
  };

  const handleRestoreBackup = async (data: {
    records?: ItemRecord[];
    companyLocations?: CompanyLocation[];
    warehouses?: Warehouse[];
    settings?: AppSettings;
  }) => {
    if (Array.isArray(data.records)) {
      setItems(data.records);
      saveLocalRecords(data.records);
      if (user && !user.isOfflineCached) {
        for (const it of data.records) await pushMutation('set', `records/${it.id}`, it);
      }
    }
    if (Array.isArray(data.companyLocations)) {
      setCompanyLocations(data.companyLocations);
      saveLocalCompanyLocations(data.companyLocations);
      if (user && !user.isOfflineCached) {
        for (const cl of data.companyLocations) await pushMutation('set', `company_locations/${cl.id}`, cl);
      }
    }
    if (Array.isArray(data.warehouses) && data.warehouses.length > 0) {
      setWarehouses(data.warehouses);
      saveLocalWarehouses(data.warehouses);
      if (user && !user.isOfflineCached) {
        for (const w of data.warehouses) await pushMutation('set', `warehouses/${w.id}`, w);
      }
    }
    if (data.settings) {
      await handleUpdateSettings({ ...DEFAULT_SETTINGS, ...data.settings });
    }
    logHistory('restore', 'JSON Backup', `${data.records?.length || 0} items`);
  };

  const alertsCount = useMemo(() => {
    let count = 0;
    for (const it of items) {
      const d = daysUntilExpiry(it.expiryDate);
      if (d !== null && d <= settings.expiryWarnDays) count++;
      if (it.quantity !== null && it.quantity !== undefined && it.quantity <= settings.lowStockThreshold) count++;
    }
    return count;
  }, [items, settings.expiryWarnDays, settings.lowStockThreshold]);

  const handleSignOut = async () => {
    await logoutItems().catch(() => {});
    saveCachedAuthProfile(null);
    setUser(null);
    setUnauthorizedUser(null);
    setItems([]);
    setCompanyLocations([]);
    setHistory([]);
    setStaff([]);
    setSelectedIds(new Set());
  };

  if (!authReady) {
    return (
      <div className="if-auth-page">
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div className="if-brand-logo" style={{ width: 52, height: 52 }}>
            <Search size={24} />
          </div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{t.appName}</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthGate
        t={t}
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        unauthorizedUser={unauthorizedUser}
        onSignOut={handleSignOut}
      />
    );
  }

  const perms = user.isRootAdmin
    ? { canSearch: true, canEntry: true, canEdit: true, canDelete: true, canPrint: true, canViewAlerts: true, canViewHistory: true }
    : user.permissions;

  const navItems: Array<{ id: AppTab; label: string; icon: React.ComponentType<{ size?: string | number }>; badge?: number }> = [
    ...(perms.canEntry ? [{ id: 'quick' as AppTab, label: t.navQuick, icon: Zap }] : []),
    ...(perms.canSearch ? [{ id: 'search' as AppTab, label: t.navSearch, icon: Search }] : []),
    ...(perms.canPrint ? [{ id: 'lists' as AppTab, label: t.navLists, icon: ListChecks }] : []),
    ...(perms.canViewAlerts ? [{ id: 'alerts' as AppTab, label: t.navAlerts, icon: Bell, badge: alertsCount > 0 ? alertsCount : undefined }] : []),
    { id: 'settings', label: t.navSettings, icon: Settings },
  ];

  const activeNavTitle = navItems.find((n) => n.id === tab)?.label || t.appName;

  return (
    <>
    <div className="if-shell no-print">
      {/* Desktop Glass Sidebar */}
      <aside className="if-sidebar">
        <div className="if-brand">
          <div className="if-brand-logo">
            <svg width="24" height="24" viewBox="0 0 128 128" fill="none" aria-hidden="true">
              <path d="M30 34H98V42H30V34ZM30 58H98V66H30V58ZM30 82H68V90H30V82ZM30 34H38V90H30V34ZM90 34H98V68H90V34Z" fill="#fff"/>
              <circle cx="84" cy="84" r="14" stroke="#fff" strokeWidth="7"/>
              <path d="M94.5 94.5L104 104" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
            </svg>
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="if-brand-title">{t.appName}</div>
            <div className="if-brand-sub">{user.name} · {user.isRootAdmin ? t.roleAdmin : t.roleStaff}</div>
          </div>
        </div>

        <nav className="if-nav">
          {navItems.map((n) => {
            const Icon = n.icon;
            return (
              <button
                key={n.id}
                type="button"
                className={`if-nav-btn ${tab === n.id ? 'active' : ''}`}
                onClick={() => setTab(n.id)}
              >
                <Icon size={19} />
                <span>{n.label}</span>
                {n.badge && <span className="if-nav-count">{n.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="if-sidebar-foot">
          {!pwaInstall.isInstalled && (pwaInstall.isInstallable || pwaInstall.isIOS) && (
            <button type="button" className="if-btn if-btn-primary if-btn-sm" onClick={handleInstallClick} style={{ width: '100%' }}>
              <Download size={15} />
              {t.installApp}
            </button>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className={`if-sync-meta ${!isOnline || user.isOfflineCached ? 'offline' : 'online'}`}>
              {syncing ? <RefreshCw size={14} /> : isOnline && !user.isOfflineCached ? <Wifi size={14} /> : <WifiOff size={14} />}
              <span>
                {syncing
                  ? t.syncing
                  : !isOnline || user.isOfflineCached
                    ? t.offlineLocal
                    : pendingSync > 0
                      ? `${pendingSync} ${t.pendingCount}`
                      : t.onlineSynced}
              </span>
            </div>
            <button
              type="button"
              onClick={handle2027Tap}
              className="tabular"
              style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', opacity: 0.6, padding: '2px 6px' }}
            >
              2027
            </button>
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <div className="if-main-wrap">
        <header className="if-topbar">
          <div className="if-topbar-left">
            <div className="if-topbar-logo-m">
              <svg width="20" height="20" viewBox="0 0 128 128" fill="none" aria-hidden="true">
                <path d="M30 34H98V42H30V34ZM30 58H98V66H30V58ZM30 82H68V90H30V82ZM30 34H38V90H30V34ZM90 34H98V68H90V34Z" fill="#fff"/>
                <circle cx="84" cy="84" r="14" stroke="#fff" strokeWidth="7"/>
                <path d="M94.5 94.5L104 104" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="if-topbar-title">{activeNavTitle}</div>
          </div>

          <div className="if-topbar-actions">
            <div className={`if-sync-meta show-mobile-only ${!isOnline || user.isOfflineCached ? 'offline' : 'online'}`}>
              {isOnline && !user.isOfflineCached ? <Wifi size={15} /> : <WifiOff size={15} />}
            </div>
            {!pwaInstall.isInstalled && (pwaInstall.isInstallable || pwaInstall.isIOS) && (
              <button
                type="button"
                className="if-btn if-btn-primary if-btn-sm"
                onClick={handleInstallClick}
                aria-label={t.installApp}
                title={t.installApp}
                style={{ minHeight: 40, padding: '0 10px' }}
              >
                <Download size={17} />
                <span className="hide-mobile">{t.installApp}</span>
              </button>
            )}
            <button
              type="button"
              className="if-btn if-btn-glass if-btn-icon"
              onClick={() => setScannerOpen(true)}
              aria-label={t.scanCamera}
              title={t.scanCamera}
            >
              <Camera size={18} />
            </button>
            <button
              type="button"
              className="if-btn if-btn-glass if-btn-icon"
              onClick={toggleTheme}
              aria-label={t.theme}
              title={t.theme}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <main className="if-content">
          {tab === 'quick' && perms.canEntry && (
            <QuickEntryView
              t={t}
              lang={lang}
              items={items}
              companyLocations={companyLocations}
              warehouses={warehouses}
              settings={settings}
              onUpdateFieldToggles={handleUpdateFieldToggles}
              onOpenCamera={() => setScannerOpen(true)}
              prefillBarcode={prefillBarcode}
              onClearPrefillBarcode={() => setPrefillBarcode('')}
              prefillItem={prefillItem}
              onClearPrefillItem={() => setPrefillItem(null)}
              lastUndo={lastUndo}
              onUndo={handleUndo}
              onSaveCompanyLocation={handleSaveCompanyLocation}
              onSaveItemEntry={handleSaveItemEntry}
              onNotify={notify}
            />
          )}

          {(tab === 'search' || (tab === 'quick' && !perms.canEntry) || (tab === 'lists' && !perms.canPrint) || (tab === 'alerts' && !perms.canViewAlerts)) && (
            <SearchView
              t={t}
              lang={lang}
              items={items}
              companyLocations={companyLocations}
              warehouses={warehouses}
              expiryWarnDays={settings.expiryWarnDays}
              lowStockThreshold={settings.lowStockThreshold}
              selectedIds={selectedIds}
              canEdit={perms.canEdit}
              canPrint={perms.canPrint}
              externalQuery={searchPrefillQuery}
              onClearExternalQuery={() => setSearchPrefillQuery('')}
              onToggleSelect={(id) =>
                setSelectedIds((prev) => {
                  const next = new Set(prev);
                  if (next.has(id)) next.delete(id);
                  else next.add(id);
                  return next;
                })
              }
              onSelectMany={(ids) => setSelectedIds(new Set(ids))}
              onClearSelection={() => setSelectedIds(new Set())}
              onOpenCamera={() => setScannerOpen(true)}
              onOpenItem={(it) => perms.canEdit && setEditingItem(it)}
              onOpenCompanyLoc={(cl) => perms.canEdit && setEditingCompanyLoc(cl)}
              onOpenPrint={(subset) => perms.canPrint && setPrintState({ open: true, mode: 'a4', items: subset })}
              onOpenLabels={(subset) => perms.canPrint && setPrintState({ open: true, mode: 'labels', items: subset })}
            />
          )}

          {tab === 'lists' && perms.canPrint && (
            <ListsView
              t={t}
              lang={lang}
              items={items}
              companyLocations={companyLocations}
              selectedIds={selectedIds}
              canDelete={perms.canDelete}
              canEdit={perms.canEdit}
              onDeleteCompanyLoc={handleDeleteCompanyLoc}
              onOpenCompanyLoc={(cl) => perms.canEdit && setEditingCompanyLoc(cl)}
              onOpenItem={(it) => perms.canEdit && setEditingItem(it)}
              onOpenPrint={(subset, title) => setPrintState({ open: true, mode: 'a4', items: subset, title })}
              onOpenLabels={(subset) => setPrintState({ open: true, mode: 'labels', items: subset })}
            />
          )}

          {tab === 'alerts' && perms.canViewAlerts && (
            <AlertsView
              t={t}
              lang={lang}
              items={items}
              expiryWarnDays={settings.expiryWarnDays}
              lowStockThreshold={settings.lowStockThreshold}
              onOpenItem={(it) => perms.canEdit && setEditingItem(it)}
            />
          )}

          {tab === 'settings' && (
            <AdminAndSettingsView
              key={adminSubTabSeed}
              initialSubTab={adminSubTabSeed}
              t={t}
              lang={lang}
              setLang={setLang}
              theme={theme}
              toggleTheme={toggleTheme}
              user={user}
              items={items}
              companyLocations={companyLocations}
              warehouses={warehouses}
              history={history}
              staff={staff}
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onSaveWarehouse={handleSaveWarehouse}
              onDeleteWarehouse={handleDeleteWarehouse}
              onSaveStaff={handleSaveStaff}
              onDeleteStaff={handleDeleteStaff}
              onDeleteHistoryEntries={handleDeleteHistoryEntries}
              onClearAllHistory={handleClearAllHistory}
              onImportItems={handleImportItems}
              onRestoreBackup={handleRestoreBackup}
              onSignOut={handleSignOut}
              onNotify={notify}
              pwaInstall={pwaInstall}
              onOpenInstallGuide={() => setInstallGuideOpen(true)}
            />
          )}
          <div style={{ textAlign: 'center', marginTop: 22 }}>
            <button
              type="button"
              onClick={handle2027Tap}
              className="tabular"
              style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', opacity: 0.55, padding: '6px 12px' }}
            >
              Ayoubi · 2027
            </button>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Thumb Navigation */}
      <nav className="if-bottomnav">
        {navItems.map((n) => {
          const Icon = n.icon;
          return (
            <button
              key={n.id}
              type="button"
              className={`if-bnav-btn ${tab === n.id ? 'active' : ''}`}
              onClick={() => setTab(n.id)}
            >
              <Icon size={20} />
              <span>{n.label}</span>
              {n.badge && <span className="if-bnav-count">{n.badge}</span>}
            </button>
          );
        })}
      </nav>

      {/* Toast Notification with optional Undo button */}
      {toast && (
        <div className="if-toast-wrap">
          <div className={`if-toast ${toast.tone}`}>
            <span>{toast.msg}</span>
            {toast.undo && lastUndo && (
              <button
                type="button"
                className="if-btn if-btn-glass if-btn-sm"
                onClick={() => {
                  setToast(null);
                  handleUndo();
                }}
              >
                {t.undo}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Camera Barcode Scanner */}
      <BarcodeScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        t={t}
        lang={lang}
        items={items}
        canEntry={perms.canEntry}
        canEdit={perms.canEdit}
        onScanCode={handleBarcodeResult}
        onAddUnknown={(code) => {
          if (!perms.canEntry) return;
          setPrefillBarcode(code);
          setTab('quick');
        }}
        onOpenItem={(it) => perms.canEdit && setEditingItem(it)}
        onShowInSearch={(code) => {
          setSearchPrefillQuery(code);
          setTab('search');
        }}
      />

      {/* Item Editor Modal */}
      <ItemEditorModal
        item={perms.canEdit ? editingItem : null}
        t={t}
        lang={lang}
        warehouses={warehouses}
        canDelete={perms.canDelete}
        actorUid={user.uid}
        actorName={user.name}
        onClose={() => setEditingItem(null)}
        onSave={handleUpdateItem}
        onDelete={handleDeleteItem}
        onPrintLabel={(it) => {
          if (!perms.canPrint) return;
          setEditingItem(null);
          setPrintState({ open: true, mode: 'labels', items: [it] });
        }}
      />

      {/* Company Location Editor Modal */}
      <CompanyLocationEditorModal
        key={editingCompanyLoc?.id || 'cl-none'}
        entry={perms.canEdit ? editingCompanyLoc : null}
        t={t}
        warehouses={warehouses}
        canDelete={perms.canDelete}
        onClose={() => setEditingCompanyLoc(null)}
        onSave={handleUpdateCompanyLoc}
        onDelete={handleDeleteCompanyLoc}
      />

      {/* Install App Guide Modal (Desktop Chrome/Edge/Safari & Mobile) */}
      {installGuideOpen && (
        <div className="if-modal-backdrop" onClick={() => setInstallGuideOpen(false)}>
          <div className="if-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 460 }}>
            <div className="if-modal-head">
              <h2 className="if-modal-title">{t.installApp}</h2>
              <button type="button" className="if-btn if-btn-ghost if-btn-icon" onClick={() => setInstallGuideOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="if-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.9rem', lineHeight: 1.7 }}>
              {lang === 'en' ? (
                <>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--accent-soft)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>Desktop (Chrome / Edge)</div>
                    <div>Open the site directly in Chrome or Edge, then click the <strong>Install icon</strong> in the right side of the address bar (or Menu → <em>Save and share → Install app</em>).</div>
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--glass-bg-subtle)', border: '1px solid var(--glass-border)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>Mac (Safari)</div>
                    <div>Click <strong>File → Add to Dock…</strong> from the top menu bar.</div>
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--glass-bg-subtle)', border: '1px solid var(--glass-border)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>Mobile (iPhone / Android)</div>
                    <div>iPhone (Safari): <strong>Share → Add to Home Screen</strong>. Android (Chrome): <strong>Menu (⋮) → Install app</strong>.</div>
                  </div>
                </>
              ) : lang === 'ar' ? (
                <>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--accent-soft)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>الكمبيوتر (Chrome / Edge)</div>
                    <div>افتح الموقع مباشرة في Chrome أو Edge، ثم اضغط على <strong>أيقونة التثبيت</strong> داخل شريط العنوان بالأعلى (أو القائمة ← <em>تثبيت التطبيق</em>).</div>
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--glass-bg-subtle)', border: '1px solid var(--glass-border)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>ماك (Safari)</div>
                    <div>اضغط من القائمة العلوية: <strong>File ← Add to Dock</strong>.</div>
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--glass-bg-subtle)', border: '1px solid var(--glass-border)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>الهاتف (iPhone / Android)</div>
                    <div>آيفون (Safari): <strong>مشاركة ← إضافة إلى الشاشة الرئيسية</strong>. أندرويد (Chrome): <strong>القائمة (⋮) ← تثبيت التطبيق</strong>.</div>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--accent-soft)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>کۆمپیوتەر (Chrome / Edge)</div>
                    <div>لینکەکە ڕاستەوخۆ لە <strong>Chrome</strong> یان <strong>Edge</strong> بکەرەوە، پاشان کلیک لە <strong>ئایکۆنی دامەزراندن</strong> لە لای ڕاستی سەرەوەی شوێنی لینکەکە بکە (یان سێ خاڵەکە ⋮ ← <strong>Install app / دامەزراندنی ئەپ</strong>).</div>
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--glass-bg-subtle)', border: '1px solid var(--glass-border)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>ماک (Safari)</div>
                    <div>لە سەرەوە کلیک لە <strong>File → Add to Dock</strong> بکە.</div>
                  </div>
                  <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--glass-bg-subtle)', border: '1px solid var(--glass-border)' }}>
                    <div style={{ fontWeight: 800, marginBottom: 4 }}>مۆبایل (iPhone / Android)</div>
                    <div>ئایفۆن (Safari): <strong>Share → Add to Home Screen</strong>. ئەندرۆید (Chrome): <strong>⋮ → Install app</strong>.</div>
                  </div>
                </>
              )}
            </div>
            <div className="if-modal-foot">
              <button type="button" className="if-btn if-btn-primary" onClick={() => setInstallGuideOpen(false)}>{t.close}</button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Sign-In Dialog triggered by triple-clicking "2027" */}
      {adminModalOpen && (
        <div className="if-modal-backdrop" onClick={() => setAdminModalOpen(false)}>
          <div className="if-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 460 }}>
            <div className="if-modal-head">
              <h2 className="if-modal-title">{t.adminAccessTitle}</h2>
              <button type="button" className="if-btn if-btn-ghost if-btn-icon" onClick={() => setAdminModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="if-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {t.adminOnlyNote}
              </p>
              <button
                type="button"
                className="if-btn if-btn-primary"
                onClick={async () => {
                  setAdminModalOpen(false);
                  await handleSignOut();
                }}
              >
                {t.signOut} / {t.adminAccessTitle}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Found Barcode Prompt (from USB/OTG laser scan outside Quick Entry) */}
      {foundBarcodePrompt && (
        <div className="if-modal-backdrop" onClick={() => setFoundBarcodePrompt(null)}>
          <div className="if-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 440 }}>
            <div className="if-modal-head">
              <h2 className="if-modal-title">{t.barcodeFoundTitle}</h2>
              <button type="button" className="if-btn if-btn-ghost if-btn-icon" onClick={() => setFoundBarcodePrompt(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="if-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>{foundBarcodePrompt.name}</div>
              {foundBarcodePrompt.company && <div className="if-meta-line">{foundBarcodePrompt.company}</div>}
              <div className="if-loc-grid">
                {(foundBarcodePrompt.locations || []).map((loc) => (
                  <div key={loc.id} className={`if-loc-card ${loc.type}`}>
                    <span className="if-loc-num">{loc.number}</span>
                    <div className="if-loc-meta">
                      <span className="if-loc-type">{loc.type === 'skip' ? t.skip : t.shelf}</span>
                      <span className="if-loc-wh">{loc.warehouseName}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="if-modal-foot">
              <button type="button" className="if-btn if-btn-glass" onClick={() => setFoundBarcodePrompt(null)}>{t.close}</button>
              <button
                type="button"
                className="if-btn if-btn-glass"
                onClick={() => {
                  const target = foundBarcodePrompt;
                  setFoundBarcodePrompt(null);
                  setSearchPrefillQuery(target.barcode || target.name);
                  setTab('search');
                }}
              >
                <Search size={15} />
                {t.showInSearch}
              </button>
              {perms.canEdit && (
                <button
                  type="button"
                  className="if-btn if-btn-primary"
                  onClick={() => {
                    const target = foundBarcodePrompt;
                    setFoundBarcodePrompt(null);
                    setEditingItem(target);
                  }}
                >
                  {t.openItem}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Unknown Barcode Prompt */}
      {unknownBarcodePrompt && (
        <div className="if-modal-backdrop" onClick={() => setUnknownBarcodePrompt(null)}>
          <div className="if-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 440 }}>
            <div className="if-modal-head">
              <h2 className="if-modal-title">{t.barcodeUnknownTitle}</h2>
              <button type="button" className="if-btn if-btn-ghost if-btn-icon" onClick={() => setUnknownBarcodePrompt(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="if-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {perms.canEntry ? t.barcodeUnknownDesc : t.noResultsDesc}
              </p>
              <code className="tabular" style={{ padding: '10px 12px', borderRadius: 10, background: 'var(--input-bg)', border: '1px solid var(--glass-border)', fontWeight: 700, textAlign: 'center' }}>
                {unknownBarcodePrompt}
              </code>
            </div>
            <div className="if-modal-foot">
              <button type="button" className="if-btn if-btn-glass" onClick={() => setUnknownBarcodePrompt(null)}>{t.close}</button>
              {perms.canEntry && (
                <button
                  type="button"
                  className="if-btn if-btn-primary"
                  onClick={() => {
                    const code = unknownBarcodePrompt;
                    setUnknownBarcodePrompt(null);
                    setPrefillBarcode(code);
                    setTab('quick');
                  }}
                >
                  <Plus size={16} />
                  {t.addWithBarcode}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
    {/* A4 Print & Barcode Labels Modal (outside .no-print so @media print prints cleanly) */}
    <PrintCenterModal
      open={printState.open}
      mode={printState.mode}
      items={printState.items}
      companyLocations={companyLocations}
      settings={settings}
      t={t}
      lang={lang}
      defaultTitle={printState.title}
      onUpdatePrintCols={(pc) => handleUpdateSettings({ ...settings, printColumns: pc })}
      onClose={() => setPrintState((p) => ({ ...p, open: false }))}
    />
    </>
  );
};

export default App;
