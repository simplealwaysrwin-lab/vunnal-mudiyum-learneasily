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
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" }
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
        steps: [{ badge: "Equation", html: "x² + 5x - 1800 = 0" }, { badge: "Solve", html: "<b>40 km/h</b>" }]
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
        steps: [{ badge: "Use Perimeter", html: "x = y + 6" }, { badge: "Area Equation", html: "y² + 6y - 216 = 0 ⇒ <b>12 m, 18 m</b>" }]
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
        q: "Q43. A student spends ₹300 on books. If he had bought 5 more books for the same amount, each book would cost ₹10 less. Find how many books he originally bought.",
        ans: "<div class='step-line'>300/x - 300/(x + 5) = 10 ⇒ divide by 10: 30/x - 30/(x + 5) = 1.<br>150 = x² + 5x ⇒ x² + 5x - 150 = 0 ⇒ (x + 15)(x - 10) = 0 ⇒ <b>x = 10 books</b>.</div><span class='ans-box'>10 books (at ₹30 each)</span>",
        teacherNote: "Check: 10 books at ₹30 = ₹300; 15 books at ₹20 = ₹300 (₹10 less!) ✓.",
        practice: { q: "Find the cost per book before and after.", ans: "Before: <b>₹30</b>; After: <b>₹20</b>." },
        steps: [{ badge: "Divide by 10", html: "x² + 5x - 150 = 0" }, { badge: "Solve", html: "<b>10 books</b>" }]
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
      { q: "If coefficients sum to 0 in ax²+bx+c=0, one root is always:", options: ["0", "1", "-1", "c"], ans: 1, exp: "Plug x=1: a+b+c=0." }
    ]
  }
]);
