import React, { useState } from 'react';
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Camera,
  ChevronLeft,
  ChevronRight,
  Crown,
  Database,
  Globe,
  HardDrive,
  History,
  KeyRound,
  Lock,
  Megaphone,
  MessageSquare,
  Moon,
  Phone,
  Plus,
  RefreshCw,
  Send,
  Settings,
  Shield,
  Smile,
  Star,
  Sun,
  Trash2,
  Unlock,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  type FirebaseDbUsageStats,
  type LangCode,
  type SocialChat,
  type SocialReport,
  type SocialUser,
  type StorageQuotaState,
  type SystemSettings,
  type ThemeMode,
  FIREBASE_RTDB_LIMIT_BYTES,
  QUOTA_LOCK_BYTES,
  STORAGE_LOCKED_MESSAGE_KU,
  WEEK_MS,
  formatBanRemaining,
  formatBytes,
  isUserBanned,
} from '../core/socialCore';
import { type SocialStrings } from '../i18n';
import { AvatarImg } from './AvatarImg';
import { PWAInstallButton } from './PWAInstallButton';
import { checkWorkerHealth, getWorkerBaseUrl, setWorkerBaseUrlOverride, updateFirebaseQuotaOverride } from '../services/r2UploadService';

interface MenuAndSettingsViewProps {
  t: SocialStrings;
  lang: LangCode;
  theme: ThemeMode;
  currentUser: SocialUser;
  adminAccess: boolean;
  hasPlusAccess: boolean;
  systemSettings: SystemSettings;
  quota: StorageQuotaState;
  chats: SocialChat[];
  users: SocialUser[];
  reports: SocialReport[];
  friendRequestsCount: number;
  savedCount: number;
  dbUsage?: FirebaseDbUsageStats | null;
  dbUsageLoading?: boolean;
  onRefreshDbUsage?: () => Promise<void>;
  onToggleFriendsOnlyMessages: (enabled: boolean) => Promise<void>;
  onChangeLang: (lang: LangCode) => void;
  onToggleTheme: () => void;
  onOpenAccount: () => void;
  onOpenPlus: () => void;
  onOpenStatusNote: () => void;
  onOpenChats: () => void;
  onOpenCreateGroup: () => void;
  onOpenPeopleRequests: () => void;
  onOpenSavedPosts: () => void;
  onOpenCalls: () => void;
  onUploadAvatar: (file: File) => Promise<void>;
  onToggleInlineDbMedia: (enabled: boolean) => Promise<void>;
  onAdminBroadcast: (title: string, body: string) => Promise<void>;
  onAdminDeleteChat: (chat: SocialChat) => Promise<void>;
  onOpenChat: (chatId: string) => void;
  onResolveReport: (rep: SocialReport) => Promise<void>;
  onAdminUserPatch: (u: SocialUser, patch: Partial<SocialUser>) => Promise<void>;
  onAdminDeleteUser?: (u: SocialUser) => Promise<void>;
  onToggleAutoClean?: (enabled: boolean) => Promise<void>;
  onRunChatCleanupNow?: () => Promise<void>;
  onUpdateQuota: (q: StorageQuotaState) => void;
  outboxCount?: number;
  sqliteEngine?: string;
  dbStats?: { posts: number; chats: number; outboxPending: number };
  isOnline?: boolean;
  onFlushOutbox?: () => Promise<void>;
  onToast: (msg: string) => void;
}

