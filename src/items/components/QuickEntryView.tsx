import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Lock,
  Unlock,
  RotateCcw,
  AlertTriangle,
  SlidersHorizontal,
  ImagePlus,
  Trash2,
  Barcode,
  Building2,
  Package,
  MapPin,
} from 'lucide-react';
import type { Dict } from '../i18n';
import type {
  AppSettings,
  CompanyLocation,
  EntryMode,
  FieldToggles,
  ItemRecord,
  Lang,
  LocationType,
  UndoSnapshot,
  Warehouse,
} from '../types';
import {
  formatLocationLabel,
  getAutocompleteSuggestions,
  normalizeText,
} from '../search';
import { compressItemImage, formatDateTime, normalizeDigits, sanitizeBarcode } from '../feedback';

interface QuickEntryViewProps {
  t: Dict;
  lang: Lang;
  items: ItemRecord[];
  companyLocations: CompanyLocation[];
  warehouses: Warehouse[];
  settings: AppSettings;
  onUpdateFieldToggles: (next: FieldToggles) => void;
  onOpenCamera: () => void;
  prefillBarcode: string;
  onClearPrefillBarcode: () => void;
  prefillItem: ItemRecord | null;
  onClearPrefillItem: () => void;
  lastUndo: UndoSnapshot | null;
  onUndo: () => void;
  onSaveCompanyLocation: (params: {
    company: string;
    warehouseId: string;
    locationType: LocationType;
    number: string;
    note?: string;
    forceDuplicate?: boolean;
  }) => Promise<'saved' | 'duplicate'>;
  onSaveItemEntry: (params: {
    name: string;
    scientificName?: string;
    company?: string;
    warehouseId: string;
    locationType: LocationType;
    number: string;
    barcode?: string;
    buyPrice?: number | null;
    sellPrice?: number | null;
    currency: 'IQD' | 'USD';
    quantity?: number | null;
    expiryDate?: string;
    batch?: string;
    imageUrl?: string;
    note?: string;
    forceDuplicate?: boolean;
  }) => Promise<'saved' | 'duplicate'>;
  onNotify: (msg: string, tone?: 'ok' | 'warn' | 'err') => void;
}

