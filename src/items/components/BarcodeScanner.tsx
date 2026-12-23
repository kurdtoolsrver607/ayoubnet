import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, X, Plus, Search } from 'lucide-react';
import type { Dict } from '../i18n';
import type { ItemRecord, Lang } from '../types';
import { findItemByBarcode, formatLocationLabel } from '../search';
import { sanitizeBarcode } from '../feedback';

/**
 * Global USB / Bluetooth / OTG laser barcode scanner listener (keyboard wedge).
 * Detects rapid keystroke bursts (< 55ms between keys) ending with Enter.
 */
export function useLaserBarcodeListener(onScan: (code: string) => void, enabled = true): void {
  const cbRef = useRef(onScan);
  cbRef.current = onScan;

  useEffect(() => {
    if (!enabled) return;
    let buffer = '';
    let lastTime = 0;

    const handler = (e: KeyboardEvent) => {
      const now = Date.now();
      const target = e.target as HTMLElement | null;
      const isBarcodeField = target?.getAttribute('data-barcode-input') === 'true';

      if (e.key === 'Enter') {
        if (buffer.length >= 4 && now - lastTime < 120) {
          const code = sanitizeBarcode(buffer);
          buffer = '';
          if (code.length >= 4) {
            if (!isBarcodeField) e.preventDefault();
            cbRef.current(code);
          }
          return;
        }
        buffer = '';
        return;
      }

      if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      // If user is typing slowly in a normal input, ignore unless burst is fast
      const gap = now - lastTime;
      if (gap > 65) {
        buffer = e.key;
      } else {
        buffer += e.key;
      }
      lastTime = now;
    };

    window.addEventListener('keydown', handler, true);
    return () => window.removeEventListener('keydown', handler, true);
  }, [enabled]);
}

interface BarcodeScannerModalProps {
  open: boolean;
  onClose: () => void;
  t: Dict;
  lang: Lang;
  items: ItemRecord[];
  continuousDefault?: boolean;
  canEntry?: boolean;
  canEdit?: boolean;
  onScanCode: (code: string, matched: ItemRecord | null) => void;
  onAddUnknown: (code: string) => void;
  onOpenItem: (item: ItemRecord) => void;
  onShowInSearch?: (code: string) => void;
}

