/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 8: Introduction to Trigonometry
   COMPLETE BANK: 48 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS + 3×5M LA)
   + 48 Same-Type Practice Questions + 17 MCQs + Quick Revision Sheet
   Strictly rationalised NCERT 2026–27: NO complementary-angle identities.
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 8,
    id: "m10_ch8",
    unit: "Unit V: Trigonometry",
    unitMarks: 12,
    title: "Introduction to Trigonometry",
    summary: "Complete 48-question mastery bank (rationalised 2026–27): Six T-ratios (SOH-CAH-TOA), reciprocals, exact values at 0°–30°–45°–60°–90°, triangle/equation problems (sin(A-B), tan(A+B)), all 3 Pythagorean identities, and classic CBSE proof questions.",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Trigonometric Ratios of Complementary Angles (sin(90° - A) = cos A, etc.).",
    formulas: [
      { title: "Basic Ratios (SOH-CAH-TOA)", expr: "sin θ = P/H • cos θ = B/H • tan θ = P/B" },
      { title: "Reciprocals & Quotients", expr: "cosec = 1/sin • sec = 1/cos • cot = 1/tan • tan = sin/cos • cot = cos/sin" },
      { title: "Exact Angles (0°, 30°, 45°, 60°, 90°)", expr: "sin: 0, 1/2, 1/√2, √3/2, 1 • cos: reverse • tan: 0, 1/√3, 1, √3, not def." },
      { title: "Identity 1", expr: "sin²θ + cos²θ = 1  (sin²θ = 1 - cos²θ, cos²θ = 1 - sin²θ)" },
      { title: "Identity 2", expr: "1 + tan²θ = sec²θ  (sec²θ - tan²θ = 1)" },
      { title: "Identity 3", expr: "1 + cot²θ = cosec²θ  (cosec²θ - cot²θ = 1)" }
    ],
    revisionTable: [
      { topic: "P vs B switch", rule: "Opposite side to angle A is P; adjacent is B — re-label when switching to C!" },
      { topic: "Max values", rule: "0 ≤ sin θ, cos θ ≤ 1 (for acute/0°–90°); sec θ, cosec θ ≥ 1" },
      { topic: "Identity proof trick #1", rule: "Convert everything to sin θ and cos θ when stuck" },
      { topic: "Identity proof trick #2", rule: "Use a² - b²: sec² - tan² = (sec - tan)(sec + tan) = 1" },
      { topic: "Square-root proofs", rule: "Rationalise inside √ by multiplying numerator & denominator by conjugate" },
      { topic: "Excluded (2026–27)", rule: "Complementary-angle formulas sin(90°-A)=cos A are REMOVED" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Identity Proofs / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c8_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Write the exact values of sin 30°, cos 60°, tan 45°, and sin 90°.",
        ans: "<div class='step-line'>sin 30° = <b>1/2</b> • cos 60° = <b>1/2</b> • tan 45° = <b>1</b> • sin 90° = <b>1</b>.</div><span class='ans-box'>1/2, 1/2, 1, 1</span>",
        teacherNote: "Left-hand finger trick for sin: √0/2, √1/2, √2/2, √3/2, √4/2 gives 0, 1/2, 1/√2, √3/2, 1 effortlessly!",
        practice: { q: "Write cos 30°, sin 60°, tan 60°, and cos 90°.", ans: "<b>√3/2, √3/2, √3, 0</b>." },
        steps: [{ badge: "Standard Table", html: "1/2, 1/2, 1, 1" }]
      },
      {
        id: "c8_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Simplify: 9 sec²A - 9 tan²A.",
        ans: "<div class='step-line'>Factor out 9: 9(sec²A - tan²A) = 9(1) = <b>9</b>.</div><span class='ans-box'>9</span>",
        teacherNote: "Since 1 + tan²A = sec²A, rearranging gives sec²A - tan²A = 1 immediately!",
        practice: { q: "Simplify: 7 cosec²θ - 7 cot²θ.", ans: "7(1) = <b>7</b>." },
        steps: [{ badge: "Identity 2", html: "9(sec²A - tan²A) = <b>9</b>" }]
      },
      {
        id: "c8_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. If sin A = 3/5 (A acute), find cos A and tan A.",
        ans: "<div class='step-line'>P = 3k, H = 5k ⇒ B = √(25 - 9)k = <b>4k</b> (3-4-5 triple!).<br>cos A = B/H = <b>4/5</b>; tan A = P/B = <b>3/4</b>.</div><span class='ans-box'>cos A = 4/5, tan A = 3/4</span>",
        teacherNote: "Recognise Pythagoras triples (3-4-5, 5-12-13, 8-15-17, 7-24-25) to save precious exam time!",
        practice: { q: "If cos θ = 12/13, find sin θ and tan θ.", ans: "P = 5 ⇒ <b>sin θ = 5/13, tan θ = 5/12</b>." },
        steps: [{ badge: "3-4-5 Triple", html: "B = 4 ⇒ cos = 4/5, tan = 3/4" }]
      },
      {
        id: "c8_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Evaluate: sin²30° + cos²30° (and state why no substitution is needed).",
        ans: "<div class='step-line'>By Identity 1 (sin²θ + cos²θ = 1 for ALL θ):<br>sin²30° + cos²30° = <b>1</b>.</div><span class='ans-box'>1</span>",
        teacherNote: "Check manually too: (1/2)² + (√3/2)² = 1/4 + 3/4 = 1 ✓!",
        practice: { q: "Find 5 sin²60° + 5 cos²60°.", ans: "5(1) = <b>5</b>." },
        steps: [{ badge: "Identity 1", html: "sin²θ + cos²θ = <b>1</b>" }]
      },
      {
        id: "c8_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. For what acute angle θ is sin θ = cos θ?",
        ans: "<div class='step-line'>Divide by cos θ: tan θ = 1 ⇒ <b>θ = 45°</b>.</div><span class='ans-box'>θ = 45°</span>",
        teacherNote: "Both equal 1/√2 at 45° — the ONLY angle between 0° and 90° where sin and cos match!",
        practice: { q: "Find 2 tan²45° + cos²45° - sin²45°.", ans: "2(1) + 1/2 - 1/2 = <b>2</b>." },
        steps: [{ badge: "tan θ = 1", html: "<b>θ = 45°</b>" }]
      },
      {
        id: "c8_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. State TRUE or FALSE with reason: sin A can equal 4/3 for some acute angle A.",
        ans: "<div class='step-line'><b>FALSE.</b> In a right triangle, the hypotenuse H is ALWAYS the longest side, so P/H ≤ 1. Since 4/3 &gt; 1, sin A = 4/3 is impossible.</div><span class='ans-box'>FALSE (sin A ≤ 1 always)</span>",
        teacherNote: "Same rule for cos A (never &gt; 1)! However, tan A, cot A, sec A, cosec A CAN exceed 1.",
        practice: { q: "Can sec A = 12/5 for some acute angle A?", ans: "<b>TRUE</b> (12/5 &gt; 1, hypotenuse 12 &gt; adjacent 5)." },
        steps: [{ badge: "H is longest", html: "4/3 > 1 ⇒ <b>FALSE</b>" }]
      },
      {
        id: "c8_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. Evaluate: (2 tan 30°) / (1 + tan²30°).",
        ans: "<div class='step-line'>Numerator: 2(1/√3) = 2/√3.<br>Denominator: 1 + 1/3 = 4/3.<br>Value = (2/√3) × (3/4) = <b>√3/2</b> (= sin 60°).</div><span class='ans-box'>√3/2 (= sin 60°)</span>",
        teacherNote: "NCERT Ex 8.2 Q2 MCQ! Shortcut: 1 + tan²30° = sec²30° = 4/3.",
        practice: { q: "Evaluate (1 - tan²45°) / (1 + tan²45°).", ans: "(1 - 1) / (1 + 1) = <b>0</b>." },
        steps: [{ badge: "Plug tan 30°", html: "(2/√3)/(4/3) = <b>√3/2</b>" }]
      },
      {
        id: "c8_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. If 15 cot A = 8, find sin A.",
        ans: "<div class='step-line'>cot A = 8/15 = B/P ⇒ H = √(8² + 15²) = √(64 + 225) = √289 = <b>17</b>.<br>sin A = P/H = <b>15/17</b>.</div><span class='ans-box'>sin A = 15/17</span>",
        teacherNote: "8-15-17 is one of the top Pythagoras triples — always verify 64 + 225 = 289 = 17²!",
        practice: { q: "From the same 15 cot A = 8, find sec A.", ans: "H/B = <b>17/8</b>." },
        steps: [{ badge: "8-15-17", html: "H = 17 ⇒ sin A = <b>15/17</b>" }]
      },
      {
        id: "c8_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. Simplify: (1 - cos²A) · cosec²A.",
        ans: "<div class='step-line'>1 - cos²A = sin²A.<br>sin²A × (1/sin²A) = <b>1</b>.</div><span class='ans-box'>1</span>",
        teacherNote: "Spot reciprocal pairs immediately: sin × cosec = 1, cos × sec = 1, tan × cot = 1!",
        practice: { q: "Simplify: (sec²θ - 1) · cot²θ.", ans: "tan²θ · cot²θ = <b>1</b>." },
        steps: [{ badge: "Identity", html: "sin²A · cosec²A = <b>1</b>" }]
      },
      {
        id: "c8_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. Evaluate: (2 tan 30°) / (1 - tan²30°).",
        ans: "<div class='step-line'>Numerator: 2/√3. Denominator: 1 - 1/3 = 2/3.<br>(2/√3) × (3/2) = 3/√3 = <b>√3</b> (= tan 60°).</div><span class='ans-box'>√3 (= tan 60°)</span>",
        teacherNote: "Compare Q7 (+ gives sin 60° = √3/2) and Q10 (- gives tan 60° = √3) — one sign changes everything!",
        practice: { q: "For what acute θ does sin 2θ = 2 sin θ hold?", ans: "<b>θ = 0°</b> (both sides = 0)." },
        steps: [{ badge: "Plug tan 30°", html: "(2/√3)/(2/3) = <b>√3</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c8_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. In △ABC, right-angled at B, AB = 24 cm and BC = 7 cm. Find (i) sin A, cos A and (ii) sin C, cos C.",
        ans: "<div class='step-line'>Hypotenuse AC = √(24² + 7²) = √(576 + 49) = √625 = <b>25 cm</b>.</div><div class='step-line'><b>(i) For ∠A</b> (P = BC = 7, B = AB = 24): sin A = <b>7/25</b>, cos A = <b>24/25</b>.<br><b>(ii) For ∠C</b> (P = AB = 24, B = BC = 7): sin C = <b>24/25</b>, cos C = <b>7/25</b>.</div><span class='ans-box'>(i) 7/25, 24/25 • (ii) 24/25, 7/25</span>",
        teacherNote: "7-24-25 triple! Notice how P and B SWAP when you move from ∠A to ∠C — hypotenuse AC stays 25!",
        practice: { q: "Find tan A and tan C in the same triangle.", ans: "tan A = <b>7/24</b>; tan C = <b>24/7</b>." },
        steps: [{ badge: "7-24-25", html: "AC = 25 cm" }, { badge: "Swap P & B", html: "∠A: 7/25, 24/25 • ∠C: 24/25, 7/25" }]
      },
      {
        id: "c8_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Evaluate: sin 60° cos 30° + sin 30° cos 60°.",
        ans: "<div class='step-line'>= (√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 4/4 = <b>1</b>.</div><span class='ans-box'>1</span>",
        teacherNote: "Multiply fractions carefully: √3 × √3 = 3, and 2 × 2 = 4!",
        practice: { q: "Evaluate: 2 tan²45° + cos²30° - sin²60°.", ans: "2(1) + 3/4 - 3/4 = <b>2</b>." },
        steps: [{ badge: "Substitute", html: "3/4 + 1/4" }, { badge: "Add", html: "<b>1</b>" }]
      },
      {
        id: "c8_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. If tan(A + B) = √3 and tan(A - B) = 1/√3, with 0° &lt; A + B ≤ 90° and A &gt; B, find A and B.",
        ans: "<div class='step-line'>tan(A + B) = √3 = tan 60° ⇒ <b>A + B = 60°</b> ... (1).<br>tan(A - B) = 1/√3 = tan 30° ⇒ <b>A - B = 30°</b> ... (2).</div><div class='step-line'>Add (1) &amp; (2): 2A = 90° ⇒ <b>A = 45°</b>.<br>Substitute: 45° + B = 60° ⇒ <b>B = 15°</b>.</div><span class='ans-box'>A = 45°, B = 15°</span>",
        teacherNote: "SUPER FREQUENT 2–3 mark board question! Check conditions: 45° + 15° = 60° ≤ 90° and 45° &gt; 15° ✓.",
        practice: { q: "If sin(A - B) = 1/2 and cos(A + B) = 1/2 (A + B ≤ 90°), find A and B.", ans: "A - B = 30°, A + B = 60° ⇒ <b>A = 45°, B = 15°</b>." },
        steps: [{ badge: "Two Equations", html: "A+B=60°, A-B=30°" }, { badge: "Solve", html: "<b>A=45°, B=15°</b>" }]
      },
      {
        id: "c8_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Given cot θ = 7/8, evaluate [(1 + sin θ)(1 - sin θ)] / [(1 + cos θ)(1 - cos θ)].",
        ans: "<div class='step-line'>Use (a + b)(a - b) = a² - b²:<br>(1 - sin²θ) / (1 - cos²θ) = cos²θ / sin²θ = <b>cot²θ</b>.</div><div class='step-line'>Plug cot θ = 7/8 directly: (7/8)² = <b>49/64</b>!</div><span class='ans-box'>49/64</span>",
        teacherNote: "Don't waste time finding hypotenuse √113! Simplifying to cot²θ solves it in 10 seconds!",
        practice: { q: "Find cot²θ when cot θ = 5/6.", ans: "<b>25/36</b>." },
        steps: [{ badge: "Simplify First", html: "cos²θ / sin²θ = cot²θ" }, { badge: "Square 7/8", html: "<b>49/64</b>" }]
      },
      {
        id: "c8_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Prove that: (1 - cos²A) · sec²A = tan²A.",
        ans: "<div class='step-line'>LHS = (1 - cos²A) · sec²A = sin²A · (1/cos²A) = sin²A/cos²A = <b>tan²A = RHS</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Convert 1 - cos²A to sin²A and sec²A to 1/cos²A — two-step instant proof!",
        practice: { q: "Prove (1 - sin²A) · cosec²A = cot²A.", ans: "cos²A · (1/sin²A) = <b>cot²A ✓</b>." },
        steps: [{ badge: "Convert", html: "sin²A / cos²A = tan²A ✓" }]
      },
      {
        id: "c8_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. In △PQR right-angled at Q, PQ = 3 cm and PR = 6 cm. Determine ∠QPR and ∠PRQ.",
        ans: "<div class='step-line'>cos(∠QPR) = PQ / PR = 3 / 6 = 1/2 = cos 60° ⇒ <b>∠QPR = 60°</b>.</div><div class='step-line'>Angle sum: <b>∠PRQ</b> = 90° - 60° = <b>30°</b>.</div><span class='ans-box'>∠QPR = 60°, ∠PRQ = 30°</span>",
        teacherNote: "Check: sin(∠PRQ) = PQ/PR = 3/6 = 1/2 ⇒ ∠PRQ = 30° ✓!",
        practice: { q: "Find QR using tan 60°.", ans: "QR = 3 × tan 60° = <b>3√3 cm</b>." },
        steps: [{ badge: "cos P = 1/2", html: "∠QPR = 60°" }, { badge: "Angle Sum", html: "∠PRQ = <b>30°</b>" }]
      },
      {
        id: "c8_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. Evaluate: (5 cos²60° + 4 sec²30° - tan²45°) / (sin²30° + cos²30°).",
        ans: "<div class='step-line'>Denominator = sin²30° + cos²30° = <b>1</b> (by Identity 1!).</div><div class='step-line'>Numerator = 5(1/2)² + 4(2/√3)² - 1² = 5/4 + 16/3 - 1<br>= (15 + 64 - 12) / 12 = <b>67/12</b>.</div><span class='ans-box'>67/12</span>",
        teacherNote: "Spotting sin²30° + cos²30° = 1 deletes the denominator in one second! Careful: sec 30° = 2/√3, so sec²30° = 4/3.",
        practice: { q: "Verify 15 + 64 - 12.", ans: "79 - 12 = <b>67</b> ⇒ 67/12 ✓." },
        steps: [{ badge: "Denom = 1", html: "sin²30° + cos²30° = 1" }, { badge: "LCM 12", html: "(15+64-12)/12 = <b>67/12</b>" }]
      },
      {
        id: "c8_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. If 3 cot A = 4, check whether (1 - tan²A) / (1 + tan²A) = cos²A - sin²A.",
        ans: "<div class='step-line'>cot A = 4/3 ⇒ tan A = <b>3/4</b>. With B = 4, P = 3 ⇒ H = 5 ⇒ cos A = <b>4/5</b>, sin A = <b>3/5</b>.</div><div class='step-line'>LHS = (1 - 9/16) / (1 + 9/16) = (7/16) / (25/16) = <b>7/25</b>.<br>RHS = (4/5)² - (3/5)² = 16/25 - 9/25 = <b>7/25</b>.</div><span class='ans-box'>Yes, LHS = RHS = 7/25</span>",
        teacherNote: "Compute LHS and RHS separately and compare — never assume equality before showing both values!",
        practice: { q: "What if tan A = 1? Compare both sides.", ans: "LHS = 0; RHS = 1/2 - 1/2 = <b>0 ✓</b>." },
        steps: [{ badge: "3-4-5", html: "tan=3/4, cos=4/5, sin=3/5" }, { badge: "Compare", html: "Both = <b>7/25 ✓</b>" }]
      },
      {
        id: "c8_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. Express cos A, tan A, and sec A in terms of sin A (for acute angle A).",
        ans: "<div class='step-line'>cos²A = 1 - sin²A ⇒ <b>cos A = √(1 - sin²A)</b>.<br><b>tan A</b> = sin A / cos A = <b>sin A / √(1 - sin²A)</b>.<br><b>sec A</b> = 1 / cos A = <b>1 / √(1 - sin²A)</b>.</div><span class='ans-box'>cos = √(1-s²), tan = s/√(1-s²), sec = 1/√(1-s²)</span>",
        teacherNote: "Everything flows from cos A = √(1 - sin²A) — write that first!",
        practice: { q: "Express cot A in terms of sin A.", ans: "<b>√(1 - sin²A) / sin A</b>." },
        steps: [{ badge: "cos A", html: "√(1 - sin²A)" }, { badge: "tan & sec", html: "sin/cos and 1/cos" }]
      },
      {
        id: "c8_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. Evaluate: cos 45° / (sec 30° + cosec 30°).",
        ans: "<div class='step-line'>cos 45° = 1/√2; sec 30° = 2/√3; cosec 30° = 2.<br>Value = (1/√2) / (2/√3 + 2) = (1/√2) × [√3 / (2 + 2√3)] = √3 / [2√2(1 + √3)].</div><div class='step-line'>Rationalise (multiply by √2(√3 - 1) top &amp; bottom):<br>√6(√3 - 1) / [2(2)(3 - 1)] = (3√2 - √6) / <b>8</b>.</div><span class='ans-box'>(3√2 - √6) / 8</span>",
        teacherNote: "NCERT Ex 8.2 Q1(iii) — rationalise √2 AND (√3 + 1) one at a time to avoid mistakes: denom becomes 2 × 2 × 2 = 8!",
        practice: { q: "Rationalise 1 / (√3 + 1).", ans: "<b>(√3 - 1) / 2</b>." },
        steps: [{ badge: "Substitute", html: "√3 / [2√2(√3+1)]" }, { badge: "Rationalise", html: "<b>(3√2 - √6)/8</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c8_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Prove that: (cosec θ - cot θ)² = (1 - cos θ) / (1 + cos θ).",
        ans: "<div class='step-line'>LHS = (1/sin θ - cos θ/sin θ)² = (1 - cos θ)² / sin²θ.</div><div class='step-line'>Replace sin²θ = 1 - cos²θ = (1 - cos θ)(1 + cos θ):<br>= (1 - cos θ)² / [(1 - cos θ)(1 + cos θ)] = <b>(1 - cos θ)/(1 + cos θ) = RHS</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Top CBSE Ex 8.3 identity! Convert to sin/cos, factor 1 - cos²θ, and cancel one (1 - cos θ)!",
        practice: { q: "Prove (sec θ - tan θ)² = (1 - sin θ)/(1 + sin θ).", ans: "(1-sin θ)²/cos²θ = (1-sin θ)²/[(1-sin θ)(1+sin θ)] = <b>RHS ✓</b>." },
        steps: [{ badge: "sin/cos", html: "(1-cos θ)² / sin²θ" }, { badge: "Factor & Cancel", html: "<b>(1-cos θ)/(1+cos θ) ✓</b>" }]
      },
      {
        id: "c8_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Prove that: cos A / (1 + sin A) + (1 + sin A) / cos A = 2 sec A.",
        ans: "<div class='step-line'>Take LCM cos A(1 + sin A):<br>LHS = [cos²A + (1 + sin A)²] / [cos A(1 + sin A)].</div><div class='step-line'>Expand: [cos²A + 1 + 2 sin A + sin²A] / [cos A(1 + sin A)]<br>= [2 + 2 sin A] / [cos A(1 + sin A)] = 2(1 + sin A) / [cos A(1 + sin A)] = 2/cos A = <b>2 sec A = RHS</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Watch sin²A + cos²A = 1 combine with the other 1 to make 2 + 2 sin A — pull out 2 and cancel (1 + sin A)!",
        practice: { q: "Prove sin A/(1+cos A) + (1+cos A)/sin A = 2 cosec A.", ans: "(2+2cos A)/[sin A(1+cos A)] = <b>2 cosec A ✓</b>." },
        steps: [{ badge: "LCM", html: "(cos²A + 1 + 2sin A + sin²A) / denom" }, { badge: "Cancel", html: "2/cos A = <b>2 sec A ✓</b>" }]
      },
      {
        id: "c8_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. Prove that: √[(1 + sin A) / (1 - sin A)] = sec A + tan A.",
        ans: "<div class='step-line'>Multiply top and bottom inside √ by (1 + sin A):<br>LHS = √[(1 + sin A)² / (1 - sin²A)] = √[(1 + sin A)² / cos²A].</div><div class='step-line'>Take square root: (1 + sin A) / cos A = 1/cos A + sin A/cos A = <b>sec A + tan A = RHS</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Always multiply by the conjugate of the denominator inside √ — turns denominator into cos²A every time!",
        practice: { q: "Prove √[(1 - cos A)/(1 + cos A)] = cosec A - cot A.", ans: "Multiply by (1-cos A) ⇒ (1-cos A)/sin A = <b>cosec A - cot A ✓</b>." },
        steps: [{ badge: "Conjugate ×", html: "√[(1+sin A)²/cos²A]" }, { badge: "Split Fraction", html: "<b>sec A + tan A ✓</b>" }]
      },
      {
        id: "c8_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. Prove that: (sin θ - 2 sin³θ) / (2 cos³θ - cos θ) = tan θ.",
        ans: "<div class='step-line'>Factor sin θ on top and cos θ on bottom:<br>LHS = [sin θ(1 - 2 sin²θ)] / [cos θ(2 cos²θ - 1)].</div><div class='step-line'>Replace sin²θ = 1 - cos²θ inside numerator bracket:<br>1 - 2(1 - cos²θ) = 1 - 2 + 2 cos²θ = <b>2 cos²θ - 1</b>!</div><div class='step-line'>Cancel (2 cos²θ - 1): sin θ / cos θ = <b>tan θ = RHS</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Both brackets are secretly identical! Swap sin²θ → 1 - cos²θ and watch them cancel!",
        practice: { q: "Verify LHS = RHS at θ = 30°.", ans: "sin30° = 1/2, (1-1/2)/(3/2-1) = 1 ⇒ 1/√3 = <b>tan 30° ✓</b>." },
        steps: [{ badge: "Factor", html: "sin θ(1-2sin²θ) / cos θ(2cos²θ-1)" }, { badge: "Cancel", html: "<b>tan θ ✓</b>" }]
      },
      {
        id: "c8_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Prove that: (1 + sec A) / sec A = sin²A / (1 - cos A).",
        ans: "<div class='step-line'>LHS = (1 + 1/cos A) / (1/cos A) = <b>1 + cos A</b>.</div><div class='step-line'>RHS = (1 - cos²A) / (1 - cos A) = [(1 - cos A)(1 + cos A)] / (1 - cos A) = <b>1 + cos A</b>.</div><div class='step-line'>Since LHS = RHS = 1 + cos A, proved!</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Don't force LHS directly into RHS when simplifying BOTH sides separately to 1 + cos A is 10× easier!",
        practice: { q: "Simplify (1 + cosec A) / cosec A.", ans: "<b>1 + sin A</b>." },
        steps: [{ badge: "LHS", html: "1 + cos A" }, { badge: "RHS", html: "1 + cos A ⇒ Equal ✓" }]
      },
      {
        id: "c8_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. Prove that: (1 + tan²A) / (1 + cot²A) = [(1 - tan A) / (1 - cot A)]² = tan²A.",
        ans: "<div class='step-line'><b>Part 1:</b> (1 + tan²A)/(1 + cot²A) = sec²A / cosec²A = (1/cos²A)/(1/sin²A) = sin²A/cos²A = <b>tan²A</b>.</div><div class='step-line'><b>Part 2:</b> (1 - tan A) / (1 - 1/tan A) = (1 - tan A) / [(tan A - 1)/tan A] = <b>-tan A</b>.<br>Square it: (-tan A)² = <b>tan²A</b>.</div><span class='ans-box'>Both equal tan²A ✓</span>",
        teacherNote: "Notice (1 - tan A)/(tan A - 1) = -1, and (-1)² = +1 — super satisfying cancellation!",
        practice: { q: "Verify (1 - tan A) / (1 - cot A) = -tan A at A = 30°.", ans: "(1 - 1/√3)/(1 - √3) = -1/√3 = <b>-tan 30° ✓</b>." },
        steps: [{ badge: "Part 1", html: "sec²A/cosec²A = tan²A" }, { badge: "Part 2", html: "(-tan A)² = tan²A ✓" }]
      },
      {
        id: "c8_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. In △PQR right-angled at Q, PR + QR = 25 cm and PQ = 5 cm. Determine the values of sin P, cos P, and tan P.",
        ans: "<div class='step-line'>Let QR = x ⇒ PR = 25 - x. By Pythagoras theorem:<br>(25 - x)² = x² + 5² ⇒ 625 - 50x + x² = x² + 25 ⇒ 50x = 600 ⇒ <b>x = 12 cm</b>.</div><div class='step-line'>So QR = <b>12 cm</b>, PR = 25 - 12 = <b>13 cm</b> (5-12-13 triple!).<br>sin P = <b>12/13</b>, cos P = <b>5/13</b>, tan P = <b>12/5</b>.</div><span class='ans-box'>sin P = 12/13 • cos P = 5/13 • tan P = 12/5</span>",
        teacherNote: "NCERT Ex 8.1 Q10 — super frequent! Spot x² cancelling on both sides instantly.",
        practice: { q: "In △OPQ (∠P = 90°), OP = 7 cm and OQ - PQ = 1 cm. Find sin Q and cos Q.", ans: "7-24-25 ⇒ PQ = 24, OQ = 25 ⇒ <b>sin Q = 7/25, cos Q = 24/25</b>." },
        steps: [{ badge: "Pythagoras", html: "625 - 50x = 25 ⇒ x = 12" }, { badge: "5-12-13", html: "12/13, 5/13, 12/5" }]
      },
      {
        id: "c8_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. Prove that: (1 + tan θ + sec θ)(1 + cot θ - cosec θ) = 2.",
        ans: "<div class='step-line'>Convert to sin/cos:<br>LHS = [(cos θ + sin θ + 1)/cos θ] × [(sin θ + cos θ - 1)/sin θ].</div><div class='step-line'>Use (a + b)(a - b) with a = (sin θ + cos θ), b = 1:<br>= [(sin θ + cos θ)² - 1] / (sin θ cos θ) = [1 + 2 sin θ cos θ - 1] / (sin θ cos θ) = <b>2 = RHS</b>.</div><span class='ans-box'>Hence proved: = 2</span>",
        teacherNote: "Grouping (sin θ + cos θ) as 'a' turns a monster 9-term multiplication into ONE line!",
        practice: { q: "Check at θ = 45°.", ans: "(1+1+√2)(1+1-√2) = 4 - 2 = <b>2 ✓</b>." },
        steps: [{ badge: "Group (s+c)", html: "[(s+c)² - 1] / (sc)" }, { badge: "Cancel sc", html: "2sc / sc = <b>2 ✓</b>" }]
      },
      {
        id: "c8_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. Prove that: (sec A + tan A)(1 - sin A) = cos A.",
        ans: "<div class='step-line'>LHS = (1/cos A + sin A/cos A)(1 - sin A) = [(1 + sin A)(1 - sin A)] / cos A.</div><div class='step-line'>= (1 - sin²A) / cos A = cos²A / cos A = <b>cos A = RHS</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "NCERT Ex 8.2/8.3 MCQ favourite! Convert sec and tan to 1/cos and sin/cos.",
        practice: { q: "Simplify (cosec A + cot A)(1 - cos A).", ans: "(1-cos²A)/sin A = <b>sin A</b>." },
        steps: [{ badge: "Diff. of Squares", html: "(1 - sin²A)/cos A" }, { badge: "Cancel cos", html: "<b>cos A ✓</b>" }]
      },
      {
        id: "c8_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. If sin θ + cos θ = √3, prove that tan θ + cot θ = 1.",
        ans: "<div class='step-line'>Square both sides: (sin θ + cos θ)² = 3 ⇒ sin²θ + cos²θ + 2 sin θ cos θ = 3.<br>1 + 2 sin θ cos θ = 3 ⇒ 2 sin θ cos θ = 2 ⇒ <b>sin θ cos θ = 1</b>.</div><div class='step-line'>Now LHS = tan θ + cot θ = sin θ/cos θ + cos θ/sin θ = (sin²θ + cos²θ)/(sin θ cos θ) = 1 / 1 = <b>1 = RHS</b>.</div><span class='ans-box'>Hence proved: tan θ + cot θ = 1</span>",
        teacherNote: "Squaring (sin + cos) ALWAYS reveals sin θ cos θ instantly! (Pure algebraic identity — works cleanly for this CBSE question!)",
        practice: { q: "If sin θ + cos θ = √2, find sin θ cos θ.", ans: "1 + 2sc = 2 ⇒ <b>sc = 1/2</b> (and tan + cot = 2)." },
        steps: [{ badge: "Square Both", html: "sin θ cos θ = 1" }, { badge: "Add tan+cot", html: "1 / (sc) = <b>1 ✓</b>" }]
      },

      /* ==================== PART D – 4 MARK PROOFS & CASE STUDY (10) ==================== */
      {
        id: "c8_q31", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Top Proof)", level: "both",
        q: "Q31. <b>Prove that:</b> tan θ / (1 - cot θ) + cot θ / (1 - tan θ) = 1 + sec θ cosec θ.",
        ans: "<div class='step-line'>Convert to sin/cos:<br>LHS = sin²θ / [cos θ(sin θ - cos θ)] + cos²θ / [sin θ(cos θ - sin θ)].</div><div class='step-line'>Pull minus out of 2nd denominator to match (sin θ - cos θ):<br>= (sin³θ - cos³θ) / [sin θ cos θ(sin θ - cos θ)].</div><div class='step-line'>Apply <b>a³ - b³ = (a - b)(a² + ab + b²)</b> and cancel (sin θ - cos θ):<br>= (sin²θ + sin θ cos θ + cos²θ) / (sin θ cos θ) = (1 + sin θ cos θ) / (sin θ cos θ)<br>= 1/(sin θ cos θ) + 1 = <b>1 + sec θ cosec θ = RHS</b>.</div><span class='ans-box'>Hence proved: 1 + sec θ cosec θ</span>",
        teacherNote: "<b>#1 MOST FAMOUS 4/5-MARK PROOF IN NCERT (Ex 8.3 Q4(iii))!</b> Remember the two magic moves: flip (cos - sin) → -(sin - cos), then factor a³ - b³!",
        practice: { q: "Write the algebraic identity used to factor sin³θ - cos³θ.", ans: "<b>(sin θ - cos θ)(sin²θ + sin θ cos θ + cos²θ)</b>." },
        steps: [{ badge: "Flip Sign", html: "(s³ - c³) / [sc(s - c)]" }, { badge: "a³ - b³", html: "(1 + sc)/sc = <b>1 + sec·cosec ✓</b>" }]
      },
      {
        id: "c8_q32", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Top Proof)", level: "standard",
        q: "Q32. <b>Prove that:</b> (cos A - sin A + 1) / (cos A + sin A - 1) = cosec A + cot A.",
        ans: "<div class='step-line'>Divide numerator and denominator by <b>sin A</b>:<br>LHS = (cot A - 1 + cosec A) / (cot A + 1 - cosec A).</div><div class='step-line'>In numerator ONLY, replace <b>1 = cosec²A - cot²A</b> = (cosec A - cot A)(cosec A + cot A):<br>= [(cot A + cosec A) - (cosec A - cot A)(cosec A + cot A)] / (cot A - cosec A + 1).</div><div class='step-line'>Factor (cosec A + cot A):<br>= (cosec A + cot A)[1 - cosec A + cot A] / (cot A - cosec A + 1) = <b>cosec A + cot A = RHS</b>.</div><span class='ans-box'>Hence proved: cosec A + cot A</span>",
        teacherNote: "<b>NCERT Ex 8.3 Q4(v) — guaranteed board favourite!</b> Key rule: divide by sin A (to get cosec &amp; cot) and substitute 1 ONLY in the numerator!",
        practice: { q: "To prove (sin A - cos A + 1)/(sin A + cos A - 1) = 1/(sec A - tan A), what do you divide by?", ans: "Divide top and bottom by <b>cos A</b> (to get sec &amp; tan!)." },
        steps: [{ badge: "Divide by sin A", html: "(cot+cosec-1)/(cot-cosec+1)" }, { badge: "1=cosec²-cot²", html: "Cancel ⇒ <b>cosec A + cot A ✓</b>" }]
      },
      {
        id: "c8_q33", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q33. Prove that: (sin A + cosec A)² + (cos A + sec A)² = 7 + tan²A + cot²A.",
        ans: "<div class='step-line'>Expand both squares:<br>LHS = (sin²A + cosec²A + 2 sin A cosec A) + (cos²A + sec²A + 2 cos A sec A).</div><div class='step-line'>Use sin²A + cos²A = 1, sin·cosec = 1, cos·sec = 1:<br>= 1 + 2 + 2 + cosec²A + sec²A = 5 + (1 + cot²A) + (1 + tan²A) = <b>7 + tan²A + cot²A = RHS</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Count the constants carefully: 1 + 2 + 2 + 1 + 1 = <b>7</b> ✓!",
        practice: { q: "What is the minimum value of (sin A + cosec A)² + (cos A + sec A)²?", ans: "7 + 2 = <b>9</b> (at A = 45°: tan²45 + cot²45 = 2)." },
        steps: [{ badge: "Expand", html: "5 + cosec²A + sec²A" }, { badge: "Identities 2 & 3", html: "<b>7 + tan²A + cot²A ✓</b>" }]
      },
      {
        id: "c8_q34", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q34. Prove that: (cosec A - sin A)(sec A - cos A) = 1 / (tan A + cot A).",
        ans: "<div class='step-line'>LHS = (1/sin A - sin A)(1/cos A - cos A) = [(1 - sin²A)/sin A] · [(1 - cos²A)/cos A]<br>= (cos²A/sin A) · (sin²A/cos A) = <b>sin A cos A</b>.</div><div class='step-line'>RHS = 1 / (sin A/cos A + cos A/sin A) = 1 / [(sin²A + cos²A)/(sin A cos A)] = <b>sin A cos A</b>.</div><span class='ans-box'>LHS = RHS = sin A cos A</span>",
        teacherNote: "Meeting both sides in the middle at <b>sin A cos A</b> takes just 3 lines!",
        practice: { q: "Verify at A = 45°.", ans: "LHS = (√2 - 1/√2)² = 1/2; RHS = 1/(1+1) = <b>1/2 ✓</b>." },
        steps: [{ badge: "LHS", html: "sin A cos A" }, { badge: "RHS", html: "sin A cos A ⇒ Equal ✓" }]
      },
      {
        id: "c8_q35", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q35. Prove that: (sec θ + tan θ - 1) / (tan θ - sec θ + 1) = cos θ / (1 - sin θ).",
        ans: "<div class='step-line'>In numerator, replace 1 = sec²θ - tan²θ = (sec θ - tan θ)(sec θ + tan θ):<br>LHS = (sec θ + tan θ)[1 - sec θ + tan θ] / (tan θ - sec θ + 1).</div><div class='step-line'>Cancel (tan θ - sec θ + 1): = <b>sec θ + tan θ</b> = (1 + sin θ)/cos θ.</div><div class='step-line'>Multiply top &amp; bottom by (1 - sin θ): (1 - sin²θ)/[cos θ(1 - sin θ)] = cos²θ/[cos θ(1 - sin θ)] = <b>cos θ/(1 - sin θ) = RHS</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Identical technique to Q32 — notice (1 + sin θ)/cos θ = cos θ/(1 - sin θ) by cross-multiplying 1 - sin²θ = cos²θ!",
        practice: { q: "Check (1 + sin θ)/cos θ = cos θ/(1 - sin θ) at θ = 30°.", ans: "(3/2)/(√3/2) = √3; (√3/2)/(1/2) = <b>√3 ✓</b>." },
        steps: [{ badge: "1=sec²-tan²", html: "sec θ + tan θ" }, { badge: "Conjugate", html: "<b>cos θ/(1-sin θ) ✓</b>" }]
      },
      {
        id: "c8_q36", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "standard",
        q: "Q36. If x = a cos θ - b sin θ and y = a sin θ + b cos θ, prove that x² + y² = a² + b².",
        ans: "<div class='step-line'>x² = a² cos²θ - 2ab sin θ cos θ + b² sin²θ.<br>y² = a² sin²θ + 2ab sin θ cos θ + b² cos²θ.</div><div class='step-line'>Add both (the ±2ab sin θ cos θ terms cancel!):<br>x² + y² = a²(cos²θ + sin²θ) + b²(sin²θ + cos²θ) = a²(1) + b²(1) = <b>a² + b²</b>.</div><span class='ans-box'>Hence proved: x² + y² = a² + b²</span>",
        teacherNote: "Classic elimination-of-θ problem — pair a² terms together and b² terms together!",
        practice: { q: "If x = a sec θ and y = b tan θ, prove x²/a² - y²/b² = 1.", ans: "sec²θ - tan²θ = <b>1 ✓</b>." },
        steps: [{ badge: "Square & Add", html: "±2ab terms cancel" }, { badge: "Group a², b²", html: "<b>a² + b² ✓</b>" }]
      },
      {
        id: "c8_q37", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q37. A wheelchair ramp rises smoothly to a platform 1.5 m high, making an angle θ = 30° with the flat ground.<br>(i) Find the length of the sloping ramp (hypotenuse).<br>(ii) Find the horizontal base length.<br>(iii) Verify sin²30° + cos²30° = 1 using the ramp sides.",
        ans: "<div class='step-line'><b>(i)</b> sin 30° = P/H = 1.5 / L ⇒ 1/2 = 1.5 / L ⇒ <b>L = 3 m</b>.</div><div class='step-line'><b>(ii)</b> cos 30° = B / 3 ⇒ √3/2 = B / 3 ⇒ <b>B = (3√3)/2 ≈ 2.60 m</b>.</div><div class='step-line'><b>(iii)</b> (1.5/3)² + ((3√3/2)/3)² = (1/2)² + (√3/2)² = 1/4 + 3/4 = <b>1 ✓</b>.</div><span class='ans-box'>Ramp: 3 m • Base: 3√3/2 m • Identity = 1 ✓</span>",
        teacherNote: "Perfect bridge into Chapter 9 (Applications of Trigonometry) — SOH gives hypotenuse, CAH gives base!",
        practice: { q: "If the ramp angle were 45° instead (height still 1.5 m), find ramp length.", ans: "1.5 / sin 45° = <b>1.5√2 ≈ 2.12 m</b>." },
        steps: [{ badge: "sin 30°", html: "L = 3 m" }, { badge: "cos 30°", html: "B = 3√3/2 m" }]
      },
      {
        id: "c8_q38", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "standard",
        q: "Q38. If sec θ + tan θ = p, prove that sin θ = (p² - 1) / (p² + 1).",
        ans: "<div class='step-line'>Since sec²θ - tan²θ = 1 ⇒ (sec θ + tan θ)(sec θ - tan θ) = 1 ⇒ <b>sec θ - tan θ = 1/p</b>.</div><div class='step-line'>Add both equations: 2 sec θ = p + 1/p = (p² + 1)/p ⇒ <b>sec θ = (p² + 1)/(2p)</b>.<br>Subtract: 2 tan θ = p - 1/p = (p² - 1)/p ⇒ <b>tan θ = (p² - 1)/(2p)</b>.</div><div class='step-line'>Divide tan θ by sec θ: sin θ = tan θ / sec θ = <b>(p² - 1) / (p² + 1)</b>.</div><span class='ans-box'>Hence proved: sin θ = (p² - 1)/(p² + 1)</span>",
        teacherNote: "One of the prettiest identities in Class 10 Maths! Remember: <b>sec θ - tan θ = 1/p</b> is ALWAYS the reciprocal of sec θ + tan θ = p.",
        practice: { q: "Also write cos θ in terms of p.", ans: "1 / sec θ = <b>2p / (p² + 1)</b>." },
        steps: [{ badge: "Reciprocal Pair", html: "sec θ - tan θ = 1/p" }, { badge: "tan / sec", html: "<b>(p² - 1)/(p² + 1) ✓</b>" }]
      },
      {
        id: "c8_q39", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q39. Prove that: 1 / (cosec θ - cot θ) - 1 / sin θ = 1 / sin θ - 1 / (cosec θ + cot θ).",
        ans: "<div class='step-line'>Recall: 1/(cosec θ - cot θ) = <b>cosec θ + cot θ</b>, and 1/(cosec θ + cot θ) = <b>cosec θ - cot θ</b>!</div><div class='step-line'>LHS = (cosec θ + cot θ) - cosec θ = <b>cot θ</b>.<br>RHS = cosec θ - (cosec θ - cot θ) = <b>cot θ</b>.</div><div class='step-line'>Since LHS = RHS = cot θ, proved!</div><span class='ans-box'>Hence proved (both = cot θ)</span>",
        teacherNote: "Rationalising using cosec²θ - cot²θ = 1 turns a scary fraction identity into a 2-line gem!",
        practice: { q: "What is 1/(sec θ - tan θ) equal to?", ans: "<b>sec θ + tan θ</b>." },
        steps: [{ badge: "Rationalise", html: "LHS = cot θ; RHS = cot θ ✓" }]
      },
      {
        id: "c8_q40", part: "PART D – 4 MARK IDENTITY PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q40. Prove that: sin⁶θ + cos⁶θ = 1 - 3 sin²θ cos²θ (and also sin⁴θ + cos⁴θ = 1 - 2 sin²θ cos²θ).",
        ans: "<div class='step-line'><b>Part 1:</b> (sin²θ + cos²θ)² = 1 ⇒ sin⁴θ + cos⁴θ + 2 sin²θ cos²θ = 1 ⇒ <b>sin⁴θ + cos⁴θ = 1 - 2 sin²θ cos²θ</b>.</div><div class='step-line'><b>Part 2:</b> Use a³ + b³ = (a + b)³ - 3ab(a + b) with a = sin²θ, b = cos²θ:<br>sin⁶θ + cos⁶θ = (sin²θ + cos²θ)³ - 3 sin²θ cos²θ(sin²θ + cos²θ) = 1³ - 3 sin²θ cos²θ(1) = <b>1 - 3 sin²θ cos²θ</b>.</div><span class='ans-box'>Both identities proved</span>",
        teacherNote: "Save these two identities for MCQs too — plug θ = 45° to double-check: (1/8 + 1/8) = 1/4, and 1 - 3(1/4) = 1/4 ✓!",
        practice: { q: "Find sin⁶θ + cos⁶θ + 3 sin²θ cos²θ.", ans: "<b>1</b> (always, for any θ!)." },
        steps: [{ badge: "Use a³+b³", html: "1³ - 3ab(1)" }, { badge: "Result", html: "<b>1 - 3 sin²θ cos²θ ✓</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c8_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. If sin θ + sin²θ = 1, prove that cos²θ + cos⁴θ = 1.",
        ans: "<div class='step-line'>Rearrange the given equation: <b>sin θ = 1 - sin²θ = cos²θ</b>!</div><div class='step-line'>Square both sides: <b>sin²θ = cos⁴θ</b>.</div><div class='step-line'>Now cos²θ + cos⁴θ = sin θ + sin²θ = <b>1</b> (given)!</div><span class='ans-box'>Hence proved: cos²θ + cos⁴θ = 1</span>",
        teacherNote: "Three lines of pure brilliance! Classic CBSE Olympiad/HOTS favourite.",
        practice: { q: "If cos θ + cos²θ = 1, find sin²θ + sin⁴θ.", ans: "<b>1</b> (exact mirror image!)." },
        steps: [{ badge: "Rearrange", html: "sin θ = cos²θ" }, { badge: "Square & Sub", html: "sin θ + sin²θ = <b>1 ✓</b>" }]
      },
      {
        id: "c8_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. If tan θ + sin θ = m and tan θ - sin θ = n, show that m² - n² = 4√(mn).",
        ans: "<div class='step-line'>LHS: m² - n² = (m + n)(m - n) = (2 tan θ)(2 sin θ) = <b>4 tan θ sin θ</b>.</div><div class='step-line'>RHS: mn = tan²θ - sin²θ = sin²θ/cos²θ - sin²θ = sin²θ(1 - cos²θ)/cos²θ = tan²θ sin²θ.<br>So 4√(mn) = 4√(tan²θ sin²θ) = <b>4 tan θ sin θ</b> (for acute θ).</div><span class='ans-box'>Hence proved: m² - n² = 4√(mn)</span>",
        teacherNote: "Factoring tan²θ - sin²θ → tan²θ sin²θ is the secret key — pull out sin²θ and watch 1 - cos²θ become sin²θ!",
        practice: { q: "Also verify (cot θ + cos θ)² - (cot θ - cos θ)² = 4 cot θ cos θ.", ans: "4ab identity ⇒ <b>4 cot θ cos θ ✓</b>." },
        steps: [{ badge: "LHS = 4ab", html: "4 tan θ sin θ" }, { badge: "mn = tan²sin²", html: "4√(mn) = 4 tan θ sin θ ✓" }]
      },
      {
        id: "c8_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q43. If x = r sin A cos C, y = r sin A sin C, and z = r cos A, prove that x² + y² + z² = r².",
        ans: "<div class='step-line'>x² + y² = r² sin²A cos²C + r² sin²A sin²C = r² sin²A(cos²C + sin²C) = <b>r² sin²A</b>.</div><div class='step-line'>Add z² = r² cos²A:<br>x² + y² + z² = r² sin²A + r² cos²A = r²(sin²A + cos²A) = <b>r²</b>.</div><span class='ans-box'>Hence proved: x² + y² + z² = r²</span>",
        teacherNote: "You just proved spherical coordinates in 3D space using only Class 10 Identity 1 twice!",
        practice: { q: "What is x² + y² + z² if r = 5, A = 30°, C = 60°?", ans: "5² = <b>25</b> (independent of A and C!)." },
        steps: [{ badge: "Group x²+y²", html: "r² sin²A" }, { badge: "Add z²", html: "r²(sin²A+cos²A) = <b>r² ✓</b>" }]
      },
      {
        id: "c8_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If 2 sin²θ - cos²θ = 2 (0° ≤ θ ≤ 90°), find the value of θ.",
        ans: "<div class='step-line'>Replace cos²θ = 1 - sin²θ:<br>2 sin²θ - (1 - sin²θ) = 2 ⇒ 3 sin²θ - 1 = 2 ⇒ 3 sin²θ = 3 ⇒ sin²θ = 1.</div><div class='step-line'>For 0° ≤ θ ≤ 90°: sin θ = 1 ⇒ <b>θ = 90°</b>.</div><span class='ans-box'>θ = 90°</span>",
        teacherNote: "Watch the bracket around -(1 - sin²θ) = -1 + sin²θ! Check: 2(1) - 0 = 2 ✓.",
        practice: { q: "Solve 3 tan²θ - 1 = 0 for acute θ.", ans: "tan θ = 1/√3 ⇒ <b>θ = 30°</b>." },
        steps: [{ badge: "Replace cos²", html: "3 sin²θ = 3 ⇒ sin θ = 1" }, { badge: "Angle", html: "<b>θ = 90°</b>" }]
      },
      {
        id: "c8_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> The value of sin θ increases as θ increases from 0° to 90°.<br><b>Reason (R):</b> sin 0° = 0, sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1.",
        ans: "<div class='step-line'>0 &lt; 0.5 &lt; 0.707 &lt; 0.866 &lt; 1 — strictly increasing! A is <b>TRUE</b>.<br>All five values in R are exact and confirm the increase — R is <b>TRUE</b> and correctly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Meanwhile, <b>cos θ DECREASES</b> from 1 down to 0 as θ increases from 0° to 90°!",
        practice: { q: "Does cos θ increase or decrease from 0° to 90°?", ans: "<b>Decreases</b> (from 1 down to 0)." },
        steps: [{ badge: "Check Values", html: "0 → 0.5 → 0.71 → 0.87 → 1 ✓" }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c8_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. <b>(a)</b> In right-angled △ABC (∠B = 90°) with acute angle ∠A = θ, derive all three fundamental Pythagorean trigonometric identities from AB² + BC² = AC²:<br>(i) sin²θ + cos²θ = 1 &nbsp; (ii) 1 + tan²θ = sec²θ &nbsp; (iii) 1 + cot²θ = cosec²θ.<br><b>(b)</b> Using these identities, prove that:<br><b>(sin θ + cos θ)(tan θ + cot θ) = sec θ + cosec θ</b> (for acute θ).",
        ans: "<div class='step-line'><b>(a) Derivation of the Three Pythagorean Identities:</b><br>For ∠A = θ: Opposite (P) = BC, Adjacent (B) = AB, Hypotenuse (H) = AC.<br>By Pythagoras' relation: <b>AB² + BC² = AC²</b> ... (*).</div><div class='step-line'><b>(i) Divide (*) by AC² (≠ 0):</b><br>(AB/AC)² + (BC/AC)² = (AC/AC)² ⇒ cos²θ + sin²θ = 1 ⇒ <b>sin²θ + cos²θ = 1</b>.</div><div class='step-line'><b>(ii) Divide (*) by AB² (≠ 0):</b><br>(AB/AB)² + (BC/AB)² = (AC/AB)² ⇒ <b>1 + tan²θ = sec²θ</b>.</div><div class='step-line'><b>(iii) Divide (*) by BC² (≠ 0):</b><br>(AB/BC)² + (BC/BC)² = (AC/BC)² ⇒ cot²θ + 1 = cosec²θ ⇒ <b>1 + cot²θ = cosec²θ</b>.</div><div class='step-line'><b>(b) Identity Proof:</b><br>LHS = (sin θ + cos θ)(tan θ + cot θ)<br>= (sin θ + cos θ)(sin θ/cos θ + cos θ/sin θ)<br>= (sin θ + cos θ) · [(sin²θ + cos²θ) / (sin θ cos θ)]<br>= (sin θ + cos θ) · [1 / (sin θ cos θ)] &nbsp; <i>[since sin²θ + cos²θ = 1]</i><br>= sin θ/(sin θ cos θ) + cos θ/(sin θ cos θ) = 1/cos θ + 1/sin θ = <b>sec θ + cosec θ = RHS</b>.<br><i>Check at θ = 30°:</i> LHS = (1/2 + √3/2)(4/√3) = 2/√3 + 2; RHS = sec 30° + cosec 30° = 2/√3 + 2 ✓.</div><span class='ans-box'>All 3 identities derived &amp; LHS = RHS proved ✓</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 272' role='img' aria-label='Right-angled triangle ABC showing angle theta, Opposite, Adjacent, Hypotenuse, SOH-CAH-TOA and three Pythagorean identities' style='width:100%;max-width:460px;height:auto;display:block;margin:0 auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;'><polygon points='46,214 232,214 232,68' fill='#eff6ff' fill-opacity='0.6' stroke='#0f172a' stroke-width='2.6' stroke-linejoin='round'/><polyline points='216,214 216,198 232,198' fill='none' stroke='#0f172a' stroke-width='2'/><path d='M 86,214 A 40,40 0 0,0 77.5,189.3' fill='none' stroke='#b91c1c' stroke-width='2.2'/><text x='92' y='204' font-family='sans-serif' font-size='14' font-weight='700' fill='#b91c1c'>θ</text><text x='36' y='224' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='700' fill='#0f172a'>A</text><text x='244' y='224' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='700' fill='#0f172a'>B</text><text x='236' y='57' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='700' fill='#0f172a'>C</text><text x='139' y='236' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0284c7'>Adjacent (Base, B)</text><text x='246' y='136' text-anchor='start' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#b91c1c'>Opp.</text><text x='246' y='152' text-anchor='start' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#b91c1c'>(P)</text><text x='118' y='125' text-anchor='middle' transform='rotate(-38 118 125)' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>Hypotenuse (H)</text><rect x='288' y='34' width='158' height='92' rx='8' fill='#ffffff' stroke='#0284c7' stroke-width='1.6'/><text x='367' y='54' text-anchor='middle' font-family='sans-serif' font-size='11.5' font-weight='800' fill='#0369a1'>SOH – CAH – TOA</text><text x='367' y='74' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>sin θ = P / H</text><text x='367' y='94' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>cos θ = B / H</text><text x='367' y='114' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>tan θ = P / B</text><rect x='288' y='140' width='158' height='84' rx='8' fill='#fef2f2' stroke='#dc2626' stroke-width='1.6'/><text x='367' y='159' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='800' fill='#991b1b'>3 Pythagorean Identities</text><text x='367' y='178' text-anchor='middle' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#0f172a'>sin²θ + cos²θ = 1</text><text x='367' y='196' text-anchor='middle' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#0f172a'>1 + tan²θ = sec²θ</text><text x='367' y='214' text-anchor='middle' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#0f172a'>1 + cot²θ = cosec²θ</text><text x='230' y='258' text-anchor='middle' font-family='sans-serif' font-size='11.5' font-weight='600' fill='#475569'>Divide B² + P² = H² by H², B², and P² to derive all three identities!</text></svg><div class='diagram-cap'>Fig 8.1: Right-angled △ABC (∠B = 90°) with reference angle θ at A, SOH-CAH-TOA ratios, and the three fundamental identities (2026–27 syllabus).</div></div>",
        teacherNote: "<b>One Equation, Three Identities!</b> Remember: divide B² + P² = H² by <b>H²</b> → sin/cos, by <b>B²</b> → tan/sec, by <b>P²</b> → cot/cosec. And in part (b), converting tan &amp; cot to sin/cos collapses everything in 3 clean lines!",
        practice: {
          q: "Prove that (sin θ - cos θ)(tan θ + cot θ) = sec θ - cosec θ (for acute θ, sin θ ≠ 0, cos θ ≠ 0).",
          ans: "LHS = (sin θ - cos θ)[(sin²θ + cos²θ)/(sin θ cos θ)] = (sin θ - cos θ)/(sin θ cos θ) = 1/cos θ - 1/sin θ = <b>sec θ - cosec θ = RHS ✓</b>."
        },
        steps: [
          {
            badge: "Part (a)(i): Divide by H² (AC²)",
            html: "<div class='bb-factor-box'>AB² + BC² = AC² &nbsp;÷ AC²<br>(AB/AC)² + (BC/AC)² = 1<br>⇒ <span class='bb-ans-pill'>sin²θ + cos²θ = 1</span></div>",
            note: "Label sides relative to ∠A = θ first: BC is Opposite (P), AB is Adjacent (B), AC is Hypotenuse (H). Dividing by AC² immediately yields Identity 1!",
            speech: "Start with triangle A B C right-angled at B, so A B squared plus B C squared equals A C squared. Divide every term by A C squared. A B over A C is cosine theta, and B C over A C is sine theta. So sine squared theta plus cosine squared theta equals 1."
          },
          {
            badge: "Part (a)(ii)–(iii): Divide by B² & P²",
            html: "<div class='bb-factor-box'>÷ AB²: 1 + (BC/AB)² = (AC/AB)² ⇒ <span class='bb-sub-ans'>1 + tan²θ = sec²θ</span><br>÷ BC²: (AB/BC)² + 1 = (AC/BC)² ⇒ <span class='bb-sub-ans'>1 + cot²θ = cosec²θ</span></div>",
            note: "Dividing the same equation by base squared gives tan/sec, and dividing by perpendicular squared gives cot/cosec. One relation produces all three identities!",
            speech: "Now divide the exact same equation by A B squared to get 1 plus tan squared theta equals sec squared theta. Finally, divide by B C squared to get 1 plus cot squared theta equals cosec squared theta."
          },
          {
            badge: "Part (b): Convert tan & cot to sin/cos",
            html: "<div class='bb-factor-box'>LHS = (sin θ + cos θ)(sin θ/cos θ + cos θ/sin θ)<br>= (sin θ + cos θ) · [(sin²θ + cos²θ) / (sin θ cos θ)]<br>= (sin θ + cos θ) / (sin θ cos θ)</div>",
            note: "Combine the second bracket using LCM sin θ cos θ, then replace sin²θ + cos²θ by 1 using Identity 1!",
            speech: "In part B, convert tan theta to sine over cosine and cot theta to cosine over sine. Taking the L C M gives sine squared plus cosine squared over sine times cosine, which simplifies directly to 1 over sine theta cosine theta."
          },
          {
            badge: "Split Fraction & Verify",
            html: "<div class='bb-factor-box'>= sin θ / (sin θ cos θ) + cos θ / (sin θ cos θ)<br>= 1 / cos θ + 1 / sin θ = <span class='bb-ans-pill'>sec θ + cosec θ = RHS ✓</span></div>",
            note: "Splitting the fraction cancels sin θ in the first term and cos θ in the second. Quick test at θ = 30°: both sides equal 2/√3 + 2!",
            speech: "Split the single fraction into two terms. Sine cancels in the first term leaving 1 over cosine, which is sec theta. Cosine cancels in the second leaving 1 over sine, which is cosec theta. Hence proved."
          }
        ]
      },
      {
        id: "c8_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. <b>(a)</b> Evaluate the exact value of:<br><b>(4 cos²60° + 3 sec²30° - 2 tan²45° + sin²45°) / (sin²60° + cos²60°)</b><br><b>(b)</b> If sin(A + 2B) = √3/2 and cos(A + 4B) = 0, where A and B are acute angles with A + 4B ≤ 90°, find A and B.<br><b>(c)</b> Using the values found in (b), verify that sin(A + 2B) = sin A cos 2B + cos A sin 2B.",
        ans: "<div class='step-line'><b>(a) Exact Evaluation:</b><br>Denominator = sin²60° + cos²60° = <b>1</b> (Identity 1).<br>Numerator:<br>• 4 cos²60° = 4 × (1/2)² = 4 × 1/4 = <b>1</b><br>• 3 sec²30° = 3 × (2/√3)² = 3 × 4/3 = <b>4</b><br>• -2 tan²45° = -2 × 1² = <b>-2</b><br>• +sin²45° = (1/√2)² = <b>1/2</b><br>Total = (1 + 4 - 2 + 1/2) / 1 = 3 + 1/2 = <b>7/2</b> (or <b>3.5</b>).</div><div class='step-line'><b>(b) Solve for A and B:</b><br>sin(A + 2B) = √3/2 = sin 60° ⇒ <b>A + 2B = 60°</b> ... (1)<br>cos(A + 4B) = 0 = cos 90° ⇒ <b>A + 4B = 90°</b> ... (2)<br>Subtract (1) from (2): 2B = 30° ⇒ <b>B = 15°</b>.<br>Put B = 15° in (1): A + 2(15°) = 60° ⇒ A + 30° = 60° ⇒ <b>A = 30°</b>.<br><i>Check:</i> A = 30° (acute), B = 15° (acute), A + 4B = 90° ≤ 90° ✓.</div><div class='step-line'><b>(c) Verification (A = 30°, 2B = 30°):</b><br>LHS = sin(30° + 30°) = sin 60° = <b>√3/2</b>.<br>RHS = sin 30° cos 30° + cos 30° sin 30° = (1/2)(√3/2) + (√3/2)(1/2) = √3/4 + √3/4 = (2√3)/4 = <b>√3/2</b>.<br>Hence <b>LHS = RHS = √3/2 ✓</b>.</div><span class='ans-box'>(a) 7/2 • (b) A = 30°, B = 15° • (c) Both = √3/2 ✓</span>",
        teacherNote: "<b>Watch sec 30° carefully!</b> cos 30° = √3/2, so sec 30° = 2/√3, and sec²30° = 4/3 (multiplying by 3 cancels the denominator cleanly to 4!). Spotting sin²60° + cos²60° = 1 deletes the denominator in one second.",
        practice: {
          q: "If cos(A - B) = √3/2 and sin(A + B) = 1 (0° &lt; A + B ≤ 90°, A &gt; B), find A and B, and evaluate tan²A - sin²B.",
          ans: "A - B = 30°, A + B = 90° ⇒ <b>A = 60°, B = 30°</b>. tan²60° - sin²30° = 3 - 1/4 = <b>11/4</b>."
        },
        steps: [
          {
            badge: "Part (a): Evaluate Every Term",
            html: "<div class='bb-factor-box'>4 cos²60° = 4(1/4) = <b>1</b><br>3 sec²30° = 3(4/3) = <b>4</b><br>−2 tan²45° = −2(1) = <b>−2</b><br>sin²45° = (1/√2)² = <b>1/2</b><br>Denominator = sin²60° + cos²60° = <b>1</b></div><div style='margin-top:6px;'>Sum = 1 + 4 − 2 + 1/2 = <span class='bb-ans-pill'>7/2 (3.5)</span></div>",
            note: "Compute each squared ratio separately before adding — avoids 90% of careless arithmetic slips!",
            speech: "In part A, notice the denominator sine squared 60 plus cosine squared 60 equals 1 immediately. In the numerator: four times one-fourth is 1, three times four-thirds is 4, minus two times 1 is minus 2, plus one-half. Adding gives 3 plus one-half, equal to 7 over 2."
          },
          {
            badge: "Part (b): Form Two Linear Equations",
            html: "<div class='bb-factor-box'>sin(A + 2B) = √3/2 = sin 60° ⇒ <b>A + 2B = 60°</b> ... (1)<br>cos(A + 4B) = 0 = cos 90° ⇒ <b>A + 4B = 90°</b> ... (2)</div>",
            note: "Recall cos 90° = 0 (NOT cos 0° = 1!) and sin 60° = √3/2.",
            speech: "In part B, sine of A plus 2 B equals root 3 over 2, which is sine 60 degrees, giving A plus 2 B equals 60. Cosine of A plus 4 B equals 0, which is cosine 90 degrees, giving A plus 4 B equals 90."
          },
          {
            badge: "Part (b): Eliminate A & Solve",
            html: "<div class='bb-factor-box'>(2) − (1): 2B = 30° ⇒ <b>B = 15°</b><br>Put in (1): A + 30° = 60° ⇒ <b>A = 30°</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>A = 30°, B = 15°</span></div>",
            note: "Always check the domain conditions: both A and B are acute, and A + 4B = 30° + 60° = 90° ≤ 90°!",
            speech: "Subtract equation one from equation two to cancel A. That leaves 2 B equals 30 degrees, so B equals 15 degrees. Substituting back gives A equals 30 degrees."
          },
          {
            badge: "Part (c): Verify Both Sides",
            html: "<div class='bb-factor-box'>LHS = sin(30° + 30°) = sin 60° = <b>√3/2</b><br>RHS = (1/2)(√3/2) + (√3/2)(1/2) = √3/4 + √3/4 = <b>√3/2</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>LHS = RHS = √3/2 ✓</span></div>",
            note: "Note that 2B = 30°, so both terms on the RHS equal √3/4 and combine cleanly to √3/2!",
            speech: "Finally, verify part C using A equals 30 degrees and 2 B equals 30 degrees. The left side is sine 60 degrees, which is root 3 over 2. The right side adds root 3 over 4 and root 3 over 4, also giving root 3 over 2. Verified."
          }
        ]
      },
      {
        id: "c8_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. <b>(a)</b> Prove the identity: <b>sin θ / (1 - cos θ) + tan θ / (1 + cos θ) = sec θ cosec θ + cot θ</b>.<br><b>(b)</b> If <b>cos θ + sin θ = √2 cos θ</b> (for acute θ), prove that <b>cos θ - sin θ = √2 sin θ</b>.",
        ans: "<div class='step-line'><b>(a) Proof:</b><br>LHS = sin θ / (1 - cos θ) + (sin θ / cos θ) / (1 + cos θ)<br>= sin θ / (1 - cos θ) + sin θ / [cos θ(1 + cos θ)].<br>Take LCM cos θ(1 - cos θ)(1 + cos θ) = cos θ(1 - cos²θ) = <b>cos θ sin²θ</b>:<br>= [sin θ cos θ(1 + cos θ) + sin θ(1 - cos θ)] / (cos θ sin²θ).<br>Factor &amp; cancel one <b>sin θ</b>:<br>= [cos θ + cos²θ + 1 - cos θ] / (sin θ cos θ) = <b>(1 + cos²θ) / (sin θ cos θ)</b>.<br>Split the fraction:<br>= 1 / (sin θ cos θ) + cos²θ / (sin θ cos θ) = <b>sec θ cosec θ + cot θ = RHS</b>.<br><i>Check at θ = 45°:</i> LHS = 1/(√2-1) + √2/(√2+1) = (√2+1) + (2-√2) = 3; RHS = (√2)(√2) + 1 = 3 ✓.</div><div class='step-line'><b>(b) Proof:</b><br>Given: cos θ + sin θ = √2 cos θ ... (1).<br>Square both sides: cos²θ + sin²θ + 2 sin θ cos θ = 2 cos²θ.<br>Rearrange: 2 sin θ cos θ = cos²θ - sin²θ.<br>Factor RHS using a² - b² = (a - b)(a + b):<br>2 sin θ cos θ = (cos θ - sin θ)(cos θ + sin θ).<br>Substitute (1) (cos θ + sin θ = √2 cos θ):<br>2 sin θ cos θ = (cos θ - sin θ)(√2 cos θ).<br>Divide both sides by √2 cos θ (since cos θ ≠ 0 for acute θ):<br>cos θ - sin θ = (2 / √2) sin θ = <b>√2 sin θ</b>. <i>Hence proved.</i></div><span class='ans-box'>Both identities proved ✓</span>",
        teacherNote: "<b>Two Classic Standard 041 5-Markers!</b> In part (a), replacing (1 - cos θ)(1 + cos θ) = sin²θ cancels sin θ instantly and collapses the whole expression to (1 + cos²θ)/(sin θ cos θ). In part (b), factoring cos²θ - sin²θ avoids messy radical manipulation!",
        practice: {
          q: "If sec θ = x + 1/(4x) (x &gt; 0), prove that sec θ + tan θ = 2x or 1/(2x).",
          ans: "tan²θ = sec²θ - 1 = (x + 1/(4x))² - 1 = (x - 1/(4x))² ⇒ tan θ = ±(x - 1/(4x)). Adding to sec θ gives <b>2x</b> or <b>1/(2x)</b> ✓."
        },
        steps: [
          {
            badge: "Part (a): Rewrite tan θ & Take LCM",
            html: "<div class='bb-factor-box'>LHS = sin θ/(1−cos θ) + sin θ/[cos θ(1+cos θ)]<br>LCM = cos θ(1−cos²θ) = <b>cos θ sin²θ</b><br>Num = sin θ[cos θ(1+cos θ) + (1−cos θ)]</div>",
            note: "Convert tan θ to sin θ/cos θ first, and recognise (1 − cos θ)(1 + cos θ) = 1 − cos²θ = sin²θ!",
            speech: "In part A, rewrite tan theta as sine over cosine. The common denominator becomes cosine times 1 minus cosine squared, which equals cosine times sine squared."
          },
          {
            badge: "Part (a): Cancel & Split Fraction",
            html: "<div class='bb-factor-box'>Cancel sin θ: (cos θ + cos²θ + 1 − cos θ) / (sin θ cos θ)<br>= (1 + cos²θ) / (sin θ cos θ)<br>= 1/(sin θ cos θ) + cos θ/sin θ</div><div style='margin-top:6px;'><span class='bb-ans-pill'>sec θ cosec θ + cot θ = RHS ✓</span></div>",
            note: "+cos θ and −cos θ cancel cleanly! Split (1 + cos²θ)/(sin θ cos θ) to hit the exact RHS.",
            speech: "Cancel one sine theta from top and bottom. Inside the numerator, plus cosine and minus cosine cancel, leaving 1 plus cosine squared over sine times cosine. Split the fraction to obtain sec theta cosec theta plus cot theta. Hence proved."
          },
          {
            badge: "Part (b): Square & Factor a² − b²",
            html: "<div class='bb-factor-box'>(cos θ + sin θ)² = 2 cos²θ<br>⇒ cos²θ + sin²θ + 2 sin θ cos θ = 2 cos²θ<br>⇒ 2 sin θ cos θ = cos²θ − sin²θ<br>= <b>(cos θ − sin θ)(cos θ + sin θ)</b></div>",
            note: "Move cos²θ and sin²θ to the right-hand side so you create the exact difference of squares cos²θ − sin²θ!",
            speech: "For part B, square both sides of the given equation. Moving the squared terms to the right leaves 2 sine theta cosine theta equal to cosine squared minus sine squared. Factor that as cosine minus sine times cosine plus sine."
          },
          {
            badge: "Part (b): Substitute & Simplify",
            html: "<div class='bb-factor-box'>Replace (cos θ + sin θ) by <b>√2 cos θ</b>:<br>2 sin θ cos θ = (cos θ − sin θ)(√2 cos θ)<br>÷ (√2 cos θ): cos θ − sin θ = (2/√2) sin θ</div><div style='margin-top:6px;'><span class='bb-ans-pill'>cos θ − sin θ = √2 sin θ ✓</span></div>",
            note: "Since 2 = √2 × √2, dividing 2 by √2 gives √2 cleanly!",
            speech: "Substitute cosine plus sine with root 2 cosine. Divide both sides by root 2 cosine. Since 2 divided by root 2 equals root 2, we get cosine minus sine equals root 2 sine theta. Hence proved."
          }
        ]
      }
    ],
    mcqs: [
      { q: "9 sec²A - 9 tan²A =", options: ["1", "9", "8", "0"], ans: 1, exp: "9(sec²A - tan²A) = 9." },
      { q: "(2 tan 30°) / (1 + tan²30°) =", options: ["sin 60°", "cos 60°", "tan 60°", "sin 30°"], ans: 0, exp: "√3/2 = sin 60°." },
      { q: "(1 - tan²45°) / (1 + tan²45°) =", options: ["tan 90°", "1", "sin 45°", "0"], ans: 3, exp: "0/2 = 0." },
      { q: "sin 2A = 2 sin A is true when A =", options: ["0°", "30°", "45°", "60°"], ans: 0, exp: "sin 0 = 2 sin 0 = 0." },
      { q: "(2 tan 30°) / (1 - tan²30°) =", options: ["cos 60°", "sin 60°", "tan 60°", "sin 30°"], ans: 2, exp: "√3 = tan 60°." },
      { q: "(sec A + tan A)(1 - sin A) =", options: ["sec A", "sin A", "cosec A", "cos A"], ans: 3, exp: "cos²A/cos A = cos A." },
      { q: "(1 + tan²A) / (1 + cot²A) =", options: ["sec²A", "-1", "cot²A", "tan²A"], ans: 3, exp: "sec²A/cosec²A = tan²A." },
      { q: "If sin A = 3/5, cos A =", options: ["3/4", "4/3", "4/5", "5/4"], ans: 2, exp: "3-4-5 triple." },
      { q: "If 15 cot A = 8, sin A =", options: ["8/17", "15/17", "17/15", "8/15"], ans: 1, exp: "8-15-17 triple." },
      { q: "For acute θ, sin θ = cos θ when θ =", options: ["0°", "30°", "45°", "60°"], ans: 2, exp: "Both equal 1/√2." },
      { q: "sin 60° cos 30° + sin 30° cos 60° =", options: ["0", "1/2", "1", "√3"], ans: 2, exp: "3/4 + 1/4 = 1." },
      { q: "If tan(A+B)=√3, tan(A-B)=1/√3, then (A, B) =", options: ["(30°,15°)", "(45°,15°)", "(60°,30°)", "(45°,30°)"], ans: 1, exp: "A+B=60, A-B=30." },
      { q: "If cot θ = 7/8, (1-sin²θ)/(1-cos²θ) =", options: ["49/64", "64/49", "7/8", "8/7"], ans: 0, exp: "cot²θ = 49/64." },
      { q: "If sin θ + sin²θ = 1, then cos²θ + cos⁴θ =", options: ["0", "1", "2", "-1"], ans: 1, exp: "sin θ = cos²θ." },
      { q: "If 2 sin²θ - cos²θ = 2 (0°≤θ≤90°), θ =", options: ["0°", "30°", "60°", "90°"], ans: 3, exp: "3 sin²θ = 3 ⇒ 90°." },
      { q: "Assertion (A): The value of tan 60° / cot 60° is 3. Reason (R): For any acute angle θ, tan θ · cot θ = 1, and tan 60° = √3.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "cot 60° = 1/tan 60° = 1/√3, so tan 60° / cot 60° = (√3)² = 3. Both true and R explains A." },
      { q: "Assertion (A): For an acute angle θ, there exists a value of θ such that cos θ = 5/4. Reason (R): In a right-angled triangle, the adjacent side (base) is always shorter than the hypotenuse, so cos θ ≤ 1.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "5/4 = 1.25 > 1, which is impossible for cos θ. Hence A is false and R is true." }
    ]
  }
]);
