import React, { useState } from 'react';
import { Eye, EyeOff, LogOut, Moon, Sun, ShieldAlert, Copy, Check, WifiOff } from 'lucide-react';
import type { Dict } from '../i18n';
import type { AuthUserProfile, Lang, ThemeMode } from '../types';
import { resetPassword, signInEmail, signInGoogle } from '../firebaseSync';
import { copyText } from '../feedback';

interface AuthGateProps {
  t: Dict;
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  unauthorizedUser: { uid: string; email: string } | null;
  onSignOut: () => void;
  cachedProfile: AuthUserProfile | null;
  onContinueOffline: () => void;
}

export const AuthGate: React.FC<AuthGateProps> = ({
  t,
  lang,
  setLang,
  theme,
  toggleTheme,
  unauthorizedUser,
  onSignOut,
  cachedProfile,
  onContinueOffline,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!email.trim() || !password) {
      setError(t.requiredField);
      return;
    }
    setLoading(true);
    try {
      await signInEmail(email, password);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('invalid-credential') || msg.includes('wrong-password') || msg.includes('user-not-found')) {
        setError(lang === 'en' ? 'Incorrect email or password.' : lang === 'ar' ? 'البريد أو كلمة المرور غير صحيحة.' : 'ئیمەیڵ یان پاسۆرد هەڵەیە.');
      } else if (msg.includes('too-many-requests')) {
        setError(lang === 'en' ? 'Too many attempts. Try again later.' : lang === 'ar' ? 'محاولات كثيرة، حاول لاحقاً.' : 'هەوڵدانەکان زۆر بوون، کەمێک دواتر هەوڵبدە.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setInfo('');
    setLoading(true);
    try {
      await signInGoogle();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('popup-closed-by-user')) {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    setError('');
    setInfo('');
    if (!email.trim() || !email.includes('@')) {
      setError(lang === 'en' ? 'Enter the Admin email first.' : lang === 'ar' ? 'أدخل بريد المدير أولاً.' : 'سەرەتا ئیمەیڵی ئەدمین بنووسە.');
      return;
    }
    try {
      await resetPassword(email);
      setInfo(t.resetSent);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleCopyUid = async () => {
    if (!unauthorizedUser) return;
    await copyText(unauthorizedUser.uid);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="if-auth-page">
      <div className="if-auth-card glass-strong">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="if-brand-logo">
              <svg width="24" height="24" viewBox="0 0 128 128" fill="none" aria-hidden="true">
                <path d="M30 34H98V42H30V34ZM30 58H98V66H30V58ZM30 82H68V90H30V82ZM30 34H38V90H30V34ZM90 34H98V68H90V34Z" fill="#fff"/>
                <circle cx="84" cy="84" r="14" stroke="#fff" strokeWidth="7"/>
                <path d="M94.5 94.5L104 104" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div className="if-brand-title">{t.appName}</div>
              <div className="if-brand-sub">{t.appSubtitle}</div>
            </div>
          </div>
          <button type="button" className="if-btn if-btn-glass if-btn-icon" onClick={toggleTheme} aria-label={t.theme}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="if-segmented cols-3" style={{ marginBottom: 20 }}>
          {(['ku', 'ar', 'en'] as Lang[]).map((l) => (
            <button key={l} type="button" className={`if-seg-btn ${lang === l ? 'active' : ''}`} onClick={() => setLang(l)}>
              {l === 'ku' ? 'کوردی' : l === 'ar' ? 'العربية' : 'English'}
            </button>
          ))}
        </div>

        {unauthorizedUser ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center' }}>
            <div style={{ width: 52, height: 52, borderRadius: 16, margin: '0 auto', background: 'var(--danger-soft)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldAlert size={26} />
            </div>
            <h1 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>{t.unauthorizedTitle}</h1>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {t.unauthorizedDesc}
            </p>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{unauthorizedUser.email}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 12, background: 'var(--input-bg)', border: '1px solid var(--glass-border)' }}>
              <code className="tabular" style={{ flex: 1, fontSize: '0.78rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {unauthorizedUser.uid}
              </code>
              <button type="button" className="if-btn if-btn-glass if-btn-sm" onClick={handleCopyUid}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? t.copied : t.copy}
              </button>
            </div>
            <button type="button" className="if-btn if-btn-danger" onClick={onSignOut}>
              <LogOut size={16} />
              {t.signOut}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <h1 style={{ margin: '0 0 6px', fontSize: '1.22rem', fontWeight: 800 }}>{t.signInTitle}</h1>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{t.signInDesc}</p>
            </div>

            {error && (
              <div style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--danger-soft)', color: 'var(--danger)', fontSize: '0.84rem', fontWeight: 600 }}>
                {error}
              </div>
            )}
            {info && (
              <div style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--ok-soft)', color: 'var(--ok)', fontSize: '0.84rem', fontWeight: 600 }}>
                {info}
              </div>
            )}

            <label className="if-field">
              <span className="if-label">{t.usernameOrEmail}</span>
              <input
                type="text"
                className="if-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                autoCapitalize="none"
                dir="ltr"
                placeholder="ahmad / admin@gmail.com"
                required
              />
            </label>

            <label className="if-field">
              <span className="if-label">{t.password}</span>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPw ? 'text' : 'password'}
                  className="if-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  dir="ltr"
                  style={{ paddingInlineEnd: 46 }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', insetInlineEnd: 8, width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}
                  aria-label="Toggle password"
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <button type="submit" className="if-btn if-btn-primary" disabled={loading} style={{ width: '100%', minHeight: 50, marginTop: 4 }}>
              {loading ? '...' : t.signInBtn}
            </button>

            <button type="button" className="if-btn if-btn-glass" disabled={loading} onClick={handleGoogle} style={{ width: '100%' }}>
              {t.signInGoogle}
            </button>

            <button type="button" className="if-btn if-btn-ghost" onClick={handleForgot} style={{ alignSelf: 'center', minHeight: 36, fontSize: '0.84rem' }}>
              {t.forgotPassword}
            </button>

            {cachedProfile && (
              <button type="button" className="if-btn if-btn-glass" onClick={onContinueOffline} style={{ width: '100%', marginTop: 4 }}>
                <WifiOff size={16} />
                {t.offlineContinue} ({cachedProfile.name})
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
