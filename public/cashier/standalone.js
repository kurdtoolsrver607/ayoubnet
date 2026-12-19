/* Ayoubi Cashier POS & Full ERP — 100% Zero-Build Static Edition for https://ayoubi.site/cashier/
 * No Vite chunks, no dynamic imports, zero build step required on GitHub Pages.
 * Matches /trading/, /news/, and /slfa/ architecture using Firebase Compat SDKs (10.12.2).
 */
(function () {
  'use strict';

  /* ======================== CONSTANTS & CONFIG ======================== */
  var AUTHORIZED_ADMIN_EMAIL = 'tafteshok@gmail.com';
  var DEFAULT_EXCHANGE_RATE = 1680; // 100 USD = 168,000 IQD
  var IDB_NAME = 'ayoubi_cashier_erp_v1';
  var IDB_STORE = 'snapshot';
  var IDB_KEY = 'main';
  var LS_LANG_KEY = 'ayoubi_cashier_lang_v1';
  var LS_THEME_KEY = 'ayoubi_cashier_theme_v1';
  var LS_GUARD_KEY = 'ayoubi_cashier_login_guard_v1';
  var LS_CART_KEY = 'ayoubi_cashier_live_cart_v1';
  var DISPLAY_CHANNEL = 'ayoubi_cashier_display_v1';

  var FIREBASE_CONFIG = {
    apiKey: 'AIzaSyAfL6z1wyRAmI07-cDb11cLf1s-6hCSIvM',
    authDomain: 'myapp-59c7a.firebaseapp.com',
    databaseURL: 'https://myapp-59c7a-default-rtdb.firebaseio.com',
    projectId: 'myapp-59c7a',
    storageBucket: 'myapp-59c7a.firebasestorage.app',
    messagingSenderId: '367383957201',
    appId: '1:367383957201:web:3d87ce87ffe814dcfffff0'
  };

  /* ======================== TRILINGUAL I18N ======================== */
  var I18N = {
    ku: {
      appName: 'ئەیوبی کاشێر',
      appTagline: 'سیستمی پێشکەوتووی مارکێت و مۆڵ',
      pos: 'کاشێر', hold: 'ڕاگرتنی پسوڵە', recall: 'گەڕاندنەوە', newSale: 'فرۆشتنی نوێ',
      discount: 'داشکاندن', customer: 'کڕیار', walkInCustomer: 'کڕیاری گشتی',
      searchPlaceholder: 'گەڕان بە ناو، کۆد یان بارکۆد...', scanBarcode: 'سکانی بارکۆد',
      cameraScan: 'کامێرا', usbReady: 'سکێنەری USB ئامادەیە', allCategories: 'هەموو بەشەکان',
      favorites: 'دڵخوازەکان', cart: 'سەبەتەی کڕین',
      emptyCart: 'هیچ کاڵایەک هەڵنەبژێردراوە. بارکۆد سکان بکە یان کاڵایەک هەڵبژێرە.',
      qty: 'ژمارە', price: 'نرخ', total: 'کۆی گشتی', subtotal: 'کۆی سەرەتایی',
      itemDiscount: 'داشکاندنی کاڵا', billDiscount: 'داشکاندنی پسوڵە', tax: 'باج',
      taxOn: 'باج چالاک', taxOff: 'بێ باج', rounding: 'خڕکردنەوە', grandTotal: 'کۆی کۆتایی',
      usdEquivalent: 'هاوتای دۆلار', exchangeRate: 'نرخی گۆڕینەوە', checkout: 'پارەدان و چاپ',
      clearCart: 'بەتاڵکردن', note: 'تێبینی', orderNotePlaceholder: 'تێبینی بۆ داواکاری...',
      percent: '٪', fixedIqd: 'د.ع', online: 'سەرهێڵ', offline: 'ئۆفلاین',
      syncPending: 'چاوەڕوانی هاوکاتکردن', syncNow: 'هاوکاتکردن', synced: 'هاوکاتکرا',
      openShift: 'کردنەوەی شیفت', closeShift: 'داخستنی شیفت', shift: 'شیفت',
      cashInOut: 'پارە هاتن/دەرچوون', returns: 'گەڕانەوە', customerDisplay: 'شاشەی کڕیار',
      installApp: 'دابەزاندنی ئەپ', themeDark: 'تاریک', themeLight: 'ڕووناک', themeContrast: 'کۆنتراست',
      payment: 'پارەدان', cashIqd: 'کاش دینار', cashUsd: 'کاش دۆلار', cardPos: 'کارت / POS',
      bankTransfer: 'حەواڵەی بانکی', creditQarz: 'قەرز', splitPayment: 'پارەدانی تێکەڵ',
      tendered: 'پارەی دراو', remaining: 'ماوە', change: 'باقیمانەوە',
      completeSale: 'تەواوکردنی فرۆشتن', cancel: 'پاشگەزبوونەوە', save: 'پاشەکەوتکردن',
      close: 'داخستن', delete: 'سڕینەوە', edit: 'دەستکاری', add: 'زیادکردن', print: 'چاپکردن',
      shareWhatsApp: 'واتسئەپ', shareEmail: 'ئیمێڵ', openDrawer: 'کردنەوەی چەکمەجە',
      receipt: 'پسوڵەی فرۆشتن', invoiceNo: 'ژمارەی پسوڵە', date: 'بەروار', cashier: 'کاشێر',
      branch: 'لق', item: 'کاڵا', thankYou: 'سوپاس بۆ سەردانەکەتان',
      productNotFound: 'ئەم بارکۆدە نەدۆزرایەوە', createProductNow: 'ئێستا زیادی بکە',
      unknownBarcode: 'بارکۆدی نەناسراو', addedToCart: 'زیادکرا بۆ سەبەتە',
      saleCompleted: 'فرۆشتنەکە بە سەرکەوتوویی تەواوکرا', billHeld: 'پسوڵەکە ڕاگیرا',
      billRecalled: 'پسوڵەکە گەڕێنرایەوە', noHeldBills: 'هیچ پسوڵەیەکی ڕاگیراو نییە',
      pinRequired: 'ڕێگەپێدانی سەرپەرشتیار پێویستە', enterPin: 'پین کۆد بنووسە',
      pinWrong: 'پین کۆدەکە هەڵەیە',
      pinNotSet: 'پین کۆدی سەرپەرشتیار دیاری نەکراوە؛ لە ڕێکخستنەکانی ئەدمین دایبنێ.',
      authorize: 'پەسەندکردن', adminLoginTitle: 'چوونەژوورەوەی بەڕێوەبەرایەتی',
      adminLoginSubtitle: 'تەنها ئیمێڵی ڕێگەپێدراوی بەڕێوەبەر دەتوانێت بچێتە ژوورەوە.',
      email: 'ئیمێڵ', password: 'وشەی نهێنی', signIn: 'چوونەژوورەوە', signOut: 'چوونەدەرەوە',
      forgotPassword: 'وشەی نهێنیت لەبیرچووە؟',
      authErrorGeneric: 'زانیارییەکان هەڵەن یان ڕێگەت پێنەدراوە.',
      loginLocked: 'بەهۆی هەوڵی زۆرەوە، تکایە چاوەڕێ بکە:',
      resetSent: 'لینکی نوێکردنەوەی وشەی نهێنی نێردرا ئەگەر هەژمارەکە هەبێت.',
      backToPos: 'گەڕانەوە بۆ کاشێر', dashboard: 'داشبۆرد و ئامار',
      catalog: 'کاڵا و نرخەکان', inventory: 'کۆگا و ژماردن', suppliers: 'دابینکەر و کڕین',
      customers: 'کڕیار و قەرز', shiftsExpenses: 'شیفت و خەرجی',
      staffSecurity: 'ستاف و ئاسایش', settings: 'ڕێکخستنەکان',
      todaySales: 'فرۆشی ئەمڕۆ', weekSales: 'فرۆشی هەفتە', monthSales: 'فرۆشی مانگ',
      netProfit: 'قازانجی پوخت', grossMargin: 'ڕێژەی قازانج', transactions: 'ژمارەی پسوڵە',
      avgBasket: 'تێکڕای سەبەتە', outstandingDebt: 'کۆی قەرزەکان',
      lowStock: 'کەمبووەکان', expiringSoon: 'نزیک بەسەرچوون',
      salesTrend: 'ڕەوتی فرۆشتن', paymentBreakdown: 'شێوازی پارەدان',
      topProducts: 'پڕفرۆشترین کاڵاکان', profitVsExpense: 'قازانج بەرامبەر خەرجی',
      quickAdd: 'زیادکردنی خێرا', importCsv: 'هاوردەکردنی CSV', exportCsv: 'هەناردەکردنی CSV',
      barcodeLabels: 'ستیکەری بارکۆد', productName: 'ناوی کاڵا', sku: 'SKU',
      barcode: 'بارکۆد', cartonBarcode: 'بارکۆدی کارتۆن', category: 'بەش', unit: 'یەکە',
      costPrice: 'نرخی کڕین', sellingPrice: 'نرخی فرۆشتن', margin: 'قازانج',
      stock: 'بڕی کۆگا', minStock: 'کەمترین بڕ', expiryDate: 'بەرواری بەسەرچوون',
      supplier: 'دابینکەر', linkToUsd: 'بەستنەوە بە دۆلار', warehouse: 'کۆگا / لق',
      stockIn: 'داخڵکردنی کۆگا', stockOut: 'دەرکردنی کۆگا', transfer: 'گواستنەوە',
      adjustment: 'ڕێکخستنەوە', damaged: 'زیانلێکەوتوو', stocktake: 'ژماردنی فیزیکی',
      approveAudit: 'پەسەندکردنی جیاوازی', variance: 'جیاوازی',
      purchaseOrders: 'فەرمانی کڕین', receiveGoods: 'وەرگرتنی کاڵا', newPo: 'فەرمانی کڕینی نوێ',
      payableBalance: 'قەرزی سەر مارکێت', creditLimit: 'سنووری قەرز',
      debtBalance: 'باڵانسی قەرز', repayment: 'وەرگرتنەوەی قەرز',
      statement: 'کەشفی حساب', reminder: 'بیرهێنانەوەی واتسئەپ',
      loyaltyPoints: 'خاڵی دڵسۆزی', promotions: 'داشکاندن و کۆپۆن',
      openingFloat: 'سەرمایەی دەستپێک', expectedCash: 'کاشی چاوەڕوانکراو',
      countedCash: 'کاشی ژمێردراو', xReport: 'ڕاپۆرتی X', zReport: 'ڕاپۆرتی Z',
      expenses: 'خەرجییەکان', addExpense: 'تۆمارکردنی خەرجی',
      auditLog: 'تۆماری چاودێری', permissions: 'دەسەڵاتەکان', staff: 'کارمەندان',
      recalcUsdPrices: 'دووبارە هەژمارکردنی نرخی کاڵا دۆلارییەکان',
      updateRate: 'نوێکردنەوەی نرخ', clearDemoData: 'سڕینەوەی داتای تاقیکردنەوە',
      clearDemoConfirm: 'ئەم کردارە هەموو کاڵا و پسوڵە تاقیکردنەوەییەکان دەسڕێتەوە. دڵنیایت؟',
      scaleSettings: 'ڕێکخستنی بارکۆدی تەرازوو', idleLock: 'قفڵکردنی خۆکار (خولەک)',
      screenLocked: 'شاشەی کاشێر قفڵکراوە', unlock: 'کردنەوە',
      receiptWidth: 'قەبارەی پسوڵە', processReturn: 'تۆمارکردنی گەڕانەوە',
      searchInvoice: 'گەڕان بە ژمارەی پسوڵە یان سکان', restock: 'گەڕاندنەوە بۆ کۆگا',
      markDamaged: 'زیانلێکەوتوو', storeCredit: 'ڕەسیدی کڕیار',
      creditLimitExceeded: 'قەرزەکە لە سنووری دیاریکراوی کڕیار تێپەڕیوە!',
      shiftOpenFirst: 'تکایە سەرەتا شیفت بکەرەوە', noData: 'هیچ داتایەک نییە',
      adminPortal: 'پەڕەی بەڕێوەبەر', setPin: 'دیاریکردنی پین کۆدی سەرپەرشتیار',
      pinSaved: 'پین کۆدی سەرپەرشتیار بە پارێزراوی پاشەکەوتکرا',
      confirm: 'دڵنیاکردنەوە', chooseVariant: 'هەڵبژاردنی جۆر',
      manualBarcode: 'بارکۆد بنووسە یان لێرە بیپێکە', paySupplier: 'پارەدان بە دابینکەر',
      phone: 'ژمارەی مۆبایل', address: 'ناونیشان', name: 'ناو',
      addCustomer: 'زیادکردنی کڕیار', addSupplier: 'زیادکردنی دابینکەر',
      addStaff: 'زیادکردنی کارمەند', addPromo: 'زیادکردنی کۆپۆن',
      units: { piece: 'دانە', pack: 'پاکەت', box: 'بۆکس', carton: 'کارتۆن', kg: 'کیلۆ', g: 'گرام', liter: 'لیتر', meter: 'مەتر' },
      roles: { super_admin: 'سوپەر ئەدمین', branch_manager: 'بەڕێوەبەری لق', inventory_clerk: 'بەرپرسی کۆگا', accountant: 'ژمێریار', cashier: 'کاشێر' },
      expenseCats: { rent: 'کرێ', electricity: 'کارەبا', salaries: 'مووچە', maintenance: 'چاککردنەوە', delivery: 'گەیاندن', misc: 'جۆراوجۆر' }
    },
    ar: {
      appName: 'أيوبي كاشير',
      appTagline: 'نظام نقاط البيع وإدارة المول والسوبرماركت',
      pos: 'الكاشير', hold: 'تعليق الفاتورة', recall: 'استرجاع', newSale: 'بيع جديد',
      discount: 'خصم', customer: 'العميل', walkInCustomer: 'عميل نقدي',
      searchPlaceholder: 'ابحث بالاسم أو الكود أو الباركود...', scanBarcode: 'مسح الباركود',
      cameraScan: 'الكاميرا', usbReady: 'قارئ USB جاهز', allCategories: 'جميع الأقسام',
      favorites: 'المفضلة', cart: 'سلة المبيعات',
      emptyCart: 'لا توجد أصناف في السلة. امسح باركود أو اختر منتجاً.',
      qty: 'الكمية', price: 'السعر', total: 'الإجمالي', subtotal: 'المجموع الفرعي',
      itemDiscount: 'خصم الصنف', billDiscount: 'خصم الفاتورة', tax: 'الضريبة',
      taxOn: 'شامل الضريبة', taxOff: 'بدون ضريبة', rounding: 'التقريب', grandTotal: 'المبلغ النهائي',
      usdEquivalent: 'المعادل بالدولار', exchangeRate: 'سعر الصرف', checkout: 'الدفع والطباعة',
      clearCart: 'تفريغ', note: 'ملاحظة', orderNotePlaceholder: 'ملاحظة للطلب...',
      percent: '%', fixedIqd: 'د.ع', online: 'متصل', offline: 'غير متصل',
      syncPending: 'بانتظار المزامنة', syncNow: 'مزامنة الآن', synced: 'تمت المزامنة',
      openShift: 'فتح الوردية', closeShift: 'إغلاق الوردية', shift: 'الوردية',
      cashInOut: 'إيداع / سحب', returns: 'المرتجعات', customerDisplay: 'شاشة العميل',
      installApp: 'تثبيت التطبيق', themeDark: 'داكن', themeLight: 'فاتح', themeContrast: 'تباين',
      payment: 'الدفع', cashIqd: 'نقد دينار', cashUsd: 'نقد دولار', cardPos: 'بطاقة / POS',
      bankTransfer: 'تحويل بنكي', creditQarz: 'آجل (قرض)', splitPayment: 'دفع مختلط',
      tendered: 'المبلغ المدفوع', remaining: 'المتبقي', change: 'الباقي للعميل',
      completeSale: 'إتمام البيع', cancel: 'إلغاء', save: 'حفظ',
      close: 'إغلاق', delete: 'حذف', edit: 'تعديل', add: 'إضافة', print: 'طباعة',
      shareWhatsApp: 'واتساب', shareEmail: 'بريد إلكتروني', openDrawer: 'فتح الدرج',
      receipt: 'إيصال البيع', invoiceNo: 'رقم الفاتورة', date: 'التاريخ', cashier: 'الكاشير',
      branch: 'الفرع', item: 'الصنف', thankYou: 'شكراً لتسوقكم معنا',
      productNotFound: 'الباركود غير موجود', createProductNow: 'إضافة المنتج الآن',
      unknownBarcode: 'باركود غير معروف', addedToCart: 'تمت الإضافة للسلة',
      saleCompleted: 'تم إتمام البيع بنجاح', billHeld: 'تم تعليق الفاتورة',
      billRecalled: 'تم استرجاع الفاتورة', noHeldBills: 'لا توجد فواتير معلقة',
      pinRequired: 'مطلوب رمز المشرف', enterPin: 'أدخل رمز PIN',
      pinWrong: 'رمز PIN غير صحيح',
      pinNotSet: 'لم يتم تعيين رمز المشرف بعد من إعدادات الإدارة.',
      authorize: 'تأكيد', adminLoginTitle: 'دخول الإدارة العليا',
      adminLoginSubtitle: 'الدخول مقتصر حصرياً على بريد المدير المصرح به.',
      email: 'البريد الإلكتروني', password: 'كلمة المرور', signIn: 'تسجيل الدخول', signOut: 'تسجيل الخروج',
      forgotPassword: 'نسيت كلمة المرور؟',
      authErrorGeneric: 'بيانات الدخول غير صحيحة أو غير مصرح لك.',
      loginLocked: 'تم إيقاف المحاولات مؤقتاً، يرجى الانتظار:',
      resetSent: 'تم إرسال رابط إعادة التعيين إن كان الحساب مسجلاً.',
      backToPos: 'العودة للكاشير', dashboard: 'لوحة التحكم',
      catalog: 'المنتجات والأسعار', inventory: 'المخزون والجرد', suppliers: 'الموردون والمشتريات',
      customers: 'العملاء والديون', shiftsExpenses: 'الورديات والمصاريف',
      staffSecurity: 'الموظفون والأمان', settings: 'الإعدادات',
      todaySales: 'مبيعات اليوم', weekSales: 'مبيعات الأسبوع', monthSales: 'مبيعات الشهر',
      netProfit: 'صافي الربح', grossMargin: 'هامش الربح', transactions: 'عدد الفواتير',
      avgBasket: 'متوسط السلة', outstandingDebt: 'إجمالي الديون',
      lowStock: 'مخزون منخفض', expiringSoon: 'قريب الانتهاء',
      salesTrend: 'اتجاه المبيعات', paymentBreakdown: 'طرق الدفع',
      topProducts: 'الأكثر مبيعاً', profitVsExpense: 'الربح مقابل المصاريف',
      quickAdd: 'إضافة سريعة', importCsv: 'استيراد CSV', exportCsv: 'تصدير CSV',
      barcodeLabels: 'ملصقات الباركود', productName: 'اسم المنتج', sku: 'SKU',
      barcode: 'الباركود', cartonBarcode: 'باركود الكرتون', category: 'القسم', unit: 'الوحدة',
      costPrice: 'سعر التكلفة', sellingPrice: 'سعر البيع', margin: 'الهامش',
      stock: 'الكمية', minStock: 'الحد الأدنى', expiryDate: 'تاريخ الانتهاء',
      supplier: 'المورد', linkToUsd: 'مرتبط بالدولار', warehouse: 'المخزن / الفرع',
      stockIn: 'إدخال مخزني', stockOut: 'إخراج مخزني', transfer: 'تحويل',
      adjustment: 'تعديل جرد', damaged: 'تالف', stocktake: 'جرد فعلي',
      approveAudit: 'اعتماد الفروقات', variance: 'الفرق',
      purchaseOrders: 'أوامر الشراء', receiveGoods: 'استلام البضاعة', newPo: 'أمر شراء جديد',
      payableBalance: 'مستحقات المورد', creditLimit: 'حد الائتمان',
      debtBalance: 'رصيد الدين', repayment: 'تسديد دفعة',
      statement: 'كشف حساب', reminder: 'تذكير واتساب',
      loyaltyPoints: 'نقاط الولاء', promotions: 'العروض والقسائم',
      openingFloat: 'العهدة الافتتاحية', expectedCash: 'النقد المتوقع',
      countedCash: 'النقد الفعلي', xReport: 'تقرير X', zReport: 'تقرير Z',
      expenses: 'المصاريف', addExpense: 'إضافة مصروف',
      auditLog: 'سجل التدقيق', permissions: 'الصلاحيات', staff: 'الموظفون',
      recalcUsdPrices: 'إعادة تسعير المنتجات المرتبطة بالدولار',
      updateRate: 'تحديث السعر', clearDemoData: 'حذف البيانات التجريبية',
      clearDemoConfirm: 'سيتم حذف جميع البيانات التجريبية. هل أنت متأكد؟',
      scaleSettings: 'إعدادات باركود الميزان', idleLock: 'القفل التلقائي (دقائق)',
      screenLocked: 'الشاشة مقفلة', unlock: 'فتح القفل',
      receiptWidth: 'عرض الإيصال', processReturn: 'تسجيل المرتجع',
      searchInvoice: 'ابحث برقم الفاتورة أو امسح QR', restock: 'إعادة للمخزون',
      markDamaged: 'تالف', storeCredit: 'رصيد متجر',
      creditLimitExceeded: 'تجاوز العميل الحد الائتماني المسموح!',
      shiftOpenFirst: 'يرجى فتح الوردية أولاً', noData: 'لا توجد بيانات',
      adminPortal: 'لوحة الإدارة', setPin: 'تعيين رمز المشرف',
      pinSaved: 'تم حفظ رمز المشرف بشكل آمن',
      confirm: 'تأكيد', chooseVariant: 'اختر النوع',
      manualBarcode: 'أدخل الباركود يدوياً', paySupplier: 'دفع للمورد',
      phone: 'الهاتف', address: 'العنوان', name: 'الاسم',
      addCustomer: 'إضافة عميل', addSupplier: 'إضافة مورد',
      addStaff: 'إضافة موظف', addPromo: 'إضافة عرض',
      units: { piece: 'قطعة', pack: 'عبوة', box: 'علبة', carton: 'كرتون', kg: 'كيلو', g: 'غرام', liter: 'لتر', meter: 'متر' },
      roles: { super_admin: 'مدير عام', branch_manager: 'مدير فرع', inventory_clerk: 'أمين مخزن', accountant: 'محاسب', cashier: 'كاشير' },
      expenseCats: { rent: 'إيجار', electricity: 'كهرباء', salaries: 'رواتب', maintenance: 'صيانة', delivery: 'توصيل', misc: 'متنوع' }
    },
    en: {
      appName: 'Ayoubi Cashier',
      appTagline: 'Enterprise Market & Mall POS & ERP',
      pos: 'POS Terminal', hold: 'Hold Bill', recall: 'Recall', newSale: 'New Sale',
      discount: 'Discount', customer: 'Customer', walkInCustomer: 'Walk-in Customer',
      searchPlaceholder: 'Search name, SKU, or barcode...', scanBarcode: 'Scan Barcode',
      cameraScan: 'Camera', usbReady: 'USB Scanner Ready', allCategories: 'All Categories',
      favorites: 'Favorites', cart: 'Current Cart',
      emptyCart: 'Cart is empty. Scan a barcode or tap a product.',
      qty: 'Qty', price: 'Price', total: 'Total', subtotal: 'Subtotal',
      itemDiscount: 'Item Discount', billDiscount: 'Bill Discount', tax: 'Tax',
      taxOn: 'Tax On', taxOff: 'No Tax', rounding: 'Rounding', grandTotal: 'Grand Total',
      usdEquivalent: 'USD Equivalent', exchangeRate: 'Exchange Rate', checkout: 'Checkout & Print',
      clearCart: 'Clear', note: 'Note', orderNotePlaceholder: 'Order note...',
      percent: '%', fixedIqd: 'IQD', online: 'Online', offline: 'Offline',
      syncPending: 'Sync Pending', syncNow: 'Sync Now', synced: 'Synced',
      openShift: 'Open Shift', closeShift: 'Close Shift', shift: 'Shift',
      cashInOut: 'Cash In/Out', returns: 'Returns', customerDisplay: 'Customer Display',
      installApp: 'Install App', themeDark: 'Dark', themeLight: 'Light', themeContrast: 'Contrast',
      payment: 'Payment', cashIqd: 'Cash IQD', cashUsd: 'Cash USD', cardPos: 'Card / POS',
      bankTransfer: 'Bank Transfer', creditQarz: 'Credit (Qarz)', splitPayment: 'Split Payment',
      tendered: 'Tendered', remaining: 'Remaining', change: 'Change',
      completeSale: 'Complete Sale', cancel: 'Cancel', save: 'Save',
      close: 'Close', delete: 'Delete', edit: 'Edit', add: 'Add', print: 'Print',
      shareWhatsApp: 'WhatsApp', shareEmail: 'Email', openDrawer: 'Open Drawer',
      receipt: 'Sales Receipt', invoiceNo: 'Invoice #', date: 'Date', cashier: 'Cashier',
      branch: 'Branch', item: 'Item', thankYou: 'Thank you for shopping with us',
      productNotFound: 'Product not found', createProductNow: 'Create Product Now',
      unknownBarcode: 'Unknown Barcode', addedToCart: 'Added to cart',
      saleCompleted: 'Sale completed', billHeld: 'Bill parked',
      billRecalled: 'Bill recalled', noHeldBills: 'No held bills',
      pinRequired: 'Supervisor Authorization Required', enterPin: 'Enter PIN',
      pinWrong: 'Invalid PIN',
      pinNotSet: 'Supervisor PIN not configured yet. Set it inside Admin Settings.',
      authorize: 'Authorize', adminLoginTitle: 'Admin Portal Sign In',
      adminLoginSubtitle: 'Restricted exclusively to the authorized administrator account.',
      email: 'Email', password: 'Password', signIn: 'Sign In', signOut: 'Sign Out',
      forgotPassword: 'Forgot password?',
      authErrorGeneric: 'Invalid credentials or access denied.',
      loginLocked: 'Too many failed attempts. Please wait:',
      resetSent: 'Password reset link sent if the account exists.',
      backToPos: 'Back to POS', dashboard: 'Dashboard',
      catalog: 'Catalog & Pricing', inventory: 'Inventory & Audit', suppliers: 'Suppliers & PO',
      customers: 'Customers & Qarz', shiftsExpenses: 'Shifts & Expenses',
      staffSecurity: 'Staff & Security', settings: 'Settings',
      todaySales: 'Today Sales', weekSales: 'Week Sales', monthSales: 'Month Sales',
      netProfit: 'Net Profit', grossMargin: 'Gross Margin', transactions: 'Transactions',
      avgBasket: 'Avg Basket', outstandingDebt: 'Outstanding Debt',
      lowStock: 'Low Stock', expiringSoon: 'Expiring Soon',
      salesTrend: 'Sales Trend', paymentBreakdown: 'Payment Methods',
      topProducts: 'Top Products', profitVsExpense: 'Profit vs Expense',
      quickAdd: 'Quick Add', importCsv: 'Import CSV', exportCsv: 'Export CSV',
      barcodeLabels: 'Barcode Labels', productName: 'Product Name', sku: 'SKU',
      barcode: 'Barcode', cartonBarcode: 'Carton Barcode', category: 'Category', unit: 'Unit',
      costPrice: 'Cost Price', sellingPrice: 'Selling Price', margin: 'Margin',
      stock: 'Stock', minStock: 'Min Stock', expiryDate: 'Expiry Date',
      supplier: 'Supplier', linkToUsd: 'Link price to USD', warehouse: 'Warehouse / Branch',
      stockIn: 'Stock In', stockOut: 'Stock Out', transfer: 'Transfer',
      adjustment: 'Adjustment', damaged: 'Damaged', stocktake: 'Physical Stocktake',
      approveAudit: 'Approve Variance', variance: 'Variance',
      purchaseOrders: 'Purchase Orders', receiveGoods: 'Receive Goods', newPo: 'New PO',
      payableBalance: 'Payable Balance', creditLimit: 'Credit Limit',
      debtBalance: 'Debt Balance', repayment: 'Repayment',
      statement: 'Statement', reminder: 'WhatsApp Reminder',
      loyaltyPoints: 'Loyalty Points', promotions: 'Promotions',
      openingFloat: 'Opening Float', expectedCash: 'Expected Cash',
      countedCash: 'Counted Cash', xReport: 'X-Report', zReport: 'Z-Report',
      expenses: 'Expenses', addExpense: 'Add Expense',
      auditLog: 'Audit Trail', permissions: 'Permissions', staff: 'Staff',
      recalcUsdPrices: 'Recalculate USD-linked selling prices',
      updateRate: 'Update Rate', clearDemoData: 'Clear Demo Data',
      clearDemoConfirm: 'This removes all demo catalog and sample invoices. Continue?',
      scaleSettings: 'Scale Barcode Format', idleLock: 'Idle Auto-Lock (min)',
      screenLocked: 'POS Terminal Locked', unlock: 'Unlock',
      receiptWidth: 'Receipt Width', processReturn: 'Process Return',
      searchInvoice: 'Search invoice # or scan QR', restock: 'Restock',
      markDamaged: 'Damaged', storeCredit: 'Store Credit',
      creditLimitExceeded: 'Customer credit limit exceeded!',
      shiftOpenFirst: 'Please open a shift first', noData: 'No records found',
      adminPortal: 'Admin Portal', setPin: 'Set Supervisor PIN',
      pinSaved: 'Supervisor PIN saved securely',
      confirm: 'Confirm', chooseVariant: 'Choose Variant',
      manualBarcode: 'Enter barcode manually', paySupplier: 'Pay Supplier',
      phone: 'Phone', address: 'Address', name: 'Name',
      addCustomer: 'Add Customer', addSupplier: 'Add Supplier',
      addStaff: 'Add Staff', addPromo: 'Add Promo',
      units: { piece: 'Piece', pack: 'Pack', box: 'Box', carton: 'Carton', kg: 'kg', g: 'g', liter: 'Liter', meter: 'Meter' },
      roles: { super_admin: 'Super Admin', branch_manager: 'Branch Manager', inventory_clerk: 'Inventory Clerk', accountant: 'Accountant', cashier: 'Cashier' },
      expenseCats: { rent: 'Rent', electricity: 'Electricity', salaries: 'Salaries', maintenance: 'Maintenance', delivery: 'Delivery', misc: 'Misc' }
    }
  };

  /* ======================== SECURITY & HELPERS ======================== */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeCsvCell(v) {
    var s = String(v == null ? '' : v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function safeStorageGet(k, fallback) {
    try { var v = localStorage.getItem(k); return v === null ? fallback : v; } catch (e) { return fallback; }
  }
  function safeStorageSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function num(v, d) {
    var n = Number(v);
    return Number.isFinite(n) ? n : (d || 0);
  }

  function isAuthorizedEmail(email) {
    return String(email || '').trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL;
  }

  function roundIqd(amount, rule) {
    var n = Math.round(num(amount));
    if (rule === '250') return Math.round(n / 250) * 250;
    if (rule === '500') return Math.round(n / 500) * 500;
    return n;
  }

  function fmtIqd(amount) {
    var n = Math.round(num(amount));
    return n.toLocaleString('en-US') + ' د.ع';
  }

  function fmtUsd(amount) {
    var n = num(amount);
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function iqdToUsd(iqd, rate) {
    var r = num(rate) > 0 ? num(rate) : DEFAULT_EXCHANGE_RATE;
    return Math.round((num(iqd) / r) * 100) / 100;
  }

  function usdToIqd(usd, rate) {
    var r = num(rate) > 0 ? num(rate) : DEFAULT_EXCHANGE_RATE;
    return Math.round(num(usd) * r);
  }

  function fmtDate(ts) {
    if (!ts) return '—';
    try {
      return new Date(ts).toLocaleString(state.lang === 'en' ? 'en-GB' : state.lang === 'ar' ? 'ar-IQ' : 'ku', {
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return new Date(ts).toISOString().slice(0, 16).replace('T', ' ');
    }
  }

  function locText(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.ku || obj.en || obj.ar || '';
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.ku;
    var parts = String(key).split('.');
    var cur = dict;
    for (var i = 0; i < parts.length; i++) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, parts[i])) cur = cur[parts[i]];
      else return key;
    }
    return typeof cur === 'string' ? cur : key;
  }

  function downloadFile(filename, content, mime) {
    var blob = new Blob(['\uFEFF' + content], { type: mime || 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function playBeep(ok) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = ok ? 'sine' : 'sawtooth';
      osc.frequency.value = ok ? 920 : 210;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(function () { osc.stop(); ctx.close().catch(function () {}); }, ok ? 75 : 180);
    } catch (e) {}
  }

  function randomSaltHex() {
    var arr = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(arr);
    else for (var i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    return Array.prototype.map.call(arr, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }

  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      var data = new TextEncoder().encode(str);
      var buf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    }
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }

  function readLoginGuard() {
    try {
      var raw = JSON.parse(safeStorageGet(LS_GUARD_KEY, '{}'));
      return { attempts: num(raw.attempts, 0), lockedUntil: num(raw.lockedUntil, 0) };
    } catch (e) {
      return { attempts: 0, lockedUntil: 0 };
    }
  }

  function recordFailedLogin() {
    var g = readLoginGuard();
    g.attempts += 1;
    if (g.attempts >= 5) {
      var steps = [30, 60, 120, 300];
      var sec = steps[Math.min(g.attempts - 5, steps.length - 1)];
      g.lockedUntil = Date.now() + sec * 1000;
    }
    safeStorageSet(LS_GUARD_KEY, JSON.stringify(g));
    return g;
  }

  function clearLoginGuard() {
    safeStorageSet(LS_GUARD_KEY, JSON.stringify({ attempts: 0, lockedUntil: 0 }));
  }

  function loadExternalScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === '1') return resolve();
        existing.addEventListener('load', resolve);
        existing.addEventListener('error', reject);
        return;
      }
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { s.dataset.loaded = '1'; resolve(); };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function makeMiniQrSvg(text, size) {
    size = size || 84;
    var s = String(text || 'AYOUBI');
    var n = 21;
    var cell = size / n;
    var hash = 5381;
    for (var i = 0; i < s.length; i++) hash = ((hash << 5) + hash + s.charCodeAt(i)) >>> 0;
    var rects = '';
    function finder(ox, oy) {
      rects += '<rect x="' + (ox * cell) + '" y="' + (oy * cell) + '" width="' + (7 * cell) + '" height="' + (7 * cell) + '" fill="#000"/>';
      rects += '<rect x="' + ((ox + 1) * cell) + '" y="' + ((oy + 1) * cell) + '" width="' + (5 * cell) + '" height="' + (5 * cell) + '" fill="#fff"/>';
      rects += '<rect x="' + ((ox + 2) * cell) + '" y="' + ((oy + 2) * cell) + '" width="' + (3 * cell) + '" height="' + (3 * cell) + '" fill="#000"/>';
    }
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        if ((x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8)) continue;
        hash = (Math.imul(hash ^ (x * 31 + y * 17), 16777619)) >>> 0;
        if ((hash & 3) === 0 || (hash & 7) === 5) {
          rects += '<rect x="' + (x * cell).toFixed(2) + '" y="' + (y * cell).toFixed(2) + '" width="' + (cell + 0.1).toFixed(2) + '" height="' + (cell + 0.1).toFixed(2) + '" fill="#000"/>';
        }
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" style="display:inline-block;background:#fff;padding:3px;border:1px solid #e2e8f0;border-radius:4px;">' + rects + '</svg>';
  }

  function makeFallbackBarcodeSvg(code) {
    var s = String(code || '000000');
    var x = 6;
    var bars = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      for (var b = 0; b < 4; b++) {
        var w = ((c >> b) & 1) ? 2.4 : 1.2;
        if (b % 2 === 0) bars += '<rect x="' + x.toFixed(1) + '" y="4" width="' + w + '" height="38" fill="#000"/>';
        x += w + 1.1;
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Math.ceil(x + 6) + ' 56" style="max-width:100%;height:48px;">' + bars + '<text x="' + (x / 2).toFixed(1) + '" y="52" text-anchor="middle" font-size="9" font-family="monospace" fill="#000">' + esc(s) + '</text></svg>';
  }

  /* ======================== DEFAULT DATA & SEED ======================== */
  function defaultRolePermissions() {
    return {
      super_admin: { viewCostPrices: true, editSellingPrices: true, changeExchangeRate: true, processRefunds: true, maxDiscountPercent: 100, openCloseDrawer: true, viewProfitReports: true, manageStaff: true, exportData: true, voidItems: true },
      branch_manager: { viewCostPrices: true, editSellingPrices: true, changeExchangeRate: false, processRefunds: true, maxDiscountPercent: 30, openCloseDrawer: true, viewProfitReports: true, manageStaff: false, exportData: true, voidItems: true },
      inventory_clerk: { viewCostPrices: true, editSellingPrices: false, changeExchangeRate: false, processRefunds: false, maxDiscountPercent: 0, openCloseDrawer: false, viewProfitReports: false, manageStaff: false, exportData: true, voidItems: false },
      accountant: { viewCostPrices: true, editSellingPrices: false, changeExchangeRate: false, processRefunds: true, maxDiscountPercent: 0, openCloseDrawer: false, viewProfitReports: true, manageStaff: false, exportData: true, voidItems: false },
      cashier: { viewCostPrices: false, editSellingPrices: false, changeExchangeRate: false, processRefunds: false, maxDiscountPercent: 10, openCloseDrawer: true, viewProfitReports: false, manageStaff: false, exportData: false, voidItems: false }
    };
  }

  function daysFromNow(days) {
    return new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
  }

  function createDemoSnapshot() {
    var now = Date.now();
    var rate = DEFAULT_EXCHANGE_RATE;
    var settings = {
      storeName: { ku: 'مۆڵ و مارکێتی ئەیوبی', ar: 'مول وسوبرماركت أيوبي', en: 'Ayoubi Market & Mall' },
      branchName: { ku: 'لقی سەرەکی — هەولێر', ar: 'الفرع الرئيسي — أربيل', en: 'Main Branch — Erbil' },
      address: 'شەقامی ١٠٠ مەتری، هەولێر',
      phone: '0750 123 4567',
      taxId: 'IQ-TAX-2027-001',
      defaultTaxRate: 0,
      taxEnabledByDefault: false,
      exchangeRate: rate,
      roundingRule: '250',
      receiptWidth: '80mm',
      receiptFooter: {
        ku: 'سوپاس بۆ بازاڕکردن لای ئێمە! گەڕاندنەوە تا ٤٨ کاتژمێر بە پسوڵە.',
        ar: 'شكراً لتسوقكم معنا! الاستبدال والاسترجاع خلال 48 ساعة مع الفاتورة.',
        en: 'Thank you for shopping with us! Returns accepted within 48h with receipt.'
      },
      loyaltyPointsPer1000Iqd: 1,
      idleLockMinutes: 30,
      scaleBarcodePrefix: '20',
      scalePluLength: 5,
      scaleValueMode: 'weight_grams',
      defaultWarehouseId: 'wh_main',
      updatedAt: now
    };
    var warehouses = [
      { id: 'wh_main', name: { ku: 'نهۆمی سەرەکی مۆڵ', ar: 'صالة المول الرئيسية', en: 'Main Mall Floor' }, code: 'MAIN', address: 'Floor 1', phone: '0750 123 4567', isDefault: true, isDemo: true },
      { id: 'wh_back', name: { ku: 'کۆگای پشتەوە', ar: 'المخزن الخلفي', en: 'Back Storage' }, code: 'BACK', address: 'Zone B', isDemo: true },
      { id: 'wh_cold', name: { ku: 'ژووری سارد', ar: 'غرفة التبريد', en: 'Cold Room' }, code: 'COLD', address: 'Zone C', isDemo: true }
    ];
    var categories = [
      { id: 'cat_bev', name: { ku: 'خواردنەوە', ar: 'مشروبات', en: 'Beverages' }, color: '#0284c7', sortOrder: 1, isDemo: true },
      { id: 'cat_groc', name: { ku: 'خۆراک و کەلوپەل', ar: 'بقالة', en: 'Groceries' }, color: '#059669', sortOrder: 2, isDemo: true },
      { id: 'cat_dairy', name: { ku: 'شیرەمەنی', ar: 'ألبان', en: 'Dairy' }, color: '#2563eb', sortOrder: 3, isDemo: true },
      { id: 'cat_fresh', name: { ku: 'تەرازوو و میوە', ar: 'ميزان وفواكه', en: 'Fresh & Scale' }, color: '#16a34a', sortOrder: 4, isDemo: true },
      { id: 'cat_snack', name: { ku: 'چەرەس و شیرینی', ar: 'حلويات ومكسرات', en: 'Snacks & Sweets' }, color: '#d97706', sortOrder: 5, isDemo: true },
      { id: 'cat_home', name: { ku: 'پاککەرەوە و ماڵ', ar: 'منظفات ومنزل', en: 'Household' }, color: '#0891b2', sortOrder: 6, isDemo: true },
      { id: 'cat_elec', name: { ku: 'ئەلیکترۆنیات', ar: 'إلكترونيات', en: 'Electronics' }, color: '#334155', sortOrder: 7, isDemo: true },
      { id: 'cat_style', name: { ku: 'جلوبەرگ و جوانکاری', ar: 'أزياء وتجميل', en: 'Fashion & Beauty' }, color: '#be123c', sortOrder: 8, isDemo: true }
    ];
    var suppliers = [
      { id: 'sup_1', companyName: 'کۆمپانیای کوردستان بۆ بازرگانی خۆراک', contactPerson: 'ڕێباز ئەحمەد', phone: '0750 444 1122', address: 'هەولێر - گەنجی', currency: 'IQD', payableIqd: 1250000, payableUsd: 0, isDemo: true, createdAt: now - 30 * 86400000 },
      { id: 'sup_2', companyName: 'Zanko Electronics Distribution', contactPerson: 'Karwan Mustafa', phone: '0770 888 3344', address: 'Sulaymaniyah', currency: 'USD', payableIqd: 0, payableUsd: 840, isDemo: true, createdAt: now - 25 * 86400000 }
    ];
    function mkP(id, sku, ku, ar, en, cat, bc, unit, costIqd, sellIqd, stock, minStock, color, opt) {
      opt = opt || {};
      var bcs = [{ code: bc, multiplier: 1, label: unit }];
      if (opt.cb) bcs.push({ code: opt.cb, multiplier: opt.cm || 12, label: 'carton' });
      return {
        id: id, sku: sku, name: { ku: ku, ar: ar, en: en }, categoryId: cat,
        brand: opt.brand || '', barcodes: bcs, pluCode: opt.plu || '', isScaleItem: !!opt.scale,
        unit: unit, costPriceIqd: costIqd, costPriceUsd: iqdToUsd(costIqd, rate),
        sellingPriceIqd: sellIqd, sellingPriceUsd: iqdToUsd(sellIqd, rate),
        priceLinkedToUsd: !!opt.linkedUsd, taxRate: 0, stock: stock,
        warehouseStock: { wh_main: Math.ceil(stock * 0.65), wh_back: Math.floor(stock * 0.35), wh_cold: (cat === 'cat_dairy' || cat === 'cat_fresh') ? Math.max(0, Math.floor(stock * 0.3)) : 0 },
        minStock: minStock, expiryDate: opt.expiry || '', supplierId: opt.sup || 'sup_1',
        variants: opt.variants || null, favorite: !!opt.fav, colorTag: color, isDemo: true, updatedAt: now
      };
    }
    var products = [
      mkP('p_01', 'BEV-001', 'ئاوی مێرۆ ٣٣٠مل', 'مياه ميرو 330 مل', 'Water 330ml', 'cat_bev', '6281001000011', 'piece', 175, 250, 340, 48, '#0284c7', { cb: '6281001000019', cm: 24, expiry: daysFromNow(300), fav: true, brand: 'Mero' }),
      mkP('p_02', 'BEV-002', 'پێپسی ٣٣٠مل', 'بيبسي 330 مل', 'Pepsi Can 330ml', 'cat_bev', '6281001000028', 'piece', 520, 750, 210, 36, '#1d4ed8', { cb: '6281001000026', cm: 24, expiry: daysFromNow(220), fav: true, brand: 'Pepsi' }),
      mkP('p_03', 'BEV-003', 'چای سێلانی مەحمود ٥٠٠گ', 'شاي محمود سيلاني 500غ', 'Mahmood Tea 500g', 'cat_bev', '6281001000035', 'pack', 6200, 7750, 48, 10, '#0f766e', { expiry: daysFromNow(540), fav: true, brand: 'Mahmood' }),
      mkP('p_04', 'BEV-004', 'قاوەی نێسکافێ گۆڵد ٢٠٠گ', 'نسكافيه جولد 200غ', 'Nescafe Gold 200g', 'cat_bev', '6281001000042', 'piece', 11500, 14500, 18, 8, '#b45309', { expiry: daysFromNow(400), brand: 'Nescafe' }),
      mkP('p_05', 'GRC-001', 'برنجی مەحمود ٥کیلۆ', 'أرز محمود 5 كغم', 'Basmati Rice 5kg', 'cat_groc', '6281002000018', 'pack', 11250, 13500, 64, 15, '#059669', { expiry: daysFromNow(600), fav: true, brand: 'Mahmood' }),
      mkP('p_06', 'GRC-002', 'ڕۆنی زەیتون ١لیتر', 'زيت زيتون 1 لتر', 'Olive Oil 1L', 'cat_groc', '6281002000025', 'liter', 9500, 12000, 26, 8, '#15803d', { expiry: daysFromNow(45), brand: 'Kurdistan' }),
      mkP('p_07', 'GRC-003', 'شەکر ١کیلۆ', 'سكر أبيض 1 كغم', 'White Sugar 1kg', 'cat_groc', '6281002000032', 'kg', 1200, 1500, 110, 20, '#475569', { fav: true }),
      mkP('p_08', 'GRC-004', 'دۆشاوی تەماتە ٨٠٠گ', 'معجون طماطم 800غ', 'Tomato Paste 800g', 'cat_groc', '6281002000049', 'piece', 1850, 2500, 8, 15, '#dc2626', { expiry: daysFromNow(180) }),
      mkP('p_09', 'DRY-001', 'ماستی کوردی ١کیلۆ', 'لبن كردي طازج 1 كغم', 'Fresh Yogurt 1kg', 'cat_dairy', '6281003000015', 'piece', 1600, 2250, 34, 10, '#2563eb', { expiry: daysFromNow(12), fav: true }),
      mkP('p_10', 'DRY-002', 'شیری پاستۆریزە ١لیتر', 'حليب مبستر 1 لتر', 'Fresh Milk 1L', 'cat_dairy', '6281003000022', 'liter', 1450, 2000, 7, 12, '#0369a1', { expiry: daysFromNow(18) }),
      mkP('p_11', 'FRS-001', 'سێوی سوور (تەرازوو)', 'تفاح أحمر (ميزان)', 'Red Apples (Scale)', 'cat_fresh', '2000101', 'kg', 1400, 2250, 85, 15, '#16a34a', { plu: '00101', scale: true, expiry: daysFromNow(25), fav: true }),
      mkP('p_12', 'FRS-002', 'فستقی برژاو (تەرازوو)', 'فستق محمص (ميزان)', 'Roasted Pistachios', 'cat_fresh', '2000105', 'kg', 18500, 24000, 22, 5, '#65a30d', { plu: '00105', scale: true, expiry: daysFromNow(150), fav: true }),
      mkP('p_13', 'SNK-001', 'چپس لێیز کلاسیک', 'شيبس ليز كلاسيك', 'Lays Classic Chips', 'cat_snack', '6281004000012', 'piece', 500, 750, 140, 25, '#d97706', { expiry: daysFromNow(160), fav: true }),
      mkP('p_14', 'SNK-002', 'شۆکۆلاتەی کیندەر', 'شوكولاتة كيندر', 'Kinder Chocolate Pack', 'cat_snack', '6281004000029', 'pack', 1900, 2500, 55, 12, '#ea580c', { expiry: daysFromNow(190) }),
      mkP('p_15', 'HOM-001', 'پاوەدەری جلشۆر ٣کیلۆ', 'مسحوق غسيل 3 كغم', 'Laundry Detergent 3kg', 'cat_home', '6281005000019', 'pack', 7200, 9500, 31, 8, '#0891b2'),
      mkP('p_16', 'ELC-001', 'شاحنەی خێرای USB-C 65W', 'شاحن سريع USB-C 65W', 'Fast Charger 65W USB-C', 'cat_elec', '6281006000016', 'piece', usdToIqd(16, rate), usdToIqd(24, rate), 24, 5, '#334155', { linkedUsd: true, sup: 'sup_2', brand: 'Anker' }),
      mkP('p_17', 'ELC-002', 'گوێبیستی بێسیمی بلوتووس', 'سماعات بلوتوث لاسلكية', 'Wireless Earbuds Pro', 'cat_elec', '6281006000023', 'piece', usdToIqd(28, rate), usdToIqd(42, rate), 14, 4, '#1e293b', { linkedUsd: true, sup: 'sup_2', brand: 'SoundCore' }),
      mkP('p_18', 'FAS-001', 'تیشێرتی قوماشی پرێمیۆم', 'تيشيرت قطن فاخر', 'Premium Cotton T-Shirt', 'cat_style', '6281007000013', 'piece', 9000, 15000, 42, 8, '#be123c', {
        brand: 'Ayoubi Wear',
        variants: [
          { id: 'v_s_blk', name: 'S / Black', sku: 'FAS-001-SB', priceDeltaIqd: 0, stock: 12 },
          { id: 'v_m_blk', name: 'M / Black', sku: 'FAS-001-MB', priceDeltaIqd: 0, stock: 16 },
          { id: 'v_l_wht', name: 'L / White', sku: 'FAS-001-LW', priceDeltaIqd: 1000, stock: 14 }
        ]
      })
    ];
    var customers = [
      { id: 'cust_1', name: 'هاوکار محەمەد', phone: '0750 321 9876', address: 'هەولێر - شۆڕش', group: 'vip', creditLimitIqd: 500000, balanceIqd: 85000, storeCreditIqd: 0, loyaltyPoints: 420, totalSpendIqd: 1840000, ledger: [{ id: 'ldg_1', type: 'sale_credit', amountIqd: 85000, currency: 'IQD', originalAmount: 85000, invoiceNo: 'INV-2027-0001', note: 'فرۆشتنی قەرز', createdAt: now - 3 * 86400000 }], isDemo: true, createdAt: now - 40 * 86400000 },
      { id: 'cust_2', name: 'سارا کەریم', phone: '0770 555 0199', address: 'هەولێر - بەختیاری', group: 'wholesale', creditLimitIqd: 1500000, balanceIqd: 240000, storeCreditIqd: 15000, loyaltyPoints: 980, totalSpendIqd: 4200000, ledger: [{ id: 'ldg_2', type: 'sale_credit', amountIqd: 240000, currency: 'IQD', originalAmount: 240000, invoiceNo: 'INV-2027-0002', note: 'کڕینی جوملە', createdAt: now - 6 * 86400000 }], isDemo: true, createdAt: now - 60 * 86400000 }
    ];
    var methods = ['cash_iqd', 'cash_usd', 'card', 'transfer', 'cash_iqd'];
    var invoices = [];
    for (var i = 0; i < 12; i++) {
      var daysAgo = i < 4 ? 0 : i < 8 ? i - 3 : i;
      var ts = now - daysAgo * 86400000 - (i % 5) * 3600000;
      var p1 = products[i % products.length];
      var p2 = products[(i + 3) % products.length];
      var q1 = (i % 3) + 1;
      var q2 = (i % 2) + 1;
      var sub = p1.sellingPriceIqd * q1 + p2.sellingPriceIqd * q2;
      var cost = p1.costPriceIqd * q1 + p2.costPriceIqd * q2;
      var m = methods[i % 5];
      invoices.push({
        id: 'inv_demo_' + (i + 1),
        invoiceNo: 'INV-2027-' + String(i + 1).padStart(4, '0'),
        branchId: 'wh_main', shiftId: 'shf_demo_1',
        cashierUid: i % 2 === 0 ? 'staff_cashier_1' : 'staff_cashier_2',
        cashierName: i % 2 === 0 ? 'ئاریان عەلی' : 'نەورۆز جەمال',
        customerId: i % 4 === 0 ? 'cust_1' : '', customerName: i % 4 === 0 ? 'هاوکار محەمەد' : '',
        items: [
          { lineId: 'ln_' + i + '_1', productId: p1.id, sku: p1.sku, name: p1.name, unit: p1.unit, qty: q1, multiplier: 1, unitPriceIqd: p1.sellingPriceIqd, originalPriceIqd: p1.sellingPriceIqd, costPriceIqd: p1.costPriceIqd, discountType: 'percent', discountValue: 0, taxRate: 0 },
          { lineId: 'ln_' + i + '_2', productId: p2.id, sku: p2.sku, name: p2.name, unit: p2.unit, qty: q2, multiplier: 1, unitPriceIqd: p2.sellingPriceIqd, originalPriceIqd: p2.sellingPriceIqd, costPriceIqd: p2.costPriceIqd, discountType: 'percent', discountValue: 0, taxRate: 0 }
        ],
        subtotalIqd: sub, itemDiscountsIqd: 0, billDiscountType: 'percent', billDiscountValue: 0, billDiscountIqd: 0,
        taxEnabled: false, taxIqd: 0, roundingAdjustmentIqd: 0, grandTotalIqd: sub, grandTotalUsd: iqdToUsd(sub, rate),
        exchangeRate: rate,
        payments: [{ method: m, amount: m === 'cash_usd' ? iqdToUsd(sub, rate) : sub, currency: m === 'cash_usd' ? 'USD' : 'IQD', iqdEquivalent: sub }],
        tenderedIqd: sub, changeIqd: 0, creditAmountIqd: 0, profitIqd: sub - cost,
        status: 'completed', createdAt: ts, synced: true, isDemo: true
      });
    }
    return {
      products: products, categories: categories, warehouses: warehouses,
      invoices: invoices, returns: [], movements: [], stocktakes: [],
      suppliers: suppliers, purchaseOrders: [], customers: customers,
      promotions: [
        { id: 'promo_1', code: 'AYOUBI10', title: { ku: 'داشکاندنی ١٠٪', ar: 'خصم 10%', en: '10% Welcome Discount' }, type: 'percent', value: 10, minCartIqd: 25000, active: true },
        { id: 'promo_2', code: 'BOGO1', title: { ku: 'دوان بکڕە یەکێک دیاری', ar: 'اشترِ 2 واحصل على 1 مجاناً', en: 'Buy 2 Get 1' }, type: 'bogo', value: 1, minCartIqd: 0, buyQty: 2, getQty: 1, categoryId: 'cat_bev', active: true }
      ],
      shifts: [],
      expenses: [
        { id: 'exp_1', category: 'electricity', title: 'مۆلیدە و کارەبا', amountIqd: 185000, amountUsd: iqdToUsd(185000, rate), userName: 'ئاریان عەلی', createdAt: now - 2 * 86400000, isDemo: true, synced: true },
        { id: 'exp_2', category: 'delivery', title: 'گەیاندنی کاڵای کۆگا', amountIqd: 45000, amountUsd: iqdToUsd(45000, rate), userName: 'نەورۆز جەمال', createdAt: now - 86400000, isDemo: true, synced: true }
      ],
      heldCarts: [],
      staff: [
        { id: 'staff_admin', name: 'Super Admin', email: AUTHORIZED_ADMIN_EMAIL, role: 'super_admin', active: true, branchId: 'wh_main', createdAt: now - 60 * 86400000 },
        { id: 'staff_cashier_1', name: 'ئاریان عەلی', email: 'aryan@ayoubi.site', phone: '0750 111 2233', role: 'cashier', active: true, branchId: 'wh_main', createdAt: now - 20 * 86400000 },
        { id: 'staff_cashier_2', name: 'نەورۆز جەمال', email: 'nawroz@ayoubi.site', phone: '0750 444 5566', role: 'branch_manager', active: true, branchId: 'wh_main', createdAt: now - 15 * 86400000 }
      ],
      rolePermissions: defaultRolePermissions(),
      rateLogs: [{ id: 'rl_init', oldRate: 1680, newRate: 1680, recalculatedPrices: false, userEmail: 'system', createdAt: now - 7 * 86400000 }],
      auditLogs: [],
      settings: settings,
      syncQueue: [],
      demoSeeded: true
    };
  }

  /* ======================== INDEXEDDB ======================== */
  function openIdb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) return reject(new Error('No IndexedDB'));
      var req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function idbLoad() {
    return openIdb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(IDB_STORE, 'readonly');
        var req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error); };
      });
    }).catch(function () { return null; });
  }

  var saveTimer = null;
  function scheduleSaveDb() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      if (!state.db) return;
      openIdb().then(function (db) {
        var tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(state.db, IDB_KEY);
      }).catch(function () {});
    }, 120);
  }

  /* ======================== FIREBASE COMPAT ======================== */
  var fbApp = null;
  var fbAuth = null;
  var fbDb = null;

  function initFirebase() {
    try {
      if (window.firebase && typeof window.firebase.initializeApp === 'function') {
        fbApp = window.firebase.apps && window.firebase.apps.length
          ? window.firebase.app()
          : window.firebase.initializeApp(FIREBASE_CONFIG);
        fbAuth = window.firebase.auth ? window.firebase.auth() : null;
        fbDb = window.firebase.database ? window.firebase.database() : null;
        if (fbAuth) {
          fbAuth.onAuthStateChanged(function (user) {
            if (user && isAuthorizedEmail(user.email)) {
              state.adminUser = { email: user.email, uid: user.uid };
            } else {
              state.adminUser = null;
              if (state.view === 'admin') state.view = 'pos';
            }
            render();
          });
        }
      }
    } catch (e) {
      fbAuth = null;
      fbDb = null;
    }
  }

  function queueSync(path, payload, method) {
    if (!state.db) return;
    if (!Array.isArray(state.db.syncQueue)) state.db.syncQueue = [];
    state.db.syncQueue.push({
      id: uid('sq'), path: path, payload: payload, method: method || 'set', createdAt: Date.now(), attempts: 0
    });
    if (state.db.syncQueue.length > 200) state.db.syncQueue = state.db.syncQueue.slice(-200);
    scheduleSaveDb();
    if (navigator.onLine && fbDb && state.adminUser) flushSyncQueue(true);
  }

  async function flushSyncQueue(silent) {
    if (!state.db || !fbDb || !navigator.onLine) {
      if (!silent) toast(t('offline'), 'warn');
      return;
    }
    var q = state.db.syncQueue || [];
    if (q.length === 0) {
      if (!silent) toast(t('synced'), 'ok');
      return;
    }
    var rem = [];
    var okCount = 0;
    for (var i = 0; i < q.length; i++) {
      var item = q[i];
      try {
        var r = fbDb.ref('cashier/' + item.path);
        if (item.method === 'remove') await r.remove();
        else await r.set(item.payload);
        okCount++;
      } catch (e) {
        item.attempts = (item.attempts || 0) + 1;
        rem.push(item);
      }
    }
    state.db.syncQueue = rem;
    scheduleSaveDb();
    if (!silent) toast(okCount > 0 ? t('synced') + ' (' + okCount + ')' : t('syncPending'), okCount > 0 ? 'ok' : 'warn');
    render();
  }

  async function pullRemoteData() {
    if (!fbDb || !navigator.onLine || !state.db) return;
    try {
      var snap = await fbDb.ref('cashier').once('value');
      if (!snap.exists()) return;
      var val = snap.val() || {};
      ['products', 'customers', 'invoices', 'expenses', 'auditLogs'].forEach(function (k) {
        if (val[k]) state.db[k] = Array.isArray(val[k]) ? val[k].filter(Boolean) : Object.values(val[k]);
      });
      if (val.settings) state.db.settings = Object.assign({}, state.db.settings, val.settings);
      scheduleSaveDb();
      toast(t('synced'), 'ok');
      render();
    } catch (e) {
      toast(t('offline'), 'warn');
    }
  }

  function addAudit(action, target, oldVal, newVal) {
    if (!state.db) return;
    var entry = {
      id: uid('aud'),
      action: action,
      actorEmail: state.adminUser ? state.adminUser.email : 'cashier-terminal',
      actorRole: state.adminUser ? 'super_admin' : 'cashier',
      target: target || '',
      oldValue: oldVal != null ? String(oldVal) : '',
      newValue: newVal != null ? String(newVal) : '',
      deviceInfo: (navigator.platform || 'web') + ' / ' + (navigator.userAgent || '').slice(0, 40),
      createdAt: Date.now(),
      synced: false
    };
    state.db.auditLogs.unshift(entry);
    if (state.db.auditLogs.length > 300) state.db.auditLogs = state.db.auditLogs.slice(0, 300);
    queueSync('auditLogs/' + entry.id, entry, 'set');
  }

  /* ======================== APP STATE ======================== */
  var state = {
    lang: (function () { var l = safeStorageGet(LS_LANG_KEY, 'ku'); return I18N[l] ? l : 'ku'; })(),
    theme: (function () { var th = safeStorageGet(LS_THEME_KEY, 'dark'); return (th === 'light' || th === 'contrast') ? th : 'dark'; })(),
    view: 'pos', // 'pos' | 'admin'
    adminTab: 'dashboard',
    db: null,
    adminUser: null,
    online: navigator.onLine,
    deferredInstall: null,
    flash: '',
    search: '',
    catId: 'all',
    favOnly: false,
    cart: [],
    customerId: '',
    billDiscType: 'percent',
    billDiscVal: 0,
    taxEnabled: false,
    orderNote: '',
    modal: null, // { type, data }
    toasts: [],
    locked: false,
    lastActivity: Date.now(),
    yearClicks: [],
    invWarehouseId: 'wh_main',
    invCounts: {},
    catalogSearch: '',
    labelIds: {},
    lastReceipt: null
  };

  var displayBc = null;
  try {
    if (window.BroadcastChannel) displayBc = new BroadcastChannel(DISPLAY_CHANNEL);
  } catch (e) {}

  function broadcastCart() {
    var calc = computeCartTotals();
    var payload = {
      items: state.cart,
      subtotalIqd: calc.subtotalIqd,
      discountIqd: calc.itemDiscountsIqd + calc.billDiscountIqd,
      taxIqd: calc.taxIqd,
      grandTotalIqd: calc.grandTotalIqd,
      grandTotalUsd: calc.grandTotalUsd,
      exchangeRate: state.db ? state.db.settings.exchangeRate : DEFAULT_EXCHANGE_RATE,
      lang: state.lang,
      storeName: state.db ? locText(state.db.settings.storeName) : 'Ayoubi Market & Mall',
      ts: Date.now()
    };
    safeStorageSet(LS_CART_KEY, JSON.stringify(payload));
    if (displayBc) try { displayBc.postMessage(payload); } catch (e) {}
  }

  /* ======================== TOAST & FLASH ======================== */
  function toast(msg, kind) {
    var id = uid('t');
    state.toasts.push({ id: id, msg: String(msg), kind: kind || 'ok' });
    renderToasts();
    setTimeout(function () {
      state.toasts = state.toasts.filter(function (x) { return x.id !== id; });
      renderToasts();
    }, 3200);
  }

  function renderToasts() {
    var box = document.getElementById('cx-toaster');
    if (!box) return;
    box.innerHTML = state.toasts.map(function (x) {
      return '<div class="cx-glass-strong cx-toast ' + esc(x.kind) + '">' + esc(x.msg) + '</div>';
    }).join('');
  }

  function flashBorder(ok) {
    state.flash = ok ? 'flash-ok' : 'flash-err';
    var shell = document.querySelector('.cx-shell');
    if (shell) shell.classList.add(state.flash);
    setTimeout(function () {
      if (shell) shell.classList.remove('flash-ok', 'flash-err');
      state.flash = '';
    }, 360);
  }

  /* ======================== CART & BARCODE ENGINE ======================== */
  function getActiveShift() {
    if (!state.db) return null;
    for (var i = 0; i < state.db.shifts.length; i++) {
      if (state.db.shifts[i].status === 'open') return state.db.shifts[i];
    }
    return null;
  }

  function computeCartTotals() {
    var settings = state.db ? state.db.settings : { exchangeRate: DEFAULT_EXCHANGE_RATE, roundingRule: '250', defaultTaxRate: 0 };
    var subtotal = 0;
    var itemDisc = 0;
    var costTotal = 0;
    state.cart.forEach(function (it) {
      var gross = num(it.unitPriceIqd) * num(it.qty);
      var d = it.discountType === 'percent' ? gross * (Math.min(100, Math.max(0, num(it.discountValue))) / 100) : Math.min(gross, Math.max(0, num(it.discountValue)));
      subtotal += gross;
      itemDisc += d;
      costTotal += num(it.costPriceIqd) * num(it.qty) * num(it.multiplier || 1);
    });
    var afterItems = Math.max(0, subtotal - itemDisc);
    var billDisc = state.billDiscType === 'percent'
      ? afterItems * (Math.min(100, Math.max(0, num(state.billDiscVal))) / 100)
      : Math.min(afterItems, Math.max(0, num(state.billDiscVal)));
    var taxable = Math.max(0, afterItems - billDisc);
    var taxIqd = state.taxEnabled ? Math.round(taxable * ((num(settings.defaultTaxRate) || 5) / 100)) : 0;
    var rawGrand = taxable + taxIqd;
    var grandIqd = roundIqd(rawGrand, settings.roundingRule);
    return {
      subtotalIqd: Math.round(subtotal),
      itemDiscountsIqd: Math.round(itemDisc),
      billDiscountIqd: Math.round(billDisc),
      taxIqd: taxIqd,
      roundingAdjustmentIqd: grandIqd - Math.round(rawGrand),
      grandTotalIqd: grandIqd,
      grandTotalUsd: iqdToUsd(grandIqd, settings.exchangeRate),
      profitIqd: Math.round(grandIqd - taxIqd - costTotal)
    };
  }

  function addProductToCart(prod, qty, multiplier, variant) {
    qty = num(qty, 1);
    multiplier = num(multiplier, 1);
    var lineKey = prod.id + '::' + (variant ? variant.id : 'base') + '::' + multiplier;
    var found = null;
    for (var i = 0; i < state.cart.length; i++) {
      if (state.cart[i].lineKey === lineKey) { found = state.cart[i]; break; }
    }
    if (found) {
      found.qty = Math.round((found.qty + qty) * 1000) / 1000;
    } else {
      var unitPrice = (prod.sellingPriceIqd + (variant ? num(variant.priceDeltaIqd) : 0)) * multiplier;
      state.cart.push({
        lineId: uid('ln'),
        lineKey: lineKey,
        productId: prod.id,
        variantId: variant ? variant.id : '',
        variantName: variant ? variant.name : '',
        sku: variant ? variant.sku : prod.sku,
        name: prod.name,
        unit: multiplier > 1 ? 'carton' : prod.unit,
        qty: qty,
        multiplier: multiplier,
        unitPriceIqd: unitPrice,
        originalPriceIqd: unitPrice,
        costPriceIqd: prod.costPriceIqd,
        discountType: 'percent',
        discountValue: 0,
        taxRate: prod.taxRate || 0,
        note: ''
      });
    }
    playBeep(true);
    flashBorder(true);
    toast(t('addedToCart') + ': ' + locText(prod.name), 'ok');
    broadcastCart();
    render();
  }

  function handleBarcodeScan(raw) {
    var code = String(raw || '').trim();
    if (!code || !state.db) return;
    // 1) Invoice QR shortcut
    if (code.indexOf('INV-') === 0) {
      state.modal = { type: 'returns', data: { search: code } };
      render();
      return;
    }
    // 2) Exact barcode or SKU match (incl. carton multiplier)
    for (var i = 0; i < state.db.products.length; i++) {
      var p = state.db.products[i];
      if (p.sku && p.sku.toLowerCase() === code.toLowerCase()) {
        addProductToCart(p, 1, 1);
        return;
      }
      var bcs = p.barcodes || [];
      for (var b = 0; b < bcs.length; b++) {
        if (bcs[b].code === code) {
          addProductToCart(p, 1, num(bcs[b].multiplier, 1));
          return;
        }
      }
    }
    // 3) Scale EAN-13 variable weight / price parser (prefix e.g. 20 + 5-digit PLU + 5-digit value + check)
    var prefix = state.db.settings.scaleBarcodePrefix || '20';
    var pluLen = num(state.db.settings.scalePluLength, 5);
    if (code.length >= prefix.length + pluLen + 5 && code.indexOf(prefix) === 0) {
      var plu = code.slice(prefix.length, prefix.length + pluLen);
      var valStr = code.slice(prefix.length + pluLen, prefix.length + pluLen + 5);
      var valNum = parseInt(valStr, 10);
      if (Number.isFinite(valNum)) {
        for (var j = 0; j < state.db.products.length; j++) {
          var sp = state.db.products[j];
          if (sp.pluCode === plu) {
            var q = state.db.settings.scaleValueMode === 'price_iqd'
              ? Math.max(0.01, Math.round((valNum / Math.max(1, sp.sellingPriceIqd)) * 1000) / 1000)
              : Math.max(0.001, Math.round((valNum / 1000) * 1000) / 1000);
            addProductToCart(sp, q, 1);
            return;
          }
        }
      }
    }
    playBeep(false);
    flashBorder(false);
    toast(t('productNotFound') + ': ' + code, 'err');
    if (state.adminUser) {
      state.modal = { type: 'unknownBarcode', data: { code: code } };
      render();
    }
  }

  /* ======================== RENDER HELPERS ======================== */
  function applyDocPrefs() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'en' ? 'ltr' : 'rtl';
    document.documentElement.setAttribute('data-cashier-theme', state.theme);
  }

  function renderCustomerDisplay() {
    var root = document.getElementById('cashier-root');
    var payload = null;
    try { payload = JSON.parse(safeStorageGet(LS_CART_KEY, 'null')); } catch (e) {}
    if (!payload) {
      payload = { items: [], subtotalIqd: 0, discountIqd: 0, taxIqd: 0, grandTotalIqd: 0, grandTotalUsd: 0, exchangeRate: DEFAULT_EXCHANGE_RATE, storeName: 'Ayoubi Market & Mall' };
    }
    var rows = (payload.items || []).map(function (it) {
      var lineTot = num(it.unitPriceIqd) * num(it.qty);
      return '<tr><td>' + esc(locText(it.name)) + '</td><td class="cx-mono">' + esc(it.qty) + '</td><td class="cx-mono">' + esc(fmtIqd(lineTot)) + '</td></tr>';
    }).join('');
    root.innerHTML =
      '<div class="cx-shell">' +
      '<div class="cx-cust-view">' +
      '<div class="cx-glass cx-panel" style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="cx-between"><div class="cx-brand"><span class="cx-brand-mark">A</span><span>' + esc(payload.storeName || t('appName')) + '</span></div>' +
      '<span class="cx-meta cx-mono">100 USD = ' + esc(fmtIqd((payload.exchangeRate || DEFAULT_EXCHANGE_RATE) * 100)) + '</span></div>' +
      (rows ? '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>' + esc(t('item')) + '</th><th>' + esc(t('qty')) + '</th><th>' + esc(t('total')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
        : '<div style="flex:1;display:flex;align-items:center;justify-content:center;padding:60px 16px;text-align:center;color:var(--cx-muted);font-size:1.15rem;">' + esc(t('thankYou')) + '</div>') +
      '</div>' +
      '<div class="cx-glass-strong cx-panel" style="display:flex;flex-direction:column;justify-content:center;gap:14px;">' +
      '<div class="cx-line"><span>' + esc(t('subtotal')) + '</span><span class="cx-mono">' + esc(fmtIqd(payload.subtotalIqd)) + '</span></div>' +
      '<div class="cx-line"><span>' + esc(t('discount')) + '</span><span class="cx-mono cx-amber">-' + esc(fmtIqd(payload.discountIqd)) + '</span></div>' +
      '<div class="cx-line"><span>' + esc(t('tax')) + '</span><span class="cx-mono">' + esc(fmtIqd(payload.taxIqd)) + '</span></div>' +
      '<div class="cx-grand" style="flex-direction:column;align-items:flex-start;gap:4px;">' +
      '<span class="cx-meta">' + esc(t('grandTotal')) + '</span>' +
      '<span class="cx-grand-iqd" style="font-size:2.4rem;">' + esc(fmtIqd(payload.grandTotalIqd)) + '</span>' +
      '<span class="cx-grand-usd" style="font-size:1.25rem;">' + esc(fmtUsd(payload.grandTotalUsd)) + '</span>' +
      '</div></div></div></div>';
  }

  function renderTopbar() {
    var rate100 = state.db.settings.exchangeRate * 100;
    var pending = (state.db.syncQueue || []).length;
    var shift = getActiveShift();
    return '<header class="cx-glass cx-topbar cx-no-print">' +
      '<div class="cx-brand"><span class="cx-brand-mark">A</span><span>' + esc(t('appName')) + '</span></div>' +
      '<div class="cx-topbar-center">' +
      '<span class="cx-meta cx-mono">100$ = ' + esc(rate100.toLocaleString('en-US')) + ' د.ع</span>' +
      '<span class="cx-sep">|</span>' +
      '<span class="cx-meta ' + (state.online ? 'cx-emerald' : 'cx-amber') + '">' + esc(state.online ? t('online') : t('offline')) + (pending > 0 ? ' (' + pending + ')' : '') + '</span>' +
      (shift ? '<span class="cx-sep">|</span><span class="cx-meta cx-emerald">' + esc(shift.shiftNo) + '</span>' : '') +
      '</div>' +
      '<div class="cx-topbar-actions">' +
      '<div class="cx-seg">' +
      ['ku', 'ar', 'en'].map(function (l) { return '<button type="button" data-act="lang" data-val="' + l + '" class="' + (state.lang === l ? 'active' : '') + '">' + l.toUpperCase() + '</button>'; }).join('') +
      '</div>' +
      '<div class="cx-seg">' +
      '<button type="button" data-act="theme" data-val="dark" class="' + (state.theme === 'dark' ? 'active' : '') + '" title="' + esc(t('themeDark')) + '">◐</button>' +
      '<button type="button" data-act="theme" data-val="light" class="' + (state.theme === 'light' ? 'active' : '') + '" title="' + esc(t('themeLight')) + '">☀</button>' +
      '<button type="button" data-act="theme" data-val="contrast" class="' + (state.theme === 'contrast' ? 'active' : '') + '" title="' + esc(t('themeContrast')) + '">◑</button>' +
      '</div>' +
      (state.view === 'admin'
        ? '<button type="button" class="cx-btn cx-btn-sm cx-btn-primary" data-act="go-pos">' + esc(t('backToPos')) + '</button>' +
          '<button type="button" class="cx-btn cx-btn-sm cx-btn-danger" data-act="signout">' + esc(t('signOut')) + '</button>'
        : '<button type="button" class="cx-btn cx-btn-sm" data-act="open-shift">' + esc(shift ? t('shift') : t('openShift')) + '</button>' +
          '<button type="button" class="cx-btn cx-btn-sm" data-act="open-returns">' + esc(t('returns')) + '</button>' +
          '<a class="cx-btn cx-btn-sm" href="?display=customer" target="_blank" rel="noopener">' + esc(t('customerDisplay')) + '</a>' +
          (state.deferredInstall ? '<button type="button" class="cx-btn cx-btn-sm cx-btn-emerald" data-act="install-pwa">' + esc(t('installApp')) + '</button>' : '')
      ) +
      '</div></header>';
  }

  function renderPos() {
    var q = state.search.trim().toLowerCase();
    var filtered = state.db.products.filter(function (p) {
      if (state.favOnly && !p.favorite) return false;
      if (state.catId !== 'all' && p.categoryId !== state.catId) return false;
      if (!q) return true;
      if (String(p.sku || '').toLowerCase().indexOf(q) >= 0) return true;
      if (locText(p.name).toLowerCase().indexOf(q) >= 0) return true;
      if (String(p.name.ku || '').toLowerCase().indexOf(q) >= 0 || String(p.name.ar || '').toLowerCase().indexOf(q) >= 0 || String(p.name.en || '').toLowerCase().indexOf(q) >= 0) return true;
      var bcs = p.barcodes || [];
      for (var i = 0; i < bcs.length; i++) if (String(bcs[i].code).indexOf(q) >= 0) return true;
      return false;
    });

    var catTabs = '<button type="button" class="cx-cat-tab ' + (!state.favOnly && state.catId === 'all' ? 'active' : '') + '" data-act="cat" data-val="all">' + esc(t('allCategories')) + '</button>' +
      '<button type="button" class="cx-cat-tab ' + (state.favOnly ? 'active' : '') + '" data-act="cat-fav">★ ' + esc(t('favorites')) + '</button>' +
      state.db.categories.map(function (c) {
        return '<button type="button" class="cx-cat-tab ' + (!state.favOnly && state.catId === c.id ? 'active' : '') + '" data-act="cat" data-val="' + esc(c.id) + '">' + esc(locText(c.name)) + '</button>';
      }).join('');

    var tiles = filtered.map(function (p) {
      var low = p.stock <= p.minStock;
      var initials = (p.sku || locText(p.name)).slice(0, 2).toUpperCase();
      return '<button type="button" class="cx-tile" data-act="add-prod" data-id="' + esc(p.id) + '">' +
        '<div class="cx-between" style="width:100%;">' +
        '<span class="cx-swatch" style="background:' + esc(p.colorTag || '#2563eb') + ';">' + esc(initials) + '</span>' +
        '<span class="cx-meta cx-mono ' + (low ? 'cx-danger' : '') + '">' + esc(p.stock) + '</span></div>' +
        '<div class="cx-tile-name">' + esc(locText(p.name)) + '</div>' +
        '<div class="cx-between" style="width:100%;">' +
        '<span class="cx-tile-price">' + esc(fmtIqd(p.sellingPriceIqd)) + '</span>' +
        '<span class="cx-meta cx-mono">' + esc(fmtUsd(iqdToUsd(p.sellingPriceIqd, state.db.settings.exchangeRate))) + '</span>' +
        '</div></button>';
    }).join('');

    var calc = computeCartTotals();
    var cartRows = state.cart.map(function (it) {
      var gross = num(it.unitPriceIqd) * num(it.qty);
      var d = it.discountType === 'percent' ? gross * (num(it.discountValue) / 100) : Math.min(gross, num(it.discountValue));
      var net = Math.max(0, gross - d);
      return '<div class="cx-cart-row">' +
        '<div class="cx-between"><strong style="font-size:0.84rem;">' + esc(locText(it.name)) + (it.variantName ? ' <span class="cx-meta">(' + esc(it.variantName) + ')</span>' : '') + '</strong>' +
        '<button type="button" class="cx-btn cx-btn-sm cx-btn-icon cx-btn-danger" data-act="rm-line" data-id="' + esc(it.lineId) + '">×</button></div>' +
        '<div class="cx-between">' +
        '<div class="cx-qty-box">' +
        '<button type="button" data-act="qty-step" data-id="' + esc(it.lineId) + '" data-delta="-1">−</button>' +
        '<input type="number" step="any" min="0.01" value="' + esc(it.qty) + '" data-input="line-qty" data-id="' + esc(it.lineId) + '" />' +
        '<button type="button" data-act="qty-step" data-id="' + esc(it.lineId) + '" data-delta="1">+</button>' +
        '</div>' +
        '<span class="cx-mono cx-emerald" style="font-weight:700;">' + esc(fmtIqd(net)) + '</span>' +
        '</div>' +
        '<div class="cx-row" style="font-size:0.74rem;color:var(--cx-muted);">' +
        '<span class="cx-mono">' + esc(fmtIqd(it.unitPriceIqd)) + ' × ' + esc(it.qty) + '</span>' +
        '<button type="button" class="cx-btn cx-btn-sm" style="min-height:24px;padding:0 7px;font-size:0.7rem;" data-act="line-disc" data-id="' + esc(it.lineId) + '">' + esc(t('discount')) + (it.discountValue > 0 ? ': ' + it.discountValue + (it.discountType === 'percent' ? '%' : '') : '') + '</button>' +
        '</div></div>';
    }).join('');

    var custOpts = '<option value="">' + esc(t('walkInCustomer')) + '</option>' + state.db.customers.map(function (c) {
      return '<option value="' + esc(c.id) + '" ' + (state.customerId === c.id ? 'selected' : '') + '>' + esc(c.name) + (c.balanceIqd > 0 ? ' (' + fmtIqd(c.balanceIqd) + ')' : '') + '</option>';
    }).join('');

    return '<main class="cx-pos-grid">' +
      '<section class="cx-glass cx-catalog-pane">' +
      '<div class="cx-search-row">' +
      '<input id="cx-pos-search" class="cx-input" type="search" value="' + esc(state.search) + '" placeholder="' + esc(t('searchPlaceholder')) + '" autocomplete="off" />' +
      '<div class="cx-row">' +
      '<button type="button" class="cx-btn cx-btn-primary" data-act="open-camera">' + esc(t('cameraScan')) + '</button>' +
      '</div></div>' +
      '<div class="cx-cat-strip">' + catTabs + '</div>' +
      '<div class="cx-prod-grid">' + (tiles || '<div class="cx-muted-wrap" style="padding:28px;">' + esc(t('noData')) + '</div>') + '</div>' +
      '<div class="cx-meta" style="margin-top:auto;">' + esc(t('usbReady')) + ' · F2 ' + esc(t('newSale')) + ' · F4 ' + esc(t('discount')) + ' · F8 ' + esc(t('hold')) + ' · F9 ' + esc(t('recall')) + ' · F12 ' + esc(t('checkout')) + '</div>' +
      '</section>' +
      '<aside class="cx-glass cx-cart-pane">' +
      '<div class="cx-between">' +
      '<strong style="font-size:1rem;">' + esc(t('cart')) + ' <span class="cx-meta">(' + state.cart.length + ')</span></strong>' +
      '<div class="cx-row">' +
      '<button type="button" class="cx-btn cx-btn-sm" data-act="hold-cart">' + esc(t('hold')) + '</button>' +
      '<button type="button" class="cx-btn cx-btn-sm" data-act="open-held">' + esc(t('recall')) + ' (' + state.db.heldCarts.length + ')</button>' +
      '<button type="button" class="cx-btn cx-btn-sm cx-btn-danger" data-act="clear-cart">' + esc(t('clearCart')) + '</button>' +
      '</div></div>' +
      '<select id="cx-cart-customer" class="cx-select" data-change="cart-customer">' + custOpts + '</select>' +
      '<div class="cx-cart-items">' + (cartRows || '<div class="cx-muted-wrap" style="text-align:center;padding:38px 12px;">' + esc(t('emptyCart')) + '</div>') + '</div>' +
      '<div class="cx-row">' +
      '<button type="button" class="cx-btn cx-btn-sm" data-act="open-bill-disc">' + esc(t('billDiscount')) + (state.billDiscVal > 0 ? ': ' + state.billDiscVal + (state.billDiscType === 'percent' ? '%' : '') : '') + '</button>' +
      '<button type="button" class="cx-btn cx-btn-sm ' + (state.taxEnabled ? 'cx-btn-amber' : '') + '" data-act="toggle-tax">' + esc(state.taxEnabled ? t('taxOn') : t('taxOff')) + '</button>' +
      '</div>' +
      '<input class="cx-input" id="cx-order-note" value="' + esc(state.orderNote) + '" placeholder="' + esc(t('orderNotePlaceholder')) + '" style="min-height:34px;font-size:0.8rem;" />' +
      '<div class="cx-totals">' +
      '<div class="cx-line"><span>' + esc(t('subtotal')) + '</span><span class="cx-mono">' + esc(fmtIqd(calc.subtotalIqd)) + '</span></div>' +
      (calc.itemDiscountsIqd + calc.billDiscountIqd > 0 ? '<div class="cx-line"><span>' + esc(t('discount')) + '</span><span class="cx-mono cx-amber">-' + esc(fmtIqd(calc.itemDiscountsIqd + calc.billDiscountIqd)) + '</span></div>' : '') +
      (calc.taxIqd > 0 ? '<div class="cx-line"><span>' + esc(t('tax')) + '</span><span class="cx-mono">' + esc(fmtIqd(calc.taxIqd)) + '</span></div>' : '') +
      (calc.roundingAdjustmentIqd !== 0 ? '<div class="cx-line"><span>' + esc(t('rounding')) + '</span><span class="cx-mono">' + esc((calc.roundingAdjustmentIqd > 0 ? '+' : '') + calc.roundingAdjustmentIqd) + '</span></div>' : '') +
      '<div class="cx-grand"><div><div class="cx-meta">' + esc(t('grandTotal')) + '</div><div class="cx-grand-usd">' + esc(fmtUsd(calc.grandTotalUsd)) + '</div></div><div class="cx-grand-iqd">' + esc(fmtIqd(calc.grandTotalIqd)) + '</div></div>' +
      '</div>' +
      '<button type="button" class="cx-btn cx-btn-emerald" style="min-height:48px;font-size:1rem;" data-act="open-payment" ' + (state.cart.length === 0 ? 'disabled' : '') + '>' + esc(t('checkout')) + '</button>' +
      '</aside></main>';
  }

  /* ======================== ADMIN ERP PORTAL ======================== */
  function renderAdminDashboard() {
    var now = Date.now();
    var startDay = new Date(); startDay.setHours(0, 0, 0, 0);
    var dayMs = startDay.getTime();
    var weekMs = now - 7 * 86400000;
    var monthMs = now - 30 * 86400000;

    var invs = state.db.invoices.filter(function (x) { return x.status !== 'voided'; });
    var todaySum = 0, weekSum = 0, monthSum = 0, profitSum = 0, todayCount = 0;
    var payTotals = { cash_iqd: 0, cash_usd: 0, card: 0, transfer: 0, credit: 0 };
    var prodQty = {};
    var daily = {};
    for (var d = 6; d >= 0; d--) {
      var key = new Date(now - d * 86400000).toISOString().slice(5, 10);
      daily[key] = 0;
    }

    invs.forEach(function (inv) {
      if (inv.createdAt >= dayMs) { todaySum += inv.grandTotalIqd; todayCount++; }
      if (inv.createdAt >= weekMs) weekSum += inv.grandTotalIqd;
      if (inv.createdAt >= monthMs) { monthSum += inv.grandTotalIqd; profitSum += num(inv.profitIqd); }
      var dk = new Date(inv.createdAt).toISOString().slice(5, 10);
      if (Object.prototype.hasOwnProperty.call(daily, dk)) daily[dk] += inv.grandTotalIqd;
      (inv.payments || []).forEach(function (p) {
        if (Object.prototype.hasOwnProperty.call(payTotals, p.method)) payTotals[p.method] += num(p.iqdEquivalent);
      });
      (inv.items || []).forEach(function (it) {
        var nm = locText(it.name);
        prodQty[nm] = (prodQty[nm] || 0) + num(it.qty);
      });
    });

    var expMonth = state.db.expenses.filter(function (e) { return e.createdAt >= monthMs; }).reduce(function (a, b) { return a + num(b.amountIqd); }, 0);
    var netProfit = profitSum - expMonth;
    var totalDebt = state.db.customers.reduce(function (a, c) { return a + num(c.balanceIqd); }, 0);
    var lowCount = state.db.products.filter(function (p) { return p.stock <= p.minStock; }).length;
    var soonMs = now + 30 * 86400000;
    var expSoonCount = state.db.products.filter(function (p) { return p.expiryDate && new Date(p.expiryDate).getTime() <= soonMs; }).length;
    var avgBasket = invs.length ? Math.round(invs.reduce(function (a, b) { return a + b.grandTotalIqd; }, 0) / invs.length) : 0;

    var dailyKeys = Object.keys(daily);
    var maxDaily = Math.max(1, Math.max.apply(null, dailyKeys.map(function (k) { return daily[k]; })));
    var barsSvg = dailyKeys.map(function (k, idx) {
      var h = Math.max(6, Math.round((daily[k] / maxDaily) * 120));
      var x = 18 + idx * 54;
      return '<rect x="' + x + '" y="' + (135 - h) + '" width="34" height="' + h + '" rx="6" fill="url(#cxBarGrad)"/>' +
        '<text x="' + (x + 17) + '" y="154" text-anchor="middle" font-size="10" fill="#8fa0b8">' + esc(k) + '</text>';
    }).join('');

    var paySum = Math.max(1, Object.keys(payTotals).reduce(function (a, k) { return a + payTotals[k]; }, 0));
    var payRows = Object.keys(payTotals).map(function (k) {
      var pct = Math.round((payTotals[k] / paySum) * 100);
      return '<div style="margin-bottom:8px;"><div class="cx-between" style="font-size:0.8rem;"><span>' + esc(k.toUpperCase()) + '</span><span class="cx-mono">' + esc(fmtIqd(payTotals[k])) + ' (' + pct + '%)</span></div>' +
        '<div style="height:7px;border-radius:99px;background:var(--cx-subtle);overflow:hidden;margin-top:4px;"><div style="width:' + pct + '%;height:100%;background:var(--cx-accent);"></div></div></div>';
    }).join('');

    var topList = Object.keys(prodQty).sort(function (a, b) { return prodQty[b] - prodQty[a]; }).slice(0, 6).map(function (nm) {
      return '<tr><td>' + esc(nm) + '</td><td class="cx-mono">' + esc(prodQty[nm]) + '</td></tr>';
    }).join('');

    return '<div style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="cx-between"><h2 style="margin:0;font-size:1.15rem;">' + esc(t('dashboard')) + '</h2>' +
      '<div class="cx-row">' +
      '<button type="button" class="cx-btn cx-btn-sm" data-act="sync-now">' + esc(t('syncNow')) + '</button>' +
      '<button type="button" class="cx-btn cx-btn-sm" data-act="pull-remote">↓ RTDB</button>' +
      '<button type="button" class="cx-btn cx-btn-sm" data-act="export-invoices">' + esc(t('exportCsv')) + '</button>' +
      '</div></div>' +
      '<div class="cx-kpi-grid">' +
      kpiCard(t('todaySales'), fmtIqd(todaySum), fmtUsd(iqdToUsd(todaySum, state.db.settings.exchangeRate)), 'cx-emerald') +
      kpiCard(t('weekSales'), fmtIqd(weekSum), t('transactions') + ': ' + invs.length, '') +
      kpiCard(t('monthSales'), fmtIqd(monthSum), fmtUsd(iqdToUsd(monthSum, state.db.settings.exchangeRate)), 'cx-accent') +
      kpiCard(t('netProfit'), fmtIqd(netProfit), t('expenses') + ': ' + fmtIqd(expMonth), netProfit >= 0 ? 'cx-emerald' : 'cx-danger') +
      kpiCard(t('avgBasket'), fmtIqd(avgBasket), t('todaySales') + ': ' + todayCount, '') +
      kpiCard(t('outstandingDebt'), fmtIqd(totalDebt), state.db.customers.length + ' ' + t('customers'), 'cx-amber') +
      kpiCard(t('lowStock'), String(lowCount), t('expiringSoon') + ': ' + expSoonCount, lowCount > 0 ? 'cx-danger' : 'cx-emerald') +
      '</div>' +
      '<div class="cx-two-col">' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 12px;font-size:0.95rem;">' + esc(t('salesTrend')) + ' (7d)</h3>' +
      '<svg viewBox="0 0 400 165" style="width:100%;height:190px;"><defs><linearGradient id="cxBarGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>' + barsSvg + '</svg></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 12px;font-size:0.95rem;">' + esc(t('paymentBreakdown')) + '</h3>' + payRows + '</div>' +
      '</div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 10px;font-size:0.95rem;">' + esc(t('topProducts')) + '</h3>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>' + esc(t('productName')) + '</th><th>' + esc(t('qty')) + '</th></tr></thead><tbody>' + (topList || '<tr><td colspan="2">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div></div></div>';
  }

  function kpiCard(label, value, sub, cls) {
    return '<div class="cx-glass cx-kpi"><span class="cx-meta">' + esc(label) + '</span><span class="cx-kpi-val ' + esc(cls) + '">' + esc(value) + '</span><span class="cx-meta">' + esc(sub) + '</span></div>';
  }

  function renderAdminCatalog() {
    var q = state.catalogSearch.trim().toLowerCase();
    var list = state.db.products.filter(function (p) {
      if (!q) return true;
      return locText(p.name).toLowerCase().indexOf(q) >= 0 || String(p.sku || '').toLowerCase().indexOf(q) >= 0 || (p.barcodes || []).some(function (b) { return b.code.indexOf(q) >= 0; });
    });
    var rows = list.map(function (p) {
      var margin = p.sellingPriceIqd > 0 ? Math.round(((p.sellingPriceIqd - p.costPriceIqd) / p.sellingPriceIqd) * 100) : 0;
      return '<tr>' +
        '<td><input type="checkbox" data-check="label-prod" data-id="' + esc(p.id) + '" ' + (state.labelIds[p.id] ? 'checked' : '') + ' /></td>' +
        '<td><strong>' + esc(locText(p.name)) + '</strong><div class="cx-meta cx-mono">' + esc(p.sku) + ' · ' + esc((p.barcodes[0] || {}).code || '') + '</div></td>' +
        '<td class="cx-mono">' + esc(fmtIqd(p.costPriceIqd)) + '</td>' +
        '<td class="cx-mono cx-emerald">' + esc(fmtIqd(p.sellingPriceIqd)) + (p.priceLinkedToUsd ? ' <span class="cx-meta">($' + esc(p.sellingPriceUsd) + ')</span>' : '') + '</td>' +
        '<td class="cx-mono">' + margin + '%</td>' +
        '<td class="cx-mono ' + (p.stock <= p.minStock ? 'cx-danger' : '') + '">' + esc(p.stock) + '</td>' +
        '<td><div class="cx-row">' +
        '<button type="button" class="cx-btn cx-btn-sm" data-act="edit-prod" data-id="' + esc(p.id) + '">' + esc(t('edit')) + '</button>' +
        '<button type="button" class="cx-btn cx-btn-sm cx-btn-danger" data-act="del-prod" data-id="' + esc(p.id) + '">' + esc(t('delete')) + '</button>' +
        '</div></td></tr>';
    }).join('');
    return '<div class="cx-glass cx-panel" style="display:flex;flex-direction:column;gap:12px;">' +
      '<div class="cx-between"><h2 style="margin:0;font-size:1.1rem;">' + esc(t('catalog')) + ' (' + list.length + ')</h2>' +
      '<div class="cx-row">' +
      '<button type="button" class="cx-btn cx-btn-sm cx-btn-primary" data-act="new-prod">+ ' + esc(t('quickAdd')) + '</button>' +
      '<button type="button" class="cx-btn cx-btn-sm" data-act="open-labels">' + esc(t('barcodeLabels')) + '</button>' +
      '<button type="button" class="cx-btn cx-btn-sm" data-act="export-products">' + esc(t('exportCsv')) + '</button>' +
      '<label class="cx-btn cx-btn-sm" style="cursor:pointer;">' + esc(t('importCsv')) + '<input type="file" accept=".csv,text/csv" style="display:none;" data-file="import-products" /></label>' +
      '</div></div>' +
      '<input id="cx-cat-search" class="cx-input" placeholder="' + esc(t('searchPlaceholder')) + '" value="' + esc(state.catalogSearch) + '" />' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th></th><th>' + esc(t('productName')) + '</th><th>' + esc(t('costPrice')) + '</th><th>' + esc(t('sellingPrice')) + '</th><th>' + esc(t('margin')) + '</th><th>' + esc(t('stock')) + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  }

  function renderAdminInventory() {
    var whOpts = state.db.warehouses.map(function (w) {
      return '<option value="' + esc(w.id) + '" ' + (state.invWarehouseId === w.id ? 'selected' : '') + '>' + esc(locText(w.name)) + ' (' + esc(w.code) + ')</option>';
    }).join('');
    var prodOpts = state.db.products.map(function (p) {
      return '<option value="' + esc(p.id) + '">' + esc(locText(p.name)) + ' (' + p.stock + ')</option>';
    }).join('');
    var now = Date.now();
    var alerts = state.db.products.filter(function (p) {
      return p.stock <= p.minStock || (p.expiryDate && new Date(p.expiryDate).getTime() <= now + 90 * 86400000);
    }).map(function (p) {
      var days = p.expiryDate ? Math.ceil((new Date(p.expiryDate).getTime() - now) / 86400000) : null;
      return '<tr><td>' + esc(locText(p.name)) + '</td><td class="cx-mono ' + (p.stock <= p.minStock ? 'cx-danger' : '') + '">' + esc(p.stock) + ' / ' + esc(p.minStock) + '</td><td class="cx-mono ' + (days !== null && days <= 30 ? 'cx-danger' : 'cx-amber') + '">' + esc(p.expiryDate || '—') + (days !== null ? ' (' + days + 'd)' : '') + '</td></tr>';
    }).join('');
    var stRows = state.db.products.slice(0, 20).map(function (p) {
      var curWh = num((p.warehouseStock || {})[state.invWarehouseId], 0);
      var counted = Object.prototype.hasOwnProperty.call(state.invCounts, p.id) ? state.invCounts[p.id] : curWh;
      var diff = num(counted) - curWh;
      return '<tr><td>' + esc(locText(p.name)) + '</td><td class="cx-mono">' + curWh + '</td>' +
        '<td><input type="number" class="cx-input" style="min-height:30px;width:90px;" value="' + esc(counted) + '" data-input="inv-count" data-id="' + esc(p.id) + '" /></td>' +
        '<td class="cx-mono ' + (diff < 0 ? 'cx-danger' : diff > 0 ? 'cx-emerald' : '') + '">' + (diff > 0 ? '+' : '') + diff + '</td></tr>';
    }).join('');
    var mvRows = state.db.movements.slice(0, 25).map(function (m) {
      return '<tr><td class="cx-meta cx-mono">' + esc(fmtDate(m.createdAt)) + '</td><td>' + esc(m.productName) + '</td><td>' + esc(m.type) + '</td><td class="cx-mono">' + (m.qtyDelta > 0 ? '+' : '') + esc(m.qtyDelta) + '</td><td class="cx-meta">' + esc(m.reason) + '</td></tr>';
    }).join('');

    return '<div style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="cx-glass cx-panel"><div class="cx-between" style="margin-bottom:10px;"><h2 style="margin:0;font-size:1.1rem;">' + esc(t('inventory')) + '</h2><select class="cx-select" style="width:auto;" data-change="inv-wh">' + whOpts + '</select></div>' +
      '<form data-form="stock-move" class="cx-form-grid">' +
      '<div><label class="cx-label">' + esc(t('productName')) + '</label><select name="productId" class="cx-select">' + prodOpts + '</select></div>' +
      '<div><label class="cx-label">' + esc(t('unit')) + '</label><select name="type" class="cx-select"><option value="in">' + esc(t('stockIn')) + '</option><option value="out">' + esc(t('stockOut')) + '</option><option value="damaged">' + esc(t('damaged')) + '</option><option value="transfer">' + esc(t('transfer')) + '</option></select></div>' +
      '<div><label class="cx-label">' + esc(t('qty')) + '</label><input name="qty" type="number" step="any" min="0.01" value="1" class="cx-input" required /></div>' +
      '<div><label class="cx-label">' + esc(t('warehouse')) + ' →</label><select name="toWarehouseId" class="cx-select">' + whOpts + '</select></div>' +
      '<div><label class="cx-label">' + esc(t('note')) + '</label><input name="reason" class="cx-input" placeholder="Manual adjust" /></div>' +
      '<div style="display:flex;align-items:flex-end;"><button type="submit" class="cx-btn cx-btn-primary" style="width:100%;">' + esc(t('save')) + '</button></div></form></div>' +
      '<div class="cx-two-col">' +
      '<div class="cx-glass cx-panel"><div class="cx-between" style="margin-bottom:10px;"><h3 style="margin:0;font-size:0.95rem;">' + esc(t('stocktake')) + '</h3><button type="button" class="cx-btn cx-btn-sm cx-btn-emerald" data-act="approve-stocktake">' + esc(t('approveAudit')) + '</button></div>' +
      '<div class="cx-table-wrap" style="max-height:280px;overflow:auto;"><table class="cx-table"><thead><tr><th>' + esc(t('item')) + '</th><th>' + esc(t('stock')) + '</th><th>' + esc(t('countedCash')) + '</th><th>' + esc(t('variance')) + '</th></tr></thead><tbody>' + stRows + '</tbody></table></div></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 10px;font-size:0.95rem;">' + esc(t('lowStock')) + ' &amp; ' + esc(t('expiringSoon')) + '</h3>' +
      '<div class="cx-table-wrap" style="max-height:280px;overflow:auto;"><table class="cx-table"><thead><tr><th>' + esc(t('item')) + '</th><th>' + esc(t('stock')) + '</th><th>' + esc(t('expiryDate')) + '</th></tr></thead><tbody>' + (alerts || '<tr><td colspan="3">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div></div></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 10px;font-size:0.95rem;">' + esc(t('auditLog')) + ' (' + state.db.movements.length + ')</h3>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>' + esc(t('date')) + '</th><th>' + esc(t('item')) + '</th><th>Type</th><th>Δ</th><th>' + esc(t('note')) + '</th></tr></thead><tbody>' + (mvRows || '<tr><td colspan="5">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div></div></div>';
  }

  function renderAdminSuppliers() {
    var supRows = state.db.suppliers.map(function (s) {
      return '<tr><td><strong>' + esc(s.companyName) + '</strong><div class="cx-meta">' + esc(s.contactPerson) + ' · ' + esc(s.phone) + '</div></td>' +
        '<td class="cx-mono">' + esc(s.currency) + '</td>' +
        '<td class="cx-mono cx-amber">' + esc(s.currency === 'USD' ? fmtUsd(s.payableUsd) : fmtIqd(s.payableIqd)) + '</td>' +
        '<td><button type="button" class="cx-btn cx-btn-sm" data-act="pay-sup" data-id="' + esc(s.id) + '">' + esc(t('paySupplier')) + '</button></td></tr>';
    }).join('');
    var supOpts = state.db.suppliers.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(s.companyName) + '</option>'; }).join('');
    var prodOpts = state.db.products.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(locText(p.name)) + '</option>'; }).join('');
    var poRows = state.db.purchaseOrders.map(function (po) {
      return '<tr><td class="cx-mono">' + esc(po.poNo) + '</td><td>' + esc(po.supplierName) + '</td><td class="cx-mono">' + esc(fmtIqd(po.totalIqd)) + '</td><td>' + esc(po.status) + '</td>' +
        '<td>' + (po.status !== 'received' ? '<button type="button" class="cx-btn cx-btn-sm cx-btn-emerald" data-act="receive-po" data-id="' + esc(po.id) + '">' + esc(t('receiveGoods')) + '</button>' : '✓') + '</td></tr>';
    }).join('');
    return '<div style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="cx-glass cx-panel"><div class="cx-between" style="margin-bottom:10px;"><h2 style="margin:0;font-size:1.1rem;">' + esc(t('suppliers')) + '</h2>' +
      '<button type="button" class="cx-btn cx-btn-sm cx-btn-primary" data-act="new-supplier">+ ' + esc(t('addSupplier')) + '</button></div>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>' + esc(t('supplier')) + '</th><th>Curr</th><th>' + esc(t('payableBalance')) + '</th><th></th></tr></thead><tbody>' + supRows + '</tbody></table></div></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 10px;font-size:0.95rem;">' + esc(t('newPo')) + '</h3>' +
      '<form data-form="new-po" class="cx-form-grid">' +
      '<div><label class="cx-label">' + esc(t('supplier')) + '</label><select name="supplierId" class="cx-select">' + supOpts + '</select></div>' +
      '<div><label class="cx-label">' + esc(t('productName')) + '</label><select name="productId" class="cx-select">' + prodOpts + '</select></div>' +
      '<div><label class="cx-label">' + esc(t('qty')) + '</label><input name="qty" type="number" min="1" value="10" class="cx-input" required /></div>' +
      '<div><label class="cx-label">' + esc(t('costPrice')) + ' (IQD)</label><input name="unitCostIqd" type="number" min="0" value="1000" class="cx-input" required /></div>' +
      '<div style="display:flex;align-items:flex-end;"><button type="submit" class="cx-btn cx-btn-primary" style="width:100%;">' + esc(t('add')) + '</button></div></form>' +
      '<div class="cx-table-wrap" style="margin-top:14px;"><table class="cx-table"><thead><tr><th>PO #</th><th>' + esc(t('supplier')) + '</th><th>' + esc(t('total')) + '</th><th>Status</th><th></th></tr></thead><tbody>' + (poRows || '<tr><td colspan="5">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div></div></div>';
  }

  function renderAdminCustomers() {
    var rows = state.db.customers.map(function (c) {
      var cleanPhone = String(c.phone || '').replace(/[^\d+]/g, '');
      var waMsg = encodeURIComponent(locText(state.db.settings.storeName) + ' — ' + t('debtBalance') + ': ' + fmtIqd(c.balanceIqd));
      return '<tr><td><strong>' + esc(c.name) + '</strong><div class="cx-meta">' + esc(c.phone) + ' · ' + esc(c.group) + '</div></td>' +
        '<td class="cx-mono cx-amber">' + esc(fmtIqd(c.balanceIqd)) + '</td>' +
        '<td class="cx-mono">' + esc(fmtIqd(c.creditLimitIqd)) + '</td>' +
        '<td class="cx-mono">' + esc(c.loyaltyPoints) + '</td>' +
        '<td><div class="cx-row">' +
        '<button type="button" class="cx-btn cx-btn-sm cx-btn-emerald" data-act="repay-cust" data-id="' + esc(c.id) + '">' + esc(t('repayment')) + '</button>' +
        '<button type="button" class="cx-btn cx-btn-sm" data-act="stmt-cust" data-id="' + esc(c.id) + '">' + esc(t('statement')) + '</button>' +
        (cleanPhone ? '<a class="cx-btn cx-btn-sm" href="https://wa.me/' + esc(cleanPhone) + '?text=' + waMsg + '" target="_blank" rel="noopener">' + esc(t('shareWhatsApp')) + '</a>' : '') +
        '</div></td></tr>';
    }).join('');
    var promoRows = state.db.promotions.map(function (pr) {
      return '<tr><td class="cx-mono">' + esc(pr.code || '—') + '</td><td>' + esc(locText(pr.title)) + '</td><td>' + esc(pr.type) + ' (' + esc(pr.value) + ')</td>' +
        '<td><button type="button" class="cx-btn cx-btn-sm cx-btn-danger" data-act="del-promo" data-id="' + esc(pr.id) + '">' + esc(t('delete')) + '</button></td></tr>';
    }).join('');
    return '<div style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="cx-glass cx-panel"><div class="cx-between" style="margin-bottom:10px;"><h2 style="margin:0;font-size:1.1rem;">' + esc(t('customers')) + '</h2>' +
      '<button type="button" class="cx-btn cx-btn-sm cx-btn-primary" data-act="new-customer">+ ' + esc(t('addCustomer')) + '</button></div>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>' + esc(t('customer')) + '</th><th>' + esc(t('debtBalance')) + '</th><th>' + esc(t('creditLimit')) + '</th><th>' + esc(t('loyaltyPoints')) + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
      '<div class="cx-glass cx-panel"><div class="cx-between" style="margin-bottom:10px;"><h3 style="margin:0;font-size:0.95rem;">' + esc(t('promotions')) + '</h3><button type="button" class="cx-btn cx-btn-sm" data-act="new-promo">+ ' + esc(t('addPromo')) + '</button></div>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>Code</th><th>Title</th><th>Value</th><th></th></tr></thead><tbody>' + promoRows + '</tbody></table></div></div></div>';
  }

  function renderAdminShiftsExpenses() {
    var shRows = state.db.shifts.map(function (s) {
      return '<tr><td class="cx-mono">' + esc(s.shiftNo) + '</td><td>' + esc(s.cashierName) + '</td><td>' + esc(s.status) + '</td><td class="cx-mono">' + esc(fmtIqd(s.totalSalesIqd)) + '</td><td class="cx-mono ' + ((s.varianceIqd || 0) < 0 ? 'cx-danger' : '') + '">' + (s.varianceIqd != null ? esc(fmtIqd(s.varianceIqd)) : '—') + '</td><td class="cx-meta cx-mono">' + esc(fmtDate(s.openedAt)) + '</td></tr>';
    }).join('');
    var expRows = state.db.expenses.map(function (e) {
      return '<tr><td class="cx-meta cx-mono">' + esc(fmtDate(e.createdAt)) + '</td><td>' + esc(t('expenseCats.' + e.category)) + '</td><td>' + esc(e.title) + '</td><td class="cx-mono cx-danger">' + esc(fmtIqd(e.amountIqd)) + '</td><td><button type="button" class="cx-btn cx-btn-sm cx-btn-danger" data-act="del-exp" data-id="' + esc(e.id) + '">' + esc(t('delete')) + '</button></td></tr>';
    }).join('');
    return '<div style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="cx-glass cx-panel"><h2 style="margin:0 0 10px;font-size:1.1rem;">' + esc(t('shift')) + '</h2>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>#</th><th>' + esc(t('cashier')) + '</th><th>Status</th><th>' + esc(t('total')) + '</th><th>' + esc(t('variance')) + '</th><th>' + esc(t('date')) + '</th></tr></thead><tbody>' + (shRows || '<tr><td colspan="6">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 10px;font-size:0.95rem;">' + esc(t('expenses')) + '</h3>' +
      '<form data-form="add-expense" class="cx-form-grid" style="margin-bottom:14px;">' +
      '<div><label class="cx-label">' + esc(t('category')) + '</label><select name="category" class="cx-select">' +
      ['rent', 'electricity', 'salaries', 'maintenance', 'delivery', 'misc'].map(function (c) { return '<option value="' + c + '">' + esc(t('expenseCats.' + c)) + '</option>'; }).join('') +
      '</select></div>' +
      '<div><label class="cx-label">' + esc(t('name')) + '</label><input name="title" class="cx-input" required /></div>' +
      '<div><label class="cx-label">' + esc(t('price')) + ' (IQD)</label><input name="amountIqd" type="number" min="1" class="cx-input" required /></div>' +
      '<div style="display:flex;align-items:flex-end;"><button type="submit" class="cx-btn cx-btn-primary" style="width:100%;">' + esc(t('addExpense')) + '</button></div></form>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>' + esc(t('date')) + '</th><th>' + esc(t('category')) + '</th><th>' + esc(t('name')) + '</th><th>IQD</th><th></th></tr></thead><tbody>' + (expRows || '<tr><td colspan="5">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div></div></div>';
  }

  function renderAdminStaffSecurity() {
    var stRows = state.db.staff.map(function (s) {
      return '<tr><td><strong>' + esc(s.name) + '</strong><div class="cx-meta cx-mono">' + esc(s.email) + '</div></td><td>' + esc(t('roles.' + s.role)) + '</td><td>' + (s.active ? '●' : '○') + '</td>' +
        '<td>' + (s.email !== AUTHORIZED_ADMIN_EMAIL ? '<button type="button" class="cx-btn cx-btn-sm cx-btn-danger" data-act="del-staff" data-id="' + esc(s.id) + '">' + esc(t('delete')) + '</button>' : '🔒') + '</td></tr>';
    }).join('');
    var permKeys = ['viewCostPrices', 'editSellingPrices', 'changeExchangeRate', 'processRefunds', 'openCloseDrawer', 'viewProfitReports', 'manageStaff', 'exportData', 'voidItems'];
    var roles = ['branch_manager', 'inventory_clerk', 'accountant', 'cashier'];
    var permRows = permKeys.map(function (pk) {
      return '<tr><td class="cx-mono" style="font-size:0.75rem;">' + esc(pk) + '</td>' +
        roles.map(function (rk) {
          var checked = !!(state.db.rolePermissions[rk] && state.db.rolePermissions[rk][pk]);
          return '<td><input type="checkbox" data-check="perm" data-role="' + rk + '" data-key="' + pk + '" ' + (checked ? 'checked' : '') + ' /></td>';
        }).join('') + '</tr>';
    }).join('');
    var audRows = state.db.auditLogs.slice(0, 30).map(function (a) {
      return '<tr><td class="cx-meta cx-mono">' + esc(fmtDate(a.createdAt)) + '</td><td>' + esc(a.action) + '</td><td class="cx-mono">' + esc(a.actorEmail) + '</td><td class="cx-meta">' + esc(a.target + ' ' + a.oldValue + (a.newValue ? ' → ' + a.newValue : '')) + '</td></tr>';
    }).join('');

    return '<div style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="cx-glass cx-panel"><div class="cx-between" style="margin-bottom:10px;"><h2 style="margin:0;font-size:1.1rem;">' + esc(t('staff')) + '</h2>' +
      '<button type="button" class="cx-btn cx-btn-sm cx-btn-primary" data-act="new-staff">+ ' + esc(t('addStaff')) + '</button></div>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>' + esc(t('name')) + '</th><th>Role</th><th>Active</th><th></th></tr></thead><tbody>' + stRows + '</tbody></table></div></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 10px;font-size:0.95rem;">' + esc(t('setPin')) + ' (SHA-256)</h3>' +
      '<form data-form="set-pin" class="cx-row"><input name="pin" type="password" inputmode="numeric" minlength="4" maxlength="10" class="cx-input" style="max-width:220px;" placeholder="4-10 digits" required /><button type="submit" class="cx-btn cx-btn-primary">' + esc(t('save')) + '</button><span class="cx-meta">' + (state.db.settings.supervisorPinHash ? '✓ Configured' : 'Not set') + '</span></form></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 10px;font-size:0.95rem;">' + esc(t('permissions')) + '</h3>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>Permission</th>' + roles.map(function (r) { return '<th>' + esc(t('roles.' + r)) + '</th>'; }).join('') + '</tr></thead><tbody>' + permRows + '</tbody></table></div></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 10px;font-size:0.95rem;">' + esc(t('auditLog')) + '</h3>' +
      '<div class="cx-table-wrap"><table class="cx-table"><thead><tr><th>' + esc(t('date')) + '</th><th>Action</th><th>User</th><th>Details</th></tr></thead><tbody>' + (audRows || '<tr><td colspan="4">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div></div></div>';
  }

  function renderAdminSettings() {
    var s = state.db.settings;
    var rateRows = (state.db.rateLogs || []).slice(0, 10).map(function (r) {
      return '<tr><td class="cx-meta cx-mono">' + esc(fmtDate(r.createdAt)) + '</td><td class="cx-mono">' + esc(r.oldRate) + ' → ' + esc(r.newRate) + '</td><td>' + (r.recalculatedPrices ? '✓' : '—') + '</td><td class="cx-meta">' + esc(r.userEmail) + '</td></tr>';
    }).join('');
    return '<div style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="cx-glass cx-panel"><h2 style="margin:0 0 12px;font-size:1.1rem;">' + esc(t('exchangeRate')) + '</h2>' +
      '<form data-form="update-rate" class="cx-form-grid">' +
      '<div><label class="cx-label">100 USD = ? IQD</label><input name="rate100" type="number" min="10000" step="250" class="cx-input cx-mono" value="' + esc(s.exchangeRate * 100) + '" required /></div>' +
      '<div style="display:flex;align-items:center;gap:8px;padding-top:18px;"><input id="cx-recalc" name="recalc" type="checkbox" /><label for="cx-recalc" style="font-size:0.84rem;">' + esc(t('recalcUsdPrices')) + '</label></div>' +
      '<div style="display:flex;align-items:flex-end;"><button type="submit" class="cx-btn cx-btn-emerald">' + esc(t('updateRate')) + '</button></div></form>' +
      '<div class="cx-table-wrap" style="margin-top:12px;"><table class="cx-table"><thead><tr><th>' + esc(t('date')) + '</th><th>1 USD = IQD</th><th>Recalc</th><th>User</th></tr></thead><tbody>' + rateRows + '</tbody></table></div></div>' +
      '<div class="cx-glass cx-panel"><h3 style="margin:0 0 12px;font-size:0.95rem;">' + esc(t('settings')) + '</h3>' +
      '<form data-form="save-settings" class="cx-form-grid">' +
      '<div><label class="cx-label">Store Name (KU)</label><input name="storeKu" class="cx-input" value="' + esc(s.storeName.ku) + '" /></div>' +
      '<div><label class="cx-label">Store Name (EN)</label><input name="storeEn" class="cx-input" value="' + esc(s.storeName.en) + '" /></div>' +
      '<div><label class="cx-label">' + esc(t('phone')) + '</label><input name="phone" class="cx-input" value="' + esc(s.phone) + '" /></div>' +
      '<div><label class="cx-label">' + esc(t('address')) + '</label><input name="address" class="cx-input" value="' + esc(s.address) + '" /></div>' +
      '<div><label class="cx-label">' + esc(t('rounding')) + '</label><select name="roundingRule" class="cx-select"><option value="none" ' + (s.roundingRule === 'none' ? 'selected' : '') + '>None</option><option value="250" ' + (s.roundingRule === '250' ? 'selected' : '') + '>250 IQD</option><option value="500" ' + (s.roundingRule === '500' ? 'selected' : '') + '>500 IQD</option></select></div>' +
      '<div><label class="cx-label">' + esc(t('receiptWidth')) + '</label><select name="receiptWidth" class="cx-select"><option value="80mm" ' + (s.receiptWidth === '80mm' ? 'selected' : '') + '>80mm</option><option value="58mm" ' + (s.receiptWidth === '58mm' ? 'selected' : '') + '>58mm</option><option value="A4" ' + (s.receiptWidth === 'A4' ? 'selected' : '') + '>A4</option></select></div>' +
      '<div><label class="cx-label">' + esc(t('idleLock')) + '</label><input name="idleLockMinutes" type="number" min="0" max="240" class="cx-input" value="' + esc(s.idleLockMinutes) + '" /></div>' +
      '<div><label class="cx-label">Scale Prefix</label><input name="scaleBarcodePrefix" class="cx-input cx-mono" value="' + esc(s.scaleBarcodePrefix) + '" /></div>' +
      '<div><label class="cx-label">Scale Mode</label><select name="scaleValueMode" class="cx-select"><option value="weight_grams" ' + (s.scaleValueMode === 'weight_grams' ? 'selected' : '') + '>Weight (grams)</option><option value="price_iqd" ' + (s.scaleValueMode === 'price_iqd' ? 'selected' : '') + '>Price (IQD)</option></select></div>' +
      '<div style="display:flex;align-items:flex-end;"><button type="submit" class="cx-btn cx-btn-primary" style="width:100%;">' + esc(t('save')) + '</button></div></form></div>' +
      '<div class="cx-glass cx-panel"><div class="cx-between"><div><strong>' + esc(t('clearDemoData')) + '</strong><div class="cx-meta">' + esc(t('clearDemoConfirm')) + '</div></div>' +
      '<button type="button" class="cx-btn cx-btn-danger" data-act="confirm-clear-demo">' + esc(t('clearDemoData')) + '</button></div></div></div>';
  }

  function renderAdmin() {
    var tabs = [
      ['dashboard', t('dashboard')],
      ['catalog', t('catalog')],
      ['inventory', t('inventory')],
      ['suppliers', t('suppliers')],
      ['customers', t('customers')],
      ['shiftsExpenses', t('shiftsExpenses')],
      ['staffSecurity', t('staffSecurity')],
      ['settings', t('settings')]
    ];
    var nav = tabs.map(function (tb) {
      return '<button type="button" class="cx-nav-btn ' + (state.adminTab === tb[0] ? 'active' : '') + '" data-act="admin-tab" data-val="' + tb[0] + '">' + esc(tb[1]) + '</button>';
    }).join('');
    var body = '';
    if (state.adminTab === 'dashboard') body = renderAdminDashboard();
    else if (state.adminTab === 'catalog') body = renderAdminCatalog();
    else if (state.adminTab === 'inventory') body = renderAdminInventory();
    else if (state.adminTab === 'suppliers') body = renderAdminSuppliers();
    else if (state.adminTab === 'customers') body = renderAdminCustomers();
    else if (state.adminTab === 'shiftsExpenses') body = renderAdminShiftsExpenses();
    else if (state.adminTab === 'staffSecurity') body = renderAdminStaffSecurity();
    else if (state.adminTab === 'settings') body = renderAdminSettings();

    return '<main class="cx-admin-grid"><nav class="cx-glass cx-sidebar">' + nav + '</nav><section style="min-width:0;">' + body + '</section></main>';
  }

  /* ======================== MODALS ======================== */
  function modalWrap(title, body, lg) {
    return '<div class="cx-backdrop cx-no-print" data-act="backdrop-close">' +
      '<div class="cx-glass-strong cx-modal ' + (lg ? 'cx-modal-lg' : '') + '" role="dialog" aria-modal="true">' +
      '<div class="cx-modal-head"><strong style="font-size:1.02rem;">' + esc(title) + '</strong>' +
      '<button type="button" class="cx-btn cx-btn-sm cx-btn-icon" data-act="close-modal">×</button></div>' +
      body + '</div></div>';
  }

  function renderModal() {
    var m = state.modal;
    if (!m) return '';
    if (m.type === 'adminLogin') {
      var g = readLoginGuard();
      var lockSec = g.lockedUntil > Date.now() ? Math.ceil((g.lockedUntil - Date.now()) / 1000) : 0;
      return modalWrap(t('adminLoginTitle'),
        '<p class="cx-muted-wrap" style="margin:0;">' + esc(t('adminLoginSubtitle')) + '</p>' +
        (lockSec > 0 ? '<div class="cx-glass cx-toast err">' + esc(t('loginLocked')) + ' ' + lockSec + 's</div>' : '') +
        (m.data && m.data.error ? '<div class="cx-glass cx-toast err">' + esc(m.data.error) + '</div>' : '') +
        '<form data-form="admin-login" style="display:flex;flex-direction:column;gap:11px;">' +
        '<div><label class="cx-label">' + esc(t('email')) + '</label><input name="email" type="email" class="cx-input" value="' + esc((m.data && m.data.email) || '') + '" required autocomplete="username" /></div>' +
        '<div><label class="cx-label">' + esc(t('password')) + '</label><input name="password" type="password" class="cx-input" required autocomplete="current-password" /></div>' +
        '<div class="cx-between">' +
        '<button type="button" class="cx-btn cx-btn-sm" data-act="forgot-pass">' + esc(t('forgotPassword')) + '</button>' +
        '<button type="submit" class="cx-btn cx-btn-primary" ' + (lockSec > 0 ? 'disabled' : '') + '>' + esc(t('signIn')) + '</button>' +
        '</div></form>'
      );
    }

    if (m.type === 'payment') {
      var calc = computeCartTotals();
      var d = m.data || { iqd: calc.grandTotalIqd, usd: 0, card: 0, transfer: 0, credit: 0 };
      var rate = state.db.settings.exchangeRate;
      var paidIqd = num(d.iqd) + usdToIqd(num(d.usd), rate) + num(d.card) + num(d.transfer) + num(d.credit);
      var diff = paidIqd - calc.grandTotalIqd;
      return modalWrap(t('payment'),
        '<div class="cx-between" style="padding:10px 12px;border-radius:12px;background:var(--cx-subtle);">' +
        '<span>' + esc(t('grandTotal')) + '</span>' +
        '<div style="text-align:end;"><div class="cx-grand-iqd" style="font-size:1.35rem;">' + esc(fmtIqd(calc.grandTotalIqd)) + '</div><div class="cx-meta cx-mono">' + esc(fmtUsd(calc.grandTotalUsd)) + '</div></div></div>' +
        '<div class="cx-row">' +
        [calc.grandTotalIqd, 10000, 25000, 50000, 100000].map(function (amt) {
          return '<button type="button" class="cx-btn cx-btn-sm" data-act="quick-cash" data-val="' + amt + '">' + esc(amt.toLocaleString('en-US')) + '</button>';
        }).join('') +
        '</div>' +
        '<form data-form="complete-sale" class="cx-form-grid">' +
        '<div><label class="cx-label">' + esc(t('cashIqd')) + '</label><input name="iqd" type="number" min="0" step="250" class="cx-input cx-mono" value="' + esc(d.iqd) + '" data-input="pay-field" /></div>' +
        '<div><label class="cx-label">' + esc(t('cashUsd')) + ' ($)</label><input name="usd" type="number" min="0" step="any" class="cx-input cx-mono" value="' + esc(d.usd) + '" data-input="pay-field" /></div>' +
        '<div><label class="cx-label">' + esc(t('cardPos')) + ' (IQD)</label><input name="card" type="number" min="0" class="cx-input cx-mono" value="' + esc(d.card) + '" data-input="pay-field" /></div>' +
        '<div><label class="cx-label">' + esc(t('bankTransfer')) + ' (IQD)</label><input name="transfer" type="number" min="0" class="cx-input cx-mono" value="' + esc(d.transfer) + '" data-input="pay-field" /></div>' +
        '<div><label class="cx-label">' + esc(t('creditQarz')) + ' (IQD)</label><input name="credit" type="number" min="0" class="cx-input cx-mono" value="' + esc(d.credit) + '" data-input="pay-field" /></div>' +
        '<div style="display:flex;flex-direction:column;justify-content:center;padding:8px 10px;border-radius:10px;background:var(--cx-subtle);">' +
        '<span class="cx-meta">' + esc(diff >= 0 ? t('change') : t('remaining')) + '</span>' +
        '<strong id="cx-pay-diff" class="cx-mono ' + (diff >= 0 ? 'cx-emerald' : 'cx-danger') + '" style="font-size:1.1rem;">' + esc(fmtIqd(Math.abs(diff))) + '</strong></div>' +
        '<div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:8px;margin-top:6px;">' +
        '<button type="button" class="cx-btn" data-act="close-modal">' + esc(t('cancel')) + '</button>' +
        '<button type="submit" class="cx-btn cx-btn-emerald">' + esc(t('completeSale')) + '</button>' +
        '</div></form>'
      );
    }

    if (m.type === 'receipt') {
      var inv = m.data;
      var w = state.db.settings.receiptWidth || '80mm';
      var rows = inv.items.map(function (it) {
        return '<tr><td>' + esc(locText(it.name)) + '</td><td style="text-align:center;">' + esc(it.qty) + '</td><td style="text-align:end;">' + esc(fmtIqd(it.unitPriceIqd * it.qty)) + '</td></tr>';
      }).join('');
      var waText = encodeURIComponent(locText(state.db.settings.storeName) + '\n' + t('invoiceNo') + ': ' + inv.invoiceNo + '\n' + t('grandTotal') + ': ' + fmtIqd(inv.grandTotalIqd) + ' (' + fmtUsd(inv.grandTotalUsd) + ')');
      return '<div class="cx-backdrop" data-act="backdrop-close">' +
        '<div class="cx-glass-strong cx-modal cx-modal-lg">' +
        '<div class="cx-modal-head cx-no-print"><strong>' + esc(t('receipt')) + ' — ' + esc(inv.invoiceNo) + '</strong>' +
        '<button type="button" class="cx-btn cx-btn-sm cx-btn-icon" data-act="close-modal">×</button></div>' +
        '<div class="cx-receipt cx-receipt-' + esc(w) + ' cx-printable">' +
        '<div style="text-align:center;"><strong style="font-size:1.1em;">' + esc(locText(state.db.settings.storeName)) + '</strong>' +
        '<div style="font-size:0.85em;color:#475569;">' + esc(locText(state.db.settings.branchName)) + ' · ' + esc(state.db.settings.phone) + '</div>' +
        '<div style="font-size:0.85em;margin-top:4px;">' + esc(inv.invoiceNo) + ' · ' + esc(fmtDate(inv.createdAt)) + '</div></div>' +
        '<div class="cx-receipt-div"></div>' +
        '<table><thead><tr><th>' + esc(t('item')) + '</th><th style="text-align:center;">' + esc(t('qty')) + '</th><th style="text-align:end;">' + esc(t('total')) + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<div class="cx-receipt-div"></div>' +
        '<div style="display:flex;justify-content:space-between;font-weight:800;font-size:1.05em;"><span>' + esc(t('grandTotal')) + '</span><span>' + esc(fmtIqd(inv.grandTotalIqd)) + '</span></div>' +
        '<div style="display:flex;justify-content:space-between;font-size:0.88em;"><span>' + esc(t('usdEquivalent')) + '</span><span>' + esc(fmtUsd(inv.grandTotalUsd)) + '</span></div>' +
        '<div style="display:flex;justify-content:space-between;font-size:0.88em;"><span>' + esc(t('change')) + '</span><span>' + esc(fmtIqd(inv.changeIqd)) + '</span></div>' +
        '<div style="text-align:center;margin-top:10px;">' + makeMiniQrSvg(inv.invoiceNo, 76) + '</div>' +
        '<div style="text-align:center;font-size:0.8em;color:#475569;margin-top:6px;">' + esc(locText(state.db.settings.receiptFooter)) + '</div></div>' +
        '<div class="cx-row cx-no-print" style="justify-content:center;">' +
        '<button type="button" class="cx-btn cx-btn-primary" data-act="print-now">' + esc(t('print')) + '</button>' +
        '<button type="button" class="cx-btn" data-act="kick-drawer">' + esc(t('openDrawer')) + '</button>' +
        '<a class="cx-btn" href="https://wa.me/?text=' + waText + '" target="_blank" rel="noopener">' + esc(t('shareWhatsApp')) + '</a>' +
        '<a class="cx-btn" href="mailto:?subject=' + encodeURIComponent(inv.invoiceNo) + '&body=' + waText + '">' + esc(t('shareEmail')) + '</a>' +
        '</div></div></div>';
    }

    if (m.type === 'shift') {
      var sh = getActiveShift();
      if (!sh) {
        return modalWrap(t('openShift'),
          '<form data-form="open-shift" style="display:flex;flex-direction:column;gap:12px;">' +
          '<div><label class="cx-label">' + esc(t('cashier')) + '</label><input name="cashierName" class="cx-input" value="' + esc(state.adminUser ? 'Super Admin' : 'ئاریان عەلی') + '" required /></div>' +
          '<div><label class="cx-label">' + esc(t('openingFloat')) + ' (IQD)</label><input name="floatIqd" type="number" min="0" value="250000" class="cx-input cx-mono" /></div>' +
          '<div><label class="cx-label">' + esc(t('openingFloat')) + ' (USD)</label><input name="floatUsd" type="number" min="0" value="0" class="cx-input cx-mono" /></div>' +
          '<button type="submit" class="cx-btn cx-btn-emerald">' + esc(t('openShift')) + '</button></form>'
        );
      }
      return modalWrap(t('shift') + ' — ' + sh.shiftNo,
        '<div class="cx-kpi-grid">' +
        kpiCard(t('openingFloat'), fmtIqd(sh.openingFloatIqd), fmtUsd(sh.openingFloatUsd), '') +
        kpiCard(t('expectedCash'), fmtIqd(sh.expectedCashIqd), t('transactions') + ': ' + sh.transactionCount, 'cx-emerald') +
        '</div>' +
        '<form data-form="cash-inout" class="cx-row">' +
        '<select name="type" class="cx-select" style="width:130px;"><option value="cash_in">Cash In (+)</option><option value="cash_out">Cash Out (−)</option></select>' +
        '<input name="amountIqd" type="number" min="1" class="cx-input cx-mono" style="width:140px;" placeholder="IQD" required />' +
        '<input name="reason" class="cx-input" style="flex:1;" placeholder="' + esc(t('note')) + '" />' +
        '<button type="submit" class="cx-btn cx-btn-primary">' + esc(t('save')) + '</button></form>' +
        '<form data-form="close-shift" style="display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--cx-border);padding-top:12px;">' +
        '<label class="cx-label">' + esc(t('countedCash')) + ' (IQD)</label>' +
        '<input name="countedIqd" type="number" min="0" class="cx-input cx-mono" value="' + esc(sh.expectedCashIqd) + '" required />' +
        '<div class="cx-row"><button type="button" class="cx-btn" data-act="print-now">' + esc(t('xReport')) + '</button>' +
        '<button type="submit" class="cx-btn cx-btn-danger">' + esc(t('closeShift')) + ' (' + esc(t('zReport')) + ')</button></div></form>'
      );
    }

    if (m.type === 'returns') {
      var sq = ((m.data && m.data.search) || '').trim().toUpperCase();
      var foundInv = sq ? state.db.invoices.find(function (x) { return x.invoiceNo.toUpperCase().indexOf(sq) >= 0; }) : null;
      return modalWrap(t('returns'),
        '<form data-form="find-invoice" class="cx-row"><input name="search" class="cx-input" value="' + esc(sq) + '" placeholder="' + esc(t('searchInvoice')) + '" /><button type="submit" class="cx-btn cx-btn-primary">' + esc(t('scanBarcode')) + '</button></form>' +
        (foundInv
          ? '<div class="cx-glass cx-panel" style="padding:12px;">' +
            '<div class="cx-between"><strong>' + esc(foundInv.invoiceNo) + '</strong><span class="cx-mono">' + esc(fmtIqd(foundInv.grandTotalIqd)) + '</span></div>' +
            '<form data-form="do-return" style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">' +
            '<input type="hidden" name="invoiceId" value="' + esc(foundInv.id) + '" />' +
            foundInv.items.map(function (it) {
              return '<div class="cx-between" style="font-size:0.84rem;"><span>' + esc(locText(it.name)) + ' (max ' + it.qty + ')</span><input name="ret_' + esc(it.lineId) + '" type="number" min="0" max="' + esc(it.qty) + '" step="any" value="0" class="cx-input cx-mono" style="width:90px;min-height:30px;" /></div>';
            }).join('') +
            '<select name="disposition" class="cx-select"><option value="restock">' + esc(t('restock')) + '</option><option value="damaged">' + esc(t('markDamaged')) + '</option></select>' +
            '<button type="submit" class="cx-btn cx-btn-danger">' + esc(t('processReturn')) + '</button></form></div>'
          : (sq ? '<div class="cx-meta">' + esc(t('noData')) + '</div>' : '')),
        true
      );
    }

    if (m.type === 'held') {
      var list = state.db.heldCarts.map(function (h) {
        return '<div class="cx-between" style="padding:10px;border-radius:10px;background:var(--cx-subtle);">' +
          '<div><strong>' + esc(h.label) + '</strong><div class="cx-meta">' + h.items.length + ' items · ' + esc(fmtDate(h.createdAt)) + '</div></div>' +
          '<div class="cx-row"><button type="button" class="cx-btn cx-btn-sm cx-btn-primary" data-act="recall-held" data-id="' + esc(h.id) + '">' + esc(t('recall')) + '</button>' +
          '<button type="button" class="cx-btn cx-btn-sm cx-btn-danger" data-act="del-held" data-id="' + esc(h.id) + '">×</button></div></div>';
      }).join('');
      return modalWrap(t('recall'), list || '<div class="cx-meta">' + esc(t('noHeldBills')) + '</div>');
    }

    if (m.type === 'camera') {
      return modalWrap(t('cameraScan'),
        '<div id="cx-cam-reader" style="width:100%;min-height:220px;border-radius:12px;overflow:hidden;background:#000;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:0.85rem;">Loading camera scanner...</div>' +
        '<form data-form="manual-scan" class="cx-row"><input name="code" class="cx-input cx-mono" placeholder="' + esc(t('manualBarcode')) + '" required /><button type="submit" class="cx-btn cx-btn-primary">' + esc(t('add')) + '</button></form>'
      );
    }

    if (m.type === 'variant') {
      var vp = m.data;
      return modalWrap(t('chooseVariant') + ' — ' + locText(vp.name),
        '<div class="cx-form-grid">' +
        (vp.variants || []).map(function (v) {
          return '<button type="button" class="cx-btn" style="flex-direction:column;padding:12px;height:auto;" data-act="pick-variant" data-pid="' + esc(vp.id) + '" data-vid="' + esc(v.id) + '">' +
            '<strong>' + esc(v.name) + '</strong><span class="cx-mono cx-emerald">' + esc(fmtIqd(vp.sellingPriceIqd + num(v.priceDeltaIqd))) + '</span></button>';
        }).join('') + '</div>'
      );
    }

    if (m.type === 'disc') {
      var isBill = m.data.scope === 'bill';
      return modalWrap(isBill ? t('billDiscount') : t('itemDiscount'),
        '<form data-form="apply-disc" class="cx-form-grid">' +
        '<input type="hidden" name="scope" value="' + esc(m.data.scope) + '" />' +
        '<input type="hidden" name="lineId" value="' + esc(m.data.lineId || '') + '" />' +
        '<div><label class="cx-label">Type</label><select name="type" class="cx-select"><option value="percent" ' + (m.data.type === 'percent' ? 'selected' : '') + '>' + esc(t('percent')) + '</option><option value="fixed" ' + (m.data.type === 'fixed' ? 'selected' : '') + '>' + esc(t('fixedIqd')) + '</option></select></div>' +
        '<div><label class="cx-label">Value</label><input name="value" type="number" min="0" step="any" class="cx-input cx-mono" value="' + esc(m.data.value || 0) + '" required /></div>' +
        '<div style="display:flex;align-items:flex-end;"><button type="submit" class="cx-btn cx-btn-primary" style="width:100%;">' + esc(t('save')) + '</button></div></form>'
      );
    }

    if (m.type === 'prodForm') {
      var ep = m.data || {};
      var catOpts = state.db.categories.map(function (c) { return '<option value="' + esc(c.id) + '" ' + (ep.categoryId === c.id ? 'selected' : '') + '>' + esc(locText(c.name)) + '</option>'; }).join('');
      return modalWrap(ep.id ? t('edit') : t('quickAdd'),
        '<form data-form="save-prod" class="cx-form-grid">' +
        '<input type="hidden" name="id" value="' + esc(ep.id || '') + '" />' +
        '<div><label class="cx-label">Name (KU)</label><input name="ku" class="cx-input" value="' + esc((ep.name && ep.name.ku) || '') + '" required /></div>' +
        '<div><label class="cx-label">Name (AR)</label><input name="ar" class="cx-input" value="' + esc((ep.name && ep.name.ar) || '') + '" /></div>' +
        '<div><label class="cx-label">Name (EN)</label><input name="en" class="cx-input" value="' + esc((ep.name && ep.name.en) || '') + '" /></div>' +
        '<div><label class="cx-label">SKU</label><input name="sku" class="cx-input cx-mono" value="' + esc(ep.sku || 'SKU-' + Math.floor(1000 + Math.random() * 9000)) + '" required /></div>' +
        '<div><label class="cx-label">' + esc(t('barcode')) + '</label><input name="barcode" class="cx-input cx-mono" value="' + esc((ep.barcodes && ep.barcodes[0] && ep.barcodes[0].code) || ep.initialBarcode || '') + '" required /></div>' +
        '<div><label class="cx-label">' + esc(t('category')) + '</label><select name="categoryId" class="cx-select">' + catOpts + '</select></div>' +
        '<div><label class="cx-label">' + esc(t('costPrice')) + ' (IQD)</label><input name="costPriceIqd" type="number" min="0" class="cx-input cx-mono" value="' + esc(ep.costPriceIqd || 1000) + '" required /></div>' +
        '<div><label class="cx-label">' + esc(t('sellingPrice')) + ' (IQD)</label><input name="sellingPriceIqd" type="number" min="0" class="cx-input cx-mono" value="' + esc(ep.sellingPriceIqd || 1500) + '" required /></div>' +
        '<div><label class="cx-label">' + esc(t('stock')) + '</label><input name="stock" type="number" step="any" min="0" class="cx-input cx-mono" value="' + esc(ep.stock != null ? ep.stock : 10) + '" required /></div>' +
        '<div><label class="cx-label">' + esc(t('minStock')) + '</label><input name="minStock" type="number" min="0" class="cx-input cx-mono" value="' + esc(ep.minStock != null ? ep.minStock : 5) + '" /></div>' +
        '<div><label class="cx-label">' + esc(t('expiryDate')) + '</label><input name="expiryDate" type="date" class="cx-input" value="' + esc(ep.expiryDate || '') + '" /></div>' +
        '<div style="display:flex;align-items:center;gap:8px;padding-top:18px;"><input id="cx-link-usd" name="priceLinkedToUsd" type="checkbox" ' + (ep.priceLinkedToUsd ? 'checked' : '') + ' /><label for="cx-link-usd" style="font-size:0.83rem;">' + esc(t('linkToUsd')) + '</label></div>' +
        '<div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:8px;"><button type="button" class="cx-btn" data-act="close-modal">' + esc(t('cancel')) + '</button><button type="submit" class="cx-btn cx-btn-primary">' + esc(t('save')) + '</button></div></form>',
        true
      );
    }

    if (m.type === 'unknownBarcode') {
      return modalWrap(t('unknownBarcode'),
        '<p class="cx-muted-wrap">' + esc(t('productNotFound')) + ': <strong class="cx-mono">' + esc(m.data.code) + '</strong></p>' +
        '<div class="cx-row" style="justify-content:flex-end;"><button type="button" class="cx-btn" data-act="close-modal">' + esc(t('close')) + '</button>' +
        '<button type="button" class="cx-btn cx-btn-primary" data-act="create-from-bc" data-code="' + esc(m.data.code) + '">' + esc(t('createProductNow')) + '</button></div>'
      );
    }

    if (m.type === 'labels') {
      var selected = state.db.products.filter(function (p) { return state.labelIds[p.id]; });
      if (selected.length === 0) selected = state.db.products.slice(0, 8);
      var stickers = selected.map(function (p) {
        var code = (p.barcodes[0] || {}).code || p.sku;
        return '<div class="cx-sticker"><div style="font-size:11px;font-weight:700;margin-bottom:4px;">' + esc(locText(p.name)) + '</div>' +
          '<div data-barcode-svg="' + esc(code) + '">' + makeFallbackBarcodeSvg(code) + '</div>' +
          '<div style="font-family:monospace;font-weight:800;font-size:12px;">' + esc(fmtIqd(p.sellingPriceIqd)) + '</div></div>';
      }).join('');
      return modalWrap(t('barcodeLabels'),
        '<div class="cx-printable cx-label-grid">' + stickers + '</div>' +
        '<div class="cx-row cx-no-print" style="justify-content:flex-end;"><button type="button" class="cx-btn cx-btn-primary" data-act="print-now">' + esc(t('print')) + '</button></div>',
        true
      );
    }

    if (m.type === 'custStmt') {
      var c = m.data;
      var lRows = (c.ledger || []).map(function (l) {
        return '<tr><td class="cx-meta cx-mono">' + esc(fmtDate(l.createdAt)) + '</td><td>' + esc(l.type) + '</td><td class="cx-mono">' + esc(fmtIqd(l.amountIqd)) + '</td><td>' + esc(l.note || l.invoiceNo || '') + '</td></tr>';
      }).join('');
      return modalWrap(t('statement') + ' — ' + c.name,
        '<div class="cx-printable"><div class="cx-between" style="margin-bottom:10px;"><strong>' + esc(c.name) + ' (' + esc(c.phone) + ')</strong><strong class="cx-mono cx-amber">' + esc(fmtIqd(c.balanceIqd)) + '</strong></div>' +
        '<table class="cx-table"><thead><tr><th>' + esc(t('date')) + '</th><th>Type</th><th>IQD</th><th>' + esc(t('note')) + '</th></tr></thead><tbody>' + (lRows || '<tr><td colspan="4">' + esc(t('noData')) + '</td></tr>') + '</tbody></table></div>' +
        '<div class="cx-row cx-no-print" style="justify-content:flex-end;"><button type="button" class="cx-btn cx-btn-primary" data-act="print-now">' + esc(t('print')) + '</button></div>',
        true
      );
    }

    if (m.type === 'repayCust') {
      var rc = m.data;
      return modalWrap(t('repayment') + ' — ' + rc.name,
        '<p class="cx-meta">' + esc(t('debtBalance')) + ': <strong class="cx-mono cx-amber">' + esc(fmtIqd(rc.balanceIqd)) + '</strong></p>' +
        '<form data-form="do-repay" class="cx-form-grid"><input type="hidden" name="id" value="' + esc(rc.id) + '" />' +
        '<div><label class="cx-label">IQD</label><input name="amountIqd" type="number" min="1" class="cx-input cx-mono" value="' + esc(rc.balanceIqd) + '" required /></div>' +
        '<div><label class="cx-label">' + esc(t('note')) + '</label><input name="note" class="cx-input" /></div>' +
        '<div style="display:flex;align-items:flex-end;"><button type="submit" class="cx-btn cx-btn-emerald">' + esc(t('save')) + '</button></div></form>'
      );
    }

    if (m.type === 'simpleForm') {
      var sf = m.data;
      var fields = sf.fields.map(function (f) {
        if (f.type === 'select') {
          return '<div><label class="cx-label">' + esc(f.label) + '</label><select name="' + esc(f.name) + '" class="cx-select">' +
            f.options.map(function (o) { return '<option value="' + esc(o.v) + '">' + esc(o.l) + '</option>'; }).join('') + '</select></div>';
        }
        return '<div><label class="cx-label">' + esc(f.label) + '</label><input name="' + esc(f.name) + '" type="' + esc(f.type || 'text') + '" value="' + esc(f.val || '') + '" class="cx-input" ' + (f.req ? 'required' : '') + ' /></div>';
      }).join('');
      return modalWrap(sf.title,
        '<form data-form="simple-submit" data-kind="' + esc(sf.kind) + '" class="cx-form-grid">' + fields +
        '<div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:8px;"><button type="button" class="cx-btn" data-act="close-modal">' + esc(t('cancel')) + '</button><button type="submit" class="cx-btn cx-btn-primary">' + esc(t('save')) + '</button></div></form>'
      );
    }

    if (m.type === 'confirmClearDemo') {
      return modalWrap(t('clearDemoData'),
        '<p class="cx-muted-wrap">' + esc(t('clearDemoConfirm')) + '</p>' +
        '<div class="cx-row" style="justify-content:flex-end;"><button type="button" class="cx-btn" data-act="close-modal">' + esc(t('cancel')) + '</button><button type="button" class="cx-btn cx-btn-danger" data-act="exec-clear-demo">' + esc(t('delete')) + '</button></div>'
      );
    }

    return '';
  }

  /* ======================== CAMERA SCANNER ======================== */
  var activeScanner = null;
  function stopCamera() {
    if (activeScanner) {
      try { activeScanner.stop().then(function () { activeScanner.clear(); }).catch(function () {}); } catch (e) {}
      activeScanner = null;
    }
  }

  function startCamera() {
    var el = document.getElementById('cx-cam-reader');
    if (!el) return;
    loadExternalScript('https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js')
      .then(function () {
        if (!window.Html5Qrcode) return;
        activeScanner = new window.Html5Qrcode('cx-cam-reader');
        activeScanner.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 240, height: 140 } },
          function (decoded) {
            handleBarcodeScan(decoded);
            stopCamera();
            if (state.modal && state.modal.type === 'camera') { state.modal = null; render(); }
          },
          function () {}
        ).catch(function () {
          el.textContent = 'Camera unavailable — use manual barcode input below.';
        });
      })
      .catch(function () {
        el.textContent = 'Scanner CDN offline — use manual barcode input below.';
      });
  }

  function enhanceBarcodeLabels() {
    var nodes = document.querySelectorAll('[data-barcode-svg]');
    if (!nodes.length) return;
    loadExternalScript('https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js')
      .then(function () {
        if (!window.JsBarcode) return;
        nodes.forEach(function (n) {
          var code = n.getAttribute('data-barcode-svg');
          var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          try {
            window.JsBarcode(svg, code, { format: 'CODE128', width: 1.6, height: 42, displayValue: true, fontSize: 11, margin: 4 });
            n.innerHTML = '';
            n.appendChild(svg);
          } catch (e) {}
        });
      })
      .catch(function () {});
  }

  /* ======================== MAIN RENDER ======================== */
  function render() {
    applyDocPrefs();
    var params = new URLSearchParams(window.location.search);
    if (params.get('display') === 'customer') {
      renderCustomerDisplay();
      return;
    }
    var root = document.getElementById('cashier-root');
    if (!root || !state.db) return;

    var lockOverlay = state.locked
      ? '<div class="cx-backdrop"><div class="cx-glass-strong cx-modal" style="text-align:center;"><h2>' + esc(t('screenLocked')) + '</h2><button type="button" class="cx-btn cx-btn-primary" data-act="unlock-screen">' + esc(t('unlock')) + '</button></div></div>'
      : '';

    root.innerHTML =
      '<div class="cx-shell ' + esc(state.flash) + '">' +
      renderTopbar() +
      (state.view === 'admin' && state.adminUser ? renderAdmin() : renderPos()) +
      '<footer class="cx-footer cx-no-print">' +
      '<span>' + esc(locText(state.db.settings.storeName)) + ' · ' + esc(locText(state.db.settings.branchName)) + '</span>' +
      '<span class="cx-year-trigger" data-act="year-trigger">2027</span>' +
      '</footer>' +
      '</div>' +
      renderModal() +
      lockOverlay +
      '<div id="cx-toaster" class="cx-toaster cx-no-print"></div>';

    renderToasts();
    if (state.modal && state.modal.type === 'camera') startCamera();
    if (state.modal && state.modal.type === 'labels') enhanceBarcodeLabels();
  }

  /* ======================== EVENT DELEGATION ======================== */
  function bindEvents() {
    document.addEventListener('click', function (ev) {
      state.lastActivity = Date.now();
      var el = ev.target.closest('[data-act]');
      if (!el) return;
      var act = el.getAttribute('data-act');

      if (act === 'backdrop-close') {
        if (ev.target === el) { stopCamera(); state.modal = null; render(); }
        return;
      }
      if (act === 'close-modal') { stopCamera(); state.modal = null; render(); return; }
      if (act === 'lang') { state.lang = el.getAttribute('data-val'); safeStorageSet(LS_LANG_KEY, state.lang); broadcastCart(); render(); return; }
      if (act === 'theme') { state.theme = el.getAttribute('data-val'); safeStorageSet(LS_THEME_KEY, state.theme); render(); return; }
      if (act === 'go-pos') { state.view = 'pos'; render(); return; }
      if (act === 'admin-tab') { state.adminTab = el.getAttribute('data-val'); render(); return; }
      if (act === 'unlock-screen') { state.locked = false; state.lastActivity = Date.now(); render(); return; }
      if (act === 'print-now') { window.print(); return; }
      if (act === 'kick-drawer') { addAudit('no_sale_kick', 'cash-drawer', '', 'open'); toast(t('openDrawer'), 'ok'); return; }
      if (act === 'install-pwa' && state.deferredInstall) { state.deferredInstall.prompt(); state.deferredInstall = null; render(); return; }

      // Secret footer 2027 triple-click within 1500ms
      if (act === 'year-trigger') {
        var now = Date.now();
        state.yearClicks = state.yearClicks.filter(function (ts) { return now - ts <= 1500; });
        state.yearClicks.push(now);
        if (state.yearClicks.length >= 3) {
          state.yearClicks = [];
          if (state.adminUser) { state.view = 'admin'; render(); }
          else { state.modal = { type: 'adminLogin', data: {} }; render(); }
        }
        return;
      }

      if (act === 'signout') {
        if (fbAuth) fbAuth.signOut().catch(function () {});
        state.adminUser = null;
        state.view = 'pos';
        render();
        return;
      }

      if (act === 'forgot-pass') {
        var emInput = document.querySelector('[data-form="admin-login"] [name="email"]');
        var em = emInput ? emInput.value.trim().toLowerCase() : '';
        if (fbAuth && em) fbAuth.sendPasswordResetEmail(em).catch(function () {});
        toast(t('resetSent'), 'ok');
        return;
      }

      if (act === 'cat') { state.favOnly = false; state.catId = el.getAttribute('data-val'); render(); return; }
      if (act === 'cat-fav') { state.favOnly = true; render(); return; }
      if (act === 'add-prod') {
        var prod = state.db.products.find(function (p) { return p.id === el.getAttribute('data-id'); });
        if (!prod) return;
        if (prod.variants && prod.variants.length) { state.modal = { type: 'variant', data: prod }; render(); }
        else addProductToCart(prod, 1, 1);
        return;
      }
      if (act === 'pick-variant') {
        var vp = state.db.products.find(function (p) { return p.id === el.getAttribute('data-pid'); });
        var vr = vp && (vp.variants || []).find(function (x) { return x.id === el.getAttribute('data-vid'); });
        if (vp && vr) { state.modal = null; addProductToCart(vp, 1, 1, vr); }
        return;
      }
      if (act === 'rm-line') {
        state.cart = state.cart.filter(function (c) { return c.lineId !== el.getAttribute('data-id'); });
        broadcastCart(); render(); return;
      }
      if (act === 'qty-step') {
        var ln = state.cart.find(function (c) { return c.lineId === el.getAttribute('data-id'); });
        if (!ln) return;
        var next = Math.round((ln.qty + num(el.getAttribute('data-delta'))) * 1000) / 1000;
        if (next <= 0) state.cart = state.cart.filter(function (c) { return c.lineId !== ln.lineId; });
        else ln.qty = next;
        broadcastCart(); render(); return;
      }
      if (act === 'clear-cart') { state.cart = []; state.billDiscVal = 0; state.orderNote = ''; broadcastCart(); render(); return; }
      if (act === 'toggle-tax') { state.taxEnabled = !state.taxEnabled; broadcastCart(); render(); return; }
      if (act === 'open-bill-disc') { state.modal = { type: 'disc', data: { scope: 'bill', type: state.billDiscType, value: state.billDiscVal } }; render(); return; }
      if (act === 'line-disc') {
        var ld = state.cart.find(function (c) { return c.lineId === el.getAttribute('data-id'); });
        if (ld) { state.modal = { type: 'disc', data: { scope: 'line', lineId: ld.lineId, type: ld.discountType, value: ld.discountValue } }; render(); }
        return;
      }
      if (act === 'hold-cart') {
        if (state.cart.length === 0) return;
        state.db.heldCarts.unshift({ id: uid('held'), label: '#' + (state.db.heldCarts.length + 1), customerId: state.customerId, items: JSON.parse(JSON.stringify(state.cart)), billDiscountType: state.billDiscType, billDiscountValue: state.billDiscVal, taxEnabled: state.taxEnabled, orderNote: state.orderNote, createdAt: Date.now() });
        state.cart = []; state.billDiscVal = 0; state.orderNote = '';
        scheduleSaveDb(); broadcastCart(); toast(t('billHeld'), 'ok'); render(); return;
      }
      if (act === 'open-held') { state.modal = { type: 'held' }; render(); return; }
      if (act === 'recall-held') {
        var hc = state.db.heldCarts.find(function (x) { return x.id === el.getAttribute('data-id'); });
        if (hc) {
          state.cart = hc.items; state.customerId = hc.customerId || ''; state.billDiscType = hc.billDiscountType || 'percent'; state.billDiscVal = num(hc.billDiscountValue); state.taxEnabled = !!hc.taxEnabled; state.orderNote = hc.orderNote || '';
          state.db.heldCarts = state.db.heldCarts.filter(function (x) { return x.id !== hc.id; });
          state.modal = null; scheduleSaveDb(); broadcastCart(); toast(t('billRecalled'), 'ok'); render();
        }
        return;
      }
      if (act === 'del-held') { state.db.heldCarts = state.db.heldCarts.filter(function (x) { return x.id !== el.getAttribute('data-id'); }); scheduleSaveDb(); render(); return; }
      if (act === 'open-payment') {
        if (state.cart.length === 0) return;
        var calc = computeCartTotals();
        state.modal = { type: 'payment', data: { iqd: calc.grandTotalIqd, usd: 0, card: 0, transfer: 0, credit: 0 } };
        render(); return;
      }
      if (act === 'quick-cash') {
        var val = num(el.getAttribute('data-val'));
        var f = document.querySelector('[data-form="complete-sale"] [name="iqd"]');
        if (f) { f.value = String(val); f.dispatchEvent(new Event('input', { bubbles: true })); }
        return;
      }
      if (act === 'open-shift') { state.modal = { type: 'shift' }; render(); return; }
      if (act === 'open-returns') { state.modal = { type: 'returns', data: { search: '' } }; render(); return; }
      if (act === 'open-camera') { state.modal = { type: 'camera' }; render(); return; }
      if (act === 'sync-now') { flushSyncQueue(false); return; }
      if (act === 'pull-remote') { pullRemoteData(); return; }
      if (act === 'new-prod') { state.modal = { type: 'prodForm', data: {} }; render(); return; }
      if (act === 'edit-prod') { var ep = state.db.products.find(function (p) { return p.id === el.getAttribute('data-id'); }); if (ep) { state.modal = { type: 'prodForm', data: ep }; render(); } return; }
      if (act === 'create-from-bc') { state.modal = { type: 'prodForm', data: { initialBarcode: el.getAttribute('data-code') } }; render(); return; }
      if (act === 'del-prod') {
        var dpId = el.getAttribute('data-id');
        state.db.products = state.db.products.filter(function (p) { return p.id !== dpId; });
        queueSync('products/' + dpId, null, 'remove');
        addAudit('delete_product', dpId); scheduleSaveDb(); render(); return;
      }
      if (act === 'open-labels') { state.modal = { type: 'labels' }; render(); return; }
      if (act === 'export-products') {
        var hdr = ['sku', 'name_ku', 'name_ar', 'name_en', 'barcode', 'cost_iqd', 'selling_iqd', 'stock', 'min_stock', 'expiry'].join(',');
        var lines = state.db.products.map(function (p) {
          return [p.sku, p.name.ku, p.name.ar, p.name.en, (p.barcodes[0] || {}).code || '', p.costPriceIqd, p.sellingPriceIqd, p.stock, p.minStock, p.expiryDate || ''].map(safeCsvCell).join(',');
        });
        downloadFile('ayoubi-products.csv', [hdr].concat(lines).join('\n'), 'text/csv;charset=utf-8;');
        return;
      }
      if (act === 'export-invoices') {
        var ihdr = ['invoice_no', 'date', 'cashier', 'customer', 'grand_iqd', 'grand_usd', 'profit_iqd', 'status'].join(',');
        var ilines = state.db.invoices.map(function (inv) {
          return [inv.invoiceNo, new Date(inv.createdAt).toISOString(), inv.cashierName, inv.customerName || '', inv.grandTotalIqd, inv.grandTotalUsd, inv.profitIqd, inv.status].map(safeCsvCell).join(',');
        });
        downloadFile('ayoubi-sales.csv', [ihdr].concat(ilines).join('\n'), 'text/csv;charset=utf-8;');
        return;
      }
      if (act === 'approve-stocktake') {
        Object.keys(state.invCounts).forEach(function (pid) {
          var p = state.db.products.find(function (x) { return x.id === pid; });
          if (!p) return;
          var oldWh = num((p.warehouseStock || {})[state.invWarehouseId], 0);
          var newWh = num(state.invCounts[pid], oldWh);
          var delta = newWh - oldWh;
          if (delta === 0) return;
          p.warehouseStock[state.invWarehouseId] = newWh;
          p.stock = Object.values(p.warehouseStock).reduce(function (a, b) { return a + num(b); }, 0);
          state.db.movements.unshift({ id: uid('mv'), productId: p.id, productName: locText(p.name), warehouseId: state.invWarehouseId, type: 'stocktake', qtyDelta: delta, beforeQty: oldWh, afterQty: newWh, reason: 'Physical stocktake', userId: 'admin', userName: 'Super Admin', createdAt: Date.now(), synced: false });
        });
        state.invCounts = {};
        scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
      if (act === 'receive-po') {
        var po = state.db.purchaseOrders.find(function (x) { return x.id === el.getAttribute('data-id'); });
        if (!po || po.status === 'received') return;
        po.items.forEach(function (it) {
          var p = state.db.products.find(function (x) { return x.id === it.productId; });
          if (!p) return;
          var oldQty = Math.max(0, num(p.stock));
          var newQty = oldQty + num(it.qty);
          p.costPriceIqd = newQty > 0 ? Math.round((oldQty * p.costPriceIqd + it.qty * it.unitCostIqd) / newQty) : it.unitCostIqd;
          p.costPriceUsd = iqdToUsd(p.costPriceIqd, state.db.settings.exchangeRate);
          p.stock = newQty;
          p.warehouseStock[po.warehouseId] = num(p.warehouseStock[po.warehouseId]) + num(it.qty);
          state.db.movements.unshift({ id: uid('mv'), productId: p.id, productName: locText(p.name), warehouseId: po.warehouseId, type: 'purchase', qtyDelta: it.qty, beforeQty: oldQty, afterQty: newQty, reason: po.poNo, userId: 'admin', userName: 'Super Admin', createdAt: Date.now(), synced: false });
        });
        var sup = state.db.suppliers.find(function (s) { return s.id === po.supplierId; });
        if (sup) {
          if (sup.currency === 'USD') sup.payableUsd += iqdToUsd(po.totalIqd, po.exchangeRate);
          else sup.payableIqd += po.totalIqd;
        }
        po.status = 'received'; po.receivedAt = Date.now();
        scheduleSaveDb(); toast(t('receiveGoods'), 'ok'); render(); return;
      }
      if (act === 'pay-sup') {
        var ps = state.db.suppliers.find(function (x) { return x.id === el.getAttribute('data-id'); });
        if (ps) {
          state.modal = { type: 'simpleForm', data: { kind: 'paySup', title: t('paySupplier') + ' — ' + ps.companyName, fields: [{ name: 'id', type: 'hidden', val: ps.id }, { name: 'amount', label: ps.currency, type: 'number', req: true, val: ps.currency === 'USD' ? ps.payableUsd : ps.payableIqd }] } };
          render();
        }
        return;
      }
      if (act === 'new-supplier') {
        state.modal = { type: 'simpleForm', data: { kind: 'newSup', title: t('addSupplier'), fields: [{ name: 'companyName', label: t('name'), req: true }, { name: 'contactPerson', label: t('cashier') }, { name: 'phone', label: t('phone'), req: true }, { name: 'currency', label: 'Currency', type: 'select', options: [{ v: 'IQD', l: 'IQD' }, { v: 'USD', l: 'USD' }] }] } };
        render(); return;
      }
      if (act === 'new-customer') {
        state.modal = { type: 'simpleForm', data: { kind: 'newCust', title: t('addCustomer'), fields: [{ name: 'name', label: t('name'), req: true }, { name: 'phone', label: t('phone'), req: true }, { name: 'creditLimitIqd', label: t('creditLimit'), type: 'number', val: 500000 }, { name: 'group', label: 'Group', type: 'select', options: [{ v: 'retail', l: 'Retail' }, { v: 'wholesale', l: 'Wholesale' }, { v: 'vip', l: 'VIP' }] }] } };
        render(); return;
      }
      if (act === 'repay-cust') { var rc = state.db.customers.find(function (x) { return x.id === el.getAttribute('data-id'); }); if (rc) { state.modal = { type: 'repayCust', data: rc }; render(); } return; }
      if (act === 'stmt-cust') { var sc = state.db.customers.find(function (x) { return x.id === el.getAttribute('data-id'); }); if (sc) { state.modal = { type: 'custStmt', data: sc }; render(); } return; }
      if (act === 'new-promo') {
        state.modal = { type: 'simpleForm', data: { kind: 'newPromo', title: t('addPromo'), fields: [{ name: 'code', label: 'Code', req: true }, { name: 'title', label: 'Title', req: true }, { name: 'value', label: '%', type: 'number', req: true, val: 10 }] } };
        render(); return;
      }
      if (act === 'del-promo') { state.db.promotions = state.db.promotions.filter(function (x) { return x.id !== el.getAttribute('data-id'); }); scheduleSaveDb(); render(); return; }
      if (act === 'del-exp') { state.db.expenses = state.db.expenses.filter(function (x) { return x.id !== el.getAttribute('data-id'); }); scheduleSaveDb(); render(); return; }
      if (act === 'new-staff') {
        state.modal = { type: 'simpleForm', data: { kind: 'newStaff', title: t('addStaff'), fields: [{ name: 'name', label: t('name'), req: true }, { name: 'email', label: t('email'), type: 'email', req: true }, { name: 'role', label: 'Role', type: 'select', options: ['cashier', 'branch_manager', 'inventory_clerk', 'accountant'].map(function (r) { return { v: r, l: t('roles.' + r) }; }) }] } };
        render(); return;
      }
      if (act === 'del-staff') { state.db.staff = state.db.staff.filter(function (x) { return x.id !== el.getAttribute('data-id'); }); scheduleSaveDb(); render(); return; }
      if (act === 'confirm-clear-demo') { state.modal = { type: 'confirmClearDemo' }; render(); return; }
      if (act === 'exec-clear-demo') {
        state.db.products = state.db.products.filter(function (p) { return !p.isDemo; });
        state.db.invoices = state.db.invoices.filter(function (i) { return !i.isDemo; });
        state.db.expenses = state.db.expenses.filter(function (e) { return !e.isDemo; });
        state.modal = null; scheduleSaveDb(); addAudit('clear_demo', 'all'); toast(t('delete'), 'ok'); render(); return;
      }
    });

    document.addEventListener('input', function (ev) {
      var el = ev.target;
      if (el.id === 'cx-pos-search') { state.search = el.value; render(); var s2 = document.getElementById('cx-pos-search'); if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); } return; }
      if (el.id === 'cx-cat-search') { state.catalogSearch = el.value; render(); var c2 = document.getElementById('cx-cat-search'); if (c2) { c2.focus(); c2.setSelectionRange(c2.value.length, c2.value.length); } return; }
      if (el.id === 'cx-order-note') { state.orderNote = el.value; return; }
      if (el.getAttribute('data-input') === 'line-qty') {
        var ln = state.cart.find(function (c) { return c.lineId === el.getAttribute('data-id'); });
        if (ln) { ln.qty = Math.max(0.001, num(el.value, 1)); broadcastCart(); render(); }
        return;
      }
      if (el.getAttribute('data-input') === 'inv-count') {
        state.invCounts[el.getAttribute('data-id')] = num(el.value, 0);
        return;
      }
      if (el.getAttribute('data-input') === 'pay-field') {
        var form = el.closest('form');
        if (!form) return;
        var calc = computeCartTotals();
        var rate = state.db.settings.exchangeRate;
        var paid = num(form.iqd.value) + usdToIqd(num(form.usd.value), rate) + num(form.card.value) + num(form.transfer.value) + num(form.credit.value);
        var diff = paid - calc.grandTotalIqd;
        var lbl = document.getElementById('cx-pay-diff');
        if (lbl) {
          lbl.textContent = fmtIqd(Math.abs(diff));
          lbl.className = 'cx-mono ' + (diff >= 0 ? 'cx-emerald' : 'cx-danger');
        }
      }
    });

    document.addEventListener('change', function (ev) {
      var el = ev.target;
      if (el.getAttribute('data-change') === 'cart-customer') { state.customerId = el.value; return; }
      if (el.getAttribute('data-change') === 'inv-wh') { state.invWarehouseId = el.value; state.invCounts = {}; render(); return; }
      if (el.getAttribute('data-check') === 'label-prod') { state.labelIds[el.getAttribute('data-id')] = el.checked; return; }
      if (el.getAttribute('data-check') === 'perm') {
        var rk = el.getAttribute('data-role'), pk = el.getAttribute('data-key');
        if (state.db.rolePermissions[rk]) { state.db.rolePermissions[rk][pk] = el.checked; scheduleSaveDb(); }
        return;
      }
      if (el.getAttribute('data-file') === 'import-products' && el.files && el.files[0]) {
        var reader = new FileReader();
        reader.onload = function () {
          var lines = String(reader.result || '').split(/\r?\n/).filter(Boolean);
          var added = 0;
          for (var i = 1; i < lines.length; i++) {
            var cols = lines[i].split(',').map(function (c) { return c.replace(/^"|"$/g, '').trim(); });
            if (cols.length < 7 || !cols[0]) continue;
            state.db.products.push({
              id: uid('p'), sku: cols[0], name: { ku: cols[1] || cols[0], ar: cols[2] || cols[1] || cols[0], en: cols[3] || cols[1] || cols[0] },
              categoryId: state.db.categories[0].id, barcodes: [{ code: cols[4] || cols[0], multiplier: 1 }],
              unit: 'piece', costPriceIqd: num(cols[5]), costPriceUsd: iqdToUsd(num(cols[5]), state.db.settings.exchangeRate),
              sellingPriceIqd: num(cols[6]), sellingPriceUsd: iqdToUsd(num(cols[6]), state.db.settings.exchangeRate),
              priceLinkedToUsd: false, taxRate: 0, stock: num(cols[7]), warehouseStock: { wh_main: num(cols[7]) },
              minStock: num(cols[8], 5), expiryDate: cols[9] || '', colorTag: '#2563eb', updatedAt: Date.now()
            });
            added++;
          }
          scheduleSaveDb(); toast('Imported ' + added, 'ok'); render();
        };
        reader.readAsText(el.files[0]);
      }
    });

    document.addEventListener('submit', async function (ev) {
      var form = ev.target;
      var kind = form.getAttribute('data-form');
      if (!kind) return;
      ev.preventDefault();
      var fd = new FormData(form);

      if (kind === 'admin-login') {
        var guard = readLoginGuard();
        if (guard.lockedUntil > Date.now()) { render(); return; }
        var email = String(fd.get('email') || '').trim().toLowerCase();
        var pass = String(fd.get('password') || '');
        if (!fbAuth) {
          state.modal = { type: 'adminLogin', data: { email: email, error: 'Firebase Auth offline.' } };
          render(); return;
        }
        if (!isAuthorizedEmail(email)) {
          recordFailedLogin();
          state.modal = { type: 'adminLogin', data: { email: email, error: t('authErrorGeneric') } };
          render(); return;
        }
        try {
          var cred = await fbAuth.signInWithEmailAndPassword(email, pass);
          if (!cred.user || !isAuthorizedEmail(cred.user.email)) {
            await fbAuth.signOut().catch(function () {});
            recordFailedLogin();
            state.modal = { type: 'adminLogin', data: { email: email, error: t('authErrorGeneric') } };
            render(); return;
          }
          clearLoginGuard();
          state.adminUser = { email: cred.user.email, uid: cred.user.uid };
          state.modal = null;
          state.view = 'admin';
          addAudit('admin_login', cred.user.email);
          render();
        } catch (e) {
          recordFailedLogin();
          state.modal = { type: 'adminLogin', data: { email: email, error: t('authErrorGeneric') } };
          render();
        }
        return;
      }

      if (kind === 'complete-sale') {
        var calc = computeCartTotals();
        var rate = state.db.settings.exchangeRate;
        var iqd = num(fd.get('iqd')), usd = num(fd.get('usd')), card = num(fd.get('card')), transfer = num(fd.get('transfer')), credit = num(fd.get('credit'));
        var paid = iqd + usdToIqd(usd, rate) + card + transfer + credit;
        if (paid < calc.grandTotalIqd) { toast(t('remaining') + ': ' + fmtIqd(calc.grandTotalIqd - paid), 'err'); return; }
        var cust = state.customerId ? state.db.customers.find(function (c) { return c.id === state.customerId; }) : null;
        if (credit > 0) {
          if (!cust) { toast(t('customer') + ' required', 'err'); return; }
          if (cust.balanceIqd + credit > cust.creditLimitIqd) { toast(t('creditLimitExceeded'), 'err'); return; }
        }
        var payments = [];
        if (iqd > 0) payments.push({ method: 'cash_iqd', amount: iqd, currency: 'IQD', iqdEquivalent: iqd });
        if (usd > 0) payments.push({ method: 'cash_usd', amount: usd, currency: 'USD', iqdEquivalent: usdToIqd(usd, rate) });
        if (card > 0) payments.push({ method: 'card', amount: card, currency: 'IQD', iqdEquivalent: card });
        if (transfer > 0) payments.push({ method: 'transfer', amount: transfer, currency: 'IQD', iqdEquivalent: transfer });
        if (credit > 0) payments.push({ method: 'credit', amount: credit, currency: 'IQD', iqdEquivalent: credit });

        var sh = getActiveShift();
        var invNo = 'INV-2027-' + String(state.db.invoices.length + 1).padStart(4, '0');
        var inv = {
          id: uid('inv'), invoiceNo: invNo, branchId: state.db.settings.defaultWarehouseId,
          shiftId: sh ? sh.id : '', cashierUid: state.adminUser ? state.adminUser.uid : 'terminal',
          cashierName: sh ? sh.cashierName : (state.adminUser ? 'Super Admin' : 'ئاریان عەلی'),
          customerId: cust ? cust.id : '', customerName: cust ? cust.name : '',
          items: JSON.parse(JSON.stringify(state.cart)),
          subtotalIqd: calc.subtotalIqd, itemDiscountsIqd: calc.itemDiscountsIqd,
          billDiscountType: state.billDiscType, billDiscountValue: state.billDiscVal, billDiscountIqd: calc.billDiscountIqd,
          taxEnabled: state.taxEnabled, taxIqd: calc.taxIqd, roundingAdjustmentIqd: calc.roundingAdjustmentIqd,
          grandTotalIqd: calc.grandTotalIqd, grandTotalUsd: calc.grandTotalUsd, exchangeRate: rate,
          payments: payments, tenderedIqd: paid, changeIqd: Math.max(0, paid - calc.grandTotalIqd),
          creditAmountIqd: credit, profitIqd: calc.profitIqd, orderNote: state.orderNote,
          status: 'completed', createdAt: Date.now(), synced: false
        };
        state.db.invoices.unshift(inv);
        inv.items.forEach(function (it) {
          var p = state.db.products.find(function (x) { return x.id === it.productId; });
          if (p) {
            var ded = num(it.qty) * num(it.multiplier, 1);
            p.stock = Math.max(0, Math.round((p.stock - ded) * 1000) / 1000);
            var wh = state.db.settings.defaultWarehouseId;
            if (p.warehouseStock) p.warehouseStock[wh] = Math.max(0, num(p.warehouseStock[wh]) - ded);
          }
        });
        if (cust) {
          cust.totalSpendIqd += calc.grandTotalIqd;
          cust.loyaltyPoints += Math.floor(calc.grandTotalIqd / 1000) * num(state.db.settings.loyaltyPointsPer1000Iqd, 1);
          if (credit > 0) {
            cust.balanceIqd += credit;
            cust.ledger.unshift({ id: uid('ldg'), type: 'sale_credit', amountIqd: credit, currency: 'IQD', originalAmount: credit, invoiceNo: invNo, createdAt: Date.now() });
          }
        }
        if (sh) {
          sh.totalSalesIqd += calc.grandTotalIqd;
          sh.transactionCount += 1;
          sh.expectedCashIqd += Math.max(0, iqd - Math.max(0, paid - calc.grandTotalIqd));
          sh.expectedCashUsd += usd;
        }
        state.cart = []; state.billDiscVal = 0; state.orderNote = ''; state.customerId = '';
        state.modal = { type: 'receipt', data: inv };
        queueSync('invoices/' + inv.id, inv, 'set');
        scheduleSaveDb(); broadcastCart(); playBeep(true); toast(t('saleCompleted'), 'ok'); render();
        return;
      }

      if (kind === 'open-shift') {
        var newSh = { id: uid('shf'), shiftNo: 'SHF-' + (state.db.shifts.length + 1), branchId: state.db.settings.defaultWarehouseId, cashierUid: 'terminal', cashierName: String(fd.get('cashierName') || 'Cashier'), status: 'open', openingFloatIqd: num(fd.get('floatIqd')), openingFloatUsd: num(fd.get('floatUsd')), expectedCashIqd: num(fd.get('floatIqd')), expectedCashUsd: num(fd.get('floatUsd')), totalSalesIqd: 0, totalRefundsIqd: 0, transactionCount: 0, drawerEvents: [], openedAt: Date.now(), synced: false };
        state.db.shifts.unshift(newSh);
        state.modal = null; scheduleSaveDb(); toast(t('openShift'), 'ok'); render(); return;
      }
      if (kind === 'cash-inout') {
        var ash = getActiveShift();
        if (!ash) return;
        var amt = num(fd.get('amountIqd')), ty = fd.get('type');
        ash.expectedCashIqd += (ty === 'cash_in' ? amt : -amt);
        ash.drawerEvents.push({ id: uid('de'), type: ty, amountIqd: amt, amountUsd: 0, reason: String(fd.get('reason') || ''), userId: 'terminal', userName: ash.cashierName, createdAt: Date.now() });
        scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
      if (kind === 'close-shift') {
        var csh = getActiveShift();
        if (!csh) return;
        var cnt = num(fd.get('countedIqd'));
        csh.countedCashIqd = cnt; csh.varianceIqd = cnt - csh.expectedCashIqd; csh.status = 'closed'; csh.closedAt = Date.now();
        state.modal = null; scheduleSaveDb(); toast(t('closeShift'), 'ok'); render(); return;
      }
      if (kind === 'find-invoice') { state.modal = { type: 'returns', data: { search: String(fd.get('search') || '') } }; render(); return; }
      if (kind === 'do-return') {
        var invR = state.db.invoices.find(function (x) { return x.id === fd.get('invoiceId'); });
        if (!invR) return;
        var disp = fd.get('disposition');
        var totalRef = 0;
        invR.items.forEach(function (it) {
          var rq = num(fd.get('ret_' + it.lineId));
          if (rq > 0) {
            totalRef += Math.round(it.unitPriceIqd * rq);
            if (disp === 'restock') {
              var pr = state.db.products.find(function (x) { return x.id === it.productId; });
              if (pr) pr.stock += rq * num(it.multiplier, 1);
            }
          }
        });
        if (totalRef > 0) {
          invR.status = 'partial_refund';
          addAudit('refund', invR.invoiceNo, '', fmtIqd(totalRef));
          scheduleSaveDb(); toast(t('processReturn') + ': ' + fmtIqd(totalRef), 'ok');
        }
        state.modal = null; render(); return;
      }
      if (kind === 'manual-scan') { stopCamera(); state.modal = null; handleBarcodeScan(fd.get('code')); return; }
      if (kind === 'apply-disc') {
        var scope = fd.get('scope'), dt = fd.get('type'), dv = num(fd.get('value'));
        if (scope === 'bill') { state.billDiscType = dt; state.billDiscVal = dv; }
        else {
          var lnD = state.cart.find(function (c) { return c.lineId === fd.get('lineId'); });
          if (lnD) { lnD.discountType = dt; lnD.discountValue = dv; }
        }
        state.modal = null; broadcastCart(); render(); return;
      }
      if (kind === 'save-prod') {
        var pid = String(fd.get('id') || '');
        var existing = pid ? state.db.products.find(function (p) { return p.id === pid; }) : null;
        var ku = String(fd.get('ku') || '').trim();
        var cost = num(fd.get('costPriceIqd')), sell = num(fd.get('sellingPriceIqd')), st = num(fd.get('stock'));
        var rate = state.db.settings.exchangeRate;
        var obj = existing || { id: uid('p'), warehouseStock: { wh_main: st }, colorTag: '#2563eb' };
        obj.sku = String(fd.get('sku') || '').trim();
        obj.name = { ku: ku, ar: String(fd.get('ar') || ku), en: String(fd.get('en') || ku) };
        obj.categoryId = String(fd.get('categoryId') || state.db.categories[0].id);
        obj.barcodes = [{ code: String(fd.get('barcode') || obj.sku).trim(), multiplier: 1 }];
        obj.unit = obj.unit || 'piece';
        obj.costPriceIqd = cost; obj.costPriceUsd = iqdToUsd(cost, rate);
        obj.sellingPriceIqd = sell; obj.sellingPriceUsd = iqdToUsd(sell, rate);
        obj.priceLinkedToUsd = fd.get('priceLinkedToUsd') === 'on';
        obj.stock = st; obj.minStock = num(fd.get('minStock'), 5); obj.expiryDate = String(fd.get('expiryDate') || '');
        obj.updatedAt = Date.now();
        if (!existing) state.db.products.unshift(obj);
        queueSync('products/' + obj.id, obj, 'set');
        state.modal = null; scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
      if (kind === 'stock-move') {
        var mp = state.db.products.find(function (p) { return p.id === fd.get('productId'); });
        if (!mp) return;
        var mt = fd.get('type'), mq = num(fd.get('qty')), before = num(mp.stock);
        if (!mp.warehouseStock) mp.warehouseStock = {};
        if (mt === 'in') { mp.warehouseStock[state.invWarehouseId] = num(mp.warehouseStock[state.invWarehouseId]) + mq; }
        else if (mt === 'transfer') {
          var toWh = fd.get('toWarehouseId');
          mp.warehouseStock[state.invWarehouseId] = Math.max(0, num(mp.warehouseStock[state.invWarehouseId]) - mq);
          mp.warehouseStock[toWh] = num(mp.warehouseStock[toWh]) + mq;
        } else { mp.warehouseStock[state.invWarehouseId] = Math.max(0, num(mp.warehouseStock[state.invWarehouseId]) - mq); }
        mp.stock = Object.values(mp.warehouseStock).reduce(function (a, b) { return a + num(b); }, 0);
        state.db.movements.unshift({ id: uid('mv'), productId: mp.id, productName: locText(mp.name), warehouseId: state.invWarehouseId, type: mt, qtyDelta: mp.stock - before, beforeQty: before, afterQty: mp.stock, reason: String(fd.get('reason') || mt), userId: 'admin', userName: 'Super Admin', createdAt: Date.now(), synced: false });
        scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
      if (kind === 'new-po') {
        var sp = state.db.suppliers.find(function (x) { return x.id === fd.get('supplierId'); });
        var pp = state.db.products.find(function (x) { return x.id === fd.get('productId'); });
        if (!sp || !pp) return;
        var pq = num(fd.get('qty')), puc = num(fd.get('unitCostIqd'));
        state.db.purchaseOrders.unshift({ id: uid('po'), poNo: 'PO-2027-' + (state.db.purchaseOrders.length + 1), supplierId: sp.id, supplierName: sp.companyName, warehouseId: state.db.settings.defaultWarehouseId, currency: sp.currency, exchangeRate: state.db.settings.exchangeRate, items: [{ productId: pp.id, name: locText(pp.name), qty: pq, unitCostIqd: puc, unitCostUsd: iqdToUsd(puc, state.db.settings.exchangeRate), receivedQty: 0 }], totalIqd: pq * puc, paidIqd: 0, status: 'ordered', createdAt: Date.now(), synced: false });
        scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
      if (kind === 'do-repay') {
        var cr = state.db.customers.find(function (x) { return x.id === fd.get('id'); });
        if (!cr) return;
        var rAmt = Math.min(cr.balanceIqd, num(fd.get('amountIqd')));
        cr.balanceIqd = Math.max(0, cr.balanceIqd - rAmt);
        cr.ledger.unshift({ id: uid('ldg'), type: 'repayment', amountIqd: -rAmt, currency: 'IQD', originalAmount: rAmt, note: String(fd.get('note') || 'Repayment'), createdAt: Date.now() });
        state.modal = null; scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
      if (kind === 'add-expense') {
        var ex = { id: uid('exp'), category: fd.get('category'), title: String(fd.get('title') || ''), amountIqd: num(fd.get('amountIqd')), amountUsd: iqdToUsd(num(fd.get('amountIqd')), state.db.settings.exchangeRate), userName: 'Super Admin', createdAt: Date.now(), synced: false };
        state.db.expenses.unshift(ex);
        queueSync('expenses/' + ex.id, ex, 'set');
        scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
      if (kind === 'set-pin') {
        var pin = String(fd.get('pin') || '').trim();
        if (pin.length < 4) return;
        var salt = randomSaltHex();
        var hash = await sha256Hex(salt + ':' + pin);
        state.db.settings.supervisorPinSalt = salt;
        state.db.settings.supervisorPinHash = hash;
        addAudit('update_supervisor_pin', 'security');
        scheduleSaveDb(); toast(t('pinSaved'), 'ok'); render(); return;
      }
      if (kind === 'update-rate') {
        var oldR = state.db.settings.exchangeRate;
        var newR = Math.round(num(fd.get('rate100')) / 100);
        if (newR < 100) return;
        var recalc = fd.get('recalc') === 'on';
        state.db.settings.exchangeRate = newR;
        if (recalc) {
          state.db.products.forEach(function (p) {
            if (p.priceLinkedToUsd && p.sellingPriceUsd > 0) p.sellingPriceIqd = roundIqd(usdToIqd(p.sellingPriceUsd, newR), state.db.settings.roundingRule);
          });
        }
        state.db.rateLogs.unshift({ id: uid('rl'), oldRate: oldR, newRate: newR, recalculatedPrices: recalc, userEmail: state.adminUser ? state.adminUser.email : 'admin', createdAt: Date.now() });
        addAudit('exchange_rate_update', 'settings', oldR, newR);
        queueSync('settings/exchangeRate', newR, 'set');
        scheduleSaveDb(); broadcastCart(); toast(t('save'), 'ok'); render(); return;
      }
      if (kind === 'save-settings') {
        var s = state.db.settings;
        s.storeName.ku = String(fd.get('storeKu') || s.storeName.ku);
        s.storeName.en = String(fd.get('storeEn') || s.storeName.en);
        s.phone = String(fd.get('phone') || s.phone);
        s.address = String(fd.get('address') || s.address);
        s.roundingRule = fd.get('roundingRule') || '250';
        s.receiptWidth = fd.get('receiptWidth') || '80mm';
        s.idleLockMinutes = num(fd.get('idleLockMinutes'), 30);
        s.scaleBarcodePrefix = String(fd.get('scaleBarcodePrefix') || '20');
        s.scaleValueMode = fd.get('scaleValueMode') || 'weight_grams';
        s.updatedAt = Date.now();
        queueSync('settings', s, 'set');
        scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
      if (kind === 'simple-submit') {
        var sk = form.getAttribute('data-kind');
        if (sk === 'newSup') state.db.suppliers.unshift({ id: uid('sup'), companyName: String(fd.get('companyName')), contactPerson: String(fd.get('contactPerson') || ''), phone: String(fd.get('phone')), currency: fd.get('currency') || 'IQD', payableIqd: 0, payableUsd: 0, createdAt: Date.now() });
        else if (sk === 'paySup') {
          var ps2 = state.db.suppliers.find(function (x) { return x.id === fd.get('id'); });
          if (ps2) { var pa = num(fd.get('amount')); if (ps2.currency === 'USD') ps2.payableUsd = Math.max(0, ps2.payableUsd - pa); else ps2.payableIqd = Math.max(0, ps2.payableIqd - pa); }
        } else if (sk === 'newCust') state.db.customers.unshift({ id: uid('cust'), name: String(fd.get('name')), phone: String(fd.get('phone')), group: fd.get('group') || 'retail', creditLimitIqd: num(fd.get('creditLimitIqd'), 500000), balanceIqd: 0, storeCreditIqd: 0, loyaltyPoints: 0, totalSpendIqd: 0, ledger: [], createdAt: Date.now() });
        else if (sk === 'newPromo') state.db.promotions.unshift({ id: uid('promo'), code: String(fd.get('code')).toUpperCase(), title: { ku: String(fd.get('title')), ar: String(fd.get('title')), en: String(fd.get('title')) }, type: 'percent', value: num(fd.get('value'), 10), minCartIqd: 0, active: true });
        else if (sk === 'newStaff') state.db.staff.unshift({ id: uid('stf'), name: String(fd.get('name')), email: String(fd.get('email')), role: fd.get('role') || 'cashier', active: true, branchId: 'wh_main', createdAt: Date.now() });
        state.modal = null; scheduleSaveDb(); toast(t('save'), 'ok'); render(); return;
      }
    });

    // Global USB HID barcode wedge + POS keyboard shortcuts
    var scanBuf = '';
    var lastKeyTs = 0;
    document.addEventListener('keydown', function (ev) {
      state.lastActivity = Date.now();
      if (ev.key === 'Escape' && state.modal) { stopCamera(); state.modal = null; render(); return; }
      if (state.view === 'pos' && !state.modal) {
        if (ev.key === 'F2') { ev.preventDefault(); state.cart = []; broadcastCart(); render(); return; }
        if (ev.key === 'F4') { ev.preventDefault(); state.modal = { type: 'disc', data: { scope: 'bill', type: state.billDiscType, value: state.billDiscVal } }; render(); return; }
        if (ev.key === 'F8' && state.cart.length) { ev.preventDefault(); document.querySelector('[data-act="hold-cart"]').click(); return; }
        if (ev.key === 'F9') { ev.preventDefault(); state.modal = { type: 'held' }; render(); return; }
        if (ev.key === 'F12' && state.cart.length) { ev.preventDefault(); document.querySelector('[data-act="open-payment"]').click(); return; }
      }
      var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      var now = Date.now();
      if (now - lastKeyTs > 85) scanBuf = '';
      lastKeyTs = now;
      if (ev.key === 'Enter' && scanBuf.length >= 4) {
        ev.preventDefault();
        var code = scanBuf; scanBuf = '';
        handleBarcodeScan(code);
      } else if (ev.key.length === 1) {
        scanBuf += ev.key;
      }
    });

    window.addEventListener('online', function () { state.online = true; flushSyncQueue(true); render(); });
    window.addEventListener('offline', function () { state.online = false; render(); });
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); state.deferredInstall = e; render(); });
    window.addEventListener('storage', function (e) {
      if (e.key === LS_CART_KEY && new URLSearchParams(window.location.search).get('display') === 'customer') renderCustomerDisplay();
    });
    if (displayBc) displayBc.onmessage = function () {
      if (new URLSearchParams(window.location.search).get('display') === 'customer') renderCustomerDisplay();
    };

    // Idle auto-lock timer
    setInterval(function () {
      if (!state.db || state.locked || state.view !== 'pos') return;
      var mins = num(state.db.settings.idleLockMinutes, 0);
      if (mins > 0 && Date.now() - state.lastActivity > mins * 60000) {
        state.locked = true; render();
      }
    }, 15000);
  }

  /* ======================== BOOTSTRAP ======================== */
  async function boot() {
    applyDocPrefs();
    bindEvents();

    // Service Worker for offline PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/cashier/sw.js', { scope: '/cashier/' }).catch(function () {});
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get('display') === 'customer') {
      renderCustomerDisplay();
      return;
    }

    var saved = await idbLoad();
    if (saved && Array.isArray(saved.products) && saved.settings) {
      state.db = saved;
    } else {
      state.db = createDemoSnapshot();
      scheduleSaveDb();
    }
    state.taxEnabled = !!state.db.settings.taxEnabledByDefault;

    initFirebase();
    render();
    broadcastCart();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
