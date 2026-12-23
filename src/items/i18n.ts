import type { Lang } from './types';

export interface Dict {
  appName: string;
  appSubtitle: string;
  navQuick: string;
  navSearch: string;
  navLists: string;
  navAlerts: string;
  navSettings: string;
  // Status
  onlineSynced: string;
  syncing: string;
  offlineLocal: string;
  pendingCount: string;
  // Auth
  signInTitle: string;
  signInDesc: string;
  email: string;
  password: string;
  signInBtn: string;
  signInGoogle: string;
  forgotPassword: string;
  resetSent: string;
  offlineContinue: string;
  unauthorizedTitle: string;
  unauthorizedDesc: string;
  signOut: string;
  roleAdmin: string;
  roleStaff: string;
  // Modes
  modeCompany: string;
  modeCompanyShort: string;
  modeItemLoc: string;
  modeItemLocShort: string;
  modeFull: string;
  modeFullShort: string;
  // Location
  warehouse: string;
  locationType: string;
  skip: string;
  shelf: string;
  locationNumber: string;
  locationNumberPlaceholder: string;
  lockLocation: string;
  locationLocked: string;
  addLocation: string;
  locations: string;
  // Fields
  itemName: string;
  itemNamePlaceholder: string;
  scientificName: string;
  scientificNamePlaceholder: string;
  company: string;
  companyPlaceholder: string;
  barcode: string;
  barcodePlaceholder: string;
  extraBarcodes: string;
  addBarcode: string;
  buyPrice: string;
  sellPrice: string;
  currency: string;
  quantity: string;
  expiryDate: string;
  batch: string;
  image: string;
  uploadImage: string;
  removeImage: string;
  note: string;
  fieldTogglesTitle: string;
  // Actions
  save: string;
  saved: string;
  undo: string;
  undone: string;
  cancel: string;
  edit: string;
  delete: string;
  confirmDelete: string;
  move: string;
  moveTo: string;
  print: string;
  printPreview: string;
  printLabels: string;
  exportExcel: string;
  importExcel: string;
  exportBackup: string;
  importBackup: string;
  scanCamera: string;
  stopScan: string;
  continuousScan: string;
  clear: string;
  selectAll: string;
  selected: string;
  close: string;
  add: string;
  create: string;
  copy: string;
  copied: string;
  apply: string;
  // Duplicate & Scan
  duplicateTitle: string;
  duplicateDesc: string;
  saveAnyway: string;
  barcodeFoundTitle: string;
  barcodeUnknownTitle: string;
  barcodeUnknownDesc: string;
  addWithBarcode: string;
  fillForm: string;
  openItem: string;
  scannedLog: string;
  // Search
  searchPlaceholder: string;
  searchResults: string;
  noResults: string;
  noResultsDesc: string;
  companyOverview: string;
  companyLocations: string;
  companyItems: string;
  allWarehouses: string;
  allTypes: string;
  allCompanies: string;
  totalItems: string;
  totalLocations: string;
  totalCompanies: string;
  // Lists
  groupByCompany: string;
  groupBySkip: string;
  groupByShelf: string;
  groupBySelected: string;
  rowNo: string;
  columnsToPrint: string;
  printTitleLabel: string;
  printReportTitle: string;
  labelSize: string;
  labelSmall: string;
  labelMedium: string;
  labelA4Grid: string;
  labelTarget: string;
  labelItems: string;
  labelSkips: string;
  labelShelves: string;
  copies: string;
  includeQr: string;
  page: string;
  date: string;
  recordedBy: string;
  // Alerts
  alertsTitle: string;
  expired: string;
  expiringSoon: string;
  lowStock: string;
  daysLeft: string;
  daysAgo: string;
  noAlerts: string;
  // Settings / Admin
  tabStaff: string;
  tabWarehouses: string;
  tabHistory: string;
  tabPrefs: string;
  tabBackup: string;
  businessName: string;
  expiryWarnDays: string;
  lowStockThreshold: string;
  soundFeedback: string;
  vibrateFeedback: string;
  theme: string;
  themeLight: string;
  themeDark: string;
  language: string;
  addWarehouse: string;
  warehouseName: string;
  warehouseCode: string;
  addStaff: string;
  staffName: string;
  staffUsername: string;
  staffEmail: string;
  staffPassword: string;
  staffUid: string;
  canDelete: string;
  permSearch: string;
  permEntry: string;
  permEdit: string;
  permPrint: string;
  permAlerts: string;
  permHistory: string;
  scopeAll: string;
  scopeItems: string;
  scopeSkips: string;
  scopeShelves: string;
  scopeCompanies: string;
  showInSearch: string;
  historyEnabledLabel: string;
  clearAllHistory: string;
  deleteSelected: string;
  confirmClearHistory: string;
  editCompanyLoc: string;
  actionItemAdd: string;
  actionItemEdit: string;
  actionQtyEdit: string;
  actionItemMove: string;
  actionItemDelete: string;
  actionCompanyAdd: string;
  actionCompanyEdit: string;
  actionCompanyDelete: string;
  presetViewer: string;
  presetEntry: string;
  presetCashier: string;
  presetFull: string;
  usernameOrEmail: string;
  adminAccessTitle: string;
  active: string;
  inactive: string;
  adminOnlyNote: string;
  historyEmpty: string;
  backupHint: string;
  importPreviewTitle: string;
  importRowsCount: string;
  importConfirm: string;
  installApp: string;
  iosInstallTitle: string;
  iosInstallDesc: string;
  // Recent
  recentEntries: string;
  requiredField: string;
}

