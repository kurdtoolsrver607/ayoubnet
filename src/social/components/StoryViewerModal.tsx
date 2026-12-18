import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Send, Sparkles, Trash2, X } from 'lucide-react';
import { type LangCode, type SocialStory, formatRelativeTime } from '../core/socialCore';

interface StoryViewerModalProps {
  lang: LangCode;
  stories: SocialStory[];
  activeIndex: number;
  currentUid: string;
  adminAccess?: boolean;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
  onReplyToStory: (story: SocialStory, text: string) => Promise<void>;
  onDeleteStory?: (story: SocialStory) => Promise<void>;
}

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({
  lang,
  stories,
  activeIndex,
  currentUid,
  adminAccess = false,
  onClose,
  onSelectIndex,
  onReplyToStory,
  onDeleteStory,
}) => {
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const story = stories[activeIndex];

  useEffect(() => {
    setConfirmDel(false);
  }, [activeIndex, story?.id]);

  if (!story) return null;

  const canDelete = Boolean(onDeleteStory && (story.authorUid === currentUid || adminAccess));

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = replyText.trim();
    if (!clean || sending) return;
    setSending(true);
    try {
      await onReplyToStory(story, clean);
      setReplyText('');
    } finally {
      setSending(false);
    }
  };

  const handleDeleteClick = async () => {
    if (!onDeleteStory || deleting) return;
    if (!confirmDel) {
      setConfirmDel(true);
      return;
    }
    setDeleting(true);
    try {
      await onDeleteStory(story);
      setConfirmDel(false);
    } finally {
      setDeleting(false);
    }
  };

  const viewersCount = story.viewerUids?.length || 0;
  const hrsLeft = Math.max(1, Math.ceil((story.expiresAt - Date.now()) / (60 * 60 * 1000)));

  return (
    <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={story.authorName}>
      <div className="kc-modal-card kc-story-viewer-card" style={{ background: story.bgGradient || 'var(--kc-surface)' }}>
        <div className="kc-modal-header">
          <div>
            <strong>{story.authorName}</strong>
            <span className="kc-meta-line">
              @{story.authorUsername} · {formatRelativeTime(story.createdAt, lang)} ·{' '}
              <Eye size={13} style={{ verticalAlign: 'middle' }} /> {viewersCount} · {hrsLeft}h
            </span>
          </div>
          <div className="kc-btn-row">
            {canDelete && (
              <button
                type="button"
                className={confirmDel ? 'kc-btn danger' : 'kc-icon-btn'}
                style={confirmDel ? { minHeight: 34, padding: '2px 10px', fontSize: '0.78rem' } : { color: '#ef4444' }}
                disabled={deleting}
                title={lang === 'en' ? 'Delete story' : 'سڕینەوەی ستۆری'}
                aria-label="Delete story"
                onClick={() => void handleDeleteClick()}
              >
                <Trash2 size={16} />
                {confirmDel && <span>{lang === 'en' ? 'Delete?' : 'دڵنیایت؟'}</span>}
              </button>
            )}
            {activeIndex > 0 && (
              <button
                type="button"
                className="kc-icon-btn"
                onClick={() => onSelectIndex(activeIndex - 1)}
                aria-label="Previous Story"
              >
                <ChevronRight size={18} />
              </button>
            )}
            {activeIndex < stories.length - 1 && (
              <button
                type="button"
                className="kc-icon-btn"
                onClick={() => onSelectIndex(activeIndex + 1)}
                aria-label="Next Story"
              >
                <ChevronLeft size={18} />
              </button>
            )}
            <button type="button" className="kc-icon-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
        </div>

        {story.stickerText && (
          <div className="kc-story-sticker-pill">
            <Sparkles size={14} /> {story.stickerText}
          </div>
        )}

        <div className="kc-story-stage">
          {story.mediaUrl && story.mediaKind === 'image' && (
            <img src={story.mediaUrl} alt={story.caption || story.authorName} />
          )}
          {story.mediaUrl && story.mediaKind === 'video' && (
            <video src={story.mediaUrl} controls autoPlay playsInline />
          )}
          {story.caption && <div className="kc-story-viewer-caption">{story.caption}</div>}
        </div>

        <form onSubmit={(e) => void handleSend(e)} className="kc-btn-row" style={{ flexWrap: 'nowrap' }}>
          <input
            className="kc-input"
            placeholder={
              lang === 'en'
                ? `Reply to ${story.authorName}...`
                : lang === 'ar'
                  ? `رد على قصة ${story.authorName}...`
                  : `وەڵام بدەرەوە بۆ ستۆریی ${story.authorName}...`
            }
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <button type="submit" className="kc-btn primary" disabled={sending}>
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
