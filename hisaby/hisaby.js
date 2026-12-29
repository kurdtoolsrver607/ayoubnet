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
  const TESSERACT_CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';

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
  const m22Val = document.getElementById('m22_val');
  const m21Val = document.getElementById('m21_val');
  const m18Val = document.getElementById('m18_val');
  const msilverVal = document.getElementById('msilver_val');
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
  const toastRoot = document.getElementById('toast_root');

  // Receipt OCR Modal refs
  const receiptCameraInput = document.getElementById('receipt_camera_input');
  const receiptGalleryInput = document.getElementById('receipt_gallery_input');
  const receiptModal = document.getElementById('receipt_modal');
  const receiptModalClose = document.getElementById('receipt_modal_close');
  const ocrPickView = document.getElementById('ocr_pick_view');
  const ocrLoadingView = document.getElementById('ocr_loading_view');
  const ocrResultView = document.getElementById('ocr_result_view');
  const ocrOpenCameraBtn = document.getElementById('ocr_open_camera_btn');
  const ocrOpenGalleryBtn = document.getElementById('ocr_open_gallery_btn');
  const ocrPreviewImg = document.getElementById('ocr_preview_img');
  const ocrProgressFill = document.getElementById('ocr_progress_fill');
  const ocrProgressText = document.getElementById('ocr_progress_text');
  const ocrCurrencyWarn = document.getElementById('ocr_currency_warn');
  const ocrStoreInput = document.getElementById('ocr_store_input');
  const ocrTotalInput = document.getElementById('ocr_total_input');
  const ocrItemsInput = document.getElementById('ocr_items_input');
  const ocrRawText = document.getElementById('ocr_raw_text');
  const ocrFillOnlyBtn = document.getElementById('ocr_fill_only_btn');
  const ocrSaveExpenseBtn = document.getElementById('ocr_save_expense_btn');
  const ocrRescanBtn = document.getElementById('ocr_rescan_btn');

  // iOS Install Guide refs
  const iosInstallModal = document.getElementById('ios_install_modal');
  const iosModalClose = document.getElementById('ios_modal_close');
  const iosModalOk = document.getElementById('ios_modal_ok');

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
  let activeAndamRef = null;
  let activeCasherRef = null;
  let isSaving = false;
  let isSyncing = false;
  let filterMode = 'current'; // 'current' | 'date' | 'all'
  let deferredInstallPrompt = null;
  let tesseractLoadPromise = null;
  let isScanning = false;

  // Restore last USD rate
  try {
    const savedRate = Number(localStorage.getItem(LS_USD_RATE));
    if (savedRate > 0) {
      usdRateInput.value = String(savedRate);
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
    target.classList.remove('hidden');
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
  }

  function startPolling() {
    stopPolling();
    if (navigator.onLine) {
      fetchPrices();
      syncOfflineQueue();
    }
    priceIntervalId = setInterval(() => {
      if (navigator.onLine) fetchPrices();
    }, 10000);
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

  function updateBalanceDisplay() {
    balanceEl.textContent = Math.round(getEffectiveBalance()).toLocaleString() + ' IQD';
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
      showToast(syncedCount + ' مامەڵەی ئۆفڵاین نێردرایە Firebase ✓', 'success');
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

  async function fetchPrices() {
    if (!navigator.onLine) return;
    refreshPricesBtn.classList.add('spinning');
    try {
      const [gRes, sRes] = await Promise.all([
        fetch('https://api.gold-api.com/price/XAU'),
        fetch('https://api.gold-api.com/price/XAG'),
      ]);
      if (!gRes.ok || !sRes.ok) throw new Error('price_fetch_failed');
      const gData = await gRes.json();
      const sData = await sRes.json();

      const nextGold = Number(gData.price);
      const nextSilver = Number(sData.price);
      if (!Number.isFinite(nextGold) || nextGold <= 0) return;

      lastOunce = currentOunce;
      currentOunce = nextGold;
      if (Number.isFinite(nextSilver) && nextSilver > 0) {
        currentSilverOunce = nextSilver;
      }

      calculateAllPrices();
      updateTrend();
    } catch (_) {
      // Silent retry on next tick
    } finally {
      setTimeout(() => refreshPricesBtn.classList.remove('spinning'), 350);
    }
  }

  function calculateAllPrices() {
    if (currentOunce === 0) return;
    const rawUsd = Number(usdRateInput.value);
    const usd = Number.isFinite(rawUsd) && rawUsd > 0 ? rawUsd : 150000;
    const usdFactor = usd / 100;

    const gBase = (currentOunce / 31.1035) * 4.8 * usdFactor;
    const m24 = gBase + 94000;
    const m22 = gBase * 0.916 + 84000;
    const m21 = gBase * 0.875 + 87000;
    const m18 = gBase * 0.75 + 84000;
    const mSilver = (currentSilverOunce / 31.1035) * 4.8 * usdFactor + 15000;

    topPriceDisplay.textContent = '$' + currentOunce.toFixed(2);
    menuOunce.textContent = '$' + currentOunce.toFixed(2);
    menuSilver.textContent = '$' + currentSilverOunce.toFixed(2);

    m24Val.textContent = Math.round(m24).toLocaleString() + ' IQD';
    m22Val.textContent = Math.round(m22).toLocaleString() + ' IQD';
    m21Val.textContent = Math.round(m21).toLocaleString() + ' IQD';
    m18Val.textContent = Math.round(m18).toLocaleString() + ' IQD';
    msilverVal.textContent = Math.round(mSilver).toLocaleString() + ' IQD';
  }

  function updateTrend() {
    if (currentOunce > lastOunce && lastOunce !== 0) {
      trendIcon.textContent = '▲';
      trendIcon.className = 'trend-icon trend-up';
    } else if (currentOunce < lastOunce && lastOunce !== 0) {
      trendIcon.textContent = '▼';
      trendIcon.className = 'trend-icon trend-down';
    }
  }

  async function copyPricesForTelegram() {
    const ounce = menuOunce.textContent;
    const silverOunce = menuSilver.textContent;
    const m24 = m24Val.textContent;
    const m22 = m22Val.textContent;
    const m21 = m21Val.textContent;
    const m18 = m18Val.textContent;
    const mSilver = msilverVal.textContent;

    const baghdadTime = new Date().toLocaleString('en-GB', {
      timeZone: 'Asia/Baghdad',
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
    });
    const baghdadDate = new Date().toLocaleDateString('en-GB', {
      timeZone: 'Asia/Baghdad',
    });

    const trend = currentOunce >= lastOunce ? '🟢 🔺' : '🔴 🔻';

    const text =
      `✨ **GOLD & SILVER | زێڕ و زیو** ✨\n` +
      `📊 **دواین گۆڕانکارییەکانی بازاڕ**\n\n` +
      `─── ─── ─── ─── ───\n` +
      `**🌍 【 بۆرسەی جیهانی 】**\n` +
      `🟡 ئۆنسەی زێڕ ⇛ \`${ounce}\` ${trend}\n` +
      `⚪️ ئۆنسەی زیو ⇛ \`${silverOunce}\` ${trend}\n\n` +
      `**🇮🇶 【 نرخـی زێڕی عێـراقی 】**\n` +
      `💰 مسقاڵی ٢٤ ⇛ \`${m24}\` 🟢\n` +
      `🔶 مسقاڵی ٢٢ ⇛ \`${m22}\` 🟢\n` +
      `⚜️ مسقاڵی ٢١ ⇛ \`${m21}\` 🟢\n` +
      `✨ مسقاڵی ١٨ ⇛ \`${m18}\` 🟢\n\n` +
      `**💿 【 نرخـی زیـوی خـاو 】**\n` +
      `🔘 مسقاڵی زیو ⇛ \`${mSilver}\` 🟢\n` +
      `─── ─── ─── ─── ───\n\n` +
      `⚡️ **نوێبوونەوەی خێرا بە چرکە**\n` +
      `📅 ${baghdadDate} | ⏰ ${baghdadTime}\n\n` +
      `📢 @zerwzew1`;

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
    const fmtAmt = (Number(item.para) || 0).toLocaleString().toLowerCase();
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
        const isPending = Boolean(item.pendingSync);
        const name = escapeHtml(item.name || '');
        const tarex = escapeHtml(item.tarex || '');
        const wasf = escapeHtml(item.wasf || '');
        const amt = (Number(item.para) || 0).toLocaleString();
        return `
          <article class="tx-card${isExpense ? ' is-expense' : ''}${isPending ? ' is-pending' : ''}">
            <div class="tx-info">
              <h4 class="tx-name">${name}</h4>
              <p class="tx-date">${tarex}</p>
              ${wasf ? `<p class="tx-note">${wasf}</p>` : ''}
              ${isPending ? '<span class="tx-pending-badge">چاوەڕێی ئینتەرنێت (Sync)</span>' : ''}
            </div>
            <div class="tx-amount">${amt}</div>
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
    txCountBadge.textContent = filtered.length.toLocaleString() + ' مامەڵە';
    sumAddVal.textContent = Math.round(totalAdd).toLocaleString();
    sumSubVal.textContent = Math.round(totalSub).toLocaleString();

    renderList(filtered, canOfferShowAll);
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
    updateBalanceDisplay();
    updateSyncBanner();
    applySearchFilter();

    // Live Firebase listeners
    activeAndamRef = db.ref('andam/' + uid);
    activeAndamRef.on(
      'value',
      (snap) => {
        const d = snap.val();
        if (d) {
          const name = d.name || 'بەکارهێنەر';
          serverBalance = Number(d.para) || 0;
          userNameEl.textContent = name;
          const pinHash =
            d.PIN != null ? hashPinSync(String(d.PIN), uid) : correctPinHash;
          correctPinHash = pinHash;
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

    activeCasherRef = db.ref('casher');
    activeCasherRef.on(
      'value',
      (snap) => {
        const list = [];
        snap.forEach((child) => {
          const val = child.val();
          if (val && val.uid === uid) {
            list.push(val);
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
    const rawAmt = Number(overrideFields ? overrideFields.amount : inpAmt.value);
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
        }
        showToast('بە ئۆفڵاین پاشەکەوتکرا — کە ئینتەرنێت هاتەوە خۆکارانە دەنێردرێت ✓', 'success');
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

      if (!overrideFields) {
        inpAmt.value = '';
        inpCli.value = '';
        inpNote.value = '';
      }
      showToast(type === 'مضاف' ? 'زیادکردن تۆمارکرا ✓' : 'سەرفکردن تۆمارکرا ✓', 'success');
      return true;
    } catch (_) {
      queueOfflineRecord(record);
      if (!overrideFields) {
        inpAmt.value = '';
        inpCli.value = '';
        inpNote.value = '';
      }
      showToast('ئینتەرنێت لاواز بوو — لە مۆبایل خەزنکرا و خۆکارانە Sync دەبێت', 'success');
      return true;
    } finally {
      isSaving = false;
      btnAdd.disabled = false;
      btnWithdraw.disabled = false;
    }
  }

  // ---------- Smart Receipt OCR (Arabic, Kurdish, English via Tesseract.js) ----------
  function showOcrView(view) {
    ocrPickView.classList.add('hidden');
    ocrLoadingView.classList.add('hidden');
    ocrResultView.classList.add('hidden');
    view.classList.remove('hidden');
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

  // Resize + grayscale + contrast boost improves thermal cashier receipt readability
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

    const maxW = 1500;
    const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);

    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    // Grayscale & mild contrast stretch
    let minL = 255;
    let maxL = 0;
    const grays = new Uint8Array(w * h);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      const g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
      grays[p] = g;
      if (g < minL) minL = g;
      if (g > maxL) maxL = g;
    }

    const span = Math.max(1, maxL - minL);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      let v = ((grays[p] - minL) / span) * 255;
      // Gently push light paper cleaner and dark ink crisper
      v = v > 175 ? 255 : Math.max(0, v * 0.92);
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
    }
    ctx.putImageData(imgData, 0, 0);

    return { previewUrl: dataUrl, processedCanvas: canvas };
  }

  function parseNumberToken(token) {
    if (!token) return null;
    let t = normalizeDigits(token)
      .replace(/[Oo]/g, '0')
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
    return num;
  }

  function extractLineAmounts(line) {
    const clean = normalizeDigits(line);
    const matches = clean.match(/\d[\d.,]{0,14}/g) || [];
    const results = [];
    for (const raw of matches) {
      // Skip barcodes, phone numbers (0750...), or pure 10+ digit IDs
      const digitsOnly = raw.replace(/[.,]/g, '');
      if (digitsOnly.length >= 10) continue;
      if (/^07\d{7,}$/.test(digitsOnly)) continue;
      const val = parseNumberToken(raw);
      if (val !== null) results.push(val);
    }
    return results;
  }

  function parseReceiptText(rawText) {
    const lines = String(rawText || '')
      .split(/\r?\n/)
      .map((l) => l.replace(/\s+/g, ' ').trim())
      .filter((l) => l.length > 0);

    const strongTotalRe =
      /(کۆی\s*گشتی|كۆی\s*گشتی|المجموع\s*الكلي|الاجمالي|الإجمالي|الصافي|المطلوب|مبلغ\s*الدفع|grand\s*total|net\s*total|amount\s*due|total\s*due|total\s*payable)/i;
    const generalTotalRe =
      /(\btotal\b|\bsum\b|\bpaid\b|\bamount\b|المجموع|مجموع|کۆ\b|كۆ\b|المدفوع|نقد|مبلغ)/i;
    const ignoreAsTotalRe =
      /(subtotal|sub-total|sub\s*total|tax|vat|discount|change|الباقي|باقی|خصم|داشکاندن|ضريبة|باج|تعداد|qty|items|عدد)/i;
    const metaNoiseRe =
      /(\b\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}\b|\b\d{4}[\/\-.]\d{1,2}[\/\-.]\d{1,2}\b|\b\d{1,2}:\d{2}\b|tel|phone|mobile|fax|whatsapp|instagram|facebook|receipt|invoice|فاتورة|پسوڵە|وەسڵ|بەروار|تاريخ|التاريخ|رقم|ژمارە|address|عنوان|ناونیشان|welcome|thank|شكرا|سوپاس|بەخێربێن)/i;

    const isUsd = /(\$|usd|dollar|دۆلار|دولار)/i.test(rawText);

    // 1. Guess Store / Shop Name from top header lines
    let storeName = '';
    for (let i = 0; i < Math.min(4, lines.length); i++) {
      const l = lines[i];
      if (metaNoiseRe.test(l) || generalTotalRe.test(l) || strongTotalRe.test(l)) continue;
      const letters = l.replace(/[\d\s.,:;*#\-_/\\|()]/g, '');
      if (letters.length >= 3) {
        storeName = l.slice(0, 60);
        break;
      }
    }

    // 2. Extract Grand Total
    let totalAmount = 0;
    let totalFoundByKeyword = false;

    for (let i = lines.length - 1; i >= 0; i--) {
      const l = lines[i];
      if (ignoreAsTotalRe.test(l)) continue;
      if (strongTotalRe.test(l)) {
        let nums = extractLineAmounts(l);
        if (!nums.length && i + 1 < lines.length) {
          nums = extractLineAmounts(lines[i + 1]);
        }
        if (nums.length) {
          totalAmount = Math.max(...nums);
          totalFoundByKeyword = true;
          break;
        }
      }
    }

    if (!totalFoundByKeyword) {
      for (let i = lines.length - 1; i >= 0; i--) {
        const l = lines[i];
        if (ignoreAsTotalRe.test(l)) continue;
        if (generalTotalRe.test(l)) {
          let nums = extractLineAmounts(l);
          if (!nums.length && i + 1 < lines.length) {
            nums = extractLineAmounts(lines[i + 1]);
          }
          if (nums.length) {
            totalAmount = Math.max(...nums);
            totalFoundByKeyword = true;
            break;
          }
        }
      }
    }

    // 3. Extract line items + prices
    const items = [];
    for (const l of lines) {
      if (strongTotalRe.test(l) || generalTotalRe.test(l) || ignoreAsTotalRe.test(l) || metaNoiseRe.test(l)) {
        continue;
      }
      const nums = extractLineAmounts(l);
      if (!nums.length) continue;

      const labelPart = l
        .replace(/(\d[\d.,]{0,14}\s*[*xX×]\s*\d[\d.,]{0,14})/g, ' ')
        .replace(/\d[\d.,]{0,14}/g, ' ')
        .replace(/[=$€£:|]/g, ' ')
        .replace(/\b(IQD|ID|USD|د\.?ع|دينار|دینار)\b/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      if (labelPart.length < 2) continue;
      const price = nums[nums.length - 1];
      if (!isUsd && price < 100 && nums.length > 1) continue;
      items.push({ name: labelPart, price });
    }

    // 4. Fallback total if keyword not found
    if (!totalAmount && items.length > 0) {
      totalAmount = items.reduce((sum, it) => sum + it.price, 0);
    } else if (!totalAmount) {
      const allNums = [];
      for (const l of lines) {
        if (metaNoiseRe.test(l)) continue;
        allNums.push(...extractLineAmounts(l));
      }
      if (allNums.length) {
        totalAmount = Math.max(...allNums);
      }
    }

    return {
      storeName,
      totalAmount: Math.round(totalAmount * 100) / 100,
      items,
      isUsd,
      rawText: lines.join('\n'),
    };
  }

  async function processReceiptFile(file) {
    if (!file || isScanning) return;
    isScanning = true;
    showOcrView(ocrLoadingView);
    ocrProgressFill.style.width = '8%';
    ocrProgressText.textContent = 'ئامادەکردنی وێنە...';

    try {
      const { previewUrl, processedCanvas } = await preprocessReceiptImage(file);
      ocrPreviewImg.src = previewUrl;
      ocrProgressFill.style.width = '20%';
      ocrProgressText.textContent = 'بارکردنی خوێنەری وەسڵ (عەرەبی • کوردی • English)...';

      const Tesseract = await loadTesseractScript();
      const result = await Tesseract.recognize(processedCanvas, 'ara+eng', {
        logger: (m) => {
          if (m && typeof m.progress === 'number') {
            const pct = Math.min(98, Math.max(20, Math.round(20 + m.progress * 78)));
            ocrProgressFill.style.width = pct + '%';
            if (m.status === 'recognizing text') {
              ocrProgressText.textContent = 'خوێندنەوەی تێکست و نرخەکان... ' + pct + '%';
            } else if (m.status === 'loading language traineddata') {
              ocrProgressText.textContent = 'داگرتنی زمانی عەرەبی/کوردی و ئینگلیزی... ' + pct + '%';
            } else {
              ocrProgressText.textContent = 'چاوەڕێ بە... ' + pct + '%';
            }
          }
        },
      });

      const rawText = (result && result.data && result.data.text) || '';
      const parsed = parseReceiptText(rawText);

      ocrStoreInput.value = parsed.storeName || inpCli.value.trim() || 'مەسرەف / وەسڵ';
      ocrTotalInput.value = parsed.totalAmount > 0 ? String(parsed.totalAmount) : '';

      const itemLines = parsed.items.map(
        (it) => '• ' + it.name + ': ' + Number(it.price).toLocaleString()
      );
      if (parsed.totalAmount > 0) {
        itemLines.push('کۆی گشتی: ' + Number(parsed.totalAmount).toLocaleString());
      }
      ocrItemsInput.value = itemLines.length ? itemLines.join('\n') : parsed.rawText.slice(0, 400);
      ocrRawText.textContent = parsed.rawText || '(دەق نەدۆزرایەوە)';

      if (parsed.isUsd) {
        ocrCurrencyWarn.textContent =
          'ئاگاداربە: ڕەنگە ئەم وەسڵە بە دۆلار ($) بێت؛ تکایە پێش تۆمارکردن بڕەکە بە دینار دڵنیابکەرەوە.';
        ocrCurrencyWarn.classList.remove('hidden');
      } else {
        ocrCurrencyWarn.classList.add('hidden');
      }

      ocrProgressFill.style.width = '100%';
      showOcrView(ocrResultView);
    } catch (err) {
      showOcrView(ocrPickView);
      if (!navigator.onLine) {
        showToast(
          'بۆ یەکەمجار پێویستە بە ئینتەرنێت وەسڵێک سکان بکەیت تاوەکو مۆدێلی زمانەکە خەزن بێت.',
          'error'
        );
      } else {
        showToast('خوێندنەوەی وەسڵ سەرکەوتوو نەبوو — تکایە وێنەیەکی ڕوونتر بگرە', 'error');
      }
    } finally {
      isScanning = false;
      receiptCameraInput.value = '';
      receiptGalleryInput.value = '';
    }
  }

  function applyOcrToForm() {
    const store = ocrStoreInput.value.trim();
    const total = ocrTotalInput.value.trim();
    const itemsText = ocrItemsInput.value
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .join(' | ');
    if (store) inpCli.value = store;
    if (total) inpAmt.value = total;
    if (itemsText) inpNote.value = itemsText;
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
      showToast('حسابی وەک ئەپ دامەزرا ✓', 'success');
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

  usdRateInput.addEventListener('input', () => {
    const val = Number(usdRateInput.value);
    if (Number.isFinite(val) && val > 0) {
      try {
        localStorage.setItem(LS_USD_RATE, String(val));
      } catch (_) {}
    }
    calculateAllPrices();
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
    const btn = e.target.closest('[data-action="show-all"]');
    if (btn) setFilterMode('all');
  });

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
  receiptCameraInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) processReceiptFile(file);
  });
  receiptGalleryInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) processReceiptFile(file);
  });

  ocrFillOnlyBtn.addEventListener('click', () => {
    applyOcrToForm();
    closeReceiptModal();
    showToast('زانیارییەکانی وەسڵ خرایە ناو فۆرم ✓', 'success');
  });

  ocrSaveExpenseBtn.addEventListener('click', async () => {
    const total = Number(ocrTotalInput.value);
    const store = ocrStoreInput.value.trim() || 'مەسرەف / وەسڵ';
    const note = ocrItemsInput.value
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .join(' | ');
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
    }
  });

  window.addEventListener('offline', () => {
    updateSyncBanner();
  });

  // ---------- Auth State Observer ----------
  auth.onAuthStateChanged((user) => {
    detachDbListeners();
    stopPolling();
    togglePriceMenu(false);

    if (user) {
      currentUid = user.uid;
      correctPinHash = '';
      pinLoaded = false;
      pinBtn.disabled = true;
      pinSubtitle.textContent = 'چاوەڕێی پشتڕاستکردنەوەی هەژمار...';
      showScreen(pinScreen);
      setTimeout(() => pinInput.focus(), 100);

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

      withTimeout(db.ref('andam/' + user.uid).once('value'), 4000)
        .then((snap) => {
          const val = snap.val();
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
      syncedTransactions = [];
      offlineQueue = [];
      logPass.value = '';
      pinInput.value = '';
      showScreen(loginScreen);
    }
  });

  // Boot PWA helpers
  initPwaInstall();
  registerServiceWorker();
})();
