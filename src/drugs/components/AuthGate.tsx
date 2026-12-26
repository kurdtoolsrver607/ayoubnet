import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, Moon, Shield, Sun, Download } from 'lucide-react';
import type { DrugsStrings } from '../i18n';
import type { Lang, ThemeMode } from '../types';
import { sendResetEmail, signInWithGooglePopup, signInWithId } from '../firebaseDrugs';

interface AuthGateProps {
  t: DrugsStrings;
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  portalName: string;
  externalError?: string | null;
  onClearExternalError: () => void;
  installButtonVisible: boolean;
  onInstallClick: () => void;
}

const MAX_FAILS = 5;
const LOCK_SECONDS = 30;

export const AuthGate: React.FC<AuthGateProps> = ({
  t,
  lang,
  setLang,
  theme,
  toggleTheme,
  portalName,
  externalError,
  onClearExternalError,
  installButtonVisible,
  onInstallClick,
}) => {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [failCount, setFailCount] = useState(0);
  const [cooldownLeft, setCooldownLeft] = useState(0);

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownLeft((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownLeft]);

  const activeError = error || externalError;

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/too-many-requests') return t.errTooManyAttempts;
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found' ||
      code === 'auth/invalid-email'
    ) {
      return t.errInvalidCreds;
    }
    if (code === 'auth/user-disabled') return t.errBlockedAccount;
    return t.errGeneric;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || cooldownLeft > 0) return;
    setError(null);
    setInfo(null);
    onClearExternalError();

    if (!loginId.trim() || !password) {
      setError(t.errInvalidCreds);
      return;
    }

    setBusy(true);
    try {
      await signInWithId(loginId, password);
      setFailCount(0);
    } catch (err) {
      const nextFails = failCount + 1;
      setFailCount(nextFails);
      if (nextFails >= MAX_FAILS) {
        setCooldownLeft(LOCK_SECONDS);
        setFailCount(0);
        setError(t.errTooManyAttempts);
      } else {
        setError(mapAuthError(err));
      }
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    if (busy || cooldownLeft > 0) return;
    setError(null);
    setInfo(null);
    onClearExternalError();
    setBusy(true);
    try {
      await signInWithGooglePopup();
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setError(mapAuthError(err));
      }
    } finally {
      setBusy(false);
    }
  };

  const handleForgot = async () => {
    const trimmed = loginId.trim().toLowerCase();
    if (!trimmed.includes('@')) {
      setError(t.loginIdPlaceholder);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await sendResetEmail(trimmed);
      setInfo(t.resetSent);
    } catch {
      setError(t.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="dg-auth-page">
      <div className="dg-auth-topbar">
        <div className="dg-seg" role="group" aria-label="Language">
          {(['ku', 'ar', 'en'] as Lang[]).map((code) => (
            <button
              key={code}
              type="button"
              className={lang === code ? 'active' : ''}
              onClick={() => setLang(code)}
            >
              {code === 'ku' ? 'کوردی' : code === 'ar' ? 'عربي' : 'EN'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {installButtonVisible && (
            <button
              type="button"
              className="dg-btn dg-btn-secondary dg-btn-sm"
              onClick={onInstallClick}
            >
              <Download size={15} />
              <span>{t.installApp}</span>
            </button>
          )}
          <button
            type="button"
            className="dg-icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.lightMode : t.darkMode}
            title={theme === 'dark' ? t.lightMode : t.darkMode}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      <main className="dg-auth-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="dg-brand-mark" aria-hidden="true">
            <Shield size={22} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: '1.1rem', lineHeight: 1.2 }}>{portalName}</div>
            {t.portalSubtitle && t.portalSubtitle !== portalName && (
              <div style={{ fontSize: '0.8rem', color: 'var(--dg-text-soft)' }}>{t.portalSubtitle}</div>
            )}
          </div>
        </div>

        <h1 className="dg-auth-title">{t.loginHeading}</h1>
        <p className="dg-auth-sub">{t.loginSub}</p>

        {activeError && (
          <div className="dg-alert dg-alert-danger" style={{ marginBottom: 16 }} role="alert">
            <Lock size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              {activeError}
              {cooldownLeft > 0 ? ` (${t.cooldownWait}: ${cooldownLeft}s)` : ''}
            </span>
          </div>
        )}

        {info && (
          <div className="dg-alert dg-alert-ok" style={{ marginBottom: 16 }}>
            <span>{info}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="dg-field">
            <label className="dg-label" htmlFor="dg-login-id">
              {t.loginIdLabel}
            </label>
            <input
              id="dg-login-id"
              className="dg-input"
              type="text"
              dir="ltr"
              autoComplete="username"
              placeholder={t.loginIdPlaceholder}
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              disabled={busy || cooldownLeft > 0}
              required
            />
          </div>

          <div className="dg-field">
            <label className="dg-label" htmlFor="dg-login-pw">
              {t.passwordLabel}
            </label>
            <div className="dg-input-wrap">
              <input
                id="dg-login-pw"
                className="dg-input"
                type={showPw ? 'text' : 'password'}
                dir="ltr"
                autoComplete="current-password"
                placeholder={t.passwordPlaceholder}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={busy || cooldownLeft > 0}
                required
              />
              <button
                type="button"
                className="dg-input-eye"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? t.hidePassword : t.showPassword}
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="dg-btn dg-btn-primary dg-btn-block"
            disabled={busy || cooldownLeft > 0}
          >
            {busy ? t.signingIn : cooldownLeft > 0 ? `${t.cooldownWait} (${cooldownLeft}s)` : t.signInBtn}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--dg-border)' }} />
          <span style={{ fontSize: '0.78rem', color: 'var(--dg-text-soft)' }}>•</span>
          <div style={{ flex: 1, height: 1, background: 'var(--dg-border)' }} />
        </div>

        <button
          type="button"
          className="dg-btn dg-btn-secondary dg-btn-block"
          onClick={handleGoogle}
          disabled={busy || cooldownLeft > 0}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.65Z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z" />
            <path fill="#FBBC05" d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4-3.1Z" />
            <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.1C6.22 6.86 8.87 4.75 12 4.75Z" />
          </svg>
          <span>{t.signInGoogle}</span>
        </button>

        {loginId.includes('@') && (
          <div style={{ marginTop: 14, textAlign: 'center' }}>
            <button
              type="button"
              className="dg-btn dg-btn-ghost dg-btn-sm"
              onClick={handleForgot}
              disabled={busy}
            >
              {t.forgotPassword}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
