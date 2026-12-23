import React, { useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  ArrowRightLeft,
  Save,
  ImagePlus,
  MapPin,
  Printer,
  Copy,
  Check,
} from 'lucide-react';
import type { Dict } from '../i18n';
import type { HistoryAction, HistoryChange, ItemLocation, ItemRecord, Lang, LocationType, Warehouse } from '../types';
import { formatLocationLabel } from '../search';
import { compressItemImage, copyText, formatDateTime, normalizeDigits, sanitizeBarcode, uid } from '../feedback';

interface ItemEditorModalProps {
  item: ItemRecord | null;
  t: Dict;
  lang: Lang;
  warehouses: Warehouse[];
  canDelete: boolean;
  actorUid: string;
  actorName: string;
  onClose: () => void;
  onSave: (
    updated: ItemRecord,
    actionNote: string,
    actionType: HistoryAction,
    changes?: HistoryChange[]
  ) => Promise<void>;
  onDelete: (item: ItemRecord) => Promise<void>;
  onPrintLabel: (item: ItemRecord) => void;
}

export const ItemEditorModal: React.FC<ItemEditorModalProps> = ({
  item,
  t,
  lang,
  warehouses,
  canDelete,
  actorUid,
  actorName,
  onClose,
  onSave,
  onDelete,
  onPrintLabel,
}) => {
  const [name, setName] = useState(item?.name || '');
  const [scientificName, setScientificName] = useState(item?.scientificName || '');
  const [company, setCompany] = useState(item?.company || '');
  const [barcode, setBarcode] = useState(item?.barcode || '');
  const [extraBarcodes, setExtraBarcodes] = useState<string[]>(item?.extraBarcodes || []);
  const [newExtraBc, setNewExtraBc] = useState('');
  const [buyPrice, setBuyPrice] = useState(item?.buyPrice !== null && item?.buyPrice !== undefined ? String(item.buyPrice) : '');
  const [sellPrice, setSellPrice] = useState(item?.sellPrice !== null && item?.sellPrice !== undefined ? String(item.sellPrice) : '');
  const [currency, setCurrency] = useState<'IQD' | 'USD'>(item?.currency || 'IQD');
  const [quantity, setQuantity] = useState(item?.quantity !== null && item?.quantity !== undefined ? String(item.quantity) : '');
  const [expiryDate, setExpiryDate] = useState(item?.expiryDate || '');
  const [batch, setBatch] = useState(item?.batch || '');
  const [imageUrl, setImageUrl] = useState(item?.imageUrl || '');
  const [note, setNote] = useState(item?.note || '');
  const [locations, setLocations] = useState<ItemLocation[]>(item?.locations || []);

  // Add new location inline state
  const [addWhId, setAddWhId] = useState(warehouses[0]?.id || 'wh_main');
  const [addType, setAddType] = useState<LocationType>('skip');
  const [addNum, setAddNum] = useState('');

  // Move single location state
  const [movingLocId, setMovingLocId] = useState<string | null>(null);
  const [moveWhId, setMoveWhId] = useState(warehouses[0]?.id || 'wh_main');
  const [moveType, setMoveType] = useState<LocationType>('skip');
  const [moveNum, setMoveNum] = useState('');

  const [confirmDel, setConfirmDel] = useState(false);
  const [copiedBc, setCopiedBc] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!item) return null;

  const parseNum = (v: string): number | null => {
    const clean = normalizeDigits(v).replace(/[, ]+/g, '');
    if (!clean) return null;
    const n = Number(clean);
    return Number.isFinite(n) ? n : null;
  };

  const handleSave = async () => {
    if (!name.trim()) return;
    setSaving(true);
    try {
      const updated: ItemRecord = {
        ...item,
        name: name.trim(),
        scientificName: scientificName.trim() || undefined,
        company: company.trim() || undefined,
        barcode: barcode.trim() ? sanitizeBarcode(barcode) : undefined,
        extraBarcodes,
        buyPrice: parseNum(buyPrice),
        sellPrice: parseNum(sellPrice),
        currency,
        quantity: parseNum(quantity),
        expiryDate: expiryDate || undefined,
        batch: batch.trim() || undefined,
        imageUrl: imageUrl || undefined,
        note: note.trim() || undefined,
        locations,
        updatedAt: Date.now(),
        updatedBy: actorUid,
        updatedByName: actorName,
      };

      const changes: HistoryChange[] = [];
      const cmp = (label: string, before: unknown, after: unknown) => {
        const b = before === null || before === undefined || before === '' ? '—' : String(before);
        const a = after === null || after === undefined || after === '' ? '—' : String(after);
        if (b !== a) changes.push({ field: label, from: b, to: a });
      };
      cmp(t.quantity, item.quantity, updated.quantity);
      cmp(t.sellPrice, item.sellPrice, updated.sellPrice);
      cmp(t.buyPrice, item.buyPrice, updated.buyPrice);
      cmp(t.itemName, item.name, updated.name);
      cmp(t.company, item.company, updated.company);
      cmp(t.scientificName, item.scientificName, updated.scientificName);
      cmp(t.barcode, item.barcode, updated.barcode);
      cmp(t.expiryDate, item.expiryDate, updated.expiryDate);
      cmp(t.batch, item.batch, updated.batch);
      cmp(t.note, item.note, updated.note);
      const oldLocs = (item.locations || []).map((l) => formatLocationLabel(l.type, l.number, lang)).join(', ');
      const newLocs = (updated.locations || []).map((l) => formatLocationLabel(l.type, l.number, lang)).join(', ');
      cmp(t.locations, oldLocs, newLocs);

      const qtyChanged = (item.quantity ?? null) !== (updated.quantity ?? null);
      const actionType: HistoryAction = qtyChanged && changes.length === 1 ? 'qty_edit' : 'item_edit';
      const summary =
        changes.length > 0
          ? changes.map((c) => `${c.field}: ${c.from} → ${c.to}`).join(' · ')
          : name.trim();

      await onSave(updated, summary, actionType, changes);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleAddLocation = () => {
    const clean = normalizeDigits(addNum).trim();
    if (!clean) return;
    const wh = warehouses.find((w) => w.id === addWhId) || warehouses[0];
    const nextLoc: ItemLocation = {
      id: uid('loc'),
      warehouseId: wh.id,
      warehouseName: wh.name,
      type: addType,
      number: clean,
      addedAt: Date.now(),
      addedBy: actorUid,
      addedByName: actorName,
    };
    setLocations((prev) => [...prev, nextLoc]);
    setAddNum('');
  };

  const startMove = (loc: ItemLocation) => {
    setMovingLocId(loc.id);
    setMoveWhId(loc.warehouseId);
    setMoveType(loc.type);
    setMoveNum(loc.number);
  };

  const applyMove = async () => {
    const clean = normalizeDigits(moveNum).trim();
    if (!movingLocId || !clean) return;
    const wh = warehouses.find((w) => w.id === moveWhId) || warehouses[0];
    const prevLoc = locations.find((l) => l.id === movingLocId);
    const nextLocations = locations.map((l) =>
      l.id === movingLocId
        ? { ...l, warehouseId: wh.id, warehouseName: wh.name, type: moveType, number: clean }
        : l
    );
    setLocations(nextLocations);
    setMovingLocId(null);

    const updated: ItemRecord = {
      ...item,
      name: name.trim() || item.name,
      locations: nextLocations,
      updatedAt: Date.now(),
      updatedBy: actorUid,
      updatedByName: actorName,
    };
    const fromLabel = prevLoc ? formatLocationLabel(prevLoc.type, prevLoc.number, lang) : '—';
    const toLabel = formatLocationLabel(moveType, clean, lang);
    const changes: HistoryChange[] = [{ field: t.locations, from: fromLabel, to: toLabel }];
    await onSave(updated, `${fromLabel} → ${toLabel}`, 'item_move', changes);
  };

  const handleAddExtraBarcode = () => {
    const clean = sanitizeBarcode(newExtraBc);
    if (!clean || extraBarcodes.includes(clean)) return;
    setExtraBarcodes((prev) => [...prev, clean]);
    setNewExtraBc('');
  };

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await compressItemImage(file);
      setImageUrl(url);
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="if-modal-backdrop" onClick={onClose}>
      <div className="if-modal wide" onClick={(e) => e.stopPropagation()}>
        <div className="if-modal-head">
          <div>
            <h2 className="if-modal-title">{item.name}</h2>
            <div className="if-meta-line" style={{ marginTop: 2 }}>
              <span>{t.recordedBy}: {item.updatedByName || item.createdByName}</span>
              <span>·</span>
              <span className="tabular">{formatDateTime(item.updatedAt, lang)}</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button type="button" className="if-btn if-btn-glass if-btn-sm" onClick={() => onPrintLabel(item)}>
              <Printer size={15} />
              <span className="hide-mobile">{t.printLabels}</span>
            </button>
            <button type="button" className="if-btn if-btn-ghost if-btn-icon" onClick={onClose} aria-label={t.close}>
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="if-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Locations Section (Multi-Location + Move) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="if-label">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={15} />
                {t.locations} ({locations.length})
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {locations.map((loc) => (
                <div
                  key={loc.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                    padding: '10px 12px',
                    borderRadius: 14,
                    background: 'var(--glass-bg-subtle)',
                    border: '1px solid var(--glass-border)',
                  }}
                >
                  <div className={`if-loc-card ${loc.type}`}>
                    <span className="if-loc-num" style={{ fontSize: '1.25rem' }}>{loc.number}</span>
                    <div className="if-loc-meta">
                      <span className="if-loc-type">{loc.type === 'skip' ? t.skip : t.shelf}</span>
                      <span className="if-loc-wh">{loc.warehouseName}</span>
                    </div>
                  </div>

                  {movingLocId === loc.id ? (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                      <select
                        className="if-select"
                        value={moveWhId}
                        onChange={(e) => setMoveWhId(e.target.value)}
                        style={{ width: 'auto', minHeight: 36, padding: '4px 10px', fontSize: '0.82rem' }}
                      >
                        {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                      </select>
                      <select
                        className="if-select"
                        value={moveType}
                        onChange={(e) => setMoveType(e.target.value as LocationType)}
                        style={{ width: 'auto', minHeight: 36, padding: '4px 10px', fontSize: '0.82rem' }}
                      >
                        <option value="skip">{t.skip}</option>
                        <option value="shelf">{t.shelf}</option>
                      </select>
                      <input
                        type="text"
                        className="if-input tabular"
                        value={moveNum}
                        onChange={(e) => setMoveNum(normalizeDigits(e.target.value))}
                        style={{ width: 84, minHeight: 36, padding: '4px 10px', textAlign: 'center' }}
                        dir="ltr"
                      />
                      <button type="button" className="if-btn if-btn-primary if-btn-sm" onClick={applyMove}>{t.apply}</button>
                      <button type="button" className="if-btn if-btn-ghost if-btn-sm" onClick={() => setMovingLocId(null)}>{t.cancel}</button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button type="button" className="if-btn if-btn-glass if-btn-sm" onClick={() => startMove(loc)}>
                        <ArrowRightLeft size={14} />
                        {t.move}
                      </button>
                      {locations.length > 1 && (
                        <button
                          type="button"
                          className="if-btn if-btn-danger if-btn-sm"
                          onClick={() => setLocations((prev) => prev.filter((l) => l.id !== loc.id))}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Inline Add Another Location */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <select
                className="if-select"
                value={addWhId}
                onChange={(e) => setAddWhId(e.target.value)}
                style={{ flex: '1 1 140px', minHeight: 40 }}
              >
                {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
              <select
                className="if-select"
                value={addType}
                onChange={(e) => setAddType(e.target.value as LocationType)}
                style={{ width: 105, minHeight: 40 }}
              >
                <option value="skip">{t.skip}</option>
                <option value="shelf">{t.shelf}</option>
              </select>
              <input
                type="text"
                className="if-input tabular"
                value={addNum}
                onChange={(e) => setAddNum(normalizeDigits(e.target.value))}
                placeholder={t.locationNumber}
                style={{ width: 100, minHeight: 40, textAlign: 'center' }}
                dir="ltr"
              />
              <button type="button" className="if-btn if-btn-glass if-btn-sm" onClick={handleAddLocation} style={{ minHeight: 40 }}>
                <Plus size={15} />
                {t.addLocation}
              </button>
            </div>
          </div>

          {/* Core Fields */}
          <div className="if-grid-2">
            <label className="if-field">
              <span className="if-label">{t.itemName}</span>
              <input type="text" className="if-input" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="if-field">
              <span className="if-label">{t.scientificName}</span>
              <input type="text" className="if-input" value={scientificName} onChange={(e) => setScientificName(e.target.value)} />
            </label>
            <label className="if-field">
              <span className="if-label">{t.company}</span>
              <input type="text" className="if-input" value={company} onChange={(e) => setCompany(e.target.value)} />
            </label>
            <label className="if-field">
              <span className="if-label">
                <span>{t.barcode}</span>
                {barcode && (
                  <button
                    type="button"
                    onClick={async () => {
                      await copyText(barcode);
                      setCopiedBc(true);
                      setTimeout(() => setCopiedBc(false), 1500);
                    }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.75rem', color: 'var(--accent-ink)' }}
                  >
                    {copiedBc ? <Check size={12} /> : <Copy size={12} />}
                    {copiedBc ? t.copied : t.copy}
                  </button>
                )}
              </span>
              <input type="text" data-barcode-input="true" className="if-input tabular" value={barcode} onChange={(e) => setBarcode(e.target.value)} dir="ltr" />
            </label>
          </div>

          {/* Extra Barcodes */}
          <div className="if-field">
            <span className="if-label">{t.extraBarcodes}</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: extraBarcodes.length ? 6 : 0 }}>
              {extraBarcodes.map((bc) => (
                <button
                  key={bc}
                  type="button"
                  className="if-switch-btn on tabular"
                  onClick={() => setExtraBarcodes((prev) => prev.filter((x) => x !== bc))}
                >
                  <span>{bc}</span>
                  <X size={13} />
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <input
                type="text"
                data-barcode-input="true"
                className="if-input tabular"
                value={newExtraBc}
                onChange={(e) => setNewExtraBc(e.target.value)}
                placeholder={t.addBarcode}
                dir="ltr"
              />
              <button type="button" className="if-btn if-btn-glass" onClick={handleAddExtraBarcode}>
                <Plus size={16} />
                {t.add}
              </button>
            </div>
          </div>

          {/* Prices / Stock / Expiry / Batch */}
          <div className="if-grid-3">
            <label className="if-field">
              <span className="if-label">{t.buyPrice} ({currency})</span>
              <input type="text" inputMode="decimal" className="if-input tabular" value={buyPrice} onChange={(e) => setBuyPrice(normalizeDigits(e.target.value))} dir="ltr" />
            </label>
            <label className="if-field">
              <span className="if-label">
                <span>{t.sellPrice}</span>
                <button type="button" onClick={() => setCurrency((c) => (c === 'IQD' ? 'USD' : 'IQD'))} style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--accent-ink)' }}>
                  {currency}
                </button>
              </span>
              <input type="text" inputMode="decimal" className="if-input tabular" value={sellPrice} onChange={(e) => setSellPrice(normalizeDigits(e.target.value))} dir="ltr" />
            </label>
            <label className="if-field">
              <span className="if-label">{t.quantity}</span>
              <input type="text" inputMode="numeric" className="if-input tabular" value={quantity} onChange={(e) => setQuantity(normalizeDigits(e.target.value))} dir="ltr" />
            </label>
            <label className="if-field">
              <span className="if-label">{t.expiryDate}</span>
              <input type="date" className="if-input tabular" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} dir="ltr" />
            </label>
            <label className="if-field">
              <span className="if-label">{t.batch}</span>
              <input type="text" className="if-input tabular" value={batch} onChange={(e) => setBatch(e.target.value)} dir="ltr" />
            </label>
            <div className="if-field">
              <span className="if-label">{t.image}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {imageUrl && <img src={imageUrl} alt={name} className="if-item-thumb" style={{ width: 44, height: 44 }} />}
                <label className="if-btn if-btn-glass if-btn-sm" style={{ cursor: 'pointer' }}>
                  <ImagePlus size={15} />
                  <span>{t.uploadImage}</span>
                  <input type="file" accept="image/*" capture="environment" onChange={handleImagePick} style={{ display: 'none' }} />
                </label>
                {imageUrl && (
                  <button type="button" className="if-btn if-btn-danger if-btn-sm" onClick={() => setImageUrl('')}>
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          <label className="if-field">
            <span className="if-label">{t.note}</span>
            <textarea className="if-textarea" value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
        </div>

        <div className="if-modal-foot" style={{ justifyContent: 'space-between' }}>
          <div>
            {canDelete && (
              confirmDel ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    className="if-btn if-btn-danger if-btn-sm"
                    onClick={async () => {
                      await onDelete(item);
                      onClose();
                    }}
                  >
                    {t.delete}
                  </button>
                  <button type="button" className="if-btn if-btn-ghost if-btn-sm" onClick={() => setConfirmDel(false)}>
                    {t.cancel}
                  </button>
                </div>
              ) : (
                <button type="button" className="if-btn if-btn-danger if-btn-sm" onClick={() => setConfirmDel(true)}>
                  <Trash2 size={15} />
                  {t.delete}
                </button>
              )
            )}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="if-btn if-btn-glass" onClick={onClose}>{t.cancel}</button>
            <button type="button" className="if-btn if-btn-primary" disabled={saving} onClick={handleSave}>
              <Save size={16} />
              {saving ? '...' : t.save}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
