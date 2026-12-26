import type { Lang } from './types';

export interface DrugsStrings {
  brand: string;
  portalSubtitle: string;
  loginHeading: string;
  loginSub: string;
  loginIdLabel: string;
  loginIdPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  signInBtn: string;
  signingIn: string;
  signInGoogle: string;
  forgotPassword: string;
  resetSent: string;
  showPassword: string;
  hidePassword: string;
  signOut: string;
  installApp: string;
  iosInstallTitle: string;
  iosInstallStep1: string;
  iosInstallStep2: string;
  close: string;
  cancel: string;
  save: string;
  saving: string;
  saved: string;
  delete: string;
  confirm: string;
  searchPlaceholder: string;
  allFilter: string;
  activeLabel: string;
  blockedLabel: string;
  noData: string;
  loading: string;
  lightMode: string;
  darkMode: string;
  // Error / Gate notices
  errInvalidCreds: string;
  errTooManyAttempts: string;
  errBlockedAccount: string;
  errNotAuthorized: string;
  errSystemLocked: string;
  errShiftClosed: string;
  errForcedLogout: string;
  errIdleLocked: string;
  errGeneric: string;
  cooldownWait: string;
  // Navigation
  navPortal: string;
  navWorkspace: string;
  navUsers: string;
  navAudit: string;
  navVault: string;
  // Portal overview
  welcomePrefix: string;
  yourRole: string;
  securityStatus: string;
  protectedLabel: string;
  lockedLabel: string;
  openSystemBtn: string;
  openSystemDesc: string;
  noLaunchPerm: string;
  permissionsTitle: string;
  announcementsTitle: string;
  announcementsEmpty: string;
  addAnnouncement: string;
  announcementTitleLabel: string;
  announcementBodyLabel: string;
  quickStatsUsers: string;
  quickStatsActive: string;
  quickStatsBlocked: string;
  quickStatsSessions: string;
  // Workspace
  workspaceTitle: string;
  workspaceProxyHint: string;
  workspaceNotConfigured: string;
  workspaceNotConfiguredAdmin: string;
  workspaceLanNotice: string;
  workspaceLaunchNewTab: string;
  workspaceReload: string;
  workspaceFullscreen: string;
  workspaceExitFullscreen: string;
  workspaceHidePreview: string;
  workspaceShowPreview: string;
  workspaceSecurityNote: string;
  workspaceDirectOpenConfirm: string;
  workspaceDirectOpenWarning: string;
  workspaceSessionActive: string;
  // Users management
  usersTitle: string;
  usersSubtitle: string;
  addUserBtn: string;
  editUserTitle: string;
  createUserTitle: string;
  fullNameLabel: string;
  usernameLabel: string;
  usernameHint: string;
  phoneLabel: string;
  noteLabel: string;
  roleLabel: string;
  shiftLabel: string;
  shiftOptional: string;
  shiftFrom: string;
  shiftTo: string;
  blockUser: string;
  unblockUser: string;
  blockReasonPrompt: string;
  kickSession: string;
  deleteUser: string;
  deleteUserConfirm: string;
  resetRolePerms: string;
  customPermsTitle: string;
  lastLogin: string;
  neverLoggedIn: string;
  onlineNow: string;
  editBtn: string;
  filterRole: string;
  totalStaff: string;
  userCreatedOk: string;
  userUpdatedOk: string;
  // Permissions
  permCanLaunchWorkspace: string;
  permCanEmbeddedView: string;
  permCanSales: string;
  permCanInventory: string;
  permCanPurchasing: string;
  permCanFinance: string;
  permCanReports: string;
  permCanExport: string;
  permCanViewAudit: string;
  permCanManageSessions: string;
  // 10 Roles
  roleRootAdmin: string;
  roleSuperManager: string;
  roleSuperManagerDesc: string;
  roleBranchManager: string;
  roleBranchManagerDesc: string;
  roleSeniorCashier: string;
  roleSeniorCashierDesc: string;
  roleCashier: string;
  roleCashierDesc: string;
  roleWarehouseKeeper: string;
  roleWarehouseKeeperDesc: string;
  roleSalesRep: string;
  roleSalesRepDesc: string;
  roleAccountant: string;
  roleAccountantDesc: string;
  roleAuditor: string;
  roleAuditorDesc: string;
  roleDataEntry: string;
  roleDataEntryDesc: string;
  roleViewer: string;
  roleViewerDesc: string;
  // Audit
  auditTitle: string;
  auditSubtitle: string;
  clearOldLogs: string;
  clearLogsConfirm: string;
  activeSessionsTitle: string;
  activeSessionsEmpty: string;
  revokeAllSessions: string;
  // Vault & Settings
  vaultTitle: string;
  vaultSubtitle: string;
  portalNameLabel: string;
  orgNameLabel: string;
  gatewayModeLabel: string;
  modeProxyTitle: string;
  modeProxyDesc: string;
  modeLanTitle: string;
  modeLanDesc: string;
  proxyOriginLabel: string;
  proxyOriginHint: string;
  directEndpointLabel: string;
  directEndpointHint: string;
  allowDirectLanLabel: string;
  idleLockLabel: string;
  idleOff: string;
  idleMinutes: string;
  watermarkLabel: string;
  killSwitchTitle: string;
  killSwitchDesc: string;
  lockSystemBtn: string;
  unlockSystemBtn: string;
  lockMessageLabel: string;
  lockMessagePlaceholder: string;
  saveVaultBtn: string;
  revealEndpoint: string;
  hideEndpoint: string;
  proxyGuideTitle: string;
  proxyGuideStep1: string;
  proxyGuideStep2: string;
  proxyGuideStep3: string;
  rulesHintTitle: string;
  rulesHintBody: string;
  // Actions
  actLogin: string;
  actLogout: string;
  actIdleLock: string;
  actWorkspaceOpen: string;
  actWorkspaceBlocked: string;
  actUserCreate: string;
  actUserUpdate: string;
  actUserBlock: string;
  actUserUnblock: string;
  actUserDelete: string;
  actSessionKick: string;
  actVaultUpdate: string;
  actSystemLock: string;
  actSystemUnlock: string;
  actAnnouncementPost: string;
  actAnnouncementDelete: string;
  enabledText: string;
  disabledText: string;
}

