/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 4: Quadratic Equations
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 4,
    id: "m10_ch4",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Quadratic Equations",
    summary: "Complete 45-question mastery bank: Standard form checks, Factorisation, Quadratic Formula, Discriminant & nature of roots, finding k, and classic word problems (integers, ages, triangles, rectangles, trains, boats, taps).",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Completing the Square Method.",
    formulas: [
      { title: "Standard Form", expr: "ax² + bx + c = 0, where a ≠ 0" },
      { title: "Quadratic Formula", expr: "x = (-b ± √(b² - 4ac)) / (2a)" },
      { title: "Discriminant (D)", expr: "D = b² - 4ac" },
      { title: "Nature of Roots", expr: "D > 0: 2 distinct real • D = 0: 2 equal real • D < 0: No real roots" },
      { title: "Equal Root Value", expr: "When D = 0, both roots equal -b / (2a)" }
    ],
    revisionTable: [
      { topic: "Quadratic check", rule: "Expand & simplify first; highest power MUST be 2 (a ≠ 0)" },
      { topic: "D > 0", rule: "Two distinct real roots" },
      { topic: "D = 0", rule: "Two equal real roots (write both: -b/2a, -b/2a)" },
      { topic: "D < 0", rule: "No real roots" },
      { topic: "Reject impossible roots", rule: "Drop negative speed, negative length, negative age, or k = 0 when a = k" },
      { topic: "Speed–Time rule", rule: "Time = Distance / Speed; upstream = slower → MORE time" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Word Problems / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c4_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Write the standard form of a quadratic equation and the restriction on a.",
        ans: "<div class='step-line'><b>ax² + bx + c = 0</b>, where a, b, c are real numbers and <b>a ≠ 0</b>.</div><span class='ans-box'>ax² + bx + c = 0 (a ≠ 0)</span>",
        teacherNote: "If a = 0, the x² term vanishes and the equation collapses into a linear equation bx + c = 0!",
        practice: { q: "Identify a, b, c in 3x² - 7 = 2x.", ans: "3x² - 2x - 7 = 0 ⇒ <b>a = 3, b = -2, c = -7</b>." },
        steps: [{ badge: "Standard Form", html: "ax² + bx + c = 0, a ≠ 0." }]
      },
      {
        id: "c4_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Check whether (x + 1)² = 2(x - 3) is a quadratic equation.",
        ans: "<div class='step-line'>x² + 2x + 1 = 2x - 6 ⇒ <b>x² + 7 = 0</b> (a = 1 ≠ 0).</div><span class='ans-box'>Yes, quadratic</span>",
        teacherNote: "Always simplify both sides first — even when 2x cancels out, x² still survives!",
        practice: { q: "Check whether (x - 2)(x + 1) = (x - 1)(x + 3) is quadratic.", ans: "3x - 1 = 0 ⇒ <b>No</b> (x² cancels)." },
        steps: [{ badge: "Simplify", html: "x² + 7 = 0 ⇒ <b>Yes</b>." }]
      },
      {
        id: "c4_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Find the discriminant of 2x² - 4x + 3 = 0.",
        ans: "<div class='step-line'>D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = <b>-8</b> (no real roots).</div><span class='ans-box'>D = -8</span>",
        teacherNote: "Square negative b carefully: (-4)² = <b>+16</b>, never -16!",
        practice: { q: "Find D for x² + 6x + 9 = 0.", ans: "36 - 36 = <b>0</b> (equal real roots)." },
        steps: [{ badge: "Formula", html: "16 - 24 = <b>-8</b>" }]
      },
      {
        id: "c4_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. State the nature of roots when D &gt; 0, D = 0, and D &lt; 0.",
        ans: "<div class='step-line'><b>D &gt; 0:</b> Two distinct real roots.<br><b>D = 0:</b> Two equal real roots.<br><b>D &lt; 0:</b> No real roots.</div><span class='ans-box'>D&gt;0: 2 distinct • D=0: 2 equal • D&lt;0: None</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 540 198' xmlns='http://www.w3.org/2000/svg'><rect x='2' y='2' width='536' height='194' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='270' y='19' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>Discriminant D = b² - 4ac &amp; Nature of Roots (shown for a &gt; 0)</text><rect x='10' y='28' width='166' height='158' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='93' y='44' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#15803d' text-anchor='middle'>D &gt; 0</text><line x1='24' y1='110' x2='162' y2='110' stroke='#0f172a' stroke-width='1.4'/><line x1='93' y1='52' x2='93' y2='140' stroke='#0f172a' stroke-width='1.1' stroke-dasharray='3 2'/><text x='161' y='106' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a' text-anchor='end'>x</text><path d='M 40 48 Q 93 206 146 48' fill='none' stroke='#16a34a' stroke-width='2.6' stroke-linecap='round'/><circle cx='68.4' cy='110' r='4.3' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><circle cx='117.6' cy='110' r='4.3' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><text x='93' y='156' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>Two x-intercepts</text><text x='93' y='172' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#15803d' text-anchor='middle'>2 distinct real roots</text><rect x='187' y='28' width='166' height='158' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='270' y='44' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#0369a1' text-anchor='middle'>D = 0</text><line x1='201' y1='116' x2='339' y2='116' stroke='#0f172a' stroke-width='1.4'/><line x1='270' y1='52' x2='270' y2='140' stroke='#0f172a' stroke-width='1.1' stroke-dasharray='3 2'/><text x='338' y='112' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a' text-anchor='end'>x</text><path d='M 220 48 Q 270 184 320 48' fill='none' stroke='#0284c7' stroke-width='2.6' stroke-linecap='round'/><circle cx='270' cy='116' r='4.5' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><text x='270' y='135' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a' text-anchor='middle'>x = -b/(2a)</text><text x='270' y='156' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>Touches x-axis at 1 pt</text><text x='270' y='172' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#0369a1' text-anchor='middle'>2 equal real roots</text><rect x='364' y='28' width='166' height='158' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='447' y='44' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#b91c1c' text-anchor='middle'>D &lt; 0</text><line x1='378' y1='124' x2='516' y2='124' stroke='#0f172a' stroke-width='1.4'/><line x1='447' y1='52' x2='447' y2='140' stroke='#0f172a' stroke-width='1.1' stroke-dasharray='3 2'/><text x='515' y='120' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a' text-anchor='end'>x</text><path d='M 398 48 Q 447 136 496 48' fill='none' stroke='#dc2626' stroke-width='2.6' stroke-linecap='round'/><text x='447' y='156' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>Never cuts x-axis</text><text x='447' y='172' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#b91c1c' text-anchor='middle'>No real roots</text></svg><div class='diagram-cap'>Red dots mark real roots where y = 0. Combined condition for any real roots (distinct or equal): D ≥ 0.</div></div>",
        teacherNote: "When asked for 'real roots' (not specifying distinct/equal), remember the combined condition is <b>D ≥ 0</b>!",
        practice: { q: "What is the value of each root when D = 0?", ans: "<b>-b / (2a)</b>." },
        steps: [{ badge: "Three Cases", html: "D&gt;0 distinct, D=0 equal, D&lt;0 none." }]
      },
      {
        id: "c4_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. Solve quickly: x² - 25 = 0.",
        ans: "<div class='step-line'>x² = 25 ⇒ <b>x = ±5</b> (i.e., +5 and -5).</div><span class='ans-box'>x = 5, -5</span>",
        teacherNote: "Don't forget the negative root! Writing only x = 5 loses half the marks.",
        practice: { q: "Solve 4x² - 9 = 0.", ans: "<b>x = 3/2, -3/2</b>." },
        steps: [{ badge: "Square Root", html: "x = ±√25 = <b>±5</b>" }]
      },
      {
        id: "c4_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Solve quickly: x² - 7x = 0.",
        ans: "<div class='step-line'>x(x - 7) = 0 ⇒ <b>x = 0 or x = 7</b>.</div><span class='ans-box'>x = 0, 7</span>",
        teacherNote: "<b>NEVER divide both sides by x!</b> Dividing by x loses the root x = 0.",
        practice: { q: "Solve 3x² + 12x = 0.", ans: "3x(x + 4) = 0 ⇒ <b>x = 0, -4</b>." },
        steps: [{ badge: "Factor x", html: "x(x - 7) = 0 ⇒ 0, 7" }]
      },
      {
        id: "c4_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. If 1/2 is a root of x² + kx - 5/4 = 0, find k.",
        ans: "<div class='step-line'>(1/2)² + k(1/2) - 5/4 = 0 ⇒ 1/4 - 5/4 + k/2 = 0 ⇒ k/2 = 1 ⇒ <b>k = 2</b>.</div><span class='ans-box'>k = 2</span>",
        teacherNote: "Combine 1/4 - 5/4 = -4/4 = -1 cleanly first!",
        practice: { q: "If x = 2 is a root of 2x² + kx - 6 = 0, find k.", ans: "8 + 2k - 6 = 0 ⇒ <b>k = -1</b>." },
        steps: [{ badge: "Plug x = 1/2", html: "k/2 - 1 = 0 ⇒ <b>k = 2</b>" }]
      },
      {
        id: "c4_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the positive root of √(3x² + 6) = 9.",
        ans: "<div class='step-line'>Square both sides: 3x² + 6 = 81 ⇒ 3x² = 75 ⇒ x² = 25 ⇒ positive root <b>x = 5</b>.</div><span class='ans-box'>x = 5</span>",
        teacherNote: "Check: √(3(25) + 6) = √81 = 9 ✓!",
        practice: { q: "Find the positive root of √(2x² + 1) = 3.", ans: "2x² = 8 ⇒ x² = 4 ⇒ <b>x = 2</b>." },
        steps: [{ badge: "Square", html: "3x² = 75 ⇒ x = <b>5</b>" }]
      },
      {
        id: "c4_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. Write the quadratic formula to solve ax² + bx + c = 0 (a ≠ 0).",
        ans: "<div class='step-line'><b>x = (-b ± √(b² - 4ac)) / (2a)</b></div><span class='ans-box'>x = (-b ± √D) / (2a)</span>",
        teacherNote: "The fraction bar runs under <b>-b AND ±√D</b> together — never divide only √D by 2a!",
        practice: { q: "Find the sum of the two roots (-b + √D)/(2a) and (-b - √D)/(2a).", ans: "(-2b)/(2a) = <b>-b/a</b> (matches Ch 2!)." },
        steps: [{ badge: "Formula", html: "(-b ± √(b² - 4ac)) / (2a)" }]
      },
      {
        id: "c4_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. Find the value(s) of k for which x² + 4x + k = 0 has real roots.",
        ans: "<div class='step-line'>Real roots ⇒ D ≥ 0 ⇒ 4² - 4(1)(k) ≥ 0 ⇒ 16 - 4k ≥ 0 ⇒ <b>k ≤ 4</b>.</div><span class='ans-box'>k ≤ 4</span>",
        teacherNote: "Notice the inequality <b>≤</b> (NOT just '='), because 'real roots' covers BOTH distinct (D &gt; 0) and equal (D = 0)!",
        practice: { q: "For what k does x² + kx + 4 = 0 have NO real roots?", ans: "k² - 16 &lt; 0 ⇒ <b>-4 &lt; k &lt; 4</b>." },
        steps: [{ badge: "D ≥ 0", html: "16 - 4k ≥ 0 ⇒ <b>k ≤ 4</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c4_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Find the value of k so that kx(x - 2) + 6 = 0 has two equal real roots.",
        ans: "<div class='step-line'>kx² - 2kx + 6 = 0.<br>D = 0 ⇒ (-2k)² - 4(k)(6) = 0 ⇒ 4k(k - 6) = 0.<br>Reject k = 0 (makes a = 0) ⇒ <b>k = 6</b>.</div><span class='ans-box'>k = 6</span>",
        teacherNote: "Always reject k = 0 with a 1-line explanation!",
        practice: { q: "Find k so 2x² + kx + 3 = 0 has two equal roots.", ans: "k² = 24 ⇒ <b>k = ±2√6</b>." },
        steps: [{ badge: "D = 0", html: "4k(k - 6) = 0" }, { badge: "Reject 0", html: "<b>k = 6</b>" }]
      },
      {
        id: "c4_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Solve by factorisation: x² - 3x - 10 = 0.",
        ans: "<div class='step-line'>x² - 5x + 2x - 10 = 0 ⇒ (x - 5)(x + 2) = 0 ⇒ <b>x = 5, -2</b>.</div><span class='ans-box'>x = 5 or x = -2</span>",
        teacherNote: "Opposite signs since product (-10) is negative; larger factor is negative since sum (-3) is negative.",
        practice: { q: "Solve x² + 5x + 6 = 0.", ans: "(x + 2)(x + 3) = 0 ⇒ <b>x = -2, -3</b>." },
        steps: [{ badge: "Factor", html: "(x - 5)(x + 2) = 0" }, { badge: "Roots", html: "<b>5, -2</b>" }]
      },
      {
        id: "c4_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Solve by factorisation: 2x² + x - 6 = 0.",
        ans: "<div class='step-line'>Product = 2 × (-6) = -12; split +x as +4x - 3x.<br>2x² + 4x - 3x - 6 = 2x(x + 2) - 3(x + 2) = (2x - 3)(x + 2) = 0.</div><span class='ans-box'>x = 3/2 or x = -2</span>",
        teacherNote: "Don't forget to multiply a × c = -12 when splitting the middle term!",
        practice: { q: "Solve 6x² - x - 2 = 0.", ans: "(3x - 2)(2x + 1) = 0 ⇒ <b>x = 2/3, -1/2</b>." },
        steps: [{ badge: "Split x", html: "+4x - 3x" }, { badge: "Roots", html: "<b>3/2, -2</b>" }]
      },
      {
        id: "c4_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Solve: 2x² - x + 1/8 = 0.",
        ans: "<div class='step-line'>Multiply by 8: 16x² - 8x + 1 = 0 ⇒ (4x - 1)² = 0 ⇒ <b>x = 1/4, 1/4</b>.</div><span class='ans-box'>x = 1/4, 1/4</span>",
        teacherNote: "Multiply through by 8 immediately to spot the perfect square (4x - 1)²!",
        practice: { q: "Solve 100x² - 20x + 1 = 0.", ans: "(10x - 1)² = 0 ⇒ <b>1/10, 1/10</b>." },
        steps: [{ badge: "Multiply by 8", html: "16x² - 8x + 1 = 0" }, { badge: "Perfect Square", html: "(4x - 1)² = 0 ⇒ <b>1/4, 1/4</b>" }]
      },
      {
        id: "c4_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Find two consecutive positive integers, the sum of whose squares is 365.",
        ans: "<div class='step-line'>x² + (x + 1)² = 365 ⇒ x² + x - 182 = 0 ⇒ (x + 14)(x - 13) = 0 ⇒ x = 13.</div><span class='ans-box'>13 and 14</span>",
        teacherNote: "Check: 13² + 14² = 169 + 196 = 365 ✓!",
        practice: { q: "Find two numbers whose sum is 27 and product is 182.", ans: "<b>13 and 14</b>." },
        steps: [{ badge: "Simplify", html: "x² + x - 182 = 0" }, { badge: "Answer", html: "<b>13 and 14</b>" }]
      },
      {
        id: "c4_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Find the nature of roots of 2x² - 3x + 5 = 0 without solving it.",
        ans: "<div class='step-line'>D = (-3)² - 4(2)(5) = 9 - 40 = <b>-31 &lt; 0</b>.</div><span class='ans-box'>No real roots</span>",
        teacherNote: "Since D &lt; 0, we stop immediately — no real solution exists!",
        practice: { q: "Check nature of roots of 3x² - 2x + 1/3 = 0.", ans: "D = 0 ⇒ <b>two equal real roots</b> (1/3, 1/3)." },
        steps: [{ badge: "Compute D", html: "9 - 40 = -31 &lt; 0 ⇒ no real roots." }]
      },
      {
        id: "c4_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. Solve: √2 x² + 7x + 5√2 = 0.",
        ans: "<div class='step-line'>Product = √2 × 5√2 = 10; split 7x as 5x + 2x.<br>√2 x² + 2x + 5x + 5√2 = √2 x(x + √2) + 5(x + √2) = (x + √2)(√2 x + 5) = 0.</div><span class='ans-box'>x = -√2 or x = -5/√2</span>",
        teacherNote: "Use <b>2 = √2 × √2</b> to factor √2 x out cleanly!",
        practice: { q: "Solve x² - 3√2 x + 4 = 0.", ans: "(x - √2)(x - 2√2) = 0 ⇒ <b>√2, 2√2</b>." },
        steps: [{ badge: "Factor", html: "(x + √2)(√2 x + 5) = 0" }, { badge: "Roots", html: "<b>-√2, -5/√2</b>" }]
      },
      {
        id: "c4_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. Check whether (x - 2)² + 1 = 2x - 3 is a quadratic equation.",
        ans: "<div class='step-line'>x² - 4x + 4 + 1 = 2x - 3 ⇒ <b>x² - 6x + 8 = 0</b> (a = 1 ≠ 0).</div><span class='ans-box'>Yes, quadratic (roots: 2 and 4)</span>",
        teacherNote: "Always expand (x - 2)² using (a - b)² = a² - 2ab + b² (don't forget the -4x middle term!).",
        practice: { q: "Check whether (x + 2)³ = 2x(x² - 1) is quadratic.", ans: "x³ + 6x² + 12x + 8 = 2x³ - 2x ⇒ x³ - 6x² - 14x - 8 = 0 ⇒ <b>No (cubic)</b>." },
        steps: [{ badge: "Expand", html: "x² - 6x + 8 = 0 ⇒ <b>Yes</b>." }]
      },
      {
        id: "c4_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. Solve: x - 1/x = 3 (x ≠ 0).",
        ans: "<div class='step-line'>Multiply by x: x² - 1 = 3x ⇒ x² - 3x - 1 = 0.<br>D = 9 + 4 = 13 ⇒ <b>x = (3 ± √13) / 2</b>.</div><span class='ans-box'>x = (3 ± √13) / 2</span>",
        teacherNote: "When D = 13 is NOT a perfect square, use the Quadratic Formula directly!",
        practice: { q: "Solve x + 1/x = 5/2 (x ≠ 0).", ans: "2x² - 5x + 2 = 0 ⇒ <b>x = 2 or x = 1/2</b>." },
        steps: [{ badge: "Quadratic Form", html: "x² - 3x - 1 = 0" }, { badge: "Formula", html: "<b>(3 ± √13)/2</b>" }]
      },
      {
        id: "c4_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. If x = 2 and x = 3 are roots of 3x² - 2kx + 2m = 0, find k and m.",
        ans: "<div class='step-line'>Sum: 2 + 3 = 5 = 2k/3 ⇒ 2k = 15 ⇒ <b>k = 15/2</b>.<br>Product: 2 × 3 = 6 = 2m/3 ⇒ 2m = 18 ⇒ <b>m = 9</b>.</div><span class='ans-box'>k = 15/2, m = 9</span>",
        teacherNote: "Using Sum &amp; Product solves this in 2 lines — way faster than plugging x = 2 and x = 3 separately!",
        practice: { q: "If roots of x² + px + q = 0 are -1 and 5, find p and q.", ans: "p = <b>-4</b>, q = <b>-5</b>." },
        steps: [{ badge: "Sum & Product", html: "k = 15/2, m = 9" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c4_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Find the roots of 2x² - 7x + 3 = 0 using the quadratic formula.",
        ans: "<div class='step-line'>D = (-7)² - 4(2)(3) = 49 - 24 = 25.<br>x = (7 ± √25)/4 = (7 ± 5)/4 ⇒ <b>x = 3 or x = 1/2</b>.</div><span class='ans-box'>x = 3 or x = 1/2</span>",
        teacherNote: "Compute D first — clean square root 5 confirms both roots are rational!",
        practice: { q: "Solve 2x² + x - 4 = 0 using the quadratic formula.", ans: "<b>(-1 ± √33)/4</b>." },
        steps: [{ badge: "D = 25", html: "x = (7 ± 5)/4 ⇒ <b>3, 1/2</b>" }]
      },
      {
        id: "c4_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Determine the nature of roots of 3x² - 4√3 x + 4 = 0 and find them.",
        ans: "<div class='step-line'>D = (-4√3)² - 4(3)(4) = 48 - 48 = 0 ⇒ two equal real roots.<br>x = 4√3 / 6 = <b>2√3/3 = 2/√3</b>.</div><span class='ans-box'>Equal roots: 2/√3, 2/√3</span>",
        teacherNote: "Square 4√3 as 16 × 3 = 48!",
        practice: { q: "Find nature and roots of 2x² - 6x + 3 = 0.", ans: "D = 12 &gt; 0 ⇒ <b>(3 ± √3)/2</b>." },
        steps: [{ badge: "D = 0", html: "Two equal roots: <b>2/√3, 2/√3</b>" }]
      },
      {
        id: "c4_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q23. Find the roots of 1/(x + 4) - 1/(x - 7) = 11/30 (x ≠ -4, 7).",
        ans: "<div class='step-line'>[(x - 7) - (x + 4)] / (x² - 3x - 28) = 11/30 ⇒ -11/(x² - 3x - 28) = 11/30.<br>Divide by 11: x² - 3x - 28 = -30 ⇒ x² - 3x + 2 = 0 ⇒ (x - 1)(x - 2) = 0.</div><span class='ans-box'>x = 1 or x = 2</span>",
        teacherNote: "Divide both sides by 11 first — saves massive algebra! Check: 1/5 - 1/(-6) = 11/30 ✓.",
        practice: { q: "Solve 1/x - 1/(x - 2) = 3 (x ≠ 0, 2).", ans: "3x² - 6x + 2 = 0 ⇒ <b>(3 ± √3)/3</b>." },
        steps: [{ badge: "Cancel 11", html: "x² - 3x + 2 = 0" }, { badge: "Roots", html: "<b>1, 2</b>" }]
      },
      {
        id: "c4_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. The sum of reciprocals of Rehman's ages 3 years ago and 5 years hence is 1/3. Find his present age.",
        ans: "<div class='step-line'>1/(x - 3) + 1/(x + 5) = 1/3 ⇒ (2x + 2)/(x² + 2x - 15) = 1/3.<br>6x + 6 = x² + 2x - 15 ⇒ x² - 4x - 21 = 0 ⇒ (x - 7)(x + 3) = 0.<br>Reject negative age -3 ⇒ <b>x = 7</b>.</div><span class='ans-box'>7 years</span>",
        teacherNote: "Check: 1/(7-3) + 1/(7+5) = 1/4 + 1/12 = 4/12 = 1/3 ✓!",
        practice: { q: "Product of ages 2 years ago and 3 years hence is 84. Find present age.", ans: "(x-2)(x+3)=84 ⇒ x² + x - 90 = 0 ⇒ <b>9 years</b>." },
        steps: [{ badge: "Form Quadratic", html: "x² - 4x - 21 = 0" }, { badge: "Solve", html: "(x - 7)(x + 3) = 0 ⇒ <b>7 yrs</b>" }]
      },
      {
        id: "c4_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Is it possible to design a rectangular mango grove whose length is twice its breadth and area is 800 m²? If so, find its dimensions.",
        ans: "<div class='step-line'>Let breadth = x, length = 2x ⇒ 2x² = 800 ⇒ x² = 400 ⇒ x = 20 (reject -20).<br>Breadth = 20 m, Length = 40 m.</div><span class='ans-box'>Yes • 40 m × 20 m</span>",
        teacherNote: "If D ≥ 0 and positive dimensions exist, the answer is YES! Here x = 20 m, 2x = 40 m (20 × 40 = 800 ✓).",
        practice: { q: "Is a rectangle of perimeter 80 m and area 400 m² possible?", ans: "x(40 - x) = 400 ⇒ (x - 20)² = 0 ⇒ <b>Yes, 20 m × 20 m (square)</b>." },
        steps: [{ badge: "Area Equation", html: "2x² = 800 ⇒ x = 20" }, { badge: "Dimensions", html: "<b>40 m × 20 m</b>" }]
      },
      {
        id: "c4_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. The altitude of a right triangle is 7 cm less than its base. If the hypotenuse is 13 cm, find the other two sides.",
        ans: "<div class='step-line'>x² + (x - 7)² = 169 ⇒ x² - 7x - 60 = 0 ⇒ (x - 12)(x + 5) = 0 ⇒ x = 12, altitude = 5.</div><span class='ans-box'>Base = 12 cm, Altitude = 5 cm</span>",
        teacherNote: "Recognise Pythagorean triple (5, 12, 13)!",
        practice: { q: "Base is 2 cm more than height; hypotenuse is 10 cm. Find sides.", ans: "<b>8 cm and 6 cm</b>." },
        steps: [{ badge: "Pythagoras", html: "x² - 7x - 60 = 0" }, { badge: "Sides", html: "<b>12 cm, 5 cm</b>" }]
      },
      {
        id: "c4_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q27. A cottage industry produces a certain number of pottery articles in a day. Cost of each article is 3 more than twice the number produced. If total cost is ₹90, find number produced and cost of each.",
        ans: "<div class='step-line'>Let articles = x ⇒ cost/article = 2x + 3.<br>x(2x + 3) = 90 ⇒ 2x² + 3x - 90 = 0 ⇒ (x - 6)(2x + 15) = 0 ⇒ x = 6.<br>Cost = 2(6) + 3 = ₹15.</div><span class='ans-box'>6 articles • ₹15 each</span>",
        teacherNote: "Verify: 6 × 15 = ₹90 ✓!",
        practice: { q: "If cost = 55 - x and total cost = ₹750, find x.", ans: "x² - 55x + 750 = 0 ⇒ <b>25 or 30 articles</b>." },
        steps: [{ badge: "Quadratic", html: "2x² + 3x - 90 = 0" }, { badge: "Solve", html: "x = 6 ⇒ ₹15 each" }]
      },
      {
        id: "c4_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q28. Find the value of k so that (k - 12)x² + 2(k - 12)x + 2 = 0 has two equal real roots.",
        ans: "<div class='step-line'>D = 0 ⇒ 4(k - 12)² - 8(k - 12) = 0 ⇒ 4(k - 12)[(k - 12) - 2] = 0 ⇒ 4(k - 12)(k - 14) = 0.<br>Reject k = 12 (makes a = 0!) ⇒ <b>k = 14</b>.</div><span class='ans-box'>k = 14</span>",
        teacherNote: "Huge board trap! k = 12 kills the x² term, leaving 2 = 0 — only <b>k = 14</b> is valid!",
        practice: { q: "Find k so (k + 1)x² - 2(k - 1)x + 1 = 0 has equal real roots.", ans: "4(k-1)² - 4(k+1) = 0 ⇒ k² - 3k = 0 ⇒ <b>k = 0 or k = 3</b>." },
        steps: [{ badge: "Factor (k-12)", html: "4(k-12)(k-14) = 0" }, { badge: "Reject 12", html: "<b>k = 14</b>" }]
      },
      {
        id: "c4_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. In a class test, the sum of Shefali's marks in Maths and English is 30. Had she got 2 more in Maths and 3 less in English, the product would be 210. Find her marks.",
        ans: "<div class='step-line'>Let Maths = x, English = 30 - x.<br>(x + 2)(27 - x) = 210 ⇒ -x² + 25x + 54 = 210 ⇒ x² - 25x + 156 = 0.<br>(x - 12)(x - 13) = 0 ⇒ x = 12 or 13.</div><span class='ans-box'>(12, 18) or (13, 17)</span>",
        teacherNote: "Both pairs are valid positive marks — write <b>BOTH</b> cases to get full marks!",
        practice: { q: "Verify (12, 18) under the shifted marks condition.", ans: "(12 + 2)(18 - 3) = 14 × 15 = <b>210 ✓</b>." },
        steps: [{ badge: "Quadratic", html: "x² - 25x + 156 = 0" }, { badge: "Two Cases", html: "(12, 18) or (13, 17)" }]
      },
      {
        id: "c4_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q30. Solve: 4x² + 4bx - (a² - b²) = 0 using the quadratic formula.",
        ans: "<div class='step-line'>D = (4b)² - 4(4)[-(a² - b²)] = 16b² + 16a² - 16b² = <b>16a²</b>.<br>x = (-4b ± 4a) / 8 = <b>(-b ± a) / 2</b>.</div><span class='ans-box'>x = (a - b)/2 or x = -(a + b)/2</span>",
        teacherNote: "Look how beautifully 16b² cancels -16b², leaving a clean square root √(16a²) = 4a!",
        practice: { q: "Verify the roots for a = 5, b = 1.", ans: "x = 2, -3 ⇒ 4x² + 4x - 24 = 0: 4(4)+4(2)-24 = 0 ✓." },
        steps: [{ badge: "Find D", html: "D = 16a²" }, { badge: "Simplify", html: "<b>(a - b)/2, -(a + b)/2</b>" }]
      },

      /* ==================== PART D – 4 MARK WORD PROBLEMS & CASE STUDY (10) ==================== */
      {
        id: "c4_q31", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q31. A motor boat (18 km/h in still water) takes 1 hour more to go 24 km upstream than downstream. Find the speed of the stream.",
        ans: "<div class='step-line'>24/(18 - x) - 24/(18 + x) = 1 ⇒ 48x = 324 - x² ⇒ x² + 48x - 324 = 0.<br>(x + 54)(x - 6) = 0 ⇒ <b>x = 6 km/h</b>.</div><span class='ans-box'>6 km/h</span>",
        teacherNote: "Upstream time is always larger — put 24/(18 - x) first!",
        practice: { q: "Check time difference for stream = 6 km/h.", ans: "24/12 - 24/24 = 2 - 1 = <b>1 hour ✓</b>." },
        steps: [{ badge: "Equation", html: "x² + 48x - 324 = 0" }, { badge: "Solve", html: "<b>6 km/h</b>" }]
      },
      {
        id: "c4_q32", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q32. A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would take 1 hour less. Find the speed of the train.",
        ans: "<div class='step-line'>360/x - 360/(x + 5) = 1 ⇒ 1800 = x² + 5x ⇒ x² + 5x - 1800 = 0.<br>(x + 45)(x - 40) = 0 ⇒ <b>x = 40 km/h</b>.</div><span class='ans-box'>40 km/h</span>",
        teacherNote: "Check: 360/40 = 9 hrs, 360/45 = 8 hrs → 1 hour less ✓!",
        practice: { q: "If a train covers 480 km and 8 km/h slower takes 3 hrs more, find speed.", ans: "480/(x-8) - 480/x = 3 ⇒ x² - 8x - 1280 = 0 ⇒ <b>40 km/h</b>." },
        steps: [
          {
            badge: "Decoding the Problem",
            html: "<div style='margin-bottom:8px;'><svg viewBox='0 0 440 76' style='width:100%;max-width:440px;height:auto;display:block;border-radius:8px;background:rgba(15,23,42,0.7);border:1px solid rgba(148,163,184,0.35);' xmlns='http://www.w3.org/2000/svg'><line x1='34' y1='46' x2='406' y2='46' stroke='#64748b' stroke-width='2.5'/><circle cx='34' cy='46' r='5' fill='#38bdf8'/><circle cx='406' cy='46' r='5' fill='#34d399'/><text x='34' y='64' fill='#cbd5e1' font-size='11' font-weight='700' text-anchor='middle' font-family='system-ui,sans-serif'>A</text><text x='406' y='64' fill='#cbd5e1' font-size='11' font-weight='700' text-anchor='middle' font-family='system-ui,sans-serif'>B</text><rect x='96' y='22' width='120' height='20' rx='5' fill='#1e3a8a' stroke='#60a5fa' stroke-width='1.5'/><polygon points='216,22 234,30 234,42 216,42' fill='#2563eb' stroke='#60a5fa' stroke-width='1.5'/><circle cx='116' cy='44' r='4' fill='#fde047'/><circle cx='196' cy='44' r='4' fill='#fde047'/><line x1='244' y1='32' x2='288' y2='32' stroke='#34d399' stroke-width='2' stroke-dasharray='4 3'/><polygon points='288,28 296,32 288,36' fill='#34d399'/><text x='156' y='36' fill='#eff6ff' font-size='10.5' font-weight='800' text-anchor='middle' font-family='system-ui,sans-serif'>TRAIN</text><text x='220' y='65' fill='#fde047' font-size='11.5' font-weight='800' text-anchor='middle' font-family='system-ui,sans-serif'>Total Distance (D) = 360 km</text></svg></div><div class='bb-factor-box'>• <b>Distance (D):</b> 360 km<br>• <b>Normal Speed:</b> Uniform speed = <b>x km/h</b><br>• <b>What If Faster:</b> <b>+5 km/h more</b> → Takes <b>1 hour less</b></div>",
            note: "Spot the three facts right away: Distance = 360 km, Speed increase = +5 km/h, and Time difference = 1 hour less.",
            speech: "Let us decode the problem first. A train covers a distance of 360 kilometres at a uniform speed. If the speed had been 5 kilometres per hour more, the journey would take 1 hour less. We need to find the uniform speed of the train."
          },
          {
            badge: "Translating English to Algebra",
            html: "<div class='bb-eq-strip'>Master Formula: <b>Time (T) = Distance (D) ÷ Speed (S)</b></div><table class='bb-table'><thead><tr><th>Comparison Matrix</th><th>Scenario 1: Normal</th><th>Scenario 2: Faster</th></tr></thead><tbody><tr><td><b>Distance (D)</b></td><td>360 km</td><td>360 km</td></tr><tr><td><b>Speed (S)</b></td><td><b>x</b> km/h</td><td><b>(x + 5)</b> km/h</td></tr><tr><td><b>Time (T = D / S)</b></td><td><span class='bb-ans-pill'>360 / x</span></td><td><span class='bb-ans-pill'>360 / (x + 5)</span></td></tr></tbody></table>",
            note: "Use Time = Distance ÷ Speed for both scenarios cleanly before connecting them.",
            speech: "Now let us translate English into algebra using the formula Time equals Distance divided by Speed. Let the normal speed be x. In Scenario 1, distance is 360 and speed is x, so Time equals 360 divided by x. In Scenario 2, the increased speed is x plus 5, so Time equals 360 divided by x plus 5."
          },
          {
            badge: "Building the Equation",
            html: "<div class='bb-factor-box'>[Time 1: Slower Journey] − [Time 2: Faster Journey] = [Time Difference]<br><span class='bb-ans-pill'>360/x − 360/(x + 5) = 1</span></div><div class='bb-tip-box'>Slower speed <b>x</b> takes <b>MORE time</b>, so <b>360/x</b> always comes FIRST!</div>",
            note: "Subtract the shorter faster-journey time from the longer normal-journey time to match the +1 hour difference.",
            speech: "The normal journey takes longer than the faster journey. Subtracting the faster time from the slower time gives the 1 hour difference. So our equation is: 360 divided by x, minus 360 divided by x plus 5, equals 1."
          },
          {
            badge: "Simplifying to Standard Form",
            html: "<div class='bb-factor-box'>Multiply the entire equation by <b>x(x + 5)</b>:<br>360(x + 5) − 360x = x(x + 5)<br>360x + 1800 − 360x = x² + 5x<br>Cancel +360x and −360x: 1800 = x² + 5x<br>Standard Form: <span class='bb-ans-pill'>x² + 5x − 1800 = 0</span></div>",
            note: "Distribute 360 carefully, cancel +360x with −360x, and move 1800 over to set standard form = 0.",
            speech: "To simplify into standard form, multiply the whole equation by x times x plus 5. That gives 360 times x plus 5, minus 360 x, equals x times x plus 5. Expand both sides to get 360 x plus 1800 minus 360 x equals x squared plus 5 x. Cancel out plus 360 x and minus 360 x on the left, leaving 1800 equals x squared plus 5 x. Moving 1800 to the right gives standard form: x squared plus 5 x minus 1800 equals zero."
          },
          {
            badge: "Splitting the Middle Term",
            html: "<div class='bb-factor-box'>• Target: Multiply to <b>−1800</b> (a × c) &nbsp;•&nbsp; Add to <b>+5</b> (b)<br>• Pair: <b>+45 × (−40) = −1800</b> &amp; <b>45 − 40 = +5</b><br>x² + 45x − 40x − 1800 = 0<br>x(x + 45) − 40(x + 45) = 0<br>Factored Form: <span class='bb-ans-pill'>(x + 45)(x − 40) = 0</span></div>",
            note: "Spot 45 and −40 quickly from 45 × 40 = 1800; factor by grouping into two matching brackets.",
            speech: "Now split the middle term. We want two numbers that multiply to minus 1800 and add to plus 5. The right pair is 45 and minus 40, since 45 times minus 40 is minus 1800 and 45 minus 40 is 5. Rewrite the equation as x squared plus 45 x minus 40 x minus 1800 equals zero. Group the terms: x times x plus 45, minus 40 times x plus 45, equals zero. This factors to x plus 45 times x minus 40 equals zero."
          },
          {
            badge: "Final Answer & Check",
            html: "<div class='bb-factor-box'>• Path A: x + 45 = 0 ⇒ <b>x = −45</b> (Rejected ❌ Speed cannot be negative)<br>• Path B: x − 40 = 0 ⇒ <b>x = 40</b> (Valid ✓)<br><span class='bb-ans-pill'>Uniform speed of train = 40 km/h</span></div><div class='bb-sub-ans'>Verify: 360 ÷ 40 = 9 hr • 360 ÷ 45 = 8 hr → 1 hour less ✓</div>",
            note: "Always reject negative speed in real-world motion problems and verify the 1-hour difference!",
            speech: "Setting each factor to zero gives two paths. Path A gives x equals minus 45, which we reject because speed cannot be negative. Path B gives x equals 40, which is valid. Therefore, the uniform speed of the train is 40 kilometres per hour. Quick check: 360 divided by 40 is 9 hours, and at 45 kilometres per hour it takes 8 hours, which is 1 hour less."
          }
        ]
      },
      {
        id: "c4_q33", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q33. Two water taps together can fill a tank in 9⅜ hours (75/8 hr). The larger tap takes 10 hours less than the smaller to fill the tank separately. Find the time taken by each tap.",
        ans: "<div class='step-line'>Let smaller tap = x hr, larger tap = (x - 10) hr.<br>1/x + 1/(x - 10) = 8/75 ⇒ 75(2x - 10) = 8(x² - 10x) ⇒ 8x² - 230x + 750 = 0.<br>Divide by 2: 4x² - 115x + 375 = 0 ⇒ (x - 25)(4x - 15) = 0.<br>x = 15/4 = 3.75 makes (x - 10) negative (reject!) ⇒ <b>x = 25 hr</b>; larger = <b>15 hr</b>.</div><span class='ans-box'>Smaller: 25 hrs • Larger: 15 hrs</span>",
        teacherNote: "Convert 9⅜ hr → <b>75/8 hr</b>, then invert to get 1-hour work rate <b>8/75</b>! Check: 1/25 + 1/15 = 8/75 ✓.",
        practice: { q: "Two pipes fill a tank in 6 hours together; one takes 5 hours more than the other. Find both times.", ans: "1/x + 1/(x+5) = 1/6 ⇒ x² - 7x - 30 = 0 ⇒ <b>10 hrs and 15 hrs</b>." },
        steps: [{ badge: "Work Rate", html: "1/x + 1/(x-10) = 8/75" }, { badge: "Quadratic", html: "4x² - 115x + 375 = 0" }, { badge: "Solve", html: "<b>25 hrs &amp; 15 hrs</b>" }]
      },
      {
        id: "c4_q34", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q34. Sum of the areas of two squares is 468 m². If the difference of their perimeters is 24 m, find the sides of the two squares.",
        ans: "<div class='step-line'>4x - 4y = 24 ⇒ x - y = 6 ⇒ x = y + 6.<br>y² + (y + 6)² = 468 ⇒ 2y² + 12y - 432 = 0 ⇒ y² + 6y - 216 = 0.<br>(y + 18)(y - 12) = 0 ⇒ <b>y = 12 m</b>, <b>x = 18 m</b>.</div><span class='ans-box'>18 m and 12 m</span>",
        teacherNote: "Check: 18² + 12² = 324 + 144 = 468 ✓ and 72 - 48 = 24 ✓!",
        practice: { q: "If sum of areas is 244 m² and difference of perimeters is 8 m, find sides.", ans: "x = y + 2 ⇒ y² + 2y - 120 = 0 ⇒ <b>12 m and 10 m</b>." },
        steps: [
          {
            badge: "The Challenge: Two Squares",
            html: "<div style='margin-bottom:8px;'><svg viewBox='0 0 360 112' style='width:100%;max-width:360px;height:auto;display:block;border-radius:8px;background:rgba(15,23,42,0.7);border:1px solid rgba(148,163,184,0.35);' xmlns='http://www.w3.org/2000/svg'><rect x='36' y='14' width='78' height='78' fill='rgba(37,99,235,0.28)' stroke='#60a5fa' stroke-width='2.5'/><text x='75' y='57' fill='#bfdbfe' font-size='14' font-weight='800' text-anchor='middle' font-family='system-ui,sans-serif'>x²</text><text x='75' y='106' fill='#93c5fd' font-size='11.5' font-weight='800' text-anchor='middle' font-family='system-ui,sans-serif'>Large: side x</text><text x='154' y='58' fill='#fde047' font-size='18' font-weight='900' text-anchor='middle' font-family='system-ui,sans-serif'>+</text><rect x='194' y='34' width='56' height='56' fill='rgba(249,115,22,0.28)' stroke='#fb923c' stroke-width='2.5'/><text x='222' y='66' fill='#fed7aa' font-size='13' font-weight='800' text-anchor='middle' font-family='system-ui,sans-serif'>y²</text><text x='222' y='106' fill='#fdba74' font-size='11.5' font-weight='800' text-anchor='middle' font-family='system-ui,sans-serif'>Small: side y</text><text x='304' y='56' fill='#34d399' font-size='13.5' font-weight='800' text-anchor='middle' font-family='system-ui,sans-serif'>= 468 m²</text></svg></div><div class='bb-factor-box'>• Let large square side = <b>x m</b> &amp; small square side = <b>y m</b><br>• Sum of areas = <b>468 m²</b><br>• Difference of perimeters = <b>24 m</b></div>",
            note: "Name the larger square side x and the smaller square side y right at the start.",
            speech: "Let us look at the two squares first. Let the side of the larger square be x metres, and the side of the smaller square be y metres. We are told that the sum of their areas is 468 square metres, and the difference of their perimeters is 24 metres. We need to find both sides."
          },
          {
            badge: "Translating Perimeters",
            html: "<div class='bb-eq-strip'>Square has 4 equal sides ⇒ <b>Perimeter = 4 × side</b></div><div class='bb-factor-box'>Large perimeter = <b>4x</b> &nbsp;•&nbsp; Small perimeter = <b>4y</b><br>4x − 4y = 24<br>Divide by 4: x − y = 6 ⇒ <span class='bb-ans-pill'>x = y + 6</span></div>",
            note: "Dividing 4x − 4y = 24 by 4 gives x = y + 6 cleanly.",
            speech: "A square has four equal sides, so its perimeter is 4 times its side. The large square has perimeter 4 x, and the small square has perimeter 4 y. Their difference is 24, so write 4 x minus 4 y equals 24. Divide every term by 4 to get x minus y equals 6, which gives x equals y plus 6."
          },
          {
            badge: "Translating Areas",
            html: "<div class='bb-eq-strip'>Area of a square = <b>side × side</b></div><div class='bb-factor-box'>Large square area = <b>x²</b> &nbsp;•&nbsp; Small square area = <b>y²</b><br>[Large Square Area] + [Small Square Area] = 468<br><span class='bb-ans-pill'>x² + y² = 468</span></div>",
            note: "We now have two clean equations connecting x and y.",
            speech: "Now translate the areas into algebra. Area of a square is side times side, so the large square has area x squared and the small square has area y squared. Since their areas add up to 468, write: x squared plus y squared equals 468."
          },
          {
            badge: "The Expansion Toolkit: (a + b)²",
            html: "<div class='bb-eq-strip'>Master Identity: <b>(a + b)² = a² + 2ab + b²</b></div><div class='bb-factor-box'>Mapping for <b>(y + 6)²</b>: set <b>a → y</b> and <b>b → 6</b><br>(y + 6)² = y² + 2(y)(6) + 6² = <span class='bb-ans-pill'>y² + 12y + 36</span></div><div class='bb-tip-box'>Don't drop the middle term <b>2ab = 12y</b> when squaring a sum!</div>",
            note: "Recall the identity (a + b)² = a² + 2ab + b² before substituting into x² + y² = 468.",
            speech: "Here is the identity toolkit we need next: a plus b whole squared equals a squared plus 2 a b plus b squared. We will use this to expand y plus 6 whole squared, where a is y and b is 6, giving y squared plus 12 y plus 36."
          },
          {
            badge: "Substitution & Standard Form",
            html: "<div class='bb-factor-box'>Recall <b>x = y + 6</b>; substitute into x² + y² = 468:<br><b>(y + 6)² + y² = 468</b><br>(y² + 12y + 36) + y² = 468<br>2y² + 12y − 432 = 0 &nbsp;<i>(36 − 468 = −432)</i><br>Divide by 2: <span class='bb-ans-pill'>y² + 6y − 216 = 0</span></div>",
            note: "Combine y² + y² = 2y², bring 468 to the left, and divide all terms by 2 to keep numbers small.",
            speech: "Now substitute x equals y plus 6 into x squared plus y squared equals 468. That gives y plus 6 whole squared plus y squared equals 468. Using our identity, expand the first part to y squared plus 12 y plus 36, then add y squared equals 468. Combine terms to get 2 y squared plus 12 y minus 432 equals zero. Divide the whole equation by 2 to get y squared plus 6 y minus 216 equals zero."
          },
          {
            badge: "Solving by Factorisation",
            html: "<div class='bb-factor-box'>• Target: Multiply to <b>−216</b> &nbsp;•&nbsp; Add to <b>+6</b><br>• Winning Pair: <b>18 × (−12) = −216</b> &amp; <b>18 − 12 = +6</b><br>y² + 18y − 12y − 216 = 0<br>y(y + 18) − 12(y + 18) = 0<br><b>(y + 18)(y − 12) = 0</b> ⇒ y = −18 or <b>y = 12</b></div>",
            note: "Check factor pairs of 216 carefully: 18 and −12 differ by +6 cleanly.",
            speech: "Now factorise y squared plus 6 y minus 216 equals zero. We need two numbers that multiply to minus 216 and add to plus 6. That winning pair is 18 and minus 12. Split plus 6 y into plus 18 y minus 12 y. Factorise by grouping to get y times y plus 18, minus 12 times y plus 18, equals zero. That gives y plus 18 times y minus 12 equals zero, so y equals minus 18 or y equals 12."
          },
          {
            badge: "Reality Check on Roots",
            html: "<div class='bb-factor-box'>• <b>y = −18</b> → <b>Rejected ❌</b> (A physical square cannot have a negative side!)<br>• <b>y = 12</b> → <b>Valid ✓</b><br><span class='bb-ans-pill'>Smaller square side y = 12 m</span></div>",
            note: "Reject negative lengths explicitly so you earn full marks.",
            speech: "Let us do a reality check on the roots. Reject y equals minus 18 because a physical square cannot have a negative side length. Therefore, 12 metres is the valid side length for the smaller square."
          },
          {
            badge: "Find Larger Side & Verification",
            html: "<div class='bb-factor-box'>Plug y = 12 into <b>x = y + 6</b>:<br>x = 12 + 6 = <b>18 m</b><br><span class='bb-ans-pill'>Sides: 18 m and 12 m</span></div><div class='bb-sub-ans'>Verify: Areas 18² + 12² = 324 + 144 = 468 m² ✓ • Perimeters (4×18) − (4×12) = 72 − 48 = 24 m ✓</div>",
            note: "Always verify both the sum of areas and difference of perimeters at the end!",
            speech: "Now find the larger square using x equals y plus 6. Putting y equals 12 gives x equals 12 plus 6, which is 18 metres. So the final dimensions are 12 metres and 18 metres. Quick check: 18 squared plus 12 squared is 324 plus 144 equals 468 square metres, and their perimeters 72 minus 48 equal 24 metres. Everything matches!"
          }
        ]
      },
      {
        id: "c4_q35", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q35. The diagonal of a rectangular field is 60 m more than the shorter side. The longer side is 30 m more than the shorter side. Find the sides of the field.",
        ans: "<div class='step-line'>x² + (x + 30)² = (x + 60)² ⇒ x² - 60x - 2700 = 0.<br>(x - 90)(x + 30) = 0 ⇒ <b>x = 90 m</b>; longer = <b>120 m</b> (diagonal = 150 m).</div><span class='ans-box'>90 m and 120 m</span>",
        teacherNote: "Notice (90, 120, 150) is just <b>30 × (3, 4, 5)</b> — instant mental verification!",
        practice: { q: "Check 90² + 120².", ans: "8100 + 14400 = 22500 = <b>150² ✓</b>." },
        steps: [{ badge: "Pythagoras", html: "x² - 60x - 2700 = 0" }, { badge: "Solve", html: "<b>90 m × 120 m</b>" }]
      },
      {
        id: "c4_q36", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q36. The difference of squares of two numbers is 180. The square of the smaller number is 8 times the larger number. Find the two numbers.",
        ans: "<div class='step-line'>x² - y² = 180 and y² = 8x ⇒ x² - 8x - 180 = 0.<br>(x - 18)(x + 10) = 0 ⇒ x = 18 (x = -10 makes y² = -80 impossible!).<br>y² = 8 × 18 = 144 ⇒ <b>y = ±12</b>.</div><span class='ans-box'>(18, 12) or (18, -12)</span>",
        teacherNote: "Don't forget <b>BOTH +12 and -12</b> for y! The question didn't say 'positive numbers'.",
        practice: { q: "Verify (18, -12) satisfies both conditions.", ans: "18² - (-12)² = 324 - 144 = 180 ✓; (-12)² = 144 = 8(18) ✓." },
        steps: [{ badge: "Substitute y²=8x", html: "x² - 8x - 180 = 0 ⇒ x = 18" }, { badge: "Find y", html: "y² = 144 ⇒ <b>±12</b>" }]
      },
      {
        id: "c4_q37", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q37. A rectangular garden is 50 m × 40 m. A uniform path of width x m runs around inside the garden, leaving a central lawn of area 1200 m².<br>(i) Write the quadratic equation for x.<br>(ii) Find the width of the path.",
        ans: "<div class='step-line'>Inner lawn dimensions: (50 - 2x) m by (40 - 2x) m.</div><div class='step-line'><b>(i)</b> (50 - 2x)(40 - 2x) = 1200 ⇒ 2000 - 180x + 4x² = 1200 ⇒ 4x² - 180x + 800 = 0 ⇒ <b>x² - 45x + 200 = 0</b>.</div><div class='step-line'><b>(ii)</b> (x - 5)(x - 40) = 0 ⇒ x = 5 or 40. Reject x = 40 (exceeds breadth 40 m) ⇒ <b>x = 5 m</b>.</div><span class='ans-box'>x² - 45x + 200 = 0 • Width = 5 m</span>",
        teacherNote: "Because the path runs on <b>BOTH sides</b> (left + right, top + bottom), subtract <b>2x</b> (NOT just x!) from both length and breadth. Check: (50 - 10)(40 - 10) = 40 × 30 = 1200 m² ✓!",
        practice: { q: "If the central lawn area were 1344 m² instead, find the width of the path.", ans: "(50 - 2x)(40 - 2x) = 1344 ⇒ x² - 45x + 164 = 0 ⇒ (x - 4)(x - 41) = 0 ⇒ <b>x = 4 m</b> (42 × 32 = 1344 ✓)." },
        steps: [{ badge: "Inner Dimensions", html: "(50 - 2x)(40 - 2x) = 1200" }, { badge: "Simplify", html: "x² - 45x + 200 = 0" }, { badge: "Factorise", html: "(x - 5)(x - 40) = 0 ⇒ <b>x = 5 m</b>" }]
      },
      {
        id: "c4_q38", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q38. An express train takes 1 hour less than a passenger train to travel 132 km (average speed of express is 11 km/h more). Find the average speeds of both trains.",
        ans: "<div class='step-line'>132/x - 132/(x + 11) = 1 ⇒ 1452 = x² + 11x ⇒ x² + 11x - 1452 = 0.<br>(x + 44)(x - 33) = 0 ⇒ <b>x = 33 km/h</b>; express = <b>44 km/h</b>.</div><span class='ans-box'>Passenger: 33 km/h • Express: 44 km/h</span>",
        teacherNote: "Check: 132/33 = 4 hrs, 132/44 = 3 hrs → 1 hour less ✓!",
        practice: { q: "If distance = 240 km and express is 10 km/h faster saving 2 hrs, find speeds.", ans: "x² + 10x - 1200 = 0 ⇒ <b>30 km/h and 40 km/h</b>." },
        steps: [{ badge: "Quadratic", html: "x² + 11x - 1452 = 0" }, { badge: "Solve", html: "<b>33 km/h &amp; 44 km/h</b>" }]
      },
      {
        id: "c4_q39", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q39. A pole has to be erected on the boundary of a circular park of diameter 13 m such that the difference of its distances from two diametrically opposite gates A and B is 7 m. Is it possible? If so, find the distances.",
        ans: "<div class='step-line'>Angle in a semicircle is 90° ⇒ AP² + BP² = AB² = 13² = 169.<br>Let BP = x ⇒ AP = x + 7 ⇒ x² + (x + 7)² = 169 ⇒ x² + 7x - 60 = 0.<br>(x + 12)(x - 5) = 0 ⇒ <b>x = 5 m</b>; AP = <b>12 m</b>.</div><span class='ans-box'>Yes • 5 m and 12 m</span>",
        teacherNote: "Geometry meets Algebra! Recognise that diameter AB = 13 m creates a right angle at P (angle in a semicircle = 90°).",
        practice: { q: "If diameter were 10 m and difference were 2 m, find the distances.", ans: "x² + (x+2)² = 100 ⇒ <b>6 m and 8 m</b>." },
        steps: [{ badge: "Semicircle 90°", html: "x² + (x+7)² = 169" }, { badge: "Solve", html: "<b>5 m and 12 m</b>" }]
      },
      {
        id: "c4_q40", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q40. If the roots of (b - c)x² + (c - a)x + (a - b) = 0 are equal, prove that 2b = a + c.",
        ans: "<div class='step-line'>Notice x = 1 satisfies the equation: (b - c) + (c - a) + (a - b) = 0!</div><div class='step-line'>Since both roots are equal, both roots MUST be 1 and 1.<br>Product of roots = 1 × 1 = 1 = (a - b)/(b - c) ⇒ a - b = b - c ⇒ <b>2b = a + c</b>.</div><span class='ans-box'>Hence proved: 2b = a + c</span>",
        teacherNote: "Pure gold trick! Whenever coefficients sum to 0, <b>x = 1 is ALWAYS a root</b> — saves a full page of expanding D = 0!",
        practice: { q: "For 5x² - 8x + 3 = 0, check if coefficients sum to 0 and write both roots.", ans: "5 - 8 + 3 = 0 ⇒ roots are <b>1 and c/a = 3/5</b>!" },
        steps: [{ badge: "Spot Root x = 1", html: "Sum of coefficients = 0 ⇒ x = 1" }, { badge: "Equal Roots", html: "Product = 1 ⇒ <b>2b = a + c</b> ✓" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c4_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. Prove that the equation (a² + b²)x² + 2(ac + bd)x + (c² + d²) = 0 has NO real roots if ad ≠ bc.",
        ans: "<div class='step-line'>D = 4(ac + bd)² - 4(a² + b²)(c² + d²)</div><div class='step-line'>= 4[a²c² + 2abcd + b²d² - a²c² - a²d² - b²c² - b²d²] = <b>-4(ad - bc)²</b>.</div><div class='step-line'>Since ad ≠ bc, (ad - bc)² &gt; 0 ⇒ <b>D = -4(ad - bc)² &lt; 0</b> ⇒ no real roots!</div><span class='ans-box'>Proved: D = -4(ad - bc)² &lt; 0</span>",
        teacherNote: "Everything cancels cleanly leaving -4(ad - bc)² — a classic CBSE HOTS gem!",
        practice: { q: "When does the equation have equal real roots?", ans: "When D = 0 ⇔ <b>ad = bc</b>." },
        steps: [{ badge: "Expand D", html: "-4(ad - bc)²" }, { badge: "Sign Check", html: "Always &lt; 0 when ad ≠ bc ✓" }]
      },
      {
        id: "c4_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q42. Solve for x: 1/(a + b + x) = 1/a + 1/b + 1/x (a, b, x ≠ 0; a + b + x ≠ 0).",
        ans: "<div class='step-line'>Move 1/x to LHS: 1/(a + b + x) - 1/x = (a + b)/(ab).<br>-(a + b) / [x(a + b + x)] = (a + b)/(ab).</div><div class='step-line'>Cancel (a + b): x² + ax + bx + ab = 0 ⇒ (x + a)(x + b) = 0.</div><span class='ans-box'>x = -a or x = -b</span>",
        teacherNote: "Moving 1/x to the left creates the common factor (a + b) in both numerators immediately!",
        practice: { q: "Check x = -2 in 1/(2 + 3 + x) = 1/2 + 1/3 + 1/x.", ans: "LHS = 1/3; RHS = 1/2 + 1/3 - 1/2 = 1/3 ✓." },
        steps: [{ badge: "Move 1/x", html: "-(a+b)/[x(a+b+x)] = (a+b)/(ab)" }, { badge: "Factor", html: "(x + a)(x + b) = 0 ⇒ <b>-a, -b</b>" }]
      },
      {
        id: "c4_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        videoUrl: "https://youtu.be/DMBAqIjc1Pg",
        q: "Q43. A student spends ₹300 on books. If he had bought 5 more books for the same amount, each book would cost ₹10 less. Find how many books he originally bought.",
        ans: "<div class='step-line'>300/x - 300/(x + 5) = 10 ⇒ divide by 10: 30/x - 30/(x + 5) = 1.<br>150 = x² + 5x ⇒ x² + 5x - 150 = 0 ⇒ (x + 15)(x - 10) = 0 ⇒ <b>x = 10 books</b>.</div><span class='ans-box'>10 books (at ₹30 each)</span>",
        teacherNote: "Check: 10 books at ₹30 = ₹300; 15 books at ₹20 = ₹300 (₹10 less!) ✓.",
        practice: { q: "Find the cost per book before and after.", ans: "Before: <b>₹30</b>; After: <b>₹20</b>." },
        steps: [
          {
            badge: "Step 1: Define x & Two Scenarios",
            html: "<div class='bb-factor-box'>Total Budget = <b>₹300</b><br>Scenario 1 (Original): Books = <b>x</b> ⇒ Price/book = <b>300 / x</b><br>Scenario 2 (What If): Books = <b>x + 5</b> ⇒ Price/book = <b>300 / (x + 5)</b></div>",
            note: "Price per book = Total Budget ÷ Quantity. Buying more books reduces each book's price!",
            speech: "Step 1: Let x be the original number of books bought. In Scenario 1, price per book equals 300 divided by x. If he buys 5 more books for the same 300 rupees, the new price equals 300 divided by x plus 5."
          },
          {
            badge: "Step 2: Translate Clue 3 Into Equation",
            html: "<div class='bb-factor-box'>Original Price − New Price = ₹10<br><b>300/x − 300/(x + 5) = 10</b></div>",
            note: "Always subtract the LOWER new price from the HIGHER original price so the difference is +10.",
            speech: "Step 2: Since the new price is 10 rupees less, subtract the lower new price from the higher original price: 300 divided by x, minus 300 divided by x plus 5, equals 10."
          },
          {
            badge: "Step 3: Clear Fractions & Form Quadratic",
            html: "<div class='bb-factor-box'>Divide by 10: 30/x − 30/(x + 5) = 1<br>Multiply by x(x + 5): 30(x + 5) − 30x = x(x + 5)<br>30x + 150 − 30x = x² + 5x ⇒ <span class='bb-ans-pill'>x² + 5x − 150 = 0</span></div>",
            note: "Dividing by 10 first shrinks 300 down to 30 immediately, making algebra effortless!",
            speech: "Step 3: Divide all terms by 10 to get 30 divided by x minus 30 divided by x plus 5 equals 1. Multiply through by x into x plus 5. The 30 x terms cancel out, leaving x squared plus 5 x minus 150 equals zero."
          },
          {
            badge: "Step 4: Split Middle Term (+15 & −10)",
            html: "<div class='bb-factor-box'>Product = −150 • Sum = +5 ⇒ Split as <b>+15x − 10x</b><br>x(x + 15) − 10(x + 15) = 0<br><b>(x − 10)(x + 15) = 0</b> ⇒ x = 10 or x = −15</div>",
            note: "Set each bracket to zero: x = 10 or x = −15.",
            speech: "Step 4: Split plus 5 x into plus 15 x minus 10 x, because 15 times minus 10 is minus 150. Factorising gives x minus 10 times x plus 15 equals zero, so x equals 10 or x equals minus 15."
          },
          {
            badge: "Step 5: Reality Check & Final Verdict",
            html: "<div class='bb-factor-box'>Reject x = −15 (you cannot buy negative books!)<br>Valid Solution: <span class='bb-ans-pill'>x = 10 books</span></div><div class='bb-sub-ans'>Check: ₹300 ÷ 10 = ₹30/book • ₹300 ÷ 15 = ₹20/book (₹10 less ✓)</div>",
            note: "Always verify your answer back against the story before boxing it in the exam!",
            speech: "Step 5: Reject x equals minus 15 because the number of books cannot be negative. Therefore, he originally bought 10 books. Quick check: 300 divided by 10 is 30 rupees, and 300 divided by 15 is 20 rupees, an exact 10 rupee difference!"
          }
        ]
      },
      {
        id: "c4_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If -5 is a root of 2x² + px - 15 = 0 and the equation p(x² + x) + k = 0 has equal roots, find k.",
        ans: "<div class='step-line'>Plug x = -5: 2(25) - 5p - 15 = 0 ⇒ 35 = 5p ⇒ <b>p = 7</b>.</div><div class='step-line'>Now 7x² + 7x + k = 0 has equal roots ⇒ D = 49 - 28k = 0 ⇒ <b>k = 7/4</b>.</div><span class='ans-box'>p = 7, k = 7/4</span>",
        teacherNote: "Two-step linked problem — double-check p = 7 first before plugging into the second equation!",
        practice: { q: "Check D of 7x² + 7x + 7/4 = 0.", ans: "49 - 4(7)(7/4) = 49 - 49 = <b>0 ✓</b>." },
        steps: [{ badge: "Find p", html: "50 - 5p - 15 = 0 ⇒ p = 7" }, { badge: "Set D = 0", html: "49 - 28k = 0 ⇒ <b>k = 7/4</b>" }]
      },
      {
        id: "c4_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> The equation x² + 3x + 5 = 0 has no real roots.<br><b>Reason (R):</b> A quadratic equation has no real roots when D = b² - 4ac &lt; 0.",
        ans: "<div class='step-line'>D = 3² - 4(1)(5) = 9 - 20 = -11 &lt; 0 ⇒ A is <b>TRUE</b>.<br>R is <b>TRUE</b> and correctly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Always compute D explicitly in Assertion–Reason questions!",
        practice: { q: "What is D for x² + 3x - 5 = 0?", ans: "9 - (-20) = <b>29 &gt; 0</b> (two distinct real roots!)." },
        steps: [{ badge: "Compute D", html: "9 - 20 = -11 &lt; 0 ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c4_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. Consider the quadratic equation 3x² - 10x + 3 = 0.<br>(i) Compute the discriminant D = b² - 4ac and state the nature of its roots.<br>(ii) Solve the equation using the quadratic formula.<br>(iii) Verify the roots by factorisation (splitting the middle term) and confirm that Sum = -b/a and Product = c/a.",
        ans: "<div class='step-line'><b>(i) Discriminant &amp; Nature of Roots:</b><br>Compare with ax² + bx + c = 0: <b>a = 3, b = -10, c = 3</b>.<br>D = b² - 4ac = (-10)² - 4(3)(3) = 100 - 36 = <b>64</b>.<br>Since <b>D = 64 &gt; 0</b> (and 64 = 8² is a perfect square), the equation has <b>two distinct real (and rational) roots</b>.</div><div class='step-line'><b>(ii) Solve by Quadratic Formula:</b><br>x = (-b ± √D) / (2a) = [-(-10) ± √64] / (2 × 3) = (10 ± 8) / 6.<br>• With '+': x = (10 + 8) / 6 = 18 / 6 = <b>3</b>.<br>• With '-': x = (10 - 8) / 6 = 2 / 6 = <b>1/3</b>.</div><div class='step-line'><b>(iii) Verify by Factorisation &amp; Sum/Product:</b><br>Product a × c = 9; split -10x as -9x - x:<br>3x² - 9x - x + 3 = 3x(x - 3) - 1(x - 3) = (3x - 1)(x - 3) = 0 ⇒ <b>x = 1/3 or x = 3</b> ✓.<br>Sum = 3 + 1/3 = <b>10/3</b> = -(-10)/3 = -b/a ✓.<br>Product = 3 × (1/3) = <b>1</b> = 3/3 = c/a ✓.</div><span class='ans-box'>D = 64 (2 distinct real roots) • x = 3 and x = 1/3 (verified ✓)</span>",
        teacherNote: "Watch the fraction bar in the quadratic formula: <b>both 10 and ±8</b> are divided by 2a = 6! And remember: whenever D is a perfect square (like 64 = 8²), factorisation will ALWAYS give clean rational roots.",
        practice: { q: "Find D, state the nature of roots, and solve 2x² - 5x + 2 = 0 by the quadratic formula (verify by factorisation).", ans: "D = 25 - 16 = <b>9 &gt; 0</b> (two distinct real roots).<br>x = (5 ± 3)/4 ⇒ <b>x = 2 or x = 1/2</b>. Factor check: (2x - 1)(x - 2) = 0 ✓." },
        steps: [
          {
            badge: "Step 1: Compute Discriminant D",
            html: "<div class='bb-factor-box'>a = 3, b = -10, c = 3<br>D = b² - 4ac = (-10)² - 4(3)(3)<br>= 100 - 36 = <span class='bb-ans-pill'>D = 64</span></div><div class='bb-sub-ans'>D &gt; 0 ⇒ Two distinct real roots</div>",
            note: "Square negative b carefully inside brackets: (-10)² = +100, never -100!",
            speech: "First identify a equals 3, b equals minus 10, and c equals 3. Discriminant D equals b squared minus 4 a c, which is minus 10 squared minus 4 times 3 times 3, giving 100 minus 36, equals 64. Since D is greater than zero, the equation has two distinct real roots."
          },
          {
            badge: "Step 2: Apply Quadratic Formula",
            html: "<div class='bb-factor-box'>x = (-b ± √D) / (2a)<br>x = (10 ± √64) / 6 = <b>(10 ± 8) / 6</b><br>• x₁ = 18 / 6 = <span class='bb-ans-pill'>3</span><br>• x₂ = 2 / 6 = <span class='bb-ans-pill'>1/3</span></div>",
            note: "Remember -(-10) = +10, √64 = 8, and 2a = 6! Simplify 2/6 down to lowest terms 1/3.",
            speech: "Now apply the quadratic formula: x equals minus b plus or minus root D, all divided by 2 a. That gives 10 plus or minus 8, divided by 6. Taking the plus sign gives 18 by 6, equals 3. Taking the minus sign gives 2 by 6, which simplifies to 1 by 3."
          },
          {
            badge: "Step 3: Verify by Factorisation",
            html: "<div class='bb-factor-box'>3x² - 9x - x + 3 = 0<br>3x(x - 3) - 1(x - 3) = 0<br><b>(3x - 1)(x - 3) = 0</b> ⇒ x = 1/3, 3 ✓</div>",
            note: "Splitting the middle term confirms both roots match the quadratic formula identically!",
            speech: "Verify by splitting the middle term minus 10 x into minus 9 x and minus x. Grouping yields 3 x minus 1 times x minus 3 equals 0, giving the exact same roots: 1 by 3 and 3."
          },
          {
            badge: "Step 4: Confirm Sum & Product & Final Answer",
            html: "<div class='bb-factor-box'>Sum = 3 + 1/3 = <b>10/3</b> = -b/a ✓<br>Product = 3 × (1/3) = <b>1</b> = c/a ✓</div><div class='bb-sub-ans'>Final: D = 64 • 2 distinct real roots: x = 3 and x = 1/3</div>",
            note: "Cross-checking Sum and Product takes 5 seconds and catches any sign slip every time!",
            speech: "Quick check: sum is 3 plus 1 by 3, equals 10 by 3, matching minus b by a. Product is 3 times 1 by 3, equals 1, matching c by a. Final answer: D equals 64, and the roots are 3 and 1 by 3."
          }
        ]
      },
      {
        id: "c4_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. A plane left 30 minutes later than its scheduled time, and in order to reach its destination 1500 km away on time, it had to increase its speed by 250 km/h from its usual speed.<br>(i) Frame the quadratic equation for the usual speed x km/h.<br>(ii) Solve it to find the usual speed of the plane.<br>(iii) Calculate both the scheduled flight time and the actual flight time, and verify the 30-minute difference.",
        ans: "<div class='step-line'><b>(i) Frame the Equation:</b><br>Let usual speed = x km/h (x &gt; 0). Increased speed = (x + 250) km/h.<br>Scheduled time = 1500/x hr • Actual time = 1500/(x + 250) hr.<br>Convert 30 min = <b>1/2 hour</b>.<br>1500/x - 1500/(x + 250) = 1/2<br>⇒ 1500[(x + 250) - x] / [x(x + 250)] = 1/2<br>⇒ 375,000 / (x² + 250x) = 1/2<br>⇒ <b>x² + 250x - 750,000 = 0</b>.</div><div class='step-line'><b>(ii) Solve by Factorisation:</b><br>Find factors of -750,000 with sum +250: <b>+1000 and -750</b>.<br>x² + 1000x - 750x - 750,000 = 0<br>⇒ x(x + 1000) - 750(x + 1000) = 0 ⇒ (x + 1000)(x - 750) = 0.<br>⇒ x = -1000 or x = 750. Reject x = -1000 (speed cannot be negative).<br>Usual speed = <b>750 km/h</b>.</div><div class='step-line'><b>(iii) Scheduled vs Actual Flight Time:</b><br>Scheduled time = 1500 ÷ 750 = <b>2 hours</b>.<br>Actual speed = 750 + 250 = 1000 km/h ⇒ Actual time = 1500 ÷ 1000 = <b>1.5 hours (1 hr 30 min)</b>.<br>Difference = 2 - 1.5 = <b>0.5 hr = 30 minutes</b> ✓.</div><span class='ans-box'>Usual speed = 750 km/h • Scheduled: 2 hr • Actual: 1.5 hr</span>",
        teacherNote: "Classic NCERT 5-mark board problem! Always convert minutes to hours first (<b>30 min = 1/2 hr</b>), and always put the <b>slower speed fraction FIRST</b> (1500/x takes MORE time than 1500/(x + 250)).",
        practice: { q: "A car travels 600 km at a uniform speed. Increasing the speed by 20 km/h saves 1 hour. Find its usual speed, scheduled time, and faster time.", ans: "600/x - 600/(x + 20) = 1 ⇒ x² + 20x - 12,000 = 0 ⇒ (x + 120)(x - 100) = 0.<br>Usual speed = <b>100 km/h</b> • Times: <b>6 hr</b> (usual) and <b>5 hr</b> (faster)." },
        steps: [
          {
            badge: "Step 1: Set Up Time-Difference Equation",
            html: "<div class='bb-factor-box'>30 min = <b>1/2 hour</b><br>Scheduled time = 1500 / x<br>Actual time = 1500 / (x + 250)<br><b>1500/x - 1500/(x + 250) = 1/2</b></div>",
            note: "Slower speed takes MORE time, so 1500/x comes first! Never mix minutes (30) with km/h.",
            speech: "First students, convert 30 minutes into half an hour. Scheduled time is 1500 divided by x, and actual faster time is 1500 divided by x plus 250. Since the slower trip takes half an hour longer, write 1500 by x minus 1500 by x plus 250 equals 1 by 2."
          },
          {
            badge: "Step 2: Simplify to Quadratic Form",
            html: "<div class='bb-factor-box'>1500(x + 250 - x) / [x(x + 250)] = 1/2<br>(1500 × 250) / (x² + 250x) = 1/2<br>375,000 × 2 = x² + 250x<br><b>x² + 250x - 750,000 = 0</b></div>",
            note: "Watch x cancel cleanly in the numerator: (x + 250) - x = 250. Then cross-multiply by 2 to get 750,000!",
            speech: "Combine the left fractions. In the numerator, x cancels out leaving 250, and 1500 times 250 equals 375,000. Cross-multiplying by 2 gives 750,000 equals x squared plus 250 x, so x squared plus 250 x minus 750,000 equals 0."
          },
          {
            badge: "Step 3: Factor & Reject Negative Speed",
            html: "<div class='bb-factor-box'>1000 × (-750) = -750,000 &nbsp;•&nbsp; 1000 - 750 = +250<br>(x + 1000)(x - 750) = 0<br>Reject x = -1000 (negative speed!)<br><span class='bb-ans-pill'>Usual speed = 750 km/h</span></div>",
            note: "Spot the easy pair quickly: think of 75 = 10 × 7.5 → 1000 and 750 differ by exactly 250!",
            speech: "Split 250 x as plus 1000 x minus 750 x, since 1000 times minus 750 is minus 750,000. Factoring gives x plus 1000 times x minus 750 equals 0. Speed cannot be negative, so reject minus 1000. The usual speed is 750 kilometres per hour."
          },
          {
            badge: "Step 4: Verify Both Flight Times",
            html: "<div class='bb-factor-box'>• Scheduled: 1500 ÷ 750 = <b>2 hours</b><br>• Actual (at 1000 km/h): 1500 ÷ 1000 = <b>1.5 hours</b><br>• Difference: 2 - 1.5 = <b>0.5 hr = 30 min ✓</b></div><div class='bb-sub-ans'>Final: 750 km/h • Scheduled 2 hr • Actual 1.5 hr</div>",
            note: "Checking both times confirms our quadratic equation and factorisation are 100% error-free!",
            speech: "Verify both flight times: at 750 kilometres per hour, 1500 kilometres takes 2 hours. At 1000 kilometres per hour, it takes 1.5 hours. The difference is 0.5 hours, which is exactly 30 minutes!"
          }
        ]
      },
      {
        id: "c4_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. Find all valid values of k for which the quadratic equation (k + 4)x² + (k + 1)x + 1 = 0 has two equal real roots. For each valid value of k, substitute it back into the equation and find the exact equal roots.",
        ans: "<div class='step-line'><b>Step 1 (Identify coefficients &amp; restriction):</b><br>a = k + 4, b = k + 1, c = 1.<br>For the equation to remain quadratic, <b>k + 4 ≠ 0 ⇒ k ≠ -4</b>.</div><div class='step-line'><b>Step 2 (Apply Equal Roots Condition D = 0):</b><br>b² - 4ac = 0 ⇒ (k + 1)² - 4(k + 4)(1) = 0<br>⇒ (k² + 2k + 1) - 4k - 16 = 0<br>⇒ <b>k² - 2k - 15 = 0</b>.</div><div class='step-line'><b>Step 3 (Solve for k):</b><br>k² - 5k + 3k - 15 = 0 ⇒ (k - 5)(k + 3) = 0<br>⇒ <b>k = 5 or k = -3</b>.<br>Neither equals -4, so <b>both values are valid</b>!</div><div class='step-line'><b>Step 4 (Find Exact Equal Roots for Each Case):</b><br>• <b>Case 1 (k = 5):</b> 9x² + 6x + 1 = 0 ⇒ (3x + 1)² = 0 ⇒ <b>x = -1/3, -1/3</b>.<br>• <b>Case 2 (k = -3):</b> x² - 2x + 1 = 0 ⇒ (x - 1)² = 0 ⇒ <b>x = 1, 1</b>.</div><span class='ans-box'>k = 5 (roots: -1/3, -1/3) • k = -3 (roots: 1, 1)</span>",
        teacherNote: "Standard 041 Board Classic! Always write <b>k ≠ -4</b> at the start, check both answers against that restriction, and write each repeated root <b>twice</b> (e.g., 1, 1 and -1/3, -1/3).",
        practice: { q: "Find k so that x² - 2(k + 1)x + k² = 0 has equal real roots, and find those equal roots.", ans: "D = 4(k + 1)² - 4k² = 4(2k + 1) = 0 ⇒ <b>k = -1/2</b>.<br>Equation becomes x² - x + 1/4 = 0 ⇒ (x - 1/2)² = 0 ⇒ <b>x = 1/2, 1/2</b>." },
        steps: [
          {
            badge: "Step 1: Coefficients & Set D = 0",
            html: "<div class='bb-factor-box'>a = k + 4 (require <b>k ≠ -4</b>), b = k + 1, c = 1<br>Equal real roots ⇒ <b>D = b² - 4ac = 0</b><br>(k + 1)² - 4(k + 4)(1) = 0</div>",
            note: "Always write the restriction a ≠ 0 (here k ≠ -4) right at the start of any parameter-k quadratic problem.",
            speech: "Identify a equals k plus 4, b equals k plus 1, and c equals 1. Note k cannot equal minus 4, otherwise the x squared term disappears. For two equal real roots, set discriminant D equal to zero: k plus 1 whole squared minus 4 times k plus 4 equals 0."
          },
          {
            badge: "Step 2: Expand & Solve for k",
            html: "<div class='bb-factor-box'>k² + 2k + 1 - 4k - 16 = 0<br><b>k² - 2k - 15 = 0</b><br>(k - 5)(k + 3) = 0<br><span class='bb-ans-pill'>k = 5</span> &nbsp;or&nbsp; <span class='bb-ans-pill'>k = -3</span></div>",
            note: "Watch the sign when distributing -4 into (k + 4): -4k - 16. Neither 5 nor -3 equals -4, so both are valid!",
            speech: "Expand carefully: k squared plus 2 k plus 1 minus 4 k minus 16 equals 0. Combining like terms gives k squared minus 2 k minus 15 equals 0. Factoring gives k minus 5 times k plus 3 equals 0, so k equals 5 or k equals minus 3. Both satisfy k not equal to minus 4."
          },
          {
            badge: "Step 3: Roots when k = 5",
            html: "<div class='bb-factor-box'>(5 + 4)x² + (5 + 1)x + 1 = 0<br>9x² + 6x + 1 = 0 ⇒ <b>(3x + 1)² = 0</b><br>Equal roots: <span class='bb-ans-pill'>x = -1/3, -1/3</span></div>",
            note: "Sanity check using -b/(2a): -6 / (2 × 9) = -6/18 = -1/3 ✓!",
            speech: "First substitute k equal to 5 into the original equation: 9 x squared plus 6 x plus 1 equals 0. Notice this is the perfect square 3 x plus 1 whole squared equals 0, giving the equal roots minus 1 by 3 and minus 1 by 3."
          },
          {
            badge: "Step 4: Roots when k = -3 & Final Answer",
            html: "<div class='bb-factor-box'>(-3 + 4)x² + (-3 + 1)x + 1 = 0<br>x² - 2x + 1 = 0 ⇒ <b>(x - 1)² = 0</b><br>Equal roots: <span class='bb-ans-pill'>x = 1, 1</span></div><div class='bb-sub-ans'>Final: k = 5 (-1/3, -1/3) • k = -3 (1, 1)</div>",
            note: "Sanity check using -b/(2a): -(-2) / (2 × 1) = 2/2 = 1 ✓!",
            speech: "Now substitute k equal to minus 3: x squared minus 2 x plus 1 equals 0, which is x minus 1 whole squared equals 0. That gives the equal roots 1 and 1. Both cases are exact perfect squares, confirming our values of k!"
          }
        ]
      }
    ],
    mcqs: [
      { q: "Discriminant of 2x² - 4x + 3 = 0:", options: ["8", "-8", "40", "-40"], ans: 1, exp: "16 - 24 = -8." },
      { q: "Has two distinct real roots:", options: ["2x²-3√2x+9/4=0", "x²+x-5=0", "x²+3x+2√2=0", "5x²-3x+1=0"], ans: 1, exp: "D = 21 > 0." },
      { q: "Roots of x² - 5x + 6 = 0:", options: ["2, 3", "-2, -3", "1, 6", "-1, 6"], ans: 0, exp: "(x-2)(x-3)=0." },
      { q: "If 1/2 solves x² + kx - 5/4 = 0, k is:", options: ["2", "-2", "1/4", "1/2"], ans: 0, exp: "k = 2." },
      { q: "2x² - √5 x + 1 = 0 has:", options: ["2 distinct real", "2 equal real", "No real roots", "3 roots"], ans: 2, exp: "D = -3 < 0." },
      { q: "If roots of ax²+bx+c=0 are equal, c equals:", options: ["-b/2a", "b/2a", "-b²/4a", "b²/4a"], ans: 3, exp: "b²/(4a)." },
      { q: "Equation having 2 as a root:", options: ["x²-4x+5=0", "x²+3x-12=0", "2x²-7x+6=0", "3x²-6x-2=0"], ans: 2, exp: "8-14+6=0." },
      { q: "Positive root of √(3x² + 6) = 9:", options: ["3", "4", "5", "6"], ans: 2, exp: "x² = 25 ⇒ 5." },
      { q: "k for real roots in x² + 4x + k = 0:", options: ["k ≤ 4", "k ≥ 4", "k < 4", "k > 4"], ans: 0, exp: "16 - 4k ≥ 0." },
      { q: "Max roots of a quadratic equation:", options: ["1", "2", "3", "Infinite"], ans: 1, exp: "Degree 2." },
      { q: "Roots of x² - 7x = 0:", options: ["7 only", "-7 only", "0 and 7", "0 and -7"], ans: 2, exp: "x(x-7)=0." },
      { q: "If D = 0, both roots equal:", options: ["b/2a", "-b/2a", "-b/a", "c/a"], ans: 1, exp: "-b/(2a)." },
      { q: "For equal roots in kx(x-2)+6=0, valid k is:", options: ["0", "6", "0 and 6", "-6"], ans: 1, exp: "Reject k=0." },
      { q: "Sum of two consecutive squares = 365 gives:", options: ["12, 13", "13, 14", "14, 15", "11, 12"], ans: 1, exp: "169+196=365." },
      { q: "If coefficients sum to 0 in ax²+bx+c=0, one root is always:", options: ["0", "1", "-1", "c"], ans: 1, exp: "Plug x=1: a+b+c=0." },
      { q: "Assertion (A): The quadratic equation 4x² - 12x + 9 = 0 has two equal real roots. Reason (R): A quadratic equation ax² + bx + c = 0 (a ≠ 0) has two equal real roots when D = b² - 4ac = 0.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "D = (-12)² - 4(4)(9) = 144 - 144 = 0, so both A and R are true and R explains A." },
      { q: "Assertion (A): The equation x² + 5x + 6 = 0 has two distinct real roots. Reason (R): Every quadratic equation has real roots.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 2, exp: "D = 25 - 24 = 1 > 0, so A is true. When D < 0 there are no real roots, so R is false." }
    ]
  }
]);
