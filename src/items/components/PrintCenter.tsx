import React, { useEffect, useMemo, useRef, useState } from 'react';
import JsBarcode from 'jsbarcode';
import QRCode from 'qrcode';
import { X, Printer, FileSpreadsheet, Tag } from 'lucide-react';
import type { Dict } from '../i18n';
import type { AppSettings, CompanyLocation, ItemRecord, Lang } from '../types';
import { formatLocationLabel } from '../search';
import { formatDateTime, formatNumber } from '../feedback';
import { exportItemsToExcel } from '../excel';

interface PrintBarcodeSvgProps {
  value: string;
  height?: number;
}

const BarcodeSvg: React.FC<PrintBarcodeSvgProps> = ({ value, height = 38 }) => {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (!ref.current || !value) return;
    try {
      JsBarcode(ref.current, value, {
        format: 'CODE128',
        width: 1.5,
        height,
        displayValue: true,
        fontSize: 11,
        margin: 2,
        background: '#ffffff',
        lineColor: '#111827',
      });
    } catch {
      // ignore invalid chars
    }
  }, [value, height]);

  return <svg ref={ref} />;
};

const QrImg: React.FC<{ value: string; size?: number }> = ({ value, size = 58 }) => {
  const [url, setUrl] = useState('');
  useEffect(() => {
    let active = true;
    QRCode.toDataURL(value, { width: size * 2, margin: 1 })
      .then((u) => active && setUrl(u))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [value, size]);

  if (!url) return null;
  return <img src={url} alt={value} width={size} height={size} style={{ display: 'block' }} />;
};

export interface PrintModalProps {
  open: boolean;
  mode: 'a4' | 'labels';
  items: ItemRecord[];
  companyLocations: CompanyLocation[];
  settings: AppSettings;
  t: Dict;
  lang: Lang;
  defaultTitle?: string;
  onUpdatePrintCols: (next: AppSettings['printColumns']) => void;
  onClose: () => void;
}

export const PrintCenterModal: React.FC<PrintModalProps> = ({
  open,
  mode: initialMode,
  items,
  companyLocations,
  settings,
  t,
  lang,
  defaultTitle,
  onUpdatePrintCols,
  onClose,
}) => {
  const [tab, setTab] = useState<'a4' | 'labels'>(initialMode);
  const [title, setTitle] = useState(defaultTitle || t.printReportTitle);
  const [labelSize, setLabelSize] = useState<'small' | 'medium' | 'a4'>('a4');
  const [labelTarget, setLabelTarget] = useState<'items' | 'skips' | 'shelves'>('items');
  const [copies, setCopies] = useState(1);
  const [includeQr, setIncludeQr] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(initialMode);
      setTitle(defaultTitle || t.printReportTitle);
    }
  }, [open, initialMode, defaultTitle, t.printReportTitle]);

  const cols = settings.printColumns;
  const toggleCol = (k: keyof AppSettings['printColumns']) => {
    onUpdatePrintCols({ ...cols, [k]: !cols[k] });
  };

  const labelEntries = useMemo(() => {
    const out: Array<{ key: string; title: string; subtitle: string; code: string }> = [];
    if (labelTarget === 'items') {
      items.forEach((it) => {
        const loc = it.locations?.[0] ? formatLocationLabel(it.locations[0].type, it.locations[0].number, lang) : '';
        const code = it.barcode || it.id.slice(-8).toUpperCase();
        for (let c = 0; c < copies; c++) {
          out.push({
            key: `${it.id}_${c}`,
            title: it.name,
            subtitle: [it.company, loc].filter(Boolean).join(' · '),
            code,
          });
        }
      });
    } else {
      const targetType = labelTarget === 'skips' ? 'skip' : 'shelf';
      const seen = new Map<string, { title: string; subtitle: string; code: string }>();
      items.forEach((it) => {
        (it.locations || []).forEach((l) => {
          if (l.type !== targetType) return;
          const k = `${l.warehouseId}_${l.type}_${l.number}`;
          if (!seen.has(k)) {
            seen.set(k, {
              title: formatLocationLabel(l.type, l.number, lang),
              subtitle: l.warehouseName,
              code: `${targetType === 'skip' ? 'SK' : 'SH'}-${l.number}`,
            });
          }
        });
      });
      companyLocations.forEach((cl) => {
        if (cl.locationType !== targetType) return;
        const k = `${cl.warehouseId}_${cl.locationType}_${cl.number}`;
        const existing = seen.get(k);
        seen.set(k, {
          title: formatLocationLabel(cl.locationType, cl.number, lang),
          subtitle: existing ? `${existing.subtitle} · ${cl.company}` : `${cl.warehouseName} · ${cl.company}`,
          code: `${targetType === 'skip' ? 'SK' : 'SH'}-${cl.number}`,
        });
      });
      Array.from(seen.entries()).forEach(([k, v]) => {
        for (let c = 0; c < copies; c++) {
          out.push({ key: `${k}_${c}`, ...v });
        }
      });
    }
    return out;
  }, [labelTarget, items, companyLocations, copies, lang]);

  if (!open) return null;

  const nowStr = formatDateTime(Date.now(), lang);

  const printableContent = (
    <div className="if-a4-sheet">
      {tab === 'a4' ? (
        <>
          <div className="if-a4-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <svg width="42" height="42" viewBox="0 0 128 128" fill="none" aria-hidden="true">
                <rect x="6" y="6" width="116" height="116" rx="26" fill="#5b21b6" />
                <path d="M30 34H98V42H30V34ZM30 58H98V66H30V58ZM30 82H68V90H30V82ZM30 34H38V90H30V34ZM90 34H98V68H90V34Z" fill="#fff" />
                <circle cx="84" cy="84" r="14" stroke="#fff" strokeWidth="7" />
                <path d="M94.5 94.5L104 104" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
              </svg>
              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1e1b4b' }}>{settings.businessName || t.appName}</div>
                <div style={{ fontSize: '0.88rem', color: '#5b21b6', fontWeight: 700 }}>{title}</div>
              </div>
            </div>
            <div style={{ textAlign: 'end', fontSize: '0.78rem', color: '#4b5563' }}>
              <div className="tabular">{t.date}: {nowStr}</div>
              <div className="tabular">{t.totalItems}: {items.length}</div>
            </div>
          </div>

          <table className="if-a4-table">
            <thead>
              <tr>
                <th style={{ width: 34 }}>{t.rowNo}</th>
                <th>{t.itemName}</th>
                {cols.scientificName && <th>{t.scientificName}</th>}
                <th>{t.company}</th>
                <th>{t.locations}</th>
                {cols.barcode && <th>{t.barcode}</th>}
                {cols.buyPrice && <th>{t.buyPrice}</th>}
                {cols.sellPrice && <th>{t.sellPrice}</th>}
                {cols.quantity && <th>{t.quantity}</th>}
                {cols.expiryDate && <th>{t.expiryDate}</th>}
                {cols.batch && <th>{t.batch}</th>}
                {cols.note && <th>{t.note}</th>}
              </tr>
            </thead>
            <tbody>
              {items.map((it, idx) => (
                <tr key={it.id}>
                  <td className="tabular">{idx + 1}</td>
                  <td style={{ fontWeight: 700 }}>{it.name}</td>
                  {cols.scientificName && <td>{it.scientificName || '—'}</td>}
                  <td>{it.company || '—'}</td>
                  <td style={{ fontWeight: 700, color: '#4c1d95' }}>
                    {(it.locations || [])
                      .map((l) => `${formatLocationLabel(l.type, l.number, lang)} (${l.warehouseName})`)
                      .join(' / ')}
                  </td>
                  {cols.barcode && <td className="tabular">{it.barcode || '—'}</td>}
                  {cols.buyPrice && <td className="tabular">{formatNumber(it.buyPrice, it.currency || 'IQD')}</td>}
                  {cols.sellPrice && <td className="tabular">{formatNumber(it.sellPrice, it.currency || 'IQD')}</td>}
                  {cols.quantity && <td className="tabular">{it.quantity ?? '—'}</td>}
                  {cols.expiryDate && <td className="tabular">{it.expiryDate || '—'}</td>}
                  {cols.batch && <td className="tabular">{it.batch || '—'}</td>}
                  {cols.note && <td>{it.note || '—'}</td>}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="if-a4-footer">
            <span>{settings.businessName} · {t.appName}</span>
            <span className="tabular">{t.page} 1</span>
          </div>
        </>
      ) : (
        <div className={`if-label-grid ${labelSize}`}>
          {labelEntries.map((lb) => (
            <div key={lb.key} className="if-sticker">
              <div style={{ fontWeight: 800, fontSize: labelSize === 'small' ? '0.8rem' : '0.94rem', lineHeight: 1.2 }}>
                {lb.title}
              </div>
              {lb.subtitle && (
                <div style={{ fontSize: '0.68rem', color: '#4b5563', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {lb.subtitle}
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, width: '100%' }}>
                <BarcodeSvg value={lb.code} height={labelSize === 'small' ? 28 : 38} />
                {includeQr && <QrImg value={lb.code} size={labelSize === 'small' ? 38 : 50} />}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="if-modal-backdrop no-print" onClick={onClose}>
        <div className="if-modal wide" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 1060 }}>
          <div className="if-modal-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="if-segmented cols-2" style={{ minWidth: 260 }}>
                <button type="button" className={`if-seg-btn ${tab === 'a4' ? 'active' : ''}`} onClick={() => setTab('a4')}>
                  <Printer size={15} />
                  {t.printPreview}
                </button>
                <button type="button" className={`if-seg-btn ${tab === 'labels' ? 'active' : ''}`} onClick={() => setTab('labels')}>
                  <Tag size={15} />
                  {t.printLabels}
                </button>
              </div>
            </div>
            <button type="button" className="if-btn if-btn-ghost if-btn-icon" onClick={onClose} aria-label={t.close}>
              <X size={20} />
            </button>
          </div>

          <div className="if-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {tab === 'a4' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <label className="if-field">
                  <span className="if-label">{t.printTitleLabel}</span>
                  <input type="text" className="if-input" value={title} onChange={(e) => setTitle(e.target.value)} />
                </label>
                <div>
                  <div className="if-label" style={{ marginBottom: 6 }}>{t.columnsToPrint}</div>
                  <div className="if-switch-row">
                    {(
                      [
                        ['scientificName', t.scientificName],
                        ['barcode', t.barcode],
                        ['buyPrice', t.buyPrice],
                        ['sellPrice', t.sellPrice],
                        ['quantity', t.quantity],
                        ['expiryDate', t.expiryDate],
                        ['batch', t.batch],
                        ['note', t.note],
                      ] as Array<[keyof AppSettings['printColumns'], string]>
                    ).map(([k, lbl]) => (
                      <button
                        key={k}
                        type="button"
                        className={`if-switch-btn ${cols[k] ? 'on' : ''}`}
                        onClick={() => toggleCol(k)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="if-grid-3" style={{ alignItems: 'end' }}>
                <label className="if-field">
                  <span className="if-label">{t.labelTarget}</span>
                  <select className="if-select" value={labelTarget} onChange={(e) => setLabelTarget(e.target.value as 'items' | 'skips' | 'shelves')}>
                    <option value="items">{t.labelItems}</option>
                    <option value="skips">{t.labelSkips}</option>
                    <option value="shelves">{t.labelShelves}</option>
                  </select>
                </label>
                <label className="if-field">
                  <span className="if-label">{t.labelSize}</span>
                  <select className="if-select" value={labelSize} onChange={(e) => setLabelSize(e.target.value as 'small' | 'medium' | 'a4')}>
                    <option value="a4">{t.labelA4Grid}</option>
                    <option value="medium">{t.labelMedium}</option>
                    <option value="small">{t.labelSmall}</option>
                  </select>
                </label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <label className="if-field" style={{ width: 90 }}>
                    <span className="if-label">{t.copies}</span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      className="if-input tabular"
                      value={copies}
                      onChange={(e) => setCopies(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                    />
                  </label>
                  <button
                    type="button"
                    className={`if-switch-btn ${includeQr ? 'on' : ''}`}
                    onClick={() => setIncludeQr((v) => !v)}
                    style={{ marginTop: 22 }}
                  >
                    {t.includeQr}
                  </button>
                </div>
              </div>
            )}

            <div style={{ overflowX: 'auto', background: 'rgba(0,0,0,0.06)', padding: 12, borderRadius: 14 }}>
              {printableContent}
            </div>
          </div>

          <div className="if-modal-foot">
            <button
              type="button"
              className="if-btn if-btn-glass"
              onClick={() => exportItemsToExcel(items, companyLocations, lang)}
            >
              <FileSpreadsheet size={16} />
              {t.exportExcel}
            </button>
            <button type="button" className="if-btn if-btn-primary" onClick={() => window.print()}>
              <Printer size={16} />
              {t.print} / PDF
            </button>
          </div>
        </div>
      </div>

      {/* Dedicated clean print-only mount */}
      <div className="if-print-only">
        {printableContent}
      </div>
    </>
  );
};
