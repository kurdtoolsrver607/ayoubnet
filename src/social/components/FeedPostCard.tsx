import React, { useRef, useState } from 'react';
import {
  BadgeCheck,
  Bookmark,
  Crown,
  Edit3,
  Eye,
  Flag,
  Forward,
  Gem,
  Globe,
  MessageCircle,
  MoreHorizontal,
  Pin,
  Play,
  Repeat2,
  Send,
  Share2,
  Star,
  ThumbsUp,
  Trash2,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import {
  type LangCode,
  type SocialComment,
  type SocialPost,
  type SocialUser,
  buildShareLink,
  formatRelativeTime,
} from '../core/socialCore';
import { type SocialStrings } from '../i18n';
import { playReactionSound } from '../services/callEngine';
import { AvatarImg } from './AvatarImg';

interface FeedPostCardProps {
  post: SocialPost;
  author?: SocialUser;
  currentUser: SocialUser;
  lang: LangCode;
  t: SocialStrings;
  isFollowingAuthor: boolean;
  isSaved: boolean;
  adminAccess: boolean;
  hasPlusAccess: boolean;
  commentsOpen: boolean;
  comments: SocialComment[];
  commentInput: string;
  onChangeCommentInput: (val: string) => void;
  onSubmitComment: () => void;
  onToggleComments: () => void;
  onToggleLike?: () => void;
  onToggleReaction: (emoji: string) => void;
  onToggleFollow: (author: SocialUser) => void;
  onToggleSave: () => void;
  onTogglePin: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onRepost: () => void;
  onReport: () => void;
  onDismiss: () => void;
  onVotePoll: (optionId: string) => void;
  onOpenProfile: (uid: string) => void;
  onRecordView: () => void;
  onToast: (msg: string) => void;
  renderFormattedText: (text: string) => React.ReactNode;
}

function formatCompactCount(n: number): string {
  if (!n || n <= 0) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

export const FeedPostCard: React.FC<FeedPostCardProps> = ({
  post,
  author,
  currentUser,
  lang,
  t,
  isFollowingAuthor,
  isSaved,
  adminAccess,
  hasPlusAccess,
  commentsOpen,
  comments,
  commentInput,
  onChangeCommentInput,
  onSubmitComment,
  onToggleComments,
  onToggleReaction,
  onToggleFollow,
  onToggleSave,
  onTogglePin,
  onEdit,
  onDelete,
  onRepost,
  onReport,
  onDismiss,
  onVotePoll,
  onOpenProfile,
  onRecordView,
  onToast,
  renderFormattedText,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reactionBarOpen, setReactionBarOpen] = useState(false);
  const [floatingBurst, setFloatingBurst] = useState<{ key: number; emoji: string } | null>(null);
  const [translatedExpanded, setTranslatedExpanded] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const triggerReaction = (emoji: string) => {
    playReactionSound();
    const key = Date.now();
    setFloatingBurst({ key, emoji });
    window.setTimeout(() => {
      setFloatingBurst((cur) => (cur?.key === key ? null : cur));
    }, 760);
    onToggleReaction(emoji);
    setReactionBarOpen(false);
  };

  const reactionChoices = hasPlusAccess
    ? ['👍', '❤️', '😂', '🔥', '😮', '💎', '🚀']
    : ['👍', '❤️', '😂', '🔥', '😮'];

  const reactionEntries = Object.entries(post.reactions || {})
    .filter(([, uids]) => Array.isArray(uids) && uids.length > 0)
    .sort((a, b) => b[1].length - a[1].length);

  const myReactionEmoji = reactionEntries.find(([, uids]) => uids.includes(currentUser.uid))?.[0] || null;
  const totalReactionsCount = reactionEntries.reduce((sum, [, uids]) => sum + uids.length, 0);
  const combinedLikesDisplay = (post.likesCount || 0) + totalReactionsCount;
  const isReactedOrLiked = Boolean(post.likedByMe || myReactionEmoji);

  const topReactionIcons =
    reactionEntries.length > 0
      ? reactionEntries.slice(0, 2).map(([emoji]) => emoji)
      : combinedLikesDisplay > 0
        ? ['👍', '❤️']
        : ['👍'];

  const pollTotal = post.poll
    ? post.poll.options.reduce((sum, o) => sum + (o.voterUids?.length || 0), 0)
    : 0;

  const isOwnPost = post.authorUid === currentUser.uid;
  const isOnline = author && !author.ghostMode && Date.now() - (author.lastSeenAt || 0) < 5 * 60 * 1000;

  const followLabel =
    lang === 'en'
      ? isFollowingAuthor
        ? 'Following'
        : 'Follow'
      : lang === 'ar'
        ? isFollowingAuthor
          ? 'متابَع'
          : 'متابعة'
        : isFollowingAuthor
          ? 'فۆڵۆکراو'
          : 'فۆڵۆ';

  const translateLabel =
    lang === 'en'
      ? translatedExpanded
        ? 'Hide original'
        : 'See translation'
      : lang === 'ar'
        ? translatedExpanded
          ? 'إخفاء'
          : 'عرض الترجمة'
        : translatedExpanded
          ? 'داخستن'
          : 'بینینی دەق';

  const renderBadge = () => {
    if (!author) return null;
    const style = author.badgeStyle || 'check';
    if (author.isPlus || author.isAdmin) {
      if (style === 'crown') return <Crown size={14} style={{ color: '#f59e0b' }} />;
      if (style === 'diamond') return <Gem size={14} style={{ color: '#38bdf8' }} />;
      if (style === 'bolt') return <Zap size={14} style={{ color: '#f59e0b' }} />;
      if (style === 'star') return <Star size={14} style={{ color: '#f59e0b' }} />;
    }
    if (author.verified) {
      return <BadgeCheck size={14} style={{ color: '#3b82f6' }} />;
    }
    return null;
  };

  const handleToggleVideoPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setVideoPlaying(true);
      onRecordView();
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const handleToggleVideoMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    const nextMuted = !videoMuted;
    setVideoMuted(nextMuted);
    if (vid) vid.muted = nextMuted;
  };

  const handleShare = () => {
    const url = buildShareLink(
      post.mediaKind === 'video' ? { reelId: post.id } : { postId: post.id }
    );
    void navigator.clipboard?.writeText(url);
    onToast(t.copiedToast);
  };

  const targetAuthorForFollow: SocialUser = author || {
    uid: post.authorUid,
    username: post.authorUsername,
    displayName: post.authorName,
    avatarUrl: post.authorAvatar,
    lastSeenAt: post.createdAt,
    updatedAt: post.updatedAt,
    version: 1,
  };

  return (
    <article className="kc-fb-post-card" data-testid={`post-${post.id}`}>
      {post.pinned && (
        <div className="kc-fb-post-pinned">
          <Pin size={13} /> <span>پۆستی پینکراو</span>
        </div>
      )}

      {/* Facebook-style Post Header */}
      <div className="kc-fb-post-header">
        <div className="kc-fb-post-author-left">
          <AvatarImg
            user={author}
            name={post.authorName}
            src={post.authorAvatar}
            size={42}
            online={Boolean(isOnline)}
            onClick={() => onOpenProfile(post.authorUid)}
          />
          <div className="kc-fb-post-author-meta">
            <div className="kc-fb-post-name-row">
              <button
                type="button"
                className="kc-fb-author-btn"
                onClick={() => onOpenProfile(post.authorUid)}
              >
                {post.authorName}
              </button>
              {renderBadge()}
              {!isOwnPost && (
                <>
                  <span className="kc-fb-dot">·</span>
                  <button
                    type="button"
                    className={`kc-fb-follow-link ${isFollowingAuthor ? 'following' : ''}`}
                    onClick={() => onToggleFollow(targetAuthorForFollow)}
                  >
                    {followLabel}
                  </button>
                </>
              )}
            </div>
            <div className="kc-fb-post-subline">
              <span title={new Date(post.createdAt).toLocaleString()}>
                {formatRelativeTime(post.createdAt, lang)}
              </span>
              <span>·</span>
              <Globe size={12} />
              {post.feeling && <span>· {post.feeling}</span>}
              {post.location && <span>· 📍 {post.location}</span>}
              {adminAccess && post.syncStatus === 'queued' && <span>· {t.queuedBadge}</span>}
            </div>
          </div>
        </div>

        <div className="kc-fb-post-top-actions" style={{ position: 'relative' }}>
          <button
            type="button"
            className="kc-fb-top-icon-btn"
            aria-label="More options"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <MoreHorizontal size={20} />
          </button>
          <button
            type="button"
            className="kc-fb-top-icon-btn"
            aria-label="Hide post"
            onClick={onDismiss}
          >
            <X size={20} />
          </button>

          {menuOpen && (
            <>
              <div className="kc-sheet-backdrop" onClick={() => setMenuOpen(false)} />
              <div className="kc-fb-popover-menu" onMouseLeave={() => setMenuOpen(false)}>
                <div className="kc-sheet-handle" />
                <button
                type="button"
                className="kc-fb-popover-item"
                onClick={() => {
                  onToggleSave();
                  setMenuOpen(false);
                }}
              >
                <Bookmark size={16} style={{ color: isSaved ? 'var(--kc-warn)' : undefined }} />
                <span>{isSaved ? 'لابردن لە پاشەکەوت' : 'پاشەکەوتکردن'}</span>
              </button>
              <button
                type="button"
                className="kc-fb-popover-item"
                onClick={() => {
                  onRepost();
                  setMenuOpen(false);
                }}
              >
                <Repeat2 size={16} />
                <span>ڕیپۆستکردن</span>
              </button>
              <button
                type="button"
                className="kc-fb-popover-item"
                onClick={() => {
                  handleShare();
                  setMenuOpen(false);
                }}
              >
                <Share2 size={16} />
                <span>{t.share}</span>
              </button>
              {(hasPlusAccess || isOwnPost || adminAccess) && (
                <button
                  type="button"
                  className="kc-fb-popover-item"
                  onClick={() => {
                    onTogglePin();
                    setMenuOpen(false);
                  }}
                >
                  <Pin size={16} />
                  <span>{post.pinned ? 'لابردنی پین' : 'پینکردنی پۆست'}</span>
                </button>
              )}
              {(isOwnPost || adminAccess) && (
                <button
                  type="button"
                  className="kc-fb-popover-item"
                  onClick={() => {
                    onEdit();
                    setMenuOpen(false);
                  }}
                >
                  <Edit3 size={16} />
                  <span>{t.edit}</span>
                </button>
              )}
              <button
                type="button"
                className="kc-fb-popover-item"
                onClick={() => {
                  onReport();
                  setMenuOpen(false);
                }}
              >
                <Flag size={16} />
                <span>{t.report}</span>
              </button>
              {(isOwnPost || adminAccess) && (
                <button
                  type="button"
                  className="kc-fb-popover-item danger"
                  onClick={() => {
                    onDelete();
                    setMenuOpen(false);
                  }}
                >
                  <Trash2 size={16} />
                  <span>{t.delete}</span>
                </button>
              )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Post Body Text / Colored Status */}
      {post.text &&
        (post.bgTheme && post.bgTheme !== 'none' && !post.mediaUrl ? (
          <div style={{ padding: '4px 14px 10px' }}>
            <div className={`kc-post-colored kc-post-bg-${post.bgTheme}`}>
              {renderFormattedText(post.text)}
            </div>
          </div>
        ) : (
          <div className="kc-fb-post-text-wrap">
            <div className="kc-post-body">{renderFormattedText(post.text)}</div>
            {post.text.length > 18 && (
              <button
                type="button"
                className="kc-fb-see-translation"
                onClick={() => {
                  if (!translatedExpanded) {
                    void navigator.clipboard?.writeText(post.text);
                  }
                  setTranslatedExpanded((v) => !v);
                }}
              >
                {translateLabel}
              </button>
            )}
            {translatedExpanded && (
              <div className="kc-meta-line" style={{ marginTop: 4, fontSize: '0.78rem' }}>
                @{post.authorUsername} · {post.text}
              </div>
            )}
          </div>
        ))}

      {/* Repost Card */}
      {post.repostOf && (
        <div style={{ padding: '4px 14px 10px' }}>
          <div className="kc-repost-card">
            <span className="kc-meta-line">
              <Repeat2 size={13} style={{ verticalAlign: 'middle' }} />{' '}
              <strong>{post.repostOf.authorName}</strong> (@{post.repostOf.authorUsername})
            </span>
            <div>{post.repostOf.text}</div>
          </div>
        </div>
      )}

      {/* Poll Box */}
      {post.poll && (
        <div style={{ padding: '4px 14px 10px' }}>
          <div className="kc-poll-box">
            <strong>{post.poll.question}</strong>
            {post.poll.options.map((opt) => {
              const count = opt.voterUids?.length || 0;
              const pct = pollTotal > 0 ? Math.round((count / pollTotal) * 100) : 0;
              const voted = opt.voterUids?.includes(currentUser.uid);
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`kc-poll-opt ${voted ? 'voted' : ''}`}
                  onClick={() => onVotePoll(opt.id)}
                >
                  <span className="kc-poll-bar" style={{ width: `${pct}%` }} />
                  <span style={{ position: 'relative', zIndex: 1 }}>{opt.text}</span>
                  <span className="mono" style={{ position: 'relative', zIndex: 1 }}>
                    {pct}% ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Bleed Edge-to-Edge Media Stage */}
      {post.mediaUrl && post.mediaKind === 'image' && (
        <div className="kc-fb-media-stage">
          <img src={post.mediaUrl} alt="Post attachment" loading="lazy" />
        </div>
      )}

      {post.mediaUrl && post.mediaKind === 'video' && (
        <div className="kc-fb-media-stage" onClick={handleToggleVideoPlay}>
          <video
            ref={videoRef}
            src={post.mediaUrl}
            playsInline
            loop
            muted={videoMuted}
            preload="metadata"
            onPlay={() => {
              setVideoPlaying(true);
              onRecordView();
            }}
            onPause={() => setVideoPlaying(false)}
          />
          {!videoPlaying && (
            <button
              type="button"
              className="kc-fb-video-play-center"
              aria-label="Play video"
              onClick={(e) => {
                e.stopPropagation();
                handleToggleVideoPlay();
              }}
            >
              <Play size={28} fill="#ffffff" />
            </button>
          )}
          <button
            type="button"
            className="kc-fb-sound-fab"
            aria-label={videoMuted ? 'Unmute' : 'Mute'}
            onClick={handleToggleVideoMute}
          >
            {videoMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      )}

      {/* Expandable Single-Reaction Picker Bar */}
      {reactionBarOpen && (
        <div className="kc-fb-reaction-tray">
          {reactionChoices.map((emoji) => {
            const list = post.reactions?.[emoji] || [];
            const mine = list.includes(currentUser.uid);
            return (
              <button
                key={emoji}
                type="button"
                className={`kc-fb-react-pill ${mine ? 'active' : ''}`}
                onClick={() => triggerReaction(emoji)}
              >
                <span style={{ fontSize: '1.15rem' }}>{emoji}</span>
                {list.length > 0 && <span className="mono">{list.length}</span>}
              </button>
            );
          })}
        </div>
      )}

      {/* Screenshot-Exact Bottom Engagement Row */}
      <div className="kc-fb-footer-bar" style={{ position: 'relative' }}>
        {floatingBurst && (
          <span key={floatingBurst.key} className="kc-react-float-burst" aria-hidden="true">
            {floatingBurst.emoji}
          </span>
        )}
        <div className="kc-fb-footer-actions">
          <button
            type="button"
            className={`kc-fb-footer-btn ${isReactedOrLiked ? 'active' : ''}`}
            aria-expanded={reactionBarOpen}
            title="هەڵبژاردنی ڕیاکشن"
            onClick={() => setReactionBarOpen((v) => !v)}
          >
            {myReactionEmoji ? (
              <span style={{ fontSize: '1.05rem', lineHeight: 1 }}>{myReactionEmoji}</span>
            ) : (
              <ThumbsUp size={19} />
            )}
            <span className="mono">{formatCompactCount(combinedLikesDisplay)}</span>
          </button>

          <button
            type="button"
            className="kc-fb-footer-btn"
            onClick={onToggleComments}
          >
            <MessageCircle size={19} />
            <span className="mono">{formatCompactCount(post.commentsCount || 0)}</span>
          </button>

          <button
            type="button"
            className="kc-fb-footer-btn"
            onClick={handleShare}
          >
            <Forward size={19} />
            {typeof post.viewsCount === 'number' && post.viewsCount > 0 ? (
              <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <Eye size={14} /> {formatCompactCount(post.viewsCount)}
              </span>
            ) : (
              <span>{t.share}</span>
            )}
          </button>
        </div>

        {/* Opposite-side Reaction Summary Cluster */}
        <button
          type="button"
          className="kc-fb-react-summary-btn"
          title="هەڵبژاردنی یەک ڕیاکشن"
          onClick={() => setReactionBarOpen((v) => !v)}
        >
          <span className="kc-fb-react-stack">
            {topReactionIcons.map((em, idx) => (
              <span
                key={`${em}_${idx}`}
                className={`kc-fb-react-orb ${idx === 0 ? 'primary' : 'secondary'}`}
              >
                {em}
              </span>
            ))}
          </span>
        </button>
      </div>

      {/* Expandable Comments Drawer */}
      {commentsOpen && (
        <div className="kc-fb-comments-wrap">
          {comments.map((c) => (
            <div key={c.id} className="kc-comment-item">
              <strong>{c.authorName}</strong>{' '}
              <span className="kc-meta-line" style={{ display: 'inline' }}>
                @{c.authorUsername} · {formatRelativeTime(c.createdAt, lang)}
              </span>
              <div>{renderFormattedText(c.text)}</div>
            </div>
          ))}
          <div className="kc-btn-row" style={{ flexWrap: 'nowrap' }}>
            <input
              className="kc-input"
              placeholder={t.writeComment}
              value={commentInput}
              onChange={(e) => onChangeCommentInput(e.target.value)}
            />
            <button
              type="button"
              className="kc-btn primary"
              onClick={onSubmitComment}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </article>
  );
};
