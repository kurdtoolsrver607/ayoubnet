import React, { useMemo, useState } from 'react';
import { LogOut, Trash2, X } from 'lucide-react';
import type { DrugsStrings } from '../i18n';
import { ROLE_MAP, type ActiveSession, type AuditAction, type AuditLogEntry, type AuthUserProfile, type StaffMember } from '../types';
import { clearAllAuditLogs, recordAudit, revokeStaffSession } from '../firebaseDrugs';

interface AuditViewProps {
  t: DrugsStrings;
  profile: AuthUserProfile;
  logs: AuditLogEntry[];
  sessions: ActiveSession[];
  staff: StaffMember[];
  showToast: (msg: string) => void;
}

const ACTION_LABEL_MAP: Record<AuditAction, keyof DrugsStrings> = {
  login: 'actLogin',
  logout: 'actLogout',
  idle_lock: 'actIdleLock',
  workspace_open: 'actWorkspaceOpen',
  workspace_blocked: 'actWorkspaceBlocked',
  user_create: 'actUserCreate',
  user_update: 'actUserUpdate',
  user_block: 'actUserBlock',
  user_unblock: 'actUserUnblock',
  user_delete: 'actUserDelete',
  session_kick: 'actSessionKick',
  vault_update: 'actVaultUpdate',
  system_lock: 'actSystemLock',
  system_unlock: 'actSystemUnlock',
  announcement_post: 'actAnnouncementPost',
  announcement_delete: 'actAnnouncementDelete',
};

