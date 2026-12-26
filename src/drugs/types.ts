export type Lang = 'ku' | 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';
export type AppTab = 'portal' | 'workspace' | 'users' | 'audit' | 'vault';

/**
 * 10 distinct operational roles for the Pharmacy Depot / Cashier gateway.
 * Root Admin (tafteshok@gmail.com) sits strictly above these roles and cannot be modified by staff.
 */
export type StaffRoleId =
  | 'super_manager'
  | 'branch_manager'
  | 'senior_cashier'
  | 'cashier'
  | 'warehouse_keeper'
  | 'sales_rep'
  | 'accountant'
  | 'auditor'
  | 'data_entry'
  | 'viewer';

export interface RolePermissions {
  canLaunchWorkspace: boolean;
  canEmbeddedView: boolean;
  canSales: boolean;
  canInventory: boolean;
  canPurchasing: boolean;
  canFinance: boolean;
  canReports: boolean;
  canExport: boolean;
  canViewAudit: boolean;
  canManageSessions: boolean;
}

export interface RoleDefinition {
  id: StaffRoleId;
  level: number; // 1 (lowest) -> 10 (highest staff role)
  labelKey:
    | 'roleSuperManager'
    | 'roleBranchManager'
    | 'roleSeniorCashier'
    | 'roleCashier'
    | 'roleWarehouseKeeper'
    | 'roleSalesRep'
    | 'roleAccountant'
    | 'roleAuditor'
    | 'roleDataEntry'
    | 'roleViewer';
  descKey:
    | 'roleSuperManagerDesc'
    | 'roleBranchManagerDesc'
    | 'roleSeniorCashierDesc'
    | 'roleCashierDesc'
    | 'roleWarehouseKeeperDesc'
    | 'roleSalesRepDesc'
    | 'roleAccountantDesc'
    | 'roleAuditorDesc'
    | 'roleDataEntryDesc'
    | 'roleViewerDesc';
  accent: string;
  defaultPermissions: RolePermissions;
}

export const ALL_PERMISSION_KEYS: Array<keyof RolePermissions> = [
  'canLaunchWorkspace',
  'canEmbeddedView',
  'canSales',
  'canInventory',
  'canPurchasing',
  'canFinance',
  'canReports',
  'canExport',
  'canViewAudit',
  'canManageSessions',
];

export const ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    id: 'super_manager',
    level: 10,
    labelKey: 'roleSuperManager',
    descKey: 'roleSuperManagerDesc',
    accent: '#0f766e',
    defaultPermissions: {
      canLaunchWorkspace: true,
      canEmbeddedView: true,
      canSales: true,
      canInventory: true,
      canPurchasing: true,
      canFinance: true,
      canReports: true,
      canExport: true,
      canViewAudit: true,
      canManageSessions: true,
    },
  },
  {
    id: 'branch_manager',
    level: 9,
    labelKey: 'roleBranchManager',
    descKey: 'roleBranchManagerDesc',
    accent: '#0d9488',
    defaultPermissions: {
      canLaunchWorkspace: true,
      canEmbeddedView: true,
      canSales: true,
      canInventory: true,
      canPurchasing: true,
      canFinance: true,
      canReports: true,
      canExport: true,
      canViewAudit: true,
      canManageSessions: false,
    },
  },
  {
    id: 'senior_cashier',
    level: 8,
    labelKey: 'roleSeniorCashier',
    descKey: 'roleSeniorCashierDesc',
    accent: '#0369a1',
    defaultPermissions: {
      canLaunchWorkspace: true,
      canEmbeddedView: true,
      canSales: true,
      canInventory: true,
      canPurchasing: false,
      canFinance: false,
      canReports: true,
      canExport: true,
      canViewAudit: false,
      canManageSessions: false,
    },
  },
  {
    id: 'cashier',
    level: 7,
    labelKey: 'roleCashier',
    descKey: 'roleCashierDesc',
    accent: '#0284c7',
    defaultPermissions: {
      canLaunchWorkspace: true,
      canEmbeddedView: true,
      canSales: true,
      canInventory: false,
      canPurchasing: false,
      canFinance: false,
      canReports: false,
      canExport: false,
      canViewAudit: false,
      canManageSessions: false,
    },
  },
  {
    id: 'warehouse_keeper',
    level: 6,
    labelKey: 'roleWarehouseKeeper',
    descKey: 'roleWarehouseKeeperDesc',
    accent: '#15803d',
    defaultPermissions: {
      canLaunchWorkspace: true,
      canEmbeddedView: true,
      canSales: false,
      canInventory: true,
      canPurchasing: true,
      canFinance: false,
      canReports: true,
      canExport: false,
      canViewAudit: false,
      canManageSessions: false,
    },
  },
  {
    id: 'sales_rep',
    level: 5,
    labelKey: 'roleSalesRep',
    descKey: 'roleSalesRepDesc',
    accent: '#4f46e5',
    defaultPermissions: {
      canLaunchWorkspace: true,
      canEmbeddedView: true,
      canSales: true,
      canInventory: true,
      canPurchasing: false,
      canFinance: false,
      canReports: false,
      canExport: false,
      canViewAudit: false,
      canManageSessions: false,
    },
  },
  {
    id: 'accountant',
    level: 4,
    labelKey: 'roleAccountant',
    descKey: 'roleAccountantDesc',
    accent: '#b45309',
    defaultPermissions: {
      canLaunchWorkspace: true,
      canEmbeddedView: true,
      canSales: false,
      canInventory: false,
      canPurchasing: true,
      canFinance: true,
      canReports: true,
      canExport: true,
      canViewAudit: false,
      canManageSessions: false,
    },
  },
  {
    id: 'auditor',
    level: 3,
    labelKey: 'roleAuditor',
    descKey: 'roleAuditorDesc',
    accent: '#6d28d9',
    defaultPermissions: {
      canLaunchWorkspace: false,
      canEmbeddedView: false,
      canSales: false,
      canInventory: true,
      canPurchasing: false,
      canFinance: true,
      canReports: true,
      canExport: true,
      canViewAudit: true,
      canManageSessions: false,
    },
  },
  {
    id: 'data_entry',
    level: 2,
    labelKey: 'roleDataEntry',
    descKey: 'roleDataEntryDesc',
    accent: '#475569',
    defaultPermissions: {
      canLaunchWorkspace: true,
      canEmbeddedView: true,
      canSales: false,
      canInventory: true,
      canPurchasing: true,
      canFinance: false,
      canReports: false,
      canExport: false,
      canViewAudit: false,
      canManageSessions: false,
    },
  },
  {
    id: 'viewer',
    level: 1,
    labelKey: 'roleViewer',
    descKey: 'roleViewerDesc',
    accent: '#64748b',
    defaultPermissions: {
      canLaunchWorkspace: false,
      canEmbeddedView: false,
      canSales: false,
      canInventory: false,
      canPurchasing: false,
      canFinance: false,
      canReports: true,
      canExport: false,
      canViewAudit: false,
      canManageSessions: false,
    },
  },
];

