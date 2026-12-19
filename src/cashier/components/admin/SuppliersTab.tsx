import React, { useState } from 'react';
import { PackageCheck, Plus, Truck } from 'lucide-react';
import { formatIqd, iqdToUsd } from '../../core/currency';
import { formatDateTime, pickText, type Dict } from '../../i18n';
import { supplierSchema } from '../../validation';
import type { CashierDatabaseSnapshot, CashierLang, PurchaseOrder, Supplier } from '../../types';

interface SuppliersTabProps {
  t: Dict;
  lang: CashierLang;
  dbState: CashierDatabaseSnapshot;
  onNotify: (text: string, tone?: 'ok' | 'err' | 'warn' | 'info') => void;
  onUpsertSupplier: (supplier: Supplier) => void;
  onCreatePurchaseOrder: (po: PurchaseOrder) => void;
  onReceivePurchaseOrder: (poId: string) => void;
  onRecordSupplierPayment: (supplierId: string, amountIqd: number) => void;
}

export const SuppliersTab: React.FC<SuppliersTabProps> = ({
  t,
  lang,
  dbState,
  onNotify,
  onUpsertSupplier,
  onCreatePurchaseOrder,
  onReceivePurchaseOrder,
  onRecordSupplierPayment,
}) => {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [currency, setCurrency] = useState<'IQD' | 'USD'>('IQD');

  const [poSupplierId, setPoSupplierId] = useState(dbState.suppliers[0]?.id || '');
  const [poProductId, setPoProductId] = useState(dbState.products[0]?.id || '');
  const [poQty, setPoQty] = useState('24');
  const [poCostIqd, setPoCostIqd] = useState(String(dbState.products[0]?.costPriceIqd || 1000));
  const [payAmount, setPayAmount] = useState<Record<string, string>>({});

  const addSupplier = () => {
    const parsed = supplierSchema.safeParse({ companyName, contactPerson, phone, currency });
    if (!parsed.success) {
      onNotify(parsed.error.issues[0]?.message || 'Invalid supplier', 'err');
      return;
    }
    onUpsertSupplier({
      id: `sup_${Date.now()}`,
      companyName: parsed.data.companyName,
      contactPerson: parsed.data.contactPerson,
      phone: parsed.data.phone,
      currency: parsed.data.currency,
      payableIqd: 0,
      payableUsd: 0,
      isDemo: false,
      createdAt: Date.now(),
    });
    setCompanyName('');
    setContactPerson('');
    setPhone('');
    onNotify(t.save, 'ok');
  };

  const createPo = () => {
    const sup = dbState.suppliers.find((s) => s.id === poSupplierId);
    const prod = dbState.products.find((p) => p.id === poProductId);
    const qty = Number(poQty) || 0;
    const cost = Number(poCostIqd) || 0;
    if (!sup || !prod || qty <= 0) return;
    const total = Math.round(qty * cost);
    onCreatePurchaseOrder({
      id: `po_${Date.now()}`,
      poNo: `PO-${Date.now().toString().slice(-6)}`,
      supplierId: sup.id,
      supplierName: sup.companyName,
      warehouseId: dbState.settings.defaultWarehouseId,
      currency: sup.currency,
      exchangeRate: dbState.settings.exchangeRate,
      items: [{
        productId: prod.id,
        name: pickText(prod.name, lang),
        qty,
        unitCostIqd: cost,
        unitCostUsd: iqdToUsd(cost, dbState.settings.exchangeRate),
        receivedQty: 0,
      }],
      totalIqd: total,
      paidIqd: 0,
      status: 'ordered',
      createdAt: Date.now(),
      synced: false,
    });
    onNotify(t.newPo, 'ok');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><Truck size={18} className="cx-text-accent" /><h3 className="cx-panel-title">{t.suppliers}</h3></div>
        </div>
        <div className="cx-form-grid" style={{ marginBottom: 14 }}>
          <input className="cx-input" placeholder="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
          <input className="cx-input" placeholder="Contact" value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} />
          <input className="cx-input cx-mono" placeholder="0750..." value={phone} onChange={(e) => setPhone(e.target.value)} />
          <select className="cx-select" value={currency} onChange={(e) => setCurrency(e.target.value as 'IQD' | 'USD')}>
            <option value="IQD">IQD</option>
            <option value="USD">USD</option>
          </select>
          <button type="button" className="cx-btn cx-btn-primary" onClick={addSupplier}><Plus size={15} /> {t.add}</button>
        </div>

        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead><tr><th>{t.supplier}</th><th>Phone</th><th>{t.payableBalance}</th><th>Pay</th></tr></thead>
            <tbody>
              {dbState.suppliers.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{s.companyName}</div>
                    <div className="cx-meta">{s.contactPerson}</div>
                  </td>
                  <td className="cx-mono">{s.phone}</td>
                  <td className="cx-mono cx-text-amber">{formatIqd(s.payableIqd)}</td>
                  <td>
                    <div className="cx-row">
                      <input
                        type="number"
                        className="cx-input cx-mono"
                        style={{ width: 110, minHeight: 32 }}
                        placeholder="IQD"
                        value={payAmount[s.id] || ''}
                        onChange={(e) => setPayAmount((p) => ({ ...p, [s.id]: e.target.value }))}
                      />
                      <button
                        type="button"
                        className="cx-btn cx-btn-sm cx-btn-emerald"
                        onClick={() => {
                          const amt = Number(payAmount[s.id]) || 0;
                          if (amt <= 0) return;
                          onRecordSupplierPayment(s.id, amt);
                          setPayAmount((p) => ({ ...p, [s.id]: '' }));
                          onNotify(t.save, 'ok');
                        }}
                      >
                        Pay
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <h3 className="cx-panel-title">{t.purchaseOrders}</h3>
        </div>
        <div className="cx-form-grid" style={{ marginBottom: 14 }}>
          <select className="cx-select" value={poSupplierId} onChange={(e) => setPoSupplierId(e.target.value)}>
            {dbState.suppliers.map((s) => <option key={s.id} value={s.id}>{s.companyName}</option>)}
          </select>
          <select
            className="cx-select"
            value={poProductId}
            onChange={(e) => {
              setPoProductId(e.target.value);
              const prod = dbState.products.find((p) => p.id === e.target.value);
              if (prod) setPoCostIqd(String(prod.costPriceIqd));
            }}
          >
            {dbState.products.slice(0, 200).map((p) => <option key={p.id} value={p.id}>{pickText(p.name, lang)}</option>)}
          </select>
          <input type="number" min="1" className="cx-input cx-mono" placeholder={t.qty} value={poQty} onChange={(e) => setPoQty(e.target.value)} />
          <input type="number" min="0" className="cx-input cx-mono" placeholder={t.costPrice} value={poCostIqd} onChange={(e) => setPoCostIqd(e.target.value)} />
          <button type="button" className="cx-btn cx-btn-primary" onClick={createPo}>{t.newPo}</button>
        </div>

        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead><tr><th>PO #</th><th>{t.supplier}</th><th>{t.date}</th><th>{t.total}</th><th>Status</th><th /></tr></thead>
            <tbody>
              {dbState.purchaseOrders.map((po) => (
                <tr key={po.id}>
                  <td className="cx-mono" style={{ fontWeight: 700 }}>{po.poNo}</td>
                  <td>{po.supplierName}</td>
                  <td className="cx-meta">{formatDateTime(po.createdAt, lang)}</td>
                  <td className="cx-mono">{formatIqd(po.totalIqd)}</td>
                  <td>{po.status}</td>
                  <td style={{ textAlign: 'end' }}>
                    {po.status !== 'received' && (
                      <button type="button" className="cx-btn cx-btn-sm cx-btn-emerald" onClick={() => { onReceivePurchaseOrder(po.id); onNotify(t.receiveGoods, 'ok'); }}>
                        <PackageCheck size={14} /> {t.receiveGoods}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {dbState.purchaseOrders.length === 0 && <tr><td colSpan={6} className="cx-meta">{t.noData}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
