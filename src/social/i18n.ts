import { type LangCode, STORAGE_LOCKED_MESSAGE_KU } from './core/socialCore';

export interface SocialStrings {
  appName: string;
  tagline: string;
  navFeed: string;
  navChats: string;
  navAlerts: string;
  navCalls: string;
  navAdmin: string;
  statusOnline: string;
  statusOfflineSaved: string;
  statusSyncing: string;
  queuedBadge: string;
  quotaLockedMessage: string;
  quotaLockedHint: string;
  storageUsageTitle: string;
  storageRemaining: string;
  composePlaceholder: string;
  publishPost: string;
  addPhotoVideo: string;
  addStory: string;
  storyCaptionPlaceholder: string;
  storiesTitle: string;
  noPostsYet: string;
  like: string;
  comment: string;
  commentsTitle: string;
  writeComment: string;
  share: string;
  report: string;
  delete: string;
  edit: string;
  reply: string;
  save: string;
  cancel: string;
  chatsTitle: string;
  newChatOrGroup: string;
  joinByHandlePlaceholder: string;
  joinAction: string;
  groupKind: string;
  dmKind: string;
  channelKind: string;
  groupTitleLabel: string;
  handleLabel: string;
  createAction: string;
  noChatSelected: string;
  typeMessagePlaceholder: string;
  sendMessage: string;
  recordVoice: string;
  stopVoice: string;
  editedTag: string;
  deletedMessage: string;
  replyingTo: string;
  callOnlineAudio: string;
  callOnlineVideo: string;
  callOfflineDirect: string;
  callOfflineGroup: string;
  incomingCallTitle: string;
  acceptCall: string;
  declineCall: string;
  endCall: string;
  muteMic: string;
  unmuteMic: string;
  toggleCam: string;
  lanBridgeTitle: string;
  lanCreateOffer: string;
  lanPasteOffer: string;
  lanAcceptOffer: string;
  lanPasteAnswer: string;
  lanApplyAnswer: string;
  dialPhone: string;
  walkieTalkieTitle: string;
  walkieRecordBurst: string;
  httpsWarningTitle: string;
  accountTitle: string;
  signInTitle: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  usernamePlaceholder: string;
  displayNamePlaceholder: string;
  phonePlaceholder: string;
  signInBtn: string;
  createProfileBtn: string;
  continueGuestBtn: string;
  signOutBtn: string;
  sqliteLabel: string;
  outboxQueueTitle: string;
  retryNow: string;
  copiedToast: string;
  reportReasonPrompt: string;
  adminQuotaControl: string;
  simulateNearFull: string;
  resetQuotaTest: string;
  toggleManualLock: string;
  openReports: string;
  resolveReport: string;
  contactsDirectory: string;
  startDm: string;
  noResults: string;
  r2NotConfiguredHint: string;
}

