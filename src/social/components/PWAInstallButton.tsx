import React, { useEffect, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { type LangCode } from '../core/socialCore';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PWAInstallButtonProps {
  lang?: LangCode;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ lang = 'ckb', compact = false }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (isInstalled) return null;

  const label =
    lang === 'en'
      ? 'Install KUCHAT App'
      : lang === 'ar'
        ? 'تثبيت تطبيق KUCHAT'
        : 'دابەزاندنی ئەپی KUCHAT';

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
      return;
    }
    setShowGuide(true);
  };

  if (compact && !deferredPrompt && !isIOS) {
    return null;
  }

  return (
    <>
      {compact ? (
        <button
          type="button"
          className="kc-circle-action-btn"
          title={label}
          aria-label={label}
          onClick={() => void handleInstallClick()}
          style={{ color: '#38bdf8' }}
        >
          <Download size={19} />
        </button>
      ) : (
        <button type="button" className="kc-settings-row" onClick={() => void handleInstallClick()}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle" style={{ color: '#38bdf8' }}>
              <Smartphone size={19} />
            </div>
            <div>
              <strong>{label}</strong>
              <span className="kc-meta-line">
                {deferredPrompt
                  ? 'ئێستا بە یەک کرتە لەسەر موبایلەکەت دابەزێنە ✓'
                  : 'زیادکردن بۆ سەر شاشەی سەرەکی موبایل (Home Screen)'}
              </span>
            </div>
          </div>
          <Download size={18} style={{ color: '#38bdf8' }} />
        </button>
      )}

      {showGuide && (
        <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={label}>
          <div className="kc-modal-card" style={{ maxWidth: 400 }}>
            <div className="kc-modal-header">
              <div className="kc-modal-title-group">
                <img
                  src="/social/pwa-192x192.png"
                  alt="KUCHAT"
                  width={36}
                  height={36}
                  style={{ borderRadius: 10 }}
                />
                <strong>{label}</strong>
              </div>
              <button type="button" className="kc-icon-btn" onClick={() => setShowGuide(false)}>
                <X size={18} />
              </button>
            </div>
            {isIOS ? (
              <p className="kc-meta-line" style={{ fontSize: '0.92rem', lineHeight: 1.7 }}>
                لە سافاری ئایفۆن:
                <br />
                ١. پەنجە بنێ بە دوگمەی <strong>Share (هاوبەشکردن)</strong> لە خوارەوەی شاشە.
                <br />
                ٢. هەڵبژێرە <strong>Add to Home Screen</strong> بۆ دابەزاندنی ئەپەکە بە لۆگۆی KUCHAT.
              </p>
            ) : (
              <p className="kc-meta-line" style={{ fontSize: '0.92rem', lineHeight: 1.7 }}>
                لە Chromeـی ئەندرۆید:
                <br />
                ١. پەنجە بنێ بە سێ خاڵەکەی سەرەوەی Chrome (⋮).
                <br />
                ٢. هەڵبژێرە <strong>Install app</strong> یان <strong>Add to Home screen</strong>.
              </p>
            )}
            <button type="button" className="kc-btn primary large" onClick={() => setShowGuide(false)}>
              باشە ✓
            </button>
          </div>
        </div>
      )}
    </>
  );
};
