/**
 * Vunnal Mudiyum (உன்னால் முடியும்) — Soft Usage Meter & Google Sheets Unlock Verification
 * ---------------------------------------------------------------------------------
 *  - Soft limits ONLY: never hard-locks core textbook Q&As or student revision.
 *  - Tracks active study time (visible + recently interacted) and heavy feature uses.
 *  - Global Payment ON/OFF switch is controlled via payment_config.json.
 *  - Manual Unlock Codes are verified strictly online via Google Sheets (UnlockCodes)
 *    and locked to the student's device (one-time redemption).
 *
 * Admin Console Helpers (press F12 → Console):
 *   VunnalUsageMeter.getStatus()                 // view today's counts & unlock state
 *   VunnalUsageMeter.debugSetUsage({ minutes: 35, ai: 5 }) // preview soft nudge
 *   VunnalUsageMeter.debugReset()                // reset meter & unlock state
 *
 * NOTE: Usage counts and unlocked state are cached locally in localStorage.
 */
(function (global) {
  'use strict';

  /* =========================================================================
     EASY ADMIN CONFIGURATION — edit limits & contact details here
     ========================================================================= */
  const CONFIG = {
    // Global ON/OFF switch is controlled by payment_config.json (edit that tiny file on GitHub anytime!).
    // This value is only the fallback before payment_config.json loads or if offline with no saved config.
    paymentsEnabled: false,
    remoteConfigUrl: 'payment_config.json',
    passName: 'SSLC Pro Exam Pass — Full Year',
    priceText: '₹99 (Ninety Nine Only)',
    qrImageUrl: 'images/upi_qr.jpg', // Exact uploaded payment QR image (offline-cached via sw.js)
    upiId: 'dharsanganesh90@oksbi',  // Non-phone UPI handle shown on QR
    upiPayeeName: 'DHARSAN GANESH',
    upiAid: 'uGICAgIDjg8LmPg',       // Exact GPay QR identifier embedded in images/upi_qr.jpg
    // Exact URI decoded from images/upi_qr.jpg (literal '@' and no am/cu/tn so personal @oksbi links are not blocked by UPI risk filters)
    upiExactUrl: 'upi://pay?pa=dharsanganesh90@oksbi&pn=DHARSAN%20GANESH&aid=uGICAgIDjg8LmPg',
    // Multiple payment QR options shown as tabs (GPay + PhonePe)
    qrOptions: [
      {
        id: 'gpay',
        label: 'GPay',
        imageUrl: 'images/upi_qr.jpg',
        downloadName: 'vunnal_mudiyum_gpay_qr.jpg',
        payeeName: 'DHARSAN GANESH',
        upiId: 'dharsanganesh90@oksbi',
        upiExactUrl: 'upi://pay?pa=dharsanganesh90@oksbi&pn=DHARSAN%20GANESH&aid=uGICAgIDjg8LmPg',
        hint: 'Scan to pay with GPay / PhonePe / Paytm / BHIM',
        saveNote: 'GPay/PhonePe/Paytm'
      },
      {
        id: 'phonepe',
        label: 'PhonePe',
        imageUrl: 'images/upi_qr_phonepe.jpg',
        downloadName: 'vunnal_mudiyum_phonepe_qr.jpg',
        payeeName: 'DARSHAN G',
        upiId: '',
        upiExactUrl: '',
        hint: 'Scan & pay using PhonePe App (or any UPI App)',
        saveNote: 'PhonePe'
      }
    ],
    upiAmount: '99',
    supportEmail: 'simplealwaysrwin@gmail.com', // Email-only contact (no phone / WhatsApp shown)

    // Show usage meter & soft reminder ONLY after this percentage of any free limit is used
    showMeterThresholdPct: 90,

    // Soft daily thresholds — friendly reminder appears at 90%+ (never hard-locks!)
    limits: {
      dailyMinutes: 30,       // Active study minutes today
      dailyAi: 5,             // AI Teacher opens/questions today
      dailyMock: 2,           // Mock Tests started today
      dailyCaseStudy: 3,      // Case Study modals opened today
      dailyAudio: 4,          // Continuous audio playlists started today
      dailyTotalActions: 15   // Combined heavy feature uses today
    },

    snoozeMinutes: 20,        // "Continue Free for Now" hides nudges for 20 minutes
    idleTimeoutMs: 120000,    // Pause active timer after 2 min of no user interaction
    maxDaysRetained: 60,

    // Google Sheets Apps Script Web App URL for one-time, device-locked unlock code verification
    unlockVerifyUrl: 'https://script.google.com/macros/s/AKfycbxYLSY8Clg6CJjgCJ_ukhgT85b8Qe6_JkQ9UyFxN7uN3oDyUTAwRwsiFwcokX_v-xK2/exec'
  };

  const STORAGE_KEY = 'vm_usage_meter_v1';
  const REMOTE_CFG_KEY = 'vm_remote_payments_cfg';
  const DEVICE_ID_KEY = 'vm_device_id_v1';

  function getDeviceId() {
    try {
      let id = localStorage.getItem(DEVICE_ID_KEY);
      if (id && id.length >= 8) return id;
      let rand = '';
      if (global.crypto && typeof global.crypto.getRandomValues === 'function') {
        const bytes = new Uint8Array(6);
        global.crypto.getRandomValues(bytes);
        rand = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      } else {
        rand = Math.random().toString(36).slice(2, 10).toUpperCase() + Date.now().toString(36).slice(-4).toUpperCase();
      }
      id = 'VM-' + rand;
      localStorage.setItem(DEVICE_ID_KEY, id);
      return id;
    } catch (e) {
      return 'VM-' + Date.now().toString(36).toUpperCase();
    }
  }

  function applyRemotePaymentConfig(data, persist) {
    if (!data || typeof data !== 'object') return;
    if (typeof data.paymentsEnabled === 'boolean') {
      CONFIG.paymentsEnabled = data.paymentsEnabled;
    }
    if (data.upiAmount != null && /^\d+(?:\.\d{1,2})?$/.test(String(data.upiAmount).trim())) {
      CONFIG.upiAmount = String(data.upiAmount).trim().replace(/\.00$/, '');
    }
    if (persist) {
      try {
        localStorage.setItem(REMOTE_CFG_KEY, JSON.stringify({
          paymentsEnabled: CONFIG.paymentsEnabled,
          upiAmount: CONFIG.upiAmount,
          fetchedAt: Date.now()
        }));
      } catch (e) {}
    }
    wasMeterVisible = shouldShowMeter();
    refreshExternalBadges();
    if (!CONFIG.paymentsEnabled && nudgeOpen) {
      nudgeOpen = false;
      const n = document.getElementById('vmUsageNudge');
      if (n) n.classList.remove('open');
    }
    const modal = document.getElementById('vmUsageModal');
    if (modal && modal.classList.contains('open')) {
      renderModalContent('', '');
    }
  }

  function loadCachedRemotePaymentConfig() {
    try {
      const cached = JSON.parse(localStorage.getItem(REMOTE_CFG_KEY) || 'null');
      if (cached && typeof cached.paymentsEnabled === 'boolean') {
        CONFIG.paymentsEnabled = cached.paymentsEnabled;
        if (cached.upiAmount != null && /^\d+(?:\.\d{1,2})?$/.test(String(cached.upiAmount).trim())) {
          CONFIG.upiAmount = String(cached.upiAmount).trim().replace(/\.00$/, '');
        }
      }
    } catch (e) {}
  }

  function syncRemotePaymentConfig() {
    if (!CONFIG.remoteConfigUrl || typeof fetch !== 'function') return;
    if (!global.location || !/^https?:$/i.test(global.location.protocol)) return;
    fetch(CONFIG.remoteConfigUrl, { cache: 'no-store' })
      .then((res) => (res && res.ok ? res.json() : null))
      .then((data) => { if (data) applyRemotePaymentConfig(data, true); })
      .catch(() => {});
  }

  loadCachedRemotePaymentConfig();

  function normalizeCode(raw) {
    return String(raw || '').toUpperCase().replace(/[\s\-_]/g, '').trim();
  }

  /* =========================================================================
     LocalStorage State Helpers
     ========================================================================= */
  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function emptyDay() {
    return { minutes: 0, ai: 0, mock: 0, cs: 0, audio: 0, grammar: 0 };
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (raw && typeof raw === 'object') {
        if (!raw.days || typeof raw.days !== 'object') raw.days = {};
        if (!raw.firstSeenDate) raw.firstSeenDate = todayKey();
        if (typeof raw.totalMinutes !== 'number') raw.totalMinutes = 0;
        if (typeof raw.snoozedUntil !== 'number') raw.snoozedUntil = 0;
        return raw;
      }
    } catch (e) {}
    return {
      firstSeenDate: todayKey(),
      totalMinutes: 0,
      snoozedUntil: 0,
      days: {},
      pro: null
    };
  }

  function pruneDays(st) {
    const keys = Object.keys(st.days || {}).sort();
    if (keys.length > CONFIG.maxDaysRetained) {
      keys.slice(0, keys.length - CONFIG.maxDaysRetained).forEach(k => delete st.days[k]);
    }
  }

  function saveState(st) {
    pruneDays(st);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (e) {}
  }

  function getToday(st) {
    const key = todayKey();
    if (!st.days[key]) st.days[key] = emptyDay();
    return st.days[key];
  }

  function totalActionsForDay(day) {
    return (day.ai || 0) + (day.mock || 0) + (day.cs || 0) + (day.audio || 0) + (day.grammar || 0);
  }

  function isProUnlocked(st) {
    const s = st || loadState();
    if (!s.pro || !s.pro.unlocked) return false;
    if (s.pro.expiresAt && Date.now() > s.pro.expiresAt) return false;
    return true;
  }

  function formatDate(ts) {
    if (!ts) return '—';
    try {
      return new Date(ts).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch (e) {
      return new Date(ts).toISOString().slice(0, 10);
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* =========================================================================
     Styles (Light + Dark Mode, Mobile-Friendly)
     ========================================================================= */
  function injectStyles() {
    if (document.getElementById('vmUsageMeterStyles')) return;
    const st = document.createElement('style');
    st.id = 'vmUsageMeterStyles';
    st.textContent = `
      .vm-um-overlay {
        position: fixed;
        inset: 0;
        z-index: 1350;
        background: rgba(2, 6, 23, 0.72);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      .vm-um-overlay.open { display: flex; }
      .vm-um-dialog {
        width: 100%;
        max-width: 520px;
        max-height: 92vh;
        background: var(--bg-card, #ffffff);
        color: var(--text-main, #0f172a);
        border-radius: 18px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
      }
      .vm-um-head {
        background: linear-gradient(135deg, #1e3a8a 0%, #0f766e 100%);
        color: #fff;
        padding: 15px 18px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
      }
      .vm-um-head.pro { background: linear-gradient(135deg, #065f46 0%, #15803d 100%); }
      .vm-um-close {
        background: rgba(255,255,255,0.2);
        border: 1px solid rgba(255,255,255,0.35);
        color: #fff;
        width: 32px; height: 32px; border-radius: 9px;
        font-size: 16px; font-weight: 800; cursor: pointer; flex-shrink: 0;
      }
      .vm-um-body { padding: 16px 18px 20px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 13px; }
      .vm-um-pill {
        display: inline-flex; align-items: center; gap: 5px;
        font-size: 11px; font-weight: 800;
        padding: 3px 9px; border-radius: 999px;
        background: rgba(255,255,255,0.2); color: #fff;
        margin-bottom: 5px;
      }
      .vm-um-stats {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
      }
      .vm-um-stat {
        background: var(--bg-page, #f8fafc);
        border: 1px solid var(--border, #e2e8f0);
        border-radius: 11px;
        padding: 9px 8px;
        text-align: center;
      }
      .vm-um-stat b { display: block; font-size: 17px; font-weight: 900; color: #1d4ed8; }
      body.dark .vm-um-stat b { color: #93c5fd; }
      .vm-um-stat span { font-size: 11px; font-weight: 700; color: var(--text-muted, #64748b); }
      .vm-um-bars { display: flex; flex-direction: column; gap: 9px; }
      .vm-um-bar-row { font-size: 12.5px; }
      .vm-um-bar-top { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 3px; }
      .vm-um-bar-track {
        height: 8px; border-radius: 999px; overflow: hidden;
        background: var(--border, #e2e8f0);
      }
      .vm-um-bar-fill { height: 100%; border-radius: 999px; transition: width 0.25s ease; }
      .vm-um-box {
        background: var(--bg-page, #f8fafc);
        border: 1.5px solid var(--border, #cbd5e1);
        border-radius: 13px;
        padding: 13px;
      }
      .vm-um-box.pro-box {
        background: #ecfdf5; border-color: #34d399; color: #064e3b;
      }
      body.dark .vm-um-box.pro-box { background: rgba(16,185,129,0.16); border-color: #34d399; color: #d1fae5; }
      .vm-um-code-row { display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
      .vm-um-input {
        flex: 1; min-width: 170px;
        padding: 10px 12px;
        border: 1.5px solid var(--border, #cbd5e1);
        border-radius: 10px;
        font-size: 14px; font-weight: 800; letter-spacing: 0.8px;
        text-transform: uppercase;
        background: var(--bg-card, #fff); color: var(--text-main, #0f172a);
        outline: none;
      }
      .vm-um-input:focus { border-color: #2563eb; }
      .vm-um-input::placeholder { text-transform: none; letter-spacing: normal; font-weight: 600; }
      .vm-um-btn {
        border: none; border-radius: 10px; padding: 10px 15px;
        font-size: 13px; font-weight: 800; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        text-decoration: none;
      }
      .vm-um-btn.primary { background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #fff; }
      .vm-um-btn.green { background: linear-gradient(135deg, #16a34a, #15803d); color: #fff; }
      .vm-um-btn.soft {
        background: var(--bg-page, #f1f5f9); color: var(--text-main, #1e293b);
        border: 1px solid var(--border, #cbd5e1);
      }
      .vm-um-msg { font-size: 12.5px; font-weight: 700; margin-top: 8px; min-height: 16px; }
      .vm-um-msg.ok { color: #15803d; }
      .vm-um-msg.err { color: #dc2626; }
      body.dark .vm-um-msg.ok { color: #6ee7b7; }
      body.dark .vm-um-msg.err { color: #fca5a5; }
      .vm-um-note {
        font-size: 11.5px; line-height: 1.5; color: var(--text-muted, #64748b);
        border-top: 1px dashed var(--border, #cbd5e1); padding-top: 9px;
      }
      .vm-um-nudge-card {
        background: #fffbeb;
        border: 1.5px solid #fcd34d;
        border-left: 5px solid #d97706;
        border-radius: 12px;
        padding: 11px 13px;
        color: #78350f;
        font-size: 13px;
        line-height: 1.55;
        font-weight: 600;
      }
      body.dark .vm-um-nudge-card {
        background: rgba(245,158,11,0.14);
        border-color: rgba(251,191,36,0.4);
        color: #fde68a;
      }
      .vm-um-qr-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        background: #ffffff;
        border: 1.5px solid #cbd5e1;
        border-radius: 12px;
        padding: 12px;
        margin-bottom: 10px;
      }
      .vm-um-qr-tabs {
        display: inline-flex;
        gap: 6px;
        background: #f1f5f9;
        border: 1px solid #cbd5e1;
        border-radius: 999px;
        padding: 3px;
        width: 100%;
        max-width: 280px;
      }
      .vm-um-qr-tab {
        flex: 1;
        border: none;
        background: transparent;
        color: #334155;
        font-size: 12px;
        font-weight: 800;
        padding: 6px 10px;
        border-radius: 999px;
        cursor: pointer;
        transition: background 0.18s ease, color 0.18s ease;
      }
      .vm-um-qr-tab.active {
        background: linear-gradient(135deg, #1d4ed8, #0f766e);
        color: #ffffff;
      }
      .vm-um-qr-tab.phonepe.active {
        background: linear-gradient(135deg, #5f259f, #7e22ce);
        color: #ffffff;
      }
      .vm-um-qr-payee {
        font-size: 12px;
        font-weight: 800;
        color: #0f172a;
        letter-spacing: 0.3px;
      }
      .vm-um-qr-img {
        width: 190px;
        max-width: 100%;
        height: auto;
        border-radius: 8px;
        border: 1px solid #e2e8f0;
        display: block;
      }
      .vm-um-qr-upi {
        font-size: 12px;
        font-weight: 800;
        color: #0f172a;
        background: #f1f5f9;
        padding: 4px 10px;
        border-radius: 8px;
        user-select: all;
      }
      .vm-um-price-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        background: linear-gradient(135deg, #059669, #047857);
        color: #ffffff;
        font-size: 12.5px;
        font-weight: 800;
        padding: 5px 12px;
        border-radius: 999px;
        text-align: center;
      }
      .vm-um-steps {
        margin: 0 0 10px 18px;
        padding: 0;
        font-size: 12.2px;
        line-height: 1.55;
        color: var(--text-main, #334155);
      }
      .vm-um-steps li { margin-bottom: 4px; }
    `;
    document.head.appendChild(st);
  }

  /* =========================================================================
     Tracking + Soft Limit Detection
     ========================================================================= */
  let lastActivityTs = Date.now();
  let nudgeOpen = false;
  let lastTriggerReason = '';
  let wasMeterVisible = false;

  function markActive() {
    lastActivityTs = Date.now();
  }

  function getUsageSummary(day) {
    const L = CONFIG.limits;
    const total = totalActionsForDay(day);
    const checks = [
      { key: 'minutes', val: day.minutes || 0, displayVal: Math.floor(day.minutes || 0), max: L.dailyMinutes, label: `Active Study Time (${Math.floor(day.minutes || 0)}/${L.dailyMinutes} min)` },
      { key: 'ai', val: day.ai || 0, displayVal: day.ai || 0, max: L.dailyAi, label: `AI Teacher (${day.ai || 0}/${L.dailyAi} uses today)` },
      { key: 'mock', val: day.mock || 0, displayVal: day.mock || 0, max: L.dailyMock, label: `Mock Tests (${day.mock || 0}/${L.dailyMock} today)` },
      { key: 'cs', val: day.cs || 0, displayVal: day.cs || 0, max: L.dailyCaseStudy, label: `Case Studies (${day.cs || 0}/${L.dailyCaseStudy} opens today)` },
      { key: 'audio', val: day.audio || 0, displayVal: day.audio || 0, max: L.dailyAudio, label: `Continuous Audio (${day.audio || 0}/${L.dailyAudio} plays today)` },
      { key: 'total', val: total, displayVal: total, max: L.dailyTotalActions, label: `Daily Power Features (${total}/${L.dailyTotalActions} actions)` }
    ].map(it => ({
      ...it,
      pct: it.max > 0 ? Math.round((it.val / it.max) * 100) : 0,
      exactPct: it.max > 0 ? (it.val / it.max) * 100 : 0
    }));
    checks.sort((a, b) => b.exactPct - a.exactPct);
    const top = checks[0] || { pct: 0, exactPct: 0, label: '' };
    return {
      checks,
      top,
      maxPct: top.exactPct,
      displayPct: Math.min(100, Math.round(top.exactPct))
    };
  }

  function shouldShowMeter(st) {
    const s = st || loadState();
    if (isProUnlocked(s)) return true;
    if (!CONFIG.paymentsEnabled) return false;
    const summary = getUsageSummary(getToday(s));
    return summary.maxPct >= (CONFIG.showMeterThresholdPct || 90);
  }

  function findTriggeredLimit(day) {
    const threshold = CONFIG.showMeterThresholdPct || 90;
    const summary = getUsageSummary(day);
    if (summary.maxPct < threshold) return null;
    return {
      reason: summary.top.label,
      pct: Math.round(summary.top.exactPct),
      reachedFull: summary.top.exactPct >= 100
    };
  }

  function maybeShowSoftNudge(trigger) {
    if (!CONFIG.paymentsEnabled) return;
    if (!trigger || !trigger.reason || nudgeOpen) return;
    const st = loadState();
    if (isProUnlocked(st)) return;
    if (Date.now() < (st.snoozedUntil || 0)) return;
    // Don't interrupt if full modal is already open
    const modal = document.getElementById('vmUsageModal');
    if (modal && modal.classList.contains('open')) return;
    lastTriggerReason = trigger.reason;
    openSoftNudge(trigger);
  }

  function track(kind, amount) {
    const delta = typeof amount === 'number' ? amount : 1;
    const st = loadState();
    const day = getToday(st);
    if (kind === 'minutes') {
      day.minutes = Math.round(((day.minutes || 0) + delta) * 10) / 10;
      st.totalMinutes = Math.round(((st.totalMinutes || 0) + delta) * 10) / 10;
    } else if (kind in day) {
      day[kind] = (day[kind] || 0) + delta;
    }
    saveState(st);
    const visibleNow = shouldShowMeter(st);
    if (visibleNow && !wasMeterVisible) {
      wasMeterVisible = true;
      refreshExternalBadges();
    }
    const trigger = findTriggeredLimit(day);
    if (trigger) maybeShowSoftNudge(trigger);
  }

  /* =========================================================================
     UI Builders: Soft Nudge Popup & Full Usage/Unlock Modal
     ========================================================================= */
  function buildBarsHtml(day) {
    const L = CONFIG.limits;
    const items = [
      { label: '⏱ Active Study Time', val: Math.floor(day.minutes || 0), max: L.dailyMinutes, unit: ' min' },
      { label: '🤖 AI Teacher Uses', val: day.ai || 0, max: L.dailyAi, unit: '' },
      { label: '🏆 Mock Tests', val: day.mock || 0, max: L.dailyMock, unit: '' },
      { label: '🧩 Case Studies Opened', val: day.cs || 0, max: L.dailyCaseStudy, unit: '' },
      { label: '🎧 Audio Playlists', val: day.audio || 0, max: L.dailyAudio, unit: '' },
      { label: '📝 Grammar Quizzes', val: day.grammar || 0, max: 0, unit: '' }
    ];
    return items.map(it => {
      const pct = it.max > 0 ? Math.min(100, Math.round((it.val / it.max) * 100)) : 0;
      const color = pct >= (CONFIG.showMeterThresholdPct || 90) ? '#d97706' : (pct >= 70 ? '#2563eb' : '#16a34a');
      return `
        <div class="vm-um-bar-row">
          <div class="vm-um-bar-top">
            <span>${it.label}</span>
            <span>${it.val}${it.unit}${it.max > 0 ? ` / ${it.max}${it.unit}` : ' today'}</span>
          </div>
          ${it.max > 0 ? `
            <div class="vm-um-bar-track">
              <div class="vm-um-bar-fill" style="width:${pct}%;background:${color};"></div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  function ensureNudgeOverlay() {
    let el = document.getElementById('vmUsageNudge');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'vmUsageNudge';
    el.className = 'vm-um-overlay';
    el.innerHTML = `<div class="vm-um-dialog" id="vmUsageNudgeCard"></div>`;
    el.addEventListener('click', (e) => { if (e.target === el) snoozeNudge(); });
    document.body.appendChild(el);
    return el;
  }

  function openSoftNudge(trigger) {
    if (!CONFIG.paymentsEnabled) return;
    injectStyles();
    const info = typeof trigger === 'string'
      ? { reason: trigger, pct: 100, reachedFull: true }
      : (trigger || { reason: '', pct: CONFIG.showMeterThresholdPct || 90, reachedFull: false });
    const st = loadState();
    const day = getToday(st);
    const el = ensureNudgeOverlay();
    nudgeOpen = true;
    const heading = info.reachedFull
      ? 'Great dedication today! 🎉'
      : `You've used ${Math.min(99, info.pct)}% of today's free limit`;
    const subline = info.reachedFull
      ? `You reached today's free soft limit: <b>${esc(info.reason)}</b>`
      : `Friendly heads-up — you crossed ${CONFIG.showMeterThresholdPct || 90}% use: <b>${esc(info.reason)}</b>`;
    document.getElementById('vmUsageNudgeCard').innerHTML = `
      <div class="vm-um-head">
        <div>
          <div class="vm-um-pill">⭐ Usage Alert (${Math.min(100, info.pct)}%) • Full Year Pass</div>
          <div style="font-size:18px;font-weight:800;line-height:1.25;">${heading}</div>
          <div style="font-size:12.5px;color:#e0f2fe;margin-top:3px;">${subline}</div>
        </div>
        <button type="button" class="vm-um-close" onclick="window.VunnalUsageMeter.snoozeNudge()" aria-label="Close">✕</button>
      </div>
      <div class="vm-um-body">
        <div class="vm-um-nudge-card">
          Core textbook Q&amp;As remain <b>FREE</b> for your revision! Pay <b>₹99 (Ninety Nine Only) for Full Year</b> to turn off daily reminders and unlock your pass, or continue free right now.<br>
          <span style="display:block;margin-top:5px;font-size:12px;">புத்தக வினா-விடைகள் எப்போதும் இலவசம்! முழு ஆண்டிற்கு <b>₹99 மட்டும்</b> செலுத்தி Unlock Code பெற்றுத் தடையின்றிப் பயன்படுத்தலாம்.</span>
        </div>
        <div class="vm-um-bars">${buildBarsHtml(day)}</div>
        ${buildQrHtml(true)}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;">
          <button type="button" class="vm-um-btn primary" style="flex:1;" onclick="window.VunnalUsageMeter.closeNudgeAndOpenModal()">🔑 ${CONFIG.qrImageUrl ? 'Pay ₹99 / Enter Unlock Code' : 'Enter Unlock Code'}</button>
          <button type="button" class="vm-um-btn soft" style="flex:1;" onclick="window.VunnalUsageMeter.snoozeNudge()">Continue Free (${CONFIG.snoozeMinutes} min)</button>
        </div>
      </div>
    `;
    el.classList.add('open');
  }

  function snoozeNudge() {
    const st = loadState();
    st.snoozedUntil = Date.now() + (CONFIG.snoozeMinutes * 60 * 1000);
    saveState(st);
    nudgeOpen = false;
    const el = document.getElementById('vmUsageNudge');
    if (el) el.classList.remove('open');
  }

  function closeNudgeAndOpenModal() {
    nudgeOpen = false;
    const el = document.getElementById('vmUsageNudge');
    if (el) el.classList.remove('open');
    openModal();
  }

  function ensureModal() {
    let el = document.getElementById('vmUsageModal');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'vmUsageModal';
    el.className = 'vm-um-overlay';
    el.innerHTML = `<div class="vm-um-dialog" id="vmUsageModalCard"></div>`;
    el.addEventListener('click', (e) => { if (e.target === el) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (el.classList.contains('open')) closeModal();
        const n = document.getElementById('vmUsageNudge');
        if (n && n.classList.contains('open')) snoozeNudge();
      }
    });
    document.body.appendChild(el);
    return el;
  }

  function buildUpiIntentUrl() {
    if (CONFIG.upiExactUrl) return CONFIG.upiExactUrl;
    if (!CONFIG.upiId) return '';
    // Keep literal '@' in pa and omit am/cu/tn for personal handles (@oksbi) so P2P risk checks do not reject it
    const aidPart = CONFIG.upiAid ? `&aid=${encodeURIComponent(CONFIG.upiAid)}` : '';
    return `upi://pay?pa=${CONFIG.upiId}&pn=${encodeURIComponent(CONFIG.upiPayeeName || '')}${aidPart}`;
  }

  function copyUpiId(btn) {
    const id = CONFIG.upiId || '';
    if (!id) return;
    const done = () => {
      if (!btn) return;
      const orig = btn.dataset.origLabel || btn.textContent;
      btn.dataset.origLabel = orig;
      btn.textContent = '✅ Copied!';
      setTimeout(() => { btn.textContent = orig; }, 2000);
    };
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = id;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) {
        if (typeof global.prompt === 'function') global.prompt('Copy UPI ID:', id);
      }
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(id).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  let activeQrOptionId = 'gpay';

  function getQrOptions() {
    if (Array.isArray(CONFIG.qrOptions) && CONFIG.qrOptions.length) {
      return CONFIG.qrOptions.filter(opt => opt && opt.imageUrl);
    }
    if (!CONFIG.qrImageUrl) return [];
    return [{
      id: 'gpay',
      label: 'GPay',
      imageUrl: CONFIG.qrImageUrl,
      downloadName: 'vunnal_mudiyum_upi_qr.jpg',
      payeeName: CONFIG.upiPayeeName || '',
      upiId: CONFIG.upiId || '',
      upiExactUrl: CONFIG.upiExactUrl || '',
      hint: 'Scan to pay with GPay / PhonePe / Paytm / BHIM',
      saveNote: 'GPay/PhonePe/Paytm'
    }];
  }

  function getActiveQrOption() {
    const opts = getQrOptions();
    if (!opts.length) return null;
    return opts.find(o => o.id === activeQrOptionId) || opts[0];
  }

  function buildQrInnerHtml(compact) {
    const opts = getQrOptions();
    const opt = getActiveQrOption();
    if (!opt) return '';
    const w = compact ? '170px' : '220px';
    const tabsHtml = opts.length > 1 ? `
      <div class="vm-um-qr-tabs" role="tablist" aria-label="Payment QR Options">
        ${opts.map(o => `
          <button type="button" role="tab" aria-selected="${o.id === opt.id ? 'true' : 'false'}"
            class="vm-um-qr-tab ${esc(o.id)} ${o.id === opt.id ? 'active' : ''}"
            onclick="window.VunnalUsageMeter.selectQrOption('${esc(o.id)}')">${esc(o.label)}</button>
        `).join('')}
      </div>
    ` : '';
    return `
      <div class="vm-um-price-badge">Pay ₹${esc(CONFIG.upiAmount || '99')}.00 (Ninety Nine Only) • Full Year</div>
      ${tabsHtml}
      <img src="${esc(opt.imageUrl)}" alt="${esc(opt.label)} QR Code — ${esc(opt.payeeName)}" class="vm-um-qr-img" style="width:${w};" onerror="this.style.display='none';">
      ${opt.payeeName ? `<div class="vm-um-qr-payee">${esc(opt.label)} • ${esc(opt.payeeName)}</div>` : ''}
      <div style="font-size:11.5px;font-weight:700;color:#475569;text-align:center;">${esc(opt.hint || 'Scan to pay with GPay / PhonePe / Paytm / BHIM')}</div>
      ${opt.upiId ? `<div class="vm-um-qr-upi">UPI ID: ${esc(opt.upiId)}</div>` : ''}
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
        ${opt.upiId ? `<button type="button" class="vm-um-btn soft" style="padding:6px 11px;font-size:11.5px;" onclick="window.VunnalUsageMeter.copyUpiId(this)">📋 Copy UPI ID</button>` : ''}
        <a class="vm-um-btn soft" style="padding:6px 11px;font-size:11.5px;" href="${esc(opt.imageUrl)}" download="${esc(opt.downloadName || 'vunnal_mudiyum_upi_qr.jpg')}">⬇️ Save ${esc(opt.label)} QR</a>
      </div>
      <div style="font-size:10.8px;line-height:1.45;color:#64748b;text-align:center;">Same phone? Tap <b>Save ${esc(opt.label)} QR</b> → open ${esc(opt.saveNote || opt.label)} → <b>Scan from Gallery</b>${opt.upiId ? ' (or paste UPI ID)' : ''} and pay <b>₹${esc(CONFIG.upiAmount || '99')}.00</b>.</div>
    `;
  }

  function buildQrHtml(compact) {
    if (!CONFIG.paymentsEnabled || !getQrOptions().length) return '';
    return `<div class="vm-um-qr-wrap" data-vm-qr-compact="${compact ? '1' : '0'}">${buildQrInnerHtml(compact)}</div>`;
  }

  function selectQrOption(id) {
    const opts = getQrOptions();
    if (!opts.some(o => o.id === id)) return;
    activeQrOptionId = id;
    document.querySelectorAll('.vm-um-qr-wrap').forEach(el => {
      const compact = el.getAttribute('data-vm-qr-compact') === '1';
      el.innerHTML = buildQrInnerHtml(compact);
    });
  }

  function buildContactHtml() {
    if (!CONFIG.paymentsEnabled) return '';
    const parts = [];
    const upiUrl = buildUpiIntentUrl();
    if (upiUrl) {
      parts.push(`<a class="vm-um-btn green" href="${upiUrl}">💸 Open GPay / UPI App (Enter ₹${esc(CONFIG.upiAmount || '99')}.00)</a>`);
    }
    const mailSub = encodeURIComponent('Vunnal Mudiyum — Request Full Year Unlock Code (₹99 Paid)');
    const mailBody = encodeURIComponent(`Hello Sir,\n\nI have paid ₹${CONFIG.upiAmount || '99'} for the Full Year Pass and would like my Unlock Code.\n\nName:\nUTR / Transaction ID:\nDate & Amount Paid: ₹${CONFIG.upiAmount || '99'} (Full Year Pass)\n(Please attach the payment screenshot if available.)`);
    parts.push(`<a class="vm-um-btn soft" href="mailto:${esc(CONFIG.supportEmail)}?subject=${mailSub}&body=${mailBody}">✉️ Email for Unlock Code (${esc(CONFIG.supportEmail)})</a>`);
    return parts.join('');
  }

  function renderModalContent(flashMsg, flashType) {
    const st = loadState();
    const day = getToday(st);
    const unlocked = isProUnlocked(st);
    const daysActive = Object.keys(st.days || {}).length || 1;
    const totalToday = totalActionsForDay(day);
    const subline = unlocked
      ? `${esc(CONFIG.passName)}`
      : (CONFIG.paymentsEnabled
          ? `${esc(CONFIG.passName)}${CONFIG.priceText ? ' • ' + esc(CONFIG.priceText) : ''}`
          : 'Free Access • Payments Temporarily Paused');

    document.getElementById('vmUsageModalCard').innerHTML = `
      <div class="vm-um-head ${unlocked ? 'pro' : ''}">
        <div>
          <div class="vm-um-pill">${unlocked ? '✅ PRO UNLOCKED' : '⭐ FREE PLAN'}</div>
          <div style="font-size:18px;font-weight:800;line-height:1.25;">Usage Meter &amp; Manual Unlock</div>
          <div style="font-size:12px;color:rgba(255,255,255,0.9);margin-top:3px;">${subline}</div>
        </div>
        <button type="button" class="vm-um-close" onclick="window.VunnalUsageMeter.closeModal()" aria-label="Close">✕</button>
      </div>
      <div class="vm-um-body">
        <div class="vm-um-stats">
          <div class="vm-um-stat"><b>${Math.floor(day.minutes || 0)}m</b><span>Today Active</span></div>
          <div class="vm-um-stat"><b>${totalToday}</b><span>Uses Today</span></div>
          <div class="vm-um-stat"><b>${daysActive}</b><span>Days Active</span></div>
        </div>

        <div class="vm-um-box">
          <div style="font-size:13px;font-weight:800;margin-bottom:8px;">📊 Today's Usage vs Soft Free Limit</div>
          <div class="vm-um-bars">${buildBarsHtml(day)}</div>
        </div>

        ${unlocked ? `
          <div class="vm-um-box pro-box">
            <div style="font-size:14.5px;font-weight:800;">🎉 Full Year Access Active!</div>
            <div style="font-size:12.5px;margin-top:4px;line-height:1.5;">
              <b>Pass:</b> ${esc(st.pro.label || CONFIG.passName)}<br>
              <b>Activated:</b> ${formatDate(st.pro.unlockedAt)}<br>
              <b>Valid until:</b> ${formatDate(st.pro.expiresAt)}
            </div>
            <div style="margin-top:10px;">
              <button type="button" class="vm-um-btn soft" style="padding:7px 12px;font-size:12px;" onclick="window.VunnalUsageMeter.removeUnlock()">Remove Code on This Device</button>
            </div>
          </div>
        ` : `
          <div class="vm-um-box">
            <div style="font-size:13.5px;font-weight:800;">🔑 Enter Manual Unlock Code</div>
            <div style="font-size:12px;color:var(--text-muted,#64748b);margin-top:2px;">Enter the unlock code sent to you after payment confirmation (spaces/dashes optional).</div>
            <div class="vm-um-code-row">
              <input type="text" id="vmUnlockInput" class="vm-um-input" placeholder="Enter your unlock code" autocomplete="off"
                onkeydown="if(event.key==='Enter') window.VunnalUsageMeter.submitCode()">
              <button type="button" id="vmUnlockBtn" class="vm-um-btn primary" onclick="window.VunnalUsageMeter.submitCode()">Unlock</button>
            </div>
            <div id="vmUnlockMsg" class="vm-um-msg ${flashType || ''}">${esc(flashMsg || '')}</div>
          </div>

          ${CONFIG.paymentsEnabled ? `
          <div class="vm-um-box">
            <div style="font-size:13px;font-weight:800;margin-bottom:8px;">📲 Pay ₹99 (Ninety Nine Only) for Full Year &amp; Get Unlock Code</div>
            ${buildQrHtml(false)}
            <ol class="vm-um-steps">
              <li><b>Scan &amp; Pay ₹99.00 (Ninety Nine Only) for Full Year:</b> ${getQrOptions().length ? 'Choose GPay or PhonePe above, scan or save the QR code (or copy the GPay UPI ID)' : 'Pay using our UPI option or contact us by email for QR details'} and pay <b>₹99.00</b> with PhonePe / GPay / Paytm / BHIM.</li>
              <li><b>Share Payment Proof by Email:</b> Add your <b>Email ID</b> in the payment note (optional), or email your <b>UTR / Transaction ID</b> &amp; screenshot to <b>${esc(CONFIG.supportEmail)}</b>.</li>
              <li><b>Receive &amp; Enter Code:</b> We will send your Unlock Code by email (and in the PhonePe/GPay message too, where supported). No phone or WhatsApp number needed!</li>
            </ol>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">${buildContactHtml()}</div>
          </div>
          ` : `
          <div class="vm-um-box">
            <div style="font-size:13px;font-weight:800;margin-bottom:4px;">ℹ️ Payments Temporarily Paused</div>
            <div style="font-size:12.2px;line-height:1.5;color:var(--text-muted,#64748b);">Online payment and QR code are temporarily hidden while we finalize the payment method. Core textbook Q&amp;As and study features remain free.</div>
          </div>
          `}
        `}

        <div class="vm-um-note">
          ℹ️ <b>Note:</b> Core textbook Q&amp;As are never locked. Usage is tracked locally in this browser, and unlock codes are verified online and locked to this device. Total active study recorded: <b>${Math.floor(st.totalMinutes || 0)} min</b>.
        </div>
      </div>
    `;
  }

  function openModal() {
    injectStyles();
    const el = ensureModal();
    renderModalContent('', '');
    el.classList.add('open');
  }

  function closeModal() {
    const el = document.getElementById('vmUsageModal');
    if (el) el.classList.remove('open');
  }

  function activateProPass(label, days, successMsg) {
    const st = loadState();
    const now = Date.now();
    const validDays = (days && Number(days) > 0) ? Number(days) : 365;
    st.pro = {
      unlocked: true,
      label: label || CONFIG.passName,
      unlockedAt: now,
      expiresAt: now + (validDays * 86400 * 1000),
      source: 'sheet'
    };
    st.snoozedUntil = 0;
    saveState(st);
    wasMeterVisible = shouldShowMeter(st);
    renderModalContent(successMsg || 'Unlocked successfully! Thank you for supporting Vunnal Mudiyum.', 'ok');
    refreshExternalBadges();
    if (typeof global.showToast === 'function') {
      try { global.showToast(`✅ ${st.pro.label} activated!`); } catch (e) {}
    }
  }

  let verifyInFlight = false;

  async function submitCode() {
    if (verifyInFlight) return;
    const inp = document.getElementById('vmUnlockInput');
    const btn = document.getElementById('vmUnlockBtn');
    const msgEl = document.getElementById('vmUnlockMsg');
    if (!inp) return;
    const norm = normalizeCode(inp.value);
    if (!norm) {
      if (msgEl) { msgEl.className = 'vm-um-msg err'; msgEl.textContent = 'Please enter an unlock code first.'; }
      return;
    }

    // Verify strictly online against Google Sheets UnlockCodes Web App (one-time, device-locked)
    if (!CONFIG.unlockVerifyUrl) {
      if (msgEl) { msgEl.className = 'vm-um-msg err'; msgEl.textContent = 'Verification service is not configured.'; }
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      if (msgEl) { msgEl.className = 'vm-um-msg err'; msgEl.textContent = 'Internet connection is required to verify your unlock code. Please connect and try again.'; }
      return;
    }

    verifyInFlight = true;
    inp.disabled = true;
    if (btn) { btn.disabled = true; btn.textContent = 'Checking...'; }
    if (msgEl) { msgEl.className = 'vm-um-msg'; msgEl.textContent = '⏳ Verifying unlock code...'; }

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 15000) : null;
    try {
      const url = `${CONFIG.unlockVerifyUrl}?code=${encodeURIComponent(norm)}&deviceId=${encodeURIComponent(getDeviceId())}`;
      const res = await fetch(url, {
        method: 'GET',
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (data && data.ok === true) {
        const msg = data.reusedOnSameDevice
          ? 'Code re-activated on this device! Thank you for supporting Vunnal Mudiyum.'
          : 'Unlocked successfully! Thank you for supporting Vunnal Mudiyum.';
        activateProPass(data.label || CONFIG.passName, data.days || 365, msg);
        return;
      }
      if (msgEl) {
        msgEl.className = 'vm-um-msg err';
        msgEl.textContent = (data && data.error) ? data.error : 'Invalid code. Please check spelling or request a valid code.';
      }
    } catch (e) {
      if (msgEl) {
        msgEl.className = 'vm-um-msg err';
        msgEl.textContent = 'Could not reach verification server. Please check your internet connection and try again.';
      }
    } finally {
      if (timer) clearTimeout(timer);
      verifyInFlight = false;
      const curInp = document.getElementById('vmUnlockInput');
      const curBtn = document.getElementById('vmUnlockBtn');
      if (curInp) curInp.disabled = false;
      if (curBtn) { curBtn.disabled = false; curBtn.textContent = 'Unlock'; }
    }
  }

  function removeUnlock() {
    const st = loadState();
    st.pro = null;
    saveState(st);
    wasMeterVisible = shouldShowMeter(st);
    renderModalContent('Unlock code removed from this device.', '');
    refreshExternalBadges();
  }

  function refreshExternalBadges() {
    const badge = document.getElementById('vmSettingsPlanBadge');
    if (badge) {
      badge.textContent = isProUnlocked() ? 'Unlocked' : '90%+ Used';
    }
    if (global.DashboardUI && typeof global.DashboardUI.renderSidebar === 'function') {
      try { global.DashboardUI.renderSidebar(); } catch (e) {}
    }
  }

  /* =========================================================================
     Safe Non-Destructive Function Hooks & Active Timer
     ========================================================================= */
  function wrapGlobal(name, kind) {
    const fn = global[name];
    if (typeof fn !== 'function' || fn.__vmMeterWrapped) return;
    const wrapped = function () {
      try { markActive(); track(kind, 1); } catch (e) {}
      return fn.apply(this, arguments);
    };
    wrapped.__vmMeterWrapped = true;
    global[name] = wrapped;
  }

  function installHooks() {
    wrapGlobal('openSamacheerCaseStudies', 'cs');
    wrapGlobal('openMockTestModal', 'mock');
    wrapGlobal('openAITeacherModal', 'ai');
    wrapGlobal('openAITeacherMode', 'ai');
    wrapGlobal('openAITeacherForQuestion', 'ai');

    if (global.continuousAudioPlayer && typeof global.continuousAudioPlayer.startPlaylist === 'function' && !global.continuousAudioPlayer.startPlaylist.__vmMeterWrapped) {
      const orig = global.continuousAudioPlayer.startPlaylist;
      const wrapped = function () {
        try { markActive(); track('audio', 1); } catch (e) {}
        return orig.apply(this, arguments);
      };
      wrapped.__vmMeterWrapped = true;
      global.continuousAudioPlayer.startPlaylist = wrapped;
    }

    if (global.EnglishGrammarUI && typeof global.EnglishGrammarUI.checkAnswers === 'function' && !global.EnglishGrammarUI.checkAnswers.__vmMeterWrapped) {
      const orig = global.EnglishGrammarUI.checkAnswers;
      const wrapped = function () {
        try { markActive(); track('grammar', 1); } catch (e) {}
        return orig.apply(this, arguments);
      };
      wrapped.__vmMeterWrapped = true;
      global.EnglishGrammarUI.checkAnswers = wrapped;
    }
  }

  function startTimer() {
    if (global.__vmUsageTimerStarted) return;
    global.__vmUsageTimerStarted = true;
    ['click', 'keydown', 'scroll', 'touchstart'].forEach(evt => {
      document.addEventListener(evt, markActive, { passive: true });
    });
    setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if ((Date.now() - lastActivityTs) > CONFIG.idleTimeoutMs) return;
      track('minutes', 0.5);
    }, 30000);
  }

  function checkUnlockHash() {
    try {
      const h = (global.location && global.location.hash ? global.location.hash : '').toLowerCase();
      if (h === '#unlock' || h === '#pay') {
        openModal();
      }
    } catch (e) {}
  }

  function boot() {
    wasMeterVisible = shouldShowMeter();
    installHooks();
    startTimer();
    syncRemotePaymentConfig();
    checkUnlockHash();
    global.addEventListener('hashchange', checkUnlockHash);
    setTimeout(installHooks, 800);
  }

  installHooks();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* =========================================================================
     Public API (UI + Admin Helpers)
     ========================================================================= */
  global.VunnalUsageMeter = {
    openModal,
    closeModal,
    snoozeNudge,
    closeNudgeAndOpenModal,
    submitCode,
    removeUnlock,
    copyUpiId,
    selectQrOption,
    reloadRemoteConfig: syncRemotePaymentConfig,
    isProUnlocked: () => isProUnlocked(),
    isPaymentsEnabled: () => !!CONFIG.paymentsEnabled,
    shouldShowMeter: () => shouldShowMeter(),
    getUsagePercent: () => getUsageSummary(getToday(loadState())).displayPct,
    getPlanLabel: () => (isProUnlocked() ? 'PRO' : 'FREE'),
    getStatus: () => {
      const st = loadState();
      const day = getToday(st);
      const summary = getUsageSummary(day);
      return {
        date: todayKey(),
        unlocked: isProUnlocked(st),
        shouldShowMeter: shouldShowMeter(st),
        maxUsagePct: summary.displayPct,
        thresholdPct: CONFIG.showMeterThresholdPct || 90,
        pro: st.pro || null,
        today: { ...day, totalActions: totalActionsForDay(day) },
        limits: { ...CONFIG.limits },
        daysActive: Object.keys(st.days || {}).length,
        totalMinutes: st.totalMinutes || 0,
        snoozedUntil: st.snoozedUntil || 0
      };
    },
    debugSetUsage: (overrides) => {
      const st = loadState();
      const day = getToday(st);
      const prevMin = day.minutes || 0;
      Object.assign(day, overrides || {});
      if (typeof day.minutes === 'number' && day.minutes > prevMin) {
        st.totalMinutes = Math.round(((st.totalMinutes || 0) + (day.minutes - prevMin)) * 10) / 10;
      }
      st.snoozedUntil = 0;
      saveState(st);
      wasMeterVisible = shouldShowMeter(st);
      refreshExternalBadges();
      const trigger = findTriggeredLimit(day);
      if (trigger) maybeShowSoftNudge(trigger);
      return global.VunnalUsageMeter.getStatus();
    },
    debugReset: () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      wasMeterVisible = false;
      refreshExternalBadges();
      return global.VunnalUsageMeter.getStatus();
    }
  };
})(typeof window !== 'undefined' ? window : this);
