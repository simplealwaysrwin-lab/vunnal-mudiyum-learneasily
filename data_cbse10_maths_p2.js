/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Part 2: Chapters 6 to 10
   Every question includes: 1. Step-by-Step Solution, 2. Teacher Explanation,
   3. Practice Same-Type Question (+ Blackboard steps & Quick Revision Sheet).
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  /* -------------------------------------------------------------------------
     CHAPTER 6: TRIANGLES (Unit IV: Geometry — 15 Marks with Circles)
     ------------------------------------------------------------------------- */
  {
    num: 6,
    id: "m10_ch6",
    unit: "Unit IV: Geometry",
    unitMarks: 15,
    title: "Triangles",
    summary: "Similar figures, Basic Proportionality Theorem (Thales Theorem) & converse, and AA/AAA, SSS, SAS similarity criteria.",
    deletedNote: "Removed from NCERT: Areas of Similar Triangles Theorem, Pythagoras Theorem proof & converse proof (basic numerical applications may still appear).",
    formulas: [
      { title: "Basic Proportionality Theorem (BPT)", expr: "If DE ∥ BC in ΔABC (D on AB, E on AC), then AD/DB = AE/EC" },
      { title: "Corollary of BPT", expr: "AD/AB = AE/AC = DE/BC" },
      { title: "Converse of BPT", expr: "If AD/DB = AE/EC, then DE ∥ BC" },
      { title: "AA / AAA Similarity", expr: "Equal corresponding angles ⇒ ΔABC ~ ΔDEF" },
      { title: "SSS & SAS Similarity", expr: "All sides proportional OR 2 sides proportional + equal included angle" }
    ],
    revisionTable: [
      { topic: "Similar vs Congruent", rule: "Similar = same shape; Congruent = same shape AND size" },
      { topic: "BPT (Thales Theorem)", rule: "DE ∥ BC ⇒ AD/DB = AE/EC" },
      { topic: "Check parallel line", rule: "Use Converse of BPT: compare AD/DB and AE/EC" },
      { topic: "Perimeter ratio", rule: "Equals ratio of corresponding sides" },
      { topic: "Naming order", rule: "Match corresponding vertices carefully (ΔABC ~ ΔDEF)" }
    ],
    questions: [
      {
        id: "cbse_m_c6_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. State the difference between similar figures and congruent figures.",
        ans: "<div class='step-line'><b>Similar figures</b> have the <b>same shape</b> (equal corresponding angles and proportional sides) but may differ in size.</div><div class='step-line'><b>Congruent figures</b> have the <b>same shape AND the same size</b>.</div><span class='ans-box'>All congruent figures are similar, not vice versa</span>",
        teacherNote: "Think of a passport photo and a poster of the same photo — they are <b>similar</b>. Two identical ₹10 coins are <b>congruent</b>.",
        practice: { q: "Are two equilateral triangles of sides 4 cm and 7 cm similar or congruent?", ans: "<b>Similar</b> (both have 60° angles and side ratio 4 : 7, not equal size)." },
        steps: [{ badge: "Compare", html: "Similar = same shape; Congruent = same shape &amp; size." }]
      },
      {
        id: "cbse_m_c6_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. If ΔABC ~ ΔDEF with ∠A = 47° and ∠E = 83°, find ∠C.",
        ans: "<div class='step-line'>Since ΔABC ~ ΔDEF, corresponding angles are equal: ∠B = ∠E = 83°.</div><div class='step-line'>By angle sum property: ∠C = 180° - (47° + 83°) = 180° - 130° = <b>50°</b>.</div><span class='ans-box'>∠C = 50°</span>",
        teacherNote: "Follow vertex order blindly: 1st letter A ↔ D, 2nd letter B ↔ E, 3rd letter C ↔ F. Never guess from a rough figure!",
        practice: { q: "If ΔPQR ~ ΔXYZ, ∠P = 55° and ∠Y = 70°, find ∠R.", ans: "∠Q = ∠Y = 70° ⇒ ∠R = 180° - 125° = <b>55°</b>." },
        steps: [{ badge: "Match Vertex", html: "∠B = ∠E = 83°" }, { badge: "Angle Sum", html: "∠C = 180° - 130° = <b>50°</b>" }]
      },
      {
        id: "cbse_m_c6_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. In ΔABC, DE ∥ BC. If AD = 1.5 cm, DB = 3 cm and AE = 1 cm, find EC.",
        ans: "<div class='step-line'>By BPT (since DE ∥ BC): AD/DB = AE/EC.</div><div class='step-line'>1.5/3 = 1/EC ⇒ 1/2 = 1/EC ⇒ <b>EC = 2 cm</b>.</div><span class='ans-box'>EC = 2 cm</span>",
        teacherNote: "Notice the left side ratio: 3 is double of 1.5. So on the right side, EC must also be double of 1 → 2 cm instantly!",
        practice: { q: "In ΔABC, DE ∥ BC with DB = 7.2 cm, AE = 1.8 cm, EC = 5.4 cm. Find AD.", ans: "AD/7.2 = 1.8/5.4 = 1/3 ⇒ <b>AD = 2.4 cm</b>." },
        steps: [{ badge: "Apply BPT", html: "AD/DB = AE/EC" }, { badge: "Solve", html: "1.5/3 = 1/EC ⇒ <b>EC = 2 cm</b>" }]
      },
      {
        id: "cbse_m_c6_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. E and F are points on sides PQ and PR of ΔPQR. If PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm, FR = 2.4 cm, check whether EF ∥ QR.",
        ans: "<div class='step-line'>PE/EQ = 3.9/3 = <b>1.3</b>.</div><div class='step-line'>PF/FR = 3.6/2.4 = 3/2 = <b>1.5</b>.</div><div class='step-line'>Since PE/EQ ≠ PF/FR, by converse of BPT, EF is <b>NOT parallel</b> to QR.</div><span class='ans-box'>EF is NOT parallel to QR</span>",
        teacherNote: "Reduce both fractions carefully to decimals or lowest fractions before comparing! Even a small difference (1.3 vs 1.5) means NOT parallel.",
        practice: { q: "Check if EF ∥ QR when PE = 4 cm, EQ = 4.5 cm, PF = 8 cm, FR = 9 cm.", ans: "PE/EQ = 8/9 and PF/FR = 8/9 ⇒ equal ⇒ <b>Yes, EF ∥ QR</b>." },
        steps: [{ badge: "Compare Ratios", html: "3.9/3 = 1.3; 3.6/2.4 = 1.5" }, { badge: "Conclude", html: "Ratios unequal ⇒ <b>EF ∦ QR</b>" }]
      },
      {
        id: "cbse_m_c6_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. In ΔABC, DE ∥ BC with AD = x, DB = x - 2, AE = x + 2 and EC = x - 1. Find x.",
        ans: "<div class='step-line'>By BPT: x/(x - 2) = (x + 2)/(x - 1).</div><div class='step-line'>Cross-multiply: x(x - 1) = (x + 2)(x - 2) ⇒ x² - x = x² - 4 ⇒ -x = -4 ⇒ <b>x = 4</b>.</div><span class='ans-box'>x = 4</span>",
        teacherNote: "Spot the identity (x + 2)(x - 2) = x² - 4! The x² cancels from both sides smoothly, leaving a 1-step linear equation.",
        practice: { q: "In ΔABC, DE ∥ BC with AD = 2 cm, AB = 6 cm, BC = 9 cm. Find DE.", ans: "DE/BC = AD/AB ⇒ DE/9 = 2/6 ⇒ <b>DE = 3 cm</b>." },
        steps: [{ badge: "BPT Equation", html: "x(x - 1) = (x + 2)(x - 2)" }, { badge: "Simplify", html: "x² - x = x² - 4 ⇒ <b>x = 4</b>" }]
      },
      {
        id: "cbse_m_c6_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. A vertical pole of length 6 m casts a shadow 4 m long and at the same time a tower casts a shadow 28 m long. Find the height of the tower.",
        ans: "<div class='step-line'>Both right triangles formed with the ground have a 90° angle and the same angle of elevation of the sun.</div><div class='step-line'>By AA similarity: h/6 = 28/4 = 7 ⇒ <b>h = 42 m</b>.</div><span class='ans-box'>Height of tower = 42 m</span>",
        teacherNote: "You MUST write <b>why</b> the two triangles are similar (AA criterion: 90° + same sun elevation) before setting up h/6 = 28/4 — otherwise examiners cut 1 mark!",
        practice: { q: "A 1.5 m girl casts a 2 m shadow; a tree casts an 8 m shadow at the same time. Find the height of the tree.", ans: "h/1.5 = 8/2 = 4 ⇒ <b>h = 6 m</b>." },
        steps: [{ badge: "AA Similarity", html: "Right angles + same sun elevation angle." }, { badge: "Solve Proportion", html: "h = 6 × (28/4) = <b>42 m</b>" }]
      },
      {
        id: "cbse_m_c6_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q7. Diagonals AC and BD of a trapezium ABCD with AB ∥ DC intersect at O. Using similarity, prove that OA/OC = OB/OD.",
        ans: "<div class='step-line'>In ΔAOB and ΔCOD:<br>∠OAB = ∠OCD (alternate interior angles, AB ∥ DC)<br>∠OBA = ∠ODC (alternate interior angles, AB ∥ DC)</div><div class='step-line'>By AA similarity: ΔAOB ~ ΔCOD.</div><div class='step-line'>Corresponding sides are proportional: <b>OA/OC = OB/OD</b>.</div><span class='ans-box'>Hence proved: OA/OC = OB/OD</span>",
        teacherNote: "Look for the classic <b>'Z' shape</b> (alternate angles) inside every trapezium! Vertically opposite angles ∠AOB = ∠COD can also be used as the second pair.",
        practice: { q: "In the same trapezium ABCD (AB ∥ DC), if OA = 3x - 19, OB = x - 3, OC = x - 5, OD = 3, find x.", ans: "(3x - 19)(3) = (x - 3)(x - 5) ⇒ x² - 17x + 72 = 0 ⇒ <b>x = 8 or 9</b>." },
        steps: [{ badge: "Alternate Angles", html: "∠OAB = ∠OCD and ∠OBA = ∠ODC" }, { badge: "AA Similarity", html: "ΔAOB ~ ΔCOD ⇒ <b>OA/OC = OB/OD</b>" }]
      },
      {
        id: "cbse_m_c6_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q8. In ΔABC, LM ∥ CB and LN ∥ CD (in quadrilateral ABCD with diagonal AC). Prove that AM/AB = AN/AD.",
        ans: "<div class='step-line'>In ΔABC, LM ∥ CB ⇒ by BPT corollary: <b>AM/AB = AL/AC</b> ... (1)</div><div class='step-line'>In ΔACD, LN ∥ CD ⇒ by BPT corollary: <b>AN/AD = AL/AC</b> ... (2)</div><div class='step-line'>Since both equal AL/AC, from (1) and (2): <b>AM/AB = AN/AD</b>.</div><span class='ans-box'>Hence proved: AM/AB = AN/AD</span>",
        teacherNote: "Whenever you see a common diagonal (like AC) linking two triangles, apply BPT separately to each triangle — the diagonal ratio <b>AL/AC acts as the bridge</b>!",
        practice: { q: "If AM/MB = 2/3 and AN/ND = 2/3, is MN ∥ BD?", ans: "<b>Yes</b> — by Converse of BPT in ΔABD." },
        steps: [{ badge: "In ΔABC", html: "AM/AB = AL/AC" }, { badge: "In ΔACD", html: "AN/AD = AL/AC" }, { badge: "Equate", html: "<b>AM/AB = AN/AD</b> ✓" }]
      },
      {
        id: "cbse_m_c6_q9", part: "PART D – 5 MARK PROOF QUESTIONS", marks: 5, type: "5 Marks (Proof)", level: "both",
        q: "Q9. State and prove the Basic Proportionality Theorem (Thales Theorem).",
        ans: "<div class='step-line'><b>Statement:</b> If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.</div><div class='step-line'><b>Given:</b> ΔABC with DE ∥ BC cutting AB at D, AC at E.<br><b>To Prove:</b> AD/DB = AE/EC.<br><b>Construction:</b> Join BE, CD. Draw EN ⊥ AB and DM ⊥ AC.</div><div class='step-line'><b>Proof:</b><br>ar(ΔADE)/ar(ΔBDE) = (½·AD·EN)/(½·DB·EN) = <b>AD/DB</b> ... (1)<br>ar(ΔADE)/ar(ΔCDE) = (½·AE·DM)/(½·EC·DM) = <b>AE/EC</b> ... (2)<br>ΔBDE and ΔCDE lie on the same base DE between parallels DE ∥ BC ⇒ ar(ΔBDE) = ar(ΔCDE).<br>From (1) and (2): <b>AD/DB = AE/EC</b>.</div><span class='ans-box'>Hence proved (Thales Theorem).</span>",
        teacherNote: "<b>THE #1 guaranteed 5-mark proof in CBSE Class 10 Geometry!</b> Remember the 4 checklist items for full marks: Statement + Given/To Prove/Construction + neat labelled figure + 'same base DE between same parallels DE ∥ BC'.",
        practice: { q: "In the BPT proof, why is ar(ΔBDE) = ar(ΔCDE)?", ans: "Because both triangles share the <b>same base DE</b> and lie between the <b>same parallel lines DE and BC</b> (hence equal heights)." },
        steps: [
          { badge: "Statement & Given", html: "DE ∥ BC cuts AB at D, AC at E. Prove AD/DB = AE/EC." },
          { badge: "Construction", html: "Join BE, CD. Draw EN ⊥ AB, DM ⊥ AC." },
          { badge: "Area Ratios", html: "ar(ADE)/ar(BDE) = AD/DB and ar(ADE)/ar(CDE) = AE/EC." },
          { badge: "Equal Base & Parallels", html: "ar(BDE) = ar(CDE) ⇒ <b>AD/DB = AE/EC</b> ✓" }
        ]
      },
      {
        id: "cbse_m_c6_q10", part: "PART D – 5 MARK PROOF QUESTIONS", marks: 4, type: "4 Marks (HOTS)", level: "standard",
        q: "Q10. A girl of height 90 cm walks away from the base of a lamp-post at 1.2 m/s. If the lamp is 3.6 m above ground, find the length of her shadow after 4 seconds.",
        ans: "<div class='step-line'>Girl's height = 90 cm = <b>0.9 m</b>. Distance walked in 4 s = 1.2 × 4 = <b>4.8 m</b>.</div><div class='step-line'>Let shadow length = x m. By AA similarity: 3.6/0.9 = (4.8 + x)/x.</div><div class='step-line'>4 = (4.8 + x)/x ⇒ 4x = 4.8 + x ⇒ 3x = 4.8 ⇒ <b>x = 1.6 m</b>.</div><span class='ans-box'>Shadow length = 1.6 m</span>",
        teacherNote: "Unit trap! Convert <b>90 cm → 0.9 m</b> immediately before writing ratios! Also note total base of the big triangle is <b>(4.8 + x)</b>, not just 4.8.",
        practice: { q: "Find the shadow length in the same question after 2 seconds.", ans: "Distance = 2.4 m ⇒ 3x = 2.4 ⇒ <b>x = 0.8 m</b>." },
        steps: [
          { badge: "Convert Units", html: "90 cm = 0.9 m; distance = 1.2 × 4 = 4.8 m." },
          { badge: "Similar Triangles", html: "3.6/0.9 = (4.8 + x)/x ⇒ 4x = 4.8 + x" },
          { badge: "Solve", html: "3x = 4.8 ⇒ <b>x = 1.6 m</b>" }
        ]
      }
    ],
    mcqs: [
      { q: "In ΔABC, DE ∥ BC with AD = 2, DB = 4, AE = 3. Then EC equals:", options: ["3", "4", "6", "8"], ans: 2, exp: "2/4 = 3/EC ⇒ EC = 6." },
      { q: "All circles and all squares are always:", options: ["Congruent", "Similar", "Equal area", "None"], ans: 1, exp: "Same shape ⇒ always similar." },
      { q: "If ΔABC ~ ΔDEF, ∠A = 47° and ∠E = 83°, ∠C is:", options: ["47°", "50°", "83°", "130°"], ans: 1, exp: "180° - (47° + 83°) = 50°." },
      { q: "If DE ∥ BC, AD = x, DB = x - 2, AE = x + 2, EC = x - 1, then x is:", options: ["2", "3", "4", "5"], ans: 2, exp: "x² - x = x² - 4 ⇒ x = 4." },
      { q: "If corresponding sides of similar triangles are in ratio 3 : 5, their perimeters are in ratio:", options: ["3 : 5", "9 : 25", "5 : 3", "6 : 10"], ans: 0, exp: "Perimeter ratio = side ratio = 3 : 5." },
      { q: "In ΔABC, AB = 6√3 cm, AC = 12 cm, BC = 6 cm. Angle B is:", options: ["120°", "60°", "90°", "45°"], ans: 2, exp: "(6√3)² + 6² = 108 + 36 = 144 = 12² ⇒ ∠B = 90°." },
      { q: "In ΔABC, DE ∥ BC with AD/DB = 3/5 and AC = 5.6 cm. Then AE equals:", options: ["2.1 cm", "3.5 cm", "1.4 cm", "2.8 cm"], ans: 0, exp: "AD/AB = 3/8 ⇒ AE = (3/8) × 5.6 = 2.1 cm." },
      { q: "Which of the following is NOT a similarity criterion?", options: ["AA", "SAS", "SSS", "SSA"], ans: 3, exp: "SSA does not guarantee similarity (angle must be included)." },
      { q: "If ΔABC ~ ΔEDF and AB = 5, BC = 8, DF = 12, then which statement is false?", options: ["∠A = ∠E", "∠B = ∠D", "AB/ED = BC/DF", "AB/EF = BC/ED"], ans: 3, exp: "Matching order gives AB/ED = BC/DF = AC/EF." },
      { q: "A 10 m pole casts a 5 m shadow. At the same time, a tower casting a 20 m shadow has height:", options: ["10 m", "25 m", "40 m", "50 m"], ans: 2, exp: "h/10 = 20/5 ⇒ h = 40 m." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 7: COORDINATE GEOMETRY (Unit III — 6 Marks)
     ------------------------------------------------------------------------- */
  {
    num: 7,
    id: "m10_ch7",
    unit: "Unit III: Coordinate Geometry",
    unitMarks: 6,
    title: "Coordinate Geometry",
    summary: "Distance formula, distance from origin, Section formula (internal division), and Midpoint formula.",
    deletedNote: "Removed from NCERT: Area of a Triangle using coordinates.",
    formulas: [
      { title: "Distance Formula", expr: "AB = √[(x₂ - x₁)² + (y₂ - y₁)²]" },
      { title: "Distance from Origin", expr: "OP = √(x² + y²)" },
      { title: "Section Formula (m₁ : m₂)", expr: "P = ((m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂))" },
      { title: "Midpoint Formula", expr: "M = ((x₁ + x₂)/2, (y₁ + y₂)/2)" }
    ],
    revisionTable: [
      { topic: "Distance from x-axis", rule: "|y| (y-coordinate magnitude)" },
      { topic: "Distance from y-axis", rule: "|x| (x-coordinate magnitude)" },
      { topic: "Point on x-axis", rule: "Always take (x, 0)" },
      { topic: "Point on y-axis", rule: "Always take (0, y)" },
      { topic: "Parallelogram check", rule: "Midpoint of diagonal AC = Midpoint of diagonal BD" }
    ],
    questions: [
      {
        id: "cbse_m_c7_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Find the distance of the point P(-6, 8) from the origin.",
        ans: "<div class='step-line'>OP = √[(-6)² + 8²] = √(36 + 64) = √100 = <b>10 units</b>.</div><span class='ans-box'>10 units</span>",
        teacherNote: "Recognise the (6, 8, 10) Pythagorean triple (double of 3, 4, 5)! Always write 'units' at the end.",
        practice: { q: "Find the distance of Q(3, -4) from the origin.", ans: "√(9 + 16) = <b>5 units</b>." },
        steps: [{ badge: "Origin Formula", html: "√[(-6)² + 8²] = √100 = <b>10 units</b>" }]
      },
      {
        id: "cbse_m_c7_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Write the perpendicular distance of the point (3, 4) from the x-axis and y-axis.",
        ans: "<div class='step-line'>Distance from x-axis = |y| = <b>4 units</b>.<br>Distance from y-axis = |x| = <b>3 units</b>.</div><span class='ans-box'>From x-axis: 4 • From y-axis: 3</span>",
        teacherNote: "Students mix these up 50% of the time! Think visually: to reach the ground (x-axis) you move <b>vertically (y)</b>; to reach the wall (y-axis) you move <b>horizontally (x)</b>.",
        practice: { q: "What is the distance of (-5, 12) from the y-axis?", ans: "|-5| = <b>5 units</b> (distance is always positive!)." },
        steps: [{ badge: "Rule", html: "x-axis → |y| = 4; y-axis → |x| = 3." }]
      },
      {
        id: "cbse_m_c7_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. Find the distance between A(-5, 7) and B(-1, 3).",
        ans: "<div class='step-line'>AB = √[(-1 - (-5))² + (3 - 7)²] = √[(4)² + (-4)²] = √(16 + 16) = √32 = <b>4√2 units</b>.</div><span class='ans-box'>4√2 units</span>",
        teacherNote: "Always simplify square roots (√32 = √(16 × 2) = 4√2) for full marks in CBSE!",
        practice: { q: "Find the distance between (2, 3) and (4, 1).", ans: "√(4 + 4) = √8 = <b>2√2 units</b>." },
        steps: [{ badge: "Distance Formula", html: "√[(4)² + (-4)²] = √32" }, { badge: "Simplify", html: "<b>4√2 units</b>" }]
      },
      {
        id: "cbse_m_c7_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. Find the value of y for which the distance between P(2, -3) and Q(10, y) is 10 units.",
        ans: "<div class='step-line'>PQ² = 10² ⇒ (10 - 2)² + (y + 3)² = 100 ⇒ 64 + (y + 3)² = 100 ⇒ (y + 3)² = 36.</div><div class='step-line'>Taking square root: y + 3 = ±6 ⇒ <b>y = 3</b> or <b>y = -9</b>.</div><span class='ans-box'>y = 3 or y = -9</span>",
        teacherNote: "Don't forget the <b>± sign</b>! Two points on the vertical line x = 10 sit at distance 10 from P — one above (y = 3) and one below (y = -9).",
        practice: { q: "If A(6, 1) and B(x, 1) are 5 units apart, find x.", ans: "|x - 6| = 5 ⇒ <b>x = 11 or x = 1</b>." },
        steps: [{ badge: "Square Both Sides", html: "64 + (y + 3)² = 100 ⇒ (y + 3)² = 36" }, { badge: "Two Solutions", html: "y + 3 = ±6 ⇒ <b>y = 3 or -9</b>" }]
      },
      {
        id: "cbse_m_c7_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. Find the coordinates of point A, where AB is the diameter of a circle whose centre is (2, -3) and B is (1, 4).",
        ans: "<div class='step-line'>Centre O is the midpoint of diameter AB. Let A = (x, y).</div><div class='step-line'>(x + 1)/2 = 2 ⇒ x = <b>3</b><br>(y + 4)/2 = -3 ⇒ y + 4 = -6 ⇒ y = <b>-10</b>.</div><span class='ans-box'>A = (3, -10)</span>",
        teacherNote: "Quick check: midpoint of (3, -10) and (1, 4) = ((3+1)/2, (-10+4)/2) = (2, -3) ✓!",
        practice: { q: "Midpoint of A(x, 4) and B(2, y) is (3, 1). Find x and y.", ans: "x = <b>4</b>, y = <b>-2</b>." },
        steps: [{ badge: "Midpoint Rule", html: "(x+1)/2 = 2; (y+4)/2 = -3" }, { badge: "Solve", html: "<b>A(3, -10)</b>" }]
      },
      {
        id: "cbse_m_c7_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. Find the coordinates of the point which divides the segment joining (-1, 7) and (4, -3) in the ratio 2 : 3.",
        ans: "<div class='step-line'>m₁ = 2, m₂ = 3, (x₁, y₁) = (-1, 7), (x₂, y₂) = (4, -3).</div><div class='step-line'>x = [2(4) + 3(-1)] / (2 + 3) = (8 - 3)/5 = <b>1</b><br>y = [2(-3) + 3(7)] / (2 + 3) = (-6 + 21)/5 = <b>3</b></div><span class='ans-box'>(1, 3)</span>",
        teacherNote: "Cross-multiply trick: <b>m₁ hits x₂ (far point)</b> and <b>m₂ hits x₁ (far point)</b> — never multiply m₁ with x₁!",
        practice: { q: "Find the point dividing (1, 2) and (5, 6) in the ratio 1 : 3.", ans: "x = (5 + 3)/4 = 2, y = (6 + 6)/4 = 3 ⇒ <b>(2, 3)</b>." },
        steps: [{ badge: "Find x", html: "(8 - 3)/5 = <b>1</b>" }, { badge: "Find y", html: "(-6 + 21)/5 = <b>3</b>" }]
      },
      {
        id: "cbse_m_c7_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. Find the point on the x-axis equidistant from (2, -5) and (-2, 9).",
        ans: "<div class='step-line'>Let point be P(x, 0). Since PA = PB ⇒ PA² = PB²:</div><div class='step-line'>(x - 2)² + 25 = (x + 2)² + 81 ⇒ x² - 4x + 29 = x² + 4x + 85 ⇒ -8x = 56 ⇒ x = -7.</div><span class='ans-box'>(-7, 0)</span>",
        teacherNote: "Always square both sides (PA² = PB²) to eliminate the square root immediately! Check: PA² = 81+25 = 106, PB² = 25+81 = 106 ✓.",
        practice: { q: "Find a point on the y-axis equidistant from A(6, 5) and B(-4, 3).", ans: "(0, y): 36 + (y-5)² = 16 + (y-3)² ⇒ -4y = -36 ⇒ <b>(0, 9)</b>." },
        steps: [{ badge: "PA² = PB²", html: "(x - 2)² + 25 = (x + 2)² + 81" }, { badge: "Solve", html: "-8x = 56 ⇒ <b>(-7, 0)</b>" }]
      },
      {
        id: "cbse_m_c7_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q8. Find the ratio in which the line segment joining A(1, -5) and B(-4, 5) is divided by the x-axis, and find the point of division.",
        ans: "<div class='step-line'>Let ratio = k : 1. On the x-axis, y = 0.</div><div class='step-line'>(5k - 5)/(k + 1) = 0 ⇒ 5k = 5 ⇒ <b>k = 1</b> (ratio 1 : 1).</div><div class='step-line'>x = (-4 + 1)/2 = <b>-3/2</b>.</div><span class='ans-box'>Ratio 1 : 1 • Point (-3/2, 0)</span>",
        teacherNote: "Using <b>k : 1</b> instead of m₁ : m₂ reduces two unknowns to just one! Whenever the ratio is asked, always use k : 1.",
        practice: { q: "In what ratio does (-1, 6) divide the segment joining (-3, 10) and (6, -8)?", ans: "(-1) = (6k - 3)/(k + 1) ⇒ 7k = 2 ⇒ <b>2 : 7</b>." },
        steps: [{ badge: "Set y = 0", html: "5k - 5 = 0 ⇒ <b>k = 1</b> (1 : 1)" }, { badge: "Find x", html: "x = (-4 + 1)/2 = <b>-3/2</b>" }]
      },
      {
        id: "cbse_m_c7_q9", part: "PART D – 4 & 5 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q9. Check whether (5, -2), (6, 4) and (7, -2) are the vertices of an isosceles triangle.",
        ans: "<div class='step-line'>AB = √[(6 - 5)² + (4 + 2)²] = √(1 + 36) = <b>√37</b><br>BC = √[(7 - 6)² + (-2 - 4)²] = √(1 + 36) = <b>√37</b><br>AC = √[(7 - 5)² + (-2 + 2)²] = <b>2</b></div><div class='step-line'>Since AB = BC = √37 (two equal sides), it is an <b>isosceles triangle</b>.</div><span class='ans-box'>Yes, isosceles triangle (AB = BC = √37)</span>",
        teacherNote: "Always compute ALL THREE sides (not just two) to confirm the third side isn't equal (equilateral) or collinear!",
        practice: { q: "If A(1, 5), B(2, 3), C(-2, -11), find AB and BC.", ans: "AB = <b>√5</b>, BC = √(16 + 196) = √212 = <b>2√53</b>." },
        steps: [{ badge: "Compute Sides", html: "AB = √37, BC = √37, AC = 2" }, { badge: "Conclude", html: "AB = BC ⇒ <b>Isosceles</b>" }]
      },
      {
        id: "cbse_m_c7_q10", part: "PART D – 4 & 5 MARK QUESTIONS", marks: 4, type: "4 Marks (HOTS)", level: "standard",
        q: "Q10. If (1, 2), (4, y), (x, 6) and (3, 5) are the vertices of a parallelogram taken in order, find x and y.",
        ans: "<div class='step-line'>In a parallelogram, diagonals AC and BD <b>bisect each other</b> ⇒ Midpoint(AC) = Midpoint(BD).</div><div class='step-line'>((1 + x)/2, (2 + 6)/2) = ((4 + 3)/2, (y + 5)/2)</div><div class='step-line'>1 + x = 7 ⇒ <b>x = 6</b><br>8 = y + 5 ⇒ <b>y = 3</b></div><span class='ans-box'>x = 6, y = 3</span>",
        teacherNote: "Shortcut superstar! Using midpoint equality solves parallelogram missing-vertex problems in 3 lines (no ugly square roots!).",
        practice: { q: "Find the fourth vertex D of parallelogram ABCD with A(1, 1), B(5, 1), C(6, 4).", ans: "Mid(AC) = (3.5, 2.5) = Mid(BD) ⇒ <b>D(2, 4)</b>." },
        steps: [{ badge: "Equal Midpoints", html: "Mid(AC) = Mid(BD)" }, { badge: "Equate Coordinates", html: "1 + x = 7 ⇒ x = 6; y + 5 = 8 ⇒ y = 3" }]
      }
    ],
    mcqs: [
      { q: "Distance of (-6, 8) from the origin is:", options: ["8", "10", "14", "2"], ans: 1, exp: "√(36 + 64) = 10." },
      { q: "Midpoint of (4, -6) and (2, 10) is:", options: ["(3, 2)", "(6, 4)", "(1, 8)", "(3, 8)"], ans: 0, exp: "((4+2)/2, (-6+10)/2) = (3, 2)." },
      { q: "Distance between (0, 5) and (-5, 0) is:", options: ["5", "5√2", "2√5", "10"], ans: 1, exp: "√(25 + 25) = 5√2." },
      { q: "If B(4, y) is the midpoint of A(2, 3) and C(6, -3), y is:", options: ["0", "3", "-3", "6"], ans: 0, exp: "(3 - 3)/2 = 0." },
      { q: "Distance of (3, 4) from the y-axis is:", options: ["3 units", "4 units", "5 units", "7 units"], ans: 0, exp: "|x| = 3." },
      { q: "Distance between (a, b) and (-a, -b) is:", options: ["0", "2√(a² + b²)", "√(a² + b²)", "2(a + b)"], ans: 1, exp: "√[(2a)² + (2b)²] = 2√(a² + b²)." },
      { q: "The point (-4, 3) lies in which quadrant?", options: ["I", "II", "III", "IV"], ans: 1, exp: "x < 0, y > 0 ⇒ Quadrant II." },
      { q: "The ratio in which the y-axis divides (5, -6) and (-1, -4) is:", options: ["1 : 5", "5 : 1", "2 : 3", "1 : 1"], ans: 1, exp: "x = 0 ⇒ (-k + 5)/(k + 1) = 0 ⇒ k = 5 ⇒ 5 : 1." },
      { q: "A point on the x-axis has coordinates of the form:", options: ["(0, y)", "(x, 0)", "(x, x)", "(0, 0) only"], ans: 1, exp: "Every point on the x-axis has y = 0." },
      { q: "Perimeter of a triangle with vertices (0, 4), (0, 0), (3, 0) is:", options: ["5", "7", "11", "12"], ans: 3, exp: "Sides 4, 3, 5 ⇒ 4 + 3 + 5 = 12." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 8: INTRODUCTION TO TRIGONOMETRY (Unit V — 12 Marks with Ch 9)
     ------------------------------------------------------------------------- */
  {
    num: 8,
    id: "m10_ch8",
    unit: "Unit V: Trigonometry",
    unitMarks: 12,
    title: "Introduction to Trigonometry",
    summary: "Trigonometric ratios of acute angles, standard table values (0°, 30°, 45°, 60°, 90°), and the three fundamental identities.",
    deletedNote: "Removed from NCERT: Trigonometric Ratios of Complementary Angles (sin(90° - A) = cos A, etc.).",
    formulas: [
      { title: "Basic Ratios", expr: "sin θ = P/H • cos θ = B/H • tan θ = P/B = sin θ / cos θ" },
      { title: "Reciprocal Ratios", expr: "cosec θ = 1/sin θ • sec θ = 1/cos θ • cot θ = 1/tan θ" },
      { title: "Identity 1", expr: "sin²θ + cos²θ = 1" },
      { title: "Identity 2", expr: "1 + tan²θ = sec²θ  (0° ≤ θ < 90°)" },
      { title: "Identity 3", expr: "1 + cot²θ = cosec²θ  (0° < θ ≤ 90°)" },
      { title: "Standard Values (sin θ)", expr: "0°: 0 • 30°: 1/2 • 45°: 1/√2 • 60°: √3/2 • 90°: 1" }
    ],
    revisionTable: [
      { topic: "SOH-CAH-TOA", rule: "sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj" },
      { topic: "cos θ table", rule: "Exact reverse of sin θ (1, √3/2, 1/√2, 1/2, 0)" },
      { topic: "tan θ values", rule: "0, 1/√3, 1, √3, Not defined" },
      { topic: "Identity proof trick", rule: "Convert everything to sin θ and cos θ first!" },
      { topic: "sec² - tan²", rule: "Always equals 1 (same for cosec² - cot² = 1)" }
    ],
    questions: [
      {
        id: "cbse_m_c8_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Find the value of 9 sec²A - 9 tan²A.",
        ans: "<div class='step-line'>Factor out 9: 9(sec²A - tan²A) = 9(1) = <b>9</b>.</div><span class='ans-box'>9</span>",
        teacherNote: "Instant identity recognition: 1 + tan²A = sec²A ⇒ sec²A - tan²A = 1!",
        practice: { q: "Find the value of 5 cosec²θ - 5 cot²θ.", ans: "5(1) = <b>5</b>." },
        steps: [{ badge: "Factor & Apply Identity", html: "9(sec²A - tan²A) = 9 × 1 = <b>9</b>" }]
      },
      {
        id: "cbse_m_c8_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. If sin θ = cos θ (0° ≤ θ ≤ 90°), find θ.",
        ans: "<div class='step-line'>Divide both sides by cos θ: tan θ = 1 ⇒ <b>θ = 45°</b>.</div><span class='ans-box'>θ = 45°</span>",
        teacherNote: "On the standard table, 45° is the unique angle where sin and cos share the exact same value (1/√2).",
        practice: { q: "If 2 sin θ = √3 (0° ≤ θ ≤ 90°), find θ.", ans: "sin θ = √3/2 ⇒ <b>θ = 60°</b>." },
        steps: [{ badge: "Divide by cos θ", html: "tan θ = 1 ⇒ <b>θ = 45°</b>" }]
      },
      {
        id: "cbse_m_c8_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. Evaluate: 2 tan²45° + cos²30° - sin²60°.",
        ans: "<div class='step-line'>tan 45° = 1, cos 30° = √3/2, sin 60° = √3/2.</div><div class='step-line'>= 2(1)² + (√3/2)² - (√3/2)² = 2 + 3/4 - 3/4 = <b>2</b>.</div><span class='ans-box'>2</span>",
        teacherNote: "Notice cos 30° and sin 60° are identical (√3/2), so their squares cancel out immediately!",
        practice: { q: "Evaluate: sin 60° cos 30° + sin 30° cos 60°.", ans: "(√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = <b>1</b>." },
        steps: [{ badge: "Substitute Values", html: "2(1)² + (√3/2)² - (√3/2)²" }, { badge: "Simplify", html: "<b>2</b>" }]
      },
      {
        id: "cbse_m_c8_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. If sin A = 3/4, calculate cos A and tan A.",
        ans: "<div class='step-line'>Let Opposite = 3k, Hypotenuse = 4k.<br>Adjacent = √[(4k)² - (3k)²] = √(16k² - 9k²) = <b>√7 k</b>.</div><div class='step-line'>cos A = √7 k / 4k = <b>√7/4</b><br>tan A = 3k / √7 k = <b>3/√7</b></div><span class='ans-box'>cos A = √7/4, tan A = 3/√7</span>",
        teacherNote: "Always write the constant <b>k</b> (3k, 4k) because 3/4 is a <b>ratio</b>, not necessarily actual lengths — teachers look for k!",
        practice: { q: "If 15 cot A = 8, find sin A.", ans: "cot A = 8/15 ⇒ Hyp = 17k ⇒ <b>sin A = 15/17</b>." },
        steps: [{ badge: "Find Adjacent", html: "√(16 - 9)k = √7 k" }, { badge: "Write Ratios", html: "cos A = √7/4, tan A = 3/√7" }]
      },
      {
        id: "cbse_m_c8_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. Simplify: (sec A + tan A)(1 - sin A).",
        ans: "<div class='step-line'>= (1/cos A + sin A/cos A)(1 - sin A) = [(1 + sin A)(1 - sin A)] / cos A</div><div class='step-line'>= (1 - sin²A)/cos A = cos²A / cos A = <b>cos A</b>.</div><span class='ans-box'>cos A</span>",
        teacherNote: "Universal trick: turn sec, cosec, tan, cot into <b>sin and cos</b> — almost every identity collapses in 3 lines!",
        practice: { q: "Simplify: (1 + tan²A) / (1 + cot²A).", ans: "sec²A / cosec²A = sin²A / cos²A = <b>tan²A</b>." },
        steps: [{ badge: "Convert to sin & cos", html: "[(1 + sin A)(1 - sin A)] / cos A" }, { badge: "Apply Identity", html: "cos²A / cos A = <b>cos A</b>" }]
      },
      {
        id: "cbse_m_c8_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. If tan(A + B) = √3 and tan(A - B) = 1/√3 (0° &lt; A + B ≤ 90°, A &gt; B), find A and B.",
        ans: "<div class='step-line'>tan(A + B) = tan 60° ⇒ A + B = 60° ... (1)<br>tan(A - B) = tan 30° ⇒ A - B = 30° ... (2)</div><div class='step-line'>Add: 2A = 90° ⇒ <b>A = 45°</b>.<br>Substitute in (1): B = 60° - 45° = <b>15°</b>.</div><span class='ans-box'>A = 45°, B = 15°</span>",
        teacherNote: "Check both conditions at the end: 45° + 15° = 60° ≤ 90° ✓ and 45° &gt; 15° ✓!",
        practice: { q: "If sin(A - B) = 1/2 and cos(A + B) = 1/2 (A &gt; B), find A and B.", ans: "A - B = 30°, A + B = 60° ⇒ <b>A = 45°, B = 15°</b>." },
        steps: [{ badge: "Angles", html: "A + B = 60° and A - B = 30°" }, { badge: "Solve", html: "<b>A = 45°, B = 15°</b>" }]
      },
      {
        id: "cbse_m_c8_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. Prove: (cosec θ - cot θ)² = (1 - cos θ)/(1 + cos θ).",
        ans: "<div class='step-line'>LHS = (1/sin θ - cos θ/sin θ)² = (1 - cos θ)² / sin²θ</div><div class='step-line'>= (1 - cos θ)² / (1 - cos²θ) = (1 - cos θ)² / [(1 - cos θ)(1 + cos θ)]</div><div class='step-line'>= <b>(1 - cos θ) / (1 + cos θ)</b> = RHS.</div><span class='ans-box'>Hence proved.</span>",
        teacherNote: "Spot the difference of squares: 1 - cos²θ = (1 - cos θ)(1 + cos θ). One factor cancels instantly!",
        practice: { q: "Prove: (1 + sec A)/sec A = sin²A/(1 - cos A).", ans: "LHS = cos A + 1; RHS = (1 - cos²A)/(1 - cos A) = 1 + cos A = LHS ✓." },
        steps: [{ badge: "In sin & cos", html: "(1 - cos θ)² / sin²θ" }, { badge: "Factor Denominator", html: "Cancel (1 - cos θ) ⇒ <b>(1 - cos θ)/(1 + cos θ)</b> ✓" }]
      },
      {
        id: "cbse_m_c8_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q8. Prove: cos A / (1 + sin A) + (1 + sin A) / cos A = 2 sec A.",
        ans: "<div class='step-line'>LHS = [cos²A + (1 + sin A)²] / [cos A (1 + sin A)]</div><div class='step-line'>= [cos²A + 1 + 2 sin A + sin²A] / [cos A (1 + sin A)]</div><div class='step-line'>Since sin²A + cos²A = 1: = (2 + 2 sin A) / [cos A (1 + sin A)] = 2(1 + sin A) / [cos A (1 + sin A)] = 2/cos A = <b>2 sec A</b> = RHS.</div><span class='ans-box'>Hence proved.</span>",
        teacherNote: "Classic 3-marker! Expanding (1 + sin A)² gives sin²A, which immediately pairs with cos²A to make 1, turning 1 + 1 into 2!",
        practice: { q: "Prove: (sin θ + cosec θ)² + (cos θ + sec θ)² = 7 + tan²θ + cot²θ.", ans: "Expand both: (sin²+cos²) + 2 + 2 + (1+cot²) + (1+tan²) = 7 + tan²θ + cot²θ ✓." },
        steps: [{ badge: "Take LCM", html: "[cos²A + (1 + sin A)²] / [cos A(1 + sin A)]" }, { badge: "Use sin²+cos²=1", html: "2(1 + sin A) / [cos A(1 + sin A)] = <b>2 sec A</b> ✓" }]
      },
      {
        id: "cbse_m_c8_q9", part: "PART D – 5 MARK PROOF QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q9. Prove: √[(1 + sin A)/(1 - sin A)] = sec A + tan A (A is acute).",
        ans: "<div class='step-line'>Multiply numerator and denominator inside the root by (1 + sin A):</div><div class='step-line'>LHS = √[(1 + sin A)² / (1 - sin²A)] = √[(1 + sin A)² / cos²A]</div><div class='step-line'>= (1 + sin A) / cos A = 1/cos A + sin A/cos A = <b>sec A + tan A</b> = RHS.</div><span class='ans-box'>Hence proved.</span>",
        teacherNote: "Whenever you see <b>√[(1 ± sin A)/(1 ∓ sin A)]</b>, multiply top & bottom by the <b>conjugate of the denominator</b> (here 1 + sin A) — the square root disappears in one step!",
        practice: { q: "Prove: √[(1 + cos A)/(1 - cos A)] = cosec A + cot A.", ans: "Multiply by (1 + cos A) ⇒ (1 + cos A)/sin A = <b>cosec A + cot A</b> ✓." },
        steps: [{ badge: "Rationalise", html: "Multiply top &amp; bottom by (1 + sin A)." }, { badge: "Drop Square Root", html: "(1 + sin A) / cos A = <b>sec A + tan A</b> ✓" }]
      },
      {
        id: "cbse_m_c8_q10", part: "PART D – 5 MARK PROOF QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q10. Prove: (sin A - 2 sin³A) / (2 cos³A - cos A) = tan A.",
        ans: "<div class='step-line'>Factor sin A from numerator and cos A from denominator:</div><div class='step-line'>LHS = [sin A (1 - 2 sin²A)] / [cos A (2 cos²A - 1)]</div><div class='step-line'>Replace 1 with (sin²A + cos²A):<br>1 - 2 sin²A = cos²A - sin²A<br>2 cos²A - 1 = cos²A - sin²A</div><div class='step-line'>Cancel (cos²A - sin²A) ⇒ sin A / cos A = <b>tan A</b> = RHS.</div><span class='ans-box'>Hence proved.</span>",
        teacherNote: "Super smart trick: turn every '1' into <b>sin²A + cos²A</b> — both brackets magically become identical (cos²A - sin²A) and cancel out!",
        practice: { q: "Evaluate: (sin 30° + tan 45° - cosec 60°) / (sec 30° + cos 60° + cot 45°).", ans: "Rationalised result = <b>(43 - 24√3) / 11</b>." },
        steps: [{ badge: "Factor Common Terms", html: "sin A(1 - 2sin²A) / [cos A(2cos²A - 1)]" }, { badge: "Substitute 1 = sin²+cos²", html: "Both brackets = cos²A - sin²A ⇒ cancel ⇒ <b>tan A</b> ✓" }]
      }
    ],
    mcqs: [
      { q: "The value of 9 sec²A - 9 tan²A is:", options: ["1", "9", "8", "0"], ans: 1, exp: "9(1) = 9." },
      { q: "If sin A = 3/5 (A acute), cos A is:", options: ["4/5", "3/4", "5/4", "5/3"], ans: 0, exp: "√(1 - 9/25) = 4/5." },
      { q: "(2 tan 30°) / (1 + tan²30°) equals:", options: ["sin 60°", "cos 60°", "tan 60°", "sin 30°"], ans: 0, exp: "Simplifies to √3/2 = sin 60°." },
      { q: "If sin θ = cos θ (acute), θ is:", options: ["0°", "30°", "45°", "60°"], ans: 2, exp: "sin 45° = cos 45° = 1/√2." },
      { q: "(sec A + tan A)(1 - sin A) equals:", options: ["sec A", "sin A", "cosec A", "cos A"], ans: 3, exp: "cos²A/cos A = cos A." },
      { q: "The value of (1 - tan²45°) / (1 + tan²45°) is:", options: ["tan 90°", "1", "sin 45°", "0"], ans: 3, exp: "(1 - 1)/(1 + 1) = 0." },
      { q: "If cos A = 4/5, then tan A is:", options: ["3/5", "3/4", "4/3", "5/3"], ans: 1, exp: "sin A = 3/5 ⇒ tan A = 3/4." },
      { q: "The maximum value of sin θ (0° ≤ θ ≤ 90°) is:", options: ["0", "1/2", "1", "√3"], ans: 2, exp: "sin 90° = 1." },
      { q: "sin 2A = 2 sin A is true when A equals:", options: ["0°", "30°", "45°", "60°"], ans: 0, exp: "sin 0° = 0 = 2 sin 0°." },
      { q: "If tan θ = 1, then sec θ equals:", options: ["1", "√2", "2", "1/√2"], ans: 1, exp: "θ = 45° ⇒ sec 45° = √2." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 9: SOME APPLICATIONS OF TRIGONOMETRY (Unit V — Trigonometry)
     ------------------------------------------------------------------------- */
  {
    num: 9,
    id: "m10_ch9",
    unit: "Unit V: Trigonometry",
    unitMarks: 12,
    title: "Some Applications of Trigonometry",
    summary: "Heights and distances using angles of elevation and depression (30°, 45°, 60°); single- and double-triangle board problems.",
    deletedNote: "Full chapter retained (always draw a neat labelled right triangle first).",
    formulas: [
      { title: "Angle of Elevation", expr: "Angle from horizontal upward to an object above eye level" },
      { title: "Angle of Depression", expr: "Angle from horizontal downward (= alternate angle at ground)" },
      { title: "Standard tan Values", expr: "tan 30° = 1/√3 • tan 45° = 1 • tan 60° = √3" },
      { title: "sin Values (for ropes/ladders)", expr: "sin 30° = 1/2 • sin 45° = 1/√2 • sin 60° = √3/2" }
    ],
    revisionTable: [
      { topic: "Height & base given", rule: "Use tan θ = Opposite / Adjacent" },
      { topic: "Ladder / string / kite", rule: "Hypotenuse involved → use sin θ or cos θ" },
      { topic: "45° angle shortcut", rule: "Height = Horizontal distance immediately!" },
      { topic: "Depression angle", rule: "Draw top horizontal line; transfer down by alternate angle" },
      { topic: "Rationalise √3", rule: "a/√3 = (a√3)/3; use √3 = 1.732 only if stated" }
    ],
    questions: [
      {
        id: "cbse_m_c9_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. If the length of a pole's shadow equals its height, find the sun's angle of elevation.",
        ans: "<div class='step-line'>tan θ = height / shadow = h / h = 1 ⇒ <b>θ = 45°</b>.</div><span class='ans-box'>45°</span>",
        teacherNote: "Whenever opposite = adjacent, the right triangle is isosceles, so the acute angle is ALWAYS 45°!",
        practice: { q: "If shadow = √3 × height, find the sun's elevation.", ans: "tan θ = 1/√3 ⇒ <b>30°</b>." },
        steps: [{ badge: "tan θ", html: "tan θ = h/h = 1 ⇒ <b>45°</b>" }]
      },
      {
        id: "cbse_m_c9_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. A circus artist climbs a 20 m rope tied from the top of a vertical pole to the ground at 30°. Find the height of the pole.",
        ans: "<div class='step-line'>sin 30° = h / 20 ⇒ 1/2 = h / 20 ⇒ <b>h = 10 m</b>.</div><span class='ans-box'>10 m</span>",
        teacherNote: "Rope is the <b>hypotenuse</b> (slanted line), not the ground! Opposite + Hypotenuse → use <b>sin θ</b>.",
        practice: { q: "A 10 m ladder makes 60° with the ground. How far is its foot from the wall?", ans: "cos 60° = d/10 ⇒ <b>d = 5 m</b>." },
        steps: [{ badge: "Use sin 30°", html: "h/20 = 1/2 ⇒ <b>h = 10 m</b>" }]
      },
      {
        id: "cbse_m_c9_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. The angle of elevation of the top of a tower from a point 30 m from its foot is 30°. Find the height of the tower.",
        ans: "<div class='step-line'>tan 30° = h/30 ⇒ 1/√3 = h/30 ⇒ h = 30/√3 = (30√3)/3 = <b>10√3 m</b>.</div><span class='ans-box'>10√3 m</span>",
        teacherNote: "Never leave √3 in the denominator! Always multiply top and bottom by √3 to rationalise.",
        practice: { q: "Same tower at 60° elevation from 15 m away — find its height.", ans: "h = 15 tan 60° = <b>15√3 m</b>." },
        steps: [{ badge: "Ratio", html: "tan 30° = h/30 ⇒ h = 30/√3" }, { badge: "Rationalise", html: "<b>10√3 m</b>" }]
      },
      {
        id: "cbse_m_c9_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. A kite flies at a height of 60 m above the ground. Its string is inclined at 60° to the ground. Find the length of the string (no slack).",
        ans: "<div class='step-line'>sin 60° = 60 / l ⇒ √3/2 = 60 / l ⇒ l = 120/√3 = (120√3)/3 = <b>40√3 m</b>.</div><span class='ans-box'>40√3 m</span>",
        teacherNote: "Since the string is straight ('no slack'), it acts as the hypotenuse of a right triangle.",
        practice: { q: "If height = 50√3 m and angle = 60°, find string length.", ans: "l = (50√3)/(√3/2) = <b>100 m</b>." },
        steps: [{ badge: "sin 60°", html: "√3/2 = 60/l ⇒ l = 120/√3" }, { badge: "Rationalise", html: "<b>40√3 m</b>" }]
      },
      {
        id: "cbse_m_c9_q5", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q5. A tree breaks due to a storm and the top touches the ground at 30°, 8 m from its foot. Find the original height of the tree.",
        ans: "<div class='step-line'>Standing part h: tan 30° = h/8 ⇒ h = 8/√3.<br>Broken part l: cos 30° = 8/l ⇒ √3/2 = 8/l ⇒ l = 16/√3.</div><div class='step-line'>Original height = h + l = 24/√3 = (24√3)/3 = <b>8√3 m</b>.</div><span class='ans-box'>8√3 m</span>",
        teacherNote: "Classic trap! Students find only h (the standing part) and forget to ADD the broken part l (the hypotenuse)!",
        practice: { q: "A tree breaks and touches ground at 45°, 10 m from the base. Find its original height.", ans: "h = 10, l = 10√2 ⇒ <b>10(1 + √2) m</b>." },
        steps: [{ badge: "Standing h", html: "h = 8/√3 m" }, { badge: "Broken l", html: "l = 16/√3 m" }, { badge: "Add Both", html: "24/√3 = <b>8√3 m</b>" }]
      },
      {
        id: "cbse_m_c9_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Find the tower's height.",
        ans: "<div class='step-line'>From depression 45°: tan 45° = 7/x ⇒ <b>x = 7 m</b>.</div><div class='step-line'>Upper part of tower y: tan 60° = y/7 ⇒ <b>y = 7√3 m</b>.</div><div class='step-line'>Total height = 7 + 7√3 = <b>7(√3 + 1) m</b>.</div><span class='ans-box'>7(√3 + 1) m</span>",
        teacherNote: "Don't forget to add the building height (7 m) to y! Only y is measured above the building's roof.",
        practice: { q: "From a 10 m roof, elevation of tower top is 45° and depression of foot is 45°. Find tower height.", ans: "x = 10 m, y = 10 m ⇒ <b>20 m</b>." },
        steps: [{ badge: "Horizontal x", html: "tan 45° = 7/x ⇒ x = 7 m" }, { badge: "Upper Part y", html: "y = 7√3 m" }, { badge: "Total", html: "<b>7(√3 + 1) m</b>" }]
      },
      {
        id: "cbse_m_c9_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q7. From a point on the ground, the angles of elevation of the bottom and top of a transmission tower fixed on a 20 m high building are 45° and 60°. Find the height of the tower.",
        ans: "<div class='step-line'>Distance x from building: tan 45° = 20/x ⇒ <b>x = 20 m</b>.</div><div class='step-line'>Total height (20 + h): tan 60° = (20 + h)/20 ⇒ 20√3 = 20 + h ⇒ <b>h = 20(√3 - 1) m</b>.</div><span class='ans-box'>20(√3 - 1) m</span>",
        teacherNote: "Factor out 20 at the end — leaving 20(√3 - 1) m is clean, exact, and earns full marks unless √3 = 1.73 is given.",
        practice: { q: "If building is 10 m high instead (same angles 45° and 60°), find tower height.", ans: "<b>10(√3 - 1) m</b>." },
        steps: [{ badge: "Distance x", html: "x = 20 m (from 45°)" }, { badge: "Solve h", html: "20 + h = 20√3 ⇒ <b>20(√3 - 1) m</b>" }]
      },
      {
        id: "cbse_m_c9_q8", part: "PART D – 5 MARK QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q8. Two poles of equal height stand opposite each other on either side of an 80 m wide road. From a point between them, the elevations are 60° and 30°. Find the height of poles and distances from the poles.",
        ans: "<div class='step-line'>Let height = h, distances = x and (80 - x).<br>tan 60° = h/x ⇒ <b>h = x√3</b>.</div><div class='step-line'>tan 30° = h/(80 - x) ⇒ 1/√3 = (x√3)/(80 - x) ⇒ 80 - x = 3x ⇒ 4x = 80 ⇒ <b>x = 20 m</b>.</div><div class='step-line'>Other distance = <b>60 m</b>; Height h = <b>20√3 m</b>.</div><span class='ans-box'>h = 20√3 m • Distances: 20 m &amp; 60 m</span>",
        teacherNote: "<b>Intuition check:</b> the pole with the <b>steeper angle (60°)</b> MUST be closer (20 m), and the gentler angle (30°) farther (60 m)!",
        practice: { q: "If the road is 100 m wide with angles 60° and 30°, find x (closer to 60° pole) and h.", ans: "4x = 100 ⇒ x = <b>25 m</b>, other = 75 m, h = <b>25√3 m</b>." },
        steps: [{ badge: "60° Triangle", html: "h = x√3" }, { badge: "30° Triangle", html: "3x = 80 - x ⇒ x = 20 m, 60 m" }, { badge: "Height", html: "h = <b>20√3 m</b>" }]
      },
      {
        id: "cbse_m_c9_q9", part: "PART D – 5 MARK QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q9. The shadow of a tower standing on level ground is 40 m longer when the sun's altitude is 30° than when it is 60°. Find the height of the tower.",
        ans: "<div class='step-line'>Let shorter shadow = x (at 60°); longer shadow = x + 40 (at 30°).<br>tan 60° = h/x ⇒ h = x√3 ⇒ x = h/√3.</div><div class='step-line'>tan 30° = h/(x + 40) ⇒ h√3 = x + 40 = h/√3 + 40 ⇒ 3h = h + 40√3 ⇒ 2h = 40√3 ⇒ <b>h = 20√3 m</b>.</div><span class='ans-box'>Height = 20√3 m</span>",
        teacherNote: "Quick formula trick for MCQs: when shadow lengthens by <b>d</b> between 60° and 30°, height is ALWAYS <b>h = d√3 / 2</b>! Here d = 40 ⇒ h = 20√3 ✓.",
        practice: { q: "If shadow is 30 m longer at 30° than at 60°, find tower height.", ans: "h = 30√3 / 2 = <b>15√3 m</b>." },
        steps: [{ badge: "Two Triangles", html: "h = x√3 and x + 40 = h√3" }, { badge: "Eliminate x", html: "2h = 40√3 ⇒ <b>h = 20√3 m</b>" }]
      },
      {
        id: "cbse_m_c9_q10", part: "PART D – 5 MARK QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q10. As observed from the top of a 75 m high lighthouse, the angles of depression of two ships directly behind each other are 30° and 45°. Find the distance between the two ships.",
        ans: "<div class='step-line'>Closer ship (45°): tan 45° = 75/d₁ ⇒ <b>d₁ = 75 m</b>.</div><div class='step-line'>Farther ship (30°): tan 30° = 75/d₂ ⇒ <b>d₂ = 75√3 m</b>.</div><div class='step-line'>Distance between ships = d₂ - d₁ = <b>75(√3 - 1) m</b>.</div><span class='ans-box'>75(√3 - 1) m</span>",
        teacherNote: "Since both ships are on the <b>same side</b> of the lighthouse, <b>subtract</b> their distances (d₂ - d₁). On opposite sides, you would add!",
        practice: { q: "If the two ships were on opposite sides of the 75 m lighthouse at 30° and 45°, find the distance between them.", ans: "d₁ + d₂ = <b>75(√3 + 1) m</b>." },
        steps: [{ badge: "Find d₁ (45°)", html: "d₁ = 75 m" }, { badge: "Find d₂ (30°)", html: "d₂ = 75√3 m" }, { badge: "Subtract", html: "<b>75(√3 - 1) m</b>" }]
      }
    ],
    mcqs: [
      { q: "If shadow equals pole height, sun's elevation is:", options: ["30°", "45°", "60°", "90°"], ans: 1, exp: "tan θ = 1 ⇒ 45°." },
      { q: "A 10 m ladder makes 30° with the ground. Height reached on wall:", options: ["5 m", "5√3 m", "10√3 m", "20 m"], ans: 0, exp: "10 sin 30° = 5 m." },
      { q: "A kite at 50√3 m height with string at 60° has string length:", options: ["50 m", "100 m", "100√3 m", "150 m"], ans: 1, exp: "(50√3)/(√3/2) = 100 m." },
      { q: "A 6 m pole casts a 2√3 m shadow. Sun's elevation is:", options: ["30°", "45°", "60°", "90°"], ans: 2, exp: "tan θ = √3 ⇒ 60°." },
      { q: "Walking closer to a tower makes its angle of elevation:", options: ["Decrease", "Increase", "Stay same", "Become 0°"], ans: 1, exp: "h/d increases as d decreases." },
      { q: "Line of sight is the line drawn from the eye of an observer to:", options: ["Ground", "Point viewed", "Horizon only", "Zenith"], ans: 1, exp: "Definition of line of sight." },
      { q: "Angle of depression from top of tower to point P equals:", options: ["Angle of elevation of top from P", "90°", "Complement", "Double"], ans: 0, exp: "Alternate interior angles between horizontal lines." },
      { q: "From 20 m away, top of tower has elevation 45°. Height of tower:", options: ["10 m", "20 m", "20√3 m", "40 m"], ans: 1, exp: "20 tan 45° = 20 m." },
      { q: "The top of a 15 m tower makes angle 30° at ground. Distance from foot:", options: ["15 m", "15√3 m", "5√3 m", "30 m"], ans: 1, exp: "d = 15 / tan 30° = 15√3 m." },
      { q: "Height of a tower whose shadow shrinks by 20 m when elevation changes from 30° to 60°:", options: ["10√3 m", "20√3 m", "10 m", "20 m"], ans: 0, exp: "h = d√3 / 2 = 10√3 m." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 10: CIRCLES (Unit IV: Geometry — 15 Marks with Triangles)
     ------------------------------------------------------------------------- */
  {
    num: 10,
    id: "m10_ch10",
    unit: "Unit IV: Geometry",
    unitMarks: 15,
    title: "Circles",
    summary: "Tangents to a circle, Theorem 10.1 (radius ⊥ tangent), Theorem 10.2 (equal tangents from external point), and classic proofs.",
    deletedNote: "Full rationalised chapter retained — Theorems 10.1 & 10.2 are CBSE favourites!",
    formulas: [
      { title: "Theorem 10.1", expr: "Tangent ⊥ radius at point of contact (∠OPT = 90°)" },
      { title: "Theorem 10.2", expr: "Lengths of two tangents from an external point P are equal (PQ = PR)" },
      { title: "Pythagoras Link", expr: "OP² = OT² + PT²  (O = centre, T = contact, P = external point)" },
      { title: "Supplementary Angles", expr: "∠QPR + ∠QOR = 180° (angle between tangents + central angle)" }
    ],
    revisionTable: [
      { topic: "Tangents at one point", rule: "Exactly 1 tangent" },
      { topic: "Tangents from external point", rule: "Exactly 2 equal tangents" },
      { topic: "Parallel tangents", rule: "At most 2 (at ends of a diameter)" },
      { topic: "Tangent–Radius angle", rule: "Always 90°" },
      { topic: "Concentric chord trick", rule: "Half-chord = √(R² - r²); full chord = 2√(R² - r²)" }
    ],
    questions: [
      {
        id: "cbse_m_c10_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Distinguish between a secant and a tangent to a circle.",
        ans: "<div class='step-line'>A <b>secant</b> intersects a circle at <b>two distinct points</b>.<br>A <b>tangent</b> touches a circle at <b>exactly one point</b> (point of contact).</div><span class='ans-box'>Secant: 2 points • Tangent: 1 point</span>",
        teacherNote: "A tangent is a special limiting case of a secant when the two intersection points merge into one!",
        practice: { q: "How many tangents can a circle have in total?", ans: "<b>Infinitely many</b> (one at each point on the circumference)." },
        steps: [{ badge: "Definition", html: "Secant cuts at 2 points; tangent touches at 1 point." }]
      },
      {
        id: "cbse_m_c10_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. If TP and TQ are tangents from T to a circle with centre O and ∠POQ = 110°, find ∠PTQ.",
        ans: "<div class='step-line'>∠OPT = ∠OQT = 90° (radius ⊥ tangent).<br>In quadrilateral OPTQ: ∠PTQ = 180° - ∠POQ = 180° - 110° = <b>70°</b>.</div><span class='ans-box'>∠PTQ = 70°</span>",
        teacherNote: "Remember: the two angles at the contact points take 90° + 90° = 180°, so the remaining two angles (∠PTQ and ∠POQ) ALWAYS add to <b>180°</b>!",
        practice: { q: "If ∠PTQ = 64°, find ∠POQ.", ans: "180° - 64° = <b>116°</b>." },
        steps: [{ badge: "Supplementary Rule", html: "∠PTQ = 180° - 110° = <b>70°</b>" }]
      },
      {
        id: "cbse_m_c10_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. From a point Q, tangent length to a circle is 24 cm and OQ = 25 cm. Find the radius.",
        ans: "<div class='step-line'>By Theorem 10.1, ∠OPQ = 90°. So OQ² = OP² + PQ².</div><div class='step-line'>25² = r² + 24² ⇒ r² = 625 - 576 = 49 ⇒ <b>r = 7 cm</b>.</div><span class='ans-box'>r = 7 cm</span>",
        teacherNote: "Famous Pythagorean triple <b>(7, 24, 25)</b>! Double-check that the distance from the centre (25 cm) is always the hypotenuse.",
        practice: { q: "If radius is 5 cm and tangent length is 12 cm, find distance from centre.", ans: "√(25 + 144) = <b>13 cm</b>." },
        steps: [{ badge: "Pythagoras", html: "r² = 25² - 24² = 49" }, { badge: "Radius", html: "<b>r = 7 cm</b>" }]
      },
      {
        id: "cbse_m_c10_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. Prove that tangents drawn at the ends of a diameter of a circle are parallel.",
        ans: "<div class='step-line'>Let AB be a diameter with centre O, and PQ, RS be tangents at A and B.</div><div class='step-line'>By Theorem 10.1: ∠PAB = 90° and ∠ABS = 90°.</div><div class='step-line'>These are equal alternate interior angles ⇒ <b>PQ ∥ RS</b>.</div><span class='ans-box'>Hence proved: PQ ∥ RS</span>",
        teacherNote: "Clean 3-line proof! Two 90° alternate interior angles instantly prove two lines parallel.",
        practice: { q: "How many tangents can be parallel to a given line?", ans: "<b>At most 2</b>." },
        steps: [{ badge: "Right Angles", html: "∠PAB = ∠ABS = 90°" }, { badge: "Alternate Angles", html: "Equal ⇒ <b>PQ ∥ RS</b>" }]
      },
      {
        id: "cbse_m_c10_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. If tangents PA and PB from P to a circle with centre O are inclined at 80°, find ∠POA.",
        ans: "<div class='step-line'>∠AOB = 180° - 80° = 100°.</div><div class='step-line'>Since ΔOAP ≅ ΔOBP (RHS), OP bisects ∠AOB ⇒ ∠POA = 100° / 2 = <b>50°</b>.</div><span class='ans-box'>∠POA = 50°</span>",
        teacherNote: "Careful! Many students answer 100° — that's ∠AOB! Read the letters carefully: <b>∠POA</b> is half of ∠AOB = 50°.",
        practice: { q: "If ∠APB = 70°, find ∠POA.", ans: "∠AOB = 110° ⇒ ∠POA = <b>55°</b>." },
        steps: [{ badge: "Find ∠AOB", html: "180° - 80° = 100°" }, { badge: "Bisect", html: "∠POA = 100°/2 = <b>50°</b>" }]
      },
      {
        id: "cbse_m_c10_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks (Proof)", level: "both",
        q: "Q6. Prove Theorem 10.2: The lengths of tangents drawn from an external point to a circle are equal.",
        ans: "<div class='step-line'><b>Given:</b> Circle with centre O, external point P, tangents PQ and PR.</div><div class='step-line'><b>Construction:</b> Join OP, OQ, OR.<br>In ΔOQP and ΔORP:<br>∠OQP = ∠ORP = 90° (Theorem 10.1)<br>OQ = OR (radii)<br>OP = OP (common hypotenuse)</div><div class='step-line'>By <b>RHS congruence</b>, ΔOQP ≅ ΔORP ⇒ <b>PQ = PR</b> (CPCT).</div><span class='ans-box'>Hence proved: PQ = PR</span>",
        teacherNote: "Guaranteed board exam theorem! Remember it is <b>RHS</b> congruence (NOT SAS, because the 90° angle is opposite hypotenuse OP, not between OP and OQ).",
        practice: { q: "In Theorem 10.2, name one more pair of equal angles proved by CPCT.", ans: "<b>∠QPO = ∠RPO</b> (and ∠POQ = ∠POR)." },
        steps: [
          { badge: "Join OP, OQ, OR", html: "Creates two right triangles ΔOQP and ΔORP." },
          { badge: "RHS Congruence", html: "90°, hypotenuse OP = OP, side OQ = OR." },
          { badge: "CPCT", html: "<b>PQ = PR</b> ✓" }
        ]
      },
      {
        id: "cbse_m_c10_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.",
        ans: "<div class='step-line'>Let the circle touch AB, BC, CD, DA at P, Q, R, S respectively.</div><div class='step-line'>By Theorem 10.2: AP = AS, BP = BQ, CR = CQ, DR = DS.</div><div class='step-line'>Adding all four: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ) ⇒ <b>AB + CD = AD + BC</b>.</div><span class='ans-box'>Hence proved: AB + CD = AD + BC</span>",
        teacherNote: "Keep the sides of <b>AB and CD on the LHS</b> (so write AP, BP, CR, DR on the left when setting up the 4 equations!). That makes adding effortless.",
        practice: { q: "If AB = 6 cm, BC = 7 cm, CD = 4 cm in a circumscribed quadrilateral ABCD, find AD.", ans: "6 + 4 = AD + 7 ⇒ <b>AD = 3 cm</b>." },
        steps: [{ badge: "4 Tangent Pairs", html: "AP=AS, BP=BQ, CR=CQ, DR=DS" }, { badge: "Add Equations", html: "<b>AB + CD = AD + BC</b> ✓" }]
      },
      {
        id: "cbse_m_c10_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q8. Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle touching the smaller circle.",
        ans: "<div class='step-line'>Let chord AB touch the smaller circle at M. Then OM ⊥ AB and M bisects AB.</div><div class='step-line'>AM = √(5² - 3²) = √(25 - 9) = √16 = 4 cm.</div><div class='step-line'>Full chord AB = 2 × 4 = <b>8 cm</b>.</div><span class='ans-box'>Chord length = 8 cm</span>",
        teacherNote: "Most common mistake: forgetting to <b>multiply by 2</b>! 4 cm is only half the chord (AM).",
        practice: { q: "Find the chord length for concentric circles of radii 13 cm and 5 cm.", ans: "2 × √(169 - 25) = 2 × 12 = <b>24 cm</b>." },
        steps: [{ badge: "Half-Chord AM", html: "√(5² - 3²) = 4 cm" }, { badge: "Double It", html: "AB = 2 × 4 = <b>8 cm</b>" }]
      },
      {
        id: "cbse_m_c10_q9", part: "PART D – 5 MARK PROOF QUESTIONS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q9. Prove that the parallelogram circumscribing a circle is a rhombus.",
        ans: "<div class='step-line'>For any circumscribed quadrilateral ABCD: AB + CD = AD + BC ... (1)</div><div class='step-line'>Since ABCD is a parallelogram, opposite sides are equal: AB = CD and AD = BC.</div><div class='step-line'>Substitute in (1): 2AB = 2AD ⇒ <b>AB = AD</b>. Hence all four sides are equal: AB = BC = CD = DA.</div><span class='ans-box'>Hence proved: ABCD is a rhombus.</span>",
        teacherNote: "Use Q7's result AB + CD = AD + BC as your proof (write the 4 tangent equalities in exams too!) — takes just 2 extra lines to show it's a rhombus.",
        practice: { q: "If a parallelogram circumscribes a circle and one side is 9 cm, what is its perimeter?", ans: "All 4 sides = 9 cm ⇒ Perimeter = <b>36 cm</b>." },
        steps: [{ badge: "Circumscribed Rule", html: "AB + CD = AD + BC" }, { badge: "Opposite Sides Equal", html: "2AB = 2AD ⇒ AB = AD ⇒ <b>Rhombus</b> ✓" }]
      },
      {
        id: "cbse_m_c10_q10", part: "PART D – 5 MARK PROOF QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q10. Prove that the angle between the two tangents drawn from an external point P to a circle is supplementary to the angle subtended by the line segment joining the points of contact at the centre.",
        ans: "<div class='step-line'>Let tangents PA and PB touch circle (centre O) at A and B.</div><div class='step-line'>By Theorem 10.1: ∠OAP = 90° and ∠OBP = 90°.</div><div class='step-line'>Angle sum of quadrilateral OAPB = 360°:<br>∠APB + ∠OAP + ∠AOB + ∠OBP = 360°<br>∠APB + 90° + ∠AOB + 90° = 360°<br><b>∠APB + ∠AOB = 180°</b>.</div><span class='ans-box'>Hence proved: supplementary (sum = 180°).</span>",
        teacherNote: "'Supplementary' means <b>sum equals 180°</b>. Showing angle sum of quadrilateral OAPB = 360° and subtracting 90° + 90° = 180° wins 100% marks cleanly!",
        practice: { q: "If PA and PB touch a circle of radius 5 cm with ∠APB = 60°, find the length of OP.", ans: "∠OPA = 30° ⇒ sin 30° = 5/OP ⇒ <b>OP = 10 cm</b>." },
        steps: [{ badge: "Right Angles", html: "∠OAP = ∠OBP = 90°" }, { badge: "Quad Sum = 360°", html: "∠APB + ∠AOB = 360° - 180° = <b>180°</b> ✓" }]
      }
    ],
    mcqs: [
      { q: "Max tangents parallel to a given secant:", options: ["1", "2", "3", "Infinite"], ans: 1, exp: "Exactly 2 parallel tangents." },
      { q: "If PA, PB from P are inclined at 80°, ∠POA is:", options: ["50°", "60°", "70°", "80°"], ans: 0, exp: "½(180° - 80°) = 50°." },
      { q: "Line intersecting a circle in two distinct points:", options: ["Tangent", "Secant", "Radius", "Normal"], ans: 1, exp: "Definition of secant." },
      { q: "Angle between tangent and radius at point of contact:", options: ["45°", "60°", "90°", "180°"], ans: 2, exp: "Theorem 10.1." },
      { q: "If ∠POQ = 110°, then ∠PTQ is:", options: ["60°", "70°", "80°", "90°"], ans: 1, exp: "180° - 110° = 70°." },
      { q: "Radius is 3 cm and point P is 5 cm from centre. Tangent length PT:", options: ["2 cm", "4 cm", "6 cm", "8 cm"], ans: 1, exp: "√(25 - 9) = 4 cm." },
      { q: "Length of tangents from an external point P to a circle are:", options: ["Unequal", "Equal", "Perpendicular", "Parallel"], ans: 1, exp: "Theorem 10.2." },
      { q: "Number of tangents from a point INSIDE a circle:", options: ["0", "1", "2", "Infinite"], ans: 0, exp: "No line through an interior point can be tangent." },
      { q: "In a circumscribed quad ABCD, if AB = 5, CD = 8, AD = 6, then BC is:", options: ["5", "6", "7", "9"], ans: 2, exp: "5 + 8 = 6 + BC ⇒ BC = 7." },
      { q: "If two tangents PA, PB from P have ∠APB = 60° and radius = r, length of PA is:", options: ["r", "r√3", "2r", "r/√3"], ans: 1, exp: "tan 30° = r/PA ⇒ PA = r√3." }
    ]
  }
]);
