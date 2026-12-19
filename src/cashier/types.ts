export type CashierLang = 'ku' | 'ar' | 'en';
export type CashierTheme = 'dark' | 'light' | 'contrast';
export type CurrencyCode = 'IQD' | 'USD';
export type UnitType = 'piece' | 'pack' | 'box' | 'carton' | 'kg' | 'g' | 'liter' | 'meter';
export type RoundingRule = 'none' | '250' | '500';
export type ReceiptWidth = '80mm' | '58mm' | 'A4';
export type PaymentMethod = 'cash_iqd' | 'cash_usd' | 'card' | 'transfer' | 'credit';
export type StaffRole = 'super_admin' | 'branch_manager' | 'inventory_clerk' | 'accountant' | 'cashier';
export type CustomerGroup = 'retail' | 'wholesale' | 'vip';

export interface LocalizedText {
  ku: string;
  ar: string;
  en: string;
}

export interface ProductBarcode {
  code: string;
  multiplier: number; // e.g., 1 for piece, 12 for pack, 24 for carton
  label?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  barcode?: string;
  priceDeltaIqd: number;
  stock: number;
}

export interface WarehouseStock {
  [warehouseId: string]: number;
}

export interface Product {
  id: string;
  sku: string;
  name: LocalizedText;
  categoryId: string;
  brand?: string;
  barcodes: ProductBarcode[];
  pluCode?: string; // for variable weight/price EAN-13 scale barcodes
  isScaleItem?: boolean;
  unit: UnitType;
  conversionRatio?: number;
  costPriceIqd: number;
  costPriceUsd: number;
  sellingPriceIqd: number;
  sellingPriceUsd: number;
  priceLinkedToUsd: boolean;
  taxRate: number; // e.g. 0 or 5
  stock: number; // total across warehouses
  warehouseStock: WarehouseStock;
  minStock: number;
  expiryDate?: string; // YYYY-MM-DD
  supplierId?: string;
  variants?: ProductVariant[];
  favorite?: boolean;
  colorTag?: string; // subtle swatch for visual product tile fallback
  isDemo?: boolean;
  updatedAt: number;
}

export interface Category {
  id: string;
  name: LocalizedText;
  iconKey: string;
  color: string;
  sortOrder: number;
  isDemo?: boolean;
}

export interface Warehouse {
  id: string;
  name: LocalizedText;
  code: string;
  address?: string;
  phone?: string;
  isDefault?: boolean;
  isDemo?: boolean;
}

export interface CartItem {
  lineId: string;
  productId: string;
  variantId?: string;
  variantName?: string;
  sku: string;
  barcodeUsed?: string;
  name: LocalizedText;
  unit: UnitType;
  qty: number; // decimal allowed for kg/g/liter/meter
  multiplier: number; // stock units deducted per qty
  unitPriceIqd: number;
  originalPriceIqd: number;
  costPriceIqd: number;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  taxRate: number;
  note?: string;
}

export interface HeldCart {
  id: string;
  label: string;
  customerId?: string;
  items: CartItem[];
  billDiscountType: 'percent' | 'fixed';
  billDiscountValue: number;
  taxEnabled: boolean;
  orderNote?: string;
  createdAt: number;
}

export interface PaymentEntry {
  method: PaymentMethod;
  amount: number; // in IQD for IQD/card/transfer/credit, in USD for cash_usd
  currency: CurrencyCode;
  iqdEquivalent: number;
  reference?: string;
}

export interface SaleInvoice {
  id: string;
  invoiceNo: string;
  branchId: string;
  shiftId?: string;
  cashierUid: string;
  cashierName: string;
  customerId?: string;
  customerName?: string;
  items: CartItem[];
  subtotalIqd: number;
  itemDiscountsIqd: number;
  billDiscountType: 'percent' | 'fixed';
  billDiscountValue: number;
  billDiscountIqd: number;
  taxEnabled: boolean;
  taxIqd: number;
  roundingAdjustmentIqd: number;
  grandTotalIqd: number;
  grandTotalUsd: number;
  exchangeRate: number; // IQD per 1 USD
  payments: PaymentEntry[];
  tenderedIqd: number;
  changeIqd: number;
  changeUsd?: number;
  creditAmountIqd: number;
  profitIqd: number;
  orderNote?: string;
  status: 'completed' | 'refunded' | 'partial_refund' | 'voided';
  returnedQtyByLine?: Record<string, number>;
  createdAt: number;
  synced: boolean;
  isDemo?: boolean;
}

export interface ReturnRecord {
  id: string;
  returnNo: string;
  invoiceId: string;
  invoiceNo: string;
  items: Array<{
    lineId: string;
    productId: string;
    name: LocalizedText;
    qty: number;
    refundIqd: number;
    disposition: 'restock' | 'damaged';
  }>;
  totalRefundIqd: number;
  refundMethod: 'cash_iqd' | 'cash_usd' | 'card' | 'store_credit';
  reason: string;
  authorizedBy: string;
  createdAt: number;
  synced: boolean;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  warehouseId: string;
  toWarehouseId?: string;
  type: 'in' | 'out' | 'transfer' | 'adjustment' | 'damaged' | 'expired' | 'sale' | 'return' | 'purchase' | 'stocktake';
  qtyDelta: number;
  beforeQty: number;
  afterQty: number;
  reason: string;
  userId: string;
  userName: string;
  createdAt: number;
  synced: boolean;
}

export interface StocktakeSession {
  id: string;
  warehouseId: string;
  status: 'open' | 'approved';
  counts: Record<string, number>; // productId -> counted qty
  createdBy: string;
  createdAt: number;
  approvedAt?: number;
}

export interface Supplier {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  address?: string;
  taxId?: string;
  currency: CurrencyCode;
  payableIqd: number;
  payableUsd: number;
  isDemo?: boolean;
  createdAt: number;
}

