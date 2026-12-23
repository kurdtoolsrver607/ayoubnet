export type Lang = 'ku' | 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';
export type LocationType = 'skip' | 'shelf';
export type EntryMode = 'company_only' | 'item_location' | 'item_full';
export type AppTab = 'quick' | 'search' | 'lists' | 'alerts' | 'settings';
export type UserRole = 'admin' | 'staff';

export interface FieldToggles {
  scientificName: boolean;
  barcode: boolean;
  buyPrice: boolean;
  sellPrice: boolean;
  quantity: boolean;
  expiryDate: boolean;
  batch: boolean;
  image: boolean;
  note: boolean;
}

export interface Warehouse {
  id: string;
  name: string;
  code?: string;
  createdAt: number;
}

export interface ItemLocation {
  id: string;
  warehouseId: string;
  warehouseName: string;
  type: LocationType;
  number: string;
  quantity?: number | null;
  batch?: string;
  expiryDate?: string; // YYYY-MM-DD
  note?: string;
  addedAt: number;
  addedBy: string;
  addedByName: string;
}

export interface ItemRecord {
  id: string;
  name: string;
  scientificName?: string;
  company?: string;
  barcode?: string;
  extraBarcodes?: string[];
  buyPrice?: number | null;
  sellPrice?: number | null;
  currency?: 'IQD' | 'USD';
  quantity?: number | null;
  expiryDate?: string; // YYYY-MM-DD
  batch?: string;
  imageUrl?: string; // compressed data URL
  note?: string;
  locations: ItemLocation[];
  createdAt: number;
  updatedAt: number;
  createdBy: string;
  createdByName: string;
  updatedBy: string;
  updatedByName: string;
}

export interface CompanyLocation {
  id: string;
  company: string;
  warehouseId: string;
  warehouseName: string;
  locationType: LocationType;
  number: string;
  note?: string;
  createdAt: number;
  createdBy: string;
  createdByName: string;
  updatedAt?: number;
  updatedBy?: string;
  updatedByName?: string;
}

export type HistoryAction =
  | 'item_add'
  | 'item_edit'
  | 'item_delete'
  | 'item_move'
  | 'qty_edit'
  | 'location_add'
  | 'location_remove'
  | 'company_loc_add'
  | 'company_loc_edit'
  | 'company_loc_delete'
  | 'undo'
  | 'import'
  | 'restore';

export interface HistoryChange {
  field: string;
  from: string;
  to: string;
}

export interface HistoryEntry {
  id: string;
  action: HistoryAction;
  targetName: string;
  summary: string;
  changes?: HistoryChange[];
  actorUid: string;
  actorName: string;
  actorUsername?: string;
  actorEmail?: string;
  timestamp: number;
}

export interface StaffPermissions {
  canSearch: boolean;
  canEntry: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canPrint: boolean;
  canViewAlerts: boolean;
  canViewHistory: boolean;
}

export const FULL_PERMISSIONS: StaffPermissions = {
  canSearch: true,
  canEntry: true,
  canEdit: true,
  canDelete: true,
  canPrint: true,
  canViewAlerts: true,
  canViewHistory: true,
};

export const PRESET_PERMISSIONS: Record<'viewer' | 'entry' | 'cashier' | 'full', StaffPermissions> = {
  viewer: { canSearch: true, canEntry: false, canEdit: false, canDelete: false, canPrint: false, canViewAlerts: false, canViewHistory: false },
  entry: { canSearch: true, canEntry: true, canEdit: false, canDelete: false, canPrint: false, canViewAlerts: true, canViewHistory: false },
  cashier: { canSearch: true, canEntry: true, canEdit: true, canDelete: false, canPrint: true, canViewAlerts: true, canViewHistory: false },
  full: { ...FULL_PERMISSIONS },
};

export interface StaffMember {
  uid: string;
  username?: string;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
  canDelete: boolean;
  permissions?: StaffPermissions;
  createdAt: number;
}

export interface AppSettings {
  businessName: string;
  expiryWarnDays: number;
  lowStockThreshold: number;
  defaultCurrency: 'IQD' | 'USD';
  soundEnabled: boolean;
  vibrateEnabled: boolean;
  historyEnabled: boolean;
  defaultWarehouseId: string;
  printColumns: {
    scientificName: boolean;
    barcode: boolean;
    buyPrice: boolean;
    sellPrice: boolean;
    quantity: boolean;
    expiryDate: boolean;
    batch: boolean;
    note: boolean;
  };
  fieldToggles: FieldToggles;
}

export interface UndoSnapshot {
  id: string;
  label: string;
  kind: 'created_item' | 'added_location' | 'created_company_loc';
  itemId?: string;
  locationId?: string;
  companyLocId?: string;
  previousItem?: ItemRecord;
  timestamp: number;
}

export interface SyncMutation {
  id: string;
  op: 'set' | 'remove';
  path: string; // relative under `items/`
  data?: unknown;
  createdAt: number;
}

export interface AuthUserProfile {
  uid: string;
  username?: string;
  email: string;
  name: string;
  role: UserRole;
  isRootAdmin?: boolean;
  canDelete: boolean;
  permissions: StaffPermissions;
  isOfflineCached?: boolean;
}

export const DEFAULT_FIELD_TOGGLES: FieldToggles = {
  scientificName: true,
  barcode: true,
  buyPrice: false,
  sellPrice: true,
  quantity: true,
  expiryDate: true,
  batch: false,
  image: false,
  note: false,
};

export const DEFAULT_SETTINGS: AppSettings = {
  businessName: 'مەخزەنی ئەیوبی',
  expiryWarnDays: 90,
  lowStockThreshold: 5,
  defaultCurrency: 'IQD',
  soundEnabled: true,
  vibrateEnabled: true,
  historyEnabled: true,
  defaultWarehouseId: 'wh_main',
  printColumns: {
    scientificName: false,
    barcode: true,
    buyPrice: false,
    sellPrice: true,
    quantity: true,
    expiryDate: true,
    batch: false,
    note: false,
  },
  fieldToggles: DEFAULT_FIELD_TOGGLES,
};

export const DEFAULT_WAREHOUSES: Warehouse[] = [
  { id: 'wh_main', name: 'مەخزەنی سەرەکی', code: 'M1', createdAt: 1700000000000 },
];
