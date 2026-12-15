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
    TRACK: 'vm_cbse10_track_v1'
  };

  try { localStorage.setItem('vm_board', 'cbse10'); } catch (e) {}

  const state = {
    view: 'home', // home | maths | science | chapter | blueprint | formulas | bookmarks | preview
    unitFilter: 'all',
    chapterId: null,
    chapterTab: 'concepts', // concepts | qa | quiz
    partFilter: 'all', // all | 1m | 2m | 3m | 4m | 5m | hots
    blueprintSubject: 'maths', // maths | science
    formulaSubject: 'maths', // maths | science
    previewSubjectId: null,
    search: '',
    openSolIds: {},
    openPracIds: {},
    quizAnswers: {}, // { chId: { qIdx: optIdx } }
    playingId: null,
    track: loadRaw(STORE.TRACK, 'standard'), // standard (041) | basic (241)
    bb: { open: false, steps: [], idx: 0, playing: false, title: '' }
  };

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
    for (const ch of getAllChapters()) {
      const q = (ch.questions || []).find(item => item.id === qId);
      if (q) return { chapter: ch, question: q };
    }
    return null;
  }

  /* --------------------------------------------------------------------------
     TTS Speech Cleaner (English — Fixed hyphen-as-minus & rich math reading)
     -------------------------------------------------------------------------- */
  function formatMathForSpeech(rawHtml) {
    if (!rawHtml) return '';
    let text = String(rawHtml)
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<span\s+class=["']frac["']>\s*<span\s+class=["']num["']>([\s\S]*?)<\/span>\s*<span\s+class=["']den["']>([\s\S]*?)<\/span>\s*<\/span>/gi, ' $1 by $2 ')
      .replace(/<\/td>\s*<td[^>]*>/gi, ', ')
      .replace(/<\/th>\s*<th[^>]*>/gi, ', ')
      .replace(/<\/tr>/gi, '. ')
      .replace(/<br\s*\/?>/gi, '. ')
      .replace(/<\/(p|div|li|h1|h2|h3|h4|table)>/gi, '. ')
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

    // Superscripts & subscripts
    const subMap = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', 'ᵢ': 'i', '₋': ' minus ' };
    text = text.replace(/[₀-₉ₙᵢ₋]+/g, m => ' ' + m.split('').map(c => subMap[c] || c).join('') + ' ');
    text = text.replace(/²/g, ' squared ').replace(/³/g, ' cubed ').replace(/ⁿ/g, ' to the power of n ');
    text = text.replace(/⁴/g, ' to the power of 4 ').replace(/⁵/g, ' to the power of 5 ');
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

    // Function notation (before squared/minus expansion so p(x² + x) stays multiplication)
    text = text.replace(/(^|[^a-zA-Z0-9_])([fghqP])\s*\(([^()]{1,28})\)/g, '$1$2 of $3');
    text = text.replace(/(^|[^a-zA-Z0-9_])p\s*\(\s*([-\u2212]?\s*[a-zA-Z0-9]+(?:\s*\/\s*\d+)?)\s*\)/g, '$1p of $2');

    // Fractions like 22/7, 1/2 (skip dates)
    text = text.replace(/(\d+)\s*\/\s*(\d+)/g, ' $1 by $2 ');
    text = text.replace(/\b([a-zA-Z])\s*\/\s*([a-zA-Z])\b/g, ' $1 by $2 ');

    // Ordered pairs like (-5, 7)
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
    text = text.replace(/(\d+)\.(\d+)/g, '$1 point $2');
    // Prevent Android/Google TTS from expanding "No." (word, not before digits) to "number" and smooth Ezhil
    text = text.replace(/\bEzhil\b/gi, 'Elil')
      .replace(/\bNo\.+(?!\s*\d)/gi, 'no,')
      .replace(/\bno,\s*\.+/gi, 'no,');
    text = text.replace(/\s*\.\s*/g, '. ').replace(/\.{2,}/g, '. ').replace(/\s*,\s*/g, ', ').replace(/[\.,:;\s\-]+$/, '').replace(/\s+/g, ' ').trim();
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

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    state.playingId = null;
    document.querySelectorAll('.act-btn.listen.playing').forEach(b => {
      b.classList.remove('playing');
      b.innerHTML = '🔊 Listen';
    });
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
    u.pitch = 1.0;
    const v = pickEnglishVoice();
    if (v) u.voice = v;
    u.onend = () => { if (opts && opts.onDone) opts.onDone(); };
    u.onerror = () => { if (opts && opts.onDone) opts.onDone(); };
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
     In-App YouTube Video Solution Modal
     -------------------------------------------------------------------------- */
  window.openCbseVideo = function (qId) {
    stopSpeech();
    const found = findQuestion(qId);
    if (!found || !found.question.videoUrl) return;
    const url = found.question.videoUrl;
    const modal = document.getElementById('cbseVideoModal');
    const wrap = document.getElementById('cbseVideoFrameWrap');
    const titleEl = document.getElementById('cbseVideoTitle');
    const extEl = document.getElementById('cbseVideoExtLink');
    if (!modal || !wrap) return;
    const plainQ = String(found.question.q || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (titleEl) titleEl.textContent = `Video Solution — ${plainQ.slice(0, 72)}`;
    if (extEl) extEl.href = url;
    const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
    if (m && m[1]) {
      wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&controls=1&playsinline=1" title="Video Solution" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe>`;
    } else {
      wrap.innerHTML = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#e2e8f0;font-size:14px;padding:16px;text-align:center;">Tap <strong>Open on YouTube</strong> below to watch this video solution.</div>`;
    }
    modal.classList.add('open');
  };

  window.closeCbseVideo = function () {
    const modal = document.getElementById('cbseVideoModal');
    const wrap = document.getElementById('cbseVideoFrameWrap');
    if (wrap) wrap.innerHTML = '';
    if (modal) modal.classList.remove('open');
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
        q.steps.map((st, idx) => ({
          badge: `Step ${idx + 1}: ${st.badge}`,
          html: st.html,
          note: st.note || '',
          speech: st.speech || '',
          kind: 'step'
        }))
      );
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
    state.bb = { open: true, steps, idx: 0, playing: false, title: `${ch.title} • ${q.type}` };
    touchActivity();
    renderBlackboard();
    document.getElementById('bbModal').classList.add('open');
  };

  window.closeBlackboard = function () {
    state.bb.open = false;
    state.bb.playing = false;
    stopSpeech();
    document.getElementById('bbModal').classList.remove('open');
  };

  window.bbGo = function (idx) {
    if (!state.bb.open) return;
    stopSpeech();
    state.bb.idx = Math.max(0, Math.min(state.bb.steps.length - 1, idx));
    renderBlackboard();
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
          setTimeout(() => bbSpeakCurrent(), 450);
        } else {
          state.bb.playing = false;
          renderBlackboard();
        }
      }
    });
  }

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
      const extraCls = st.kind === 'teacher' ? ' bb-teacher' : (st.kind === 'practice' ? ' bb-practice' : '');
      const activeStyle = i === state.bb.idx ? 'border-color:#fde047; box-shadow:0 0 18px rgba(253,224,71,0.2);' : 'border-color:rgba(255,255,255,0.28); opacity:0.86;';
      html += `
        <div class="bb-step-card${extraCls}" style="${activeStyle}">
          <div class="bb-badge">${esc(st.badge)}</div>
          <div class="bb-text">${st.html}</div>
          ${st.note ? `<div class="bb-narration"><span class="bb-narration-lbl">Teacher Voice Narration</span>${esc(st.note)}</div>` : ''}
        </div>
      `;
    }
    bodyEl.innerHTML = html;
    bodyEl.scrollTop = bodyEl.scrollHeight;

    dotsEl.innerHTML = state.bb.steps.map((st, i) => {
      const label = i === 0 ? 'Q' : (st.kind === 'teacher' ? '💡' : (st.kind === 'practice' ? '✏️' : String(i)));
      return `<button type="button" class="bb-dot ${i === state.bb.idx ? 'active' : ''}" onclick="bbGo(${i})">${label}</button>`;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     Navigation & State Actions
     -------------------------------------------------------------------------- */
  window.cbseGo = function (view, param) {
    stopSpeech();
    const prevView = state.view;
    state.view = view;
    if (view === 'maths' || view === 'science') {
      if (prevView !== view) state.unitFilter = 'all';
    } else if (view === 'chapter') {
      state.chapterId = param;
      state.chapterTab = 'concepts';
      state.partFilter = 'all';
      touchActivity();
    } else if (view === 'blueprint' && (param === 'maths' || param === 'science')) {
      state.blueprintSubject = param;
    } else if (view === 'formulas' && (param === 'maths' || param === 'science')) {
      state.formulaSubject = param;
    } else if (view === 'preview') {
      state.previewSubjectId = param;
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.cbseSetBlueprintSubject = function (subj) { state.blueprintSubject = subj; render(); };
  window.cbseSetFormulaSubject = function (subj) { state.formulaSubject = subj; render(); };

  window.cbseSetUnit = function (u) { state.unitFilter = u; render(); };
  window.cbseSetTab = function (t) { stopSpeech(); state.chapterTab = t; state.partFilter = 'all'; render(); };
  window.cbseSetPartFilter = function (p) { stopSpeech(); state.partFilter = p; render(); };
  window.cbseSearch = function (val) { state.search = val; render(); };

  window.cbseToggleSol = function (qId) {
    state.openSolIds[qId] = !state.openSolIds[qId];
    render();
  };

  window.cbseTogglePrac = function (qId) {
    state.openPracIds[qId] = !state.openPracIds[qId];
    render();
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

  window.cbseAnswerMcq = function (chId, qIdx, optIdx) {
    if (!state.quizAnswers[chId]) state.quizAnswers[chId] = {};
    if (state.quizAnswers[chId][qIdx] !== undefined) return;
    state.quizAnswers[chId][qIdx] = optIdx;
    touchActivity();

    const ch = getChapter(chId);
    if (ch && ch.mcqs) {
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
  };

  window.cbseResetQuiz = function (chId) {
    delete state.quizAnswers[chId];
    render();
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
    return `
      <div class="q-card">
        <div class="q-head">
          <div class="q-badges">
            ${showChLabel ? `<span class="q-tag">${isScienceChapter(ch) ? 'Sci' : 'Maths'} Ch ${ch.num}: ${esc(ch.title)}</span>` : ''}
            <span class="q-tag marks">${esc(q.type)}</span>
            ${isScienceChapter(ch) ? `<span class="q-tag" title="CBSE Class 10 Science (Code 086)">NCERT 086</span>` : (q.level === 'standard' ? `<span class="q-tag std" title="Higher Order Thinking Skills — key for Standard (041)">Standard / HOTS</span>` : `<span class="q-tag" title="Important for both Basic (241) and Standard (041)">Basic &amp; Standard</span>`)}
          </div>
          <div class="q-actions">
            ${q.videoUrl ? `<button type="button" class="act-btn video" onclick="openCbseVideo('${esc(q.id)}')" title="Watch Video Solution">🎬 Video</button>` : ''}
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
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderSearchResults() {
    const term = state.search.trim().toLowerCase();
    if (!term) return '';
    const chHits = [];
    const qHits = [];
    for (const ch of getAllChapters()) {
      if (ch.title.toLowerCase().includes(term) || ch.summary.toLowerCase().includes(term) || ch.formulas.some(f => (f.title + ' ' + f.expr).toLowerCase().includes(term))) {
        chHits.push(ch);
      }
      for (const q of ch.questions || []) {
        if ((q.q + ' ' + q.ans).toLowerCase().includes(term)) qHits.push({ ch, q });
      }
    }
    if (!chHits.length && !qHits.length) {
      return `<div class="panel"><p class="sec-sub">No matching CBSE Maths or Science chapters or questions for "<strong>${esc(state.search)}</strong>".</p></div>`;
    }
    let html = `<div class="sec-title"><span>Search Results</span><span class="sec-sub">${chHits.length} chapters, ${qHits.length} questions</span></div>`;
    if (chHits.length) {
      html += `<div class="chapter-grid" style="margin-bottom:14px;">${chHits.map(ch => renderChapterCard(ch)).join('')}</div>`;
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
    return `
      <div class="chapter-card ${isDone ? 'done' : ''}" onclick="cbseGo('chapter','${esc(ch.id)}')">
        <div class="ch-top">
          <span class="ch-num">Chapter ${ch.num}</span>
          <span class="ch-marks">${esc(ch.unit.split(':')[0])} • ${ch.unitMarks}M unit</span>
        </div>
        <div class="ch-title">${esc(ch.title)}</div>
        <div class="ch-summary">${esc(ch.summary)}</div>
        <div class="ch-meta">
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
        <p>Rationalised 2026–27 syllabus for <strong>Maths (14 Ch)</strong> &amp; <strong>Science (13 Ch)</strong> with step-by-step Teaching Mode, Voice Narration, Equations, Ask AI &amp; Quizzes.</p>
        <div class="stats-grid">
          <div class="stat-box"><div class="stat-val">${doneList.length}/${totalCh}</div><div class="stat-lbl">Chapters Done</div></div>
          <div class="stat-box"><div class="stat-val">${acc}</div><div class="stat-lbl">Quiz Best</div></div>
          <div class="stat-box"><div class="stat-val">${bookmarks.length}</div><div class="stat-lbl">Saved Qs</div></div>
          <div class="stat-box"><div class="stat-val">${getStreak()}d</div><div class="stat-lbl">Streak</div></div>
        </div>
      </div>

      <div class="search-wrap">
        <span class="search-ico">🔍</span>
        <input type="search" id="cbseSearchInput" class="search-input" value="${esc(state.search)}" placeholder="Search CBSE Maths & Science chapters, formulas, equations, questions..." oninput="cbseSearch(this.value)">
      </div>

      ${state.search.trim() ? renderSearchResults() : `
        <div class="quick-row">
          <button type="button" class="q-chip" onclick="cbseGo('maths')">📐 Maths (${mathsCh.length} Ch)</button>
          <button type="button" class="q-chip" onclick="cbseGo('science')">🔬 Science (${sciCh.length} Ch)</button>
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
            <p>${all.length} rationalised chapters • ${totalQs} solved board-style questions with Teaching Mode &amp; voice • ${totalMcqs} interactive MCQs.</p>
          </div>
          <button type="button" class="done-btn" onclick="cbseGo('blueprint')">📊 Marks Blueprint</button>
        </div>
      </div>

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
            <p>${all.length} rationalised chapters • ${totalQs} solved board-style questions with Teaching Mode, voice narration &amp; AI evaluation • ${totalMcqs} interactive MCQs.</p>
          </div>
          <button type="button" class="done-btn" onclick="cbseGo('blueprint','science')">📊 Marks Blueprint</button>
        </div>
      </div>

      ${sciMeta && sciMeta.removedNote ? `<div class="alert-box"><strong>✂️ Rationalised Topics (Excluded from Board Exam):</strong> ${esc(sciMeta.removedNote)}</div>` : ''}

      <div class="filter-row">
        ${units.map(u => `<button type="button" class="f-chip ${state.unitFilter === u ? 'active' : ''}" onclick="cbseSetUnit('${u}')">${u === 'all' ? 'All 13 Chapters' : u}</button>`).join('')}
      </div>

      <div class="chapter-grid">
        ${filtered.map(renderChapterCard).join('')}
      </div>
    `;
  }

  function renderChapter() {
    const ch = getChapter(state.chapterId);
    if (!ch) return renderMaths();
    const isSci = isScienceChapter(ch);
    const doneList = loadJSON(STORE.DONE, []);
    const isDone = doneList.includes(ch.id);
    const quizStore = loadJSON(STORE.QUIZ, {});
    const bestRec = quizStore[ch.id];

    let tabBody = '';
    if (state.chapterTab === 'concepts') {
      tabBody = `
        ${ch.deletedNote ? `<div class="alert-box"><strong>✂️ Exam Scope Note:</strong> ${esc(ch.deletedNote)}</div>` : ''}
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
    } else if (state.chapterTab === 'qa') {
      const allQs = (ch.questions || []);
      const bucketOf = (q) => {
        const pt = (q.part || '').toUpperCase();
        if (isSci) {
          if (pt.includes('PART E') || q.marks === 5) return '5m';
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
      const counts = { all: allQs.length, '1m': 0, '2m': 0, '3m': 0, '4m': 0, '5m': 0, hots: 0 };
      allQs.forEach(q => { counts[bucketOf(q)]++; });
      let qs = state.partFilter === 'all' ? allQs : allQs.filter(q => bucketOf(q) === state.partFilter);
      if (!isSci && state.track === 'basic') {
        qs = qs.slice().sort((a, b) => (a.level === 'both' ? -1 : 1) - (b.level === 'both' ? -1 : 1));
      }
      let lastPart = null;
      const useParts = (isSci || state.track !== 'basic') && qs.some(q => !!q.part);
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
        </div>
        <div class="info-box">Every answer includes: <strong>1. Step-by-Step Solution</strong> • <strong>2. Teacher Explanation</strong> • <strong>3. Practice Same-Type Question</strong>. Tap <strong>👨‍🏫 Teach</strong> for Blackboard mode, <strong>🔊 Listen</strong> for audio, <strong>🤖 Ask AI</strong> for doubts, or <strong>📝 Evaluate</strong> to check your written/photo answer.</div>
        ${renderedQs}
      `;
    } else {
      const ansMap = state.quizAnswers[ch.id] || {};
      const answeredCount = Object.keys(ansMap).length;
      let correctCount = 0;
      (ch.mcqs || []).forEach((m, i) => { if (ansMap[i] === m.ans) correctCount++; });
      tabBody = `
        <div class="quiz-summary">
          <div>
            <strong>Score: ${correctCount} / ${ch.mcqs.length}</strong>
            <span class="sec-sub"> • Answered: ${answeredCount}/${ch.mcqs.length}${bestRec ? ` • Best: ${bestRec.best}/${bestRec.total}` : ''}</span>
          </div>
          <button type="button" class="act-btn" onclick="cbseResetQuiz('${esc(ch.id)}')">🔄 Restart Quiz</button>
        </div>
        ${(ch.mcqs || []).map((m, idx) => {
          const picked = ansMap[idx];
          const isAnswered = picked !== undefined;
          return `
            <div class="mcq-card">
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
          <button type="button" class="done-btn ${isDone ? 'is-done' : ''}" onclick="cbseToggleDone('${esc(ch.id)}')">
            ${isDone ? '✓ Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      <div class="tabs">
        <button type="button" class="tab-btn ${state.chapterTab === 'concepts' ? 'active' : ''}" onclick="cbseSetTab('concepts')">${isSci ? '⚗️ Equations' : '📘 Formulas'} (${ch.formulas.length})</button>
        <button type="button" class="tab-btn ${state.chapterTab === 'qa' ? 'active' : ''}" onclick="cbseSetTab('qa')">📝 Q&amp;A (${(ch.questions || []).length})</button>
        <button type="button" class="tab-btn ${state.chapterTab === 'quiz' ? 'active' : ''}" onclick="cbseSetTab('quiz')">🎯 Quiz (${(ch.mcqs || []).length})</button>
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
    `;
  }

  function renderAllFormulas() {
    const isSci = state.formulaSubject === 'science';
    const chapters = isSci ? getScienceChapters() : getMathsChapters();
    return `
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
    `;
  }

  function renderBookmarks() {
    const ids = loadJSON(STORE.BOOKMARKS, []);
    const items = ids.map(id => findQuestion(id)).filter(Boolean);
    if (!items.length) {
      return `
        <div class="panel" style="text-align:center; padding:28px 16px;">
          <h3>⭐ No Saved Questions Yet</h3>
          <p class="sec-sub" style="margin:8px 0 14px;">Tap <strong>☆ Save</strong> on any CBSE Maths or Science question to revise it quickly here.</p>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="done-btn" onclick="cbseGo('maths')">Explore Maths →</button>
            <button type="button" class="done-btn" onclick="cbseGo('science')">Explore Science →</button>
          </div>
        </div>
      `;
    }
    return `
      <div class="sec-title"><span>⭐ Saved Questions</span><span class="sec-sub">${items.length} saved</span></div>
      ${items.map(it => renderQuestionCard(it.chapter, it.question, true)).join('')}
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
      if (state.bb.open) closeBlackboard();
      closeCbseVideo();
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

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js?v=20261215_v224')
        .then((reg) => {
          const target = navigator.serviceWorker.controller || reg.active;
          if (target) target.postMessage({ type: 'CACHE_BOARD', board: 'cbse10' });
          if (navigator.serviceWorker.ready) {
            navigator.serviceWorker.ready.then(r => {
              if (r.active) r.active.postMessage({ type: 'CACHE_BOARD', board: 'cbse10' });
            }).catch(() => {});
          }
        }).catch(() => {});
    });
  }

  render();
  // Export helpers for AI module & automated testing
  window.CBSE10_TTS_FORMAT = formatMathForSpeech;
  window.CBSE10_FIND_QUESTION = findQuestion;
  window.CBSE10_SPEAK_TEXT = speakText;
  window.CBSE10_STOP_SPEECH = stopSpeech;
})();