export const BarcodeScannerModal: React.FC<BarcodeScannerModalProps> = ({
  open,
  onClose,
  t,
  lang,
  items,
  continuousDefault = true,
  canEntry = true,
  canEdit = true,
  onScanCode,
  onAddUnknown,
  onOpenItem,
  onShowInSearch,
}) => {
  const [continuous, setContinuous] = useState(continuousDefault);
  const [camError, setCamError] = useState('');
  const [scannedLog, setScannedLog] = useState<Array<{ code: string; item: ItemRecord | null; at: number }>>([]);
  const [manualCode, setManualCode] = useState('');
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const lastScanRef = useRef<{ code: string; at: number }>({ code: '', at: 0 });
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const continuousRef = useRef(continuous);
  continuousRef.current = continuous;

  useEffect(() => {
    if (!open) return;
    setCamError('');
    const readerId = 'if-qr-reader-region';
    let cancelled = false;

    const startScanner = async () => {
      try {
        const scanner = new Html5Qrcode(readerId);
        scannerRef.current = scanner;
        await scanner.start(
          { facingMode: 'environment' },
          { fps: 12, qrbox: { width: 250, height: 150 }, aspectRatio: 1.5 },
          (decodedText) => {
            const clean = sanitizeBarcode(decodedText);
            if (!clean) return;
            const now = Date.now();
            if (lastScanRef.current.code === clean && now - lastScanRef.current.at < 1400) {
              return;
            }
            lastScanRef.current = { code: clean, at: now };
            const matched = findItemByBarcode(itemsRef.current, clean);
            setScannedLog((prev) => [{ code: clean, item: matched, at: now }, ...prev].slice(0, 12));
            onScanCode(clean, matched);
            if (!continuousRef.current) {
              onClose();
            }
          },
          () => {}
        );
      } catch (err: unknown) {
        if (!cancelled) {
          setCamError(
            err instanceof Error
              ? err.message
              : lang === 'en'
                ? 'Camera permission denied or unavailable.'
                : 'مۆڵەتی کامێرا نەدراوە یان کامێرا بەردەست نییە.'
          );
        }
      }
    };

    const timer = setTimeout(startScanner, 120);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      const s = scannerRef.current;
      scannerRef.current = null;
      if (s) {
        s.stop()
          .then(() => s.clear())
          .catch(() => {});
      }
    };
  }, [open, lang]);

  if (!open) return null;

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = sanitizeBarcode(manualCode);
    if (!clean) return;
    const matched = findItemByBarcode(items, clean);
    setScannedLog((prev) => [{ code: clean, item: matched, at: Date.now() }, ...prev].slice(0, 12));
    onScanCode(clean, matched);
    setManualCode('');
    if (!continuous) onClose();
  };

  return (
    <div className="if-modal-backdrop" onClick={onClose}>
      <div className="if-modal" onClick={(e) => e.stopPropagation()}>
        <div className="if-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Camera size={20} color="var(--accent)" />
            <h2 className="if-modal-title">{t.scanCamera}</h2>
          </div>
          <button type="button" className="if-btn if-btn-ghost if-btn-icon" onClick={onClose} aria-label={t.close}>
            <X size={20} />
          </button>
        </div>

        <div className="if-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ fontSize: '0.88rem', fontWeight: 700 }}>{t.continuousScan}</span>
            <button
              type="button"
              className={`if-toggle ${continuous ? 'on' : ''}`}
              onClick={() => setContinuous((v) => !v)}
              aria-pressed={continuous}
            />
          </div>

          <div id="if-qr-reader-region" className="if-scanner-box" />

          {camError && (
            <div style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--warn-soft)', color: 'var(--warn)', fontSize: '0.84rem', fontWeight: 600 }}>
              {camError}
            </div>
          )}

          <form onSubmit={handleManualSubmit} style={{ display: 'flex', gap: 8 }}>
            <input
              type="text"
              data-barcode-input="true"
              className="if-input tabular"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder={t.barcodePlaceholder}
              dir="ltr"
            />
            <button type="submit" className="if-btn if-btn-primary">
              <Search size={16} />
              {t.apply}
            </button>
          </form>

          {scannedLog.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="if-label">{t.scannedLog} ({scannedLog.length})</div>
              {scannedLog.map((entry, idx) => (
                <div
                  key={`${entry.code}_${entry.at}_${idx}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--glass-bg-subtle)',
                    border: '1px solid var(--glass-border)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                      {entry.item ? entry.item.name : t.barcodeUnknownTitle}
                    </div>
                    <div className="if-meta-line">
                      <span className="tabular">{entry.code}</span>
                      {entry.item?.locations?.[0] && (
                        <>
                          <span>·</span>
                          <span>{formatLocationLabel(entry.item.locations[0].type, entry.item.locations[0].number, lang)}</span>
                        </>
                      )}
                    </div>
                  </div>
                  {entry.item ? (
                    <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                      {onShowInSearch && (
                        <button
                          type="button"
                          className="if-btn if-btn-primary if-btn-sm"
                          onClick={() => { onShowInSearch(entry.code); onClose(); }}
                        >
                          <Search size={14} />
                          {t.showInSearch}
                        </button>
                      )}
                      {canEdit && (
                        <button
                          type="button"
                          className="if-btn if-btn-glass if-btn-sm"
                          onClick={() => { onOpenItem(entry.item!); onClose(); }}
                        >
                          {t.openItem}
                        </button>
                      )}
                    </div>
                  ) : canEntry ? (
                    <button type="button" className="if-btn if-btn-primary if-btn-sm" onClick={() => { onAddUnknown(entry.code); onClose(); }}>
                      <Plus size={14} />
                      {t.add}
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', flexShrink: 0 }}>
                      {t.noResults}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="if-modal-foot">
          <button type="button" className="if-btn if-btn-glass" onClick={onClose}>
            {t.stopScan}
          </button>
        </div>
      </div>
    </div>
  );
};
