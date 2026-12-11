import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  Lock,
  LogIn,
  MessageSquare,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  UserPlus,
  WifiOff,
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
    heroTitle:
      lang === 'en'
        ? 'Connect Online & Offline in One Place'
        : lang === 'ar'
          ? 'تواصل أونلاين وأوفلاين في مكان واحد'
          : 'پەیوەندیی ئۆنڵاین و ئۆفڵاین لە یەک شوێن',
    heroSubtitle:
      lang === 'en'
        ? 'Sign in or create your KUCHAT account to access social feed, stories, group chats, and voice/video calling.'
        : lang === 'ar'
          ? 'سجّل الدخول أو أنشئ حسابك للدخول إلى المنشورات والقصص والدردشة والمكالمات.'
          : 'بچۆ ژوورەوە یان هەژماری نوێ دروست بکە بۆ بینینی سۆشیاڵ، ستۆری، چات و پەیوەندییەکان.',
    feat1:
      lang === 'en' ? 'Encrypted & Secure Accounts' : lang === 'ar' ? 'حسابات محمية ومشفرة' : 'هەژماری پارێزراو',
    feat2:
      lang === 'en' ? 'Offline SQLite + Auto Sync' : lang === 'ar' ? 'حفظ محلي SQLite ومزامنة تلقائية' : 'چات و سۆشیاڵی ئۆفڵاین',
    feat3:
      lang === 'en' ? 'Voice & Video Calling' : lang === 'ar' ? 'مكالمات صوت وفيديو' : 'تەلەفۆنی دەنگی و ڤیدیۆیی',
    tabLogin: lang === 'en' ? 'Sign In' : lang === 'ar' ? 'تسجيل الدخول' : 'چوونەژوورەوە',
    tabRegister: lang === 'en' ? 'Create Account' : lang === 'ar' ? 'حساب جديد' : 'هەژماری نوێ',
    idLabel:
      lang === 'en'
        ? 'Username, Phone, or Email'
        : lang === 'ar'
          ? 'اسم المستخدم أو رقم الهاتف أو البريد'
          : 'یوزەرنەیم، ژمارەی مۆبایل، یان ئیمێڵ',
    idPlaceholder: lang === 'en' ? 'amin_rst or 0750... or email' : 'amin_rst یان 0750... یان email',
    passLabel: lang === 'en' ? 'Password' : lang === 'ar' ? 'كلمة المرور' : 'وشەی نهێنی',
    passHint: lang === 'en' ? 'At least 6 characters' : lang === 'ar' ? '6 أحرف على الأقل' : 'لانیکەم ٦ پیت یان ژمارە',
    forgotPass: lang === 'en' ? 'Forgot password?' : lang === 'ar' ? 'نسيت كلمة المرور؟' : 'وشەی نهێنیم لەبیرچووە',
    fullNameLabel: lang === 'en' ? 'Full Name' : lang === 'ar' ? 'الاسم الكامل' : 'ناوی تەواو',
    fullNamePlaceholder:
      lang === 'en' ? 'Your display name' : lang === 'ar' ? 'الاسم الظاهر في الدردشة' : 'ناوەکەت لە چات و سۆشیاڵ',
    handleLabel:
      lang === 'en'
        ? 'Username (English letters/numbers)'
        : lang === 'ar'
          ? 'اسم المستخدم (أحرف إنجليزية)'
          : 'یوزەرنەیم بە ئینگلیزی',
    contactLabel:
      lang === 'en'
        ? 'Phone Number or Email'
        : lang === 'ar'
          ? 'رقم الهاتف أو البريد الإلكتروني'
          : 'ژمارەی مۆبایل یان ئیمێڵ',
    contactPlaceholder: lang === 'en' ? '07501234567 or name@gmail.com' : '07501234567 یان name@gmail.com',
    createBtn: lang === 'en' ? 'Create Account & Enter' : lang === 'ar' ? 'إنشاء الحساب والدخول' : 'دروستکردنی هەژمار و چوونەژوورەوە',
    needFields:
      lang === 'en'
        ? 'Please fill in all required fields.'
        : lang === 'ar'
          ? 'يرجى ملء جميع الحقول المطلوبة.'
          : 'تکایە هەموو خانە پێویستەکان پڕبکەرەوە.',
    resetNeedEmail:
      lang === 'en'
        ? 'Enter your registered email address above first.'
        : lang === 'ar'
          ? 'أدخل بريدك الإلكتروني المسجل أعلاه أولاً.'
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
    <div className="kc-shell">
      <header className="kc-topbar">
        <div className="kc-brand-wrap">
          <span className="kc-brand-logo">{t.appName}</span>
          <span className="kc-meta-line">{t.tagline}</span>
        </div>

        <div className="kc-top-actions">
          <select
            aria-label="Language"
            className="kc-select"
            style={{ width: 'auto', minHeight: 40, padding: '4px 10px' }}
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
      </header>

      <main className="kc-auth-stage">
        <section className="kc-auth-hero">
          <div className="kc-auth-badge">
            <Sparkles size={15} /> KUCHAT + Plus
          </div>
          <h1 className="kc-auth-heading">{L.heroTitle}</h1>
          <p className="kc-auth-sub">{L.heroSubtitle}</p>

          <div className="kc-auth-features">
            <div className="kc-auth-feat-item">
              <ShieldCheck size={18} className="kc-accent-icon" />
              <span>{L.feat1}</span>
            </div>
            <div className="kc-auth-feat-item">
              <WifiOff size={18} className="kc-accent-icon" />
              <span>{L.feat2}</span>
            </div>
            <div className="kc-auth-feat-item">
              <Phone size={18} className="kc-accent-icon" />
              <span>{L.feat3}</span>
            </div>
            <div className="kc-auth-feat-item">
              <MessageSquare size={18} className="kc-accent-icon" />
              <span>{t.navChats}</span>
            </div>
          </div>
        </section>

        <section className="kc-card kc-auth-card" aria-label={t.accountTitle}>
          <div className="kc-modal-header">
            <div className="kc-modal-title-group">
              <Lock size={20} className="kc-accent-icon" />
              <h2 style={{ margin: 0, fontSize: '1.12rem' }}>{t.signInTitle}</h2>
            </div>
          </div>

          <div className="kc-segment-row" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            <button
              type="button"
              className={`kc-seg-btn ${authTab === 'login' ? 'active' : ''}`}
              onClick={() => {
                setAuthTab('login');
                setErrMsg('');
                setInfoMsg('');
              }}
            >
              <LogIn size={16} /> {L.tabLogin}
            </button>
            <button
              type="button"
              className={`kc-seg-btn ${authTab === 'register' ? 'active' : ''}`}
              onClick={() => {
                setAuthTab('register');
                setErrMsg('');
                setInfoMsg('');
              }}
            >
              <UserPlus size={16} /> {L.tabRegister}
            </button>
          </div>

          {errMsg && <div className="kc-alert-banner danger">{errMsg}</div>}
          {infoMsg && <div className="kc-alert-banner warn">{infoMsg}</div>}

          {authTab === 'login' ? (
            <form onSubmit={(e) => void handleSignIn(e)} className="kc-subsection">
              <label className="kc-meta-line">{L.idLabel}</label>
              <input
                className="kc-input"
                autoComplete="username"
                placeholder={L.idPlaceholder}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />

              <label className="kc-meta-line">{L.passLabel}</label>
              <div className="kc-code-copy-box">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="kc-input"
                  autoComplete="current-password"
                  placeholder="••••••"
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

              <button type="submit" className="kc-btn primary large" disabled={busy}>
                <LogIn size={17} /> {L.tabLogin}
              </button>

              <button
                type="button"
                className="kc-btn"
                disabled={busy}
                onClick={() => void handleForgot()}
              >
                {L.forgotPass}
              </button>
            </form>
          ) : (
            <form onSubmit={(e) => void handleRegister(e)} className="kc-subsection">
              <label className="kc-meta-line">{L.fullNameLabel}</label>
              <input
                className="kc-input"
                autoComplete="name"
                placeholder={L.fullNamePlaceholder}
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
              />

              <label className="kc-meta-line">{L.handleLabel}</label>
              <input
                className="kc-input mono"
                autoComplete="username"
                placeholder="amin_rst"
                value={regUsername}
                onChange={(e) => setRegUsername(e.target.value.replace(/^@+/, ''))}
              />

              <label className="kc-meta-line">{L.contactLabel}</label>
              <input
                className="kc-input"
                autoComplete="email"
                placeholder={L.contactPlaceholder}
                value={regContact}
                onChange={(e) => setRegContact(e.target.value)}
              />

              <label className="kc-meta-line">{L.passLabel}</label>
              <div className="kc-code-copy-box">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="kc-input"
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

              <button type="submit" className="kc-btn primary large" disabled={busy}>
                <UserPlus size={17} /> {L.createBtn}
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
};