function fmtTime(ts: number): string {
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

export const AuditView: React.FC<AuditViewProps> = ({
  t,
  profile,
  logs,
  sessions,
  staff,
  showToast,
}) => {
  const [query, setQuery] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredLogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return logs;
    return logs.filter((l) => {
      const actionLabel = String(t[ACTION_LABEL_MAP[l.action] || 'actLogin']);
      return (
        actionLabel.toLowerCase().includes(q) ||
        (l.actorName || '').toLowerCase().includes(q) ||
        (l.actorUsername || '').toLowerCase().includes(q) ||
        (l.targetName || '').toLowerCase().includes(q) ||
        (l.detail || '').toLowerCase().includes(q) ||
        (l.deviceLabel || '').toLowerCase().includes(q)
      );
    });
  }, [logs, query, t]);

  const roleText = (role: string) => {
    if (role === 'root_admin') return t.roleRootAdmin;
    const def = ROLE_MAP[role as keyof typeof ROLE_MAP];
    return def ? t[def.labelKey] : role;
  };

  const handleRevoke = async (s: ActiveSession) => {
    const m = staff.find((st) => st.uid === s.uid);
    await revokeStaffSession(s.uid, m?.sessionVersion || 1);
    await recordAudit(profile, 'session_kick', { targetName: s.name });
    showToast(t.kickSession);
  };

  const handleRevokeAll = async () => {
    const others = sessions.filter((s) => s.uid !== profile.uid);
    for (const s of others) {
      const m = staff.find((st) => st.uid === s.uid);
      await revokeStaffSession(s.uid, m?.sessionVersion || 1);
    }
    await recordAudit(profile, 'session_kick', { targetName: t.revokeAllSessions });
    showToast(t.revokeAllSessions);
  };

  const handleClearLogs = async () => {
    if (!profile.isRootAdmin) return;
    await clearAllAuditLogs();
    setConfirmClear(false);
    showToast(t.clearOldLogs);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {(profile.isRootAdmin || profile.permissions.canManageSessions) && (
        <section className="dg-panel">
          <div className="dg-panel-header">
            <div>
              <h2 className="dg-panel-title">{t.activeSessionsTitle}</h2>
              <p className="dg-panel-sub dg-num">{sessions.length}</p>
            </div>
            {profile.isRootAdmin && sessions.some((s) => s.uid !== profile.uid) && (
              <button type="button" className="dg-btn dg-btn-danger-outline dg-btn-sm" onClick={handleRevokeAll}>
                <LogOut size={14} />
                <span>{t.revokeAllSessions}</span>
              </button>
            )}
          </div>

          {sessions.length === 0 ? (
            <p className="dg-hint" style={{ margin: 0 }}>{t.activeSessionsEmpty}</p>
          ) : (
            <div className="dg-list">
              {sessions.map((s) => (
                <div key={s.uid} className="dg-list-row">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                      {s.name}
                    </div>
                    <div className="dg-meta-line">
                      <span className="dg-mono">@{s.username}</span>
                      <span className="dg-sep">·</span>
                      <span>{roleText(s.role)}</span>
                      <span className="dg-sep">·</span>
                      <span>{s.deviceLabel}</span>
                      <span className="dg-sep">·</span>
                      <span className="dg-num">{fmtTime(s.lastSeenAt)}</span>
                    </div>
                  </div>
                  {s.uid !== profile.uid && (
                    <button
                      type="button"
                      className="dg-btn dg-btn-danger-outline dg-btn-sm"
                      onClick={() => handleRevoke(s)}
                    >
                      <LogOut size={14} />
                      <span>{t.kickSession}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="dg-panel">
        <div className="dg-panel-header">
          <div>
            <h2 className="dg-panel-title">{t.auditTitle}</h2>
            <p className="dg-panel-sub">{t.auditSubtitle}</p>
          </div>
          {profile.isRootAdmin && logs.length > 0 && (
            <button type="button" className="dg-btn dg-btn-danger-outline dg-btn-sm" onClick={() => setConfirmClear(true)}>
              <Trash2 size={14} />
              <span>{t.clearOldLogs}</span>
            </button>
          )}
        </div>

        <div className="dg-toolbar" style={{ marginBottom: 14 }}>
          <input
            type="search"
            className="dg-input"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {filteredLogs.length === 0 ? (
          <div className="dg-alert" style={{ justifyContent: 'center', padding: 24 }}>
            <span>{t.noData}</span>
          </div>
        ) : (
          <div className="dg-list">
            {filteredLogs.map((l) => {
              const isDanger = l.action === 'user_block' || l.action === 'system_lock' || l.action === 'workspace_blocked' || l.action === 'user_delete';
              return (
                <div key={l.id} className="dg-list-row" style={{ alignItems: 'flex-start' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }} className={isDanger ? 'dg-status-text-danger' : ''}>
                      {t[ACTION_LABEL_MAP[l.action] || 'actLogin']}
                      {l.targetName ? ` — ${l.targetName}` : ''}
                    </div>
                    <div className="dg-meta-line" style={{ marginTop: 3 }}>
                      <span>{l.actorName}</span>
                      <span className="dg-sep">·</span>
                      <span>{roleText(l.actorRole)}</span>
                      {l.detail && (
                        <>
                          <span className="dg-sep">·</span>
                          <span>{l.detail}</span>
                        </>
                      )}
                      {l.deviceLabel && (
                        <>
                          <span className="dg-sep">·</span>
                          <span>{l.deviceLabel}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="dg-num" style={{ fontSize: '0.78rem', color: 'var(--dg-text-soft)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {fmtTime(l.timestamp)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {confirmClear && (
        <div className="dg-modal-backdrop" role="dialog" aria-modal="true">
          <div className="dg-modal dg-modal-sm">
            <div className="dg-modal-header">
              <h3 className="dg-modal-title">{t.clearOldLogs}</h3>
              <button type="button" className="dg-icon-btn" onClick={() => setConfirmClear(false)} aria-label={t.close}>
                <X size={16} />
              </button>
            </div>
            <p className="dg-panel-sub" style={{ marginBottom: 0 }}>{t.clearLogsConfirm}</p>
            <div className="dg-modal-footer">
              <button type="button" className="dg-btn dg-btn-secondary" onClick={() => setConfirmClear(false)}>
                {t.cancel}
              </button>
              <button type="button" className="dg-btn dg-btn-danger" onClick={handleClearLogs}>
                {t.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
