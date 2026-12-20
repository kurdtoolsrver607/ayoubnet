import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  Camera,
  Check,
  Clock,
  Edit3,
  Flag,
  Forward,
  Globe,
  Image as ImageIcon,
  Info,
  Link2,
  Lock,
  LogOut,
  Mic,
  MoreHorizontal,
  MoreVertical,
  Palette,
  Pause,
  Phone,
  Pin,
  Play,
  Plus,
  Reply,
  Search,
  Send,
  Shield,
  Smile,
  SmilePlus,
  Square,
  ThumbsUp,
  Trash2,
  Type,
  UserPlus,
  Users,
  Video,
  WifiOff,
  X,
} from 'lucide-react';
import {
  type CallMediaType,
  type CallMode,
  type LangCode,
  type SocialChat,
  type SocialMessage,
  type SocialUser,
  buildShareLink,
  formatBytes,
  formatCallDuration,
} from '../core/socialCore';
import { type SocialStrings } from '../i18n';
import { playReactionSound } from '../services/callEngine';
import { AvatarImg } from './AvatarImg';

interface MessengerChatThreadProps {
  t: SocialStrings;
  lang: LangCode;
  chat: SocialChat;
  messages: SocialMessage[];
  allMembers: SocialUser[];
  allUsers: SocialUser[];
  currentUser: SocialUser;
  userMap: Map<string, SocialUser>;
  adminAccess: boolean;
  hasPlusAccess: boolean;
  mediaLocked: boolean;
  isMuted: boolean;
  msgInput: string;
  msgFile: File | null;
  msgExpireSec: number;
  recordingVoice: boolean;
  voiceSec: number;
  replyTarget: SocialMessage | null;
  editTarget: SocialMessage | null;
  showChatSearch: boolean;
  chatSearchQuery: string;
  onBack: () => void;
  onChangeMsgInput: (val: string) => void;
  onSelectMsgFile: (file: File | null) => void;
  onChangeExpireSec: (sec: number) => void;
  onToggleVoiceRecord: () => void;
  onSendMessage: (e: React.FormEvent) => void;
  onQuickSendText: (text: string) => void;
  onSetReplyTarget: (m: SocialMessage | null) => void;
  onSetEditTarget: (m: SocialMessage | null) => void;
  onForwardMessage: (m: SocialMessage) => void;
  onToggleMsgReaction: (m: SocialMessage, emoji: string) => void;
  onPinMessage: (msgId: string) => void;
  onDeleteMessage: (m: SocialMessage) => void;
  onReportMessage: (m: SocialMessage) => void;
  onReportChat: () => void;
  onToggleSearch: () => void;
  onChangeSearchQuery: (q: string) => void;
  onToggleMute: () => void;
  onLaunchCall: (mode: CallMode, mediaType: CallMediaType) => void;
  onOpenProfile: (uid: string) => void;
  onChatMemberAction: (
    targetUid: string,
    action: 'add' | 'kick' | 'ban' | 'unban' | 'make_admin' | 'remove_admin' | 'approve_join' | 'reject_join'
  ) => Promise<void>;
  onUpdateChatDetails: (patch: Partial<SocialChat>) => Promise<void>;
  onDeleteOrLeaveChat: () => Promise<void>;
  onOpenNewGroupModal: () => void;
  isBlockedByPrivacy?: boolean;
  onSendFriendRequestToPeer?: () => Promise<void>;
  onToast: (msg: string) => void;
  renderFormattedText: (text: string) => React.ReactNode;
}

const WAVE_BARS = [10, 18, 26, 14, 30, 22, 16, 28, 34, 20, 14, 28, 32, 18, 24, 15, 22, 12];