const CKB: SocialStrings = {
  appName: 'KUCHAT',
  tagline: 'تۆڕی کۆمەڵایەتی و پەیوەندیی ئۆنڵاین و ئۆفڵاین',
  navFeed: 'سۆشیاڵ',
  navChats: 'چات و گروپ',
  navAlerts: 'ئاگاداری',
  navCalls: 'پەیوەندی',
  navAdmin: 'بەڕێوەبردن',
  statusOnline: 'ئۆنڵاین',
  statusOfflineSaved: 'ئۆفڵاین — لە SQLite پاشەکەوت دەکرێت',
  statusSyncing: 'هاوکاتکردن...',
  queuedBadge: 'لە چاوەڕوانیدا',
  quotaLockedMessage: STORAGE_LOCKED_MESSAGE_KU,
  quotaLockedHint: 'قەبارەی کۆگای R2 گەیشتووەتە 9.90 GB. تەنها نامە و پۆستی تێکست کاردەکەن هەتا بەڕێوەبەر چارەسەری دەکات.',
  storageUsageTitle: 'کۆگای میدیای Cloudflare R2',
  storageRemaining: 'بەردەستە تا قفڵی 9.90 GB',
  composePlaceholder: 'بیرۆکەیەک بنووسە یان @ناو ئاماژە پێبدە...',
  publishPost: 'بڵاوکردنەوە',
  addPhotoVideo: 'وێنە / ڤیدیۆ',
  addStory: 'ستۆری نوێ',
  storyCaptionPlaceholder: 'نووسینی سەر ستۆری...',
  storiesTitle: 'ستۆرییەکان',
  noPostsYet: 'هێشتا هیچ پۆستێک نییە. یەکەم پۆست بنووسە!',
  like: 'لایک',
  comment: 'کۆمێنت',
  commentsTitle: 'کۆمێنتەکان',
  writeComment: 'کۆمێنتێک بنووسە...',
  share: 'شەیر',
  report: 'ڕاپۆرت',
  delete: 'سڕینەوە',
  edit: 'دەستکاری',
  reply: 'وەڵام',
  save: 'پاشەکەوت',
  cancel: 'پاشگەزبوونەوە',
  chatsTitle: 'چات و گروپەکان',
  newChatOrGroup: 'گروپ یان چاتی نوێ',
  joinByHandlePlaceholder: 'گروپ یان کەس بە @username بدۆزەرەوە...',
  joinAction: 'بەشداربوون',
  groupKind: 'گروپچات',
  dmKind: 'چاتی تایبەت',
  channelKind: 'کەناڵ',
  groupTitleLabel: 'ناوی گروپ یان کەناڵ',
  handleLabel: 'ناسنامە (@handle)',
  createAction: 'دروستکردن',
  noChatSelected: 'چاتێک یان گروپێک هەڵبژێرە بۆ دەستپێکردن',
  typeMessagePlaceholder: 'نامەیەک بنووسە... (@ناو بۆ ئاماژە)',
  sendMessage: 'ناردن',
  recordVoice: 'تۆماری دەنگ',
  stopVoice: 'وەستاندن',
  editedTag: 'دەستکاریکراو',
  deletedMessage: 'ئەم نامەیە سڕایەوە',
  replyingTo: 'وەڵام بۆ',
  callOnlineAudio: 'تەلەفۆنی دەنگی ئۆنڵاین',
  callOnlineVideo: 'پەیوەندی ڤیدیۆیی ئۆنڵاین',
  callOfflineDirect: 'تەلەفۆنی ئۆفڵاین',
  callOfflineGroup: 'تەلەفۆنی گروپچاتی ئۆفڵاین',
  incomingCallTitle: 'پەیوەندیی هاتوو',
  acceptCall: 'وەڵامدانەوە',
  declineCall: 'ڕەتکردنەوە',
  endCall: 'داخستنەوە',
  muteMic: 'بێدەنگکردنی مایک',
  unmuteMic: 'کردنەوەی مایک',
  toggleCam: 'گۆڕینی کامێرا',
  lanBridgeTitle: 'پەیوەندی Wi-Fi/LAN بێ ئینتەرنێت (WebRTC)',
  lanCreateOffer: 'دروستکردنی کۆدی پەیوەندی (Offer)',
  lanPasteOffer: 'کۆدی هاتوو لێرە دابنێ',
  lanAcceptOffer: 'وەڵام دروستبکە (Answer)',
  lanPasteAnswer: 'کۆدی وەڵام لێرە دابنێ',
  lanApplyAnswer: 'بەستنەوە',
  dialPhone: 'پەیوەندی ڕاستەوخۆ بە ژمارە (tel:)',
  walkieTalkieTitle: 'تۆماری بێسیم / نامەی دەنگی ئۆفڵاین',
  walkieRecordBurst: 'دەنگ تۆماربکە بۆ ناردن دوای گەڕانەوەی خەت',
  httpsWarningTitle: 'ئاگاداری HTTPS بۆ ئایفۆن و سافاری',
  accountTitle: 'هەژمار و پڕۆفایل',
  signInTitle: 'چوونەژوورەوەی KUCHAT',
  emailPlaceholder: 'ئیمەیڵ (بۆ هەژماری فەرمی)',
  passwordPlaceholder: 'تێپەڕەوشە',
  usernamePlaceholder: 'ناسنامە بە ئینگلیزی (نموونە: amin_rst)',
  displayNamePlaceholder: 'ناوی تەواو',
  phonePlaceholder: 'ژمارەی مۆبایل (بۆ پەیوەندی ئۆفڵاین، نموونە: 0750...)',
  signInBtn: 'چوونەژوورەوە',
  createProfileBtn: 'دروستکردنی پڕۆفایلی KUCHAT',
  continueGuestBtn: 'بەکارهێنانی پڕۆفایلی ناوخۆیی (SQLite)',
  signOutBtn: 'چوونەدەرەوە',
  sqliteLabel: 'داتابەیسی SQLite ناوخۆیی',
  outboxQueueTitle: 'لیستی چاوەڕوانی ناردن (Outbox)',
  retryNow: 'هەوڵدانەوەی هاوکاتکردن',
  copiedToast: 'لینکەکە کۆپی کرا',
  reportReasonPrompt: 'هۆکاری ڕاپۆرتکردن بنووسە:',
  adminQuotaControl: 'کۆنتڕۆڵی کۆگای R2 و قفڵی 9.90 GB',
  simulateNearFull: 'تاقیکردنەوەی گەیشتن بە 9.91 GB',
  resetQuotaTest: 'گەڕاندنەوە بۆ قەبارەی ڕاستەقینە',
  toggleManualLock: 'قفڵی دەستی کۆگا',
  openReports: 'ڕاپۆرتە کراوەکان',
  resolveReport: 'چارەسەرکرا',
  contactsDirectory: 'ئەندامە پاشەکەوتکراوەکان',
  startDm: 'چاتکردن',
  noResults: 'هیچ ئەنجامێک نەدۆزرایەوە',
  r2NotConfiguredHint: 'تێبینی: ناونیشانی Workerـی Cloudflare R2 زیادنەکراوە. میدیا تەنها دوای ڕێکخستنی Worker باردەکرێت.',
};

