import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { verifyPin } from '../core/security';
import type { Dict } from '../i18n';

interface SupervisorPinModalProps {
  t: Dict;
  reason: string;
  pinHash?: string;
  pinSalt?: string;
  isAdminSignedIn: boolean;
  onAuthorized: () => void;
  onClose: () => void;
}

export const SupervisorPinModal: React.FC<SupervisorPinModalProps> = ({
  t,
  reason,
  pinHash,
  pinSalt,
  isAdminSignedIn,
  onAuthorized,
  onClose,
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (isAdminSignedIn && !pin.trim()) {
      onAuthorized();
      return;
    }
    if (!pinHash || !pinSalt) {
      setError(t.pinNotSet);
      return;
    }
    setChecking(true);
    try {
      const ok = await verifyPin(pin, pinHash, pinSalt);
      if (ok) {
        onAuthorized();
      } else {
        setError(t.pinWrong);
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <form
        className="cx-glass-strong cx-modal"
        style={{ maxWidth: 380 }}
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => void handleSubmit(e)}
      >
        <div className="cx-modal-head">
          <div className="cx-row">
            <ShieldCheck size={18} className="cx-text-accent" />
            <h3 className="cx-modal-title">{t.pinRequired}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <p className="cx-meta" style={{ whiteSpace: 'normal', margin: 0 }}>{reason}</p>

        {isAdminSignedIn ? (
          <div className="cx-row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="cx-btn" onClick={onClose}>{t.cancel}</button>
            <button type="button" className="cx-btn cx-btn-primary" onClick={onAuthorized}>
              {t.authorize}
            </button>
          </div>
        ) : (
          <>
            <div>
              <label className="cx-label">{t.enterPin}</label>
              <input
                type="password"
                inputMode="numeric"
                className="cx-input cx-mono"
                autoFocus
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
              />
            </div>
            {error && <div className="cx-meta cx-text-danger" style={{ whiteSpace: 'normal' }}>{error}</div>}
            <div className="cx-row" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="cx-btn" onClick={onClose}>{t.cancel}</button>
              <button type="submit" className="cx-btn cx-btn-primary" disabled={checking}>
                {t.authorize}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
