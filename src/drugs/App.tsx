import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  Download,
  ExternalLink,
  Home,
  Lock,
  LogOut,
  Moon,
  Plus,
  Shield,
  Sun,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { STRINGS, type DrugsStrings } from './i18n';
import {
  ALL_PERMISSION_KEYS,
  DEFAULT_SETTINGS,
  DEFAULT_VAULT_CONFIG,
  ROLE_MAP,
  type ActiveSession,
  type AnnouncementItem,
  type AppSettings,
  type AppTab,
  type AuditLogEntry,
  type AuthUserProfile,
  type Lang,
  type RolePermissions,
  type StaffMember,
  type ThemeMode,
  type VaultConfig,
} from './types';
import {
  clearOwnSession,
  deleteAnnouncement,
  generateId,
  heartbeatSession,
  postAnnouncement,
  recordAudit,
  registerActiveSession,
  resolveUserAccess,
  signOutDrugs,
  subscribeAuth,
  subscribePortalData,
  subscribeSecurityGuard,
} from './firebaseDrugs';
import { AuthGate } from './components/AuthGate';
import { WorkspaceView } from './components/WorkspaceView';
import { UsersView } from './components/UsersView';
import { AuditView } from './components/AuditView';
import { VaultView } from './components/VaultView';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

declare global {
  interface Window {
    __drugsDeferredInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

function usePWAInstall() {
  const [promptEvt, setPromptEvt] = useState<BeforeInstallPromptEvent | null>(() =>
    typeof window !== 'undefined' ? window.__drugsDeferredInstallPrompt || null : null
  );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const mq = typeof window.matchMedia === 'function' ? window.matchMedia('(display-mode: standalone)') : null;
    const syncInstalled = () => {
      const navStandalone = (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setIsInstalled(Boolean(mq?.matches) || navStandalone);
    };
    syncInstalled();
    setIsIOS(/iphone|ipad|ipod/i.test(window.navigator.userAgent));

    const onReady = () => setPromptEvt(window.__drugsDeferredInstallPrompt || null);
    const onPrompt = (e: Event) => {
      e.preventDefault();
      window.__drugsDeferredInstallPrompt = e as BeforeInstallPromptEvent;
      setPromptEvt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      window.__drugsDeferredInstallPrompt = null;
      setPromptEvt(null);
    };

    window.addEventListener('drugs-install-ready', onReady);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    if (mq && typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncInstalled);
    }
    return () => {
      window.removeEventListener('drugs-install-ready', onReady);
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      if (mq && typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', syncInstalled);
      }
    };
  }, []);

  const install = useCallback(async () => {
    if (!promptEvt) return false;
    await promptEvt.prompt();
    const { outcome } = await promptEvt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      window.__drugsDeferredInstallPrompt = null;
      setPromptEvt(null);
      return true;
    }
    return false;
  }, [promptEvt]);

  return { isInstallable: !!promptEvt, isInstalled, isIOS, install };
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

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('drugs_lang') as Lang | null;
      return saved === 'ar' || saved === 'en' ? saved : 'ku';
    } catch {
      return 'ku';
    }
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return window.localStorage.getItem('drugs_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<AuthUserProfile | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<AppTab>('portal');

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [vault, setVault] = useState<Partial<VaultConfig>>(DEFAULT_VAULT_CONFIG);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);

  const [toast, setToast] = useState<string | null>(null);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [annModalOpen, setAnnModalOpen] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');

  const sessionIdRef = useRef<string>(generateId('sess'));
  const lastActiveRef = useRef<number>(Date.now());
  const toastTimerRef = useRef<number | null>(null);
  const pwa = usePWAInstall();

  const t = STRINGS[lang];

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    try {
      window.localStorage.setItem('drugs_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('drugs_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const tRef = useRef(t);
  tRef.current = t;

  // Auth listener with safety timeout so login screen always renders
  useEffect(() => {
    let active = true;
    let settled = false;
    const safetyTimer = window.setTimeout(() => {
      if (active && !settled) {
        setAuthReady(true);
      }
    }, 2000);

    let unsub = () => {};
    try {
      unsub = subscribeAuth(async (user) => {
        if (!active) return;
        settled = true;
        window.clearTimeout(safetyTimer);
        if (!user) {
          setProfile(null);
          setAuthReady(true);
          return;
        }

        try {
          const res = await resolveUserAccess(user);
          if (!active) return;
          if (!res.ok) {
            const labels = tRef.current;
            const msg =
              res.reason === 'blocked'
                ? labels.errBlockedAccount + (res.message ? ` (${res.message})` : '')
                : res.reason === 'locked'
                  ? (res.message || labels.errSystemLocked)
                  : res.reason === 'shift'
                    ? labels.errShiftClosed
                    : labels.errNotAuthorized;
            setAuthError(msg);
            setProfile(null);
            setAuthReady(true);
            await signOutDrugs().catch(() => {});
            return;
          }

          const nextSession = generateId('sess');
          sessionIdRef.current = nextSession;
          setAuthError(null);
          setProfile(res.profile);
          setAuthReady(true);
          registerActiveSession(res.profile, nextSession).catch(() => {});
          recordAudit(res.profile, 'login').catch(() => {});
        } catch {
          if (!active) return;
          setProfile(null);
          setAuthReady(true);
        }
      });
    } catch {
      settled = true;
      window.clearTimeout(safetyTimer);
      setAuthReady(true);
    }

    return () => {
      active = false;
      window.clearTimeout(safetyTimer);
      unsub();
    };
  }, []);

  // Live security guard (instant block / kick / kill-switch enforcement)
  useEffect(() => {
    if (!profile) return;
    const unsubGuard = subscribeSecurityGuard(profile, sessionIdRef.current, async (reason) => {
      setAuthError(
        reason === 'blocked'
          ? t.errBlockedAccount
          : reason === 'locked'
            ? t.errSystemLocked
            : t.errForcedLogout
      );
      setProfile(null);
      await signOutDrugs().catch(() => {});
    });

    const hb = window.setInterval(() => {
      heartbeatSession(profile.uid, sessionIdRef.current).catch(() => {});
    }, 60_000);

    return () => {
      unsubGuard();
      window.clearInterval(hb);
    };
  }, [profile, t.errBlockedAccount, t.errForcedLogout, t.errSystemLocked]);

  // Idle auto-lock
  useEffect(() => {
    if (!profile) return;
    const limitMin = Number(vault.idleLockMinutes ?? DEFAULT_VAULT_CONFIG.idleLockMinutes);
    if (!limitMin || limitMin <= 0) return;

    const bump = () => {
      lastActiveRef.current = Date.now();
    };
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, bump, { passive: true }));

    const timer = window.setInterval(async () => {
      if (Date.now() - lastActiveRef.current >= limitMin * 60_000) {
        await recordAudit(profile, 'idle_lock').catch(() => {});
        await clearOwnSession(profile.uid).catch(() => {});
        setAuthError(t.errIdleLocked);
        setProfile(null);
        await signOutDrugs().catch(() => {});
      }
    }, 15_000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, bump));
      window.clearInterval(timer);
    };
  }, [profile, vault.idleLockMinutes, t.errIdleLocked]);

  // Live portal data subscription
  useEffect(() => {
    if (!profile) return;
    return subscribePortalData(profile, {
      onSettings: setSettings,
      onVaultMeta: setVault,
      onAnnouncements: setAnnouncements,
      onStaff: setStaff,
      onSessions: setSessions,
      onAudit: setAuditLogs,
    });
  }, [profile]);

  const handleSignOut = async () => {
    if (profile) {
      await recordAudit(profile, 'logout').catch(() => {});
      await clearOwnSession(profile.uid).catch(() => {});
    }
    setProfile(null);
    setTab('portal');
    await signOutDrugs().catch(() => {});
  };

  const handleInstallClick = () => {
    if (pwa.isInstallable) {
      pwa.install().catch(() => {});
    } else if (pwa.isIOS) {
      setShowIOSGuide(true);
    }
  };

  const showInstallBtn = !pwa.isInstalled && (pwa.isInstallable || pwa.isIOS);

  const handlePostAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile?.isRootAdmin || !annTitle.trim()) return;
    await postAnnouncement(annTitle, annBody, profile.name);
    await recordAudit(profile, 'announcement_post', { targetName: annTitle.trim() });
    setAnnTitle('');
    setAnnBody('');
    setAnnModalOpen(false);
    showToast(t.saved);
  };

  const handleDeleteAnnouncement = async (id: string, title: string) => {
    if (!profile?.isRootAdmin) return;
    await deleteAnnouncement(id);
    await recordAudit(profile, 'announcement_delete', { targetName: title });
  };

  if (!authReady) {
    return (
      <div className="dg-auth-page">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div className="dg-brand-mark">
            <Shield size={22} />
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--dg-text-muted)' }}>{t.loading}</div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <>
        <AuthGate
          t={t}
          lang={lang}
          setLang={setLang}
          theme={theme}
          toggleTheme={() => setTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
          portalName={settings.portalName}
          externalError={authError}
          onClearExternalError={() => setAuthError(null)}
          installButtonVisible={showInstallBtn}
          onInstallClick={handleInstallClick}
        />
        {showIOSGuide && (
          <div className="dg-modal-backdrop" role="dialog" aria-modal="true">
            <div className="dg-modal dg-modal-sm">
              <div className="dg-modal-header">
                <h3 className="dg-modal-title">{t.iosInstallTitle}</h3>
                <button type="button" className="dg-icon-btn" onClick={() => setShowIOSGuide(false)} aria-label={t.close}>
                  <X size={16} />
                </button>
              </div>
              <p className="dg-panel-sub" style={{ marginBottom: 8 }}>{t.iosInstallStep1}</p>
              <p className="dg-panel-sub" style={{ marginBottom: 0 }}>{t.iosInstallStep2}</p>
              <div className="dg-modal-footer">
                <button type="button" className="dg-btn dg-btn-primary" onClick={() => setShowIOSGuide(false)}>
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  const canUsers = profile.isRootAdmin || profile.permissions.canManageSessions;
  const canAudit = profile.isRootAdmin || profile.permissions.canViewAudit || profile.permissions.canManageSessions;
  const canVault = profile.isRootAdmin;

  const navItems: Array<{ id: AppTab; label: string; icon: React.ReactNode }> = [
    { id: 'portal', label: t.navPortal, icon: <Home size={18} /> },
    { id: 'workspace', label: t.navWorkspace, icon: <ExternalLink size={18} /> },
    ...(canUsers ? [{ id: 'users' as AppTab, label: t.navUsers, icon: <Users size={18} /> }] : []),
    ...(canAudit ? [{ id: 'audit' as AppTab, label: t.navAudit, icon: <Activity size={18} /> }] : []),
    ...(canVault ? [{ id: 'vault' as AppTab, label: t.navVault, icon: <Lock size={18} /> }] : []),
  ];

  const roleLabel =
    profile.role === 'root_admin'
      ? t.roleRootAdmin
      : ROLE_MAP[profile.role]
        ? t[ROLE_MAP[profile.role].labelKey]
        : profile.role;

  const activeCount = staff.filter((s) => s.active === true).length;
  const blockedCount = staff.filter((s) => s.active !== true).length;
  const currentTabLabel = navItems.find((n) => n.id === tab)?.label || t.navPortal;

  return (
    <div className="dg-shell">
      {/* Desktop Sidebar */}
      <aside className="dg-sidebar">
        <div className="dg-sidebar-brand">
          <div className="dg-brand-mark" aria-hidden="true">
            <Shield size={20} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="dg-sidebar-brand-name">{settings.portalName}</div>
            {settings.organizationName && settings.organizationName !== settings.portalName && (
              <div className="dg-sidebar-brand-sub">{settings.organizationName}</div>
            )}
          </div>
        </div>

        <nav className="dg-nav-list" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`dg-nav-item ${tab === item.id ? 'active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="dg-sidebar-foot">
          {showInstallBtn && (
            <button type="button" className="dg-btn dg-btn-secondary dg-btn-block dg-btn-sm" onClick={handleInstallClick}>
              <Download size={15} />
              <span>{t.installApp}</span>
            </button>
          )}
          <div className="dg-profile-line">
            <div className="dg-profile-name">{profile.name}</div>
            <div className="dg-profile-meta">{roleLabel}</div>
          </div>
          <button type="button" className="dg-btn dg-btn-ghost dg-btn-block dg-btn-sm" onClick={handleSignOut}>
            <LogOut size={15} />
            <span>{t.signOut}</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="dg-main-col">
        <header className="dg-topbar">
          <div className="dg-topbar-title">{currentTabLabel}</div>
          <div className="dg-topbar-actions">
            <div className="dg-seg" role="group" aria-label="Language">
              {(['ku', 'ar', 'en'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  className={lang === code ? 'active' : ''}
                  onClick={() => setLang(code)}
                >
                  {code === 'ku' ? 'ک' : code === 'ar' ? 'ع' : 'EN'}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="dg-icon-btn"
              onClick={() => setTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? t.lightMode : t.darkMode}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              type="button"
              className="dg-icon-btn"
              onClick={handleSignOut}
              aria-label={t.signOut}
              title={t.signOut}
            >
              <LogOut size={17} />
            </button>
          </div>
        </header>

        <main className="dg-content">
          {vault.systemLocked && (
            <div className="dg-alert dg-alert-danger">
              <Lock size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{vault.lockMessage || t.errSystemLocked}</span>
            </div>
          )}

          {tab === 'portal' && (
            <>
              <section className="dg-panel">
                <div className="dg-panel-header" style={{ marginBottom: 0 }}>
                  <div>
                    <h1 className="dg-panel-title" style={{ fontSize: '1.3rem' }}>
                      {t.welcomePrefix} {profile.name}
                    </h1>
                    <div className="dg-meta-line" style={{ marginTop: 6 }}>
                      <span>{t.yourRole}: {roleLabel}</span>
                      <span className="dg-sep">·</span>
                      <span className={vault.systemLocked ? 'dg-status-text-danger' : 'dg-status-text-ok'}>
                        {vault.systemLocked ? t.lockedLabel : t.protectedLabel}
                      </span>
                    </div>
                  </div>
                  {(profile.isRootAdmin || profile.permissions.canLaunchWorkspace) && (
                    <button type="button" className="dg-btn dg-btn-primary" onClick={() => setTab('workspace')}>
                      <ExternalLink size={16} />
                      <span>{t.openSystemBtn}</span>
                    </button>
                  )}
                </div>
              </section>

              {canUsers && (
                <div className="dg-stats-row">
                  <div className="dg-stat-cell">
                    <div className="dg-stat-label">{t.quickStatsUsers}</div>
                    <div className="dg-stat-value">{staff.length}</div>
                  </div>
                  <div className="dg-stat-cell">
                    <div className="dg-stat-label">{t.quickStatsActive}</div>
                    <div className="dg-stat-value">{activeCount}</div>
                  </div>
                  <div className="dg-stat-cell">
                    <div className="dg-stat-label">{t.quickStatsBlocked}</div>
                    <div className="dg-stat-value">{blockedCount}</div>
                  </div>
                  <div className="dg-stat-cell">
                    <div className="dg-stat-label">{t.quickStatsSessions}</div>
                    <div className="dg-stat-value">{sessions.length}</div>
                  </div>
                </div>
              )}

              <div className="dg-grid-2">
                <section className="dg-panel">
                  <h2 className="dg-panel-title" style={{ marginBottom: 10 }}>{t.permissionsTitle}</h2>
                  <div className="dg-list">
                    {ALL_PERMISSION_KEYS.map((key) => {
                      const allowed = profile.isRootAdmin || profile.permissions[key];
                      return (
                        <div key={key} className="dg-list-row" style={{ padding: '9px 0' }}>
                          <span style={{ fontSize: '0.88rem' }}>{t[PERM_LABEL_MAP[key]]}</span>
                          <span className={allowed ? 'dg-status-text-ok' : 'dg-hint'} style={{ fontSize: '0.8rem' }}>
                            {allowed ? t.enabledText : t.disabledText}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="dg-panel">
                  <div className="dg-panel-header">
                    <h2 className="dg-panel-title">{t.announcementsTitle}</h2>
                    {profile.isRootAdmin && (
                      <button type="button" className="dg-btn dg-btn-secondary dg-btn-sm" onClick={() => setAnnModalOpen(true)}>
                        <Plus size={14} />
                        <span>{t.addAnnouncement}</span>
                      </button>
                    )}
                  </div>
                  {announcements.length === 0 ? (
                    <p className="dg-hint" style={{ margin: 0 }}>{t.announcementsEmpty}</p>
                  ) : (
                    <div className="dg-list">
                      {announcements.map((a) => (
                        <div key={a.id} className="dg-list-row" style={{ alignItems: 'flex-start' }}>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{a.title}</div>
                            {a.body && <p className="dg-panel-sub" style={{ marginTop: 4 }}>{a.body}</p>}
                            <div className="dg-meta-line" style={{ marginTop: 4 }}>
                              <span>{a.createdByName}</span>
                              <span className="dg-sep">·</span>
                              <span className="dg-num">{new Date(a.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                          {profile.isRootAdmin && (
                            <button
                              type="button"
                              className="dg-btn dg-btn-ghost dg-btn-sm"
                              style={{ color: 'var(--dg-danger)' }}
                              onClick={() => handleDeleteAnnouncement(a.id, a.title)}
                              aria-label={t.delete}
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </>
          )}

          {tab === 'workspace' && (
            <WorkspaceView
              t={t}
              profile={profile}
              vaultMeta={vault}
              onGoVault={() => setTab('vault')}
              showToast={showToast}
            />
          )}

          {tab === 'users' && canUsers && (
            <UsersView
              t={t}
              profile={profile}
              staff={staff}
              sessions={sessions}
              showToast={showToast}
            />
          )}

          {tab === 'audit' && canAudit && (
            <AuditView
              t={t}
              profile={profile}
              logs={auditLogs}
              sessions={sessions}
              staff={staff}
              showToast={showToast}
            />
          )}

          {tab === 'vault' && canVault && (
            <VaultView
              t={t}
              profile={profile}
              vault={vault}
              settings={settings}
              showToast={showToast}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="dg-bottom-nav" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`dg-bottom-btn ${tab === item.id ? 'active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Add Announcement Modal */}
      {annModalOpen && (
        <div className="dg-modal-backdrop" role="dialog" aria-modal="true">
          <div className="dg-modal dg-modal-sm">
            <div className="dg-modal-header">
              <h3 className="dg-modal-title">{t.addAnnouncement}</h3>
              <button type="button" className="dg-icon-btn" onClick={() => setAnnModalOpen(false)} aria-label={t.close}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handlePostAnnouncement}>
              <div className="dg-field">
                <label className="dg-label">{t.announcementTitleLabel}</label>
                <input
                  className="dg-input"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  required
                />
              </div>
              <div className="dg-field">
                <label className="dg-label">{t.announcementBodyLabel}</label>
                <textarea
                  className="dg-textarea"
                  value={annBody}
                  onChange={(e) => setAnnBody(e.target.value)}
                />
              </div>
              <div className="dg-modal-footer">
                <button type="button" className="dg-btn dg-btn-secondary" onClick={() => setAnnModalOpen(false)}>
                  {t.cancel}
                </button>
                <button type="submit" className="dg-btn dg-btn-primary">
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showIOSGuide && (
        <div className="dg-modal-backdrop" role="dialog" aria-modal="true">
          <div className="dg-modal dg-modal-sm">
            <div className="dg-modal-header">
              <h3 className="dg-modal-title">{t.iosInstallTitle}</h3>
              <button type="button" className="dg-icon-btn" onClick={() => setShowIOSGuide(false)} aria-label={t.close}>
                <X size={16} />
              </button>
            </div>
            <p className="dg-panel-sub" style={{ marginBottom: 8 }}>{t.iosInstallStep1}</p>
            <p className="dg-panel-sub" style={{ marginBottom: 0 }}>{t.iosInstallStep2}</p>
            <div className="dg-modal-footer">
              <button type="button" className="dg-btn dg-btn-primary" onClick={() => setShowIOSGuide(false)}>
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="dg-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
};