const AR: SocialStrings = {
  ...CKB,
  appName: 'KUCHAT',
  tagline: 'منصة تواصل اجتماعي ودردشة متصلة وغير متصلة',
  navFeed: 'المنشورات',
  navChats: 'الدردشات',
  navAlerts: 'التنبيهات',
  navCalls: 'المكالمات',
  navAdmin: 'الإدارة',
  statusOnline: 'متصل',
  statusOfflineSaved: 'غير متصل — محفوظ محلياً في SQLite',
  statusSyncing: 'جاري المزامنة...',
  queuedBadge: 'في الانتظار',
  quotaLockedMessage: STORAGE_LOCKED_MESSAGE_KU,
  quotaLockedHint: 'وصل تخزين R2 إلى 9.90 GB. النصوص فقط متاحة حالياً.',
  storageUsageTitle: 'تخزين وسائط Cloudflare R2',
  storageRemaining: 'متاح قبل قفل 9.90 GB',
  composePlaceholder: 'اكتب منشوراً أو استخدم @للاشارة...',
  publishPost: 'نشر',
  addPhotoVideo: 'صورة / فيديو',
  addStory: 'قصة جديدة',
  storyCaptionPlaceholder: 'نص القصة...',
  storiesTitle: 'القصص',
  noPostsYet: 'لا توجد منشورات بعد.',
  like: 'إعجاب',
  comment: 'تعليق',
  commentsTitle: 'التعليقات',
  writeComment: 'اكتب تعليقاً...',
  share: 'مشاركة',
  report: 'إبلاغ',
  delete: 'حذف',
  edit: 'تعديل',
  reply: 'رد',
  save: 'حفظ',
  cancel: 'إلغاء',
  chatsTitle: 'المحادثات والمجموعات',
  newChatOrGroup: 'مجموعة أو محادثة جديدة',
  joinByHandlePlaceholder: 'انضم عبر @username...',
  joinAction: 'انضمام',
  groupKind: 'مجموعة',
  dmKind: 'رسالة خاصة',
  channelKind: 'قناة',
  groupTitleLabel: 'اسم المجموعة',
  handleLabel: 'المعرف (@handle)',
  createAction: 'إنشاء',
  noChatSelected: 'اختر محادثة للبدء',
  typeMessagePlaceholder: 'اكتب رسالة... (@username)',
  sendMessage: 'إرسال',
  recordVoice: 'تسجيل صوت',
  stopVoice: 'إيقاف',
  editedTag: 'معدلة',
  deletedMessage: 'تم حذف هذه الرسالة',
  replyingTo: 'رد على',
  callOnlineAudio: 'مكالمة صوتية أونلاين',
  callOnlineVideo: 'مكالمة فيديو أونلاين',
  callOfflineDirect: 'مكالمة أوفلاين مباشرة',
  callOfflineGroup: 'مكالمة جماعية أوفلاين',
  incomingCallTitle: 'مكالمة واردة',
  acceptCall: 'رد',
  declineCall: 'رفض',
  endCall: 'إنهاء',
  muteMic: 'كتم',
  unmuteMic: 'فتح الميكروفون',
  toggleCam: 'الكاميرا',
  lanBridgeTitle: 'اتصال شبكي محلي بدون إنترنت (WebRTC)',
  dialPhone: 'اتصال هاتفي مباشر (tel:)',
  walkieTalkieTitle: 'وضع اللاسلكي الجماعي أوفلاين',
  httpsWarningTitle: 'توافق HTTPS على آيفون وسفاري',
  accountTitle: 'الحساب والملف الشخصي',
  signInTitle: 'دخول KUCHAT',
  signInBtn: 'تسجيل الدخول',
  createProfileBtn: 'حفظ الملف الشخصي',
  continueGuestBtn: 'متابعة بملف محلي (SQLite)',
  signOutBtn: 'تسجيل الخروج',
  sqliteLabel: 'قاعدة بيانات SQLite المحلية',
  outboxQueueTitle: 'قائمة انتظار المزامنة (Outbox)',
  retryNow: 'مزامنة الآن',
  copiedToast: 'تم نسخ الرابط',
  reportReasonPrompt: 'اكتب سبب الإبلاغ:',
  adminQuotaControl: 'مراقبة سعة R2 وقفل 9.90 GB',
  simulateNearFull: 'محاكاة 9.91 GB',
  resetQuotaTest: 'إعادة للسعة الحقيقية',
  toggleManualLock: 'قفل يدوي للوسائط',
  openReports: 'البلاغات المفتوحة',
  resolveReport: 'تمت المعالجة',
  contactsDirectory: 'جهات الاتصال المحفوظة',
  startDm: 'مراسلة',
  noResults: 'لا توجد نتائج',
  r2NotConfiguredHint: 'ملاحظة: رابط Cloudflare Worker غير مضاف بعد.',
};

