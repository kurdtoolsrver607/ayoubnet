import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, Save, ShieldAlert, Unlock } from 'lucide-react';
import type { DrugsStrings } from '../i18n';
import {
  DEFAULT_VAULT_CONFIG,
  type AppSettings,
  type AuthUserProfile,
  type GatewayMode,
  type VaultConfig,
} from '../types';
import {
  recordAudit,
  saveVaultSettings,
  toggleSystemKillSwitch,
} from '../firebaseDrugs';

interface VaultViewProps {
  t: DrugsStrings;
  profile: AuthUserProfile;
  vault: Partial<VaultConfig>;
  settings: AppSettings;
  showToast: (msg: string) => void;
}

export const VaultView: React.FC<VaultViewProps> = ({
  t,
  profile,
  vault,
  settings,
  showToast,
}) => {
  const [portalName, setPortalName] = useState(settings.portalName);
  const [orgName, setOrgName] = useState(settings.organizationName);
  const [mode, setMode] = useState<GatewayMode>(vault.mode === 'lan_handoff' ? 'lan_handoff' : 'proxy');
  const [proxyOrigin, setProxyOrigin] = useState(vault.proxyOrigin || '');
  const [directEndpoint, setDirectEndpoint] = useState(vault.directEndpoint || '');
  const [allowDirectLan, setAllowDirectLan] = useState(vault.allowDirectLan === true);
  const [idleLockMinutes, setIdleLockMinutes] = useState(
    vault.idleLockMinutes === undefined ? DEFAULT_VAULT_CONFIG.idleLockMinutes : Number(vault.idleLockMinutes)
  );
  const [watermarkEnabled, setWatermarkEnabled] = useState(vault.watermarkEnabled !== false);
  const [lockMessage, setLockMessage] = useState(vault.lockMessage || '');

  const [revealDirect, setRevealDirect] = useState(false);
  const [saving, setSaving] = useState(false);
  const [locking, setLocking] = useState(false);

  useEffect(() => {
    setPortalName(settings.portalName);
    setOrgName(settings.organizationName);
  }, [settings.portalName, settings.organizationName]);

  useEffect(() => {
    setMode(vault.mode === 'lan_handoff' ? 'lan_handoff' : 'proxy');
    setProxyOrigin(vault.proxyOrigin || '');
    setDirectEndpoint(vault.directEndpoint || '');
    setAllowDirectLan(vault.allowDirectLan === true);
    if (vault.idleLockMinutes !== undefined) setIdleLockMinutes(Number(vault.idleLockMinutes));
    setWatermarkEnabled(vault.watermarkEnabled !== false);
    setLockMessage(vault.lockMessage || '');
  }, [
    vault.mode,
    vault.proxyOrigin,
    vault.directEndpoint,
    vault.allowDirectLan,
    vault.idleLockMinutes,
    vault.watermarkEnabled,
    vault.lockMessage,
  ]);

  if (!profile.isRootAdmin) {
    return (
      <section className="dg-panel">
        <div className="dg-alert dg-alert-danger">
          <Lock size={16} />
          <span>{t.errNotAuthorized}</span>
        </div>
      </section>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveVaultSettings(
        {
          mode,
          proxyOrigin,
          directEndpoint,
          allowDirectLan,
          systemLocked: vault.systemLocked === true,
          lockMessage,
          idleLockMinutes,
          watermarkEnabled,
        },
        {
          portalName,
          organizationName: orgName,
        },
        profile.email
      );
      await recordAudit(profile, 'vault_update', { detail: mode });
      showToast(t.saved);
    } catch {
      showToast(t.errGeneric);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleLock = async () => {
    setLocking(true);
    try {
      const next = !(vault.systemLocked === true);
      await toggleSystemKillSwitch(next, lockMessage);
      await recordAudit(profile, next ? 'system_lock' : 'system_unlock', {
        detail: lockMessage.trim() || undefined,
      });
      showToast(next ? t.lockedLabel : t.protectedLabel);
    } finally {
      setLocking(false);
    }
  };

  const isLocked = vault.systemLocked === true;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Emergency Kill Switch */}
      <section className="dg-panel">
        <div className="dg-panel-header" style={{ marginBottom: 12 }}>
          <div>
            <h2 className="dg-panel-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldAlert size={18} style={{ color: isLocked ? 'var(--dg-danger)' : 'var(--dg-accent)' }} />
              <span>{t.killSwitchTitle}</span>
            </h2>
            <p className="dg-panel-sub">{t.killSwitchDesc}</p>
          </div>
          <button
            type="button"
            className={isLocked ? 'dg-btn dg-btn-primary' : 'dg-btn dg-btn-danger'}
            onClick={handleToggleLock}
            disabled={locking}
          >
            {isLocked ? <Unlock size={16} /> : <Lock size={16} />}
            <span>{isLocked ? t.unlockSystemBtn : t.lockSystemBtn}</span>
          </button>
        </div>

        <div className="dg-field" style={{ marginBottom: 0 }}>
          <label className="dg-label">{t.lockMessageLabel}</label>
          <input
            className="dg-input"
            placeholder={t.lockMessagePlaceholder}
            value={lockMessage}
            onChange={(e) => setLockMessage(e.target.value)}
          />
        </div>
      </section>

      {/* Main Vault Form */}
      <section className="dg-panel">
        <div className="dg-panel-header">
          <div>
            <h2 className="dg-panel-title">{t.vaultTitle}</h2>
            <p className="dg-panel-sub">{t.vaultSubtitle}</p>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="dg-grid-2">
            <div className="dg-field">
              <label className="dg-label">{t.portalNameLabel}</label>
              <input
                className="dg-input"
                value={portalName}
                onChange={(e) => setPortalName(e.target.value)}
              />
            </div>
            <div className="dg-field">
              <label className="dg-label">{t.orgNameLabel}</label>
              <input
                className="dg-input"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
              />
            </div>
          </div>

          <hr className="dg-divider" />

          <div className="dg-field">
            <label className="dg-label">{t.gatewayModeLabel}</label>
            <div className="dg-grid-2" style={{ marginTop: 4 }}>
              <button
                type="button"
                className="dg-check-row"
                style={{
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  textAlign: 'start',
                  borderColor: mode === 'proxy' ? 'var(--dg-accent)' : 'var(--dg-border)',
                  background: mode === 'proxy' ? 'var(--dg-accent-soft)' : 'var(--dg-surface)',
                }}
                onClick={() => setMode('proxy')}
              >
                <span style={{ fontWeight: 700 }}>{t.modeProxyTitle}</span>
                <span className="dg-hint">{t.modeProxyDesc}</span>
              </button>

              <button
                type="button"
                className="dg-check-row"
                style={{
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  textAlign: 'start',
                  borderColor: mode === 'lan_handoff' ? 'var(--dg-accent)' : 'var(--dg-border)',
                  background: mode === 'lan_handoff' ? 'var(--dg-accent-soft)' : 'var(--dg-surface)',
                }}
                onClick={() => setMode('lan_handoff')}
              >
                <span style={{ fontWeight: 700 }}>{t.modeLanTitle}</span>
                <span className="dg-hint">{t.modeLanDesc}</span>
              </button>
            </div>
          </div>

          <div className="dg-field">
            <label className="dg-label">{t.proxyOriginLabel}</label>
            <input
              className="dg-input dg-mono"
              dir="ltr"
              placeholder="https://..."
              value={proxyOrigin}
              onChange={(e) => setProxyOrigin(e.target.value)}
            />
            <span className="dg-hint">{t.proxyOriginHint}</span>
          </div>

          <div className="dg-field">
            <label className="dg-label">{t.directEndpointLabel}</label>
            <div className="dg-input-wrap">
              <input
                className="dg-input dg-mono"
                dir="ltr"
                type={revealDirect ? 'text' : 'password'}
                placeholder="http://..."
                value={directEndpoint}
                onChange={(e) => setDirectEndpoint(e.target.value)}
              />
              <button
                type="button"
                className="dg-input-eye"
                onClick={() => setRevealDirect((v) => !v)}
                aria-label={revealDirect ? t.hideEndpoint : t.revealEndpoint}
              >
                {revealDirect ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <span className="dg-hint">{t.directEndpointHint}</span>
          </div>

          <div className="dg-perm-grid" style={{ marginBottom: 16 }}>
            <label className="dg-check-row">
              <input
                type="checkbox"
                checked={allowDirectLan}
                onChange={(e) => setAllowDirectLan(e.target.checked)}
              />
              <span>{t.allowDirectLanLabel}</span>
            </label>

            <label className="dg-check-row">
              <input
                type="checkbox"
                checked={watermarkEnabled}
                onChange={(e) => setWatermarkEnabled(e.target.checked)}
              />
              <span>{t.watermarkLabel}</span>
            </label>
          </div>

          <div className="dg-field" style={{ maxWidth: 260 }}>
            <label className="dg-label">{t.idleLockLabel}</label>
            <select
              className="dg-select"
              value={idleLockMinutes}
              onChange={(e) => setIdleLockMinutes(Number(e.target.value))}
            >
              <option value={0}>{t.idleOff}</option>
              <option value={5}>5 {t.idleMinutes}</option>
              <option value={15}>15 {t.idleMinutes}</option>
              <option value={30}>30 {t.idleMinutes}</option>
              <option value={60}>60 {t.idleMinutes}</option>
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
            <button type="submit" className="dg-btn dg-btn-primary" disabled={saving}>
              <Save size={16} />
              <span>{saving ? t.saving : t.saveVaultBtn}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Setup Guidance */}
      <section className="dg-panel">
        <h3 className="dg-panel-title" style={{ marginBottom: 8 }}>{t.proxyGuideTitle}</h3>
        <div className="dg-list">
          <div className="dg-list-row" style={{ fontSize: '0.86rem', color: 'var(--dg-text-muted)' }}>
            {t.proxyGuideStep1}
          </div>
          <div className="dg-list-row" style={{ fontSize: '0.86rem', color: 'var(--dg-text-muted)' }}>
            {t.proxyGuideStep2}
          </div>
          <div className="dg-list-row" style={{ fontSize: '0.86rem', color: 'var(--dg-text-muted)' }}>
            {t.proxyGuideStep3}
          </div>
        </div>
        <hr className="dg-divider" />
        <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>{t.rulesHintTitle}</div>
        <p className="dg-hint" style={{ margin: 0 }}>{t.rulesHintBody}</p>
      </section>
    </div>
  );
};
