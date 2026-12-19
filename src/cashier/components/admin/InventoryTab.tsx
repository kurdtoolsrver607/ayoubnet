import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRightLeft, ClipboardCheck } from 'lucide-react';
import { formatDateTime, pickText, type Dict } from '../../i18n';
import type { CashierDatabaseSnapshot, CashierLang, StockMovement, StocktakeSession } from '../../types';

interface InventoryTabProps {
  t: Dict;
  lang: CashierLang;
  dbState: CashierDatabaseSnapshot;
  adminEmail: string;
  onNotify: (text: string, tone?: 'ok' | 'err' | 'warn' | 'info') => void;
  onAddMovement: (movement: Omit<StockMovement, 'id' | 'createdAt' | 'synced'>) => void;
  onApproveStocktake: (session: StocktakeSession) => void;
}

export const InventoryTab: React.FC<InventoryTabProps> = ({
  t,
  lang,
  dbState,
  adminEmail,
  onNotify,
  onAddMovement,
  onApproveStocktake,
}) => {
  const [selectedWh, setSelectedWh] = useState(dbState.warehouses[0]?.id || 'wh_main');
  const [toWh, setToWh] = useState(dbState.warehouses[1]?.id || dbState.warehouses[0]?.id || 'wh_back');
  const [productId, setProductId] = useState(dbState.products[0]?.id || '');
  const [moveType, setMoveType] = useState<StockMovement['type']>('in');
  const [qty, setQty] = useState('1');
  const [reason, setReason] = useState('');
  const [auditCounts, setAuditCounts] = useState<Record<string, number>>({});
  const [expiryWindow, setExpiryWindow] = useState<30 | 60 | 90>(60);

  const lowStock = useMemo(() => dbState.products.filter((p) => p.stock <= p.minStock), [dbState.products]);
  const expiring = useMemo(() => {
    const limit = Date.now() + expiryWindow * 86400_000;
    return dbState.products
      .filter((p) => p.expiryDate && new Date(p.expiryDate).getTime() <= limit)
      .sort((a, b) => new Date(a.expiryDate!).getTime() - new Date(b.expiryDate!).getTime());
  }, [dbState.products, expiryWindow]);

  const submitMovement = () => {
    const prod = dbState.products.find((p) => p.id === productId);
    const n = Number(qty) || 0;
    if (!prod || n <= 0) return;
    const before = prod.warehouseStock?.[selectedWh] ?? 0;
    const delta = ['in', 'return', 'purchase'].includes(moveType) ? n : moveType === 'adjustment' ? n - before : -n;
    const after = Math.max(0, before + delta);
    onAddMovement({
      productId: prod.id,
      productName: pickText(prod.name, lang),
      warehouseId: selectedWh,
      toWarehouseId: moveType === 'transfer' ? toWh : undefined,
      type: moveType,
      qtyDelta: delta,
      beforeQty: before,
      afterQty: after,
      reason: reason.trim() || moveType,
      userId: adminEmail,
      userName: adminEmail,
    });
    setReason('');
    setQty('1');
    onNotify(t.save, 'ok');
  };

  const approveAudit = () => {
    if (Object.keys(auditCounts).length === 0) return;
    onApproveStocktake({
      id: `st_${Date.now()}`,
      warehouseId: selectedWh,
      status: 'approved',
      counts: auditCounts,
      createdBy: adminEmail,
      createdAt: Date.now(),
      approvedAt: Date.now(),
    });
    setAuditCounts({});
    onNotify(t.approveAudit, 'ok');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row">
            <ArrowRightLeft size={18} className="cx-text-accent" />
            <h3 className="cx-panel-title">{t.inventory}</h3>
          </div>
          <select className="cx-select" style={{ width: 220 }} value={selectedWh} onChange={(e) => setSelectedWh(e.target.value)}>
            {dbState.warehouses.map((w) => (
              <option key={w.id} value={w.id}>{pickText(w.name, lang)} ({w.code})</option>
            ))}
          </select>
        </div>

        <div className="cx-form-grid">
          <div>
            <label className="cx-label">{t.productName}</label>
            <select className="cx-select" value={productId} onChange={(e) => setProductId(e.target.value)}>
              {dbState.products.slice(0, 250).map((p) => (
                <option key={p.id} value={p.id}>{pickText(p.name, lang)} ({p.warehouseStock?.[selectedWh] ?? 0})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="cx-label">Action</label>
            <select className="cx-select" value={moveType} onChange={(e) => setMoveType(e.target.value as StockMovement['type'])}>
              <option value="in">{t.stockIn}</option>
              <option value="out">{t.stockOut}</option>
              <option value="transfer">{t.transfer}</option>
              <option value="adjustment">{t.adjustment}</option>
              <option value="damaged">{t.damaged}</option>
              <option value="expired">Expired</option>
            </select>
          </div>
          {moveType === 'transfer' && (
            <div>
              <label className="cx-label">To {t.warehouse}</label>
              <select className="cx-select" value={toWh} onChange={(e) => setToWh(e.target.value)}>
                {dbState.warehouses.filter((w) => w.id !== selectedWh).map((w) => (
                  <option key={w.id} value={w.id}>{pickText(w.name, lang)}</option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label className="cx-label">{t.qty}</label>
            <input type="number" min="0.01" step="0.1" className="cx-input cx-mono" value={qty} onChange={(e) => setQty(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.note}</label>
            <input className="cx-input" value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button type="button" className="cx-btn cx-btn-primary" style={{ width: '100%' }} onClick={submitMovement}>
              {t.save}
            </button>
          </div>
        </div>
      </div>

      <div className="cx-charts-grid">
        <div className="cx-glass cx-panel">
          <div className="cx-panel-head">
            <div className="cx-row"><AlertTriangle size={16} className="cx-text-danger" /><h3 className="cx-panel-title">{t.lowStock} ({lowStock.length})</h3></div>
          </div>
          <div className="cx-table-wrap" style={{ maxHeight: 240, overflowY: 'auto' }}>
            <table className="cx-table">
              <thead><tr><th>{t.productName}</th><th>{t.stock}</th><th>{t.minStock}</th></tr></thead>
              <tbody>
                {lowStock.map((p) => (
                  <tr key={p.id}>
                    <td>{pickText(p.name, lang)}</td>
                    <td className="cx-mono cx-text-danger">{p.stock}</td>
                    <td className="cx-mono">{p.minStock}</td>
                  </tr>
                ))}
                {lowStock.length === 0 && <tr><td colSpan={3} className="cx-meta">{t.noData}</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="cx-glass cx-panel">
          <div className="cx-panel-head">
            <h3 className="cx-panel-title">{t.expiringSoon} ({expiring.length})</h3>
            <div className="cx-seg">
              {([30, 60, 90] as const).map((d) => (
                <button key={d} type="button" className={expiryWindow === d ? 'active' : ''} onClick={() => setExpiryWindow(d)}>{d}d</button>
              ))}
            </div>
          </div>
          <div className="cx-table-wrap" style={{ maxHeight: 240, overflowY: 'auto' }}>
            <table className="cx-table">
              <thead><tr><th>{t.productName}</th><th>{t.expiryDate}</th><th>{t.stock}</th></tr></thead>
              <tbody>
                {expiring.map((p) => (
                  <tr key={p.id}>
                    <td>{pickText(p.name, lang)}</td>
                    <td className="cx-mono cx-text-amber">{p.expiryDate}</td>
                    <td className="cx-mono">{p.stock}</td>
                  </tr>
                ))}
                {expiring.length === 0 && <tr><td colSpan={3} className="cx-meta">{t.noData}</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><ClipboardCheck size={17} className="cx-text-emerald" /><h3 className="cx-panel-title">{t.stocktake}</h3></div>
          <button type="button" className="cx-btn cx-btn-emerald cx-btn-sm" disabled={Object.keys(auditCounts).length === 0} onClick={approveAudit}>
            {t.approveAudit}
          </button>
        </div>
        <div className="cx-table-wrap" style={{ maxHeight: 260, overflowY: 'auto' }}>
          <table className="cx-table">
            <thead><tr><th>{t.productName}</th><th>System Qty</th><th>Counted</th><th>{t.variance}</th></tr></thead>
            <tbody>
              {dbState.products.slice(0, 40).map((p) => {
                const sys = p.warehouseStock?.[selectedWh] ?? 0;
                const counted = auditCounts[p.id];
                const variance = counted !== undefined ? counted - sys : 0;
                return (
                  <tr key={p.id}>
                    <td>{pickText(p.name, lang)}</td>
                    <td className="cx-mono">{sys}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        className="cx-input cx-mono"
                        style={{ width: 90, minHeight: 32 }}
                        placeholder={String(sys)}
                        value={counted ?? ''}
                        onChange={(e) => {
                          const raw = e.target.value;
                          if (raw === '') {
                            setAuditCounts((prev) => {
                              const next = { ...prev };
                              delete next[p.id];
                              return next;
                            });
                          } else {
                            setAuditCounts((prev) => ({ ...prev, [p.id]: Math.max(0, Number(raw) || 0) }));
                          }
                        }}
                      />
                    </td>
                    <td className={`cx-mono ${variance === 0 ? '' : variance > 0 ? 'cx-text-emerald' : 'cx-text-danger'}`}>
                      {counted !== undefined ? (variance > 0 ? `+${variance}` : variance) : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head"><h3 className="cx-panel-title">{t.auditLog}</h3></div>
        <div className="cx-table-wrap" style={{ maxHeight: 240, overflowY: 'auto' }}>
          <table className="cx-table">
            <thead><tr><th>{t.date}</th><th>{t.productName}</th><th>Type</th><th>Delta</th><th>{t.note}</th></tr></thead>
            <tbody>
              {dbState.movements.slice(0, 50).map((m) => (
                <tr key={m.id}>
                  <td className="cx-meta">{formatDateTime(m.createdAt, lang)}</td>
                  <td>{m.productName}</td>
                  <td>{m.type}</td>
                  <td className={`cx-mono ${m.qtyDelta >= 0 ? 'cx-text-emerald' : 'cx-text-danger'}`}>{m.qtyDelta >= 0 ? `+${m.qtyDelta}` : m.qtyDelta}</td>
                  <td className="cx-meta">{m.reason}</td>
                </tr>
              ))}
              {dbState.movements.length === 0 && <tr><td colSpan={5} className="cx-meta">{t.noData}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