const ku: DrugsStrings = {
  brand: 'Ayoubi Drugs',
  portalSubtitle: 'دەروازەی پارێزراوی مەخزەنی دەرمان',
  loginHeading: 'چوونەژوورەوەی پارێزراو',
  loginSub: 'تەنها بەکارهێنەرە تۆمارکراوەکان دەتوانن بچنە ژوورەوە.',
  loginIdLabel: 'ناوی بەکارهێنەر یان ئیمێڵ',
  loginIdPlaceholder: 'username یان email',
  passwordLabel: 'تێپەڕەوشە',
  passwordPlaceholder: '••••••••',
  signInBtn: 'چوونەژوورەوە',
  signingIn: 'پشکنین دەکرێت...',
  signInGoogle: 'چوونەژوورەوە بە گووگڵ',
  forgotPassword: 'تێپەڕەوشەت لەبیرچووە؟',
  resetSent: 'لینکی گۆڕینی تێپەڕەوشە نێردرا بۆ ئیمێڵەکەت.',
  showPassword: 'پیشاندان',
  hidePassword: 'شاردنەوە',
  signOut: 'دەرچوون',
  installApp: 'دابەزاندنی ئەپ',
  iosInstallTitle: 'دابەزاندن لەسەر ئایفۆن / ئایپاد',
  iosInstallStep1: '١. دوگمەی Share لە خوارەوەی Safari دابگرە.',
  iosInstallStep2: '٢. دواتر Add to Home Screen هەڵبژێرە.',
  close: 'داخستن',
  cancel: 'پاشگەزبوونەوە',
  save: 'پاشەکەوتکردن',
  saving: 'پاشەکەوت دەکرێت...',
  saved: 'پاشەکەوتکرا',
  delete: 'سڕینەوە',
  confirm: 'پشتڕاستکردنەوە',
  searchPlaceholder: 'گەڕان بە ناو، یوزەر، یان ڕۆڵ...',
  allFilter: 'هەموویان',
  activeLabel: 'چالاک',
  blockedLabel: 'بلۆککراو',
  noData: 'هیچ زانیارییەک نییە',
  loading: 'چاوەڕێ بە...',
  lightMode: 'دۆخی ڕووناک',
  darkMode: 'دۆخی تاریک',
  errInvalidCreds: 'ناوی بەکارهێنەر یان تێپەڕەوشە هەڵەیە.',
  errTooManyAttempts: 'هەوڵی هەڵە زۆربوو. تکایە کەمێک چاوەڕێ بکە.',
  errBlockedAccount: 'ئەم هەژمارە بلۆککراوە. پەیوەندی بە بەڕێوەبەرەوە بکە.',
  errNotAuthorized: 'ئەم هەژمارە دەسەڵاتی چوونەژوورەوەی نییە.',
  errSystemLocked: 'سیستەم بە شێوەیەکی کاتی داخراوە لەلایەن بەڕێوەبەرەوە.',
  errShiftClosed: 'لە دەرەوەی کاتی دیاریکراوی دەوامیت.',
  errForcedLogout: 'هەژمارەکەت لەلایەن بەڕێوەبەرەوە ڕاگیرا یان دانیشتنەکەت داخرا.',
  errIdleLocked: 'بەهۆی ناچالاکی، دانیشتنەکە خۆکار داخرا.',
  errGeneric: 'هەڵەیەک ڕوویدا، دووبارە هەوڵبدەرەوە.',
  cooldownWait: 'چاوەڕێ بە',
  navPortal: 'سەرەکی',
  navWorkspace: 'سیستەمی کاشێری',
  navUsers: 'بەکارهێنەران',
  navAudit: 'تۆماری چاودێری',
  navVault: 'قاسە و سکویرتی',
  welcomePrefix: 'بەخێربێیت،',
  yourRole: 'ڕۆڵەکەت',
  securityStatus: 'دۆخی پاراستن',
  protectedLabel: 'پارێزراو',
  lockedLabel: 'داخراو',
  openSystemBtn: 'کردنەوەی سیستەمی کاشێری',
  openSystemDesc: 'دەروازەی پارێزراوی مەخزەنی دەرمان بەپێی دەسەڵاتی ڕۆڵەکەت.',
  noLaunchPerm: 'ڕۆڵەکەت دەسەڵاتی کردنەوەی سیستەمی کاشێری نییە.',
  permissionsTitle: 'دەسەڵاتەکانی تۆ',
  announcementsTitle: 'ئاگادارییەکان',
  announcementsEmpty: 'هیچ ئاگادارییەکی نوێ نییە.',
  addAnnouncement: 'زیادکردنی ئاگاداری',
  announcementTitleLabel: 'سەردێڕ',
  announcementBodyLabel: 'ناوەڕۆک',
  quickStatsUsers: 'کۆی بەکارهێنەران',
  quickStatsActive: 'چالاک',
  quickStatsBlocked: 'بلۆککراو',
  quickStatsSessions: 'دانیشتنی چالاک',
  workspaceTitle: 'سیستەمی کاشێری مەخزەن',
  workspaceProxyHint: 'پەیوەندی لە ڕێگەی دەروازەی پارێزراوی شاردراوە دەکرێت — هیچ لینکێکی ناوخۆیی پیشان نادرێت.',
  workspaceNotConfigured: 'هێشتا دەروازەی سیستەمەکە لەلایەن بەڕێوەبەرەوە چالاک نەکراوە.',
  workspaceNotConfiguredAdmin: 'بڕۆ بۆ بەشی «قاسە و سکویرتی» بۆ دانانی لینکی پڕۆکسی پارێزراو یان ناونیشانی ناوخۆیی.',
  workspaceLanNotice: 'دۆخی ناوخۆیی (تەنها لەسەر وایفای مەخزەن کاردەکات). ناونیشانی ناوخۆیی لە هیچ شوێنێکی گشتی و کۆدی ویبەکەدا نەنوسراوە.',
  workspaceLaunchNewTab: 'کردنەوەی پارێزراو',
  workspaceReload: 'نوێکردنەوە',
  workspaceFullscreen: 'پڕشاشە',
  workspaceExitFullscreen: 'دەرچوون لە پڕشاشە',
  workspaceHidePreview: 'شاردنەوەی پەنجەرە',
  workspaceShowPreview: 'کردنەوە لەناو ئەپ',
  workspaceSecurityNote: 'هەموو چالاکی و کردنەوەیەک بە ناو و کاتەکەت لە تۆماری چاودێریدا پاشەکەوت دەبێت.',
  workspaceDirectOpenConfirm: 'دڵنیایت لە کردنەوەی دەروازەی ناوخۆیی؟',
  workspaceDirectOpenWarning: 'ئەم هەنگاوە تەنها لەناو تۆڕی وایفای مەخزەن کاردەکات و لە تۆماری چاودێریدا دەنوسرێت.',
  workspaceSessionActive: 'دانیشتنی پارێزراو چالاکە',
  usersTitle: 'بەڕێوەبردنی بەکارهێنەران و ١٠ ڕۆڵ',
  usersSubtitle: 'زیادکردن، دەستکاری ڕۆڵ و دەسەڵات، بلۆککردنی یەکسەر، و ڕاگرتنی دانیشتن.',
  addUserBtn: 'زیادکردنی بەکارهێنەر',
  editUserTitle: 'دەستکاری بەکارهێنەر',
  createUserTitle: 'دروستکردنی بەکارهێنەری نوێ',
  fullNameLabel: 'ناوی تەواو',
  usernameLabel: 'ناوی بەکارهێنەر (یوزەر)',
  usernameHint: 'تەنها پیتی ئینگلیزی و ژمارە (بۆ نموونە: ahmed1)',
  phoneLabel: 'ژمارە مۆبایل (ئارەزوومەندانە)',
  noteLabel: 'تێبینی (ئارەزوومەندانە)',
  roleLabel: 'ڕۆڵی کارمەند (١٠ ڕۆڵ)',
  shiftLabel: 'کاتی دەوام (ئارەزوومەندانە)',
  shiftOptional: 'بەتاڵی بهێڵەوە بۆ ٢٤ کاتژمێر',
  shiftFrom: 'لە کاتژمێر',
  shiftTo: 'تا کاتژمێر',
  blockUser: 'بلۆککردن',
  unblockUser: 'لابردنی بلۆک',
  blockReasonPrompt: 'هۆکاری بلۆککردن (ئارەزوومەندانە):',
  kickSession: 'دەرکردن لە سیستەم',
  deleteUser: 'سڕینەوەی تۆمار',
  deleteUserConfirm: 'ئەم بەکارهێنەرە لە لیستەکە و دەسەڵاتی چوونەژوورەوە لاببرێت؟',
  resetRolePerms: 'گەڕاندنەوە بۆ بنەڕەتی ڕۆڵ',
  customPermsTitle: 'دەسەڵاتە تایبەتەکان',
  lastLogin: 'دوایین چوونەژوورەوە',
  neverLoggedIn: 'هێشتا نەچووەتە ژوورەوە',
  onlineNow: 'لەهێڵدایە',
  editBtn: 'دەستکاری',
  filterRole: 'فلتەری ڕۆڵ',
  totalStaff: 'کارمەند',
  userCreatedOk: 'بەکارهێنەر بە سەرکەوتوویی دروستکرا.',
  userUpdatedOk: 'زانیارییەکانی بەکارهێنەر نوێکرانەوە.',
  permCanLaunchWorkspace: 'کردنەوەی سیستەمی کاشێری',
  permCanEmbeddedView: 'پیشاندان لەناو دەروازەی پڕۆکسی',
  permCanSales: 'فرۆشتن و فاتورە (POS)',
  permCanInventory: 'بەڕێوەبردنی مەخزەن و بڕ',
  permCanPurchasing: 'کڕین و دابینکەران',
  permCanFinance: 'ژمێریاری و دارایی',
  permCanReports: 'بینینی ڕاپۆرتەکان',
  permCanExport: 'چاپ و دەرکردنی داتا',
  permCanViewAudit: 'بینینی تۆماری چاودێری',
  permCanManageSessions: 'بەڕێوەبردنی دانیشتنەکان',
  roleRootAdmin: 'سەرپەرشتیاری سەرەکی (ئەدمین)',
  roleSuperManager: '١. بەڕێوەبەری گشتی',
  roleSuperManagerDesc: 'هەموو دەسەڵاتە کارگێڕی و چاودێرییەکان بێ گۆڕینی قاسەی ئەدمین.',
  roleBranchManager: '٢. بەڕێوەبەری لق',
  roleBranchManagerDesc: 'فرۆشتن، مەخزەن، دارایی، ڕاپۆرت و بینینی تۆماری چاودێری.',
  roleSeniorCashier: '٣. کاشێری سەرەکی',
  roleSeniorCashierDesc: 'کاشێری، فرۆشتن، مەخزەن، ڕاپۆرت و چاپکردن.',
  roleCashier: '٤. کاشێر',
  roleCashierDesc: 'تەنها فرۆشتن و دروستکردنی فاتورە.',
  roleWarehouseKeeper: '٥. ئەمینداری مەخزەن',
  roleWarehouseKeeperDesc: 'مەخزەن، کڕین، باچ و بەسەرچوون لەگەڵ ڕاپۆرت.',
  roleSalesRep: '٦. مەندوبی فرۆشتن',
  roleSalesRepDesc: 'فرۆشتن و سەیرکردنی بەردەستبوونی کاڵاکان.',
  roleAccountant: '٧. ژمێریار',
  roleAccountantDesc: 'دارایی، کڕین، قەرز، ڕاپۆرت و چاپکردن.',
  roleAuditor: '٨. پشکنەر (ئۆدیتەر)',
  roleAuditorDesc: 'تەنها بینینی داتا، دارایی، ڕاپۆرت و تۆماری چاودێری.',
  roleDataEntry: '٩. داخڵکەری داتا',
  roleDataEntryDesc: 'تۆمارکردنی کاڵا و وەسڵی کڕین بێ دارایی و دەرکردن.',
  roleViewer: '١٠. تەماشاکەر',
  roleViewerDesc: 'تەنها بینینی ڕاپۆرتە سادەکان بێ دەسەڵاتی کردنەوەی کاشێری.',
  auditTitle: 'تۆماری چاودێری و دانیشتنەکان',
  auditSubtitle: 'هەموو چوونەژوورەوە، کردنەوەی کاشێری، بلۆککردن و گۆڕانکارییەکان.',
  clearOldLogs: 'سڕینەوەی تۆمار',
  clearLogsConfirm: 'تەواوی تۆمارەکانی چاودێری بسڕێنەوە؟',
  activeSessionsTitle: 'ئامێرە چالاکەکان',
  activeSessionsEmpty: 'هیچ دانیشتنێکی تر چالاک نییە.',
  revokeAllSessions: 'دەرکردنی هەمووان',
  vaultTitle: 'قاسە و ڕێکخستنی سکویرتی',
  vaultSubtitle: 'لینکی ناوخۆیی و ڕێکخستنەکان لێرە پاشەکەوت دەبن و هەرگیز لە کۆدی وێبەکەدا نانووسرێن.',
  portalNameLabel: 'ناوی دەروازە',
  orgNameLabel: 'ناوی مەخزەن / کۆمپانیا',
  gatewayModeLabel: 'شێوازی بەستنەوەی سیستەم',
  modeProxyTitle: 'پڕۆکسی پارێزراو و شاردراوە (پێشنیارکراو)',
  modeProxyDesc: 'لینکی ناوخۆیی ١٠٠٪ شاراوە دەبێت، لەسەر هەموو ئامێرێک و دەرەوەی وایفایش کاردەکات (HTTPS).',
  modeLanTitle: 'دەروازەی ناوخۆیی (تەنها وایفای مەخزەن)',
  modeLanDesc: 'ناونیشانەکە تەنها لە قاسەی فایربەیس دادەنرێت و لە دەرەوەی وایفای ناوخۆیی ناکرێتەوە.',
  proxyOriginLabel: 'لینکی Cloudflare Worker (HTTPS)',
  proxyOriginHint: 'نموونە: https://drugs-gateway.yourname.workers.dev',
  directEndpointLabel: 'لینکی ناوخۆیی سیستەم (لە قاسەی پارێزراودا)',
  directEndpointHint: 'ئەم لینکە هەرگیز لە کۆدی ماڵپەڕەکە یان وێبگەڕی گشتی پیشان نادرێت.',
  allowDirectLanLabel: 'ڕێگەدان بە کردنەوەی دەروازەی ناوخۆیی بۆ کارمەندە ڕێگەپێدراوەکان',
  idleLockLabel: 'قوفڵبوونی خۆکار لە کاتی ناچالاکی',
  idleOff: 'ناچالاک',
  idleMinutes: 'خولەک',
  watermarkLabel: 'پیشاندانی ناوی کارمەند لەسەر پەنجەرەی کاشێری (دژی وێنەگرتن)',
  killSwitchTitle: 'قوفڵی خێرای هەموو سیستەم',
  killSwitchDesc: 'بە یەک کلیک هەموو بەکارهێنەران (جگە لە ئەدمین) یەکسەر دادەخرێن.',
  lockSystemBtn: 'داخستنی خێرای سیستەم',
  unlockSystemBtn: 'کردنەوەی سیستەم',
  lockMessageLabel: 'پەیامی داخستن',
  lockMessagePlaceholder: 'سیستەم بە شێوەیەکی کاتی لە ژێر چاکسازیدایە...',
  saveVaultBtn: 'پاشەکەوتکردنی قاسە و سکویرتی',
  revealEndpoint: 'پیشاندان',
  hideEndpoint: 'شاردنەوە',
  proxyGuideTitle: 'بۆ شاردنەوەی ١٠٠٪ و کارکردن لەسەر هەموو ئامێرەکان:',
  proxyGuideStep1: '١. فایلی cloudflare-worker/drugs-proxy-worker.js لەسەر Cloudflare دابنێ و UPSTREAM_ORIGIN وەک Secret تۆمار بکە.',
  proxyGuideStep2: '٢. لەسەر کۆمپیوتەری مەخزەن Cloudflare Tunnel (cloudflared) دابمەزرێنە بۆ بەستنەوەی سێرڤەرە ناوخۆییەکە بێ کردنەوەی پۆرت.',
  proxyGuideStep3: '٣. لینکی HTTPS ی Worker ەکە لە خانەی سەرەوە دابنێ — لەوە بەدوا هیچ کەس ناتوانێت لینکی ڕاستەقینە بدۆزێتەوە.',
  rulesHintTitle: 'یاسای داتابەیس (زۆر گرنگ)',
  rulesHintBody: 'فایلی drugs-database.rules.json بخەرە ناو Firebase Console → Realtime Database → Rules و Publish بکە.',
  actLogin: 'چوونەژوورەوە',
  actLogout: 'دەرچوون',
  actIdleLock: 'قوفڵی ناچالاکی',
  actWorkspaceOpen: 'کردنەوەی سیستەمی کاشێری',
  actWorkspaceBlocked: 'هەوڵی ڕێگەپێنەدراو',
  actUserCreate: 'دروستکردنی بەکارهێنەر',
  actUserUpdate: 'دەستکاری بەکارهێنەر',
  actUserBlock: 'بلۆککردنی بەکارهێنەر',
  actUserUnblock: 'لابردنی بلۆک',
  actUserDelete: 'سڕینەوەی بەکارهێنەر',
  actSessionKick: 'دەرکردنی دانیشتن',
  actVaultUpdate: 'نوێکردنەوەی قاسە',
  actSystemLock: 'داخستنی خێرا',
  actSystemUnlock: 'کردنەوەی سیستەم',
  actAnnouncementPost: 'بڵاوکردنەوەی ئاگاداری',
  actAnnouncementDelete: 'سڕینەوەی ئاگاداری',
  enabledText: 'چالاکە',
  disabledText: 'ناچالاکە',
};

