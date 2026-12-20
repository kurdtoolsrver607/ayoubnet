import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  BadgeCheck,
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Crown,
  Database,
  Film,
  Flag,
  Gem,
  HardDrive,
  Home,
  ImagePlus,
  KeyRound,
  ListChecks,
  Lock,
  LogOut,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  MessageSquare,
  Palette,
  Phone,
  PhoneCall,
  Plus,
  RefreshCw,
  Repeat2,
  Search,
  Send,
  Settings,
  ShieldAlert,
  ShieldBan,
  Smile,
  SquarePen,
  Star,
  ThumbsUp,
  Trash2,
  UserCheck,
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
  type FirebaseDbUsageStats,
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
  FIREBASE_AUTO_CLEAN_THRESHOLD,
  FIREBASE_RTDB_LIMIT_BYTES,
  QUOTA_LOCK_BYTES,
  STORAGE_LOCKED_MESSAGE_KU,
  WEEK_MS,
  buildShareLink,
  canAccessChat,
  detectMediaKind,
  formatBanRemaining,
  formatBytes,
  formatCallDuration,
  formatRelativeTime,
  generateClientId,
  isChatMember,
  isMediaUploadLocked,
  isPhantomDmChat,
  isPhantomGuestUser,
  isUserBanned,
  isValidRealUid,
  makeDeterministicDmId,
  normalizeUsername,
  parseMentions,
} from './core/socialCore';
import { getSocialStrings } from './i18n';
import { sqliteStore } from './db/sqliteStore';
import { outboxSync } from './sync/outboxSync';
import {
  broadcastGlobalNotificationRemote,
  checkUsersAreFriendsRemote,
  cleanupOldChatMessagesRemote,
  cleanupPhantomRemoteRecordsRemote,
  deleteChatRemote,
  deleteUserAccountRemote,
  enforceFirebaseCapAutoCleanRemote,
  fetchRemoteUserByUid,
  findRemoteChatByHandle,
  findRemoteChatByInviteCode,
  findRemoteUserByUsername,
  getCachedSystemSettings,
  incrementPostViewRemote,
  isSocialAdmin,
  measureFirebaseDatabaseUsage,
  pushNotificationRemote,
  pushSystemSettingsRemote,
  requestJoinPrivateChatRemote,
  respondFriendRequestRemote,
  sendFriendRequestRemote,
  signOutFirebaseUser,
  subscribeChatMessagesRealtime,
  subscribeFirebaseAuth,
  subscribeFriendRequests,
  subscribeFriends,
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
import { CreateGroupModal } from './components/CreateGroupModal';
import { FeedPostCard } from './components/FeedPostCard';
import { MenuAndSettingsView } from './components/MenuAndSettingsView';
import { MessengerChatThread } from './components/MessengerChatThread';
import { PeopleDirectoryView } from './components/PeopleDirectoryView';
import { PlusHubModal } from './components/PlusHubModal';
import { PWAInstallButton } from './components/PWAInstallButton';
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

function buildTransientBootUser(fbUser?: User | null): SocialUser {
  if (fbUser) {
    const cleanDisplay = (fbUser.displayName || '').trim();
    const fallbackHandle =
      normalizeUsername(cleanDisplay) || `u_${fbUser.uid.slice(0, 6).toLowerCase()}`;
    return {
      uid: fbUser.uid,
      username: fallbackHandle,
      displayName: cleanDisplay || fallbackHandle,
      email: fbUser.email || undefined,
      isAdmin: isSocialAdmin(null, fbUser),
      createdAt: Date.now(),
      lastSeenAt: Date.now(),
      updatedAt: 0,
      version: 0,
    };
  }
  return {
    uid: 'boot_user',
    username: 'kuchat',
    displayName: 'KUCHAT',
    lastSeenAt: Date.now(),
    updatedAt: 0,
    version: 0,
  };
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
  const [currentUser, setCurrentUser] = useState<SocialUser>(() => buildTransientBootUser(null));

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
    inlineDbMediaMode: true,
    updatedAt: 0,
  }));
  const [dismissedPostIds, setDismissedPostIds] = useState<string[]>([]);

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

  // Friend Requests, Friends & Status Notes + Admin DB Usage
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  const [friendUids, setFriendUids] = useState<string[]>([]);
  const [dbUsage, setDbUsage] = useState<FirebaseDbUsageStats | null>(null);
  const [dbUsageLoading, setDbUsageLoading] = useState(false);
  const [statusNoteOpen, setStatusNoteOpen] = useState(false);

  // Chats & Groups state
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [pendingDmChat, setPendingDmChat] = useState<SocialChat | null>(null);
  const [joinHandleInput, setJoinHandleInput] = useState('');
  const [showCreateChat, setShowCreateChat] = useState(false);
  const prevAuthUidRef = useRef<string | null>(null);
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

  // Account, Plus Hub, Profile Viewer & Report modal states
  const [accountOpen, setAccountOpen] = useState(false);
  const [plusHubOpen, setPlusHubOpen] = useState(false);
  const [selectedProfileUid, setSelectedProfileUid] = useState<string | null>(null);
  const [confirmDeleteProfileUid, setConfirmDeleteProfileUid] = useState<string | null>(null);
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

      try {
        localStorage.removeItem('kuchat_guest_uid');
      } catch {}
      sqliteStore.purgePhantomAndDuplicateData();

      setQuota(sqliteStore.getCachedQuota());
      setSystemSettings(getCachedSystemSettings());
      unsubDb = sqliteStore.subscribeChange(() => {
        setDbTick((v) => v + 1);
      });
      unsubSync = outboxSync.subscribeSyncing((val) => setSyncing(val));
      unsubLife = outboxSync.startLifecycleListeners();

      unsubAuth = subscribeFirebaseAuth((user) => {
        const nextUid = user?.uid || null;
        const prevUid = prevAuthUidRef.current;

        // Isolate local cache completely when signing out or switching accounts on the same device
        if (!user || (prevUid && prevUid !== nextUid)) {
          sqliteStore.clearSessionDataOnLogout();
          setActiveChatId(null);
          setPendingDmChat(null);
          setReplyTarget(null);
          setEditTarget(null);
          setForwardTarget(null);
          setMsgInput('');
          setMsgFile(null);
          setChatSearchQuery('');
          setShowChatSearch(false);
          setJoinHandleInput('');
          setFriendRequests([]);
          setFriendUids([]);
          setIncomingCall(null);
          setSelectedProfileUid(null);
        }
        prevAuthUidRef.current = nextUid;

        setFbUser(user);
        setAuthChecked(true);
        if (!user) {
          setCurrentUser(buildTransientBootUser(null));
          return;
        }

        const prevMetaUid = sqliteStore.getMeta('active_uid');
        if (prevMetaUid && prevMetaUid !== user.uid) {
          sqliteStore.clearSessionDataOnLogout();
        }
        sqliteStore.setMeta('active_uid', user.uid);
        sqliteStore.purgePhantomAndDuplicateData(user.uid);
        const cached = sqliteStore.getUserByUid(user.uid);
        const initialProfile = cached && !isPhantomGuestUser(cached) ? cached : buildTransientBootUser(user);
        setCurrentUser(initialProfile);

        if (navigator.onLine) {
          void fetchRemoteUserByUid(user.uid).then((remoteProfile) => {
            if (!mounted) return;
            if (remoteProfile) {
              setCurrentUser(remoteProfile);
            } else if (!cached) {
              const createdFallback: SocialUser = {
                ...initialProfile,
                updatedAt: Date.now(),
                version: 1,
              };
              sqliteStore.upsertUser(createdFallback);
              setCurrentUser(createdFallback);
            }
            void cleanupPhantomRemoteRecordsRemote(user.uid, isSocialAdmin(remoteProfile || initialProfile, user));
          });
          void outboxSync.flushQueue(false);
        }
      });

      setCurrentUser(buildTransientBootUser(null));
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
    const unsubFriends = fbUser
      ? subscribeFriends(currentUser.uid, (fids) => setFriendUids(fids))
      : () => {};

    return () => {
      unsub();
      unsubSys();
      unsubReq();
      unsubFriends();
    };
  }, [ready, currentUser.uid, fbUser]);

  // Ringtone when incoming call exists
  useEffect(() => {
    if (!incomingCall) return;
    const stopRing = playSoftRingTone();
    return () => stopRing();
  }, [incomingCall?.id]);

  // Active chat messages listener (strictly verified against current user membership)
  useEffect(() => {
    if (!ready || !activeChatId || !isValidRealUid(currentUser.uid)) return;
    if (pendingDmChat && pendingDmChat.id === activeChatId) return;
    return subscribeChatMessagesRealtime(activeChatId, currentUser.uid);
  }, [ready, activeChatId, currentUser.uid, pendingDmChat]);

  // Open post comments listener
  useEffect(() => {
    if (!ready || !openCommentsPostId) return;
    return subscribePostCommentsRealtime(openCommentsPostId);
  }, [ready, openCommentsPostId]);

  const handleRefreshDbUsage = async () => {
    if (!isOnline) return;
    setDbUsageLoading(true);
    try {
      const usage = await measureFirebaseDatabaseUsage();
      setDbUsage(usage);
      const limit = usage.limitBytes || FIREBASE_RTDB_LIMIT_BYTES;
      if (
        isSocialAdmin(currentUser, fbUser) &&
        systemSettings.autoCleanChatsEnabled !== false &&
        usage.totalBytes >= limit * FIREBASE_AUTO_CLEAN_THRESHOLD
      ) {
        const days = Math.max(1, systemSettings.autoCleanDays || 7);
        const capRes = await enforceFirebaseCapAutoCleanRemote(days);
        setDbUsage(capRes.usage);
        if (capRes.triggeredByCap && capRes.deletedCount > 0) {
          const now = Date.now();
          const nextSettings: SystemSettings = {
            ...systemSettings,
            lastChatCleanupAt: now,
            updatedAt: now,
            updatedBy: currentUser.email || fbUser?.email || 'tafteshok@gmail.com',
          };
          setSystemSettings(nextSettings);
          void pushSystemSettingsRemote(nextSettings);
          showToast(`پێش پڕبوونی داتابەیس ${capRes.deletedCount} نامە و ڤیدیۆی کۆن سڕانەوە ✓`);
        }
      }
    } finally {
      setDbUsageLoading(false);
    }
  };

  // Weekly 7-Day Auto-Cleanup Timer + Pre-85% Firebase DB Cap Protection for Chat & Group Messages/Videos
  const autoCleanRunningRef = useRef(false);
  useEffect(() => {
    if (!ready || !isOnline || !isSocialAdmin(currentUser, fbUser)) return;
    if (systemSettings.autoCleanChatsEnabled === false) return;
    const lastRun = systemSettings.lastChatCleanupAt || 0;
    const days = Math.max(1, systemSettings.autoCleanDays || 7);
    const intervalMs = days * 24 * 60 * 60 * 1000;
    const isDueByTimer = Date.now() - lastRun >= intervalMs;
    if (autoCleanRunningRef.current) return;

    autoCleanRunningRef.current = true;
    void (async () => {
      try {
        let didClean = false;
        if (isDueByTimer) {
          await cleanupOldChatMessagesRemote(days);
          didClean = true;
        }
        const capRes = await enforceFirebaseCapAutoCleanRemote(days);
        setDbUsage(capRes.usage);
        if (capRes.triggeredByCap) didClean = true;

        if (didClean) {
          const now = Date.now();
          const nextSettings: SystemSettings = {
            ...systemSettings,
            autoCleanChatsEnabled: true,
            autoCleanDays: days,
            lastChatCleanupAt: now,
            updatedAt: now,
            updatedBy: currentUser.email || fbUser?.email || 'tafteshok@gmail.com',
          };
          setSystemSettings(nextSettings);
          await pushSystemSettingsRemote(nextSettings);
        }
      } finally {
        autoCleanRunningRef.current = false;
      }
    })();
  }, [
    ready,
    isOnline,
    currentUser,
    fbUser,
    systemSettings.autoCleanChatsEnabled,
    systemSettings.autoCleanDays,
    systemSettings.lastChatCleanupAt,
  ]);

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
  const users = useMemo<SocialUser[]>(() => {
    if (!ready) return [];
    const seenUids = new Set<string>();
    return sqliteStore.listUsers().filter((u) => {
      if (isPhantomGuestUser(u) || seenUids.has(u.uid)) return false;
      seenUids.add(u.uid);
      return true;
    });
  }, [ready, dbTick]);

  const chats = useMemo<SocialChat[]>(() => {
    if (!ready || !isValidRealUid(currentUser.uid)) return [];
    const raw = sqliteStore.listChats();
    const nonDmChats: SocialChat[] = [];
    const dmByPeer = new Map<string, SocialChat>();

    raw.forEach((c) => {
      if (isPhantomDmChat(c)) return;
      if (c.kind !== 'dm') {
        // Only show groups/channels that the current user actually joined or created/admins
        if (!isChatMember(c, currentUser.uid)) return;
        nonDmChats.push(c);
        return;
      }

      // Strictly private 1-on-1 DM: must contain current user + exactly 1 other valid real UID + at least 1 message sent
      if (!canAccessChat(c, currentUser.uid)) return;
      if (!c.lastMessagePreview || !c.lastMessagePreview.trim()) return;
      const peerUid = c.memberUids.find((id) => id !== currentUser.uid);
      if (!isValidRealUid(peerUid)) return;

      const existing = dmByPeer.get(peerUid!);
      if (!existing) {
        dmByPeer.set(peerUid!, c);
        return;
      }
      const curScore = c.lastMessageAt || c.updatedAt || 0;
      const exScore = existing.lastMessageAt || existing.updatedAt || 0;
      if (curScore > exScore) {
        dmByPeer.set(peerUid!, c);
      }
    });

    return [...nonDmChats, ...dmByPeer.values()].sort(
      (a, b) => (b.lastMessageAt || b.updatedAt || 0) - (a.lastMessageAt || a.updatedAt || 0)
    );
  }, [ready, dbTick, currentUser.uid]);

  const reports = useMemo<SocialReport[]>(() => (ready ? sqliteStore.listReports() : []), [ready, dbTick]);
  const notifications = useMemo<SocialNotification[]>(
    () => (ready && isValidRealUid(currentUser.uid) ? sqliteStore.listNotifications(currentUser.uid) : []),
    [ready, dbTick, currentUser.uid]
  );
  const outboxItems = useMemo<OutboxItem[]>(() => (ready ? sqliteStore.listOutbox() : []), [ready, dbTick]);
  const dbStats = useMemo(
    () => (ready ? sqliteStore.getStats() : { posts: 0, chats: 0, messages: 0, outboxPending: 0 }),
    [ready, dbTick]
  );

  const activeChat = useMemo(() => {
    if (!activeChatId) return null;
    const found = chats.find((c) => c.id === activeChatId);
    if (found) return found;
    if (pendingDmChat && pendingDmChat.id === activeChatId && canAccessChat(pendingDmChat, currentUser.uid)) {
      return pendingDmChat;
    }
    return null;
  }, [chats, activeChatId, pendingDmChat, currentUser.uid]);

  // Guard: never keep an inaccessible or foreign chat selected
  useEffect(() => {
    if (!activeChatId) return;
    if (!isValidRealUid(currentUser.uid)) {
      setActiveChatId(null);
      return;
    }
    const found = chats.find((c) => c.id === activeChatId);
    if (found && canAccessChat(found, currentUser.uid) && isChatMember(found, currentUser.uid)) return;
    if (pendingDmChat && pendingDmChat.id === activeChatId && canAccessChat(pendingDmChat, currentUser.uid)) return;
    setActiveChatId(null);
  }, [activeChatId, chats, pendingDmChat, currentUser.uid]);

  const activeMessages = useMemo<SocialMessage[]>(() => {
    if (!ready || !activeChatId || !activeChat) return [];
    if (!canAccessChat(activeChat, currentUser.uid) || !isChatMember(activeChat, currentUser.uid)) return [];
    return sqliteStore.listMessages(activeChatId, 200);
  }, [ready, activeChatId, activeChat, currentUser.uid, dbTick]);
  const openComments = useMemo<SocialComment[]>(
    () => (ready && openCommentsPostId ? sqliteStore.listComments(openCommentsPostId) : []),
    [ready, openCommentsPostId, dbTick]
  );

  const activeChatMembers = useMemo<SocialUser[]>(() => {
    if (!activeChat) return [];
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
      if (dismissedPostIds.includes(p.id)) return false;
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
  }, [posts, feedFilter, feedSearch, savedPostIds, dismissedPostIds, currentUser.uid, dbTick]);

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

  const followedUsersList = useMemo(
    () => users.filter((u) => u.uid !== currentUser.uid && sqliteStore.isFollowing(currentUser.uid, u.uid)),
    [users, currentUser.uid, dbTick]
  );

  // In Chats & Groups strip, only show people the current user has already chatted with via DM
  const activeStripUsers = useMemo(() => {
    const dmPeerUids = new Set<string>();
    chats.forEach((ch) => {
      if (ch.kind !== 'dm') return;
      const other = ch.memberUids.find((id) => id !== currentUser.uid);
      if (other) dmPeerUids.add(other);
    });
    return users
      .filter((u) => u.uid !== currentUser.uid && !u.ghostMode && dmPeerUids.has(u.uid))
      .sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0))
      .slice(0, 16);
  }, [users, chats, currentUser.uid]);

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

  const handleSaveProfile = async (patch: {
    username: string;
    displayName: string;
    phone: string;
    bio: string;
    friendsOnlyMessages?: boolean;
  }) => {
    const updated: SocialUser = {
      ...currentUser,
      username: patch.username,
      displayName: patch.displayName,
      phone: patch.phone || undefined,
      bio: patch.bio || undefined,
      friendsOnlyMessages:
        typeof patch.friendsOnlyMessages === 'boolean'
          ? patch.friendsOnlyMessages
          : Boolean(currentUser.friendsOnlyMessages),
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

  const handleToggleFriendsOnlyMessages = async (enabled: boolean) => {
    const updated: SocialUser = {
      ...currentUser,
      friendsOnlyMessages: enabled,
      lastSeenAt: Date.now(),
      updatedAt: Date.now(),
      version: (currentUser.version || 1) + 1,
    };
    sqliteStore.upsertUser(updated);
    setCurrentUser(updated);
    showToast(
      enabled
        ? 'تایبەتمەندیی چات تەنها بۆ هاوڕێیان چالاککرا 🔒'
        : 'نامەگۆڕینەوە بۆ هەمووان کرایەوە ✓'
    );
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPSERT_USER',
      entityId: updated.uid,
      clientId: generateClientId('fopriv'),
      payload: updated,
    });
  };

  const isPeerBlockedByDmPrivacy = (peer?: SocialUser | null): boolean => {
    if (!peer || peer.uid === currentUser.uid || adminAccess) return false;
    if (!peer.friendsOnlyMessages) return false;
    return !friendUids.includes(peer.uid);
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

  const handleRemoveAvatar = async () => {
    const updated: SocialUser = {
      ...currentUser,
      avatarUrl: undefined,
      lastSeenAt: Date.now(),
      updatedAt: Date.now(),
      version: (currentUser.version || 1) + 1,
    };
    sqliteStore.upsertUser(updated);
    setCurrentUser(updated);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPSERT_USER',
      entityId: updated.uid,
      clientId: generateClientId('rmava'),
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
      await respondFriendRequestRemote(currentUser.uid, req.fromUid, action, currentUser);
      setFriendRequests((prev) => prev.filter((r) => r.fromUid !== req.fromUid));
      if (action === 'accepted') {
        setFriendUids((prev) => (prev.includes(req.fromUid) ? prev : [...prev, req.fromUid]));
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
      ...systemSettings,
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

  const handleToggleAutoClean = async (enabled: boolean) => {
    if (!adminAccess) return;
    const nextSettings: SystemSettings = {
      ...systemSettings,
      autoCleanChatsEnabled: enabled,
      autoCleanDays: systemSettings.autoCleanDays || 7,
      updatedAt: Date.now(),
      updatedBy: currentUser.email || fbUser?.email || 'tafteshok@gmail.com',
    };
    setSystemSettings(nextSettings);
    try {
      await pushSystemSettingsRemote(nextSettings);
      showToast(
        enabled
          ? 'پاککردنەوەی خۆکاری هەفتانەی نامە و میدیای چات چالاککرا ✓'
          : 'پاککردنەوەی خۆکاری چاتەکان وەستێنرا'
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : String(err));
    }
  };

  const handleRunChatCleanupNow = async () => {
    if (!adminAccess) return;
    const days = Math.max(1, systemSettings.autoCleanDays || 7);
    const res = await cleanupOldChatMessagesRemote(days);
    const now = Date.now();
    const nextSettings: SystemSettings = {
      ...systemSettings,
      lastChatCleanupAt: now,
      updatedAt: now,
      updatedBy: currentUser.email || fbUser?.email || 'tafteshok@gmail.com',
    };
    setSystemSettings(nextSettings);
    try {
      await pushSystemSettingsRemote(nextSettings);
      const usage = await measureFirebaseDatabaseUsage();
      setDbUsage(usage);
    } catch {
      // keep local cleanup result
    }
    showToast(
      res.deletedCount > 0
        ? `${res.deletedCount} نامە و میدیای کۆن (${formatBytes(res.deletedBytes)}) سڕانەوە ✓`
        : 'هیچ نامەیەکی کۆنتر لە هەفتەیەک لە چاتەکان نەدۆزرایەوە ✓'
    );
  };

  const handleAdminDeleteUser = async (targetUser: SocialUser) => {
    if (!adminAccess || targetUser.uid === currentUser.uid) return;
    await deleteUserAccountRemote(targetUser);
    if (selectedProfileUid === targetUser.uid) {
      setSelectedProfileUid(null);
    }
    setConfirmDeleteProfileUid(null);
    showToast(`ئەکاونتی @${targetUser.username} بە تەواوی سڕایەوە ✓`);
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

      if (isOnline && newPost.mentions.length > 0) {
        newPost.mentions.forEach((mHandle) => {
          const targetU = sqliteStore.getUserByUsername(mHandle);
          if (targetU && targetU.uid !== currentUser.uid) {
            void pushNotificationRemote({
              id: `mnt_${now}_${currentUser.uid.slice(0, 6)}_${targetU.uid.slice(0, 4)}`,
              recipientUid: targetU.uid,
              kind: 'mention',
              title: `${currentUser.displayName} ئاماژەی پێکردیت لە پۆستێکدا`,
              body: cleanText.slice(0, 85),
              actorUid: currentUser.uid,
              actorName: currentUser.displayName,
              actorAvatar: currentUser.avatarUrl || '',
              refPostId: newPost.id,
              read: false,
              createdAt: now,
            });
          }
        });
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
    if (!alreadySelected && post.authorUid && post.authorUid !== currentUser.uid && isOnline) {
      const now = Date.now();
      void pushNotificationRemote({
        id: `rct_${post.id.slice(-8)}_${currentUser.uid.slice(0, 6)}`,
        recipientUid: post.authorUid,
        kind: 'like',
        title: `${currentUser.displayName} ${emoji} کاردانەوەی بۆ پۆستەکەت دانا`,
        body: (post.text || 'پۆست / ڕیلز').slice(0, 80),
        actorUid: currentUser.uid,
        actorName: currentUser.displayName,
        actorAvatar: currentUser.avatarUrl || '',
        refPostId: post.id,
        read: false,
        createdAt: now,
      });
    }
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
    if (nextLiked && post.authorUid && post.authorUid !== currentUser.uid && isOnline) {
      void pushNotificationRemote({
        id: `lik_${post.id.slice(-8)}_${currentUser.uid.slice(0, 6)}`,
        recipientUid: post.authorUid,
        kind: 'like',
        title: `${currentUser.displayName} ڵایکی پۆستەکەتی کرد 👍`,
        body: (post.text || 'پۆست / ڕیلز').slice(0, 80),
        actorUid: currentUser.uid,
        actorName: currentUser.displayName,
        actorAvatar: currentUser.avatarUrl || '',
        refPostId: post.id,
        read: false,
        createdAt: Date.now(),
      });
    }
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
      mediaUrl: undefined,
      mediaMime: undefined,
      mediaSizeBytes: 0,
      updatedAt: Date.now(),
      version: post.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.deletePostLocal(post.id);
    showToast('پۆستەکە سڕایەوە ✓');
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
    if (post.authorUid && post.authorUid !== currentUser.uid && isOnline) {
      void pushNotificationRemote({
        id: `cmt_${now}_${currentUser.uid.slice(0, 6)}`,
        recipientUid: post.authorUid,
        kind: 'comment',
        title: `${currentUser.displayName} کۆمێنتی بۆ پۆستەکەت نووسی`,
        body: clean.slice(0, 85),
        actorUid: currentUser.uid,
        actorName: currentUser.displayName,
        actorAvatar: currentUser.avatarUrl || '',
        refPostId: post.id,
        read: false,
        createdAt: now,
      });
    }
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

  const handleDeleteStory = async (story: SocialStory) => {
    const remainingCount = stories.filter((s) => s.id !== story.id).length;
    const deletedStory: SocialStory = {
      ...story,
      deleted: true,
      mediaUrl: undefined,
      mediaSizeBytes: 0,
      updatedAt: Date.now(),
      version: story.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.deleteStoryLocal(story.id);
    if (remainingCount === 0) {
      setViewerStoryIdx(null);
    } else if (viewerStoryIdx !== null && viewerStoryIdx >= remainingCount) {
      setViewerStoryIdx(remainingCount - 1);
    }
    showToast('ستۆرییەکە سڕایەوە ✓');
    await outboxSync.enqueueAndMaybeSync({
      op: 'DELETE_STORY',
      entityId: story.id,
      clientId: generateClientId('dels'),
      payload: deletedStory,
    });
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

  const handleCreateGroupFromModal = async (params: {
    kind: 'group' | 'channel';
    title: string;
    handle: string;
    isPrivate: boolean;
    memberUids: string[];
    avatarFile: File | null;
  }) => {
    const handle = normalizeUsername(params.handle || params.title);
    const existing = sqliteStore.findChatByHandle(handle);
    if (existing && existing.kind !== 'dm' && isChatMember(existing, currentUser.uid)) {
      setActiveChatId(existing.id);
      setActiveTab('chats');
      return;
    }

    let avatarUrl = '';
    if (params.avatarFile) {
      try {
        const up = await uploadMediaSmart(
          params.avatarFile,
          params.avatarFile.name || 'group.jpg',
          'image',
          currentUser.uid,
          quota,
          systemSettings.inlineDbMediaMode
        );
        avatarUrl = up.publicUrl;
      } catch {}
    }

    const clientId = generateClientId('cht');
    const now = Date.now();
    const inviteCode = Math.random().toString(36).slice(2, 10).toUpperCase();
    const memberSet = Array.from(new Set([currentUser.uid, ...params.memberUids]));
    const chat: SocialChat = {
      id: clientId,
      clientId,
      kind: params.kind,
      title: params.title,
      handle,
      avatarUrl: avatarUrl || undefined,
      createdBy: currentUser.uid,
      memberUids: memberSet,
      adminUids: [currentUser.uid],
      bannedUids: [],
      pendingJoinUids: [],
      isPrivate: Boolean(params.isPrivate),
      inviteCode,
      lastMessagePreview: '',
      lastMessageAt: now,
      updatedAt: now,
      version: 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertChat(chat);
    setPendingDmChat(null);
    setActiveChatId(chat.id);
    setActiveTab('chats');
    showToast(
      chat.isPrivate
        ? `${params.title} دروستکرا (تایبەت 🔒) ✓`
        : `${params.title} دروستکرا (گشتی / عام) ✓`
    );

    await outboxSync.enqueueAndMaybeSync({
      op: 'CREATE_CHAT',
      entityId: chat.id,
      clientId,
      payload: chat,
    });
  };

  const handleUpdateChatDetails = async (chat: SocialChat, patch: Partial<SocialChat>) => {
    const updated: SocialChat = {
      ...chat,
      ...patch,
      updatedAt: Date.now(),
      version: chat.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertChat(updated);
    showToast('زانیاری چات نوێکرایەوە ✓');
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPDATE_CHAT',
      entityId: updated.id,
      clientId: generateClientId('chtu'),
      payload: updated,
    });
  };

  const handleDeleteOrLeaveChat = async (chat: SocialChat) => {
    const isMgr =
      adminAccess ||
      chat.createdBy === currentUser.uid ||
      (chat.adminUids || []).includes(currentUser.uid);
    if (isMgr) {
      await deleteChatRemote(chat.id);
      sqliteStore.deleteChatLocal(chat.id);
      setActiveChatId(null);
      showToast(`"${chat.title}" سڕایەوە ✓`);
      return;
    }
    const updated: SocialChat = {
      ...chat,
      memberUids: chat.memberUids.filter((id) => id !== currentUser.uid),
      updatedAt: Date.now(),
      version: chat.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertChat(updated);
    setActiveChatId(null);
    showToast(`لە "${chat.title}" دەرچوویت ✓`);
    await outboxSync.enqueueAndMaybeSync({
      op: 'UPDATE_CHAT',
      entityId: updated.id,
      clientId: generateClientId('lvc'),
      payload: updated,
    });
  };

  const tryEnterOrRequestGroup = async (targetChat: SocialChat): Promise<void> => {
    if (targetChat.bannedUids?.includes(currentUser.uid)) {
      showToast('تۆ لەم گروپە باندکراویت');
      return;
    }

    // Already a member/admin/creator → open immediately
    if (isChatMember(targetChat, currentUser.uid)) {
      sqliteStore.upsertChat(targetChat);
      setPendingDmChat(null);
      setActiveChatId(targetChat.id);
      setActiveTab('chats');
      setJoinHandleInput('');
      return;
    }

    // Private group: user CANNOT join directly; send join request for group admin approval
    if (targetChat.isPrivate) {
      const pending = Array.isArray(targetChat.pendingJoinUids) ? targetChat.pendingJoinUids : [];
      if (pending.includes(currentUser.uid)) {
        showToast('داواکارییەکەت پێشتر نێردراوە — چاوەڕێی پەسەندکردنی ئەدمین بە 🔒');
        setJoinHandleInput('');
        return;
      }
      if (!isOnline) {
        showToast('ئەم گروپە تایبەتە — بۆ ناردنی داواکاری ئینتەرنێت پێویستە');
        return;
      }
      await requestJoinPrivateChatRemote(targetChat.id, currentUser.uid);
      const notifyUids = Array.from(new Set([targetChat.createdBy, ...(targetChat.adminUids || [])])).filter(
        (id) => isValidRealUid(id) && id !== currentUser.uid
      );
      const now = Date.now();
      for (const admUid of notifyUids) {
        void pushNotificationRemote({
          id: `jreq_${targetChat.id.slice(-6)}_${currentUser.uid.slice(0, 6)}_${now}`,
          recipientUid: admUid,
          kind: 'group_invite',
          title: `داواکاری چوونەژوورەوە: ${targetChat.title}`,
          body: `${currentUser.displayName} (@${currentUser.username}) داوای چوونەژوورەوەی کرد بۆ گروپی تایبەت`,
          actorUid: currentUser.uid,
          actorName: currentUser.displayName,
          actorAvatar: currentUser.avatarUrl || '',
          refChatId: targetChat.id,
          read: false,
          createdAt: now,
        });
      }
      setJoinHandleInput('');
      showToast('ئەم گروپە تایبەتە — داواکارییەکەت نێردرا بۆ ئەدمین 🔒');
      return;
    }

    // Public group: allow joining freely
    const updated: SocialChat = {
      ...targetChat,
      memberUids: Array.from(new Set([...targetChat.memberUids, currentUser.uid])),
      pendingJoinUids: (targetChat.pendingJoinUids || []).filter((id) => id !== currentUser.uid),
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
    setPendingDmChat(null);
    setActiveChatId(updated.id);
    setActiveTab('chats');
    setJoinHandleInput('');
  };

  const handleJoinOrOpenByHandle = async (rawHandle: string) => {
    const trimmed = rawHandle.trim();
    if (!trimmed) return;

    if (!trimmed.startsWith('@')) {
      const codeUpper = trimmed.toUpperCase();
      let byInvite = chats.find((c) => (c.inviteCode || '').toUpperCase() === codeUpper) || null;
      if (!byInvite && isOnline) {
        byInvite = await findRemoteChatByInviteCode(codeUpper);
      }
      if (byInvite && byInvite.kind !== 'dm') {
        await tryEnterOrRequestGroup(byInvite);
        return;
      }
    }

    const clean = normalizeUsername(trimmed);
    if (!clean) return;

    let targetChat = sqliteStore.findChatByHandle(clean);
    if (targetChat && targetChat.kind === 'dm') targetChat = null;
    if (!targetChat && isOnline) {
      const remoteChat = await findRemoteChatByHandle(clean);
      if (remoteChat && remoteChat.kind !== 'dm') {
        targetChat = remoteChat;
      }
    }

    if (targetChat) {
      await tryEnterOrRequestGroup(targetChat);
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
    if (following && target.uid !== currentUser.uid && isOnline) {
      const now = Date.now();
      void pushNotificationRemote({
        id: `flw_${currentUser.uid.slice(0, 6)}_${target.uid.slice(0, 6)}_${Math.floor(now / 60000)}`,
        recipientUid: target.uid,
        kind: 'follow',
        title: `${currentUser.displayName} فۆڵۆی کردیت`,
        body: `@${currentUser.username}`,
        actorUid: currentUser.uid,
        actorName: currentUser.displayName,
        actorAvatar: currentUser.avatarUrl || '',
        read: false,
        createdAt: now,
      });
    }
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
    action: 'add' | 'kick' | 'ban' | 'unban' | 'make_admin' | 'remove_admin' | 'approve_join' | 'reject_join'
  ) => {
    const members = new Set(chat.memberUids);
    const admins = new Set(chat.adminUids || [chat.createdBy]);
    const banned = new Set(chat.bannedUids || []);
    const pending = new Set(chat.pendingJoinUids || []);

    if (action === 'add' || action === 'approve_join') {
      members.add(targetUid);
      banned.delete(targetUid);
      pending.delete(targetUid);
    } else if (action === 'reject_join') {
      pending.delete(targetUid);
    } else if (action === 'kick') {
      members.delete(targetUid);
      admins.delete(targetUid);
    } else if (action === 'ban') {
      members.delete(targetUid);
      admins.delete(targetUid);
      pending.delete(targetUid);
      banned.add(targetUid);
    } else if (action === 'unban') {
      banned.delete(targetUid);
    } else if (action === 'make_admin') {
      members.add(targetUid);
      admins.add(targetUid);
      pending.delete(targetUid);
    } else if (action === 'remove_admin') {
      admins.delete(targetUid);
    }

    const updated: SocialChat = {
      ...chat,
      memberUids: Array.from(members),
      adminUids: Array.from(admins),
      bannedUids: Array.from(banned),
      pendingJoinUids: Array.from(pending),
      updatedAt: Date.now(),
      version: chat.version + 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertChat(updated);
    if ((action === 'approve_join' || action === 'add') && isOnline && targetUid !== currentUser.uid) {
      void pushNotificationRemote({
        id: `jok_${chat.id.slice(-6)}_${targetUid.slice(0, 6)}_${Date.now()}`,
        recipientUid: targetUid,
        kind: 'group_invite',
        title: `داواکاری پەسەندکرا ✓`,
        body: `ئێستا ئەندامیت لە گروپی "${chat.title}"`,
        actorUid: currentUser.uid,
        actorName: currentUser.displayName,
        actorAvatar: currentUser.avatarUrl || '',
        refChatId: chat.id,
        read: false,
        createdAt: Date.now(),
      });
    }
    if (action === 'approve_join') showToast('ئەندامەکە پەسەندکرا و زیادکرا ✓');
    if (action === 'reject_join') showToast('داواکارییەکە ڕەتکرایەوە');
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
    if (!fbUser || isPhantomGuestUser(currentUser)) {
      showToast('سەرەتا بچۆ ژوورەوە بۆ دەستپێکردنی چات');
      return;
    }
    const clean = normalizeUsername(rawHandle);
    if (!clean) return;

    let peer = sqliteStore.getUserByUsername(clean);
    if (!peer && isOnline) {
      peer = await findRemoteUserByUsername(clean);
      if (peer && !isPhantomGuestUser(peer)) sqliteStore.upsertUser(peer, true);
    }

    if (!peer || isPhantomGuestUser(peer)) {
      showToast(`بەکارهێنەر @${clean} نەدۆزرایەوە`);
      return;
    }

    if (peer.uid === currentUser.uid) {
      showToast('ناتوانیت چات لەگەڵ هەژماری خۆت بکەیت');
      return;
    }

    if (isPeerBlockedByDmPrivacy(peer)) {
      const remoteFriends = isOnline ? await checkUsersAreFriendsRemote(currentUser.uid, peer.uid) : false;
      if (remoteFriends) {
        setFriendUids((prev) => (prev.includes(peer!.uid) ? prev : [...prev, peer!.uid]));
      } else {
        showToast(`${peer.displayName} نامەگۆڕینەوەی تەنها بۆ هاوڕێکانی کردووەتەوە — سەرەتا داواکاری هاوڕێیەتی بنێرە`);
        setSelectedProfileUid(peer.uid);
        return;
      }
    }

    const existingDm = sqliteStore.findDmChatBetween(currentUser.uid, peer.uid);
    if (existingDm && canAccessChat(existingDm, currentUser.uid)) {
      setPendingDmChat(null);
      setActiveChatId(existingDm.id);
      setActiveTab('chats');
      setJoinHandleInput('');
      return;
    }

    // Hold empty DM only in local React state until the first message is actually sent
    const detId = makeDeterministicDmId(currentUser.uid, peer.uid);
    const now = Date.now();
    const dmChat: SocialChat = {
      id: detId,
      clientId: detId,
      kind: 'dm',
      title: peer.displayName,
      handle: detId,
      createdBy: currentUser.uid,
      memberUids: [currentUser.uid, peer.uid],
      lastMessagePreview: '',
      lastMessageAt: now,
      updatedAt: now,
      version: 1,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    setPendingDmChat(dmChat);
    setActiveChatId(dmChat.id);
    setActiveTab('chats');
    setJoinHandleInput('');
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChat) return;
    if (activeChat.kind === 'dm') {
      const peerUid = activeChat.memberUids.find((id) => id !== currentUser.uid);
      const peer = peerUid ? userMap.get(peerUid) : undefined;
      if (isPeerBlockedByDmPrivacy(peer)) {
        showToast('ئەم بەکارهێنەرە نامەی تەنها بۆ هاوڕێکانی کردووەتەوە — سەرەتا داواکاری هاوڕێیەتی بنێرە');
        return;
      }
    }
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
      const isPendingDm = Boolean(pendingDmChat && pendingDmChat.id === activeChat.id);
      const updatedChat: SocialChat = {
        ...activeChat,
        lastMessagePreview: (cleanText || `[${mediaKind}]`).slice(0, 90),
        lastMessageAt: now,
        updatedAt: now,
        version: activeChat.version + 1,
      };
      sqliteStore.upsertChat(updatedChat);
      if (isPendingDm) {
        setPendingDmChat(null);
        await outboxSync.enqueueAndMaybeSync({
          op: 'CREATE_CHAT',
          entityId: updatedChat.id,
          clientId: updatedChat.clientId,
          payload: updatedChat,
        });
      }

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

  const handleQuickSendText = async (quickText: string) => {
    if (!activeChat || !quickText.trim()) return;
    if (activeChat.kind === 'dm') {
      const peerUid = activeChat.memberUids.find((id) => id !== currentUser.uid);
      const peer = peerUid ? userMap.get(peerUid) : undefined;
      if (isPeerBlockedByDmPrivacy(peer)) {
        showToast('ئەم بەکارهێنەرە نامەی تەنها بۆ هاوڕێکانی کردووەتەوە');
        return;
      }
    }
    const clientId = generateClientId('msg');
    const now = Date.now();
    const quickMsg: SocialMessage = {
      id: clientId,
      clientId,
      chatId: activeChat.id,
      senderUid: currentUser.uid,
      senderUsername: currentUser.username,
      senderName: currentUser.displayName,
      text: quickText.trim(),
      mediaKind: 'none',
      mentions: [],
      reactions: {},
      createdAt: now,
      updatedAt: now,
      version: 1,
      deleted: false,
      syncStatus: isOnline ? 'synced' : 'queued',
    };
    sqliteStore.upsertMessage(quickMsg);
    const isPendingDm = Boolean(pendingDmChat && pendingDmChat.id === activeChat.id);
    const updatedChat: SocialChat = {
      ...activeChat,
      lastMessagePreview: quickText.trim().slice(0, 90),
      lastMessageAt: now,
      updatedAt: now,
      version: activeChat.version + 1,
    };
    sqliteStore.upsertChat(updatedChat);
    if (isPendingDm) {
      setPendingDmChat(null);
      await outboxSync.enqueueAndMaybeSync({
        op: 'CREATE_CHAT',
        entityId: updatedChat.id,
        clientId: updatedChat.clientId,
        payload: updatedChat,
      });
    }
    await outboxSync.enqueueAndMaybeSync({
      op: 'SEND_MESSAGE',
      entityId: quickMsg.id,
      clientId,
      payload: quickMsg,
    });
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
    const ch = sqliteStore.getChatById(chatId);
    if (ch?.kind === 'dm') {
      const peerUid = ch.memberUids.find((id) => id !== currentUser.uid);
      const peer = peerUid ? userMap.get(peerUid) : undefined;
      if (isPeerBlockedByDmPrivacy(peer)) {
        showToast('ئەم بەکارهێنەرە نامەی تەنها بۆ هاوڕێکانی کردووەتەوە');
        return;
      }
    }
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
    const targetChat =
      sqliteStore.getChatById(chatId) || (pendingDmChat?.id === chatId ? pendingDmChat : null);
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
      const isPendingDm = Boolean(pendingDmChat && pendingDmChat.id === targetChat.id);
      const updatedChat: SocialChat = {
        ...targetChat,
        lastMessagePreview: '🎙️ پەیامی دەنگی',
        lastMessageAt: now,
        updatedAt: now,
        version: targetChat.version + 1,
      };
      sqliteStore.upsertChat(updatedChat);
      if (isPendingDm) {
        setPendingDmChat(null);
        await outboxSync.enqueueAndMaybeSync({
          op: 'CREATE_CHAT',
          entityId: updatedChat.id,
          clientId: updatedChat.clientId,
          payload: updatedChat,
        });
      }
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
      mediaKind: 'none',
      mediaUrl: undefined,
      mediaMime: undefined,
      mediaSizeBytes: 0,
      reactions: {},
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
        <span className="kc-text-brand-logo xl">KUCHAT</span>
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

  // Timed / Permanent Admin Ban Screen
  if (isUserBanned(currentUser) && !adminAccess) {
    const remainingLabel = formatBanRemaining(currentUser);
    return (
      <div className="kc-ban-gate">
        <div className="kc-ban-card">
          <div className="kc-ban-icon-ring">
            <ShieldBan size={32} />
          </div>
          <h2>هەژمارەکەت ڕاگیراوە</h2>
          <p className="kc-meta-line" style={{ fontSize: '0.94rem' }}>
            @{currentUser.username} · {remainingLabel || 'ڕاگیراوی هەمیشەیی لەلایەن ئەدمینەوە'}
          </p>
          {currentUser.banReason && (
            <div className="kc-comment-item" style={{ width: '100%' }}>
              {currentUser.banReason}
            </div>
          )}
          <button
            type="button"
            className="kc-btn danger"
            onClick={() => void signOutFirebaseUser()}
          >
            <LogOut size={16} /> دەرچوون لە هەژمار
          </button>
        </div>
      </div>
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

  const alertsBadgeCount = unreadAlerts + friendRequests.length;

  return (
    <div className={`kc-shell ${activeTab === 'chats' ? 'kc-chats-fullscreen' : ''}`}>
      {/* CLEAN SOCIAL TOP BAR */}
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
            className="kc-text-brand-link"
            title="KUCHAT"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('home');
            }}
          >
            <span className="kc-text-brand-logo">KUCHAT</span>
          </a>
          {adminAccess && (syncing || !isOnline || outboxItems.length > 0) && (
            <span
              className={`kc-status-text ${isOnline ? 'online' : 'offline'}`}
              style={{ fontSize: '0.72rem' }}
            >
              {syncing ? '⟳' : isOnline ? '●' : '○ Offline'}
              {outboxItems.length > 0 ? ` (${outboxItems.length})` : ''}
            </span>
          )}
        </div>

        <div className="kc-fb-header-actions">
          <PWAInstallButton compact lang={lang} />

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
            className={`kc-circle-action-btn ${activeTab === 'alerts' ? 'active' : ''}`}
            aria-label={navLabels.alerts}
            title={navLabels.alerts}
            onClick={() => setActiveTab('alerts')}
          >
            <Bell size={19} />
            {alertsBadgeCount > 0 && <span className="kc-badge-dot">{alertsBadgeCount}</span>}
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
              onClick={() => setActiveTab('alerts')}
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

              {/* Feed Posts (Facebook Dark Post Card Redesign) */}
              {filteredPosts.length === 0 ? (
                <div className="kc-card">
                  <span className="kc-meta-line">{t.noPostsYet}</span>
                </div>
              ) : (
                filteredPosts.map((post) => {
                  const author = userMap.get(post.authorUid);
                  return (
                    <FeedPostCard
                      key={post.id}
                      post={post}
                      author={author}
                      currentUser={currentUser}
                      lang={lang}
                      t={t}
                      isFollowingAuthor={sqliteStore.isFollowing(currentUser.uid, post.authorUid)}
                      isSaved={savedPostIds.includes(post.id)}
                      adminAccess={adminAccess}
                      hasPlusAccess={hasPlusAccess}
                      commentsOpen={openCommentsPostId === post.id}
                      comments={openCommentsPostId === post.id ? openComments : []}
                      commentInput={commentInput}
                      onChangeCommentInput={setCommentInput}
                      onSubmitComment={() => void handleAddComment(post)}
                      onToggleComments={() =>
                        setOpenCommentsPostId((cur) => (cur === post.id ? null : post.id))
                      }
                      onToggleLike={() => void handleToggleLike(post)}
                      onToggleReaction={(emoji) => void handleTogglePostReaction(post, emoji)}
                      onToggleFollow={(target) => void handleToggleFollow(target)}
                      onToggleSave={() => handleToggleSavePost(post.id)}
                      onTogglePin={() => void handleTogglePinPost(post)}
                      onEdit={() => {
                        setEditingPost(post);
                        setEditPostText(post.text);
                      }}
                      onDelete={() => void handleDeletePost(post)}
                      onRepost={() => {
                        setRepostTarget(post);
                        setComposerExpanded(true);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        showToast('پۆستەکە ئامادەکرا بۆ ڕیپۆستکردن');
                      }}
                      onReport={() =>
                        setReportDraft({
                          targetType: 'post',
                          targetId: post.id,
                          preview: post.text || '[Media Post]',
                        })
                      }
                      onDismiss={() =>
                        setDismissedPostIds((prev) => (prev.includes(post.id) ? prev : [...prev, post.id]))
                      }
                      onVotePoll={(optId) => void handleVotePoll(post, optId)}
                      onOpenProfile={(uid) => setSelectedProfileUid(uid)}
                      onRecordView={() => handleRecordView(post.id)}
                      onToast={showToast}
                      renderFormattedText={renderFormattedText}
                    />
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
              hasPlusAccess={hasPlusAccess}
              onUploadReelFile={handleUploadReelFile}
              onToggleReaction={handleTogglePostReaction}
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
              friendUids={friendUids}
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

          {/* TAB 4: FACEBOOK-STYLE NOTIFICATIONS & FRIEND REQUESTS */}
          {activeTab === 'alerts' && (
            <>
              <div className="kc-section-header">
                <h2 className="kc-page-title">{navLabels.alerts}</h2>
                {unreadAlerts > 0 && (
                  <button
                    type="button"
                    className="kc-btn"
                    style={{ minHeight: 34, padding: '4px 12px', fontSize: '0.8rem' }}
                    onClick={() => {
                      sqliteStore.markAllNotificationsRead(currentUser.uid);
                      showToast('هەموو نۆتفیکەیشنەکان خوێنرانەوە ✓');
                    }}
                  >
                    <CheckCheck size={15} /> خوێندنەوەی هەمووی
                  </button>
                )}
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

              {/* Facebook-Style Activity Notifications Feed */}
              <div className="kc-card" style={{ padding: 10 }}>
                <h3 className="kc-card-title" style={{ padding: '4px 6px 8px' }}>
                  {lang === 'en' ? 'Recent activity' : 'ئاگادارکردنەوە و چالاکییەکان'}
                </h3>
                {notifications.length === 0 ? (
                  <span className="kc-meta-line" style={{ padding: 10 }}>{t.noResults}</span>
                ) : (
                  <div className="kc-fb-notif-list">
                    {notifications.map((n) => {
                      const actorUser = n.actorUid ? userMap.get(n.actorUid) : undefined;
                      const badgeMeta = (() => {
                        switch (n.kind) {
                          case 'like':
                            return { cls: 'like', Icon: ThumbsUp };
                          case 'follow':
                          case 'friend_request':
                            return { cls: 'follow', Icon: UserCheck };
                          case 'comment':
                          case 'reply':
                            return { cls: 'comment', Icon: MessageCircle };
                          case 'mention':
                            return { cls: 'mention', Icon: AtSign };
                          default:
                            return { cls: 'system', Icon: Megaphone };
                        }
                      })();
                      const BadgeIcon = badgeMeta.Icon;
                      return (
                        <button
                          key={n.id}
                          type="button"
                          className={`kc-fb-notif-item ${!n.read ? 'unread' : ''}`}
                          onClick={() => {
                            sqliteStore.markNotificationRead(n.id);
                            if (n.refChatId) {
                              setActiveChatId(n.refChatId);
                              setActiveTab('chats');
                            } else if (n.refPostId) {
                              setOpenCommentsPostId(n.refPostId);
                              setActiveTab('home');
                            } else if (n.actorUid) {
                              setSelectedProfileUid(n.actorUid);
                            }
                          }}
                        >
                          <div className="kc-fb-notif-avatar-wrap">
                            <AvatarImg
                              user={actorUser}
                              name={n.actorName || n.title}
                              src={n.actorAvatar}
                              size={52}
                            />
                            <span className={`kc-fb-notif-kind-badge ${badgeMeta.cls}`}>
                              <BadgeIcon size={12} />
                            </span>
                          </div>
                          <div className="kc-fb-notif-body">
                            <strong className="kc-fb-notif-title">{n.title}</strong>
                            {n.body && <span className="kc-fb-notif-sub">{n.body}</span>}
                            <span className="kc-fb-notif-time">{formatRelativeTime(n.createdAt, lang)}</span>
                          </div>
                          {!n.read && <span className="kc-fb-notif-unread-dot" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Sync Outbox Queue (Admin Only) */}
              {adminAccess && (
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
              )}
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
              dbUsage={dbUsage}
              dbUsageLoading={dbUsageLoading}
              onRefreshDbUsage={handleRefreshDbUsage}
              onToggleFriendsOnlyMessages={handleToggleFriendsOnlyMessages}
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
              onAdminDeleteUser={handleAdminDeleteUser}
              onToggleAutoClean={handleToggleAutoClean}
              onRunChatCleanupNow={handleRunChatCleanupNow}
              onUpdateQuota={setQuota}
              outboxCount={outboxItems.length}
              sqliteEngine={sqliteStore.engineMode}
              dbStats={dbStats}
              isOnline={isOnline}
              onFlushOutbox={async () => {
                await outboxSync.flushQueue(true);
              }}
              onToast={showToast}
            />
          )}

          {/* MESSENGER CHATS & GROUPS VIEW (Matching Messenger Chats Screenshot) */}
          {activeTab === 'chats' && (
            <div className={`kc-msgr-workspace-wrap ${activeChat ? 'has-active' : ''}`}>
              <div className={`kc-chat-workspace ${activeChat ? 'has-active' : ''}`}>
                <div className="kc-chat-list-pane kc-msgr-list-oled">
                  {/* Messenger Brand Header (Back to Feed + Messenger + Compose) */}
                  <div className="kc-msgr-list-header">
                    <div className="kc-btn-row" style={{ gap: 10, alignItems: 'center' }}>
                      <button
                        type="button"
                        className="kc-msgr-head-icon-btn"
                        title={navLabels.home}
                        aria-label={navLabels.home}
                        onClick={() => {
                          setActiveChatId('');
                          setActiveTab('home');
                        }}
                      >
                        {lang === 'en' ? <ArrowLeft size={22} /> : <ArrowRight size={22} />}
                      </button>
                      <h2 className="kc-msgr-brand-word">messenger</h2>
                    </div>
                    <div className="kc-msgr-list-head-actions">
                      <button
                        type="button"
                        className="kc-msgr-head-icon-btn"
                        title="گروپ یان چاتی نوێ"
                        aria-label="New group or chat"
                        onClick={() => setShowCreateChat(true)}
                      >
                        <SquarePen size={21} />
                      </button>
                    </div>
                  </div>

                  {/* Messenger Pill Search Bar (searches chats + followed users + @handle join) */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void handleJoinOrOpenByHandle(joinHandleInput);
                    }}
                    className="kc-msgr-list-search"
                  >
                    <Search size={17} style={{ color: 'var(--kc-muted)', flexShrink: 0 }} />
                    <input
                      className="kc-search-bare"
                      placeholder={
                        lang === 'en'
                          ? 'Search chats, followed people, or @handle...'
                          : lang === 'ar'
                            ? 'ابحث في الدردشات والأصدقاء أو @اسم...'
                            : 'گەڕان لە چات و فۆڵۆکراوەکان یان @ناو...'
                      }
                      value={joinHandleInput}
                      onChange={(e) => setJoinHandleInput(e.target.value)}
                    />
                    {joinHandleInput && (
                      <button
                        type="button"
                        className="kc-msg-tool-btn"
                        onClick={() => setJoinHandleInput('')}
                      >
                        <X size={15} />
                      </button>
                    )}
                  </form>

                  {/* Followed Users & Active Notes Strip (Matches Screenshot 2 Horizontal Row) */}
                  <div className="kc-active-notes-strip kc-msgr-list-strip">
                    <button
                      type="button"
                      className="kc-note-chip-card"
                      onClick={() => setStatusNoteOpen(true)}
                    >
                      {currentUser.statusNote && (
                        <span className="kc-note-mini-bubble">{currentUser.statusNote}</span>
                      )}
                      <div style={{ position: 'relative' }}>
                        <AvatarImg user={currentUser} size={58} />
                        <span className="kc-msgr-add-story-plus">
                          <Plus size={14} />
                        </span>
                      </div>
                      <span className="kc-msgr-strip-label">
                        {lang === 'en' ? 'Add story' : 'ستۆری / دۆخ'}
                      </span>
                    </button>

                    {activeStripUsers.map((u) => {
                      const online = isUserOnline(u);
                      const lastMin =
                        !online && u.lastSeenAt
                          ? `${Math.max(1, Math.min(59, Math.floor((Date.now() - u.lastSeenAt) / 60000)))}m`
                          : undefined;
                      return (
                        <button
                          key={u.uid}
                          type="button"
                          className="kc-note-chip-card"
                          onClick={() => void handleStartDmByUsername(u.username)}
                        >
                          {u.statusNote && (
                            <span className="kc-note-mini-bubble">{u.statusNote}</span>
                          )}
                          <AvatarImg
                            user={u}
                            size={58}
                            online={online}
                            lastActiveText={lastMin}
                          />
                          <span className="kc-msgr-strip-label">
                            {u.displayName.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Messenger Chat Rows */}
                  <div className="kc-msgr-chats-col">
                    {(() => {
                      const q = joinHandleInput.trim().toLowerCase().replace(/^@+/, '');
                      const matchingChats = chats.filter((ch) => {
                        if (!q) return true;
                        const peerUid =
                          ch.kind === 'dm'
                            ? ch.memberUids.find((id) => id !== currentUser.uid)
                            : undefined;
                        const peer = peerUid ? userMap.get(peerUid) : undefined;
                        return (
                          ch.title.toLowerCase().includes(q) ||
                          ch.handle.toLowerCase().includes(q) ||
                          (peer?.displayName || '').toLowerCase().includes(q) ||
                          (peer?.username || '').toLowerCase().includes(q)
                        );
                      });

                      const matchingFollowedToStart = q
                        ? followedUsersList.filter((u) => {
                            const hasDm = chats.some(
                              (ch) =>
                                ch.kind === 'dm' &&
                                ch.memberUids.includes(u.uid) &&
                                ch.memberUids.includes(currentUser.uid)
                            );
                            if (hasDm) return false;
                            return (
                              u.displayName.toLowerCase().includes(q) ||
                              u.username.toLowerCase().includes(q)
                            );
                          })
                        : [];

                      return (
                        <>
                          {matchingChats.map((ch) => {
                            const peerUid =
                              ch.kind === 'dm'
                                ? ch.memberUids.find((id) => id !== currentUser.uid)
                                : undefined;
                            const peer = peerUid ? userMap.get(peerUid) : undefined;
                            const title =
                              ch.kind === 'dm'
                                ? peer?.displayName || ch.title.replace(/\s*\(@[^)]+\)\s*$/, '')
                                : ch.title;
                            const avatarSrc = peer ? peer.avatarUrl : ch.avatarUrl;
                            const muted = mutedChats.includes(ch.id);
                            const pendingCount =
                              ch.kind !== 'dm' &&
                              (ch.createdBy === currentUser.uid || (ch.adminUids || []).includes(currentUser.uid))
                                ? (ch.pendingJoinUids || []).length
                                : 0;
                            const formattedClock = (() => {
                              try {
                                const d = new Date(ch.lastMessageAt);
                                const now = new Date();
                                const sameDay =
                                  d.getFullYear() === now.getFullYear() &&
                                  d.getMonth() === now.getMonth() &&
                                  d.getDate() === now.getDate();
                                return sameDay
                                  ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
                                  : d.toLocaleDateString([], { month: 'short', day: 'numeric' });
                              } catch {
                                return '';
                              }
                            })();

                            return (
                              <button
                                key={ch.id}
                                type="button"
                                className={`kc-msgr-list-row-item ${activeChatId === ch.id ? 'active' : ''}`}
                                onClick={() => setActiveChatId(ch.id)}
                              >
                                <AvatarImg
                                  user={peer}
                                  name={title}
                                  src={avatarSrc}
                                  size={56}
                                  online={Boolean(peer && isUserOnline(peer))}
                                />
                                <div className="kc-msgr-list-row-body">
                                  <div className="kc-msgr-list-row-top">
                                    <span className="kc-msgr-list-title-wrap">
                                      <strong>{title}</strong>
                                      {ch.kind !== 'dm' && (
                                        ch.isPrivate ? (
                                          <Lock size={13} style={{ color: 'var(--kc-warn)', flexShrink: 0 }} />
                                        ) : (
                                          <Users size={14} style={{ color: 'var(--kc-muted)', flexShrink: 0 }} />
                                        )
                                      )}
                                      {muted && (
                                        <BellOff size={13} style={{ color: 'var(--kc-muted)', flexShrink: 0 }} />
                                      )}
                                      {pendingCount > 0 && (
                                        <span className="kc-badge-dot" style={{ position: 'static', marginInlineStart: 4 }}>
                                          {pendingCount}
                                        </span>
                                      )}
                                    </span>
                                    <span className="kc-msgr-list-time">{formattedClock}</span>
                                  </div>
                                  <div className="kc-msgr-list-preview">
                                    <span>
                                      {ch.lastMessagePreview ||
                                        (ch.kind === 'dm'
                                          ? peer
                                            ? `@${peer.username}`
                                            : lang === 'en'
                                              ? 'Direct message'
                                              : 'نامە بنێرە'
                                          : `@${ch.handle}${ch.isPrivate ? ' · تایبەت' : ''}`)}
                                    </span>
                                  </div>
                                </div>
                              </button>
                            );
                          })}

                          {/* Quick Start Chat when user explicitly searches */}
                          {matchingFollowedToStart.length > 0 && (
                            <div className="kc-msgr-followed-section">
                              <span className="kc-msgr-list-divider-label">
                                {lang === 'en'
                                  ? 'Search results · Start chat'
                                  : 'ئەنجامی گەڕان · نامە بنێرە'}
                              </span>
                              {matchingFollowedToStart.map((u) => (
                                <button
                                  key={u.uid}
                                  type="button"
                                  className="kc-msgr-list-row-item"
                                  onClick={() => void handleStartDmByUsername(u.username)}
                                >
                                  <AvatarImg user={u} size={52} online={isUserOnline(u)} />
                                  <div className="kc-msgr-list-row-body">
                                    <div className="kc-msgr-list-row-top">
                                      <strong>{u.displayName}</strong>
                                      <span className="kc-msgr-list-time" style={{ color: '#0084ff' }}>
                                        {t.startDm}
                                      </span>
                                    </div>
                                    <div className="kc-msgr-list-preview">
                                      <span>@{u.username}{u.statusNote ? ` · ${u.statusNote}` : ''}</span>
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}

                          {matchingChats.length === 0 && matchingFollowedToStart.length === 0 && (
                            <div style={{ padding: 28, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
                              <MessageSquare size={28} style={{ color: 'var(--kc-muted)' }} />
                              <span className="kc-meta-line">
                                {q
                                  ? t.noResults
                                  : lang === 'en'
                                    ? 'Only active chats and joined groups appear here. Search @username or create a group.'
                                    : lang === 'ar'
                                      ? 'تظهر هنا فقط المحادثات النشطة والمجموعات التي انضممت إليها.'
                                      : 'لێرە تەنها چاتەکانی خۆت و ئەو گروپانە دەردەکەون کە تێیدایت. بۆ دەستپێکردنی چات بگەڕێ یان گروپ دروست بکە.'}
                              </span>
                              {!q && (
                                <button
                                  type="button"
                                  className="kc-btn primary"
                                  style={{ minHeight: 36, padding: '4px 14px', fontSize: '0.84rem' }}
                                  onClick={() => setShowCreateChat(true)}
                                >
                                  <Plus size={15} /> {lang === 'en' ? 'New group' : 'گروپی نوێ'}
                                </button>
                              )}
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>

                {/* Active Chat Thread (Messenger OLED UI) */}
                <div className="kc-chat-thread-pane">
                  {!activeChat ? (
                    <div style={{ padding: 24, margin: 'auto', textAlign: 'center' }}>
                      <MessageSquare size={32} className="kc-accent-icon" />
                      <p className="kc-meta-line">{t.noChatSelected}</p>
                    </div>
                  ) : (
                    <MessengerChatThread
                      t={t}
                      lang={lang}
                      chat={activeChat}
                      messages={filteredMessages}
                      allMembers={activeChatMembers}
                      allUsers={users}
                      currentUser={currentUser}
                      userMap={userMap}
                      adminAccess={adminAccess}
                      hasPlusAccess={hasPlusAccess}
                      mediaLocked={mediaLocked}
                      isMuted={mutedChats.includes(activeChat.id)}
                      msgInput={msgInput}
                      msgFile={msgFile}
                      msgExpireSec={msgExpireSec}
                      recordingVoice={recordingVoice}
                      voiceSec={voiceSec}
                      replyTarget={replyTarget}
                      editTarget={editTarget}
                      showChatSearch={showChatSearch}
                      chatSearchQuery={chatSearchQuery}
                      onBack={() => setActiveChatId(null)}
                      onChangeMsgInput={setMsgInput}
                      onSelectMsgFile={(f) => {
                        if (f && !systemSettings.inlineDbMediaMode && isMediaUploadLocked(quota, f.size)) {
                          showToast(STORAGE_LOCKED_MESSAGE_KU);
                          return;
                        }
                        setMsgFile(f);
                      }}
                      onChangeExpireSec={setMsgExpireSec}
                      onToggleVoiceRecord={() => void handleToggleChatVoiceRecord()}
                      onSendMessage={(e) => void handleSendMessage(e)}
                      onQuickSendText={(txt) => void handleQuickSendText(txt)}
                      onSetReplyTarget={setReplyTarget}
                      onSetEditTarget={setEditTarget}
                      onForwardMessage={(m) => setForwardTarget(m)}
                      onToggleMsgReaction={(m, emoji) => void handleToggleMsgReaction(m, emoji)}
                      onPinMessage={(msgId) => void handlePinChatMessage(activeChat, msgId)}
                      onDeleteMessage={(m) => void handleDeleteMessage(m)}
                      onReportMessage={(m) =>
                        setReportDraft({
                          targetType: 'message',
                          targetId: m.id,
                          chatId: activeChat.id,
                          preview: m.text || `[${m.mediaKind}]`,
                        })
                      }
                      onReportChat={() =>
                        setReportDraft({
                          targetType: 'chat',
                          targetId: activeChat.id,
                          preview:
                            activeChat.kind === 'dm'
                              ? activeChat.title.replace(/\s*\(@[^)]+\)\s*$/, '')
                              : `${activeChat.title} (@${activeChat.handle})`,
                        })
                      }
                      onToggleSearch={() => setShowChatSearch((v) => !v)}
                      onChangeSearchQuery={setChatSearchQuery}
                      onToggleMute={() => handleToggleMuteChat(activeChat.id)}
                      onLaunchCall={launchCall}
                      onOpenProfile={(uid) => setSelectedProfileUid(uid)}
                      onChatMemberAction={(uid, action) =>
                        handleChatMemberAction(activeChat, uid, action)
                      }
                      onUpdateChatDetails={(patch) => handleUpdateChatDetails(activeChat, patch)}
                      onDeleteOrLeaveChat={() => handleDeleteOrLeaveChat(activeChat)}
                      onOpenNewGroupModal={() => setShowCreateChat(true)}
                      isBlockedByPrivacy={Boolean(
                        activeChat.kind === 'dm' &&
                          isPeerBlockedByDmPrivacy(
                            userMap.get(activeChat.memberUids.find((id) => id !== currentUser.uid) || '')
                          )
                      )}
                      onSendFriendRequestToPeer={async () => {
                        const peerUid = activeChat.memberUids.find((id) => id !== currentUser.uid);
                        const peer = peerUid ? userMap.get(peerUid) : undefined;
                        if (peer) await handleSendFriendRequest(peer);
                      }}
                      onToast={showToast}
                      renderFormattedText={renderFormattedText}
                    />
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
                پەیوەندییەکانی KUCHAT بۆ پەیوەندی دەنگی و ڤیدیۆیی ڕاستەوخۆ و کوالێتی بەرز لەسەر هەموو ئامێرەکان ئامادەکراون.
              </p>
              <div className="kc-btn-row">
                <button type="button" className="kc-btn primary" onClick={() => launchCall('online', 'audio')}>
                  <Phone size={17} /> {t.callOnlineAudio}
                </button>
                <button type="button" className="kc-btn primary" onClick={() => launchCall('online', 'video')}>
                  <Video size={17} /> {t.callOnlineVideo}
                </button>
                {adminAccess && (
                  <>
                    <button type="button" className="kc-btn" onClick={() => launchCall('offline_direct', 'audio')}>
                      <WifiOff size={17} /> {t.callOfflineDirect}
                    </button>
                    <button type="button" className="kc-btn" onClick={() => launchCall('offline_group', 'audio')}>
                      <Users size={17} /> {t.callOfflineGroup}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </section>

        {/* DESKTOP RIGHT CONTACTS & ADMIN RAIL */}
        <aside className="kc-right-rail">
          {adminAccess && (
            <>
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
            </>
          )}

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

      {/* MOBILE BOTTOM 5-TAB NAVIGATION BAR (Home | Reels | Messenger | People | Menu) */}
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
          className={`kc-mobile-tab ${activeTab === 'chats' ? 'active' : ''}`}
          onClick={() => setActiveTab('chats')}
        >
          <MessageCircle size={20} />
          {chats.length > 0 && <span className="kc-badge-dot">{chats.length}</span>}
          <span>{t.navChats}</span>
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
        adminAccess={adminAccess}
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
        onRemoveAvatar={handleRemoveAvatar}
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
          adminAccess={adminAccess}
          onClose={() => setViewerStoryIdx(null)}
          onSelectIndex={(idx) => void handleOpenStory(idx)}
          onReplyToStory={handleReplyToStory}
          onDeleteStory={handleDeleteStory}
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

      <CreateGroupModal
        isOpen={showCreateChat}
        lang={lang}
        currentUser={currentUser}
        users={users}
        onClose={() => setShowCreateChat(false)}
        onCreateGroup={handleCreateGroupFromModal}
      />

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
                chats.map((ch) => {
                  const peerUid =
                    ch.kind === 'dm' ? ch.memberUids.find((id) => id !== currentUser.uid) : undefined;
                  const peer = peerUid ? userMap.get(peerUid) : undefined;
                  const label =
                    ch.kind === 'dm'
                      ? peer?.displayName || ch.title.replace(/\s*\(@[^)]+\)\s*$/, '')
                      : ch.title;
                  const sub =
                    ch.kind === 'dm'
                      ? peer
                        ? `@${peer.username}`
                        : lang === 'en'
                          ? 'Direct message'
                          : 'چاتی تایبەت'
                      : `@${ch.handle}`;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      className="kc-chat-item"
                      style={{ border: '1px solid var(--kc-border)' }}
                      onClick={() => void handleForwardMessage(forwardTarget, ch)}
                    >
                      <strong>{label}</strong>
                      <span className="kc-meta-line">{sub}</span>
                    </button>
                  );
                })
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
                  {friendUids.includes(prof.uid) && <span className="kc-count-mark">هاوڕێ ✓</span>}
                  {prof.friendsOnlyMessages && !friendUids.includes(prof.uid) && !isMe && (
                    <span className="kc-count-mark" style={{ color: 'var(--kc-warn)' }}>
                      <Lock size={12} style={{ verticalAlign: 'middle' }} /> نامە تەنها بۆ هاوڕێیان
                    </span>
                  )}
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
                    {!friendUids.includes(prof.uid) && (
                      <button
                        type="button"
                        className="kc-btn"
                        onClick={() => void handleSendFriendRequest(prof)}
                      >
                        <UserPlus size={16} /> هاوڕێ زیادبکە
                      </button>
                    )}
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
                    {prof.createdAt ? (
                      <span className="kc-meta-line mono">
                        دروستکردنی ئەکاونت: {new Date(prof.createdAt).toLocaleDateString()}{' '}
                        {new Date(prof.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    ) : null}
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
                        <>
                          <select
                            aria-label={`Ban duration for ${prof.username}`}
                            className="kc-select"
                            style={{ width: 'auto', minHeight: 38, padding: '2px 10px', fontSize: '0.82rem' }}
                            value=""
                            onChange={(e) => {
                              const v = e.target.value;
                              if (!v) return;
                              if (v === 'unban') {
                                void handleAdminUserPatch(prof, { blocked: false, bannedUntil: 0, banReason: '' });
                                showToast(`باندی @${prof.username} لابرا ✓`);
                              } else if (v === 'perm') {
                                void handleAdminUserPatch(prof, { blocked: true, bannedUntil: 0 });
                                showToast(`@${prof.username} باندکرا بە هەمیشەیی`);
                              } else {
                                const days = Number(v);
                                const until = Date.now() + days * 24 * 60 * 60 * 1000;
                                void handleAdminUserPatch(prof, { blocked: false, bannedUntil: until });
                                showToast(`@${prof.username} باندکرا بۆ ${days} ڕۆژ`);
                              }
                            }}
                          >
                            <option value="">
                              {isUserBanned(prof)
                                ? `🚫 ${formatBanRemaining(prof) || 'باندکراو'}`
                                : '⏱️ باندکردن (هەفتە-ساڵ)...'}
                            </option>
                            <option value="7">باندکردن: ١ هەفتە (٧ ڕۆژ)</option>
                            <option value="14">باندکردن: ٢ هەفتە (١٤ ڕۆژ)</option>
                            <option value="30">باندکردن: ١ مانگ (٣٠ ڕۆژ)</option>
                            <option value="90">باندکردن: ٣ مانگ (٩٠ ڕۆژ)</option>
                            <option value="180">باندکردن: ٦ مانگ (١٨٠ ڕۆژ)</option>
                            <option value="365">باندکردن: ١ ساڵ (٣٦٥ ڕۆژ)</option>
                            <option value="perm">باندی هەمیشەیی</option>
                            {isUserBanned(prof) && <option value="unban">✅ لابردنی باند</option>}
                          </select>

                          {confirmDeleteProfileUid === prof.uid ? (
                            <button
                              type="button"
                              className="kc-btn danger"
                              onClick={() => void handleAdminDeleteUser(prof)}
                            >
                              <Trash2 size={15} /> دڵنیای؟ بسڕدرێتەوە!
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="kc-btn danger"
                              onClick={() => setConfirmDeleteProfileUid(prof.uid)}
                            >
                              <Trash2 size={15} /> سڕینەوەی ئەکاونت
                            </button>
                          )}
                        </>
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
