import React, { useState } from 'react';
import {
  Eye,
  Film,
  Heart,
  MessageCircle,
  Send,
  Share2,
  UserPlus,
  Video,
  Volume2,
  VolumeX,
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
import { AvatarImg } from './AvatarImg';
import { sqliteStore } from '../db/sqliteStore';
import { playReactionSound } from '../services/callEngine';

interface ReelsViewProps {
  t: SocialStrings;
  lang: LangCode;
  reels: SocialPost[];
  userMap: Map<string, SocialUser>;
  currentUser: SocialUser;
  mediaLocked: boolean;
  onUploadReelFile: (file: File, caption: string) => Promise<void>;
  onToggleLike?: (post: SocialPost) => Promise<void>;
  onToggleReaction?: (post: SocialPost, emoji: string) => Promise<void>;
  hasPlusAccess?: boolean;
  onToggleFollow: (target: SocialUser) => Promise<void>;
  onOpenProfile: (uid: string) => void;
  onRecordView: (postId: string) => void;
  onAddComment: (post: SocialPost, text: string) => Promise<void>;
  onToast: (msg: string) => void;
}

export const ReelsView: React.FC<ReelsViewProps> = ({
  t,
  lang,
  reels,
  userMap,
  currentUser,
  mediaLocked,
  onUploadReelFile,
  onToggleReaction,
  hasPlusAccess = false,
  onToggleFollow,
  onOpenProfile,
  onRecordView,
  onAddComment,
  onToast,
}) => {
  const [muted, setMuted] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [reelFile, setReelFile] = useState<File | null>(null);
  const [reelCaption, setReelCaption] = useState('');
  const [uploading, setUploading] = useState(false);
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [reactTrayReelId, setReactTrayReelId] = useState<string | null>(null);
  const [floatingBurst, setFloatingBurst] = useState<{ reelId: string; key: number; emoji: string } | null>(null);
  const [commentText, setCommentText] = useState('');

  const reactionChoices = hasPlusAccess
    ? ['👍', '❤️', '😂', '🔥', '😮', '💎', '🚀']
    : ['👍', '❤️', '😂', '🔥', '😮'];

  const L = {
    title: 'ڕیلز · Reels',
    newReel: lang === 'en' ? 'New Reel' : lang === 'ar' ? 'ريلز جديد' : 'ڤیدیۆی نوێ',
    captionPh: lang === 'en' ? 'Write reel caption...' : lang === 'ar' ? 'وصف الفيديو...' : 'نووسین بۆ سەر ڤیدیۆی ڕیلز...',
    chooseVid: lang === 'en' ? 'Select Video' : lang === 'ar' ? 'اختر فيديو' : 'ڤیدیۆ هەڵبژێرە',
    publish: lang === 'en' ? 'Post Reel' : lang === 'ar' ? 'نشر الريلز' : 'بڵاوکردنەوەی ڕیلز',
    empty:
      lang === 'en'
        ? 'No video Reels yet. Upload the first vertical video!'
        : lang === 'ar'
          ? 'لا توجد فيديوهات ريلز بعد. انشر أول فيديو!'
          : 'هێشتا هیچ ڤیدیۆیەکی ڕیلز نییە. یەکەم ڤیدیۆ بڵاوبکەرەوە!',
    follow: lang === 'en' ? 'Follow' : lang === 'ar' ? 'متابعة' : 'فۆڵۆ',
    following: lang === 'en' ? 'Following' : lang === 'ar' ? 'متابَع' : 'فۆڵۆکراو',
  };

  const handleSubmitReel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reelFile || uploading) return;
    setUploading(true);
    try {
      await onUploadReelFile(reelFile, reelCaption);
      setReelFile(null);
      setReelCaption('');
      setShowUpload(false);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="kc-reels-container">
      <div className="kc-card kc-roster-row" style={{ flexDirection: 'row', alignItems: 'center' }}>
        <div className="kc-btn-row">
          <Film size={20} className="kc-accent-icon" />
          <strong>{L.title}</strong>
          <span className="kc-meta-line" style={{ display: 'inline' }}>
            ({reels.length})
          </span>
        </div>
        <div className="kc-btn-row">
          <button
            type="button"
            className="kc-icon-btn"
            onClick={() => setMuted((m) => !m)}
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <button
            type="button"
            className="kc-btn primary"
            disabled={mediaLocked}
            onClick={() => setShowUpload((v) => !v)}
          >
            <Video size={16} /> {L.newReel}
          </button>
        </div>
      </div>

      {showUpload && (
        <form className="kc-card" onSubmit={(e) => void handleSubmitReel(e)}>
          <input
            className="kc-input"
            placeholder={L.captionPh}
            value={reelCaption}
            onChange={(e) => setReelCaption(e.target.value)}
          />
          <div className="kc-btn-row">
            <label className="kc-btn" style={{ cursor: 'pointer' }}>
              <Video size={16} />
              <span>{reelFile ? reelFile.name : L.chooseVid}</span>
              <input
                type="file"
                accept="video/*"
                hidden
                onChange={(e) => setReelFile(e.target.files?.[0] || null)}
              />
            </label>
            <button type="submit" className="kc-btn primary" disabled={!reelFile || uploading}>
              <Send size={16} /> {uploading ? '...' : L.publish}
            </button>
          </div>
        </form>
      )}

      {reels.length === 0 ? (
        <div className="kc-card" style={{ textAlign: 'center', padding: 36 }}>
          <Film size={36} style={{ margin: '0 auto', color: 'var(--kc-muted)' }} />
          <span className="kc-meta-line">{L.empty}</span>
        </div>
      ) : (
        <div className="kc-reels-snap-list">
          {reels.map((reel) => {
            const author = userMap.get(reel.authorUid);
            const isFollowing = sqliteStore.isFollowing(currentUser.uid, reel.authorUid);
            const comments: SocialComment[] =
              activeCommentId === reel.id ? sqliteStore.listComments(reel.id) : [];

            return (
              <article key={reel.id} className="kc-reel-card">
                <div className="kc-reel-video-wrap">
                  <video
                    src={reel.mediaUrl}
                    controls
                    playsInline
                    loop
                    muted={muted}
                    preload="metadata"
                    onPlay={() => onRecordView(reel.id)}
                  />
                  <div className="kc-reel-overlay-bottom">
                    <div className="kc-author-row" style={{ cursor: 'pointer' }} onClick={() => onOpenProfile(reel.authorUid)}>
                      <AvatarImg user={author} name={reel.authorName} src={reel.authorAvatar} size={38} />
                      <div>
                        <strong style={{ color: '#fff' }}>{reel.authorName}</strong>
                        <span className="kc-meta-line" style={{ color: 'rgba(255,255,255,0.78)' }}>
                          @{reel.authorUsername} · {formatRelativeTime(reel.createdAt, lang)}
                        </span>
                      </div>
                    </div>
                    {reel.authorUid !== currentUser.uid && author && (
                      <button
                        type="button"
                        className={`kc-btn ${isFollowing ? '' : 'primary'}`}
                        style={{ minHeight: 34, padding: '2px 10px', fontSize: '0.78rem' }}
                        onClick={() => void onToggleFollow(author)}
                      >
                        <UserPlus size={14} /> {isFollowing ? L.following : L.follow}
                      </button>
                    )}
                  </div>
                </div>

                {reel.text && <div className="kc-post-body" style={{ padding: '4px 12px' }}>{reel.text}</div>}

                {reactTrayReelId === reel.id && (
                  <div className="kc-fb-reaction-tray" style={{ margin: '0 12px 6px' }}>
                    {reactionChoices.map((emoji) => {
                      const list = reel.reactions?.[emoji] || [];
                      const mine = list.includes(currentUser.uid);
                      return (
                        <button
                          key={emoji}
                          type="button"
                          className={`kc-fb-react-pill ${mine ? 'active' : ''}`}
                          onClick={() => {
                            playReactionSound();
                            const key = Date.now();
                            setFloatingBurst({ reelId: reel.id, key, emoji });
                            window.setTimeout(() => {
                              setFloatingBurst((cur) => (cur?.key === key ? null : cur));
                            }, 760);
                            if (onToggleReaction) void onToggleReaction(reel, emoji);
                            setReactTrayReelId(null);
                          }}
                        >
                          <span style={{ fontSize: '1.15rem' }}>{emoji}</span>
                          {list.length > 0 && <span className="mono">{list.length}</span>}
                        </button>
                      );
                    })}
                  </div>
                )}

                {(() => {
                  const reactionEntries = Object.entries(reel.reactions || {}).filter(
                    ([, uids]) => Array.isArray(uids) && uids.length > 0
                  );
                  const myEmoji = reactionEntries.find(([, uids]) => uids.includes(currentUser.uid))?.[0] || null;
                  const totalReacts = reactionEntries.reduce((sum, [, uids]) => sum + uids.length, 0);
                  const totalCount = (reel.likesCount || 0) + totalReacts;
                  return (
                    <div className="kc-post-actions" style={{ padding: '8px 12px', position: 'relative' }}>
                      {floatingBurst?.reelId === reel.id && (
                        <span key={floatingBurst.key} className="kc-react-float-burst" aria-hidden="true">
                          {floatingBurst.emoji}
                        </span>
                      )}
                      <button
                        type="button"
                        className={`kc-btn ${myEmoji || reel.likedByMe ? 'primary' : ''}`}
                        onClick={() => setReactTrayReelId((cur) => (cur === reel.id ? null : reel.id))}
                      >
                        {myEmoji ? <span style={{ fontSize: '1rem' }}>{myEmoji}</span> : <Heart size={16} />}{' '}
                        <span className="mono">{totalCount}</span>
                      </button>
                      <button
                        type="button"
                        className="kc-btn"
                        onClick={() => setActiveCommentId((cur) => (cur === reel.id ? null : reel.id))}
                      >
                        <MessageCircle size={16} /> <span className="mono">{reel.commentsCount || 0}</span>
                      </button>
                      <span className="kc-btn" style={{ cursor: 'default' }}>
                        <Eye size={16} /> <span className="mono">{reel.viewsCount || 0}</span>
                      </span>
                      <button
                        type="button"
                        className="kc-btn"
                        onClick={() => {
                          const url = buildShareLink({ reelId: reel.id });
                          void navigator.clipboard?.writeText(url);
                          onToast(t.copiedToast);
                        }}
                      >
                        <Share2 size={16} /> {t.share}
                      </button>
                    </div>
                  );
                })()}

                {activeCommentId === reel.id && (
                  <div className="kc-comments-box" style={{ padding: '10px 12px' }}>
                    {comments.map((c) => (
                      <div key={c.id} className="kc-comment-item">
                        <strong>{c.authorName}</strong> · <span className="kc-meta-line" style={{ display: 'inline' }}>@{c.authorUsername}</span>
                        <div>{c.text}</div>
                      </div>
                    ))}
                    <div className="kc-btn-row" style={{ flexWrap: 'nowrap' }}>
                      <input
                        className="kc-input"
                        placeholder={t.writeComment}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                      />
                      <button
                        type="button"
                        className="kc-btn primary"
                        onClick={async () => {
                          if (!commentText.trim()) return;
                          await onAddComment(reel, commentText.trim());
                          setCommentText('');
                        }}
                      >
                        <Send size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
