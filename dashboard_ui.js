/* ============================================================================
   Vunnal Mudiyum (உன்னால் முடியும்) - Real-Feature Academic Dashboard Controller
   100% Real Class 10 App Capabilities (Zero Fake Peers / Zero Fake XP)
   ============================================================================ */
(function () {
  'use strict';

  const ACTIVITY_KEY = 'vm_activity_dates_v1';
  const PREF_MED_KEY = 'vm_pref_medium_v1';
  const THEME_KEY = 'vm_theme_v1';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function localDateKey(d) {
    const dt = d || new Date();
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getAppSubjects() {
    return (typeof APP_DATA !== 'undefined' && Array.isArray(APP_DATA.subjects)) ? APP_DATA.subjects : [];
  }

  function findSubjectById(id) {
    return getAppSubjects().find(s => s.id === id) || null;
  }

  function isEmSubject(s) {
    return Boolean(s && (s.id.endsWith('_em') || s.id === 'english'));
  }

  /* --------------------------------------------------------------------------
     Real On-Device Study Tracker (MasteryTracker + Activity Dates + Mock Scores)
     -------------------------------------------------------------------------- */
  const ProgressEngine = {
    loadActivityDates() {
      let arr = [];
      try {
        arr = JSON.parse(localStorage.getItem(ACTIVITY_KEY) || '[]');
        if (!Array.isArray(arr)) arr = [];
      } catch (e) { arr = []; }
      try {
        if (typeof MasteryTracker !== 'undefined') {
          const m = MasteryTracker.load();
          if (m.lastActiveDate && !arr.includes(m.lastActiveDate)) {
            arr.push(m.lastActiveDate);
          }
        }
      } catch (e) {}
      return Array.from(new Set(arr)).sort();
    },

    recordStudyActivity() {
      const today = localDateKey();
      const dates = this.loadActivityDates();
      if (!dates.includes(today)) {
        dates.push(today);
        try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(dates.slice(-180))); } catch (e) {}
      }
      if (typeof MasteryTracker !== 'undefined' && typeof MasteryTracker.touchStreak === 'function') {
        try { MasteryTracker.touchStreak(); } catch (e) {}
      }
    },

    getStreaks() {
      const dates = this.loadActivityDates();
      const set = new Set(dates);
      const today = localDateKey();
      let current = 0;
      const cursor = new Date();
      if (!set.has(today)) {
        cursor.setDate(cursor.getDate() - 1);
      }
      while (set.has(localDateKey(cursor))) {
        current++;
        cursor.setDate(cursor.getDate() - 1);
      }
      if (typeof MasteryTracker !== 'undefined') {
        const mtStreak = (MasteryTracker.load().streakDays || 0);
        if (mtStreak > current) current = mtStreak;
      }
      let maxStreak = current;
      let run = 0;
      let prevTime = null;
      dates.forEach(dStr => {
        const t = new Date(dStr + 'T00:00:00').getTime();
        if (prevTime !== null && Math.round((t - prevTime) / 86400000) === 1) {
          run++;
        } else {
          run = 1;
        }
        if (run > maxStreak) maxStreak = run;
        prevTime = t;
      });
      return { current, maxStreak, dates };
    },

    getQuizStats() {
      let correct = 0;
      let wrong = 0;
      let mastered = 0;
      let weak = 0;
      try {
        if (typeof MasteryTracker !== 'undefined') {
          const m = MasteryTracker.load();
          Object.values(m.questions || {}).forEach(r => {
            if (!r) return;
            correct += (r.correctCount || 0);
            wrong += (r.wrongCount || 0);
            if (r.mastered) mastered++;
            else if (r.wrongCount > 0) weak++;
          });
        }
      } catch (e) {}
      const totalAns = correct + wrong;
      const accuracy = totalAns > 0 ? Math.round((correct / totalAns) * 100) : 0;
      const overall = (typeof MasteryTracker !== 'undefined')
        ? MasteryTracker.getOverallSummary()
        : { readinessPct: 0, streakDays: 0, totalMastered: mastered, weakCount: weak, weakestLesson: null };
      return { correct, wrong, totalAns, accuracy, mastered, weak, overall };
    },

    getStudentProfile() {
      const name = (localStorage.getItem('vm_student_name') || '').trim();
      const school = (localStorage.getItem('vm_student_school') || '').trim();
      return { name, school };
    },

    saveStudentProfile(name, school) {
      try {
        localStorage.setItem('vm_student_name', (name || '').trim());
        localStorage.setItem('vm_student_school', (school || '').trim());
      } catch (e) {}
    },

    getDeviceMockScores() {
      const entries = [];
      const lessonLookup = {};
      getAppSubjects().forEach(s => {
        (s.lessons || []).forEach(l => {
          lessonLookup[l.id] = { subName: s.name, unit: l.unit || l.title, subId: s.id, lesId: l.id };
        });
      });
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('vm_leaderboard_')) {
            const lesId = k.replace('vm_leaderboard_', '');
            const meta = lessonLookup[lesId] || { subName: 'Unit Test', unit: lesId, subId: '', lesId };
            const list = JSON.parse(localStorage.getItem(k) || '[]');
            if (Array.isArray(list)) {
              list.forEach(item => {
                if (!item) return;
                entries.push({
                  lesId,
                  subId: meta.subId,
                  subName: meta.subName,
                  unit: meta.unit,
                  name: item.name || 'Student',
                  score: item.score || 0,
                  total: item.total || 0,
                  accuracy: item.accuracy || 0,
                  points: item.points || 0,
                  medal: item.medal || '🏅',
                  timeStr: item.timeStr || '',
                  date: item.date || ''
                });
              });
            }
          }
        }
      } catch (e) {}
      entries.sort((a, b) => (b.accuracy - a.accuracy) || (b.points - a.points));
      return entries;
    }
  };

  /* --------------------------------------------------------------------------
     Offline Vector SVG Artwork
     -------------------------------------------------------------------------- */
  const SVG = {
    bookSunLogo() {
      return `
        <svg class="vm-brand-logo-svg" viewBox="0 0 110 72" fill="none" aria-hidden="true">
          <path d="M55 28v-14M38 33l-9-11M72 33l9-11M27 44l-13-4M83 44l13-4" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M35 45a20 20 0 0 1 40 0" fill="#fde047" stroke="#ea580c" stroke-width="2.2"/>
          <path d="M16 42c15-5 29-2 39 7 10-9 24-12 39-7v21c-14-5-28-2-39 6-11-8-25-11-39-6V42z" fill="#fffbeb" stroke="#0284c7" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M55 49v20" stroke="#0284c7" stroke-width="2.2"/>
          <path d="M23 49c10-2 19 0 26 5M87 49c-10-2-19 0-26 5" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/>
        </svg>`;
    },

    tigerFace(size = 38) {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="15" cy="18" r="8" fill="#f59e0b" stroke="#78350f" stroke-width="2.4"/>
          <circle cx="15" cy="18" r="4" fill="#fde68a"/>
          <circle cx="49" cy="18" r="8" fill="#f59e0b" stroke="#78350f" stroke-width="2.4"/>
          <circle cx="49" cy="18" r="4" fill="#fde68a"/>
          <circle cx="32" cy="34" r="21" fill="#fbbf24" stroke="#78350f" stroke-width="2.5"/>
          <ellipse cx="32" cy="40" rx="11" ry="8" fill="#fffbeb"/>
          <path d="M28 14l4 6 4-6M14 31l5 2-4 3M50 31l-5 2 4 3" stroke="#78350f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="24" cy="30" r="2.6" fill="#1e293b"/>
          <circle cx="40" cy="30" r="2.6" fill="#1e293b"/>
          <circle cx="20" cy="36" r="3" fill="#fca5a5" opacity="0.8"/>
          <circle cx="44" cy="36" r="3" fill="#fca5a5" opacity="0.8"/>
          <polygon points="32,37 29,34 35,34" fill="#78350f"/>
          <path d="M28 40c2 2.5 6 2.5 8 0" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
        </svg>`;
    },

    tigerSidebar() {
      return `
        <svg width="92" height="84" viewBox="0 0 110 100" fill="none" aria-hidden="true">
          <rect x="60" y="54" width="18" height="24" rx="6" fill="#0284c7" stroke="#0f172a" stroke-width="2"/>
          <path d="M26 76c-8-2-12-8-10-14" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="48" cy="72" rx="18" ry="18" fill="#fbbf24" stroke="#78350f" stroke-width="2.3"/>
          <ellipse cx="48" cy="74" rx="10" ry="11" fill="#fffbeb"/>
          <rect x="35" y="84" width="10" height="10" rx="4" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
          <rect x="51" y="84" width="10" height="10" rx="4" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
          <circle cx="29" cy="22" r="7" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/>
          <circle cx="67" cy="22" r="7" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/>
          <circle cx="48" cy="36" r="20" fill="#fbbf24" stroke="#78350f" stroke-width="2.4"/>
          <ellipse cx="48" cy="42" rx="10" ry="7" fill="#fffbeb"/>
          <circle cx="41" cy="33" r="2.5" fill="#1e293b"/>
          <circle cx="55" cy="33" r="2.5" fill="#1e293b"/>
          <path d="M44 17l4 6 4-6M30 34l5 2-4 3M66 34l-5 2 4 3" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
          <polygon points="48,39 45,36 51,36" fill="#78350f"/>
          <path d="M44 43c2 2.5 6 2.5 8 0" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
        </svg>`;
    },

    chalkboardScene() {
      return `
        <svg width="176" height="114" viewBox="0 0 180 116" fill="none" aria-hidden="true">
          <rect x="48" y="8" width="124" height="78" rx="9" fill="#065f46" stroke="#92400e" stroke-width="5"/>
          <line x1="66" y1="70" x2="154" y2="70" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
          <line x1="110" y1="20" x2="110" y2="74" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
          <path d="M76 62 Q110 12 144 62" stroke="#fde047" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <text x="128" y="34" fill="#ffffff" font-size="11" font-weight="700" font-family="serif" font-style="italic">f(x)</text>
          <circle cx="110" cy="37" r="3" fill="#38bdf8"/>
          <line x1="56" y1="68" x2="88" y2="42" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="32" cy="78" r="14" fill="#fbbf24" stroke="#78350f" stroke-width="2.2"/>
          <circle cx="19" cy="40" r="6" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
          <circle cx="45" cy="40" r="6" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
          <circle cx="32" cy="52" r="16" fill="#fbbf24" stroke="#78350f" stroke-width="2.2"/>
          <ellipse cx="32" cy="57" rx="8" ry="5.5" fill="#fffbeb"/>
          <circle cx="27" cy="49" r="2.2" fill="#1e293b"/>
          <circle cx="37" cy="49" r="2.2" fill="#1e293b"/>
          <path d="M29 58c1.5 2 4.5 2 6 0" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
          <rect x="60" y="96" width="96" height="8" rx="4" fill="#92400e"/>
        </svg>`;
    },

    studentBadge(name) {
      const ch = (name || '').trim().charAt(0).toUpperCase();
      if (ch) {
        return `<span style="font-size:16px; font-weight:800; color:#b45309;">${esc(ch)}</span>`;
      }
      return `
        <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="32" fill="#dbeafe"/>
          <path d="M14 62c2-12 10-17 18-17s16 5 18 17" fill="#2563eb"/>
          <path d="M25 46l7 8 7-8" fill="#ffffff"/>
          <circle cx="32" cy="29" r="13" fill="#fed7aa"/>
          <path d="M19 28c0-9 6-15 13-15s13 6 13 15c-2-5-7-7-13-7s-11 2-13 7z" fill="#1e293b"/>
          <circle cx="27" cy="29" r="2" fill="#1e293b"/>
          <circle cx="37" cy="29" r="2" fill="#1e293b"/>
          <path d="M28 35c2 2.2 6 2.2 8 0" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
        </svg>`;
    },

    kpiIcon(kind) {
      if (kind === 'mastered') {
        return `<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><path d="M11 16.5l3.2 3.2 6.8-7" stroke="#15803d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      }
      if (kind === 'weak') {
        return `<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle cx="16" cy="16" r="5" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/><circle cx="16" cy="16" r="2" fill="#dc2626"/></svg>`;
      }
      if (kind === 'streak') {
        return `<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><path d="M17 4c2 5-3 7-3 11 0 2 1 3 3 4 1-3 3-4 4-6 3 3 4 7 2 11-2 4-7 5-10 4-5-2-7-8-4-14 2-4 5-7 8-10z" fill="#f97316" stroke="#c2410c" stroke-width="1.8"/><path d="M16 17c1 2-1 4-1 6 0 2 2 3 3 2 2-1 2-4 0-6z" fill="#fde047"/></svg>`;
      }
      return `<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><rect x="4" y="18" width="5" height="9" rx="2" fill="#60a5fa"/><rect x="13" y="12" width="5" height="15" rx="2" fill="#3b82f6"/><rect x="22" y="6" width="5" height="21" rx="2" fill="#1d4ed8"/></svg>`;
    },

    subjectArt(key) {
      if (key === 'tamil') {
        return `<svg width="62" height="54" viewBox="0 0 64 56" fill="none"><rect x="12" y="34" width="40" height="12" rx="4" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/><rect x="14" y="21" width="36" height="12" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/><rect x="16" y="8" width="32" height="12" rx="4" fill="#fbbf24" stroke="#78350f" stroke-width="2"/><path d="M22 14h20M20 27h24M18 40h28" stroke="#fffbeb" stroke-width="2" stroke-linecap="round"/></svg>`;
      }
      if (key === 'english') {
        return `<svg width="62" height="54" viewBox="0 0 64 56" fill="none"><rect x="14" y="8" width="32" height="40" rx="5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.2"/><rect x="18" y="13" width="24" height="15" rx="3" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.6"/><text x="30" y="25" text-anchor="middle" fill="#1e40af" font-size="13" font-weight="800" font-family="sans-serif">Aa</text><path d="M19 34h22M19 40h16" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/><path d="M47 18l7-7 3 3-7 7-4 1z" fill="#f59e0b" stroke="#78350f" stroke-width="1.6"/></svg>`;
      }
      if (key === 'maths') {
        return `<svg width="62" height="54" viewBox="0 0 64 56" fill="none"><path d="M32 10L17 46M32 10L47 46" stroke="#4c1d95" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="12" r="4.5" fill="#c4b5fd" stroke="#4c1d95" stroke-width="2.2"/><path d="M21 34a14 14 0 0 0 22 0" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round"/><circle cx="47" cy="46" r="2.2" fill="#dc2626"/></svg>`;
      }
      if (key === 'science') {
        return `<svg width="62" height="54" viewBox="0 0 64 56" fill="none"><path d="M26 8h12v10l12 22c2 4-1 8-5 8H19c-4 0-7-4-5-8l12-22V8z" fill="#ffffff" stroke="#047857" stroke-width="2.3" stroke-linejoin="round"/><path d="M20 34h24l5 8c1 2 0 4-3 4H18c-3 0-4-2-3-4l5-8z" fill="#fbbf24"/><circle cx="29" cy="39" r="2.5" fill="#fffbeb"/><circle cx="36" cy="36" r="2" fill="#fffbeb"/><rect x="23" y="6" width="18" height="4" rx="2" fill="#34d399" stroke="#047857" stroke-width="1.6"/></svg>`;
      }
      return `<svg width="62" height="54" viewBox="0 0 64 56" fill="none"><circle cx="32" cy="24" r="15" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2"/><path d="M24 16c4 0 5 4 9 4s5 5 2 8-8 2-9 6M39 14c3 3 4 7 2 10" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/><path d="M18 11a20 20 0 0 0 28 28" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/><path d="M32 39v9M22 48h20" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/></svg>`;
    },

    quizArt() {
      return `<svg width="82" height="68" viewBox="0 0 92 76" fill="none"><rect x="14" y="10" width="48" height="58" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/><rect x="20" y="20" width="11" height="11" rx="3" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/><path d="M22 26l3 3 5-6" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 25h20" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/><rect x="20" y="37" width="11" height="11" rx="3" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/><path d="M22 43l3 3 5-6" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 42h20" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/><rect x="20" y="54" width="11" height="8" rx="2" fill="#e2e8f0"/><path d="M36 58h14" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/><path d="M58 60l18-24 6 4-18 24-8 2z" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/></svg>`;
    },

    readinessDonut(pct, masteredShare, weakShare) {
      const r = 40;
      const circ = 2 * Math.PI * r;
      const mLen = Math.max(0, Math.min(circ, (masteredShare / 100) * circ));
      const wLen = Math.max(0, Math.min(circ - mLen, (weakShare / 100) * circ));
      const pText = Math.max(0, Math.min(100, pct));
      return `
        <svg width="108" height="108" viewBox="0 0 108 108" aria-label="Readiness ${pText}%">
          <circle cx="54" cy="54" r="${r}" fill="none" stroke="#f3ead8" stroke-width="14"/>
          ${wLen > 0 ? `<circle cx="54" cy="54" r="${r}" fill="none" stroke="#f59e0b" stroke-width="14"
            stroke-dasharray="${wLen} ${circ}" stroke-dashoffset="${-mLen}"
            transform="rotate(-90 54 54)" stroke-linecap="round"/>` : ''}
          ${mLen > 0 ? `<circle cx="54" cy="54" r="${r}" fill="none" stroke="#10b981" stroke-width="14"
            stroke-dasharray="${mLen} ${circ}" stroke-dashoffset="0"
            transform="rotate(-90 54 54)" stroke-linecap="round"/>` : ''}
          <text x="54" y="59" text-anchor="middle" fill="currentColor" font-size="20" font-weight="800">${pText}%</text>
        </svg>`;
    }
  };

  /* --------------------------------------------------------------------------
     Quick 5-Question Board Revision Modal (Feeds Straight Into MasteryTracker)
     -------------------------------------------------------------------------- */
  const DailyChallenge = {
    questions: [],
    idx: 0,
    score: 0,
    answered: false,

    ensureModal() {
      if (document.getElementById('dailyChallengeModal')) return;
      const el = document.createElement('div');
      el.id = 'dailyChallengeModal';
      el.className = 'modal-overlay';
      el.onclick = (e) => { if (e.target === el) this.close(); };
      el.innerHTML = `
        <div class="modal-content" onclick="event.stopPropagation()" style="max-width:580px; width:95%; border-radius:18px; overflow:hidden; background:var(--bg-card); border:2px solid #f59e0b; box-shadow:0 24px 48px rgba(0,0,0,0.28);">
          <div style="background:linear-gradient(135deg,#f59e0b,#ea580c); color:#fff; padding:14px 18px; display:flex; align-items:center; justify-content:space-between;">
            <div>
              <div style="font-size:11px; font-weight:800; letter-spacing:0.6px; opacity:0.95;">CLASS 10 QUICK REVISION • 5 MCQs</div>
              <h3 style="margin:2px 0 0 0; font-size:17px; font-weight:800; color:#fff;">Board Exam Quick Practice</h3>
            </div>
            <button type="button" onclick="window.DailyChallenge && DailyChallenge.close()" style="background:rgba(255,255,255,0.2); border:none; color:#fff; width:32px; height:32px; border-radius:50%; font-size:16px; cursor:pointer; font-weight:800;">✕</button>
          </div>
          <div id="dcBody" style="padding:18px; max-height:74vh; overflow-y:auto;"></div>
        </div>`;
      document.body.appendChild(el);
    },

    buildPool() {
      const med = DashboardUI.getMediumFilter();
      const subs = getAppSubjects().filter(s => {
        if (med === 'tm') return s.id === 'tamil' || s.id === 'english' || s.id.endsWith('_tm');
        if (med === 'em') return s.id === 'tamil' || s.id === 'english' || s.id.endsWith('_em');
        return true;
      });

      const weakEntries = (typeof MasteryTracker !== 'undefined')
        ? MasteryTracker.getWeakQuestionEntries('all')
        : [];
      const chosen = [];
      const seenIds = new Set();

      weakEntries.forEach(e => {
        if (chosen.length >= 5) return;
        const opts = (e.question && Array.isArray(e.question.options) && e.question.options.length >= 2) ? e.question.options : null;
        if (opts && !seenIds.has(e.question.id)) {
          seenIds.add(e.question.id);
          chosen.push({ q: e.question, lesson: e.lesson, subject: e.subject });
        }
      });

      const pool = [];
      subs.forEach(s => {
        (s.lessons || []).forEach(l => {
          if (typeof resolveLessonData === 'function') resolveLessonData(l);
          (l.questions || []).forEach(q => {
            if (q && Array.isArray(q.options) && q.options.length >= 2 && !seenIds.has(q.id)) {
              pool.push({ q, lesson: l, subject: s });
            }
          });
        });
      });

      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }

      for (const item of pool) {
        if (chosen.length >= 5) break;
        seenIds.add(item.q.id);
        chosen.push(item);
      }

      chosen.forEach(item => {
        const q = item.q;
        item.correctIdx = (typeof q.correctIdx === 'number')
          ? q.correctIdx
          : ((window.MockTestEngine && typeof MockTestEngine.determineCorrectOptionIndex === 'function')
            ? MockTestEngine.determineCorrectOptionIndex(q, q.options)
            : 0);
      });
      return chosen;
    },

    open() {
      this.ensureModal();
      this.questions = this.buildPool();
      this.idx = 0;
      this.score = 0;
      this.answered = false;
      const m = document.getElementById('dailyChallengeModal');
      if (m) m.classList.add('open');
      this.renderStep();
    },

    close() {
      const m = document.getElementById('dailyChallengeModal');
      if (m) m.classList.remove('open');
      DashboardUI.refreshIfHome();
    },

    renderStep() {
      const body = document.getElementById('dcBody');
      if (!body) return;
      if (!this.questions.length) {
        body.innerHTML = `<p style="font-weight:700; color:var(--vm-ink);">No quiz items loaded yet.</p>`;
        return;
      }
      if (this.idx >= this.questions.length) {
        this.renderSummary(body);
        return;
      }

      const item = this.questions[this.idx];
      const q = item.q;
      const isEm = isEmSubject(item.subject);
      const pct = Math.round((this.idx / this.questions.length) * 100);

      body.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <span style="font-size:12px; font-weight:800; color:#b45309; background:#fef3c7; padding:3px 10px; border-radius:999px;">
            ${esc(item.subject.name)} • ${esc(item.lesson.unit || '')}
          </span>
          <span style="font-size:12px; font-weight:800; color:var(--vm-ink-muted);">
            Question ${this.idx + 1} / ${this.questions.length}
          </span>
        </div>
        <div class="vm-progress-track" style="height:6px; margin-bottom:14px;">
          <div class="vm-progress-fill" style="width:${pct}%"></div>
        </div>
        <div style="font-size:15.5px; font-weight:800; color:var(--vm-ink); line-height:1.5; margin-bottom:14px;">
          ${q.q || ''}
        </div>
        <div id="dcOptions" style="display:flex; flex-direction:column; gap:8px;">
          ${q.options.map((opt, oIdx) => `
            <button type="button" class="coach-quiz-opt" data-idx="${oIdx}" onclick="window.DailyChallenge.answer(${oIdx})"
              style="text-align:left; padding:11px 14px; border-radius:12px; border:1.5px solid var(--vm-cream-border); background:var(--vm-cream-soft); color:var(--vm-ink); font-size:13.5px; font-weight:700; cursor:pointer;">
              ${opt}
            </button>`).join('')}
        </div>
        <div id="dcFeedback" style="display:none; margin-top:14px; padding:11px 14px; border-radius:12px; font-size:13px; line-height:1.5;"></div>
        <div id="dcNextWrap" style="display:none; margin-top:14px; text-align:right;">
          <button type="button" class="vm-btn-orange" onclick="window.DailyChallenge.next()">
            ${this.idx + 1 < this.questions.length ? (isEm ? 'Next Question ➔' : 'அடுத்த வினா ➔') : (isEm ? 'See Mastery Update ✓' : 'முடிவுகளைப் பார் ✓')}
          </button>
        </div>
      `;
    },

    answer(oIdx) {
      if (this.answered) return;
      const item = this.questions[this.idx];
      if (!item || !item.q) return;
      this.answered = true;
      const q = item.q;
      const correctIdx = typeof item.correctIdx === 'number' ? item.correctIdx : 0;
      const ok = oIdx === correctIdx;

      if (ok) this.score++;
      if (typeof MockTestEngine !== 'undefined' && MockTestEngine.playSound) {
        MockTestEngine.playSound(ok ? 'correct' : 'wrong');
      }
      if (typeof MasteryTracker !== 'undefined') {
        MasteryTracker.recordAnswer(q.id, ok, item.lesson.id, item.subject.id);
      }
      ProgressEngine.recordStudyActivity();

      const optsWrap = document.getElementById('dcOptions');
      if (optsWrap) {
        optsWrap.querySelectorAll('button').forEach((btn, i) => {
          btn.disabled = true;
          if (i === correctIdx) {
            btn.style.background = '#dcfce7';
            btn.style.borderColor = '#16a34a';
            btn.style.color = '#14532d';
          } else if (i === oIdx && !ok) {
            btn.style.background = '#fee2e2';
            btn.style.borderColor = '#dc2626';
            btn.style.color = '#7f1d1d';
          }
        });
      }

      const fb = document.getElementById('dcFeedback');
      if (fb) {
        fb.style.display = 'block';
        fb.style.background = ok ? '#f0fdf4' : '#fef2f2';
        fb.style.border = ok ? '1px solid #86efac' : '1px solid #fecaca';
        fb.style.color = ok ? '#166534' : '#991b1b';
        const ansNote = q.ans ? `<div style="margin-top:4px; color:#334155;">${q.ans}</div>` : '';
        fb.innerHTML = `<strong>${ok ? '✅ சரியான விடை! (Mastered)' : '❌ சரியான விடையைப் பாருங்கள் (Added to Weak-Area Practice)'}</strong>${ansNote}`;
      }
      const nw = document.getElementById('dcNextWrap');
      if (nw) nw.style.display = 'block';
    },

    next() {
      this.idx++;
      this.answered = false;
      this.renderStep();
    },

    renderSummary(body) {
      if (typeof MockTestEngine !== 'undefined' && MockTestEngine.playSound && this.score >= 3) {
        MockTestEngine.playSound('victory');
      }
      const pct = Math.round((this.score / this.questions.length) * 100);
      body.innerHTML = `
        <div style="text-align:center; padding:12px 6px;">
          <div style="font-size:46px; margin-bottom:6px;">${pct >= 80 ? '🏆' : '📘'}</div>
          <h3 style="font-size:21px; font-weight:800; color:var(--vm-ink); margin:0;">
            ${this.score} / ${this.questions.length} Correct (${pct}%)
          </h3>
          <p style="font-size:13px; color:var(--vm-ink-muted); margin-top:8px;">
            Your Mastery %, Weak Questions list, and Monthly Study Calendar have been updated on this device.
          </p>
          <div style="margin-top:16px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button type="button" class="vm-btn-orange" onclick="window.DailyChallenge.close()">Back to Dashboard</button>
          </div>
        </div>`;
    }
  };
  window.DailyChallenge = DailyChallenge;

  /* --------------------------------------------------------------------------
     Main Dashboard Shell & Router (Strictly Real Vunnal Mudiyum Features)
     -------------------------------------------------------------------------- */
  const DashboardUI = {
    ready: false,
    activeNav: 'dashboard', // dashboard, learn, tools, ai, exams, progress, account, settings
    learnTab: 'subjects',  // subjects | bookmarks
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),

    getMediumFilter() {
      try {
        const stored = localStorage.getItem(PREF_MED_KEY);
        if (stored === 'all' || stored === 'tm' || stored === 'em') return stored;
      } catch (e) {}
      return 'all';
    },

    setMediumFilter(m) {
      try { localStorage.setItem(PREF_MED_KEY, m); } catch (e) {}
      if (typeof window.__vmSetMediumFilterRaw === 'function') {
        window.__vmSetMediumFilterRaw(m);
      } else if (typeof setHomeMediumFilter === 'function') {
        setHomeMediumFilter(m);
      }
      if (this.activeNav === 'dashboard') {
        this.renderHome();
      } else {
        this.navigate(this.activeNav);
      }
    },

    syncDarkThemeOnBoot() {
      try {
        const t = localStorage.getItem(THEME_KEY);
        if (t === 'dark') document.body.classList.add('dark');
        else if (t === 'light') document.body.classList.remove('dark');
      } catch (e) {}
    },

    getBookmarks() {
      try {
        const arr = JSON.parse(localStorage.getItem('vm_bookmarks') || '[]');
        return Array.isArray(arr) ? arr : [];
      } catch (e) { return []; }
    },

    getNavItems() {
      const bmCount = this.getBookmarks().length;
      return {
        primary: [
          { id: 'dashboard', icon: '⊞', label: 'Dashboard' },
          { id: 'learn', icon: '📖', label: 'Learn & Saved', badge: bmCount > 0 ? `${bmCount}★` : '' },
          { id: 'grammar', icon: '📝', label: 'English Grammar', badge: 'NEW' },
          { id: 'tools', icon: '🗺️', label: 'Special Tools' },
          { id: 'ai', icon: '🤖', label: 'AI Teacher' },
          { id: 'exams', icon: '📄', label: 'Public Exams', badge: '2026' },
          { id: 'progress', icon: '📊', label: 'My Progress' }
        ],
        secondary: [
          { id: 'account', icon: '👤', label: 'Student Profile' },
          { id: 'settings', icon: '⚙️', label: 'Settings & Help' }
        ]
      };
    },

    buildShell() {
      if (document.getElementById('vmShell')) return;
      document.body.classList.add('vm-dash-enabled');
      this.syncDarkThemeOnBoot();

      const header = document.querySelector('body > header');
      const subNav = document.querySelector('body > .sub-nav');
      const mainEl = document.getElementById('appContainer');
      const footerEl = document.querySelector('body > footer');
      if (!mainEl) return;

      const shell = document.createElement('div');
      shell.id = 'vmShell';
      shell.className = 'vm-shell';

      const backdrop = document.createElement('div');
      backdrop.id = 'vmSidebarBackdrop';
      backdrop.className = 'vm-sidebar-backdrop';
      backdrop.onclick = () => this.toggleSidebar(false);

      const sidebar = document.createElement('aside');
      sidebar.id = 'vmSidebar';
      sidebar.className = 'vm-sidebar';

      const workspace = document.createElement('div');
      workspace.id = 'vmWorkspace';
      workspace.className = 'vm-workspace';

      mainEl.parentNode.insertBefore(shell, header || mainEl);
      shell.appendChild(backdrop);
      shell.appendChild(sidebar);
      shell.appendChild(workspace);

      if (header) workspace.appendChild(header);
      if (subNav) workspace.appendChild(subNav);
      workspace.appendChild(mainEl);
      if (footerEl) workspace.appendChild(footerEl);

      if (header) {
        const hc = header.querySelector('.header-content');
        const actions = header.querySelector('.header-actions');
        if (hc && actions) {
          const leftWrap = document.createElement('div');
          leftWrap.className = 'vm-header-left';
          leftWrap.innerHTML = `
            <button type="button" class="vm-mobile-menu-btn" onclick="window.DashboardUI.toggleSidebar()" aria-label="Menu">☰</button>
            <div class="vm-header-brand-mini" onclick="window.DashboardUI.navigate('dashboard')" title="உன்னால் முடியும் (Vunnal Mudiyum)">
              <img src="icon-192.png" onerror="if(this.src.indexOf('images/')===-1)this.src='images/icon-192.png'" alt="உன்னால் முடியும்" class="vm-header-mini-logo">
            </div>
            <div class="vm-header-title-wrap">
              <div class="vm-header-app-name" onclick="window.DashboardUI.navigate('dashboard')">உன்னால் முடியும் <span class="vm-header-app-en">(Vunnal Mudiyum)</span></div>
              <div class="vm-header-view-title" id="vmTopBarTitle">Dashboard</div>
            </div>
          `;
          hc.insertBefore(leftWrap, actions);

          const searchWrap = document.createElement('div');
          searchWrap.className = 'vm-header-search-wrap';
          searchWrap.innerHTML = `
            <span class="vm-header-search-icon" onclick="focusHomeSearch()">🔍</span>
            <input type="text" id="homeSearchInput" class="vm-header-search-input"
              placeholder="Search topic (e.g. maths em trigonometry, important qns)..."
              oninput="window.DashboardUI.onHeaderSearchInput(this.value)"
              onkeydown="if(event.key==='Enter'){window.DashboardUI.submitSearch(this.value); document.activeElement.blur();}"
              autocomplete="off">
            <div class="vm-header-search-actions">
              <button id="homeSearchClearBtn" type="button" onclick="window.DashboardUI.clearSearch()"
                style="display:none; background:rgba(0,0,0,0.1); border:none; border-radius:50%; width:24px; height:24px; align-items:center; justify-content:center; cursor:pointer; font-weight:800; color:var(--vm-ink); font-size:11px;"
                title="Clear">✕</button>
              <button id="homeVoiceSearchBtn" type="button" class="vm-header-voice-btn" onclick="window.DashboardUI.startVoiceSearch()"
                title="Voice Search (தமிழ் / English)" aria-label="Voice Search">🎙️</button>
              <button id="homeSearchGoBtn" type="button" class="vm-header-go-btn" onclick="window.DashboardUI.submitSearch()"
                title="Open Best Match">Go</button>
            </div>
          `;
          hc.insertBefore(searchWrap, actions);

          const curQ = (typeof window.__vmGetSearchQueryRaw === 'function') ? (window.__vmGetSearchQueryRaw() || '') : '';
          const hdrInp = searchWrap.querySelector('#homeSearchInput');
          const hdrClr = searchWrap.querySelector('#homeSearchClearBtn');
          if (hdrInp && curQ) hdrInp.value = curQ;
          if (hdrClr && curQ.trim()) hdrClr.style.display = 'flex';

          const profBtn = document.createElement('button');
          profBtn.type = 'button';
          profBtn.id = 'vmHeaderAvatarBtn';
          profBtn.className = 'vm-header-avatar-btn';
          profBtn.title = 'Student Profile';
          profBtn.onclick = () => this.navigate('account');
          actions.appendChild(profBtn);
        }
      }

      const mNav = document.createElement('nav');
      mNav.id = 'vmMobileNav';
      mNav.className = 'vm-mobile-nav';
      mNav.setAttribute('aria-label', 'Mobile Navigation');
      document.body.appendChild(mNav);

      this.renderSidebar();
      this.renderMobileNav();
      this.updateHeaderMeta();
    },

    toggleSidebar(forceOpen) {
      const sb = document.getElementById('vmSidebar');
      const bd = document.getElementById('vmSidebarBackdrop');
      if (!sb) return;
      const open = typeof forceOpen === 'boolean' ? forceOpen : !sb.classList.contains('open');
      sb.classList.toggle('open', open);
      if (bd) bd.classList.toggle('open', open);
    },

    renderSidebar() {
      const sb = document.getElementById('vmSidebar');
      if (!sb) return;
      const items = this.getNavItems();
      const renderBtns = (list) => list.map(it => `
        <button type="button" class="vm-nav-item ${this.activeNav === it.id ? 'active' : ''}" onclick="window.DashboardUI.navigate('${it.id}')">
          <span class="vm-nav-icon">${it.icon}</span>
          <span>${esc(it.label)}</span>
          ${it.badge ? `<span class="vm-nav-badge">${esc(it.badge)}</span>` : ''}
        </button>`).join('');

      sb.innerHTML = `
        <button type="button" class="vm-sidebar-close-btn" onclick="window.DashboardUI.toggleSidebar(false)" aria-label="Close">✕</button>
        <div class="vm-brand-card" onclick="window.DashboardUI.navigate('dashboard')">
          ${SVG.bookSunLogo()}
          <div class="vm-brand-ta">உன்னால் முடியும்</div>
          <div class="vm-brand-en">Vunnal Mudiyum</div>
          <div class="vm-brand-sub">10th Digital Guide</div>
          <div class="vm-class-pill">Class 10<small>TN Samacheer Kalvi</small></div>
        </div>
        <div class="vm-nav-group">${renderBtns(items.primary)}</div>
        <div class="vm-nav-divider"></div>
        <div class="vm-nav-group">${renderBtns(items.secondary)}</div>
        <div class="vm-sidebar-mascot">
          <div class="vm-mascot-bubble">உன்னால் முடியும்!<br>Learn · Practice · Succeed</div>
          ${SVG.tigerSidebar()}
        </div>
      `;
    },

    renderMobileNav() {
      const mn = document.getElementById('vmMobileNav');
      if (!mn) return;
      const tabs = [
        { id: 'dashboard', icon: '⊞', label: 'Home' },
        { id: 'learn', icon: '📖', label: 'Learn' },
        { id: 'tools', icon: '🗺️', label: 'Tools' },
        { id: 'exams', icon: '📄', label: 'Exams' },
        { id: 'ai', icon: '🤖', label: 'AI Tutor' }
      ];
      mn.innerHTML = tabs.map(t => `
        <button type="button" class="vm-mnav-btn ${this.activeNav === t.id ? 'active' : ''}" onclick="window.DashboardUI.navigate('${t.id}')">
          <span style="font-size:17px; line-height:1.1;">${t.icon}</span>
          <span>${esc(t.label)}</span>
        </button>`).join('');
    },

    updateHeaderMeta(customTitle) {
      const titles = {
        dashboard: 'Dashboard',
        learn: 'Learn & Saved',
        grammar: 'English Grammar',
        tools: 'Special Tools',
        ai: 'AI Teacher',
        exams: 'Public Exams',
        progress: 'My Progress',
        account: 'Student Profile',
        settings: 'Settings & Help'
      };
      const titleEl = document.getElementById('vmTopBarTitle');
      if (titleEl) titleEl.textContent = customTitle || titles[this.activeNav] || 'Dashboard';

      const prof = ProgressEngine.getStudentProfile();
      const avBtn = document.getElementById('vmHeaderAvatarBtn');
      if (avBtn) {
        avBtn.innerHTML = `
          <span class="vm-header-avatar-circle">${SVG.studentBadge(prof.name)}</span>
          <span class="vm-header-avatar-name">${esc(prof.name ? prof.name.split(' ')[0] : 'Profile')}</span>
        `;
      }
    },

    onHeaderSearchInput(val) {
      const q = (val || '');
      const clearBtn = document.getElementById('homeSearchClearBtn');
      if (clearBtn) clearBtn.style.display = q.trim() ? 'flex' : 'none';

      if (typeof window.__vmSetSearchQueryRaw === 'function') {
        window.__vmSetSearchQueryRaw(q);
      }

      const wasElsewhere = this.activeNav !== 'dashboard' || Boolean(document.querySelector('.lesson-list, .qa-card, .pub-exam-hub-container'));
      if (wasElsewhere) {
        this.activeNav = 'dashboard';
        if (window.location.hash && window.location.hash !== '#') {
          try { history.replaceState(null, '', '#'); } catch (e) {}
        }
        this.renderHome(true);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        this.updateHomeContent();
        if ((window.scrollY || 0) > 140) window.scrollTo({ top: 0, behavior: 'auto' });
      }
      const inp = document.getElementById('homeSearchInput');
      if (inp && inp.value !== q) inp.value = q;
    },

    clearSearch() {
      const inp = document.getElementById('homeSearchInput');
      if (inp) {
        inp.value = '';
        inp.focus();
      }
      const clearBtn = document.getElementById('homeSearchClearBtn');
      if (clearBtn) clearBtn.style.display = 'none';
      if (typeof window.__vmSetSearchQueryRaw === 'function') {
        window.__vmSetSearchQueryRaw('');
      }
      this.updateHomeContent();
    },

    submitSearch(explicitVal) {
      const inp = document.getElementById('homeSearchInput');
      const val = ((typeof explicitVal === 'string' ? explicitVal : (inp ? inp.value : '')) || '').trim();
      if (!val) {
        if (inp) inp.focus();
        return;
      }
      if (inp && inp.value !== val) inp.value = val;
      if (typeof window.vmSubmitHomeSearch !== 'function') {
        this.onHeaderSearchInput(val);
      }
      if (typeof window.vmSubmitHomeSearch === 'function') {
        window.vmSubmitHomeSearch(val);
      } else {
        this.onHeaderSearchInput(val);
      }
    },

    startVoiceSearch() {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        if (typeof showToast === 'function') {
          showToast('🎙️ Voice search works in Chrome / Edge mobile browser — type your topic here!');
        } else {
          alert('Voice search is supported on Chrome / Edge / Android browsers. Please type your topic.');
        }
        focusHomeSearch();
        return;
      }
      const btn = document.getElementById('homeVoiceSearchBtn');
      const inp = document.getElementById('homeSearchInput');
      try {
        if (window.__vmVoiceRec) {
          try { window.__vmVoiceRec.stop(); } catch (e) {}
          window.__vmVoiceRec = null;
          if (btn) btn.classList.remove('listening');
          return;
        }
        const rec = new SpeechRec();
        const med = this.getMediumFilter();
        rec.lang = med === 'tm' ? 'ta-IN' : 'en-IN';
        rec.interimResults = false;
        rec.maxAlternatives = 2;
        window.__vmVoiceRec = rec;
        if (btn) btn.classList.add('listening');
        if (inp) inp.placeholder = 'Listening... Speak topic (e.g. Maths EM Trigonometry)';
        rec.onresult = (e) => {
          const text = (e && e.results && e.results[0] && e.results[0][0] && e.results[0][0].transcript) ? e.results[0][0].transcript.trim() : '';
          if (text) this.submitSearch(text);
        };
        rec.onerror = () => {
          if (btn) btn.classList.remove('listening');
          if (inp) inp.placeholder = 'Search topic (e.g. maths em trigonometry, important qns)...';
          window.__vmVoiceRec = null;
          if (typeof showToast === 'function') showToast('🎙️ Could not hear clearly — try speaking again or type.');
        };
        rec.onend = () => {
          if (btn) btn.classList.remove('listening');
          if (inp) inp.placeholder = 'Search topic (e.g. maths em trigonometry, important qns)...';
          window.__vmVoiceRec = null;
        };
        rec.start();
      } catch (e) {
        if (btn) btn.classList.remove('listening');
      }
    },

    navigate(sectionId, opts) {
      this.toggleSidebar(false);
      if (window.EnglishGrammarUI && typeof window.EnglishGrammarUI.stopVoice === 'function' && sectionId !== 'grammar') {
        window.EnglishGrammarUI.stopVoice();
      }
      if (sectionId === 'grammar') {
        if (window.EnglishGrammarUI && typeof window.EnglishGrammarUI.open === 'function') {
          window.EnglishGrammarUI.open((opts && opts.topicId) || null, { skipHash: Boolean(opts && opts.skipHash) });
        }
        return;
      }
      if (sectionId === 'dashboard') {
        this.activeNav = 'dashboard';
        if (typeof window.__vmSetSearchQueryRaw === 'function') window.__vmSetSearchQueryRaw('');
        const inp = document.getElementById('homeSearchInput');
        if (inp) inp.value = '';
        const clearBtn = document.getElementById('homeSearchClearBtn');
        if (clearBtn) clearBtn.style.display = 'none';
        if (typeof goHome === 'function') goHome();
        else this.renderHome();
        return;
      }

      if (sectionId === 'usage') {
        if (typeof this.toggleSidebar === 'function') this.toggleSidebar(false);
        if (
          window.VunnalUsageMeter &&
          typeof window.VunnalUsageMeter.openModal === 'function' &&
          (typeof window.VunnalUsageMeter.shouldShowMeter !== 'function' || window.VunnalUsageMeter.shouldShowMeter())
        ) {
          window.VunnalUsageMeter.openModal();
        }
        return;
      }

      if (!(opts && opts.skipHash)) {
        try {
          if (window.location.hash !== '#' + sectionId) {
            history.pushState(null, '', '#' + sectionId);
          }
        } catch (e) {}
      }

      this.activeNav = sectionId;
      this.renderSidebar();
      this.renderMobileNav();
      this.updateHeaderMeta();
      if (typeof updateBreadcrumb === 'function') {
        const labels = {
          learn: 'Learn & Saved', tools: 'Special Tools', ai: 'AI Teacher',
          exams: 'Public Exams', progress: 'My Progress', account: 'Student Profile',
          settings: 'Settings & Help'
        };
        updateBreadcrumb([
          { name: 'முகப்பு (Home)', action: "window.DashboardUI.navigate('dashboard')" },
          { name: labels[sectionId] || sectionId, action: `window.DashboardUI.navigate('${sectionId}')` }
        ]);
      }

      const container = document.getElementById('appContainer');
      if (!container) return;
      if (sectionId === 'learn') this.renderLearnView(container);
      else if (sectionId === 'tools' || sectionId === 'practice') this.renderToolsView(container);
      else if (sectionId === 'ai') this.renderAIView(container);
      else if (sectionId === 'exams') this.renderExamsView(container);
      else if (sectionId === 'progress') this.renderProgressView(container);
      else if (sectionId === 'account') this.renderAccountView(container);
      else if (sectionId === 'settings' || sectionId === 'help') this.renderSettingsHelpView(container);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },

    renderHome(preserveInput) {
      if (window.EnglishGrammarUI && typeof window.EnglishGrammarUI.stopVoice === 'function') {
        window.EnglishGrammarUI.stopVoice();
      }
      this.activeNav = 'dashboard';
      this.renderSidebar();
      this.renderMobileNav();
      this.updateHeaderMeta('Dashboard');

      if (!preserveInput) {
        const inp = document.getElementById('homeSearchInput');
        const q = (typeof window.__vmGetSearchQueryRaw === 'function') ? window.__vmGetSearchQueryRaw() : '';
        if (inp && inp.value !== q) inp.value = q;
        const clearBtn = document.getElementById('homeSearchClearBtn');
        if (clearBtn) clearBtn.style.display = q.trim() ? 'flex' : 'none';
      }

      const recBox = document.getElementById('emergencyRecoveryBox');
      if (recBox) recBox.style.display = 'none';
      if (typeof updateBreadcrumb === 'function') {
        updateBreadcrumb([{ name: 'முகப்பு (Home)', action: 'goHome()' }]);
      }

      const container = document.getElementById('appContainer');
      if (!container) return;
      container.innerHTML = '<div id="homeContentArea"></div>';
      this.updateHomeContent();
      if (!preserveInput) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },

    refreshIfHome() {
      if (this.activeNav === 'dashboard' && document.getElementById('homeContentArea')) {
        this.updateHomeContent();
        this.updateHeaderMeta('Dashboard');
      } else if (this.activeNav === 'progress') {
        this.navigate('progress');
      }
    },

    /* ------------------------------------------------------------------------
       Real-Feature Center + Right Rail Dashboard
       ------------------------------------------------------------------------ */
    updateHomeContent() {
      const contentArea = document.getElementById('homeContentArea');
      if (!contentArea) return;

      const query = ((typeof window.__vmGetSearchQueryRaw === 'function' ? window.__vmGetSearchQueryRaw() : '') || '').trim();
      if (query) {
        if (typeof window.__vmOrigUpdateHomeContent === 'function') {
          window.__vmOrigUpdateHomeContent();
        }
        return;
      }

      const med = this.getMediumFilter();
      const prof = ProgressEngine.getStudentProfile();
      const streaks = ProgressEngine.getStreaks();
      const stats = ProgressEngine.getQuizStats();
      const mockScores = ProgressEngine.getDeviceMockScores();
      const last = (typeof getLastVisitedLesson === 'function') ? getLastVisitedLesson() : { subId: 'tamil', lesId: 'tam_u1', subName: 'தமிழ் (Tamil)', lesTitle: 'அலகு 1' };

      const lastSub = findSubjectById(last.subId) || findSubjectById('tamil');
      const lastLes = (lastSub && lastSub.lessons) ? (lastSub.lessons.find(l => l.id === last.lesId) || lastSub.lessons[0]) : null;
      if (lastLes && typeof resolveLessonData === 'function') resolveLessonData(lastLes);
      const lastIsEm = isEmSubject(lastSub);
      const lastMastery = (lastLes && typeof MasteryTracker !== 'undefined')
        ? MasteryTracker.getLessonMastery(lastLes, lastIsEm)
        : { pct: 0, mastered: 0, attempted: 0, total: 10 };
      const lesIndex = (lastSub && lastLes) ? (lastSub.lessons.findIndex(l => l.id === lastLes.id) + 1) : 1;
      const lesCount = (lastSub && lastSub.lessons) ? lastSub.lessons.length : 1;
      const lesBestPct = (typeof MasteryTracker !== 'undefined' && lastLes && MasteryTracker.load().lessons[lastLes.id])
        ? MasteryTracker.load().lessons[lastLes.id].bestPct
        : 0;

      // Real dynamic lesson feature for Row 2 in Continue Learning
      const hasBB = Boolean(lastLes && (lastLes.questions || []).some(q => q.blackboard));
      const hasFormulas = Boolean(lastLes && Array.isArray(lastLes.formulas) && lastLes.formulas.length > 0);
      const hasStories = Boolean(lastLes && Array.isArray(lastLes.stories) && lastLes.stories.length > 0);
      let secondActionLabel = '🔊 Read & Audio Revision';
      let secondActionCall = `selectLesson('${esc(lastLes ? lastLes.id : 'tam_u1')}', 'all')`;
      if (hasFormulas) {
        secondActionLabel = `📐 Formulas & 10-Stage Coach (${lastLes.formulas.length})`;
      } else if (hasBB) {
        secondActionLabel = '🖤 Interactive Blackboard Explanation';
        secondActionCall = `window.DashboardUI.openLessonBlackboard('${esc(lastLes.id)}')`;
      } else if (hasStories) {
        secondActionLabel = '📖 Interactive Story View';
        secondActionCall = `window.DashboardUI.openLessonStory('${esc(lastLes.id)}')`;
      }

      const bmCount = this.getBookmarks().length;
      const totalTried = stats.mastered + stats.weak;
      const masteredSlice = totalTried > 0 ? Math.round((stats.mastered / totalTried) * 100) : 0;
      const weakSlice = totalTried > 0 ? (100 - masteredSlice) : 0;
      const ringPct = stats.totalAns > 0 ? stats.accuracy : stats.overall.readinessPct;
      const activeThisMonth = this.countActiveInMonth(this.calYear, this.calMonth);

      const pwaBannerHtml = (typeof isRunningStandalone === 'function' && !isRunningStandalone() &&
        localStorage.getItem('vm_pwa_installed') !== 'true' &&
        localStorage.getItem('vm_pwa_banner_dismissed') !== 'true')
        ? `<div id="pwaHomeBanner" style="background:#ecfdf5; border:1px solid #86efac; border-radius:12px; padding:8px 12px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; max-width:100%; box-sizing:border-box;">
             <span style="font-size:12.5px; font-weight:700; color:#065f46; min-width:0; flex:1 1 180px;">📲 100% ஆஃப்லைன் பயன்பாட்டிற்கு செயலியை நிறுவலாம் (Install App)</span>
             <div style="display:flex; align-items:center; gap:6px;">
               <button type="button" onclick="triggerPWAInstall()" style="background:#059669; color:#fff; border:none; font-weight:800; padding:4px 11px; font-size:11.5px; border-radius:7px; cursor:pointer;">Install</button>
               <button type="button" onclick="openPWAInstallModal(true)" style="background:#fff; color:#065f46; border:1px solid #10b981; font-weight:800; padding:4px 9px; font-size:11.5px; border-radius:7px; cursor:pointer;">📷 QR</button>
               <button type="button" onclick="dismissPwaBanner(event)" style="background:none; border:none; color:#047857; font-size:17px; font-weight:800; cursor:pointer;">&times;</button>
             </div>
           </div>`
        : '';

      const greetingText = prof.name ? `Hello ${esc(prof.name)}!` : 'வணக்கம் மாணவரே!';
      const streakHeadline = streaks.current > 0
        ? `🔥 ${streaks.current}-Day Study Streak!`
        : 'Start a lesson or quiz to begin your streak';

      contentArea.innerHTML = `
        <div class="vm-dash-layout">
          <div class="vm-dash-center">
            <!-- Greeting & Genuine Streak Status -->
            <div class="vm-greeting-row">
              <div class="vm-greeting-user">
                <div class="vm-greeting-avatar" onclick="window.DashboardUI.navigate('account')" title="Edit Name & School">${SVG.studentBadge(prof.name)}</div>
                <div>
                  <div class="vm-greeting-title">
                    <span>${greetingText} 👋</span>
                    ${!prof.name ? `<button type="button" onclick="window.DashboardUI.navigate('account')" style="font-size:11px; font-weight:800; background:var(--vm-amber-soft); color:#b45309; border:1px solid #fde68a; border-radius:999px; padding:2px 9px; cursor:pointer;">✏️ Set Name</button>` : ''}
                  </div>
                  <div class="vm-greeting-sub">Class 10 TN Samacheer Kalvi${prof.school ? ' • ' + esc(prof.school) : ''}</div>
                </div>
              </div>
              <div class="vm-streak-pill-banner" onclick="window.DashboardUI.navigate('progress')">
                ${SVG.tigerFace(36)}
                <div>
                  <div style="font-size:12.5px; font-weight:800; color:var(--vm-ink);">${esc(streakHeadline)}</div>
                  <div style="font-size:11px; font-weight:700; color:var(--vm-ink-muted);">Max Streak: ${streaks.maxStreak} day(s) • View Progress</div>
                </div>
              </div>
            </div>

            ${pwaBannerHtml}

            <!-- 4 REAL App KPI Cards (Mastered, Weak Qs, Study Streak, Board Readiness) -->
            <div class="vm-kpi-grid">
              <div class="vm-kpi-card vm-kpi-xp" onclick="window.DashboardUI.navigate('progress')">
                <div class="vm-kpi-icon">${SVG.kpiIcon('mastered')}</div>
                <div>
                  <div class="vm-kpi-val">${stats.mastered} Qs</div>
                  <div class="vm-kpi-lbl">Mastered Questions</div>
                </div>
              </div>
              <div class="vm-kpi-card vm-kpi-rank" onclick="${stats.weak > 0 ? "openWeakPracticeModal('all')" : "window.DailyChallenge.open()"}">
                <div class="vm-kpi-icon">${SVG.kpiIcon('weak')}</div>
                <div>
                  <div class="vm-kpi-val">${stats.weak} Qs</div>
                  <div class="vm-kpi-lbl">${stats.weak > 0 ? 'Tap to Fix Weak Qs' : 'Weak Questions'}</div>
                </div>
              </div>
              <div class="vm-kpi-card vm-kpi-streak" onclick="window.DashboardUI.navigate('progress')">
                <div class="vm-kpi-icon">${SVG.kpiIcon('streak')}</div>
                <div>
                  <div class="vm-kpi-val">${streaks.current} Day${streaks.current === 1 ? '' : 's'}</div>
                  <div class="vm-kpi-lbl">Study Streak</div>
                </div>
              </div>
              <div class="vm-kpi-card vm-kpi-level" onclick="window.DashboardUI.navigate('progress')">
                <div class="vm-kpi-icon">${SVG.kpiIcon('readiness')}</div>
                <div>
                  <div class="vm-kpi-val">${stats.overall.readinessPct}%</div>
                  <div class="vm-kpi-lbl">Board Readiness</div>
                </div>
              </div>
            </div>

            <!-- Medium Switcher + 5 Core Class 10 Subjects -->
            <div class="vm-section-head">
              <div class="vm-section-h">📚 Subjects <span style="font-size:12px; font-weight:700; color:var(--vm-ink-muted);">(TN Samacheer Kalvi)</span></div>
              <div class="vm-medium-bar" role="tablist" aria-label="Medium Selector">
                <button type="button" class="vm-medium-btn ${med === 'all' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('all')">✨ All</button>
                <button type="button" class="vm-medium-btn ${med === 'tm' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('tm')">📕 தமிழ் வழி (TM)</button>
                <button type="button" class="vm-medium-btn ${med === 'em' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('em')">📘 English Medium (EM)</button>
              </div>
            </div>

            ${this.renderFiveSubjectCards(med)}

            <!-- Continue Learning Hero Card (Dynamic Real Features for Current Lesson) -->
            <div class="vm-continue-card">
              <div class="vm-continue-head">
                <div>
                  <div style="font-size:16px; font-weight:800; color:var(--vm-ink);">Continue Learning</div>
                  <div style="font-size:13px; font-weight:700; color:var(--vm-ink-muted); margin-top:2px;">
                    ${esc(lastSub ? lastSub.name : last.subName)} — ${esc(lastLes ? (lastLes.unit + ': ' + lastLes.title.split('|')[0].trim()) : last.lesTitle)}
                  </div>
                </div>
                <span class="vm-continue-badge">Unit ${lesIndex} of ${lesCount}</span>
              </div>

              <div class="vm-continue-body">
                <div class="vm-continue-art" onclick="resumeLastVisitedLesson()" title="Open Unit">
                  ${SVG.chalkboardScene()}
                </div>
                <div>
                  <div class="vm-progress-bar-wrap">
                    <div class="vm-progress-track"><div class="vm-progress-fill" style="width:${lastMastery.pct}%"></div></div>
                    <span style="font-size:12.5px; font-weight:800; color:var(--vm-ink); white-space:nowrap;">${lastMastery.pct}% mastered</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:3px; margin-bottom:10px;">
                    <div class="vm-checklist-row" onclick="selectLesson('${esc(lastLes ? lastLes.id : 'tam_u1')}', 'all')">
                      <span style="display:flex; align-items:center; gap:8px;">
                        <span class="vm-check-dot ${lastMastery.attempted > 0 ? 'done' : 'todo'}">${lastMastery.attempted > 0 ? '✓' : '1'}</span>
                        <span>Lesson Guide &amp; Q&amp;A (${lastLes ? (lastLes.qCount || (lastLes.questions || []).length) : 0} Qs)</span>
                      </span>
                      <span style="font-size:11.5px; color:var(--vm-ink-muted);">Open ➔</span>
                    </div>
                    <div class="vm-checklist-row" onclick="${secondActionCall}">
                      <span style="display:flex; align-items:center; gap:8px;">
                        <span class="vm-check-dot ${hasFormulas || hasBB || hasStories ? 'done' : 'todo'}">${hasFormulas || hasBB || hasStories ? '✓' : '2'}</span>
                        <span>${esc(secondActionLabel)}</span>
                      </span>
                      <span style="font-size:11.5px; color:var(--vm-ink-muted);">Open ➔</span>
                    </div>
                    <div class="vm-checklist-row" onclick="selectLesson('${esc(lastLes ? lastLes.id : 'tam_u1')}', 'checkpoints')">
                      <span style="display:flex; align-items:center; gap:8px;">
                        <span class="vm-check-dot ${lastMastery.mastered > 0 ? 'done' : 'todo'}">${lastMastery.mastered > 0 ? '✓' : '3'}</span>
                        <span>Practice Checkpoints (${lastMastery.mastered}/${lastMastery.total} mastered)</span>
                      </span>
                      <span style="font-size:11.5px; color:var(--vm-ink-muted);">Practice ➔</span>
                    </div>
                    <div class="vm-checklist-row" onclick="window.DashboardUI.openLessonMock('${esc(lastSub ? lastSub.id : 'tamil')}', '${esc(lastLes ? lastLes.id : 'tam_u1')}')">
                      <span style="display:flex; align-items:center; gap:8px;">
                        <span class="vm-check-dot ${lesBestPct > 0 ? 'done' : 'todo'}">${lesBestPct > 0 ? '✓' : '4'}</span>
                        <span>Unit Mock Test ${lesBestPct > 0 ? `(Best: ${lesBestPct}%)` : ''}</span>
                      </span>
                      <span style="font-size:11.5px; color:var(--vm-ink-muted);">Start ➔</span>
                    </div>
                  </div>
                  <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                    <span style="font-size:11.5px; font-weight:700; color:var(--vm-ink-muted);">
                      ${stats.weak > 0 ? `🎯 ${stats.weak} weak Q(s) pending practice` : '✨ Keep practicing units & public papers'}
                    </span>
                    <button type="button" class="vm-btn-orange" onclick="resumeLastVisitedLesson()">Continue ➔</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Real Quick Revision Quiz & Mastery Progress Split -->
            <div class="vm-two-col">
              <div class="vm-panel-card vm-challenge-box">
                <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;">
                  <div>
                    <div style="font-size:16px; font-weight:800; color:var(--vm-ink);">${stats.weak > 0 ? 'Weak-Area Revision' : 'Quick 5-Q Board Quiz'}</div>
                    <div style="font-size:12.5px; font-weight:700; color:var(--vm-ink-muted); margin-top:2px;">
                      ${stats.weak > 0 ? `Fix your ${stats.weak} missed Qs & boost mastery` : 'Practice 5 real 1-mark questions from syllabus'}
                    </div>
                  </div>
                  <button type="button" onclick="${stats.weak > 0 ? "openWeakPracticeModal('all')" : "window.DailyChallenge.open()"}" class="vm-subj-arrow" title="Start Quiz">➔</button>
                </div>
                <div style="display:flex; align-items:center; justify-content:space-around; gap:8px; padding:4px 0;">
                  ${SVG.quizArt()}
                  <div style="display:flex; flex-direction:column; gap:6px;">
                    ${stats.weak > 0 ? `<button type="button" onclick="openWeakPracticeModal('all')" class="vm-btn-orange" style="padding:8px 14px; font-size:12.5px;">🎯 Fix Weak Qs (${stats.weak})</button>` : ''}
                    <button type="button" onclick="window.DailyChallenge.open()" class="vm-btn-orange" style="padding:8px 15px; font-size:13px;">▶ Quick 5-Q Quiz</button>
                  </div>
                </div>
              </div>

              <div class="vm-panel-card" onclick="window.DashboardUI.navigate('progress')" style="cursor:pointer;">
                <div style="font-size:16px; font-weight:800; color:var(--vm-ink); margin-bottom:8px;">Subject Readiness &amp; Accuracy</div>
                <div class="vm-eff-wrap">
                  <div class="vm-eff-legend">
                    <div><span class="vm-eff-dot" style="background:#10b981;"></span>Mastered Qs: <b>${stats.mastered}</b></div>
                    <div><span class="vm-eff-dot" style="background:#f59e0b;"></span>Weak / Revise: <b>${stats.weak}</b></div>
                    <div><span class="vm-eff-dot" style="background:#cbd5e1;"></span>Quiz Accuracy: <b>${stats.accuracy}%</b></div>
                  </div>
                  ${SVG.readinessDonut(ringPct, masteredSlice, weakSlice)}
                </div>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:10px; padding-top:8px; border-top:1px solid var(--vm-cream-border); font-size:12px; font-weight:700; color:var(--vm-ink-muted);">
                  <span>📊 Overall Readiness: <b style="color:var(--vm-ink);">${stats.overall.readinessPct}%</b></span>
                  <span>📅 Studied This Month: <b style="color:var(--vm-ink);">${activeThisMonth}d</b></span>
                </div>
              </div>
            </div>

            <!-- Real Signature Tools Strip -->
            <div class="vm-quick-tools-strip">
              <button type="button" class="vm-tool-chip" onclick="window.EnglishGrammarUI && window.EnglishGrammarUI.open()">
                <span>📝</span><span>English Grammar</span>
              </button>
              <button type="button" class="vm-tool-chip" onclick="openSocialMapTutor('all')">
                <span>🗺️</span><span>Social Map Tutor</span>
              </button>
              <button type="button" class="vm-tool-chip" onclick="selectLesson('${med === 'em' ? 'sci_em_diag_tips' : 'sci_diag_tips'}')">
                <span>🎨</span><span>Science Diagram Tips</span>
              </button>
              <button type="button" class="vm-tool-chip" onclick="selectLesson('${med === 'em' ? 'math_em_u1' : 'math_tm_u1'}')">
                <span>📐</span><span>Maths 10-Stage Coach</span>
              </button>
              <button type="button" class="vm-tool-chip" onclick="window.DashboardUI.openBookmarks()">
                <span>⭐</span><span>Saved Q&amp;As (${bmCount})</span>
              </button>
              <button type="button" class="vm-tool-chip" onclick="openPamphletModal()">
                <span>📄</span><span>Exam Pamphlet</span>
              </button>
            </div>

            <!-- Government Public Exam Question Papers (2022–2026) Directly on Dashboard -->
            ${this.renderDashboardPublicExamsBlock(med)}

          </div>

          <!-- RIGHT RAIL: Genuine Study Activity Calendar & Real Mock Test Scores -->
          <div class="vm-dash-rail">
            ${this.renderMonthlyCalendarCard(streaks)}
            ${this.renderMockScoresCard(mockScores, lastSub, lastLes)}
          </div>
        </div>
      `;
    },

    renderFiveSubjectCards(med) {
      const mPrefs = {
        maths: med === 'em' ? 'maths_em' : 'maths_tm',
        science: med === 'em' ? 'science_em' : 'science_tm',
        social: med === 'em' ? 'social_em' : 'social_tm'
      };
      const cards = [
        { cls: 'vm-subj-tam', art: 'tamil', title: med === 'em' ? 'Tamil' : 'தமிழ்', sub: 'Part I • 12 Units', primaryId: 'tamil', dual: false },
        { cls: 'vm-subj-eng', art: 'english', title: 'English', sub: 'Part II • 10 Units', primaryId: 'english', dual: false },
        {
          cls: 'vm-subj-math', art: 'maths',
          title: med === 'tm' ? 'கணிதம்' : 'Mathematics',
          sub: med === 'tm' ? 'தமிழ் வழி • 8 Units' : (med === 'em' ? 'English Med • 8 Units' : 'TM & EM • 8 Units'),
          primaryId: mPrefs.maths, tmId: 'maths_tm', emId: 'maths_em', dual: med === 'all'
        },
        {
          cls: 'vm-subj-sci', art: 'science',
          title: med === 'tm' ? 'அறிவியல்' : 'Science',
          sub: med === 'tm' ? 'தமிழ் வழி • 24 Units' : (med === 'em' ? 'English Med • 24 Units' : 'TM & EM • 24 Units'),
          primaryId: mPrefs.science, tmId: 'science_tm', emId: 'science_em', dual: med === 'all'
        },
        {
          cls: 'vm-subj-soc', art: 'social',
          title: med === 'tm' ? 'சமூக அறிவியல்' : 'Social Science',
          sub: med === 'tm' ? 'தமிழ் வழி • 27 Units' : (med === 'em' ? 'English Med • 27 Units' : 'TM & EM • 27 Units'),
          primaryId: mPrefs.social, tmId: 'social_tm', emId: 'social_em', dual: med === 'all'
        }
      ];

      return `
        <div class="vm-subjects-5grid">
          ${cards.map(c => {
            const subjObj = findSubjectById(c.primaryId);
            const sm = (subjObj && typeof MasteryTracker !== 'undefined') ? MasteryTracker.getSubjectMastery(subjObj) : { pct: 0 };
            return `
              <div class="vm-subj-card ${c.cls}" onclick="selectSubject('${c.primaryId}')">
                <div class="vm-subj-art">${SVG.subjectArt(c.art)}</div>
                <div class="vm-subj-name">${esc(c.title)}</div>
                <div class="vm-subj-sub">${esc(c.sub)}${sm.pct > 0 ? ` · ${sm.pct}%` : ''}</div>
                ${c.dual ? `
                  <div class="vm-subj-track-chips" onclick="event.stopPropagation()">
                    <button type="button" class="vm-med-choice-btn tm" onclick="selectSubject('${c.tmId}')">📕 தமிழ் (TM)</button>
                    <button type="button" class="vm-med-choice-btn em" onclick="selectSubject('${c.emId}')">📘 English (EM)</button>
                  </div>` : '<span class="vm-subj-arrow">➔</span>'}
              </div>`;
          }).join('')}
        </div>`;
    },

    renderDashboardPublicExamsBlock(med) {
      const specs = [
        { id: 'tamil', med: 'both', icon: '📖', title: 'தமிழ்', sub: 'Tamil (Part I-V)', badge: '100M', badgeBg: '#ec4899', repLabel: '🔥 அடிக்கடி கேட்ட வினாக்கள் (2022–2026)' },
        { id: 'english', med: 'both', icon: '🅰️', title: 'English', sub: 'English (Part I-IV)', badge: '100M', badgeBg: '#8b5cf6', repLabel: '🔥 Repeatedly Asked (2022–2026)' },
        { id: 'maths_tm', med: 'tm', icon: '📐', title: 'கணிதம் (TM)', sub: 'Maths Tamil Medium', badge: '100M', badgeBg: '#f59e0b', repLabel: '🔥 அடிக்கடி கேட்ட வினாக்கள் (2022–2026)' },
        { id: 'maths_em', med: 'em', icon: '📐', title: 'Mathematics (EM)', sub: 'Maths English Medium', badge: '100M', badgeBg: '#3b82f6', repLabel: '🔥 Repeatedly Asked (2022–2026)' },
        { id: 'science_tm', med: 'tm', icon: '🔬', title: 'அறிவியல் (TM)', sub: 'Science Tamil Medium', badge: '75M', badgeBg: '#10b981', repLabel: '🔥 அடிக்கடி கேட்ட வினாக்கள் (2022–2026)' },
        { id: 'science_em', med: 'em', icon: '🔬', title: 'Science (EM)', sub: 'Science English Medium', badge: '75M', badgeBg: '#06b6d4', repLabel: '🔥 Repeatedly Asked (2022–2026)' },
        { id: 'social_tm', med: 'tm', icon: '🌍', title: 'சமூக அறிவியல் (TM)', sub: 'Social Tamil Medium', badge: '100M', badgeBg: '#f97316', repLabel: '🔥 அடிக்கடி கேட்ட வினாக்கள் (2022–2026)' },
        { id: 'social_em', med: 'em', icon: '🌍', title: 'Social Science (EM)', sub: 'Social English Medium', badge: '100M', badgeBg: '#64748b', repLabel: '🔥 Repeatedly Asked (2022–2026)' }
      ];
      const filtered = specs.filter(sp => med === 'all' || sp.med === 'both' || sp.med === med);

      return `
        <div class="vm-dash-exams-section">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; border-bottom:1px solid rgba(255,255,255,0.14); padding-bottom:12px; margin-bottom:14px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="font-size:28px; background:rgba(255,255,255,0.1); width:44px; height:44px; border-radius:11px; display:flex; align-items:center; justify-content:center;">🏛️</span>
              <div>
                <div style="font-size:10.5px; font-weight:800; color:#fde047; letter-spacing:0.7px;">TAMIL NADU SSLC BOARD EXAMINATIONS</div>
                <h2 style="font-size:17px; font-weight:800; color:#ffffff; margin:2px 0;">அரசுப் பொதுத்தேர்வு வினாத்தாள்கள் (2022–2026)</h2>
                <div style="font-size:11.5px; color:#c7d2fe;">Year-Wise Official Papers · Chapter-Synced Verified Answers · Repeatedly Asked</div>
              </div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" onclick="openQuestionPaperPatternModal('tamil')" style="background:rgba(255,255,255,0.14); color:#fff; border:1px solid rgba(255,255,255,0.25); font-weight:800; padding:7px 12px; border-radius:9px; cursor:pointer; font-size:12px;">📋 Blueprint</button>
              <button type="button" onclick="openSubjectPublicExamHub('${med === 'em' ? 'maths_em' : 'maths_tm'}', 'repeated')" style="background:linear-gradient(135deg,#f59e0b,#ea580c); color:#fff; border:none; font-weight:800; padding:7px 14px; border-radius:9px; cursor:pointer; font-size:12px;">🔥 Repeated Qs</button>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:11px;">
            ${filtered.map(sp => `
              <div style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.18); border-radius:12px; padding:11px 12px;">
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:9px;">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span style="font-size:21px;">${sp.icon}</span>
                    <div>
                      <div style="font-size:13.5px; font-weight:800; color:#ffffff;">${esc(sp.title)}</div>
                      <div style="font-size:10.5px; color:#cbd5e1;">${esc(sp.sub)}</div>
                    </div>
                  </div>
                  <span style="font-size:10px; font-weight:800; background:${sp.badgeBg}; color:#fff; padding:2px 7px; border-radius:6px;">${sp.badge}</span>
                </div>
                <div style="display:flex; gap:4px;">
                  ${['2026','2025','2024','2023','2022'].map((yr, yi) => `
                    <button type="button" onclick="openSubjectPublicExamHub('${sp.id}', '${yr}')"
                      style="flex:1; background:${yi === 0 ? '#f59e0b' : 'rgba(255,255,255,0.16)'}; color:#fff; font-weight:800; font-size:11px; padding:5px 0; border:${yi === 0 ? 'none' : '1px solid rgba(255,255,255,0.28)'}; border-radius:6px; cursor:pointer;">
                      ${yi === 0 ? '🏆 ' : ''}${yr}
                    </button>`).join('')}
                </div>
                <button type="button" onclick="openSubjectPublicExamHub('${sp.id}', 'repeated')"
                  style="margin-top:7px; width:100%; background:linear-gradient(135deg,#f59e0b,#ea580c); color:#fff; font-weight:800; font-size:11px; padding:6px 8px; border:none; border-radius:7px; cursor:pointer;">
                  ${esc(sp.repLabel)}
                </button>
              </div>`).join('')}
          </div>
        </div>`;
    },

    countActiveInMonth(year, month) {
      const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
      return ProgressEngine.loadActivityDates().filter(d => d.startsWith(prefix)).length;
    },

    shiftCalMonth(delta) {
      let m = this.calMonth + delta;
      let y = this.calYear;
      if (m < 0) { m = 11; y--; }
      if (m > 11) { m = 0; y++; }
      this.calMonth = m;
      this.calYear = y;
      this.refreshIfHome();
    },

    renderMonthlyCalendarCard(streaks) {
      const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const y = this.calYear;
      const m = this.calMonth;
      const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(y, m + 1, 0).getDate();
      const studiedSet = new Set(streaks.dates);
      const todayStr = localDateKey();

      let cells = '';
      for (let i = 0; i < firstDow; i++) cells += '<div></div>';
      for (let d = 1; d <= daysInMonth; d++) {
        const key = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const cls = ['vm-cal-day'];
        if (studiedSet.has(key)) cls.push('studied');
        if (key === todayStr) cls.push('today');
        cells += `<div class="${cls.join(' ')}" title="${key}">${d}</div>`;
      }

      return `
        <div class="vm-panel-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div style="font-size:15px; font-weight:800; color:var(--vm-ink);">Study Activity 📅</div>
            <div style="display:inline-flex; align-items:center; gap:4px; background:var(--vm-amber-soft); border:1px solid #fde68a; border-radius:9px; padding:2px 6px; font-size:11.5px; font-weight:800; color:#b45309;">
              <button type="button" onclick="window.DashboardUI.shiftCalMonth(-1)" style="border:none; background:none; color:inherit; font-weight:800; cursor:pointer;">‹</button>
              <span>${monthNames[m].slice(0, 3)} ${y}</span>
              <button type="button" onclick="window.DashboardUI.shiftCalMonth(1)" style="border:none; background:none; color:inherit; font-weight:800; cursor:pointer;">›</button>
            </div>
          </div>
          <div class="vm-cal-grid">
            <div class="vm-cal-dow">M</div><div class="vm-cal-dow">T</div><div class="vm-cal-dow">W</div>
            <div class="vm-cal-dow">T</div><div class="vm-cal-dow">F</div><div class="vm-cal-dow">S</div><div class="vm-cal-dow">S</div>
            ${cells}
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-top:10px; padding-top:8px; border-top:1px solid var(--vm-cream-border); font-size:11.5px; font-weight:700; color:var(--vm-ink-muted);">
            <span style="display:inline-flex; align-items:center; gap:6px;">
              <span><b style="color:#d97706;">●</b> Studied</span>
              <span><b style="color:#eab308;">●</b> Today</span>
            </span>
            <span>Max streak: <b style="color:var(--vm-ink);">${streaks.maxStreak} day(s) 🔥</b></span>
          </div>
        </div>`;
    },

    renderMockScoresCard(scores, lastSub, lastLes) {
      const top = scores.slice(0, 4);
      const launchSubId = lastSub ? lastSub.id : 'tamil';
      const launchLesId = lastLes ? lastLes.id : 'tam_u1';
      return `
        <div class="vm-panel-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
            <div>
              <div style="font-size:15px; font-weight:800; color:var(--vm-ink);">🏆 My Mock Test Scores</div>
              <div style="font-size:11.5px; font-weight:700; color:var(--vm-ink-muted);">Recorded Results &amp; Medals on Device</div>
            </div>
            <button type="button" onclick="openCompetitionManualModal()" style="font-size:11px; font-weight:800; background:var(--vm-cream-soft); border:1px solid var(--vm-cream-border); color:var(--vm-ink-muted); border-radius:8px; padding:3px 8px; cursor:pointer;">Rules</button>
          </div>

          ${top.length === 0 ? `
            <div style="background:var(--vm-cream-soft); border:1px dashed var(--vm-cream-border); border-radius:12px; padding:14px 12px; text-align:center;">
              <div style="font-size:28px;">🥇</div>
              <div style="font-size:13px; font-weight:800; color:var(--vm-ink); margin-top:4px;">No Mock Tests Saved Yet</div>
              <div style="font-size:11.5px; color:var(--vm-ink-muted); margin-top:3px; line-height:1.4;">
                Complete any Unit Mock Test or Competition Quiz to save your score, time &amp; certificate here.
              </div>
              <button type="button" class="vm-btn-orange" style="margin-top:10px; padding:7px 14px; font-size:12px;"
                onclick="window.DashboardUI.openLessonMock('${esc(launchSubId)}', '${esc(launchLesId)}')">
                📝 Take Unit Mock Test
              </button>
            </div>
          ` : `
            <div class="vm-lb-list">
              ${top.map(r => `
                <div class="vm-lb-row" style="cursor:pointer;" onclick="window.DashboardUI.openLessonMock('${esc(r.subId)}', '${esc(r.lesId)}')">
                  <div style="min-width:0; flex:1;">
                    <div style="font-size:12.5px; font-weight:800; color:var(--vm-ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                      ${r.medal} ${esc(r.subName)} • ${esc(r.unit)}
                    </div>
                    <div style="font-size:11px; color:var(--vm-ink-muted);">
                      ${esc(r.name)} · ${r.score}/${r.total} (${r.accuracy}%) ${r.timeStr ? '· ' + esc(r.timeStr) : ''}
                    </div>
                  </div>
                  <span style="color:#b45309; font-weight:800; font-size:12px; flex-shrink:0;">${r.points} pts</span>
                </div>`).join('')}
            </div>
            <div style="display:flex; gap:6px; margin-top:10px;">
              <button type="button" class="vm-btn-orange" style="flex:1; justify-content:center; padding:7px 10px; font-size:12px;"
                onclick="window.DashboardUI.openLessonMock('${esc(launchSubId)}', '${esc(launchLesId)}')">
                🚀 New Mock Test
              </button>
              <button type="button" class="vm-mini-pill" style="padding:7px 10px; font-size:11.5px;" onclick="openShareRewardModal()">
                🤝 Share
              </button>
            </div>
          `}
        </div>`;
    },

    /* ------------------------------------------------------------------------
       Lesson & Tool Launchers
       ------------------------------------------------------------------------ */
    openLessonBlackboard(lesId) {
      if (typeof selectLesson === 'function') selectLesson(lesId, 'all');
      if (typeof currentLesson !== 'undefined' && currentLesson && Array.isArray(currentLesson.questions)) {
        const bbQ = currentLesson.questions.find(q => q && q.blackboard);
        if (bbQ && window.blackboardPlayer) {
          setTimeout(() => window.blackboardPlayer.open(bbQ.id, 'board'), 120);
          return;
        }
      }
      if (typeof showToast === 'function') showToast('📖 பாடம் திறக்கப்பட்டது — வினாவில் Blackboard பொத்தானைத் தட்டவும்!');
    },

    openLessonStory(lesId) {
      if (typeof selectLesson === 'function') selectLesson(lesId, 'all');
      if (typeof window.setLessonViewMode === 'function') {
        setTimeout(() => window.setLessonViewMode('story'), 100);
      }
    },

    openLessonMock(subId, lesId) {
      const s = findSubjectById(subId);
      const l = (s && s.lessons) ? (s.lessons.find(x => x.id === lesId) || s.lessons[0]) : null;
      if (s && l && window.MockTestEngine) {
        window.MockTestEngine.open(l, s, 'practice');
      } else if (typeof selectLesson === 'function') {
        selectLesson(lesId, 'all');
      }
    },

    openBookmarks() {
      this.learnTab = 'bookmarks';
      this.navigate('learn');
    },

    removeBookmark(qId) {
      try {
        const arr = this.getBookmarks().filter(id => id !== qId);
        localStorage.setItem('vm_bookmarks', JSON.stringify(arr));
        if (typeof window.__vmSetBookmarksRaw === 'function') window.__vmSetBookmarksRaw(arr);
      } catch (e) {}
      this.navigate('learn');
    },

    /* ------------------------------------------------------------------------
       Real Secondary Views
       ------------------------------------------------------------------------ */
    renderLearnView(container) {
      const bmIds = this.getBookmarks();
      const med = this.getMediumFilter();
      const subs = getAppSubjects().filter(s => {
        if (med === 'tm') return s.id === 'tamil' || s.id === 'english' || s.id.endsWith('_tm');
        if (med === 'em') return s.id === 'tamil' || s.id === 'english' || s.id.endsWith('_em');
        return true;
      });

      let savedRowsHtml = '';
      if (this.learnTab === 'bookmarks') {
        const bmSet = new Set(bmIds);
        const found = [];
        getAppSubjects().forEach(s => {
          (s.lessons || []).forEach(l => {
            if (typeof resolveLessonData === 'function') resolveLessonData(l);
            (l.questions || []).forEach(q => {
              if (bmSet.has(q.id)) found.push({ s, l, q });
            });
          });
        });
        savedRowsHtml = found.length === 0
          ? `<div class="vm-panel-card" style="text-align:center; padding:32px 16px;">
               <div style="font-size:38px;">⭐</div>
               <h3 style="margin:6px 0;">No Saved Questions Yet</h3>
               <p style="font-size:13px; color:var(--vm-ink-muted);">Tap ⭐ on any question inside a lesson to bookmark it here for revision.</p>
             </div>`
          : `<div style="display:flex; flex-direction:column; gap:10px;">
               ${found.map(({ s, l, q }) => `
                 <div class="vm-panel-card" style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px;">
                   <div style="min-width:0; flex:1; cursor:pointer;" onclick="jumpToQuestion('${esc(s.id)}', '${esc(l.id)}', '${esc(q.id)}')">
                     <div style="font-size:11.5px; font-weight:800; color:#b45309;">${esc(s.name)} • ${esc(l.unit)}</div>
                     <div style="font-size:14.5px; font-weight:800; color:var(--vm-ink); margin-top:3px;">${q.q || ''}</div>
                   </div>
                   <div style="display:flex; gap:6px; flex-shrink:0;">
                     <button type="button" class="vm-mini-pill" onclick="jumpToQuestion('${esc(s.id)}', '${esc(l.id)}', '${esc(q.id)}')">Open ➔</button>
                     <button type="button" class="vm-mini-pill" onclick="window.DashboardUI.removeBookmark('${esc(q.id)}')" title="Remove">✕</button>
                   </div>
                 </div>`).join('')}
             </div>`;
      }

      container.innerHTML = `
        <div class="vm-page-hero">
          <div>
            <h2 style="font-size:21px; font-weight:800; margin:0;">📖 Learn Subjects &amp; Saved Q&amp;As</h2>
            <div style="font-size:13px; color:var(--vm-ink-muted); margin-top:2px;">Browse all 10th Standard Samacheer Kalvi units or jump back into your ⭐ saved questions.</div>
          </div>
          <div class="vm-medium-bar">
            <button type="button" class="vm-medium-btn ${this.learnTab === 'subjects' ? 'active' : ''}" onclick="window.DashboardUI.learnTab='subjects'; window.DashboardUI.navigate('learn')">📚 All Subjects</button>
            <button type="button" class="vm-medium-btn ${this.learnTab === 'bookmarks' ? 'active' : ''}" onclick="window.DashboardUI.learnTab='bookmarks'; window.DashboardUI.navigate('learn')">⭐ Saved (${bmIds.length})</button>
          </div>
        </div>
        <div class="vm-header-search-wrap" style="max-width:100%; margin:0 0 14px 0;">
          <span class="vm-header-search-icon" onclick="focusHomeSearch()">🔍</span>
          <input type="text" id="learnSearchInput" class="vm-header-search-input"
            placeholder="Search any Samacheer unit, CBSE chapter, or important questions..."
            oninput="window.DashboardUI.onHeaderSearchInput(this.value)"
            onkeydown="if(event.key==='Enter'){window.DashboardUI.submitSearch(this.value); document.activeElement.blur();}"
            autocomplete="off">
          <div class="vm-header-search-actions">
            <button type="button" class="vm-header-voice-btn" onclick="window.DashboardUI.startVoiceSearch()" title="Voice Search">🎙️</button>
            <button type="button" class="vm-header-go-btn" onclick="window.DashboardUI.submitSearch(document.getElementById('learnSearchInput').value)">Go</button>
          </div>
        </div>
        ${this.learnTab === 'bookmarks' ? savedRowsHtml : `
          <div class="vm-section-head" style="margin-bottom:12px;">
            <div class="vm-section-h">Choose Subject Track</div>
            <div class="vm-medium-bar">
              <button type="button" class="vm-medium-btn ${med === 'all' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('all')">All (${getAppSubjects().length})</button>
              <button type="button" class="vm-medium-btn ${med === 'tm' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('tm')">தமிழ் வழி</button>
              <button type="button" class="vm-medium-btn ${med === 'em' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('em')">English Med</button>
            </div>
          </div>
          <div class="vm-cards-auto">
            ${subs.map(s => {
              const sm = (typeof MasteryTracker !== 'undefined') ? MasteryTracker.getSubjectMastery(s) : { pct: 0, mastered: 0, total: 0 };
              return `
                <div class="vm-panel-card" style="cursor:pointer;" onclick="selectSubject('${esc(s.id)}')">
                  <div style="display:flex; align-items:center; justify-content:space-between;">
                    <span style="font-size:28px;">${s.icon || '📘'}</span>
                    <span class="vm-continue-badge">${s.lessons.length} Units</span>
                  </div>
                  <div style="font-size:16px; font-weight:800; color:var(--vm-ink); margin-top:8px;">${esc(s.name)}</div>
                  <div style="font-size:12px; color:var(--vm-ink-muted); margin-top:2px;">${esc(s.engName || '')}</div>
                  <div class="vm-progress-track" style="height:6px; margin:10px 0 6px 0;"><div class="vm-progress-fill" style="width:${sm.pct}%"></div></div>
                  <div style="display:flex; justify-content:space-between; font-size:11.5px; font-weight:700; color:var(--vm-ink-muted);">
                    <span>Mastery: ${sm.pct}%</span>
                    <span style="color:#d97706;">Open Units ➔</span>
                  </div>
                </div>`;
            }).join('')}
          </div>
        `}
      `;
    },

    renderToolsView(container) {
      const med = this.getMediumFilter();
      const stats = ProgressEngine.getQuizStats();
      const mathSub = med === 'em' ? 'maths_em' : 'maths_tm';
      const sciTipsId = med === 'em' ? 'sci_em_diag_tips' : 'sci_diag_tips';
      container.innerHTML = `
        <div class="vm-page-hero">
          <div>
            <h2 style="font-size:21px; font-weight:800; margin:0;">🗺️ Special Study &amp; Revision Tools</h2>
            <div style="font-size:13px; color:var(--vm-ink-muted); margin-top:2px;">Built-in interactive drills exclusive to Vunnal Mudiyum.</div>
          </div>
        </div>
        <div class="vm-cards-auto">
          <div class="vm-panel-card" style="cursor:pointer;" onclick="window.EnglishGrammarUI && window.EnglishGrammarUI.open()">
            <div style="font-size:30px;">📝</div>
            <h3 style="margin:6px 0 4px 0; font-size:16px; font-weight:800;">English Grammar (10th Std)</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Separate grammar hub: Parts of Speech, Tenses, 10 Practice Q&amp;As, interactive MCQs &amp; Teacher Voice Narration.</p>
            <div style="margin-top:12px;"><span class="vm-btn-orange" style="padding:7px 14px; font-size:12px;">Open English Grammar ➔</span></div>
          </div>

          <div class="vm-panel-card" style="cursor:pointer;" onclick="openSocialMapTutor('all')">
            <div style="font-size:30px;">🗺️</div>
            <h3 style="margin:6px 0 4px 0; font-size:16px; font-weight:800;">Social Science Map Tutor</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">World &amp; India blank vector maps across 12 map units with tap-to-mark instant checking.</p>
            <div style="margin-top:12px;"><span class="vm-btn-orange" style="padding:7px 14px; font-size:12px;">Open Map Tutor ➔</span></div>
          </div>

          <div class="vm-panel-card" style="cursor:pointer;" onclick="selectLesson('${sciTipsId}')">
            <div style="font-size:30px;">🎨</div>
            <h3 style="margin:6px 0 4px 0; font-size:16px; font-weight:800;">Science Diagram Master Tips</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">7 Golden Labeling Rules + High-scoring 4M Diagram + 3M Theory notes (EM &amp; TM).</p>
            <div style="margin-top:12px;"><span class="vm-mini-pill" style="padding:6px 12px; font-size:12px;">View Diagram Tips ➔</span></div>
          </div>

          <div class="vm-panel-card" style="cursor:pointer;" onclick="selectSubject('${mathSub}')">
            <div style="font-size:30px;">📐</div>
            <h3 style="margin:6px 0 4px 0; font-size:16px; font-weight:800;">Maths 10-Stage Formula Coach</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Identify · Understand · Apply formula coach &amp; blackboard step animations inside Maths Units.</p>
            <div style="margin-top:12px;"><span class="vm-mini-pill" style="padding:6px 12px; font-size:12px;">Open Maths Units ➔</span></div>
          </div>

          <div class="vm-panel-card" style="cursor:pointer;" onclick="openWeakPracticeModal('all')">
            <div style="font-size:30px;">🎯</div>
            <h3 style="margin:6px 0 4px 0; font-size:16px; font-weight:800;">Fix Weak Questions (${stats.weak})</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Re-practice questions you got wrong until you answer them right twice in a row.</p>
            <div style="margin-top:12px;"><span class="vm-mini-pill" style="padding:6px 12px; font-size:12px;">Practice Weak Qs ➔</span></div>
          </div>

          <div class="vm-panel-card" style="cursor:pointer;" onclick="window.DailyChallenge.open()">
            <div style="font-size:30px;">⚡</div>
            <h3 style="margin:6px 0 4px 0; font-size:16px; font-weight:800;">Quick 5-Q Board Quiz</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Fast 5-question check across 1-mark syllabus items with instant explanations.</p>
            <div style="margin-top:12px;"><span class="vm-mini-pill" style="padding:6px 12px; font-size:12px;">Start Quiz ➔</span></div>
          </div>

          <div class="vm-panel-card" style="cursor:pointer;" onclick="openPamphletModal()">
            <div style="font-size:30px;">📄</div>
            <h3 style="margin:6px 0 4px 0; font-size:16px; font-weight:800;">10th Exam Guide Pamphlet</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Public exam time table, mark weightage, revision tips &amp; shareable PDF pamphlet.</p>
            <div style="margin-top:12px;"><span class="vm-mini-pill" style="padding:6px 12px; font-size:12px;">Open Pamphlet ➔</span></div>
          </div>
        </div>`;
    },

    renderAIView(container) {
      container.innerHTML = `
        <div class="vm-page-hero">
          <div>
            <h2 style="font-size:21px; font-weight:800; margin:0;">🤖 AI Teacher &amp; Answer Sheet Grader</h2>
            <div style="font-size:13px; color:var(--vm-ink-muted); margin-top:2px;">Ask Tamil/English doubts anytime or upload notebook photos for Board Exam evaluation.</div>
          </div>
          <button type="button" class="vm-btn-orange" onclick="openAITeacherModal()">💬 Ask AI Teacher Now</button>
        </div>
        <div class="vm-cards-auto">
          <div class="vm-panel-card">
            <div style="font-size:32px;">💬</div>
            <h3 style="margin:6px 0; font-size:16px; font-weight:800;">AI Doubt Solver (Voice + Text)</h3>
            <p style="font-size:13px; color:var(--vm-ink-muted);">Get simple explanations, step-by-step derivations, or memory tips in Tamil &amp; English.</p>
            <button type="button" class="vm-btn-orange" style="margin-top:12px;" onclick="openAITeacherModal()">Open AI Teacher ➔</button>
          </div>
          <div class="vm-panel-card">
            <div style="font-size:32px;">📝</div>
            <h3 style="margin:6px 0; font-size:16px; font-weight:800;">Answer Sheet Photo Grader &amp; Map Check</h3>
            <p style="font-size:13px; color:var(--vm-ink-muted);">Upload a photo or type your answer to check mark scoring and missing keywords.</p>
            <button type="button" class="vm-mini-pill" style="margin-top:12px; padding:8px 14px; font-size:12.5px;" onclick="openAnswerEvaluationModal('board_model')">Open Evaluator ➔</button>
          </div>
          <div class="vm-panel-card">
            <div style="font-size:32px;">⚙️</div>
            <h3 style="margin:6px 0; font-size:16px; font-weight:800;">Gemini API Settings</h3>
            <p style="font-size:13px; color:var(--vm-ink-muted);">Inspect AI status or enter your own Google AI Studio Gemini API key.</p>
            <button type="button" class="vm-mini-pill" style="margin-top:12px; padding:8px 14px; font-size:12.5px;" onclick="openAISettingsModal()">Open AI Settings ➔</button>
          </div>
        </div>`;
    },

    renderExamsView(container) {
      const med = this.getMediumFilter();
      const subs = getAppSubjects().filter(s => {
        if (med === 'tm') return s.id === 'tamil' || s.id === 'english' || s.id.endsWith('_tm');
        if (med === 'em') return s.id === 'tamil' || s.id === 'english' || s.id.endsWith('_em');
        return true;
      });
      container.innerHTML = `
        <div class="vm-page-hero">
          <div>
            <h2 style="font-size:21px; font-weight:800; margin:0;">📄 Public Exams (2022–2026) &amp; Mock Tests</h2>
            <div style="font-size:13px; color:var(--vm-ink-muted); margin-top:2px;">Official TN SSLC Board Papers, Repeatedly Asked clusters, Unit Mock Tests &amp; Blueprint.</div>
          </div>
          <div class="vm-medium-bar">
            <button type="button" class="vm-medium-btn ${med === 'all' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('all')">All (8)</button>
            <button type="button" class="vm-medium-btn ${med === 'tm' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('tm')">தமிழ் வழி</button>
            <button type="button" class="vm-medium-btn ${med === 'em' ? 'active' : ''}" onclick="window.DashboardUI.setMediumFilter('em')">English Med</button>
          </div>
        </div>
        ${this.renderDashboardPublicExamsBlock(med)}
        <div class="vm-section-head" style="margin:18px 0 10px 0;">
          <div class="vm-section-h">⚡ Unit Mock Test &amp; Competition Launcher</div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="vm-mini-pill" onclick="openCompetitionManualModal()">📖 Competition Rules</button>
            <button type="button" class="vm-mini-pill" onclick="openQuestionPaperPatternModal('tamil')">📋 Question Paper Blueprint</button>
          </div>
        </div>
        <div class="vm-cards-auto">
          ${subs.map(s => {
            const firstLes = s.lessons && s.lessons[0] ? s.lessons[0] : null;
            return `
              <div class="vm-panel-card" style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
                <div>
                  <div style="font-size:14.5px; font-weight:800; color:var(--vm-ink);">${s.icon || '📝'} ${esc(s.name)}</div>
                  <div style="font-size:11.5px; color:var(--vm-ink-muted);">${firstLes ? esc(firstLes.unit) : ''} Mock / Competition</div>
                </div>
                ${firstLes ? `<button type="button" class="vm-btn-orange" style="padding:7px 13px; font-size:12px;" onclick="window.DashboardUI.openLessonMock('${esc(s.id)}', '${esc(firstLes.id)}')">Start ➔</button>` : ''}
              </div>`;
          }).join('')}
        </div>`;
    },

    renderProgressView(container) {
      const stats = ProgressEngine.getQuizStats();
      const streaks = ProgressEngine.getStreaks();
      const mockScores = ProgressEngine.getDeviceMockScores();
      const subs = getAppSubjects();
      container.innerHTML = `
        <div class="vm-page-hero">
          <div>
            <h2 style="font-size:21px; font-weight:800; margin:0;">📊 My Study Progress &amp; Weak Areas</h2>
            <div style="font-size:13px; color:var(--vm-ink-muted); margin-top:2px;">Live offline tracking from MasteryTracker &amp; Mock Test attempts on this device.</div>
          </div>
          ${stats.weak > 0 ? `<button type="button" class="vm-btn-orange" onclick="openWeakPracticeModal('all')">🎯 Fix ${stats.weak} Weak Qs</button>` : ''}
        </div>
        <div class="vm-dash-layout">
          <div class="vm-dash-center">
            <div class="vm-cards-auto">
              ${subs.map(s => {
                const sm = (typeof MasteryTracker !== 'undefined') ? MasteryTracker.getSubjectMastery(s) : { pct: 0, mastered: 0, weak: 0, total: 0 };
                return `
                  <div class="vm-panel-card" style="cursor:pointer;" onclick="selectSubject('${esc(s.id)}')">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <strong style="font-size:14.5px;">${s.icon || '📘'} ${esc(s.name)}</strong>
                      <span style="font-size:13px; font-weight:800; color:#d97706;">${sm.pct}%</span>
                    </div>
                    <div class="vm-progress-track" style="height:7px; margin:9px 0;"><div class="vm-progress-fill" style="width:${sm.pct}%"></div></div>
                    <div style="display:flex; justify-content:space-between; font-size:11.5px; color:var(--vm-ink-muted); font-weight:700;">
                      <span>✅ ${sm.mastered}/${sm.total} Mastered</span>
                      <span>${sm.weak > 0 ? `🎯 ${sm.weak} Weak` : 'Good'}</span>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
          <div class="vm-dash-rail">
            ${this.renderMonthlyCalendarCard(streaks)}
            ${this.renderMockScoresCard(mockScores)}
          </div>
        </div>`;
    },

    renderAccountView(container) {
      const prof = ProgressEngine.getStudentProfile();
      const med = this.getMediumFilter();
      container.innerHTML = `
        <div class="vm-page-hero">
          <div>
            <h2 style="font-size:21px; font-weight:800; margin:0;">👤 Student Profile</h2>
            <div style="font-size:13px; color:var(--vm-ink-muted); margin-top:2px;">Saved locally for Mock Test certificates, WhatsApp challenge sharing &amp; preferred medium.</div>
          </div>
          <button type="button" class="vm-mini-pill" style="padding:7px 14px;" onclick="openShareRewardModal()">🤝 Share App with Friends</button>
        </div>
        <div class="vm-panel-card" style="max-width:620px;">
          <div style="display:flex; flex-direction:column; gap:12px;">
            <div>
              <label style="font-size:12.5px; font-weight:800; display:block; margin-bottom:4px;">Student Name (மாணவர் பெயர்):</label>
              <input id="vmAccName" class="vm-form-input" value="${esc(prof.name)}" placeholder="Enter your name">
            </div>
            <div>
              <label style="font-size:12.5px; font-weight:800; display:block; margin-bottom:4px;">School Name (பள்ளி பெயர்):</label>
              <input id="vmAccSchool" class="vm-form-input" value="${esc(prof.school)}" placeholder="e.g., Govt Higher Secondary School">
            </div>
            <div>
              <label style="font-size:12.5px; font-weight:800; display:block; margin-bottom:4px;">Preferred Medium:</label>
              <select id="vmAccMed" class="vm-form-input">
                <option value="all" ${med === 'all' ? 'selected' : ''}>Both (தமிழ் வழி + English Medium)</option>
                <option value="tm" ${med === 'tm' ? 'selected' : ''}>தமிழ் வழி (Tamil Medium)</option>
                <option value="em" ${med === 'em' ? 'selected' : ''}>English Medium</option>
              </select>
            </div>
            <button type="button" class="vm-btn-orange" style="align-self:flex-start;" onclick="window.DashboardUI.saveAccountForm()">💾 Save Profile</button>
          </div>
        </div>`;
    },

    saveAccountForm() {
      const n = (document.getElementById('vmAccName') || {}).value || '';
      const s = (document.getElementById('vmAccSchool') || {}).value || '';
      const m = (document.getElementById('vmAccMed') || {}).value || 'all';
      ProgressEngine.saveStudentProfile(n, s);
      try { localStorage.setItem(PREF_MED_KEY, m); } catch (e) {}
      if (typeof window.__vmSetMediumFilterRaw === 'function') window.__vmSetMediumFilterRaw(m);
      this.updateHeaderMeta();
      if (typeof showToast === 'function') showToast('✅ Profile saved!');
      this.navigate('dashboard');
    },

    renderSettingsHelpView(container) {
      const isDark = document.body.classList.contains('dark');
      const soundOn = localStorage.getItem('vm_mock_sound') !== 'false';
      container.innerHTML = `
        <div class="vm-page-hero">
          <div>
            <h2 style="font-size:21px; font-weight:800; margin:0;">⚙️ Settings, Guides &amp; Offline Support</h2>
            <div style="font-size:13px; color:var(--vm-ink-muted); margin-top:2px;">Theme, sound, offline PWA install, exam pamphlets, blueprints &amp; support.</div>
          </div>
        </div>
        <div class="vm-cards-auto">
          <div class="vm-panel-card">
            <h3 style="margin:0 0 6px 0; font-size:15.5px; font-weight:800;">🌓 Theme (${isDark ? 'Dark' : 'Warm Light'})</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Switch between Warm Cream Academic light theme and Dark mode.</p>
            <button type="button" class="vm-btn-orange" style="margin-top:10px; padding:7px 14px; font-size:12px;" onclick="toggleDarkMode(); window.DashboardUI.navigate('settings');">Toggle Theme</button>
          </div>
          <div class="vm-panel-card">
            <h3 style="margin:0 0 6px 0; font-size:15.5px; font-weight:800;">🔊 Quiz Sound (${soundOn ? 'On' : 'Off'})</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Audio feedback during Mock Tests and Quick Quizzes.</p>
            <button type="button" class="vm-mini-pill" style="margin-top:10px; padding:7px 14px;" onclick="window.DashboardUI.toggleSoundPref()">Toggle Sound</button>
          </div>
          <div class="vm-panel-card">
            <h3 style="margin:0 0 6px 0; font-size:15.5px; font-weight:800;">📲 Offline PWA &amp; Update</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Install the app via QR or update cached offline files.</p>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
              <button type="button" class="vm-mini-pill" style="padding:7px 12px;" onclick="openPWAInstallModal(true)">Install / QR</button>
              <button type="button" class="vm-mini-pill" style="padding:7px 12px;" onclick="forceAppRefresh()">🔄 Force Refresh</button>
            </div>
          </div>
          <div class="vm-panel-card" style="cursor:pointer;" onclick="openPamphletModal()">
            <h3 style="margin:0 0 6px 0; font-size:15.5px; font-weight:800;">📄 10th Exam Guide Pamphlet</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">Exam time table, mark distribution, study tips &amp; PDF export.</p>
            <button type="button" class="vm-mini-pill" style="margin-top:10px; padding:7px 14px;">Open Pamphlet ➔</button>
          </div>
          <div class="vm-panel-card" style="cursor:pointer;" onclick="openQuestionPaperPatternModal('tamil')">
            <h3 style="margin:0 0 6px 0; font-size:15.5px; font-weight:800;">📋 Blueprint &amp; Manual</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">View SSLC question paper mark structure and competition rules.</p>
            <div style="display:flex; gap:6px; margin-top:10px; flex-wrap:wrap;">
              <button type="button" class="vm-mini-pill" style="padding:6px 11px;">Blueprint</button>
              <button type="button" class="vm-mini-pill" style="padding:6px 11px;" onclick="event.stopPropagation(); openCompetitionManualModal();">Manual</button>
            </div>
          </div>
          ${(window.VunnalUsageMeter && window.VunnalUsageMeter.isProUnlocked()) ? `
          <div class="vm-panel-card">
            <h3 style="margin:0 0 6px 0; font-size:15.5px; font-weight:800; display:flex; align-items:center; gap:6px; flex-wrap:wrap;"><span>✅ Pro Pass Active</span><span id="vmSettingsPlanBadge" style="font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;background:rgba(22,163,74,0.14);color:#15803d;white-space:nowrap;">Unlocked</span></h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">View your pass validity and study usage summary.</p>
            <button type="button" class="vm-mini-pill" style="margin-top:10px; padding:7px 14px;" onclick="if(window.VunnalUsageMeter) window.VunnalUsageMeter.openModal()">View Pass Status</button>
          </div>
          ` : ((window.VunnalUsageMeter && (typeof window.VunnalUsageMeter.isPaymentsEnabled !== 'function' || window.VunnalUsageMeter.isPaymentsEnabled()) && typeof window.VunnalUsageMeter.shouldShowMeter === 'function' && window.VunnalUsageMeter.shouldShowMeter()) ? `
          <div class="vm-panel-card">
            <h3 style="margin:0 0 6px 0; font-size:15.5px; font-weight:800; display:flex; align-items:center; gap:6px; flex-wrap:wrap;"><span>⭐ Usage Meter &amp; Unlock</span><span id="vmSettingsPlanBadge" style="font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;background:rgba(217,119,6,0.15);color:#b45309;white-space:nowrap;">90%+ Used</span></h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted);">You reached 90%+ of today's free use. Pay <b>₹99 (Ninety Nine Only)</b> for Full Year or enter your unlock code.</p>
            <button type="button" class="vm-mini-pill" style="margin-top:10px; padding:7px 14px;" onclick="if(window.VunnalUsageMeter) window.VunnalUsageMeter.openModal()">Open Usage &amp; Pay ₹99</button>
          </div>
          ` : '')}
          <div class="vm-panel-card">
            <h3 style="margin:0 0 6px 0; font-size:15.5px; font-weight:800;">🤖 Gemini Key &amp; Contact</h3>
            <p style="font-size:12.5px; color:var(--vm-ink-muted); margin-bottom:8px;">Configure AI key or reach us:</p>
            <button type="button" class="vm-mini-pill" style="padding:6px 11px; margin-bottom:8px;" onclick="openAISettingsModal()">⚙️ Gemini API Settings</button>
            <div style="font-size:12px; font-weight:800;"><a href="mailto:simplealwaysrwin@gmail.com" style="color:#d97706;">simplealwaysrwin@gmail.com</a></div>
            <div style="font-size:12px; margin-top:4px;"><a href="https://simplealwaysrwin-lab.github.io/vunnal-mudiyum-learneasily/" target="_blank" style="color:#0284c7;">Official GitHub Website ➔</a></div>
          </div>
        </div>`;
    },

    toggleSoundPref() {
      const cur = localStorage.getItem('vm_mock_sound') !== 'false';
      try { localStorage.setItem('vm_mock_sound', cur ? 'false' : 'true'); } catch (e) {}
      if (window.MockTestEngine) window.MockTestEngine.soundEnabled = !cur;
      this.navigate('settings');
    },

    /* ------------------------------------------------------------------------
       Hook Existing Global Functions Cleanly
       ------------------------------------------------------------------------ */
    hookExistingEngines() {
      const self = this;

      if (typeof MasteryTracker !== 'undefined') {
        const origRecord = MasteryTracker.recordAnswer.bind(MasteryTracker);
        MasteryTracker.recordAnswer = function (qId, isCorrect, lessonId, subjectId) {
          const res = origRecord(qId, isCorrect, lessonId, subjectId);
          ProgressEngine.recordStudyActivity();
          return res;
        };
      }

      if (typeof window.MockTestEngine !== 'undefined' && typeof window.MockTestEngine.finishTest === 'function') {
        const origFinish = window.MockTestEngine.finishTest;
        window.MockTestEngine.finishTest = function () {
          ProgressEngine.recordStudyActivity();
          return origFinish.apply(this, arguments);
        };
      }

      if (typeof window.renderHome === 'function') {
        window.__vmOrigRenderHome = window.renderHome;
        window.renderHome = function () { self.renderHome(); };
      }
      if (typeof window.updateHomeContent === 'function') {
        window.__vmOrigUpdateHomeContent = window.updateHomeContent;
        window.updateHomeContent = function () { self.updateHomeContent(); };
      }
      if (typeof window.renderSubjectLessons === 'function') {
        const origSub = window.renderSubjectLessons;
        window.renderSubjectLessons = function () {
          self.activeNav = 'learn';
          self.renderSidebar();
          self.renderMobileNav();
          self.updateHeaderMeta('Subject Units');
          return origSub.apply(this, arguments);
        };
      }
      if (typeof window.renderLessonGuide === 'function') {
        const origLes = window.renderLessonGuide;
        window.renderLessonGuide = function () {
          self.activeNav = 'learn';
          self.renderSidebar();
          self.renderMobileNav();
          ProgressEngine.recordStudyActivity();
          self.updateHeaderMeta('Lesson Study');
          return origLes.apply(this, arguments);
        };
      }
      if (typeof window.openSubjectPublicExamHub === 'function') {
        const origPub = window.openSubjectPublicExamHub;
        window.openSubjectPublicExamHub = function () {
          self.activeNav = 'exams';
          self.renderSidebar();
          self.renderMobileNav();
          ProgressEngine.recordStudyActivity();
          self.updateHeaderMeta('Public Exam Papers');
          return origPub.apply(this, arguments);
        };
      }
      if (typeof window.toggleBookmarksView === 'function') {
        window.toggleBookmarksView = function () { self.openBookmarks(); };
      }
      if (typeof window.toggleDarkMode === 'function') {
        const origDark = window.toggleDarkMode;
        window.toggleDarkMode = function () {
          origDark();
          try {
            localStorage.setItem(THEME_KEY, document.body.classList.contains('dark') ? 'dark' : 'light');
          } catch (e) {}
        };
      }
      if (typeof window.handleHashNavigation === 'function') {
        const origHash = window.handleHashNavigation;
        window.handleHashNavigation = function () {
          const h = window.location.hash.replace(/^[#/]+/, '').trim();
          const secTabs = ['learn', 'tools', 'practice', 'ai', 'exams', 'progress', 'account', 'settings', 'help'];
          if (h === 'english_grammar' || h === 'eng_grammar' || h === 'grammar' || h.startsWith('english_grammar/') || h.startsWith('eng_grammar/') || h.startsWith('grammar/')) {
            const gParts = h.split('/');
            self.navigate('grammar', { skipHash: true, topicId: gParts[1] || null });
            return;
          }
          if (secTabs.includes(h)) {
            self.navigate(h, { skipHash: true });
            return;
          }
          if (h === 'bookmarks') {
            self.learnTab = 'bookmarks';
            self.navigate('learn', { skipHash: true });
            return;
          }
          return origHash.apply(this, arguments);
        };
      }
    },

    init() {
      if (this.ready) return;
      this.ready = true;
      const initHash = window.location.hash.replace(/^[#/]+/, '').trim();
      if (initHash === 'tm' || initHash === 'tamil_medium') {
        try { localStorage.setItem(PREF_MED_KEY, 'tm'); } catch (e) {}
      } else if (initHash === 'em' || initHash === 'english_medium') {
        try { localStorage.setItem(PREF_MED_KEY, 'em'); } catch (e) {}
      }
      const savedMed = this.getMediumFilter();
      if (typeof window.__vmSetMediumFilterRaw === 'function') {
        window.__vmSetMediumFilterRaw(savedMed);
      }
      this.buildShell();
      this.hookExistingEngines();

      const secTabs = ['learn', 'tools', 'practice', 'ai', 'exams', 'progress', 'account', 'settings', 'help'];
      if (initHash === 'english_grammar' || initHash === 'eng_grammar' || initHash === 'grammar' || initHash.startsWith('english_grammar/') || initHash.startsWith('eng_grammar/') || initHash.startsWith('grammar/')) {
        const gParts = initHash.split('/');
        this.navigate('grammar', { skipHash: true, topicId: gParts[1] || null });
        return;
      }
      if (secTabs.includes(initHash)) {
        this.navigate(initHash, { skipHash: true });
        return;
      }
      if (initHash === 'bookmarks') {
        this.learnTab = 'bookmarks';
        this.navigate('learn', { skipHash: true });
        return;
      }

      const isLessonOrExam = Boolean(document.querySelector('.guide-header-card, .lesson-list, .pub-exam-hub-container, .official-paper-sheet'));
      if (!isLessonOrExam) {
        this.renderHome();
      } else if (document.querySelector('.pub-exam-hub-container')) {
        this.activeNav = 'exams';
        this.renderSidebar();
        this.renderMobileNav();
        this.updateHeaderMeta('Public Exam Papers');
      } else {
        this.activeNav = 'learn';
        this.renderSidebar();
        this.renderMobileNav();
        this.updateHeaderMeta('Learn');
      }
    }
  };

  window.DashboardUI = DashboardUI;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => DashboardUI.init());
  } else {
    DashboardUI.init();
  }
})();