const ku: Dict = {
  appName: 'دۆزەرەوەی ئایتم',
  appSubtitle: 'بەڕێوەبردنی مەخزەن و شوێنەکان',
  navQuick: 'داخلکردن',
  navSearch: 'گەڕان',
  navLists: 'لیست و چاپ',
  navAlerts: 'ئاگادارکردنەوە',
  navSettings: 'بەڕێوەبردن',
  onlineSynced: 'هاوکاتە',
  syncing: 'هاوکات دەکرێت',
  offlineLocal: 'ئۆفلاین',
  pendingCount: 'چاوەڕوانی هاوکاتبوون',
  signInTitle: 'چوونەژوورەوە بۆ دۆزەرەوەی ئایتم',
  signInDesc: 'بۆ پاراستنی زانیاری مەخزەنەکەت، تکایە بە هەژماری ڕێگەپێدراو بچۆ ژوورەوە.',
  email: 'ئیمەیڵ',
  password: 'پاسۆرد',
  signInBtn: 'چوونەژوورەوە',
  signInGoogle: 'چوونەژوورەوە بە Google',
  forgotPassword: 'پاسۆردم لەبیرچووە',
  resetSent: 'لینکی گۆڕینی پاسۆرد نێردرا بۆ ئیمەیڵەکەت',
  offlineContinue: 'بەردەوامبوون بە داتای ناوخۆیی',
  unauthorizedTitle: 'دەسەڵاتت نییە',
  unauthorizedDesc: 'ئەم هەژمارە چالاک نەکراوە. تکایە ئەم کۆدە (UID) بنێرە بۆ چالاککردن:',
  signOut: 'چوونەدەرەوە',
  roleAdmin: 'ئەدمین',
  roleStaff: 'کارمەند',
  modeCompany: 'شەریکە و سکێپ/ڕف',
  modeCompanyShort: 'تەنها شەریکە',
  modeItemLoc: 'ئایتم و شوێنەکەی',
  modeItemLocShort: 'ئایتم + شوێن',
  modeFull: 'هەموو زانیارییەکان',
  modeFullShort: 'زانیاری تەواو',
  warehouse: 'مەخزەن',
  locationType: 'جۆری شوێن',
  skip: 'سکێپ',
  shelf: 'ڕف',
  locationNumber: 'ژمارە',
  locationNumberPlaceholder: 'بۆ نموونە: 1 یان 30',
  lockLocation: 'هێشتنەوەی شوێن دوای تۆمارکردن',
  locationLocked: 'شوێن قفڵکراوە',
  addLocation: 'زیادکردنی شوێنی تر',
  locations: 'شوێنەکان',
  itemName: 'ناوی ئایتم',
  itemNamePlaceholder: 'بۆ نموونە: Congestal',
  scientificName: 'ناوی زانستی',
  scientificNamePlaceholder: 'بۆ نموونە: Paracetamol',
  company: 'ناوی شەریکە',
  companyPlaceholder: 'بۆ نموونە: Bioactive',
  barcode: 'بارکۆد',
  barcodePlaceholder: 'سکان بکە یان بنووسە',
  extraBarcodes: 'بارکۆدی زیادە',
  addBarcode: 'زیادکردنی بارکۆد',
  buyPrice: 'نرخی کڕین',
  sellPrice: 'نرخی فرۆشتن',
  currency: 'دراو',
  quantity: 'بڕ',
  expiryDate: 'بەسەرچوون',
  batch: 'Batch',
  image: 'وێنە',
  uploadImage: 'هەڵبژاردنی وێنە',
  removeImage: 'لابردنی وێنە',
  note: 'تێبینی',
  fieldTogglesTitle: 'خانە زیادەکان',
  save: 'تۆمارکردن',
  saved: 'تۆمارکرا',
  undo: 'گەڕانەوە',
  undone: 'دوایین تۆمار هەڵوەشایەوە',
  cancel: 'پاشگەزبوونەوە',
  edit: 'دەستکاری',
  delete: 'سڕینەوە',
  confirmDelete: 'دڵنیایت لە سڕینەوەی ئەم تۆمارە؟',
  move: 'گواستنەوە',
  moveTo: 'گواستنەوە بۆ شوێنی نوێ',
  print: 'چاپکردن',
  printPreview: 'پێشبینینی چاپ A4',
  printLabels: 'چاپی لیبڵی بارکۆد',
  exportExcel: 'دەرکردن بە Excel',
  importExcel: 'هێنان لە Excel',
  exportBackup: 'پاشەکەوتی JSON',
  importBackup: 'گەڕاندنەوەی JSON',
  scanCamera: 'سکانی کامێرا',
  stopScan: 'ڕاگرتنی کامێرا',
  continuousScan: 'سکانی بەردەوام',
  clear: 'پاککردنەوە',
  selectAll: 'هەڵبژاردنی هەمووی',
  selected: 'هەڵبژێردراو',
  close: 'داخستن',
  add: 'زیادکردن',
  create: 'دروستکردن',
  copy: 'کۆپی',
  copied: 'کۆپیکرا',
  apply: 'جێبەجێکردن',
  duplicateTitle: 'ئەم تۆمارە پێشتر هەیە',
  duplicateDesc: 'ئەم ئایتم یان شەریکەیە پێشتر لە هەمان شوێن تۆمارکراوە. دڵنیایت دەتەوێت دووبارە تۆماری بکەیت؟',
  saveAnyway: 'بەهەرحاڵ تۆماری بکە',
  barcodeFoundTitle: 'ئایتمەکە دۆزرایەوە',
  barcodeUnknownTitle: 'بارکۆدی نەناسراو',
  barcodeUnknownDesc: 'ئەم بارکۆدە لە داتابەیس نییە. دەتەوێت ڕاستەوخۆ زیادی بکەیت؟',
  addWithBarcode: 'زیادکردنی ئایتمی نوێ',
  fillForm: 'پڕکردنەوە لە فۆرم',
  openItem: 'کردنەوەی ئایتم',
  scannedLog: 'سکانکراوەکان',
  searchPlaceholder: 'ناوی ئایتم، زانستی، شەریکە، بارکۆد، یان ژمارەی سکێپ/ڕف...',
  searchResults: 'ئەنجامەکان',
  noResults: 'هیچ ئەنجامێک نەدۆزرایەوە',
  noResultsDesc: 'دەستەواژەیەکی تر تاقیبکەرەوە یان لە بەشی داخلکردن زیادی بکە.',
  companyOverview: 'کورتەی شەریکە',
  companyLocations: 'شوێنە تۆمارکراوەکانی شەریکە',
  companyItems: 'ئایتمەکانی شەریکە',
  allWarehouses: 'هەموو مەخزەنەکان',
  allTypes: 'سکێپ و ڕف',
  allCompanies: 'هەموو شەریکەکان',
  totalItems: 'کۆی ئایتم',
  totalLocations: 'کۆی شوێنەکان',
  totalCompanies: 'کۆی شەریکە',
  groupByCompany: 'بەپێی شەریکە',
  groupBySkip: 'بەپێی سکێپ',
  groupByShelf: 'بەپێی ڕف',
  groupBySelected: 'هەڵبژێردراوەکان',
  rowNo: '#',
  columnsToPrint: 'ستوونەکانی چاپ',
  printTitleLabel: 'ناونیشانی لیست',
  printReportTitle: 'لیستی ئایتمەکانی مەخزەن',
  labelSize: 'قەبارەی لیبڵ',
  labelSmall: 'تێرمال 50×30mm',
  labelMedium: 'تێرمال 70×40mm',
  labelA4Grid: 'ستیکەری A4',
  labelTarget: 'جۆری لیبڵ',
  labelItems: 'لیبڵی ئایتم',
  labelSkips: 'لیبڵی سکێپ',
  labelShelves: 'لیبڵی ڕف',
  copies: 'ژمارەی کۆپی',
  includeQr: 'لەگەڵ QR Code',
  page: 'لاپەڕە',
  date: 'بەروار',
  recordedBy: 'تۆمارکەر',
  alertsTitle: 'ئاگادارکردنەوەکانی مەخزەن',
  expired: 'بەسەرچووە',
  expiringSoon: 'نزیک بەسەرچوون',
  lowStock: 'کەمی بڕ',
  daysLeft: 'ڕۆژ ماوە',
  daysAgo: 'ڕۆژ لەمەوپێش',
  noAlerts: 'هیچ ئاگادارکردنەوەیەک نییە. هەموو شتێک ڕێکوپێکە.',
  tabStaff: 'کارمەندان',
  tabWarehouses: 'مەخزەنەکان',
  tabHistory: 'مێژووی گۆڕانکاری',
  tabPrefs: 'ڕێکخستن',
  tabBackup: 'باکئەپ و Excel',
  businessName: 'ناوی مەخزەن یان شوێن',
  expiryWarnDays: 'ئاگاداری بەسەرچوون پێش (ڕۆژ)',
  lowStockThreshold: 'ئاگاداری کەمی بڕ لە خوار',
  soundFeedback: 'دەنگ لەکاتی تۆمارکردن و سکان',
  vibrateFeedback: 'لەرزین لەسەر مۆبایل',
  theme: 'ڕووکار',
  themeLight: 'ڕووناک',
  themeDark: 'تاریک',
  language: 'زمان',
  addWarehouse: 'زیادکردنی مەخزەن',
  warehouseName: 'ناوی مەخزەن',
  warehouseCode: 'کۆد',
  addStaff: 'زیادکردنی کارمەند',
  staffName: 'ناوی کارمەند',
  staffUsername: 'یوزەرنەیم (بێ @)',
  staffEmail: 'ئیمەیڵی کارمەند',
  staffPassword: 'پاسۆرد (بۆ نموونە: 123 یان زیاتر)',
  staffUid: 'Firebase UID (ئارەزوومەندانە)',
  canDelete: 'سڕینەوە',
  permSearch: 'گەڕان',
  permEntry: 'داخلکردن',
  permEdit: 'دەستکاری / گواستنەوە',
  permPrint: 'چاپ و Excel',
  permAlerts: 'بینینی ئاگاداری بەسەرچوون',
  permHistory: 'مێژووی گۆڕانکاری',
  scopeAll: 'هەمووی',
  scopeItems: 'تەنها ئایتم',
  scopeSkips: 'تەنها سکێپ',
  scopeShelves: 'تەنها ڕف',
  scopeCompanies: 'تەنها شەریکە',
  showInSearch: 'پیشاندان لە گەڕان',
  historyEnabledLabel: 'تۆمارکردنی مێژووی گۆڕانکارییەکان (اختیاری)',
  clearAllHistory: 'سڕینەوەی هەمووی',
  deleteSelected: 'سڕینەوەی هەڵبژێردراو',
  confirmClearHistory: 'دڵنیایت لە سڕینەوەی هەموو سجلەکان؟',
  editCompanyLoc: 'دەستکاری شوێنی شەریکە',
  actionItemAdd: 'داخلکردنی ئایتم',
  actionItemEdit: 'دەستکاری ئایتم',
  actionQtyEdit: 'گۆڕینی عدد (بڕ)',
  actionItemMove: 'گواستنەوەی شوێن',
  actionItemDelete: 'سڕینەوەی ئایتم',
  actionCompanyAdd: 'داخلکردنی شەریکە',
  actionCompanyEdit: 'دەستکاری شەریکە',
  actionCompanyDelete: 'سڕینەوەی شەریکە',
  presetViewer: 'تەنها گەڕان',
  presetEntry: 'داخلکردن + گەڕان',
  presetCashier: 'کاشێر',
  presetFull: 'کامل ڕۆل',
  usernameOrEmail: 'یوزەرنەیم یان ئیمەیڵ',
  adminAccessTitle: 'چوونەژوورەوەی ئەدمین',
  active: 'چالاک',
  inactive: 'ڕاگیراو',
  adminOnlyNote: 'ئەم بەشە تەنها بە ئیمەیڵی ئەدمین دەکرێتەوە.',
  historyEmpty: 'هێشتا هیچ گۆڕانکارییەک تۆمار نەکراوە.',
  backupHint: 'هەموو داتاکانی ئایتم و شوێنەکان و مەخزەنەکان وەک فایل پاشەکەوت بکە یان لە Excel بیانهێنە.',
  importPreviewTitle: 'پێشبینینی هێنانی داتا لە Excel',
  importRowsCount: 'ڕیز ئامادەیە بۆ هێنان',
  importConfirm: 'هێنانی هەمووی',
  installApp: 'دامەزراندنی ئەپ',
  iosInstallTitle: 'دامەزراندن لەسەر iPhone / iPad',
  iosInstallDesc: 'لە Safari کلیک لە دوگمەی Share بکە، پاشان Add to Home Screen هەڵبژێرە.',
  recentEntries: 'دوایین تۆمارکراوەکان',
  requiredField: 'تکایە ئەم خانەیە پڕ بکەرەوە',
};

