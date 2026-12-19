export const AUTHORIZED_ADMIN_EMAIL = 'tafteshok@gmail.com';
export const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_KEY = 'ayoubi_cashier_login_guard_v1';

export interface LoginGuardState {
  failedAttempts: number;
  lockedUntil: number;
}

export function isAuthorizedAdminEmail(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL;
}

export function readLoginGuard(): LoginGuardState {
  try {
    const raw = localStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { failedAttempts: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as Partial<LoginGuardState>;
    return {
      failedAttempts: Number(parsed.failedAttempts) || 0,
      lockedUntil: Number(parsed.lockedUntil) || 0,
    };
  } catch {
    return { failedAttempts: 0, lockedUntil: 0 };
  }
}

export function recordFailedLogin(): LoginGuardState {
  const cur = readLoginGuard();
  const nextAttempts = cur.failedAttempts + 1;
  let lockedUntil = 0;
  if (nextAttempts >= MAX_LOGIN_ATTEMPTS) {
    // Exponential backoff: 30s, 60s, 120s, 300s max
    const exp = Math.min(4, nextAttempts - MAX_LOGIN_ATTEMPTS);
    const secs = Math.min(300, 30 * Math.pow(2, exp));
    lockedUntil = Date.now() + secs * 1000;
  }
  const next = { failedAttempts: nextAttempts, lockedUntil };
  try {
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function clearLoginGuard(): void {
  try {
    localStorage.removeItem(LOCKOUT_KEY);
  } catch {}
}

export function getDeviceInfoString(): string {
  if (typeof navigator === 'undefined') return 'POS-Terminal';
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'Android Tablet/Phone';
  if (/iPhone|iPad/i.test(ua)) return 'iOS Device';
  if (/Windows/i.test(ua)) return 'Windows POS';
  if (/Mac/i.test(ua)) return 'macOS Terminal';
  return 'Web POS';
}

/**
 * Hash a supervisor PIN with a random salt using Web Crypto SHA-256.
 */
export async function hashPin(pin: string, existingSalt?: string): Promise<{ hash: string; salt: string }> {
  const saltBytes = existingSalt
    ? Uint8Array.from(existingSalt.match(/.{1,2}/g)?.map((b) => parseInt(b, 16)) || [])
    : crypto.getRandomValues(new Uint8Array(16));
  const saltHex = Array.from(saltBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  const data = new TextEncoder().encode(`${saltHex}:${pin.trim()}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const hashHex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return { hash: hashHex, salt: saltHex };
}

export async function verifyPin(pin: string, hash?: string, salt?: string): Promise<boolean> {
  if (!hash || !salt || !pin.trim()) return false;
  const check = await hashPin(pin, salt);
  return check.hash === hash;
}

/**
 * Safe CSV cell escaping that also prevents Excel formula injection.
 */
export function csvEscapeCell(raw: unknown): string {
  let str = String(raw ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

/**
 * Validate outbound URLs so only https: / http: / mailto: / tel: are allowed.
 */
export function sanitizeExternalUrl(url: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '#';
  try {
    const parsed = new URL(trimmed, 'https://ayoubi.site');
    if (['https:', 'http:', 'mailto:', 'tel:'].includes(parsed.protocol)) {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = (phone || '').replace(/[^\d]/g, '');
  const normalizedPhone = cleanPhone.startsWith('07')
    ? `964${cleanPhone.slice(1)}`
    : cleanPhone;
  const base = normalizedPhone ? `https://wa.me/${normalizedPhone}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(text)}`;
}
