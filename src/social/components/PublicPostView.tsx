import React, { useEffect, useState } from 'react';
import {
  Eye,
  Film,
  Heart,
  LogIn,
  MessageCircle,
  Share2,
} from 'lucide-react';
import {
  type LangCode,
  type SocialPost,
  type ThemeMode,
  buildShareLink,
  formatRelativeTime,
} from '../core/socialCore';
import { type SocialStrings } from '../i18n';
import { fetchRemotePostById, incrementPostViewRemote } from '../services/firebaseSocial';
import { AvatarImg } from './AvatarImg';

interface PublicPostViewProps {
  t: SocialStrings;
  lang: LangCode;
  theme: ThemeMode;
  postId: string;
  isReel?: boolean;
  onOpenLogin: () => void;
}

export const PublicPostView: React.FC<PublicPostViewProps> = ({
  t,
  lang,
  postId,
  isReel,
  onOpenLogin,
}) => {
  const [loading, setLoading] = useState(true);
  const [post, setPost] = useState<SocialPost | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    void (async () => {
      const found = await fetchRemotePostById(postId);
      if (!active) return;
      setPost(found);
      setLoading(false);
      if (found) {
        void incrementPostViewRemote(found.id);
      }
    })();
    return () => {
      active = false;
    };
  }, [postId]);

  const labels = {
    sharedHeader: isReel
      ? lang === 'en'
        ? 'Shared KUCHAT Reel'
        : lang === 'ar'
          ? 'ريلز مشارك من KUCHAT'
          : 'ڕیلزی هاوبەشکراو لە KUCHAT'
      : lang === 'en'
        ? 'Shared KUCHAT Post'
        : lang === 'ar'
          ? 'منشور مشارك من KUCHAT'
          : 'پۆستی هاوبەشکراو لە KUCHAT',
    loginBtn: lang === 'en' ? 'Log In / Join KUCHAT' : lang === 'ar' ? 'تسجيل الدخول إلى KUCHAT' : 'چوونەژوورەوە بۆ KUCHAT',
    notFound:
      lang === 'en'
        ? 'This post or video may have been deleted or is unavailable.'
        : lang === 'ar'
          ? 'هذا المنشور أو الفيديو غير متوفر أو تم حذفه.'
          : 'ئەم پۆستە یان ڤیدیۆیە نەدۆزرایەوە یان سڕاوەتەوە.',
    joinHint:
      lang === 'en'
        ? 'Sign in to like, comment, follow creators, and watch more Reels.'
        : lang === 'ar'
          ? 'سجل الدخول للإعجاب والتعليق ومشاهدة المزيد من الفيديوهات.'
          : 'بچۆ ژوورەوە بۆ لایک، کۆمێنت، فۆڵۆکردن و بینینی هەموو ڤیدیۆ و ستۆرییەکان.',
    loadingTxt: lang === 'en' ? 'Loading shared content...' : lang === 'ar' ? 'جاري تحميل المنشور...' : 'بارکردنی پۆستی هاوبەشکراو...',
    copiedTxt: lang === 'en' ? 'Link copied' : lang === 'ar' ? 'تم نسخ الرابط' : 'لینک کۆپی کرا ✓',
  };

  return (
    <div className="kc-shell" style={{ minHeight: '100vh', paddingBottom: 40 }}>
      <header className="kc-fb-header">
        <div className="kc-fb-brand">
          <span className="kc-brand-logo" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Film size={22} /> {t.appName}
          </span>
          <span className="kc-meta-line">{labels.sharedHeader}</span>
        </div>
        <button type="button" className="kc-btn primary" onClick={onOpenLogin}>
          <LogIn size={17} /> {labels.loginBtn}
        </button>
      </header>

      <main style={{ width: '100%', maxWidth: 620, margin: '20px auto', padding: '0 14px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {loading ? (
          <div className="kc-card" style={{ padding: 28, textAlign: 'center' }}>
            <span className="kc-meta-line">{labels.loadingTxt}</span>
          </div>
        ) : !post ? (
          <div className="kc-card" style={{ padding: 28, textAlign: 'center' }}>
            <strong>{labels.notFound}</strong>
            <button type="button" className="kc-btn primary" onClick={onOpenLogin}>
              <LogIn size={17} /> {labels.loginBtn}
            </button>
          </div>
        ) : (
          <article className="kc-card kc-feed-card">
            <div className="kc-post-head">
              <div className="kc-author-row">
                <AvatarImg name={post.authorName} src={post.authorAvatar} size={44} />
                <div>
                  <strong>{post.authorName}</strong>
                  <span className="kc-meta-line">
                    @{post.authorUsername} · {formatRelativeTime(post.createdAt, lang)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="kc-icon-btn"
                title={t.share}
                onClick={() => {
                  const url = buildShareLink(
                    post.mediaKind === 'video' ? { reelId: post.id } : { postId: post.id }
                  );
                  void navigator.clipboard?.writeText(url);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2500);
                }}
              >
                <Share2 size={17} />
              </button>
            </div>

            {copied && <div className="kc-alert-banner warn">{labels.copiedTxt}</div>}

            {post.text &&
              (post.bgTheme && post.bgTheme !== 'none' && !post.mediaUrl ? (
                <div className={`kc-post-colored kc-post-bg-${post.bgTheme}`}>{post.text}</div>
              ) : (
                <div className="kc-post-body">{post.text}</div>
              ))}

            {post.mediaUrl && post.mediaKind === 'image' && (
              <div className="kc-media-box">
                <img src={post.mediaUrl} alt="Shared media" />
              </div>
            )}

            {post.mediaUrl && post.mediaKind === 'video' && (
              <div className="kc-media-box">
                <video src={post.mediaUrl} controls autoPlay muted playsInline />
              </div>
            )}

            <div className="kc-post-actions">
              <span className="kc-btn" style={{ cursor: 'default' }}>
                <Heart size={16} /> <span className="mono">{post.likesCount || 0}</span>
              </span>
              <span className="kc-btn" style={{ cursor: 'default' }}>
                <MessageCircle size={16} /> <span className="mono">{post.commentsCount || 0}</span>
              </span>
              <span className="kc-btn" style={{ cursor: 'default' }}>
                <Eye size={16} /> <span className="mono">{(post.viewsCount || 0) + 1}</span>
              </span>
            </div>
          </article>
        )}

        <div className="kc-card" style={{ textAlign: 'center', padding: 20 }}>
          <span className="kc-meta-line">{labels.joinHint}</span>
          <button type="button" className="kc-btn kc-fb-primary large" onClick={onOpenLogin}>
            <LogIn size={18} /> {labels.loginBtn}
          </button>
        </div>
      </main>
    </div>
  );
};