export const ROLE_MAP: Record<StaffRoleId, RoleDefinition> = ROLE_DEFINITIONS.reduce(
  (acc, def) => {
    acc[def.id] = def;
    return acc;
  },
  {} as Record<StaffRoleId, RoleDefinition>
);

export const FULL_PERMISSIONS: RolePermissions = {
  canLaunchWorkspace: true,
  canEmbeddedView: true,
  canSales: true,
  canInventory: true,
  canPurchasing: true,
  canFinance: true,
  canReports: true,
  canExport: true,
  canViewAudit: true,
  canManageSessions: true,
};

export interface StaffMember {
  uid: string;
  username: string;
  email: string;
  name: string;
  phone?: string;
  note?: string;
  role: StaffRoleId;
  active: boolean;
  sessionVersion: number;
  permissions: RolePermissions;
  shiftStartHour?: number | null; // 0-23 optional
  shiftEndHour?: number | null;   // 0-23 optional
  createdAt: number;
  updatedAt?: number;
  lastLoginAt?: number;
  blockedReason?: string;
  blockedAt?: number | null;
}

export interface ActiveSession {
  uid: string;
  sessionId: string;
  name: string;
  username: string;
  role: StaffRoleId | 'root_admin';
  deviceLabel: string;
  lastSeenAt: number;
  startedAt: number;
  revoked?: boolean;
}

export type GatewayMode = 'proxy' | 'lan_handoff';

/**
 * Stored in Firebase RTDB under drugs/vault — NEVER hardcoded in JS source.
 */
export interface VaultConfig {
  mode: GatewayMode;
  proxyOrigin: string;     // HTTPS Cloudflare Worker / Tunnel URL (hides origin server)
  directEndpoint: string;  // Private internal endpoint (entered ONLY by Admin in Vault, never in JS)
  allowDirectLan: boolean;
  systemLocked: boolean;
  lockMessage: string;
  idleLockMinutes: number; // 0 = disabled, or 5 / 15 / 30 / 60
  watermarkEnabled: boolean;
  updatedAt?: number;
  updatedBy?: string;
}

export const DEFAULT_VAULT_CONFIG: VaultConfig = {
  mode: 'proxy',
  proxyOrigin: '',
  directEndpoint: '',
  allowDirectLan: false,
  systemLocked: false,
  lockMessage: '',
  idleLockMinutes: 15,
  watermarkEnabled: true,
};

export interface AppSettings {
  portalName: string;
  organizationName: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  portalName: 'Ayoubi Drugs',
  organizationName: 'مەخزەنی دەرمان',
};

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  createdAt: number;
  createdByName: string;
}

export type AuditAction =
  | 'login'
  | 'logout'
  | 'idle_lock'
  | 'workspace_open'
  | 'workspace_blocked'
  | 'user_create'
  | 'user_update'
  | 'user_block'
  | 'user_unblock'
  | 'user_delete'
  | 'session_kick'
  | 'vault_update'
  | 'system_lock'
  | 'system_unlock'
  | 'announcement_post'
  | 'announcement_delete';

export interface AuditLogEntry {
  id: string;
  action: AuditAction;
  actorUid: string;
  actorName: string;
  actorUsername?: string;
  actorRole: string;
  targetName?: string;
  detail?: string;
  deviceLabel?: string;
  timestamp: number;
}

export interface AuthUserProfile {
  uid: string;
  username: string;
  email: string;
  name: string;
  isRootAdmin: boolean;
  role: StaffRoleId | 'root_admin';
  active: boolean;
  sessionVersion: number;
  permissions: RolePermissions;
  shiftStartHour?: number | null;
  shiftEndHour?: number | null;
}
