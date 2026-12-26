import React, { useMemo, useState } from 'react';
import {
  Ban,
  CheckCircle2,
  Edit3,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import type { DrugsStrings } from '../i18n';
import {
  ALL_PERMISSION_KEYS,
  ROLE_DEFINITIONS,
  ROLE_MAP,
  type ActiveSession,
  type AuthUserProfile,
  type RolePermissions,
  type StaffMember,
  type StaffRoleId,
} from '../types';
import {
  createStaffAccount,
  deleteStaffRecord,
  normalizeUsername,
  recordAudit,
  revokeStaffSession,
  setStaffBlocked,
  updateStaffMember,
} from '../firebaseDrugs';

interface UsersViewProps {
  t: DrugsStrings;
  profile: AuthUserProfile;
  staff: StaffMember[];
  sessions: ActiveSession[];
  showToast: (msg: string) => void;
}

const PERM_LABEL_MAP: Record<keyof RolePermissions, keyof DrugsStrings> = {
  canLaunchWorkspace: 'permCanLaunchWorkspace',
  canEmbeddedView: 'permCanEmbeddedView',
  canSales: 'permCanSales',
  canInventory: 'permCanInventory',
  canPurchasing: 'permCanPurchasing',
  canFinance: 'permCanFinance',
  canReports: 'permCanReports',
  canExport: 'permCanExport',
  canViewAudit: 'permCanViewAudit',
  canManageSessions: 'permCanManageSessions',
};

function formatDateTime(ts?: number): string {
  if (!ts) return '';
  try {
    return new Date(ts).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export const UsersView: React.FC<UsersViewProps> = ({
  t,
  profile,
  staff,
  sessions,
  showToast,
}) => {
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | StaffRoleId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'blocked'>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<StaffMember | null>(null);
  const [saving, setSaving] = useState(false);
  const [formErr, setFormErr] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [role, setRole] = useState<StaffRoleId>('cashier');
  const [perms, setPerms] = useState<RolePermissions>({ ...ROLE_MAP.cashier.defaultPermissions });
  const [shiftStart, setShiftStart] = useState('');
  const [shiftEnd, setShiftEnd] = useState('');

  const [blockTarget, setBlockTarget] = useState<StaffMember | null>(null);
  const [blockReason, setBlockReason] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<StaffMember | null>(null);

  const onlineUids = useMemo(() => {
    const cutoff = Date.now() - 5 * 60 * 1000;
    const s = new Set<string>();
    sessions.forEach((sess) => {
      if (!sess.revoked && sess.lastSeenAt >= cutoff) s.add(sess.uid);
    });
    return s;
  }, [sessions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return staff.filter((m) => {
      if (roleFilter !== 'all' && m.role !== roleFilter) return false;
      if (statusFilter === 'active' && m.active !== true) return false;
      if (statusFilter === 'blocked' && m.active === true) return false;
      if (!q) return true;
      const roleLabel = ROLE_MAP[m.role] ? String(t[ROLE_MAP[m.role].labelKey]) : m.role;
      return (
        (m.name || '').toLowerCase().includes(q) ||
        (m.username || '').toLowerCase().includes(q) ||
        (m.phone || '').toLowerCase().includes(q) ||
        roleLabel.toLowerCase().includes(q)
      );
    });
  }, [staff, query, roleFilter, statusFilter, t]);

  const openCreate = () => {
    setEditing(null);
    setFullName('');
    setUsername('');
    setPassword('');
    setPhone('');
    setNote('');
    setRole('cashier');
    setPerms({ ...ROLE_MAP.cashier.defaultPermissions });
    setShiftStart('');
    setShiftEnd('');
    setFormErr(null);
    setModalOpen(true);
  };

  const openEdit = (m: StaffMember) => {
    setEditing(m);
    setFullName(m.name || '');
    setUsername(m.username || '');
    setPassword('');
    setPhone(m.phone || '');
    setNote(m.note || '');
    const safeRole: StaffRoleId = ROLE_MAP[m.role] ? m.role : 'viewer';
    setRole(safeRole);
    setPerms({ ...ROLE_MAP[safeRole].defaultPermissions, ...(m.permissions || {}) });
    setShiftStart(m.shiftStartHour === null || m.shiftStartHour === undefined ? '' : String(m.shiftStartHour));
    setShiftEnd(m.shiftEndHour === null || m.shiftEndHour === undefined ? '' : String(m.shiftEndHour));
    setFormErr(null);
    setModalOpen(true);
  };

  const handleRoleChange = (nextRole: StaffRoleId) => {
    setRole(nextRole);
    setPerms({ ...ROLE_MAP[nextRole].defaultPermissions });
  };

  const togglePerm = (key: keyof RolePermissions) => {
    setPerms((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const parseHour = (val: string): number | null => {
    if (val.trim() === '') return null;
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0 || n > 23) return null;
    return Math.floor(n);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.isRootAdmin) return;
    setFormErr(null);
    setSaving(true);
    try {
      const sStart = parseHour(shiftStart);
      const sEnd = parseHour(shiftEnd);

      if (editing) {
        await updateStaffMember({
          ...editing,
          name: fullName.trim() || editing.username,
          phone: phone.trim(),
          note: note.trim(),
          role,
          permissions: perms,
          shiftStartHour: sStart,
          shiftEndHour: sEnd,
        });
        await recordAudit(profile, 'user_update', {
          targetName: fullName.trim() || editing.username,
          detail: String(t[ROLE_MAP[role].labelKey]),
        });
        showToast(t.userUpdatedOk);
      } else {
        const cleanU = normalizeUsername(username);
        if (!cleanU || cleanU.length < 2) {
          setFormErr(t.usernameHint);
          setSaving(false);
          return;
        }
        const exists = staff.some((s) => s.username === cleanU);
        if (exists) {
          setFormErr('Username already exists.');
          setSaving(false);
          return;
        }
        if (password.length < 3) {
          setFormErr(t.passwordPlaceholder);
          setSaving(false);
          return;
        }
        const created = await createStaffAccount({
          name: fullName.trim() || cleanU,
          username: cleanU,
          password,
          phone,
          note,
          role,
          permissions: perms,
          shiftStartHour: sStart,
          shiftEndHour: sEnd,
        });
        await recordAudit(profile, 'user_create', {
          targetName: created.name,
          detail: `@${created.username} · ${String(t[ROLE_MAP[role].labelKey])}`,
        });
        showToast(t.userCreatedOk);
      }
      setModalOpen(false);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : t.errGeneric);
    } finally {
      setSaving(false);
    }
  };

  const confirmBlock = async () => {
    if (!blockTarget || !profile.isRootAdmin) return;
    setSaving(true);
    try {
      await setStaffBlocked(blockTarget, true, blockReason);
      await recordAudit(profile, 'user_block', {
        targetName: blockTarget.name,
        detail: blockReason.trim() || t.blockedLabel,
      });
      showToast(t.blockedLabel);
      setBlockTarget(null);
      setBlockReason('');
    } finally {
      setSaving(false);
    }
  };

  const handleUnblock = async (m: StaffMember) => {
    if (!profile.isRootAdmin) return;
    await setStaffBlocked(m, false);
    await recordAudit(profile, 'user_unblock', { targetName: m.name });
    showToast(t.activeLabel);
  };

  const handleKick = async (m: StaffMember) => {
    await revokeStaffSession(m.uid, m.sessionVersion);
    await recordAudit(profile, 'session_kick', { targetName: m.name });
    showToast(t.kickSession);
  };

  const confirmDelete = async () => {
    if (!deleteTarget || !profile.isRootAdmin) return;
    setSaving(true);
    try {
      await deleteStaffRecord(deleteTarget.uid);
      await recordAudit(profile, 'user_delete', { targetName: deleteTarget.name });
      showToast(t.delete);
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const selectedRoleDef = ROLE_MAP[role];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <section className="dg-panel">
        <div className="dg-panel-header">
          <div>
            <h2 className="dg-panel-title">{t.usersTitle}</h2>
            <p className="dg-panel-sub">{t.usersSubtitle}</p>
          </div>
          {profile.isRootAdmin && (
            <button type="button" className="dg-btn dg-btn-primary" onClick={openCreate}>
              <Plus size={16} />
              <span>{t.addUserBtn}</span>
            </button>
          )}
        </div>

        <div className="dg-toolbar" style={{ marginBottom: 16 }}>
          <input
            type="search"
            className="dg-input"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="dg-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'all' | StaffRoleId)}
            aria-label={t.filterRole}
          >
            <option value="all">{t.allFilter} ({staff.length})</option>
            {ROLE_DEFINITIONS.map((def) => (
              <option key={def.id} value={def.id}>
                {t[def.labelKey]}
              </option>
            ))}
          </select>
          <div className="dg-seg" role="group">
            {(['all', 'active', 'blocked'] as const).map((st) => (
              <button
                key={st}
                type="button"
                className={statusFilter === st ? 'active' : ''}
                onClick={() => setStatusFilter(st)}
              >
                {st === 'all' ? t.allFilter : st === 'active' ? t.activeLabel : t.blockedLabel}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="dg-alert" style={{ justifyContent: 'center', padding: 28 }}>
            <span>{t.noData}</span>
          </div>
        ) : (
          <div className="dg-table-wrap">
            <table className="dg-table">
              <thead>
                <tr>
                  <th>{t.fullNameLabel}</th>
                  <th>{t.roleLabel}</th>
                  <th>{t.securityStatus}</th>
                  <th>{t.lastLogin}</th>
                  <th style={{ textAlign: 'end' }} />
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => {
                  const def = ROLE_MAP[m.role] || ROLE_MAP.viewer;
                  const isOnline = onlineUids.has(m.uid);
                  return (
                    <tr key={m.uid}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{m.name}</div>
                        <div className="dg-meta-line">
                          <span className="dg-mono">@{m.username}</span>
                          {m.phone && (
                            <>
                              <span className="dg-sep">·</span>
                              <span className="dg-mono">{m.phone}</span>
                            </>
                          )}
                          {isOnline && (
                            <>
                              <span className="dg-sep">·</span>
                              <span className="dg-status-text-ok">{t.onlineNow}</span>
                            </>
                          )}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{t[def.labelKey]}</div>
                        {m.shiftStartHour !== null && m.shiftStartHour !== undefined && m.shiftEndHour !== null && m.shiftEndHour !== undefined && (
                          <div className="dg-meta-line dg-mono">
                            {String(m.shiftStartHour).padStart(2, '0')}:00 – {String(m.shiftEndHour).padStart(2, '0')}:00
                          </div>
                        )}
                      </td>
                      <td>
                        <span className={m.active ? 'dg-status-text-ok' : 'dg-status-text-danger'}>
                          {m.active ? t.activeLabel : t.blockedLabel}
                        </span>
                        {!m.active && m.blockedReason && (
                          <div className="dg-meta-line">{m.blockedReason}</div>
                        )}
                      </td>
                      <td className="dg-num" style={{ color: 'var(--dg-text-soft)', fontSize: '0.82rem' }}>
                        {m.lastLoginAt ? formatDateTime(m.lastLoginAt) : t.neverLoggedIn}
                      </td>
                      <td>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, flexWrap: 'wrap' }}>
                          {profile.isRootAdmin && (
                            <button
                              type="button"
                              className="dg-btn dg-btn-secondary dg-btn-sm"
                              onClick={() => openEdit(m)}
                            >
                              <Edit3 size={14} />
                              <span>{t.editBtn}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            className="dg-btn dg-btn-secondary dg-btn-sm"
                            onClick={() => handleKick(m)}
                            title={t.kickSession}
                          >
                            <LogOut size={14} />
                          </button>
                          {profile.isRootAdmin && (
                            m.active ? (
                              <button
                                type="button"
                                className="dg-btn dg-btn-danger-outline dg-btn-sm"
                                onClick={() => {
                                  setBlockTarget(m);
                                  setBlockReason('');
                                }}
                              >
                                <Ban size={14} />
                                <span>{t.blockUser}</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="dg-btn dg-btn-secondary dg-btn-sm"
                                onClick={() => handleUnblock(m)}
                              >
                                <CheckCircle2 size={14} />
                                <span>{t.unblockUser}</span>
                              </button>
                            )
                          )}
                          {profile.isRootAdmin && (
                            <button
                              type="button"
                              className="dg-btn dg-btn-ghost dg-btn-sm"
                              style={{ color: 'var(--dg-danger)' }}
                              onClick={() => setDeleteTarget(m)}
                              aria-label={t.deleteUser}
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Reference list of the 10 Roles */}
      <section className="dg-panel">
        <h3 className="dg-panel-title" style={{ marginBottom: 10 }}>{t.roleLabel}</h3>
        <div className="dg-list">
          {ROLE_DEFINITIONS.map((def) => {
            const count = staff.filter((s) => s.role === def.id).length;
            const enabledCount = ALL_PERMISSION_KEYS.filter((k) => def.defaultPermissions[k]).length;
            return (
              <div key={def.id} className="dg-list-row">
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{t[def.labelKey]}</div>
                  <div className="dg-hint">{t[def.descKey]}</div>
                </div>
                <div className="dg-meta-line dg-num" style={{ flexShrink: 0 }}>
                  <span>{count} {t.totalStaff}</span>
                  <span className="dg-sep">·</span>
                  <span>{enabledCount}/10</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add / Edit User Modal */}
      {modalOpen && (
        <div className="dg-modal-backdrop" role="dialog" aria-modal="true">
          <div className="dg-modal">
            <div className="dg-modal-header">
              <h3 className="dg-modal-title">
                {editing ? t.editUserTitle : t.createUserTitle}
              </h3>
              <button type="button" className="dg-icon-btn" onClick={() => setModalOpen(false)} aria-label={t.close}>
                <X size={16} />
              </button>
            </div>

            {formErr && (
              <div className="dg-alert dg-alert-danger" style={{ marginBottom: 14 }}>
                <span>{formErr}</span>
              </div>
            )}

            <form onSubmit={handleSave}>
              <div className="dg-grid-2">
                <div className="dg-field">
                  <label className="dg-label">{t.fullNameLabel}</label>
                  <input
                    className="dg-input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="dg-field">
                  <label className="dg-label">{t.usernameLabel}</label>
                  <input
                    className="dg-input"
                    dir="ltr"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={!!editing}
                    required={!editing}
                  />
                  {!editing && <span className="dg-hint">{t.usernameHint}</span>}
                </div>
              </div>

              {!editing && (
                <div className="dg-field">
                  <label className="dg-label">{t.passwordLabel}</label>
                  <input
                    className="dg-input"
                    dir="ltr"
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="dg-grid-2">
                <div className="dg-field">
                  <label className="dg-label">{t.phoneLabel}</label>
                  <input
                    className="dg-input"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="dg-field">
                  <label className="dg-label">{t.noteLabel}</label>
                  <input
                    className="dg-input"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
              </div>

              <div className="dg-field">
                <label className="dg-label">{t.roleLabel}</label>
                <select
                  className="dg-select"
                  value={role}
                  onChange={(e) => handleRoleChange(e.target.value as StaffRoleId)}
                >
                  {ROLE_DEFINITIONS.map((def) => (
                    <option key={def.id} value={def.id}>
                      {t[def.labelKey]}
                    </option>
                  ))}
                </select>
                <div className="dg-role-summary">{t[selectedRoleDef.descKey]}</div>
              </div>

              <div className="dg-grid-2">
                <div className="dg-field">
                  <label className="dg-label">{t.shiftFrom} (0-23)</label>
                  <input
                    className="dg-input"
                    type="number"
                    min={0}
                    max={23}
                    placeholder={t.shiftOptional}
                    value={shiftStart}
                    onChange={(e) => setShiftStart(e.target.value)}
                  />
                </div>
                <div className="dg-field">
                  <label className="dg-label">{t.shiftTo} (0-23)</label>
                  <input
                    className="dg-input"
                    type="number"
                    min={0}
                    max={23}
                    placeholder={t.shiftOptional}
                    value={shiftEnd}
                    onChange={(e) => setShiftEnd(e.target.value)}
                  />
                </div>
              </div>

              <div className="dg-field">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span className="dg-label">{t.customPermsTitle}</span>
                  <button
                    type="button"
                    className="dg-btn dg-btn-ghost dg-btn-sm"
                    onClick={() => setPerms({ ...ROLE_MAP[role].defaultPermissions })}
                  >
                    <RotateCcw size={13} />
                    <span>{t.resetRolePerms}</span>
                  </button>
                </div>
                <div className="dg-perm-grid">
                  {ALL_PERMISSION_KEYS.map((key) => (
                    <label key={key} className="dg-check-row">
                      <input
                        type="checkbox"
                        checked={perms[key]}
                        onChange={() => togglePerm(key)}
                      />
                      <span>{t[PERM_LABEL_MAP[key]]}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="dg-modal-footer">
                <button type="button" className="dg-btn dg-btn-secondary" onClick={() => setModalOpen(false)}>
                  {t.cancel}
                </button>
                <button type="submit" className="dg-btn dg-btn-primary" disabled={saving}>
                  {saving ? t.saving : t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Block Modal */}
      {blockTarget && (
        <div className="dg-modal-backdrop" role="dialog" aria-modal="true">
          <div className="dg-modal dg-modal-sm">
            <div className="dg-modal-header">
              <h3 className="dg-modal-title">{t.blockUser}: {blockTarget.name}</h3>
              <button type="button" className="dg-icon-btn" onClick={() => setBlockTarget(null)} aria-label={t.close}>
                <X size={16} />
              </button>
            </div>
            <div className="dg-field">
              <label className="dg-label">{t.blockReasonPrompt}</label>
              <input
                className="dg-input"
                value={blockReason}
                onChange={(e) => setBlockReason(e.target.value)}
              />
            </div>
            <div className="dg-modal-footer">
              <button type="button" className="dg-btn dg-btn-secondary" onClick={() => setBlockTarget(null)}>
                {t.cancel}
              </button>
              <button type="button" className="dg-btn dg-btn-danger" onClick={confirmBlock} disabled={saving}>
                {t.blockUser}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteTarget && (
        <div className="dg-modal-backdrop" role="dialog" aria-modal="true">
          <div className="dg-modal dg-modal-sm">
            <div className="dg-modal-header">
              <h3 className="dg-modal-title">{t.deleteUser}: {deleteTarget.name}</h3>
              <button type="button" className="dg-icon-btn" onClick={() => setDeleteTarget(null)} aria-label={t.close}>
                <X size={16} />
              </button>
            </div>
            <p className="dg-panel-sub" style={{ marginBottom: 0 }}>{t.deleteUserConfirm}</p>
            <div className="dg-modal-footer">
              <button type="button" className="dg-btn dg-btn-secondary" onClick={() => setDeleteTarget(null)}>
                {t.cancel}
              </button>
              <button type="button" className="dg-btn dg-btn-danger" onClick={confirmDelete} disabled={saving}>
                {t.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