function formatMsgTime(ts: number): string {
  try {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function formatMsgDate(ts: number, lang: LangCode): string {
  try {
    const d = new Date(ts);
    const now = new Date();
    const sameDay =
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate();
    if (sameDay) {
      return lang === 'en' ? 'Today' : lang === 'ar' ? 'اليوم' : 'ئەمڕۆ';
    }
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}/${m}/${day}`;
  } catch {
    return '';
  }
}

function formatFullDateTime(ts: number): string {
  try {
    const d = new Date(ts);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const tm = formatMsgTime(ts);
    return `${y}/${m}/${day} · ${tm}`;
  } catch {
    return '';
  }
}

const VoiceNoteBubble: React.FC<{ src: string; mine: boolean }> = ({ src, mine }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <div className={`kc-msgr-voice-pill ${mine ? 'mine' : 'theirs'}`}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false);
          setCurrentTime(0);
        }}
      />
      <button
        type="button"
        className="kc-msgr-voice-play-btn"
        onClick={togglePlay}
        aria-label={playing ? 'Pause voice' : 'Play voice'}
      >
        {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
      </button>

      <div className="kc-msgr-waveform" onClick={togglePlay}>
        {WAVE_BARS.map((h, i) => {
          const filled = i / WAVE_BARS.length <= progressRatio;
          return (
            <span
              key={i}
              className={`kc-msgr-wave-bar ${filled ? 'filled' : ''} ${playing ? 'anim' : ''}`}
              style={{ height: h }}
            />
          );
        })}
      </div>

      <span className="kc-msgr-voice-dur mono">
        {formatCallDuration(playing ? currentTime : duration || 0)}
      </span>
    </div>
  );
};

export const MessengerChatThread: React.FC<MessengerChatThreadProps> = ({
  t,
  lang,
  chat,
  messages,
  allMembers,
  allUsers,
  currentUser,
  userMap,
  adminAccess,
  hasPlusAccess,
  mediaLocked,
  isMuted,
  msgInput,
  msgFile,
  msgExpireSec,
  recordingVoice,
  voiceSec,
  replyTarget,
  editTarget,
  showChatSearch,
  chatSearchQuery,
  onBack,
  onChangeMsgInput,
  onSelectMsgFile,
  onChangeExpireSec,
  onToggleVoiceRecord,
  onSendMessage,
  onQuickSendText,
  onSetReplyTarget,
  onSetEditTarget,
  onForwardMessage,
  onToggleMsgReaction,
  onPinMessage,
  onDeleteMessage,
  onReportMessage,
  onReportChat,
  onToggleSearch,
  onChangeSearchQuery,
  onToggleMute,
  onLaunchCall,
  onOpenProfile,
  onChatMemberAction,
  onUpdateChatDetails,
  onDeleteOrLeaveChat,
  onOpenNewGroupModal,
  isBlockedByPrivacy = false,
  onSendFriendRequestToPeer,
  onToast,
  renderFormattedText,
}) => {
  const [infoViewOpen, setInfoViewOpen] = useState(false);
  const [showAllMembers, setShowAllMembers] = useState(false);
  const [reactPickerMsgId, setReactPickerMsgId] = useState<string | null>(null);
  const [activeToolsMsgId, setActiveToolsMsgId] = useState<string | null>(null);
  const [floatingBurst, setFloatingBurst] = useState<{ msgId: string; key: number; emoji: string } | null>(null);
  const [showEmojiTray, setShowEmojiTray] = useState(false);
  const [showExtraTray, setShowExtraTray] = useState(false);
  const [playingVideoMsgId, setPlayingVideoMsgId] = useState<string | null>(null);
  const [renameMode, setRenameMode] = useState(false);
  const [renameDraft, setRenameDraft] = useState(chat.title);
  const [inviteUserInput, setInviteUserInput] = useState('');
  const [themeAccent, setThemeAccent] = useState<'blue' | 'gold' | 'emerald' | 'rose'>('blue');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const isRtl = lang !== 'en';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const canManageChat =
    adminAccess ||
    chat.createdBy === currentUser.uid ||
    (chat.adminUids || []).includes(currentUser.uid);

  const peerUser = useMemo(() => {
    if (chat.kind !== 'dm') return undefined;
    const otherUid = chat.memberUids.find((id) => id !== currentUser.uid);
    return otherUid ? userMap.get(otherUid) : undefined;
  }, [chat, currentUser.uid, userMap]);

  const headerTitle =
    chat.kind === 'dm'
      ? peerUser?.displayName || chat.title.replace(/\s*\(@[^)]+\)\s*$/, '')
      : chat.title;
  const headerAvatarSrc = peerUser ? peerUser.avatarUrl : chat.avatarUrl;
  const headerSubline =
    chat.kind === 'dm'
      ? peerUser && !peerUser.ghostMode && Date.now() - (peerUser.lastSeenAt || 0) < 5 * 60 * 1000
        ? lang === 'en'
          ? 'Active now'
          : 'ئێستا سەرهێڵە'
        : peerUser
          ? `@${peerUser.username}`
          : lang === 'en'
            ? 'Direct message'
            : 'چاتی تایبەت'
      : `${chat.memberUids.length} ${lang === 'en' ? 'members' : 'ئەندام'} · ${
          chat.isPrivate
            ? lang === 'en'
              ? 'Private'
              : lang === 'ar'
                ? 'خاص'
                : 'تایبەت'
            : lang === 'en'
              ? 'Public'
              : lang === 'ar'
                ? 'عام'
                : 'عام / گشتی'
        }`;

  const sharedMediaMessages = useMemo(
    () =>
      messages
        .filter((m) => !m.deleted && m.mediaUrl && (m.mediaKind === 'image' || m.mediaKind === 'video'))
        .slice(-18)
        .reverse(),
    [messages]
  );

  const seenAvatars = useMemo(() => {
    return allMembers.filter((m) => m.uid !== currentUser.uid).slice(0, 3);
  }, [allMembers, currentUser.uid]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length, chat.id]);

  useEffect(() => {
    setRenameDraft(chat.title);
    setInfoViewOpen(false);
  }, [chat.id, chat.title]);

  const msgReactChoices = hasPlusAccess
    ? ['👍', '❤️', '😂', '😮', '🔥', '💎']
    : ['👍', '❤️', '😂', '😮', '🔥'];

  const quickTrayEmojis = ['👍', '❤️', '😂', '🔥', '😍', '🙏', '☕', '🎉'];

  const accentHex =
    themeAccent === 'gold'
      ? '#eab308'
      : themeAccent === 'emerald'
        ? '#10b981'
        : themeAccent === 'rose'
          ? '#f43f5e'
          : '#5b7bff';

  // ---------------- FULL-SCREEN MESSENGER INFO VIEW (Screenshots 1 & 2) ----------------
  if (infoViewOpen) {
    return (
      <div className="kc-msgr-info-view">
        <div className="kc-msgr-info-topbar">
          <button
            type="button"
            className="kc-msgr-icon-plain"
            onClick={() => setInfoViewOpen(false)}
            aria-label="Back to chat"
          >
            <BackIcon size={22} />
          </button>
          <button
            type="button"
            className="kc-msgr-icon-plain"
            onClick={() => setRenameMode((v) => !v)}
            aria-label="Chat options"
          >
            <MoreVertical size={20} />
          </button>
        </div>

        <div className="kc-msgr-info-scroll">
          {/* Centered Avatar + Title */}
          <div className="kc-msgr-info-hero">
            <AvatarImg user={peerUser} name={headerTitle} src={headerAvatarSrc} size={86} />
            <h2 className="kc-msgr-info-title">{headerTitle}</h2>
            <span className="kc-meta-line">
              {chat.kind === 'dm'
                ? peerUser
                  ? `@${peerUser.username}`
                  : ''
                : `@${chat.handle}${chat.inviteCode ? ` · ${chat.inviteCode}` : ''} · ${
                    chat.isPrivate
                      ? lang === 'en'
                        ? 'Private'
                        : lang === 'ar'
                          ? 'خاص'
                          : 'تایبەت'
                      : lang === 'en'
                        ? 'Public'
                        : lang === 'ar'
                          ? 'عام'
                          : 'عام / گشتی'
                  }`}
            </span>

            {renameMode && canManageChat && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!renameDraft.trim()) return;
                  await onUpdateChatDetails({ title: renameDraft.trim() });
                  setRenameMode(false);
                }}
                className="kc-btn-row"
                style={{ width: '100%', maxWidth: 320, marginTop: 6 }}
              >
                <input
                  className="kc-input"
                  value={renameDraft}
                  onChange={(e) => setRenameDraft(e.target.value)}
                  placeholder="ناوی نوێ..."
                />
                <button type="submit" className="kc-btn primary">
                  <Check size={16} />
                </button>
              </form>
            )}

            {/* 4 Circular Quick Action Buttons (Invite | Rename | Search | Customize) */}
            <div className="kc-msgr-quick-circles">
              <button
                type="button"
                className="kc-msgr-quick-col"
                onClick={() => {
                  const url =
                    chat.kind === 'dm'
                      ? buildShareLink({ userHandle: peerUser?.username || '' })
                      : buildShareLink({ joinHandle: chat.handle });
                  void navigator.clipboard?.writeText(url);
                  onToast(`${t.copiedToast}`);
                }}
              >
                <span className="kc-msgr-quick-orb">
                  <UserPlus size={20} />
                </span>
                <span>{lang === 'en' ? 'Invite' : 'بانگهێشت'}</span>
              </button>

              <button
                type="button"
                className="kc-msgr-quick-col"
                onClick={() => {
                  if (canManageChat) {
                    setRenameMode((v) => !v);
                  } else if (peerUser) {
                    onOpenProfile(peerUser.uid);
                  }
                }}
              >
                <span className="kc-msgr-quick-orb">
                  <Type size={20} />
                </span>
                <span>{lang === 'en' ? 'Name' : 'ناو'}</span>
              </button>

              <button
                type="button"
                className="kc-msgr-quick-col"
                onClick={() => {
                  setInfoViewOpen(false);
                  onToggleSearch();
                }}
              >
                <span className="kc-msgr-quick-orb">
                  <Search size={20} />
                </span>
                <span>{lang === 'en' ? 'Search' : 'گەڕان'}</span>
              </button>

              <button
                type="button"
                className="kc-msgr-quick-col"
                onClick={() => {
                  const order: Array<'blue' | 'gold' | 'emerald' | 'rose'> = [
                    'blue',
                    'gold',
                    'emerald',
                    'rose',
                  ];
                  const next = order[(order.indexOf(themeAccent) + 1) % order.length];
                  setThemeAccent(next);
                  onToast(`ڕەنگی چات گۆڕدرا ✓`);
                }}
              >
                <span className="kc-msgr-quick-orb">
                  <Palette size={20} style={{ color: accentHex }} />
                </span>
                <span>{lang === 'en' ? 'Theme' : 'ڕەنگ'}</span>
              </button>
            </div>
          </div>

          {/* Horizontal Members Strip */}
          <div className="kc-msgr-info-section">
            <div className="kc-msgr-section-head">
              <strong>
                {allMembers.length} {lang === 'en' ? 'members' : 'ئەندام'}
              </strong>
              <button
                type="button"
                className="kc-msgr-link-btn"
                onClick={() => setShowAllMembers((v) => !v)}
              >
                {showAllMembers ? (lang === 'en' ? 'Less' : 'کەمتر') : lang === 'en' ? 'See all' : 'هەموو'}
              </button>
            </div>

            <div className="kc-msgr-members-strip">
              {allMembers.map((m) => {
                const online = !m.ghostMode && Date.now() - (m.lastSeenAt || 0) < 5 * 60 * 1000;
                return (
                  <button
                    key={m.uid}
                    type="button"
                    className="kc-msgr-member-chip"
                    onClick={() => onOpenProfile(m.uid)}
                  >
                    <AvatarImg user={m} size={50} online={online} />
                    <span>{m.displayName.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Expandable Full Member & Admin Management List */}
            {showAllMembers && (
              <div className="kc-subsection" style={{ marginTop: 10 }}>
                {canManageChat && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const clean = inviteUserInput.trim().replace(/^@+/, '').toLowerCase();
                      if (!clean) return;
                      const found = allUsers.find((u) => u.username === clean);
                      if (!found) {
                        onToast('ئەو یوزەرە نەدۆزرایەوە');
                        return;
                      }
                      await onChatMemberAction(found.uid, 'add');
                      setInviteUserInput('');
                      onToast(`${found.displayName} زیادکرا ✓`);
                    }}
                    className="kc-btn-row"
                    style={{ flexWrap: 'nowrap' }}
                  >
                    <input
                      className="kc-input"
                      placeholder="@یوزەرنەیم زیادبکە..."
                      value={inviteUserInput}
                      onChange={(e) => setInviteUserInput(e.target.value)}
                    />
                    <button type="submit" className="kc-btn primary">
                      <UserPlus size={15} />
                    </button>
                  </form>
                )}

                {allMembers.map((m) => {
                  const isGroupAdmin =
                    m.uid === chat.createdBy || (chat.adminUids || []).includes(m.uid);
                  return (
                    <div key={m.uid} className="kc-people-row">
                      <div
                        className="kc-author-row"
                        style={{ cursor: 'pointer' }}
                        onClick={() => onOpenProfile(m.uid)}
                      >
                        <AvatarImg user={m} size={38} />
                        <div>
                          <strong>
                            {m.displayName} {isGroupAdmin ? '⭐' : ''}
                          </strong>
                          <span className="kc-meta-line">@{m.username}</span>
                        </div>
                      </div>
                      {canManageChat && m.uid !== currentUser.uid && (
                        <div className="kc-btn-row">
                          <button
                            type="button"
                            className="kc-btn"
                            style={{ minHeight: 32, padding: '2px 8px', fontSize: '0.76rem' }}
                            onClick={() =>
                              void onChatMemberAction(
                                m.uid,
                                isGroupAdmin ? 'remove_admin' : 'make_admin'
                              )
                            }
                          >
                            <Shield size={13} /> {isGroupAdmin ? 'لابردنی ئەدمین' : 'ئەدمین'}
                          </button>
                          <button
                            type="button"
                            className="kc-btn danger"
                            style={{ minHeight: 32, padding: '2px 8px', fontSize: '0.76rem' }}
                            onClick={() => void onChatMemberAction(m.uid, 'kick')}
                          >
                            دەرکردن
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Pending Join Requests (Admin Only for Private/Managed Groups) */}
          {chat.kind !== 'dm' && canManageChat && (chat.pendingJoinUids || []).length > 0 && (
            <div className="kc-msgr-info-section">
              <div className="kc-msgr-section-head">
                <strong>
                  <Lock size={14} style={{ verticalAlign: 'middle' }} />{' '}
                  {lang === 'en'
                    ? 'Join requests'
                    : lang === 'ar'
                      ? 'طلبات الانضمام'
                      : 'داواکارییەکانی چوونەژوورەوە'}{' '}
                  ({(chat.pendingJoinUids || []).length})
                </strong>
              </div>
              <div className="kc-subsection">
                {(chat.pendingJoinUids || []).map((reqUid) => {
                  const reqUser = userMap.get(reqUid);
                  return (
                    <div key={reqUid} className="kc-people-row">
                      <div
                        className="kc-author-row"
                        style={{ cursor: 'pointer' }}
                        onClick={() => onOpenProfile(reqUid)}
                      >
                        <AvatarImg user={reqUser} name={reqUser?.displayName || reqUid} size={38} />
                        <div>
                          <strong>{reqUser?.displayName || 'بەکارهێنەری KUCHAT'}</strong>
                          <span className="kc-meta-line">
                            {reqUser ? `@${reqUser.username}` : reqUid.slice(0, 10)}
                          </span>
                        </div>
                      </div>
                      <div className="kc-btn-row">
                        <button
                          type="button"
                          className="kc-btn primary"
                          style={{ minHeight: 32, padding: '2px 10px', fontSize: '0.76rem' }}
                          onClick={() => void onChatMemberAction(reqUid, 'approve_join')}
                        >
                          <Check size={13} /> {lang === 'en' ? 'Approve' : lang === 'ar' ? 'قبول' : 'پەسەندکردن'}
                        </button>
                        <button
                          type="button"
                          className="kc-btn danger"
                          style={{ minHeight: 32, padding: '2px 10px', fontSize: '0.76rem' }}
                          onClick={() => void onChatMemberAction(reqUid, 'reject_join')}
                        >
                          <X size={13} /> {lang === 'en' ? 'Reject' : lang === 'ar' ? 'رفض' : 'ڕەتکردنەوە'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Shared Media Grid (Chat info) */}
          {sharedMediaMessages.length > 0 && (
            <div className="kc-msgr-info-section">
              <div className="kc-msgr-section-head">
                <strong>{lang === 'en' ? 'Chat info · Media' : 'میدیا و وێنەکانی چات'}</strong>
                <span className="kc-meta-line mono">{sharedMediaMessages.length}</span>
              </div>
              <div className="kc-msgr-media-grid">
                {sharedMediaMessages.map((sm) => (
                  <button
                    key={sm.id}
                    type="button"
                    className="kc-msgr-grid-tile"
                    onClick={() => {
                      setInfoViewOpen(false);
                      setPlayingVideoMsgId(sm.id);
                    }}
                  >
                    {sm.mediaKind === 'video' ? (
                      <>
                        <video src={sm.mediaUrl} muted playsInline preload="metadata" />
                        <span className="kc-msgr-grid-play">
                          <Play size={18} fill="#ffffff" />
                        </span>
                      </>
                    ) : (
                      <img src={sm.mediaUrl} alt="Shared media" loading="lazy" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions List (Screenshot 1) */}
          <div className="kc-msgr-info-list">
            {chat.pinnedMessageId && (
              <button
                type="button"
                className="kc-msgr-list-row"
                onClick={() => setInfoViewOpen(false)}
              >
                <Pin size={20} />
                <div>
                  <strong>{lang === 'en' ? 'Pinned messages' : 'پەیامە پینکراوەکان'}</strong>
                  <span className="kc-meta-line">1 پەیامی پینکراو</span>
                </div>
              </button>
            )}

            {chat.kind !== 'dm' && (
              <button
                type="button"
                className="kc-msgr-list-row"
                onClick={() => {
                  const url = buildShareLink({ joinHandle: chat.handle });
                  void navigator.clipboard?.writeText(url);
                  onToast(t.copiedToast);
                }}
              >
                <Link2 size={20} />
                <div>
                  <strong>{lang === 'en' ? 'Invite link' : 'لینکی بانگهێشتنامە'}</strong>
                  <span className="kc-meta-line">
                    {chat.isPrivate
                      ? `${chat.inviteCode || `@${chat.handle}`} · پێویستی بە پەسەندکردنی ئەدمینە`
                      : chat.inviteCode
                        ? `On · ${chat.inviteCode}`
                        : `@${chat.handle}`}
                  </span>
                </div>
              </button>
            )}

            {chat.kind !== 'dm' && canManageChat && (
              <button
                type="button"
                className="kc-msgr-list-row"
                onClick={async () => {
                  const nextPrivate = !chat.isPrivate;
                  await onUpdateChatDetails({ isPrivate: nextPrivate });
                  onToast(
                    nextPrivate
                      ? 'گروپ کرا بە تایبەت (کەس ناتوانێت بەبێ پەسەندکردن بێتە ژوورەوە) 🔒'
                      : 'گروپ کرا بە گشتی / عام 🌐'
                  );
                }}
              >
                {chat.isPrivate ? <Lock size={20} /> : <Globe size={20} />}
                <div>
                  <strong>
                    {lang === 'en'
                      ? `Group type: ${chat.isPrivate ? 'Private' : 'Public'}`
                      : lang === 'ar'
                        ? `نوع المجموعة: ${chat.isPrivate ? 'خاص' : 'عام'}`
                        : `جۆری گروپ: ${chat.isPrivate ? 'تایبەت' : 'عام / گشتی'}`}
                  </strong>
                  <span className="kc-meta-line">
                    {chat.isPrivate
                      ? 'تەنها ئەدمین دەتوانێت ئەندام زیاد بکات یان قبوڵی بکات (کلیک بکە بۆ گۆڕین)'
                      : 'هەر کەسێک دەتوانێت جۆین بکات (کلیک بکە بۆ گۆڕین بۆ تایبەت)'}
                  </span>
                </div>
              </button>
            )}

            <div className="kc-msgr-list-divider-label">
              {lang === 'en' ? 'Actions' : 'کردارەکان'}
            </div>

            <button type="button" className="kc-msgr-list-row" onClick={onToggleMute}>
              {isMuted ? <BellOff size={20} /> : <Bell size={20} />}
              <div>
                <strong>
                  {isMuted
                    ? lang === 'en'
                      ? `Unmute ${headerTitle}`
                      : `چالاککردنەوەی دەنگ (${headerTitle})`
                    : lang === 'en'
                      ? `Mute ${headerTitle}`
                      : `میوتکردنی ${headerTitle}`}
                </strong>
                <span className="kc-meta-line">
                  {isMuted ? 'میوتکراوە' : 'ئاگادارکردنەوەکان کاران'}
                </span>
              </div>
            </button>

            {adminAccess && (
              <>
                <button
                  type="button"
                  className="kc-msgr-list-row"
                  onClick={() => {
                    setInfoViewOpen(false);
                    onLaunchCall('offline_direct', 'audio');
                  }}
                >
                  <WifiOff size={20} />
                  <div>
                    <strong>{t.callOfflineDirect}</strong>
                    <span className="kc-meta-line">پەیوەندی ئۆفڵاین / ڕاستەوخۆ (Admin)</span>
                  </div>
                </button>

                <button
                  type="button"
                  className="kc-msgr-list-row"
                  onClick={() => {
                    setInfoViewOpen(false);
                    onLaunchCall('offline_group', 'audio');
                  }}
                >
                  <Users size={20} />
                  <div>
                    <strong>{t.callOfflineGroup}</strong>
                    <span className="kc-meta-line">وۆکی تۆکی بۆ هەموو ئەندامانی گروپ (Admin)</span>
                  </div>
                </button>
              </>
            )}

            <button
              type="button"
              className="kc-msgr-list-row"
              onClick={() => {
                setInfoViewOpen(false);
                onOpenNewGroupModal();
              }}
            >
              <Users size={20} />
              <div>
                <strong>{lang === 'en' ? 'Create a new group chat' : 'دروستکردنی گروپ چاتێکی نوێ'}</strong>
              </div>
            </button>

            <div className="kc-msgr-list-divider-label">
              {lang === 'en' ? 'Privacy & support' : 'پاراستن و پاڵپشتی'}
            </div>

            <button type="button" className="kc-msgr-list-row" onClick={onReportChat}>
              <AlertTriangle size={20} />
              <div>
                <strong>{lang === 'en' ? 'Report' : 'ڕاپۆرتکردن'}</strong>
                <span className="kc-meta-line">ناردنی سکاڵا یان تێبینی بۆ ئەدمین</span>
              </div>
            </button>

            <button
              type="button"
              className="kc-msgr-list-row danger"
              onClick={() => void onDeleteOrLeaveChat()}
            >
              <LogOut size={20} />
              <div>
                <strong>
                  {canManageChat
                    ? lang === 'en'
                      ? 'Delete chat'
                      : 'سڕینەوەی چات / گروپ'
                    : lang === 'en'
                      ? 'Leave chat'
                      : 'دەرچوون لە چات'}
                </strong>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- MAIN MESSENGER OLED CHAT THREAD (Screenshots 2 & 5) ----------------
  return (
    <div className="kc-msgr-thread-shell">
      {/* Messenger Top Bar */}
      <div className="kc-msgr-topbar">
        <div className="kc-msgr-topbar-left">
          <button
            type="button"
            className="kc-msgr-icon-accent"
            style={{ color: accentHex }}
            onClick={onBack}
            aria-label="Back to chat list"
          >
            <BackIcon size={22} />
          </button>

          <button
            type="button"
            className="kc-msgr-peer-btn"
            onClick={() => setInfoViewOpen(true)}
          >
            <AvatarImg
              user={peerUser}
              name={headerTitle}
              src={headerAvatarSrc}
              size={38}
              online={Boolean(
                peerUser &&
                  !peerUser.ghostMode &&
                  Date.now() - (peerUser.lastSeenAt || 0) < 5 * 60 * 1000
              )}
            />
            <div style={{ minWidth: 0, textAlign: 'start' }}>
              <strong className="kc-msgr-peer-title">
                {chat.kind !== 'dm' && chat.isPrivate && (
                  <Lock size={13} style={{ verticalAlign: 'middle', marginInlineEnd: 4, opacity: 0.85 }} />
                )}
                {headerTitle}
              </strong>
              <span className="kc-msgr-peer-sub">{headerSubline}</span>
            </div>
          </button>
        </div>

        <div className="kc-msgr-topbar-right">
          <button
            type="button"
            className="kc-msgr-icon-accent"
            style={{ color: accentHex }}
            title={t.callOnlineAudio}
            onClick={() => onLaunchCall('online', 'audio')}
          >
            <Phone size={21} />
          </button>
          <button
            type="button"
            className="kc-msgr-icon-accent"
            style={{ color: accentHex }}
            title={t.callOnlineVideo}
            onClick={() => onLaunchCall('online', 'video')}
          >
            <Video size={22} />
          </button>
          <button
            type="button"
            className="kc-msgr-icon-accent"
            style={{ color: accentHex }}
            title="زانیاری چات"
            onClick={() => setInfoViewOpen(true)}
          >
            <Info size={21} />
          </button>
        </div>
      </div>

      {/* Optional In-Chat Search Bar */}
      {showChatSearch && (
        <div className="kc-msgr-search-bar">
          <Search size={16} style={{ color: 'var(--kc-muted)' }} />
          <input
            className="kc-search-bare"
            placeholder="گەڕان لە ناو ئەم چاتەدا..."
            value={chatSearchQuery}
            onChange={(e) => onChangeSearchQuery(e.target.value)}
            autoFocus
          />
          <button type="button" className="kc-msg-tool-btn" onClick={onToggleSearch}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Pinned Message Banner */}
      {chat.pinnedMessageId &&
        (() => {
          const pinnedMsg = messages.find((x) => x.id === chat.pinnedMessageId);
          if (!pinnedMsg) return null;
          return (
            <div className="kc-pinned-banner">
              <span>
                <Pin size={13} style={{ verticalAlign: 'middle' }} />{' '}
                <strong>{pinnedMsg.senderName}:</strong> {(pinnedMsg.text || '[Media]').slice(0, 64)}
              </span>
              {canManageChat && (
                <button
                  type="button"
                  className="kc-msg-tool-btn"
                  onClick={() => onPinMessage(pinnedMsg.id)}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          );
        })()}

      {/* Messages Scroll Canvas */}
      <div
        ref={scrollRef}
        className={`kc-msgr-scroll ${
          currentUser.chatWallpaper && currentUser.chatWallpaper !== 'default'
            ? `kc-wallpaper-${currentUser.chatWallpaper}`
            : ''
        }`}
      >
        {messages.length === 0 ? (
          <div style={{ margin: 'auto', textAlign: 'center', padding: 24 }}>
            <AvatarImg user={peerUser} name={headerTitle} src={headerAvatarSrc} size={64} />
            <h3 style={{ margin: '10px 0 4px' }}>{headerTitle}</h3>
            <span className="kc-meta-line">سەرەتا نامەیەک یان دەنگ بنێرە...</span>
          </div>
        ) : (
          messages.map((m, idx) => {
            const mine = m.senderUid === currentUser.uid;
            const senderProfile = userMap.get(m.senderUid);
            const isLast = idx === messages.length - 1;
            const prevMsg = idx > 0 ? messages[idx - 1] : null;
            const prevDateStr = prevMsg ? formatMsgDate(prevMsg.createdAt, lang) : '';
            const curDateStr = formatMsgDate(m.createdAt, lang);
            const showDateSep = !prevMsg || prevDateStr !== curDateStr;

            const reactionPairs = Object.entries(m.reactions || {}).filter(
              ([, uids]) => Array.isArray(uids) && uids.length > 0
            );
            const myMsgReaction = reactionPairs.find(([, uids]) => uids.includes(currentUser.uid))?.[0] || null;
            const isMediaOnly =
              !m.deleted &&
              Boolean(m.mediaUrl) &&
              (m.mediaKind === 'image' || m.mediaKind === 'video') &&
              !m.text;

            const nextMsg = idx < messages.length - 1 ? messages[idx + 1] : null;
            const samePrev =
              Boolean(prevMsg) &&
              prevMsg!.senderUid === m.senderUid &&
              prevDateStr === curDateStr &&
              m.createdAt - prevMsg!.createdAt < 4 * 60 * 1000;
            const sameNext =
              Boolean(nextMsg) &&
              nextMsg!.senderUid === m.senderUid &&
              formatMsgDate(nextMsg!.createdAt, lang) === curDateStr &&
              nextMsg!.createdAt - m.createdAt < 4 * 60 * 1000;

            const groupClass = `${samePrev ? 'grp-prev' : ''} ${sameNext ? 'grp-next' : ''}`.trim();
            const menuOpen = activeToolsMsgId === m.id;
            const showReactPicker = reactPickerMsgId === m.id;

            const triggerMsgReaction = (emoji: string) => {
              playReactionSound();
              const key = Date.now();
              setFloatingBurst({ msgId: m.id, key, emoji });
              window.setTimeout(() => {
                setFloatingBurst((cur) => (cur?.key === key ? null : cur));
              }, 760);
              onToggleMsgReaction(m, emoji);
              setReactPickerMsgId(null);
            };

            return (
              <React.Fragment key={m.id}>
                {showDateSep && (
                  <div className="kc-msgr-date-sep">
                    <span>
                      {curDateStr} · {formatMsgTime(m.createdAt)}
                    </span>
                  </div>
                )}

                <div className={`kc-msgr-row ${mine ? 'mine' : 'theirs'} ${sameNext ? 'compact' : ''}`}>
                  {!mine && (
                    <div
                      className="kc-msgr-row-avatar"
                      style={sameNext ? { visibility: 'hidden' } : undefined}
                      onClick={() => onOpenProfile(m.senderUid)}
                    >
                      <AvatarImg
                        user={senderProfile}
                        name={m.senderName}
                        src={senderProfile?.avatarUrl}
                        size={28}
                      />
                    </div>
                  )}

                  <div className={`kc-msgr-col ${mine ? 'mine' : 'theirs'}`}>
                    {!mine && chat.kind !== 'dm' && !samePrev && (
                      <span className="kc-msgr-sender-name">{m.senderName}</span>
                    )}

                    {m.replyToId && !m.deleted && (
                      <div className="kc-reply-quote">
                        {t.replyingTo} {m.replyToSender}: {m.replyToPreview}
                      </div>
                    )}

                    <div className={`kc-msgr-bubble-wrap ${mine ? 'mine' : 'theirs'}`} style={{ position: 'relative' }}>
                      {floatingBurst?.msgId === m.id && (
                        <span key={floatingBurst.key} className="kc-react-float-burst msg" aria-hidden="true">
                          {floatingBurst.emoji}
                        </span>
                      )}

                      {m.deleted ? (
                        <div className={`kc-msgr-text-bubble ${mine ? 'mine' : 'theirs'} deleted ${groupClass}`}>
                          <em>{t.deletedMessage}</em>
                        </div>
                      ) : m.mediaUrl && m.mediaKind === 'audio' ? (
                        <VoiceNoteBubble src={m.mediaUrl} mine={mine} />
                      ) : m.mediaUrl && (m.mediaKind === 'video' || m.mediaKind === 'image') ? (
                        <div
                          className={`kc-msgr-media-card ${groupClass}`}
                          onClick={() => setActiveToolsMsgId((cur) => (cur === m.id ? null : m.id))}
                        >
                          {m.mediaKind === 'image' ? (
                            <img src={m.mediaUrl} alt="Media" loading="lazy" />
                          ) : playingVideoMsgId === m.id ? (
                            <video src={m.mediaUrl} controls autoPlay playsInline />
                          ) : (
                            <div
                              className="kc-msgr-video-thumb"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPlayingVideoMsgId(m.id);
                              }}
                            >
                              <video src={m.mediaUrl} muted playsInline preload="metadata" />
                              <span className="kc-msgr-play-center">
                                <Play size={26} fill="#ffffff" />
                              </span>
                            </div>
                          )}

                          {m.text && <div className="kc-msgr-media-caption">{renderFormattedText(m.text)}</div>}
                        </div>
                      ) : (
                        <div
                          className={`kc-msgr-text-bubble ${mine ? 'mine' : 'theirs'} ${groupClass} ${
                            m.text && m.text.length <= 4 && !isMediaOnly ? 'jumbo-check' : ''
                          }`}
                          style={mine ? { background: accentHex === '#5b7bff' ? '#0084ff' : accentHex } : undefined}
                          onClick={() => setActiveToolsMsgId((cur) => (cur === m.id ? null : m.id))}
                        >
                          <div className="kc-post-body">{renderFormattedText(m.text)}</div>
                        </div>
                      )}
                    </div>

                    {/* Message Reaction Badges */}
                    {reactionPairs.length > 0 && !m.deleted && (
                      <div className={`kc-msgr-react-badges ${mine ? 'mine' : ''}`}>
                        {reactionPairs.map(([emoji, uids]) => (
                          <button
                            key={emoji}
                            type="button"
                            className={`kc-msgr-react-badge ${
                              uids.includes(currentUser.uid) ? 'active' : ''
                            }`}
                            onClick={() => triggerMsgReaction(emoji)}
                          >
                            <span>{emoji}</span>
                            {uids.length > 1 && <span className="mono">{uids.length}</span>}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Under-Message Like / React + Menu + Timestamp Row (Messenger Style) */}
                    {!m.deleted && (
                      <div className={`kc-msgr-under-row ${mine ? 'mine' : 'theirs'}`}>
                        <button
                          type="button"
                          className={`kc-msgr-under-btn ${myMsgReaction || showReactPicker ? 'active' : ''}`}
                          aria-label="Like and React"
                          title="ڵایک و ڕیاکشن"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveToolsMsgId(null);
                            setReactPickerMsgId((cur) => (cur === m.id ? null : m.id));
                          }}
                        >
                          {myMsgReaction ? (
                            <span style={{ fontSize: '0.9rem', lineHeight: 1 }}>{myMsgReaction}</span>
                          ) : (
                            <ThumbsUp size={13} />
                          )}
                          <span>{lang === 'en' ? 'Like' : 'ڵایک'}</span>
                        </button>

                        <button
                          type="button"
                          className={`kc-msgr-under-btn ${menuOpen ? 'active' : ''}`}
                          aria-label="Message menu"
                          title="مینیوی نامە"
                          onClick={(e) => {
                            e.stopPropagation();
                            setReactPickerMsgId(null);
                            setActiveToolsMsgId((cur) => (cur === m.id ? null : m.id));
                          }}
                        >
                          <MoreHorizontal size={14} />
                        </button>

                        {(m.mediaKind === 'video' || m.mediaKind === 'image' || m.mediaKind === 'audio') &&
                          m.mediaUrl && (
                            <button
                              type="button"
                              className="kc-msgr-under-btn"
                              title="فۆروەردکردن"
                              onClick={() => onForwardMessage(m)}
                            >
                              <Forward size={13} />
                            </button>
                          )}

                        <span className="kc-msgr-under-time mono">
                          {formatMsgTime(m.createdAt)}
                          {m.editedAt ? ` · ${t.editedTag}` : ''}
                          {adminAccess && m.syncStatus === 'queued' ? ` · ${t.queuedBadge}` : ''}
                        </span>
                      </div>
                    )}

                    {/* Bounded Message Menu (Desktop Popover / Mobile Bottom Sheet) */}
                    {menuOpen && !m.deleted && (
                      <>
                        <div className="kc-sheet-backdrop" onClick={() => setActiveToolsMsgId(null)} />
                        <div
                          className={`kc-msgr-vert-menu ${mine ? 'mine' : 'theirs'}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="kc-sheet-handle" />
                          <div className="kc-msgr-vert-menu-time">
                            <Clock size={12} />
                            <span className="mono">{formatFullDateTime(m.createdAt)}</span>
                          </div>
                          <button
                            type="button"
                            className="kc-fb-popover-item"
                            onClick={() => {
                              setActiveToolsMsgId(null);
                              setReactPickerMsgId((cur) => (cur === m.id ? null : m.id));
                            }}
                          >
                            <SmilePlus size={15} />
                            <span>ڕیاکشن</span>
                          </button>
                          <button
                            type="button"
                            className="kc-fb-popover-item"
                            onClick={() => {
                              onSetEditTarget(null);
                              onSetReplyTarget(m);
                              setActiveToolsMsgId(null);
                            }}
                          >
                            <Reply size={15} />
                            <span>{t.reply}</span>
                          </button>
                          <button
                            type="button"
                            className="kc-fb-popover-item"
                            onClick={() => {
                              onForwardMessage(m);
                              setActiveToolsMsgId(null);
                            }}
                          >
                            <Forward size={15} />
                            <span>فۆروەردکردن</span>
                          </button>
                          {canManageChat && (
                            <button
                              type="button"
                              className="kc-fb-popover-item"
                              onClick={() => {
                                onPinMessage(m.id);
                                setActiveToolsMsgId(null);
                              }}
                            >
                              <Pin size={15} />
                              <span>پینکردن</span>
                            </button>
                          )}
                          {(mine || adminAccess) && (
                            <button
                              type="button"
                              className="kc-fb-popover-item"
                              onClick={() => {
                                onSetReplyTarget(null);
                                onSetEditTarget(m);
                                onChangeMsgInput(m.text);
                                setActiveToolsMsgId(null);
                              }}
                            >
                              <Edit3 size={15} />
                              <span>{t.edit}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            className="kc-fb-popover-item"
                            onClick={() => {
                              onReportMessage(m);
                              setActiveToolsMsgId(null);
                            }}
                          >
                            <Flag size={15} />
                            <span>{t.report}</span>
                          </button>
                          {(mine || adminAccess) && (
                            <button
                              type="button"
                              className="kc-fb-popover-item danger"
                              onClick={() => {
                                onDeleteMessage(m);
                                setActiveToolsMsgId(null);
                              }}
                            >
                              <Trash2 size={15} />
                              <span>{t.delete}</span>
                            </button>
                          )}
                        </div>
                      </>
                    )}

                    {/* Single-Reaction Picker Popover */}
                    {showReactPicker && !m.deleted && (
                      <div className="kc-fb-reaction-tray" style={{ marginTop: 4 }}>
                        {msgReactChoices.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            className={`kc-fb-react-pill ${myMsgReaction === emoji ? 'active' : ''}`}
                            onClick={() => triggerMsgReaction(emoji)}
                          >
                            <span>{emoji}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Seen Avatars under latest message */}
                    {isLast && seenAvatars.length > 0 && (
                      <div className="kc-msgr-seen-row">
                        {seenAvatars.map((su) => (
                          <AvatarImg key={su.uid} user={su} size={15} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </React.Fragment>
            );
          })
        )}
      </div>

      {/* Bottom Messenger Composer Bar */}
      {isBlockedByPrivacy ? (
        <div className="kc-msgr-composer-bar" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span className="kc-meta-line" style={{ color: 'var(--kc-warn)', fontWeight: 600 }}>
            <Lock size={14} style={{ verticalAlign: 'middle' }} /> ئەم بەکارهێنەرە نامەی تەنها بۆ هاوڕێکانی کردووەتەوە
          </span>
          {onSendFriendRequestToPeer && (
            <button
              type="button"
              className="kc-btn primary"
              style={{ minHeight: 36, padding: '4px 12px', fontSize: '0.82rem' }}
              onClick={() => void onSendFriendRequestToPeer()}
            >
              <UserPlus size={15} /> داواکاری هاوڕێیەتی بنێرە
            </button>
          )}
        </div>
      ) : chat.kind === 'channel' && !canManageChat ? (
        <div className="kc-msgr-composer-bar" style={{ justifyContent: 'center' }}>
          <span className="kc-meta-line">تەنها خاوەن و ئەدمینی کەناڵ دەتوانن پۆست بکەن</span>
        </div>
      ) : (
        <form className="kc-msgr-composer-wrap" onSubmit={onSendMessage}>
          {replyTarget && (
            <div className="kc-reply-quote kc-roster-row">
              <span>
                {t.replyingTo} {replyTarget.senderName}: {replyTarget.text.slice(0, 60)}
              </span>
              <button type="button" className="kc-msg-tool-btn" onClick={() => onSetReplyTarget(null)}>
                <X size={14} />
              </button>
            </div>
          )}

          {editTarget && (
            <div className="kc-reply-quote kc-roster-row">
              <span>
                {t.edit}: {editTarget.text.slice(0, 60)}
              </span>
              <button
                type="button"
                className="kc-msg-tool-btn"
                onClick={() => {
                  onSetEditTarget(null);
                  onChangeMsgInput('');
                }}
              >
                <X size={14} />
              </button>
            </div>
          )}

          {msgFile && (
            <div className="kc-roster-row" style={{ padding: '4px 10px' }}>
              <span className="kc-meta-line">
                {msgFile.name} · {formatBytes(msgFile.size)}
              </span>
              <button type="button" className="kc-msg-tool-btn" onClick={() => onSelectMsgFile(null)}>
                <X size={14} />
              </button>
            </div>
          )}

          {showEmojiTray && (
            <div className="kc-msgr-emoji-tray">
              {quickTrayEmojis.map((em) => (
                <button
                  key={em}
                  type="button"
                  className="kc-msgr-emoji-item"
                  onClick={() => onChangeMsgInput(`${msgInput}${em}`)}
                >
                  {em}
                </button>
              ))}
            </div>
          )}

          {showExtraTray && hasPlusAccess && (
            <div className="kc-btn-row" style={{ padding: '4px 8px' }}>
              <span className="kc-meta-line" style={{ display: 'inline' }}>
                ⏳ کاتی خۆسڕینەوە:
              </span>
              <select
                aria-label="Snap Disappearing Timer"
                className="kc-select"
                style={{ width: 'auto', minHeight: 34, padding: '2px 8px', fontSize: '0.8rem' }}
                value={msgExpireSec}
                onChange={(e) => onChangeExpireSec(Number(e.target.value))}
              >
                <option value={0}>هەمیشەیی</option>
                <option value={30}>30s</option>
                <option value={300}>5m</option>
                <option value={86400}>24h</option>
              </select>
            </div>
          )}

          <div className="kc-msgr-composer-bar">
            <button
              type="button"
              className="kc-msgr-tool-icon"
              style={{ color: accentHex }}
              title="بژاردەی زیاتر"
              onClick={() => setShowExtraTray((v) => !v)}
            >
              <Plus size={22} />
            </button>

            <label
              className="kc-msgr-tool-icon"
              style={{ color: accentHex, opacity: mediaLocked ? 0.45 : 1 }}
              title="وێنەگرتن بە کامێرا"
            >
              <Camera size={21} />
              <input
                type="file"
                accept="image/*,video/*"
                capture="environment"
                hidden
                disabled={mediaLocked}
                onChange={(e) => onSelectMsgFile(e.target.files?.[0] || null)}
              />
            </label>

            <label
              className="kc-msgr-tool-icon"
              style={{ color: accentHex, opacity: mediaLocked ? 0.45 : 1 }}
              title={t.addPhotoVideo}
            >
              <ImageIcon size={21} />
              <input
                type="file"
                accept="image/*,video/*,audio/*"
                hidden
                disabled={mediaLocked}
                onChange={(e) => onSelectMsgFile(e.target.files?.[0] || null)}
              />
            </label>

            <button
              type="button"
              className={`kc-msgr-tool-icon ${recordingVoice ? 'recording' : ''}`}
              style={{ color: recordingVoice ? '#ef4444' : accentHex }}
              disabled={mediaLocked && !recordingVoice}
              title={t.recordVoice}
              onClick={onToggleVoiceRecord}
            >
              {recordingVoice ? <Square size={18} fill="currentColor" /> : <Mic size={21} />}
            </button>

            <div className="kc-msgr-input-pill">
              <input
                className="kc-msgr-input-field"
                placeholder={
                  recordingVoice
                    ? `${t.recordVoice} (${formatCallDuration(voiceSec)})`
                    : lang === 'en'
                      ? 'Message'
                      : 'نامە بنووسە...'
                }
                value={msgInput}
                onChange={(e) => onChangeMsgInput(e.target.value)}
              />
              <button
                type="button"
                className="kc-msgr-inline-emoji-btn"
                style={{ color: accentHex }}
                onClick={() => setShowEmojiTray((v) => !v)}
                aria-label="Emojis"
              >
                <Smile size={20} />
              </button>
            </div>

            {msgInput.trim() || msgFile || editTarget ? (
              <button
                type="submit"
                className="kc-msgr-send-btn"
                style={{ color: accentHex }}
                aria-label="Send message"
              >
                <Send size={21} />
              </button>
            ) : (
              <button
                type="button"
                className="kc-msgr-send-btn"
                style={{ color: accentHex }}
                aria-label="Send quick thumbs up"
                onClick={() => onQuickSendText('👍')}
              >
                <ThumbsUp size={21} />
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
};
