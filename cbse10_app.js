/* ============================================================================
   Vunnal Mudiyum — CBSE Class 10 (English Medium) App Controller
   Storage keys are strictly isolated under vm_cbse10_*
   ============================================================================ */
(function () {
  'use strict';

  const STORE = {
    DONE: 'vm_cbse10_done_v1',
    BOOKMARKS: 'vm_cbse10_bookmarks_v1',
    QUIZ: 'vm_cbse10_quiz_v1',
    ACTIVITY: 'vm_cbse10_activity_v1',
    THEME: 'vm_cbse10_theme_v1',
    TRACK: 'vm_cbse10_track_v1',
    UI_STATE: 'vm_cbse10_ui_state_v1',
    FLASH: 'vm_cbse10_flash_v1',
    MOCK_NAME: 'vm_cbse10_student_name',
    MOCK_SCHOOL: 'vm_cbse10_student_school',
    MOCK_SOUND: 'vm_cbse10_mock_sound',
    MOCK_LEADER_PREFIX: 'vm_cbse10_leaderboard_',
    MCQ_STATS: 'vm_cbse10_mcq_stats_v1',
    MOCK_HISTORY: 'vm_cbse10_mock_history_v1'
  };

  const APP_BUILD_VER = '20261227_v263';
  const CBSE_APP_URL = 'https://simplealwaysrwin-lab.github.io/vunnal-mudiyum-learneasily/';
  const CBSE_MATHS_CLOSING_TEXT = 'Students, learn your 10th Standard Public Exam portions well and score 100% marks! Download the Vunnal Mudiyum – Learn Easily app and help your classmates score good marks by sharing this app.';
  const CBSE_MATHS_CLOSING_SPEECH = 'Closing message. Students, learn your 10th Standard Public Exam portions well and score 100 percent marks! Download the Vunnal Mudiyum, Learn Easily app and help your classmates score good marks by sharing this app.';

  function isCbseMathsClosingQ(ch, q) {
    if (!ch || !q) return false;
    const m = Number(q.marks) || 0;
    if (m === 4 || m === 5) return true;
    return /\b[45]\s*Marks?\b/i.test(String(q.type || ''));
  }

  function buildAutoSelfTest(ch, q) {
    if (Array.isArray(q.selfTest) && q.selfTest.length > 0) return q.selfTest;
    const m = Number(q.marks) || 0;
    const isMajor = (m === 4 || m === 5 || /\b[45]\s*Marks?\b/i.test(String(q.type || '')));
    if (!isMajor || !ch || !Array.isArray(ch.mcqs) || ch.mcqs.length < 3) return [];
    const valid = ch.mcqs.filter(it => it && it.q && Array.isArray(it.options) && it.options.length >= 2 && typeof it.ans === 'number' && it.ans >= 0 && it.ans < it.options.length);
    if (valid.length < 3) return [];
    const idStr = String(q.id || '');
    let hash = 0;
    for (let i = 0; i < idStr.length; i++) hash = (hash * 31 + idStr.charCodeAt(i)) >>> 0;
    const start = hash % valid.length;
    const step = Math.max(1, Math.floor(valid.length / 3));
    const picks = [];
    const seen = new Set();
    for (let k = 0; picks.length < 3 && k < valid.length * 2; k++) {
      const idx = (start + k * step) % valid.length;
      if (seen.has(idx)) {
        const nextIdx = (idx + 1) % valid.length;
        if (seen.has(nextIdx)) continue;
        seen.add(nextIdx);
        picks.push(valid[nextIdx]);
      } else {
        seen.add(idx);
        picks.push(valid[idx]);
      }
    }
    return picks.map((it, i) => ({
      q: `Q${i + 1}. ${String(it.q).replace(/^Q\d+\.\s*/i, '')}`,
      options: it.options.slice(),
      ans: it.ans,
      exp: it.exp || ''
    }));
  }

  try { localStorage.setItem('vm_board', 'cbse10'); } catch (e) {}
  if ('scrollRestoration' in history) {
    try { history.scrollRestoration = 'manual'; } catch (e) {}
  }

  let restoringUi = false;
  let scrollSaveTimer = null;

  const state = {
    view: 'home', // home | maths | science | chapter | blueprint | formulas | bookmarks | papers | preview
    unitFilter: 'all',
    chapterId: null,
    chapterTab: 'exam', // overview | exam | progress
    overviewSub: 'formulas', // formulas | slides | flashcards | comics
    slideIdx: 0,
    slidePlaying: false,
    slideZoom: { open: false, chId: null, idx: 0, singleSlide: null, comicMeta: null, customDeck: null, customTitle: '', loading: false, error: '', lineIdx: -1 },
    flashIdx: 0,
    flashFlipped: false,
    flashFilter: 'all', // all | review
    flashOrder: {},
    partFilter: 'all', // all | 1m | 2m | 3m | 4m | 5m | hots | ar
    blueprintSubject: 'maths', // maths | science
    formulaSubject: 'maths', // maths | science
    paperSubject: 'maths_std', // maths_std | maths_basic | science
    activePaperId: null,
    paperSecFilter: 'all', // all | A | B | C | D | E
    paperTimer: { running: false, secLeft: 10800, intervalId: null, paperId: null },
    previewSubjectId: null,
    search: '',
    openSolIds: {},
    openPracIds: {},
    quizAnswers: {}, // { chId: { qIdx: optIdx } }
    playingId: null,
    track: loadRaw(STORE.TRACK, 'standard'), // standard (041) | basic (241)
    bb: { open: false, qId: null, steps: [], idx: 0, playing: false, title: '' }
  };

  function compactBoolMap(obj) {
    const out = {};
    if (!obj || typeof obj !== 'object') return out;
    for (const k of Object.keys(obj)) {
      if (obj[k]) out[k] = true;
    }
    return out;
  }

  function normalizeChapterTab(rawTab, rawSub) {
    const validSubs = ['formulas', 'slides', 'flashcards', 'comics'];
    let overviewSub = validSubs.includes(rawSub) ? rawSub : 'formulas';
    if (rawTab === 'slides') return { chapterTab: 'overview', overviewSub: 'slides' };
    if (rawTab === 'flashcards') return { chapterTab: 'overview', overviewSub: 'flashcards' };
    if (rawTab === 'comics') return { chapterTab: 'overview', overviewSub: 'comics' };
    if (rawTab === 'concepts') return { chapterTab: 'overview', overviewSub: 'formulas' };
    if (rawTab === 'qa' || rawTab === 'exam') return { chapterTab: 'exam', overviewSub };
    if (rawTab === 'quiz' || rawTab === 'progress') return { chapterTab: 'progress', overviewSub };
    if (rawTab === 'overview') return { chapterTab: 'overview', overviewSub };
    return { chapterTab: 'exam', overviewSub };
  }

  function isOverviewSlidesOpen(chId) {
    return state.view === 'chapter' && state.chapterTab === 'overview' && state.overviewSub === 'slides' && (!chId || state.chapterId === chId);
  }

  function cbseScrollTop() {
    try {
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    } catch (e) {}
  }

  function saveUiState(scrollOverride) {
    if (restoringUi) return;
    const scrollY = (typeof scrollOverride === 'number' && isFinite(scrollOverride))
      ? Math.max(0, Math.round(scrollOverride))
      : Math.max(0, Math.round(window.scrollY || window.pageYOffset || 0));
    const snapshot = {
      view: state.view,
      unitFilter: state.unitFilter || 'all',
      chapterId: state.chapterId || null,
      chapterTab: state.chapterTab || 'overview',
      overviewSub: state.overviewSub || 'formulas',
      slideIdx: Math.max(0, Number(state.slideIdx) || 0),
      partFilter: state.partFilter || 'all',
      blueprintSubject: state.blueprintSubject === 'science' ? 'science' : 'maths',
      formulaSubject: state.formulaSubject === 'science' ? 'science' : 'maths',
      paperSubject: ['maths_std', 'maths_basic', 'science'].includes(state.paperSubject) ? state.paperSubject : 'maths_std',
      activePaperId: state.activePaperId || null,
      paperSecFilter: state.paperSecFilter || 'all',
      previewSubjectId: state.previewSubjectId || null,
      search: state.search || '',
      openSolIds: compactBoolMap(state.openSolIds),
      openPracIds: compactBoolMap(state.openPracIds),
      quizAnswers: (state.quizAnswers && typeof state.quizAnswers === 'object') ? state.quizAnswers : {},
      scrollY,
      bbQId: (state.bb && state.bb.open && state.bb.qId) ? state.bb.qId : null,
      bbIdx: (state.bb && state.bb.open) ? (state.bb.idx || 0) : 0
    };
    // Session-scoped so same-tab refreshes/SW reloads keep place without loading fresh launches at the end of a page
    try { sessionStorage.setItem(STORE.UI_STATE, JSON.stringify(snapshot)); } catch (e) {}
    try { localStorage.removeItem(STORE.UI_STATE); } catch (e) {}
  }

  function restoreUiState() {
    let saved = null;
    try {
      const raw = sessionStorage.getItem(STORE.UI_STATE);
      if (raw) saved = JSON.parse(raw);
    } catch (e) {}
    try { localStorage.removeItem(STORE.UI_STATE); } catch (e) {}
    if (!saved || typeof saved !== 'object') return { scrollY: 0, bbQId: null, bbIdx: 0 };
    const validViews = new Set(['home', 'maths', 'science', 'chapter', 'blueprint', 'formulas', 'bookmarks', 'papers', 'preview']);
    let view = validViews.has(saved.view) ? saved.view : 'home';
    const chapterId = (typeof saved.chapterId === 'string' && getChapter(saved.chapterId)) ? saved.chapterId : null;
    if (view === 'chapter' && !chapterId) view = 'home';
    const subjects = (getSyllabus().subjects || []);
    const previewSubjectId = (typeof saved.previewSubjectId === 'string' && subjects.some(s => s.id === saved.previewSubjectId))
      ? saved.previewSubjectId : null;
    if (view === 'preview' && !previewSubjectId) view = 'home';

    state.view = view;
    state.unitFilter = (typeof saved.unitFilter === 'string' && saved.unitFilter) ? saved.unitFilter : 'all';
    state.chapterId = chapterId;
    const chForTab = chapterId ? getChapter(chapterId) : null;
    const chSlidesLen = chForTab ? getChapterSlides(chForTab).length : 0;
    const normTab = normalizeChapterTab(saved.chapterTab, saved.overviewSub);
    state.chapterTab = normTab.chapterTab;
    state.overviewSub = normTab.overviewSub;
    state.slideIdx = (typeof saved.slideIdx === 'number' && isFinite(saved.slideIdx) && saved.slideIdx >= 0 && chSlidesLen > 0)
      ? Math.min(chSlidesLen - 1, Math.floor(saved.slideIdx)) : 0;
    state.slidePlaying = false;
    state.flashIdx = 0;
    state.flashFlipped = false;
    state.partFilter = (typeof saved.partFilter === 'string' && saved.partFilter) ? saved.partFilter : 'all';
    state.blueprintSubject = saved.blueprintSubject === 'science' ? 'science' : 'maths';
    state.formulaSubject = saved.formulaSubject === 'science' ? 'science' : 'maths';
    state.paperSubject = ['maths_std', 'maths_basic', 'science'].includes(saved.paperSubject) ? saved.paperSubject : 'maths_std';
    state.activePaperId = (typeof saved.activePaperId === 'string' && saved.activePaperId) ? saved.activePaperId : null;
    state.paperSecFilter = (typeof saved.paperSecFilter === 'string' && saved.paperSecFilter) ? saved.paperSecFilter : 'all';
    state.previewSubjectId = previewSubjectId;
    state.search = typeof saved.search === 'string' ? saved.search : '';
    state.openSolIds = compactBoolMap(saved.openSolIds);
    state.openPracIds = compactBoolMap(saved.openPracIds);
    if (saved.quizAnswers && typeof saved.quizAnswers === 'object' && !Array.isArray(saved.quizAnswers)) {
      state.quizAnswers = saved.quizAnswers;
    }

    const scrollY = (typeof saved.scrollY === 'number' && isFinite(saved.scrollY) && saved.scrollY > 0) ? saved.scrollY : 0;
    const bbQId = (typeof saved.bbQId === 'string' && findQuestion(saved.bbQId)) ? saved.bbQId : null;
    const bbIdx = (typeof saved.bbIdx === 'number' && isFinite(saved.bbIdx) && saved.bbIdx >= 0) ? Math.floor(saved.bbIdx) : 0;
    return { scrollY, bbQId, bbIdx };
  }

  function loadRaw(key, fallback) {
    try { const v = localStorage.getItem(key); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function saveRaw(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }
  function loadJSON(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function todayKey(d) {
    const dt = d || new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function touchActivity() {
    const dates = loadJSON(STORE.ACTIVITY, []);
    const t = todayKey();
    if (!dates.includes(t)) {
      dates.push(t);
      saveJSON(STORE.ACTIVITY, dates.slice(-180));
    }
  }

  function getStreak() {
    const set = new Set(loadJSON(STORE.ACTIVITY, []));
    let streak = 0;
    const cur = new Date();
    if (!set.has(todayKey(cur))) cur.setDate(cur.getDate() - 1);
    while (set.has(todayKey(cur))) {
      streak++;
      cur.setDate(cur.getDate() - 1);
    }
    return streak;
  }

  function getSyllabus() {
    return window.CBSE10_SYLLABUS || { subjects: [] };
  }

  function getMathsChapters() {
    const list = Array.isArray(window.CBSE10_MATHS_CHAPTERS) ? window.CBSE10_MATHS_CHAPTERS : [];
    const byNum = new Map();
    for (const ch of list) {
      if (ch && ch.num != null) byNum.set(ch.num, ch);
    }
    return Array.from(byNum.values()).sort((a, b) => a.num - b.num);
  }

  function getScienceChapters() {
    const list = Array.isArray(window.CBSE10_SCIENCE_CHAPTERS) ? window.CBSE10_SCIENCE_CHAPTERS : [];
    const byNum = new Map();
    for (const ch of list) {
      if (ch && ch.num != null) byNum.set(ch.num, ch);
    }
    return Array.from(byNum.values()).sort((a, b) => a.num - b.num);
  }

  function getAllChapters() {
    return getMathsChapters().concat(getScienceChapters());
  }

  function isScienceChapter(ch) {
    return !!(ch && (ch.subject === 'science' || String(ch.id || '').startsWith('s10_')));
  }

  function getChapter(chId) {
    return getAllChapters().find(c => c.id === chId) || null;
  }

  function findQuestion(qId) {
    if (!qId) return null;
    for (const ch of getAllChapters()) {
      const q = (ch.questions || []).find(item => item.id === qId);
      if (q) return { chapter: ch, question: q };
    }
    const m = String(qId).match(/^([a-z]+\d+_q)0*(\d+)$/i);
    if (m) {
      const normKey = (m[1] + m[2]).toLowerCase();
      for (const ch of getAllChapters()) {
        const q = (ch.questions || []).find(item => {
          const im = String(item.id || '').match(/^([a-z]+\d+_q)0*(\d+)$/i);
          return im && (im[1] + im[2]).toLowerCase() === normKey;
        });
        if (q) return { chapter: ch, question: q };
      }
    }
    return null;
  }

  /* --------------------------------------------------------------------------
     Chemical Formula Speech Expander (Case-sensitive; spells formulas cleanly
     letter-by-letter so Android/Google en-IN TTS never reads CaCO₃ as "kako 3",
     CuSO₄ as "kuso 4", Na₂SO₄ as "naaso 4", or NaCl as "nasil")
     -------------------------------------------------------------------------- */
  const SAFE_SOLO_ELEMENTS = new Set([
    'Na', 'Mg', 'Al', 'Si', 'Cl', 'Ca', 'Cr', 'Mn', 'Fe', 'Ni', 'Cu', 'Zn', 'Br', 'Ag', 'Sn', 'Ba', 'Pt', 'Au', 'Hg', 'Pb'
  ]);
  const SAFE_UPPER_FORMULAS = new Set(['KOH', 'KI', 'HF', 'KCN']);
  const ASCII_DIATOMIC = new Set(['H2', 'O2', 'N2', 'Cl2', 'Br2', 'O3']);
  const CHEM_STATE_WORDS = { s: 'solid', l: 'liquid', g: 'gas', aq: 'aqueous' };
  const CHEM_SUB_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
    'ₙ': 'n', '₊': ' plus ', '₋': ' minus '
  };
  const CHEM_SUP_DIGITS = { '²': '2', '³': '3', '⁴': '4' };
  const CHEM_ELEM_RE = /^(He|Li|Be|Ne|Na|Mg|Al|Si|Cl|Ar|Ca|Cr|Mn|Fe|Co|Ni|Cu|Zn|Br|Ag|Sn|Ba|Pt|Au|Hg|Pb|[HBCNOFPSKI])/;

  function convertChemDigits(s) {
    return s.replace(/[₀-₉ₙ₊₋]/g, c => CHEM_SUB_MAP[c] || c);
  }

  function parseChemCore(core) {
    const out = [];
    let i = 0;
    let elemCount = 0;
    let hasTwoLetterElem = false;
    let hasUnicodeSub = false;
    let hasAsciiDigitSub = false;
    let hasCharge = false;
    let hasParen = false;
    let firstElem = '';

    const lead = core.match(/^(\d+)/);
    const hasLead = !!lead;
    if (lead) {
      out.push(lead[1]);
      i += lead[1].length;
      if (i >= core.length) return null;
    }

    const coreNoLead = core.slice(i);
    const parenStack = [];
    while (i < core.length) {
      const ch = core[i];
      if (ch === '(') {
        parenStack.push(true);
        hasParen = true;
        if (out.length) out.push(',');
        i++;
        continue;
      }
      if (ch === ')') {
        if (!parenStack.length) return null;
        parenStack.pop();
        i++;
        const cnt = core.slice(i).match(/^([₀-₉]+|\d+)/);
        if (cnt) {
          if (/[₀-₉]/.test(cnt[1])) hasUnicodeSub = true;
          else hasAsciiDigitSub = true;
          out.push(', ' + convertChemDigits(cnt[1]));
          i += cnt[1].length;
        }
        continue;
      }
      const em = core.slice(i).match(CHEM_ELEM_RE);
      if (!em) return null;
      const sym = em[1];
      if (!firstElem) firstElem = sym;
      if (sym.length === 2) hasTwoLetterElem = true;
      elemCount++;
      out.push(sym.toUpperCase().split('').join(' '));
      i += sym.length;

      const sub = core.slice(i).match(/^([₀-₉]+(?:[ₙ₊₋₀-₉]*)|ₙ[ₙ₊₋₀-₉]*|\d+)/);
      if (sub) {
        if (/[₀-₉ₙ₊₋]/.test(sub[1])) hasUnicodeSub = true;
        else hasAsciiDigitSub = true;
        out.push(convertChemDigits(sub[1]).trim());
        i += sub[1].length;
      }
      const chg = core.slice(i).match(/^([²³⁴]?[⁺⁻])/);
      if (chg) {
        const supD = chg[1].length === 2 ? (CHEM_SUP_DIGITS[chg[1][0]] || '') : '';
        const sign = chg[1].endsWith('⁺') ? 'plus' : 'minus';
        out.push((supD ? supD + ' ' : '') + sign);
        i += chg[1].length;
        hasCharge = true;
      }
    }
    if (parenStack.length !== 0 || elemCount === 0) return null;
    return {
      text: out.join(' ').replace(/\s+/g, ' ').trim(),
      elemCount,
      hasTwoLetterElem,
      hasUnicodeSub,
      hasAsciiDigitSub,
      hasCharge,
      hasParen,
      hasLead,
      firstElem,
      coreNoLead
    };
  }

  function expandChemicalFormulasForSpeech(input) {
    let text = String(input);

    // Subatomic electron / proton notation: 10e⁻, 2e⁻, e⁻, 6p⁺
    text = text.replace(/(?<![A-Za-z0-9_])(\d*)([ep])([⁺⁻])(?![A-Za-z0-9_])/g, (_, num, part, sign) => {
      return `${num ? num + ' ' : ''}${part} ${sign === '⁺' ? 'plus' : 'minus'}`;
    });

    // Blood-group alleles like Iᴬ, Iᴮ, Iᴼ
    text = text.replace(/(?<![A-Za-z])I([ᴬᴮᴼ]+)/g, (_, sup) => {
      const m = { 'ᴬ': 'A', 'ᴮ': 'B', 'ᴼ': 'O' };
      return 'I ' + sup.split('').map(c => m[c] || c).join(' ') + ' ';
    });

    // Standalone fractional water of crystallisation (e.g. 1½H₂O, ½H₂O)
    text = text.replace(/(?<![A-Za-z0-9_·])(\d*)½(H[₂2]O)(?![A-Za-z0-9_])/g, (_, num) => {
      return `${num ? num + ' and a half' : 'one half'} H 2 O`;
    });

    const chemTokenRe = /(?<![A-Za-z0-9_])(\d*(?:[A-Z][a-z]?[₀-₉ₙ₊₋\d]*(?:[²³⁴]?[⁺⁻])?|\([A-Za-z₀-₉\d⁺⁻]+\)[₀-₉\d]+|\([A-Za-z₀-₉\d]+(?:[²³⁴]?[⁺⁻])\)[₀-₉\d]*)+)(?:·(\d*½|x|\d+)?(H[₂2]O))?(?:\((aq|s|l|g)\))?(?![A-Za-z0-9_])/g;

    return text.replace(chemTokenRe, (full, core, hydCoeff, hydWater, stateCode, offset, src) => {
      const p = parseChemCore(core);
      if (!p) return full;
      const hasHydrate = !!hydWater;
      const hasState = !!stateCode;
      const isSimple = !p.hasUnicodeSub && !p.hasAsciiDigitSub && !p.hasParen && !p.hasCharge && !hasHydrate && !hasState;

      let accept = false;
      if (hasHydrate || hasState || p.hasCharge || p.hasParen) {
        // Require a sensible base for state/hydrate/charge/paren tokens
        accept = p.elemCount >= 2 || SAFE_SOLO_ELEMENTS.has(p.firstElem) || p.hasUnicodeSub || p.hasCharge || p.hasParen;
      } else if (p.elemCount >= 2) {
        // Bare multi-element tokens without digits must have a 2-letter symbol or be an allowlisted formula
        // so English ALL-CAPS words (NO, SO, CO, OH, IN, SIN, CBSE, ATP, DNA, LHS, RHS) are never mangled.
        accept = p.hasUnicodeSub || p.hasAsciiDigitSub || p.hasTwoLetterElem || SAFE_UPPER_FORMULAS.has(p.coreNoLead);
      } else if (p.elemCount === 1) {
        // Single-element tokens: accept safe symbols (Fe, Cu, Zn...), Unicode subscripts (O₂, H₂, Cl₂),
        // or known ASCII diatomics (H2, O2, N2, Cl2, Br2, I2, F2, O3). Excludes F1/F2, I1/I2, 2F, 5N, 373K.
        accept = SAFE_SOLO_ELEMENTS.has(p.firstElem) || p.hasUnicodeSub || ASCII_DIATOMIC.has(p.coreNoLead);
      }
      if (!accept) return full;

      let spoken = p.text;
      if (isSimple && p.hasLead && p.elemCount === 1 && !SAFE_SOLO_ELEMENTS.has(p.firstElem)) return full;

      if (hydWater) {
        let hc = '';
        if (hydCoeff) {
          if (hydCoeff === '½') hc = 'one half ';
          else if (hydCoeff.endsWith('½')) hc = `${hydCoeff.slice(0, -1)} and a half `;
          else hc = `${hydCoeff} `;
        }
        spoken += ` dot ${hc}H 2 O`;
      }
      if (stateCode && CHEM_STATE_WORDS[stateCode]) {
        spoken += ` ${CHEM_STATE_WORDS[stateCode]}`;
      }
      const prevCh = offset > 0 ? src[offset - 1] : '';
      const nextCh = offset + full.length < src.length ? src[offset + full.length] : '';
      const leadSp = (!prevCh || /[\s(\[{]/.test(prevCh)) ? '' : ' ';
      const trailSp = (!nextCh || /[\s,.:;?!)\]}]/.test(nextCh)) ? '' : ' ';
      return `${leadSp}${spoken}${trailSp}`;
    });
  }

  const ROMAN_SPEECH_MAP = {
    i: 'one', ii: 'two', iii: 'three', iv: 'four', v: 'five',
    vi: 'six', vii: 'seven', viii: 'eight', ix: 'nine', x: 'ten',
    xi: 'eleven', xii: 'twelve'
  };
  const ROMAN_DIRECT_PREV_RE = /\b(?:step|part|sub[\s-]*part|subpart|answer|ans|case|question|q\.?\s*\d*|equation|eqn|eq|reaction|point|item|option|statement|condition|law|rule|identity|formula|method|way|no\.?|number|sec(?:tion)?|figure|fig|row|column|in|from|by|using|for|of|with|to|into|see|check|verify|prove|proved|compare|comparing|combine|combining|add|adding|subtract|subtracting|multiply|multiplying|divide|dividing|substitute|substituting|put|putting)\s*$/i;
  const ROMAN_FOLLOW_CONN_RE = /^\s*(?:[,.:;?!)\]]|$|(?:and|or|gives|implies|equals|plus|minus|to)\b|&)/i;

  function expandRomanNumeralsForSpeech(input) {
    let text = String(input);
    // Chemical oxidation states: Copper(II), iron(III), Lead(II), Tin(IV), etc. (does not affect current (I) or voltage (V))
    text = text.replace(/\b(Copper|Iron|Lead|Tin|Mercury|Manganese|Cobalt|Nickel|Gold|Silver|Chromium|Vanadium|Sulphur|Sulfur|Nitrogen|Carbon|Chlorine|Phosphorus|Platinum|Zinc|Titanium)\s*\(\s*(VII|VI|IV|III|II|V|I)\s*\)/gi, (full, elem, rom) => {
      if (rom !== rom.toUpperCase()) return full;
      const w = ROMAN_SPEECH_MAP[rom.toLowerCase()];
      return w ? `${elem} ${w}` : full;
    });
    // Structural labels followed by uppercase Roman numerals: Class I, Class XII, Unit I, PART II, Quadrant IV, etc.
    // Case-sensitive on the Roman numeral so algebraic labels like "Group x" are never touched.
    text = text.replace(/\b(Class|Part|PART|Unit|UNIT|Type|Group|Quadrant|Case|Stage|Tier|Section|SECTION|Sec|Period|Chapter|Ch|Fig|Activity|Table|Paper|Term|Generation|Step)\s+(XII|XI|IX|VIII|VII|VI|IV|III|II|X|V|I)\b/g, (full, lbl, rom) => {
      const w = ROMAN_SPEECH_MAP[rom.toLowerCase()];
      return w ? `${lbl} ${w}` : full;
    });
    // Contextual (v) / (x) sub-question markers (e.g. Q4(v), part (v)), leaving p(x) and speed (v) intact
    text = text.replace(/\b(Q\.?\s*\d+)\s*\(\s*(v|x)\s*\)/gi, (_, qLbl, rom) => `${qLbl} part ${ROMAN_SPEECH_MAP[rom.toLowerCase()]}`);
    text = text.replace(/\b(step|part|sub[\s-]*part|subpart|answer|ans|case|equation|eqn|eq|reaction|point|item|option|statement|condition|law|rule)\s*\(\s*(v|x)\s*\)/gi, (_, lbl, rom) => `${lbl} ${ROMAN_SPEECH_MAP[rom.toLowerCase()]}`);
    // Parenthesized lowercase Roman sub-question markers: (i), (ii), (iii), (iv), (vi), (vii), (viii), (ix)
    // Intentionally excludes standalone (v) (velocity), (x) (variable), (I) (current), and (V) (voltage).
    text = text.replace(/\(\s*(ix|viii|vii|vi|iv|iii|ii|i)\s*\)/g, (full, rom, offset, src) => {
      const word = ROMAN_SPEECH_MAP[rom];
      if (!word) return full;
      const before = src.slice(Math.max(0, offset - 28), offset);
      const after = src.slice(offset + full.length, offset + full.length + 20);
      const prevChar = offset > 0 ? src[offset - 1] : '';
      const lead = (!prevChar || /[\s,;:.(\[{]/.test(prevChar)) ? '' : ' ';
      const skipComma = ROMAN_DIRECT_PREV_RE.test(before) || ROMAN_FOLLOW_CONN_RE.test(after);
      const trail = skipComma ? '' : ',';
      return `${lead}${word}${trail}`;
    });
    return text;
  }

  function expandRatiosForSpeech(input) {
    let text = String(input);
    // Unspaced subscripted variable ratios like a₁:b₁ (before subscript conversion)
    text = text.replace(/([a-zA-Z][₀-₉]):([a-zA-Z][₀-₉])/g, '$1 is to $2');
    // Unspaced chained numeric ratios (skipping clock times followed by AM/PM)
    let prev;
    do {
      prev = text;
      text = text.replace(/(?<![A-Za-z0-9_])(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)(?![A-Za-z0-9_])(?!\s*(?:AM|PM|a\.m\.|p\.m\.)\b)/g, '$1 is to $2');
    } while (text !== prev);
    // Unspaced short genotype/symbol ratios like GG:Gg, GG:Gg:gg
    do {
      prev = text;
      text = text.replace(/(?<![A-Za-z0-9_])([A-Za-z]{1,2}):([A-Za-z]{1,2})(?![A-Za-z0-9_:/])/g, '$1 is to $2');
    } while (text !== prev);
    // Spaced ratios: "2 : 1", "H₂ : O₂", "9 : 3 : 3 : 1", "AP : PB", "LCM : HCF", "1 TT : 2 Tt : 1 tt"
    do {
      prev = text;
      text = text.replace(/(\S)[ \t]+:[ \t]+(\S)/g, '$1 is to $2');
    } while (text !== prev);
    return text;
  }

  /* --------------------------------------------------------------------------
     TTS Speech Cleaner (English — Fixed hyphen-as-minus & rich math reading)
     -------------------------------------------------------------------------- */
  const MATH_SLASH_TOKENS = new Set([
    'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'cosec', 'log', 'ln', 'exp',
    'theta', 'alpha', 'beta', 'pi', 'rho', 'lambda', 'sigma', 'omega',
    'squared', 'cubed', 'inverse', 'bar',
    'opposite', 'adjacent', 'hypotenuse', 'opp', 'adj', 'hyp',
    'numerator', 'denominator', 'favorable', 'favourable', 'outcomes',
    'sine', 'cosine', 'tangent'
  ]);
  const NON_GEOM_2CAP = new Set([
    'AC', 'DC', 'AM', 'PM', 'PH', 'ON', 'IN', 'NO', 'OR', 'SO',
    'IF', 'AT', 'BY', 'TO', 'OF', 'AS', 'IS', 'HE', 'IT', 'WE',
    'US', 'ME', 'MY', 'UP', 'GO', 'DO', 'SA', 'LA'
  ]);
  const SLASH_RATE_RULES = [
    [/(?<![a-zA-Z])km\s*\/\s*(?:hr|h)\b/gi, ' kilometres per hour '],
    [/(?<![a-zA-Z])m\s*\/\s*s\s+squared\b/gi, ' metres per second squared '],
    [/(?<![a-zA-Z])m\s*\/\s*s\b/gi, ' metres per second '],
    [/(?<![a-zA-Z])cm\s*\/\s*s\b/gi, ' centimetres per second '],
    [/(?<![a-zA-Z])kWh\s*\/\s*day\b/gi, ' kilowatt hours per day '],
    [/(?<![a-zA-Z])kJ\s*\/\s*(?:sec|s)\b/gi, ' kilojoules per second '],
    [/(?<![a-zA-Z])J\s*\/\s*(?:sec|s)\b/g, ' joules per second '],
    [/(?<![a-zA-Z])C\s*\/\s*(?:sec|s)\b/g, ' coulombs per second '],
    [/(?<![a-zA-Z])V\s*\/\s*A\b/g, ' volts per ampere '],
    [/(?<![a-zA-Z])g\s*\/\s*cm\s+cubed\b/gi, ' grams per centimetre cubed '],
    [/(?<![a-zA-Z])kg\s*\/\s*m\s+cubed\b/gi, ' kilograms per metre cubed '],
    [/degrees\s*\/\s*(?:min|hr|h)\b/gi, m => (/min/i.test(m) ? ' degrees per minute ' : ' degrees per hour ')],
    [/\bmin\s*\/\s*round\b/gi, ' minutes per round '],
    [/\b(reversals|times|cycles|beats)\s*\/\s*(?:sec|s)\b/gi, ' $1 per second '],
    [/\b(days|hours|mins|minutes|students|books|items|units|rupees)\s*\/\s*(day|hour|hr|week|month|year|book|item|unit|student|person)\b/gi, ' $1 per $2 ']
  ];

  function normalizeSlashesForSpeech(text) {
    if (!text || text.indexOf('/') === -1) return text;
    // Preserve calendar dates like 28/12/2026 while converting math & unit slashes.
    const savedDates = [];
    text = text.replace(/\b(\d{1,2})\/(\d{1,2})\/(\d{2,4})\b/g, m => {
      savedDates.push(m);
      return `__CB_DATE_${savedDates.length - 1}__`;
    });

    text = text
      .replace(/\(\s*(?:\+|plus)\s*\/\s*(?:[-\u2212]|minus)\s*\)/gi, ' plus or minus ')
      .replace(/\bv\s*\/\s*s\b/gi, ' versus ')
      .replace(/\band\s*\/\s*or\b/gi, ' and or ');

    for (const [re, rep] of SLASH_RATE_RULES) {
      text = text.replace(re, rep);
    }

    text = text.replace(/\b(distance|displacement|work|charge|force|mass|rise|height)\s*\/\s*(time|area|volume|charge|run|shadow)\b/gi, ' $1 divided by $2 ');

    // Geometry line-segment ratios like AD/DB or AB/PQ (strictly 2 uppercase letters each)
    text = text.replace(/(?<![a-zA-Z])([A-Z]{2})\s*\/\s*([A-Z]{2})(?![a-zA-Z])/g, (m, a, b) => {
      if (NON_GEOM_2CAP.has(a) || NON_GEOM_2CAP.has(b)) return `${a} or ${b}`;
      return ` ${a[0]} ${a[1]} divided by ${b[0]} ${b[1]} `;
    });

    // Distinguish trig/math token slashes from prose word alternatives (HOTS/COMPETENCY, acid/base)
    text = text.replace(/\b([a-zA-Z]+)\s*\/\s*([a-zA-Z]+)\b/g, (m, a, b) => {
      if (MATH_SLASH_TOKENS.has(a.toLowerCase()) || MATH_SLASH_TOKENS.has(b.toLowerCase())) {
        return ` ${a} divided by ${b} `;
      }
      if (a.length >= 2 && b.length >= 2) return ` ${a} or ${b} `;
      return ` ${a} divided by ${b} `;
    });

    // Remaining expressions (300/x, 300/(x + 5), a 1/a 2, 1.5/3, (-10)/(-30), 22/7, etc.)
    text = text.replace(/\s*\/\s*/g, ' divided by ');

    if (savedDates.length) {
      text = text.replace(/__CB_DATE_(\d+)__/g, (_, i) => savedDates[Number(i)]);
    }
    return text;
  }

  function formatMathForSpeech(rawHtml) {
    if (!rawHtml) return '';
    let text = String(rawHtml)
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<span\s+class=["']frac["']>\s*<span\s+class=["']num["']>([\s\S]*?)<\/span>\s*<span\s+class=["']den["']>([\s\S]*?)<\/span>\s*<\/span>/gi, ' $1 divided by $2 ')
      .replace(/<\/td>\s*<td[^>]*>/gi, ', ')
      .replace(/<\/th>\s*<th[^>]*>/gi, ', ')
      .replace(/<\/tr>/gi, '. ')
      .replace(/<br\s*\/?>/gi, '. ')
      .replace(/<\/(p|div|li|h1|h2|h3|h4|table)>/gi, '. ')
      .replace(/<\/?(?:b|strong|i|em|u|sub|sup|small)>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&times;/g, '×')
      .replace(/&divide;/g, '÷')
      .replace(/&minus;/g, '−')
      .replace(/&ne;/g, '≠')
      .replace(/&le;/g, '≤')
      .replace(/&ge;/g, '≥');

    // Expand ratio colons (2 : 1, 2:1, H₂ : O₂, 9:3:3:1, a₁:b₁, GG:Gg) BEFORE chemical/subscript expansion
    text = expandRatiosForSpeech(text);

    // Expand chemical formulas BEFORE subscript/hydrate/charge replacement
    text = expandChemicalFormulasForSpeech(text);

    // Superscripts & subscripts
    const subMap = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', 'ᵢ': 'i', 'ₚ': 'p', 'ₛ': 's', '₊': ' plus ', '₋': ' minus ' };
    text = text.replace(/[₀-₉ₙᵢₚₛ₊₋]+/g, m => ' ' + m.split('').map(c => subMap[c] || c).join('') + ' ');
    text = text.replace(/²/g, ' squared ').replace(/³/g, ' cubed ').replace(/ⁿ/g, ' to the power of n ');
    text = text.replace(/⁻¹/g, ' inverse ');
    text = text.replace(/⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, d) => {
      const sm = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
      return ' to the power of minus ' + d.split('').map(c => sm[c] || c).join('') + ' ';
    });
    text = text.replace(/⁴/g, ' to the power of 4 ').replace(/⁵/g, ' to the power of 5 ');
    text = text.replace(/[⁶⁷⁸⁹]/g, c => ' to the power of ' + ({ '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' }[c] || c) + ' ');
    text = text.replace(/½/g, ' one half ').replace(/¼/g, ' one fourth ');
    text = text.replace(/x̄/g, ' x bar ').replace(/Ē/g, ' E bar ');

    // Math symbols
    text = text
      .replace(/√\(([^)]+)\)/g, ' square root of $1 ')
      .replace(/√\[([^\]]+)\]/g, ' square root of $1 ')
      .replace(/√(\d+|[a-zA-Z])/g, ' square root of $1 ')
      .replace(/√/g, ' square root ')
      .replace(/π/g, ' pi ')
      .replace(/θ/g, ' theta ')
      .replace(/α/g, ' alpha ')
      .replace(/β/g, ' beta ')
      .replace(/ρ/g, ' rho ')
      .replace(/λ/g, ' lambda ')
      .replace(/Ω/g, ' ohms ')
      .replace(/µ/g, ' micro ')
      .replace(/∝/g, ' is proportional to ')
      .replace(/⇌/g, ' is in equilibrium with ')
      .replace(/⁻¹/g, ' inverse ')
      .replace(/⁺/g, ' plus ')
      .replace(/⁻/g, ' minus ')
      .replace(/↑/g, ' gas evolved ')
      .replace(/↓/g, ' precipitate ')
      .replace(/Σ/g, ' sigma ')
      .replace(/Δ/g, ' triangle ')
      .replace(/∠/g, ' angle ')
      .replace(/⊥/g, ' is perpendicular to ')
      .replace(/∥/g, ' is parallel to ')
      .replace(/≅/g, ' is congruent to ')
      .replace(/~/g, ' is similar to ')
      .replace(/⇒/g, ' implies ')
      .replace(/→/g, ' gives ')
      .replace(/∴/g, ' therefore ')
      .replace(/≠/g, ' is not equal to ')
      .replace(/≤/g, ' is less than or equal to ')
      .replace(/≥/g, ' is greater than or equal to ')
      .replace(/≈/g, ' is approximately equal to ')
      .replace(/±/g, ' plus or minus ')
      .replace(/°C/g, ' degrees Celsius ')
      .replace(/°F/g, ' degrees Fahrenheit ')
      .replace(/°/g, ' degrees ')
      .replace(/×/g, ' multiplied by ')
      .replace(/·/g, ' into ')
      .replace(/÷/g, ' divided by ')
      .replace(/=/g, ' equals ')
      .replace(/\+/g, ' plus ');

    // Strip digit-grouping commas (1,500 -> 1500) without touching ordered pairs like (2,3), then expand ₹
    text = text
      .replace(/(\d),(?=(?:\d{2},)*\d{3}\b)/g, '$1')
      .replace(/₹\s*(\d+(?:\.\d+)?)/g, ' rupees $1 ')
      .replace(/₹/g, ' rupees ');

    // Function notation (before squared/minus expansion so p(x² + x) stays multiplication)
    text = text.replace(/(^|[^a-zA-Z0-9_])([fghqP])\s*\(([^()]{1,28})\)/g, '$1$2 of $3');
    text = text.replace(/(^|[^a-zA-Z0-9_])p\s*\(\s*([-\u2212]?\s*[a-zA-Z0-9]+(?:\s*\/\s*\d+)?)\s*\)/g, '$1p of $2');

    // Ordered pairs like (-5, 7) and (0.5, -1.5) before minus/decimal expansion
    text = text.replace(/\(\s*([-\u2212]?\d+(?:\.\d+)?)\s*,\s*([-\u2212]?\d+(?:\.\d+)?)\s*\)/g, (m, a, b) => {
      const ca = a.replace(/^[-\u2212]/, 'minus ');
      const cb = b.replace(/^[-\u2212]/, 'minus ');
      return ` ordered pair ${ca} comma ${cb} `;
    });

    // Hyphenated compound words & word-digit labels (NEVER spoken as "minus"!)
    text = text.replace(/(\d+(?:st|nd|rd|th)?)[-\u2212\u2013\u2014]([a-zA-Z]{2,})/gi, '$1 $2');
    text = text.replace(/([a-zA-Z]{2,})[-\u2212\u2013\u2014](?=[a-zA-Z])/g, '$1 ');
    text = text.replace(/([a-zA-Z])[-\u2212\u2013\u2014](?=[a-zA-Z]{2,})/g, '$1 ');
    text = text.replace(/\b(Sec|Part|Unit|Type|Vol|Fig|Eq|Ref|Ch|No)[-\u2212\u2013\u2014](?=\d)/g, '$1 ');
    text = text.replace(/(\b(?!(?:sin|cos|tan|cot|sec|csc|cosec|log|mod|ln|exp|gcd|lcm|hcf|LHS|RHS)\b)[a-zA-Z]{2,})[-\u2212\u2013\u2014](?=\d)/gi, '$1 ');

    // Year & class interval ranges (e.g. 2026–27, 40–55, 10–25)
    text = text.replace(/\b(\d{1,4})\s*[\u2013\u2014]\s*(\d{1,4})\b/g, '$1 to $2');

    // Spaced title dashes (e.g. PART - II, Section - 1, Examination - 2026)
    const mathOpWords = 'sin|cos|tan|cot|sec|csc|cosec|log|mod|GCD|LCM|HCF|LHS|RHS|squared|cubed|power|minus|plus|equals|into|divided|multiplied|root';
    text = text.replace(new RegExp(`(\\b(?!(?:${mathOpWords})\\b)[a-zA-Z]{3,})\\s+[-\\u2212\\u2013\\u2014]+\\s+(?=(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\\b)`, 'g'), '$1 ');
    text = text.replace(/(\b[a-zA-Z]{3,})\s+[-\u2212\u2013\u2014]+\s+(?=(?:1[5-9]\d{2}|20\d{2})\b)/g, '$1, ');
    text = text.replace(new RegExp(`(\\b(?!(?:${mathOpWords})\\b)[a-zA-Z]{3,})\\s+-\\s+(?=(?!(?:${mathOpWords})\\b)[a-zA-Z]{3,})`, 'g'), '$1, ');
    text = text.replace(/\s+[\u2013\u2014]+\s+/g, ', ');

    // Real mathematical minus & negative numbers
    text = text.replace(/(^|[\s\(=+,\[\{])\s*[-\u2212]\s*(\d+(?:\.\d+)?|[a-zA-Z](?![a-zA-Z]))/g, '$1 minus $2 ');
    text = text.replace(/([a-zA-Z\d\)\]]+)\s*[-\u2212]\s*(?=[a-zA-Z\d\(\[])/g, '$1 minus ');

    // Final safety strip of any bare hyphen/dash/symbol
    text = text.replace(/[-\u2212\u2013\u2014]/g, ' ');
    text = text.replace(/[✓✗•▪]/g, ', ');
    // Strip Unicode emojis, ZWJ & variation selectors so TTS never reads emoji names
    // (e.g. "clipboard" for 📋, "man teacher" for 👨‍🏫, "pencil" for ✏️)
    text = text.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2300}-\u{23FF}\u200D\u20E3\uFE00-\uFE0F]/gu, ' ');

    // Expand decimals digit-by-digit after point (0.05 -> 0 point 0 5) BEFORE slash & zero passes
    text = text.replace(/(\d*)\.(\d+)/g, (_, a, b) => (a ? `${a} ` : '') + 'point ' + b.split('').join(' '));

    // Convert all division/ratio/unit/alternative slashes after minus & decimal expansion
    text = normalizeSlashesForSpeech(text);

    // Speak standalone 0 as "zero" so Google en-IN does not read bare 0 (like = 0, p(0), 0.05) as "o"
    text = text
      .replace(/(?<![:\d])\b0(?=[a-zA-Z])(?!(?:th|st|nd|rd)\b)/g, 'zero ')
      .replace(/(?<![:\d])\b0\b(?!\s*:\d|\d)/g, 'zero');
    // Expand ampersands, spoken abbreviations, and Roman numerals for clear voice narration
    text = text.replace(/(\s)&(\s)/g, '$1and$2');
    text = text
      .replace(/\bEqns\.?\b/gi, 'equations')
      .replace(/\bEqn\.?\b/gi, 'equation')
      .replace(/\bEq\.?(?=\s*[\(\d])/gi, 'equation ')
      .replace(/\b(\d+)\s*vol\.?\b/gi, (_, n) => `${n} ${n === '1' ? 'volume' : 'volumes'}`)
      .replace(/\bVol\.?\b/gi, 'volume')
      .replace(/\bDecomp\.?\b/gi, 'decomposition')
      .replace(/\bDisp\.?\b/gi, 'displacement')
      .replace(/\bComb(?=\s+and\b)/gi, 'combination')
      .replace(/\bCatHode\b/g, 'cathode')
      .replace(/(?<![A-Za-z])e\.\s*g\.?\s*,?/gi, 'for example, ')
      .replace(/(?<![A-Za-z])eg\.\s*,?/gi, 'for example, ')
      .replace(/(?<![A-Za-z])eg(?=\s|,|:|\)|\]|$)/gi, 'for example, ')
      .replace(/(?<![A-Za-z])i\.\s*e\.?\s*,?/gi, 'that is, ')
      .replace(/\bvs\.?(?=\s|,|;|:|\)|\]|$)/gi, 'versus')
      .replace(/\betc\.?(?=\s|,|;|:|\)|\]|$)/gi, 'et cetera');
    text = expandRomanNumeralsForSpeech(text);

    // Prevent Android/Google TTS from expanding "No." (word, not before digits) to "number" and smooth Ezhil
    text = text.replace(/\bEzhil\b/gi, 'Elil')
      .replace(/\bNo\.+(?!\s*\d)/gi, 'no,')
      .replace(/\bno,\s*\.+/gi, 'no,');
    text = text.replace(/,\s*,+/g, ', ').replace(/,\s*\./g, '.').replace(/\s*\.\s*/g, '. ').replace(/\.{2,}/g, '. ').replace(/\s*,\s*/g, ', ').replace(/[\.,:;\s\-]+$/, '').replace(/\s+/g, ' ').trim();
    return text;
  }

  function pickEnglishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find(v => /en[-_]IN/i.test(v.lang)) ||
      voices.find(v => /india|heera|ravi|neerja/i.test(v.name)) ||
      voices.find(v => /en[-_]GB/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      null
    );
  }

  let speechSeq = 0;

  function getActiveZoomSlideDialogue() {
    if (typeof state === 'undefined' || !state.slideZoom || !state.slideZoom.open || !state.slideZoom.comicMeta) return [];
    const deck = Array.isArray(state.slideZoom.customDeck) ? state.slideZoom.customDeck : [];
    const sl = deck[state.slideZoom.idx];
    return (sl && Array.isArray(sl.dialogue) && sl.dialogue.length) ? sl.dialogue : [];
  }

  function stopSpeech() {
    speechSeq++;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    state.playingId = null;
    state.slidePlaying = false;
    if (typeof state !== 'undefined' && state.slideZoom) state.slideZoom.lineIdx = -1;
    document.querySelectorAll('.comic-line.speaking').forEach(el => el.classList.remove('speaking'));
    document.querySelectorAll('.act-btn.listen.playing').forEach(b => {
      b.classList.remove('playing');
      b.innerHTML = '🔊 Listen';
    });
    const spBtn = document.getElementById('cbseSlidePlayBtn');
    if (spBtn) spBtn.textContent = '▶ Voice Explain';
    const zpBtn = document.getElementById('cbseZoomPlayBtn');
    if (zpBtn) zpBtn.textContent = getActiveZoomSlideDialogue().length ? '▶ Play Conversation' : '▶ Voice Explain';
  }

  function speakText(text, opts) {
    const clean = formatMathForSpeech(text);
    if (!clean || !('speechSynthesis' in window)) {
      if (opts && opts.onDone) opts.onDone();
      return;
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'en-IN';
    u.rate = (opts && opts.rate) || 0.88;
    u.pitch = (opts && typeof opts.pitch === 'number') ? opts.pitch : 1.0;
    const v = pickEnglishVoice();
    if (v) u.voice = v;
    u.onend = () => { if (opts && opts.onDone) opts.onDone(); };
    u.onerror = (ev) => {
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
      if (opts && opts.onError) { opts.onError(ev); return; }
      if (opts && opts.onDone) opts.onDone();
    };
    window.speechSynthesis.speak(u);
  }

  window.cbseListenQuestion = function (qId) {
    if (state.playingId === qId) {
      stopSpeech();
      return;
    }
    stopSpeech();
    const found = findQuestion(qId);
    if (!found) return;
    state.playingId = qId;
    const btn = document.querySelector(`[data-listen-id="${qId}"]`);
    if (btn) {
      btn.classList.add('playing');
      btn.innerHTML = '⏹ Stop';
    }
    touchActivity();
    const extraTeacher = found.question.teacherNote ? `. Teacher Explanation. ${found.question.teacherNote}` : '';
    const spoken = `Question. ${found.question.q}. Solution. ${found.question.ans}${extraTeacher}`;
    speakText(spoken, {
      onDone: () => {
        if (state.playingId === qId) stopSpeech();
      }
    });
  };

  window.cbseListenFormula = function (text) {
    stopSpeech();
    speakText(text);
  };

  /* --------------------------------------------------------------------------
     In-App Video Solution Modal (YouTube + Direct MP4 fallback)
     -------------------------------------------------------------------------- */
  window.openCbseVideo = function (qId) {
    stopSpeech();
    const found = findQuestion(qId);
    const vidSrc = found && found.question ? (found.question.videoUrl || found.question.videoFile) : '';
    if (!vidSrc) return;
    const modal = document.getElementById('cbseVideoModal');
    const wrap = document.getElementById('cbseVideoFrameWrap');
    const titleEl = document.getElementById('cbseVideoTitle');
    const extEl = document.getElementById('cbseVideoExtLink');
    if (!modal || !wrap) return;
    const plainQ = String(found.question.q || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (titleEl) titleEl.textContent = `Video Solution — ${plainQ.slice(0, 72)}`;
    const m = vidSrc.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
    if (m && m[1]) {
      if (extEl) {
        extEl.href = vidSrc;
        extEl.style.display = 'inline-flex';
      }
      wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&controls=1&playsinline=1" title="Video Solution" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe>`;
    } else if (/\.mp4(?:[?#].*)?$/i.test(vidSrc)) {
      if (extEl) extEl.style.display = 'none';
      wrap.innerHTML = '';
      const vid = document.createElement('video');
      vid.id = 'cbseMp4Player';
      vid.controls = true;
      vid.autoplay = true;
      vid.playsInline = true;
      vid.preload = 'auto';
      vid.setAttribute('playsinline', '');
      vid.setAttribute('webkit-playsinline', '');
      vid.setAttribute('controlslist', 'nodownload');
      vid.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;background:#000;';
      vid.src = vidSrc;
      wrap.appendChild(vid);

      const showTapPlayOverlay = () => {
        if (!document.body.contains(vid) || wrap.querySelector('.cbse-vid-tap-overlay')) return;
        const ov = document.createElement('button');
        ov.type = 'button';
        ov.className = 'cbse-vid-tap-overlay';
        ov.style.cssText = 'position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;background:rgba(2,6,23,0.45);border:none;cursor:pointer;';
        ov.innerHTML = '<span style="background:rgba(37,99,235,0.95);color:#fff;padding:12px 22px;border-radius:999px;font-weight:800;font-size:15px;box-shadow:0 8px 24px rgba(0,0,0,0.45);">▶ Tap to Play Video</span>';
        ov.addEventListener('click', () => {
          ov.remove();
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        });
        wrap.appendChild(ov);
      };

      const handleMp4Error = () => {
        if (!document.body.contains(vid)) return;
        const fname = vidSrc.split('/').pop().split('?')[0];
        if (!vid.dataset.triedRoot && fname && fname !== vidSrc) {
          vid.dataset.triedRoot = '1';
          vid.src = fname;
          vid.load();
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
          return;
        }
        wrap.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'cbse-vid-fallback';
        box.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#090e17;color:#e2e8f0;padding:18px;text-align:center;';
        box.innerHTML = `<div style="font-size:14.5px;font-weight:800;color:#fca5a5;">Video file not reachable (${esc(vidSrc)})</div><div style="font-size:12px;color:#94a3b8;max-width:420px;line-height:1.45;">Ensure <code>${esc(vidSrc)}</code> is uploaded (or check connection). All solution steps are ready offline in Teach Mode:</div>`;
        const bbBtn = document.createElement('button');
        bbBtn.type = 'button';
        bbBtn.style.cssText = 'background:#2563eb;color:#fff;border:none;padding:9px 18px;border-radius:10px;font-weight:800;font-size:13px;cursor:pointer;';
        bbBtn.textContent = '👨‍🏫 Open Teach Mode Solution';
        bbBtn.addEventListener('click', () => {
          closeCbseVideo();
          openBlackboard(qId);
        });
        box.appendChild(bbBtn);
        wrap.appendChild(box);
      };

      vid.addEventListener('error', handleMp4Error);
      vid.addEventListener('playing', () => {
        const ov = wrap.querySelector('.cbse-vid-tap-overlay');
        if (ov) ov.remove();
      });
      vid.load();
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          if (!document.body.contains(vid) || !err) return;
          if (err.name === 'NotAllowedError') {
            showTapPlayOverlay();
          } else if (err.name !== 'AbortError') {
            handleMp4Error();
          }
        });
      }
    } else {
      if (extEl) {
        extEl.href = vidSrc;
        extEl.style.display = 'inline-flex';
      }
      wrap.innerHTML = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#e2e8f0;font-size:14px;padding:16px;text-align:center;">Tap <strong>Open on YouTube</strong> below to watch this video solution.</div>`;
    }
    modal.classList.add('open');
  };

  window.closeCbseVideo = function () {
    const modal = document.getElementById('cbseVideoModal');
    const wrap = document.getElementById('cbseVideoFrameWrap');
    if (wrap) {
      const vid = wrap.querySelector('video');
      if (vid) { try { vid.pause(); } catch (e) {} }
      wrap.innerHTML = '';
    }
    if (modal) modal.classList.remove('open');
  };

  /* --------------------------------------------------------------------------
     Visual Lesson Slides & Flashcards Engines (Every Lesson!)
     -------------------------------------------------------------------------- */
  const autoSlidesCache = {};
  const autoFlashCache = {};

  function buildAutoChapterSlides(ch) {
    if (!ch) return [];
    const isSci = isScienceChapter(ch);
    const slides = [];
    const formulas = Array.isArray(ch.formulas) ? ch.formulas : [];
    const rev = Array.isArray(ch.revisionTable) ? ch.revisionTable : [];
    const qs = Array.isArray(ch.questions) ? ch.questions : [];
    const targets = Array.isArray(ch.practiceTargets) ? ch.practiceTargets : [];

    // Slide 1: Chapter Overview & Scope
    slides.push({
      id: `${ch.id}_auto_s1`,
      title: `Lesson Overview: ${ch.title}`,
      tag: 'Chapter Overview',
      html: `
        <div class="auto-slide-board">
          <div class="auto-slide-hero">
            <span class="auto-slide-badge">${isSci ? '🔬 CBSE Science (086)' : '📐 CBSE Maths (041/241)'} • ${esc(ch.unit)} (${ch.unitMarks} Marks)</span>
            <div class="auto-slide-h">${esc(ch.title)}</div>
            <p class="auto-slide-p">${esc(ch.summary)}</p>
          </div>
          <div class="auto-slide-stats">
            <div class="auto-stat-box"><b>${formulas.length}</b><span>${isSci ? 'Equations & Laws' : 'Key Formulas'}</span></div>
            <div class="auto-stat-box"><b>${qs.length}</b><span>Solved Questions</span></div>
            <div class="auto-stat-box"><b>${(ch.mcqs || []).length}</b><span>Board MCQs</span></div>
          </div>
          ${ch.deletedNote ? `<div class="auto-slide-note"><strong>✂️ Exam Scope Note:</strong> ${esc(ch.deletedNote)}</div>` : ''}
        </div>
      `,
      summary: `${ch.title} belongs to ${ch.unit} (${ch.unitMarks} marks). ${ch.summary}`,
      speech: `Slide 1: Lesson overview of ${ch.title}. ${ch.summary}`,
      qIds: []
    });

    // Slide 2: Key Formulas / Equations Board
    if (formulas.length) {
      slides.push({
        id: `${ch.id}_auto_s2`,
        title: isSci ? 'Key Equations, Laws & Concepts' : 'Key Formulas & Theorems',
        tag: isSci ? 'Equations Board' : 'Formula Board',
        html: `
          <div class="auto-slide-board">
            <div class="auto-formula-grid">
              ${formulas.map((f, i) => `
                <div class="auto-formula-card">
                  <div class="auto-formula-num">${i + 1}</div>
                  <div>
                    <div class="auto-formula-t">${esc(f.title)}</div>
                    <div class="auto-formula-e">${esc(f.expr)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `,
        summary: formulas.map(f => `${f.title}: ${f.expr}`).join(' • '),
        speech: `${isSci ? 'Key equations and laws' : 'Key formulas'} in ${ch.title}. ` + formulas.map(f => `${f.title}: ${f.expr}`).join('. '),
        qIds: []
      });
    }

    // Slides 3..K: Labeled Visual SVG Diagrams from chapter questions
    let visNum = 0;
    qs.forEach(q => {
      if (!q || !q.visualHtml) return;
      visNum++;
      const cleanQ = stripTagsPlain(q.q).replace(/^Q\d+\.\s*/i, '');
      const cleanNote = stripTagsPlain(q.teacherNote || q.ans);
      slides.push({
        id: `${ch.id}_auto_v${visNum}`,
        title: cleanQ.slice(0, 82) + (cleanQ.length > 82 ? '…' : ''),
        tag: `Visual Diagram ${visNum}`,
        html: `<div class="auto-slide-visual">${q.visualHtml}</div>`,
        summary: cleanNote.slice(0, 240) + (cleanNote.length > 240 ? '…' : ''),
        speech: `Visual diagram ${visNum}. ${cleanQ}. ${cleanNote.slice(0, 240)}`,
        qIds: [q.id]
      });
    });

    // Quick Revision Rules Slide
    if (rev.length) {
      slides.push({
        id: `${ch.id}_auto_rev`,
        title: 'Quick Revision Cheat Sheet',
        tag: 'Must-Remember Rules',
        html: `
          <div class="auto-slide-board">
            <div class="auto-rev-grid">
              ${rev.map(r => `
                <div class="auto-rev-row">
                  <div class="auto-rev-topic">${esc(r.topic)}</div>
                  <div class="auto-rev-rule">${esc(r.rule)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `,
        summary: rev.map(r => `${r.topic}: ${r.rule}`).join(' • '),
        speech: `Quick revision sheet for ${ch.title}. ` + rev.map(r => `${r.topic}: ${r.rule}`).join('. '),
        qIds: []
      });
    }

    // Exam Blueprint / Practice Targets Slide
    if (targets.length) {
      slides.push({
        id: `${ch.id}_auto_targets`,
        title: 'Board Exam Question Blueprint',
        tag: 'Exam Strategy',
        html: `
          <div class="auto-slide-board">
            <div class="auto-target-list">
              ${targets.map(t => `
                <div class="auto-target-row">
                  <span>${esc(t.type)}</span>
                  <strong>${esc(t.count)}</strong>
                </div>
              `).join('')}
            </div>
            <div class="auto-slide-note" style="margin-top:10px;">
              <strong>💡 Study Tip:</strong> Master the <strong>Flashcards</strong> next in <strong>1. Lesson Overview</strong>, practice 3M–5M questions in <strong>2. Exam Preparation</strong> with <strong>👨‍🏫 Teach</strong>, and track your score in <strong>3. Student Progress</strong>!
            </div>
          </div>
        `,
        summary: `Practice target for ${ch.title}: ` + targets.map(t => `${t.type} (${t.count})`).join(' • '),
        speech: `Exam practice targets for ${ch.title}. Practice all question types from 1 mark to 5 marks, then complete the quiz.`,
        qIds: []
      });
    }

    return slides;
  }

  function getChapterSlides(ch) {
    if (!ch) return [];
    if (Array.isArray(ch.slides) && ch.slides.length) return ch.slides;
    if (!autoSlidesCache[ch.id]) autoSlidesCache[ch.id] = buildAutoChapterSlides(ch);
    return autoSlidesCache[ch.id];
  }

  function getQuestionSlides(ch, q) {
    if (!ch || !q || !Array.isArray(ch.slides)) return [];
    return ch.slides.filter(s => s && Array.isArray(s.qIds) && s.qIds.includes(q.id));
  }

  function getChapterComics(ch) {
    return (ch && Array.isArray(ch.comics)) ? ch.comics : [];
  }

  function getQuestionComics(ch, q) {
    if (!ch || !q) return [];
    return getChapterComics(ch).filter(c => c && Array.isArray(c.qIds) && c.qIds.includes(q.id));
  }

  /** Renders a compact call-to-action card for an on-demand Story Comic. */
  function buildComicStepCardHtml(ch, cm, btnLabel) {
    return `
      <div class="comic-launch-card">
        <div class="comic-launch-info">
          <div class="comic-launch-badge">📖 Visual Story Comic • ${cm.pagesCount || 5} Pages (On-Demand)</div>
          <div class="comic-launch-title">${esc(cm.title)}</div>
          ${cm.subtitle ? `<div class="comic-launch-sub">${esc(cm.subtitle)}</div>` : ''}
        </div>
        <button type="button" class="comic-launch-btn" onclick="openCbseComic('${esc(ch.id)}','${esc(cm.id)}')">${esc(btnLabel || '📖 Read Comic')}</button>
      </div>
    `;
  }

  const loadedComicBundles = {};
  /** Lazily injects a chapter comic bundle once so startup size stays 0 KB. */
  function loadComicBundle(fileName) {
    if (!fileName) return Promise.reject(new Error('Missing comic bundle file.'));
    if (loadedComicBundles[fileName]) return loadedComicBundles[fileName];
    loadedComicBundles[fileName] = new Promise((resolve, reject) => {
      const sc = document.createElement('script');
      const baseSrc = fileName.startsWith('./') ? fileName : `./${fileName}`;
      sc.src = baseSrc.includes('?') ? `${baseSrc}&v=${APP_BUILD_VER}` : `${baseSrc}?v=${APP_BUILD_VER}`;
      sc.async = true;
      sc.onload = () => resolve();
      sc.onerror = () => {
        delete loadedComicBundles[fileName];
        reject(new Error(`Could not load ${fileName}. Check your internet connection.`));
      };
      document.head.appendChild(sc);
    });
    return loadedComicBundles[fileName];
  }

  function getActiveZoomDeck(ch) {
    if (state.slideZoom && Array.isArray(state.slideZoom.customDeck)) {
      return state.slideZoom.customDeck;
    }
    return getChapterSlides(ch);
  }

  function getSlideDialogue(sl) {
    return (sl && Array.isArray(sl.dialogue) && sl.dialogue.length) ? sl.dialogue : [];
  }

  function buildComicDialogueHtml(dlg, activeIdx) {
    return `
      <div class="comic-conv-head">
        <span>💬 Teacher &amp; Student Conversation</span>
        <span class="comic-conv-hint">Tap any bubble to listen • Or press ▶ Play Conversation</span>
      </div>
      <div class="comic-dialogue-list">
        ${dlg.map((t, li) => {
          const isStu = t.role === 'student';
          return `
            <button type="button" class="comic-line ${isStu ? 'student' : 'teacher'} ${activeIdx === li ? 'speaking' : ''}" data-comic-line="${li}" onclick="cbseSpeakComicLine(${li})">
              <span class="comic-avatar">${isStu ? '👩‍🎓' : '👩‍🏫'}</span>
              <span class="comic-bubble">
                <span class="comic-speaker">${esc(t.name || (isStu ? 'Student' : 'Teacher'))} <small>(${isStu ? 'Student' : 'Teacher'})</small></span>
                <span class="comic-text">${esc(t.text)}</span>
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function updateComicLineHighlight(lineIdx) {
    if (!state.slideZoom) return;
    state.slideZoom.lineIdx = lineIdx;
    document.querySelectorAll('.comic-line[data-comic-line]').forEach(el => {
      const idx = Number(el.getAttribute('data-comic-line'));
      const on = idx === lineIdx;
      el.classList.toggle('speaking', on);
      if (on && typeof el.scrollIntoView === 'function') {
        try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
      }
    });
  }

  /** Plays Teacher & Student conversation lines sequentially with distinct tones. */
  function speakDialogueSequence(ch, sl, startIdx) {
    const dlg = getSlideDialogue(sl);
    const slides = getActiveZoomDeck(ch);
    const pageIdx = state.slideZoom.idx;
    if (!dlg.length || !state.slidePlaying) return;
    const mySeq = speechSeq;
    const lineIdx = Math.max(0, Number(startIdx) || 0);
    if (lineIdx >= dlg.length) {
      updateComicLineHighlight(-1);
      if (pageIdx < slides.length - 1) {
        setTimeout(() => {
          if (mySeq !== speechSeq || !state.slidePlaying || !state.slideZoom.open || !state.slideZoom.comicMeta) return;
          state.slideZoom.idx = pageIdx + 1;
          state.slideZoom.lineIdx = 0;
          renderSlideZoomModal();
          cbseSpeakCurrentSlide(ch);
        }, 450);
      } else {
        state.slidePlaying = false;
        renderSlideZoomModal();
      }
      return;
    }
    const turn = dlg[lineIdx];
    const isStudent = turn && turn.role === 'student';
    updateComicLineHighlight(lineIdx);
    speakText(turn && turn.text ? turn.text : '', {
      rate: isStudent ? 0.94 : 0.86,
      pitch: isStudent ? 1.15 : 0.93,
      onDone: () => {
        if (mySeq !== speechSeq || !state.slidePlaying || !state.slideZoom.open || state.slideZoom.idx !== pageIdx) return;
        speakDialogueSequence(ch, sl, lineIdx + 1);
      },
      onError: () => {
        if (mySeq !== speechSeq) return;
        state.slidePlaying = false;
        const zpBtn = document.getElementById('cbseZoomPlayBtn');
        if (zpBtn) zpBtn.textContent = getActiveZoomSlideDialogue().length ? '▶ Play Conversation' : '▶ Voice Explain';
      }
    });
  }

  window.cbseSpeakComicLine = function (lineIdx) {
    if (!state.slideZoom || !state.slideZoom.open || !state.slideZoom.comicMeta) return;
    const ch = state.slideZoom.chId ? getChapter(state.slideZoom.chId) : null;
    const slides = getActiveZoomDeck(ch);
    const sl = slides[state.slideZoom.idx];
    if (!ch || !sl || !getSlideDialogue(sl).length) return;
    stopSpeech();
    state.slidePlaying = true;
    const zpBtn = document.getElementById('cbseZoomPlayBtn');
    if (zpBtn) zpBtn.textContent = '⏸ Pause';
    speakDialogueSequence(ch, sl, Number(lineIdx) || 0);
  };

  function buildAutoChapterFlashcards(ch) {
    if (!ch) return [];
    const cards = [];
    const seenQ = new Set();
    const pushCard = (qTxt, aTxt) => {
      const qClean = String(qTxt || '').replace(/\s+/g, ' ').trim();
      const aClean = String(aTxt || '').replace(/\s+/g, ' ').trim();
      if (!qClean || !aClean) return;
      const key = qClean.toLowerCase().slice(0, 60);
      if (seenQ.has(key)) return;
      seenQ.add(key);
      cards.push({ q: qClean, a: aClean });
    };

    const isSci = isScienceChapter(ch);
    (ch.formulas || []).forEach(f => {
      pushCard(
        isSci ? `State the law, reaction, or key concept for: ${f.title}` : `What is the formula / theorem for: ${f.title}?`,
        f.expr
      );
    });
    (ch.revisionTable || []).forEach(r => {
      pushCard(`Key exam rule — ${r.topic}?`, r.rule);
    });
    (ch.questions || []).forEach(q => {
      if (cards.length >= 24) return;
      const qt = stripTagsPlain(q.q).replace(/^Q\d+\.\s*/i, '');
      if (!/assertion\s*\(a\)/i.test(qt) && (Number(q.marks) === 1 || qt.length <= 130)) {
        const at = stripTagsPlain(q.ans);
        if (at && at.length <= 240) pushCard(qt, at);
      }
      if (cards.length < 24 && q.practice && q.practice.q && q.practice.ans) {
        const pq = stripTagsPlain(q.practice.q);
        const pa = stripTagsPlain(q.practice.ans);
        if (pq.length <= 150 && pa.length <= 180) pushCard(pq, pa);
      }
    });
    return cards.slice(0, 24);
  }

  function getChapterFlashcards(ch) {
    if (!ch) return [];
    if (Array.isArray(ch.flashcards) && ch.flashcards.length) return ch.flashcards;
    if (!autoFlashCache[ch.id]) autoFlashCache[ch.id] = buildAutoChapterFlashcards(ch);
    return autoFlashCache[ch.id];
  }

  function buildBbSlideHtml(ch, sl) {
    const slides = getChapterSlides(ch);
    const idx = slides.findIndex(s => s.id === sl.id);
    return `
      <div class="bb-slide-box">
        <button type="button" class="bb-slide-img-btn" onclick="openCbseSlideZoomById('${esc(ch.id)}','${esc(sl.id)}')" title="Tap to view fullscreen slide">
          <img src="${esc(sl.img)}" alt="${esc(sl.title)}" class="bb-slide-img" loading="lazy">
          <span class="bb-slide-zoom-hint">🔍 Tap slide to zoom fullscreen</span>
        </button>
        ${idx >= 0 ? `<div class="bb-slide-foot"><button type="button" class="bb-closing-qr-btn" onclick="closeBlackboard();cbseOpenChapterSlides('${esc(ch.id)}',${idx});">📽️ Open Full Lesson Slideshow (${idx + 1}/${slides.length})</button></div>` : ''}
      </div>
    `;
  }

  function renderSlideZoomModal() {
    const modal = document.getElementById('cbseSlideZoomModal');
    if (!modal || !state.slideZoom.open) return;
    const boxEl = modal.querySelector('.slide-zoom-box');
    const titleEl = document.getElementById('cbseSlideZoomTitle');
    const countEl = document.getElementById('cbseSlideZoomCount');
    const imgEl = document.getElementById('cbseSlideZoomImg');
    const htmlEl = document.getElementById('cbseSlideZoomHtml');
    const sumEl = document.getElementById('cbseSlideZoomSummary');
    const navEl = document.getElementById('cbseSlideZoomNav');
    const prevBtn = document.getElementById('cbseZoomPrevBtn');
    const nextBtn = document.getElementById('cbseZoomNextBtn');
    const playBtn = document.getElementById('cbseZoomPlayBtn');

    const ch = state.slideZoom.chId ? getChapter(state.slideZoom.chId) : null;
    const comicMeta = state.slideZoom.comicMeta;
    const isComic = !!comicMeta;

    if (isComic && (state.slideZoom.loading || state.slideZoom.error)) {
      if (boxEl) boxEl.classList.remove('comic-dialogue-mode');
      if (sumEl) sumEl.classList.remove('comic-dialogue-mode');
      if (titleEl) titleEl.textContent = state.slideZoom.customTitle || comicMeta.title || 'Story Comic';
      if (countEl) countEl.textContent = ch
        ? `Ch ${ch.num}: ${ch.title} • 📖 Story Comic (${comicMeta.pagesCount || 5} Pages)`
        : '📖 Visual Story Comic';
      if (imgEl) { imgEl.style.display = 'none'; imgEl.src = ''; }
      if (htmlEl) {
        htmlEl.style.display = 'block';
        htmlEl.innerHTML = state.slideZoom.error
          ? `<div class="comic-status-box error"><strong>⚠️ Could not load Story Comic</strong><p>${esc(state.slideZoom.error)}</p><button type="button" class="comic-launch-btn" onclick="openCbseComic('${esc(ch ? ch.id : '')}','${esc(comicMeta.id)}')">↻ Retry</button></div>`
          : `<div class="comic-status-box"><strong>⏳ Loading Story Comic...</strong><p>Downloading comic pages on demand (${comicMeta.pagesCount || 5} pages).</p></div>`;
      }
      if (sumEl) sumEl.textContent = comicMeta.subtitle || '';
      if (navEl) navEl.style.display = 'none';
      return;
    }

    const slides = getActiveZoomDeck(ch);
    const sl = state.slideZoom.singleSlide || slides[state.slideZoom.idx];
    if (!sl) return;

    const dlg = getSlideDialogue(sl);
    const hasDlg = dlg.length > 0;
    if (boxEl) boxEl.classList.toggle('comic-dialogue-mode', hasDlg);
    if (sumEl) sumEl.classList.toggle('comic-dialogue-mode', hasDlg);

    const isDeck = !state.slideZoom.singleSlide && slides.length > 0;
    if (titleEl) titleEl.textContent = sl.title || (isComic ? 'Story Comic' : 'Visual Concept Slide');
    if (countEl) {
      if (isComic && ch) {
        countEl.textContent = `Ch ${ch.num}: ${state.slideZoom.customTitle || comicMeta.title} • Page ${state.slideZoom.idx + 1} of ${slides.length}`;
      } else if (isDeck && state.slideZoom.customTitle) {
        countEl.textContent = `${state.slideZoom.customTitle} • Slide ${state.slideZoom.idx + 1} of ${slides.length}`;
      } else {
        countEl.textContent = isDeck
          ? `Ch ${ch.num}: ${ch.title} • Slide ${state.slideZoom.idx + 1} of ${slides.length}`
          : (ch ? `Ch ${ch.num}: ${ch.title} • ${sl.tag || 'Concept Slide'}` : 'Visual Concept Slide');
      }
    }
    if (sl.img) {
      if (imgEl) {
        delete imgEl.dataset.fbStep;
        imgEl.style.display = 'block';
        imgEl.src = sl.img;
        imgEl.alt = sl.title || (isComic ? 'Story Comic Page' : 'Visual Concept Slide');
      }
      if (htmlEl) { htmlEl.style.display = 'none'; htmlEl.innerHTML = ''; }
    } else {
      if (imgEl) { imgEl.style.display = 'none'; imgEl.src = ''; }
      if (htmlEl) { htmlEl.style.display = 'block'; htmlEl.innerHTML = sl.html || ''; }
    }
    if (sumEl) {
      if (hasDlg) sumEl.innerHTML = buildComicDialogueHtml(dlg, state.slideZoom.lineIdx);
      else sumEl.textContent = sl.summary || '';
    }
    if (navEl) navEl.style.display = 'flex';
    if (prevBtn) {
      prevBtn.style.display = isDeck ? 'inline-flex' : 'none';
      prevBtn.disabled = state.slideZoom.idx <= 0;
    }
    if (nextBtn) {
      nextBtn.style.display = isDeck ? 'inline-flex' : 'none';
      nextBtn.disabled = state.slideZoom.idx >= slides.length - 1;
    }
    if (playBtn) {
      playBtn.textContent = state.slidePlaying ? '⏸ Pause' : (hasDlg ? '▶ Play Conversation' : '▶ Voice Explain');
    }
  }

  function resetSlideZoomState() {
    return { open: false, chId: null, idx: 0, singleSlide: null, comicMeta: null, customDeck: null, customTitle: '', loading: false, error: '', lineIdx: -1 };
  }

  window.openCbseComic = function (chId, comicId, pageIdx) {
    stopSpeech();
    const ch = getChapter(chId);
    const meta = getChapterComics(ch).find(c => c.id === comicId) || getChapterComics(ch)[0];
    if (!ch || !meta) return;
    const modal = document.getElementById('cbseSlideZoomModal');
    const safePage = Math.max(0, Number(pageIdx) || 0);
    const existingList = (window.CBSE10_COMICS && Array.isArray(window.CBSE10_COMICS[chId])) ? window.CBSE10_COMICS[chId] : [];
    const existing = existingList.find(c => c && c.id === meta.id);

    if (existing && Array.isArray(existing.pages) && existing.pages.length) {
      state.slideZoom = Object.assign(resetSlideZoomState(), {
        open: true, chId, idx: Math.min(existing.pages.length - 1, safePage),
        comicMeta: meta, customDeck: existing.pages, customTitle: existing.title || meta.title
      });
      renderSlideZoomModal();
      if (modal) modal.classList.add('open');
      return;
    }

    state.slideZoom = Object.assign(resetSlideZoomState(), {
      open: true, chId, comicMeta: meta, customTitle: meta.title, loading: true
    });
    renderSlideZoomModal();
    if (modal) modal.classList.add('open');
    const reqId = meta.id;
    loadComicBundle(meta.file).then(() => {
      if (!state.slideZoom.open || !state.slideZoom.comicMeta || state.slideZoom.comicMeta.id !== reqId) return;
      const loadedList = (window.CBSE10_COMICS && Array.isArray(window.CBSE10_COMICS[chId])) ? window.CBSE10_COMICS[chId] : [];
      const comic = loadedList.find(c => c && c.id === reqId);
      if (!comic || !Array.isArray(comic.pages) || !comic.pages.length) {
        state.slideZoom.loading = false;
        state.slideZoom.error = 'Story Comic pages were not found.';
        renderSlideZoomModal();
        return;
      }
      state.slideZoom.loading = false;
      state.slideZoom.error = '';
      state.slideZoom.customDeck = comic.pages;
      state.slideZoom.customTitle = comic.title || meta.title;
      state.slideZoom.idx = Math.min(comic.pages.length - 1, safePage);
      renderSlideZoomModal();
    }).catch((err) => {
      if (!state.slideZoom.open || !state.slideZoom.comicMeta || state.slideZoom.comicMeta.id !== reqId) return;
      state.slideZoom.loading = false;
      state.slideZoom.error = (err && err.message) ? err.message : 'Unable to load Story Comic.';
      renderSlideZoomModal();
    });
  };

  window.openCbseSlideZoomById = function (chId, slideId) {
    const ch = getChapter(chId);
    const slides = getChapterSlides(ch);
    const sl = slides.find(s => s.id === slideId);
    if (!sl) return;
    state.slideZoom = Object.assign(resetSlideZoomState(), { open: true, chId, idx: Math.max(0, slides.indexOf(sl)), singleSlide: sl });
    renderSlideZoomModal();
    const modal = document.getElementById('cbseSlideZoomModal');
    if (modal) modal.classList.add('open');
  };

  window.openCbseSlideZoomDeck = function (chId, idx) {
    const ch = getChapter(chId);
    const slides = getChapterSlides(ch);
    if (!slides.length) return;
    const safeIdx = Math.max(0, Math.min(slides.length - 1, Number(idx) || 0));
    state.slideIdx = safeIdx;
    state.slideZoom = Object.assign(resetSlideZoomState(), { open: true, chId, idx: safeIdx });
    renderSlideZoomModal();
    const modal = document.getElementById('cbseSlideZoomModal');
    if (modal) modal.classList.add('open');
  };

  window.openCbseQuestionSlideShow = function (chId, qId, startIdx) {
    stopSpeech();
    const ch = getChapter(chId);
    const q = findQuestion(qId)?.question;
    const qSlides = getQuestionSlides(ch, q);
    if (!ch || !qSlides.length) return;
    const qNumMatch = String(q && q.q || '').match(/^Q\d+/i);
    const safeIdx = Math.max(0, Math.min(qSlides.length - 1, Number(startIdx) || 0));
    state.slideZoom = Object.assign(resetSlideZoomState(), {
      open: true,
      chId,
      idx: safeIdx,
      customDeck: qSlides,
      customTitle: `Ch ${ch.num}${qNumMatch ? ' • ' + qNumMatch[0] : ''}: Visual Slide Show`
    });
    renderSlideZoomModal();
    const modal = document.getElementById('cbseSlideZoomModal');
    if (modal) modal.classList.add('open');
  };

  window.closeCbseSlideZoom = function () {
    const modal = document.getElementById('cbseSlideZoomModal');
    if (modal) modal.classList.remove('open');
    state.slideZoom = resetSlideZoomState();
    if (state.slidePlaying) stopSpeech();
  };

  window.cbseZoomSlideStep = function (delta) {
    if (!state.slideZoom.open || state.slideZoom.singleSlide) return;
    const ch = getChapter(state.slideZoom.chId);
    const isCustom = Array.isArray(state.slideZoom.customDeck);
    const slides = getActiveZoomDeck(ch);
    if (!slides.length) return;
    const nextIdx = Math.max(0, Math.min(slides.length - 1, state.slideZoom.idx + delta));
    state.slideZoom.idx = nextIdx;
    if (!isCustom) state.slideIdx = nextIdx;
    const wasPlaying = state.slidePlaying;
    stopSpeech();
    renderSlideZoomModal();
    if (!isCustom && isOverviewSlidesOpen(ch.id)) {
      updateSlideStageInPlace(ch);
    }
    if (wasPlaying) {
      state.slidePlaying = true;
      renderSlideZoomModal();
      cbseSpeakCurrentSlide(ch);
    }
    if (!isCustom) saveUiState();
  };

  window.cbseZoomSlideTogglePlay = function () {
    if (!state.slideZoom.open) return;
    const ch = state.slideZoom.chId ? getChapter(state.slideZoom.chId) : null;
    const slides = getActiveZoomDeck(ch);
    const sl = state.slideZoom.singleSlide || slides[state.slideZoom.idx];
    if (!sl) return;
    if (state.slidePlaying) {
      stopSpeech();
      renderSlideZoomModal();
      if (!state.slideZoom.comicMeta && isOverviewSlidesOpen(ch ? ch.id : null)) updateSlideStageInPlace(ch);
      return;
    }
    stopSpeech();
    state.slidePlaying = true;
    renderSlideZoomModal();
    if (state.slideZoom.singleSlide) {
      speakText(`${sl.title}. ${sl.speech || sl.summary}`, {
        rate: 0.88,
        onDone: () => {
          state.slidePlaying = false;
          renderSlideZoomModal();
        }
      });
    } else if (ch) {
      cbseSpeakCurrentSlide(ch);
    }
  };

  /* --------------------------------------------------------------------------
     Blackboard / Teaching Mode Modal (QN 36 Rich Style for ALL Questions)
     -------------------------------------------------------------------------- */
  function stripTagsPlain(html) {
    return String(html || '')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<br\s*\/?>/gi, ', ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&times;/g, '×')
      .replace(/&divide;/g, '÷')
      .replace(/&minus;/g, '−')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractAnsParts(ansHtml) {
    const raw = String(ansHtml || '');
    const ansBoxMatch = raw.match(/<span\s+class=['"]ans-box['"][^>]*>([\s\S]*?)<\/span>/i);
    const finalAnsHtml = ansBoxMatch ? ansBoxMatch[1].trim() : '';
    const lineMatches = [];
    const re = /<div\s+class=['"]step-line['"][^>]*>([\s\S]*?)<\/div>/gi;
    let m;
    while ((m = re.exec(raw)) !== null) {
      const part = m[1].trim();
      if (part) lineMatches.push(part);
    }
    if (!lineMatches.length) {
      const stripped = raw.replace(/<span\s+class=['"]ans-box['"][^>]*>[\s\S]*?<\/span>/gi, '').trim();
      if (stripped) lineMatches.push(stripped);
    }
    return { lines: lineMatches, finalAnsHtml };
  }

  window.openBlackboard = function (qId) {
    stopSpeech();
    const found = findQuestion(qId);
    if (!found) return;
    const ch = found.chapter;
    const q = found.question;
    const isSci = isScienceChapter(ch);
    const hasRichSteps = Array.isArray(q.steps) && q.steps.some(s => s && (s.note || s.speech));

    let steps = [];
    if (hasRichSteps) {
      steps = [{ badge: '📋 Question Statement', html: q.q, kind: 'q' }].concat(
        q.steps.map((st, idx) => {
          const cleanBadge = String(st.badge || '').replace(/^Step\s+\d+\s*:\s*/i, '');
          return {
            badge: `Step ${idx + 1}: ${cleanBadge}`,
            html: st.html,
            note: st.note || '',
            speech: st.speech || '',
            kind: 'step'
          };
        })
      );
      if (q.visualHtml && !q.steps.some(s => /<svg|cs-stack-board|diagram-box/i.test(String(s.html || '')))) {
        const darkVisual = String(q.visualHtml).replace(/class=['"]cs-stack-board['"]/i, "class='cs-stack-board dark-bb'");
        steps.push({
          badge: `Step ${q.steps.length + 1}: Visual diagram`,
          html: darkVisual,
          note: 'Study this labeled diagram closely to remember key parts and relationships during revision.',
          speech: 'Study the labeled diagram on the board carefully to remember key parts and relationships for the board exam.',
          kind: 'step'
        });
      }
    } else {
      const rawSteps = (q.steps && q.steps.length) ? q.steps : [{ badge: 'Step-by-Step Solution', html: q.ans }];
      const { lines, finalAnsHtml } = extractAnsParts(q.ans);
      const plainFinal = stripTagsPlain(finalAnsHtml);
      const plainQ = stripTagsPlain(q.q).replace(/^Q\d+\.\s*/i, '');
      const focusConcept = rawSteps.map(s => s.badge).filter(Boolean).slice(0, 3).join(' → ');
      const understandNote = isSci
        ? `Students, first let us read and understand this ${q.type} Science question from ${ch.title}. We will explain clearly using: ${focusConcept || 'key NCERT concept'}.`
        : `Students, first let us understand this ${q.type} Maths question from ${ch.title}. Notice what is given and what we need to find using: ${focusConcept || 'the formula step by step'}.`;

      steps.push({
        badge: '📋 Question Statement',
        html: q.q,
        speech: `Let us read the question carefully. ${stripTagsPlain(q.q)}`,
        kind: 'q'
      });

      steps.push({
        badge: 'Step 1: Understand the question',
        html: `<div class="bb-understand-box"><strong>${isSci ? '🔬' : '📐'} Ch ${ch.num}: ${esc(ch.title)}</strong> • ${esc(q.type)}<br><span style="color:#fde68a;font-weight:700;">Concept / Plan:</span> ${esc(focusConcept || 'Step-by-step NCERT solution')}<br><span style="color:#cbd5e1;font-size:13.5px;">${esc(plainQ.slice(0, 220))}${plainQ.length > 220 ? '…' : ''}</span></div>`,
        note: understandNote,
        speech: understandNote,
        kind: 'step'
      });

      const nSteps = rawSteps.length;
      const nLines = lines.length;
      rawSteps.forEach((st, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === nSteps - 1;
        // Distribute verified written step lines across the working steps without losing any line
        const startL = Math.floor((idx * nLines) / nSteps);
        const endL = isLast ? nLines : Math.floor(((idx + 1) * nLines) / nSteps);
        const assignedLines = lines.slice(startL, endL);
        const detailHtml = assignedLines.length
          ? `<div class="bb-detail-lines">${assignedLines.map(ln => `<div class="bb-detail-line">${ln.replace(/^<(?:b|strong)>\s*Step\s*\d+\s*:?\s*<\/(?:b|strong)>\s*/i, '')}</div>`).join('')}</div>`
          : '';
        const stPlain = stripTagsPlain(st.html);
        const detailPlain = stripTagsPlain(assignedLines.map(ln => ln.replace(/^<(?:b|strong)>\s*Step\s*\d+\s*:?\s*<\/(?:b|strong)>\s*/i, '')).join('. ')).replace(/[\.\s]+$/, '');
        const showTopSummary = stPlain && (!detailPlain || detailPlain.toLowerCase().indexOf(stPlain.toLowerCase().slice(0, 24)) === -1);
        const boxBody = `${showTopSummary ? `<div class="bb-step-key">${st.html}</div>` : ''}${detailHtml}`;
        const finalPillHtml = (isLast && finalAnsHtml)
          ? `<div class="bb-final-row"><b>Final Answer:</b> <span class="bb-ans-pill">${finalAnsHtml}</span></div>`
          : '';

        const spokenBody = (detailPlain || stPlain).replace(/[\.\s]+$/, '');
        let narr = '';
        if (isLast) {
          narr = `Finally, ${st.badge}. ${spokenBody}.${plainFinal ? ` So the final answer is: ${plainFinal}.` : ''}`;
        } else if (isFirst) {
          narr = `Students, let us begin with ${st.badge}. ${spokenBody}.`;
        } else {
          narr = `Now look carefully at this step — ${st.badge}. ${spokenBody}.`;
        }

        steps.push({
          badge: `Step ${idx + 2}: ${st.badge}`,
          html: `<div class="bb-factor-box">${boxBody}</div>${finalPillHtml}`,
          note: narr,
          speech: narr,
          kind: 'step'
        });
      });

      if (q.visualHtml) {
        const darkVisual = String(q.visualHtml).replace(/class=['"]cs-stack-board['"]/i, "class='cs-stack-board dark-bb'");
        steps.push({
          badge: `Step ${rawSteps.length + 2}: Visual understanding`,
          html: darkVisual,
          note: `Look closely at the visual summary card on the board to remember the key relationship quickly during revision.`,
          speech: `Look closely at the visual summary card on the board to remember the key relationship quickly during revision.`,
          kind: 'step'
        });
      }
    }

    const hasInlineSlides = hasRichSteps && q.steps.some(s => s && /bb-slide-img/i.test(String(s.html || '')));
    if (!hasInlineSlides) {
      const matchedSlides = getQuestionSlides(ch, q);
      matchedSlides.forEach((sl, sIdx) => {
        steps.push({
          badge: `🖼️ Visual Concept Slide${matchedSlides.length > 1 ? ` (${sIdx + 1}/${matchedSlides.length})` : ''}: ${sl.title}`,
          html: buildBbSlideHtml(ch, sl),
          note: sl.summary || '',
          speech: sl.speech || sl.summary || sl.title,
          kind: 'slide'
        });
      });
    }

    const matchedComics = getQuestionComics(ch, q);
    matchedComics.forEach((cm) => {
      steps.push({
        badge: `📖 Visual Story Comic (${cm.pagesCount || 5} Pages): ${cm.title}`,
        html: buildComicStepCardHtml(ch, cm, `📖 Open ${cm.pagesCount || 5}-Page Story Comic`),
        note: cm.subtitle || 'Loads only when opened so the app stays fast.',
        speech: `Visual Story Comic available: ${cm.title}. Tap Open Story Comic to read the ${cm.pagesCount || 5}-page illustrated story for this concept.`,
        kind: 'comic'
      });
    });

    if (q.teacherNote) {
      steps.push({ badge: '👨‍🏫 Teacher Explanation', html: q.teacherNote, kind: 'teacher' });
    }
    if (q.practice && q.practice.q) {
      steps.push({
        badge: '✏️ Practice Same-Type Question',
        html: `${q.practice.q}<div class="bb-final-row" style="margin-top:10px;"><b>Answer for checking:</b> <span class="bb-ans-pill">${q.practice.ans}</span></div>`,
        speech: `Try this similar practice question. ${stripTagsPlain(q.practice.q)}. Answer for checking: ${stripTagsPlain(q.practice.ans)}.`,
        kind: 'practice'
      });
    }
    const bbSelfTest = buildAutoSelfTest(ch, q);
    if (bbSelfTest.length > 0) {
      steps.push({
        badge: `🧪 Digi Guide — Student Self-Test (${bbSelfTest.length} MCQs)`,
        html: '',
        selfTest: bbSelfTest,
        speech: `Quick practice! Tap the correct answers for these ${bbSelfTest.length} multiple-choice self-test questions on the board to check your understanding.`,
        kind: 'selftest'
      });
    }
    if (isCbseMathsClosingQ(ch, q)) {
      steps.push({
        badge: '🌟 Closing Message',
        html: `<div class="bb-closing-msg">${esc(CBSE_MATHS_CLOSING_TEXT)}</div><div class="bb-closing-hint"><span>📲 Scan the QR code in the footer to share the app with your classmates.</span><button type="button" class="bb-closing-qr-btn" onclick="cbseJumpToQr()">View Footer QR ↓</button></div>`,
        speech: CBSE_MATHS_CLOSING_SPEECH,
        kind: 'closing'
      });
    }
    state.bb = { open: true, qId, steps, idx: 0, playing: false, selfTestAns: {}, title: `${ch.title} • ${q.type}` };
    if (!restoringUi) touchActivity();
    renderBlackboard();
    document.getElementById('bbModal').classList.add('open');
    saveUiState();
  };

  window.closeBlackboard = function () {
    state.bb.open = false;
    state.bb.qId = null;
    state.bb.playing = false;
    stopSpeech();
    document.getElementById('bbModal').classList.remove('open');
    saveUiState();
  };

  window.bbGo = function (idx) {
    if (!state.bb.open) return;
    stopSpeech();
    state.bb.idx = Math.max(0, Math.min(state.bb.steps.length - 1, idx));
    renderBlackboard();
    saveUiState();
    if (state.bb.playing) bbSpeakCurrent();
  };

  window.bbStep = function (delta) {
    if (!state.bb.open) return;
    window.bbGo(state.bb.idx + delta);
  };

  window.bbTogglePlay = function () {
    if (!state.bb.open) return;
    if (state.bb.playing) {
      state.bb.playing = false;
      stopSpeech();
      renderBlackboard();
      return;
    }
    state.bb.playing = true;
    renderBlackboard();
    bbSpeakCurrent();
  };

  function bbSpeakCurrent() {
    if (!state.bb.open || !state.bb.playing) return;
    const step = state.bb.steps[state.bb.idx];
    const spoken = step.speech ? `${step.badge}. ${step.speech}` : `${step.badge}. ${step.html}`;
    const myIdx = state.bb.idx;
    speakText(spoken, {
      rate: 0.85,
      onDone: () => {
        if (!state.bb.open || !state.bb.playing || state.bb.idx !== myIdx) return;
        if (state.bb.idx < state.bb.steps.length - 1) {
          state.bb.idx++;
          renderBlackboard();
          saveUiState();
          setTimeout(() => bbSpeakCurrent(), 450);
        } else {
          state.bb.playing = false;
          renderBlackboard();
        }
      }
    });
  }

  function renderBbSelfTestHtml(items) {
    const ansMap = state.bb.selfTestAns || {};
    let answered = 0;
    let correct = 0;
    items.forEach((it, qi) => {
      if (ansMap[qi] !== undefined) {
        answered++;
        if (ansMap[qi] === it.ans) correct++;
      }
    });
    const rows = items.map((it, qi) => {
      const picked = ansMap[qi];
      const done = picked !== undefined;
      return `
        <div class="bb-st-item">
          <div class="bb-st-q">${esc(it.q)}</div>
          <div class="bb-st-opts">
            ${(it.options || []).map((opt, oi) => {
              let cls = 'bb-st-opt';
              if (done) {
                if (oi === it.ans) cls += ' right';
                else if (oi === picked) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" onclick="bbAnswerSelfTest(${qi}, ${oi})">${esc(opt)}${done && oi === it.ans ? ' ✓' : (done && oi === picked ? ' ✗' : '')}</button>`;
            }).join('')}
          </div>
          ${done ? `<div class="bb-st-exp ${picked === it.ans ? 'ok' : 'bad'}">${picked === it.ans ? '✓ Correct! ' : '✗ Incorrect. '}${esc(it.exp || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    return `
      <div class="bb-selftest">
        <div class="bb-st-sub">Tap the right option for each question for instant feedback:</div>
        ${rows}
        <div class="bb-st-foot">
          <span class="bb-st-score">${answered === items.length ? `🏆 Score: ${correct} / ${items.length}` : `Progress: ${answered} / ${items.length} answered`}</span>
          ${answered > 0 ? `<button type="button" class="bb-closing-qr-btn" onclick="bbResetSelfTest()">↻ Reset Test</button>` : ''}
        </div>
      </div>
    `;
  }

  window.bbAnswerSelfTest = function (qIdx, optIdx) {
    if (!state.bb.open) return;
    if (!state.bb.selfTestAns) state.bb.selfTestAns = {};
    state.bb.selfTestAns[qIdx] = optIdx;
    renderBlackboard();
  };

  window.bbResetSelfTest = function () {
    if (!state.bb.open) return;
    state.bb.selfTestAns = {};
    renderBlackboard();
  };

  function renderBlackboard() {
    const titleEl = document.getElementById('bbTitle');
    const bodyEl = document.getElementById('bbBody');
    const dotsEl = document.getElementById('bbDots');
    const playBtn = document.getElementById('bbPlayBtn');
    if (!bodyEl) return;
    titleEl.textContent = state.bb.title;
    playBtn.textContent = state.bb.playing ? '⏸ Pause' : '▶ Play';
    const prevBtn = document.getElementById('bbPrevBtn');
    const nextBtn = document.getElementById('bbNextBtn');
    if (prevBtn) prevBtn.disabled = state.bb.idx <= 0;
    if (nextBtn) nextBtn.disabled = state.bb.idx >= state.bb.steps.length - 1;

    let html = '';
    for (let i = 0; i <= state.bb.idx; i++) {
      const st = state.bb.steps[i];
      const extraCls = st.kind === 'teacher' ? ' bb-teacher' : (st.kind === 'practice' ? ' bb-practice' : (st.kind === 'closing' ? ' bb-closing' : (st.kind === 'selftest' ? ' bb-selftest-card' : '')));
      const activeStyle = i === state.bb.idx ? 'border-color:#fde047; box-shadow:0 0 18px rgba(253,224,71,0.2);' : 'border-color:rgba(255,255,255,0.28); opacity:0.86;';
      const innerHtml = (st.kind === 'selftest' && Array.isArray(st.selfTest)) ? renderBbSelfTestHtml(st.selfTest) : st.html;
      html += `
        <div class="bb-step-card${extraCls}" style="${activeStyle}">
          <div class="bb-badge">${esc(st.badge)}</div>
          <div class="bb-text">${innerHtml}</div>
          ${st.note ? `<div class="bb-narration"><span class="bb-narration-lbl">Teacher Voice Narration</span>${esc(st.note)}</div>` : ''}
        </div>
      `;
    }
    bodyEl.innerHTML = html;
    bodyEl.scrollTop = bodyEl.scrollHeight;

    dotsEl.innerHTML = state.bb.steps.map((st, i) => {
      const label = i === 0 ? 'Q' : (st.kind === 'slide' ? '🖼️' : (st.kind === 'teacher' ? '💡' : (st.kind === 'practice' ? '✏️' : (st.kind === 'selftest' ? '🧪' : (st.kind === 'closing' ? '🌟' : String(i))))));
      return `<button type="button" class="bb-dot ${i === state.bb.idx ? 'active' : ''}" onclick="bbGo(${i})">${label}</button>`;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     Navigation & State Actions
     -------------------------------------------------------------------------- */
  function isAssertionQ(q) {
    if (!q) return false;
    return /assertion\s*\(a\)|assertion\s*[–—-]\s*reason/i.test(`${q.type || ''} ${q.q || ''}`);
  }

  function isVisualQ(q) {
    if (!q) return false;
    if (q.visualHtml) return true;
    return /<svg|diagram-box/i.test(`${q.q || ''} ${q.ans || ''}`);
  }

  function getSamplePapers() {
    return Array.isArray(window.CBSE10_SAMPLE_PAPERS) ? window.CBSE10_SAMPLE_PAPERS : [];
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  }

  function pausePaperTimer() {
    if (state.paperTimer.intervalId) {
      clearInterval(state.paperTimer.intervalId);
      state.paperTimer.intervalId = null;
    }
    state.paperTimer.running = false;
  }

  window.cbseTogglePaperTimer = function () {
    if (state.paperTimer.running) {
      pausePaperTimer();
      render();
      return;
    }
    if (state.paperTimer.secLeft <= 0) state.paperTimer.secLeft = 10800;
    state.paperTimer.running = true;
    state.paperTimer.intervalId = setInterval(() => {
      if (state.view !== 'papers' || !state.activePaperId) {
        pausePaperTimer();
        return;
      }
      state.paperTimer.secLeft = Math.max(0, state.paperTimer.secLeft - 1);
      const el = document.getElementById('paperTimerReadout');
      if (el) el.textContent = formatTimer(state.paperTimer.secLeft);
      if (state.paperTimer.secLeft === 0) {
        pausePaperTimer();
        render();
      }
    }, 1000);
    render();
  };

  window.cbseResetPaperTimer = function () {
    pausePaperTimer();
    state.paperTimer.secLeft = 10800;
    render();
  };

  window.cbseSetPaperSubject = function (subj) {
    pausePaperTimer();
    state.paperSubject = ['maths_std', 'maths_basic', 'science'].includes(subj) ? subj : 'maths_std';
    state.activePaperId = null;
    state.paperSecFilter = 'all';
    render();
    saveUiState(0);
  };

  window.cbseOpenPaper = function (paperId) {
    pausePaperTimer();
    state.activePaperId = paperId || null;
    state.paperSecFilter = 'all';
    state.search = '';
    if (state.paperTimer.paperId !== paperId) {
      state.paperTimer.secLeft = 10800;
      state.paperTimer.paperId = paperId || null;
    }
    render();
    cbseScrollTop();
    saveUiState(0);
  };

  window.cbseSetPaperSec = function (sec) {
    stopSpeech();
    state.paperSecFilter = sec || 'all';
    render();
    saveUiState(0);
  };

  window.cbseGo = function (view, param) {
    stopSpeech();
    if (view !== 'papers') pausePaperTimer();
    const prevView = state.view;
    state.view = view;
    state.search = '';
    if (view === 'maths' || view === 'science') {
      if (prevView !== view) state.unitFilter = 'all';
    } else if (view === 'chapter') {
      if (state.chapterId !== param) {
        state.slideIdx = 0;
        state.flashIdx = 0;
        state.flashFlipped = false;
        state.flashFilter = 'all';
      }
      state.chapterId = param;
      state.chapterTab = 'exam';
      state.overviewSub = 'formulas';
      state.partFilter = 'all';
      state.slidePlaying = false;
      touchActivity();
    } else if (view === 'blueprint' && (param === 'maths' || param === 'science')) {
      state.blueprintSubject = param;
    } else if (view === 'formulas' && (param === 'maths' || param === 'science')) {
      state.formulaSubject = param;
    } else if (view === 'papers') {
      if (param && ['maths_std', 'maths_basic', 'science'].includes(param)) {
        state.paperSubject = param;
        state.activePaperId = null;
        state.paperSecFilter = 'all';
      } else if (!param) {
        state.activePaperId = null;
      }
    } else if (view === 'preview') {
      state.previewSubjectId = param;
    }
    try {
      const targetHash = view === 'chapter' && state.chapterId ? `#chapter/${state.chapterId}`
        : view === 'preview' && state.previewSubjectId ? `#preview/${state.previewSubjectId}`
        : view === 'home' ? '#home'
        : `#${view}`;
      if (window.location.hash !== targetHash) history.replaceState(null, '', targetHash);
    } catch (e) {}
    render();
    cbseScrollTop();
    saveUiState(0);
  };

  window.cbseSetBlueprintSubject = function (subj) { state.blueprintSubject = subj; render(); saveUiState(0); };
  window.cbseSetFormulaSubject = function (subj) { state.formulaSubject = subj; render(); saveUiState(0); };

  window.cbseSetUnit = function (u) { state.unitFilter = u; render(); saveUiState(); };
  window.cbseSetTab = function (t) {
    stopSpeech();
    const norm = normalizeChapterTab(t, state.overviewSub);
    state.chapterTab = norm.chapterTab;
    state.overviewSub = norm.overviewSub;
    state.partFilter = 'all';
    render();
    saveUiState(0);
  };
  window.cbseSetOverviewSub = function (sub) {
    stopSpeech();
    state.chapterTab = 'overview';
    state.overviewSub = ['formulas', 'slides', 'flashcards', 'comics'].includes(sub) ? sub : 'formulas';
    render();
    saveUiState(0);
  };
  window.cbseOpenFlashReview = function () {
    stopSpeech();
    state.chapterTab = 'overview';
    state.overviewSub = 'flashcards';
    state.flashFilter = 'review';
    state.flashIdx = 0;
    state.flashFlipped = false;
    render();
    saveUiState(0);
  };
  window.cbseOpenChapterSlides = function (chId, slideIdx) {
    stopSpeech();
    const ch = getChapter(chId);
    if (!ch) return;
    const slides = getChapterSlides(ch);
    state.view = 'chapter';
    state.chapterId = chId;
    state.search = '';
    state.chapterTab = 'overview';
    state.overviewSub = slides.length ? 'slides' : 'formulas';
    state.slideIdx = slides.length ? Math.max(0, Math.min(slides.length - 1, Number(slideIdx) || 0)) : 0;
    state.slidePlaying = false;
    touchActivity();
    render();
    cbseScrollTop();
    saveUiState(0);
  };

  function buildSlideRelatedQChips(ch, sl) {
    const qIds = Array.isArray(sl && sl.qIds) ? sl.qIds : [];
    if (!qIds.length) return '';
    const qs = (ch.questions || []);
    const chips = qIds.map(qId => {
      const q = qs.find(x => x.id === qId);
      if (!q) return '';
      const qNumMatch = String(q.q || '').match(/^Q\d+/i);
      const qLabel = qNumMatch ? qNumMatch[0] : q.type;
      return `<button type="button" class="slide-q-chip" onclick="openBlackboard('${esc(q.id)}')" title="${esc(stripTagsPlain(q.q))}">👨‍🏫 Teach ${esc(qLabel)}</button>`;
    }).filter(Boolean).join('');
    if (!chips) return '';
    return `
      <div class="slide-q-wrap">
        <span class="slide-q-lbl">Practice in Teach Mode:</span>
        <div class="slide-q-chips">${chips}</div>
      </div>
    `;
  }

  function renderSlideStageHtml(ch, idx) {
    const slides = getChapterSlides(ch);
    if (!slides.length) return '';
    const safeIdx = Math.max(0, Math.min(slides.length - 1, idx));
    const sl = slides[safeIdx];
    return `
      <div class="slide-stage-head">
        <div class="slide-stage-meta">
          <span class="slide-counter-pill">Slide ${safeIdx + 1} / ${slides.length}</span>
          ${sl.tag ? `<span class="slide-tag-pill">${esc(sl.tag)}</span>` : ''}
        </div>
        <button type="button" class="act-btn" onclick="openCbseSlideZoomDeck('${esc(ch.id)}', ${safeIdx})">🔍 Fullscreen</button>
      </div>
      <h3 class="slide-stage-title">${esc(sl.title)}</h3>
      ${sl.img ? `
        <button type="button" class="slide-img-btn" onclick="openCbseSlideZoomDeck('${esc(ch.id)}', ${safeIdx})" title="Tap to enlarge slide">
          <img src="${esc(sl.img)}" alt="${esc(sl.title)}" class="slide-stage-img">
          <span class="slide-tap-badge">🔍 Tap for fullscreen</span>
        </button>
      ` : `
        <div class="slide-html-stage">${sl.html || ''}</div>
      `}
      <div class="slide-controls">
        <button type="button" class="slide-ctrl-btn" onclick="cbseSlideGo(0)" ${safeIdx <= 0 ? 'disabled' : ''}>⏮ First</button>
        <button type="button" class="slide-ctrl-btn" onclick="cbseSlideStep(-1)" ${safeIdx <= 0 ? 'disabled' : ''}>◀ Prev</button>
        <button type="button" class="slide-ctrl-btn play" id="cbseSlidePlayBtn" onclick="cbseSlideTogglePlay()">${state.slidePlaying ? '⏸ Pause' : '▶ Voice Explain'}</button>
        <button type="button" class="slide-ctrl-btn" onclick="cbseSlideStep(1)" ${safeIdx >= slides.length - 1 ? 'disabled' : ''}>Next ▶</button>
      </div>
      <div class="slide-explain-box">
        <div class="slide-explain-lbl">💡 Easy Concept Summary</div>
        <div class="slide-explain-text">${esc(sl.summary)}</div>
        ${buildSlideRelatedQChips(ch, sl)}
      </div>
    `;
  }

  function updateSlideStageInPlace(ch) {
    const stage = document.getElementById('cbseSlideStage');
    if (!stage) {
      render();
      return;
    }
    stage.innerHTML = renderSlideStageHtml(ch, state.slideIdx);
    document.querySelectorAll('.slide-nav-pill').forEach((btn, i) => {
      btn.classList.toggle('active', i === state.slideIdx);
    });
  }

  function cbseSpeakCurrentSlide(ch) {
    const inCustomZoom = (state.slideZoom.open && Array.isArray(state.slideZoom.customDeck) && state.slideZoom.chId === ch.id);
    const slides = inCustomZoom ? getActiveZoomDeck(ch) : getChapterSlides(ch);
    if (!slides.length || !state.slidePlaying) return;
    const myIdx = state.slideZoom.open && !state.slideZoom.singleSlide ? state.slideZoom.idx : state.slideIdx;
    const sl = slides[myIdx];
    if (!sl) {
      state.slidePlaying = false;
      return;
    }
    if (inCustomZoom && getSlideDialogue(sl).length) {
      speakDialogueSequence(ch, sl, state.slideZoom.lineIdx >= 0 ? state.slideZoom.lineIdx : 0);
      return;
    }
    const mySeq = speechSeq;
    speakText(`${sl.title}. ${sl.speech || sl.summary}`, {
      rate: 0.88,
      onDone: () => {
        if (mySeq !== speechSeq || !state.slidePlaying) return;
        const stillInSlides = (!inCustomZoom && isOverviewSlidesOpen(ch.id));
        const stillInZoom = (state.slideZoom.open && !state.slideZoom.singleSlide && state.slideZoom.chId === ch.id && (Array.isArray(state.slideZoom.customDeck) === inCustomZoom));
        if (!stillInSlides && !stillInZoom) {
          state.slidePlaying = false;
          return;
        }
        if (myIdx < slides.length - 1) {
          if (!inCustomZoom) state.slideIdx = myIdx + 1;
          if (stillInZoom) state.slideZoom.idx = myIdx + 1;
          if (stillInSlides) updateSlideStageInPlace(ch);
          if (stillInZoom) renderSlideZoomModal();
          if (!inCustomZoom) saveUiState();
          setTimeout(() => {
            if (mySeq === speechSeq && state.slidePlaying) cbseSpeakCurrentSlide(ch);
          }, 450);
        } else {
          state.slidePlaying = false;
          if (stillInSlides) updateSlideStageInPlace(ch);
          if (stillInZoom) renderSlideZoomModal();
        }
      }
    });
  }

  window.cbseSlideGo = function (idx) {
    const ch = getChapter(state.chapterId);
    const slides = getChapterSlides(ch);
    if (!slides.length) return;
    const wasPlaying = state.slidePlaying;
    stopSpeech();
    state.slideIdx = Math.max(0, Math.min(slides.length - 1, Number(idx) || 0));
    if (wasPlaying) state.slidePlaying = true;
    updateSlideStageInPlace(ch);
    saveUiState();
    if (state.slidePlaying) cbseSpeakCurrentSlide(ch);
  };

  window.cbseSlideStep = function (delta) {
    window.cbseSlideGo(state.slideIdx + delta);
  };

  window.cbseSlideTogglePlay = function () {
    const ch = getChapter(state.chapterId);
    const slides = getChapterSlides(ch);
    if (!slides.length) return;
    if (state.slidePlaying) {
      stopSpeech();
      updateSlideStageInPlace(ch);
      return;
    }
    stopSpeech();
    state.slidePlaying = true;
    updateSlideStageInPlace(ch);
    cbseSpeakCurrentSlide(ch);
  };

  function renderChapterSlidesTab(ch) {
    const slides = getChapterSlides(ch);
    const comics = getChapterComics(ch);
    if (!slides.length) return '';
    const safeIdx = Math.max(0, Math.min(slides.length - 1, state.slideIdx));
    state.slideIdx = safeIdx;
    return `
      <div class="slide-deck-wrap">
        <div class="info-box"><strong>📽️ Visual Lesson Slide Show (${slides.length} Slides):</strong> Step through the lesson visually, tap <strong>▶ Voice Explain</strong> to listen, or tap any <strong>👨‍🏫 Teach Q#</strong> button below a slide to practice that board question.</div>
        <div class="slide-stage-card" id="cbseSlideStage">
          ${renderSlideStageHtml(ch, safeIdx)}
        </div>
        ${comics.length ? `
          <div class="panel" style="margin-top:14px;">
            <div class="sec-title" style="margin-bottom:10px;"><span>📖 Visual Story Comics (Loads on Demand)</span><span class="sec-sub">${comics.length} Comic${comics.length > 1 ? 's' : ''}</span></div>
            <div class="comic-shelf">
              ${comics.map(cm => buildComicStepCardHtml(ch, cm, `📖 Read (${cm.pagesCount || 5}p)`)).join('')}
            </div>
          </div>
        ` : ''}
        <div class="panel" style="margin-top:14px;">
          <div class="sec-title" style="margin-bottom:10px;"><span>🗂️ Jump to Any Topic Slide</span><span class="sec-sub">${slides.length} Slides</span></div>
          <div class="slide-nav-grid">
            ${slides.map((s, i) => `
              <button type="button" class="slide-nav-pill ${i === safeIdx ? 'active' : ''}" onclick="cbseSlideGo(${i})">
                <span class="slide-nav-num">${i + 1}</span>
                <span class="slide-nav-txt">${esc(s.title)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Chapter Flashcards Mode (Available for Every Lesson)
     -------------------------------------------------------------------------- */
  function getFlashProgress(chId) {
    const all = loadJSON(STORE.FLASH, {});
    return (all && all[chId] && typeof all[chId] === 'object') ? all[chId] : {};
  }

  function saveFlashProgress(chId, map) {
    const all = loadJSON(STORE.FLASH, {});
    all[chId] = map;
    saveJSON(STORE.FLASH, all);
  }

  function getFlashDisplayIndices(ch) {
    const raw = getChapterFlashcards(ch);
    const total = raw.length;
    if (!total) return [];
    let order = state.flashOrder[ch.id];
    if (!Array.isArray(order) || order.length !== total) {
      order = Array.from({ length: total }, (_, i) => i);
      state.flashOrder[ch.id] = order;
    }
    if (state.flashFilter === 'review') {
      const prog = getFlashProgress(ch.id);
      return order.filter(idx => prog[idx] !== 'got');
    }
    return order;
  }

  function formatFlashTextHtml(str) {
    return esc(String(str || '')).replace(/\n/g, '<br>');
  }

  function renderFlashStageHtml(ch) {
    const raw = getChapterFlashcards(ch);
    const prog = getFlashProgress(ch.id);
    let mastered = 0;
    raw.forEach((_, i) => { if (prog[i] === 'got') mastered++; });
    const needReviewCount = raw.length - mastered;
    const indices = getFlashDisplayIndices(ch);
    const pct = raw.length ? Math.round((mastered / raw.length) * 100) : 0;

    const topBar = `
      <div class="flash-top-bar">
        <div class="flash-prog-wrap">
          <div class="flash-prog-meta">
            <span><strong>Mastered: ${mastered} / ${raw.length}</strong> (${pct}%)</span>
            ${mastered > 0 || Object.keys(prog).length > 0 ? `<button type="button" class="flash-reset-link" onclick="cbseFlashReset()">↻ Reset</button>` : ''}
          </div>
          <div class="flash-prog-track"><div class="flash-prog-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="flash-filter-row">
          <button type="button" class="f-chip ${state.flashFilter === 'all' ? 'active' : ''}" onclick="cbseFlashSetFilter('all')">All Cards (${raw.length})</button>
          <button type="button" class="f-chip ${state.flashFilter === 'review' ? 'active' : ''}" onclick="cbseFlashSetFilter('review')">Need Practice (${needReviewCount})</button>
        </div>
      </div>
    `;

    if (!indices.length) {
      return `
        ${topBar}
        <div class="flash-done-card">
          <div style="font-size:38px;">🏆</div>
          <h3>All ${raw.length} Flashcards Mastered!</h3>
          <p>Awesome job revising <strong>${esc(ch.title)}</strong>. Switch to <strong>All Cards</strong> or tap <strong>↻ Reset</strong> to practice again.</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="slide-promo-btn" onclick="cbseFlashSetFilter('all')">View All Cards</button>
            <button type="button" class="slide-ctrl-btn" onclick="cbseFlashReset()">↻ Reset Progress</button>
          </div>
        </div>
      `;
    }

    const safeIdx = Math.max(0, Math.min(indices.length - 1, state.flashIdx));
    state.flashIdx = safeIdx;
    const origIdx = indices[safeIdx];
    const card = raw[origIdx];
    const status = prog[origIdx] || '';
    const isFlipped = !!state.flashFlipped;

    return `
      ${topBar}
      <button type="button" id="cbseFlashCard" class="flash-card ${isFlipped ? 'is-flipped' : ''}" onclick="cbseFlashFlip()" aria-live="polite">
        <div class="flash-card-head">
          <span class="flash-side-badge ${isFlipped ? 'ans' : 'q'}">${isFlipped ? '✓ ANSWER' : '❓ QUESTION'} • ${safeIdx + 1} / ${indices.length}</span>
          ${status === 'got' ? `<span class="flash-status-pill ok">✓ Mastered</span>` : (status === 'review' ? `<span class="flash-status-pill rev">↻ Practice</span>` : '')}
        </div>
        <div class="flash-card-body">
          ${isFlipped ? formatFlashTextHtml(card.a) : formatFlashTextHtml(card.q)}
        </div>
        <div class="flash-card-hint">${isFlipped ? '👆 Tap card to see Question' : '👆 Tap card to see Answer'}</div>
      </button>

      <div class="flash-rate-row">
        <button type="button" class="flash-rate-btn rev" onclick="cbseFlashMark('review')">↻ Need Practice</button>
        <button type="button" class="flash-rate-btn got" onclick="cbseFlashMark('got')">✓ Got It!</button>
      </div>

      <div class="slide-controls">
        <button type="button" class="slide-ctrl-btn" onclick="cbseFlashStep(-1)" ${safeIdx <= 0 ? 'disabled' : ''}>◀ Prev</button>
        <button type="button" class="slide-ctrl-btn" onclick="cbseFlashListen()">🔊 Listen</button>
        <button type="button" class="slide-ctrl-btn" onclick="cbseFlashShuffle()">🔀 Shuffle</button>
        <button type="button" class="slide-ctrl-btn" onclick="cbseFlashStep(1)" ${safeIdx >= indices.length - 1 ? 'disabled' : ''}>Next ▶</button>
      </div>
    `;
  }

  function updateFlashStageInPlace(ch) {
    const el = document.getElementById('cbseFlashStage');
    if (!el) { render(); return; }
    el.innerHTML = renderFlashStageHtml(ch);
  }

  window.cbseFlashFlip = function () {
    const ch = getChapter(state.chapterId);
    if (!ch) return;
    state.flashFlipped = !state.flashFlipped;
    updateFlashStageInPlace(ch);
  };

  window.cbseFlashStep = function (delta) {
    stopSpeech();
    const ch = getChapter(state.chapterId);
    if (!ch) return;
    const indices = getFlashDisplayIndices(ch);
    if (!indices.length) return;
    state.flashIdx = Math.max(0, Math.min(indices.length - 1, state.flashIdx + delta));
    state.flashFlipped = false;
    updateFlashStageInPlace(ch);
  };

  window.cbseFlashMark = function (status) {
    stopSpeech();
    const ch = getChapter(state.chapterId);
    if (!ch) return;
    const indices = getFlashDisplayIndices(ch);
    if (!indices.length) return;
    const origIdx = indices[Math.max(0, Math.min(indices.length - 1, state.flashIdx))];
    const prog = getFlashProgress(ch.id);
    prog[origIdx] = status;
    saveFlashProgress(ch.id, prog);
    touchActivity();
    state.flashFlipped = false;
    const nextIndices = getFlashDisplayIndices(ch);
    if (state.flashFilter === 'review') {
      state.flashIdx = nextIndices.length ? Math.min(state.flashIdx, nextIndices.length - 1) : 0;
    } else if (state.flashIdx < nextIndices.length - 1) {
      state.flashIdx++;
    }
    updateFlashStageInPlace(ch);
  };

  window.cbseFlashShuffle = function () {
    stopSpeech();
    const ch = getChapter(state.chapterId);
    if (!ch) return;
    const raw = getChapterFlashcards(ch);
    const arr = Array.from({ length: raw.length }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    state.flashOrder[ch.id] = arr;
    state.flashIdx = 0;
    state.flashFlipped = false;
    updateFlashStageInPlace(ch);
  };

  window.cbseFlashSetFilter = function (f) {
    stopSpeech();
    const ch = getChapter(state.chapterId);
    if (!ch) return;
    state.flashFilter = (f === 'review') ? 'review' : 'all';
    state.flashIdx = 0;
    state.flashFlipped = false;
    updateFlashStageInPlace(ch);
  };

  window.cbseFlashReset = function () {
    stopSpeech();
    const ch = getChapter(state.chapterId);
    if (!ch) return;
    saveFlashProgress(ch.id, {});
    state.flashFilter = 'all';
    state.flashIdx = 0;
    state.flashFlipped = false;
    updateFlashStageInPlace(ch);
  };

  window.cbseFlashListen = function () {
    const ch = getChapter(state.chapterId);
    if (!ch) return;
    const raw = getChapterFlashcards(ch);
    const indices = getFlashDisplayIndices(ch);
    if (!indices.length) return;
    const card = raw[indices[Math.max(0, Math.min(indices.length - 1, state.flashIdx))]];
    if (!card) return;
    stopSpeech();
    const txt = state.flashFlipped ? `Answer. ${card.a}` : `Question. ${card.q}`;
    speakText(txt);
  };

  function renderChapterFlashcardsTab(ch) {
    const cards = getChapterFlashcards(ch);
    if (!cards.length) return '';
    return `
      <div class="flash-deck-wrap">
        <div class="info-box"><strong>🃏 Quick Revision Flashcards (${cards.length} Cards):</strong> Tap the card to flip between <strong>Question</strong> and <strong>Answer</strong>, then mark <strong>✓ Got It!</strong> or <strong>↻ Need Practice</strong> for fast exam recall.</div>
        <div id="cbseFlashStage">
          ${renderFlashStageHtml(ch)}
        </div>
      </div>
    `;
  }
  window.cbseSetPartFilter = function (p) { stopSpeech(); state.partFilter = p; render(); saveUiState(); };
  window.cbseSearch = function (val) {
    state.search = val || '';
    render();
    saveUiState();
  };
  window.cbseClearSearch = function () {
    state.search = '';
    render();
    saveUiState();
    const inp = document.getElementById('cbseSearchInput');
    if (inp) inp.focus();
  };
  window.cbseJumpToResultQ = function (chId, qId) {
    const found = findQuestion(qId);
    const ch = (found && found.chapter) || getChapter(chId);
    if (!ch) return;
    const isSci = isScienceChapter(ch);
    if (found && found.question && !isSci && found.question.level === 'standard') state.track = 'standard';
    state.search = '';
    state.view = 'chapter';
    state.chapterId = ch.id;
    state.chapterTab = 'exam';
    state.partFilter = 'all';
    if (found && found.question) state.openSolIds[found.question.id] = true;
    try {
      const targetHash = found && found.question ? `#chapter/${ch.id}/q/${found.question.id}` : `#chapter/${ch.id}`;
      history.replaceState(null, '', targetHash);
    } catch (e) {}
    render();
    if (found && found.question) {
      requestAnimationFrame(() => {
        const el = document.getElementById('qcard_' + found.question.id);
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'auto', block: 'center' });
      });
    } else {
      cbseScrollTop();
    }
    saveUiState();
  };
  window.cbseSubmitSearch = function (explicitVal) {
    const inp = document.getElementById('cbseSearchInput');
    const raw = (typeof explicitVal === 'string' ? explicitVal : (inp ? inp.value : state.search)) || '';
    const trimmed = raw.trim();
    if (!trimmed) {
      if (inp) inp.focus();
      return;
    }
    state.search = trimmed;
    const scope = (state.view === 'maths' || state.view === 'science') ? state.view : 'all';
    const res = cbseFindMatches(trimmed, scope);
    if (res.direct) {
      const d = res.direct;
      if (d.kind === 'view') {
        window.cbseGo(d.view, d.param);
        return;
      }
      if (d.kind === 'chapter') {
        window.cbseGo('chapter', d.chId);
        return;
      }
      if (d.kind === 'question') {
        window.cbseJumpToResultQ(d.chId, d.qId);
        return;
      }
    }
    render();
    cbseScrollTop();
    saveUiState();
  };
  window.cbseStartVoiceSearch = function () {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const inp = document.getElementById('cbseSearchInput');
    const btn = document.getElementById('cbseVoiceSearchBtn');
    if (!SpeechRec) {
      if (inp) {
        inp.focus();
        inp.placeholder = 'Voice requires Chrome/Android — type topic (e.g. Science, Triangle, Ch5 Q43)';
      }
      return;
    }
    try {
      if (window.__cbseVoiceRec) {
        try { window.__cbseVoiceRec.stop(); } catch (e) {}
        window.__cbseVoiceRec = null;
        if (btn) btn.classList.remove('listening');
        return;
      }
      const rec = new SpeechRec();
      rec.lang = 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      window.__cbseVoiceRec = rec;
      if (btn) btn.classList.add('listening');
      if (inp) inp.placeholder = 'Listening... Speak CBSE topic (e.g. Science, Triangle, Q43)';
      rec.onresult = (e) => {
        const text = (e && e.results && e.results[0] && e.results[0][0] && e.results[0][0].transcript) ? e.results[0][0].transcript.trim() : '';
        if (text) {
          if (inp) inp.value = text;
          window.cbseSubmitSearch(text);
        }
      };
      rec.onerror = () => {
        if (btn) btn.classList.remove('listening');
        if (inp) inp.placeholder = 'Search CBSE Maths & Science chapters, formulas, equations, questions...';
        window.__cbseVoiceRec = null;
      };
      rec.onend = () => {
        if (btn) btn.classList.remove('listening');
        if (inp) inp.placeholder = 'Search CBSE Maths & Science chapters, formulas, equations, questions...';
        window.__cbseVoiceRec = null;
      };
      rec.start();
    } catch (e) {
      if (btn) btn.classList.remove('listening');
    }
  };

  window.cbseToggleSol = function (qId) {
    state.openSolIds[qId] = !state.openSolIds[qId];
    render();
    saveUiState();
  };

  window.cbseTogglePrac = function (qId) {
    state.openPracIds[qId] = !state.openPracIds[qId];
    render();
    saveUiState();
  };

  window.cbseToggleBookmark = function (qId) {
    const list = loadJSON(STORE.BOOKMARKS, []);
    const i = list.indexOf(qId);
    if (i >= 0) list.splice(i, 1); else list.push(qId);
    saveJSON(STORE.BOOKMARKS, list);
    render();
  };

  window.cbseToggleDone = function (chId) {
    const list = loadJSON(STORE.DONE, []);
    const i = list.indexOf(chId);
    if (i >= 0) list.splice(i, 1); else list.push(chId);
    saveJSON(STORE.DONE, list);
    touchActivity();
    render();
  };

  window.cbseToggleTrack = function () {
    state.track = (state.track === 'standard') ? 'basic' : 'standard';
    saveRaw(STORE.TRACK, state.track);
    render();
  };

  function recordMcqAttempt(chId, qIdx, isCorrect) {
    if (!chId || qIdx === undefined || qIdx === null) return;
    const all = loadJSON(STORE.MCQ_STATS, {});
    if (!all[chId] || typeof all[chId] !== 'object') all[chId] = {};
    const prev = all[chId][qIdx] || { right: 0, wrong: 0, streak: 0, lastOk: false };
    if (isCorrect) {
      prev.right = (prev.right || 0) + 1;
      prev.streak = (prev.streak || 0) + 1;
      prev.lastOk = true;
    } else {
      prev.wrong = (prev.wrong || 0) + 1;
      prev.streak = 0;
      prev.lastOk = false;
    }
    prev.updatedAt = Date.now();
    all[chId][qIdx] = prev;
    saveJSON(STORE.MCQ_STATS, all);
  }

  function getChapterMcqStats(chId) {
    const all = loadJSON(STORE.MCQ_STATS, {});
    return (all && all[chId] && typeof all[chId] === 'object') ? all[chId] : {};
  }

  function recordMockHistoryEntry(entry) {
    if (!entry) return;
    const list = loadJSON(STORE.MOCK_HISTORY, []);
    const next = [entry].concat(Array.isArray(list) ? list : []).slice(0, 50);
    saveJSON(STORE.MOCK_HISTORY, next);
  }

  function getChapterMockHistory(chId) {
    const list = loadJSON(STORE.MOCK_HISTORY, []);
    return (Array.isArray(list) ? list : []).filter(r => r && r.chapterId === chId);
  }

  function analyzeChapterProgress(ch) {
    const mcqs = Array.isArray(ch.mcqs) ? ch.mcqs : [];
    const stats = getChapterMcqStats(ch.id);
    const ansMap = state.quizAnswers[ch.id] || {};
    const strongMcqs = [];
    const weakMcqs = [];
    const unattemptedMcqs = [];
    let totalRight = 0;
    let totalWrong = 0;

    mcqs.forEach((m, idx) => {
      const rec = stats[idx];
      if (rec) {
        totalRight += (rec.right || 0);
        totalWrong += (rec.wrong || 0);
        const isMastered = rec.lastOk && (rec.wrong === 0 || rec.streak >= 2);
        if (isMastered) strongMcqs.push({ idx, m, rec });
        else weakMcqs.push({ idx, m, rec });
      } else if (ansMap[idx] !== undefined) {
        const ok = ansMap[idx] === m.ans;
        if (ok) { totalRight += 1; strongMcqs.push({ idx, m, rec: { right: 1, wrong: 0, streak: 1, lastOk: true } }); }
        else { totalWrong += 1; weakMcqs.push({ idx, m, rec: { right: 0, wrong: 1, streak: 0, lastOk: false } }); }
      } else {
        unattemptedMcqs.push({ idx, m });
      }
    });

    const flashcards = getChapterFlashcards(ch);
    const flashProg = getFlashProgress(ch.id);
    let flashMastered = 0;
    let flashReview = 0;
    flashcards.forEach((_, i) => {
      if (flashProg[i] === 'got') flashMastered++;
      else if (flashProg[i] === 'review') flashReview++;
    });

    const chMocks = getChapterMockHistory(ch.id);
    const bestMockPct = chMocks.reduce((mx, r) => Math.max(mx, Number(r.accuracy) || 0), 0);
    const totalAttempts = totalRight + totalWrong;
    const quizStore = loadJSON(STORE.QUIZ, {});
    const bestRec = quizStore[ch.id];
    const overallAcc = totalAttempts > 0
      ? Math.round((totalRight / totalAttempts) * 100)
      : (bestRec && bestRec.total ? Math.round((bestRec.best / bestRec.total) * 100) : null);

    return {
      mcqs, ansMap, strongMcqs, weakMcqs, unattemptedMcqs,
      totalRight, totalWrong, totalAttempts, overallAcc,
      flashcards, flashMastered, flashReview,
      chMocks, bestMockPct, bestRec
    };
  }

  window.cbseAnswerMcq = function (chId, qIdx, optIdx) {
    if (!state.quizAnswers[chId]) state.quizAnswers[chId] = {};
    if (state.quizAnswers[chId][qIdx] !== undefined) return;
    state.quizAnswers[chId][qIdx] = optIdx;
    touchActivity();

    const ch = getChapter(chId);
    if (ch && ch.mcqs && ch.mcqs[qIdx]) {
      recordMcqAttempt(chId, qIdx, optIdx === ch.mcqs[qIdx].ans);
      const answered = Object.keys(state.quizAnswers[chId]).length;
      if (answered === ch.mcqs.length) {
        let correct = 0;
        ch.mcqs.forEach((m, i) => { if (state.quizAnswers[chId][i] === m.ans) correct++; });
        const quizStore = loadJSON(STORE.QUIZ, {});
        const prev = quizStore[chId] || { best: 0, total: ch.mcqs.length };
        quizStore[chId] = { best: Math.max(prev.best, correct), total: ch.mcqs.length, last: correct };
        saveJSON(STORE.QUIZ, quizStore);
      }
    }
    render();
    saveUiState();
  };

  window.cbseResetQuiz = function (chId) {
    delete state.quizAnswers[chId];
    render();
    saveUiState();
  };

  window.cbseToggleDark = function () {
    const dark = !document.body.classList.contains('dark');
    document.body.classList.toggle('dark', dark);
    saveRaw(STORE.THEME, dark ? 'dark' : 'light');
  };

  window.cbseSwitchBoard = function () {
    try { localStorage.removeItem('vm_board'); } catch (e) {}
    window.location.href = './index.html?switch=1';
  };

  window.cbseInstallApp = function () {
    const p = window.deferredInstallPrompt;
    if (!p) return;
    p.prompt();
    p.userChoice.finally(() => {
      window.deferredInstallPrompt = null;
      const btn = document.getElementById('cbseInstallBtn');
      if (btn) btn.style.display = 'none';
    });
  };

  /* --------------------------------------------------------------------------
     Renderers
     -------------------------------------------------------------------------- */
  function renderBreadcrumb() {
    const bc = document.getElementById('cbseBreadcrumb');
    if (!bc) return;
    const parts = [`<button type="button" onclick="cbseGo('home')">Home</button>`];
    let inScience = false;
    if (state.view === 'maths') {
      parts.push(`<span>/</span><span class="curr">Mathematics</span>`);
    } else if (state.view === 'science') {
      inScience = true;
      parts.push(`<span>/</span><span class="curr">Science</span>`);
    } else if (state.view === 'chapter') {
      const ch = getChapter(state.chapterId);
      inScience = isScienceChapter(ch);
      parts.push(`<span>/</span><button type="button" onclick="cbseGo('${inScience ? 'science' : 'maths'}')">${inScience ? 'Science' : 'Mathematics'}</button>`);
      if (ch) parts.push(`<span>/</span><span class="curr">Ch ${ch.num}: ${esc(ch.title)}</span>`);
    } else if (state.view === 'blueprint') {
      inScience = state.blueprintSubject === 'science';
      parts.push(`<span>/</span><span class="curr">Board Blueprint</span>`);
    } else if (state.view === 'formulas') {
      inScience = state.formulaSubject === 'science';
      parts.push(`<span>/</span><span class="curr">${inScience ? 'Science Equations &amp; Laws' : 'All Maths Formulas'}</span>`);
    } else if (state.view === 'bookmarks') {
      parts.push(`<span>/</span><span class="curr">Saved Questions</span>`);
    } else if (state.view === 'papers') {
      inScience = state.paperSubject === 'science';
      if (state.activePaperId) {
        parts.push(`<span>/</span><button type="button" onclick="cbseOpenPaper(null)">Sample Papers</button>`);
        const p = getSamplePapers().find(x => x.id === state.activePaperId);
        parts.push(`<span>/</span><span class="curr">${esc(p ? p.shortTitle : 'Paper')}</span>`);
      } else {
        parts.push(`<span>/</span><span class="curr">Sample Papers (80M)</span>`);
      }
    } else if (state.view === 'preview') {
      const subj = getSyllabus().subjects.find(s => s.id === state.previewSubjectId);
      parts.push(`<span>/</span><span class="curr">${esc(subj ? subj.name : 'Syllabus')}</span>`);
    }
    bc.innerHTML = parts.join('');
    const trackBtn = document.getElementById('trackToggleBtn');
    if (trackBtn) {
      if (inScience) {
        trackBtn.textContent = '🔬 Code 086';
        trackBtn.style.pointerEvents = 'none';
      } else {
        trackBtn.textContent = state.track === 'standard' ? '📐 Standard (041)' : '📐 Basic (241)';
        trackBtn.style.pointerEvents = '';
      }
    }
  }

  function renderQuestionCard(ch, q, showChLabel) {
    const bookmarks = loadJSON(STORE.BOOKMARKS, []);
    const isSaved = bookmarks.includes(q.id);
    const isOpen = !!state.openSolIds[q.id];
    const isPracOpen = !!state.openPracIds[q.id];
    const isPlaying = state.playingId === q.id;
    const prac = q.practice;
    const qSlides = getQuestionSlides(ch, q);
    const chSlides = getChapterSlides(ch);
    const qComics = getQuestionComics(ch, q);
    return `
      <div class="q-card" id="qcard_${esc(q.id)}">
        <div class="q-head">
          <div class="q-badges">
            ${showChLabel ? `<span class="q-tag">${isScienceChapter(ch) ? 'Sci' : 'Maths'} Ch ${ch.num}: ${esc(ch.title)}</span>` : ''}
            <span class="q-tag marks">${esc(q.type)}</span>
            ${isScienceChapter(ch) ? `<span class="q-tag" title="CBSE Class 10 Science (Code 086)">NCERT 086</span>` : (q.level === 'standard' ? `<span class="q-tag std" title="Higher Order Thinking Skills — key for Standard (041)">Standard / HOTS</span>` : `<span class="q-tag" title="Important for both Basic (241) and Standard (041)">Basic &amp; Standard</span>`)}
            ${qSlides.length ? `<span class="q-tag slide-tag" title="Includes visual concept slide in Teach Mode">🖼️ Slide</span>` : ''}
            ${qComics.length ? `<span class="q-tag comic-tag" title="${qComics[0].pagesCount || 5}-page visual story comic (loads on demand)">📖 Comic</span>` : ''}
          </div>
          <div class="q-actions">
            ${(q.videoUrl || q.videoFile) ? `<button type="button" class="act-btn video" onclick="openCbseVideo('${esc(q.id)}')" title="Watch Video Solution">🎬 Video</button>` : ''}
            ${qSlides.length > 1 ? `<button type="button" class="act-btn slide" onclick="openCbseQuestionSlideShow('${esc(ch.id)}','${esc(q.id)}',0)" title="Open ${qSlides.length}-slide interactive visual slideshow with Voice">🖼️ Slides (${qSlides.length})</button>` : ''}
            ${qComics.length ? `<button type="button" class="act-btn comic" onclick="openCbseComic('${esc(ch.id)}','${esc(qComics[0].id)}')" title="Read ${qComics[0].pagesCount || 5}-page visual story comic">📖 Comic (${qComics[0].pagesCount || 5}p)</button>` : ''}
            <button type="button" class="act-btn listen ${isPlaying ? 'playing' : ''}" data-listen-id="${esc(q.id)}" onclick="cbseListenQuestion('${esc(q.id)}')">
              ${isPlaying ? '⏹ Stop' : '🔊 Listen'}
            </button>
            <button type="button" class="act-btn teach" onclick="openBlackboard('${esc(q.id)}')">👨‍🏫 Teach</button>
            <div class="cbse-ai-drop-wrap" id="cbseAiDrop_${esc(q.id)}">
              <button type="button" class="act-btn ask-ai" onclick="cbseToggleAiMenu('${esc(q.id)}', event)" title="Ask AI Teacher for help">🤖 Ask AI ▾</button>
              <div class="cbse-ai-drop-menu">
                <button type="button" class="cbse-ai-drop-item" onclick="cbseOpenAiMode('${esc(q.id)}', 'simple', event)">
                  <span>💡</span><span><strong>I don't understand</strong><small>Simple analogy &amp; concept</small></span>
                </button>
                <button type="button" class="cbse-ai-drop-item" onclick="cbseOpenAiMode('${esc(q.id)}', 'steps', event)">
                  <span>📝</span><span><strong>Step-by-step solution</strong><small>Formulas &amp; full working</small></span>
                </button>
                <button type="button" class="cbse-ai-drop-item" onclick="cbseOpenAiMode('${esc(q.id)}', 'mindmap', event)">
                  <span>🎨</span><span><strong>Mind Map &amp; Diagram</strong><small>Visual SVG explanation</small></span>
                </button>
                <button type="button" class="cbse-ai-drop-item" onclick="cbseOpenAiMode('${esc(q.id)}', 'tips', event)">
                  <span>⭐</span><span><strong>Exam Scoring Tips</strong><small>Step-marks &amp; common traps</small></span>
                </button>
              </div>
            </div>
            <button type="button" class="act-btn eval" onclick="cbseOpenEvaluator('${esc(q.id)}')" title="Type or upload photo of your answer for AI evaluation">📝 Evaluate</button>
            <button type="button" class="act-btn star ${isSaved ? 'saved' : ''}" onclick="cbseToggleBookmark('${esc(q.id)}')">${isSaved ? '★ Saved' : '☆ Save'}</button>
          </div>
        </div>
        <div class="q-text">${q.q}</div>
        <button type="button" class="sol-toggle" onclick="cbseToggleSol('${esc(q.id)}')">
          ${isOpen ? '🙈 Hide Solution, Teacher Note &amp; Practice' : '👁 Show 1. Solution • 2. Teacher Explanation • 3. Practice'}
        </button>
        ${isOpen ? `
          <div class="sol-body">
            <div class="sol-section step-sol">
              <div class="sol-label">1. Step-by-Step Solution</div>
              ${q.ans}
              ${q.visualHtml || ''}
              ${qSlides.length ? `
                <div class="q-slide-wrap">
                  <div class="q-slide-head">
                    <span>🖼️ Visual Concept Slide${qSlides.length > 1 ? `s (${qSlides.length})` : ''}</span>
                    ${qSlides.length > 1
                      ? `<button type="button" class="q-slide-deck-btn" onclick="openCbseQuestionSlideShow('${esc(ch.id)}','${esc(q.id)}',0)">📽️ Play Slide Show (${qSlides.length})</button>`
                      : `<button type="button" class="q-slide-deck-btn" onclick="cbseOpenChapterSlides('${esc(ch.id)}', ${Math.max(0, chSlides.findIndex(s => s.id === qSlides[0].id))})">📽️ Open Lesson Slideshow (${chSlides.length})</button>`}
                  </div>
                  <div class="q-slide-grid${qSlides.length > 2 ? ' compact' : ''}">
                    ${qSlides.map((sl, slIdx) => `
                      <div class="q-slide-card">
                        <button type="button" class="q-slide-img-btn" onclick="${qSlides.length > 1 ? `openCbseQuestionSlideShow('${esc(ch.id)}','${esc(q.id)}',${slIdx})` : `openCbseSlideZoomById('${esc(ch.id)}','${esc(sl.id)}')`}" title="Tap to view slideshow fullscreen">
                          <img src="${esc(sl.img)}" alt="${esc(sl.title)}" class="q-slide-img" loading="lazy">
                        </button>
                        <div class="q-slide-cap">
                          <strong>${esc(sl.title)}</strong>
                          <button type="button" class="q-slide-zoom-btn" onclick="${qSlides.length > 1 ? `openCbseQuestionSlideShow('${esc(ch.id)}','${esc(q.id)}',${slIdx})` : `openCbseSlideZoomById('${esc(ch.id)}','${esc(sl.id)}')`}">🔍 View</button>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              ${qComics.length ? `
                <div class="q-comic-wrap">
                  ${qComics.map(cm => buildComicStepCardHtml(ch, cm, `📖 Read ${cm.pagesCount || 5}-Page Comic`)).join('')}
                </div>
              ` : ''}
            </div>
            ${q.teacherNote ? `
              <div class="sol-section teacher-exp">
                <div class="sol-label">2. Teacher Explanation</div>
                ${q.teacherNote}
              </div>
            ` : ''}
            ${prac && prac.q ? `
              <div class="sol-section practice-box">
                <div class="sol-label">3. Practice Same-Type Question</div>
                <div>${prac.q}</div>
                <button type="button" class="prac-toggle" onclick="cbseTogglePrac('${esc(q.id)}')">
                  ${isPracOpen ? '🙈 Hide Practice Answer' : '✓ Check Practice Answer'}
                </button>
                ${isPracOpen ? `<div class="prac-ans"><strong>Answer:</strong> ${prac.ans}</div>` : ''}
              </div>
            ` : ''}
            ${isCbseMathsClosingQ(ch, q) ? `
              <div class="sol-section closing-box">
                <div class="sol-label">🌟 Closing Message</div>
                <div>${esc(CBSE_MATHS_CLOSING_TEXT)}</div>
                <div class="closing-box-foot">
                  <button type="button" class="closing-qr-link" onclick="cbseJumpToQr()">📲 Scan QR Code in Footer</button>
                  <button type="button" class="closing-share-btn" onclick="cbseShareApp()">📤 Share App</button>
                </div>
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  const CBSE_SEARCH_STOP = new Set([
    'cbse', 'ncert', 'class', '10', '10th', 'std', 'board', 'chapter', 'chap', 'topic',
    'subject', 'subjects', 'open', 'show', 'please', 'find', 'search', 'for', 'the',
    'and', 'of', 'in', 'to', 'page', 'notes', 'solutions', 'guide', 'english', 'medium'
  ]);

  function cbseNormalizeQuery(raw) {
    let s = String(raw || '').toLowerCase().trim();
    s = s.replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ');
    const rules = [
      [/\b(trignomentry|trignometry|trignomentri|trigonametry|trigonmetry|trigno|trig)\b/g, 'trigonometry'],
      [/\b(tringle|tringles|triangl|triangles)\b/g, 'triangle'],
      [/\b(circles)\b/g, 'circle'],
      [/\b(polynomials)\b/g, 'polynomial'],
      [/\b(equations|eqn|eqns)\b/g, 'equation'],
      [/\b(arithemetic|arithmatic)\b/g, 'arithmetic'],
      [/\b(progressions|progession)\b/g, 'progression'],
      [/\b(quadratics|qudratic)\b/g, 'quadratic'],
      [/\b(co[\s-]?ordinte|coordinat|coordinates)\b/g, 'coordinate'],
      [/\b(geomentry|geomtry)\b/g, 'geometry'],
      [/\b(mensuraton)\b/g, 'mensuration'],
      [/\b(probablity|probablitiy)\b/g, 'probability'],
      [/\b(statistics|stat)\b/g, 'statistic'],
      [/\b(reactions)\b/g, 'reaction'],
      [/\b(acids)\b/g, 'acid'],
      [/\b(bases)\b/g, 'base'],
      [/\b(salts)\b/g, 'salt'],
      [/\b(metals)\b/g, 'metal'],
      [/\b(non[\s-]?metals?)\b/g, 'nonmetal'],
      [/\b(compounds)\b/g, 'compound'],
      [/\b(processes)\b/g, 'process'],
      [/\b(organisms)\b/g, 'organism'],
      [/\b(reproduce)\b/g, 'reproduction'],
      [/\b(elecricity|electricty)\b/g, 'electricity'],
      [/\b(reflections)\b/g, 'reflection'],
      [/\b(refractions)\b/g, 'refraction'],
      [/\b(magnets)\b/g, 'magnetic'],
      [/\b(formulas|formulae)\b/g, 'formula'],
      [/\b(papers|qp|qps)\b/g, 'paper'],
      [/\bqns\b/g, 'question'],
      [/\bqn\b/g, 'question'],
      [/\bquestions\b/g, 'question'],
      [/\b(chapter|chp|ch)\s*(\d+)\b/g, 'ch$2'],
      [/\bq(?:uestion)?\s*(\d+)\b/g, 'q$1'],
      [/\bsci\b/g, 'science'],
      [/\bsoc\b/g, 'social'],
      [/\bmathematics\b/g, 'maths'],
      [/\bmath\b/g, 'maths']
    ];
    for (const [re, rep] of rules) s = s.replace(re, rep);
    s = s.trim();

    const tokens = s.split(' ').filter(Boolean);
    const wantsSci = /\b(science|physics|chemistry|biology)\b/.test(s);
    const wantsMaths = /\bmaths\b/.test(s);
    const wantsSocial = /\b(social|history|geography|civics|economics)\b/.test(s);
    const wantsFormulas = /\b(formula|equation|law)\b/.test(s);
    const wantsPapers = /\b(paper|sample|model|mock)\b/.test(s);
    const wantsBlueprint = /\b(blueprint|weightage|syllabus|pattern|marks)\b/.test(s);

    let chNum = null;
    let qNum = null;
    const chM = s.match(/\bch(\d{1,2})\b/);
    if (chM) chNum = parseInt(chM[1], 10);
    const qM = s.match(/\bq(\d{1,3})\b/);
    if (qM) qNum = parseInt(qM[1], 10);

    const subjectWords = new Set(['maths', 'science', 'social']);
    const topicTokens = tokens.filter(t => !CBSE_SEARCH_STOP.has(t) && !subjectWords.has(t) && !/^ch\d+$/.test(t) && !/^q\d+$/.test(t));

    return {
      raw, norm: s, tokens, topicTokens,
      wantsSci, wantsMaths, wantsSocial, wantsFormulas, wantsPapers, wantsBlueprint,
      chNum, qNum
    };
  }

  function cbseTextMatchesTok(text, tok) {
    if (!text || !tok) return false;
    if (text.includes(tok)) return true;
    if (tok.length >= 4 && tok.endsWith('s') && text.includes(tok.slice(0, -1))) return true;
    return false;
  }

  function cbseFindMatches(raw, scopeSubject) {
    const info = cbseNormalizeQuery(raw);
    if (!info.norm) return { info, chHits: [], fHits: [], qHits: [], direct: null };

    const allCh = getAllChapters();
    const isPureScience = info.wantsSci && !info.wantsMaths && info.topicTokens.length === 0 && !info.chNum && !info.qNum;
    const isPureMaths = info.wantsMaths && !info.wantsSci && info.topicTokens.length === 0 && !info.chNum && !info.qNum;

    // 1. Direct chapter / question ID resolution (e.g. "ch5 q43", "science ch2", "ch6")
    let directCh = null;
    let directQ = null;
    if (info.chNum) {
      const preferSci = info.wantsSci || (scopeSubject === 'science' && !info.wantsMaths);
      if (preferSci) {
        directCh = allCh.find(c => isScienceChapter(c) && Number(c.num) === info.chNum)
          || allCh.find(c => Number(c.num) === info.chNum);
      } else {
        directCh = allCh.find(c => !isScienceChapter(c) && Number(c.num) === info.chNum)
          || allCh.find(c => Number(c.num) === info.chNum);
      }
      if (directCh && info.qNum) {
        const prefix = isScienceChapter(directCh) ? `sc${directCh.num}_q` : `c${directCh.num}_q`;
        directQ = findQuestion(prefix + info.qNum) || findQuestion(prefix + String(info.qNum).padStart(2, '0'));
      }
    } else if (info.qNum && !info.topicTokens.length) {
      const pool = scopeSubject === 'science' ? getScienceChapters() : (scopeSubject === 'maths' ? getMathsChapters() : allCh);
      for (const ch of pool) {
        const found = (ch.questions || []).find(q => {
          const m = String(q.id || '').match(/_q0*(\d+)$/i);
          return m && Number(m[1]) === info.qNum;
        });
        if (found) { directQ = { chapter: ch, question: found }; break; }
      }
    }

    // 2. Score Chapters (Title weighted far higher than summary/formulas; never return random AP for "triangle")
    const scoredCh = [];
    for (const ch of allCh) {
      const isSci = isScienceChapter(ch);
      if (info.wantsSci && !info.wantsMaths && !isSci && info.topicTokens.length === 0) continue;
      if (info.wantsMaths && !info.wantsSci && isSci && info.topicTokens.length === 0) continue;

      const titleLow = String(ch.title || '').toLowerCase();
      const unitLow = String(ch.unit || '').toLowerCase();
      const summLow = String(ch.summary || '').toLowerCase();
      const formLow = (ch.formulas || []).map(f => (f.title || '') + ' ' + (f.expr || '')).join(' ').toLowerCase();

      let score = 0;
      let topicHits = 0;
      let titleHits = 0;

      if (directCh && ch.id === directCh.id) score += 260;

      if (info.topicTokens.length > 0) {
        for (const tok of info.topicTokens) {
          if (cbseTextMatchesTok(titleLow, tok)) {
            topicHits++; titleHits++; score += 130;
          } else if (cbseTextMatchesTok(unitLow, tok)) {
            topicHits++; score += 60;
          } else if (cbseTextMatchesTok(summLow, tok)) {
            topicHits++; score += 38;
          } else if (cbseTextMatchesTok(formLow, tok)) {
            topicHits++; score += 28;
          }
        }
        if (topicHits === 0) continue;
        if (titleHits === info.topicTokens.length) score += 160;
        else if (topicHits === info.topicTokens.length) score += 45;
      } else {
        if ((info.wantsSci && isSci) || (info.wantsMaths && !isSci) || (directCh && ch.id === directCh.id)) {
          score += 50;
        } else {
          continue;
        }
      }

      if (info.wantsSci && isSci) score += 45;
      if (info.wantsMaths && !isSci) score += 45;
      if (!info.wantsSci && !info.wantsMaths && scopeSubject === 'science' && isSci) score += 18;
      if (!info.wantsSci && !info.wantsMaths && scopeSubject === 'maths' && !isSci) score += 18;

      scoredCh.push({ ch, score, titleHits });
    }
    scoredCh.sort((a, b) => b.score - a.score || a.ch.num - b.ch.num);
    const chHits = scoredCh.map(x => x.ch);

    // 3. Score Matching Formulas
    const fHits = [];
    if (info.topicTokens.length > 0) {
      for (const ch of allCh) {
        const isSci = isScienceChapter(ch);
        for (const f of ch.formulas || []) {
          const ft = `${f.title || ''} ${f.expr || ''}`.toLowerCase();
          let hits = 0;
          for (const tok of info.topicTokens) {
            if (cbseTextMatchesTok(ft, tok)) hits++;
          }
          if (hits === info.topicTokens.length || (info.topicTokens.length > 1 && hits >= Math.ceil(info.topicTokens.length / 2))) {
            let fs = hits * 40 + (chHits.some(c => c.id === ch.id) ? 25 : 0);
            if ((info.wantsSci && isSci) || (info.wantsMaths && !isSci)) fs += 20;
            fHits.push({ ch, f, score: fs });
          }
        }
      }
      fHits.sort((a, b) => b.score - a.score);
    }

    // 4. Score Questions
    const qHits = [];
    const chScoreMap = new Map(scoredCh.map(x => [x.ch.id, x]));
    const searchPoolCh = (chHits.length > 0 && scoredCh[0].titleHits > 0)
      ? allCh.filter(c => chScoreMap.has(c.id))
      : allCh;

    if (directQ && directQ.question) {
      qHits.push({ ch: directQ.chapter, q: directQ.question, score: 500 });
    }

    if (info.topicTokens.length > 0 || info.qNum) {
      for (const ch of searchPoolCh) {
        const isSci = isScienceChapter(ch);
        const chMeta = chScoreMap.get(ch.id);
        for (const q of ch.questions || []) {
          if (directQ && directQ.question && directQ.question.id === q.id) continue;
          const qText = stripTagsPlain(q.q || '').toLowerCase();
          const aText = stripTagsPlain((q.ans || '') + ' ' + (q.teacherNote || '')).toLowerCase();
          let qs = 0;
          let tokHits = 0;

          if (info.qNum) {
            const m = String(q.id || '').match(/_q0*(\d+)$/i);
            if (m && Number(m[1]) === info.qNum) qs += 140;
          }
          for (const tok of info.topicTokens) {
            if (cbseTextMatchesTok(qText, tok)) { tokHits++; qs += 55; }
            else if (cbseTextMatchesTok(aText, tok)) { tokHits++; qs += 15; }
            else if (chMeta && chMeta.titleHits > 0) { qs += 8; }
          }
          if (info.topicTokens.length > 0 && tokHits === 0 && !(chMeta && chMeta.titleHits > 0)) continue;
          if (info.topicTokens.length > 0 && tokHits === info.topicTokens.length) qs += 50;
          if (chMeta) qs += Math.min(80, Math.round(chMeta.score * 0.35));
          if (info.wantsSci && isSci) qs += 30;
          if (info.wantsMaths && !isSci) qs += 30;
          if (qs > 0) qHits.push({ ch, q, score: qs });
        }
      }
      qHits.sort((a, b) => b.score - a.score);
    }

    // 5. Determine Best Direct Jump
    let direct = null;
    if (directQ && directQ.question) {
      direct = {
        kind: 'question',
        chId: directQ.chapter.id,
        qId: directQ.question.id,
        title: `Ch ${directQ.chapter.num} • ${stripTagsPlain(directQ.question.q).slice(0, 88)}`,
        sub: `${isScienceChapter(directQ.chapter) ? 'CBSE Science' : 'CBSE Maths'} • Direct Question Jump`
      };
    } else if (isPureScience) {
      direct = {
        kind: 'view',
        view: info.wantsFormulas ? 'formulas' : (info.wantsPapers ? 'papers' : (info.wantsBlueprint ? 'blueprint' : 'science')),
        param: 'science',
        title: info.wantsFormulas ? '⚗️ CBSE Class 10 Science Equations & Laws (13 Ch)' : (info.wantsPapers ? '📄 CBSE Science Sample Papers (80M)' : (info.wantsBlueprint ? '📊 CBSE Science Marks Blueprint (Code 086)' : '🔬 CBSE Class 10 Science (All 13 NCERT Chapters)')),
        sub: 'Chemistry (25M) • Biology (25M) • Physics & Environment (30M)'
      };
    } else if (isPureMaths) {
      direct = {
        kind: 'view',
        view: info.wantsFormulas ? 'formulas' : (info.wantsPapers ? 'papers' : (info.wantsBlueprint ? 'blueprint' : 'maths')),
        param: info.wantsPapers ? (state.track === 'basic' ? 'maths_basic' : 'maths_std') : 'maths',
        title: info.wantsFormulas ? '🧮 CBSE Class 10 Maths Formula Sheet (14 Ch)' : (info.wantsPapers ? '📄 CBSE Maths Sample Papers (80M)' : (info.wantsBlueprint ? '📊 CBSE Maths Marks Blueprint' : '📐 CBSE Class 10 Mathematics (All 14 NCERT Chapters)')),
        sub: 'Standard (041) & Basic (241) • Full NCERT Chapters'
      };
    } else if (info.wantsSocial && info.topicTokens.length === 0) {
      direct = { kind: 'view', view: 'preview', param: 'social', title: '🌍 CBSE Class 10 Social Science (Syllabus Overview)', sub: 'Code 087 • History, Geography, Pol Sci & Economics' };
    } else if (info.wantsBlueprint && info.topicTokens.length <= 1) {
      direct = { kind: 'view', view: 'blueprint', param: info.wantsSci ? 'science' : 'maths', title: '📊 CBSE Marks Blueprint (80 Theory + 20 Internal)', sub: 'Unit-wise Weightage & Official Paper Pattern' };
    } else if (info.wantsPapers && info.topicTokens.length <= 1) {
      direct = { kind: 'view', view: 'papers', param: info.wantsSci ? 'science' : 'maths_std', title: '📄 CBSE 80-Mark Sample Question Papers', sub: 'Board-Pattern Mock Papers with Timer & Solutions' };
    } else if (info.wantsFormulas && chHits.length === 0) {
      direct = { kind: 'view', view: 'formulas', param: info.wantsSci ? 'science' : 'maths', title: '🧮 Complete CBSE Formulas & Equations Sheet', sub: 'All 14 Maths & 13 Science Chapters' };
    } else if (chHits.length > 0 && (scoredCh[0].titleHits > 0 || (directCh && chHits[0].id === directCh.id))) {
      const top = chHits[0];
      const isSci = isScienceChapter(top);
      direct = {
        kind: 'chapter',
        chId: top.id,
        title: `${isSci ? '🔬' : '📐'} ${isSci ? 'Science' : 'Maths'} Ch ${top.num}: ${top.title}`,
        sub: top.summary
      };
    } else if (qHits.length > 0) {
      const topQ = qHits[0];
      direct = {
        kind: 'question',
        chId: topQ.ch.id,
        qId: topQ.q.id,
        title: `Ch ${topQ.ch.num} • ${stripTagsPlain(topQ.q.q).slice(0, 88)}`,
        sub: `${isScienceChapter(topQ.ch) ? 'CBSE Science' : 'CBSE Maths'} • Best Question Match`
      };
    }

    return { info, chHits, fHits: fHits.slice(0, 6).map(x => x), qHits, direct };
  }

  function renderCbseSearchBar(scopeLabel, showChips) {
    const val = state.search || '';
    const placeholderMap = {
      maths: 'Search Maths chapters, Triangle, Trigonometry, Ch5 Q43...',
      science: 'Search Science chapters, Light, Electricity, Acids, Life Processes...',
      formulas: 'Search any Maths formula or Science equation...',
      papers: 'Search chapters or questions across Sample Papers...',
      blueprint: 'Search CBSE chapters, Science, Maths, Triangle...',
      bookmarks: 'Search across all 27 CBSE Maths & Science chapters...',
      preview: 'Search any CBSE chapter, topic, formula or question...',
      all: 'Search CBSE Maths & Science: Science, Triangle, Electricity, Ch5 Q43...'
    };
    const ph = placeholderMap[scopeLabel] || placeholderMap.all;
    const chipsHtml = showChips ? `
      <div class="cbse-search-chips">
        <button type="button" class="cbse-search-chip" onclick="cbseSubmitSearch('cbse science')">🔬 Science</button>
        <button type="button" class="cbse-search-chip" onclick="cbseSubmitSearch('triangle')">📐 Triangles (Ch 6)</button>
        <button type="button" class="cbse-search-chip" onclick="cbseSubmitSearch('ch5 q43')">📘 Ch 5 Q43</button>
        <button type="button" class="cbse-search-chip" onclick="cbseSubmitSearch('ch5 q44')">📘 Ch 5 Q44</button>
        <button type="button" class="cbse-search-chip" onclick="cbseSubmitSearch('electricity')">⚡ Electricity</button>
      </div>
    ` : '';
    return `
      <div class="search-wrap">
        <span class="search-ico">🔍</span>
        <input type="search" id="cbseSearchInput" class="search-input" value="${esc(val)}" placeholder="${esc(ph)}" oninput="cbseSearch(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault();cbseSubmitSearch(this.value);}">
        <div class="cbse-search-actions">
          ${val.trim() ? `<button type="button" id="cbseSearchClearBtn" class="cbse-search-clear" onclick="cbseClearSearch()" title="Clear search">✕</button>` : ''}
          <button type="button" id="cbseVoiceSearchBtn" class="cbse-search-voice" onclick="cbseStartVoiceSearch()" title="Voice Search">🎙️</button>
          <button type="button" id="cbseSearchGoBtn" class="cbse-search-go" onclick="cbseSubmitSearch()">Go</button>
        </div>
      </div>
      ${chipsHtml}
    `;
  }

  function renderSearchResults() {
    const scope = (state.view === 'maths' || state.view === 'science') ? state.view : 'all';
    const res = cbseFindMatches(state.search, scope);
    if (!res.info.norm) return '';
    const { chHits, fHits, qHits, direct } = res;

    if (!direct && !chHits.length && !fHits.length && !qHits.length) {
      return `
        <div class="panel">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <strong>No exact CBSE match for "${esc(state.search)}"</strong>
            <button type="button" class="done-btn" onclick="cbseClearSearch()">✕ Clear Search</button>
          </div>
          <p class="sec-sub">Try searching <strong>Science</strong>, <strong>Triangles</strong>, <strong>Trigonometry</strong>, <strong>Electricity</strong>, <strong>Light</strong>, or <strong>Ch5 Q43</strong>.</p>
        </div>`;
    }

    let directHtml = '';
    if (direct) {
      const clickAttr = direct.kind === 'view'
        ? `cbseGo('${esc(direct.view)}'${direct.param ? `,'${esc(direct.param)}'` : ''})`
        : (direct.kind === 'chapter' ? `cbseGo('chapter','${esc(direct.chId)}')` : `cbseJumpToResultQ('${esc(direct.chId)}','${esc(direct.qId)}')`);
      directHtml = `
        <div class="cbse-direct-match" onclick="${clickAttr}">
          <div style="min-width:0;flex:1;">
            <div class="cbse-direct-kicker">🎯 Best Direct Match</div>
            <div class="cbse-direct-title">${esc(direct.title)}</div>
            <div class="cbse-direct-sub">${esc(direct.sub || '')}</div>
          </div>
          <button type="button" class="cbse-direct-btn">Open Now →</button>
        </div>`;
    }

    let html = `
      <div class="cbse-search-meta-bar">
        <div class="sec-title" style="margin:0;"><span>Search Results</span><span class="sec-sub">${chHits.length} chapters • ${qHits.length} questions</span></div>
        <button type="button" class="done-btn" onclick="cbseClearSearch()">✕ Clear</button>
      </div>
      ${directHtml}
    `;
    if (chHits.length) {
      html += `<div class="chapter-grid" style="margin-bottom:14px;">${chHits.map(ch => renderChapterCard(ch)).join('')}</div>`;
    }
    if (fHits.length) {
      html += `<div class="panel" style="margin-bottom:14px;"><h3 style="margin-bottom:8px;">🧮 Matching Formulas &amp; Laws (${fHits.length})</h3><div class="formula-list">${fHits.map(fh => `
        <div class="formula-card" style="cursor:pointer;" onclick="cbseGo('chapter','${esc(fh.ch.id)}')">
          <div>
            <div class="formula-title">${isScienceChapter(fh.ch) ? '🔬' : '📐'} Ch ${fh.ch.num} (${esc(fh.ch.title)}): ${esc(fh.f.title)}</div>
            <div class="formula-expr">${esc(fh.f.expr)}</div>
          </div>
          <span class="mini-tag">Open Ch →</span>
        </div>`).join('')}</div></div>`;
    }
    if (qHits.length) {
      html += qHits.slice(0, 12).map(h => renderQuestionCard(h.ch, h.q, true)).join('');
    }
    return html;
  }

  function renderChapterCard(ch) {
    const doneList = loadJSON(STORE.DONE, []);
    const quizStore = loadJSON(STORE.QUIZ, {});
    const isDone = doneList.includes(ch.id);
    const qs = quizStore[ch.id];
    const qCount = (ch.questions || []).length;
    const mCount = (ch.mcqs || []).length;
    const sCount = getChapterSlides(ch).length;
    const fCount = getChapterFlashcards(ch).length;
    const cCount = getChapterComics(ch).length;
    return `
      <div class="chapter-card ${isDone ? 'done' : ''}" onclick="cbseGo('chapter','${esc(ch.id)}')">
        <div class="ch-top">
          <span class="ch-num">Chapter ${ch.num}</span>
          <span class="ch-marks">${esc(ch.unit.split(':')[0])} • ${ch.unitMarks}M unit</span>
        </div>
        <div class="ch-title">${esc(ch.title)}</div>
        <div class="ch-summary">${esc(ch.summary)}</div>
        <div class="ch-meta">
          <span class="mini-tag slides-tag">📽️ ${sCount} Slides</span>
          <span class="mini-tag flash-tag">🃏 ${fCount} Cards</span>
          ${cCount ? `<span class="mini-tag comic-tag">📖 ${cCount} Comic${cCount > 1 ? 's' : ''}</span>` : ''}
          <span class="mini-tag">📝 ${qCount} Q&amp;A</span>
          <span class="mini-tag">🎯 ${mCount} MCQs</span>
          ${qs ? `<span class="mini-tag ok">Best: ${qs.best}/${qs.total}</span>` : ''}
          ${isDone ? `<span class="mini-tag ok">✓ Done</span>` : ''}
        </div>
      </div>
    `;
  }

  function renderHome() {
    const syl = getSyllabus();
    const mathsCh = getMathsChapters();
    const sciCh = getScienceChapters();
    const totalCh = mathsCh.length + sciCh.length;
    const doneList = loadJSON(STORE.DONE, []);
    const quizStore = loadJSON(STORE.QUIZ, {});
    const bookmarks = loadJSON(STORE.BOOKMARKS, []);
    let bestSum = 0, totalSum = 0;
    Object.values(quizStore).forEach(r => { if (r) { bestSum += (r.best || 0); totalSum += (r.total || 0); } });
    const acc = totalSum ? `${Math.round((bestSum / totalSum) * 100)}%` : '—';

    return `
      <div class="hero-card">
        <div class="hero-kicker">📘 Official CBSE ${esc(syl.session)} • NCERT Prescribed Textbooks</div>
        <h1>Class 10 CBSE — English Medium</h1>
        <p>Rationalised 2026–27 syllabus for <strong>Maths (14 Ch)</strong> &amp; <strong>Science (13 Ch)</strong> with step-by-step Teaching Mode, Voice Narration, Mock Tests with Certificates, 80M Sample Papers, Equations, Ask AI &amp; Quizzes.</p>
        <div class="stats-grid">
          <div class="stat-box"><div class="stat-val">${doneList.length}/${totalCh}</div><div class="stat-lbl">Chapters Done</div></div>
          <div class="stat-box"><div class="stat-val">${acc}</div><div class="stat-lbl">Quiz Best</div></div>
          <div class="stat-box"><div class="stat-val">${bookmarks.length}</div><div class="stat-lbl">Saved Qs</div></div>
          <div class="stat-box"><div class="stat-val">${getStreak()}d</div><div class="stat-lbl">Streak</div></div>
        </div>
      </div>

      ${renderCbseSearchBar('all', true)}

      ${state.search.trim() ? renderSearchResults() : `
        <div class="quick-row">
          <button type="button" class="q-chip" onclick="cbseGo('maths')">📐 Maths (${mathsCh.length} Ch)</button>
          <button type="button" class="q-chip" onclick="cbseGo('science')">🔬 Science (${sciCh.length} Ch)</button>
          <button type="button" class="q-chip mock-chip-home" onclick="cbseOpenMockTest()">🏆 Mock Test</button>
          <button type="button" class="q-chip" onclick="cbseGo('papers')">📄 Sample Papers (80M)</button>
          <button type="button" class="q-chip" onclick="cbseGo('formulas')">🧮 Formulas &amp; Equations</button>
          <button type="button" class="q-chip" onclick="cbseGo('blueprint')">📊 Blueprint (80+20)</button>
          <button type="button" class="q-chip ai-chip-home" onclick="cbseOpenAiTutor()">🤖 Ask AI Tutor</button>
          <button type="button" class="q-chip" onclick="cbseGo('bookmarks')">⭐ Saved (${bookmarks.length})</button>
        </div>

        <div class="sec-title"><span>Subjects</span><span class="sec-sub">80 Theory + 20 Internal</span></div>
        <div class="subject-grid">
          ${syl.subjects.map(s => `
            <div class="subject-card" onclick="${s.status === 'ready' ? `cbseGo('${esc(s.id)}')` : `cbseGo('preview','${esc(s.id)}')`}">
              <div class="subj-top">
                <div class="subj-ico" style="background:${s.bg};">${s.icon}</div>
                <span class="subj-status ${s.status}">${esc(s.statusLabel)}</span>
              </div>
              <div class="subj-name">${esc(s.name)}</div>
              <div class="subj-code">${esc(s.codes)}</div>
              <div class="subj-book">${esc((s.textbooks || [])[0] || '')}</div>
            </div>
          `).join('')}
        </div>

        <div class="info-box">
          <strong>Syllabus Accuracy Note:</strong> ${esc(syl.note)}
        </div>
      `}
    `;
  }

  function renderMaths() {
    const all = getMathsChapters();
    const units = ['all', 'Unit I', 'Unit II', 'Unit III', 'Unit IV', 'Unit V', 'Unit VI', 'Unit VII'];
    const filtered = state.unitFilter === 'all' ? all : all.filter(c => c.unit.startsWith(state.unitFilter + ':') || c.unit === state.unitFilter);
    const totalQs = all.reduce((n, c) => n + (c.questions || []).length, 0);
    const totalMcqs = all.reduce((n, c) => n + (c.mcqs || []).length, 0);
    const mathsMeta = getSyllabus().subjects.find(s => s.id === 'maths');

    return `
      <div class="chapter-hero">
        <div class="chapter-hero-top">
          <div>
            <span class="ch-num">NCERT Mathematics • Class X</span>
            <h2>CBSE Class 10 Mathematics (${state.track === 'standard' ? 'Standard 041' : 'Basic 241'})</h2>
            <p>${all.length} rationalised chapters • ${totalQs} solved board-style questions with Teaching Mode, Self-Tests &amp; voice • ${totalMcqs} MCQs &amp; Timed Mock Test with Certificate.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="done-btn mock-hero-btn" onclick="cbseOpenMockTest('maths')">🏆 Mock Test</button>
            <button type="button" class="done-btn" onclick="cbseGo('papers', '${state.track === 'basic' ? 'maths_basic' : 'maths_std'}')">📄 Sample Papers</button>
            <button type="button" class="done-btn" onclick="cbseGo('blueprint')">📊 Marks Blueprint</button>
          </div>
        </div>
      </div>

      ${renderCbseSearchBar('maths', false)}

      ${state.search.trim() ? renderSearchResults() : `
        ${mathsMeta && mathsMeta.removedNote ? `<div class="alert-box"><strong>✂️ Rationalised Topics (Excluded from Board Exam):</strong> ${esc(mathsMeta.removedNote)}</div>` : ''}

        <div class="legend-bar">
          <span><strong>Basic (241):</strong> Direct NCERT questions (no Maths in Class 11–12).</span>
          <span><strong>Standard (041):</strong> Analytical &amp; proof-heavy paper (for Class 11–12 Maths/Science).</span>
          <span><strong>HOTS:</strong> Higher Order Thinking Skills (bonus challenge for Basic, must-do for Standard).</span>
        </div>

        <div class="filter-row">
          ${units.map(u => `<button type="button" class="f-chip ${state.unitFilter === u ? 'active' : ''}" onclick="cbseSetUnit('${u}')">${u === 'all' ? 'All 14 Chapters' : u}</button>`).join('')}
        </div>

        <div class="chapter-grid">
          ${filtered.map(renderChapterCard).join('')}
        </div>
      `}
    `;
  }

  function renderScience() {
    const all = getScienceChapters();
    const units = ['all', 'Unit I', 'Unit II', 'Unit III', 'Unit IV', 'Unit V'];
    const filtered = state.unitFilter === 'all' ? all : all.filter(c => c.unit.startsWith(state.unitFilter + ':') || c.unit === state.unitFilter);
    const totalQs = all.reduce((n, c) => n + (c.questions || []).length, 0);
    const totalMcqs = all.reduce((n, c) => n + (c.mcqs || []).length, 0);
    const sciMeta = getSyllabus().subjects.find(s => s.id === 'science');

    return `
      <div class="chapter-hero">
        <div class="chapter-hero-top">
          <div>
            <span class="ch-num">NCERT Science • Code 086</span>
            <h2>CBSE Class 10 Science (2026–27)</h2>
            <p>${all.length} rationalised chapters • ${totalQs} solved board-style questions with Teaching Mode, Self-Tests, voice &amp; AI evaluation • ${totalMcqs} MCQs &amp; Timed Mock Test with Certificate.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="done-btn mock-hero-btn" onclick="cbseOpenMockTest('science')">🏆 Mock Test</button>
            <button type="button" class="done-btn" onclick="cbseGo('papers','science')">📄 Sample Papers</button>
            <button type="button" class="done-btn" onclick="cbseGo('blueprint','science')">📊 Marks Blueprint</button>
          </div>
        </div>
      </div>

      ${renderCbseSearchBar('science', false)}

      ${state.search.trim() ? renderSearchResults() : `
        ${sciMeta && sciMeta.removedNote ? `<div class="alert-box"><strong>✂️ Rationalised Topics (Excluded from Board Exam):</strong> ${esc(sciMeta.removedNote)}</div>` : ''}

        <div class="filter-row">
          ${units.map(u => `<button type="button" class="f-chip ${state.unitFilter === u ? 'active' : ''}" onclick="cbseSetUnit('${u}')">${u === 'all' ? 'All 13 Chapters' : u}</button>`).join('')}
        </div>

        <div class="chapter-grid">
          ${filtered.map(renderChapterCard).join('')}
        </div>
      `}
    `;
  }

  function renderChapterComicsTab(ch) {
    const comics = getChapterComics(ch);
    if (!comics.length) return '';
    return `
      <div class="info-box"><strong>📖 Visual Story Comics (${comics.length}):</strong> Read interactive, illustrated teacher–student story comics for <strong>${esc(ch.title)}</strong>. Each comic loads on demand to keep the app fast.</div>
      <div class="comic-shelf">
        ${comics.map(cm => buildComicStepCardHtml(ch, cm, `📖 Read (${cm.pagesCount || 5} Pages)`)).join('')}
      </div>
    `;
  }

  function renderChapter() {
    const ch = getChapter(state.chapterId);
    if (!ch) return renderMaths();
    const isSci = isScienceChapter(ch);
    const doneList = loadJSON(STORE.DONE, []);
    const isDone = doneList.includes(ch.id);
    const chSlides = getChapterSlides(ch);
    const chFlash = getChapterFlashcards(ch);
    const chComics = getChapterComics(ch);
    const norm = normalizeChapterTab(state.chapterTab, state.overviewSub);
    const activeTab = norm.chapterTab;
    let activeOverviewSub = norm.overviewSub;
    if (activeOverviewSub === 'slides' && !chSlides.length) activeOverviewSub = 'formulas';
    if (activeOverviewSub === 'flashcards' && !chFlash.length) activeOverviewSub = 'formulas';
    if (activeOverviewSub === 'comics' && !chComics.length) activeOverviewSub = 'formulas';

    let tabBody = '';
    if (activeTab === 'overview') {
      let overviewBody = '';
      if (activeOverviewSub === 'slides') {
        overviewBody = renderChapterSlidesTab(ch);
      } else if (activeOverviewSub === 'flashcards') {
        overviewBody = renderChapterFlashcardsTab(ch);
      } else if (activeOverviewSub === 'comics') {
        overviewBody = renderChapterComicsTab(ch);
      } else {
        overviewBody = `
          ${ch.deletedNote ? `<div class="alert-box"><strong>✂️ Exam Scope Note:</strong> ${esc(ch.deletedNote)}</div>` : ''}
          <div class="slide-promo-bar">
            <div>
              <strong>📚 Quick Visual &amp; Active-Recall Study</strong>
              <div class="slide-promo-sub">Start with the <strong>${chSlides.length}-Slide Visual Tour</strong>, review <strong>${chFlash.length} Flip Flashcards</strong>${chComics.length ? ', or read a <strong>Visual Story Comic</strong>' : ''} before solving exam questions.</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="slide-promo-btn" onclick="cbseSetOverviewSub('slides')">📽️ Slides (${chSlides.length})</button>
              <button type="button" class="slide-promo-btn flash" onclick="cbseSetOverviewSub('flashcards')">🃏 Flashcards (${chFlash.length})</button>
              ${chComics.length ? `<button type="button" class="slide-promo-btn comic" onclick="openCbseComic('${esc(ch.id)}','${esc(chComics[0].id)}')">📖 Comic (${chComics[0].pagesCount || 5}p)</button>` : ''}
            </div>
          </div>
          <div class="sec-title"><span>${isSci ? 'Key Equations, Laws &amp; Concepts' : 'Key Formulas &amp; Concepts'}</span><span class="sec-sub">${ch.formulas.length} items</span></div>
          <div class="formula-list">
            ${ch.formulas.map(f => `
              <div class="formula-card">
                <div>
                  <div class="formula-title">${esc(f.title)}</div>
                  <div class="formula-expr">${esc(f.expr)}</div>
                </div>
                <button type="button" class="act-btn listen" onclick="cbseListenFormula('${esc((f.title + '. ' + f.expr).replace(/'/g, "\\'"))}')">🔊</button>
              </div>
            `).join('')}
          </div>
          ${ch.revisionTable && ch.revisionTable.length ? `
            <div class="panel" style="margin-top:14px;">
              <h3>⚡ Chapter ${ch.num} — Quick Revision Sheet</h3>
              <div class="table-scroll">
                <table class="cbse-table">
                  <tr><th>Topic</th><th>What Students Must Remember</th></tr>
                  ${ch.revisionTable.map(r => `<tr><td><strong>${esc(r.topic)}</strong></td><td>${esc(r.rule)}</td></tr>`).join('')}
                </table>
              </div>
            </div>
          ` : ''}
          ${ch.practiceTargets && ch.practiceTargets.length ? `
            <div class="panel">
              <h3>🎯 Chapter ${ch.num} — Exam Practice Target</h3>
              <div class="table-scroll">
                <table class="cbse-table">
                  <tr><th>Question Type</th><th>Recommended Practice Target</th></tr>
                  ${ch.practiceTargets.map(p => `<tr><td><strong>${esc(p.type)}</strong></td><td>${esc(p.count)} questions</td></tr>`).join('')}
                </table>
              </div>
            </div>
          ` : ''}
        `;
      }

      tabBody = `
        <div class="part-intro-banner overview">
          <div class="part-intro-title">1. Lesson Overview</div>
          <div class="part-intro-desc">Explore visual concept slides, ${isSci ? 'key equations and laws' : 'key formulas'}${chComics.length ? ', interactive flashcards, and story comics' : ', and interactive flashcards'} to build a strong foundation before exam practice.</div>
        </div>
        <div class="overview-sub-tabs">
          <button type="button" class="sub-pill-btn ${activeOverviewSub === 'formulas' ? 'active' : ''}" onclick="cbseSetOverviewSub('formulas')">${isSci ? '⚗️ Equations &amp; Notes' : '📘 Formulas &amp; Notes'} (${ch.formulas.length})</button>
          ${chSlides.length ? `<button type="button" class="sub-pill-btn ${activeOverviewSub === 'slides' ? 'active' : ''}" onclick="cbseSetOverviewSub('slides')">📽️ Slides (${chSlides.length})</button>` : ''}
          ${chFlash.length ? `<button type="button" class="sub-pill-btn ${activeOverviewSub === 'flashcards' ? 'active' : ''}" onclick="cbseSetOverviewSub('flashcards')">🃏 Flashcards (${chFlash.length})</button>` : ''}
          ${chComics.length ? `<button type="button" class="sub-pill-btn ${activeOverviewSub === 'comics' ? 'active' : ''}" onclick="cbseSetOverviewSub('comics')">📖 Comics (${chComics.length})</button>` : ''}
        </div>
        ${overviewBody}
        <div class="part-next-bar">
          <button type="button" class="part-next-btn" onclick="cbseSetTab('exam')">Continue to 2. Exam Preparation →</button>
        </div>
      `;
    } else if (activeTab === 'exam') {
      const allQs = (ch.questions || []);
      const bucketOf = (q) => {
        const pt = (q.part || '').toUpperCase();
        if (q.marks === 5 || pt.includes('5 MARK') || pt.includes('PART F')) return '5m';
        if (isSci) {
          if (pt.includes('PART E')) return '5m';
          if (pt.includes('PART D') || q.marks === 4) return '4m';
          if (pt.includes('PART C') || q.marks === 3) return '3m';
          if (pt.includes('PART B') || q.marks === 2) return '2m';
          return '1m';
        }
        if (pt.includes('PART E') || pt.includes('HOTS') || pt.includes('COMPETENCY')) return 'hots';
        if (pt.includes('PART A') || q.marks === 1) return '1m';
        if (pt.includes('PART B') || q.marks === 2) return '2m';
        if (pt.includes('PART C') || q.marks === 3) return '3m';
        return '4m';
      };
      const counts = { all: allQs.length, '1m': 0, '2m': 0, '3m': 0, '4m': 0, '5m': 0, hots: 0, ar: 0, visual: 0 };
      allQs.forEach(q => {
        counts[bucketOf(q)]++;
        if (isAssertionQ(q)) counts.ar++;
        if (isVisualQ(q)) counts.visual++;
      });
      let qs = state.partFilter === 'all'
        ? allQs
        : (state.partFilter === 'ar'
          ? allQs.filter(isAssertionQ)
          : (state.partFilter === 'visual' ? allQs.filter(isVisualQ) : allQs.filter(q => bucketOf(q) === state.partFilter)));
      if (!isSci && state.track === 'basic') {
        qs = qs.slice().sort((a, b) => (a.level === 'both' ? -1 : 1) - (b.level === 'both' ? -1 : 1));
      }
      let lastPart = null;
      const useParts = (isSci || state.track !== 'basic') && state.partFilter !== 'ar' && state.partFilter !== 'visual' && qs.some(q => !!q.part);
      const renderedQs = qs.map(q => {
        let header = '';
        if (useParts && q.part && q.part !== lastPart) {
          lastPart = q.part;
          header = `<div class="part-banner">${esc(q.part)}</div>`;
        }
        return header + renderQuestionCard(ch, q, false);
      }).join('');
      const pfBtn = (key, label) => counts[key] ? `<button type="button" class="f-chip ${state.partFilter === key ? 'active' : ''}" onclick="cbseSetPartFilter('${key}')">${label} (${counts[key]})</button>` : '';
      tabBody = `
        <div class="part-intro-banner exam">
          <div class="part-intro-title">2. Exam Preparation</div>
          <div class="part-intro-desc">Practice 1, 2, 3, 4, and 5-mark board-style questions and answers, HOTS, Assertion–Reason problems, and visual graphs &amp; diagrams.</div>
        </div>
        ${isSci ? '' : `
        <div class="legend-bar">
          <span><strong>Basic &amp; Standard:</strong> Core NCERT for both Code 241 &amp; 041.</span>
          <span><strong>Standard / HOTS:</strong> Higher Order Thinking Skills (must-do for Standard 041).</span>
        </div>`}
        <div class="filter-row">
          ${pfBtn('all', 'All')}
          ${pfBtn('1m', '1 Mark')}
          ${pfBtn('2m', '2 Marks')}
          ${pfBtn('3m', '3 Marks')}
          ${pfBtn('4m', isSci ? '4M / Case Study' : '4M / Proof')}
          ${pfBtn('5m', '5 Marks')}
          ${pfBtn('hots', 'HOTS')}
          ${pfBtn('ar', 'Assertion–Reason')}
          ${pfBtn('visual', 'Graphs &amp; Diagrams')}
        </div>
        <div class="info-box">Every answer includes: <strong>1. Step-by-Step Solution</strong> • <strong>2. Teacher Explanation</strong> • <strong>3. Practice Same-Type Question</strong>. Tap <strong>👨‍🏫 Teach</strong> for Blackboard mode, <strong>🔊 Listen</strong> for audio, <strong>🤖 Ask AI</strong> for doubts, or <strong>📝 Evaluate</strong> to check your written or photo answer.</div>
        ${renderedQs}
        <div class="part-next-bar">
          <button type="button" class="part-next-btn" onclick="cbseSetTab('progress')">Continue to 3. Student Progress →</button>
        </div>
      `;
    } else {
      const prog = analyzeChapterProgress(ch);
      const ansMap = prog.ansMap;
      const answeredCount = Object.keys(ansMap).length;
      let correctCount = 0;
      prog.mcqs.forEach((m, i) => { if (ansMap[i] === m.ans) correctCount++; });
      const bookmarks = loadJSON(STORE.BOOKMARKS, []);
      const chSavedCount = (ch.questions || []).filter(q => bookmarks.includes(q.id)).length;
      const accDisplay = prog.overallAcc !== null ? `${prog.overallAcc}%` : '—';
      const bestMockDisplay = prog.chMocks.length ? `${prog.bestMockPct}%` : '—';

      const strengthItems = [];
      if (prog.strongMcqs.length > 0) {
        strengthItems.push(`<li><strong>Mastered Quiz Concepts:</strong> You answered <strong>${prog.strongMcqs.length} of ${prog.mcqs.length}</strong> chapter MCQs accurately.</li>`);
      }
      if (prog.flashMastered > 0) {
        strengthItems.push(`<li><strong>Flashcard Recall:</strong> <strong>${prog.flashMastered} of ${prog.flashcards.length}</strong> flashcards marked as <em>Got It!</em></li>`);
      }
      if (prog.bestMockPct >= 75) {
        strengthItems.push(`<li><strong>Strong Mock Test Score:</strong> Best chapter mock test accuracy is <strong>${prog.bestMockPct}%</strong>.</li>`);
      }
      if (isDone) {
        strengthItems.push(`<li><strong>Chapter Completed:</strong> You have marked Chapter ${ch.num} as completed.</li>`);
      }
      prog.strongMcqs.slice(0, 3).forEach(it => {
        const cleanQ = stripTagsPlain(it.m.q).replace(/^Q\d+\.\s*/i, '');
        strengthItems.push(`<li>✓ <strong>Q${it.idx + 1}:</strong> ${esc(cleanQ.slice(0, 90))}${cleanQ.length > 90 ? '…' : ''}</li>`);
      });

      const weaknessItems = [];
      if (prog.weakMcqs.length > 0) {
        weaknessItems.push(`<li><strong>Questions Needing Revision (${prog.weakMcqs.length}):</strong> Practice these missed MCQs again to turn them into strengths.</li>`);
      }
      if (prog.flashReview > 0) {
        weaknessItems.push(`<li><strong>Flashcards to Review (${prog.flashReview}):</strong> Marked as <em>Need Practice</em> in Lesson Overview.</li>`);
      }
      if (prog.unattemptedMcqs.length > 0) {
        weaknessItems.push(`<li><strong>Unattempted Quiz Questions (${prog.unattemptedMcqs.length}):</strong> Try the remaining MCQs below or launch a Mock Test.</li>`);
      }
      prog.weakMcqs.slice(0, 3).forEach(it => {
        const cleanQ = stripTagsPlain(it.m.q).replace(/^Q\d+\.\s*/i, '');
        weaknessItems.push(`<li>↻ <strong>Q${it.idx + 1}:</strong> ${esc(cleanQ.slice(0, 90))}${cleanQ.length > 90 ? '…' : ''}</li>`);
      });

      tabBody = `
        <div class="part-intro-banner progress">
          <div class="part-intro-title">3. Student Progress</div>
          <div class="part-intro-desc">Take mock tests and chapter quizzes, track your performance, and review your strengths and weaknesses for focused revision.</div>
        </div>

        <div class="prog-kpi-grid">
          <div class="prog-kpi-card">
            <div class="prog-kpi-val">${correctCount}/${prog.mcqs.length}</div>
            <div class="prog-kpi-lbl">Chapter Quiz</div>
            <div class="prog-kpi-sub">${prog.bestRec ? `Best: ${prog.bestRec.best}/${prog.bestRec.total}` : `${answeredCount} answered`}</div>
          </div>
          <div class="prog-kpi-card good">
            <div class="prog-kpi-val">${accDisplay}</div>
            <div class="prog-kpi-lbl">Overall Accuracy</div>
            <div class="prog-kpi-sub">${prog.totalAttempts} attempt${prog.totalAttempts === 1 ? '' : 's'}</div>
          </div>
          <div class="prog-kpi-card">
            <div class="prog-kpi-val">${prog.flashMastered}/${prog.flashcards.length}</div>
            <div class="prog-kpi-lbl">Flashcards Ready</div>
            <div class="prog-kpi-sub">${prog.flashReview > 0 ? `${prog.flashReview} to review` : 'Keep practicing'}</div>
          </div>
          <div class="prog-kpi-card warn">
            <div class="prog-kpi-val">${bestMockDisplay}</div>
            <div class="prog-kpi-lbl">Best Mock Score</div>
            <div class="prog-kpi-sub">${prog.chMocks.length} mock test${prog.chMocks.length === 1 ? '' : 's'} • ${chSavedCount} saved</div>
          </div>
        </div>

        <div class="quiz-summary">
          <div>
            <strong>🏆 Chapter Mock Test &amp; Performance</strong>
            <div class="sec-sub">Attempt timed competition or untimed practice mode for Chapter ${ch.num}, or fix weak questions directly.</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="act-btn mock-launch-btn" onclick="cbseOpenMockTest('${isSci ? 'science' : 'maths'}','${esc(ch.id)}')">🏆 Start Mock Test</button>
            ${prog.weakMcqs.length > 0 ? `<button type="button" class="act-btn" style="background:#fee2e2;color:#b91c1c;border-color:#fca5a5;" onclick="CbseMockTest.openWeak('${esc(ch.id)}')">🎯 Practice Weak (${prog.weakMcqs.length})</button>` : ''}
            <button type="button" class="act-btn" onclick="cbseResetQuiz('${esc(ch.id)}')">🔄 Restart Quiz</button>
          </div>
        </div>

        <div class="sw-grid">
          <div class="sw-card strength">
            <div class="sw-head">
              <h4>💪 Strengths</h4>
              <span class="sw-pill good">${prog.strongMcqs.length} Strong</span>
            </div>
            ${strengthItems.length
              ? `<ul class="sw-list">${strengthItems.join('')}</ul>`
              : `<div class="sw-empty">Complete a few quiz questions, flashcards, or a mock test to view your chapter strengths here.</div>`
            }
          </div>
          <div class="sw-card weakness">
            <div class="sw-head">
              <h4>🎯 Weaknesses &amp; Focus Areas</h4>
              <span class="sw-pill warn">${prog.weakMcqs.length + prog.flashReview} Focus</span>
            </div>
            ${weaknessItems.length
              ? `<ul class="sw-list">${weaknessItems.join('')}</ul>`
              : `<div class="sw-empty">Great work! No weak questions or pending review flashcards detected in this chapter right now.</div>`
            }
            ${(prog.weakMcqs.length > 0 || prog.flashReview > 0) ? `
              <div class="sw-actions">
                ${prog.weakMcqs.length > 0 ? `<button type="button" class="act-btn mock-launch-btn" onclick="CbseMockTest.openWeak('${esc(ch.id)}')">🎯 Fix ${prog.weakMcqs.length} Weak MCQ${prog.weakMcqs.length > 1 ? 's' : ''}</button>` : ''}
                ${prog.flashReview > 0 ? `<button type="button" class="act-btn" onclick="cbseOpenFlashReview()">🃏 Review ${prog.flashReview} Flashcard${prog.flashReview > 1 ? 's' : ''}</button>` : ''}
              </div>
            ` : ''}
          </div>
        </div>

        ${prog.chMocks.length ? `
          <div class="panel">
            <h3>📈 Recent Mock Test Performance (Chapter ${ch.num})</h3>
            <div class="mock-hist-list">
              ${prog.chMocks.slice(0, 5).map(r => `
                <div class="mock-hist-row">
                  <span><strong>${esc(r.medal || '🏅')} ${r.mode === 'practice' ? 'Practice Mode' : 'Competition Mode'}</strong> • ${esc(r.date || '')}</span>
                  <span><strong>${r.score}/${r.total} (${r.accuracy}%)</strong>${r.points ? ` • ${r.points} pts` : ''}${r.timeStr ? ` • ⏱ ${esc(r.timeStr)}` : ''}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="sec-title"><span>📝 Chapter Practice Quiz (MCQs)</span><span class="sec-sub">${answeredCount}/${prog.mcqs.length} answered</span></div>
        ${prog.mcqs.map((m, idx) => {
          const picked = ansMap[idx];
          const isAnswered = picked !== undefined;
          const isArMcq = /assertion\s*\(a\)/i.test(m.q || '');
          return `
            <div class="mcq-card">
              ${isArMcq ? `<div style="margin-bottom:6px;"><span class="q-tag std">Assertion–Reason</span></div>` : ''}
              <div class="mcq-q">Q${idx + 1}. ${esc(m.q)}</div>
              <div class="mcq-opts">
                ${m.options.map((opt, oIdx) => {
                  let cls = 'opt-btn';
                  if (isAnswered) {
                    if (oIdx === m.ans) cls += ' correct';
                    else if (oIdx === picked) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" ${isAnswered ? 'disabled' : ''} onclick="cbseAnswerMcq('${esc(ch.id)}',${idx},${oIdx})">${String.fromCharCode(65 + oIdx)}) ${esc(opt)}</button>`;
                }).join('')}
              </div>
              ${isAnswered ? `<div class="mcq-exp"><strong>${picked === m.ans ? '✓ Correct!' : '✗ Correct Answer: ' + String.fromCharCode(65 + m.ans)}</strong> — ${esc(m.exp)}</div>` : ''}
            </div>
          `;
        }).join('')}
      `;
    }

    return `
      <div class="chapter-hero">
        <div class="chapter-hero-top">
          <div>
            <span class="ch-num">Chapter ${ch.num} • ${esc(ch.unit)} (${ch.unitMarks}M)</span>
            <h2>${esc(ch.title)}</h2>
            <p>${esc(ch.summary)}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="done-btn mock-hero-btn" onclick="cbseOpenMockTest('${isSci ? 'science' : 'maths'}','${esc(ch.id)}')">🏆 Mock Test</button>
            <button type="button" class="done-btn ${isDone ? 'is-done' : ''}" onclick="cbseToggleDone('${esc(ch.id)}')">
              ${isDone ? '✓ Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>
      </div>

      <div class="tabs lesson-parts-tabs" role="tablist" aria-label="Lesson Sections">
        <button type="button" role="tab" aria-selected="${activeTab === 'overview'}" class="tab-btn part-tab ${activeTab === 'overview' ? 'active' : ''}" onclick="cbseSetTab('overview')">
          <span class="part-num">1</span>
          <span class="part-txt"><strong>Lesson Overview</strong><small>Slides • Formulas • Flashcards${chComics.length ? ' • Comics' : ''}</small></span>
        </button>
        <button type="button" role="tab" aria-selected="${activeTab === 'exam'}" class="tab-btn part-tab ${activeTab === 'exam' ? 'active' : ''}" onclick="cbseSetTab('exam')">
          <span class="part-num">2</span>
          <span class="part-txt"><strong>Exam Preparation</strong><small>${(ch.questions || []).length} Q&amp;A • 1–5M &amp; Diagrams</small></span>
        </button>
        <button type="button" role="tab" aria-selected="${activeTab === 'progress'}" class="tab-btn part-tab ${activeTab === 'progress' ? 'active' : ''}" onclick="cbseSetTab('progress')">
          <span class="part-num">3</span>
          <span class="part-txt"><strong>Student Progress</strong><small>Mock Test • Strengths &amp; Weaknesses</small></span>
        </button>
      </div>

      ${tabBody}
    `;
  }

  function renderBlueprint() {
    const subj = state.blueprintSubject === 'science' ? 'science' : 'maths';
    const isSci = subj === 'science';
    const m = getSyllabus().subjects.find(s => s.id === subj);
    if (!m) return '';
    return `
      ${renderCbseSearchBar('blueprint', false)}
      ${state.search.trim() ? renderSearchResults() : `
        <div class="tabs">
          <button type="button" class="tab-btn ${!isSci ? 'active' : ''}" onclick="cbseSetBlueprintSubject('maths')">📐 Mathematics (041/241)</button>
          <button type="button" class="tab-btn ${isSci ? 'active' : ''}" onclick="cbseSetBlueprintSubject('science')">🔬 Science (086)</button>
        </div>
        <div class="panel">
          <h3>📊 CBSE Class 10 ${isSci ? 'Science (086)' : 'Mathematics'} — Unit-Wise Weightage (80 Theory Marks)</h3>
          <p class="sec-sub" style="margin-bottom:10px;">${esc(m.weightageNote)}</p>
          <div class="table-scroll">
            <table class="cbse-table">
              <tr><th>Unit</th><th>Unit Name</th><th>Chapters</th><th>Marks</th></tr>
              ${m.units.map(u => `<tr><td><strong>${esc(u.unit)}</strong></td><td>${esc(u.name)}</td><td>Ch ${u.chapters.join(', ')}</td><td><strong>${u.marks}</strong></td></tr>`).join('')}
              <tr><th colspan="3">Total Theory</th><th>80</th></tr>
            </table>
          </div>
        </div>

        <div class="panel">
          <h3>📝 Official Question Paper Pattern (${isSci ? '39 Questions' : '38 Questions'} • 3 Hours)</h3>
          <div class="table-scroll">
            <table class="cbse-table">
              <tr><th>Section</th><th>Questions</th><th>Type</th><th>Count × Marks</th><th>Total</th></tr>
              ${m.paperBlueprint.map(p => `<tr><td><strong>${esc(p.sec)}</strong></td><td>${esc(p.qRange)}</td><td>${esc(p.type)}</td><td>${p.count} × ${p.markEach}</td><td><strong>${p.total}</strong></td></tr>`).join('')}
              <tr><th colspan="4">Total</th><th>80</th></tr>
            </table>
          </div>
        </div>

        <div class="panel">
          <h3>🎯 Internal Assessment (20 Marks)</h3>
          <div class="table-scroll">
            <table class="cbse-table">
              <tr><th>Component</th><th>Marks</th></tr>
              ${m.internalBreakdown.map(i => `<tr><td>${esc(i.label)}</td><td><strong>${i.marks}</strong></td></tr>`).join('')}
              <tr><th>Total Internal</th><th>20</th></tr>
            </table>
          </div>
        </div>

        <div class="alert-box"><strong>✂️ Rationalised Out of CBSE 2026–27 Board Exam:</strong> ${esc(m.removedNote)}</div>
      `}
    `;
  }

  function renderAllFormulas() {
    const isSci = state.formulaSubject === 'science';
    const chapters = isSci ? getScienceChapters() : getMathsChapters();
    return `
      ${renderCbseSearchBar('formulas', false)}
      ${state.search.trim() ? renderSearchResults() : `
        <div class="tabs">
          <button type="button" class="tab-btn ${!isSci ? 'active' : ''}" onclick="cbseSetFormulaSubject('maths')">📐 Maths Formulas (14 Ch)</button>
          <button type="button" class="tab-btn ${isSci ? 'active' : ''}" onclick="cbseSetFormulaSubject('science')">🔬 Science Equations &amp; Laws (13 Ch)</button>
        </div>
        <div class="sec-title"><span>${isSci ? '⚗️ Complete CBSE Class 10 Science Equations &amp; Laws' : '🧮 Complete CBSE Class 10 Maths Formula Sheet'}</span><span class="sec-sub">All ${chapters.length} Chapters</span></div>
        ${chapters.map(ch => `
          <div class="panel">
            <h3>Ch ${ch.num}: ${esc(ch.title)} <span class="sec-sub">(${esc(ch.unit)})</span></h3>
            <div class="formula-list">
              ${ch.formulas.map(f => `
                <div class="formula-card">
                  <div>
                    <div class="formula-title">${esc(f.title)}</div>
                    <div class="formula-expr">${esc(f.expr)}</div>
                  </div>
                  <button type="button" class="act-btn listen" onclick="cbseListenFormula('${esc((f.title + '. ' + f.expr).replace(/'/g, "\\'"))}')">🔊</button>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      `}
    `;
  }

  function renderSamplePapers() {
    const allPapers = getSamplePapers();
    if (state.activePaperId) {
      const paper = allPapers.find(p => p.id === state.activePaperId);
      if (paper) {
        let seq = 0;
        const sections = (paper.sections || []).map(sec => {
          const items = (sec.qIds || []).map(qId => {
            seq++;
            const found = findQuestion(qId);
            return found ? { seq, chapter: found.chapter, question: found.question } : null;
          }).filter(Boolean);
          return { ...sec, items };
        });
        const totalMarks = sections.reduce((sum, s) => sum + s.items.reduce((a, it) => a + (Number(it.question.marks) || 0), 0), 0);
        const totalCount = sections.reduce((sum, s) => sum + s.items.length, 0);
        const unitMap = new Map();
        sections.forEach(s => s.items.forEach(it => {
          const u = (it.chapter.unit || 'Other').split(':')[0];
          unitMap.set(u, (unitMap.get(u) || 0) + (Number(it.question.marks) || 0));
        }));
        const unitPills = Array.from(unitMap.entries()).map(([u, mk]) => `<span class="mini-tag">${esc(u)}: ${mk}M</span>`).join('');
        const activeSecs = state.paperSecFilter === 'all' ? sections : sections.filter(s => s.code === state.paperSecFilter);
        const t = state.paperTimer;

        return `
          <div class="chapter-hero">
            <div class="chapter-hero-top">
              <div>
                <span class="ch-num">${esc(paper.boardLabel)} • ${totalMarks} Marks • 3 Hours</span>
                <h2>${esc(paper.title)}</h2>
                <p>${totalCount} Board-pattern questions • Exact 2026–27 section structure with full step-by-step solutions, voice narration, Blackboard Mode &amp; AI Evaluation.</p>
              </div>
              <button type="button" class="done-btn" onclick="cbseOpenPaper(null)">← All Papers</button>
            </div>
          </div>

          <div class="timer-bar">
            <div class="timer-left">
              <span class="timer-lbl">⏱ Exam Timer</span>
              <span class="timer-readout" id="paperTimerReadout">${formatTimer(t.secLeft)}</span>
            </div>
            <div class="timer-actions">
              <button type="button" class="timer-btn ${t.running ? 'active' : ''}" onclick="cbseTogglePaperTimer()">${t.running ? '⏸ Pause' : '▶ Start'}</button>
              <button type="button" class="timer-btn" onclick="cbseResetPaperTimer()">↺ Reset</button>
            </div>
          </div>

          <div class="panel" style="padding:12px 14px;">
            <div style="font-size:12px;font-weight:800;color:var(--muted);margin-bottom:6px;">UNIT-WISE MARKS IN THIS PAPER</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${unitPills}</div>
          </div>

          <div class="filter-row">
            <button type="button" class="f-chip ${state.paperSecFilter === 'all' ? 'active' : ''}" onclick="cbseSetPaperSec('all')">All Sections (${totalCount})</button>
            ${sections.map(s => `<button type="button" class="f-chip ${state.paperSecFilter === s.code ? 'active' : ''}" onclick="cbseSetPaperSec('${esc(s.code)}')">Sec ${esc(s.code)} (${s.items.length})</button>`).join('')}
          </div>

          ${activeSecs.map(sec => `
            <div class="part-banner">${esc(sec.title)} — ${esc(sec.desc)}</div>
            ${sec.items.map(it => {
              const cleanBody = String(it.question.q || '').replace(/^\s*Q\d+\.\s*/i, '');
              const numberedQ = Object.assign({}, it.question, { q: `Q${it.seq}. ${cleanBody}` });
              return renderQuestionCard(it.chapter, numberedQ, true);
            }).join('')}
          `).join('')}
        `;
      }
    }

    const subj = ['maths_std', 'maths_basic', 'science'].includes(state.paperSubject) ? state.paperSubject : 'maths_std';
    const list = allPapers.filter(p => p.subjectKey === subj);
    return `
      <div class="chapter-hero">
        <span class="ch-num">CBSE 2026–27 Board Exam Pattern • 80 Marks • 3 Hours</span>
        <h2>📄 Full-Length Sample Question Papers</h2>
        <p>Practice real board-pattern papers mapped to the exact 2026–27 unit weightage, Assertion–Reason questions, Case Studies, and 5-Mark Long Answers — all 100% offline with Teaching Mode &amp; Voice.</p>
      </div>

      ${renderCbseSearchBar('papers', false)}

      ${state.search.trim() ? renderSearchResults() : `
        <div class="tabs">
          <button type="button" class="tab-btn ${subj === 'maths_std' ? 'active' : ''}" onclick="cbseSetPaperSubject('maths_std')">📐 Maths Std (041)</button>
          <button type="button" class="tab-btn ${subj === 'maths_basic' ? 'active' : ''}" onclick="cbseSetPaperSubject('maths_basic')">📐 Maths Basic (241)</button>
          <button type="button" class="tab-btn ${subj === 'science' ? 'active' : ''}" onclick="cbseSetPaperSubject('science')">🔬 Science (086)</button>
        </div>

        ${list.length ? `
          <div class="paper-grid">
            ${list.map(p => {
              const qCount = (p.sections || []).reduce((n, s) => n + (s.qIds || []).length, 0);
              return `
                <div class="paper-card" onclick="cbseOpenPaper('${esc(p.id)}')">
                  <div class="ch-top">
                    <span class="ch-num">${esc(p.shortTitle)}</span>
                    <span class="ch-marks">80 Marks • 3 Hrs</span>
                  </div>
                  <div class="ch-title">${esc(p.title)}</div>
                  <div class="ch-summary">${esc(p.summary)}</div>
                  <div class="ch-meta">
                    <span class="mini-tag">📝 ${qCount} Questions</span>
                    <span class="mini-tag">⏱ Built-in Timer</span>
                    <span class="mini-tag ok">✓ Full Solutions + Voice</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `<div class="panel"><p class="sec-sub">Sample papers are loading — please refresh after deployment.</p></div>`}
      `}
    `;
  }

  function renderBookmarks() {
    const ids = loadJSON(STORE.BOOKMARKS, []);
    const items = ids.map(id => findQuestion(id)).filter(Boolean);
    if (!items.length) {
      return `
        ${renderCbseSearchBar('bookmarks', false)}
        ${state.search.trim() ? renderSearchResults() : `
          <div class="panel" style="text-align:center; padding:28px 16px;">
            <h3>⭐ No Saved Questions Yet</h3>
            <p class="sec-sub" style="margin:8px 0 14px;">Tap <strong>☆ Save</strong> on any CBSE Maths or Science question to revise it quickly here.</p>
            <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
              <button type="button" class="done-btn" onclick="cbseGo('maths')">Explore Maths →</button>
              <button type="button" class="done-btn" onclick="cbseGo('science')">Explore Science →</button>
            </div>
          </div>
        `}
      `;
    }
    return `
      ${renderCbseSearchBar('bookmarks', false)}
      ${state.search.trim() ? renderSearchResults() : `
        <div class="sec-title"><span>⭐ Saved Questions</span><span class="sec-sub">${items.length} saved</span></div>
        ${items.map(it => renderQuestionCard(it.chapter, it.question, true)).join('')}
      `}
    `;
  }

  function renderPreview() {
    const s = getSyllabus().subjects.find(x => x.id === state.previewSubjectId);
    if (!s) return renderHome();
    return `
      <div class="chapter-hero">
        <span class="subj-status soon">Coming Soon — Syllabus Mapped</span>
        <h2>${s.icon} ${esc(s.name)} (${esc(s.codes)})</h2>
        <p><strong>Prescribed NCERT Textbook(s):</strong> ${(s.textbooks || []).map(esc).join(' • ')}</p>
      </div>
      ${renderCbseSearchBar('preview', false)}
      ${state.search.trim() ? renderSearchResults() : `
        <div class="panel">
          <h3>Official Unit-Wise Marks Distribution (80 Theory Marks)</h3>
          <div class="table-scroll">
            <table class="cbse-table">
              <tr><th>Unit</th><th>Title</th><th>Marks</th></tr>
              ${(s.units || []).map(u => `<tr><td><strong>${esc(u.unit)}</strong></td><td>${esc(u.name)}</td><td><strong>${u.marks}</strong></td></tr>`).join('')}
            </table>
          </div>
        </div>
        <div class="panel">
          <h3>Official Rationalised NCERT Chapters</h3>
          <div class="table-scroll">
            <table class="cbse-table">
              <tr><th>#</th><th>Chapter Title</th><th>Book / Unit</th></tr>
              ${(s.plannedChapters || []).map(c => `<tr><td><strong>${esc(c.num)}</strong></td><td>${esc(c.title)}</td><td>${esc(c.unit)}</td></tr>`).join('')}
            </table>
          </div>
        </div>
        <button type="button" class="done-btn" onclick="cbseGo('home')">← Back to CBSE Home</button>
      `}
    `;
  }

  function render() {
    renderBreadcrumb();
    const app = document.getElementById('cbseApp');
    if (!app) return;
    const focusSearch = document.activeElement && document.activeElement.id === 'cbseSearchInput';
    const selStart = focusSearch ? document.activeElement.selectionStart : null;

    let html = '';
    if (state.view === 'home') html = renderHome();
    else if (state.view === 'maths') html = renderMaths();
    else if (state.view === 'science') html = renderScience();
    else if (state.view === 'chapter') html = renderChapter();
    else if (state.view === 'blueprint') html = renderBlueprint();
    else if (state.view === 'formulas') html = renderAllFormulas();
    else if (state.view === 'bookmarks') html = renderBookmarks();
    else if (state.view === 'papers') html = renderSamplePapers();
    else if (state.view === 'preview') html = renderPreview();
    app.innerHTML = html;

    if (focusSearch) {
      const inp = document.getElementById('cbseSearchInput');
      if (inp) {
        inp.focus();
        if (selStart !== null) inp.setSelectionRange(selStart, selStart);
      }
    }
  }

  // Init
  if (loadRaw(STORE.THEME, 'light') === 'dark') document.body.classList.add('dark');
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.slideZoom && state.slideZoom.open) { closeCbseSlideZoom(); return; }
      if (state.bb.open) closeBlackboard();
      if (window.CbseMockTest && window.CbseMockTest.isOpen) window.cbseCloseMockModal();
      closeCbseVideo();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      if (state.slideZoom && state.slideZoom.open && !state.slideZoom.singleSlide) {
        e.preventDefault();
        window.cbseZoomSlideStep(delta);
      } else if (state.bb.open) {
        e.preventDefault();
        window.bbStep(delta);
      } else if (isOverviewSlidesOpen(state.chapterId)) {
        const ch = getChapter(state.chapterId);
        if (getChapterSlides(ch).length) {
          e.preventDefault();
          window.cbseSlideStep(delta);
        }
      } else if (state.view === 'chapter' && state.chapterTab === 'overview' && state.overviewSub === 'flashcards') {
        e.preventDefault();
        window.cbseFlashStep(delta);
      }
    } else if (e.key === ' ' && state.view === 'chapter' && state.chapterTab === 'overview' && state.overviewSub === 'flashcards') {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'BUTTON') {
        e.preventDefault();
        window.cbseFlashFlip();
      }
    }
  });
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.deferredInstallPrompt = e;
    const btn = document.getElementById('cbseInstallBtn');
    if (btn) btn.style.display = 'inline-flex';
  });
  window.addEventListener('online', () => {
    const el = document.getElementById('cbseOfflinePill');
    if (el) el.textContent = '📶 Offline Ready';
  });
  window.addEventListener('offline', () => {
    const el = document.getElementById('cbseOfflinePill');
    if (el) el.textContent = '📴 Offline Mode';
  });

  // Persist current view, scroll position, and open Blackboard across minimize / tab discard / reopen
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveUiState();
  });
  window.addEventListener('pagehide', () => saveUiState());
  window.addEventListener('scroll', () => {
    if (restoringUi) return;
    if (scrollSaveTimer) clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => {
      scrollSaveTimer = null;
      saveUiState();
    }, 200);
  }, { passive: true });

  /* --------------------------------------------------------------------------
     Offline ISO/IEC 18004 QR Code Matrix Encoder (Byte Mode, EC Level M, v1-v10)
     & Footer QR / Share Actions (works 100% offline, zero external API calls)
     -------------------------------------------------------------------------- */
  function encodeOfflineQRMatrix(text) {
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x; LOG[x] = i; x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const gfMul = (a, b) => (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
    function rsComputeEC(data, ecCount) {
      let poly = [1];
      for (let i = 0; i < ecCount; i++) {
        const next = new Array(poly.length + 1).fill(0), factor = EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      const msg = data.slice();
      for (let i = 0; i < ecCount; i++) msg.push(0);
      for (let i = 0; i < data.length; i++) {
        const coef = msg[i];
        if (coef !== 0) for (let j = 0; j < poly.length; j++) msg[i + j] ^= gfMul(poly[j], coef);
      }
      return msg.slice(data.length);
    }
    const SPECS_M = {
      1: [16, 10, 1, 16, 0, 0, []],
      2: [28, 16, 1, 28, 0, 0, [6, 18]],
      3: [44, 26, 1, 44, 0, 0, [6, 22]],
      4: [64, 18, 2, 32, 0, 0, [6, 26]],
      5: [86, 24, 2, 43, 0, 0, [6, 30]],
      6: [108, 16, 4, 27, 0, 0, [6, 34]],
      7: [124, 18, 4, 31, 0, 0, [6, 22, 38]],
      8: [154, 22, 2, 38, 2, 39, [6, 24, 42]],
      9: [182, 22, 3, 36, 2, 37, [6, 26, 46]],
      10: [216, 26, 4, 43, 1, 44, [6, 28, 50]]
    };
    const bytes = [];
    if (typeof TextEncoder !== 'undefined') {
      const arr = new TextEncoder().encode(text);
      for (let i = 0; i < arr.length; i++) bytes.push(arr[i]);
    } else {
      for (let i = 0; i < text.length; i++) bytes.push(text.charCodeAt(i) & 0xff);
    }
    let ver = 1;
    while (ver <= 10) {
      const cap = SPECS_M[ver][0], lenBits = ver <= 9 ? 8 : 16;
      if (Math.ceil((4 + lenBits + bytes.length * 8) / 8) <= cap) break;
      ver++;
    }
    if (ver > 10) ver = 10;
    const [totalDataCW, ecPerBlock, g1B, g1D, g2B, g2D, align] = SPECS_M[ver];
    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(4, 4);
    pushBits(bytes.length, ver <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    const totalBits = totalDataCW * 8;
    for (let i = 0; i < 4 && bits.length < totalBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const dataCW = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCW.push(b);
    }
    const pad = [0xec, 0x11]; let p = 0;
    while (dataCW.length < totalDataCW) dataCW.push(pad[p++ % 2]);
    const dBlocks = [], eBlocks = []; let off = 0;
    for (let b = 0; b < g1B; b++) { const blk = dataCW.slice(off, off + g1D); off += g1D; dBlocks.push(blk); eBlocks.push(rsComputeEC(blk, ecPerBlock)); }
    for (let b = 0; b < g2B; b++) { const blk = dataCW.slice(off, off + g2D); off += g2D; dBlocks.push(blk); eBlocks.push(rsComputeEC(blk, ecPerBlock)); }
    const finalCW = [], maxD = Math.max(g1D, g2D);
    for (let i = 0; i < maxD; i++) for (let b = 0; b < dBlocks.length; b++) if (i < dBlocks[b].length) finalCW.push(dBlocks[b][i]);
    for (let i = 0; i < ecPerBlock; i++) for (let b = 0; b < eBlocks.length; b++) if (i < eBlocks[b].length) finalCW.push(eBlocks[b][i]);
    const stream = [];
    for (let c = 0; c < finalCW.length; c++) for (let i = 7; i >= 0; i--) stream.push((finalCW[c] >> i) & 1);
    const size = ver * 4 + 17;
    const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const setMod = (r, c, val, fn = true) => { grid[r][c] = val ? 1 : 0; if (fn) isFunc[r][c] = 1; };
    const placeFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr, c = c0 + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark = inBox && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setMod(r, c, dark ? 1 : 0, true);
      }
    };
    placeFinder(0, 0); placeFinder(0, size - 7); placeFinder(size - 7, 0);
    for (let ri = 0; ri < align.length; ri++) for (let ci = 0; ci < align.length; ci++) {
      const r = align[ri], c = align[ci];
      if ((r < 9 && c < 9) || (r < 9 && c > size - 9) || (r > size - 9 && c < 9)) continue;
      for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) setMod(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1 ? 1 : 0, true);
    }
    for (let i = 8; i < size - 8; i++) {
      if (!isFunc[6][i]) setMod(6, i, (i % 2 === 0) ? 1 : 0, true);
      if (!isFunc[i][6]) setMod(i, 6, (i % 2 === 0) ? 1 : 0, true);
    }
    setMod(4 * ver + 9, 8, 1, true);
    for (let i = 0; i < 9; i++) { if (!isFunc[8][i]) setMod(8, i, 0, true); if (!isFunc[i][8]) setMod(i, 8, 0, true); }
    for (let i = 0; i < 8; i++) { if (!isFunc[8][size - 1 - i]) setMod(8, size - 1 - i, 0, true); if (!isFunc[size - 1 - i][8]) setMod(size - 1 - i, 8, 0, true); }
    if (ver >= 7) {
      let rem = ver; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const vBits = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) { const bit = (vBits >> i) & 1, a = Math.floor(i / 3), b = size - 11 + (i % 3); setMod(a, b, bit, true); setMod(b, a, bit, true); }
    }
    let bitIdx = 0, upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let s = 0; s < size; s++) {
        const r = upward ? (size - 1 - s) : s;
        for (let k = 0; k < 2; k++) {
          const c = right - k;
          if (!isFunc[r][c]) grid[r][c] = bitIdx < stream.length ? stream[bitIdx++] : 0;
        }
      }
      upward = !upward;
    }
    const applyMask = (maskId) => {
      const m = grid.map(row => row.slice());
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
        if (isFunc[r][c]) continue;
        let inv = false;
        if (maskId === 0) inv = (r + c) % 2 === 0;
        else if (maskId === 1) inv = r % 2 === 0;
        else if (maskId === 2) inv = c % 3 === 0;
        else if (maskId === 3) inv = (r + c) % 3 === 0;
        else if (maskId === 4) inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        else if (maskId === 5) inv = ((r * c) % 2 + (r * c) % 3) === 0;
        else if (maskId === 6) inv = (((r * c) % 2 + (r * c) % 3) % 2) === 0;
        else if (maskId === 7) inv = (((r + c) % 2 + (r * c) % 3) % 2) === 0;
        if (inv) m[r][c] ^= 1;
      }
      const data5 = (0b00 << 3) | maskId;
      let rem = data5; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const fmt = ((data5 << 10) | rem) ^ 0x5412;
      for (let i = 0; i <= 5; i++) m[8][i] = (fmt >> (14 - i)) & 1;
      m[8][7] = (fmt >> 8) & 1; m[8][8] = (fmt >> 7) & 1; m[7][8] = (fmt >> 6) & 1;
      for (let i = 9; i <= 14; i++) m[14 - i][8] = (fmt >> (14 - i)) & 1;
      for (let i = 0; i < 8; i++) m[8][size - 1 - i] = (fmt >> i) & 1;
      for (let i = 0; i < 7; i++) m[size - 1 - i][8] = (fmt >> (14 - i)) & 1;
      return m;
    };
    const penalty = (m) => {
      let score = 0, darkCount = 0;
      for (let r = 0; r < size; r++) {
        let runR = 1, runC = 1;
        for (let c = 1; c < size; c++) {
          if (m[r][c] === m[r][c - 1]) { runR++; if (runR === 5) score += 3; else if (runR > 5) score++; } else runR = 1;
          if (m[c][r] === m[c - 1][r]) { runC++; if (runC === 5) score += 3; else if (runC > 5) score++; } else runC = 1;
        }
      }
      for (let r = 0; r < size - 1; r++) for (let c = 0; c < size - 1; c++) {
        const v = m[r][c]; if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
      }
      for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
        if (m[r][c]) darkCount++;
        if (c <= size - 11) {
          if ((m[r][c]===1 && !m[r][c+1] && m[r][c+2] && m[r][c+3] && m[r][c+4] && !m[r][c+5] && m[r][c+6] && !m[r][c+7] && !m[r][c+8] && !m[r][c+9] && !m[r][c+10]) ||
              (!m[r][c] && !m[r][c+1] && !m[r][c+2] && !m[r][c+3] && m[r][c+4] && !m[r][c+5] && m[r][c+6] && m[r][c+7] && m[r][c+8] && !m[r][c+9] && m[r][c+10]===1)) score += 40;
        }
        if (r <= size - 11) {
          if ((m[r][c]===1 && !m[r+1][c] && m[r+2][c] && m[r+3][c] && m[r+4][c] && !m[r+5][c] && m[r+6][c] && !m[r+7][c] && !m[r+8][c] && !m[r+9][c] && !m[r+10][c]) ||
              (!m[r][c] && !m[r+1][c] && !m[r+2][c] && !m[r+3][c] && m[r+4][c] && !m[r+5][c] && m[r+6][c] && m[r+7][c] && m[r+8][c] && !m[r+9][c] && m[r+10][c]===1)) score += 40;
        }
      }
      score += Math.floor(Math.abs((darkCount * 100) / (size * size) - 50) / 5) * 10;
      return score;
    };
    let bestMat = null, bestScore = Infinity;
    for (let id = 0; id < 8; id++) {
      const m = applyMask(id), sc = penalty(m);
      if (sc < bestScore) { bestScore = sc; bestMat = m; }
    }
    return { size, matrix: bestMat };
  }

  function renderFooterQR() {
    const box = document.getElementById('cbseFooterQrBox');
    const urlEl = document.getElementById('cbseFooterQrUrl');
    if (urlEl) urlEl.textContent = CBSE_APP_URL;
    if (!box) return;
    try {
      const qr = encodeOfflineQRMatrix(CBSE_APP_URL);
      let rects = '';
      for (let r = 0; r < qr.size; r++) {
        for (let c = 0; c < qr.size; c++) {
          if (qr.matrix[r][c]) rects += `<rect x="${c + 4}" y="${r + 4}" width="1" height="1"/>`;
        }
      }
      const vb = qr.size + 8;
      box.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb} ${vb}" width="136" height="136" shape-rendering="crispEdges" role="img" aria-label="QR Code for Vunnal Mudiyum Learn Easily App"><rect width="${vb}" height="${vb}" fill="#ffffff"/><g fill="#0f172a">${rects}</g></svg>`;
    } catch (e) {
      box.innerHTML = '<div style="font-size:11px;color:#b91c1c;">QR unavailable</div>';
    }
  }

  window.cbseCopyAppLink = function () {
    const btn = document.getElementById('cbseCopyLinkBtn');
    const done = () => {
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = '✓ Copied!';
        setTimeout(() => { btn.textContent = prev; }, 1800);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CBSE_APP_URL).then(done).catch(() => {
        try { window.prompt('Copy this app link:', CBSE_APP_URL); } catch (e) {}
      });
    } else {
      try { window.prompt('Copy this app link:', CBSE_APP_URL); } catch (e) {}
    }
  };

  window.cbseShareApp = function () {
    if (navigator.share) {
      navigator.share({
        title: 'Vunnal Mudiyum — Learn Easily',
        text: CBSE_MATHS_CLOSING_TEXT,
        url: CBSE_APP_URL
      }).catch(() => {});
    } else {
      window.cbseCopyAppLink();
    }
  };

  window.cbseJumpToQr = function () {
    if (state.bb && state.bb.open) closeBlackboard();
    const el = document.getElementById('cbseQrFooter');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  window.cbseForceUpdateApp = function () {
    const btn = document.getElementById('cbseUpdateAppBtn');
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      window.location.reload();
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = '⚠️ Offline — connect to internet';
        setTimeout(() => { btn.textContent = prev; }, 2200);
      }
      return;
    }
    if (btn) btn.textContent = '⏳ Updating...';
    saveUiState();
    const tasks = [];
    if ('serviceWorker' in navigator) {
      tasks.push(navigator.serviceWorker.getRegistrations().then(regs => Promise.all(regs.map(r => r.unregister()))).catch(() => {}));
    }
    if ('caches' in window) {
      tasks.push(caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).catch(() => {}));
    }
    Promise.all(tasks).finally(() => {
      try { sessionStorage.setItem('vm_cbse10_sw_reloaded_at', String(Date.now())); } catch (e) {}
      window.location.replace(window.location.pathname + '?u=' + Date.now() + window.location.hash);
    });
  };

  if ('serviceWorker' in navigator) {
    let swReg = null;
    let isReloading = false;
    let lastSwCheckAt = 0;
    const hadController = !!navigator.serviceWorker.controller;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || isReloading) return;
      try {
        const last = Number(sessionStorage.getItem('vm_cbse10_sw_reloaded_at') || '0');
        if (Date.now() - last < 10000) return;
        sessionStorage.setItem('vm_cbse10_sw_reloaded_at', String(Date.now()));
      } catch (e) {}
      isReloading = true;
      saveUiState();
      window.location.reload();
    });

    const checkSwUpdate = () => {
      if (!swReg || typeof swReg.update !== 'function' || navigator.onLine === false) return;
      const now = Date.now();
      if (now - lastSwCheckAt < 25000) return;
      lastSwCheckAt = now;
      swReg.update().catch(() => {});
    };

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          swReg = reg;
          const target = navigator.serviceWorker.controller || reg.active;
          if (target) target.postMessage({ type: 'CACHE_BOARD', board: 'cbse10' });
          if (navigator.serviceWorker.ready) {
            navigator.serviceWorker.ready.then(r => {
              if (r.active) r.active.postMessage({ type: 'CACHE_BOARD', board: 'cbse10' });
            }).catch(() => {});
          }
          checkSwUpdate();
        }).catch(() => {});
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') checkSwUpdate();
    });
    window.addEventListener('online', checkSwUpdate);
  }

  // Clean up one-time ?u= cache-bust query after manual mobile update
  try {
    const curUrl = new URL(window.location.href);
    if (curUrl.searchParams.has('u')) {
      curUrl.searchParams.delete('u');
      const clean = curUrl.pathname + (curUrl.searchParams.toString() ? '?' + curUrl.searchParams.toString() : '') + curUrl.hash;
      window.history.replaceState(null, '', clean);
    }
  } catch (e) {}

  function applyCbseHashRoute() {
    const raw = (window.location.hash || '').replace(/^[#/]+/, '').trim();
    if (!raw) return null;
    if (raw.toLowerCase().startsWith('search=')) {
      state.view = 'home';
      state.search = decodeURIComponent(raw.slice(7));
      return { view: 'search' };
    }
    const parts = raw.split('/');
    const head = (parts[0] || '').toLowerCase();
    if (head === 'home') {
      state.view = 'home';
      state.search = '';
      return { view: 'home' };
    }
    if (head === 'search') {
      state.view = 'home';
      state.search = decodeURIComponent(parts.slice(1).join('/'));
      return { view: 'search' };
    }
    if (head === 'formulas') {
      state.view = 'formulas';
      state.search = '';
      if (parts[1] === 'science' || parts[1] === 'maths') state.formulaSubject = parts[1];
      return { view: 'formulas' };
    }
    if (head === 'blueprint') {
      state.view = 'blueprint';
      state.search = '';
      if (parts[1] === 'science' || parts[1] === 'maths') state.blueprintSubject = parts[1];
      return { view: 'blueprint' };
    }
    if (head === 'papers') {
      state.view = 'papers';
      state.search = '';
      state.activePaperId = null;
      if (parts[1] && ['maths_std', 'maths_basic', 'science'].includes(parts[1])) state.paperSubject = parts[1];
      return { view: 'papers' };
    }
    if (head === 'preview' && parts[1]) {
      state.view = 'preview';
      state.search = '';
      state.previewSubjectId = parts[1];
      return { view: 'preview' };
    }
    if (head === 'maths' || head === 'science' || head === 'bookmarks') {
      state.view = head;
      state.search = '';
      if (head === 'maths' || head === 'science') state.unitFilter = 'all';
      return { view: head };
    }
    if (head === 'chapter' && parts[1] && getChapter(parts[1])) {
      const ch = getChapter(parts[1]);
      state.view = 'chapter';
      state.search = '';
      state.chapterId = ch.id;
      const isSci = isScienceChapter(ch);
      state.chapterTab = parts[2] === 'overview' ? 'overview' : 'exam';
      if (parts[2] === 'q' && parts[3]) {
        const found = findQuestion(parts[3]);
        if (found && found.question) {
          if (!isSci && found.question.level === 'standard') state.track = 'standard';
          state.chapterTab = 'exam';
          state.partFilter = 'all';
          state.openSolIds[found.question.id] = true;
          return { scrollQId: found.question.id };
        }
      }
      return { view: 'chapter' };
    }
    return null;
  }

  window.addEventListener('hashchange', () => {
    const r = applyCbseHashRoute();
    if (r) {
      render();
      if (r.scrollQId) {
        requestAnimationFrame(() => {
          const el = document.getElementById('qcard_' + r.scrollQId);
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'auto', block: 'center' });
        });
      } else {
        cbseScrollTop();
      }
    }
  });

  renderFooterQR();
  let navType = 'navigate';
  try {
    const navEntries = performance && typeof performance.getEntriesByType === 'function' ? performance.getEntriesByType('navigation') : [];
    if (navEntries && navEntries[0] && navEntries[0].type) navType = navEntries[0].type;
  } catch (e) {}
  const hashRouteRes = applyCbseHashRoute();
  const restoredUi = (!hashRouteRes && (navType === 'reload' || navType === 'back_forward'))
    ? restoreUiState()
    : { scrollY: 0, bbQId: null, bbIdx: 0 };
  if (!hashRouteRes && navType !== 'reload' && navType !== 'back_forward') {
    try { localStorage.removeItem(STORE.UI_STATE); } catch (e) {}
    state.view = 'home';
    state.search = '';
  }
  restoringUi = true;
  render();
  if (hashRouteRes && hashRouteRes.scrollQId) {
    requestAnimationFrame(() => {
      const el = document.getElementById('qcard_' + hashRouteRes.scrollQId);
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'auto', block: 'center' });
      restoringUi = false;
    });
  } else if (hashRouteRes) {
    cbseScrollTop();
    requestAnimationFrame(() => {
      cbseScrollTop();
      restoringUi = false;
    });
  } else {
    if (restoredUi.bbQId) {
      window.openBlackboard(restoredUi.bbQId);
      if (restoredUi.bbIdx > 0) window.bbGo(restoredUi.bbIdx);
    }
    if (restoredUi.scrollY > 0) {
      requestAnimationFrame(() => {
        window.scrollTo(0, restoredUi.scrollY);
        restoringUi = false;
      });
    } else {
      cbseScrollTop();
      requestAnimationFrame(() => {
        cbseScrollTop();
        restoringUi = false;
      });
    }
  }
  /* --------------------------------------------------------------------------
     CBSE Mock Test & Competition Engine (Maths 14 Ch & Science 13 Ch)
     Uses all verified chapter MCQs with Timer, Streaks, Speed Bonus,
     Certificate, WhatsApp Challenge (with App URL), Review & Leaderboard.
     -------------------------------------------------------------------------- */
  const CbseMockTest = {
    isOpen: false,
    subject: 'maths',       // 'maths' | 'science'
    scopeType: 'all',       // 'all' | 'unit' | 'chapter'
    unitValue: 'Unit I',
    chapterId: '',
    countPref: 10,          // 10 | 15 | 20 | 'all'
    mode: 'competition',    // 'competition' | 'practice'
    soundEnabled: loadRaw(STORE.MOCK_SOUND, 'true') !== 'false',
    studentName: loadRaw(STORE.MOCK_NAME, '') || loadRaw('vm_student_name', ''),
    studentSchool: loadRaw(STORE.MOCK_SCHOOL, '') || loadRaw('vm_student_school', ''),

    questions: [],
    currentIdx: 0,
    userAnswers: [],
    score: 0,
    basePoints: 0,
    streak: 0,
    maxStreak: 0,
    streakPoints: 0,
    speedBonus: 0,
    speedTierName: '',
    totalPoints: 0,
    startMs: 0,
    totalTimeElapsed: 0,
    timerId: null,
    advanceId: null,
    activeScopeKey: '',
    activeSubjLabel: '',
    activeScopeShort: '',
    activeTopicTitle: '',
    activeIsFullChapter: false,
    activeChapterId: '',
    lastResult: null,

    clearTimers() {
      if (this.timerId) { clearInterval(this.timerId); this.timerId = null; }
      if (this.advanceId) { clearTimeout(this.advanceId); this.advanceId = null; }
    },

    updateHeader(title, sub) {
      const t = document.getElementById('cbseMockTitle');
      const s = document.getElementById('cbseMockSub');
      const sb = document.getElementById('cbseMockSoundBtn');
      if (t) t.textContent = title;
      if (s) s.textContent = sub;
      if (sb) sb.textContent = this.soundEnabled ? '🔊' : '🔇';
    },

    playSound(kind) {
      if (!this.soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const beep = (freq, start, dur, type = 'sine', gain = 0.08) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, now + start);
          g.gain.setValueAtTime(gain, now + start);
          g.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + dur + 0.02);
        };
        if (kind === 'correct') { beep(587.33, 0, 0.11); beep(880, 0.08, 0.16); }
        else if (kind === 'wrong') { beep(240, 0, 0.18, 'triangle', 0.09); beep(190, 0.12, 0.2, 'triangle', 0.08); }
        else if (kind === 'win') { beep(523.25, 0, 0.12); beep(659.25, 0.1, 0.12); beep(783.99, 0.2, 0.14); beep(1046.5, 0.3, 0.26); }
      } catch (e) {}
    },

    getChaptersFor(subj) {
      return subj === 'science' ? getScienceChapters() : getMathsChapters();
    },

    getUnitsFor(subj) {
      const meta = (getSyllabus().subjects || []).find(s => s.id === subj);
      return (meta && Array.isArray(meta.units)) ? meta.units : [];
    },

    getPool(subj, scopeType, unitValue, chapterId) {
      const chapters = this.getChaptersFor(subj);
      let selected = chapters;
      if (scopeType === 'chapter' && chapterId) {
        selected = chapters.filter(c => c.id === chapterId);
      } else if (scopeType === 'unit' && unitValue) {
        const prefix = 'Unit ' + unitValue;
        selected = chapters.filter(c => String(c.unit || '').startsWith(prefix + ':') || String(c.unit || '') === prefix || String(c.unit || '').startsWith(unitValue + ':') || String(c.unit || '') === unitValue);
      }
      const pool = [];
      selected.forEach(ch => {
        (ch.mcqs || []).forEach((m, qIdx) => {
          if (m && m.q && Array.isArray(m.options) && m.options.length === 4 && typeof m.ans === 'number' && m.ans >= 0 && m.ans <= 3) {
            pool.push({
              chId: ch.id,
              qIdx,
              chNum: ch.num,
              chTitle: ch.title,
              unit: String(ch.unit || '').split(':')[0],
              q: m.q,
              options: m.options.slice(),
              ans: m.ans,
              exp: m.exp || ''
            });
          }
        });
      });
      return pool;
    },

    buildScopeMeta() {
      const subjLabel = this.subject === 'science' ? 'Science (086)' : (state.track === 'basic' ? 'Mathematics Basic (241)' : 'Mathematics Std (041)');
      if (this.scopeType === 'chapter') {
        const ch = this.getChaptersFor(this.subject).find(c => c.id === this.chapterId) || this.getChaptersFor(this.subject)[0];
        if (ch) {
          return {
            key: `${this.subject}_ch_${ch.id}`,
            subjLabel,
            shortLabel: `Chapter ${ch.num}`,
            topicTitle: ch.title,
            isFullChapter: true,
            chapterId: ch.id
          };
        }
      }
      if (this.scopeType === 'unit') {
        const units = this.getUnitsFor(this.subject);
        const u = units.find(x => `Unit ${x.unit}` === this.unitValue) || units[0];
        if (u) {
          return {
            key: `${this.subject}_unit_${u.unit}`,
            subjLabel,
            shortLabel: `Unit ${u.unit}`,
            topicTitle: u.name,
            isFullChapter: false,
            chapterId: ''
          };
        }
      }
      const countCh = this.getChaptersFor(this.subject).length;
      return {
        key: `${this.subject}_all`,
        subjLabel,
        shortLabel: `Full Subject (${countCh} Ch)`,
        topicTitle: this.subject === 'science' ? 'All 13 NCERT Science Chapters' : 'All 14 NCERT Maths Chapters',
        isFullChapter: false,
        chapterId: ''
      };
    },

    shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
      }
      return copy;
    },

    formatTime(sec) {
      const s = Math.max(0, Math.floor(sec));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return m > 0 ? `${m}m ${r}s` : `${r}s`;
    },

    generateHash(score, points, timeSeconds, speedBonus) {
      const d = new Date();
      const dateStr = d.getFullYear().toString() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
      const cleanName = (this.studentName || 'STU').replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase() || 'STU';
      const seed = (points * 7) + (timeSeconds * 13) + (score * 31) + (speedBonus * 17);
      const checkSum = Math.abs(seed % 9999).toString(16).toUpperCase().padStart(4, '0');
      return `VM-CBSE-${dateStr}-${points}-${cleanName}-${checkSum}`;
    },

    open(subject, chapterId) {
      this.clearTimers();
      if (subject === 'maths' || subject === 'science') {
        this.subject = subject;
      }
      const chapters = this.getChaptersFor(this.subject);
      const units = this.getUnitsFor(this.subject);
      if (chapterId && chapters.some(c => c.id === chapterId)) {
        this.scopeType = 'chapter';
        this.chapterId = chapterId;
      } else {
        if (this.scopeType === 'chapter' && !chapters.some(c => c.id === this.chapterId)) {
          this.scopeType = 'all';
        }
        this.chapterId = chapters[0] ? chapters[0].id : '';
      }
      if (!units.some(u => `Unit ${u.unit}` === this.unitValue)) {
        this.unitValue = units[0] ? `Unit ${units[0].unit}` : 'Unit I';
      }
      this.isOpen = true;
      const modal = document.getElementById('cbseMockModal');
      if (modal) modal.classList.add('open');
      this.renderIntro();
    },

    close() {
      this.clearTimers();
      this.isOpen = false;
      const modal = document.getElementById('cbseMockModal');
      if (modal) modal.classList.remove('open');
    },

    toggleSound() {
      this.soundEnabled = !this.soundEnabled;
      saveRaw(STORE.MOCK_SOUND, this.soundEnabled ? 'true' : 'false');
      const sb = document.getElementById('cbseMockSoundBtn');
      if (sb) sb.textContent = this.soundEnabled ? '🔊' : '🔇';
    },

    syncProfileInputs() {
      const nEl = document.getElementById('cbseMockNameInput');
      const sEl = document.getElementById('cbseMockSchoolInput');
      if (nEl) {
        this.studentName = nEl.value.trim();
        saveRaw(STORE.MOCK_NAME, this.studentName);
      }
      if (sEl) {
        this.studentSchool = sEl.value.trim();
        saveRaw(STORE.MOCK_SCHOOL, this.studentSchool);
      }
    },

    setSubject(subj) {
      this.syncProfileInputs();
      this.subject = subj === 'science' ? 'science' : 'maths';
      const units = this.getUnitsFor(this.subject);
      const chapters = this.getChaptersFor(this.subject);
      this.unitValue = units[0] ? `Unit ${units[0].unit}` : 'Unit I';
      this.chapterId = chapters[0] ? chapters[0].id : '';
      if (this.scopeType === 'chapter' && !chapters.length) this.scopeType = 'all';
      this.renderIntro();
    },

    setScopeType(t) {
      this.syncProfileInputs();
      this.scopeType = ['all', 'unit', 'chapter'].includes(t) ? t : 'all';
      this.renderIntro();
    },

    setUnitValue(v) {
      this.syncProfileInputs();
      this.unitValue = v;
      this.renderIntro();
    },

    setChapterId(id) {
      this.syncProfileInputs();
      this.chapterId = id;
      this.renderIntro();
    },

    setCountPref(c) {
      this.syncProfileInputs();
      this.countPref = c === 'all' ? 'all' : (Number(c) || 10);
      this.renderIntro();
    },

    setMode(m) {
      this.syncProfileInputs();
      this.mode = m === 'practice' ? 'practice' : 'competition';
      this.renderIntro();
    },

    renderIntro() {
      this.clearTimers();
      const body = document.getElementById('cbseMockBody');
      if (!body) return;
      const meta = this.buildScopeMeta();
      const pool = this.getPool(this.subject, this.scopeType, this.unitValue, this.chapterId);
      const units = this.getUnitsFor(this.subject);
      const chapters = this.getChaptersFor(this.subject);
      const willAsk = this.countPref === 'all' ? pool.length : Math.min(this.countPref, pool.length);

      this.updateHeader('🏆 Mock Test & Competition', `${meta.subjLabel} • ${meta.shortLabel}`);

      const unitOptions = units.map(u => {
        const val = `Unit ${u.unit}`;
        return `<option value="${esc(val)}" ${this.unitValue === val ? 'selected' : ''}>${esc(val)}: ${esc(u.name)} (${u.marks}M)</option>`;
      }).join('');

      const chOptions = chapters.map(ch => (
        `<option value="${esc(ch.id)}" ${this.chapterId === ch.id ? 'selected' : ''}>Ch ${ch.num}: ${esc(ch.title)} (${(ch.mcqs || []).length} MCQs)</option>`
      )).join('');

      const mTotal = this.getPool('maths', 'all').length;
      const sTotal = this.getPool('science', 'all').length;
      const leaderCount = loadJSON(STORE.MOCK_LEADER_PREFIX + meta.key, []).length;

      body.innerHTML = `
        <div class="cbse-mock-intro-hero">
          <div class="ico">🏆</div>
          <h3>CBSE Class 10 Mock Test Challenge</h3>
          <p>Timed competition with points, speed bonus, merit certificate &amp; WhatsApp Challenge — built from all verified NCERT Maths &amp; Science MCQs (including Assertion–Reason).</p>
        </div>

        <div class="cbse-mock-panel">
          <div class="cbse-mock-panel-lbl">1. Student Details (for Certificate &amp; Challenge)</div>
          <div class="cbse-mock-form-grid">
            <div class="cbse-mock-field">
              <label for="cbseMockNameInput">Student Name</label>
              <input id="cbseMockNameInput" class="cbse-mock-input" type="text" maxlength="40" value="${esc(this.studentName)}" placeholder="Enter your name">
            </div>
            <div class="cbse-mock-field">
              <label for="cbseMockSchoolInput">School / Class</label>
              <input id="cbseMockSchoolInput" class="cbse-mock-input" type="text" maxlength="50" value="${esc(this.studentSchool)}" placeholder="e.g. KV / Class 10-A">
            </div>
          </div>
        </div>

        <div class="cbse-mock-panel">
          <div class="cbse-mock-panel-lbl">2. Choose Subject &amp; Portion</div>
          <div class="cbse-mock-seg" style="margin-bottom:8px;">
            <button type="button" class="cbse-mock-seg-btn ${this.subject === 'maths' ? 'active' : ''}" onclick="CbseMockTest.setSubject('maths')">📐 Mathematics (${mTotal} MCQs)</button>
            <button type="button" class="cbse-mock-seg-btn ${this.subject === 'science' ? 'active' : ''}" onclick="CbseMockTest.setSubject('science')">🔬 Science (${sTotal} MCQs)</button>
          </div>
          <div class="cbse-mock-seg" style="margin-bottom:8px;">
            <button type="button" class="cbse-mock-seg-btn ${this.scopeType === 'all' ? 'active' : ''}" onclick="CbseMockTest.setScopeType('all')">Full Subject</button>
            <button type="button" class="cbse-mock-seg-btn ${this.scopeType === 'unit' ? 'active' : ''}" onclick="CbseMockTest.setScopeType('unit')">By Unit</button>
            <button type="button" class="cbse-mock-seg-btn ${this.scopeType === 'chapter' ? 'active' : ''}" onclick="CbseMockTest.setScopeType('chapter')">Single Chapter</button>
          </div>
          ${this.scopeType === 'unit' ? `
            <select class="cbse-mock-select" onchange="CbseMockTest.setUnitValue(this.value)">${unitOptions}</select>
          ` : ''}
          ${this.scopeType === 'chapter' ? `
            <select class="cbse-mock-select" onchange="CbseMockTest.setChapterId(this.value)">${chOptions}</select>
          ` : ''}
          <div style="font-size:11.5px; color:var(--muted); margin-top:7px; font-weight:600;">
            Selected: <strong>${esc(meta.topicTitle)}</strong> • <strong>${pool.length}</strong> verified MCQs available
          </div>
        </div>

        <div class="cbse-mock-panel">
          <div class="cbse-mock-panel-lbl">3. Questions &amp; Mode</div>
          <div class="cbse-mock-seg" style="margin-bottom:10px;">
            <button type="button" class="cbse-mock-seg-btn ${this.countPref === 10 ? 'active' : ''}" onclick="CbseMockTest.setCountPref(10)">10 Qs</button>
            <button type="button" class="cbse-mock-seg-btn ${this.countPref === 15 ? 'active' : ''}" onclick="CbseMockTest.setCountPref(15)">15 Qs</button>
            <button type="button" class="cbse-mock-seg-btn ${this.countPref === 20 ? 'active' : ''}" onclick="CbseMockTest.setCountPref(20)">20 Qs</button>
            <button type="button" class="cbse-mock-seg-btn ${this.countPref === 'all' ? 'active' : ''}" onclick="CbseMockTest.setCountPref('all')">All (${pool.length})</button>
          </div>
          <div class="cbse-mock-mode-grid">
            <button type="button" class="cbse-mock-mode-card ${this.mode === 'competition' ? 'active' : ''}" onclick="CbseMockTest.setMode('competition')">
              <strong>⚡ Competition Mode</strong>
              <small>Live timer, +100/Q, streak bonus, up to +300 speed bonus, medal &amp; certificate</small>
            </button>
            <button type="button" class="cbse-mock-mode-card ${this.mode === 'practice' ? 'active' : ''}" onclick="CbseMockTest.setMode('practice')">
              <strong>📘 Practice Mode</strong>
              <small>Untimed with instant answer feedback &amp; step-by-step explanation</small>
            </button>
          </div>
        </div>

        <div class="cbse-mock-start-row">
          <button type="button" class="cbse-mock-btn primary" ${willAsk === 0 ? 'disabled' : ''} onclick="CbseMockTest.start()">
            🚀 Start ${this.mode === 'competition' ? 'Competition' : 'Practice'} (${willAsk} Qs)
          </button>
          <button type="button" class="cbse-mock-btn" onclick="CbseMockTest.renderLeaderboard(false)">
            🏆 Hall of Fame${leaderCount ? ` (${leaderCount})` : ''}
          </button>
        </div>
      `;
    },

    start() {
      this.syncProfileInputs();
      this.clearTimers();
      const meta = this.buildScopeMeta();
      const pool = this.getPool(this.subject, this.scopeType, this.unitValue, this.chapterId);
      if (!pool.length) return;
      const limit = this.countPref === 'all' ? pool.length : Math.min(this.countPref, pool.length);

      this.questions = this.shuffle(pool).slice(0, limit);
      this.activeScopeKey = meta.key;
      this.activeSubjLabel = meta.subjLabel;
      this.activeScopeShort = meta.shortLabel;
      this.activeTopicTitle = meta.topicTitle;
      this.activeIsFullChapter = meta.isFullChapter && limit === pool.length;
      this.activeChapterId = meta.chapterId;

      this.currentIdx = 0;
      this.userAnswers = new Array(limit).fill(null);
      this.score = 0;
      this.basePoints = 0;
      this.streak = 0;
      this.maxStreak = 0;
      this.streakPoints = 0;
      this.speedBonus = 0;
      this.speedTierName = '';
      this.totalPoints = 0;
      this.totalTimeElapsed = 0;
      this.lastResult = null;
      this.startMs = Date.now();
      touchActivity();

      if (this.mode === 'competition') {
        this.timerId = setInterval(() => {
          const elapsed = Math.floor((Date.now() - this.startMs) / 1000);
          const el = document.getElementById('cbseMockLiveTimer');
          if (el) el.textContent = `⏱ ${this.formatTime(elapsed)}`;
        }, 500);
      }

      this.renderQuestion();
    },

    renderQuestion() {
      const body = document.getElementById('cbseMockBody');
      if (!body) return;
      const total = this.questions.length;
      const q = this.questions[this.currentIdx];
      if (!q) { this.finish(); return; }
      const pickedObj = this.userAnswers[this.currentIdx];
      const isAnswered = !!pickedObj;
      const isAr = /assertion\s*\(a\)/i.test(q.q || '');
      const pct = Math.round(((this.currentIdx + (isAnswered ? 1 : 0)) / total) * 100);
      const elapsed = Math.floor((Date.now() - this.startMs) / 1000);

      this.updateHeader(
        this.mode === 'competition' ? '⚡ Competition Mode' : '📘 Practice Mode',
        `${this.activeSubjLabel} • ${this.activeScopeShort}`
      );

      body.innerHTML = `
        <div class="cbse-mock-topbar">
          <span class="cbse-mock-pill">Question ${this.currentIdx + 1} / ${total}</span>
          ${this.mode === 'competition' ? `
            <span class="cbse-mock-pill streak">🔥 ${this.basePoints + this.streakPoints} pts${this.streak >= 2 ? ` • ${this.streak}x` : ''}</span>
            <span class="cbse-mock-pill timer" id="cbseMockLiveTimer">⏱ ${this.formatTime(elapsed)}</span>
          ` : `
            <span class="cbse-mock-pill">Score: ${this.score} / ${total}</span>
          `}
        </div>
        <div class="cbse-mock-progress"><div class="cbse-mock-progress-fill" style="width:${pct}%"></div></div>

        <div class="cbse-mock-qcard">
          <div class="cbse-mock-qmeta">
            <span>Ch ${q.chNum}: ${esc(q.chTitle)}</span>
            ${isAr ? '<span class="q-tag std">Assertion–Reason</span>' : `<span>${esc(q.unit)}</span>`}
          </div>
          <div class="cbse-mock-qtext">${esc(q.q)}</div>
          <div class="cbse-mock-opts">
            ${q.options.map((opt, oi) => {
              let cls = 'cbse-mock-opt';
              if (isAnswered) {
                if (this.mode === 'practice') {
                  if (oi === q.ans) cls += ' correct';
                  else if (oi === pickedObj.selectedIdx) cls += ' wrong';
                } else {
                  if (oi === pickedObj.selectedIdx) cls += pickedObj.isCorrect ? ' correct' : ' wrong';
                }
              }
              return `
                <button type="button" class="${cls}" ${isAnswered ? 'disabled' : ''} onclick="CbseMockTest.answer(${oi})">
                  <span class="opt-letter">${String.fromCharCode(65 + oi)}</span>
                  <span>${esc(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${(isAnswered && this.mode === 'practice') ? `
            <div class="cbse-mock-exp ${pickedObj.isCorrect ? 'ok' : 'bad'}">
              <strong>${pickedObj.isCorrect ? '✓ Correct!' : `✗ Correct Answer: ${String.fromCharCode(65 + q.ans)}`}</strong>
              ${q.exp ? ` — ${esc(q.exp)}` : ''}
            </div>
          ` : ''}
        </div>

        <div class="cbse-mock-nav-row">
          <button type="button" class="cbse-mock-btn" onclick="if(confirm('Exit current mock test?')) CbseMockTest.renderIntro();">← Setup</button>
          ${this.mode === 'practice' && isAnswered ? `
            <button type="button" class="cbse-mock-btn primary" onclick="CbseMockTest.next()">
              ${this.currentIdx < total - 1 ? 'Next Question →' : 'View Results 🏆'}
            </button>
          ` : `
            <span style="font-size:12px; color:var(--muted); font-weight:700;">
              ${this.mode === 'competition' ? 'Tap an option to lock & advance' : 'Choose the best option'}
            </span>
          `}
        </div>
      `;
    },

    openWeak(chId) {
      const ch = getChapter(chId);
      if (!ch) return;
      const prog = analyzeChapterProgress(ch);
      if (!prog.weakMcqs.length) return;
      this.clearTimers();
      this.subject = isScienceChapter(ch) ? 'science' : 'maths';
      this.scopeType = 'chapter';
      this.chapterId = ch.id;
      this.mode = 'practice';
      this.isOpen = true;
      const modal = document.getElementById('cbseMockModal');
      if (modal) modal.classList.add('open');

      const subjLabel = this.subject === 'science' ? 'Science (086)' : (state.track === 'basic' ? 'Mathematics Basic (241)' : 'Mathematics Std (041)');
      this.questions = prog.weakMcqs.map(it => ({
        chId: ch.id,
        qIdx: it.idx,
        chNum: ch.num,
        chTitle: ch.title,
        unit: String(ch.unit || '').split(':')[0],
        q: it.m.q,
        options: it.m.options.slice(),
        ans: it.m.ans,
        exp: it.m.exp || ''
      }));
      this.activeScopeKey = `${this.subject}_weak_${ch.id}`;
      this.activeSubjLabel = subjLabel;
      this.activeScopeShort = `Chapter ${ch.num} • Weak Areas`;
      this.activeTopicTitle = `${ch.title} (Weak Question Revision)`;
      this.activeIsFullChapter = false;
      this.activeChapterId = ch.id;
      this.currentIdx = 0;
      this.userAnswers = new Array(this.questions.length).fill(null);
      this.score = 0;
      this.basePoints = 0;
      this.streak = 0;
      this.maxStreak = 0;
      this.streakPoints = 0;
      this.speedBonus = 0;
      this.speedTierName = '';
      this.totalPoints = 0;
      this.totalTimeElapsed = 0;
      this.lastResult = null;
      this.startMs = Date.now();
      touchActivity();
      this.renderQuestion();
    },

    answer(optIdx) {
      if (this.userAnswers[this.currentIdx]) return;
      const q = this.questions[this.currentIdx];
      if (!q) return;
      const isCorrect = optIdx === q.ans;
      this.userAnswers[this.currentIdx] = { selectedIdx: optIdx, isCorrect };
      if (q.chId && q.qIdx !== undefined) {
        recordMcqAttempt(q.chId, q.qIdx, isCorrect);
      }

      if (isCorrect) {
        this.score++;
        this.basePoints += 100;
        this.streak++;
        if (this.streak > this.maxStreak) this.maxStreak = this.streak;
        if (this.mode === 'competition' && this.streak >= 2) {
          this.streakPoints += Math.min((this.streak - 1) * 20, 100);
        }
        this.playSound('correct');
      } else {
        this.streak = 0;
        this.playSound('wrong');
      }

      this.renderQuestion();
      if (this.mode === 'competition') {
        this.advanceId = setTimeout(() => {
          this.advanceId = null;
          this.next();
        }, 420);
      }
    },

    next() {
      if (this.currentIdx < this.questions.length - 1) {
        this.currentIdx++;
        this.renderQuestion();
      } else {
        this.finish(true);
      }
    },

    finish(isFresh) {
      this.clearTimers();
      if (isFresh && !this.lastResult) {
        this.totalTimeElapsed = Math.max(1, Math.round((Date.now() - this.startMs) / 1000));
        const totalQ = this.questions.length;
        const accuracy = totalQ > 0 ? Math.round((this.score / totalQ) * 100) : 0;
        const avgTimePerQ = totalQ > 0 ? (this.totalTimeElapsed / totalQ) : 0;
        const timeStr = this.formatTime(this.totalTimeElapsed);
        const todayDate = new Date().toLocaleDateString('en-GB');

        let speedBonus = 0;
        let speedTierName = 'Practice Mode (Untimed)';
        let speedBadgeColor = '#64748b';
        if (this.mode === 'competition' && accuracy >= 50) {
          if (avgTimePerQ <= 8) { speedBonus = 300; speedTierName = '⚡ Lightning Speed (+300 pts)'; speedBadgeColor = '#7c3aed'; }
          else if (avgTimePerQ <= 14) { speedBonus = 200; speedTierName = '🚀 High Speed (+200 pts)'; speedBadgeColor = '#2563eb'; }
          else if (avgTimePerQ <= 22) { speedBonus = 100; speedTierName = '✨ Good Speed (+100 pts)'; speedBadgeColor = '#16a34a'; }
          else if (avgTimePerQ <= 35) { speedBonus = 50; speedTierName = '👍 Steady Pace (+50 pts)'; speedBadgeColor = '#d97706'; }
          else { speedBonus = 20; speedTierName = '⏱️ Completion Bonus (+20 pts)'; speedBadgeColor = '#475569'; }
        } else if (this.mode === 'competition') {
          speedTierName = 'Accuracy below 50% (Need ≥50% for Speed Bonus)';
        }

        this.speedBonus = speedBonus;
        this.speedTierName = speedTierName;
        this.totalPoints = this.basePoints + this.streakPoints + speedBonus;

        let medalEmoji = '🌟';
        let medalTitle = 'Keep Practicing';
        if (accuracy >= 90) { medalEmoji = '🥇'; medalTitle = 'Gold Medal - Super Star (Rank 1)'; }
        else if (accuracy >= 75) { medalEmoji = '🥈'; medalTitle = 'Silver Medal - Champion (Rank 2)'; }
        else if (accuracy >= 50) { medalEmoji = '🥉'; medalTitle = 'Bronze Medal - Achiever'; }

        const hash = this.generateHash(this.score, this.totalPoints, this.totalTimeElapsed, speedBonus);
        this.lastResult = { totalQ, accuracy, avgTimePerQ, timeStr, todayDate, speedBonus, speedTierName, speedBadgeColor, medalEmoji, medalTitle, hash };

        // Save to per-scope leaderboard (Competition mode)
        if (this.mode === 'competition') {
          const lKey = STORE.MOCK_LEADER_PREFIX + this.activeScopeKey;
          const recs = loadJSON(lKey, []);
          recs.push({
            name: this.studentName || 'Student',
            school: this.studentSchool || 'CBSE Class 10',
            score: this.score,
            total: totalQ,
            points: this.totalPoints,
            speedBonus,
            accuracy,
            timeStr,
            timeSeconds: this.totalTimeElapsed,
            date: todayDate,
            medal: medalEmoji
          });
          recs.sort((a, b) => (b.points - a.points) || (a.timeSeconds - b.timeSeconds));
          saveJSON(lKey, recs.slice(0, 10));
        }

        // Record attempt in chapter/mock history (both Competition & Practice modes)
        recordMockHistoryEntry({
          scopeKey: this.activeScopeKey,
          subject: this.subject,
          chapterId: this.activeChapterId || '',
          scopeShort: this.activeScopeShort,
          topicTitle: this.activeTopicTitle,
          mode: this.mode,
          score: this.score,
          total: totalQ,
          accuracy,
          points: this.totalPoints,
          timeStr,
          medal: medalEmoji,
          date: todayDate,
          ts: Date.now()
        });

        // Sync chapter best score if full chapter test was taken
        if (this.activeIsFullChapter && this.activeChapterId) {
          const qs = loadJSON(STORE.QUIZ, {});
          const prev = qs[this.activeChapterId] || { best: 0, total: totalQ };
          qs[this.activeChapterId] = { best: Math.max(prev.best, this.score), total: totalQ, last: this.score };
          saveJSON(STORE.QUIZ, qs);
        }
        if (state.view === 'chapter' && state.chapterTab === 'progress') {
          render();
        }
        this.playSound('win');
      }

      if (!this.lastResult) return;
      const r = this.lastResult;
      const body = document.getElementById('cbseMockBody');
      if (!body) return;
      this.updateHeader('🏆 Mock Test & Certificate', `${this.activeSubjLabel} • ${this.activeScopeShort}`);

      const studentDisplay = this.studentName || 'A student';
      const schoolDisplay = this.studentSchool || 'CBSE Class 10';
      const waText = encodeURIComponent(
        `🏆 *CBSE Class 10 Mock Test & Competition Result!*\n\n` +
        `👤 Student: ${studentDisplay}\n` +
        `🏫 School: ${schoolDisplay}\n` +
        `📘 Subject: ${this.activeSubjLabel} • ${this.activeScopeShort}\n` +
        `📖 Topic: ${this.activeTopicTitle}\n` +
        `🏅 Medal: ${r.medalEmoji} ${r.medalTitle}\n` +
        `✅ Score: ${this.score} / ${r.totalQ} (${r.accuracy}%)\n` +
        `⚡ Points: ${this.totalPoints} Points (Speed Bonus: +${r.speedBonus} pts)\n` +
        `⏱️ Total Time: ${r.timeStr} (Avg: ${r.avgTimePerQ.toFixed(1)}s / Q)\n\n` +
        `🔥 Can you beat my score? Accept the challenge and try now! 👇\n` +
        `📱 *Vunnal Mudiyum — CBSE Class 10 Digital Guide App*\n` +
        `👉 ${CBSE_APP_URL}`
      );

      const teacherWaText = encodeURIComponent(
        `Hello Teacher,\n\n` +
        `Student Name: ${this.studentName || '..................'}\n` +
        `School / Class: ${schoolDisplay}\n` +
        `Subject: ${this.activeSubjLabel} - ${this.activeScopeShort}: ${this.activeTopicTitle}\n` +
        `Mock Test Score: ${this.score} / ${r.totalQ} (${r.accuracy}%)\n` +
        `Points: ${this.totalPoints} Points (Speed Bonus: +${r.speedBonus})\n` +
        `Total Time: ${r.timeStr}\n` +
        `Medal: ${r.medalEmoji} ${r.medalTitle}\n` +
        `Date: ${r.todayDate}\n` +
        `Verification Code: ${r.hash}\n\n` +
        `(Verified via Vunnal Mudiyum — CBSE Class 10 App)`
      );

      body.innerHTML = `
        <div class="cbse-mock-no-print" style="text-align:center; padding:4px 0 12px;">
          <div style="font-size:48px; line-height:1.1;">${r.medalEmoji}</div>
          <h3 style="font-size:20px; font-weight:800; margin:4px 0 2px; color:var(--text);">${esc(r.medalTitle)}</h3>
          <div style="font-size:12.5px; color:var(--muted); font-weight:600;">${esc(this.activeSubjLabel)} • ${esc(this.activeScopeShort)}</div>
        </div>

        <div class="cbse-mock-stats cbse-mock-no-print">
          <div class="cbse-mock-stat">
            <div class="lbl">Accuracy</div>
            <div class="val">${this.score}/${r.totalQ}</div>
            <div class="sub">${r.accuracy}%</div>
          </div>
          <div class="cbse-mock-stat">
            <div class="lbl">Total Time</div>
            <div class="val">${esc(r.timeStr)}</div>
            <div class="sub" style="color:var(--muted);">${r.avgTimePerQ.toFixed(1)}s / Q</div>
          </div>
          <div class="cbse-mock-stat green">
            <div class="lbl">Speed Bonus</div>
            <div class="val">+${r.speedBonus}</div>
            <div class="sub">${esc(r.speedTierName.split('(')[0].trim())}</div>
          </div>
          <div class="cbse-mock-stat amber">
            <div class="lbl">Total Points</div>
            <div class="val">${this.totalPoints}</div>
            <div class="sub">${this.maxStreak >= 2 ? `🔥 ${this.maxStreak}x Streak` : 'Points'}</div>
          </div>
        </div>

        ${this.mode === 'competition' ? `
          <div class="cbse-mock-panel cbse-mock-no-print" style="margin-bottom:10px;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
              <strong style="font-size:12.5px;">⚡ Timing Verification &amp; Points Breakdown</strong>
              <span style="background:${r.speedBadgeColor};color:#fff;font-size:11px;font-weight:800;padding:2px 9px;border-radius:999px;">${esc(r.speedTierName)}</span>
            </div>
            <div style="margin-top:6px;font-size:12px;color:var(--muted);display:flex;flex-wrap:wrap;gap:12px;">
              <span>• Base: <strong>${this.basePoints} pts</strong></span>
              <span>• Streak Bonus: <strong>+${this.streakPoints} pts</strong></span>
              <span>• Speed Bonus: <strong>+${r.speedBonus} pts</strong></span>
              <span style="color:#b45309;font-weight:800;">= ${this.totalPoints} pts</span>
            </div>
          </div>
        ` : ''}

        <div id="cbseMockCertArea" class="cbse-mock-cert">
          <div class="seal">${r.medalEmoji}</div>
          <div class="eyebrow">CBSE Class 10 • NCERT • Vunnal Mudiyum</div>
          <h4>CERTIFICATE OF ACHIEVEMENT</h4>
          <p style="margin-bottom:4px;">This is to certify that Class 10 student</p>
          <div class="stu-name">${esc(this.studentName || 'Student Name')}</div>
          <div class="stu-school">${esc(schoolDisplay)}</div>
          <p>
            has successfully completed the <strong>${esc(this.activeSubjLabel)} — ${esc(this.activeScopeShort)}: ${esc(this.activeTopicTitle)}</strong>
            mock test and scored <strong style="color:#b45309;">${this.score}/${r.totalQ} (${this.totalPoints} Points)</strong>,
            earning <strong style="color:#b45309;">${esc(r.medalTitle)}</strong>.
            ${r.speedBonus > 0 ? `<br><span style="color:#15803d;font-weight:800;font-size:12px;">⏱ Time Verified: ${esc(r.timeStr)} (${esc(r.speedTierName)})</span>` : ''}
          </p>
          <div class="meta">
            <span>📅 Date: <strong>${esc(r.todayDate)}</strong></span>
            <span>🔐 Code: <strong class="hash">${esc(r.hash)}</strong></span>
            <span>🛡️ Vunnal Mudiyum Learn Easily</span>
          </div>
        </div>

        <div class="cbse-mock-actions">
          <a href="https://api.whatsapp.com/send?text=${waText}" target="_blank" rel="noopener noreferrer" class="cbse-mock-btn wa">
            📲 Challenge Friends on WhatsApp
          </a>
          <div class="cbse-mock-action-grid2">
            <button type="button" class="cbse-mock-btn blue" onclick="CbseMockTest.printCert()">🖨️ Print / Save Certificate</button>
            <a href="https://api.whatsapp.com/send?text=${teacherWaText}" target="_blank" rel="noopener noreferrer" class="cbse-mock-btn teal">👨‍🏫 Send Score to Teacher</a>
          </div>
          <div class="cbse-mock-action-grid3">
            <button type="button" class="cbse-mock-btn" onclick="CbseMockTest.renderReview()">📑 Review Answers</button>
            <button type="button" class="cbse-mock-btn" onclick="CbseMockTest.renderLeaderboard(true)">🏆 Hall of Fame</button>
            <button type="button" class="cbse-mock-btn soft-amber" onclick="CbseMockTest.start()">🔄 Retake Test</button>
          </div>
          <button type="button" class="cbse-mock-btn" onclick="CbseMockTest.renderIntro()">← Change Subject / Chapter</button>
        </div>
      `;
    },

    printCert() {
      document.body.classList.add('cbse-printing-cert');
      const cleanup = () => {
        document.body.classList.remove('cbse-printing-cert');
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);
      setTimeout(() => window.print(), 60);
      setTimeout(cleanup, 4000);
    },

    renderReview() {
      const body = document.getElementById('cbseMockBody');
      if (!body) return;
      this.updateHeader('📑 Review All Answers', `${this.activeSubjLabel} • ${this.activeScopeShort}`);

      body.innerHTML = `
        <div class="cbse-mock-topbar">
          <strong style="font-size:14px;">${this.score} / ${this.questions.length} Correct</strong>
          <button type="button" class="cbse-mock-btn" style="padding:6px 12px;font-size:12px;" onclick="CbseMockTest.finish(false)">← Back to Certificate</button>
        </div>
        ${this.questions.map((q, qi) => {
          const ua = this.userAnswers[qi] || { selectedIdx: -1, isCorrect: false };
          return `
            <div class="cbse-mock-review-card ${ua.isCorrect ? 'ok' : 'bad'}">
              <div style="display:flex;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:800;margin-bottom:6px;color:${ua.isCorrect ? '#16a34a' : '#dc2626'};">
                <span>${ua.isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
                <span style="color:var(--muted);">Q${qi + 1} • Ch ${q.chNum}: ${esc(q.chTitle)}</span>
              </div>
              <div style="font-size:13.5px;font-weight:700;color:var(--text);line-height:1.45;margin-bottom:6px;">${esc(q.q)}</div>
              ${q.options.map((opt, oi) => {
                let cls = 'cbse-mock-review-opt';
                let tag = '';
                if (oi === q.ans) { cls += ' right'; tag = '✓ Answer'; }
                else if (oi === ua.selectedIdx && !ua.isCorrect) { cls += ' picked-wrong'; tag = 'Your pick'; }
                return `<div class="${cls}"><span>${String.fromCharCode(65 + oi)}) ${esc(opt)}</span>${tag ? `<span style="white-space:nowrap;font-size:11px;">${tag}</span>` : ''}</div>`;
              }).join('')}
              ${q.exp ? `<div style="margin-top:8px;font-size:12.5px;color:var(--muted);line-height:1.45;"><strong style="color:var(--primary);">Explanation:</strong> ${esc(q.exp)}</div>` : ''}
            </div>
          `;
        }).join('')}
        <div style="text-align:center;margin-top:12px;">
          <button type="button" class="cbse-mock-btn primary" onclick="CbseMockTest.finish(false)">← Back to Certificate</button>
        </div>
      `;
    },

    renderLeaderboard(useActive) {
      const body = document.getElementById('cbseMockBody');
      if (!body) return;
      const meta = this.buildScopeMeta();
      const fromResult = !!(useActive && this.lastResult && this.activeScopeKey);
      const key = fromResult ? this.activeScopeKey : meta.key;
      const title = fromResult ? this.activeTopicTitle : meta.topicTitle;
      const subLabel = fromResult ? `${this.activeSubjLabel} • ${this.activeScopeShort}` : `${meta.subjLabel} • ${meta.shortLabel}`;
      const recs = loadJSON(STORE.MOCK_LEADER_PREFIX + key, []);
      this.updateHeader('🏆 Hall of Fame (Top 10)', subLabel);

      body.innerHTML = `
        <div class="cbse-mock-topbar">
          <div>
            <strong style="font-size:14px;">${esc(title)}</strong>
          </div>
          <button type="button" class="cbse-mock-btn" style="padding:6px 12px;font-size:12px;" onclick="${fromResult ? 'CbseMockTest.finish(false)' : 'CbseMockTest.renderIntro()'}">← Back</button>
        </div>
        ${recs.length === 0 ? `
          <div class="cbse-mock-panel" style="text-align:center;padding:28px 16px;">
            <div style="font-size:38px;margin-bottom:6px;">🌟</div>
            <div style="font-weight:800;font-size:14.5px;">No competition attempts yet.</div>
            <div style="font-size:12.5px;color:var(--muted);margin-top:4px;">Complete a Competition Mode mock test to claim Rank 1!</div>
          </div>
        ` : recs.map((rec, i) => {
          const rank = i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : String(i + 1)));
          return `
            <div class="cbse-mock-leader-row ${i === 0 ? 'top' : ''}">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <span style="font-size:${i < 3 ? '22px' : '15px'};font-weight:800;min-width:26px;text-align:center;">${rank}</span>
                <div style="min-width:0;">
                  <div style="font-weight:800;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(rec.name)}</div>
                  <div style="font-size:11.5px;opacity:0.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(rec.school)} • ${esc(rec.date)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;">
                <div style="font-weight:800;font-size:14px;color:#b45309;">${rec.points} pts</div>
                <div style="font-size:11px;opacity:0.8;font-weight:700;">${rec.score}/${rec.total} (${esc(rec.timeStr)})</div>
              </div>
            </div>
          `;
        }).join('')}
        <div style="text-align:center;margin-top:12px;">
          <button type="button" class="cbse-mock-btn primary" onclick="CbseMockTest.start()">🚀 Start Competition</button>
        </div>
      `;
    }
  };

  window.CbseMockTest = CbseMockTest;
  window.cbseOpenMockTest = function (subject, chapterId) { CbseMockTest.open(subject, chapterId); };
  window.cbseCloseMockModal = function () { CbseMockTest.close(); };
  window.cbseMockToggleSound = function () { CbseMockTest.toggleSound(); };

  // Auto-fallback for slide / diagram images if uploaded to root or images/ flat folder
  window.addEventListener('error', function (e) {
    const im = e && e.target;
    if (!im || im.tagName !== 'IMG') return;
    const src = im.getAttribute('src') || '';
    if (!src || src.startsWith('data:')) return;
    const step = Number(im.dataset.fbStep || '0');
    const file = src.split('?')[0].split('/').pop();
    if (!file) return;
    if (step === 0 && src.indexOf('cbse_') !== -1) {
      im.dataset.fbStep = '1';
      im.src = file;
    } else if (step <= 1 && src.indexOf('images/') !== -1) {
      im.dataset.fbStep = '2';
      im.src = file;
    } else if (step <= 2 && src.indexOf('images/') === -1) {
      im.dataset.fbStep = '3';
      im.src = 'images/' + file;
    }
  }, true);

  // Export helpers for AI module & automated testing
  window.CBSE10_TTS_FORMAT = formatMathForSpeech;
  window.CBSE10_FIND_QUESTION = findQuestion;
  window.CBSE10_SPEAK_TEXT = speakText;
  window.CBSE10_STOP_SPEECH = stopSpeech;
})();
