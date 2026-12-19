import React, { useMemo, useState } from 'react';
import { PackagePlus, X } from 'lucide-react';
import { calcMarginPercent, formatIqd, formatUsd, iqdToUsd, usdToIqd } from '../core/currency';
import { pickText, type Dict } from '../i18n';
import { productInputSchema } from '../validation';
import type { CashierLang, Category, Product, Supplier, UnitType } from '../types';

interface QuickAddProductModalProps {
  t: Dict;
  lang: CashierLang;
  categories: Category[];
  suppliers: Supplier[];
  exchangeRate: number;
  defaultWarehouseId: string;
  initialBarcode?: string;
  editingProduct?: Product;
  onSave: (product: Product, addToCart?: boolean) => void;
  onClose: () => void;
}

const UNITS: UnitType[] = ['piece', 'pack', 'box', 'carton', 'kg', 'g', 'liter', 'meter'];
const COLORS = ['#2563eb', '#059669', '#0891b2', '#d97706', '#e11d48', '#4f46e5', '#0d9488'];

export const QuickAddProductModal: React.FC<QuickAddProductModalProps> = ({
  t,
  lang,
  categories,
  suppliers,
  exchangeRate,
  defaultWarehouseId,
  initialBarcode = '',
  editingProduct,
  onSave,
  onClose,
}) => {
  const [barcode, setBarcode] = useState(editingProduct?.barcodes?.[0]?.code || initialBarcode);
  const [cartonBarcode, setCartonBarcode] = useState(editingProduct?.barcodes?.[1]?.code || '');
  const [cartonMult, setCartonMult] = useState(String(editingProduct?.barcodes?.[1]?.multiplier || 12));
  const [sku, setSku] = useState(editingProduct?.sku || `SKU-${Date.now().toString().slice(-5)}`);
  const [nameKu, setNameKu] = useState(editingProduct?.name.ku || '');
  const [nameAr, setNameAr] = useState(editingProduct?.name.ar || '');
  const [nameEn, setNameEn] = useState(editingProduct?.name.en || '');
  const [categoryId, setCategoryId] = useState(editingProduct?.categoryId || categories[0]?.id || 'cat_grocery');
  const [brand, setBrand] = useState(editingProduct?.brand || '');
  const [unit, setUnit] = useState<UnitType>(editingProduct?.unit || 'piece');
  const [costIqd, setCostIqd] = useState(String(editingProduct?.costPriceIqd ?? 0));
  const [costUsd, setCostUsd] = useState(String(editingProduct?.costPriceUsd ?? 0));
  const [sellIqd, setSellIqd] = useState(String(editingProduct?.sellingPriceIqd ?? 0));
  const [sellUsd, setSellUsd] = useState(String(editingProduct?.sellingPriceUsd ?? 0));
  const [linkedUsd, setLinkedUsd] = useState(Boolean(editingProduct?.priceLinkedToUsd));
  const [stock, setStock] = useState(String(editingProduct?.stock ?? 10));
  const [minStock, setMinStock] = useState(String(editingProduct?.minStock ?? 5));
  const [expiryDate, setExpiryDate] = useState(editingProduct?.expiryDate || '');
  const [supplierId, setSupplierId] = useState(editingProduct?.supplierId || '');
  const [isScaleItem, setIsScaleItem] = useState(Boolean(editingProduct?.isScaleItem));
  const [pluCode, setPluCode] = useState(editingProduct?.pluCode || '');
  const [error, setError] = useState('');

  const margin = useMemo(() => calcMarginPercent(Number(costIqd) || 0, Number(sellIqd) || 0), [costIqd, sellIqd]);

  const onChangeCostIqd = (val: string) => {
    setCostIqd(val);
    const n = Number(val) || 0;
    setCostUsd(String(iqdToUsd(n, exchangeRate)));
  };
  const onChangeCostUsd = (val: string) => {
    setCostUsd(val);
    const n = Number(val) || 0;
    setCostIqd(String(usdToIqd(n, exchangeRate)));
  };
  const onChangeSellIqd = (val: string) => {
    setSellIqd(val);
    const n = Number(val) || 0;
    setSellUsd(String(iqdToUsd(n, exchangeRate)));
  };
  const onChangeSellUsd = (val: string) => {
    setSellUsd(val);
    const n = Number(val) || 0;
    setSellIqd(String(usdToIqd(n, exchangeRate)));
  };

  const handleSave = (addToCart = false) => {
    setError('');
    const parsed = productInputSchema.safeParse({
      sku,
      nameKu,
      nameAr,
      nameEn,
      categoryId,
      brand,
      barcode,
      cartonBarcode,
      cartonMultiplier: Number(cartonMult) || 12,
      unit,
      costPriceIqd: Number(costIqd) || 0,
      costPriceUsd: Number(costUsd) || 0,
      sellingPriceIqd: Number(sellIqd) || 0,
      sellingPriceUsd: Number(sellUsd) || 0,
      priceLinkedToUsd: linkedUsd,
      taxRate: editingProduct?.taxRate ?? 0,
      stock: Number(stock) || 0,
      minStock: Number(minStock) || 0,
      expiryDate,
      supplierId,
      pluCode,
      isScaleItem,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Invalid product data');
      return;
    }

    const d = parsed.data;
    const barcodes = [];
    if (d.barcode) barcodes.push({ code: d.barcode, multiplier: 1, label: 'unit' });
    if (d.cartonBarcode) barcodes.push({ code: d.cartonBarcode, multiplier: Math.max(2, d.cartonMultiplier || 12), label: 'carton' });

    const warehouseStock = { ...(editingProduct?.warehouseStock || {}) };
    warehouseStock[defaultWarehouseId] = d.stock;

    const product: Product = {
      id: editingProduct?.id || `prd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      sku: d.sku,
      name: {
        ku: d.nameKu,
        ar: d.nameAr || d.nameKu,
        en: d.nameEn || d.nameKu,
      },
      categoryId: d.categoryId,
      brand: d.brand || undefined,
      barcodes,
      pluCode: d.isScaleItem && d.pluCode ? d.pluCode : undefined,
      isScaleItem: d.isScaleItem,
      unit: d.unit,
      costPriceIqd: Math.round(d.costPriceIqd),
      costPriceUsd: Number(d.costPriceUsd.toFixed(2)),
      sellingPriceIqd: Math.round(d.sellingPriceIqd),
      sellingPriceUsd: Number(d.sellingPriceUsd.toFixed(2)),
      priceLinkedToUsd: d.priceLinkedToUsd,
      taxRate: d.taxRate,
      stock: d.stock,
      warehouseStock,
      minStock: d.minStock,
      expiryDate: d.expiryDate || undefined,
      supplierId: d.supplierId || undefined,
      favorite: editingProduct?.favorite,
      colorTag: editingProduct?.colorTag || COLORS[Math.floor(Math.random() * COLORS.length)],
      isDemo: false,
      updatedAt: Date.now(),
    };
    onSave(product, addToCart);
  };

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <div className="cx-glass-strong cx-modal cx-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="cx-modal-head">
          <div className="cx-row">
            <PackagePlus size={19} className="cx-text-emerald" />
            <h3 className="cx-modal-title">{editingProduct ? t.edit : t.quickAdd}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="cx-form-grid">
          <div>
            <label className="cx-label">{t.barcode}</label>
            <input className="cx-input cx-mono" autoFocus={!initialBarcode && !editingProduct} value={barcode} onChange={(e) => setBarcode(e.target.value)} placeholder="629..." />
          </div>
          <div>
            <label className="cx-label">{t.sku}</label>
            <input className="cx-input cx-mono" value={sku} onChange={(e) => setSku(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.productName} (KU)</label>
            <input className="cx-input" autoFocus={Boolean(initialBarcode)} value={nameKu} onChange={(e) => setNameKu(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.productName} (AR)</label>
            <input className="cx-input" value={nameAr} onChange={(e) => setNameAr(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.productName} (EN)</label>
            <input className="cx-input" value={nameEn} onChange={(e) => setNameEn(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.category}</label>
            <select className="cx-select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{pickText(c.name, lang)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="cx-label">{t.unit}</label>
            <select className="cx-select" value={unit} onChange={(e) => setUnit(e.target.value as UnitType)}>
              {UNITS.map((u) => (
                <option key={u} value={u}>{t.units[u]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="cx-label">Brand</label>
            <input className="cx-input" value={brand} onChange={(e) => setBrand(e.target.value)} />
          </div>

          <div>
            <label className="cx-label">{t.costPrice} (IQD)</label>
            <input type="number" min="0" className="cx-input cx-mono" value={costIqd} onChange={(e) => onChangeCostIqd(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.costPrice} (USD)</label>
            <input type="number" min="0" step="0.01" className="cx-input cx-mono" value={costUsd} onChange={(e) => onChangeCostUsd(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.sellingPrice} (IQD)</label>
            <input type="number" min="0" className="cx-input cx-mono" value={sellIqd} onChange={(e) => onChangeSellIqd(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.sellingPrice} (USD)</label>
            <input type="number" min="0" step="0.01" className="cx-input cx-mono" value={sellUsd} onChange={(e) => onChangeSellUsd(e.target.value)} />
          </div>

          <div>
            <label className="cx-label">{t.stock}</label>
            <input type="number" min="0" step="0.001" className="cx-input cx-mono" value={stock} onChange={(e) => setStock(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.minStock}</label>
            <input type="number" min="0" className="cx-input cx-mono" value={minStock} onChange={(e) => setMinStock(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.expiryDate}</label>
            <input type="date" className="cx-input cx-mono" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">{t.supplier}</label>
            <select className="cx-select" value={supplierId} onChange={(e) => setSupplierId(e.target.value)}>
              <option value="">—</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>{s.companyName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="cx-label">{t.cartonBarcode}</label>
            <input className="cx-input cx-mono" value={cartonBarcode} onChange={(e) => setCartonBarcode(e.target.value)} />
          </div>
          <div>
            <label className="cx-label">Carton ×</label>
            <input type="number" min="2" className="cx-input cx-mono" value={cartonMult} onChange={(e) => setCartonMult(e.target.value)} />
          </div>
        </div>

        <div className="cx-between">
          <div className="cx-row">
            <label className="cx-row cx-meta" style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={linkedUsd} onChange={(e) => setLinkedUsd(e.target.checked)} />
              <span>{t.linkToUsd}</span>
            </label>
            <label className="cx-row cx-meta" style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={isScaleItem} onChange={(e) => setIsScaleItem(e.target.checked)} />
              <span>Scale PLU</span>
            </label>
            {isScaleItem && (
              <input className="cx-input cx-mono" style={{ width: 110, minHeight: 32 }} placeholder="PLU e.g. 00105" value={pluCode} onChange={(e) => setPluCode(e.target.value)} />
            )}
          </div>
          <div className="cx-mono" style={{ fontWeight: 700, color: margin >= 15 ? 'var(--cx-emerald)' : margin >= 0 ? 'var(--cx-amber)' : 'var(--cx-danger)' }}>
            {t.margin}: {margin}% · {formatIqd(Number(sellIqd) || 0)} ({formatUsd(Number(sellUsd) || 0)})
          </div>
        </div>

        {error && <div className="cx-meta cx-text-danger" style={{ whiteSpace: 'normal' }}>{error}</div>}

        <div className="cx-between">
          <button type="button" className="cx-btn" onClick={onClose}>{t.cancel}</button>
          <div className="cx-row">
            {initialBarcode && !editingProduct && (
              <button type="button" className="cx-btn cx-btn-emerald" onClick={() => handleSave(true)}>
                {t.save} & +Cart
              </button>
            )}
            <button type="button" className="cx-btn cx-btn-primary" onClick={() => handleSave(false)}>
              {t.save}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
