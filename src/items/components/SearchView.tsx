import React, { useMemo, useState } from 'react';
import {
  Search,
  Camera,
  X,
  Building2,
  Printer,
  CheckSquare,
  Square,
  Edit3,
  Tag,
  MapPin,
} from 'lucide-react';
import type { Dict } from '../i18n';
import type { CompanyLocation, ItemRecord, Lang, LocationType, Warehouse } from '../types';
import {
  formatLocationLabel,
  normalizeText,
  searchCompanyLocations,
  searchItems,
} from '../search';
import { daysUntilExpiry, formatNumber } from '../feedback';

interface SearchViewProps {
  t: Dict;
  lang: Lang;
  items: ItemRecord[];
  companyLocations: CompanyLocation[];
  warehouses: Warehouse[];
  expiryWarnDays: number;
  lowStockThreshold: number;
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onSelectMany: (ids: string[]) => void;
  onClearSelection: () => void;
  onOpenCamera: () => void;
  onOpenItem: (item: ItemRecord) => void;
  onOpenCompanyLoc?: (cl: CompanyLocation) => void;
  onOpenPrint: (subset: ItemRecord[]) => void;
  onOpenLabels: (subset: ItemRecord[]) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  t,
  lang,
  items,
  companyLocations,
  warehouses,
  expiryWarnDays,
  lowStockThreshold,
  selectedIds,
  onToggleSelect,
  onSelectMany,
  onClearSelection,
  onOpenCamera,
  onOpenItem,
  onOpenCompanyLoc,
  onOpenPrint,
  onOpenLabels,
}) => {
  const [query, setQuery] = useState('');
  const [warehouseId, setWarehouseId] = useState<string>('all');
  const [locationType, setLocationType] = useState<'all' | LocationType>('all');

  const results = useMemo(
    () => searchItems(items, query, { warehouseId, locationType }),
    [items, query, warehouseId, locationType]
  );

  const matchedCompanyLocs = useMemo(
    () => searchCompanyLocations(companyLocations, query, { warehouseId, locationType }),
    [companyLocations, query, warehouseId, locationType]
  );

  const companyNames = useMemo(() => {
    const s = new Set<string>();
    items.forEach((i) => i.company && s.add(i.company));
    companyLocations.forEach((c) => c.company && s.add(c.company));
    return s;
  }, [items, companyLocations]);

  // Detect if user searched for a company name -> render clean company summary strip
  const focusedCompany = useMemo(() => {
    const qN = normalizeText(query);
    if (!qN || qN.length < 2) return null;
    for (const c of companyNames) {
      const cN = normalizeText(c);
      if (cN === qN || cN.startsWith(qN)) {
        const cItems = results.filter((r) => normalizeText(r.item.company || '') === cN).map((r) => r.item);
        const cLocs = matchedCompanyLocs.filter((cl) => normalizeText(cl.company) === cN);
        if (cItems.length > 0 || cLocs.length > 0) {
          return { name: c, items: cItems, locs: cLocs };
        }
      }
    }
    return null;
  }, [query, companyNames, results, matchedCompanyLocs]);

  const totalLocCount = useMemo(
    () => items.reduce((sum, it) => sum + (it.locations?.length || 0), 0) + companyLocations.length,
    [items, companyLocations]
  );

  const visibleItems = results.map((r) => r.item);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Live KPI strip */}
      <div className="if-kpi-strip">
        <div className="if-kpi">
          <div className="if-kpi-val">{items.length}</div>
          <div className="if-kpi-lbl">{t.totalItems}</div>
        </div>
        <div className="if-kpi">
          <div className="if-kpi-val">{totalLocCount}</div>
          <div className="if-kpi-lbl">{t.totalLocations}</div>
        </div>
        <div className="if-kpi">
          <div className="if-kpi-val">{companyNames.size}</div>
          <div className="if-kpi-lbl">{t.totalCompanies}</div>
        </div>
      </div>

      {/* Live Search Box + Filters */}
      <div className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search
              size={19}
              style={{
                position: 'absolute',
                top: '50%',
                transform: 'translateY(-50%)',
                insetInlineStart: 14,
                color: 'var(--accent)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="search"
              className="if-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              style={{ paddingInlineStart: 44, paddingInlineEnd: query ? 42 : 14, minHeight: 52, fontSize: '1rem' }}
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                style={{
                  position: 'absolute',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  insetInlineEnd: 8,
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                }}
                aria-label={t.clear}
              >
                <X size={18} />
              </button>
            )}
          </div>
          <button
            type="button"
            className="if-btn if-btn-primary"
            onClick={onOpenCamera}
            style={{ minHeight: 52, padding: '0 16px' }}
            title={t.scanCamera}
          >
            <Camera size={20} />
            <span className="hide-mobile">{t.scanCamera}</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <select
              className="if-select"
              value={warehouseId}
              onChange={(e) => setWarehouseId(e.target.value)}
              style={{ width: 'auto', minHeight: 38, padding: '4px 12px', fontSize: '0.84rem' }}
            >
              <option value="all">{t.allWarehouses}</option>
              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>{w.name}</option>
              ))}
            </select>

            <div className="if-segmented cols-3" style={{ minWidth: 210 }}>
              {(['all', 'skip', 'shelf'] as const).map((lt) => (
                <button
                  key={lt}
                  type="button"
                  className={`if-seg-btn ${locationType === lt ? 'active' : ''}`}
                  style={{ minHeight: 32, padding: '4px 10px', fontSize: '0.78rem' }}
                  onClick={() => setLocationType(lt)}
                >
                  {lt === 'all' ? t.allTypes : lt === 'skip' ? t.skip : t.shelf}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            {visibleItems.length > 0 && (
              <button
                type="button"
                className="if-btn if-btn-glass if-btn-sm"
                onClick={() =>
                  selectedIds.size === visibleItems.length
                    ? onClearSelection()
                    : onSelectMany(visibleItems.map((i) => i.id))
                }
              >
                <CheckSquare size={14} />
                <span>{selectedIds.size > 0 ? `${selectedIds.size} ${t.selected}` : t.selectAll}</span>
              </button>
            )}
            <button
              type="button"
              className="if-btn if-btn-glass if-btn-sm"
              onClick={() => onOpenPrint(selectedIds.size > 0 ? items.filter((i) => selectedIds.has(i.id)) : visibleItems)}
              disabled={visibleItems.length === 0 && selectedIds.size === 0}
            >
              <Printer size={14} />
              <span>{t.print}</span>
            </button>
            <button
              type="button"
              className="if-btn if-btn-glass if-btn-sm"
              onClick={() => onOpenLabels(selectedIds.size > 0 ? items.filter((i) => selectedIds.has(i.id)) : visibleItems)}
              disabled={visibleItems.length === 0 && selectedIds.size === 0}
            >
              <Tag size={14} />
              <span>{t.printLabels}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Focused Company Overview when searching a company */}
      {focusedCompany && (
        <div className="if-panel glass-strong" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="if-brand-logo" style={{ width: 38, height: 38 }}>
                <Building2 size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>{focusedCompany.name}</div>
                <div className="if-meta-line">
                  <span>{t.companyOverview}</span>
                  <span>·</span>
                  <span className="tabular">{focusedCompany.items.length} {t.totalItems}</span>
                  <span>·</span>
                  <span className="tabular">{focusedCompany.locs.length} {t.companyLocations}</span>
                </div>
              </div>
            </div>
          </div>

          {focusedCompany.locs.length > 0 && (
            <div className="if-loc-grid">
              {focusedCompany.locs.map((cl) => (
                <div key={cl.id} className={`if-loc-card ${cl.locationType}`}>
                  <span className="if-loc-num">{cl.number}</span>
                  <div className="if-loc-meta">
                    <span className="if-loc-type">{cl.locationType === 'skip' ? t.skip : t.shelf}</span>
                    <span className="if-loc-wh">{cl.warehouseName}</span>
                  </div>
                  {onOpenCompanyLoc && (
                    <button
                      type="button"
                      onClick={() => onOpenCompanyLoc(cl)}
                      title={t.edit}
                      style={{ color: 'inherit', opacity: 0.78, padding: 4, display: 'flex' }}
                    >
                      <Edit3 size={15} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Company-only locations matching query */}
      {matchedCompanyLocs.length > 0 && !focusedCompany && (
        <div className="if-panel glass">
          <div className="if-section-head" style={{ marginBottom: 10 }}>
            <h2 className="if-section-title">{t.companyLocations}</h2>
            <span className="if-meta-line tabular">{matchedCompanyLocs.length}</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {matchedCompanyLocs.slice(0, 18).map((cl) => (
              <div
                key={cl.id}
                className={`if-loc-card ${cl.locationType}`}
                style={{ textAlign: 'start' }}
              >
                <button
                  type="button"
                  onClick={() => setQuery(cl.company)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: 'inherit', textAlign: 'start' }}
                >
                  <span className="if-loc-num">{cl.number}</span>
                  <div className="if-loc-meta">
                    <span className="if-loc-type">{cl.company}</span>
                    <span className="if-loc-wh">{formatLocationLabel(cl.locationType, cl.number, lang)} · {cl.warehouseName}</span>
                  </div>
                </button>
                {onOpenCompanyLoc && (
                  <button
                    type="button"
                    onClick={() => onOpenCompanyLoc(cl)}
                    title={t.edit}
                    style={{ color: 'inherit', opacity: 0.78, padding: 4, display: 'flex' }}
                  >
                    <Edit3 size={15} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Matching items list with HUGE unmistakable location numbers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {results.length === 0 ? (
          <div className="if-panel glass" style={{ textAlign: 'center', padding: '42px 20px' }}>
            <MapPin size={34} color="var(--text-muted)" style={{ margin: '0 auto 10px' }} />
            <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: 6 }}>{t.noResults}</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{t.noResultsDesc}</div>
          </div>
        ) : (
          results.map(({ item }) => {
            const isSel = selectedIds.has(item.id);
            const expDays = daysUntilExpiry(item.expiryDate);
            const isExpired = expDays !== null && expDays < 0;
            const isExpSoon = expDays !== null && expDays >= 0 && expDays <= expiryWarnDays;
            const isLow = item.quantity !== null && item.quantity !== undefined && item.quantity <= lowStockThreshold;

            return (
              <article key={item.id} className="if-item-card glass">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, minWidth: 0, flex: '1 1 220px' }}>
                    <button
                      type="button"
                      onClick={() => onToggleSelect(item.id)}
                      style={{
                        width: 34,
                        height: 34,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isSel ? 'var(--accent)' : 'var(--text-muted)',
                        flexShrink: 0,
                      }}
                      aria-label={t.selected}
                    >
                      {isSel ? <CheckSquare size={20} /> : <Square size={20} />}
                    </button>

                    {item.imageUrl && (
                      <img src={item.imageUrl} alt={item.name} className="if-item-thumb" />
                    )}

                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <h3
                          onClick={() => onOpenItem(item)}
                          style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, cursor: 'pointer', color: 'var(--text-primary)' }}
                        >
                          {item.name}
                        </h3>
                      </div>

                      <div className="if-meta-line" style={{ marginTop: 4 }}>
                        {item.company && (
                          <button
                            type="button"
                            onClick={() => setQuery(item.company!)}
                            style={{ color: 'var(--accent-ink)', fontWeight: 700, padding: 0, fontSize: '0.82rem' }}
                          >
                            {item.company}
                          </button>
                        )}
                        {item.company && item.scientificName && <span>·</span>}
                        {item.scientificName && <span>{item.scientificName}</span>}
                        {item.barcode && (
                          <>
                            <span>·</span>
                            <span className="tabular">{item.barcode}</span>
                          </>
                        )}
                      </div>

                      <div className="if-meta-line" style={{ marginTop: 4 }}>
                        {item.sellPrice !== null && item.sellPrice !== undefined && (
                          <span className="tabular" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                            {formatNumber(item.sellPrice, item.currency || 'IQD')}
                          </span>
                        )}
                        {item.quantity !== null && item.quantity !== undefined && (
                          <>
                            <span>·</span>
                            <span className={isLow ? 'if-state-soon tabular' : 'tabular'}>
                              {t.quantity}: {item.quantity}
                            </span>
                          </>
                        )}
                        {item.expiryDate && (
                          <>
                            <span>·</span>
                            <span className={isExpired ? 'if-state-expired tabular' : isExpSoon ? 'if-state-soon tabular' : 'tabular'}>
                              {item.expiryDate}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* GIANT unmistakable Skip / Shelf location numbers */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <div className="if-loc-grid">
                      {(item.locations || []).map((loc) => (
                        <div key={loc.id} className={`if-loc-card ${loc.type}`}>
                          <span className="if-loc-num">{loc.number}</span>
                          <div className="if-loc-meta">
                            <span className="if-loc-type">{loc.type === 'skip' ? t.skip : t.shelf}</span>
                            <span className="if-loc-wh">{loc.warehouseName}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="if-btn if-btn-glass if-btn-icon"
                      onClick={() => onOpenItem(item)}
                      title={t.edit}
                    >
                      <Edit3 size={17} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
