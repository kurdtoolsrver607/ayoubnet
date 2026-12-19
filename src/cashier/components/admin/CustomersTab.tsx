import React, { useState } from 'react';
import { MessageCircle, Plus, Printer, Tag, Trash2, Users } from 'lucide-react';
import { formatIqd } from '../../core/currency';
import { buildWhatsAppUrl, sanitizeExternalUrl } from '../../core/security';
import { formatDateTime, pickText, type Dict } from '../../i18n';
import { customerSchema } from '../../validation';
import type { CashierDatabaseSnapshot, CashierLang, Customer, CustomerGroup, Promotion } from '../../types';

interface CustomersTabProps {
  t: Dict;
  lang: CashierLang;
  dbState: CashierDatabaseSnapshot;
  onNotify: (text: string, tone?: 'ok' | 'err' | 'warn' | 'info') => void;
  onUpsertCustomer: (customer: Customer) => void;
  onRecordRepayment: (customerId: string, amountIqd: number, note: string) => void;
  onUpsertPromotion: (promo: Promotion) => void;
  onDeletePromotion: (id: string) => void;
}

export const CustomersTab: React.FC<CustomersTabProps> = ({
  t,
  lang,
  dbState,
  onNotify,
  onUpsertCustomer,
  onRecordRepayment,
  onUpsertPromotion,
  onDeletePromotion,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [group, setGroup] = useState<CustomerGroup>('retail');
  const [creditLimit, setCreditLimit] = useState('500000');
  const [repayInputs, setRepayInputs] = useState<Record<string, string>>({});
  const [statementCustomer, setStatementCustomer] = useState<Customer | null>(null);

  const [promoCode, setPromoCode] = useState('');
  const [promoTitle, setPromoTitle] = useState('');
  const [promoType, setPromoType] = useState<Promotion['type']>('percent');
  const [promoVal, setPromoVal] = useState('10');

  const addCustomer = () => {
    const parsed = customerSchema.safeParse({
      name,
      phone,
      group,
      creditLimitIqd: Number(creditLimit) || 0,
    });
    if (!parsed.success) {
      onNotify(parsed.error.issues[0]?.message || 'Invalid customer', 'err');
      return;
    }
    onUpsertCustomer({
      id: `cus_${Date.now()}`,
      name: parsed.data.name,
      phone: parsed.data.phone,
      group: parsed.data.group,
      creditLimitIqd: Math.round(parsed.data.creditLimitIqd),
      balanceIqd: 0,
      storeCreditIqd: 0,
      loyaltyPoints: 0,
      totalSpendIqd: 0,
      ledger: [],
      isDemo: false,
      createdAt: Date.now(),
    });
    setName('');
    setPhone('');
    onNotify(t.save, 'ok');
  };

  const addPromo = () => {
    if (!promoTitle.trim()) return;
    onUpsertPromotion({
      id: `prm_${Date.now()}`,
      code: promoCode.trim().toUpperCase() || undefined,
      title: { ku: promoTitle.trim(), ar: promoTitle.trim(), en: promoTitle.trim() },
      type: promoType,
      value: Number(promoVal) || 0,
      minCartIqd: 0,
      active: true,
    });
    setPromoCode('');
    setPromoTitle('');
    onNotify(t.save, 'ok');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><Users size={18} className="cx-text-accent" /><h3 className="cx-panel-title">{t.customers}</h3></div>
        </div>

        <div className="cx-form-grid" style={{ marginBottom: 14 }}>
          <input className="cx-input" placeholder={t.customer} value={name} onChange={(e) => setName(e.target.value)} />
          <input className="cx-input cx-mono" placeholder="0750..." value={phone} onChange={(e) => setPhone(e.target.value)} />
          <select className="cx-select" value={group} onChange={(e) => setGroup(e.target.value as CustomerGroup)}>
            <option value="retail">Retail</option>
            <option value="wholesale">Wholesale</option>
            <option value="vip">VIP</option>
          </select>
          <input type="number" min="0" className="cx-input cx-mono" placeholder={t.creditLimit} value={creditLimit} onChange={(e) => setCreditLimit(e.target.value)} />
          <button type="button" className="cx-btn cx-btn-primary" onClick={addCustomer}><Plus size={15} /> {t.add}</button>
        </div>

        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead>
              <tr>
                <th>{t.customer}</th>
                <th>{t.debtBalance}</th>
                <th>{t.loyaltyPoints}</th>
                <th>{t.repayment}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {dbState.customers.map((c) => {
                const msg = `${pickText(dbState.settings.storeName, lang)}\n${c.name}\n${t.debtBalance}: ${formatIqd(c.balanceIqd)}`;
                const waUrl = sanitizeExternalUrl(buildWhatsAppUrl(c.phone, msg));
                return (
                  <tr key={c.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{c.name}</div>
                      <div className="cx-meta cx-mono">{c.phone} · {c.group.toUpperCase()}</div>
                    </td>
                    <td>
                      <div className={`cx-mono ${c.balanceIqd > 0 ? 'cx-text-amber' : 'cx-text-emerald'}`} style={{ fontWeight: 700 }}>
                        {formatIqd(c.balanceIqd)}
                      </div>
                      <div className="cx-meta cx-mono">Limit: {formatIqd(c.creditLimitIqd)}</div>
                    </td>
                    <td className="cx-mono">{c.loyaltyPoints}</td>
                    <td>
                      <div className="cx-row">
                        <input
                          type="number"
                          min="0"
                          className="cx-input cx-mono"
                          style={{ width: 108, minHeight: 32 }}
                          placeholder="IQD"
                          value={repayInputs[c.id] || ''}
                          onChange={(e) => setRepayInputs((p) => ({ ...p, [c.id]: e.target.value }))}
                        />
                        <button
                          type="button"
                          className="cx-btn cx-btn-sm cx-btn-emerald"
                          onClick={() => {
                            const amt = Number(repayInputs[c.id]) || 0;
                            if (amt <= 0) return;
                            onRecordRepayment(c.id, amt, t.repayment);
                            setRepayInputs((p) => ({ ...p, [c.id]: '' }));
                            onNotify(t.repayment, 'ok');
                          }}
                        >
                          {t.repayment}
                        </button>
                      </div>
                    </td>
                    <td style={{ textAlign: 'end', whiteSpace: 'nowrap' }}>
                      <button type="button" className="cx-btn cx-btn-sm" onClick={() => setStatementCustomer(c)}>{t.statement}</button>{' '}
                      <a className="cx-btn cx-btn-sm" href={waUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }} title={t.reminder}>
                        <MessageCircle size={14} />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><Tag size={17} className="cx-text-emerald" /><h3 className="cx-panel-title">{t.promotions}</h3></div>
        </div>
        <div className="cx-form-grid" style={{ marginBottom: 12 }}>
          <input className="cx-input cx-mono" placeholder="Code e.g. SAVE10" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} />
          <input className="cx-input" placeholder="Title" value={promoTitle} onChange={(e) => setPromoTitle(e.target.value)} />
          <select className="cx-select" value={promoType} onChange={(e) => setPromoType(e.target.value as Promotion['type'])}>
            <option value="percent">%</option>
            <option value="fixed_iqd">IQD</option>
            <option value="bogo">BOGO</option>
            <option value="bundle">Bundle</option>
          </select>
          <input type="number" min="0" className="cx-input cx-mono" value={promoVal} onChange={(e) => setPromoVal(e.target.value)} />
          <button type="button" className="cx-btn cx-btn-primary" onClick={addPromo}><Plus size={14} /> {t.add}</button>
        </div>
        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead><tr><th>Code</th><th>Title</th><th>Type</th><th>Value</th><th /></tr></thead>
            <tbody>
              {dbState.promotions.map((pr) => (
                <tr key={pr.id}>
                  <td className="cx-mono">{pr.code || '—'}</td>
                  <td>{pickText(pr.title, lang)}</td>
                  <td>{pr.type}</td>
                  <td className="cx-mono">{pr.type === 'percent' ? `${pr.value}%` : formatIqd(pr.value)}</td>
                  <td style={{ textAlign: 'end' }}>
                    <button type="button" className="cx-btn cx-btn-icon cx-btn-sm cx-btn-danger" onClick={() => onDeletePromotion(pr.id)}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {dbState.promotions.length === 0 && <tr><td colSpan={5} className="cx-meta">{t.noData}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {statementCustomer && (
        <div className="cx-backdrop" onClick={() => setStatementCustomer(null)}>
          <div className="cx-glass-strong cx-modal cx-modal-lg cx-printable" onClick={(e) => e.stopPropagation()}>
            <div className="cx-modal-head">
              <h3 className="cx-modal-title">{t.statement} · {statementCustomer.name}</h3>
              <div className="cx-row cx-no-print">
                <button type="button" className="cx-btn cx-btn-sm" onClick={() => window.print()}><Printer size={14} /> {t.print}</button>
                <button type="button" className="cx-btn cx-btn-sm" onClick={() => setStatementCustomer(null)}>{t.close}</button>
              </div>
            </div>
            <div className="cx-between">
              <span className="cx-mono">{statementCustomer.phone}</span>
              <strong className="cx-mono cx-text-amber">{t.debtBalance}: {formatIqd(statementCustomer.balanceIqd)}</strong>
            </div>
            <div className="cx-table-wrap">
              <table className="cx-table">
                <thead><tr><th>{t.date}</th><th>Type</th><th>{t.invoiceNo}</th><th>Amount</th></tr></thead>
                <tbody>
                  {statementCustomer.ledger.map((l) => (
                    <tr key={l.id}>
                      <td className="cx-meta">{formatDateTime(l.createdAt, lang)}</td>
                      <td>{l.type}</td>
                      <td className="cx-mono">{l.invoiceNo || '—'}</td>
                      <td className={`cx-mono ${l.amountIqd > 0 ? 'cx-text-amber' : 'cx-text-emerald'}`}>{formatIqd(l.amountIqd)}</td>
                    </tr>
                  ))}
                  {statementCustomer.ledger.length === 0 && <tr><td colSpan={4} className="cx-meta">{t.noData}</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