const ar: Dict = {
  appName: 'باحث الأصناف',
  appSubtitle: 'إدارة المخزن والمواقع',
  navQuick: 'إدخال سريع',
  navSearch: 'بحث',
  navLists: 'القوائم والطباعة',
  navAlerts: 'التنبيهات',
  navSettings: 'الإدارة',
  onlineSynced: 'متزامن',
  syncing: 'جاري المزامنة',
  offlineLocal: 'بدون إنترنت',
  pendingCount: 'بانتظار المزامنة',
  signInTitle: 'تسجيل الدخول إلى باحث الأصناف',
  signInDesc: 'لحماية بيانات المخزن، يرجى تسجيل الدخول بحساب مصرح له.',
  email: 'البريد الإلكتروني',
  password: 'كلمة المرور',
  signInBtn: 'تسجيل الدخول',
  signInGoogle: 'الدخول عبر Google',
  forgotPassword: 'نسيت كلمة المرور',
  resetSent: 'تم إرسال رابط استعادة كلمة المرور',
  offlineContinue: 'المتابعة بالبيانات المحلية',
  unauthorizedTitle: 'لا توجد صلاحية',
  unauthorizedDesc: 'هذا الحساب غير مفعّل بعد. يرجى إرسال هذا الرمز (UID) لتفعيله:',
  signOut: 'تسجيل الخروج',
  roleAdmin: 'مدير',
  roleStaff: 'موظف',
  modeCompany: 'الشركة والسكيب/الرف',
  modeCompanyShort: 'الشركة فقط',
  modeItemLoc: 'الصنف وموقعه',
  modeItemLocShort: 'صنف + موقع',
  modeFull: 'جميع البيانات',
  modeFullShort: 'بيانات كاملة',
  warehouse: 'المخزن',
  locationType: 'نوع الموقع',
  skip: 'سكيب',
  shelf: 'رف',
  locationNumber: 'الرقم',
  locationNumberPlaceholder: 'مثال: 1 أو 30',
  lockLocation: 'إبقاء الموقع ثابتاً بعد الحفظ',
  locationLocked: 'الموقع مثبت',
  addLocation: 'إضافة موقع آخر',
  locations: 'المواقع',
  itemName: 'اسم الصنف',
  itemNamePlaceholder: 'مثال: Congestal',
  scientificName: 'الاسم العلمي',
  scientificNamePlaceholder: 'مثال: Paracetamol',
  company: 'اسم الشركة',
  companyPlaceholder: 'مثال: Bioactive',
  barcode: 'الباركود',
  barcodePlaceholder: 'امسح أو اكتب الباركود',
  extraBarcodes: 'باركود إضافي',
  addBarcode: 'إضافة باركود',
  buyPrice: 'سعر الشراء',
  sellPrice: 'سعر البيع',
  currency: 'العملة',
  quantity: 'الكمية',
  expiryDate: 'تاريخ الانتهاء',
  batch: 'Batch',
  image: 'الصورة',
  uploadImage: 'اختر صورة',
  removeImage: 'إزالة الصورة',
  note: 'ملاحظة',
  fieldTogglesTitle: 'الحقول الإضافية',
  save: 'حفظ',
  saved: 'تم الحفظ',
  undo: 'تراجع',
  undone: 'تم إلغاء آخر حفظ',
  cancel: 'إلغاء',
  edit: 'تعديل',
  delete: 'حذف',
  confirmDelete: 'هل أنت متأكد من حذف هذا السجل؟',
  move: 'نقل',
  moveTo: 'نقل إلى موقع جديد',
  print: 'طباعة',
  printPreview: 'معاينة طباعة A4',
  printLabels: 'طباعة ملصقات الباركود',
  exportExcel: 'تصدير Excel',
  importExcel: 'استيراد Excel',
  exportBackup: 'نسخ احتياطي JSON',
  importBackup: 'استعادة JSON',
  scanCamera: 'مسح بالكاميرا',
  stopScan: 'إيقاف الكاميرا',
  continuousScan: 'مسح مستمر',
  clear: 'مسح',
  selectAll: 'تحديد الكل',
  selected: 'محدد',
  close: 'إغلاق',
  add: 'إضافة',
  create: 'إنشاء',
  copy: 'نسخ',
  copied: 'تم النسخ',
  apply: 'تطبيق',
  duplicateTitle: 'هذا السجل موجود مسبقاً',
  duplicateDesc: 'هذا الصنف أو الشركة مسجل مسبقاً في نفس الموقع. هل تريد الحفظ مرة أخرى؟',
  saveAnyway: 'احفظ على أي حال',
  barcodeFoundTitle: 'تم العثور على الصنف',
  barcodeUnknownTitle: 'باركود غير معروف',
  barcodeUnknownDesc: 'هذا الباركود غير مسجل. هل تريد إضافته الآن؟',
  addWithBarcode: 'إضافة صنف جديد',
  fillForm: 'ملء النموذج',
  openItem: 'فتح الصنف',
  scannedLog: 'الممسوحة',
  searchPlaceholder: 'اسم الصنف، العلمي، الشركة، الباركود، أو رقم السكيب/الرف...',
  searchResults: 'النتائج',
  noResults: 'لا توجد نتائج',
  noResultsDesc: 'جرب عبارة أخرى أو أضف الصنف من قسم الإدخال السريع.',
  companyOverview: 'ملخص الشركة',
  companyLocations: 'مواقع الشركة المسجلة',
  companyItems: 'أصناف الشركة',
  allWarehouses: 'جميع المخازن',
  allTypes: 'سكيب ورف',
  allCompanies: 'جميع الشركات',
  totalItems: 'إجمالي الأصناف',
  totalLocations: 'إجمالي المواقع',
  totalCompanies: 'إجمالي الشركات',
  groupByCompany: 'حسب الشركة',
  groupBySkip: 'حسب السكيب',
  groupByShelf: 'حسب الرف',
  groupBySelected: 'المحددة',
  rowNo: '#',
  columnsToPrint: 'أعمدة الطباعة',
  printTitleLabel: 'عنوان القائمة',
  printReportTitle: 'قائمة أصناف المخزن',
  labelSize: 'حجم الملصق',
  labelSmall: 'حراري 50×30mm',
  labelMedium: 'حراري 70×40mm',
  labelA4Grid: 'ملصقات A4',
  labelTarget: 'نوع الملصق',
  labelItems: 'ملصق صنف',
  labelSkips: 'ملصق سكيب',
  labelShelves: 'ملصق رف',
  copies: 'عدد النسخ',
  includeQr: 'مع رمز QR',
  page: 'صفحة',
  date: 'التاريخ',
  recordedBy: 'المسجل',
  alertsTitle: 'تنبيهات المخزن',
  expired: 'منتهي الصلاحية',
  expiringSoon: 'قريب الانتهاء',
  lowStock: 'مخزون منخفض',
  daysLeft: 'يوم متبقي',
  daysAgo: 'يوم مضى',
  noAlerts: 'لا توجد تنبيهات حالياً.',
  tabStaff: 'الموظفون',
  tabWarehouses: 'المخازن',
  tabHistory: 'سجل التغييرات',
  tabPrefs: 'الإعدادات',
  tabBackup: 'النسخ الاحتياطي و Excel',
  businessName: 'اسم المخزن أو المؤسسة',
  expiryWarnDays: 'التنبيه قبل الانتهاء (أيام)',
  lowStockThreshold: 'تنبيه نقص الكمية عند أو أقل من',
  soundFeedback: 'صوت عند الحفظ والمسح',
  vibrateFeedback: 'اهتزاز على الهاتف',
  theme: 'المظهر',
  themeLight: 'فاتح',
  themeDark: 'داكن',
  language: 'اللغة',
  addWarehouse: 'إضافة مخزن',
  warehouseName: 'اسم المخزن',
  warehouseCode: 'الرمز',
  addStaff: 'إضافة موظف',
  staffName: 'اسم الموظف',
  staffUsername: 'اسم المستخدم (بدون @)',
  staffEmail: 'بريد الموظف',
  staffPassword: 'كلمة المرور (مثلاً: 123 أو أكثر)',
  staffUid: 'Firebase UID (اختياري)',
  canDelete: 'حذف',
  permSearch: 'بحث',
  permEntry: 'إدخال',
  permEdit: 'تعديل / نقل',
  permPrint: 'طباعة و Excel',
  permAlerts: 'تنبيهات انتهاء الصلاحية',
  permHistory: 'سجل التغييرات',
  scopeAll: 'الكل',
  scopeItems: 'الأصناف فقط',
  scopeSkips: 'السكيب فقط',
  scopeShelves: 'الرفوف فقط',
  scopeCompanies: 'الشركات فقط',
  showInSearch: 'عرض في البحث',
  historyEnabledLabel: 'تسجيل سجل التغييرات (اختياري)',
  clearAllHistory: 'حذف الكل',
  deleteSelected: 'حذف المحدد',
  confirmClearHistory: 'هل أنت متأكد من حذف جميع السجلات؟',
  editCompanyLoc: 'تعديل موقع الشركة',
  actionItemAdd: 'إدخال صنف',
  actionItemEdit: 'تعديل صنف',
  actionQtyEdit: 'تعديل العدد',
  actionItemMove: 'نقل موقع',
  actionItemDelete: 'حذف صنف',
  actionCompanyAdd: 'إدخال شركة',
  actionCompanyEdit: 'تعديل شركة',
  actionCompanyDelete: 'حذف شركة',
  presetViewer: 'بحث فقط',
  presetEntry: 'إدخال + بحث',
  presetCashier: 'كاشير',
  presetFull: 'صلاحيات كاملة',
  usernameOrEmail: 'اسم المستخدم أو البريد الإلكتروني',
  adminAccessTitle: 'دخول المدير',
  active: 'نشط',
  inactive: 'موقوف',
  adminOnlyNote: 'هذا القسم متاح فقط لبريد المدير.',
  historyEmpty: 'لم يتم تسجيل أي تغييرات بعد.',
  backupHint: 'احفظ نسخة احتياطية كاملة أو استورد البيانات من ملف Excel.',
  importPreviewTitle: 'معاينة الاستيراد من Excel',
  importRowsCount: 'صف جاهز للاستيراد',
  importConfirm: 'استيراد الكل',
  installApp: 'تثبيت التطبيق',
  iosInstallTitle: 'التثبيت على iPhone / iPad',
  iosInstallDesc: 'في Safari اضغط على زر المشاركة ثم اختر إضافة إلى الشاشة الرئيسية.',
  recentEntries: 'أحدث الإدخالات',
  requiredField: 'يرجى تعبئة هذا الحقل',
};

