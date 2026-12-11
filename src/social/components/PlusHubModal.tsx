import React, { useState } from 'react';
import {
  BadgeCheck,
  Crown,
  EyeOff,
  Flame,
  Palette,
  Pin,
  Sparkles,
  Star,
  Timer,
  X,
  Zap,
} from 'lucide-react';
import {
  type ChatWallpaperTheme,
  type LangCode,
  type SocialUser,
} from '../core/socialCore';

interface PlusHubModalProps {
  lang: LangCode;
  isOpen: boolean;
  currentUser: SocialUser;
  isAdmin: boolean;
  onClose: () => void;
  onSavePlusSettings: (patch: Partial<SocialUser>) => Promise<void>;
  onRequestPlus: () => Promise<void>;
}

const FRAME_OPTIONS: Array<{ id: NonNullable<SocialUser['frameStyle']>; label: string; color: string }> = [
  { id: 'none', label: 'ئاسایی', color: '#64748b' },
  { id: 'gold', label: 'ئاڵتوونی ✨', color: '#f59e0b' },
  { id: 'neon', label: 'نیۆن ⚡', color: '#38bdf8' },
  { id: 'royal', label: 'شاهانە 👑', color: '#a855f7' },
  { id: 'ruby', label: 'یاقووت 🔥', color: '#ef4444' },
  { id: 'emerald', label: 'زمەڕەد 💎', color: '#10b981' },
];

const BADGE_OPTIONS: Array<{ id: NonNullable<SocialUser['badgeStyle']>; label: string }> = [
  { id: 'check', label: '✓ سەحی شین' },
  { id: 'crown', label: '👑 تاج' },
  { id: 'star', label: '⭐ ئەستێرە' },
  { id: 'diamond', label: '💎 ئەڵماس' },
  { id: 'bolt', label: '⚡ بروسک' },
];

const MOOD_PRESETS = [
  '',
  '🔥 سەرهێڵ',
  '🎧 مۆسیقا',
  '☕ پشوو',
  '✈️ گەشت',
  '💼 کار',
  '🎮 یاری',
  '🌙 شەوباش',
];

const WALLPAPERS: Array<{ id: ChatWallpaperTheme; label: string }> = [
  { id: 'default', label: 'بنەڕەت' },
  { id: 'midnight', label: 'شەوی تاریک' },
  { id: 'emerald', label: 'سەوزی ئارام' },
  { id: 'sunset', label: 'ئاوابوون' },
  { id: 'aurora', label: 'شەفەق' },
];

