import React, { useState } from 'react';
import { Clock, Printer, Wallet, X } from 'lucide-react';
import { formatIqd, formatUsd } from '../core/currency';
import { formatDateTime, type Dict } from '../i18n';
import type { CashierLang, CashierShift } from '../types';

interface ShiftDrawerModalProps {
  t: Dict;
  lang: CashierLang;
  activeShift?: CashierShift;
  onOpenShift: (floatIqd: number, floatUsd: number) => void;
  onCashMove: (type: 'cash_in' | 'cash_out', amountIqd: number, amountUsd: number, reason: string) => void;
  onCloseShift: (countedIqd: number, countedUsd: number) => CashierShift | undefined;
  onClose: () => void;
}

export const ShiftDrawerModal: React.FC<ShiftDrawerModalProps> = ({
  t,
  lang,
  activeShift,
  onOpenShift,
  onCashMove,
  onCloseShift,
  onClose,
}) => {
  const [floatIqd, setFloatIqd] = useState('150000');
  const [floatUsd, setFloatUsd] = useState('0');
  const [moveType, setMoveType] = useState<'cash_in' | 'cash_out'>('cash_in');
  const [moveIqd, setMoveIqd] = useState('');
  const [moveUsd, setMoveUsd] = useState('');
  const [moveReason, setMoveReason] = useState('');
  const [countedIqd, setCountedIqd] = useState('');
  const [countedUsd, setCountedUsd] = useState('0');
  const [reportShift, setReportShift] = useState<CashierShift | null>(null);

  const curReport = reportShift || activeShift;

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <div className="cx-glass-strong cx-modal cx-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="cx-modal-head cx-no-print">
          <div className="cx-row">
            <Clock size={19} className="cx-text-accent" />
            <h3 className="cx-modal-title">{activeShift ? `${t.shift} · ${activeShift.shiftNo}` : t.openShift}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {!activeShift && !reportShift ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="cx-form-grid">
              <div>
                <label className="cx-label">{t.openingFloat} (IQD)</label>
                <input type="number" min="0" className="cx-input cx-mono" value={floatIqd} onChange={(e) => setFloatIqd(e.target.value)} autoFocus />
              </div>
              <div>
                <label className="cx-label">{t.openingFloat} (USD)</label>
                <input type="number" min="0" step="1" className="cx-input cx-mono" value={floatUsd} onChange={(e) => setFloatUsd(e.target.value)} />
              </div>
            </div>
            <div className="cx-row" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="cx-btn" onClick={onClose}>{t.cancel}</button>
              <button type="button" className="cx-btn cx-btn-emerald" onClick={() => onOpenShift(Number(floatIqd) || 0, Number(floatUsd) || 0)}>
                {t.openShift}
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {curReport && (
              <div className="cx-printable cx-glass" style={{ padding: 14 }}>
                <div className="cx-between" style={{ marginBottom: 8 }}>
                  <strong>{reportShift ? t.zReport : t.xReport} · {curReport.shiftNo}</strong>
                  <span className="cx-meta">{formatDateTime(curReport.openedAt, lang)}</span>
                </div>
                <div className="cx-form-grid">
                  <div>
                    <div className="cx-meta">{t.openingFloat}</div>
                    <div className="cx-mono" style={{ fontWeight: 700 }}>{formatIqd(curReport.openingFloatIqd)} / {formatUsd(curReport.openingFloatUsd)}</div>
                  </div>
                  <div>
                    <div className="cx-meta">{t.todaySales}</div>
                    <div className="cx-mono cx-text-emerald" style={{ fontWeight: 700 }}>{formatIqd(curReport.totalSalesIqd)} ({curReport.transactionCount})</div>
                  </div>
                  <div>
                    <div className="cx-meta">{t.expectedCash}</div>
                    <div className="cx-mono" style={{ fontWeight: 700 }}>{formatIqd(curReport.expectedCashIqd)} / {formatUsd(curReport.expectedCashUsd)}</div>
                  </div>
                  {curReport.status === 'closed' && (
                    <div>
                      <div className="cx-meta">{t.variance}</div>
                      <div className={`cx-mono ${(curReport.varianceIqd || 0) === 0 ? 'cx-text-emerald' : 'cx-text-amber'}`} style={{ fontWeight: 700 }}>
                        {formatIqd(curReport.varianceIqd || 0)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeShift && !reportShift && (
              <>
                <div className="cx-glass cx-no-print" style={{ padding: 14 }}>
                  <div className="cx-row" style={{ marginBottom: 10 }}>
                    <Wallet size={16} />
                    <strong>{t.cashInOut}</strong>
                    <div className="cx-seg" style={{ marginInlineStart: 'auto' }}>
                      <button type="button" className={moveType === 'cash_in' ? 'active' : ''} onClick={() => setMoveType('cash_in')}>+ Cash In</button>
                      <button type="button" className={moveType === 'cash_out' ? 'active' : ''} onClick={() => setMoveType('cash_out')}>- Cash Out</button>
                    </div>
                  </div>
                  <div className="cx-form-grid">
                    <input type="number" min="0" className="cx-input cx-mono" placeholder="IQD" value={moveIqd} onChange={(e) => setMoveIqd(e.target.value)} />
                    <input type="number" min="0" className="cx-input cx-mono" placeholder="USD" value={moveUsd} onChange={(e) => setMoveUsd(e.target.value)} />
                    <input type="text" className="cx-input" placeholder={t.note} value={moveReason} onChange={(e) => setMoveReason(e.target.value)} />
                    <button
                      type="button"
                      className="cx-btn cx-btn-primary"
                      onClick={() => {
                        const iqd = Number(moveIqd) || 0;
                        const usd = Number(moveUsd) || 0;
                        if (iqd <= 0 && usd <= 0) return;
                        onCashMove(moveType, iqd, usd, moveReason.trim() || moveType);
                        setMoveIqd('');
                        setMoveUsd('');
                        setMoveReason('');
                      }}
                    >
                      {t.save}
                    </button>
                  </div>
                </div>

                <div className="cx-glass cx-no-print" style={{ padding: 14 }}>
                  <strong style={{ display: 'block', marginBottom: 10 }}>{t.closeShift} (Blind Count)</strong>
                  <div className="cx-form-grid">
                    <div>
                      <label className="cx-label">{t.countedCash} (IQD)</label>
                      <input type="number" min="0" className="cx-input cx-mono" value={countedIqd} onChange={(e) => setCountedIqd(e.target.value)} />
                    </div>
                    <div>
                      <label className="cx-label">{t.countedCash} (USD)</label>
                      <input type="number" min="0" className="cx-input cx-mono" value={countedUsd} onChange={(e) => setCountedUsd(e.target.value)} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                      <button
                        type="button"
                        className="cx-btn cx-btn-danger"
                        style={{ width: '100%' }}
                        onClick={() => {
                          const closed = onCloseShift(Number(countedIqd) || 0, Number(countedUsd) || 0);
                          if (closed) setReportShift(closed);
                        }}
                      >
                        {t.closeShift} & {t.zReport}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="cx-between cx-no-print">
              <button type="button" className="cx-btn" onClick={() => window.print()}>
                <Printer size={15} /> {t.print}
              </button>
              <button type="button" className="cx-btn cx-btn-primary" onClick={onClose}>
                {t.close}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
