/* ==========================================================================
   Hisabat Pro (ayoubi.site/hisaby/)
   - Mirrors kurdtoolserver.github.io/jzdanm RTDB schema (`andam/{uid}`, `casher/{key}`)
   - Default current-month list (1st to last day) + month/range filter + full search
   - PWA Offline Mode: cached profile/history + idempotent offline queue & auto-sync
   - Smart Camera Receipt OCR: Arabic, Kurdish (Arabic script) & English via Tesseract.js
   ========================================================================== */

(function () {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyAMbSkztcgeeNgqpgvKf_VnB9Q4MQKomzk',
    authDomain: 'hisabat-5b935.firebaseapp.com',
    databaseURL: 'https://Hisabat-5b935-default-rtdb.firebaseio.com',
    projectId: 'hisabat-5b935',
    storageBucket: 'hisabat-5b935.appspot.com',
    messagingSenderId: '925180562302',
    appId: '1:925180562302:android:7467c500ade5ab5900c12f',
  };

  const LS_USD_RATE = 'hisaby_usd_rate_v1';
  const LS_SESSION_CACHE = 'hisaby_session_cache_v1';
  const LS_TX_CACHE_PREFIX = 'hisaby_tx_cache_v1_';
  const LS_QUEUE_PREFIX = 'hisaby_offline_queue_v1_';
  const LS_GOALS_PREFIX = 'hisaby_goals_v1_';
  const LS_BUDGET_PREFIX = 'hisaby_budget_v1_';
  const DEFAULT_MONTHLY_BUDGET = 1000000;
  const TESSERACT_CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
  // Optional override: paste a Cloudflare Worker URL or PythonAnywhere URL for static GitHub Pages.
  // When left empty on ayoubi.site, Hisaby connects to your local Termux server started with `starthisaby`!
  const AI_RECEIPT_WORKER_URL = '';
  const TERMUX_LOCAL_AI_URL = 'http://127.0.0.1:8787/api/scan-receipt';

  function isStaticGhPagesHost() {
    const h = window.location.hostname || '';
    return h === 'ayoubi.site' || h === 'www.ayoubi.site' || h.endsWith('.github.io');
  }

  function getScanApiUrl() {
    if (isStaticGhPagesHost()) {
      return AI_RECEIPT_WORKER_URL || TERMUX_LOCAL_AI_URL;
    }
    return '/api/scan-receipt';
  }

  // Crisp inline SVG icon library (zero emojis anywhere in the web UI)
  const SVG_ICONS = {
    wallet:
      '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>',
    car:
      '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2-4H8L6 10l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
    home:
      '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/><path d="M9 21v-6h6v6"/></svg>',
    plane:
      '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    phone:
      '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    gem:
      '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>',
    shield:
      '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    history:
      '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
    edit:
      '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
    close:
      '<svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    check:
      '<svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    alert:
      '<svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    sparkles:
      '<svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    cpu:
      '<svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>',
    award:
      '<svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    trendUp:
      '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    trendDown:
      '<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>',
    trash:
      '<svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    lock:
      '<svg class="ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  };

  const LEGACY_ICON_MAP = {
    '💰': 'wallet',
    '🚗': 'car',
    '🏠': 'home',
    '✈️': 'plane',
    '✈': 'plane',
    '📱': 'phone',
    '💍': 'gem',
    '🛡️': 'shield',
    '🛡': 'shield',
  };

  function resolveGoalIconKey(raw) {
    if (!raw) return 'wallet';
    if (SVG_ICONS[raw]) return raw;
    return LEGACY_ICON_MAP[String(raw).trim()] || 'wallet';
  }

  function renderGoalIcon(raw) {
    return SVG_ICONS[resolveGoalIconKey(raw)] || SVG_ICONS.wallet;
  }

  // Isolated named app instance prevents conflicts if embedded alongside another Firebase app
  const app =
    firebase.apps.find((a) => a.name === 'hisabyProApp') ||
    firebase.initializeApp(FIREBASE_CONFIG, 'hisabyProApp');
  const auth = app.auth();
  const db = app.database();

  // DOM refs
  const bootScreen = document.getElementById('boot_screen');
  const loginScreen = document.getElementById('login_screen');
  const pinScreen = document.getElementById('pin_screen');
  const mainScreen = document.getElementById('main_screen');

  const loginForm = document.getElementById('login_form');
  const logEmail = document.getElementById('log_email');
  const logPass = document.getElementById('log_pass');
  const loginBtn = document.getElementById('login_btn');

  const pinForm = document.getElementById('pin_form');
  const pinInput = document.getElementById('pin_input');
  const pinBtn = document.getElementById('pin_btn');
  const pinSubtitle = document.getElementById('pin_subtitle');
  const pinLogoutBtn = document.getElementById('pin_logout_btn');

  const userNameEl = document.getElementById('user_name');
  const refreshPricesBtn = document.getElementById('refresh_prices_btn');
  const priceMenuToggle = document.getElementById('price_menu_toggle');
  const priceMenu = document.getElementById('price_menu');
  const trendIcon = document.getElementById('trend_icon');
  const topPriceDisplay = document.getElementById('top_price_display');
  const logoutBtn = document.getElementById('logout_btn');

  const menuOunce = document.getElementById('menu_ounce');
  const menuSilver = document.getElementById('menu_silver');
  const m24Val = document.getElementById('m24_val');
  const m24UsdEl = document.getElementById('m24_usd');
  const m22Val = document.getElementById('m22_val');
  const m22UsdEl = document.getElementById('m22_usd');
  const m21Val = document.getElementById('m21_val');
  const m21UsdEl = document.getElementById('m21_usd');
  const m18Val = document.getElementById('m18_val');
  const m18UsdEl = document.getElementById('m18_usd');
  const m14Val = document.getElementById('m14_val');
  const m14UsdEl = document.getElementById('m14_usd');
  const m12Val = document.getElementById('m12_val');
  const m12UsdEl = document.getElementById('m12_usd');
  const m9Val = document.getElementById('m9_val');
  const m9UsdEl = document.getElementById('m9_usd');
  const msilverVal = document.getElementById('msilver_val');
  const msilverUsdEl = document.getElementById('msilver_usd');
  const kiloGoldVal = document.getElementById('kilo_gold_val');
  const kiloSilverVal = document.getElementById('kilo_silver_val');
  const priceSourceLabel = document.getElementById('price_source_label');
  const copyTelegramBtn = document.getElementById('copy_telegram_btn');
  const pwaInstallBtn = document.getElementById('pwa_install_btn');

  const syncBanner = document.getElementById('sync_banner');
  const syncBannerText = document.getElementById('sync_banner_text');
  const syncRetryBtn = document.getElementById('sync_retry_btn');

  const balanceEl = document.getElementById('balance');
  const usdRateInput = document.getElementById('web_usd_rate');
  const searchBox = document.getElementById('search_box');
  const clearSearchBtn = document.getElementById('clear_search_btn');
  const filterMonthBtn = document.getElementById('filter_month_btn');
  const filterDateBtn = document.getElementById('filter_date_btn');
  const filterAllBtn = document.getElementById('filter_all_btn');
  const dateFilterPanel = document.getElementById('date_filter_panel');
  const filterMonthInput = document.getElementById('filter_month_input');
  const filterFromDate = document.getElementById('filter_from_date');
  const filterToDate = document.getElementById('filter_to_date');
  const filterStatusLabel = document.getElementById('filter_status_label');
  const txCountBadge = document.getElementById('tx_count_badge');
  const sumAddVal = document.getElementById('sum_add_val');
  const sumSubVal = document.getElementById('sum_sub_val');
  const txListEl = document.getElementById('transaction_list');

  const inpAmt = document.getElementById('inp_amt');
  const inpCli = document.getElementById('inp_cli');
  const inpNote = document.getElementById('inp_note');
  const scanReceiptBtn = document.getElementById('scan_receipt_btn');
  const btnAdd = document.getElementById('btn_add');
  const btnWithdraw = document.getElementById('btn_withdraw');
  const openReportBtn = document.getElementById('open_report_btn');
  const toastRoot = document.getElementById('toast_root');

  // Edit / Delete Transaction Modal refs
  const editTxModal = document.getElementById('edit_tx_modal');
  const editTxClose = document.getElementById('edit_tx_close');
  const editTxCancel = document.getElementById('edit_tx_cancel');
  const editTxSave = document.getElementById('edit_tx_save');
  const editTxTypeExpense = document.getElementById('edit_tx_type_expense');
  const editTxTypeIncome = document.getElementById('edit_tx_type_income');
  const editTxAmount = document.getElementById('edit_tx_amount');
  const editTxName = document.getElementById('edit_tx_name');
  const editTxNote = document.getElementById('edit_tx_note');
  const editTxDate = document.getElementById('edit_tx_date');
  const editTxTime = document.getElementById('edit_tx_time');
  const editTxSavingsNote = document.getElementById('edit_tx_savings_note');

  const deleteTxModal = document.getElementById('delete_tx_modal');
  const deleteTxClose = document.getElementById('delete_tx_close');
  const deleteTxCancel = document.getElementById('delete_tx_cancel');
  const deleteTxConfirm = document.getElementById('delete_tx_confirm');
  const deleteTxSummary = document.getElementById('delete_tx_summary');
  const deleteTxBalanceNote = document.getElementById('delete_tx_balance_note');
  const deleteTxSavingsNote = document.getElementById('delete_tx_savings_note');

  // Branded PDF Report Modal refs
  const reportModal = document.getElementById('report_modal');
  const reportModalClose = document.getElementById('report_modal_close');
  const reportCustomDates = document.getElementById('report_custom_dates');
  const reportMonthInput = document.getElementById('report_month_input');
  const reportFromDate = document.getElementById('report_from_date');
  const reportToDate = document.getElementById('report_to_date');
  const reportTitleInput = document.getElementById('report_title_input');
  const reportIncludeBalance = document.getElementById('report_include_balance');
  const reportPreviewContent = document.getElementById('report_preview_content');
  const reportDownloadPdfBtn = document.getElementById('report_download_pdf_btn');
  const reportPdfBtnLabel = document.getElementById('report_pdf_btn_label');
  const reportPrintPdfBtn = document.getElementById('report_print_pdf_btn');
  const reportDownloadHtmlBtn = document.getElementById('report_download_html_btn');
  const printReportRoot = document.getElementById('print_report_root');

  // Receipt AI Vision & OCR Modal refs
  const receiptCameraInput = document.getElementById('receipt_camera_input');
  const receiptGalleryInput = document.getElementById('receipt_gallery_input');
  const receiptModal = document.getElementById('receipt_modal');
  const receiptModalClose = document.getElementById('receipt_modal_close');
  const ocrPickView = document.getElementById('ocr_pick_view');
  const ocrLoadingView = document.getElementById('ocr_loading_view');
  const ocrErrorView = document.getElementById('ocr_error_view');
  const ocrResultView = document.getElementById('ocr_result_view');
  const ocrOpenCameraBtn = document.getElementById('ocr_open_camera_btn');
  const ocrOpenGalleryBtn = document.getElementById('ocr_open_gallery_btn');
  const ocrPreviewImg = document.getElementById('ocr_preview_img');
  const ocrProgressFill = document.getElementById('ocr_progress_fill');
  const ocrProgressText = document.getElementById('ocr_progress_text');
  const ocrErrorTitle = document.getElementById('ocr_error_title');
  const ocrErrorMsg = document.getElementById('ocr_error_msg');
  const ocrRetryAiBtn = document.getElementById('ocr_retry_ai_btn');
  const ocrLocalFallbackBtn = document.getElementById('ocr_local_fallback_btn');
  const ocrErrorRescanBtn = document.getElementById('ocr_error_rescan_btn');
  const ocrEnginePill = document.getElementById('ocr_engine_pill');
  const ocrConfidenceText = document.getElementById('ocr_confidence_text');
  const ocrNotReceiptWarn = document.getElementById('ocr_not_receipt_warn');
  const ocrCurrencyWarn = document.getElementById('ocr_currency_warn');
  const ocrMathBanner = document.getElementById('ocr_math_banner');
  const ocrMathBannerText = document.getElementById('ocr_math_banner_text');
  const ocrUseCalcBtn = document.getElementById('ocr_use_calc_btn');
  const ocrStoreInput = document.getElementById('ocr_store_input');
  const ocrDateInput = document.getElementById('ocr_date_input');
  const ocrTotalInput = document.getElementById('ocr_total_input');
  const ocrDiscountInput = document.getElementById('ocr_discount_input');
  const ocrTaxInput = document.getElementById('ocr_tax_input');
  const ocrItemsCount = document.getElementById('ocr_items_count');
  const ocrLayoutTag = document.getElementById('ocr_layout_tag');
  const ocrAddItemBtn = document.getElementById('ocr_add_item_btn');
  const ocrItemsEditor = document.getElementById('ocr_items_editor');
  const ocrItemsSumVal = document.getElementById('ocr_items_sum_val');
  const ocrAiNote = document.getElementById('ocr_ai_note');
  const ocrRawDetails = document.getElementById('ocr_raw_details');
  const ocrRawText = document.getElementById('ocr_raw_text');
  const ocrFillOnlyBtn = document.getElementById('ocr_fill_only_btn');
  const ocrSaveExpenseBtn = document.getElementById('ocr_save_expense_btn');
  const ocrRescanBtn = document.getElementById('ocr_rescan_btn');

  // iOS Install Guide refs
  const iosInstallModal = document.getElementById('ios_install_modal');
  const iosModalClose = document.getElementById('ios_modal_close');
  const iosModalOk = document.getElementById('ios_modal_ok');

  // View Switcher, Savings Jars & Spending Guardian refs
  const tabWalletBtn = document.getElementById('tab_wallet_btn');
  const tabSavingsBtn = document.getElementById('tab_savings_btn');
  const walletView = document.getElementById('wallet_view');
  const savingsView = document.getElementById('savings_view');
  const bottomDock = document.getElementById('bottom_dock');
  const quickSavingsJump = document.getElementById('quick_savings_jump');
  const cardSavingsTotal = document.getElementById('card_savings_total');
  const walletBudgetAlert = document.getElementById('wallet_budget_alert');
  const walletBudgetAlertText = document.getElementById('wallet_budget_alert_text');

  const netWorthVal = document.getElementById('net_worth_val');
  const lockedSavingsVal = document.getElementById('locked_savings_val');
  const guardianStatusText = document.getElementById('guardian_status_text');
  const editBudgetBtn = document.getElementById('edit_budget_btn');
  const budgetFill = document.getElementById('budget_fill');
  const budgetSpentLabel = document.getElementById('budget_spent_label');
  const budgetPctLabel = document.getElementById('budget_pct_label');
  const gmTodayVal = document.getElementById('gm_today_val');
  const gmAvgVal = document.getElementById('gm_avg_val');
  const gmLeftVal = document.getElementById('gm_left_val');
  const gmBiggestExpense = document.getElementById('gm_biggest_expense');
  const newGoalBtn = document.getElementById('new_goal_btn');
  const savingsGoalsList = document.getElementById('savings_goals_list');

  // Goal Create/Edit Modal
  const goalModal = document.getElementById('goal_modal');
  const goalModalTitle = document.getElementById('goal_modal_title');
  const goalModalClose = document.getElementById('goal_modal_close');
  const goalForm = document.getElementById('goal_form');
  const goalIconPicker = document.getElementById('goal_icon_picker');
  const goalNameInput = document.getElementById('goal_name_input');
  const goalTargetInput = document.getElementById('goal_target_input');
  const goalTargetDateInput = document.getElementById('goal_target_date_input');
  const goalLockedInput = document.getElementById('goal_locked_input');
  const goalDeleteBtn = document.getElementById('goal_delete_btn');

  // Smart Saving Rule & Spending Insights refs
  const saveRuleSub = document.getElementById('save_rule_sub');
  const ruleTargetVal = document.getElementById('rule_target_val');
  const ruleSavedVal = document.getElementById('rule_saved_val');
  const ruleQuickTransferBtn = document.getElementById('rule_quick_transfer_btn');
  const ruleTransferLabel = document.getElementById('rule_transfer_label');
  const insightsMomText = document.getElementById('insights_mom_text');
  const insightsMomBadge = document.getElementById('insights_mom_badge');
  const insightsTopList = document.getElementById('insights_top_list');
  const savingsRuleCard = document.getElementById('savings_rule_card');

  // Goal Deposit / Transfer / Return Modal
  const goalTxModal = document.getElementById('goal_tx_modal');
  const goalTxTitle = document.getElementById('goal_tx_title');
  const goalTxClose = document.getElementById('goal_tx_close');
  const goalTxModeHint = document.getElementById('goal_tx_mode_hint');
  const goalTxAmount = document.getElementById('goal_tx_amount');
  const goalTxNote = document.getElementById('goal_tx_note');
  const goalTxPreviewFill = document.getElementById('goal_tx_preview_fill');
  const goalTxPreviewText = document.getElementById('goal_tx_preview_text');
  const goalTxSubmitBtn = document.getElementById('goal_tx_submit_btn');

  // Budget Modal
  const budgetModal = document.getElementById('budget_modal');
  const budgetModalClose = document.getElementById('budget_modal_close');
  const budgetLimitInput = document.getElementById('budget_limit_input');
  const budgetSaveBtn = document.getElementById('budget_save_btn');

  // State
  let currentUid = null;
  let correctPinHash = '';
  let pinLoaded = false;
  let serverBalance = 0;
  let syncedTransactions = [];
  let offlineQueue = [];
  let currentOunce = 0;
  let lastOunce = 0;
  let currentSilverOunce = 0;
  let priceIntervalId = null;
  let syncIntervalId = null;
  let goldWs = null;
  let goldWsReconnectTimer = null;
  let goldWsRetryDelay = 1500;
  let goldWsActive = false;
  let goldWsIntentionalClose = false;
  let lastSpotXau = 0;
  let lastPaxgPrice = 0;
  let paxgToSpotBasis = null;
  let lastPriceRenderTs = 0;
  let priceRenderTimer = null;
  const TREND_THRESHOLD_USD = 2.0;
  let priceTrendAnchor = 0;
  let priceTrendDir = 'flat';
  let priceFlashTimer = null;
  let activeAndamRef = null;

  // Super Admin & Dynamic App Config State
  const ADMIN_EMAIL = 'tafteshok@gmail.com';
  const APP_VERSION_TAG = 'v18';
  function isAdminUser(user) {
    const u = user || (auth && auth.currentUser);
    return Boolean(u && u.email && String(u.email).trim().toLowerCase() === ADMIN_EMAIL);
  }
  function safeHttpUrl(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    try {
      const parsed = new URL(s);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href;
      }
    } catch (_) {}
    return '';
  }
  let myBlocked = false;
  let myBlockReason = '';
  let myTransferFrozen = false;
  let mySessionStartedAt = Date.now();
  let appConfig = {
    registrationEnabled: true,
    hideSignup: false,
    maintenanceMode: false,
    maintenanceMessage: 'ئەپەکە بە کاتی لە دۆخی صیانەدایە. تکایە دواتر تاقیبکەرەوە.',
    announcementEnabled: false,
    announcementTitle: '',
    announcementText: '',
    announcementLink: '',
    transfersEnabled: true,
    minTransferIqd: 1000,
    maxTransferIqd: 10000000,
    welcomeBonusIqd: 0,
    defaultUsdRate: 168600,
    minVersion: '',
    updateMessage: '',
    updateLink: '',
  };
  let appConfigRef = null;
  let blockedScreenEl = document.getElementById('blocked_screen');
  let activeCasherRef = null;
  let isSaving = false;
  let isSyncing = false;
  let filterMode = 'current'; // 'current' | 'date' | 'all'
  let deferredInstallPrompt = null;
  let tesseractLoadPromise = null;
  let isScanning = false;
  let lastReceiptFile = null;
  let ocrItemsState = [];
  let ocrCurrentCurrency = 'IQD';
  let ocrCalculatedTotal = 0;
  let activeView = 'wallet'; // 'wallet' | 'savings'
  let savingsGoals = [];
  let monthlyBudget = DEFAULT_MONTHLY_BUDGET;
  let editingGoalId = null;
  let selectedGoalIcon = 'wallet';
  let pendingDeleteGoalId = null;
  let txGoalId = null;
  let txGoalMode = 'wallet'; // 'wallet' | 'cash' | 'return'
  let expandedGoalLogs = new Set();
  let lastGoalAnim = null;
  let editingTxKey = null;
  let editingTxIsPending = false;
  let editingTxType = 'سحب';
  let deletingTxKey = null;
  let deletingTxIsPending = false;
  let isMutatingTx = false;
  let reportPeriod = 'month'; // 'today' | 'month' | 'custom' | 'all'
  let reportType = 'expense'; // 'expense' | 'income' | 'both'
  const LS_LANG_KEY = 'hisaby_lang';
  const LS_SAVE_PCT_PREFIX = 'hisaby_save_pct_';
  let currentLang = 'ckb';
  let saveRulePct = 15;
  let lastSuggestedSaveAmt = 0;
  let pdfLibsPromise = null;

  // Restore last USD rate with Iraqi banking comma formatting
  try {
    const savedRate = parseMoney(localStorage.getItem(LS_USD_RATE));
    if (savedRate > 0) {
      usdRateInput.value = formatMoney(savedRate);
    }
  } catch (_) {}

  // ---------- Utility Helpers ----------
  function showToast(message, type) {
    const el = document.createElement('div');
    el.className = 'toast-item' + (type ? ' ' + type : '');
    el.textContent = message;
    toastRoot.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function normalizeDigits(str) {
    return String(str == null ? '' : str)
      .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  }

  // ---------- Iraqi Banking Money Formatting (1,000 | 10,000 | 100,000 | 1,000,000) ----------
  function formatMoney(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return '0';
    return Math.round(num).toLocaleString('en-US');
  }

  function formatMoneyExact(value) {
    const num = Math.round((Number(value) || 0) * 100) / 100;
    if (!Number.isFinite(num)) return '0';
    return Number.isInteger(num)
      ? num.toLocaleString('en-US')
      : num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatIqd(value) {
    return formatMoney(value) + ' IQD';
  }

  function parseMoney(raw) {
    const clean = normalizeDigits(String(raw == null ? '' : raw))
      .replace(/[,\s٬٫_]/g, '')
      .replace(/[^\d.\-]/g, '');
    if (!clean || clean === '-' || clean === '.') return 0;
    const n = Number(clean);
    return Number.isFinite(n) ? n : 0;
  }

  function formatMoneyInputStr(raw) {
    const norm = normalizeDigits(String(raw == null ? '' : raw));
    const hasDot = norm.includes('.');
    const stripped = norm.replace(/[^\d.]/g, '');
    if (!stripped) return '';
    if (hasDot) {
      const parts = stripped.split('.');
      const intPart = (parts[0] || '').replace(/^0+(?=\d)/, '');
      const decPart = parts.slice(1).join('').slice(0, 2);
      const formattedInt = intPart ? Number(intPart).toLocaleString('en-US') : '0';
      return formattedInt + '.' + decPart;
    }
    const digitsOnly = stripped.replace(/^0+(?=\d)/, '');
    if (!digitsOnly) return '';
    return digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function setMoneyInputValue(el, numVal) {
    if (!el) return;
    const n = Number(numVal);
    el.value = Number.isFinite(n) && n > 0 ? formatMoney(n) : '';
  }

  function attachMoneyInput(el, onChange) {
    if (!el || el.dataset.moneyBound === '1') return;
    el.dataset.moneyBound = '1';
    el.addEventListener('input', () => {
      const prev = el.value;
      const selEnd = typeof el.selectionStart === 'number' ? el.selectionStart : prev.length;
      const digitsBeforeCursor = normalizeDigits(prev.slice(0, selEnd)).replace(/[^\d.]/g, '').length;
      const next = formatMoneyInputStr(prev);
      if (next !== prev) {
        el.value = next;
        let seen = 0;
        let newPos = next.length;
        for (let i = 0; i < next.length; i++) {
          if (/[\d.]/.test(next[i])) seen++;
          if (seen >= digitsBeforeCursor) {
            newPos = i + 1;
            break;
          }
        }
        if (digitsBeforeCursor === 0) newPos = 0;
        try { el.setSelectionRange(newPos, newPos); } catch (_) {}
      }
      if (typeof onChange === 'function') onChange();
    });
  }

  function normalizeTransferCode(raw) {
    return normalizeDigits(String(raw == null ? '' : raw)).replace(/\D/g, '').slice(0, 12);
  }

  function formatTransferCode(code) {
    const d = normalizeTransferCode(code);
    if (!d) return '—';
    return d.replace(/(\d{4})(?=\d)/g, '$1 ');
  }

  function isBalanceHidden() {
    try { return localStorage.getItem('hisaby_hide_balance_v1') === '1'; } catch (_) { return false; }
  }

  function withTimeout(promise, ms) {
    let timer;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), ms);
      }),
    ]).finally(() => clearTimeout(timer));
  }

  // Deterministic lightweight hash so raw 4-digit PIN is not saved plaintext in localStorage
  function hashPinSync(pin, uid) {
    const s = 'hisaby_pin_salt_v1:' + String(uid || '') + ':' + String(pin || '');
    let h1 = 0xdeadbeef ^ s.length;
    let h2 = 0x41c6ce57 ^ s.length;
    for (let i = 0; i < s.length; i++) {
      const ch = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  function readJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function getSessionCache() {
    return readJsonStorage(LS_SESSION_CACHE, null);
  }

  function saveSessionCache(patch) {
    const prev = getSessionCache() || {};
    writeJsonStorage(LS_SESSION_CACHE, Object.assign({}, prev, patch, { updatedAt: Date.now() }));
  }

  function loadLocalTxCache(uid) {
    if (!uid) return [];
    const data = readJsonStorage(LS_TX_CACHE_PREFIX + uid, []);
    return Array.isArray(data) ? data : [];
  }

  function saveLocalTxCache(uid, list) {
    if (!uid) return;
    writeJsonStorage(LS_TX_CACHE_PREFIX + uid, list);
  }

  function loadOfflineQueue(uid) {
    if (!uid) return [];
    const data = readJsonStorage(LS_QUEUE_PREFIX + uid, []);
    return Array.isArray(data) ? data : [];
  }

  function saveOfflineQueue(uid, list) {
    if (!uid) return;
    writeJsonStorage(LS_QUEUE_PREFIX + uid, list);
  }

  function showScreen(target) {
    bootScreen.classList.add('hidden');
    loginScreen.classList.add('hidden');
    pinScreen.classList.add('hidden');
    mainScreen.classList.add('hidden');
    if (blockedScreenEl) blockedScreenEl.classList.add('hidden');
    if (target) target.classList.remove('hidden');
  }

  function detachDbListeners() {
    if (activeAndamRef) {
      activeAndamRef.off();
      activeAndamRef = null;
    }
    if (activeCasherRef) {
      activeCasherRef.off();
      activeCasherRef = null;
    }
  }

  function stopPolling() {
    if (priceIntervalId !== null) {
      clearInterval(priceIntervalId);
      priceIntervalId = null;
    }
    if (syncIntervalId !== null) {
      clearInterval(syncIntervalId);
      syncIntervalId = null;
    }
    disconnectGoldStream();
  }

  function startPolling() {
    stopPolling();
    if (navigator.onLine) {
      fetchPrices();
      connectGoldStream();
      syncOfflineQueue();
    }
    priceIntervalId = setInterval(() => {
      if (navigator.onLine) fetchPrices();
    }, 20000);
    syncIntervalId = setInterval(() => {
      if (navigator.onLine && offlineQueue.length > 0) {
        syncOfflineQueue();
      }
    }, 15000);
  }

  // ---------- Offline Banner & Optimistic Balance ----------
  function getEffectiveBalance() {
    let delta = 0;
    offlineQueue.forEach((item) => {
      const amt = Number(item.para) || 0;
      delta += item.color === 'مضاف' ? amt : -amt;
    });
    return serverBalance + delta;
  }

  function getTotalLockedSavings() {
    return savingsGoals.reduce((sum, g) => sum + (Number(g.saved) || 0), 0);
  }

  function updateBalanceDisplay() {
    const spendable = getEffectiveBalance();
    const locked = getTotalLockedSavings();
    const hidden = isBalanceHidden();
    balanceEl.textContent = hidden ? '•••••• IQD' : formatIqd(spendable);
    cardSavingsTotal.textContent = hidden ? '•••• IQD' : formatIqd(locked);
    lockedSavingsVal.textContent = hidden ? '•••••• IQD' : formatIqd(locked);
    netWorthVal.textContent = hidden ? '•••••• IQD' : formatIqd(spendable + locked);
    const privacyLabel = document.getElementById('menu_privacy_label');
    if (privacyLabel) {
      privacyLabel.textContent = hidden ? t('menuShowBal') : t('menuHideBal');
    }
    const setHideChk = document.getElementById('set_hide_balance');
    if (setHideChk) setHideChk.checked = hidden;
  }

  function updateSyncBanner() {
    const isOnline = navigator.onLine;
    const pendingCount = offlineQueue.length;

    syncBanner.classList.remove('hidden', 'syncing');
    syncRetryBtn.classList.add('hidden');

    if (isSyncing) {
      syncBanner.classList.add('syncing');
      syncBannerText.textContent =
        'خەریکی ناردنی ' + pendingCount + ' مامەڵەیە بۆ Firebase...';
      return;
    }

    if (!isOnline && pendingCount > 0) {
      syncBannerText.textContent =
        'دۆخی ئۆفڵاین — ' + pendingCount + ' مامەڵە لەم مۆبایلە پاشەکەوتکراون و کە ئینتەرنێت هاتەوە خۆکارانە دەنێردرێن.';
      return;
    }

    if (!isOnline) {
      syncBannerText.textContent =
        'دۆخی ئۆفڵاین — هەر مامەڵەیەک تۆمار بکەیت لەم مۆبایلە خەزن دەبێت تا ئینتەرنێت دەگەڕێتەوە.';
      return;
    }

    if (pendingCount > 0) {
      syncBannerText.textContent =
        pendingCount + ' مامەڵە چاوەڕێی ناردنن بۆ Firebase.';
      syncRetryBtn.classList.remove('hidden');
      return;
    }

    syncBanner.classList.add('hidden');
  }

  // ---------- Sync Offline Queue to Firebase ----------
  async function syncOfflineQueue(showFeedback) {
    if (!currentUid || isSyncing || !navigator.onLine || offlineQueue.length === 0) {
      updateSyncBanner();
      return;
    }

    isSyncing = true;
    updateSyncBanner();

    let syncedCount = 0;
    const snapshotQueue = offlineQueue.slice();

    for (const item of snapshotQueue) {
      if (!navigator.onLine) break;
      try {
        const recordRef = db.ref('casher/' + item.key);
        const existingSnap = await withTimeout(recordRef.once('value'), 6000);

        if (!existingSnap.exists()) {
          await withTimeout(
            recordRef.set({
              name: item.name,
              para: String(item.para),
              wasf: item.wasf || '',
              tarex: item.tarex,
              color: item.color,
              uid: currentUid,
              key: item.key,
            }),
            6000
          );

          const rawAmt = Number(item.para) || 0;
          await withTimeout(
            db.ref('andam/' + currentUid + '/para').transaction((curr) => {
              const currentVal = Number(curr) || 0;
              return item.color === 'مضاف' ? currentVal + rawAmt : currentVal - rawAmt;
            }),
            6000
          );
        }

        // Remove synced item immediately so interrupted syncs never double-apply
        offlineQueue = offlineQueue.filter((q) => q.key !== item.key);
        saveOfflineQueue(currentUid, offlineQueue);
        syncedCount++;
      } catch (_) {
        // Network dropped mid-sync; stop and retry automatically later
        break;
      }
    }

    isSyncing = false;
    updateBalanceDisplay();
    updateSyncBanner();
    applySearchFilter();

    if (syncedCount > 0) {
      showToast(syncedCount + ' مامەڵەی ئۆفڵاین نێردرایە Firebase', 'success');
    } else if (showFeedback && offlineQueue.length > 0) {
      showToast('هێشتا پەیوەندی بە Firebase جێگیر نییە', 'error');
    }
  }

  // ---------- Live Gold & Silver Prices ----------
  function togglePriceMenu(forceState) {
    const willOpen =
      typeof forceState === 'boolean' ? forceState : !priceMenu.classList.contains('active');
    priceMenu.classList.toggle('active', willOpen);
    priceMenuToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  let priceFeedSource = '';
  let spotFeedLabel = 'XAU / XAG Live Spot';

  function scheduleLivePriceRender(forceImmediate) {
    const now = Date.now();
    const minIntervalMs = 180;
    const run = () => {
      priceRenderTimer = null;
      lastPriceRenderTs = Date.now();
      calculateAllPrices();
      updateTrend(false);
    };
    if (forceImmediate || now - lastPriceRenderTs >= minIntervalMs) {
      if (priceRenderTimer) {
        clearTimeout(priceRenderTimer);
        priceRenderTimer = null;
      }
      run();
      return;
    }
    if (!priceRenderTimer) {
      priceRenderTimer = setTimeout(run, Math.max(40, minIntervalMs - (now - lastPriceRenderTs)));
    }
  }

  function disconnectGoldStream() {
    goldWsIntentionalClose = true;
    goldWsActive = false;
    if (goldWsReconnectTimer) {
      clearTimeout(goldWsReconnectTimer);
      goldWsReconnectTimer = null;
    }
    if (priceRenderTimer) {
      clearTimeout(priceRenderTimer);
      priceRenderTimer = null;
    }
    if (priceFlashTimer) {
      clearTimeout(priceFlashTimer);
      priceFlashTimer = null;
    }
    if (goldWs) {
      try {
        goldWs.onopen = null;
        goldWs.onmessage = null;
        goldWs.onerror = null;
        goldWs.onclose = null;
        goldWs.close();
      } catch (_) {}
      goldWs = null;
    }
  }

  function connectGoldStream() {
    if (!navigator.onLine || document.hidden || !currentUid) return;
    if (goldWs && (goldWs.readyState === WebSocket.OPEN || goldWs.readyState === WebSocket.CONNECTING)) {
      return;
    }
    goldWsIntentionalClose = false;
    if (goldWsReconnectTimer) {
      clearTimeout(goldWsReconnectTimer);
      goldWsReconnectTimer = null;
    }
    try {
      // Exact zero-key real-time WebSocket source used in NoteTrade (/trading/)
      const ws = new WebSocket('wss://stream.binance.com:9443/stream?streams=paxgusdt@miniTicker');
      goldWs = ws;

      ws.onopen = () => {
        if (goldWs !== ws) return;
        goldWsActive = true;
        goldWsRetryDelay = 1500;
        if (!spotFeedLabel.startsWith('Yahoo')) {
          priceFeedSource = 'Live WS · XAU Spot';
        }
        if (priceSourceLabel) {
          priceSourceLabel.textContent = priceFeedSource || 'Live WS · XAU Spot';
          priceSourceLabel.classList.add('ws-live');
        }
      };

      ws.onmessage = (event) => {
        if (goldWs !== ws) return;
        try {
          const msg = JSON.parse(event.data);
          const payload = msg && (msg.data || msg);
          const paxg = Number(payload && payload.c);
          if (!Number.isFinite(paxg) || paxg <= 0) return;

          lastPaxgPrice = paxg;
          // Anchor PAXG stream to exact live XAU spot so mithqal & kilo remain 100% accurate
          if (lastSpotXau > 0 && paxgToSpotBasis === null) {
            const rawBasis = lastSpotXau - paxg;
            if (Math.abs(rawBasis) <= 150) {
              paxgToSpotBasis = rawBasis;
            }
          }
          const calibrated = paxgToSpotBasis !== null ? paxg + paxgToSpotBasis : paxg;
          if (calibrated === currentOunce) return;

          lastOunce = currentOunce;
          currentOunce = calibrated;
          if (!spotFeedLabel.startsWith('Yahoo')) {
            priceFeedSource = 'Live WS · XAU Spot';
          } else {
            priceFeedSource = spotFeedLabel;
          }
          scheduleLivePriceRender(false);
        } catch (_) {}
      };

      ws.onerror = () => {
        // onclose handles reconnect backoff cleanly
      };

      ws.onclose = () => {
        if (goldWs !== ws) return;
        goldWs = null;
        goldWsActive = false;
        if (priceSourceLabel) {
          priceSourceLabel.classList.remove('ws-live');
          if (spotFeedLabel) priceSourceLabel.textContent = spotFeedLabel;
        }
        if (goldWsIntentionalClose || !navigator.onLine || document.hidden || !currentUid) return;
        const delay = goldWsRetryDelay;
        goldWsRetryDelay = Math.min(25000, Math.round(goldWsRetryDelay * 1.7));
        goldWsReconnectTimer = setTimeout(() => {
          goldWsReconnectTimer = null;
          connectGoldStream();
        }, delay);
      };
    } catch (_) {
      goldWsActive = false;
    }
  }

  async function fetchPrices() {
    if (!navigator.onLine) return;
    refreshPricesBtn.classList.add('spinning');
    try {
      let nextGold = 0;
      let nextSilver = 0;
      let nextSource = '';

      // Primary: live spot XAU/XAG (works directly on static GitHub Pages AND anchors WS to exact spot!)
      try {
        const [gRes, sRes] = await Promise.all([
          fetch('https://api.gold-api.com/price/XAU'),
          fetch('https://api.gold-api.com/price/XAG'),
        ]);
        if (gRes.ok && sRes.ok) {
          const gData = await gRes.json();
          const sData = await sRes.json();
          if (Number(gData.price) > 0) {
            nextGold = Number(gData.price);
            nextSilver = Number(sData.price) || 0;
            nextSource = 'XAU / XAG Live Spot';
          }
        }
      } catch (_) {
        // Fall through to server proxy fallback
      }

      // Fallback: same-origin server proxy (spot first, Yahoo futures fallback)
      if (!nextGold) {
        const proxyRes = await fetch('/api/hisaby/metals');
        if (!proxyRes.ok) throw new Error('price_fetch_failed');
        const pData = await proxyRes.json();
        if (pData && pData.ok && Number(pData.gold) > 0) {
          nextGold = Number(pData.gold);
          nextSilver = Number(pData.silver) || 0;
          nextSource = pData.source === 'yahoo-futures' ? 'Yahoo GC=F / SI=F' : 'XAU / XAG Live Spot';
        }
      }

      if (!Number.isFinite(nextGold) || nextGold <= 0) return;

      lastSpotXau = nextGold;
      spotFeedLabel = nextSource;

      // Calibrate PAXG -> exact XAU spot basis cleanly on every spot refresh
      if (lastPaxgPrice > 0) {
        const rawBasis = nextGold - lastPaxgPrice;
        if (Math.abs(rawBasis) <= 150) {
          paxgToSpotBasis = rawBasis;
        }
      }

      lastOunce = currentOunce;
      if (goldWsActive && lastPaxgPrice > 0 && paxgToSpotBasis !== null) {
        currentOunce = lastPaxgPrice + paxgToSpotBasis;
        priceFeedSource = nextSource.startsWith('Yahoo') ? nextSource : 'Live WS · XAU Spot';
      } else {
        currentOunce = nextGold;
        priceFeedSource = nextSource;
      }

      if (Number.isFinite(nextSilver) && nextSilver > 0) {
        currentSilverOunce = nextSilver;
      }

      scheduleLivePriceRender(true);
    } catch (_) {
      // Silent retry on next tick
    } finally {
      setTimeout(() => refreshPricesBtn.classList.remove('spinning'), 350);
    }
  }

  function fmtUsd2(val) {
    const n = Number(val) || 0;
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function calculateAllPrices() {
    if (currentOunce === 0) return;
    const rawUsd = parseMoney(usdRateInput.value);
    const usd = Number.isFinite(rawUsd) && rawUsd > 0 ? rawUsd : 168600;
    const usdPerOne = usd / 100.0; // e.g. 168,600 -> 1,686 IQD per $1

    // Exact calibrated formula matching reference market app down to the cent & dinar:
    // At XAU spot $3,551.89 & 1 USD = 1,686 IQD -> 24K = $582.00 (981,252 IQD), Kilo Gold = $114,196, Kilo Silver = $1,349
    const TROY_OZ_GRAMS = 31.1034768;
    const OZ_PER_KG = 32.1507466;
    const marketSpreadUsd = priceFeedSource.startsWith('Yahoo') ? 45.54 : 68.55;

    const r2 = (v) => Math.round(v * 100) / 100;
    const m24Usd = r2(((currentOunce + marketSpreadUsd) / TROY_OZ_GRAMS) * 5);
    const m22Usd = r2(m24Usd * (22 / 24));
    const m21Usd = r2(m24Usd * (21 / 24));
    const m18Usd = r2(m24Usd * (18 / 24));
    const m14Usd = r2(m24Usd * 0.58325);
    const m12Usd = r2(m24Usd * (12 / 24));
    const m9Usd = r2(m24Usd * (9 / 24));
    const mSilverUsd = (currentSilverOunce / TROY_OZ_GRAMS) * 5;

    const m24 = m24Usd * usdPerOne;
    const m22 = m22Usd * usdPerOne;
    const m21 = m21Usd * usdPerOne;
    const m18 = m18Usd * usdPerOne;
    const m14 = m14Usd * usdPerOne;
    const m12 = m12Usd * usdPerOne;
    const m9 = m9Usd * usdPerOne;
    const mSilver = mSilverUsd * usdPerOne;

    const kiloGoldUsd = currentOunce * OZ_PER_KG;
    const kiloSilverUsd = currentSilverOunce * OZ_PER_KG;

    topPriceDisplay.textContent = fmtUsd2(currentOunce);
    menuOunce.textContent = fmtUsd2(currentOunce);
    menuSilver.textContent = fmtUsd2(currentSilverOunce);
    if (priceSourceLabel && priceFeedSource) {
      priceSourceLabel.textContent = priceFeedSource;
    }

    m24Val.textContent = formatIqd(m24);
    if (m24UsdEl) m24UsdEl.textContent = fmtUsd2(m24Usd);
    m22Val.textContent = formatIqd(m22);
    if (m22UsdEl) m22UsdEl.textContent = fmtUsd2(m22Usd);
    m21Val.textContent = formatIqd(m21);
    if (m21UsdEl) m21UsdEl.textContent = fmtUsd2(m21Usd);
    m18Val.textContent = formatIqd(m18);
    if (m18UsdEl) m18UsdEl.textContent = fmtUsd2(m18Usd);
    if (m14Val) m14Val.textContent = formatMoney(m14);
    if (m14UsdEl) m14UsdEl.textContent = fmtUsd2(m14Usd);
    if (m12Val) m12Val.textContent = formatMoney(m12);
    if (m12UsdEl) m12UsdEl.textContent = fmtUsd2(m12Usd);
    if (m9Val) m9Val.textContent = formatMoney(m9);
    if (m9UsdEl) m9UsdEl.textContent = fmtUsd2(m9Usd);
    msilverVal.textContent = formatIqd(mSilver);
    if (msilverUsdEl) msilverUsdEl.textContent = fmtUsd2(mSilverUsd);
    if (kiloGoldVal) kiloGoldVal.textContent = '$' + formatMoney(kiloGoldUsd);
    if (kiloSilverVal) kiloSilverVal.textContent = '$' + formatMoney(kiloSilverUsd);
  }

  function applyTrendVisuals(dir, flash) {
    const isUp = dir === 'up';
    const isDown = dir === 'down';

    if (trendIcon) {
      if (isUp) {
        trendIcon.innerHTML = SVG_ICONS.trendUp;
        trendIcon.className = 'trend-icon trend-up';
      } else if (isDown) {
        trendIcon.innerHTML = SVG_ICONS.trendDown;
        trendIcon.className = 'trend-icon trend-down';
      } else {
        trendIcon.className = 'trend-icon';
      }
    }

    if (topPriceDisplay) {
      topPriceDisplay.classList.toggle('price-dir-up', isUp);
      topPriceDisplay.classList.toggle('price-dir-down', isDown);
    }
    if (menuOunce) {
      menuOunce.classList.toggle('price-dir-up', isUp);
      menuOunce.classList.toggle('price-dir-down', isDown);
    }
    if (priceMenuToggle) {
      priceMenuToggle.classList.toggle('price-trigger-up', isUp);
      priceMenuToggle.classList.toggle('price-trigger-down', isDown);
      if (priceTrendAnchor > 0) {
        const diff = currentOunce - priceTrendAnchor;
        const sign = diff >= 0 ? '+$' : '-$';
        priceMenuToggle.title =
          'MT Trend (±$2.00) · Anchor: ' + fmtUsd2(priceTrendAnchor) + ' (' + sign + Math.abs(diff).toFixed(2) + ')';
      }
    }

    if (flash && (isUp || isDown)) {
      const cls = isUp ? 'tick-flash-up' : 'tick-flash-down';
      const targets = [topPriceDisplay, menuOunce].filter(Boolean);
      targets.forEach((el) => {
        el.classList.remove('tick-flash-up', 'tick-flash-down');
        void el.offsetWidth;
        el.classList.add(cls);
      });
      if (priceFlashTimer) clearTimeout(priceFlashTimer);
      priceFlashTimer = setTimeout(() => {
        targets.forEach((el) => el.classList.remove('tick-flash-up', 'tick-flash-down'));
        priceFlashTimer = null;
      }, 650);
    }
  }

  // Smart MetaTrader-style hysteresis: ignore small cent flickers (< $2.00),
  // switch BLUE on >= +$2.00 rise and RED on <= -$2.00 drop from the active anchor.
  function updateTrend(forceVisual) {
    if (!Number.isFinite(currentOunce) || currentOunce <= 0) return;

    if (priceTrendAnchor === 0) {
      priceTrendAnchor = currentOunce;
      priceTrendDir = 'flat';
      applyTrendVisuals('flat', false);
      return;
    }

    const delta = currentOunce - priceTrendAnchor;
    if (delta >= TREND_THRESHOLD_USD) {
      priceTrendDir = 'up';
      priceTrendAnchor = currentOunce;
      applyTrendVisuals('up', true);
    } else if (delta <= -TREND_THRESHOLD_USD) {
      priceTrendDir = 'down';
      priceTrendAnchor = currentOunce;
      applyTrendVisuals('down', true);
    } else if (forceVisual) {
      applyTrendVisuals(priceTrendDir, false);
    } else if (priceMenuToggle && priceTrendAnchor > 0) {
      const sign = delta >= 0 ? '+$' : '-$';
      priceMenuToggle.title =
        'MT Trend (±$2.00) · Anchor: ' + fmtUsd2(priceTrendAnchor) + ' (' + sign + Math.abs(delta).toFixed(2) + ')';
    }
  }

  async function copyPricesForTelegram() {
    const rawUsd = parseMoney(usdRateInput.value);
    const usd = Number.isFinite(rawUsd) && rawUsd > 0 ? rawUsd : 168600;
    const baghdadNow = new Date();
    const dateParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Baghdad',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).formatToParts(baghdadNow);
    const dGet = (t) => (dateParts.find((p) => p.type === t) || {}).value || '';
    const baghdadDate = `${dGet('day')} / ${dGet('month')} / ${dGet('year')}`;
    const baghdadTime = baghdadNow
      .toLocaleString('en-US', {
        timeZone: 'Asia/Baghdad',
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
      })
      .toUpperCase();

    const stripIqd = (el) => String((el && el.textContent) || '0').replace(/\s*IQD\s*/gi, '').trim();
    const usdTxt = (el) => String((el && el.textContent) || '$0.00').trim();
    const karatLine = (icon, label, iqdEl, usdEl) =>
      `${icon} ${label}  ⟵  ${stripIqd(iqdEl)} دینار\n     ${usdTxt(usdEl)} USD`;

    const sep = '━━━━━━━━━━━━━━━━━━━━━━';
    const text =
      `🌟 نوێترین نرخەکانی بازاڕی زێڕ و زیو\n` +
      `📅 ڕێکەوت: ${baghdadDate}  |  ⏰ کات: ${baghdadTime}\n` +
      `${sep}\n\n` +
      `📊 بۆرسەی جیهانی (ئۆنسە)\n` +
      `🔸 زێڕ  ⟵  ${fmtUsd2(currentOunce)}\n` +
      `🔹 زیو  ⟵  ${fmtUsd2(currentSilverOunce)}\n\n` +
      `${sep}\n` +
      `💎 نرخی فرۆشتنی زێڕ (مسقاڵ)\n\n` +
      karatLine('🔸', 'عەیار 24', m24Val, m24UsdEl) + '\n\n' +
      karatLine('🔸', 'عەیار 22', m22Val, m22UsdEl) + '\n\n' +
      karatLine('⭐', 'عەیار 21', m21Val, m21UsdEl) + '\n\n' +
      karatLine('🔸', 'عەیار 18', m18Val, m18UsdEl) + '\n\n' +
      `${sep}\n` +
      `🟣 عەیارە وردەکان (مسقاڵ)\n\n` +
      karatLine('▫️', 'عەیار 14', m14Val, m14UsdEl) + '\n\n' +
      karatLine('▫️', 'عەیار 12', m12Val, m12UsdEl) + '\n\n' +
      karatLine('▫️', 'عەیار 9 ', m9Val, m9UsdEl) + '\n\n' +
      `${sep}\n` +
      `🥈 نرخی مسقاڵی زیو\n` +
      `▫️ مسقاڵی زیو  ⟵  ${stripIqd(msilverVal)} دینار (${usdTxt(msilverUsdEl)})\n\n` +
      `${sep}\n` +
      `⚖️ بەهای کیلۆ لە بۆرسەی جیهانی\n` +
      `📍 کیلۆی زێڕ  ⟵  ${kiloGoldVal ? kiloGoldVal.textContent : '$0'}\n` +
      `📍 کیلۆی زیو  ⟵  ${kiloSilverVal ? kiloSilverVal.textContent : '$0'}\n\n` +
      `${sep}\n` +
      `💵 بەهای 100 دۆلار  ⟵  ${formatMoney(usd)} دینار\n` +
      `${sep}\n` +
      `📢 کەناڵی فەرمی تەلەگرام:\n` +
      `🔗 t.me/zerwzew1`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('fallback');
      }
      showToast('نرخەکان کۆپی بوون!', 'success');
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('نرخەکان کۆپی بوون!', 'success');
      } catch (err) {
        showToast('کۆپیکردن سەرکەوتوو نەبوو', 'error');
      }
      ta.remove();
    }
  }

  // ---------- Date Filtering & Full Search ----------
  function parseItemDate(tarex) {
    const clean = normalizeDigits(tarex).trim();
    if (!clean) return null;

    let m = clean.match(/(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);
    if (m) {
      const y = Number(m[1]);
      const mo = Number(m[2]);
      const d = Number(m[3]);
      if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
        return y + '-' + pad2(mo) + '-' + pad2(d);
      }
    }

    m = clean.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
    if (m) {
      const d = Number(m[1]);
      const mo = Number(m[2]);
      let y = Number(m[3]);
      if (y < 100) y += 2000;
      if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
        return y + '-' + pad2(mo) + '-' + pad2(d);
      }
    }

    return null;
  }

  function getMonthBounds(year, month1Based) {
    const lastDay = new Date(year, month1Based, 0).getDate();
    const mm = pad2(month1Based);
    return {
      from: year + '-' + mm + '-01',
      to: year + '-' + mm + '-' + pad2(lastDay),
      monthValue: year + '-' + mm,
      lastDay,
      label: 'مانگی ' + mm + '/' + year + ' (1 تا ' + lastDay + ')',
    };
  }

  function getCurrentMonthBounds() {
    const now = new Date();
    return getMonthBounds(now.getFullYear(), now.getMonth() + 1);
  }

  function setFilterMode(mode) {
    filterMode = mode;
    filterMonthBtn.classList.toggle('active', mode === 'current');
    filterDateBtn.classList.toggle('active', mode === 'date');
    filterAllBtn.classList.toggle('active', mode === 'all');
    dateFilterPanel.classList.toggle('hidden', mode !== 'date');

    if (mode === 'date' && !filterFromDate.value && !filterToDate.value) {
      const bounds = getCurrentMonthBounds();
      filterMonthInput.value = bounds.monthValue;
      filterFromDate.value = bounds.from;
      filterToDate.value = bounds.to;
    }

    applySearchFilter();
  }

  function matchesSearch(item, qLower, qCompact) {
    if (!qLower) return true;
    const name = normalizeDigits(item.name || '').toLowerCase();
    const wasf = normalizeDigits(item.wasf || '').toLowerCase();
    const tarex = normalizeDigits(item.tarex || '').toLowerCase();
    if (name.includes(qLower) || wasf.includes(qLower) || tarex.includes(qLower)) {
      return true;
    }
    const rawAmt = normalizeDigits(item.para || '').replace(/[,\s٬٫]/g, '');
    const fmtAmt = (Number(item.para) || 0).toLocaleString('en-US').toLowerCase();
    const fmtCompact = fmtAmt.replace(/[,\s٬٫]/g, '');
    if (qCompact && (rawAmt.includes(qCompact) || fmtCompact.includes(qCompact))) {
      return true;
    }
    return fmtAmt.includes(qLower);
  }

  function getMergedTransactions() {
    const syncedKeys = new Set(syncedTransactions.map((t) => t.key));
    const pendingItems = offlineQueue
      .filter((q) => !syncedKeys.has(q.key))
      .map((q) => Object.assign({}, q, { pendingSync: true }));
    return syncedTransactions.concat(pendingItems);
  }

  const expandedTxKeys = new Set();
  const CHEVRON_DOWN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

  function autoResizeNoteInput() {
    if (!inpNote || inpNote.tagName !== 'TEXTAREA') return;
    inpNote.style.height = 'auto';
    if (!inpNote.value) {
      inpNote.style.height = '';
      return;
    }
    const nextH = Math.min(Math.max(inpNote.scrollHeight, 37), 112);
    inpNote.style.height = nextH + 'px';
  }

  const RECEIPT_DIVIDER_RE = /^[\s─━═\-_•*·=]{3,}$/;
  const RECEIPT_TOTAL_RE =
    /(?:^|\s)(?:کۆی\s*گشتی|كۆی\s*گشتی|كوي\s*گشتي|المجموع\s*الكلي|المجموع\s*النهائي|الإجمالي|الاجمالي|الصافي|صافي|داشکاندن|الخصم|کۆی\s*وەسڵ|grand\s*total|net\s*total|subtotal|total\s*:|discount\s*:)/i;
  const RECEIPT_META_RE =
    /(?:^|\s)(?:[^\w\s]{0,3}\s*)?(?:وەسڵی\s*ژمارە|ژمارەی\s*وەسڵ|وصل\s*رقم|رقم\s*الوصل|فاتورة\s*رقم|رقم\s*الفاتورة|بەروار|تاريخ|التاريخ|کاتژمێر|الوقت|کاشیر|كاشير|کۆپۆن|زبان|كڕیار|مشتري|العميل|فرۆشگا|المتجر|receipt\s*#|invoice\s*#|cashier|date|time)\s*[:：]/i;
  const ITEM_DETAIL_SPLIT_RE =
    /\s*\|\s*|\s+(?=(?:دانە|دانه|عدد|العدد|کمية|الكمية|كمية|كمیە|بڕ|نرخ|سعر|السعر|کۆ|كۆ|مجموع|المجموع|الإجمالي|الاجمالي|qty|price|total)\s*[:：])/gi;
  const ITEM_SUM_KEY_RE =
    /^(?:کۆ|كۆ|مجموع|المجموع|الإجمالي|الاجمالي|total)\s*[:：]/i;
  const ITEM_DETAIL_KEY_RE =
    /^(?:دانە|دانه|عدد|العدد|کمية|الكمية|كمية|كمیە|بڕ|نرخ|سعر|السعر|کۆ|كۆ|مجموع|المجموع|الإجمالي|الاجمالي|qty|price|total)\s*[:：]/i;

  function toWesternInt(str) {
    return parseInt(normalizeDigits(String(str || '')).replace(/[^\d]/g, ''), 10);
  }

  function splitFlattenedReceiptLines(raw) {
    const normalized = String(raw || '').replace(/\r\n?/g, '\n');
    const preLines = normalized.split('\n');
    const out = [];

    preLines.forEach((rawLine) => {
      let line = rawLine.trim();
      if (!line) return;

      // Extract inline horizontal dividers (e.g. "───────") onto their own lines
      line = line.replace(/\s*([─━═_=\-]{4,})\s*/g, '\n$1\n');

      // Split flattened receipt header/footer labels onto clean lines
      const labelKeywords =
        'بەروار|تاريخ|التاريخ|کاتژمێر|الوقت|کاشیر|كاشير|کۆی\\s*گشتی|كۆی\\s*گشتی|المجموع\\s*الكلي|المجموع\\s*النهائي|الإجمالي|الاجمالي|الصافي|داشکاندن|الخصم|تێبینی|ملاحظة|وەسڵی\\s*ژمارە|ژمارەی\\s*وەسڵ|فاتورة\\s*رقم|وصل\\s*رقم';
      line = line.replace(
        new RegExp('([^\\n])\\s+(?=(?:' + labelKeywords + ')\\s*[:：])', 'gi'),
        '$1\n'
      );

      line.split('\n').forEach((seg) => {
        const s = seg.trim();
        if (!s) return;
        if (RECEIPT_DIVIDER_RE.test(s)) {
          out.push(s);
          return;
        }

        // Split flattened sequential numbered items: e.g. "١- بسكيت ... کۆ: ٥٠٠ ٢- بسكيت ..."
        const markerRe = /(?:^|[\s|;؛—])([0-9٠-٩]{1,3})\s*([-\)\.])\s+/g;
        const matches = [];
        let m;
        while ((m = markerRe.exec(s)) !== null) {
          const numVal = toWesternInt(m[1]);
          if (!Number.isFinite(numVal) || numVal <= 0 || numVal > 300) continue;
          const leadLen = m[0].length - m[0].trimStart().length;
          const startIdx = m.index + leadLen;
          const afterIdx = m.index + m[0].length;
          const nextCh = s.charAt(afterIdx);
          if (!nextCh) continue;
          // Ignore date-like fragments (e.g., "2027-01" or "1-2") unless sequential
          const prevCh = startIdx > 0 ? s.charAt(startIdx - 1) : '';
          if (/\d/.test(prevCh)) continue;
          matches.push({ startIdx, afterIdx, numVal, nextCh });
        }

        if (matches.length >= 2) {
          // Verify genuine sequential list (starts at 1 or ascending pairs)
          let seqScore = 0;
          for (let i = 1; i < matches.length; i++) {
            const diff = matches[i].numVal - matches[i - 1].numVal;
            if (diff === 1 || (diff > 0 && diff <= 3)) seqScore++;
          }
          const isList =
            seqScore >= 1 && (matches[0].numVal === 1 || matches.length >= 3 || seqScore >= 2);
          if (isList) {
            // Keep only valid monotonically increasing or start-at-1 markers
            const chosen = [];
            let expectedNext = matches[0].numVal;
            for (let i = 0; i < matches.length; i++) {
              const cur = matches[i];
              if (i === 0) {
                chosen.push(cur);
                expectedNext = cur.numVal + 1;
              } else if (cur.numVal >= expectedNext - 0 && cur.numVal <= expectedNext + 2) {
                chosen.push(cur);
                expectedNext = cur.numVal + 1;
              } else if (chosen.length === 1 && cur.numVal === 1) {
                // Restart list if a header number preceded item 1
                chosen.length = 0;
                chosen.push(cur);
                expectedNext = 2;
              }
            }
            if (chosen.length >= 2) {
              const prefix = s.slice(0, chosen[0].startIdx).trim();
              if (prefix) out.push(prefix);
              for (let i = 0; i < chosen.length; i++) {
                const end = i + 1 < chosen.length ? chosen[i + 1].startIdx : s.length;
                const chunk = s.slice(chosen[i].startIdx, end).trim();
                if (chunk) out.push(chunk);
              }
              return;
            }
          }
        }

        out.push(s);
      });
    });

    // Older OCR fallback: single line joined by " | " with multiple non-detail segments
    if (out.length === 1 && out[0].includes('|')) {
      const pipeParts = out[0]
        .split(/\s*\|\s*/)
        .map((p) => p.trim())
        .filter(Boolean);
      const allDetails = pipeParts.every((p) => ITEM_DETAIL_KEY_RE.test(p));
      if (pipeParts.length >= 2 && !allDetails) {
        return pipeParts;
      }
    }

    return out;
  }

  function parseReceiptItemBody(body) {
    const clean = String(body || '').trim();
    const parts = clean
      .split(ITEM_DETAIL_SPLIT_RE)
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length <= 1) {
      return { title: clean, details: [] };
    }
    let splitAt = -1;
    for (let i = 1; i < parts.length; i++) {
      if (ITEM_DETAIL_KEY_RE.test(parts[i])) {
        splitAt = i;
        break;
      }
    }
    if (splitAt === -1) {
      return { title: clean, details: [] };
    }
    return {
      title: parts.slice(0, splitAt).join(' '),
      details: parts.slice(splitAt).map((d) => ({
        text: d,
        isSum: ITEM_SUM_KEY_RE.test(d),
      })),
    };
  }

  function parseStructuredNote(rawText) {
    const raw = String(rawText || '').trim();
    if (!raw) {
      return { mode: 'plain', entries: [], itemCount: 0, metaCount: 0, isLong: false, raw: '' };
    }

    const lines = splitFlattenedReceiptLines(raw);
    const entries = [];
    let itemCount = 0;
    let metaCount = 0;
    let hasDivider = false;
    let hasTotal = false;

    const numberedLineRe = /^([0-9٠-٩]{1,3})\s*[-\)\.]\s+(.+)$/;

    lines.forEach((line) => {
      if (RECEIPT_DIVIDER_RE.test(line)) {
        hasDivider = true;
        entries.push({ kind: 'divider' });
        return;
      }
      const nm = line.match(numberedLineRe);
      if (nm) {
        itemCount++;
        const parsed = parseReceiptItemBody(nm[2]);
        entries.push({
          kind: 'item',
          num: nm[1],
          title: parsed.title,
          details: parsed.details,
        });
        return;
      }
      if (RECEIPT_TOTAL_RE.test(line)) {
        hasTotal = true;
        entries.push({ kind: 'total', text: line });
        return;
      }
      if (RECEIPT_META_RE.test(line) && (lines.length >= 2 || itemCount > 0)) {
        metaCount++;
        entries.push({ kind: 'meta', text: line });
        return;
      }
      entries.push({ kind: 'line', text: line });
    });

    const isReceipt = itemCount >= 2 || hasDivider || (metaCount >= 1 && itemCount >= 1) || (hasTotal && lines.length >= 2);
    const isMultiline = !isReceipt && lines.length >= 2;
    const mode = isReceipt ? 'receipt' : isMultiline ? 'multiline' : 'plain';
    const isLong =
      (mode === 'receipt' && (itemCount > 2 || entries.length > 4)) ||
      (mode === 'multiline' && lines.length > 2) ||
      (mode === 'plain' && raw.length > 110);

    return { mode, entries, itemCount, metaCount, isLong, totalLines: lines.length, raw };
  }

  function renderReceiptEntryHtml(entry) {
    if (entry.kind === 'divider') {
      return '<div class="tx-receipt-divider" aria-hidden="true"></div>';
    }
    if (entry.kind === 'total') {
      return '<div class="tx-receipt-line is-total">' + escapeHtml(entry.text) + '</div>';
    }
    if (entry.kind === 'line') {
      return '<div class="tx-receipt-line">' + escapeHtml(entry.text) + '</div>';
    }
    if (entry.kind === 'item') {
      const detailsHtml = entry.details.length
        ? '<div class="tx-receipt-details">' +
          entry.details
            .map(
              (d) =>
                '<span class="tx-receipt-detail' +
                (d.isSum ? ' is-sum' : '') +
                '">' +
                escapeHtml(d.text) +
                '</span>'
            )
            .join('') +
          '</div>'
        : '';
      return (
        '<div class="tx-receipt-row">' +
        '<span class="tx-receipt-num" dir="ltr">' +
        escapeHtml(entry.num) +
        '</span>' +
        '<div class="tx-receipt-body">' +
        '<div class="tx-receipt-title">' +
        escapeHtml(entry.title) +
        '</div>' +
        detailsHtml +
        '</div>' +
        '</div>'
      );
    }
    return '';
  }

  function renderTxNoteHtml(rawText, keyAttr) {
    const parsed = parseStructuredNote(rawText);
    if (!parsed.raw) return { html: '', isReceipt: false };

    const isExpanded = Boolean(keyAttr && expandedTxKeys.has(keyAttr));

    if (parsed.mode === 'plain') {
      if (!parsed.isLong) {
        return { html: '<p class="tx-note">' + escapeHtml(parsed.raw) + '</p>', isReceipt: false };
      }
      const btnLabel = isExpanded ? t('seeLess') : t('seeMore');
      return {
        isReceipt: false,
        html:
          '<div class="tx-note-wrap" data-note-key="' +
          escapeHtml(keyAttr || '') +
          '">' +
          '<p class="tx-note' +
          (isExpanded ? '' : ' is-clamped') +
          '">' +
          escapeHtml(parsed.raw) +
          '</p>' +
          (keyAttr
            ? '<button type="button" class="tx-note-toggle' +
              (isExpanded ? ' is-expanded' : '') +
              '" data-action="toggle-note" data-key="' +
              escapeHtml(keyAttr) +
              '"><span>' +
              escapeHtml(btnLabel) +
              '</span>' +
              CHEVRON_DOWN_SVG +
              '</button>'
            : '') +
          '</div>',
      };
    }

    // Group consecutive meta entries cleanly
    const metaEntries = parsed.entries.filter((e) => e.kind === 'meta');
    const bodyEntries = parsed.entries.filter((e) => e.kind !== 'meta');
    const collapsedLimit = parsed.mode === 'receipt' ? 2 : 2;

    let visibleBody = bodyEntries;
    let hiddenItemsCount = 0;
    if (!isExpanded && parsed.isLong) {
      const picked = [];
      let contentSeen = 0;
      for (let i = 0; i < bodyEntries.length; i++) {
        const e = bodyEntries[i];
        if (e.kind === 'divider') {
          if (contentSeen === 0) picked.push(e);
          continue;
        }
        if (contentSeen < collapsedLimit) {
          picked.push(e);
          contentSeen++;
        } else {
          hiddenItemsCount++;
        }
      }
      visibleBody = picked;
    }

    const metaHtml = metaEntries.length
      ? '<div class="tx-receipt-meta">' +
        metaEntries
          .map((m) => '<span class="tx-receipt-meta-item">' + escapeHtml(m.text) + '</span>')
          .join('') +
        '</div>'
      : '';

    const bodyHtml = visibleBody.map(renderReceiptEntryHtml).join('');
    const countLabel =
      parsed.itemCount > 0
        ? ' (' + formatMoney(parsed.itemCount) + ' ' + t('itemsCountWord') + ')'
        : '';
    const toggleLabel = isExpanded ? t('seeLess') : t('seeMore') + countLabel;
    const moreHintHtml =
      !isExpanded && hiddenItemsCount > 0
        ? '<div class="tx-receipt-more-hint">+ ' +
          formatMoney(hiddenItemsCount) +
          ' ' +
          escapeHtml(t('moreLinesWord')) +
          '</div>'
        : '';

    return {
      isReceipt: parsed.mode === 'receipt' || parsed.isLong,
      html:
        '<div class="tx-note-wrap" data-note-key="' +
        escapeHtml(keyAttr || '') +
        '">' +
        '<div class="tx-receipt">' +
        metaHtml +
        bodyHtml +
        moreHintHtml +
        '</div>' +
        (parsed.isLong && keyAttr
          ? '<button type="button" class="tx-note-toggle' +
            (isExpanded ? ' is-expanded' : '') +
            '" data-action="toggle-note" data-key="' +
            escapeHtml(keyAttr) +
            '"><span>' +
            escapeHtml(toggleLabel) +
            '</span>' +
            CHEVRON_DOWN_SVG +
            '</button>'
          : '') +
        '</div>',
    };
  }

  function formatReportNoteText(rawText) {
    const raw = String(rawText || '').trim();
    if (!raw) return '-';
    const lines = splitFlattenedReceiptLines(raw);
    return lines.join('\n');
  }

  function renderList(data, canOfferShowAll) {
    if (!data.length) {
      txListEl.innerHTML =
        '<div class="tx-empty">' +
        '<div>هیچ مامەڵەیەک نەدۆزرایەوە</div>' +
        (canOfferShowAll
          ? '<button type="button" class="tx-empty-btn" data-action="show-all">پیشاندانی هەموو مێژوو</button>'
          : '') +
        '</div>';
      return;
    }

    txListEl.innerHTML = data
      .map((item) => {
        const isExpense = item.color === 'سحب';
        const isSavingsTx = /^(دەخیلە:|گەڕاندنەوە لە دەخیلە:)/.test(String(item.name || ''));
        const isPending = Boolean(item.pendingSync);
        const name = escapeHtml(item.name || '');
        const tarex = escapeHtml(item.tarex || '');
        const rawKey = String(item.key || '');
        const keyAttr = escapeHtml(rawKey);
        const pendingAttr = isPending ? '1' : '0';
        const amt = formatMoney(Number(item.para) || 0);
        const noteRes = renderTxNoteHtml(item.wasf || '', rawKey);
        const actionsHtml = keyAttr
          ? `<div class="tx-actions">
              <button type="button" class="tx-act-btn tx-act-edit" data-action="edit-tx" data-key="${keyAttr}" data-pending="${pendingAttr}" title="دەستکاریکردن" aria-label="دەستکاریکردن">${SVG_ICONS.edit}</button>
              <button type="button" class="tx-act-btn tx-act-del" data-action="delete-tx" data-key="${keyAttr}" data-pending="${pendingAttr}" title="سڕینەوە" aria-label="سڕینەوە">${SVG_ICONS.trash}</button>
            </div>`
          : '';
        const pendingHtml = isPending
          ? '<span class="tx-pending-meta">چاوەڕێی ئینتەرنێت (Sync)</span>'
          : '';

        if (noteRes.isReceipt) {
          return `
          <article class="tx-card has-receipt-note${isExpense ? ' is-expense' : ''}${isSavingsTx ? ' is-savings' : ''}${isPending ? ' is-pending' : ''}">
            <div class="tx-card-head">
              <div class="tx-info">
                <h4 class="tx-name">${name}</h4>
                <p class="tx-date">${tarex}</p>
                ${pendingHtml}
              </div>
              <div class="tx-side">
                <div class="tx-amount">${isExpense ? '-' : '+'}${amt}</div>
                ${actionsHtml}
              </div>
            </div>
            ${noteRes.html}
          </article>
        `;
        }

        return `
          <article class="tx-card${isExpense ? ' is-expense' : ''}${isSavingsTx ? ' is-savings' : ''}${isPending ? ' is-pending' : ''}">
            <div class="tx-info">
              <h4 class="tx-name">${name}</h4>
              <p class="tx-date">${tarex}</p>
              ${noteRes.html}
              ${pendingHtml}
            </div>
            <div class="tx-side">
              <div class="tx-amount">${isExpense ? '-' : '+'}${amt}</div>
              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function applySearchFilter() {
    const rawQuery = searchBox.value.trim();
    clearSearchBtn.classList.toggle('hidden', rawQuery.length === 0);

    const qLower = normalizeDigits(rawQuery).toLowerCase();
    const qCompact = qLower.replace(/[,\s٬٫]/g, '');
    const newestFirst = getMergedTransactions().slice().reverse();

    let rangeFrom = '';
    let rangeTo = '';
    let statusLabel = '';
    let canOfferShowAll = false;

    if (filterMode === 'current') {
      if (rawQuery.length > 0) {
        statusLabel = 'ئەنجامی گەڕان (هەموو مێژوو)';
        canOfferShowAll = false;
      } else {
        const bounds = getCurrentMonthBounds();
        rangeFrom = bounds.from;
        rangeTo = bounds.to;
        statusLabel = bounds.label;
        canOfferShowAll = true;
      }
    } else if (filterMode === 'date') {
      rangeFrom = filterFromDate.value || '';
      rangeTo = filterToDate.value || '';
      if (rangeFrom && rangeTo && rangeFrom > rangeTo) {
        const tmp = rangeFrom;
        rangeFrom = rangeTo;
        rangeTo = tmp;
      }
      if (rangeFrom && rangeTo) {
        statusLabel = rangeFrom + ' تا ' + rangeTo;
      } else if (rangeFrom) {
        statusLabel = 'لە ' + rangeFrom + ' بەدواوە';
      } else if (rangeTo) {
        statusLabel = 'تا ' + rangeTo;
      } else {
        statusLabel = 'هەموو مێژوو';
      }
      canOfferShowAll = true;
    } else {
      statusLabel = rawQuery.length > 0 ? 'ئەنجامی گەڕان (هەموو مێژوو)' : 'هەموو مێژوو';
      canOfferShowAll = false;
    }

    const filtered = newestFirst.filter((item) => {
      if (rangeFrom || rangeTo) {
        const itemKey = parseItemDate(item.tarex);
        if (!itemKey) return false;
        if (rangeFrom && itemKey < rangeFrom) return false;
        if (rangeTo && itemKey > rangeTo) return false;
      }
      return matchesSearch(item, qLower, qCompact);
    });

    let totalAdd = 0;
    let totalSub = 0;
    filtered.forEach((item) => {
      const val = Number(item.para) || 0;
      if (item.color === 'سحب') {
        totalSub += val;
      } else {
        totalAdd += val;
      }
    });

    filterStatusLabel.textContent = statusLabel;
    txCountBadge.textContent = formatMoney(filtered.length) + ' مامەڵە';
    sumAddVal.textContent = formatMoney(totalAdd);
    sumSubVal.textContent = formatMoney(totalSub);

    renderList(filtered, canOfferShowAll);
    updateSpendingGuardian();
  }

  // ---------- Savings Jars (Daxela) & Living Liquid-Gold Progress ----------
  function lerp(a, b, t) {
    return Math.round(a + (b - a) * t);
  }

  function lerpRgb(c1, c2, t) {
    return 'rgb(' + lerp(c1[0], c2[0], t) + ',' + lerp(c1[1], c2[1], t) + ',' + lerp(c1[2], c2[2], t) + ')';
  }

  // Smoothly shifts from ocean blue -> emerald -> amber -> radiant metallic gold as fill approaches 100%
  function getLiquidStyle(pct) {
    const p = Math.max(0, Math.min(100, pct));
    const blueA = [14, 165, 233];
    const blueB = [37, 99, 235];
    const tealA = [16, 185, 129];
    const tealB = [6, 182, 212];
    const amberA = [217, 155, 16];
    const amberB = [250, 204, 21];
    const goldA = [245, 158, 11];
    const goldB = [255, 224, 71];
    const royalGoldC = [255, 243, 176];

    let start;
    let end;
    let glow;
    let textCol;

    if (p < 35) {
      const t = p / 35;
      start = lerpRgb(blueA, tealA, t);
      end = lerpRgb(blueB, tealB, t);
      glow = '0 0 14px rgba(14, 165, 233, 0.35)';
      textCol = '#0369a1';
    } else if (p < 65) {
      const t = (p - 35) / 30;
      start = lerpRgb(tealA, amberA, t);
      end = lerpRgb(tealB, amberB, t);
      glow = '0 0 16px rgba(245, 158, 11, 0.38)';
      textCol = '#b45309';
    } else if (p < 100) {
      const t = (p - 65) / 35;
      start = lerpRgb(amberA, goldA, t);
      end = lerpRgb(amberB, goldB, t);
      glow = '0 0 22px rgba(250, 204, 21, 0.55)';
      textCol = '#a16207';
    } else {
      return {
        bg:
          'linear-gradient(90deg, rgb(' +
          goldA.join(',') +
          ') 0%, rgb(' +
          goldB.join(',') +
          ') 55%, rgb(' +
          royalGoldC.join(',') +
          ') 100%)',
        glow: '0 0 28px rgba(234, 179, 8, 0.72)',
        textCol: '#92400e',
      };
    }

    return {
      bg: 'linear-gradient(90deg, ' + start + ' 0%, ' + end + ' 100%)',
      glow,
      textCol,
    };
  }

  function loadSavingsState(uid) {
    if (!uid) {
      savingsGoals = [];
      monthlyBudget = DEFAULT_MONTHLY_BUDGET;
      return;
    }
    const localGoals = readJsonStorage(LS_GOALS_PREFIX + uid, []);
    savingsGoals = Array.isArray(localGoals) ? localGoals : [];
    const localBudget = Number(readJsonStorage(LS_BUDGET_PREFIX + uid, DEFAULT_MONTHLY_BUDGET));
    monthlyBudget = Number.isFinite(localBudget) && localBudget >= 0 ? localBudget : DEFAULT_MONTHLY_BUDGET;
    const savedPct = Number(readJsonStorage(LS_SAVE_PCT_PREFIX + uid, 15));
    saveRulePct = [10, 15, 20, 30].includes(savedPct) ? savedPct : 15;

    // Best-effort remote sync from daxela/{uid}/web_goals (silently stays local if rules block it)
    if (navigator.onLine) {
      try {
        db.ref('daxela/' + uid + '/web_savings')
          .once('value')
          .then((snap) => {
            const val = snap.val();
            if (val && typeof val === 'object') {
              if (Array.isArray(val.goals) && val.goals.length && !savingsGoals.length) {
                savingsGoals = val.goals;
                writeJsonStorage(LS_GOALS_PREFIX + uid, savingsGoals);
                updateBalanceDisplay();
                renderSavingsGoals();
              }
              if (Number(val.budget) > 0 && monthlyBudget === DEFAULT_MONTHLY_BUDGET) {
                monthlyBudget = Number(val.budget);
                writeJsonStorage(LS_BUDGET_PREFIX + uid, monthlyBudget);
                updateSpendingGuardian();
              }
            }
          })
          .catch(() => {});
      } catch (_) {}
    }
  }

  function persistSavingsState() {
    if (!currentUid) return;
    writeJsonStorage(LS_GOALS_PREFIX + currentUid, savingsGoals);
    writeJsonStorage(LS_BUDGET_PREFIX + currentUid, monthlyBudget);
    if (navigator.onLine) {
      try {
        db.ref('daxela/' + currentUid + '/web_savings')
          .set({ goals: savingsGoals, budget: monthlyBudget, updatedAt: Date.now() })
          .catch(() => {});
      } catch (_) {}
    }
  }

  function switchView(view) {
    activeView = view;
    const isSavings = view === 'savings';
    tabWalletBtn.classList.toggle('active', !isSavings);
    tabWalletBtn.setAttribute('aria-selected', !isSavings ? 'true' : 'false');
    tabSavingsBtn.classList.toggle('active', isSavings);
    tabSavingsBtn.setAttribute('aria-selected', isSavings ? 'true' : 'false');
    walletView.classList.toggle('hidden', isSavings);
    savingsView.classList.toggle('hidden', !isSavings);
    bottomDock.classList.toggle('hidden', isSavings);
    mainScreen.classList.toggle('in-savings', isSavings);
    if (isSavings) {
      updateSpendingGuardian();
      updateSmartSavingsRule();
      updateSpendingInsights();
      renderSavingsGoals();
    }
  }

  // ---------- Smart Spending Guardian ----------
  function updateSpendingGuardian() {
    const now = new Date();
    const todayKey = now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
    const bounds = getCurrentMonthBounds();
    const dayOfMonth = Math.max(1, now.getDate());

    let todaySpent = 0;
    let monthSpent = 0;
    let biggest = null;

    const allTx = getMergedTransactions();
    allTx.forEach((item) => {
      if (item.color !== 'سحب') return;
      // Exclude internal savings jar lock-ups so saving money is never flagged as spending
      if (/^دەخیلە:/.test(String(item.name || ''))) return;

      const amt = Number(item.para) || 0;
      const dKey = parseItemDate(item.tarex);
      if (dKey === todayKey) todaySpent += amt;
      if (dKey && dKey >= bounds.from && dKey <= bounds.to) {
        monthSpent += amt;
        if (!biggest || amt > biggest.amount) {
          biggest = { name: String(item.name || 'مەسرەف'), amount: amt };
        }
      }
    });

    const dailyAvg = Math.round(monthSpent / dayOfMonth);
    const budget = Number(monthlyBudget) || 0;
    const pct = budget > 0 ? Math.min(100, Math.round((monthSpent / budget) * 100)) : 0;
    const rawPct = budget > 0 ? Math.round((monthSpent / budget) * 100) : 0;
    const remaining = Math.max(0, budget - monthSpent);

    gmTodayVal.textContent = formatMoney(todaySpent);
    gmAvgVal.textContent = formatMoney(dailyAvg);
    gmLeftVal.textContent = budget > 0 ? formatMoney(remaining) : '—';
    budgetSpentLabel.textContent =
      'سەرفکراو: ' + formatMoney(monthSpent) + (budget > 0 ? ' / ' + formatMoney(budget) : '') + ' IQD';
    budgetPctLabel.textContent = budget > 0 ? rawPct + '%' : 'بودجە دیاری نەکراوە';

    budgetFill.style.width = (budget > 0 ? pct : 0) + '%';
    budgetFill.classList.remove('warn', 'danger');
    guardianStatusText.classList.remove('warn', 'danger');
    walletBudgetAlert.classList.add('hidden');
    walletBudgetAlert.classList.remove('danger');

    if (budget <= 0) {
      guardianStatusText.textContent = 'سنوورێک دابنێ بۆ چاودێریکردنی مەسرەفیات';
    } else if (rawPct >= 90) {
      budgetFill.classList.add('danger');
      guardianStatusText.classList.add('danger');
      guardianStatusText.textContent =
        rawPct >= 100
          ? 'ئاگادارکردنەوە: بودجەی مانگانەت تێپەڕاندووە!'
          : 'ئاگادارکردنەوە: زۆر نزیکیت لە تەواوبوونی بودجە!';
      walletBudgetAlert.classList.remove('hidden');
      walletBudgetAlert.classList.add('danger');
      walletBudgetAlertText.textContent =
        'ئاگادارکردنەوە: ' + rawPct + '%ـی بودجەی مانگانەت سەرفکردووە!';
    } else if (rawPct >= 65) {
      budgetFill.classList.add('warn');
      guardianStatusText.classList.add('warn');
      guardianStatusText.textContent = 'ئاگاداربە: نزیکیت لە سنووری بودجەی مانگانە';
      if (rawPct >= 70) {
        walletBudgetAlert.classList.remove('hidden');
        walletBudgetAlertText.textContent =
          'ئاگاداری مەسرەفیات: ' + rawPct + '%ـی بودجەی مانگانەت بەکارهێناوە';
      }
    } else {
      guardianStatusText.textContent = 'خەرجییەکانت لە ژێر کۆنتڕۆڵدان';
    }

    if (biggest) {
      gmBiggestExpense.textContent =
        'گەورەترین مەسرەفی ئەم مانگە: ' + biggest.name + ' (' + formatIqd(biggest.amount) + ')';
      gmBiggestExpense.classList.remove('hidden');
    } else {
      gmBiggestExpense.classList.add('hidden');
    }
  }

  function spawnSparkles(container, count) {
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'jar-spark';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 34 + Math.random() * 54;
      sp.style.left = 20 + Math.random() * 60 + '%';
      sp.style.top = '50%';
      sp.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
      sp.style.setProperty('--dy', Math.round(Math.sin(angle) * dist - 14) + 'px');
      container.appendChild(sp);
      setTimeout(() => sp.remove(), 1000);
    }
  }

  function renderSavingsGoals() {
    if (!savingsGoals.length) {
      savingsGoalsList.innerHTML =
        '<div class="tx-empty">' +
        '<div>هێشتا هیچ دەخیلەیەکت دروست نەکردووە. دەخیلە دروستبکە بۆ نموونە لەسەر 5,000,000 و پارە لە باڵانستەوە تحویل بکە تاوەکو بە هەڵە سەرف نەکرێت.</div>' +
        '<button type="button" class="tx-empty-btn" data-action="create-first-goal">+ دروستکردنی یەکەم دەخیلە</button>' +
        '</div>';
      return;
    }

    savingsGoalsList.innerHTML = savingsGoals
      .map((goal) => {
        const target = Math.max(1, Number(goal.target) || 1);
        const saved = Math.max(0, Number(goal.saved) || 0);
        const rawPct = Math.round((saved / target) * 100);
        const barPct = Math.min(100, (saved / target) * 100);
        const remaining = Math.max(0, target - saved);
        const liquid = getLiquidStyle(rawPct);
        const isComplete = saved >= target;
        const isNearGold = rawPct >= 65 && !isComplete;
        const isExpanded = expandedGoalLogs.has(goal.id);
        const isLocked = Boolean(goal.locked);
        const logs = Array.isArray(goal.logs) ? goal.logs.slice().reverse().slice(0, 8) : [];

        // Target date daily/monthly saving calculator
        let paceHtml = '';
        if (!isComplete && goal.targetDate) {
          const tParts = String(goal.targetDate).split('-').map(Number);
          if (tParts.length === 3) {
            const targetMs = new Date(tParts[0], tParts[1] - 1, tParts[2]).getTime();
            const todayNow = new Date();
            const todayMs = new Date(todayNow.getFullYear(), todayNow.getMonth(), todayNow.getDate()).getTime();
            const daysLeft = Math.ceil((targetMs - todayMs) / 86400000);
            if (daysLeft > 0) {
              const perDay = Math.ceil(remaining / daysLeft);
              const paceLabel =
                currentLang === 'en'
                  ? daysLeft + 'd left · Save ' + formatMoney(perDay) + '/day'
                  : currentLang === 'ar'
                    ? 'متبقي ' + daysLeft + ' يوم · ادخر ' + formatMoney(perDay) + '/يوم'
                    : 'ماوە ' + daysLeft + ' ڕۆژ · ڕۆژانە ' + formatIqd(perDay);
              paceHtml = '<div class="jar-pace-pill">' + escapeHtml(paceLabel) + '</div>';
            } else if (daysLeft === 0) {
              const dueLabel =
                currentLang === 'en' ? 'Target date is today' : currentLang === 'ar' ? 'تاريخ الهدف هو اليوم' : 'بەرواری ئامانج ئەمڕۆیە';
              paceHtml = '<div class="jar-pace-pill is-due">' + escapeHtml(dueLabel) + '</div>';
            } else {
              const pastLabel =
                currentLang === 'en'
                  ? Math.abs(daysLeft) + 'd past target date'
                  : currentLang === 'ar'
                    ? 'تجاوز تاريخ الهدف بـ ' + Math.abs(daysLeft) + ' يوم'
                    : 'بەرواری ئامانج بە ' + Math.abs(daysLeft) + ' ڕۆژ تێپەڕیوە';
              paceHtml = '<div class="jar-pace-pill is-due">' + escapeHtml(pastLabel) + '</div>';
            }
          }
        }

        const lockBadgeHtml = isLocked
          ? '<span class="jar-lock-badge" title="Locked">' + SVG_ICONS.lock + '</span>'
          : '';

        return `
          <article class="jar-card${isNearGold ? ' is-gold-near' : ''}${isComplete ? ' is-complete' : ''}${isLocked ? ' is-locked' : ''}" data-goal-id="${escapeHtml(goal.id)}">
            <div class="jar-top">
              <div class="jar-title-group">
                <span class="jar-icon">${renderGoalIcon(goal.icon)}</span>
                <div style="min-width:0">
                  <h4 class="jar-name">${escapeHtml(goal.name || 'دەخیلە')}${lockBadgeHtml}</h4>
                  <p class="jar-target-sub">${t('goalTargetPrefix')} ${formatIqd(target)}</p>
                </div>
              </div>
              <div class="jar-pct" style="color:${liquid.textCol}">${isComplete ? SVG_ICONS.award + ' ' + rawPct + '%' : rawPct + '%'}</div>
            </div>

            <div class="jar-progress-shell">
              <div class="jar-progress-track">
                <div
                  class="jar-progress-fill"
                  style="width:${barPct.toFixed(1)}%;background:${liquid.bg};box-shadow:${liquid.glow}"
                >
                  <span class="jar-bubbles" aria-hidden="true">
                    <span class="jar-bubble" style="left:18%"></span>
                    <span class="jar-bubble" style="left:52%"></span>
                    <span class="jar-bubble" style="left:82%"></span>
                  </span>
                </div>
              </div>
            </div>

            <div class="jar-meta-line">
              <span class="jar-saved-val">${formatIqd(saved)}</span>
              <span>${isComplete ? t('jarComplete') : t('jarRemaining') + ' ' + formatIqd(remaining)}</span>
            </div>

            ${paceHtml}

            <div class="jar-actions">
              <button type="button" class="jar-btn jar-btn-add" data-goal-action="deposit" data-id="${escapeHtml(goal.id)}">+ ${t('jarDeposit')}</button>
              <button type="button" class="jar-btn jar-btn-return${isLocked ? ' is-locked-btn' : ''}" data-goal-action="return" data-id="${escapeHtml(goal.id)}">${isLocked ? SVG_ICONS.lock + ' ' : ''}${t('jarReturn')}</button>
              <button type="button" class="jar-btn jar-btn-icon" data-goal-action="logs" data-id="${escapeHtml(goal.id)}" title="${t('jarHistory')}" aria-label="${t('jarHistory')}">${SVG_ICONS.history}</button>
              <button type="button" class="jar-btn jar-btn-icon" data-goal-action="edit" data-id="${escapeHtml(goal.id)}" title="${t('jarEdit')}" aria-label="${t('jarEdit')}">${SVG_ICONS.edit}</button>
            </div>

            ${
              isExpanded
                ? `<div class="jar-logs">${
                    logs.length
                      ? logs
                          .map((lg) => {
                            const ret = lg.mode === 'return';
                            const label =
                              lg.mode === 'wallet'
                                ? 'لە باڵانسەوە'
                                : lg.mode === 'cash'
                                ? 'پارەی دەرەکی'
                                : 'گەڕاندنەوە';
                            return `<div class="jar-log-item">
                              <span>${escapeHtml(label)}${lg.note ? ' · ' + escapeHtml(lg.note) : ''} · ${escapeHtml(lg.tarex || '')}</span>
                              <span class="jar-log-amt${ret ? ' is-return' : ''}">${ret ? '-' : '+'}${formatMoney(Number(lg.amount) || 0)}</span>
                            </div>`;
                          })
                          .join('')
                      : '<div class="jar-log-item"><span>هێشتا هیچ تێکردنێک نییە</span></div>'
                  }</div>`
                : ''
            }
          </article>
        `;
      })
      .join('');

    // Play deposit-triggered living animation if one was just queued
    if (lastGoalAnim) {
      const anim = lastGoalAnim;
      lastGoalAnim = null;
      const card = savingsGoalsList.querySelector('[data-goal-id="' + anim.goalId + '"]');
      if (card) {
        const shell = card.querySelector('.jar-progress-shell');
        const fill = card.querySelector('.jar-progress-fill');
        const jump = Math.abs(anim.nextPct - anim.prevPct);

        if (fill) {
          const oldStyle = getLiquidStyle(anim.prevPct);
          fill.style.transition = 'none';
          fill.style.width = Math.min(100, anim.prevPct).toFixed(1) + '%';
          fill.style.background = oldStyle.bg;
          void fill.offsetWidth; // force reflow so smooth liquid fill animates cleanly!
          const nextStyle = getLiquidStyle(anim.nextPct);
          fill.style.transition = '';
          fill.style.width = Math.min(100, anim.nextPct).toFixed(1) + '%';
          fill.style.background = nextStyle.bg;
          fill.style.boxShadow = nextStyle.glow;
        }

        if (anim.nextPct >= 100 && anim.prevPct < 100 && !anim.isReturn) {
          card.classList.add('splash-complete', 'splash-surge');
          if (shell) spawnSparkles(shell, 14);
        } else if (jump >= 20 && !anim.isReturn) {
          card.classList.add('splash-surge');
          if (shell) spawnSparkles(shell, 9);
        } else if (jump >= 5 && !anim.isReturn) {
          card.classList.add('splash-wave');
          if (shell) spawnSparkles(shell, 4);
        } else {
          card.classList.add('splash-gentle');
        }

        if (shell) {
          const badge = document.createElement('span');
          badge.className = 'jar-float-delta' + (anim.isReturn ? ' is-return' : '');
          badge.textContent = (anim.isReturn ? '-' : '+') + formatIqd(anim.delta);
          shell.appendChild(badge);
          setTimeout(() => badge.remove(), 1400);
        }

        setTimeout(() => {
          card.classList.remove('splash-gentle', 'splash-wave', 'splash-surge', 'splash-complete');
        }, 1200);
      }
    }
  }

  function openGoalModal(goal) {
    editingGoalId = goal ? goal.id : null;
    pendingDeleteGoalId = null;
    selectedGoalIcon = resolveGoalIconKey(goal && goal.icon);
    goalModalTitle.textContent = goal ? 'دەستکاریکردنی دەخیلە' : 'دروستکردنی دەخیلەی نوێ';
    goalNameInput.value = goal ? goal.name : '';
    goalTargetInput.value = goal ? formatMoney(goal.target) : '';
    if (goalTargetDateInput) goalTargetDateInput.value = (goal && goal.targetDate) || '';
    if (goalLockedInput) goalLockedInput.checked = Boolean(goal && goal.locked);
    goalDeleteBtn.classList.toggle('hidden', !goal);
    goalDeleteBtn.textContent = t('delete');
    goalIconPicker.querySelectorAll('.icon-choice').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.icon === selectedGoalIcon);
    });
    goalModal.classList.remove('hidden');
    setTimeout(() => goalNameInput.focus(), 80);
  }

  function closeGoalModal() {
    goalModal.classList.add('hidden');
    editingGoalId = null;
    pendingDeleteGoalId = null;
  }

  function updateGoalTxPreview() {
    const goal = savingsGoals.find((g) => g.id === txGoalId);
    if (!goal) return;
    const raw = parseMoney(goalTxAmount.value);
    const cur = Number(goal.saved) || 0;
    const target = Math.max(1, Number(goal.target) || 1);
    const next = txGoalMode === 'return' ? Math.max(0, cur - raw) : cur + raw;
    const pct = Math.round((next / target) * 100);
    const liquid = getLiquidStyle(pct);
    goalTxPreviewFill.style.width = Math.min(100, (next / target) * 100).toFixed(1) + '%';
    goalTxPreviewFill.style.background = liquid.bg;
    goalTxPreviewFill.style.boxShadow = liquid.glow;
    goalTxPreviewText.textContent =
      formatMoney(next) + ' / ' + formatMoney(target) + ' IQD (' + pct + '%)';
  }

  function setGoalTxMode(mode) {
    txGoalMode = mode;
    goalTxModal.querySelectorAll('.tx-mode-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.txMode === mode);
    });
    if (mode === 'wallet') {
      goalTxModeHint.textContent =
        'ئەم بڕە لە باڵانسی سەرەکی دەبڕدرێت و لە ناو دەخیلەکەدا دادەخرێت تاوەکو بە هەڵە سەرف نەکرێت.';
      goalTxSubmitBtn.textContent = 'تحویل لە باڵانس بۆ دەخیلە';
    } else if (mode === 'cash') {
      goalTxModeHint.textContent =
        'پارەی دەرەکی / کاش ڕاستەوخۆ دەخرێتە ناو دەخیلەکە بەبێ کەمکردنەوەی باڵانسی سەرەکی.';
      goalTxSubmitBtn.textContent = 'زیادکردن بۆ دەخیلە';
    } else {
      goalTxModeHint.textContent =
        'ئەم بڕە لە دەخیلەکە دەردەهێنرێت و دەگەڕێنرێتەوە سەر باڵانسی سەرەکیت.';
      goalTxSubmitBtn.textContent = 'گەڕاندنەوە بۆ باڵانسی سەرەکی';
    }
    updateGoalTxPreview();
  }

  function openGoalTxModal(goalId, mode) {
    const goal = savingsGoals.find((g) => g.id === goalId);
    if (!goal) return;
    if (mode === 'return' && goal.locked) {
      showToast(t('jarLockedWarning'), 'error');
      return;
    }
    txGoalId = goalId;
    goalTxTitle.textContent = goal.name;
    goalTxAmount.value = '';
    goalTxNote.value = '';
    setGoalTxMode(mode || 'wallet');
    goalTxModal.classList.remove('hidden');
    setTimeout(() => goalTxAmount.focus(), 80);
  }

  function closeGoalTxModal() {
    goalTxModal.classList.add('hidden');
    txGoalId = null;
  }

  function openBudgetModal() {
    budgetLimitInput.value = monthlyBudget > 0 ? formatMoney(monthlyBudget) : '';
    budgetModal.classList.remove('hidden');
    setTimeout(() => budgetLimitInput.focus(), 80);
  }

  function closeBudgetModal() {
    budgetModal.classList.add('hidden');
  }

  // ---------- Dashboard Data Loading (Firebase + Offline Cache) ----------
  function loadDashboard(uid) {
    detachDbListeners();

    // Instant hydrate from local cache so offline / slow networks feel instantaneous
    const cached = getSessionCache();
    if (cached && cached.uid === uid) {
      userNameEl.textContent = cached.name || 'بەکارهێنەر';
      serverBalance = Number(cached.para) || 0;
    }
    syncedTransactions = loadLocalTxCache(uid);
    offlineQueue = loadOfflineQueue(uid);
    loadSavingsState(uid);
    updateBalanceDisplay();
    updateSyncBanner();
    applySearchFilter();
    renderSavingsGoals();

    // Live Firebase listeners
    activeAndamRef = db.ref('andam/' + uid);
    activeAndamRef.on(
      'value',
      (snap) => {
        const d = snap.val();
        if (d) {
          // Live enforcement: blocked user, maintenance mode, or admin force-logout
          const forceAt = Number(d.forceLogoutAt) || 0;
          if (!isAdminUser(auth.currentUser) && forceAt > mySessionStartedAt) {
            showToast('ئەدمین داوای چوونەدەرەوەی کردووە', 'error');
            auth.signOut().catch(() => {});
            return;
          }
          myBlocked = Boolean(d.blocked);
          myBlockReason = String(d.blockReason || '');
          myTransferFrozen = Boolean(d.transferFrozen);
          if (!isAdminUser(auth.currentUser) && myBlocked) {
            detachDbListeners();
            stopPolling();
            if (typeof showBlockedScreen === 'function') {
              showBlockedScreen('account_blocked', myBlockReason);
            }
            return;
          }
          if (!isAdminUser(auth.currentUser) && appConfig.maintenanceMode) {
            detachDbListeners();
            stopPolling();
            if (typeof showBlockedScreen === 'function') {
              showBlockedScreen('maintenance', appConfig.maintenanceMessage);
            }
            return;
          }

          const name = d.name || 'بەکارهێنەر';
          serverBalance = Number(d.para) || 0;
          userNameEl.textContent = name;
          const pinHash =
            d.PIN != null ? hashPinSync(String(d.PIN), uid) : correctPinHash;
          correctPinHash = pinHash;
          if (d.transferCode && typeof onUserTransferCodeLoaded === 'function') {
            onUserTransferCodeLoaded(String(d.transferCode), name);
          }
          saveSessionCache({ uid, name, para: serverBalance, pinHash });
          updateBalanceDisplay();
        }
      },
      () => {
        if (navigator.onLine) {
          showToast('کێشە لە خوێندنەوەی باڵانس هەیە', 'error');
        }
      }
    );

    activeCasherRef = db.ref('casher').orderByChild('uid').equalTo(uid);
    activeCasherRef.on(
      'value',
      (snap) => {
        const list = [];
        snap.forEach((child) => {
          const val = child.val();
          if (val && val.uid === uid) {
            list.push(Object.assign({}, val, { key: val.key || child.key }));
          }
        });
        syncedTransactions = list;
        saveLocalTxCache(uid, list);
        // Drop any queued items that already landed in Firebase
        const syncedKeys = new Set(list.map((t) => t.key));
        const cleanedQueue = offlineQueue.filter((q) => !syncedKeys.has(q.key));
        if (cleanedQueue.length !== offlineQueue.length) {
          offlineQueue = cleanedQueue;
          saveOfflineQueue(uid, offlineQueue);
        }
        updateBalanceDisplay();
        updateSyncBanner();
        applySearchFilter();
      },
      () => {
        if (navigator.onLine) {
          showToast('کێشە لە خوێندنەوەی مامەڵەکان هەیە', 'error');
        }
      }
    );
  }

  // ---------- Save Transaction (Online + Seamless Offline Queue) ----------
  function makeRecordKey() {
    try {
      const pushed = db.ref('casher').push().key;
      if (pushed) return pushed;
    } catch (_) {}
    return 'off_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
  }

  function queueOfflineRecord(record) {
    if (!offlineQueue.some((q) => q.key === record.key)) {
      offlineQueue.push(Object.assign({}, record, { queuedAt: Date.now() }));
      saveOfflineQueue(currentUid, offlineQueue);
    }
    updateBalanceDisplay();
    updateSyncBanner();
    applySearchFilter();
  }

  async function saveRecord(type, overrideFields) {
    if (isSaving || !currentUid) return false;
    const rawAmt = parseMoney(overrideFields ? overrideFields.amount : inpAmt.value);
    const cli = String(overrideFields ? overrideFields.client : inpCli.value).trim();
    const note = String(overrideFields ? overrideFields.note : inpNote.value).trim();

    if (!Number.isFinite(rawAmt) || rawAmt <= 0) {
      showToast('تکایە بڕی پارەی دروست بنووسە', 'error');
      if (!overrideFields) inpAmt.focus();
      return false;
    }
    if (!cli) {
      showToast('تکایە ناوی کڕیار بنووسە', 'error');
      if (!overrideFields) inpCli.focus();
      return false;
    }

    isSaving = true;
    btnAdd.disabled = true;
    btnWithdraw.disabled = true;

    const now = new Date();
    const timeStr =
      now.toLocaleDateString('en-GB') +
      ' | ' +
      now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const key = makeRecordKey();
    const record = {
      name: cli,
      para: String(rawAmt),
      wasf: note,
      tarex: timeStr,
      color: type,
      uid: currentUid,
      key: key,
    };

    try {
      if (!navigator.onLine) {
        queueOfflineRecord(record);
        if (!overrideFields) {
          inpAmt.value = '';
          inpCli.value = '';
          inpNote.value = '';
          autoResizeNoteInput();
        }
        showToast('بە ئۆفڵاین پاشەکەوتکرا — کە ئینتەرنێت هاتەوە خۆکارانە دەنێردرێت', 'success');
        return true;
      }

      // Online save with timeout fallback so weak store signal never loses data
      await withTimeout(db.ref('casher/' + key).set(record), 4500);
      await withTimeout(
        db.ref('andam/' + currentUid + '/para').transaction((curr) => {
          const currentVal = Number(curr) || 0;
          return type === 'مضاف' ? currentVal + rawAmt : currentVal - rawAmt;
        }),
        4500
      );

      // Reflect saved record immediately in the UI list & local cache
      if (!syncedTransactions.some((t) => t.key === key)) {
        syncedTransactions.push(Object.assign({}, record, { key }));
        saveLocalTxCache(currentUid, syncedTransactions);
        updateBalanceDisplay();
        applySearchFilter();
      }
      if (!overrideFields) {
        inpAmt.value = '';
        inpCli.value = '';
        inpNote.value = '';
        autoResizeNoteInput();
      }
      showToast(type === 'مضاف' ? 'زیادکردن تۆمارکرا' : 'سەرفکردن تۆمارکرا', 'success');
      return true;
    } catch (_) {
      queueOfflineRecord(record);
      if (!overrideFields) {
        inpAmt.value = '';
        inpCli.value = '';
        inpNote.value = '';
        autoResizeNoteInput();
      }
      showToast('ئینتەرنێت لاواز بوو — لە مۆبایل خەزنکرا و خۆکارانە Sync دەبێت', 'success');
      return true;
    } finally {
      isSaving = false;
      btnAdd.disabled = false;
      btnWithdraw.disabled = false;
    }
  }

  // ---------- Smart Offline Table-Aware Receipt Scanner (Tesseract.js + Spatial Grid) ----------
  function showOcrView(view) {
    ocrPickView.classList.add('hidden');
    ocrLoadingView.classList.add('hidden');
    ocrErrorView.classList.add('hidden');
    ocrResultView.classList.add('hidden');
    view.classList.remove('hidden');
  }

  function showOcrError(title, message, allowRetryLocal) {
    ocrErrorTitle.textContent = title;
    ocrErrorMsg.textContent = message;
    ocrLocalFallbackBtn.classList.toggle('hidden', !allowRetryLocal || !lastReceiptFile);
    ocrRetryAiBtn.classList.toggle('hidden', !AI_RECEIPT_WORKER_URL || !lastReceiptFile);
    showOcrView(ocrErrorView);
  }

  function openReceiptModal() {
    receiptModal.classList.remove('hidden');
    showOcrView(ocrPickView);
  }

  function closeReceiptModal() {
    if (isScanning) return;
    receiptModal.classList.add('hidden');
    receiptCameraInput.value = '';
    receiptGalleryInput.value = '';
  }

  function loadTesseractScript() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (tesseractLoadPromise) return tesseractLoadPromise;

    tesseractLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = TESSERACT_CDN;
      s.async = true;
      s.onload = () => {
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error('tesseract_missing'));
      };
      s.onerror = () => {
        tesseractLoadPromise = null;
        reject(new Error('tesseract_load_failed'));
      };
      document.head.appendChild(s);
    });
    return tesseractLoadPromise;
  }

  // Upscale small photos + local adaptive thresholding (handles shadows/glare on thermal paper)
  async function preprocessReceiptImage(file) {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('read_failed'));
      reader.readAsDataURL(file);
    });

    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('img_load_failed'));
      el.src = dataUrl;
    });

    const natW = Math.max(1, img.naturalWidth || 1);
    const natH = Math.max(1, img.naturalHeight || 1);
    let scale = 1;
    if (natW > 2100) scale = 2100 / natW;
    else if (natW < 1300) scale = Math.min(2, 1500 / natW);

    const w = Math.max(1, Math.round(natW * scale));
    const h = Math.max(1, Math.round(natH * scale));

    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = w;
    srcCanvas.height = h;
    const srcCtx = srcCanvas.getContext('2d');
    srcCtx.imageSmoothingEnabled = true;
    srcCtx.imageSmoothingQuality = 'high';
    srcCtx.drawImage(img, 0, 0, w, h);

    // Stage 1: Fast auto-deskew (-9° to +9°) so tilted receipts snap level before grid & OCR
    const skewAngleDeg = estimateReceiptSkewAngle(srcCanvas, w, h);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    if (Math.abs(skewAngleDeg) >= 0.35) {
      const rad = (skewAngleDeg * Math.PI) / 180;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(rad);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(srcCanvas, -w / 2, -h / 2);
      ctx.restore();
    } else {
      ctx.drawImage(srcCanvas, 0, 0);
    }

    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    // Grayscale + 2D integral image for fast local adaptive contrast
    const grays = new Uint8Array(w * h);
    const integral = new Float64Array((w + 1) * (h + 1));
    const stride = w + 1;
    for (let y = 0; y < h; y++) {
      let rowSum = 0;
      const rowOff = y * w;
      const intRow = (y + 1) * stride;
      const intPrev = y * stride;
      for (let x = 0; x < w; x++) {
        const p = rowOff + x;
        const idx = p * 4;
        const g = Math.round(0.299 * d[idx] + 0.587 * d[idx + 1] + 0.114 * d[idx + 2]);
        grays[p] = g;
        rowSum += g;
        integral[intRow + x + 1] = integral[intPrev + x + 1] + rowSum;
      }
    }

    const halfWin = Math.max(12, Math.min(34, Math.round(Math.min(w, h) / 48)));
    const bin = new Uint8Array(w * h); // 1 = dark ink, 0 = white paper
    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - halfWin);
      const y1 = Math.min(h - 1, y + halfWin);
      const rowOff = y * w;
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - halfWin);
        const x1 = Math.min(w - 1, x + halfWin);
        const area = (x1 - x0 + 1) * (y1 - y0 + 1);
        const sum =
          integral[(y1 + 1) * stride + (x1 + 1)] -
          integral[y0 * stride + (x1 + 1)] -
          integral[(y1 + 1) * stride + x0] +
          integral[y0 * stride + x0];
        const mean = sum / area;
        const p = rowOff + x;
        const g = grays[p];
        let v;
        if (g >= mean * 0.91 || g > 215) {
          v = 255;
        } else {
          const ratio = g / Math.max(1, mean * 0.91);
          v = Math.max(0, Math.min(255, Math.round(Math.pow(ratio, 1.55) * 235)));
        }
        bin[p] = v < 165 ? 1 : 0;
        const idx = p * 4;
        d[idx] = v;
        d[idx + 1] = v;
        d[idx + 2] = v;
      }
    }

    // Detect inverted dark total boxes (e.g. white "9,000 د.ع" on solid black rectangle) BEFORE erasing lines
    const invertedBoxes = [];
    {
      const yStart = Math.floor(h * 0.48);
      const yEnd = Math.floor(h * 0.94);
      const minBoxW = Math.floor(w * 0.14);
      const maxBoxW = Math.floor(w * 0.56);
      const minBoxH = Math.max(22, Math.floor(h * 0.02));
      const maxBoxH = Math.floor(h * 0.11);
      const darkRows = [];
      for (let y = yStart; y < yEnd; y += 2) {
        let bestLen = 0;
        let bestX0 = 0;
        let curStart = -1;
        let gapAllow = 0;
        const rowOff = y * w;
        for (let x = Math.floor(w * 0.04); x < Math.floor(w * 0.96); x++) {
          const isDark = grays[rowOff + x] < 105;
          if (isDark) {
            if (curStart < 0) curStart = x;
            gapAllow = 0;
          } else if (curStart >= 0) {
            gapAllow++;
            if (gapAllow > 18) {
              const len = x - gapAllow - curStart;
              if (len >= minBoxW && len <= maxBoxW && len > bestLen) {
                bestLen = len;
                bestX0 = curStart;
              }
              curStart = -1;
              gapAllow = 0;
            }
          }
        }
        if (curStart >= 0) {
          const len = Math.floor(w * 0.96) - curStart;
          if (len >= minBoxW && len <= maxBoxW && len > bestLen) {
            bestLen = len;
            bestX0 = curStart;
          }
        }
        if (bestLen > 0) darkRows.push({ y, x0: bestX0, x1: bestX0 + bestLen });
      }
      // Group consecutive dark row spans into rectangular candidate boxes
      const boxes = [];
      for (const r of darkRows) {
        const last = boxes[boxes.length - 1];
        if (last && r.y - last.y1 <= 8 && Math.abs(r.x0 - last.x0) < w * 0.08 && Math.abs(r.x1 - last.x1) < w * 0.08) {
          last.y1 = r.y;
          last.x0 = Math.min(last.x0, r.x0);
          last.x1 = Math.max(last.x1, r.x1);
        } else {
          boxes.push({ x0: r.x0, y0: r.y, x1: r.x1, y1: r.y });
        }
      }
      for (const b of boxes) {
        const bh = b.y1 - b.y0;
        const bw = b.x1 - b.x0;
        if (bh < minBoxH || bh > maxBoxH || bw < minBoxW) continue;
        // Require interior white-ish text pixels (10% - 48%) so solid black margin isn't picked
        let lightCnt = 0;
        let totalCnt = 0;
        for (let yy = b.y0 + 3; yy < b.y1 - 3; yy += 2) {
          const off = yy * w;
          for (let xx = b.x0 + 6; xx < b.x1 - 6; xx += 2) {
            totalCnt++;
            if (grays[off + xx] > 145) lightCnt++;
          }
        }
        const lightRatio = totalCnt > 0 ? lightCnt / totalCnt : 0;
        if (lightRatio >= 0.06 && lightRatio <= 0.55) {
          invertedBoxes.push({ x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1 });
        }
      }
    }

    // Detect & cleanly erase thin straight table grid lines (keeps text/digits crisp, removes | / l / 1 noise)
    const verticalLines = [];
    const horizontalLines = [];
    const marginX = Math.floor(w * 0.06);
    const colCounts = new Uint16Array(w);
    const vMinRun = Math.max(70, Math.floor(h * 0.14));
    const hMinRun = Math.max(120, Math.floor(w * 0.28));

    // Only examine vertical runs that are genuinely thin lines (not solid hand/table background)
    const eraseMask = new Uint8Array(w * h);
    for (let x = marginX; x < w - marginX; x++) {
      let run = 0;
      let yStartRun = 0;
      for (let y = 0; y <= h; y++) {
        const dark = y < h && bin[y * w + x] === 1;
        if (dark) {
          if (run === 0) yStartRun = y;
          run++;
        } else if (run > 0) {
          if (run >= vMinRun) {
            // Check horizontal thickness: thin table lines are <= 10px wide
            const midY = Math.min(h - 1, yStartRun + Math.floor(run / 2));
            let thick = 0;
            for (let dx = -9; dx <= 9; dx++) {
              const xx = x + dx;
              if (xx >= 0 && xx < w && bin[midY * w + xx] === 1) thick++;
            }
            if (thick <= 12) {
              colCounts[x] = Math.max(colCounts[x], run);
              for (let yy = yStartRun; yy < y; yy++) {
                eraseMask[yy * w + x] = 1;
              }
            }
          }
          run = 0;
        }
      }
    }

    // Cluster detected vertical line peaks into column divider X-coordinates
    const xPeaks = [];
    for (let x = marginX; x < w - marginX; x++) {
      if (colCounts[x] >= vMinRun) {
        const last = xPeaks[xPeaks.length - 1];
        if (last && x - last.x1 <= 18) {
          last.x1 = x;
          last.sumX += x * colCounts[x];
          last.weight += colCounts[x];
          last.maxRun = Math.max(last.maxRun, colCounts[x]);
        } else {
          xPeaks.push({ x0: x, x1: x, sumX: x * colCounts[x], weight: colCounts[x], maxRun: colCounts[x] });
        }
      }
    }
    for (const p of xPeaks) {
      verticalLines.push(Math.round(p.sumX / Math.max(1, p.weight)));
    }

    // Detect & mark long thin horizontal table borders for erasing
    for (let y = 0; y < h; y++) {
      let run = 0;
      let xStartRun = 0;
      const rowOff = y * w;
      for (let x = marginX; x <= w - marginX; x++) {
        const dark = x < w - marginX && bin[rowOff + x] === 1;
        if (dark) {
          if (run === 0) xStartRun = x;
          run++;
        } else if (run > 0) {
          if (run >= hMinRun) {
            const midX = Math.min(w - 1, xStartRun + Math.floor(run / 2));
            let thick = 0;
            for (let dy = -9; dy <= 9; dy++) {
              const yy = y + dy;
              if (yy >= 0 && yy < h && bin[yy * w + midX] === 1) thick++;
            }
            if (thick <= 12) {
              horizontalLines.push(y);
              for (let xx = xStartRun; xx < x; xx++) {
                eraseMask[rowOff + xx] = 1;
              }
            }
          }
          run = 0;
        }
      }
    }

    // Apply border erasure softly (only white-out pixels that are strictly part of thin lines, not inside letters)
    if (verticalLines.length >= 2 || horizontalLines.length >= 2) {
      for (let y = 1; y < h - 1; y++) {
        const rowOff = y * w;
        for (let x = 1; x < w - 1; x++) {
          const p = rowOff + x;
          if (!eraseMask[p]) continue;
          // Dilate erasure by 1px horizontally/vertically ONLY if adjacent dark pixels are sparse
          const idx = p * 4;
          d[idx] = 255;
          d[idx + 1] = 255;
          d[idx + 2] = 255;
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // Keep an un-erased grayscale copy for clean inverted-box cropping
    const grayCanvas = document.createElement('canvas');
    grayCanvas.width = w;
    grayCanvas.height = h;
    const gctx = grayCanvas.getContext('2d');
    const gImg = gctx.createImageData(w, h);
    for (let i = 0, p = 0; p < grays.length; p++, i += 4) {
      const gv = grays[p];
      gImg.data[i] = gv;
      gImg.data[i + 1] = gv;
      gImg.data[i + 2] = gv;
      gImg.data[i + 3] = 255;
    }
    gctx.putImageData(gImg, 0, 0);

    // Cluster detected horizontal lines into clean unique row-divider Y positions
    const clusteredH = [];
    for (const hy of horizontalLines) {
      const last = clusteredH[clusteredH.length - 1];
      if (last && hy - last.y1 <= 10) {
        last.y1 = hy;
        last.sum += hy;
        last.cnt++;
      } else {
        clusteredH.push({ y0: hy, y1: hy, sum: hy, cnt: 1 });
      }
    }
    const rowDividers = clusteredH.map((c) => Math.round(c.sum / Math.max(1, c.cnt)));

    return {
      previewUrl: dataUrl,
      processedCanvas: canvas,
      grayCanvas,
      width: w,
      height: h,
      skewAngleDeg,
      tableGrid: { verticalLines, horizontalLines: rowDividers },
      invertedBoxes,
    };
  }

  // Fast horizontal-projection variance skew estimator (-9° to +9°, accurate to ~0.15°)
  function estimateReceiptSkewAngle(srcCanvas, w, h) {
    try {
      const sw = Math.min(380, Math.max(180, Math.round(w * 0.28)));
      const sh = Math.max(160, Math.round((h / Math.max(1, w)) * sw));
      const small = document.createElement('canvas');
      small.width = sw;
      small.height = sh;
      const sctx = small.getContext('2d');
      sctx.drawImage(srcCanvas, 0, 0, sw, sh);
      const sd = sctx.getImageData(0, 0, sw, sh).data;

      // Focus on central receipt region (avoids fingers/background edges skewing the projection)
      const x0 = Math.floor(sw * 0.14);
      const x1 = Math.floor(sw * 0.86);
      const y0 = Math.floor(sh * 0.16);
      const y1 = Math.floor(sh * 0.84);
      const pointsX = [];
      const pointsY = [];
      // Quick adaptive threshold per row band
      let lumSum = 0;
      let lumCnt = 0;
      for (let y = y0; y < y1; y += 2) {
        for (let x = x0; x < x1; x += 2) {
          const i = (y * sw + x) * 4;
          lumSum += 0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2];
          lumCnt++;
        }
      }
      const meanLum = lumCnt > 0 ? lumSum / lumCnt : 180;
      const inkCutoff = Math.max(55, meanLum * 0.76);
      for (let y = y0; y < y1; y += 2) {
        for (let x = x0; x < x1; x += 2) {
          const i = (y * sw + x) * 4;
          const g = 0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2];
          if (g < inkCutoff) {
            pointsX.push(x - sw / 2);
            pointsY.push(y - sh / 2);
          }
        }
      }
      if (pointsX.length < 180) return 0;

      const scoreAngle = (deg) => {
        const rad = (deg * Math.PI) / 180;
        const sinA = Math.sin(rad);
        const cosA = Math.cos(rad);
        const bins = new Int32Array(sh + 80);
        const offset = Math.floor(bins.length / 2);
        for (let k = 0; k < pointsX.length; k++) {
          const ry = Math.round(pointsX[k] * sinA + pointsY[k] * cosA) + offset;
          if (ry >= 0 && ry < bins.length) bins[ry]++;
        }
        // Sum of squared adjacent differences strongly peaks when table lines & text rows are flat
        let score = 0;
        for (let b = 1; b < bins.length; b++) {
          const diff = bins[b] - bins[b - 1];
          score += diff * diff;
        }
        return score;
      };

      const baseScore = scoreAngle(0);
      let bestDeg = 0;
      let bestScore = baseScore;
      for (let deg = -8.5; deg <= 8.5; deg += 0.5) {
        const sc = scoreAngle(deg);
        if (sc > bestScore) {
          bestScore = sc;
          bestDeg = deg;
        }
      }
      const center = bestDeg;
      for (let deg = center - 0.6; deg <= center + 0.6; deg += 0.15) {
        const sc = scoreAngle(deg);
        if (sc > bestScore) {
          bestScore = sc;
          bestDeg = deg;
        }
      }
      // Require meaningful sharpness improvement so straight receipts aren't rotated unnecessarily
      if (bestScore < baseScore * 1.04) return 0;
      return Math.round(bestDeg * 100) / 100;
    } catch (_) {
      return 0;
    }
  }

  function parseNumberToken(token) {
    if (!token) return null;
    let t = normalizeDigits(String(token))
      .replace(/[Oo]/g, '0')
      .replace(/[Il|]/g, '1')
      .replace(/[^\d.,]/g, '');
    if (!t || !/\d/.test(t)) return null;

    // Handle Iraqi thousand separators like 25,000 or 25.000 or 1.250.000
    const dots = (t.match(/\./g) || []).length;
    const commas = (t.match(/,/g) || []).length;

    if (commas > 0 && dots === 0) {
      if (/^\d{1,3}(,\d{3})+$/.test(t)) {
        t = t.replace(/,/g, '');
      } else if (/^\d+,\d{1,2}$/.test(t)) {
        t = t.replace(',', '.');
      } else {
        t = t.replace(/,/g, '');
      }
    } else if (dots > 0 && commas === 0) {
      if (/^\d{1,3}(\.\d{3})+$/.test(t)) {
        t = t.replace(/\./g, '');
      } else if (dots > 1) {
        t = t.replace(/\./g, '');
      }
    } else if (commas > 0 && dots > 0) {
      const lastComma = t.lastIndexOf(',');
      const lastDot = t.lastIndexOf('.');
      if (lastDot > lastComma) {
        t = t.replace(/,/g, '');
      } else {
        t = t.replace(/\./g, '').replace(',', '.');
      }
    }

    const num = Number(t);
    if (!Number.isFinite(num) || num <= 0 || num > 500000000) return null;
    return Math.round(num * 100) / 100;
  }

  function isLikelyNoiseNumber(raw) {
    const clean = normalizeDigits(String(raw || ''));
    const digitsOnly = clean.replace(/[^\d]/g, '');
    if (!digitsOnly) return true;
    // Barcodes, phone numbers (0750...), or 10+ digit IDs
    if (digitsOnly.length >= 10) return true;
    if (/^07\d{7,}$/.test(digitsOnly)) return true;
    return false;
  }

  function extractLineAmounts(line) {
    // Join Iraqi space-separated thousands inside a text line (e.g. "25 000" -> "25000")
    const clean = normalizeDigits(String(line || '')).replace(
      /\b(\d{1,3})\s+(000|250|500|750)\b/g,
      '$1$2'
    );
    const matches = clean.match(/\d[\d.,]{0,14}/g) || [];
    const results = [];
    for (const raw of matches) {
      if (isLikelyNoiseNumber(raw)) continue;
      const val = parseNumberToken(raw);
      if (val !== null) results.push(val);
    }
    return results;
  }

  // Group Tesseract bounding-box words into visual horizontal rows & spatial columns
  function buildVisualRows(ocrData) {
    const rawWords = [];
    if (ocrData && Array.isArray(ocrData.words) && ocrData.words.length) {
      for (const w of ocrData.words) rawWords.push(w);
    } else if (ocrData && Array.isArray(ocrData.lines)) {
      for (const ln of ocrData.lines) {
        if (ln && Array.isArray(ln.words)) {
          for (const w of ln.words) rawWords.push(w);
        }
      }
    }

    const words = rawWords
      .filter((w) => w && typeof w.text === 'string' && w.text.trim() && w.bbox)
      .map((w) => {
        const text = w.text.trim();
        const x0 = Number(w.bbox.x0) || 0;
        const y0 = Number(w.bbox.y0) || 0;
        const x1 = Number(w.bbox.x1) || x0 + 1;
        const y1 = Number(w.bbox.y1) || y0 + 1;
        return {
          text,
          x0,
          y0,
          x1,
          y1,
          cx: (x0 + x1) / 2,
          cy: (y0 + y1) / 2,
          h: Math.max(4, y1 - y0),
          conf: Number(w.confidence) || 0,
        };
      })
      .filter((w) => w.h >= 4 && w.h < 220);

    // Fallback to flat text splitting if Tesseract returned no word bounding boxes
    if (!words.length) {
      const textLines = String((ocrData && ocrData.text) || '')
        .split(/\r?\n/)
        .map((l) => l.replace(/\s+/g, ' ').trim())
        .filter(Boolean);
      return {
        medianH: 20,
        rows: textLines.map((line, i) => ({
          idx: i,
          y0: i * 28,
          y1: i * 28 + 20,
          cy: i * 28 + 10,
          words: [],
          cells: line.split(/\s{2,}/).map((c, j) => ({ text: c, x0: j * 100, x1: j * 100 + 80, cx: j * 100 + 40 })),
          rawLine: line,
          hasBbox: false,
        })),
      };
    }

    // Median word height sets vertical row-clustering tolerance
    const heights = words.map((w) => w.h).sort((a, b) => a - b);
    const medianH = heights[Math.floor(heights.length / 2)] || 20;
    const rowTol = Math.max(medianH * 0.56, 8);

    const sorted = words.slice().sort((a, b) => a.cy - b.cy || a.x0 - b.x0);
    const rows = [];
    for (const w of sorted) {
      let bestRow = null;
      let bestDist = Infinity;
      for (let i = rows.length - 1; i >= Math.max(0, rows.length - 4); i--) {
        const d = Math.abs(w.cy - rows[i].cy);
        if (d <= rowTol && d < bestDist) {
          bestDist = d;
          bestRow = rows[i];
        }
      }
      if (bestRow) {
        bestRow.words.push(w);
        const n = bestRow.words.length;
        bestRow.cy = (bestRow.cy * (n - 1) + w.cy) / n;
        bestRow.y0 = Math.min(bestRow.y0, w.y0);
        bestRow.y1 = Math.max(bestRow.y1, w.y1);
      } else {
        rows.push({
          idx: rows.length,
          y0: w.y0,
          y1: w.y1,
          cy: w.cy,
          words: [w],
          cells: [],
          rawLine: '',
          hasBbox: true,
        });
      }
    }

    const colGapTol = Math.max(medianH * 1.15, 18);
    rows.sort((a, b) => a.cy - b.cy);
    rows.forEach((row, rIdx) => {
      row.idx = rIdx;
      row.words.sort((a, b) => a.x0 - b.x0);
      // Merge adjacent words into visual cells (separated by true column gaps)
      const cells = [];
      for (const w of row.words) {
        const prev = cells[cells.length - 1];
        if (prev && w.x0 - prev.x1 <= colGapTol) {
          prev.text += ' ' + w.text;
          prev.x1 = Math.max(prev.x1, w.x1);
          prev.cx = (prev.x0 + prev.x1) / 2;
          prev.words.push(w);
        } else {
          cells.push({ text: w.text, x0: w.x0, x1: w.x1, cx: w.cx, words: [w] });
        }
      }
      row.cells = cells;
      const joinedLtr = row.words.map((w) => w.text).join(' ').replace(/\s+/g, ' ').trim();
      const hasArabicChars = /[\u0600-\u06FF]/.test(joinedLtr);
      if (hasArabicChars) {
        // Check if the row is predominantly Arabic/Kurdish so multi-word phrases keep natural RTL reading order
        const rtlWords = row.words.slice().sort((a, b) => b.x0 - a.x0);
        row.rawLine = rtlWords.map((w) => w.text).join(' ').replace(/\s+/g, ' ').trim();
      } else {
        row.rawLine = joinedLtr;
      }
    });

    return { medianH, rows };
  }

  function isPureNumericToken(text) {
    const norm = normalizeDigits(String(text || '')).trim();
    if (!norm) return false;
    // Strip currency symbols / punctuation around numbers
    const stripped = norm.replace(/(IQD|ID|USD|د\.?ع|دينار|دینار|\$|€|£)/gi, '').trim();
    return /^\d[\d.,]*$/.test(stripped);
  }

  function extractRowNumericTokens(row) {
    const tokens = [];
    if (row.hasBbox && row.words.length) {
      for (let i = 0; i < row.words.length; i++) {
        const w = row.words[i];
        const norm = normalizeDigits(w.text).replace(/(IQD|ID|USD|د\.?ع|دينار|دینار|\$|€|£|:|=)/gi, '').trim();
        // Join split Iraqi thousand pair like "25" + "000" when closely spaced
        if (
          /^\d{1,3}$/.test(norm) &&
          i + 1 < row.words.length
        ) {
          const next = row.words[i + 1];
          const nextNorm = normalizeDigits(next.text).replace(/(IQD|ID|USD|د\.?ع|دينار|دینار|\$|€|£|:|=)/gi, '').trim();
          const gap = next.x0 - w.x1;
          if (/^(000|250|500|750)$/.test(nextNorm) && gap >= -4 && gap < w.h * 0.9) {
            const joined = norm + nextNorm;
            const val = parseNumberToken(joined);
            if (val !== null) {
              tokens.push({ val, raw: joined, x0: w.x0, x1: next.x1, cx: (w.x0 + next.x1) / 2, wordIdx: [i, i + 1] });
              i++;
              continue;
            }
          }
        }
        if (/^\d[\d.,]{0,14}$/.test(norm) && !isLikelyNoiseNumber(norm)) {
          const val = parseNumberToken(norm);
          if (val !== null) {
            tokens.push({ val, raw: norm, x0: w.x0, x1: w.x1, cx: w.cx, wordIdx: [i] });
          }
        }
      }
      return tokens;
    }

    // Flat-line fallback
    const clean = normalizeDigits(row.rawLine).replace(/\b(\d{1,3})\s+(000|250|500|750)\b/g, '$1$2');
    const matches = clean.match(/\d[\d.,]{0,14}/g) || [];
    matches.forEach((raw, i) => {
      if (isLikelyNoiseNumber(raw)) return;
      const val = parseNumberToken(raw);
      if (val !== null) tokens.push({ val, raw, x0: i * 100, x1: i * 100 + 60, cx: i * 100 + 30, wordIdx: [] });
    });
    return tokens;
  }

  function extractRowNameText(row, skipWordIdxSet) {
    let raw;
    if (row.hasBbox && row.words.length && skipWordIdxSet && skipWordIdxSet.size) {
      raw = row.words
        .filter((_, idx) => !skipWordIdxSet.has(idx))
        .map((w) => w.text)
        .join(' ');
    } else {
      raw = row.rawLine;
    }
    return normalizeDigits(raw)
      .replace(/^\s*\d{1,3}\s*[.)\-–—#]\s*/g, '')
      .replace(/(\d[\d.,]{0,14}\s*[*xX×]\s*\d[\d.,]{0,14}(?:\s*=\s*\d[\d.,]{0,14})?)/g, ' ')
      .replace(/\b\d[\d.,]{0,14}\b/g, ' ')
      .replace(/[=$€£:|*×_~^`]+/g, ' ')
      .replace(/\b(IQD|ID|USD|د\.?ع|دينار|دینار)\b/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Parse Arabic written-word currency totals (e.g. "خمسة عشر الف و خمسمائة و خمسون دينار عراقي" -> 15550)
  function parseArabicNumberWords(text) {
    const clean = String(text || '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[^\u0600-\u06FF\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!/(الف|الاف|الوف|مليون|مائه|مئه|ميتين|خمسمائه|دينار|دینار)/i.test(clean)) return 0;

    const units = {
      واحد: 1, واحده: 1, احد: 1, احدي: 1,
      اثنان: 2, اثنين: 2, اثنا: 2, اثني: 2, اثنتان: 2, اثنتا: 2, اثنتي: 2, اتنين: 2, ثنين: 2,
      ثلاثه: 3, ثلاث: 3, اربعه: 4, اربع: 4, خمسه: 5, خمس: 5,
      سته: 6, ست: 6, سبعه: 7, سبع: 7, ثمانيه: 8, ثماني: 8, ثمان: 8,
      تسعه: 9, تسع: 9, عشره: 10, عشر: 10,
    };
    const tens = {
      عشرون: 20, عشرين: 20, ثلاثون: 30, ثلاثين: 30,
      اربعون: 40, اربعين: 40, خمسون: 50, خمسين: 50,
      ستون: 60, ستين: 60, سبعون: 70, سبعين: 70,
      ثمانون: 80, ثمانين: 80, تسعون: 90, تسعين: 90,
    };
    const hundreds = {
      مائه: 100, مئه: 100, ميه: 100,
      مائتان: 200, مائتين: 200, مئتان: 200, مئتين: 200, ميتان: 200, ميتين: 200,
      ثلاثمائه: 300, ثلاثمئه: 300, اربعمائه: 400, اربعمئه: 400,
      خمسمائه: 500, خمسمئه: 500, ستمائه: 600, ستمئه: 600,
      سبعمائه: 700, سبعمئه: 700, ثمانمائه: 800, ثمانمئه: 800,
      تسعمائه: 900, تسعمئه: 900,
    };

    const rawTokens = clean.split(' ').filter((tok) => tok && tok !== 'و');
    let total = 0;
    let current = 0;
    let sawNum = false;
    for (let tok of rawTokens) {
      if (tok.startsWith('و') && tok.length > 2 && !units[tok] && !tens[tok] && !hundreds[tok]) {
        tok = tok.slice(1);
      }
      if (units[tok] !== undefined) {
        current += units[tok];
        sawNum = true;
      } else if (tens[tok] !== undefined) {
        current += tens[tok];
        sawNum = true;
      } else if (hundreds[tok] !== undefined) {
        current += hundreds[tok];
        sawNum = true;
      } else if (tok === 'الف' || tok === 'آلف') {
        total += (current > 0 ? current : 1) * 1000;
        current = 0;
        sawNum = true;
      } else if (tok === 'الفان' || tok === 'الفين') {
        total += 2000;
        current = 0;
        sawNum = true;
      } else if (tok === 'الاف' || tok === 'الوف') {
        total += (current > 0 ? current : 1) * 1000;
        current = 0;
        sawNum = true;
      } else if (tok === 'مليون') {
        total += (current > 0 ? current : 1) * 1000000;
        current = 0;
        sawNum = true;
      } else if (tok === 'دينار' || tok === 'عراقي' || tok === 'دینار') {
        break;
      }
    }
    const result = total + current;
    return sawNum && result >= 250 && result <= 500000000 ? result : 0;
  }

  // Strip unit-attached product sizes/weights inside item names (e.g. "700مل", "1.5 لتر", "48 غم", "10 عدد")
  function stripEmbeddedProductSpecs(text) {
    return normalizeDigits(String(text || ''))
      .replace(/\b\d+(?:[.,]\d+)?\s*(?:غم|غ|مل|لتر|ل|كغم|كجم|كيلو|غرام|جرام|متر|سم|حبه|حبة|قطعه|قطعة|باكيت|علبه|علبة|عدد|g|gm|gr|kg|ml|ltr|oz|cm|mm|pcs)\b/gi, ' ')
      .replace(/\b\d+(?:[.,]\d+)?(?:غم|مل|لتر|كغم|كجم|g|gm|kg|ml|ltr)\b/gi, ' ');
  }

  // Normalize Arabic/Kurdish header words (strips diacritics, tatweel, border artifacts, unifies letters)
  function normalizeHeaderText(text) {
    return String(text || '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // diacritics & tatweel
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/[ىيیئ]/g, 'ي')
      .replace(/[كکگ]/g, 'ك')
      .replace(/[پ]/g, 'ب')
      .replace(/[ۆ]/g, 'و')
      .replace(/[ە]/g, 'ه')
      .replace(/[ێ]/g, 'ي')
      .replace(/[ڵ]/g, 'ل')
      .replace(/[ڕ]/g, 'ر')
      .replace(/[|/\\:•\-(),.[\]{}!_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function editDistanceSmall(a, b) {
    if (a === b) return 0;
    const la = a.length;
    const lb = b.length;
    if (!la || !lb || Math.abs(la - lb) > 2) return 9;
    const dp = new Array(lb + 1);
    for (let j = 0; j <= lb; j++) dp[j] = j;
    for (let i = 1; i <= la; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= lb; j++) {
        const cur = dp[j];
        dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = cur;
      }
    }
    return dp[lb];
  }

  function detectHeaderRole(text) {
    const t = normalizeHeaderText(text);
    if (!t) return null;
    // Exclude grand total / footer / metadata phrases so they never masquerade as column headers
    if (/(كوي كشتي|المجموع الكلي|مجموع كلي|ناونيشان|كومبانيا|مشتريات|اسم الزبون|اسم النظم|grand total|net total|sub total)/i.test(t)) {
      return null;
    }
    const pad = ' ' + t + ' ';
    // 1. Exact phrase & keyword matching (Kurdish Sorani, Arabic, English)
    if (/(اسم الصنف|اسم الطلب|اسم الماده|نوع الطلب|تفاصيل الطلب|ناوي كالا|ناوي يايتم|ناوي ايتم|ناوي شت|\s(الصنف|صنف|الطلب|طلب|الماده|ماده|المواد|المنتج|البيان|البند|الاسم|اسم|الوصف|التفاصيل|تفاصيل|يايتم|يايتهم|ايتم|ايتهم|كالا|بهرههم|برهم|ناو|شت)\s|\b(item|items|desc|description|product|goods|name|article)\b)/i.test(pad)) {
      return 'name';
    }
    if (/(سعر تاك|سعري تاك|نرخ تاك|نرخي تاك|سعر المفرد|سعر الوحده|سعر البيع|\s(السعر|سعر|نرخ|برايس|مفرد)\s|\b(unit price|u price|price|rate|each|prc)\b)/i.test(pad)) {
      return 'unit';
    }
    if (/(\s(الكميه|كميه|العدد|عدد|العد|كمي|بر|ژماره|دانه|تعداد|كم)\s|\b(qty|quantity|count|cnt|pcs|nos|qnt)\b)/i.test(pad)) {
      return 'qty';
    }
    if (/(\s(المجموع|مجموع|الاجمالي|اجمالي|القيمه|المبلغ|الصافي|كوي|كو)\s|\b(amount|amt|total|tot|sum|value|net)\b)/i.test(pad)) {
      return 'total';
    }
    if (/(\s(م|ت|تسلسل|رقم|#)\s|\b(no|sr|seq|sn)\b)/i.test(pad)) {
      return 'serial';
    }

    // 2. Fuzzy OCR-typo fallback for single Arabic/Kurdish/English header tokens
    const parts = t.split(' ').filter((p) => p.length >= 3);
    const fuzzyMap = [
      ['qty', ['الكميه', 'كميه', 'العدد', 'عدد']],
      ['unit', ['السعر', 'سعر', 'price', 'برايس']],
      ['total', ['المجموع', 'مجموع', 'الاجمالي', 'اجمالي', 'total', 'amount']],
      ['name', ['الصنف', 'الطلب', 'الماده', 'البيان', 'items', 'item', 'description', 'ناو']],
    ];
    for (const p of parts) {
      for (const [role, vocab] of fuzzyMap) {
        for (const v of vocab) {
          const maxDist = v.length >= 6 ? 2 : 1;
          if (editDistanceSmall(p, v) <= maxDist) return role;
        }
      }
    }
    return null;
  }

  function detectTableHeader(rows, verticalLines) {
    const scanLimit = Math.min(rows.length, Math.max(12, Math.ceil(rows.length * 0.58)));
    let best = null;
    for (let i = 0; i < scanLimit; i++) {
      const row = rows[i];
      // Ignore stray single-digit/border noise ("1", "|") in header row; reject only real price rows
      const realNums = extractRowNumericTokens(row).filter((tok) => tok.val >= 20 || /\d[.,]\d/.test(tok.raw));
      if (realNums.length >= 1) continue;
      const normRaw = normalizeHeaderText(row.rawLine);
      if (/(كوي كشتي|المجموع الكلي|grand total|net total|اسم النظم|الزبون)/i.test(normRaw)) continue;

      const found = [];
      const seenRoles = new Set();

      // Method 1: Scan word-by-word with RTL & LTR adjacent-pair lookahead
      if (row.hasBbox && row.words.length) {
        const pairLeadRe = /^(اسم|نوع|تفاصيل|سعر|سعري|نرخ|نرخي|ناوي|unit|u)\s+|\s+(price|total)$/i;
        for (let wi = 0; wi < row.words.length; wi++) {
          const w = row.words[wi];
          const wNorm = normalizeHeaderText(w.text);
          if (!wNorm) continue;
          const next = row.words[wi + 1];
          if (next && next.x0 - w.x1 < w.h * 2.8) {
            const nNorm = normalizeHeaderText(next.text);
            const pairLtr = wNorm + ' ' + nNorm;
            const pairRtl = nNorm + ' ' + wNorm;
            const matchedPair = pairLeadRe.test(pairLtr)
              ? pairLtr
              : pairLeadRe.test(pairRtl)
                ? pairRtl
                : '';
            const pairRole = matchedPair ? detectHeaderRole(matchedPair) : null;
            if (pairRole && !seenRoles.has(pairRole)) {
              seenRoles.add(pairRole);
              found.push({
                role: pairRole,
                cx: (w.x0 + next.x1) / 2,
                x0: w.x0,
                x1: next.x1,
                text: w.text + ' ' + next.text,
              });
              wi++;
              continue;
            }
          }
          const role = detectHeaderRole(wNorm);
          if (role && !seenRoles.has(role)) {
            seenRoles.add(role);
            found.push({ role, cx: w.cx, x0: w.x0, x1: w.x1, text: w.text });
          }
        }
      }

      // Method 2: If vertical grid lines exist, also inspect text grouped inside each cell (catches split headers)
      if (Array.isArray(verticalLines) && verticalLines.length >= 3 && row.hasBbox && row.words.length) {
        for (let g = 0; g < verticalLines.length - 1; g++) {
          const lx = verticalLines[g];
          const rx = verticalLines[g + 1];
          if (rx - lx < 20) continue;
          const cellWords = row.words.filter((w) => w.cx >= lx && w.cx <= rx);
          if (!cellWords.length) continue;
          const rtlCellText = cellWords.slice().sort((a, b) => b.x0 - a.x0).map((w) => w.text).join(' ');
          const role = detectHeaderRole(rtlCellText);
          if (role && !seenRoles.has(role)) {
            seenRoles.add(role);
            found.push({
              role,
              cx: (lx + rx) / 2,
              x0: lx,
              x1: rx,
              text: rtlCellText,
            });
          }
        }
      }

      const numRoleCount = found.filter((c) => c.role === 'unit' || c.role === 'qty' || c.role === 'total').length;
      const hasName = found.some((c) => c.role === 'name');
      if (found.length >= 2 && numRoleCount >= 1) {
        const score = found.length * 10 + numRoleCount * 6 + (hasName ? 5 : 0);
        if (!best || score > best.score) {
          found.sort((a, b) => a.cx - b.cx);
          best = { rowIdx: i, columns: found, score };
        }
      }
    }
    return best;
  }

  // Compute strict non-overlapping [xLeft, xRight] boundaries AND preserve physical grid columns missing a header word!
  function buildColumnRanges(headerCols, verticalLines, imgWidth) {
    const sorted = headerCols.slice().sort((a, b) => a.cx - b.cx);
    const hasMatchingGrid =
      Array.isArray(verticalLines) &&
      verticalLines.length >= 3 &&
      verticalLines.length <= Math.max(8, sorted.length + 4);

    if (hasMatchingGrid) {
      // Build every physical vertical band between adjacent grid lines, then attach detected header roles
      const bands = [];
      for (let g = 0; g < verticalLines.length - 1; g++) {
        const xLeft = verticalLines[g];
        const xRight = verticalLines[g + 1];
        if (xRight - xLeft < 24) continue;
        bands.push({ xLeft, xRight, cx: (xLeft + xRight) / 2, role: 'unknown', text: '' });
      }
      if (bands.length >= 2 && bands.length <= 7) {
        const usedBands = new Set();
        for (const col of sorted) {
          const hitIdx = bands.findIndex((b, bi) => !usedBands.has(bi) && col.cx >= b.xLeft && col.cx <= b.xRight);
          if (hitIdx >= 0) {
            bands[hitIdx].role = col.role;
            bands[hitIdx].text = col.text;
            bands[hitIdx].cx = col.cx;
            usedBands.add(hitIdx);
          }
        }
        // Only use full grid bands if at least 2 header roles mapped into them cleanly
        if (usedBands.size >= 2) {
          return bands;
        }
      }
    }

    const ranges = sorted.map((col, i) => {
      let xLeft;
      let xRight;
      if (hasMatchingGrid) {
        const leftLine = verticalLines.filter((lx) => lx <= col.cx).pop();
        const rightLine = verticalLines.find((lx) => lx >= col.cx);
        xLeft = leftLine !== undefined ? leftLine : i === 0 ? 0 : (sorted[i - 1].cx + col.cx) / 2;
        xRight = rightLine !== undefined ? rightLine : i === sorted.length - 1 ? imgWidth || 9999 : (col.cx + sorted[i + 1].cx) / 2;
      } else {
        xLeft = i === 0 ? 0 : (sorted[i - 1].cx + col.cx) / 2;
        xRight = i === sorted.length - 1 ? imgWidth || 9999 : (col.cx + sorted[i + 1].cx) / 2;
      }
      return { ...col, xLeft, xRight };
    });

    // Guarantee zero overlap between adjacent columns
    for (let i = 0; i < ranges.length - 1; i++) {
      if (ranges[i].xRight > ranges[i + 1].xLeft) {
        const mid = (ranges[i].cx + ranges[i + 1].cx) / 2;
        ranges[i].xRight = mid;
        ranges[i + 1].xLeft = mid;
      }
    }
    return ranges;
  }

  // AI-like vertical column verification: infers missing/unrecognized header columns from the numbers underneath!
  function inferMissingColumnRoles(colRanges, candidateRows, isUsd) {
    if (!colRanges || !colRanges.length || !candidateRows.length) return colRanges;
    const cols = colRanges.map((c) => ({ ...c }));
    const existingRoles = new Set(cols.map((c) => c.role).filter((r) => r && r !== 'unknown'));

    // Measure text/number statistics vertically inside each column
    const stats = cols.map((col, idx) => {
      const nums = [];
      let alphaWords = 0;
      let totalWords = 0;
      let seqMatches = 0;
      let lastInt = 0;
      let avgWidth = col.xRight - col.xLeft;
      for (const row of candidateRows) {
        if (!row.hasBbox || !row.words.length) continue;
        const cWords = row.words.filter((w) => w.cx >= col.xLeft && w.cx <= col.xRight);
        for (const w of cWords) {
          totalWords++;
          if (/[\u0600-\u06FFa-zA-Z]{2,}/.test(w.text)) alphaWords++;
          const norm = normalizeDigits(w.text).replace(/[Oo]/g, '0').replace(/[Ss]/g, '5').replace(/[^\d.,]/g, '');
          if (norm && !isLikelyNoiseNumber(norm)) {
            const val = parseNumberToken(norm);
            if (val !== null) {
              nums.push({ rowIdx: row.idx, val });
              if (Number.isInteger(val) && val > 0 && val === lastInt + 1) seqMatches++;
              if (Number.isInteger(val)) lastInt = val;
            }
          }
        }
      }
      const numVals = nums.map((x) => x.val).sort((a, b) => a - b);
      const medianNum = numVals.length ? numVals[Math.floor(numVals.length / 2)] : 0;
      const maxNum = numVals.length ? numVals[numVals.length - 1] : 0;
      const intRatio = numVals.length ? numVals.filter((v) => Number.isInteger(v)).length / numVals.length : 0;
      return { idx, nums, numVals, medianNum, maxNum, intRatio, alphaWords, totalWords, seqMatches, avgWidth };
    });

    // Assign any 'unknown' physical grid bands by reading what actually lives underneath them
    const unknowns = cols.map((c, i) => (c.role === 'unknown' ? i : -1)).filter((i) => i >= 0);
    if (unknowns.length > 0) {
      // Widest alpha-rich column becomes 'name' if missing
      if (!existingRoles.has('name')) {
        const nameCand = unknowns
          .map((i) => stats[i])
          .filter((s) => s.alphaWords >= 2)
          .sort((a, b) => b.alphaWords * 3 + b.avgWidth - (a.alphaWords * 3 + a.avgWidth))[0];
        if (nameCand) {
          cols[nameCand.idx].role = 'name';
          existingRoles.add('name');
        }
      }
      // Sequential 1,2,3... narrow column becomes 'serial'
      if (!existingRoles.has('serial')) {
        const serCand = unknowns
          .filter((i) => cols[i].role === 'unknown')
          .map((i) => stats[i])
          .filter((s) => s.seqMatches >= 2 && s.maxNum <= 100 && s.alphaWords === 0)
          .sort((a, b) => b.seqMatches - a.seqMatches)[0];
        if (serCand) {
          cols[serCand.idx].role = 'serial';
          existingRoles.add('serial');
        }
      }
      // Small-integer column (median <= 15) becomes 'qty' if missing
      if (!existingRoles.has('qty')) {
        const qtyCand = unknowns
          .filter((i) => cols[i].role === 'unknown')
          .map((i) => stats[i])
          .filter((s) => s.numVals.length >= 1 && s.intRatio >= 0.85 && s.medianNum > 0 && s.medianNum <= 15 && (isUsd || s.maxNum < 200))
          .sort((a, b) => a.medianNum - b.medianNum)[0];
        if (qtyCand) {
          cols[qtyCand.idx].role = 'qty';
          existingRoles.add('qty');
        }
      }
      // Remaining numeric unknowns -> 'total' / 'unit'
      for (const i of unknowns) {
        if (cols[i].role !== 'unknown') continue;
        const s = stats[i];
        if (s.numVals.length === 0 && s.alphaWords >= 1 && !existingRoles.has('name')) {
          cols[i].role = 'name';
          existingRoles.add('name');
        } else if (s.numVals.length >= 1) {
          if (!existingRoles.has('unit')) {
            cols[i].role = 'unit';
            existingRoles.add('unit');
          } else if (!existingRoles.has('total')) {
            cols[i].role = 'total';
            existingRoles.add('total');
          }
        }
      }
    }

    // Cross-column arithmetic sanity check: if we have qty/unit/total columns, verify their roles match row math!
    const qIdx = cols.findIndex((c) => c.role === 'qty');
    const uIdx = cols.findIndex((c) => c.role === 'unit');
    const tIdx = cols.findIndex((c) => c.role === 'total');
    if (qIdx >= 0 && uIdx >= 0 && tIdx >= 0) {
      const tol = isUsd ? 0.15 : 250;
      const byRow = (ci) => {
        const m = new Map();
        for (const it of stats[ci].nums) m.set(it.rowIdx, it.val);
        return m;
      };
      const maps = { q: byRow(qIdx), u: byRow(uIdx), t: byRow(tIdx) };
      const testPerm = (mq, mu, mt) => {
        let hits = 0;
        let checks = 0;
        for (const [rId, qv] of mq.entries()) {
          if (mu.has(rId) && mt.has(rId)) {
            checks++;
            if (Math.abs(qv * mu.get(rId) - mt.get(rId)) <= tol && qv > 0 && qv <= 200) hits++;
          }
        }
        return { hits, checks };
      };
      const cur = testPerm(maps.q, maps.u, maps.t);
      const swapUT = testPerm(maps.q, maps.t, maps.u);
      const swapQU = testPerm(maps.u, maps.q, maps.t);
      if (swapUT.checks >= 2 && swapUT.hits > cur.hits + 1) {
        cols[uIdx].role = 'total';
        cols[tIdx].role = 'unit';
      } else if (swapQU.checks >= 2 && swapQU.hits > cur.hits + 1) {
        cols[qIdx].role = 'unit';
        cols[uIdx].role = 'qty';
      }
    }

    return cols.filter((c) => c.role !== 'unknown');
  }

  function findColumnForX(colRanges, cx) {
    for (const c of colRanges) {
      if (cx >= c.xLeft && cx <= c.xRight) return c;
    }
    // Nearest fallback only within reasonable distance
    let best = null;
    let bestDist = Infinity;
    for (const c of colRanges) {
      const dist = Math.min(Math.abs(cx - c.xLeft), Math.abs(cx - c.xRight), Math.abs(cx - c.cx));
      if (dist < bestDist) {
        bestDist = dist;
        best = c;
      }
    }
    return best;
  }

  function buildLayoutLabel(colsOrMode) {
    const roleName = {
      name: 'ناو',
      unit: 'سعر',
      qty: 'عدد',
      total: 'مجموع',
    };
    if (Array.isArray(colsOrMode) && colsOrMode.length >= 2) {
      const ordered = colsOrMode
        .filter((c) => c.role !== 'serial')
        .slice()
        .reverse()
        .map((c) => roleName[c.role || c] || c)
        .filter(Boolean);
      return 'خشتەی ' + ordered.length + ' ستوون: ' + ordered.join(' • ');
    }
    return String(colsOrMode || 'خوێندنەوەی زیرەکی خشتە');
  }

  // Test inline expressions like "2 x 1,500 = 3,000", "1,500 × 2", "2 * 1500"
  function parseInlineMultiply(line, isUsd) {
    const clean = normalizeDigits(String(line || '')).replace(
      /\b(\d{1,3})\s+(000|250|500|750)\b/g,
      '$1$2'
    );
    const re = /(\d[\d.,]{0,10})\s*[*xX×]\s*(\d[\d.,]{0,10})(?:\s*=\s*(\d[\d.,]{0,12}))?/;
    const m = clean.match(re);
    if (!m) return null;
    const a = parseNumberToken(m[1]);
    const b = parseNumberToken(m[2]);
    const c = m[3] ? parseNumberToken(m[3]) : null;
    if (a === null || b === null) return null;

    let qty = a;
    let unitPrice = b;
    if (!isUsd && a > b && b <= 100 && a >= 250) {
      qty = b;
      unitPrice = a;
    } else if (isUsd && a > 20 && b <= 20 && !Number.isInteger(a)) {
      qty = b;
      unitPrice = a;
    }
    const lineTotal = c !== null ? c : Math.round(qty * unitPrice * 100) / 100;
    return { qty, unitPrice, lineTotal };
  }

  function extractReceiptDate(text) {
    const clean = normalizeDigits(String(text || ''));
    const iso = clean.match(/\b(20\d{2})[\/\-.](\d{1,2})[\/\-.](\d{1,2})\b/);
    if (iso) {
      return iso[1] + '-' + String(iso[2]).padStart(2, '0') + '-' + String(iso[3]).padStart(2, '0');
    }
    const dmy = clean.match(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](20\d{2})\b/);
    if (dmy) {
      return dmy[3] + '-' + String(dmy[2]).padStart(2, '0') + '-' + String(dmy[1]).padStart(2, '0');
    }
    return '';
  }

  function parseReceiptSmart(ocrData, extraHints) {
    const hints = extraHints || {};
    const { medianH, rows } = buildVisualRows(ocrData);
    const fullText = rows.map((r) => r.rawLine).join('\n');

    const strongTotalRe =
      /(کۆی\s*گشتی|كۆی\s*گشتی|کۆی\s*نهایی|المجموع\s*الكلي|المجموع\s*النهائي|الاجمالي\s*النهائي|الاجمالي|الإجمالي|اجمالي|الصافي|المطلوب|المستحق|مبلغ\s*الدفع|grand\s*total|net\s*total|amount\s*due|total\s*due|total\s*payable|final\s*total)/i;
    const generalTotalRe =
      /(\btotal\b|\bsum\b|\bamount\b|المجموع|مجموع|کۆ\b|كۆ\b|المبلغ\s*الكلي|نقدي|كاش)/i;
    const subtotalRe =
      /(sub\s*-?\s*total|المجموع\s*الفرعي|مجموع\s*فرعي|کۆی\s*سەرەتایی)/i;
    const discountRe =
      /(داشکاندن|خصم|تخفیض|تخفيض|حسم|discount|\bdisc\b)/i;
    const taxRe =
      /(باج|خزمەتگوزاری|خزمەت|گەیاندن|دلیڤەری|دیلیڤەری|ضريبة|ضريبه|خدمة|توصيل|\btax\b|\bvat\b|\bservice\b|\bdelivery\b)/i;
    const paidRe =
      /(المدفوع|مدفوع|پارەی\s*دراو|دراوە|المستلم|\bpaid\b|\btendered\b|\bcash\s*paid\b)/i;
    const changeRe =
      /(الباقي|باقی|باقي|ماوە|المتبقي|\bchange\b|\breturn\b)/i;
    const nonItemRowRe =
      /(اسم\s*الزبون|الزبون|اسم\s*الموظف|اسم\s*النظم|ملاحظ[ةه]|ملاحظات|customer\s*name|customer|cashier|كاشير|کاشێر|للاتصال|طريق\s*بغداد|شارع|قرب\s*دائرة|شكرا|شكراً|لثقتكم|ثقتكم|سوپاس|بەخێربێن|welcome|thank\s*you|دينار\s*عراقي|دینار\s*عێراقی)/i;
    const metaNoiseRe =
      /(\b\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}\b|\b\d{4}[\/\-.]\d{1,2}[\/\-.]\d{1,2}\b|\b\d{1,2}:\d{2}\b|\btel\b|\bphone\b|\bmobile\b|\bfax\b|whatsapp|instagram|facebook|tiktok|receipt|invoice|فاتورة|پسوڵە|وەسڵ|بەروار|تاريخ|التاريخ|رقم\s*الفاتورة|رقم\s*الوصل|ژمارە|كاشير|کاشێر|cashier|address|عنوان|ناونیشان|welcome|thank|شكرا|شكراً|سوپاس|بەخێربێن|تلفون|موبايل|هاتف|للاتصال|طريق|شارع|قرب|دائرة)/i;

    const isUsd = /(\$|usd|dollar|دۆلار|دولار)/i.test(fullText);
    const tolerance = isUsd ? 0.1 : 250;
    const currency = isUsd ? 'USD' : 'IQD';
    const receiptDate = extractReceiptDate(fullText);

    // 1. Detect table header row & lock exact column [xLeft, xRight] boundaries (grid-snapped + fuzzy)
    const verticalLines = (hints.tableGrid && hints.tableGrid.verticalLines) || [];
    const tableHeader = detectTableHeader(rows, verticalLines);
    let colRanges = tableHeader
      ? buildColumnRanges(tableHeader.columns, verticalLines, hints.imgWidth || 0)
      : [];

    // 2. Guess Store Name from top rows (skip receipt badges like S-317, phones, dates, addresses)
    let storeName = '';
    const storeLimit = tableHeader ? Math.min(tableHeader.rowIdx, 5) : Math.min(4, rows.length);
    for (let i = 0; i < storeLimit; i++) {
      const l = rows[i].rawLine;
      if (metaNoiseRe.test(l) || nonItemRowRe.test(l) || strongTotalRe.test(l) || generalTotalRe.test(l)) continue;
      if (/^[A-Z]{1,3}[-–]?\d{2,6}$/i.test(l.trim())) continue;
      if (/^[\d\s\-()+]+$/.test(l.trim())) continue;
      const letters = l.replace(/[\d\s.,:;*#\-_/\\|()]/g, '');
      if (letters.length >= 3) {
        storeName = l.slice(0, 60);
        break;
      }
    }

    // 3. Collect ALL Grand Total candidates (labeled, inverted black badge, large bold boxed number, Arabic words!)
    let grandTotal = 0;
    let grandTotalRowIdx = -1;
    let subtotal = 0;
    let discount = 0;
    let taxOrService = 0;
    let wordsTotal = 0;
    const summaryRowSet = new Set();
    const totalCandidates = [];

    const pickFooterNumber = (idx) => {
      const nums = extractLineAmounts(rows[idx].rawLine);
      if (nums.length) return Math.max(...nums);
      if (idx + 1 < rows.length) {
        const nextNums = extractLineAmounts(rows[idx + 1].rawLine);
        if (nextNums.length === 1) return nextNums[0];
      }
      return 0;
    };

    for (let i = rows.length - 1; i >= 0; i--) {
      if (tableHeader && i === tableHeader.rowIdx) continue;
      const l = rows[i].rawLine;
      const parsedWords = parseArabicNumberWords(l);
      if (parsedWords > 0 && wordsTotal === 0) {
        wordsTotal = parsedWords;
        totalCandidates.push({ val: parsedWords, rowIdx: i, priority: 3, src: 'words' });
        summaryRowSet.add(i);
        continue;
      }
      if (nonItemRowRe.test(l) && !strongTotalRe.test(l) && !generalTotalRe.test(l)) {
        summaryRowSet.add(i);
        continue;
      }
      if (discountRe.test(l)) {
        const v = pickFooterNumber(i);
        if (v > 0 && discount === 0) discount = v;
        summaryRowSet.add(i);
        continue;
      }
      if (taxRe.test(l)) {
        const v = pickFooterNumber(i);
        if (v > 0 && taxOrService === 0) taxOrService = v;
        summaryRowSet.add(i);
        continue;
      }
      if (subtotalRe.test(l)) {
        const v = pickFooterNumber(i);
        if (v > 0 && subtotal === 0) subtotal = v;
        summaryRowSet.add(i);
        continue;
      }
      if (changeRe.test(l) || paidRe.test(l)) {
        summaryRowSet.add(i);
        continue;
      }
      if (strongTotalRe.test(l)) {
        const v = pickFooterNumber(i);
        if (v > 0) {
          totalCandidates.push({ val: v, rowIdx: i, priority: 5, src: 'strong' });
          if (grandTotalRowIdx < 0) grandTotalRowIdx = i;
        } else if (grandTotalRowIdx < 0) {
          grandTotalRowIdx = i;
        }
        summaryRowSet.add(i);
        continue;
      }
    }

    // Standalone large bold boxed total (like آکو مول's centered "15,550" with no label!)
    const startIdx = tableHeader ? tableHeader.rowIdx + 1 : 0;
    for (let i = rows.length - 1; i >= Math.max(startIdx + 1, Math.floor(rows.length * 0.55)); i--) {
      if (summaryRowSet.has(i)) continue;
      const row = rows[i];
      if (metaNoiseRe.test(row.rawLine) || nonItemRowRe.test(row.rawLine)) continue;
      const nums = extractRowNumericTokens(row);
      if (nums.length === 1 && (!isUsd ? nums[0].val >= 250 : nums[0].val > 0)) {
        const rowH = row.words.length
          ? row.words.reduce((m, w) => Math.max(m, w.h), 0)
          : medianH;
        const lettersOnly = row.rawLine.replace(/[\d\s.,:$€£دعIQDUSD]/gi, '');
        if (lettersOnly.length <= 2 && rowH >= medianH * 1.24) {
          totalCandidates.push({ val: nums[0].val, rowIdx: i, priority: 4, src: 'large_box' });
          summaryRowSet.add(i);
          if (grandTotalRowIdx < 0) grandTotalRowIdx = i;
          break;
        }
      }
    }

    // Add inverted dark badge total candidates (e.g. Edge Cafe black box "9,000 د.ع")
    if (Array.isArray(hints.invertedTotals)) {
      for (const invVal of hints.invertedTotals) {
        if (invVal > 0) {
          totalCandidates.push({ val: invVal, rowIdx: -1, priority: 5, src: 'inverted' });
        }
      }
    }

    // General total keyword fallback ("المجموع", "Total", etc.)
    if (!totalCandidates.length) {
      for (let i = rows.length - 1; i >= 0; i--) {
        if (tableHeader && i === tableHeader.rowIdx) continue;
        if (summaryRowSet.has(i)) continue;
        const l = rows[i].rawLine;
        if (generalTotalRe.test(l) && !/عدد|qty|items|تعداد/i.test(l)) {
          const v = pickFooterNumber(i);
          if (v > 0) {
            totalCandidates.push({ val: v, rowIdx: i, priority: 3, src: 'general' });
            if (grandTotalRowIdx < 0) grandTotalRowIdx = i;
            summaryRowSet.add(i);
            break;
          }
        }
      }
    }

    // Pick initial best grandTotal candidate (prefer highest priority, then words/large_box confirmation)
    totalCandidates.sort((a, b) => b.priority - a.priority || b.val - a.val);
    if (totalCandidates.length) {
      grandTotal = totalCandidates[0].val;
      if (grandTotalRowIdx < 0) {
        const withRow = totalCandidates.find((c) => c.rowIdx >= startIdx);
        if (withRow) grandTotalRowIdx = withRow.rowIdx;
      }
    }

    // 4. Collect candidate item rows strictly between header and grandTotal footer
    const endIdx = grandTotalRowIdx >= startIdx ? grandTotalRowIdx : rows.length;
    const candidateRows = [];
    for (let i = startIdx; i < endIdx; i++) {
      const row = rows[i];
      if (summaryRowSet.has(i)) continue;
      if (tableHeader && i === tableHeader.rowIdx) continue;
      const l = row.rawLine;
      if (!l) continue;
      if (nonItemRowRe.test(l)) continue;
      if (metaNoiseRe.test(l) && !parseInlineMultiply(l, isUsd)) continue;
      if (strongTotalRe.test(l) || paidRe.test(l) || changeRe.test(l)) continue;
      candidateRows.push(row);
    }

    // 5. Parse items via Path A (STRICT Column-Zone Locking for bordered/headered tables!)
    const items = [];
    let layoutLabel = '';
    // Verify & infer any missing physical grid column roles from the actual vertical numbers underneath!
    if (colRanges.length >= 2 && candidateRows.length >= 1) {
      colRanges = inferMissingColumnRoles(colRanges, candidateRows, isUsd);
    }

    const hasNumericCol = colRanges.some((c) => c.role === 'unit' || c.role === 'qty' || c.role === 'total');
    const hasNameCol = colRanges.some((c) => c.role === 'name');

    if (colRanges.length >= 2 && hasNumericCol) {
      layoutLabel = buildLayoutLabel(colRanges);
      for (const row of candidateRows) {
        const bucket = { serial: [], name: [], qty: [], unit: [], total: [] };
        if (row.hasBbox && row.words.length) {
          for (const w of row.words) {
            const col = findColumnForX(colRanges, w.cx);
            if (!col || !bucket[col.role]) continue;
            bucket[col.role].push(w);
          }
        } else {
          continue;
        }

        // Parse ONLY numbers inside qty / unit / total columns — rejects stray border "1"/"|" glued next to a real price!
        const readColNumber = (wordsArr, role) => {
          if (!wordsArr.length) return null;
          // Normalize common digit OCR slips inside numeric-only columns (e.g. O->0, S->5, B->8)
          const cleanToks = [];
          for (const w of wordsArr) {
            const norm = normalizeDigits(w.text)
              .replace(/(IQD|ID|USD|د\.?ع|دينار|دینار|:|=)/gi, '')
              .replace(/[Oo]/g, '0')
              .replace(/[Ss]/g, '5')
              .replace(/[Bb]/g, '8')
              .replace(/[Il|!]/g, '1')
              .trim();
            if (/^\d[\d.,]*$/.test(norm) && !isLikelyNoiseNumber(norm)) {
              const val = parseNumberToken(norm);
              if (val !== null) cleanToks.push({ raw: norm, val, x0: w.x0, x1: w.x1, conf: Number(w.conf) || 0 });
            }
          }
          if (cleanToks.length === 1) return cleanToks[0].val;
          if (cleanToks.length >= 2) {
            // Check split Iraqi thousands pair first (e.g. "2" + "350" or "15" + "000")
            for (let ti = 0; ti < cleanToks.length - 1; ti++) {
              const a = cleanToks[ti];
              const b = cleanToks[ti + 1];
              if (/^\d{1,3}$/.test(a.raw) && /^(000|250|500|750|350|850|150|450|650|950)$/.test(b.raw) && b.x0 - a.x1 < 28) {
                const joined = parseNumberToken(a.raw + b.raw);
                if (joined !== null) return joined;
              }
            }
            // Otherwise prefer highest-value valid Iraqi price (avoids stray "1" border artifact next to "2,350")
            if (role === 'unit' || role === 'total') {
              const priceCands = cleanToks.filter((t) => (isUsd ? t.val > 0 : t.val >= 50));
              if (priceCands.length) {
                priceCands.sort((a, b) => b.conf - a.conf || b.val - a.val);
                return priceCands[0].val;
              }
            }
            cleanToks.sort((a, b) => b.conf - a.conf);
            return cleanToks[0].val;
          }
          const spaced = extractLineAmounts(wordsArr.map((w) => w.text).join(' '));
          return spaced.length ? spaced[spaced.length - 1] : null;
        };

        const rawQty = readColNumber(bucket.qty, 'qty');
        const rawUnit = readColNumber(bucket.unit, 'unit');
        const rawTotal = readColNumber(bucket.total, 'total');
        const serialNum = readColNumber(bucket.serial, 'serial');

        const rawNameWords = hasNameCol ? bucket.name.slice() : [];
        const hasArName = rawNameWords.some((w) => /[\u0600-\u06FF]/.test(w.text));
        if (hasArName) rawNameWords.sort((a, b) => b.x0 - a.x0);
        const nameText = rawNameWords
          .map((w) => w.text)
          .join(' ')
          .replace(/[|]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();

        // Wrapped continuation line inside `name` column (e.g. Edge Cafe Row 2: "crumble ايس" + "ميديم")
        if (
          nameText.length >= 2 &&
          rawQty === null &&
          rawUnit === null &&
          rawTotal === null &&
          serialNum === null &&
          items.length > 0
        ) {
          items[items.length - 1].name = (items[items.length - 1].name + ' ' + nameText).slice(0, 120);
          continue;
        }

        // Skip non-item / empty-price rows (like Edge Cafe Row 3: "3 | اسم الزبون | 1 |  |  ")
        if (rawUnit === null && rawTotal === null) continue;
        if (!nameText && serialNum === null) continue;

        let qty = rawQty !== null && rawQty > 0 && rawQty <= 500 ? rawQty : null;
        let unitPrice = rawUnit !== null && rawUnit > 0 ? rawUnit : null;
        let lineTotal = rawTotal !== null && rawTotal > 0 ? rawTotal : null;

        // Reconcile single-row arithmetic cleanly (guards Iraqi trailing-zero & single-digit OCR slips)
        if (unitPrice !== null && qty !== null && lineTotal === null) {
          lineTotal = Math.round(unitPrice * qty * 100) / 100;
        } else if (lineTotal !== null && qty !== null && unitPrice === null) {
          unitPrice = Math.round((lineTotal / qty) * 100) / 100;
        } else if (lineTotal !== null && unitPrice !== null && qty === null) {
          const ratio = lineTotal / unitPrice;
          qty = ratio > 0 && Math.abs(ratio - Math.round(ratio)) < 0.05 ? Math.round(ratio) : 1;
        } else if (lineTotal === null && unitPrice !== null && qty === null) {
          qty = 1;
          lineTotal = unitPrice;
        } else if (lineTotal !== null && unitPrice === null && qty === null) {
          qty = 1;
          unitPrice = lineTotal;
        } else if (lineTotal !== null && unitPrice !== null && qty !== null) {
          const calc = Math.round(qty * unitPrice * 100) / 100;
          if (Math.abs(calc - lineTotal) > tolerance) {
            if (Math.abs(qty * lineTotal - unitPrice) <= tolerance) {
              const tmp = unitPrice;
              unitPrice = lineTotal;
              lineTotal = tmp;
            } else if (!isUsd && Math.abs(qty * (unitPrice * 10) - lineTotal) <= tolerance) {
              // Missed trailing zero on unit price (e.g. 235 -> 2,350)
              unitPrice *= 10;
            } else if (!isUsd && Math.abs(calc - lineTotal * 10) <= tolerance) {
              // Missed trailing zero on line total (e.g. 125 -> 1,250)
              lineTotal *= 10;
            } else if (!isUsd && lineTotal < 100 && unitPrice >= 100 && qty >= 1) {
              lineTotal = calc;
            } else if (!isUsd && unitPrice >= 100 && qty === 1 && lineTotal > unitPrice && lineTotal % unitPrice === 0 && lineTotal / unitPrice <= 50) {
              qty = Math.round(lineTotal / unitPrice);
            } else if (unitPrice > 0 && lineTotal > 0 && Math.abs(lineTotal / unitPrice - Math.round(lineTotal / unitPrice)) < 0.01 && lineTotal / unitPrice <= 50) {
              qty = Math.round(lineTotal / unitPrice);
            } else if (qty >= 2 && unitPrice > 0 && Math.abs(calc - lineTotal) > tolerance && lineTotal < unitPrice) {
              // Total column misread smaller than unit price while qty >= 2 -> trust qty * unitPrice
              lineTotal = calc;
            }
          }
        }

        if (lineTotal !== null && lineTotal > 0) {
          items.push({
            name: nameText || ('شت ' + (serialNum || items.length + 1)),
            qty: qty && qty > 0 ? qty : 1,
            unitPrice: unitPrice && unitPrice > 0 ? unitPrice : lineTotal,
            lineTotal,
          });
        }
      }
    }

    // Path B: Headerless / fallback smart arithmetic inference (strips product specs like 700ml/48g/10 عدد first!)
    const pathBItems = [];
    let pathBLabel = '';
    {
      const parsedRows = [];
      let pendingName = '';
      for (const row of candidateRows) {
        const cleanedForNums = stripEmbeddedProductSpecs(row.rawLine);
        const inline = parseInlineMultiply(cleanedForNums, isUsd);
        const tempRow = {
          ...row,
          words: row.words.filter((w) => {
            // Skip unit-spec tokens like "700مل" or "1.5" followed by "لتر"
            const t = normalizeDigits(w.text);
            if (/^\d+(?:[.,]\d+)?(?:غم|مل|لتر|كغم|كجم|g|gm|kg|ml|ltr)$/i.test(t)) return false;
            return true;
          }),
          rawLine: cleanedForNums,
        };
        // Also skip standalone number immediately before a unit word (e.g. "4" "لتر", "48" "غم", "10" "عدد")
        const filteredWords = [];
        for (let wi = 0; wi < tempRow.words.length; wi++) {
          const w = tempRow.words[wi];
          const next = tempRow.words[wi + 1];
          const prev = tempRow.words[wi - 1];
          const isNum = /^\d+(?:[.,]\d+)?$/.test(normalizeDigits(w.text));
          const nextIsUnit = next && /^(غم|غ|مل|لتر|كغم|كجم|كيلو|غرام|جرام|متر|سم|عدد|حبه|حبة|قطعه|قطعة|g|gm|gr|kg|ml|ltr)$/i.test(next.text);
          const prevIsUnit = prev && /^(غم|مل|لتر|كغم|كجم)$/i.test(prev.text);
          if (isNum && (nextIsUnit || prevIsUnit)) continue;
          filteredWords.push(w);
        }
        tempRow.words = filteredWords;
        const tokens = extractRowNumericTokens(tempRow);
        const skipWords = new Set();
        tokens.forEach((t) => t.wordIdx.forEach((wi) => skipWords.add(wi)));
        const namePart = extractRowNameText(row, skipWords);

        if (inline) {
          const finalName = namePart.length >= 2 ? namePart : pendingName;
          pendingName = '';
          if (finalName && finalName.length >= 1) {
            parsedRows.push({ type: 'inline', name: finalName, ...inline });
          }
          continue;
        }

        if (!tokens.length) {
          if (namePart.length >= 2) pendingName = namePart;
          continue;
        }

        const finalName = namePart.length >= 2 ? namePart : pendingName;
        pendingName = '';
        if (!finalName || finalName.length < 1) continue;

        parsedRows.push({
          type: 'nums',
          name: finalName,
          nums: tokens.map((t) => t.val),
        });
      }

      // Strip leading/trailing serial # column when 4+ numbers or sequential 1,2,3...
      const cleanedRows = parsedRows.map((r) => {
        if (r.type !== 'nums') return r;
        const n = r.nums.slice();
        if (n.length >= 4 && n[n.length - 1] <= 100 && Number.isInteger(n[n.length - 1])) {
          n.pop(); // RTL rightmost serial column
        } else if (n.length >= 4 && n[0] <= 100 && Number.isInteger(n[0])) {
          n.shift(); // LTR leftmost serial column
        }
        return { ...r, nums: n };
      });

      const twoNumRows = cleanedRows.filter((r) => r.type === 'nums' && r.nums.length === 2);
      let sequentialLeftIdx = false;
      if (twoNumRows.length >= 2) {
        let incCount = 0;
        for (let i = 1; i < twoNumRows.length; i++) {
          if (twoNumRows[i].nums[0] === twoNumRows[i - 1].nums[0] + 1 && twoNumRows[i].nums[0] <= 50) incCount++;
        }
        sequentialLeftIdx = twoNumRows[0].nums[0] === 1 && incCount >= Math.max(1, twoNumRows.length - 2);
      }

      const threeNumRows = cleanedRows.filter((r) => r.type === 'nums' && r.nums.length >= 3);
      const perms = [
        { q: 0, u: 1, t: 2, label: 'عدد • سعر • مجموع' },
        { q: 1, u: 0, t: 2, label: 'سعر • عدد • مجموع' },
        { q: 0, u: 2, t: 1, label: 'عدد • مجموع • سعر' },
        { q: 1, u: 2, t: 0, label: 'مجموع • عدد • سعر' },
        { q: 2, u: 0, t: 1, label: 'سعر • مجموع • عدد' },
        { q: 2, u: 1, t: 0, label: 'مجموع • سعر • عدد' },
      ];
      let bestPerm = perms[1];
      if (threeNumRows.length >= 1) {
        let bestScore = -1;
        for (const p of perms) {
          let score = 0;
          for (const r of threeNumRows) {
            const arr = r.nums.length > 3 ? r.nums.slice(0, 3) : r.nums;
            const q = arr[p.q];
            const u = arr[p.u];
            const t = arr[p.t];
            if (Math.abs(q * u - t) <= tolerance) score += 10;
            if (q > 0 && q <= 200 && Number.isInteger(q)) score += 2;
            if (t >= u && t >= q) score += 1;
            if (!isUsd && u >= 100 && q < 100) score += 2;
          }
          if (score > bestScore) {
            bestScore = score;
            bestPerm = p;
          }
        }
      }

      const targetSub = grandTotal > 0 ? Math.max(0, grandTotal + discount - taxOrService) : 0;
      const evalMode = (twoMode) => {
        const list = [];
        for (const r of cleanedRows) {
          if (r.type === 'inline') {
            list.push({ name: r.name, qty: r.qty, unitPrice: r.unitPrice, lineTotal: r.lineTotal });
            continue;
          }
          const n = r.nums;
          if (n.length >= 3) {
            const arr = n.length > 3 ? n.slice(0, 3) : n;
            const q = arr[bestPerm.q] > 0 && arr[bestPerm.q] <= 500 ? arr[bestPerm.q] : 1;
            const u = arr[bestPerm.u];
            const t = arr[bestPerm.t];
            const useT = Math.abs(q * u - t) <= tolerance || t > 0 ? t : Math.round(q * u * 100) / 100;
            list.push({ name: r.name, qty: q, unitPrice: u, lineTotal: useT });
          } else if (n.length === 2) {
            const a = n[0];
            const b = n[1];
            const small = Math.min(a, b);
            const large = Math.max(a, b);
            if (twoMode === 'index_price') {
              list.push({ name: r.name, qty: 1, unitPrice: b, lineTotal: b });
            } else if (twoMode === 'unit_qty' && small <= 100 && (!isUsd ? large >= 100 : large > 0)) {
              list.push({ name: r.name, qty: small, unitPrice: large, lineTotal: Math.round(small * large * 100) / 100 });
            } else if (twoMode === 'qty_total' && small <= 100 && (!isUsd ? large >= 100 : large > 0)) {
              list.push({ name: r.name, qty: small, unitPrice: Math.round((large / small) * 100) / 100, lineTotal: large });
            } else {
              list.push({ name: r.name, qty: 1, unitPrice: large, lineTotal: large });
            }
          } else if (n.length === 1) {
            const val = n[0];
            if (!isUsd && val < 50 && cleanedRows.length > 1) continue;
            list.push({ name: r.name, qty: 1, unitPrice: val, lineTotal: val });
          }
        }
        const sum = Math.round(list.reduce((s, it) => s + it.lineTotal, 0) * 100) / 100;
        const err = targetSub > 0 ? Math.abs(sum - targetSub) : Infinity;
        return { mode: twoMode, list, sum, err };
      };

      const modes = sequentialLeftIdx
        ? ['index_price', 'unit_qty', 'qty_total']
        : ['unit_qty', 'qty_total', 'index_price'];
      const results = modes.map(evalMode);
      let chosen = results[0];
      if (targetSub > 0) chosen = results.slice().sort((a, b) => a.err - b.err)[0];

      pathBItems.push(...chosen.list);
      if (threeNumRows.length >= 1) {
        pathBLabel = 'دۆزینەوەی زیرەک (٣ ستوون): ' + bestPerm.label;
      } else if (twoNumRows.length >= 1) {
        pathBLabel =
          chosen.mode === 'unit_qty'
            ? 'دۆزینەوەی زیرەک: ناو • سعر × عدد'
            : chosen.mode === 'qty_total'
              ? 'دۆزینەوەی زیرەک: ناو • عدد • مجموع'
              : 'دۆزینەوەی زیرەک: ناو • نرخ';
      } else {
        pathBLabel = 'خشتەی ٢ ستوون: ناو • نرخ';
      }
    }

    // 6. Pick whichever strategy (Path A vs Path B) agrees best with ANY strong grandTotal candidate!
    const sumA = Math.round(items.reduce((s, it) => s + it.lineTotal, 0) * 100) / 100;
    const sumB = Math.round(pathBItems.reduce((s, it) => s + it.lineTotal, 0) * 100) / 100;

    let finalItems = items;
    if (!items.length && pathBItems.length) {
      finalItems = pathBItems;
      layoutLabel = pathBLabel;
    } else if (items.length && pathBItems.length && grandTotal > 0) {
      const targetSub = Math.max(0, grandTotal + discount - taxOrService);
      if (Math.abs(sumB - targetSub) < Math.abs(sumA - targetSub) - tolerance) {
        finalItems = pathBItems;
        layoutLabel = pathBLabel;
      }
    }

    // Cross-check grandTotal against ALL candidates (inverted box, Arabic words, large box, strong keyword)
    const itemsSum = Math.round(finalItems.reduce((s, it) => s + it.lineTotal, 0) * 100) / 100;
    const expectedTotal =
      finalItems.length > 0
        ? Math.max(0, Math.round((itemsSum - discount + taxOrService) * 100) / 100)
        : grandTotal;

    if (totalCandidates.length > 1 && expectedTotal > 0) {
      const exactHit = totalCandidates.find((c) => Math.abs(c.val - expectedTotal) <= tolerance);
      if (exactHit) grandTotal = exactHit.val;
    }

    if (grandTotal <= 0 && expectedTotal > 0) {
      grandTotal = expectedTotal;
    } else if (grandTotal <= 0 && wordsTotal > 0) {
      grandTotal = wordsTotal;
    } else if (grandTotal <= 0 && !finalItems.length) {
      const allNums = [];
      for (const r of rows) {
        if (metaNoiseRe.test(r.rawLine) || nonItemRowRe.test(r.rawLine)) continue;
        allNums.push(...extractLineAmounts(r.rawLine));
      }
      if (allNums.length) grandTotal = Math.max(...allNums);
    }

    const diff =
      finalItems.length > 0 && grandTotal > 0
        ? Math.round(Math.abs(expectedTotal - grandTotal) * 100) / 100
        : 0;
    const mathMatches = finalItems.length > 0 && grandTotal > 0 && diff <= tolerance;
    const confidence = mathMatches
      ? 'high'
      : finalItems.length > 0 && grandTotal > 0
        ? 'medium'
        : 'low';

    return {
      storeName,
      receiptDate,
      currency,
      isUsd,
      items: finalItems,
      subtotal: subtotal > 0 ? subtotal : itemsSum,
      discount,
      taxOrService,
      grandTotal: Math.round(grandTotal * 100) / 100,
      expectedTotal,
      diff,
      mathMatches,
      confidence,
      layoutLabel: layoutLabel || 'خوێندنەوەی زیرەکی خشتە',
      colRanges,
      headerRowIdx: tableHeader ? tableHeader.rowIdx : -1,
      headerBottomY: tableHeader && rows[tableHeader.rowIdx] ? rows[tableHeader.rowIdx].y1 : 0,
      grandTotalRowIdx,
      footerTopY: grandTotalRowIdx >= 0 && rows[grandTotalRowIdx] ? rows[grandTotalRowIdx].y0 : 0,
      rawText: fullText,
    };
  }

  // Full-color JPEG resize for optional future AI Vision worker
  async function compressImageForAi(file) {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('read_failed'));
      reader.readAsDataURL(file);
    });

    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('img_load_failed'));
      el.src = dataUrl;
    });

    const maxSide = 1600;
    const longest = Math.max(img.naturalWidth || 1, img.naturalHeight || 1);
    const scale = longest > maxSide ? maxSide / longest : 1;
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);

    const jpegUrl = canvas.toDataURL('image/jpeg', 0.86);
    const base64 = jpegUrl.replace(/^data:image\/jpeg;base64,/, '');
    return { previewUrl: jpegUrl, base64, mimeType: 'image/jpeg' };
  }

  function fmtReceiptNum(n) {
    const v = Math.round((Number(n) || 0) * 100) / 100;
    return Number.isInteger(v) ? v.toLocaleString('en-US') : v.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  function formatOcrNoteSummary() {
    const parts = [];
    for (const it of ocrItemsState) {
      const name = String(it.name || '').trim();
      const price = Number(it.lineTotal) || 0;
      const qty = Number(it.qty) || 1;
      const unit = Number(it.unitPrice) || 0;
      if (!name && price <= 0) continue;
      const detail =
        qty !== 1 && unit > 0
          ? ' (' + fmtReceiptNum(qty) + ' × ' + fmtReceiptNum(unit) + ' = ' + fmtReceiptNum(price) + ')'
          : ': ' + fmtReceiptNum(price);
      parts.push('• ' + (name || 'شت') + detail);
    }
    const discount = Math.max(0, parseMoney(ocrDiscountInput.value));
    const tax = Math.max(0, parseMoney(ocrTaxInput.value));
    const total = Math.max(0, parseMoney(ocrTotalInput.value));
    if (discount > 0) parts.push('داشکاندن: -' + fmtReceiptNum(discount));
    if (tax > 0) parts.push('باج/خزمەتگوزاری: +' + fmtReceiptNum(tax));
    if (total > 0) parts.push('کۆی گشتی: ' + fmtReceiptNum(total));
    return parts.join('\n');
  }

  function recalculateOcrMath() {
    const itemsSum = Math.round(
      ocrItemsState.reduce((sum, it) => sum + Math.max(0, Number(it.lineTotal) || 0), 0) * 100
    ) / 100;
    const discount = Math.max(0, parseMoney(ocrDiscountInput.value));
    const tax = Math.max(0, parseMoney(ocrTaxInput.value));
    const expected = Math.max(0, Math.round((itemsSum - discount + tax) * 100) / 100);
    const enteredTotal = Math.max(0, parseMoney(ocrTotalInput.value));

    ocrCalculatedTotal = expected;
    ocrItemsCount.textContent = String(ocrItemsState.length);
    ocrItemsSumVal.textContent =
      fmtReceiptNum(itemsSum) + (ocrCurrentCurrency === 'USD' ? ' $' : ' IQD');

    if (ocrItemsState.length === 0) {
      ocrMathBanner.classList.add('hidden');
      return;
    }

    const diff = Math.round(Math.abs(expected - enteredTotal) * 100) / 100;
    const tolerance = ocrCurrentCurrency === 'USD' ? 0.1 : 250;

    ocrMathBanner.classList.remove('hidden', 'ok', 'warn');
    if (enteredTotal > 0 && diff <= tolerance) {
      ocrMathBanner.classList.add('ok');
      ocrMathBannerText.innerHTML =
        '<span class="inline-icon-label">' +
        SVG_ICONS.check +
        '<span>کۆی گشتی لەگەڵ خشتەکە وردە و یەکسانە (' +
        escapeHtml(fmtReceiptNum(expected)) +
        ')</span></span>';
      ocrUseCalcBtn.classList.add('hidden');
    } else {
      ocrMathBanner.classList.add('warn');
      ocrMathBannerText.innerHTML =
        '<span class="inline-icon-label">' +
        SVG_ICONS.alert +
        '<span>جیاوازی هەیە: حیسابکراو ' +
        escapeHtml(fmtReceiptNum(expected)) +
        ' بەرامبەر مجموع ' +
        escapeHtml(fmtReceiptNum(enteredTotal)) +
        ' (جیاوازی: ' +
        escapeHtml(fmtReceiptNum(diff)) +
        ')</span></span>';
      ocrUseCalcBtn.classList.remove('hidden');
    }
  }

  function renderOcrItemsEditor() {
    if (!ocrItemsState.length) {
      ocrItemsEditor.innerHTML =
        '<div class="ocr-items-empty">هیچ شتێک زیاد نەکراوە — دەتوانیت لە سەرەوە شت زیاد بکەیت.</div>';
      recalculateOcrMath();
      return;
    }

    ocrItemsEditor.innerHTML = ocrItemsState
      .map(
        (it, idx) =>
          '<div class="ocr-item-row" data-idx="' +
          idx +
          '">' +
          '<input type="text" class="ocr-item-input" data-field="name" value="' +
          escapeHtml(it.name || '') +
          '" placeholder="ناوی شت" />' +
          '<input type="text" class="ocr-item-input ocr-item-num" data-field="qty" value="' +
          escapeHtml(String(it.qty != null ? it.qty : 1)) +
          '" title="عدد / دانە" inputmode="decimal" dir="ltr" />' +
          '<input type="text" class="ocr-item-input ocr-item-num" data-field="unitPrice" value="' +
          escapeHtml(formatMoneyInputStr(it.unitPrice != null ? it.unitPrice : it.lineTotal || 0)) +
          '" title="سعری تاک" inputmode="decimal" dir="ltr" />' +
          '<input type="text" class="ocr-item-input ocr-item-num" data-field="lineTotal" value="' +
          escapeHtml(formatMoneyInputStr(it.lineTotal != null ? it.lineTotal : 0)) +
          '" title="مجموع / کۆ" inputmode="decimal" dir="ltr" />' +
          '<button type="button" class="ocr-item-del" data-del-idx="' +
          idx +
          '" aria-label="سڕینەوە">' +
          SVG_ICONS.close +
          '</button>' +
          '</div>'
      )
      .join('');

    recalculateOcrMath();
  }

  function populateOcrResult(opts) {
    const isAi = opts.engine === 'ai';
    ocrEnginePill.innerHTML = isAi
      ? '<span class="inline-icon-label">' + SVG_ICONS.sparkles + '<span>AI Vision</span></span>'
      : '<span class="inline-icon-label">' + SVG_ICONS.cpu + '<span>سکانەری زیرەکی ناوخۆیی (Smart OCR)</span></span>';
    ocrEnginePill.classList.toggle('is-local', !isAi);

    if (opts.confidence) {
      const confMap = {
        high: 'دڵنیایی: زۆر بەرز — مجموع یەکسانە',
        medium: 'دڵنیایی: مامناوەند — تکایە بیپشکنە',
        low: 'دڵنیایی: نزم — نرخەکان بپشکنە',
      };
      ocrConfidenceText.textContent = confMap[opts.confidence] || '';
    } else {
      ocrConfidenceText.textContent = '';
    }

    if (ocrLayoutTag) {
      if (opts.layoutLabel) {
        ocrLayoutTag.textContent = opts.layoutLabel;
        ocrLayoutTag.classList.remove('hidden');
      } else {
        ocrLayoutTag.classList.add('hidden');
      }
    }

    if (isAi && opts.isReceipt === false) {
      ocrNotReceiptWarn.textContent =
        'ئاگاداربە: ئەم وێنەیە وەک وەسڵ یان فاتورە نەبینرا — تکایە وێنەی وەسڵێکی ڕوونتر بگرە.';
      ocrNotReceiptWarn.classList.remove('hidden');
    } else {
      ocrNotReceiptWarn.classList.add('hidden');
    }

    ocrCurrentCurrency = opts.currency || 'IQD';
    if (ocrCurrentCurrency === 'USD') {
      ocrCurrencyWarn.textContent =
        'ئاگاداربە: ئەم وەسڵە بە دۆلار ($) دیارە؛ تکایە پێش تۆمارکردن بڕەکە بە دینار بگۆڕە یان دڵنیابکەرەوە.';
      ocrCurrencyWarn.classList.remove('hidden');
    } else {
      ocrCurrencyWarn.classList.add('hidden');
    }

    ocrStoreInput.value = opts.storeName || inpCli.value.trim() || 'مەسرەف / وەسڵ';
    ocrDateInput.value = opts.receiptDate || '';
    ocrTotalInput.value = opts.grandTotal > 0 ? formatMoneyInputStr(opts.grandTotal) : '';
    ocrDiscountInput.value = opts.discount > 0 ? formatMoneyInputStr(opts.discount) : '';
    ocrTaxInput.value = opts.taxOrService > 0 ? formatMoneyInputStr(opts.taxOrService) : '';

    ocrItemsState = Array.isArray(opts.items)
      ? opts.items.map((it) => {
          const qty = Number(it.qty) > 0 ? Number(it.qty) : 1;
          const lineTotal = Math.max(0, Number(it.lineTotal) || 0);
          const unitPrice =
            Number(it.unitPrice) > 0
              ? Number(it.unitPrice)
              : qty > 0 && lineTotal > 0
                ? Math.round((lineTotal / qty) * 100) / 100
                : 0;
          return {
            name: String(it.name || '').trim(),
            qty,
            unitPrice,
            lineTotal,
          };
        })
      : [];

    if (opts.note) {
      ocrAiNote.textContent = opts.note;
      ocrAiNote.classList.remove('hidden');
    } else {
      ocrAiNote.classList.add('hidden');
    }

    const rawText = opts.rawText || '';
    ocrRawText.textContent = rawText || formatOcrNoteSummary() || '(پوختە بەردەست نییە)';
    ocrRawDetails.classList.toggle('hidden', isAi && !rawText);

    renderOcrItemsEditor();
    showOcrView(ocrResultView);
  }

  async function processReceiptWithAi(file) {
    if (!file || isScanning) return;
    lastReceiptFile = file;
    isScanning = true;
    showOcrView(ocrLoadingView);
    ocrProgressFill.style.width = '14%';
    ocrProgressText.textContent = 'ئامادەکردنی وێنە بە کوالێتی بەرز...';

    try {
      const { previewUrl, base64, mimeType } = await compressImageForAi(file);
      ocrPreviewImg.src = previewUrl;

      if (!navigator.onLine) {
        showOcrError(
          'ئینتەرنێت بەردەست نییە',
          'زیرەکی دەستکرد (AI Vision) پێویستی بە ئینتەرنێت هەیە. دەتوانیت بە ئۆفڵاین خوێنەری ناوخۆیی (Tesseract) بەکاربهێنیت.',
          true
        );
        return;
      }

      ocrProgressFill.style.width = '42%';
      ocrProgressText.textContent = 'زیرەکی دەستکرد وەسڵەکە دەبینێت و شتەکان و کۆی گشتی حیساب دەکات...';

      const headers = { 'Content-Type': 'application/json' };
      try {
        if (auth.currentUser) {
          const token = await auth.currentUser.getIdToken();
          if (token) headers.Authorization = 'Bearer ' + token;
        }
      } catch {}

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 35000);
      const scanUrl = getScanApiUrl();
      let resp;
      try {
        resp = await fetch(scanUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify({ imageBase64: base64, mimeType }),
          signal: controller.signal,
        });
      } catch (fetchErr) {
        if (scanUrl === TERMUX_LOCAL_AI_URL) {
          showOcrError(
            'سێرڤەری Termux کارناکات',
            'لە Termux بنووسە: starthisaby بۆ هەڵکردنی AI لە باگراوند، پاشان دووبارە تاقیبکەرەوە. یان بە دوگمەی خوارەوە خوێنەری ناوخۆیی (Tesseract) بەکاربهێنە.',
            true
          );
          return;
        }
        throw fetchErr;
      } finally {
        clearTimeout(timeoutId);
      }

      // If running on a pure static host without backend API route (e.g., static GitHub Pages)
      if (resp.status === 404 || resp.status === 405) {
        showOcrError(
          'سێرڤەری AI لەم دۆمەینە چالاک نییە',
          'بۆ بەکارهێنانی AI لەسەر ayoubi.site، لە Termux بنووسە starthisaby یان Cloudflare Worker چالاک بکە. ئێستا دەتوانیت خوێنەری ناوخۆیی (Tesseract) بەکاربهێنیت.',
          true
        );
        return;
      }

      ocrProgressFill.style.width = '88%';
      const data = await resp.json().catch(() => null);

      if (!resp.ok || !data || !data.ok) {
        const errMsg =
          (data && data.error) ||
          'هەڵە لە پەیوەندی لەگەڵ خزمەتگوزاری AI — تکایە کەمێک دواتر هەوڵبدەرەوە.';
        showOcrError('خوێندنەوەی AI سەرکەوتوو نەبوو', errMsg, true);
        return;
      }

      const r = data.receipt || {};
      ocrProgressFill.style.width = '100%';
      populateOcrResult({
        engine: 'ai',
        isReceipt: r.isReceipt !== false,
        storeName: r.storeName || '',
        receiptDate: r.receiptDate || '',
        currency: r.currency || 'IQD',
        items: Array.isArray(r.items) ? r.items : [],
        discount: Number(r.discount) || 0,
        taxOrService: Number(r.taxOrService) || 0,
        grandTotal: Number(r.grandTotal) || 0,
        confidence: r.confidence || 'medium',
        note: r.notes || '',
        rawText: '',
      });
    } catch (err) {
      const isAbort = err && err.name === 'AbortError';
      showOcrError(
        isAbort ? 'کاتی وەڵامدانەوە تەواو بوو' : 'کێشەی پەیوەندی ڕوویدا',
        isAbort
          ? 'خزمەتگوزاری AI درەنگ وەڵامی دایەوە — تکایە دووبارە هەوڵبدەرەوە.'
          : 'نەتوانرا پەیوەندی بە سێرڤەری AI بکرێت — دڵنیابە لە ئینتەرنێتەکەت یان خوێنەری ئۆفڵاین بەکاربهێنە.',
        true
      );
    } finally {
      isScanning = false;
      receiptCameraInput.value = '';
      receiptGalleryInput.value = '';
    }
  }

  // Crop & invert a dark total box (white text on black badge -> black text on white paper)
  function createInvertedBoxCanvas(sourceCanvas, box) {
    const pad = 18;
    const bw = Math.max(10, box.x1 - box.x0);
    const bh = Math.max(10, box.y1 - box.y0);
    const c = document.createElement('canvas');
    c.width = bw * 2 + pad * 2;
    c.height = bh * 2 + pad * 2;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sourceCanvas, box.x0, box.y0, bw, bh, pad, pad, bw * 2, bh * 2);
    const img = ctx.getImageData(0, 0, c.width, c.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      // Invert + crisp threshold (dark bg -> white, white text -> black)
      const inv = 255 - d[i];
      const v = inv < 115 ? 0 : 255;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  // Primary smart local OCR (border-cleaned spatial grid + inverted badge + digits-only verification pass)
  async function runLocalTesseractOcr(file) {
    if (!file || isScanning) return;
    lastReceiptFile = file;
    isScanning = true;
    showOcrView(ocrLoadingView);
    ocrProgressFill.style.width = '8%';
    ocrProgressText.textContent = 'پاککردنەوەی هێڵی خشتە و ئامادەکردنی وێنە...';

    let worker = null;
    try {
      const pre = await preprocessReceiptImage(file);
      ocrPreviewImg.src = pre.previewUrl;
      ocrProgressFill.style.width = '18%';
      ocrProgressText.textContent = 'بارکردنی خوێنەری زیرەکی ناوخۆیی...';

      const Tesseract = await loadTesseractScript();
      const logger = (m) => {
        if (m && typeof m.progress === 'number') {
          const pct = Math.min(92, Math.max(18, Math.round(18 + m.progress * 66)));
          ocrProgressFill.style.width = pct + '%';
          if (m.status === 'recognizing text') {
            ocrProgressText.textContent = 'خوێندنەوەی ستوون و ژمارەکانی وەسڵ... ' + pct + '%';
          } else if (m.status === 'loading language traineddata') {
            ocrProgressText.textContent = 'داگرتنی زمانی کوردی/عەرەبی و ئینگلیزی... ' + pct + '%';
          } else {
            ocrProgressText.textContent = 'چاوەڕێ بە... ' + pct + '%';
          }
        }
      };

      worker = typeof Tesseract.createWorker === 'function'
        ? await Tesseract.createWorker('ara+eng', 1, { logger })
        : null;

      let ocrData = {};
      if (worker) {
        const res = await worker.recognize(pre.processedCanvas);
        ocrData = (res && res.data) || {};
      } else {
        const res = await Tesseract.recognize(pre.processedCanvas, 'ara+eng', { logger });
        ocrData = (res && res.data) || {};
      }

      // Pass 2: Read any inverted dark total box (e.g. Edge Cafe black "9,000 د.ع" badge)
      const invertedTotals = [];
      if (worker && pre.invertedBoxes && pre.invertedBoxes.length) {
        ocrProgressFill.style.width = '88%';
        ocrProgressText.textContent = 'خوێندنەوەی سندووقی کۆی گشتی...';
        try {
          await worker.setParameters({ tessedit_char_whitelist: '0123456789.,' });
          for (const box of pre.invertedBoxes.slice(0, 3)) {
            const boxCanvas = createInvertedBoxCanvas(pre.grayCanvas, box);
            const bRes = await worker.recognize(boxCanvas);
            const nums = extractLineAmounts((bRes && bRes.data && bRes.data.text) || '');
            for (const val of nums) {
              if (val >= 250) invertedTotals.push(val);
            }
          }
        } catch {} finally {
          try { await worker.setParameters({ tessedit_char_whitelist: '' }); } catch {}
        }
      }

      let parsed = parseReceiptSmart(ocrData, {
        imgWidth: pre.width,
        imgHeight: pre.height,
        tableGrid: pre.tableGrid,
        invertedTotals,
      });

      // Pass 3: Per-Column High-Precision Digits-Only Re-Read (2.5x upscaled strip + PSM 6 per column!)
      if (worker && !parsed.mathMatches && parsed.colRanges && parsed.colRanges.length >= 2) {
        const numCols = parsed.colRanges.filter((c) => c.role === 'qty' || c.role === 'unit' || c.role === 'total');
        if (numCols.length >= 1 && (parsed.headerBottomY || 0) > 0) {
          ocrProgressFill.style.width = '92%';
          ocrProgressText.textContent = 'پشکنینەوەی ستوون بە ستوونی ژمارەکان...';
          try {
            const yMin = Math.max(0, Math.floor((parsed.headerBottomY || 0) + 2));
            const yMax = Math.min(
              pre.height,
              parsed.footerTopY > yMin + 40 ? Math.ceil(parsed.footerTopY - 2) : pre.height
            );
            const cropH = yMax - yMin;
            if (cropH > 40) {
              const allNewColWords = [];
              const replaceZones = [];
              await worker.setParameters({
                tessedit_char_whitelist: '0123456789.,',
                tessedit_pageseg_mode: '6',
              });
              for (const col of numCols) {
                const xMin = Math.max(0, Math.floor(col.xLeft + 2));
                const xMax = Math.min(pre.width, Math.ceil(col.xRight - 2));
                const cropW = xMax - xMin;
                if (cropW < 18 || cropW > pre.width * 0.42) continue;

                // 2.5x upscale + crisp white padding makes thin thermal digits razor sharp for Tesseract
                const up = 2.5;
                const pad = 22;
                const stripCanvas = document.createElement('canvas');
                stripCanvas.width = Math.round(cropW * up) + pad * 2;
                stripCanvas.height = Math.round(cropH * up) + pad * 2;
                const sctx = stripCanvas.getContext('2d');
                sctx.fillStyle = '#ffffff';
                sctx.fillRect(0, 0, stripCanvas.width, stripCanvas.height);
                sctx.imageSmoothingEnabled = true;
                sctx.imageSmoothingQuality = 'high';
                sctx.drawImage(pre.processedCanvas, xMin, yMin, cropW, cropH, pad, pad, Math.round(cropW * up), Math.round(cropH * up));

                const colRes = await worker.recognize(stripCanvas);
                const mappedWords = ((colRes && colRes.data && colRes.data.words) || [])
                  .filter((w) => w && w.bbox && typeof w.text === 'string' && w.text.trim())
                  .map((w) => ({
                    ...w,
                    bbox: {
                      x0: xMin + Math.max(0, (w.bbox.x0 - pad) / up),
                      y0: yMin + Math.max(0, (w.bbox.y0 - pad) / up),
                      x1: xMin + Math.max(0, (w.bbox.x1 - pad) / up),
                      y1: yMin + Math.max(0, (w.bbox.y1 - pad) / up),
                    },
                  }));
                if (mappedWords.length) {
                  allNewColWords.push(...mappedWords);
                  replaceZones.push({ xMin, xMax, yMin, yMax });
                }
              }
              await worker.setParameters({
                tessedit_char_whitelist: '',
                tessedit_pageseg_mode: '3',
              });

              if (allNewColWords.length) {
                // Keep header, footer, serial, and item-name columns intact; swap in high-precision column strips
                const keepWords = ((ocrData && ocrData.words) || []).filter((w) => {
                  const cx = ((Number(w.bbox && w.bbox.x0) || 0) + (Number(w.bbox && w.bbox.x1) || 0)) / 2;
                  const cy = ((Number(w.bbox && w.bbox.y0) || 0) + (Number(w.bbox && w.bbox.y1) || 0)) / 2;
                  return !replaceZones.some((z) => cx >= z.xMin && cx <= z.xMax && cy >= z.yMin && cy <= z.yMax);
                });
                const mergedParsed = parseReceiptSmart(
                  { words: [...keepWords, ...allNewColWords], text: ocrData.text },
                  {
                    imgWidth: pre.width,
                    imgHeight: pre.height,
                    tableGrid: pre.tableGrid,
                    invertedTotals,
                  }
                );
                if (
                  mergedParsed.mathMatches ||
                  mergedParsed.items.length > parsed.items.length ||
                  (mergedParsed.items.length >= parsed.items.length && mergedParsed.diff < parsed.diff)
                ) {
                  parsed = mergedParsed;
                }
              }
            }
          } catch {}
        }
      }

      ocrProgressFill.style.width = '100%';
      populateOcrResult({
        engine: 'local',
        isReceipt: true,
        storeName: parsed.storeName || '',
        receiptDate: parsed.receiptDate || '',
        currency: parsed.currency || 'IQD',
        items: parsed.items,
        discount: parsed.discount || 0,
        taxOrService: parsed.taxOrService || 0,
        grandTotal: parsed.grandTotal || 0,
        confidence: parsed.confidence,
        layoutLabel: parsed.layoutLabel,
        note: parsed.mathMatches
          ? 'کۆی گشتی شتەکان بە تەواوی لەگەڵ کۆتا مجموعی وەسڵەکە یەکسانە.'
          : 'تکایە نرخەکان یان کۆی گشتی لەسەر وەسڵەکە پێداچوونەوە بکە (دەتوانیت ڕاستەوخۆ چاکیان بکەیت).',
        rawText: parsed.rawText || '(دەق نەدۆزرایەوە)',
      });
    } catch {
      showOcrError(
        'خوێندنەوەی ناوخۆیی سەرکەوتوو نەبوو',
        !navigator.onLine
          ? 'بۆ یەکەمجار پێویستە بە ئینتەرنێت وەسڵێک سکان بکەیت تاوەکو مۆدێلی زمانەکە لە مۆبایلەکەتدا خەزن بێت.'
          : 'تکایە وێنەیەکی ڕاستتر و ڕوونتر بگرە و دووبارە تاقیبکەرەوە.',
        true
      );
    } finally {
      if (worker) {
        try { await worker.terminate(); } catch {}
      }
      isScanning = false;
      receiptCameraInput.value = '';
      receiptGalleryInput.value = '';
    }
  }

  function applyOcrToForm() {
    const store = ocrStoreInput.value.trim();
    const total = ocrTotalInput.value.trim();
    const itemsText = formatOcrNoteSummary()
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .join('\n');
    if (store) inpCli.value = store;
    if (total) inpAmt.value = formatMoneyInputStr(total);
    if (itemsText) {
      inpNote.value = itemsText;
      autoResizeNoteInput();
    }
  }

  // ---------- PWA Install Prompt ----------
  function initPwaInstall() {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    if (isStandalone) {
      pwaInstallBtn.classList.add('hidden');
      return;
    }

    const isIOS = /iphone|ipad|ipod/.test(navigator.userAgent.toLowerCase());
    if (isIOS) {
      pwaInstallBtn.classList.remove('hidden');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      pwaInstallBtn.classList.remove('hidden');
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      pwaInstallBtn.classList.add('hidden');
      showToast('حسابی وەک ئەپ دامەزرا', 'success');
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
      });
    }
  }

  // ---------- Event Listeners ----------
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = logEmail.value.trim();
    const pass = logPass.value;
    if (!email || !pass) {
      showToast('تکایە ئیمەیڵ و پاسوۆرد بنووسە', 'error');
      return;
    }
    if (!navigator.onLine) {
      showToast('بۆ یەکەم چوونەژوورەوە ئینتەرنێت پێویستە', 'error');
      return;
    }
    loginBtn.disabled = true;
    try {
      await auth.signInWithEmailAndPassword(email, pass);
    } catch (err) {
      showToast(err && err.message ? err.message : 'چوونەژوورەوە سەرکەوتوو نەبوو', 'error');
    } finally {
      loginBtn.disabled = false;
    }
  });

  pinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!pinLoaded) {
      showToast('تکایە چاوەڕێ بە...', '');
      return;
    }
    const input = pinInput.value.trim();
    if (hashPinSync(input, currentUid) === correctPinHash) {
      pinInput.value = '';
      showScreen(mainScreen);
      loadDashboard(currentUid);
      startPolling();
    } else {
      pinInput.value = '';
      pinInput.focus();
      showToast('کۆدی PIN هەڵەیە', 'error');
    }
  });

  pinLogoutBtn.addEventListener('click', () => auth.signOut());
  logoutBtn.addEventListener('click', () => auth.signOut());

  refreshPricesBtn.addEventListener('click', fetchPrices);

  priceMenuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePriceMenu();
  });

  priceMenu.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  document.addEventListener('click', () => {
    if (priceMenu.classList.contains('active')) {
      togglePriceMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (priceMenu.classList.contains('active')) togglePriceMenu(false);
      if (!receiptModal.classList.contains('hidden')) closeReceiptModal();
      if (!goalModal.classList.contains('hidden')) closeGoalModal();
      if (!goalTxModal.classList.contains('hidden')) closeGoalTxModal();
      if (!budgetModal.classList.contains('hidden')) closeBudgetModal();
      if (!iosInstallModal.classList.contains('hidden')) iosInstallModal.classList.add('hidden');
    }
  });

  copyTelegramBtn.addEventListener('click', copyPricesForTelegram);

  pwaInstallBtn.addEventListener('click', async () => {
    togglePriceMenu(false);
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') {
        deferredInstallPrompt = null;
        pwaInstallBtn.classList.add('hidden');
      }
      return;
    }
    const isIOS = /iphone|ipad|ipod/.test(navigator.userAgent.toLowerCase());
    if (isIOS) {
      iosInstallModal.classList.remove('hidden');
    }
  });

  iosModalClose.addEventListener('click', () => iosInstallModal.classList.add('hidden'));
  iosModalOk.addEventListener('click', () => iosInstallModal.classList.add('hidden'));
  iosInstallModal.addEventListener('click', (e) => {
    if (e.target === iosInstallModal) iosInstallModal.classList.add('hidden');
  });

  syncRetryBtn.addEventListener('click', () => syncOfflineQueue(true));

  function applyAndSaveUsdRate(rawVal, showFeedback) {
    const val = Math.round(Number(rawVal) || 0);
    if (!Number.isFinite(val) || val < 1000 || val > 10000000) {
      if (showFeedback) showToast('تکایە نرخێکی دروست بنووسە (نموونە: 168,600)', 'error');
      return false;
    }
    try {
      localStorage.setItem(LS_USD_RATE, String(val));
    } catch (_) {}
    const formatted = formatMoney(val);
    if (usdRateInput) {
      usdRateInput.dataset.userEdited = '1';
      if (document.activeElement !== usdRateInput) usdRateInput.value = formatted;
    }
    const convInp = document.getElementById('conv_rate_input');
    if (convInp && document.activeElement !== convInp) convInp.value = formatted;
    const rateDisp = document.getElementById('set_usd_rate_display');
    if (rateDisp) rateDisp.textContent = '$100 = ' + formatted;
    const convLbl = document.getElementById('conv_rate_label');
    if (convLbl) convLbl.textContent = '$100 = ' + formatIqd(val);
    calculateAllPrices();
    if (typeof convUsdInput !== 'undefined' && convUsdInput && typeof convIqdInput !== 'undefined' && convIqdInput) {
      const u = parseMoney(convUsdInput.value);
      if (u > 0) convIqdInput.value = formatMoney(u * (val / 100));
    }
    if (showFeedback) {
      showToast('نرخی $100 خەزن کرا: ' + formatIqd(val), 'success');
    }
    return true;
  }

  usdRateInput.addEventListener('input', () => {
    const val = parseMoney(usdRateInput.value);
    if (Number.isFinite(val) && val >= 1000) {
      applyAndSaveUsdRate(val, false);
    } else {
      calculateAllPrices();
    }
  });
  usdRateInput.addEventListener('change', () => {
    const val = parseMoney(usdRateInput.value);
    if (Number.isFinite(val) && val >= 1000) {
      usdRateInput.value = formatMoney(Math.round(val));
      applyAndSaveUsdRate(val, true);
    }
  });

  searchBox.addEventListener('input', applySearchFilter);

  clearSearchBtn.addEventListener('click', () => {
    searchBox.value = '';
    searchBox.focus();
    applySearchFilter();
  });

  filterMonthBtn.addEventListener('click', () => setFilterMode('current'));
  filterDateBtn.addEventListener('click', () => setFilterMode('date'));
  filterAllBtn.addEventListener('click', () => setFilterMode('all'));

  filterMonthInput.addEventListener('change', () => {
    const val = filterMonthInput.value;
    const m = val && val.match(/^(\d{4})-(\d{2})$/);
    if (!m) return;
    const bounds = getMonthBounds(Number(m[1]), Number(m[2]));
    filterFromDate.value = bounds.from;
    filterToDate.value = bounds.to;
    applySearchFilter();
  });

  filterFromDate.addEventListener('change', () => {
    filterMonthInput.value = '';
    applySearchFilter();
  });

  filterToDate.addEventListener('change', () => {
    filterMonthInput.value = '';
    applySearchFilter();
  });

  txListEl.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-action="toggle-note"]');
    if (toggleBtn) {
      e.stopPropagation();
      const key = toggleBtn.dataset.key || '';
      if (!key) return;
      if (expandedTxKeys.has(key)) {
        expandedTxKeys.delete(key);
      } else {
        expandedTxKeys.add(key);
      }
      const item = getMergedTransactions().find((t) => String(t.key || '') === key);
      const wrap = toggleBtn.closest('.tx-note-wrap');
      if (item && wrap) {
        const res = renderTxNoteHtml(item.wasf || '', key);
        wrap.outerHTML = res.html;
      } else {
        applySearchFilter();
      }
      return;
    }
    const showAllBtn = e.target.closest('[data-action="show-all"]');
    if (showAllBtn) {
      setFilterMode('all');
      return;
    }
    const editBtn = e.target.closest('[data-action="edit-tx"]');
    if (editBtn) {
      openEditTxModal(editBtn.dataset.key, editBtn.dataset.pending === '1');
      return;
    }
    const delBtn = e.target.closest('[data-action="delete-tx"]');
    if (delBtn) {
      openDeleteTxModal(delBtn.dataset.key, delBtn.dataset.pending === '1');
    }
  });

  if (inpNote) {
    inpNote.addEventListener('input', autoResizeNoteInput);
  }

  if (openReportBtn) {
    openReportBtn.addEventListener('click', openReportModal);
  }

  btnAdd.addEventListener('click', () => saveRecord('مضاف'));
  btnWithdraw.addEventListener('click', () => saveRecord('سحب'));

  // Receipt scanner events
  scanReceiptBtn.addEventListener('click', openReceiptModal);
  receiptModalClose.addEventListener('click', closeReceiptModal);
  receiptModal.addEventListener('click', (e) => {
    if (e.target === receiptModal) closeReceiptModal();
  });
  ocrOpenCameraBtn.addEventListener('click', () => receiptCameraInput.click());
  ocrOpenGalleryBtn.addEventListener('click', () => receiptGalleryInput.click());
  ocrRescanBtn.addEventListener('click', () => showOcrView(ocrPickView));
  ocrErrorRescanBtn.addEventListener('click', () => showOcrView(ocrPickView));
  ocrRetryAiBtn.addEventListener('click', () => {
    if (lastReceiptFile && AI_RECEIPT_WORKER_URL) processReceiptWithAi(lastReceiptFile);
  });
  ocrLocalFallbackBtn.addEventListener('click', () => {
    if (lastReceiptFile) runLocalTesseractOcr(lastReceiptFile);
  });
  receiptCameraInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) runLocalTesseractOcr(file);
  });
  receiptGalleryInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) runLocalTesseractOcr(file);
  });

  ocrTotalInput.addEventListener('input', recalculateOcrMath);
  ocrDiscountInput.addEventListener('input', recalculateOcrMath);
  ocrTaxInput.addEventListener('input', recalculateOcrMath);
  ocrUseCalcBtn.addEventListener('click', () => {
    if (ocrCalculatedTotal > 0) {
      ocrTotalInput.value = formatMoneyInputStr(ocrCalculatedTotal);
      recalculateOcrMath();
    }
  });
  ocrAddItemBtn.addEventListener('click', () => {
    ocrItemsState.push({ name: '', qty: 1, unitPrice: 0, lineTotal: 0 });
    renderOcrItemsEditor();
    const lastInput = ocrItemsEditor.querySelector('.ocr-item-row:last-child input[data-field="name"]');
    if (lastInput) lastInput.focus();
  });
  ocrItemsEditor.addEventListener('input', (e) => {
    const target = e.target;
    const row = target.closest('.ocr-item-row');
    if (!row) return;
    const idx = Number(row.dataset.idx);
    const field = target.dataset.field;
    if (!Number.isInteger(idx) || !ocrItemsState[idx] || !field) return;
    const item = ocrItemsState[idx];
    if (field === 'name') {
      item.name = target.value;
    } else if (field === 'qty') {
      item.qty = Math.max(0.01, parseMoney(target.value) || 1);
      if (item.unitPrice > 0) {
        item.lineTotal = Math.round(item.qty * item.unitPrice * 100) / 100;
        const totEl = row.querySelector('input[data-field="lineTotal"]');
        if (totEl) totEl.value = formatMoneyInputStr(item.lineTotal);
        recalculateOcrMath();
      }
    } else if (field === 'unitPrice') {
      const formatted = formatMoneyInputStr(target.value);
      if (formatted !== target.value) target.value = formatted;
      item.unitPrice = Math.max(0, parseMoney(formatted));
      item.lineTotal = Math.round(item.qty * item.unitPrice * 100) / 100;
      const totEl = row.querySelector('input[data-field="lineTotal"]');
      if (totEl) totEl.value = formatMoneyInputStr(item.lineTotal);
      recalculateOcrMath();
    } else if (field === 'lineTotal') {
      const formatted = formatMoneyInputStr(target.value);
      if (formatted !== target.value) target.value = formatted;
      item.lineTotal = Math.max(0, parseMoney(formatted));
      recalculateOcrMath();
    }
  });
  ocrItemsEditor.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-del-idx]');
    if (!btn) return;
    const idx = Number(btn.dataset.delIdx);
    if (!Number.isInteger(idx)) return;
    ocrItemsState.splice(idx, 1);
    renderOcrItemsEditor();
  });

  ocrFillOnlyBtn.addEventListener('click', () => {
    applyOcrToForm();
    closeReceiptModal();
    showToast('زانیارییەکانی وەسڵ خرایە ناو فۆرم', 'success');
  });

  ocrSaveExpenseBtn.addEventListener('click', async () => {
    const total = parseMoney(ocrTotalInput.value);
    const store = ocrStoreInput.value.trim() || 'مەسرەف / وەسڵ';
    const note = formatOcrNoteSummary()
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .join('\n');
    if (!Number.isFinite(total) || total <= 0) {
      showToast('تکایە کۆی گشتی دروست بنووسە', 'error');
      ocrTotalInput.focus();
      return;
    }
    const ok = await saveRecord('سحب', { amount: total, client: store, note });
    if (ok) {
      closeReceiptModal();
    }
  });

  // Online / Offline connectivity listeners
  window.addEventListener('online', () => {
    updateSyncBanner();
    if (currentUid && !mainScreen.classList.contains('hidden')) {
      syncOfflineQueue();
      fetchPrices();
      connectGoldStream();
    }
  });

  window.addEventListener('offline', () => {
    updateSyncBanner();
    disconnectGoldStream();
  });

  document.addEventListener('visibilitychange', () => {
    if (!currentUid || mainScreen.classList.contains('hidden')) return;
    if (document.hidden) {
      disconnectGoldStream();
    } else if (navigator.onLine) {
      fetchPrices();
      connectGoldStream();
    }
  });

  // ---------- Auth State Observer ----------
  auth.onAuthStateChanged((user) => {
    detachDbListeners();
    stopPolling();
    togglePriceMenu(false);

    if (user) {
      currentUid = user.uid;
      mySessionStartedAt = Date.now();
      correctPinHash = '';
      pinLoaded = false;
      pinBtn.disabled = true;
      pinSubtitle.textContent = 'چاوەڕێی پشتڕاستکردنەوەی هەژمار...';
      showScreen(pinScreen);
      setTimeout(() => pinInput.focus(), 100);

      // Admin UI section strictly gated to tafteshok@gmail.com
      const adminSec = document.getElementById('set_admin_section');
      if (adminSec) adminSec.classList.toggle('hidden', !isAdminUser(user));

      const cached = getSessionCache();
      const applyCachedPin = () => {
        if (cached && cached.uid === user.uid && cached.pinHash) {
          correctPinHash = cached.pinHash;
          pinLoaded = true;
          pinBtn.disabled = false;
          pinSubtitle.textContent = 'دۆخی ئۆفڵاین — کۆدی PIN بنووسە بۆ کردنەوەی حسابات';
          return true;
        }
        return false;
      };

      if (!navigator.onLine) {
        if (!applyCachedPin()) {
          pinBtn.disabled = false;
          pinSubtitle.textContent = 'بۆ یەکەم کردنەوە ئینتەرنێت پێویستە';
        }
        return;
      }

      withTimeout(db.ref('andam/' + user.uid).once('value'), 4500)
        .then((snap) => {
          const val = snap.val();
          myBlocked = Boolean(val && val.blocked);
          myBlockReason = String((val && val.blockReason) || '');
          myTransferFrozen = Boolean(val && val.transferFrozen);

          if (!isAdminUser(user) && myBlocked) {
            if (typeof showBlockedScreen === 'function') {
              showBlockedScreen('account_blocked', myBlockReason);
            }
            return;
          }
          if (!isAdminUser(user) && appConfig.maintenanceMode) {
            if (typeof showBlockedScreen === 'function') {
              showBlockedScreen('maintenance', appConfig.maintenanceMessage);
            }
            return;
          }

          const pinStr = val && val.PIN != null ? String(val.PIN) : '';
          correctPinHash = hashPinSync(pinStr, user.uid);
          saveSessionCache({
            uid: user.uid,
            name: (val && val.name) || 'بەکارهێنەر',
            para: (val && Number(val.para)) || 0,
            pinHash: correctPinHash,
          });
          pinLoaded = true;
          pinBtn.disabled = false;
          pinSubtitle.textContent = 'کۆدی PIN بنووسە بۆ کردنەوەی حسابات';
        })
        .catch(() => {
          if (!applyCachedPin()) {
            pinLoaded = false;
            pinBtn.disabled = false;
            pinSubtitle.textContent = 'کێشە لە پەیوەندی لەگەڵ داتابەیس';
            showToast('کێشە لە پەیوەندی لەگەڵ داتابەیس', 'error');
          }
        });
    } else {
      currentUid = null;
      correctPinHash = '';
      pinLoaded = false;
      myBlocked = false;
      myBlockReason = '';
      myTransferFrozen = false;
      syncedTransactions = [];
      offlineQueue = [];
      savingsGoals = [];
      const adminSec = document.getElementById('set_admin_section');
      if (adminSec) adminSec.classList.add('hidden');
      const admModal = document.getElementById('admin_modal');
      if (admModal) admModal.classList.add('hidden');
      switchView('wallet');
      logPass.value = '';
      pinInput.value = '';
      showScreen(loginScreen);
    }
  });

  // View Switcher & Savings Jar Events
  tabWalletBtn.addEventListener('click', () => switchView('wallet'));
  tabSavingsBtn.addEventListener('click', () => switchView('savings'));
  quickSavingsJump.addEventListener('click', () => switchView('savings'));
  walletBudgetAlert.addEventListener('click', () => switchView('savings'));

  editBudgetBtn.addEventListener('click', openBudgetModal);
  budgetModalClose.addEventListener('click', closeBudgetModal);
  budgetModal.addEventListener('click', (e) => {
    if (e.target === budgetModal) closeBudgetModal();
  });
  budgetModal.querySelectorAll('[data-budget-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      budgetLimitInput.value = formatMoney(btn.dataset.budgetPreset);
    });
  });
  budgetSaveBtn.addEventListener('click', () => {
    const val = parseMoney(budgetLimitInput.value);
    if (!Number.isFinite(val) || val < 0) {
      showToast('تکایە بڕی بودجەی دروست بنووسە', 'error');
      return;
    }
    monthlyBudget = Math.round(val);
    persistSavingsState();
    updateSpendingGuardian();
    closeBudgetModal();
    showToast('بودجەی مانگانە پاشەکەوتکرا', 'success');
  });

  newGoalBtn.addEventListener('click', () => openGoalModal(null));
  goalModalClose.addEventListener('click', closeGoalModal);
  goalModal.addEventListener('click', (e) => {
    if (e.target === goalModal) closeGoalModal();
  });
  goalIconPicker.addEventListener('click', (e) => {
    const btn = e.target.closest('.icon-choice');
    if (!btn) return;
    selectedGoalIcon = resolveGoalIconKey(btn.dataset.icon);
    goalIconPicker.querySelectorAll('.icon-choice').forEach((el) => {
      el.classList.toggle('active', el === btn);
    });
  });
  goalModal.querySelectorAll('[data-goal-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goalTargetInput.value = formatMoney(btn.dataset.goalPreset);
    });
  });
  goalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = goalNameInput.value.trim();
    const target = parseMoney(goalTargetInput.value);
    if (!name) {
      showToast('تکایە ناوی دەخیلە بنووسە', 'error');
      goalNameInput.focus();
      return;
    }
    if (!Number.isFinite(target) || target <= 0) {
      showToast('تکایە ئامانجێکی دروست بنووسە', 'error');
      goalTargetInput.focus();
      return;
    }

    const targetDate = goalTargetDateInput ? goalTargetDateInput.value || '' : '';
    const locked = goalLockedInput ? Boolean(goalLockedInput.checked) : false;

    if (editingGoalId) {
      const idx = savingsGoals.findIndex((g) => g.id === editingGoalId);
      if (idx !== -1) {
        savingsGoals[idx] = Object.assign({}, savingsGoals[idx], {
          name,
          target: Math.round(target),
          icon: selectedGoalIcon,
          targetDate,
          locked,
        });
      }
      showToast(t('jarUpdated'), 'success');
    } else {
      savingsGoals.push({
        id: 'goal_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name,
        target: Math.round(target),
        saved: 0,
        icon: selectedGoalIcon,
        targetDate,
        locked,
        logs: [],
        createdAt: Date.now(),
      });
      showToast(t('jarCreated'), 'success');
    }
    persistSavingsState();
    updateBalanceDisplay();
    renderSavingsGoals();
    closeGoalModal();
  });

  goalDeleteBtn.addEventListener('click', () => {
    if (!editingGoalId) return;
    if (pendingDeleteGoalId !== editingGoalId) {
      pendingDeleteGoalId = editingGoalId;
      goalDeleteBtn.textContent = 'دڵنیایت؟ دووبارە دابگرە';
      return;
    }
    savingsGoals = savingsGoals.filter((g) => g.id !== editingGoalId);
    expandedGoalLogs.delete(editingGoalId);
    persistSavingsState();
    updateBalanceDisplay();
    renderSavingsGoals();
    closeGoalModal();
    showToast('دەخیلە سڕایەوە', 'success');
  });

  savingsGoalsList.addEventListener('click', (e) => {
    const firstBtn = e.target.closest('[data-action="create-first-goal"]');
    if (firstBtn) {
      openGoalModal(null);
      return;
    }
    const actBtn = e.target.closest('[data-goal-action]');
    if (!actBtn) return;
    const id = actBtn.dataset.id;
    const action = actBtn.dataset.goalAction;
    if (action === 'deposit') openGoalTxModal(id, 'wallet');
    else if (action === 'return') openGoalTxModal(id, 'return');
    else if (action === 'edit') {
      const g = savingsGoals.find((x) => x.id === id);
      if (g) openGoalModal(g);
    } else if (action === 'logs') {
      if (expandedGoalLogs.has(id)) expandedGoalLogs.delete(id);
      else expandedGoalLogs.add(id);
      renderSavingsGoals();
    }
  });

  goalTxClose.addEventListener('click', closeGoalTxModal);
  goalTxModal.addEventListener('click', (e) => {
    if (e.target === goalTxModal) closeGoalTxModal();
  });
  goalTxModal.querySelectorAll('.tx-mode-tab').forEach((btn) => {
    btn.addEventListener('click', () => setGoalTxMode(btn.dataset.txMode));
  });
  goalTxModal.querySelectorAll('[data-tx-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goalTxAmount.value = formatMoney(btn.dataset.txPreset);
      updateGoalTxPreview();
    });
  });
  goalTxAmount.addEventListener('input', updateGoalTxPreview);

  goalTxSubmitBtn.addEventListener('click', async () => {
    const goal = savingsGoals.find((g) => g.id === txGoalId);
    if (!goal) return;
    const amt = parseMoney(goalTxAmount.value);
    const note = goalTxNote.value.trim();

    if (!Number.isFinite(amt) || amt <= 0) {
      showToast('تکایە بڕی پارەی دروست بنووسە', 'error');
      goalTxAmount.focus();
      return;
    }

    const prevSaved = Number(goal.saved) || 0;
    const target = Math.max(1, Number(goal.target) || 1);
    const prevPct = (prevSaved / target) * 100;

    if (txGoalMode === 'return' && goal.locked) {
      showToast(t('jarLockedWarning'), 'error');
      return;
    }

    if (txGoalMode === 'return' && amt > prevSaved) {
      showToast('ئەم بڕە زیاترە لە پارەی ناو دەخیلەکە', 'error');
      return;
    }

    goalTxSubmitBtn.disabled = true;
    try {
      if (txGoalMode === 'wallet') {
        const ok = await saveRecord('سحب', {
          amount: amt,
          client: 'دەخیلە: ' + goal.name,
          note: note || 'تحویل بۆ دەخیلە (داخراو)',
        });
        if (!ok) return;
      } else if (txGoalMode === 'return') {
        const ok = await saveRecord('مضاف', {
          amount: amt,
          client: 'گەڕاندنەوە لە دەخیلە: ' + goal.name,
          note: note || 'گەڕاندنەوە بۆ باڵانسی سەرەکی',
        });
        if (!ok) return;
      }

      const now = new Date();
      const timeStr =
        now.toLocaleDateString('en-GB') +
        ' | ' +
        now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

      const nextSaved = txGoalMode === 'return' ? Math.max(0, prevSaved - amt) : prevSaved + amt;
      const nextPct = (nextSaved / target) * 100;

      goal.saved = nextSaved;
      if (!Array.isArray(goal.logs)) goal.logs = [];
      goal.logs.push({ mode: txGoalMode, amount: amt, note, tarex: timeStr });

      lastGoalAnim = {
        goalId: goal.id,
        prevPct,
        nextPct,
        delta: amt,
        isReturn: txGoalMode === 'return',
      };

      persistSavingsState();
      updateBalanceDisplay();
      closeGoalTxModal();
      renderSavingsGoals();

      if (txGoalMode !== 'return' && nextSaved >= target && prevSaved < target) {
        showToast('پیرۆزە! دەخیلەی "' + goal.name + '" گەیشتە ئامانجەکەی', 'success');
      } else {
        showToast(
          txGoalMode === 'return'
            ? 'پارە گەڕێندرایەوە سەر باڵانسی سەرەکی'
            : 'پارە بە سەرکەوتوویی خرایە ناو دەخیلە',
          'success'
        );
      }
    } finally {
      goalTxSubmitBtn.disabled = false;
    }
  });

  // Warm recessed Moroccan LED cove lighting controller
  function initLedCoveLighting() {
    const LED_TARGETS =
      '.glass-card, .glass-card-soft, .glass-card-tight, .glass-bar, .glass-panel, .gold-card, .jar-card, .modal-sheet, .tx-item, .bottom-dock, .app-view-tab, .filter-tab, .btn-tx, .icon-btn, .live-price-trigger, .ocr-source-btn, .btn-scan-receipt, .btn-new-goal, .jar-btn';

    document.addEventListener(
      'pointerdown',
      (e) => {
        const el = e.target && e.target.closest ? e.target.closest(LED_TARGETS) : null;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        el.style.setProperty('--led-x', x.toFixed(1) + '%');
        el.style.setProperty('--led-y', y.toFixed(1) + '%');
        el.classList.remove('led-lit');
        // Force reflow so rapid consecutive taps re-trigger the warm LED flare cleanly
        void el.offsetWidth;
        el.classList.add('led-lit');
        if (el._ledTimer) clearTimeout(el._ledTimer);
        el._ledTimer = setTimeout(() => {
          el.classList.remove('led-lit');
        }, 950);
      },
      { passive: true }
    );
  }

  // ---------- Edit & Delete Transactions (Exact Balance Deltas + Offline Queue Safe) ----------
  function isSavingsTxRecord(item) {
    return /^(دەخیلە:|گەڕاندنەوە لە دەخیلە:)/.test(String((item && item.name) || ''));
  }

  function findTransactionByKey(key, isPendingHint) {
    if (!key) return null;
    if (isPendingHint) {
      const q = offlineQueue.find((t) => t.key === key);
      if (q) return { item: q, isPending: true };
    }
    const s = syncedTransactions.find((t) => t.key === key);
    if (s) return { item: s, isPending: false };
    const qFallback = offlineQueue.find((t) => t.key === key);
    if (qFallback) return { item: qFallback, isPending: true };
    return null;
  }

  function formatDisplayDateTime(isoDate, time24) {
    const parts = String(isoDate || '').split('-');
    if (parts.length !== 3) return '';
    const dStr = parts[2] + '/' + parts[1] + '/' + parts[0];
    const tStr = time24 && /^\d{2}:\d{2}$/.test(time24) ? time24 : '12:00';
    return dStr + ' | ' + tStr;
  }

  function extractTime24(tarex) {
    const m = normalizeDigits(tarex || '').match(/(\d{1,2}):(\d{2})/);
    if (!m) return '12:00';
    const hh = Math.min(23, Math.max(0, Number(m[1])));
    const mm = Math.min(59, Math.max(0, Number(m[2])));
    return pad2(hh) + ':' + pad2(mm);
  }

  function setEditTxType(type) {
    editingTxType = type === 'مضاف' ? 'مضاف' : 'سحب';
    editTxTypeExpense.classList.toggle('active-expense', editingTxType === 'سحب');
    editTxTypeIncome.classList.toggle('active-income', editingTxType === 'مضاف');
  }

  function openEditTxModal(key, isPendingHint) {
    const found = findTransactionByKey(key, isPendingHint);
    if (!found) {
      showToast('ئەم مامەڵەیە نەدۆزرایەوە', 'error');
      return;
    }
    if (!found.isPending && !navigator.onLine) {
      showToast('بۆ دەستکاریکردنی مامەڵەی پاشەکەوتکراوی سێرڤەر، پێویستت بە ئینتەرنێتە', 'error');
      return;
    }
    const item = found.item;
    editingTxKey = item.key;
    editingTxIsPending = found.isPending;
    setEditTxType(item.color === 'مضاف' ? 'مضاف' : 'سحب');
    editTxAmount.value = formatMoneyInputStr(Number(item.para) || '');
    editTxName.value = String(item.name || '');
    editTxNote.value = String(item.wasf || '');
    const iso = parseItemDate(item.tarex);
    const now = new Date();
    const todayIso = now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
    editTxDate.value = iso || todayIso;
    editTxTime.value = extractTime24(item.tarex);
    editTxSavingsNote.classList.toggle('hidden', !isSavingsTxRecord(item));
    editTxModal.classList.remove('hidden');
    setTimeout(() => editTxAmount.focus(), 60);
  }

  function closeEditTxModal() {
    editTxModal.classList.add('hidden');
    editingTxKey = null;
    editingTxIsPending = false;
  }

  async function saveEditedTransaction() {
    if (isMutatingTx || !currentUid || !editingTxKey) return;
    const found = findTransactionByKey(editingTxKey, editingTxIsPending);
    if (!found) {
      closeEditTxModal();
      showToast('مامەڵەکە نەدۆزرایەوە', 'error');
      return;
    }

    const newAmt = parseMoney(editTxAmount.value);
    const newName = editTxName.value.trim();
    const newNote = editTxNote.value.trim();
    const newDate = editTxDate.value;
    const newTime = editTxTime.value || '12:00';
    const newColor = editingTxType;

    if (!Number.isFinite(newAmt) || newAmt <= 0) {
      showToast('تکایە بڕی پارەی دروست بنووسە', 'error');
      editTxAmount.focus();
      return;
    }
    if (!newName) {
      showToast('تکایە ناو / کڕیار بنووسە', 'error');
      editTxName.focus();
      return;
    }

    const oldItem = found.item;
    const newTarex = newDate ? formatDisplayDateTime(newDate, newTime) : oldItem.tarex;
    const updatedRecord = {
      name: newName,
      para: String(newAmt),
      wasf: newNote,
      tarex: newTarex,
      color: newColor,
      uid: currentUid,
      key: oldItem.key,
    };

    if (found.isPending) {
      offlineQueue = offlineQueue.map((q) =>
        q.key === oldItem.key ? Object.assign({}, q, updatedRecord) : q
      );
      saveOfflineQueue(currentUid, offlineQueue);
      updateBalanceDisplay();
      updateSyncBanner();
      applySearchFilter();
      closeEditTxModal();
      showToast('مامەڵەی ئۆفڵاین دەستکاریکرا', 'success');
      return;
    }

    if (!navigator.onLine) {
      showToast('ئینتەرنێت پچڕاوە — دەستکاریکردن جێبەجێ نەکرا', 'error');
      return;
    }

    const oldAmt = Number(oldItem.para) || 0;
    const oldSigned = oldItem.color === 'مضاف' ? oldAmt : -oldAmt;
    const newSigned = newColor === 'مضاف' ? newAmt : -newAmt;
    const balanceDelta = newSigned - oldSigned;

    isMutatingTx = true;
    editTxSave.disabled = true;
    try {
      await withTimeout(db.ref('casher/' + oldItem.key).set(updatedRecord), 6000);
      if (balanceDelta !== 0) {
        await withTimeout(
          db.ref('andam/' + currentUid + '/para').transaction((curr) => {
            return (Number(curr) || 0) + balanceDelta;
          }),
          6000
        );
      }
      syncedTransactions = syncedTransactions.map((t) =>
        t.key === oldItem.key ? updatedRecord : t
      );
      saveLocalTxCache(currentUid, syncedTransactions);
      updateBalanceDisplay();
      applySearchFilter();
      closeEditTxModal();
      showToast('گۆڕانکارییەکان پاشەکەوتکران و باڵانس نوێکرایەوە', 'success');
    } catch (_) {
      showToast('کێشە لە پاشەکەوتکردن — تکایە دووبارە تاقیبکەرەوە', 'error');
    } finally {
      isMutatingTx = false;
      editTxSave.disabled = false;
    }
  }

  function openDeleteTxModal(key, isPendingHint) {
    const found = findTransactionByKey(key, isPendingHint);
    if (!found) {
      showToast('ئەم مامەڵەیە نەدۆزرایەوە', 'error');
      return;
    }
    if (!found.isPending && !navigator.onLine) {
      showToast('بۆ سڕینەوەی مامەڵەی پاشەکەوتکراوی سێرڤەر، پێویستت بە ئینتەرنێتە', 'error');
      return;
    }
    const item = found.item;
    deletingTxKey = item.key;
    deletingTxIsPending = found.isPending;

    const amt = Number(item.para) || 0;
    const isExpense = item.color === 'سحب';
    deleteTxSummary.innerHTML =
      '<div class="del-row"><span class="del-label">ناو:</span><strong>' + escapeHtml(item.name || '') + '</strong></div>' +
      '<div class="del-row"><span class="del-label">بڕ:</span><strong dir="ltr" class="' + (isExpense ? 'sum-sub' : 'sum-add') + '">' + (isExpense ? '-' : '+') + formatIqd(amt) + '</strong></div>' +
      '<div class="del-row"><span class="del-label">بەروار:</span><span dir="ltr">' + escapeHtml(item.tarex || '') + '</span></div>' +
      (item.wasf ? '<div class="del-row"><span class="del-label">تێبینی:</span><span>' + escapeHtml(item.wasf) + '</span></div>' : '');

    deleteTxBalanceNote.textContent = isExpense
      ? 'بە سڕینەوەی ئەم مەسرەفە، بڕی ' + formatIqd(amt) + ' دەگەڕێتەوە سەر باڵانسەکەت.'
      : 'بە سڕینەوەی ئەم زیادکردنە، بڕی ' + formatIqd(amt) + ' لە باڵانسەکەت کەم دەکرێتەوە.';

    deleteTxSavingsNote.classList.toggle('hidden', !isSavingsTxRecord(item));
    deleteTxModal.classList.remove('hidden');
  }

  function closeDeleteTxModal() {
    deleteTxModal.classList.add('hidden');
    deletingTxKey = null;
    deletingTxIsPending = false;
  }

  async function confirmDeleteTransaction() {
    if (isMutatingTx || !currentUid || !deletingTxKey) return;
    const found = findTransactionByKey(deletingTxKey, deletingTxIsPending);
    if (!found) {
      closeDeleteTxModal();
      showToast('مامەڵەکە نەدۆزرایەوە', 'error');
      return;
    }

    const item = found.item;
    if (found.isPending) {
      offlineQueue = offlineQueue.filter((q) => q.key !== item.key);
      saveOfflineQueue(currentUid, offlineQueue);
      updateBalanceDisplay();
      updateSyncBanner();
      applySearchFilter();
      closeDeleteTxModal();
      showToast('مامەڵە سڕایەوە', 'success');
      return;
    }

    if (!navigator.onLine) {
      showToast('ئینتەرنێت پچڕاوە — سڕینەوە جێبەجێ نەکرا', 'error');
      return;
    }

    const amt = Number(item.para) || 0;
    const balanceDelta = item.color === 'مضاف' ? -amt : amt;

    isMutatingTx = true;
    deleteTxConfirm.disabled = true;
    try {
      await withTimeout(db.ref('casher/' + item.key).remove(), 6000);
      if (balanceDelta !== 0) {
        await withTimeout(
          db.ref('andam/' + currentUid + '/para').transaction((curr) => {
            return (Number(curr) || 0) + balanceDelta;
          }),
          6000
        );
      }
      syncedTransactions = syncedTransactions.filter((t) => t.key !== item.key);
      saveLocalTxCache(currentUid, syncedTransactions);
      updateBalanceDisplay();
      applySearchFilter();
      closeDeleteTxModal();
      showToast('مامەڵەکە سڕایەوە و باڵانس ڕاستکرایەوە', 'success');
    } catch (_) {
      showToast('کێشە لە سڕینەوە — تکایە دووبارە تاقیبکەرەوە', 'error');
    } finally {
      isMutatingTx = false;
      deleteTxConfirm.disabled = false;
    }
  }

  // Edit / Delete Modal Events
  editTxTypeExpense.addEventListener('click', () => setEditTxType('سحب'));
  editTxTypeIncome.addEventListener('click', () => setEditTxType('مضاف'));
  editTxClose.addEventListener('click', closeEditTxModal);
  editTxCancel.addEventListener('click', closeEditTxModal);
  editTxSave.addEventListener('click', saveEditedTransaction);
  editTxModal.addEventListener('click', (e) => {
    if (e.target === editTxModal) closeEditTxModal();
  });

  deleteTxClose.addEventListener('click', closeDeleteTxModal);
  deleteTxCancel.addEventListener('click', closeDeleteTxModal);
  deleteTxConfirm.addEventListener('click', confirmDeleteTransaction);
  deleteTxModal.addEventListener('click', (e) => {
    if (e.target === deleteTxModal) closeDeleteTxModal();
  });

  // ---------- Branded Ayoubi PDF Statement / Report Generator ----------
  function getTodayIso() {
    const now = new Date();
    return now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
  }

  function buildReportData() {
    const todayIso = getTodayIso();
    let rangeFrom = '';
    let rangeTo = '';
    let periodLabel = '';
    let fileSlug = todayIso;

    if (reportPeriod === 'today') {
      rangeFrom = todayIso;
      rangeTo = todayIso;
      periodLabel = 'ئەمڕۆ (' + todayIso + ')';
      fileSlug = 'today-' + todayIso;
    } else if (reportPeriod === 'month') {
      const bounds = getCurrentMonthBounds();
      rangeFrom = bounds.from;
      rangeTo = bounds.to;
      periodLabel = bounds.label;
      fileSlug = bounds.monthValue;
    } else if (reportPeriod === 'custom') {
      rangeFrom = reportFromDate.value || '';
      rangeTo = reportToDate.value || '';
      if (rangeFrom && rangeTo && rangeFrom > rangeTo) {
        const tmp = rangeFrom;
        rangeFrom = rangeTo;
        rangeTo = tmp;
      }
      if (rangeFrom && rangeTo) {
        periodLabel = rangeFrom + ' تا ' + rangeTo;
        fileSlug = rangeFrom + '-to-' + rangeTo;
      } else if (rangeFrom) {
        periodLabel = 'لە ' + rangeFrom + ' بەدواوە';
        fileSlug = 'from-' + rangeFrom;
      } else if (rangeTo) {
        periodLabel = 'تا ' + rangeTo;
        fileSlug = 'until-' + rangeTo;
      } else {
        periodLabel = 'هەموو مێژوو';
        fileSlug = 'all-history';
      }
    } else {
      periodLabel = 'هەموو مێژوو';
      fileSlug = 'all-history';
    }

    const allMerged = getMergedTransactions().slice();
    // Sort chronologically ascending for crisp statement reading (oldest to newest)
    const filtered = allMerged
      .filter((item) => {
        if (reportType === 'expense' && item.color !== 'سحب') return false;
        if (reportType === 'income' && item.color !== 'مضاف') return false;
        if (rangeFrom || rangeTo) {
          const d = parseItemDate(item.tarex);
          if (!d) return false;
          if (rangeFrom && d < rangeFrom) return false;
          if (rangeTo && d > rangeTo) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const da = parseItemDate(a.tarex) || '';
        const dbDate = parseItemDate(b.tarex) || '';
        if (da !== dbDate) return da.localeCompare(dbDate);
        return extractTime24(a.tarex).localeCompare(extractTime24(b.tarex));
      });

    let totalExpense = 0;
    let totalIncome = 0;
    filtered.forEach((item) => {
      const amt = Number(item.para) || 0;
      if (item.color === 'مضاف') totalIncome += amt;
      else totalExpense += amt;
    });

    const autoTitleMap = {
      expense:
        reportPeriod === 'today'
          ? 'قائمەی مەسرەفیاتی ئەمڕۆ'
          : reportPeriod === 'month'
            ? 'قائمەی مەسرەفیاتی مانگانە'
            : reportPeriod === 'all'
              ? 'قائمەی گشتی مەسرەفیات'
              : 'قائمەی مەسرەفیات بە بەروار',
      income:
        reportPeriod === 'today'
          ? 'قائمەی زیادکردنەکانی ئەمڕۆ'
          : reportPeriod === 'month'
            ? 'قائمەی زیادکردنەکانی مانگانە'
            : reportPeriod === 'all'
              ? 'قائمەی گشتی زیادکردنەکان'
              : 'قائمەی زیادکردنەکان بە بەروار',
      both:
        reportPeriod === 'today'
          ? 'کەشفی حیسابی ئەمڕۆ'
          : reportPeriod === 'month'
            ? 'کەشفی حیسابی مانگانە'
            : reportPeriod === 'all'
              ? 'کەشفی حیسابی گشتی'
              : 'کەشفی حیساب بە بەروار',
    };

    const customTitle = (reportTitleInput.value || '').trim();
    const title = customTitle || autoTitleMap[reportType] || 'قائمەی حسابی';

    const now = new Date();
    const issuedAt =
      now.toLocaleDateString('en-GB') +
      ' · ' +
      now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    const pendingQueueBalance = offlineQueue.reduce(
      (sum, q) => sum + (q.color === 'مضاف' ? Number(q.para) || 0 : -(Number(q.para) || 0)),
      0
    );
    const spendableBalance = Math.round(serverBalance + pendingQueueBalance);
    const lockedSavings = Math.round(getTotalLockedSavings());

    return {
      title,
      periodLabel,
      fileSlug: 'Ayoubi-Hisaby-' + reportType + '-' + fileSlug,
      rows: filtered,
      totalExpense: Math.round(totalExpense),
      totalIncome: Math.round(totalIncome),
      net: Math.round(totalIncome - totalExpense),
      issuedAt,
      accountName: (userNameEl.textContent || 'بەکارهێنەر').trim(),
      includeBalance: Boolean(reportIncludeBalance.checked),
      spendableBalance,
      lockedSavings,
      typeLabel:
        reportType === 'expense'
          ? 'مەسرەفیات بە تەنها'
          : reportType === 'income'
            ? 'زیادکردنەکان بە تەنها'
            : 'مەسرەف و زیادکردن پێکەوە',
    };
  }

  function renderReportHtml(data) {
    const brandSvg =
      '<svg class="rp-logo-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="40" height="40" rx="11" fill="url(#ayGrad)"/>' +
      '<path d="M20 9L30 29H24.8L22.6 24.3H17.4L15.2 29H10L20 9ZM19.1 20.3H20.9L20 18.2L19.1 20.3Z" fill="#0f172a"/>' +
      '<circle cx="20" cy="29.2" r="2.2" fill="#0f172a"/>' +
      '<defs><linearGradient id="ayGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">' +
      '<stop stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/>' +
      '</linearGradient></defs></svg>';

    let kpiHtml = '';
    if (reportType === 'expense') {
      kpiHtml =
        '<div class="rp-kpi rp-kpi-expense">' +
        '<span class="rp-kpi-label">کۆی گشتی مەسرەفیات</span>' +
        '<strong class="rp-kpi-val" dir="ltr">' + formatIqd(data.totalExpense) + '</strong>' +
        '</div>' +
        '<div class="rp-kpi">' +
        '<span class="rp-kpi-label">ژمارەی مامەڵەکان</span>' +
        '<strong class="rp-kpi-val">' + formatMoney(data.rows.length) + ' مامەڵە</strong>' +
        '</div>';
    } else if (reportType === 'income') {
      kpiHtml =
        '<div class="rp-kpi rp-kpi-income">' +
        '<span class="rp-kpi-label">کۆی گشتی زیادکردنەکان</span>' +
        '<strong class="rp-kpi-val" dir="ltr">' + formatIqd(data.totalIncome) + '</strong>' +
        '</div>' +
        '<div class="rp-kpi">' +
        '<span class="rp-kpi-label">ژمارەی مامەڵەکان</span>' +
        '<strong class="rp-kpi-val">' + formatMoney(data.rows.length) + ' مامەڵە</strong>' +
        '</div>';
    } else {
      kpiHtml =
        '<div class="rp-kpi rp-kpi-income">' +
        '<span class="rp-kpi-label">کۆی زیادکردن</span>' +
        '<strong class="rp-kpi-val" dir="ltr">+' + formatIqd(data.totalIncome) + '</strong>' +
        '</div>' +
        '<div class="rp-kpi rp-kpi-expense">' +
        '<span class="rp-kpi-label">کۆی مەسرەف</span>' +
        '<strong class="rp-kpi-val" dir="ltr">-' + formatIqd(data.totalExpense) + '</strong>' +
        '</div>' +
        '<div class="rp-kpi rp-kpi-net">' +
        '<span class="rp-kpi-label">جیاوازی (پاکتاو)</span>' +
        '<strong class="rp-kpi-val" dir="ltr">' + (data.net >= 0 ? '+' : '') + formatIqd(data.net) + '</strong>' +
        '</div>' +
        '<div class="rp-kpi">' +
        '<span class="rp-kpi-label">مامەڵەکان</span>' +
        '<strong class="rp-kpi-val">' + formatMoney(data.rows.length) + '</strong>' +
        '</div>';
    }

    const rowsHtml = data.rows.length
      ? data.rows
          .map((item, idx) => {
            const isExp = item.color !== 'مضاف';
            const amt = formatMoney(Number(item.para) || 0);
            const isPend = Boolean(item.pendingSync);
            return (
              '<tr class="' + (idx % 2 === 1 ? 'rp-row-alt' : '') + '">' +
              '<td class="rp-col-idx" dir="ltr">' + (idx + 1) + '</td>' +
              '<td class="rp-col-date" dir="ltr">' + escapeHtml(item.tarex || '-') + '</td>' +
              '<td class="rp-col-name">' + escapeHtml(item.name || '-') + (isPend ? ' <span class="rp-pend-tag">ئۆفڵاین</span>' : '') + '</td>' +
              '<td class="rp-col-note">' + escapeHtml(formatReportNoteText(item.wasf || '')) + '</td>' +
              '<td class="rp-col-type"><span class="rp-badge ' + (isExp ? 'rp-badge-exp' : 'rp-badge-inc') + '">' + (isExp ? 'سەرف' : 'زیادکردن') + '</span></td>' +
              '<td class="rp-col-amt ' + (isExp ? 'rp-amt-exp' : 'rp-amt-inc') + '" dir="ltr">' + (isExp ? '-' : '+') + amt + '</td>' +
              '</tr>'
            );
          })
          .join('')
      : '<tr><td colspan="6" class="rp-empty-row">هیچ مامەڵەیەک لەم ماوەیەدا نییە بۆ پیشاندان.</td></tr>';

    const footTotal =
      reportType === 'expense'
        ? '<tr class="rp-tfoot-row"><td colspan="5">کۆی گشتی مەسرەفیات (IQD)</td><td class="rp-col-amt rp-amt-exp" dir="ltr">-' + formatIqd(data.totalExpense) + '</td></tr>'
        : reportType === 'income'
          ? '<tr class="rp-tfoot-row"><td colspan="5">کۆی گشتی زیادکردنەکان (IQD)</td><td class="rp-col-amt rp-amt-inc" dir="ltr">+' + formatIqd(data.totalIncome) + '</td></tr>'
          : '<tr class="rp-tfoot-row"><td colspan="5">پاکتاوی کۆتایی (زیادکردن - مەسرەف)</td><td class="rp-col-amt" dir="ltr">' + (data.net >= 0 ? '+' : '') + formatIqd(data.net) + '</td></tr>';

    const balanceStrip = data.includeBalance
      ? '<div class="rp-balance-strip">' +
        '<div><span>باڵانسی بەردەست بۆ سەرف:</span> <strong dir="ltr">' + formatIqd(data.spendableBalance) + '</strong></div>' +
        '<div><span>دەخیلە و پاشەکەوت:</span> <strong dir="ltr">' + formatIqd(data.lockedSavings) + '</strong></div>' +
        '<div><span>کۆی سامانی گشتی:</span> <strong dir="ltr">' + formatIqd(data.spendableBalance + data.lockedSavings) + '</strong></div>' +
        '</div>'
      : '';

    return (
      '<article class="rp-document" dir="rtl">' +
      '<div class="rp-gold-bar"></div>' +
      '<header class="rp-header">' +
      '<div class="rp-brand">' +
      brandSvg +
      '<div class="rp-brand-text">' +
      '<div class="rp-brand-en">AYOUBI <span class="rp-brand-dot">·</span> ayoubi.site</div>' +
      '<div class="rp-brand-ku">حسێبی ئەیوبی — سیستەمی جزدان و مەسرەفیات</div>' +
      '</div>' +
      '</div>' +
      '<div class="rp-doc-meta">' +
      '<div class="rp-doc-badge">' + escapeHtml(data.typeLabel) + '</div>' +
      '<div class="rp-doc-date" dir="ltr">' + escapeHtml(data.issuedAt) + '</div>' +
      '</div>' +
      '</header>' +
      '<section class="rp-title-band">' +
      '<div>' +
      '<h2 class="rp-title">' + escapeHtml(data.title) + '</h2>' +
      '<p class="rp-subtitle">ماوە: <strong>' + escapeHtml(data.periodLabel) + '</strong></p>' +
      '</div>' +
      '<div class="rp-holder">' +
      '<span>هەژمار:</span>' +
      '<strong>' + escapeHtml(data.accountName) + '</strong>' +
      '</div>' +
      '</section>' +
      '<section class="rp-kpi-grid">' + kpiHtml + '</section>' +
      '<div class="rp-table-wrap">' +
      '<table class="rp-table">' +
      '<thead><tr>' +
      '<th class="rp-col-idx">#</th>' +
      '<th class="rp-col-date">بەروار و کات</th>' +
      '<th class="rp-col-name">ناو / کڕیار</th>' +
      '<th class="rp-col-note">وردەکاری و مواد</th>' +
      '<th class="rp-col-type">جۆر</th>' +
      '<th class="rp-col-amt">بڕ (IQD)</th>' +
      '</tr></thead>' +
      '<tbody>' + rowsHtml + '</tbody>' +
      '<tfoot>' + footTotal + '</tfoot>' +
      '</table>' +
      '</div>' +
      balanceStrip +
      '<footer class="rp-footer">' +
      '<div>ئەم قائمەیە بە شێوەی ئەلیکترۆنی ئامادەکراوە لەلایەن <strong>ayoubi.site/hisaby</strong></div>' +
      '<div dir="ltr">© ' + new Date().getFullYear() + ' Ayoubi</div>' +
      '</footer>' +
      '</article>'
    );
  }

  function refreshReportPreview() {
    const data = buildReportData();
    reportPreviewContent.innerHTML = renderReportHtml(data);
    const metaEl = document.getElementById('report_review_meta');
    if (metaEl) {
      const estPages = Math.max(1, Math.ceil(data.rows.length / 22));
      metaEl.textContent = formatMoney(data.rows.length) + ' مامەڵە · ~' + estPages + ' پەڕەی A4';
    }
    return data;
  }

  function setReportPeriod(period) {
    reportPeriod = period;
    reportModal.querySelectorAll('[data-report-period]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.reportPeriod === period);
    });
    reportCustomDates.classList.toggle('hidden', period !== 'custom');
    if (period === 'custom' && !reportFromDate.value && !reportToDate.value) {
      const b = getCurrentMonthBounds();
      reportMonthInput.value = b.monthValue;
      reportFromDate.value = b.from;
      reportToDate.value = b.to;
    }
    refreshReportPreview();
  }

  // ---------- Trilingual i18n Engine (Kurdish Sorani / Arabic / English) ----------
  const I18N = {
    ckb: {
      dir: 'rtl',
      brandTitle: 'حسابات',
      loginSubtitle: 'بەخێربێیت! تکایە بچۆ ژوورەوە',
      balanceLabel: 'باڵانسی بەردەست بۆ سەرف',
      jarsShort: 'دەخیلەکان:',
      tabWallet: 'حسابات و لیست',
      tabSavings: 'دەخیلە و بودجە',
      filterMonth: 'ئەم مانگە',
      filterDate: 'بە بەروار',
      filterAll: 'هەمووی',
      searchPlaceholder: 'گەڕان بۆ ناو، مبلغ یان تێبینی...',
      amtPlaceholder: 'پارە',
      cliPlaceholder: 'کڕیار',
      notePlaceholder: 'مواد / تێبینی',
      btnAdd: 'زیادکردن',
      btnWithdraw: 'سەرفکردن',
      saveRuleTitle: 'یاسای پاشەکەوتی مانگانە',
      ruleTargetLabel: 'پێشنیاری پاشەکەوت',
      ruleSavedLabel: 'پاشەکەوتی ئەم مانگە',
      insightsTitle: 'شیکاری مەسرەفەکان',
      jarsTitle: 'دەخیلەکانم (ئامانجەکان)',
      newGoalBtn: '+ دەخیلەی نوێ',
      goalTargetDateLabel: 'بەرواری ئامانج (ئارەزوومەندانە — بۆ حیسابی ڕۆژانە)',
      goalLockLabel: 'قوفڵکردنی دەخیلە (ڕێگری لە گەڕاندنەوەی پارە بە هەڵە)',
      goalTargetPrefix: 'ئامانج:',
      jarComplete: 'پڕبووەوە — ئامانج بەدەستهات',
      jarRemaining: 'ماوە:',
      jarDeposit: 'تێکردن',
      jarReturn: 'گەڕاندنەوە',
      jarHistory: 'مێژوو',
      jarEdit: 'دەستکاری',
      jarLockedWarning: 'ئەم دەخیلەیە قوفڵکراوە! سەرەتا لە دەستکاری قوفڵەکەی بکەرەوە.',
      jarCreated: 'دەخیلەی نوێ دروستکرا',
      jarUpdated: 'دەخیلە نوێکرایەوە',
      delete: 'سڕینەوە',
      reportDownloadPdf: 'داگرتنی PDF',
      reportPrint: 'چاپکردن',
      reportDownloadHtml: 'فایلی HTML',
      reportBuildingPdf: 'دروستکردنی PDF...',
      pdfSavedToast: 'فایلی PDF بە سەرکەوتوویی دروستکرا و داگیرا',
      pdfErrorToast: 'نەتوانرا PDF دروستبکرێت — دوگمەی HTML بەکاربهێنە',
      noRowsPrint: 'هیچ مامەڵەیەک نییە لەم ماوەیەدا',
      menuTitle: 'خزمەتگوزارییەکان',
      menuTransfer: 'حوالەی پارە (١٢ رقم)',
      menuDebts: 'دەفتەری قەرز',
      menuBills: 'وەبیرهێنەرەوەی پارەدان',
      menuConverter: 'گۆڕینی دراو (IQD / USD)',
      menuReview: 'پێشبینینی چاپ و PDF',
      menuHideBal: 'شاردنەوەی باڵانس',
      menuShowBal: 'پیشاندانی باڵانس',
      menuSettings: 'ڕێکخستن و سیکوریتی',
      menuLock: 'قوفڵکردنی واڵێت',
      menuLogout: 'چوونەدەرەوە',
      authTabLogin: 'چوونەژوورەوە',
      authTabSignup: 'دروستکردنی هەژمار',
      forgotPass: 'پاسوۆردەکەت لەبیرچووە؟',
      createAccountBtn: 'دروستکردنی هەژمار',
      signupDisabledMsg: 'لە ئێستادا دروستکردنی هەژماری نوێ لەلایەن ئەدمینەوە ڕاگیراوە.',
      notifTitle: 'ئاگادارکردنەوەکان',
      notifAll: 'هەمووی',
      notifPayments: 'پارەدان',
      notifAlerts: 'ئاگاداری',
      notifMarkRead: 'هەمووی بخوێنەوە',
      companyPaidTitle: 'پارەدراوە لە ڕێگەی کۆمپانیاوە',
      companyPaidSender: 'کۆمپانیای حسابی',
      quickTransfer: 'حوالە',
      transferTitle: 'حوالەی پارە (١٢ رقم)',
      settingsTitle: 'ڕێکخستن و سیکوریتی',
      seeMore: 'زیاتر ببینە',
      seeLess: 'کورتکردنەوە',
      itemsCountWord: 'بڕگە',
      moreLinesWord: 'بڕگەی تر',
    },
    ar: {
      dir: 'rtl',
      brandTitle: 'حسابات',
      loginSubtitle: 'مرحباً! يرجى تسجيل الدخول',
      balanceLabel: 'الرصيد المتاح للصرف',
      jarsShort: 'الحصالات:',
      tabWallet: 'الحسابات والقائمة',
      tabSavings: 'الحصالات والميزانية',
      filterMonth: 'هذا الشهر',
      filterDate: 'حسب التاريخ',
      filterAll: 'الكل',
      searchPlaceholder: 'بحث بالاسم أو المبلغ أو الملاحظة...',
      amtPlaceholder: 'المبلغ',
      cliPlaceholder: 'العميل / المتجر',
      notePlaceholder: 'المواد / ملاحظة',
      btnAdd: 'إيداع',
      btnWithdraw: 'صرف',
      saveRuleTitle: 'قاعدة الادخار الشهري',
      ruleTargetLabel: 'الادخار المقترح',
      ruleSavedLabel: 'المدخر هذا الشهر',
      insightsTitle: 'تحليل المصروفات',
      jarsTitle: 'حصالاتي (الأهداف)',
      newGoalBtn: '+ حصالة جديدة',
      goalTargetDateLabel: 'تاريخ الهدف (اختياري — لحساب المبلغ اليومي)',
      goalLockLabel: 'قفل الحصالة (منع السحب بالخطأ)',
      goalTargetPrefix: 'الهدف:',
      jarComplete: 'مكتمل — تم تحقيق الهدف',
      jarRemaining: 'المتبقي:',
      jarDeposit: 'إيداع',
      jarReturn: 'إرجاع',
      jarHistory: 'السجل',
      jarEdit: 'تعديل',
      jarLockedWarning: 'هذه الحصالة مقفلة! افتح القفل من التعديل أولاً.',
      jarCreated: 'تم إنشاء الحصالة الجديدة',
      jarUpdated: 'تم تحديث الحصالة',
      delete: 'حذف',
      reportDownloadPdf: 'تنزيل PDF',
      reportPrint: 'طباعة',
      reportDownloadHtml: 'ملف HTML',
      reportBuildingPdf: 'جاري إنشاء PDF...',
      pdfSavedToast: 'تم إنشاء وتنزيل ملف PDF بنجاح',
      pdfErrorToast: 'تعذر إنشاء PDF — استخدم زر ملف HTML',
      noRowsPrint: 'لا توجد معاملات في هذه الفترة',
      menuTitle: 'الخدمات',
      menuTransfer: 'حوالة مالية (١٢ رقم)',
      menuDebts: 'دفتر الديون',
      menuBills: 'تذكير الفواتير',
      menuConverter: 'تحويل العملة (IQD / USD)',
      menuReview: 'معاينة الطباعة و PDF',
      menuHideBal: 'إخفاء الرصيد',
      menuShowBal: 'إظهار الرصيد',
      menuSettings: 'الإعدادات والأمان',
      menuLock: 'قفل المحفظة',
      menuLogout: 'تسجيل الخروج',
      authTabLogin: 'تسجيل الدخول',
      authTabSignup: 'إنشاء حساب',
      forgotPass: 'هل نسيت كلمة المرور؟',
      createAccountBtn: 'إنشاء حساب',
      signupDisabledMsg: 'إنشاء الحسابات الجديدة متوقف حالياً من قبل الإدارة.',
      notifTitle: 'الإشعارات',
      notifAll: 'الكل',
      notifPayments: 'المدفوعات',
      notifAlerts: 'التنبيهات',
      notifMarkRead: 'تحديد الكل كمقروء',
      companyPaidTitle: 'تم الدفع من الشركة',
      companyPaidSender: 'شركة حسابي',
      quickTransfer: 'حوالة',
      transferTitle: 'حوالة مالية (١٢ رقم)',
      settingsTitle: 'الإعدادات والأمان',
      seeMore: 'عرض المزيد',
      seeLess: 'إخفاء التفاصيل',
      itemsCountWord: 'عناصر',
      moreLinesWord: 'أسطر إضافية',
    },
    en: {
      dir: 'ltr',
      brandTitle: 'Hisaby',
      loginSubtitle: 'Welcome back! Sign in to continue',
      balanceLabel: 'Available Balance',
      jarsShort: 'Savings:',
      tabWallet: 'Wallet & List',
      tabSavings: 'Savings & Budget',
      filterMonth: 'This Month',
      filterDate: 'By Date',
      filterAll: 'All',
      searchPlaceholder: 'Search name, amount, or note...',
      amtPlaceholder: 'Amount',
      cliPlaceholder: 'Store / Name',
      notePlaceholder: 'Items / Note',
      btnAdd: 'Deposit',
      btnWithdraw: 'Expense',
      saveRuleTitle: 'Monthly Saving Rule',
      ruleTargetLabel: 'Suggested Saving',
      ruleSavedLabel: 'Saved This Month',
      insightsTitle: 'Spending Insights',
      jarsTitle: 'My Savings Jars',
      newGoalBtn: '+ New Jar',
      goalTargetDateLabel: 'Target Date (optional — daily saving calc)',
      goalLockLabel: 'Lock jar (prevent accidental withdrawals)',
      goalTargetPrefix: 'Target:',
      jarComplete: 'Completed — Goal reached',
      jarRemaining: 'Left:',
      jarDeposit: 'Add',
      jarReturn: 'Return',
      jarHistory: 'History',
      jarEdit: 'Edit',
      jarLockedWarning: 'This jar is locked! Unlock it inside Edit first.',
      jarCreated: 'Savings jar created',
      jarUpdated: 'Savings jar updated',
      delete: 'Delete',
      reportDownloadPdf: 'Download PDF',
      reportPrint: 'Print',
      reportDownloadHtml: 'HTML File',
      reportBuildingPdf: 'Generating PDF...',
      pdfSavedToast: 'PDF statement downloaded successfully',
      pdfErrorToast: 'Could not generate PDF — try HTML File button',
      noRowsPrint: 'No transactions found in this period',
      menuTitle: 'Wallet Menu',
      menuTransfer: 'Transfer (12-Digit ID)',
      menuDebts: 'Debt Book',
      menuBills: 'Monthly Bills',
      menuConverter: 'Currency Converter',
      menuReview: 'Print / PDF Preview',
      menuHideBal: 'Hide Balance',
      menuShowBal: 'Show Balance',
      menuSettings: 'Settings & Security',
      menuLock: 'Lock Wallet',
      menuLogout: 'Sign Out',
      authTabLogin: 'Sign In',
      authTabSignup: 'Create Account',
      forgotPass: 'Forgot password?',
      createAccountBtn: 'Create Account',
      signupDisabledMsg: 'New account registration is currently disabled by the admin.',
      notifTitle: 'Notifications',
      notifAll: 'All',
      notifPayments: 'Payments',
      notifAlerts: 'Alerts',
      notifMarkRead: 'Mark all read',
      companyPaidTitle: 'Paid by Company',
      companyPaidSender: 'Hisaby Company',
      quickTransfer: 'Transfer',
      transferTitle: 'Transfer (12-Digit ID)',
      settingsTitle: 'Settings & Security',
      seeMore: 'See more',
      seeLess: 'Show less',
      itemsCountWord: 'items',
      moreLinesWord: 'more lines',
    },
  };

  function t(key) {
    const dict = I18N[currentLang] || I18N.ckb;
    return dict[key] !== undefined ? dict[key] : I18N.ckb[key] || key;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = 'ckb';
    currentLang = lang;
    try {
      localStorage.setItem(LS_LANG_KEY, lang);
    } catch (_) {}
    const dir = I18N[lang].dir || 'rtl';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (key) el.textContent = t(key);
    });
    if (searchBox) searchBox.placeholder = t('searchPlaceholder');
    if (inpAmt) inpAmt.placeholder = t('amtPlaceholder');
    if (inpCli) inpCli.placeholder = t('cliPlaceholder');
    if (inpNote) inpNote.placeholder = t('notePlaceholder');
    if (activeView === 'savings') {
      updateSpendingGuardian();
      updateSmartSavingsRule();
      updateSpendingInsights();
      renderSavingsGoals();
    } else {
      applySearchFilter();
    }
    if (reportModal && !reportModal.classList.contains('hidden')) {
      refreshReportPreview();
    }
  }

  document.addEventListener('click', (e) => {
    const langBtn = e.target && e.target.closest ? e.target.closest('.lang-btn[data-lang]') : null;
    if (langBtn) {
      applyLanguage(langBtn.dataset.lang);
    }
  });

  // ---------- Smart Auto-Save Rule & Spending Insights ----------
  function getPrevMonthBounds() {
    const now = new Date();
    const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    return getMonthBounds(prev.getFullYear(), prev.getMonth() + 1);
  }

  function updateSmartSavingsRule() {
    if (!ruleTargetVal || !ruleSavedVal) return;
    const bounds = getCurrentMonthBounds();
    let monthIncome = 0;
    let monthSaved = 0;
    const allTx = getMergedTransactions();
    allTx.forEach((item) => {
      const d = parseItemDate(item.tarex);
      if (!d || d < bounds.from || d > bounds.to) return;
      const amt = Number(item.para) || 0;
      const nm = String(item.name || '');
      if (item.color === 'مضاف' && !/^گەڕاندنەوە لە دەخیلە:/.test(nm)) {
        monthIncome += amt;
      }
      if (item.color === 'سحب' && /^دەخیلە:/.test(nm)) {
        monthSaved += amt;
      }
    });

    const suggested = Math.round((monthIncome * saveRulePct) / 100);
    const gap = Math.max(0, suggested - Math.round(monthSaved));
    lastSuggestedSaveAmt = gap;

    ruleTargetVal.textContent = formatIqd(suggested);
    ruleSavedVal.textContent = formatIqd(monthSaved);

    if (savingsRuleCard) {
      savingsRuleCard.querySelectorAll('.rule-pct-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.savePct) === saveRulePct);
      });
    }

    if (saveRuleSub) {
      if (monthIncome <= 0) {
        saveRuleSub.textContent =
          currentLang === 'en'
            ? 'Add income this month to calculate your saving target'
            : currentLang === 'ar'
              ? 'أضف دخلاً هذا الشهر لحساب هدف الادخار'
              : 'زیادکردنەکانی ئەم مانگە تۆماربکە بۆ حیسابکردنی پاشەکەوت';
      } else if (gap === 0) {
        saveRuleSub.textContent =
          currentLang === 'en'
            ? 'Target achieved! Great discipline this month'
            : currentLang === 'ar'
              ? 'أحسنت! حققت هدف الادخار لهذا الشهر'
              : 'دەستخۆش! ئامانجی پاشەکەوتی ئەم مانگەت تەواوکردووە';
      } else {
        saveRuleSub.textContent =
          currentLang === 'en'
            ? saveRulePct + '% of monthly income (' + formatIqd(monthIncome) + ')'
            : currentLang === 'ar'
              ? saveRulePct + '% من دخل هذا الشهر (' + formatIqd(monthIncome) + ')'
              : saveRulePct + '%ـی داهاتی ئەم مانگە (' + formatIqd(monthIncome) + ')';
      }
    }

    if (ruleQuickTransferBtn && ruleTransferLabel) {
      if (gap > 0) {
        ruleQuickTransferBtn.classList.remove('hidden');
        ruleTransferLabel.textContent =
          currentLang === 'en'
            ? 'Save ' + formatIqd(gap) + ' to jar'
            : currentLang === 'ar'
              ? 'تحويل ' + formatIqd(gap) + ' للحصالة'
              : 'گواستنەوەی ' + formatIqd(gap) + ' بۆ دەخیلە';
      } else {
        ruleQuickTransferBtn.classList.add('hidden');
      }
    }
  }

  function updateSpendingInsights() {
    if (!insightsTopList || !insightsMomBadge || !insightsMomText) return;
    const curBounds = getCurrentMonthBounds();
    const prevBounds = getPrevMonthBounds();
    let curSpent = 0;
    let prevSpent = 0;
    const byName = new Map();

    getMergedTransactions().forEach((item) => {
      if (item.color !== 'سحب') return;
      const nm = String(item.name || '').trim() || '—';
      if (/^دەخیلە:/.test(nm)) return;
      const d = parseItemDate(item.tarex);
      if (!d) return;
      const amt = Number(item.para) || 0;
      if (d >= curBounds.from && d <= curBounds.to) {
        curSpent += amt;
        byName.set(nm, (byName.get(nm) || 0) + amt);
      } else if (d >= prevBounds.from && d <= prevBounds.to) {
        prevSpent += amt;
      }
    });

    if (prevSpent > 0) {
      const diffPct = Math.round(((curSpent - prevSpent) / prevSpent) * 100);
      insightsMomBadge.classList.remove('hidden', 'is-up', 'is-down');
      if (diffPct <= 0) {
        insightsMomBadge.classList.add('is-down');
        insightsMomBadge.textContent = diffPct + '%';
        insightsMomText.textContent =
          currentLang === 'en'
            ? 'Less than last month (' + formatIqd(prevSpent) + ')'
            : currentLang === 'ar'
              ? 'أقل من الشهر السابق (' + formatIqd(prevSpent) + ')'
              : 'کەمتر لە مانگی پێشوو (' + formatIqd(prevSpent) + ')';
      } else {
        insightsMomBadge.classList.add('is-up');
        insightsMomBadge.textContent = '+' + diffPct + '%';
        insightsMomText.textContent =
          currentLang === 'en'
            ? 'More than last month (' + formatIqd(prevSpent) + ')'
            : currentLang === 'ar'
              ? 'أكثر من الشهر السابق (' + formatIqd(prevSpent) + ')'
              : 'زیاتر لە مانگی پێشوو (' + formatIqd(prevSpent) + ')';
      }
    } else {
      insightsMomBadge.classList.add('hidden');
      insightsMomText.textContent =
        currentLang === 'en'
          ? 'Top spending categories this month'
          : currentLang === 'ar'
            ? 'أكثر أماكن الصرف هذا الشهر'
            : 'زۆرترین شوێنەکانی سەرفکردنی ئەم مانگە';
    }

    const top = Array.from(byName.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    if (!top.length) {
      insightsTopList.innerHTML =
        '<p class="insights-empty">' +
        (currentLang === 'en'
          ? 'No expenses recorded this month yet.'
          : currentLang === 'ar'
            ? 'لا توجد مصروفات هذا الشهر بعد.'
            : 'هێشتا هیچ مەسرەفێکی ئەم مانگە تۆمار نەکراوە.') +
        '</p>';
      return;
    }

    const maxAmt = top[0][1] || 1;
    insightsTopList.innerHTML = top
      .map(([name, total]) => {
        const share = curSpent > 0 ? Math.round((total / curSpent) * 100) : 0;
        const barW = Math.max(8, Math.round((total / maxAmt) * 100));
        return (
          '<div class="insight-row">' +
          '<div class="insight-meta">' +
          '<span class="insight-name">' + escapeHtml(name) + '</span>' +
          '<span class="insight-val" dir="ltr">' + formatIqd(total) + ' · ' + share + '%</span>' +
          '</div>' +
          '<div class="insight-track"><div class="insight-fill" style="width:' + barW + '%"></div></div>' +
          '</div>'
        );
      })
      .join('');
  }

  if (savingsRuleCard) {
    savingsRuleCard.querySelectorAll('.rule-pct-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveRulePct = Number(btn.dataset.savePct) || 15;
        if (currentUid) writeJsonStorage(LS_SAVE_PCT_PREFIX + currentUid, saveRulePct);
        updateSmartSavingsRule();
      });
    });
  }

  if (ruleQuickTransferBtn) {
    ruleQuickTransferBtn.addEventListener('click', () => {
      if (!savingsGoals.length) {
        openGoalModal(null);
        showToast(
          currentLang === 'en'
            ? 'Create your first savings jar first'
            : currentLang === 'ar'
              ? 'أنشئ حصالتك الأولى أولاً'
              : 'سەرەتا یەکەم دەخیلەت دروستبکە',
          'error'
        );
        return;
      }
      const targetJar = savingsGoals.find((g) => (Number(g.saved) || 0) < (Number(g.target) || 1)) || savingsGoals[0];
      openGoalTxModal(targetJar.id, 'wallet');
      if (lastSuggestedSaveAmt > 0) {
        goalTxAmount.value = formatMoney(lastSuggestedSaveAmt);
        goalTxNote.value =
          currentLang === 'en'
            ? saveRulePct + '% monthly saving rule'
            : currentLang === 'ar'
              ? 'قاعدة الادخار ' + saveRulePct + '%'
              : 'پاشەکەوتی ' + saveRulePct + '% مانگانە';
        updateGoalTxPreview();
      }
    });
  }

  // ---------- Lazy-Load Real PDF Engine (html2canvas + jsPDF) ----------
  function loadExternalScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-lazy-src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === '1') return resolve();
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.dataset.lazySrc = src;
      s.addEventListener('load', () => {
        s.dataset.loaded = '1';
        resolve();
      });
      s.addEventListener('error', reject);
      document.head.appendChild(s);
    });
  }

  function ensurePdfLibs() {
    if (window.html2canvas && window.jspdf && window.jspdf.jsPDF) {
      return Promise.resolve();
    }
    if (!pdfLibsPromise) {
      pdfLibsPromise = Promise.all([
        loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'),
        loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'),
      ]).catch((err) => {
        pdfLibsPromise = null;
        throw err;
      });
    }
    return pdfLibsPromise;
  }

  function setReportType(type) {
    reportType = type;
    reportModal.querySelectorAll('[data-report-type]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.reportType === type);
    });
    refreshReportPreview();
  }

  function openReportModal() {
    if (filterMode === 'date') {
      reportMonthInput.value = filterMonthInput.value || '';
      reportFromDate.value = filterFromDate.value || '';
      reportToDate.value = filterToDate.value || '';
      setReportPeriod('custom');
    } else if (filterMode === 'all') {
      setReportPeriod('all');
    } else {
      setReportPeriod('month');
    }
    setReportType('expense');
    reportModal.classList.remove('hidden');
  }

  function closeReportModal() {
    reportModal.classList.add('hidden');
  }

  // Real binary A4 PDF download (100% perfect Kurdish/Arabic/English shaping; works inside iframes & mobile!)
  async function downloadRealPdf() {
    const data = refreshReportPreview();
    if (!data.rows.length) {
      showToast(t('noRowsPrint'), 'error');
      return;
    }

    const prevLabel = reportPdfBtnLabel ? reportPdfBtnLabel.textContent : '';
    if (reportDownloadPdfBtn) reportDownloadPdfBtn.disabled = true;
    if (reportPdfBtnLabel) reportPdfBtnLabel.textContent = t('reportBuildingPdf');

    let stage = null;
    try {
      await ensurePdfLibs();
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      // Mount crisp full-width A4 capture stage offscreen
      stage = document.createElement('div');
      stage.className = 'pdf-capture-stage';
      stage.innerHTML = renderReportHtml(data);
      document.body.appendChild(stage);

      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

      const docEl = stage.querySelector('.rp-document') || stage;
      const canvas = await window.html2canvas(docEl, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        windowWidth: 794,
      });

      const JsPDFCtor = window.jspdf.jsPDF;
      const pdf = new JsPDFCtor({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const margin = 8;
      const usableW = pageW - margin * 2;
      const usableH = pageH - margin * 2;

      const sliceHeightPx = Math.floor((usableH * canvas.width) / usableW);
      let renderedPx = 0;
      let pageIndex = 0;

      while (renderedPx < canvas.height) {
        const currentSliceH = Math.min(sliceHeightPx, canvas.height - renderedPx);
        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = currentSliceH;
        const ctx = sliceCanvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
        ctx.drawImage(canvas, 0, renderedPx, canvas.width, currentSliceH, 0, 0, canvas.width, currentSliceH);

        const imgData = sliceCanvas.toDataURL('image/jpeg', 0.94);
        const drawH = (currentSliceH * usableW) / canvas.width;
        if (pageIndex > 0) pdf.addPage();
        pdf.addImage(imgData, 'JPEG', margin, margin, usableW, drawH);

        renderedPx += currentSliceH;
        pageIndex++;
      }

      pdf.save(data.fileSlug + '.pdf');
      showToast(t('pdfSavedToast'), 'success');
    } catch (_) {
      showToast(t('pdfErrorToast'), 'error');
    } finally {
      if (stage && stage.parentNode) stage.parentNode.removeChild(stage);
      if (reportDownloadPdfBtn) reportDownloadPdfBtn.disabled = false;
      if (reportPdfBtnLabel) reportPdfBtnLabel.textContent = prevLabel || t('reportDownloadPdf');
    }
  }

  // Synchronous print handler (preserves browser user-gesture token!)
  function printReportPdf() {
    const data = refreshReportPreview();
    if (!data.rows.length) {
      showToast(t('noRowsPrint'), 'error');
      return;
    }
    printReportRoot.innerHTML = renderReportHtml(data);
    const prevTitle = document.title;
    document.title = data.fileSlug;
    document.body.classList.add('is-printing-report');

    const cleanup = () => {
      document.body.classList.remove('is-printing-report');
      document.title = prevTitle;
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);

    try {
      window.print();
    } catch (_) {
      showToast(t('pdfErrorToast'), 'error');
    }
    setTimeout(cleanup, 1500);
  }

  function downloadReportHtml() {
    const data = refreshReportPreview();
    const docDir = I18N[currentLang].dir || 'rtl';
    const standaloneStyles =
      '*{box-sizing:border-box;margin:0;padding:0;}' +
      'body{font-family:"Noto Sans Arabic","Segoe UI",Tahoma,sans-serif;background:#eef2f7;color:#0f172a;padding:18px;direction:' + docDir + ';}' +
      '.wrap{max-width:820px;margin:0 auto;}' +
      '.toolbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px;}' +
      '.print-btn{background:#0f172a;color:#fde047;border:none;border-radius:10px;padding:10px 18px;font-weight:800;font-size:14px;cursor:pointer;font-family:inherit;}' +
      '.rp-document{background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 18px 40px -20px rgba(15,23,42,.25);}' +
      '.rp-gold-bar{height:6px;background:linear-gradient(90deg,#f59e0b,#fde047,#f59e0b);}' +
      '.rp-header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:18px 22px;background:#0f172a;color:#fff;flex-wrap:wrap;}' +
      '.rp-brand{display:flex;align-items:center;gap:12px;}' +
      '.rp-logo-svg{width:42px;height:42px;flex-shrink:0;}' +
      '.rp-brand-en{font-size:16px;font-weight:900;letter-spacing:.03em;color:#fde047;}' +
      '.rp-brand-dot{color:#94a3b8;margin:0 4px;}' +
      '.rp-brand-ku{font-size:11.5px;color:#cbd5e1;margin-top:2px;}' +
      '.rp-doc-meta{text-align:left;}' +
      '.rp-doc-badge{display:inline-block;background:rgba(250,204,21,.16);color:#fde047;border:1px solid rgba(250,204,21,.4);border-radius:999px;padding:4px 12px;font-size:11px;font-weight:800;}' +
      '.rp-doc-date{font-size:11px;color:#94a3b8;margin-top:5px;}' +
      '.rp-title-band{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 22px;border-bottom:1px solid #e2e8f0;background:#fffbeb;flex-wrap:wrap;}' +
      '.rp-title{font-size:19px;font-weight:900;color:#0f172a;}' +
      '.rp-subtitle{font-size:12.5px;color:#475569;margin-top:3px;}' +
      '.rp-holder{background:#fff;border:1px solid #fde68a;border-radius:10px;padding:7px 12px;font-size:12.5px;color:#475569;display:flex;gap:6px;align-items:center;}' +
      '.rp-holder strong{color:#0f172a;font-weight:800;}' +
      '.rp-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;padding:16px 22px;}' +
      '.rp-kpi{border:1px solid #e2e8f0;border-radius:12px;padding:11px 13px;background:#f8fafc;}' +
      '.rp-kpi-expense{border-color:#fecaca;background:#fef2f2;}' +
      '.rp-kpi-income{border-color:#bfdbfe;background:#eff6ff;}' +
      '.rp-kpi-net{border-color:#fde68a;background:#fffbeb;}' +
      '.rp-kpi-label{display:block;font-size:11px;color:#64748b;font-weight:700;}' +
      '.rp-kpi-val{display:block;font-size:16px;font-weight:900;color:#0f172a;margin-top:4px;}' +
      '.rp-kpi-expense .rp-kpi-val{color:#b91c1c;}' +
      '.rp-kpi-income .rp-kpi-val{color:#1d4ed8;}' +
      '.rp-kpi-net .rp-kpi-val{color:#b45309;}' +
      '.rp-table-wrap{padding:0 22px 16px;}' +
      '.rp-table{width:100%;border-collapse:collapse;font-size:12.5px;}' +
      '.rp-table thead th{background:#1e293b;color:#f8fafc;padding:9px 8px;text-align:right;font-weight:800;font-size:11.5px;}' +
      '.rp-table tbody td{padding:8px;border-bottom:1px solid #e2e8f0;vertical-align:top;}' +
      '.rp-row-alt{background:#f8fafc;}' +
      '.rp-col-idx{width:34px;text-align:center !important;color:#64748b;}' +
      '.rp-col-date{width:118px;font-size:11.5px;color:#475569;white-space:nowrap;}' +
      '.rp-col-name{font-weight:800;color:#0f172a;}' +
      '.rp-col-note{color:#475569;line-height:1.45;}' +
      '.rp-col-type{width:76px;text-align:center !important;}' +
      '.rp-col-amt{width:106px;text-align:left !important;font-weight:900;white-space:nowrap;}' +
      '.rp-amt-exp{color:#dc2626;}.rp-amt-inc{color:#1d4ed8;}' +
      '.rp-badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:800;}' +
      '.rp-badge-exp{background:#fee2e2;color:#b91c1c;}.rp-badge-inc{background:#dbeafe;color:#1d4ed8;}' +
      '.rp-pend-tag{display:inline-block;font-size:10px;background:#fef3c7;color:#92400e;border-radius:6px;padding:1px 6px;margin-right:4px;}' +
      '.rp-tfoot-row td{background:#f1f5f9;font-weight:900;padding:10px 8px;border-top:2px solid #0f172a;font-size:13px;}' +
      '.rp-empty-row{text-align:center !important;padding:24px !important;color:#64748b;}' +
      '.rp-balance-strip{margin:0 22px 16px;padding:10px 14px;border-radius:10px;background:#f8fafc;border:1px dashed #cbd5e1;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:12px;color:#334155;}' +
      '.rp-balance-strip strong{color:#0f172a;font-weight:900;}' +
      '.rp-footer{display:flex;justify-content:space-between;align-items:center;padding:12px 22px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:11px;color:#64748b;flex-wrap:wrap;gap:8px;}' +
      '@media print{@page{size:A4 portrait;margin:10mm;}body{background:#fff;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}.toolbar{display:none;}.rp-document{box-shadow:none;border:none;border-radius:0;}tr{break-inside:avoid;}thead{display:table-header-group;}}';

    const docHtml =
      '<!DOCTYPE html><html lang="' + currentLang + '" dir="' + docDir + '"><head><meta charset="UTF-8" />' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0" />' +
      '<title>' + escapeHtml(data.fileSlug) + '</title>' +
      '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700;800;900&display=swap" rel="stylesheet" />' +
      '<style>' + standaloneStyles + '</style></head><body><div class="wrap">' +
      '<div class="toolbar"><span style="font-size:13px;font-weight:800;color:#334155">ayoubi.site/hisaby</span>' +
      '<button class="print-btn" onclick="window.print()">' + escapeHtml(t('reportPrint')) + '</button></div>' +
      renderReportHtml(data) +
      '</div></body></html>';

    const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = data.fileSlug + '.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('فایلی قائمە داگیرا — دەتوانیت لە هەر شوێنێک بیکەیتەوە و بیکەیتە PDF', 'success');
  }

  // Report Modal Events
  reportModalClose.addEventListener('click', closeReportModal);
  reportModal.addEventListener('click', (e) => {
    if (e.target === reportModal) closeReportModal();
  });
  reportModal.querySelectorAll('[data-report-period]').forEach((btn) => {
    btn.addEventListener('click', () => setReportPeriod(btn.dataset.reportPeriod));
  });
  reportModal.querySelectorAll('[data-report-type]').forEach((btn) => {
    btn.addEventListener('click', () => setReportType(btn.dataset.reportType));
  });
  reportMonthInput.addEventListener('change', () => {
    const val = reportMonthInput.value;
    if (val) {
      const [y, m] = val.split('-').map(Number);
      if (y && m) {
        const b = getMonthBounds(y, m);
        reportFromDate.value = b.from;
        reportToDate.value = b.to;
      }
    }
    refreshReportPreview();
  });
  reportFromDate.addEventListener('change', () => {
    reportMonthInput.value = '';
    refreshReportPreview();
  });
  reportToDate.addEventListener('change', () => {
    reportMonthInput.value = '';
    refreshReportPreview();
  });
  reportTitleInput.addEventListener('input', refreshReportPreview);
  reportIncludeBalance.addEventListener('change', refreshReportPreview);
  if (reportDownloadPdfBtn) reportDownloadPdfBtn.addEventListener('click', downloadRealPdf);
  reportPrintPdfBtn.addEventListener('click', printReportPdf);
  reportDownloadHtmlBtn.addEventListener('click', downloadReportHtml);

  // ---------- New Wallet Suite: Auto-Comma, 3-Dot Menu, 12-Digit Transfer, Debts, Bills, Converter, Settings, A4 Review ----------
  const LS_HIDE_BAL = 'hisaby_hide_balance_v1';
  const LS_REQ_PIN_TR = 'hisaby_req_pin_transfer_v1';
  const LS_AUTOLOCK_MIN = 'hisaby_autolock_min_v1';
  const LS_DEBTS_PREFIX = 'hisaby_debts_v1_';
  const LS_BILLS_PREFIX = 'hisaby_bills_v1_';
  // Optional server-side 6-digit email OTP endpoint for PIN change (empty = uses real Firebase email verification + password re-auth)
  const PIN_EMAIL_API_URL = '';

  const moreMenuToggle = document.getElementById('more_menu_toggle');
  const moreMenu = document.getElementById('more_menu');
  const moreMenuCode = document.getElementById('more_menu_code');
  const menuTransferBtn = document.getElementById('menu_transfer_btn');
  const menuDebtsBtn = document.getElementById('menu_debts_btn');
  const menuBillsBtn = document.getElementById('menu_bills_btn');
  const menuConverterBtn = document.getElementById('menu_converter_btn');
  const menuReviewBtn = document.getElementById('menu_review_btn');
  const menuPrivacyBtn = document.getElementById('menu_privacy_btn');
  const menuSettingsBtn = document.getElementById('menu_settings_btn');
  const menuLockBtn = document.getElementById('menu_lock_btn');
  const balanceEyeBtn = document.getElementById('balance_eye_btn');
  const quickTransferBtn = document.getElementById('quick_transfer_btn');

  // Transfer DOM
  const transferModal = document.getElementById('transfer_modal');
  const transferModalClose = document.getElementById('transfer_modal_close');
  const myTransferCodeVal = document.getElementById('my_transfer_code_val');
  const copyMyTransferCodeBtn = document.getElementById('copy_my_transfer_code_btn');
  const transferSendPane = document.getElementById('transfer_send_pane');
  const transferHistoryPane = document.getElementById('transfer_history_pane');
  const transferCodeInput = document.getElementById('transfer_code_input');
  const transferLookupBox = document.getElementById('transfer_lookup_box');
  const transferAmountInput = document.getElementById('transfer_amount_input');
  const transferNoteInput = document.getElementById('transfer_note_input');
  const transferPinWrap = document.getElementById('transfer_pin_wrap');
  const transferPinInput = document.getElementById('transfer_pin_input');
  const transferSubmitBtn = document.getElementById('transfer_submit_btn');
  const transferHistoryList = document.getElementById('transfer_history_list');

  // Transfer Receipt DOM
  const transferReceiptModal = document.getElementById('transfer_receipt_modal');
  const trReceiptClose = document.getElementById('tr_receipt_close');
  const trReceiptBody = document.getElementById('tr_receipt_body');
  const trReceiptCopyBtn = document.getElementById('tr_receipt_copy_btn');
  const trReceiptPrintBtn = document.getElementById('tr_receipt_print_btn');

  // Debts DOM
  const debtsModal = document.getElementById('debts_modal');
  const debtsModalClose = document.getElementById('debts_modal_close');
  const debtInTotal = document.getElementById('debt_in_total');
  const debtOutTotal = document.getElementById('debt_out_total');
  const debtTypeIn = document.getElementById('debt_type_in');
  const debtTypeOut = document.getElementById('debt_type_out');
  const debtPersonInput = document.getElementById('debt_person_input');
  const debtAmountInput = document.getElementById('debt_amount_input');
  const debtNoteInput = document.getElementById('debt_note_input');
  const debtAddBtn = document.getElementById('debt_add_btn');
  const debtsList = document.getElementById('debts_list');

  // Bills DOM
  const billsModal = document.getElementById('bills_modal');
  const billsModalClose = document.getElementById('bills_modal_close');
  const billTitleInput = document.getElementById('bill_title_input');
  const billAmountInput = document.getElementById('bill_amount_input');
  const billDayInput = document.getElementById('bill_day_input');
  const billAddBtn = document.getElementById('bill_add_btn');
  const billsList = document.getElementById('bills_list');

  // Converter DOM
  const converterModal = document.getElementById('converter_modal');
  const converterModalClose = document.getElementById('converter_modal_close');
  const convRateLabel = document.getElementById('conv_rate_label');
  const convUsdInput = document.getElementById('conv_usd_input');
  const convIqdInput = document.getElementById('conv_iqd_input');
  const convCopyIqdBtn = document.getElementById('conv_copy_iqd_btn');
  const convUseInWalletBtn = document.getElementById('conv_use_in_wallet_btn');

  // Settings DOM
  const settingsModal = document.getElementById('settings_modal');
  const settingsModalClose = document.getElementById('settings_modal_close');
  const setAccountName = document.getElementById('set_account_name');
  const setAccountEmail = document.getElementById('set_account_email');
  const setEmailVerifiedBadge = document.getElementById('set_email_verified_badge');
  const setTransferCode = document.getElementById('set_transfer_code');
  const setCopyCodeBtn = document.getElementById('set_copy_code_btn');
  const setVerifyEmailBtn = document.getElementById('set_verify_email_btn');
  const setSendPinEmailBtn = document.getElementById('set_send_pin_email_btn');
  const setPinCurrPass = document.getElementById('set_pin_curr_pass');
  const setPinNewInput = document.getElementById('set_pin_new_input');
  const setPinConfirmInput = document.getElementById('set_pin_confirm_input');
  const setPinOtpInput = document.getElementById('set_pin_otp_input');
  const setChangePinBtn = document.getElementById('set_change_pin_btn');
  const setResetPassBtn = document.getElementById('set_reset_pass_btn');
  const setReqPinTransfer = document.getElementById('set_req_pin_transfer');
  const setHideBalance = document.getElementById('set_hide_balance');
  const setAutolockSelect = document.getElementById('set_autolock_select');
  const setLockNowBtn = document.getElementById('set_lock_now_btn');
  const setExportBackupBtn = document.getElementById('set_export_backup_btn');
  const setClearCacheBtn = document.getElementById('set_clear_cache_btn');
  const setUsdRateDisplay = document.getElementById('set_usd_rate_display');

  // Report Review Mode DOM
  const reportTabOpts = document.getElementById('report_tab_opts');
  const reportTabReview = document.getElementById('report_tab_review');
  const reportZoomOut = document.getElementById('report_zoom_out');
  const reportZoomIn = document.getElementById('report_zoom_in');
  const reportZoomVal = document.getElementById('report_zoom_val');
  const reportPreviewZoom = document.getElementById('report_preview_zoom');
  const reportSheetEl = reportModal ? reportModal.querySelector('.modal-sheet-report') : null;

  let myTransferCode = '';
  let transferLookupTarget = null; // { code, uid, name }
  let transferLookupTimer = null;
  let lastReceiptObj = null;
  let isSendingTransfer = false;
  let debtMode = 'in'; // 'in' | 'out'
  let debtsState = [];
  let billsState = [];
  let reportZoomPct = 100;
  let autoLockTimerId = null;

  // Bind live auto-comma formatting to ALL banking money inputs
  document.querySelectorAll('.money-auto-input').forEach((el) => {
    attachMoneyInput(el);
  });

  // Helper: copy text safely with fallback
  async function copyPlainText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(successMsg || 'کۆپی کرا', 'success');
    } catch (_) {
      showToast('نەتوانرا کۆپی بکرێت', 'error');
    }
  }

  // ---------- Three-Dot Menu & Privacy Toggle ----------
  function toggleMoreMenu(force) {
    if (!moreMenu || !moreMenuToggle) return;
    const next = typeof force === 'boolean' ? force : !moreMenu.classList.contains('active');
    if (next && priceMenu && priceMenu.classList.contains('active')) togglePriceMenu(false);
    moreMenu.classList.toggle('active', next);
    moreMenuToggle.setAttribute('aria-expanded', next ? 'true' : 'false');
  }

  if (moreMenuToggle && moreMenu) {
    moreMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMoreMenu();
    });
    moreMenu.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', () => {
      if (moreMenu.classList.contains('active')) toggleMoreMenu(false);
    });
  }

  function setBalanceHidden(hidden) {
    try { localStorage.setItem(LS_HIDE_BAL, hidden ? '1' : '0'); } catch (_) {}
    updateBalanceDisplay();
  }

  if (balanceEyeBtn) {
    balanceEyeBtn.addEventListener('click', () => {
      setBalanceHidden(!isBalanceHidden());
    });
  }

  if (menuPrivacyBtn) {
    menuPrivacyBtn.addEventListener('click', () => {
      toggleMoreMenu(false);
      setBalanceHidden(!isBalanceHidden());
    });
  }

  // ---------- Instant Lock & Auto-Lock Inactivity Timer ----------
  function lockWalletToPin() {
    if (!currentUid) return;
    toggleMoreMenu(false);
    settingsModal && settingsModal.classList.add('hidden');
    transferModal && transferModal.classList.add('hidden');
    debtsModal && debtsModal.classList.add('hidden');
    billsModal && billsModal.classList.add('hidden');
    converterModal && converterModal.classList.add('hidden');
    pinInput.value = '';
    pinSubtitle.textContent = 'واڵێت قوفڵکرا — کۆدی PIN بنووسە بۆ کردنەوە';
    showScreen(pinScreen);
    setTimeout(() => pinInput.focus(), 80);
  }

  function getAutoLockMinutes() {
    try { return Number(localStorage.getItem(LS_AUTOLOCK_MIN)) || 0; } catch (_) { return 0; }
  }

  function resetAutoLockTimer() {
    if (autoLockTimerId) {
      clearTimeout(autoLockTimerId);
      autoLockTimerId = null;
    }
    const mins = getAutoLockMinutes();
    if (mins > 0 && currentUid && !mainScreen.classList.contains('hidden')) {
      autoLockTimerId = setTimeout(lockWalletToPin, mins * 60 * 1000);
    }
  }

  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => {
    document.addEventListener(ev, resetAutoLockTimer, { passive: true });
  });

  if (menuLockBtn) menuLockBtn.addEventListener('click', lockWalletToPin);

  // ---------- 12-Digit Transfer Number Generation & Registration ----------
  function generate12DigitCode(uidSeed) {
    // Cryptographically random 12 digits (never starting with 0 for clean banking look)
    const arr = new Uint32Array(3);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
      const first = String(1000 + (arr[0] % 9000));
      const mid = String(arr[1] % 10000).padStart(4, '0');
      const last = String(arr[2] % 10000).padStart(4, '0');
      return first + mid + last;
    }
    let h = 0;
    const s = String(uidSeed || Date.now());
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 2654435761) >>> 0;
    return String(1000 + (h % 9000)) + String(Math.floor(Math.random() * 100000000)).padStart(8, '0');
  }

  function syncTransferCodeUi() {
    const formatted = formatTransferCode(myTransferCode);
    if (moreMenuCode) moreMenuCode.textContent = myTransferCode ? formatted : '—';
    if (myTransferCodeVal) myTransferCodeVal.textContent = formatted;
    if (setTransferCode) setTransferCode.textContent = formatted;
  }

  async function ensureUserTransferCode(uid, displayName) {
    if (!uid || !navigator.onLine) return;
    try {
      const userCodeRef = db.ref('andam/' + uid + '/transferCode');
      const snap = await withTimeout(userCodeRef.once('value'), 4000);
      let code = normalizeTransferCode(snap.val());
      if (code.length !== 12) {
        for (let attempt = 0; attempt < 5; attempt++) {
          const candidate = generate12DigitCode(uid + attempt);
          const dirSnap = await withTimeout(db.ref('transfer_directory/' + candidate).once('value'), 4000);
          if (!dirSnap.exists()) {
            code = candidate;
            await withTimeout(userCodeRef.set(code), 4000);
            break;
          }
        }
      }
      if (code.length === 12) {
        myTransferCode = code;
        syncTransferCodeUi();
        // Public lookup directory exposes ONLY uid & name (never email, PIN, or balance!)
        await withTimeout(
          db.ref('transfer_directory/' + code).set({
            uid,
            name: String(displayName || userNameEl.textContent || 'بەکارهێنەر').trim(),
          }),
          4000
        );
      }
    } catch (_) {}
  }

  function onUserTransferCodeLoaded(code, name) {
    const clean = normalizeTransferCode(code);
    if (clean.length === 12) {
      myTransferCode = clean;
      syncTransferCodeUi();
      // Keep display name synced inside directory (no private fields)
      if (currentUid && navigator.onLine) {
        db.ref('transfer_directory/' + clean).update({
          uid: currentUid,
          name: String(name || 'بەکارهێنەر').trim(),
        }).catch(() => {});
      }
    } else if (currentUid) {
      ensureUserTransferCode(currentUid, name);
    }
  }

  // ---------- P2P 12-Digit Transfer Modal Logic ----------
  function requirePinForTransfer() {
    try {
      const v = localStorage.getItem(LS_REQ_PIN_TR);
      return v === null ? true : v === '1';
    } catch (_) {
      return true;
    }
  }

  function openTransferModal() {
    toggleMoreMenu(false);
    if (!transferModal) return;
    if (!myTransferCode && currentUid) {
      ensureUserTransferCode(currentUid, userNameEl.textContent);
    }
    syncTransferCodeUi();
    transferCodeInput.value = '';
    transferAmountInput.value = '';
    transferNoteInput.value = '';
    transferPinInput.value = '';
    transferLookupTarget = null;
    transferLookupBox.classList.add('hidden');
    transferSubmitBtn.disabled = true;
    if (transferPinWrap) {
      transferPinWrap.classList.toggle('hidden', !requirePinForTransfer());
    }
    setTransferTab('send');
    transferModal.classList.remove('hidden');
    setTimeout(() => transferCodeInput.focus(), 80);
  }

  function setTransferTab(tab) {
    if (!transferModal) return;
    transferModal.querySelectorAll('[data-tr-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.trTab === tab);
    });
    if (transferSendPane) transferSendPane.classList.toggle('hidden', tab !== 'send');
    if (transferHistoryPane) transferHistoryPane.classList.toggle('hidden', tab !== 'history');
    if (tab === 'history') renderTransferHistory();
  }

  function updateTransferSubmitState() {
    const amt = parseMoney(transferAmountInput.value);
    const hasRecipient = Boolean(transferLookupTarget && transferLookupTarget.uid);
    transferSubmitBtn.disabled = !hasRecipient || amt <= 0 || isSendingTransfer;
  }

  async function lookupTransferRecipient(code12) {
    transferLookupTarget = null;
    updateTransferSubmitState();
    if (code12.length !== 12) {
      transferLookupBox.classList.add('hidden');
      return;
    }
    if (code12 === myTransferCode) {
      transferLookupBox.className = 'transfer-lookup-box is-err';
      transferLookupBox.textContent = 'ناتوانیت حوالە بۆ ژمارەی خۆت بنێریت';
      transferLookupBox.classList.remove('hidden');
      return;
    }
    if (!navigator.onLine) {
      transferLookupBox.className = 'transfer-lookup-box is-err';
      transferLookupBox.textContent = 'بۆ دۆزینەوەی ناوی وەرگر ئینتەرنێت پێویستە';
      transferLookupBox.classList.remove('hidden');
      return;
    }
    transferLookupBox.className = 'transfer-lookup-box is-loading';
    transferLookupBox.textContent = 'گەڕان بەدوای ناوی وەرگر...';
    transferLookupBox.classList.remove('hidden');
    try {
      const snap = await withTimeout(db.ref('transfer_directory/' + code12).once('value'), 4500);
      const val = snap.val();
      if (!val || !val.uid || !val.name) {
        transferLookupBox.className = 'transfer-lookup-box is-err';
        transferLookupBox.textContent = 'ئەم ژمارەی حوالەیە نەدۆزرایەوە';
        return;
      }
      if (val.uid === currentUid) {
        transferLookupBox.className = 'transfer-lookup-box is-err';
        transferLookupBox.textContent = 'ناتوانیت حوالە بۆ خۆت بنێریت';
        return;
      }
      // Show ONLY the recipient's name (zero email/PIN/balance exposure!)
      transferLookupTarget = { code: code12, uid: String(val.uid), name: String(val.name) };
      transferLookupBox.className = 'transfer-lookup-box is-ok';
      transferLookupBox.innerHTML =
        '<span>وەرگر: <strong>' + escapeHtml(transferLookupTarget.name) + '</strong></span>' +
        '<span>✓</span>';
      updateTransferSubmitState();
    } catch (err) {
      transferLookupBox.className = 'transfer-lookup-box is-err';
      transferLookupBox.textContent =
        err && err.code === 'PERMISSION_DENIED'
          ? 'ڕێسای Firebase ڕێگە بە خوێندنەوەی transfer_directory نادات'
          : 'کێشە لە گەڕان — تکایە دووبارە تاقیبکەرەوە';
    }
  }

  function showTransferReceipt(obj) {
    lastReceiptObj = obj;
    if (!transferReceiptModal || !trReceiptBody) return;
    trReceiptBody.innerHTML =
      '<div class="tr-rec-head">' +
      '<div class="tr-rec-brand">AYOUBI · HISABY TRANSFER</div>' +
      '<div class="tr-rec-amt" dir="ltr">' + formatIqd(obj.amount) + '</div>' +
      '</div>' +
      '<div class="tr-rec-row"><span>کۆدی حوالە (Ref):</span><strong dir="ltr">' + escapeHtml(obj.refId) + '</strong></div>' +
      '<div class="tr-rec-row"><span>نێردەر:</span><strong>' + escapeHtml(obj.fromName) + '</strong></div>' +
      '<div class="tr-rec-row"><span>وەرگر:</span><strong>' + escapeHtml(obj.toName) + '</strong></div>' +
      '<div class="tr-rec-row"><span>ژمارەی حوالەی وەرگر:</span><strong dir="ltr">' + escapeHtml(formatTransferCode(obj.toCode)) + '</strong></div>' +
      '<div class="tr-rec-row"><span>بەروار و کات:</span><strong dir="ltr">' + escapeHtml(obj.dateStr) + '</strong></div>' +
      (obj.note ? '<div class="tr-rec-row"><span>تێبینی:</span><strong>' + escapeHtml(obj.note) + '</strong></div>' : '');
    transferReceiptModal.classList.remove('hidden');
  }

  async function executeP2PTransfer() {
    if (isSendingTransfer || !currentUid || !transferLookupTarget) return;
    const amt = Math.round(parseMoney(transferAmountInput.value));
    const note = transferNoteInput.value.trim();

    if (!navigator.onLine) {
      showToast('بۆ ناردنی حوالە ئینتەرنێت پێویستە', 'error');
      return;
    }
    if (!isAdminUser(auth.currentUser)) {
      if (myBlocked) {
        showToast('هەژمارەکەت بلۆککراوە', 'error');
        return;
      }
      if (myTransferFrozen) {
        showToast('حوالەی هەژمارەکەت بە کاتی بەستراوە لەلایەن ئەدمینەوە', 'error');
        return;
      }
      if (appConfig.transfersEnabled === false) {
        showToast('حوالەی نێوان یوزەران لە ئێستادا ڕاگیراوە', 'error');
        return;
      }
    }
    if (!Number.isFinite(amt) || amt <= 0) {
      showToast('تکایە بڕی پارەی دروست بنووسە', 'error');
      return;
    }
    const minT = Number(appConfig.minTransferIqd) || 0;
    const maxT = Number(appConfig.maxTransferIqd) || 0;
    if (!isAdminUser(auth.currentUser)) {
      if (minT > 0 && amt < minT) {
        showToast('کەمترین بڕی حوالە: ' + formatIqd(minT), 'error');
        return;
      }
      if (maxT > 0 && amt > maxT) {
        showToast('زۆرترین بڕی حوالە: ' + formatIqd(maxT), 'error');
        return;
      }
    }
    if (amt > getEffectiveBalance()) {
      showToast('باڵانسەکەت بەش ناکات بۆ ئەم حوالەیە', 'error');
      return;
    }
    if (requirePinForTransfer()) {
      const enteredPin = transferPinInput.value.trim();
      if (hashPinSync(enteredPin, currentUid) !== correctPinHash) {
        showToast('کۆدی PIN هەڵەیە', 'error');
        transferPinInput.focus();
        return;
      }
    }

    isSendingTransfer = true;
    transferSubmitBtn.disabled = true;
    transferSubmitBtn.textContent = 'خەریکی ناردنە...';

    const senderName = (userNameEl.textContent || 'بەکارهێنەر').trim();
    const rec = transferLookupTarget;
    const refId = 'HW-' + Date.now().toString().slice(-8) + '-' + Math.floor(10 + Math.random() * 89);
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB') + ' | ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    try {
      // Atomic debit on sender (aborts if server balance < amt)
      const debitRes = await withTimeout(
        db.ref('andam/' + currentUid + '/para').transaction((curr) => {
          const curVal = Number(curr) || 0;
          if (curVal < amt) return; // abort
          return curVal - amt;
        }),
        6000
      );
      if (!debitRes.committed) {
        showToast('باڵانسەکەت لە سێرڤەر بەش ناکات', 'error');
        return;
      }

      // Credit recipient atomically (roll back sender debit if credit fails)
      if (rec.uid === currentUid || !Number.isSafeInteger(amt)) {
        await withTimeout(
          db.ref('andam/' + currentUid + '/para').transaction((curr) => (Number(curr) || 0) + amt),
          5000
        ).catch(() => {});
        showToast('کرداری حوالە هەڵوەشایەوە', 'error');
        return;
      }
      try {
        await withTimeout(
          db.ref('andam/' + rec.uid + '/para').transaction((curr) => (Number(curr) || 0) + amt),
          6000
        );
      } catch (creditErr) {
        await withTimeout(
          db.ref('andam/' + currentUid + '/para').transaction((curr) => (Number(curr) || 0) + amt),
          5000
        ).catch(() => {});
        showToast('نەتوانرا پارە بچێتە سەر حسابی وەرگر — باڵانسەکەت گەڕێندرایەوە', 'error');
        return;
      }

      // Record both sides in casher/ and audit log in transfers/
      const senderKey = makeRecordKey();
      const recKey = makeRecordKey();
      const fullNote = (note ? note + ' | ' : '') + 'کۆد: ' + refId;

      await Promise.all([
        withTimeout(
          db.ref('casher/' + senderKey).set({
            name: 'حوالە بۆ: ' + rec.name,
            para: String(amt),
            wasf: fullNote,
            tarex: dateStr,
            color: 'سحب',
            uid: currentUid,
            key: senderKey,
            transferRef: refId,
            toCode: rec.code,
          }),
          5000
        ),
        withTimeout(
          db.ref('casher/' + recKey).set({
            name: 'حوالە لە: ' + senderName,
            para: String(amt),
            wasf: fullNote,
            tarex: dateStr,
            color: 'مضاف',
            uid: rec.uid,
            key: recKey,
            transferRef: refId,
            fromCode: myTransferCode,
          }),
          5000
        ),
        withTimeout(
          db.ref('transfers/' + refId).set({
            refId,
            amount: amt,
            fromUid: currentUid,
            fromName: senderName,
            fromCode: myTransferCode,
            toUid: rec.uid,
            toName: rec.name,
            toCode: rec.code,
            note,
            dateStr,
            createdAt: Date.now(),
          }),
          5000
        ),
      ]);

      transferModal.classList.add('hidden');
      showToast('حوالە بە سەرکەوتوویی نێردرا بۆ ' + rec.name, 'success');
      showTransferReceipt({ refId, amount: amt, fromName: senderName, toName: rec.name, toCode: rec.code, dateStr, note });
    } catch (_) {
      showToast('کێشەی ئینتەرنێت — تکایە سەرەتا باڵانسەکەت بپشکنە', 'error');
    } finally {
      isSendingTransfer = false;
      transferSubmitBtn.textContent = 'ناردنی حوالە';
      updateTransferSubmitState();
    }
  }

  function renderTransferHistory() {
    if (!transferHistoryList) return;
    const rows = getMergedTransactions()
      .slice()
      .reverse()
      .filter((tx) => /^(حوالە بۆ:|حوالە لە:)/.test(String(tx.name || '')));
    if (!rows.length) {
      transferHistoryList.innerHTML = '<div class="extra-empty">هێشتا هیچ حوالەیەک تۆمار نەکراوە</div>';
      return;
    }
    transferHistoryList.innerHTML = rows
      .map((tx) => {
        const isOut = tx.color === 'سحب';
        const amt = formatIqd(Number(tx.para) || 0);
        return (
          '<div class="extra-item">' +
          '<div class="extra-item-main">' +
          '<div class="extra-item-title">' + escapeHtml(tx.name || '') + '</div>' +
          '<div class="extra-item-sub" dir="ltr">' + escapeHtml(tx.tarex || '') + (tx.wasf ? ' · ' + escapeHtml(tx.wasf) : '') + '</div>' +
          '</div>' +
          '<div class="extra-item-side">' +
          '<span class="extra-item-amt ' + (isOut ? 'is-out' : 'is-in') + '" dir="ltr">' + (isOut ? '-' : '+') + amt + '</span>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  if (quickTransferBtn) quickTransferBtn.addEventListener('click', openTransferModal);
  if (menuTransferBtn) menuTransferBtn.addEventListener('click', openTransferModal);
  if (transferModalClose) transferModalClose.addEventListener('click', () => transferModal.classList.add('hidden'));
  if (transferModal) {
    transferModal.addEventListener('click', (e) => {
      if (e.target === transferModal) transferModal.classList.add('hidden');
    });
    transferModal.querySelectorAll('[data-tr-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setTransferTab(btn.dataset.trTab));
    });
    transferModal.querySelectorAll('[data-tr-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        transferAmountInput.value = formatMoney(btn.dataset.trPreset);
        updateTransferSubmitState();
      });
    });
  }
  if (copyMyTransferCodeBtn) {
    copyMyTransferCodeBtn.addEventListener('click', () => {
      if (myTransferCode) copyPlainText(myTransferCode, 'ژمارەی حوالەکەت کۆپی کرا');
    });
  }
  if (transferCodeInput) {
    transferCodeInput.addEventListener('input', () => {
      const digits = normalizeTransferCode(transferCodeInput.value);
      transferCodeInput.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
      clearTimeout(transferLookupTimer);
      if (digits.length === 12) {
        transferLookupTimer = setTimeout(() => lookupTransferRecipient(digits), 180);
      } else {
        transferLookupTarget = null;
        transferLookupBox.classList.add('hidden');
        updateTransferSubmitState();
      }
    });
  }
  if (transferAmountInput) transferAmountInput.addEventListener('input', updateTransferSubmitState);
  if (transferSubmitBtn) transferSubmitBtn.addEventListener('click', executeP2PTransfer);

  if (trReceiptClose) trReceiptClose.addEventListener('click', () => transferReceiptModal.classList.add('hidden'));
  if (transferReceiptModal) {
    transferReceiptModal.addEventListener('click', (e) => {
      if (e.target === transferReceiptModal) transferReceiptModal.classList.add('hidden');
    });
  }
  if (trReceiptCopyBtn) {
    trReceiptCopyBtn.addEventListener('click', () => {
      if (!lastReceiptObj) return;
      const txt =
        'وەسڵی حوالە — Ayoubi Hisaby\n' +
        'بڕ: ' + formatIqd(lastReceiptObj.amount) + '\n' +
        'کۆد: ' + lastReceiptObj.refId + '\n' +
        'نێردەر: ' + lastReceiptObj.fromName + '\n' +
        'وەرگر: ' + lastReceiptObj.toName + ' (' + formatTransferCode(lastReceiptObj.toCode) + ')\n' +
        'بەروار: ' + lastReceiptObj.dateStr +
        (lastReceiptObj.note ? '\nتێبینی: ' + lastReceiptObj.note : '');
      copyPlainText(txt, 'وەسڵی حوالە کۆپی کرا');
    });
  }
  if (trReceiptPrintBtn) {
    trReceiptPrintBtn.addEventListener('click', () => {
      if (!lastReceiptObj || !printReportRoot) return;
      printReportRoot.innerHTML = '<div style="max-width:420px;margin:24px auto">' + trReceiptBody.outerHTML + '</div>';
      document.body.classList.add('printing-report');
      const cleanup = () => {
        document.body.classList.remove('printing-report');
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);
      setTimeout(() => window.print(), 120);
    });
  }

  // ---------- Extras Persistence Helper (Debts & Monthly Bills) ----------
  function loadExtrasState(uid) {
    if (!uid) return;
    const ld = readJsonStorage(LS_DEBTS_PREFIX + uid, []);
    const lb = readJsonStorage(LS_BILLS_PREFIX + uid, []);
    debtsState = Array.isArray(ld) ? ld : [];
    billsState = Array.isArray(lb) ? lb : [];
    if (navigator.onLine) {
      db.ref('daxela/' + uid + '/web_extras')
        .once('value')
        .then((snap) => {
          const val = snap.val();
          if (val && typeof val === 'object') {
            if (Array.isArray(val.debts)) {
              debtsState = val.debts;
              writeJsonStorage(LS_DEBTS_PREFIX + uid, debtsState);
            }
            if (Array.isArray(val.bills)) {
              billsState = val.bills;
              writeJsonStorage(LS_BILLS_PREFIX + uid, billsState);
            }
          }
        })
        .catch(() => {});
    }
  }

  function persistExtrasState() {
    if (!currentUid) return;
    writeJsonStorage(LS_DEBTS_PREFIX + currentUid, debtsState);
    writeJsonStorage(LS_BILLS_PREFIX + currentUid, billsState);
    if (navigator.onLine) {
      db.ref('daxela/' + currentUid + '/web_extras')
        .set({ debts: debtsState, bills: billsState, updatedAt: Date.now() })
        .catch(() => {});
    }
  }

  // ---------- Debt / Loan Book (دەفتەری قەرز) ----------
  function renderDebts() {
    if (!debtsList) return;
    let totalIn = 0;
    let totalOut = 0;
    debtsState.forEach((d) => {
      if (d.settled) return;
      if (d.type === 'in') totalIn += Number(d.amount) || 0;
      else totalOut += Number(d.amount) || 0;
    });
    if (debtInTotal) debtInTotal.textContent = formatIqd(totalIn);
    if (debtOutTotal) debtOutTotal.textContent = formatIqd(totalOut);
    if (!debtsState.length) {
      debtsList.innerHTML = '<div class="extra-empty">هیچ قەرزێک تۆمار نەکراوە</div>';
      return;
    }
    debtsList.innerHTML = debtsState
      .slice()
      .reverse()
      .map((d) => {
        const isIn = d.type === 'in';
        return (
          '<div class="extra-item' + (d.settled ? ' is-settled' : '') + '">' +
          '<div class="extra-item-main">' +
          '<div class="extra-item-title">' + escapeHtml(d.person) + (d.settled ? ' (پاکتاوکراو)' : '') + '</div>' +
          '<div class="extra-item-sub">' + (isIn ? 'قەرزاری منە' : 'قەرزاری ئەوەم') + (d.note ? ' · ' + escapeHtml(d.note) : '') + ' · ' + escapeHtml(d.date || '') + '</div>' +
          '</div>' +
          '<div class="extra-item-side">' +
          '<span class="extra-item-amt ' + (isIn ? 'is-in' : 'is-out') + '" dir="ltr">' + formatIqd(d.amount) + '</span>' +
          '<div class="extra-item-btns">' +
          (!d.settled ? '<button type="button" class="btn-mini-pill is-ok" data-debt-settle="' + escapeHtml(d.id) + '">پاکتاو</button>' : '') +
          '<button type="button" class="btn-mini-pill is-del" data-debt-del="' + escapeHtml(d.id) + '">سڕینەوە</button>' +
          '</div></div></div>'
        );
      })
      .join('');
  }

  function openDebtsModal() {
    toggleMoreMenu(false);
    if (currentUid) loadExtrasState(currentUid);
    renderDebts();
    debtsModal.classList.remove('hidden');
  }

  if (menuDebtsBtn) menuDebtsBtn.addEventListener('click', openDebtsModal);
  if (debtsModalClose) debtsModalClose.addEventListener('click', () => debtsModal.classList.add('hidden'));
  if (debtsModal) debtsModal.addEventListener('click', (e) => { if (e.target === debtsModal) debtsModal.classList.add('hidden'); });
  if (debtTypeIn && debtTypeOut) {
    debtTypeIn.addEventListener('click', () => {
      debtMode = 'in';
      debtTypeIn.classList.add('active-income');
      debtTypeOut.classList.remove('active-expense');
    });
    debtTypeOut.addEventListener('click', () => {
      debtMode = 'out';
      debtTypeOut.classList.add('active-expense');
      debtTypeIn.classList.remove('active-income');
    });
  }
  if (debtAddBtn) {
    debtAddBtn.addEventListener('click', () => {
      const person = debtPersonInput.value.trim();
      const amount = Math.round(parseMoney(debtAmountInput.value));
      const note = debtNoteInput.value.trim();
      if (!person || amount <= 0) {
        showToast('ناوی کەس و بڕی پارە بنووسە', 'error');
        return;
      }
      debtsState.push({
        id: 'db_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        type: debtMode,
        person,
        amount,
        note,
        date: getTodayIso(),
        settled: false,
      });
      debtPersonInput.value = '';
      debtAmountInput.value = '';
      debtNoteInput.value = '';
      persistExtrasState();
      renderDebts();
      showToast('تۆمارکرا لە دەفتەری قەرز', 'success');
    });
  }
  if (debtsList) {
    debtsList.addEventListener('click', (e) => {
      const setBtn = e.target.closest('[data-debt-settle]');
      if (setBtn) {
        const d = debtsState.find((x) => x.id === setBtn.dataset.debtSettle);
        if (d) {
          d.settled = true;
          persistExtrasState();
          renderDebts();
          showToast('قەرزەکە وەک پاکتاوکراو نیشانەکرا', 'success');
        }
        return;
      }
      const delBtn = e.target.closest('[data-debt-del]');
      if (delBtn) {
        debtsState = debtsState.filter((x) => x.id !== delBtn.dataset.debtDel);
        persistExtrasState();
        renderDebts();
      }
    });
  }

  // ---------- Monthly Bills / Reminders ----------
  function getCurMonthKey() {
    const n = new Date();
    return n.getFullYear() + '-' + pad2(n.getMonth() + 1);
  }

  function renderBills() {
    if (!billsList) return;
    if (!billsState.length) {
      billsList.innerHTML = '<div class="extra-empty">هیچ پارەدانێکی مانگانە زیاد نەکراوە</div>';
      return;
    }
    const curMonth = getCurMonthKey();
    billsList.innerHTML = billsState
      .slice()
      .sort((a, b) => (Number(a.day) || 1) - (Number(b.day) || 1))
      .map((b) => {
        const paid = b.lastPaidMonth === curMonth;
        return (
          '<div class="extra-item' + (paid ? ' is-settled' : '') + '">' +
          '<div class="extra-item-main">' +
          '<div class="extra-item-title">' + escapeHtml(b.title) + (paid ? ' — دراوە' : '') + '</div>' +
          '<div class="extra-item-sub">ڕۆژی ' + (Number(b.day) || 1) + 'ـی هەموو مانگێک</div>' +
          '</div>' +
          '<div class="extra-item-side">' +
          '<span class="extra-item-amt is-out" dir="ltr">' + formatIqd(b.amount) + '</span>' +
          '<div class="extra-item-btns">' +
          (!paid ? '<button type="button" class="btn-mini-pill is-ok" data-bill-pay="' + escapeHtml(b.id) + '">پارەدان</button>' : '') +
          '<button type="button" class="btn-mini-pill is-del" data-bill-del="' + escapeHtml(b.id) + '">سڕینەوە</button>' +
          '</div></div></div>'
        );
      })
      .join('');
  }

  function openBillsModal() {
    toggleMoreMenu(false);
    if (currentUid) loadExtrasState(currentUid);
    renderBills();
    billsModal.classList.remove('hidden');
  }

  if (menuBillsBtn) menuBillsBtn.addEventListener('click', openBillsModal);
  if (billsModalClose) billsModalClose.addEventListener('click', () => billsModal.classList.add('hidden'));
  if (billsModal) billsModal.addEventListener('click', (e) => { if (e.target === billsModal) billsModal.classList.add('hidden'); });
  if (billAddBtn) {
    billAddBtn.addEventListener('click', () => {
      const title = billTitleInput.value.trim();
      const amount = Math.round(parseMoney(billAmountInput.value));
      const day = Math.min(31, Math.max(1, Math.round(Number(billDayInput.value) || 1)));
      if (!title || amount <= 0) {
        showToast('ناو و بڕی پارەدان بنووسە', 'error');
        return;
      }
      billsState.push({
        id: 'bl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        title,
        amount,
        day,
        lastPaidMonth: '',
      });
      billTitleInput.value = '';
      billAmountInput.value = '';
      billDayInput.value = '';
      persistExtrasState();
      renderBills();
      showToast('پارەدانی مانگانە زیادکرا', 'success');
    });
  }
  if (billsList) {
    billsList.addEventListener('click', async (e) => {
      const payBtn = e.target.closest('[data-bill-pay]');
      if (payBtn) {
        const b = billsState.find((x) => x.id === payBtn.dataset.billPay);
        if (!b) return;
        const ok = await saveRecord('سحب', { amount: b.amount, client: b.title, note: 'پارەدانی مانگانە' });
        if (ok) {
          b.lastPaidMonth = getCurMonthKey();
          persistExtrasState();
          renderBills();
        }
        return;
      }
      const delBtn = e.target.closest('[data-bill-del]');
      if (delBtn) {
        billsState = billsState.filter((x) => x.id !== delBtn.dataset.billDel);
        persistExtrasState();
        renderBills();
      }
    });
  }

  // ---------- Currency Converter (IQD / USD) ----------
  function getUsdPer100() {
    const r = parseMoney(usdRateInput.value);
    return r > 0 ? r : 168600;
  }

  const convRateInput = document.getElementById('conv_rate_input');
  const convSaveRateBtn = document.getElementById('conv_save_rate_btn');

  function openConverterModal() {
    toggleMoreMenu(false);
    const rate = getUsdPer100();
    if (convRateLabel) convRateLabel.textContent = '$100 = ' + formatIqd(rate);
    if (convRateInput) convRateInput.value = formatMoney(rate);
    convUsdInput.value = '100';
    convIqdInput.value = formatMoney(rate);
    converterModal.classList.remove('hidden');
  }

  if (convRateInput) {
    convRateInput.addEventListener('input', () => {
      const r = parseMoney(convRateInput.value);
      if (r >= 1000) {
        if (convRateLabel) convRateLabel.textContent = '$100 = ' + formatIqd(r);
        const u = parseMoney(convUsdInput.value);
        if (u > 0) convIqdInput.value = formatMoney(u * (r / 100));
      }
    });
  }
  if (convSaveRateBtn) {
    convSaveRateBtn.addEventListener('click', () => {
      const r = parseMoney(convRateInput ? convRateInput.value : '');
      applyAndSaveUsdRate(r, true);
      if (convRateInput && r >= 1000) convRateInput.value = formatMoney(Math.round(r));
    });
  }

  if (menuConverterBtn) menuConverterBtn.addEventListener('click', openConverterModal);
  if (converterModalClose) converterModalClose.addEventListener('click', () => converterModal.classList.add('hidden'));
  if (converterModal) {
    converterModal.addEventListener('click', (e) => { if (e.target === converterModal) converterModal.classList.add('hidden'); });
    converterModal.querySelectorAll('[data-conv-usd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const u = Number(btn.dataset.convUsd) || 0;
        convUsdInput.value = formatMoney(u);
        convIqdInput.value = formatMoney(u * (getUsdPer100() / 100));
      });
    });
  }
  if (convUsdInput) {
    convUsdInput.addEventListener('input', () => {
      const u = parseMoney(convUsdInput.value);
      convIqdInput.value = u > 0 ? formatMoney(u * (getUsdPer100() / 100)) : '';
    });
  }
  if (convIqdInput) {
    convIqdInput.addEventListener('input', () => {
      const iqd = parseMoney(convIqdInput.value);
      const u = iqd > 0 ? iqd / (getUsdPer100() / 100) : 0;
      convUsdInput.value = u > 0 ? formatMoneyExact(u) : '';
    });
  }
  if (convCopyIqdBtn) {
    convCopyIqdBtn.addEventListener('click', () => {
      const iqd = parseMoney(convIqdInput.value);
      if (iqd > 0) copyPlainText(formatIqd(iqd), 'بڕی دینار کۆپی کرا');
    });
  }
  if (convUseInWalletBtn) {
    convUseInWalletBtn.addEventListener('click', () => {
      const iqd = Math.round(parseMoney(convIqdInput.value));
      if (iqd > 0) {
        inpAmt.value = formatMoney(iqd);
        converterModal.classList.add('hidden');
        inpAmt.focus();
        showToast('خرایە ناو فۆرمی سەرەکی', 'success');
      }
    });
  }

  // ---------- Full-Screen A4 Print / PDF Review Studio ----------
  function setReportMode(mode) {
    if (!reportSheetEl) return;
    const isReview = mode === 'review';
    reportSheetEl.classList.toggle('is-review-mode', isReview);
    if (reportTabOpts) {
      reportTabOpts.classList.toggle('active', !isReview);
      reportTabOpts.setAttribute('aria-selected', !isReview ? 'true' : 'false');
    }
    if (reportTabReview) {
      reportTabReview.classList.toggle('active', isReview);
      reportTabReview.setAttribute('aria-selected', isReview ? 'true' : 'false');
    }
  }

  function applyReportZoom(pct) {
    reportZoomPct = Math.max(60, Math.min(160, pct));
    if (reportZoomVal) reportZoomVal.textContent = reportZoomPct + '%';
    if (reportPreviewZoom) {
      reportPreviewZoom.style.transform = reportZoomPct === 100 ? '' : 'scale(' + (reportZoomPct / 100).toFixed(2) + ')';
    }
  }

  if (reportTabOpts) reportTabOpts.addEventListener('click', () => setReportMode('opts'));
  if (reportTabReview) reportTabReview.addEventListener('click', () => { refreshReportPreview(); setReportMode('review'); });
  if (reportZoomOut) reportZoomOut.addEventListener('click', () => applyReportZoom(reportZoomPct - 15));
  if (reportZoomIn) reportZoomIn.addEventListener('click', () => applyReportZoom(reportZoomPct + 15));
  if (menuReviewBtn) {
    menuReviewBtn.addEventListener('click', () => {
      toggleMoreMenu(false);
      openReportModal();
      setReportMode('review');
    });
  }

  // ---------- Settings & Security Modal (10 Features) ----------
  function openSettingsModal() {
    toggleMoreMenu(false);
    const user = auth.currentUser;
    if (setAccountName) setAccountName.textContent = (userNameEl.textContent || 'بەکارهێنەر').trim();
    if (setAccountEmail) setAccountEmail.textContent = (user && user.email) || '—';
    const verified = Boolean(user && user.emailVerified);
    if (setEmailVerifiedBadge) {
      setEmailVerifiedBadge.textContent = verified ? 'پشتڕاستکراوە' : 'پشتڕاستنەکراوە';
      setEmailVerifiedBadge.className = 'status-pill ' + (verified ? 'status-pill-ok' : 'status-pill-warn');
    }
    if (setVerifyEmailBtn) setVerifyEmailBtn.classList.toggle('hidden', verified || !user);
    if (setTransferCode) setTransferCode.textContent = formatTransferCode(myTransferCode);
    if (setReqPinTransfer) setReqPinTransfer.checked = requirePinForTransfer();
    if (setHideBalance) setHideBalance.checked = isBalanceHidden();
    if (setAutolockSelect) setAutolockSelect.value = String(getAutoLockMinutes());
    if (setUsdRateDisplay) setUsdRateDisplay.textContent = '$100 = ' + formatMoney(getUsdPer100());
    if (setPinOtpInput) setPinOtpInput.classList.toggle('hidden', !PIN_EMAIL_API_URL);
    if (setPinCurrPass) setPinCurrPass.value = '';
    if (setPinNewInput) setPinNewInput.value = '';
    if (setPinConfirmInput) setPinConfirmInput.value = '';
    settingsModal.classList.remove('hidden');
  }

  if (menuSettingsBtn) menuSettingsBtn.addEventListener('click', openSettingsModal);
  if (settingsModalClose) settingsModalClose.addEventListener('click', () => settingsModal.classList.add('hidden'));
  if (settingsModal) settingsModal.addEventListener('click', (e) => { if (e.target === settingsModal) settingsModal.classList.add('hidden'); });
  if (setCopyCodeBtn) {
    setCopyCodeBtn.addEventListener('click', () => {
      if (myTransferCode) copyPlainText(myTransferCode, 'ژمارەی حوالەکەت کۆپی کرا');
    });
  }
  if (setVerifyEmailBtn) {
    setVerifyEmailBtn.addEventListener('click', async () => {
      const user = auth.currentUser;
      if (!user) return;
      try {
        await user.sendEmailVerification();
        showToast('بەستەری پشتڕاستکردنەوە نێردرا بۆ ئیمەیڵەکەت', 'success');
      } catch (err) {
        showToast((err && err.message) || 'نەتوانرا ئیمەیڵ بنێردرێت', 'error');
      }
    });
  }
  if (setSendPinEmailBtn) {
    setSendPinEmailBtn.addEventListener('click', async () => {
      const user = auth.currentUser;
      if (!user || !user.email) {
        showToast('تکایە سەرەتا بچۆ ژوورەوە', 'error');
        return;
      }
      if (PIN_EMAIL_API_URL) {
        try {
          const token = await user.getIdToken();
          const res = await fetch(PIN_EMAIL_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ email: user.email }),
          });
          if (!res.ok) throw new Error('failed');
          showToast('کۆدی 6 رقمی نێردرا بۆ ئیمەیڵەکەت', 'success');
        } catch (_) {
          showToast('کێشە لە ناردنی کۆدی ئیمەیڵ', 'error');
        }
        return;
      }
      // Honest real Firebase verification email flow (no fake OTPs!)
      try {
        if (!user.emailVerified) {
          await user.sendEmailVerification();
          showToast('بەستەری پشتڕاستکردنەوە نێردرا بۆ ' + user.email + ' — دوای کلیککردن پاسوۆرد بنووسە بۆ گۆڕینی PIN', 'success');
        } else {
          showToast('ئیمەیڵەکەت پشتڕاستکراوەتەوە — پاسوۆردی ئێستات بنووسە بۆ گۆڕینی PIN', 'success');
        }
      } catch (err) {
        showToast((err && err.message) || 'نەتوانرا ئیمەیڵ بنێردرێت', 'error');
      }
    });
  }
  if (setChangePinBtn) {
    setChangePinBtn.addEventListener('click', async () => {
      const user = auth.currentUser;
      if (!user || !user.email || !currentUid) return;
      const currPass = setPinCurrPass.value;
      const newPin = normalizeDigits(setPinNewInput.value).replace(/\D/g, '');
      const confirmPin = normalizeDigits(setPinConfirmInput.value).replace(/\D/g, '');
      if (!currPass) {
        showToast('پاسوۆردی ئێستات بنووسە بۆ پشتڕاستکردنەوە', 'error');
        setPinCurrPass.focus();
        return;
      }
      if (newPin.length !== 4) {
        showToast('PINـی نوێ دەبێت 4 رقم بێت', 'error');
        setPinNewInput.focus();
        return;
      }
      if (newPin !== confirmPin) {
        showToast('PINـی نوێ و دووبارەکردنەوە وەک یەک نین', 'error');
        return;
      }
      setChangePinBtn.disabled = true;
      try {
        const cred = firebase.auth.EmailAuthProvider.credential(user.email, currPass);
        await user.reauthenticateWithCredential(cred);
        await withTimeout(db.ref('andam/' + currentUid + '/PIN').set(newPin), 5000);
        correctPinHash = hashPinSync(newPin, currentUid);
        saveSessionCache({ uid: currentUid, pinHash: correctPinHash });
        setPinCurrPass.value = '';
        setPinNewInput.value = '';
        setPinConfirmInput.value = '';
        showToast('کۆدی PINـی واڵێتەکەت بە سەرکەوتوویی گۆڕدرا', 'success');
      } catch (err) {
        showToast('پاسوۆرد هەڵەیە یان کێشەی پەیوەندی هەیە', 'error');
      } finally {
        setChangePinBtn.disabled = false;
      }
    });
  }
  if (setResetPassBtn) {
    setResetPassBtn.addEventListener('click', async () => {
      const user = auth.currentUser;
      if (!user || !user.email) return;
      try {
        await auth.sendPasswordResetEmail(user.email);
        showToast('لینکی ڕیسێتکردنی پاسوۆرد نێردرا بۆ ' + user.email, 'success');
      } catch (err) {
        showToast((err && err.message) || 'نەتوانرا لینک بنێردرێت', 'error');
      }
    });
  }
  if (setReqPinTransfer) {
    setReqPinTransfer.addEventListener('change', () => {
      try { localStorage.setItem(LS_REQ_PIN_TR, setReqPinTransfer.checked ? '1' : '0'); } catch (_) {}
      showToast(setReqPinTransfer.checked ? 'PIN داوادەکرێت لە کاتی حوالە' : 'PIN لە کاتی حوالە لادرا', 'success');
    });
  }
  if (setHideBalance) {
    setHideBalance.addEventListener('change', () => setBalanceHidden(setHideBalance.checked));
  }
  if (setAutolockSelect) {
    setAutolockSelect.addEventListener('change', () => {
      try { localStorage.setItem(LS_AUTOLOCK_MIN, setAutolockSelect.value); } catch (_) {}
      resetAutoLockTimer();
      showToast('کاتی قوفڵبوونی خۆکار پاشەکەوتکرا', 'success');
    });
  }
  if (setLockNowBtn) setLockNowBtn.addEventListener('click', lockWalletToPin);
  if (setExportBackupBtn) {
    setExportBackupBtn.addEventListener('click', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        uid: currentUid,
        name: (userNameEl.textContent || '').trim(),
        balance: serverBalance,
        transferCode: myTransferCode,
        transactions: getMergedTransactions(),
        savingsGoals,
        monthlyBudget,
        debts: debtsState,
        bills: billsState,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'hisaby-backup-' + getTodayIso() + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast('کۆپیی یەدەگی داتا داگیرا', 'success');
    });
  }
  if (setClearCacheBtn) {
    setClearCacheBtn.addEventListener('click', () => {
      if (!currentUid) return;
      try {
        localStorage.removeItem(LS_TX_CACHE_PREFIX + currentUid);
        localStorage.removeItem(LS_GOALS_PREFIX + currentUid);
        localStorage.removeItem(LS_DEBTS_PREFIX + currentUid);
        localStorage.removeItem(LS_BILLS_PREFIX + currentUid);
      } catch (_) {}
      loadDashboard(currentUid);
      loadExtrasState(currentUid);
      showToast('کاشی ناوخۆیی نوێکرایەوە لە Firebase', 'success');
    });
  }

  // Boot extras & transfer code once auth finishes
  // Also ensure transfer code + extras load on initial session restore
  auth.onAuthStateChanged((user) => {
    if (user) {
      loadExtrasState(user.uid);
      resetAutoLockTimer();
      setTimeout(() => {
        if (currentUid === user.uid && !myTransferCode && navigator.onLine) {
          ensureUserTransferCode(user.uid, userNameEl.textContent);
        }
      }, 1500);
    } else {
      myTransferCode = '';
      debtsState = [];
      billsState = [];
      if (autoLockTimerId) {
        clearTimeout(autoLockTimerId);
        autoLockTimerId = null;
      }
      syncTransferCodeUi();
    }
  });

  // =========================================================================
  // Signup / Create Account, Forgot Password, Blocked / Maintenance Screen,
  // Global Config, Notification Center & Super Admin Control Panel
  // (Admin strictly enforced as tafteshok@gmail.com in both UI & RTDB Rules)
  // =========================================================================
  const authTabsEl = document.getElementById('auth_tabs');
  const authTabLogin = document.getElementById('auth_tab_login');
  const authTabSignup = document.getElementById('auth_tab_signup');
  const signupForm = document.getElementById('signup_form');
  const regNameInput = document.getElementById('reg_name');
  const regEmailInput = document.getElementById('reg_email');
  const regPassInput = document.getElementById('reg_pass');
  const regPassConfirmInput = document.getElementById('reg_pass_confirm');
  const regPinInput = document.getElementById('reg_pin');
  const regBtn = document.getElementById('reg_btn');
  const forgotPassBtn = document.getElementById('forgot_pass_btn');
  const signupDisabledNotice = document.getElementById('signup_disabled_notice');
  const authSubtitleEl = document.getElementById('auth_subtitle');

  const blockedTitleEl = document.getElementById('blocked_title');
  const blockedMsgEl = document.getElementById('blocked_message');
  const blockedRefreshBtn = document.getElementById('blocked_refresh_btn');
  const blockedLogoutBtn = document.getElementById('blocked_logout_btn');

  const globalAnnBanner = document.getElementById('global_announcement_banner');
  const globalAnnTitle = document.getElementById('global_announce_title');
  const globalAnnBody = document.getElementById('global_announce_body');
  const globalAnnLink = document.getElementById('global_announce_link');
  const globalAnnClose = document.getElementById('global_announce_close');

  const notifBtn = document.getElementById('notif_btn');
  const notifBadge = document.getElementById('notif_badge');
  const notifModal = document.getElementById('notif_modal');
  const notifModalClose = document.getElementById('notif_modal_close');
  const notifListEl = document.getElementById('notif_list');
  const notifMarkAllBtn = document.getElementById('notif_mark_all_btn');

  const openAdminPanelBtn = document.getElementById('open_admin_panel_btn');
  const adminModal = document.getElementById('admin_modal');
  const adminModalClose = document.getElementById('admin_modal_close');
  const admUsersListEl = document.getElementById('adm_users_list');
  const admUserSearch = document.getElementById('adm_user_search');
  const admUserFilter = document.getElementById('adm_user_filter');
  const admSelectAllUsers = document.getElementById('adm_select_all_users');
  const admClearSelUsers = document.getElementById('adm_clear_sel_users');
  const admPaySelectedShortcut = document.getElementById('adm_pay_selected_shortcut');
  const admSelectedCount = document.getElementById('adm_selected_count');
  const admPayoutSelCount = document.getElementById('adm_payout_sel_count');
  const admUserModal = document.getElementById('adm_user_modal');
  const admUmTitle = document.getElementById('adm_um_title');
  const admUmBody = document.getElementById('adm_um_body');
  const admUmClose = document.getElementById('adm_um_close');

  const LS_READ_BC_PREFIX = 'hisaby_read_bc_v1_';
  let currentAuthMode = 'login';
  let annDismissedKey = '';
  let personalNotifs = [];
  let broadcastNotifs = [];
  let currentNotifFilter = 'all';
  let activeNotifRef = null;
  let activeBroadcastRef = null;

  let adminUsersCache = [];
  let adminSelectedUids = new Set();
  let adminUsersRef = null;
  let adminPayoutsRef = null;
  let adminPayoutsCache = [];
  let adminPayoutMode = 'single';

  function getLocalizedCompanyPaidTitle(lang) {
    const l = lang || currentLang;
    if (l === 'ar') return 'تم الدفع · من الشركة';
    if (l === 'en') return 'Paid · By Company';
    return 'پارەدراوە · لەلایەن کۆمپانیاوە';
  }

  function showBlockedScreen(kind, reason) {
    if (!blockedScreenEl) return;
    if (kind === 'maintenance') {
      if (blockedTitleEl) blockedTitleEl.textContent = 'سیستەم لە دۆخی صیانەدایە';
      if (blockedMsgEl) {
        blockedMsgEl.textContent =
          reason || appConfig.maintenanceMessage || 'تکایە کەمێکی تر دووبارە تاقیبکەرەوە.';
      }
    } else {
      if (blockedTitleEl) blockedTitleEl.textContent = 'هەژمارەکەت بلۆککراوە';
      if (blockedMsgEl) {
        blockedMsgEl.textContent = reason
          ? 'هۆکار: ' + reason
          : 'دەستگەیشتن بە هەژمارەکەت لەلایەن ئەدمینەوە بە کاتی ڕاگیراوە.';
      }
    }
    showScreen(blockedScreenEl);
  }

  function setAuthMode(mode) {
    if (mode === 'signup' && (appConfig.hideSignup || !appConfig.registrationEnabled)) {
      mode = 'login';
    }
    currentAuthMode = mode;
    const isSignup = mode === 'signup';
    if (authTabLogin) {
      authTabLogin.classList.toggle('active', !isSignup);
      authTabLogin.setAttribute('aria-selected', !isSignup ? 'true' : 'false');
    }
    if (authTabSignup) {
      authTabSignup.classList.toggle('active', isSignup);
      authTabSignup.setAttribute('aria-selected', isSignup ? 'true' : 'false');
    }
    loginForm.classList.toggle('hidden', isSignup);
    if (signupForm) signupForm.classList.toggle('hidden', !isSignup);
    if (authSubtitleEl) {
      authSubtitleEl.textContent = isSignup
        ? currentLang === 'ar'
          ? 'أنشئ حساباً جديداً بسهولة'
          : currentLang === 'en'
          ? 'Create your new wallet account'
          : 'هەژمارێکی نوێ دروست بکە بە ئاسانی'
        : t('loginSubtitle');
    }
  }

  function applyAppConfigToUi() {
    const hideSignup = Boolean(appConfig.hideSignup);
    const regOpen = appConfig.registrationEnabled !== false;

    if (authTabsEl) authTabsEl.classList.toggle('hidden', hideSignup);
    if (authTabSignup) authTabSignup.classList.toggle('hidden', hideSignup || !regOpen);
    if (signupDisabledNotice) {
      signupDisabledNotice.classList.toggle('hidden', hideSignup || regOpen);
    }
    if ((hideSignup || !regOpen) && currentAuthMode === 'signup') {
      setAuthMode('login');
    }

    // Global announcement banner
    if (globalAnnBanner) {
      const annKey = (appConfig.announcementTitle || '') + '|' + (appConfig.announcementText || '');
      const showAnn =
        Boolean(appConfig.announcementEnabled) &&
        Boolean((appConfig.announcementTitle || '').trim() || (appConfig.announcementText || '').trim()) &&
        annDismissedKey !== annKey;
      globalAnnBanner.classList.toggle('hidden', !showAnn);
      if (showAnn) {
        if (globalAnnTitle) globalAnnTitle.textContent = appConfig.announcementTitle || 'ئاگاداری';
        if (globalAnnBody) globalAnnBody.textContent = appConfig.announcementText || '';
        const safeUrl = safeHttpUrl(appConfig.announcementLink);
        if (globalAnnLink) {
          globalAnnLink.classList.toggle('hidden', !safeUrl);
          if (safeUrl) globalAnnLink.href = safeUrl;
        }
      }
    }

    // Apply default USD rate ONLY if user has no saved rate in localStorage
    let hasSavedLocalRate = false;
    try {
      const sr = parseMoney(localStorage.getItem(LS_USD_RATE));
      hasSavedLocalRate = Number.isFinite(sr) && sr >= 1000;
    } catch (_) {}
    if (!hasSavedLocalRate && Number(appConfig.defaultUsdRate) > 0 && usdRateInput && !usdRateInput.dataset.userEdited) {
      usdRateInput.value = formatMoney(appConfig.defaultUsdRate);
      const convLbl = document.getElementById('conv_rate_label');
      if (convLbl) convLbl.textContent = '$100 = ' + formatIqd(appConfig.defaultUsdRate);
      if (typeof calculateAllPrices === 'function') calculateAllPrices();
    }

    // Live maintenance check for already signed-in non-admins
    if (currentUid && auth.currentUser && !isAdminUser(auth.currentUser)) {
      if (appConfig.maintenanceMode && !mainScreen.classList.contains('hidden')) {
        detachDbListeners();
        stopPolling();
        showBlockedScreen('maintenance', appConfig.maintenanceMessage);
      }
    }

    // Sync Admin panel controls if open
    syncAdminConfigInputs();
  }

  function startAppConfigListener() {
    if (appConfigRef) return;
    appConfigRef = db.ref('hisaby_config');
    appConfigRef.on('value', (snap) => {
      const v = snap.val();
      if (v && typeof v === 'object') {
        appConfig = Object.assign({}, appConfig, v);
      }
      applyAppConfigToUi();
    }, () => {});
  }

  if (globalAnnClose) {
    globalAnnClose.addEventListener('click', () => {
      annDismissedKey = (appConfig.announcementTitle || '') + '|' + (appConfig.announcementText || '');
      if (globalAnnBanner) globalAnnBanner.classList.add('hidden');
    });
  }
  if (authTabLogin) authTabLogin.addEventListener('click', () => setAuthMode('login'));
  if (authTabSignup) authTabSignup.addEventListener('click', () => setAuthMode('signup'));

  if (forgotPassBtn) {
    forgotPassBtn.addEventListener('click', async () => {
      const email = (logEmail.value || '').trim();
      if (!email) {
        showToast('تکایە سەرەتا ئیمەیڵەکەت بنووسە لە خانەی ئیمەیڵ', 'error');
        logEmail.focus();
        return;
      }
      try {
        await auth.sendPasswordResetEmail(email);
        showToast('لینکی گۆڕینی پاسوۆرد نێردرا بۆ ' + email, 'success');
      } catch (err) {
        showToast((err && err.message) || 'نەتوانرا لینک بنێردرێت', 'error');
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (appConfig.hideSignup || !appConfig.registrationEnabled) {
        showToast(t('signupDisabledMsg'), 'error');
        return;
      }
      const name = (regNameInput.value || '').trim();
      const email = (regEmailInput.value || '').trim();
      const pass = regPassInput.value || '';
      const pass2 = regPassConfirmInput.value || '';
      const pin = normalizeDigits(regPinInput.value || '').replace(/\D/g, '');

      if (name.length < 2) {
        showToast('تکایە ناوی تەواو بنووسە', 'error');
        regNameInput.focus();
        return;
      }
      if (!email || !email.includes('@')) {
        showToast('ئیمەیڵێکی دروست بنووسە', 'error');
        regEmailInput.focus();
        return;
      }
      if (pass.length < 6) {
        showToast('پاسوۆرد دەبێت لایەنی کەم 6 پیت بێت', 'error');
        regPassInput.focus();
        return;
      }
      if (pass !== pass2) {
        showToast('پاسوۆرد و دووبارەکردنەوە وەک یەک نین', 'error');
        regPassConfirmInput.focus();
        return;
      }
      if (pin.length !== 4) {
        showToast('کۆدی PIN دەبێت 4 رقم بێت', 'error');
        regPinInput.focus();
        return;
      }
      if (!navigator.onLine) {
        showToast('بۆ دروستکردنی هەژمار ئینتەرنێت پێویستە', 'error');
        return;
      }

      regBtn.disabled = true;
      try {
        const cred = await auth.createUserWithEmailAndPassword(email, pass);
        const uid = cred.user.uid;
        const allowedBonus = Math.min(100000, Math.max(0, Math.round(Number(appConfig.welcomeBonusIqd) || 0)));
        const userPayload = {
          name,
          email: email.toLowerCase(),
          para: allowedBonus,
          PIN: pin,
          role: email.toLowerCase() === ADMIN_EMAIL ? 'admin' : 'user',
          blocked: false,
          transferFrozen: false,
          trusted: false,
          createdAt: Date.now(),
        };
        await withTimeout(db.ref('andam/' + uid).set(userPayload), 6000);
        try {
          await ensureUserTransferCode(uid, name);
        } catch (_) {}
        if (allowedBonus > 0) {
          const k = makeRecordKey();
          const now = new Date();
          const dateStr = now.toLocaleDateString('en-GB') + ' | ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
          await db.ref('casher/' + k).set({
            name: getLocalizedCompanyPaidTitle(currentLang) + ' · دیاری دەستپێک',
            para: String(allowedBonus),
            wasf: 'Welcome Bonus',
            tarex: dateStr,
            color: 'مضاف',
            uid,
            key: k,
            isCompanyPayout: true,
          }).catch(() => {});
        }
        try {
          await cred.user.sendEmailVerification();
        } catch (_) {}
        regNameInput.value = '';
        regEmailInput.value = '';
        regPassInput.value = '';
        regPassConfirmInput.value = '';
        regPinInput.value = '';
        showToast('هەژمارەکەت بە سەرکەوتوویی دروستکرا! بەستەری پشتڕاستکردنەوە نێردرا.', 'success');
      } catch (err) {
        showToast((err && err.message) || 'نەتوانرا هەژمار دروست بکرێت', 'error');
      } finally {
        regBtn.disabled = false;
      }
    });
  }

  if (blockedLogoutBtn) {
    blockedLogoutBtn.addEventListener('click', () => {
      auth.signOut().catch(() => {});
    });
  }
  if (blockedRefreshBtn) {
    blockedRefreshBtn.addEventListener('click', () => {
      window.location.reload();
    });
  }

  // ---------- Notification Center (Personal + Global Broadcasts) ----------
  function getReadBroadcastIds(uid) {
    if (!uid) return {};
    return readJsonStorage(LS_READ_BC_PREFIX + uid, {}) || {};
  }
  function saveReadBroadcastIds(uid, map) {
    if (!uid) return;
    writeJsonStorage(LS_READ_BC_PREFIX + uid, map);
  }
  function getCombinedNotifications() {
    const readBc = getReadBroadcastIds(currentUid);
    const items = [];
    personalNotifs.forEach((n) => {
      items.push(Object.assign({}, n, { _scope: 'personal', read: Boolean(n.read) }));
    });
    broadcastNotifs.forEach((b) => {
      items.push(Object.assign({}, b, { _scope: 'broadcast', read: Boolean(readBc[b.id]) }));
    });
    items.sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
    return items;
  }
  function updateNotifBadge() {
    if (!notifBadge) return;
    const unread = getCombinedNotifications().filter((n) => !n.read).length;
    notifBadge.textContent = unread > 99 ? '99+' : String(unread);
    notifBadge.classList.toggle('hidden', unread === 0);
  }
  function formatNotifTime(ts) {
    const d = new Date(Number(ts) || Date.now());
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-GB') + ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }
  function renderNotifications() {
    if (!notifListEl) return;
    updateNotifBadge();
    let items = getCombinedNotifications();
    if (currentNotifFilter === 'payment') {
      items = items.filter((n) => n.type === 'payment');
    } else if (currentNotifFilter === 'alert') {
      items = items.filter((n) => n.type !== 'payment');
    }
    if (!items.length) {
      notifListEl.innerHTML = '<p class="empty-hint">هیچ ئاگادارکردنەوەیەک نییە.</p>';
      return;
    }
    notifListEl.innerHTML = items
      .map((n) => {
        const isPay = n.type === 'payment';
        const safeLink = safeHttpUrl(n.link);
        const badge = isPay
          ? '<span class="status-pill status-pill-ok">' + escapeHtml(getLocalizedCompanyPaidTitle(currentLang)) + '</span>'
          : n._scope === 'broadcast'
          ? '<span class="status-pill status-pill-blue">گشتی</span>'
          : '<span class="status-pill">ئاگاداری</span>';
        const title = isPay
          ? escapeHtml(n.title || getLocalizedCompanyPaidTitle(currentLang))
          : escapeHtml(n.title || 'ئاگاداری');
        const body = escapeHtml(n.body || '');
        const amtLine =
          isPay && Number(n.amount) > 0
            ? '<div style="font-weight:900;color:#047857;font-size:0.9rem" dir="ltr">+' + formatIqd(n.amount) + '</div>'
            : '';
        return (
          '<div class="notif-item' +
          (n.read ? '' : ' is-unread') +
          (isPay ? ' is-payment' : '') +
          '">' +
          '<div class="notif-item-head">' +
          '<span class="notif-item-title">' + title + '</span>' +
          badge +
          '</div>' +
          amtLine +
          (body ? '<p class="notif-item-desc">' + body + '</p>' : '') +
          '<div class="notif-item-foot">' +
          '<span class="notif-item-time">' + escapeHtml(formatNotifTime(n.createdAt)) + '</span>' +
          (safeLink
            ? '<a class="notif-item-link" href="' + escapeHtml(safeLink) + '" target="_blank" rel="noopener noreferrer">کردنەوەی لینک</a>'
            : '') +
          '</div></div>'
        );
      })
      .join('');
  }
  function attachNotificationListeners(uid) {
    detachNotificationListeners();
    if (!uid) return;
    activeNotifRef = db.ref('hisaby_notifications/' + uid);
    activeNotifRef.on('value', (snap) => {
      const list = [];
      snap.forEach((ch) => {
        const v = ch.val();
        if (v && typeof v === 'object') {
          list.push(Object.assign({ id: ch.key }, v));
        }
      });
      personalNotifs = list;
      renderNotifications();
    }, () => {});
    activeBroadcastRef = db.ref('hisaby_broadcasts');
    activeBroadcastRef.on('value', (snap) => {
      const list = [];
      snap.forEach((ch) => {
        const v = ch.val();
        if (v && typeof v === 'object') {
          list.push(Object.assign({ id: ch.key }, v));
        }
      });
      broadcastNotifs = list;
      renderNotifications();
    }, () => {});
  }
  function detachNotificationListeners() {
    if (activeNotifRef) {
      activeNotifRef.off();
      activeNotifRef = null;
    }
    if (activeBroadcastRef) {
      activeBroadcastRef.off();
      activeBroadcastRef = null;
    }
  }
  if (notifBtn && notifModal) {
    notifBtn.addEventListener('click', () => {
      renderNotifications();
      notifModal.classList.remove('hidden');
    });
  }
  if (notifModalClose && notifModal) {
    notifModalClose.addEventListener('click', () => notifModal.classList.add('hidden'));
  }
  if (notifModal) {
    notifModal.addEventListener('click', (e) => {
      if (e.target === notifModal) notifModal.classList.add('hidden');
    });
    notifModal.querySelectorAll('[data-notif-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentNotifFilter = btn.dataset.notifFilter || 'all';
        notifModal.querySelectorAll('[data-notif-filter]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderNotifications();
      });
    });
  }
  if (notifMarkAllBtn) {
    notifMarkAllBtn.addEventListener('click', async () => {
      if (!currentUid) return;
      const readBc = getReadBroadcastIds(currentUid);
      broadcastNotifs.forEach((b) => { readBc[b.id] = true; });
      saveReadBroadcastIds(currentUid, readBc);
      const updates = {};
      personalNotifs.forEach((n) => {
        if (!n.read) updates[n.id + '/read'] = true;
      });
      if (Object.keys(updates).length) {
        await db.ref('hisaby_notifications/' + currentUid).update(updates).catch(() => {});
      }
      renderNotifications();
      showToast('هەموو ئاگادارکردنەوەکان وەک خوێندراو دیاریکران', 'success');
    });
  }

  // ---------- Auto-comma binding for .money-auto inputs ----------
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el && el.classList && el.classList.contains('money-auto')) {
      const fmt = formatMoneyInputStr(el.value);
      if (fmt !== el.value) el.value = fmt;
      if (el.id === 'adm_payout_amount') updateAdminPayoutPreview();
    }
  });

  // ---------- Full-Screen Super Admin Control Panel ----------
  function ensureAdminAuth() {
    if (!isAdminUser(auth.currentUser)) {
      showToast('تەنها سووپەر ئەدمین دەتوانێت ئەم کردارە بکات', 'error');
      return false;
    }
    return true;
  }

  function logAdminAudit(action, detail) {
    if (!ensureAdminAuth()) return;
    const id = 'ad_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    db.ref('hisaby_audit/' + id).set({
      id,
      action,
      detail: String(detail || ''),
      actor: ADMIN_EMAIL,
      createdAt: Date.now(),
    }).catch(() => {});
  }

  function syncAdminConfigInputs() {
    const setChk = (id, val) => { const el = document.getElementById(id); if (el) el.checked = Boolean(val); };
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val == null ? '' : String(val); };
    setChk('adm_quick_reg', appConfig.registrationEnabled !== false);
    setChk('adm_quick_hide_signup', appConfig.hideSignup);
    setChk('adm_quick_maint', appConfig.maintenanceMode);
    setChk('adm_quick_transfers', appConfig.transfersEnabled !== false);
    setChk('adm_cfg_reg_enabled', appConfig.registrationEnabled !== false);
    setChk('adm_cfg_hide_signup', appConfig.hideSignup);
    setChk('adm_cfg_maint_mode', appConfig.maintenanceMode);
    setVal('adm_cfg_maint_msg', appConfig.maintenanceMessage || '');
    setChk('adm_cfg_ann_enabled', appConfig.announcementEnabled);
    setVal('adm_cfg_ann_title', appConfig.announcementTitle || '');
    setVal('adm_cfg_ann_text', appConfig.announcementText || '');
    setVal('adm_cfg_ann_link', appConfig.announcementLink || '');
    setChk('adm_cfg_transfers_enabled', appConfig.transfersEnabled !== false);
    setVal('adm_cfg_min_transfer', formatMoney(appConfig.minTransferIqd || 0));
    setVal('adm_cfg_max_transfer', formatMoney(appConfig.maxTransferIqd || 0));
    setVal('adm_cfg_welcome_bonus', formatMoney(appConfig.welcomeBonusIqd || 0));
    setVal('adm_cfg_usd_rate', formatMoney(appConfig.defaultUsdRate || 168600));
    setVal('adm_cfg_min_version', appConfig.minVersion || '');
    setVal('adm_cfg_update_msg', appConfig.updateMessage || '');
    setVal('adm_cfg_update_link', appConfig.updateLink || '');
  }

  function updateAdminStats() {
    const total = adminUsersCache.length;
    const blocked = adminUsersCache.filter((u) => u.blocked).length;
    const active = total - blocked;
    const liquidity = adminUsersCache.reduce((sum, u) => sum + (Number(u.para) || 0), 0);
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('adm_stat_total', String(total));
    setTxt('adm_stat_active', String(active));
    setTxt('adm_stat_blocked', String(blocked));
    setTxt('adm_stat_liquidity', formatIqd(liquidity));
  }

  function getFilteredAdminUsers() {
    const q = String((admUserSearch && admUserSearch.value) || '').trim().toLowerCase();
    const f = (admUserFilter && admUserFilter.value) || 'all';
    return adminUsersCache.filter((u) => {
      if (f === 'active' && u.blocked) return false;
      if (f === 'blocked' && !u.blocked) return false;
      if (f === 'frozen' && !u.transferFrozen) return false;
      if (f === 'trusted' && !u.trusted) return false;
      if (f === 'hasBalance' && (Number(u.para) || 0) <= 0) return false;
      if (!q) return true;
      return (
        String(u.name || '').toLowerCase().includes(q) ||
        String(u.email || '').toLowerCase().includes(q) ||
        String(u.transferCode || '').includes(q) ||
        String(u.uid || '').toLowerCase().includes(q)
      );
    });
  }

  function syncAdminSelCounts() {
    const c = adminSelectedUids.size;
    if (admSelectedCount) admSelectedCount.textContent = String(c);
    if (admPayoutSelCount) admPayoutSelCount.textContent = String(c);
    updateAdminPayoutPreview();
  }

  function populatePayoutSingleSelect() {
    const sel = document.getElementById('adm_payout_single_user');
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = adminUsersCache
      .map(
        (u) =>
          '<option value="' +
          escapeHtml(u.uid) +
          '">' +
          escapeHtml((u.name || 'بەکارهێنەر') + ' — ' + formatIqd(u.para || 0)) +
          '</option>'
      )
      .join('');
    if (prev && adminUsersCache.some((u) => u.uid === prev)) sel.value = prev;
  }

  function getPayoutTargetUsers() {
    if (adminPayoutMode === 'all') {
      return adminUsersCache.filter((u) => !u.blocked);
    }
    if (adminPayoutMode === 'selected') {
      return adminUsersCache.filter((u) => adminSelectedUids.has(u.uid));
    }
    const sel = document.getElementById('adm_payout_single_user');
    const uid = sel ? sel.value : '';
    const u = adminUsersCache.find((x) => x.uid === uid);
    return u ? [u] : [];
  }

  function updateAdminPayoutPreview() {
    const prevEl = document.getElementById('adm_payout_preview');
    const amtEl = document.getElementById('adm_payout_amount');
    if (!prevEl) return;
    const targets = getPayoutTargetUsers();
    const amt = Math.max(0, Math.round(parseMoney(amtEl ? amtEl.value : '0')));
    prevEl.textContent =
      'وەرگران: ' + targets.length + ' • کۆی گشتی: ' + formatIqd(targets.length * amt);
  }

  function renderAdminUsers() {
    if (!admUsersListEl) return;
    updateAdminStats();
    populatePayoutSingleSelect();
    syncAdminSelCounts();
    const list = getFilteredAdminUsers();
    if (!list.length) {
      admUsersListEl.innerHTML = '<p class="empty-hint">هیچ یوزەرێک نەدۆزرایەوە.</p>';
      return;
    }
    admUsersListEl.innerHTML = list
      .map((u) => {
        const isSelfAdmin = String(u.email || '').toLowerCase() === ADMIN_EMAIL;
        const checked = adminSelectedUids.has(u.uid) ? 'checked' : '';
        const badges = [
          isSelfAdmin ? '<span class="status-pill status-pill-blue">سووپەر ئەدمین</span>' : '',
          u.blocked ? '<span class="status-pill status-pill-bad">بلۆککراو</span>' : '',
          u.transferFrozen ? '<span class="status-pill status-pill-warn">حوالە بەستراوە</span>' : '',
          u.trusted ? '<span class="status-pill status-pill-ok">متمانەپێکراو</span>' : '',
        ].join('');
        return (
          '<div class="admin-user-card' + (u.blocked ? ' is-blocked' : '') + '" data-uid="' + escapeHtml(u.uid) + '">' +
          '<div class="admin-user-top">' +
          '<div class="admin-user-id-wrap">' +
          '<input type="checkbox" class="admin-user-cb" data-adm-cb="' + escapeHtml(u.uid) + '" ' + checked + ' />' +
          '<div class="admin-user-meta">' +
          '<div class="admin-user-name">' + escapeHtml(u.name || 'بەکارهێنەر') + '</div>' +
          '<div class="admin-user-sub" dir="ltr">' + escapeHtml(u.email || u.uid) + (u.transferCode ? ' · ' + escapeHtml(formatTransferCode(u.transferCode)) : '') + '</div>' +
          '</div></div>' +
          '<div class="admin-user-bal" dir="ltr">' + formatIqd(u.para || 0) + '</div>' +
          '</div>' +
          (badges ? '<div class="admin-user-badges">' + badges + '</div>' : '') +
          (u.adminNote ? '<div class="admin-user-sub">تێبینی ئەدمین: ' + escapeHtml(u.adminNote) + '</div>' : '') +
          '<div class="admin-user-actions">' +
          '<button type="button" class="btn-mini-pill is-blue" data-adm-act="manage" data-uid="' + escapeHtml(u.uid) + '">کۆنترۆڵی تەواو</button>' +
          '<button type="button" class="btn-mini-pill is-ok" data-adm-act="balance" data-uid="' + escapeHtml(u.uid) + '">باڵانس +/-</button>' +
          '<button type="button" class="btn-mini-pill" data-adm-act="notify" data-uid="' + escapeHtml(u.uid) + '">ئاگاداری</button>' +
          (!isSelfAdmin
            ? '<button type="button" class="btn-mini-pill ' + (u.blocked ? 'is-ok' : 'is-bad') + '" data-adm-act="block" data-uid="' + escapeHtml(u.uid) + '">' + (u.blocked ? 'لابردنی بلۆک' : 'بلۆککردن') + '</button>'
            : '') +
          '</div></div>'
        );
      })
      .join('');
  }

  function renderAdminPayoutHistory() {
    const el = document.getElementById('adm_payouts_history');
    if (!el) return;
    if (!adminPayoutsCache.length) {
      el.innerHTML = '<p class="empty-hint">هێشتا هیچ پارەدانێک نییە.</p>';
      return;
    }
    el.innerHTML = adminPayoutsCache
      .slice(0, 30)
      .map(
        (p) =>
          '<div class="admin-hist-row">' +
          '<div><strong>' + escapeHtml(p.note || 'پارەدانی کۆمپانیا') + '</strong>' +
          '<div class="admin-user-sub">' + escapeHtml(formatNotifTime(p.createdAt)) + ' · وەرگران: ' + escapeHtml(String(p.recipientCount || 1)) + '</div></div>' +
          '<strong style="color:#047857" dir="ltr">' + formatIqd(p.totalAmount || 0) + '</strong>' +
          '</div>'
      )
      .join('');
  }

  function openAdminUserActionModal(uid, section) {
    if (!ensureAdminAuth() || !admUserModal || !admUmBody) return;
    const u = adminUsersCache.find((x) => x.uid === uid);
    if (!u) return;
    const isSelfAdmin = String(u.email || '').toLowerCase() === ADMIN_EMAIL;
    if (admUmTitle) admUmTitle.textContent = (u.name || 'یوزەر') + ' · کۆنترۆڵ';

    admUmBody.innerHTML =
      '<div class="settings-info-box">' +
      '<div class="settings-kv"><span>ئیمەیڵ:</span><strong dir="ltr">' + escapeHtml(u.email || '—') + '</strong></div>' +
      '<div class="settings-kv"><span>باڵانسی ئێستا:</span><strong dir="ltr">' + formatIqd(u.para || 0) + '</strong></div>' +
      '<div class="settings-kv"><span>١٢ رقم:</span><strong dir="ltr">' + escapeHtml(u.transferCode ? formatTransferCode(u.transferCode) : '—') + '</strong></div>' +
      '</div>' +

      '<div class="admin-cfg-block"><div class="settings-sub-title">گۆڕینی باڵانس (زیادکردن / کەمکردن / دیاریکردن)</div>' +
      '<div class="ocr-form-grid">' +
      '<select id="um_bal_mode" class="settings-select"><option value="add">زیادکردن (+)</option><option value="sub">کەمکردن (-)</option><option value="set">دیاریکردنی ڕاستەوخۆ</option></select>' +
      '<input type="text" id="um_bal_amt" class="ocr-input money-auto" inputmode="numeric" dir="ltr" placeholder="بڕی پارە" />' +
      '</div>' +
      '<input type="text" id="um_bal_note" class="ocr-input" placeholder="هۆکار / تێبینی (دەچێتە ناو وەسڵ)" />' +
      '<button type="button" id="um_bal_save" class="btn-ocr-gold">جێبەجێکردنی باڵانس</button></div>' +

      '<div class="admin-cfg-block"><div class="settings-sub-title">دەستکاریکردنی ناو، PIN و تێبینی تایبەت</div>' +
      '<input type="text" id="um_name" class="ocr-input" value="' + escapeHtml(u.name || '') + '" placeholder="ناوی یوزەر" />' +
      '<input type="text" id="um_pin" class="ocr-input" maxlength="4" inputmode="numeric" dir="ltr" placeholder="PINـی نوێ (4 رقم — بۆش بهێڵەرەوە ئەگەر ناگۆڕی)" />' +
      '<input type="text" id="um_note" class="ocr-input" value="' + escapeHtml(u.adminNote || '') + '" placeholder="تێبینی نهێنی ئەدمین" />' +
      '<label class="settings-row settings-toggle-row"><div><strong>متمانەپێکراو (Trusted Badge)</strong></div><input type="checkbox" id="um_trusted" ' + (u.trusted ? 'checked' : '') + ' /></label>' +
      '<label class="settings-row settings-toggle-row"><div><strong>بەستنی حوالەی ١٢ رقم (Freeze Transfers)</strong></div><input type="checkbox" id="um_frozen" ' + (u.transferFrozen ? 'checked' : '') + ' ' + (isSelfAdmin ? 'disabled' : '') + ' /></label>' +
      '<label class="settings-row settings-toggle-row"><div><strong>بلۆککردنی هەژمار</strong></div><input type="checkbox" id="um_blocked" ' + (u.blocked ? 'checked' : '') + ' ' + (isSelfAdmin ? 'disabled' : '') + ' /></label>' +
      '<input type="text" id="um_block_reason" class="ocr-input" value="' + escapeHtml(u.blockReason || '') + '" placeholder="هۆکاری بلۆککردن (ئەگەر بلۆککرا)" />' +
      '<button type="button" id="um_profile_save" class="btn-ocr-gold">پاشەکەوتکردنی زانیارییەکان</button></div>' +

      '<div class="admin-cfg-block"><div class="settings-sub-title">ناردنی ئاگاداری تایبەت بۆ ئەم یوزەرە</div>' +
      '<input type="text" id="um_nt_title" class="ocr-input" placeholder="سەردێڕ (Title)" />' +
      '<textarea id="um_nt_body" class="ocr-input admin-textarea" placeholder="وەسف..." rows="2"></textarea>' +
      '<input type="url" id="um_nt_link" class="ocr-input" dir="ltr" placeholder="بەستەر (ئارەزوومەندانە): https://..." />' +
      '<button type="button" id="um_nt_send" class="btn-ocr-secondary">ناردنی ئاگاداری</button></div>' +

      '<div class="admin-cfg-block"><div class="admin-user-actions">' +
      (!isSelfAdmin ? '<button type="button" id="um_force_logout" class="btn-mini-pill is-bad">دەرکردنی خێرا (Force Logout)</button>' : '') +
      '<button type="button" id="um_view_txs" class="btn-mini-pill is-blue">بینینی دوایین مامەڵەکان</button>' +
      '</div><div id="um_tx_box" class="admin-history-list"></div></div>';

    admUserModal.classList.remove('hidden');

    const balSave = document.getElementById('um_bal_save');
    if (balSave) {
      balSave.addEventListener('click', async () => {
        if (!ensureAdminAuth()) return;
        const mode = document.getElementById('um_bal_mode').value;
        const amt = Math.round(parseMoney(document.getElementById('um_bal_amt').value));
        const note = document.getElementById('um_bal_note').value.trim();
        if (!Number.isFinite(amt) || amt < 0 || (mode !== 'set' && amt <= 0)) {
          showToast('تکایە بڕی پارەی دروست بنووسە', 'error');
          return;
        }
        balSave.disabled = true;
        try {
          if (mode === 'add') {
            await sendCompanyPayoutToUsers([u], amt, note || 'زیادکردن لەلایەن ئەدمینەوە', '');
          } else if (mode === 'sub') {
            await db.ref('andam/' + u.uid + '/para').transaction((curr) => Math.max(0, (Number(curr) || 0) - amt));
            const k = makeRecordKey();
            const now = new Date();
            const dateStr = now.toLocaleDateString('en-GB') + ' | ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
            await db.ref('casher/' + k).set({
              name: 'کەمکردنەوە لەلایەن ئەدمینەوە',
              para: String(amt),
              wasf: note || 'ڕێکخستنی باڵانس',
              tarex: dateStr,
              color: 'سحب',
              uid: u.uid,
              key: k,
              isCompanyPayout: true,
            });
            logAdminAudit('balance_sub', u.uid + ' -' + amt);
            showToast('باڵانس بە سەرکەوتوویی کەمکرایەوە', 'success');
          } else {
            await db.ref('andam/' + u.uid + '/para').set(amt);
            logAdminAudit('balance_set', u.uid + ' =' + amt);
            showToast('باڵانس نوێکرایەوە', 'success');
          }
          admUserModal.classList.add('hidden');
        } catch (err) {
          showToast((err && err.message) || 'هەڵە لە گۆڕینی باڵانس', 'error');
        } finally {
          balSave.disabled = false;
        }
      });
    }

    const profSave = document.getElementById('um_profile_save');
    if (profSave) {
      profSave.addEventListener('click', async () => {
        if (!ensureAdminAuth()) return;
        const newName = document.getElementById('um_name').value.trim();
        const newPin = normalizeDigits(document.getElementById('um_pin').value).replace(/\D/g, '');
        const newNote = document.getElementById('um_note').value.trim();
        const updates = {
          adminNote: newNote,
          trusted: document.getElementById('um_trusted').checked,
        };
        if (newName) updates.name = newName;
        if (newPin) {
          if (newPin.length !== 4) {
            showToast('PIN دەبێت 4 رقم بێت', 'error');
            return;
          }
          updates.PIN = newPin;
        }
        if (!isSelfAdmin) {
          updates.transferFrozen = document.getElementById('um_frozen').checked;
          updates.blocked = document.getElementById('um_blocked').checked;
          updates.blockReason = document.getElementById('um_block_reason').value.trim();
        }
        try {
          await db.ref('andam/' + u.uid).update(updates);
          if (newName && u.transferCode) {
            await db.ref('transfer_directory/' + u.transferCode + '/name').set(newName).catch(() => {});
          }
          logAdminAudit('user_update', u.uid);
          showToast('گۆڕانکارییەکانی یوزەر پاشەکەوتکران', 'success');
          admUserModal.classList.add('hidden');
        } catch (err) {
          showToast((err && err.message) || 'هەڵە لە پاشەکەوتکردن', 'error');
        }
      });
    }

    const ntSend = document.getElementById('um_nt_send');
    if (ntSend) {
      ntSend.addEventListener('click', async () => {
        if (!ensureAdminAuth()) return;
        const title = document.getElementById('um_nt_title').value.trim();
        const body = document.getElementById('um_nt_body').value.trim();
        const rawLink = document.getElementById('um_nt_link').value.trim();
        const safeLink = safeHttpUrl(rawLink);
        if (!title) {
          showToast('سەردێڕی ئاگاداری بنووسە', 'error');
          return;
        }
        if (rawLink && !safeLink) {
          showToast('بەستەر دەبێت بە https:// یان http:// دەستپێبکات', 'error');
          return;
        }
        const id = 'nt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
        await db.ref('hisaby_notifications/' + u.uid + '/' + id).set({
          id,
          type: 'alert',
          title,
          body,
          link: safeLink,
          read: false,
          createdAt: Date.now(),
        });
        logAdminAudit('direct_notif', u.uid + ' ' + title);
        showToast('ئاگاداری نێردرا بۆ ' + (u.name || 'یوزەر'), 'success');
        document.getElementById('um_nt_title').value = '';
        document.getElementById('um_nt_body').value = '';
        document.getElementById('um_nt_link').value = '';
      });
    }

    const flBtn = document.getElementById('um_force_logout');
    if (flBtn) {
      flBtn.addEventListener('click', async () => {
        if (!ensureAdminAuth()) return;
        await db.ref('andam/' + u.uid + '/forceLogoutAt').set(Date.now());
        logAdminAudit('force_logout', u.uid);
        showToast('فەرمانی چوونەدەرەوە نێردرا بۆ یوزەرەکە', 'success');
      });
    }

    const txBtn = document.getElementById('um_view_txs');
    if (txBtn) {
      txBtn.addEventListener('click', async () => {
        const box = document.getElementById('um_tx_box');
        if (!box) return;
        box.innerHTML = '<p class="empty-hint">خەریکی هێنانی مامەڵەکانە...</p>';
        try {
          const snap = await db.ref('casher').orderByChild('uid').equalTo(u.uid).once('value');
          const rows = [];
          snap.forEach((ch) => {
            const v = ch.val();
            if (v) rows.push(v);
          });
          rows.reverse();
          box.innerHTML = rows.length
            ? rows.slice(0, 12).map((r) =>
                '<div class="admin-hist-row"><div><strong>' + escapeHtml(r.name || 'مامەڵە') + '</strong><div class="admin-user-sub">' + escapeHtml(r.tarex || '') + '</div></div><strong style="color:' + (r.color === 'مضاف' ? '#047857' : '#dc2626') + '" dir="ltr">' + (r.color === 'مضاف' ? '+' : '-') + formatIqd(parseMoney(r.para)) + '</strong></div>'
              ).join('')
            : '<p class="empty-hint">هیچ مامەڵەیەک نییە.</p>';
        } catch (_) {
          box.innerHTML = '<p class="empty-hint">کێشە لە خوێندنەوەی مامەڵەکان.</p>';
        }
      });
    }

    if (section === 'balance') {
      const inp = document.getElementById('um_bal_amt');
      if (inp) setTimeout(() => inp.focus(), 60);
    } else if (section === 'notify') {
      const inp = document.getElementById('um_nt_title');
      if (inp) setTimeout(() => inp.focus(), 60);
    }
  }

  async function sendCompanyPayoutToUsers(targets, amount, note, rawLink) {
    if (!ensureAdminAuth()) return;
    const safeLink = safeHttpUrl(rawLink);
    const amt = Math.round(Number(amount) || 0);
    if (!targets.length || amt <= 0) {
      showToast('وەرگر و بڕی پارە دیاری بکە', 'error');
      return;
    }
    if (rawLink && !safeLink) {
      showToast('بەستەر دەبێت بە https:// یان http:// دەستپێبکات', 'error');
      return;
    }
    const refId = 'CO-' + Date.now().toString().slice(-8) + '-' + Math.floor(10 + Math.random() * 89);
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB') + ' | ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const paidTitle = getLocalizedCompanyPaidTitle(currentLang);
    const desc = note ? note + ' · ' + refId : 'پارەدان لەلایەن کۆمپانیاوە · ' + refId;

    for (const u of targets) {
      await db.ref('andam/' + u.uid + '/para').transaction((curr) => (Number(curr) || 0) + amt);
      const txKey = makeRecordKey();
      const ntId = 'pay_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
      await Promise.all([
        db.ref('casher/' + txKey).set({
          name: paidTitle,
          para: String(amt),
          wasf: desc,
          tarex: dateStr,
          color: 'مضاف',
          uid: u.uid,
          key: txKey,
          payoutRef: refId,
          isCompanyPayout: true,
        }),
        db.ref('hisaby_notifications/' + u.uid + '/' + ntId).set({
          id: ntId,
          type: 'payment',
          title: paidTitle,
          body: note || 'پارە بە سەرکەوتوویی خرایە سەر هەژمارەکەت لە ڕێگەی ئەپەوە.',
          amount: amt,
          link: safeLink,
          refId,
          read: false,
          createdAt: Date.now(),
        }),
      ]);
    }
    await db.ref('hisaby_payouts/' + refId).set({
      refId,
      amountPerUser: amt,
      totalAmount: amt * targets.length,
      recipientCount: targets.length,
      recipientUids: targets.map((t) => t.uid),
      note: note || paidTitle,
      link: safeLink,
      createdBy: ADMIN_EMAIL,
      createdAt: Date.now(),
    });
    logAdminAudit('company_payout', refId + ' x' + targets.length + ' =' + amt * targets.length);
  }

  function switchAdminTab(tab) {
    if (!adminModal) return;
    adminModal.querySelectorAll('[data-admin-tab]').forEach((b) => {
      const act = b.dataset.adminTab === tab;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    ['overview', 'users', 'app', 'payouts'].forEach((name) => {
      const pane = document.getElementById('admin_pane_' + name);
      if (pane) pane.classList.toggle('hidden', name !== tab);
    });
    if (tab === 'payouts') updateAdminPayoutPreview();
  }

  function openAdminPanel() {
    if (!ensureAdminAuth() || !adminModal) return;
    if (settingsModal) settingsModal.classList.add('hidden');
    syncAdminConfigInputs();
    adminModal.classList.remove('hidden');

    if (!adminUsersRef) {
      adminUsersRef = db.ref('andam');
      adminUsersRef.on('value', (snap) => {
        const list = [];
        snap.forEach((ch) => {
          const v = ch.val();
          if (v && typeof v === 'object') {
            list.push(Object.assign({ uid: ch.key }, v));
          }
        });
        list.sort((a, b) => (Number(b.para) || 0) - (Number(a.para) || 0));
        adminUsersCache = list;
        renderAdminUsers();
      }, (err) => {
        if (admUsersListEl) {
          const isPerm = err && err.code === 'PERMISSION_DENIED';
          const needsVerify = auth.currentUser && !auth.currentUser.emailVerified;
          admUsersListEl.innerHTML =
            '<p class="empty-hint">' +
            (isPerm
              ? needsVerify
                ? 'تکایە سەرەتا ڕۆڵی نوێی firebase-database.rules.json پەبلش بکە (بەبێ مەرجی email_verified)، یان ئیمەیڵی tafteshok@gmail.com پشتڕاست بکەرەوە.'
                : 'ڕێسای داتابەیس ڕێگە بە خوێندنەوەی ئەدمین نادات — تکایە فایلەکەی firebase-database.rules.json لە Firebase پەبلش بکە.'
              : 'کێشە لە خوێندنەوەی یوزەرەکان.') +
            '</p>';
        }
      });
    }
    if (!adminPayoutsRef) {
      adminPayoutsRef = db.ref('hisaby_payouts');
      adminPayoutsRef.on('value', (snap) => {
        const list = [];
        snap.forEach((ch) => {
          const v = ch.val();
          if (v && typeof v === 'object') list.push(Object.assign({ id: ch.key }, v));
        });
        list.sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
        adminPayoutsCache = list;
        renderAdminPayoutHistory();
      }, () => {});
    }
  }

  if (openAdminPanelBtn) openAdminPanelBtn.addEventListener('click', openAdminPanel);
  if (adminModalClose && adminModal) adminModalClose.addEventListener('click', () => adminModal.classList.add('hidden'));
  if (adminModal) {
    adminModal.addEventListener('click', (e) => {
      if (e.target === adminModal) adminModal.classList.add('hidden');
    });
    adminModal.querySelectorAll('[data-admin-tab]').forEach((b) => {
      b.addEventListener('click', () => switchAdminTab(b.dataset.adminTab));
    });
    adminModal.querySelectorAll('[data-payout-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        adminPayoutMode = b.dataset.payoutMode || 'single';
        adminModal.querySelectorAll('[data-payout-mode]').forEach((x) => x.classList.toggle('active', x === b));
        const wrap = document.getElementById('adm_payout_single_wrap');
        if (wrap) wrap.classList.toggle('hidden', adminPayoutMode !== 'single');
        updateAdminPayoutPreview();
      });
    });
  }
  if (admUmClose && admUserModal) admUmClose.addEventListener('click', () => admUserModal.classList.add('hidden'));
  if (admUserModal) admUserModal.addEventListener('click', (e) => { if (e.target === admUserModal) admUserModal.classList.add('hidden'); });
  if (admUserSearch) admUserSearch.addEventListener('input', renderAdminUsers);
  if (admUserFilter) admUserFilter.addEventListener('change', renderAdminUsers);
  if (admSelectAllUsers) {
    admSelectAllUsers.addEventListener('click', () => {
      getFilteredAdminUsers().forEach((u) => adminSelectedUids.add(u.uid));
      renderAdminUsers();
    });
  }
  if (admClearSelUsers) {
    admClearSelUsers.addEventListener('click', () => {
      adminSelectedUids.clear();
      renderAdminUsers();
    });
  }
  if (admPaySelectedShortcut) {
    admPaySelectedShortcut.addEventListener('click', () => {
      adminPayoutMode = 'selected';
      if (adminModal) {
        adminModal.querySelectorAll('[data-payout-mode]').forEach((x) => x.classList.toggle('active', x.dataset.payoutMode === 'selected'));
      }
      const wrap = document.getElementById('adm_payout_single_wrap');
      if (wrap) wrap.classList.add('hidden');
      switchAdminTab('payouts');
    });
  }
  if (admUsersListEl) {
    admUsersListEl.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-adm-cb]');
      if (!cb) return;
      if (cb.checked) adminSelectedUids.add(cb.dataset.admCb);
      else adminSelectedUids.delete(cb.dataset.admCb);
      syncAdminSelCounts();
    });
    admUsersListEl.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-adm-act]');
      if (!btn || !ensureAdminAuth()) return;
      const uid = btn.dataset.uid;
      const act = btn.dataset.admAct;
      const u = adminUsersCache.find((x) => x.uid === uid);
      if (!u) return;
      if (act === 'block') {
        const nextBlocked = !u.blocked;
        await db.ref('andam/' + uid).update({ blocked: nextBlocked });
        logAdminAudit(nextBlocked ? 'user_block' : 'user_unblock', uid);
        showToast(nextBlocked ? 'یوزەر بلۆککرا' : 'بلۆکی یوزەر لابرا', 'success');
      } else if (act === 'balance') {
        openAdminUserActionModal(uid, 'balance');
      } else if (act === 'notify') {
        openAdminUserActionModal(uid, 'notify');
      } else {
        openAdminUserActionModal(uid, 'manage');
      }
    });
  }

  // Quick toggle bindings
  [
    ['adm_quick_reg', 'registrationEnabled'],
    ['adm_quick_hide_signup', 'hideSignup'],
    ['adm_quick_maint', 'maintenanceMode'],
    ['adm_quick_transfers', 'transfersEnabled'],
  ].forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', async () => {
      if (!ensureAdminAuth()) { el.checked = Boolean(appConfig[key]); return; }
      await db.ref('hisaby_config/' + key).set(Boolean(el.checked));
      logAdminAudit('cfg_toggle', key + '=' + el.checked);
      showToast('ڕێکخستنەکە نوێکرایەوە', 'success');
    });
  });

  const admSaveAppCfgBtn = document.getElementById('adm_save_app_cfg_btn');
  if (admSaveAppCfgBtn) {
    admSaveAppCfgBtn.addEventListener('click', async () => {
      if (!ensureAdminAuth()) return;
      const annLinkRaw = (document.getElementById('adm_cfg_ann_link').value || '').trim();
      const updLinkRaw = (document.getElementById('adm_cfg_update_link').value || '').trim();
      const annLink = safeHttpUrl(annLinkRaw);
      const updLink = safeHttpUrl(updLinkRaw);
      if ((annLinkRaw && !annLink) || (updLinkRaw && !updLink)) {
        showToast('بەستەرەکان دەبێت بە https:// یان http:// دەستپێبکەن', 'error');
        return;
      }
      const nextCfg = {
        registrationEnabled: document.getElementById('adm_cfg_reg_enabled').checked,
        hideSignup: document.getElementById('adm_cfg_hide_signup').checked,
        maintenanceMode: document.getElementById('adm_cfg_maint_mode').checked,
        maintenanceMessage: document.getElementById('adm_cfg_maint_msg').value.trim(),
        announcementEnabled: document.getElementById('adm_cfg_ann_enabled').checked,
        announcementTitle: document.getElementById('adm_cfg_ann_title').value.trim(),
        announcementText: document.getElementById('adm_cfg_ann_text').value.trim(),
        announcementLink: annLink,
        transfersEnabled: document.getElementById('adm_cfg_transfers_enabled').checked,
        minTransferIqd: Math.max(0, Math.round(parseMoney(document.getElementById('adm_cfg_min_transfer').value))),
        maxTransferIqd: Math.max(0, Math.round(parseMoney(document.getElementById('adm_cfg_max_transfer').value))),
        welcomeBonusIqd: Math.min(100000, Math.max(0, Math.round(parseMoney(document.getElementById('adm_cfg_welcome_bonus').value)))),
        defaultUsdRate: Math.max(1000, Math.round(parseMoney(document.getElementById('adm_cfg_usd_rate').value)) || 168600),
        minVersion: document.getElementById('adm_cfg_min_version').value.trim(),
        updateMessage: document.getElementById('adm_cfg_update_msg').value.trim(),
        updateLink: updLink,
        updatedAt: Date.now(),
      };
      admSaveAppCfgBtn.disabled = true;
      try {
        await db.ref('hisaby_config').set(nextCfg);
        logAdminAudit('cfg_save_all', '10 controls updated');
        showToast('هەموو ١٠ کۆنترۆڵەکەی ئەپ پاشەکەوتکران', 'success');
      } catch (err) {
        showToast((err && err.message) || 'کێشە لە پاشەکەوتکردن', 'error');
      } finally {
        admSaveAppCfgBtn.disabled = false;
      }
    });
  }

  const admBcSendBtn = document.getElementById('adm_bc_send_btn');
  if (admBcSendBtn) {
    admBcSendBtn.addEventListener('click', async () => {
      if (!ensureAdminAuth()) return;
      const title = document.getElementById('adm_bc_title').value.trim();
      const body = document.getElementById('adm_bc_body').value.trim();
      const rawLink = document.getElementById('adm_bc_link').value.trim();
      const safeLink = safeHttpUrl(rawLink);
      if (!title) {
        showToast('سەردێڕی ئاگاداری بنووسە', 'error');
        return;
      }
      if (rawLink && !safeLink) {
        showToast('بەستەر دەبێت بە https:// یان http:// دەستپێبکات', 'error');
        return;
      }
      const id = 'bc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
      await db.ref('hisaby_broadcasts/' + id).set({
        id,
        type: 'alert',
        title,
        body,
        link: safeLink,
        createdBy: ADMIN_EMAIL,
        createdAt: Date.now(),
      });
      document.getElementById('adm_bc_title').value = '';
      document.getElementById('adm_bc_body').value = '';
      document.getElementById('adm_bc_link').value = '';
      logAdminAudit('broadcast_send', title);
      showToast('ئاگاداری گشتی نێردرا بۆ هەموو یوزەران', 'success');
    });
  }

  let payoutConfirmArmed = false;
  let payoutConfirmTimer = null;
  function resetPayoutConfirmBtn() {
    payoutConfirmArmed = false;
    if (payoutConfirmTimer) { clearTimeout(payoutConfirmTimer); payoutConfirmTimer = null; }
    const b = document.getElementById('adm_payout_send_btn');
    if (b) {
      b.textContent = 'ناردنی پارەی کۆمپانیا';
      b.classList.remove('is-armed');
    }
  }

  const admPayoutSingleSel = document.getElementById('adm_payout_single_user');
  if (admPayoutSingleSel) admPayoutSingleSel.addEventListener('change', () => { resetPayoutConfirmBtn(); updateAdminPayoutPreview(); });

  const admPayoutSendBtn = document.getElementById('adm_payout_send_btn');
  if (admPayoutSendBtn) {
    admPayoutSendBtn.addEventListener('click', async () => {
      if (!ensureAdminAuth()) return;
      const targets = getPayoutTargetUsers();
      const amt = Math.round(parseMoney(document.getElementById('adm_payout_amount').value));
      const note = document.getElementById('adm_payout_note').value.trim();
      const link = document.getElementById('adm_payout_link').value.trim();
      if (!targets.length || amt <= 0) {
        showToast('وەرگر و بڕی پارە دیاری بکە', 'error');
        return;
      }
      if (!payoutConfirmArmed) {
        payoutConfirmArmed = true;
        admPayoutSendBtn.textContent =
          'دووبارە کلیک بکە بۆ پشتڕاستکردنەوە (' +
          targets.length +
          ' × ' +
          formatIqd(amt) +
          ')';
        admPayoutSendBtn.classList.add('is-armed');
        payoutConfirmTimer = setTimeout(resetPayoutConfirmBtn, 6000);
        return;
      }
      resetPayoutConfirmBtn();
      admPayoutSendBtn.disabled = true;
      admPayoutSendBtn.textContent = 'خەریکی ناردنە...';
      try {
        await sendCompanyPayoutToUsers(targets, amt, note, link);
        document.getElementById('adm_payout_amount').value = '';
        document.getElementById('adm_payout_note').value = '';
        document.getElementById('adm_payout_link').value = '';
        updateAdminPayoutPreview();
        showToast('پارەی کۆمپانیا بە سەرکەوتوویی نێردرا بۆ ' + targets.length + ' یوزەر', 'success');
      } catch (err) {
        showToast((err && err.message) || 'هەڵە لە ناردنی پارە', 'error');
      } finally {
        admPayoutSendBtn.disabled = false;
        admPayoutSendBtn.textContent = 'ناردنی پارەی کۆمپانیا';
      }
    });
  }

  if (usdRateInput) {
    usdRateInput.addEventListener('input', () => {
      usdRateInput.dataset.userEdited = '1';
    });
  }

  // Track notification listener & global config lifecycle
  auth.onAuthStateChanged((user) => {
    startAppConfigListener();
    if (user) {
      attachNotificationListeners(user.uid);
    } else {
      detachNotificationListeners();
      personalNotifs = [];
      updateNotifBadge();
      if (adminUsersRef) { adminUsersRef.off(); adminUsersRef = null; }
      if (adminPayoutsRef) { adminPayoutsRef.off(); adminPayoutsRef = null; }
    }
  });

  // Boot helpers
  try {
    const savedLang = localStorage.getItem(LS_LANG_KEY);
    applyLanguage(savedLang || 'ckb');
  } catch (_) {
    applyLanguage('ckb');
  }
  startAppConfigListener();
  syncTransferCodeUi();
  initLedCoveLighting();
  initPwaInstall();
  registerServiceWorker();
})();
