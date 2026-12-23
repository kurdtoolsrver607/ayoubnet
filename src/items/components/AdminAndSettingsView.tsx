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
} from 'lucide-react';
import type { Dict } from '../i18n';
import type {
  AppSettings,
  AuthUserProfile,
  CompanyLocation,
  HistoryEntry,
  ItemRecord,
  Lang,
  StaffMember,
  StaffPermissions,
  ThemeMode,
  UserRole,
  Warehouse,
} from '../types';
import { FULL_PERMISSIONS, PRESET_PERMISSIONS } from '../types';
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
  initialSubTab?: 'prefs' | 'warehouses' | 'staff' | 'history' | 'backup';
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
  onImportItems,
  onRestoreBackup,
  onSignOut,
  onNotify,
  pwaInstall,
  initialSubTab,
}) => {
  const [subTab, setSubTab] = useState<'prefs' | 'warehouses' | 'staff' | 'history' | 'backup'>(initialSubTab || 'prefs');
  const isAdmin = user.role === 'admin';

  // Warehouses state
  const [whName, setWhName] = useState('');
  const [whCode, setWhCode] = useState('');

  // Staff state (username + password only required!)
  const [staffName, setStaffName] = useState('');
  const [staffUsername, setStaffUsername] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffUid, setStaffUid] = useState('');
  const [staffRole, setStaffRole] = useState<UserRole>('staff');
  const [staffPerms, setStaffPerms] = useState<StaffPermissions>({ ...PRESET_PERMISSIONS.cashier });
  const [creatingStaff, setCreatingStaff] = useState(false);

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
    setStaffRole(preset === 'full' ? 'admin' : 'staff');
    setStaffPerms({ ...PRESET_PERMISSIONS[preset] });
  };

  const toggleMemberPerm = (m: StaffMember, key: keyof StaffPermissions) => {
    const base: StaffPermissions = m.permissions
      ? { ...m.permissions }
      : { ...PRESET_PERMISSIONS.cashier, canDelete: m.canDelete === true };
    const nextPerms: StaffPermissions = { ...base, [key]: !base[key] };
    onSaveStaff({
      ...m,
      canDelete: nextPerms.canDelete,
      permissions: nextPerms,
    });
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = normalizeUsername(staffUsername);
    if (!cleanUser || cleanUser.length < 3) {
      onNotify(lang === 'en' ? 'Username must be at least 3 English letters/digits.' : 'یوزەرنەیم دەبێت لایکەم 3 پیتی ئینگلیزی یان ژمارە بێت.', 'warn');
      return;
    }
    setCreatingStaff(true);
    try {
      let member: StaffMember;
      const isAdminRole = staffRole === 'admin';
      const perms = isAdminRole ? { ...FULL_PERMISSIONS } : { ...staffPerms };
      if (staffUid.trim()) {
        member = {
          uid: staffUid.trim(),
          username: cleanUser,
          email: `${cleanUser}@items.ayoubi.site`,
          name: staffName.trim() || cleanUser,
          role: staffRole,
          active: true,
          canDelete: isAdminRole || perms.canDelete,
          permissions: perms,
          createdAt: Date.now(),
        };
      } else {
        if (staffPassword.length < 6) {
          onNotify(t.staffPassword, 'warn');
          return;
        }
        member = await createStaffAccount({
          name: staffName.trim() || cleanUser,
          username: cleanUser,
          password: staffPassword,
          role: staffRole,
          permissions: perms,
        });
      }
      await onSaveStaff(member);
      setStaffName('');
      setStaffUsername('');
      setStaffPassword('');
      setStaffUid('');
      setStaffRole('staff');
      setStaffPerms({ ...PRESET_PERMISSIONS.cashier });
      onNotify(t.saved, 'ok');
    } catch (err: unknown) {
      onNotify(err instanceof Error ? err.message : String(err), 'err');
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Sub-navigation */}
      <div className="if-panel glass" style={{ padding: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {([
            ['prefs', t.tabPrefs, Settings],
            ['warehouses', t.tabWarehouses, WarehouseIcon],
            ['staff', t.tabStaff, Users],
            ['history', t.tabHistory, History],
            ['backup', t.tabBackup, DatabaseBackup],
          ] as const).map(([key, label, Icon]) => (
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
                <span>{user.email}</span>
                <span>·</span>
                <span style={{ color: 'var(--accent-ink)', fontWeight: 700 }}>{isAdmin ? t.roleAdmin : t.roleStaff}</span>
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
                disabled={!isAdmin}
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
                disabled={!isAdmin}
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
                disabled={!isAdmin}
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
          </div>

          {pwaInstall && !pwaInstall.isInstalled && (pwaInstall.isInstallable || pwaInstall.isIOS) && (
            <div style={{ paddingTop: 12, borderTop: '1px solid var(--divider)' }}>
              <button
                type="button"
                className="if-btn if-btn-primary"
                onClick={() => {
                  if (pwaInstall.isInstallable) pwaInstall.install();
                  else setShowIosGuide(true);
                }}
              >
                <Smartphone size={17} />
                {t.installApp}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Warehouses */}
      {subTab === 'warehouses' && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {!isAdmin && <div style={{ color: 'var(--warn)', fontSize: '0.86rem', fontWeight: 600 }}>{t.adminOnlyNote}</div>}

          {isAdmin && (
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
          )}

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
                {isAdmin && warehouses.length > 1 && (
                  <button type="button" className="if-btn if-btn-danger if-btn-sm" onClick={() => onDeleteWarehouse(w.id)}>
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Staff & RBAC */}
      {subTab === 'staff' && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {!isAdmin ? (
            <div style={{ color: 'var(--warn)', fontSize: '0.88rem', fontWeight: 600 }}>{t.adminOnlyNote}</div>
          ) : (
            <>
              <form onSubmit={handleAddStaff} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="if-grid-2">
                  <label className="if-field">
                    <span className="if-label">{t.staffUsername}</span>
                    <input
                      type="text"
                      className="if-input tabular"
                      value={staffUsername}
                      onChange={(e) => setStaffUsername(e.target.value)}
                      placeholder="ahmad"
                      autoCapitalize="none"
                      dir="ltr"
                      required
                    />
                  </label>
                  <label className="if-field">
                    <span className="if-label">{t.staffPassword}</span>
                    <input
                      type="password"
                      className="if-input"
                      value={staffPassword}
                      onChange={(e) => setStaffPassword(e.target.value)}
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
                      placeholder={staffUsername || ''}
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
                  {([
                    ['canSearch', t.permSearch],
                    ['canEntry', t.permEntry],
                    ['canEdit', t.permEdit],
                    ['canDelete', t.canDelete],
                    ['canPrint', t.permPrint],
                    ['canViewAlerts', t.permAlerts],
                  ] as Array<[keyof StaffPermissions, string]>).map(([pk, pl]) => (
                    <button
                      key={pk}
                      type="button"
                      className={`if-switch-btn ${staffRole === 'admin' || staffPerms[pk] ? 'on' : ''}`}
                      onClick={() => {
                        if (staffRole === 'admin') return;
                        setStaffPerms((prev) => ({ ...prev, [pk]: !prev[pk] }));
                      }}
                    >
                      {pl}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                  <div className="if-segmented cols-2" style={{ width: 210 }}>
                    <button type="button" className={`if-seg-btn ${staffRole === 'staff' ? 'active' : ''}`} onClick={() => setStaffRole('staff')}>{t.roleStaff}</button>
                    <button type="button" className={`if-seg-btn ${staffRole === 'admin' ? 'active' : ''}`} onClick={() => { setStaffRole('admin'); setStaffPerms({ ...FULL_PERMISSIONS }); }}>{t.roleAdmin}</button>
                  </div>
                  <button type="submit" className="if-btn if-btn-primary" disabled={creatingStaff}>
                    <Plus size={16} />
                    {creatingStaff ? '...' : t.addStaff}
                  </button>
                </div>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {staff.map((m) => {
                  const mp: StaffPermissions = m.role === 'admin'
                    ? FULL_PERMISSIONS
                    : { ...PRESET_PERMISSIONS.cashier, ...(m.permissions || {}), canDelete: m.permissions?.canDelete ?? m.canDelete === true };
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
                            <span>{m.role === 'admin' ? t.roleAdmin : t.roleStaff}</span>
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

                      {m.role !== 'admin' && (
                        <div className="if-switch-row">
                          {([
                            ['canSearch', t.permSearch],
                            ['canEntry', t.permEntry],
                            ['canEdit', t.permEdit],
                            ['canDelete', t.canDelete],
                            ['canPrint', t.permPrint],
                            ['canViewAlerts', t.permAlerts],
                          ] as Array<[keyof StaffPermissions, string]>).map(([pk, pl]) => (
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
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* History */}
      {subTab === 'history' && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {history.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>{t.historyEmpty}</div>
          ) : (
            history.slice(0, 120).map((h) => (
              <div
                key={h.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                  padding: '10px 12px',
                  borderRadius: 12,
                  background: 'var(--glass-bg-subtle)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{h.targetName}</div>
                  <div className="if-meta-line">
                    <span>{h.action}</span>
                    <span>·</span>
                    <span>{h.summary}</span>
                  </div>
                </div>
                <div className="if-meta-line">
                  <span>{h.actorName}</span>
                  <span>·</span>
                  <span className="tabular">{formatDateTime(h.timestamp, lang)}</span>
                </div>
              </div>
            ))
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
            {isAdmin && (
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
