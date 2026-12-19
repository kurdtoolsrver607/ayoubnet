import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import { formatIqd } from '../core/currency';
import { formatDateTime, pickText, type Dict } from '../i18n';
import type { CashierLang, ReturnRecord, SaleInvoice } from '../types';

interface ReturnsModalProps {
  t: Dict;
  lang: CashierLang;
  invoices: SaleInvoice[];
  onProcessReturn: (
    invoice: SaleInvoice,
    lines: ReturnRecord['items'],
    refundMethod: ReturnRecord['refundMethod'],
    reason: string
  ) => void;
  onClose: () => void;
}

export const ReturnsModal: React.FC<ReturnsModalProps> = ({
  t,
  lang,
  invoices,
  onProcessReturn,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('');
  const [qtyMap, setQtyMap] = useState<Record<string, number>>({});
  const [dispMap, setDispMap] = useState<Record<string, 'restock' | 'damaged'>>({});
  const [refundMethod, setRefundMethod] = useState<ReturnRecord['refundMethod']>('cash_iqd');
  const [reason, setReason] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = invoices.filter((i) => i.status !== 'voided');
    if (!q) return list.slice(0, 12);
    return list.filter((i) => i.invoiceNo.toLowerCase().includes(q) || (i.customerName || '').toLowerCase().includes(q)).slice(0, 20);
  }, [invoices, query]);

  const invoice = invoices.find((i) => i.id === selectedId);

  const computedTotal = useMemo(() => {
    if (!invoice) return 0;
    return invoice.items.reduce((sum, it) => {
      const q = qtyMap[it.lineId] || 0;
      if (q <= 0) return sum;
      return sum + Math.round(it.unitPriceIqd * q);
    }, 0);
  }, [invoice, qtyMap]);

  const handleSubmit = () => {
    if (!invoice || computedTotal <= 0) return;
    const lines: ReturnRecord['items'] = [];
    for (const it of invoice.items) {
      const q = qtyMap[it.lineId] || 0;
      if (q > 0) {
        lines.push({
          lineId: it.lineId,
          productId: it.productId,
          name: it.name,
          qty: q,
          refundIqd: Math.round(it.unitPriceIqd * q),
          disposition: dispMap[it.lineId] || 'restock',
        });
      }
    }
    onProcessReturn(invoice, lines, refundMethod, reason.trim() || 'Customer return');
    onClose();
  };

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <div className="cx-glass-strong cx-modal cx-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="cx-modal-head">
          <div className="cx-row">
            <RotateCcw size={19} className="cx-text-amber" />
            <h3 className="cx-modal-title">{t.returns}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="cx-search-input-wrap">
          <Search size={16} />
          <input
            className="cx-input"
            placeholder={t.searchInvoice}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        {!invoice ? (
          <div className="cx-table-wrap" style={{ maxHeight: 340, overflowY: 'auto' }}>
            <table className="cx-table">
              <thead>
                <tr>
                  <th>{t.invoiceNo}</th>
                  <th>{t.date}</th>
                  <th>{t.customer}</th>
                  <th>{t.grandTotal}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {matches.map((inv) => (
                  <tr key={inv.id}>
                    <td className="cx-mono" style={{ fontWeight: 700 }}>{inv.invoiceNo}</td>
                    <td className="cx-meta">{formatDateTime(inv.createdAt, lang)}</td>
                    <td>{inv.customerName || t.walkInCustomer}</td>
                    <td className="cx-mono cx-text-emerald">{formatIqd(inv.grandTotalIqd)}</td>
                    <td style={{ textAlign: 'end' }}>
                      <button type="button" className="cx-btn cx-btn-sm cx-btn-primary" onClick={() => setSelectedId(inv.id)}>
                        {t.processReturn}
                      </button>
                    </td>
                  </tr>
                ))}
                {matches.length === 0 && (
                  <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--cx-muted)' }}>{t.noData}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <>
            <div className="cx-between">
              <strong className="cx-mono">{invoice.invoiceNo}</strong>
              <button type="button" className="cx-btn cx-btn-sm" onClick={() => { setSelectedId(''); setQtyMap({}); }}>
                {t.cancel}
              </button>
            </div>
            <div className="cx-table-wrap">
              <table className="cx-table">
                <thead>
                  <tr>
                    <th>{t.item}</th>
                    <th>Sold</th>
                    <th>{t.returns}</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((it) => {
                    const prevRet = invoice.returnedQtyByLine?.[it.lineId] || 0;
                    const maxRet = Math.max(0, it.qty - prevRet);
                    return (
                      <tr key={it.lineId}>
                        <td>{pickText(it.name, lang)}</td>
                        <td className="cx-mono">{maxRet}</td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            max={maxRet}
                            step="0.001"
                            className="cx-input cx-mono"
                            style={{ width: 88, minHeight: 34 }}
                            value={qtyMap[it.lineId] || 0}
                            onChange={(e) => {
                              const v = Math.min(maxRet, Math.max(0, Number(e.target.value) || 0));
                              setQtyMap((m) => ({ ...m, [it.lineId]: v }));
                            }}
                          />
                        </td>
                        <td>
                          <select
                            className="cx-select"
                            style={{ width: 130, minHeight: 34 }}
                            value={dispMap[it.lineId] || 'restock'}
                            onChange={(e) => setDispMap((d) => ({ ...d, [it.lineId]: e.target.value as 'restock' | 'damaged' }))}
                          >
                            <option value="restock">{t.restock}</option>
                            <option value="damaged">{t.markDamaged}</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="cx-form-grid">
              <div>
                <label className="cx-label">Refund Method</label>
                <select className="cx-select" value={refundMethod} onChange={(e) => setRefundMethod(e.target.value as ReturnRecord['refundMethod'])}>
                  <option value="cash_iqd">{t.cashIqd}</option>
                  <option value="cash_usd">{t.cashUsd}</option>
                  <option value="card">{t.cardPos}</option>
                  <option value="store_credit">{t.storeCredit}</option>
                </select>
              </div>
              <div>
                <label className="cx-label">{t.note}</label>
                <input className="cx-input" value={reason} onChange={(e) => setReason(e.target.value)} />
              </div>
            </div>

            <div className="cx-between">
              <div className="cx-mono cx-text-amber" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                {formatIqd(computedTotal)}
              </div>
              <button type="button" className="cx-btn cx-btn-primary" disabled={computedTotal <= 0} onClick={handleSubmit}>
                {t.processReturn}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
