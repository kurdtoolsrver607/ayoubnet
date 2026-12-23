let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function playFeedback(
  kind: 'success' | 'scan' | 'warning' | 'error' | 'undo',
  soundEnabled = true,
  vibrateEnabled = true
): void {
  if (vibrateEnabled && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      if (kind === 'success' || kind === 'scan') navigator.vibrate(35);
      else if (kind === 'undo') navigator.vibrate([25, 25, 25]);
      else navigator.vibrate([60, 45, 60]);
    } catch {}
  }

  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const playTone = (freq: number, start: number, dur: number, gainPeak = 0.08, type: OscillatorType = 'sine') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    };

    if (kind === 'success') {
      playTone(660, 0, 0.11, 0.075, 'triangle');
      playTone(990, 0.085, 0.16, 0.065, 'triangle');
    } else if (kind === 'scan') {
      playTone(1240, 0, 0.09, 0.07, 'sine');
    } else if (kind === 'undo') {
      playTone(540, 0, 0.09, 0.06, 'sine');
      playTone(420, 0.07, 0.13, 0.05, 'sine');
    } else if (kind === 'warning') {
      playTone(440, 0, 0.12, 0.08, 'triangle');
      playTone(390, 0.14, 0.14, 0.07, 'triangle');
    } else {
      playTone(260, 0, 0.14, 0.08, 'sawtooth');
      playTone(210, 0.16, 0.18, 0.06, 'sawtooth');
    }
  } catch {}
}

export function uid(prefix = 'id'): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export function formatNumber(n: number | null | undefined, currency?: 'IQD' | 'USD'): string {
  if (n === null || n === undefined || Number.isNaN(n)) return '—';
  const formatted = n.toLocaleString('en-US', {
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
  });
  if (!currency) return formatted;
  return currency === 'USD' ? `$${formatted}` : `${formatted} د.ع`;
}

export function formatDateTime(ts: number, lang: 'ku' | 'ar' | 'en' = 'ku'): string {
  if (!ts) return '';
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const h = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${day} ${h}:${min}`;
}

export function daysUntilExpiry(expiryDate?: string): number | null {
  if (!expiryDate) return null;
  const parsed = Date.parse(`${expiryDate}T23:59:59`);
  if (Number.isNaN(parsed)) return null;
  const diffMs = parsed - Date.now();
  return Math.ceil(diffMs / 86_400_000);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Compresses an uploaded/captured image into a compact JPEG data URL suitable
 * for fast IndexedDB storage and Firebase Realtime Database sync.
 */
export async function compressItemImage(file: File, maxDim = 560, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Image read failed'));
    reader.onload = (ev) => {
      const src = String(ev.target?.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Image decode failed'));
      img.onload = () => {
        let w = img.naturalWidth || img.width || 400;
        let h = img.naturalHeight || img.height || 400;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.max(1, Math.round((h * maxDim) / w));
            w = maxDim;
          } else {
            w = Math.max(1, Math.round((w * maxDim) / h));
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

export function sanitizeBarcode(raw: string): string {
  return normalizeDigits(raw).trim().replace(/\s+/g, '');
}

export function normalizeDigits(str: string): string {
  return String(str || '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

export function removeUndefined<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    return obj.map((v) => removeUndefined(v)).filter((v) => v !== undefined) as unknown as T;
  }
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    if (v !== undefined) {
      out[k] = removeUndefined(v);
    }
  }
  return out as T;
}
