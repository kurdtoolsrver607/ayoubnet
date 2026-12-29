/* ==========================================================================
   Hisabat Pro (ayoubi.site/hisaby/)
   Mirrors kurdtoolserver.github.io/jzdanm behavior & Firebase RTDB schema
   (`andam/{uid}`, `casher/{key}`) on project `hisabat-5b935`.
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
  const btnAdd = document.getElementById('btn_add');
  const btnWithdraw = document.getElementById('btn_withdraw');
  const toastRoot = document.getElementById('toast_root');

  // State
  let currentUid = null;
  let correctPin = '';
  let pinLoaded = false;
  let transactionData = [];
  let currentOunce = 0;
  let lastOunce = 0;
  let currentSilverOunce = 0;
  let priceIntervalId = null;
  let activeAndamRef = null;
  let activeCasherRef = null;
  let isSaving = false;
  // Filter state: 'current' (1st to last day of current month), 'date' (selected month/range), 'all'
  let filterMode = 'current';

  // Restore last USD rate if available
  try {
    const savedRate = Number(localStorage.getItem(LS_USD_RATE));
    if (savedRate > 0) {
      usdRateInput.value = String(savedRate);
    }
  } catch (_) {}

  function showToast(message, type) {
    const el = document.createElement('div');
    el.className = 'toast-item' + (type ? ' ' + type : '');
    el.textContent = message;
    toastRoot.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  function stopPricePolling() {
    if (priceIntervalId !== null) {
      clearInterval(priceIntervalId);
      priceIntervalId = null;
    }
  }

  function startPricePolling() {
    stopPricePolling();
    fetchPrices();
    priceIntervalId = setInterval(fetchPrices, 10000);
  }

  function togglePriceMenu(forceState) {
    const willOpen =
      typeof forceState === 'boolean' ? forceState : !priceMenu.classList.contains('active');
    priceMenu.classList.toggle('active', willOpen);
    priceMenuToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  async function fetchPrices() {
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
      // Silent retry on next 10s tick; avoid spamming toasts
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

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function normalizeDigits(str) {
    return String(str == null ? '' : str)
      .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  }

  function parseItemDate(tarex) {
    const clean = normalizeDigits(tarex).trim();
    if (!clean) return null;

    // Match YYYY-MM-DD, YYYY/MM/DD, YYYY.MM.DD
    let m = clean.match(/(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);
    if (m) {
      const y = Number(m[1]);
      const mo = Number(m[2]);
      const d = Number(m[3]);
      if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
        return y + '-' + pad2(mo) + '-' + pad2(d);
      }
    }

    // Match DD/MM/YYYY, D/M/YY, DD-MM-YYYY (default en-GB / Sketchware format)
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
        const name = escapeHtml(item.name || '');
        const tarex = escapeHtml(item.tarex || '');
        const wasf = escapeHtml(item.wasf || '');
        const amt = (Number(item.para) || 0).toLocaleString();
        return `
          <article class="tx-card${isExpense ? ' is-expense' : ''}">
            <div class="tx-info">
              <h4 class="tx-name">${name}</h4>
              <p class="tx-date">${tarex}</p>
              ${wasf ? `<p class="tx-note">${wasf}</p>` : ''}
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
    const newestFirst = transactionData.slice().reverse();

    let rangeFrom = '';
    let rangeTo = '';
    let statusLabel = '';
    let canOfferShowAll = false;

    if (filterMode === 'current') {
      if (rawQuery.length > 0) {
        // Searching from the default view checks ALL history so older amounts/names/notes are immediately found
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

  function loadDashboard(uid) {
    detachDbListeners();

    activeAndamRef = db.ref('andam/' + uid);
    activeAndamRef.on(
      'value',
      (snap) => {
        const d = snap.val();
        if (d) {
          userNameEl.textContent = d.name || 'بەکارهێنەر';
          balanceEl.textContent = (Number(d.para) || 0).toLocaleString() + ' IQD';
        }
      },
      () => {
        showToast('کێشە لە خوێندنەوەی باڵانس هەیە', 'error');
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
        transactionData = list;
        applySearchFilter();
      },
      () => {
        showToast('کێشە لە خوێندنەوەی مامەڵەکان هەیە', 'error');
      }
    );
  }

  async function saveRecord(type) {
    if (isSaving || !currentUid) return;
    const rawAmt = Number(inpAmt.value);
    const cli = inpCli.value.trim();
    const note = inpNote.value.trim();

    if (!Number.isFinite(rawAmt) || rawAmt <= 0) {
      showToast('تکایە بڕی پارەی دروست بنووسە', 'error');
      inpAmt.focus();
      return;
    }
    if (!cli) {
      showToast('تکایە ناوی کڕیار بنووسە', 'error');
      inpCli.focus();
      return;
    }

    isSaving = true;
    btnAdd.disabled = true;
    btnWithdraw.disabled = true;

    try {
      const now = new Date();
      const timeStr =
        now.toLocaleDateString('en-GB') +
        ' | ' +
        now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      const key = db.ref('casher').push().key;
      const amtStr = String(rawAmt);

      await db.ref('casher/' + key).set({
        name: cli,
        para: amtStr,
        wasf: note,
        tarex: timeStr,
        color: type,
        uid: currentUid,
        key: key,
      });

      await db.ref('andam/' + currentUid + '/para').transaction((curr) => {
        const currentVal = Number(curr) || 0;
        return type === 'مضاف' ? currentVal + rawAmt : currentVal - rawAmt;
      });

      inpAmt.value = '';
      inpCli.value = '';
      inpNote.value = '';
      showToast(type === 'مضاف' ? 'زیادکردن تۆمارکرا' : 'سەرفکردن تۆمارکرا', 'success');
    } catch (err) {
      showToast('تۆمارکردن سەرکەوتوو نەبوو', 'error');
    } finally {
      isSaving = false;
      btnAdd.disabled = false;
      btnWithdraw.disabled = false;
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
    if (input === String(correctPin)) {
      pinInput.value = '';
      showScreen(mainScreen);
      loadDashboard(currentUid);
      startPricePolling();
    } else {
      pinInput.value = '';
      pinInput.focus();
      showToast('کۆدی PIN هەڵەیە', 'error');
    }
  });

  pinLogoutBtn.addEventListener('click', () => auth.signOut());
  logoutBtn.addEventListener('click', () => auth.signOut());

  refreshPricesBtn.addEventListener('click', () => {
    fetchPrices();
  });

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
    if (e.key === 'Escape' && priceMenu.classList.contains('active')) {
      togglePriceMenu(false);
    }
  });

  copyTelegramBtn.addEventListener('click', copyPricesForTelegram);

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
    if (btn) {
      setFilterMode('all');
    }
  });

  btnAdd.addEventListener('click', () => saveRecord('مضاف'));
  btnWithdraw.addEventListener('click', () => saveRecord('سحب'));

  // Auth State Observer
  auth.onAuthStateChanged((user) => {
    detachDbListeners();
    stopPricePolling();
    togglePriceMenu(false);

    if (user) {
      currentUid = user.uid;
      correctPin = '';
      pinLoaded = false;
      pinBtn.disabled = true;
      pinSubtitle.textContent = 'چاوەڕێی پشتڕاستکردنەوەی هەژمار...';
      showScreen(pinScreen);
      setTimeout(() => pinInput.focus(), 100);

      db.ref('andam/' + user.uid)
        .once('value')
        .then((snap) => {
          const val = snap.val();
          correctPin = val && val.PIN != null ? String(val.PIN) : '';
          pinLoaded = true;
          pinBtn.disabled = false;
          pinSubtitle.textContent = 'کۆدی PIN بنووسە بۆ کردنەوەی حسابات';
        })
        .catch(() => {
          pinLoaded = false;
          pinBtn.disabled = false;
          pinSubtitle.textContent = 'کێشە لە پەیوەندی لەگەڵ داتابەیس';
          showToast('کێشە لە پەیوەندی لەگەڵ داتابەیس', 'error');
        });
    } else {
      currentUid = null;
      correctPin = '';
      pinLoaded = false;
      transactionData = [];
      logPass.value = '';
      pinInput.value = '';
      showScreen(loginScreen);
    }
  });
})();