const EN: SocialStrings = {
  ...CKB,
  appName: 'KUCHAT',
  tagline: 'Online-First & Offline-Safe Social, Chat & Calling',
  navFeed: 'Feed',
  navChats: 'Chats',
  navAlerts: 'Alerts',
  navCalls: 'Calling',
  navAdmin: 'Admin',
  statusOnline: 'Online',
  statusOfflineSaved: 'Offline — Saved Locally in SQLite',
  statusSyncing: 'Syncing...',
  queuedBadge: 'Queued',
  quotaLockedMessage: STORAGE_LOCKED_MESSAGE_KU,
  quotaLockedHint: 'Cloudflare R2 storage reached 9.90 GB lock threshold. Text messaging & text posts remain active.',
  storageUsageTitle: 'Cloudflare R2 Media Storage',
  storageRemaining: 'Remaining before 9.90 GB lock',
  composePlaceholder: 'Share an update or mention someone with @username...',
  publishPost: 'Publish',
  addPhotoVideo: 'Photo / Video',
  addStory: 'New Story',
  storyCaptionPlaceholder: 'Story caption...',
  storiesTitle: 'Stories',
  noPostsYet: 'No posts cached yet. Write the first post!',
  like: 'Like',
  comment: 'Comment',
  commentsTitle: 'Comments',
  writeComment: 'Write a comment...',
  share: 'Share',
  report: 'Report',
  delete: 'Delete',
  edit: 'Edit',
  reply: 'Reply',
  save: 'Save',
  cancel: 'Cancel',
  chatsTitle: 'Chats & Groups',
  newChatOrGroup: 'New Group / Chat',
  joinByHandlePlaceholder: 'Find or join via @username...',
  joinAction: 'Join',
  groupKind: 'Group Chat',
  dmKind: 'Direct Message',
  channelKind: 'Channel',
  groupTitleLabel: 'Group / Channel Name',
  handleLabel: 'Handle (@name)',
  createAction: 'Create',
  noChatSelected: 'Select a chat or group to start messaging',
  typeMessagePlaceholder: 'Write a message... (@username to mention)',
  sendMessage: 'Send',
  recordVoice: 'Voice Note',
  stopVoice: 'Stop',
  editedTag: 'Edited',
  deletedMessage: 'Message deleted',
  replyingTo: 'Replying to',
  callOnlineAudio: 'Online Voice Call',
  callOnlineVideo: 'Online Video Call',
  callOfflineDirect: 'Offline Direct Call',
  callOfflineGroup: 'Offline Group Call',
  incomingCallTitle: 'Incoming Call',
  acceptCall: 'Answer',
  declineCall: 'Decline',
  endCall: 'Hang Up',
  muteMic: 'Mute',
  unmuteMic: 'Unmute',
  toggleCam: 'Camera',
  lanBridgeTitle: 'Zero-Internet LAN WebRTC Peer Bridge',
  lanCreateOffer: 'Generate Offer Code',
  lanPasteOffer: 'Paste incoming Offer code',
  lanAcceptOffer: 'Generate Answer Code',
  lanPasteAnswer: 'Paste returned Answer code',
  lanApplyAnswer: 'Connect Peer',
  dialPhone: 'Native Phone Dialer (tel:)',
  walkieTalkieTitle: 'Offline Group Walkie-Talkie Burst Queue',
  walkieRecordBurst: 'Record voice burst (auto-syncs when online)',
  httpsWarningTitle: 'iOS Safari / HTTPS Audio Notice',
  accountTitle: 'Account & Profile',
  signInTitle: 'Sign in to KUCHAT',
  emailPlaceholder: 'Email (Firebase Admin / Account)',
  passwordPlaceholder: 'Password',
  usernamePlaceholder: 'Handle (e.g. amin_rst)',
  displayNamePlaceholder: 'Display Name',
  phonePlaceholder: 'Phone for offline calls (e.g. +964...)',
  signInBtn: 'Sign In',
  createProfileBtn: 'Save Profile',
  continueGuestBtn: 'Use Local SQLite Profile',
  signOutBtn: 'Sign Out',
  sqliteLabel: 'Local SQLite Database',
  outboxQueueTitle: 'Offline Outbox Queue',
  retryNow: 'Sync Now',
  copiedToast: 'Link copied to clipboard',
  reportReasonPrompt: 'Enter report reason:',
  adminQuotaControl: 'R2 Storage Quota & 9.90 GB Hard Lock',
  simulateNearFull: 'Test 9.91 GB Lock',
  resetQuotaTest: 'Reset to Real R2 Bytes',
  toggleManualLock: 'Manual Lock Toggle',
  openReports: 'Open Moderation Reports',
  resolveReport: 'Resolve',
  contactsDirectory: 'Cached Contacts',
  startDm: 'Message',
  noResults: 'No matching entries found',
  r2NotConfiguredHint: 'Note: Cloudflare R2 Presign Worker URL is not configured yet. Configure VITE_R2_PRESIGN_WORKER_URL for media uploads.',
};

export function getSocialStrings(lang: LangCode): SocialStrings {
  if (lang === 'ar') return AR;
  if (lang === 'en') return EN;
  return CKB;
}
