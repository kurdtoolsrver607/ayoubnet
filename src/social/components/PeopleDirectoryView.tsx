import React, { useMemo, useState } from 'react';
import { Check, MessageCircle, Plus, Search, UserCheck, UserPlus, X } from 'lucide-react';
import {
  type FriendRequest,
  type LangCode,
  type SocialStory,
  type SocialUser,
  formatRelativeTime,
} from '../core/socialCore';
import { AvatarImg } from './AvatarImg';
import { sqliteStore } from '../db/sqliteStore';

interface PeopleDirectoryViewProps {
  lang: LangCode;
  currentUser: SocialUser;
  users: SocialUser[];
  stories: SocialStory[];
  friendRequests: FriendRequest[];
  friendUids?: string[];
  onOpenStory: (idx: number) => void;
  onCreateStoryClick: () => void;
  onOpenProfile: (uid: string) => void;
  onStartDm: (username: string) => void;
  onToggleFollow: (target: SocialUser) => Promise<void>;
  onSendFriendRequest: (target: SocialUser) => Promise<void>;
  onRespondFriendRequest: (req: FriendRequest, action: 'accepted' | 'rejected') => Promise<void>;
}

export const PeopleDirectoryView: React.FC<PeopleDirectoryViewProps> = ({
  lang,
  currentUser,
  users,
  stories,
  friendRequests,
  friendUids = [],
  onOpenStory,
  onCreateStoryClick,
  onOpenProfile,
  onStartDm,
  onToggleFollow,
  onSendFriendRequest,
  onRespondFriendRequest,
}) => {
  const [filter, setFilter] = useState<'active' | 'requests' | 'all'>('all');
  const [query, setQuery] = useState('');
  const [sentIds, setSentIds] = useState<string[]>([]);

  const activeUsers = useMemo(
    () =>
      users.filter(
        (u) => u.uid !== currentUser.uid && !u.ghostMode && Date.now() - (u.lastSeenAt || 0) < 10 * 60 * 1000
      ),
    [users, currentUser.uid]
  );

  const visibleUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = filter === 'active' ? activeUsers : users.filter((u) => u.uid !== currentUser.uid);
    if (!q) return base;
    return base.filter(
      (u) =>
        u.displayName.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        (u.bio || '').toLowerCase().includes(q)
    );
  }, [users, activeUsers, filter, query, currentUser.uid]);

  const L = {
    title: lang === 'en' ? 'People' : lang === 'ar' ? 'الأشخاص' : 'خەڵک و هاوڕێیان',
    addToStory: lang === 'en' ? 'Add to story' : lang === 'ar' ? 'إضافة لقصة' : 'زیادکردنی ستۆری',
    activeChip: lang === 'en' ? `${activeUsers.length} active` : lang === 'ar' ? `${activeUsers.length} نشط` : `${activeUsers.length} سەرهێڵ`,
    reqChip: lang === 'en' ? 'Friend requests' : lang === 'ar' ? 'طلبات الصداقة' : 'داواکاری هاوڕێیەتی',
    allChip: lang === 'en' ? 'All' : lang === 'ar' ? 'الكل' : 'هەموو',
    searchPh: lang === 'en' ? 'Search people by name or @username...' : lang === 'ar' ? 'ابحث عن أشخاص...' : 'گەڕان بۆ هاوڕێ بە ناو یان @username...',
    confirm: lang === 'en' ? 'Confirm' : lang === 'ar' ? 'تأكيد' : 'پەسەندکردن',
    addFriend: lang === 'en' ? 'Add friend' : lang === 'ar' ? 'إضافة صديق' : 'هاوڕێ زیادبکە',
    sent: lang === 'en' ? 'Sent' : lang === 'ar' ? 'تم الإرسال' : 'نێردرا ✓',
    noUsers: lang === 'en' ? 'No people match your search' : lang === 'ar' ? 'لا يوجد أشخاص' : 'کەس نەدۆزرایەوە',
    noReq: lang === 'en' ? 'No pending friend requests' : lang === 'ar' ? 'لا توجد طلبات صداقة' : 'هیچ داواکارییەکی نوێ نییە',
  };

  return (
    <div className="kc-people-view">
      <div className="kc-section-header">
        <h2 className="kc-page-title">{L.title}</h2>
      </div>

      {/* Tall Stories Strip matching Screenshot 4 */}
      <div className="kc-tall-stories-row">
        <button type="button" className="kc-tall-story-card create" onClick={onCreateStoryClick}>
          {currentUser.avatarUrl ? (
            <img src={currentUser.avatarUrl} alt={currentUser.displayName} className="kc-tall-story-bg" />
          ) : (
            <div className="kc-tall-story-bg fallback" />
          )}
          <div className="kc-tall-story-plus">
            <Plus size={20} />
          </div>
          <span className="kc-tall-story-name">{L.addToStory}</span>
        </button>

        {stories.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            className="kc-tall-story-card"
            style={{ background: st.bgGradient || undefined }}
            onClick={() => onOpenStory(idx)}
          >
            {st.mediaUrl && st.mediaKind === 'image' && (
              <img src={st.mediaUrl} alt={st.authorName} className="kc-tall-story-bg" />
            )}
            {st.mediaUrl && st.mediaKind === 'video' && (
              <video src={st.mediaUrl} muted playsInline className="kc-tall-story-bg" />
            )}
            <div className="kc-tall-story-ring">
              <AvatarImg name={st.authorName} src={st.authorAvatar} size={34} />
            </div>
            <span className="kc-tall-story-name">{st.authorName}</span>
          </button>
        ))}
      </div>

      {/* Filter Chips matching Screenshot 4 */}
      <div className="kc-filter-strip">
        <button
          type="button"
          className={`kc-filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          <span className="kc-online-dot" style={{ marginInlineEnd: 6 }} />
          {L.activeChip}
        </button>
        <button
          type="button"
          className={`kc-filter-btn ${filter === 'requests' ? 'active' : ''}`}
          onClick={() => setFilter('requests')}
        >
          {L.reqChip} {friendRequests.length > 0 ? `(${friendRequests.length})` : ''}
        </button>
        <button
          type="button"
          className={`kc-filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          {L.allChip}
        </button>
      </div>

      <div className="kc-search-pill-box">
        <Search size={17} style={{ color: 'var(--kc-muted)' }} />
        <input
          className="kc-search-bare"
          placeholder={L.searchPh}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button type="button" className="kc-msg-tool-btn" onClick={() => setQuery('')}>
            <X size={16} />
          </button>
        )}
      </div>

      {filter === 'requests' ? (
        <div className="kc-card">
          {friendRequests.length === 0 ? (
            <span className="kc-meta-line">{L.noReq}</span>
          ) : (
            friendRequests.map((req) => (
              <div key={req.id} className="kc-people-row">
                <div className="kc-author-row" style={{ cursor: 'pointer' }} onClick={() => onOpenProfile(req.fromUid)}>
                  <AvatarImg name={req.fromName} src={req.fromAvatar} size={50} />
                  <div>
                    <strong>{req.fromName}</strong>
                    <span className="kc-meta-line">
                      @{req.fromUsername} · {formatRelativeTime(req.createdAt, lang)}
                    </span>
                  </div>
                </div>
                <div className="kc-btn-row">
                  <button
                    type="button"
                    className="kc-btn primary"
                    style={{ minHeight: 38, padding: '4px 12px' }}
                    onClick={() => void onRespondFriendRequest(req, 'accepted')}
                  >
                    <Check size={15} /> {L.confirm}
                  </button>
                  <button
                    type="button"
                    className="kc-icon-btn"
                    style={{ minHeight: 38, minWidth: 38 }}
                    onClick={() => void onRespondFriendRequest(req, 'rejected')}
                    aria-label="Decline"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="kc-card">
          {visibleUsers.length === 0 ? (
            <span className="kc-meta-line">{L.noUsers}</span>
          ) : (
            visibleUsers.map((u) => {
              const online = !u.ghostMode && Date.now() - (u.lastSeenAt || 0) < 5 * 60 * 1000;
              const lastMin = !online && u.lastSeenAt ? `${Math.max(1, Math.min(59, Math.floor((Date.now() - u.lastSeenAt) / 60000)))}m` : undefined;
              const following = sqliteStore.isFollowing(currentUser.uid, u.uid);
              const isFriend = friendUids.includes(u.uid);
              const reqSent = sentIds.includes(u.uid);

              return (
                <div key={u.uid} className="kc-people-row">
                  <div className="kc-author-row" style={{ cursor: 'pointer', flex: 1 }} onClick={() => onOpenProfile(u.uid)}>
                    <AvatarImg user={u} size={50} online={online} lastActiveText={lastMin} />
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {u.displayName} {isFriend ? '· هاوڕێ ✓' : ''}
                      </strong>
                      <span className="kc-meta-line" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {u.statusNote || u.bio || `@${u.username}`}
                      </span>
                    </div>
                  </div>
                  <div className="kc-btn-row">
                    <button
                      type="button"
                      className={`kc-btn ${isFriend || reqSent ? '' : 'primary'}`}
                      style={{ minHeight: 36, padding: '4px 10px', fontSize: '0.8rem' }}
                      onClick={async () => {
                        if (isFriend) {
                          await onToggleFollow(u);
                        } else if (!reqSent) {
                          setSentIds((p) => [...p, u.uid]);
                          await onSendFriendRequest(u);
                          if (!following) await onToggleFollow(u);
                        }
                      }}
                    >
                      {isFriend ? (
                        <>
                          <UserCheck size={14} /> هاوڕێ ✓
                        </>
                      ) : reqSent ? (
                        L.sent
                      ) : (
                        <>
                          <UserPlus size={14} /> {L.addFriend}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="kc-icon-btn"
                      style={{ minHeight: 36, minWidth: 36 }}
                      onClick={() => onStartDm(u.username)}
                      title="Message"
                    >
                      <MessageCircle size={16} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
