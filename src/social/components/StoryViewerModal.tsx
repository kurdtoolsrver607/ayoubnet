import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Send, Sparkles, X } from 'lucide-react';
import { type LangCode, type SocialStory, formatRelativeTime } from '../core/socialCore';

interface StoryViewerModalProps {
  lang: LangCode;
  stories: SocialStory[];
  activeIndex: number;
  currentUid: string;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
  onReplyToStory: (story: SocialStory, text: string) => Promise<void>;
}

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({
  lang,
  stories,
  activeIndex,
  onClose,
  onSelectIndex,
  onReplyToStory,
}) => {
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);

  const story = stories[activeIndex];
  if (!story) return null;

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

  const viewersCount = story.viewerUids?.length || 0;

  return (
    <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={story.authorName}>
      <div className="kc-modal-card kc-story-viewer-card" style={{ background: story.bgGradient || 'var(--kc-surface)' }}>
        <div className="kc-modal-header">
          <div>
            <strong>{story.authorName}</strong>
            <span className="kc-meta-line">
              @{story.authorUsername} · {formatRelativeTime(story.createdAt, lang)} ·{' '}
              <Eye size={13} style={{ verticalAlign: 'middle' }} /> {viewersCount}
            </span>
          </div>
          <div className="kc-btn-row">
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
