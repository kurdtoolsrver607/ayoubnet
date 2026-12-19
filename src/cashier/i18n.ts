import ku from './locales/ku.json';
import ar from './locales/ar.json';
import en from './locales/en.json';
import type { CashierLang, LocalizedText } from './types';

export type Dict = typeof ku;

const DICTS: Record<CashierLang, Dict> = { ku, ar, en };

export function getDict(lang: CashierLang): Dict {
  return DICTS[lang] || ku;
}

export function isRtlLang(lang: CashierLang): boolean {
  return lang === 'ku' || lang === 'ar';
}

export function pickText(text: LocalizedText | undefined, lang: CashierLang, fallback = ''): string {
  if (!text) return fallback;
  return text[lang] || text.ku || text.en || text.ar || fallback;
}

export function formatDateTime(ts: number, lang: CashierLang): string {
  try {
    const locale = lang === 'en' ? 'en-US' : lang === 'ar' ? 'ar-IQ' : 'ckb-IQ';
    return new Date(ts).toLocaleString(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return new Date(ts).toLocaleString();
  }
}

export function formatDateOnly(ts: number, lang: CashierLang): string {
  try {
    const locale = lang === 'en' ? 'en-US' : lang === 'ar' ? 'ar-IQ' : 'ckb-IQ';
    return new Date(ts).toLocaleDateString(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  } catch {
    return new Date(ts).toLocaleDateString();
  }
}
