import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { Camera, Flashlight, RefreshCw, X } from 'lucide-react';
import type { Dict } from '../i18n';

interface CameraScannerModalProps {
  t: Dict;
  onScan: (code: string) => void;
  onClose: () => void;
}

export const CameraScannerModal: React.FC<CameraScannerModalProps> = ({ t, onScan, onClose }) => {
  const containerId = 'cx-html5-qr-reader';
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const lastCodeRef = useRef<{ code: string; at: number }>({ code: '', at: 0 });
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [continuous, setContinuous] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [err, setErr] = useState('');
  const [manual, setManual] = useState('');

  useEffect(() => {
    let active = true;
    const html5Qr = new Html5Qrcode(containerId, {
      formatsToSupport: [
        Html5QrcodeSupportedFormats.EAN_13,
        Html5QrcodeSupportedFormats.EAN_8,
        Html5QrcodeSupportedFormats.UPC_A,
        Html5QrcodeSupportedFormats.CODE_128,
        Html5QrcodeSupportedFormats.CODE_39,
        Html5QrcodeSupportedFormats.QR_CODE,
      ],
      verbose: false,
    });
    scannerRef.current = html5Qr;

    void html5Qr
      .start(
        { facingMode },
        { fps: 12, qrbox: { width: 250, height: 150 } },
        (decodedText) => {
          if (!active) return;
          const now = Date.now();
          if (lastCodeRef.current.code === decodedText && now - lastCodeRef.current.at < 1400) {
            return;
          }
          lastCodeRef.current = { code: decodedText, at: now };
          onScan(decodedText);
          if (!continuous) {
            onClose();
          }
        },
        () => {}
      )
      .catch(() => {
        if (active) setErr('Camera unavailable or HTTPS permission required.');
      });

    return () => {
      active = false;
      const cur = scannerRef.current;
      scannerRef.current = null;
      if (cur) {
        void cur
          .stop()
          .catch(() => {})
          .finally(() => {
            try {
              cur.clear();
            } catch {}
          });
      }
    };
  }, [facingMode, continuous]);

  const handleToggleTorch = async () => {
    const cur = scannerRef.current;
    if (!cur) return;
    try {
      const next = !torchOn;
      await cur.applyVideoConstraints({
        advanced: [{ torch: next } as MediaTrackConstraintSet],
      });
      setTorchOn(next);
    } catch {
      setErr('Torch not supported on this device.');
    }
  };

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <div className="cx-glass-strong cx-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cx-modal-head">
          <div className="cx-row">
            <Camera size={18} />
            <h3 className="cx-modal-title">{t.cameraScan}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div
          id={containerId}
          style={{
            width: '100%',
            minHeight: 240,
            borderRadius: 12,
            overflow: 'hidden',
            background: '#020617',
          }}
        />

        {err && <div className="cx-meta cx-text-amber" style={{ whiteSpace: 'normal' }}>{err}</div>}

        <div className="cx-between">
          <div className="cx-row">
            <button
              type="button"
              className="cx-btn cx-btn-sm"
              onClick={() => setFacingMode((m) => (m === 'environment' ? 'user' : 'environment'))}
            >
              <RefreshCw size={14} /> {t.switchCamera}
            </button>
            <button type="button" className="cx-btn cx-btn-sm" onClick={() => void handleToggleTorch()}>
              <Flashlight size={14} /> {t.torch}
            </button>
          </div>
          <label className="cx-row cx-meta" style={{ cursor: 'pointer' }}>
            <input type="checkbox" checked={continuous} onChange={(e) => setContinuous(e.target.checked)} />
            <span>{t.continuousScan}</span>
          </label>
        </div>

        <form
          className="cx-row"
          onSubmit={(e) => {
            e.preventDefault();
            if (!manual.trim()) return;
            onScan(manual.trim());
            setManual('');
            if (!continuous) onClose();
          }}
        >
          <input
            className="cx-input cx-mono"
            style={{ flex: 1 }}
            placeholder={t.barcode}
            value={manual}
            onChange={(e) => setManual(e.target.value)}
          />
          <button type="submit" className="cx-btn cx-btn-primary">
            {t.add}
          </button>
        </form>
      </div>
    </div>
  );
};
