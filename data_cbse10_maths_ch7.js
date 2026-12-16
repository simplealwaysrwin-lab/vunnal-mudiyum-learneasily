/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 7: Coordinate Geometry
   COMPLETE BANK: 48 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS + 3×5M LA)
   + 48 Same-Type Practice Questions + 17 MCQs + Quick Revision Sheet
   Strictly rationalised NCERT 2026–27: Distance & Section Formula only
   (NO deleted Area of a Triangle formula).
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 7,
    id: "m10_ch7",
    unit: "Unit III: Coordinate Geometry",
    unitMarks: 6,
    title: "Coordinate Geometry",
    summary: "Complete 48-question mastery bank (rationalised 2026–27): Distance Formula, distance from origin, collinearity via distances, equidistant points, triangle & quadrilateral types (square, rectangle, rhombus, parallelogram), Section Formula, Midpoint, Trisection, Centroid, and Case Studies.",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Area of a Triangle using coordinates.",
    formulas: [
      { title: "Distance Formula", expr: "d = √[(x₂ - x₁)² + (y₂ - y₁)²]" },
      { title: "Distance from Origin (0, 0)", expr: "OP = √(x² + y²)" },
      { title: "Section Formula (Internal m₁:m₂)", expr: "((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))" },
      { title: "Midpoint Formula", expr: "((x₁ + x₂)/2, (y₁ + y₂)/2)" },
      { title: "Centroid of Triangle", expr: "((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3)" },
      { title: "Ratio Shortcut (k : 1)", expr: "P = ((kx₂ + x₁)/(k + 1), (ky₂ + y₁)/(k + 1))" }
    ],
    revisionTable: [
      { topic: "Point on x-axis", rule: "Always take (x, 0) — y-coordinate is 0" },
      { topic: "Point on y-axis", rule: "Always take (0, y) — x-coordinate is 0" },
      { topic: "Collinear (2026–27)", rule: "Sum of two smaller distances = largest (AB + BC = AC)" },
      { topic: "Parallelogram vertex", rule: "Midpoint of AC = Midpoint of BD (fast x₁+x₃ = x₂+x₄!)" },
      { topic: "Square vs Rhombus", rule: "4 equal sides: equal diagonals ⇒ Square; unequal ⇒ Rhombus" },
      { topic: "Excluded (2026–27)", rule: "Area of triangle by coordinates is REMOVED (use ½·d₁·d₂ for rhombus!)" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Proofs / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c7_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Write the distance of a point P(x, y) from the origin O(0, 0).",
        ans: "<div class='step-line'>OP = √[(x - 0)² + (y - 0)²] = <b>√(x² + y²)</b></div><span class='ans-box'>√(x² + y²)</span>",
        teacherNote: "Instant formula — spot Pythagoras triples like (3, 4) → 5, (6, 8) → 10, (5, 12) → 13 in seconds!",
        practice: { q: "Find the distance of (-6, 8) from the origin.", ans: "√(36 + 64) = √100 = <b>10 units</b>." },
        steps: [{ badge: "Formula", html: "OP = √(x² + y²)" }]
      },
      {
        id: "c7_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Find the distance of point P(3, -4) from the x-axis and from the y-axis.",
        ans: "<div class='step-line'>Distance from x-axis = |y| = <b>4 units</b>.<br>Distance from y-axis = |x| = <b>3 units</b>.</div><span class='ans-box'>x-axis: 4 units • y-axis: 3 units</span>",
        teacherNote: "<b>Top MCQ Trap!</b> Distance is always POSITIVE and swapped: from x-axis use |y|; from y-axis use |x|!",
        practice: { q: "Find the distance of (-5, 7) from the y-axis.", ans: "|-5| = <b>5 units</b>." },
        steps: [{ badge: "Always Positive", html: "x-axis → |y|=4; y-axis → |x|=3" }]
      },
      {
        id: "c7_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Find the distance between the points A(2, 3) and B(4, 1).",
        ans: "<div class='step-line'>AB = √[(4 - 2)² + (1 - 3)²] = √[2² + (-2)²] = √(4 + 4) = √8 = <b>2√2 units</b>.</div><span class='ans-box'>2√2 units</span>",
        teacherNote: "Always simplify √8 into 2√2 and write 'units' at the end!",
        practice: { q: "Find the distance between (-5, 7) and (-1, 3).", ans: "√(16 + 16) = √32 = <b>4√2 units</b>." },
        steps: [{ badge: "Distance", html: "√(4 + 4) = <b>2√2 units</b>" }]
      },
      {
        id: "c7_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Find the midpoint of the line segment joining A(-4, 6) and B(2, -2).",
        ans: "<div class='step-line'>M = ((-4 + 2)/2, (6 + (-2))/2) = (-2/2, 4/2) = <b>(-1, 2)</b>.</div><span class='ans-box'>(-1, 2)</span>",
        teacherNote: "Watch signs when adding negatives: -4 + 2 = -2, then divide by 2 → -1.",
        practice: { q: "Find the midpoint of (5, -3) and (-1, 9).", ans: "(4/2, 6/2) = <b>(2, 3)</b>." },
        steps: [{ badge: "Midpoint", html: "((-4+2)/2, (6-2)/2) = <b>(-1, 2)</b>" }]
      },
      {
        id: "c7_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. Find the distance between (a, b) and (-a, -b).",
        ans: "<div class='step-line'>d = √[(-a - a)² + (-b - b)²] = √[4a² + 4b²] = <b>2√(a² + b²) units</b>.</div><span class='ans-box'>2√(a² + b²)</span>",
        teacherNote: "Common error: writing √(a² + b²) and forgetting to pull out √4 = 2!",
        practice: { q: "Find the distance between (0, 5) and (-5, 0).", ans: "√(25 + 25) = <b>5√2 units</b>." },
        steps: [{ badge: "Pull out √4", html: "√(4a² + 4b²) = <b>2√(a² + b²)</b>" }]
      },
      {
        id: "c7_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Find the centroid of the triangle with vertices (3, -2), (1, 4), and (5, 7).",
        ans: "<div class='step-line'>G = ((3 + 1 + 5)/3, (-2 + 4 + 7)/3) = (9/3, 9/3) = <b>(3, 3)</b>.</div><span class='ans-box'>(3, 3)</span>",
        teacherNote: "Just average the three x's and average the three y's!",
        practice: { q: "Find the centroid of (0, 6), (6, 0), and (0, 0).", ans: "(6/3, 6/3) = <b>(2, 2)</b>." },
        steps: [{ badge: "Average", html: "(9/3, 9/3) = <b>(3, 3)</b>" }]
      },
      {
        id: "c7_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. What are the coordinates of a point on the x-axis and a point on the y-axis in general form?",
        ans: "<div class='step-line'>Any point on the x-axis: <b>(x, 0)</b>.<br>Any point on the y-axis: <b>(0, y)</b>.</div><span class='ans-box'>x-axis: (x, 0) • y-axis: (0, y)</span>",
        teacherNote: "On the x-axis, y is zero; on the y-axis, x is zero — this unlocks every equidistant and ratio problem!",
        practice: { q: "If point (a, b) lies on the y-axis, what is a?", ans: "<b>a = 0</b>." },
        steps: [{ badge: "Axes", html: "(x, 0) and (0, y)" }]
      },
      {
        id: "c7_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the perimeter of a triangle with vertices (0, 4), (0, 0), and (3, 0).",
        ans: "<div class='step-line'>Sides: OA = 4, OB = 3, AB = √(3² + 4²) = 5.<br>Perimeter = 4 + 3 + 5 = <b>12 units</b>.</div><span class='ans-box'>12 units</span>",
        teacherNote: "Classic 3-4-5 right triangle! Sum of sides = 12 units.",
        practice: { q: "Find the perimeter of the triangle with vertices (0, 0), (6, 0), (0, 8).", ans: "6 + 8 + 10 = <b>24 units</b>." },
        steps: [{ badge: "3-4-5 △", html: "4 + 3 + 5 = <b>12 units</b>" }]
      },
      {
        id: "c7_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. Find the distance between (a cos θ, 0) and (0, a sin θ).",
        ans: "<div class='step-line'>d = √[(0 - a cos θ)² + (a sin θ - 0)²] = √[a²(cos²θ + sin²θ)] = √(a² · 1) = <b>|a| (or a) units</b>.</div><span class='ans-box'>a units (assuming a &gt; 0)</span>",
        teacherNote: "Links Coordinate Geometry with Ch 8's star identity cos²θ + sin²θ = 1!",
        practice: { q: "Find the distance between (5 cos θ, 0) and (0, 5 sin θ).", ans: "√25 = <b>5 units</b>." },
        steps: [{ badge: "sin²+cos²=1", html: "√(a²) = <b>a units</b>" }]
      },
      {
        id: "c7_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. If (a/3, 4) is the midpoint of Q(-6, 5) and R(-2, 3), find a.",
        ans: "<div class='step-line'>x-coordinate of midpoint: (-6 + (-2))/2 = -8/2 = -4.<br>So a/3 = -4 ⇒ <b>a = -12</b>.</div><span class='ans-box'>a = -12</span>",
        teacherNote: "Check y-coordinate matches too: (5 + 3)/2 = 4 ✓!",
        practice: { q: "If (2, p) is the midpoint of (1, 4) and (3, 10), find p.", ans: "(4 + 10)/2 = <b>p = 7</b>." },
        steps: [{ badge: "Match x", html: "a/3 = -4 ⇒ <b>a = -12</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c7_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Determine if the points (1, 5), (2, 3), and (-2, -11) are collinear.",
        ans: "<div class='step-line'>AB = √[(2-1)² + (3-5)²] = √(1 + 4) = <b>√5</b>.<br>BC = √[(-2-2)² + (-11-3)²] = √(16 + 196) = <b>√212</b> = 2√53.<br>AC = √[(-2-1)² + (-11-5)²] = √(9 + 256) = <b>√265</b>.</div><div class='step-line'>Since √5 + √212 ≠ √265, the three points are <b>NOT collinear</b>.</div><span class='ans-box'>No, not collinear</span>",
        teacherNote: "In 2026–27 (since Area of △ is deleted), prove collinearity ONLY using the Distance Formula: check if two smaller distances add up to the largest!",
        practice: { q: "Check if A(1, 2), B(2, 4), C(3, 6) are collinear.", ans: "AB = √5, BC = √5, AC = √20 = 2√5 ⇒ AB + BC = AC ⇒ <b>Yes, collinear!</b>" },
        steps: [{ badge: "Find 3 Distances", html: "√5, √212, √265" }, { badge: "Compare Sum", html: "Not equal ⇒ <b>No</b>" }]
      },
      {
        id: "c7_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Find the values of y for which the distance between P(2, -3) and Q(10, y) is 10 units.",
        ans: "<div class='step-line'>PQ² = 10² ⇒ (10 - 2)² + (y + 3)² = 100.<br>64 + (y + 3)² = 100 ⇒ (y + 3)² = 36 ⇒ y + 3 = <b>±6</b>.</div><div class='step-line'>Case 1: y + 3 = 6 ⇒ <b>y = 3</b>.<br>Case 2: y + 3 = -6 ⇒ <b>y = -9</b>.</div><span class='ans-box'>y = 3 or y = -9</span>",
        teacherNote: "Take ±√36 = ±6 instead of expanding the whole quadratic — saves time and avoids sign errors!",
        practice: { q: "Find x if the distance between (x, 2) and (3, -6) is 10 units.", ans: "(x - 3)² = 36 ⇒ x = <b>9 or -3</b>." },
        steps: [{ badge: "Square Both Sides", html: "(y + 3)² = 36" }, { badge: "Take ±", html: "y = <b>3 or -9</b>" }]
      },
      {
        id: "c7_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Find the point on the x-axis which is equidistant from (2, -5) and (-2, 9).",
        ans: "<div class='step-line'>Let the point be P(x, 0). Given PA = PB ⇒ PA² = PB².</div><div class='step-line'>(x - 2)² + (0 + 5)² = (x + 2)² + (0 - 9)².<br>x² - 4x + 4 + 25 = x² + 4x + 4 + 81 ⇒ -8x = 56 ⇒ <b>x = -7</b>.</div><span class='ans-box'>(-7, 0)</span>",
        teacherNote: "Notice x² cancels on both sides! Write the final answer as a coordinate pair <b>(-7, 0)</b>, not just x = -7.",
        practice: { q: "Find the point on the y-axis equidistant from A(6, 5) and B(-4, 3).", ans: "36 + (y-5)² = 16 + (y-3)² ⇒ -4y = -36 ⇒ <b>(0, 9)</b>." },
        steps: [{ badge: "Set PA² = PB²", html: "-4x + 29 = 4x + 85" }, { badge: "Solve", html: "x = -7 ⇒ <b>(-7, 0)</b>" }]
      },
      {
        id: "c7_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Find the coordinates of the point which divides the join of (-1, 7) and (4, -3) in the ratio 2 : 3.",
        ans: "<div class='step-line'>m₁ = 2, m₂ = 3; (x₁, y₁) = (-1, 7), (x₂, y₂) = (4, -3).</div><div class='step-line'>x = [2(4) + 3(-1)] / (2 + 3) = (8 - 3)/5 = 5/5 = <b>1</b>.<br>y = [2(-3) + 3(7)] / (2 + 3) = (-6 + 21)/5 = 15/5 = <b>3</b>.</div><span class='ans-box'>(1, 3)</span>",
        teacherNote: "<b>Criss-cross rule:</b> multiply m₁ with the SECOND point (x₂, y₂) and m₂ with the FIRST point (x₁, y₁)!",
        practice: { q: "Find the point dividing (1, 2) and (7, 8) in the ratio 1 : 2.", ans: "((7+2)/3, (8+4)/3) = <b>(3, 4)</b>." },
        steps: [{ badge: "Section Formula", html: "x = 5/5 = 1; y = 15/5 = 3" }, { badge: "Point", html: "<b>(1, 3)</b>" }]
      },
      {
        id: "c7_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Find the coordinates of point A, where AB is the diameter of a circle whose centre is (2, -3) and B is (1, 4).",
        ans: "<div class='step-line'>Centre O(2, -3) is the midpoint of AB. Let A = (x, y).</div><div class='step-line'>(x + 1)/2 = 2 ⇒ x + 1 = 4 ⇒ <b>x = 3</b>.<br>(y + 4)/2 = -3 ⇒ y + 4 = -6 ⇒ <b>y = -10</b>.</div><span class='ans-box'>A = (3, -10)</span>",
        teacherNote: "Check: midpoint of (3, -10) and (1, 4) is (4/2, -6/2) = (2, -3) ✓!",
        practice: { q: "Find A if centre is (0, 0) and B is (5, -2).", ans: "<b>(-5, 2)</b>." },
        steps: [{ badge: "Midpoint = O", html: "(x+1)/2=2, (y+4)/2=-3" }, { badge: "Answer", html: "<b>(3, -10)</b>" }]
      },
      {
        id: "c7_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Find the ratio in which the line segment joining (-3, 10) and (6, -8) is divided by (-1, 6).",
        ans: "<div class='step-line'>Let the ratio be <b>k : 1</b>. Use the x-coordinate:</div><div class='step-line'>(6k - 3) / (k + 1) = -1 ⇒ 6k - 3 = -k - 1 ⇒ 7k = 2 ⇒ <b>k = 2/7</b>.</div><div class='step-line'>Ratio = <b>2 : 7</b>. (Verify y: (-16 + 70)/9 = 54/9 = 6 ✓.)</div><span class='ans-box'>2 : 7</span>",
        teacherNote: "Always check the OTHER coordinate (y here) to guarantee zero arithmetic slips!",
        practice: { q: "Find the ratio in which (2, 1) divides (1, 0) and (4, 3).", ans: "(4k+1)/(k+1) = 2 ⇒ 2k = 1 ⇒ <b>1 : 2</b>." },
        steps: [{ badge: "Use k : 1", html: "6k - 3 = -k - 1 ⇒ k = 2/7" }, { badge: "Ratio", html: "<b>2 : 7</b>" }]
      },
      {
        id: "c7_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. Check whether (5, -2), (6, 4), and (7, -2) are the vertices of an isosceles triangle.",
        ans: "<div class='step-line'>AB = √[(6-5)² + (4+2)²] = √(1 + 36) = <b>√37</b>.<br>BC = √[(7-6)² + (-2-4)²] = √(1 + 36) = <b>√37</b>.<br>CA = √[(7-5)² + (-2+2)²] = √4 = <b>2</b>.</div><div class='step-line'>Since AB = BC = √37 (two sides equal), △ABC is an <b>isosceles triangle</b>.</div><span class='ans-box'>Yes, isosceles (AB = BC = √37)</span>",
        teacherNote: "Leave lengths in surd form (√37) — no need to compute decimals!",
        practice: { q: "Find the perimeter of this triangle.", ans: "<b>2 + 2√37 units</b>." },
        steps: [{ badge: "3 Sides", html: "√37, √37, 2" }, { badge: "Conclude", html: "<b>Isosceles ✓</b>" }]
      },
      {
        id: "c7_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. Find a relation between x and y such that the point (x, y) is equidistant from (3, 6) and (-3, 4).",
        ans: "<div class='step-line'>PA² = PB² ⇒ (x - 3)² + (y - 6)² = (x + 3)² + (y - 4)².</div><div class='step-line'>x² - 6x + 9 + y² - 12y + 36 = x² + 6x + 9 + y² - 8y + 16.<br>-12x - 4y + 20 = 0 ⇒ divide by -4: <b>3x + y - 5 = 0</b>.</div><span class='ans-box'>3x + y - 5 = 0</span>",
        teacherNote: "A 'relation' between x and y means a simplified linear equation! Geometrically, it is the perpendicular bisector of AB.",
        practice: { q: "Find a relation if (x, y) is equidistant from (7, 1) and (3, 5).", ans: "-8x + 8y + 16 = 0 ⇒ <b>x - y = 2</b>." },
        steps: [{ badge: "Expand PA²=PB²", html: "-12x - 4y + 20 = 0" }, { badge: "Simplify", html: "<b>3x + y - 5 = 0</b>" }]
      },
      {
        id: "c7_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. If Q(0, 1) is equidistant from P(5, -3) and R(x, 6), find the values of x. Also find QR.",
        ans: "<div class='step-line'>QP² = QR² ⇒ (0 - 5)² + (1 + 3)² = (x - 0)² + (6 - 1)².<br>25 + 16 = x² + 25 ⇒ x² = 16 ⇒ <b>x = ±4</b>.</div><div class='step-line'>QR = √(16 + 25) = <b>√41 units</b> (same for both x = 4 and x = -4!).</div><span class='ans-box'>x = ±4 • QR = √41 units</span>",
        teacherNote: "Notice 25 cancels on both sides immediately — super fast!",
        practice: { q: "Find distance PR when x = 4.", ans: "√[(4-5)² + (6+3)²] = √(1 + 81) = <b>√82 units</b>." },
        steps: [{ badge: "Set QP²=QR²", html: "x² = 16 ⇒ x = ±4" }, { badge: "Find QR", html: "<b>√41 units</b>" }]
      },
      {
        id: "c7_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. If (1, 2), (4, y), (x, 6), and (3, 5) are the vertices of a parallelogram taken in order, find x and y.",
        ans: "<div class='step-line'>Diagonals of a parallelogram bisect each other ⇒ <b>Midpoint(AC) = Midpoint(BD)</b>.</div><div class='step-line'>((1 + x)/2, (2 + 6)/2) = ((4 + 3)/2, (y + 5)/2).<br>x-parts: 1 + x = 7 ⇒ <b>x = 6</b>.<br>y-parts: 8 = y + 5 ⇒ <b>y = 3</b>.</div><span class='ans-box'>x = 6, y = 3</span>",
        teacherNote: "<b>Fastest Formula in Ch 7:</b> for parallelogram ABCD in order, xₐ + x_c = x_b + x_d and yₐ + y_c = y_b + y_d!",
        practice: { q: "If A(1, 1), B(4, 2), C(5, 6) form parallelogram ABCD, find D.", ans: "x = 1+5-4 = 2, y = 1+6-2 = 5 ⇒ <b>D(2, 5)</b>." },
        steps: [{ badge: "Equal Midpoints", html: "1+x = 7; 8 = y+5" }, { badge: "Solve", html: "<b>x = 6, y = 3</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c7_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Find the coordinates of the points of trisection of the line segment joining (4, -1) and (-2, -3).",
        ans: "<div class='step-line'>Trisection creates two points P and Q splitting AB into 3 equal parts:<br><b>P divides AB in ratio 1 : 2</b>; <b>Q divides AB in ratio 2 : 1</b>.</div><div class='step-line'>P = ([1(-2)+2(4)]/3, [1(-3)+2(-1)]/3) = <b>(2, -5/3)</b>.<br>Q = ([2(-2)+1(4)]/3, [2(-3)+1(-1)]/3) = <b>(0, -7/3)</b>.</div><span class='ans-box'>(2, -5/3) and (0, -7/3)</span>",
        teacherNote: "Once you find P, Q is simply the <b>midpoint of P and B</b>! Check: midpoint of (2, -5/3) and (-2, -3) = (0, -7/3) ✓.",
        practice: { q: "Find the trisection points of (2, -2) and (-7, 4).", ans: "<b>(-1, 0) and (-4, 2)</b>." },
        steps: [{ badge: "Ratio 1 : 2", html: "P = (2, -5/3)" }, { badge: "Ratio 2 : 1", html: "Q = (0, -7/3)" }]
      },
      {
        id: "c7_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Find the ratio in which the line segment joining A(1, -5) and B(-4, 5) is divided by the x-axis. Also find the coordinates of the point of division.",
        ans: "<div class='step-line'>Any point on the x-axis is P(x, 0). Let the ratio be <b>k : 1</b>.<br>Set y-coordinate = 0: (5k - 5)/(k + 1) = 0 ⇒ 5k = 5 ⇒ <b>k = 1</b>.</div><div class='step-line'>Ratio = <b>1 : 1</b> (midpoint!).<br>x = [1(-4) + 1(1)] / 2 = <b>-3/2</b>.</div><span class='ans-box'>Ratio 1 : 1 • Point (-3/2, 0)</span>",
        teacherNote: "Remember: x-axis gives <b>y = 0</b> first to solve k; y-axis gives <b>x = 0</b> first!",
        practice: { q: "Find the ratio in which the y-axis divides (5, -6) and (-1, -4), and the point.", ans: "(-k+5)/(k+1)=0 ⇒ <b>5 : 1</b>; point <b>(0, -13/3)</b>." },
        steps: [{ badge: "y = 0 ⇒ k", html: "5k - 5 = 0 ⇒ 1 : 1" }, { badge: "Find x", html: "<b>(-3/2, 0)</b>" }]
      },
      {
        id: "c7_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. Find the coordinates of the points which divide the line segment joining A(-2, 2) and B(2, 8) into four equal parts.",
        ans: "<div class='step-line'>Let the 3 points be P, Q, R:<br><b>Q</b> is midpoint of AB = ((-2+2)/2, (2+8)/2) = <b>(0, 5)</b>.</div><div class='step-line'><b>P</b> is midpoint of AQ = ((-2+0)/2, (2+5)/2) = <b>(-1, 7/2)</b>.<br><b>R</b> is midpoint of QB = ((0+2)/2, (5+8)/2) = <b>(1, 13/2)</b>.</div><span class='ans-box'>(-1, 7/2), (0, 5), (1, 13/2)</span>",
        teacherNote: "Using Midpoint three times is WAY faster and cleaner than using Section Formula with 1:3 and 3:1!",
        practice: { q: "What is the middle (2nd) point for (0, 0) and (8, 12)?", ans: "<b>(4, 6)</b> (others are (2, 3) and (6, 9))." },
        steps: [{ badge: "Mid of AB", html: "Q = (0, 5)" }, { badge: "Mid of AQ & QB", html: "(-1, 7/2) &amp; (1, 13/2)" }]
      },
      {
        id: "c7_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. Find the area of a rhombus whose vertices taken in order are (3, 0), (4, 5), (-1, 4), and (-2, -1).",
        ans: "<div class='step-line'>Use <b>Area = ½ × d₁ × d₂</b> via Distance Formula (NO deleted triangle-area formula needed!).</div><div class='step-line'>d₁ = AC = √[(-1-3)² + (4-0)²] = √(16 + 16) = <b>4√2</b>.<br>d₂ = BD = √[(-2-4)² + (-1-5)²] = √(36 + 36) = <b>6√2</b>.</div><div class='step-line'>Area = ½ × (4√2) × (6√2) = ½ × 24 × 2 = <b>24 sq. units</b>.</div><span class='ans-box'>24 sq. units</span>",
        teacherNote: "Watch how √2 × √2 = 2 cancels the ½ cleanly! Still 100% in the 2026–27 syllabus!",
        practice: { q: "Check all 4 side lengths of this rhombus.", ans: "AB = BC = CD = DA = <b>√26 units</b> ✓." },
        steps: [{ badge: "Diagonals", html: "AC = 4√2, BD = 6√2" }, { badge: "½·d₁·d₂", html: "<b>24 sq. units</b>" }]
      },
      {
        id: "c7_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Name the type of quadrilateral formed by A(-1, -2), B(1, 0), C(-1, 2), and D(-3, 0), giving reasons.",
        ans: "<div class='step-line'>Sides: AB = √(4+4) = <b>2√2</b>, BC = √(4+4) = <b>2√2</b>, CD = √(4+4) = <b>2√2</b>, DA = √(4+4) = <b>2√2</b>.</div><div class='step-line'>Diagonals: AC = √(0+16) = <b>4</b>, BD = √(16+0) = <b>4</b>.</div><div class='step-line'>All 4 sides equal AND both diagonals equal ⇒ <b>Square</b>.</div><span class='ans-box'>Square</span>",
        teacherNote: "NEVER conclude 'square' from 4 equal sides alone — you MUST check both diagonals! (Equal ⇒ Square; Unequal ⇒ Rhombus.)",
        practice: { q: "What quadrilateral has AB = CD, BC = DA, and AC ≠ BD?", ans: "<b>Parallelogram</b> (if AC = BD, then Rectangle)." },
        steps: [{ badge: "4 Sides", html: "All = 2√2" }, { badge: "2 Diagonals", html: "Both = 4 ⇒ <b>Square</b>" }]
      },
      {
        id: "c7_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. If A and B are (-2, -2) and (2, -4) respectively, find the coordinates of P such that AP = (3/7)AB and P lies on segment AB.",
        ans: "<div class='step-line'>AP/AB = 3/7 ⇒ PB = AB - AP = (4/7)AB ⇒ <b>ratio AP : PB = 3 : 4</b> (NOT 3 : 7!).</div><div class='step-line'>x = [3(2) + 4(-2)] / (3 + 4) = (6 - 8)/7 = <b>-2/7</b>.<br>y = [3(-4) + 4(-2)] / (3 + 4) = (-12 - 8)/7 = <b>-20/7</b>.</div><span class='ans-box'>P = (-2/7, -20/7)</span>",
        teacherNote: "<b>#1 Section Formula Trap:</b> AP = (3/7)AB means 3 parts + 4 parts = 7 total parts, so the ratio is <b>3 : 4</b>!",
        practice: { q: "If AP = (2/5)AB, what ratio AP : PB do you plug into Section Formula?", ans: "<b>2 : 3</b> (since 5 - 2 = 3)." },
        steps: [{ badge: "AP : PB = 3 : 4", html: "7 - 3 = 4 parts" }, { badge: "Section Formula", html: "<b>(-2/7, -20/7)</b>" }]
      },
      {
        id: "c7_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. Check whether the points A(1, 7), B(4, 2), C(-1, -1), and D(-4, 4) form a square, rectangle, or rhombus.",
        ans: "<div class='step-line'>Sides: AB = √(9+25) = √34, BC = √(25+9) = √34, CD = √(9+25) = √34, DA = √(25+9) = √34.</div><div class='step-line'>Diagonals: AC = √(4+64) = <b>√68</b>, BD = √(64+4) = <b>√68</b>.</div><div class='step-line'>All 4 sides equal (√34) and both diagonals equal (√68) ⇒ <b>Square</b>.</div><span class='ans-box'>Square (side √34, diag √68)</span>",
        teacherNote: "Fun check: diag = side × √2 = √34 × √2 = √68 ✓!",
        practice: { q: "Find the area of square ABCD.", ans: "(√34)² = <b>34 sq. units</b>." },
        steps: [{ badge: "4 Sides", html: "All = √34" }, { badge: "Diagonals", html: "Both = √68 ⇒ <b>Square</b>" }]
      },
      {
        id: "c7_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. Find the ratio in which the line 2x + y - 4 = 0 divides the line segment joining A(2, -2) and B(3, 7).",
        ans: "<div class='step-line'>Let P divide AB in ratio <b>k : 1</b>.<br>P = ((3k + 2)/(k + 1), (7k - 2)/(k + 1)).</div><div class='step-line'>Since P lies on 2x + y - 4 = 0, substitute P:<br>2(3k + 2) + (7k - 2) - 4(k + 1) = 0 ⇒ 6k + 4 + 7k - 2 - 4k - 4 = 0 ⇒ 9k - 2 = 0 ⇒ <b>k = 2/9</b>.</div><span class='ans-box'>2 : 9</span>",
        teacherNote: "Multiply the whole equation by (k + 1) right away to clear fractions cleanly!",
        practice: { q: "Find the ratio in which the line 3x + y - 9 = 0 divides (1, 3) and (2, 7).", ans: "3(2k+1)+(7k+3)-9(k+1)=0 ⇒ 4k-3=0 ⇒ <b>3 : 4</b>." },
        steps: [{ badge: "Write P(k)", html: "((3k+2)/(k+1), (7k-2)/(k+1))" }, { badge: "Plug into Line", html: "9k = 2 ⇒ <b>2 : 9</b>" }]
      },
      {
        id: "c7_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. Find the centre of a circle passing through the points (6, -6), (3, -7), and (3, 3).",
        ans: "<div class='step-line'>Let centre be O(x, y). Radii are equal: <b>OA² = OB² = OC²</b>.</div><div class='step-line'>From OB² = OC²: (x - 3)² + (y + 7)² = (x - 3)² + (y - 3)² ⇒ (y + 7)² = (y - 3)² ⇒ 20y = -40 ⇒ <b>y = -2</b>.</div><div class='step-line'>From OA² = OC² with y = -2: (x - 6)² + 16 = (x - 3)² + 25 ⇒ -6x + 18 = 0 ⇒ <b>x = 3</b>.</div><span class='ans-box'>Centre = (3, -2) • Radius = 5</span>",
        teacherNote: "Start with OB² = OC² first because both share x = 3 — (x - 3)² cancels instantly! Check: OA = OB = OC = 5 ✓.",
        practice: { q: "Find the radius of this circle.", ans: "OC = √[(3-3)² + (3-(-2))²] = <b>5 units</b>." },
        steps: [{ badge: "OB² = OC²", html: "y = -2" }, { badge: "OA² = OC²", html: "x = 3 ⇒ <b>(3, -2)</b>" }]
      },
      {
        id: "c7_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. Show that the points A(7, 10), B(-2, 5), and C(3, -4) are the vertices of an isosceles right triangle.",
        ans: "<div class='step-line'>AB² = (-2-7)² + (5-10)² = 81 + 25 = <b>106</b>.<br>BC² = (3+2)² + (-4-5)² = 25 + 81 = <b>106</b>.<br>AC² = (3-7)² + (-4-10)² = 16 + 196 = <b>212</b>.</div><div class='step-line'>AB = BC = √106 (isosceles) AND AB² + BC² = 106 + 106 = 212 = AC² (right-angled at B!).</div><span class='ans-box'>Isosceles right triangle (∠B = 90°)</span>",
        teacherNote: "Checking AB² + BC² = AC² avoids unnecessary square roots — right angle lies opposite the longest side AC, so ∠B = 90°.",
        practice: { q: "Find the area of right triangle ABC.", ans: "½ × √106 × √106 = <b>53 sq. units</b>." },
        steps: [{ badge: "Squared Sides", html: "106, 106, 212" }, { badge: "Conclude", html: "AB=BC &amp; 106+106=212 ✓" }]
      },

      /* ==================== PART D – 4 MARK PROOFS & CASE STUDY (10) ==================== */
      {
        id: "c7_q31", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q31. For Sports Day in a rectangular ground ABCD, 100 flower pots are placed 1 m apart along AD. Niharika runs ¼th of AD on the 2nd line and posts a green flag. Preet runs ⅕th of AD on the 8th line and posts a red flag.<br>(i) Write coordinates of both flags.<br>(ii) Find the distance between them.<br>(iii) Where should Rashmi post a blue flag halfway between them?",
        ans: "<div class='step-line'><b>(i)</b> ¼ of 100 = 25 ⇒ Green <b>G(2, 25)</b>; ⅕ of 100 = 20 ⇒ Red <b>R(8, 20)</b>.</div><div class='step-line'><b>(ii)</b> GR = √[(8 - 2)² + (20 - 25)²] = √(36 + 25) = <b>√61 m</b>.</div><div class='step-line'><b>(iii)</b> Midpoint = ((2 + 8)/2, (25 + 20)/2) = <b>(5, 22.5)</b> (5th line, 22.5 m distance).</div><span class='ans-box'>G(2,25), R(8,20) • √61 m • 5th line, 22.5 m</span>",
        teacherNote: "NCERT Ex 7.2 Q3 — one of the most popular CBSE case studies ever! Line number = x, distance along AD = y.",
        practice: { q: "If a yellow flag is placed at (2, 25) and another at (8, 33), find the distance between them.", ans: "√(36 + 64) = <b>10 m</b>." },
        steps: [{ badge: "Coordinates", html: "G(2,25), R(8,20)" }, { badge: "Dist & Mid", html: "√61 m; (5, 22.5)" }]
      },
      {
        id: "c7_q32", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q32. Find the lengths of the medians of a triangle whose vertices are A(7, -3), B(5, 3), and C(3, -1).",
        ans: "<div class='step-line'>Midpoints of sides:<br>D (of BC) = (4, 1); E (of CA) = (5, -2); F (of AB) = (6, 0).</div><div class='step-line'>AD = √[(4-7)² + (1+3)²] = √(9+16) = <b>5 units</b>.<br>BE = √[(5-5)² + (-2-3)²] = √25 = <b>5 units</b>.<br>CF = √[(6-3)² + (0+1)²] = √(9+1) = <b>√10 units</b>.</div><span class='ans-box'>5, 5, and √10 units</span>",
        teacherNote: "A median joins a vertex to the midpoint of the OPPOSITE side! Double-check AD = BE = 5 (△ABC is isosceles with CA = CB).",
        practice: { q: "Find the centroid of △ABC.", ans: "((7+5+3)/3, (-3+3-1)/3) = <b>(5, -1/3)</b>." },
        steps: [{ badge: "Midpoints", html: "D(4,1), E(5,-2), F(6,0)" }, { badge: "Distances", html: "<b>5, 5, √10</b>" }]
      },
      {
        id: "c7_q33", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q33. A(4, 2), B(6, 5), and C(1, 4) are the vertices of △ABC. Find:<br>(i) D, the midpoint of BC.<br>(ii) P on AD such that AP : PD = 2 : 1.<br>(iii) Verify P matches the centroid formula.",
        ans: "<div class='step-line'><b>(i)</b> D = ((6+1)/2, (5+4)/2) = <b>(7/2, 9/2)</b>.</div><div class='step-line'><b>(ii)</b> P splits A(4,2) to D(7/2, 9/2) in 2:1:<br>x = [2(7/2)+1(4)]/3 = 11/3; y = [2(9/2)+1(2)]/3 = 11/3 ⇒ <b>P(11/3, 11/3)</b>.</div><div class='step-line'><b>(iii)</b> Centroid G = ((4+6+1)/3, (2+5+4)/3) = <b>(11/3, 11/3) ✓</b>!</div><span class='ans-box'>D(7/2, 9/2) • P = G = (11/3, 11/3)</span>",
        teacherNote: "That's exactly HOW the centroid formula is derived: the centroid divides every median in ratio <b>2 : 1</b> from the vertex!",
        practice: { q: "Find the ratio in which centroid divides a median from the SIDE midpoint to the vertex.", ans: "Reversed: <b>1 : 2</b>." },
        steps: [{ badge: "Midpoint D", html: "(7/2, 9/2)" }, { badge: "2 : 1 Split", html: "<b>(11/3, 11/3)</b> ✓" }]
      },
      {
        id: "c7_q34", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q34. On a city map grid (1 unit = 1 km), a Hospital is at H(1, 1), a School at S(5, 4), and a Library at L(9, 7).<br>(i) Find HS, SL, and HL.<br>(ii) Are the three buildings along one straight road?<br>(iii) If a bus stop is placed midway between H and L, which building is it at?",
        ans: "<div class='step-line'><b>(i)</b> HS = √(16+9) = <b>5 km</b>; SL = √(16+9) = <b>5 km</b>; HL = √(64+36) = <b>10 km</b>.</div><div class='step-line'><b>(ii)</b> HS + SL = 5 + 5 = 10 = HL ⇒ <b>Yes, collinear</b> (straight road!).</div><div class='step-line'><b>(iii)</b> Midpoint of HL = ((1+9)/2, (1+7)/2) = (5, 4) = <b>School (S)</b>.</div><span class='ans-box'>5, 5, 10 km • Collinear • School</span>",
        teacherNote: "Clean 3-4-5 triangles scaled by 1 and 2! Distance collinearity check handles 2026–27 perfectly.",
        practice: { q: "How far is the School from the Origin (0, 0)?", ans: "√(25 + 16) = <b>√41 km</b>." },
        steps: [{ badge: "3 Distances", html: "5, 5, 10 km" }, { badge: "Collinear & Mid", html: "Yes; <b>School (5, 4)</b>" }]
      },
      {
        id: "c7_q35", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q35. Prove that the points A(-4, -1), B(-2, -4), C(4, 0), and D(2, 3) are the vertices of a rectangle. Also find its area.",
        ans: "<div class='step-line'>Opposite sides:<br>AB = √(4 + 9) = <b>√13</b>; CD = √(4 + 9) = <b>√13</b>.<br>BC = √(36 + 16) = <b>√52 = 2√13</b>; DA = √(36 + 16) = <b>2√13</b>.</div><div class='step-line'>Diagonals: AC = √(64 + 1) = <b>√65</b>; BD = √(16 + 49) = <b>√65</b>.</div><div class='step-line'>Opposite sides equal &amp; diagonals equal ⇒ <b>Rectangle</b>.<br>Area = AB × BC = √13 × 2√13 = <b>26 sq. units</b>.</div><span class='ans-box'>Rectangle • Area = 26 sq. units</span>",
        teacherNote: "Always check diagonals (AC = BD) to distinguish a Rectangle from an ordinary Parallelogram!",
        practice: { q: "Find the perimeter of rectangle ABCD.", ans: "2(√13 + 2√13) = <b>6√13 units</b>." },
        steps: [{ badge: "Sides & Diags", html: "√13, 2√13; diags √65" }, { badge: "Area", html: "√13·2√13 = <b>26</b>" }]
      },
      {
        id: "c7_q36", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q36. If the point C(-1, 2) divides internally the line segment joining A(2, 5) and B(x, y) in the ratio 3 : 4, find the coordinates of B.",
        ans: "<div class='step-line'>m₁ = 3, m₂ = 4.<br>x-part: [3x + 4(2)] / 7 = -1 ⇒ 3x + 8 = -7 ⇒ 3x = -15 ⇒ <b>x = -5</b>.</div><div class='step-line'>y-part: [3y + 4(5)] / 7 = 2 ⇒ 3y + 20 = 14 ⇒ 3y = -6 ⇒ <b>y = -2</b>.</div><span class='ans-box'>B = (-5, -2)</span>",
        teacherNote: "Check by plugging B(-5, -2) back: x = (-15 + 8)/7 = -1 ✓, y = (-6 + 20)/7 = 2 ✓!",
        practice: { q: "Find x² + y² for point B.", ans: "25 + 4 = <b>29</b>." },
        steps: [{ badge: "x equation", html: "3x + 8 = -7 ⇒ -5" }, { badge: "y equation", html: "3y + 20 = 14 ⇒ -2" }]
      },
      {
        id: "c7_q37", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q37. In a rectangular classroom, four students sit at A(3, 4), B(6, 7), C(9, 4), and D(6, 1).<br>(i) Find all four side lengths.<br>(ii) Find both diagonal lengths.<br>(iii) Do Champa's friends form a square?",
        ans: "<div class='step-line'><b>(i)</b> AB = √(9+9) = <b>3√2</b>; BC = √(9+9) = <b>3√2</b>; CD = √(9+9) = <b>3√2</b>; DA = √(9+9) = <b>3√2</b>.</div><div class='step-line'><b>(ii)</b> AC = √(36+0) = <b>6</b>; BD = √(0+36) = <b>6</b>.</div><div class='step-line'><b>(iii)</b> Yes! All 4 sides are equal (3√2) and both diagonals are equal (6) ⇒ <b>Square</b>.</div><span class='ans-box'>Yes, Square (side 3√2, diag 6)</span>",
        teacherNote: "NCERT Ex 7.1 Q5 — Champa is right! Bonus check: area = (3√2)² = 18 sq. units.",
        practice: { q: "Where is the centre of the square?", ans: "Midpoint of AC = <b>(6, 4)</b>." },
        steps: [{ badge: "Sides", html: "All = 3√2" }, { badge: "Diags", html: "Both = 6 ⇒ <b>Square ✓</b>" }]
      },
      {
        id: "c7_q38", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q38. The midpoints of the sides of a triangle are D(1, 2), E(2, 5), and F(5, 3). Find the centroid of the original triangle (and its vertices).",
        ans: "<div class='step-line'>Let vertices be A(x₁,y₁), B(x₂,y₂), C(x₃,y₃).<br>x₁+x₂ = 2, x₂+x₃ = 4, x₃+x₁ = 10 ⇒ add all: 2(x₁+x₂+x₃) = 16 ⇒ <b>sum = 8</b>.</div><div class='step-line'>Subtract each pair: x₃ = 6, x₁ = 4, x₂ = -2.<br>Similarly y₁+y₂ = 4, y₂+y₃ = 10, y₃+y₁ = 6 ⇒ sum = 10 ⇒ y₃ = 6, y₁ = 0, y₂ = 4.</div><div class='step-line'>Vertices: <b>A(4, 0), B(-2, 4), C(6, 6)</b>.<br>Centroid = <b>(8/3, 10/3)</b> (matches centroid of △DEF!).</div><span class='ans-box'>A(4,0), B(-2,4), C(6,6) • G(8/3, 10/3)</span>",
        teacherNote: "Awesome geometry fact: the centroid of △ABC is ALWAYS identical to the centroid of its midpoint triangle △DEF!",
        practice: { q: "Verify midpoint of A(4,0) and B(-2,4) equals D(1,2).", ans: "((4-2)/2, (0+4)/2) = <b>(1, 2) ✓</b>." },
        steps: [{ badge: "Sum Pairs", html: "Σx = 8, Σy = 10" }, { badge: "Vertices & G", html: "(4,0),(-2,4),(6,6); G(8/3,10/3)" }]
      },
      {
        id: "c7_q39", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q39. The two opposite vertices of a square are (-1, 2) and (3, 2). Find the coordinates of the other two vertices.",
        ans: "<div class='step-line'>Let A(-1, 2), C(3, 2), and unknown vertex B(x, y).<br>Equal sides: AB² = BC² ⇒ (x + 1)² + (y - 2)² = (x - 3)² + (y - 2)².<br>⇒ x + 1 = -(x - 3) ⇒ 2x = 2 ⇒ <b>x = 1</b>.</div><div class='step-line'>Right angle at B: AB² + BC² = AC² = (3 - (-1))² = 16.<br>2[(1 + 1)² + (y - 2)²] = 16 ⇒ 4 + (y - 2)² = 8 ⇒ (y - 2)² = 4 ⇒ y - 2 = ±2 ⇒ <b>y = 4 or 0</b>.</div><span class='ans-box'>(1, 0) and (1, 4)</span>",
        teacherNote: "Visualise it! Midpoint of (-1, 2) and (3, 2) is (1, 2), half-diagonal = 2 → go 2 up and 2 down to get (1, 4) and (1, 0)!",
        practice: { q: "Find the other two vertices if opposite vertices are (0, 0) and (4, 0).", ans: "<b>(2, 2) and (2, -2)</b>." },
        steps: [{ badge: "AB = BC", html: "x = 1" }, { badge: "AB²+BC²=AC²", html: "(y-2)² = 4 ⇒ <b>(1,0), (1,4)</b>" }]
      },
      {
        id: "c7_q40", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q40. Prove that the midpoint of the hypotenuse of a right triangle with vertices O(0, 0), A(2a, 0), and B(0, 2b) is equidistant from all three vertices.",
        ans: "<div class='step-line'>Hypotenuse is AB. Midpoint M = ((2a + 0)/2, (0 + 2b)/2) = <b>(a, b)</b>.</div><div class='step-line'>MO = √(a² + b²).<br>MA = √[(a - 2a)² + (b - 0)²] = √(a² + b²).<br>MB = √[(a - 0)² + (b - 2b)²] = √(a² + b²).</div><div class='step-line'>Since <b>MO = MA = MB = √(a² + b²)</b>, M is equidistant from all three vertices!</div><span class='ans-box'>Hence proved: MO = MA = MB</span>",
        teacherNote: "This is the famous coordinate-geometry proof that the midpoint of the hypotenuse is the circumcentre of every right triangle!",
        practice: { q: "Find the circumcentre of right triangle (0,0), (6,0), (0,8).", ans: "Midpoint of hypotenuse = <b>(3, 4)</b> (radius 5)." },
        steps: [{ badge: "Midpoint M", html: "(a, b)" }, { badge: "3 Distances", html: "All = √(a² + b²) ✓" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c7_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. If the point P(x, y) is equidistant from the points A(a + b, b - a) and B(a - b, a + b), prove that bx = ay.",
        ans: "<div class='step-line'>PA² = PB² ⇒ [x - (a + b)]² + [y - (b - a)]² = [x - (a - b)]² + [y - (a + b)]².</div><div class='step-line'>Notice x², y², a², b² cancel completely on both sides! Only cross terms remain:<br>-2x(a + b) - 2y(b - a) = -2x(a - b) - 2y(a + b).</div><div class='step-line'>Divide by -2: ax + bx + by - ay = ax - bx + ay + by.<br>Cancel ax and by: 2bx = 2ay ⇒ <b>bx = ay</b>.</div><span class='ans-box'>Hence proved: bx = ay</span>",
        teacherNote: "<b>HOTS Lifesaver:</b> don't expand (a+b)²! Since (a+b)² + (b-a)² = (a-b)² + (a+b)² automatically, every squared term cancels immediately!",
        practice: { q: "If a = 3, b = 2, write the linear equation of the locus of P.", ans: "<b>2x = 3y</b> (passes through origin!)." },
        steps: [{ badge: "Cancel Squares", html: "Cross terms only" }, { badge: "Simplify", html: "2bx = 2ay ⇒ <b>bx = ay ✓</b>" }]
      },
      {
        id: "c7_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. Points A(2, 1) and B(5, -8) are trisected by P and Q (P nearer to A). If P also lies on the line 2x - y + k = 0, find k.",
        ans: "<div class='step-line'>P nearer to A ⇒ <b>AP : PB = 1 : 2</b>.</div><div class='step-line'>P = ([1(5) + 2(2)]/3, [1(-8) + 2(1)]/3) = (9/3, -6/3) = <b>(3, -2)</b>.</div><div class='step-line'>Plug P(3, -2) into 2x - y + k = 0:<br>2(3) - (-2) + k = 0 ⇒ 6 + 2 + k = 0 ⇒ <b>k = -8</b>.</div><span class='ans-box'>k = -8</span>",
        teacherNote: "Watch the double negative: -(-2) = <b>+2</b>, NOT -2!",
        practice: { q: "Find Q (the other trisection point).", ans: "Midpoint of (3,-2) &amp; (5,-8) = <b>(4, -5)</b>." },
        steps: [{ badge: "Find P (1:2)", html: "(3, -2)" }, { badge: "Plug into Line", html: "8 + k = 0 ⇒ <b>k = -8</b>" }]
      },
      {
        id: "c7_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. Find the length of the line segment joining A(-3, -4) and B(1, 2) and show that point P(-1, -1) is its midpoint; then find the ratio in which the x-axis divides PB.",
        ans: "<div class='step-line'>AB = √[(1+3)² + (2+4)²] = √(16 + 36) = √52 = <b>2√13 units</b>.<br>Midpoint of AB = ((-3+1)/2, (-4+2)/2) = <b>(-1, -1) = P ✓</b>.</div><div class='step-line'>Let x-axis divide P(-1, -1) and B(1, 2) in ratio k : 1 ⇒ y = 0:<br>(2k - 1)/(k + 1) = 0 ⇒ <b>k = 1/2 ⇒ ratio 1 : 2</b>.</div><span class='ans-box'>2√13 units • P = midpoint • Ratio 1 : 2</span>",
        teacherNote: "Three concepts combined cleanly in one HOTS question: Distance + Midpoint + Section Formula!",
        practice: { q: "Find the point where the x-axis meets PB.", ans: "([½(1)+(-1)]/(3/2), 0) = <b>(-1/3, 0)</b>." },
        steps: [{ badge: "AB & Mid", html: "2√13; P(-1,-1) ✓" }, { badge: "x-axis Ratio", html: "2k - 1 = 0 ⇒ <b>1 : 2</b>" }]
      },
      {
        id: "c7_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If (-4, 3) and (4, 3) are two vertices of an equilateral triangle, find the coordinates of the third vertex, given that the origin lies inside the triangle.",
        ans: "<div class='step-line'>Let A(-4, 3), B(4, 3), C(x, y). Side AB = 8 units.<br>CA² = CB² ⇒ (x + 4)² = (x - 4)² ⇒ <b>x = 0</b>.</div><div class='step-line'>CA² = AB² = 64 ⇒ (0 + 4)² + (y - 3)² = 64 ⇒ (y - 3)² = 48 ⇒ y = <b>3 ± 4√3</b>.</div><div class='step-line'>Since the origin (0, 0) lies INSIDE the triangle (below y = 3), choose the negative sign:<br><b>C = (0, 3 - 4√3)</b> (≈ -3.93).</div><span class='ans-box'>(0, 3 - 4√3)</span>",
        teacherNote: "Read every word of the question! Both 3 + 4√3 and 3 - 4√3 give equilateral triangles, but only <b>3 - 4√3</b> puts (0, 0) inside!",
        practice: { q: "Find the altitude of this equilateral triangle.", ans: "(√3/2) × 8 = <b>4√3 units</b>." },
        steps: [{ badge: "Symmetry", html: "x = 0" }, { badge: "Origin Inside", html: "y = <b>3 - 4√3</b>" }]
      },
      {
        id: "c7_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> The point (0, 4) lies on the y-axis and is equidistant from (3, 0) and (-3, 0).<br><b>Reason (R):</b> Every point on the y-axis is equidistant from (a, 0) and (-a, 0).",
        ans: "<div class='step-line'>Distance from (0, 4) to (3, 0) = √(9 + 16) = 5; to (-3, 0) = √(9 + 16) = 5 ⇒ A is <b>TRUE</b>.<br>For any (0, y), both distances equal √(a² + y²) ⇒ R is <b>TRUE</b> and correctly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "The y-axis is literally the perpendicular bisector of the segment joining (a, 0) and (-a, 0)!",
        practice: { q: "Which axis is equidistant from (0, 5) and (0, -5)?", ans: "The <b>x-axis</b>." },
        steps: [{ badge: "Check Both", html: "Both = 5; √(a²+y²) ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c7_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. Two radio towers stand at points A(-2, -1) and B(6, 5) on a town coordinate grid (1 unit = 1 km).<br><b>(i)</b> Using the Distance Formula, find the straight-line distance AB between the two towers.<br><b>(ii)</b> A relay station P(x, y) divides the line segment AB internally in the ratio 1 : 3 (closer to A). Find the coordinates of P using the Section Formula.<br><b>(iii)</b> Verify collinearity by calculating AP and PB and showing AP + PB = AB.<br><b>(iv)</b> Find the coordinates of a point Q on the <b>x-axis</b> that is equidistant from A and B.",
        ans: "<div class='step-line'><b>(i) Distance AB:</b><br>AB = √[(x₂ - x₁)² + (y₂ - y₁)²] = √[(6 - (-2))² + (5 - (-1))²] = √[8² + 6²] = √(64 + 36) = √100 = <b>10 km</b>.</div><div class='step-line'><b>(ii) Section Formula (m₁ = 1, m₂ = 3):</b><br>x = [m₁x₂ + m₂x₁] / (m₁ + m₂) = [1(6) + 3(-2)] / (1 + 3) = (6 - 6) / 4 = <b>0</b>.<br>y = [m₁y₂ + m₂y₁] / (m₁ + m₂) = [1(5) + 3(-1)] / (1 + 3) = (5 - 3) / 4 = 2/4 = <b>0.5</b> (or <b>1/2</b>).<br>So <b>P = (0, 0.5)</b> (lies directly on the y-axis!).</div><div class='step-line'><b>(iii) Collinearity Verification:</b><br>AP = √[(0 + 2)² + (0.5 + 1)²] = √[2² + 1.5²] = √(4 + 2.25) = √6.25 = <b>2.5 km</b>.<br>PB = √[(6 - 0)² + (5 - 0.5)²] = √[6² + 4.5²] = √(36 + 20.25) = √56.25 = <b>7.5 km</b>.<br>AP + PB = 2.5 + 7.5 = <b>10 km = AB ✓</b> (and AP : PB = 2.5 : 7.5 = 1 : 3 ✓).</div><div class='step-line'><b>(iv) Point Q(x, 0) on x-axis equidistant from A and B:</b><br>QA² = QB² ⇒ (x + 2)² + (0 + 1)² = (x - 6)² + (0 - 5)².<br>x² + 4x + 5 = x² - 12x + 61 ⇒ 16x = 56 ⇒ x = 56/16 = <b>7/2 = 3.5</b>.<br>So <b>Q = (3.5, 0)</b> (or <b>(7/2, 0)</b>).<br><i>Check:</i> QA² = 5.5² + 1 = 31.25; QB² = (-2.5)² + 25 = 31.25 ✓.</div><span class='ans-box'>AB = 10 km • P(0, 0.5) • AP+PB = 10 ✓ • Q(3.5, 0)</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 288' role='img' aria-label='Coordinate plane showing A(-2,-1), B(6,5), right triangle for distance formula, and dividing point P(0,0.5) in ratio 1:3' style='width:100%;max-width:460px;height:auto;display:block;margin:0 auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;'><g stroke='#e2e8f0' stroke-width='1'><line x1='80' y1='32' x2='80' y2='244'/><line x1='115' y1='32' x2='115' y2='244'/><line x1='185' y1='32' x2='185' y2='244'/><line x1='220' y1='32' x2='220' y2='244'/><line x1='255' y1='32' x2='255' y2='244'/><line x1='290' y1='32' x2='290' y2='244'/><line x1='325' y1='32' x2='325' y2='244'/><line x1='360' y1='32' x2='360' y2='244'/><line x1='395' y1='32' x2='395' y2='244'/><line x1='52' y1='60' x2='418' y2='60'/><line x1='52' y1='90' x2='418' y2='90'/><line x1='52' y1='120' x2='418' y2='120'/><line x1='52' y1='150' x2='418' y2='150'/><line x1='52' y1='210' x2='418' y2='210'/><line x1='52' y1='240' x2='418' y2='240'/></g><line x1='45' y1='180' x2='424' y2='180' stroke='#0f172a' stroke-width='2'/><line x1='150' y1='248' x2='150' y2='26' stroke='#0f172a' stroke-width='2'/><polygon points='428,180 419,175 419,185' fill='#0f172a'/><polygon points='150,22 145,31 155,31' fill='#0f172a'/><text x='436' y='184' font-family='sans-serif' font-size='13' font-weight='700' fill='#0f172a'>x</text><text x='150' y='17' text-anchor='middle' font-family='sans-serif' font-size='13' font-weight='700' fill='#0f172a'>y</text><text x='141' y='195' text-anchor='end' font-family='sans-serif' font-size='11' font-weight='600' fill='#475569'>O</text><line x1='80' y1='210' x2='360' y2='210' stroke='#0284c7' stroke-width='2' stroke-dasharray='5,4'/><line x1='360' y1='210' x2='360' y2='30' stroke='#0284c7' stroke-width='2' stroke-dasharray='5,4'/><polyline points='348,210 348,198 360,198' fill='none' stroke='#0284c7' stroke-width='1.8'/><line x1='80' y1='210' x2='360' y2='30' stroke='#b91c1c' stroke-width='2.8'/><circle cx='80' cy='210' r='5' fill='#0f172a'/><circle cx='360' cy='30' r='5' fill='#0f172a'/><circle cx='150' cy='165' r='5.5' fill='#b91c1c' stroke='#ffffff' stroke-width='1.5'/><circle cx='360' cy='210' r='3.5' fill='#0284c7'/><text x='72' y='228' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>A(-2, -1)</text><text x='362' y='22' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>B(6, 5)</text><text x='158' y='162' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='700' fill='#b91c1c'>P(0, 0.5)</text><text x='108' y='184' text-anchor='middle' font-family='sans-serif' font-size='10.5' font-weight='700' fill='#b91c1c'>m₁=1</text><text x='255' y='92' text-anchor='middle' font-family='sans-serif' font-size='10.5' font-weight='700' fill='#b91c1c'>m₂=3</text><text x='220' y='227' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0284c7'>Δx = x₂ − x₁ = 8</text><text x='368' y='124' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='700' fill='#0284c7'>Δy = 6</text><rect x='22' y='254' width='416' height='26' rx='6' fill='#eff6ff' stroke='#93c5fd' stroke-width='1.2'/><text x='230' y='271' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='700' fill='#1e3a8a'>d = √[(x₂−x₁)² + (y₂−y₁)²] = 10 &#160;|&#160; P = ((m₁x₂+m₂x₁)/(m₁+m₂), (m₁y₂+m₂y₁)/(m₁+m₂))</text></svg><div class='diagram-cap'>Fig 7.1: Coordinate plane showing A(-2, -1), B(6, 5), the right triangle for the Distance Formula (6–8–10), and dividing point P(0, 0.5) in ratio 1 : 3.</div></div>",
        teacherNote: "<b>Zero-Error Board Habit:</b> Always write the Section Formula with the criss-cross rule (<b>m₁</b> multiplies <b>B</b>, <b>m₂</b> multiplies <b>A</b>), and remember that in 2026–27 collinearity is checked ONLY via <b>AP + PB = AB</b> (never the deleted triangle-area formula!).",
        practice: {
          q: "For towers C(-1, 2) and D(5, 10), find distance CD, point R dividing CD internally in ratio 1 : 2, and verify CR + RD = CD.",
          ans: "CD = √(36 + 64) = <b>10 units</b>; R = ([1(5)+2(-1)]/3, [1(10)+2(2)]/3) = <b>(1, 14/3)</b>; CR = <b>10/3</b>, RD = <b>20/3</b> ⇒ CR + RD = 30/3 = 10 = CD ✓."
        },
        steps: [
          {
            badge: "Part (i): Distance Formula",
            html: "<div class='bb-factor-box'>A(-2, -1), B(6, 5)<br>Δx = 6 − (−2) = <b>8</b> &nbsp;|&nbsp; Δy = 5 − (−1) = <b>6</b><br>AB = √(8² + 6²) = √(64 + 36) = √100</div><div style='margin-top:6px;'><span class='bb-ans-pill'>AB = 10 km</span></div>",
            note: "Watch the double negative carefully: 6 − (−2) = 8 and 5 − (−1) = 6. That gives a clean 6–8–10 right triangle!",
            speech: "First, find the distance A B using the distance formula. Subtract the x coordinates: 6 minus negative 2 equals 8. Subtract the y coordinates: 5 minus negative 1 equals 6. Square and add: 64 plus 36 equals 100. The square root of 100 is 10 kilometres."
          },
          {
            badge: "Part (ii): Section Formula (1 : 3)",
            html: "<div class='bb-factor-box'>m₁ = 1, m₂ = 3 (criss-cross m₁ with B, m₂ with A!)<br>x = [1(6) + 3(−2)] / (1 + 3) = (6 − 6) / 4 = <b>0</b><br>y = [1(5) + 3(−1)] / (1 + 3) = (5 − 3) / 4 = <b>0.5</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>P = (0, 0.5)</span></div>",
            note: "Multiply m₁ = 1 with B(6, 5) and m₂ = 3 with A(-2, -1). Point P lands right on the y-axis at (0, 0.5)!",
            speech: "Next, apply the section formula for ratio 1 to 3. Multiply 1 with point B and 3 with point A, then divide by 1 plus 3, which is 4. For x: 6 minus 6 divided by 4 equals 0. For y: 5 minus 3 divided by 4 equals 0.5. So P is 0 comma 0.5."
          },
          {
            badge: "Part (iii): Verify AP + PB = AB",
            html: "<div class='bb-factor-box'>AP = √[(0+2)² + (0.5+1)²] = √(4 + 2.25) = √6.25 = <b>2.5 km</b><br>PB = √[(6−0)² + (5−0.5)²] = √(36 + 20.25) = √56.25 = <b>7.5 km</b><br>AP + PB = 2.5 + 7.5 = <span class='bb-sub-ans'>10 km = AB ✓</span></div>",
            note: "Both roots are exact! Also notice 2.5 : 7.5 = 1 : 3, confirming P divides AB in the exact requested ratio.",
            speech: "To verify collinearity, calculate both sub-distances. A P equals square root of 6.25, which is 2.5 kilometres. P B equals square root of 56.25, which is 7.5 kilometres. Adding them gives 10 kilometres, matching A B exactly."
          },
          {
            badge: "Part (iv): Equidistant Point Q on x-axis",
            html: "<div class='bb-factor-box'>Take Q(x, 0) ⇒ QA² = QB²<br>(x + 2)² + 1² = (x − 6)² + (−5)²<br>x² + 4x + 5 = x² − 12x + 61 ⇒ 16x = 56 ⇒ x = <b>3.5</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>Q = (3.5, 0)</span></div>",
            note: "Any point on the x-axis has y = 0. Squaring removes the square roots and cancels x² immediately! Write the final answer as a coordinate pair (3.5, 0).",
            speech: "Finally, let Q be x comma 0 on the x axis. Set Q A squared equal to Q B squared. Both x squared terms cancel, leaving 4 x plus 5 equals negative 12 x plus 61. So 16 x equals 56, giving x equals 3.5. Hence Q is 3.5 comma 0."
          }
        ]
      },
      {
        id: "c7_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. A municipal park is laid out on a coordinate grid (1 unit = 1 m) with four corner gates at A(-2, 1), B(2, -2), C(6, 1), and D(2, 4).<br><b>(i)</b> Find all four side lengths AB, BC, CD, and DA.<br><b>(ii)</b> Find both diagonal lengths AC and BD, and classify the exact shape of the park with reason.<br><b>(iii)</b> Find the intersection point O of walkways AC and BD, and verify both diagonals bisect each other.<br><b>(iv)</b> Find the <b>area of the park</b> using ½ × d₁ × d₂.<br><b>(v)</b> A drinking fountain F lies on walkway AB such that AF = (1/4)AB. Find the coordinates of F.",
        ans: "<div class='step-line'><b>(i) Four Side Lengths:</b><br>AB = √[(2+2)² + (-2-1)²] = √(16 + 9) = <b>5 m</b>.<br>BC = √[(6-2)² + (1+2)²] = √(16 + 9) = <b>5 m</b>.<br>CD = √[(2-6)² + (4-1)²] = √(16 + 9) = <b>5 m</b>.<br>DA = √[(-2-2)² + (1-4)²] = √(16 + 9) = <b>5 m</b>.</div><div class='step-line'><b>(ii) Diagonals &amp; Shape:</b><br>AC = √[(6+2)² + (1-1)²] = √64 = <b>8 m</b>.<br>BD = √[(2-2)² + (4+2)²] = √36 = <b>6 m</b>.<br>All 4 sides are equal (5 m), while diagonals are <b>unequal</b> (8 m ≠ 6 m) ⇒ the park is a <b>Rhombus</b> (not a square).</div><div class='step-line'><b>(iii) Diagonal Intersection:</b><br>Midpoint of AC = ((-2 + 6)/2, (1 + 1)/2) = <b>(2, 1)</b>.<br>Midpoint of BD = ((2 + 2)/2, (-2 + 4)/2) = <b>(2, 1)</b>.<br>Both midpoints match at <b>O(2, 1)</b> ⇒ diagonals bisect each other ✓.</div><div class='step-line'><b>(iv) Area of Rhombus Park:</b><br>Area = ½ × d₁ × d₂ = ½ × 8 × 6 = <b>24 m²</b>.</div><div class='step-line'><b>(v) Drinking Fountain F on AB:</b><br>AF = (1/4)AB ⇒ FB = (3/4)AB ⇒ ratio <b>AF : FB = 1 : 3</b> (NOT 1 : 4!).<br>x = [1(2) + 3(-2)] / 4 = -4/4 = <b>-1</b>; &nbsp; y = [1(-2) + 3(1)] / 4 = <b>1/4 = 0.25</b>.<br>So <b>F = (-1, 0.25)</b>. (Check: AF = √[1² + (-0.75)²] = 1.25 m = ¼ × 5 m ✓.)</div><span class='ans-box'>Sides: 5 m • Rhombus (d₁=8, d₂=6) • O(2,1) • Area 24 m² • F(-1, 0.25)</span>",
        teacherNote: "<b>Two Classic Board Traps in One Question:</b> (1) Never call a 4-equal-sided figure a square without checking diagonals! (2) AF = ¼AB translates to internal ratio <b>1 : 3</b> (subtract 1 from 4), NOT 1 : 4!",
        practice: {
          q: "For a rhombus-shaped garden P(0, 0), Q(5, 0), R(8, 4), S(3, 4), verify all 4 sides equal 5 m, find diagonals PR and QS, and compute its area using ½ × d₁ × d₂.",
          ans: "All 4 sides = <b>5 m</b>. PR = √(64+16) = <b>4√5 m</b>, QS = √(4+16) = <b>2√5 m</b>. Area = ½(4√5)(2√5) = <b>20 m²</b>."
        },
        steps: [
          {
            badge: "Parts (i)–(ii): Sides & Diagonals",
            html: "<div class='bb-factor-box'>AB = BC = CD = DA = √(16 + 9) = <b>5 m</b><br>Diagonals: AC = <b>8 m</b> &nbsp;|&nbsp; BD = <b>6 m</b> (unequal!)</div><div style='margin-top:6px;'><span class='bb-ans-pill'>Shape: Rhombus (NOT a square)</span></div>",
            note: "Every side is a crisp 3–4–5 hypotenuse of 5 m! Because 8 m ≠ 6 m, the park is specifically a rhombus.",
            speech: "Compute all four side lengths: each equals square root of 16 plus 9, which is 5 metres. Next, diagonals A C and B D measure 8 metres and 6 metres. Since all four sides are equal but the diagonals are unequal, the park is a rhombus, not a square."
          },
          {
            badge: "Part (iii): Midpoints of AC & BD",
            html: "<div class='bb-factor-box'>Mid(AC) = ((−2+6)/2, (1+1)/2) = <b>(2, 1)</b><br>Mid(BD) = ((2+2)/2, (−2+4)/2) = <b>(2, 1)</b></div><div style='margin-top:6px;'><span class='bb-sub-ans'>Intersection O = (2, 1) ✓</span></div>",
            note: "Matching midpoints confirm both walkways bisect each other right at the park's centre (2, 1).",
            speech: "The midpoint of A C is 2 comma 1, and the midpoint of B D is also 2 comma 1. Therefore the walkways bisect each other at point O, 2 comma 1."
          },
          {
            badge: "Part (iv): Area via Diagonals",
            html: "<div class='bb-factor-box'>Area of Rhombus = ½ × d₁ × d₂<br>= ½ × 8 × 6 = <span class='bb-ans-pill'>24 m²</span></div>",
            note: "No deleted coordinate formula needed — ½ × d₁ × d₂ is 100% syllabus-safe and takes two seconds!",
            speech: "Find the area of the rhombus using half times product of diagonals: half times 8 times 6 equals 24 square metres."
          },
          {
            badge: "Part (v): Ratio Trap AF = (1/4)AB",
            html: "<div class='bb-factor-box'>AF : FB = 1 : (4 − 1) = <b>1 : 3</b><br>x = [1(2) + 3(−2)] / 4 = −4 / 4 = <b>−1</b><br>y = [1(−2) + 3(1)] / 4 = 1 / 4 = <b>0.25</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>F = (−1, 0.25)</span></div>",
            note: "Always subtract numerator from denominator for the ratio: 1/4 of the segment means 1 part before F and 3 parts after F!",
            speech: "Watch the trap in part five: A F is one-fourth of A B, so the ratio A F to F B is 1 to 3, not 1 to 4. Applying the section formula gives x equals negative 1 and y equals 0.25. So the fountain is at negative 1 comma 0.25."
          }
        ]
      },
      {
        id: "c7_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. A line segment joins A(-4, 2) and B(6, 7).<br><b>(i)</b> Find the ratio in which the straight line <b>x + y - 7 = 0</b> divides AB internally, and find the intersection point P.<br><b>(ii)</b> Find the ratio in which the <b>y-axis</b> divides AB, and find the y-intercept R.<br><b>(iii)</b> Compute AR, RP, PB, and AB, and prove collinearity in the exact order A–R–P–B (giving AR : RP : PB).<br><b>(iv)</b> Show that the midpoint of AB coincides with the midpoint of RP.",
        ans: "<div class='step-line'><b>(i) Intersection with x + y - 7 = 0:</b><br>Let P divide AB in ratio <b>k : 1</b>: P = ((6k - 4)/(k + 1), (7k + 2)/(k + 1)).<br>Substitute P into x + y - 7 = 0 and multiply by (k + 1):<br>(6k - 4) + (7k + 2) - 7(k + 1) = 0 ⇒ 13k - 2 - 7k - 7 = 0 ⇒ 6k = 9 ⇒ <b>k = 3/2</b>.<br>Ratio = <b>3 : 2</b>.<br>P = ([3(6) + 2(-4)]/5, [3(7) + 2(2)]/5) = (10/5, 25/5) = <b>(2, 5)</b>. (Check: 2 + 5 - 7 = 0 ✓.)</div><div class='step-line'><b>(ii) Intersection with y-axis (x = 0):</b><br>Let R divide AB in ratio m : 1 ⇒ (6m - 4)/(m + 1) = 0 ⇒ 6m = 4 ⇒ <b>m = 2/3</b>.<br>Ratio = <b>2 : 3</b>.<br>y = [2(7) + 3(2)] / 5 = 20/5 = <b>4</b> ⇒ <b>R = (0, 4)</b>.</div><div class='step-line'><b>(iii) Exact Distances &amp; Order A–R–P–B:</b><br>AR = √[(0+4)² + (4-2)²] = √(16 + 4) = √20 = <b>2√5 units</b>.<br>RP = √[(2-0)² + (5-4)²] = √(4 + 1) = <b>√5 units</b>.<br>PB = √[(6-2)² + (7-5)²] = √(16 + 4) = √20 = <b>2√5 units</b>.<br>AB = √[(6+4)² + (7-2)²] = √(100 + 25) = √125 = <b>5√5 units</b>.<br>Since <b>AR + RP + PB = 2√5 + √5 + 2√5 = 5√5 = AB</b>, points lie collinearly as <b>A–R–P–B</b> with <b>AR : RP : PB = 2 : 1 : 2</b>.</div><div class='step-line'><b>(iv) Common Midpoint Proof:</b><br>Midpoint of AB = ((-4 + 6)/2, (2 + 7)/2) = <b>(1, 9/2)</b>.<br>Midpoint of RP = ((0 + 2)/2, (4 + 5)/2) = <b>(1, 9/2)</b>.<br>Hence both share the exact same midpoint <b>(1, 4.5)</b> (symmetric because AR = PB = 2√5!).</div><span class='ans-box'>3:2, P(2,5) • 2:3, R(0,4) • AR:RP:PB = 2:1:2 • Mid = (1, 9/2)</span>",
        teacherNote: "<b>Elegant Standard 041 Synthesis:</b> Substituting P(k) into a line equation and clearing (k + 1) immediately solves the ratio without messy fractions. Check your final point P(2, 5) back in the line equation every single time!",
        practice: {
          q: "Find the ratio in which the line 2x + y - 9 = 0 divides the segment joining M(1, 2) and N(7, 5), and find the exact intersection point S.",
          ans: "2(7k+1) + (5k+2) - 9(k+1) = 0 ⇒ 10k - 5 = 0 ⇒ k = 1/2 ⇒ <b>ratio 1 : 2</b>. S = ([1(7)+2(1)]/3, [1(5)+2(2)]/3) = <b>(3, 3)</b>. (Check: 6+3-9 = 0 ✓.)"
        },
        steps: [
          {
            badge: "Part (i): Line Division (x + y − 7 = 0)",
            html: "<div class='bb-factor-box'>P = ((6k−4)/(k+1), (7k+2)/(k+1))<br>(6k−4) + (7k+2) − 7(k+1) = 0<br>6k − 9 = 0 ⇒ k = 3/2 ⇒ <b>ratio 3 : 2</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>P = (2, 5)</span></div>",
            note: "Multiply the entire line equation by (k + 1) first to stay fraction-free! Always check 2 + 5 − 7 = 0.",
            speech: "Use ratio k to 1 to write P in terms of k, then substitute directly into x plus y minus 7 equals 0. Multiplying by k plus 1 gives 6 k minus 9 equals 0, so k equals 3 over 2, meaning ratio 3 to 2. Plugging back gives P equals 2 comma 5."
          },
          {
            badge: "Part (ii): y-axis Division (x = 0)",
            html: "<div class='bb-factor-box'>Set x = 0: (6m − 4)/(m + 1) = 0 ⇒ m = 2/3 ⇒ <b>ratio 2 : 3</b><br>y = [2(7) + 3(2)] / 5 = 20 / 5 = <b>4</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>R = (0, 4)</span></div>",
            note: "On the y-axis, x is always 0. Notice R splits AB in 2:3 — the exact mirror image of P's 3:2 split!",
            speech: "For the y axis, set x equal to 0. Six m minus 4 equals 0 gives m equals 2 over 3, ratio 2 to 3. Substituting gives y equals 4, so R is 0 comma 4."
          },
          {
            badge: "Part (iii): Distances & 2 : 1 : 2 Split",
            html: "<div class='bb-factor-box'>AR = √20 = <b>2√5</b> &nbsp;|&nbsp; RP = <b>√5</b> &nbsp;|&nbsp; PB = √20 = <b>2√5</b><br>AB = √125 = <b>5√5</b><br>2√5 + √5 + 2√5 = 5√5 ✓ ⇒ <span class='bb-sub-ans'>AR : RP : PB = 2 : 1 : 2</span></div>",
            note: "Simplifying √20 = 2√5 and √125 = 5√5 makes the addition crystal clear — zero decimals needed!",
            speech: "Compute all four distances: A R is 2 root 5, R P is root 5, P B is 2 root 5, and full segment A B is 5 root 5. Their sum matches A B exactly, proving collinear order A, R, P, B in ratio 2 to 1 to 2."
          },
          {
            badge: "Part (iv): Coinciding Midpoints",
            html: "<div class='bb-factor-box'>Mid(AB) = ((−4+6)/2, (2+7)/2) = <b>(1, 9/2)</b><br>Mid(RP) = ((0+2)/2, (4+5)/2) = <b>(1, 9/2)</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>Both Midpoints = (1, 4.5) ✓</span></div>",
            note: "Because R and P sit symmetrically at distance 2√5 from opposite ends A and B, they share the exact same centre point as AB!",
            speech: "Finally, both the midpoint of A B and the midpoint of R P simplify to 1 comma 9 over 2, proving they coincide due to symmetry."
          }
        ]
      }
    ],
    mcqs: [
      { q: "Distance of P(-6, 8) from the origin:", options: ["6", "8", "10", "14"], ans: 2, exp: "√(36+64) = 10." },
      { q: "Distance of P(3, -4) from the x-axis:", options: ["3", "-4", "4", "5"], ans: 2, exp: "|y| = 4." },
      { q: "Distance between (2, 3) and (4, 1):", options: ["2", "2√2", "√2", "4"], ans: 1, exp: "√(4+4) = 2√2." },
      { q: "Midpoint of (-4, 6) and (2, -2):", options: ["(-1, 2)", "(1, -2)", "(-3, 4)", "(3, 4)"], ans: 0, exp: "(-2/2, 4/2)." },
      { q: "Distance between (a, b) and (-a, -b):", options: ["√(a²+b²)", "2√(a²+b²)", "0", "2(a+b)"], ans: 1, exp: "√(4a²+4b²)." },
      { q: "Point on x-axis equidistant from (2,-5) and (-2,9):", options: ["(7, 0)", "(-7, 0)", "(0, -7)", "(0, 7)"], ans: 1, exp: "-8x = 56 ⇒ x=-7." },
      { q: "Perimeter of △ with vertices (0,4), (0,0), (3,0):", options: ["5", "7", "12", "14"], ans: 2, exp: "3 + 4 + 5 = 12." },
      { q: "Ratio in which x-axis divides (1,-5) and (-4,5):", options: ["1:1", "1:2", "2:1", "5:4"], ans: 0, exp: "5k - 5 = 0 ⇒ 1:1." },
      { q: "Distance between (a cos θ, 0) and (0, a sin θ) for a>0:", options: ["a²", "2a", "a", "1"], ans: 2, exp: "√(a²·1) = a." },
      { q: "If (a/3, 4) is midpoint of (-6,5) and (-2,3), a =", options: ["-4", "-12", "12", "-6"], ans: 1, exp: "a/3 = -4 ⇒ -12." },
      { q: "Centroid of (3,-2), (1,4), (5,7):", options: ["(3, 3)", "(4, 3)", "(3, 2)", "(9, 9)"], ans: 0, exp: "(9/3, 9/3)." },
      { q: "Area of rhombus (3,0), (4,5), (-1,4), (-2,-1):", options: ["12", "24", "48", "36"], ans: 1, exp: "½(4√2)(6√2) = 24." },
      { q: "If AP = (3/7)AB, ratio AP : PB is:", options: ["3:7", "7:3", "3:4", "4:3"], ans: 2, exp: "7 - 3 = 4." },
      { q: "Quadrilateral with 4 equal sides & unequal diagonals:", options: ["Square", "Rectangle", "Rhombus", "Trapezium"], ans: 2, exp: "Rhombus." },
      { q: "If (1,2),(4,y),(x,6),(3,5) form a parallelogram:", options: ["x=6, y=3", "x=3, y=6", "x=5, y=4", "x=4, y=5"], ans: 0, exp: "1+x=7, 8=y+5." },
      { q: "Assertion (A): The points A(1, 2), B(3, 6), and C(5, 10) are collinear. Reason (R): Using the Distance Formula, AB = 2√5, BC = 2√5, and AC = 4√5, so AB + BC = AC.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "AB = √(4+16) = 2√5, BC = 2√5, AC = √(16+64) = 4√5; AB + BC = AC proves collinearity." },
      { q: "Assertion (A): The point (0, -5) divides the line segment joining (-4, -5) and (4, -5) in the ratio 1 : 1. Reason (R): Every point on the x-axis has its y-coordinate equal to 0.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 1, exp: "Midpoint is (0, -5) so A is true; R is also a true fact, but (0, -5) lies on the y-axis, so R does NOT explain A." }
    ]
  }
]);
