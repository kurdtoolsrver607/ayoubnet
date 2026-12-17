import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bell,
  BellOff,
  Bookmark,
  Check,
  CheckCheck,
  Crown,
  Database,
  Edit3,
  Eye,
  Film,
  Flag,
  Forward,
  Gem,
  HardDrive,
  Heart,
  Home,
  ImagePlus,
  KeyRound,
  ListChecks,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Mic,
  Palette,
  Phone,
  PhoneCall,
  Pin,
  Plus,
  RefreshCw,
  Repeat2,
  Reply,
  Search,
  Send,
  Settings,
  Share2,
  ShieldAlert,
  Smile,
  Square,
  Star,
  Trash2,
  UserPlus,
  Users,
  Video,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import {
  type CallMediaType,
  type CallMode,
  type CallSession,
  type FriendRequest,
  type LangCode,
  type MediaKind,
  type OutboxItem,
  type PostBgTheme,
  type PostPoll,
  type SocialChat,
  type SocialComment,
  type SocialMessage,
  type SocialNotification,
  type SocialPost,
  type SocialReport,
  type SocialStory,
  type SocialUser,
  type StorageQuotaState,
  type SystemSettings,
  type ThemeMode,
  QUOTA_LOCK_BYTES,
  STORAGE_LOCKED_MESSAGE_KU,
  buildShareLink,
  detectMediaKind,
  formatBytes,
  formatCallDuration,
  formatRelativeTime,
  generateClientId,
  isMediaUploadLocked,
  normalizeUsername,
  parseMentions,
} from './core/socialCore';
import { getSocialStrings } from './i18n';
import { sqliteStore } from './db/sqliteStore';
import { outboxSync } from './sync/outboxSync';
import {
  broadcastGlobalNotificationRemote,
  deleteChatRemote,
  fetchRemoteUserByUid,
  findRemoteChatByHandle,
  findRemoteChatByInviteCode,
  findRemoteUserByUsername,
  getCachedSystemSettings,
  incrementPostViewRemote,
  isSocialAdmin,
  pushSystemSettingsRemote,
  respondFriendRequestRemote,
  sendFriendRequestRemote,
  subscribeChatMessagesRealtime,
  subscribeFirebaseAuth,
  subscribeFriendRequests,
  subscribeKuchatRealtime,
  subscribePostCommentsRealtime,
  subscribeSystemSettings,
  syncAuthLookupRemote,
} from './services/firebaseSocial';
import {
  QuotaLockedError,
  fetchQuotaState,
  getWorkerBaseUrl,
  uploadMediaSmart,
} from './services/r2UploadService';
import {
  pickSupportedAudioMime,
  playSoftRingTone,
  requestMediaWithIosFallbacks,
  stopMediaStream,
  unlockAudioOnUserGesture,
} from './services/callEngine';
import { CallModal } from './components/CallModal';
import { AccountModal } from './components/AccountModal';
import { AuthLanding } from './components/AuthLanding';
import { AvatarImg } from './components/AvatarImg';
import { MenuAndSettingsView } from './components/MenuAndSettingsView';
import { PeopleDirectoryView } from './components/PeopleDirectoryView';
import { PlusHubModal } from './components/PlusHubModal';
import { PublicPostView } from './components/PublicPostView';
import { ReelsView } from './components/ReelsView';
import { StatusNoteModal } from './components/StatusNoteModal';
import { StoryViewerModal } from './components/StoryViewerModal';
import type { User } from 'firebase/auth';

type MainTab = 'home' | 'reels' | 'people' | 'alerts' | 'menu' | 'chats' | 'calls';
type FeedFilter = 'all' | 'following' | 'media' | 'polls' | 'saved';

function detectInitialLang(): LangCode {
  try {
    const saved = localStorage.getItem('kuchat_lang');
    if (saved === 'ckb' || saved === 'ar' || saved === 'en') return saved;
  } catch {}
  return 'ckb';
}

function detectInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('kuchat_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  return 'dark';
}

function readInitialUrlParams() {
  if (typeof window === 'undefined') {
    return { postId: '', reelId: '', joinHandle: '', dmHandle: '' };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    postId: (params.get('post') || '').trim(),
    reelId: (params.get('reel') || '').trim(),
    joinHandle: (params.get('join') || '').trim(),
    dmHandle: (params.get('u') || '').trim(),
  };
}

function createOrLoadLocalUser(fbUser: User | null): SocialUser {
  if (fbUser) {
    const cached = sqliteStore.getUserByUid(fbUser.uid);
    if (cached) return cached;
    const handle = normalizeUsername(fbUser.email?.split('@')[0] || `user_${fbUser.uid.slice(0, 6)}`);
    const fresh: SocialUser = {
      uid: fbUser.uid,
      username: handle,
      displayName: fbUser.displayName || handle,
      email: fbUser.email || undefined,
      isAdmin: isSocialAdmin(null, fbUser),
      lastSeenAt: Date.now(),
      updatedAt: Date.now(),
      version: 1,
    };
    sqliteStore.upsertUser(fresh);
    sqliteStore.setMeta('active_uid', fresh.uid);
    return fresh;
  }

  const savedUid =
    sqliteStore.getMeta('active_uid') ||
    (() => {
      try {
        return localStorage.getItem('kuchat_guest_uid') || '';
      } catch {
        return '';
      }
    })();

  if (savedUid) {
    const existing = sqliteStore.getUserByUid(savedUid);
    if (existing) return existing;
  }

  const uid = savedUid || generateClientId('usr');
  const shortTag = uid.slice(-5).toLowerCase().replace(/[^a-z0-9]/g, 'k');
  const guest: SocialUser = {
    uid,
    username: `kurd_${shortTag}`,
    displayName: `ئەندامی KUCHAT`,
    lastSeenAt: Date.now(),
    updatedAt: Date.now(),
    version: 1,
  };
  sqliteStore.upsertUser(guest);
  sqliteStore.setMeta('active_uid', uid);
  try {
    localStorage.setItem('kuchat_guest_uid', uid);
  } catch {}
  return guest;
}

