import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Clock,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShieldCheck,
  Store,
  Truck,
  Users,
  Warehouse as WarehouseIcon,
} from 'lucide-react';
import { formatIqd } from '../../core/currency';
import { pickText, type Dict } from '../../i18n';
import type {
  CashierDatabaseSnapshot,
  CashierLang,
  Customer,
  ExpenseRecord,
  PermissionMatrix,
  Product,
  Promotion,
  PurchaseOrder,
  StaffMember,
  StaffRole,
  StockMovement,
  StocktakeSession,
  StoreSettings,
  Supplier,
} from '../../types';
import { CatalogTab } from './CatalogTab';
import { CustomersTab } from './CustomersTab';
import { DashboardTab } from './DashboardTab';
import { InventoryTab } from './InventoryTab';
import { SettingsTab } from './SettingsTab';
import { ShiftsExpensesTab } from './ShiftsExpensesTab';
import { StaffSecurityTab } from './StaffSecurityTab';
import { SuppliersTab } from './SuppliersTab';

type AdminTab =
  | 'dashboard'
  | 'catalog'
  | 'inventory'
  | 'suppliers'
  | 'customers'
  | 'shifts'
  | 'staff'
  | 'settings';

interface AdminPortalProps {
  t: Dict;
  lang: CashierLang;
  adminEmail: string;
  dbState: CashierDatabaseSnapshot;
  onBackToPos: () => void;
  onSignOut: () => void;
  onNotify: (text: string, tone?: 'ok' | 'err' | 'warn' | 'info') => void;
  onUpsertProduct: (product: Product) => void;
  onBulkImportProducts: (products: Product[]) => void;
  onDeleteProduct: (id: string) => void;
  onAddMovement: (movement: Omit<StockMovement, 'id' | 'createdAt' | 'synced'>) => void;
  onApproveStocktake: (session: StocktakeSession) => void;
  onUpsertSupplier: (supplier: Supplier) => void;
  onCreatePurchaseOrder: (po: PurchaseOrder) => void;
  onReceivePurchaseOrder: (poId: string) => void;
  onRecordSupplierPayment: (supplierId: string, amountIqd: number) => void;
  onUpsertCustomer: (customer: Customer) => void;
  onRecordCustomerRepayment: (customerId: string, amountIqd: number, note: string) => void;
  onUpsertPromotion: (promo: Promotion) => void;
  onDeletePromotion: (id: string) => void;
  onAddExpense: (expense: Omit<ExpenseRecord, 'id' | 'createdAt' | 'synced'>) => void;
  onDeleteExpense: (id: string) => void;
  onUpsertStaff: (member: StaffMember) => void;
  onUpdateRolePermissions: (role: StaffRole, matrix: PermissionMatrix) => void;
  onUpdateSettings: (next: Partial<StoreSettings>, rateMeta?: { oldRate: number; newRate: number; recalculated: boolean }) => void;
  onClearDemoData: () => void;
  onAudit: (action: string, target?: string, oldValue?: string, newValue?: string) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = (props) => {
  const { t, lang, adminEmail, dbState, onBackToPos, onSignOut } = props;
  const [tab, setTab] = useState<AdminTab>('dashboard');

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = useMemo(
    () => [
      { id: 'dashboard', label: t.dashboard, icon: <LayoutDashboard size={17} /> },
      { id: 'catalog', label: t.catalog, icon: <Package size={17} /> },
      { id: 'inventory', label: t.inventory, icon: <WarehouseIcon size={17} /> },
      { id: 'suppliers', label: t.suppliers, icon: <Truck size={17} /> },
      { id: 'customers', label: t.customers, icon: <Users size={17} /> },
      { id: 'shifts', label: t.shiftsExpenses, icon: <Clock size={17} /> },
      { id: 'staff', label: t.staffSecurity, icon: <ShieldCheck size={17} /> },
      { id: 'settings', label: t.settings, icon: <Settings size={17} /> },
    ],
    [t]
  );

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <header className="cx-glass cx-topbar cx-no-print">
        <div className="cx-brand">
          <span className="cx-brand-mark">A</span>
          <span>{pickText(dbState.settings.storeName, lang, t.appName)}</span>
        </div>

        <div className="cx-topbar-center">
          <span className="cx-meta cx-mono">
            <BarChart3 size={13} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: 4 }} />
            $100 = {formatIqd(dbState.settings.exchangeRate * 100)}
          </span>
          <span className="cx-sep">|</span>
          <span className="cx-meta cx-mono">{adminEmail}</span>
        </div>

        <div className="cx-topbar-actions">
          <button type="button" className="cx-btn cx-btn-sm" onClick={onBackToPos}>
            <Store size={14} /> {t.backToPos}
          </button>
          <button type="button" className="cx-btn cx-btn-sm cx-btn-danger" onClick={onSignOut}>
            <LogOut size={14} /> {t.signOut}
          </button>
        </div>
      </header>

      <div className="cx-admin-layout">
        <aside className="cx-glass cx-admin-sidebar cx-no-print">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`cx-nav-item ${tab === item.id ? 'active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        <main className="cx-admin-main">
          {tab === 'dashboard' && <DashboardTab t={t} lang={lang} dbState={dbState} />}
          {tab === 'catalog' && (
            <CatalogTab
              t={t}
              lang={lang}
              dbState={dbState}
              onNotify={props.onNotify}
              onUpsertProduct={props.onUpsertProduct}
              onBulkImportProducts={props.onBulkImportProducts}
              onDeleteProduct={props.onDeleteProduct}
            />
          )}
          {tab === 'inventory' && (
            <InventoryTab
              t={t}
              lang={lang}
              dbState={dbState}
              adminEmail={adminEmail}
              onNotify={props.onNotify}
              onAddMovement={props.onAddMovement}
              onApproveStocktake={props.onApproveStocktake}
            />
          )}
          {tab === 'suppliers' && (
            <SuppliersTab
              t={t}
              lang={lang}
              dbState={dbState}
              onNotify={props.onNotify}
              onUpsertSupplier={props.onUpsertSupplier}
              onCreatePurchaseOrder={props.onCreatePurchaseOrder}
              onReceivePurchaseOrder={props.onReceivePurchaseOrder}
              onRecordSupplierPayment={props.onRecordSupplierPayment}
            />
          )}
          {tab === 'customers' && (
            <CustomersTab
              t={t}
              lang={lang}
              dbState={dbState}
              onNotify={props.onNotify}
              onUpsertCustomer={props.onUpsertCustomer}
              onRecordRepayment={props.onRecordCustomerRepayment}
              onUpsertPromotion={props.onUpsertPromotion}
              onDeletePromotion={props.onDeletePromotion}
            />
          )}
          {tab === 'shifts' && (
            <ShiftsExpensesTab
              t={t}
              lang={lang}
              dbState={dbState}
              adminEmail={adminEmail}
              onAddExpense={props.onAddExpense}
              onDeleteExpense={props.onDeleteExpense}
            />
          )}
          {tab === 'staff' && (
            <StaffSecurityTab
              t={t}
              lang={lang}
              dbState={dbState}
              onNotify={props.onNotify}
              onUpsertStaff={props.onUpsertStaff}
              onUpdateRolePermissions={props.onUpdateRolePermissions}
              onUpdatePin={(hash, salt) => {
                props.onUpdateSettings({ supervisorPinHash: hash, supervisorPinSalt: salt });
                props.onAudit('update_supervisor_pin', 'settings');
              }}
            />
          )}
          {tab === 'settings' && (
            <SettingsTab
              t={t}
              lang={lang}
              dbState={dbState}
              onNotify={props.onNotify}
              onUpdateSettings={props.onUpdateSettings}
              onClearDemoData={props.onClearDemoData}
            />
          )}
        </main>
      </div>
    </div>
  );
};
