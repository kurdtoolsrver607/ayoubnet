import React, { useState } from 'react';
import { X, Save, Trash2 } from 'lucide-react';
import type { Dict } from '../i18n';
import type { CompanyLocation, LocationType, Warehouse } from '../types';
import { normalizeDigits } from '../feedback';

interface CompanyLocationEditorModalProps {
  entry: CompanyLocation | null;
  t: Dict;
  warehouses: Warehouse[];
  canDelete: boolean;
  onClose: () => void;
  onSave: (updated: CompanyLocation, prev: CompanyLocation) => Promise<void>;
  onDelete: (entry: CompanyLocation) => Promise<void>;
}

export const CompanyLocationEditorModal: React.FC<CompanyLocationEditorModalProps> = ({
  entry,
  t,
  warehouses,
  canDelete,
  onClose,
  onSave,
  onDelete,
}) => {
  const [company, setCompany] = useState(entry?.company || '');
  const [warehouseId, setWarehouseId] = useState(entry?.warehouseId || warehouses[0]?.id || 'wh_main');
  const [locationType, setLocationType] = useState<LocationType>(entry?.locationType || 'skip');
  const [locNum, setLocNum] = useState(entry?.number || '');
  const [note, setNote] = useState(entry?.note || '');
  const [saving, setSaving] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);

  if (!entry) return null;

  const handleSave = async () => {
    const cleanNum = normalizeDigits(locNum).trim();
    if (!company.trim() || !cleanNum) return;
    setSaving(true);
    try {
      const wh = warehouses.find((w) => w.id === warehouseId) || warehouses[0];
      const updated: CompanyLocation = {
        ...entry,
        company: company.trim(),
        warehouseId: wh.id,
        warehouseName: wh.name,
        locationType,
        number: cleanNum,
        note: note.trim() || undefined,
        updatedAt: Date.now(),
      };
      await onSave(updated, entry);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="if-modal-backdrop" onClick={onClose}>
      <div className="if-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 480 }}>
        <div className="if-modal-head">
          <h2 className="if-modal-title">{t.editCompanyLoc}</h2>
          <button type="button" className="if-btn if-btn-ghost if-btn-icon" onClick={onClose} aria-label={t.close}>
            <X size={20} />
          </button>
        </div>

        <div className="if-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <label className="if-field">
            <span className="if-label">{t.company}</span>
            <input
              type="text"
              className="if-input"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />
          </label>

          <div className="if-grid-2">
            <label className="if-field">
              <span className="if-label">{t.warehouse}</span>
              <select
                className="if-select"
                value={warehouseId}
                onChange={(e) => setWarehouseId(e.target.value)}
              >
                {warehouses.map((w) => (
                  <option key={w.id} value={w.id}>{w.name}</option>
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
          </div>

          <label className="if-field">
            <span className="if-label">{t.locationNumber}</span>
            <input
              type="text"
              className="if-input if-input-num-lg"
              value={locNum}
              onChange={(e) => setLocNum(normalizeDigits(e.target.value))}
              dir="ltr"
            />
          </label>

          <label className="if-field">
            <span className="if-label">{t.note}</span>
            <textarea
              className="if-textarea"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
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
                      await onDelete(entry);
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
            <button type="button" className="if-btn if-btn-primary" disabled={saving || !company.trim() || !locNum.trim()} onClick={handleSave}>
              <Save size={16} />
              {saving ? '...' : t.save}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
