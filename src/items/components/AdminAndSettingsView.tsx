import React, { useState } from 'react';
import {
  Users,
  Warehouse as WarehouseIcon,
  History,
  Settings,
  DatabaseBackup,
  Plus,
  Trash2,
  Download,
  Upload,
  FileSpreadsheet,
  Sun,
  Moon,
  LogOut,
  Smartphone,
  CheckSquare,
  Square,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import type { Dict } from '../i18n';
import type {
  AppSettings,
  AuthUserProfile,
  CompanyLocation,
  HistoryAction,
  HistoryEntry,
  ItemRecord,
  Lang,
  StaffMember,
  StaffPermissions,
  ThemeMode,
  Warehouse,
} from '../types';
import { PRESET_PERMISSIONS } from '../types';
import { createStaffAccount, normalizeUsername } from '../firebaseSync';
import { formatDateTime, uid } from '../feedback';
import {
  buildItemsFromImport,
  exportItemsToExcel,
  parseExcelImportFile,
  type ParsedImportRow,
} from '../excel';

interface AdminViewProps {
  t: Dict;
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  user: AuthUserProfile;
  items: ItemRecord[];
  companyLocations: CompanyLocation[];
  warehouses: Warehouse[];
  history: HistoryEntry[];
  staff: StaffMember[];
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => Promise<void>;
  onSaveWarehouse: (w: Warehouse) => Promise<void>;
  onDeleteWarehouse: (id: string) => Promise<void>;
  onSaveStaff: (s: StaffMember) => Promise<void>;
  onDeleteStaff: (uid: string) => Promise<void>;
  onDeleteHistoryEntries: (ids: string[]) => Promise<void>;
  onClearAllHistory: () => Promise<void>;
  onImportItems: (newItems: ItemRecord[]) => Promise<void>;
  onRestoreBackup: (data: {
    records?: ItemRecord[];
    companyLocations?: CompanyLocation[];
    warehouses?: Warehouse[];
    settings?: AppSettings;
  }) => Promise<void>;
  onSignOut: () => void;
  onNotify: (msg: string, tone?: 'ok' | 'warn' | 'err') => void;
  pwaInstall?: { isInstallable: boolean; isInstalled: boolean; isIOS: boolean; install: () => Promise<boolean> };
  onOpenInstallGuide?: () => void;
  initialSubTab?: 'prefs' | 'warehouses' | 'staff' | 'history' | 'backup';
}

function getActionLabel(action: HistoryAction, t: Dict): string {
  switch (action) {
    case 'item_add': return t.actionItemAdd;
    case 'qty_edit': return t.actionQtyEdit;
    case 'item_edit': return t.actionItemEdit;
    case 'item_move': return t.actionItemMove;
    case 'item_delete': return t.actionItemDelete;
    case 'company_loc_add': return t.actionCompanyAdd;
    case 'company_loc_edit': return t.actionCompanyEdit;
    case 'company_loc_delete': return t.actionCompanyDelete;
    default: return action;
  }
}

function getActionTone(action: HistoryAction): { bg: string; color: string } {
  if (action === 'item_delete' || action === 'company_loc_delete') {
    return { bg: 'var(--danger-soft)', color: 'var(--danger)' };
  }
  if (action === 'qty_edit' || action === 'item_move') {
    return { bg: 'var(--warn-soft)', color: 'var(--warn)' };
  }
  if (action === 'item_add' || action === 'company_loc_add') {
    return { bg: 'var(--ok-soft)', color: 'var(--ok)' };
  }
  return { bg: 'var(--accent-soft)', color: 'var(--accent-ink)' };
}

export const AdminAndSettingsView: React.FC<AdminViewProps> = ({
  t,
  lang,
  setLang,
  theme,
  toggleTheme,
  user,
  items,
  companyLocations,
  warehouses,
  history,
  staff,
  settings,
  onUpdateSettings,
  onSaveWarehouse,
  onDeleteWarehouse,
  onSaveStaff,
  onDeleteStaff,
  onDeleteHistoryEntries,
  onClearAllHistory,
  onImportItems,
  onRestoreBackup,
  onSignOut,
  onNotify,
  pwaInstall,
  onOpenInstallGuide,
  initialSubTab,
}) => {
  const isRootAdmin = user.isRootAdmin === true;
  const canViewHistory = isRootAdmin || user.permissions.canViewHistory === true;

  const allowedInitial = (): 'prefs' | 'warehouses' | 'staff' | 'history' | 'backup' => {
    const req = initialSubTab || 'prefs';
    if ((req === 'staff' || req === 'warehouses') && !isRootAdmin) return 'prefs';
    if (req === 'history' && !canViewHistory) return 'prefs';
    return req;
  };

  const [subTab, setSubTab] = useState<'prefs' | 'warehouses' | 'staff' | 'history' | 'backup'>(allowedInitial);

  // Warehouses state
  const [whName, setWhName] = useState('');
  const [whCode, setWhCode] = useState('');

  // Staff creation state (username + password — supports short passwords like "123"!)
  const [staffName, setStaffName] = useState('');
  const [staffUsername, setStaffUsername] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffUid, setStaffUid] = useState('');
  const [staffPerms, setStaffPerms] = useState<StaffPermissions>({ ...PRESET_PERMISSIONS.cashier });
  const [creatingStaff, setCreatingStaff] = useState(false);
  const [staffFormError, setStaffFormError] = useState('');
  const [staffFormSuccess, setStaffFormSuccess] = useState('');

  // History selection / clear state
  const [selectedLogIds, setSelectedLogIds] = useState<Set<string>>(new Set());
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  // Import Excel preview
  const [excelPreview, setExcelPreview] = useState<ParsedImportRow[] | null>(null);
  const [showIosGuide, setShowIosGuide] = useState(false);

  const handleAddWarehouse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!whName.trim()) return;
    await onSaveWarehouse({
      id: uid('wh'),
      name: whName.trim(),
      code: whCode.trim() || undefined,
      createdAt: Date.now(),
    });
    setWhName('');
    setWhCode('');
    onNotify(t.saved, 'ok');
  };

  const applyPreset = (preset: 'viewer' | 'entry' | 'cashier' | 'full') => {
    setStaffPerms({ ...PRESET_PERMISSIONS[preset] });
  };

  const toggleMemberPerm = async (m: StaffMember, key: keyof StaffPermissions) => {
    const base: StaffPermissions = {
      ...PRESET_PERMISSIONS.cashier,
      ...(m.permissions || {}),
      canDelete: m.permissions?.canDelete ?? m.canDelete === true,
      canViewHistory: m.permissions?.canViewHistory ?? false,
    };
    const nextPerms: StaffPermissions = { ...base, [key]: !base[key] };
    try {
      await onSaveStaff({
        ...m,
        role: 'staff',
        canDelete: nextPerms.canDelete,
        permissions: nextPerms,
      });
      onNotify(t.saved, 'ok');
    } catch (err: unknown) {
      onNotify(err instanceof Error ? err.message : String(err), 'err');
    }
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    setStaffFormError('');
    setStaffFormSuccess('');
    const cleanUser = normalizeUsername(staffUsername);
    if (!cleanUser || cleanUser.length < 2) {
      setStaffFormError(
        lang === 'en'
          ? 'Username must be at least 2 English letters or digits (e.g. choman or user1).'
          : lang === 'ar'
            ? 'اسم المستخدم يجب أن يكون حرفين إنجليزيين أو رقمين على الأقل (مثلاً: choman).'
            : 'یوزەرنەیم دەبێت لایکەم ٢ پیتی ئینگلیزی یان ژمارە بێت (بۆ نموونە: choman). ناوی کوردی لە خانەی «ناوی کارمەند» بنووسە.'
      );
      return;
    }
    if (!staffUid.trim() && !staffPassword.trim()) {
      setStaffFormError(
        lang === 'en'
          ? 'Enter a password for this account.'
          : lang === 'ar'
            ? 'أدخل كلمة المرور لهذا الحساب.'
            : 'تکایە پاسۆردێک بۆ ئەم ئەکاونتە بنووسە (بۆ نموونە: 123 یان زیاتر).'
      );
      return;
    }

    setCreatingStaff(true);
    try {
      let member: StaffMember;
      const perms = { ...staffPerms };
      if (staffUid.trim()) {
        member = {
          uid: staffUid.trim(),
          username: cleanUser,
          email: `${cleanUser}@items.ayoubi.site`,
          name: staffName.trim() || cleanUser,
          role: 'staff',
          active: true,
          canDelete: perms.canDelete,
          permissions: perms,
          createdAt: Date.now(),
        };
      } else {
        member = await createStaffAccount({
          name: staffName.trim() || cleanUser,
          username: cleanUser,
          password: staffPassword,
          role: 'staff',
          permissions: perms,
        });
      }
      await onSaveStaff(member);
      setStaffFormSuccess(
        lang === 'en'
          ? `Account created! Login with username: ${cleanUser}`
          : lang === 'ar'
            ? `تم إنشاء الحساب! ادخل باسم المستخدم: ${cleanUser}`
            : `ئەکاونتەکە بە سەرکەوتوویی دروستکرا! دەتوانێت بە یوزەرنەیم «${cleanUser}» و ئەو پاسۆردە بچێتە ژوورەوە.`
      );
      setStaffName('');
      setStaffUsername('');
      setStaffPassword('');
      setStaffUid('');
      setStaffPerms({ ...PRESET_PERMISSIONS.cashier });
      onNotify(t.saved, 'ok');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      let friendly = msg;
      if (msg.includes('email-already-in-use')) {
        friendly =
          lang === 'en'
            ? 'This username already exists. Choose a different username.'
            : lang === 'ar'
              ? 'اسم المستخدم موجود مسبقاً، اختر اسماً آخر.'
              : 'ئەم یوزەرنەیمە پێشتر دروستکراوە، تکایە ناوێکی تر هەڵبژێرە.';
      } else if (msg.includes('operation-not-allowed')) {
        friendly =
          lang === 'en'
            ? 'Enable Email/Password sign-in in Firebase Console -> Authentication -> Sign-in method.'
            : 'تکایە لە Firebase Console → Authentication → Sign-in method بەشی Email/Password چالاک بکە.';
      } else if (msg.toLowerCase().includes('permission') || msg.includes('PERMISSION_DENIED')) {
        friendly =
          lang === 'en'
            ? 'Database rules denied writing staff. Publish items-database.rules.json in Firebase Console.'
            : 'ڕێساکانی داتابەیس ڕێگەیان نەدا کارمەندەکە پاشەکەوت بکرێت. تکایە items-database.rules.json لە Firebase Console بڵاوبکەرەوە.';
      }
      setStaffFormError(friendly);
      onNotify(friendly, 'err');
    } finally {
      setCreatingStaff(false);
    }
  };

  const handleBackupDownload = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'ayoubi-item-finder',
      records: items,
      companyLocations,
      warehouses,
      settings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ayoubi-items-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleBackupUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await onRestoreBackup(parsed);
      onNotify(t.saved, 'ok');
    } catch {
      onNotify(lang === 'en' ? 'Invalid JSON backup file' : 'فایلی JSON هەڵەیە', 'err');
    } finally {
      e.target.value = '';
    }
  };

  const handleExcelFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const rows = await parseExcelImportFile(file);
      if (rows.length === 0) {
        onNotify(t.noResults, 'warn');
      } else {
        setExcelPreview(rows);
      }
    } catch {
      onNotify(lang === 'en' ? 'Could not read Excel file' : 'نەتوانرا فایلی Excel بخوێندرێتەوە', 'err');
    } finally {
      e.target.value = '';
    }
  };

  const confirmExcelImport = async () => {
    if (!excelPreview) return;
    const newItems = buildItemsFromImport(excelPreview, warehouses, user.uid, user.name);
    await onImportItems(newItems);
    setExcelPreview(null);
    onNotify(`${newItems.length} ${t.saved}`, 'ok');
  };

  const toggleLogSelect = (id: string) => {
    setSelectedLogIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const permList: Array<[keyof StaffPermissions, string]> = [
    ['canSearch', t.permSearch],
    ['canEntry', t.permEntry],
    ['canEdit', t.permEdit],
    ['canDelete', t.canDelete],
    ['canPrint', t.permPrint],
    ['canViewAlerts', t.permAlerts],
    ['canViewHistory', t.permHistory],
  ];

  const subTabs: Array<readonly ['prefs' | 'warehouses' | 'staff' | 'history' | 'backup', string, React.ComponentType<{ size?: string | number }>]> = [
    ['prefs', t.tabPrefs, Settings],
    ...(isRootAdmin ? [['warehouses', t.tabWarehouses, WarehouseIcon] as const] : []),
    ...(isRootAdmin ? [['staff', t.tabStaff, Users] as const] : []),
    ...(canViewHistory ? [['history', t.tabHistory, History] as const] : []),
    ['backup', t.tabBackup, DatabaseBackup],
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Sub-navigation */}
      <div className="if-panel glass" style={{ padding: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {subTabs.map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              className={`if-btn if-btn-sm ${subTab === key ? 'if-btn-primary' : 'if-btn-glass'}`}
              onClick={() => setSubTab(key)}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Preferences */}
      {subTab === 'prefs' && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, paddingBottom: 14, borderBottom: '1px solid var(--divider)' }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{user.name}</div>
              <div className="if-meta-line">
                <span>{user.username ? `@${user.username}` : user.email}</span>
                <span>·</span>
                <span style={{ color: 'var(--accent-ink)', fontWeight: 700 }}>{isRootAdmin ? t.roleAdmin : t.roleStaff}</span>
              </div>
            </div>
            <button type="button" className="if-btn if-btn-danger if-btn-sm" onClick={onSignOut}>
              <LogOut size={15} />
              {t.signOut}
            </button>
          </div>

          <div className="if-grid-2">
            <label className="if-field">
              <span className="if-label">{t.language}</span>
              <div className="if-segmented cols-3">
                {(['ku', 'ar', 'en'] as Lang[]).map((l) => (
                  <button key={l} type="button" className={`if-seg-btn ${lang === l ? 'active' : ''}`} onClick={() => setLang(l)}>
                    {l === 'ku' ? 'کوردی' : l === 'ar' ? 'العربية' : 'English'}
                  </button>
                ))}
              </div>
            </label>

            <div className="if-field">
              <span className="if-label">{t.theme}</span>
              <div className="if-segmented cols-2">
                <button type="button" className={`if-seg-btn ${theme === 'light' ? 'active' : ''}`} onClick={() => theme !== 'light' && toggleTheme()}>
                  <Sun size={15} />
                  {t.themeLight}
                </button>
                <button type="button" className={`if-seg-btn ${theme === 'dark' ? 'active' : ''}`} onClick={() => theme !== 'dark' && toggleTheme()}>
                  <Moon size={15} />
                  {t.themeDark}
                </button>
              </div>
            </div>

            <label className="if-field">
              <span className="if-label">{t.businessName}</span>
              <input
                type="text"
                className="if-input"
                value={settings.businessName}
                onChange={(e) => onUpdateSettings({ ...settings, businessName: e.target.value })}
                disabled={!isRootAdmin}
              />
            </label>

            <label className="if-field">
              <span className="if-label">{t.expiryWarnDays}</span>
              <input
                type="number"
                min={1}
                max={365}
                className="if-input tabular"
                value={settings.expiryWarnDays}
                onChange={(e) => onUpdateSettings({ ...settings, expiryWarnDays: Math.max(1, Number(e.target.value) || 90) })}
                disabled={!isRootAdmin}
              />
            </label>

            <label className="if-field">
              <span className="if-label">{t.lowStockThreshold}</span>
              <input
                type="number"
                min={0}
                max={10000}
                className="if-input tabular"
                value={settings.lowStockThreshold}
                onChange={(e) => onUpdateSettings({ ...settings, lowStockThreshold: Math.max(0, Number(e.target.value) || 0) })}
                disabled={!isRootAdmin}
              />
            </label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{t.soundFeedback}</span>
              <button
                type="button"
                className={`if-toggle ${settings.soundEnabled ? 'on' : ''}`}
                onClick={() => onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{t.vibrateFeedback}</span>
              <button
                type="button"
                className={`if-toggle ${settings.vibrateEnabled ? 'on' : ''}`}
                onClick={() => onUpdateSettings({ ...settings, vibrateEnabled: !settings.vibrateEnabled })}
              />
            </div>
            {isRootAdmin && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{t.historyEnabledLabel}</span>
                <button
                  type="button"
                  className={`if-toggle ${settings.historyEnabled !== false ? 'on' : ''}`}
                  onClick={() => onUpdateSettings({ ...settings, historyEnabled: !(settings.historyEnabled !== false) })}
                />
              </div>
            )}
          </div>

          {pwaInstall && !pwaInstall.isInstalled && (pwaInstall.isInstallable || pwaInstall.isIOS) && (
            <div style={{ paddingTop: 12, borderTop: '1px solid var(--divider)' }}>
              <button
                type="button"
                className="if-btn if-btn-primary"
                onClick={async () => {
                  const ok = await pwaInstall.install();
                  if (!ok && pwaInstall.isIOS) {
                    if (onOpenInstallGuide) onOpenInstallGuide();
                    else setShowIosGuide(true);
                  }
                }}
              >
                <Smartphone size={17} />
                {t.installApp}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Warehouses (Primary Admin Email ONLY) */}
      {subTab === 'warehouses' && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {!isRootAdmin ? (
            <div style={{ color: 'var(--warn)', fontSize: '0.86rem', fontWeight: 600 }}>{t.adminOnlyNote}</div>
          ) : (
            <>
              <form onSubmit={handleAddWarehouse} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'end' }}>
                <label className="if-field" style={{ flex: '1 1 200px' }}>
                  <span className="if-label">{t.warehouseName}</span>
                  <input type="text" className="if-input" value={whName} onChange={(e) => setWhName(e.target.value)} required />
                </label>
                <label className="if-field" style={{ width: 110 }}>
                  <span className="if-label">{t.warehouseCode}</span>
                  <input type="text" className="if-input tabular" value={whCode} onChange={(e) => setWhCode(e.target.value)} dir="ltr" />
                </label>
                <button type="submit" className="if-btn if-btn-primary">
                  <Plus size={16} />
                  {t.addWarehouse}
                </button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {warehouses.map((w) => (
                  <div
                    key={w.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 14px',
                      borderRadius: 12,
                      background: 'var(--glass-bg-subtle)',
                      border: '1px solid var(--glass-border)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800 }}>{w.name}</div>
                      {w.code && <div className="if-meta-line tabular">{w.code}</div>}
                    </div>
                    {warehouses.length > 1 && (
                      <button type="button" className="if-btn if-btn-danger if-btn-sm" onClick={() => onDeleteWarehouse(w.id)}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Staff & Roles (Primary Admin Email ONLY) */}
      {subTab === 'staff' && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {!isRootAdmin ? (
            <div style={{ color: 'var(--warn)', fontSize: '0.88rem', fontWeight: 600 }}>{t.adminOnlyNote}</div>
          ) : (
            <>
              <form onSubmit={handleAddStaff} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {staffFormError && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 12, background: 'var(--danger-soft)', color: 'var(--danger)', fontSize: '0.85rem', fontWeight: 700, lineHeight: 1.5 }}>
                    <AlertTriangle size={17} style={{ flexShrink: 0 }} />
                    <span>{staffFormError}</span>
                  </div>
                )}
                {staffFormSuccess && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 12, background: 'var(--ok-soft)', color: 'var(--ok)', fontSize: '0.85rem', fontWeight: 700, lineHeight: 1.5 }}>
                    <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
                    <span>{staffFormSuccess}</span>
                  </div>
                )}

                <div className="if-grid-2">
                  <label className="if-field">
                    <span className="if-label">{t.staffUsername}</span>
                    <input
                      type="text"
                      className="if-input tabular"
                      value={staffUsername}
                      onChange={(e) => setStaffUsername(e.target.value)}
                      placeholder="choman"
                      autoCapitalize="none"
                      dir="ltr"
                      required
                    />
                  </label>
                  <label className="if-field">
                    <span className="if-label">{t.staffPassword}</span>
                    <input
                      type="text"
                      className="if-input tabular"
                      value={staffPassword}
                      onChange={(e) => setStaffPassword(e.target.value)}
                      placeholder="123"
                      autoComplete="new-password"
                      dir="ltr"
                    />
                  </label>
                  <label className="if-field">
                    <span className="if-label">{t.staffName}</span>
                    <input
                      type="text"
                      className="if-input"
                      value={staffName}
                      onChange={(e) => setStaffName(e.target.value)}
                      placeholder="چۆمان"
                    />
                  </label>
                  <label className="if-field">
                    <span className="if-label">{t.staffUid}</span>
                    <input
                      type="text"
                      className="if-input tabular"
                      value={staffUid}
                      onChange={(e) => setStaffUid(e.target.value)}
                      dir="ltr"
                    />
                  </label>
                </div>

                {/* Role Presets: Search Only, Entry+Search, Cashier, Full Role */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  <button type="button" className="if-btn if-btn-glass if-btn-sm" onClick={() => applyPreset('viewer')}>{t.presetViewer}</button>
                  <button type="button" className="if-btn if-btn-glass if-btn-sm" onClick={() => applyPreset('entry')}>{t.presetEntry}</button>
                  <button type="button" className="if-btn if-btn-glass if-btn-sm" onClick={() => applyPreset('cashier')}>{t.presetCashier}</button>
                  <button type="button" className="if-btn if-btn-glass if-btn-sm" onClick={() => applyPreset('full')}>{t.presetFull}</button>
                </div>

                {/* Granular Permission Switches */}
                <div className="if-switch-row">
                  {permList.map(([pk, pl]) => (
                    <button
                      key={pk}
                      type="button"
                      className={`if-switch-btn ${staffPerms[pk] ? 'on' : ''}`}
                      onClick={() => setStaffPerms((prev) => ({ ...prev, [pk]: !prev[pk] }))}
                    >
                      {pl}
                    </button>
                  ))}
                </div>

                <div>
                  <button type="submit" className="if-btn if-btn-primary" disabled={creatingStaff}>
                    <Plus size={16} />
                    {creatingStaff ? '...' : t.addStaff}
                  </button>
                </div>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {staff.map((m) => {
                  const mp: StaffPermissions = {
                    ...PRESET_PERMISSIONS.cashier,
                    ...(m.permissions || {}),
                    canDelete: m.permissions?.canDelete ?? m.canDelete === true,
                    canViewHistory: m.permissions?.canViewHistory ?? false,
                  };
                  return (
                    <div
                      key={m.uid}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                        padding: '12px 14px',
                        borderRadius: 12,
                        background: 'var(--glass-bg-subtle)',
                        border: '1px solid var(--glass-border)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                        <div>
                          <div style={{ fontWeight: 800 }}>{m.name}</div>
                          <div className="if-meta-line">
                            <span className="tabular" style={{ fontWeight: 700, color: 'var(--accent-ink)' }}>
                              @{m.username || m.email.replace('@items.ayoubi.site', '')}
                            </span>
                            <span>·</span>
                            <span className={m.active ? 'if-state-ok' : 'if-state-expired'}>{m.active ? t.active : t.inactive}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="if-btn if-btn-glass if-btn-sm"
                            onClick={() => onSaveStaff({ ...m, active: !m.active })}
                          >
                            {m.active ? t.inactive : t.active}
                          </button>
                          <button type="button" className="if-btn if-btn-danger if-btn-sm" onClick={() => onDeleteStaff(m.uid)}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="if-switch-row">
                        {permList.map(([pk, pl]) => (
                          <button
                            key={pk}
                            type="button"
                            className={`if-switch-btn ${mp[pk] ? 'on' : ''}`}
                            style={{ minHeight: 30, padding: '4px 10px', fontSize: '0.75rem' }}
                            onClick={() => toggleMemberPerm(m, pk)}
                          >
                            {pl}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* Smart Audit History (Root Admin & Full-Role users with canViewHistory) */}
      {subTab === 'history' && canViewHistory && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {isRootAdmin && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, paddingBottom: 12, borderBottom: '1px solid var(--divider)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className={`if-toggle ${settings.historyEnabled !== false ? 'on' : ''}`}
                  onClick={() => onUpdateSettings({ ...settings, historyEnabled: !(settings.historyEnabled !== false) })}
                  aria-label={t.historyEnabledLabel}
                />
                <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{t.historyEnabledLabel}</span>
              </div>

              {history.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                  <button
                    type="button"
                    className="if-btn if-btn-glass if-btn-sm"
                    onClick={() => {
                      if (selectedLogIds.size === history.length) setSelectedLogIds(new Set());
                      else setSelectedLogIds(new Set(history.map((h) => h.id)));
                    }}
                  >
                    <CheckSquare size={14} />
                    {selectedLogIds.size > 0 ? `${selectedLogIds.size} ${t.selected}` : t.selectAll}
                  </button>

                  {selectedLogIds.size > 0 && (
                    <button
                      type="button"
                      className="if-btn if-btn-danger if-btn-sm"
                      onClick={async () => {
                        await onDeleteHistoryEntries(Array.from(selectedLogIds));
                        setSelectedLogIds(new Set());
                        onNotify(t.delete, 'warn');
                      }}
                    >
                      <Trash2 size={14} />
                      {t.deleteSelected} ({selectedLogIds.size})
                    </button>
                  )}

                  {confirmClearAll ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <button
                        type="button"
                        className="if-btn if-btn-danger if-btn-sm"
                        onClick={async () => {
                          await onClearAllHistory();
                          setSelectedLogIds(new Set());
                          setConfirmClearAll(false);
                          onNotify(t.delete, 'warn');
                        }}
                      >
                        {t.clearAllHistory}
                      </button>
                      <button type="button" className="if-btn if-btn-ghost if-btn-sm" onClick={() => setConfirmClearAll(false)}>
                        {t.cancel}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="if-btn if-btn-danger if-btn-sm"
                      onClick={() => setConfirmClearAll(true)}
                    >
                      <Trash2 size={14} />
                      {t.clearAllHistory}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {history.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>{t.historyEmpty}</div>
          ) : (
            history.slice(0, 200).map((h) => {
              const tone = getActionTone(h.action);
              const isSel = selectedLogIds.has(h.id);
              return (
                <div
                  key={h.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: isSel ? 'var(--accent-soft)' : 'var(--glass-bg-subtle)',
                    border: `1px solid ${isSel ? 'var(--accent-bright)' : 'var(--glass-border)'}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      {isRootAdmin && (
                        <button
                          type="button"
                          onClick={() => toggleLogSelect(h.id)}
                          style={{ color: isSel ? 'var(--accent)' : 'var(--text-muted)', display: 'flex', padding: 2 }}
                        >
                          {isSel ? <CheckSquare size={18} /> : <Square size={18} />}
                        </button>
                      )}
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: 999,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          background: tone.bg,
                          color: tone.color,
                        }}
                      >
                        {getActionLabel(h.action, t)}
                      </span>
                      <span style={{ fontWeight: 800, fontSize: '0.92rem' }}>{h.targetName}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="if-meta-line">
                        <span style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                          {h.actorName}
                          {h.actorUsername ? ` (@${h.actorUsername})` : ''}
                        </span>
                        <span>·</span>
                        <span className="tabular">{formatDateTime(h.timestamp, lang)}</span>
                      </div>
                      {isRootAdmin && (
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteHistoryEntries([h.id]);
                            setSelectedLogIds((prev) => {
                              const next = new Set(prev);
                              next.delete(h.id);
                              return next;
                            });
                          }}
                          style={{ color: 'var(--danger)', display: 'flex', padding: 4 }}
                          title={t.delete}
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </div>

                  {h.changes && h.changes.length > 0 ? (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                      {h.changes.map((c, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.8rem',
                            padding: '3px 9px',
                            borderRadius: 8,
                            background: 'var(--input-bg)',
                            border: '1px solid var(--glass-border)',
                          }}
                        >
                          <strong>{c.field}:</strong> <span style={{ color: 'var(--danger)', opacity: 0.9 }}>{c.from}</span> → <span style={{ color: 'var(--ok)', fontWeight: 800 }}>{c.to}</span>
                        </span>
                      ))}
                    </div>
                  ) : h.summary ? (
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{h.summary}</div>
                  ) : null}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Backup & Excel */}
      {subTab === 'backup' && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{t.backupHint}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="if-btn if-btn-primary" onClick={() => exportItemsToExcel(items, companyLocations, lang)}>
              <FileSpreadsheet size={17} />
              {t.exportExcel}
            </button>
            <label className="if-btn if-btn-glass" style={{ cursor: 'pointer' }}>
              <Upload size={17} />
              {t.importExcel}
              <input type="file" accept=".xlsx,.xls,.csv" onChange={handleExcelFile} style={{ display: 'none' }} />
            </label>
            <button type="button" className="if-btn if-btn-glass" onClick={handleBackupDownload}>
              <Download size={17} />
              {t.exportBackup}
            </button>
            {isRootAdmin && (
              <label className="if-btn if-btn-glass" style={{ cursor: 'pointer' }}>
                <Upload size={17} />
                {t.importBackup}
                <input type="file" accept="application/json" onChange={handleBackupUpload} style={{ display: 'none' }} />
              </label>
            )}
          </div>
        </div>
      )}

      {/* Excel Import Preview Modal */}
      {excelPreview && (
        <div className="if-modal-backdrop" onClick={() => setExcelPreview(null)}>
          <div className="if-modal wide" onClick={(e) => e.stopPropagation()}>
            <div className="if-modal-head">
              <h2 className="if-modal-title">{t.importPreviewTitle} ({excelPreview.length} {t.importRowsCount})</h2>
            </div>
            <div className="if-modal-body">
              <div className="if-table-wrap">
                <table className="if-table">
                  <thead>
                    <tr>
                      <th>{t.itemName}</th>
                      <th>{t.company}</th>
                      <th>{t.locationType}</th>
                      <th>{t.locationNumber}</th>
                      <th>{t.barcode}</th>
                      <th>{t.quantity}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {excelPreview.slice(0, 25).map((r, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 700 }}>{r.name}</td>
                        <td>{r.company || '—'}</td>
                        <td>{r.type === 'skip' ? t.skip : t.shelf}</td>
                        <td className="tabular">{r.number}</td>
                        <td className="tabular">{r.barcode || '—'}</td>
                        <td className="tabular">{r.quantity ?? '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="if-modal-foot">
              <button type="button" className="if-btn if-btn-glass" onClick={() => setExcelPreview(null)}>{t.cancel}</button>
              <button type="button" className="if-btn if-btn-primary" onClick={confirmExcelImport}>{t.importConfirm}</button>
            </div>
          </div>
        </div>
      )}

      {showIosGuide && (
        <div className="if-modal-backdrop" onClick={() => setShowIosGuide(false)}>
          <div className="if-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420 }}>
            <div className="if-modal-head">
              <h2 className="if-modal-title">{t.iosInstallTitle}</h2>
            </div>
            <div className="if-modal-body">
              <p style={{ margin: 0, lineHeight: 1.7 }}>{t.iosInstallDesc}</p>
            </div>
            <div className="if-modal-foot">
              <button type="button" className="if-btn if-btn-primary" onClick={() => setShowIosGuide(false)}>{t.close}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
