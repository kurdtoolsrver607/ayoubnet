/* ==========================================================================
   Hisaby Wallet (com.my.fvipwallet) — Modern Web Migration
   Target URL: https://ayoubi.site/hisaby/
   Preserves exact Sketchware Pro Firebase RTDB schema:
     - andam/{uid}           -> { uid, name, para, kamkrdn, zyadkrn }
     - casher/{key}          -> { key, uid, name, para, wasf, tarex, color }
     - dollar/{id}           -> { dollar }
     - challeng/{uid}        -> { uid, uidchallenger, name, para, paraall }
     - zyadkraw/{key}        -> { uid, para, name, nama, color, tarex }
     - zyadkraw2/{uid}       -> { uid, name, nama }
     - daxella/{uid}/{id}    -> { id, uid, name, amount, type, note, tarex }
     - aqsat/{uid}/{id}      -> { id, uid, name, total, paid, note, tarex }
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
      enterLocalMode: 'تاقیکردنەوە لە دۆخی ناوخۆیی',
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
      enterLocalMode: 'تجربة في الوضع المحلي',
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
      enterLocalMode: 'Open Local Workspace',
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
      user: {
        uid: 'local_wallet_owner',
        name: 'خاوەنی واڵێت',
        email: 'local@hisaby',
      },
      andam: {
        local_wallet_owner: {
          uid: 'local_wallet_owner',
          name: 'خاوەنی واڵێت',
          para: '0',
          kamkrdn: '0',
          zyadkrn: '0',
        },
      },
      dollar: {
        main: { dollar: '1500' },
      },
      casher: {},
      challeng: {},
      zyadkraw: {},
      daxella: {
        local_wallet_owner: {},
      },
      aqsat: {
        local_wallet_owner: {},
      },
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

  // ---------- APPLICATION STATE ----------
  const state = {
    mode: HAS_FIREBASE_CONFIG ? 'firebase' : 'local',
    ready: false,
    lang: readStorage(LS_LANG, 'ckb'),
    theme: readStorage(LS_THEME, 'dark'),
    hideBalance: readStorage(LS_HIDE_BAL, '0') === '1',
    tab: 'overview', // overview | requests | savings | rate | tools
    authMode: 'signin', // signin | signup
    authError: '',
    user: null, // { uid, email, name }
    profile: { uid: '', name: '', para: 0, kamkrdn: 0, zyadkrn: 0 },
    dollarRate: 1500,
    dollarKey: 'main',
    transactions: [], // filtered to current user, sorted newest-first
    requests: [], // incoming challeng items
    transfers: [], // zyadkraw items for current user
    savingsItems: [], // daxella items
    aqsatItems: [], // aqsat plans
    searchQuery: '',
    typeFilter: 'all', // all | مضاف | سحب | دفع
    receipt: null, // { amount, to, date } -> SendedActivity view
    convIqd: '150000',
    convUsd: '100.00',
    discPrice: '100000',
    discPct: '10',
  };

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

  function syncLocalIntoState() {
    if (!state.user) return;
    const uid = state.user.uid;
    const p = (localDb.andam && localDb.andam[uid]) || {
      uid,
      name: state.user.name,
      para: '0',
      kamkrdn: '0',
      zyadkrn: '0',
    };
    state.profile = {
      uid,
      name: p.name || state.user.name,
      para: parseNum(p.para, 0),
      kamkrdn: parseNum(p.kamkrdn, 0),
      zyadkrn: parseNum(p.zyadkrn, 0),
    };
    const dKeys = Object.keys(localDb.dollar || {});
    state.dollarKey = dKeys[0] || 'main';
    state.dollarRate = Math.max(1, parseNum(localDb.dollar?.[state.dollarKey]?.dollar, 1500));

    state.transactions = Object.values(localDb.casher || {})
      .filter((item) => item && item.uid === uid)
      .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0) || String(b.key || '').localeCompare(String(a.key || '')));

    state.requests = Object.entries(localDb.challeng || {})
      .map(([k, v]) => Object.assign({ _nodeKey: k }, v))
      .filter((r) => r && r.uid === uid);

    state.transfers = Object.values(localDb.zyadkraw || {})
      .filter((tr) => tr && (tr.uid === uid || tr.senderUid === uid))
      .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));

    state.savingsItems = Object.values(localDb.daxella?.[uid] || {})
      .filter(Boolean)
      .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));

    state.aqsatItems = Object.values(localDb.aqsat?.[uid] || {})
      .filter(Boolean)
      .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));
  }

  function attachFirebaseListeners(uid) {
    detachFirebaseListeners();
    if (!fbDb || !uid) return;

    const bind = (path, handler) => {
      const ref = fbDb.ref(path);
      ref.on('value', handler, () => {});
      fbUnsubs.push(() => ref.off('value', handler));
    };

    bind(`andam/${uid}`, (snap) => {
      const v = snap.val() || {};
      state.profile = {
        uid,
        name: v.name || state.user?.name || state.user?.email || 'User',
        para: parseNum(v.para, 0),
        kamkrdn: parseNum(v.kamkrdn, 0),
        zyadkrn: parseNum(v.zyadkrn, 0),
      };
      render();
    });

    bind('dollar', (snap) => {
      const val = snap.val() || {};
      const keys = Object.keys(val);
      if (keys.length > 0) {
        state.dollarKey = keys[0];
        const r = parseNum(val[keys[0]]?.dollar, 1500);
        if (r > 0) state.dollarRate = r;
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

    bind(`daxella/${uid}`, (snap) => {
      const val = snap.val() || {};
      state.savingsItems = Object.values(val)
        .filter(Boolean)
        .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));
      render();
    });

    bind(`aqsat/${uid}`, (snap) => {
      const val = snap.val() || {};
      state.aqsatItems = Object.values(val)
        .filter(Boolean)
        .sort((a, b) => (parseTarexMs(b.tarex) || 0) - (parseTarexMs(a.tarex) || 0));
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
    const receiverCurrent = parseNum(req.paraall, 0);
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
    if (!reqName.trim() || amount <= 0) {
      showToast(T().toastInvalidAmount, 'err');
      return false;
    }
    const key = state.mode === 'firebase' ? state.user.uid : genId('req');
    const obj = {
      uid: targetUid.trim() || state.user.uid,
      uidchallenger: key,
      name: reqName.trim(),
      para: String(Math.round(amount)),
      paraall: String(Math.round(state.profile.para)),
    };
    if (state.mode === 'firebase') {
      await fbDb.ref(`challeng/${key}`).set(obj);
    } else {
      localDb.challeng[key] = obj;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(T().toastReqSent, 'ok');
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
      await fbDb.ref(`dollar/${state.dollarKey || 'main'}`).update({ dollar: String(r) });
    } else {
      localDb.dollar = localDb.dollar || {};
      localDb.dollar[state.dollarKey || 'main'] = { dollar: String(r) };
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(T().toastRateUpdated, 'ok');
  }

  async function addSavingsEntry(type, amountRaw, note) {
    const amount = parseNum(amountRaw, 0);
    if (amount <= 0) {
      showToast(T().toastInvalidAmount, 'err');
      return false;
    }
    const uid = state.user.uid;
    const id = genId('sav');
    const item = { id, uid, type, amount: Math.round(amount), note: String(note || '').trim(), tarex: nowTarex() };
    if (state.mode === 'firebase') {
      await fbDb.ref(`daxella/${uid}/${id}`).set(item);
    } else {
      localDb.daxella = localDb.daxella || {};
      localDb.daxella[uid] = localDb.daxella[uid] || {};
      localDb.daxella[uid][id] = item;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(type === 'in' ? T().toastAdded : T().toastWithdrawn, 'ok');
    return true;
  }

  async function deleteSavingsEntry(id) {
    const uid = state.user.uid;
    if (state.mode === 'firebase') {
      await fbDb.ref(`daxella/${uid}/${id}`).remove();
    } else {
      delete localDb.daxella?.[uid]?.[id];
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
  }

  async function addAqsatPlan(name, totalRaw, note) {
    const total = parseNum(totalRaw, 0);
    if (!name.trim() || total <= 0) {
      showToast(T().toastMissingFields, 'err');
      return false;
    }
    const uid = state.user.uid;
    const id = genId('aq');
    const item = { id, uid, name: name.trim(), total: Math.round(total), paid: 0, note: String(note || '').trim(), tarex: nowTarex() };
    if (state.mode === 'firebase') {
      await fbDb.ref(`aqsat/${uid}/${id}`).set(item);
    } else {
      localDb.aqsat = localDb.aqsat || {};
      localDb.aqsat[uid] = localDb.aqsat[uid] || {};
      localDb.aqsat[uid][id] = item;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(T().toastAdded, 'ok');
    return true;
  }

  async function payAqsatPlan(id, payAmountRaw) {
    const pay = parseNum(payAmountRaw, 0);
    const plan = state.aqsatItems.find((x) => x.id === id);
    if (!plan || pay <= 0) {
      showToast(T().toastInvalidAmount, 'err');
      return;
    }
    const nextPaid = Math.min(plan.total, plan.paid + Math.round(pay));
    const uid = state.user.uid;
    if (state.mode === 'firebase') {
      await fbDb.ref(`aqsat/${uid}/${id}`).update({ paid: nextPaid });
    } else {
      localDb.aqsat[uid][id].paid = nextPaid;
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
    showToast(T().toastPaid, 'ok');
  }

  async function deleteAqsatPlan(id) {
    const uid = state.user.uid;
    if (state.mode === 'firebase') {
      await fbDb.ref(`aqsat/${uid}/${id}`).remove();
    } else {
      delete localDb.aqsat?.[uid]?.[id];
      saveLocalDb(localDb);
      syncLocalIntoState();
      render();
    }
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
      savingsItems: state.savingsItems,
      aqsatItems: state.aqsatItems,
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

            ${state.mode === 'firebase' ? `
              <div class="hw-auth-tabs">
                <button type="button" class="hw-auth-tab ${state.authMode === 'signin' ? 'active' : ''}" data-auth-mode="signin">${esc(t.signIn)}</button>
                <button type="button" class="hw-auth-tab ${state.authMode === 'signup' ? 'active' : ''}" data-auth-mode="signup">${esc(t.signUp)}</button>
              </div>
              <form id="auth-form" style="display:flex;flex-direction:column;gap:14px">
                ${state.authMode === 'signup' ? `
                  <div class="hw-field">
                    <label for="auth-name">${esc(t.fullName)}</label>
                    <input class="hw-input" id="auth-name" type="text" required placeholder="${esc(t.personPlaceholder)}" />
                  </div>` : ''}
                <div class="hw-field">
                  <label for="auth-email">${esc(t.email)}</label>
                  <input class="hw-input" id="auth-email" type="email" required dir="ltr" placeholder="name@example.com" />
                </div>
                <div class="hw-field">
                  <label for="auth-pass">${esc(t.password)}</label>
                  <input class="hw-input" id="auth-pass" type="password" required minlength="6" dir="ltr" placeholder="••••••" />
                </div>
                ${state.authError ? `<div class="hw-meta-line" style="color:var(--accent-rose)">${esc(state.authError)}</div>` : ''}
                <button type="submit" class="hw-btn primary">${esc(state.authMode === 'signin' ? t.signIn : t.signUp)}</button>
              </form>
            ` : `
              <div class="hw-meta-line" style="padding:12px 14px;border-radius:12px;background:var(--accent-amber-soft);border:1px solid rgba(245,158,11,0.3);color:var(--text-primary)">
                ${esc(t.localModeBadge)}
              </div>
              <form id="local-enter-form" style="display:flex;flex-direction:column;gap:14px">
                <div class="hw-field">
                  <label for="local-name">${esc(t.fullName)}</label>
                  <input class="hw-input" id="local-name" type="text" value="${esc(localDb.user?.name || 'خاوەنی واڵێت')}" required />
                </div>
                <button type="submit" class="hw-btn primary">${ICON.wallet} ${esc(t.enterLocalMode)}</button>
              </form>
            `}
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
    const filtered = state.transactions.filter((tx) => {
      if (state.typeFilter !== 'all' && tx.color !== state.typeFilter) return false;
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

  function renderRequests() {
    const t = T();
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
              <input class="hw-input tabular" id="req-uid" type="text" value="${esc(state.user.uid)}" required />
            </div>
            <div class="hw-field">
              <label for="req-name">${esc(t.personName)}</label>
              <input class="hw-input" id="req-name" type="text" required placeholder="${esc(t.personPlaceholder)}" />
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
          <span class="hw-meta-line tabular">${state.transfers.length}</span>
        </div>
        ${state.transfers.length === 0 ? `<div class="hw-empty"><span class="hw-meta-line">${esc(t.noTransfers)}</span></div>` : `
          <div class="hw-list">
            ${state.transfers.map((tr) => `
              <div class="hw-list-row">
                <div>
                  <strong>${esc(tr.name || '-')}</strong>
                  <div class="hw-meta-line">${esc(tr.nama || '')}</div>
                  <div class="hw-meta-line tabular">${esc(tr.tarex || '')}</div>
                </div>
                <span class="hw-tx-amount pos">${esc(formatIqd(tr.para))} IQD</span>
              </div>
            `).join('')}
          </div>`}
      </section>
    `;
  }

  function renderSavings() {
    const t = T();
    const savingsTotal = state.savingsItems.reduce((acc, it) => acc + (it.type === 'out' ? -parseNum(it.amount, 0) : parseNum(it.amount, 0)), 0);

    return `
      <div class="hw-modules-grid">
        <section class="hw-panel">
          <div class="hw-savings-hero" style="margin-bottom:18px">
            <span class="hw-kpi-label">${esc(t.savingsTitle)}</span>
            <div class="hw-savings-amount">${esc(formatIqd(savingsTotal))} <span style="font-size:1rem;color:var(--text-muted)">IQD</span></div>
          </div>
          <form id="sav-form" style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px">
            <div class="hw-field">
              <label for="sav-amt">${esc(t.amount)}</label>
              <input class="hw-input tabular" id="sav-amt" type="number" min="1" required placeholder="${esc(t.amountPlaceholder)}" />
            </div>
            <div class="hw-field">
              <label for="sav-note">${esc(t.description)}</label>
              <input class="hw-input" id="sav-note" type="text" placeholder="${esc(t.descPlaceholder)}" />
            </div>
            <div class="hw-inline-actions">
              <button type="button" class="hw-btn cyan" data-sav-type="in">${esc(t.savingsDeposit)}</button>
              <button type="button" class="hw-btn danger" data-sav-type="out">${esc(t.savingsWithdraw)}</button>
            </div>
          </form>
          <div class="hw-list">
            ${state.savingsItems.map((it) => `
              <div class="hw-list-row">
                <div>
                  <strong>${esc(it.note || (it.type === 'in' ? t.savingsDeposit : t.savingsWithdraw))}</strong>
                  <div class="hw-meta-line tabular">${esc(it.tarex || '')}</div>
                </div>
                <div class="hw-inline-actions">
                  <span class="hw-tx-amount ${it.type === 'in' ? 'pos' : 'neg'}">${it.type === 'in' ? '+' : '-'}${esc(formatIqd(it.amount))}</span>
                  <button type="button" class="hw-row-del" data-del-sav="${esc(it.id)}">${ICON.trash}</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.aqsatTitle)}</h2>
            <span class="hw-meta-line tabular">${state.aqsatItems.length}</span>
          </div>
          <form id="aq-form" style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px">
            <div class="hw-field">
              <label for="aq-name">${esc(t.personName)}</label>
              <input class="hw-input" id="aq-name" type="text" required placeholder="${esc(t.personPlaceholder)}" />
            </div>
            <div class="hw-field">
              <label for="aq-total">${esc(t.aqsatTotal)}</label>
              <input class="hw-input tabular" id="aq-total" type="number" min="1" required placeholder="500000" />
            </div>
            <div class="hw-field">
              <label for="aq-note">${esc(t.description)}</label>
              <input class="hw-input" id="aq-note" type="text" placeholder="${esc(t.descPlaceholder)}" />
            </div>
            <button type="submit" class="hw-btn primary">${esc(t.aqsatAddBtn)}</button>
          </form>
          <div class="hw-list">
            ${state.aqsatItems.map((pl) => {
              const rem = Math.max(0, parseNum(pl.total, 0) - parseNum(pl.paid, 0));
              const done = rem === 0;
              return `
                <div class="hw-list-row" style="flex-direction:column;align-items:stretch;gap:8px">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
                    <div>
                      <strong>${esc(pl.name)}</strong>
                      <div class="hw-meta-line">${esc(pl.note || pl.tarex || '')}</div>
                    </div>
                    <span class="hw-status-text ${done ? '' : 'pending'}">${esc(done ? t.aqsatComplete : t.aqsatActive)}</span>
                  </div>
                  <div class="hw-meta-line tabular">
                    ${esc(t.aqsatTotal)}: ${esc(formatIqd(pl.total))} · ${esc(t.aqsatPaid)}: ${esc(formatIqd(pl.paid))} · ${esc(t.aqsatRemaining)}: ${esc(formatIqd(rem))}
                  </div>
                  <div class="hw-inline-actions">
                    ${!done ? `
                      <input class="hw-input tabular" style="max-width:140px;min-height:36px;padding:4px 10px" type="number" min="1" max="${rem}" placeholder="50000" data-aq-pay-input="${esc(pl.id)}" />
                      <button type="button" class="hw-btn blue" style="min-height:36px;padding:4px 12px" data-aq-pay-btn="${esc(pl.id)}">${esc(t.aqsatPayBtn)}</button>
                    ` : ''}
                    <button type="button" class="hw-row-del" data-del-aq="${esc(pl.id)}">${ICON.trash}</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderRateAndCoins() {
    const t = T();
    return `
      <div class="hw-modules-grid">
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
        </section>

        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.quickTopupTitle)}</h2>
          </div>
          <p class="hw-meta-line" style="margin-bottom:14px">${esc(t.quickTopupDesc)}</p>
          <form id="topup-form" style="display:flex;flex-direction:column;gap:14px">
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

    return `
      <div class="hw-modules-grid">
        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.discountTitle)}</h2>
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
            <div class="hw-receipt-grid">
              <div class="hw-receipt-row"><span>${esc(t.discountAmount)}</span><strong class="tabular" id="disc-out-amt" style="color:var(--accent-rose)">${esc(formatIqd(discAmt))} IQD</strong></div>
              <div class="hw-receipt-row"><span>${esc(t.finalPrice)}</span><strong class="tabular" id="disc-out-final" style="color:var(--accent-emerald)">${esc(formatIqd(finalAmt))} IQD</strong></div>
            </div>
          </div>
        </section>

        <section class="hw-panel">
          <div class="hw-panel-head">
            <h2>${esc(t.summaryTitle)}</h2>
          </div>
          <div class="hw-receipt-grid" style="margin-bottom:16px">
            <div class="hw-receipt-row"><span>${esc(t.txCount)}</span><strong class="tabular">${txCount}</strong></div>
            <div class="hw-receipt-row"><span>${esc(t.avgTx)}</span><strong class="tabular">${esc(formatIqd(avg))} IQD</strong></div>
            <div class="hw-receipt-row"><span>${esc(t.netFlow)}</span><strong class="tabular">${esc(formatIqd(state.profile.zyadkrn - state.profile.kamkrdn))} IQD</strong></div>
            <div class="hw-receipt-row"><span>Status</span><span class="hw-status-text">${esc(state.mode === 'firebase' ? t.liveModeBadge : t.localModeBadge)}</span></div>
          </div>
          <div class="hw-inline-actions">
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
      ['tools', t.navTools, ICON.percent, 0],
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
    root.innerHTML = state.user ? renderApp() : renderAuthScreen();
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
        render();
      });
    });

    // Firebase Auth form
    const authForm = document.getElementById('auth-form');
    if (authForm) {
      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        state.authError = '';
        const email = document.getElementById('auth-email').value.trim();
        const pass = document.getElementById('auth-pass').value;
        try {
          if (state.authMode === 'signup') {
            const name = document.getElementById('auth-name').value.trim() || email.split('@')[0];
            const cred = await fbAuth.createUserWithEmailAndPassword(email, pass);
            await fbDb.ref(`andam/${cred.user.uid}`).set({
              uid: cred.user.uid,
              name,
              para: '0',
              kamkrdn: '0',
              zyadkrn: '0',
            });
          } else {
            await fbAuth.signInWithEmailAndPassword(email, pass);
          }
        } catch (err) {
          state.authError = err && err.message ? err.message : String(err);
          render();
        }
      });
    }

    // Local mode entry form
    const localForm = document.getElementById('local-enter-form');
    if (localForm) {
      localForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('local-name').value.trim() || 'خاوەنی واڵێت';
        localDb.user = { uid: 'local_wallet_owner', name, email: 'local@hisaby' };
        localDb.andam = localDb.andam || {};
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
              state.user = null;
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

    // Savings
    document.querySelectorAll('[data-sav-type]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const type = btn.getAttribute('data-sav-type');
        const amt = document.getElementById('sav-amt')?.value;
        const note = document.getElementById('sav-note')?.value;
        const ok = await addSavingsEntry(type, amt, note);
        if (ok) {
          document.getElementById('sav-amt').value = '';
          document.getElementById('sav-note').value = '';
        }
      });
    });

    document.querySelectorAll('[data-del-sav]').forEach((btn) => {
      btn.addEventListener('click', () => deleteSavingsEntry(btn.getAttribute('data-del-sav')));
    });

    // Aqsat
    const aqForm = document.getElementById('aq-form');
    if (aqForm) {
      aqForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const ok = await addAqsatPlan(
          document.getElementById('aq-name').value,
          document.getElementById('aq-total').value,
          document.getElementById('aq-note').value
        );
        if (ok) aqForm.reset();
      });
    }

    document.querySelectorAll('[data-aq-pay-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-aq-pay-btn');
        const inp = document.querySelector(`[data-aq-pay-input="${id}"]`);
        payAqsatPlan(id, inp ? inp.value : 0);
      });
    });

    document.querySelectorAll('[data-del-aq]').forEach((btn) => {
      btn.addEventListener('click', () => deleteAqsatPlan(btn.getAttribute('data-del-aq')));
    });

    // Rate & Converter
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

    // Discount calculator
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
