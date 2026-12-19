import type { CurrencyCode, RoundingRule } from '../types';

export const DEFAULT_EXCHANGE_RATE = 1680; // 100 USD = 168,000 IQD

export function formatIqd(amount: number, showSymbol = true): string {
  const val = Math.round(Number.isFinite(amount) ? amount : 0);
  const formatted = val.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return showSymbol ? `${formatted} د.ع` : formatted;
}

export function formatUsd(amount: number, showSymbol = true): string {
  const val = Number.isFinite(amount) ? amount : 0;
  const formatted = val.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return showSymbol ? `$${formatted}` : formatted;
}

export function iqdToUsd(iqd: number, rate = DEFAULT_EXCHANGE_RATE): number {
  const safeRate = rate > 0 ? rate : DEFAULT_EXCHANGE_RATE;
  return Number((iqd / safeRate).toFixed(2));
}

export function usdToIqd(usd: number, rate = DEFAULT_EXCHANGE_RATE): number {
  const safeRate = rate > 0 ? rate : DEFAULT_EXCHANGE_RATE;
  return Math.round(usd * safeRate);
}

export function roundIqd(amount: number, rule: RoundingRule): number {
  const val = Math.round(amount);
  if (rule === '250') return Math.round(val / 250) * 250;
  if (rule === '500') return Math.round(val / 500) * 500;
  return val;
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  return currency === 'USD' ? formatUsd(amount) : formatIqd(amount);
}

export function calcMarginPercent(costIqd: number, sellIqd: number): number {
  if (sellIqd <= 0) return 0;
  return Number((((sellIqd - costIqd) / sellIqd) * 100).toFixed(1));
}

export function formatExchangePair(rate: number): string {
  return `$100 = ${formatIqd(rate * 100, true)}`;
}
