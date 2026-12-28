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

  function renderList(data) {
    if (!data.length) {
      txListEl.innerHTML = '<div class="tx-empty">هیچ مامەڵەیەک نەدۆزرایەوە</div>';
      return;
    }

    txListEl.innerHTML = data
      .map((item) => {
        const isExpense = item.color === 'سحب';
        const name = escapeHtml(item.name || '');
        const tarex = escapeHtml(item.tarex || '');
        const wasf = escapeHtml(item.wasf || '');
        const amt = Number(item.para || 0).toLocaleString();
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
    const q = searchBox.value.trim().toLowerCase();
    const newestFirst = transactionData.slice().reverse();
    if (!q) {
      renderList(newestFirst);
      return;
    }
    const filtered = newestFirst.filter((i) => {
      const name = String(i.name || '').toLowerCase();
      const wasf = String(i.wasf || '').toLowerCase();
      return name.includes(q) || wasf.includes(q);
    });
    renderList(filtered);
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
