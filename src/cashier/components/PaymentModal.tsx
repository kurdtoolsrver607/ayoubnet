import React, { useMemo, useState } from 'react';
import { Banknote, CheckCircle2, CreditCard, Landmark, Layers, UserCheck, X } from 'lucide-react';
import { formatIqd, formatUsd, iqdToUsd, usdToIqd } from '../core/currency';
import type { Dict } from '../i18n';
import type { Customer, PaymentEntry, PaymentMethod } from '../types';

interface PaymentModalProps {
  t: Dict;
  grandTotalIqd: number;
  exchangeRate: number;
  selectedCustomer?: Customer;
  onConfirm: (payments: PaymentEntry[], tenderedIqd: number, changeIqd: number, changeUsd: number, creditAmountIqd: number) => void;
  onClose: () => void;
}

const QUICK_IQD = [1000, 5000, 10000, 25000, 50000, 100000];
const QUICK_USD = [1, 5, 10, 20, 50, 100];

export const PaymentModal: React.FC<PaymentModalProps> = ({
  t,
  grandTotalIqd,
  exchangeRate,
  selectedCustomer,
  onConfirm,
  onClose,
}) => {
  const [mode, setMode] = useState<PaymentMethod | 'split'>('cash_iqd');
  const [cashIqd, setCashIqd] = useState<string>(String(grandTotalIqd));
  const [cashUsd, setCashUsd] = useState<string>('0');
  const [cardIqd, setCardIqd] = useState<string>('0');
  const [transferIqd, setTransferIqd] = useState<string>('0');
  const [creditIqd, setCreditIqd] = useState<string>('0');
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');

  const grandTotalUsd = useMemo(() => iqdToUsd(grandTotalIqd, exchangeRate), [grandTotalIqd, exchangeRate]);

  const selectMode = (next: PaymentMethod | 'split') => {
    setError('');
    setMode(next);
    if (next === 'cash_iqd') {
      setCashIqd(String(grandTotalIqd));
      setCashUsd('0');
      setCardIqd('0');
      setTransferIqd('0');
      setCreditIqd('0');
    } else if (next === 'cash_usd') {
      setCashIqd('0');
      setCashUsd(String(Math.ceil(grandTotalUsd)));
      setCardIqd('0');
      setTransferIqd('0');
      setCreditIqd('0');
    } else if (next === 'card') {
      setCashIqd('0');
      setCashUsd('0');
      setCardIqd(String(grandTotalIqd));
      setTransferIqd('0');
      setCreditIqd('0');
    } else if (next === 'transfer') {
      setCashIqd('0');
      setCashUsd('0');
      setCardIqd('0');
      setTransferIqd(String(grandTotalIqd));
      setCreditIqd('0');
    } else if (next === 'credit') {
      setCashIqd('0');
      setCashUsd('0');
      setCardIqd('0');
      setTransferIqd('0');
      setCreditIqd(String(grandTotalIqd));
    }
  };

  const num = (v: string) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : 0;
  };

  const summary = useMemo(() => {
    const iqdVal = Math.round(num(cashIqd));
    const usdVal = Number(num(cashUsd).toFixed(2));
    const usdInIqd = usdToIqd(usdVal, exchangeRate);
    const cardVal = Math.round(num(cardIqd));
    const transferVal = Math.round(num(transferIqd));
    const creditVal = Math.round(num(creditIqd));
    const totalPaidIqd = iqdVal + usdInIqd + cardVal + transferVal + creditVal;
    const remainingIqd = Math.max(0, grandTotalIqd - totalPaidIqd);
    const changeIqd = Math.max(0, totalPaidIqd - grandTotalIqd);
    const changeUsd = iqdToUsd(changeIqd, exchangeRate);
    return { iqdVal, usdVal, usdInIqd, cardVal, transferVal, creditVal, totalPaidIqd, remainingIqd, changeIqd, changeUsd };
  }, [cashIqd, cashUsd, cardIqd, transferIqd, creditIqd, exchangeRate, grandTotalIqd]);

  const handleSubmit = () => {
    setError('');
    if (summary.creditVal > 0) {
      if (!selectedCustomer) {
        setError(t.customer);
        return;
      }
      if (selectedCustomer.creditLimitIqd > 0 && selectedCustomer.balanceIqd + summary.creditVal > selectedCustomer.creditLimitIqd) {
        setError(t.creditLimitExceeded);
        return;
      }
    }
    if (summary.remainingIqd > 1) {
      setError(`${t.remaining}: ${formatIqd(summary.remainingIqd)}`);
      return;
    }

    const entries: PaymentEntry[] = [];
    if (summary.iqdVal > 0) {
      entries.push({ method: 'cash_iqd', amount: summary.iqdVal, currency: 'IQD', iqdEquivalent: summary.iqdVal });
    }
    if (summary.usdVal > 0) {
      entries.push({ method: 'cash_usd', amount: summary.usdVal, currency: 'USD', iqdEquivalent: summary.usdInIqd });
    }
    if (summary.cardVal > 0) {
      entries.push({ method: 'card', amount: summary.cardVal, currency: 'IQD', iqdEquivalent: summary.cardVal, reference: reference || undefined });
    }
    if (summary.transferVal > 0) {
      entries.push({ method: 'transfer', amount: summary.transferVal, currency: 'IQD', iqdEquivalent: summary.transferVal, reference: reference || undefined });
    }
    if (summary.creditVal > 0) {
      entries.push({ method: 'credit', amount: summary.creditVal, currency: 'IQD', iqdEquivalent: summary.creditVal });
    }

    onConfirm(entries, summary.totalPaidIqd, summary.changeIqd, summary.changeUsd, summary.creditVal);
  };

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <div className="cx-glass-strong cx-modal cx-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="cx-modal-head">
          <div className="cx-row">
            <Banknote size={20} className="cx-text-emerald" />
            <h3 className="cx-modal-title">{t.payment}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="cx-glass" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div className="cx-meta">{t.grandTotal}</div>
            <div className="cx-grand-iqd">{formatIqd(grandTotalIqd)}</div>
          </div>
          <div style={{ textAlign: 'end' }}>
            <div className="cx-meta">{t.usdEquivalent} (1$ = {formatIqd(exchangeRate, false)})</div>
            <div className="cx-grand-usd" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--cx-text)' }}>
              {formatUsd(grandTotalUsd)}
            </div>
          </div>
        </div>

        <div className="cx-row">
          <button type="button" className={`cx-btn ${mode === 'cash_iqd' ? 'cx-btn-primary' : ''}`} onClick={() => selectMode('cash_iqd')}>
            <Banknote size={15} /> {t.cashIqd}
          </button>
          <button type="button" className={`cx-btn ${mode === 'cash_usd' ? 'cx-btn-primary' : ''}`} onClick={() => selectMode('cash_usd')}>
            <Banknote size={15} /> {t.cashUsd}
          </button>
          <button type="button" className={`cx-btn ${mode === 'card' ? 'cx-btn-primary' : ''}`} onClick={() => selectMode('card')}>
            <CreditCard size={15} /> {t.cardPos}
          </button>
          <button type="button" className={`cx-btn ${mode === 'transfer' ? 'cx-btn-primary' : ''}`} onClick={() => selectMode('transfer')}>
            <Landmark size={15} /> {t.bankTransfer}
          </button>
          <button type="button" className={`cx-btn ${mode === 'credit' ? 'cx-btn-primary' : ''}`} onClick={() => selectMode('credit')}>
            <UserCheck size={15} /> {t.creditQarz}
          </button>
          <button type="button" className={`cx-btn ${mode === 'split' ? 'cx-btn-primary' : ''}`} onClick={() => selectMode('split')}>
            <Layers size={15} /> {t.splitPayment}
          </button>
        </div>

        <div className="cx-form-grid">
          {(mode === 'cash_iqd' || mode === 'split') && (
            <div>
              <label className="cx-label">{t.cashIqd}</label>
              <input
                type="number"
                min="0"
                step="250"
                className="cx-input cx-mono"
                value={cashIqd}
                onChange={(e) => setCashIqd(e.target.value)}
                autoFocus={mode === 'cash_iqd'}
              />
              <div className="cx-row" style={{ marginTop: 6 }}>
                <button type="button" className="cx-btn cx-btn-sm" onClick={() => setCashIqd(String(grandTotalIqd))}>Exact</button>
                {QUICK_IQD.map((v) => (
                  <button key={v} type="button" className="cx-btn cx-btn-sm cx-mono" onClick={() => setCashIqd(String(Math.round(num(cashIqd) + v)))}>
                    +{v / 1000}k
                  </button>
                ))}
              </div>
            </div>
          )}

          {(mode === 'cash_usd' || mode === 'split') && (
            <div>
              <label className="cx-label">{t.cashUsd}</label>
              <input
                type="number"
                min="0"
                step="0.5"
                className="cx-input cx-mono"
                value={cashUsd}
                onChange={(e) => setCashUsd(e.target.value)}
                autoFocus={mode === 'cash_usd'}
              />
              <div className="cx-row" style={{ marginTop: 6 }}>
                {QUICK_USD.map((v) => (
                  <button key={v} type="button" className="cx-btn cx-btn-sm cx-mono" onClick={() => setCashUsd(String(Number((num(cashUsd) + v).toFixed(2))))}>
                    +${v}
                  </button>
                ))}
              </div>
              <div className="cx-meta cx-mono" style={{ marginTop: 4 }}>= {formatIqd(summary.usdInIqd)}</div>
            </div>
          )}

          {(mode === 'card' || mode === 'split') && (
            <div>
              <label className="cx-label">{t.cardPos} (IQD)</label>
              <input type="number" min="0" className="cx-input cx-mono" value={cardIqd} onChange={(e) => setCardIqd(e.target.value)} />
            </div>
          )}

          {(mode === 'transfer' || mode === 'split') && (
            <div>
              <label className="cx-label">{t.bankTransfer} (IQD)</label>
              <input type="number" min="0" className="cx-input cx-mono" value={transferIqd} onChange={(e) => setTransferIqd(e.target.value)} />
            </div>
          )}

          {(mode === 'credit' || mode === 'split') && (
            <div>
              <label className="cx-label">{t.creditQarz} (IQD)</label>
              <input type="number" min="0" className="cx-input cx-mono" value={creditIqd} onChange={(e) => setCreditIqd(e.target.value)} />
              <div className="cx-meta" style={{ marginTop: 4, whiteSpace: 'normal' }}>
                {selectedCustomer
                  ? `${selectedCustomer.name} · ${t.debtBalance}: ${formatIqd(selectedCustomer.balanceIqd)} / ${formatIqd(selectedCustomer.creditLimitIqd)}`
                  : t.walkInCustomer}
              </div>
            </div>
          )}

          {(mode === 'card' || mode === 'transfer' || mode === 'split') && (
            <div>
              <label className="cx-label">Ref #</label>
              <input type="text" className="cx-input cx-mono" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="POS / Transfer Ref" />
            </div>
          )}
        </div>

        <div className="cx-glass" style={{ padding: 14, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
          <div>
            <div className="cx-meta">{t.tendered}</div>
            <div className="cx-mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>{formatIqd(summary.totalPaidIqd)}</div>
          </div>
          <div>
            <div className="cx-meta">{t.remaining}</div>
            <div className={`cx-mono ${summary.remainingIqd > 0 ? 'cx-text-amber' : ''}`} style={{ fontSize: '1.05rem', fontWeight: 700 }}>
              {formatIqd(summary.remainingIqd)}
            </div>
          </div>
          <div>
            <div className="cx-meta">{t.change}</div>
            <div className="cx-mono cx-text-emerald" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
              {formatIqd(summary.changeIqd)} <span className="cx-meta">({formatUsd(summary.changeUsd)})</span>
            </div>
          </div>
        </div>

        {error && <div className="cx-meta cx-text-danger" style={{ whiteSpace: 'normal' }}>{error}</div>}

        <div className="cx-between">
          <button type="button" className="cx-btn" onClick={onClose}>{t.cancel}</button>
          <button type="button" className="cx-btn cx-btn-emerald" style={{ minHeight: 44, paddingInline: 24 }} onClick={handleSubmit}>
            <CheckCircle2 size={18} />
            {t.completeSale}
          </button>
        </div>
      </div>
    </div>
  );
};