const ar: DrugsStrings = {
  brand: 'Ayoubi Drugs',
  portalSubtitle: 'البوابة الآمنة لمذخر الأدوية',
  loginHeading: 'تسجيل دخول آمن',
  loginSub: 'الدخول مقتصر على الحسابات المصرّح لها فقط.',
  loginIdLabel: 'اسم المستخدم أو البريد الإلكتروني',
  loginIdPlaceholder: 'username أو email',
  passwordLabel: 'كلمة المرور',
  passwordPlaceholder: '••••••••',
  signInBtn: 'دخول',
  signingIn: 'جاري التحقق...',
  signInGoogle: 'الدخول عبر Google',
  forgotPassword: 'نسيت كلمة المرور؟',
  resetSent: 'تم إرسال رابط إعادة تعيين كلمة المرور.',
  showPassword: 'إظهار',
  hidePassword: 'إخفاء',
  signOut: 'تسجيل الخروج',
  installApp: 'تثبيت التطبيق',
  iosInstallTitle: 'التثبيت على iPhone / iPad',
  iosInstallStep1: '١. اضغط زر المشاركة (Share) في Safari.',
  iosInstallStep2: '٢. اختر إضافة إلى الشاشة الرئيسية (Add to Home Screen).',
  close: 'إغلاق',
  cancel: 'إلغاء',
  save: 'حفظ',
  saving: 'جاري الحفظ...',
  saved: 'تم الحفظ',
  delete: 'حذف',
  confirm: 'تأكيد',
  searchPlaceholder: 'بحث بالاسم أو المستخدم أو الدور...',
  allFilter: 'الكل',
  activeLabel: 'نشط',
  blockedLabel: 'محظور',
  noData: 'لا توجد بيانات',
  loading: 'يرجى الانتظار...',
  lightMode: 'الوضع الفاتح',
  darkMode: 'الوضع الداكن',
  errInvalidCreds: 'اسم المستخدم أو كلمة المرور غير صحيحة.',
  errTooManyAttempts: 'محاولات خاطئة كثيرة. يرجى الانتظار قليلاً.',
  errBlockedAccount: 'هذا الحساب محظور. راجع مسؤول النظام.',
  errNotAuthorized: 'هذا الحساب غير مصرّح له بالدخول.',
  errSystemLocked: 'النظام مغلق مؤقتاً من قبل المسؤول.',
  errShiftClosed: 'أنت خارج ساعات الدوام المحددة.',
  errForcedLogout: 'تم إيقاف حسابك أو إنهاء الجلسة من قبل المسؤول.',
  errIdleLocked: 'تم قفل الجلسة تلقائياً بسبب الخمول.',
  errGeneric: 'حدث خطأ، يرجى المحاولة مرة أخرى.',
  cooldownWait: 'انتظر',
  navPortal: 'الرئيسية',
  navWorkspace: 'نظام الكاشير',
  navUsers: 'المستخدمون',
  navAudit: 'سجل المراقبة',
  navVault: 'الخزنة والأمان',
  welcomePrefix: 'مرحباً،',
  yourRole: 'صلاحيتك',
  securityStatus: 'حالة الحماية',
  protectedLabel: 'محمي',
  lockedLabel: 'مقفل',
  openSystemBtn: 'فتح نظام الكاشير',
  openSystemDesc: 'الوصول الآمن إلى نظام المذخر وفق دورك المحدد.',
  noLaunchPerm: 'دورك الحالي لا يملك صلاحية فتح نظام الكاشير.',
  permissionsTitle: 'صلاحياتك',
  announcementsTitle: 'التنبيهات',
  announcementsEmpty: 'لا توجد تنبيهات جديدة.',
  addAnnouncement: 'إضافة تنبيه',
  announcementTitleLabel: 'العنوان',
  announcementBodyLabel: 'المحتوى',
  quickStatsUsers: 'إجمالي المستخدمين',
  quickStatsActive: 'نشط',
  quickStatsBlocked: 'محظور',
  quickStatsSessions: 'جلسات نشطة',
  workspaceTitle: 'نظام كاشير المذخر',
  workspaceProxyHint: 'يتم الاتصال عبر بوابة محمية ومخفية — لا يتم كشف أي رابط داخلي.',
  workspaceNotConfigured: 'لم يتم تفعيل بوابة النظام بعد من قبل المسؤول.',
  workspaceNotConfiguredAdmin: 'انتقل إلى قسم «الخزنة والأمان» لإعداد رابط البروكسي أو العنوان الداخلي.',
  workspaceLanNotice: 'وضع الشبكة الداخلية (يعمل داخل شبكة المذخر فقط). الرابط غير موجود في كود الموقع.',
  workspaceLaunchNewTab: 'فتح آمن',
  workspaceReload: 'تحديث',
  workspaceFullscreen: 'ملء الشاشة',
  workspaceExitFullscreen: 'إنهاء ملء الشاشة',
  workspaceHidePreview: 'إخفاء النافذة',
  workspaceShowPreview: 'فتح داخل التطبيق',
  workspaceSecurityNote: 'يتم تسجيل كل دخول وفتح للنظام باسمك ووقتك في سجل المراقبة.',
  workspaceDirectOpenConfirm: 'هل تريد فتح البوابة الداخلية؟',
  workspaceDirectOpenWarning: 'هذا الوضع يعمل فقط داخل شبكة Wi-Fi الخاصة بالمذخر ويتم تسجيله في سجل المراقبة.',
  workspaceSessionActive: 'الجلسة الآمنة نشطة',
  usersTitle: 'إدارة المستخدمين و ١٠ أدوار',
  usersSubtitle: 'إضافة، تعديل الدور والصلاحيات، الحظر الفوري، وطرد الجلسات.',
  addUserBtn: 'إضافة مستخدم',
  editUserTitle: 'تعديل مستخدم',
  createUserTitle: 'إنشاء مستخدم جديد',
  fullNameLabel: 'الاسم الكامل',
  usernameLabel: 'اسم المستخدم',
  usernameHint: 'أحرف إنجليزية وأرقام فقط (مثال: ahmed1)',
  phoneLabel: 'رقم الهاتف (اختياري)',
  noteLabel: 'ملاحظة (اختياري)',
  roleLabel: 'دور الموظف (١٠ أدوار)',
  shiftLabel: 'وقت الدوام (اختياري)',
  shiftOptional: 'اتركه فارغاً للدخول ٢٤ ساعة',
  shiftFrom: 'من الساعة',
  shiftTo: 'إلى الساعة',
  blockUser: 'حظر',
  unblockUser: 'إلغاء الحظر',
  blockReasonPrompt: 'سبب الحظر (اختياري):',
  kickSession: 'إنهاء الجلسة',
  deleteUser: 'حذف السجل',
  deleteUserConfirm: 'هل تريد إزالة هذا المستخدم من القائمة؟',
  resetRolePerms: 'إعادة لصلاحيات الدور الافتراضية',
  customPermsTitle: 'الصلاحيات التفصيلية',
  lastLogin: 'آخر دخول',
  neverLoggedIn: 'لم يدخل بعد',
  onlineNow: 'متصل الآن',
  editBtn: 'تعديل',
  filterRole: 'تصفية الدور',
  totalStaff: 'مستخدم',
  userCreatedOk: 'تم إنشاء المستخدم بنجاح.',
  userUpdatedOk: 'تم تحديث بيانات المستخدم.',
  permCanLaunchWorkspace: 'فتح نظام الكاشير',
  permCanEmbeddedView: 'العرض داخل بوابة البروكسي',
  permCanSales: 'المبيعات والفواتير',
  permCanInventory: 'إدارة المخزن والكميات',
  permCanPurchasing: 'المشتريات والموردون',
  permCanFinance: 'المحاسبة والمالية',
  permCanReports: 'عرض التقارير',
  permCanExport: 'الطباعة والتصدير',
  permCanViewAudit: 'عرض سجل المراقبة',
  permCanManageSessions: 'إدارة الجلسات النشطة',
  roleRootAdmin: 'المسؤول الرئيسي',
  roleSuperManager: '١. المدير العام',
  roleSuperManagerDesc: 'جميع الصلاحيات الإدارية والرقابية دون تعديل خزنة المسؤول.',
  roleBranchManager: '٢. مدير الفرع',
  roleBranchManagerDesc: 'المبيعات، المخزن، المالية، التقارير وسجل المراقبة.',
  roleSeniorCashier: '٣. الكاشير الرئيسي',
  roleSeniorCashierDesc: 'الكاشير، المبيعات، المخزن، التقارير والتصدير.',
  roleCashier: '٤. كاشير',
  roleCashierDesc: 'المبيعات وإصدار الفواتير فقط.',
  roleWarehouseKeeper: '٥. أمين المخزن',
  roleWarehouseKeeperDesc: 'المخزن، المشتريات، الصلاحية والتقارير.',
  roleSalesRep: '٦. مندوب مبيعات',
  roleSalesRepDesc: 'المبيعات ومعاينة توفر المواد.',
  roleAccountant: '٧. محاسب',
  roleAccountantDesc: 'المالية، المشتريات، التقارير والطباعة.',
  roleAuditor: '٨. مدقق / مراقب',
  roleAuditorDesc: 'عرض القراءة فقط للبيانات والمالية وسجل المراقبة.',
  roleDataEntry: '٩. مدخل بيانات',
  roleDataEntryDesc: 'إدخال المواد والمشتريات بدون مالية أو تصدير.',
  roleViewer: '١٠. مشاهد',
  roleViewerDesc: 'عرض التقارير الأساسية فقط بدون فتح الكاشير.',
  auditTitle: 'سجل المراقبة والجلسات',
  auditSubtitle: 'جميع عمليات الدخول، فتح الكاشير، الحظر والتغييرات.',
  clearOldLogs: 'مسح السجل',
  clearLogsConfirm: 'هل تريد مسح جميع سجلات المراقبة؟',
  activeSessionsTitle: 'الأجهزة النشطة',
  activeSessionsEmpty: 'لا توجد جلسات أخرى نشطة.',
  revokeAllSessions: 'إنهاء جميع الجلسات',
  vaultTitle: 'الخزنة وإعدادات الأمان',
  vaultSubtitle: 'تُحفظ الإعدادات هنا فقط ولا تُكتب أبداً داخل كود الموقع.',
  portalNameLabel: 'اسم البوابة',
  orgNameLabel: 'اسم المذخر / الشركة',
  gatewayModeLabel: 'طريقة ربط النظام',
  modeProxyTitle: 'بروكسي آمن ومخفي (موصى به)',
  modeProxyDesc: 'يخفي الرابط الداخلي بالكامل ويعمل على جميع الأجهزة ومن خارج الشبكة (HTTPS).',
  modeLanTitle: 'دخول داخلي (شبكة المذخر فقط)',
  modeLanDesc: 'يُحفظ العنوان في خزنة قاعدة البيانات ولا يعمل خارج الشبكة المحلية.',
  proxyOriginLabel: 'رابط Cloudflare Worker (HTTPS)',
  proxyOriginHint: 'مثال: https://drugs-gateway.yourname.workers.dev',
  directEndpointLabel: 'العنوان الداخلي للنظام (محمي في الخزنة)',
  directEndpointHint: 'هذا العنوان لا يظهر في الكود المصدري للموقع.',
  allowDirectLanLabel: 'السماح بفتح البوابة الداخلية للمستخدمين المصرّح لهم',
  idleLockLabel: 'قفل تلقائي عند الخمول',
  idleOff: 'معطل',
  idleMinutes: 'دقيقة',
  watermarkLabel: 'إظهار علامة مائية باسم المستخدم فوق الكاشير',
  killSwitchTitle: 'القفل الطارئ للنظام',
  killSwitchDesc: 'إغلاق وصول جميع المستخدمين فوراً بنقرة واحدة (باستثناء المسؤول).',
  lockSystemBtn: 'قفل النظام فوراً',
  unlockSystemBtn: 'إلغاء القفل',
  lockMessageLabel: 'رسالة الإغلاق',
  lockMessagePlaceholder: 'النظام مغلق مؤقتاً للصيانة...',
  saveVaultBtn: 'حفظ إعدادات الخزنة والأمان',
  revealEndpoint: 'إظهار',
  hideEndpoint: 'إخفاء',
  proxyGuideTitle: 'لإخفاء الرابط ١٠٠٪ والعمل على جميع الأجهزة:',
  proxyGuideStep1: '١. انشر cloudflare-worker/drugs-proxy-worker.js وأضف UPSTREAM_ORIGIN كمتغير سري.',
  proxyGuideStep2: '٢. ثبّت Cloudflare Tunnel على جهاز المذخر لربط السيرفر الداخلي بأمان دون فتح منافذ.',
  proxyGuideStep3: '٣. ضع رابط HTTPS الخاص بـ Worker في الحقل أعلاه.',
  rulesHintTitle: 'قواعد قاعدة البيانات',
  rulesHintBody: 'ضع محتوى drugs-database.rules.json في Firebase Console → Realtime Database → Rules ثم اضغط Publish.',
  actLogin: 'تسجيل دخول',
  actLogout: 'تسجيل خروج',
  actIdleLock: 'قفل الخمول',
  actWorkspaceOpen: 'فتح نظام الكاشير',
  actWorkspaceBlocked: 'محاولة غير مصرّح بها',
  actUserCreate: 'إنشاء مستخدم',
  actUserUpdate: 'تعديل مستخدم',
  actUserBlock: 'حظر مستخدم',
  actUserUnblock: 'إلغاء حظر',
  actUserDelete: 'حذف مستخدم',
  actSessionKick: 'إنهاء جلسة',
  actVaultUpdate: 'تحديث الخزنة',
  actSystemLock: 'قفل طارئ',
  actSystemUnlock: 'فتح النظام',
  actAnnouncementPost: 'نشر تنبيه',
  actAnnouncementDelete: 'حذف تنبيه',
  enabledText: 'مفعّل',
  disabledText: 'معطّل',
};

