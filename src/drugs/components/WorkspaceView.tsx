import React, { useEffect, useState } from 'react';
import {
  ExternalLink,
  Lock,
  Maximize2,
  Minimize2,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { DrugsStrings } from '../i18n';
import type { AuthUserProfile, VaultConfig } from '../types';
import { fetchAuthorizedGatewayTarget, getFreshIdToken, recordAudit } from '../firebaseDrugs';

interface WorkspaceViewProps {
  t: DrugsStrings;
  profile: AuthUserProfile;
  vaultMeta: Partial<VaultConfig>;
  onGoVault: () => void;
  showToast: (msg: string) => void;
}

export const WorkspaceView: React.FC<WorkspaceViewProps> = ({
  t,
  profile,
  vaultMeta,
  onGoVault,
  showToast,
}) => {
  const [loading, setLoading] = useState(false);
  const [activeTarget, setActiveTarget] = useState<{
    url: string;
    mode: 'proxy' | 'lan_handoff';
  } | null>(null);
  const [showFrame, setShowFrame] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [confirmLanOpen, setConfirmLanOpen] = useState(false);
  const [nowLabel, setNowLabel] = useState(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  const canLaunch = profile.isRootAdmin || profile.permissions.canLaunchWorkspace;
  const canEmbed = profile.isRootAdmin || profile.permissions.canEmbeddedView;
  const watermarkOn = vaultMeta.watermarkEnabled !== false;

  // Clear in-memory target URL immediately on unmount so it never lingers in state
  useEffect(() => {
    return () => {
      setActiveTarget(null);
      setShowFrame(false);
    };
  }, []);

  useEffect(() => {
    if (!showFrame) return;
    const id = window.setInterval(() => {
      setNowLabel(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 30_000);
    return () => window.clearInterval(id);
  }, [showFrame]);

  const resolveAndOpen = async (intent: 'embed' | 'external') => {
    if (!canLaunch) {
      await recordAudit(profile, 'workspace_blocked', { detail: 'No launch permission' });
      showToast(t.noLaunchPerm);
      return;
    }

    setLoading(true);
    try {
      const target = await fetchAuthorizedGatewayTarget(profile, vaultMeta);
      if (!target) {
        setActiveTarget(null);
        setShowFrame(false);
        showToast(t.workspaceNotConfigured);
        return;
      }

      if (target.mode === 'proxy') {
        const idToken = await getFreshIdToken();
        if (idToken) {
          const handoff = await fetch(`${target.url}/__gw/session`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${idToken}` },
            credentials: 'include',
          }).catch(() => null);
          if (handoff && handoff.status === 403) {
            setActiveTarget(null);
            setShowFrame(false);
            showToast(t.errBlockedAccount);
            return;
          }
          if (handoff && handoff.status === 401) {
            setActiveTarget(null);
            setShowFrame(false);
            showToast(t.errNotAuthorized);
            return;
          }
        }
      }

      setActiveTarget(target);
      await recordAudit(profile, 'workspace_open', {
        detail: target.mode === 'proxy' ? 'Masked proxy gateway' : 'LAN handoff',
      });

      if (target.mode === 'proxy' && intent === 'embed' && canEmbed) {
        setShowFrame(true);
      } else if (target.mode === 'lan_handoff') {
        setConfirmLanOpen(true);
      } else {
        const a = document.createElement('a');
        a.href = target.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    } finally {
      setLoading(false);
    }
  };

  const confirmDirectOpen = () => {
    if (!activeTarget) return;
    const a = document.createElement('a');
    a.href = activeTarget.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setConfirmLanOpen(false);
    // Wipe endpoint from memory after handoff
    setActiveTarget(null);
  };

  if (!canLaunch) {
    return (
      <section className="dg-panel">
        <div className="dg-alert dg-alert-warn">
          <Lock size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{t.noLaunchPerm}</span>
        </div>
      </section>
    );
  }

  const hasProxy = Boolean(vaultMeta.proxyOrigin);
  const modeIsProxy = (vaultMeta.mode || 'proxy') === 'proxy';
  const watermarkText = `${profile.name} · @${profile.username} · ${nowLabel}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <section className="dg-panel">
        <div className="dg-panel-header">
          <div>
            <h2 className="dg-panel-title">{t.workspaceTitle}</h2>
            <p className="dg-panel-sub">
              {modeIsProxy ? t.workspaceProxyHint : t.workspaceLanNotice}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {modeIsProxy && hasProxy && canEmbed && (
              <button
                type="button"
                className="dg-btn dg-btn-primary"
                onClick={() => (showFrame ? setShowFrame(false) : resolveAndOpen('embed'))}
                disabled={loading}
              >
                <ShieldCheck size={16} />
                <span>{showFrame ? t.workspaceHidePreview : t.workspaceShowPreview}</span>
              </button>
            )}
            <button
              type="button"
              className={modeIsProxy && hasProxy && canEmbed ? 'dg-btn dg-btn-secondary' : 'dg-btn dg-btn-primary'}
              onClick={() => resolveAndOpen('external')}
              disabled={loading}
            >
              <ExternalLink size={16} />
              <span>{t.workspaceLaunchNewTab}</span>
            </button>
            {showFrame && (
              <>
                <button
                  type="button"
                  className="dg-icon-btn"
                  onClick={() => setReloadKey((k) => k + 1)}
                  title={t.workspaceReload}
                  aria-label={t.workspaceReload}
                >
                  <RefreshCw size={16} />
                </button>
                <button
                  type="button"
                  className="dg-icon-btn"
                  onClick={() => setFullscreen((f) => !f)}
                  title={fullscreen ? t.workspaceExitFullscreen : t.workspaceFullscreen}
                  aria-label={fullscreen ? t.workspaceExitFullscreen : t.workspaceFullscreen}
                >
                  {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="dg-alert" style={{ fontSize: '0.84rem' }}>
          <ShieldCheck size={16} style={{ color: 'var(--dg-accent)', flexShrink: 0, marginTop: 2 }} />
          <div>
            <div>{t.workspaceSecurityNote}</div>
            {!hasProxy && modeIsProxy && (
              <div style={{ marginTop: 6, color: 'var(--dg-warn)' }}>
                {t.workspaceNotConfigured}{' '}
                {profile.isRootAdmin && (
                  <button
                    type="button"
                    className="dg-btn dg-btn-ghost dg-btn-sm"
                    style={{ padding: '0 6px', minHeight: 'auto', color: 'var(--dg-accent-text)', textDecoration: 'underline' }}
                    onClick={onGoVault}
                  >
                    {t.navVault}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {showFrame && activeTarget?.mode === 'proxy' && (
        <div className={`dg-frame-shell ${fullscreen ? 'fullscreen' : ''}`}>
          {fullscreen && (
            <button
              type="button"
              className="dg-btn dg-btn-secondary dg-btn-sm"
              style={{ position: 'absolute', top: 12, insetInlineEnd: 12, zIndex: 10 }}
              onClick={() => setFullscreen(false)}
            >
              <Minimize2 size={14} />
              <span>{t.workspaceExitFullscreen}</span>
            </button>
          )}
          {watermarkOn && (
            <div className="dg-watermark-layer" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i}>{watermarkText}</span>
              ))}
            </div>
          )}
          <iframe
            key={reloadKey}
            src={activeTarget.url}
            title={t.workspaceTitle}
            referrerPolicy="no-referrer"
            allow="fullscreen; clipboard-read; clipboard-write"
            sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-downloads allow-modals"
          />
        </div>
      )}

      {confirmLanOpen && (
        <div className="dg-modal-backdrop" role="dialog" aria-modal="true">
          <div className="dg-modal dg-modal-sm">
            <div className="dg-modal-header">
              <h3 className="dg-modal-title">{t.workspaceDirectOpenConfirm}</h3>
              <button
                type="button"
                className="dg-icon-btn"
                onClick={() => {
                  setConfirmLanOpen(false);
                  setActiveTarget(null);
                }}
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>
            <p className="dg-panel-sub" style={{ marginBottom: 0 }}>
              {t.workspaceDirectOpenWarning}
            </p>
            <div className="dg-modal-footer">
              <button
                type="button"
                className="dg-btn dg-btn-secondary"
                onClick={() => {
                  setConfirmLanOpen(false);
                  setActiveTarget(null);
                }}
              >
                {t.cancel}
              </button>
              <button type="button" className="dg-btn dg-btn-primary" onClick={confirmDirectOpen}>
                <ExternalLink size={16} />
                <span>{t.confirm}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