const en: Dict = {
  appName: 'Item Finder',
  appSubtitle: 'Warehouse Locator & Inventory',
  navQuick: 'Quick Entry',
  navSearch: 'Search',
  navLists: 'Lists & Print',
  navAlerts: 'Alerts',
  navSettings: 'Admin',
  onlineSynced: 'Synced',
  syncing: 'Syncing',
  offlineLocal: 'Offline',
  pendingCount: 'Pending sync',
  signInTitle: 'Sign in to Item Finder',
  signInDesc: 'Sign in with an authorized account to access warehouse records.',
  email: 'Email',
  password: 'Password',
  signInBtn: 'Sign In',
  signInGoogle: 'Continue with Google',
  forgotPassword: 'Forgot password',
  resetSent: 'Password reset link sent to your email',
  offlineContinue: 'Continue with local cache',
  unauthorizedTitle: 'Access Restricted',
  unauthorizedDesc: 'This account is not activated yet. Share this UID for activation:',
  signOut: 'Sign Out',
  roleAdmin: 'Admin',
  roleStaff: 'Staff',
  modeCompany: 'Company & Skip/Shelf',
  modeCompanyShort: 'Company Only',
  modeItemLoc: 'Item & Location',
  modeItemLocShort: 'Item + Spot',
  modeFull: 'Full Details',
  modeFullShort: 'Full Info',
  warehouse: 'Warehouse',
  locationType: 'Location Type',
  skip: 'Skip',
  shelf: 'Shelf',
  locationNumber: 'Number',
  locationNumberPlaceholder: 'e.g. 1 or 30',
  lockLocation: 'Keep location after saving',
  locationLocked: 'Location pinned',
  addLocation: 'Add Another Location',
  locations: 'Locations',
  itemName: 'Item Name',
  itemNamePlaceholder: 'e.g. Congestal',
  scientificName: 'Scientific Name',
  scientificNamePlaceholder: 'e.g. Paracetamol',
  company: 'Company',
  companyPlaceholder: 'e.g. Bioactive',
  barcode: 'Barcode',
  barcodePlaceholder: 'Scan or type barcode',
  extraBarcodes: 'Extra Barcodes',
  addBarcode: 'Add Barcode',
  buyPrice: 'Buy Price',
  sellPrice: 'Sell Price',
  currency: 'Currency',
  quantity: 'Quantity',
  expiryDate: 'Expiry Date',
  batch: 'Batch',
  image: 'Photo',
  uploadImage: 'Choose Photo',
  removeImage: 'Remove Photo',
  note: 'Note',
  fieldTogglesTitle: 'Optional Fields',
  save: 'Save Entry',
  saved: 'Saved',
  undo: 'Undo',
  undone: 'Last entry undone',
  cancel: 'Cancel',
  edit: 'Edit',
  delete: 'Delete',
  confirmDelete: 'Are you sure you want to delete this record?',
  move: 'Move',
  moveTo: 'Move to New Location',
  print: 'Print',
  printPreview: 'A4 Print Preview',
  printLabels: 'Barcode Labels',
  exportExcel: 'Export Excel',
  importExcel: 'Import Excel',
  exportBackup: 'Backup JSON',
  importBackup: 'Restore JSON',
  scanCamera: 'Camera Scan',
  stopScan: 'Stop Camera',
  continuousScan: 'Continuous Mode',
  clear: 'Clear',
  selectAll: 'Select All',
  selected: 'selected',
  close: 'Close',
  add: 'Add',
  create: 'Create',
  copy: 'Copy',
  copied: 'Copied',
  apply: 'Apply',
  duplicateTitle: 'Already Recorded Here',
  duplicateDesc: 'This item or company is already logged at the exact same location. Save again?',
  saveAnyway: 'Save Anyway',
  barcodeFoundTitle: 'Item Found',
  barcodeUnknownTitle: 'Unknown Barcode',
  barcodeUnknownDesc: 'This barcode is not in the database yet. Add it now?',
  addWithBarcode: 'Add New Item',
  fillForm: 'Fill Form',
  openItem: 'Open Item',
  scannedLog: 'Scanned Log',
  searchPlaceholder: 'Search item, scientific name, company, barcode, skip or shelf...',
  searchResults: 'Results',
  noResults: 'No matching items',
  noResultsDesc: 'Try a different keyword or add it from Quick Entry.',
  companyOverview: 'Company Overview',
  companyLocations: 'Assigned Locations',
  companyItems: 'Company Items',
  allWarehouses: 'All Warehouses',
  allTypes: 'Skips & Shelves',
  allCompanies: 'All Companies',
  totalItems: 'Items',
  totalLocations: 'Locations',
  totalCompanies: 'Companies',
  groupByCompany: 'By Company',
  groupBySkip: 'By Skip',
  groupByShelf: 'By Shelf',
  groupBySelected: 'Selected',
  rowNo: '#',
  columnsToPrint: 'Columns to Print',
  printTitleLabel: 'Report Title',
  printReportTitle: 'Warehouse Item List',
  labelSize: 'Label Size',
  labelSmall: 'Thermal 50×30mm',
  labelMedium: 'Thermal 70×40mm',
  labelA4Grid: 'A4 Sticker Grid',
  labelTarget: 'Label Type',
  labelItems: 'Item Labels',
  labelSkips: 'Skip Labels',
  labelShelves: 'Shelf Labels',
  copies: 'Copies',
  includeQr: 'Include QR Code',
  page: 'Page',
  date: 'Date',
  recordedBy: 'Recorded By',
  alertsTitle: 'Warehouse Alerts',
  expired: 'Expired',
  expiringSoon: 'Expiring Soon',
  lowStock: 'Low Stock',
  daysLeft: 'days left',
  daysAgo: 'days ago',
  noAlerts: 'No active alerts. Inventory looks healthy.',
  tabStaff: 'Staff',
  tabWarehouses: 'Warehouses',
  tabHistory: 'History',
  tabPrefs: 'Settings',
  tabBackup: 'Backup & Excel',
  businessName: 'Warehouse / Business Name',
  expiryWarnDays: 'Expiry Warning Window (days)',
  lowStockThreshold: 'Low Stock Threshold',
  soundFeedback: 'Confirmation sound',
  vibrateFeedback: 'Mobile haptic vibration',
  theme: 'Appearance',
  themeLight: 'Light',
  themeDark: 'Dark',
  language: 'Language',
  addWarehouse: 'Add Warehouse',
  warehouseName: 'Warehouse Name',
  warehouseCode: 'Code',
  addStaff: 'Add Staff',
  staffName: 'Staff Name',
  staffUsername: 'Username (no @)',
  staffEmail: 'Staff Email',
  staffPassword: 'Password (e.g. 123 or longer)',
  staffUid: 'Firebase UID (optional)',
  canDelete: 'Delete',
  permSearch: 'Search',
  permEntry: 'Entry',
  permEdit: 'Edit / Move',
  permPrint: 'Print & Excel',
  permAlerts: 'Expiry Alerts',
  permHistory: 'Audit History',
  scopeAll: 'All',
  scopeItems: 'Items Only',
  scopeSkips: 'Skips Only',
  scopeShelves: 'Shelves Only',
  scopeCompanies: 'Companies Only',
  showInSearch: 'Show in Search',
  historyEnabledLabel: 'Record Change History (Optional)',
  clearAllHistory: 'Clear All',
  deleteSelected: 'Delete Selected',
  confirmClearHistory: 'Delete all history records?',
  editCompanyLoc: 'Edit Company Location',
  actionItemAdd: 'Item Added',
  actionItemEdit: 'Item Edited',
  actionQtyEdit: 'Quantity Changed',
  actionItemMove: 'Location Moved',
  actionItemDelete: 'Item Deleted',
  actionCompanyAdd: 'Company Added',
  actionCompanyEdit: 'Company Edited',
  actionCompanyDelete: 'Company Deleted',
  presetViewer: 'Search Only',
  presetEntry: 'Entry + Search',
  presetCashier: 'Cashier',
  presetFull: 'Full Role',
  usernameOrEmail: 'Username or Email',
  adminAccessTitle: 'Admin Sign In',
  active: 'Active',
  inactive: 'Disabled',
  adminOnlyNote: 'This section is restricted to the primary Admin email.',
  historyEmpty: 'No history entries yet.',
  backupHint: 'Download a full JSON backup or import/export Excel spreadsheets.',
  importPreviewTitle: 'Excel Import Preview',
  importRowsCount: 'rows ready to import',
  importConfirm: 'Import All',
  installApp: 'Install App',
  iosInstallTitle: 'Install on iPhone / iPad',
  iosInstallDesc: 'Tap the Share button in Safari, then choose Add to Home Screen.',
  recentEntries: 'Recent Entries',
  requiredField: 'This field is required',
};

export const DICTS: Record<Lang, Dict> = { ku, ar, en };

export function getDir(lang: Lang): 'rtl' | 'ltr' {
  return lang === 'en' ? 'ltr' : 'rtl';
}