const en: DrugsStrings = {
  brand: 'Ayoubi Drugs',
  portalSubtitle: 'Protected Pharmacy Depot Gateway',
  loginHeading: 'Secure Sign In',
  loginSub: 'Access is restricted to authorized accounts only.',
  loginIdLabel: 'Username or Email',
  loginIdPlaceholder: 'username or email',
  passwordLabel: 'Password',
  passwordPlaceholder: '••••••••',
  signInBtn: 'Sign In',
  signingIn: 'Verifying...',
  signInGoogle: 'Continue with Google',
  forgotPassword: 'Forgot password?',
  resetSent: 'Password reset email sent.',
  showPassword: 'Show',
  hidePassword: 'Hide',
  signOut: 'Sign Out',
  installApp: 'Install App',
  iosInstallTitle: 'Install on iPhone / iPad',
  iosInstallStep1: '1. Tap the Share button in Safari.',
  iosInstallStep2: '2. Scroll and tap Add to Home Screen.',
  close: 'Close',
  cancel: 'Cancel',
  save: 'Save',
  saving: 'Saving...',
  saved: 'Saved',
  delete: 'Delete',
  confirm: 'Confirm',
  searchPlaceholder: 'Search by name, username, or role...',
  allFilter: 'All',
  activeLabel: 'Active',
  blockedLabel: 'Blocked',
  noData: 'No records found',
  loading: 'Loading...',
  lightMode: 'Light Mode',
  darkMode: 'Dark Mode',
  errInvalidCreds: 'Invalid username or password.',
  errTooManyAttempts: 'Too many failed attempts. Please wait briefly.',
  errBlockedAccount: 'This account is blocked. Contact the administrator.',
  errNotAuthorized: 'This account is not authorized to access this portal.',
  errSystemLocked: 'The portal is temporarily locked by the administrator.',
  errShiftClosed: 'You are outside your assigned shift hours.',
  errForcedLogout: 'Your account was suspended or your session was revoked.',
  errIdleLocked: 'Session locked automatically due to inactivity.',
  errGeneric: 'Something went wrong. Please try again.',
  cooldownWait: 'Wait',
  navPortal: 'Overview',
  navWorkspace: 'Cashier System',
  navUsers: 'Users',
  navAudit: 'Audit Log',
  navVault: 'Vault & Security',
  welcomePrefix: 'Welcome,',
  yourRole: 'Your Role',
  securityStatus: 'Security Status',
  protectedLabel: 'Protected',
  lockedLabel: 'Locked',
  openSystemBtn: 'Open Cashier System',
  openSystemDesc: 'Launch the protected pharmacy depot workspace according to your role.',
  noLaunchPerm: 'Your role does not have permission to launch the cashier system.',
  permissionsTitle: 'Your Permissions',
  announcementsTitle: 'Announcements',
  announcementsEmpty: 'No announcements yet.',
  addAnnouncement: 'Post Notice',
  announcementTitleLabel: 'Title',
  announcementBodyLabel: 'Message',
  quickStatsUsers: 'Total Users',
  quickStatsActive: 'Active',
  quickStatsBlocked: 'Blocked',
  quickStatsSessions: 'Active Sessions',
  workspaceTitle: 'Depot Cashier Workspace',
  workspaceProxyHint: 'Traffic routes through a masked HTTPS gateway — internal addresses stay hidden.',
  workspaceNotConfigured: 'The gateway has not been configured by the administrator yet.',
  workspaceNotConfiguredAdmin: 'Open Vault & Security to configure your masked proxy Worker or internal endpoint.',
  workspaceLanNotice: 'Internal network mode (pharmacy Wi-Fi only). The endpoint is never embedded in client source code.',
  workspaceLaunchNewTab: 'Open Securely',
  workspaceReload: 'Reload',
  workspaceFullscreen: 'Fullscreen',
  workspaceExitFullscreen: 'Exit Fullscreen',
  workspaceHidePreview: 'Close Frame',
  workspaceShowPreview: 'Open Inside App',
  workspaceSecurityNote: 'Every workspace launch is recorded with your account and timestamp.',
  workspaceDirectOpenConfirm: 'Open internal gateway?',
  workspaceDirectOpenWarning: 'Only reachable on the pharmacy LAN and logged in the audit trail.',
  workspaceSessionActive: 'Protected session active',
  usersTitle: 'User Management & 10 Roles',
  usersSubtitle: 'Create accounts, assign roles, fine-tune permissions, block instantly, or revoke sessions.',
  addUserBtn: 'Add User',
  editUserTitle: 'Edit User',
  createUserTitle: 'Create New User',
  fullNameLabel: 'Full Name',
  usernameLabel: 'Username',
  usernameHint: 'English letters and digits only (e.g. ahmed1)',
  phoneLabel: 'Phone (optional)',
  noteLabel: 'Note (optional)',
  roleLabel: 'Role (10 Roles)',
  shiftLabel: 'Shift Window (optional)',
  shiftOptional: 'Leave blank for 24/7 access',
  shiftFrom: 'From Hour',
  shiftTo: 'To Hour',
  blockUser: 'Block',
  unblockUser: 'Unblock',
  blockReasonPrompt: 'Reason for blocking (optional):',
  kickSession: 'Revoke Session',
  deleteUser: 'Delete Record',
  deleteUserConfirm: 'Remove this user record and revoke access?',
  resetRolePerms: 'Reset to Role Defaults',
  customPermsTitle: 'Granular Permissions',
  lastLogin: 'Last Sign In',
  neverLoggedIn: 'Never signed in',
  onlineNow: 'Online',
  editBtn: 'Edit',
  filterRole: 'Role Filter',
  totalStaff: 'users',
  userCreatedOk: 'User account created successfully.',
  userUpdatedOk: 'User profile updated.',
  permCanLaunchWorkspace: 'Launch Cashier System',
  permCanEmbeddedView: 'Embedded Masked Proxy View',
  permCanSales: 'Sales & Invoicing (POS)',
  permCanInventory: 'Inventory & Stock',
  permCanPurchasing: 'Purchasing & Suppliers',
  permCanFinance: 'Accounting & Finance',
  permCanReports: 'View Reports',
  permCanExport: 'Print & Export Data',
  permCanViewAudit: 'View Audit Trail',
  permCanManageSessions: 'Manage Active Sessions',
  roleRootAdmin: 'Root Administrator',
  roleSuperManager: '1. General Manager',
  roleSuperManagerDesc: 'Full operational and audit control without changing Admin vault settings.',
  roleBranchManager: '2. Branch Manager',
  roleBranchManagerDesc: 'Sales, inventory, finance, reports, and audit visibility.',
  roleSeniorCashier: '3. Senior Cashier',
  roleSeniorCashierDesc: 'POS sales, inventory lookup, reports, and export.',
  roleCashier: '4. Cashier',
  roleCashierDesc: 'Point-of-sale billing and invoices only.',
  roleWarehouseKeeper: '5. Warehouse Keeper',
  roleWarehouseKeeperDesc: 'Inventory, purchasing, batches, expiry, and reports.',
  roleSalesRep: '6. Sales Representative',
  roleSalesRepDesc: 'Orders and stock availability access.',
  roleAccountant: '7. Accountant',
  roleAccountantDesc: 'Finance, purchasing, reports, and export.',
  roleAuditor: '8. Auditor',
  roleAuditorDesc: 'Read-only access to finance, stock reports, and audit logs.',
  roleDataEntry: '9. Data Entry Clerk',
  roleDataEntryDesc: 'Item and purchase entry without finance or export rights.',
  roleViewer: '10. Viewer',
  roleViewerDesc: 'Read-only summary reports without launching cashier workspace.',
  auditTitle: 'Audit Log & Active Sessions',
  auditSubtitle: 'Track every login, launch, block, role update, and vault change.',
  clearOldLogs: 'Clear Logs',
  clearLogsConfirm: 'Delete all audit log entries?',
  activeSessionsTitle: 'Active Devices',
  activeSessionsEmpty: 'No other active sessions.',
  revokeAllSessions: 'Revoke All',
  vaultTitle: 'Vault & Security Settings',
  vaultSubtitle: 'Connection endpoints are stored safely in the Vault — never hardcoded in frontend source.',
  portalNameLabel: 'Portal Name',
  orgNameLabel: 'Depot / Organization Name',
  gatewayModeLabel: 'Connection Mode',
  modeProxyTitle: 'Masked HTTPS Proxy (Recommended)',
  modeProxyDesc: 'Fully hides internal address and works on every device outside the LAN.',
  modeLanTitle: 'Internal LAN Handoff (Wi-Fi Only)',
  modeLanDesc: 'Endpoint stays in protected database rules and only works inside the depot network.',
  proxyOriginLabel: 'Cloudflare Worker Origin (HTTPS)',
  proxyOriginHint: 'Example: https://drugs-gateway.yourname.workers.dev',
  directEndpointLabel: 'Internal System Endpoint (Vault Protected)',
  directEndpointHint: 'Never exposed in source code or public web pages.',
  allowDirectLanLabel: 'Allow internal handoff for authorized staff',
  idleLockLabel: 'Auto-lock on inactivity',
  idleOff: 'Disabled',
  idleMinutes: 'min',
  watermarkLabel: 'Show user watermark over workspace',
  killSwitchTitle: 'Emergency System Lock',
  killSwitchDesc: 'Immediately lock out all non-admin users with one click.',
  lockSystemBtn: 'Lock System Now',
  unlockSystemBtn: 'Unlock System',
  lockMessageLabel: 'Lock Message',
  lockMessagePlaceholder: 'The system is temporarily paused for maintenance.',
  saveVaultBtn: 'Save Vault Settings',
  revealEndpoint: 'Reveal',
  hideEndpoint: 'Hide',
  proxyGuideTitle: 'To hide the endpoint 100% and access from all devices:',
  proxyGuideStep1: '1. Deploy cloudflare-worker/drugs-proxy-worker.js and store UPSTREAM_ORIGIN as a Worker secret.',
  proxyGuideStep2: '2. Run Cloudflare Tunnel (cloudflared) on the depot host so no router ports are opened.',
  proxyGuideStep3: '3. Paste the HTTPS Worker URL above — the internal address is never revealed.',
  rulesHintTitle: 'Database Security Rules',
  rulesHintBody: 'Publish drugs-database.rules.json inside Firebase Console → Realtime Database → Rules.',
  actLogin: 'Sign In',
  actLogout: 'Sign Out',
  actIdleLock: 'Idle Lock',
  actWorkspaceOpen: 'Workspace Opened',
  actWorkspaceBlocked: 'Access Denied',
  actUserCreate: 'User Created',
  actUserUpdate: 'User Updated',
  actUserBlock: 'User Blocked',
  actUserUnblock: 'User Unblocked',
  actUserDelete: 'User Deleted',
  actSessionKick: 'Session Revoked',
  actVaultUpdate: 'Vault Updated',
  actSystemLock: 'System Locked',
  actSystemUnlock: 'System Unlocked',
  actAnnouncementPost: 'Notice Posted',
  actAnnouncementDelete: 'Notice Deleted',
  enabledText: 'Enabled',
  disabledText: 'Disabled',
};

export const STRINGS: Record<Lang, DrugsStrings> = { ku, ar, en };
