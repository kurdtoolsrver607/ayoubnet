import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Camera,
  Clock,
  Lock,
  Minus,
  Monitor,
  Moon,
  PauseCircle,
  PlayCircle,
  Plus,
  RefreshCw,
  RotateCcw,
  ScanLine,
  Search,
  ShoppingCart,
  Star,
  Sun,
  Contrast,
  Trash2,
  User as UserIcon,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { attachUsbBarcodeWedge, playScanBeep, resolveBarcode } from './core/barcode';
import { formatExchangePair, formatIqd, formatUsd, iqdToUsd, roundIqd, usdToIqd } from './core/currency';
import { getDeviceInfoString, isAuthorizedAdminEmail } from './core/security';
import { loadCashierDb, saveCashierDb } from './db/cashierDb';
import { getDict, isRtlLang, pickText } from './i18n';
import { broadcastCustomerDisplay } from './services/customerDisplay';
import {
  flushCashierSyncQueue,
  pullRemoteCatalogSnapshot,
  signOutCashierAdmin,
  subscribeCashierAuth,
} from './services/firebaseCashier';
import { AdminLoginModal } from './components/AdminLoginModal';
import { CameraScannerModal } from './components/CameraScannerModal';
import { CustomerDisplayView } from './components/CustomerDisplayView';
import { GlassToaster, type ToastMessage } from './components/GlassToaster';
import { PaymentModal } from './components/PaymentModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { QuickAddProductModal } from './components/QuickAddProductModal';
import { ReceiptModal } from './components/ReceiptModal';
import { ReturnsModal } from './components/ReturnsModal';
import { ShiftDrawerModal } from './components/ShiftDrawerModal';
import { SupervisorPinModal } from './components/SupervisorPinModal';
import type {
  AuditLog,
  CartItem,
  CashierDatabaseSnapshot,
  CashierLang,
  CashierShift,
  CashierTheme,
  Customer,
  ExpenseRecord,
  HeldCart,
  PaymentEntry,
  PermissionMatrix,
  Product,
  Promotion,
  PurchaseOrder,
  ReturnRecord,
  SaleInvoice,
  StaffMember,
  StaffRole,
  StockMovement,
  StocktakeSession,
  StoreSettings,
  Supplier,
  SyncQueueItem,
} from './types';

const LazyAdminPortal = React.lazy(() =>
  import('./components/admin/AdminPortal').then((m) => ({ default: m.AdminPortal }))
);

const LANG_KEY = 'ayoubi_cashier_lang_v1';
const THEME_KEY = 'ayoubi_cashier_theme_v1';

export const CashierApp: React.FC = () => {
  const isCustomerDisplay = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('display') === 'customer';
  }, []);

  if (isCustomerDisplay) {
    return <CustomerDisplayView />;
  }

  return <MainCashierWorkspace />;
};

