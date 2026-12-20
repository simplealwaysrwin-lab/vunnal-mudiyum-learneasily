// ============================================================================
// Vunnal Mudiyum (உன்னால் முடியும்) - Maths Chapter Formulas Guide & Teaching Mode BB Upgrade
// Enriches Units 1-8 (Tamil & English Medium) with:
//   1. Rich Chapter Formulas ("Used In", "If Qn is like this", "How to Use", "Memory Tip", Visual SVGs)
//   2. Teaching Mode BB upgrades (Ch5 5M Q1 Gold Standard) for Ch 5-8 & Ch 1-4 Video Solution Sums
// ============================================================================
(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. SHARED TEACHING MODE BB BUILDERS (Zero Duplication, Bilingual EM + TM)
  // --------------------------------------------------------------------------
  function makeTeacherIntroStep(cfg) {
    return {
      stepNum: cfg.stepNum || 1,
      badge: cfg.badgeTa,
      badgeEn: cfg.badgeEn,
      chalkHtml: `
        <div style="background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:10px;">
          <div style="color:#fde047; font-weight:800; font-size:14px; margin-bottom:6px;">👩‍🏫 ஆசிரியர் விளக்கம் (Teaching Mode):</div>
          <div class="bb-line" style="font-size:14px; line-height:1.7;">${cfg.teacherTa}</div>
        </div>
        ${cfg.formulaTa ? `
          <div class="bb-box-yellow">
            <div class="bb-line" style="color:#fde047; font-weight:800;">📐 பயன்படுத்தும் சூத்திரம் / விதி:</div>
            <div class="bb-line" style="font-size:14.5px; margin-top:4px; font-weight:700;">${cfg.formulaTa}</div>
            ${cfg.whyTa ? `<div class="bb-line" style="margin-top:6px; color:#bbf7d0; font-size:13.5px;">💡 <b>ஏன் இந்த முறை?</b> ${cfg.whyTa}</div>` : ''}
          </div>
        ` : ''}
        ${cfg.svgHtml || ''}
      `,
      chalkHtmlEn: `
        <div style="background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:10px;">
          <div style="color:#fde047; font-weight:800; font-size:14px; margin-bottom:6px;">👩‍🏫 Teacher Explains (Teaching Mode):</div>
          <div class="bb-line" style="font-size:14px; line-height:1.7;">${cfg.teacherEn}</div>
        </div>
        ${cfg.formulaEn ? `
          <div class="bb-box-yellow">
            <div class="bb-line" style="color:#fde047; font-weight:800;">📐 Formula / Strategy Used:</div>
            <div class="bb-line" style="font-size:14.5px; margin-top:4px; font-weight:700;">${cfg.formulaEn}</div>
            ${cfg.whyEn ? `<div class="bb-line" style="margin-top:6px; color:#bbf7d0; font-size:13.5px;">💡 <b>Why this method?</b> ${cfg.whyEn}</div>` : ''}
          </div>
        ` : ''}
        ${cfg.svgHtmlEn || cfg.svgHtml || ''}
      `,
      audioScriptTa: cfg.audioTa,
      audioScriptEn: cfg.audioEn
    };
  }

  function makeCalcStep(cfg) {
    return {
      stepNum: cfg.stepNum,
      badge: cfg.badgeTa,
      badgeEn: cfg.badgeEn,
      chalkHtml: `
        ${cfg.teacherTa ? `
          <div style="background:rgba(14,165,233,0.14); border:1.5px solid #38bdf8; border-radius:10px; padding:10px 13px; margin-bottom:8px;">
            <div style="color:#fde047; font-weight:800; font-size:13.5px; margin-bottom:4px;">👩‍🏫 ஆசிரியர் விளக்கம்:</div>
            <div class="bb-line" style="font-size:13.5px; line-height:1.65;">${cfg.teacherTa}</div>
          </div>
        ` : ''}
        ${cfg.svgHtml || ''}
        <div class="${cfg.boxClass || 'bb-box-cyan'}">
          ${cfg.bodyTa}
        </div>
      `,
      chalkHtmlEn: `
        ${cfg.teacherEn ? `
          <div style="background:rgba(14,165,233,0.14); border:1.5px solid #38bdf8; border-radius:10px; padding:10px 13px; margin-bottom:8px;">
            <div style="color:#fde047; font-weight:800; font-size:13.5px; margin-bottom:4px;">👩‍🏫 Teacher Explains:</div>
            <div class="bb-line" style="font-size:13.5px; line-height:1.65;">${cfg.teacherEn}</div>
          </div>
        ` : ''}
        ${cfg.svgHtmlEn || cfg.svgHtml || ''}
        <div class="${cfg.boxClass || 'bb-box-cyan'}">
          ${cfg.bodyEn}
        </div>
      `,
      audioScriptTa: cfg.audioTa,
      audioScriptEn: cfg.audioEn
    };
  }

  function makeTipsStep(cfg) {
    const tipsTaHtml = (cfg.tipsTa || []).map((t, i) => `<div class="bb-line">${i + 1}️⃣ ${t}</div>`).join('');
    const tipsEnHtml = (cfg.tipsEn || []).map((t, i) => `<div class="bb-line">${i + 1}️⃣ ${t}</div>`).join('');
    return {
      stepNum: cfg.stepNum,
      badge: cfg.badgeTa || '🏆 பொதுத்தேர்வுக்கு நினைவில் கொள்ள வேண்டிய குறிப்புகள்',
      badgeEn: cfg.badgeEn || '🏆 Important Points for the Public Examination',
      chalkHtml: `
        <div class="bb-box-cyan">
          <div style="color:#fde047; font-weight:800; font-size:14px; margin-bottom:8px;">👩‍🏫 "அன்பு மாணவர்களே, பொதுத்தேர்வில் முழு மதிப்பெண் பெற இவற்றை நினைவில் கொள்ளுங்கள்:"</div>
          ${tipsTaHtml}
          <div class="bb-pill-magenta" onclick="event.stopPropagation(); if(window.blackboardPlayer) blackboardPlayer.goToStep(blackboardPlayer.currentQ.blackboard.steps.length - 1);" style="font-size:14.5px; margin-top:10px; cursor:pointer;">⭐ பயிற்சி வினாக்களைத் திறக்க இங்கே தட்டவும் ➔</div>
        </div>
      `,
      chalkHtmlEn: `
        <div class="bb-box-cyan">
          <div style="color:#fde047; font-weight:800; font-size:14px; margin-bottom:8px;">👩‍🏫 "Dear students, remember these key points to score full marks in the Public Exam:"</div>
          ${tipsEnHtml}
          <div class="bb-pill-magenta" onclick="event.stopPropagation(); if(window.blackboardPlayer) blackboardPlayer.goToStep(blackboardPlayer.currentQ.blackboard.steps.length - 1);" style="font-size:14.5px; margin-top:10px; cursor:pointer;">⭐ Tap here for Practice Check Questions ➔</div>
        </div>
      `,
      audioScriptTa: cfg.audioTa,
      audioScriptEn: cfg.audioEn
    };
  }

  function buildQuizHtml(quizList, isEm) {
    const header = isEm
      ? '📝 Check Your Understanding – Tap an option below to verify!'
      : '📝 உங்கள் புரிதலைச் சோதியுங்கள் – கீழே உள்ள சரியான விடையைத் தட்டவும்!';
    const cards = quizList.map((item, idx) => {
      const qTxt = isEm ? item.qEn : item.qTa;
      const opts = isEm ? item.optsEn : item.optsTa;
      const exp = isEm ? item.expEn : item.expTa;
      const btns = opts.map((o, oIdx) => {
        const right = oIdx === item.ans;
        return `<button type="button" class="bb-quiz-opt" ${right ? 'data-right="1"' : ''} onclick="checkBbPracticeAns(this, ${right}, event)" style="text-align:left; padding:7px 10px; border-radius:8px; border:1px solid rgba(148,163,184,0.35); background:rgba(255,255,255,0.08); color:#f8fafc; font-size:13px; font-weight:600; cursor:pointer;">${o}</button>`;
      }).join('');
      return `
        <div class="bb-quiz-q" style="background:rgba(15,23,42,0.55); border:1px solid #334155; border-radius:10px; padding:10px 12px; margin-bottom:10px; text-align:left;">
          <div style="font-size:13.5px; font-weight:700; color:#f8fafc; margin-bottom:8px; line-height:1.45;">${idx + 1}. ${qTxt}</div>
          <div style="display:flex; flex-direction:column; gap:6px;">${btns}</div>
          <div class="bb-quiz-exp" style="display:none; margin-top:8px; padding:7px 10px; background:rgba(22,163,74,0.22); border-left:3px solid #4ade80; border-radius:6px; font-size:12.5px; color:#bbf7d0; line-height:1.45;">✅ ${exp}</div>
        </div>
      `;
    }).join('');
    return `
      <div style="background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:10px 12px; margin-bottom:10px;">
        <div style="color:#fde047; font-weight:800; font-size:13.5px;">${header}</div>
      </div>
      ${cards}
    `;
  }

  function makeQuizStep(cfg) {
    return {
      stepNum: cfg.stepNum,
      badge: cfg.badgeTa || `📝 படி ${cfg.stepNum}: பயிற்சித் தேர்வு – ${cfg.quiz.length} வினாக்கள்`,
      badgeEn: cfg.badgeEn || `📝 Step ${cfg.stepNum}: Practice Test – ${cfg.quiz.length} Questions`,
      chalkHtml: buildQuizHtml(cfg.quiz, false),
      chalkHtmlEn: buildQuizHtml(cfg.quiz, true),
      audioScriptTa: cfg.audioTa || `படி ${cfg.stepNum}: மாணவர் பயிற்சித் தேர்வு. திரையில் உள்ள ${cfg.quiz.length} வினாக்களுக்கும் தட்டி விடையளியுங்கள்!`,
      audioScriptEn: cfg.audioEn || `Step ${cfg.stepNum}: Quick practice test. Tap the correct option for each of the ${cfg.quiz.length} questions on the board to check your understanding!`
    };
  }

  function findQuestion(unitObj, qId) {
    if (!unitObj || !Array.isArray(unitObj.subSections)) return null;
    for (const sec of unitObj.subSections) {
      if (!Array.isArray(sec.questions)) continue;
      const found = sec.questions.find(q => q.id === qId);
      if (found) return found;
    }
    return null;
  }

  function attachPairBB(unitEm, unitTm, suffix, bbObj) {
    const qEm = findQuestion(unitEm, 'm_em_' + suffix);
    const qTm = findQuestion(unitTm, 'm_tm_' + suffix);
    [qEm, qTm].forEach(q => {
      if (!q) return;
      const prev = q.blackboard || q.chalkboard || {};
      if (q.chalkboard) delete q.chalkboard;
      const merged = Object.assign({}, bbObj);
      if (!merged.fullBoardImg && prev.fullBoardImg) merged.fullBoardImg = prev.fullBoardImg;
      if (!merged.fullBoardImages && prev.fullBoardImages) merged.fullBoardImages = prev.fullBoardImages;
      q.blackboard = merged;
    });
  }

  function upgradeExistingVideoBB(unitEm, unitTm, suffix, cfg) {
    const targets = [findQuestion(unitEm, 'm_em_' + suffix), findQuestion(unitTm, 'm_tm_' + suffix)].filter(Boolean);
    targets.forEach((q, idx) => {
      const isEmQ = idx === 0;
      if (q.chalkboard && !q.blackboard) {
        q.blackboard = q.chalkboard;
        delete q.chalkboard;
      }
      if (!q.blackboard || !Array.isArray(q.blackboard.steps)) return;
      const steps = q.blackboard.steps;

      // Ensure every existing step has both chalkHtml and chalkHtmlEn + audio scripts
      steps.forEach(s => {
        if (!s.chalkHtml && s.html) s.chalkHtml = s.html;
        if (!s.chalkHtmlEn) s.chalkHtmlEn = s.chalkHtml || s.html || '';
        if (!s.badgeEn) s.badgeEn = s.badge || '';
        if (!s.audioScriptEn) s.audioScriptEn = s.audioScriptTa || '';
        if (!s.audioScriptTa) s.audioScriptTa = s.audioScriptEn || '';
      });

      // Prepend Teacher Strategy & Formula Intro if not already present
      const hasTeacher = steps.some(s => (s.chalkHtml || '').includes('👩‍🏫') || (s.chalkHtmlEn || '').includes('👩‍🏫'));
      if (!hasTeacher && cfg.intro) {
        const intro = makeTeacherIntroStep(Object.assign({ stepNum: 1 }, cfg.intro));
        steps.unshift(intro);
      }

      // Append Tips & Practice Quiz if not already present
      const hasQuiz = steps.some(s => (s.chalkHtml || '').includes('bb-quiz-q') || (s.chalkHtmlEn || '').includes('bb-quiz-q'));
      if (!hasQuiz) {
        if (cfg.tips) {
          steps.push(makeTipsStep(Object.assign({ stepNum: steps.length + 1 }, cfg.tips)));
        }
        if (cfg.quiz && cfg.quiz.length > 0) {
          steps.push(makeQuizStep({ stepNum: steps.length + 1, quiz: cfg.quiz }));
        }
      }

      // Renumber steps cleanly (skip any 'Q' step if present)
      let n = 1;
      steps.forEach(s => {
        if (s.isQuestion || s.stepNum === 'Q') return;
        s.stepNum = n++;
      });
      if (isEmQ && cfg.engTitle && !q.blackboard.engTitle) {
        q.blackboard.engTitle = cfg.engTitle;
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. VISUAL SVGs FOR FORMULA DECISION GUIDES & TEACHING MODE BB
  // --------------------------------------------------------------------------
  const SVG_GEO_SCALE_DECISION = `
    <svg width="340" height="175" viewBox="0 0 340 175" style="max-width:100%; height:auto; border-radius:8px;">
      <rect x="4" y="6" width="162" height="163" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
      <text x="85" y="23" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">Scale &lt; 1 (e.g. 3/5) → INSIDE</text>
      <polygon points="85,38 28,128 142,128" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <polygon points="62,74 28,128 96,128" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="4,2"/>
      <text x="85" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">P</text>
      <text x="20" y="138" font-size="10" font-weight="800" fill="#1e40af">Q</text>
      <text x="145" y="138" font-size="10" font-weight="800" fill="#1e40af">R</text>
      <text x="48" y="72" font-size="10" font-weight="800" fill="#15803d">P'</text>
      <text x="93" y="140" font-size="10" font-weight="800" fill="#15803d">R'</text>
      <text x="85" y="159" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Join 5→R, parallel from 3</text>

      <rect x="174" y="6" width="162" height="163" rx="8" fill="#fff7ed" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="255" y="23" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">Scale &gt; 1 (e.g. 7/4) → OUTSIDE</text>
      <polygon points="255,38 190,128 320,128" fill="rgba(245,158,11,0.16)" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="4,2"/>
      <polygon points="227,76 190,128 265,128" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="225" y="72" font-size="10" font-weight="800" fill="#1e40af">A</text>
      <text x="182" y="138" font-size="10" font-weight="800" fill="#1e40af">B</text>
      <text x="262" y="140" font-size="10" font-weight="800" fill="#1e40af">C</text>
      <text x="255" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#c2410c">A'</text>
      <text x="322" y="138" font-size="10" font-weight="800" fill="#c2410c">C'</text>
      <text x="255" y="159" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">Extend sides, join 4→C, parallel 7</text>
    </svg>
  `;

  const SVG_GEO_TANGENT_DECISION = `
    <svg width="320" height="145" viewBox="0 0 320 145" style="max-width:100%; height:auto; border-radius:8px;">
      <rect x="4" y="4" width="312" height="137" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <circle cx="95" cy="74" r="42" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <circle cx="95" cy="74" r="3" fill="#1e40af"/>
      <text x="86" y="71" font-size="11" font-weight="800" fill="#1e40af">O</text>
      <circle cx="245" cy="74" r="3.5" fill="#dc2626"/>
      <text x="251" y="78" font-size="11" font-weight="800" fill="#dc2626">P (External)</text>
      <line x1="95" y1="74" x2="245" y2="74" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,2"/>
      <line x1="245" y1="74" x2="107" y2="34" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="245" y1="74" x2="107" y2="114" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="95" y1="74" x2="107" y2="34" stroke="#0284c7" stroke-width="1.5"/>
      <text x="103" y="28" font-size="11" font-weight="800" fill="#15803d">A</text>
      <text x="103" y="128" font-size="11" font-weight="800" fill="#15803d">B</text>
      <text x="172" y="45" font-size="10" font-weight="800" fill="#15803d">PA = PB = √(d² − r²)</text>
      <text x="165" y="102" font-size="10" font-weight="700" fill="#0369a1">∠OAP = 90° (Radius ⊥ Tangent)</text>
    </svg>
  `;

  const SVG_TRIG_ELEV_DEP = `
    <svg width="340" height="155" viewBox="0 0 340 155" style="max-width:100%; height:auto; border-radius:8px;">
      <rect x="4" y="4" width="332" height="147" rx="8" fill="#f0f9ff" stroke="#38bdf8"/>
      <line x1="40" y1="122" x2="305" y2="122" stroke="#475569" stroke-width="2"/>
      <line x1="75" y1="122" x2="75" y2="34" stroke="#1d4ed8" stroke-width="3"/>
      <line x1="75" y1="34" x2="225" y2="34" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="75" y1="34" x2="255" y2="122" stroke="#16a34a" stroke-width="2.2"/>
      <circle cx="75" cy="34" r="3.5" fill="#1d4ed8"/>
      <circle cx="255" cy="122" r="4" fill="#dc2626"/>
      <text x="58" y="34" font-size="11" font-weight="800" fill="#1e40af">A</text>
      <text x="58" y="126" font-size="11" font-weight="800" fill="#1e40af">B</text>
      <text x="263" y="125" font-size="11" font-weight="800" fill="#dc2626">C (Car)</text>
      <text x="14" y="82" font-size="10.5" font-weight="800" fill="#1e40af">50√3 m</text>
      <text x="145" y="26" font-size="10.5" font-weight="800" fill="#c2410c">Depression θ = 30°</text>
      <text x="155" y="114" font-size="10.5" font-weight="800" fill="#15803d">Elevation θ = 30°</text>
      <text x="170" y="141" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">tan θ = Opposite (AB) / Adjacent (BC)</text>
    </svg>
  `;

  const SVG_TRIG_RIGHT_TRIANGLE = `
    <svg width="340" height="160" viewBox="0 0 340 160" style="max-width:100%; height:auto; border-radius:8px;">
      <rect x="4" y="4" width="332" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <polygon points="75,30 75,124 245,124" fill="rgba(37,99,235,0.10)" stroke="#1d4ed8" stroke-width="2.4"/>
      <polyline points="75,112 87,112 87,124" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <path d="M 216,124 A 28,28 0 0,1 221,109" fill="none" stroke="#dc2626" stroke-width="2"/>
      <text x="198" y="118" font-size="12" font-weight="800" fill="#dc2626">θ</text>
      <text x="64" y="28" font-size="11" font-weight="800" fill="#1e40af">A</text>
      <text x="62" y="136" font-size="11" font-weight="800" fill="#1e40af">B (90°)</text>
      <text x="250" y="136" font-size="11" font-weight="800" fill="#1e40af">C</text>
      <text x="12" y="76" font-size="10.5" font-weight="800" fill="#15803d">Opposite (P)</text>
      <text x="155" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Adjacent / Base (B)</text>
      <text x="180" y="68" font-size="10.5" font-weight="800" fill="#b45309">Hypotenuse (H)</text>
      <text x="275" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">sin = P/H</text>
      <text x="275" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">cos = B/H</text>
      <text x="275" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">tan = P/B</text>
    </svg>
  `;

  const SVG_TRIG_ELEV_DEP_FORMULA = `
    <svg width="340" height="155" viewBox="0 0 340 155" style="max-width:100%; height:auto; border-radius:8px;">
      <rect x="4" y="4" width="332" height="147" rx="8" fill="#f0f9ff" stroke="#38bdf8"/>
      <line x1="40" y1="122" x2="305" y2="122" stroke="#475569" stroke-width="2"/>
      <line x1="75" y1="122" x2="75" y2="34" stroke="#1d4ed8" stroke-width="3"/>
      <line x1="75" y1="34" x2="225" y2="34" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="75" y1="34" x2="255" y2="122" stroke="#16a34a" stroke-width="2.2"/>
      <circle cx="75" cy="34" r="3.5" fill="#1d4ed8"/>
      <circle cx="255" cy="122" r="4" fill="#dc2626"/>
      <text x="58" y="34" font-size="11" font-weight="800" fill="#1e40af">A</text>
      <text x="58" y="126" font-size="11" font-weight="800" fill="#1e40af">B</text>
      <text x="263" y="125" font-size="11" font-weight="800" fill="#dc2626">C</text>
      <text x="12" y="82" font-size="10.5" font-weight="800" fill="#1e40af">Height (h)</text>
      <text x="145" y="26" font-size="10.5" font-weight="800" fill="#c2410c">Depression θ</text>
      <text x="160" y="114" font-size="10.5" font-weight="800" fill="#15803d">Elevation θ</text>
      <text x="170" y="141" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Depression θ = Elevation θ (Alternate Angles) | tan θ = h / d</text>
    </svg>
  `;

  const SVG_MENS_TOY = `
    <svg width="260" height="165" viewBox="0 0 260 165" style="max-width:100%; height:auto; background:#ffffff; border:2px solid #38bdf8; border-radius:10px; margin:6px 0;">
      <text x="130" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Cone + Hemisphere Solid Toy</text>
      <polygon points="130,30 80,100 180,100" fill="rgba(56,189,248,0.22)" stroke="#0284c7" stroke-width="2.2"/>
      <path d="M 80,100 A 50,46 0 0,0 180,100" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2.2"/>
      <ellipse cx="130" cy="100" rx="50" ry="9" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="130" y1="30" x2="130" y2="100" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
      <text x="136" y="72" font-size="10.5" font-weight="800" fill="#dc2626">h = 4 cm</text>
      <text x="150" y="96" font-size="10.5" font-weight="800" fill="#15803d">r = 3 cm</text>
      <text x="130" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">d = 6 cm → r = 3 cm | π = 3.14</text>
    </svg>
  `;

  const SVG_MENS_TENT = `
    <svg width="260" height="165" viewBox="0 0 260 165" style="max-width:100%; height:auto; background:#ffffff; border:2px solid #f59e0b; border-radius:10px; margin:6px 0;">
      <text x="130" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">Cylinder + Conical Top Tent</text>
      <polygon points="130,28 75,72 185,72" fill="rgba(245,158,11,0.22)" stroke="#d97706" stroke-width="2.2"/>
      <rect x="75" y="72" width="110" height="62" fill="rgba(56,189,248,0.18)" stroke="#0284c7" stroke-width="2.2"/>
      <text x="168" y="52" font-size="10" font-weight="800" fill="#b45309">l = 2.8 m</text>
      <text x="192" y="106" font-size="10" font-weight="800" fill="#0369a1">h = 2.1 m</text>
      <text x="130" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">d = 4 m → r = 2 m</text>
      <text x="130" y="154" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">Canvas = CSA(Cyl) + CSA(Cone) (No Floor!)</text>
    </svg>
  `;

  const SVG_MENS_RECAST = `
    <svg width="280" height="130" viewBox="0 0 280 130" style="max-width:100%; height:auto; background:#ffffff; border:2px solid #38bdf8; border-radius:10px; margin:6px 0;">
      <circle cx="62" cy="65" r="38" fill="rgba(37,99,235,0.2)" stroke="#1d4ed8" stroke-width="2.2"/>
      <text x="62" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">R = 16 cm</text>
      <text x="122" y="69" font-size="18" font-weight="900" fill="#0f172a">➔</text>
      <circle cx="165" cy="52" r="11" fill="rgba(22,163,74,0.25)" stroke="#16a34a" stroke-width="1.8"/>
      <circle cx="195" cy="52" r="11" fill="rgba(22,163,74,0.25)" stroke="#16a34a" stroke-width="1.8"/>
      <circle cx="165" cy="80" r="11" fill="rgba(22,163,74,0.25)" stroke="#16a34a" stroke-width="1.8"/>
      <circle cx="195" cy="80" r="11" fill="rgba(22,163,74,0.25)" stroke="#16a34a" stroke-width="1.8"/>
      <text x="236" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">× n (r=2)</text>
      <text x="140" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">n = (R / r)³ = (16 / 2)³ = 8³ = 512</text>
    </svg>
  `;

  // --------------------------------------------------------------------------
  // 3. CHAPTER 1-8 RICH FORMULAS (Used In, If Like This, How To Use, Memory Tip)
  // --------------------------------------------------------------------------
  const FORMULAS_EM = {
    1: [
      {
        title: "Cartesian Product & Cardinality",
        rule: "A × B = {(a, b) | a ∈ A, b ∈ B} | n(A × B) = n(A) × n(B)",
        usedIn: "Ex 1.1 (1M, 2M, 5M): Finding A × B, finding A & B from B × A.",
        ifLikeThis: "If A, B are given → make ordered pairs. If B × A pairs are given → 1st coordinates form B, 2nd coordinates form A.",
        howToUse: "Write sets in roster form first (e.g. W = {0,1,2...}, N = {1,2,3...}), then pair each element of the 1st set with every element of the 2nd set.",
        memoryTip: "FIRST set = FIRST number in (x, y); SECOND set = SECOND number. Check total count: n(A)×n(B)!"
      },
      {
        title: "Distributive Laws of Cartesian Product",
        rule: "A × (B ∪ C) = (A × B) ∪ (A × C) | A × (B ∩ C) = (A × B) ∩ (A × C)",
        usedIn: "Ex 1.1 (5M Q4, Q5, Q6): 'Verify / Show that' set-builder problems.",
        ifLikeThis: "If question has symbols ∪ (Union) or ∩ (Intersection) with × → compute LHS inside bracket first, then RHS brackets separately and compare.",
        howToUse: "1) Convert set-builder to roster form. 2) Find B∪C or B∩C, then cross with A (LHS). 3) Find A×B and A×C, then take ∪ or ∩ (RHS). 4) Write LHS = RHS.",
        memoryTip: "∪ = Unite ALL (without repeating), ∩ = Common ONLY (∩ looks like an upside-down 'n' for iNtersection)."
      },
      {
        title: "Relations: Domain, Co-domain & Range",
        rule: "R ⊆ A × B | Domain = {used x-values}, Range = {output y-values} ⊆ Co-domain",
        usedIn: "Ex 1.2 (2M, 5M): Arrow diagram, Graph, Roster form, Domain & Range.",
        ifLikeThis: "If condition like y = x + 3 or x = 2y is given → plug every x from A into the equation and keep only pairs whose y lies in B.",
        howToUse: "Substitute each x ∈ A, check if y ∈ B, list valid (x, y) pairs, then draw Arrow Diagram (ovals), Graph (dots), and Roster set.",
        memoryTip: "Domain = Inputs (Left oval), Co-domain = All possible outputs (Right oval), Range = Only outputs that GOT AN ARROW."
      },
      {
        title: "Function Tests (Vertical & Horizontal Line)",
        rule: "Function: Every x has 1 unique y | Vertical Line Test → Function | Horizontal Line Test → One-to-One",
        usedIn: "Ex 1.3 & Ex 1.4 (1M, 2M, 5M): Identifying functions, One-to-One, Onto, Bijection.",
        ifLikeThis: "If graph is given → draw Vertical line (hits ≤1 point = Function) or Horizontal line (hits ≤1 point = One-to-One). If arrow diagram → check every left element has 1 arrow.",
        howToUse: "For f: A → B, check if all elements in A have a single arrow (Function). Different arrows go to different B elements (1-1). All B elements are hit (Onto).",
        memoryTip: "V-F (Vertical = Function), H-O (Horizontal = One-to-one). Onto = NO lonely element in B!"
      },
      {
        title: "Composition of Functions (f ∘ g)",
        rule: "(f ∘ g)(x) = f(g(x)) | Usually f ∘ g ≠ g ∘ f, but (f ∘ g) ∘ h = f ∘ (g ∘ h)",
        usedIn: "Ex 1.5 (2M, 5M): Verify (f ∘ g) ∘ h = f ∘ (g ∘ h) or find k if f ∘ g = g ∘ f.",
        ifLikeThis: "If '∘' symbol appears → replace '∘' with brackets from right to left: f(g(x)).",
        howToUse: "Start from the innermost function (e.g., g(x)), plug that entire expression in place of 'x' inside the outer function f(x).",
        memoryTip: "Work INSIDE-OUT like peeling an onion: (f ∘ g)(x) = f( g(x) ) — feed the right function into the left one!"
      }
    ],
    2: [
      {
        title: "Euclid's Division Lemma & HCF",
        rule: "a = bq + r, where 0 ≤ r &lt; b",
        usedIn: "Ex 2.1 & 2.2 (1M, 2M, 5M): Finding HCF of two or three numbers.",
        ifLikeThis: "If question asks HCF of large integers using division algorithm → divide larger by smaller repeatedly until remainder r = 0.",
        howToUse: "Write a = bq + r. Next step, old divisor b becomes new 'a', old remainder r becomes new 'b'. Last non-zero divisor is HCF.",
        memoryTip: "Dividend = Divisor × Quotient + Remainder. Shift left each step until Remainder = 0!"
      },
      {
        title: "Arithmetic Progression (AP): tₙ, n, Sₙ",
        rule: "tₙ = a + (n − 1)d | n = [(l − a) / d] + 1 | Sₙ = (n/2)[2a + (n − 1)d] = (n/2)[a + l]",
        usedIn: "Ex 2.5 & 2.6 (2M, 5M): 19th term, numbers between 300 & 600 divisible by 7, sum of n terms.",
        ifLikeThis: "If difference t₂ − t₁ is constant → AP! Use Sₙ = (n/2)(a+l) when last term l is known; use (n/2)[2a+(n-1)d] when only n, a, d are known.",
        howToUse: "Identify a = first term, d = t₂ − t₁. If 'between' or 'divisible by k' is asked, find first valid 'a' and last valid 'l', find 'n', then Sₙ.",
        memoryTip: "AP = ADDing same d. For count n: (Last − First)/Gap + 1 (don't forget '+ 1'!)."
      },
      {
        title: "Geometric Progression (GP): tₙ, Sₙ, S∞",
        rule: "tₙ = a·rⁿ⁻¹ | Sₙ = a(rⁿ − 1)/(r − 1) (r > 1) or a(1 − rⁿ)/(1 − r) (r < 1) | S∞ = a/(1 − r)",
        usedIn: "Ex 2.7 & 2.8 (1M, 2M, 5M): Finding nth term, sum of GP, 5 + 55 + 555 + ... series.",
        ifLikeThis: "If ratio r = t₂ / t₁ is constant → GP! If series is 5+55+555+..., factor 5, multiply/divide by 9, write 9=10−1, 99=10²−1 to form a GP.",
        howToUse: "Check r = t₂/t₁. Pick Sₙ version so denominator stays positive (r − 1 if r > 1; 1 − r if r < 1).",
        memoryTip: "GP = MULTIPLYING by r. Always keep the bigger term first in (r − 1) or (1 − r) to avoid negative denominators!"
      },
      {
        title: "Special Series (Σn, Σn², Σn³)",
        rule: "Σn = n(n+1)/2 | Σn² = n(n+1)(2n+1)/6 | Σn³ = [n(n+1)/2]²",
        usedIn: "Ex 2.9 (2M, 5M): 16² + 17² + ... + 30², or finding 1 + 2 + ... + k when cube sum is given.",
        ifLikeThis: "If series starts from a middle number (like 16² + ... + 30²) → compute (1² to 30²) MINUS (1² to 15²). Notice Σn³ = (Σn)²!",
        howToUse: "Always start formulas from 1! For a² + ... + b², apply formula for n = b and subtract formula for n = (a − 1).",
        memoryTip: "1) Σn = n(n+1)/2. 2) Squares divide by 6 with (2n+1). 3) Cubes = Just SQUARE the first formula!"
      }
    ],
    3: [
      {
        title: "3-Variable Linear System & GCD/LCM",
        rule: "f(x) × g(x) = GCD[f(x), g(x)] × LCM[f(x), g(x)]",
        usedIn: "Ex 3.1–3.3 (2M, 5M): Solving x, y, z equations; finding GCD, LCM, or missing k.",
        ifLikeThis: "If 3 equations in x, y, z → eliminate the easiest variable from (1)&(2) and (2)&(3) to get 2 equations in 2 variables. If (x−a) is GCD → f(a) = 0.",
        howToUse: "Pair (1) & (2) to cancel one variable → Eq (4). Pair (2) & (3) to cancel the SAME variable → Eq (5). Solve (4) & (5), back-substitute.",
        memoryTip: "3→2→1 Funnel: Eliminate the SAME variable twice so you drop from 3 unknowns to 2, then 1!"
      },
      {
        title: "Square Root of Polynomial by Division Method",
        rule: "√(ax⁴ + bx³ + cx² + dx + e): First term = √(ax⁴); Next divisors = 2 × (current quotient)",
        usedIn: "Ex 3.8 (5M): Finding square root of 4th-degree polynomials or finding unknown a, b if perfect square.",
        ifLikeThis: "If polynomial has degree 4 and asks 'square root by division method' → arrange in descending powers of x (put 0 for missing powers!).",
        howToUse: "1) Take √ of first term. 2) Bring down NEXT TWO terms. 3) Double current quotient as trial divisor, divide first term to get next term, append to both divisor & quotient.",
        memoryTip: "Bring down 2 terms at a time & ALWAYS DOUBLE the top quotient before dividing!"
      },
      {
        title: "Quadratic Formula, Discriminant & Roots",
        rule: "x = [−b ± √(b² − 4ac)] / 2a | Δ = b² − 4ac | α+β = −b/a, αβ = c/a | x² − (α+β)x + αβ = 0",
        usedIn: "Ex 3.9–3.14 (1M, 2M, 5M): Nature of roots, forming equations, α²+β² problems.",
        ifLikeThis: "If 'nature of roots' → compute Δ = b²−4ac (>0 real & unequal, =0 real & equal, <0 no real). If α, β expressions → use α²+β² = (α+β)² − 2αβ.",
        howToUse: "Compare with ax² + bx + c = 0 to read a, b, c with signs. Substitute carefully into Δ or α+β, αβ.",
        memoryTip: "Sign Check: Sum = MINUS b/a, Product = PLUS c/a. Equation = x² MINUS Sum·x PLUS Product = 0."
      },
      {
        title: "Matrices: Multiplication & Reversal Law",
        rule: "A(m×n) · B(n×p) = AB(m×p) | (AB)ᵀ = Bᵀ Aᵀ",
        usedIn: "Ex 3.17–3.19 (2M, 5M): Matrix order, verify (AB)ᵀ = Bᵀ Aᵀ.",
        ifLikeThis: "If multiplying A and B → check inner numbers match (cols of A = rows of B). Result order = outer numbers (m × p).",
        howToUse: "Multiply ROW of first matrix by COLUMN of second matrix (L-shape: across → down ↓). For (AB)ᵀ, multiply AB first then swap rows/columns.",
        memoryTip: "Row × Column = 'RC' (Remote Control). Transpose of product REVERSES order: (AB)ᵀ = BᵀAᵀ!"
      },
      {
        title: "Quadratic Graphs & Solving Equations",
        rule: "Draw Parabola y = ax² + bx + c; Subtract given equation (0 = ax² + px + q) to get Straight Line y = mx + k",
        usedIn: "Ex 3.15 & 3.16 (8M Graph Compulsory): Graph of parabola + nature of solutions.",
        ifLikeThis: "If same equation as graph (e.g. x²−9=0) → line is y = 0 (X-axis). If different equation → subtract to get straight line y = mx + c, plot 3 points & read intersection x-values.",
        howToUse: "Make x table (-4 to +4), plot smooth U-curve, draw line, drop perpendiculars from intersections to X-axis for roots.",
        memoryTip: "2 intersections → 2 real unequal roots; 1 touch → 2 real equal roots; No touch → No real roots!"
      }
    ],
    4: [
      {
        title: "Similar Triangle Construction: Scale < 1 vs Scale > 1",
        rule: "Scale Factor p/q: If p/q < 1 → New Δ is INSIDE | If p/q > 1 → New Δ is OUTSIDE (Larger)",
        usedIn: "Ex 4.1 (8M Practical Geometry Compulsory): Construct similar triangle with scale 3/5, 2/3, 7/4, 5/3.",
        ifLikeThis: "LOOK AT FRACTION: Numerator < Denominator (3/5 < 1) → use INSIDE diagram (join bigger denominator 5 to R, draw parallel at 3). Numerator > Denominator (7/4 > 1) → use OUTSIDE diagram (extend base & side, join denominator 4 to C, draw parallel at 7)!",
        howToUse: "1) Draw ΔABC. 2) Draw acute ray BX, mark max(p,q) equal arcs. 3) ALWAYS join DENOMINATOR arc q to C first! 4) Draw parallel line at NUMERATOR arc p to hit BC (or extended BC) at C'.",
        visualSvg: SVG_GEO_SCALE_DECISION,
        memoryTip: "DENOMINATOR ALWAYS CONNECTS TO ORIGINAL C FIRST! (<1 goes In, >1 goes Out!)"
      },
      {
        title: "Two Tangents from External Point (8M Construction)",
        rule: "Distance OP = d > r | Bisect OP at M, draw circle with radius MO cutting main circle at A, B; PA = PB = √(d² − r²)",
        usedIn: "Ex 4.4 (8M Practical Geometry): Draw circle radius r, point P at distance d, construct two tangents & verify length.",
        ifLikeThis: "If 1 radius r and 1 distance d from centre are given → Two Tangents construction. If only 1 point ON circle is given → Single Tangent using centre or alternate segment.",
        howToUse: "Draw circle(O, r), mark P at d cm. Draw perpendicular bisector of OP to find midpoint M. With M as centre and MO as radius, cut circle at A & B. Join PA, PB.",
        visualSvg: SVG_GEO_TANGENT_DECISION,
        memoryTip: "Circle → OP line → Bisect OP at M → Second Circle cuts at A & B → Join PA, PB & verify √(d²−r²)!"
      },
      {
        title: "Basic Proportionality Theorem (BPT / Thales)",
        rule: "In ΔABC, if DE ∥ BC, then AD / DB = AE / EC",
        usedIn: "Ex 4.2 (5M Theorem Proof & 2M ratio sums): Thales theorem proof, height/shadow problems.",
        ifLikeThis: "If a line is PARALLEL (∥) to one side of a triangle → immediately think BPT / AAA similarity!",
        howToUse: "In proof: Show ΔADE ~ ΔABC by AAA (corresponding angles from DE ∥ BC), write AD/AB = AE/AC, split AB = AD+DB, AC = AE+EC, cross-multiply & cancel.",
        memoryTip: "Parallel line in a Δ = Equal ratios on left & right sides (Top/Bottom = Top/Bottom)!"
      },
      {
        title: "Angle Bisector Theorem (ABT) & Pythagoras",
        rule: "ABT: BD/DC = AB/AC (AD bisects ∠A) | Pythagoras: Hypotenuse² = Side₁² + Side₂²",
        usedIn: "Ex 4.2 & 4.3 (5M Theorem Proofs & 2M/5M word problems).",
        ifLikeThis: "If 'internal bisector of ∠A' → ABT. If 'right-angled triangle / 90° / ladder / chord-tangent' → Pythagoras!",
        howToUse: "For ABT proof: Draw CE ∥ DA to extend BA to E, show AE = AC (isosceles), then apply BPT in ΔBCE. For Pythagoras proof: Drop BD ⊥ AC, prove ΔADB ~ ΔABC and ΔBDC ~ ΔABC, add!",
        memoryTip: "ABT needs one parallel line CE ∥ DA + BPT. Pythagoras needs one altitude BD ⊥ AC + add two squares!"
      },
      {
        title: "Alternate Segment Theorem & Radius ⊥ Tangent",
        rule: "∠ between tangent & chord = ∠ in alternate segment | Radius ⊥ Tangent at contact (90°)",
        usedIn: "Ex 4.4 (5M Theorem Proofs & 2M/5M circle-chord sums).",
        ifLikeThis: "If a tangent touches a circle and a chord/triangle is inside → Alternate Segment Theorem. If chord length & radius given to find tangent PA → Radius ⊥ Tangent + Pythagoras!",
        howToUse: "Draw diameter through point of contact, use angle in semicircle = 90° and ∠ between radius & tangent = 90° to equate remaining angles.",
        memoryTip: "Diameter gives 90° in semicircle + 90° with tangent → subtract common angle!"
      }
    ],
    5: [
      {
        title: "Area of Triangle & Quadrilateral (Shoelace Formula)",
        rule: "Area = ½ | (x₁y₂ + x₂y₃ + ... + xₙy₁) − (y₁x₂ + y₂x₃ + ... + yₙx₁) |",
        usedIn: "Ex 5.1 (1M, 2M, 5M Q1): Area of Δ, Area of Quadrilateral, Collinear (Area = 0).",
        ifLikeThis: "If 3 points given → Triangle (or Collinear if Area = 0). If 4 points given → Quadrilateral! MUST plot rough sketch & take anti-clockwise boundary order (e.g. A→B→D→C) so sides don't cross!",
        howToUse: "Write points vertically, repeat 1st point at the bottom/end. Multiply downward diagonals (S₁), subtract upward diagonals (S₂), take |S₁ − S₂|, divide by 2.",
        memoryTip: "Repeat 1st point at end! Down-arrows minus Up-arrows, Modulus, Half! (Never skip rough sketch for 4 points!)"
      },
      {
        title: "Slope of a Line & Parallel / Perpendicular Tests",
        rule: "m = tan θ = (y₂−y₁)/(x₂−x₁) = −a/b | Parallel: m₁ = m₂ | Perpendicular: m₁·m₂ = −1",
        usedIn: "Ex 5.2 (1M, 2M, 5M): Collinear via slope, right triangle check, parallelogram/rhombus, perpendicular bisector.",
        ifLikeThis: "If angle θ given → tan θ. If 2 points → (y₂−y₁)/(x₂−x₁). If ax+by+c=0 → −a/b. If 'perpendicular' → flip fraction & change sign (m₂ = −1/m₁)!",
        howToUse: "For perpendicular bisector of AB: 1) Find Midpoint M of AB. 2) Find slope m₁ of AB. 3) Take perpendicular slope m₂ = −1/m₁. 4) Use y − y₁ = m(x − x₁) with M and m₂.",
        memoryTip: "Perpendicular = FLIP & NEGATE the slope (e.g. −3/5 becomes +5/3)!"
      },
      {
        title: "4 Forms of Straight Line Equations",
        rule: "1) y = mx + c | 2) y − y₁ = m(x − x₁) | 3) (y−y₁)/(y₂−y₁) = (x−x₁)/(x₂−x₁) | 4) x/a + y/b = 1",
        usedIn: "Ex 5.3 & 5.4 (2M, 5M): Finding equation of line, median, altitude, perpendicular bisector.",
        ifLikeThis: "m & y-intercept c given → Form 1. 1 point & slope m given → Form 2. 2 points given → Form 3. x & y intercepts a, b given → Form 4.",
        howToUse: "Identify what's given, substitute into matching form, and write final answer neatly in ax + by + c = 0 (with positive x coefficient).",
        memoryTip: "Match inputs to form: (m, c)→y=mx+c | (pt, m)→Point-Slope | (2 pts)→Two-Point | (a, b)→x/a+y/b=1."
      }
    ],
    6: [
      {
        title: "1. Six Important Trigonometric Ratios",
        rule: `sin θ = Opposite / Hypotenuse (P/H) &nbsp;|&nbsp; cos θ = Adjacent / Hypotenuse (B/H) &nbsp;|&nbsp; tan θ = Opposite / Adjacent (P/B)<br>cosec θ = Hypotenuse / Opposite (H/P) &nbsp;|&nbsp; sec θ = Hypotenuse / Adjacent (H/B) &nbsp;|&nbsp; cot θ = Adjacent / Opposite (B/P)`,
        usedIn: "Ex 6.1–6.4 (1M, 2M, 5M): Finding ratios from right-triangle sides & Heights/Distances.",
        ifLikeThis: "If two sides of a right triangle are given and you must find sin θ, cos θ, tan θ, cosec θ, sec θ, or cot θ.",
        howToUse: "Mark angle θ first! The side facing θ is Opposite (P), the side touching θ is Adjacent/Base (B), and the longest side opposite 90° is Hypotenuse (H).",
        visualSvg: SVG_TRIG_RIGHT_TRIANGLE,
        memoryTip: "SOH-CAH-TOA & P/H, B/H, P/B: sin = P/H ('Some People Have'), cos = B/H ('Curly Brown Hair'), tan = P/B ('Turn Permanently Black'). Flip each upside down to get cosec = H/P, sec = H/B, cot = B/P!"
      },
      {
        title: "2. Reciprocal & Quotient Formulae",
        rule: `sin θ = 1 / cosec θ &nbsp;↔&nbsp; cosec θ = 1 / sin θ<br>cos θ = 1 / sec θ &nbsp;↔&nbsp; sec θ = 1 / cos θ<br>tan θ = 1 / cot θ &nbsp;↔&nbsp; cot θ = 1 / tan θ<br><b>Quotient:</b> tan θ = sin θ / cos θ &nbsp;|&nbsp; cot θ = cos θ / sin θ`,
        usedIn: "Ex 6.1 (1M, 2M, 5M): Finding an unknown partner ratio & converting proofs into sin θ and cos θ.",
        ifLikeThis: "If one ratio is given (e.g. sin θ = 3/5) and its reciprocal (cosec θ) is asked, OR when simplifying sec, cosec, tan, cot.",
        howToUse: "Simply flip the fraction! Example: sin θ = 3/5 ⇒ cosec θ = 5/3. Multiplying any ratio by its reciprocal always equals 1 (sin θ · cosec θ = 1).",
        memoryTip: "S ↔ C Pairing Rule! 'S' NEVER pairs with 'S' — sin pairs with cosec, cos pairs with sec! And tan ↔ cot share the letter 't'!"
      },
      {
        title: "3. Three Important Identities & Trigger Table (PUBLIC EXAM)",
        rule: `<b>1)</b> sin²θ + cos²θ = 1 &nbsp;|&nbsp; <b>2)</b> 1 + tan²θ = sec²θ &nbsp;|&nbsp; <b>3)</b> 1 + cot²θ = cosec²θ
          <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:11.5px; font-family:inherit;">
            <tr style="background:rgba(37,99,235,0.14);"><th style="border:1px solid rgba(148,163,184,0.45); padding:4px 6px; text-align:left;">Question Contains</th><th style="border:1px solid rgba(148,163,184,0.45); padding:4px 6px; text-align:left;">Apply Formula / Result</th></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">sin²θ + cos²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Formula 1 (= 1)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">1 + tan²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Formula 2 (= sec²θ)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">1 + cot²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Formula 3 (= cosec²θ)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">sec²θ − tan²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Formula 2 (= 1)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">cosec²θ − cot²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Formula 3 (= 1)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">1 − sin²θ &nbsp;/&nbsp; 1 − cos²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">cos²θ &nbsp;/&nbsp; sin²θ</td></tr>
          </table>`,
        usedIn: "Ex 6.1 (1M, 2M, 5M): 'Simplify' & 'Prove that' identity questions.",
        ifLikeThis: "If powers like sin³θ, cos³θ or 1 − 2sin²θ appear → factor out common sin/cos and convert sin²θ = 1 − cos²θ. If √[(1+cosθ)/(1−cosθ)] → multiply by conjugate (1+cosθ).",
        howToUse: "Start from the complicated side (usually LHS). Spot any trigger from the table above (e.g. sec²θ − tan²θ = 1). If stuck, convert everything to sin θ and cos θ!",
        memoryTip: "S+C=1, 1+T=S (sec), 1+Cot=Cosec! Notice the 'co-' twins stay together (1+cot² = cosec²). Stuck on a proof? Turn everything into sin & cos!"
      },
      {
        title: "4. Complementary Angle Formulae (90° − θ)",
        rule: `sin(90° − θ) = cos θ &nbsp;|&nbsp; cos(90° − θ) = sin θ<br>tan(90° − θ) = cot θ &nbsp;|&nbsp; cot(90° − θ) = tan θ<br>sec(90° − θ) = cosec θ &nbsp;|&nbsp; cosec(90° − θ) = sec θ`,
        usedIn: "1M & 2M Public Exam: Evaluating pairs whose angles add up to 90° (e.g. sin 35° / cos 55°).",
        ifLikeThis: "Whenever (90° − θ) appears OR two angles in the question add up to 90° (like 25° + 65° = 90°, 30° + 60° = 90°).",
        howToUse: "Remember: Complementary angles add up to 90°. Change ONLY ONE of the two angles using (90° − θ) so both terms match and cancel out!",
        memoryTip: "Add or Drop 'co-' Rule! At (90° − θ), sin ↔ cos, tan ↔ cot, sec ↔ cosec — each ratio simply swaps with its 'co-' partner!"
      },
      {
        title: "5. Standard Angle Table (0°, 30°, 45°, 60°, 90°)",
        rule: `<div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse; font-size:11.5px; text-align:center; font-family:inherit;">
            <tr style="background:rgba(37,99,235,0.14);"><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">θ</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">0°</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">30°</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">45°</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">60°</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">90°</th></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">sin θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">0</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/√2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√3/2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">cos θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√3/2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/√2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">0</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">tan θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">0</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">Not def.</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">cosec θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">Not def.</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">2/√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">sec θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">2/√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">Not def.</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">cot θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">Not def.</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">0</td></tr>
          </table></div>`,
        usedIn: "Ex 6.1–6.4 (1M, 2M, 5M): Numerical expressions (e.g. tan 60° + cos 60°) & ALL Heights & Distances word problems.",
        ifLikeThis: "Every 30°, 45°, 60° word problem uses tan θ (90% of the time): tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.",
        howToUse: "Solved Example: Find tan 60° + cos 60° → from table: √3 + 1/2. For word problems: draw right triangle, identify Opposite & Adjacent, substitute tan θ, cross-multiply.",
        memoryTip: "Write √0/2, √1/2, √2/2, √3/2, √4/2 → that gives sin(0°..90°)! Reverse for cos, divide sin/cos for tan, and flip fractions upside down for cosec, sec, cot!"
      },
      {
        title: "6. Angle of Elevation vs Angle of Depression",
        rule: "Angle of Depression (looking down from top) = Angle of Elevation (alternate interior angle) | tan θ = Height / Distance",
        usedIn: "Ex 6.2, 6.3, 6.4 (2M, 5M): Rock/tower/lighthouse/ship/car problems.",
        ifLikeThis: "If looking UP → Elevation at ground. If looking DOWN from top of rock/tower → draw horizontal dashed line at top, mark Depression θ, and transfer θ to bottom corner by Alternate Interior Angles!",
        howToUse: "Draw vertical height AB, horizontal ground BC, line of sight AC. Set tan θ = AB / BC (or use sin/cos only if slant rope/ladder hypotenuse is given).",
        visualSvg: SVG_TRIG_ELEV_DEP_FORMULA,
        memoryTip: "Horizontal + Vertical = Use TAN! Slant rope/ladder (Hypotenuse) = Use SIN or COS!"
      },
      {
        title: "7. Pythagoras Theorem (Missing Right-Triangle Side)",
        rule: `H² = P² + B² &nbsp;⇒&nbsp; H = √(P² + B²), &nbsp; P = √(H² − B²), &nbsp; B = √(H² − P²)`,
        usedIn: "Ex 6.1 (1M, 2M): Finding the 3rd missing side of a right-angled triangle before writing trig ratios.",
        ifLikeThis: "When two sides of a right triangle are given (e.g. P = 3 cm, B = 4 cm) and the third side is required.",
        howToUse: "Example: P = 3 cm, B = 4 cm ⇒ H² = 3² + 4² = 9 + 16 = 25 ⇒ H = √25 = 5 cm.",
        memoryTip: "Hypotenuse (H) is ALWAYS the longest side opposite 90°. Memorise exam triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25) for instant checks!"
      },
      {
        title: "8. Which Formula Should I Apply? + Solved Exam Examples",
        rule: `<table style="width:100%; border-collapse:collapse; font-size:11.5px; font-family:inherit;">
            <tr style="background:rgba(37,99,235,0.14);"><th style="border:1px solid rgba(148,163,184,0.45); padding:3px 6px; text-align:left;">Type of Question</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px 6px; text-align:left;">Formula to Apply</th></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Find sin θ / cos θ / tan θ (sides given)</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Opp/Hyp, Adj/Hyp, Opp/Adj</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Find an unknown partner ratio</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Reciprocal formula (1/sin θ etc.)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Simplify an expression (² terms)</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Three identities</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Find sin 30°, cos 60°, tan 60° etc.</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Standard angle table</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Find sin(90° − θ) or sum = 90°</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Complementary angle formula</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Prove an identity</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Convert everything into sin and cos</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Find missing side of right triangle</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">Pythagoras theorem (H² = P² + B²)</td></tr>
          </table>`,
        usedIn: "ALL Public Exam 1M, 2M & 5M Trigonometry Questions.",
        ifLikeThis: "Ex 1: If sin θ = 3/5, find cos θ → use sin²θ + cos²θ = 1 ⇒ (3/5)² + cos²θ = 1 ⇒ cos²θ = 16/25 ⇒ cos θ = 4/5! | Ex 2: sec²θ − tan²θ = 1 | Ex 3: tan 60° + cos 60° = √3 + 1/2.",
        howToUse: "Scan the question in 5 seconds: check if it gives (a) sides, (b) standard angles 30°/45°/60°, (c) 90°−θ, or (d) squared identities / 'Prove that'.",
        memoryTip: "3-Question Detector: (1) Angles 0°..90°? → Table! (2) Sum = 90°? → Complementary! (3) Squares or 'Prove'? → Identities or Convert to sin & cos!"
      },
      {
        title: "9. Final Formula Revision Sheet & 5-Qn Self-Test",
        rule: `<b>Ratios:</b> sin = P/H, cos = B/H, tan = P/B | cosec = H/P, sec = H/B, cot = B/P<br><b>Identities:</b> sin²θ + cos²θ = 1 | sec²θ − tan²θ = 1 | cosec²θ − cot²θ = 1<br><b>Complementary:</b> sin(90° − θ) = cos θ | tan(90° − θ) = cot θ | sec(90° − θ) = cosec θ<br><b>Pythagoras:</b> H² = P² + B²`,
        usedIn: "Last-minute 2-minute revision right before entering the Public Exam hall + 5-Question Student Self-Test!",
        ifLikeThis: "Ready to test yourself? Tap the '🧪 Formula ID Quiz' button at the top of this box to answer all 5 Trigonometry Self-Test questions with instant answer checking!",
        howToUse: "Write the selected formula FIRST in your answer sheet (it carries 1 full step mark!), substitute carefully, and box your final answer.",
        memoryTip: "Exam 3-Step Rule: Spot Clue → Write Formula FIRST → Substitute & Sanity-Check (for acute θ, sin θ and cos θ are ALWAYS ≤ 1)!"
      }
    ],
    7: [
      {
        title: "Cylinder & Hollow Cylinder",
        rule: "Solid: CSA = 2πrh, TSA = 2πr(h+r), Vol = πr²h | Hollow: CSA = 2π(R+r)h, Vol = π(R²−r²)h",
        usedIn: "Ex 7.1 & 7.2 (2M, 5M): Cylindrical drums, pipes, rollers, combined cylinder+cone.",
        ifLikeThis: "If question gives DIAMETER d → ALWAYS halve it first (r = d/2)! If hollow pipe with thickness → R = r + thickness.",
        howToUse: "Check if π = 3.14 is specified; otherwise use π = 22/7. For road roller area = CSA × revolutions.",
        memoryTip: "CSA = Circumference(2πr) × h; Vol = Base Area(πr²) × h!"
      },
      {
        title: "Cone & Frustum of a Cone",
        rule: "Cone: l = √(r²+h²), CSA = πrl, TSA = πr(l+r), Vol = ⅓πr²h | Frustum: l = √[h²+(R−r)²], CSA = π(R+r)l, Vol = ⅓πh(R²+r²+Rr)",
        usedIn: "Ex 7.1–7.3 (2M, 5M): Conical tents, buckets/frustums, toy cones.",
        ifLikeThis: "If 'height h' is given and CSA is asked → find slant height l = √(r²+h²) first! If bucket/lamp-shade with 2 radii R, r → Frustum.",
        howToUse: "Never confuse height h with slant height l! For tent canvas, take CSA ONLY (no floor).",
        memoryTip: "Cone Vol is 1/3 of Cylinder! Frustum = Replace r with (R+r) in CSA, and r² with (R²+r²+Rr) in Vol!"
      },
      {
        title: "Sphere, Hollow Sphere & Hemisphere",
        rule: "Sphere: TSA = 4πr², Vol = (4/3)πr³ | Solid Hemisphere: CSA = 2πr², TSA = 3πr², Vol = (2/3)πr³",
        usedIn: "Ex 7.1–7.3 (1M, 2M, 5M): Toy (cone+hemisphere), sphere melting & recasting.",
        ifLikeThis: "For SOLID hemisphere → TSA = 3πr² (includes top circle!). For HOLLOW hemisphere → TSA = π(3R² + r²).",
        howToUse: "Remember hemisphere cuts sphere volume in half (4/3 → 2/3), and cuts CSA in half (4πr² → 2πr²), then adds πr² flat top for TSA (3πr²).",
        memoryTip: "Sphere: 4πr² & (4/3)πr³. Hemisphere: CSA=2πr², TSA=3πr², Vol=(2/3)πr³!"
      },
      {
        title: "Combined Solids & Melting/Recasting Conservation",
        rule: "Combined Vol = V₁ + V₂ | Combined Surface Area = Visible CSA₁ + Visible CSA₂ | Recasting: n × Vol(small) = Vol(big)",
        usedIn: "Ex 7.3 & 7.4 (5M Compulsory): Toy volume, Tent canvas, Melted sphere into n small spheres.",
        ifLikeThis: "If 'melted and recast' → equate VOLUMES and CANCEL π on both sides immediately! If 'surface area of combined toy/tent' → ONLY add OUTER visible surfaces (skip hidden joined circular face).",
        howToUse: "For n spheres from big sphere: n = [(4/3)πR³]/[(4/3)πr³] = (R/r)³. Divide R/r BEFORE cubing!",
        memoryTip: "Melted = Volume Equal + Cancel π! Combined Surface = Only Paintable Outside Areas!"
      }
    ],
    8: [
      {
        title: "Range, Variance & Standard Deviation (σ)",
        rule: "Range = L − S | Coeff. of Range = (L − S)/(L + S) | σ = √[Σ(x − x̄)² / n] | First n natural nos: σ = √[(n² − 1)/12]",
        usedIn: "Ex 8.1 (1M, 2M, 5M): Range, SD of raw/grouped data, SD of first 21 natural numbers.",
        ifLikeThis: "If 'first n natural numbers' → directly use √[(n²−1)/12]. If mean x̄ is a whole number → use direct deviation d = x − x̄. If x̄ is decimal → use Assumed Mean method!",
        howToUse: "Find x̄ = Σx/n, compute d = x − x̄, square d², sum Σd², divide by n, take square root. Variance = σ².",
        memoryTip: "SD of 1..n: (n² − 1) over 12 inside √! Remember: Add/subtract same constant k to all data → SD DOES NOT CHANGE; multiply/divide by k → SD also ×/÷ by |k|!"
      },
      {
        title: "Coefficient of Variation (C.V.) — Consistency Test",
        rule: "C.V. = (σ / x̄) × 100%",
        usedIn: "Ex 8.1 (5M): 'Who is more consistent / stable?' (Student A vs B, Batsman A vs B).",
        ifLikeThis: "Whenever question asks 'Who is MORE CONSISTENT / MORE STABLE / BETTER?' → compute C.V. for BOTH groups and pick the SMALLER C.V.!",
        howToUse: "For each group: 1) Find Mean x̄. 2) Find SD σ. 3) Calculate C.V. = (σ/x̄)×100. 4) Conclude the smaller % is more consistent.",
        memoryTip: "LOW C.V. = LOW Variation = HIGH Consistency!"
      },
      {
        title: "Probability & Addition Theorem",
        rule: "P(A) = n(A)/n(S) | P(A') = 1 − P(A) | P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
        usedIn: "Ex 8.3 & 8.4 (1M, 2M, 5M): Two dice, 52 cards, coins, 'A or B' problems.",
        ifLikeThis: "If question says 'OR / at least one' → check for overlap A ∩ B! If NOT mutually exclusive (like 2 dice: even on 1st die OR sum 8) → MUST subtract P(A ∩ B) so common pairs aren't counted twice!",
        howToUse: "1) Write n(S) (1 coin=2, 2 coins=4, 3 coins=8, 1 die=6, 2 dice=36, cards=52). 2) List A, B, and A∩B. 3) Apply Addition Theorem & simplify fraction to lowest terms.",
        memoryTip: "'OR' = Union (+) minus Overlap (∩). 'AND' = Intersection (∩). 'NOT' = 1 minus P(A). ALWAYS reduce final fraction!"
      }
    ]
  };

  const FORMULAS_TM = {
    1: [
      {
        title: "கார்ட்டீசியன் பெருக்கல் & உறுப்புகளின் எண்ணிக்கை",
        rule: "A × B = {(a, b) | a ∈ A, b ∈ B} | n(A × B) = n(A) × n(B)",
        usedIn: "பயிற்சி 1.1 (1M, 2M, 5M): A × B காணல், B × A-லிருந்து A, B கணங்களைக் காணல்.",
        ifLikeThis: "A, B கொடுத்தால் வரிசைச் சோடிகள் அமைக்கவும். B × A சோடிகள் கொடுத்தால் → முதல் உறுப்புகள் B, இரண்டாம் உறுப்புகள் A.",
        howToUse: "முதலில் கணங்களைப் பட்டியல் முறையில் எழுதவும் (W={0,1,2..}, N={1,2,3..}). பிறகு முதல் கண உறுப்புகளை இரண்டாம் கண உறுப்புகளுடன் சோடி சேர்க்கவும்.",
        memoryTip: "முதல் கணம் = (x, y)-ல் முதல் எண்; இரண்டாம் கணம் = இரண்டாம் எண். எண்ணிக்கை சரிபார்ப்பு: n(A) × n(B)!"
      },
      {
        title: "கார்ட்டீசியன் பெருக்கலின் பங்கீட்டு விதிகள்",
        rule: "A × (B ∪ C) = (A × B) ∪ (A × C) | A × (B ∩ C) = (A × B) ∩ (A × C)",
        usedIn: "பயிற்சி 1.1 (5M Q4, Q5, Q6): 'சரிபார்க்கவும் / நிறுவுக' கணக்குகள்.",
        ifLikeThis: "வினாவில் ∪ (சேர்ப்பு) அல்லது ∩ (வெட்டு) உடன் × வந்தால் → இடப்பக்கம் அடைப்புக்குறியை முதலில் செய்யவும், வலப்பக்கம் தனித்தனியே பெருக்கி சேர்ப்பு/வெட்டு காணவும்.",
        howToUse: "1) கணங்களைப் பட்டியல் வடிவில் எழுதவும். 2) LHS: B∪C அல்லது B∩C கண்டு A உடன் பெருக்கவும். 3) RHS: A×B, A×C கண்டு ∪/∩ செய்யவும். 4) LHS = RHS என நிரூபிக்கவும்.",
        memoryTip: "∪ = அனைத்தையும் சேர் (மீண்டும் எழுதாமல்), ∩ = பொதுவானது மட்டும்!"
      },
      {
        title: "உறவுகள்: மதிப்பகம், துணை மதிப்பகம் & வீச்சகம்",
        rule: "R ⊆ A × B | மதிப்பகம் ⊆ A, வீச்சகம் ⊆ B (துணை மதிப்பகம்)",
        usedIn: "பயிற்சி 1.2 (2M, 5M): அம்புக்குறிப் படம், வரைபடம், பட்டியல் முறை.",
        ifLikeThis: "y = x + 3 அல்லது x = 2y போன்ற சமன்பாடு கொடுத்தால் → A-ல் உள்ள ஒவ்வொரு x-ஐயும் பிரதியிட்டு y ∈ B-ல் இருந்தால் மட்டும் (x, y) சோடியை எடுக்கவும்.",
        howToUse: "ஒவ்வொரு x ∈ A மதிப்பைப் பிரதியிட்டு y ∈ B உள்ளதா எனப் பார்த்து, அம்புக்குறிப் படம், வரைபடம், பட்டியல் முறையில் எழுதவும்.",
        memoryTip: "மதிப்பகம் = உள்ளீடு (இடது), துணை மதிப்பகம் = வலது கணம் முழுதும், வீச்சகம் = அம்புக்குறி பெற்றவை மட்டும்!"
      },
      {
        title: "சார்பு சோதனைகள் (குத்துக்கோடு & கிடைமட்டக்கோடு)",
        rule: "குத்துக்கோடு (1 புள்ளி) → சார்பு | கிடைமட்டக்கோடு (1 புள்ளி) → ஒன்றுக்கொன்றான சார்பு",
        usedIn: "பயிற்சி 1.3 & 1.4 (1M, 2M, 5M): சார்பு வகைகள், ஒன்றுக்கொன்று, மேல்சார்பு, இருபுறச் சார்பு.",
        ifLikeThis: "வரைபடம் கொடுத்தால் குத்துக்கோடு (≤1 வெட்டு = சார்பு), கிடைமட்டக்கோடு (≤1 வெட்டு = ஒன்றுக்கொன்று) பயன்படுத்தவும்.",
        howToUse: "A-ல் எல்லா உறுப்பிற்கும் ஒரே அம்பு இருந்தால் சார்பு; வெவ்வேறு அம்பு வெவ்வேறு B-க்குச் சென்றால் ஒன்றுக்கொன்று; B-ல் மீதி இல்லையெனில் மேல்சார்பு.",
        memoryTip: "குத்துக்கோடு = சார்பு; கிடைமட்டக்கோடு = ஒன்றுக்கொன்று. மேல்சார்பு = B-ல் தனித்த உறுப்பு இருக்கக் கூடாது!"
      },
      {
        title: "சார்புகளின் சேர்ப்பு (f ∘ g)",
        rule: "(f ∘ g)(x) = f(g(x)) | பொதுவாக f ∘ g ≠ g ∘ f, ஆனால் (f ∘ g) ∘ h = f ∘ (g ∘ h) சமம்",
        usedIn: "பயிற்சி 1.5 (2M, 5M): (f ∘ g) ∘ h = f ∘ (g ∘ h) சரிபார்ப்பு & k மதிப்பு காணல்.",
        ifLikeThis: "'∘' குறியீடு வந்தால் வலதுபுறமிருந்து அடைப்புக்குறி போடவும்: (f ∘ g)(x) = f(g(x)).",
        howToUse: "முதலில் உள்ளே உள்ள g(x) மதிப்பை f(x)-ல் x இருக்கும் இடத்தில் முழுமையாகப் பிரதியிடவும்.",
        memoryTip: "உள்ளிருந்து வெளியே (Inside-Out): வலது சார்பை இடது சார்பின் x-க்குள் வைக்கவும்!"
      }
    ],
    2: [
      {
        title: "யூக்ளிடின் வகுத்தல் துணைத் தேற்றம் (மீ.பொ.வ)",
        rule: "a = bq + r, இங்கு 0 ≤ r &lt; b",
        usedIn: "பயிற்சி 2.1 & 2.2 (1M, 2M, 5M): இரு அல்லது மூன்று எண்களின் மீ.பொ.வ (HCF) காணல்.",
        ifLikeThis: "பெரிய எண்களுக்கு யூக்ளிட் முறையில் மீ.பொ.வ கேட்டால் → மீதி r = 0 வரும் வரை தொடர்ந்து வகுக்கவும்.",
        howToUse: "a = bq + r என எழுதி, அடுத்த படியில் b-ஐ a ஆகவும் r-ஐ b ஆகவும் மாற்றவும். மீதி 0 வரும்போது உள்ள வகுத்தி b தான் மீ.பொ.வ.",
        memoryTip: "வகுபடும் எண் = வகுத்தி × ஈவு + மீதி. மீதி 0 ஆகும் வரை இடதுபுறம் நகர்த்திக் கொண்டே போங்கள்!"
      },
      {
        title: "கூட்டுத் தொடர்வரிசை (A.P.): tₙ, n, Sₙ",
        rule: "tₙ = a + (n − 1)d | n = [(l − a) / d] + 1 | Sₙ = (n/2)[2a + (n − 1)d] = (n/2)[a + l]",
        usedIn: "பயிற்சி 2.5 & 2.6 (2M, 5M): 19-வது உறுப்பு, 300–600 இடையே 7-ஆல் வகுபடும் எண்களின் கூடுதல்.",
        ifLikeThis: "பொது வித்தியாசம் d = t₂ − t₁ சமமாக இருந்தால் A.P! கடைசி உறுப்பு l தெரிந்தால் Sₙ = (n/2)[a+l]; தெரியாவிட்டால் (n/2)[2a+(n-1)d].",
        howToUse: "a, d, l கண்டறிந்து முதலில் n = [(l−a)/d] + 1 மூலம் உறுப்பு எண்ணிக்கை கண்டு, பிறகு Sₙ சூத்திரத்தில் பிரதியிடவும்.",
        memoryTip: "A.P. = ஒரே d-ஐக் கூட்டுவது. எண்ணிக்கை n-ல் கடைசியில் '+ 1' சேர்க்க மறக்காதீர்கள்!"
      },
      {
        title: "பெருக்குத் தொடர்வரிசை (G.P.): tₙ, Sₙ, S∞",
        rule: "tₙ = a·rⁿ⁻¹ | Sₙ = a(rⁿ − 1)/(r − 1) (r > 1) அல்லது a(1 − rⁿ)/(1 − r) (r < 1) | S∞ = a/(1 − r)",
        usedIn: "பயிற்சி 2.7 & 2.8 (1M, 2M, 5M): n-வது உறுப்பு, 5 + 55 + 555 + ... கூடுதல்.",
        ifLikeThis: "விகிதம் r = t₂ / t₁ சமமாக இருந்தால் G.P! 5+55+555+... போன்ற தொடர் வந்தால் 5-ஐ பொதுவாக எடுத்து 9-ஆல் பெருக்கி வகுத்து (10−1), (10²−1) என G.P. ஆக்கவும்.",
        howToUse: "r > 1 எனில் (r − 1) வடிவமும், r < 1 எனில் (1 − r) வடிவமும் பயன்படுத்தினால் பகுதி மிகை எண்ணாக இருக்கும்.",
        memoryTip: "G.P. = r-ஆல் பெருக்குவது. பகுதியில் கழித்தல் எதிர்மறை ஆகாமல் இருக்க பெரியதை முதலில் வைக்கவும்!"
      },
      {
        title: "சிறப்புத் தொடர்கள் (Σn, Σn², Σn³)",
        rule: "Σn = n(n+1)/2 | Σn² = n(n+1)(2n+1)/6 | Σn³ = [n(n+1)/2]²",
        usedIn: "பயிற்சி 2.9 (2M, 5M): 16² + 17² + ... + 30² கூடுதல், கனத் தொடர் கணக்குகள்.",
        ifLikeThis: "1-லிருந்து தொடங்காமல் 16² + ... + 30² என நடுவிலிருந்து தொடங்கினால் → (1² முதல் 30²) கழித்தல் (1² முதல் 15²) எனப் பிரித்து செய்யவும்!",
        howToUse: "a² + ... + b² எனில் n = b சூத்திரத்திலிருந்து n = (a − 1) சூத்திர மதிப்பைக் கழிக்கவும்.",
        memoryTip: "1) Σn = n(n+1)/2. 2) வர்க்கத்தில் (2n+1)/6 சேரும். 3) கனம் = முதல் சூத்திரத்தின் வர்க்கம்!"
      }
    ],
    3: [
      {
        title: "மூன்று மாறிகளில் நேரியல் சமன்பாடுகள் & மீ.பொ.வ / மீ.பொ.ம",
        rule: "f(x) × g(x) = மீ.பொ.வ × மீ.பொ.ம",
        usedIn: "பயிற்சி 3.1–3.3 (2M, 5M): x, y, z மதிப்புகள் காணல்; k மதிப்பு காணல்.",
        ifLikeThis: "x, y, z என 3 சமன்பாடுகள் இருந்தால் → (1)&(2) மற்றும் (2)&(3)-லிருந்து ஒரே மாறியை இருமுறை நீக்கவும். (x−a) மீ.பொ.வ எனில் f(a) = 0.",
        howToUse: "ஒரே மாறியை நீக்கி இரு சமன்பாடுகள் (4), (5) உருவாக்கித் தீர்த்து, பின்னோக்கி மற்ற மதிப்புகளைப் பெறவும்.",
        memoryTip: "3→2→1 சுருக்கம்: ஒரே மாறியை இருமுறை நீக்கினால் எளிதாக 2 மாறிகளுக்கு வந்துவிடும்!"
      },
      {
        title: "பல்லுறுப்புக்கோவையின் வர்க்கமூலம் (வகுத்தல் முறை)",
        rule: "√(ax⁴ + bx³ + cx² + dx + e): முதல் படி = √(ax⁴); அடுத்த வகுத்தி = 2 × (தற்போதைய ஈவு)",
        usedIn: "பயிற்சி 3.8 (5M): வர்க்கமூலம் காணல் & முழு வர்க்கம் எனில் a, b காணல்.",
        ifLikeThis: "4-ம் படி பல்லுறுப்புக்கோவைக்கு 'வகுத்தல் முறையில் வர்க்கமூலம்' கேட்டால் → x-ன் இறங்கு வரிசையில் (விடுபட்ட படிக்கு 0 சேர்த்து) எழுதவும்.",
        howToUse: "1) முதல் உறுப்பின் வர்க்கமூலம் காண்க. 2) அடுத்த இரண்டு உறுப்புகளைக் கீழே இறக்கவும். 3) ஈவை 2-ஆல் பெருக்கி புதிய வகுத்தி அமைக்கவும்.",
        memoryTip: "இரு உறுப்புகளை ஒன்றாக இறக்குக & ஒவ்வொரு படியிலும் ஈவை இரட்டிப்பாக்குக (× 2)!"
      },
      {
        title: "இருபடிச் சமன்பாட்டு சூத்திரம் & மூலங்களின் தன்மை",
        rule: "x = [−b ± √(b² − 4ac)] / 2a | Δ = b² − 4ac | α+β = −b/a, αβ = c/a | x² − (α+β)x + αβ = 0",
        usedIn: "பயிற்சி 3.9–3.14 (1M, 2M, 5M): மூலங்களின் தன்மை, சமன்பாடு அமைத்தல், α²+β² கணக்குகள்.",
        ifLikeThis: "'மூலங்களின் தன்மை' எனில் Δ = b²−4ac (>0 மெய் & சமமில்லை, =0 மெய் & சமம், <0 மெய் மூலங்கள் இல்லை). α, β கணக்குகளில் α²+β² = (α+β)² − 2αβ.",
        howToUse: "ax² + bx + c = 0 உடன் ஒப்பிட்டு a, b, c குறிகளுடன் எடுத்துப் பிரதியிடவும்.",
        memoryTip: "கூடுதல் = −b/a (மைனஸ்), பெருக்கல் = +c/a (பிளஸ்). சமன்பாடு = x² − (கூடுதல்)x + பெருக்கல் = 0."
      },
      {
        title: "அணிகள்: பெருக்கல் & நிரை-நிரல் மாற்று அணி",
        rule: "A(m×n) · B(n×p) = AB(m×p) | (AB)ᵀ = Bᵀ Aᵀ",
        usedIn: "பயிற்சி 3.17–3.19 (2M, 5M): அணி வரிசை, (AB)ᵀ = Bᵀ Aᵀ சரிபார்ப்பு.",
        ifLikeThis: "AB பெருக்க உள் எண்கள் (n = n) சமமாக இருக்க வேண்டும்; விடை வரிசை வெளி எண்கள் (m × p).",
        howToUse: "முதல் அணியின் நிரையை (Row →) இரண்டாம் அணியின் நிரலால் (Column ↓) பெருக்கவும்.",
        memoryTip: "நிரை × நிரல் (L-வடிவம்). (AB)ᵀ எடுக்கும்போது வரிசை தலைகீழாக BᵀAᵀ என மாறும்!"
      },
      {
        title: "இருபடி வரைபடங்கள் (8 மதிப்பெண் கட்டாய வினா)",
        rule: "y = ax² + bx + c பரவளையம் வரைக; கொடுக்கப்பட்ட சமன்பாட்டைக் கழித்து நேர்க்கோடு y = mx + k காண்க",
        usedIn: "பயிற்சி 3.15 & 3.16 (8M வரைபடம்): பரவளையம் & தீர்வுகளின் தன்மை.",
        ifLikeThis: "அதே சமன்பாடு (x²−9=0) எனில் கோடு y = 0 (X-அச்சு). வேறு சமன்பாடு எனில் கழித்து வரும் நேர்க்கோட்டையும் வரைந்து வெட்டுப்புள்ளிகளின் x-மதிப்பை எழுதவும்.",
        howToUse: "x மதிப்பு (-4 முதல் +4) அட்டவணை போட்டு U-வளைவரை வரைந்து, நேர்க்கோடு வெட்டும் புள்ளிகளின் x-ஆயத்தொலைவுகளைக் குறிக்கவும்.",
        memoryTip: "2 வெட்டு → மெய் & சமமில்லா மூலங்கள்; 1 தொடுதல் → மெய் & சமம்; வெட்டவில்லை → மெய் மூலங்கள் இல்லை!"
      }
    ],
    4: [
      {
        title: "வடிவொத்த முக்கோணம் வரைதல்: அளவு காரணி < 1 vs > 1",
        rule: "விகிதம் p/q: p/q < 1 எனில் புதிய Δ உள்ளே அமையும் | p/q > 1 எனில் புதிய Δ வெளியே (பெரிதாக) அமையும்",
        usedIn: "பயிற்சி 4.1 (8M செய்முறை வடிவியல்): 3/5, 2/3, 7/4, 5/3 போன்ற வடிவொத்த முக்கோணங்கள்.",
        ifLikeThis: "பின்னத்தைப் பாருங்கள்: தொகுதி < பகுதி (3/5 < 1) → உள்ளே அமையும் படம் (பெரிய பகுதி 5-ஐ R உடன் இணைத்து, 3-ல் இணைகோடு). தொகுதி > பகுதி (7/4 > 1) → வெளியே அமையும் படம் (பக்கங்களை நீட்டி, 4-ஐ C உடன் இணைத்து, 7-ல் இணைகோடு)!",
        howToUse: "1) ΔABC வரைக. 2) BX குறுங்கோணக் கதிரில் பெரிய எண் அளவு விற்கள் வெட்டுக. 3) எப்போதும் பகுதி (Denominator) எண்ணை முதலில் C உடன் இணைக்கவும்! 4) தொகுதி எண்ணிலிருந்து இணைகோடு வரைக.",
        visualSvg: SVG_GEO_SCALE_DECISION,
        memoryTip: "பகுதி (கீழ் எண்) எப்போதும் முதல் முனையுடன் இணையும்! (<1 உள்ளே, >1 வெளியே!)"
      },
      {
        title: "வெளிப்புள்ளியிலிருந்து வட்டத்திற்கு இரு தொடுகோடுகள் (8M)",
        rule: "மையத் தொலைவு OP = d > r | OP-ஐ M-ல் இருசமக்கூறிட்டு வட்டம் வரைந்தால் வெட்டும் புள்ளிகள் A, B; PA = PB = √(d² − r²)",
        usedIn: "பயிற்சி 4.4 (8M செய்முறை வடிவியல்): இரு தொடுகோடுகள் வரைந்து நீளம் சரிபார்த்தல்.",
        ifLikeThis: "ஆரம் r மற்றும் மையத்திலிருந்து தொலைவு d கொடுத்தால் → இரு தொடுகோடுகள் படம். வட்டத்தின் மீது ஒரு புள்ளி மட்டும் கொடுத்தால் → ஒற்றைத் தொடுகோடு.",
        howToUse: "வட்டம் வரைந்து OP = d குறிக்கவும். OP-க்கு மையக்குத்துக்கோடு வரைந்து M கண்டறிந்து, MO ஆரத்தில் மற்றொரு வட்டம் வரைந்து A, B வெட்டி PA, PB இணைக்கவும்.",
        visualSvg: SVG_GEO_TANGENT_DECISION,
        memoryTip: "வட்டம் → OP கோடு → இருசமக்கூறு M → 2-ம் வட்டம் A, B → PA, PB இணைத்து √(d²−r²) சரிபார்!"
      },
      {
        title: "அடிப்படை விகிதசமத் தேற்றம் (தேல்ஸ் தேற்றம் / BPT)",
        rule: "ΔABC-ல் DE ∥ BC எனில் AD / DB = AE / EC",
        usedIn: "பயிற்சி 4.2 (5M தேற்றம் & 2M விகிதக் கணக்குகள்).",
        ifLikeThis: "முக்கோணத்தில் ஒரு பக்கத்திற்கு இணைகோடு (∥) கொடுத்தால் → உடனே தேல்ஸ் தேற்றம் (BPT)!",
        howToUse: "நிரூபணத்தில்: DE ∥ BC என்பதால் AAA வடிவொத்த விதியில் ΔADE ~ ΔABC எனக் காட்டி, AD/AB = AE/AC-ஐப் பிரித்து பெருக்கி நீக்கவும்.",
        memoryTip: "முக்கோணத்தில் இணைகோடு = இரு பக்க விகிதங்கள் சமம் (மேல்/கீழ் = மேல்/கீழ்)!"
      },
      {
        title: "கோண இருசமவெட்டித் தேற்றம் (ABT) & பிதாகரஸ் தேற்றம்",
        rule: "ABT: BD/DC = AB/AC | பிதாகரஸ்: கர்ணம்² = பக்கம்₁² + பக்கம்₂²",
        usedIn: "பயிற்சி 4.2 & 4.3 (5M தேற்றங்கள் & 2M/5M கணக்குகள்).",
        ifLikeThis: "'கோண இருசமவெட்டி' எனில் ABT. 'செங்கோண முக்கோணம் / 90° / ஏணி / நாண்' எனில் பிதாகரஸ்!",
        howToUse: "ABT நிரூபணம்: CE ∥ DA வரைந்து AE = AC எனக் காட்டி BPT பயன்படுத்துக. பிதாகரஸ்: BD ⊥ AC வரைந்து இரு வடிவொத்த முக்கோணங்களைக் கூட்டுக.",
        memoryTip: "ABT = ஒரு இணைகோடு + BPT. பிதாகரஸ் = ஒரு குத்துக்கோடு BD ⊥ AC + இரு சமன்பாடு கூட்டல்!"
      },
      {
        title: "மாற்று வட்டத்துண்டுத் தேற்றம் & ஆரம் ⊥ தொடுகோடு",
        rule: "தொடுகோடு–நாண் கோணம் = மாற்று வட்டத்துண்டுக் கோணம் | ஆரம் ⊥ தொடுகோடு (90°)",
        usedIn: "பயிற்சி 4.4 (5M தேற்றம் & 2M/5M வட்டக் கணக்குகள்).",
        ifLikeThis: "தொடுகோடு + உள்ளே முக்கோணம் எனில் மாற்று வட்டத்துண்டுத் தேற்றம். நாண் நீளம் + ஆரம் கொடுத்து தொடுகோடு நீளம் கேட்டால் ஆரம் ⊥ தொடுகோடு + பிதாகரஸ்!",
        howToUse: "தொடுபுள்ளி வழியே விட்டம் வரைந்து அரைவட்டக் கோணம் 90° & ஆரம்-தொடுகோடு 90° பயன்படுத்தவும்.",
        memoryTip: "விட்டம் தரும் 90° + தொடுகோடு தரும் 90° → பொதுக் கோணத்தைக் கழிக்கவும்!"
      }
    ],
    5: [
      {
        title: "முக்கோணம் & நாற்கரப் பரப்பளவு (ஷூலேஸ் சூத்திரம்)",
        rule: "பரப்பளவு = ½ | (x₁y₂ + x₂y₃ + ... + xₙy₁) − (y₁x₂ + y₂x₃ + ... + yₙx₁) |",
        usedIn: "பயிற்சி 5.1 (1M, 2M, 5M Q1): முக்கோணப் பரப்பு, நாற்கரப் பரப்பு, ஒரே கோடமைந்த புள்ளிகள் (பரப்பு = 0).",
        ifLikeThis: "3 புள்ளிகள் → முக்கோணம் (ஒரே கோடு எனில் பரப்பு = 0). 4 புள்ளிகள் → நாற்கரம்! கண்டிப்பாக கரடுமுரடான வரைபடம் வரைந்து கடிகார எதிர் எல்லை வரிசையில் (எ.கா: A→B→D→C) எடுக்கவும்!",
        howToUse: "புள்ளிகளை அட்டவணையில் எழுதி முதல் புள்ளியை இறுதியில் மீண்டும் எழுதவும். கீழ்நோக்கு மூலைவிட்டக் கூடுதல் (S₁) − மேல்நோக்கு கூடுதல் (S₂), மட்டு மதிப்பு எடுத்து 2-ஆல் வகுக்கவும்.",
        memoryTip: "முதல் புள்ளியைக் கடைசியில் திரும்ப எழுது! கீழ் − மேல், மட்டு மதிப்பு, அரை!"
      },
      {
        title: "சாய்வு (m), இணை & செங்குத்துக் கோடுகள்",
        rule: "m = tan θ = (y₂−y₁)/(x₂−x₁) = −a/b | இணை: m₁ = m₂ | செங்குத்து: m₁·m₂ = −1",
        usedIn: "பயிற்சி 5.2 (1M, 2M, 5M): செங்கோண முக்கோணம், இணைகரம், மையக்குத்துக்கோடு சமன்பாடு.",
        ifLikeThis: "சாய்வுக் கோணம் θ → tan θ. 2 புள்ளிகள் → (y₂−y₁)/(x₂−x₁). சமன்பாடு ax+by+c=0 → −a/b. செங்குத்துக்கோடு → சாய்வைத் தலைகீழாக்கி குறி மாற்றவும் (m₂ = −1/m₁)!",
        howToUse: "மையக்குத்துக்கோடு காண: 1) AB நடுப்புள்ளி M. 2) AB சாய்வு m₁. 3) செங்குத்துச் சாய்வு m₂ = −1/m₁. 4) y − y₁ = m₂(x − x₁) சமன்பாடு.",
        memoryTip: "செங்குத்துச் சாய்வு = தலைகீழ் + குறி மாற்றம் (எ.கா: −3/5 → +5/3)!"
      },
      {
        title: "நேர்க்கோட்டுச் சமன்பாட்டின் 4 வடிவங்கள்",
        rule: "1) y = mx + c | 2) y − y₁ = m(x − x₁) | 3) (y−y₁)/(y₂−y₁) = (x−x₁)/(x₂−x₁) | 4) x/a + y/b = 1",
        usedIn: "பயிற்சி 5.3 & 5.4 (2M, 5M): நேர்க்கோட்டுச் சமன்பாடு, நடுக்கோடு, குத்துக்கோடு.",
        ifLikeThis: "m, c கொடுத்தால் வடிவம் 1. ஒரு புள்ளி, சாய்வு m கொடுத்தால் வடிவம் 2. 2 புள்ளிகள் கொடுத்தால் வடிவம் 3. வெட்டுத்துண்டுகள் a, b கொடுத்தால் வடிவம் 4.",
        howToUse: "தரவுகளுக்கு ஏற்ற வடிவத்தில் பிரதியிட்டு ax + by + c = 0 வடிவில் (x கெழு மிகையாக) எழுதவும்.",
        memoryTip: "(m, c)→y=mx+c | (புள்ளி, m)→புள்ளி-சாய்வு | (2 புள்ளி)→இருபுள்ளி | (a, b)→x/a+y/b=1."
      }
    ],
    6: [
      {
        title: "1. ஆறு முக்கிய முக்கோணவியல் விகிதங்கள்",
        rule: `sin θ = எதிர்பக்கம் / கர்ணம் (P/H) &nbsp;|&nbsp; cos θ = அடுத்துள்ள பக்கம் / கர்ணம் (B/H) &nbsp;|&nbsp; tan θ = எதிர்பக்கம் / அடுத்துள்ள பக்கம் (P/B)<br>cosec θ = கர்ணம் / எதிர்பக்கம் (H/P) &nbsp;|&nbsp; sec θ = கர்ணம் / அடுத்துள்ள பக்கம் (H/B) &nbsp;|&nbsp; cot θ = அடுத்துள்ள பக்கம் / எதிர்பக்கம் (B/P)`,
        usedIn: "பயிற்சி 6.1–6.4 (1M, 2M, 5M): செங்கோண முக்கோணப் பக்கங்கள் & உயரங்கள்/தொலைவுகள்.",
        ifLikeThis: "செங்கோண முக்கோணத்தின் இரு பக்கங்கள் கொடுத்து sin θ, cos θ, tan θ போன்ற விகிதங்கள் கேட்டால்.",
        howToUse: "முதலில் கோணம் θ-ஐக் குறிக்கவும்! θ-க்கு நேர் எதிரே உள்ள பக்கம் P (எதிர்பக்கம்), θ-வை ஒட்டிய பக்கம் B (அடுத்துள்ள பக்கம்), 90°-க்கு எதிரே உள்ள நீளமான பக்கம் H (கர்ணம்).",
        visualSvg: SVG_TRIG_RIGHT_TRIANGLE,
        memoryTip: "SOH-CAH-TOA & P/H, B/H, P/B: sin = P/H, cos = B/H, tan = P/B. இவற்றைத் தலைகீழாகத் திருப்பினால் cosec = H/P, sec = H/B, cot = B/P கிடைக்கும்!"
      },
      {
        title: "2. தலைகீழி & விகிதச் சூத்திரங்கள்",
        rule: `sin θ = 1 / cosec θ &nbsp;↔&nbsp; cosec θ = 1 / sin θ<br>cos θ = 1 / sec θ &nbsp;↔&nbsp; sec θ = 1 / cos θ<br>tan θ = 1 / cot θ &nbsp;↔&nbsp; cot θ = 1 / tan θ<br><b>விகிதம்:</b> tan θ = sin θ / cos θ &nbsp;|&nbsp; cot θ = cos θ / sin θ`,
        usedIn: "பயிற்சி 6.1 (1M, 2M, 5M): தெரியாத விகிதம் காணுதல் & sin, cos வடிவத்திற்கு மாற்றுதல்.",
        ifLikeThis: "ஒரு விகிதம் (எ.கா. sin θ = 3/5) கொடுத்து அதன் தலைகீழி (cosec θ) கேட்டால் அல்லது sec/cosec/tan/cot சுருக்க வேண்டும் எனில்.",
        howToUse: "பின்னத்தைத் தலைகீழாகத் திருப்பவும்! sin θ = 3/5 ⇒ cosec θ = 5/3. ஒரு விகிதத்தையும் அதன் தலைகீழியையும் பெருக்கினால் எப்போதும் 1 கிடைக்கும்.",
        memoryTip: "S ↔ C ஜோடி விதி! 'S' எழுத்து 'S'-உடன் சேராது — sin ஜோடி cosec; cos ஜோடி sec! tan மற்றும் cot இரண்டும் 't' ஜோடிகள்!"
      },
      {
        title: "3. 3 அடிப்படை முற்றொருமைகள் & அடையாள அட்டவணை (பொதுத்தேர்வு)",
        rule: `<b>1)</b> sin²θ + cos²θ = 1 &nbsp;|&nbsp; <b>2)</b> 1 + tan²θ = sec²θ &nbsp;|&nbsp; <b>3)</b> 1 + cot²θ = cosec²θ
          <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:11.5px; font-family:inherit;">
            <tr style="background:rgba(37,99,235,0.14);"><th style="border:1px solid rgba(148,163,184,0.45); padding:4px 6px; text-align:left;">வினாவில் உள்ள உறுப்பு</th><th style="border:1px solid rgba(148,163,184,0.45); padding:4px 6px; text-align:left;">பயன்படுத்தும் சூத்திரம் / விடை</th></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">sin²θ + cos²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">சூத்திரம் 1 (= 1)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">1 + tan²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">சூத்திரம் 2 (= sec²θ)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">1 + cot²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">சூத்திரம் 3 (= cosec²θ)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">sec²θ − tan²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">சூத்திரம் 2 (= 1)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">cosec²θ − cot²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">சூத்திரம் 3 (= 1)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">1 − sin²θ &nbsp;/&nbsp; 1 − cos²θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">cos²θ &nbsp;/&nbsp; sin²θ</td></tr>
          </table>`,
        usedIn: "பயிற்சி 6.1 (1M, 2M, 5M): 'சுருக்குக' & 'நிரூபிக்க' கணக்குகள்.",
        ifLikeThis: "sin³θ, cos³θ வந்தால் பொதுக் காரணி எடுத்து sin²θ = 1 − cos²θ பிரதியிடவும். √[(1+cosθ)/(1−cosθ)] வந்தால் இணைக் காரணி (1+cosθ)-ஆல் பெருக்கவும்.",
        howToUse: "சிக்கலான பக்கத்தை (LHS) எடுத்து, அட்டவணையில் உள்ள உறுப்பை அடையாளம் காணுங்கள். வழி தெரியாவிட்டால் எல்லாவற்றையும் sin θ, cos θ ஆக மாற்றவும்!",
        memoryTip: "S+C=1, 1+T=S (sec), 1+Cot=Cosec! 'co-' இரட்டையர்கள் ஒன்றாக இருப்பார்கள் (1+cot² = cosec²). நிரூபணத்தில் தடுமாறினால் sin, cos ஆக மாற்றவும்!"
      },
      {
        title: "4. நிரப்புக் கோணச் சூத்திரங்கள் (90° − θ)",
        rule: `sin(90° − θ) = cos θ &nbsp;|&nbsp; cos(90° − θ) = sin θ<br>tan(90° − θ) = cot θ &nbsp;|&nbsp; cot(90° − θ) = tan θ<br>sec(90° − θ) = cosec θ &nbsp;|&nbsp; cosec(90° − θ) = sec θ`,
        usedIn: "1M & 2M பொதுத்தேர்வு: கூடுதல் 90° வரும் கோணக் கணக்குகள் (எ.கா. sin 35° / cos 55°).",
        ifLikeThis: "வினாவில் (90° − θ) வந்தால் அல்லது இரு கோணங்களின் கூடுதல் 90° ஆக இருந்தால் (25° + 65° = 90°).",
        howToUse: "நிரப்புக் கோணங்களின் கூடுதல் 90°. இரு கோணங்களில் ஒன்றை மட்டும் (90° − θ) என மாற்றினால் இரண்டும் சமமாகி நீங்கும்!",
        memoryTip: "'co-' சேர் அல்லது நீக்கு! (90° − θ) வரும்போது sin ↔ cos, tan ↔ cot, sec ↔ cosec எனத் தன் 'co-' ஜோடியாக மாறும்!"
      },
      {
        title: "5. திட்டக் கோண அட்டவணை (0°, 30°, 45°, 60°, 90°)",
        rule: `<div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse; font-size:11.5px; text-align:center; font-family:inherit;">
            <tr style="background:rgba(37,99,235,0.14);"><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">θ</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">0°</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">30°</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">45°</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">60°</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px;">90°</th></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">sin θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">0</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/√2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√3/2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">cos θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√3/2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/√2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">0</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">tan θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">0</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">∞ (இல்லை)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">cosec θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">∞</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">2/√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">sec θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">2/√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">2</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">∞</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px; font-weight:800;">cot θ</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">∞</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">1/√3</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px;">0</td></tr>
          </table></div>`,
        usedIn: "பயிற்சி 6.1–6.4 (1M, 2M, 5M): மதிப்புக் கணக்குகள் (tan 60° + cos 60°) & உயரங்களும் தொலைவுகளும்.",
        ifLikeThis: "30°, 45°, 60° கணக்குகளில் 90% tan θ பயன்படும்: tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.",
        howToUse: "எடுத்துக்காட்டு: tan 60° + cos 60° = √3 + 1/2. வார்த்தைக் கணக்குகளில் செங்கோண முக்கோணம் வரைந்து tan θ பிரதியிடவும்.",
        memoryTip: "√0/2, √1/2, √2/2, √3/2, √4/2 = sin θ! திருப்பி எழுத cos θ; வகுக்க tan θ; தலைகீழாகத் திருப்ப cosec, sec, cot!"
      },
      {
        title: "6. ஏற்றக்கோணம் vs இறக்கக்கோணம்",
        rule: "இறக்கக்கோணம் (மேலிருந்து கீழே) = ஏற்றக்கோணம் (ஒன்றுவிட்ட உள்கோணங்கள் சமம்) | tan θ = உயரம் / தொலைவு",
        usedIn: "பயிற்சி 6.2–6.4 (2M, 5M): பாறை, கோபுரம், கலங்கரை விளக்கம், கார்/கப்பல் கணக்குகள்.",
        ifLikeThis: "மேலே பார்த்தால் ஏற்றக்கோணம். பாறை/கோபுர உச்சியிலிருந்து கீழே பார்த்தால் → மேலே கிடைமட்டக் கோடு வரைந்து இறக்கக்கோணம் θ குறித்து, கீழ் முனைக்கு மாற்றவும்!",
        howToUse: "செங்குத்து உயரம் AB, தரைத் தொலைவு BC வரைந்து tan θ = AB / BC எனத் தீர்க்கவும் (சாய்வுக் கயிறு/ஏணி எனில் மட்டும் sin/cos).",
        visualSvg: SVG_TRIG_ELEV_DEP_FORMULA,
        memoryTip: "உயரம் + தரை = TAN! சாய்வு கயிறு/ஏணி (கர்ணம்) = SIN அல்லது COS!"
      },
      {
        title: "7. பிதாகரஸ் தேற்றம் (விடுபட்ட பக்கம் காணுதல்)",
        rule: `H² = P² + B² &nbsp;⇒&nbsp; H = √(P² + B²), &nbsp; P = √(H² − B²), &nbsp; B = √(H² − P²)`,
        usedIn: "பயிற்சி 6.1 (1M, 2M): செங்கோண முக்கோணத்தின் இரு பக்கங்கள் கொடுக்கப்பட்டு 3-வது பக்கம் தேவைப்படும் போது.",
        ifLikeThis: "P = 3 செ.மீ, B = 4 செ.மீ என இரு பக்கங்கள் கொடுத்து கர்ணம் H கேட்டால்.",
        howToUse: "எடுத்துக்காட்டு: H² = 3² + 4² = 9 + 16 = 25 ⇒ H = √25 = 5 செ.மீ.",
        memoryTip: "90°-க்கு எதிரே உள்ள கர்ணம் (H) எப்போதும் மிக நீளமான பக்கம்! (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25) மும்மைகளை நினைவில் வைத்தால் 1 நொடியில் விடை!"
      },
      {
        title: "8. எந்தச் சூத்திரம் பயன்படுத்த வேண்டும்? + தேர்வு எடுத்துக்காட்டுகள்",
        rule: `<table style="width:100%; border-collapse:collapse; font-size:11.5px; font-family:inherit;">
            <tr style="background:rgba(37,99,235,0.14);"><th style="border:1px solid rgba(148,163,184,0.45); padding:3px 6px; text-align:left;">வினா வகை</th><th style="border:1px solid rgba(148,163,184,0.45); padding:3px 6px; text-align:left;">பயன்படுத்தும் சூத்திரம்</th></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">பக்கங்கள் கொடுத்து sin/cos/tan கேட்டால்</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">P/H, B/H, P/B விகிதங்கள்</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">மற்றொரு விகிதம் கேட்டால்</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">தலைகீழி சூத்திரம் (1/sin θ...)</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">கோவை சுருக்க (² உறுப்புகள்)</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">3 அடிப்படை முற்றொருமைகள்</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">sin 30°, cos 60° மதிப்பு கேட்டால்</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">திட்டக் கோண அட்டவணை</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">sin(90° − θ) அல்லது கூடுதல் 90°</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">நிரப்புக் கோணச் சூத்திரம்</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">முற்றொருமை நிரூபிக்க</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">sin மற்றும் cos-ஆக மாற்றுக</td></tr>
            <tr><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">முக்கோணத்தின் 3-வது பக்கம் காண</td><td style="border:1px solid rgba(148,163,184,0.4); padding:3px 6px;">பிதாகரஸ் தேற்றம் (H² = P² + B²)</td></tr>
          </table>`,
        usedIn: "அனைத்து 1M, 2M & 5M பொதுத்தேர்வு முக்கோணவியல் வினாக்கள்.",
        ifLikeThis: "எ.கா 1: sin θ = 3/5 எனில் cos θ = ? ⇒ sin²θ + cos²θ = 1 ⇒ cos²θ = 1 − 9/25 = 16/25 ⇒ cos θ = 4/5! | எ.கா 2: sec²θ − tan²θ = 1 | எ.கா 3: tan 60° + cos 60° = √3 + 1/2.",
        howToUse: "வினாவை 5 நொடிகளில் பாருங்கள்: (அ) பக்கங்கள், (ஆ) 30°/45°/60°, (இ) 90°−θ, (ஈ) வர்க்க முற்றொருமை / நிரூபிக்க ஆகியவற்றில் எது என அடையாளம் காணுங்கள்.",
        memoryTip: "3-படி சோதனை: (1) 0°..90° கோணமா? → அட்டவணை! (2) கூடுதல் 90°? → நிரப்புக் கோணம்! (3) ² அல்லது 'நிரூபிக்க'? → முற்றொருமை / sin, cos!"
      },
      {
        title: "9. இறுதிச் சூத்திரத் திருப்புதல் தாள் & 5-வினா சுயசோதனை",
        rule: `<b>விகிதங்கள்:</b> sin = P/H, cos = B/H, tan = P/B | cosec = H/P, sec = H/B, cot = B/P<br><b>முற்றொருமைகள்:</b> sin²θ + cos²θ = 1 | sec²θ − tan²θ = 1 | cosec²θ − cot²θ = 1<br><b>நிரப்புக் கோணம்:</b> sin(90° − θ) = cos θ | tan(90° − θ) = cot θ | sec(90° − θ) = cosec θ<br><b>பிதாகரஸ்:</b> H² = P² + B²`,
        usedIn: "தேர்வுக்கு முன் 2 நிமிடத் திருப்புதல் + 5-வினா மாணவர் சுயசோதனை!",
        ifLikeThis: "உங்கள் புரிதலைச் சோதிக்க மேலே உள்ள '🧪 சூத்திரம் தேடும் பயிற்சி' பொத்தானைத் தட்டி 5 முக்கோணவியல் சுயசோதனை வினாக்களுக்கும் விடையளியுங்கள்!",
        howToUse: "தேர்வுத் தாளில் முதலில் சரியான சூத்திரத்தைத் தெளிவாக எழுதுங்கள் (1 மதிப்பெண் உறுதி!), பிறகு பிரதியிட்டு விடையைக் கட்டமிடுங்கள்.",
        memoryTip: "தேர்வு 3-படி மந்திரம்: துப்பு வார்த்தையைக் காண் → முதலில் சூத்திரத்தை எழுது → சரிபார் (குறுங்கோணத்திற்கு sin, cos எப்போதும் ≤ 1)!"
      }
    ],
    7: [
      {
        title: "உருளை & உள்ளீடற்ற உருளை",
        rule: "திண்மம்: CSA = 2πrh, TSA = 2πr(h+r), கனஅளவு = πr²h | உள்ளீடற்ற: CSA = 2π(R+r)h, கனஅளவு = π(R²−r²)h",
        usedIn: "பயிற்சி 7.1 & 7.2 (2M, 5M): உருளை டிரம், குழாய், சாலை உருளை.",
        ifLikeThis: "விட்டம் d கொடுத்தால் முதலில் ஆரம் r = d/2 காண்க! தடிமன் கொண்ட குழாய் எனில் R = r + தடிமன்.",
        howToUse: "π = 3.14 எனக் கொடுத்தால் மட்டும் 3.14, இல்லையெனில் 22/7 பயன்படுத்தவும்.",
        memoryTip: "CSA = அடிச்சுற்றளவு(2πr) × h; கனஅளவு = அடிப்பரப்பு(πr²) × h!"
      },
      {
        title: "கூம்பு & கூம்பின் இடைக்கண்டம் (Frustum)",
        rule: "கூம்பு: l = √(r²+h²), CSA = πrl, Vol = ⅓πr²h | இடைக்கண்டம்: l = √[h²+(R−r)²], CSA = π(R+r)l, Vol = ⅓πh(R²+r²+Rr)",
        usedIn: "பயிற்சி 7.1–7.3 (2M, 5M): கூம்புக் கூடாரம், வாளி (இடைக்கண்டம்), பம்பரம்.",
        ifLikeThis: "உயரம் h மட்டும் கொடுத்து CSA கேட்டால் முதலில் சாயுயரம் l = √(r²+h²) காண்க! வாளி/இரு ஆரங்கள் R, r எனில் இடைக்கண்டம்.",
        howToUse: "உயரம் h மற்றும் சாயுயரம் l-ஐக் குழப்ப வேண்டாம். கூடாரத் துணிக்கு வளைபரப்பு (CSA) மட்டும் எடுங்கள்.",
        memoryTip: "கூம்பு கனஅளவு = உருளையில் 1/3 பங்கு! இடைக்கண்டம்: r-க்கு பதில் (R+r), r²-க்கு பதில் (R²+r²+Rr)!"
      },
      {
        title: "கோளம், உள்ளீடற்ற கோளம் & அரைக்கோளம்",
        rule: "கோளம்: TSA = 4πr², Vol = (4/3)πr³ | திண்ம அரைக்கோளம்: CSA = 2πr², TSA = 3πr², Vol = (2/3)πr³",
        usedIn: "பயிற்சி 7.1–7.3 (1M, 2M, 5M): பொம்மை, கோளம் உருக்கி வார்த்தல்.",
        ifLikeThis: "திண்ம அரைக்கோள மொத்தப் பரப்பு TSA = 3πr² (மேல் வட்டம் சேரும்). உள்ளீடற்ற அரைக்கோளம் TSA = π(3R² + r²).",
        howToUse: "கோளத்தின் பாதி அரைக்கோளம்: CSA 4→2, கனஅளவு 4/3→2/3, TSA மட்டும் 2+1 = 3πr².",
        memoryTip: "கோளம்: 4πr² & (4/3)πr³. அரைக்கோளம்: CSA=2πr², TSA=3πr², Vol=(2/3)πr³!"
      },
      {
        title: "இணைந்த உருவங்கள் & உருக்கி வார்த்தல் விதி",
        rule: "மொத்த கனஅளவு = V₁ + V₂ | வெளிப் பரப்பு = CSA₁ + CSA₂ | உருக்கி வார்த்தல்: n × V(சிறியது) = V(பெரியது)",
        usedIn: "பயிற்சி 7.3 & 7.4 (5M கட்டாய வினா): பொம்மை, கூடாரம், சிறிய கோளங்கள் எண்ணிக்கை n.",
        ifLikeThis: "'உருக்கி வார்த்தால்' → இரு பக்க கனஅளவைச் சமப்படுத்தி π-ஐ உடனே நீக்கவும்! இணைந்த உருவப் பரப்பில் உள்ளே மறைந்த வட்ட முகத்தைக் கூட்டக் கூடாது.",
        howToUse: "n = [(4/3)πR³] / [(4/3)πr³] = (R/r)³. கனம் எடுக்கும் முன் R/r வகுக்கவும்!",
        memoryTip: "உருக்குதல் = கனஅளவு சமம் + π கேன்சல்! பரப்பளவு = வெளியே தெரியும் வளைபரப்பு மட்டும்!"
      }
    ],
    8: [
      {
        title: "வீச்சு, விலக்க வர்க்கச் சராசரி & திட்டவிலக்கம் (σ)",
        rule: "வீச்சு = L − S | வீச்சுக்கெழு = (L − S)/(L + S) | σ = √[Σ(x − x̄)² / n] | முதல் n இயல் எண்கள்: σ = √[(n² − 1)/12]",
        usedIn: "பயிற்சி 8.1 (1M, 2M, 5M): வீச்சு, திட்டவிலக்கம், முதல் 21 இயல் எண்களின் திட்டவிலக்கம்.",
        ifLikeThis: "'முதல் n இயல் எண்கள்' → நேரடியாக √[(n²−1)/12]. சராசரி x̄ முழு எண்ணானால் d = x − x̄ முறை; தசமமானால் ஊகச் சராசரி முறை!",
        howToUse: "x̄ = Σx/n கண்டு, d = x − x̄, d² அட்டவணை போட்டு Σd² / n-ன் வர்க்கமூலம் காண்க. விலக்க வர்க்கச் சராசரி = σ².",
        memoryTip: "1..n திட்டவிலக்கம்: √[(n² − 1)/12]! எல்லா மதிப்புடனும் k கூட்ட/கழிக்க σ மாறாது; ×/÷ செய்தால் σ-வும் ×/÷ ஆகும்!"
      },
      {
        title: "மாறுபாட்டுக் கெழு (C.V.) — நிலைத்தன்மைச் சோதனை",
        rule: "C.V. = (σ / x̄) × 100%",
        usedIn: "பயிற்சி 8.1 (5M): 'யார் அதிக நிலைத்தன்மை (Consistency) கொண்டவர்?' (மாணவர் A vs B).",
        ifLikeThis: "'யார் அதிக நிலைத்தன்மை / சீரான செயல்திறன்?' எனக் கேட்டால் → இருவருக்கும் C.V. கண்டு எது குறைவோ அவரே அதிக நிலைத்தன்மை!",
        howToUse: "ஒவ்வொருவருக்கும் சராசரி x̄, திட்டவிலக்கம் σ கண்டு C.V. = (σ/x̄)×100 கணக்கிட்டு ஒப்பிடுக.",
        memoryTip: "குறைந்த C.V. = குறைந்த மாறுபாடு = அதிக நிலைத்தன்மை!"
      },
      {
        title: "நிகழ்தகவு & கூட்டல் தேற்றம்",
        rule: "P(A) = n(A)/n(S) | P(A') = 1 − P(A) | P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
        usedIn: "பயிற்சி 8.3 & 8.4 (1M, 2M, 5M): இரு பகடைகள், 52 சீட்டுகள், நாணயங்கள், 'அல்லது' கணக்குகள்.",
        ifLikeThis: "'அல்லது (OR)' வந்தால் பொது உறுப்புகள் A ∩ B உள்ளதா எனப் பார்க்கவும்! ஒன்றையொன்று விலக்கா நிகழ்ச்சி அல்ல எனில் கண்டிப்பாக P(A ∩ B)-ஐக் கழிக்கவும்!",
        howToUse: "1) n(S) எழுதுக (2 பகடை = 36, சீட்டு = 52). 2) A, B, A∩B உறுப்புகள் எழுதுக. 3) P(A∪B) சூத்திரம் போட்டு எளிய பின்னமாகச் சுருக்குக.",
        memoryTip: "'அல்லது' = சேர்ப்பு (+) கழித்தல் பொது (∩). 'மற்றும்' = வெட்டு (∩). இறுதிப் பின்னத்தை எப்போதும் சுருக்குக!"
      }
    ]
  };

  // --------------------------------------------------------------------------
  // 4. FULL TEACHING MODE BB FOR CH 5-8 MISSING/PLAIN BIG SUMS (EM + TM)
  // --------------------------------------------------------------------------
  function applyCh5To8Upgrades(em, tm) {
    // --- UNIT 5: 5_2_4 (Perpendicular Bisector) ---
    attachPairBB(em[5], tm[5], '5_2_4', {
      title: "கற்பித்தல் முறை • மையக்குத்துக்கோட்டின் சமன்பாடு (5x − 3y − 8 = 0)",
      engTitle: "Teaching Mode • Equation of Perpendicular Bisector (5x − 3y − 8 = 0)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: வினாவைப் புரிந்து கொள்ளுதல் & 3-படித் திட்டம்",
          badgeEn: "📌 Step 1: Understand the Question & 3-Step Plan",
          teacherTa: "மாணவர்களே, A(−4, 2) மற்றும் B(6, −4) ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் <b>மையக்குத்துக்கோட்டின் (Perpendicular Bisector)</b> சமன்பாட்டைக் காண வேண்டும்.",
          teacherEn: "Students, we need to find the equation of the <b>perpendicular bisector</b> of the line segment joining A(−4, 2) and B(6, −4).",
          formulaTa: "1) நடுப்புள்ளி M = [(x₁+x₂)/2, (y₁+y₂)/2]  |  2) செங்குத்துச் சாய்வு m₂ = −1/m₁  |  3) y − y₁ = m₂(x − x₁)",
          formulaEn: "1) Midpoint M = [(x₁+x₂)/2, (y₁+y₂)/2]  |  2) Perp. Slope m₂ = −1/m₁  |  3) y − y₁ = m₂(x − x₁)",
          whyTa: "'மையக்குத்துக் கோடு' என்றால் இரு வேலைகள்: (1) AB-யின் நடுப்புள்ளி வழியே செல்லும் (Bisector), (2) AB-க்குச் செங்குத்தாக இருக்கும் (Perpendicular)!",
          whyEn: "'Perpendicular Bisector' means two things: it passes through the MIDPOINT of AB (Bisector) AND is at 90° to AB (Perpendicular)!",
          audioTa: "படி 1: வினாவைப் புரிந்து கொள்வோம். A மைனஸ் 4, 2 மற்றும் B 6, மைனஸ் 4 ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் மையக்குத்துக்கோட்டின் சமன்பாட்டைக் காண வேண்டும். மையக்குத்துக் கோடு என்றால் நடுப்புள்ளி வழியே செல்லும் மற்றும் செங்குத்தாக இருக்கும்.",
          audioEn: "Step 1: Understand the question. We need the perpendicular bisector of AB joining A minus 4, 2 and B 6, minus 4. A perpendicular bisector passes through the midpoint of AB and is perpendicular to AB."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "📍 படி 2: AB-யின் நடுப்புள்ளி M காணுதல்",
          badgeEn: "📍 Step 2: Find Midpoint M of AB",
          teacherTa: "முதலில் AB-யின் நடுப்புள்ளி M-ஐக் காண்போம். இதுவே நம் கோடு செல்லும் புள்ளி (x₁, y₁) ஆகும்.",
          teacherEn: "First, find the midpoint M of AB. This gives us the point (x₁, y₁) that our bisector passes through.",
          bodyTa: `<div class="bb-line">A(−4, 2), B(6, −4)</div><div class="bb-line">M = [ (−4 + 6) / 2 , (2 + (−4)) / 2 ]</div><div class="bb-line">= [ 2 / 2 , −2 / 2 ] = <b style="color:#fde047; font-size:16px;">M(1, −1)</b></div>`,
          bodyEn: `<div class="bb-line">A(−4, 2), B(6, −4)</div><div class="bb-line">M = [ (−4 + 6) / 2 , (2 + (−4)) / 2 ]</div><div class="bb-line">= [ 2 / 2 , −2 / 2 ] = <b style="color:#fde047; font-size:16px;">M(1, −1)</b></div>`,
          audioTa: "படி 2: AB-யின் நடுப்புள்ளி M சமம் மைனஸ் 4 கூட்டல் 6 கீழ் 2, மற்றும் 2 கழித்தல் 4 கீழ் 2. எனவே M சமம் 1, மைனஸ் 1.",
          audioEn: "Step 2: Midpoint M of AB equals minus 4 plus 6 by 2, and 2 minus 4 by 2, which gives M equal to 1, minus 1."
        }),
        makeCalcStep({
          stepNum: 3,
          badgeTa: "📐 படி 3: AB சாய்வு m₁ & செங்குத்துச் சாய்வு m₂",
          badgeEn: "📐 Step 3: Slope of AB (m₁) & Perpendicular Slope (m₂)",
          boxClass: "bb-box-yellow",
          teacherTa: "கவனமாகக் கவனியுங்கள்! முதலில் AB-யின் சாய்வு m₁ காண்க. பிறகு செங்குத்துக் கோடு என்பதால் பின்னத்தைத் <b>தலைகீழாக்கி குறி மாற்றினால்</b> m₂ கிடைக்கும்!",
          teacherEn: "Watch carefully! First find slope m₁ of AB. Then, because our line is perpendicular, <b>flip the fraction and reverse the sign</b> to get m₂!",
          bodyTa: `<div class="bb-line">• AB சாய்வு m₁ = (y₂ − y₁) / (x₂ − x₁) = (−4 − 2) / (6 − (−4)) = −6 / 10 = <b style="color:#38bdf8;">−3 / 5</b></div><div class="bb-line" style="margin-top:6px;">• செங்குத்துச் சாய்வு m₂ = −1 / m₁ = −1 / (−3/5) = <b style="color:#fde047; font-size:16px;">5 / 3</b></div>`,
          bodyEn: `<div class="bb-line">• Slope of AB, m₁ = (−4 − 2) / (6 − (−4)) = −6 / 10 = <b style="color:#38bdf8;">−3 / 5</b></div><div class="bb-line" style="margin-top:6px;">• Perpendicular slope m₂ = −1 / m₁ = −1 / (−3/5) = <b style="color:#fde047; font-size:16px;">5 / 3</b></div>`,
          audioTa: "படி 3: AB சாய்வு m1 சமம் மைனஸ் 6 கீழ் 10 சமம் மைனஸ் 3 கீழ் 5. செங்குத்துக் கோட்டின் சாய்வு m2 சமம் மைனஸ் 1 கீழ் m1 சமம் 5 கீழ் 3.",
          audioEn: "Step 3: Slope of AB, m1 equals minus 6 by 10 equals minus 3 by 5. Perpendicular slope m2 equals minus 1 by m1 equals 5 by 3."
        }),
        makeCalcStep({
          stepNum: 4,
          badgeTa: "⭐ படி 4: புள்ளி-சாய்வு வடிவம் & இறுதிச் சமன்பாடு",
          badgeEn: "⭐ Step 4: Point-Slope Form & Final Equation",
          boxClass: "bb-box-green",
          teacherTa: "இப்போது நம்மிடம் புள்ளி M(1, −1) மற்றும் சாய்வு m₂ = 5/3 உள்ளது. புள்ளி-சாய்வு வடிவத்தில் பிரதியிடுவோம்!",
          teacherEn: "Now we have point M(1, −1) and slope m₂ = 5/3. Let us substitute into the Point-Slope form!",
          bodyTa: `<div class="bb-line">y − y₁ = m₂(x − x₁)</div><div class="bb-line">y − (−1) = (5/3)(x − 1)  ➔  3(y + 1) = 5(x − 1)</div><div class="bb-line">3y + 3 = 5x − 5  ➔  5x − 3y − 5 − 3 = 0</div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">இறுதி விடை: 5x − 3y − 8 = 0</div>`,
          bodyEn: `<div class="bb-line">y − y₁ = m₂(x − x₁)</div><div class="bb-line">y − (−1) = (5/3)(x − 1)  ➔  3(y + 1) = 5(x − 1)</div><div class="bb-line">3y + 3 = 5x − 5  ➔  5x − 3y − 5 − 3 = 0</div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Final Equation: 5x − 3y − 8 = 0</div>`,
          audioTa: "படி 4: y கழித்தல் மைனஸ் 1 சமம் 5 கீழ் 3 பெருக்கல் x கழித்தல் 1. குறுக்குப் பெருக்கல் செய்ய 3y கூட்டல் 3 சமம் 5x கழித்தல் 5. எனவே இறுதிச் சமன்பாடு 5x கழித்தல் 3y கழித்தல் 8 சமம் 0.",
          audioEn: "Step 4: y minus minus 1 equals 5 by 3 into x minus 1. Cross multiplying gives 3y plus 3 equals 5x minus 5. Rearranging gives the final equation: 5x minus 3y minus 8 equals 0."
        }),
        makeTipsStep({
          stepNum: 5,
          tipsTa: ["முதலில் AB நடுப்புள்ளி M காண வேண்டும் (பாதியாக்கி).", "AB-யின் சாய்வை நேராகப் பயன்படுத்தக் கூடாது; m₂ = −1/m₁ மாற்ற வேண்டும்.", "6 − (−4) = 6 + 4 = 10 என்பதில் குறி பிழை வராமல் கவனிக்கவும்.", "இறுதிச் சமன்பாட்டில் x-ன் கெழுவை மிகையாக (5x) வைத்து = 0 என முடிக்கவும்."],
          tipsEn: ["Always find Midpoint M first—the bisector passes through M, NOT A or B.", "Do not use slope m₁ directly; take negative reciprocal m₂ = −1/m₁.", "Watch the double negative in denominator: 6 − (−4) = 10.", "Write final straight line equation in ax + by + c = 0 form with positive x term."],
          audioTa: "படி 5: பொதுத்தேர்வுக் குறிப்புகள். நடுப்புள்ளி M காண்க, சாய்வை m2 சமம் மைனஸ் 1 கீழ் m1 என மாற்றுக, 5x கழித்தல் 3y கழித்தல் 8 சமம் 0 என எழுதுக.",
          audioEn: "Step 5: Exam tips. Find midpoint M, take negative reciprocal slope m2, watch signs, and write final equation in standard form."
        }),
        makeQuizStep({
          stepNum: 6,
          quiz: [
            { qTa: "AB-யின் நடுப்புள்ளி M என்ன?", qEn: "What is the midpoint M of AB?", optsTa: ["(1, 1)", "(1, −1)", "(−1, 1)"], optsEn: ["(1, 1)", "(1, −1)", "(−1, 1)"], ans: 1, expTa: "M = ((−4+6)/2, (2−4)/2) = (1, −1).", expEn: "M = ((−4+6)/2, (2−4)/2) = (1, −1)." },
            { qTa: "m₁ = −3/5 எனில் செங்குத்துச் சாய்வு m₂ என்ன?", qEn: "If m₁ = −3/5, what is the perpendicular slope m₂?", optsTa: ["−3/5", "3/5", "5/3"], optsEn: ["−3/5", "3/5", "5/3"], ans: 2, expTa: "தலைகீழாக்கி குறி மாற்ற m₂ = −1/(−3/5) = 5/3.", expEn: "Flip and change sign: m₂ = −1/(−3/5) = 5/3." },
            { qTa: "மையக்குத்துக்கோட்டின் இறுதிச் சமன்பாடு எது?", qEn: "What is the final equation of the perpendicular bisector?", optsTa: ["5x − 3y − 8 = 0", "3x + 5y + 2 = 0", "5x + 3y − 8 = 0"], optsEn: ["5x − 3y − 8 = 0", "3x + 5y + 2 = 0", "5x + 3y − 8 = 0"], ans: 0, expTa: "3(y+1) = 5(x−1) ➔ 5x − 3y − 8 = 0.", expEn: "3(y+1) = 5(x−1) ➔ 5x − 3y − 8 = 0." }
          ]
        })
      ]
    });

    // --- UNIT 5: u5_add_q3 (Triangle Area) ---
    attachPairBB(em[5], tm[5], 'u5_add_q3', {
      title: "கற்பித்தல் முறை • முக்கோணத்தின் பரப்பளவு (8 ச.அலகுகள்)",
      engTitle: "Teaching Mode • Area of Triangle (8 sq. units)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: வினா & முக்கோணப் பரப்பளவு சூத்திரம்",
          badgeEn: "📌 Step 1: Question & Area of Triangle Formula",
          teacherTa: "மாணவர்களே, A(1, 2), B(5, 2), C(3, 6) ஆகிய 3 முனைகள் கொண்ட முக்கோணத்தின் பரப்பளவை ஷூலேஸ் சூத்திரத்தால் காண்போம்.",
          teacherEn: "Students, let us find the area of triangle ABC with vertices A(1, 2), B(5, 2), C(3, 6) using the Shoelace Formula.",
          formulaTa: "பரப்பளவு = ½ | (x₁y₂ + x₂y₃ + x₃y₁) − (y₁x₂ + y₂x₃ + y₃x₁) |",
          formulaEn: "Area = ½ | (x₁y₂ + x₂y₃ + x₃y₁) − (y₁x₂ + y₂x₃ + y₃x₁) |",
          whyTa: "ஆயத்தொலைவுகள் கொடுத்தால் அடிப்பக்கம்-உயரம் தேடாமல் நேரடியாகப் பரப்பளவு காணலாம்!",
          whyEn: "With coordinates given, Shoelace Formula directly calculates area without needing base and height!",
          audioTa: "படி 1: A 1, 2; B 5, 2; C 3, 6 ஆகிய புள்ளிகளைக் கொண்ட முக்கோணத்தின் பரப்பளவை ஷூலேஸ் சூத்திரத்தால் காண்போம்.",
          audioEn: "Step 1: Let us find the area of triangle A(1, 2), B(5, 2), C(3, 6) using the Shoelace Formula."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "📋 படி 2: கீழ் & மேல் மூலைவிட்டப் பெருக்கல் (S₁ & S₂)",
          badgeEn: "📋 Step 2: Downward & Upward Diagonals (S₁ & S₂)",
          boxClass: "bb-box-yellow",
          teacherTa: "முதல் புள்ளி A(1, 2)-ஐக் கடைசியில் திரும்ப எழுதி குறுக்குப் பெருக்கல் செய்வோம்.",
          teacherEn: "Repeat the first point A(1, 2) at the end, then multiply downward and upward diagonals.",
          bodyTa: `<div class="bb-line">• S₁ (கீழ்) = 1(2) + 5(6) + 3(2) = 2 + 30 + 6 = <b style="color:#fde047;">38</b></div><div class="bb-line" style="margin-top:6px;">• S₂ (மேல்) = 2(5) + 2(3) + 6(1) = 10 + 6 + 6 = <b style="color:#38bdf8;">22</b></div>`,
          bodyEn: `<div class="bb-line">• S₁ (Down) = 1(2) + 5(6) + 3(2) = 2 + 30 + 6 = <b style="color:#fde047;">38</b></div><div class="bb-line" style="margin-top:6px;">• S₂ (Up) = 2(5) + 2(3) + 6(1) = 10 + 6 + 6 = <b style="color:#38bdf8;">22</b></div>`,
          audioTa: "படி 2: கீழ்நோக்கிய பெருக்கல் கூடுதல் S1 சமம் 2 கூட்டல் 30 கூட்டல் 6 சமம் 38. மேல்நோக்கிய கூடுதல் S2 சமம் 10 கூட்டல் 6 கூட்டல் 6 சமம் 22.",
          audioEn: "Step 2: Downward product sum S1 equals 2 plus 30 plus 6 equals 38. Upward product sum S2 equals 10 plus 6 plus 6 equals 22."
        }),
        makeCalcStep({
          stepNum: 3,
          badgeTa: "⭐ படி 3: இறுதிப் பரப்பளவு (8 ச.அலகுகள்)",
          badgeEn: "⭐ Step 3: Final Area (8 sq. units)",
          boxClass: "bb-box-green",
          teacherTa: "இரு கூடுதல்களையும் கழித்து 2-ஆல் வகுத்தால் விடை கிடைக்கும்!",
          teacherEn: "Subtract S₂ from S₁, take absolute value, and divide by 2!",
          bodyTa: `<div class="bb-line">பரப்பளவு = ½ | 38 − 22 | = ½ × 16 = <b>8</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">இறுதி விடை: 8 சதுர அலகுகள்</div>`,
          bodyEn: `<div class="bb-line">Area = ½ | 38 − 22 | = ½ × 16 = <b>8</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Final Answer: 8 sq. units</div>`,
          audioTa: "படி 3: பரப்பளவு சமம் அரை பெருக்கல் 38 கழித்தல் 22 சமம் அரை பெருக்கல் 16 சமம் 8 சதுர அலகுகள்.",
          audioEn: "Step 3: Area equals half of 38 minus 22 equals half of 16 equals 8 square units."
        }),
        makeQuizStep({
          stepNum: 4,
          quiz: [
            { qTa: "கீழ்நோக்குப் பெருக்கல் கூடுதல் S₁ எவ்வளவு?", qEn: "What is Downward Sum S₁?", optsTa: ["22", "38", "16"], optsEn: ["22", "38", "16"], ans: 1, expTa: "1(2) + 5(6) + 3(2) = 38.", expEn: "1(2) + 5(6) + 3(2) = 38." },
            { qTa: "முக்கோணத்தின் பரப்பளவு என்ன?", qEn: "What is the area of ΔABC?", optsTa: ["16 ச.அலகுகள்", "8 ச.அலகுகள்", "4 ச.அலகுகள்"], optsEn: ["16 sq. units", "8 sq. units", "4 sq. units"], ans: 1, expTa: "½ |38 − 22| = ½ × 16 = 8 sq. units.", expEn: "½ |38 − 22| = ½ × 16 = 8 sq. units." }
          ]
        })
      ]
    });

    // --- UNIT 6: 6_1_4 (Video Solution - Trig Identity) ---
    attachPairBB(em[6], tm[6], '6_1_4', {
      title: "கற்பித்தல் முறை • முக்கோணவியல் முற்றொருமை (tan θ)",
      engTitle: "Teaching Mode • Prove (sin θ − 2sin³θ)/(2cos³θ − cos θ) = tan θ",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: வினா & வீடியோ தீர்வின் முக்கிய உத்தி",
          badgeEn: "📌 Step 1: Understand the Proof & Core Strategy",
          teacherTa: "மாணவர்களே, <b>(sin θ − 2sin³θ) / (2cos³θ − cos θ) = tan θ</b> என நிரூபிக்க வேண்டும். விடையாக <b>tan θ (= sin θ / cos θ)</b> வேண்டும் என்பதே நமக்குத் துப்பு!",
          teacherEn: "Students, we must prove <b>(sin θ − 2sin³θ) / (2cos³θ − cos θ) = tan θ</b>. Notice the target RHS is <b>tan θ = sin θ / cos θ</b> — that's our biggest clue!",
          formulaTa: "sin²θ + cos²θ = 1  ➔  sin²θ = 1 − cos²θ",
          formulaEn: "sin²θ + cos²θ = 1  ➔  sin²θ = 1 − cos²θ",
          whyTa: "மேலே sin θ, கீழே cos θ பொதுவாக எடுத்தால் tan θ-க்கு வேண்டிய sin θ / cos θ உடனே வெளியே வந்துவிடும்!",
          whyEn: "Factoring out sin θ on top and cos θ on bottom immediately brings out sin θ / cos θ = tan θ!",
          audioTa: "படி 1: சைன் தீட்டா கழித்தல் 2 சைன் கியூப் தீட்டா கீழ் 2 காஸ் கியூப் தீட்டா கழித்தல் காஸ் தீட்டா சமம் டான் தீட்டா என நிரூபிக்க வேண்டும். மேலே சைன் தீட்டா, கீழே காஸ் தீட்டா பொதுவாக எடுத்தாலே டான் தீட்டா கிடைக்க வழி பிறக்கும்.",
          audioEn: "Step 1: We need to prove sin theta minus 2 sin cubed theta divided by 2 cos cubed theta minus cos theta equals tan theta. Factoring sin theta on top and cos theta on bottom brings out tan theta."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "✂️ படி 2: பொதுக் காரணிகளை வெளியே எடுத்தல்",
          badgeEn: "✂️ Step 2: Factor Out sin θ & cos θ",
          teacherTa: "தொகுதியில் sin θ-வையும், பகுதியில் cos θ-வையும் பொதுவாக வெளியே எடுப்போம்.",
          teacherEn: "Factor out sin θ from the numerator and cos θ from the denominator.",
          bodyTa: `<div class="bb-line">LHS = [ <b style="color:#fde047;">sin θ</b> (1 − 2 sin²θ) ] / [ <b style="color:#38bdf8;">cos θ</b> (2 cos²θ − 1) ]</div>`,
          bodyEn: `<div class="bb-line">LHS = [ <b style="color:#fde047;">sin θ</b> (1 − 2 sin²θ) ] / [ <b style="color:#38bdf8;">cos θ</b> (2 cos²θ − 1) ]</div>`,
          audioTa: "படி 2: தொகுதியில் சைன் தீட்டாவும் பகுதியில் காஸ் தீட்டாவும் பொதுவாக எடுத்தால், சைன் தீட்டா பெருக்கல் 1 கழித்தல் 2 சைன் ஸ்கொயர் தீட்டா கீழ் காஸ் தீட்டா பெருக்கல் 2 காஸ் ஸ்கொயர் தீட்டா கழித்தல் 1 கிடைக்கும்.",
          audioEn: "Step 2: Taking common factors gives sin theta times 1 minus 2 sin squared theta over cos theta times 2 cos squared theta minus 1."
        }),
        makeCalcStep({
          stepNum: 3,
          badgeTa: "🔄 படி 3: sin²θ = 1 − cos²θ பிரதியிடுதல்",
          badgeEn: "🔄 Step 3: Convert sin²θ to (1 − cos²θ)",
          boxClass: "bb-box-yellow",
          teacherTa: "இப்போது அடைப்புக்குறிக்குள் உள்ள (1 − 2sin²θ)-ஐ கீழே உள்ள (2cos²θ − 1) போல மாற்ற, <b>sin²θ = 1 − cos²θ</b> எனப் பிரதியிடுவோம்!",
          teacherEn: "To make the top bracket (1 − 2sin²θ) match the bottom bracket (2cos²θ − 1), substitute <b>sin²θ = 1 − cos²θ</b>!",
          bodyTa: `<div class="bb-line">1 − 2 sin²θ = 1 − 2(1 − cos²θ)</div><div class="bb-line">= 1 − 2 + 2 cos²θ &nbsp;<i>(−2 × −cos²θ = +2cos²θ!)</i></div><div class="bb-line">= <b style="color:#fde047; font-size:15.5px;">2 cos²θ − 1</b></div>`,
          bodyEn: `<div class="bb-line">1 − 2 sin²θ = 1 − 2(1 − cos²θ)</div><div class="bb-line">= 1 − 2 + 2 cos²θ &nbsp;<i>(−2 × −cos²θ = +2cos²θ!)</i></div><div class="bb-line">= <b style="color:#fde047; font-size:15.5px;">2 cos²θ − 1</b></div>`,
          audioTa: "படி 3: 1 கழித்தல் 2 சைன் ஸ்கொயர் தீட்டாவில், சைன் ஸ்கொயர் தீட்டாவிற்கு பதில் 1 கழித்தல் காஸ் ஸ்கொயர் தீட்டா போட, 1 கழித்தல் 2 கூட்டல் 2 காஸ் ஸ்கொயர் தீட்டா சமம் 2 காஸ் ஸ்கொயர் தீட்டா கழித்தல் 1 என வரும்.",
          audioEn: "Step 3: Substituting sin squared theta equals 1 minus cos squared theta gives 1 minus 2 plus 2 cos squared theta, which simplifies to 2 cos squared theta minus 1."
        }),
        makeCalcStep({
          stepNum: 4,
          badgeTa: "⭐ படி 4: சம உறுப்பு நீக்கல் & இறுதி நிரூபணம்",
          badgeEn: "⭐ Step 4: Cancel Identical Bracket & Final Proof",
          boxClass: "bb-box-green",
          teacherTa: "மேலும் கீழும் (2cos²θ − 1) ஒரே மாதிரி இருப்பதால் இரண்டும் நீங்கிவிடும்!",
          teacherEn: "Both top and bottom now share (2cos²θ − 1), so they cancel completely!",
          bodyTa: `<div class="bb-line">LHS = [ sin θ (<del>2 cos²θ − 1</del>) ] / [ cos θ (<del>2 cos²θ − 1</del>) ]</div><div class="bb-line">= sin θ / cos θ = <b style="color:#fde047;">tan θ = RHS</b></div><div class="bb-pill-magenta" style="font-size:17.5px; margin-top:8px;">LHS = RHS (நிரூபிக்கப்பட்டது / Proved!)</div>`,
          bodyEn: `<div class="bb-line">LHS = [ sin θ (<del>2 cos²θ − 1</del>) ] / [ cos θ (<del>2 cos²θ − 1</del>) ]</div><div class="bb-line">= sin θ / cos θ = <b style="color:#fde047;">tan θ = RHS</b></div><div class="bb-pill-magenta" style="font-size:17.5px; margin-top:8px;">LHS = RHS (Hence Proved!)</div>`,
          audioTa: "படி 4: இரு புறமும் உள்ள 2 காஸ் ஸ்கொயர் தீட்டா கழித்தல் 1 நீக்கப்பட, சைன் தீட்டா கீழ் காஸ் தீட்டா சமம் டான் தீட்டா என நிரூபிக்கப்பட்டது.",
          audioEn: "Step 4: Cancelling 2 cos squared theta minus 1 leaves sin theta over cos theta equals tan theta, which equals RHS. Hence proved!"
        }),
        makeTipsStep({
          stepNum: 5,
          tipsTa: ["ஒரே ஒரு பக்கத்தை (1−2sin²θ) மட்டும் மாற்றவும்; இரண்டையும் மாற்றினால் திரும்பச் சுற்றும்.", "−2(1 − cos²θ) பெருக்கும்போது −2 + 2cos²θ (+ குறி!) வர வேண்டும்.", "இரு காரணிகளையும் நீக்கிய பின் sin θ / cos θ = tan θ எனத் தெளிவாக எழுதுக."],
          tipsEn: ["Convert ONLY numerator sin²θ (or only denominator cos²θ), NOT both!", "Careful with sign: −2 × (−cos²θ) = +2cos²θ.", "Clearly show sin θ / cos θ = tan θ before writing 'Hence Proved'."],
          audioTa: "படி 5: ஒரே ஒரு பகுதியை மட்டும் மாற்றி, மைனஸ் குறியில் கவனமாக இருந்து, இறுதியில் சைன் கீழ் காஸ் சமம் டான் என எழுதுங்கள்.",
          audioEn: "Step 5: Exam tips. Change only one bracket, watch the negative sign when expanding, and conclude with sin over cos equals tan."
        }),
        makeQuizStep({
          stepNum: 6,
          quiz: [
            { qTa: "1 − 2(1 − cos²θ)-ன் சுருக்கிய வடிவம் எது?", qEn: "What does 1 − 2(1 − cos²θ) simplify to?", optsTa: ["2cos²θ − 1", "1 − 2cos²θ", "2cos²θ + 1"], optsEn: ["2cos²θ − 1", "1 − 2cos²θ", "2cos²θ + 1"], ans: 0, expTa: "1 − 2 + 2cos²θ = 2cos²θ − 1.", expEn: "1 − 2 + 2cos²θ = 2cos²θ − 1." },
            { qTa: "sin θ / cos θ என்பது எதற்குச் சமம்?", qEn: "sin θ / cos θ is equal to:", optsTa: ["cot θ", "tan θ", "sec θ"], optsEn: ["cot θ", "tan θ", "sec θ"], ans: 1, expTa: "tan θ = sin θ / cos θ.", expEn: "tan θ = sin θ / cos θ." }
          ]
        })
      ]
    });

    // --- UNIT 6: 6_2_2 (Video Solution - Rock & Car Angle of Depression) ---
    attachPairBB(em[6], tm[6], '6_2_2', {
      title: "கற்பித்தல் முறை • பாறையிலிருந்து காரின் தொலைவு (150 மீ)",
      engTitle: "Teaching Mode • Distance of Car from Rock (150 m)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: இறக்கக்கோணம் & வரைபட அமைப்பு",
          badgeEn: "📌 Step 1: Angle of Depression & Diagram Setup",
          teacherTa: "மாணவர்களே, <b>50√3 மீ</b> உயரமுள்ள பாறையின் உச்சியிலிருந்து, தரையில் உள்ள கார் <b>30° இறக்கக்கோணத்தில்</b> பார்க்கப்படுகிறது. பாறையிலிருந்து காரின் தொலைவு BC காண வேண்டும்.",
          teacherEn: "Students, from the top of a rock <b>50√3 m</b> high, the angle of depression of a car on the ground is <b>30°</b>. We must find the car's distance BC from the rock.",
          formulaTa: "இறக்கக்கோணம் = ஏற்றக்கோணம் = 30° (ஒன்றுவிட்ட உள்கோணங்கள்) | tan θ = எதிர்பக்கம் / அடுத்துள்ள பக்கம்",
          formulaEn: "Angle of Depression = Angle of Elevation = 30° (Alternate Interior Angles) | tan θ = Opposite / Adjacent",
          whyTa: "எதிர்பக்கம் (உயரம் AB) கொடுக்கப்பட்டு, அடுத்துள்ள பக்கம் (தூரம் BC) கேட்பதால் <b>tan θ</b> பயன்படுத்துகிறோம்!",
          whyEn: "Since Opposite (height AB) is given and Adjacent (distance BC) is asked, we immediately choose <b>tan θ</b>!",
          svgHtml: SVG_TRIG_ELEV_DEP,
          audioTa: "படி 1: 50 ரூட் 3 மீட்டர் உயரமுள்ள பாறையின் உச்சியிலிருந்து காரை 30 டிகிரி இறக்கக்கோணத்தில் பார்க்கிறார்கள். ஒன்றுவிட்ட உள்கோணங்கள் சமம் என்பதால் கீழே ஏற்றக்கோணமும் 30 டிகிரி ஆகும்.",
          audioEn: "Step 1: From the top of a 50 root 3 meter rock, the angle of depression to a car is 30 degrees. By alternate interior angles, the angle of elevation at the car is also 30 degrees."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "📐 படி 2: tan 30° விகிதம் அமைத்தல்",
          badgeEn: "📐 Step 2: Set Up tan 30° in Right ΔABC",
          boxClass: "bb-box-yellow",
          teacherTa: "செங்கோண முக்கோணம் ABC-ல் கோணம் C = 30°க்கு எதிரே AB = 50√3 மீ உள்ளது; அடுத்துள்ள பக்கம் BC காண வேண்டும்.",
          teacherEn: "In right triangle ABC, opposite to 30° is AB = 50√3 m, and adjacent is BC.",
          bodyTa: `<div class="bb-line">tan 30° = AB / BC</div><div class="bb-line" style="margin-top:4px;">நமக்குத் தெரியும்: <b style="color:#fde047;">tan 30° = 1 / √3</b></div><div class="bb-line" style="margin-top:4px;">∴ 1 / √3 = 50√3 / BC</div>`,
          bodyEn: `<div class="bb-line">tan 30° = AB / BC</div><div class="bb-line" style="margin-top:4px;">We know: <b style="color:#fde047;">tan 30° = 1 / √3</b></div><div class="bb-line" style="margin-top:4px;">∴ 1 / √3 = 50√3 / BC</div>`,
          audioTa: "படி 2: டான் 30 டிகிரி சமம் AB கீழ் BC. டான் 30 மதிப்பு 1 கீழ் ரூட் 3 ஆகும். எனவே 1 கீழ் ரூட் 3 சமம் 50 ரூட் 3 கீழ் BC.",
          audioEn: "Step 2: tan 30 degrees equals AB over BC. Since tan 30 equals 1 over root 3, we get 1 over root 3 equals 50 root 3 over BC."
        }),
        makeCalcStep({
          stepNum: 3,
          badgeTa: "⭐ படி 3: குறுக்குப் பெருக்கல் & இறுதி விடை (150 மீ)",
          badgeEn: "⭐ Step 3: Cross Multiply & Final Answer (150 m)",
          boxClass: "bb-box-green",
          teacherTa: "√3 × √3 = 3 ஆகும்! எனவே குறுக்குப் பெருக்கலில் மிக எளிதாக விடை வரும்.",
          teacherEn: "Remember √3 × √3 = 3! Cross multiplication gives the clean answer right away.",
          bodyTa: `<div class="bb-line">BC = 50√3 × √3 = 50 × 3 = <b>150</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">காரின் தொலைவு = 150 மீட்டர் (150 m)</div>`,
          bodyEn: `<div class="bb-line">BC = 50√3 × √3 = 50 × 3 = <b>150</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Distance of Car = 150 m</div>`,
          audioTa: "படி 3: BC சமம் 50 ரூட் 3 பெருக்கல் ரூட் 3 சமம் 50 பெருக்கல் 3 சமம் 150 மீட்டர்.",
          audioEn: "Step 3: BC equals 50 root 3 times root 3 equals 50 times 3 equals 150 meters."
        }),
        makeTipsStep({
          stepNum: 4,
          tipsTa: ["இறக்கக்கோணம் என்றால் மேலே கிடைமட்டக் கோடு (Horizontal line) கட்டாயம் வரைய வேண்டும்.", "ஒன்றுவிட்ட உள்கோணங்கள் சமம் (∠XAC = ∠ACB = 30°) எனக் கட்டாயம் எழுதவும்.", "tan 30° = 1/√3 மற்றும் tan 60° = √3 ஆகியவற்றைக் குழப்பிக் கொள்ளாதீர்கள்!"],
          tipsEn: ["For angle of depression, ALWAYS draw the top horizontal dashed line in your diagram.", "State clearly: Angle of depression = Angle of elevation (alternate interior angles).", "Do not confuse tan 30° (1/√3) with tan 60° (√3)!"],
          audioTa: "படி 4: மேலே கிடைமட்டக் கோடு வரைந்து ஒன்றுவிட்ட உள்கோணங்கள் சமம் எனக் குறிப்பிடுங்கள்.",
          audioEn: "Step 4: Draw the top horizontal line, mention alternate interior angles, and double-check tan 30."
        }),
        makeQuizStep({
          stepNum: 5,
          quiz: [
            { qTa: "tan 30°-ன் மதிப்பு என்ன?", qEn: "What is the value of tan 30°?", optsTa: ["√3", "1 / √3", "1"], optsEn: ["√3", "1 / √3", "1"], ans: 1, expTa: "tan 30° = 1 / √3.", expEn: "tan 30° = 1 / √3." },
            { qTa: "50√3 × √3-ன் மதிப்பு என்ன?", qEn: "What is 50√3 × √3?", optsTa: ["50", "100", "150"], optsEn: ["50", "100", "150"], ans: 2, expTa: "√3 × √3 = 3 என்பதால் 50 × 3 = 150.", expEn: "Since √3 × √3 = 3, 50 × 3 = 150." }
          ]
        })
      ]
    });

    // --- UNIT 6: u6_add_q3 ---
    attachPairBB(em[6], tm[6], 'u6_add_q3', {
      title: "கற்பித்தல் முறை • கோபுரத்தின் உயரம் (20 மீ)",
      engTitle: "Teaching Mode • Height of Tower (45° Elevation = 20 m)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: வினா & முக்கோண அமைப்பு",
          badgeEn: "📌 Step 1: Understand the Question & Right Triangle",
          teacherTa: "கோபுரத்தின் அடியிலிருந்து 20 மீ தொலைவில் ஏற்றக்கோணம் 45° எனில் கோபுரத்தின் உயரம் h காண்க.",
          teacherEn: "From a point 20 m from the foot of a tower, the angle of elevation is 45°. Find height h.",
          formulaTa: "tan θ = எதிர்பக்கம் / அடுத்துள்ள பக்கம்  |  tan 45° = 1",
          formulaEn: "tan θ = Opposite / Adjacent  |  tan 45° = 1",
          whyTa: "45° கோணத்தில் tan 45° = 1 என்பதால் உயரமும் அடித்தொலைவும் எப்போதும் சமமாக இருக்கும்!",
          whyEn: "At 45°, tan 45° = 1, which means height always equals horizontal distance!",
          audioTa: "படி 1: அடித்தொலைவு 20 மீட்டர், ஏற்றக்கோணம் 45 டிகிரி. டான் 45 சமம் 1 என்பதால் உயரம் காண்பது மிக எளிது.",
          audioEn: "Step 1: Distance is 20 meters and angle of elevation is 45 degrees. Since tan 45 equals 1, finding height is super easy."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "⭐ படி 2: tan 45° பிரதியிடுதல் & விடை",
          badgeEn: "⭐ Step 2: Substitute tan 45° = 1 & Final Answer",
          boxClass: "bb-box-green",
          bodyTa: `<div class="bb-line">tan 45° = h / 20  ➔  1 = h / 20</div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">கோபுரத்தின் உயரம் h = 20 மீட்டர்</div>`,
          bodyEn: `<div class="bb-line">tan 45° = h / 20  ➔  1 = h / 20</div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Height of Tower h = 20 m</div>`,
          audioTa: "படி 2: 1 சமம் h கீழ் 20. எனவே கோபுரத்தின் உயரம் 20 மீட்டர்.",
          audioEn: "Step 2: 1 equals h over 20, so the height of the tower is 20 meters."
        }),
        makeQuizStep({
          stepNum: 3,
          quiz: [
            { qTa: "tan 45°-ன் மதிப்பு என்ன?", qEn: "What is tan 45°?", optsTa: ["0", "1", "√3"], optsEn: ["0", "1", "√3"], ans: 1, expTa: "tan 45° = 1.", expEn: "tan 45° = 1." },
            { qTa: "தொலைவு 35 மீ மற்றும் கோணம் 45° எனில் உயரம் என்ன?", qEn: "If distance is 35 m and elevation is 45°, what is the height?", optsTa: ["35 மீ", "70 மீ", "35√3 மீ"], optsEn: ["35 m", "70 m", "35√3 m"], ans: 0, expTa: "tan 45° = 1 என்பதால் உயரம் = தொலைவு = 35 மீ.", expEn: "Since tan 45° = 1, height = distance = 35 m." }
          ]
        })
      ]
    });

    // --- UNIT 7: 7_1_5 (Toy Volume: Cone + Hemisphere) ---
    attachPairBB(em[7], tm[7], '7_1_5', {
      title: "கற்பித்தல் முறை • பொம்மையின் கனஅளவு (94.2 செ.மீ³)",
      engTitle: "Teaching Mode • Volume of Solid Toy (94.2 cm³)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: கொடுக்கப்பட்ட அளவுகள் & முக்கிய எச்சரிக்கை",
          badgeEn: "📌 Step 1: Given Data & Key Traps to Avoid",
          teacherTa: "மாணவர்களே, அரைக்கோளத்தின் மேல் கூம்பு அமைந்த பொம்மையின் கனஅளவு காண வேண்டும். இங்கே 2 முக்கியப் பொறிகள் உள்ளன: (1) <b>விட்டம் d = 6 செ.மீ</b> → ஆரம் r = 3 செ.மீ! (2) வினாவில் <b>π = 3.14</b> எனக் கொடுத்துள்ளதால் 22/7 போடக் கூடாது!",
          teacherEn: "Students, we need the volume of a toy made of a cone mounted on a hemisphere. Watch two traps: (1) <b>Diameter d = 6 cm</b> → Radius r = 3 cm! (2) Question specifies <b>π = 3.14</b>, so do NOT use 22/7!",
          formulaTa: "மொத்த கனஅளவு V = அரைக்கோள கனஅளவு (⅔πr³) + கூம்பு கனஅளவு (⅓πr²h)",
          formulaEn: "Total Volume V = Hemisphere Vol (⅔πr³) + Cone Vol (⅓πr²h)",
          whyTa: "பொம்மை இரு உருவங்கள் சேர்ந்து உருவானதால் இரண்டின் கனஅளவுகளையும் தனித்தனியாகக் கண்டு கூட்டினால் தவறு வராது, முழுப் படி மதிப்பெண் கிடைக்கும்!",
          whyEn: "Calculating the two volumes separately and adding them prevents mistakes and earns full step-by-step board exam marks!",
          svgHtml: SVG_MENS_TOY,
          audioTa: "படி 1: விட்டம் 6 சென்டிமீட்டர் என்பதால் ஆரம் 3 சென்டிமீட்டர். மேலும் பை மதிப்பு 3 புள்ளி 14 பயன்படுத்த வேண்டும். பொம்மையின் கனஅளவு சமம் அரைக்கோள கனஅளவு கூட்டல் கூம்பின் கனஅளவு.",
          audioEn: "Step 1: Diameter is 6 cm, so radius r is 3 cm. Use pi equal to 3.14. Total volume equals volume of hemisphere plus volume of cone."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "🔵 படி 2: அரைக்கோள கனஅளவு (V₁) காணுதல்",
          badgeEn: "🔵 Step 2: Volume of Hemisphere (V₁)",
          teacherTa: "முதலில் r = 3 செ.மீ, π = 3.14 கொண்டு அரைக்கோள கனஅளவு V₁ காண்போம்.",
          teacherEn: "First compute hemisphere volume V₁ using r = 3 cm and π = 3.14.",
          bodyTa: `<div class="bb-line">V₁ = (2/3) π r³ = (2/3) × 3.14 × 3 × 3 × 3</div><div class="bb-line">= 2 × 3.14 × 9 = 18 × 3.14 = <b style="color:#fde047; font-size:16px;">56.52 செ.மீ³</b></div>`,
          bodyEn: `<div class="bb-line">V₁ = (2/3) π r³ = (2/3) × 3.14 × 3 × 3 × 3</div><div class="bb-line">= 2 × 3.14 × 9 = 18 × 3.14 = <b style="color:#fde047; font-size:16px;">56.52 cm³</b></div>`,
          audioTa: "படி 2: அரைக்கோள கனஅளவு V1 சமம் 2 கீழ் 3 பெருக்கல் 3 புள்ளி 14 பெருக்கல் 27 சமம் 18 பெருக்கல் 3 புள்ளி 14 சமம் 56 புள்ளி 5 2 கன சென்டிமீட்டர்.",
          audioEn: "Step 2: Hemisphere volume V1 equals two-thirds times 3.14 times 27 equals 18 times 3.14 equals 56.52 cubic centimeters."
        }),
        makeCalcStep({
          stepNum: 3,
          badgeTa: "🔺 படி 3: கூம்பின் கனஅளவு (V₂) காணுதல்",
          badgeEn: "🔺 Step 3: Volume of Cone (V₂)",
          boxClass: "bb-box-yellow",
          teacherTa: "இப்போது r = 3 செ.மீ, h = 4 செ.மீ கொண்டு கூம்பின் கனஅளவு V₂ காண்போம்.",
          teacherEn: "Now compute cone volume V₂ using r = 3 cm and h = 4 cm.",
          bodyTa: `<div class="bb-line">V₂ = (1/3) π r² h = (1/3) × 3.14 × 3 × 3 × 4</div><div class="bb-line">= 3.14 × 12 = <b style="color:#fde047; font-size:16px;">37.68 செ.மீ³</b></div>`,
          bodyEn: `<div class="bb-line">V₂ = (1/3) π r² h = (1/3) × 3.14 × 3 × 3 × 4</div><div class="bb-line">= 3.14 × 12 = <b style="color:#fde047; font-size:16px;">37.68 cm³</b></div>`,
          audioTa: "படி 3: கூம்பின் கனஅளவு V2 சமம் 1 கீழ் 3 பெருக்கல் 3 புள்ளி 14 பெருக்கல் 9 பெருக்கல் 4 சமம் 3 புள்ளி 14 பெருக்கல் 12 சமம் 37 புள்ளி 6 8 கன சென்டிமீட்டர்.",
          audioEn: "Step 3: Cone volume V2 equals one-third times 3.14 times 9 times 4 equals 3.14 times 12 equals 37.68 cubic centimeters."
        }),
        makeCalcStep({
          stepNum: 4,
          badgeTa: "⭐ படி 4: மொத்த கனஅளவு (V₁ + V₂ = 94.2 செ.மீ³)",
          badgeEn: "⭐ Step 4: Total Volume (94.2 cm³)",
          boxClass: "bb-box-green",
          teacherTa: "இரண்டையும் கூட்டினால் பொம்மையின் மொத்த கனஅளவு கிடைக்கும்! (குறுக்குச் சரிபார்ப்பு: ⅓πr²(h+2r) = 3.14 × 3 × 10 = 94.2!)",
          teacherEn: "Add V₁ and V₂ to get total volume! (Quick check: ⅓πr²(h+2r) = 3.14 × 3 × 10 = 94.2!)",
          bodyTa: `<div class="bb-line">V = V₁ + V₂ = 56.52 + 37.68 = <b>94.20</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">பொம்மையின் கனஅளவு = 94.2 செ.மீ³ (cm³)</div>`,
          bodyEn: `<div class="bb-line">V = V₁ + V₂ = 56.52 + 37.68 = <b>94.20</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Volume of Toy = 94.2 cm³</div>`,
          audioTa: "படி 4: மொத்த கனஅளவு சமம் 56 புள்ளி 5 2 கூட்டல் 37 புள்ளி 6 8 சமம் 94 புள்ளி 2 கன சென்டிமீட்டர்.",
          audioEn: "Step 4: Total volume equals 56.52 plus 37.68 equals 94.2 cubic centimeters."
        }),
        makeTipsStep({
          stepNum: 5,
          tipsTa: ["விட்டம் d = 6 என்பதால் ஆரம் r = 3 என மாற்ற மறக்காதீர்கள்.", "வினாவில் π = 3.14 கொடுத்தால் கட்டாயம் 3.14 மட்டும் பயன்படுத்துங்கள்.", "இறுதி அலகில் செ.மீ³ (cm³) எனக் கன அலகு எழுதுங்கள்."],
          tipsEn: ["Halve diameter d = 6 cm to get radius r = 3 cm.", "Always use π = 3.14 when explicitly stated in the question.", "Write cubic units (cm³) in the final answer."],
          audioTa: "படி 5: விட்டத்தை ஆரமாக மாற்றுக, பை சமம் 3 புள்ளி 14 பயன்படுத்துக, கன சென்டிமீட்டர் என அலகு எழுதுக.",
          audioEn: "Step 5: Halve diameter to radius, use pi equals 3.14, and include cm cubed units."
        }),
        makeQuizStep({
          stepNum: 6,
          quiz: [
            { qTa: "விட்டம் 6 செ.மீ எனில் ஆரம் r எவ்வளவு?", qEn: "If diameter is 6 cm, what is radius r?", optsTa: ["6 செ.மீ", "3 செ.மீ", "12 செ.மீ"], optsEn: ["6 cm", "3 cm", "12 cm"], ans: 1, expTa: "r = d / 2 = 6 / 2 = 3 செ.மீ.", expEn: "r = d / 2 = 6 / 2 = 3 cm." },
            { qTa: "பொம்மையின் மொத்த கனஅளவு என்ன?", qEn: "What is the total volume of the toy?", optsTa: ["56.52 cm³", "37.68 cm³", "94.2 cm³"], optsEn: ["56.52 cm³", "37.68 cm³", "94.2 cm³"], ans: 2, expTa: "56.52 + 37.68 = 94.2 cm³.", expEn: "56.52 + 37.68 = 94.2 cm³." }
          ]
        })
      ]
    });

    // --- UNIT 7: 7_2_3 (Tent Canvas Area: Cylinder + Cone) ---
    attachPairBB(em[7], tm[7], '7_2_3', {
      title: "கற்பித்தல் முறை • கூடாரத் துணியின் பரப்பு (44 மீ²)",
      engTitle: "Teaching Mode • Canvas Area of Tent (44 m²)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: வினா & ஏன் CSA மட்டும் எடுக்கிறோம்?",
          badgeEn: "📌 Step 1: Understand the Question & Why CSA Only?",
          teacherTa: "மாணவர்களே, உருளை + கூம்பு வடிவக் கூடாரத்திற்குத் தேவையான துணியின் பரப்பு காண வேண்டும். <b>முக்கியக் குறிப்பு:</b> கூடாரத்தின் அடிப்பகுதி திறந்த தரை! அங்கே துணி போட மாட்டோம்; எனவே <b>வளைபரப்பு (CSA)</b> மட்டும் கணக்கிட வேண்டும்!",
          teacherEn: "Students, we must find the canvas area for a cylindrical tent with a conical top. <b>Key Insight:</b> The floor of the tent is open ground—no canvas on the base! So we ONLY add the <b>Curved Surface Areas (CSA)</b>!",
          formulaTa: "துணியின் பரப்பு = உருளை CSA (2πrh) + கூம்பு CSA (πrl)  |  d = 4 மீ ➔ r = 2 மீ",
          formulaEn: "Canvas Area = Cylinder CSA (2πrh) + Cone CSA (πrl)  |  d = 4 m ➔ r = 2 m",
          whyTa: "சாயுயரம் l = 2.8 மீ நேரடியாகவே கொடுத்துவிட்டார்கள், எனவே √(r²+h²) போடத் தேவையில்லை!",
          whyEn: "Slant height l = 2.8 m is already given directly, so no need to compute √(r²+h²)!",
          svgHtml: SVG_MENS_TENT,
          audioTa: "படி 1: கூடாரத்தின் அடித்தளத்தில் துணி போட மாட்டோம் என்பதால் உருளை மற்றும் கூம்பின் வளைபரப்புகளை மட்டும் கூட்டினால் போதும். விட்டம் 4 மீட்டர் என்பதால் ஆரம் 2 மீட்டர்.",
          audioEn: "Step 1: Since the tent base is open ground, we only add the curved surface areas of the cylinder and the cone. Diameter is 4 m, so radius r is 2 m."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "🛢️ படி 2: உருளை வளைபரப்பு (CSA₁)",
          badgeEn: "🛢️ Step 2: Cylinder CSA (CSA₁)",
          teacherTa: "r = 2 மீ, h = 2.1 மீ, π = 22/7 பிரதியிடுவோம் (2.1 / 7 = 0.3 என எளிதாக வகுபடும்!).",
          teacherEn: "Substitute r = 2 m, h = 2.1 m, π = 22/7 (note 2.1 / 7 = 0.3 cancels cleanly!).",
          bodyTa: `<div class="bb-line">CSA₁ = 2 π r h = 2 × (22/7) × 2 × 2.1</div><div class="bb-line">= 88 × 0.3 = <b style="color:#fde047; font-size:16px;">26.4 மீ²</b></div>`,
          bodyEn: `<div class="bb-line">CSA₁ = 2 π r h = 2 × (22/7) × 2 × 2.1</div><div class="bb-line">= 88 × 0.3 = <b style="color:#fde047; font-size:16px;">26.4 m²</b></div>`,
          audioTa: "படி 2: உருளையின் வளைபரப்பு சமம் 2 பெருக்கல் 22 கீழ் 7 பெருக்கல் 2 பெருக்கல் 2 புள்ளி 1 சமம் 88 பெருக்கல் 0 புள்ளி 3 சமம் 26 புள்ளி 4 சதுர மீட்டர்.",
          audioEn: "Step 2: Cylinder CSA equals 2 times 22 over 7 times 2 times 2.1 equals 88 times 0.3 equals 26.4 square meters."
        }),
        makeCalcStep({
          stepNum: 3,
          badgeTa: "⛺ படி 3: கூம்பின் வளைபரப்பு (CSA₂) & மொத்தப் பரப்பு",
          badgeEn: "⛺ Step 3: Cone CSA (CSA₂) & Total Area (44 m²)",
          boxClass: "bb-box-green",
          teacherTa: "இப்போது r = 2 மீ, l = 2.8 மீ கொண்டு கூம்பின் வளைபரப்பைக் கண்டு இரண்டையும் கூட்டுவோம் (2.8 / 7 = 0.4!).",
          teacherEn: "Now find cone CSA with r = 2 m and l = 2.8 m (2.8 / 7 = 0.4!), then add both!",
          bodyTa: `<div class="bb-line">CSA₂ = π r l = (22/7) × 2 × 2.8 = 44 × 0.4 = <b>17.6 மீ²</b></div><div class="bb-line" style="margin-top:6px;">மொத்தப் பரப்பு = 26.4 + 17.6 = <b>44</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">தேவையான துணியின் பரப்பு = 44 மீ² (m²)</div>`,
          bodyEn: `<div class="bb-line">CSA₂ = π r l = (22/7) × 2 × 2.8 = 44 × 0.4 = <b>17.6 m²</b></div><div class="bb-line" style="margin-top:6px;">Total Canvas Area = 26.4 + 17.6 = <b>44</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Total Canvas Area = 44 m²</div>`,
          audioTa: "படி 3: கூம்பின் வளைபரப்பு சமம் 44 பெருக்கல் 0 புள்ளி 4 சமம் 17 புள்ளி 6 சதுர மீட்டர். மொத்தத் துணிப் பரப்பு சமம் 26 புள்ளி 4 கூட்டல் 17 புள்ளி 6 சமம் 44 சதுர மீட்டர்.",
          audioEn: "Step 3: Cone CSA equals 44 times 0.4 equals 17.6 square meters. Total canvas area equals 26.4 plus 17.6 equals 44 square meters."
        }),
        makeQuizStep({
          stepNum: 4,
          quiz: [
            { qTa: "கூடாரத் துணிக் கணக்கில் அடிப்பரப்பு πr² சேர்க்க வேண்டுமா?", qEn: "Should we include the floor area πr² for tent canvas?", optsTa: ["ஆம், சேர்க்க வேண்டும்", "இல்லை, தரை திறந்தது (CSA மட்டும்)"], optsEn: ["Yes, include πr²", "No, ground is open (CSA only)"], ans: 1, expTa: "தரையில் துணி போட மாட்டோம்; எனவே CSA மட்டும்!", expEn: "No canvas on open ground, so use CSA only!" },
            { qTa: "கூடாரம் அமைக்கத் தேவையான மொத்தத் துணியின் பரப்பு என்ன?", qEn: "What is the total canvas area needed?", optsTa: ["26.4 m²", "17.6 m²", "44 m²"], optsEn: ["26.4 m²", "17.6 m²", "44 m²"], ans: 2, expTa: "26.4 + 17.6 = 44 m².", expEn: "26.4 + 17.6 = 44 m²." }
          ]
        })
      ]
    });

    // --- UNIT 7: 7_3_2 (Video Solution - Melting & Recasting Sphere) ---
    attachPairBB(em[7], tm[7], '7_3_2', {
      title: "கற்பித்தல் முறை • கோளம் உருக்கி வார்த்தல் (n = 512)",
      engTitle: "Teaching Mode • Melting & Recasting Sphere (512 Small Spheres)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: வினா, அளவுகள் & ஏன் கனஅளவு சமம்? (குரல் விளக்கம்)",
          badgeEn: "📌 Step 1: Given Data & Why Volume Is Equal (Voice Explanation)",
          teacherTa: "மாணவர்களே, <b>R = 16 செ.மீ</b> ஆரமுள்ள பெரிய கோளத்தை உருக்கி <b>r = 2 செ.மீ</b> ஆரமுள்ள எத்தனை சிறிய கோளங்கள் (<b>n</b>) செய்யலாம் எனக் காண வேண்டும்.<br><br><b>ஏன் இருபுறமும் கனஅளவு சமம்?</b><br>ஒரு பெரிய உலோகக் கோளத்தை உருக்கிச் சிறிய கோளங்களாக மாற்றும்போது, <b>வடிவமும் அளவும் மாறும்; எண்ணிக்கை அதிகரிக்கும். ஆனால் உள்ளே உள்ள மொத்த உலோகத்தின் அளவு மாறாது</b>—எதுவும் சேர்க்கப்படவுமில்லை, வீணாகவுமில்லை! எனவே <b>n சிறிய கோளங்களின் கனஅளவு = பெரிய கோளத்தின் கனஅளவு</b>.",
          teacherEn: "Students, given a big sphere of radius <b>R = 16 cm</b>, we have to find how many small spheres (<b>n</b>) of radius <b>r = 2 cm</b> can be made.<br><br><b>Why is the volume equal?</b><br>When one big sphere is melted and recast into smaller spheres, the <b>shape and size change</b> and the <b>number of pieces increases</b>, <b>but the total amount of metal (material) inside stays exactly the same</b>—nothing is added or wasted! Therefore, <b>n × Volume of 1 small sphere = Volume of big sphere</b>.",
          formulaTa: "கோளத்தின் கனஅளவு = (4/3)πr³  |  n × (4/3) × (22/7) × r³ = (4/3) × (22/7) × R³",
          formulaEn: "Volume of sphere = (4/3)πr³  |  n × (4/3) × (22/7) × r³ = (4/3) × (22/7) × R³",
          whyTa: "வடிவம் மாறினாலும் மொத்தப் பொருளின் அளவு (கனஅளவு) மாறாது — இதுவே கனஅளவு மாறாக் கொள்கை!",
          whyEn: "Shape and size change, but total material (volume) stays conserved — that is why volumes are equal!",
          svgHtml: SVG_MENS_RECAST,
          audioTa: "படி 1: பெரிய கோளத்தின் ஆரம் R சமம் 16 சென்டிமீட்டர்; சிறிய கோளத்தின் ஆரம் r சமம் 2 சென்டிமீட்டர்; சிறிய கோளங்களின் எண்ணிக்கை n என்க. ஏன் கனஅளவு சமம்? பெரிய கோளத்தை உருக்கிச் சிறிய கோளங்களாக மாற்றும்போது வடிவமும் அளவும் மாறும், எண்ணிக்கை கூடும்; ஆனால் உள்ளே உள்ள மொத்தப் பொருளின் அளவு மாறவே மாறாது! எனவே n சிறிய கோளங்களின் கனஅளவு சமம் பெரிய கோளத்தின் கனஅளவு.",
          audioEn: "Step 1: Given a big sphere of radius R equals 16 cm, we have to find how many small spheres n of radius r equals 2 cm can be made. Now listen carefully: why is the volume equal here? When you melt a big ball of metal or clay and reshape it into small balls, the shape changes, the size becomes smaller, and the count increases—but the total amount of material inside stays completely unchanged. Nothing is added and nothing is wasted. That is why n times volume of one small sphere equals volume of the big sphere."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "✂️ படி 2: இருபுறமும் (4/3)×(22/7) நீக்கல் & 512 கணக்கீடு",
          badgeEn: "✂️ Step 2: Strike (4/3)×(22/7) on Both Sides & Solve (n = 512)",
          boxClass: "bb-box-green",
          teacherTa: "சமன்பாட்டின் இருபுறமும் உள்ள <b>(4/3) × (22/7)</b> மதிப்புகளைப் பெருக்காமல் நேரடியாக அடித்து நீக்கி விடுங்கள்! பிறகு 16×16×16-ஐ 2×2×2 (= 8)-ஆல் வகுத்தால் <b>16 × 16 × 2 = 512</b> என நொடிகளில் விடை கிடைக்கும்!",
          teacherEn: "Strike out the common factor <b>(4/3) × (22/7)</b> on BOTH sides without multiplying! Then divide (16 × 16 × 16) by (2 × 2 × 2 = 8): 16 ÷ 8 = 2, giving <b>16 × 16 × 2 = 512</b> (or check (16/2)³ = 8³ = 512)!",
          bodyTa: `<div class="bb-line">சிறிய கோளங்களின் எண்ணிக்கை = n, &nbsp; r = 2 செ.மீ, &nbsp; R = 16 செ.மீ</div><div class="bb-line" style="margin-top:4px;">n × <del style="color:#f87171;">(4/3) × (22/7)</del> × r³ = <del style="color:#f87171;">(4/3) × (22/7)</del> × R³ &nbsp;<i>(இருபுறமும் நீக்க)</i></div><div class="bb-line">n × 2³ = 16³</div><div class="bb-line">n = (16 × 16 × 16) / (2 × 2 × 2) &nbsp;<i>(2×2×2 = 8; 16÷8 = 2)</i></div><div class="bb-line">n = 16 × 16 × 2 = <b>512</b> &nbsp;|&nbsp; <i>(குறுக்குச் சரிபார்ப்பு: 8³ = 8 × 8 × 8 = 512)</i></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">விடை: 512 சிறிய கோளங்கள்</div>`,
          bodyEn: `<div class="bb-line">Let no. of small spheres = n, &nbsp; r = 2 cm, &nbsp; R = 16 cm</div><div class="bb-line" style="margin-top:4px;">n × <del style="color:#f87171;">(4/3) × (22/7)</del> × r³ = <del style="color:#f87171;">(4/3) × (22/7)</del> × R³ &nbsp;<i>(Strike on both sides)</i></div><div class="bb-line">n × 2³ = 16³</div><div class="bb-line">n = (16 × 16 × 16) / (2 × 2 × 2) &nbsp;<i>(since 2×2×2 = 8, and 16 ÷ 8 = 2)</i></div><div class="bb-line">n = 16 × 16 × 2 = <b>512</b> &nbsp;|&nbsp; <i>(Quick check: (16/2)³ = 8³ = 512)</i></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Ans = 512 Small Spheres</div>`,
          audioTa: "படி 2: n பெருக்கல் 4 கீழ் 3 பெருக்கல் 22 கீழ் 7 பெருக்கல் r கியூப் சமம் 4 கீழ் 3 பெருக்கல் 22 கீழ் 7 பெருக்கல் R கியூப். இருபுறமும் உள்ள 4 கீழ் 3 பெருக்கல் 22 கீழ் 7-ஐ அடித்து நீக்க, n பெருக்கல் 2 கியூப் சமம் 16 கியூப் கிடைக்கும். n சமம் 16 பெருக்கல் 16 பெருக்கல் 16 வகுத்தல் 2 பெருக்கல் 2 பெருக்கல் 2. கீழே 8-ஆல் ஒரு 16-ஐ வகுக்க 2 கிடைக்கும். எனவே n சமம் 16 பெருக்கல் 16 பெருக்கல் 2 சமம் 512 சிறிய கோளங்கள்.",
          audioEn: "Step 2: Write n times four-thirds times 22 over 7 times r cubed equals four-thirds times 22 over 7 times R cubed. Strike out four-thirds times 22 over 7 on both sides! That leaves n times 2 cubed equals 16 cubed. So n equals 16 times 16 times 16 divided by 2 times 2 times 2. Since 2 times 2 times 2 is 8, and 16 divided by 8 is 2, we get n equals 16 times 16 times 2, which equals 512 small spheres."
        }),
        makeTipsStep({
          stepNum: 3,
          tipsTa: ["வினாவில் R = 16 செ.மீ என அலகை (cm) மறக்காமல் எழுதுங்கள்.", "சமன்பாட்டில் இருபுறமும் (4/3) × (22/7)-ஐப் பெருக்காமல் நேரடியாக அடித்து நீக்குங்கள்.", "16 × 16 × 2 = 512 அல்லது (16/2)³ = 8³ = 512 என இரு வழியிலும் சரிபார்க்கலாம்.", "எண்ணிக்கை (Count) என்பதால் 512 செ.மீ³ என அலகு எழுதக் கூடாது — '512 சிறிய கோளங்கள்' என எழுதுக."],
          tipsEn: ["Always write units for R = 16 cm and r = 2 cm in Given Data.", "Strike (4/3) × (22/7) on BOTH sides before calculating—never multiply 22/7 out!", "Verify easily: 16×16×2 = 512, or (16/2)³ = 8³ = 512.", "Since 512 is a count of spheres, do NOT attach cm or cm³ units—write '512 small spheres'."],
          audioTa: "படி 3: R சமம் 16 சென்டிமீட்டர் என அலகு எழுதுங்கள், இருபுறமும் 4 கீழ் 3 பை நீக்குங்கள், எண்ணிக்கைக்கு அலகு எழுத வேண்டாம்.",
          audioEn: "Step 3: Always include units in Given Data, strike four-thirds pi on both sides, and never attach cm cubed to the final count of 512 small spheres."
        }),
        makeQuizStep({
          stepNum: 4,
          quiz: [
            { qTa: "உருக்கி வார்க்கும்போது எது மாறாமல் இருக்கும்?", qEn: "What remains constant when a solid is melted and recast?", optsTa: ["புறப்பரப்பளவு", "கனஅளவு (Volume)", "ஆரம்"], optsEn: ["Surface Area", "Volume", "Radius"], ans: 1, expTa: "வடிவமும் அளவும் மாறினாலும் மொத்தக் கனஅளவு மாறாது.", expEn: "Shape and size change, but total Volume stays equal." },
            { qTa: "R = 16 செ.மீ, r = 2 செ.மீ எனில் எத்தனை சிறிய கோளங்கள் கிடைக்கும்?", qEn: "For R = 16 cm and r = 2 cm, how many small spheres?", optsTa: ["64", "256", "512"], optsEn: ["64", "256", "512"], ans: 2, expTa: "(16×16×16)/(2×2×2) = 16×16×2 = 512 (அல்லது 8³ = 512).", expEn: "(16×16×16)/(2×2×2) = 16×16×2 = 512 (or 8³ = 512)." }
          ]
        })
      ]
    });

    // --- UNIT 7: u7_add_q3 ---
    attachPairBB(em[7], tm[7], 'u7_add_q3', {
      title: "கற்பித்தல் முறை • கோளத்தின் TSA & கனஅளவு (r = 6 செ.மீ)",
      engTitle: "Teaching Mode • Sphere TSA & Volume (r = 6 cm)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: கோளத்தின் இரு முக்கியச் சூத்திரங்கள்",
          badgeEn: "📌 Step 1: Sphere TSA & Volume Formulas",
          teacherTa: "ஆரம் r = 6 செ.மீ கொண்ட திண்மக் கோளத்தின் (i) மொத்தப் புறப்பரப்பளவு மற்றும் (ii) கனஅளவு காண வேண்டும்.",
          teacherEn: "For a solid sphere of radius r = 6 cm, find (i) Total Surface Area and (ii) Volume.",
          formulaTa: "TSA = 4πr²  |  கனஅளவு V = (4/3)πr³",
          formulaEn: "TSA = 4πr²  |  Volume V = (4/3)πr³",
          audioTa: "படி 1: r சமம் 6 சென்டிமீட்டர். TSA சமம் 4 பை r ஸ்கொயர், கனஅளவு சமம் 4 கீழ் 3 பை r கியூப்.",
          audioEn: "Step 1: Radius is 6 cm. TSA equals 4 pi r squared, and Volume equals four-thirds pi r cubed."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "⭐ படி 2: TSA (452.57 செ.மீ²) & கனஅளவு (905.14 செ.மீ³)",
          badgeEn: "⭐ Step 2: Calculate TSA & Volume",
          boxClass: "bb-box-green",
          bodyTa: `<div class="bb-line">• TSA = 4 × (22/7) × 6² = 3168 / 7 ≈ <b style="color:#fde047;">452.57 செ.மீ²</b></div><div class="bb-line" style="margin-top:6px;">• V = (4/3) × (22/7) × 6³ = 6336 / 7 ≈ <b style="color:#86efac;">905.14 செ.மீ³</b></div>`,
          bodyEn: `<div class="bb-line">• TSA = 4 × (22/7) × 6² = 3168 / 7 ≈ <b style="color:#fde047;">452.57 cm²</b></div><div class="bb-line" style="margin-top:6px;">• V = (4/3) × (22/7) × 6³ = 6336 / 7 ≈ <b style="color:#86efac;">905.14 cm³</b></div>`,
          audioTa: "படி 2: TSA சமம் 452 புள்ளி 5 7 சதுர சென்டிமீட்டர்; கனஅளவு சமம் 905 புள்ளி 1 4 கன சென்டிமீட்டர்.",
          audioEn: "Step 2: TSA is approximately 452.57 cm squared, and Volume is approximately 905.14 cm cubed."
        }),
        makeQuizStep({
          stepNum: 3,
          quiz: [
            { qTa: "திண்மக் கோளத்தின் மொத்தப் பரப்பளவு சூத்திரம்?", qEn: "What is the TSA formula of a solid sphere?", optsTa: ["2πr²", "3πr²", "4πr²"], optsEn: ["2πr²", "3πr²", "4πr²"], ans: 2, expTa: "கோளத்திற்கு TSA = CSA = 4πr².", expEn: "For a sphere, TSA = CSA = 4πr²." }
          ]
        })
      ]
    });

    // --- UNIT 8: 8_1_5 (Who is More Consistent? Complete Teaching Mode) ---
    attachPairBB(em[8], tm[8], '8_1_5', {
      title: "கற்பித்தல் முறை • யார் அதிக நிலைத்தன்மை உடையவர்? (மாணவர் B: σ=4, C.V.=5.71%)",
      engTitle: "Teaching Mode • Who is More Consistent? (Student B: σ=4, C.V.=5.71%)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: வினா & நிலைத்தன்மை என்றால் என்ன?",
          badgeEn: "📌 Step 1: Understanding the Question & Consistency",
          teacherTa: "<b>வினா என்ன கேட்கிறது?</b><br>மாணவர் A (56, 64, 48, 60, 72) மற்றும் மாணவர் B (68, 72, 70, 64, 76) ஆகியோரில் <b>யார் அதிக நிலைத்தன்மை (More Consistent)</b> உடையவர் எனக் காண வேண்டும்.<br><br><b>நிலைத்தன்மை என்றால் என்ன?</b><br>• ஒரு மாணவர் 40, 70, 35, 80, 45 என மாறி மாறி மதிப்பெண் எடுத்தால் நிலைத்தன்மை <b>இல்லை</b>.<br>• மற்றொருவர் 60, 62, 59, 61, 60 எனக் கிட்டத்தட்ட ஒரே அளவில் எடுத்தால் அவரே <b>அதிக நிலைத்தன்மை</b> உடையவர்!",
          teacherEn: "<b>What is the question asking us to find?</b><br>Student A marks: <b>56, 64, 48, 60, 72</b> | Student B marks: <b>68, 72, 70, 64, 76</b>. We must find who is more consistent.<br><br><b>What does consistency mean?</b><br>• Scores 40, 70, 35, 80, 45 jump wildly (large variation).<br>• Scores 60, 62, 59, 61, 60 stay nearly the same — <b>more consistent!</b>",
          formulaTa: "நினைவில் கொள்க: மதிப்பெண்களில் குறைவான மாறுபாடு = அதிக நிலைத்தன்மை!",
          formulaEn: "Remember: Less variation in marks means MORE consistency!",
          audioTa: "படி 1: மாணவர் A மற்றும் B-ல் யார் அதிக நிலைத்தன்மை உடையவர் எனக் காண வேண்டும். மதிப்பெண்கள் அதிகம் மாறாமல் கிட்டத்தட்ட ஒரே அளவில் இருப்பதே நிலைத்தன்மை.",
          audioEn: "Step 1: We need to find who is more consistent between Student A and Student B. Consistency means marks stay nearly the same with less variation."
        }),
        makeTeacherIntroStep({
          stepNum: 2,
          badgeTa: "📐 படி 2: கணித முறை, திட்டவிலக்கச் சூத்திரம் & குறியீடுகள்",
          badgeEn: "📐 Step 2: Which Method, Formula (σ) & Symbol Meanings",
          teacherTa: "<b>எந்த முறையைப் பயன்படுத்த வேண்டும்?</b><br>சராசரியிலிருந்து மதிப்பெண்கள் எவ்வளவு வேறுபடுகின்றன என்பதை அளவிட <b>திட்டவிலக்கம் (Standard Deviation - SD)</b> காண்கிறோம். <b>குறைவான SD = அதிக நிலைத்தன்மை</b>.<br>(<i>பொதுத்தேர்வு குறிப்பு: இரு சராசரிகளும் வெவ்வேறாக [60 vs 70] இருந்தால் C.V.-யும் சரிபார்த்தால் முழு 5/5 மதிப்பெண் உறுதி!</i>)",
          teacherEn: "<b>Which mathematical method should we use?</b><br>We use <b>Standard Deviation (σ)</b> to measure how much marks differ from their average. <b>Lower SD = More consistent</b> | <b>Higher SD = Less consistent</b>.<br>(<i>Board Exam bonus: Because averages differ [60 vs 70], we also check C.V. = (σ/x̄)×100% — both agree here!</i>)",
          formulaTa: "σ = √[ Σ(x − x̄)² / N ]<br><span style='font-size:12.5px; color:#cbd5e1;'>• σ = திட்டவிலக்கம் | • x = ஒவ்வொரு மதிப்பெண் | • x̄ = சராசரி | • Σ = கூடுதல் | • N = மொத்த தேர்வுகள் (5)</span>",
          formulaEn: "Standard Deviation: σ = √[ Σ(x − x̄)² / N ]<br><span style='font-size:12.5px; color:#cbd5e1;'>• σ = Standard Deviation | • x = Each mark | • x̄ = Mean (average) | • Σ = Sum of all values | • N = Total tests (5)</span>",
          audioTa: "படி 2: திட்டவிலக்கம் சிக்மா சமம் ரூட் ஆஃப் சிக்மா x மைனஸ் x பார் ஸ்கொயர் பை N. குறைவான திட்டவிலக்கம் அதிக நிலைத்தன்மையைக் காட்டும்.",
          audioEn: "Step 2: Use Standard Deviation sigma equals square root of sum of x minus x bar whole squared divided by N. Lower standard deviation means more consistent."
        }),
        makeCalcStep({
          stepNum: 3,
          badgeTa: "➕ படி 3: மாணவர் A & B சராசரி (Mean x̄) கணக்கீடு",
          badgeEn: "➕ Step 3: Calculate Mean (x̄) of Student A & Student B",
          teacherTa: "முதலில் இரு மாணவர்களின் சராசரி மதிப்பெண் (x̄ = மதிப்பெண்களின் கூடுதல் / தேர்வுகளின் எண்ணிக்கை) காண்போம்.",
          teacherEn: "First, compute each student's average using <b>Mean = Sum of marks / Number of tests (N = 5)</b>.",
          bodyTa: `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px,1fr)); gap:10px;">
              <div style="background:rgba(15,23,42,0.55); border:1px solid #38bdf8; border-radius:8px; padding:10px;">
                <div style="color:#fde047; font-weight:800; margin-bottom:4px;">மாணவர் A (Student A):</div>
                <div class="bb-line">56 + 64 + 48 + 60 + 72 = <b>300</b></div>
                <div class="bb-line">x̄<sub>A</sub> = 300 / 5 = <b style="color:#4ade80; font-size:16px;">60</b></div>
              </div>
              <div style="background:rgba(15,23,42,0.55); border:1px solid #a78bfa; border-radius:8px; padding:10px;">
                <div style="color:#fde047; font-weight:800; margin-bottom:4px;">மாணவர் B (Student B):</div>
                <div class="bb-line">68 + 72 + 70 + 64 + 76 = <b>350</b></div>
                <div class="bb-line">x̄<sub>B</sub> = 350 / 5 = <b style="color:#4ade80; font-size:16px;">70</b></div>
              </div>
            </div>
          `,
          bodyEn: `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px,1fr)); gap:10px;">
              <div style="background:rgba(15,23,42,0.55); border:1px solid #38bdf8; border-radius:8px; padding:10px;">
                <div style="color:#fde047; font-weight:800; margin-bottom:4px;">Mean of Student A:</div>
                <div class="bb-line">56 + 64 + 48 + 60 + 72 = <b>300</b></div>
                <div class="bb-line">x̄<sub>A</sub> = 300 / 5 = <b style="color:#4ade80; font-size:16px;">60</b></div>
              </div>
              <div style="background:rgba(15,23,42,0.55); border:1px solid #a78bfa; border-radius:8px; padding:10px;">
                <div style="color:#fde047; font-weight:800; margin-bottom:4px;">Mean of Student B:</div>
                <div class="bb-line">68 + 72 + 70 + 64 + 76 = <b>350</b></div>
                <div class="bb-line">x̄<sub>B</sub> = 350 / 5 = <b style="color:#4ade80; font-size:16px;">70</b></div>
              </div>
            </div>
          `,
          audioTa: "படி 3: மாணவர் A சராசரி 300 கீழ் 5 சமம் 60. மாணவர் B சராசரி 350 கீழ் 5 சமம் 70.",
          audioEn: "Step 3: Student A mean is 300 divided by 5 equals 60. Student B mean is 350 divided by 5 equals 70."
        }),
        makeCalcStep({
          stepNum: 4,
          badgeTa: "📊 படி 4: மாணவர் A திட்டவிலக்கம் (σ_A = 8) & ஏன் வர்க்கம்?",
          badgeEn: "📊 Step 4: Student A Standard Deviation Table & Why Square?",
          teacherTa: "ஒவ்வொரு மதிப்பெண்ணிலிருந்தும் சராசரி 60-ஐக் கழிக்கிறோம். <b>ஏன் (x − 60)² வர்க்கம் காண்கிறோம்?</b> −4 + 4 = 0 எனக் குறிகள் ஒன்றையொன்று ரத்து செய்துவிடும்! வர்க்கம் எடுத்தால் அனைத்தும் மிகை (+) ஆகும்.",
          teacherEn: "Subtract Mean (60) from each mark of Student A.<br><b>Why do we square differences?</b> Negative and positive values cancel out (e.g., −4 + 4 = 0)! Squaring makes all values positive.",
          bodyTa: `
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:center; margin-bottom:8px;">
              <thead><tr style="background:#1e3a8a; color:#fde047;"><th style="padding:5px; border:1px solid #475569;">மதிப்பெண் (x)</th><th style="padding:5px; border:1px solid #475569;">x − 60</th><th style="padding:5px; border:1px solid #475569;">(x − 60)²</th></tr></thead>
              <tbody>
                <tr><td style="padding:4px; border:1px solid #334155;">56</td><td style="border:1px solid #334155;">−4</td><td style="border:1px solid #334155;">16</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">64</td><td style="border:1px solid #334155;">4</td><td style="border:1px solid #334155;">16</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">48</td><td style="border:1px solid #334155;">−12</td><td style="border:1px solid #334155;">144</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">60</td><td style="border:1px solid #334155;">0</td><td style="border:1px solid #334155;">0</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">72</td><td style="border:1px solid #334155;">12</td><td style="border:1px solid #334155;">144</td></tr>
                <tr style="background:rgba(250,204,21,0.14); font-weight:800; color:#fde047;"><td style="padding:4px; border:1px solid #475569;">மொத்தம்</td><td style="border:1px solid #475569;">0</td><td style="border:1px solid #475569;">320</td></tr>
              </tbody>
            </table>
            <div class="bb-line">σ<sub>A</sub> = √(320 / 5) = √64 = <b style="color:#fde047; font-size:16px;">8</b> &nbsp;|&nbsp; <span style="color:#93c5fd;">C.V.<sub>A</sub> = (8/60)×100 = <b>13.33%</b></span></div>
          `,
          bodyEn: `
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:center; margin-bottom:8px;">
              <thead><tr style="background:#1e3a8a; color:#fde047;"><th style="padding:5px; border:1px solid #475569;">Marks (x)</th><th style="padding:5px; border:1px solid #475569;">x − 60</th><th style="padding:5px; border:1px solid #475569;">(x − 60)²</th></tr></thead>
              <tbody>
                <tr><td style="padding:4px; border:1px solid #334155;">56</td><td style="border:1px solid #334155;">−4</td><td style="border:1px solid #334155;">16</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">64</td><td style="border:1px solid #334155;">4</td><td style="border:1px solid #334155;">16</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">48</td><td style="border:1px solid #334155;">−12</td><td style="border:1px solid #334155;">144</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">60</td><td style="border:1px solid #334155;">0</td><td style="border:1px solid #334155;">0</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">72</td><td style="border:1px solid #334155;">12</td><td style="border:1px solid #334155;">144</td></tr>
                <tr style="background:rgba(250,204,21,0.14); font-weight:800; color:#fde047;"><td style="padding:4px; border:1px solid #475569;">Total</td><td style="border:1px solid #475569;">0</td><td style="border:1px solid #475569;">320</td></tr>
              </tbody>
            </table>
            <div class="bb-line">σ<sub>A</sub> = √(320 / 5) = √64 = <b style="color:#fde047; font-size:16px;">8</b> &nbsp;|&nbsp; <span style="color:#93c5fd;">C.V.<sub>A</sub> = (8/60)×100 = <b>13.33%</b></span></div>
          `,
          audioTa: "படி 4: குறிகள் ரத்தாவதைத் தவிர்க்க (x மைனஸ் 60) வர்க்கம் காண்கிறோம். மொத்தம் 320. சிக்மா A சமம் ரூட் 320 கீழ் 5 சமம் ரூட் 64 சமம் 8.",
          audioEn: "Step 4: We square the differences so positive and negative deviations do not cancel out. Total is 320. Sigma A equals root of 320 by 5 equals root 64 equals 8."
        }),
        makeCalcStep({
          stepNum: 5,
          badgeTa: "📊 படி 5: மாணவர் B திட்டவிலக்கம் (σ_B = 4) கணக்கீடு",
          badgeEn: "📊 Step 5: Student B Standard Deviation Table (σ_B = 4)",
          teacherTa: "இப்போது மாணவர் B சராசரி 70-ஐ ஒவ்வொரு மதிப்பெண்ணிலிருந்தும் கழித்து வர்க்கம் காண்போம்.",
          teacherEn: "Now for Student B (Mean = 70), subtract 70 from each mark and square the differences.",
          bodyTa: `
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:center; margin-bottom:8px;">
              <thead><tr style="background:#312e81; color:#fde047;"><th style="padding:5px; border:1px solid #475569;">மதிப்பெண் (x)</th><th style="padding:5px; border:1px solid #475569;">x − 70</th><th style="padding:5px; border:1px solid #475569;">(x − 70)²</th></tr></thead>
              <tbody>
                <tr><td style="padding:4px; border:1px solid #334155;">68</td><td style="border:1px solid #334155;">−2</td><td style="border:1px solid #334155;">4</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">72</td><td style="border:1px solid #334155;">2</td><td style="border:1px solid #334155;">4</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">70</td><td style="border:1px solid #334155;">0</td><td style="border:1px solid #334155;">0</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">64</td><td style="border:1px solid #334155;">−6</td><td style="border:1px solid #334155;">36</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">76</td><td style="border:1px solid #334155;">6</td><td style="border:1px solid #334155;">36</td></tr>
                <tr style="background:rgba(250,204,21,0.14); font-weight:800; color:#fde047;"><td style="padding:4px; border:1px solid #475569;">மொத்தம்</td><td style="border:1px solid #475569;">0</td><td style="border:1px solid #475569;">80</td></tr>
              </tbody>
            </table>
            <div class="bb-line">σ<sub>B</sub> = √(80 / 5) = √16 = <b style="color:#4ade80; font-size:16px;">4</b> &nbsp;|&nbsp; <span style="color:#93c5fd;">C.V.<sub>B</sub> = (4/70)×100 = <b>5.71%</b></span></div>
          `,
          bodyEn: `
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:center; margin-bottom:8px;">
              <thead><tr style="background:#312e81; color:#fde047;"><th style="padding:5px; border:1px solid #475569;">Marks (x)</th><th style="padding:5px; border:1px solid #475569;">x − 70</th><th style="padding:5px; border:1px solid #475569;">(x − 70)²</th></tr></thead>
              <tbody>
                <tr><td style="padding:4px; border:1px solid #334155;">68</td><td style="border:1px solid #334155;">−2</td><td style="border:1px solid #334155;">4</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">72</td><td style="border:1px solid #334155;">2</td><td style="border:1px solid #334155;">4</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">70</td><td style="border:1px solid #334155;">0</td><td style="border:1px solid #334155;">0</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">64</td><td style="border:1px solid #334155;">−6</td><td style="border:1px solid #334155;">36</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;">76</td><td style="border:1px solid #334155;">6</td><td style="border:1px solid #334155;">36</td></tr>
                <tr style="background:rgba(250,204,21,0.14); font-weight:800; color:#fde047;"><td style="padding:4px; border:1px solid #475569;">Total</td><td style="border:1px solid #475569;">0</td><td style="border:1px solid #475569;">80</td></tr>
              </tbody>
            </table>
            <div class="bb-line">σ<sub>B</sub> = √(80 / 5) = √16 = <b style="color:#4ade80; font-size:16px;">4</b> &nbsp;|&nbsp; <span style="color:#93c5fd;">C.V.<sub>B</sub> = (4/70)×100 = <b>5.71%</b></span></div>
          `,
          audioTa: "படி 5: மாணவர் B-க்கு சராசரி 70 கழித்து வர்க்கம் கூடுதல் 80. எனவே சிக்மா B சமம் ரூட் 80 கீழ் 5 சமம் ரூட் 16 சமம் 4.",
          audioEn: "Step 5: For Student B with mean 70, sum of squared differences is 80. Sigma B equals root of 80 by 5 equals root 16 equals 4."
        }),
        makeCalcStep({
          stepNum: 6,
          badgeTa: "⭐ படி 6: ஒப்பீடு & இறுதி விடை (மாணவர் B)",
          badgeEn: "⭐ Step 6: Comparison & Final Answer (Student B)",
          boxClass: "bb-box-green",
          teacherTa: "இரு மாணவர்களின் திட்டவிலக்கத்தை ஒப்பிடுவோம்: 4 &lt; 8 (மேலும் C.V. 5.71% &lt; 13.33%).",
          teacherEn: "Compare both students — Remember: <b>Lower Standard Deviation = Greater Consistency!</b> Since 4 &lt; 8 (and C.V. 5.71% &lt; 13.33%), Student B is more consistent.",
          bodyTa: `
            <table style="width:100%; border-collapse:collapse; font-size:13.5px; text-align:center; margin-bottom:10px;">
              <thead><tr style="background:#065f46; color:#fde047;"><th style="padding:6px; border:1px solid #34d399;">மாணவர்</th><th style="padding:6px; border:1px solid #34d399;">திட்டவிலக்கம் (SD)</th><th style="padding:6px; border:1px solid #34d399;">மாறுபாட்டுக் கெழு (C.V.)</th></tr></thead>
              <tbody>
                <tr><td style="padding:5px; border:1px solid #334155;">மாணவர் A</td><td style="border:1px solid #334155;">8</td><td style="border:1px solid #334155;">13.33%</td></tr>
                <tr style="background:rgba(74,222,128,0.16); font-weight:800; color:#86efac;"><td style="padding:5px; border:1px solid #334155;">மாணவர் B ✓</td><td style="border:1px solid #334155;">4 (குறைவு!)</td><td style="border:1px solid #334155;">5.71% (குறைவு!)</td></tr>
              </tbody>
            </table>
            <div class="bb-pill-magenta" style="font-size:16.5px;">இறுதி விடை: மாணவர் B அதிக நிலைத்தன்மை உடையவர்! (4 &lt; 8)</div>
          `,
          bodyEn: `
            <table style="width:100%; border-collapse:collapse; font-size:13.5px; text-align:center; margin-bottom:10px;">
              <thead><tr style="background:#065f46; color:#fde047;"><th style="padding:6px; border:1px solid #34d399;">Student</th><th style="padding:6px; border:1px solid #34d399;">Standard Deviation (σ)</th><th style="padding:6px; border:1px solid #34d399;">C.V. (%)</th></tr></thead>
              <tbody>
                <tr><td style="padding:5px; border:1px solid #334155;">Student A</td><td style="border:1px solid #334155;">8</td><td style="border:1px solid #334155;">13.33%</td></tr>
                <tr style="background:rgba(74,222,128,0.16); font-weight:800; color:#86efac;"><td style="padding:5px; border:1px solid #334155;">Student B ✓</td><td style="border:1px solid #334155;">4 (Lower!)</td><td style="border:1px solid #334155;">5.71% (Lower!)</td></tr>
              </tbody>
            </table>
            <div class="bb-pill-magenta" style="font-size:16.5px;">Final Answer: Student B is more consistent (SD 4 &lt; 8)</div>
          `,
          audioTa: "படி 6: மாணவர் B-ன் திட்டவிலக்கம் 4, மாணவர் A-ன் 8-ஐ விடக் குறைவு. எனவே மாணவர் B அதிக நிலைத்தன்மை உடையவர்.",
          audioEn: "Step 6: Student B's standard deviation 4 is less than Student A's 8. Therefore Student B is more consistent."
        }),
        makeTipsStep({
          stepNum: 7,
          badgeTa: "🔍 படி 7: பொதுத்தேர்வில் வினாவை அடையாளம் காணும் வார்த்தைகள்",
          badgeEn: "🔍 Step 7: Clue Words to Spot This Question in Board Exam",
          tipsTa: [
            "<b>\"யார் அதிக நிலைத்தன்மை உடையவர்?\"</b> (Who is more consistent?)",
            "<b>\"நிலைத்தன்மையை ஒப்பிடுக\"</b> (Compare the consistency)",
            "<b>\"எவருடைய மதிப்பெண்களில் மாறுபாடு குறைவு?\"</b> (Which student has less variation?)",
            "இந்த வார்த்தைகள் வந்தால்: முதலில் Mean (x̄) → SD (σ) → C.V. கணக்கிட்டு, <b>குறைவான மதிப்புள்ளவரே அதிக நிலைத்தன்மை</b> என எழுதுக!"
          ],
          tipsEn: [
            "Look for clue words: <b>\"Who is more consistent?\"</b>",
            "Look for: <b>\"Compare the consistency\"</b> or <b>\"Which student has less variation?\"</b>",
            "Whenever these words appear: compute Mean (x̄), Standard Deviation (σ), and C.V. — then pick the <b>SMALLER value as MORE consistent</b>!",
            "Never divide by (n − 1) in Class 10 Samacheer: always divide by N = 5 and remember to take √!"
          ],
          audioTa: "படி 7: பொதுத்தேர்வில் யார் அதிக நிலைத்தன்மை உடையவர், நிலைத்தன்மையை ஒப்பிடுக, குறைவான மாறுபாடு என்ற வார்த்தைகள் வந்தால் திட்டவிலக்கம் மற்றும் மாறுபாட்டுக் கெழு காண்க.",
          audioEn: "Step 7: In the public exam, look for clue words like 'Who is more consistent', 'Compare the consistency', or 'less variation'. Compute SD and pick the smaller value."
        }),
        makeQuizStep({
          stepNum: 8,
          badgeTa: "📝 படி 8: பொதுத்தேர்வுத் திருப்புதல் வினாடி வினா",
          badgeEn: "📝 Step 8: Public Exam Revision Test",
          quiz: [
            { qTa: "மாணவர் A-க்கு SD = 5 மற்றும் மாணவர் B-க்கு SD = 3 எனில், யார் அதிக நிலைத்தன்மை உடையவர்?", qEn: "If Student A has SD = 5 and Student B has SD = 3, who is more consistent?", optsTa: ["மாணவர் A", "மாணவர் B", "இருவரும் சமமான நிலைத்தன்மை"], optsEn: ["Student A", "Student B", "Both are equally consistent"], ans: 1, expTa: "குறைவான திட்டவிலக்கமே (SD = 3 < 5) அதிக நிலைத்தன்மை! எனவே மாணவர் B.", expEn: "Lower standard deviation (3 < 5) means less variation and MORE consistency — so Student B!" },
            { qTa: "திட்டவிலக்கத்தில் (x − x̄) மதிப்பை ஏன் வர்க்கப்படுத்துகிறோம்?", qEn: "Why do we square (x − x̄) in Standard Deviation?", optsTa: ["மிகை & குறை எண்கள் கூட்டினால் 0 ஆகி ரத்தாவதைத் தவிர்க்க", "எண்ணைச் சிறியதாக்க"], optsEn: ["Positive and negative differences cancel to 0 if not squared", "To make values smaller"], ans: 0, expTa: "எடுத்துக்காட்டு: −4 + 4 = 0 ஆகிவிடும்; வர்க்கம் எடுத்தால் 16 + 16 = 32 என மாறுபாடு அளவிடப்படும்.", expEn: "Because −4 + 4 = 0 would cancel out! Squaring turns all differences positive." },
            { qTa: "சராசரி வேறுபடும் போது (60 vs 70) முழு 5 மதிப்பெண் பெற எதைக் கூடுதலாகக் கணக்கிட வேண்டும்?", qEn: "When Means differ (60 vs 70), which ratio ensures full 5/5 Board Exam marks?", optsTa: ["வீச்சு (Range)", "மாறுபாட்டுக் கெழு C.V. = (σ/x̄)×100%"], optsEn: ["Range", "Coefficient of Variation C.V. = (σ/x̄)×100%"], ans: 1, expTa: "B-க்கு σ = 4 மற்றும் C.V. = 5.71% (A: 8, 13.33%) — இரண்டும் மாணவர் B-யை உறுதி செய்கின்றன.", expEn: "Student B wins on BOTH SD (4 < 8) and C.V. (5.71% < 13.33%)." }
          ]
        })
      ]
    });

    // --- UNIT 8: 8_2_4 (Two Dice P(A U B) Complete Q1-Q11 Teaching Mode) ---
    attachPairBB(em[8], tm[8], '8_2_4', {
      title: "கற்பித்தல் முறை • இரு பகடை நிகழ்தகவு (விடை: 5/9)",
      engTitle: "Teaching Mode • Probability When Two Dice Are Rolled (5/9)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: வினா கேட்பது என்ன & நிகழ்தகவு அடிப்படை",
          badgeEn: "📌 Step 1: What Question Asks & What is Probability?",
          teacherTa: "<b>வினா என்ன கேட்கிறது?</b><br>இரு பகடைகள் ஒருமுறை உருட்டப்படுகின்றன:<br>1) முதல் பகடையில் இரட்டை எண் கிடைக்க<br>2) இரு பகடைகளின் கூடுதல் 8 கிடைக்க<br><span style='color:#fde047; font-weight:800;'>முக்கியக் குறிப்பு: வினாவில் \"அல்லது (OR)\" உள்ளது! எனவே இரு நிகழ்ச்சிகளையும் சேர்த்துப் பார்க்க வேண்டும்.</span>",
          teacherEn: "<b>What does the question ask us to find?</b><br>Two dice are rolled once. Find probability of:<br>1) Getting an even number on the first die<br>2) Getting a total of 8 when both dice are added<br><span style='color:#fde047; font-weight:800;'>Crucial word: OR! We must consider both events together.</span>",
          formulaTa: "P(E) = சாதகமான விளைவுகளின் எண்ணிக்கை / மொத்தச் சாத்திய விளைவுகள்",
          formulaEn: "Probability Formula: P(E) = Number of favourable outcomes / Total number of possible outcomes",
          whyTa: "P(E) = நிகழ்ச்சியின் நிகழ்தகவு; சாதகமான விளைவுகள் = நாம் விரும்பும் விளைவுகள்.",
          whyEn: "Favourable outcomes = what we want; Total outcomes = all possible results.",
          audioTa: "படி 1: வினாவில் முதல் பகடை இரட்டை எண் அல்லது கூடுதல் 8 எனக் கேட்டுள்ளது. 'அல்லது' என்ற சொல் மிக முக்கியம்.",
          audioEn: "Step 1: We must find probability of an even number on the first die OR a total of 8. Probability equals favourable outcomes divided by total possible outcomes."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "🎲 படி 2: ஒரு பகடை & n(S) = 6 × 6 = 36 ஏன் பெருக்குகிறோம்?",
          badgeEn: "🎲 Step 2: Sample Space S & Why 6 × 6 = 36?",
          teacherTa: "ஒரு சாதாரணப் பகடையில் <b>1, 2, 3, 4, 5, 6</b> என 6 முகங்கள் உள்ளன. முதல் பகடையின் ஒவ்வொரு முடிவும் இரண்டாம் பகடையின் 6 முடிவுகளுடன் சேருவதால் <b>6 × 6 = 36</b> எனப் பெருக்குகிறோம்!",
          teacherEn: "One die has 6 faces (1, 2, 3, 4, 5, 6). Each of the 6 results on the 1st die pairs with all 6 results on the 2nd die — that is why we multiply <b>6 × 6 = 36</b>!",
          bodyTa: `
            <div style="background:#1e293b; border:1px solid #475569; border-radius:8px; padding:8px; font-family:monospace; color:#38bdf8; font-size:12px; line-height:1.6; overflow-x:auto;">
              S = {<br>
              &nbsp;(1,1)(1,2)(1,3)(1,4)(1,5)(1,6)<br>
              &nbsp;<span style="color:#fde047;">(2,1)(2,2)(2,3)(2,4)(2,5)(2,6)</span><br>
              &nbsp;(3,1)(3,2)(3,3)(3,4)(3,5)(3,6)<br>
              &nbsp;<span style="color:#fde047;">(4,1)(4,2)(4,3)(4,4)(4,5)(4,6)</span><br>
              &nbsp;(5,1)(5,2)(5,3)(5,4)(5,5)(5,6)<br>
              &nbsp;<span style="color:#fde047;">(6,1)(6,2)(6,3)(6,4)(6,5)(6,6)</span><br>
              }
            </div>
            <div class="bb-line" style="margin-top:6px; color:#fde047; font-weight:800;">n(S) = 6 × 6 = 36</div>
          `,
          bodyEn: `
            <div style="background:#1e293b; border:1px solid #475569; border-radius:8px; padding:8px; font-family:monospace; color:#38bdf8; font-size:12px; line-height:1.6; overflow-x:auto;">
              S = {<br>
              &nbsp;(1,1)(1,2)(1,3)(1,4)(1,5)(1,6)<br>
              &nbsp;<span style="color:#fde047;">(2,1)(2,2)(2,3)(2,4)(2,5)(2,6)</span><br>
              &nbsp;(3,1)(3,2)(3,3)(3,4)(3,5)(3,6)<br>
              &nbsp;<span style="color:#fde047;">(4,1)(4,2)(4,3)(4,4)(4,5)(4,6)</span><br>
              &nbsp;(5,1)(5,2)(5,3)(5,4)(5,5)(5,6)<br>
              &nbsp;<span style="color:#fde047;">(6,1)(6,2)(6,3)(6,4)(6,5)(6,6)</span><br>
              }
            </div>
            <div class="bb-line" style="margin-top:6px; color:#fde047; font-weight:800;">n(S) = 6 × 6 = 36 possible outcomes</div>
          `,
          audioTa: "படி 2: ஒவ்வொரு பகடையிலும் 1 முதல் 6 வரை 6 எண்கள். முதல் பகடையின் 6 வாய்ப்புகளும் இரண்டாம் பகடையின் 6 வாய்ப்புகளுடன் சேர்ந்து n(S) சமம் 6 பெருக்கல் 6 சமம் 36.",
          audioEn: "Step 2: One die has 6 faces. Each of the 6 results on the first die combines with 6 results on the second die, so n(S) equals 6 times 6 equals 36."
        }),
        makeCalcStep({
          stepNum: 3,
          badgeTa: "🔵 படி 3: நிகழ்ச்சி A — முதல் பகடையில் இரட்டை எண்",
          badgeEn: "🔵 Step 3: Event A — Even Number on First Die",
          teacherTa: "2-ஆல் மீதியின்றி வகுபடும் இரட்டை எண்கள் <b>{2, 4, 6}</b>. முதல் பகடை 2, 4, அல்லது 6 காட்ட, இரண்டாம் பகடை 1 முதல் 6 வரை எதுவும் காட்டலாம்.",
          teacherEn: "Even numbers on a die are <b>{2, 4, 6}</b>. First die must show 2, 4 or 6; second die can show any number from 1 to 6.",
          bodyTa: `
            <div class="bb-line">• முதல் பகடை = <b>2</b> ➔ (2,1),(2,2),(2,3),(2,4),(2,5),(2,6) &nbsp;[6]</div>
            <div class="bb-line">• முதல் பகடை = <b>4</b> ➔ (4,1),(4,2),(4,3),(4,4),(4,5),(4,6) &nbsp;[6]</div>
            <div class="bb-line">• முதல் பகடை = <b>6</b> ➔ (6,1),(6,2),(6,3),(6,4),(6,5),(6,6) &nbsp;[6]</div>
            <div class="bb-line" style="margin-top:6px;"><b style="color:#fde047;">n(A) = 6 + 6 + 6 = 18</b> &nbsp;➔&nbsp; <b style="color:#4ade80;">P(A) = 18 / 36</b></div>
          `,
          bodyEn: `
            <div class="bb-line">• 1st die = <b>2</b> ➔ (2,1), (2,2), (2,3), (2,4), (2,5), (2,6) &nbsp;[6 outcomes]</div>
            <div class="bb-line">• 1st die = <b>4</b> ➔ (4,1), (4,2), (4,3), (4,4), (4,5), (4,6) &nbsp;[6 outcomes]</div>
            <div class="bb-line">• 1st die = <b>6</b> ➔ (6,1), (6,2), (6,3), (6,4), (6,5), (6,6) &nbsp;[6 outcomes]</div>
            <div class="bb-line" style="margin-top:6px;"><b style="color:#fde047;">n(A) = 6 + 6 + 6 = 18</b> &nbsp;➔&nbsp; <b style="color:#4ade80;">P(A) = 18 / 36</b></div>
          `,
          audioTa: "படி 3: இரட்டை எண்கள் 2, 4, 6. ஒவ்வொன்றிற்கும் 6 விளைவுகள் என n(A) சமம் 6 கூட்டல் 6 கூட்டல் 6 சமம் 18. P(A) சமம் 18 கீழ் 36.",
          audioEn: "Step 3: Even numbers on first die are 2, 4, and 6. Counting 6 pairs for each gives n(A) equals 6 plus 6 plus 6 equals 18, so P(A) equals 18 over 36."
        }),
        makeCalcStep({
          stepNum: 4,
          badgeTa: "🟠 படி 4: நிகழ்ச்சி B — கூடுதல் 8 கிடைக்கும் ஜோடிகள்",
          badgeEn: "🟠 Step 4: Event B — Favourable Outcomes for Total of 8",
          teacherTa: "இரு பகடை எண்களையும் கூட்டினால் <b>8</b> வரும் ஜோடிகளை வரிசைப்படுத்துவோம்.",
          teacherEn: "We need two numbers on the dice whose sum equals <b>8</b>:",
          bodyTa: `
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:center; margin-bottom:8px;">
              <thead><tr style="background:#7c2d12; color:#fde047;"><th style="padding:4px; border:1px solid #475569;">முதல் பகடை</th><th style="padding:4px; border:1px solid #475569;">இரண்டாம் பகடை</th><th style="padding:4px; border:1px solid #475569;">கூடுதல்</th></tr></thead>
              <tbody>
                <tr><td style="padding:3px; border:1px solid #334155;">2</td><td style="border:1px solid #334155;">6</td><td style="border:1px solid #334155; color:#fde047;">8</td></tr>
                <tr><td style="padding:3px; border:1px solid #334155;">3</td><td style="border:1px solid #334155;">5</td><td style="border:1px solid #334155;">8</td></tr>
                <tr><td style="padding:3px; border:1px solid #334155;">4</td><td style="border:1px solid #334155;">4</td><td style="border:1px solid #334155; color:#fde047;">8</td></tr>
                <tr><td style="padding:3px; border:1px solid #334155;">5</td><td style="border:1px solid #334155;">3</td><td style="border:1px solid #334155;">8</td></tr>
                <tr><td style="padding:3px; border:1px solid #334155;">6</td><td style="border:1px solid #334155;">2</td><td style="border:1px solid #334155; color:#fde047;">8</td></tr>
              </tbody>
            </table>
            <div class="bb-line">B = {(2,6), (3,5), (4,4), (5,3), (6,2)} ➔ <b style="color:#fde047;">n(B) = 5</b> | <b style="color:#4ade80;">P(B) = 5/36</b></div>
          `,
          bodyEn: `
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:center; margin-bottom:8px;">
              <thead><tr style="background:#7c2d12; color:#fde047;"><th style="padding:4px; border:1px solid #475569;">First Die</th><th style="padding:4px; border:1px solid #475569;">Second Die</th><th style="padding:4px; border:1px solid #475569;">Total</th></tr></thead>
              <tbody>
                <tr><td style="padding:3px; border:1px solid #334155;">2</td><td style="border:1px solid #334155;">6</td><td style="border:1px solid #334155; color:#fde047;">8</td></tr>
                <tr><td style="padding:3px; border:1px solid #334155;">3</td><td style="border:1px solid #334155;">5</td><td style="border:1px solid #334155;">8</td></tr>
                <tr><td style="padding:3px; border:1px solid #334155;">4</td><td style="border:1px solid #334155;">4</td><td style="border:1px solid #334155; color:#fde047;">8</td></tr>
                <tr><td style="padding:3px; border:1px solid #334155;">5</td><td style="border:1px solid #334155;">3</td><td style="border:1px solid #334155;">8</td></tr>
                <tr><td style="padding:3px; border:1px solid #334155;">6</td><td style="border:1px solid #334155;">2</td><td style="border:1px solid #334155; color:#fde047;">8</td></tr>
              </tbody>
            </table>
            <div class="bb-line">B = {(2,6), (3,5), (4,4), (5,3), (6,2)} ➔ <b style="color:#fde047;">n(B) = 5</b> | <b style="color:#4ade80;">P(B) = 5/36</b></div>
          `,
          audioTa: "படி 4: கூடுதல் 8 தரும் ஜோடிகள் (2,6), (3,5), (4,4), (5,3), (6,2) என 5 உள்ளன. P(B) சமம் 5 கீழ் 36.",
          audioEn: "Step 4: The pairs adding to 8 are (2,6), (3,5), (4,4), (5,3), and (6,2). So n(B) equals 5 and P(B) equals 5 over 36."
        }),
        makeTeacherIntroStep({
          stepNum: 5,
          badgeTa: "🔴 படி 5: ஏன் கூட்டல் விதி & ஏன் பொது உறுப்புகளைக் கழிக்கிறோம்?",
          badgeEn: "🔴 Step 5: Why OR Rule & Why Subtract Common Outcomes?",
          teacherTa: "வினா \"இரட்டை எண் <b>அல்லது (OR)</b> கூடுதல் 8\" என்கிறது. \"அல்லது\" வந்தால் <b>நிகழ்தகவின் கூட்டல் தேற்றம்</b> பயன்படுத்துவோம்.<br><br><b>ஏன் பொது உறுப்புகளைக் கழிக்க வேண்டும்?</b><br><b>(2, 6), (4, 4), (6, 2)</b> ஆகிய மூன்று ஜோடிகளும் A-லும் உள்ளன, B-லும் உள்ளன! இரண்டையும் வெறுமனே கூட்டினால் இவை <b>இருமுறை எண்ணப்படும்</b>. எனவே ஒருமுறை கழிக்கிறோம்!",
          teacherEn: "The word <b>OR</b> means A, B, or both can happen — so we use the <b>Addition Rule</b>.<br><br><b>Why subtract common outcomes?</b><br>Look at <b>(2, 6), (4, 4), (6, 2)</b> — they belong to BOTH Event A and Event B! Adding A and B directly counts these <b>3 pairs twice</b>, so we subtract them once!",
          formulaTa: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)  |  A ∩ B = {(2,6),(4,4),(6,2)} ➔ n(A ∩ B) = 3",
          formulaEn: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)  |  A ∩ B = {(2,6),(4,4),(6,2)} ➔ n(A ∩ B) = 3",
          audioTa: "படி 5: (2,6), (4,4), (6,2) ஆகிய 3 ஜோடிகளும் A மற்றும் B இரண்டிலும் உள்ளதால் இருமுறை எண்ணப்படாமல் இருக்க n(A வெட்டு B) = 3-ஐக் கழிக்கிறோம்.",
          audioEn: "Step 5: Because OR means union, we use the addition rule. The three pairs (2,6), (4,4), (6,2) appear in both A and B, so we subtract P(A intersection B) = 3/36 to avoid counting them twice."
        }),
        makeCalcStep({
          stepNum: 6,
          badgeTa: "⭐ படி 6: பிரதியிடல் & இறுதி விடை (5/9)",
          badgeEn: "⭐ Step 6: Calculate Final Probability & Simplify (5/9)",
          boxClass: "bb-box-green",
          teacherTa: "இப்போது மதிப்புகளைப் பிரதியிட்டு, தொகுதிகளைக் கூட்டி கழித்து 4-ஆல் சுருக்குவோம்!",
          teacherEn: "Total = 36, Event A = 18, Event B = 5, Common = 3. Substitute and simplify by 4!",
          bodyTa: `
            <div class="bb-line">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</div>
            <div class="bb-line">&nbsp;&nbsp;= 18/36 + 5/36 − 3/36 = (18 + 5 − 3) / 36 = <b style="color:#fde047;">20 / 36</b></div>
            <div class="bb-line" style="font-size:13px; color:#bbf7d0;">தொகுதி & பகுதியை 4-ஆல் வகுக்க (20÷4 = 5, 36÷4 = 9):</div>
            <div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">இறுதி விடை: P(A ∪ B) = 5 / 9</div>
          `,
          bodyEn: `
            <div class="bb-line">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</div>
            <div class="bb-line">&nbsp;&nbsp;= 18/36 + 5/36 − 3/36 = (18 + 5 − 3) / 36 = <b style="color:#fde047;">20 / 36</b></div>
            <div class="bb-line" style="font-size:13px; color:#bbf7d0;">Divide numerator & denominator by 4 (20÷4 = 5, 36÷4 = 9):</div>
            <div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Final Answer: P(A ∪ B) = 5 / 9</div>
          `,
          audioTa: "படி 6: 18 கீழ் 36 கூட்டல் 5 கீழ் 36 கழித்தல் 3 கீழ் 36 சமம் 20 கீழ் 36. 4-ஆல் சுருக்க இறுதி விடை 5 கீழ் 9.",
          audioEn: "Step 6: 18/36 + 5/36 - 3/36 equals 20/36. Dividing top and bottom by 4 gives the final answer 5/9."
        }),
        makeCalcStep({
          stepNum: 7,
          badgeTa: "💡 படி 7: பொதுத்தேர்வில் சூத்திரம் அடையாளம் காணும் அட்டவணை",
          badgeEn: "💡 Step 7: Exam Clue-to-Formula Table & Memory Trick",
          boxClass: "bb-box-yellow",
          teacherTa: "வினாவில் உள்ள குறிப்புச் சொற்களைப் பார்த்து உடனே சரியான சூத்திரத்தைத் தேர்ந்தெடுக்க இந்த அட்டவணையை நினைவில் கொள்ளுங்கள்!",
          teacherEn: "Use this quick clue table in the Public Exam to identify the exact formula in seconds!",
          bodyTa: `
            <table style="width:100%; border-collapse:collapse; font-size:12.5px; text-align:left; margin-bottom:8px;">
              <thead><tr style="background:#1e3a8a; color:#fde047;"><th style="padding:5px; border:1px solid #475569;">வினாவின் குறிப்புச் சொல்</th><th style="padding:5px; border:1px solid #475569;">சூத்திரம் / முறை</th></tr></thead>
              <tbody>
                <tr><td style="padding:4px; border:1px solid #334155;"><b>A அல்லது B</b> (Event A OR B)</td><td style="padding:4px; border:1px solid #334155; color:#4ade80;">கூட்டல் விதி: P(A)+P(B)−P(A∩B)</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;"><b>A மற்றும் B</b> (Event A AND B)</td><td style="padding:4px; border:1px solid #334155;">பொது உறுப்பு P(A∩B) / பெருக்கல் விதி</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;"><b>குறைந்தது ஒன்று</b> (At least one)</td><td style="padding:4px; border:1px solid #334155;">நிரப்பி முறை: 1 − P(ஒன்றுமில்லை)</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;"><b>இரண்டும் இல்லை</b> (Neither A nor B)</td><td style="padding:4px; border:1px solid #334155;">சேர்ப்பின் நிரப்பி: 1 − P(A∪B)</td></tr>
              </tbody>
            </table>
            <div class="bb-line" style="color:#fde047; font-size:13px;">🧠 <b>நினைவுக் குறிப்பு:</b> OR ➔ கூட்டி, பொதுவானதைக் கழி! &nbsp;|&nbsp; AND ➔ பொதுவானதை மட்டும் எடு!</div>
          `,
          bodyEn: `
            <table style="width:100%; border-collapse:collapse; font-size:12.5px; text-align:left; margin-bottom:8px;">
              <thead><tr style="background:#1e3a8a; color:#fde047;"><th style="padding:5px; border:1px solid #475569;">Question Clue</th><th style="padding:5px; border:1px solid #475569;">Formula to Identify</th></tr></thead>
              <tbody>
                <tr><td style="padding:4px; border:1px solid #334155;"><b>Event A OR Event B</b></td><td style="padding:4px; border:1px solid #334155; color:#4ade80;">Addition Rule: P(A)+P(B)−P(A∩B)</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;"><b>Event A AND Event B</b></td><td style="padding:4px; border:1px solid #334155;">Intersection P(A∩B) / Multiplication Rule</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;"><b>At least one event</b></td><td style="padding:4px; border:1px solid #334155;">Complement method: 1 − P(none)</td></tr>
                <tr><td style="padding:4px; border:1px solid #334155;"><b>Neither A nor B</b></td><td style="padding:4px; border:1px solid #334155;">Complement of Union: 1 − P(A∪B)</td></tr>
              </tbody>
            </table>
            <div class="bb-line" style="color:#fde047; font-size:13px;">🧠 <b>Memory Trick:</b> OR ➔ Add, then subtract common outcomes! &nbsp;|&nbsp; AND ➔ Common outcomes to both!</div>
          `,
          audioTa: "படி 7: நினைவுக் குறிப்பு — OR என்றால் கூட்டிப் பொதுவானதைக் கழிக்கவும்; AND என்றால் பொதுவானதை மட்டும் எடுக்கவும்.",
          audioEn: "Step 7: Memory trick: OR means add, then subtract the common outcomes. AND means find the outcomes common to both events."
        }),
        makeQuizStep({
          stepNum: 8,
          badgeTa: "📝 படி 8: உங்கள் புரிதலைச் சோதியுங்கள்!",
          badgeEn: "📝 Step 8: Test Your Understanding",
          quiz: [
            { qTa: "நிகழ்ச்சி A-ல் 8 சாதக விளைவுகள், B-ல் 6 விளைவுகள், மற்றும் இரண்டிற்கும் பொதுவாக 2 விளைவுகள் எனில், A அல்லது B (A OR B)-ல் எத்தனை விளைவுகள் உள்ளன?", qEn: "If two events have 8 favourable outcomes in A, 6 in B, and 2 common outcomes, how many outcomes are in A OR B?", optsTa: ["16", "14", "12", "10"], optsEn: ["16", "14", "12", "10"], ans: 2, expTa: "OR விதி: 8 + 6 − 2 = 12 (கூட்டி, பொதுவான 2-ஐக் கழிக்கவும்!).", expEn: "n(A ∪ B) = 8 + 6 − 2 = 12! Add both, then subtract the 2 common outcomes." },
            { qTa: "இரு பகடை உருட்டலில் P(A ∩ B) = 3/36-ஐ ஏன் கழிக்கிறோம்?", qEn: "Why do we subtract P(A ∩ B) = 3/36 when two dice are rolled?", optsTa: ["(2,6),(4,4),(6,2) ஆகியவை இருமுறை எண்ணப்படுவதைத் தவிர்க்க", "மொத்த விளைவுகள் 36-ஆக இருப்பதால்"], optsEn: ["So (2,6), (4,4), (6,2) are not counted twice", "Because total outcomes = 36"], ans: 0, expTa: "இம்மூன்று ஜோடிகளும் A & B இரண்டிலும் உள்ளதால் ஒருமுறை கழிக்கிறோம்.", expEn: "Those 3 pairs sit inside BOTH A and B, so subtracting once prevents double counting." }
          ]
        })
      ]
    });

    // --- UNIT 8: u8_add_q3 ---
    attachPairBB(em[8], tm[8], 'u8_add_q3', {
      title: "கற்பித்தல் முறை • கூட்டுச் சராசரி (x̄ = 24)",
      engTitle: "Teaching Mode • Arithmetic Mean of Frequency Table (24)",
      steps: [
        makeTeacherIntroStep({
          stepNum: 1,
          badgeTa: "📌 படி 1: கூட்டுச் சராசரி சூத்திரம்",
          badgeEn: "📌 Step 1: Arithmetic Mean Formula",
          teacherTa: "மாணவர்களே, மதிப்புகள் x மற்றும் நிகழ்வெண் f கொடுத்தால், fx நிரல் உருவாக்கி x̄ = Σfx / Σf காண வேண்டும்.",
          teacherEn: "Students, for grouped data with values x and frequencies f, create an fx column and compute x̄ = Σfx / Σf.",
          formulaTa: "x̄ = Σfx / Σf",
          formulaEn: "x̄ = Σfx / Σf",
          audioTa: "படி 1: x மற்றும் f பெருக்கி fx காண வேண்டும். பிறகு சிக்மா fx-ஐ சிக்மா f-ஆல் வகுக்கச் சராசரி கிடைக்கும்.",
          audioEn: "Step 1: Multiply x and f to get fx, then divide sum of fx by sum of f."
        }),
        makeCalcStep({
          stepNum: 2,
          badgeTa: "⭐ படி 2: fx அட்டவணை & இறுதி விடை (24)",
          badgeEn: "⭐ Step 2: fx Table & Final Mean (24)",
          boxClass: "bb-box-green",
          bodyTa: `<div class="bb-line">• Σf = 2 + 3 + 4 + 1 = <b>10</b></div><div class="bb-line">• Σfx = 20 + 60 + 120 + 40 = <b>240</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">சராசரி x̄ = 240 / 10 = 24</div>`,
          bodyEn: `<div class="bb-line">• Σf = 2 + 3 + 4 + 1 = <b>10</b></div><div class="bb-line">• Σfx = 20 + 60 + 120 + 40 = <b>240</b></div><div class="bb-pill-magenta" style="font-size:18px; margin-top:8px;">Mean x̄ = 240 / 10 = 24</div>`,
          audioTa: "படி 2: சிக்மா f சமம் 10, சிக்மா fx சமம் 240. எனவே சராசரி 240 கீழ் 10 சமம் 24.",
          audioEn: "Step 2: Sum of f is 10 and sum of fx is 240, so Mean equals 240 divided by 10 equals 24."
        }),
        makeQuizStep({
          stepNum: 3,
          quiz: [
            { qTa: "Σfx = 240, Σf = 10 எனில் சராசரி x̄ என்ன?", qEn: "If Σfx = 240 and Σf = 10, what is x̄?", optsTa: ["24", "2400", "2.4"], optsEn: ["24", "2400", "2.4"], ans: 0, expTa: "240 / 10 = 24.", expEn: "240 / 10 = 24." }
          ]
        })
      ]
    });
  }

  // --------------------------------------------------------------------------
  // 5. ENHANCE CH 1-4 VIDEO-SOLUTION BIG SUMS WITH TEACHING INTRO + EXAM QUIZ
  // --------------------------------------------------------------------------
  function applyCh1To4VideoEnhancements(em, tm) {
    // Unit 1 video sums
    upgradeExistingVideoBB(em[1], tm[1], '1_4', {
      engTitle: 'Teaching Mode • Show A × A = (B × B) ∩ (C × C)',
      intro: {
        badgeTa: '👩‍🏫 படி 1: ஆசிரியர் உத்தி (LHS = RHS நிரூபணம்)',
        badgeEn: '👩‍🏫 Step 1: Teacher Strategy (LHS = RHS Proof)',
        teacherTa: 'மாணவர்களே, வீடியோ விளக்கத்தின் படி முதலில் A × A (LHS)-ஐத் தனியாகக் காண்க. பிறகு B × B மற்றும் C × C கண்டு அவற்றின் பொதுச் சோடிகளை (∩) எடுத்தால் LHS = RHS என எளிதில் நிரூபிக்கலாம்!',
        teacherEn: 'Students, just like in the video lesson, compute A × A (LHS) first, then find B × B and C × C separately and take their common pairs (∩) to verify LHS = RHS!',
        formulaTa: 'A × A = (B × B) ∩ (C × C)  |  ∩ = இரு கணங்களிலும் உள்ள பொதுச் சோடிகள் மட்டும்',
        formulaEn: 'A × A = (B × B) ∩ (C × C)  |  ∩ = Common ordered pairs only',
        audioTa: 'படி 1: முதலில் இடப்பக்கம் A பெருக்கல் A காண்க. பிறகு வலப்பக்கம் B பெருக்கல் B மற்றும் C பெருக்கல் C கண்டு பொதுவான சோடிகளை எடுக்கவும்.',
        audioEn: 'Step 1: Compute LHS A cross A first, then compute B cross B and C cross C and take their intersection.'
      },
      tips: {
        tipsTa: ['A = {5, 6} என்பதால் A × A-ல் 2 × 2 = 4 சோடிகள் மட்டும் இருக்கும்.', 'B × B-ல் 9 சோடிகள், C × C-ல் 9 சோடிகள் இருக்கும்—பொதுச் சோடிகள் 4 மட்டும்!', 'இறுதியில் "(1) மற்றும் (2)-லிருந்து LHS = RHS" என எழுதுக.'],
        tipsEn: ['A × A has 2 × 2 = 4 pairs; B × B and C × C each have 9 pairs.', 'Intersection ∩ keeps ONLY the 4 pairs present in BOTH B × B and C × C.', 'Conclude clearly: From (1) and (2), LHS = RHS.']
      },
      quiz: [
        { qTa: 'n(B) = 3 எனில் n(B × B) எவ்வளவு?', qEn: 'If n(B) = 3, how many pairs are in B × B?', optsTa: ['6', '9', '3'], optsEn: ['6', '9', '3'], ans: 1, expTa: '3 × 3 = 9 சோடிகள்.', expEn: '3 × 3 = 9 ordered pairs.' },
        { qTa: '(B × B) ∩ (C × C)-ல் உள்ள பொதுச் சோடிகள் எத்தனை?', qEn: 'How many common pairs are in (B × B) ∩ (C × C)?', optsTa: ['4', '6', '9'], optsEn: ['4', '6', '9'], ans: 0, expTa: '4 பொதுச் சோடிகள்: (5,5), (5,6), (6,5), (6,6).', expEn: '4 pairs: (5,5), (5,6), (6,5), (6,6).' }
      ]
    });

    upgradeExistingVideoBB(em[1], tm[1], '1_5', {
      engTitle: 'Teaching Mode • Verify A × (B ∪ C) = (A × B) ∪ (A × C)',
      intro: {
        badgeTa: '👩‍🏫 படி 1: பட்டியல் வடிவம் & பங்கீட்டு உத்தி',
        badgeEn: '👩‍🏫 Step 1: Roster Form & Distributive Strategy',
        teacherTa: 'மாணவர்களே, வீடியோவில் முக்கியமாகக் கவனிக்க வேண்டியது: <b>W = {0, 1, 2...}</b> (0 உண்டு!), <b>N = {1, 2, 3...}</b> (0 இல்லை!). முதலில் A, B, C-ஐ எண்களாக மாற்றினால்தான் கணக்கு சரியாகும்!',
        teacherEn: 'Students, watch the key rule from the video: <b>W (Whole numbers) starts at 0</b>, while <b>N (Natural numbers) starts at 1</b>! Always convert set-builder notation to roster form first!',
        formulaTa: 'A = {0, 1}, B = {2, 3, 4}, C = {3, 5}  |  ∪ = சேர்ப்பு (அனைத்தும்)',
        formulaEn: 'A = {0, 1}, B = {2, 3, 4}, C = {3, 5}  |  ∪ = Union (combine without repeats)',
        audioTa: 'படி 1: முழு எண்கள் W பூஜ்ஜியத்தில் தொடங்கும், இயல் எண்கள் N ஒன்றில் தொடங்கும். எனவே முதலில் A, B, C கணங்களைப் பட்டியல் வடிவில் எழுதிக் கொள்ளுங்கள்.',
        audioEn: 'Step 1: Whole numbers W start from 0 and Natural numbers N start from 1. Always write A, B, C in roster form first.'
      },
      tips: {
        tipsTa: ['x < 2 மற்றும் x ∈ W ➔ A = {0, 1} (2 சேராது!).', '1 < x ≤ 4 மற்றும் x ∈ N ➔ B = {2, 3, 4} (1 சேராது, 4 சேரும்!).', 'சேர்ப்பு (∪) செய்யும்போது ஒரே சோடியை இருமுறை எழுதக் கூடாது.'],
        tipsEn: ['x < 2, x ∈ W gives A = {0, 1} (strictly less than 2).', '1 < x ≤ 4, x ∈ N gives B = {2, 3, 4} (excludes 1, includes 4).', 'Do not repeat duplicate ordered pairs in Union (∪).']
      },
      quiz: [
        { qTa: 'A = {x ∈ W | x < 2} என்றால் A என்ன?', qEn: 'What is A = {x ∈ W | x < 2} in roster form?', optsTa: ['{1}', '{0, 1}', '{0, 1, 2}'], optsEn: ['{1}', '{0, 1}', '{0, 1, 2}'], ans: 1, expTa: 'W-ல் 0 உண்டு, < 2 என்பதால் {0, 1}.', expEn: 'Whole numbers < 2 are {0, 1}.' },
        { qTa: 'B = {2, 3, 4}, C = {3, 5} எனில் B ∪ C என்ன?', qEn: 'For B = {2, 3, 4} and C = {3, 5}, what is B ∪ C?', optsTa: ['{3}', '{2, 3, 4, 5}', '{2, 4, 5}'], optsEn: ['{3}', '{2, 3, 4, 5}', '{2, 4, 5}'], ans: 1, expTa: '∪ அனைத்தையும் சேர்க்கும்: {2, 3, 4, 5}.', expEn: 'Union combines all elements: {2, 3, 4, 5}.' }
      ]
    });

    // Unit 2 video sums
    upgradeExistingVideoBB(em[2], tm[2], '2_8', {
      engTitle: 'Teaching Mode • Sum of Numbers Divisible by 7 (300 to 600)',
      intro: {
        badgeTa: '👩‍🏫 படி 1: a, l கண்டறியும் வீடியோ சூட்சுமம்',
        badgeEn: '👩‍🏫 Step 1: Video Trick to Find First Term (a) & Last Term (l)',
        teacherTa: 'மாணவர்களே, 300-க்கும் 600-க்கும் இடையே 7-ஆல் வகுபடும் எண்களைக் காண 300÷7 மற்றும் 600÷7 செய்து மீதியைப் பாருங்கள்: முதல் எண் <b>300 + (7 − மீதி)</b>; கடைசி எண் <b>600 − மீதி</b>!',
        teacherEn: 'Students, use this video trick for "between 300 and 600 divisible by 7": divide 300 by 7 (remainder 6 → add 7−6 = 1 → <b>a = 301</b>), and divide 600 by 7 (remainder 5 → subtract 5 → <b>l = 595</b>)!',
        formulaTa: 'n = [(l − a) / d] + 1  |  Sₙ = (n / 2) [a + l]',
        formulaEn: 'n = [(l − a) / d] + 1  |  Sₙ = (n / 2) [a + l]',
        audioTa: 'படி 1: 300-ஐ 7-ஆல் வகுத்தால் மீதி 6 வரும்; 7 கழித்தல் 6 சமம் 1 கூட்ட a சமம் 301. 600-ஐ 7-ஆல் வகுத்தால் மீதி 5 வரும்; 5-ஐக் கழிக்க l சமம் 595.',
        audioEn: 'Step 1: 300 divided by 7 gives remainder 6, so add 1 to get a equals 301. 600 divided by 7 gives remainder 5, so subtract 5 to get l equals 595.'
      },
      tips: {
        tipsTa: ['a = 301, l = 595 கண்டுபிடிப்பதற்கு 1 மதிப்பெண்!', 'n = [(595−301)/7] + 1 = 42 + 1 = 43 (கடைசியில் +1 மறக்காதீர்கள்!).', 'S₄₃ = (43/2)(301 + 595) = 43 × 448 = 19,264.'],
        tipsEn: ['Finding a = 301 and l = 595 carries 1 full mark.', 'Do not forget "+ 1" in n = [(l−a)/d] + 1 = 43!', 'Multiply carefully: 43 × 448 = 19,264.']
      },
      quiz: [
        { qTa: '300-க்குப் பிறகு 7-ஆல் வகுபடும் முதல் எண் எது?', qEn: 'What is the first number after 300 divisible by 7?', optsTa: ["300", "301", "307"], optsEn: ["300", "301", "307"], ans: 1, expTa: "300 + (7 − 6) = 301.", expEn: "300 + (7 − 6) = 301." },
        { qTa: '301 முதல் 595 வரை மொத்தம் எத்தனை உறுப்புகள் (n)?', qEn: "How many terms 'n' are there from 301 to 595?", optsTa: ["42", "43", "44"], optsEn: ["42", "43", "44"], ans: 1, expTa: "[(595−301)/7] + 1 = 42 + 1 = 43.", expEn: "[(595−301)/7] + 1 = 42 + 1 = 43." }
      ]
    });

    upgradeExistingVideoBB(em[2], tm[2], '2_13', {
      engTitle: 'Teaching Mode • Sum of Squares 16² + 17² + ... + 30²',
      intro: {
        badgeTa: '👩‍🏫 படி 1: நடுத்தொடரை 1-லிருந்து பிரிக்கும் முறை',
        badgeEn: '👩‍🏫 Step 1: Splitting Middle Series from 1',
        teacherTa: 'மாணவர்களே, Σn² சூத்திரம் 1²-லிருந்து தொடங்கினால் மட்டுமே வேலை செய்யும்! எனவே <b>16² + ... + 30² = (1² முதல் 30²) − (1² முதல் 15²)</b> என எழுதித் தீர்க்கிறோம்.',
        teacherEn: 'Students, Σn² ONLY works starting from 1²! So we rewrite <b>16² + ... + 30² = (1² to 30²) − (1² to 15²)</b> (Notice we subtract up to 15², NOT 16²!).',
        formulaTa: 'Σn² = n(n + 1)(2n + 1) / 6',
        formulaEn: 'Σn² = n(n + 1)(2n + 1) / 6',
        audioTa: 'படி 1: 16 ஸ்கொயர் முதல் 30 ஸ்கொயர் வரை காண, 1 முதல் 30 வர்க்கக் கூடுதலிலிருந்து 1 முதல் 15 வர்க்கக் கூடுதலைக் கழிக்க வேண்டும்.',
        audioEn: 'Step 1: To find 16 squared to 30 squared, take the sum from 1 to 30 and subtract the sum from 1 to 15.'
      },
      tips: {
        tipsTa: ['16² விடையிலேயே இருக்க வேண்டும் என்பதால் 15² வரை மட்டுமே கழிக்க வேண்டும்.', 'n=30: (30×31×61)/6 = 9,455; n=15: (15×16×31)/6 = 1,240.', '9,455 − 1,240 = 8,215.'],
        tipsEn: ['Subtract up to 15² (NOT 16²) because 16² stays in our sum!', 'For n=30: 9,455; for n=15: 1,240.', '9,455 − 1,240 = 8,215.']
      },
      quiz: [
        { qTa: '16² + ... + 30² காண எது வரை கழிக்க வேண்டும்?', qEn: 'To find 16² + ... + 30², subtract 1² + ... up to:', optsTa: ["14²", "15²", "16²"], optsEn: ["14²", "15²", "16²"], ans: 1, expTa: "16-க்கு முந்தைய எண் 15 என்பதால் 15² வரை கழிக்க வேண்டும்.", expEn: "Subtract up to 15² so 16² remains included." }
      ]
    });

    // Unit 3 video sums
    upgradeExistingVideoBB(em[3], tm[3], '3_1_3', {
      engTitle: 'Teaching Mode • Solve 3-Variable Linear System',
      intro: {
        badgeTa: '👩‍🏫 படி 1: 3→2→1 மாறி நீக்கும் திட்டம்',
        badgeEn: '👩‍🏫 Step 1: 3→2→1 Variable Elimination Strategy',
        teacherTa: 'மாணவர்களே, (1) x+y+z=5, (2) 2x−y+z=9-ல் +y மற்றும் −y எதிர் குறிகளாக உள்ளன! எனவே இருமுறை <b>y-ஐ நீக்கினால்</b> x, z கொண்ட 2 சமன்பாடுகள் எளிதாகக் கிடைக்கும்.',
        teacherEn: 'Students, notice (1) has +y and (2) has −y! Eliminating <b>y</b> twice reduces the 3-variable system into a clean 2-variable system in x and z!',
        formulaTa: 'சமன்பாடு (1)+(2) ➔ 3x + 2z = 14  |  2×(1)+(3) ➔ 3x + 5z = 26',
        formulaEn: 'Eq(1)+(2) ➔ 3x + 2z = 14  |  2×Eq(1)+(3) ➔ 3x + 5z = 26',
        audioTa: 'படி 1: சமன்பாடு 1 மற்றும் 2-ல் y எதிர் குறிகளில் உள்ளதால் y-ஐ நீக்கி x, z சமன்பாடுகள் உருவாக்குவோம்.',
        audioEn: 'Step 1: Since equation 1 has +y and equation 2 has -y, eliminate y twice to solve for x and z easily.'
      },
      tips: {
        tipsTa: ['முதலில் ஒரே மாறியை (y) இரு ஜோடிகளில் நீக்க வேண்டும்.', 'z = 4 ➔ x = 2 ➔ y = −1 எனக் கண்ட பின் (1)-ல் x+y+z = 2−1+4 = 5 எனச் சரிபார்க்கவும்!'],
        tipsEn: ['Eliminate the SAME variable twice.', 'Verify x=2, y=−1, z=4 in Eq (1): 2 + (−1) + 4 = 5!']
      },
      quiz: [
        { qTa: 'இத்தொகுப்பின் சரியான தீர்வு (x, y, z) எது?', qEn: 'What is the verified solution (x, y, z)?', optsTa: ["(2, −1, 4)", "(1, 2, 2)", "(4, −1, 2)"], optsEn: ["(2, −1, 4)", "(1, 2, 2)", "(4, −1, 2)"], ans: 0, expTa: "x=2, y=−1, z=4 அனைத்து சமன்பாடுகளையும் நிறைவு செய்யும்.", expEn: "(2, −1, 4) satisfies all three equations." }
      ]
    });

    upgradeExistingVideoBB(em[3], tm[3], '3_2_3', {
      engTitle: 'Teaching Mode • Square Root of 64x⁴ − 16x³ + 17x² − 2x + 1',
      intro: {
        badgeTa: '👩‍🏫 படி 1: வகுத்தல் முறை வர்க்கமூலத்தின் 3 விதிகள்',
        badgeEn: '👩‍🏫 Step 1: 3 Golden Rules of Polynomial Square Root',
        teacherTa: 'மாணவர்களே, பல்லுறுப்புக்கோவை வர்க்கமூலத்தில் 3 விதிகள்: (1) முதல் உறுப்பின் √ எடு (√64x⁴ = 8x²). (2) <b>இரு உறுப்புகளை ஒன்றாகக் கீழே இறக்கு</b>. (3) எப்போதும் <b>ஈவை 2-ஆல் பெருக்கி</b> புதிய வகுத்தியைத் தொடங்கு!',
        teacherEn: 'Students, follow 3 rules for polynomial square root: (1) Take √ of first term (8x²). (2) Bring down <b>2 terms together</b>. (3) <b>Double the current quotient</b> for the next divisor!',
        formulaTa: '√(64x⁴ − 16x³ + 17x² − 2x + 1) = | 8x² − x + 1 |',
        formulaEn: '√(64x⁴ − 16x³ + 17x² − 2x + 1) = | 8x² − x + 1 |',
        audioTa: 'படி 1: முதல் உறுப்பு 64x அடுக்கு 4-ன் வர்க்கமூலம் 8x அடுக்கு 2. ஒவ்வொரு படியிலும் இரு உறுப்புகளை இறக்கி, ஈவை இரண்டால் பெருக்க வேண்டும்.',
        audioEn: 'Step 1: Square root of first term 64x⁴ is 8x². Bring down two terms each time and double the quotient.'
      },
      tips: {
        tipsTa: ['இறுதி விடையை மட்டு மதிப்புக் குறியீட்டில் | 8x² − x + 1 | என எழுதுவதற்கு ½ மதிப்பெண் உண்டு!', 'கழிக்கும்போது கீழ் வரிசையின் குறிகளை மாற்ற மறக்காதீர்கள்.'],
        tipsEn: ['Always wrap final answer in absolute value bars: | 8x² − x + 1 |!', 'Flip signs of every term when subtracting in long division.']
      },
      quiz: [
        { qTa: '64x⁴ − 16x³ + 17x² − 2x + 1-ன் வர்க்கமூலம் என்ன?', qEn: 'What is the square root of 64x⁴ − 16x³ + 17x² − 2x + 1?', optsTa: ["|8x² + x + 1|", "|8x² − x + 1|", "|8x² − x − 1|"], optsEn: ["|8x² + x + 1|", "|8x² − x + 1|", "|8x² − x − 1|"], ans: 1, expTa: "ஈவு = 8x² − x + 1 ➔ |8x² − x + 1|.", expEn: "Quotient is 8x² − x + 1, written as |8x² − x + 1|." }
      ]
    });

    // Unit 4 video sums (4_2_10 Scale < 1, 4_2_11 Scale > 1, 4_2_12 Tangents, plus BPT/Pythagoras/ABT/AltSeg)
    upgradeExistingVideoBB(em[4], tm[4], '4_2_10', {
      engTitle: 'Teaching Mode • Similar Triangle Construction (Scale 3/5 < 1)',
      tips: {
        tipsTa: ['3/5 < 1 என்பதால் புதிய ΔP\'QR\' பெரிய ΔPQR-க்கு உள்ளே அமையும்.', 'பகுதி 5-ஐ (Q₅) முதலில் R உடன் இணைக்க வேண்டும்; பிறகு 3-ல் (Q₃) இணைகோடு வரைய வேண்டும்.', 'கரடுமுரடான படம் (Rough Diagram) கட்டாயம் வரைக!'],
        tipsEn: ['Since 3/5 < 1, new ΔP\'QR\' lies INSIDE original ΔPQR.', 'Always join denominator Q₅ to R first, then draw parallel from Q₃.', 'Draw a neat Rough Diagram first for 1 full mark!']
      },
      quiz: [
        { qTa: 'அளவு காரணி 3/5 (< 1) எனில் புதிய முக்கோணம் எங்கே அமையும்?', qEn: 'For scale factor 3/5 (< 1), where does the new triangle lie?', optsTa: ['கொடுக்கப்பட்ட முக்கோணத்திற்கு உள்ளே', 'வெளியே (பெரிதாக)'], optsEn: ['Inside original triangle', 'Outside (larger)'], ans: 0, expTa: '3/5 < 1 என்பதால் சிறியதாக உள்ளே அமையும்.', expEn: 'Since 3/5 < 1, it is smaller and inside.' },
        { qTa: 'முதலில் எந்தப் புள்ளியை R உடன் இணைக்க வேண்டும்?', qEn: 'Which arc point is joined to R first?', optsTa: ['Q₃', 'Q₅ (பகுதி / Denominator)'], optsEn: ['Q₃', 'Q₅ (Denominator)'], ans: 1, expTa: 'எப்போதும் பகுதி (Denominator = 5) முதலில் R உடன் இணையும்.', expEn: 'Always connect the denominator (Q₅) to R first.' }
      ]
    });

    upgradeExistingVideoBB(em[4], tm[4], '4_2_11', {
      engTitle: 'Teaching Mode • Similar Triangle Construction (Scale 7/4 > 1)',
      tips: {
        tipsTa: ['7/4 > 1 என்பதால் BC மற்றும் BA பக்கங்களை நீட்ட வேண்டும்; புதிய ΔA\'BC\' வெளியே பெரிதாக அமையும்.', 'பகுதி 4-ஐ (B₄) முதலில் C உடன் இணைத்து, 7-ல் (B₇) இணைகோடு வரைய வேண்டும்.'],
        tipsEn: ['Since 7/4 > 1, extend BC and BA; new ΔA\'BC\' lies OUTSIDE (larger).', 'Join denominator B₄ to C first, then draw parallel from B₇ to hit extended BC at C\'.']
      },
      quiz: [
        { qTa: 'அளவு காரணி 7/4 (> 1) எனில் புதிய முக்கோணம் எங்கே அமையும்?', qEn: 'For scale factor 7/4 (> 1), where does the new triangle lie?', optsTa: ['உள்ளே (சிறியதாக)', 'வெளியே (பெரியதாக)'], optsEn: ['Inside (smaller)', 'Outside (larger)'], ans: 1, expTa: '7/4 > 1 என்பதால் வெளியே பெரியதாக அமையும்.', expEn: 'Since 7/4 > 1, it is larger and outside.' },
        { qTa: 'முதலில் C உடன் இணைக்க வேண்டிய புள்ளி எது?', qEn: 'Which point is joined to C first?', optsTa: ['B₄ (பகுதி / Denominator)', 'B₇'], optsEn: ['B₄ (Denominator)', 'B₇'], ans: 0, expTa: 'பகுதி 4 என்பதால் B₄C முதலில் இணைக்கப்படும்.', expEn: 'Denominator is 4, so join B₄ to C first.' }
      ]
    });

    upgradeExistingVideoBB(em[4], tm[4], '4_2_12', {
      engTitle: 'Teaching Mode • Two Tangents from External Point (8M)',
      tips: {
        tipsTa: ['OP-க்கு மையக்குத்துக்கோடு வரைந்து நடுப்புள்ளி M காண வேண்டும்.', 'இரண்டாம் வட்டம் MO ஆரத்தில் A மற்றும் B-ல் வெட்டும்.', 'PA = PB = √(d² − r²) = √(5² − 3²) = 4 செ.மீ எனச் சரிபார்ப்பு எழுதவும்!'],
        tipsEn: ['Draw perpendicular bisector of OP to find midpoint M.', 'Circle with centre M and radius MO cuts main circle at A and B.', 'Always verify tangent length: PA = PB = √(5² − 3²) = 4 cm.']
      },
      quiz: [
        { qTa: 'r = 3 செ.மீ, OP = 5 செ.மீ எனில் தொடுகோட்டின் நீளம் PA எவ்வளவு?', qEn: 'If r = 3 cm and OP = 5 cm, what is tangent length PA?', optsTa: ['3 cm', '4 cm', '5 cm'], optsEn: ['3 cm', '4 cm', '5 cm'], ans: 1, expTa: 'PA = √(5² − 3²) = √(25 − 9) = √16 = 4 cm.', expEn: 'PA = √(5² − 3²) = √(25 − 9) = √16 = 4 cm.' }
      ]
    });
  }

  // --------------------------------------------------------------------------
  // 6. APPLY ALL UPGRADES ON LOAD
  // --------------------------------------------------------------------------
  const em = {
    1: typeof MATHS_EM_UNIT_1_DATA !== 'undefined' ? MATHS_EM_UNIT_1_DATA : null,
    2: typeof MATHS_EM_UNIT_2_DATA !== 'undefined' ? MATHS_EM_UNIT_2_DATA : null,
    3: typeof MATHS_EM_UNIT_3_DATA !== 'undefined' ? MATHS_EM_UNIT_3_DATA : null,
    4: typeof MATHS_EM_UNIT_4_DATA !== 'undefined' ? MATHS_EM_UNIT_4_DATA : null,
    5: typeof MATHS_EM_UNIT_5_DATA !== 'undefined' ? MATHS_EM_UNIT_5_DATA : null,
    6: typeof MATHS_EM_UNIT_6_DATA !== 'undefined' ? MATHS_EM_UNIT_6_DATA : null,
    7: typeof MATHS_EM_UNIT_7_DATA !== 'undefined' ? MATHS_EM_UNIT_7_DATA : null,
    8: typeof MATHS_EM_UNIT_8_DATA !== 'undefined' ? MATHS_EM_UNIT_8_DATA : null
  };
  const tm = {
    1: typeof MATHS_TM_UNIT_1_DATA !== 'undefined' ? MATHS_TM_UNIT_1_DATA : null,
    2: typeof MATHS_TM_UNIT_2_DATA !== 'undefined' ? MATHS_TM_UNIT_2_DATA : null,
    3: typeof MATHS_TM_UNIT_3_DATA !== 'undefined' ? MATHS_TM_UNIT_3_DATA : null,
    4: typeof MATHS_TM_UNIT_4_DATA !== 'undefined' ? MATHS_TM_UNIT_4_DATA : null,
    5: typeof MATHS_TM_UNIT_5_DATA !== 'undefined' ? MATHS_TM_UNIT_5_DATA : null,
    6: typeof MATHS_TM_UNIT_6_DATA !== 'undefined' ? MATHS_TM_UNIT_6_DATA : null,
    7: typeof MATHS_TM_UNIT_7_DATA !== 'undefined' ? MATHS_TM_UNIT_7_DATA : null,
    8: typeof MATHS_TM_UNIT_8_DATA !== 'undefined' ? MATHS_TM_UNIT_8_DATA : null
  };

  for (let u = 1; u <= 8; u++) {
    if (em[u] && FORMULAS_EM[u]) em[u].formulas = FORMULAS_EM[u];
    if (tm[u] && FORMULAS_TM[u]) tm[u].formulas = FORMULAS_TM[u];
  }

  applyCh5To8Upgrades(em, tm);
  applyCh1To4VideoEnhancements(em, tm);
})();
