/* ==========================================================================
   Hisaby Wallet (com.my.fvipwallet) — Modern Web Migration
   Target URL: https://ayoubi.site/hisaby/
   Preserves exact Sketchware Pro Firebase RTDB schema:
     - andam/{uid}           -> { uid, band, name, number, para, kamkrdn, zyadkrn, key, PIN }
     - casher/{key}          -> { key, uid, name, para, wasf, tarex, color }
     - dollar/dollar         -> { dollar }
     - challeng/{key}        -> { key, uid, uidchallenger, name, para, paraall }
     - zyadkraw/{key}        -> { uid, para, name, nama, color, tarex }
     - zyadkraw2/{uid}       -> { uid, name, nama }
     - daxela/{uid}          -> { key, uid, name, para, wasf, tarex, color }
     - qst/{keyOrUid}        -> { key, uid, name, para, wasf, tarex, color }
     - coygshti              -> { para }
     - notify                -> { version, title, message, link }
   ========================================================================== */

(function () {
  'use strict';

  /**
   * IMPORTANT:
   * Paste the Firebase Web config for your separate `com.my.fvipwallet` project here
   * (from google-services.json / Firebase Console -> Project Settings -> Web App).
   * Until populated, the app runs seamlessly in offline Local Wallet mode so you can
   * test every screen immediately without touching the main site's Firebase database.
   */
  const HISABY_FIREBASE_CONFIG = {
    apiKey: '',
    authDomain: '',
    databaseURL: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
  };

  const HAS_FIREBASE_CONFIG = Boolean(
    HISABY_FIREBASE_CONFIG.apiKey &&
      HISABY_FIREBASE_CONFIG.databaseURL &&
      HISABY_FIREBASE_CONFIG.projectId &&
      typeof window.firebase !== 'undefined'
  );

  // ---------- STORAGE KEYS ----------
  const LS_LANG = 'hisaby_lang_v1';
  const LS_THEME = 'hisaby_theme_v1';
  const LS_HIDE_BAL = 'hisaby_hide_bal_v1';
  const LS_LOCAL_DB = 'hisaby_local_db_v1';

  // ---------- EXACT RTDB TYPE VALUES FROM SKETCHWARE ----------
  const TX_ADD = 'مضاف';
  const TX_WITHDRAW = 'سحب';
  const TX_PAY = 'دفع';
  const TX_TRANSFER = 'تحويل';

  // ---------- I18N DICTIONARY ----------
  const I18N = {
    ckb: {
      dir: 'rtl',
      brand: 'حسابی',
      subtitle: 'واڵێت و ژمێریاری',
      loading: 'بارکردنی واڵێت...',
      navOverview: 'سەرەکی',
      navRequests: 'داواکاری',
      navSavings: 'دەخیلە و قیست',
      navRate: 'دۆلار و کۆین',
      navTools: 'داشکان و ڕێکخستن',
      signOut: 'چوونەدەرەوە',
      signIn: 'چوونەژوورەوە',
      signUp: 'دروستکردنی هەژمار',
      authHeadline: 'واڵێت و ژمێریارییەکی مۆدێرن، خێرا و بێ هەڵە',
      authDesc:
        'بەڕێوەبردنی باڵانس، زیادکردن و سەحب، گۆڕینی دۆلار، داواکاری حەواڵە، دەخیلە و قیست — لەسەر هەمان داتابەیسی حسابی.',
      authMetric1: '100% ڕاستەوخۆ',
      authMetric1Sub: 'پەیوەندی لەگەڵ Firebase',
      authMetric2: 'چاککراوە',
      authMetric2Sub: 'هەموو هەڵە ژمێریارییەکان',
      email: 'ئیمێڵ',
      password: 'وشەی نهێنی',
      fullName: 'ناوی تەواو',
      enterLocalMode: 'تاقیکردنەوە وەک میوان (ناوخۆیی)',
      forgotPassword: 'وشەی نهێنیت لەبیرچووە؟',
      resetBtn: 'ناردنی لینکی گۆڕین',
      resetSent: 'ئیمێڵی گۆڕینی وشەی نهێنی نێردرا ✓',
      resetLocalNotice: 'گۆڕینی وشەی نهێنی لە دۆخی ڕاستەوخۆی Firebase کاردەکات. بۆ تاقیکردنەوە، هەژماری ناوخۆیی نوێ دروستبکە یان وەک میوان بچۆژوورەوە.',
      resetCooldown: 'چاوەڕێبە',
      backToLogin: 'گەڕانەوە بۆ چوونەژوورەوە',
      authNeedFields: 'تکایە ئیمێڵ و وشەی نهێنی بنووسە',
      authBadEmail: 'تکایە ئیمێڵێکی دروست بنووسە',
      authBadPass: 'وشەی نهێنی دەبێت لانیکەم 6 پیت بێت',
      authWrongCreds: 'ئیمێڵ یان وشەی نهێنی هەڵەیە',
      authEmailExists: 'ئەم ئیمێڵە پێشتر تۆمارکراوە',
      authWelcome: 'بەخێربێیت بۆ حسابی ✓',
      authCreated: 'هەژمارەکەت بە سەرکەوتوویی دروستکرا ✓',
      authOffline: 'پەیوەندی ئینتەرنێت نییە — کاردەکات بە دۆخی ناوخۆیی',
      updateAvailable: 'وەشانی نوێ بەردەستە',
      updateBtn: 'نوێکردنەوە',
      dismissBtn: 'داخستن',
      localModeBadge: 'دۆخی ناوخۆیی (چاوەڕێی کلیلەکانی Firebaseـی fvipwallet)',
      liveModeBadge: 'پەیوەستە بە داتابەیسی Firebase',
      balanceLabel: 'باڵانسی بەردەست (دینار)',
      usdEquivalent: 'بەها بە دۆلار',
      exchangeRate: 'نرخی دۆلار',
      kpiAdded: 'کۆی زیادکراو',
      kpiWithdrawn: 'کۆی سەحب و پارەدان',
      kpiUsd: 'بەهای دۆلار',
      kpiPending: 'داواکارییەکان',
      cashflowTitle: 'ڕەوتی پارە (نوێترین مامەڵەکان)',
      noChartData: 'هێشتا هیچ مامەڵەیەک نییە بۆ وێنەی گراف',
      newTxTitle: 'تۆمارکردنی مامەڵەی نوێ',
      personName: 'ناوی کەس / کڕیار',
      personPlaceholder: 'بۆ نموونە: ئەحمەد عەلی',
      amount: 'بڕی پارە (د.ع)',
      amountPlaceholder: '25000',
      description: 'تێبینی / وەسف',
      descPlaceholder: 'بۆ نموونە: پارەی کاڵا یان قەرز',
      btnAdd: 'زیادکردن',
      btnWithdraw: 'سەحب',
      btnPay: 'پارەدان',
      historyTitle: 'مێژووی مامەڵەکان',
      searchPlaceholder: 'گەڕان بەدوای ناو، تێبینی یان بڕ...',
      filterAll: 'هەمووی',
      colName: 'کەس / تێبینی',
      colType: 'جۆر',
      colDate: 'بەروار و کات',
      colAmount: 'بڕی پارە',
      colAction: 'کردار',
      emptyHistoryTitle: 'هیچ مامەڵەیەک نەدۆزرایەوە',
      emptyHistorySub: 'لە فۆرمی لاوەکی یەکەم مامەڵەی خۆت تۆمار بکە.',
      print: 'چاپکردن',
      exportCsv: 'CSV',
      deleteTitle: 'سڕینەوەی مامەڵە',
      deleteMsg: 'دڵنیایت لە سڕینەوەی ئەم مامەڵەیە؟ باڵانس و کۆی گشتی بە شێوەی ئۆتۆماتیکی ڕاست دەکرێنەوە.',
      confirmDelete: 'بەڵێ، بیسڕەوە',
      cancel: 'پاشگەزبوونەوە',
      accept: 'قبوڵکردن',
      reject: 'ڕەتکردنەوە',
      pendingBanner: 'داواکاری حەواڵەت هەیە',
      requestsTitle: 'داواکارییەکانی پارە (Challenge)',
      transfersTitle: 'مێژووی حەواڵەکان (Zyadkraw)',
      noRequests: 'هیچ داواکارییەکی چاوەڕوانکراو نییە.',
      noTransfers: 'هێشتا هیچ حەواڵەیەک تۆمار نەکراوە.',
      sendRequestTitle: 'دروستکردنی داواکاری تاقیکردنەوە / نوێ',
      recipientUid: 'UIDـی وەرگر',
      sendRequestBtn: 'ناردنی داواکاری',
      receiptTitle: 'حەواڵەکە بە سەرکەوتوویی نێردرا',
      receiptTo: 'بۆ',
      receiptAmount: 'بڕی نێردراو',
      receiptDate: 'بەروار',
      receiptStatus: 'دۆخ',
      receiptDone: 'پەسەندکراو و جێبەجێکرا',
      backToWallet: 'گەڕانەوە بۆ واڵێت',
      savingsTitle: 'دەخیلە (پاشەکەوت)',
      savingsDeposit: 'دانان لە دەخیلە',
      savingsWithdraw: 'دەرهێنان لە دەخیلە',
      aqsatTitle: 'بەڕێوەبردنی قیستەکان',
      aqsatTotal: 'کۆی گشتی قیست',
      aqsatPaid: 'دراوە',
      aqsatRemaining: 'ماوە',
      aqsatAddBtn: 'زیادکردنی قیست',
      aqsatPayBtn: 'وەرگرتنی بڕێک',
      aqsatComplete: 'تەواوکراو',
      aqsatActive: 'بەردەوام',
      rateTitle: 'نرخی دۆلار و گۆڕینەوە (Addcoins)',
      rateCurrent: 'نرخی ئێستای 1 دۆلار بە دینار',
      rateUpdateBtn: 'نوێکردنەوەی نرخ',
      converterTitle: 'گۆڕینەوەی خێرای IQD ↔ USD',
      iqdLabel: 'دینار (IQD)',
      usdLabel: 'دۆلار (USD)',
      quickTopupTitle: 'کۆین و باڵانسی خێرا',
      quickTopupDesc: 'بڕێک بە دۆلار یان دینار بنووسە بۆ زیادکردنی ڕاستەوخۆ بۆ باڵانسەکەت.',
      discountTitle: 'حسابکردنی داشکان (Dashkan)',
      originalPrice: 'نرخی سەرەکی',
      discountPct: 'ڕێژەی داشکان (%)',
      discountAmount: 'بڕی داشکان',
      finalPrice: 'نرخی کۆتایی',
      summaryTitle: 'پوختەی واڵێت',
      txCount: 'ژمارەی مامەڵەکان',
      avgTx: 'تێکڕای مامەڵە',
      netFlow: 'ڕەوتی خاوێن',
      exportJson: 'داگرتنی باکئەپ (JSON)',
      resetLocal: 'سفرکردنەوەی داتای ناوخۆیی',
      toastAdded: 'زیادکردنەکە تۆمارکرا ✓',
      toastWithdrawn: 'سەحبەکە تۆمارکرا ✓',
      toastPaid: 'پارەدانەکە تۆمارکرا ✓',
      toastDeleted: 'مامەڵەکە سڕایەوە و باڵانس ڕاستکرایەوە ✓',
      toastInvalidAmount: 'تکایە بڕێکی دروستی گەورەتر لە سفر بنووسە',
      toastMissingFields: 'تکایە ناو، بڕی پارە و تێبینی پڕبکەرەوە',
      toastRateUpdated: 'نرخی دۆلار نوێکرایەوە ✓',
      toastAccepted: 'داواکارییەکە قبوڵکرا و حەواڵە نێردرا ✓',
      toastRejected: 'داواکارییەکە ڕەتکرایەوە',
      toastNotEnough: 'باڵانسەکەت بەش ناکات بۆ ئەم حەواڵەیە',
      toastReqSent: 'داواکارییەکە نێردرا ✓',
      toastLogoutConfirm: 'دڵنیایت لە چوونەدەرەوە لە هەژمارەکەت؟',
      toastResetConfirm: 'دڵنیایت لە سڕینەوەی هەموو داتای ناوخۆیی؟',
      phoneNumber: 'ژمارەی مۆبایل',
      phonePlaceholder: '0750xxxxxxx',
      walletPin: 'کۆدی نهێنی واڵێت (PIN)',
      pinPlaceholder: 'نموونە: 1234',
      pinTitle: 'قفڵی واڵێت (PIN)',
      pinDesc: 'کۆدی نهێنی هەژمارەکەت بنووسە بۆ کردنەوەی حسابی',
      pinUnlockBtn: 'کردنەوەی واڵێت',
      pinWrong: 'کۆدی نهێنی (PIN) هەڵەیە',
      pinUnlocked: 'واڵێتەکە کرایەوە ✓',
      pinSaveBtn: 'پاشەکەوتکردنی PIN',
      pinSaved: 'کۆدی نهێنی نوێکرایەوە ✓',
      pinLockNow: 'قفڵکردنی واڵێت ئێستا',
      pinNotSet: 'هیچ کۆدێک دانەنراوە',
      accountStoppedTitle: 'هەژمارەکەت ڕاگیراوە',
      accountStoppedDesc: 'ئەم هەژمارە لە ئێستادا ناچالاککراوە. تکایە پەیوەندی بە بەڕێوەبەرەوە بکە.',
      contactAdmin: 'پەیوەندی بە تێلێگرام',
      yearFilterAll: 'هەموو ساڵەکان',
      membersTitle: 'لیستی ئەندامان و حەواڵە (Addcoins)',
      membersSearchPlaceholder: 'گەڕان بە ناو یان ژمارە...',
      selectMemberHint: 'ئەندامێک هەڵبژێرە بۆ ناردن، سەحب یان داواکردنی پارە',
      selectedMember: 'ئەندامی هەڵبژێردراو',
      sendTransferBtn: 'ناردنی پارە (تحويل)',
      withdrawMemberBtn: 'سەحب لە ئەندام',
      transferNote: 'تێبینی حەواڵە',
      transferSearchPlaceholder: 'گەڕان بە ناو یان بەروار...',
      copyUid: 'کۆپیکردنی UID',
      copyDate: 'کۆپی',
      copiedToast: 'کۆپیکرا ✓',
      transferSentOk: 'حەواڵەکە بە سەرکەوتوویی نێردرا ✓',
      memberWithdrawOk: 'سەحبەکە لە هەژماری ئەندام ئەنجامدرا ✓',
      memberZeroBal: 'باڵانسی ئەم ئەندامە سفرە یان بەش ناکات',
      qstAddBtn: 'زیادکردن بۆ قیست (دفع)',
      qstSubBtn: 'کەمکردنەوە لە قیست',
      qstBalanceLabel: 'کۆی قیستی تۆمارکراو (Qst)',
      qstGlobalLabel: 'کۆی گشتی (Coygshti)',
      daxelaSetHint: 'باڵانسی دەخیلە ڕاستەوخۆ لە گرێی daxela/{uid} دەپارێزرێت',
      clearBtn: 'سڕینەوە',
      profileTitle: 'زانیاری هەژمار و پشتگیری',
      profileStatus: 'دۆخی هەژمار',
      profileActive: 'چالاک',
      developerLabel: 'گەشەپێدەر',
      footerText: 'حسابی · واڵێت و ژمێریاری',
      light: 'ڕووناک',
      dark: 'تاریک',
      showBal: 'پیشاندان',
      hideBal: 'شاردنەوە',
    },
    ar: {
      dir: 'rtl',
      brand: 'حسابي',
      subtitle: 'المحفظة والمحاسبة',
      loading: 'جاري تحميل المحفظة...',
      navOverview: 'الرئيسية',
      navRequests: 'الطلبات',
      navSavings: 'الادخار والأقساط',
      navRate: 'الدولار والرصيد',
      navTools: 'الخصم والإعدادات',
      signOut: 'تسجيل الخروج',
      signIn: 'تسجيل الدخول',
      signUp: 'إنشاء حساب',
      authHeadline: 'محفظة ومحاسبة عصرية، سريعة وخالية من الأخطاء',
      authDesc: 'إدارة الرصيد، الإيداع والسحب، سعر الصرف، طلبات التحويل، الحصالة والأقساط على نفس قاعدة بيانات حسابي.',
      authMetric1: 'مباشر 100%',
      authMetric1Sub: 'متوافق مع Firebase',
      authMetric2: 'مُصحّح بالكامل',
      authMetric2Sub: 'إصلاح أخطاء الحساب السابقة',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      fullName: 'الاسم الكامل',
      enterLocalMode: 'الدخول كضيف (محلي)',
      forgotPassword: 'نسيت كلمة المرور؟',
      resetBtn: 'إرسال رابط إعادة التعيين',
      resetSent: 'تم إرسال رابط إعادة التعيين ✓',
      resetLocalNotice: 'إعادة تعيين كلمة المرور تعمل مع Firebase المباشر. للتجربة يمكنك إنشاء حساب محلي أو الدخول كضيف.',
      resetCooldown: 'انتظر',
      backToLogin: 'العودة لتسجيل الدخول',
      authNeedFields: 'يرجى إدخال البريد الإلكتروني وكلمة المرور',
      authBadEmail: 'يرجى إدخال بريد إلكتروني صحيح',
      authBadPass: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل',
      authWrongCreds: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
      authEmailExists: 'هذا البريد الإلكتروني مسجل مسبقاً',
      authWelcome: 'مرحباً بك في حسابي ✓',
      authCreated: 'تم إنشاء حسابك بنجاح ✓',
      authOffline: 'لا يوجد اتصال بالإنترنت — وضع محلي',
      updateAvailable: 'يتوفر تحديث جديد',
      updateBtn: 'تحديث',
      dismissBtn: 'لاحقاً',
      localModeBadge: 'الوضع المحلي (بانتظار مفاتيح Firebase لمشروع fvipwallet)',
      liveModeBadge: 'متصل بقاعدة بيانات Firebase',
      balanceLabel: 'الرصيد المتاح (دينار)',
      usdEquivalent: 'المعادل بالدولار',
      exchangeRate: 'سعر الصرف',
      kpiAdded: 'إجمالي المضاف',
      kpiWithdrawn: 'إجمالي السحب والدفع',
      kpiUsd: 'القيمة بالدولار',
      kpiPending: 'الطلبات المعلقة',
      cashflowTitle: 'حركة الأموال (أحدث العمليات)',
      noChartData: 'لا توجد عمليات لعرض الرسم البياني',
      newTxTitle: 'إضافة عملية جديدة',
      personName: 'الاسم / العميل',
      personPlaceholder: 'مثال: أحمد علي',
      amount: 'المبلغ (د.ع)',
      amountPlaceholder: '25000',
      description: 'الوصف / الملاحظة',
      descPlaceholder: 'مثال: دفع فاتورة أو سلفة',
      btnAdd: 'إضافة',
      btnWithdraw: 'سحب',
      btnPay: 'دفع',
      historyTitle: 'سجل العمليات',
      searchPlaceholder: 'بحث بالاسم أو الوصف أو المبلغ...',
      filterAll: 'الكل',
      colName: 'الاسم / الوصف',
      colType: 'النوع',
      colDate: 'التاريخ والوقت',
      colAmount: 'المبلغ',
      colAction: 'إجراء',
      emptyHistoryTitle: 'لا توجد عمليات مطابقة',
      emptyHistorySub: 'أضف أول عملية من النموذج الجانبي.',
      print: 'طباعة',
      exportCsv: 'CSV',
      deleteTitle: 'حذف العملية',
      deleteMsg: 'هل أنت متأكد من حذف هذه العملية؟ سيتم تعديل الرصيد والمجاميع تلقائياً.',
      confirmDelete: 'نعم، احذف',
      cancel: 'إلغاء',
      accept: 'قبول',
      reject: 'رفض',
      pendingBanner: 'لديك طلب تحويل معلق',
      requestsTitle: 'طلبات المال (Challenge)',
      transfersTitle: 'سجل التحويلات (Zyadkraw)',
      noRequests: 'لا توجد طلبات معلقة حالياً.',
      noTransfers: 'لا توجد تحويلات مسجلة بعد.',
      sendRequestTitle: 'إنشاء طلب جديد / تجريبي',
      recipientUid: 'معرف المستلم (UID)',
      sendRequestBtn: 'إرسال الطلب',
      receiptTitle: 'تم إرسال التحويل بنجاح',
      receiptTo: 'إلى',
      receiptAmount: 'المبلغ المرسل',
      receiptDate: 'التاريخ',
      receiptStatus: 'الحالة',
      receiptDone: 'مقبول ومنفذ',
      backToWallet: 'العودة إلى المحفظة',
      savingsTitle: 'الحصالة (الادخار)',
      savingsDeposit: 'إيداع بالحصالة',
      savingsWithdraw: 'سحب من الحصالة',
      aqsatTitle: 'إدارة الأقساط',
      aqsatTotal: 'إجمالي القسط',
      aqsatPaid: 'المدفوع',
      aqsatRemaining: 'المتبقي',
      aqsatAddBtn: 'إضافة قسط',
      aqsatPayBtn: 'تسديد دفعة',
      aqsatComplete: 'مكتمل',
      aqsatActive: 'نشط',
      rateTitle: 'سعر الدولار والرصيد (Addcoins)',
      rateCurrent: 'سعر 1 دولار بالدينار',
      rateUpdateBtn: 'تحديث السعر',
      converterTitle: 'محول سريع IQD ↔ USD',
      iqdLabel: 'دينار (IQD)',
      usdLabel: 'دولار (USD)',
      quickTopupTitle: 'شحن رصيد سريع',
      quickTopupDesc: 'أدخل مبلغاً لإضافته مباشرة إلى محفظتك.',
      discountTitle: 'حاسبة الخصم (Dashkan)',
      originalPrice: 'السعر الأصلي',
      discountPct: 'نسبة الخصم (%)',
      discountAmount: 'قيمة الخصم',
      finalPrice: 'السعر النهائي',
      summaryTitle: 'ملخص المحفظة',
      txCount: 'عدد العمليات',
      avgTx: 'متوسط العملية',
      netFlow: 'صافي الحركة',
      exportJson: 'نسخة احتياطية (JSON)',
      resetLocal: 'إعادة ضبط البيانات المحلية',
      toastAdded: 'تمت الإضافة بنجاح ✓',
      toastWithdrawn: 'تم السحب بنجاح ✓',
      toastPaid: 'تم الدفع بنجاح ✓',
      toastDeleted: 'تم حذف العملية وتصحيح الرصيد ✓',
      toastInvalidAmount: 'يرجى إدخال مبلغ صحيح أكبر من صفر',
      toastMissingFields: 'يرجى ملء الاسم والمبلغ والوصف',
      toastRateUpdated: 'تم تحديث سعر الصرف ✓',
      toastAccepted: 'تم قبول الطلب وإرسال المبلغ ✓',
      toastRejected: 'تم رفض الطلب',
      toastNotEnough: 'رصيدك لا يكفي لإتمام هذا التحويل',
      toastReqSent: 'تم إرسال الطلب ✓',
      toastLogoutConfirm: 'هل تريد تسجيل الخروج؟',
      toastResetConfirm: 'هل أنت متأكد من مسح جميع البيانات المحلية؟',
      phoneNumber: 'رقم الهاتف',
      phonePlaceholder: '0750xxxxxxx',
      walletPin: 'رمز PIN للمحفظة',
      pinPlaceholder: 'مثال: 1234',
      pinTitle: 'قفل المحفظة (PIN)',
      pinDesc: 'اكتب الرمز السري لحسابك لفتح المحفظة',
      pinUnlockBtn: 'فتح المحفظة',
      pinWrong: 'رمز PIN غير صحيح',
      pinUnlocked: 'تم فتح المحفظة ✓',
      pinSaveBtn: 'حفظ رمز PIN',
      pinSaved: 'تم تحديث رمز PIN ✓',
      pinLockNow: 'قفل المحفظة الآن',
      pinNotSet: 'غير مضبوط',
      accountStoppedTitle: 'الحساب موقوف',
      accountStoppedDesc: 'تم إيقاف هذا الحساب مؤقتاً. يرجى التواصل مع الإدارة.',
      contactAdmin: 'تواصل عبر تيليجرام',
      yearFilterAll: 'كل السنوات',
      membersTitle: 'الأعضاء والتحويل (Addcoins)',
      membersSearchPlaceholder: 'بحث بالاسم أو الرقم...',
      selectMemberHint: 'اختر عضواً للتحويل أو السحب أو طلب المال',
      selectedMember: 'العضو المختار',
      sendTransferBtn: 'تحويل المبلغ',
      withdrawMemberBtn: 'سحب من العضو',
      transferNote: 'ملاحظة التحويل',
      transferSearchPlaceholder: 'بحث بالاسم أو التاريخ...',
      copyUid: 'نسخ UID',
      copyDate: 'نسخ',
      copiedToast: 'تم النسخ ✓',
      transferSentOk: 'تم التحويل بنجاح ✓',
      memberWithdrawOk: 'تم السحب من حساب العضو ✓',
      memberZeroBal: 'رصيد العضو صفر أو غير كافٍ',
      qstAddBtn: 'إضافة للقسط (دفع)',
      qstSubBtn: 'خصم من القسط',
      qstBalanceLabel: 'رصيد الأقساط (Qst)',
      qstGlobalLabel: 'المجموع العام (Coygshti)',
      daxelaSetHint: 'يتم حفظ الحصالة مباشرة في daxela/{uid}',
      clearBtn: 'مسح',
      profileTitle: 'معلومات الحساب والدعم',
      profileStatus: 'حالة الحساب',
      profileActive: 'نشط',
      developerLabel: 'المطور',
      footerText: 'حسابي · المحفظة والمحاسبة',
      light: 'فاتح',
      dark: 'داكن',
      showBal: 'إظهار',
      hideBal: 'إخفاء',
    },
    en: {
      dir: 'ltr',
      brand: 'Hisaby',
      subtitle: 'Wallet & Ledger',
      loading: 'Loading wallet...',
      navOverview: 'Overview',
      navRequests: 'Requests',
      navSavings: 'Savings & Plans',
      navRate: 'Rate & Top-Up',
      navTools: 'Discount & Tools',
      signOut: 'Sign Out',
      signIn: 'Sign In',
      signUp: 'Create Account',
      authHeadline: 'Modern, fast, bug-free wallet & ledger',
      authDesc: 'Manage balances, deposits, withdrawals, USD conversion, transfer requests, savings, and installments on the exact Hisaby database schema.',
      authMetric1: '100% Live',
      authMetric1Sub: 'Firebase RTDB ready',
      authMetric2: 'Bug-Fixed',
      authMetric2Sub: 'All legacy math issues resolved',
      email: 'Email',
      password: 'Password',
      fullName: 'Full Name',
      enterLocalMode: 'Enter Local Guest Mode',
      forgotPassword: 'Forgot password?',
      resetBtn: 'Send Reset Link',
      resetSent: 'Password reset email sent ✓',
      resetLocalNotice: 'Password reset emails require live Firebase. For local testing, create a local account or enter guest mode.',
      resetCooldown: 'Wait',
      backToLogin: 'Back to Sign In',
      authNeedFields: 'Please enter both email and password',
      authBadEmail: 'Please enter a valid email address',
      authBadPass: 'Password must be at least 6 characters',
      authWrongCreds: 'Invalid email or password',
      authEmailExists: 'An account with this email already exists',
      authWelcome: 'Welcome back to Hisaby ✓',
      authCreated: 'Account created successfully ✓',
      authOffline: 'Offline — running in local mode',
      updateAvailable: 'Update available',
      updateBtn: 'Update',
      dismissBtn: 'Not now',
      localModeBadge: 'Local Mode (ready for fvipwallet Firebase config)',
      liveModeBadge: 'Connected to Firebase RTDB',
      balanceLabel: 'Available Balance (IQD)',
      usdEquivalent: 'USD Equivalent',
      exchangeRate: 'Exchange Rate',
      kpiAdded: 'Total Added',
      kpiWithdrawn: 'Withdrawn & Paid',
      kpiUsd: 'USD Value',
      kpiPending: 'Pending Requests',
      cashflowTitle: 'Cashflow (Recent Activity)',
      noChartData: 'No transactions yet to plot',
      newTxTitle: 'New Transaction',
      personName: 'Person / Client',
      personPlaceholder: 'e.g. Ahmed Ali',
      amount: 'Amount (IQD)',
      amountPlaceholder: '25000',
      description: 'Description / Note',
      descPlaceholder: 'e.g. Invoice payment or note',
      btnAdd: 'Add',
      btnWithdraw: 'Withdraw',
      btnPay: 'Pay',
      historyTitle: 'Transaction Ledger',
      searchPlaceholder: 'Search name, note, or amount...',
      filterAll: 'All',
      colName: 'Person / Note',
      colType: 'Type',
      colDate: 'Date & Time',
      colAmount: 'Amount',
      colAction: 'Action',
      emptyHistoryTitle: 'No matching transactions',
      emptyHistorySub: 'Add your first entry from the form panel.',
      print: 'Print',
      exportCsv: 'CSV',
      deleteTitle: 'Delete Transaction',
      deleteMsg: 'Delete this transaction? Your balance and totals will be reversed automatically.',
      confirmDelete: 'Yes, Delete',
      cancel: 'Cancel',
      accept: 'Accept',
      reject: 'Reject',
      pendingBanner: 'Pending transfer request',
      requestsTitle: 'Money Requests (Challenge)',
      transfersTitle: 'Transfer History (Zyadkraw)',
      noRequests: 'No pending requests.',
      noTransfers: 'No transfers recorded yet.',
      sendRequestTitle: 'Create Request',
      recipientUid: 'Recipient UID',
      sendRequestBtn: 'Send Request',
      receiptTitle: 'Transfer Sent Successfully',
      receiptTo: 'To',
      receiptAmount: 'Amount Sent',
      receiptDate: 'Date',
      receiptStatus: 'Status',
      receiptDone: 'Approved & Completed',
      backToWallet: 'Back to Wallet',
      savingsTitle: 'Savings Vault (Daxella)',
      savingsDeposit: 'Deposit',
      savingsWithdraw: 'Withdraw',
      aqsatTitle: 'Installment Plans (Aqsat)',
      aqsatTotal: 'Total Plan',
      aqsatPaid: 'Paid',
      aqsatRemaining: 'Remaining',
      aqsatAddBtn: 'Add Plan',
      aqsatPayBtn: 'Record Payment',
      aqsatComplete: 'Completed',
      aqsatActive: 'Active',
      rateTitle: 'USD Rate & Top-Up (Addcoins)',
      rateCurrent: 'IQD per 1 USD',
      rateUpdateBtn: 'Update Rate',
      converterTitle: 'Quick Converter IQD ↔ USD',
      iqdLabel: 'IQD',
      usdLabel: 'USD',
      quickTopupTitle: 'Quick Balance Top-Up',
      quickTopupDesc: 'Enter an amount to deposit directly into your wallet balance.',
      discountTitle: 'Discount Calculator (Dashkan)',
      originalPrice: 'Original Price',
      discountPct: 'Discount (%)',
      discountAmount: 'Discount Amount',
      finalPrice: 'Final Price',
      summaryTitle: 'Wallet Summary',
      txCount: 'Transactions',
      avgTx: 'Average Tx',
      netFlow: 'Net Flow',
      exportJson: 'Backup JSON',
      resetLocal: 'Reset Local Data',
      toastAdded: 'Deposit recorded ✓',
      toastWithdrawn: 'Withdrawal recorded ✓',
      toastPaid: 'Payment recorded ✓',
      toastDeleted: 'Transaction deleted & balance adjusted ✓',
      toastInvalidAmount: 'Enter a valid amount greater than 0',
      toastMissingFields: 'Please fill name, amount, and note',
      toastRateUpdated: 'Exchange rate updated ✓',
      toastAccepted: 'Request accepted & sent ✓',
      toastRejected: 'Request rejected',
      toastNotEnough: 'Insufficient balance for this transfer',
      toastReqSent: 'Request sent ✓',
      toastLogoutConfirm: 'Sign out of your wallet?',
      toastResetConfirm: 'Erase all local wallet data?',
      phoneNumber: 'Phone Number',
      phonePlaceholder: '0750xxxxxxx',
      walletPin: 'Wallet PIN',
      pinPlaceholder: 'e.g. 1234',
      pinTitle: 'Wallet Lock (PIN)',
      pinDesc: 'Enter your wallet PIN to unlock Hisaby',
      pinUnlockBtn: 'Unlock Wallet',
      pinWrong: 'Incorrect PIN',
      pinUnlocked: 'Wallet unlocked ✓',
      pinSaveBtn: 'Save PIN',
      pinSaved: 'PIN updated ✓',
      pinLockNow: 'Lock Wallet Now',
      pinNotSet: 'Not set',
      accountStoppedTitle: 'Account Suspended',
      accountStoppedDesc: 'This account is currently disabled. Please contact support.',
      contactAdmin: 'Contact on Telegram',
      yearFilterAll: 'All Years',
      membersTitle: 'Members & Transfers (Addcoins)',
      membersSearchPlaceholder: 'Search by name or phone...',
      selectMemberHint: 'Select a member to transfer, withdraw, or request money',
      selectedMember: 'Selected Member',
      sendTransferBtn: 'Transfer (تحويل)',
      withdrawMemberBtn: 'Withdraw from Member',
      transferNote: 'Transfer Note',
      transferSearchPlaceholder: 'Search by name or date...',
      copyUid: 'Copy UID',
      copyDate: 'Copy',
      copiedToast: 'Copied ✓',
      transferSentOk: 'Transfer sent successfully ✓',
      memberWithdrawOk: 'Withdrawal recorded for member ✓',
      memberZeroBal: 'Member balance is zero or insufficient',
      qstAddBtn: 'Add to Plan (دفع)',
      qstSubBtn: 'Deduct from Plan',
      qstBalanceLabel: 'Installment Balance (Qst)',
      qstGlobalLabel: 'Global Total (Coygshti)',
      daxelaSetHint: 'Saved directly to daxela/{uid}',
      clearBtn: 'Clear',
      profileTitle: 'Account Profile & Support',
      profileStatus: 'Account Status',
      profileActive: 'Active',
      developerLabel: 'Developer',
      footerText: 'Hisaby · Wallet & Ledger',
      light: 'Light',
      dark: 'Dark',
      showBal: 'Show',
      hideBal: 'Hide',
    },
  };

  // ---------- INLINE SVG ICONS ----------
  const ICON = {
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m2 2 20 20"/><path d="M6.71 6.71C4.14 8.39 2 12 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    printer: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-17.07 7.07 1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
    arrows: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
    piggy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/></svg>',
    dollar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    percent: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
    check: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    user: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  };

  // ---------- SAFE HELPERS ----------
  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseNum(val, fallback) {
    const cleaned = String(val == null ? '' : val).replace(/[^\d.-]/g, '');
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : (fallback || 0);
  }

  function formatIqd(val) {
    const n = Math.round(parseNum(val, 0));
    return n.toLocaleString('en-US');
  }

  function formatUsd(val) {
    const n = parseNum(val, 0);
    if (!Number.isFinite(n)) return '0.00';
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /**
   * Bug fix #1 from HisabyActivity.java:
   * Always compute IQD / dollarRate (never dollarRate / IQD), guarding against divide-by-zero.
   */
  function calcUsdFromIqd(iqd, rate) {
    const r = parseNum(rate, 0);
    if (r <= 0) return 0;
    return parseNum(iqd, 0) / r;
  }

  function nowTarex() {
    const d = new Date();
    const pad = (x) => String(x).padStart(2, '0');
    return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}|${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function parseTarexMs(tarex) {
    const s = String(tarex || '');
    const m = s.match(/^(\d{2})-(\d{2})-(\d{4})\|(\d{2}):(\d{2}):(\d{2})$/);
    if (!m) return 0;
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4]), Number(m[5]), Number(m[6])).getTime() || 0;
  }

  function genId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function readStorage(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {
      // ignore quota errors
    }
  }

  // ---------- LOCAL STORE (for immediate use before fvipwallet keys are pasted) ----------
  function defaultLocalDb() {
    return {
      user: null,
      accounts: {},
      andam: {
        local_wallet_owner: {
          uid: 'local_wallet_owner',
          band: 'Disable',
          name: 'خاوەنی واڵێت',
          number: '',
          para: '0',
          kamkrdn: '0',
          zyadkrn: '0',
          key: 'local_wallet_owner',
          PIN: '',
        },
      },
      dollar: {
        dollar: { dollar: '1500' },
      },
      casher: {},
      challeng: {},
      zyadkraw: {},
      daxela: {},
      qst: {},
      coygshti: { main: { para: '0' } },
    };
  }

  function loadLocalDb() {
    try {
      const raw = localStorage.getItem(LS_LOCAL_DB);
      if (!raw) return defaultLocalDb();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultLocalDb(), parsed || {});
    } catch {
      return defaultLocalDb();
    }
  }

  function saveLocalDb(db) {
    writeStorage(LS_LOCAL_DB, JSON.stringify(db));
  }

  function simplePassDigest(str) {
    let h = 2166136261;
    const s = 'hisaby_v1:' + String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'h_' + (h >>> 0).toString(16);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  }

  function translateAuthError(err) {
    const t = T();
    const code = (err && err.code) || '';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return t.authWrongCreds;
    }
    if (code === 'auth/email-already-in-use') return t.authEmailExists;
    if (code === 'auth/invalid-email') return t.authBadEmail;
    if (code === 'auth/weak-password') return t.authBadPass;
    if (code === 'auth/network-request-failed') return t.authOffline;
    return err && err.message ? err.message : String(err);
  }

  // ---------- APPLICATION STATE ----------
  const state = {
    mode: HAS_FIREBASE_CONFIG ? 'firebase' : 'local',
    ready: false,
    lang: readStorage(LS_LANG, 'ckb'),
    theme: readStorage(LS_THEME, 'dark'),
    hideBalance: readStorage(LS_HIDE_BAL, '0') === '1',
    tab: 'overview', // overview | requests | savings | rate | tools
    authMode: 'signin', // signin | signup | reset
    authError: '',
    authSuccess: '',
    authBusy: false,
    showPassword: false,
    resetCooldownSec: 0,
    updateNotice: null, // { version, title, message, link } from RTDB `notify`
    updateDismissed: false,
    user: null, // { uid, email, name }
    profile: { uid: '', name: '', number: '', band: 'Disable', PIN: '', para: 0, kamkrdn: 0, zyadkrn: 0 },
    pinLocked: false,
    pinError: '',
    members: [], // all `andam` entries for AddcoinsActivity directory & P2P transfers
    memberSearch: '',
    selectedMemberUid: '',
    dollarRate: 1500,
    dollarKey: 'dollar',
    transactions: [], // filtered to current user, sorted newest-first
    yearFilter: 'all', // all | '2026' | '2025' | ...
    requests: [], // incoming challeng items
    transfers: [], // zyadkraw items for current user
    transferSearch: '',
    daxelaBalance: 0, // single `l` daxela/{uid}.para
    daxelaMeta: null, // { name, para, wasf, tarex, color, key }
    qstItems: [], // qst records filtered to current user
    qstBalance: 0, // current user's latest qst para
    coygshtiTotal: 0, // coygshti para
    searchQuery: '',
    typeFilter: 'all', // all | مضاف | سحب | دفع
    receipt: null, // { amount, to, date } -> SendedActivity view
    convIqd: '150000',
    convUsd: '100.00',
    discPrice: '100000',
    discPct: '10',
  };

  let resetTimerId = null;
  function startResetCooldown(seconds) {
    if (resetTimerId) clearInterval(resetTimerId);
    state.resetCooldownSec = seconds;
    render();
    resetTimerId = setInterval(() => {
      state.resetCooldownSec -= 1;
      if (state.resetCooldownSec <= 0) {
        state.resetCooldownSec = 0;
        clearInterval(resetTimerId);
        resetTimerId = null;
      }
      render();
    }, 1000);
  }

  if (!I18N[state.lang]) state.lang = 'ckb';
  let fbApp = null;
  let fbAuth = null;
  let fbDb = null;
  let fbUnsubs = [];
  let localDb = loadLocalDb();

  function T() {
    return I18N[state.lang] || I18N.ckb;
  }

  function applyDocPrefs() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = T().dir;
    document.documentElement.classList.toggle('light', state.theme === 'light');
  }

  // ---------- TOAST & MODAL ----------
  function showToast(msg, kind) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `hw-toast ${kind || 'ok'}`;
    el.textContent = msg;
    root.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function openConfirmModal(opts) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `
      <div class="hw-modal-backdrop" role="dialog" aria-modal="true" data-modal-backdrop="1">
        <div class="hw-modal-card">
          <h3>${esc(opts.title)}</h3>
          <p>${esc(opts.message)}</p>
          <div class="hw-modal-actions">
            <button type="button" class="hw-btn" data-modal-cancel="1">${esc(opts.cancelLabel || T().cancel)}</button>
            <button type="button" class="hw-btn ${opts.danger ? 'danger' : 'primary'}" data-modal-confirm="1">${esc(opts.confirmLabel || T().accept)}</button>
          </div>
        </div>
      </div>
    `;
    const close = () => {
      root.innerHTML = '';
    };
    root.querySelector('[data-modal-cancel]').addEventListener('click', close);
    root.querySelector('[data-modal-backdrop]').addEventListener('click', (e) => {
      if (e.target.getAttribute('data-modal-backdrop')) close();
    });
    root.querySelector('[data-modal-confirm]').addEventListener('click', async () => {
      close();
      if (typeof opts.onConfirm === 'function') await opts.onConfirm();
    });
  }

  function showReceiptModal(info) {
    const t = T();
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `
      <div class="hw-modal-backdrop" role="dialog" aria-modal="true">
        <div class="hw-modal-card">
          <div style="display:flex;align-items:center;gap:10px;color:var(--accent-emerald)">
            ${ICON.check}
            <h3 style="margin:0;color:var(--text-primary)">${esc(t.receiptTitle)}</h3>
          </div>
          <div class="hw-receipt-amount">${esc(formatIqd(info.amount))} IQD</div>
          <div class="hw-receipt-grid">
            <div class="hw-receipt-row"><span>${esc(t.receiptTo)}</span><strong>${esc(info.to || '-')}</strong></div>
            <div class="hw-receipt-row"><span>${esc(t.receiptAmount)}</span><strong class="tabular">${esc(formatIqd(info.amount))} IQD</strong></div>
            <div class="hw-receipt-row"><span>${esc(t.receiptDate)}</span><span class="tabular">${esc(info.date || nowTarex())}</span></div>
            <div class="hw-receipt-row"><span>${esc(t.receiptStatus)}</span><span class="hw-status-text">${esc(t.receiptDone)}</span></div>
          </div>
          <div class="hw-modal-actions">
            <button type="button" class="hw-btn" id="rcp-print">${ICON.printer} ${esc(t.print)}</button>
            <button type="button" class="hw-btn primary" id="rcp-done">${esc(t.backToWallet)}</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('rcp-print').addEventListener('click', () => window.print());
    document.getElementById('rcp-done').addEventListener('click', () => {
      root.innerHTML = '';
      state.tab = 'overview';
      render();
    });
  }

  // ---------- DATA LAYER (FIREBASE + LOCAL FALLBACK) ----------
  function detachFirebaseListeners() {
    fbUnsubs.forEach((fn) => {
      try {
        fn();
      } catch {}
    });
    fbUnsubs = [];
  }

  function extractYear(tarex) {
    const m = String(tarex || '').match(/\d{2}-\d{2}-(\d{4})/);
    return m ? m[1] : '';
  }

  function copyText(text) {
    const val = String(text || '');
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(() => showToast(T().copiedToast, 'ok')).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = val;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(T().copiedToast, 'ok'); } catch {}
      ta.remove();
    }
  }

  function normalizeProfile(uid, raw) {
    const v = raw || {};
    return {
      uid,
      name: v.name || (state.user && state.user.name) || (state.user && state.user.email) || 'User',
      number: String(v.number || ''),
      band: String(v.band || 'Disable'),
      PIN: String(v.PIN || ''),
      para: parseNum(v.para, 0),
      kamkrdn: parseNum(v.kamkrdn, 0),
      zyadkrn: parseNum(v.zyadkrn, 0),
    };
  }

  function syncLocalIntoState() {
    if (!state.user) return;
    const uid = state.user.uid;
    const p = (localDb.andam && localDb.andam[uid]) || {
      uid,
      band: 'Disable',
      name: state.user.name,
      number: '',
      PIN: '',
      para: '0',
      kamkrdn: '0',
      zyadkrn: '0',
    };
    state.profile = normalizeProfile(uid, p);
    state.members = Object.entries(localDb.andam || {})
      .map(([k, v]) => Object.assign({ uid: v?.uid || k }, v))
      .filter((m) => m && m.uid);

    const dObj = localDb.dollar || {};
    const dKeys = Object.keys(dObj);
    state.dollarKey = dObj.dollar ? 'dollar' : (dKeys[0] || 'dollar');
    state.dollarRate = Math.max(1, parseNum(dObj[state.dollarKey]?.dollar, 1500));

    state.transactions = Object.entries(localDb.casher || {})
      .map(([k, item]) => Object.assign({}, item, { key: item?.key || k }))
      .filter((item) => item && item.uid === uid)
      .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0) || String(b.key || '').localeCompare(String(a.key || '')));

    state.requests = Object.entries(localDb.challeng || {})
      .map(([k, v]) => Object.assign({ _nodeKey: k }, v))
      .filter((r) => r && r.uid === uid);

    state.transfers = Object.values(localDb.zyadkraw || {})
      .filter((tr) => tr && (tr.uid === uid || tr.senderUid === uid))
      .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));

    // Exact single-l `daxela/{uid}`
    const dax = (localDb.daxela && localDb.daxela[uid]) || null;
    if (dax && typeof dax === 'object') {
      state.daxelaMeta = dax;
      state.daxelaBalance = parseNum(dax.para, 0);
    } else {
      state.daxelaMeta = null;
      state.daxelaBalance = 0;
    }

    // Exact `qst` and `coygshti`
    state.qstItems = Object.entries(localDb.qst || {})
      .map(([k, item]) => Object.assign({}, item, { key: item?.key || k, _nodeKey: k }))
      .filter((item) => item && item.uid === uid)
      .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));
    state.qstBalance = state.qstItems.length ? parseNum(state.qstItems[0].para, 0) : 0;

    const cObj = localDb.coygshti || {};
    const cVals = Object.values(cObj).filter((x) => x && typeof x === 'object');
    state.coygshtiTotal = cVals.length ? parseNum(cVals[0].para ?? cVals[0].Para, 0) : parseNum(cObj.para ?? cObj.Para, 0);
  }

  function attachFirebaseListeners(uid) {
    detachFirebaseListeners();
    if (!fbDb || !uid) return;

    const bind = (path, handler) => {
      const ref = fbDb.ref(path);
      ref.on('value', handler, () => {});
      fbUnsubs.push(() => ref.off('value', handler));
    };

    // Load all members from `andam` (for profile + AddcoinsActivity directory & P2P transfers)
    let firstProfileCheck = true;
    bind('andam', (snap) => {
      const val = snap.val() || {};
      state.members = Object.entries(val)
        .map(([k, v]) => Object.assign({ uid: (v && v.uid) || k }, v))
        .filter((m) => m && m.uid);
      const mine = val[uid] || state.members.find((m) => m.uid === uid) || {};
      state.profile = normalizeProfile(uid, mine);
      // SetscreennActivity: require PIN unlock once on initial sign-in if account has a PIN
      if (firstProfileCheck) {
        firstProfileCheck = false;
        if (state.profile.PIN && state.profile.PIN.trim() !== '') {
          state.pinLocked = true;
          state.pinError = '';
        }
      }
      render();
    });

    bind('dollar', (snap) => {
      const val = snap.val() || {};
      if (val.dollar && typeof val.dollar === 'object') {
        state.dollarKey = 'dollar';
        const r = parseNum(val.dollar.dollar, 1500);
        if (r > 0) state.dollarRate = r;
      } else {
        const keys = Object.keys(val);
        if (keys.length > 0) {
          state.dollarKey = keys[0];
          const r = parseNum(val[keys[0]]?.dollar ?? val.dollar, 1500);
          if (r > 0) state.dollarRate = r;
        }
      }
      render();
    });

    bind('casher', (snap) => {
      const val = snap.val() || {};
      state.transactions = Object.entries(val)
        .map(([k, item]) => Object.assign({}, item, { key: item?.key || k }))
        .filter((item) => item && item.uid === uid)
        .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0) || String(b.key).localeCompare(String(a.key)));
      render();
    });

    bind('challeng', (snap) => {
      const val = snap.val() || {};
      state.requests = Object.entries(val)
        .map(([k, item]) => Object.assign({ _nodeKey: k }, item))
        .filter((r) => r && r.uid === uid);
      render();
    });

    bind('zyadkraw', (snap) => {
      const val = snap.val() || {};
      state.transfers = Object.values(val)
        .filter((tr) => tr && tr.uid === uid)
        .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));
      render();
    });

    bind(`zyadkraw2/${uid}`, (snap) => {
      if (!snap.exists()) return;
      const v = snap.val() || {};
      if (v.nama) {
        showToast(v.nama, 'ok');
        fbDb.ref(`zyadkraw2/${uid}`).remove().catch(() => {});
      }
    });

    // Exact DaxellaActivity node: `daxela/{uid}` (single 'l', flat object)
    bind(`daxela/${uid}`, (snap) => {
      const v = snap.val();
      if (v && typeof v === 'object') {
        state.daxelaMeta = v;
        state.daxelaBalance = parseNum(v.para, 0);
      } else {
        state.daxelaMeta = null;
        state.daxelaBalance = 0;
      }
      render();
    });

    // Exact AqsatActivity nodes: `qst` and `coygshti`
    bind('qst', (snap) => {
      const val = snap.val() || {};
      state.qstItems = Object.entries(val)
        .map(([k, item]) => Object.assign({}, item, { key: item?.key || k, _nodeKey: k }))
        .filter((item) => item && item.uid === uid)
        .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));
      state.qstBalance = state.qstItems.length ? parseNum(state.qstItems[0].para, 0) : 0;
      render();
    });

    bind('coygshti', (snap) => {
      const val = snap.val();
      if (!val || typeof val !== 'object') return;
      const entries = Object.values(val).filter((x) => x && typeof x === 'object');
      state.coygshtiTotal = entries.length ? parseNum(entries[0].para ?? entries[0].Para, 0) : parseNum(val.para ?? val.Para, 0);
      render();
    });

    // Listen to RTDB `notify` node from MainActivity.java (non-blocking banner)
    bind('notify', (snap) => {
      const val = snap.val();
      if (!val || typeof val !== 'object') return;
      const entries = Object.values(val).filter((x) => x && typeof x === 'object' && (x.title || x.message));
      if (!entries.length) return;
      const latest = entries[entries.length - 1];
      state.updateNotice = {
        version: String(latest.version || ''),
        title: String(latest.title || ''),
        message: String(latest.message || ''),
        link: String(latest.link || ''),
      };
      render();
    });
  }

  // ---------- CORE WALLET MUTATIONS (BUG-FREE MATH) ----------
  async function createTransaction(kind, name, amountRaw, desc) {
    const t = T();
    const cleanName = String(name || '').trim();
    const cleanDesc = String(desc || '').trim();
    const amount = parseNum(amountRaw, 0);

    if (!cleanName || !cleanDesc || !String(amountRaw || '').trim()) {
      showToast(t.toastMissingFields, 'err');
      return false;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      showToast(t.toastInvalidAmount, 'err');
      return false;
    }

    const uid = state.user.uid;
    const tarex = nowTarex();
    const key = state.mode === 'firebase' ? fbDb.ref('casher').push().key : genId('tx');

    const txObj = {
      key,
      uid,
      name: cleanName,
      para: String(Math.round(amount)),
      wasf: cleanDesc,
      tarex,
      color: kind,
    };

    // Bug fix #2: single exact calculation (old Sketchware code added withdrawal amount twice!)
    let nextPara = state.profile.para;
    let nextZyadkrn = state.profile.zyadkrn;
    let nextKamkrdn = state.profile.kamkrdn;

    if (kind === TX_ADD) {
      nextPara = state.profile.para + amount;
      nextZyadkrn = state.profile.zyadkrn + amount;
    } else {
      // TX_WITHDRAW or TX_PAY
      nextPara = state.profile.para - amount;
      nextKamkrdn = state.profile.kamkrdn + amount;
    }

    const profilePatch = {
      para: String(Math.round(nextPara)),
      zyadkrn: String(Math.round(nextZyadkrn)),
      kamkrdn: String(Math.round(nextKamkrdn)),
    };

    if (state.mode === 'firebase') {
      await fbDb.ref(`casher/${key}`).update(txObj);
      await fbDb.ref(`andam/${uid}`).update(profilePatch);
    } else {
      localDb.casher[key] = txObj;
      localDb.andam[uid] = Object.assign({}, localDb.andam[uid] || { uid, name: state.profile.name }, profilePatch);
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }

    if (kind === TX_ADD) showToast(t.toastAdded, 'ok');
    else if (kind === TX_WITHDRAW) showToast(t.toastWithdrawn, 'ok');
    else showToast(t.toastPaid, 'ok');
    return true;
  }

  async function deleteTransactionByKey(txKey) {
    const t = T();
    const tx = state.transactions.find((x) => x.key === txKey);
    if (!tx || tx.uid !== state.user.uid) return;

    const amount = parseNum(tx.para, 0);
    let nextPara = state.profile.para;
    let nextZyadkrn = state.profile.zyadkrn;
    let nextKamkrdn = state.profile.kamkrdn;

    if (tx.color === TX_WITHDRAW || tx.color === TX_PAY) {
      nextPara = state.profile.para + amount;
      nextKamkrdn = Math.max(0, state.profile.kamkrdn - amount);
    } else {
      nextPara = state.profile.para - amount;
      nextZyadkrn = Math.max(0, state.profile.zyadkrn - amount);
    }

    const profilePatch = {
      para: String(Math.round(nextPara)),
      zyadkrn: String(Math.round(nextZyadkrn)),
      kamkrdn: String(Math.round(nextKamkrdn)),
    };

    if (state.mode === 'firebase') {
      await fbDb.ref(`casher/${txKey}`).remove();
      await fbDb.ref(`andam/${state.user.uid}`).update(profilePatch);
    } else {
      delete localDb.casher[txKey];
      localDb.andam[state.user.uid] = Object.assign({}, localDb.andam[state.user.uid], profilePatch);
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(t.toastDeleted, 'ok');
  }

  async function acceptRequest(req) {
    const t = T();
    const amount = parseNum(req.para, 0);
    if (amount <= 0) return;
    if (state.profile.para < amount) {
      showToast(t.toastNotEnough, 'err');
      return;
    }

    const nodeKey = req._nodeKey || req.uidchallenger;
    const targetUid = req.uidchallenger || nodeKey;
    const tarex = nowTarex();
    const nextSenderBalance = Math.round(state.profile.para - amount);
    const liveMember = state.members.find((m) => m.uid === targetUid);
    const receiverCurrent = liveMember ? parseNum(liveMember.para, 0) : parseNum(req.paraall, 0);
    const nextReceiverBalance = Math.round(receiverCurrent + amount);

    const logObj = {
      uid: targetUid,
      senderUid: state.user.uid,
      para: String(Math.round(amount)),
      name: state.profile.name,
      nama: 'تمت الموافقة على طلبك وتمت زيادة أموالك الآن.',
      color: TX_TRANSFER,
      tarex,
    };

    if (state.mode === 'firebase') {
      const logKey = fbDb.ref('zyadkraw').push().key;
      await fbDb.ref(`andam/${state.user.uid}`).update({ para: String(nextSenderBalance) });
      await fbDb.ref(`andam/${targetUid}`).update({ para: String(nextReceiverBalance) });
      await fbDb.ref(`zyadkraw/${logKey}`).update(logObj);
      await fbDb.ref(`zyadkraw2/${targetUid}`).set({
        uid: targetUid,
        name: state.profile.name,
        nama: 'تمت الموافقة على طلبك وتمت زيادة أموالك الآن.',
      });
      await fbDb.ref(`challeng/${nodeKey}`).remove();
    } else {
      const logKey = genId('tr');
      localDb.andam[state.user.uid].para = String(nextSenderBalance);
      localDb.zyadkraw[logKey] = logObj;
      delete localDb.challeng[nodeKey];
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }

    showToast(t.toastAccepted, 'ok');
    showReceiptModal({ amount, to: req.name || targetUid, date: tarex });
  }

  /**
   * Bug fix #4 from HisabyActivity.java:
   * Uses req._nodeKey / req.uidchallenger instead of broken `map.get("key")`.
   */
  async function rejectRequest(req) {
    const nodeKey = req._nodeKey || req.uidchallenger;
    if (!nodeKey) return;
    if (state.mode === 'firebase') {
      await fbDb.ref(`challeng/${nodeKey}`).remove();
    } else {
      delete localDb.challeng[nodeKey];
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(T().toastRejected, 'ok');
  }

  async function createChallengeRequest(targetUid, reqName, amountRaw) {
    const amount = parseNum(amountRaw, 0);
    if (!String(reqName || '').trim() || amount <= 0) {
      showToast(T().toastInvalidAmount, 'err');
      return false;
    }
    // Fix legacy AddcoinsActivity bug: generate ONE key for both node path and `key` field
    const key = state.mode === 'firebase' ? fbDb.ref('challeng').push().key : genId('req');
    const obj = {
      key,
      uid: String(targetUid || '').trim() || state.user.uid,
      uidchallenger: state.user.uid,
      name: state.profile.name || String(reqName).trim(),
      para: String(Math.round(amount)),
      paraall: String(Math.round(state.profile.para)),
    };
    if (state.mode === 'firebase') {
      await fbDb.ref(`challeng/${key}`).update(obj);
      await fbDb.ref(`zyadkraw2/${obj.uid}`).set({
        uid: obj.uid,
        name: obj.name,
        nama: 'الآن يطلب منك المال...!',
      });
    } else {
      localDb.challeng[key] = obj;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(T().toastReqSent, 'ok');
    return true;
  }

  async function transferToMember(targetUid, amountRaw, noteRaw) {
    const t = T();
    const amount = parseNum(amountRaw, 0);
    const note = String(noteRaw || '').trim() || 'تحويل';
    const member = state.members.find((m) => m.uid === targetUid);
    if (!member || amount <= 0) {
      showToast(t.toastInvalidAmount, 'err');
      return false;
    }
    if (state.profile.para < amount) {
      showToast(t.toastNotEnough, 'err');
      return false;
    }
    const tarex = nowTarex();
    const myNext = Math.round(state.profile.para - amount);
    const theirCurr = parseNum(member.para, 0);
    const theirNext = Math.round(theirCurr + amount);
    const logObj = {
      uid: targetUid,
      senderUid: state.user.uid,
      para: String(Math.round(amount)),
      name: state.profile.name,
      nama: note,
      color: TX_TRANSFER,
      tarex,
    };
    if (state.mode === 'firebase') {
      const key = fbDb.ref('zyadkraw').push().key;
      await fbDb.ref(`andam/${state.user.uid}`).update({ para: String(myNext) });
      await fbDb.ref(`andam/${targetUid}`).update({ para: String(theirNext) });
      await fbDb.ref(`zyadkraw/${key}`).update(logObj);
      await fbDb.ref(`zyadkraw2/${targetUid}`).set({ uid: targetUid, name: state.profile.name, nama: note });
    } else {
      const key = genId('tr');
      localDb.andam[state.user.uid].para = String(myNext);
      localDb.andam[targetUid] = Object.assign({}, localDb.andam[targetUid], { para: String(theirNext) });
      localDb.zyadkraw[key] = logObj;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(t.transferSentOk, 'ok');
    showReceiptModal({ amount, to: member.name || targetUid, date: tarex });
    return true;
  }

  async function withdrawFromMember(targetUid, amountRaw, noteRaw) {
    const t = T();
    const amount = parseNum(amountRaw, 0);
    const note = String(noteRaw || '').trim() || 'سحب';
    const member = state.members.find((m) => m.uid === targetUid);
    if (!member || amount <= 0) {
      showToast(t.toastInvalidAmount, 'err');
      return false;
    }
    const theirCurr = parseNum(member.para, 0);
    if (theirCurr <= 0 || theirCurr < amount) {
      showToast(t.memberZeroBal, 'err');
      return false;
    }
    const tarex = nowTarex();
    const theirNext = Math.round(theirCurr - amount);
    const logObj = {
      uid: targetUid,
      senderUid: state.user.uid,
      para: String(Math.round(amount)),
      name: member.name || targetUid,
      nama: note,
      color: TX_WITHDRAW,
      tarex,
    };
    if (state.mode === 'firebase') {
      const key = fbDb.ref('zyadkraw').push().key;
      await fbDb.ref(`andam/${targetUid}`).update({ para: String(theirNext) });
      await fbDb.ref(`zyadkraw/${key}`).update(logObj);
      await fbDb.ref(`zyadkraw2/${targetUid}`).set({ uid: targetUid, name: state.profile.name, nama: note });
    } else {
      const key = genId('tr');
      localDb.andam[targetUid] = Object.assign({}, localDb.andam[targetUid], { para: String(theirNext) });
      localDb.zyadkraw[key] = logObj;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(t.memberWithdrawOk, 'ok');
    showReceiptModal({ amount, to: member.name || targetUid, date: tarex });
    return true;
  }

  async function updateDollarRate(newRateRaw) {
    const r = parseNum(newRateRaw, 0);
    if (!Number.isFinite(r) || r <= 0) {
      showToast(T().toastInvalidAmount, 'err');
      return;
    }
    state.dollarRate = r;
    if (state.mode === 'firebase') {
      // Exact AddcoinsActivity.java path: dollar.child("dollar").updateChildren({ dollar: ... })
      await fbDb.ref('dollar/dollar').update({ dollar: String(r) });
    } else {
      localDb.dollar = localDb.dollar || {};
      localDb.dollar.dollar = { dollar: String(r) };
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(T().toastRateUpdated, 'ok');
  }

  // Exact DaxellaActivity.java schema: `daxela/{uid}` (single 'l', flat object)
  async function mutateDaxela(mode, amountRaw) {
    const t = T();
    const amount = parseNum(amountRaw, 0);
    if (!Number.isFinite(amount) || amount <= 0) {
      showToast(t.toastInvalidAmount, 'err');
      return false;
    }
    const uid = state.user.uid;
    const curr = parseNum(state.daxelaBalance, 0);
    const nextBal = mode === 'out' ? Math.max(0, curr - amount) : curr + amount;
    const key = state.mode === 'firebase' ? fbDb.ref('daxela').push().key : genId('dax');
    const obj = {
      name: state.profile.name,
      para: String(Math.round(nextBal)),
      wasf: 'پارەی دەخیلە',
      tarex: nowTarex(),
      color: TX_ADD,
      uid,
      key,
    };
    if (state.mode === 'firebase') {
      await fbDb.ref(`daxela/${uid}`).update(obj);
    } else {
      localDb.daxela = localDb.daxela || {};
      localDb.daxela[uid] = obj;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(mode === 'out' ? t.toastWithdrawn : t.toastAdded, 'ok');
    return true;
  }

  // Exact AqsatActivity.java schema: `qst/{uid}` (`color`: 'دفع' adds, 'Enable' subtracts)
  async function mutateQst(mode, amountRaw, wasfRaw) {
    const t = T();
    const amount = parseNum(amountRaw, 0);
    if (!Number.isFinite(amount) || amount <= 0) {
      showToast(t.toastInvalidAmount, 'err');
      return false;
    }
    const uid = state.user.uid;
    const curr = parseNum(state.qstBalance, 0);
    const nextBal = mode === 'add' ? curr + amount : curr - amount;
    const key = state.mode === 'firebase' ? fbDb.ref('qst').push().key : genId('qst');
    const obj = {
      name: state.profile.name,
      para: String(Math.round(nextBal)),
      wasf: String(wasfRaw || '').trim() || (mode === 'add' ? 'دفع' : 'قيست'),
      color: mode === 'add' ? TX_PAY : 'Enable',
      tarex: nowTarex(),
      uid,
      key,
    };
    if (state.mode === 'firebase') {
      await fbDb.ref(`qst/${uid}`).update(obj);
    } else {
      localDb.qst = localDb.qst || {};
      localDb.qst[uid] = obj;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(mode === 'add' ? t.toastAdded : t.toastPaid, 'ok');
    return true;
  }

  async function saveWalletPin(newPinRaw) {
    const clean = String(newPinRaw || '').trim();
    const uid = state.user.uid;
    if (state.mode === 'firebase') {
      await fbDb.ref(`andam/${uid}`).update({ PIN: clean });
    } else {
      localDb.andam[uid] = Object.assign({}, localDb.andam[uid], { PIN: clean });
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    state.profile.PIN = clean;
    showToast(T().pinSaved, 'ok');
  }

  // ---------- EXPORT / PRINT ----------
  function exportCsv() {
    const rows = [['Name', 'Type', 'AmountIQD', 'Description', 'Date']];
    state.transactions.forEach((tx) => {
      rows.push([
        `"${String(tx.name || '').replace(/"/g, '""')}"`,
        `"${String(tx.color || '')}"`,
        String(parseNum(tx.para, 0)),
        `"${String(tx.wasf || '').replace(/"/g, '""')}"`,
        `"${String(tx.tarex || '')}"`,
      ]);
    });
    const csv = '\uFEFF' + rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hisaby-statement-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportJsonBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      mode: state.mode,
      profile: state.profile,
      dollarRate: state.dollarRate,
      transactions: state.transactions,
      requests: state.requests,
      transfers: state.transfers,
      daxela: state.daxelaMeta,
      qst: state.qstItems,
      coygshtiTotal: state.coygshtiTotal,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hisaby-backup-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ---------- CHART (CLEAN INLINE SVG) ----------
  function buildCashflowSvg() {
    const recent = state.transactions.slice(0, 12).reverse();
    if (recent.length === 0) {
      return `<div class="hw-empty" style="padding:20px 0"><span class="hw-meta-line">${esc(T().noChartData)}</span></div>`;
    }
    const maxVal = Math.max(1, ...recent.map((tx) => parseNum(tx.para, 0)));
    const w = 320;
    const h = 112;
    const pad = 10;
    const slotW = (w - pad * 2) / recent.length;
    const barW = Math.max(6, Math.min(20, slotW * 0.62));

    const bars = recent
      .map((tx, idx) => {
        const val = parseNum(tx.para, 0);
        const bh = Math.max(6, Math.round((val / maxVal) * (h - 24)));
        const x = pad + idx * slotW + (slotW - barW) / 2;
        const y = h - 10 - bh;
        const fill = tx.color === TX_ADD ? '#10b981' : tx.color === TX_PAY ? '#38bdf8' : '#f43f5e';
        return `<rect x="${x.toFixed(1)}" y="${y}" width="${barW.toFixed(1)}" height="${bh}" rx="4" fill="${fill}" opacity="0.9"><title>${esc(tx.name)}: ${esc(formatIqd(val))}</title></rect>`;
      })
      .join('');

    return `<svg viewBox="0 0 ${w} ${h}" class="hw-chart-box" role="img" aria-label="${esc(T().cashflowTitle)}">
      <line x1="8" y1="${h - 10}" x2="${w - 8}" y2="${h - 10}" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>
      ${bars}
    </svg>`;
  }

  // ---------- RENDERERS ----------
  function renderAuthScreen() {
    const t = T();
    const isReset = state.authMode === 'reset';
    const isSignup = state.authMode === 'signup';
    return `
      <div class="hw-auth-wrap">
        <div class="hw-auth-grid">
          <section class="hw-auth-intro">
            <div>
              <div class="hw-brand" style="font-size:1.8rem;color:#fff;margin-bottom:18px">${esc(t.brand)}</div>
              <h2>${esc(t.authHeadline)}</h2>
              <p>${esc(t.authDesc)}</p>
            </div>
            <div class="hw-auth-metrics">
              <div class="hw-auth-metric">
                <strong>${esc(t.authMetric1)}</strong>
                <span>${esc(t.authMetric1Sub)}</span>
              </div>
              <div class="hw-auth-metric">
                <strong>${esc(t.authMetric2)}</strong>
                <span>${esc(t.authMetric2Sub)}</span>
              </div>
            </div>
          </section>

          <section class="hw-auth-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div class="hw-seg">
                ${['ckb', 'ar', 'en'].map((lc) => `<button type="button" class="hw-seg-btn ${state.lang === lc ? 'active' : ''}" data-lang="${lc}">${lc === 'ckb' ? 'کوردی' : lc === 'ar' ? 'عربي' : 'EN'}</button>`).join('')}
              </div>
              <button type="button" class="hw-icon-btn" id="btn-theme">${state.theme === 'dark' ? ICON.sun : ICON.moon}</button>
            </div>

            ${state.mode !== 'firebase' ? `
              <div class="hw-meta-line" style="padding:10px 12px;border-radius:12px;background:var(--accent-amber-soft);border:1px solid rgba(245,158,11,0.3);color:var(--text-primary)">
                ${esc(t.localModeBadge)}
              </div>
            ` : ''}

            ${!isReset ? `
              <div class="hw-auth-tabs">
                <button type="button" class="hw-auth-tab ${state.authMode === 'signin' ? 'active' : ''}" data-auth-mode="signin">${esc(t.signIn)}</button>
                <button type="button" class="hw-auth-tab ${state.authMode === 'signup' ? 'active' : ''}" data-auth-mode="signup">${esc(t.signUp)}</button>
              </div>
            ` : `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <strong style="font-size:1rem">${esc(t.forgotPassword)}</strong>
                <button type="button" class="hw-btn ghost-link" data-auth-mode="signin">${esc(t.backToLogin)}</button>
              </div>
            `}

            <form id="auth-form" style="display:flex;flex-direction:column;gap:14px" novalidate>
              ${isSignup ? `
                <div class="hw-field">
                  <label for="auth-name">${esc(t.fullName)}</label>
                  <input class="hw-input" id="auth-name" type="text" required placeholder="${esc(t.personPlaceholder)}" />
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                  <div class="hw-field">
                    <label for="auth-phone">${esc(t.phoneNumber)}</label>
                    <input class="hw-input tabular" id="auth-phone" type="tel" dir="ltr" placeholder="${esc(t.phonePlaceholder)}" />
                  </div>
                  <div class="hw-field">
                    <label for="auth-pin">${esc(t.walletPin)}</label>
                    <input class="hw-input tabular" id="auth-pin" type="password" inputmode="numeric" maxlength="10" dir="ltr" placeholder="${esc(t.pinPlaceholder)}" />
                  </div>
                </div>` : ''}
              <div class="hw-field">
                <label for="auth-email">${esc(t.email)}</label>
                <input class="hw-input" id="auth-email" type="email" autocomplete="email" required dir="ltr" placeholder="name@example.com" />
              </div>
              ${!isReset ? `
                <div class="hw-field">
                  <label for="auth-pass">${esc(t.password)}</label>
                  <div style="display:flex;gap:8px;align-items:center">
                    <input class="hw-input" id="auth-pass" type="${state.showPassword ? 'text' : 'password'}" autocomplete="${isSignup ? 'new-password' : 'current-password'}" required minlength="6" dir="ltr" placeholder="••••••" style="flex:1" />
                    <button type="button" class="hw-icon-btn" id="btn-toggle-pass" aria-label="${esc(t.showBal)}">${state.showPassword ? ICON.eyeOff : ICON.eye}</button>
                  </div>
                </div>` : ''}

              ${state.authError ? `<div class="hw-meta-line" style="color:var(--accent-rose);padding:8px 10px;border-radius:10px;background:rgba(244,63,94,0.12);border:1px solid rgba(244,63,94,0.3)">${esc(state.authError)}</div>` : ''}
              ${state.authSuccess ? `<div class="hw-meta-line" style="color:var(--accent-emerald);padding:8px 10px;border-radius:10px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3)">${esc(state.authSuccess)}</div>` : ''}

              <button type="submit" class="hw-btn primary" ${state.authBusy || (isReset && state.resetCooldownSec > 0) ? 'disabled' : ''}>
                ${isReset
                  ? esc(state.resetCooldownSec > 0 ? `${t.resetCooldown} (${state.resetCooldownSec}s)` : t.resetBtn)
                  : esc(isSignup ? t.signUp : t.signIn)}
              </button>

              ${!isReset && !isSignup ? `
                <button type="button" class="hw-btn ghost-link" id="btn-forgot-mode" style="justify-content:center;font-size:0.88rem">
                  ${esc(t.forgotPassword)}
                </button>` : ''}
            </form>

            ${state.mode !== 'firebase' ? `
              <div style="border-top:1px solid var(--border-subtle);padding-top:12px;display:flex;flex-direction:column;gap:8px">
                <button type="button" class="hw-btn" id="btn-local-guest" style="justify-content:center;width:100%">
                  ${ICON.wallet} ${esc(t.enterLocalMode)}
                </button>
              </div>
            ` : ''}
          </section>
        </div>
      </div>
    `;
  }

  function renderOverview() {
    const t = T();
    const bal = state.profile.para;
    const usdEq = calcUsdFromIqd(bal, state.dollarRate);
    const q = state.searchQuery.trim().toLowerCase();
    const availableYears = Array.from(new Set(state.transactions.map((tx) => extractYear(tx.tarex)).filter(Boolean))).sort().reverse();
    const filtered = state.transactions.filter((tx) => {
      if (state.typeFilter !== 'all' && tx.color !== state.typeFilter) return false;
      if (state.yearFilter !== 'all' && extractYear(tx.tarex) !== state.yearFilter) return false;
      if (!q) return true;
      return (
        String(tx.name || '').toLowerCase().includes(q) ||
        String(tx.wasf || '').toLowerCase().includes(q) ||
        String(tx.para || '').toLowerCase().includes(q) ||
        String(tx.color || '').toLowerCase().includes(q) ||
        String(tx.tarex || '').toLowerCase().includes(q)
      );
    });

    const firstReq = state.requests[0];

    return `
      ${firstReq ? `
        <div class="hw-alert-strip">
          <div>
            <strong>${esc(t.pendingBanner)}: ${esc(firstReq.name || firstReq.uidchallenger)}</strong>
            <div class="hw-meta-line"><span class="tabular">${esc(formatIqd(firstReq.para))} IQD</span></div>
          </div>
          <div class="hw-inline-actions">
            <button type="button" class="hw-btn amber" data-req-accept="${esc(firstReq._nodeKey)}">${esc(t.accept)}</button>
            <button type="button" class="hw-btn danger" data-req-reject="${esc(firstReq._nodeKey)}">${esc(t.reject)}</button>
          </div>
        </div>` : ''}

      <div class="hw-hero-grid">
        <div class="hw-balance-card">
          <div class="hw-balance-top">
            <div>
              <p class="hw-balance-label">${esc(t.balanceLabel)}</p>
              <h2 class="hw-balance-amount">
                ${state.hideBalance ? '••••••' : esc(formatIqd(bal))}
                <span class="hw-balance-unit">د.ع</span>
              </h2>
            </div>
            <button type="button" class="hw-balance-eye" id="btn-toggle-bal" aria-label="${esc(state.hideBalance ? t.showBal : t.hideBal)}">
              ${state.hideBalance ? ICON.eye : ICON.eyeOff}
            </button>
          </div>
          <div class="hw-balance-sub">
            <span>${esc(t.usdEquivalent)}: <strong class="tabular">${state.hideBalance ? '•••' : '$' + esc(formatUsd(usdEq))}</strong></span>
            <span>·</span>
            <span>${esc(t.exchangeRate)}: <strong class="tabular">1$ = ${esc(formatIqd(state.dollarRate))}</strong></span>
          </div>
        </div>

        <div class="hw-chart-card">
          <div class="hw-chart-head">
            <h2>${esc(t.cashflowTitle)}</h2>
            <span class="hw-meta-line tabular">${state.transactions.length}</span>
          </div>
          ${buildCashflowSvg()}
        </div>
      </div>

      <div class="hw-kpi-strip">
        <div class="hw-kpi-card">
          <span class="hw-kpi-label">${esc(t.kpiAdded)}</span>
          <span class="hw-kpi-value inflow">${state.hideBalance ? '•••' : esc(formatIqd(state.profile.zyadkrn))}</span>
        </div>
        <div class="hw-kpi-card">
          <span class="hw-kpi-label">${esc(t.kpiWithdrawn)}</span>
          <span class="hw-kpi-value outflow">${state.hideBalance ? '•••' : esc(formatIqd(state.profile.kamkrdn))}</span>
        </div>
        <div class="hw-kpi-card">
          <span class="hw-kpi-label">${esc(t.kpiUsd)}</span>
          <span class="hw-kpi-value">${state.hideBalance ? '•••' : '$' + esc(formatUsd(usdEq))}</span>
        </div>
        <div class="hw-kpi-card">
          <span class="hw-kpi-label">${esc(t.kpiPending)}</span>
          <span class="hw-kpi-value amber">${state.requests.length}</span>
        </div>
      </div>

      <div class="hw-workspace">
        <section class="hw-panel hw-panel-form">
          <div class="hw-panel-head">
            <h2>${esc(t.newTxTitle)}</h2>
          </div>
          <form id="tx-form" style="display:flex;flex-direction:column;gap:14px">
            <div class="hw-field">
              <label for="tx-name">${esc(t.personName)}</label>
              <input class="hw-input" id="tx-name" type="text" required placeholder="${esc(t.personPlaceholder)}" />
            </div>
            <div class="hw-field">
              <label for="tx-amount">${esc(t.amount)}</label>
              <input class="hw-input tabular" id="tx-amount" type="number" min="1" step="any" required placeholder="${esc(t.amountPlaceholder)}" />
              <div class="hw-quick-amounts">
                ${[5000, 10000, 25000, 50000, 100000].map((v) => `<button type="button" class="hw-quick-btn" data-quick-amt="${v}">${formatIqd(v)}</button>`).join('')}
              </div>
            </div>
            <div class="hw-field">
              <label for="tx-desc">${esc(t.description)}</label>
              <input class="hw-input" id="tx-desc" type="text" required placeholder="${esc(t.descPlaceholder)}" />
            </div>
            <div class="hw-action-grid">
              <button type="button" class="hw-btn blue" data-tx-submit="${TX_ADD}">${esc(t.btnAdd)}</button>
              <button type="button" class="hw-btn danger" data-tx-submit="${TX_WITHDRAW}">${esc(t.btnWithdraw)}</button>
              <button type="button" class="hw-btn primary" data-tx-submit="${TX_PAY}">${esc(t.btnPay)}</button>
            </div>
          </form>
        </section>

        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.historyTitle)}</h2>
            <div class="hw-inline-actions">
              <button type="button" class="hw-icon-btn" id="btn-export-csv">${esc(t.exportCsv)}</button>
              <button type="button" class="hw-icon-btn" id="btn-print">${ICON.printer} ${esc(t.print)}</button>
            </div>
          </div>

          <div class="hw-filter-bar">
            <div class="hw-search-wrap">
              ${ICON.search}
              <input class="hw-input" id="tx-search" type="search" value="${esc(state.searchQuery)}" placeholder="${esc(t.searchPlaceholder)}" />
            </div>
            ${availableYears.length > 0 ? `
              <select class="hw-input" id="tx-year-filter" style="max-width:140px;min-height:40px;padding:6px 10px">
                <option value="all" ${state.yearFilter === 'all' ? 'selected' : ''}>${esc(t.yearFilterAll)}</option>
                ${availableYears.map((yr) => `<option value="${esc(yr)}" ${state.yearFilter === yr ? 'selected' : ''}>${esc(yr)}</option>`).join('')}
              </select>` : ''}
            <div class="hw-seg">
              ${[
                ['all', t.filterAll],
                [TX_ADD, t.btnAdd],
                [TX_WITHDRAW, t.btnWithdraw],
                [TX_PAY, t.btnPay],
              ].map(([val, lbl]) => `<button type="button" class="hw-seg-btn ${state.typeFilter === val ? 'active' : ''}" data-type-filter="${esc(val)}">${esc(lbl)}</button>`).join('')}
            </div>
          </div>

          ${filtered.length === 0 ? `
            <div class="hw-empty">
              <strong>${esc(t.emptyHistoryTitle)}</strong>
              <span class="hw-meta-line">${esc(t.emptyHistorySub)}</span>
            </div>` : `
            <div class="hw-table-wrap">
              <table class="hw-table">
                <thead>
                  <tr>
                    <th>${esc(t.colName)}</th>
                    <th>${esc(t.colType)}</th>
                    <th>${esc(t.colDate)}</th>
                    <th>${esc(t.colAmount)}</th>
                    <th>${esc(t.colAction)}</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered.map((tx) => {
                    const isPos = tx.color === TX_ADD;
                    const cls = tx.color === TX_ADD ? 'add' : tx.color === TX_PAY ? 'pay' : 'withdraw';
                    const typeLbl = tx.color === TX_ADD ? t.btnAdd : tx.color === TX_PAY ? t.btnPay : t.btnWithdraw;
                    return `
                      <tr>
                        <td>
                          <div class="hw-tx-name">${esc(tx.name)}</div>
                          <div class="hw-tx-desc">${esc(tx.wasf)}</div>
                        </td>
                        <td><span class="hw-tx-type ${cls}">${esc(typeLbl)}</span></td>
                        <td class="hw-meta-line tabular">${esc(tx.tarex || '-')}</td>
                        <td><span class="hw-tx-amount ${isPos ? 'pos' : 'neg'}">${isPos ? '+' : '-'}${esc(formatIqd(tx.para))}</span></td>
                        <td>
                          <button type="button" class="hw-row-del" data-del-tx="${esc(tx.key)}" title="${esc(t.deleteTitle)}" aria-label="${esc(t.deleteTitle)}">${ICON.trash}</button>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>`}
        </section>
      </div>
    `;
  }

  function renderPinLockScreen() {
    const t = T();
    return `
      <div class="hw-auth-wrap">
        <section class="hw-auth-card" style="max-width:420px;margin:0 auto">
          <div style="display:flex;align-items:center;gap:10px;color:var(--accent-cyan)">
            ${ICON.lock}
            <strong style="font-size:1.1rem;color:var(--text-primary)">${esc(t.pinTitle)}</strong>
          </div>
          <p class="hw-meta-line">${esc(t.pinDesc)}</p>
          <form id="pin-unlock-form" style="display:flex;flex-direction:column;gap:12px">
            <input class="hw-input tabular" id="pin-unlock-input" type="password" inputmode="numeric" dir="ltr" required placeholder="••••" autofocus style="text-align:center;font-size:1.25rem;letter-spacing:0.25em" />
            ${state.pinError ? `<div class="hw-meta-line" style="color:var(--accent-rose)">${esc(state.pinError)}</div>` : ''}
            <button type="submit" class="hw-btn primary">${esc(t.pinUnlockBtn)}</button>
            <button type="button" class="hw-btn danger" id="btn-pin-signout">${esc(t.signOut)}</button>
          </form>
        </section>
      </div>
    `;
  }

  function renderAccountStoppedScreen() {
    const t = T();
    return `
      <div class="hw-auth-wrap">
        <section class="hw-auth-card" style="max-width:440px;margin:0 auto;text-align:center">
          <h2 style="margin:0;color:var(--accent-rose)">${esc(t.accountStoppedTitle)}</h2>
          <p class="hw-meta-line">${esc(t.accountStoppedDesc)}</p>
          <div class="hw-inline-actions" style="justify-content:center">
            <a class="hw-btn primary" href="https://t.me/Ayoub_Programmer" target="_blank" rel="noopener noreferrer">${esc(t.contactAdmin)}</a>
            <button type="button" class="hw-btn danger" id="btn-pin-signout">${esc(t.signOut)}</button>
          </div>
        </section>
      </div>
    `;
  }

  function renderRequests() {
    const t = T();
    const trQ = state.transferSearch.trim().toLowerCase();
    const filteredTransfers = state.transfers.filter((tr) => {
      if (!trQ) return true;
      return (
        String(tr.name || '').toLowerCase().includes(trQ) ||
        String(tr.nama || '').toLowerCase().includes(trQ) ||
        String(tr.tarex || '').toLowerCase().includes(trQ) ||
        String(tr.para || '').toLowerCase().includes(trQ)
      );
    });

    return `
      <div class="hw-modules-grid">
        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.requestsTitle)}</h2>
            <span class="hw-meta-line tabular">${state.requests.length}</span>
          </div>
          ${state.requests.length === 0 ? `<div class="hw-empty"><span class="hw-meta-line">${esc(t.noRequests)}</span></div>` : `
            <div class="hw-list">
              ${state.requests.map((r) => `
                <div class="hw-list-row">
                  <div>
                    <strong>${esc(r.name || r.uidchallenger)}</strong>
                    <div class="hw-meta-line tabular">${esc(formatIqd(r.para))} IQD</div>
                  </div>
                  <div class="hw-inline-actions">
                    <button type="button" class="hw-btn primary" data-req-accept="${esc(r._nodeKey)}">${esc(t.accept)}</button>
                    <button type="button" class="hw-btn danger" data-req-reject="${esc(r._nodeKey)}">${esc(t.reject)}</button>
                  </div>
                </div>
              `).join('')}
            </div>`}
        </section>

        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.sendRequestTitle)}</h2>
          </div>
          <form id="req-form" style="display:flex;flex-direction:column;gap:14px">
            <div class="hw-field">
              <label for="req-uid">${esc(t.recipientUid)}</label>
              <input class="hw-input tabular" id="req-uid" type="text" value="${esc(state.selectedMemberUid || state.user.uid)}" required />
            </div>
            <div class="hw-field">
              <label for="req-name">${esc(t.personName)}</label>
              <input class="hw-input" id="req-name" type="text" value="${esc(state.profile.name)}" required placeholder="${esc(t.personPlaceholder)}" />
            </div>
            <div class="hw-field">
              <label for="req-amount">${esc(t.amount)}</label>
              <input class="hw-input tabular" id="req-amount" type="number" min="1" required placeholder="${esc(t.amountPlaceholder)}" />
            </div>
            <button type="submit" class="hw-btn cyan">${ICON.arrows} ${esc(t.sendRequestBtn)}</button>
          </form>
        </section>
      </div>

      <section class="hw-panel hw-section-gap">
        <div class="hw-panel-head">
          <h2>${esc(t.transfersTitle)}</h2>
          <span class="hw-meta-line tabular">${filteredTransfers.length}</span>
        </div>
        <div class="hw-search-wrap" style="margin-bottom:14px">
          ${ICON.search}
          <input class="hw-input" id="transfer-search" type="search" value="${esc(state.transferSearch)}" placeholder="${esc(t.transferSearchPlaceholder)}" />
        </div>
        ${filteredTransfers.length === 0 ? `<div class="hw-empty"><span class="hw-meta-line">${esc(t.noTransfers)}</span></div>` : `
          <div class="hw-list">
            ${filteredTransfers.map((tr) => `
              <div class="hw-list-row">
                <div>
                  <strong>${esc(tr.name || '-')}</strong>
                  <div class="hw-meta-line">${esc(tr.nama || '')}</div>
                  <div class="hw-meta-line tabular" style="display:flex;align-items:center;gap:6px">
                    <span>${esc(tr.tarex || '')}</span>
                    ${tr.tarex ? `<button type="button" class="hw-btn ghost-link" style="padding:2px 6px;min-height:0;font-size:0.75rem" data-copy-text="${esc(tr.tarex)}">${esc(t.copyDate)}</button>` : ''}
                  </div>
                </div>
                <span class="hw-tx-amount ${tr.color === TX_WITHDRAW ? 'neg' : 'pos'}">${esc(formatIqd(tr.para))} IQD</span>
              </div>
            `).join('')}
          </div>`}
      </section>
    `;
  }

  function renderSavings() {
    const t = T();
    return `
      <div class="hw-modules-grid">
        <section class="hw-panel">
          <div class="hw-savings-hero" style="margin-bottom:18px">
            <span class="hw-kpi-label">${esc(t.savingsTitle)}</span>
            <div class="hw-savings-amount">${esc(formatIqd(state.daxelaBalance))} <span style="font-size:1rem;color:var(--text-muted)">IQD</span></div>
            <div class="hw-meta-line" style="margin-top:6px">${esc(t.daxelaSetHint)}${state.daxelaMeta && state.daxelaMeta.tarex ? ` · ${esc(state.daxelaMeta.tarex)}` : ''}</div>
          </div>
          <form id="sav-form" style="display:flex;flex-direction:column;gap:12px">
            <div class="hw-field">
              <label for="sav-amt">${esc(t.amount)}</label>
              <input class="hw-input tabular" id="sav-amt" type="number" min="1" required placeholder="${esc(t.amountPlaceholder)}" />
            </div>
            <div class="hw-inline-actions">
              <button type="button" class="hw-btn cyan" data-dax-mode="in">${esc(t.savingsDeposit)}</button>
              <button type="button" class="hw-btn danger" data-dax-mode="out">${esc(t.savingsWithdraw)}</button>
            </div>
          </form>
        </section>

        <section class="hw-panel">
          <div class="hw-savings-hero" style="margin-bottom:18px">
            <span class="hw-kpi-label">${esc(t.qstBalanceLabel)}</span>
            <div class="hw-savings-amount">${esc(formatIqd(state.qstBalance))} <span style="font-size:1rem;color:var(--text-muted)">IQD</span></div>
            <div class="hw-meta-line" style="margin-top:6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span>${esc(t.qstGlobalLabel)}: <strong class="tabular">${esc(formatIqd(state.coygshtiTotal))} IQD</strong></span>
              <button type="button" class="hw-btn ghost-link" style="padding:2px 6px;min-height:0;font-size:0.78rem" data-copy-text="${esc(state.user.uid)}">${ICON.copy} ${esc(t.copyUid)}</button>
            </div>
          </div>
          <form id="qst-form" style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px">
            <div class="hw-field">
              <label for="qst-amt">${esc(t.amount)}</label>
              <input class="hw-input tabular" id="qst-amt" type="number" min="1" required placeholder="50000" />
            </div>
            <div class="hw-field">
              <label for="qst-note">${esc(t.description)}</label>
              <input class="hw-input" id="qst-note" type="text" placeholder="${esc(t.descPlaceholder)}" />
            </div>
            <div class="hw-inline-actions">
              <button type="button" class="hw-btn primary" data-qst-mode="add">${esc(t.qstAddBtn)}</button>
              <button type="button" class="hw-btn danger" data-qst-mode="sub">${esc(t.qstSubBtn)}</button>
            </div>
          </form>
          <div class="hw-list">
            ${state.qstItems.map((pl) => `
              <div class="hw-list-row">
                <div>
                  <strong>${esc(pl.wasf || pl.name || '-')}</strong>
                  <div class="hw-meta-line tabular">${esc(pl.tarex || '')}</div>
                </div>
                <span class="hw-tx-amount ${pl.color === TX_WITHDRAW ? 'neg' : 'pos'}">${esc(formatIqd(pl.para))} IQD</span>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderRateAndCoins() {
    const t = T();
    const mq = state.memberSearch.trim().toLowerCase();
    const filteredMembers = state.members.filter((m) => {
      if (!mq) return true;
      return (
        String(m.name || '').toLowerCase().includes(mq) ||
        String(m.number || '').toLowerCase().includes(mq) ||
        String(m.uid || '').toLowerCase().includes(mq)
      );
    });
    const selected = state.members.find((m) => m.uid === state.selectedMemberUid) || null;

    return `
      <div class="hw-modules-grid">
        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.membersTitle)}</h2>
            <span class="hw-meta-line tabular">${filteredMembers.length}</span>
          </div>
          <div class="hw-search-wrap" style="margin-bottom:12px">
            ${ICON.search}
            <input class="hw-input" id="member-search" type="search" value="${esc(state.memberSearch)}" placeholder="${esc(t.membersSearchPlaceholder)}" />
          </div>
          <div class="hw-list" style="max-height:320px;overflow:auto;margin-bottom:16px">
            ${filteredMembers.map((m) => `
              <div class="hw-list-row" style="cursor:pointer;${state.selectedMemberUid === m.uid ? 'border-color:var(--accent-cyan);background:rgba(56,189,248,0.08)' : ''}" data-select-member="${esc(m.uid)}">
                <div>
                  <strong>${esc(m.name || m.uid)}</strong>
                  <div class="hw-meta-line tabular">${esc(m.number || m.uid)}</div>
                </div>
                <div class="hw-inline-actions">
                  <span class="hw-tx-amount pos">${esc(formatIqd(m.para))} IQD</span>
                  <button type="button" class="hw-btn ghost-link" style="padding:2px 6px;min-height:0" data-copy-text="${esc(m.uid)}" title="${esc(t.copyUid)}">${ICON.copy}</button>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="hw-receipt-grid" style="margin-bottom:12px">
            <div class="hw-receipt-row">
              <span>${esc(t.selectedMember)}</span>
              <strong>${esc(selected ? (selected.name || selected.uid) : t.selectMemberHint)}</strong>
            </div>
          </div>
          <form id="p2p-form" style="display:flex;flex-direction:column;gap:12px">
            <div class="hw-field">
              <label for="p2p-amt">${esc(t.amount)}</label>
              <input class="hw-input tabular" id="p2p-amt" type="number" min="1" placeholder="${esc(t.amountPlaceholder)}" />
            </div>
            <div class="hw-field">
              <label for="p2p-note">${esc(t.transferNote)}</label>
              <input class="hw-input" id="p2p-note" type="text" placeholder="${esc(t.descPlaceholder)}" />
            </div>
            <div class="hw-inline-actions" style="flex-wrap:wrap">
              <button type="button" class="hw-btn primary" id="btn-p2p-send" ${!selected ? 'disabled' : ''}>${esc(t.sendTransferBtn)}</button>
              <button type="button" class="hw-btn danger" id="btn-p2p-withdraw" ${!selected ? 'disabled' : ''}>${esc(t.withdrawMemberBtn)}</button>
              <button type="button" class="hw-btn amber" id="btn-p2p-request" ${!selected ? 'disabled' : ''}>${esc(t.sendRequestBtn)}</button>
            </div>
          </form>
        </section>

        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.rateTitle)}</h2>
          </div>
          <form id="rate-form" style="display:flex;flex-direction:column;gap:14px">
            <div class="hw-field">
              <label for="rate-input">${esc(t.rateCurrent)}</label>
              <input class="hw-input tabular" id="rate-input" type="number" min="1" step="any" value="${esc(state.dollarRate)}" required />
            </div>
            <button type="submit" class="hw-btn primary">${esc(t.rateUpdateBtn)}</button>
          </form>

          <hr style="border:0;border-top:1px solid var(--border-subtle);margin:20px 0" />

          <h3 style="margin:0 0 12px;font-size:1rem">${esc(t.converterTitle)}</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div class="hw-field">
              <label for="conv-iqd">${esc(t.iqdLabel)}</label>
              <input class="hw-input tabular" id="conv-iqd" type="number" value="${esc(state.convIqd)}" />
            </div>
            <div class="hw-field">
              <label for="conv-usd">${esc(t.usdLabel)}</label>
              <input class="hw-input tabular" id="conv-usd" type="number" step="any" value="${esc(state.convUsd)}" />
            </div>
          </div>

          <hr style="border:0;border-top:1px solid var(--border-subtle);margin:20px 0" />

          <h3 style="margin:0 0 8px;font-size:1rem">${esc(t.quickTopupTitle)}</h3>
          <p class="hw-meta-line" style="margin-bottom:12px">${esc(t.quickTopupDesc)}</p>
          <form id="topup-form" style="display:flex;flex-direction:column;gap:12px">
            <div class="hw-field">
              <label for="topup-amt">${esc(t.amount)}</label>
              <input class="hw-input tabular" id="topup-amt" type="number" min="1" required placeholder="50000" />
            </div>
            <div class="hw-field">
              <label for="topup-note">${esc(t.description)}</label>
              <input class="hw-input" id="topup-note" type="text" value="Addcoins Top-Up" />
            </div>
            <button type="submit" class="hw-btn cyan">${ICON.dollar} ${esc(t.btnAdd)}</button>
          </form>
        </section>
      </div>
    `;
  }

  function renderTools() {
    const t = T();
    const base = parseNum(state.discPrice, 0);
    const pct = Math.max(0, Math.min(100, parseNum(state.discPct, 0)));
    const discAmt = (base * pct) / 100;
    const finalAmt = base - discAmt;
    const txCount = state.transactions.length;
    const totalVolume = state.transactions.reduce((acc, tx) => acc + parseNum(tx.para, 0), 0);
    const avg = txCount > 0 ? totalVolume / txCount : 0;
    const presetPcts = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70];

    return `
      <div class="hw-modules-grid">
        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.discountTitle)}</h2>
            <button type="button" class="hw-btn ghost-link" id="btn-disc-clear">${esc(t.clearBtn)}</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px">
            <div class="hw-field">
              <label for="disc-price">${esc(t.originalPrice)}</label>
              <input class="hw-input tabular" id="disc-price" type="number" min="0" value="${esc(state.discPrice)}" />
            </div>
            <div class="hw-field">
              <label for="disc-pct">${esc(t.discountPct)}</label>
              <input class="hw-input tabular" id="disc-pct" type="number" min="0" max="100" value="${esc(state.discPct)}" />
            </div>
            <div class="hw-quick-amounts" style="flex-wrap:wrap">
              ${presetPcts.map((p) => `<button type="button" class="hw-quick-btn ${Number(state.discPct) === p ? 'active' : ''}" data-disc-preset="${p}">${p}%</button>`).join('')}
            </div>
            <div class="hw-receipt-grid">
              <div class="hw-receipt-row"><span>${esc(t.discountAmount)}</span><strong class="tabular" id="disc-out-amt" style="color:var(--accent-rose)">${esc(formatIqd(discAmt))} IQD</strong></div>
              <div class="hw-receipt-row"><span>${esc(t.finalPrice)}</span><strong class="tabular" id="disc-out-final" style="color:var(--accent-emerald)">${esc(formatIqd(finalAmt))} IQD</strong></div>
            </div>
          </div>
        </section>

        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.profileTitle)}</h2>
          </div>
          <div class="hw-receipt-grid" style="margin-bottom:14px">
            <div class="hw-receipt-row"><span>${esc(t.fullName)}</span><strong>${esc(state.profile.name)}</strong></div>
            <div class="hw-receipt-row"><span>${esc(t.email)}</span><span class="tabular" dir="ltr">${esc(state.user.email || '-')}</span></div>
            <div class="hw-receipt-row"><span>${esc(t.phoneNumber)}</span><span class="tabular" dir="ltr">${esc(state.profile.number || '-')}</span></div>
            <div class="hw-receipt-row"><span>UID</span><span style="display:flex;align-items:center;gap:6px"><code class="tabular" style="font-size:0.78rem">${esc(state.user.uid)}</code><button type="button" class="hw-btn ghost-link" style="padding:2px 6px;min-height:0" data-copy-text="${esc(state.user.uid)}">${ICON.copy}</button></span></div>
            <div class="hw-receipt-row"><span>${esc(t.profileStatus)}</span><span class="hw-status-text">${esc(t.profileActive)}</span></div>
            <div class="hw-receipt-row"><span>${esc(t.developerLabel)}</span><a href="https://t.me/Ayoub_Programmer" target="_blank" rel="noopener noreferrer" style="color:var(--accent-cyan);text-decoration:none">@Ayoub_Programmer</a></div>
          </div>

          <form id="pin-save-form" style="display:flex;gap:8px;align-items:end;margin-bottom:16px">
            <div class="hw-field" style="flex:1">
              <label for="profile-pin-input">${esc(t.walletPin)}</label>
              <input class="hw-input tabular" id="profile-pin-input" type="password" inputmode="numeric" dir="ltr" value="${esc(state.profile.PIN)}" placeholder="${esc(t.pinNotSet)}" />
            </div>
            <button type="submit" class="hw-btn blue">${esc(t.pinSaveBtn)}</button>
            ${state.profile.PIN ? `<button type="button" class="hw-btn amber" id="btn-lock-now">${ICON.lock}</button>` : ''}
          </form>

          <hr style="border:0;border-top:1px solid var(--border-subtle);margin:14px 0" />

          <div class="hw-receipt-grid" style="margin-bottom:14px">
            <div class="hw-receipt-row"><span>${esc(t.txCount)}</span><strong class="tabular">${txCount}</strong></div>
            <div class="hw-receipt-row"><span>${esc(t.avgTx)}</span><strong class="tabular">${esc(formatIqd(avg))} IQD</strong></div>
            <div class="hw-receipt-row"><span>${esc(t.netFlow)}</span><strong class="tabular">${esc(formatIqd(state.profile.zyadkrn - state.profile.kamkrdn))} IQD</strong></div>
          </div>
          <div class="hw-inline-actions" style="flex-wrap:wrap">
            <button type="button" class="hw-btn blue" id="btn-export-json">${esc(t.exportJson)}</button>
            <button type="button" class="hw-btn" id="btn-print-tools">${ICON.printer} ${esc(t.print)}</button>
            ${state.mode === 'local' ? `<button type="button" class="hw-btn danger" id="btn-reset-local">${esc(t.resetLocal)}</button>` : ''}
          </div>
        </section>
      </div>
    `;
  }

  function renderApp() {
    const t = T();
    const tabs = [
      ['overview', t.navOverview, ICON.wallet, 0],
      ['requests', t.navRequests, ICON.arrows, state.requests.length],
      ['savings', t.navSavings, ICON.piggy, 0],
      ['rate', t.navRate, ICON.dollar, 0],
      ['tools', t.navTools, ICON.user, 0],
    ];

    const bodyHtml =
      state.tab === 'requests'
        ? renderRequests()
        : state.tab === 'savings'
          ? renderSavings()
          : state.tab === 'rate'
            ? renderRateAndCoins()
            : state.tab === 'tools'
              ? renderTools()
              : renderOverview();

    return `
      <div class="hw-shell">
        <header class="hw-topbar">
          <div class="hw-topbar-inner">
            <a href="#overview" class="hw-brand" data-tab="overview">${esc(t.brand)}</a>
            <nav class="hw-nav" aria-label="Main">
              ${tabs.map(([id, label, , cnt]) => `
                <button type="button" class="hw-nav-link ${state.tab === id ? 'active' : ''}" data-tab="${id}">
                  ${esc(label)}${cnt > 0 ? `<span class="hw-nav-count">(${cnt})</span>` : ''}
                </button>`).join('')}
            </nav>
            <button type="button" class="hw-header-cta" id="btn-signout">${esc(t.signOut)}</button>
          </div>
        </header>

        <main class="hw-main">
          <div class="hw-toolbar">
            <div class="hw-greeting">
              <h1>${esc(state.profile.name || t.brand)}</h1>
              <div class="hw-meta-line">
                <span>${esc(t.subtitle)}</span>
                <span>·</span>
                <span>${esc(state.mode === 'firebase' ? t.liveModeBadge : t.localModeBadge)}</span>
              </div>
            </div>
            <div class="hw-toolbar-actions">
              <div class="hw-seg">
                ${['ckb', 'ar', 'en'].map((lc) => `<button type="button" class="hw-seg-btn ${state.lang === lc ? 'active' : ''}" data-lang="${lc}">${lc === 'ckb' ? 'کوردی' : lc === 'ar' ? 'عربي' : 'EN'}</button>`).join('')}
              </div>
              <button type="button" class="hw-icon-btn" id="btn-theme">${state.theme === 'dark' ? ICON.sun : ICON.moon} ${esc(state.theme === 'dark' ? t.light : t.dark)}</button>
            </div>
          </div>

          ${state.updateNotice && !state.updateDismissed ? `
            <div class="hw-alert-strip" style="margin-bottom:16px">
              <div>
                <strong>${esc(state.updateNotice.title || t.updateAvailable)}${state.updateNotice.version ? ` (v${esc(state.updateNotice.version)})` : ''}</strong>
                <div class="hw-meta-line">${esc(state.updateNotice.message)}</div>
              </div>
              <div class="hw-inline-actions">
                ${state.updateNotice.link && /^https?:\/\//i.test(state.updateNotice.link)
                  ? `<a class="hw-btn primary" href="${esc(state.updateNotice.link)}" target="_blank" rel="noopener noreferrer">${esc(t.updateBtn)}</a>`
                  : ''}
                <button type="button" class="hw-btn" id="btn-dismiss-notify">${esc(t.dismissBtn)}</button>
              </div>
            </div>` : ''}

          ${bodyHtml}
        </main>

        <footer class="hw-footer">
          <span>${esc(t.footerText)}</span>
          <span class="tabular">ayoubi.site/hisaby</span>
        </footer>

        <nav class="hw-mobile-nav" aria-label="Mobile Navigation">
          ${tabs.map(([id, label, icon, cnt]) => `
            <button type="button" class="hw-mobile-tab ${state.tab === id ? 'active' : ''}" data-tab="${id}">
              ${icon}
              <span>${esc(label)}${cnt > 0 ? ` <span class="hw-nav-count">${cnt}</span>` : ''}</span>
            </button>`).join('')}
        </nav>
      </div>
    `;
  }

  function render() {
    applyDocPrefs();
    const root = document.getElementById('app');
    if (!root) return;
    if (!state.ready) {
      root.innerHTML = `<div class="hw-boot"><div class="hw-boot-title">${esc(T().brand)}</div><div class="hw-meta-line">${esc(T().loading)}</div></div>`;
      return;
    }
    if (!state.user) {
      root.innerHTML = renderAuthScreen();
    } else if (String(state.profile.band || '').toLowerCase() === 'enable') {
      root.innerHTML = renderAccountStoppedScreen();
    } else if (state.pinLocked && state.profile.PIN) {
      root.innerHTML = renderPinLockScreen();
    } else {
      root.innerHTML = renderApp();
    }
    bindEvents();
  }

  // ---------- EVENT BINDING ----------
  function bindEvents() {
    // Language switcher
    document.querySelectorAll('[data-lang]').forEach((el) => {
      el.addEventListener('click', () => {
        state.lang = el.getAttribute('data-lang');
        writeStorage(LS_LANG, state.lang);
        render();
      });
    });

    // Theme toggle
    const btnTheme = document.getElementById('btn-theme');
    if (btnTheme) {
      btnTheme.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        writeStorage(LS_THEME, state.theme);
        render();
      });
    }

    // Auth mode tabs
    document.querySelectorAll('[data-auth-mode]').forEach((el) => {
      el.addEventListener('click', () => {
        state.authMode = el.getAttribute('data-auth-mode');
        state.authError = '';
        state.authSuccess = '';
        render();
      });
    });

    const btnForgotMode = document.getElementById('btn-forgot-mode');
    if (btnForgotMode) {
      btnForgotMode.addEventListener('click', () => {
        state.authMode = 'reset';
        state.authError = '';
        state.authSuccess = '';
        render();
      });
    }

    const btnTogglePass = document.getElementById('btn-toggle-pass');
    if (btnTogglePass) {
      btnTogglePass.addEventListener('click', () => {
        const emailVal = (document.getElementById('auth-email') || {}).value || '';
        const passVal = (document.getElementById('auth-pass') || {}).value || '';
        const nameVal = (document.getElementById('auth-name') || {}).value || '';
        state.showPassword = !state.showPassword;
        render();
        const eEl = document.getElementById('auth-email');
        const pEl = document.getElementById('auth-pass');
        const nEl = document.getElementById('auth-name');
        if (eEl) eEl.value = emailVal;
        if (pEl) pEl.value = passVal;
        if (nEl) nEl.value = nameVal;
      });
    }

    const btnDismissNotify = document.getElementById('btn-dismiss-notify');
    if (btnDismissNotify) {
      btnDismissNotify.addEventListener('click', () => {
        state.updateDismissed = true;
        render();
      });
    }

    // Unified Auth form (Firebase Auth live + Local Auth fallback)
    const authForm = document.getElementById('auth-form');
    if (authForm) {
      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const t = T();
        state.authError = '';
        state.authSuccess = '';

        const emailEl = document.getElementById('auth-email');
        const passEl = document.getElementById('auth-pass');
        const nameEl = document.getElementById('auth-name');
        const email = emailEl ? emailEl.value.trim().toLowerCase() : '';
        const pass = passEl ? passEl.value : '';

        // Bug fix from MainActivity.java: validate email properly before password reset
        if (state.authMode === 'reset') {
          if (!isValidEmail(email)) {
            state.authError = t.authBadEmail;
            render();
            return;
          }
          if (state.mode !== 'firebase' || !fbAuth) {
            state.authSuccess = t.resetLocalNotice;
            render();
            return;
          }
          state.authBusy = true;
          render();
          try {
            await fbAuth.sendPasswordResetEmail(email);
            state.authSuccess = t.resetSent;
            showToast(t.resetSent, 'ok');
            startResetCooldown(10); // matches MainActivity.java 10s cooldown
          } catch (err) {
            state.authError = translateAuthError(err);
          } finally {
            state.authBusy = false;
            render();
          }
          return;
        }

        // Bug fix from MainActivity.java: validate BOTH email and password
        if (!email || !pass) {
          state.authError = t.authNeedFields;
          render();
          return;
        }
        if (!isValidEmail(email)) {
          state.authError = t.authBadEmail;
          render();
          return;
        }
        if (pass.length < 6) {
          state.authError = t.authBadPass;
          render();
          return;
        }

        if (state.mode === 'firebase' && fbAuth) {
          state.authBusy = true;
          render();
          try {
            if (state.authMode === 'signup') {
              const name = (nameEl && nameEl.value.trim()) || email.split('@')[0];
              const number = ((document.getElementById('auth-phone') || {}).value || '').trim();
              const pinVal = ((document.getElementById('auth-pin') || {}).value || '').trim();
              const cred = await fbAuth.createUserWithEmailAndPassword(email, pass);
              const key = fbDb.ref('andam').push().key;
              // Exact CreateActivity.java fields!
              await fbDb.ref(`andam/${cred.user.uid}`).update({
                uid: cred.user.uid,
                band: 'Disable',
                name,
                number,
                para: '0',
                kamkrdn: '0',
                zyadkrn: '0',
                key,
                PIN: pinVal,
              });
              showToast(t.authCreated, 'ok');
            } else {
              await fbAuth.signInWithEmailAndPassword(email, pass);
              showToast(t.authWelcome, 'ok');
            }
          } catch (err) {
            state.authError = translateAuthError(err);
          } finally {
            state.authBusy = false;
            render();
          }
        } else {
          // Local mode account simulation
          localDb.accounts = localDb.accounts || {};
          localDb.andam = localDb.andam || {};
          const digest = simplePassDigest(pass);
          if (state.authMode === 'signup') {
            if (localDb.accounts[email]) {
              state.authError = t.authEmailExists;
              render();
              return;
            }
            const name = (nameEl && nameEl.value.trim()) || email.split('@')[0];
            const number = ((document.getElementById('auth-phone') || {}).value || '').trim();
            const pinVal = ((document.getElementById('auth-pin') || {}).value || '').trim();
            const uid = genId('local_u');
            localDb.accounts[email] = { uid, email, name, passHash: digest };
            localDb.user = { uid, email, name };
            localDb.andam[uid] = { uid, band: 'Disable', name, number, para: '0', kamkrdn: '0', zyadkrn: '0', key: uid, PIN: pinVal };
            saveLocalDb(localDb);
            state.user = localDb.user;
            syncLocalIntoState();
            showToast(t.authCreated, 'ok');
            render();
          } else {
            const acc = localDb.accounts[email];
            if (!acc || acc.passHash !== digest) {
              state.authError = t.authWrongCreds;
              render();
              return;
            }
            localDb.user = { uid: acc.uid, email: acc.email, name: acc.name };
            saveLocalDb(localDb);
            state.user = localDb.user;
            syncLocalIntoState();
            showToast(t.authWelcome, 'ok');
            render();
          }
        }
      });
    }

    // One-click guest entry in local mode
    const btnLocalGuest = document.getElementById('btn-local-guest');
    if (btnLocalGuest) {
      btnLocalGuest.addEventListener('click', () => {
        localDb.andam = localDb.andam || {};
        const name = (localDb.andam.local_wallet_owner && localDb.andam.local_wallet_owner.name) || 'خاوەنی واڵێت';
        localDb.user = { uid: 'local_wallet_owner', name, email: 'local@hisaby' };
        localDb.andam.local_wallet_owner = Object.assign(
          { uid: 'local_wallet_owner', para: '0', kamkrdn: '0', zyadkrn: '0' },
          localDb.andam.local_wallet_owner,
          { name }
        );
        saveLocalDb(localDb);
        state.user = localDb.user;
        syncLocalIntoState();
        render();
      });
    }

    // Navigation tabs
    document.querySelectorAll('[data-tab]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        state.tab = el.getAttribute('data-tab');
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Sign out
    const btnOut = document.getElementById('btn-signout');
    if (btnOut) {
      btnOut.addEventListener('click', () => {
        openConfirmModal({
          title: T().signOut,
          message: T().toastLogoutConfirm,
          confirmLabel: T().signOut,
          danger: true,
          onConfirm: async () => {
            detachFirebaseListeners();
            if (state.mode === 'firebase' && fbAuth) {
              await fbAuth.signOut();
            } else {
              localDb.user = null;
              saveLocalDb(localDb);
              state.user = null;
              state.authMode = 'signin';
              state.authError = '';
              state.authSuccess = '';
              render();
            }
          },
        });
      });
    }

    // Toggle balance privacy
    const btnEye = document.getElementById('btn-toggle-bal');
    if (btnEye) {
      btnEye.addEventListener('click', () => {
        state.hideBalance = !state.hideBalance;
        writeStorage(LS_HIDE_BAL, state.hideBalance ? '1' : '0');
        render();
      });
    }

    // Quick amounts
    document.querySelectorAll('[data-quick-amt]').forEach((el) => {
      el.addEventListener('click', () => {
        const input = document.getElementById('tx-amount');
        if (input) input.value = el.getAttribute('data-quick-amt');
      });
    });

    // Transaction submit buttons
    document.querySelectorAll('[data-tx-submit]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const kind = btn.getAttribute('data-tx-submit');
        const nameEl = document.getElementById('tx-name');
        const amtEl = document.getElementById('tx-amount');
        const descEl = document.getElementById('tx-desc');
        const ok = await createTransaction(kind, nameEl?.value, amtEl?.value, descEl?.value);
        if (ok && amtEl && descEl) {
          amtEl.value = '';
          descEl.value = '';
        }
      });
    });

    // Search & filter
    const searchEl = document.getElementById('tx-search');
    if (searchEl) {
      searchEl.addEventListener('input', () => {
        state.searchQuery = searchEl.value;
        const pos = searchEl.selectionStart;
        render();
        const next = document.getElementById('tx-search');
        if (next) {
          next.focus();
          try {
            next.setSelectionRange(pos, pos);
          } catch {}
        }
      });
    }

    document.querySelectorAll('[data-type-filter]').forEach((el) => {
      el.addEventListener('click', () => {
        state.typeFilter = el.getAttribute('data-type-filter');
        render();
      });
    });

    // Delete transaction
    document.querySelectorAll('[data-del-tx]').forEach((el) => {
      el.addEventListener('click', () => {
        const key = el.getAttribute('data-del-tx');
        openConfirmModal({
          title: T().deleteTitle,
          message: T().deleteMsg,
          confirmLabel: T().confirmDelete,
          danger: true,
          onConfirm: () => deleteTransactionByKey(key),
        });
      });
    });

    // Requests accept/reject
    document.querySelectorAll('[data-req-accept]').forEach((el) => {
      el.addEventListener('click', () => {
        const key = el.getAttribute('data-req-accept');
        const req = state.requests.find((r) => r._nodeKey === key);
        if (!req) return;
        openConfirmModal({
          title: T().accept,
          message: `${req.name || req.uidchallenger} — ${formatIqd(req.para)} IQD`,
          confirmLabel: T().accept,
          onConfirm: () => acceptRequest(req),
        });
      });
    });

    document.querySelectorAll('[data-req-reject]').forEach((el) => {
      el.addEventListener('click', () => {
        const key = el.getAttribute('data-req-reject');
        const req = state.requests.find((r) => r._nodeKey === key);
        if (!req) return;
        openConfirmModal({
          title: T().reject,
          message: `${req.name || req.uidchallenger} — ${formatIqd(req.para)} IQD`,
          confirmLabel: T().reject,
          danger: true,
          onConfirm: () => rejectRequest(req),
        });
      });
    });

    // Create challenge request
    const reqForm = document.getElementById('req-form');
    if (reqForm) {
      reqForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const targetUid = document.getElementById('req-uid').value;
        const name = document.getElementById('req-name').value;
        const amt = document.getElementById('req-amount').value;
        const ok = await createChallengeRequest(targetUid, name, amt);
        if (ok) reqForm.reset();
      });
    }

    // Year filter on ledger
    const yearSel = document.getElementById('tx-year-filter');
    if (yearSel) {
      yearSel.addEventListener('change', () => {
        state.yearFilter = yearSel.value;
        render();
      });
    }

    // Copy buttons (UID, dates)
    document.querySelectorAll('[data-copy-text]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        copyText(el.getAttribute('data-copy-text'));
      });
    });

    // PIN unlock screen
    const pinUnlockForm = document.getElementById('pin-unlock-form');
    if (pinUnlockForm) {
      pinUnlockForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const entered = (document.getElementById('pin-unlock-input') || {}).value || '';
        if (entered === String(state.profile.PIN)) {
          state.pinLocked = false;
          state.pinError = '';
          showToast(T().pinUnlocked, 'ok');
          render();
        } else {
          state.pinError = T().pinWrong;
          render();
        }
      });
    }

    const btnPinSignout = document.getElementById('btn-pin-signout');
    if (btnPinSignout) {
      btnPinSignout.addEventListener('click', async () => {
        detachFirebaseListeners();
        state.pinLocked = false;
        if (state.mode === 'firebase' && fbAuth) {
          await fbAuth.signOut();
        } else {
          localDb.user = null;
          saveLocalDb(localDb);
          state.user = null;
          render();
        }
      });
    }

    // Profile PIN save & lock now
    const pinSaveForm = document.getElementById('pin-save-form');
    if (pinSaveForm) {
      pinSaveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = (document.getElementById('profile-pin-input') || {}).value || '';
        saveWalletPin(val);
      });
    }
    const btnLockNow = document.getElementById('btn-lock-now');
    if (btnLockNow) {
      btnLockNow.addEventListener('click', () => {
        state.pinLocked = true;
        state.pinError = '';
        render();
      });
    }

    // Transfer history search (ParazyadkrawakanActivity)
    const trSearch = document.getElementById('transfer-search');
    if (trSearch) {
      trSearch.addEventListener('input', () => {
        state.transferSearch = trSearch.value;
        const pos = trSearch.selectionStart;
        render();
        const next = document.getElementById('transfer-search');
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch {}
        }
      });
    }

    // Members search & selection (AddcoinsActivity)
    const mSearch = document.getElementById('member-search');
    if (mSearch) {
      mSearch.addEventListener('input', () => {
        state.memberSearch = mSearch.value;
        const pos = mSearch.selectionStart;
        render();
        const next = document.getElementById('member-search');
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch {}
        }
      });
    }

    document.querySelectorAll('[data-select-member]').forEach((el) => {
      el.addEventListener('click', () => {
        state.selectedMemberUid = el.getAttribute('data-select-member');
        render();
      });
    });

    const btnP2pSend = document.getElementById('btn-p2p-send');
    if (btnP2pSend) {
      btnP2pSend.addEventListener('click', async () => {
        const ok = await transferToMember(
          state.selectedMemberUid,
          document.getElementById('p2p-amt')?.value,
          document.getElementById('p2p-note')?.value
        );
        if (ok) {
          const a = document.getElementById('p2p-amt');
          const n = document.getElementById('p2p-note');
          if (a) a.value = '';
          if (n) n.value = '';
        }
      });
    }
    const btnP2pWithdraw = document.getElementById('btn-p2p-withdraw');
    if (btnP2pWithdraw) {
      btnP2pWithdraw.addEventListener('click', async () => {
        const ok = await withdrawFromMember(
          state.selectedMemberUid,
          document.getElementById('p2p-amt')?.value,
          document.getElementById('p2p-note')?.value
        );
        if (ok) {
          const a = document.getElementById('p2p-amt');
          const n = document.getElementById('p2p-note');
          if (a) a.value = '';
          if (n) n.value = '';
        }
      });
    }
    const btnP2pReq = document.getElementById('btn-p2p-request');
    if (btnP2pReq) {
      btnP2pReq.addEventListener('click', async () => {
        const ok = await createChallengeRequest(
          state.selectedMemberUid,
          state.profile.name,
          document.getElementById('p2p-amt')?.value
        );
        if (ok) {
          const a = document.getElementById('p2p-amt');
          if (a) a.value = '';
        }
      });
    }

    // Daxela (single 'l')
    document.querySelectorAll('[data-dax-mode]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ok = await mutateDaxela(btn.getAttribute('data-dax-mode'), document.getElementById('sav-amt')?.value);
        if (ok && document.getElementById('sav-amt')) document.getElementById('sav-amt').value = '';
      });
    });

    // Qst (exact AqsatActivity node)
    document.querySelectorAll('[data-qst-mode]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ok = await mutateQst(
          btn.getAttribute('data-qst-mode'),
          document.getElementById('qst-amt')?.value,
          document.getElementById('qst-note')?.value
        );
        if (ok) {
          if (document.getElementById('qst-amt')) document.getElementById('qst-amt').value = '';
          if (document.getElementById('qst-note')) document.getElementById('qst-note').value = '';
        }
      });
    });

    // Rate & Converter (AddcoinsActivity dollar/dollar)
    const rateForm = document.getElementById('rate-form');
    if (rateForm) {
      rateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        updateDollarRate(document.getElementById('rate-input').value);
      });
    }

    const convIqd = document.getElementById('conv-iqd');
    const convUsd = document.getElementById('conv-usd');
    if (convIqd && convUsd) {
      convIqd.addEventListener('input', () => {
        state.convIqd = convIqd.value;
        const usd = calcUsdFromIqd(convIqd.value, state.dollarRate);
        state.convUsd = usd.toFixed(2);
        convUsd.value = state.convUsd;
      });
      convUsd.addEventListener('input', () => {
        state.convUsd = convUsd.value;
        const iqd = Math.round(parseNum(convUsd.value, 0) * state.dollarRate);
        state.convIqd = String(iqd);
        convIqd.value = state.convIqd;
      });
    }

    const topupForm = document.getElementById('topup-form');
    if (topupForm) {
      topupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const ok = await createTransaction(
          TX_ADD,
          state.profile.name || 'Wallet',
          document.getElementById('topup-amt').value,
          document.getElementById('topup-note').value || 'Addcoins'
        );
        if (ok) document.getElementById('topup-amt').value = '';
      });
    }

    // Discount calculator (DashkanActivity 5%..70% presets + clear)
    const discPrice = document.getElementById('disc-price');
    const discPct = document.getElementById('disc-pct');
    const updateDisc = () => {
      if (!discPrice || !discPct) return;
      state.discPrice = discPrice.value;
      state.discPct = discPct.value;
      const base = parseNum(state.discPrice, 0);
      const pct = Math.max(0, Math.min(100, parseNum(state.discPct, 0)));
      const d = (base * pct) / 100;
      const f = base - d;
      const outA = document.getElementById('disc-out-amt');
      const outF = document.getElementById('disc-out-final');
      if (outA) outA.textContent = `${formatIqd(d)} IQD`;
      if (outF) outF.textContent = `${formatIqd(f)} IQD`;
    };
    if (discPrice) discPrice.addEventListener('input', updateDisc);
    if (discPct) discPct.addEventListener('input', updateDisc);
    document.querySelectorAll('[data-disc-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.discPct = btn.getAttribute('data-disc-preset');
        render();
      });
    });
    const btnDiscClear = document.getElementById('btn-disc-clear');
    if (btnDiscClear) {
      btnDiscClear.addEventListener('click', () => {
        state.discPrice = '0';
        state.discPct = '0';
        render();
      });
    }

    // Exports & print
    const btnCsv = document.getElementById('btn-export-csv');
    if (btnCsv) btnCsv.addEventListener('click', exportCsv);
    const btnPrint = document.getElementById('btn-print');
    if (btnPrint) btnPrint.addEventListener('click', () => window.print());
    const btnPrintTools = document.getElementById('btn-print-tools');
    if (btnPrintTools) btnPrintTools.addEventListener('click', () => window.print());
    const btnJson = document.getElementById('btn-export-json');
    if (btnJson) btnJson.addEventListener('click', exportJsonBackup);

    const btnReset = document.getElementById('btn-reset-local');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        openConfirmModal({
          title: T().resetLocal,
          message: T().toastResetConfirm,
          confirmLabel: T().confirmDelete,
          danger: true,
          onConfirm: () => {
            localDb = defaultLocalDb();
            saveLocalDb(localDb);
            syncLocalIntoState();
            render();
            showToast('✓', 'ok');
          },
        });
      });
    }
  }

  // ---------- BOOT ----------
  function init() {
    applyDocPrefs();
    if (state.mode === 'firebase') {
      try {
        fbApp = window.firebase.initializeApp(HISABY_FIREBASE_CONFIG, 'hisaby-wallet-app');
        fbAuth = fbApp.auth();
        fbDb = fbApp.database();
        fbAuth.onAuthStateChanged((user) => {
          state.ready = true;
          if (!user) {
            detachFirebaseListeners();
            state.user = null;
            render();
            return;
          }
          state.user = {
            uid: user.uid,
            email: user.email || '',
            name: user.displayName || (user.email ? user.email.split('@')[0] : 'User'),
          };
          attachFirebaseListeners(user.uid);
          render();
        });
      } catch {
        state.mode = 'local';
        state.user = localDb.user;
        syncLocalIntoState();
        state.ready = true;
        render();
      }
    } else {
      state.user = localDb.user;
      syncLocalIntoState();
      state.ready = true;
      render();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
