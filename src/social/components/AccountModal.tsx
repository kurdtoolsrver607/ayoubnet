import React, { useState } from 'react';
import { LogOut, ShieldCheck, UserCheck, X } from 'lucide-react';
import { type SocialUser, normalizeUsername } from '../core/socialCore';
import { type SocialStrings } from '../i18n';
import {
  ADMIN_EMAIL,
  registerFirebaseUser,
  signInFirebaseUser,
  signOutFirebaseUser,
} from '../services/firebaseSocial';
import { getWorkerBaseUrl, setWorkerBaseUrlOverride } from '../services/r2UploadService';

interface AccountModalProps {
  t: SocialStrings;
  isOpen: boolean;
  currentUser: SocialUser;
  isFirebaseAuthed: boolean;
  firebaseEmail?: string | null;
  onClose: () => void;
  onSaveProfile: (patch: { username: string; displayName: string; phone: string; bio: string }) => Promise<void>;
  onToast: (msg: string) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  t,
  isOpen,
  currentUser,
  isFirebaseAuthed,
  firebaseEmail,
  onClose,
  onSaveProfile,
  onToast,
}) => {
  const [username, setUsername] = useState(currentUser.username);
  const [displayName, setDisplayName] = useState(currentUser.displayName);
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [bio, setBio] = useState(currentUser.bio || '');
  const [email, setEmail] = useState(firebaseEmail || '');
  const [password, setPassword] = useState('');
  const [workerUrl, setWorkerUrl] = useState(() => getWorkerBaseUrl());
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  if (!isOpen) return null;

  const handleSaveLocalAndSync = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanHandle = normalizeUsername(username);
    if (!cleanHandle || !displayName.trim()) {
      setErrMsg('تکایە ناو و ناسنامە (@username) بنووسە');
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
      });
      if (workerUrl.trim() !== getWorkerBaseUrl()) {
        setWorkerBaseUrlOverride(workerUrl);
      }
      onToast('پڕۆفایل لە SQLite پاشەکەوتکرا');
      onClose();
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleFirebaseAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setBusy(true);
    setErrMsg('');
    try {
      if (authMode === 'login') {
        await signInFirebaseUser(email, password);
      } else {
        await registerFirebaseUser(email, password);
      }
      onToast(authMode === 'login' ? 'چوویتە ژوورەوە' : 'هەژمار دروستکرا');
      onClose();
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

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

        <form onSubmit={(e) => void handleSaveLocalAndSync(e)} className="kc-subsection">
          <label className="kc-meta-line">{t.usernamePlaceholder}</label>
          <input
            className="kc-input mono"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="amin_rst"
          />

          <label className="kc-meta-line">{t.displayNamePlaceholder}</label>
          <input
            className="kc-input"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder={t.displayNamePlaceholder}
          />

          <label className="kc-meta-line">{t.phonePlaceholder}</label>
          <input
            className="kc-input mono"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+964750..."
          />

          <label className="kc-meta-line">Bio</label>
          <input className="kc-input" value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Kurdistan · Developer" />

          <label className="kc-meta-line">Cloudflare R2 Presign Worker URL (Public Endpoint)</label>
          <input
            className="kc-input mono"
            value={workerUrl}
            onChange={(e) => setWorkerUrl(e.target.value)}
            placeholder="https://kuchat-r2-presign.<subdomain>.workers.dev"
          />

          <button type="submit" className="kc-btn primary" disabled={busy}>
            {t.createProfileBtn}
          </button>
        </form>

        <hr style={{ border: 'none', borderTop: '1px solid var(--kc-border)' }} />

        {isFirebaseAuthed ? (
          <div className="kc-roster-row">
            <div>
              <strong>
                <ShieldCheck size={15} style={{ verticalAlign: 'middle' }} /> {firebaseEmail}
              </strong>
              <span className="kc-meta-line">
                {firebaseEmail?.toLowerCase() === ADMIN_EMAIL.toLowerCase() ? 'Admin Verified' : 'Firebase Member'}
              </span>
            </div>
            <button
              type="button"
              className="kc-btn danger"
              onClick={() => void signOutFirebaseUser()}
            >
              <LogOut size={16} /> {t.signOutBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void handleFirebaseAuth(e)} className="kc-subsection">
            <strong>{t.signInTitle}</strong>
            <input
              type="email"
              className="kc-input"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className="kc-input"
              placeholder={t.passwordPlaceholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="kc-btn-row">
              <button type="submit" className="kc-btn primary" disabled={busy}>
                {authMode === 'login' ? t.signInBtn : 'Create Firebase Account'}
              </button>
              <button
                type="button"
                className="kc-btn"
                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              >
                {authMode === 'login' ? 'Register New' : 'Back to Sign In'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
