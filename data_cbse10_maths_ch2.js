/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 2: Polynomials
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 2,
    id: "m10_ch2",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Polynomials",
    summary: "Complete 45-question mastery bank: Degree & types, graph x-intercepts, zeroes of quadratics, sum & product relations (α+β, αβ), forming polynomials, symmetric identities, and parabola Case Studies.",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Division Algorithm for Polynomials.",
    formulas: [
      { title: "Degree & Max Zeroes", expr: "Degree n polynomial has at most n real zeroes (= x-intercepts)" },
      { title: "Quadratic Standard Form", expr: "p(x) = ax² + bx + c, where a ≠ 0" },
      { title: "Sum of Zeroes (α, β)", expr: "α + β = -b / a" },
      { title: "Product of Zeroes (α, β)", expr: "αβ = c / a" },
      { title: "Form Quadratic from Zeroes", expr: "p(x) = k[x² - (α + β)x + αβ], where k ≠ 0" },
      { title: "Key Identities", expr: "α²+β² = (α+β)² - 2αβ • (α-β)² = (α+β)² - 4αβ • 1/α+1/β = (α+β)/(αβ)" }
    ],
    revisionTable: [
      { topic: "Number of zeroes", rule: "Count intersections/touches of y = p(x) with the x-axis" },
      { topic: "Parabola opening", rule: "a > 0 → opens UPWARD; a < 0 → opens DOWNWARD" },
      { topic: "Sum & Product", rule: "α + β = -b/a and αβ = c/a" },
      { topic: "Opposite-sign equal zeroes", rule: "α + (-α) = 0 ⇒ b = 0" },
      { topic: "Reciprocal zeroes", rule: "α · (1/α) = 1 ⇒ c = a" },
      { topic: "Build polynomial", rule: "x² - (Sum)x + (Product)" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Case Study / Long)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c2_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. What is the geometrical meaning of the zeroes of a polynomial y = p(x)?",
        ans: "<div class='step-line'>The zeroes of p(x) are the <b>x-coordinates</b> of the points where the graph of y = p(x) intersects (or touches) the <b>x-axis</b>.</div><span class='ans-box'>x-intercepts of y = p(x)</span>",
        teacherNote: "Do NOT count y-axis intersections! Only where y = 0 (the x-axis) gives zeroes of p(x).",
        practice: { q: "If y = p(x) is a straight line parallel to the x-axis (y = 5), how many zeroes does it have?", ans: "<b>0 zeroes</b>." },
        steps: [{ badge: "Definition", html: "Points where y = 0 ⇒ x-intercepts." }]
      },
      {
        id: "c2_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. What is the degree of a linear, quadratic, and cubic polynomial?",
        ans: "<div class='step-line'><b>Linear:</b> degree 1 (max 1 zero)<br><b>Quadratic:</b> degree 2 (max 2 zeroes)<br><b>Cubic:</b> degree 3 (max 3 zeroes)</div><span class='ans-box'>Linear: 1 • Quadratic: 2 • Cubic: 3</span>",
        teacherNote: "The degree is the <b>highest exponent of the variable</b> with a non-zero coefficient. A non-zero constant like 7 has degree 0.",
        practice: { q: "State the degree of (x + 2)(x² - 3x + 1).", ans: "Highest term is x³ ⇒ degree = <b>3 (cubic)</b>." },
        steps: [{ badge: "Degrees", html: "1 = linear, 2 = quadratic, 3 = cubic." }]
      },
      {
        id: "c2_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Is x + 1/x a polynomial? Give a reason.",
        ans: "<div class='step-line'><b>No.</b> In x + x⁻¹, the exponent of x is <b>-1</b>, which is NOT a whole number.</div><span class='ans-box'>No — negative exponent</span>",
        teacherNote: "For a polynomial, every variable exponent MUST be a <b>whole number (0, 1, 2, 3…)</b> — never negative or fractional (like √x).",
        practice: { q: "Is √3 x² + 5x - 1 a polynomial?", ans: "<b>Yes!</b> √3 is only a coefficient; all exponents of x (2, 1, 0) are whole numbers." },
        steps: [{ badge: "Check Exponents", html: "1/x = x⁻¹ (exponent -1 is not a whole number)." }]
      },
      {
        id: "c2_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Write the sum and product of zeroes of p(x) = 3x² - 7x + 4.",
        ans: "<div class='step-line'>a = 3, b = -7, c = 4.<br>Sum = -b/a = -(-7)/3 = <b>7/3</b><br>Product = c/a = <b>4/3</b></div><span class='ans-box'>Sum = 7/3 • Product = 4/3</span>",
        teacherNote: "Double-negative alert: -(-7) = +7! Always write b inside brackets.",
        practice: { q: "Find sum and product of zeroes of 5x² + 10x - 3.", ans: "Sum = <b>-2</b>, Product = <b>-3/5</b>." },
        steps: [{ badge: "Sum & Product", html: "α + β = 7/3, αβ = 4/3" }]
      },
      {
        id: "c2_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. What is the shape of the graph of a quadratic polynomial y = ax² + bx + c (a ≠ 0)?",
        ans: "<div class='step-line'>A <b>parabola</b>. It opens <b>upwards</b> if a &gt; 0 and <b>downwards</b> if a &lt; 0.</div><span class='ans-box'>Parabola (up for a &gt; 0, down for a &lt; 0)</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 540 198' xmlns='http://www.w3.org/2000/svg'><rect x='2' y='2' width='536' height='194' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='270' y='19' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>Parabola Graphs of y = ax² + bx + c (a ≠ 0)</text><rect x='10' y='28' width='166' height='158' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='93' y='44' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#15803d' text-anchor='middle'>a &gt; 0 (Opens Up)</text><line x1='24' y1='115' x2='162' y2='115' stroke='#0f172a' stroke-width='1.4'/><line x1='93' y1='52' x2='93' y2='142' stroke='#0f172a' stroke-width='1.2' stroke-dasharray='3 2'/><text x='161' y='111' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a' text-anchor='end'>x</text><text x='98' y='60' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a'>y</text><path d='M 40 48 Q 93 210 146 48' fill='none' stroke='#2563eb' stroke-width='2.6' stroke-linecap='round'/><circle cx='71' cy='115' r='4.2' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><circle cx='115' cy='115' r='4.2' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><text x='93' y='158' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>2 real zeroes</text><text x='93' y='173' font-family='system-ui,sans-serif' font-size='9.5' fill='#475569' text-anchor='middle'>(cuts x-axis twice)</text><rect x='187' y='28' width='166' height='158' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='270' y='44' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0369a1' text-anchor='middle'>a &lt; 0 (Opens Down)</text><line x1='201' y1='108' x2='339' y2='108' stroke='#0f172a' stroke-width='1.4'/><line x1='270' y1='52' x2='270' y2='142' stroke='#0f172a' stroke-width='1.2' stroke-dasharray='3 2'/><text x='338' y='104' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a' text-anchor='end'>x</text><text x='275' y='60' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a'>y</text><path d='M 226 142 Q 270 74 314 142' fill='none' stroke='#d97706' stroke-width='2.6' stroke-linecap='round'/><circle cx='270' cy='108' r='4.2' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><text x='270' y='158' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>1 repeated zero</text><text x='270' y='173' font-family='system-ui,sans-serif' font-size='9.5' fill='#475569' text-anchor='middle'>(touches x-axis once)</text><rect x='364' y='28' width='166' height='158' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='447' y='44' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#b91c1c' text-anchor='middle'>a &lt; 0 (Opens Down)</text><line x1='378' y1='82' x2='516' y2='82' stroke='#0f172a' stroke-width='1.4'/><line x1='447' y1='52' x2='447' y2='142' stroke='#0f172a' stroke-width='1.2' stroke-dasharray='3 2'/><text x='515' y='78' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a' text-anchor='end'>x</text><text x='452' y='60' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#0f172a'>y</text><path d='M 402 142 Q 447 84 492 142' fill='none' stroke='#dc2626' stroke-width='2.6' stroke-linecap='round'/><text x='447' y='158' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>0 real zeroes</text><text x='447' y='173' font-family='system-ui,sans-serif' font-size='9.5' fill='#475569' text-anchor='middle'>(no x-intercept)</text></svg><div class='diagram-cap'>Sign of 'a' fixes opening direction; red dots mark real zeroes (x-intercepts). Note: a &lt; 0 can also have 2 zeroes (see Q31).</div></div>",
        teacherNote: "Easy memory trick: <b>a &gt; 0 is positive → smile 😊 (opens up)</b>; <b>a &lt; 0 is negative → frown ☹️ (opens down)</b>!",
        practice: { q: "Which way does y = -2x² + 5x - 1 open?", ans: "Since a = -2 &lt; 0, it opens <b>downwards</b>." },
        steps: [{ badge: "Shape", html: "Parabola; sign of 'a' controls direction." }]
      },
      {
        id: "c2_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Find the zero of the linear polynomial p(x) = 3x - 9.",
        ans: "<div class='step-line'>Set 3x - 9 = 0 ⇒ 3x = 9 ⇒ <b>x = 3</b>.</div><span class='ans-box'>x = 3</span>",
        teacherNote: "For any linear polynomial ax + b, the unique zero is always <b>-b / a</b>.",
        practice: { q: "Find the zero of p(x) = 2x + 7.", ans: "x = <b>-7/2</b>." },
        steps: [{ badge: "Set p(x) = 0", html: "3x = 9 ⇒ <b>x = 3</b>" }]
      },
      {
        id: "c2_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. If the zeroes of a quadratic polynomial are equal in magnitude but opposite in sign, what is the value of b?",
        ans: "<div class='step-line'>Zeroes are α and -α ⇒ Sum = α + (-α) = 0 ⇒ -b/a = 0 ⇒ <b>b = 0</b>.</div><span class='ans-box'>b = 0</span>",
        teacherNote: "Example: x² - 9 = 0 has zeroes +3 and -3, and indeed the x-term (b) is 0!",
        practice: { q: "For what k are the zeroes of x² + (k - 4)x - 9 equal and opposite?", ans: "k - 4 = 0 ⇒ <b>k = 4</b>." },
        steps: [{ badge: "Sum = 0", html: "-b/a = 0 ⇒ <b>b = 0</b>" }]
      },
      {
        id: "c2_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the product of zeroes of p(x) = x² - 16.",
        ans: "<div class='step-line'>a = 1, b = 0, c = -16 ⇒ Product = c/a = <b>-16</b>.</div><span class='ans-box'>Product = -16</span>",
        teacherNote: "Check by factoring: (x - 4)(x + 4) ⇒ zeroes 4 and -4 ⇒ 4 × (-4) = -16 ✓.",
        practice: { q: "Find the sum of zeroes of x² - 16.", ans: "b = 0 ⇒ Sum = <b>0</b>." },
        steps: [{ badge: "Formula", html: "c/a = -16/1 = <b>-16</b>" }]
      },
      {
        id: "c2_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. How many quadratic polynomials can have zeroes -2 and 5?",
        ans: "<div class='step-line'><b>Infinitely many</b>, given by k(x² - 3x - 10) for every non-zero real number k.</div><span class='ans-box'>Infinitely many</span>",
        teacherNote: "Another favourite MCQ trap! Students answer '1', forgetting you can multiply by any k (2, 3, -5, ½…) without changing the zeroes!",
        practice: { q: "Write two different quadratic polynomials having zeroes 1 and 2.", ans: "<b>x² - 3x + 2</b> and <b>2x² - 6x + 4</b> (any k ≠ 0 works)." },
        steps: [{ badge: "Scale Factor k", html: "p(x) = k(x² - 3x - 10) for any k ≠ 0." }]
      },
      {
        id: "c2_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. If one zero of p(x) = 2x² - 5x + k is 2, find k.",
        ans: "<div class='step-line'>p(2) = 0 ⇒ 2(2)² - 5(2) + k = 0 ⇒ 8 - 10 + k = 0 ⇒ <b>k = 2</b>.</div><span class='ans-box'>k = 2</span>",
        teacherNote: "Whenever a zero is given, simply <b>plug it in and set p(x) = 0</b>!",
        practice: { q: "If -1 is a zero of x² + kx - 4, find k.", ans: "1 - k - 4 = 0 ⇒ <b>k = -3</b>." },
        steps: [{ badge: "Plug x = 2", html: "8 - 10 + k = 0 ⇒ <b>k = 2</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c2_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Find a quadratic polynomial whose sum and product of zeroes are -3 and 2 respectively.",
        ans: "<div class='step-line'>p(x) = k[x² - (α + β)x + αβ] = k[x² - (-3)x + 2] = k(x² + 3x + 2).</div><span class='ans-box'>x² + 3x + 2 (for k = 1)</span>",
        teacherNote: "The minus sits in front of the <b>SUM</b>, so a negative sum becomes a positive x-term.",
        practice: { q: "Find a quadratic polynomial with sum = 4 and product = 1.", ans: "<b>x² - 4x + 1</b>." },
        steps: [{ badge: "Substitute", html: "x² - (-3)x + 2 = <b>x² + 3x + 2</b>" }]
      },
      {
        id: "c2_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Find a quadratic polynomial whose sum and product of zeroes are 1/4 and -1 respectively.",
        ans: "<div class='step-line'>p(x) = k[x² - (1/4)x - 1].<br>Taking k = 4 to clear fractions: <b>4x² - x - 4</b>.</div><span class='ans-box'>4x² - x - 4</span>",
        teacherNote: "Multiply through by the denominator (k = 4) to get neat integer coefficients — standard NCERT answer style!",
        practice: { q: "Find a quadratic polynomial with sum = √2 and product = 1/3.", ans: "k(x² - √2 x + 1/3) ⇒ taking k = 3: <b>3x² - 3√2 x + 1</b>." },
        steps: [{ badge: "Form", html: "k(x² - x/4 - 1)" }, { badge: "k = 4", html: "<b>4x² - x - 4</b>" }]
      },
      {
        id: "c2_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Find the zeroes of t² - 15 and verify the relation with coefficients.",
        ans: "<div class='step-line'>t² - 15 = (t - √15)(t + √15) ⇒ <b>t = √15, -√15</b>.</div><div class='step-line'>Sum = 0 = -b/a (-0/1) ✓; Product = -15 = c/a (-15/1) ✓.</div><span class='ans-box'>Zeroes: √15 and -√15</span>",
        teacherNote: "Missing t-term means b = 0. Use a² - b² immediately!",
        practice: { q: "Find the zeroes of x² - 11.", ans: "<b>√11 and -√11</b>." },
        steps: [{ badge: "Factor", html: "(t - √15)(t + √15)" }, { badge: "Verify", html: "Sum = 0 ✓, Product = -15 ✓" }]
      },
      {
        id: "c2_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Find the zeroes of 4u² + 8u and verify the relation with coefficients.",
        ans: "<div class='step-line'>4u² + 8u = 4u(u + 2) = 0 ⇒ <b>u = 0 or u = -2</b>.</div><div class='step-line'>a = 4, b = 8, c = 0.<br>Sum = 0 + (-2) = -2 = -8/4 ✓<br>Product = 0 × (-2) = 0 = 0/4 ✓</div><span class='ans-box'>Zeroes: 0 and -2</span>",
        teacherNote: "When the constant term c is missing (c = 0), <b>0 is always one of the zeroes</b>! Just factor out 4u.",
        practice: { q: "Find the zeroes of 6y² - 18y.", ans: "6y(y - 3) = 0 ⇒ <b>0 and 3</b>." },
        steps: [{ badge: "Common Factor", html: "4u(u + 2) = 0 ⇒ 0, -2" }, { badge: "Verify", html: "Sum = -2 = -8/4 ✓, Product = 0 ✓" }]
      },
      {
        id: "c2_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. If one zero of 3x² + 8x + k is the reciprocal of the other, find k.",
        ans: "<div class='step-line'>Product of zeroes = α × (1/α) = 1 = c/a = k/3 ⇒ <b>k = 3</b>.</div><span class='ans-box'>k = 3</span>",
        teacherNote: "Reciprocal zeroes shortcut: simply put <b>c = a</b>!",
        practice: { q: "If one zero of 5x² + 13x + m is the reciprocal of the other, find m.", ans: "m = <b>5</b>." },
        steps: [{ badge: "Set c = a", html: "k/3 = 1 ⇒ <b>k = 3</b>" }]
      },
      {
        id: "c2_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Find a quadratic polynomial whose zeroes are -4 and 7.",
        ans: "<div class='step-line'>Sum = -4 + 7 = 3; Product = (-4)(7) = -28.</div><div class='step-line'>p(x) = x² - 3x - 28.</div><span class='ans-box'>x² - 3x - 28</span>",
        teacherNote: "Careful! The question gives the <b>zeroes themselves</b> (-4 and 7), NOT their sum and product — compute Sum & Product first!",
        practice: { q: "Find a quadratic polynomial whose zeroes are -2 and -5.", ans: "Sum = -7, Prod = 10 ⇒ <b>x² + 7x + 10</b>." },
        steps: [{ badge: "Sum & Product", html: "S = 3, P = -28" }, { badge: "Polynomial", html: "<b>x² - 3x - 28</b>" }]
      },
      {
        id: "c2_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. If α, β are zeroes of x² - 4x + 1, find (1/α) + (1/β).",
        ans: "<div class='step-line'>α + β = 4, αβ = 1.<br>1/α + 1/β = (α + β)/(αβ) = 4/1 = <b>4</b>.</div><span class='ans-box'>4</span>",
        teacherNote: "Adding fractions gives (β + α)/(αβ) — never solve for messy irrational roots!",
        practice: { q: "For p(x) = 3x² - 6x + 4, find (1/α) + (1/β).", ans: "Sum = 2, Prod = 4/3 ⇒ 2 ÷ (4/3) = <b>3/2</b>." },
        steps: [{ badge: "Combine", html: "(α + β)/(αβ) = 4/1 = <b>4</b>" }]
      },
      {
        id: "c2_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. If the zeroes of x² + (a + 1)x + b are 2 and -3, find a and b.",
        ans: "<div class='step-line'>Sum: 2 + (-3) = -1 = -(a + 1) ⇒ a + 1 = 1 ⇒ <b>a = 0</b>.</div><div class='step-line'>Product: 2(-3) = -6 = b ⇒ <b>b = -6</b>.</div><span class='ans-box'>a = 0, b = -6</span>",
        teacherNote: "Check by plugging back: x² + x - 6 = (x + 3)(x - 2) ⇒ zeroes -3 and 2 ✓!",
        practice: { q: "If zeroes of x² + px + q are 3 and -4, find p and q.", ans: "p = -(3 - 4) = <b>1</b>; q = 3(-4) = <b>-12</b>." },
        steps: [{ badge: "Sum", html: "-(a + 1) = -1 ⇒ a = 0" }, { badge: "Product", html: "b = <b>-6</b>" }]
      },
      {
        id: "c2_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. Determine the signs of the zeroes of p(x) = x² + 99x + 127 without solving it.",
        ans: "<div class='step-line'>Product αβ = +127 &gt; 0 ⇒ both zeroes have the <b>same sign</b>.</div><div class='step-line'>Sum α + β = -99 &lt; 0 ⇒ both zeroes must be <b>negative</b>.</div><span class='ans-box'>Both zeroes are negative</span>",
        teacherNote: "Shortcut rule: all positive coefficients (+, +, +) ALWAYS yield <b>both negative</b> real zeroes (if real).",
        practice: { q: "What are the signs of the zeroes of x² - 8x + 15?", ans: "Product +15 &gt; 0, Sum +8 &gt; 0 ⇒ <b>both positive</b> (3 and 5)." },
        steps: [{ badge: "Product &gt; 0", html: "Same sign." }, { badge: "Sum &lt; 0", html: "<b>Both negative</b>." }]
      },
      {
        id: "c2_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. If α and β are zeroes of 2x² - 6x + 3, find α²β + αβ².",
        ans: "<div class='step-line'>α + β = 6/2 = 3; αβ = 3/2.</div><div class='step-line'>Factor out αβ: α²β + αβ² = αβ(α + β) = (3/2)(3) = <b>9/2</b>.</div><span class='ans-box'>9/2</span>",
        teacherNote: "Always look for common factors like αβ before expanding anything!",
        practice: { q: "For x² - 7x + 10, find α²β + αβ².", ans: "αβ(α + β) = 10 × 7 = <b>70</b>." },
        steps: [{ badge: "Factor αβ", html: "αβ(α + β)" }, { badge: "Compute", html: "(3/2) × 3 = <b>9/2</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c2_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Find the zeroes of x² + 7x + 10 and verify the relationship between zeroes and coefficients.",
        ans: "<div class='step-line'>x² + 5x + 2x + 10 = (x + 2)(x + 5) = 0 ⇒ <b>α = -2, β = -5</b>.</div><div class='step-line'>Sum = -2 - 5 = -7 = -b/a (-7/1) ✓<br>Product = (-2)(-5) = 10 = c/a (10/1) ✓</div><span class='ans-box'>Zeroes: -2 and -5</span>",
        teacherNote: "Flip signs when reading zeroes from factors: (x + 2) → x = -2.",
        practice: { q: "Find zeroes of x² - 2x - 8 and verify.", ans: "<b>4 and -2</b> (Sum 2 ✓, Product -8 ✓)." },
        steps: [{ badge: "Factor", html: "(x + 2)(x + 5) = 0" }, { badge: "Verify", html: "Sum = -7 ✓, Product = 10 ✓" }]
      },
      {
        id: "c2_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Find the zeroes of 6x² - 3 - 7x and verify the relation with coefficients.",
        ans: "<div class='step-line'>Rearrange first: <b>6x² - 7x - 3</b> (a=6, b=-7, c=-3).</div><div class='step-line'>6x² - 9x + 2x - 3 = (3x + 1)(2x - 3) = 0 ⇒ <b>-1/3 and 3/2</b>.</div><div class='step-line'>Sum = -1/3 + 3/2 = 7/6 = -(-7)/6 ✓; Product = -1/2 = -3/6 ✓.</div><span class='ans-box'>Zeroes: -1/3 and 3/2</span>",
        teacherNote: "Always put terms in descending power order before picking a, b, c!",
        practice: { q: "Find zeroes of 3x² - x - 4 and verify.", ans: "(3x - 4)(x + 1) = 0 ⇒ <b>4/3 and -1</b>." },
        steps: [{ badge: "Standard Form", html: "6x² - 7x - 3" }, { badge: "Factor", html: "(3x + 1)(2x - 3) = 0" }, { badge: "Verify", html: "Sum 7/6 ✓, Product -1/2 ✓" }]
      },
      {
        id: "c2_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. Find the zeroes of 4s² - 4s + 1 and verify the relation with coefficients.",
        ans: "<div class='step-line'>4s² - 4s + 1 = (2s - 1)² = 0 ⇒ <b>s = 1/2, 1/2</b> (equal zeroes).</div><div class='step-line'>Sum = 1/2 + 1/2 = 1 = -(-4)/4 ✓; Product = (1/2)(1/2) = 1/4 = 1/4 ✓.</div><span class='ans-box'>Zeroes: 1/2 and 1/2</span>",
        teacherNote: "Even when zeroes repeat, write <b>both</b> (1/2, 1/2) so Sum = 1 and Product = 1/4 verify cleanly!",
        practice: { q: "Find zeroes of 9x² - 6x + 1 and verify.", ans: "(3x - 1)² = 0 ⇒ <b>1/3, 1/3</b>." },
        steps: [{ badge: "Perfect Square", html: "(2s - 1)² = 0" }, { badge: "Verify", html: "Sum = 1 ✓, Product = 1/4 ✓" }]
      },
      {
        id: "c2_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q24. If α and β are zeroes of 2x² - 5x + 3, find α² + β².",
        ans: "<div class='step-line'>α + β = 5/2, αβ = 3/2.</div><div class='step-line'>α² + β² = (α + β)² - 2αβ = 25/4 - 3 = <b>13/4</b>.</div><span class='ans-box'>13/4</span>",
        teacherNote: "Write the identity first — it earns 1 mark immediately even before arithmetic!",
        practice: { q: "For x² - 6x + 5, find α² + β².", ans: "36 - 10 = <b>26</b>." },
        steps: [{ badge: "Identity", html: "(α + β)² - 2αβ" }, { badge: "Compute", html: "25/4 - 12/4 = <b>13/4</b>" }]
      },
      {
        id: "c2_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q25. If α and β are zeroes of x² - 5x + 6, form a quadratic polynomial whose zeroes are 2α and 2β.",
        ans: "<div class='step-line'>α + β = 5, αβ = 6.</div><div class='step-line'>New sum S = 2(α + β) = 10; New product P = 4αβ = 24.</div><div class='step-line'>p(x) = <b>x² - 10x + 24</b>.</div><span class='ans-box'>x² - 10x + 24</span>",
        teacherNote: "Check: old zeroes 2, 3 → new zeroes 4, 6 → (x - 4)(x - 6) = x² - 10x + 24 ✓!",
        practice: { q: "With same α, β of x² - 5x + 6, form polynomial with zeroes α + 2 and β + 2.", ans: "S = 9, P = 6 + 10 + 4 = 20 ⇒ <b>x² - 9x + 20</b>." },
        steps: [{ badge: "New S & P", html: "S = 10, P = 24" }, { badge: "Polynomial", html: "<b>x² - 10x + 24</b>" }]
      },
      {
        id: "c2_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q26. If one zero of (a² + 9)x² + 13x + 6a is the reciprocal of the other, find a.",
        ans: "<div class='step-line'>Product = 1 ⇒ c = a: 6a = a² + 9 ⇒ a² - 6a + 9 = 0 ⇒ (a - 3)² = 0 ⇒ <b>a = 3</b>.</div><span class='ans-box'>a = 3</span>",
        teacherNote: "Notice a² - 6a + 9 is the perfect square (a - 3)² — gives one unique value a = 3!",
        practice: { q: "If one zero of (k² + 4)x² + 13x + 4k is reciprocal of the other, find k.", ans: "(k - 2)² = 0 ⇒ <b>k = 2</b>." },
        steps: [{ badge: "Set c = a", html: "a² - 6a + 9 = 0" }, { badge: "Factor", html: "(a - 3)² = 0 ⇒ <b>a = 3</b>" }]
      },
      {
        id: "c2_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q27. If α and β are zeroes of x² - p(x + 1) - c, show that (α + 1)(β + 1) = 1 - c.",
        ans: "<div class='step-line'>Expand: x² - px - (p + c) ⇒ α + β = p, αβ = -p - c.</div><div class='step-line'>(α + 1)(β + 1) = αβ + (α + β) + 1 = (-p - c) + p + 1 = <b>1 - c</b>.</div><span class='ans-box'>Hence proved: 1 - c</span>",
        teacherNote: "Don't miss expanding -p(x + 1) = -px - p — the constant term c of standard form is <b>-(p + c)</b>!",
        practice: { q: "Find the value of (α + 1)(β + 1) for x² - 5x + 6.", ans: "αβ + α + β + 1 = 6 + 5 + 1 = <b>12</b>." },
        steps: [{ badge: "Expand", html: "x² - px - (p + c)" }, { badge: "Simplify", html: "-p - c + p + 1 = <b>1 - c</b> ✓" }]
      },
      {
        id: "c2_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q28. Find a quadratic polynomial whose zeroes are 3 + √2 and 3 - √2.",
        ans: "<div class='step-line'>Sum = (3 + √2) + (3 - √2) = <b>6</b>.<br>Product = (3 + √2)(3 - √2) = 9 - 2 = <b>7</b>.</div><div class='step-line'>p(x) = <b>x² - 6x + 7</b>.</div><span class='ans-box'>x² - 6x + 7</span>",
        teacherNote: "Conjugate roots always eliminate √2 cleanly using (a + b)(a - b) = a² - b²!",
        practice: { q: "Find a quadratic polynomial with zeroes 2 + √3 and 2 - √3.", ans: "Sum = 4, Prod = 4 - 3 = 1 ⇒ <b>x² - 4x + 1</b>." },
        steps: [{ badge: "Sum & Product", html: "S = 6, P = 7" }, { badge: "Form", html: "<b>x² - 6x + 7</b>" }]
      },
      {
        id: "c2_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q29. If one zero of p(x) = 4x² - 8kx + 8x - 9 is the negative of the other, find k and the zeroes.",
        ans: "<div class='step-line'>Group x-term: 4x² + (8 - 8k)x - 9.</div><div class='step-line'>Sum = 0 ⇒ 8 - 8k = 0 ⇒ <b>k = 1</b>.</div><div class='step-line'>Polynomial becomes 4x² - 9 = 0 ⇒ x² = 9/4 ⇒ <b>x = ±3/2</b>.</div><span class='ans-box'>k = 1 • Zeroes: 3/2 and -3/2</span>",
        teacherNote: "Group all x terms together first! 'Negative of the other' means sum = 0 ⇒ coefficient of x = 0.",
        practice: { q: "If zeroes of 9x² + (k - 2)x - 4 are equal and opposite, find k and zeroes.", ans: "k = <b>2</b>; zeroes = <b>±2/3</b>." },
        steps: [{ badge: "b = 0", html: "8 - 8k = 0 ⇒ k = 1" }, { badge: "Zeroes", html: "4x² - 9 = 0 ⇒ <b>±3/2</b>" }]
      },
      {
        id: "c2_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q30. Find the zeroes of p(x) = 2x² + (5/2)x - 3 and verify the relations.",
        ans: "<div class='step-line'>Clear fraction (multiply by 2): 4x² + 5x - 6 = 0 (same zeroes).</div><div class='step-line'>Factorise: 4x² + 8x - 3x - 6 = (x + 2)(4x - 3) = 0 ⇒ <b>-2 and 3/4</b>.</div><div class='step-line'>Sum = -2 + 3/4 = -5/4 = -(5/2)/2 ✓; Product = -3/2 = -3/2 ✓.</div><span class='ans-box'>Zeroes: -2 and 3/4</span>",
        teacherNote: "Multiplying by 2 keeps zeroes identical, making factorisation effortless!",
        practice: { q: "Find zeroes of x² - (7/2)x + 3.", ans: "2x² - 7x + 6 = (2x - 3)(x - 2) ⇒ <b>3/2 and 2</b>." },
        steps: [{ badge: "Clear Fraction", html: "4x² + 5x - 6 = (x+2)(4x-3)" }, { badge: "Verify", html: "Sum -5/4 ✓, Prod -3/2 ✓" }]
      },

      /* ==================== PART D – 4 MARK CASE STUDY / LONG (10) ==================== */
      {
        id: "c2_q31", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q31. A ball thrown upwards follows h(t) = -5t² + 20t (h in metres, t in seconds).<br>Find: (i) Landing time, (ii) Sum and product of zeroes, (iii) Height at t = 2 seconds.",
        ans: "<div class='step-line'><b>(i) Landing time:</b> At ground level, h(t) = 0 ⇒ -5t² + 20t = 0 ⇒ -5t(t - 4) = 0 ⇒ -5t = 0 or t - 4 = 0 ⇒ t = 0 (start) or <b>t = 4 s</b> (landing).</div><div class='step-line'><b>(ii) Sum &amp; product of zeroes:</b> Compare -5t² + 20t + 0 = 0 with at² + bt + c = 0 ⇒ a = -5, b = 20, c = 0.<br>Sum: α + β = -b/a = -20/(-5) = <b>4</b> • Product: αβ = c/a = 0/(-5) = <b>0</b>.</div><div class='step-line'><b>(iii) Height at t = 2 s:</b> h(2) = -5(2)² + 20(2) = -5(4) + 40 = -20 + 40 = <b>20 m</b> (maximum height!).</div><span class='ans-box'>(i) 4 s • (ii) Sum = 4, Product = 0 • (iii) 20 m</span>",
        visualHtml: "<div class='cs-stack-board'><div class='cs-stack-title'>Visual Understanding — Parabolic Path of the Ball: h(t) = -5t² + 20t</div><svg viewBox='0 0 360 210' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:440px;height:auto;display:block;margin:4px auto;background:#0f172a;border-radius:10px;font-family:system-ui,sans-serif;'><line x1='52' y1='170' x2='328' y2='170' stroke='#94a3b8' stroke-width='1.5'/><line x1='52' y1='170' x2='52' y2='22' stroke='#94a3b8' stroke-width='1.5'/><line x1='176' y1='50' x2='176' y2='170' stroke='#fbbf24' stroke-width='1.3' stroke-dasharray='4 3'/><line x1='52' y1='50' x2='176' y2='50' stroke='#34d399' stroke-width='1.3' stroke-dasharray='4 3'/><line x1='52' y1='80' x2='315' y2='80' stroke='#334155' stroke-width='0.8'/><line x1='52' y1='110' x2='315' y2='110' stroke='#334155' stroke-width='0.8'/><line x1='52' y1='140' x2='315' y2='140' stroke='#334155' stroke-width='0.8'/><path d='M 52 170 Q 176 -70 300 170' fill='none' stroke='#38bdf8' stroke-width='3' stroke-linecap='round'/><circle cx='52' cy='170' r='5.5' fill='#f59e0b' stroke='#fff' stroke-width='1.5'/><circle cx='176' cy='50' r='6' fill='#10b981' stroke='#fff' stroke-width='1.5'/><circle cx='300' cy='170' r='5.5' fill='#ef4444' stroke='#fff' stroke-width='1.5'/><text x='176' y='36' fill='#6ee7b7' font-size='11' font-weight='bold' text-anchor='middle'>Max Height (2 s, 20 m)</text><text x='52' y='198' fill='#fde68a' font-size='9.5' font-weight='bold' text-anchor='middle'>Start (0, 0)</text><text x='300' y='198' fill='#fca5a5' font-size='9.5' font-weight='bold' text-anchor='middle'>Landing (4, 0)</text><text x='52' y='184' fill='#cbd5e1' font-size='9.5' text-anchor='middle'>0</text><text x='114' y='184' fill='#cbd5e1' font-size='9.5' text-anchor='middle'>1</text><text x='176' y='184' fill='#fde68a' font-size='9.5' font-weight='bold' text-anchor='middle'>2 s</text><text x='238' y='184' fill='#cbd5e1' font-size='9.5' text-anchor='middle'>3</text><text x='300' y='184' fill='#cbd5e1' font-size='9.5' text-anchor='middle'>4 s</text><text x='44' y='173' fill='#cbd5e1' font-size='9.5' text-anchor='end'>0</text><text x='44' y='143' fill='#cbd5e1' font-size='9.5' text-anchor='end'>5</text><text x='44' y='113' fill='#cbd5e1' font-size='9.5' text-anchor='end'>10</text><text x='44' y='83' fill='#cbd5e1' font-size='9.5' text-anchor='end'>15</text><text x='44' y='53' fill='#6ee7b7' font-size='9.5' font-weight='bold' text-anchor='end'>20 m</text><text x='338' y='173' fill='#cbd5e1' font-size='9.5'>t</text><text x='44' y='26' fill='#cbd5e1' font-size='9.5' text-anchor='end'>h</text></svg><div class='cs-stack-foot'>Starts at ground (<b>0 s</b>) → Peak height <b>20 m</b> at <b>2 s</b> → Lands at ground (<b>4 s</b>)</div></div>",
        teacherNote: "<b>Important points to remember:</b><br>• For landing time, put height h(t) = 0.<br>• For sum of zeroes, use <b>-b / a</b>; for product of zeroes, use <b>c / a</b>.<br>• For height at a given time, substitute t in the original equation.<br>• The two zeroes are <b>0 and 4</b> (launch at 0 s, landing at 4 s), and the vertex (peak) occurs midway at (0 + 4)/2 = <b>2 s</b>!",
        practice: { q: "For h(t) = -t² + 6t, find landing time and max height.", ans: "-t(t - 6) = 0 ⇒ Landing = <b>6 s</b>; max height at t = 3 is h(3) = -9 + 18 = <b>9 m</b>." },
        steps: [
          {
            badge: "Find the landing time",
            html: "<div class='bb-factor-box'>Given: h(t) = -5t² + 20t<br>At landing, h(t) = 0<br>-5t² + 20t = 0<br>Take common factor -5t:<br><b>-5t(t - 4) = 0</b><br>Zero product property:<br>-5t = 0 &nbsp;or&nbsp; t - 4 = 0<br><b>t = 0</b> (start) &nbsp;or&nbsp; <b>t = 4</b> (landing)</div><div class='bb-final-row'><b>Answer (i):</b> <span class='bb-ans-pill'>4 seconds</span></div>",
            note: "Students, first let us understand what landing time means. When the ball returns to the ground, its height becomes zero, so we put h(t) = 0. Factoring gives t = 0 (starting time when thrown) and t = 4 (when the ball returns to the ground). Therefore, the landing time is 4 seconds.",
            speech: "Students, first let us understand what landing time means. When the ball returns to the ground, its height becomes zero. Therefore, we put h of t equal to zero. Minus 5 t squared plus 20 t equals 0. Take common factor minus 5 t, giving minus 5 t times t minus 4 equals 0. Using zero product property, minus 5 t equals 0 or t minus 4 equals 0. Students, we get two values, zero and four. Zero represents the starting time when the ball is thrown. Four represents the time when the ball returns to the ground. Therefore, the landing time is 4 seconds."
          },
          {
            badge: "Find the sum and product of zeroes",
            html: "<div class='bb-factor-box'>Standard form: ax² + bx + c = 0<br>Our equation: -5t² + 20t + 0 = 0<br>Comparing: <b>a = -5, b = 20, c = 0</b><br><br>Sum of zeroes: α + β = <span class='frac'><span class='num'>-b</span><span class='den'>a</span></span> = <span class='frac'><span class='num'>-20</span><span class='den'>-5</span></span> = <b>4</b><br>Product of zeroes: αβ = <span class='frac'><span class='num'>c</span><span class='den'>a</span></span> = <span class='frac'><span class='num'>0</span><span class='den'>-5</span></span> = <b>0</b></div><div class='bb-final-row'><b>Answer (ii):</b> <span class='bb-ans-pill'>Sum = 4</span> <span class='bb-ans-pill'>Product = 0</span></div>",
            note: "Students, remember the standard quadratic equation ax² + bx + c = 0. Comparing with -5t² + 20t + 0 = 0 gives a = -5, b = 20, and c = 0. So sum of zeroes = -b/a = -20/(-5) = 4, and product of zeroes = c/a = 0/(-5) = 0.",
            speech: "Students, now we need to find the sum and product of zeroes. First, remember the standard quadratic equation, a x squared plus b x plus c equals 0. Here, our equation is minus 5 t squared plus 20 t plus 0 equals 0. Comparing both equations, a equals minus 5, b equals 20, and c equals 0. Formula for sum of zeroes: alpha plus beta equals minus b by a, equals minus 20 by minus 5, equals 4. Formula for product of zeroes: alpha beta equals c by a, equals 0 by minus 5, equals 0. So students, the sum of zeroes is four, and the product of zeroes is zero."
          },
          {
            badge: "Find the height at t = 2 seconds",
            html: "<div class='bb-factor-box'>h(t) = -5t² + 20t<br>When t = 2:<br>h(2) = -5(2)² + 20(2)<br>= -5(4) + 40<br>= -20 + 40<br><b>h(2) = 20 m</b></div><div class='bb-final-row'><b>Answer (iii):</b> <span class='bb-ans-pill'>20 metres</span></div>",
            note: "Students, now simply substitute t = 2 in the given height formula h(t) = -5t² + 20t. Calculate the square first: -5(4) + 40 = -20 + 40 = 20 m. Therefore, after 2 seconds, the ball reaches a height of 20 metres.",
            speech: "Students, now the question asks us to find the height after two seconds. We already know the height formula. Simply substitute t equal to two in the given equation. h of 2 equals minus 5 times 2 squared plus 20 times 2. First calculate the square: minus 5 times 4 plus 40, equals minus 20 plus 40, equals 20 metres. Therefore, after two seconds, the ball reaches a height of twenty metres."
          },
          {
            badge: "Final answers – Exam presentation",
            html: "<div class='table-scroll'><table class='cbse-table' style='color:#0f172a;border-radius:8px;overflow:hidden;'><tr><th>Question</th><th>Answer</th></tr><tr><td>(i) Landing time</td><td><b>4 seconds</b></td></tr><tr><td>(ii) Sum of zeroes</td><td><b>4</b></td></tr><tr><td>(ii) Product of zeroes</td><td><b>0</b></td></tr><tr><td>(iii) Height at 2 seconds</td><td><b>20 m</b></td></tr></table></div>",
            note: "Present all final answers neatly in a summary box for full 4 marks in the CBSE Board Exam.",
            speech: "Final answers for exam presentation. Part 1, landing time: 4 seconds. Part 2, sum of zeroes: 4, and product of zeroes: 0. Part 3, height at 2 seconds: 20 metres."
          },
          {
            badge: "Visual understanding (Ball Trajectory)",
            html: "<div class='cs-stack-board dark-bb'><svg viewBox='0 0 360 210' xmlns='http://www.w3.org/2000/svg' style='width:100%;max-width:440px;height:auto;display:block;margin:2px auto;background:#0f172a;border-radius:10px;font-family:system-ui,sans-serif;'><line x1='52' y1='170' x2='328' y2='170' stroke='#94a3b8' stroke-width='1.5'/><line x1='52' y1='170' x2='52' y2='22' stroke='#94a3b8' stroke-width='1.5'/><line x1='176' y1='50' x2='176' y2='170' stroke='#fbbf24' stroke-width='1.3' stroke-dasharray='4 3'/><line x1='52' y1='50' x2='176' y2='50' stroke='#34d399' stroke-width='1.3' stroke-dasharray='4 3'/><line x1='52' y1='80' x2='315' y2='80' stroke='#334155' stroke-width='0.8'/><line x1='52' y1='110' x2='315' y2='110' stroke='#334155' stroke-width='0.8'/><line x1='52' y1='140' x2='315' y2='140' stroke='#334155' stroke-width='0.8'/><path d='M 52 170 Q 176 -70 300 170' fill='none' stroke='#38bdf8' stroke-width='3' stroke-linecap='round'/><circle cx='52' cy='170' r='5.5' fill='#f59e0b' stroke='#fff' stroke-width='1.5'/><circle cx='176' cy='50' r='6' fill='#10b981' stroke='#fff' stroke-width='1.5'/><circle cx='300' cy='170' r='5.5' fill='#ef4444' stroke='#fff' stroke-width='1.5'/><text x='176' y='36' fill='#6ee7b7' font-size='11' font-weight='bold' text-anchor='middle'>Max Height (2 s, 20 m)</text><text x='52' y='198' fill='#fde68a' font-size='9.5' font-weight='bold' text-anchor='middle'>Start (0, 0)</text><text x='300' y='198' fill='#fca5a5' font-size='9.5' font-weight='bold' text-anchor='middle'>Landing (4, 0)</text><text x='52' y='184' fill='#cbd5e1' font-size='9.5' text-anchor='middle'>0</text><text x='114' y='184' fill='#cbd5e1' font-size='9.5' text-anchor='middle'>1</text><text x='176' y='184' fill='#fde68a' font-size='9.5' font-weight='bold' text-anchor='middle'>2 s</text><text x='238' y='184' fill='#cbd5e1' font-size='9.5' text-anchor='middle'>3</text><text x='300' y='184' fill='#cbd5e1' font-size='9.5' text-anchor='middle'>4 s</text><text x='44' y='173' fill='#cbd5e1' font-size='9.5' text-anchor='end'>0</text><text x='44' y='143' fill='#cbd5e1' font-size='9.5' text-anchor='end'>5</text><text x='44' y='113' fill='#cbd5e1' font-size='9.5' text-anchor='end'>10</text><text x='44' y='83' fill='#cbd5e1' font-size='9.5' text-anchor='end'>15</text><text x='44' y='53' fill='#6ee7b7' font-size='9.5' font-weight='bold' text-anchor='end'>20 m</text><text x='338' y='173' fill='#cbd5e1' font-size='9.5'>t</text><text x='44' y='26' fill='#cbd5e1' font-size='9.5' text-anchor='end'>h</text></svg><div class='cs-stack-foot'>Starts at ground (<b>0 s</b>) • Reaches maximum height <b>20 m</b> at <b>2 s</b> • Returns to ground (<b>4 s</b>)</div></div>",
            note: "The parabola starts at ground level (0 s), peaks at maximum height 20 m (2 s), and lands back at ground level (4 s).",
            speech: "Look at the parabolic graph on the board. The ball starts at ground level at zero seconds. It reaches its maximum height of twenty metres at two seconds. Then it returns to ground level at four seconds."
          }
        ]
      },
      {
        id: "c2_q32", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Long)", level: "standard",
        q: "Q32. If α and β are zeroes of p(x) = x² - 5x + k such that α - β = 1, find k.",
        ans: "<div class='step-line'>Given α + β = 5 ... (1) and α - β = 1 ... (2).</div><div class='step-line'>Add (1) &amp; (2): 2α = 6 ⇒ <b>α = 3</b>. Subtract: 2β = 4 ⇒ <b>β = 2</b>.</div><div class='step-line'>k = αβ = 3 × 2 = <b>6</b>.</div><span class='ans-box'>k = 6</span>",
        teacherNote: "Classic 2-equation trick: pair <b>α + β = -b/a</b> with the given <b>α - β = 1</b> to get α and β in 10 seconds!",
        practice: { q: "If α, β are zeroes of x² - 7x + k and α - β = 3, find k.", ans: "α = 5, β = 2 ⇒ <b>k = 10</b>." },
        steps: [{ badge: "Solve α, β", html: "α = 3, β = 2" }, { badge: "Find k", html: "k = αβ = <b>6</b>" }]
      },
      {
        id: "c2_q33", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Long)", level: "standard",
        q: "Q33. If α and β are zeroes of 2x² + 5x + k such that α² + β² + αβ = 21/4, find k.",
        ans: "<div class='step-line'>α + β = -5/2, αβ = k/2.</div><div class='step-line'>Rewrite: α² + β² + αβ = (α + β)² - αβ = 21/4.</div><div class='step-line'>(-5/2)² - k/2 = 21/4 ⇒ 25/4 - 21/4 = k/2 ⇒ 1 = k/2 ⇒ <b>k = 2</b>.</div><span class='ans-box'>k = 2</span>",
        teacherNote: "Beauty of identities: α² + β² + αβ = (α² + 2αβ + β²) - αβ = <b>(α + β)² - αβ</b>!",
        practice: { q: "If α, β are zeroes of x² - 4x + k with α² + β² = 10, find k.", ans: "16 - 2k = 10 ⇒ <b>k = 3</b>." },
        steps: [{ badge: "Rewrite", html: "(α + β)² - αβ = 21/4" }, { badge: "Solve", html: "k/2 = 1 ⇒ <b>k = 2</b>" }]
      },
      {
        id: "c2_q34", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Long)", level: "standard",
        q: "Q34. If α and β are zeroes of p(x) = 3x² - 4x + 1, find a quadratic polynomial whose zeroes are α²/β and β²/α.",
        ans: "<div class='step-line'>α + β = 4/3, αβ = 1/3.</div><div class='step-line'>Product P = (α²/β)(β²/α) = αβ = <b>1/3</b>.<br>Sum S = (α³ + β³)/(αβ) = [(α+β)³ - 3αβ(α+β)]/(αβ) = [(64/27) - (4/3)]/(1/3) = (28/27) × 3 = <b>28/9</b>.</div><div class='step-line'>Polynomial = k(x² - 28x/9 + 1/3). For k = 9: <b>9x² - 28x + 3</b>.</div><span class='ans-box'>9x² - 28x + 3</span>",
        teacherNote: "Know the cubic identity <b>α³ + β³ = (α + β)³ - 3αβ(α + β)</b>! Check: actual zeroes are 1 and 1/3 → new zeroes 3 and 1/9 → 9(x - 3)(x - 1/9) = 9x² - 28x + 3 ✓.",
        practice: { q: "For x² - 3x + 2, find α³ + β³.", ans: "3³ - 3(2)(3) = 27 - 18 = <b>9</b>." },
        steps: [{ badge: "New Product", html: "P = αβ = 1/3" }, { badge: "New Sum", html: "S = 28/9" }, { badge: "Multiply by 9", html: "<b>9x² - 28x + 3</b>" }]
      },
      {
        id: "c2_q35", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Long)", level: "standard",
        q: "Q35. Find the zeroes of √3 x² + 10x + 7√3 and verify the relation with coefficients.",
        ans: "<div class='step-line'>Product = √3 × 7√3 = 21; split 10x as 7x + 3x.<br>√3 x² + 3x + 7x + 7√3 = √3 x(x + √3) + 7(x + √3) = (x + √3)(√3 x + 7).</div><div class='step-line'>Zeroes: <b>-√3</b> and <b>-7/√3</b>.<br>Sum = -10/√3 = -b/a ✓; Product = 7 = 7√3/√3 ✓.</div><span class='ans-box'>Zeroes: -√3 and -7/√3</span>",
        teacherNote: "Remember <b>3 = √3 × √3</b>! That lets you pull out √3 x cleanly.",
        practice: { q: "Factorise x² + 5√2 x + 12 and find its zeroes.", ans: "(x + 2√2)(x + 3√2) ⇒ <b>-2√2 and -3√2</b>." },
        steps: [{ badge: "Split Middle Term", html: "3x + 7x (product 21)" }, { badge: "Verify", html: "Sum -10/√3 ✓, Prod 7 ✓" }]
      },
      {
        id: "c2_q36", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Long)", level: "both",
        q: "Q36. Find the zeroes of x² - (√2 + 1)x + √2 and verify the relation with coefficients.",
        ans: "<div class='step-line'>Expand: x² - √2 x - x + √2 = x(x - √2) - 1(x - √2) = (x - 1)(x - √2).</div><div class='step-line'>Zeroes: <b>1 and √2</b>.<br>Sum = 1 + √2 = -b/a ✓; Product = √2 = c/a ✓.</div><span class='ans-box'>Zeroes: 1 and √2</span>",
        teacherNote: "The middle term is already pre-split inside the bracket — just open the bracket carefully with the minus sign!",
        practice: { q: "Find zeroes of x² - (√3 + 2)x + 2√3.", ans: "(x - √3)(x - 2) ⇒ <b>√3 and 2</b>." },
        steps: [{ badge: "Expand & Group", html: "(x - 1)(x - √2) = 0" }, { badge: "Verify", html: "Sum = 1 + √2 ✓, Prod = √2 ✓" }]
      },
      {
        id: "c2_q37", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q37. A parabolic arch of a bridge is given by p(x) = -x² + 2x + 8 (width along x-axis in m).<br>(i) Find the span (distance between x-intercepts).<br>(ii) Which direction does the arch open?",
        ans: "<div class='step-line'><b>(i)</b> -x² + 2x + 8 = 0 ⇒ x² - 2x - 8 = 0 ⇒ (x - 4)(x + 2) = 0 ⇒ x = -2, 4.<br>Span = 4 - (-2) = <b>6 m</b>.</div><div class='step-line'><b>(ii)</b> Since a = -1 &lt; 0, the arch opens <b>downwards</b> (like a bridge arch).</div><span class='ans-box'>Span = 6 m • Opens downward</span>",
        teacherNote: "Subtracting negative x-intercept carefully: 4 - (-2) = 4 + 2 = 6 m!",
        practice: { q: "Find the height of the arch at its centre x = 1 m.", ans: "p(1) = -1 + 2 + 8 = <b>9 m</b>." },
        steps: [{ badge: "Zeroes", html: "x = -2 and x = 4" }, { badge: "Span", html: "4 - (-2) = <b>6 m</b>" }]
      },
      {
        id: "c2_q38", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Long)", level: "standard",
        q: "Q38. If α and β are zeroes of f(x) = x² - 2x - 8, find α - β (assuming α &gt; β) using identities.",
        ans: "<div class='step-line'>α + β = 2, αβ = -8.<br>(α - β)² = (α + β)² - 4αβ = 2² - 4(-8) = 4 + 32 = 36.<br>Since α &gt; β, α - β = √36 = <b>6</b>.</div><span class='ans-box'>α - β = 6</span>",
        teacherNote: "Check directly: zeroes are 4 and -2, and 4 - (-2) = 6 ✓! Note the key identity (α - β)² = (α + β)² - 4αβ.",
        practice: { q: "Find |α - β| for x² - 7x + 12.", ans: "√(49 - 48) = <b>1</b>." },
        steps: [{ badge: "Identity", html: "(α - β)² = (α + β)² - 4αβ = 36" }, { badge: "Root", html: "<b>6</b>" }]
      },
      {
        id: "c2_q39", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Long)", level: "standard",
        q: "Q39. If one zero of p(x) = 3x² - 8x + 2k + 1 is seven times the other, find k and the zeroes.",
        ans: "<div class='step-line'>Let zeroes be α and 7α.<br>Sum = 8α = 8/3 ⇒ <b>α = 1/3</b>; other zero = <b>7/3</b>.</div><div class='step-line'>Product = 7α² = (2k + 1)/3 ⇒ 7/9 = (2k + 1)/3 ⇒ 7/3 = 2k + 1 ⇒ 2k = 4/3 ⇒ <b>k = 2/3</b>.</div><span class='ans-box'>k = 2/3 • Zeroes: 1/3, 7/3</span>",
        teacherNote: "Check: p(x) = 3x² - 8x + 7/3 → 9x² - 24x + 7 = (3x - 1)(3x - 7) ⇒ 1/3 and 7/3 ✓!",
        practice: { q: "If one zero of x² - 6x + k is twice the other, find k.", ans: "3α = 6 ⇒ α = 2, β = 4 ⇒ <b>k = 8</b>." },
        steps: [{ badge: "Sum", html: "8α = 8/3 ⇒ α = 1/3, 7α = 7/3" }, { badge: "Product", html: "2k + 1 = 7/3 ⇒ <b>k = 2/3</b>" }]
      },
      {
        id: "c2_q40", part: "PART D – 4 MARK CASE STUDY & LONG QUESTIONS", marks: 4, type: "4 Marks (Long)", level: "both",
        q: "Q40. If α and β are zeroes of x² + 5x + 6, find a polynomial whose zeroes are 1/α and 1/β.",
        ans: "<div class='step-line'>α + β = -5, αβ = 6.</div><div class='step-line'>S = 1/α + 1/β = (α + β)/(αβ) = -5/6; P = 1/(αβ) = 1/6.</div><div class='step-line'>k(x² + 5x/6 + 1/6) ⇒ for k = 6: <b>6x² + 5x + 1</b>.</div><span class='ans-box'>6x² + 5x + 1</span>",
        teacherNote: "<b>Magic shortcut:</b> for reciprocal zeroes (1/α, 1/β), simply <b>reverse the coefficients</b> of ax² + bx + c → <b>cx² + bx + a</b>! (1, 5, 6) becomes (6, 5, 1) ✓.",
        practice: { q: "Write a polynomial whose zeroes are reciprocals of 2x² - 7x + 3.", ans: "Reverse coefficients: <b>3x² - 7x + 2</b>." },
        steps: [{ badge: "New S & P", html: "S = -5/6, P = 1/6" }, { badge: "k = 6", html: "<b>6x² + 5x + 1</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c2_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. If α and β are zeroes of p(x) = x² - 1, find a quadratic polynomial whose zeroes are 2α/β and 2β/α.",
        ans: "<div class='step-line'>Zeroes of x² - 1 are α = 1, β = -1 (so α + β = 0, αβ = -1).</div><div class='step-line'>New zeroes: 2(1)/(-1) = <b>-2</b> and 2(-1)/(1) = <b>-2</b>.</div><div class='step-line'>Sum = -4, Product = 4 ⇒ p(x) = <b>x² + 4x + 4</b>.</div><span class='ans-box'>x² + 4x + 4</span>",
        teacherNote: "When a polynomial is super easy to factor (like x² - 1), finding α and β directly saves time!",
        practice: { q: "For x² - 1, find a polynomial with zeroes 3α and 3β.", ans: "Zeroes 3 and -3 ⇒ <b>x² - 9</b>." },
        steps: [{ badge: "Find α, β", html: "1, -1" }, { badge: "New Zeroes", html: "-2, -2 ⇒ <b>x² + 4x + 4</b>" }]
      },
      {
        id: "c2_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q42. If the sum of squares of zeroes of p(x) = x² - 8x + k is 40, find k.",
        ans: "<div class='step-line'>α + β = 8, αβ = k.<br>α² + β² = (α + β)² - 2αβ = 40 ⇒ 64 - 2k = 40 ⇒ 2k = 24 ⇒ <b>k = 12</b>.</div><span class='ans-box'>k = 12</span>",
        teacherNote: "Check: x² - 8x + 12 = (x - 6)(x - 2) ⇒ 6² + 2² = 36 + 4 = 40 ✓!",
        practice: { q: "If sum of squares of zeroes of x² - 6x + k is 20, find k.", ans: "36 - 2k = 20 ⇒ <b>k = 8</b>." },
        steps: [{ badge: "Identity", html: "64 - 2k = 40" }, { badge: "Solve", html: "<b>k = 12</b>" }]
      },
      {
        id: "c2_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. Can a quadratic polynomial have no real zeroes? Give an example and explain graphically.",
        ans: "<div class='step-line'><b>Yes.</b> Example: p(x) = <b>x² + 1</b> (always ≥ 1 &gt; 0).</div><div class='step-line'>Graphically, its parabola lies completely <b>above the x-axis</b> and never intersects it.</div><span class='ans-box'>Yes — e.g., x² + 1</span>",
        teacherNote: "In Chapter 4 terms, this happens whenever the discriminant <b>D = b² - 4ac &lt; 0</b>!",
        practice: { q: "Does p(x) = -x² - 4 have any real zeroes?", ans: "<b>No</b> — always ≤ -4 (lies completely below x-axis)." },
        steps: [{ badge: "Example", html: "p(x) = x² + 1 ≥ 1" }, { badge: "Graph", html: "Never touches the x-axis." }]
      },
      {
        id: "c2_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If p(x) = ax² + bx + c has a = c, prove that the zeroes of p(x) are reciprocals of each other.",
        ans: "<div class='step-line'>Product of zeroes = αβ = c/a. Since c = a (and a ≠ 0), αβ = a/a = <b>1</b>.</div><div class='step-line'>Hence <b>β = 1/α</b>, so the zeroes are reciprocals of each other.</div><span class='ans-box'>Proved: αβ = 1 ⇒ β = 1/α</span>",
        teacherNote: "This is the converse of Q15 — super clean 2-line deductive proof!",
        practice: { q: "Check if the zeroes of 2x² - 5x + 2 are reciprocals.", ans: "c = a = 2 ⇒ zeroes 2 and 1/2 ⇒ <b>Yes</b>." },
        steps: [{ badge: "Product Rule", html: "αβ = c/a = 1 ⇒ β = 1/α ✓" }]
      },
      {
        id: "c2_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> x² + 7x + 12 has two negative zeroes.<br><b>Reason (R):</b> If sum of zeroes is negative and product is positive, both zeroes are negative.",
        ans: "<div class='step-line'>Factor x² + 7x + 12 = (x + 3)(x + 4) ⇒ zeroes -3, -4 (both negative). So A is <b>TRUE</b>.</div><div class='step-line'>R is <b>TRUE</b> and directly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Verify A independently first, then check whether R explains A!",
        practice: { q: "Check whether x² - 7x + 12 has two positive zeroes.", ans: "(x - 3)(x - 4) ⇒ zeroes 3, 4 ⇒ <b>Yes, both positive</b>." },
        steps: [{ badge: "Verify A & R", html: "Zeroes -3, -4; both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c2_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. Consider the quadratic polynomial p(x) = 2x² - 11x + 12.<br>(i) Find its zeroes α and β by splitting the middle term.<br>(ii) Verify both relationships between zeroes and coefficients (α + β = -b/a and αβ = c/a).<br>(iii) Form a quadratic polynomial (with integer coefficients) whose zeroes are α + 2 and β + 2.",
        ans: "<div class='step-line'><b>(i) Zeroes by splitting the middle term:</b><br>a = 2, b = -11, c = 12. Product a × c = 24; split -11x as -8x - 3x.<br>2x² - 8x - 3x + 12 = 2x(x - 4) - 3(x - 4) = (2x - 3)(x - 4) = 0.<br>⇒ 2x - 3 = 0 or x - 4 = 0 ⇒ <b>α = 4, β = 3/2</b>.</div><div class='step-line'><b>(ii) Verify relations with coefficients:</b><br>Sum: α + β = 4 + 3/2 = <b>11/2</b>; -b/a = -(-11)/2 = <b>11/2</b> ✓.<br>Product: αβ = 4 × (3/2) = <b>6</b>; c/a = 12/2 = <b>6</b> ✓.</div><div class='step-line'><b>(iii) New polynomial with zeroes α + 2 and β + 2:</b><br>New zeroes: 4 + 2 = <b>6</b> and 3/2 + 2 = <b>7/2</b>.<br>New Sum S = 6 + 7/2 = <b>19/2</b> (also α + β + 4 = 11/2 + 4 = 19/2 ✓).<br>New Product P = 6 × (7/2) = <b>21</b> (also αβ + 2(α + β) + 4 = 6 + 11 + 4 = 21 ✓).<br>q(x) = k[x² - (19/2)x + 21]. Taking k = 2 to clear fraction:<br><b>q(x) = 2x² - 19x + 42</b>.</div><span class='ans-box'>(i) α = 4, β = 3/2 • (ii) Sum = 11/2, Prod = 6 ✓ • (iii) 2x² - 19x + 42</span>",
        teacherNote: "Always cross-check part (iii) by factoring your final polynomial: 2x² - 19x + 42 = (x - 6)(2x - 7) ⇒ zeroes 6 and 7/2 ✓! Clearing the denominator with k = 2 earns full presentation marks.",
        practice: { q: "For p(x) = 3x² - 10x + 8, find its zeroes α, β, verify the relations with coefficients, and form a quadratic polynomial with zeroes α + 1 and β + 1.", ans: "(3x - 4)(x - 2) = 0 ⇒ <b>α = 2, β = 4/3</b> (Sum = 10/3 ✓, Prod = 8/3 ✓).<br>New zeroes: 3 and 7/3 ⇒ S = 16/3, P = 7 ⇒ k = 3 gives <b>3x² - 16x + 21</b>." },
        steps: [
          {
            badge: "Step 1: Factorise p(x) = 2x² - 11x + 12",
            html: "<div class='bb-factor-box'>a × c = 2 × 12 = <b>24</b>; sum = <b>-11</b> ⇒ pair: <b>-8, -3</b><br>2x² - 8x - 3x + 12 = 2x(x - 4) - 3(x - 4)<br>= <b>(2x - 3)(x - 4) = 0</b></div><div class='bb-sub-ans'>Zeroes: α = 4, β = 3/2</div>",
            note: "Multiply a and c first (2 × 12 = 24), then find two negative numbers whose product is 24 and sum is -11: -8 and -3.",
            speech: "First students, compare with a x squared plus b x plus c. Here a is 2, b is minus 11, and c is 12. Product a times c is 24. We split minus 11 x into minus 8 x and minus 3 x. Grouping gives 2 x minus 3 times x minus 4 equals 0. So the zeroes are alpha equals 4 and beta equals 3 by 2."
          },
          {
            badge: "Step 2: Verify Sum & Product",
            html: "<div class='bb-factor-box'><b>Sum:</b> α + β = 4 + 3/2 = <b>11/2</b> = -(-11)/2 = -b/a ✓<br><b>Product:</b> αβ = 4 × (3/2) = <b>6</b> = 12/2 = c/a ✓</div>",
            note: "Double-check the double negative in -b/a: minus of (-11) gives +11!",
            speech: "Now verify both relationships. Sum of zeroes: 4 plus 3 by 2 equals 11 by 2, which matches minus b by a, minus of minus 11 by 2. Product of zeroes: 4 times 3 by 2 equals 6, which matches c by a, 12 by 2. Both match!"
          },
          {
            badge: "Step 3: Compute New Sum & Product",
            html: "<div class='bb-factor-box'>New zeroes: 4 + 2 = <b>6</b> &nbsp;and&nbsp; 3/2 + 2 = <b>7/2</b><br>New Sum S = 6 + 7/2 = <b>19/2</b><br>New Product P = 6 × (7/2) = <b>21</b></div>",
            note: "Using the actual values 6 and 7/2 is super fast, and you can verify using α + β + 4 = 11/2 + 4 = 19/2!",
            speech: "For part 3, add 2 to each zero. The new zeroes are 6 and 7 by 2. Their sum S is 6 plus 7 by 2, equals 19 by 2. Their product P is 6 times 7 by 2, equals 21."
          },
          {
            badge: "Step 4: Form Polynomial & Final Answer",
            html: "<div class='bb-factor-box'>q(x) = k(x² - Sx + P) = k(x² - 19x/2 + 21)<br>Put <b>k = 2</b> to clear denominator:<br><span class='bb-ans-pill'>q(x) = 2x² - 19x + 42</span></div><div class='bb-sub-ans'>Final: (i) 4, 3/2 • (ii) Verified (11/2 &amp; 6) • (iii) 2x² - 19x + 42</div>",
            note: "Quick verification: (x - 6)(2x - 7) expands to 2x² - 19x + 42 — guaranteed 100% accurate!",
            speech: "Substitute S and P into k times x squared minus S x plus P. That gives k times x squared minus 19 x by 2 plus 21. Taking k equal to 2 removes the fraction and gives the final polynomial: 2 x squared minus 19 x plus 42."
          }
        ]
      },
      {
        id: "c2_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. A decorative fountain water jet in a park follows the parabolic path y = p(x) = -x² + 8x - 12, where x is the horizontal distance (in m) from a wall and y is the height of the water jet above the ground (in m).<br>(i) Find the two points on the ground (y = 0) where the water jet starts and lands.<br>(ii) Find the horizontal span of the water jet.<br>(iii) Using symmetry of the parabola, find the horizontal distance where the jet reaches its maximum height and calculate that maximum height.<br>(iv) Verify the sum and product of zeroes with the coefficients of p(x).",
        ans: "<div class='step-line'><b>(i) Ground points (put y = 0):</b><br>-x² + 8x - 12 = 0 ⇒ x² - 8x + 12 = 0 ⇒ (x - 2)(x - 6) = 0 ⇒ <b>x = 2 m, x = 6 m</b>.<br>Ground points: <b>(2, 0) and (6, 0)</b>.</div><div class='step-line'><b>(ii) Horizontal span:</b><br>Span = 6 - 2 = <b>4 metres</b>.</div><div class='step-line'><b>(iii) Maximum height (using symmetry):</b><br>Since a parabola is symmetric, the peak lies midway between the two zeroes:<br>x = (2 + 6) / 2 = <b>4 m</b> from the wall.<br>Max height = p(4) = -(4)² + 8(4) - 12 = -16 + 32 - 12 = <b>4 metres</b>.</div><div class='step-line'><b>(iv) Verify relations:</b><br>Compare -x² + 8x - 12 with ax² + bx + c: <b>a = -1, b = 8, c = -12</b>.<br>Sum = 2 + 6 = <b>8</b>; -b/a = -8/(-1) = <b>8</b> ✓.<br>Product = 2 × 6 = <b>12</b>; c/a = (-12)/(-1) = <b>12</b> ✓.</div><span class='ans-box'>(i) (2, 0), (6, 0) • (ii) 4 m • (iii) Max 4 m at x = 4 m • (iv) Sum 8, Prod 12 ✓</span>",
        teacherNote: "Watch the sign trap in <b>p(4) = -(4)²</b>! Because the square applies only to x, -(4)² = <b>-16</b> (NOT +16). Symmetry always places the vertex at <b>x = (α + β)/2 = -b/(2a)</b>!",
        practice: { q: "A water jet follows h(x) = -x² + 6x - 5. Find its start and landing points, span, and maximum height.", ans: "(x - 1)(x - 5) = 0 ⇒ <b>(1, 0) and (5, 0)</b>; span = <b>4 m</b>; peak at x = 3 m gives h(3) = -9 + 18 - 5 = <b>4 m</b>." },
        steps: [
          {
            badge: "Step 1: Find Ground Zeroes (y = 0)",
            html: "<div class='bb-factor-box'>-x² + 8x - 12 = 0 &nbsp;(multiply by -1)<br>x² - 8x + 12 = 0 ⇒ <b>(x - 2)(x - 6) = 0</b><br>x = 2 m &nbsp;or&nbsp; x = 6 m</div><div class='bb-sub-ans'>Points on ground: (2, 0) and (6, 0)</div>",
            note: "Multiplying the whole equation by -1 makes the x² coefficient positive (+1), making factorisation effortless!",
            speech: "At ground level, height y equals zero. So minus x squared plus 8 x minus 12 equals 0. Multiply through by minus 1 to get x squared minus 8 x plus 12 equals 0. Factoring gives x minus 2 times x minus 6 equals 0. So the water jet starts at 2 comma 0 and lands at 6 comma 0."
          },
          {
            badge: "Step 2: Horizontal Span",
            html: "<div class='bb-factor-box'>Span = Landing x - Starting x<br>= 6 - 2 = <span class='bb-ans-pill'>4 metres</span></div>",
            note: "Span is the straight horizontal gap between the two x-intercepts.",
            speech: "The horizontal span is the distance between landing and starting points: 6 minus 2 equals 4 metres."
          },
          {
            badge: "Step 3: Peak Position & Maximum Height",
            html: "<div class='bb-factor-box'>By symmetry, peak is at midpoint:<br>x = (2 + 6) / 2 = <b>4 m</b><br>p(4) = -(4)² + 8(4) - 12 = -16 + 32 - 12 = <span class='bb-ans-pill'>4 metres</span></div>",
            note: "Be careful: -(4)² means -(16) = -16, NOT (-4)² = +16!",
            speech: "Because a parabola is symmetric, the highest point occurs midway between the two zeroes: x equals 2 plus 6 by 2, which is 4 metres. Substitute x equal to 4 into the original formula: minus 16 plus 32 minus 12 equals 4 metres. So the peak height is 4 metres at x equal to 4 metres."
          },
          {
            badge: "Step 4: Verify Coefficients & Final Answer",
            html: "<div class='bb-factor-box'>a = -1, b = 8, c = -12<br>Sum = 2 + 6 = <b>8</b> = -8/(-1) = -b/a ✓<br>Product = 2 × 6 = <b>12</b> = (-12)/(-1) = c/a ✓</div><div class='bb-sub-ans'>Final: (2, 0) &amp; (6, 0) • Span 4 m • Max 4 m at x = 4 m</div>",
            note: "Notice that dividing both -b and c by a = -1 flips their signs cleanly to +8 and +12.",
            speech: "Finally verify with coefficients a equals minus 1, b equals 8, and c equals minus 12. Sum is 2 plus 6 equals 8, matching minus 8 by minus 1. Product is 2 times 6 equals 12, matching minus 12 by minus 1. Everything checks out!"
          }
        ]
      },
      {
        id: "c2_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. If α and β are the zeroes of p(x) = 2x² - 7x + 3, without finding α and β individually, evaluate:<br>(i) α² + β² &nbsp;&nbsp; (ii) α³ + β³ &nbsp;&nbsp; (iii) α/β + β/α &nbsp;&nbsp; (iv) (α - β)²<br>(v) Hence form a quadratic polynomial (with integer coefficients) whose zeroes are 1/α² and 1/β².",
        ans: "<div class='step-line'>From 2x² - 7x + 3: a = 2, b = -7, c = 3.<br><b>S = α + β = 7/2</b> &nbsp;and&nbsp; <b>P = αβ = 3/2</b>.</div><div class='step-line'><b>(i) α² + β²</b> = S² - 2P = (7/2)² - 2(3/2) = 49/4 - 3 = 49/4 - 12/4 = <b>37/4</b>.</div><div class='step-line'><b>(ii) α³ + β³</b> = S³ - 3PS = (7/2)³ - 3(3/2)(7/2) = 343/8 - 63/4 = 343/8 - 126/8 = <b>217/8</b>.</div><div class='step-line'><b>(iii) α/β + β/α</b> = (α² + β²)/(αβ) = (37/4) ÷ (3/2) = (37/4) × (2/3) = <b>37/6</b>.</div><div class='step-line'><b>(iv) (α - β)²</b> = S² - 4P = 49/4 - 4(3/2) = 49/4 - 6 = 49/4 - 24/4 = <b>25/4</b>.</div><div class='step-line'><b>(v) Polynomial with zeroes 1/α² and 1/β²:</b><br>New Sum = 1/α² + 1/β² = (α² + β²)/(αβ)² = (37/4) ÷ (9/4) = <b>37/9</b>.<br>New Product = 1/(αβ)² = 1/(9/4) = <b>4/9</b>.<br>q(x) = k(x² - 37x/9 + 4/9). Taking k = 9: <b>9x² - 37x + 4</b>.</div><span class='ans-box'>(i) 37/4 • (ii) 217/8 • (iii) 37/6 • (iv) 25/4 • (v) 9x² - 37x + 4</span>",
        teacherNote: "Standard 041 identity masterclass! Every symmetric expression reduces to just <b>S = α + β</b> and <b>P = αβ</b>. (Secret check with actual roots 3 &amp; 1/2: 9 + 1/4 = 37/4 ✓, 27 + 1/8 = 217/8 ✓, 6 + 1/6 = 37/6 ✓, (5/2)² = 25/4 ✓, (9x - 1)(x - 4) = 9x² - 37x + 4 ✓!)",
        practice: { q: "For q(x) = x² - 5x + 4, use symmetric identities (without finding roots) to evaluate α² + β², α³ + β³, and α/β + β/α.", ans: "S = 5, P = 4 ⇒ α² + β² = 25 - 8 = <b>17</b>; α³ + β³ = 125 - 60 = <b>65</b>; α/β + β/α = <b>17/4</b>." },
        steps: [
          {
            badge: "Step 1: Find S & P",
            html: "<div class='bb-factor-box'>p(x) = 2x² - 7x + 3 (a = 2, b = -7, c = 3)<br>S = α + β = -b/a = <b>7/2</b><br>P = αβ = c/a = <b>3/2</b></div>",
            note: "Compute S and P first and reuse them cleanly in all five sub-parts without ever solving for α or β.",
            speech: "Start by extracting the sum and product of zeroes from 2 x squared minus 7 x plus 3. Sum S equals 7 by 2, and product P equals 3 by 2. Every single sub-part follows from just these two numbers."
          },
          {
            badge: "Step 2: Parts (i) & (ii) — Squares & Cubes",
            html: "<div class='bb-factor-box'><b>(i)</b> α² + β² = S² - 2P = 49/4 - 3 = <span class='bb-ans-pill'>37/4</span><br><b>(ii)</b> α³ + β³ = S³ - 3PS = 343/8 - 63/4<br>= 343/8 - 126/8 = <span class='bb-ans-pill'>217/8</span></div>",
            note: "Double-check 7³ = 343 and 63/4 = 126/8 so the subtraction 343 - 126 = 217 is exact.",
            speech: "For part 1, alpha squared plus beta squared equals S squared minus 2 P, giving 49 by 4 minus 3, which is 37 by 4. For part 2, alpha cubed plus beta cubed equals S cubed minus 3 P S, giving 343 by 8 minus 126 by 8, which is 217 by 8."
          },
          {
            badge: "Step 3: Parts (iii) & (iv)",
            html: "<div class='bb-factor-box'><b>(iii)</b> α/β + β/α = (α² + β²)/(αβ) = (37/4) × (2/3) = <span class='bb-ans-pill'>37/6</span><br><b>(iv)</b> (α - β)² = S² - 4P = 49/4 - 6 = <span class='bb-ans-pill'>25/4</span></div>",
            note: "Reuse α² + β² = 37/4 directly inside part (iii) instead of recalculating it!",
            speech: "For part 3, combine fractions to get alpha squared plus beta squared divided by alpha beta. Multiply 37 by 4 by 2 by 3 to get 37 by 6. For part 4, alpha minus beta whole squared equals S squared minus 4 P, which is 49 by 4 minus 6, equals 25 by 4."
          },
          {
            badge: "Step 4: Form Polynomial for 1/α², 1/β²",
            html: "<div class='bb-factor-box'>(αβ)² = (3/2)² = 9/4<br>New Sum = (37/4) ÷ (9/4) = <b>37/9</b><br>New Product = 1 ÷ (9/4) = <b>4/9</b><br>k = 9 ⇒ <span class='bb-ans-pill'>9x² - 37x + 4</span></div><div class='bb-sub-ans'>Final: (i) 37/4 • (ii) 217/8 • (iii) 37/6 • (iv) 25/4 • (v) 9x² - 37x + 4</div>",
            note: "Notice the denominator 4 cancels neatly when dividing 37/4 by 9/4 — multiplying by k = 9 gives clean integer coefficients!",
            speech: "For part 5, square the product to get 9 by 4. The new sum is 37 by 4 divided by 9 by 4, which simplifies to 37 by 9. The new product is 1 divided by 9 by 4, which is 4 by 9. Taking k equal to 9 gives the final polynomial: 9 x squared minus 37 x plus 4."
          }
        ]
      }
    ],
    mcqs: [
      { q: "If y = p(x) cuts x-axis at 3 distinct points, number of zeroes:", options: ["1", "2", "3", "0"], ans: 2, exp: "3 x-intercepts." },
      { q: "If one zero of 3x² + 8x + k is reciprocal of other, k is:", options: ["3", "-3", "1/3", "-1/3"], ans: 0, exp: "k = 3." },
      { q: "Zeroes of x² - 3:", options: ["3, -3", "√3, -√3", "√3, √3", "9, -9"], ans: 1, exp: "±√3." },
      { q: "Quadratic polynomial with zeroes -2 and 5:", options: ["x²-3x-10", "x²+3x-10", "x²-3x+10", "x²+7x+10"], ans: 0, exp: "x² - 3x - 10." },
      { q: "For x² - 4x + 1, value of 1/α + 1/β:", options: ["1", "-4", "4", "1/4"], ans: 2, exp: "4/1 = 4." },
      { q: "If zeroes of x² + (a+1)x + b are 2 and -3:", options: ["a=-7,b=-1", "a=5,b=-1", "a=2,b=-6", "a=0,b=-6"], ans: 3, exp: "a = 0, b = -6." },
      { q: "Max zeroes of a quadratic polynomial:", options: ["0", "1", "2", "3"], ans: 2, exp: "Degree 2." },
      { q: "Number of quadratic polynomials with zeroes -2 and 5:", options: ["1", "2", "3", "Infinite"], ans: 3, exp: "k(x²-3x-10) for any k≠0." },
      { q: "Degree of (x + 1)(x² - x - 4):", options: ["1", "2", "3", "4"], ans: 2, exp: "Degree 3." },
      { q: "Product of zeroes of 2x² + 6x - 5:", options: ["-5/2", "5/2", "-3", "3"], ans: 0, exp: "c/a = -5/2." },
      { q: "Sum of zeroes of 4x² - 1:", options: ["0", "1/4", "-1/4", "1"], ans: 0, exp: "b = 0 ⇒ Sum = 0." },
      { q: "Shape of y = ax² + bx + c (a ≠ 0):", options: ["Line", "Circle", "Parabola", "Hyperbola"], ans: 2, exp: "Parabola." },
      { q: "If α, β are zeroes of x² - 5x + 6, then α² + β² is:", options: ["13", "19", "25", "37"], ans: 0, exp: "25 - 12 = 13." },
      { q: "Zero of linear polynomial px + q (p ≠ 0):", options: ["q/p", "-q/p", "p/q", "-p/q"], ans: 1, exp: "px + q = 0 ⇒ x = -q/p." },
      { q: "Signs of zeroes of x² + 99x + 127:", options: ["Both +", "Both -", "One +, one -", "Both 0"], ans: 1, exp: "Sum < 0, Prod > 0 ⇒ both negative." },
      { q: "Assertion (A): One zero of p(x) = 4x² - 9x + 4 is the reciprocal of the other. Reason (R): In ax² + bx + c (a ≠ 0), if a = c, then the product of zeroes equals 1.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "Here a = c = 4 (and D = 81 - 64 = 17 > 0, real zeroes), so αβ = c/a = 1 ⇒ reciprocal zeroes." },
      { q: "Assertion (A): The graph of p(x) = x² + 4 has two distinct x-intercepts. Reason (R): The maximum number of zeroes of a quadratic polynomial is 2.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "x² + 4 ≥ 4 > 0 never cuts the x-axis (0 real zeroes), so A is false while R is true." }
    ]
  }
]);
