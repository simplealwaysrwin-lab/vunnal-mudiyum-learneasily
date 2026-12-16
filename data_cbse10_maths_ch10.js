/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 10: Circles
   COMPLETE BANK: 48 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS + 3×5M LA)
   + 48 Same-Type Practice Questions + 17 MCQs + Quick Revision Sheet
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 10,
    id: "m10_ch10",
    unit: "Unit IV: Geometry",
    unitMarks: 15,
    title: "Circles",
    summary: "Complete 48-question mastery bank: Secant vs tangent, Theorem 10.1 & Theorem 10.2 full proofs, concentric circles chord, circumscribed quadrilateral (AB + CD = AD + BC), parallelogram ⇒ rhombus, two parallel tangents intercept 90°, supplementary centre angles, NCERT Ex 10.2 Q12/Q13, and HOTS.",
    deletedNote: "Full rationalised chapter retained — Theorems 10.1 & 10.2 are guaranteed CBSE board favourites!",
    formulas: [
      { title: "Theorem 10.1", expr: "Tangent at any point of a circle ⊥ radius through point of contact (∠OPT = 90°)" },
      { title: "Theorem 10.2", expr: "Lengths of two tangents from an external point P are equal (PA = PB)" },
      { title: "Tangent Length", expr: "PA = √(OP² - r²)" },
      { title: "Cyclic Angle Link", expr: "∠APB + ∠AOB = 180° (supplementary!)" },
      { title: "Circumscribed Quad.", expr: "AB + CD = AD + BC (sum of opposite sides equal)" },
      { title: "Concentric Chord", expr: "Chord length = 2√(R² - r²)" }
    ],
    revisionTable: [
      { topic: "Number of tangents", rule: "Inside point: 0 • On circle: 1 • Outside point: 2" },
      { topic: "Max parallel tangents", rule: "Exactly 2 (at ends of a diameter)" },
      { topic: "∠OPT = 90°", rule: "Creates right triangle for Pythagoras OP² = r² + PT²" },
      { topic: "Equal tangents (Thm 10.2)", rule: "Label each vertex's two equal tangent segments x, y, z!" },
      { topic: "Inradius of right △", rule: "r = (a + b - c)/2 (where c is hypotenuse)" },
      { topic: "Top 4M Proofs", rule: "Thm 10.1, Thm 10.2, Ex 10.2 Q9 (90°), Q11 (rhombus), Q12 (14 cm △), Q13 (supp.)" }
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
        id: "c10_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Distinguish between a secant and a tangent to a circle.",
        ans: "<div class='step-line'><b>Secant:</b> A line intersecting a circle at <b>two distinct points</b>.<br><b>Tangent:</b> A line touching a circle at <b>exactly one point</b> (point of contact).</div><span class='ans-box'>Secant: 2 points • Tangent: 1 point</span>",
        teacherNote: "A tangent is the limiting case of a secant when both intersection points merge into one!",
        practice: { q: "How many tangents can a circle have in total?", ans: "<b>Infinitely many</b> (one at each point on the circle)." },
        steps: [{ badge: "Points", html: "Secant = 2; Tangent = 1" }]
      },
      {
        id: "c10_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. How many tangents can be drawn to a circle from a point (i) inside, (ii) on, and (iii) outside the circle?",
        ans: "<div class='step-line'>(i) Inside: <b>0</b> &nbsp; (ii) On the circle: <b>1</b> &nbsp; (iii) Outside: <b>2</b>.</div><span class='ans-box'>0, 1, and 2</span>",
        teacherNote: "Guaranteed 1-mark MCQ / Fill-in-the-blank!",
        practice: { q: "How many parallel tangents can a circle have at most?", ans: "<b>2</b> (at opposite ends of a diameter)." },
        steps: [{ badge: "Counts", html: "Inside: 0 • On: 1 • Outside: 2" }]
      },
      {
        id: "c10_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. From a point Q, the tangent to a circle is 24 cm and Q is 25 cm from the centre. Find the radius.",
        ans: "<div class='step-line'>In right △OPQ (∠P = 90°): r = √(25² - 24²) = √(625 - 576) = √49 = <b>7 cm</b>.</div><span class='ans-box'>7 cm</span>",
        teacherNote: "7-24-25 triple! Check 25² = 24² + 7².",
        practice: { q: "If tangent = 12 cm and centre distance = 13 cm, find radius.", ans: "5-12-13 ⇒ <b>5 cm</b>." },
        steps: [{ badge: "7-24-25", html: "√(625-576) = <b>7 cm</b>" }]
      },
      {
        id: "c10_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. A tangent PQ at point P of a circle of radius 5 cm meets a line through centre O at Q so OQ = 12 cm. Find PQ.",
        ans: "<div class='step-line'>PQ = √(OQ² - OP²) = √(12² - 5²) = √(144 - 25) = <b>√119 cm</b>.</div><span class='ans-box'>√119 cm</span>",
        teacherNote: "<b>NCERT Ex 10.1 Q3 MCQ Trap!</b> Don't write 13 cm — OQ = 12 is the HYPOTENUSE (not 13!), so subtract: 144 - 25 = 119!",
        practice: { q: "Why is ∠OPQ = 90°?", ans: "By <b>Theorem 10.1</b> (tangent ⊥ radius at point of contact)." },
        steps: [{ badge: "Hyp = 12", html: "√(144 - 25) = <b>√119 cm</b>" }]
      },
      {
        id: "c10_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. If TP and TQ are two tangents to a circle with centre O such that ∠POQ = 110°, find ∠PTQ.",
        ans: "<div class='step-line'>∠OPT = ∠OQT = 90° ⇒ ∠PTQ + ∠POQ = 180°.<br>∠PTQ = 180° - 110° = <b>70°</b>.</div><span class='ans-box'>∠PTQ = 70°</span>",
        teacherNote: "Angle between the two tangents and angle between the two radii at the centre ALWAYS sum to <b>180°</b>!",
        practice: { q: "If ∠PTQ = 60°, find ∠POQ.", ans: "180° - 60° = <b>120°</b>." },
        steps: [{ badge: "Supplementary", html: "180° - 110° = <b>70°</b>" }]
      },
      {
        id: "c10_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Tangents PA and PB from P to a circle with centre O are inclined to each other at 80°. Find ∠POA.",
        ans: "<div class='step-line'>∠AOB = 180° - 80° = 100°.<br>OP bisects ∠AOB ⇒ ∠POA = 100° / 2 = <b>50°</b>.</div><span class='ans-box'>∠POA = 50°</span>",
        teacherNote: "<b>NCERT Ex 10.2 Q3!</b> Don't stop at 100° — divide by 2 because OP bisects ∠AOB!",
        practice: { q: "If ∠APB = 70°, find ∠POA.", ans: "(180° - 70°)/2 = <b>55°</b>." },
        steps: [{ badge: "Halve ∠AOB", html: "100°/2 = <b>50°</b>" }]
      },
      {
        id: "c10_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. What is the distance between two parallel tangents of a circle of radius 4.5 cm?",
        ans: "<div class='step-line'>Distance = diameter = 2r = 2 × 4.5 = <b>9 cm</b>.</div><span class='ans-box'>9 cm</span>",
        teacherNote: "Both parallel tangents are ⊥ to the same diameter!",
        practice: { q: "If distance between two parallel tangents is 14 cm, find the radius.", ans: "14/2 = <b>7 cm</b>." },
        steps: [{ badge: "Diameter", html: "2 × 4.5 = <b>9 cm</b>" }]
      },
      {
        id: "c10_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the length of a tangent drawn from a point 13 cm from the centre of a circle of radius 5 cm.",
        ans: "<div class='step-line'>PA = √(13² - 5²) = √(169 - 25) = √144 = <b>12 cm</b>.</div><span class='ans-box'>12 cm</span>",
        teacherNote: "5-12-13 Pythagoras triple!",
        practice: { q: "What is the length of the other tangent PB from the same point P?", ans: "<b>12 cm</b> (Theorem 10.2)." },
        steps: [{ badge: "5-12-13", html: "<b>12 cm</b>" }]
      },
      {
        id: "c10_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. In two concentric circles of radii 5 cm and 3 cm, find the length of the chord of the larger circle touching the smaller circle.",
        ans: "<div class='step-line'>Half-chord = √(5² - 3²) = √16 = 4 cm.<br>Full chord = 2 × 4 = <b>8 cm</b>.</div><span class='ans-box'>8 cm</span>",
        teacherNote: "<b>Remember ×2!</b> Half-chord is 4 cm, full chord is <b>8 cm</b>!",
        practice: { q: "Repeat for concentric radii 13 cm and 5 cm.", ans: "2√(169 - 25) = 2(12) = <b>24 cm</b>." },
        steps: [{ badge: "2√(R²-r²)", html: "2 × 4 = <b>8 cm</b>" }]
      },
      {
        id: "c10_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. What is the angle between two tangents drawn at the endpoints of a diameter of a circle?",
        ans: "<div class='step-line'>They are <b>parallel</b> to each other (both 90° to the diameter), so the angle between them is <b>0°</b>.</div><span class='ans-box'>0° (parallel tangents)</span>",
        teacherNote: "Corresponding/co-interior angles sum to 90° + 90° = 180° ⇒ lines are parallel!",
        practice: { q: "What is the angle between two tangents drawn from an external point at distance 2r from centre?", ans: "sin(θ/2) = r/(2r) = 1/2 ⇒ θ/2 = 30° ⇒ <b>60°</b>!" },
        steps: [{ badge: "Parallel", html: "Angle = <b>0°</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c10_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Prove that tangents drawn at the ends of a diameter of a circle are parallel.",
        ans: "<div class='step-line'>Let AB be a diameter with centre O, and PQ, RS be tangents at A and B.<br>By Theorem 10.1: ∠OAP = 90° and ∠OBS = 90°.</div><div class='step-line'>These are <b>alternate interior angles</b> (with transversal AB) and ∠OAP = ∠OBS = 90° ⇒ <b>PQ ∥ RS</b>.</div><span class='ans-box'>Hence proved: PQ ∥ RS</span>",
        teacherNote: "NCERT Ex 10.2 Q4 — crisp 3-line proof!",
        practice: { q: "Can co-interior angles (∠OAP + ∠OBR = 180°) also prove PQ ∥ RS?", ans: "<b>Yes!</b> 90° + 90° = 180° ⇒ PQ ∥ RS." },
        steps: [{ badge: "Thm 10.1", html: "∠OAP = ∠OBS = 90°" }, { badge: "Alt. Angles", html: "<b>PQ ∥ RS ✓</b>" }]
      },
      {
        id: "c10_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Prove that the perpendicular at the point of contact to the tangent to a circle passes through the centre.",
        ans: "<div class='step-line'>Let tangent PT touch circle (centre O) at P, and assume perpendicular PQ at P does NOT pass through O.</div><div class='step-line'>By Theorem 10.1, OP ⊥ PT ⇒ ∠OPT = 90°. Also given PQ ⊥ PT ⇒ ∠QPT = 90°.<br>Thus ∠OPT = ∠QPT = 90° on the same side of PT — impossible unless <b>OP and PQ coincide</b>!</div><div class='step-line'>Hence PQ passes through O.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Classic contradiction proof using uniqueness of perpendicular at a point on a line!",
        practice: { q: "Which theorem gives ∠OPT = 90°?", ans: "<b>Theorem 10.1</b>." },
        steps: [{ badge: "Assume False", html: "∠OPT = ∠QPT = 90°" }, { badge: "Contradiction", html: "Lines coincide ⇒ passes O ✓" }]
      },
      {
        id: "c10_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. A quadrilateral ABCD is drawn to circumscribe a circle. If AB = 6 cm, BC = 7 cm, and CD = 4 cm, find AD.",
        ans: "<div class='step-line'>Opposite sides sum equally: <b>AB + CD = AD + BC</b>.</div><div class='step-line'>6 + 4 = AD + 7 ⇒ 10 = AD + 7 ⇒ <b>AD = 3 cm</b>.</div><span class='ans-box'>AD = 3 cm</span>",
        teacherNote: "Check: 6 + 4 = 10 and 3 + 7 = 10 ✓! Memorise AB + CD = AD + BC for MCQs.",
        practice: { q: "If AB = 8, BC = 10, AD = 5, find CD.", ans: "8 + CD = 15 ⇒ <b>CD = 7 cm</b>." },
        steps: [{ badge: "Opp. Sums", html: "6 + 4 = AD + 7 ⇒ <b>3 cm</b>" }]
      },
      {
        id: "c10_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Two tangents PA and PB are drawn from external point P to a circle with centre O such that ∠APB = 120°. Prove that OP = 2PA.",
        ans: "<div class='step-line'>OP bisects ∠APB ⇒ ∠APO = 120° / 2 = <b>60°</b>.</div><div class='step-line'>In right △OAP (∠A = 90°): cos 60° = PA / OP ⇒ 1/2 = PA / OP ⇒ <b>OP = 2PA</b>.</div><span class='ans-box'>Hence proved: OP = 2PA</span>",
        teacherNote: "Gorgeous mix of Ch 8 (cos 60° = 1/2) and Ch 10 (Theorem 10.1 &amp; 10.2)!",
        practice: { q: "If PA = 5 cm and ∠APB = 120°, find OP.", ans: "2 × 5 = <b>10 cm</b>." },
        steps: [{ badge: "∠APO = 60°", html: "cos 60° = PA/OP = 1/2" }, { badge: "Result", html: "<b>OP = 2PA ✓</b>" }]
      },
      {
        id: "c10_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Prove that the angle between the two tangents drawn from an external point P is supplementary to the angle subtended by the line joining points of contact at the centre.",
        ans: "<div class='step-line'>In quadrilateral OAPB: ∠OAP = 90° and ∠OBP = 90° (Theorem 10.1).</div><div class='step-line'>Angle sum of a quadrilateral = 360°:<br>∠AOB + 90° + ∠APB + 90° = 360° ⇒ <b>∠AOB + ∠APB = 180°</b>.</div><span class='ans-box'>Hence proved: supplementary (180°)</span>",
        teacherNote: "NCERT Ex 10.2 Q10 — easiest 2–3 marks in all of Geometry!",
        practice: { q: "Why is quadrilateral OAPB also cyclic?", ans: "Its opposite angles sum to 180° (90°+90° and ∠AOB+∠APB)." },
        steps: [{ badge: "Quad Sum 360°", html: "∠AOB + ∠APB = 180° ✓" }]
      },
      {
        id: "c10_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. In two concentric circles, prove that the chord of the larger circle which touches the smaller circle is bisected at the point of contact.",
        ans: "<div class='step-line'>Let chord AB of larger circle touch smaller circle at P (centre O). Join OP.</div><div class='step-line'>By Theorem 10.1, OP ⊥ AB (radius ⊥ tangent to smaller circle).<br>In the larger circle, perpendicular from the centre to a chord <b>bisects the chord</b> ⇒ <b>AP = PB</b>.</div><span class='ans-box'>Hence proved: AP = PB</span>",
        teacherNote: "Links Class 10 Theorem 10.1 with Class 9's chord-bisector theorem!",
        practice: { q: "If AB = 16 cm and smaller radius = 6 cm, find larger radius R.", ans: "√(8² + 6²) = <b>10 cm</b>." },
        steps: [{ badge: "OP ⊥ AB", html: "Bisects chord AB ⇒ AP = PB ✓" }]
      },
      {
        id: "c10_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. A circle is inscribed in △ABC touching AB, BC, AC at D, E, F respectively. If AB = 10 cm, BC = 8 cm, and AC = 12 cm, find AD, BE, and CF.",
        ans: "<div class='step-line'>By Theorem 10.2, let AD = AF = x, BD = BE = y, CE = CF = z.<br>x + y = 10, y + z = 8, x + z = 12.</div><div class='step-line'>Add all three: 2(x + y + z) = 30 ⇒ <b>x + y + z = 15</b>.<br>Subtract each pair: <b>x = 7 cm (AD)</b>, <b>y = 3 cm (BE)</b>, <b>z = 5 cm (CF)</b>.</div><span class='ans-box'>AD = 7 cm, BE = 3 cm, CF = 5 cm</span>",
        teacherNote: "Check: AD+BD = 7+3 = 10 ✓; BE+CE = 3+5 = 8 ✓; AF+CF = 7+5 = 12 ✓!",
        practice: { q: "Notice semi-perimeter s = (10 + 8 + 12)/2 = 15. Verify AD = s - BC.", ans: "15 - 8 = <b>7 cm ✓</b>!" },
        steps: [{ badge: "x+y+z = 15", html: "Subtract each pair" }, { badge: "Values", html: "<b>7, 3, 5 cm</b>" }]
      },
      {
        id: "c10_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. From a point A, 5 cm from centre O of a circle, the length of tangent is 4 cm. Find the radius of the circle.",
        ans: "<div class='step-line'>r = √(OA² - AT²) = √(5² - 4²) = √(25 - 16) = √9 = <b>3 cm</b>.</div><span class='ans-box'>3 cm</span>",
        teacherNote: "3-4-5 right triangle! Note: NCERT Ex 10.2 Q6.",
        practice: { q: "Find the area of △OAT.", ans: "½ × 3 × 4 = <b>6 cm²</b>." },
        steps: [{ badge: "3-4-5", html: "√(25 - 16) = <b>3 cm</b>" }]
      },
      {
        id: "c10_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. Tangents PA and PB from P to circle (centre O) satisfy ∠OAB = 25°. Find ∠APB.",
        ans: "<div class='step-line'>In isosceles △OAB (OA = OB): ∠OBA = ∠OAB = 25°.<br>∠AOB = 180° - 50° = <b>130°</b>.</div><div class='step-line'>Since ∠APB + ∠AOB = 180°: ∠APB = 180° - 130° = <b>50°</b>.</div><span class='ans-box'>∠APB = 50°</span>",
        teacherNote: "<b>Quick Gold Shortcut:</b> <b>∠APB = 2 × ∠OAB</b> always! Here 2 × 25° = 50°!",
        practice: { q: "If ∠APB = 76°, find ∠OAB.", ans: "76° / 2 = <b>38°</b>!" },
        steps: [{ badge: "∠AOB = 130°", html: "∠APB = 180°-130° = <b>50°</b>" }]
      },
      {
        id: "c10_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. If two tangents PA and PB are drawn from P to a circle (centre O), prove that △PAO ≅ △PBO and hence OP is the perpendicular bisector of AB.",
        ans: "<div class='step-line'>In △PAO and △PBO: OA = OB (radii), OP = OP (common), ∠OAP = ∠OBP = 90° ⇒ <b>△PAO ≅ △PBO (RHS)</b>.</div><div class='step-line'>By CPCT: PA = PB and ∠APO = ∠BPO. Let OP meet AB at M.<br>In △PAM &amp; △PBM: PA=PB, PM=PM, ∠APM=∠BPM ⇒ <b>SAS</b> ⇒ AM = BM &amp; ∠AMP = ∠BMP = 90°.</div><span class='ans-box'>Hence proved: OP ⊥ bisector of AB</span>",
        teacherNote: "A super useful lemma for finding chord lengths like PQ in Q36!",
        practice: { q: "Which congruence rule proves △PAO ≅ △PBO?", ans: "<b>RHS</b> (or SSS once Theorem 10.2 is proved)." },
        steps: [{ badge: "RHS", html: "△PAO ≅ △PBO" }, { badge: "SAS", html: "AM = BM, 90° ✓" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c10_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. A quadrilateral ABCD is drawn to circumscribe a circle touching sides AB, BC, CD, DA at P, Q, R, S. Prove that <b>AB + CD = AD + BC</b>.",
        ans: "<div class='step-line'>By Theorem 10.2 (tangents from external points A, B, C, D are equal):<br><b>AP = AS</b> ... (1) • <b>BP = BQ</b> ... (2)<br><b>CR = CQ</b> ... (3) • <b>DR = DS</b> ... (4)</div><div class='step-line'>Add all four equations:<br>(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)<br>⇒ <b>AB + CD = AD + BC</b>.</div><span class='ans-box'>Hence proved: AB + CD = AD + BC</span>",
        teacherNote: "<b>NCERT Ex 10.2 Q8 — TOP 3-MARK QUESTION!</b> Keep AP &amp; BP on LHS and AS &amp; DS on RHS so they add into complete sides automatically!",
        practice: { q: "If a rectangle circumscribes a circle, what shape must it be?", ans: "AB = CD &amp; AD = BC plus AB+CD = AD+BC ⇒ AB = BC ⇒ <b>Square!</b>" },
        steps: [{ badge: "4 Pairs", html: "AP=AS, BP=BQ, CR=CQ, DR=DS" }, { badge: "Add All", html: "<b>AB + CD = AD + BC ✓</b>" }]
      },
      {
        id: "c10_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Prove that the parallelogram circumscribing a circle is a <b>rhombus</b>.",
        ans: "<div class='step-line'>Let ABCD be a parallelogram circumscribing a circle ⇒ AB = CD and AD = BC (opposite sides equal).</div><div class='step-line'>By Q21 (tangents from A, B, C, D): <b>AB + CD = AD + BC</b>.</div><div class='step-line'>Substitute CD = AB and AD = BC: 2AB = 2BC ⇒ <b>AB = BC</b>.<br>Hence <b>AB = BC = CD = DA</b> ⇒ ABCD is a rhombus!</div><span class='ans-box'>Hence proved: rhombus</span>",
        teacherNote: "NCERT Ex 10.2 Q11 — just 3 lines once you apply AB + CD = AD + BC!",
        practice: { q: "Remember to prove AB + CD = AD + BC in the exam too if asked as a standalone question!", ans: "<b>Always write the 4 tangent pairs first!</b>" },
        steps: [{ badge: "AB+CD=AD+BC", html: "2AB = 2BC" }, { badge: "All Equal", html: "<b>Rhombus ✓</b>" }]
      },
      {
        id: "c10_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. Two tangents TP and TQ are drawn to a circle with centre O from an external point T. Prove that <b>∠PTQ = 2 ∠OPQ</b>.",
        ans: "<div class='step-line'>Let ∠PTQ = θ. Since TP = TQ (Theorem 10.2), △TPQ is isosceles:<br>∠TPQ = ∠TQP = (180° - θ) / 2 = <b>90° - θ/2</b>.</div><div class='step-line'>By Theorem 10.1, ∠OPT = 90°.<br>So ∠OPQ = ∠OPT - ∠TPQ = 90° - (90° - θ/2) = <b>θ/2</b> ⇒ <b>∠PTQ = 2 ∠OPQ</b>.</div><span class='ans-box'>Hence proved: ∠PTQ = 2∠OPQ</span>",
        teacherNote: "<b>NCERT Example 2!</b> Setting ∠PTQ = θ makes the algebra completely crystal-clear.",
        practice: { q: "If ∠OPQ = 28°, find ∠PTQ.", ans: "2 × 28° = <b>56°</b>." },
        steps: [{ badge: "Isosceles △TPQ", html: "∠TPQ = 90° - θ/2" }, { badge: "Subtract from 90°", html: "∠OPQ = θ/2 ✓" }]
      },
      {
        id: "c10_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. PQ is a chord of length 8 cm of a circle of radius 5 cm. The tangents at P and Q intersect at T. Find the length TP.",
        ans: "<div class='step-line'>OT ⊥ bisects chord PQ at R ⇒ <b>PR = 4 cm</b>.<br>In right △ORP: OR = √(5² - 4²) = <b>3 cm</b> (3-4-5!).</div><div class='step-line'>△TRP ~ △PRO (AA: right angles + ∠TPR = ∠POR = 90° - ∠OPR).<br>TP / PO = PR / OR ⇒ TP / 5 = 4 / 3 ⇒ <b>TP = 20/3 cm</b> (≈ 6.67 cm).</div><span class='ans-box'>TP = 20/3 cm (6⅔ cm)</span>",
        teacherNote: "<b>NCERT Example 3 — VERY FAMOUS!</b> Similarity (△TRP ~ △PRO) beats setting up two messy Pythagoras equations!",
        practice: { q: "Find length TR in the same figure.", ans: "TR/PR = PR/OR ⇒ TR = 16/3 cm." },
        steps: [{ badge: "OR = 3 cm", html: "PR = 4, OP = 5" }, { badge: "AA Similarity", html: "TP/5 = 4/3 ⇒ <b>20/3 cm</b>" }]
      },
      {
        id: "c10_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. In a right △ABC (∠B = 90°), AB = 8 cm and BC = 6 cm. A circle is inscribed inside △ABC touching all three sides. Find its radius r.",
        ans: "<div class='step-line'>Hypotenuse AC = √(8² + 6²) = <b>10 cm</b> (6-8-10!).<br>Use area split into 3 triangles with common height r:</div><div class='step-line'>ar(△ABC) = ½ × 8 × 6 = <b>24 cm²</b>.<br>Also ar(△ABC) = ½ r (AB + BC + CA) = ½ r (8 + 6 + 10) = 12r.<br>12r = 24 ⇒ <b>r = 2 cm</b>.</div><span class='ans-box'>r = 2 cm</span>",
        teacherNote: "Shortcut for ANY right triangle: <b>r = (a + b - c) / 2</b>! Check: (8 + 6 - 10)/2 = 2 cm ✓!",
        practice: { q: "Find the inradius of a 5-12-13 right triangle.", ans: "(5 + 12 - 13)/2 = <b>2 cm</b>." },
        steps: [{ badge: "Area = ½rs", html: "12r = 24" }, { badge: "Solve r", html: "<b>r = 2 cm</b>" }]
      },
      {
        id: "c10_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. If a circle touches side BC of △ABC at P and extended sides AB and AC at Q and R, prove that <b>AQ = ½(Perimeter of △ABC)</b>.",
        ans: "<div class='step-line'>By Theorem 10.2: <b>AQ = AR</b>, <b>BQ = BP</b>, and <b>CR = CP</b>.</div><div class='step-line'>Perimeter of △ABC = AB + BC + AC = AB + (BP + CP) + AC<br>= (AB + BQ) + (AC + CR) = AQ + AR = <b>2 AQ</b>.<br>Therefore <b>AQ = ½(Perimeter of △ABC)</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Classic NCERT Exemplar / board 3-marker — split BC into BP + CP, swap to BQ + CR!",
        practice: { q: "If perimeter of △ABC = 26 cm, find AQ and AR.", ans: "<b>AQ = AR = 13 cm</b>." },
        steps: [{ badge: "Swap Tangents", html: "Perim = AQ + AR = 2AQ" }, { badge: "Halve", html: "<b>AQ = ½ Perim ✓</b>" }]
      },
      {
        id: "c10_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. Two concentric circles have radii 10 cm and 6 cm. Find the length of a chord of the larger circle that touches the smaller circle.",
        ans: "<div class='step-line'>Let chord AB touch inner circle at P. Then OP ⊥ AB and AP = PB.<br>In right △OPA: AP = √(10² - 6²) = √(100 - 36) = √64 = <b>8 cm</b>.</div><div class='step-line'>Full chord AB = 2 × AP = 2 × 8 = <b>16 cm</b>.</div><span class='ans-box'>16 cm</span>",
        teacherNote: "6-8-10 triple! Don't stop at half-chord 8 cm!",
        practice: { q: "Repeat for radii 17 cm and 8 cm.", ans: "2√(289 - 64) = 2(15) = <b>30 cm</b>." },
        steps: [{ badge: "6-8-10", html: "AP = 8 cm" }, { badge: "Double", html: "AB = <b>16 cm</b>" }]
      },
      {
        id: "c10_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. Prove that if two chords/tangents PA and PB from external point P satisfy ∠APB = 60°, then △PAB is equilateral and OP = 2r.",
        ans: "<div class='step-line'>PA = PB (Thm 10.2) ⇒ ∠PAB = ∠PBA = (180° - 60°)/2 = <b>60°</b>.<br>All three angles of △PAB equal 60° ⇒ <b>△PAB is equilateral</b>!</div><div class='step-line'>OP bisects ∠APB ⇒ ∠APO = 30°. In right △OAP: sin 30° = r / OP ⇒ 1/2 = r / OP ⇒ <b>OP = 2r</b>.</div><span class='ans-box'>△PAB equilateral &amp; OP = 2r</span>",
        teacherNote: "Notice the clean distinction: ∠APB = 120° gives OP = 2PA; ∠APB = 60° gives OP = 2r!",
        practice: { q: "Find PA in terms of r when ∠APB = 60°.", ans: "tan 30° = r/PA ⇒ <b>PA = r√3</b>." },
        steps: [{ badge: "All 60°", html: "△PAB equilateral" }, { badge: "sin 30°", html: "<b>OP = 2r ✓</b>" }]
      },
      {
        id: "c10_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. In a figure, AB is a diameter of a circle with centre O, and AT is a tangent at A. If ∠AOQ = 58° (Q on circle), find ∠ATQ (where QT is a chord extended to meet tangent AT at T).",
        ans: "<div class='step-line'>Angle at circumference is half the angle at centre on the same arc AQ:<br><b>∠ABQ = ½ ∠AOQ = ½(58°) = 29°</b>.</div><div class='step-line'>Since AT is tangent to diameter AB, ∠BAT = 90°. In right △ABT:<br><b>∠ATQ</b> = 180° - (90° + 29°) = <b>61°</b>.</div><span class='ans-box'>∠ATQ = 61°</span>",
        teacherNote: "Classic board 3-marker linking Class 9's central-angle theorem with Class 10's Theorem 10.1!",
        practice: { q: "If ∠AOQ = 70° instead, find ∠ATQ.", ans: "∠ABQ = 35° ⇒ ∠ATQ = 90° - 35° = <b>55°</b>." },
        steps: [{ badge: "Half Central", html: "∠ABQ = 29°" }, { badge: "Right △ABT", html: "90° - 29° = <b>61°</b>" }]
      },
      {
        id: "c10_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. A circle touches all four sides of a quadrilateral ABCD with ∠D = 90°. If BC = 38 cm, CD = 25 cm, and BP = 27 cm (tangent segment from B), find the radius r of the circle.",
        ans: "<div class='step-line'>Let circle touch CD at S, DA at R, BC at Q, AB at P.<br>BQ = BP = <b>27 cm</b> ⇒ CQ = BC - BQ = 38 - 27 = <b>11 cm</b>.</div><div class='step-line'>CS = CQ = <b>11 cm</b> ⇒ DS = CD - CS = 25 - 11 = <b>14 cm</b>.</div><div class='step-line'>In quad ORDS: ∠D = ∠R = ∠S = 90° and OR = OS = r ⇒ <b>ORDS is a square</b> ⇒ <b>r = DS = 14 cm</b>!</div><span class='ans-box'>r = 14 cm</span>",
        teacherNote: "Super common CBSE 3-marker! Walk around the quadrilateral step by step using equal tangents, then spot square ORDS!",
        practice: { q: "If BC = 30, CD = 22, BP = 20, find r.", ans: "CQ = 10, CS = 10 ⇒ r = 22 - 10 = <b>12 cm</b>." },
        steps: [{ badge: "Walk Segments", html: "CQ=11, CS=11, DS=14" }, { badge: "Square ORDS", html: "<b>r = 14 cm</b>" }]
      },

      /* ==================== PART D – 4 MARK PROOFS & CASE STUDY (10) ==================== */
      {
        id: "c10_q31", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Theorem 10.1)", level: "both",
        q: "Q31. <b>Prove Theorem 10.1:</b> The tangent at any point of a circle is perpendicular to the radius through the point of contact.",
        ans: "<div class='step-line'><b>Given:</b> Circle with centre O, tangent XY touching at P. <b>To prove:</b> OP ⊥ XY.</div><div class='step-line'><b>Construction:</b> Take any point Q on XY (other than P) and join OQ.</div><div class='step-line'><b>Proof:</b> Q must lie <b>outside</b> the circle (if Q lay inside, XY would be a secant, contradicting that XY is a tangent!).<br>Therefore OQ &gt; OP for every point Q ≠ P on XY.<br>Thus OP is the <b>shortest distance</b> from O to line XY ⇒ <b>OP ⊥ XY</b>.</div><span class='ans-box'>Hence proved: OP ⊥ XY</span>",
        teacherNote: "Guaranteed CBSE theorem proof! Highlight 'shortest distance from a point to a line is perpendicular'.",
        practice: { q: "Why can't point Q lie inside the circle?", ans: "Then XY would cut the circle at <b>two points</b> (secant), not one." },
        steps: [{ badge: "Take Q ≠ P", html: "Q lies outside ⇒ OQ > OP" }, { badge: "Shortest", html: "<b>OP ⊥ XY ✓</b>" }]
      },
      {
        id: "c10_q32", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Theorem 10.2)", level: "both",
        q: "Q32. <b>Prove Theorem 10.2:</b> The lengths of tangents drawn from an external point to a circle are equal.",
        ans: "<div class='step-line'><b>Given:</b> Circle (centre O), external point P, tangents PQ and PR touching at Q and R. <b>To prove:</b> PQ = PR.</div><div class='step-line'><b>Construction:</b> Join OP, OQ, and OR.</div><div class='step-line'><b>Proof:</b> By Theorem 10.1, ∠OQP = ∠ORP = 90°.<br>In right △OQP and △ORP:<br>1. OQ = OR (radii of same circle)<br>2. OP = OP (common hypotenuse)<br>3. ∠OQP = ∠ORP = 90°<br>⇒ <b>△OQP ≅ △ORP (RHS)</b> ⇒ <b>PQ = PR (CPCT)</b>.</div><span class='ans-box'>Hence proved: PQ = PR</span>",
        teacherNote: "<b>#1 MOST ASKED CIRCLE PROOF!</b> Always write Given, To Prove, Construction, Proof cleanly — 100% full marks!",
        practice: { q: "State one extra CPCT result from △OQP ≅ △ORP.", ans: "<b>∠QPO = ∠RPO</b> (and ∠POQ = ∠POR)." },
        steps: [{ badge: "Join OP,OQ,OR", html: "∠OQP = ∠ORP = 90°" }, { badge: "RHS", html: "<b>PQ = PR (CPCT) ✓</b>" }]
      },
      {
        id: "c10_q33", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (NCERT Q9)", level: "both",
        q: "Q33. Two parallel tangents XY and X'Y' touch a circle (centre O) at P and Q. Another tangent AB (touching at C) intersects XY at A and X'Y' at B. Prove that <b>∠AOB = 90°</b>.",
        ans: "<div class='step-line'>Join OC. In △OAP and △OAC: OP = OC (radii), OA = OA (common), AP = AC (Thm 10.2) ⇒ <b>SSS</b> ⇒ <b>∠POA = ∠COA = x</b>.</div><div class='step-line'>Similarly, △OBQ ≅ △OBC (SSS) ⇒ <b>∠QOB = ∠COB = y</b>.</div><div class='step-line'>Since POQ is a straight line (diameter):<br>2x + 2y = 180° ⇒ <b>x + y = 90°</b> ⇒ <b>∠AOB = ∠AOC + ∠BOC = 90°</b>.</div><span class='ans-box'>Hence proved: ∠AOB = 90°</span>",
        teacherNote: "<b>NCERT Ex 10.2 Q9 — TOP 4-MARK BOARD PROOF!</b> Labeling the halved angles x, x, y, y makes the finish effortless!",
        practice: { q: "Which triangle congruence proves ∠POA = ∠COA?", ans: "<b>SSS</b> (or RHS using Theorem 10.1)." },
        steps: [{ badge: "SSS Twice", html: "∠POA=∠COA=x; ∠QOB=∠COB=y" }, { badge: "Straight Line", html: "2x+2y=180° ⇒ <b>∠AOB=90° ✓</b>" }]
      },
      {
        id: "c10_q34", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (NCERT Q12)", level: "standard",
        q: "Q34. A triangle ABC is drawn to circumscribe a circle of radius 4 cm such that the segments BD and DC into which BC is divided by the point of contact D are of lengths 8 cm and 6 cm respectively. Find the sides AB and AC.",
        ans: "<div class='step-line'>Let tangent segments from A be <b>x</b> cm each: AF = AE = x.<br>Then sides are: <b>a = 14 cm</b> (8+6), <b>b = x + 6</b>, <b>c = x + 8</b>.</div><div class='step-line'>Semi-perimeter s = (14 + x + 6 + x + 8)/2 = <b>x + 14</b>.<br><b>Heron's Area</b> = √[(x + 14)(x)(8)(6)] = <b>√[48x(x + 14)]</b>.</div><div class='step-line'><b>3-Triangle Area</b> = ½ r × perimeter = ½(4)(2x + 28) = <b>4(x + 14)</b>.<br>Equate &amp; square: 48x(x + 14) = 16(x + 14)² ⇒ divide by 16(x + 14): <b>3x = x + 14 ⇒ x = 7 cm</b>!</div><div class='step-line'><b>AB = 7 + 8 = 15 cm</b> and <b>AC = 7 + 6 = 13 cm</b>.</div><span class='ans-box'>AB = 15 cm, AC = 13 cm</span>",
        teacherNote: "<b>NCERT Ex 10.2 Q12 — famous 5-marker!</b> Check: 13-14-15 triangle has area 84 cm² and ½(4)(42) = 84 cm² ✓!",
        practice: { q: "Verify the area of △ABC with sides 13, 14, 15 cm.", ans: "s = 21 ⇒ √(21×8×7×6) = √7056 = <b>84 cm² ✓</b>!" },
        steps: [{ badge: "Equate Areas", html: "48x(x+14) = 16(x+14)²" }, { badge: "Solve x = 7", html: "<b>AB = 15, AC = 13 cm</b>" }]
      },
      {
        id: "c10_q35", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (NCERT Q13)", level: "both",
        q: "Q35. Prove that opposite sides of a quadrilateral circumscribing a circle subtend <b>supplementary angles</b> at the centre of the circle.",
        ans: "<div class='step-line'>Let quad ABCD touch circle (centre O) at P, Q, R, S. Join OA, OB, OC, OD and OP, OQ, OR, OS.</div><div class='step-line'>By SSS/RHS (like Q33), each radius bisects the angle at O between two adjacent tangents:<br>Let the 8 central angles be 1=2, 3=4, 5=6, 7=8.</div><div class='step-line'>Total around O = 360° ⇒ 2(∠2 + ∠3 + ∠6 + ∠7) = 360°.<br>⇒ <b>(∠2 + ∠3) + (∠6 + ∠7) = 180° ⇒ ∠AOB + ∠COD = 180°</b>.<br>(Similarly ∠AOD + ∠BOC = 180°.)</div><span class='ans-box'>Hence proved: supplementary (180°)</span>",
        teacherNote: "<b>NCERT Ex 10.2 Q13!</b> Numbering the 8 angles 1 to 8 makes the proof effortless for examiners to grade!",
        practice: { q: "If ∠AOB = 105° in a circumscribed quad ABCD, find ∠COD.", ans: "180° - 105° = <b>75°</b>." },
        steps: [{ badge: "4 Equal Pairs", html: "2(2+3+6+7) = 360°" }, { badge: "Halve", html: "<b>∠AOB+∠COD = 180° ✓</b>" }]
      },
      {
        id: "c10_q36", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q36. A circular park of radius 5 m has a straight walking track touching it at P. A security post is at Q, 13 m from the park's centre O, with two straight paths QP and QR touching the park.<br>(i) Find length of path QP.<br>(ii) Find length of path QR.<br>(iii) Find total area of quadrilateral OPQR.",
        ans: "<div class='step-line'><b>(i)</b> QP = √(13² - 5²) = <b>12 m</b> (5-12-13 triple!).</div><div class='step-line'><b>(ii)</b> By Theorem 10.2: QR = QP = <b>12 m</b>.</div><div class='step-line'><b>(iii)</b> ar(OPQR) = 2 × ar(△OPQ) = 2 × (½ × 5 × 12) = <b>60 m²</b>.</div><span class='ans-box'>QP = QR = 12 m • Area = 60 m²</span>",
        teacherNote: "Since △OPQ ≅ △ORQ, the kite OPQR has area = base × height = r × tangent = 5 × 12 = 60 m²!",
        practice: { q: "Find the perimeter of quadrilateral OPQR.", ans: "5 + 12 + 12 + 5 = <b>34 m</b>." },
        steps: [{ badge: "5-12-13", html: "QP = QR = 12 m" }, { badge: "Kite Area", html: "5 × 12 = <b>60 m²</b>" }]
      },
      {
        id: "c10_q37", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q37. A circular logo of radius 6 cm is inscribed inside a right triangle frame ABC (∠B = 90°) with sides AB = 18 cm, BC = 24 cm, AC = 30 cm.<br>(i) Verify the inradius formula r = (AB + BC - AC)/2.<br>(ii) Find the tangent segment length from vertex A to the circle.<br>(iii) Find the area left between triangle and circle (π = 3.14).",
        ans: "<div class='step-line'><b>(i)</b> (18 + 24 - 30)/2 = 12/2 = <b>6 cm ✓</b>!</div><div class='step-line'><b>(ii)</b> Near ∠B is a 6×6 square ⇒ tangent from B = 6 cm.<br>From A: AB - 6 = 18 - 6 = <b>12 cm</b>.</div><div class='step-line'><b>(iii)</b> ar(△) - ar(circle) = ½(18)(24) - 3.14(36) = 216 - 113.04 = <b>102.96 cm²</b>.</div><span class='ans-box'>r = 6 cm ✓ • 12 cm • 102.96 cm²</span>",
        teacherNote: "Verify tangent from C = 24 - 6 = 18 cm; check A + C = 12 + 18 = 30 = AC ✓!",
        practice: { q: "Find the area of the inscribed circle (π = 3.14).", ans: "3.14 × 36 = <b>113.04 cm²</b>." },
        steps: [{ badge: "Inradius", html: "(18+24-30)/2 = 6 cm" }, { badge: "Shaded", html: "216 - 113.04 = <b>102.96 cm²</b>" }]
      },
      {
        id: "c10_q38", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q38. Two concentric circles have radii 13 cm and 5 cm. A point P lies on the outer circle and two tangents PA, PB are drawn to the inner circle. Find the length of PA and the area of quadrilateral OAPB.",
        ans: "<div class='step-line'>Since P lies on outer circle, OP = <b>13 cm</b>; inner radius OA = <b>5 cm</b>.</div><div class='step-line'>PA = √(13² - 5²) = <b>12 cm</b>. Area(OAPB) = r × PA = 5 × 12 = <b>60 cm²</b>.</div><span class='ans-box'>PA = 12 cm • Area = 60 cm²</span>",
        teacherNote: "P lies on the outer circle (OP = 13 cm), while A is the touchpoint on the inner circle — so a chord of the outer circle touching the inner circle at A has full length 2 × 12 = 24 cm!",
        practice: { q: "Find the length of the chord of the outer circle that touches the inner circle at A.", ans: "2 × 12 = <b>24 cm</b>." },
        steps: [{ badge: "5-12-13", html: "PA = 12 cm" }, { badge: "Area", html: "5 × 12 = <b>60 cm²</b>" }]
      },
      {
        id: "c10_q39", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "standard",
        q: "Q39. A common tangent touches two externally touching circles (centres O₁, O₂; radii r₁, r₂) at A and B. Prove that <b>AB = 2√(r₁r₂)</b>.",
        ans: "<div class='step-line'>Draw O₁M ⊥ O₂B (where r₂ ≥ r₁). Then O₁M = AB, O₂M = r₂ - r₁, and O₁O₂ = <b>r₁ + r₂</b>.</div><div class='step-line'>In right △O₁MO₂:<br>AB² = (r₁ + r₂)² - (r₂ - r₁)² = (r₁² + 2r₁r₂ + r₂²) - (r₂² - 2r₁r₂ + r₁²) = <b>4r₁r₂</b>.</div><div class='step-line'>Take square root: <b>AB = 2√(r₁r₂)</b>.</div><span class='ans-box'>Hence proved: AB = 2√(r₁r₂)</span>",
        teacherNote: "High-value HOTS formula! Check with r₁ = 4, r₂ = 9 ⇒ AB = 2√36 = 12 cm!",
        practice: { q: "Find the length of the direct common tangent if radii 4 cm and 9 cm touch externally.", ans: "2√(4 × 9) = <b>12 cm</b>." },
        steps: [{ badge: "Right △", html: "(r₁+r₂)² - (r₂-r₁)² = 4r₁r₂" }, { badge: "Sqrt", html: "<b>2√(r₁r₂) ✓</b>" }]
      },
      {
        id: "c10_q40", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "standard",
        q: "Q40. Prove that a hexagon ABCDEF circumscribing a circle satisfies <b>AB + CD + EF = BC + DE + FA</b>.",
        ans: "<div class='step-line'>Let touchpoints be P, Q, R, S, T, U on AB, BC, CD, DE, EF, FA.</div><div class='step-line'>By Theorem 10.2: AP=AU, BP=BQ, CR=CQ, DR=DS, ET=ES, FT=FU.</div><div class='step-line'>Add LHS sides:<br>AB+CD+EF = (AP+BP)+(CR+DR)+(ET+FT) = (AU+FU)+(BQ+CQ)+(DS+ES) = <b>FA+BC+DE</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Exact same idea as AB + CD = AD + BC — holds for EVERY even-sided polygon circumscribing a circle!",
        practice: { q: "If AB=5, BC=6, CD=7, DE=4, EF=8, find FA.", ans: "5+7+8 = 6+4+FA ⇒ 20 = 10+FA ⇒ <b>FA = 10 cm</b>." },
        steps: [{ badge: "6 Tangent Pairs", html: "Regroup adjacent halves" }, { badge: "Sum", html: "<b>AB+CD+EF = BC+DE+FA ✓</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c10_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. Two tangents PA and PB are drawn from P to a circle (centre O). A third tangent touches the minor arc AB at C, meeting PA at D and PB at E. Prove that <b>Perimeter(△PDE) = 2PA</b>.",
        ans: "<div class='step-line'>By Theorem 10.2: <b>DC = DA</b> and <b>EC = EB</b> (and PA = PB).</div><div class='step-line'>Perimeter(△PDE) = PD + DE + PE = PD + (DC + EC) + PE<br>= (PD + DA) + (PE + EB) = PA + PB = <b>2PA</b>.</div><span class='ans-box'>Hence proved: Perimeter = 2PA</span>",
        teacherNote: "Awesome property: NO MATTER where point C slides on minor arc AB, the perimeter of △PDE stays frozen at 2PA!",
        practice: { q: "If PA = 11 cm, find the perimeter of △PDE.", ans: "2 × 11 = <b>22 cm</b>." },
        steps: [{ badge: "Split DE", html: "DC=DA, EC=EB" }, { badge: "Sum", html: "PA + PB = <b>2PA ✓</b>" }]
      },
      {
        id: "c10_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. In a circle (centre O), AB is a chord and AT is a tangent at A. Prove that ∠BAT = ½ ∠AOB (Alternate Segment Theorem basic proof).",
        ans: "<div class='step-line'>OA = OB (radii) ⇒ △OAB is isosceles ⇒ ∠OAB = ∠OBA = <b>(180° - ∠AOB)/2 = 90° - ½∠AOB</b>.</div><div class='step-line'>By Theorem 10.1, ∠OAT = 90°.<br>So ∠BAT = ∠OAT - ∠OAB = 90° - (90° - ½∠AOB) = <b>½ ∠AOB</b>.</div><span class='ans-box'>Hence proved: ∠BAT = ½∠AOB</span>",
        teacherNote: "Notice this is the exact proof behind the Alternate Segment Theorem: ∠BAT = ∠ACB in the opposite arc!",
        practice: { q: "If ∠AOB = 100°, find ∠BAT (acute angle with minor arc).", ans: "100° / 2 = <b>50°</b>." },
        steps: [{ badge: "Isosceles △OAB", html: "∠OAB = 90° - ½∠AOB" }, { badge: "Subtract", html: "<b>∠BAT = ½∠AOB ✓</b>" }]
      },
      {
        id: "c10_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. From point P, two tangents PA and PB touch a circle of radius 6 cm with ∠APB = 60°. Find the area of △PAB.",
        ans: "<div class='step-line'>Since ∠APB = 60° and PA = PB, △PAB is <b>equilateral</b>.<br>In right △OAP (∠APO = 30°): PA = r / tan 30° = <b>6√3 cm</b>.</div><div class='step-line'>Area of equilateral △PAB = (√3/4)(side)² = (√3/4)(6√3)² = (√3/4)(108) = <b>27√3 cm²</b>.</div><span class='ans-box'>27√3 cm² (≈ 46.76 cm²)</span>",
        teacherNote: "Check: (6√3)² = 36 × 3 = 108, and 108 ÷ 4 = 27!",
        practice: { q: "Find OP in this figure.", ans: "2 × 6 = <b>12 cm</b>." },
        steps: [{ badge: "Equilateral", html: "side PA = 6√3 cm" }, { badge: "Area", html: "(√3/4)(108) = <b>27√3 cm²</b>" }]
      },
      {
        id: "c10_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If an isosceles triangle ABC (AB = AC) is circumscribed about a circle touching BC at D, prove that D is the midpoint of BC.",
        ans: "<div class='step-line'>Let the circle touch AB at E and AC at F.<br>By Theorem 10.2: <b>AE = AF</b>, <b>BE = BD</b>, <b>CF = CD</b>.</div><div class='step-line'>Given AB = AC ⇒ AE + BE = AF + CF. Cancel AE = AF:<br><b>BE = CF ⇒ BD = CD</b> ⇒ D bisects BC!</div><span class='ans-box'>Hence proved: BD = CD</span>",
        teacherNote: "Clean 3-line proof — subtract AE = AF from AB = AC!",
        practice: { q: "If AB = AC = 13 cm and BC = 10 cm, find AE.", ans: "BD = 5 ⇒ BE = 5 ⇒ AE = 13 - 5 = <b>8 cm</b>." },
        steps: [{ badge: "Subtract AE=AF", html: "BE = CF ⇒ <b>BD = CD ✓</b>" }]
      },
      {
        id: "c10_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> If a circle touches all four sides of a parallelogram, then the parallelogram must be a rhombus.<br><b>Reason (R):</b> In any quadrilateral circumscribing a circle, the sum of opposite sides is equal (AB + CD = AD + BC).",
        ans: "<div class='step-line'>Parallelogram has AB = CD and AD = BC. Combining with R (AB + CD = AD + BC) gives 2AB = 2BC ⇒ AB = BC ⇒ rhombus!<br>Both A and R are <b>TRUE</b>, and R correctly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Same exact reasoning as Q22!",
        practice: { q: "Does a circle touch all sides of a non-square rectangle?", ans: "<b>No</b> (opposite sums would fail: 2L ≠ 2B)." },
        steps: [{ badge: "Verify", html: "2AB = 2BC ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c10_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. <b>(a)</b> State and prove <b>Theorem 10.2</b>: The lengths of tangents drawn from an external point to a circle are equal. Also prove that OP bisects both ∠APB and ∠AOB.<br><b>(b)</b> Two tangents PA and PB are drawn from an external point P at distance <b>25 cm</b> from the centre O of a circle of radius <b>7 cm</b>. Find:<br>(i) lengths PA and PB, &nbsp; (ii) perimeter of quadrilateral OAPB, and &nbsp; (iii) area of quadrilateral OAPB.",
        ans: "<div class='step-line'><b>(a) Theorem 10.2 Proof:</b><br><b>Given:</b> A circle with centre O, an external point P, and two tangents PA and PB touching the circle at A and B.<br><b>To Prove:</b> PA = PB (and ∠APO = ∠BPO, ∠AOP = ∠BOP).<br><b>Construction:</b> Join OA, OB, and OP.</div><div class='step-line'><b>Proof:</b> By Theorem 10.1 (tangent ⊥ radius at point of contact), <b>∠OAP = 90°</b> and <b>∠OBP = 90°</b>.<br>In right △OAP and △OBP:<br>1. <b>OA = OB</b> (radii of the same circle)<br>2. <b>OP = OP</b> (common hypotenuse)<br>3. <b>∠OAP = ∠OBP = 90°</b><br>Therefore, <b>△OAP ≅ △OBP (by RHS congruence)</b>.<br>By CPCT: <b>PA = PB</b>, <b>∠APO = ∠BPO</b>, and <b>∠AOP = ∠BOP</b>.<br>Hence OP bisects both ∠APB and ∠AOB. <i>Hence proved.</i></div><div class='step-line'><b>(b) Numerical Application (OP = 25 cm, r = 7 cm):</b><br><b>(i)</b> In right △OAP: PA = √(OP² - OA²) = √(25² - 7²) = √(625 - 49) = √576 = <b>24 cm</b>.<br>By Theorem 10.2: <b>PB = PA = 24 cm</b>.<br><b>(ii)</b> Perimeter(OAPB) = OA + AP + PB + BO = 7 + 24 + 24 + 7 = <b>62 cm</b>.<br><b>(iii)</b> Area(OAPB) = ar(△OAP) + ar(△OBP) = 2 × (½ × 7 × 24) = <b>168 cm²</b>.</div><span class='ans-box'>Proved • PA = PB = 24 cm • Perimeter = 62 cm • Area = 168 cm²</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 278' role='img' aria-label='Circle with centre O, external point P, equal tangents PA and PB, radii OA and OB perpendicular to tangents, dashed OP' style='width:100%;max-width:460px;height:auto;display:block;margin:0 auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;'><circle cx='135' cy='140' r='76' fill='#eff6ff' fill-opacity='0.55' stroke='#0f172a' stroke-width='2.6'/><line x1='135' y1='140' x2='335' y2='140' stroke='#475569' stroke-width='1.8' stroke-dasharray='6,4'/><line x1='135' y1='140' x2='163.9' y2='69.7' stroke='#0284c7' stroke-width='2.4'/><line x1='135' y1='140' x2='163.9' y2='210.3' stroke='#0284c7' stroke-width='2.4'/><line x1='335' y1='140' x2='163.9' y2='69.7' stroke='#b91c1c' stroke-width='2.6'/><line x1='335' y1='140' x2='163.9' y2='210.3' stroke='#b91c1c' stroke-width='2.6'/><polyline points='160.1,79 169.3,82.8 173.1,73.5' fill='none' stroke='#0284c7' stroke-width='1.8'/><polyline points='160.1,201 169.3,197.2 173.1,206.5' fill='none' stroke='#0284c7' stroke-width='1.8'/><line x1='247.2' y1='110.4' x2='251.7' y2='99.3' stroke='#b91c1c' stroke-width='2.2'/><line x1='251.7' y1='180.7' x2='247.2' y2='169.6' stroke='#b91c1c' stroke-width='2.2'/><circle cx='135' cy='140' r='4' fill='#0f172a'/><circle cx='335' cy='140' r='4' fill='#b91c1c'/><circle cx='163.9' cy='69.7' r='3.8' fill='#0284c7'/><circle cx='163.9' cy='210.3' r='3.8' fill='#0284c7'/><text x='122' y='145' text-anchor='end' font-family='sans-serif' font-size='14' font-weight='700' fill='#0f172a'>O</text><text x='347' y='145' text-anchor='start' font-family='sans-serif' font-size='14' font-weight='700' fill='#b91c1c'>P (ext.)</text><text x='164' y='56' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='700' fill='#0284c7'>A</text><text x='164' y='230' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='700' fill='#0284c7'>B</text><text x='141' y='98' text-anchor='end' font-family='sans-serif' font-size='12' font-weight='700' fill='#0284c7'>r</text><text x='141' y='188' text-anchor='end' font-family='sans-serif' font-size='12' font-weight='700' fill='#0284c7'>r</text><text x='255' y='90' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='700' fill='#b91c1c'>Tangent PA</text><text x='255' y='198' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='700' fill='#b91c1c'>Tangent PB</text><text x='228' y='133' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='600' fill='#334155'>OP (common hyp.)</text><text x='180' y='88' text-anchor='start' font-family='sans-serif' font-size='10.5' font-weight='700' fill='#0369a1'>90°</text><text x='180' y='200' text-anchor='start' font-family='sans-serif' font-size='10.5' font-weight='700' fill='#0369a1'>90°</text><rect x='286' y='26' width='162' height='46' rx='7' fill='#fef2f2' stroke='#dc2626' stroke-width='1.5'/><text x='367' y='44' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='700' fill='#991b1b'>Theorem 10.2 (RHS)</text><text x='367' y='62' text-anchor='middle' font-family='sans-serif' font-size='13' font-weight='800' fill='#0f172a'>PA = PB</text><text x='230' y='262' text-anchor='middle' font-family='sans-serif' font-size='10' font-weight='600' fill='#475569'>OA ⊥ PA &amp; OB ⊥ PB (Thm 10.1) &#160;|&#160; △OAP ≅ △OBP ⇒ PA = PB &amp; OP bisects ∠AOB, ∠APB</text></svg><div class='diagram-cap'>Fig 10.1: Theorem 10.2 — Two tangents PA and PB drawn from external point P to a circle with centre O (exact right angles at A and B).</div></div>",
        teacherNote: "<b>#1 Guaranteed Board Theorem in Geometry!</b> Present all five sections cleanly (Given, To Prove, Construction, Proof, CPCT consequences). For kite OAPB, area always simplifies to <b>r × PA</b> (here 7 × 24 = 168 cm²)!",
        practice: {
          q: "Using Theorem 10.2, if OP = 17 cm and radius r = 8 cm, find PA, PB, perimeter of OAPB, and area of OAPB.",
          ans: "PA = PB = √(289 - 64) = <b>15 cm</b> (8-15-17 triple). Perimeter = 8 + 15 + 15 + 8 = <b>46 cm</b>. Area = 8 × 15 = <b>120 cm²</b>."
        },
        steps: [
          {
            badge: "Setup & Theorem 10.1",
            html: "<div class='bb-factor-box'><b>Given:</b> Circle (O), external point P, tangents PA &amp; PB<br><b>Construction:</b> Join OA, OB, and OP<br>By Thm 10.1: <b>∠OAP = ∠OBP = 90°</b></div>",
            note: "Drawing the radii OA and OB creates two crisp right-angled triangles sharing hypotenuse OP!",
            speech: "Students, let us prove Theorem 10.2. Given a circle with centre O and two tangents P A and P B from external point P. Join O A, O B, and O P. By Theorem 10.1, each radius is perpendicular to its tangent, giving 90 degree angles at A and B."
          },
          {
            badge: "Prove △OAP ≅ △OBP (RHS)",
            html: "<div class='bb-factor-box'>In right △OAP and △OBP:<br>• ∠OAP = ∠OBP = 90° (R)<br>• OP = OP (common hypotenuse, H)<br>• OA = OB (equal radii, S)</div><div style='margin-top:6px;'><span class='bb-ans-pill'>△OAP ≅ △OBP (RHS)</span></div>",
            note: "Verify all three RHS conditions explicitly: Right angle, Hypotenuse (OP), and one Side (radii OA = OB).",
            speech: "In right triangles O A P and O B P, both have a right angle, share the common hypotenuse O P, and have equal radii O A and O B. Therefore, by R H S congruence, the two triangles are congruent."
          },
          {
            badge: "CPCT Results",
            html: "<div class='bb-factor-box'>By CPCT:<br>• <b>PA = PB</b> (equal tangent lengths!)<br>• <b>∠APO = ∠BPO</b> (OP bisects ∠APB)<br>• <b>∠AOP = ∠BOP</b> (OP bisects ∠AOB)</div><div style='margin-top:6px;'><span class='bb-ans-pill'>Theorem 10.2 Proved ✓</span></div>",
            note: "All three key properties drop straight out of CPCT in one line — mention all three for full 5/5 marks!",
            speech: "By C P C T, P A equals P B. Also angle A P O equals angle B P O and angle A O P equals angle B O P, proving that O P bisects both angles. Hence proved."
          },
          {
            badge: "Part (b): 7–24–25 Numerical",
            html: "<div class='bb-factor-box'>PA = √(25² − 7²) = √(625 − 49) = √576 = <b>24 cm</b><br>PB = PA = <b>24 cm</b><br>Perimeter = 7 + 24 + 24 + 7 = <b>62 cm</b><br>Area = 2 × (½ × 7 × 24) = <b>168 cm²</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>24 cm • 62 cm • 168 cm²</span></div>",
            note: "Recognising the 7–24–25 Pythagoras triple speeds up verification instantly!",
            speech: "Now apply the theorem with O P equal to 25 and radius 7. P A equals square root of 625 minus 49, which is 24 centimetres, so P B is also 24. The perimeter of O A P B is 62 centimetres, and its area is twice the area of one right triangle, equal to 168 square centimetres."
          }
        ]
      },
      {
        id: "c10_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. A circular fountain of radius <b>r = 6 m</b> is built inside a courtyard ABCD shaped as a right trapezium (AB ∥ CD, ∠A = ∠D = 90°), touching all four walls AB, BC, CD, and DA at P, Q, R, and S respectively. Given <b>AB = 15 m</b>, <b>AD = 12 m</b>, and <b>BC = 13 m</b>:<br><b>(i)</b> Prove that <b>AB + CD = AD + BC</b> using Theorem 10.2, and find the length of wall CD.<br><b>(ii)</b> Show that OPAS and ORDS are squares of side 6 m, and list all eight tangent segments (AP, AS, PB, BQ, CQ, CR, DR, DS).<br><b>(iii)</b> Verify that the perimeter of ABCD equals 2(AB + CD).<br><b>(iv)</b> Find the courtyard area in two ways (trapezium formula &amp; ½ × r × perimeter) and find the open courtyard area outside the fountain (π = 3.14).",
        ans: "<div class='step-line'><b>(i)</b> By Theorem 10.2: AP = AS, BP = BQ, CR = CQ, DR = DS.<br>Add: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ) ⇒ <b>AB + CD = AD + BC</b>.<br>Substitute values: 15 + CD = 12 + 13 = 25 ⇒ <b>CD = 10 m</b>.</div><div class='step-line'><b>(ii)</b> By Theorem 10.1, ∠OPA = ∠OSA = 90° and given ∠A = 90°. With adjacent radii OP = OS = 6 m, <b>OPAS is a square of side 6 m</b>. Similarly, <b>ORDS is a square of side 6 m</b>.<br>Tangent segments:<br>• <b>AP = AS = 6 m</b> &nbsp;|&nbsp; <b>DS = DR = 6 m</b> (check: AS + DS = 12 = AD ✓)<br>• <b>PB = AB - AP = 15 - 6 = 9 m ⇒ BQ = 9 m</b><br>• <b>CR = CD - DR = 10 - 6 = 4 m ⇒ CQ = 4 m</b> (check: BQ + CQ = 9 + 4 = 13 = BC ✓!).</div><div class='step-line'><b>(iii)</b> Perimeter = 15 + 13 + 10 + 12 = <b>50 m</b> = 2 × (15 + 10) = <b>2(AB + CD) ✓</b>.</div><div class='step-line'><b>(iv) Two-Way Area Verification:</b><br>• Trapezium formula: ½(AB + CD) × AD = ½(15 + 10) × 12 = 25 × 6 = <b>150 m²</b>.<br>• Incircle formula: ½ × r × Perimeter = ½ × 6 × 50 = <b>150 m² ✓</b>.<br>• Fountain area = πr² = 3.14 × 36 = <b>113.04 m²</b>.<br>• Open courtyard area = 150 - 113.04 = <b>36.96 m²</b>.</div><span class='ans-box'>CD = 10 m • P = 50 m • Area = 150 m² ✓ • Open = 36.96 m²</span>",
        teacherNote: "<b>100% Real-Geometry Bonus Check!</b> Drop a perpendicular from C to AB: horizontal excess = 15 - 10 = 5 m, height = 12 m, slanted wall BC = √(5² + 12²) = <b>13 m</b> — a genuine 5–12–13 circumscribed right trapezium!",
        practice: {
          q: "In a similar right trapezium PQRS (PQ ∥ SR, ∠P = ∠S = 90°) circumscribing a circle of radius 4 m with PQ = 12 m, PS = 8 m, and QR = 10 m, find SR and verify the area using both methods.",
          ans: "12 + SR = 8 + 10 ⇒ <b>SR = 6 m</b>. Area (trapezium) = ½(12 + 6)×8 = <b>72 m²</b>; Area (½rP) = ½(4)(36) = <b>72 m² ✓</b>."
        },
        steps: [
          {
            badge: "Part (i): Opposite Sums & Find CD",
            html: "<div class='bb-factor-box'>(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)<br><b>AB + CD = AD + BC</b><br>15 + CD = 12 + 13 = 25 ⇒ <span class='bb-ans-pill'>CD = 10 m</span></div>",
            note: "Always write out all four tangent-pair equalities from Theorem 10.2 before adding!",
            speech: "Start with the four equal tangent pairs from Theorem 10.2 and add them to prove A B plus C D equals A D plus B C. Plugging in 15, 12, and 13 gives C D equal to 10 metres."
          },
          {
            badge: "Part (ii): Squares & 8 Tangent Segments",
            html: "<div class='bb-factor-box'>OPAS &amp; ORDS: 3 right angles + r = 6 m ⇒ <b>squares!</b><br>AP = AS = DS = DR = <b>6 m</b><br>PB = BQ = 15 − 6 = <b>9 m</b><br>CR = CQ = 10 − 6 = <b>4 m</b></div>",
            note: "Notice the self-check right along slanted wall BC: BQ + CQ = 9 + 4 = 13 m = BC exactly!",
            speech: "With three right angles and equal adjacent radii of 6 metres, O P A S and O R D S are squares. Walking around the courtyard gives P B equals B Q equals 9 metres, and C R equals C Q equals 4 metres. Check: 9 plus 4 equals 13, matching B C."
          },
          {
            badge: "Part (iii): Perimeter Check",
            html: "<div class='bb-factor-box'>P = 15 + 13 + 10 + 12 = <b>50 m</b><br>2(AB + CD) = 2(15 + 10) = <span class='bb-sub-ans'>50 m ✓</span></div>",
            note: "Because opposite side pairs share the exact same sum (25 m), total perimeter is always 2 × 25 = 50 m.",
            speech: "The perimeter adds up to 50 metres, which exactly equals twice A B plus C D."
          },
          {
            badge: "Part (iv): Area & Open Courtyard",
            html: "<div class='bb-factor-box'>Trapezium: ½(15 + 10) × 12 = <b>150 m²</b><br>½ r P: ½ × 6 × 50 = <b>150 m² ✓</b><br>Open area = 150 − 3.14(36) = 150 − 113.04</div><div style='margin-top:6px;'><span class='bb-ans-pill'>Open Area = 36.96 m²</span></div>",
            note: "Both area methods match at 150 m²! Subtract πr² = 113.04 m² to get the exact open tiled area.",
            speech: "Both the trapezium formula and half r times perimeter give exactly 150 square metres. Subtract the fountain's area, 113.04 square metres, to leave 36.96 square metres of open courtyard."
          }
        ]
      },
      {
        id: "c10_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. <b>(a)</b> A circle of radius <b>r</b> is inscribed in a right-angled △ABC (∠B = 90°) with BC = a, AB = b, and hypotenuse AC = c, touching AB, BC, AC at P, Q, R respectively. Prove rigorously that <b>r = (a + b - c) / 2</b>.<br><b>(b)</b> From an external point P at distance <b>d</b> from the centre O of a circle of radius <b>r</b>, two tangents PA and PB are drawn. Line OP cuts the chord of contact AB at M. Prove that:<br>(i) <b>△OAM ~ △OPA</b>, &nbsp; (ii) <b>AB = [2r√(d² - r²)] / d</b>, and &nbsp; (iii) verify this formula when r = 5 cm and d = 13 cm.",
        ans: "<div class='step-line'><b>(a) Inradius Proof for Right △ABC:</b><br>By Theorem 10.1: ∠OPB = ∠OQB = 90°. Given ∠B = 90°. Thus quadrilateral OPBQ has all four angles 90° (a rectangle).<br>Since OP = OQ = r (adjacent sides equal), <b>OPBQ is a square</b> ⇒ <b>BP = BQ = r</b>.<br>By Theorem 10.2: <b>AP = AR</b> and <b>CQ = CR</b>.<br>Therefore AR = AP = AB - BP = <b>b - r</b>, and CR = CQ = BC - BQ = <b>a - r</b>.<br>Hypotenuse c = AC = AR + CR = (b - r) + (a - r) = a + b - 2r.<br>Rearrange: 2r = a + b - c ⇒ <b>r = (a + b - c) / 2</b>. <i>Hence proved.</i></div><div class='step-line'><b>(b) Chord of Contact Formula:</b><br>From Theorem 10.2 &amp; symmetry (△OAP ≅ △OBP), OP is the perpendicular bisector of AB ⇒ <b>∠OMA = 90°</b> and <b>AB = 2 AM</b>.<br><b>(i)</b> In △OAM and △OPA: ∠OMA = ∠OAP = 90° (Thm 10.1 &amp; perpendicular bisector) and ∠AOM = ∠POA (common angle) ⇒ <b>△OAM ~ △OPA (AA similarity)</b>.<br><b>(ii)</b> By Pythagoras in right △OAP: PA = <b>√(d² - r²)</b>.<br>From △OAM ~ △OPA: AM / PA = OA / OP ⇒ AM / √(d² - r²) = r / d ⇒ <b>AM = [r√(d² - r²)] / d</b>.<br>Thus chord of contact <b>AB = 2 AM = [2r√(d² - r²)] / d</b>.<br><b>(iii) Check (r = 5 cm, d = 13 cm):</b> √(13² - 5²) = 12 cm ⇒ AB = (2 × 5 × 12) / 13 = <b>120/13 cm</b> (≈ 9.23 cm).<br><i>Independent check via area of △OAP:</i> ½(5)(12) = ½(13)(AM) ⇒ AM = 60/13 ⇒ AB = 120/13 cm ✓.</div><span class='ans-box'>r = (a+b-c)/2 • △OAM~△OPA • AB = 2r√(d²-r²)/d • 120/13 cm</span>",
        teacherNote: "<b>Two Powerhouse Formulas Proved from Scratch!</b> Part (a) uses Theorem 10.1 + 10.2 + square OPBQ; part (b) brilliantly connects Ch 6 (AA similarity) with Ch 10 (Tangents). Both are huge time-savers for MCQs and Standard 041 exams!",
        practice: {
          q: "Using these two formulas, find (i) the inradius of a 7–24–25 right triangle, and (ii) the chord of contact length when r = 3 cm and d = 5 cm.",
          ans: "(i) r = (7 + 24 - 25)/2 = <b>3 cm</b>. (ii) √(25 - 9) = 4 ⇒ AB = (2 × 3 × 4)/5 = <b>24/5 = 4.8 cm</b>."
        },
        steps: [
          {
            badge: "Part (a): Prove OPBQ is a Square",
            html: "<div class='bb-factor-box'>∠B = 90° (given), ∠OPB = ∠OQB = 90° (Thm 10.1)<br>Adjacent sides OP = OQ = r ⇒ <b>OPBQ is a square</b><br>⇒ <b>BP = BQ = r</b></div>",
            note: "Proving OPBQ is a square (not just asserting it!) earns full step marks in CBSE marking schemes.",
            speech: "In part A, the three right angles make O P B Q a rectangle. Because adjacent radii O P and O Q are both r, it is actually a square, giving B P equals B Q equals r."
          },
          {
            badge: "Part (a): Build Hypotenuse c",
            html: "<div class='bb-factor-box'>AR = AP = <b>b − r</b> &nbsp;|&nbsp; CR = CQ = <b>a − r</b><br>c = AR + CR = (b − r) + (a − r) = a + b − 2r<br>⇒ <span class='bb-ans-pill'>r = (a + b − c) / 2 ✓</span></div>",
            note: "Test mentally on 3–4–5: (3 + 4 − 5)/2 = 1 ✓; on 6–8–10: (6 + 8 − 10)/2 = 2 ✓!",
            speech: "By Theorem 10.2, A R equals b minus r and C R equals a minus r. Adding them gives hypotenuse c equals a plus b minus 2 r. Rearrange to prove r equals a plus b minus c over 2."
          },
          {
            badge: "Part (b)(i): AA Similarity",
            html: "<div class='bb-factor-box'>In △OAM and △OPA:<br>• ∠OMA = ∠OAP = 90°<br>• ∠AOM = ∠POA (common angle)<br>⇒ <span class='bb-sub-ans'>△OAM ~ △OPA (AA Similarity)</span></div>",
            note: "Remember: OP is the perpendicular bisector of AB, giving ∠OMA = 90° and AB = 2 AM.",
            speech: "In part B, line O P bisects chord A B perpendicularly at M. Triangles O A M and O P A share angle O and both contain a right angle, so they are similar by A A similarity."
          },
          {
            badge: "Part (b)(ii)–(iii): Formula & Check",
            html: "<div class='bb-factor-box'>PA = √(d² − r²)<br>AM / PA = OA / OP ⇒ AM = [r√(d² − r²)] / d<br><b>AB = 2 AM = [2r√(d² − r²)] / d</b><br>r = 5, d = 13: AB = (2 × 5 × 12) / 13 = <span class='bb-ans-pill'>120/13 cm (≈ 9.23 cm)</span></div>",
            note: "Cross-check with area of right △OAP: r × PA = d × AM ⇒ AM = r·PA/d — exact same formula!",
            speech: "Matching corresponding sides gives A M equals r times P A divided by d, where P A is root d squared minus r squared. Double A M for the full chord A B. Substituting r equals 5 and d equals 13 gives 120 over 13 centimetres, about 9.23 centimetres."
          }
        ]
      }
    ],
    mcqs: [
      { q: "Max parallel tangents to a circle:", options: ["1", "2", "3", "Infinite"], ans: 1, exp: "At opposite ends of a diameter." },
      { q: "Tangent from Q = 24 cm, distance OQ = 25 cm. Radius =", options: ["7 cm", "12 cm", "15 cm", "24.5 cm"], ans: 0, exp: "7-24-25 triple." },
      { q: "Radius 5 cm, OQ = 12 cm. Tangent PQ =", options: ["12 cm", "13 cm", "8.5 cm", "√119 cm"], ans: 3, exp: "√(144-25) = √119." },
      { q: "If ∠POQ = 110°, then ∠PTQ =", options: ["60°", "70°", "80°", "90°"], ans: 1, exp: "180° - 110° = 70°." },
      { q: "Tangents PA, PB inclined at 80°. ∠POA =", options: ["50°", "60°", "70°", "80°"], ans: 0, exp: "(180-80)/2 = 50°." },
      { q: "Distance between parallel tangents of radius 4.5 cm:", options: ["4.5 cm", "9 cm", "13.5 cm", "18 cm"], ans: 1, exp: "Diameter = 9 cm." },
      { q: "Concentric radii 5 cm, 3 cm. Tangent chord length:", options: ["4 cm", "6 cm", "8 cm", "10 cm"], ans: 2, exp: "2×√(25-9) = 8 cm." },
      { q: "Circumscribed quad: AB=6, BC=7, CD=4. Then AD =", options: ["2 cm", "3 cm", "4 cm", "5 cm"], ans: 1, exp: "6+4-7 = 3 cm." },
      { q: "A parallelogram circumscribing a circle is a:", options: ["Square", "Rectangle", "Rhombus", "Trapezium"], ans: 2, exp: "All 4 sides become equal." },
      { q: "In △OPQ with chord PQ=8 cm, r=5 cm, tangent TP =", options: ["10/3 cm", "16/3 cm", "20/3 cm", "8 cm"], ans: 2, exp: "TP/5 = 4/3." },
      { q: "Inradius of 6-8-10 right triangle:", options: ["1 cm", "2 cm", "3 cm", "4 cm"], ans: 1, exp: "(6+8-10)/2 = 2 cm." },
      { q: "If ∠PTQ = 2x and ∠OPQ = 28°, then x =", options: ["14°", "28°", "56°", "62°"], ans: 1, exp: "∠PTQ = 2∠OPQ ⇒ x = 28°." },
      { q: "If PA = 11 cm, perimeter of △PDE (tangent at C on minor arc AB):", options: ["11 cm", "16.5 cm", "22 cm", "33 cm"], ans: 2, exp: "Always 2PA = 22 cm." },
      { q: "Direct common tangent to externally touching circles r=4, 9:", options: ["10 cm", "12 cm", "13 cm", "6 cm"], ans: 1, exp: "2√36 = 12 cm." },
      { q: "Tangents from an external point to a circle:", options: ["1", "2", "0", "Infinite"], ans: 1, exp: "Exactly 2 equal tangents." },
      { q: "Assertion (A): If PA and PB are two tangents drawn from an external point P to a circle with centre O and ∠APB = 70°, then ∠AOB = 110°. Reason (R): The angle between two tangents from an external point and the angle subtended by the line segment joining the points of contact at the centre are supplementary (sum to 180°).", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "∠AOB = 180° - 70° = 110° since ∠APB + ∠AOB = 180°. Both true and R explains A." },
      { q: "Assertion (A): A tangent drawn to a circle at a point P on it makes an angle of 90° with the radius OP, and a circle can have at most two tangents in total. Reason (R): A circle can have at most two parallel tangents at any given time.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "A circle has infinitely many tangents in total (one at every point on its circumference), so A is false; R is true." }
    ]
  }
]);
