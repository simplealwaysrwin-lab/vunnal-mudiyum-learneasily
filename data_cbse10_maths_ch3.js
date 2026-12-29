/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 3: Pair of Linear Equations
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 3,
    id: "m10_ch3",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Pair of Linear Equations in Two Variables",
    summary: "Complete 45-question mastery bank: Consistency ratios (a₁/a₂, b₁/b₂, c₁/c₂), parameter k problems, Substitution & Elimination methods, and word problems (digits, fractions, ages, charges, geometry).",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Cross-Multiplication Method and Equations Reducible to Linear Form (1/x, 1/y substitutions).",
    formulas: [
      { title: "Standard Form", expr: "a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0" },
      { title: "Unique Solution (Intersecting)", expr: "a₁/a₂ ≠ b₁/b₂  (Consistent)" },
      { title: "Infinite Solutions (Coincident)", expr: "a₁/a₂ = b₁/b₂ = c₁/c₂  (Consistent / Dependent)" },
      { title: "No Solution (Parallel Lines)", expr: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂  (Inconsistent)" },
      { title: "Two-Digit Number", expr: "Original = 10x + y • Reversed = 10y + x  (x = tens, y = units)" }
    ],
    revisionTable: [
      { topic: "Intersecting lines", rule: "a₁/a₂ ≠ b₁/b₂ → Exactly 1 solution (Consistent)" },
      { topic: "Coincident lines", rule: "a₁/a₂ = b₁/b₂ = c₁/c₂ → Infinite solutions (Dependent)" },
      { topic: "Parallel lines", rule: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → No solution (Inconsistent)" },
      { topic: "Same side check", rule: "Put BOTH constants on LHS (or both RHS) before comparing c₁/c₂" },
      { topic: "Elimination", rule: "Match one coefficient; same sign → subtract, opposite sign → add" },
      { topic: "Word problems", rule: "Define x, y clearly + check final values in BOTH original statements!" }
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
        id: "c3_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Write the condition for a pair of linear equations to have a unique solution.",
        ans: "<div class='step-line'><b>a₁/a₂ ≠ b₁/b₂</b> (graphically, the two lines intersect at exactly one point).</div><span class='ans-box'>a₁/a₂ ≠ b₁/b₂</span>",
        teacherNote: "You don't even need to check c₁/c₂ when a₁/a₂ ≠ b₁/b₂ — unique solution is already guaranteed!",
        practice: { q: "Write the condition for NO solution.", ans: "<b>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</b> (parallel lines)." },
        steps: [{ badge: "Unique Solution", html: "<b>a₁/a₂ ≠ b₁/b₂</b> (intersecting lines)." }]
      },
      {
        id: "c3_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Check whether 2x - 3y = 8 and 4x - 6y = 9 are consistent or inconsistent.",
        ans: "<div class='step-line'>a₁/a₂ = 2/4 = 1/2, b₁/b₂ = -3/-6 = 1/2, c₁/c₂ = 8/9.<br>Since 1/2 = 1/2 ≠ 8/9, the lines are parallel.</div><span class='ans-box'>Inconsistent (No solution)</span>",
        teacherNote: "Keep both constants on the same side (both RHS here) before computing c₁/c₂.",
        practice: { q: "Check consistency of 3x + 2y = 5 and 2x - 3y = 7.", ans: "3/2 ≠ 2/(-3) ⇒ <b>Consistent</b> (unique solution)." },
        steps: [{ badge: "Compare Ratios", html: "1/2 = 1/2 ≠ 8/9 ⇒ parallel." }]
      },
      {
        id: "c3_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Where do the lines x = 0 and y = -5 intersect?",
        ans: "<div class='step-line'>x = 0 is the y-axis and y = -5 is horizontal ⇒ they meet at <b>(0, -5)</b>.</div><span class='ans-box'>(0, -5)</span>",
        teacherNote: "Just combine x and y directly into (x, y)!",
        practice: { q: "Where do x = 4 and y = 7 intersect?", ans: "<b>(4, 7)</b>." },
        steps: [{ badge: "Intersection", html: "<b>(0, -5)</b>" }]
      },
      {
        id: "c3_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Do the equations y = 0 and y = -7 have a solution?",
        ans: "<div class='step-line'><b>No.</b> Both are distinct horizontal lines (parallel to the x-axis), so they never intersect.</div><span class='ans-box'>No solution</span>",
        teacherNote: "A single variable y cannot simultaneously equal 0 and -7!",
        practice: { q: "Do x = 3 and x = -2 intersect?", ans: "<b>No</b> (both are parallel vertical lines)." },
        steps: [{ badge: "Parallel Lines", html: "y = 0 and y = -7 never meet." }]
      },
      {
        id: "c3_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. How many solutions does the pair x + 2y = 3 and 2x + 4y = 6 have?",
        ans: "<div class='step-line'>1/2 = 2/4 = 3/6 = 1/2 ⇒ coincident lines.</div><span class='ans-box'>Infinitely many solutions</span>",
        teacherNote: "The second equation is literally 2 times the first equation — both represent the exact same line!",
        practice: { q: "Write a second equation that is coincident with 3x - y = 5.", ans: "Multiply by any non-zero constant, e.g., <b>6x - 2y = 10</b>." },
        steps: [{ badge: "Equal Ratios", html: "1/2 = 2/4 = 3/6 ⇒ infinite solutions." }]
      },
      {
        id: "c3_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Solve quickly: x + y = 10 and x - y = 4.",
        ans: "<div class='step-line'>Add both equations: 2x = 14 ⇒ <b>x = 7</b>. Then y = 10 - 7 = <b>3</b>.</div><span class='ans-box'>x = 7, y = 3</span>",
        teacherNote: "Mental shortcut for Sum S &amp; Difference D: bigger = (S + D)/2, smaller = (S - D)/2!",
        practice: { q: "Find x and y if x + y = 18 and x - y = 6.", ans: "<b>x = 12, y = 6</b>." },
        steps: [{ badge: "Add", html: "2x = 14 ⇒ x = 7, y = 3" }]
      },
      {
        id: "c3_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. If x = a, y = b is the solution of x - y = 2 and x + y = 4, find a and b.",
        ans: "<div class='step-line'>Add: 2x = 6 ⇒ x = 3 (a = 3); y = 4 - 3 = 1 (b = 1).</div><span class='ans-box'>a = 3, b = 1</span>",
        teacherNote: "Check both equations: 3 - 1 = 2 ✓ and 3 + 1 = 4 ✓.",
        practice: { q: "Find (x, y) solving x + y = 1 and x - y = 1.", ans: "<b>(1, 0)</b>." },
        steps: [{ badge: "Solve", html: "a = 3, b = 1" }]
      },
      {
        id: "c3_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the point where the line 2x + 3y = 12 crosses the y-axis.",
        ans: "<div class='step-line'>On the y-axis, x = 0 ⇒ 3y = 12 ⇒ y = 4.</div><span class='ans-box'>(0, 4)</span>",
        teacherNote: "y-intercept: set <b>x = 0</b>. x-intercept: set <b>y = 0</b>!",
        practice: { q: "Where does 2x + 3y = 12 cross the x-axis?", ans: "Set y = 0 ⇒ <b>(6, 0)</b>." },
        steps: [{ badge: "Set x = 0", html: "3y = 12 ⇒ <b>(0, 4)</b>" }]
      },
      {
        id: "c3_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. What is the geometric name of a pair of consistent dependent linear equations?",
        ans: "<div class='step-line'><b>Coincident lines</b> (two lines lying exactly one over the other).</div><span class='ans-box'>Coincident lines</span>",
        teacherNote: "Consistent = ≥ 1 solution: 'independent' means 1 solution (intersecting); 'dependent' means infinite solutions (coincident).",
        practice: { q: "What is the geometric name of an inconsistent pair?", ans: "<b>Parallel lines</b>." },
        steps: [{ badge: "Match Term", html: "Consistent dependent = <b>Coincident lines</b>." }]
      },
      {
        id: "c3_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. If 2x + y = 7 and x = 2, find y.",
        ans: "<div class='step-line'>2(2) + y = 7 ⇒ 4 + y = 7 ⇒ <b>y = 3</b>.</div><span class='ans-box'>y = 3</span>",
        teacherNote: "Direct substitution — always verify 4 + 3 = 7 ✓.",
        practice: { q: "If 3x - 2y = 4 and y = 1, find x.", ans: "3x = 6 ⇒ <b>x = 2</b>." },
        steps: [{ badge: "Substitute x = 2", html: "y = 7 - 4 = <b>3</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c3_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. For what value of p does 4x + py + 8 = 0 and 2x + 2y + 2 = 0 have a unique solution?",
        ans: "<div class='step-line'>Unique solution ⇒ a₁/a₂ ≠ b₁/b₂ ⇒ 4/2 ≠ p/2 ⇒ <b>p ≠ 4</b>.</div><span class='ans-box'>All real values of p except 4</span>",
        teacherNote: "Never write 'p = 4'! It must be <b>p ≠ 4</b>.",
        practice: { q: "For what k does kx + 2y = 5 and 3x + y = 1 have a unique solution?", ans: "k/3 ≠ 2/1 ⇒ <b>k ≠ 6</b>." },
        steps: [{ badge: "Condition", html: "4/2 ≠ p/2 ⇒ <b>p ≠ 4</b>" }]
      },
      {
        id: "c3_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. For what value of k will kx + 3y - (k - 3) = 0 and 12x + ky - k = 0 have infinitely many solutions?",
        ans: "<div class='step-line'>k/12 = 3/k = (k - 3)/k.<br>From k/12 = 3/k ⇒ k² = 36 ⇒ k = ±6.<br>Check 3/k = (k - 3)/k: only <b>k = 6</b> works (1/2 = 1/2).</div><span class='ans-box'>k = 6</span>",
        teacherNote: "Test BOTH +6 and -6 in the third ratio — rejecting -6 saves 1 full mark!",
        practice: { q: "Find k so 2x + 3y = 7 and (k-1)x + (k+2)y = 3k have infinite solutions.", ans: "2/(k-1) = 3/(k+2) ⇒ <b>k = 7</b>." },
        steps: [{ badge: "Set Equal", html: "k² = 36 ⇒ ±6" }, { badge: "Check 3rd Ratio", html: "<b>k = 6</b>" }]
      },
      {
        id: "c3_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Find k for which 3x + y = 1 and (2k - 1)x + (k - 1)y = 2k + 1 has no solution.",
        ans: "<div class='step-line'>3/(2k - 1) = 1/(k - 1) ⇒ 3(k - 1) = 2k - 1 ⇒ 3k - 3 = 2k - 1 ⇒ <b>k = 2</b>.</div><div class='step-line'>Check c ratio at k = 2: 1/(2(2)+1) = 1/5 ≠ 1 ✓.</div><span class='ans-box'>k = 2</span>",
        teacherNote: "Always confirm the third ratio is NOT equal for a 'no solution' problem!",
        practice: { q: "Find k for which 2x + ky = 1 and 3x - 5y = 7 are parallel.", ans: "k = <b>-10/3</b>." },
        steps: [{ badge: "Match a, b Ratios", html: "3k - 3 = 2k - 1 ⇒ <b>k = 2</b>" }]
      },
      {
        id: "c3_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Solve by substitution: x + y = 14 and x - y = 4.",
        ans: "<div class='step-line'>From Eq(2): x = y + 4. Substitute in Eq(1): (y + 4) + y = 14 ⇒ 2y = 10 ⇒ <b>y = 5</b>.<br>Then x = 5 + 4 = <b>9</b>.</div><span class='ans-box'>x = 9, y = 5</span>",
        teacherNote: "Check: 9 + 5 = 14 ✓ and 9 - 5 = 4 ✓.",
        practice: { q: "Solve by substitution: 3x - y = 3 and 9x - 3y = 9.", ans: "Coincident lines ⇒ <b>infinitely many solutions</b> (y = 3x - 3)." },
        steps: [{ badge: "Substitute", html: "2y + 4 = 14 ⇒ y = 5, x = 9" }]
      },
      {
        id: "c3_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Solve by elimination: x + y = 5 and 2x - 3y = 4.",
        ans: "<div class='step-line'>Multiply Eq(1) by 3: 3x + 3y = 15.<br>Add Eq(2): 5x = 19 ⇒ <b>x = 19/5</b>.<br>y = 5 - 19/5 = <b>6/5</b>.</div><span class='ans-box'>x = 19/5, y = 6/5</span>",
        teacherNote: "Multiplying by 3 creates +3y and -3y which cancel by addition!",
        practice: { q: "Solve by elimination: 3x - 5y = 4 and 9x - 2y = 7.", ans: "x = <b>9/13</b>, y = <b>-5/13</b>." },
        steps: [{ badge: "Multiply & Add", html: "5x = 19 ⇒ x = 19/5, y = 6/5" }]
      },
      {
        id: "c3_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Find x + y if 217x + 131y = 913 and 131x + 217y = 827.",
        ans: "<div class='step-line'>Add both equations: 348x + 348y = 1740 ⇒ 348(x + y) = 1740 ⇒ <b>x + y = 5</b>.</div><span class='ans-box'>x + y = 5</span>",
        teacherNote: "When x &amp; y coefficients <b>swap</b> between equations, ALWAYS <b>add them</b> (gives x + y) and <b>subtract them</b> (gives x - y)!",
        practice: { q: "For the same equations, find x - y and solve for x and y.", ans: "Subtract: 86(x - y) = 86 ⇒ x - y = 1 ⇒ <b>x = 3, y = 2</b>." },
        steps: [{ badge: "Add Equations", html: "348(x + y) = 1740 ⇒ <b>x + y = 5</b>" }]
      },
      {
        id: "c3_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. Compare ratios and classify: 9x + 3y + 12 = 0 and 18x + 6y + 24 = 0.",
        ans: "<div class='step-line'>9/18 = 1/2, 3/6 = 1/2, 12/24 = 1/2 ⇒ all three equal.</div><span class='ans-box'>Coincident lines (Infinite solutions)</span>",
        teacherNote: "Notice Eq(2) = 2 × Eq(1) exactly.",
        practice: { q: "Classify 6x - 3y + 10 = 0 and 2x - y + 9 = 0.", ans: "3 = 3 ≠ 10/9 ⇒ <b>Parallel lines (no solution)</b>." },
        steps: [{ badge: "Ratios", html: "1/2 = 1/2 = 1/2 ⇒ coincident." }]
      },
      {
        id: "c3_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. Write a linear equation forming a (i) parallel line, (ii) intersecting line with 2x + 3y - 8 = 0.",
        ans: "<div class='step-line'><b>(i) Parallel:</b> 4x + 6y - 10 = 0 (keep 2:3 ratio, change constant!).<br><b>(ii) Intersecting:</b> 3x + 2y - 8 = 0 (change the 2:3 ratio!).</div><span class='ans-box'>(i) 4x+6y-10=0 • (ii) 3x+2y-8=0</span>",
        teacherNote: "Open-ended board favourite! Multiple answers are accepted as long as the ratio rule holds.",
        practice: { q: "Write a line coincident with 2x + 3y - 8 = 0.", ans: "e.g., <b>6x + 9y - 24 = 0</b> (multiply everything by 3)." },
        steps: [{ badge: "Parallel & Intersecting", html: "Match/change a₁:b₁ ratio." }]
      },
      {
        id: "c3_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. Solve: √2 x + √3 y = 0 and √3 x - √8 y = 0.",
        ans: "<div class='step-line'>From Eq(1): x = -(√3/√2)y. Substitute in Eq(2):<br>(-3/√2 - √8)y = 0 ⇒ (-3/√2 - 4/√2)y = 0 ⇒ (-7/√2)y = 0 ⇒ <b>y = 0</b>.<br>Therefore <b>x = 0</b>.</div><span class='ans-box'>x = 0, y = 0</span>",
        teacherNote: "Homogeneous equations (both RHS = 0) with unequal ratios always have the unique trivial solution <b>(0, 0)</b>!",
        practice: { q: "Solve 5x - 2y = 0 and 3x + 4y = 0.", ans: "<b>x = 0, y = 0</b>." },
        steps: [{ badge: "Substitute", html: "(-7/√2)y = 0 ⇒ y = 0, x = 0" }]
      },
      {
        id: "c3_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. Find the dimensions of a rectangular garden whose perimeter is 72 m and length is 4 m more than width.",
        ans: "<div class='step-line'>Half-perimeter: l + w = 36 ... (1)<br>l - w = 4 ... (2)<br>Add: 2l = 40 ⇒ <b>l = 20 m</b>, <b>w = 16 m</b>.</div><span class='ans-box'>Length = 20 m, Width = 16 m</span>",
        teacherNote: "Always divide total perimeter by 2 first to get l + w = 36! Check: 2(20 + 16) = 72 m ✓.",
        practice: { q: "If half-perimeter is 36 m and length is 4 m more than width, verify width = 16 m.", ans: "20 - 16 = 4 ✓ and 20 + 16 = 36 ✓." },
        steps: [{ badge: "Equations", html: "l + w = 36, l - w = 4" }, { badge: "Solve", html: "<b>20 m × 16 m</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c3_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Solve by elimination: 3x + 4y = 10 and 2x - 2y = 2.",
        ans: "<div class='step-line'>Multiply Eq(2) by 2: 4x - 4y = 4.<br>Add Eq(1): 7x = 14 ⇒ <b>x = 2</b>.<br>Put x = 2 in Eq(2): 4 - 2y = 2 ⇒ <b>y = 1</b>.</div><span class='ans-box'>x = 2, y = 1</span>",
        teacherNote: "Verify in Eq(1): 3(2) + 4(1) = 10 ✓.",
        practice: { q: "Solve 3x + 2y = 12 and 5x - 2y = 4.", ans: "8x = 16 ⇒ <b>x = 2, y = 3</b>." },
        steps: [{ badge: "Match y", html: "4x - 4y = 4" }, { badge: "Add & Solve", html: "7x = 14 ⇒ <b>x = 2, y = 1</b>" }]
      },
      {
        id: "c3_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Solve by substitution: s - t = 3 and s/3 + t/2 = 6.",
        ans: "<div class='step-line'>s = t + 3. Multiply Eq(2) by 6: 2s + 3t = 36.<br>2(t + 3) + 3t = 36 ⇒ 5t = 30 ⇒ <b>t = 6</b>, <b>s = 9</b>.</div><span class='ans-box'>s = 9, t = 6</span>",
        teacherNote: "Clearing denominators first prevents fraction errors.",
        practice: { q: "Solve x/2 + 2y/3 = -1 and x - y/3 = 3.", ans: "3x + 4y = -6, 3x - y = 9 ⇒ <b>x = 2, y = -3</b>." },
        steps: [{ badge: "Clear Fractions", html: "2s + 3t = 36" }, { badge: "Solve", html: "t = 6, s = 9" }]
      },
      {
        id: "c3_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. Solve 2x + 3y = 11 and 2x - 4y = -24, and find m if y = mx + 3.",
        ans: "<div class='step-line'>Subtract: 7y = 35 ⇒ <b>y = 5</b>.<br>Put y = 5 in Eq(1): 2x = -4 ⇒ <b>x = -2</b>.<br>5 = m(-2) + 3 ⇒ -2m = 2 ⇒ <b>m = -1</b>.</div><span class='ans-box'>x = -2, y = 5, m = -1</span>",
        teacherNote: "Don't forget the final step asking for m!",
        practice: { q: "Solve x + y = 10 and x - y = 2, then find k if y = kx - 2.", ans: "x = 6, y = 4 ⇒ <b>k = 1</b>." },
        steps: [{ badge: "Solve x, y", html: "x = -2, y = 5" }, { badge: "Find m", html: "<b>m = -1</b>" }]
      },
      {
        id: "c3_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. The larger of two supplementary angles exceeds the smaller by 18°. Find them.",
        ans: "<div class='step-line'>x + y = 180° ... (1)<br>x - y = 18° ... (2)<br>Add: 2x = 198° ⇒ <b>x = 99°</b>; y = 180° - 99° = <b>81°</b>.</div><span class='ans-box'>99° and 81°</span>",
        teacherNote: "Supplementary = sum is <b>180°</b> (complementary = 90°). Check: 99 + 81 = 180 ✓ and 99 - 81 = 18 ✓.",
        practice: { q: "Two complementary angles differ by 20°. Find them.", ans: "x + y = 90, x - y = 20 ⇒ <b>55° and 35°</b>." },
        steps: [{ badge: "Equations", html: "x + y = 180, x - y = 18" }, { badge: "Solve", html: "<b>99° and 81°</b>" }]
      },
      {
        id: "c3_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. A coach buys 7 bats and 6 balls for ₹3800. Later she buys 3 bats and 5 balls for ₹1750. Find the cost of each bat and each ball.",
        ans: "<div class='step-line'>7x + 6y = 3800 ... (1)<br>3x + 5y = 1750 ... (2)<br>Multiply (1) by 3 and (2) by 7: 21x + 18y = 11400; 21x + 35y = 12250.<br>Subtract: 17y = 850 ⇒ <b>y = ₹50</b>.<br>Put y = 50 in (2): 3x + 250 = 1750 ⇒ 3x = 1500 ⇒ <b>x = ₹500</b>.</div><span class='ans-box'>Bat = ₹500 • Ball = ₹50</span>",
        teacherNote: "Check: 7(500) + 6(50) = 3500 + 300 = ₹3800 ✓!",
        practice: { q: "5 pencils and 7 pens cost ₹50; 7 pencils and 5 pens cost ₹46. Find cost of each.", ans: "Add/subtract trick: x + y = 8, y - x = 2 ⇒ <b>Pencil ₹3, Pen ₹5</b>." },
        steps: [{ badge: "Eliminate x", html: "17y = 850 ⇒ y = 50" }, { badge: "Find x", html: "3x = 1500 ⇒ <b>x = 500</b>" }]
      },
      {
        id: "c3_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. Five years ago, Nuri was thrice as old as Sonu. Ten years later, Nuri will be twice as old as Sonu. Find their present ages.",
        ans: "<div class='step-line'>x - 5 = 3(y - 5) ⇒ x - 3y = -10 ... (1)<br>x + 10 = 2(y + 10) ⇒ x - 2y = 10 ... (2)<br>Subtract (1) from (2): <b>y = 20</b>; then <b>x = 50</b>.</div><span class='ans-box'>Nuri = 50 yrs, Sonu = 20 yrs</span>",
        teacherNote: "Always shift BOTH ages by -5 or +10!",
        practice: { q: "Jacob's age 5 years hence = 3× son's; 5 years ago = 7× son's. Find present ages.", ans: "<b>40 years and 10 years</b>." },
        steps: [{ badge: "Subtract", html: "y = 20, x = 50" }]
      },
      {
        id: "c3_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. A fraction becomes 9/11 if 2 is added to both numerator and denominator. If 3 is added to both, it becomes 5/6. Find the fraction.",
        ans: "<div class='step-line'>(x + 2)/(y + 2) = 9/11 ⇒ 11x - 9y = -4 ... (1)<br>(x + 3)/(y + 3) = 5/6 ⇒ 6x - 5y = -3 ... (2)<br>Multiply (1)×6 and (2)×11: 66x - 54y = -24; 66x - 55y = -33.<br>Subtract: <b>y = 9</b> ⇒ 6x = 42 ⇒ <b>x = 7</b>.</div><span class='ans-box'>7/9</span>",
        teacherNote: "Verify: (7+2)/(9+2) = 9/11 ✓ and (7+3)/(9+3) = 10/12 = 5/6 ✓!",
        practice: { q: "A fraction becomes 1/3 if 1 is subtracted from numerator, 1/4 if 8 is added to denominator. Find it.", ans: "<b>5/12</b>." },
        steps: [{ badge: "Cross Multiply", html: "11x - 9y = -4, 6x - 5y = -3" }, { badge: "Solve", html: "<b>x = 7, y = 9 ⇒ 7/9</b>" }]
      },
      {
        id: "c3_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q28. The ratio of incomes of two persons is 9 : 7 and their expenditures are in ratio 4 : 3. If each saves ₹2000 per month, find their monthly incomes.",
        ans: "<div class='step-line'>Let incomes = 9x, 7x and expenditures = 4y, 3y.<br>9x - 4y = 2000 ... (1)<br>7x - 3y = 2000 ... (2)<br>Multiply (1)×3 and (2)×4: 27x - 12y = 6000; 28x - 12y = 8000.<br>Subtract: <b>x = 2000</b>.</div><span class='ans-box'>₹18,000 and ₹14,000</span>",
        teacherNote: "Use two different ratio letters (x for income, y for expenditure)! Multiplying x = 2000 back gives 9x = ₹18,000 and 7x = ₹14,000.",
        practice: { q: "Find their monthly expenditures too.", ans: "4y = 18000 - 2000 = 16000 ⇒ y = 4000 ⇒ <b>₹16,000 and ₹12,000</b>." },
        steps: [{ badge: "Set Equations", html: "9x - 4y = 2000, 7x - 3y = 2000" }, { badge: "Solve x", html: "x = 2000 ⇒ <b>₹18,000, ₹14,000</b>" }]
      },
      {
        id: "c3_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q29. Find the values of a and b for which 2x + 3y = 7 and (a - b)x + (a + b)y = 3a + b - 2 have infinitely many solutions.",
        ans: "<div class='step-line'>2/(a - b) = 3/(a + b) = 7/(3a + b - 2).<br>From first two: 2a + 2b = 3a - 3b ⇒ <b>a = 5b</b> ... (1)<br>From last two: 9a + 3b - 6 = 7a + 7b ⇒ 2a - 4b = 6 ⇒ a - 2b = 3 ... (2)<br>Put a = 5b in (2): 3b = 3 ⇒ <b>b = 1</b>, <b>a = 5</b>.</div><span class='ans-box'>a = 5, b = 1</span>",
        teacherNote: "Verify: 2/4 = 3/6 = 7/14 = 1/2 ✓!",
        practice: { q: "Find a, b so x + 2y = 1 and (a - b)x + (a + b)y = a + b - 2 have infinite solutions.", ans: "<b>a = 3, b = 1</b>." },
        steps: [{ badge: "First Pair", html: "a = 5b" }, { badge: "Second Pair", html: "3b = 3 ⇒ <b>b = 1, a = 5</b>" }]
      },
      {
        id: "c3_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q30. Solve: 0.2x + 0.3y = 1.3 and 0.4x + 0.5y = 2.3.",
        ans: "<div class='step-line'>Multiply both equations by 10: 2x + 3y = 13 and 4x + 5y = 23.<br>Multiply Eq(1) by 2: 4x + 6y = 26. Subtract Eq(2): <b>y = 3</b>.<br>Put y = 3: 2x + 9 = 13 ⇒ <b>x = 2</b>.</div><span class='ans-box'>x = 2, y = 3</span>",
        teacherNote: "Multiply decimal equations by 10 right away — turns them into super easy integers!",
        practice: { q: "Solve 0.5x + 0.2y = 1.6 and 0.2x + 0.5y = 1.9.", ans: "<b>x = 2, y = 3</b>." },
        steps: [{ badge: "Clear Decimals", html: "2x+3y=13, 4x+5y=23" }, { badge: "Solve", html: "<b>x = 2, y = 3</b>" }]
      },

      /* ==================== PART D – 4 MARK WORD PROBLEMS & CASE STUDY (10) ==================== */
      {
        id: "c3_q31", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        videoUrl: "https://youtu.be/FBmxwUu_eA0?si=rL8u5aBPjwxr_qYw",
        q: "Q31. The sum of the digits of a two-digit number is 9. Nine times this number is twice the number obtained by reversing the digits. Find the number.",
        ans: "<div class='step-line'>x + y = 9; 9(10x + y) = 2(10y + x) ⇒ 88x = 11y ⇒ y = 8x.<br>x + 8x = 9 ⇒ x = 1, y = 8 ⇒ <b>18</b>.</div><span class='ans-box'>18</span>",
        teacherNote: "Check: 9 × 18 = 162 = 2 × 81 ✓.",
        practice: { q: "Sum of digits of a 2-digit number is 8; adding 18 reverses digits. Find it.", ans: "<b>35</b>." },
        steps: [
          {
            badge: "Step 1: Place-Value Form of a 2-Digit Number",
            html: "<div class='bb-factor-box'>Let tens digit = <b>x</b>, units digit = <b>y</b><br>Example (36 = 3×10 + 6×1):<br>• Original number = <b>10x + y</b><br>• Reversed number = <b>10y + x</b></div>",
            note: "Just as 36 equals 3 × 10 + 6 × 1, always expand digits by place value (10 × tens + units).",
            speech: "Let the tens digit be x and the units digit be y. Think of place value like 36 equals 3 times 10 plus 6. So the original two-digit number is 10 x plus y, and the reversed number is 10 y plus x."
          },
          {
            badge: "Step 2: Frame Equation (1) from Sum of Digits",
            html: "<div class='bb-factor-box'>Sum of the digits = 9<br><span class='bb-ans-pill'>x + y = 9 &nbsp;...(1)</span></div>",
            note: "Keep the digit-sum equation x + y = 9 ready as Equation (1).",
            speech: "The first condition says the sum of the digits is 9. So Equation 1 is simply x plus y equals 9."
          },
          {
            badge: "Step 3: Frame Condition 2 (9 × Original = 2 × Reversed)",
            html: "<div class='bb-factor-box'>9(10x + y) = 2(10y + x)<br>Expand both sides: <b>90x + 9y = 20y + 2x</b></div>",
            note: "Multiply 9 carefully into BOTH 10x and y, and 2 into BOTH 10y and x.",
            speech: "The second condition says 9 times the original number equals twice the reversed number. Write 9 into 10 x plus y equals 2 into 10 y plus x, giving 90 x plus 9 y equals 20 y plus 2 x."
          },
          {
            badge: "Step 4: Simplify to Equation (2) (y = 8x)",
            html: "<div class='bb-factor-box'>90x − 2x + 9y − 20y = 0<br>88x − 11y = 0 ⇒ divide by 11:<br><b>8x − y = 0 &nbsp;...(2)</b> ⇒ <span class='bb-ans-pill'>y = 8x</span></div>",
            note: "Dividing 88x − 11y = 0 by 11 simplifies immediately to 8x − y = 0, so y = 8x!",
            speech: "Bring all terms to the left: 90 x minus 2 x plus 9 y minus 20 y equals zero, giving 88 x minus 11 y equals zero. Divide through by 11 to get Equation 2: 8 x minus y equals zero, which means y equals 8 x."
          },
          {
            badge: "Step 5: Substitute y = 8x into Eq (1) to Find x & y",
            html: "<div class='bb-factor-box'>x + y = 9 ⇒ x + 8x = 9<br>9x = 9 ⇒ <span class='bb-ans-pill'>x = 1</span><br>y = 8x = 8(1) ⇒ <span class='bb-ans-pill'>y = 8</span></div>",
            note: "One-line substitution finds x = 1 first, then y = 8 immediately!",
            speech: "Now substitute y equals 8 x into Equation 1. That gives x plus 8 x equals 9, so 9 x equals 9 and x equals 1. Then y equals 8 times 1, which is 8."
          },
          {
            badge: "Step 6: Assemble Original Number & Check",
            html: "<div class='bb-factor-box'>Original number = 10x + y = 10(1) + 8 = <span class='bb-ans-pill'>18</span></div><div class='bb-sub-ans'>Check: 1 + 8 = 9 ✓ and 9 × 18 = 162 = 2 × 81 ✓</div>",
            note: "Always assemble 10x + y to get 18 (don't swap the digits to 81!).",
            speech: "Finally, put x equals 1 and y equals 8 into 10 x plus y to get 18. Check: 9 times 18 is 162, which equals 2 times 81. So the required number is 18."
          }
        ]
      },
      {
        id: "c3_q32", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        videoUrl: "https://youtu.be/HwBxeTOwUak?si=NBMafEggPyiFrZMH",
        q: "Q32. Taxi charges consist of a fixed charge plus a per-km charge. For 10 km, the charge is ₹105; for 15 km, ₹155. Find: (i) fixed charge &amp; rate/km, (ii) charge for 25 km.",
        ans: "<div class='step-line'>x + 10y = 105 ... (1)<br>x + 15y = 155 ... (2)<br>Subtract: 5y = 50 ⇒ <b>y = ₹10/km</b>; x = 105 - 100 = <b>₹5 fixed</b>.</div><div class='step-line'><b>(ii)</b> For 25 km: 5 + 25(10) = <b>₹255</b>.</div><span class='ans-box'>Fixed ₹5 • ₹10/km • 25 km = ₹255</span>",
        teacherNote: "Fixed + variable charge models are CBSE's favourite Case Study (taxi, hostel mess, library fine!).",
        practice: { q: "A lending library charges fixed fee for 3 days + daily fine thereafter. Saritha paid ₹27 for 7 days; Susy paid ₹21 for 5 days. Find fixed fee &amp; daily charge.", ans: "x + 4y = 27, x + 2y = 21 ⇒ <b>Fixed ₹15, ₹3/day</b>." },
        steps: [
          {
            badge: "Step 1: Define Fixed & Per-km Charges",
            html: "<div class='bb-factor-box'>When hiring a taxi, the meter starts with a fixed charge plus a per-km rate.<br>• Fixed charges = <b>₹x</b><br>• Charge per km = <b>₹y</b></div>",
            note: "Fixed charge ₹x is paid once in every ride regardless of distance covered.",
            speech: "Let us understand how taxi fares work. When you hire a taxi, there is a fixed charge paid once, plus an extra charge for every kilometre travelled. So let fixed charges be x rupees and charge per kilometre be y rupees."
          },
          {
            badge: "Step 2: Equation (1) for 10 km Journey (₹105)",
            html: "<div class='bb-factor-box'>Fixed charge + (10 km × ₹y) = ₹105<br><span class='bb-ans-pill'>x + 10y = 105 &nbsp;...(1)</span></div>",
            note: "Fixed x stays unmultiplied; only the 10 km variable distance multiplies by y.",
            speech: "For the first journey of 10 kilometres, the total charge paid is 105 rupees. Adding fixed charge x and 10 times y gives Equation 1: x plus 10 y equals 105."
          },
          {
            badge: "Step 3: Equation (2) for 15 km Journey (₹155)",
            html: "<div class='bb-factor-box'>Fixed charge + (15 km × ₹y) = ₹155<br><span class='bb-ans-pill'>x + 15y = 155 &nbsp;...(2)</span></div>",
            note: "Both equations have coefficient 1 on x — perfect for elimination!",
            speech: "For the second journey of 15 kilometres, the charge paid is 155 rupees. So Equation 2 is x plus 15 y equals 155."
          },
          {
            badge: "Step 4: Eliminate x by Direct Subtraction",
            html: "<div class='bb-factor-box'>&nbsp;&nbsp;x + 10y = 105 &nbsp;...(1)<br>−(x + 15y = 155) ...(2)<br>───────────────────<br>−5y = −50 ⇒ y = 50 / 5 = <span class='bb-ans-pill'>₹10 per km</span></div>",
            note: "Flip all signs of the bottom row (−, −, −) so x cancels cleanly, leaving −5y = −50!",
            speech: "Solve using the elimination method by subtracting Equation 2 directly from Equation 1. Changing the signs cancels x, leaving minus 5 y equals minus 50. Dividing gives y equals 10 rupees per kilometre."
          },
          {
            badge: "Step 5: Put y = 10 in Eq (1) to Find Fixed Charge",
            html: "<div class='bb-factor-box'>x + 10(10) = 105<br>x = 105 − 100 ⇒ <span class='bb-ans-pill'>x = ₹5</span></div><div class='bb-sub-ans'>Fixed charges = ₹5 • Charge per km = ₹10</div>",
            note: "Quick check for 15 km: ₹5 + 15 × ₹10 = ₹155 ✓!",
            speech: "Put y equals 10 back into Equation 1: x plus 10 times 10 equals 105, so x equals 105 minus 100, which gives fixed charge x equals 5 rupees."
          },
          {
            badge: "Step 6: Calculate Fare for 25 km",
            html: "<div class='bb-factor-box'>Charge for 25 km = x + 25y<br>= 5 + 25 × 10 = 5 + 250 = <span class='bb-ans-pill'>₹255</span></div><div class='bb-sub-ans'>Answer: Fixed ₹5 • Rate ₹10/km • 25 km Fare = ₹255 ✓</div>",
            note: "Do not forget the second sub-question asking for the 25 km fare!",
            speech: "Finally, calculate the fare for 25 kilometres: x plus 25 y equals 5 plus 25 times 10, which is 5 plus 250, equals 255 rupees."
          }
        ]
      },
      {
        id: "c3_q33", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        videoUrl: "https://youtube.com/shorts/SY1KgiRwZ1Y?si=7eOjFTA453CLdlRZ",
        q: "Q33. Meena withdrew ₹2000 from a bank in ₹50 and ₹100 notes only. She got 25 notes in total. Find how many notes of each kind she received.",
        ans: "<div class='step-line'>x + y = 25 ... (1)<br>50x + 100y = 2000 ⇒ divide by 50: x + 2y = 40 ... (2)<br>Subtract (1) from (2): <b>y = 15</b> (₹100 notes); x = 25 - 15 = <b>10</b> (₹50 notes).</div><span class='ans-box'>10 notes of ₹50 • 15 notes of ₹100</span>",
        teacherNote: "Divide money equation by 50 immediately! Check: 10×50 + 15×100 = 500 + 1500 = ₹2000 ✓.",
        practice: { q: "A purse has 20 coins of ₹2 and ₹5 worth ₹64. Find count of each.", ans: "x + y = 20, 2x + 5y = 64 ⇒ <b>12 coins of ₹2, 8 coins of ₹5</b>." },
        steps: [
          {
            badge: "Step 1: Assign Variables for Both Note Types",
            html: "<div class='bb-factor-box'>Let Meena receive:<br>• Number of ₹50 notes = <b>x</b><br>• Number of ₹100 notes = <b>y</b></div>",
            note: "Let x and y represent the COUNTS of each denomination, not their rupee value.",
            speech: "Let the number of 50 rupee notes Meena received be x, and the number of 100 rupee notes be y."
          },
          {
            badge: "Step 2: Frame Count & Amount Equations (ATQ)",
            html: "<div class='bb-factor-box'>(1) Total notes = 25 ⇒ <b>x + y = 25</b><br>(2) Total money = ₹2000 ⇒ <b>50x + 100y = 2000</b></div>",
            note: "Equation (1) tracks total note count (25); Equation (2) tracks total rupee amount (₹2000).",
            speech: "According to the question, she got 25 notes in all, so x plus y equals 25. The total amount is 2000 rupees, so Equation 2 is 50 x plus 100 y equals 2000."
          },
          {
            badge: "Step 3: Multiply Eq (1) by 50 to Match x-Coefficients",
            html: "<div class='bb-factor-box'>Multiply 50(x + y = 25):<br><span class='bb-ans-pill'>50x + 50y = 1250</span></div>",
            note: "Multiplying Equation (1) by 50 makes both equations start with 50x (or you may divide Eq 2 by 50!).",
            speech: "To eliminate x, multiply Equation 1 by 50. That gives 50 x plus 50 y equals 1250."
          },
          {
            badge: "Step 4: Subtract to Find y (₹100 Notes)",
            html: "<div class='bb-factor-box'>&nbsp;&nbsp;50x + 50y &nbsp;= 1250<br>−(50x + 100y = 2000)<br>───────────────────<br>−50y = −750 ⇒ <span class='bb-ans-pill'>y = 15</span></div>",
            note: "750 ÷ 50 = 15 gives the exact count of ₹100 notes.",
            speech: "Subtract 50 x plus 100 y equals 2000 from 50 x plus 50 y equals 1250. The 50 x terms cancel, leaving minus 50 y equals minus 750, so y equals 15."
          },
          {
            badge: "Step 5: Put y = 15 in x + y = 25 to Find x",
            html: "<div class='bb-factor-box'>x + 15 = 25<br>x = 25 − 15 ⇒ <span class='bb-ans-pill'>x = 10</span></div>",
            note: "Quick mental arithmetic: 25 − 15 = 10 notes of ₹50!",
            speech: "Substitute y equals 15 back into x plus y equals 25. We get x equals 25 minus 15, so x equals 10."
          },
          {
            badge: "Step 6: Final Statement & Bank Cash Check",
            html: "<div class='bb-factor-box'>Meena received <span class='bb-ans-pill'>10 notes of ₹50</span> and <span class='bb-ans-pill'>15 notes of ₹100</span></div><div class='bb-sub-ans'>Check: 10(₹50) + 15(₹100) = ₹500 + ₹1500 = ₹2000 ✓</div>",
            note: "10 + 15 = 25 notes totalling ₹2000 — 100% verified!",
            speech: "Therefore, Meena received 10 notes of 50 rupees and 15 notes of 100 rupees. Checking gives 500 plus 1500 equals 2000 rupees."
          }
        ]
      },
      {
        id: "c3_q34", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        videoUrl: "https://youtu.be/ivnPNwEPND4?si=h1o49j37DW2iXLrT",
        q: "Q34. Yash scored 40 marks in a test, getting 3 marks for each right answer and losing 1 mark for each wrong answer. Had 4 marks been awarded for right and 2 deducted for wrong, he would have scored 50. How many questions were in the test?",
        ans: "<div class='step-line'>3x - y = 40 ... (1)<br>4x - 2y = 50 ⇒ 2x - y = 25 ... (2)<br>Subtract (2) from (1): <b>x = 15</b> (right); y = 45 - 40 = <b>5</b> (wrong).<br>Total questions = 15 + 5 = <b>20</b>.</div><span class='ans-box'>20 questions</span>",
        teacherNote: "Don't stop at x = 15! Add right + wrong = <b>20 total questions</b>!",
        practice: { q: "Verify Yash's score under the second rule for x = 15, y = 5.", ans: "4(15) - 2(5) = 60 - 10 = <b>50 ✓</b>." },
        steps: [
          {
            badge: "Step 1: Define Right (x) & Wrong (y) Questions",
            html: "<div class='bb-factor-box'>• Right answers = <b>x</b><br>• Wrong answers = <b>y</b><br>Total questions in test = <b>x + y</b></div>",
            note: "Keep our final goal visible right away: Total questions = x + y!",
            speech: "Assume Yash answered x questions correctly and y questions incorrectly. Then the total number of questions in the test equals x plus y."
          },
          {
            badge: "Step 2: Case 1 (+3 Right, −1 Wrong = 40 Marks)",
            html: "<div class='bb-factor-box'>x × 3 + y × (−1) = 40<br><span class='bb-ans-pill'>3x − y = 40 &nbsp;...(1)</span></div>",
            note: "Subtracting 1 mark per wrong answer gives y × (−1) = −y.",
            speech: "In the first case, he gets 3 marks for each right answer and loses 1 mark for each wrong answer, scoring 40 marks. So x times 3 plus y times minus 1 equals 40, giving Equation 1: 3 x minus y equals 40."
          },
          {
            badge: "Step 3: Case 2 (+4 Right, −2 Wrong = 50 Marks)",
            html: "<div class='bb-factor-box'>x × 4 + y × (−2) = 50 ⇒ 4x − 2y = 50<br>Factor 2: 2(2x − y) = 50 ⇒ <span class='bb-ans-pill'>2x − y = 25 &nbsp;...(2)</span></div>",
            note: "Divide 4x − 2y = 50 by 2 immediately so both equations contain −y!",
            speech: "In the second case, 4 marks for each right answer minus 2 marks for each wrong answer gives 50 marks, so 4 x minus 2 y equals 50. Dividing both sides by 2 simplifies it to Equation 2: 2 x minus y equals 25."
          },
          {
            badge: "Step 4: Eliminate y by Subtracting Equations",
            html: "<div class='bb-factor-box'>&nbsp;&nbsp;2x − y = 25 &nbsp;...(2)<br>−(3x − y = 40) ...(1)<br>───────────────────<br>−x = −15 ⇒ <span class='bb-ans-pill'>x = 15</span></div>",
            note: "Subtracting flips signs to (−, +, −), cancelling −y and +y instantly!",
            speech: "Write Equation 2 and Equation 1 together and subtract. Changing signs cancels y and gives minus x equals minus 15, so x equals 15 right answers."
          },
          {
            badge: "Step 5: Substitute x = 15 to Find Wrong Answers (y)",
            html: "<div class='bb-factor-box'>3(15) − y = 40 ⇒ 45 − y = 40<br>45 − 40 = y ⇒ <span class='bb-ans-pill'>y = 5</span></div>",
            note: "Check Case 2: 4(15) − 2(5) = 60 − 10 = 50 ✓!",
            speech: "Put x equals 15 into Equation 1: 45 minus y equals 40, so y equals 45 minus 40, which is 5 incorrect answers."
          },
          {
            badge: "Step 6: Total Questions (x + y) & Check",
            html: "<div class='bb-factor-box'>Total Questions = x + y = 15 + 5 = <span class='bb-ans-pill'>20 questions</span></div><div class='bb-sub-ans'>Check: 3(15) − 5 = 40 ✓ • 4(15) − 2(5) = 50 ✓</div>",
            note: "Never stop at x = 15 — add x + y = 20 total questions!",
            speech: "Therefore, total questions in the test equals x plus y, which is 15 plus 5, equals 20 questions."
          }
        ]
      },
      {
        id: "c3_q35", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        videoUrl: "https://youtu.be/Ozl2PuubnAc?si=ZAMuLav0bn_hFI1i",
        q: "Q35. Places A and B are 100 km apart on a highway. One car starts from A and another from B at the same time. If they travel in the same direction, they meet in 5 hours; if towards each other, they meet in 1 hour. Find their speeds.",
        ans: "<div class='step-line'>Same direction: AC − BC = AB ⇒ 5x − 5y = 100 ⇒ x − y = 20 ... (1)<br>Opposite direction: AC + BC = AB ⇒ x + y = 100 ... (2)<br>Add: 2x = 120 ⇒ <b>x = 60 km/h</b>; <b>y = 40 km/h</b>.</div><span class='ans-box'>60 km/h and 40 km/h</span>",
        teacherNote: "Draw the two line-segment diagrams (`AC − BC = AB` for same direction in 5 hr, and `AC + BC = AB` for opposite direction in 1 hr) with Distance = Speed × Time!",
        practice: { q: "If A and B are 120 km apart and cars meet in 6 hrs (same dir) or 1 hr (opposite dir), find speeds.", ans: "x - y = 20, x + y = 120 ⇒ <b>70 km/h and 50 km/h</b>." },
        steps: [
          {
            badge: "Step 1: Assign Speeds of Cars from A and B",
            html: "<div class='bb-factor-box'>Distance AB = <b>100 km</b><br>• Speed of car starting from A = <b>x km/hr</b><br>• Speed of car starting from B = <b>y km/hr</b></div>",
            note: "Use Distance = Speed × Time (D = S × T) for both meeting cases.",
            speech: "Let the speed of the car starting from place A be x kilometres per hour, and the speed of the car starting from place B be y kilometres per hour, where A and B are 100 kilometres apart."
          },
          {
            badge: "Step 2: Case I — Same Direction (Meet at C in 5 hrs)",
            html: "<div class='bb-factor-box'>Line: A ──100 km──▶ B ────▶ C &nbsp;(5 hours)<br>D = S × T ⇒ AC = <b>5x</b>, &nbsp;BC = <b>5y</b><br>From diagram: <b>AC − BC = AB</b> ⇒ 5x − 5y = 100<br>Divide by 5: <span class='bb-ans-pill'>x − y = 20 &nbsp;...(1)</span></div>",
            note: "Because car A catches up to car B at point C beyond B, AC minus BC equals AB (100 km)!",
            speech: "In Case 1, both cars travel in the same direction and meet beyond B at point C after 5 hours. Distance A C is 5 x and B C is 5 y. From the line diagram, A C minus B C equals A B, so 5 x minus 5 y equals 100. Dividing both sides by 5 gives Equation 1: x minus y equals 20."
          },
          {
            badge: "Step 3: Case II — Towards Each Other (Meet at C in 1 hr)",
            html: "<div class='bb-factor-box'>Line: A ──▶ C ◀── B &nbsp;(1 hour)<br>D = S × T ⇒ AC = <b>1x</b>, &nbsp;BC = <b>1y</b><br>From diagram: <b>AC + BC = AB</b> ⇒ <span class='bb-ans-pill'>x + y = 100 &nbsp;...(2)</span></div>",
            note: "Travelling towards each other, they meet between A and B so AC + BC = AB!",
            speech: "In Case 2, they travel towards each other and meet between A and B at C after 1 hour. Here A C is 1 x and B C is 1 y. From the diagram, A C plus B C equals A B, giving Equation 2: x plus y equals 100."
          },
          {
            badge: "Step 4: Add Equations (1) & (2) to Find x",
            html: "<div class='bb-factor-box'>&nbsp;&nbsp;x − y = 20 &nbsp;...(1)<br>+ x + y = 100 ...(2)<br>───────────────<br>2x = 120 ⇒ x = 120 / 2 = <span class='bb-ans-pill'>60 km/hr</span></div>",
            note: "−y and +y cancel out immediately on addition!",
            speech: "Add Equation 1 and Equation 2. Minus y and plus y cancel cleanly, giving 2 x equals 120, so x equals 60 kilometres per hour."
          },
          {
            badge: "Step 5: Substitute x = 60 into Eq (1) to Find y",
            html: "<div class='bb-factor-box'>60 − y = 20 ⇒ 60 − 20 = y<br><span class='bb-ans-pill'>y = 40 km/hr</span></div>",
            note: "Check in Eq (2): 60 + 40 = 100 ✓!",
            speech: "Substitute x equals 60 into Equation 1: 60 minus y equals 20, so y equals 60 minus 20, which gives 40 kilometres per hour."
          },
          {
            badge: "Step 6: Final Answer Statement",
            html: "<div class='bb-factor-box'>• Speed of car from place A = <span class='bb-ans-pill'>60 km/hr</span><br>• Speed of car from place B = <span class='bb-ans-pill'>40 km/hr</span></div><div class='bb-sub-ans'>Check: 5(60) − 5(40) = 300 − 200 = 100 km ✓</div>",
            note: "In 5 hrs car A goes 300 km and car B goes 200 km (difference = 100 km)!",
            speech: "Therefore, the speed of the car from place A is 60 kilometres per hour, and from place B is 40 kilometres per hour."
          }
        ]
      },
      {
        id: "c3_q36", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        videoUrl: "https://youtu.be/BTJROcxmUsg?si=XlIun0R2Y1G7tA4f",
        q: "Q36. In a cyclic quadrilateral ABCD, ∠A = (2x + 4)°, ∠B = (y + 3)°, ∠C = (2y + 10)°, ∠D = (4x - 5)°. Find all four angles.",
        ans: "<div class='step-line'>Opposite angles of a cyclic quadrilateral sum to 180°:<br>∠A + ∠C = 180° ⇒ 2x + 2y + 14 = 180 ⇒ x + y = 83 ... (1)<br>∠B + ∠D = 180° ⇒ 4x + y - 2 = 180 ⇒ 4x + y = 182 ... (2)<br>Subtract: 3x = 99 ⇒ <b>x = 33</b>; y = 83 - 33 = <b>50</b>.</div><span class='ans-box'>∠A=70°, ∠B=53°, ∠C=110°, ∠D=127°</span>",
        teacherNote: "Double-check sums: 70° + 110° = 180° ✓ and 53° + 127° = 180° ✓! (In the video, the quadrilateral is labelled PQRS instead of ABCD — exact same equations &amp; answers.)",
        practice: { q: "In ΔABC, ∠C = 3∠B = 2(∠A + ∠B). Find ∠A, ∠B, ∠C.", ans: "∠C + ∠A + ∠B = 180 ⇒ ∠C = 120°, ∠B = 40°, ∠A = <b>20°</b>." },
        steps: [
          {
            badge: "Step 1: Key Concept — Opposite Angles Sum to 180°",
            html: "<div class='bb-factor-box'>Sum of opposite angles of a cyclic quadrilateral = <b>180°</b><br>• <b>∠A + ∠C = 180°</b> &nbsp;(video labels cyclic quad PQRS: ∠P + ∠R = 180°)<br>• <b>∠B + ∠D = 180°</b> &nbsp;(∠Q + ∠S = 180°)</div>",
            note: "Draw the circle with inscribed quadrilateral first — opposite pairs are (A, C) and (B, D).",
            speech: "Recall the key property of a cyclic quadrilateral: opposite angles add up to 180 degrees. Whether labelled A B C D or P Q R S as in the video, angle A plus angle C equals 180 degrees, and angle B plus angle D equals 180 degrees."
          },
          {
            badge: "Step 2: Equation (1) from ∠A + ∠C = 180°",
            html: "<div class='bb-factor-box'>(2x + 4)° + (2y + 10)° = 180°<br>2x + 2y = 180 − 14 = 166<br>Divide by 2: <span class='bb-ans-pill'>x + y = 83 &nbsp;...(i)</span></div>",
            note: "Combine 4 + 10 = 14, subtract from 180 to get 166, then divide by 2 cleanly!",
            speech: "Substitute angles A and C: 2 x plus 4 plus 2 y plus 10 equals 180. That gives 2 x plus 2 y equals 180 minus 14, which is 166. Dividing by 2 gives Equation 1: x plus y equals 83."
          },
          {
            badge: "Step 3: Equation (2) from ∠B + ∠D = 180°",
            html: "<div class='bb-factor-box'>(y + 3)° + (4x − 5)° = 180°<br>4x + y − 2 = 180 ⇒ 4x + y = 180 + 2<br><span class='bb-ans-pill'>4x + y = 182 &nbsp;...(ii)</span></div>",
            note: "+3 and −5 combine to −2; moving −2 to the right gives 182.",
            speech: "Next add angles B and D: y plus 3 plus 4 x minus 5 equals 180. Combining 3 minus 5 gives minus 2, and moving it to the right gives Equation 2: 4 x plus y equals 182."
          },
          {
            badge: "Step 4: Eliminate y (Subtract Eq (i) from Eq (ii))",
            html: "<div class='bb-factor-box'>(4x + y) − (x + y) = 182 − 83<br>3x = 99 ⇒ x = 99 / 3 = <span class='bb-ans-pill'>33</span></div>",
            note: "Both equations have +y, so subtracting immediately leaves 3x = 99!",
            speech: "Subtract Equation 1 from Equation 2. The y terms cancel, leaving 3 x equals 99, so x equals 99 divided by 3, which is 33."
          },
          {
            badge: "Step 5: Substitute x = 33 in Eq (i) to Find y",
            html: "<div class='bb-factor-box'>33 + y = 83 ⇒ y = 83 − 33 = <span class='bb-ans-pill'>50</span></div>",
            note: "Check in Eq (ii): 4(33) + 50 = 132 + 50 = 182 ✓!",
            speech: "Substitute x equals 33 back into Equation 1: 33 plus y equals 83, giving y equals 50."
          },
          {
            badge: "Step 6: Compute All 4 Angles & Verify Opposite Sums",
            html: "<div class='bb-factor-box'>• ∠A = 2(33) + 4 = <span class='bb-ans-pill'>70°</span><br>• ∠B = 50 + 3 = <span class='bb-ans-pill'>53°</span><br>• ∠C = 2(50) + 10 = <span class='bb-ans-pill'>110°</span><br>• ∠D = 4(33) − 5 = <span class='bb-ans-pill'>127°</span></div><div class='bb-sub-ans'>Verify: 70° + 110° = 180° ✓ • 53° + 127° = 180° ✓</div>",
            note: "Don't stop at x = 33, y = 50 — always compute all four angles and check both 180° sums!",
            speech: "Finally, calculate all four angles: angle A is 70 degrees, angle B is 53 degrees, angle C is 110 degrees, and angle D is 127 degrees. Both opposite pairs add up to 180 degrees."
          }
        ]
      },
      {
        id: "c3_q37", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        videoUrl: "https://youtu.be/awiBd2jp4_8?si=k-MEBgttg9vrRZf_",
        q: "Q37. The area of a rectangle reduces by 9 sq. units if length decreases by 5 and breadth increases by 3. If length increases by 3 and breadth by 2, area increases by 67 sq. units. Find its dimensions.",
        ans: "<div class='step-line'>(x - 5)(y + 3) = xy - 9 ⇒ 3x - 5y = 6 ... (1)<br>(x + 3)(y + 2) = xy + 67 ⇒ 2x + 3y = 61 ... (2)<br>Multiply (1)×2 and (2)×3: 6x - 10y = 12; 6x + 9y = 183.<br>Subtract: 19y = 171 ⇒ <b>y = 9</b>; 3x = 51 ⇒ <b>x = 17</b>.</div><span class='ans-box'>Length = 17 units, Breadth = 9 units</span>",
        teacherNote: "The <b>xy term cancels out</b> from both sides immediately, leaving clean linear equations!",
        practice: { q: "Verify area change for 17 × 9 = 153 when L→12, B→12.", ans: "12 × 12 = 144 = 153 - 9 ✓!" },
        steps: [
          {
            badge: "Step 1: Reference Anchor — Original Rectangle Area",
            html: "<div class='bb-factor-box'>Let Length = <b>x</b>, Breadth = <b>y</b><br>Area = length × breadth ⇒ <span class='bb-ans-pill'>Original Area = xy</span></div>",
            note: "Both scenarios compare their new area back to the reference anchor xy.",
            speech: "Let the original length of the rectangle be x and breadth be y. Then our reference anchor is the original area, which equals x y."
          },
          {
            badge: "Step 2: Scenario 1 — Length (x − 5), Breadth (y + 3)",
            html: "<div class='bb-factor-box'>(x − 5)(y + 3) = xy − 9<br>Cancel xy: 3x − 5y − 15 = −9 ⇒ 3x − 5y = 15 − 9<br><span class='bb-ans-pill'>3x − 5y = 6 &nbsp;(Equation 1)</span></div>",
            note: "Because xy appears on both sides, −xy cancels it completely!",
            speech: "In scenario 1, new length is x minus 5 and new breadth is y plus 3, reducing area by 9. Expanding gives x y plus 3 x minus 5 y minus 15 equals x y minus 9. Cancel x y from both sides to get Equation 1: 3 x minus 5 y equals 6."
          },
          {
            badge: "Step 3: Scenario 2 — Length (x + 3), Breadth (y + 2)",
            html: "<div class='bb-factor-box'>(x + 3)(y + 2) = xy + 67<br>FOIL: xy + 2x + 3y + 6 = xy + 67<br><span class='bb-ans-pill'>2x + 3y = 61 &nbsp;(Equation 2)</span></div>",
            note: "Cancel xy and move +6 to the right (67 − 6 = 61) cleanly.",
            speech: "In scenario 2, both dimensions increase: x plus 3 into y plus 2 equals x y plus 67. Expanding by FOIL gives x y plus 2 x plus 3 y plus 6 equals x y plus 67. Cancelling x y gives Equation 2: 2 x plus 3 y equals 61."
          },
          {
            badge: "Step 4: Equalize x-Coefficients via LCM(3, 2) = 6",
            html: "<div class='bb-factor-box'>• Eq(1) × 2: <b>6x − 10y = 12</b><br>• Eq(2) × 3: <b>6x + 9y = 183</b></div>",
            note: "Watch out: multiply the right-hand constants (6×2 = 12 and 61×3 = 183) too!",
            speech: "Next match the x coefficients using LCM of 3 and 2, which is 6. Multiply Equation 1 by 2 to get 6 x minus 10 y equals 12, and Equation 2 by 3 to get 6 x plus 9 y equals 183. Remember to multiply the right-hand constants as well."
          },
          {
            badge: "Step 5: Solve Linear System for y & Back-Substitute x",
            html: "<div class='bb-factor-box'>(6x + 9y) − (6x − 10y) = 183 − 12<br>19y = 171 ⇒ <span class='bb-ans-pill'>y = 9</span><br>Put y = 9 in 3x − 5y = 6: 3x = 51 ⇒ x = 51 / 3 = <span class='bb-ans-pill'>17</span></div>",
            note: "9y − (−10y) = 19y, and 171 ÷ 19 = 9 exact!",
            speech: "Subtracting eliminates 6 x and gives 19 y equals 171, so y equals 9. Substitute y equals 9 back into Equation 1: 3 x minus 45 equals 6, so 3 x equals 51 and x equals 17."
          },
          {
            badge: "Step 6: Final Dimensions & Area Check",
            html: "<div class='bb-factor-box'>Length (x) = <span class='bb-ans-pill'>17 units</span> • Breadth (y) = <span class='bb-ans-pill'>9 units</span></div><div class='bb-sub-ans'>Area = 17 × 9 = 153 • New areas: 12×12 = 144 (153−9 ✓) &amp; 20×11 = 220 (153+67 ✓)</div>",
            note: "Both area checks match 144 = 153 − 9 and 220 = 153 + 67!",
            speech: "Therefore, Length equals 17 units and Breadth equals 9 units, giving an original area of 153 square units."
          }
        ]
      },
      {
        id: "c3_q38", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        videoUrl: "https://youtu.be/PSIpoiYT8dk?si=g9KWawO8gDcbL-1M",
        q: "Q38. Half the perimeter of a rectangular park is 36 m. The length is 4 m more than breadth. Find: (i) linear equations, (ii) dimensions, (iii) area of park.",
        ans: "<div class='step-line'><b>(i)</b> l + b = 36, l - b = 4.<br><b>(ii)</b> l = 20 m, b = 16 m.<br><b>(iii)</b> Area = 20 × 16 = <b>320 m²</b>.</div><span class='ans-box'>20 m × 16 m • Area = 320 m²</span>",
        teacherNote: "Three quick sub-parts — typical Section E Case Study format!",
        practice: { q: "If perimeter of fencing costs ₹50/m, find fencing cost of this park.", ans: "72 × 50 = <b>₹3600</b>." },
        steps: [
          {
            badge: "Step 1: Define Length (x) & Width (y)",
            html: "<div class='bb-factor-box'>Let length of rectangular garden/park = <b>x</b> (or l)<br>Let width / breadth = <b>y</b> (or b)<br>Perimeter = <b>2(x + y)</b></div>",
            note: "You can name the variables (x, y) for graphing or (l, b) — both represent length & breadth!",
            speech: "Let the length of the rectangular park be x and the width be y, so the perimeter equals 2 into x plus y."
          },
          {
            badge: "Step 2: (i) Frame Both Linear Equations",
            html: "<div class='bb-factor-box'>• Length is 4 m more than width: <b>x = y + 4</b> &nbsp;(or x − y = 4)<br>• Half perimeter = 36 m: ½ × 2(x + y) = 36 ⇒ <span class='bb-ans-pill'>x + y = 36</span></div>",
            note: "Notice ½ × 2 cancels immediately in the half-perimeter condition!",
            speech: "First, since length is 4 metres more than width, Equation 1 is x equals y plus 4. Second, half the perimeter equals 36, so half into 2 into x plus y equals 36, simplifying to Equation 2: x plus y equals 36."
          },
          {
            badge: "Step 3: Points Table for Line 1 (x = y + 4)",
            html: "<div class='bb-factor-box'>• Put y = 0 ⇒ x = 4 → <b>(4, 0)</b><br>• Put y = 4 ⇒ x = 8 → <b>(8, 4)</b><br>• Put y = 16 ⇒ x = 20 → <b>(20, 16)</b></div>",
            note: "Pick easy multiples of 4 so the points plot cleanly on a 4-unit graph scale!",
            speech: "To plot Equation 1, x equals y plus 4: putting y equal to zero gives x equal to 4; putting y equal to 4 gives x equal to 8; and y equal to 16 gives x equal to 20."
          },
          {
            badge: "Step 4: Points Table for Line 2 (x + y = 36)",
            html: "<div class='bb-factor-box'>• Put x = 0 ⇒ 0 + y = 36 → <b>(0, 36)</b><br>• Put x = 36 ⇒ 36 + y = 36 ⇒ y = 0 → <b>(36, 0)</b></div>",
            note: "Setting x = 0 and y = 0 gives the two axis intercepts (0, 36) and (36, 0) instantly!",
            speech: "For Equation 2, x plus y equals 36: putting x equal to zero gives y equals 36, and putting x equal to 36 gives y equal to zero."
          },
          {
            badge: "Step 5: (ii) Plot Lines / Eliminate to Find Dimensions",
            html: "<div class='bb-factor-box'>Plot both lines (scale 4 units): they intersect at <b>(20, 16)</b><br>(Or add x + y = 36 &amp; x − y = 4 ⇒ 2x = 40 ⇒ <b>x = 20 m, y = 16 m</b>)</div><div class='bb-final-row'><span class='bb-ans-pill'>Length = 20 m • Breadth = 16 m</span></div>",
            note: "Use graph intersection (20, 16) as shown in the video — or quick elimination if graphical plotting isn't required!",
            speech: "Plotting both lines on graph paper shows they intersect at point 20 comma 16. Thus, length equals 20 metres and breadth equals 16 metres."
          },
          {
            badge: "Step 6: (iii) Calculate Area of Park",
            html: "<div class='bb-factor-box'>Area = Length × Breadth<br>= 20 × 16 = <span class='bb-ans-pill'>320 m²</span></div><div class='bb-sub-ans'>Check: 20 − 16 = 4 m ✓ and Half perimeter = 20 + 16 = 36 m ✓</div>",
            note: "Don't forget part (iii) asking for Area = 320 m²!",
            speech: "Finally, compute the area of the park: length times breadth equals 20 times 16, which is 320 square metres."
          }
        ]
      },
      {
        id: "c3_q39", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        videoUrl: "https://youtu.be/rMXF-q2il3w?si=5rYVsJppmRLV6W9-",
        q: "Q39. A part of monthly hostel charges is fixed and the rest depends on days food is taken. Student A pays ₹1000 for 20 days; B pays ₹1180 for 26 days. Find fixed charges and daily food cost.",
        ans: "<div class='step-line'>x + 20y = 1000; x + 26y = 1180.<br>Subtract: 6y = 180 ⇒ <b>y = ₹30/day</b>.<br>x = 1000 - 600 = <b>₹400 fixed</b>.</div><span class='ans-box'>Fixed ₹400 • Food ₹30/day</span>",
        teacherNote: "Check B: 400 + 26(30) = 400 + 780 = ₹1180 ✓.",
        practice: { q: "Find how much Student C pays for 30 days.", ans: "400 + 30(30) = <b>₹1300</b>." },
        steps: [
          {
            badge: "Step 1: Define Fixed Hostel & Daily Food Charges",
            html: "<div class='bb-factor-box'>• Let fixed monthly charges = <b>₹x</b><br>• Let cost of food per day = <b>₹y</b></div>",
            note: "Every student pays the fixed ₹x once per month, plus ₹y for each day they take food.",
            speech: "Let the fixed monthly hostel charges be x rupees, and the cost of food per day be y rupees."
          },
          {
            badge: "Step 2: Equation (1) for Student A (20 Days = ₹1000)",
            html: "<div class='bb-factor-box'>Fixed charges + (20 days × ₹y) = ₹1000<br><span class='bb-ans-pill'>x + 20y = 1000 &nbsp;...(1)</span></div>",
            note: "Only the 20 food days multiply by y; fixed charge x is added once.",
            speech: "Student A takes food for 20 days and pays 1000 rupees. So Equation 1 is x plus 20 y equals 1000."
          },
          {
            badge: "Step 3: Equation (2) for Student B (26 Days = ₹1180)",
            html: "<div class='bb-factor-box'>Fixed charges + (26 days × ₹y) = ₹1180<br><span class='bb-ans-pill'>x + 26y = 1180 &nbsp;...(2)</span></div>",
            note: "Since x has coefficient 1 in both equations, elimination is direct!",
            speech: "Student B takes food for 26 days and pays 1180 rupees. So Equation 2 is x plus 26 y equals 1180."
          },
          {
            badge: "Step 4: Subtract Eq (2) from Eq (1) to Eliminate x",
            html: "<div class='bb-factor-box'>&nbsp;&nbsp;x + 20y = 1000 &nbsp;...(1)<br>−(x + 26y = 1180) ...(2)<br>───────────────────<br><b>−6y = −180</b></div>",
            note: "Flipping the bottom signs (−, −, −) cancels x immediately, leaving −6y = −180.",
            speech: "Use the elimination method and subtract Equation 2 from Equation 1. Changing signs cancels x, and 20 y minus 26 y equals 1000 minus 1180, leaving minus 6 y equals minus 180."
          },
          {
            badge: "Step 5: Solve for Daily Food Cost (y)",
            html: "<div class='bb-factor-box'>Cancel minus on both sides: 6y = 180<br>y = 180 / 6 = <span class='bb-ans-pill'>₹30 per day</span></div>",
            note: "That means each day of mess food costs ₹30!",
            speech: "Cancelling the minus signs gives 6 y equals 180, so y equals 180 divided by 6, which is 30 rupees per day."
          },
          {
            badge: "Step 6: Put y = 30 in Eq (1) for Fixed Charge & Check",
            html: "<div class='bb-factor-box'>x + 20 × 30 = 1000<br>x = 1000 − 600 ⇒ <span class='bb-ans-pill'>x = ₹400 fixed</span></div><div class='bb-sub-ans'>Check Student B: ₹400 + 26(₹30) = ₹400 + ₹780 = ₹1180 ✓</div>",
            note: "Fixed charges = ₹400; Cost of food per day = ₹30!",
            speech: "Putting y equals 30 into Equation 1: x plus 20 times 30 equals 1000, so x equals 1000 minus 600, which gives fixed charges equal to 400 rupees."
          }
        ]
      },
      {
        id: "c3_q40", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        videoUrl: "https://youtube.com/shorts/WYwdXj66tpc?si=1N0y_6kYnKwxy_ta",
        q: "Q40. The vertices of a triangle formed by lines x - y + 1 = 0, 3x + 2y - 12 = 0, and the x-axis are to be found. Find all three vertices and the triangle's area.",
        ans: "<div class='step-line'>On x-axis (y = 0): x - 0 + 1 = 0 ⇒ <b>A(-1, 0)</b>; 3x - 12 = 0 ⇒ <b>B(4, 0)</b>.<br>From Eq(1), x = y - 1; substitute in Eq(2): 3(y - 1) + 2y = 12 ⇒ 5y = 15 ⇒ y = 3, x = 2 ⇒ <b>C(2, 3)</b>.<br>Base AB = 4 - (-1) = 5; height = 3 ⇒ Area = ½ × 5 × 3 = <b>7.5 sq. units</b>.</div><span class='ans-box'>(-1,0), (4,0), (2,3) • Area = 7.5 sq. units</span>",
        teacherNote: "Base on x-axis = difference of x-intercepts; height = y-coordinate of top vertex C!",
        practice: { q: "Find the area bounded by y = x, x = 6, and the x-axis.", ans: "½ × 6 × 6 = <b>18 sq. units</b>." },
        steps: [
          {
            badge: "Step 1: Visualize the 3 Boundary Lines",
            html: "<div class='bb-factor-box'>Triangle bounded by:<br>Line 1: <b>x − y + 1 = 0</b> ... (1)<br>Line 2: <b>3x + 2y − 12 = 0</b> ... (2)<br>Base: the <b>x-axis (y = 0)</b></div>",
            note: "Two vertices sit directly on the x-axis (where y = 0), and the third vertex is where Lines 1 & 2 intersect!",
            speech: "Let us find the triangle formed by the lines x minus y plus 1 equals zero, 3 x plus 2 y minus 12 equals zero, and the x-axis. First remember that everywhere on the x-axis, y equals zero."
          },
          {
            badge: "Step 2: Intersection with x-axis (Put y = 0)",
            html: "<div class='bb-factor-box'>• Line 1 (y = 0): x − 0 + 1 = 0 ⇒ <b>x = −1</b> → <span class='bb-ans-pill'>A(−1, 0)</span><br>• Line 2 (y = 0): 3x + 2(0) − 12 = 0 ⇒ 3x = 12 ⇒ <b>x = 4</b> → <span class='bb-ans-pill'>B(4, 0)</span></div>",
            note: "That immediately gives the two base vertices (−1, 0) and (4, 0) on the x-axis!",
            speech: "Putting y equal to zero in Equation 1 gives x equals minus 1, so the first vertex is minus 1 comma zero. Putting y equal to zero in Equation 2 gives 3 x equals 12, so x equals 4, giving the second vertex 4 comma zero."
          },
          {
            badge: "Step 3: Express x from Eq (1) & Substitute in Eq (2)",
            html: "<div class='bb-factor-box'>From (1): <b>x = y − 1</b><br>Substitute in 3x + 2y = 12:<br><b>3(y − 1) + 2y = 12</b> ⇒ 3y − 3 + 2y = 12</div>",
            note: "Notice how isolating x = y − 1 makes substitution quick and clean!",
            speech: "Now find where the two lines intersect. From Equation 1, express x equals y minus 1. Substitute that into Equation 2: 3 times y minus 1, plus 2 y equals 12, which expands to 3 y minus 3 plus 2 y equals 12."
          },
          {
            badge: "Step 4: Solve for y and Back-Substitute for x",
            html: "<div class='bb-factor-box'>5y − 3 = 12 ⇒ 5y = 15 ⇒ <span class='bb-ans-pill'>y = 3</span><br>x = y − 1 = 3 − 1 = <span class='bb-ans-pill'>2</span> → <span class='bb-ans-pill'>C(2, 3)</span></div>",
            note: "Verify (2, 3): 2 − 3 + 1 = 0 ✓ and 3(2) + 2(3) − 12 = 0 ✓!",
            speech: "Combine like terms: 5 y minus 3 equals 12, so 5 y equals 15 and y equals 3. Then x equals 3 minus 1, which is 2, giving the top vertex 2 comma 3."
          },
          {
            badge: "Step 5: Summarize All 3 Triangle Vertices",
            html: "<div class='bb-factor-box'>Vertices of the triangle:<br><span class='bb-ans-pill'>(−1, 0)</span>, <span class='bb-ans-pill'>(4, 0)</span>, and <span class='bb-ans-pill'>(2, 3)</span></div>",
            note: "Plot and shade the triangle cleanly between (−1, 0), (4, 0), and (2, 3).",
            speech: "So the three vertices of the triangle are minus 1 comma zero, 4 comma zero, and 2 comma 3."
          },
          {
            badge: "Step 6: Compute Area of the Triangle",
            html: "<div class='bb-factor-box'>Base AB = 4 − (−1) = <b>5 units</b><br>Height = y-coordinate of (2, 3) = <b>3 units</b><br>Area = ½ × 5 × 3 = <span class='bb-ans-pill'>7.5 sq. units</span></div>",
            note: "Base length from x = −1 to x = +4 is 4 − (−1) = 5 units (not 4 − 1 = 3)!",
            speech: "Finally compute the area. Base A B goes from minus 1 to 4, so its length is 5 units. Height is the y-coordinate 3 units. Area equals half times 5 times 3, which is 7 point 5 square units."
          }
        ]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c3_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. Students are made to stand in rows. If 3 extra students are in a row, there is 1 row less. If 3 fewer students are in a row, there are 2 rows more. Find total students.",
        ans: "<div class='step-line'>Let x = students per row, y = number of rows. Total = xy.<br>(x + 3)(y - 1) = xy ⇒ -x + 3y = 3 ... (1)<br>(x - 3)(y + 2) = xy ⇒ 2x - 3y = 6 ... (2)<br>Add: <b>x = 9</b> ⇒ 3y = 12 ⇒ <b>y = 4</b> ⇒ Total = 9 × 4 = <b>36 students</b>.</div><span class='ans-box'>36 students</span>",
        teacherNote: "Verify: 12 × 3 = 36 (1 row less!) and 6 × 6 = 36 (2 rows more!) ✓.",
        practice: { q: "If rows = 5 and students/row = 8, check what happens with 2 extra per row.", ans: "40 ÷ 10 = 4 rows (1 row less ✓)." },
        steps: [{ badge: "Equations", html: "-x + 3y = 3, 2x - 3y = 6" }, { badge: "Solve", html: "x = 9, y = 4 ⇒ <b>36 students</b>" }]
      },
      {
        id: "c3_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. A train covered a distance at a uniform speed. If the train had been 10 km/h faster, it would take 2 hours less; if 10 km/h slower, it would take 3 hours more. Find the distance.",
        ans: "<div class='step-line'>Let speed = x km/h, scheduled time = y hr. Distance = xy.<br>(x + 10)(y - 2) = xy ⇒ -2x + 10y = 20 ⇒ -x + 5y = 10 ... (1)<br>(x - 10)(y + 3) = xy ⇒ 3x - 10y = 30 ... (2)<br>Multiply (1)×2: -2x + 10y = 20. Add to (2): <b>x = 50 km/h</b> ⇒ 5y = 60 ⇒ <b>y = 12 hr</b>.<br>Distance = 50 × 12 = <b>600 km</b>.</div><span class='ans-box'>600 km</span>",
        teacherNote: "Using speed × time = xy keeps it 100% linear (no ugly quadratic fractions!).",
        practice: { q: "Check scheduled distance at 60 km/h for 10 hrs.", ans: "60 × 10 = <b>600 km ✓</b>." },
        steps: [{ badge: "Form Equations", html: "-x + 5y = 10, 3x - 10y = 30" }, { badge: "Solve", html: "x = 50, y = 12 ⇒ <b>600 km</b>" }]
      },
      {
        id: "c3_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. Solve: (a - b)x + (a + b)y = a² - 2ab - b² and (a + b)(x + y) = a² + b².",
        ans: "<div class='step-line'>Subtract Eq(2) [written (a+b)x + (a+b)y = a² + b²] from Eq(1):<br>-2bx = -2ab - 2b² ⇒ <b>x = a + b</b>.</div><div class='step-line'>Substitute x = a + b into Eq(2): (a + b)² + (a + b)y = a² + b² ⇒ (a + b)y = -2ab ⇒ <b>y = -2ab / (a + b)</b>.</div><span class='ans-box'>x = a + b • y = -2ab / (a + b)</span>",
        teacherNote: "The (a + b)y term already matches identically in both equations — just subtract directly!",
        practice: { q: "Check the solution when a = 2, b = 1.", ans: "x = 3, y = -4/3." },
        steps: [{ badge: "Subtract Directly", html: "-2bx = -2b(a + b) ⇒ x = a + b" }, { badge: "Find y", html: "<b>y = -2ab/(a + b)</b>" }]
      },
      {
        id: "c3_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If a system has unique solution (x₀, y₀), can the value of a₁b₂ - a₂b₁ ever be zero?",
        ans: "<div class='step-line'><b>No.</b> Unique solution requires a₁/a₂ ≠ b₁/b₂ ⇔ <b>a₁b₂ - a₂b₁ ≠ 0</b>.</div><span class='ans-box'>No — a₁b₂ - a₂b₁ ≠ 0 always</span>",
        teacherNote: "That expression a₁b₂ - a₂b₁ is called the <b>determinant</b> — if it equals 0, the lines are either parallel or coincident!",
        practice: { q: "Compute a₁b₂ - a₂b₁ for 3x + 4y = 5 and 6x + 8y = 9.", ans: "3(8) - 6(4) = 24 - 24 = <b>0</b> (parallel lines!)." },
        steps: [{ badge: "Cross Multiply", html: "a₁/a₂ ≠ b₁/b₂ ⇔ a₁b₂ - a₂b₁ ≠ 0." }]
      },
      {
        id: "c3_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> The pair 3x + 4y = 12 and 6x + 8y = 20 has no solution.<br><b>Reason (R):</b> Parallel lines correspond to a₁/a₂ = b₁/b₂ ≠ c₁/c₂.",
        ans: "<div class='step-line'>Check ratios: 3/6 = 4/8 = 1/2, while 12/20 = 3/5 ≠ 1/2. So A is <b>TRUE</b>.<br>R is <b>TRUE</b> and directly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Always compute all three ratios carefully before answering Assertion–Reason!",
        practice: { q: "If 20 is changed to 24, what happens to the solution?", ans: "12/24 = 1/2 ⇒ coincident lines ⇒ <b>infinitely many solutions</b>." },
        steps: [{ badge: "Ratios", html: "1/2 = 1/2 ≠ 3/5 ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c3_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        videoUrl: "https://youtu.be/iVmsHB1VcBg",
        q: "Q46. Consider the pair of linear equations: 2x + y = 6 and 2x - y = 2.<br>(i) Compare the ratios a₁/a₂, b₁/b₂, and c₁/c₂ to classify consistency and the geometric nature of the lines.<br>(ii) Solve the pair using the elimination method and verify using substitution.<br>(iii) Find the points where each line cuts the x-axis, and compute the area of the triangle formed by the two lines and the x-axis.",
        ans: "<div class='step-line'><b>(i) Consistency &amp; Geometric Type:</b><br>Write in standard form: 2x + y - 6 = 0 and 2x - y - 2 = 0.<br>a₁/a₂ = 2/2 = <b>1</b>; b₁/b₂ = 1/(-1) = <b>-1</b>; c₁/c₂ = (-6)/(-2) = <b>3</b>.<br>Since <b>a₁/a₂ ≠ b₁/b₂</b> (1 ≠ -1), the lines are <b>intersecting</b> and the pair is <b>consistent</b> with a <b>unique solution</b>.</div><div class='step-line'><b>(ii) Solve by Elimination &amp; Verify by Substitution:</b><br>Eq(1): 2x + y = 6<br>Eq(2): 2x - y = 2<br>Add (1) and (2): 4x = 8 ⇒ <b>x = 2</b>.<br>Put x = 2 in Eq(1): 2(2) + y = 6 ⇒ y = 6 - 4 ⇒ <b>y = 2</b>.<br><i>Verify by substitution:</i> From Eq(2), y = 2x - 2 = 2(2) - 2 = 2; Eq(1): 2(2) + 2 = 6 ✓.</div><div class='step-line'><b>(iii) Vertices &amp; Area with x-axis (set y = 0):</b><br>Line 1 (2x + y = 6): 2x = 6 ⇒ <b>A(3, 0)</b>.<br>Line 2 (2x - y = 2): 2x = 2 ⇒ <b>B(1, 0)</b>.<br>Intersection vertex: <b>C(2, 2)</b>.<br>Base AB = 3 - 1 = <b>2 units</b>; Height (y-coord of C) = <b>2 units</b>.<br>Area(ΔABC) = ½ × Base × Height = ½ × 2 × 2 = <b>2 sq. units</b>.</div><span class='ans-box'>(i) Consistent / Intersecting • (ii) (2, 2) • (iii) A(3,0), B(1,0), C(2,2) • Area = 2 sq. units</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 540 205' xmlns='http://www.w3.org/2000/svg'><rect x='2' y='2' width='536' height='201' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='270' y='18' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#0f172a' text-anchor='middle'>3-in-1 Graphical Interpretation of Linear Equation Pairs</text><rect x='10' y='27' width='166' height='167' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='93' y='43' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#15803d' text-anchor='middle'>Intersecting Lines</text><line x1='24' y1='120' x2='162' y2='120' stroke='#0f172a' stroke-width='1.2'/><line x1='93' y1='50' x2='93' y2='138' stroke='#0f172a' stroke-width='1.1' stroke-dasharray='3 2'/><line x1='36' y1='134' x2='150' y2='52' stroke='#2563eb' stroke-width='2.4'/><line x1='36' y1='62' x2='150' y2='130' stroke='#dc2626' stroke-width='2.4'/><circle cx='90.7' cy='94.6' r='4.2' fill='#0f172a' stroke='#ffffff' stroke-width='1.2'/><text x='93' y='156' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>a₁/a₂ ≠ b₁/b₂</text><text x='93' y='171' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#15803d' text-anchor='middle'>Unique solution</text><text x='93' y='185' font-family='system-ui,sans-serif' font-size='9.5' fill='#475569' text-anchor='middle'>(Consistent)</text><rect x='187' y='27' width='166' height='167' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='270' y='43' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#b91c1c' text-anchor='middle'>Parallel Lines</text><line x1='201' y1='120' x2='339' y2='120' stroke='#0f172a' stroke-width='1.2'/><line x1='270' y1='50' x2='270' y2='138' stroke='#0f172a' stroke-width='1.1' stroke-dasharray='3 2'/><line x1='212' y1='116' x2='324' y2='52' stroke='#2563eb' stroke-width='2.4'/><line x1='216' y1='136' x2='328' y2='72' stroke='#dc2626' stroke-width='2.4'/><text x='270' y='156' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</text><text x='270' y='171' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#b91c1c' text-anchor='middle'>No solution</text><text x='270' y='185' font-family='system-ui,sans-serif' font-size='9.5' fill='#475569' text-anchor='middle'>(Inconsistent)</text><rect x='364' y='27' width='166' height='167' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='447' y='43' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0369a1' text-anchor='middle'>Coincident Lines</text><line x1='378' y1='120' x2='516' y2='120' stroke='#0f172a' stroke-width='1.2'/><line x1='447' y1='50' x2='447' y2='138' stroke='#0f172a' stroke-width='1.1' stroke-dasharray='3 2'/><line x1='390' y1='132' x2='504' y2='54' stroke='#2563eb' stroke-width='4.4' stroke-linecap='round'/><line x1='390' y1='132' x2='504' y2='54' stroke='#dc2626' stroke-width='2' stroke-dasharray='6 5' stroke-linecap='round'/><text x='447' y='156' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>a₁/a₂ = b₁/b₂ = c₁/c₂</text><text x='447' y='171' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0369a1' text-anchor='middle'>Infinite solutions</text><text x='447' y='185' font-family='system-ui,sans-serif' font-size='9.5' fill='#475569' text-anchor='middle'>(Dependent Consistent)</text></svg><div class='diagram-cap'>Always put constants c₁, c₂ on the same side before comparing the three ratios a₁/a₂, b₁/b₂, and c₁/c₂.</div></div>",
        teacherNote: "Core NCERT 5M blueprint: ratio check → solve cleanly by elimination or substitution → intercepts → triangle area using ½ × base × height. Because y = 0 lies on the x-axis, base = |x₂ - x₁| and height = |y_vertex|!",
        practice: { q: "For x + y = 5 and x - y = 1, classify consistency, solve for (x, y), and find the area of the triangle formed with the x-axis.", ans: "1/1 ≠ 1/(-1) ⇒ <b>Consistent (intersecting)</b>; solution <b>(3, 2)</b>; x-intercepts (5, 0) &amp; (1, 0) ⇒ base = 4, height = 2 ⇒ <b>Area = 4 sq. units</b>." },
        steps: [
          {
            badge: "Part (i) [1a] — Standard Form (ax + by + c = 0)",
            html: "<div class='bb-factor-box'>Eq(1): 2x + y = 6 ⇒ <b>2x + y - 6 = 0</b><br>Eq(2): 2x - y = 2 ⇒ <b>2x - y - 2 = 0</b><br>Coefficients:<br>a₁ = 2, b₁ = 1, c₁ = -6<br>a₂ = 2, b₂ = -1, c₂ = -2</div>",
            note: "Video Step 1(a): Rewrite both equations in ax + by + c = 0 form first so every coefficient sign (especially b₂ = -1, c₁ = -6, c₂ = -2) is read accurately.",
            speech: "Step 1 a, rewrite both equations in standard a x plus b y plus c equal to zero form. First equation becomes 2 x plus y minus 6 equal to zero, so a 1 is 2, b 1 is 1, c 1 is minus 6. Second equation becomes 2 x minus y minus 2 equal to zero, so a 2 is 2, b 2 is minus 1, and c 2 is minus 2."
          },
          {
            badge: "Part (i) [1b] — Compare Ratios a₁/a₂, b₁/b₂, c₁/c₂",
            html: "<div class='bb-factor-box'>a₁/a₂ = 2/2 = <b>1</b><br>b₁/b₂ = 1/(-1) = <b>-1</b><br>c₁/c₂ = (-6)/(-2) = <b>3</b><br>Since <b>a₁/a₂ ≠ b₁/b₂</b> (1 ≠ -1):</div><div class='bb-sub-ans'>Consistent • Intersecting Lines • Unique Solution</div>",
            note: "Video Step 1(b): Compute all three ratios as asked in part (i); a₁/a₂ ≠ b₁/b₂ confirms intersecting lines and a unique solution.",
            speech: "Step 1 b, compare the three ratios. a 1 divided by a 2 is 2 by 2 equals 1. b 1 divided by b 2 is 1 by minus 1 equals minus 1. c 1 divided by c 2 is minus 6 by minus 2 equals 3. Since a 1 by a 2 is not equal to b 1 by b 2, the pair is consistent and the lines intersect at a unique solution."
          },
          {
            badge: "Part (ii) [2a] — Solve for x by Elimination",
            html: "<div class='bb-factor-box'>&nbsp;&nbsp;2x + y = 6 &nbsp;(Eq 1)<br>+ 2x - y = 2 &nbsp;(Eq 2)<br>───────────<br>&nbsp;&nbsp;4x &nbsp;&nbsp;&nbsp;= 8 ⇒ <b>x = 8/4 = 2</b></div>",
            note: "Video Step 2(a): Notice +y and -y have opposite signs with equal coefficient 1, so adding Eq(1) and Eq(2) eliminates y directly.",
            speech: "Step 2 a, solve by elimination. Adding equation 1, 2 x plus y equals 6, and equation 2, 2 x minus y equals 2, plus y and minus y cancel out. We get 4 x equals 8, so x equals 2."
          },
          {
            badge: "Part (ii) [2b] — Find y & Verify by Substitution",
            html: "<div class='bb-factor-box'>Put x = 2 in Eq(1): 2(2) + y = 6 ⇒ <b>y = 2</b><br><b>Verify by Substitution:</b><br>From Eq(2): <b>y = 2x - 2</b><br>Substitute in Eq(1): 2x + (2x - 2) = 6 ⇒ 4x = 8 ⇒ <b>x = 2</b><br>Then y = 2(2) - 2 = <b>2</b> ✓</div><div class='bb-sub-ans'>Intersection Solution: C(2, 2)</div>",
            note: "Video Step 2(b): Express y = 2x - 2 from Eq(2) and substitute into Eq(1) to explicitly verify (2, 2) by the substitution method.",
            speech: "Step 2 b, substitute x equals 2 into equation 1: 4 plus y equals 6, giving y equals 2. Now verify by substitution: from equation 2, y equals 2 x minus 2. Putting this into equation 1 gives 2 x plus 2 x minus 2 equals 6, so 4 x equals 8, x equals 2, and y equals 2 times 2 minus 2, equals 2."
          },
          {
            badge: "Part (iii) [3a] — Find x-axis Intercepts (Set y = 0)",
            html: "<div class='bb-factor-box'>On the x-axis, <b>y = 0</b>:<br>• Line 1 (2x + y = 6): 2x + 0 = 6 ⇒ x = 3 ⇒ <b>A(3, 0)</b><br>• Line 2 (2x - y = 2): 2x - 0 = 2 ⇒ x = 1 ⇒ <b>B(1, 0)</b><br>• Intersection Vertex: <b>C(2, 2)</b></div>",
            note: "Video Step 3(a): Always substitute y = 0 to find where each line cuts the x-axis, then list all three vertices A, B, and C of ΔABC.",
            speech: "Step 3 a, find where each line cuts the x-axis by setting y equal to zero. Line 1 gives 2 x equals 6, so x equals 3, point A is 3 comma zero. Line 2 gives 2 x equals 2, so x equals 1, point B is 1 comma zero. Together with vertex C at 2 comma 2, these form triangle A B C."
          },
          {
            badge: "Part (iii) [3c] — Base, Height & Area of ΔABC",
            html: "<div class='bb-factor-box'>Base AB = 3 - 1 = <b>2 units</b><br>Height = y-coordinate of C(2, 2) = <b>2 units</b><br>Area(ΔABC) = ½ × Base × Height<br>= ½ × 2 × 2 = <span class='bb-ans-pill'>2 sq. units</span></div><div class='bb-sub-ans'>Consistent / Intersecting • (2, 2) • A(3,0), B(1,0) • Area = 2 sq. units</div>",
            note: "Video Step 3(c): Because base AB lies on the x-axis, base = 3 - 1 = 2 and perpendicular height = y-coordinate of C = 2; remember 'sq. units'!",
            speech: "Step 3 c, compute the triangle area. Base A B on the x-axis has length 3 minus 1, equals 2 units. Perpendicular height is the y-coordinate of C, which is 2 units. Area of triangle A B C equals half times 2 times 2, equals 2 square units."
          }
        ]
      },
      {
        id: "c3_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        videoUrl: "https://youtu.be/qo1x5oPxvbE",
        q: "Q47. A city library charges a fixed fee for the first 3 days and an additional charge for each extra day thereafter. Aarav paid ₹36 for keeping a book for 8 days, while Diya paid ₹24 for keeping a book for 5 days.<br>(i) Taking fixed charge as ₹x and extra daily charge as ₹y, frame the pair of linear equations.<br>(ii) Solve using elimination to find the fixed charge and charge per extra day.<br>(iii) How much will Kabir pay for keeping a book for 12 days?<br>(iv) If Maya paid ₹60, for how many total days did she keep the book?",
        ans: "<div class='step-line'><b>(i) Frame the Equations:</b><br>First 3 days cost ₹x (fixed).<br>Aarav (8 days = 3 + <b>5 extra days</b>): <b>x + 5y = 36</b> ... (1)<br>Diya (5 days = 3 + <b>2 extra days</b>): <b>x + 2y = 24</b> ... (2)</div><div class='step-line'><b>(ii) Solve by Elimination:</b><br>Subtract (2) from (1): (x + 5y) - (x + 2y) = 36 - 24 ⇒ 3y = 12 ⇒ <b>y = ₹4 per extra day</b>.<br>Substitute y = 4 in (2): x + 2(4) = 24 ⇒ x + 8 = 24 ⇒ <b>x = ₹16 fixed charge</b>.<br><i>Check in (1):</i> 16 + 5(4) = 16 + 20 = ₹36 ✓.</div><div class='step-line'><b>(iii) Cost for Kabir (12 days):</b><br>Extra days = 12 - 3 = 9 days.<br>Total cost = 16 + 9(4) = 16 + 36 = <b>₹52</b>.</div><div class='step-line'><b>(iv) Days for Maya (paid ₹60):</b><br>Let total days = d ⇒ extra days = (d - 3).<br>16 + 4(d - 3) = 60 ⇒ 4(d - 3) = 44 ⇒ d - 3 = 11 ⇒ <b>d = 14 days</b>.<br><i>Check:</i> 16 + 11(4) = ₹60 ✓.</div><span class='ans-box'>(ii) Fixed ₹16, Extra ₹4/day • (iii) ₹52 • (iv) 14 days</span>",
        teacherNote: "Classic board trap: students write x + 8y = 36 instead of <b>x + 5y = 36</b>! Because the first 3 days are ALREADY covered by ₹x, always subtract 3 first (8 - 3 = 5, 5 - 3 = 2, 12 - 3 = 9, and add 3 back in part iv!).",
        practice: { q: "A parking lot charges a fixed fee for the first 2 hours plus an hourly rate thereafter. Ravi paid ₹50 for 5 hours and Neha paid ₹80 for 8 hours. Find the fixed fee, hourly rate, and charge for 10 hours.", ans: "x + 3y = 50 and x + 6y = 80 ⇒ 3y = 30 ⇒ <b>y = ₹10/hr, x = ₹20 fixed</b>.<br>For 10 hours (8 extra): 20 + 8(10) = <b>₹100</b>." },
        steps: [
          {
            badge: "Part (i) [1a] — Subtract the Fixed 3 Days First",
            html: "<div class='bb-factor-box'>Days 1, 2, 3 = <b>₹x (Fixed)</b><br>Aarav (8 days): 8 - 3 = <b>5 extra days</b> (+₹y each)<br>Diya (5 days): 5 - 3 = <b>2 extra days</b> (+₹y each)</div><div class='bb-sub-ans'>Never write x + 8y = 36 — first 3 days already cost ₹x!</div>",
            note: "Video Step 1(a): Always split total days into [First 3 Fixed Days] + [Remaining Extra Days] before multiplying by y.",
            speech: "Step 1 a, subtract the fixed 3 days first! Since days 1, 2, and 3 cost a fixed x rupees, Aarav keeping the book for 8 days only has 8 minus 3, equals 5 extra days. Most common mistake is writing x plus 8 y; remember the first 3 days already cost x rupees."
          },
          {
            badge: "Part (i) [1b] — Frame Eq (1) & Eq (2)",
            html: "<div class='bb-factor-box'>• Aarav: x + (8 - 3)y = 36 ⇒ <b>x + 5y = 36</b> &nbsp;(Eq 1)<br>• Diya: x + (5 - 3)y = 24 ⇒ <b>x + 2y = 24</b> &nbsp;(Eq 2)</div>",
            note: "Video Step 1(b): Notice that in both equations, the coefficient of x is already 1!",
            speech: "Step 1 b, frame the two linear equations. For Aarav, x plus 8 minus 3 times y equals 36, giving equation 1: x plus 5 y equals 36. For Diya, x plus 5 minus 3 times y equals 24, giving equation 2: x plus 2 y equals 24. Notice both equations have coefficient 1 on x."
          },
          {
            badge: "Part (ii) [2a] — Eliminate x by Flipping Signs",
            html: "<div class='bb-factor-box'>&nbsp;&nbsp;x + 5y = 36 &nbsp;(Eq 1)<br>- x - 2y = -24 &nbsp;(Flip signs of Eq 2)<br>───────────────<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>3y = 12</b> &nbsp;(x cancels cleanly!)</div>",
            note: "Video Step 2(a): Subtracting Eq(2) from Eq(1) flips every sign of Eq(2) so x - x = 0.",
            speech: "Step 2 a, eliminate x by subtracting equation 2 from equation 1. Flip all signs of equation 2 to get minus x minus 2 y equals minus 24. Subtracting gives x minus x equals zero, and 5 y minus 2 y equals 3 y, equal to 36 minus 24, which is 12."
          },
          {
            badge: "Part (ii) [2b] — Find Extra (y) & Fixed (x) Charges",
            html: "<div class='bb-factor-box'>3y = 12 ⇒ y = 12/3 ⇒ <span class='bb-ans-pill'>Extra y = ₹4 / day</span><br>Put y = 4 in Eq(2): x + 2(4) = 24<br>x = 24 - 8 ⇒ <span class='bb-ans-pill'>Fixed x = ₹16</span></div><div class='bb-sub-ans'>Check Aarav: 16 + 5(4) = 16 + 20 = ₹36 ✓</div>",
            note: "Video Step 2(b): Always cross-verify both values in Eq(1) (Aarav: 16 + 20 = 36) before moving to parts (iii) and (iv).",
            speech: "Step 2 b, solve for y and x. 3 y equals 12 gives y equals 12 divided by 3, equals 4 rupees extra per day. Put y equal to 4 into equation 2: x plus 2 times 4 equals 24, so x equals 24 minus 8, equals 16 rupees fixed charge. Quick check for Aarav: 16 plus 5 times 4 equals 36 rupees."
          },
          {
            badge: "Part (iii) — Kabir's Total Cost for 12 Days",
            html: "<div class='bb-factor-box'>Extra days = 12 - 3 = <b>9 days</b><br>Total Cost = ₹16 (first 3 days) + 9 × ₹4<br>= 16 + 36 = <span class='bb-ans-pill'>₹52</span></div>",
            note: "Video Step 3(iii): Always subtract 3 days first: 9 extra days × ₹4 = ₹36, plus ₹16 fixed = ₹52!",
            speech: "Step 3 part three, Kabir's cost for 12 days. Subtract the first 3 fixed days to get 12 minus 3, equals 9 extra days. Total cost equals 16 plus 9 times 4, which is 16 plus 36, equals 52 rupees."
          },
          {
            badge: "Part (iv) — Maya Paid ₹60 → Add Back 3 Days",
            html: "<div class='bb-factor-box'>Let total days = <b>d</b> ⇒ extra days = <b>(d - 3)</b><br>16 + 4(d - 3) = 60 ⇒ 4(d - 3) = 44<br>d - 3 = 44/4 = <b>11 extra days</b><br>Total days (d) = 11 + 3 = <span class='bb-ans-pill'>14 Days</span></div><div class='bb-sub-ans'>Check: ₹16 + 11(₹4) = ₹60 ✓ • Fixed ₹16, Extra ₹4/day, Kabir ₹52, Maya 14 days</div>",
            note: "Video Trap Warning: 11 is ONLY the extra days — do NOT stop there! Add back the 3 fixed days to get 14 days.",
            speech: "Step 3 part four, Maya paid 60 rupees. Let total days be d, so extra days equal d minus 3. 16 plus 4 times d minus 3 equals 60. Subtract 16 to get 4 times d minus 3 equals 44, divide by 4 to get 11 extra days. Trap warning: 11 is only the extra days, so add back the 3 fixed days to get 14 total days."
          }
        ]
      },
      {
        id: "c3_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. The sum of the digits of a two-digit number is 11. If the digits are reversed, the new number is 27 more than the original number.<br>(i) Taking tens digit = x and units digit = y, frame the pair of linear equations.<br>(ii) Solve to find the original number.<br>(iii) Verify both given conditions numerically.<br>(iv) Prove algebraically that for ANY two-digit number, the difference between it and its reversal is divisible by 9, and their sum is divisible by 11.",
        ans: "<div class='step-line'><b>(i) Frame the Equations:</b><br>Original number = <b>10x + y</b>; Reversed number = <b>10y + x</b>.<br>Sum of digits: <b>x + y = 11</b> ... (1)<br>Reversed = Original + 27: (10y + x) - (10x + y) = 27<br>⇒ 9y - 9x = 27 ⇒ divide by 9: <b>-x + y = 3</b> ... (2)</div><div class='step-line'><b>(ii) Solve by Elimination:</b><br>Add (1) and (2): (x + y) + (-x + y) = 11 + 3 ⇒ 2y = 14 ⇒ <b>y = 7</b>.<br>Substitute y = 7 in (1): x + 7 = 11 ⇒ <b>x = 4</b>.<br>Original number = 10(4) + 7 = <b>47</b>.</div><div class='step-line'><b>(iii) Verification:</b><br>• Sum of digits: 4 + 7 = <b>11</b> ✓<br>• Reversed number = 74; Difference: 74 - 47 = <b>27</b> ✓</div><div class='step-line'><b>(iv) General Algebraic Proof:</b><br>• Difference: |(10x + y) - (10y + x)| = |9x - 9y| = <b>9|x - y|</b> (always a multiple of <b>9</b>!).<br>• Sum: (10x + y) + (10y + x) = 11x + 11y = <b>11(x + y)</b> (always a multiple of <b>11</b>!).</div><span class='ans-box'>(ii) Original number = 47 • (iii) Verified • (iv) 9|x - y| &amp; 11(x + y)</span>",
        teacherNote: "Standard 041 exam gem! Dividing 9y - 9x = 27 by 9 immediately gives y - x = 3. Never write a two-digit number as 'xy' (which means x × y) — always write <b>10x + y</b>!",
        practice: { q: "The sum of digits of a two-digit number is 13. When the digits are reversed, the number decreases by 45. Find the original number and verify.", ans: "x + y = 13 and (10x + y) - (10y + x) = 45 ⇒ x - y = 5.<br>Add: 2x = 18 ⇒ x = 9, y = 4 ⇒ <b>94</b>. (Check: 9 + 4 = 13, 94 - 49 = 45 ✓)" },
        steps: [
          {
            badge: "Step 1: Represent Number & Frame Equations",
            html: "<div class='bb-factor-box'>Original = <b>10x + y</b> • Reversed = <b>10y + x</b><br>(1) Digit sum: <b>x + y = 11</b><br>(2) (10y + x) - (10x + y) = 27 ⇒ 9y - 9x = 27<br>Divide by 9: <b>-x + y = 3</b></div>",
            note: "Because the reversed number is 27 MORE than the original, write Reversed - Original = 27 (so y > x).",
            speech: "Let the tens digit be x and units digit be y, so the original number is 10 x plus y and the reversed number is 10 y plus x. First equation: x plus y equals 11. Second equation: 10 y plus x minus 10 x plus y equals 27, which simplifies to 9 y minus 9 x equals 27. Divide by 9 to get minus x plus y equals 3."
          },
          {
            badge: "Step 2: Solve by Elimination",
            html: "<div class='bb-factor-box'>&nbsp;&nbsp;x + y = 11<br>+ (-x + y = 3)<br>──────────────<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2y = 14 ⇒ <b>y = 7</b><br>x + 7 = 11 ⇒ <b>x = 4</b><br>Original number = 10(4) + 7 = <span class='bb-ans-pill'>47</span></div>",
            note: "Don't forget to assemble x = 4, y = 7 back into 47 (not 74!).",
            speech: "Add the two equations together. Plus x and minus x cancel, leaving 2 y equals 14, so y equals 7. Put y equal to 7 into equation 1 to get x equals 4. Therefore the original two-digit number is 47."
          },
          {
            badge: "Step 3: Verify Both Conditions",
            html: "<div class='bb-factor-box'>• Digit sum: 4 + 7 = <b>11</b> ✓<br>• Reversed number = <b>74</b><br>• Difference: 74 - 47 = <b>27</b> ✓</div>",
            note: "Verification takes 5 seconds and guarantees you didn't accidentally flip the digits!",
            speech: "Check both conditions: 4 plus 7 equals 11, and reversing 47 gives 74. Subtracting 74 minus 47 gives exactly 27. Both conditions are satisfied!"
          },
          {
            badge: "Step 4: General Divisibility Proof",
            html: "<div class='bb-factor-box'><b>Difference:</b> |(10x + y) - (10y + x)| = <b>9|x - y|</b> (divisible by <b>9</b>)<br><b>Sum:</b> (10x + y) + (10y + x) = <b>11(x + y)</b> (divisible by <b>11</b>)</div><div class='bb-sub-ans'>Final: 47 • Verified • Divisible by 9 &amp; 11 proved ✓</div>",
            note: "Notice with our example 47 and 74: 74 - 47 = 27 = 9 × 3 ✓, and 47 + 74 = 121 = 11 × 11 ✓!",
            speech: "Finally, prove the general rule for any two-digit number. The difference simplifies to 9 times the absolute difference of digits, so it is always divisible by 9. The sum simplifies to 11 times the sum of digits, so it is always divisible by 11."
          }
        ]
      }
    ],
    mcqs: [
      { q: "Lines 2x + 3y = 9 and 4x + 6y = 18 are:", options: ["Intersecting", "Parallel", "Coincident", "Perpendicular"], ans: 2, exp: "1/2 = 1/2 = 1/2." },
      { q: "If x - y = 2 and x + y = 4, (x, y) is:", options: ["(3, 1)", "(3, 5)", "(5, 3)", "(-1, -3)"], ans: 0, exp: "x=3, y=1." },
      { q: "Value of k for no solution in 3x+y=1, (2k-1)x+(k-1)y=2k+1:", options: ["1", "2", "-1", "0"], ans: 1, exp: "k = 2." },
      { q: "x = 0 and y = -5 intersect at:", options: ["Parallel", "Coincident", "(0, -5)", "(-5, 0)"], ans: 2, exp: "(0, -5)." },
      { q: "If 217x+131y=913 and 131x+217y=827, x + y is:", options: ["5", "6", "7", "8"], ans: 0, exp: "1740/348 = 5." },
      { q: "Lines x = a and y = b intersect at:", options: ["Parallel", "(b, a)", "Coincident", "(a, b)"], ans: 3, exp: "(a, b)." },
      { q: "If a pair is consistent, the lines are:", options: ["Parallel", "Only coincident", "Intersecting or coincident", "Only intersecting"], ans: 2, exp: "≥ 1 solution." },
      { q: "Value of c so cx-y=2, 6x-2y=3 have infinite solutions:", options: ["3", "-3", "-12", "No value"], ans: 3, exp: "c=3 fails c-ratio." },
      { q: "Dependent pair partner for -5x + 7y = 2:", options: ["10x+14y+4=0", "-10x-14y+4=0", "-10x+14y+4=0", "10x-14y=-4"], ans: 3, exp: "×(-2)." },
      { q: "Area of triangle by y = x, x = 6, y = 0:", options: ["12", "18", "36", "9"], ans: 1, exp: "½×6×6 = 18." },
      { q: "Unique solution condition:", options: ["a₁/a₂=b₁/b₂", "a₁/a₂≠b₁/b₂", "a₁/a₂=b₁/b₂=c₁/c₂", "a₁=a₂"], ans: 1, exp: "a₁/a₂ ≠ b₁/b₂." },
      { q: "Where does 2x + 3y = 12 cut the y-axis?", options: ["(6, 0)", "(0, 6)", "(0, 4)", "(4, 0)"], ans: 2, exp: "x = 0 ⇒ y = 4." },
      { q: "Sum of two digits of a number is 9; x = tens, y = units. Number is:", options: ["xy", "x + y", "10x + y", "10y + x"], ans: 2, exp: "10x + y." },
      { q: "If x = 2, y = -1 solves kx + 3y = 1, k is:", options: ["1", "2", "3", "-1"], ans: 1, exp: "2k - 3 = 1 ⇒ k = 2." },
      { q: "Supplementary angles differ by 18°. Larger angle is:", options: ["81°", "90°", "99°", "108°"], ans: 2, exp: "(180+18)/2 = 99°." },
      { q: "Assertion (A): The pair 4x + 6y = 10 and 2x + 3y = 5 has infinitely many solutions. Reason (R): A pair of linear equations has infinitely many solutions when a₁/a₂ = b₁/b₂ = c₁/c₂.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "4/2 = 6/3 = 10/5 = 2, so both A and R are true and R directly explains A." },
      { q: "Assertion (A): The pair of equations x + 2y = 4 and 3x - y = 5 is consistent. Reason (R): Two parallel lines have infinitely many common solutions.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 2, exp: "1/3 ≠ 2/(-1) ⇒ unique solution (consistent), so A is true. Parallel lines have NO solution, so R is false." }
    ]
  }
]);
