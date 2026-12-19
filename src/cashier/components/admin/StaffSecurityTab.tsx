import React, { useState } from 'react';
import { KeyRound, Plus, ShieldCheck } from 'lucide-react';
import { PERMISSION_KEYS, ROLE_LABELS } from '../../core/permissions';
import { hashPin } from '../../core/security';
import { formatDateTime, type Dict } from '../../i18n';
import { staffSchema } from '../../validation';
import type { CashierDatabaseSnapshot, CashierLang, PermissionMatrix, StaffMember, StaffRole } from '../../types';

interface StaffSecurityTabProps {
  t: Dict;
  lang: CashierLang;
  dbState: CashierDatabaseSnapshot;
  onNotify: (text: string, tone?: 'ok' | 'err' | 'warn' | 'info') => void;
  onUpsertStaff: (member: StaffMember) => void;
  onUpdateRolePermissions: (role: StaffRole, matrix: PermissionMatrix) => void;
  onUpdatePin: (hash: string, salt: string) => void;
}

const ROLES: StaffRole[] = ['super_admin', 'branch_manager', 'inventory_clerk', 'accountant', 'cashier'];

export const StaffSecurityTab: React.FC<StaffSecurityTabProps> = ({
  t,
  lang,
  dbState,
  onNotify,
  onUpsertStaff,
  onUpdateRolePermissions,
  onUpdatePin,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<StaffRole>('cashier');
  const [selectedRole, setSelectedRole] = useState<StaffRole>('cashier');
  const [newPin, setNewPin] = useState('');

  const addStaff = () => {
    const parsed = staffSchema.safeParse({
      name,
      email,
      phone,
      role,
      branchId: dbState.settings.defaultWarehouseId,
    });
    if (!parsed.success) {
      onNotify(parsed.error.issues[0]?.message || 'Invalid staff input', 'err');
      return;
    }
    onUpsertStaff({
      id: `stf_${Date.now()}`,
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone,
      role: parsed.data.role,
      active: true,
      branchId: parsed.data.branchId,
      createdAt: Date.now(),
    });
    setName('');
    setEmail('');
    setPhone('');
    onNotify(t.save, 'ok');
  };

  const handleSavePin = async () => {
    if (newPin.trim().length < 4) {
      onNotify('PIN must be at least 4 digits', 'err');
      return;
    }
    const { hash, salt } = await hashPin(newPin.trim());
    onUpdatePin(hash, salt);
    setNewPin('');
    onNotify(t.save, 'ok');
  };

  const curMatrix = dbState.rolePermissions[selectedRole];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><KeyRound size={18} className="cx-text-amber" /><h3 className="cx-panel-title">Supervisor PIN (Salted SHA-256)</h3></div>
          <span className="cx-meta">{dbState.settings.supervisorPinHash ? 'Configured' : 'Not set'}</span>
        </div>
        <div className="cx-row">
          <input
            type="password"
            inputMode="numeric"
            className="cx-input cx-mono"
            style={{ maxWidth: 220 }}
            placeholder="4–8 digits"
            value={newPin}
            onChange={(e) => setNewPin(e.target.value)}
          />
          <button type="button" className="cx-btn cx-btn-primary" onClick={() => void handleSavePin()}>{t.save}</button>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><ShieldCheck size={18} className="cx-text-accent" /><h3 className="cx-panel-title">{t.staff}</h3></div>
        </div>
        <div className="cx-form-grid" style={{ marginBottom: 14 }}>
          <input className="cx-input" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="email" className="cx-input cx-mono" placeholder="email@domain.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="cx-input cx-mono" placeholder="0750..." value={phone} onChange={(e) => setPhone(e.target.value)} />
          <select className="cx-select" value={role} onChange={(e) => setRole(e.target.value as StaffRole)}>
            {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABELS[r][lang]}</option>)}
          </select>
          <button type="button" className="cx-btn cx-btn-primary" onClick={addStaff}><Plus size={14} /> {t.add}</button>
        </div>

        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead><tr><th>Name</th><th>{t.email}</th><th>Role</th><th>Active</th></tr></thead>
            <tbody>
              {dbState.staff.map((m) => (
                <tr key={m.id}>
                  <td>{m.name}</td>
                  <td className="cx-mono">{m.email}</td>
                  <td>{ROLE_LABELS[m.role][lang]}</td>
                  <td>
                    <input
                      type="checkbox"
                      checked={m.active}
                      onChange={(e) => onUpsertStaff({ ...m, active: e.target.checked })}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <h3 className="cx-panel-title">{t.permissions}</h3>
          <select className="cx-select" style={{ width: 200 }} value={selectedRole} onChange={(e) => setSelectedRole(e.target.value as StaffRole)}>
            {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABELS[r][lang]}</option>)}
          </select>
        </div>
        <div className="cx-form-grid">
          {PERMISSION_KEYS.map((key) => (
            <label key={key} className="cx-row" style={{ cursor: 'pointer', padding: '8px 10px', borderRadius: 10, background: 'var(--cx-surface-subtle)', border: '1px solid var(--cx-border)' }}>
              <input
                type="checkbox"
                checked={Boolean(curMatrix[key])}
                onChange={(e) => onUpdateRolePermissions(selectedRole, { ...curMatrix, [key]: e.target.checked })}
              />
              <span style={{ fontSize: '0.84rem' }}>{key}</span>
            </label>
          ))}
          <div style={{ padding: '6px 10px', borderRadius: 10, background: 'var(--cx-surface-subtle)', border: '1px solid var(--cx-border)' }}>
            <label className="cx-label">maxDiscountPercent</label>
            <input
              type="number"
              min="0"
              max="100"
              className="cx-input cx-mono"
              style={{ minHeight: 32 }}
              value={curMatrix.maxDiscountPercent}
              onChange={(e) => onUpdateRolePermissions(selectedRole, { ...curMatrix, maxDiscountPercent: Math.min(100, Math.max(0, Number(e.target.value) || 0)) })}
            />
          </div>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head"><h3 className="cx-panel-title">{t.auditLog}</h3></div>
        <div className="cx-table-wrap" style={{ maxHeight: 280, overflowY: 'auto' }}>
          <table className="cx-table">
            <thead><tr><th>{t.date}</th><th>Action</th><th>Actor</th><th>Target</th><th>Device</th></tr></thead>
            <tbody>
              {dbState.auditLogs.slice(0, 80).map((log) => (
                <tr key={log.id}>
                  <td className="cx-meta">{formatDateTime(log.createdAt, lang)}</td>
                  <td className="cx-mono">{log.action}</td>
                  <td className="cx-mono">{log.actorEmail}</td>
                  <td className="cx-meta">{log.target || '—'}</td>
                  <td className="cx-meta">{log.deviceInfo}</td>
                </tr>
              ))}
              {dbState.auditLogs.length === 0 && <tr><td colSpan={5} className="cx-meta">{t.noData}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