const MainCashierWorkspace: React.FC = () => {
  const [lang, setLang] = useState<CashierLang>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'ar' || saved === 'en' ? saved : 'ku';
    } catch {
      return 'ku';
    }
  });
  const [theme, setTheme] = useState<CashierTheme>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' || saved === 'contrast' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const t = useMemo(() => getDict(lang), [lang]);
  const [dbState, setDbState] = useState<CashierDatabaseSnapshot | null>(null);
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [showAdminPortal, setShowAdminPortal] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [syncing, setSyncing] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [scanFlash, setScanFlash] = useState<'none' | 'ok' | 'err'>('none');
  const [isLocked, setIsLocked] = useState(false);

  // Cart & POS state
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerId, setCustomerId] = useState('');
  const [billDiscountType, setBillDiscountType] = useState<'percent' | 'fixed'>('percent');
  const [billDiscountValue, setBillDiscountValue] = useState(0);
  const [taxEnabled, setTaxEnabled] = useState(false);
  const [orderNote, setOrderNote] = useState('');
  const [lastChangeIqd, setLastChangeIqd] = useState(0);

  // Modals
  const [showCamera, setShowCamera] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showReceipt, setShowReceipt] = useState<SaleInvoice | null>(null);
  const [showShift, setShowShift] = useState(false);
  const [showReturns, setShowReturns] = useState(false);
  const [showHeld, setShowHeld] = useState(false);
  const [unknownBarcode, setUnknownBarcode] = useState<string | null>(null);
  const [pinRequest, setPinRequest] = useState<{ reason: string; onPass: () => void } | null>(null);

  const searchRef = useRef<HTMLInputElement | null>(null);
  const discountRef = useRef<HTMLInputElement | null>(null);
  const customerRef = useRef<HTMLSelectElement | null>(null);
  const yearClicksRef = useRef<number[]>([]);
  const lastActivityRef = useRef<number>(Date.now());

  const notify = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 3000);
  }, []);

  // Load IndexedDB snapshot
  useEffect(() => {
    void loadCashierDb().then((snap) => {
      setDbState(snap);
      setTaxEnabled(Boolean(snap.settings.taxEnabledByDefault));
    });
  }, []);

  // Persist preference changes + document dir/lang
  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtlLang(lang) ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Network listeners
  useEffect(() => {
    const onUp = () => setOnline(true);
    const onDown = () => setOnline(false);
    window.addEventListener('online', onUp);
    window.addEventListener('offline', onDown);
    return () => {
      window.removeEventListener('online', onUp);
      window.removeEventListener('offline', onDown);
    };
  }, []);

  // Real Firebase Auth subscription (strictly gated to tafteshok@gmail.com)
  useEffect(() => {
    return subscribeCashierAuth((user) => {
      if (user && isAuthorizedAdminEmail(user.email)) {
        setAdminUser(user);
      } else {
        setAdminUser(null);
        setShowAdminPortal(false);
      }
    });
  }, []);

  // Idle auto-lock
  useEffect(() => {
    const bump = () => { lastActivityRef.current = Date.now(); };
    window.addEventListener('pointerdown', bump);
    window.addEventListener('keydown', bump);
    const id = window.setInterval(() => {
      if (!dbState || isLocked) return;
      const limitMs = Math.max(1, dbState.settings.idleLockMinutes || 15) * 60_000;
      if (Date.now() - lastActivityRef.current > limitMs) {
        setIsLocked(true);
      }
    }, 15_000);
    return () => {
      window.removeEventListener('pointerdown', bump);
      window.removeEventListener('keydown', bump);
      window.clearInterval(id);
    };
  }, [dbState, isLocked]);

  // Helper to commit DB mutations + queue remote sync
  const updateDb = useCallback(
    (
      updater: (prev: CashierDatabaseSnapshot) => CashierDatabaseSnapshot,
      syncItems: Array<{ path: string; payload: unknown; method?: 'set' | 'remove' }> = []
    ) => {
      setDbState((prev) => {
        if (!prev) return prev;
        let next = updater(prev);
        if (syncItems.length > 0) {
          const added: SyncQueueItem[] = syncItems.map((si) => ({
            id: `sq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            path: si.path,
            payload: si.payload,
            method: si.method || 'set',
            createdAt: Date.now(),
            attempts: 0,
          }));
          next = { ...next, syncQueue: [...next.syncQueue, ...added].slice(-500) };
        }
        void saveCashierDb(next);
        return next;
      });
    },
    []
  );

  const appendAudit = useCallback(
    (action: string, target?: string, oldValue?: string, newValue?: string) => {
      const log: AuditLog = {
        id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        action,
        actorEmail: adminUser?.email || 'pos-terminal',
        actorRole: adminUser ? 'super_admin' : 'cashier',
        target,
        oldValue,
        newValue,
        deviceInfo: getDeviceInfoString(),
        createdAt: Date.now(),
        synced: false,
      };
      updateDb(
        (prev) => ({ ...prev, auditLogs: [log, ...prev.auditLogs].slice(0, 500) }),
        adminUser ? [{ path: `auditLogs/${log.id}`, payload: log }] : []
      );
    },
    [adminUser, updateDb]
  );

  const handleSyncNow = useCallback(async () => {
    if (!dbState || !online || !adminUser || syncing) return;
    setSyncing(true);
    try {
      const res = await flushCashierSyncQueue(dbState.syncQueue);
      const remote = await pullRemoteCatalogSnapshot();
      updateDb((prev) => ({
        ...prev,
        syncQueue: res.remaining,
        products: remote?.products?.length ? remote.products : prev.products,
        settings: remote?.settings || prev.settings,
      }));
      if (res.syncedCount > 0) notify(`${t.synced}: ${res.syncedCount}`, 'ok');
    } finally {
      setSyncing(false);
    }
  }, [dbState, online, adminUser, syncing, updateDb, notify, t.synced]);

  // Auto-flush sync queue when online & authenticated
  useEffect(() => {
    if (online && adminUser && dbState && dbState.syncQueue.length > 0 && !syncing) {
      void handleSyncNow();
    }
  }, [online, adminUser, dbState?.syncQueue.length]);

  const activeShift = useMemo(
    () => dbState?.shifts.find((s) => s.status === 'open'),
    [dbState?.shifts]
  );

  const selectedCustomer = useMemo(
    () => dbState?.customers.find((c) => c.id === customerId),
    [dbState?.customers, customerId]
  );

  // Add product to cart
  const addProductToCart = useCallback(
    (product: Product, qtyToAdd = 1, multiplier = 1, barcodeUsed?: string, priceOverride?: number) => {
      const unitPrice = priceOverride ?? product.sellingPriceIqd;
      const lineUnitPrice = multiplier > 1 ? unitPrice * multiplier : unitPrice;
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (it) =>
            it.productId === product.id &&
            it.multiplier === multiplier &&
            it.unitPriceIqd === lineUnitPrice &&
            !it.variantId
        );
        if (existingIdx >= 0) {
          const copy = [...prev];
          copy[existingIdx] = {
            ...copy[existingIdx],
            qty: Number((copy[existingIdx].qty + qtyToAdd).toFixed(3)),
          };
          return copy;
        }
        return [
          ...prev,
          {
            lineId: `ln_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            productId: product.id,
            sku: product.sku,
            barcodeUsed,
            name: product.name,
            unit: product.unit,
            qty: qtyToAdd,
            multiplier,
            unitPriceIqd: lineUnitPrice,
            originalPriceIqd: lineUnitPrice,
            costPriceIqd: product.costPriceIqd * multiplier,
            discountType: 'percent',
            discountValue: 0,
            taxRate: product.taxRate || dbState?.settings.defaultTaxRate || 0,
          },
        ];
      });
    },
    [dbState?.settings.defaultTaxRate]
  );

  // Handle scan from USB wedge, camera, or Enter inside search bar
  const handleBarcodeScanned = useCallback(
    (rawCode: string) => {
      if (!dbState) return;
      const res = resolveBarcode(rawCode, dbState.products, dbState.settings);
      if ((res.kind === 'product' || res.kind === 'scale_product') && res.product) {
        addProductToCart(res.product, res.qtyOverride ?? 1, res.multiplier, res.rawCode, res.priceOverrideIqd);
        playScanBeep('success');
        setScanFlash('ok');
        window.setTimeout(() => setScanFlash('none'), 240);
        notify(`${t.addedToCart}: ${pickText(res.product.name, lang)}`, 'ok');
      } else {
        playScanBeep('error');
        setScanFlash('err');
        window.setTimeout(() => setScanFlash('none'), 340);
        notify(`${t.productNotFound}: ${rawCode}`, 'err');
        if (adminUser) {
          setUnknownBarcode(rawCode);
        }
      }
    },
    [dbState, addProductToCart, notify, t, lang, adminUser]
  );

  // Always-active global USB HID scanner
  useEffect(() => {
    if (showAdminPortal || isLocked) return;
    return attachUsbBarcodeWedge((code) => {
      handleBarcodeScanned(code);
    });
  }, [handleBarcodeScanned, showAdminPortal, isLocked]);

  // Cart totals calculation
  const totals = useMemo(() => {
    const rate = dbState?.settings.exchangeRate || 1680;
    const rule = dbState?.settings.roundingRule || 'none';
    let subtotalIqd = 0;
    let itemDiscountsIqd = 0;
    let totalCostIqd = 0;

    for (const it of cart) {
      const gross = it.unitPriceIqd * it.qty;
      const disc = it.discountType === 'percent' ? (gross * it.discountValue) / 100 : it.discountValue;
      subtotalIqd += gross;
      itemDiscountsIqd += Math.min(gross, disc);
      totalCostIqd += it.costPriceIqd * it.qty;
    }

    const afterItemDisc = Math.max(0, subtotalIqd - itemDiscountsIqd);
    const billDiscountIqd =
      billDiscountType === 'percent'
        ? Math.min(afterItemDisc, (afterItemDisc * billDiscountValue) / 100)
        : Math.min(afterItemDisc, billDiscountValue);
    const taxableBase = Math.max(0, afterItemDisc - billDiscountIqd);
    const taxRate = dbState?.settings.defaultTaxRate || 0;
    const taxIqd = taxEnabled ? Math.round((taxableBase * taxRate) / 100) : 0;
    const unrounded = Math.round(taxableBase + taxIqd);
    const grandTotalIqd = roundIqd(unrounded, rule);
    const roundingAdjustmentIqd = grandTotalIqd - unrounded;
    const grandTotalUsd = iqdToUsd(grandTotalIqd, rate);
    const profitIqd = Math.round(grandTotalIqd - taxIqd - totalCostIqd);

    return {
      subtotalIqd: Math.round(subtotalIqd),
      itemDiscountsIqd: Math.round(itemDiscountsIqd),
      billDiscountIqd: Math.round(billDiscountIqd),
      taxIqd,
      roundingAdjustmentIqd,
      grandTotalIqd,
      grandTotalUsd,
      profitIqd,
    };
  }, [cart, billDiscountType, billDiscountValue, taxEnabled, dbState?.settings]);

  // Sync Customer-Facing Display
  useEffect(() => {
    if (!dbState) return;
    broadcastCustomerDisplay({
      storeName: pickText(dbState.settings.storeName, lang, t.appName),
      lang,
      theme,
      items: cart,
      subtotalIqd: totals.subtotalIqd,
      discountIqd: totals.itemDiscountsIqd + totals.billDiscountIqd,
      taxIqd: totals.taxIqd,
      grandTotalIqd: totals.grandTotalIqd,
      grandTotalUsd: totals.grandTotalUsd,
      exchangeRate: dbState.settings.exchangeRate,
      customerName: selectedCustomer?.name,
      lastChangeIqd,
      updatedAt: Date.now(),
    });
  }, [cart, totals, lang, theme, dbState, selectedCustomer, lastChangeIqd, t.appName]);

  const resetCart = useCallback(() => {
    setCart([]);
    setCustomerId('');
    setBillDiscountValue(0);
    setOrderNote('');
  }, []);

  const holdCurrentCart = useCallback(() => {
    if (!cart.length || !dbState) return;
    const held: HeldCart = {
      id: `hld_${Date.now()}`,
      label: selectedCustomer?.name || `#${dbState.heldCarts.length + 1}`,
      customerId: customerId || undefined,
      items: cart,
      billDiscountType,
      billDiscountValue,
      taxEnabled,
      orderNote,
      createdAt: Date.now(),
    };
    updateDb((prev) => ({ ...prev, heldCarts: [held, ...prev.heldCarts] }));
    resetCart();
    notify(t.billHeld, 'info');
  }, [cart, dbState, selectedCustomer, customerId, billDiscountType, billDiscountValue, taxEnabled, orderNote, updateDb, resetCart, notify, t.billHeld]);

  // POS keyboard shortcuts
  useEffect(() => {
    if (showAdminPortal || isLocked) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowCamera(false);
        setShowPayment(false);
        setShowReceipt(null);
        setShowShift(false);
        setShowReturns(false);
        setShowHeld(false);
        setShowAdminLogin(false);
        setUnknownBarcode(null);
        setPinRequest(null);
      } else if (e.key === 'F2') {
        e.preventDefault();
        resetCart();
        searchRef.current?.focus();
      } else if (e.key === 'F4') {
        e.preventDefault();
        discountRef.current?.focus();
      } else if (e.key === 'F6') {
        e.preventDefault();
        customerRef.current?.focus();
      } else if (e.key === 'F8') {
        e.preventDefault();
        holdCurrentCart();
      } else if (e.key === 'F9') {
        e.preventDefault();
        setShowHeld(true);
      } else if (e.key === 'F12') {
        e.preventDefault();
        if (cart.length > 0) setShowPayment(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showAdminPortal, isLocked, cart.length, resetCart, holdCurrentCart]);

  // Secret triple-click handler on footer "2027" within 1,500ms
  const handleYearClick = () => {
    const now = Date.now();
    const recent = yearClicksRef.current.filter((ts) => now - ts < 1500);
    recent.push(now);
    yearClicksRef.current = recent;
    if (recent.length >= 3) {
      yearClicksRef.current = [];
      if (adminUser && isAuthorizedAdminEmail(adminUser.email)) {
        setShowAdminPortal(true);
      } else {
        setShowAdminLogin(true);
      }
    }
  };

  // Filtered products (fast slice handles 50,000+ SKUs with zero lag)
  const visibleProducts = useMemo(() => {
    if (!dbState) return [];
    const q = search.trim().toLowerCase();
    const out: Product[] = [];
    for (const p of dbState.products) {
      if (selectedCat === 'fav' && !p.favorite) continue;
      if (selectedCat !== 'all' && selectedCat !== 'fav' && p.categoryId !== selectedCat) continue;
      if (q) {
        const hit =
          p.sku.toLowerCase().includes(q) ||
          p.name.ku.toLowerCase().includes(q) ||
          p.name.ar.toLowerCase().includes(q) ||
          p.name.en.toLowerCase().includes(q) ||
          p.barcodes.some((b) => b.code.toLowerCase().includes(q));
        if (!hit) continue;
      }
      out.push(p);
      if (out.length >= 120) break;
    }
    return out;
  }, [dbState, search, selectedCat]);

  const requireSupervisor = (reason: string, onPass: () => void) => {
    if (adminUser) {
      onPass();
      return;
    }
    setPinRequest({ reason, onPass });
  };

  const handleCompleteSale = (
    payments: PaymentEntry[],
    tenderedIqd: number,
    changeIqd: number,
    changeUsd: number,
    creditAmountIqd: number
  ) => {
    if (!dbState) return;
    const invoice: SaleInvoice = {
      id: `inv_${Date.now()}`,
      invoiceNo: `INV-${Date.now().toString().slice(-7)}`,
      branchId: dbState.settings.defaultWarehouseId,
      shiftId: activeShift?.id,
      cashierUid: adminUser?.uid || 'pos',
      cashierName: adminUser?.email || 'POS Cashier',
      customerId: selectedCustomer?.id,
      customerName: selectedCustomer?.name,
      items: cart,
      subtotalIqd: totals.subtotalIqd,
      itemDiscountsIqd: totals.itemDiscountsIqd,
      billDiscountType,
      billDiscountValue,
      billDiscountIqd: totals.billDiscountIqd,
      taxEnabled,
      taxIqd: totals.taxIqd,
      roundingAdjustmentIqd: totals.roundingAdjustmentIqd,
      grandTotalIqd: totals.grandTotalIqd,
      grandTotalUsd: totals.grandTotalUsd,
      exchangeRate: dbState.settings.exchangeRate,
      payments,
      tenderedIqd,
      changeIqd,
      changeUsd,
      creditAmountIqd,
      profitIqd: totals.profitIqd,
      orderNote: orderNote || undefined,
      status: 'completed',
      createdAt: Date.now(),
      synced: false,
    };

    const cashIqdIn = payments.filter((p) => p.method === 'cash_iqd').reduce((s, p) => s + p.amount, 0) - changeIqd;
    const cashUsdIn = payments.filter((p) => p.method === 'cash_usd').reduce((s, p) => s + p.amount, 0);

    updateDb(
      (prev) => {
        // Deduct stock
        const whId = prev.settings.defaultWarehouseId;
        const products = prev.products.map((p) => {
          const sold = cart.filter((c) => c.productId === p.id).reduce((s, c) => s + c.qty * c.multiplier, 0);
          if (sold <= 0) return p;
          const nextWh = Math.max(0, (p.warehouseStock?.[whId] ?? p.stock) - sold);
          return {
            ...p,
            stock: Math.max(0, Number((p.stock - sold).toFixed(3))),
            warehouseStock: { ...p.warehouseStock, [whId]: Number(nextWh.toFixed(3)) },
            updatedAt: Date.now(),
          };
        });

        // Update customer Qarz balance & loyalty points
        const customers = prev.customers.map((c) => {
          if (c.id !== invoice.customerId) return c;
          const earnedPts = Math.floor(invoice.grandTotalIqd / 1000) * (prev.settings.loyaltyPointsPer1000Iqd || 1);
          const nextLedger = creditAmountIqd > 0
            ? [{
                id: `led_${Date.now()}`,
                type: 'sale_credit' as const,
                amountIqd: creditAmountIqd,
                currency: 'IQD' as const,
                originalAmount: creditAmountIqd,
                invoiceNo: invoice.invoiceNo,
                createdAt: Date.now(),
              }, ...c.ledger]
            : c.ledger;
          return {
            ...c,
            balanceIqd: c.balanceIqd + creditAmountIqd,
            loyaltyPoints: c.loyaltyPoints + earnedPts,
            totalSpendIqd: c.totalSpendIqd + invoice.grandTotalIqd,
            ledger: nextLedger,
          };
        });

        // Update active shift
        const shifts = prev.shifts.map((sh) => {
          if (sh.id !== activeShift?.id) return sh;
          return {
            ...sh,
            expectedCashIqd: sh.expectedCashIqd + cashIqdIn,
            expectedCashUsd: Number((sh.expectedCashUsd + cashUsdIn).toFixed(2)),
            totalSalesIqd: sh.totalSalesIqd + invoice.grandTotalIqd,
            transactionCount: sh.transactionCount + 1,
          };
        });

        return {
          ...prev,
          products,
          customers,
          shifts,
          invoices: [invoice, ...prev.invoices],
        };
      },
      [{ path: `invoices/${invoice.id}`, payload: invoice }]
    );

    playScanBeep('checkout');
    setLastChangeIqd(changeIqd);
    setShowPayment(false);
    setShowReceipt(invoice);
    resetCart();
    notify(`${t.saleCompleted}: ${invoice.invoiceNo}`, 'ok');
  };

  if (!dbState) {
    return (
      <div className="cx-app-shell" data-cashier-theme={theme} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div className="cx-glass cx-panel" style={{ textAlign: 'center' }}>
          <div className="cx-brand" style={{ justifyContent: 'center', marginBottom: 8 }}>
            <span className="cx-brand-mark">A</span>
            <span>{t.appName}</span>
          </div>
          <div className="cx-meta">Loading...</div>
        </div>
      </div>
    );
  }

  // Idle lock overlay
  if (isLocked) {
    return (
      <div className="cx-app-shell" data-cashier-theme={theme} dir={isRtlLang(lang) ? 'rtl' : 'ltr'} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div className="cx-glass-strong cx-modal" style={{ maxWidth: 380, textAlign: 'center' }}>
          <Lock size={34} className="cx-text-accent" style={{ margin: '0 auto' }} />
          <h2 style={{ margin: 0 }}>{t.screenLocked}</h2>
          <button type="button" className="cx-btn cx-btn-primary" onClick={() => { lastActivityRef.current = Date.now(); setIsLocked(false); }}>
            {t.unlock}
          </button>
        </div>
      </div>
    );
  }

  // Render Admin ERP Portal (only reachable via secret triple-click + real Firebase Auth)
  if (showAdminPortal && adminUser && isAuthorizedAdminEmail(adminUser.email)) {
    return (
      <div className="cx-app-shell" data-cashier-theme={theme} dir={isRtlLang(lang) ? 'rtl' : 'ltr'}>
        <Suspense fallback={<div className="cx-glass cx-panel" style={{ margin: 24 }}>Loading...</div>}>
          <LazyAdminPortal
            t={t}
            lang={lang}
            adminEmail={adminUser.email || ''}
            dbState={dbState}
            onBackToPos={() => setShowAdminPortal(false)}
            onSignOut={() => {
              void signOutCashierAdmin();
              setShowAdminPortal(false);
            }}
            onNotify={notify}
            onAudit={appendAudit}
            onUpsertProduct={(prod) => {
              updateDb(
                (prev) => {
                  const exists = prev.products.some((p) => p.id === prod.id);
                  return {
                    ...prev,
                    products: exists ? prev.products.map((p) => (p.id === prod.id ? prod : p)) : [prod, ...prev.products],
                  };
                },
                [{ path: `products/${prod.id}`, payload: prod }]
              );
              appendAudit('upsert_product', prod.sku);
            }}
            onBulkImportProducts={(imported) => {
              updateDb(
                (prev) => ({ ...prev, products: [...imported, ...prev.products] }),
                imported.map((p) => ({ path: `products/${p.id}`, payload: p }))
              );
              appendAudit('csv_import_products', `${imported.length}`);
            }}
            onDeleteProduct={(id) => {
              updateDb(
                (prev) => ({ ...prev, products: prev.products.filter((p) => p.id !== id) }),
                [{ path: `products/${id}`, payload: null, method: 'remove' }]
              );
              appendAudit('delete_product', id);
            }}
            onAddMovement={(mv) => {
              const record: StockMovement = { ...mv, id: `mv_${Date.now()}`, createdAt: Date.now(), synced: false };
              updateDb((prev) => {
                const products = prev.products.map((p) => {
                  if (p.id !== mv.productId) return p;
                  const ws = { ...p.warehouseStock };
                  ws[mv.warehouseId] = mv.afterQty;
                  if (mv.type === 'transfer' && mv.toWarehouseId) {
                    ws[mv.toWarehouseId] = (ws[mv.toWarehouseId] ?? 0) + Math.abs(mv.qtyDelta);
                  }
                  const total = Object.values(ws).reduce((s, n) => s + (Number(n) || 0), 0);
                  return { ...p, warehouseStock: ws, stock: total, updatedAt: Date.now() };
                });
                return { ...prev, products, movements: [record, ...prev.movements] };
              });
              appendAudit(`stock_${mv.type}`, mv.productName, String(mv.beforeQty), String(mv.afterQty));
            }}
            onApproveStocktake={(session: StocktakeSession) => {
              updateDb((prev) => {
                const products = prev.products.map((p) => {
                  const counted = session.counts[p.id];
                  if (counted === undefined) return p;
                  const ws = { ...p.warehouseStock, [session.warehouseId]: counted };
                  const total = Object.values(ws).reduce((s, n) => s + (Number(n) || 0), 0);
                  return { ...p, warehouseStock: ws, stock: total, updatedAt: Date.now() };
                });
                return { ...prev, products, stocktakes: [session, ...prev.stocktakes] };
              });
              appendAudit('approve_stocktake', session.warehouseId);
            }}
            onUpsertSupplier={(sup: Supplier) => {
              updateDb((prev) => {
                const exists = prev.suppliers.some((s) => s.id === sup.id);
                return { ...prev, suppliers: exists ? prev.suppliers.map((s) => (s.id === sup.id ? sup : s)) : [sup, ...prev.suppliers] };
              });
            }}
            onCreatePurchaseOrder={(po: PurchaseOrder) => {
              updateDb((prev) => ({
                ...prev,
                purchaseOrders: [po, ...prev.purchaseOrders],
                suppliers: prev.suppliers.map((s) => (s.id === po.supplierId ? { ...s, payableIqd: s.payableIqd + po.totalIqd } : s)),
              }));
              appendAudit('create_po', po.poNo);
            }}
            onReceivePurchaseOrder={(poId) => {
              updateDb((prev) => {
                const po = prev.purchaseOrders.find((x) => x.id === poId);
                if (!po || po.status === 'received') return prev;
                const products = prev.products.map((p) => {
                  const line = po.items.find((it) => it.productId === p.id);
                  if (!line) return p;
                  const nextQty = p.stock + line.qty;
                  const weightedCost = nextQty > 0 ? Math.round(((p.stock * p.costPriceIqd) + (line.qty * line.unitCostIqd)) / nextQty) : line.unitCostIqd;
                  return {
                    ...p,
                    stock: nextQty,
                    costPriceIqd: weightedCost,
                    costPriceUsd: iqdToUsd(weightedCost, prev.settings.exchangeRate),
                    warehouseStock: { ...p.warehouseStock, [po.warehouseId]: (p.warehouseStock?.[po.warehouseId] ?? 0) + line.qty },
                    updatedAt: Date.now(),
                  };
                });
                return {
                  ...prev,
                  products,
                  purchaseOrders: prev.purchaseOrders.map((x) => (x.id === poId ? { ...x, status: 'received', receivedAt: Date.now() } : x)),
                };
              });
              appendAudit('receive_po', poId);
            }}
            onRecordSupplierPayment={(supId, amt) => {
              updateDb((prev) => ({
                ...prev,
                suppliers: prev.suppliers.map((s) => (s.id === supId ? { ...s, payableIqd: Math.max(0, s.payableIqd - amt) } : s)),
              }));
              appendAudit('supplier_payment', supId, undefined, String(amt));
            }}
            onUpsertCustomer={(cus: Customer) => {
              updateDb((prev) => {
                const exists = prev.customers.some((c) => c.id === cus.id);
                return { ...prev, customers: exists ? prev.customers.map((c) => (c.id === cus.id ? cus : c)) : [cus, ...prev.customers] };
              });
            }}
            onRecordCustomerRepayment={(cusId, amt, note) => {
              updateDb((prev) => ({
                ...prev,
                customers: prev.customers.map((c) => {
                  if (c.id !== cusId) return c;
                  return {
                    ...c,
                    balanceIqd: Math.max(0, c.balanceIqd - amt),
                    ledger: [{
                      id: `led_${Date.now()}`,
                      type: 'repayment',
                      amountIqd: -amt,
                      currency: 'IQD',
                      originalAmount: amt,
                      note,
                      createdAt: Date.now(),
                    }, ...c.ledger],
                  };
                }),
              }));
              appendAudit('qarz_repayment', cusId, undefined, String(amt));
            }}
            onUpsertPromotion={(promo: Promotion) => {
              updateDb((prev) => ({ ...prev, promotions: [promo, ...prev.promotions.filter((p) => p.id !== promo.id)] }));
            }}
            onDeletePromotion={(id) => {
              updateDb((prev) => ({ ...prev, promotions: prev.promotions.filter((p) => p.id !== id) }));
            }}
            onAddExpense={(ex: Omit<ExpenseRecord, 'id' | 'createdAt' | 'synced'>) => {
              const rec: ExpenseRecord = { ...ex, id: `exp_${Date.now()}`, createdAt: Date.now(), synced: false };
              updateDb((prev) => ({ ...prev, expenses: [rec, ...prev.expenses] }), [{ path: `expenses/${rec.id}`, payload: rec }]);
              appendAudit('add_expense', rec.title, undefined, String(rec.amountIqd));
            }}
            onDeleteExpense={(id) => {
              updateDb((prev) => ({ ...prev, expenses: prev.expenses.filter((e) => e.id !== id) }));
            }}
            onUpsertStaff={(member: StaffMember) => {
              updateDb((prev) => {
                const exists = prev.staff.some((m) => m.id === member.id);
                return { ...prev, staff: exists ? prev.staff.map((m) => (m.id === member.id ? member : m)) : [...prev.staff, member] };
              });
              appendAudit('upsert_staff', member.email, undefined, member.role);
            }}
            onUpdateRolePermissions={(role: StaffRole, matrix: PermissionMatrix) => {
              updateDb((prev) => ({ ...prev, rolePermissions: { ...prev.rolePermissions, [role]: matrix } }));
              appendAudit('update_permissions', role);
            }}
            onUpdateSettings={(next: Partial<StoreSettings>, rateMeta) => {
              updateDb(
                (prev) => {
                  const updatedSettings: StoreSettings = { ...prev.settings, ...next, updatedAt: Date.now() };
                  let products = prev.products;
                  let rateLogs = prev.rateLogs;
                  if (rateMeta) {
                    rateLogs = [{
                      id: `rt_${Date.now()}`,
                      oldRate: rateMeta.oldRate,
                      newRate: rateMeta.newRate,
                      recalculatedPrices: rateMeta.recalculated,
                      userEmail: adminUser.email || 'admin',
                      createdAt: Date.now(),
                    }, ...prev.rateLogs];
                    if (rateMeta.recalculated) {
                      products = prev.products.map((p) => {
                        if (!p.priceLinkedToUsd) return p;
                        return { ...p, sellingPriceIqd: usdToIqd(p.sellingPriceUsd, rateMeta.newRate), updatedAt: Date.now() };
                      });
                    }
                  }
                  return { ...prev, settings: updatedSettings, products, rateLogs };
                },
                [{ path: 'settings', payload: { ...dbState.settings, ...next, updatedAt: Date.now() } }]
              );
              if (rateMeta) {
                appendAudit('update_exchange_rate', 'settings', String(rateMeta.oldRate), String(rateMeta.newRate));
              }
            }}
            onClearDemoData={() => {
              updateDb((prev) => ({
                ...prev,
                products: prev.products.filter((p) => !p.isDemo),
                invoices: prev.invoices.filter((i) => !i.isDemo),
                customers: prev.customers.filter((c) => !c.isDemo),
                suppliers: prev.suppliers.filter((s) => !s.isDemo),
                expenses: prev.expenses.filter((e) => !e.isDemo),
                demoSeeded: false,
              }));
              appendAudit('clear_demo_data', 'database');
            }}
          />
        </Suspense>
        <GlassToaster items={toasts} />
      </div>
    );
  }

  return (
    <div
      className={`cx-app-shell ${scanFlash === 'ok' ? 'scan-flash-ok' : scanFlash === 'err' ? 'scan-flash-err' : ''}`}
      data-cashier-theme={theme}
      dir={isRtlLang(lang) ? 'rtl' : 'ltr'}
    >
      {/* Clean One-Row Topbar — ZERO visible Admin Login or Admin Panel links */}
      <header className="cx-glass cx-topbar cx-no-print">
        <div className="cx-brand">
          <span className="cx-brand-mark">A</span>
          <span>{pickText(dbState.settings.storeName, lang, t.appName)}</span>
        </div>

        <div className="cx-topbar-center">
          <span className="cx-meta cx-mono">{formatExchangePair(dbState.settings.exchangeRate)}</span>
          <span className="cx-sep">|</span>
          <span className={`cx-row cx-meta ${online ? 'cx-text-emerald' : 'cx-text-danger'}`}>
            {online ? <Wifi size={14} /> : <WifiOff size={14} />}
            <span>{online ? t.online : t.offline}</span>
          </span>
          {dbState.syncQueue.length > 0 && (
            <button type="button" className="cx-btn cx-btn-sm" onClick={() => void handleSyncNow()} disabled={!online || !adminUser || syncing}>
              <RefreshCw size={13} /> {dbState.syncQueue.length}
            </button>
          )}
        </div>

        <div className="cx-topbar-actions">
          <button type="button" className="cx-btn cx-btn-sm" onClick={() => setShowShift(true)}>
            <Clock size={14} />
            <span>{activeShift ? activeShift.shiftNo : t.openShift}</span>
          </button>
          <button type="button" className="cx-btn cx-btn-sm" onClick={() => setShowReturns(true)}>
            <RotateCcw size={14} />
            <span>{t.returns}</span>
          </button>
          <a
            href="/cashier/?display=customer"
            target="_blank"
            rel="noopener noreferrer"
            className="cx-btn cx-btn-icon cx-btn-sm"
            title={t.customerDisplay}
          >
            <Monitor size={15} />
          </a>

          <div className="cx-seg" role="group" aria-label="Language">
            {(['ku', 'ar', 'en'] as CashierLang[]).map((l) => (
              <button key={l} type="button" className={lang === l ? 'active' : ''} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="cx-btn cx-btn-icon cx-btn-sm"
            title={theme === 'dark' ? t.themeLight : theme === 'light' ? t.themeContrast : t.themeDark}
            onClick={() => setTheme((cur) => (cur === 'dark' ? 'light' : cur === 'light' ? 'contrast' : 'dark'))}
          >
            {theme === 'dark' ? <Sun size={15} /> : theme === 'light' ? <Contrast size={15} /> : <Moon size={15} />}
          </button>

          <PWAInstallButton t={t} />
        </div>
      </header>

      {/* Main POS Workspace */}
      <main className="cx-pos-layout">
        {/* Catalog Pane */}
        <section className="cx-glass cx-catalog-pane">
          <form
            className="cx-search-bar"
            onSubmit={(e) => {
              e.preventDefault();
              if (!search.trim()) return;
              const code = search.trim();
              const res = resolveBarcode(code, dbState.products, dbState.settings);
              if (res.kind !== 'not_found') {
                handleBarcodeScanned(code);
                setSearch('');
              } else if (visibleProducts.length === 1) {
                addProductToCart(visibleProducts[0]);
                playScanBeep('success');
                setSearch('');
              } else if (/^\d{6,}$/.test(code)) {
                handleBarcodeScanned(code);
                setSearch('');
              }
            }}
          >
            <div className="cx-search-input-wrap">
              <Search size={17} />
              <input
                ref={searchRef}
                className="cx-input"
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>
            <button type="button" className="cx-btn cx-btn-primary" style={{ minHeight: 44 }} onClick={() => setShowCamera(true)}>
              <Camera size={17} />
              <span>{t.cameraScan}</span>
            </button>
            <button type="button" className="cx-btn" style={{ minHeight: 44 }} title={t.usbReady} onClick={() => searchRef.current?.focus()}>
              <ScanLine size={17} className="cx-text-emerald" />
            </button>
          </form>

          <div className="cx-cat-strip">
            <button type="button" className={`cx-cat-tab ${selectedCat === 'all' ? 'active' : ''}`} onClick={() => setSelectedCat('all')}>
              {t.allCategories}
            </button>
            <button type="button" className={`cx-cat-tab ${selectedCat === 'fav' ? 'active' : ''}`} onClick={() => setSelectedCat('fav')}>
              <Star size={13} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: 4 }} />
              {t.favorites}
            </button>
            {dbState.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cx-cat-tab ${selectedCat === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCat(cat.id)}
              >
                {pickText(cat.name, lang)}
              </button>
            ))}
          </div>

          <div className="cx-product-grid">
            {visibleProducts.map((p) => {
              const title = pickText(p.name, lang);
              const low = p.stock <= p.minStock;
              return (
                <button
                  key={p.id}
                  type="button"
                  className="cx-prod-tile"
                  onClick={() => {
                    addProductToCart(p);
                    playScanBeep('success');
                  }}
                >
                  <div className="cx-between" style={{ width: '100%' }}>
                    <span className="cx-prod-swatch" style={{ background: p.colorTag || '#2563eb' }}>
                      {title.slice(0, 2).toUpperCase()}
                    </span>
                    <span className={`cx-mono cx-meta ${low ? 'cx-text-danger' : ''}`}>
                      {p.stock} {t.units[p.unit]}
                    </span>
                  </div>
                  <div className="cx-prod-title">{title}</div>
                  <div className="cx-between" style={{ width: '100%' }}>
                    <span className="cx-prod-price">{formatIqd(p.sellingPriceIqd)}</span>
                    <span className="cx-meta cx-mono">{formatUsd(p.sellingPriceUsd)}</span>
                  </div>
                </button>
              );
            })}
            {visibleProducts.length === 0 && (
              <div className="cx-meta" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 36 }}>
                {t.noData}
              </div>
            )}
          </div>
        </section>

        {/* Cart Pane */}
        <aside className="cx-glass-strong cx-cart-pane">
          <div className="cx-cart-head">
            <div className="cx-row">
              <ShoppingCart size={18} className="cx-text-accent" />
              <strong>{t.cart} ({cart.length})</strong>
            </div>
            <div className="cx-row">
              <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" title={`${t.hold} (F8)`} onClick={holdCurrentCart} disabled={cart.length === 0}>
                <PauseCircle size={15} />
              </button>
              <button type="button" className="cx-btn cx-btn-sm" title={`${t.recall} (F9)`} onClick={() => setShowHeld(true)}>
                <PlayCircle size={14} /> {dbState.heldCarts.length}
              </button>
              <button type="button" className="cx-btn cx-btn-icon cx-btn-sm cx-btn-danger" title={`${t.clearCart} (F2)`} onClick={resetCart} disabled={cart.length === 0}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          <div className="cx-row">
            <UserIcon size={15} className="cx-meta" />
            <select ref={customerRef} className="cx-select" style={{ flex: 1, minHeight: 36 }} value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
              <option value="">{t.walkInCustomer}</option>
              {dbState.customers.map((c) => (
                <option key={c.id} value={c.id}>{c.name} ({formatIqd(c.balanceIqd)})</option>
              ))}
            </select>
          </div>

          <div className="cx-cart-items">
            {cart.map((it) => {
              const gross = it.unitPriceIqd * it.qty;
              const disc = it.discountType === 'percent' ? (gross * it.discountValue) / 100 : it.discountValue;
              const net = Math.max(0, gross - disc);
              return (
                <div key={it.lineId} className="cx-cart-row">
                  <div className="cx-cart-row-top">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{pickText(it.name, lang)}</div>
                      <div className="cx-meta cx-mono">
                        {formatIqd(it.unitPriceIqd)} × {it.qty} {it.multiplier > 1 ? `(×${it.multiplier})` : ''}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cx-btn cx-btn-icon cx-btn-sm"
                      style={{ minHeight: 26, minWidth: 26, border: 0 }}
                      onClick={() => {
                        const doRemove = () => setCart((prev) => prev.filter((x) => x.lineId !== it.lineId));
                        if (dbState.settings.supervisorPinHash && !adminUser) {
                          requireSupervisor(`Void: ${pickText(it.name, lang)}`, doRemove);
                        } else {
                          doRemove();
                        }
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <div className="cx-cart-row-controls">
                    <div className="cx-qty-box">
                      <button
                        type="button"
                        onClick={() =>
                          setCart((prev) =>
                            prev
                              .map((x) => (x.lineId === it.lineId ? { ...x, qty: Number((x.qty - (it.unit === 'kg' ? 0.25 : 1)).toFixed(3)) } : x))
                              .filter((x) => x.qty > 0)
                          )
                        }
                      >
                        <Minus size={13} />
                      </button>
                      <input
                        type="number"
                        step="0.001"
                        value={it.qty}
                        onChange={(e) => {
                          const v = Math.max(0.001, Number(e.target.value) || 0.001);
                          setCart((prev) => prev.map((x) => (x.lineId === it.lineId ? { ...x, qty: v } : x)));
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setCart((prev) =>
                            prev.map((x) => (x.lineId === it.lineId ? { ...x, qty: Number((x.qty + (it.unit === 'kg' ? 0.25 : 1)).toFixed(3)) } : x))
                          )
                        }
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <div className="cx-mono cx-text-emerald" style={{ fontWeight: 700 }}>{formatIqd(net)}</div>
                  </div>
                </div>
              );
            })}
            {cart.length === 0 && (
              <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--cx-muted)', padding: '32px 12px', fontSize: '0.86rem' }}>
                {t.emptyCart}
              </div>
            )}
          </div>

          <div className="cx-row">
            <input
              ref={discountRef}
              type="number"
              min="0"
              className="cx-input cx-mono"
              style={{ flex: 1, minHeight: 34 }}
              placeholder={t.billDiscount}
              value={billDiscountValue || ''}
              onChange={(e) => {
                const val = Math.max(0, Number(e.target.value) || 0);
                if (billDiscountType === 'percent' && val > 15 && dbState.settings.supervisorPinHash && !adminUser) {
                  requireSupervisor(`${t.billDiscount}: ${val}%`, () => setBillDiscountValue(Math.min(100, val)));
                  return;
                }
                setBillDiscountValue(billDiscountType === 'percent' ? Math.min(100, val) : val);
              }}
            />
            <div className="cx-seg">
              <button type="button" className={billDiscountType === 'percent' ? 'active' : ''} onClick={() => setBillDiscountType('percent')}>%</button>
              <button type="button" className={billDiscountType === 'fixed' ? 'active' : ''} onClick={() => setBillDiscountType('fixed')}>IQD</button>
            </div>
            <button type="button" className={`cx-btn cx-btn-sm ${taxEnabled ? 'cx-btn-primary' : ''}`} onClick={() => setTaxEnabled((v) => !v)}>
              {taxEnabled ? t.taxOn : t.taxOff}
            </button>
          </div>

          <input className="cx-input" style={{ minHeight: 34 }} placeholder={t.orderNotePlaceholder} value={orderNote} onChange={(e) => setOrderNote(e.target.value)} />

          <div className="cx-totals-block">
            <div className="cx-total-line">
              <span>{t.subtotal}</span>
              <span className="cx-mono">{formatIqd(totals.subtotalIqd)}</span>
            </div>
            {totals.billDiscountIqd + totals.itemDiscountsIqd > 0 && (
              <div className="cx-total-line">
                <span>{t.discount}</span>
                <span className="cx-mono cx-text-amber">-{formatIqd(totals.billDiscountIqd + totals.itemDiscountsIqd)}</span>
              </div>
            )}
            {totals.taxIqd > 0 && (
              <div className="cx-total-line">
                <span>{t.tax}</span>
                <span className="cx-mono">{formatIqd(totals.taxIqd)}</span>
              </div>
            )}
            <div className="cx-grand-line">
              <span style={{ fontWeight: 700 }}>{t.grandTotal}</span>
              <div style={{ textAlign: 'end' }}>
                <div className="cx-grand-iqd">{formatIqd(totals.grandTotalIqd)}</div>
                <div className="cx-grand-usd">{formatUsd(totals.grandTotalUsd)}</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="cx-btn cx-btn-emerald"
            style={{ width: '100%', minHeight: 50, fontSize: '1rem' }}
            disabled={cart.length === 0}
            onClick={() => setShowPayment(true)}
          >
            {t.checkout} (F12)
          </button>
        </aside>
      </main>

      {/* Subtle Footer with hidden 2027 triple-click Admin entry (NO visible Admin link) */}
      <footer className="cx-footer cx-no-print">
        <div className="cx-row">
          <span>{pickText(dbState.settings.storeName, lang, t.appName)}</span>
          <span className="cx-sep">·</span>
          <span className="cx-mono">F2 New · F4 Disc · F6 Cust · F8 Hold · F9 Recall · F12 Pay</span>
        </div>
        <span className="cx-year-trigger" onClick={handleYearClick} role="presentation">
          2027
        </span>
      </footer>

      {/* Modals */}
      {showCamera && <CameraScannerModal t={t} onScan={handleBarcodeScanned} onClose={() => setShowCamera(false)} />}

      {showPayment && (
        <PaymentModal
          t={t}
          grandTotalIqd={totals.grandTotalIqd}
          exchangeRate={dbState.settings.exchangeRate}
          selectedCustomer={selectedCustomer}
          onConfirm={handleCompleteSale}
          onClose={() => setShowPayment(false)}
        />
      )}

      {showReceipt && (
        <ReceiptModal
          t={t}
          lang={lang}
          invoice={showReceipt}
          settings={dbState.settings}
          onKickDrawer={() => {
            appendAudit('no_sale_kick', showReceipt.invoiceNo);
            notify(t.openDrawer, 'info');
          }}
          onClose={() => setShowReceipt(null)}
        />
      )}

      {showShift && (
        <ShiftDrawerModal
          t={t}
          lang={lang}
          activeShift={activeShift}
          onOpenShift={(floatIqd, floatUsd) => {
            const shift: CashierShift = {
              id: `sh_${Date.now()}`,
              shiftNo: `SH-${Date.now().toString().slice(-5)}`,
              branchId: dbState.settings.defaultWarehouseId,
              cashierUid: adminUser?.uid || 'pos',
              cashierName: adminUser?.email || 'POS Cashier',
              status: 'open',
              openingFloatIqd: floatIqd,
              openingFloatUsd: floatUsd,
              expectedCashIqd: floatIqd,
              expectedCashUsd: floatUsd,
              totalSalesIqd: 0,
              totalRefundsIqd: 0,
              transactionCount: 0,
              drawerEvents: [{
                id: `de_${Date.now()}`,
                type: 'open',
                amountIqd: floatIqd,
                amountUsd: floatUsd,
                reason: 'Shift opened',
                userId: adminUser?.uid || 'pos',
                userName: adminUser?.email || 'POS Cashier',
                createdAt: Date.now(),
              }],
              openedAt: Date.now(),
              synced: false,
            };
            updateDb((prev) => ({ ...prev, shifts: [shift, ...prev.shifts] }));
            notify(t.openShift, 'ok');
          }}
          onCashMove={(type, iqd, usd, reason) => {
            if (!activeShift) return;
            const sign = type === 'cash_in' ? 1 : -1;
            updateDb((prev) => ({
              ...prev,
              shifts: prev.shifts.map((s) =>
                s.id === activeShift.id
                  ? {
                      ...s,
                      expectedCashIqd: s.expectedCashIqd + sign * iqd,
                      expectedCashUsd: Number((s.expectedCashUsd + sign * usd).toFixed(2)),
                      drawerEvents: [{
                        id: `de_${Date.now()}`,
                        type,
                        amountIqd: iqd,
                        amountUsd: usd,
                        reason,
                        userId: adminUser?.uid || 'pos',
                        userName: adminUser?.email || 'POS Cashier',
                        createdAt: Date.now(),
                      }, ...s.drawerEvents],
                    }
                  : s
              ),
            }));
            appendAudit(type, activeShift.shiftNo, undefined, `${iqd} IQD / ${usd} USD`);
            notify(t.save, 'ok');
          }}
          onCloseShift={(countedIqd, countedUsd) => {
            if (!activeShift) return undefined;
            const closed: CashierShift = {
              ...activeShift,
              status: 'closed',
              countedCashIqd: countedIqd,
              countedCashUsd: countedUsd,
              varianceIqd: countedIqd - activeShift.expectedCashIqd,
              varianceUsd: Number((countedUsd - activeShift.expectedCashUsd).toFixed(2)),
              closedAt: Date.now(),
            };
            updateDb((prev) => ({ ...prev, shifts: prev.shifts.map((s) => (s.id === activeShift.id ? closed : s)) }));
            appendAudit('close_shift', closed.shiftNo, String(closed.expectedCashIqd), String(countedIqd));
            return closed;
          }}
          onClose={() => setShowShift(false)}
        />
      )}

      {showReturns && (
        <ReturnsModal
          t={t}
          lang={lang}
          invoices={dbState.invoices}
          onProcessReturn={(inv, lines, refundMethod, reason) => {
            const doProcess = () => {
              const totalRefundIqd = lines.reduce((s, l) => s + l.refundIqd, 0);
              const rec: ReturnRecord = {
                id: `ret_${Date.now()}`,
                returnNo: `RET-${Date.now().toString().slice(-5)}`,
                invoiceId: inv.id,
                invoiceNo: inv.invoiceNo,
                items: lines,
                totalRefundIqd,
                refundMethod,
                reason,
                authorizedBy: adminUser?.email || 'supervisor',
                createdAt: Date.now(),
                synced: false,
              };
              updateDb((prev) => {
                const products = prev.products.map((p) => {
                  const restock = lines.filter((l) => l.productId === p.id && l.disposition === 'restock').reduce((s, l) => s + l.qty, 0);
                  if (restock <= 0) return p;
                  const wh = prev.settings.defaultWarehouseId;
                  return {
                    ...p,
                    stock: p.stock + restock,
                    warehouseStock: { ...p.warehouseStock, [wh]: (p.warehouseStock?.[wh] ?? 0) + restock },
                  };
                });
                const invoices = prev.invoices.map((x) => {
                  if (x.id !== inv.id) return x;
                  const returnedQtyByLine = { ...(x.returnedQtyByLine || {}) };
                  lines.forEach((l) => { returnedQtyByLine[l.lineId] = (returnedQtyByLine[l.lineId] || 0) + l.qty; });
                  return { ...x, status: 'partial_refund' as const, returnedQtyByLine };
                });
                return { ...prev, products, invoices, returns: [rec, ...prev.returns] };
              });
              appendAudit('process_return', inv.invoiceNo, undefined, String(totalRefundIqd));
              notify(`${t.processReturn}: ${formatIqd(totalRefundIqd)}`, 'ok');
            };
            if (dbState.settings.supervisorPinHash && !adminUser) {
              requireSupervisor(`${t.processReturn}: ${inv.invoiceNo}`, doProcess);
            } else {
              doProcess();
            }
          }}
          onClose={() => setShowReturns(false)}
        />
      )}

      {showHeld && (
        <div className="cx-backdrop" onClick={() => setShowHeld(false)}>
          <div className="cx-glass-strong cx-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cx-modal-head">
              <h3 className="cx-modal-title">{t.recall}</h3>
              <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={() => setShowHeld(false)}><X size={16} /></button>
            </div>
            {dbState.heldCarts.length === 0 ? (
              <div className="cx-meta">{t.noHeldBills}</div>
            ) : (
              dbState.heldCarts.map((h) => (
                <div key={h.id} className="cx-cart-row" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{h.label}</strong>
                    <div className="cx-meta">{h.items.length} items</div>
                  </div>
                  <div className="cx-row">
                    <button
                      type="button"
                      className="cx-btn cx-btn-sm cx-btn-primary"
                      onClick={() => {
                        setCart(h.items);
                        setCustomerId(h.customerId || '');
                        setBillDiscountType(h.billDiscountType);
                        setBillDiscountValue(h.billDiscountValue);
                        setTaxEnabled(h.taxEnabled);
                        setOrderNote(h.orderNote || '');
                        updateDb((prev) => ({ ...prev, heldCarts: prev.heldCarts.filter((x) => x.id !== h.id) }));
                        setShowHeld(false);
                        notify(t.billRecalled, 'ok');
                      }}
                    >
                      {t.recall}
                    </button>
                    <button type="button" className="cx-btn cx-btn-icon cx-btn-sm cx-btn-danger" onClick={() => updateDb((prev) => ({ ...prev, heldCarts: prev.heldCarts.filter((x) => x.id !== h.id) }))}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {unknownBarcode && adminUser && (
        <QuickAddProductModal
          t={t}
          lang={lang}
          categories={dbState.categories}
          suppliers={dbState.suppliers}
          exchangeRate={dbState.settings.exchangeRate}
          defaultWarehouseId={dbState.settings.defaultWarehouseId}
          initialBarcode={unknownBarcode}
          onSave={(prod, addToCart) => {
            updateDb((prev) => ({ ...prev, products: [prod, ...prev.products] }), [{ path: `products/${prod.id}`, payload: prod }]);
            if (addToCart) addProductToCart(prod);
            setUnknownBarcode(null);
            notify(t.save, 'ok');
          }}
          onClose={() => setUnknownBarcode(null)}
        />
      )}

      {pinRequest && (
        <SupervisorPinModal
          t={t}
          reason={pinRequest.reason}
          pinHash={dbState.settings.supervisorPinHash}
          pinSalt={dbState.settings.supervisorPinSalt}
          isAdminSignedIn={Boolean(adminUser)}
          onAuthorized={() => {
            const fn = pinRequest.onPass;
            setPinRequest(null);
            fn();
          }}
          onClose={() => setPinRequest(null)}
        />
      )}

      {showAdminLogin && (
        <AdminLoginModal
          t={t}
          onSuccess={() => {
            setShowAdminLogin(false);
            setShowAdminPortal(true);
            appendAudit('admin_login_success', 'admin_portal');
          }}
          onFailedAttempt={(em) => appendAudit('admin_login_failed', em)}
          onClose={() => setShowAdminLogin(false)}
        />
      )}

      <GlassToaster items={toasts} />
    </div>
  );
};
