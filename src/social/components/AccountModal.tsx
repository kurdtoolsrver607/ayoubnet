import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Camera,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { AvatarImg } from './AvatarImg';
import { type LangCode, type SocialUser, normalizeUsername } from '../core/socialCore';
import { type SocialStrings } from '../i18n';
import {
  formatFriendlyAuthError,
  isSocialAdmin,
  registerKuchatAccount,
  resetKuchatPassword,
  signInKuchatAccount,
  signOutFirebaseUser,
} from '../services/firebaseSocial';

interface AccountModalProps {
  t: SocialStrings;
  lang: LangCode;
  isOpen: boolean;
  currentUser: SocialUser;
  isFirebaseAuthed: boolean;
  firebaseEmail?: string | null;
  onClose: () => void;
  onSaveProfile: (patch: {
    username: string;
    displayName: string;
    phone: string;
    bio: string;
    friendsOnlyMessages?: boolean;
  }) => Promise<void>;
  onUploadAvatar?: (file: File) => Promise<void>;
  onRemoveAvatar?: () => Promise<void>;
  onRegisteredProfile?: (profile: SocialUser) => void;
  onToast: (msg: string) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  t,
  lang,
  isOpen,
  currentUser,
  isFirebaseAuthed,
  firebaseEmail,
  onClose,
  onSaveProfile,
  onUploadAvatar,
  onRemoveAvatar,
  onRegisteredProfile,
  onToast,
}) => {
  // Sign In / Register state
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [identifier, setIdentifier] = useState('');
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regContact, setRegContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Authenticated profile edit state
  const [username, setUsername] = useState(currentUser.username);
  const [displayName, setDisplayName] = useState(currentUser.displayName);
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [bio, setBio] = useState(currentUser.bio || '');
  const [friendsOnlyMessages, setFriendsOnlyMessages] = useState(Boolean(currentUser.friendsOnlyMessages));

  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setErrMsg('');
    setInfoMsg('');
    setUsername(currentUser.username);
    setDisplayName(currentUser.displayName);
    setPhone(currentUser.phone || '');
    setBio(currentUser.bio || '');
    setFriendsOnlyMessages(Boolean(currentUser.friendsOnlyMessages));
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const L = {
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
    passHintPlaceholder:
      lang === 'en' ? 'At least 6 characters' : lang === 'ar' ? '6 أحرف على الأقل' : 'لانیکەم ٦ پیت یان ژمارە',
    forgotPass:
      lang === 'en' ? 'Forgot password?' : lang === 'ar' ? 'نسيت كلمة المرور؟' : 'وشەی نهێنیم لەبیرچووە',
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
    contactPlaceholder:
      lang === 'en' ? '07501234567 or name@gmail.com' : '07501234567 یان name@gmail.com',
    createAccBtn: lang === 'en' ? 'Create Account' : lang === 'ar' ? 'إنشاء الحساب' : 'دروستکردنی هەژمار',
    needFields:
      lang === 'en'
        ? 'Please fill in all required fields.'
        : lang === 'ar'
          ? 'يرجى ملء جميع الحقول المطلوبة.'
          : 'تکایە هەموو خانە پێویستەکان پڕبکەرەوە.',
    resetNeedEmail:
      lang === 'en'
        ? 'Enter your registered email address in the field above first.'
        : lang === 'ar'
          ? 'أدخل بريدك الإلكتروني المسجل في الحقل أعلاه أولاً.'
          : 'سەرەتا ئیمێڵە تۆمارکراوەکەت لە خانەی سەرەوە بنووسە.',
    resetSent:
      lang === 'en'
        ? 'Password reset link sent to your email.'
        : lang === 'ar'
          ? 'تم إرسال رابط استعادة كلمة المرور إلى بريدك.'
          : 'لینکی گۆڕینی وشەی نهێنی نێردرا بۆ ئیمێڵەکەت.',
    profileSaved:
      lang === 'en' ? 'Profile saved' : lang === 'ar' ? 'تم حفظ الملف الشخصي' : 'پڕۆفایلەکەت پاشەکەوتکرا',
    signedInToast:
      lang === 'en' ? 'Signed in to KUCHAT' : lang === 'ar' ? 'تم تسجيل الدخول' : 'بە سەرکەوتوویی چوویتە ژوورەوە',
    registeredToast:
      lang === 'en' ? 'Account created!' : lang === 'ar' ? 'تم إنشاء الحساب!' : 'هەژمارەکەت دروستکرا!',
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
      onToast(L.signedInToast);
      onClose();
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
      onRegisteredProfile?.(res.profile);
      setPassword('');
      onToast(L.registeredToast);
      onClose();
    } catch (err) {
      setErrMsg(formatFriendlyAuthError(err, lang));
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = async () => {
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

  const handleSaveProfileForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanHandle = normalizeUsername(username);
    if (!cleanHandle || !displayName.trim()) {
      setErrMsg(L.needFields);
      return;
    }
    setBusy(true);
    setErrMsg('');
    try {
      await onSaveProfile({
        username: cleanHandle,
        displayName: displayName.trim(),
        phone: phone.trim(),
        bio: bio.trim(),
        friendsOnlyMessages,
      });
      onToast(L.profileSaved);
      onClose();
    } catch (err) {
      setErrMsg(formatFriendlyAuthError(err, lang));
    } finally {
      setBusy(false);
    }
  };

  const adminBadge = isSocialAdmin(currentUser, null) || (firebaseEmail ? isSocialAdmin({ ...currentUser, email: firebaseEmail }, null) : false);
  const displayContact =
    currentUser.phone ||
    (firebaseEmail && !firebaseEmail.endsWith('@kuchat.ayoubi.site') ? firebaseEmail : '');

  return (
    <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={t.accountTitle}>
      <div className="kc-modal-card">
        <div className="kc-modal-header">
          <div className="kc-modal-title-group">
            <UserCheck size={20} className="kc-accent-icon" />
            <h3>{t.accountTitle}</h3>
          </div>
          <button type="button" className="kc-icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {errMsg && <div className="kc-alert-banner danger">{errMsg}</div>}
        {infoMsg && <div className="kc-alert-banner warn">{infoMsg}</div>}

        {isFirebaseAuthed ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '6px 0' }}>
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <AvatarImg user={currentUser} size={86} />
                {onUploadAvatar && (
                  <label
                    className="kc-avatar-cam-btn"
                    title="گۆڕینی وێنەی پڕۆفایل"
                    style={{ cursor: busy ? 'not-allowed' : 'pointer' }}
                  >
                    <Camera size={16} />
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      disabled={busy}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setBusy(true);
                        setErrMsg('');
                        try {
                          await onUploadAvatar(file);
                          onToast('وێنەی پڕۆفایل نوێکرایەوە ✓');
                        } catch (err) {
                          setErrMsg(err instanceof Error ? err.message : String(err));
                        } finally {
                          setBusy(false);
                          e.target.value = '';
                        }
                      }}
                    />
                  </label>
                )}
              </div>
              <strong>
                <ShieldCheck size={15} style={{ verticalAlign: 'middle', color: 'var(--kc-success)' }} />{' '}
                {currentUser.displayName}{' '}
                {currentUser.verified && (
                  <BadgeCheck size={15} style={{ verticalAlign: 'middle', color: 'var(--kc-accent)' }} />
                )}
              </strong>
              <span className="kc-meta-line">
                @{currentUser.username}
                {displayContact ? ` · ${displayContact}` : ''}
                {adminBadge ? ' · Admin' : ''}
              </span>
              <div className="kc-btn-row" style={{ justifyContent: 'center' }}>
                {currentUser.avatarUrl && onRemoveAvatar && (
                  <button
                    type="button"
                    className="kc-btn"
                    style={{ minHeight: 36, padding: '4px 10px', fontSize: '0.82rem' }}
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      setErrMsg('');
                      try {
                        await onRemoveAvatar();
                        onToast('وێنەی پڕۆفایل سڕایەوە ✓');
                      } catch (err) {
                        setErrMsg(err instanceof Error ? err.message : String(err));
                      } finally {
                        setBusy(false);
                      }
                    }}
                  >
                    <Trash2 size={14} /> سڕینەوەی وێنەی پڕۆفایل
                  </button>
                )}
                <button
                  type="button"
                  className="kc-btn danger"
                  style={{ minHeight: 36 }}
                  onClick={() => void signOutFirebaseUser()}
                >
                  <LogOut size={16} /> {t.signOutBtn}
                </button>
              </div>
            </div>

            <form onSubmit={(e) => void handleSaveProfileForm(e)} className="kc-subsection">
              <label className="kc-meta-line">{L.fullNameLabel}</label>
              <input
                className="kc-input"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={L.fullNamePlaceholder}
              />

              <label className="kc-meta-line">{L.handleLabel}</label>
              <input
                className="kc-input mono"
                value={username}
                onChange={(e) => setUsername(e.target.value.replace(/^@+/, ''))}
                placeholder="amin_rst"
              />

              <label className="kc-meta-line">{t.phonePlaceholder}</label>
              <input
                className="kc-input mono"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="07501234567"
              />

              <label className="kc-meta-line">Bio</label>
              <input
                className="kc-input"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Kurdistan"
              />

              <label className="kc-switch-row" style={{ padding: '6px 2px' }}>
                <div>
                  <strong>تەنها هاوڕێکانم بتوانن نامەم بۆ بنێرن</strong>
                  <span className="kc-meta-line">
                    {friendsOnlyMessages
                      ? 'چالاکە 🔒 · ئەوەی هاوڕێت نەبێت دەبێت سەرەتا داواکاری هاوڕێیەتی بنێرێت'
                      : 'هەموو کەسێک دەتوانێت نامەت بۆ بنێرێت'}
                  </span>
                </div>
                <span className="kc-switch">
                  <input
                    type="checkbox"
                    checked={friendsOnlyMessages}
                    onChange={(e) => setFriendsOnlyMessages(e.target.checked)}
                  />
                  <span className="kc-switch-slider" />
                </span>
              </label>

              <button type="submit" className="kc-btn primary large" disabled={busy}>
                {t.save}
              </button>
            </form>
          </>
        ) : (
          <>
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
                  onClick={() => void handleForgotPassword()}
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
                    placeholder={L.passHintPlaceholder}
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
                  <UserPlus size={17} /> {L.createAccBtn}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