export const QuickEntryView: React.FC<QuickEntryViewProps> = ({
  t,
  lang,
  items,
  companyLocations,
  warehouses,
  settings,
  onUpdateFieldToggles,
  onOpenCamera,
  prefillBarcode,
  onClearPrefillBarcode,
  prefillItem,
  onClearPrefillItem,
  lastUndo,
  onUndo,
  onSaveCompanyLocation,
  onSaveItemEntry,
  onNotify,
}) => {
  const [mode, setMode] = useState<EntryMode>('item_location');
  const [warehouseId, setWarehouseId] = useState<string>(settings.defaultWarehouseId || warehouses[0]?.id || 'wh_main');
  const [locationType, setLocationType] = useState<LocationType>('skip');
  const [locNumber, setLocNumber] = useState<string>('');
  const [lockLocation, setLockLocation] = useState<boolean>(true);
  const [showToggles, setShowToggles] = useState<boolean>(false);

  // Entry fields
  const [company, setCompany] = useState('');
  const [itemName, setItemName] = useState('');
  const [scientificName, setScientificName] = useState('');
  const [barcode, setBarcode] = useState('');
  const [buyPrice, setBuyPrice] = useState('');
  const [sellPrice, setSellPrice] = useState('');
  const [currency, setCurrency] = useState<'IQD' | 'USD'>(settings.defaultCurrency || 'IQD');
  const [quantity, setQuantity] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [batch, setBatch] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [note, setNote] = useState('');

  const [saving, setSaving] = useState(false);
  const [dupModal, setDupModal] = useState<null | (() => Promise<void>)>(null);

  const companyInputRef = useRef<HTMLInputElement>(null);
  const itemInputRef = useRef<HTMLInputElement>(null);
  const locNumRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!warehouses.some((w) => w.id === warehouseId) && warehouses[0]) {
      setWarehouseId(warehouses[0].id);
    }
  }, [warehouses, warehouseId]);

  useEffect(() => {
    if (prefillBarcode) {
      setBarcode(prefillBarcode);
      if (mode === 'company_only') setMode('item_full');
      if (!settings.fieldToggles.barcode) {
        onUpdateFieldToggles({ ...settings.fieldToggles, barcode: true });
      }
      setTimeout(() => itemInputRef.current?.focus(), 60);
      onClearPrefillBarcode();
    }
  }, [prefillBarcode]);

  useEffect(() => {
    if (prefillItem) {
      if (mode === 'company_only') setMode('item_full');
      setItemName(prefillItem.name || '');
      setScientificName(prefillItem.scientificName || '');
      setCompany(prefillItem.company || '');
      setBarcode(prefillItem.barcode || '');
      setBuyPrice(prefillItem.buyPrice !== null && prefillItem.buyPrice !== undefined ? String(prefillItem.buyPrice) : '');
      setSellPrice(prefillItem.sellPrice !== null && prefillItem.sellPrice !== undefined ? String(prefillItem.sellPrice) : '');
      setCurrency(prefillItem.currency || settings.defaultCurrency || 'IQD');
      setQuantity(prefillItem.quantity !== null && prefillItem.quantity !== undefined ? String(prefillItem.quantity) : '');
      setExpiryDate(prefillItem.expiryDate || '');
      setBatch(prefillItem.batch || '');
      setImageUrl(prefillItem.imageUrl || '');
      setNote(prefillItem.note || '');
      setTimeout(() => locNumRef.current?.focus(), 60);
      onClearPrefillItem();
    }
  }, [prefillItem]);

  // Autocomplete pools built from ALL saved items and company locations
  const allCompanies = useMemo(() => {
    const arr: string[] = [];
    items.forEach((i) => i.company && arr.push(i.company));
    companyLocations.forEach((c) => c.company && arr.push(c.company));
    return arr;
  }, [items, companyLocations]);

  const allItemNames = useMemo(() => items.map((i) => i.name), [items]);
  const allSciNames = useMemo(() => items.map((i) => i.scientificName || '').filter(Boolean), [items]);

  const companySuggestions = useMemo(
    () => (company.trim() ? getAutocompleteSuggestions(allCompanies, company, 6) : getAutocompleteSuggestions(allCompanies, '', 5)),
    [allCompanies, company]
  );

  const itemSuggestions = useMemo(
    () => (itemName.trim() ? getAutocompleteSuggestions(allItemNames, itemName, 6) : []),
    [allItemNames, itemName]
  );

  const sciSuggestions = useMemo(
    () => (scientificName.trim() ? getAutocompleteSuggestions(allSciNames, scientificName, 5) : []),
    [allSciNames, scientificName]
  );

  const toggles = settings.fieldToggles;

  const toggleField = (key: keyof FieldToggles) => {
    onUpdateFieldToggles({ ...toggles, [key]: !toggles[key] });
  };

  const pickExistingItem = (name: string) => {
    setItemName(name);
    const match = items.find((i) => normalizeText(i.name) === normalizeText(name));
    if (match) {
      if (!company && match.company) setCompany(match.company);
      if (!scientificName && match.scientificName) setScientificName(match.scientificName);
      if (!barcode && match.barcode) setBarcode(match.barcode);
      if (!sellPrice && match.sellPrice !== null && match.sellPrice !== undefined) setSellPrice(String(match.sellPrice));
      if (!buyPrice && match.buyPrice !== null && match.buyPrice !== undefined) setBuyPrice(String(match.buyPrice));
    }
    if (!locNumber.trim()) locNumRef.current?.focus();
  };

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await compressItemImage(file);
      setImageUrl(url);
    } catch {
      onNotify(lang === 'en' ? 'Could not process image' : 'نەتوانرا وێنەکە پڕۆسێس بکرێت', 'err');
    } finally {
      e.target.value = '';
    }
  };

  const resetInputsAfterSave = () => {
    if (mode === 'company_only') {
      setCompany('');
      setNote('');
      if (!lockLocation) setLocNumber('');
      setTimeout(() => companyInputRef.current?.focus(), 40);
    } else {
      setItemName('');
      setScientificName('');
      setBarcode('');
      setBuyPrice('');
      setSellPrice('');
      setQuantity('');
      setExpiryDate('');
      setBatch('');
      setImageUrl('');
      setNote('');
      if (!lockLocation) setLocNumber('');
      // Keep company if mode is item_location? Actually clear for next different item,
      // user can 1-tap from autocomplete strip right underneath!
      setCompany('');
      setTimeout(() => itemInputRef.current?.focus(), 40);
    }
  };

  const parseNum = (v: string): number | null => {
    const clean = normalizeDigits(v).replace(/[, ]+/g, '');
    if (!clean) return null;
    const n = Number(clean);
    return Number.isFinite(n) ? n : null;
  };

  const executeSave = async (forceDuplicate = false) => {
    const cleanNum = normalizeDigits(locNumber).trim();
    if (!cleanNum) {
      onNotify(t.requiredField + ': ' + t.locationNumber, 'warn');
      locNumRef.current?.focus();
      return;
    }

    if (mode === 'company_only') {
      if (!company.trim()) {
        onNotify(t.requiredField + ': ' + t.company, 'warn');
        companyInputRef.current?.focus();
        return;
      }
      setSaving(true);
      try {
        const res = await onSaveCompanyLocation({
          company: company.trim(),
          warehouseId,
          locationType,
          number: cleanNum,
          note: note.trim() || undefined,
          forceDuplicate,
        });
        if (res === 'duplicate') {
          setDupModal(() => () => executeSave(true));
        } else {
          setDupModal(null);
          resetInputsAfterSave();
        }
      } finally {
        setSaving(false);
      }
      return;
    }

    if (!itemName.trim()) {
      onNotify(t.requiredField + ': ' + t.itemName, 'warn');
      itemInputRef.current?.focus();
      return;
    }

    setSaving(true);
    try {
      const showExtra = mode === 'item_full';
      const res = await onSaveItemEntry({
        name: itemName.trim(),
        scientificName: showExtra && toggles.scientificName && scientificName.trim() ? scientificName.trim() : undefined,
        company: company.trim() || undefined,
        warehouseId,
        locationType,
        number: cleanNum,
        barcode: showExtra && toggles.barcode && barcode.trim() ? sanitizeBarcode(barcode) : undefined,
        buyPrice: showExtra && toggles.buyPrice ? parseNum(buyPrice) : null,
        sellPrice: showExtra && toggles.sellPrice ? parseNum(sellPrice) : null,
        currency,
        quantity: showExtra && toggles.quantity ? parseNum(quantity) : null,
        expiryDate: showExtra && toggles.expiryDate && expiryDate ? expiryDate : undefined,
        batch: showExtra && toggles.batch && batch.trim() ? batch.trim() : undefined,
        imageUrl: showExtra && toggles.image && imageUrl ? imageUrl : undefined,
        note: showExtra && toggles.note && note.trim() ? note.trim() : undefined,
        forceDuplicate,
      });
      if (res === 'duplicate') {
        setDupModal(() => () => executeSave(true));
      } else {
        setDupModal(null);
        resetInputsAfterSave();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSave(false);
  };

  const recentItems = useMemo(() => items.slice(0, 6), [items]);

  const fieldSwitchList: Array<{ key: keyof FieldToggles; label: string }> = [
    { key: 'scientificName', label: t.scientificName },
    { key: 'barcode', label: t.barcode },
    { key: 'buyPrice', label: t.buyPrice },
    { key: 'sellPrice', label: t.sellPrice },
    { key: 'quantity', label: t.quantity },
    { key: 'expiryDate', label: t.expiryDate },
    { key: 'batch', label: t.batch },
    { key: 'image', label: t.image },
    { key: 'note', label: t.note },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top 3-mode selector */}
      <div className="if-panel glass" style={{ padding: 12 }}>
        <div className="if-segmented cols-3">
          <button
            type="button"
            className={`if-seg-btn ${mode === 'company_only' ? 'active' : ''}`}
            onClick={() => {
              setMode('company_only');
              setTimeout(() => companyInputRef.current?.focus(), 40);
            }}
          >
            <Building2 size={15} />
            <span className="hide-mobile">{t.modeCompany}</span>
            <span className="show-mobile-only">{t.modeCompanyShort}</span>
          </button>
          <button
            type="button"
            className={`if-seg-btn ${mode === 'item_location' ? 'active' : ''}`}
            onClick={() => {
              setMode('item_location');
              setTimeout(() => itemInputRef.current?.focus(), 40);
            }}
          >
            <MapPin size={15} />
            <span className="hide-mobile">{t.modeItemLoc}</span>
            <span className="show-mobile-only">{t.modeItemLocShort}</span>
          </button>
          <button
            type="button"
            className={`if-seg-btn ${mode === 'item_full' ? 'active' : ''}`}
            onClick={() => {
              setMode('item_full');
              setTimeout(() => itemInputRef.current?.focus(), 40);
            }}
          >
            <Package size={15} />
            <span className="hide-mobile">{t.modeFull}</span>
            <span className="show-mobile-only">{t.modeFullShort}</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="if-panel glass" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Location Block — stays sticky between rapid entries */}
        <div
          style={{
            padding: 14,
            borderRadius: 16,
            background: 'var(--accent-soft)',
            border: '1px solid var(--glass-border-strong)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: '0.9rem', color: 'var(--accent-ink)' }}>
              <MapPin size={16} />
              <span>{locNumber.trim() ? formatLocationLabel(locationType, locNumber, lang) : t.locationType}</span>
            </div>
            <button
              type="button"
              className={`if-switch-btn ${lockLocation ? 'on' : ''}`}
              onClick={() => setLockLocation((v) => !v)}
            >
              {lockLocation ? <Lock size={14} /> : <Unlock size={14} />}
              <span>{lockLocation ? t.locationLocked : t.lockLocation}</span>
            </button>
          </div>

          <div className="if-grid-3" style={{ alignItems: 'end' }}>
            <label className="if-field">
              <span className="if-label">{t.warehouse}</span>
              <select
                className="if-select"
                value={warehouseId}
                onChange={(e) => setWarehouseId(e.target.value)}
              >
                {warehouses.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="if-field">
              <span className="if-label">{t.locationType}</span>
              <div className="if-segmented cols-2">
                <button
                  type="button"
                  className={`if-seg-btn ${locationType === 'skip' ? 'active' : ''}`}
                  onClick={() => setLocationType('skip')}
                >
                  {t.skip}
                </button>
                <button
                  type="button"
                  className={`if-seg-btn ${locationType === 'shelf' ? 'active' : ''}`}
                  onClick={() => setLocationType('shelf')}
                >
                  {t.shelf}
                </button>
              </div>
            </div>

            <label className="if-field">
              <span className="if-label">{t.locationNumber}</span>
              <input
                ref={locNumRef}
                type="text"
                inputMode="text"
                className="if-input if-input-num-lg"
                value={locNumber}
                onChange={(e) => setLocNumber(normalizeDigits(e.target.value))}
                placeholder={t.locationNumberPlaceholder}
                dir="ltr"
              />
            </label>
          </div>
        </div>

        {/* Mode A: Company + Location Only */}
        {mode === 'company_only' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label className="if-field if-auto-wrap">
              <span className="if-label">{t.company}</span>
              <input
                ref={companyInputRef}
                type="text"
                className="if-input"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={t.companyPlaceholder}
                autoFocus
              />
              {companySuggestions.length > 0 && (
                <div className="if-suggestions">
                  {companySuggestions.map((s) => (
                    <button key={s} type="button" className="if-sug-btn" onClick={() => setCompany(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </label>

            <label className="if-field">
              <span className="if-label">{t.note}</span>
              <input
                type="text"
                className="if-input"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.note}
              />
            </label>
          </div>
        ) : (
          /* Modes B & C: Item + Location / Full Details */
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="if-grid-2">
              <label className="if-field if-auto-wrap">
                <span className="if-label">{t.itemName}</span>
                <input
                  ref={itemInputRef}
                  type="text"
                  className="if-input"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder={t.itemNamePlaceholder}
                  autoFocus
                />
                {itemSuggestions.length > 0 && (
                  <div className="if-suggestions">
                    {itemSuggestions.map((s) => (
                      <button key={s} type="button" className="if-sug-btn" onClick={() => pickExistingItem(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </label>

              <label className="if-field if-auto-wrap">
                <span className="if-label">{t.company}</span>
                <input
                  ref={companyInputRef}
                  type="text"
                  className="if-input"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.companyPlaceholder}
                />
                {companySuggestions.length > 0 && (
                  <div className="if-suggestions">
                    {companySuggestions.map((s) => (
                      <button key={s} type="button" className="if-sug-btn" onClick={() => setCompany(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </label>
            </div>

            {mode === 'item_full' && (
              <>
                {/* Switch drawer trigger */}
                <div>
                  <button
                    type="button"
                    className="if-btn if-btn-glass if-btn-sm"
                    onClick={() => setShowToggles((v) => !v)}
                  >
                    <SlidersHorizontal size={15} />
                    <span>{t.fieldTogglesTitle}</span>
                  </button>

                  {showToggles && (
                    <div className="if-switch-row" style={{ marginTop: 10 }}>
                      {fieldSwitchList.map((f) => (
                        <button
                          key={f.key}
                          type="button"
                          className={`if-switch-btn ${toggles[f.key] ? 'on' : ''}`}
                          onClick={() => toggleField(f.key)}
                        >
                          <span>{f.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="if-grid-2">
                  {toggles.scientificName && (
                    <label className="if-field if-auto-wrap">
                      <span className="if-label">{t.scientificName}</span>
                      <input
                        type="text"
                        className="if-input"
                        value={scientificName}
                        onChange={(e) => setScientificName(e.target.value)}
                        placeholder={t.scientificNamePlaceholder}
                      />
                      {sciSuggestions.length > 0 && (
                        <div className="if-suggestions">
                          {sciSuggestions.map((s) => (
                            <button key={s} type="button" className="if-sug-btn" onClick={() => setScientificName(s)}>
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </label>
                  )}

                  {toggles.barcode && (
                    <label className="if-field">
                      <span className="if-label">
                        <span>{t.barcode}</span>
                      </span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <input
                          type="text"
                          data-barcode-input="true"
                          className="if-input tabular"
                          value={barcode}
                          onChange={(e) => setBarcode(e.target.value)}
                          placeholder={t.barcodePlaceholder}
                          dir="ltr"
                        />
                        <button
                          type="button"
                          className="if-btn if-btn-glass"
                          onClick={onOpenCamera}
                          title={t.scanCamera}
                        >
                          <Camera size={18} />
                        </button>
                      </div>
                    </label>
                  )}

                  {toggles.buyPrice && (
                    <label className="if-field">
                      <span className="if-label">{t.buyPrice} ({currency})</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        className="if-input tabular"
                        value={buyPrice}
                        onChange={(e) => setBuyPrice(normalizeDigits(e.target.value))}
                        placeholder="0"
                        dir="ltr"
                      />
                    </label>
                  )}

                  {toggles.sellPrice && (
                    <label className="if-field">
                      <span className="if-label">
                        <span>{t.sellPrice}</span>
                        <button
                          type="button"
                          onClick={() => setCurrency((c) => (c === 'IQD' ? 'USD' : 'IQD'))}
                          style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--accent-ink)', padding: '2px 6px', borderRadius: 6, background: 'var(--accent-soft)' }}
                        >
                          {currency}
                        </button>
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        className="if-input tabular"
                        value={sellPrice}
                        onChange={(e) => setSellPrice(normalizeDigits(e.target.value))}
                        placeholder="0"
                        dir="ltr"
                      />
                    </label>
                  )}

                  {toggles.quantity && (
                    <label className="if-field">
                      <span className="if-label">{t.quantity}</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        className="if-input tabular"
                        value={quantity}
                        onChange={(e) => setQuantity(normalizeDigits(e.target.value))}
                        placeholder="0"
                        dir="ltr"
                      />
                    </label>
                  )}

                  {toggles.expiryDate && (
                    <label className="if-field">
                      <span className="if-label">{t.expiryDate}</span>
                      <input
                        type="date"
                        className="if-input tabular"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        dir="ltr"
                      />
                    </label>
                  )}

                  {toggles.batch && (
                    <label className="if-field">
                      <span className="if-label">{t.batch}</span>
                      <input
                        type="text"
                        className="if-input tabular"
                        value={batch}
                        onChange={(e) => setBatch(e.target.value)}
                        dir="ltr"
                      />
                    </label>
                  )}

                  {toggles.image && (
                    <div className="if-field">
                      <span className="if-label">{t.image}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {imageUrl ? (
                          <img src={imageUrl} alt={itemName || 'item'} className="if-item-thumb" />
                        ) : null}
                        <label className="if-btn if-btn-glass if-btn-sm" style={{ cursor: 'pointer' }}>
                          <ImagePlus size={16} />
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
                  )}
                </div>

                {toggles.note && (
                  <label className="if-field">
                    <span className="if-label">{t.note}</span>
                    <textarea
                      className="if-textarea"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </label>
                )}
              </>
            )}
          </div>
        )}

        {/* Huge Thumb-Friendly Save CTA Bar + Undo */}
        <div className="if-quick-save-bar">
          {lastUndo && (
            <button
              type="button"
              className="if-btn if-btn-glass"
              onClick={onUndo}
              title={`${t.undo}: ${lastUndo.label}`}
              style={{ minHeight: 54, padding: '0 14px', borderRadius: 16 }}
            >
              <RotateCcw size={20} />
              <span className="hide-mobile">{t.undo}</span>
            </button>
          )}
          <button
            type="submit"
            className="if-btn if-btn-primary if-save-cta"
            disabled={saving}
          >
            <CheckCircle2 size={22} />
            <span>{saving ? '...' : t.save}</span>
          </button>
          <button
            type="button"
            className="if-btn if-btn-glass"
            onClick={onOpenCamera}
            title={t.scanCamera}
            style={{ minHeight: 54, minWidth: 54, padding: 0, borderRadius: 16 }}
          >
            <Barcode size={22} />
          </button>
        </div>
      </form>

      {/* Recent entries list */}
      {recentItems.length > 0 && (
        <div className="if-panel glass">
          <div className="if-section-head">
            <h2 className="if-section-title">{t.recentEntries}</h2>
            <span className="if-meta-line tabular">{items.length}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recentItems.map((it) => (
              <div
                key={it.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: 14,
                  background: 'var(--glass-bg-subtle)',
                  border: '1px solid var(--glass-border)',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>{it.name}</div>
                  <div className="if-meta-line">
                    {it.company && <span>{it.company}</span>}
                    {it.company && <span>·</span>}
                    <span>{it.updatedByName}</span>
                    <span>·</span>
                    <span className="tabular">{formatDateTime(it.updatedAt, lang)}</span>
                  </div>
                </div>
                <div className="if-loc-grid">
                  {it.locations?.slice(0, 2).map((l) => (
                    <div key={l.id} className={`if-loc-card ${l.type}`}>
                      <span className="if-loc-num" style={{ fontSize: '1.15rem' }}>{l.number}</span>
                      <span className="if-loc-type">{l.type === 'skip' ? t.skip : t.shelf}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Duplicate confirmation modal */}
      {dupModal && (
        <div className="if-modal-backdrop" onClick={() => setDupModal(null)}>
          <div className="if-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 440 }}>
            <div className="if-modal-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--warn)' }}>
                <AlertTriangle size={20} />
                <h2 className="if-modal-title">{t.duplicateTitle}</h2>
              </div>
            </div>
            <div className="if-modal-body">
              <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{t.duplicateDesc}</p>
            </div>
            <div className="if-modal-foot">
              <button type="button" className="if-btn if-btn-glass" onClick={() => setDupModal(null)}>
                {t.cancel}
              </button>
              <button
                type="button"
                className="if-btn if-btn-primary"
                onClick={async () => {
                  const fn = dupModal;
                  setDupModal(null);
                  await fn();
                }}
              >
                {t.saveAnyway}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
