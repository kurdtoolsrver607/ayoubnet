import React, { useMemo, useRef, useState } from 'react';
import { Barcode, Download, Edit3, Plus, Search, Trash2, Upload } from 'lucide-react';
import { calcMarginPercent, formatIqd, iqdToUsd } from '../../core/currency';
import { csvEscapeCell } from '../../core/security';
import { pickText, type Dict } from '../../i18n';
import { parseCsvLine } from '../../validation';
import { BarcodeLabelModal } from '../BarcodeLabelModal';
import { QuickAddProductModal } from '../QuickAddProductModal';
import type { CashierDatabaseSnapshot, CashierLang, Product, UnitType } from '../../types';

interface CatalogTabProps {
  t: Dict;
  lang: CashierLang;
  dbState: CashierDatabaseSnapshot;
  onNotify: (text: string, tone?: 'ok' | 'err' | 'warn' | 'info') => void;
  onUpsertProduct: (product: Product) => void;
  onBulkImportProducts: (products: Product[]) => void;
  onDeleteProduct: (id: string) => void;
}

export const CatalogTab: React.FC<CatalogTabProps> = ({
  t,
  lang,
  dbState,
  onNotify,
  onUpsertProduct,
  onBulkImportProducts,
  onDeleteProduct,
}) => {
  const [query, setQuery] = useState('');
  const [inlineMode, setInlineMode] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState<Product | undefined>(undefined);
  const [labelProduct, setLabelProduct] = useState<Product | undefined>(undefined);
  const [showLabels, setShowLabels] = useState(false);
  const [csvPreview, setCsvPreview] = useState<Product[] | null>(null);
  const [csvErrors, setCsvErrors] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = !q
      ? dbState.products
      : dbState.products.filter(
          (p) =>
            p.sku.toLowerCase().includes(q) ||
            pickText(p.name, 'ku').toLowerCase().includes(q) ||
            pickText(p.name, 'ar').toLowerCase().includes(q) ||
            pickText(p.name, 'en').toLowerCase().includes(q) ||
            p.barcodes.some((b) => b.code.toLowerCase().includes(q))
        );
    return list.slice(0, 150);
  }, [dbState.products, query]);

  const handleExportCsv = () => {
    const headers = ['sku', 'name_ku', 'name_ar', 'name_en', 'barcode', 'categoryId', 'unit', 'costPriceIqd', 'sellingPriceIqd', 'stock', 'minStock', 'expiryDate'];
    const rows = dbState.products.map((p) =>
      [
        csvEscapeCell(p.sku),
        csvEscapeCell(p.name.ku),
        csvEscapeCell(p.name.ar),
        csvEscapeCell(p.name.en),
        csvEscapeCell(p.barcodes[0]?.code || ''),
        csvEscapeCell(p.categoryId),
        csvEscapeCell(p.unit),
        csvEscapeCell(p.costPriceIqd),
        csvEscapeCell(p.sellingPriceIqd),
        csvEscapeCell(p.stock),
        csvEscapeCell(p.minStock),
        csvEscapeCell(p.expiryDate || ''),
      ].join(',')
    );
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `catalog-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCsvFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) {
        setCsvErrors(['CSV has no data rows.']);
        return;
      }
      const existingBarcodes = new Set(dbState.products.flatMap((p) => p.barcodes.map((b) => b.code)));
      const seen = new Set<string>();
      const valid: Product[] = [];
      const errors: string[] = [];

      lines.slice(1).forEach((line, idx) => {
        const cols = parseCsvLine(line);
        const [sku, nameKu, nameAr, nameEn, barcode, categoryId, unit, costStr, sellStr, stockStr, minStr, expiry] = cols;
        if (!sku || !nameKu) {
          errors.push(`Row ${idx + 2}: missing sku or name_ku`);
          return;
        }
        if (barcode && (existingBarcodes.has(barcode) || seen.has(barcode))) {
          errors.push(`Row ${idx + 2}: duplicate barcode ${barcode}`);
          return;
        }
        if (barcode) seen.add(barcode);
        const costIqd = Math.max(0, Number(costStr) || 0);
        const sellIqd = Math.max(0, Number(sellStr) || 0);
        const stock = Math.max(0, Number(stockStr) || 0);
        const validUnits: UnitType[] = ['piece', 'pack', 'box', 'carton', 'kg', 'g', 'liter', 'meter'];
        const safeUnit: UnitType = validUnits.includes(unit as UnitType) ? (unit as UnitType) : 'piece';

        valid.push({
          id: `prd_csv_${Date.now()}_${idx}`,
          sku,
          name: { ku: nameKu, ar: nameAr || nameKu, en: nameEn || nameKu },
          categoryId: dbState.categories.some((c) => c.id === categoryId) ? categoryId : (dbState.categories[0]?.id || 'cat_grocery'),
          barcodes: barcode ? [{ code: barcode, multiplier: 1 }] : [],
          unit: safeUnit,
          costPriceIqd: Math.round(costIqd),
          costPriceUsd: iqdToUsd(costIqd, dbState.settings.exchangeRate),
          sellingPriceIqd: Math.round(sellIqd),
          sellingPriceUsd: iqdToUsd(sellIqd, dbState.settings.exchangeRate),
          priceLinkedToUsd: false,
          taxRate: 0,
          stock,
          warehouseStock: { [dbState.settings.defaultWarehouseId]: stock },
          minStock: Math.max(0, Number(minStr) || 5),
          expiryDate: /^\d{4}-\d{2}-\d{2}$/.test(expiry || '') ? expiry : undefined,
          colorTag: '#2563eb',
          isDemo: false,
          updatedAt: Date.now(),
        });
      });

      setCsvPreview(valid);
      setCsvErrors(errors);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <h3 className="cx-panel-title">{t.catalog} ({dbState.products.length})</h3>
          <div className="cx-row">
            <button type="button" className={`cx-btn cx-btn-sm ${inlineMode ? 'cx-btn-primary' : ''}`} onClick={() => setInlineMode((m) => !m)}>
              <Edit3 size={14} /> {t.inlineEdit}
            </button>
            <button type="button" className="cx-btn cx-btn-sm" onClick={() => { setLabelProduct(undefined); setShowLabels(true); }}>
              <Barcode size={14} /> {t.barcodeLabels}
            </button>
            <input ref={fileRef} type="file" accept=".csv" style={{ display: 'none' }} onChange={(e) => { if (e.target.files?.[0]) handleCsvFile(e.target.files[0]); e.target.value = ''; }} />
            <button type="button" className="cx-btn cx-btn-sm" onClick={() => fileRef.current?.click()}>
              <Upload size={14} /> {t.importCsv}
            </button>
            <button type="button" className="cx-btn cx-btn-sm" onClick={handleExportCsv}>
              <Download size={14} /> {t.exportCsv}
            </button>
            <button type="button" className="cx-btn cx-btn-emerald cx-btn-sm" onClick={() => { setEditing(undefined); setShowAdd(true); }}>
              <Plus size={14} /> {t.quickAdd}
            </button>
          </div>
        </div>

        <div className="cx-search-input-wrap" style={{ marginBottom: 12 }}>
          <Search size={16} />
          <input className="cx-input" placeholder={t.searchPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>

        {csvPreview && (
          <div className="cx-glass" style={{ padding: 12, marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="cx-between">
              <strong>CSV Ready: {csvPreview.length} valid rows · {csvErrors.length} issues</strong>
              <div className="cx-row">
                <button type="button" className="cx-btn cx-btn-sm" onClick={() => { setCsvPreview(null); setCsvErrors([]); }}>{t.cancel}</button>
                <button
                  type="button"
                  className="cx-btn cx-btn-emerald cx-btn-sm"
                  disabled={csvPreview.length === 0}
                  onClick={() => {
                    onBulkImportProducts(csvPreview);
                    onNotify(`${csvPreview.length} imported`, 'ok');
                    setCsvPreview(null);
                    setCsvErrors([]);
                  }}
                >
                  {t.save}
                </button>
              </div>
            </div>
            {csvErrors.slice(0, 5).map((er) => (
              <div key={er} className="cx-meta cx-text-amber">{er}</div>
            ))}
          </div>
        )}

        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead>
              <tr>
                <th>{t.productName}</th>
                <th>{t.sku} / {t.barcode}</th>
                <th>{t.costPrice}</th>
                <th>{t.sellingPrice}</th>
                <th>{t.margin}</th>
                <th>{t.stock}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const margin = calcMarginPercent(p.costPriceIqd, p.sellingPriceIqd);
                return (
                  <tr key={p.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{pickText(p.name, lang)}</div>
                      {p.variants && p.variants.length > 0 && (
                        <div className="cx-meta">{p.variants.length} variants</div>
                      )}
                    </td>
                    <td className="cx-mono cx-meta">
                      <div>{p.sku}</div>
                      <div>{p.barcodes[0]?.code || '—'}</div>
                    </td>
                    <td>
                      {inlineMode ? (
                        <input
                          type="number"
                          className="cx-input cx-mono"
                          style={{ width: 108, minHeight: 32 }}
                          defaultValue={p.costPriceIqd}
                          onBlur={(e) => {
                            const val = Math.max(0, Number(e.target.value) || 0);
                            if (val !== p.costPriceIqd) {
                              onUpsertProduct({ ...p, costPriceIqd: val, costPriceUsd: iqdToUsd(val, dbState.settings.exchangeRate), updatedAt: Date.now() });
                            }
                          }}
                        />
                      ) : (
                        <span className="cx-mono">{formatIqd(p.costPriceIqd)}</span>
                      )}
                    </td>
                    <td>
                      {inlineMode ? (
                        <input
                          type="number"
                          className="cx-input cx-mono"
                          style={{ width: 108, minHeight: 32 }}
                          defaultValue={p.sellingPriceIqd}
                          onBlur={(e) => {
                            const val = Math.max(0, Number(e.target.value) || 0);
                            if (val !== p.sellingPriceIqd) {
                              onUpsertProduct({ ...p, sellingPriceIqd: val, sellingPriceUsd: iqdToUsd(val, dbState.settings.exchangeRate), updatedAt: Date.now() });
                            }
                          }}
                        />
                      ) : (
                        <span className="cx-mono cx-text-emerald">{formatIqd(p.sellingPriceIqd)}</span>
                      )}
                    </td>
                    <td className={`cx-mono ${margin >= 15 ? 'cx-text-emerald' : 'cx-text-amber'}`}>{margin}%</td>
                    <td>
                      {inlineMode ? (
                        <input
                          type="number"
                          step="0.1"
                          className="cx-input cx-mono"
                          style={{ width: 82, minHeight: 32 }}
                          defaultValue={p.stock}
                          onBlur={(e) => {
                            const val = Math.max(0, Number(e.target.value) || 0);
                            if (val !== p.stock) {
                              onUpsertProduct({
                                ...p,
                                stock: val,
                                warehouseStock: { ...p.warehouseStock, [dbState.settings.defaultWarehouseId]: val },
                                updatedAt: Date.now(),
                              });
                            }
                          }}
                        />
                      ) : (
                        <span className={`cx-mono ${p.stock <= p.minStock ? 'cx-text-danger' : ''}`}>
                          {p.stock} {t.units[p.unit]}
                        </span>
                      )}
                    </td>
                    <td style={{ textAlign: 'end', whiteSpace: 'nowrap' }}>
                      <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={() => { setLabelProduct(p); setShowLabels(true); }} title={t.barcodeLabels}>
                        <Barcode size={14} />
                      </button>{' '}
                      <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={() => { setEditing(p); setShowAdd(true); }} title={t.edit}>
                        <Edit3 size={14} />
                      </button>{' '}
                      <button type="button" className="cx-btn cx-btn-icon cx-btn-sm cx-btn-danger" onClick={() => onDeleteProduct(p.id)} title={t.delete}>
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <QuickAddProductModal
          t={t}
          lang={lang}
          categories={dbState.categories}
          suppliers={dbState.suppliers}
          exchangeRate={dbState.settings.exchangeRate}
          defaultWarehouseId={dbState.settings.defaultWarehouseId}
          editingProduct={editing}
          onSave={(prod) => {
            onUpsertProduct(prod);
            onNotify(t.save, 'ok');
            setShowAdd(false);
          }}
          onClose={() => setShowAdd(false)}
        />
      )}

      {showLabels && (
        <BarcodeLabelModal
          t={t}
          lang={lang}
          products={dbState.products}
          initialProduct={labelProduct}
          onClose={() => setShowLabels(false)}
        />
      )}
    </div>
  );
};
