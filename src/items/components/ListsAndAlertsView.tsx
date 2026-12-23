import React, { useMemo, useState } from 'react';
import {
  Printer,
  Tag,
  FileSpreadsheet,
  AlertTriangle,
  PackageMinus,
  CalendarX2,
  Edit3,
  Trash2,
} from 'lucide-react';
import type { Dict } from '../i18n';
import type { CompanyLocation, ItemRecord, Lang } from '../types';
import { formatLocationLabel } from '../search';
import { daysUntilExpiry, formatNumber } from '../feedback';
import { exportItemsToExcel } from '../excel';

interface ListsViewProps {
  t: Dict;
  lang: Lang;
  items: ItemRecord[];
  companyLocations: CompanyLocation[];
  selectedIds: Set<string>;
  canDelete: boolean;
  canEdit?: boolean;
  onDeleteCompanyLoc: (cl: CompanyLocation) => void;
  onOpenCompanyLoc?: (cl: CompanyLocation) => void;
  onOpenItem: (item: ItemRecord) => void;
  onOpenPrint: (subset: ItemRecord[], title?: string) => void;
  onOpenLabels: (subset: ItemRecord[]) => void;
}

export const ListsView: React.FC<ListsViewProps> = ({
  t,
  lang,
  items,
  companyLocations,
  selectedIds,
  canDelete,
  canEdit,
  onDeleteCompanyLoc,
  onOpenCompanyLoc,
  onOpenItem,
  onOpenPrint,
  onOpenLabels,
}) => {
  const [groupMode, setGroupMode] = useState<'company' | 'skip' | 'shelf' | 'selected'>('company');
  const [activeGroupKey, setActiveGroupKey] = useState<string>('all');

  const groups = useMemo(() => {
    const map = new Map<string, { key: string; label: string; items: ItemRecord[] }>();

    if (groupMode === 'selected') {
      const sel = items.filter((i) => selectedIds.has(i.id));
      return [{ key: 'selected', label: t.groupBySelected, items: sel }];
    }

    if (groupMode === 'company') {
      items.forEach((it) => {
        const k = (it.company || '—').trim();
        const existing = map.get(k);
        if (existing) existing.items.push(it);
        else map.set(k, { key: k, label: k, items: [it] });
      });
    } else {
      const target = groupMode;
      items.forEach((it) => {
        (it.locations || []).forEach((loc) => {
          if (loc.type !== target) return;
          const k = `${loc.warehouseId}__${loc.number}`;
          const label = `${formatLocationLabel(loc.type, loc.number, lang)} · ${loc.warehouseName}`;
          const existing = map.get(k);
          if (existing) {
            if (!existing.items.some((x) => x.id === it.id)) existing.items.push(it);
          } else {
            map.set(k, { key: k, label, items: [it] });
          }
        });
      });
    }

    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true }));
  }, [groupMode, items, selectedIds, lang, t.groupBySelected]);

  const filteredItems = useMemo(() => {
    if (groupMode === 'selected') return items.filter((i) => selectedIds.has(i.id));
    if (activeGroupKey === 'all') return items;
    return groups.find((g) => g.key === activeGroupKey)?.items || [];
  }, [groupMode, activeGroupKey, groups, items, selectedIds]);

  const activeTitle = useMemo(() => {
    if (groupMode === 'selected') return t.groupBySelected;
    if (activeGroupKey === 'all') return t.printReportTitle;
    return groups.find((g) => g.key === activeGroupKey)?.label || t.printReportTitle;
  }, [groupMode, activeGroupKey, groups, t.groupBySelected, t.printReportTitle]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="if-segmented cols-4">
          {(['company', 'skip', 'shelf', 'selected'] as const).map((gm) => (
            <button
              key={gm}
              type="button"
              className={`if-seg-btn ${groupMode === gm ? 'active' : ''}`}
              onClick={() => {
                setGroupMode(gm);
                setActiveGroupKey('all');
              }}
            >
              {gm === 'company' ? t.groupByCompany : gm === 'skip' ? t.groupBySkip : gm === 'shelf' ? t.groupByShelf : `${t.groupBySelected} (${selectedIds.size})`}
            </button>
          ))}
        </div>

        {groupMode !== 'selected' && groups.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <button
              type="button"
              className={`if-switch-btn ${activeGroupKey === 'all' ? 'on' : ''}`}
              onClick={() => setActiveGroupKey('all')}
            >
              {t.allTypes} ({items.length})
            </button>
            {groups.map((g) => (
              <button
                key={g.key}
                type="button"
                className={`if-switch-btn ${activeGroupKey === g.key ? 'on' : ''}`}
                onClick={() => setActiveGroupKey(g.key)}
              >
                {g.label} ({g.items.length})
              </button>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className="if-btn if-btn-primary"
            onClick={() => onOpenPrint(filteredItems, activeTitle)}
            disabled={filteredItems.length === 0}
          >
            <Printer size={17} />
            {t.printPreview}
          </button>
          <button
            type="button"
            className="if-btn if-btn-glass"
            onClick={() => onOpenLabels(filteredItems)}
            disabled={filteredItems.length === 0 && companyLocations.length === 0}
          >
            <Tag size={17} />
            {t.printLabels}
          </button>
          <button
            type="button"
            className="if-btn if-btn-glass"
            onClick={() => exportItemsToExcel(filteredItems, companyLocations, lang)}
            disabled={filteredItems.length === 0 && companyLocations.length === 0}
          >
            <FileSpreadsheet size={17} />
            {t.exportExcel}
          </button>
        </div>
      </div>

      {/* Desktop wide table */}
      <div className="if-desktop-only">
        <div className="if-table-wrap glass">
          <table className="if-table">
            <thead>
              <tr>
                <th style={{ width: 42 }}>{t.rowNo}</th>
                <th>{t.itemName}</th>
                <th>{t.company}</th>
                <th>{t.locations}</th>
                <th>{t.barcode}</th>
                <th>{t.sellPrice}</th>
                <th>{t.quantity}</th>
                <th>{t.expiryDate}</th>
                <th style={{ width: 64 }} />
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((it, idx) => (
                <tr key={it.id}>
                  <td className="tabular">{idx + 1}</td>
                  <td>
                    <div style={{ fontWeight: 800 }}>{it.name}</div>
                    {it.scientificName && <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{it.scientificName}</div>}
                  </td>
                  <td>{it.company || '—'}</td>
                  <td>
                    <div className="if-loc-grid">
                      {(it.locations || []).map((l) => (
                        <div key={l.id} className={`if-loc-card ${l.type}`} style={{ padding: '4px 10px' }}>
                          <span className="if-loc-num" style={{ fontSize: '1.05rem' }}>{l.number}</span>
                          <span className="if-loc-type">{l.type === 'skip' ? t.skip : t.shelf}</span>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="tabular">{it.barcode || '—'}</td>
                  <td className="tabular">{formatNumber(it.sellPrice, it.currency || 'IQD')}</td>
                  <td className="tabular">{it.quantity ?? '—'}</td>
                  <td className="tabular">{it.expiryDate || '—'}</td>
                  <td>
                    <button type="button" className="if-btn if-btn-glass if-btn-icon" onClick={() => onOpenItem(it)}>
                      <Edit3 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>{t.noResults}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile compact cards */}
      <div className="if-mobile-only" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filteredItems.map((it) => (
          <div key={it.id} className="if-item-card glass" onClick={() => onOpenItem(it)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800 }}>{it.name}</div>
                <div className="if-meta-line">
                  {it.company && <span>{it.company}</span>}
                  {it.quantity !== null && it.quantity !== undefined && (
                    <>
                      <span>·</span>
                      <span className="tabular">{t.quantity}: {it.quantity}</span>
                    </>
                  )}
                </div>
              </div>
              <div className="if-loc-grid">
                {(it.locations || []).slice(0, 2).map((l) => (
                  <div key={l.id} className={`if-loc-card ${l.type}`} style={{ padding: '5px 10px' }}>
                    <span className="if-loc-num" style={{ fontSize: '1.1rem' }}>{l.number}</span>
                    <span className="if-loc-type">{l.type === 'skip' ? t.skip : t.shelf}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Company-only saved locations */}
      {groupMode === 'company' && companyLocations.length > 0 && (
        <div className="if-panel glass">
          <div className="if-section-head" style={{ marginBottom: 10 }}>
            <h2 className="if-section-title">{t.companyLocations}</h2>
            <span className="if-meta-line tabular">{companyLocations.length}</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {companyLocations.map((cl) => (
              <div
                key={cl.id}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 12px',
                  borderRadius: 12,
                  background: 'var(--glass-bg-subtle)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                <span style={{ fontWeight: 800, fontSize: '0.88rem' }}>{cl.company}</span>
                <span style={{ color: 'var(--accent-ink)', fontWeight: 800 }}>
                  {formatLocationLabel(cl.locationType, cl.number, lang)}
                </span>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{cl.warehouseName}</span>
                {canEdit && onOpenCompanyLoc && (
                  <button
                    type="button"
                    onClick={() => onOpenCompanyLoc(cl)}
                    style={{ color: 'var(--accent-ink)', display: 'flex', padding: 2 }}
                    aria-label={t.edit}
                  >
                    <Edit3 size={14} />
                  </button>
                )}
                {canDelete && (
                  <button
                    type="button"
                    onClick={() => onDeleteCompanyLoc(cl)}
                    style={{ color: 'var(--danger)', display: 'flex', padding: 2 }}
                    aria-label={t.delete}
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface AlertsViewProps {
  t: Dict;
  lang: Lang;
  items: ItemRecord[];
  expiryWarnDays: number;
  lowStockThreshold: number;
  onOpenItem: (item: ItemRecord) => void;
}

export const AlertsView: React.FC<AlertsViewProps> = ({
  t,
  lang,
  items,
  expiryWarnDays,
  lowStockThreshold,
  onOpenItem,
}) => {
  const { expired, soon, low } = useMemo(() => {
    const expiredArr: Array<{ item: ItemRecord; days: number }> = [];
    const soonArr: Array<{ item: ItemRecord; days: number }> = [];
    const lowArr: ItemRecord[] = [];

    items.forEach((it) => {
      const d = daysUntilExpiry(it.expiryDate);
      if (d !== null) {
        if (d < 0) expiredArr.push({ item: it, days: d });
        else if (d <= expiryWarnDays) soonArr.push({ item: it, days: d });
      }
      if (it.quantity !== null && it.quantity !== undefined && it.quantity <= lowStockThreshold) {
        lowArr.push(it);
      }
    });

    expiredArr.sort((a, b) => a.days - b.days);
    soonArr.sort((a, b) => a.days - b.days);
    lowArr.sort((a, b) => (a.quantity || 0) - (b.quantity || 0));
    return { expired: expiredArr, soon: soonArr, low: lowArr };
  }, [items, expiryWarnDays, lowStockThreshold]);

  const total = expired.length + soon.length + low.length;

  if (total === 0) {
    return (
      <div className="if-panel glass" style={{ textAlign: 'center', padding: '48px 20px' }}>
        <AlertTriangle size={34} color="var(--ok)" style={{ margin: '0 auto 10px' }} />
        <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{t.noAlerts}</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="if-kpi-strip">
        <div className="if-kpi">
          <div className="if-kpi-val" style={{ color: 'var(--danger)' }}>{expired.length}</div>
          <div className="if-kpi-lbl">{t.expired}</div>
        </div>
        <div className="if-kpi">
          <div className="if-kpi-val" style={{ color: 'var(--warn)' }}>{soon.length}</div>
          <div className="if-kpi-lbl">{t.expiringSoon}</div>
        </div>
        <div className="if-kpi">
          <div className="if-kpi-val" style={{ color: 'var(--accent-ink)' }}>{low.length}</div>
          <div className="if-kpi-lbl">{t.lowStock}</div>
        </div>
      </div>

      {expired.length > 0 && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: 'var(--danger)' }}>
            <CalendarX2 size={18} />
            {t.expired} ({expired.length})
          </div>
          {expired.map(({ item, days }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenItem(item)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 12,
                background: 'var(--danger-soft)',
                textAlign: 'start',
                width: '100%',
              }}
            >
              <div>
                <div style={{ fontWeight: 800 }}>{item.name}</div>
                <div className="if-meta-line">
                  <span className="tabular">{item.expiryDate}</span>
                  <span>·</span>
                  <span className="if-state-expired tabular">{Math.abs(days)} {t.daysAgo}</span>
                </div>
              </div>
              {item.locations?.[0] && (
                <span className="tabular" style={{ fontWeight: 800, color: 'var(--accent-ink)' }}>
                  {formatLocationLabel(item.locations[0].type, item.locations[0].number, lang)}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {soon.length > 0 && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: 'var(--warn)' }}>
            <AlertTriangle size={18} />
            {t.expiringSoon} ({soon.length})
          </div>
          {soon.map(({ item, days }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenItem(item)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 12,
                background: 'var(--warn-soft)',
                textAlign: 'start',
                width: '100%',
              }}
            >
              <div>
                <div style={{ fontWeight: 800 }}>{item.name}</div>
                <div className="if-meta-line">
                  <span className="tabular">{item.expiryDate}</span>
                  <span>·</span>
                  <span className="if-state-soon tabular">{days} {t.daysLeft}</span>
                </div>
              </div>
              {item.locations?.[0] && (
                <span className="tabular" style={{ fontWeight: 800, color: 'var(--accent-ink)' }}>
                  {formatLocationLabel(item.locations[0].type, item.locations[0].number, lang)}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {low.length > 0 && (
        <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: 'var(--accent-ink)' }}>
            <PackageMinus size={18} />
            {t.lowStock} ({low.length})
          </div>
          {low.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenItem(item)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 12,
                background: 'var(--accent-soft)',
                textAlign: 'start',
                width: '100%',
              }}
            >
              <div>
                <div style={{ fontWeight: 800 }}>{item.name}</div>
                <div className="if-meta-line">
                  {item.company && <span>{item.company}</span>}
                  {item.company && <span>·</span>}
                  <span className="tabular" style={{ fontWeight: 700 }}>{t.quantity}: {item.quantity}</span>
                </div>
              </div>
              {item.locations?.[0] && (
                <span className="tabular" style={{ fontWeight: 800, color: 'var(--accent-ink)' }}>
                  {formatLocationLabel(item.locations[0].type, item.locations[0].number, lang)}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