export const SocialApp: React.FC = () => {
  const [lang, setLang] = useState<LangCode>(detectInitialLang);
  const [theme, setTheme] = useState<ThemeMode>(detectInitialTheme);
  const t = useMemo(() => getSocialStrings(lang), [lang]);
  const initialUrl = useMemo(() => readInitialUrlParams(), []);
  const [showLoginOverride, setShowLoginOverride] = useState(false);

  const [ready, setReady] = useState(false);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator === 'undefined' ? true : navigator.onLine);
  const [syncing, setSyncing] = useState(false);
  const [dbTick, setDbTick] = useState(0);

  const [fbUser, setFbUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [currentUser, setCurrentUser] = useState<SocialUser>(() => ({
    uid: 'boot_user',
    username: 'kuchat_user',
    displayName: 'KUCHAT',
    lastSeenAt: Date.now(),
    updatedAt: Date.now(),
    version: 1,
  }));

  const [quota, setQuota] = useState<StorageQuotaState>(() => ({
    usedBytes: 0,
    limitBytes: QUOTA_LOCK_BYTES,
    locked: false,
    manualLock: false,
    objectCount: 0,
    updatedAt: Date.now(),
    source: 'cache',
  }));

  const [systemSettings, setSystemSettings] = useState<SystemSettings>(() => ({
    inlineDbMediaMode: false,
    updatedAt: 0,
  }));

  // Feed, Reels & Stories state
  const [composerExpanded, setComposerExpanded] = useState(false);
  const [showFeedSearchBar, setShowFeedSearchBar] = useState(false);
  const [postText, setPostText] = useState('');
  const [postFile, setPostFile] = useState<File | null>(null);
  const [postBgTheme, setPostBgTheme] = useState<PostBgTheme>('none');
  const [postFeeling, setPostFeeling] = useState('');
  const [postLocation, setPostLocation] = useState('');
  const [repostTarget, setRepostTarget] = useState<SocialPost | null>(null);
  const [editingPost, setEditingPost] = useState<SocialPost | null>(null);
  const [editPostText, setEditPostText] = useState('');
  const [feedSearch, setFeedSearch] = useState('');
  const [feedFilter, setFeedFilter] = useState<FeedFilter>('all');
  const [savedPostIds, setSavedPostIds] = useState<string[]>([]);
  const [showPollBuilder, setShowPollBuilder] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOpt1, setPollOpt1] = useState('');
  const [pollOpt2, setPollOpt2] = useState('');
  const [pollOpt3, setPollOpt3] = useState('');
  const [postSubmitting, setPostSubmitting] = useState(false);
  const [openCommentsPostId, setOpenCommentsPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [showStoryComposer, setShowStoryComposer] = useState(false);
  const [storyCaption, setStoryCaption] = useState('');
  const [storySticker, setStorySticker] = useState('');
  const [storyGradient, setStoryGradient] = useState('');
  const [storyFile, setStoryFile] = useState<File | null>(null);
  const [viewerStoryIdx, setViewerStoryIdx] = useState<number | null>(null);

  // Friend Requests & Status Notes
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  const [statusNoteOpen, setStatusNoteOpen] = useState(false);

  // Chats & Groups state
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [joinHandleInput, setJoinHandleInput] = useState('');
  const [showCreateChat, setShowCreateChat] = useState(false);
  const [newChatKind, setNewChatKind] = useState<'group' | 'channel' | 'dm'>('group');
  const [newChatTitle, setNewChatTitle] = useState('');
  const [newChatHandle, setNewChatHandle] = useState('');
  const [msgInput, setMsgInput] = useState('');
  const [msgFile, setMsgFile] = useState<File | null>(null);
  const [msgExpireSec, setMsgExpireSec] = useState<number>(0);
  const [replyTarget, setReplyTarget] = useState<SocialMessage | null>(null);
  const [editTarget, setEditTarget] = useState<SocialMessage | null>(null);
  const [showChatSearch, setShowChatSearch] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [forwardTarget, setForwardTarget] = useState<SocialMessage | null>(null);

  // Voice note recording inside chat
  const [recordingVoice, setRecordingVoice] = useState(false);
  const [voiceSec, setVoiceSec] = useState(0);
  const voiceRecorderRef = useRef<MediaRecorder | null>(null);
  const voiceChunksRef = useRef<Blob[]>([]);
  const viewedIdsRef = useRef<Set<string>>(new Set());

  // Calling modal state
  const [callOpen, setCallOpen] = useState(false);
  const [callMode, setCallMode] = useState<CallMode>('online');
  const [callMediaType, setCallMediaType] = useState<CallMediaType>('audio');
  const [incomingCall, setIncomingCall] = useState<CallSession | null>(null);

  // Account, Plus Hub, Profile Viewer, Chat/Group Admin Info & Report modal states
  const [accountOpen, setAccountOpen] = useState(false);
  const [plusHubOpen, setPlusHubOpen] = useState(false);
  const [selectedProfileUid, setSelectedProfileUid] = useState<string | null>(null);
  const [chatInfoOpen, setChatInfoOpen] = useState(false);
  const [mutedChats, setMutedChats] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('kuchat_muted_chats') || '[]') as string[];
    } catch {
      return [];
    }
  });
  const [reportDraft, setReportDraft] = useState<{
    targetType: 'post' | 'message' | 'user' | 'chat';
    targetId: string;
    chatId?: string;
    preview: string;
  } | null>(null);
  const [reportReason, setReportReason] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 4200);
  };

  // Sync HTML dir/lang & theme
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    try {
      localStorage.setItem('kuchat_lang', lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('kuchat_theme', theme);
    } catch {}
  }, [theme]);

  // Boot SQLite + Auth + Network + Outbox
  useEffect(() => {
    let mounted = true;
    let unsubDb = () => {};
    let unsubAuth = () => {};
    let unsubSync = () => {};
    let unsubLife = () => {};

    const onNetChange = () => {
      setIsOnline(navigator.onLine);
    };
    window.addEventListener('online', onNetChange);
    window.addEventListener('offline', onNetChange);

    void (async () => {
      await sqliteStore.init();
      if (!mounted) return;

      setQuota(sqliteStore.getCachedQuota());
      setSystemSettings(getCachedSystemSettings());
      unsubDb = sqliteStore.subscribeChange(() => {
        setDbTick((v) => v + 1);
      });
      unsubSync = outboxSync.subscribeSyncing((val) => setSyncing(val));
      unsubLife = outboxSync.startLifecycleListeners();

      unsubAuth = subscribeFirebaseAuth((user) => {
        setFbUser(user);
        setAuthChecked(true);
        const hadCached = Boolean(user && sqliteStore.getUserByUid(user.uid));
        const profile = createOrLoadLocalUser(user);
        setCurrentUser(profile);
        if (user && !hadCached && navigator.onLine) {
          void fetchRemoteUserByUid(user.uid).then((remoteProfile) => {
            if (mounted && remoteProfile) {
              setCurrentUser(remoteProfile);
            }
          });
        }
        if (navigator.onLine) {
          void outboxSync.flushQueue(false);
        }
      });

      const initialUser = createOrLoadLocalUser(null);
      setCurrentUser(initialUser);
      setReady(true);

      if (navigator.onLine) {
        const q = await fetchQuotaState();
        if (mounted) setQuota(q);
        void outboxSync.flushQueue(false);
      }
    })();

    return () => {
      mounted = false;
      window.removeEventListener('online', onNetChange);
      window.removeEventListener('offline', onNetChange);
      unsubDb();
      unsubAuth();
      unsubSync();
      unsubLife();
    };
  }, []);

  // Realtime Firebase RTDB + Friend Requests + Live System Settings subscription
  useEffect(() => {
    if (!ready) return;
    const unsub = subscribeKuchatRealtime(
      currentUser.uid,
      (q) => setQuota(q),
      (incoming) => {
        setIncomingCall(incoming);
      }
    );
    const unsubSys = subscribeSystemSettings((settings) => {
      setSystemSettings(settings);
    });
    const unsubReq = fbUser
      ? subscribeFriendRequests(currentUser.uid, (reqs) => setFriendRequests(reqs))
      : () => {};

    return () => {
      unsub();
      unsubSys();
      unsubReq();
    };
  }, [ready, currentUser.uid, fbUser]);

  // Ringtone when incoming call exists
  useEffect(() => {
    if (!incomingCall) return;
    const stopRing = playSoftRingTone();
    return () => stopRing();
  }, [incomingCall?.id]);

  // Active chat messages listener
  useEffect(() => {
    if (!ready || !activeChatId) return;
    return subscribeChatMessagesRealtime(activeChatId);
  }, [ready, activeChatId]);

  // Open post comments listener
  useEffect(() => {
    if (!ready || !openCommentsPostId) return;
    return subscribePostCommentsRealtime(openCommentsPostId);
  }, [ready, openCommentsPostId]);

  // Deep links when signed in (?join=@handle, ?u=@username, ?post=id, ?reel=id)
  useEffect(() => {
    if (!ready || !fbUser) return;
    if (initialUrl.joinHandle) {
      void handleJoinOrOpenByHandle(initialUrl.joinHandle);
    } else if (initialUrl.dmHandle) {
      void handleStartDmByUsername(initialUrl.dmHandle);
    } else if (initialUrl.reelId) {
      setActiveTab('reels');
      handleRecordView(initialUrl.reelId);
    } else if (initialUrl.postId) {
      setActiveTab('home');
      setOpenCommentsPostId(initialUrl.postId);
      handleRecordView(initialUrl.postId);
    }
  }, [ready, fbUser]);

  useEffect(() => {
    if (!recordingVoice) {
      setVoiceSec(0);
      return;
    }
    const timer = window.setInterval(() => setVoiceSec((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [recordingVoice]);

  // Queries derived from SQLite (re-evaluated on dbTick)
  const posts = useMemo<SocialPost[]>(() => (ready ? sqliteStore.listPosts(120) : []), [ready, dbTick]);
  const stories = useMemo<SocialStory[]>(() => (ready ? sqliteStore.listActiveStories() : []), [ready, dbTick]);
  const chats = useMemo<SocialChat[]>(() => (ready ? sqliteStore.listChats() : []), [ready, dbTick]);
  const users = useMemo<SocialUser[]>(() => (ready ? sqliteStore.listUsers() : []), [ready, dbTick]);
  const reports = useMemo<SocialReport[]>(() => (ready ? sqliteStore.listReports() : []), [ready, dbTick]);
  const notifications = useMemo<SocialNotification[]>(
    () => (ready ? sqliteStore.listNotifications(currentUser.uid) : []),
    [ready, dbTick, currentUser.uid]
  );
  const outboxItems = useMemo<OutboxItem[]>(() => (ready ? sqliteStore.listOutbox() : []), [ready, dbTick]);
  const dbStats = useMemo(
    () => (ready ? sqliteStore.getStats() : { posts: 0, chats: 0, messages: 0, outboxPending: 0 }),
    [ready, dbTick]
  );

  const activeChat = useMemo(() => chats.find((c) => c.id === activeChatId) || null, [chats, activeChatId]);
  const activeMessages = useMemo<SocialMessage[]>(
    () => (ready && activeChatId ? sqliteStore.listMessages(activeChatId, 200) : []),
    [ready, activeChatId, dbTick]
  );
  const openComments = useMemo<SocialComment[]>(
    () => (ready && openCommentsPostId ? sqliteStore.listComments(openCommentsPostId) : []),
    [ready, openCommentsPostId, dbTick]
  );

  const activeChatMembers = useMemo<SocialUser[]>(() => {
    if (!activeChat) return users;
    const setIds = new Set(activeChat.memberUids);
    const list = users.filter((u) => setIds.has(u.uid));
    return list.length > 0 ? list : [currentUser];
  }, [activeChat, users, currentUser]);

  const r2QuotaLocked = isMediaUploadLocked(quota, 0);
  const mediaLocked = !systemSettings.inlineDbMediaMode && r2QuotaLocked;
  const unreadAlerts = notifications.filter((n) => !n.read).length;
  const adminAccess = isSocialAdmin(currentUser, fbUser);
  const hasPlusAccess = Boolean(currentUser.isPlus || adminAccess);
  const quotaPct = Math.min(100, (quota.usedBytes / (quota.limitBytes || QUOTA_LOCK_BYTES)) * 100);
  const workerConfigured = Boolean(getWorkerBaseUrl());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`kuchat_saved_posts_${currentUser.uid}`);
      setSavedPostIds(raw ? (JSON.parse(raw) as string[]) : []);
    } catch {
      setSavedPostIds([]);
    }
  }, [currentUser.uid]);

  const userMap = useMemo(() => {
    const map = new Map<string, SocialUser>();
    users.forEach((u) => map.set(u.uid, u));
    map.set(currentUser.uid, currentUser);
    return map;
  }, [users, currentUser]);

  const reelsPosts = useMemo(
    () =>
      posts
        .filter((p) => !p.deleted && p.mediaKind === 'video' && Boolean(p.mediaUrl))
        .sort((a, b) => b.createdAt - a.createdAt),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = feedSearch.trim().toLowerCase();
    const list = posts.filter((p) => {
      if (feedFilter === 'following') {
        if (p.authorUid !== currentUser.uid && !sqliteStore.isFollowing(currentUser.uid, p.authorUid)) {
          return false;
        }
      } else if (feedFilter === 'media') {
        if (!p.mediaUrl || p.mediaKind === 'none') return false;
      } else if (feedFilter === 'polls') {
        if (!p.poll) return false;
      } else if (feedFilter === 'saved') {
        if (!savedPostIds.includes(p.id)) return false;
      }
      if (!q) return true;
      return (
        (p.text || '').toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        p.authorUsername.toLowerCase().includes(q) ||
        (p.location || '').toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return b.createdAt - a.createdAt;
    });
  }, [posts, feedFilter, feedSearch, savedPostIds, currentUser.uid, dbTick]);

  const filteredMessages = useMemo(() => {
    const q = chatSearchQuery.trim().toLowerCase();
    if (!q) return activeMessages;
    return activeMessages.filter(
      (m) =>
        (m.text || '').toLowerCase().includes(q) ||
        m.senderName.toLowerCase().includes(q) ||
        m.senderUsername.toLowerCase().includes(q)
    );
  }, [activeMessages, chatSearchQuery]);

  const activeStripUsers = useMemo(
    () =>
      users
        .filter((u) => u.uid !== currentUser.uid && !u.ghostMode)
        .sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0))
        .slice(0, 14),
    [users, currentUser.uid]
  );

  const isUserOnline = (u?: SocialUser | null) => {
    if (!u || u.ghostMode) return false;
    return Date.now() - (u.lastSeenAt || 0) < 5 * 60 * 1000;
  };

  const renderUserBadge = (u?: SocialUser | null) => {
    if (!u) return null;
    const style = u.badgeStyle || 'check';
    if (u.isPlus || u.isAdmin) {
      if (style === 'crown') return <Crown size={14} style={{ verticalAlign: 'middle', color: '#f59e0b' }} />;
      if (style === 'diamond') return <Gem size={14} style={{ verticalAlign: 'middle', color: '#38bdf8' }} />;
      if (style === 'bolt') return <Zap size={14} style={{ verticalAlign: 'middle', color: '#f59e0b' }} />;
      if (style === 'star') return <Star size={14} style={{ verticalAlign: 'middle', color: '#f59e0b' }} />;
    }
    if (u.verified) {
      return <BadgeCheck size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-accent)' }} />;
    }
    return null;
  };

  // ---------- ACTIONS ----------

  const handleRecordView = (postId: string) => {
    if (!postId || viewedIdsRef.current.has(postId)) return;
    viewedIdsRef.current.add(postId);
    const existing = posts.find((p) => p.id === postId);
    if (existing) {
      sqliteStore.upsertPost({
        ...existing,
        viewsCount: (existing.viewsCount || 0) + 1,
      });
    }
    void incrementPostViewRemote(postId);
  };

  const handleSaveProfile = async (patch: { username: string; displayName: string; phone: string; bio: string }) => {
    const updated: SocialUser = {
      ...currentUser,
      username: patch.username,
      displayName: patch.displayName,
      phone: patch.phone || undefined,
      bio: patch.bio || undefined,
      lastSeenAt: Date.now(),
      updatedAt: Date.now(),
      version: (currentUser.version || 1) + 1,
    };
    sqliteStore.upsertUser(updated);
    setCurrentUser(updated);
    if (fbUser?.email && isOnline) {
      void syncAuthLookupRemote(updated.username, updated.phone, fbUser.email);
    }
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPSERT_USER',
      entityId: updated.uid,
      clientId: generateClientId('usr_sync'),
      payload: updated,
    });
  };

  const handleUploadAvatar = async (file: File) => {
    if (!systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, file.size)) {
      throw new Error(STORAGE_LOCKED_MESSAGE_KU);
    }
    const up = await uploadMediaSmart(
      file,
      file.name || 'avatar.jpg',
      'image',
      currentUser.uid,
      quota,
      systemSettings.inlineDbMediaMode
    );
    if (!systemSettings.inlineDbMediaMode) {
      setQuota(await fetchQuotaState());
    }
    const updated: SocialUser = {
      ...currentUser,
      avatarUrl: up.publicUrl,
      lastSeenAt: Date.now(),
      updatedAt: Date.now(),
      version: (currentUser.version || 1) + 1,
    };
    sqliteStore.upsertUser(updated);
    setCurrentUser(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPSERT_USER',
      entityId: updated.uid,
      clientId: generateClientId('ava'),
      payload: updated,
    });
  };

  const handleSaveStatusNote = async (note: string) => {
    const updated: SocialUser = {
      ...currentUser,
      statusNote: note || undefined,
      moodStatus: note || currentUser.moodStatus,
      statusNoteUpdatedAt: Date.now(),
      lastSeenAt: Date.now(),
      updatedAt: Date.now(),
      version: (currentUser.version || 1) + 1,
    };
    sqliteStore.upsertUser(updated);
    setCurrentUser(updated);
    showToast(note ? 'دۆخ و یادداشتەکەت بڵاوکرایەوە ✓' : 'یادداشتەکەت سڕایەوە ✓');
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPSERT_USER',
      entityId: updated.uid,
      clientId: generateClientId('note'),
      payload: updated,
    });
  };

  const handleSendFriendRequest = async (target: SocialUser) => {
    try {
      await sendFriendRequestRemote(currentUser, target.uid);
      showToast(`داواکاری هاوڕێیەتی نێردرا بۆ ${target.displayName} ✓`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : String(err));
    }
  };

  const handleRespondFriendRequest = async (req: FriendRequest, action: 'accepted' | 'rejected') => {
    try {
      await respondFriendRequestRemote(currentUser.uid, req.fromUid, action);
      setFriendRequests((prev) => prev.filter((r) => r.fromUid !== req.fromUid));
      if (action === 'accepted') {
        if (!sqliteStore.isFollowing(currentUser.uid, req.fromUid)) {
          sqliteStore.toggleFollowLocal(currentUser.uid, req.fromUid);
        }
        showToast(`بوویت بە هاوڕێ لەگەڵ ${req.fromName} ✓`);
      } else {
        showToast('داواکارییەکە ڕەتکرایەوە');
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : String(err));
    }
  };

  const handleSelectPostFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, f.size)) {
      showToast(STORAGE_LOCKED_MESSAGE_KU);
      e.target.value = '';
      return;
    }
    setPostFile(f);
    setComposerExpanded(true);
  };

  const handleToggleSavePost = (postId: string) => {
    setSavedPostIds((prev) => {
      const exists = prev.includes(postId);
      const next = exists ? prev.filter((id) => id !== postId) : [postId, ...prev];
      try {
        localStorage.setItem(`kuchat_saved_posts_${currentUser.uid}`, JSON.stringify(next));
      } catch {}
      showToast(exists ? 'لە پاشەکەوتکراوەکان لابرا' : 'پۆستەکە پاشەکەوتکرا ✓');
      return next;
    });
  };

  const handleSaveEditedPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;
    const clean = editPostText.trim();
    if (!clean && !editingPost.mediaUrl) return;
    const updated: SocialPost = {
      ...editingPost,
      text: clean,
      mentions: parseMentions(clean),
      editedAt: Date.now(),
      updatedAt: Date.now(),
      version: editingPost.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertPost(updated);
    setEditingPost(null);
    setEditPostText('');
    showToast('پۆستەکە نوێکرایەوە ✓');
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPDATE_POST',
      entityId: updated.id,
      clientId: generateClientId('editp'),
      payload: updated,
    });
  };

  const handleToggleSystemInlineMedia = async (nextVal: boolean) => {
    if (!adminAccess) return;
    const nextSettings: SystemSettings = {
      inlineDbMediaMode: nextVal,
      updatedAt: Date.now(),
      updatedBy: currentUser.email || fbUser?.email || 'tafteshok@gmail.com',
    };
    setSystemSettings(nextSettings);
    try {
      await pushSystemSettingsRemote(nextSettings);
      showToast(
        nextVal
          ? 'مۆدی داتابەیس چالاککرا ✓ هەموو وێنە و ڤیدیۆیەک دەکرێتە کۆد لە ناو داتابەیسدا'
          : 'کۆگای R2 چالاککرایەوە بۆ هەڵگرتنی وێنە و ڤیدیۆ'
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : String(err));
    }
  };

  const handleAdminBroadcast = async (title: string, body: string) => {
    if (!adminAccess || !title.trim()) return;
    const sentCount = await broadcastGlobalNotificationRemote(users, title, body);
    showToast(`ئاگادارکردنەوە نێردرا بۆ ${sentCount} ئەندام ✓`);
  };

  const handleAdminDeleteChat = async (chat: SocialChat) => {
    if (!adminAccess) return;
    await deleteChatRemote(chat.id);
    sqliteStore.deleteChatLocal(chat.id);
    if (activeChatId === chat.id) setActiveChatId(null);
    showToast(`چات/گروپی "${chat.title}" سڕایەوە ✓`);
  };

  const handleForwardMessage = async (msg: SocialMessage, targetChat: SocialChat) => {
    const clientId = generateClientId('fwd');
    const now = Date.now();
    const fwdText = msg.text ? `↪️ ${msg.text}` : '';
    const forwarded: SocialMessage = {
      id: clientId,
      clientId,
      chatId: targetChat.id,
      senderUid: currentUser.uid,
      senderUsername: currentUser.username,
      senderName: currentUser.displayName,
      text: fwdText,
      mediaKind: msg.mediaKind || 'none',
      mediaUrl: msg.mediaUrl,
      mediaMime: msg.mediaMime,
      mediaSizeBytes: msg.mediaSizeBytes,
      mentions: parseMentions(fwdText),
      reactions: {},
      createdAt: now,
      updatedAt: now,
      version: 1,
      deleted: false,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertMessage(forwarded);
    sqliteStore.upsertChat({
      ...targetChat,
      lastMessagePreview: (fwdText || `[${forwarded.mediaKind}]`).slice(0, 90),
      lastMessageAt: now,
      updatedAt: now,
      version: targetChat.version + 1,
    });
    setForwardTarget(null);
    showToast(`پەیامەکە فۆروەرد کرا بۆ ${targetChat.title} ✓`);
    await outboxSync.enqueueAndMaybeSync({
      op: 'SEND_MESSAGE',
      entityId: forwarded.id,
      clientId,
      payload: forwarded,
    });
  };

  const handleSavePlusSettings = async (patch: Partial<SocialUser>) => {
    const updated: SocialUser = {
      ...currentUser,
      ...patch,
      lastSeenAt: currentUser.ghostMode ? currentUser.lastSeenAt : Date.now(),
      updatedAt: Date.now(),
      version: (currentUser.version || 1) + 1,
    };
    sqliteStore.upsertUser(updated);
    setCurrentUser(updated);
    showToast('ڕێکخستنەکانی KUCHAT Plus پاشەکەوتکران ⭐');
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPSERT_USER',
      entityId: updated.uid,
      clientId: generateClientId('plus'),
      payload: updated,
    });
  };

  const handleRequestPlus = async () => {
    const clientId = generateClientId('rep_plus');
    const now = Date.now();
    const rep: SocialReport = {
      id: clientId,
      clientId,
      targetType: 'user',
      targetId: currentUser.uid,
      targetPreview: `@${currentUser.username} (${currentUser.displayName})`,
      reporterUid: currentUser.uid,
      reporterUsername: currentUser.username,
      reason: 'داواکاری چالاککردنی KUCHAT Plus ⭐',
      status: 'open',
      createdAt: now,
      updatedAt: now,
      version: 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertReport(rep);
    showToast('داواکارییەکەت نێردرا بۆ ئەدمین');
    await outboxSync.enqueueAndMaybeSync({
      op: 'CREATE_REPORT',
      entityId: rep.id,
      clientId,
      payload: rep,
    });
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (postSubmitting) return;
    const cleanText = postText.trim();
    const pollOpts = [pollOpt1.trim(), pollOpt2.trim(), pollOpt3.trim()].filter(Boolean);
    let pollObj: PostPoll | undefined;
    if (showPollBuilder && pollQuestion.trim() && pollOpts.length >= 2) {
      pollObj = {
        question: pollQuestion.trim(),
        options: pollOpts.map((txt, idx) => ({
          id: `opt_${idx + 1}`,
          text: txt,
          voterUids: [],
        })),
      };
    }

    if (!cleanText && !postFile && !pollObj && !repostTarget) return;

    if (postFile && !systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, postFile.size)) {
      showToast(STORAGE_LOCKED_MESSAGE_KU);
      return;
    }

    setPostSubmitting(true);
    try {
      const clientId = generateClientId('post');
      const now = Date.now();
      const mediaKind: MediaKind = postFile ? detectMediaKind(postFile, postFile.name) : 'none';

      let mediaUrl = '';
      let mediaMime = postFile?.type || '';
      let mediaSizeBytes = postFile?.size || 0;
      let deferredBlob: Blob | null = postFile;

      if (postFile && (systemSettings.inlineDbMediaMode || (isOnline && workerConfigured))) {
        const up = await uploadMediaSmart(
          postFile,
          postFile.name,
          mediaKind,
          currentUser.uid,
          quota,
          systemSettings.inlineDbMediaMode
        );
        mediaUrl = up.publicUrl;
        mediaMime = up.mimeType;
        mediaSizeBytes = up.sizeBytes;
        deferredBlob = null;
        if (!systemSettings.inlineDbMediaMode && !up.inline) {
          setQuota(await fetchQuotaState());
        }
      } else if (postFile && !systemSettings.inlineDbMediaMode && isOnline && !workerConfigured) {
        showToast(t.r2NotConfiguredHint);
        setPostSubmitting(false);
        return;
      }

      const newPost: SocialPost = {
        id: clientId,
        clientId,
        authorUid: currentUser.uid,
        authorUsername: currentUser.username,
        authorName: currentUser.displayName,
        authorAvatar: currentUser.avatarUrl,
        text: cleanText,
        mediaKind,
        mediaUrl: mediaUrl || undefined,
        mediaMime: mediaMime || undefined,
        mediaSizeBytes,
        likesCount: 0,
        commentsCount: 0,
        viewsCount: 0,
        likedByMe: false,
        bgTheme: !postFile && !pollObj && !repostTarget ? postBgTheme : 'none',
        pinned: false,
        feeling: postFeeling || undefined,
        location: postLocation.trim() || undefined,
        repostOf: repostTarget
          ? {
              id: repostTarget.id,
              authorName: repostTarget.authorName,
              authorUsername: repostTarget.authorUsername,
              text: (repostTarget.text || `[${repostTarget.mediaKind}]`).slice(0, 180),
            }
          : undefined,
        reactions: {},
        poll: pollObj,
        mentions: parseMentions(cleanText),
        createdAt: now,
        updatedAt: now,
        version: 1,
        deleted: false,
        syncStatus: isOnline ? 'synced' : 'queued',
      };

      sqliteStore.upsertPost(newPost);

      const syncRes = await outboxSync.enqueueAndMaybeSync({
        op: 'CREATE_POST',
        entityId: newPost.id,
        clientId,
        payload: newPost,
        mediaBlob: deferredBlob,
        mediaFilename: postFile?.name,
        quota,
      });

      if (!syncRes.syncedNow) {
        sqliteStore.upsertPost({ ...newPost, syncStatus: 'queued' });
      }
      setPostText('');
      setPostFile(null);
      setPostBgTheme('none');
      setPostFeeling('');
      setPostLocation('');
      setRepostTarget(null);
      setShowPollBuilder(false);
      setPollQuestion('');
      setPollOpt1('');
      setPollOpt2('');
      setPollOpt3('');
      setComposerExpanded(false);
      showToast('پۆستەکەت بڵاوکرایەوە ✓');
    } catch (err) {
      if (err instanceof QuotaLockedError) {
        showToast(STORAGE_LOCKED_MESSAGE_KU);
      } else {
        showToast(err instanceof Error ? err.message : String(err));
      }
    } finally {
      setPostSubmitting(false);
    }
  };

  const handleUploadReelFile = async (file: File, caption: string) => {
    if (!systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, file.size)) {
      showToast(STORAGE_LOCKED_MESSAGE_KU);
      return;
    }
    try {
      const clientId = generateClientId('reel');
      const now = Date.now();
      let mediaUrl = '';
      let mediaMime = file.type || 'video/mp4';
      let mediaSizeBytes = file.size;
      let deferredBlob: Blob | null = file;

      if (systemSettings.inlineDbMediaMode || (isOnline && workerConfigured)) {
        const up = await uploadMediaSmart(
          file,
          file.name,
          'video',
          currentUser.uid,
          quota,
          systemSettings.inlineDbMediaMode
        );
        mediaUrl = up.publicUrl;
        mediaMime = up.mimeType;
        mediaSizeBytes = up.sizeBytes;
        deferredBlob = null;
        if (!systemSettings.inlineDbMediaMode && !up.inline) {
          setQuota(await fetchQuotaState());
        }
      } else if (isOnline && !workerConfigured) {
        showToast(t.r2NotConfiguredHint);
        return;
      }

      const newReel: SocialPost = {
        id: clientId,
        clientId,
        authorUid: currentUser.uid,
        authorUsername: currentUser.username,
        authorName: currentUser.displayName,
        authorAvatar: currentUser.avatarUrl,
        text: caption.trim(),
        mediaKind: 'video',
        mediaUrl: mediaUrl || undefined,
        mediaMime,
        mediaSizeBytes,
        likesCount: 0,
        commentsCount: 0,
        viewsCount: 0,
        likedByMe: false,
        reactions: {},
        mentions: parseMentions(caption),
        createdAt: now,
        updatedAt: now,
        version: 1,
        deleted: false,
        syncStatus: isOnline ? 'synced' : 'queued',
      };
      sqliteStore.upsertPost(newReel);
      await outboxSync.enqueueAndMaybeSync({
        op: 'CREATE_POST',
        entityId: newReel.id,
        clientId,
        payload: newReel,
        mediaBlob: deferredBlob,
        mediaFilename: file.name,
        quota,
      });
      showToast('ڕیلزە نوێیەکەت بڵاوکرایەوە ✓');
    } catch (err) {
      showToast(err instanceof Error ? err.message : String(err));
    }
  };

  // Single-reaction per user on posts
  const handleTogglePostReaction = async (post: SocialPost, emoji: string) => {
    const prevReactions = post.reactions || {};
    const alreadySelected = Array.isArray(prevReactions[emoji]) && prevReactions[emoji].includes(currentUser.uid);
    const reactions: Record<string, string[]> = {};

    Object.entries(prevReactions).forEach(([key, uids]) => {
      const cleaned = Array.isArray(uids) ? uids.filter((u) => u !== currentUser.uid) : [];
      if (cleaned.length > 0) reactions[key] = cleaned;
    });

    if (!alreadySelected) {
      reactions[emoji] = [...(reactions[emoji] || []), currentUser.uid];
    }

    const updated: SocialPost = {
      ...post,
      reactions,
      updatedAt: Date.now(),
      version: post.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertPost(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPDATE_POST',
      entityId: updated.id,
      clientId: generateClientId('react'),
      payload: updated,
    });
  };

  const handleVotePoll = async (post: SocialPost, optionId: string) => {
    if (!post.poll) return;
    const nextOptions = post.poll.options.map((opt) => {
      const cleaned = (opt.voterUids || []).filter((u) => u !== currentUser.uid);
      if (opt.id === optionId) {
        return { ...opt, voterUids: [...cleaned, currentUser.uid] };
      }
      return { ...opt, voterUids: cleaned };
    });
    const updated: SocialPost = {
      ...post,
      poll: { ...post.poll, options: nextOptions },
      updatedAt: Date.now(),
      version: post.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertPost(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPDATE_POST',
      entityId: updated.id,
      clientId: generateClientId('poll'),
      payload: updated,
    });
  };

  const handleTogglePinPost = async (post: SocialPost) => {
    const updated: SocialPost = {
      ...post,
      pinned: !post.pinned,
      updatedAt: Date.now(),
      version: post.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertPost(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPDATE_POST',
      entityId: updated.id,
      clientId: generateClientId('pinp'),
      payload: updated,
    });
  };

  const handleToggleLike = async (post: SocialPost) => {
    const nextLiked = !post.likedByMe;
    const delta = nextLiked ? 1 : -1;
    const updated: SocialPost = {
      ...post,
      likedByMe: nextLiked,
      likesCount: Math.max(0, post.likesCount + delta),
      updatedAt: Date.now(),
      version: post.version + 1,
    };
    sqliteStore.upsertPost(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'TOGGLE_LIKE',
      entityId: post.id,
      clientId: generateClientId('like'),
      payload: { postId: post.id, delta },
    });
  };

  const handleDeletePost = async (post: SocialPost) => {
    const deletedPost: SocialPost = {
      ...post,
      deleted: true,
      updatedAt: Date.now(),
      version: post.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertPost(deletedPost);
    await outboxSync.enqueueAndMaybeSync({
      op: 'DELETE_POST',
      entityId: post.id,
      clientId: generateClientId('delp'),
      payload: deletedPost,
    });
  };

  const handleAddCommentText = async (post: SocialPost, rawText: string) => {
    const clean = rawText.trim();
    if (!clean) return;
    const clientId = generateClientId('cmt');
    const now = Date.now();
    const comment: SocialComment = {
      id: clientId,
      clientId,
      postId: post.id,
      authorUid: currentUser.uid,
      authorUsername: currentUser.username,
      authorName: currentUser.displayName,
      text: clean,
      createdAt: now,
      updatedAt: now,
      version: 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertComment(comment);
    sqliteStore.upsertPost({
      ...post,
      commentsCount: post.commentsCount + 1,
      updatedAt: now,
      version: post.version + 1,
    });
    await outboxSync.enqueueAndMaybeSync({
      op: 'CREATE_COMMENT',
      entityId: comment.id,
      clientId,
      payload: comment,
    });
  };

  const handleAddComment = async (post: SocialPost) => {
    if (!commentInput.trim()) return;
    const txt = commentInput;
    setCommentInput('');
    await handleAddCommentText(post, txt);
  };

  const handleCreateStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyCaption.trim() && !storyFile) return;
    if (storyFile && !systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, storyFile.size)) {
      showToast(STORAGE_LOCKED_MESSAGE_KU);
      return;
    }

    try {
      let mediaUrl = '';
      let mediaSizeBytes = storyFile?.size || 0;
      let deferredBlob: Blob | null = storyFile;
      const detected = storyFile ? detectMediaKind(storyFile, storyFile.name) : 'none';
      const mediaKind: SocialStory['mediaKind'] =
        detected === 'video' ? 'video' : detected === 'image' ? 'image' : 'none';

      if (storyFile && (systemSettings.inlineDbMediaMode || (isOnline && workerConfigured))) {
        const up = await uploadMediaSmart(
          storyFile,
          storyFile.name,
          mediaKind,
          currentUser.uid,
          quota,
          systemSettings.inlineDbMediaMode
        );
        mediaUrl = up.publicUrl;
        mediaSizeBytes = up.sizeBytes;
        deferredBlob = null;
        if (!systemSettings.inlineDbMediaMode && !up.inline) {
          setQuota(await fetchQuotaState());
        }
      } else if (storyFile && !systemSettings.inlineDbMediaMode && isOnline && !workerConfigured) {
        showToast(t.r2NotConfiguredHint);
        return;
      }

      const clientId = generateClientId('str');
      const now = Date.now();
      const story: SocialStory = {
        id: clientId,
        clientId,
        authorUid: currentUser.uid,
        authorUsername: currentUser.username,
        authorName: currentUser.displayName,
        authorAvatar: currentUser.avatarUrl,
        caption: storyCaption.trim(),
        mediaKind,
        mediaUrl: mediaUrl || undefined,
        mediaSizeBytes,
        bgGradient: storyGradient || undefined,
        stickerText: storySticker.trim() || undefined,
        viewerUids: [currentUser.uid],
        createdAt: now,
        expiresAt: now + 24 * 60 * 60 * 1000,
        updatedAt: now,
        version: 1,
        syncStatus: isOnline ? 'synced' : 'queued',
      };
      sqliteStore.upsertStory(story);
      await outboxSync.enqueueAndMaybeSync({
        op: 'CREATE_STORY',
        entityId: story.id,
        clientId,
        payload: story,
        mediaBlob: deferredBlob,
        mediaFilename: storyFile?.name,
        quota,
      });
      setStoryCaption('');
      setStorySticker('');
      setStoryGradient('');
      setStoryFile(null);
      setShowStoryComposer(false);
      showToast('ستۆرییەکەت بڵاوکرایەوە ✓');
    } catch (err) {
      showToast(err instanceof Error ? err.message : String(err));
    }
  };

  const handleOpenStory = async (idx: number) => {
    setViewerStoryIdx(idx);
    const st = stories[idx];
    if (!st) return;
    const viewers = st.viewerUids || [];
    if (!viewers.includes(currentUser.uid)) {
      const updated: SocialStory = {
        ...st,
        viewerUids: [...viewers, currentUser.uid],
        updatedAt: Date.now(),
        version: st.version + 1,
        syncStatus: isOnline ? 'synced' : 'queued',
      };
      sqliteStore.upsertStory(updated);
      await outboxSync.enqueueAndMaybeSync({
        op: 'UPDATE_STORY',
        entityId: updated.id,
        clientId: generateClientId('stv'),
        payload: updated,
      });
    }
  };

  const handleReplyToStory = async (st: SocialStory, replyText: string) => {
    setViewerStoryIdx(null);
    await handleStartDmByUsername(st.authorUsername);
    showToast(`وەڵامی ستۆری بۆ @${st.authorUsername} ئامادەکرا`);
    setMsgInput(`↩️ ستۆری ("${(st.caption || 'Snap').slice(0, 28)}"): ${replyText}`);
  };

  // ---------- CHATS, GROUPS, @MENTIONS, REPLY/EDIT/DELETE/REPORT ----------

  const handleCreateChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = newChatTitle.trim();
    const handle = normalizeUsername(newChatHandle || title);
    if (!title || !handle) return;

    const existing = sqliteStore.findChatByHandle(handle);
    if (existing) {
      setActiveChatId(existing.id);
      setShowCreateChat(false);
      setActiveTab('chats');
      return;
    }

    const clientId = generateClientId('cht');
    const now = Date.now();
    const inviteCode = Math.random().toString(36).slice(2, 10).toUpperCase();
    const chat: SocialChat = {
      id: clientId,
      clientId,
      kind: newChatKind,
      title,
      handle,
      createdBy: currentUser.uid,
      memberUids: [currentUser.uid],
      adminUids: [currentUser.uid],
      bannedUids: [],
      isPrivate: false,
      inviteCode,
      lastMessagePreview: '',
      lastMessageAt: now,
      updatedAt: now,
      version: 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertChat(chat);
    setActiveChatId(chat.id);
    setShowCreateChat(false);
    setNewChatTitle('');
    setNewChatHandle('');
    setActiveTab('chats');

    await outboxSync.enqueueAndMaybeSync({
      op: 'CREATE_CHAT',
      entityId: chat.id,
      clientId,
      payload: chat,
    });
  };

  const handleJoinOrOpenByHandle = async (rawHandle: string) => {
    const trimmed = rawHandle.trim();
    if (!trimmed) return;

    if (!trimmed.startsWith('@')) {
      const codeUpper = trimmed.toUpperCase();
      let byInvite = chats.find((c) => (c.inviteCode || '').toUpperCase() === codeUpper) || null;
      if (!byInvite && isOnline) {
        byInvite = await findRemoteChatByInviteCode(codeUpper);
        if (byInvite) sqliteStore.upsertChat(byInvite);
      }
      if (byInvite) {
        if (byInvite.bannedUids?.includes(currentUser.uid)) {
          showToast('تۆ لەم گروپە باندکراویت');
          return;
        }
        if (!byInvite.memberUids.includes(currentUser.uid)) {
          const updated: SocialChat = {
            ...byInvite,
            memberUids: [...byInvite.memberUids, currentUser.uid],
            updatedAt: Date.now(),
            version: byInvite.version + 1,
          };
          sqliteStore.upsertChat(updated);
          await outboxSync.enqueueAndMaybeSync({
            op: 'JOIN_CHAT',
            entityId: updated.id,
            clientId: generateClientId('join'),
            payload: { chatId: updated.id, uid: currentUser.uid },
          });
        }
        setActiveChatId(byInvite.id);
        setActiveTab('chats');
        setJoinHandleInput('');
        return;
      }
    }

    const clean = normalizeUsername(trimmed);
    if (!clean) return;

    let targetChat = sqliteStore.findChatByHandle(clean);
    if (!targetChat && isOnline) {
      targetChat = await findRemoteChatByHandle(clean);
      if (targetChat) sqliteStore.upsertChat(targetChat);
    }

    if (targetChat) {
      if (targetChat.bannedUids?.includes(currentUser.uid)) {
        showToast('تۆ لەم گروپە باندکراویت');
        return;
      }
      if (!targetChat.memberUids.includes(currentUser.uid)) {
        const updated: SocialChat = {
          ...targetChat,
          memberUids: [...targetChat.memberUids, currentUser.uid],
          updatedAt: Date.now(),
          version: targetChat.version + 1,
        };
        sqliteStore.upsertChat(updated);
        await outboxSync.enqueueAndMaybeSync({
          op: 'JOIN_CHAT',
          entityId: updated.id,
          clientId: generateClientId('join'),
          payload: { chatId: updated.id, uid: currentUser.uid },
        });
      }
      setActiveChatId(targetChat.id);
      setActiveTab('chats');
      setJoinHandleInput('');
      return;
    }

    await handleStartDmByUsername(clean);
  };

  const handleToggleFollow = async (target: SocialUser) => {
    const following = sqliteStore.toggleFollowLocal(currentUser.uid, target.uid);
    const delta = following ? 1 : -1;
    sqliteStore.upsertUser({
      ...target,
      followersCount: Math.max(0, (target.followersCount || 0) + delta),
      updatedAt: Date.now(),
      version: target.version + 1,
    });
    await outboxSync.enqueueAndMaybeSync({
      op: 'TOGGLE_FOLLOW',
      entityId: target.uid,
      clientId: generateClientId('flw'),
      payload: { followerUid: currentUser.uid, targetUid: target.uid, following },
    });
  };

  const handleToggleMuteChat = (chatId: string) => {
    setMutedChats((prev) => {
      const next = prev.includes(chatId) ? prev.filter((x) => x !== chatId) : [...prev, chatId];
      try {
        localStorage.setItem('kuchat_muted_chats', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleChatMemberAction = async (
    chat: SocialChat,
    targetUid: string,
    action: 'add' | 'kick' | 'ban' | 'unban' | 'make_admin' | 'remove_admin'
  ) => {
    const members = new Set(chat.memberUids);
    const admins = new Set(chat.adminUids || [chat.createdBy]);
    const banned = new Set(chat.bannedUids || []);

    if (action === 'add') {
      members.add(targetUid);
      banned.delete(targetUid);
    } else if (action === 'kick') {
      members.delete(targetUid);
      admins.delete(targetUid);
    } else if (action === 'ban') {
      members.delete(targetUid);
      admins.delete(targetUid);
      banned.add(targetUid);
    } else if (action === 'unban') {
      banned.delete(targetUid);
    } else if (action === 'make_admin') {
      members.add(targetUid);
      admins.add(targetUid);
    } else if (action === 'remove_admin') {
      admins.delete(targetUid);
    }

    const updated: SocialChat = {
      ...chat,
      memberUids: Array.from(members),
      adminUids: Array.from(admins),
      bannedUids: Array.from(banned),
      updatedAt: Date.now(),
      version: chat.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertChat(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPDATE_CHAT',
      entityId: updated.id,
      clientId: generateClientId('chtu'),
      payload: updated,
    });
  };

  const handleAdminUserPatch = async (u: SocialUser, patch: Partial<SocialUser>) => {
    const updated: SocialUser = {
      ...u,
      ...patch,
      updatedAt: Date.now(),
      version: (u.version || 1) + 1,
    };
    sqliteStore.upsertUser(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPSERT_USER',
      entityId: updated.uid,
      clientId: generateClientId('uadm'),
      payload: updated,
    });
  };

  const handleStartDmByUsername = async (rawHandle: string) => {
    const clean = normalizeUsername(rawHandle);
    if (!clean) return;

    let peer = sqliteStore.getUserByUsername(clean);
    if (!peer && isOnline) {
      peer = await findRemoteUserByUsername(clean);
      if (peer) sqliteStore.upsertUser(peer);
    }

    const dmHandle = peer ? [currentUser.username, peer.username].sort().join('_dm_') : `dm_${clean}`;
    const existingDm = sqliteStore.findChatByHandle(dmHandle) || sqliteStore.findChatByHandle(clean);
    if (existingDm) {
      setActiveChatId(existingDm.id);
      setActiveTab('chats');
      return;
    }

    const clientId = generateClientId('dm');
    const now = Date.now();
    const dmChat: SocialChat = {
      id: clientId,
      clientId,
      kind: 'dm',
      title: peer ? `${peer.displayName} (@${peer.username})` : `@${clean}`,
      handle: dmHandle,
      createdBy: currentUser.uid,
      memberUids: peer ? [currentUser.uid, peer.uid] : [currentUser.uid],
      lastMessagePreview: '',
      lastMessageAt: now,
      updatedAt: now,
      version: 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertChat(dmChat);
    setActiveChatId(dmChat.id);
    setActiveTab('chats');
    setJoinHandleInput('');

    await outboxSync.enqueueAndMaybeSync({
      op: 'CREATE_CHAT',
      entityId: dmChat.id,
      clientId,
      payload: dmChat,
    });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChat) return;
    const cleanText = msgInput.trim();

    if (editTarget) {
      if (!cleanText) return;
      const updatedMsg: SocialMessage = {
        ...editTarget,
        text: cleanText,
        mentions: parseMentions(cleanText),
        editedAt: Date.now(),
        updatedAt: Date.now(),
        version: editTarget.version + 1,
        syncStatus: isOnline ? 'synced' : 'queued',
      };
      sqliteStore.upsertMessage(updatedMsg);
      setEditTarget(null);
      setMsgInput('');
      await outboxSync.enqueueAndMaybeSync({
        op: 'EDIT_MESSAGE',
        entityId: updatedMsg.id,
        clientId: generateClientId('edit'),
        payload: updatedMsg,
      });
      return;
    }

    if (!cleanText && !msgFile) return;

    if (msgFile && !systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, msgFile.size)) {
      showToast(STORAGE_LOCKED_MESSAGE_KU);
      return;
    }

    try {
      let mediaUrl = '';
      let mediaMime = msgFile?.type || '';
      let mediaSizeBytes = msgFile?.size || 0;
      let deferredBlob: Blob | null = msgFile;
      const mediaKind: MediaKind = msgFile ? detectMediaKind(msgFile, msgFile.name) : 'none';

      if (msgFile && (systemSettings.inlineDbMediaMode || (isOnline && workerConfigured))) {
        const up = await uploadMediaSmart(
          msgFile,
          msgFile.name,
          mediaKind,
          currentUser.uid,
          quota,
          systemSettings.inlineDbMediaMode
        );
        mediaUrl = up.publicUrl;
        mediaMime = up.mimeType;
        mediaSizeBytes = up.sizeBytes;
        deferredBlob = null;
        if (!systemSettings.inlineDbMediaMode && !up.inline) {
          setQuota(await fetchQuotaState());
        }
      } else if (msgFile && !systemSettings.inlineDbMediaMode && isOnline && !workerConfigured) {
        showToast(t.r2NotConfiguredHint);
        return;
      }

      const clientId = generateClientId('msg');
      const now = Date.now();
      const expiresAt = msgExpireSec > 0 ? now + msgExpireSec * 1000 : undefined;
      const newMsg: SocialMessage = {
        id: clientId,
        clientId,
        chatId: activeChat.id,
        senderUid: currentUser.uid,
        senderUsername: currentUser.username,
        senderName: currentUser.displayName,
        text: cleanText,
        mediaKind,
        mediaUrl: mediaUrl || undefined,
        mediaMime: mediaMime || undefined,
        mediaSizeBytes,
        replyToId: replyTarget?.id,
        replyToPreview: replyTarget ? (replyTarget.text || `[${replyTarget.mediaKind}]`).slice(0, 70) : undefined,
        replyToSender: replyTarget?.senderName,
        mentions: parseMentions(cleanText),
        reactions: {},
        expiresAt,
        createdAt: now,
        updatedAt: now,
        version: 1,
        deleted: false,
        syncStatus: isOnline ? 'synced' : 'queued',
      };

      sqliteStore.upsertMessage(newMsg);
      sqliteStore.upsertChat({
        ...activeChat,
        lastMessagePreview: (cleanText || `[${mediaKind}]`).slice(0, 90),
        lastMessageAt: now,
        updatedAt: now,
        version: activeChat.version + 1,
      });

      setMsgInput('');
      setMsgFile(null);
      setReplyTarget(null);

      const res = await outboxSync.enqueueAndMaybeSync({
        op: 'SEND_MESSAGE',
        entityId: newMsg.id,
        clientId,
        payload: newMsg,
        mediaBlob: deferredBlob,
        mediaFilename: msgFile?.name,
        quota,
      });
      if (!res.syncedNow) {
        sqliteStore.upsertMessage({ ...newMsg, syncStatus: 'queued' });
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : String(err));
    }
  };

  // Single-reaction per user on chat messages
  const handleToggleMsgReaction = async (msg: SocialMessage, emoji: string) => {
    const prevReactions = msg.reactions || {};
    const alreadySelected = Array.isArray(prevReactions[emoji]) && prevReactions[emoji].includes(currentUser.uid);
    const reactions: Record<string, string[]> = {};

    Object.entries(prevReactions).forEach(([key, uids]) => {
      const cleaned = Array.isArray(uids) ? uids.filter((u) => u !== currentUser.uid) : [];
      if (cleaned.length > 0) reactions[key] = cleaned;
    });

    if (!alreadySelected) {
      reactions[emoji] = [...(reactions[emoji] || []), currentUser.uid];
    }

    const updated: SocialMessage = {
      ...msg,
      reactions,
      updatedAt: Date.now(),
      version: msg.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertMessage(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'EDIT_MESSAGE',
      entityId: updated.id,
      clientId: generateClientId('mreact'),
      payload: updated,
    });
  };

  const handlePinChatMessage = async (chat: SocialChat, msgId: string) => {
    const updated: SocialChat = {
      ...chat,
      pinnedMessageId: chat.pinnedMessageId === msgId ? undefined : msgId,
      updatedAt: Date.now(),
      version: chat.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertChat(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPDATE_CHAT',
      entityId: updated.id,
      clientId: generateClientId('pinm'),
      payload: updated,
    });
  };

  const handleSendVoiceBlob = async (chatId: string, blob: Blob, filename: string) => {
    if (!systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, blob.size)) {
      showToast(STORAGE_LOCKED_MESSAGE_KU);
      return;
    }

    let mediaUrl = '';
    let mediaMime = blob.type || 'audio/mp4';
    let mediaSizeBytes = blob.size;
    let deferredBlob: Blob | null = blob;
    if (systemSettings.inlineDbMediaMode || (isOnline && workerConfigured)) {
      const up = await uploadMediaSmart(
        blob,
        filename,
        'audio',
        currentUser.uid,
        quota,
        systemSettings.inlineDbMediaMode
      );
      mediaUrl = up.publicUrl;
      mediaMime = up.mimeType;
      mediaSizeBytes = up.sizeBytes;
      deferredBlob = null;
      if (!systemSettings.inlineDbMediaMode && !up.inline) {
        setQuota(await fetchQuotaState());
      }
    } else if (!systemSettings.inlineDbMediaMode && isOnline && !workerConfigured) {
      showToast(t.r2NotConfiguredHint);
      return;
    }

    const clientId = generateClientId('aud');
    const now = Date.now();
    const targetChat = sqliteStore.getChatById(chatId);
    const voiceMsg: SocialMessage = {
      id: clientId,
      clientId,
      chatId,
      senderUid: currentUser.uid,
      senderUsername: currentUser.username,
      senderName: currentUser.displayName,
      text: '🎙️ پەیامی دەنگی',
      mediaKind: 'audio',
      mediaUrl: mediaUrl || undefined,
      mediaMime,
      mediaSizeBytes,
      mentions: [],
      createdAt: now,
      updatedAt: now,
      version: 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertMessage(voiceMsg);
    if (targetChat) {
      sqliteStore.upsertChat({
        ...targetChat,
        lastMessagePreview: '🎙️ پەیامی دەنگی',
        lastMessageAt: now,
        updatedAt: now,
        version: targetChat.version + 1,
      });
    }

    await outboxSync.enqueueAndMaybeSync({
      op: 'SEND_MESSAGE',
      entityId: voiceMsg.id,
      clientId,
      payload: voiceMsg,
      mediaBlob: deferredBlob,
      mediaFilename: filename,
      quota,
    });
  };

  const handleToggleChatVoiceRecord = async () => {
    if (!activeChat) return;
    if (recordingVoice && voiceRecorderRef.current) {
      voiceRecorderRef.current.stop();
      return;
    }
    if (!systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, 40_000)) {
      showToast(STORAGE_LOCKED_MESSAGE_KU);
      return;
    }
    unlockAudioOnUserGesture();
    try {
      const res = await requestMediaWithIosFallbacks(false);
      const mime = pickSupportedAudioMime();
      const rec = mime ? new MediaRecorder(res.stream, { mimeType: mime }) : new MediaRecorder(res.stream);
      voiceChunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) voiceChunksRef.current.push(ev.data);
      };
      rec.onstop = async () => {
        setRecordingVoice(false);
        stopMediaStream(res.stream);
        const type = mime || 'audio/mp4';
        const blob = new Blob(voiceChunksRef.current, { type });
        if (blob.size > 0) {
          const ext = type.includes('mp4') ? 'm4a' : 'webm';
          await handleSendVoiceBlob(activeChat.id, blob, `voice_${Date.now()}.${ext}`);
        }
      };
      voiceRecorderRef.current = rec;
      rec.start();
      setRecordingVoice(true);
    } catch (err) {
      showToast(err instanceof Error ? err.message : String(err));
    }
  };

  const handleDeleteMessage = async (msg: SocialMessage) => {
    const deleted: SocialMessage = {
      ...msg,
      deleted: true,
      text: '',
      updatedAt: Date.now(),
      version: msg.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertMessage(deleted);
    await outboxSync.enqueueAndMaybeSync({
      op: 'DELETE_MESSAGE',
      entityId: msg.id,
      clientId: generateClientId('delm'),
      payload: deleted,
    });
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportDraft || !reportReason.trim()) return;
    const clientId = generateClientId('rep');
    const now = Date.now();
    const rep: SocialReport = {
      id: clientId,
      clientId,
      targetType: reportDraft.targetType,
      targetId: reportDraft.targetId,
      chatId: reportDraft.chatId,
      targetPreview: reportDraft.preview.slice(0, 120),
      reporterUid: currentUser.uid,
      reporterUsername: currentUser.username,
      reason: reportReason.trim(),
      status: 'open',
      createdAt: now,
      updatedAt: now,
      version: 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertReport(rep);
    setReportDraft(null);
    setReportReason('');
    showToast('ڕاپۆرتەکە نێردرا بۆ بەڕێوەبەر');
    await outboxSync.enqueueAndMaybeSync({
      op: 'CREATE_REPORT',
      entityId: rep.id,
      clientId,
      payload: rep,
    });
  };

  const handleResolveReport = async (rep: SocialReport) => {
    const updated: SocialReport = {
      ...rep,
      status: 'resolved',
      updatedAt: Date.now(),
      version: rep.version + 1,
    };
    sqliteStore.upsertReport(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'RESOLVE_REPORT',
      entityId: rep.id,
      clientId: generateClientId('rsv'),
      payload: updated,
    });
  };

  const launchCall = (mode: CallMode, mediaType: CallMediaType) => {
    unlockAudioOnUserGesture();
    setCallMode(mode);
    setCallMediaType(mediaType);
    setCallOpen(true);
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(@[a-zA-Z0-9_.-]{2,32})/g);
    return parts.map((part, idx) => {
      if (part.startsWith('@') && part.length > 2) {
        const handle = normalizeUsername(part);
        return (
          <button
            key={`${part}_${idx}`}
            type="button"
            className="kc-mention-link"
            onClick={() => void handleJoinOrOpenByHandle(handle)}
          >
            {part}
          </button>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  // Boot Gate
  if (!ready || !authChecked) {
    return (
      <div className="kc-boot-gate">
        <span className="kc-fb-brand-mark" style={{ fontSize: '2rem' }}>
          {t.appName}
        </span>
        <span className="kc-meta-line">{t.tagline}</span>
      </div>
    );
  }

  // Unauthenticated Visitor with Public ?post= or ?reel= Share Link
  if (!fbUser && (initialUrl.postId || initialUrl.reelId) && !showLoginOverride) {
    return (
      <PublicPostView
        t={t}
        lang={lang}
        theme={theme}
        postId={initialUrl.reelId || initialUrl.postId}
        isReel={Boolean(initialUrl.reelId)}
        onOpenLogin={() => setShowLoginOverride(true)}
      />
    );
  }

  // Unauthenticated Standard Auth Landing
  if (!fbUser) {
    return (
      <AuthLanding
        t={t}
        lang={lang}
        theme={theme}
        onChangeLang={setLang}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onAuthenticated={(profile) => {
          if (profile) setCurrentUser(profile);
        }}
      />
    );
  }

  const navLabels = {
    home: lang === 'en' ? 'Home' : lang === 'ar' ? 'الرئيسية' : 'سەرەکی',
    reels: lang === 'en' ? 'Reels' : lang === 'ar' ? 'ريلز' : 'ڕیلز',
    people: lang === 'en' ? 'People' : lang === 'ar' ? 'الأشخاص' : 'خەڵک',
    alerts: lang === 'en' ? 'Alerts' : lang === 'ar' ? 'الإشعارات' : 'ئاگاداری',
    menu: lang === 'en' ? 'Menu' : lang === 'ar' ? 'القائمة' : 'مێنیو',
    whatsOnMind:
      lang === 'en'
        ? `What's on your mind, ${currentUser.displayName.split(' ')[0]}?`
        : lang === 'ar'
          ? `بم تفكر يا ${currentUser.displayName.split(' ')[0]}؟`
          : `لە مێشکت چیدایە، ${currentUser.displayName.split(' ')[0]}؟`,
  };

  const alertsBadgeCount = unreadAlerts + friendRequests.length + outboxItems.length;

  return (
    <div className="kc-shell">
      {/* FACEBOOK + MESSENGER TOP BAR */}
      <header className="kc-fb-header">
        <div className="kc-fb-brand">
          <button
            type="button"
            className={`kc-circle-action-btn ${activeTab === 'menu' ? 'active' : ''}`}
            aria-label={navLabels.menu}
            onClick={() => setActiveTab('menu')}
          >
            <Menu size={20} />
          </button>
          <a
            href="/social/"
            className="kc-fb-brand-mark"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('home');
            }}
          >
            {t.appName}
          </a>
          <span
            className={`kc-status-text ${isOnline ? 'online' : 'offline'}`}
            style={{ fontSize: '0.72rem' }}
          >
            {syncing ? '⟳' : isOnline ? '●' : '○ Offline'}
            {outboxItems.length > 0 ? ` (${outboxItems.length})` : ''}
          </span>
        </div>

        <div className="kc-fb-header-actions">
          <button
            type="button"
            className="kc-circle-action-btn"
            aria-label="Create Post"
            title="پۆستی نوێ"
            onClick={() => {
              setActiveTab('home');
              setComposerExpanded(true);
            }}
          >
            <Plus size={20} />
          </button>

          <button
            type="button"
            className={`kc-circle-action-btn ${showFeedSearchBar ? 'active' : ''}`}
            aria-label="Search"
            title="گەڕان"
            onClick={() => {
              setActiveTab('home');
              setShowFeedSearchBar((v) => !v);
            }}
          >
            <Search size={19} />
          </button>

          <button
            type="button"
            className={`kc-circle-action-btn ${activeTab === 'chats' ? 'active' : ''}`}
            aria-label={t.navChats}
            title={t.navChats}
            onClick={() => setActiveTab('chats')}
          >
            <MessageCircle size={20} />
            {chats.length > 0 && <span className="kc-badge-dot">{chats.length}</span>}
          </button>
        </div>
      </header>

      {/* INCOMING CALL ALERT */}
      {incomingCall && !callOpen && (
        <div style={{ padding: '10px 16px 0', maxWidth: 1320, margin: '0 auto', width: '100%' }}>
          <div className="kc-alert-banner warn kc-incoming-box">
            <div>
              <strong>{t.incomingCallTitle}</strong>
              <span className="kc-meta-line">
                {incomingCall.callerName} (@{incomingCall.callerUsername}) · {incomingCall.chatTitle}
              </span>
            </div>
            <button
              type="button"
              className="kc-btn primary"
              onClick={() => {
                unlockAudioOnUserGesture();
                setCallMode('online');
                setCallMediaType(incomingCall.mediaType);
                setCallOpen(true);
              }}
            >
              <PhoneCall size={16} /> {t.acceptCall}
            </button>
          </div>
        </div>
      )}

      {/* MAIN 3-COLUMN WORKSPACE */}
      <main className="kc-main-grid">
        {/* DESKTOP LEFT NAVIGATION RAIL */}
        <aside className="kc-sidebar">
          <nav className="kc-nav-list" aria-label="Primary Navigation">
            <button
              type="button"
              className={`kc-nav-btn ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              <span className="kc-nav-btn-inner">
                <Home size={18} /> {navLabels.home}
              </span>
            </button>
            <button
              type="button"
              className={`kc-nav-btn ${activeTab === 'reels' ? 'active' : ''}`}
              onClick={() => setActiveTab('reels')}
            >
              <span className="kc-nav-btn-inner">
                <Film size={18} /> {navLabels.reels}
              </span>
              {reelsPosts.length > 0 && <span className="kc-count-mark">{reelsPosts.length}</span>}
            </button>
            <button
              type="button"
              className={`kc-nav-btn ${activeTab === 'people' ? 'active' : ''}`}
              onClick={() => setActiveTab('people')}
            >
              <span className="kc-nav-btn-inner">
                <Users size={18} /> {navLabels.people}
              </span>
              {friendRequests.length > 0 && <span className="kc-count-mark">{friendRequests.length}</span>}
            </button>
            <button
              type="button"
              className={`kc-nav-btn ${activeTab === 'chats' ? 'active' : ''}`}
              onClick={() => setActiveTab('chats')}
            >
              <span className="kc-nav-btn-inner">
                <MessageSquare size={18} /> {t.navChats}
              </span>
              {chats.length > 0 && <span className="kc-count-mark">{chats.length}</span>}
            </button>
            <button
              type="button"
              className={`kc-nav-btn ${activeTab === 'alerts' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('alerts');
                sqliteStore.markAllNotificationsRead(currentUser.uid);
              }}
            >
              <span className="kc-nav-btn-inner">
                <Bell size={18} /> {navLabels.alerts}
              </span>
              {alertsBadgeCount > 0 && <span className="kc-count-mark">{alertsBadgeCount}</span>}
            </button>
            <button
              type="button"
              className={`kc-nav-btn ${activeTab === 'calls' ? 'active' : ''}`}
              onClick={() => setActiveTab('calls')}
            >
              <span className="kc-nav-btn-inner">
                <Phone size={18} /> {t.navCalls}
              </span>
            </button>
            <button
              type="button"
              className={`kc-nav-btn ${activeTab === 'menu' ? 'active' : ''}`}
              onClick={() => setActiveTab('menu')}
            >
              <span className="kc-nav-btn-inner">
                <Settings size={18} /> {navLabels.menu}
              </span>
            </button>
            <button
              type="button"
              className="kc-nav-btn"
              onClick={() => setStatusNoteOpen(true)}
            >
              <span className="kc-nav-btn-inner">
                <Smile size={18} /> دۆخی ئێستا
              </span>
            </button>
          </nav>
        </aside>

        {/* CENTER CONTENT COLUMN */}
        <section className="kc-center-col">
          {/* HARD 9.90 GB LOCK BANNER */}
          {mediaLocked && (
            <div className="kc-alert-banner danger" data-testid="quota-lock-banner">
              <ShieldAlert size={20} style={{ flexShrink: 0 }} />
              <div>
                <strong>{t.quotaLockedMessage}</strong>
                <span className="kc-meta-line">{t.quotaLockedHint}</span>
              </div>
            </div>
          )}

          {/* TAB 1: HOME (Facebook Feed + Tall Stories + Mind Composer) */}
          {activeTab === 'home' && (
            <>
              {/* Compact "What's on your mind?" Composer Bar matching Screenshot 2 */}
              <div className="kc-card" style={{ padding: 12 }}>
                <div className="kc-fb-composer-bar">
                  <AvatarImg
                    user={currentUser}
                    size={42}
                    online
                    onClick={() => setAccountOpen(true)}
                  />
                  <button
                    type="button"
                    className="kc-mind-pill-btn"
                    onClick={() => setComposerExpanded((v) => !v)}
                  >
                    {navLabels.whatsOnMind}
                  </button>
                  <label
                    className="kc-circle-action-btn"
                    title={t.addPhotoVideo}
                    style={{ opacity: mediaLocked ? 0.5 : 1, cursor: 'pointer' }}
                  >
                    <ImagePlus size={20} style={{ color: '#31a24c' }} />
                    <input
                      type="file"
                      accept="image/*,video/*"
                      hidden
                      disabled={mediaLocked}
                      onChange={handleSelectPostFile}
                    />
                  </label>
                </div>

                {/* Expandable Full Post Composer */}
                {(composerExpanded || postFile || repostTarget || showPollBuilder) && (
                  <form
                    onSubmit={(e) => void handleCreatePost(e)}
                    className="kc-subsection"
                    style={{ paddingTop: 10, borderTop: '1px solid var(--kc-border)' }}
                  >
                    {systemSettings.inlineDbMediaMode && (
                      <div className="kc-meta-line" style={{ color: '#22c55e', fontWeight: 700 }}>
                        <Database size={13} style={{ verticalAlign: 'middle' }} /> مۆدی داتابەیس چالاکە: وێنە و ڤیدیۆکان بە کۆد لە ناو داتابەیسدا پاشەکەوت دەکرێن
                      </div>
                    )}

                    {repostTarget && (
                      <div className="kc-repost-card kc-roster-row">
                        <div>
                          <span className="kc-meta-line">
                            <Repeat2 size={13} style={{ verticalAlign: 'middle' }} /> ڕیپۆستکردنی پۆستی @{repostTarget.authorUsername}
                          </span>
                          <strong>{repostTarget.text.slice(0, 90) || '[Media]'}</strong>
                        </div>
                        <button type="button" className="kc-icon-btn" onClick={() => setRepostTarget(null)}>
                          <X size={15} />
                        </button>
                      </div>
                    )}

                    <textarea
                      className="kc-textarea"
                      placeholder={t.composePlaceholder}
                      value={postText}
                      onChange={(e) => setPostText(e.target.value)}
                    />

                    <div className="kc-btn-row">
                      <select
                        aria-label="Feeling"
                        className="kc-select"
                        style={{ width: 'auto', minHeight: 36, padding: '4px 10px', fontSize: '0.82rem' }}
                        value={postFeeling}
                        onChange={(e) => setPostFeeling(e.target.value)}
                      >
                        <option value="">😊 هەست / دۆخ</option>
                        <option value="😊 دڵخۆش">😊 دڵخۆش</option>
                        <option value="🔥 پڕجۆش">🔥 پڕجۆش</option>
                        <option value="💡 بیرکردنەوە">💡 بیرکردنەوە</option>
                        <option value="🎉 ئاهەنگ">🎉 ئاهەنگ</option>
                        <option value="☕ پشوو">☕ پشوو</option>
                      </select>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flex: 1, minWidth: 140 }}>
                        <MapPin size={15} style={{ color: 'var(--kc-muted)', flexShrink: 0 }} />
                        <input
                          className="kc-input"
                          style={{ minHeight: 36, padding: '4px 10px', fontSize: '0.82rem' }}
                          placeholder="شوێن (نموونە: هەولێر)"
                          value={postLocation}
                          onChange={(e) => setPostLocation(e.target.value)}
                        />
                      </div>
                    </div>

                    {!postFile && !showPollBuilder && !repostTarget && (
                      <div className="kc-btn-row">
                        <span className="kc-meta-line" style={{ display: 'inline' }}>
                          <Palette size={13} style={{ verticalAlign: 'middle' }} /> ڕەنگی پۆست:
                        </span>
                        {(['none', 'ocean', 'sunset', 'emerald', 'violet', 'crimson'] as PostBgTheme[]).map((bg) => (
                          <button
                            key={bg}
                            type="button"
                            className={`kc-btn ${postBgTheme === bg ? 'primary' : ''}`}
                            style={{ minHeight: 32, padding: '2px 9px', fontSize: '0.76rem' }}
                            onClick={() => setPostBgTheme(bg)}
                          >
                            {bg === 'none' ? 'ئاسایی' : bg}
                          </button>
                        ))}
                      </div>
                    )}

                    {showPollBuilder && (
                      <div className="kc-poll-box">
                        <input
                          className="kc-input"
                          placeholder="پرسیاری ڕاپرسی بنووسە..."
                          value={pollQuestion}
                          onChange={(e) => setPollQuestion(e.target.value)}
                        />
                        <input
                          className="kc-input"
                          placeholder="بژاردەی ١"
                          value={pollOpt1}
                          onChange={(e) => setPollOpt1(e.target.value)}
                        />
                        <input
                          className="kc-input"
                          placeholder="بژاردەی ٢"
                          value={pollOpt2}
                          onChange={(e) => setPollOpt2(e.target.value)}
                        />
                        <input
                          className="kc-input"
                          placeholder="بژاردەی ٣ (ئیختیاری)"
                          value={pollOpt3}
                          onChange={(e) => setPollOpt3(e.target.value)}
                        />
                      </div>
                    )}

                    {postFile && (
                      <div className="kc-roster-row">
                        <span className="kc-meta-line">
                          {postFile.name} · {formatBytes(postFile.size)}
                        </span>
                        <button type="button" className="kc-btn" onClick={() => setPostFile(null)}>
                          <X size={15} />
                        </button>
                      </div>
                    )}

                    <div className="kc-roster-row">
                      <div className="kc-btn-row">
                        <label className="kc-btn" style={{ opacity: mediaLocked ? 0.5 : 1 }}>
                          <ImagePlus size={16} />
                          <span>{mediaLocked ? t.quotaLockedMessage : t.addPhotoVideo}</span>
                          <input
                            type="file"
                            accept="image/*,video/*"
                            hidden
                            disabled={mediaLocked}
                            onChange={handleSelectPostFile}
                          />
                        </label>
                        <button
                          type="button"
                          className={`kc-btn ${showPollBuilder ? 'primary' : ''}`}
                          onClick={() => setShowPollBuilder((v) => !v)}
                        >
                          <ListChecks size={16} /> ڕاپرسی
                        </button>
                      </div>
                      <button type="submit" className="kc-btn primary" disabled={postSubmitting}>
                        <Send size={16} />
                        <span>{postSubmitting ? '...' : t.publishPost}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Tall Vertical Stories Strip matching Screenshot 2 */}
              <div className="kc-card" style={{ padding: 12 }}>
                <div className="kc-tall-stories-row">
                  <button
                    type="button"
                    className="kc-tall-story-card create"
                    onClick={() => setShowStoryComposer((v) => !v)}
                  >
                    {currentUser.avatarUrl ? (
                      <img src={currentUser.avatarUrl} alt={currentUser.displayName} className="kc-tall-story-bg" />
                    ) : (
                      <div className="kc-tall-story-bg fallback" />
                    )}
                    <div className="kc-tall-story-plus">
                      <Plus size={20} />
                    </div>
                    <span className="kc-tall-story-name">{t.addStory}</span>
                  </button>

                  {stories.map((st, idx) => (
                    <button
                      key={st.id}
                      type="button"
                      className="kc-tall-story-card"
                      style={{ background: st.bgGradient || undefined }}
                      onClick={() => void handleOpenStory(idx)}
                    >
                      {st.mediaUrl && st.mediaKind === 'image' && (
                        <img src={st.mediaUrl} alt={st.caption || st.authorName} className="kc-tall-story-bg" />
                      )}
                      {st.mediaUrl && st.mediaKind === 'video' && (
                        <video src={st.mediaUrl} className="kc-tall-story-bg" muted playsInline />
                      )}
                      <div className="kc-tall-story-ring">
                        <AvatarImg name={st.authorName} src={st.authorAvatar} size={34} />
                      </div>
                      <span className="kc-tall-story-name">{st.caption || st.authorName}</span>
                    </button>
                  ))}
                </div>

                {showStoryComposer && (
                  <form onSubmit={(e) => void handleCreateStory(e)} className="kc-subsection" style={{ paddingTop: 10 }}>
                    <input
                      className="kc-input"
                      placeholder={t.storyCaptionPlaceholder}
                      value={storyCaption}
                      onChange={(e) => setStoryCaption(e.target.value)}
                    />
                    <div className="kc-btn-row">
                      <input
                        className="kc-input"
                        style={{ flex: 1, minWidth: 160 }}
                        placeholder="ستیکەری دۆخ (نموونە: 🔥 سەرهێڵ یان 📍 هەولێر)"
                        value={storySticker}
                        onChange={(e) => setStorySticker(e.target.value)}
                      />
                      <select
                        className="kc-select"
                        style={{ width: 'auto' }}
                        value={storyGradient}
                        onChange={(e) => setStoryGradient(e.target.value)}
                      >
                        <option value="">ڕەنگی بنەڕەت</option>
                        <option value="linear-gradient(155deg, #0284c7, #1e1b4b)">شین و شەو</option>
                        <option value="linear-gradient(155deg, #db2777, #ea580c)">ئاوابوون</option>
                        <option value="linear-gradient(155deg, #059669, #064e3b)">زمەڕەد</option>
                      </select>
                    </div>
                    <div className="kc-btn-row">
                      <label className="kc-btn" style={{ opacity: mediaLocked ? 0.5 : 1 }}>
                        <ImagePlus size={16} />
                        <span>{mediaLocked ? t.quotaLockedMessage : t.addPhotoVideo}</span>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          hidden
                          disabled={mediaLocked}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f && !systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, f.size)) {
                              showToast(STORAGE_LOCKED_MESSAGE_KU);
                              return;
                            }
                            setStoryFile(f || null);
                          }}
                        />
                      </label>
                      {storyFile && <span className="kc-meta-line">{storyFile.name}</span>}
                      <button type="submit" className="kc-btn primary">
                        {t.publishPost}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Search Input (when toggled) + Category Filter Chips */}
              <div className="kc-card" style={{ padding: 10 }}>
                {showFeedSearchBar && (
                  <div className="kc-search-pill-box" style={{ marginBottom: 6 }}>
                    <Search size={17} style={{ color: 'var(--kc-muted)' }} />
                    <input
                      className="kc-search-bare"
                      placeholder="گەڕان لە پۆست، @یوزەر، یان شوێن..."
                      value={feedSearch}
                      onChange={(e) => setFeedSearch(e.target.value)}
                      autoFocus
                    />
                    {feedSearch && (
                      <button type="button" className="kc-msg-tool-btn" onClick={() => setFeedSearch('')}>
                        <X size={16} />
                      </button>
                    )}
                  </div>
                )}
                <div className="kc-filter-strip">
                  {(
                    [
                      ['all', 'هەموو'],
                      ['following', 'فۆڵۆکراوەکان'],
                      ['media', 'وێنە و ڤیدیۆ'],
                      ['polls', 'ڕاپرسی'],
                      ['saved', `پاشەکەوت (${savedPostIds.length})`],
                    ] as Array<[FeedFilter, string]>
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      className={`kc-filter-btn ${feedFilter === key ? 'active' : ''}`}
                      onClick={() => setFeedFilter(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feed Posts */}
              {filteredPosts.length === 0 ? (
                <div className="kc-card">
                  <span className="kc-meta-line">{t.noPostsYet}</span>
                </div>
              ) : (
                filteredPosts.map((post) => {
                  const author = userMap.get(post.authorUid);
                  const pollTotal = post.poll
                    ? post.poll.options.reduce((sum, o) => sum + (o.voterUids?.length || 0), 0)
                    : 0;
                  const reactionChoices = hasPlusAccess
                    ? ['👍', '❤️', '😂', '🔥', '😮', '💎', '🚀']
                    : ['👍', '❤️', '😂', '🔥', '😮'];
                  const isSaved = savedPostIds.includes(post.id);

                  return (
                    <article key={post.id} className="kc-card kc-feed-card" data-testid={`post-${post.id}`}>
                      {post.pinned && (
                        <div className="kc-meta-line" style={{ color: 'var(--kc-accent)', fontWeight: 700 }}>
                          <Pin size={13} style={{ verticalAlign: 'middle' }} /> پۆستی پینکراو
                        </div>
                      )}
                      <div className="kc-post-head">
                        <div
                          className="kc-author-row"
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedProfileUid(post.authorUid)}
                        >
                          <AvatarImg
                            user={author}
                            name={post.authorName}
                            src={post.authorAvatar}
                            size={44}
                            online={isUserOnline(author)}
                          />
                          <div>
                            <strong>
                              {post.authorName} {renderUserBadge(author)}
                            </strong>
                            {author?.moodStatus && (
                              <span className="kc-meta-line" style={{ display: 'inline', marginInlineStart: 6 }}>
                                · {author.moodStatus}
                              </span>
                            )}
                            {(post.feeling || post.location) && (
                              <span className="kc-meta-line" style={{ color: 'var(--kc-accent)' }}>
                                {post.feeling ? `${post.feeling}` : ''}
                                {post.feeling && post.location ? ' · ' : ''}
                                {post.location ? `📍 ${post.location}` : ''}
                              </span>
                            )}
                            <span className="kc-meta-line">
                              <button
                                type="button"
                                className="kc-mention-link"
                                onClick={(ev) => {
                                  ev.stopPropagation();
                                  setSelectedProfileUid(post.authorUid);
                                }}
                              >
                                @{post.authorUsername}
                              </button>{' '}
                              · {formatRelativeTime(post.createdAt, lang)}
                              {post.editedAt ? ` · ${t.editedTag}` : ''}
                              {post.syncStatus === 'queued' ? ` · ${t.queuedBadge}` : ''}
                            </span>
                          </div>
                        </div>

                        <div className="kc-btn-row">
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title="پاشەکەوتکردن"
                            onClick={() => handleToggleSavePost(post.id)}
                          >
                            <Bookmark size={16} style={{ color: isSaved ? 'var(--kc-warn)' : undefined }} />
                          </button>
                          {(hasPlusAccess || post.authorUid === currentUser.uid || adminAccess) && (
                            <button
                              type="button"
                              className="kc-icon-btn"
                              title="پینکردنی پۆست"
                              onClick={() => void handleTogglePinPost(post)}
                            >
                              <Pin size={16} style={{ color: post.pinned ? 'var(--kc-accent)' : undefined }} />
                            </button>
                          )}
                          {(post.authorUid === currentUser.uid || adminAccess) && (
                            <button
                              type="button"
                              className="kc-icon-btn"
                              title={t.edit}
                              onClick={() => {
                                setEditingPost(post);
                                setEditPostText(post.text);
                              }}
                            >
                              <Edit3 size={16} />
                            </button>
                          )}
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title={t.share}
                            onClick={() => {
                              const url = buildShareLink(
                                post.mediaKind === 'video' ? { reelId: post.id } : { postId: post.id }
                              );
                              void navigator.clipboard?.writeText(url);
                              showToast(t.copiedToast);
                            }}
                          >
                            <Share2 size={16} />
                          </button>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title={t.report}
                            onClick={() =>
                              setReportDraft({
                                targetType: 'post',
                                targetId: post.id,
                                preview: post.text || '[Media Post]',
                              })
                            }
                          >
                            <Flag size={16} />
                          </button>
                          {(post.authorUid === currentUser.uid || adminAccess) && (
                            <button
                              type="button"
                              className="kc-icon-btn"
                              title={t.delete}
                              onClick={() => void handleDeletePost(post)}
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>

                      {post.text &&
                        (post.bgTheme && post.bgTheme !== 'none' && !post.mediaUrl ? (
                          <div className={`kc-post-colored kc-post-bg-${post.bgTheme}`}>
                            {renderFormattedText(post.text)}
                          </div>
                        ) : (
                          <div className="kc-post-body">{renderFormattedText(post.text)}</div>
                        ))}

                      {post.repostOf && (
                        <div className="kc-repost-card">
                          <span className="kc-meta-line">
                            <Repeat2 size={13} style={{ verticalAlign: 'middle' }} />{' '}
                            <strong>{post.repostOf.authorName}</strong> (@{post.repostOf.authorUsername})
                          </span>
                          <div>{post.repostOf.text}</div>
                        </div>
                      )}

                      {post.poll && (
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
                                onClick={() => void handleVotePoll(post, opt.id)}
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
                      )}

                      {post.mediaUrl && post.mediaKind === 'image' && (
                        <div className="kc-media-box">
                          <img src={post.mediaUrl} alt="Post attachment" loading="lazy" />
                        </div>
                      )}
                      {post.mediaUrl && post.mediaKind === 'video' && (
                        <div className="kc-media-box">
                          <video
                            src={post.mediaUrl}
                            controls
                            playsInline
                            onPlay={() => handleRecordView(post.id)}
                          />
                        </div>
                      )}

                      {/* Single reaction per user */}
                      <div className="kc-reaction-bar">
                        {reactionChoices.map((emoji) => {
                          const list = post.reactions?.[emoji] || [];
                          const mine = list.includes(currentUser.uid);
                          return (
                            <button
                              key={emoji}
                              type="button"
                              className={`kc-reaction-chip ${mine ? 'active' : ''}`}
                              onClick={() => void handleTogglePostReaction(post, emoji)}
                            >
                              <span>{emoji}</span>
                              {list.length > 0 && <span className="mono">{list.length}</span>}
                            </button>
                          );
                        })}
                      </div>

                      <div className="kc-post-actions">
                        <button
                          type="button"
                          className={`kc-btn ${post.likedByMe ? 'primary' : ''}`}
                          onClick={() => void handleToggleLike(post)}
                        >
                          <Heart size={16} />
                          <span className="mono">{post.likesCount}</span>
                        </button>
                        <button
                          type="button"
                          className="kc-btn"
                          onClick={() =>
                            setOpenCommentsPostId((cur) => (cur === post.id ? null : post.id))
                          }
                        >
                          <MessageCircle size={16} />
                          <span className="mono">{post.commentsCount}</span>
                        </button>
                        {typeof post.viewsCount === 'number' && post.viewsCount > 0 && (
                          <span className="kc-btn" style={{ cursor: 'default' }}>
                            <Eye size={16} />
                            <span className="mono">{post.viewsCount}</span>
                          </span>
                        )}
                        <button
                          type="button"
                          className="kc-btn"
                          onClick={() => {
                            setRepostTarget(post);
                            setComposerExpanded(true);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            showToast('پۆستەکە ئامادەکرا بۆ ڕیپۆستکردن');
                          }}
                        >
                          <Repeat2 size={16} />
                          <span>ڕیپۆست</span>
                        </button>
                      </div>

                      {openCommentsPostId === post.id && (
                        <div className="kc-comments-box">
                          {openComments.map((c) => (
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
                              onChange={(e) => setCommentInput(e.target.value)}
                            />
                            <button
                              type="button"
                              className="kc-btn primary"
                              onClick={() => void handleAddComment(post)}
                            >
                              <Send size={16} />
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </>
          )}

          {/* TAB 2: REELS (Vertical Videos Showcase) */}
          {activeTab === 'reels' && (
            <ReelsView
              t={t}
              lang={lang}
              reels={reelsPosts}
              userMap={userMap}
              currentUser={currentUser}
              mediaLocked={mediaLocked}
              onUploadReelFile={handleUploadReelFile}
              onToggleLike={handleToggleLike}
              onToggleFollow={handleToggleFollow}
              onOpenProfile={(uid) => setSelectedProfileUid(uid)}
              onRecordView={handleRecordView}
              onAddComment={handleAddCommentText}
              onToast={showToast}
            />
          )}

          {/* TAB 3: PEOPLE DIRECTORY & STORIES */}
          {activeTab === 'people' && (
            <PeopleDirectoryView
              lang={lang}
              currentUser={currentUser}
              users={users}
              stories={stories}
              friendRequests={friendRequests}
              onOpenStory={(idx) => void handleOpenStory(idx)}
              onCreateStoryClick={() => {
                setActiveTab('home');
                setShowStoryComposer(true);
              }}
              onOpenProfile={(uid) => setSelectedProfileUid(uid)}
              onStartDm={(username) => void handleStartDmByUsername(username)}
              onToggleFollow={handleToggleFollow}
              onSendFriendRequest={handleSendFriendRequest}
              onRespondFriendRequest={handleRespondFriendRequest}
            />
          )}

          {/* TAB 4: NOTIFICATIONS & FRIEND REQUESTS (Screenshot 3 Style) */}
          {activeTab === 'alerts' && (
            <>
              <div className="kc-section-header">
                <h2 className="kc-page-title">{navLabels.alerts}</h2>
              </div>

              {/* Incoming Friend Requests */}
              {friendRequests.length > 0 && (
                <div className="kc-card">
                  <h3 className="kc-card-title">
                    <span>داواکارییەکانی هاوڕێیەتی ({friendRequests.length})</span>
                  </h3>
                  {friendRequests.map((req) => (
                    <div key={req.id} className="kc-people-row">
                      <div
                        className="kc-author-row"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedProfileUid(req.fromUid)}
                      >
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
                          onClick={() => void handleRespondFriendRequest(req, 'accepted')}
                        >
                          <Check size={15} /> پەسەندکردن
                        </button>
                        <button
                          type="button"
                          className="kc-icon-btn"
                          style={{ minHeight: 38, minWidth: 38 }}
                          onClick={() => void handleRespondFriendRequest(req, 'rejected')}
                          aria-label="Decline"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* People You May Know Suggestions */}
              {users.filter((u) => u.uid !== currentUser.uid && !sqliteStore.isFollowing(currentUser.uid, u.uid)).length > 0 && (
                <div className="kc-card">
                  <h3 className="kc-card-title">کەسانی نزیک · People you may know</h3>
                  {users
                    .filter((u) => u.uid !== currentUser.uid && !sqliteStore.isFollowing(currentUser.uid, u.uid))
                    .slice(0, 4)
                    .map((u) => (
                      <div key={u.uid} className="kc-people-row">
                        <div
                          className="kc-author-row"
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedProfileUid(u.uid)}
                        >
                          <AvatarImg user={u} size={46} online={isUserOnline(u)} />
                          <div>
                            <strong>{u.displayName}</strong>
                            <span className="kc-meta-line">@{u.username}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="kc-btn primary"
                          style={{ minHeight: 36, padding: '4px 12px', fontSize: '0.82rem' }}
                          onClick={() => void handleSendFriendRequest(u)}
                        >
                          <UserPlus size={15} /> زیادکردن
                        </button>
                      </div>
                    ))}
                </div>
              )}

              {/* Activity Notifications */}
              <div className="kc-card">
                <h3 className="kc-card-title">{t.navAlerts}</h3>
                {notifications.length === 0 ? (
                  <span className="kc-meta-line">{t.noResults}</span>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className="kc-comment-item kc-roster-row"
                      style={{ cursor: n.refChatId || n.refPostId ? 'pointer' : undefined }}
                      onClick={() => {
                        if (n.refChatId) {
                          setActiveChatId(n.refChatId);
                          setActiveTab('chats');
                        } else if (n.refPostId) {
                          setOpenCommentsPostId(n.refPostId);
                          setActiveTab('home');
                        }
                      }}
                    >
                      <div>
                        <strong>{n.title}</strong>
                        <div className="kc-meta-line">{n.body}</div>
                      </div>
                      {!n.read && <span className="kc-online-dot" style={{ background: 'var(--kc-accent)' }} />}
                    </div>
                  ))
                )}
              </div>

              {/* Sync Outbox Queue */}
              <div className="kc-card">
                <div className="kc-card-title">
                  <span>{t.outboxQueueTitle} ({outboxItems.length})</span>
                  <button
                    type="button"
                    className="kc-btn primary"
                    onClick={() => void outboxSync.flushQueue(true)}
                    disabled={!isOnline || syncing}
                  >
                    <RefreshCw size={16} /> {t.retryNow}
                  </button>
                </div>
                {outboxItems.length === 0 ? (
                  <span className="kc-meta-line">
                    <CheckCheck size={15} style={{ verticalAlign: 'middle' }} /> هەموو داتاکان لەگەڵ Firebase هاوکاتکراون
                  </span>
                ) : (
                  outboxItems.map((ob) => (
                    <div key={ob.id} className="kc-comment-item kc-roster-row">
                      <div>
                        <strong className="mono">{ob.op}</strong>
                        <span className="kc-meta-line">
                          {ob.clientId} · attempts: {ob.attempts}
                          {ob.lastError ? ` · ${ob.lastError}` : ''}
                        </span>
                      </div>
                      <span className="kc-count-mark">{ob.status}</span>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* TAB 5: MENU & SETTINGS (Screenshots 5 & 6 + Admin tafteshok@gmail.com) */}
          {activeTab === 'menu' && (
            <MenuAndSettingsView
              t={t}
              lang={lang}
              theme={theme}
              currentUser={currentUser}
              adminAccess={adminAccess}
              hasPlusAccess={hasPlusAccess}
              systemSettings={systemSettings}
              quota={quota}
              chats={chats}
              users={users}
              reports={reports}
              friendRequestsCount={friendRequests.length}
              savedCount={savedPostIds.length}
              onChangeLang={setLang}
              onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              onOpenAccount={() => setAccountOpen(true)}
              onOpenPlus={() => setPlusHubOpen(true)}
              onOpenStatusNote={() => setStatusNoteOpen(true)}
              onOpenChats={() => setActiveTab('chats')}
              onOpenCreateGroup={() => {
                setShowCreateChat(true);
                setActiveTab('chats');
              }}
              onOpenPeopleRequests={() => setActiveTab('people')}
              onOpenSavedPosts={() => {
                setFeedFilter('saved');
                setActiveTab('home');
              }}
              onOpenCalls={() => setActiveTab('calls')}
              onUploadAvatar={handleUploadAvatar}
              onToggleInlineDbMedia={handleToggleSystemInlineMedia}
              onAdminBroadcast={handleAdminBroadcast}
              onAdminDeleteChat={handleAdminDeleteChat}
              onOpenChat={(chatId) => {
                setActiveChatId(chatId);
                setActiveTab('chats');
              }}
              onResolveReport={handleResolveReport}
              onAdminUserPatch={handleAdminUserPatch}
              onUpdateQuota={setQuota}
              onToast={showToast}
            />
          )}

          {/* MESSENGER CHATS & GROUPS VIEW (Screenshot 1 Style Strip + Thread) */}
          {activeTab === 'chats' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Active People & Status Notes Strip (Screenshot 1 Style) */}
              <div className="kc-card" style={{ padding: '10px 12px' }}>
                <div className="kc-active-notes-strip">
                  <button
                    type="button"
                    className="kc-note-chip-card"
                    onClick={() => setStatusNoteOpen(true)}
                  >
                    {currentUser.statusNote && (
                      <span className="kc-note-mini-bubble">{currentUser.statusNote}</span>
                    )}
                    <AvatarImg user={currentUser} size={54} online />
                    <span className="kc-meta-line" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                      + دۆخی تۆ
                    </span>
                  </button>

                  {activeStripUsers.map((u) => (
                    <button
                      key={u.uid}
                      type="button"
                      className="kc-note-chip-card"
                      onClick={() => void handleStartDmByUsername(u.username)}
                    >
                      {u.statusNote && (
                        <span className="kc-note-mini-bubble">{u.statusNote}</span>
                      )}
                      <AvatarImg user={u} size={54} online={isUserOnline(u)} />
                      <span
                        className="kc-meta-line"
                        style={{
                          fontSize: '0.72rem',
                          maxWidth: 72,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {u.displayName.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="kc-chat-workspace">
                <div className="kc-chat-list-pane">
                  <div className="kc-roster-row">
                    <strong>{t.chatsTitle}</strong>
                    <button
                      type="button"
                      className="kc-btn primary"
                      onClick={() => setShowCreateChat((v) => !v)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void handleJoinOrOpenByHandle(joinHandleInput);
                    }}
                    className="kc-btn-row"
                    style={{ flexWrap: 'nowrap' }}
                  >
                    <input
                      className="kc-input"
                      placeholder={t.joinByHandlePlaceholder}
                      value={joinHandleInput}
                      onChange={(e) => setJoinHandleInput(e.target.value)}
                    />
                    <button type="submit" className="kc-btn" title={t.joinAction}>
                      <Search size={16} />
                    </button>
                  </form>

                  {showCreateChat && (
                    <form onSubmit={(e) => void handleCreateChat(e)} className="kc-subsection">
                      <select
                        className="kc-select"
                        value={newChatKind}
                        onChange={(e) => setNewChatKind(e.target.value as 'group' | 'channel' | 'dm')}
                      >
                        <option value="group">{t.groupKind}</option>
                        <option value="channel">{t.channelKind}</option>
                        <option value="dm">{t.dmKind}</option>
                      </select>
                      <input
                        className="kc-input"
                        placeholder={t.groupTitleLabel}
                        value={newChatTitle}
                        onChange={(e) => setNewChatTitle(e.target.value)}
                      />
                      <input
                        className="kc-input mono"
                        placeholder={t.handleLabel}
                        value={newChatHandle}
                        onChange={(e) => setNewChatHandle(e.target.value)}
                      />
                      <button type="submit" className="kc-btn primary">
                        {t.createAction}
                      </button>
                    </form>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {chats.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        className={`kc-chat-item ${activeChatId === ch.id ? 'active' : ''}`}
                        onClick={() => setActiveChatId(ch.id)}
                      >
                        <strong>{ch.title}</strong>
                        <span className="kc-meta-line">
                          @{ch.handle} · {ch.lastMessagePreview || ch.kind}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Chat Thread */}
                <div className="kc-chat-thread-pane">
                  {!activeChat ? (
                    <div style={{ padding: 24, margin: 'auto', textAlign: 'center' }}>
                      <MessageSquare size={32} className="kc-accent-icon" />
                      <p className="kc-meta-line">{t.noChatSelected}</p>
                    </div>
                  ) : (
                    <>
                      <div className="kc-chat-thread-header">
                        <div className="kc-btn-row" style={{ flex: 1 }}>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            onClick={() => setActiveChatId(null)}
                            aria-label="Back to chat list"
                          >
                            {lang === 'en' ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
                          </button>
                          <div style={{ cursor: 'pointer' }} onClick={() => setChatInfoOpen(true)}>
                            <strong>{activeChat.title}</strong>
                            <span className="kc-meta-line">
                              @{activeChat.handle} · {activeChat.memberUids.length} ئەندام
                              {activeChat.inviteCode ? ` · ${activeChat.inviteCode}` : ''}
                            </span>
                          </div>
                        </div>

                        <div className="kc-btn-row">
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title="گەڕان لە نامەکاندا"
                            onClick={() => setShowChatSearch((v) => !v)}
                          >
                            <Search size={17} />
                          </button>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title={mutedChats.includes(activeChat.id) ? 'لابردنی میوت' : 'میوتکردن'}
                            onClick={() => handleToggleMuteChat(activeChat.id)}
                          >
                            {mutedChats.includes(activeChat.id) ? <BellOff size={17} /> : <Bell size={17} />}
                          </button>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title={t.callOnlineAudio}
                            onClick={() => launchCall('online', 'audio')}
                          >
                            <Phone size={17} />
                          </button>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title={t.callOnlineVideo}
                            onClick={() => launchCall('online', 'video')}
                          >
                            <Video size={17} />
                          </button>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title={t.callOfflineDirect}
                            onClick={() => launchCall('offline_direct', 'audio')}
                          >
                            <WifiOff size={17} />
                          </button>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title={t.callOfflineGroup}
                            onClick={() => launchCall('offline_group', 'audio')}
                          >
                            <Users size={17} />
                          </button>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title={t.share}
                            onClick={() => {
                              const url = buildShareLink({ joinHandle: activeChat.handle });
                              void navigator.clipboard?.writeText(url);
                              showToast(t.copiedToast);
                            }}
                          >
                            <Share2 size={17} />
                          </button>
                          <button
                            type="button"
                            className="kc-icon-btn"
                            title="ڕێکخستنی گروپ و ئەندامان"
                            onClick={() => setChatInfoOpen(true)}
                          >
                            <Settings size={17} />
                          </button>
                        </div>
                      </div>

                      {showChatSearch && (
                        <div style={{ padding: '8px 14px', borderBottom: '1px solid var(--kc-border)' }}>
                          <div className="kc-btn-row" style={{ flexWrap: 'nowrap' }}>
                            <input
                              className="kc-input"
                              style={{ minHeight: 36 }}
                              placeholder="گەڕان لە ناو ئەم چاتەدا..."
                              value={chatSearchQuery}
                              onChange={(e) => setChatSearchQuery(e.target.value)}
                            />
                            {chatSearchQuery && (
                              <button type="button" className="kc-icon-btn" onClick={() => setChatSearchQuery('')}>
                                <X size={15} />
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {activeChat.pinnedMessageId &&
                        (() => {
                          const pinnedMsg = activeMessages.find((x) => x.id === activeChat.pinnedMessageId);
                          if (!pinnedMsg) return null;
                          return (
                            <div className="kc-pinned-banner">
                              <span>
                                <Pin size={13} style={{ verticalAlign: 'middle' }} /> <strong>{pinnedMsg.senderName}:</strong>{' '}
                                {pinnedMsg.text.slice(0, 70)}
                              </span>
                              {(adminAccess ||
                                activeChat.createdBy === currentUser.uid ||
                                (activeChat.adminUids || []).includes(currentUser.uid) ||
                                hasPlusAccess) && (
                                <button
                                  type="button"
                                  className="kc-msg-tool-btn"
                                  onClick={() => void handlePinChatMessage(activeChat, pinnedMsg.id)}
                                >
                                  <X size={14} />
                                </button>
                              )}
                            </div>
                          );
                        })()}

                      <div
                        className={`kc-messages-scroll ${
                          currentUser.chatWallpaper && currentUser.chatWallpaper !== 'default'
                            ? `kc-wallpaper-${currentUser.chatWallpaper}`
                            : ''
                        }`}
                      >
                        {filteredMessages.map((m) => {
                          const mine = m.senderUid === currentUser.uid;
                          const senderProfile = userMap.get(m.senderUid);
                          const msgReactChoices = hasPlusAccess ? ['👍', '❤️', '😂', '🔥', '💎'] : ['👍', '❤️', '😂'];
                          return (
                            <div key={m.id} className={`kc-msg-bubble ${mine ? 'mine' : ''}`}>
                              <span
                                className="kc-meta-line"
                                style={{ cursor: 'pointer' }}
                                onClick={() => setSelectedProfileUid(m.senderUid)}
                              >
                                <strong>
                                  {m.senderName} {renderUserBadge(senderProfile)}
                                </strong>{' '}
                                (@{m.senderUsername}) · {formatRelativeTime(m.createdAt, lang)}
                                {m.editedAt ? ` · ${t.editedTag}` : ''}
                                {m.expiresAt ? ' · ⏳ سناپ' : ''}
                                {m.syncStatus === 'queued' ? ` · ${t.queuedBadge}` : ''}
                              </span>

                              {m.replyToId && !m.deleted && (
                                <div className="kc-reply-quote">
                                  {t.replyingTo} {m.replyToSender}: {m.replyToPreview}
                                </div>
                              )}

                              {m.deleted ? (
                                <em className="kc-meta-line">{t.deletedMessage}</em>
                              ) : (
                                <>
                                  {m.text && <div className="kc-post-body">{renderFormattedText(m.text)}</div>}
                                  {m.mediaUrl && m.mediaKind === 'image' && (
                                    <img
                                      src={m.mediaUrl}
                                      alt="Attachment"
                                      style={{ maxWidth: 260, borderRadius: 8 }}
                                    />
                                  )}
                                  {m.mediaUrl && m.mediaKind === 'video' && (
                                    <video src={m.mediaUrl} controls playsInline style={{ maxWidth: 260, borderRadius: 8 }} />
                                  )}
                                  {m.mediaUrl && m.mediaKind === 'audio' && (
                                    <audio src={m.mediaUrl} controls playsInline style={{ maxWidth: 240 }} />
                                  )}
                                </>
                              )}

                              {!m.deleted && (
                                <>
                                  <div className="kc-reaction-bar">
                                    {msgReactChoices.map((emoji) => {
                                      const list = m.reactions?.[emoji] || [];
                                      const hasMine = list.includes(currentUser.uid);
                                      return (
                                        <button
                                          key={emoji}
                                          type="button"
                                          className={`kc-reaction-chip ${hasMine ? 'active' : ''}`}
                                          style={{ minHeight: 24, fontSize: '0.74rem', padding: '1px 6px' }}
                                          onClick={() => void handleToggleMsgReaction(m, emoji)}
                                        >
                                          <span>{emoji}</span>
                                          {list.length > 0 && <span className="mono">{list.length}</span>}
                                        </button>
                                      );
                                    })}
                                  </div>
                                  <div className="kc-msg-tools">
                                    <button
                                      type="button"
                                      className="kc-msg-tool-btn"
                                      onClick={() => {
                                        setEditTarget(null);
                                        setReplyTarget(m);
                                      }}
                                    >
                                      <Reply size={13} /> {t.reply}
                                    </button>
                                    <button
                                      type="button"
                                      className="kc-msg-tool-btn"
                                      onClick={() => setForwardTarget(m)}
                                    >
                                      <Forward size={13} /> ناردن
                                    </button>
                                    {(adminAccess ||
                                      hasPlusAccess ||
                                      activeChat.createdBy === currentUser.uid ||
                                      (activeChat.adminUids || []).includes(currentUser.uid)) && (
                                      <button
                                        type="button"
                                        className="kc-msg-tool-btn"
                                        onClick={() => void handlePinChatMessage(activeChat, m.id)}
                                      >
                                        <Pin size={13} /> پین
                                      </button>
                                    )}
                                    {(mine || adminAccess) && (
                                      <button
                                        type="button"
                                        className="kc-msg-tool-btn"
                                        onClick={() => {
                                          setReplyTarget(null);
                                          setEditTarget(m);
                                          setMsgInput(m.text);
                                        }}
                                      >
                                        <Edit3 size={13} /> {t.edit}
                                      </button>
                                    )}
                                    {(mine || adminAccess) && (
                                      <button
                                        type="button"
                                        className="kc-msg-tool-btn"
                                        onClick={() => void handleDeleteMessage(m)}
                                      >
                                        <Trash2 size={13} /> {t.delete}
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      className="kc-msg-tool-btn"
                                      onClick={() =>
                                        setReportDraft({
                                          targetType: 'message',
                                          targetId: m.id,
                                          chatId: activeChat.id,
                                          preview: m.text || `[${m.mediaKind}]`,
                                        })
                                      }
                                    >
                                      <Flag size={13} /> {t.report}
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {activeChat.kind === 'channel' &&
                      !adminAccess &&
                      activeChat.createdBy !== currentUser.uid &&
                      !(activeChat.adminUids || []).includes(currentUser.uid) ? (
                        <div className="kc-chat-composer" style={{ textAlign: 'center' }}>
                          <span className="kc-meta-line">تەنها خاوەن و ئەدمینی کەناڵ دەتوانن پۆست بکەن</span>
                        </div>
                      ) : (
                        <form className="kc-chat-composer" onSubmit={(e) => void handleSendMessage(e)}>
                          {replyTarget && (
                            <div className="kc-reply-quote kc-roster-row">
                              <span>
                                {t.replyingTo} {replyTarget.senderName}: {replyTarget.text.slice(0, 60)}
                              </span>
                              <button type="button" className="kc-msg-tool-btn" onClick={() => setReplyTarget(null)}>
                                <X size={14} />
                              </button>
                            </div>
                          )}
                          {editTarget && (
                            <div className="kc-reply-quote kc-roster-row">
                              <span>{t.edit}: {editTarget.text.slice(0, 60)}</span>
                              <button
                                type="button"
                                className="kc-msg-tool-btn"
                                onClick={() => {
                                  setEditTarget(null);
                                  setMsgInput('');
                                }}
                              >
                                <X size={14} />
                              </button>
                            </div>
                          )}
                          {msgFile && (
                            <div className="kc-roster-row">
                              <span className="kc-meta-line">{msgFile.name} · {formatBytes(msgFile.size)}</span>
                              <button type="button" className="kc-msg-tool-btn" onClick={() => setMsgFile(null)}>
                                <X size={14} />
                              </button>
                            </div>
                          )}

                          <div className="kc-btn-row" style={{ flexWrap: 'nowrap' }}>
                            <label
                              className="kc-icon-btn"
                              title={mediaLocked ? t.quotaLockedMessage : t.addPhotoVideo}
                              style={{ opacity: mediaLocked ? 0.45 : 1 }}
                            >
                              <ImagePlus size={18} />
                              <input
                                type="file"
                                accept="image/*,video/*,audio/*"
                                hidden
                                disabled={mediaLocked}
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f && !systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, f.size)) {
                                    showToast(STORAGE_LOCKED_MESSAGE_KU);
                                    return;
                                  }
                                  setMsgFile(f || null);
                                }}
                              />
                            </label>

                            <button
                              type="button"
                              className={`kc-icon-btn ${recordingVoice ? 'danger' : ''}`}
                              disabled={mediaLocked && !recordingVoice}
                              title={mediaLocked ? t.quotaLockedMessage : t.recordVoice}
                              onClick={() => void handleToggleChatVoiceRecord()}
                            >
                              {recordingVoice ? <Square size={16} /> : <Mic size={18} />}
                            </button>

                            {hasPlusAccess && (
                              <select
                                aria-label="Snap Disappearing Timer"
                                title="نامەی خۆسڕینەوەی سناپچات"
                                className="kc-select"
                                style={{ width: 'auto', minHeight: 44, padding: '4px 8px', fontSize: '0.8rem' }}
                                value={msgExpireSec}
                                onChange={(e) => setMsgExpireSec(Number(e.target.value))}
                              >
                                <option value={0}>⏳</option>
                                <option value={30}>30s</option>
                                <option value={300}>5m</option>
                                <option value={86400}>24h</option>
                              </select>
                            )}

                            <input
                              className="kc-input"
                              placeholder={
                                recordingVoice
                                  ? `${t.recordVoice} (${formatCallDuration(voiceSec)})`
                                  : t.typeMessagePlaceholder
                              }
                              value={msgInput}
                              onChange={(e) => setMsgInput(e.target.value)}
                            />

                            <button type="submit" className="kc-btn primary">
                              <Send size={16} />
                            </button>
                          </div>
                        </form>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* CALLING HUB VIEW */}
          {activeTab === 'calls' && (
            <div className="kc-card">
              <h3 className="kc-card-title">{t.navCalls}</h3>
              <p className="kc-meta-line">
                پەیوەندییەکانی KUCHAT بۆ کارکردن لەسەر ئایفۆن (HTTPS / Safari iOS)، هێڵی ئۆنڵاین، و هەردوو مۆدی ئۆفڵاین (تەلەفۆنی ڕاستەوخۆ و گروپچاتی ئۆفڵاین) ئامادەکراون.
              </p>
              <div className="kc-btn-row">
                <button type="button" className="kc-btn primary" onClick={() => launchCall('online', 'audio')}>
                  <Phone size={17} /> {t.callOnlineAudio}
                </button>
                <button type="button" className="kc-btn primary" onClick={() => launchCall('online', 'video')}>
                  <Video size={17} /> {t.callOnlineVideo}
                </button>
                <button type="button" className="kc-btn" onClick={() => launchCall('offline_direct', 'audio')}>
                  <WifiOff size={17} /> {t.callOfflineDirect}
                </button>
                <button type="button" className="kc-btn" onClick={() => launchCall('offline_group', 'audio')}>
                  <Users size={17} /> {t.callOfflineGroup}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* DESKTOP RIGHT CONTACTS & STORAGE RAIL */}
        <aside className="kc-right-rail">
          <div className="kc-card">
            <div className="kc-card-title">
              <span>
                <HardDrive size={16} style={{ verticalAlign: 'middle' }} /> {t.storageUsageTitle}
              </span>
            </div>
            {systemSettings.inlineDbMediaMode ? (
              <span className="kc-meta-line" style={{ color: '#22c55e', fontWeight: 700 }}>
                کۆدی ناو داتابەیس چالاکە ✓
              </span>
            ) : (
              <>
                <div className="kc-quota-bar-track">
                  <div
                    className={`kc-quota-bar-fill ${r2QuotaLocked ? 'locked' : ''}`}
                    style={{ width: `${quotaPct.toFixed(1)}%` }}
                  />
                </div>
                <span className="kc-meta-line mono">
                  {formatBytes(quota.usedBytes)} / 9.90 GB ({quotaPct.toFixed(1)}%)
                </span>
              </>
            )}
          </div>

          <div className="kc-card">
            <div className="kc-card-title">
              <span>
                <Database size={16} style={{ verticalAlign: 'middle' }} /> {t.sqliteLabel}
              </span>
            </div>
            <span className="kc-meta-line mono">
              {sqliteStore.engineMode} · Posts: {dbStats.posts} · Chats: {dbStats.chats} · Outbox: {dbStats.outboxPending}
            </span>
          </div>

          <div className="kc-card">
            <h3 className="kc-card-title">{t.contactsDirectory}</h3>
            {users.slice(0, 8).map((u) => {
              const following = sqliteStore.isFollowing(currentUser.uid, u.uid);
              return (
                <div key={u.uid} className="kc-roster-row">
                  <div
                    className="kc-author-row"
                    style={{ cursor: 'pointer', flex: 1 }}
                    onClick={() => setSelectedProfileUid(u.uid)}
                  >
                    <AvatarImg user={u} size={34} online={isUserOnline(u)} />
                    <div>
                      <strong style={{ fontSize: '0.86rem' }}>
                        {u.displayName} {renderUserBadge(u)}
                      </strong>
                      <span className="kc-meta-line">@{u.username}</span>
                    </div>
                  </div>
                  {u.uid !== currentUser.uid && (
                    <div className="kc-btn-row">
                      <button
                        type="button"
                        className={`kc-btn ${following ? '' : 'primary'}`}
                        style={{ minHeight: 34, padding: '3px 9px', fontSize: '0.78rem' }}
                        onClick={() => void handleToggleFollow(u)}
                      >
                        {following ? 'فۆڵۆکراو' : 'فۆڵۆ'}
                      </button>
                      <button
                        type="button"
                        className="kc-btn"
                        style={{ minHeight: 34, padding: '3px 9px', fontSize: '0.78rem' }}
                        onClick={() => void handleStartDmByUsername(u.username)}
                      >
                        {t.startDm}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </main>

      {/* MOBILE BOTTOM 5-TAB NAVIGATION BAR (Home | Reels | People | Alerts | Menu) */}
      <nav className="kc-mobile-nav" aria-label="Mobile Navigation">
        <button
          type="button"
          className={`kc-mobile-tab ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={20} />
          <span>{navLabels.home}</span>
        </button>
        <button
          type="button"
          className={`kc-mobile-tab ${activeTab === 'reels' ? 'active' : ''}`}
          onClick={() => setActiveTab('reels')}
        >
          <Film size={20} />
          <span>{navLabels.reels}</span>
        </button>
        <button
          type="button"
          className={`kc-mobile-tab ${activeTab === 'people' ? 'active' : ''}`}
          onClick={() => setActiveTab('people')}
        >
          <Users size={20} />
          {friendRequests.length > 0 && <span className="kc-badge-dot">{friendRequests.length}</span>}
          <span>{navLabels.people}</span>
        </button>
        <button
          type="button"
          className={`kc-mobile-tab ${activeTab === 'alerts' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('alerts');
            sqliteStore.markAllNotificationsRead(currentUser.uid);
          }}
        >
          <Bell size={20} />
          {alertsBadgeCount > 0 && <span className="kc-badge-dot">{alertsBadgeCount}</span>}
          <span>{navLabels.alerts}</span>
        </button>
        <button
          type="button"
          className={`kc-mobile-tab ${activeTab === 'menu' ? 'active' : ''}`}
          onClick={() => setActiveTab('menu')}
        >
          <Menu size={20} />
          <span>{navLabels.menu}</span>
        </button>
      </nav>

      {/* MODALS */}
      <StatusNoteModal
        lang={lang}
        isOpen={statusNoteOpen}
        currentUser={currentUser}
        onClose={() => setStatusNoteOpen(false)}
        onSaveNote={handleSaveStatusNote}
      />

      <CallModal
        t={t}
        isOpen={callOpen}
        mode={callMode}
        mediaType={callMediaType}
        activeChat={activeChat}
        currentUser={currentUser}
        members={activeChatMembers}
        incomingCall={incomingCall}
        quota={quota}
        inlineDbMediaMode={systemSettings.inlineDbMediaMode}
        onClose={() => setCallOpen(false)}
        onSendWalkieBurst={handleSendVoiceBlob}
        onToast={showToast}
      />

      <AccountModal
        t={t}
        lang={lang}
        isOpen={accountOpen}
        currentUser={currentUser}
        isFirebaseAuthed={Boolean(fbUser)}
        firebaseEmail={fbUser?.email}
        onClose={() => setAccountOpen(false)}
        onSaveProfile={handleSaveProfile}
        onUploadAvatar={handleUploadAvatar}
        onRegisteredProfile={(profile) => setCurrentUser(profile)}
        onToast={showToast}
      />

      <PlusHubModal
        lang={lang}
        isOpen={plusHubOpen}
        currentUser={currentUser}
        isAdmin={adminAccess}
        onClose={() => setPlusHubOpen(false)}
        onSavePlusSettings={handleSavePlusSettings}
        onRequestPlus={handleRequestPlus}
      />

      {viewerStoryIdx !== null && (
        <StoryViewerModal
          lang={lang}
          stories={stories}
          activeIndex={viewerStoryIdx}
          currentUid={currentUser.uid}
          onClose={() => setViewerStoryIdx(null)}
          onSelectIndex={(idx) => void handleOpenStory(idx)}
          onReplyToStory={handleReplyToStory}
        />
      )}

      {reportDraft && (
        <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={t.report}>
          <form className="kc-modal-card" onSubmit={(e) => void handleSubmitReport(e)}>
            <div className="kc-modal-header">
              <strong>{t.report}</strong>
              <button type="button" className="kc-icon-btn" onClick={() => setReportDraft(null)}>
                <X size={18} />
              </button>
            </div>
            <span className="kc-meta-line">{reportDraft.preview}</span>
            <input
              className="kc-input"
              placeholder={t.reportReasonPrompt}
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              autoFocus
            />
            <div className="kc-btn-row">
              <button type="submit" className="kc-btn primary">
                {t.report}
              </button>
              <button type="button" className="kc-btn" onClick={() => setReportDraft(null)}>
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      )}

      {chatInfoOpen && activeChat && (
        <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={activeChat.title}>
          <div className="kc-modal-card">
            <div className="kc-modal-header">
              <div>
                <strong>{activeChat.title}</strong>
                <span className="kc-meta-line">
                  @{activeChat.handle} · {activeChat.kind}
                </span>
              </div>
              <button type="button" className="kc-icon-btn" onClick={() => setChatInfoOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {activeChat.inviteCode && (
              <div className="kc-comment-item kc-roster-row">
                <div>
                  <span className="kc-meta-line">کۆدی ئینڤایت (Invite Code)</span>
                  <strong className="mono">
                    <KeyRound size={14} style={{ verticalAlign: 'middle' }} /> {activeChat.inviteCode}
                  </strong>
                </div>
                <button
                  type="button"
                  className="kc-btn"
                  onClick={() => {
                    void navigator.clipboard?.writeText(activeChat.inviteCode || '');
                    showToast(t.copiedToast);
                  }}
                >
                  کۆپی کۆد
                </button>
              </div>
            )}

            <div className="kc-subsection">
              <strong>ئەندامەکان ({activeChat.memberUids.length})</strong>
              {activeChat.memberUids.map((uid) => {
                const mem = users.find((u) => u.uid === uid);
                const isOwner = activeChat.createdBy === uid;
                const isChatAdm = (activeChat.adminUids || []).includes(uid);
                const canManage =
                  (adminAccess ||
                    activeChat.createdBy === currentUser.uid ||
                    (activeChat.adminUids || []).includes(currentUser.uid)) &&
                  !isOwner;

                return (
                  <div key={uid} className="kc-comment-item kc-roster-row">
                    <div>
                      <strong>{mem?.displayName || uid}</strong>
                      <span className="kc-meta-line">
                        @{mem?.username || uid.slice(0, 8)} · {isOwner ? 'خاوەن' : isChatAdm ? 'ئەدمین' : 'ئەندام'}
                      </span>
                    </div>
                    {canManage && (
                      <div className="kc-btn-row">
                        <button
                          type="button"
                          className="kc-btn"
                          style={{ minHeight: 34, padding: '3px 9px', fontSize: '0.78rem' }}
                          onClick={() =>
                            void handleChatMemberAction(activeChat, uid, isChatAdm ? 'remove_admin' : 'make_admin')
                          }
                        >
                          {isChatAdm ? 'لابردنی ئەدمین' : 'بیکە ئەدمین'}
                        </button>
                        <button
                          type="button"
                          className="kc-btn danger"
                          style={{ minHeight: 34, padding: '3px 9px', fontSize: '0.78rem' }}
                          onClick={() => void handleChatMemberAction(activeChat, uid, 'ban')}
                        >
                          باند
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {(adminAccess ||
              activeChat.createdBy === currentUser.uid ||
              (activeChat.adminUids || []).includes(currentUser.uid)) && (
              <div className="kc-subsection">
                <strong>زیادکردنی ئەندام</strong>
                {users
                  .filter((u) => !activeChat.memberUids.includes(u.uid))
                  .slice(0, 8)
                  .map((u) => (
                    <div key={u.uid} className="kc-roster-row">
                      <span>
                        {u.displayName} (@{u.username})
                      </span>
                      <button
                        type="button"
                        className="kc-btn primary"
                        style={{ minHeight: 34, padding: '3px 9px', fontSize: '0.78rem' }}
                        onClick={() => void handleChatMemberAction(activeChat, u.uid, 'add')}
                      >
                        <UserPlus size={14} /> زیادکردن
                      </button>
                    </div>
                  ))}
              </div>
            )}

            <button
              type="button"
              className="kc-btn danger"
              onClick={() => {
                setChatInfoOpen(false);
                setReportDraft({
                  targetType: 'chat',
                  targetId: activeChat.id,
                  preview: `${activeChat.title} (@${activeChat.handle})`,
                });
              }}
            >
              <Flag size={16} /> {t.report}
            </button>
          </div>
        </div>
      )}

      {editingPost && (
        <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={t.edit}>
          <form className="kc-modal-card" onSubmit={(e) => void handleSaveEditedPost(e)}>
            <div className="kc-modal-header">
              <strong>دەستکاریکردنی پۆست</strong>
              <button type="button" className="kc-icon-btn" onClick={() => setEditingPost(null)}>
                <X size={18} />
              </button>
            </div>
            <textarea
              className="kc-textarea"
              value={editPostText}
              onChange={(e) => setEditPostText(e.target.value)}
              autoFocus
            />
            <div className="kc-btn-row">
              <button type="submit" className="kc-btn primary">
                {t.save}
              </button>
              <button type="button" className="kc-btn" onClick={() => setEditingPost(null)}>
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      )}

      {forwardTarget && (
        <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label="Forward Message">
          <div className="kc-modal-card">
            <div className="kc-modal-header">
              <strong>فۆروەردکردنی پەیام بۆ چات یان گروپ</strong>
              <button type="button" className="kc-icon-btn" onClick={() => setForwardTarget(null)}>
                <X size={18} />
              </button>
            </div>
            <span className="kc-meta-line">{forwardTarget.text || `[${forwardTarget.mediaKind}]`}</span>
            <div className="kc-subsection">
              {chats.length === 0 ? (
                <span className="kc-meta-line">{t.noResults}</span>
              ) : (
                chats.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    className="kc-chat-item"
                    style={{ border: '1px solid var(--kc-border)' }}
                    onClick={() => void handleForwardMessage(forwardTarget, ch)}
                  >
                    <strong>{ch.title}</strong>
                    <span className="kc-meta-line">@{ch.handle}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {selectedProfileUid &&
        (() => {
          const prof = userMap.get(selectedProfileUid);
          if (!prof) return null;
          const isMe = prof.uid === currentUser.uid;
          const following = sqliteStore.isFollowing(currentUser.uid, prof.uid);
          return (
            <div className="kc-modal-backdrop" role="dialog" aria-modal="true" aria-label={prof.displayName}>
              <div className="kc-modal-card">
                <div className="kc-modal-header">
                  <div className="kc-author-row">
                    <AvatarImg user={prof} size={50} online={isUserOnline(prof)} />
                    <div>
                      <strong>
                        {prof.displayName} {renderUserBadge(prof)}
                      </strong>
                      <span className="kc-meta-line">
                        @{prof.username} {prof.statusNote || prof.moodStatus ? `· ${prof.statusNote || prof.moodStatus}` : ''}
                      </span>
                    </div>
                  </div>
                  <button type="button" className="kc-icon-btn" onClick={() => setSelectedProfileUid(null)}>
                    <X size={18} />
                  </button>
                </div>

                {prof.bio && <div className="kc-comment-item">{prof.bio}</div>}

                <div className="kc-btn-row">
                  <span className="kc-count-mark">{prof.followersCount || 0} فۆڵۆوەر</span>
                  <span className="kc-count-mark">{prof.followingCount || 0} فۆڵۆکراو</span>
                </div>

                {!isMe && (
                  <div className="kc-btn-row">
                    <button
                      type="button"
                      className={`kc-btn ${following ? '' : 'primary'}`}
                      onClick={() => void handleToggleFollow(prof)}
                    >
                      <UserPlus size={16} /> {following ? 'لابردنی فۆڵۆ' : 'فۆڵۆکردن'}
                    </button>
                    <button
                      type="button"
                      className="kc-btn"
                      onClick={() => void handleSendFriendRequest(prof)}
                    >
                      <UserPlus size={16} /> هاوڕێ زیادبکە
                    </button>
                    <button
                      type="button"
                      className="kc-btn primary"
                      onClick={() => {
                        setSelectedProfileUid(null);
                        void handleStartDmByUsername(prof.username);
                      }}
                    >
                      <MessageCircle size={16} /> نامە ناردن
                    </button>
                    <button
                      type="button"
                      className="kc-btn"
                      onClick={async () => {
                        setSelectedProfileUid(null);
                        await handleStartDmByUsername(prof.username);
                        launchCall('online', 'audio');
                      }}
                    >
                      <Phone size={16} /> پەیوەندی
                    </button>
                    <button
                      type="button"
                      className="kc-btn"
                      onClick={async () => {
                        setSelectedProfileUid(null);
                        await handleStartDmByUsername(prof.username);
                        launchCall('online', 'video');
                      }}
                    >
                      <Video size={16} /> ڤیدیۆ
                    </button>
                  </div>
                )}

                {adminAccess && (
                  <div className="kc-subsection">
                    <strong>دەسەڵاتی ئەدمین (tafteshok@gmail.com)</strong>
                    <div className="kc-btn-row">
                      <button
                        type="button"
                        className="kc-btn"
                        onClick={() => void handleAdminUserPatch(prof, { verified: !prof.verified })}
                      >
                        {prof.verified ? 'لابردنی سەح ✓' : 'پێدانی سەحی شین ✓'}
                      </button>
                      <button
                        type="button"
                        className="kc-btn"
                        onClick={() =>
                          void handleAdminUserPatch(prof, { isPlus: !prof.isPlus, verified: !prof.isPlus || prof.verified })
                        }
                      >
                        {prof.isPlus ? 'لابردنی Plus ⭐' : 'پێدانی Plus ⭐'}
                      </button>
                      {!isMe && (
                        <button
                          type="button"
                          className={`kc-btn ${prof.blocked ? '' : 'danger'}`}
                          onClick={() => void handleAdminUserPatch(prof, { blocked: !prof.blocked })}
                        >
                          {prof.blocked ? 'لابردنی بلۆک' : 'بلۆککردن'}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

      {toastMsg && (
        <div className="kc-toast" role="status">
          {toastMsg}
        </div>
      )}
    </div>
  );
};
