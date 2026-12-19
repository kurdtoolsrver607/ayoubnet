import type { Product, StoreSettings } from '../types';

export interface BarcodeScanResult {
  kind: 'product' | 'scale_product' | 'not_found';
  product?: Product;
  multiplier: number;
  qtyOverride?: number;
  priceOverrideIqd?: number;
  rawCode: string;
  isScaleCode?: boolean;
  pluCode?: string;
}

/**
 * Play subtle audio tone for scan success / error using Web Audio API.
 */
let sharedAudioCtx: AudioContext | null = null;
function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
    if (sharedAudioCtx.state === 'suspended') void sharedAudioCtx.resume();
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function playScanBeep(kind: 'success' | 'error' | 'checkout'): void {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (kind === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1480, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.085);
    } else if (kind === 'checkout') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.setValueAtTime(1320, now + 0.07);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else {
      osc.type = 'square';
      osc.frequency.setValueAtTime(280, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    }
  } catch {
    // ignore autoplay restriction
  }
}

/**
 * Resolve exact barcode (multi-barcode with carton multiplier) OR variable-weight/price EAN-13 scale barcode.
 */
export function resolveBarcode(
  rawInput: string,
  products: Product[],
  settings: Pick<StoreSettings, 'scaleBarcodePrefix' | 'scalePluLength' | 'scaleValueMode'>
): BarcodeScanResult {
  const code = rawInput.trim();
  if (!code) return { kind: 'not_found', multiplier: 1, rawCode: code };

  // 1. Direct barcode / carton barcode / SKU match
  for (const p of products) {
    if (p.sku.toLowerCase() === code.toLowerCase()) {
      return { kind: 'product', product: p, multiplier: 1, rawCode: code };
    }
    for (const b of p.barcodes || []) {
      if (b.code.trim() === code) {
        return {
          kind: 'product',
          product: p,
          multiplier: Math.max(1, Number(b.multiplier) || 1),
          rawCode: code,
        };
      }
    }
  }

  // 2. Variable-weight or price EAN-13 scale barcode parser (e.g., 20 00105 01250 C)
  const prefix = (settings.scaleBarcodePrefix || '20').trim();
  const pluLen = Math.min(6, Math.max(3, Number(settings.scalePluLength) || 5));
  if (
    /^\d{13}$/.test(code) &&
    prefix &&
    code.startsWith(prefix) &&
    prefix.length + pluLen < 12
  ) {
    const plu = code.slice(prefix.length, prefix.length + pluLen);
    const valStr = code.slice(prefix.length + pluLen, 12);
    const numericVal = Number(valStr);

    const scaleProduct = products.find(
      (p) => p.isScaleItem && (p.pluCode === plu || p.pluCode === String(Number(plu)))
    );
    if (scaleProduct && Number.isFinite(numericVal) && numericVal > 0) {
      if (settings.scaleValueMode === 'price_iqd') {
        const priceIqd = numericVal;
        const unitQty =
          scaleProduct.sellingPriceIqd > 0
            ? Number((priceIqd / scaleProduct.sellingPriceIqd).toFixed(3))
            : 1;
        return {
          kind: 'scale_product',
          product: scaleProduct,
          multiplier: 1,
          qtyOverride: unitQty,
          priceOverrideIqd: scaleProduct.sellingPriceIqd,
          rawCode: code,
          isScaleCode: true,
          pluCode: plu,
        };
      }
      // weight_grams mode (e.g. 01250 => 1.250 kg)
      const weightKg = Number((numericVal / 1000).toFixed(3));
      return {
        kind: 'scale_product',
        product: scaleProduct,
        multiplier: 1,
        qtyOverride: weightKg,
        rawCode: code,
        isScaleCode: true,
        pluCode: plu,
      };
    }
  }

  return { kind: 'not_found', multiplier: 1, rawCode: code };
}

/**
 * Always-active global USB HID keyboard-wedge barcode listener.
 * Rapid keystrokes (<60ms apart) terminated by Enter trigger `onScan`, even when unfocused.
 */
export function attachUsbBarcodeWedge(onScan: (code: string) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  let buffer = '';
  let lastKeyAt = 0;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const target = e.target as HTMLElement | null;
    const isInput =
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable);

    const now = Date.now();
    const gap = now - lastKeyAt;
    lastKeyAt = now;

    if (e.key === 'Enter') {
      if (buffer.length >= 4 && gap < 140) {
        const scanned = buffer.trim();
        buffer = '';
        if (scanned.length >= 4) {
          e.preventDefault();
          e.stopPropagation();
          onScan(scanned);
        }
      } else {
        buffer = '';
      }
      return;
    }

    if (e.key.length === 1) {
      // Inside a text box, only collect if keystrokes are genuinely scanner-fast (<45ms)
      if (isInput && gap > 55 && buffer.length > 0) {
        buffer = '';
      }
      if (gap > 110) {
        buffer = e.key;
      } else {
        buffer += e.key;
      }
      if (buffer.length > 64) {
        buffer = buffer.slice(-64);
      }
    }
  };

  window.addEventListener('keydown', onKeyDown, true);
  return () => window.removeEventListener('keydown', onKeyDown, true);
}
