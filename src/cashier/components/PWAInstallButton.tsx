import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../services/usePWAInstall';
import type { Dict } from '../i18n';

export const PWAInstallButton: React.FC<{ t: Dict }> = ({ t }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOS, setShowIOS] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button type="button" className="cx-btn cx-btn-sm" onClick={() => void install()}>
        <Download size={14} />
        <span>{t.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button type="button" className="cx-btn cx-btn-sm" onClick={() => setShowIOS(true)}>
          <Download size={14} />
          <span>{t.installApp}</span>
        </button>
        {showIOS && (
          <div className="cx-backdrop" onClick={() => setShowIOS(false)}>
            <div className="cx-glass-strong cx-modal" style={{ maxWidth: 380 }} onClick={(e) => e.stopPropagation()}>
              <div className="cx-modal-head">
                <h3 className="cx-modal-title">{t.installApp}</h3>
                <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={() => setShowIOS(false)}>
                  <X size={16} />
                </button>
              </div>
              <p className="cx-meta" style={{ whiteSpace: 'normal', lineHeight: 1.7 }}>
                Safari → Share → Add to Home Screen
              </p>
              <button type="button" className="cx-btn cx-btn-primary" onClick={() => setShowIOS(false)}>
                {t.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
