import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  LogIn,
  Moon,
  Sun,
  UserPlus,
} from 'lucide-react';
import { type LangCode, type SocialUser, type ThemeMode } from '../core/socialCore';
import { type SocialStrings } from '../i18n';
import {
  formatFriendlyAuthError,
  registerKuchatAccount,
  resetKuchatPassword,
  signInKuchatAccount,
} from '../services/firebaseSocial';

interface AuthLandingProps {
  t: SocialStrings;
  lang: LangCode;
  theme: ThemeMode;
  onChangeLang: (lang: LangCode) => void;
  onToggleTheme: () => void;
  onAuthenticated: (profile?: SocialUser) => void;
}

export const AuthLanding: React.FC<AuthLandingProps> = ({
  t,
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
  onAuthenticated,
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [identifier, setIdentifier] = useState('');
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regContact, setRegContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const L = {
    tabLogin: lang === 'en' ? 'Log In' : lang === 'ar' ? 'تسجيل الدخول' : 'چوونەژوورەوە',
    tabRegister: lang === 'en' ? 'Create New Account' : lang === 'ar' ? 'إنشاء حساب جديد' : 'دروستکردنی هەژماری نوێ',
    backLogin: lang === 'en' ? 'Already have an account? Log In' : lang === 'ar' ? 'لديك حساب بالفعل؟ تسجيل الدخول' : 'پێشتر هەژمارت هەیە؟ چوونەژوورەوە',
    idPlaceholder: lang === 'en' ? 'Username, phone number, or email' : lang === 'ar' ? 'اسم المستخدم أو رقم الهاتف أو البريد' : 'یوزەرنەیم، ژمارەی مۆبایل، یان ئیمێڵ',
    passPlaceholder: lang === 'en' ? 'Password' : lang === 'ar' ? 'كلمة المرور' : 'وشەی نهێنی',
    passHint: lang === 'en' ? 'New password (6+ characters)' : lang === 'ar' ? 'كلمة مرور جديدة (6+ أحرف)' : 'وشەی نهێنی نوێ (٦ پیت یان زیاتر)',
    forgotPass: lang === 'en' ? 'Forgot password?' : lang === 'ar' ? 'هل نسيت كلمة المرور؟' : 'وشەی نهێنیت لەبیرچووە؟',
    fullNamePlaceholder: lang === 'en' ? 'Full name' : lang === 'ar' ? 'الاسم الكامل' : 'ناوی تەواو',
    handlePlaceholder: lang === 'en' ? 'Username (e.g. amin_rst)' : lang === 'ar' ? 'اسم المستخدم (مثال: amin_rst)' : 'یوزەرنەیم بە ئینگلیزی (نموونە: amin_rst)',
    contactPlaceholder: lang === 'en' ? 'Phone number or email' : lang === 'ar' ? 'رقم الهاتف أو البريد الإلكتروني' : 'ژمارەی مۆبایل یان ئیمێڵ',
    createBtn: lang === 'en' ? 'Sign Up' : lang === 'ar' ? 'إنشاء الحساب' : 'دروستکردنی هەژمار',
    orLabel: lang === 'en' ? 'or' : lang === 'ar' ? 'أو' : 'یان',
    needFields:
      lang === 'en'
        ? 'Please fill in all required fields.'
        : lang === 'ar'
          ? 'يرجى ملء جميع الحقول المطلوبة.'
          : 'تکایە هەموو خانە پێویستەکان پڕبکەرەوە.',
    resetNeedEmail:
      lang === 'en'
        ? 'Enter your email address in the field above first.'
        : lang === 'ar'
          ? 'أدخل بريدك الإلكتروني في الحقل أعلاه أولاً.'
          : 'سەرەتا ئیمێڵە تۆمارکراوەکەت لە خانەی سەرەوە بنووسە.',
    resetSent:
      lang === 'en'
        ? 'Password reset link sent to your email.'
        : lang === 'ar'
          ? 'تم إرسال رابط استعادة كلمة المرور.'
          : 'لینکی گۆڕینی وشەی نهێنی نێردرا بۆ ئیمێڵەکەت.',
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setErrMsg(L.needFields);
      return;
    }
    setBusy(true);
    setErrMsg('');
    setInfoMsg('');
    try {
      await signInKuchatAccount(identifier, password);
      setPassword('');
      onAuthenticated();
    } catch (err) {
      setErrMsg(formatFriendlyAuthError(err, lang));
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regUsername.trim() || !password) {
      setErrMsg(L.needFields);
      return;
    }
    setBusy(true);
    setErrMsg('');
    setInfoMsg('');
    try {
      const res = await registerKuchatAccount({
        displayName: regName,
        username: regUsername,
        contact: regContact,
        password,
      });
      setPassword('');
      onAuthenticated(res.profile);
    } catch (err) {
      setErrMsg(formatFriendlyAuthError(err, lang));
    } finally {
      setBusy(false);
    }
  };

  const handleForgot = async () => {
    const clean = identifier.trim();
    if (!clean.includes('@') || clean.startsWith('@')) {
      setErrMsg(L.resetNeedEmail);
      return;
    }
    setBusy(true);
    setErrMsg('');
    setInfoMsg('');
    try {
      await resetKuchatPassword(clean);
      setInfoMsg(L.resetSent);
    } catch (err) {
      setErrMsg(formatFriendlyAuthError(err, lang));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="kc-shell kc-auth-shell">
      <div className="kc-auth-lang-bar">
        <select
          aria-label="Language"
          className="kc-select"
          style={{ width: 'auto', minHeight: 38, padding: '4px 10px' }}
          value={lang}
          onChange={(e) => onChangeLang(e.target.value as LangCode)}
        >
          <option value="ckb">کوردی</option>
          <option value="ar">العربية</option>
          <option value="en">EN</option>
        </select>

        <button type="button" className="kc-icon-btn" aria-label="Toggle Theme" onClick={onToggleTheme}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <main className="kc-auth-center">
        <div className="kc-auth-brand-header">
          <div className="kc-auth-logo-circle" aria-hidden="true">
            <img
              src="/social/pwa-192x192.png"
              alt="KUCHAT"
              style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
            />
          </div>
          <h1 className="kc-auth-wordmark">{t.appName}</h1>
        </div>

        <section className="kc-card kc-auth-card" aria-label={t.accountTitle}>
          {errMsg && <div className="kc-alert-banner danger">{errMsg}</div>}
          {infoMsg && <div className="kc-alert-banner warn">{infoMsg}</div>}

          {authTab === 'login' ? (
            <form onSubmit={(e) => void handleSignIn(e)} className="kc-subsection">
              <input
                className="kc-input kc-auth-input"
                autoComplete="username"
                placeholder={L.idPlaceholder}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />

              <div className="kc-code-copy-box">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="kc-input kc-auth-input"
                  autoComplete="current-password"
                  placeholder={L.passPlaceholder}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="kc-icon-btn"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <button type="submit" className="kc-btn kc-fb-primary large" disabled={busy}>
                <LogIn size={18} /> {L.tabLogin}
              </button>

              <button
                type="button"
                className="kc-auth-forgot-link"
                disabled={busy}
                onClick={() => void handleForgot()}
              >
                {L.forgotPass}
              </button>

              <div className="kc-auth-divider">
                <span>{L.orLabel}</span>
              </div>

              <button
                type="button"
                className="kc-btn kc-fb-green large"
                onClick={() => {
                  setAuthTab('register');
                  setErrMsg('');
                  setInfoMsg('');
                }}
              >
                <UserPlus size={18} /> {L.tabRegister}
              </button>
            </form>
          ) : (
            <form onSubmit={(e) => void handleRegister(e)} className="kc-subsection">
              <input
                className="kc-input kc-auth-input"
                autoComplete="name"
                placeholder={L.fullNamePlaceholder}
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
              />

              <input
                className="kc-input kc-auth-input mono"
                autoComplete="username"
                placeholder={L.handlePlaceholder}
                value={regUsername}
                onChange={(e) => setRegUsername(e.target.value.replace(/^@+/, ''))}
              />

              <input
                className="kc-input kc-auth-input"
                autoComplete="email"
                placeholder={L.contactPlaceholder}
                value={regContact}
                onChange={(e) => setRegContact(e.target.value)}
              />

              <div className="kc-code-copy-box">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="kc-input kc-auth-input"
                  autoComplete="new-password"
                  placeholder={L.passHint}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="kc-icon-btn"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <button type="submit" className="kc-btn kc-fb-green large" disabled={busy}>
                <UserPlus size={18} /> {L.createBtn}
              </button>

              <button
                type="button"
                className="kc-auth-forgot-link"
                onClick={() => {
                  setAuthTab('login');
                  setErrMsg('');
                  setInfoMsg('');
                }}
              >
                {L.backLogin}
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
};