export const MenuAndSettingsView: React.FC<MenuAndSettingsViewProps> = ({
  t,
  lang,
  theme,
  currentUser,
  adminAccess,
  hasPlusAccess,
  systemSettings,
  quota,
  chats,
  users,
  reports,
  friendRequestsCount,
  savedCount,
  dbUsage,
  dbUsageLoading = false,
  onRefreshDbUsage,
  onToggleFriendsOnlyMessages,
  onChangeLang,
  onToggleTheme,
  onOpenAccount,
  onOpenPlus,
  onOpenStatusNote,
  onOpenChats,
  onOpenCreateGroup,
  onOpenPeopleRequests,
  onOpenSavedPosts,
  onOpenCalls,
  onUploadAvatar,
  onToggleInlineDbMedia,
  onAdminBroadcast,
  onAdminDeleteChat,
  onOpenChat,
  onResolveReport,
  onAdminUserPatch,
  onAdminDeleteUser,
  onToggleAutoClean,
  onRunChatCleanupNow,
  onUpdateQuota,
  outboxCount = 0,
  sqliteEngine = 'sql.js',
  dbStats,
  isOnline = true,
  onFlushOutbox,
  onToast,
}) => {
  const [subView, setSubView] = useState<'menu' | 'settings'>('menu');
  const [avatarBusy, setAvatarBusy] = useState(false);
  const [workerInput, setWorkerInput] = useState(() => getWorkerBaseUrl());
  const [bTitle, setBTitle] = useState('');
  const [bBody, setBBody] = useState('');
  const [bSending, setBSending] = useState(false);
  const [cleanupBusy, setCleanupBusy] = useState(false);
  const [confirmDeleteUid, setConfirmDeleteUid] = useState<string | null>(null);

  const openSettingsView = () => {
    setSubView('settings');
    if (adminAccess && onRefreshDbUsage && !dbUsageLoading) {
      void onRefreshDbUsage();
    }
  };

  const isRtl = lang !== 'en';
  const ChevronDir = isRtl ? ChevronLeft : ChevronRight;
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const r2QuotaLocked = quota.manualLock || quota.locked || quota.usedBytes >= (quota.limitBytes || QUOTA_LOCK_BYTES);
  const quotaPct = Math.min(100, (quota.usedBytes / (quota.limitBytes || QUOTA_LOCK_BYTES)) * 100);

  if (subView === 'settings') {
    return (
      <div className="kc-menu-view">
        {/* Settings Header matching Screenshot 6 */}
        <div className="kc-settings-topbar">
          <button type="button" className="kc-icon-btn" onClick={() => setSubView('menu')} aria-label="Back">
            <BackIcon size={20} />
          </button>
          <h2 className="kc-page-title" style={{ margin: 0 }}>
            {lang === 'en' ? 'Settings' : lang === 'ar' ? 'الإعدادات' : 'ڕێکخستنەکان'}
          </h2>
        </div>

        {/* Centered Profile Photo with Camera Button matching Screenshot 6 */}
        <div className="kc-settings-hero">
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <AvatarImg user={currentUser} size={96} />
            <label
              className="kc-avatar-cam-btn"
              title="گۆڕینی وێنەی پڕۆفایل"
              style={{ cursor: avatarBusy ? 'not-allowed' : 'pointer' }}
            >
              <Camera size={17} />
              <input
                type="file"
                accept="image/*"
                hidden
                disabled={avatarBusy}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setAvatarBusy(true);
                  try {
                    await onUploadAvatar(file);
                    onToast('وێنەی پڕۆفایل نوێکرایەوە ✓');
                  } catch (err) {
                    onToast(err instanceof Error ? err.message : String(err));
                  } finally {
                    setAvatarBusy(false);
                    e.target.value = '';
                  }
                }}
              />
            </label>
          </div>
          <h3 className="kc-settings-name">{currentUser.displayName}</h3>
          <span className="kc-meta-line">@{currentUser.username}</span>
        </div>

        {/* Your Account section */}
        <div className="kc-settings-group">
          <div className="kc-settings-group-label">
            <span>{lang === 'en' ? 'Your account' : lang === 'ar' ? 'حسابك' : 'هەژمارەکەت'}</span>
            <span className="kc-meta-line" style={{ fontWeight: 700 }}>KUCHAT</span>
          </div>

          <button type="button" className="kc-settings-row" onClick={onOpenAccount}>
            <div className="kc-settings-row-left">
              <div className="kc-settings-icon-circle">
                <UserCheck size={19} />
              </div>
              <div>
                <strong>{t.accountTitle}</strong>
                <span className="kc-meta-line">ناو، یوزەرنەیم، ژمارەی مۆبایل، وشەی نهێنی و دەرچوون</span>
              </div>
            </div>
            <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
          </button>

          <button type="button" className="kc-settings-row" onClick={onOpenStatusNote}>
            <div className="kc-settings-row-left">
              <div className="kc-settings-icon-circle">
                <Smile size={19} />
              </div>
              <div>
                <strong>دۆخ و یادداشتی ئێستا</strong>
                <span className="kc-meta-line">{currentUser.statusNote || 'یادداشتێکی نوێ بنووسە...'}</span>
              </div>
            </div>
            <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
          </button>

          <label className="kc-switch-row" style={{ padding: '12px 14px' }}>
            <div className="kc-settings-row-left" style={{ flex: 1 }}>
              <div className="kc-settings-icon-circle">
                <Lock size={19} />
              </div>
              <div>
                <strong>نامەگۆڕینەوە تەنها بۆ هاوڕێکانم</strong>
                <span className="kc-meta-line">
                  {currentUser.friendsOnlyMessages
                    ? 'چالاکە 🔒 · ئەوەی هاوڕێت نەبێت دەبێت سەرەتا داواکاری هاوڕێیەتی بنێرێت و پەسەندی بکەیت'
                    : 'ناچالاکە · هەموو کەسێک دەتوانێت نامەت بۆ بنێرێت'}
                </span>
              </div>
            </div>
            <span className="kc-switch">
              <input
                type="checkbox"
                checked={Boolean(currentUser.friendsOnlyMessages)}
                onChange={(e) => void onToggleFriendsOnlyMessages(e.target.checked)}
              />
              <span className="kc-switch-slider" />
            </span>
          </label>
        </div>

        {/* Profile & Appearance */}
        <div className="kc-settings-group">
          <div className="kc-settings-group-label">
            <span>{lang === 'en' ? 'Profile & Preferences' : lang === 'ar' ? 'الملف والمظهر' : 'ڕووکار و زمان'}</span>
          </div>

          <button type="button" className="kc-settings-row" onClick={onToggleTheme}>
            <div className="kc-settings-row-left">
              <div className="kc-settings-icon-circle">
                {theme === 'dark' ? <Moon size={19} /> : <Sun size={19} />}
              </div>
              <div>
                <strong>{lang === 'en' ? 'Dark mode' : lang === 'ar' ? 'الوضع الداكن' : 'دۆخی تاریک (Dark Mode)'}</strong>
                <span className="kc-meta-line">{theme === 'dark' ? 'چالاکە (Dark)' : 'ڕووناک (Light)'}</span>
              </div>
            </div>
            <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
          </button>

          <div className="kc-settings-row">
            <div className="kc-settings-row-left">
              <div className="kc-settings-icon-circle">
                <Globe size={19} />
              </div>
              <div>
                <strong>{lang === 'en' ? 'Language' : lang === 'ar' ? 'اللغة' : 'زمانی ئەپ'}</strong>
              </div>
            </div>
            <select
              aria-label="Language"
              className="kc-select"
              style={{ width: 'auto', minHeight: 38 }}
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LangCode)}
            >
              <option value="ckb">کوردی</option>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
          </div>

          <button type="button" className="kc-settings-row" onClick={onOpenPlus}>
            <div className="kc-settings-row-left">
              <div className="kc-settings-icon-circle" style={{ color: 'var(--kc-warn)' }}>
                <Crown size={19} />
              </div>
              <div>
                <strong>KUCHAT Plus ⭐</strong>
                <span className="kc-meta-line">چوارچێوە، باج، مۆدی خێو، و باکگراوندی چات</span>
              </div>
            </div>
            <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
          </button>
        </div>

        {/* ADMIN ONLY SECTION (tafteshok@gmail.com) */}
        {adminAccess && (
          <div className="kc-subsection">
            <div className="kc-card" style={{ borderColor: 'var(--kc-border-strong)' }}>
              <div className="kc-card-title">
                <span>
                  <Database size={18} style={{ verticalAlign: 'middle', color: 'var(--kc-accent)' }} /> سویچی داتابەیس و کۆگای R2 (تەنها بۆ ئەدمین)
                </span>
                <span className="kc-count-mark">tafteshok@gmail.com</span>
              </div>

              <label className="kc-switch-row">
                <div>
                  <strong>پاشەکەوتکردنی وێنە و ڤیدیۆ وەک کۆد لە ناو داتابەیسدا</strong>
                  <span className="kc-meta-line">
                    {systemSettings.inlineDbMediaMode
                      ? 'چالاکە ✓ · هەموو وێنە و ڤیدیۆکان بچووک دەکرێنەوە و دەکرێنە کۆد لە ناو داتابەیسدا (بەبێ ستۆرەیج) — بۆ هەموو بەکارهێنەران ڕاستەوخۆ چالاکە'
                      : 'ناچالاکە · وێنە و ڤیدیۆکان لە ڕێگەی Cloudflare R2 هەڵدەگیرێن'}
                  </span>
                </div>
                <span className="kc-switch">
                  <input
                    type="checkbox"
                    checked={systemSettings.inlineDbMediaMode}
                    onChange={(e) => void onToggleInlineDbMedia(e.target.checked)}
                  />
                  <span className="kc-switch-slider" />
                </span>
              </label>
            </div>

            {/* ADMIN FIREBASE RTDB LIVE STORAGE USAGE MONITOR */}
            <div className="kc-card" style={{ borderColor: 'var(--kc-border-strong)' }}>
              <div className="kc-card-title">
                <span>
                  <Database size={17} style={{ verticalAlign: 'middle', color: 'var(--kc-accent)' }} /> قەبارەی داتابەیسی فایربەیس (هەموو وێنە، ڤیدیۆ و چاتەکان)
                </span>
                {onRefreshDbUsage && (
                  <button
                    type="button"
                    className="kc-btn"
                    style={{ minHeight: 34, padding: '3px 10px', fontSize: '0.78rem' }}
                    disabled={dbUsageLoading}
                    onClick={() => void onRefreshDbUsage()}
                  >
                    <RefreshCw size={14} className={dbUsageLoading ? 'kc-spin' : ''} /> {dbUsageLoading ? '...' : 'پشکنین'}
                  </button>
                )}
              </div>

              {(() => {
                const limitBytes = dbUsage?.limitBytes || FIREBASE_RTDB_LIMIT_BYTES;
                const usedBytes = dbUsage?.totalBytes || 0;
                const pct = Math.min(100, (usedBytes / limitBytes) * 100);
                const nearFull = pct >= 85;
                return (
                  <>
                    <div className="kc-roster-row">
                      <strong className="mono" style={{ fontSize: '0.96rem', color: nearFull ? '#ef4444' : 'var(--kc-text)' }}>
                        {formatBytes(usedBytes)} / {formatBytes(limitBytes)}
                      </strong>
                      <span className="kc-count-mark" style={{ color: nearFull ? '#ef4444' : undefined }}>
                        {pct.toFixed(2)}%
                      </span>
                    </div>
                    <div className="kc-quota-bar-track">
                      <div
                        className={`kc-quota-bar-fill ${nearFull ? 'locked' : ''}`}
                        style={{
                          width: `${Math.max(usedBytes > 0 ? 1.5 : 0, pct).toFixed(2)}%`,
                          background: pct >= 85 ? '#ef4444' : pct >= 65 ? '#f59e0b' : undefined,
                        }}
                      />
                    </div>
                    {dbUsage && (
                      <div className="kc-db-breakdown-grid">
                        <div className="kc-db-stat-tile">
                          <span className="kc-meta-line">چات و گروپ (نامە/وێنە/ڤیدیۆ)</span>
                          <strong className="mono">{formatBytes(dbUsage.messagesBytes)}</strong>
                          <span className="kc-meta-line">
                            {dbUsage.messagesCount} نامە · {dbUsage.messagesMediaCount} میدیا
                          </span>
                        </div>
                        <div className="kc-db-stat-tile">
                          <span className="kc-meta-line">پۆست و ڕیلزی گشتی</span>
                          <strong className="mono">{formatBytes(dbUsage.postsBytes)}</strong>
                          <span className="kc-meta-line">
                            {dbUsage.postsCount} پۆست · {dbUsage.postsMediaCount} میدیا
                          </span>
                        </div>
                        <div className="kc-db-stat-tile">
                          <span className="kc-meta-line">ستۆرییەکان (٢٤ کاتژمێر)</span>
                          <strong className="mono">{formatBytes(dbUsage.storiesBytes)}</strong>
                          <span className="kc-meta-line">{dbUsage.storiesCount} ستۆری</span>
                        </div>
                        <div className="kc-db-stat-tile">
                          <span className="kc-meta-line">ئەندامان و پڕۆفایل</span>
                          <strong className="mono">{formatBytes(dbUsage.usersBytes)}</strong>
                          <span className="kc-meta-line">{dbUsage.usersCount} ئەندام</span>
                        </div>
                      </div>
                    )}
                    <span className="kc-meta-line">
                      تێبینی: سنووری ئاسایی هەژماری فایربەیس ١ گێگابایتە؛ پێش گەیشتن بە ٨٥٪ سیستم خۆی نامە و ڤیدیۆ کۆنەکانی چات (+٧ ڕۆژ) دەسڕێتەوە تا داتابەیس پڕ نەبێت.
                    </span>
                  </>
                );
              })()}
            </div>

            {/* ADMIN AUTO-CLEANUP 7-DAY TIMER FOR CHAT & GROUP MESSAGES / MEDIA */}
            <div className="kc-card" style={{ borderColor: 'var(--kc-border-strong)' }}>
              <div className="kc-card-title">
                <span>
                  <Trash2 size={17} style={{ verticalAlign: 'middle', color: 'var(--kc-warn)' }} /> پاککردنەوەی خۆکاری نامە و میدیای چاتەکان (هەفتانە)
                </span>
                <span className="kc-count-mark">7 Days</span>
              </div>

              <label className="kc-switch-row">
                <div>
                  <strong>سڕینەوەی خۆکاری نامە و وێنە و ڤیدیۆی ناو چات و گروپ دوای ٧ ڕۆژ</strong>
                  <span className="kc-meta-line">
                    تەنها نامە، وێنە، ڤیدیۆ و دەنگی ناو چات و گروپەکان کە هەفتەیەکیان بەسەردا ڕۆشتبێت دەسڕدرێنەوە (پۆستە گشتییەکان ناسڕدرێنەوە) تا قورسایی نەکەوێتە سەر داتابەیس.
                  </span>
                </div>
                <span className="kc-switch">
                  <input
                    type="checkbox"
                    checked={systemSettings.autoCleanChatsEnabled !== false}
                    onChange={(e) => onToggleAutoClean && void onToggleAutoClean(e.target.checked)}
                  />
                  <span className="kc-switch-slider" />
                </span>
              </label>

              <div className="kc-roster-row" style={{ marginTop: 8 }}>
                <span className="kc-meta-line mono">
                  {(() => {
                    const last = systemSettings.lastChatCleanupAt || 0;
                    if (!last) return 'تایمەر: ئامادەیە بۆ یەکەم پاککردنەوە';
                    const nextAt = last + WEEK_MS;
                    const remMs = nextAt - Date.now();
                    if (remMs <= 0) return 'تایمەر: کاتی پاککردنەوەی هەفتانە هاتووە ✓';
                    const remDays = Math.floor(remMs / 86_400_000);
                    const remHrs = Math.floor((remMs % 86_400_000) / 3_600_000);
                    return `دوا پاککردنەوە: ${new Date(last).toLocaleDateString()} · پاککردنەوەی داهاتوو: ${remDays} ڕۆژ و ${remHrs} کاتژمێر ماوە`;
                  })()}
                </span>
                {onRunChatCleanupNow && (
                  <button
                    type="button"
                    className="kc-btn primary"
                    disabled={cleanupBusy}
                    onClick={async () => {
                      setCleanupBusy(true);
                      try {
                        await onRunChatCleanupNow();
                      } finally {
                        setCleanupBusy(false);
                      }
                    }}
                  >
                    <Trash2 size={15} /> {cleanupBusy ? '...' : 'پاککردنەوەی ئێستا (7+ ڕۆژ)'}
                  </button>
                )}
              </div>
            </div>

            <form
              className="kc-card"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!bTitle.trim() || bSending) return;
                setBSending(true);
                try {
                  await onAdminBroadcast(bTitle, bBody);
                  setBTitle('');
                  setBBody('');
                } finally {
                  setBSending(false);
                }
              }}
            >
              <h3 className="kc-card-title">
                <span>
                  <Megaphone size={17} style={{ verticalAlign: 'middle', color: 'var(--kc-warn)' }} /> ناردنی ئاگادارکردنەوەی گشتی
                </span>
              </h3>
              <input
                className="kc-input"
                placeholder="سەردێڕی ئاگادارکردنەوە..."
                value={bTitle}
                onChange={(e) => setBTitle(e.target.value)}
              />
              <input
                className="kc-input"
                placeholder="ناوەڕۆکی پەیام..."
                value={bBody}
                onChange={(e) => setBBody(e.target.value)}
              />
              <button type="submit" className="kc-btn primary" disabled={bSending || !bTitle.trim()}>
                <Send size={16} /> ناردن بۆ {users.length} ئەندام
              </button>
            </form>

            <div className="kc-card">
              <div className="kc-card-title">
                <span>
                  <HardDrive size={16} style={{ verticalAlign: 'middle' }} /> {t.adminQuotaControl}
                </span>
                <span className="mono">{formatBytes(quota.usedBytes)} / 9.90 GB</span>
              </div>
              <div className="kc-quota-bar-track">
                <div
                  className={`kc-quota-bar-fill ${r2QuotaLocked ? 'locked' : ''}`}
                  style={{ width: `${quotaPct.toFixed(1)}%` }}
                />
              </div>
              <div className="kc-btn-row">
                <button
                  type="button"
                  className="kc-btn danger"
                  onClick={() =>
                    void updateFirebaseQuotaOverride({ usedBytes: 9_910_000_000 }).then((q) => {
                      onUpdateQuota(q);
                      onToast(STORAGE_LOCKED_MESSAGE_KU);
                    })
                  }
                >
                  <Lock size={15} /> {t.simulateNearFull}
                </button>
                <button
                  type="button"
                  className="kc-btn"
                  onClick={() =>
                    void updateFirebaseQuotaOverride({ usedBytes: 0, manualLock: false }).then((q) => {
                      onUpdateQuota(q);
                      onToast('کۆگا کرایەوە ✓');
                    })
                  }
                >
                  <Unlock size={15} /> {t.resetQuotaTest}
                </button>
                <button
                  type="button"
                  className="kc-btn"
                  onClick={() =>
                    void updateFirebaseQuotaOverride({ manualLock: !quota.manualLock }).then(onUpdateQuota)
                  }
                >
                  {t.toggleManualLock}: {quota.manualLock ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <div className="kc-card">
              <h3 className="kc-card-title">بەڕێوەبردنی گروپ و کەناڵەکان ({chats.length})</h3>
              {chats.slice(0, 20).map((ch) => (
                <div key={ch.id} className="kc-comment-item kc-roster-row">
                  <div>
                    <strong>
                      {ch.kind === 'dm' ? ch.title.replace(/\s*\(@[^)]+\)\s*$/, '') : ch.title}
                    </strong>
                    <span className="kc-meta-line">
                      {ch.kind === 'dm' ? 'چاتی تایبەت' : `@${ch.handle}`} · {ch.kind} · {ch.memberUids.length} ئەندام
                    </span>
                  </div>
                  <div className="kc-btn-row">
                    <button
                      type="button"
                      className="kc-btn"
                      style={{ minHeight: 34, padding: '3px 9px' }}
                      onClick={() => onOpenChat(ch.id)}
                    >
                      کردنەوە
                    </button>
                    <button
                      type="button"
                      className="kc-btn danger"
                      style={{ minHeight: 34, padding: '3px 9px' }}
                      onClick={() => void onAdminDeleteChat(ch)}
                    >
                      <Trash2 size={14} /> سڕینەوە
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="kc-card">
              <h3 className="kc-card-title">{t.openReports} ({reports.length})</h3>
              {reports.length === 0 ? (
                <span className="kc-meta-line">{t.noResults}</span>
              ) : (
                reports.slice(0, 20).map((rep) => (
                  <div key={rep.id} className="kc-comment-item kc-roster-row">
                    <div>
                      <strong>
                        [{rep.targetType}] {rep.reason}
                      </strong>
                      <span className="kc-meta-line">
                        @{rep.reporterUsername} · {rep.targetPreview} · {rep.status}
                      </span>
                    </div>
                    {rep.status === 'open' && (
                      <button type="button" className="kc-btn primary" onClick={() => void onResolveReport(rep)}>
                        {t.resolveReport}
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="kc-card">
              <h3 className="kc-card-title">بەڕێوەبردنی ئەندامان ({users.length})</h3>
              {users.slice(0, 35).map((u) => {
                const banned = isUserBanned(u);
                const banTxt = formatBanRemaining(u);
                const isSelf = u.uid === currentUser.uid;
                const confirmingDel = confirmDeleteUid === u.uid;

                return (
                  <div
                    key={u.uid}
                    className="kc-comment-item"
                    style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                  >
                    <div className="kc-roster-row">
                      <div>
                        <strong>
                          {u.displayName}{' '}
                          {u.verified && <BadgeCheck size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-accent)' }} />}
                          {u.isPlus && <Star size={14} style={{ verticalAlign: 'middle', color: 'var(--kc-warn)' }} />}
                        </strong>
                        <span className="kc-meta-line">
                          @{u.username}
                          {u.createdAt
                            ? ` · دروستکراوە: ${new Date(u.createdAt).toLocaleDateString()} ${new Date(u.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                            : ''}
                          {banned ? ` · 🚫 ${banTxt || 'باندکراو'}` : ''}
                        </span>
                      </div>
                      <div className="kc-btn-row">
                        <button
                          type="button"
                          className="kc-btn"
                          style={{ minHeight: 34, padding: '3px 9px' }}
                          onClick={() => void onAdminUserPatch(u, { verified: !u.verified })}
                        >
                          {u.verified ? 'لابردنی سەح' : 'سەحی شین ✓'}
                        </button>
                        <button
                          type="button"
                          className="kc-btn"
                          style={{ minHeight: 34, padding: '3px 9px' }}
                          onClick={() =>
                            void onAdminUserPatch(u, { isPlus: !u.isPlus, verified: !u.isPlus || u.verified })
                          }
                        >
                          {u.isPlus ? 'لابردنی Plus' : 'Plus ⭐'}
                        </button>
                      </div>
                    </div>

                    {!isSelf && (
                      <div className="kc-btn-row">
                        <select
                          aria-label={`Ban duration for ${u.username}`}
                          className="kc-select"
                          style={{ width: 'auto', minHeight: 34, padding: '2px 8px', fontSize: '0.78rem' }}
                          value=""
                          onChange={(e) => {
                            const val = e.target.value;
                            if (!val) return;
                            if (val === 'unban') {
                              void onAdminUserPatch(u, { blocked: false, bannedUntil: 0, banReason: '' });
                              onToast(`باند لەسەر @${u.username} لابرا ✓`);
                              return;
                            }
                            if (val === 'perm') {
                              void onAdminUserPatch(u, { blocked: true, bannedUntil: 0 });
                              onToast(`@${u.username} باندی هەمیشەیی کرا ✓`);
                              return;
                            }
                            const days = Number(val);
                            const until = Date.now() + days * 24 * 60 * 60 * 1000;
                            void onAdminUserPatch(u, { blocked: false, bannedUntil: until });
                            onToast(`@${u.username} بۆ ${days} ڕۆژ باند کرا ✓`);
                          }}
                        >
                          <option value="">{banned ? 'گۆڕینی باند...' : '🚫 باندکردن (هەفتە تا ساڵ)...'}</option>
                          <option value="7">١ هەفتە (7 ڕۆژ)</option>
                          <option value="14">٢ هەفتە (14 ڕۆژ)</option>
                          <option value="30">١ مانگ (30 ڕۆژ)</option>
                          <option value="90">٣ مانگ (90 ڕۆژ)</option>
                          <option value="180">٦ مانگ (180 ڕۆژ)</option>
                          <option value="365">١ ساڵ (365 ڕۆژ)</option>
                          <option value="perm">باندی هەمیشەیی</option>
                          {banned && <option value="unban">✓ لابردنی باند (Unban)</option>}
                        </select>

                        {banned && (
                          <button
                            type="button"
                            className="kc-btn"
                            style={{ minHeight: 34, padding: '3px 9px', fontSize: '0.78rem' }}
                            onClick={() => {
                              void onAdminUserPatch(u, { blocked: false, bannedUntil: 0, banReason: '' });
                              onToast(`باند لەسەر @${u.username} لابرا ✓`);
                            }}
                          >
                            لابردنی باند ✓
                          </button>
                        )}

                        {onAdminDeleteUser &&
                          (confirmingDel ? (
                            <>
                              <button
                                type="button"
                                className="kc-btn danger"
                                style={{ minHeight: 34, padding: '3px 10px', fontSize: '0.78rem' }}
                                onClick={() => {
                                  setConfirmDeleteUid(null);
                                  void onAdminDeleteUser(u);
                                }}
                              >
                                <Trash2 size={14} /> دڵنیایت؟ سڕینەوەی تەواو!
                              </button>
                              <button
                                type="button"
                                className="kc-btn"
                                style={{ minHeight: 34, padding: '3px 8px', fontSize: '0.78rem' }}
                                onClick={() => setConfirmDeleteUid(null)}
                              >
                                {t.cancel}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="kc-btn danger"
                              style={{ minHeight: 34, padding: '3px 9px', fontSize: '0.78rem' }}
                              onClick={() => setConfirmDeleteUid(u.uid)}
                            >
                              <Trash2 size={14} /> سڕینەوەی ئەکاونت
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="kc-card">
              <div className="kc-card-title">
                <span>
                  <Database size={16} style={{ verticalAlign: 'middle' }} /> سیستمی ئۆفڵاین و هاوکاتکردن (تەنها بۆ ئەدمین)
                </span>
                <span className="kc-count-mark">{isOnline ? 'Online' : 'Offline'}</span>
              </div>
              <span className="kc-meta-line mono">
                {sqliteEngine} · Posts: {dbStats?.posts ?? 0} · Chats: {dbStats?.chats ?? 0} · Outbox Pending: {outboxCount}
              </span>
              {onFlushOutbox && (
                <button
                  type="button"
                  className="kc-btn"
                  style={{ marginTop: 8 }}
                  onClick={() => void onFlushOutbox()}
                  disabled={!isOnline}
                >
                  <RefreshCw size={15} /> {t.retryNow}
                </button>
              )}
            </div>

            <div className="kc-card">
              <details>
                <summary style={{ cursor: 'pointer', fontWeight: 700 }}>
                  ڕێکخستنی تەکنیکی کۆگای R2
                </summary>
                <div className="kc-subsection" style={{ marginTop: 12 }}>
                  <label className="kc-meta-line">Cloudflare R2 Presign Worker URL</label>
                  <div className="kc-code-copy-box">
                    <input
                      className="kc-input mono"
                      value={workerInput}
                      onChange={(e) => setWorkerInput(e.target.value)}
                    />
                    <button
                      type="button"
                      className="kc-btn primary"
                      onClick={() => {
                        setWorkerBaseUrlOverride(workerInput);
                        setWorkerInput(getWorkerBaseUrl());
                        onToast('ڕێکخستنی R2 پاشەکەوتکرا ✓');
                      }}
                    >
                      {t.save}
                    </button>
                  </div>
                  <button
                    type="button"
                    className="kc-btn"
                    onClick={async () => {
                      setWorkerBaseUrlOverride(workerInput);
                      const res = await checkWorkerHealth();
                      onToast(
                        res.ok
                          ? `Worker کارایە ✓ (${res.bucket || 'offnet'})`
                          : `کێشە لە Worker: ${res.error || 'Failed'}`
                      );
                    }}
                  >
                    تاقیکردنەوەی Worker (/health)
                  </button>
                </div>
              </details>
            </div>
          </div>
        )}
      </div>
    );
  }

  // VIEW 1: MENU HUB (Matching Screenshot 5)
  return (
    <div className="kc-menu-view">
      <div className="kc-section-header">
        <h2 className="kc-page-title">
          {lang === 'en' ? 'Menu' : lang === 'ar' ? 'القائمة' : 'مێنیو'}
        </h2>
        <button type="button" className="kc-icon-btn" onClick={openSettingsView} aria-label="Settings">
          <Settings size={20} />
        </button>
      </div>

      {/* Profile Header Row matching Screenshot 5 */}
      <button type="button" className="kc-menu-profile-card" onClick={onOpenAccount}>
        <AvatarImg user={currentUser} size={50} online />
        <div style={{ flex: 1, textAlign: 'start' }}>
          <strong style={{ display: 'block', fontSize: '1.02rem' }}>{currentUser.displayName}</strong>
          <span className="kc-meta-line">
            @{currentUser.username} · گۆڕین یان دەستکاری پڕۆفایل
          </span>
        </div>
        <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
      </button>

      {/* Primary Settings Row matching Screenshot 5 */}
      <div className="kc-settings-group">
        <button type="button" className="kc-settings-row" onClick={openSettingsView}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle">
              <Settings size={19} />
            </div>
            <div>
              <strong>{lang === 'en' ? 'Settings' : lang === 'ar' ? 'الإعدادات' : 'ڕێکخستنەکان'}</strong>
              {adminAccess && (
                <span className="kc-meta-line" style={{ color: 'var(--kc-accent)' }}>
                  قەبارەی داتابەیس، سویچەکان، و بەڕێوەبردن لێرەیە
                </span>
              )}
            </div>
          </div>
          <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
        </button>
        <PWAInstallButton lang={lang} />
      </div>

      {/* Messenger & Community Actions matching Screenshot 5 */}
      <div className="kc-settings-group">
        <button type="button" className="kc-settings-row" onClick={onOpenChats}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle">
              <MessageSquare size={19} />
            </div>
            <strong>چات و نامەکان ({chats.length})</strong>
          </div>
          <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
        </button>

        <button type="button" className="kc-settings-row" onClick={onOpenCreateGroup}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle">
              <Users size={19} />
            </div>
            <strong>دروستکردنی گروپچات یان کەناڵ</strong>
          </div>
          <Plus size={18} style={{ color: 'var(--kc-accent)' }} />
        </button>

        <button type="button" className="kc-settings-row" onClick={onOpenCalls}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle">
              <Phone size={19} />
            </div>
            <strong>پەیوەندیی دەنگی و ڤیدیۆیی</strong>
          </div>
          <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
        </button>

        <button type="button" className="kc-settings-row" onClick={onOpenSavedPosts}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle">
              <Bookmark size={19} />
            </div>
            <strong>پۆستە پاشەکەوتکراوەکان ({savedCount})</strong>
          </div>
          <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
        </button>
      </div>

      {/* Friend Requests, Channel Invites, Moments matching Screenshot 5 */}
      <div className="kc-settings-group">
        <button type="button" className="kc-settings-row" onClick={onOpenPeopleRequests}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle">
              <UserPlus size={19} />
            </div>
            <strong>داواکاری هاوڕێیەتی {friendRequestsCount > 0 ? `(${friendRequestsCount})` : ''}</strong>
          </div>
          <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
        </button>

        <button type="button" className="kc-settings-row" onClick={onOpenChats}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle">
              <KeyRound size={19} />
            </div>
            <strong>کۆدی بانگهێشتنامەی کەناڵەکان</strong>
          </div>
          <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
        </button>

        <button type="button" className="kc-settings-row" onClick={onOpenStatusNote}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle">
              <History size={19} />
            </div>
            <strong>یادەوەری و دۆخی ئێستا</strong>
          </div>
          <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
        </button>
      </div>

      {/* Subscriptions & Plus matching Screenshot 5 */}
      <div className="kc-settings-group">
        <div className="kc-settings-group-label">
          <span>{lang === 'en' ? 'Subscriptions' : lang === 'ar' ? 'الاشتراكات' : 'بەشداریکردنەکان'}</span>
        </div>
        <button type="button" className="kc-settings-row" onClick={onOpenPlus}>
          <div className="kc-settings-row-left">
            <div className="kc-settings-icon-circle" style={{ color: 'var(--kc-warn)' }}>
              <Archive size={19} />
            </div>
            <div>
              <strong>KUCHAT Plus ⭐</strong>
              <span className="kc-meta-line">{hasPlusAccess ? 'چالاکە ✓' : 'تایبەتمەندییە ناوازەکان'}</span>
            </div>
          </div>
          <ChevronDir size={18} style={{ color: 'var(--kc-muted)' }} />
        </button>
      </div>

      {adminAccess && (
        <button type="button" className="kc-btn primary large" onClick={openSettingsView}>
          <Shield size={18} /> کردنەوەی ڕێکخستن و سویچی ئەدمین
        </button>
      )}
    </div>
  );
};
