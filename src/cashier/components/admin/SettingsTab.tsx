import React, { useState } from 'react';
import { DollarSign, Settings, Trash2 } from 'lucide-react';
import { formatExchangePair, formatIqd } from '../../core/currency';
import { formatDateTime, type Dict } from '../../i18n';
import { exchangeRateSchema } from '../../validation';
import type { CashierDatabaseSnapshot, CashierLang, ReceiptWidth, RoundingRule, StoreSettings } from '../../types';

interface SettingsTabProps {
  t: Dict;
  lang: CashierLang;
  dbState: CashierDatabaseSnapshot;
  onNotify: (text: string, tone?: 'ok' | 'err' | 'warn' | 'info') => void;
  onUpdateSettings: (next: Partial<StoreSettings>, rateMeta?: { oldRate: number; newRate: number; recalculated: boolean }) => void;
  onClearDemoData: () => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  t,
  lang,
  dbState,
  onNotify,
  onUpdateSettings,
  onClearDemoData,
}) => {
  const s = dbState.settings;
  const [rateInput, setRateInput] = useState(String(s.exchangeRate * 100)); // 100 USD equivalent
  const [recalcLinked, setRecalcLinked] = useState(false);

  const [storeKu, setStoreKu] = useState(s.storeName.ku);
  const [storeAr, setStoreAr] = useState(s.storeName.ar);
  const [storeEn, setStoreEn] = useState(s.storeName.en);
  const [address, setAddress] = useState(s.address);
  const [phone, setPhone] = useState(s.phone);
  const [taxId, setTaxId] = useState(s.taxId);
  const [defaultTaxRate, setDefaultTaxRate] = useState(String(s.defaultTaxRate));
  const [roundingRule, setRoundingRule] = useState<RoundingRule>(s.roundingRule);
  const [receiptWidth, setReceiptWidth] = useState<ReceiptWidth>(s.receiptWidth);
  const [footerKu, setFooterKu] = useState(s.receiptFooter.ku);
  const [idleLockMinutes, setIdleLockMinutes] = useState(String(s.idleLockMinutes));
  const [scalePrefix, setScalePrefix] = useState(s.scaleBarcodePrefix);
  const [scalePluLen, setScalePluLen] = useState(String(s.scalePluLength));
  const [scaleMode, setScaleMode] = useState<StoreSettings['scaleValueMode']>(s.scaleValueMode);
  const [confirmClear, setConfirmClear] = useState(false);

  const handleUpdateRate = () => {
    const per100 = Number(rateInput) || 0;
    const perUsd = Math.round(per100 / 100);
    const parsed = exchangeRateSchema.safeParse({ ratePerUsd: perUsd, recalculateLinked: recalcLinked });
    if (!parsed.success) {
      onNotify(parsed.error.issues[0]?.message || 'Invalid exchange rate', 'err');
      return;
    }
    const oldRate = s.exchangeRate;
    onUpdateSettings(
      { exchangeRate: parsed.data.ratePerUsd },
      { oldRate, newRate: parsed.data.ratePerUsd, recalculated: parsed.data.recalculateLinked }
    );
    onNotify(`${t.updateRate}: ${formatExchangePair(parsed.data.ratePerUsd)}`, 'ok');
  };

  const handleSaveGeneral = () => {
    onUpdateSettings({
      storeName: { ku: storeKu.trim() || s.storeName.ku, ar: storeAr.trim() || storeKu.trim(), en: storeEn.trim() || storeKu.trim() },
      address: address.trim(),
      phone: phone.trim(),
      taxId: taxId.trim(),
      defaultTaxRate: Math.max(0, Math.min(100, Number(defaultTaxRate) || 0)),
      roundingRule,
      receiptWidth,
      receiptFooter: { ...s.receiptFooter, ku: footerKu.trim() || s.receiptFooter.ku },
      idleLockMinutes: Math.max(1, Math.min(120, Number(idleLockMinutes) || 15)),
      scaleBarcodePrefix: scalePrefix.trim() || '20',
      scalePluLength: Math.max(3, Math.min(6, Number(scalePluLen) || 5)),
      scaleValueMode: scaleMode,
    });
    onNotify(t.save, 'ok');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><DollarSign size={18} className="cx-text-emerald" /><h3 className="cx-panel-title">{t.exchangeRate}</h3></div>
          <span className="cx-mono cx-text-emerald" style={{ fontWeight: 700 }}>{formatExchangePair(s.exchangeRate)}</span>
        </div>

        <div className="cx-form-grid" style={{ marginBottom: 12 }}>
          <div>
            <label className="cx-label">100 USD = ? IQD</label>
            <input type="number" step="500" className="cx-input cx-mono" value={rateInput} onChange={(e) => setRateInput(e.target.value)} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6 }}>
            <label className="cx-row cx-meta" style={{ cursor: 'pointer' }}>
              <input type="radio" checked={!recalcLinked} onChange={() => setRecalcLinked(false)} />
              <span>{t.applyFutureOnly}</span>
            </label>
            <label className="cx-row cx-meta" style={{ cursor: 'pointer' }}>
              <input type="radio" checked={recalcLinked} onChange={() => setRecalcLinked(true)} />
              <span>{t.recalcUsdPrices}</span>
            </label>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button type="button" className="cx-btn cx-btn-emerald" style={{ width: '100%' }} onClick={handleUpdateRate}>
              {t.updateRate}
            </button>
          </div>
        </div>

        {dbState.rateLogs.length > 0 && (
          <div className="cx-table-wrap" style={{ maxHeight: 160, overflowY: 'auto' }}>
            <table className="cx-table">
              <thead><tr><th>{t.date}</th><th>Old</th><th>New</th><th>Recalc</th><th>User</th></tr></thead>
              <tbody>
                {dbState.rateLogs.slice(0, 10).map((r) => (
                  <tr key={r.id}>
                    <td className="cx-meta">{formatDateTime(r.createdAt, lang)}</td>
                    <td className="cx-mono">{formatIqd(r.oldRate * 100)}</td>
                    <td className="cx-mono cx-text-emerald">{formatIqd(r.newRate * 100)}</td>
                    <td>{r.recalculatedPrices ? 'Yes' : 'No'}</td>
                    <td className="cx-meta cx-mono">{r.userEmail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><Settings size={18} className="cx-text-accent" /><h3 className="cx-panel-title">{t.settings}</h3></div>
        </div>

        <div className="cx-form-grid">
          <div><label className="cx-label">Store Name (KU)</label><input className="cx-input" value={storeKu} onChange={(e) => setStoreKu(e.target.value)} /></div>
          <div><label className="cx-label">Store Name (AR)</label><input className="cx-input" value={storeAr} onChange={(e) => setStoreAr(e.target.value)} /></div>
          <div><label className="cx-label">Store Name (EN)</label><input className="cx-input" value={storeEn} onChange={(e) => setStoreEn(e.target.value)} /></div>
          <div><label className="cx-label">Address</label><input className="cx-input" value={address} onChange={(e) => setAddress(e.target.value)} /></div>
          <div><label className="cx-label">Phone</label><input className="cx-input cx-mono" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          <div><label className="cx-label">Tax ID</label><input className="cx-input cx-mono" value={taxId} onChange={(e) => setTaxId(e.target.value)} /></div>
          <div><label className="cx-label">{t.tax} (%)</label><input type="number" min="0" max="100" className="cx-input cx-mono" value={defaultTaxRate} onChange={(e) => setDefaultTaxRate(e.target.value)} /></div>
          <div>
            <label className="cx-label">{t.rounding}</label>
            <select className="cx-select" value={roundingRule} onChange={(e) => setRoundingRule(e.target.value as RoundingRule)}>
              <option value="none">None</option>
              <option value="250">Nearest 250 IQD</option>
              <option value="500">Nearest 500 IQD</option>
            </select>
          </div>
          <div>
            <label className="cx-label">{t.receiptWidth}</label>
            <select className="cx-select" value={receiptWidth} onChange={(e) => setReceiptWidth(e.target.value as ReceiptWidth)}>
              <option value="80mm">80mm</option>
              <option value="58mm">58mm</option>
              <option value="A4">A4</option>
            </select>
          </div>
          <div><label className="cx-label">{t.idleLock}</label><input type="number" min="1" max="120" className="cx-input cx-mono" value={idleLockMinutes} onChange={(e) => setIdleLockMinutes(e.target.value)} /></div>
          <div><label className="cx-label">Scale Prefix</label><input className="cx-input cx-mono" value={scalePrefix} onChange={(e) => setScalePrefix(e.target.value)} /></div>
          <div><label className="cx-label">Scale PLU Length</label><input type="number" min="3" max="6" className="cx-input cx-mono" value={scalePluLen} onChange={(e) => setScalePluLen(e.target.value)} /></div>
          <div>
            <label className="cx-label">{t.scaleSettings}</label>
            <select className="cx-select" value={scaleMode} onChange={(e) => setScaleMode(e.target.value as StoreSettings['scaleValueMode'])}>
              <option value="weight_grams">Weight (grams)</option>
              <option value="price_iqd">Price (IQD)</option>
            </select>
          </div>
          <div><label className="cx-label">Receipt Footer (KU)</label><input className="cx-input" value={footerKu} onChange={(e) => setFooterKu(e.target.value)} /></div>
        </div>

        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="cx-btn cx-btn-primary" onClick={handleSaveGeneral}>{t.save}</button>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-between">
          <div>
            <strong className="cx-text-danger">{t.clearDemoData}</strong>
            <div className="cx-meta">{t.clearDemoConfirm}</div>
          </div>
          {!confirmClear ? (
            <button type="button" className="cx-btn cx-btn-danger" onClick={() => setConfirmClear(true)}>
              <Trash2 size={15} /> {t.clearDemoData}
            </button>
          ) : (
            <div className="cx-row">
              <button type="button" className="cx-btn cx-btn-sm" onClick={() => setConfirmClear(false)}>{t.cancel}</button>
              <button
                type="button"
                className="cx-btn cx-btn-danger cx-btn-sm"
                onClick={() => {
                  onClearDemoData();
                  setConfirmClear(false);
                  onNotify(t.clearDemoData, 'warn');
                }}
              >
                {t.delete}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