export const PlusHubModal: React.FC<PlusHubModalProps> = ({
  lang,
  isOpen,
  currentUser,
  isAdmin,
  onClose,
  onSavePlusSettings,
  onRequestPlus,
}) => {
  const hasPlus = Boolean(currentUser.isPlus || isAdmin);
  const [frameStyle, setFrameStyle] = useState<NonNullable<SocialUser['frameStyle']>>(
    currentUser.frameStyle || 'none'
  );
  const [badgeStyle, setBadgeStyle] = useState<NonNullable<SocialUser['badgeStyle']>>(
    currentUser.badgeStyle || 'check'
  );
  const [ghostMode, setGhostMode] = useState(Boolean(currentUser.ghostMode));
  const [moodStatus, setMoodStatus] = useState(currentUser.moodStatus || '');
  const [chatWallpaper, setChatWallpaper] = useState<ChatWallpaperTheme>(
    currentUser.chatWallpaper || 'default'
  );
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const L = {
    title: 'KUCHAT Plus ⭐',
    subtitle:
      lang === 'en'
        ? 'Telegram + Facebook + Snapchat superpowers in one hub'
        : lang === 'ar'
          ? 'مزايا تيليجرام + فيسبوك + سناب شات في مكان واحد'
          : 'تایبەتمەندییەکانی تیلیگرام + فەیسبووک + سناپچات لە یەک شوێندا',
    activeBadge:
      lang === 'en' ? 'Plus Active' : lang === 'ar' ? 'بلس مفعّل' : 'پڵەس چالاکە ✓',
    lockedBadge:
      lang === 'en' ? 'Standard Account' : lang === 'ar' ? 'حساب عادي' : 'هەژماری ئاسایی',
    saveBtn: lang === 'en' ? 'Save Plus Style' : lang === 'ar' ? 'حفظ مزايا بلس' : 'پاشەکەوتکردنی ڕێکخستنی پڵەس',
    reqBtn:
      lang === 'en'
        ? 'Request Plus Activation'
        : lang === 'ar'
          ? 'طلب تفعيل بلس من الإدارة'
          : 'داواکردنی چالاککردنی پڵەس لە ئەدمین',
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await onSavePlusSettings({
        frameStyle,
        badgeStyle,
        ghostMode,
        moodStatus: moodStatus.trim(),
        chatWallpaper,
        ...(isAdmin && !currentUser.isPlus ? { isPlus: true, verified: true } : {}),
      });
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={L.title}>
      <div className="kc-modal-card">
        <div className="kc-modal-header">
          <div className="kc-modal-title-group">
            <Crown size={22} style={{ color: 'var(--kc-warn)' }} />
            <div>
              <h3 style={{ margin: 0 }}>{L.title}</h3>
              <span className="kc-meta-line">{L.subtitle}</span>
            </div>
          </div>
          <button type="button" className="kc-icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className={`kc-alert-banner ${hasPlus ? 'warn' : ''}`}>
          <Sparkles size={18} style={{ color: 'var(--kc-warn)', flexShrink: 0 }} />
          <div>
            <strong>{hasPlus ? L.activeBadge : L.lockedBadge}</strong>
            <span className="kc-meta-line">
              {hasPlus
                ? 'هەموو تایبەتمەندییەکانی پڵەس بۆ هەژمارەکەت کراوەن.'
                : 'بۆ کردنەوەی هەموو ئەم تایبەتمەندییانە دەتوانیت داوای چالاککردن بکەیت.'}
            </span>
          </div>
        </div>

        {/* Showcase of Telegram + Facebook + Snapchat perks */}
        <div className="kc-plus-perks-grid">
          <div className="kc-comment-item">
            <strong>
              <BadgeCheck size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-accent)' }} /> باج و چوارچێوەی تیلیگرام
            </strong>
            <span className="kc-meta-line">تاج، ئەڵماس، بروسک و چوارچێوەی ڕەنگاوڕەنگ</span>
          </div>
          <div className="kc-comment-item">
            <strong>
              <Palette size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-accent)' }} /> پۆستی ڕەنگاوڕەنگ و ڕاپرسی
            </strong>
            <span className="kc-meta-line">پۆستی باکگراوندی فەیسبووک، ڕاپرسی و ڕیاکشنە تایبەتەکان</span>
          </div>
          <div className="kc-comment-item">
            <strong>
              <Timer size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-warn)' }} /> نامەی خۆسڕینەوەی سناپچات
            </strong>
            <span className="kc-meta-line">نامەی کاتدار (٣٠چ، ٥خ، ٢٤ک) + بینەری ستۆری</span>
          </div>
          <div className="kc-comment-item">
            <strong>
              <EyeOff size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-success)' }} /> مۆدی خێو (Ghost Mode)
            </strong>
            <span className="kc-meta-line">شاردنەوەی کاتی سەرهێڵبوون و باکگراوندی چات</span>
          </div>
          <div className="kc-comment-item">
            <strong>
              <Pin size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-accent)' }} /> پینکردنی پۆست و نامە
            </strong>
            <span className="kc-meta-line">چەسپاندنی پۆست و نامە گرنگەکان لە سەرەوە</span>
          </div>
          <div className="kc-comment-item">
            <strong>
              <Flame size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-danger)' }} /> ستۆری و ستیکەری تایبەت
            </strong>
            <span className="kc-meta-line">ستیکەری دۆخ و ڕەنگی جیاواز بۆ ستۆری</span>
          </div>
        </div>

        <form onSubmit={(e) => void handleSave(e)} className="kc-subsection">
          <label className="kc-meta-line">چوارچێوەی پڕۆفایل (Avatar Frame)</label>
          <div className="kc-btn-row">
            {FRAME_OPTIONS.map((f) => (
              <button
                key={f.id}
                type="button"
                disabled={!hasPlus}
                className={`kc-btn ${frameStyle === f.id ? 'primary' : ''}`}
                style={{ minHeight: 38, padding: '4px 10px', borderColor: f.color }}
                onClick={() => setFrameStyle(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <label className="kc-meta-line">ئایکۆنی تەنیشت ناو (Telegram Badge)</label>
          <div className="kc-btn-row">
            {BADGE_OPTIONS.map((b) => (
              <button
                key={b.id}
                type="button"
                disabled={!hasPlus}
                className={`kc-btn ${badgeStyle === b.id ? 'primary' : ''}`}
                style={{ minHeight: 38, padding: '4px 10px' }}
                onClick={() => setBadgeStyle(b.id)}
              >
                {b.label}
              </button>
            ))}
          </div>

          <label className="kc-meta-line">دۆخی ئێستا (Emoji Status)</label>
          <div className="kc-btn-row">
            {MOOD_PRESETS.map((m, idx) => (
              <button
                key={idx}
                type="button"
                disabled={!hasPlus}
                className={`kc-btn ${moodStatus === m ? 'primary' : ''}`}
                style={{ minHeight: 36, padding: '4px 9px', fontSize: '0.82rem' }}
                onClick={() => setMoodStatus(m)}
              >
                {m || 'بێ دۆخ'}
              </button>
            ))}
          </div>

          <label className="kc-meta-line">باکگراوندی چات (Chat Wallpaper)</label>
          <select
            className="kc-select"
            disabled={!hasPlus}
            value={chatWallpaper}
            onChange={(e) => setChatWallpaper(e.target.value as ChatWallpaperTheme)}
          >
            {WALLPAPERS.map((w) => (
              <option key={w.id} value={w.id}>
                {w.label}
              </option>
            ))}
          </select>

          <label className="kc-comment-item kc-roster-row" style={{ cursor: hasPlus ? 'pointer' : 'not-allowed' }}>
            <span>
              <EyeOff size={15} style={{ verticalAlign: 'middle' }} /> مۆدی شاراوە / Ghost Mode (شاردنەوەی دواسەرهێڵ)
            </span>
            <input
              type="checkbox"
              disabled={!hasPlus}
              checked={ghostMode}
              onChange={(e) => setGhostMode(e.target.checked)}
            />
          </label>

          {hasPlus ? (
            <button type="submit" className="kc-btn primary large" disabled={busy}>
              <Zap size={17} /> {L.saveBtn}
            </button>
          ) : (
            <button
              type="button"
              className="kc-btn primary large"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await onRequestPlus();
                  onClose();
                } finally {
                  setBusy(false);
                }
              }}
            >
              <Star size={17} /> {L.reqBtn}
            </button>
          )}
        </form>
      </div>
    </div>
  );
};
