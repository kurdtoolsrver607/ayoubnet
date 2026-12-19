import React, { useEffect, useState } from 'react';
import { formatExchangePair, formatIqd, formatUsd } from '../core/currency';
import { getDict, isRtlLang, pickText } from '../i18n';
import { subscribeCustomerDisplay, type CustomerDisplayState } from '../services/customerDisplay';

export const CustomerDisplayView: React.FC = () => {
  const [state, setState] = useState<CustomerDisplayState | null>(null);

  useEffect(() => {
    return subscribeCustomerDisplay((next) => setState(next));
  }, []);

  const lang = state?.lang || 'ku';
  const theme = state?.theme || 'dark';
  const t = getDict(lang);

  return (
    <div className="cx-app-shell" data-cashier-theme={theme} dir={isRtlLang(lang) ? 'rtl' : 'ltr'}>
      <div className="cx-cust-display">
        <div className="cx-glass" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="cx-between">
            <div className="cx-brand">
              <span className="cx-brand-mark">A</span>
              <span>{state?.storeName || t.appName}</span>
            </div>
            {state && <span className="cx-meta cx-mono">{formatExchangePair(state.exchangeRate)}</span>}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {state && state.items.length > 0 ? (
              state.items.map((it) => (
                <div key={it.lineId} className="cx-cart-row" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{pickText(it.name, lang)}</div>
                    <div className="cx-meta cx-mono">{it.qty} × {formatIqd(it.unitPriceIqd)}</div>
                  </div>
                  <div className="cx-mono cx-text-emerald" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                    {formatIqd(it.qty * it.unitPriceIqd)}
                  </div>
                </div>
              ))
            ) : (
              <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--cx-muted)' }}>
                <h2 style={{ fontSize: '1.8rem', margin: '0 0 8px', color: 'var(--cx-text)' }}>{t.thankYou}</h2>
                <p style={{ margin: 0 }}>{t.emptyCart}</p>
              </div>
            )}
          </div>
        </div>

        <div className="cx-glass-strong" style={{ padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
          <div>
            <div className="cx-meta">{t.customer}</div>
            <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>{state?.customerName || t.walkInCustomer}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="cx-total-line">
              <span>{t.subtotal}</span>
              <span className="cx-mono">{formatIqd(state?.subtotalIqd || 0)}</span>
            </div>
            {(state?.discountIqd || 0) > 0 && (
              <div className="cx-total-line">
                <span>{t.discount}</span>
                <span className="cx-mono">-{formatIqd(state?.discountIqd || 0)}</span>
              </div>
            )}
            {(state?.taxIqd || 0) > 0 && (
              <div className="cx-total-line">
                <span>{t.tax}</span>
                <span className="cx-mono">{formatIqd(state?.taxIqd || 0)}</span>
              </div>
            )}
            <div className="cx-grand-line">
              <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{t.grandTotal}</span>
              <div style={{ textAlign: 'end' }}>
                <div className="cx-grand-iqd" style={{ fontSize: '2.2rem' }}>{formatIqd(state?.grandTotalIqd || 0)}</div>
                <div className="cx-grand-usd" style={{ fontSize: '1.25rem' }}>{formatUsd(state?.grandTotalUsd || 0)}</div>
              </div>
            </div>
            {(state?.lastChangeIqd || 0) > 0 && (
              <div className="cx-between" style={{ paddingTop: 12, borderTop: '1px solid var(--cx-border)' }}>
                <span>{t.change}</span>
                <span className="cx-mono cx-text-emerald" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                  {formatIqd(state?.lastChangeIqd || 0)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
