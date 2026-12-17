import React, { useState } from 'react';
import { ArrowRight, MapPin, Music, Smile, Trash2, Type, X } from 'lucide-react';
import { type LangCode, type SocialUser } from '../core/socialCore';
import { AvatarImg } from './AvatarImg';

interface StatusNoteModalProps {
  lang: LangCode;
  isOpen: boolean;
  currentUser: SocialUser;
  onClose: () => void;
  onSaveNote: (note: string) => Promise<void>;
}

const QUICK_NOTES = [
  '🔥 سەرهێڵم',
  '🎧 گوێ لە مۆسیقا دەگرم',
  '☕ پشوو و قاوە',
  '🎮 یاری دەکەم',
  '🎬 سەیری فیلم دەکەم',
  '📚 سەرقاڵی کارم',
];

export const StatusNoteModal: React.FC<StatusNoteModalProps> = ({
  lang,
  isOpen,
  currentUser,
  onClose,
  onSaveNote,
}) => {
  const [note, setNote] = useState(currentUser.statusNote || currentUser.moodStatus || '');
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const L = {
    title: lang === 'en' ? 'New note' : lang === 'ar' ? 'ملاحظة جديدة' : 'دۆخ و یادداشتی نوێ',
    share: lang === 'en' ? 'Share' : lang === 'ar' ? 'مشاركة' : 'بڵاوکردنەوە',
    placeholder:
      lang === 'en'
        ? "Share what's up..."
        : lang === 'ar'
          ? 'شارك بما تشعر به الآن...'
          : 'بنووسە ئێستا خەریکی چیت...',
    subHint:
      lang === 'en'
        ? 'Your friends see this bubble for 24 hours'
        : lang === 'ar'
          ? 'سيظهر هذا النص لأصدقائك لمدة 24 ساعة'
          : 'هاوڕێکانت ئەم تێکستە لە سەرەوەی چات و پڕۆفایلەکەت دەبینن',
    clear: lang === 'en' ? 'Clear' : lang === 'ar' ? 'مسح' : 'سڕینەوە',
  };

  const handleSubmit = async (val: string) => {
    setBusy(true);
    try {
      await onSaveNote(val.trim().slice(0, 60));
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={L.title}>
      <div className="kc-modal-card kc-note-modal">
        <div className="kc-modal-header">
          <div className="kc-btn-row">
            <button type="button" className="kc-icon-btn" onClick={onClose} aria-label="Close">
              {lang === 'en' ? <X size={18} /> : <ArrowRight size={18} />}
            </button>
            <strong>{L.title}</strong>
          </div>
          <button
            type="button"
            className="kc-btn primary"
            disabled={busy || !note.trim()}
            onClick={() => void handleSubmit(note)}
          >
            {L.share}
          </button>
        </div>

        <div className="kc-note-stage">
          <div className="kc-note-bubble">
            <textarea
              className="kc-note-textarea"
              maxLength={60}
              placeholder={L.placeholder}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              autoFocus
            />
            <span className="kc-meta-line mono" style={{ textAlign: 'end', fontSize: '0.72rem' }}>
              {note.length}/60
            </span>
          </div>

          <AvatarImg user={currentUser} size={92} online />

          <span className="kc-meta-line" style={{ textAlign: 'center' }}>
            {L.subHint}
          </span>

          <div className="kc-filter-strip" style={{ justifyContent: 'center', maxWidth: '100%' }}>
            {QUICK_NOTES.map((preset) => (
              <button
                key={preset}
                type="button"
                className={`kc-filter-btn ${note === preset ? 'active' : ''}`}
                onClick={() => setNote(preset)}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="kc-note-toolbar">
          <button type="button" className="kc-icon-btn" title="Aa" onClick={() => setNote((v) => v + ' ✨')}>
            <Type size={17} />
          </button>
          <button type="button" className="kc-icon-btn" title="Location" onClick={() => setNote((v) => `${v} 📍`.trim())}>
            <MapPin size={17} />
          </button>
          <button type="button" className="kc-icon-btn" title="Mood" onClick={() => setNote((v) => `${v} 😊`.trim())}>
            <Smile size={17} />
          </button>
          <button type="button" className="kc-icon-btn" title="Music" onClick={() => setNote((v) => `${v} 🎵`.trim())}>
            <Music size={17} />
          </button>
          {(currentUser.statusNote || note) && (
            <button
              type="button"
              className="kc-icon-btn"
              title={L.clear}
              onClick={() => void handleSubmit('')}
            >
              <Trash2 size={17} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