export interface PurchaseOrderItem {
  productId: string;
  name: string;
  qty: number;
  unitCostIqd: number;
  unitCostUsd: number;
  receivedQty: number;
}

export interface PurchaseOrder {
  id: string;
  poNo: string;
  supplierId: string;
  supplierName: string;
  warehouseId: string;
  currency: CurrencyCode;
  exchangeRate: number;
  items: PurchaseOrderItem[];
  totalIqd: number;
  paidIqd: number;
  dueDate?: string;
  status: 'ordered' | 'partial' | 'received' | 'returned';
  note?: string;
  createdAt: number;
  receivedAt?: number;
  synced: boolean;
}

export interface CustomerLedgerEntry {
  id: string;
  type: 'sale_credit' | 'repayment' | 'store_credit' | 'adjustment';
  amountIqd: number; // positive adds debt, negative reduces debt
  currency: CurrencyCode;
  originalAmount: number;
  invoiceNo?: string;
  note?: string;
  createdAt: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address?: string;
  group: CustomerGroup;
  creditLimitIqd: number;
  balanceIqd: number; // positive = customer owes store (Qarz)
  storeCreditIqd: number;
  loyaltyPoints: number;
  totalSpendIqd: number;
  ledger: CustomerLedgerEntry[];
  isDemo?: boolean;
  createdAt: number;
}

export interface Promotion {
  id: string;
  code?: string;
  title: LocalizedText;
  type: 'percent' | 'fixed_iqd' | 'bogo' | 'bundle';
  value: number;
  minCartIqd: number;
  buyQty?: number;
  getQty?: number;
  categoryId?: string;
  active: boolean;
  startsAt?: string;
  endsAt?: string;
}

export interface CashDrawerEvent {
  id: string;
  type: 'open' | 'cash_in' | 'cash_out' | 'no_sale_kick';
  amountIqd: number;
  amountUsd: number;
  reason: string;
  userId: string;
  userName: string;
  createdAt: number;
}

export interface CashierShift {
  id: string;
  shiftNo: string;
  branchId: string;
  cashierUid: string;
  cashierName: string;
  status: 'open' | 'closed';
  openingFloatIqd: number;
  openingFloatUsd: number;
  expectedCashIqd: number;
  expectedCashUsd: number;
  countedCashIqd?: number;
  countedCashUsd?: number;
  varianceIqd?: number;
  varianceUsd?: number;
  totalSalesIqd: number;
  totalRefundsIqd: number;
  transactionCount: number;
  drawerEvents: CashDrawerEvent[];
  openedAt: number;
  closedAt?: number;
  synced: boolean;
}

export interface ExpenseRecord {
  id: string;
  category: 'rent' | 'electricity' | 'salaries' | 'maintenance' | 'delivery' | 'misc';
  title: string;
  amountIqd: number;
  amountUsd: number;
  note?: string;
  receiptRef?: string;
  userName: string;
  createdAt: number;
  isDemo?: boolean;
  synced: boolean;
}

export interface PermissionMatrix {
  viewCostPrices: boolean;
  editSellingPrices: boolean;
  changeExchangeRate: boolean;
  processRefunds: boolean;
  maxDiscountPercent: number;
  openCloseDrawer: boolean;
  viewProfitReports: boolean;
  manageStaff: boolean;
  exportData: boolean;
  voidItems: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: StaffRole;
  active: boolean;
  branchId: string;
  createdAt: number;
}

export interface ExchangeRateLog {
  id: string;
  oldRate: number;
  newRate: number;
  recalculatedPrices: boolean;
  userEmail: string;
  createdAt: number;
}

export interface AuditLog {
  id: string;
  action: string;
  actorEmail: string;
  actorRole: string;
  target?: string;
  oldValue?: string;
  newValue?: string;
  deviceInfo: string;
  createdAt: number;
  synced: boolean;
}

export interface SyncQueueItem {
  id: string;
  path: string;
  payload: unknown;
  method: 'set' | 'remove';
  createdAt: number;
  attempts: number;
  lastError?: string;
}

export interface StoreSettings {
  storeName: LocalizedText;
  branchName: LocalizedText;
  address: string;
  phone: string;
  taxId: string;
  defaultTaxRate: number;
  taxEnabledByDefault: boolean;
  exchangeRate: number; // IQD per 1 USD (default 1680 => 100 USD = 168,000 IQD)
  roundingRule: RoundingRule;
  receiptWidth: ReceiptWidth;
  receiptFooter: LocalizedText;
  loyaltyPointsPer1000Iqd: number;
  idleLockMinutes: number;
  scaleBarcodePrefix: string; // e.g. '20'
  scalePluLength: number; // e.g. 5
  scaleValueMode: 'weight_grams' | 'price_iqd';
  defaultWarehouseId: string;
  supervisorPinHash?: string; // salted SHA-256 hash — NEVER plaintext
  supervisorPinSalt?: string;
  updatedAt: number;
}

export interface CashierDatabaseSnapshot {
  products: Product[];
  categories: Category[];
  warehouses: Warehouse[];
  invoices: SaleInvoice[];
  returns: ReturnRecord[];
  movements: StockMovement[];
  stocktakes: StocktakeSession[];
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
  customers: Customer[];
  promotions: Promotion[];
  shifts: CashierShift[];
  expenses: ExpenseRecord[];
  heldCarts: HeldCart[];
  staff: StaffMember[];
  rolePermissions: Record<StaffRole, PermissionMatrix>;
  rateLogs: ExchangeRateLog[];
  auditLogs: AuditLog[];
  settings: StoreSettings;
  syncQueue: SyncQueueItem[];
  demoSeeded: boolean;
}
