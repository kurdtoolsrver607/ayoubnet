import React, { useEffect, useRef, useState } from 'react';
import JsBarcode from 'jsbarcode';
import { Barcode, Printer, X } from 'lucide-react';
import { formatIqd } from '../core/currency';
import { pickText, type Dict } from '../i18n';
import type { CashierLang, Product } from '../types';

type LabelSize = '40x25' | '50x30' | 'A4';

const SingleBarcodeSvg: React.FC<{ value: string; compact: boolean }> = ({ value, compact }) => {
  const ref = useRef<SVGSVGElement | null>(null);
  useEffect(() => {
    if (!ref.current || !value) return;
    try {
      JsBarcode(ref.current, value, {
        format: 'CODE128',
        width: compact ? 1.3 : 1.7,
        height: compact ? 28 : 42,
        displayValue: true,
        fontSize: compact ? 10 : 12,
        margin: 2,
      });
    } catch {
      // ignore unsupported characters
    }
  }, [value, compact]);
  return <svg ref={ref} style={{ maxWidth: '100%' }} />;
};

interface BarcodeLabelModalProps {
  t: Dict;
  lang: CashierLang;
  products: Product[];
  initialProduct?: Product;
  onClose: () => void;
}

export const BarcodeLabelModal: React.FC<BarcodeLabelModalProps> = ({
  t,
  lang,
  products,
  initialProduct,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState(initialProduct?.id || products[0]?.id || '');
  const [copies, setCopies] = useState(8);
  const [size, setSize] = useState<LabelSize>('40x25');
  const [showPrice, setShowPrice] = useState(true);

  const product = products.find((p) => p.id === selectedId);
  const code = product?.barcodes?.[0]?.code || product?.sku || '';

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <div className="cx-glass-strong cx-modal cx-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="cx-modal-head cx-no-print">
          <div className="cx-row">
            <Barcode size={19} className="cx-text-accent" />
            <h3 className="cx-modal-title">{t.barcodeLabels}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="cx-form-grid cx-no-print">
          <div>
            <label className="cx-label">{t.productName}</label>
            <select className="cx-select" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
              {products.slice(0, 300).map((p) => (
                <option key={p.id} value={p.id}>
                  {pickText(p.name, lang)} ({p.sku})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="cx-label">{t.labelSize}</label>
            <select className="cx-select" value={size} onChange={(e) => setSize(e.target.value as LabelSize)}>
              <option value="40x25">40 × 25 mm</option>
              <option value="50x30">50 × 30 mm</option>
              <option value="A4">A4 Sheet Grid</option>
            </select>
          </div>
          <div>
            <label className="cx-label">{t.qty}</label>
            <input type="number" min="1" max="120" className="cx-input cx-mono" value={copies} onChange={(e) => setCopies(Math.min(120, Math.max(1, Number(e.target.value) || 1)))} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
            <label className="cx-row cx-meta" style={{ cursor: 'pointer', minHeight: 40 }}>
              <input type="checkbox" checked={showPrice} onChange={(e) => setShowPrice(e.target.checked)} />
              <span>{t.sellingPrice}</span>
            </label>
            <button type="button" className="cx-btn cx-btn-primary" onClick={() => window.print()}>
              <Printer size={15} /> {t.printStickers}
            </button>
          </div>
        </div>

        {product && (
          <div className="cx-printable cx-label-grid" style={{ gridTemplateColumns: size === '50x30' ? 'repeat(auto-fill, minmax(190px, 1fr))' : size === 'A4' ? 'repeat(4, minmax(0, 1fr))' : 'repeat(auto-fill, minmax(150px, 1fr))' }}>
            {Array.from({ length: copies }).map((_, idx) => (
              <div key={idx} className="cx-label-sticker">
                <div style={{ fontWeight: 700, fontSize: size === '40x25' ? '10px' : '11.5px', lineHeight: 1.2 }}>
                  {pickText(product.name, lang)}
                </div>
                <SingleBarcodeSvg value={code} compact={size === '40x25'} />
                {showPrice && (
                  <div className="cx-mono" style={{ fontWeight: 800, fontSize: size === '40x25' ? '11px' : '13px' }}>
                    {formatIqd(product.sellingPriceIqd)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
