import React, { useEffect, useState } from 'react';
import { Lock, Shield, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { readLoginGuard } from '../core/security';
import { sendAdminResetLink, signInAuthorizedAdmin } from '../services/firebaseCashier';
import { adminLoginSchema } from '../validation';
import type { Dict } from '../i18n';

interface AdminLoginModalProps {
  t: Dict;
  onSuccess: (user: User) => void;
  onFailedAttempt: (email: string) => void;
  onClose: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  t,
  onSuccess,
  onFailedAttempt,
  onClose,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [lockedSec, setLockedSec] = useState(0);

  useEffect(() => {
    const tick = () => {
      const g = readLoginGuard();
      const rem = g.lockedUntil > Date.now() ? Math.ceil((g.lockedUntil - Date.now()) / 1000) : 0;
      setLockedSec(rem);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    const parsed = adminLoginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(t.authErrorGeneric);
      return;
    }

    setLoading(true);
    try {
      const res = await signInAuthorizedAdmin(parsed.data.email, parsed.data.password);
      if (res.ok && res.user) {
        onSuccess(res.user);
      } else if (res.error === 'locked') {
        setLockedSec(res.lockedForSec || 30);
        setError(`${t.loginLocked} ${res.lockedForSec || 30}s`);
      } else {
        onFailedAttempt(parsed.data.email);
        if (res.lockedForSec) setLockedSec(res.lockedForSec);
        setError(t.authErrorGeneric);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!email.trim()) {
      setError(t.authErrorGeneric);
      return;
    }
    await sendAdminResetLink(email);
    setInfo(t.resetSent);
  };

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <form
        className="cx-glass-strong cx-modal"
        style={{ maxWidth: 420 }}
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => void handleSubmit(e)}
      >
        <div className="cx-modal-head">
          <div className="cx-row">
            <Shield size={19} className="cx-text-accent" />
            <h3 className="cx-modal-title">{t.adminLoginTitle}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <p className="cx-meta" style={{ whiteSpace: 'normal', margin: 0 }}>{t.adminLoginSubtitle}</p>

        <div>
          <label className="cx-label">{t.email}</label>
          <input
            type="email"
            className="cx-input cx-mono"
            autoComplete="username"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="cx-label">{t.password}</label>
          <input
            type="password"
            className="cx-input"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {lockedSec > 0 && (
          <div className="cx-row cx-meta cx-text-amber">
            <Lock size={14} />
            <span>{t.loginLocked} {lockedSec}s</span>
          </div>
        )}
        {error && <div className="cx-meta cx-text-danger" style={{ whiteSpace: 'normal' }}>{error}</div>}
        {info && <div className="cx-meta cx-text-emerald" style={{ whiteSpace: 'normal' }}>{info}</div>}

        <div className="cx-between">
          <button type="button" className="cx-btn cx-btn-sm" onClick={() => void handleReset()}>
            {t.forgotPassword}
          </button>
          <button type="submit" className="cx-btn cx-btn-primary" disabled={loading || lockedSec > 0}>
            {loading ? '...' : t.signIn}
          </button>
        </div>
      </form>
    </div>
  );
};
