/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 6: Triangles
   COMPLETE BANK: 48 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS + 3×5M LA)
   + 48 Same-Type Practice Questions + 17 MCQs + Quick Revision Sheet
   Strictly rationalised NCERT 2026–27: BPT, Converse of BPT, AA/SSS/SAS only.
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 6,
    id: "m10_ch6",
    unit: "Unit IV: Geometry",
    unitMarks: 15,
    title: "Triangles",
    summary: "Complete 48-question mastery bank (rationalised 2026–27): Similar vs congruent figures, Basic Proportionality Theorem (Thales) full proof, Converse of BPT, trapezium & diagonal ratios, AA/SSS/SAS similarity proofs, medians/altitudes, shadow/pole problems, and HOTS.",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Areas of Similar Triangles Theorem, Pythagoras Theorem proof & converse proof.",
    formulas: [
      { title: "Basic Proportionality Theorem (BPT)", expr: "In △ABC, if DE ∥ BC, then AD/DB = AE/EC" },
      { title: "BPT Corollaries", expr: "AD/AB = AE/AC = DE/BC (small △ADE ~ big △ABC)" },
      { title: "Converse of BPT", expr: "If AD/DB = AE/EC, then DE ∥ BC" },
      { title: "Similarity Criteria", expr: "AA (or AAA) • SSS (all 3 sides proportional) • SAS (2 sides prop. & included angle equal)" },
      { title: "Perimeter / Altitude / Median Ratio", expr: "If △ABC ~ △DEF, then P₁/P₂ = alt₁/alt₂ = med₁/med₂ = AB/DE" }
    ],
    revisionTable: [
      { topic: "Similar vs Congruent", rule: "All congruent figures are similar; NOT all similar figures are congruent" },
      { topic: "BPT (Thales)", rule: "DE ∥ BC ⇒ AD/DB = AE/EC (top theorem proof for 4–5 marks!)" },
      { topic: "Parallel-base ratio", rule: "To find DE/BC, ALWAYS compare small △ADE with BIG △ABC (AD/AB, NOT AD/DB!)" },
      { topic: "Vertex order matters", rule: "Write corresponding equal angles in the SAME order: △ABC ~ △DEF" },
      { topic: "SAS trap", rule: "The equal angle MUST lie BETWEEN the two proportional sides" },
      { topic: "Excluded (2026–27)", rule: "Do NOT use deleted Area-ratio = k² theorem or Pythagoras proof" }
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
        id: "c6_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. State the two conditions for two polygons of the same number of sides to be similar.",
        ans: "<div class='step-line'>(i) Their corresponding angles are <b>equal</b>, AND<br>(ii) Their corresponding sides are in the <b>same ratio (proportional)</b>.</div><span class='ans-box'>Equal angles &amp; proportional sides</span>",
        teacherNote: "BOTH conditions are mandatory for polygons with 4 or more sides (e.g., a square and rectangle have equal angles, yet are NOT similar!).",
        practice: { q: "Are a square and a rhombus of side 5 cm similar?", ans: "<b>No</b> (sides proportional 1:1, but angles are unequal)." },
        steps: [{ badge: "Two Rules", html: "Equal angles + proportional sides" }]
      },
      {
        id: "c6_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Fill in: All circles are ______, all squares are ______, and all ______ triangles are similar.",
        ans: "<div class='step-line'>All circles are <b>similar</b>, all squares are <b>similar</b>, and all <b>equilateral</b> triangles are similar.</div><span class='ans-box'>similar • similar • equilateral</span>",
        teacherNote: "Isosceles triangles are NOT always similar (their vertex angles can differ, e.g., 40° vs 80°).",
        practice: { q: "Are all congruent figures similar? Is the converse true?", ans: "Congruent ⇒ Similar: <b>Yes</b>; Converse: <b>No</b>." },
        steps: [{ badge: "Always Similar", html: "Circles, squares, equilateral △s" }]
      },
      {
        id: "c6_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. State the Basic Proportionality Theorem (Thales Theorem).",
        ans: "<div class='step-line'>If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the <b>same ratio</b>.</div><span class='ans-box'>DE ∥ BC ⇒ AD/DB = AE/EC</span>",
        teacherNote: "This is the #1 guaranteed theorem statement/proof in CBSE Class 10 Geometry (2026–27)!",
        practice: { q: "State the Converse of BPT.", ans: "If a line divides two sides in the same ratio, it is <b>parallel</b> to the third side." },
        steps: [{ badge: "BPT", html: "DE ∥ BC ⇒ AD/DB = AE/EC" }]
      },
      {
        id: "c6_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. In △ABC, DE ∥ BC with AD = 1.5 cm, DB = 3 cm, and AE = 1 cm. Find EC.",
        ans: "<div class='step-line'>By BPT: AD/DB = AE/EC ⇒ 1.5/3 = 1/EC ⇒ 1/2 = 1/EC ⇒ <b>EC = 2 cm</b>.</div><span class='ans-box'>EC = 2 cm</span>",
        teacherNote: "Spot mentally: DB is double AD (3 = 2 × 1.5), so EC is double AE (2 × 1 = 2 cm)!",
        practice: { q: "If AD = 2 cm, DB = 6 cm, AE = 3 cm (DE ∥ BC), find EC.", ans: "2/6 = 3/EC ⇒ <b>EC = 9 cm</b>." },
        steps: [{ badge: "BPT", html: "1.5/3 = 1/EC ⇒ <b>2 cm</b>" }]
      },
      {
        id: "c6_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. In △ABC, DE ∥ BC with AD = 2 cm, DB = 3 cm, and BC = 10 cm. Find DE.",
        ans: "<div class='step-line'>△ADE ~ △ABC (by AA).<br>AD/AB = DE/BC ⇒ 2/(2 + 3) = DE/10 ⇒ 2/5 = DE/10 ⇒ <b>DE = 4 cm</b>.</div><span class='ans-box'>DE = 4 cm</span>",
        teacherNote: "<b>#1 Board Trap!</b> Never write AD/DB = DE/BC! The full side is AB = AD + DB = 2 + 3 = <b>5 cm</b>.",
        practice: { q: "If AD = 3 cm, DB = 5 cm, BC = 16 cm (DE ∥ BC), find DE.", ans: "3/8 = DE/16 ⇒ <b>DE = 6 cm</b>." },
        steps: [{ badge: "Use Full AB", html: "AB = 5 ⇒ 2/5 = DE/10 ⇒ <b>4 cm</b>" }]
      },
      {
        id: "c6_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. List the three similarity criteria for two triangles.",
        ans: "<div class='step-line'><b>1. AA (or AAA)</b>: Two corresponding angles equal.<br><b>2. SSS</b>: All three pairs of corresponding sides proportional.<br><b>3. SAS</b>: Two pairs of sides proportional and the <b>included</b> angle equal.</div><span class='ans-box'>AA/AAA • SSS • SAS</span>",
        teacherNote: "Two equal angles automatically make the 3rd angle equal (angle sum = 180°), so AA is enough!",
        practice: { q: "Is there an 'SSA' similarity criterion?", ans: "<b>No</b> — the angle MUST be included between the two proportional sides." },
        steps: [{ badge: "Criteria", html: "AA (AAA), SSS, SAS" }]
      },
      {
        id: "c6_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. If △ABC ~ △DEF with ∠A = 47° and ∠E = 83°, find ∠C.",
        ans: "<div class='step-line'>Corresponding angles are equal: ∠B = ∠E = 83°.<br>∠C = 180° - (∠A + ∠B) = 180° - (47° + 83°) = 180° - 130° = <b>50°</b>.</div><span class='ans-box'>∠C = 50°</span>",
        teacherNote: "Match letter positions carefully: A↔D, B↔E, C↔F!",
        practice: { q: "If △PQR ~ △XYZ, ∠P = 55°, ∠Y = 65°, find ∠R.", ans: "180° - (55° + 65°) = <b>60°</b>." },
        steps: [{ badge: "Match Order", html: "∠B = ∠E = 83° ⇒ ∠C = <b>50°</b>" }]
      },
      {
        id: "c6_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. If △ABC ~ △PQR, AB = 6 cm, PQ = 9 cm, and perimeter of △ABC = 24 cm, find the perimeter of △PQR.",
        ans: "<div class='step-line'>Ratio of perimeters = ratio of corresponding sides.<br>24 / P(△PQR) = 6 / 9 = 2 / 3 ⇒ P(△PQR) = 24 × 3 / 2 = <b>36 cm</b>.</div><span class='ans-box'>36 cm</span>",
        teacherNote: "Perimeters scale linearly (same ratio k = 2/3, NOT k²!).",
        practice: { q: "Two similar triangles have sides in ratio 3 : 5. If larger perimeter is 40 cm, find smaller perimeter.", ans: "40 × 3/5 = <b>24 cm</b>." },
        steps: [{ badge: "Perimeter Ratio", html: "24/P = 6/9 ⇒ <b>36 cm</b>" }]
      },
      {
        id: "c6_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. Given AB/QR = BC/PR = CA/PQ, write the correct similarity statement.",
        ans: "<div class='step-line'>Match opposite vertices:<br>AB↔QR ⇒ C↔P; BC↔PR ⇒ A↔Q; CA↔PQ ⇒ B↔R.</div><span class='ans-box'>△ABC ~ △QRP (or △PQR ~ △CAB)</span>",
        teacherNote: "Vertex opposite AB is C, opposite QR is P — matching opposite vertices prevents order errors every time!",
        practice: { q: "If AB/DE = BC/EF = AC/DF, write the similarity.", ans: "<b>△ABC ~ △DEF</b>." },
        steps: [{ badge: "Opposite Vertex", html: "A↔Q, B↔R, C↔P ⇒ <b>△ABC ~ △QRP</b>" }]
      },
      {
        id: "c6_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. A vertical stick 4 m long casts a shadow 2.5 m long. At the same time, a tower casts a shadow 15 m long. Find the tower's height.",
        ans: "<div class='step-line'>By AA similarity (right angle &amp; same sun angle):<br>h / 4 = 15 / 2.5 = 6 ⇒ h = 4 × 6 = <b>24 m</b>.</div><span class='ans-box'>24 m</span>",
        teacherNote: "Notice the shadow jumped 6 times (2.5 × 6 = 15), so the height also jumps 6 times (4 × 6 = 24 m)!",
        practice: { q: "A 6 m pole casts a 4 m shadow when a tower casts a 28 m shadow. Find tower height.", ans: "6 × (28/4) = <b>42 m</b>." },
        steps: [{ badge: "AA Ratio", html: "h/4 = 15/2.5 = 6 ⇒ <b>24 m</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c6_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. In △PQR, E and F are points on PQ and PR with PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm, FR = 2.4 cm. State whether EF ∥ QR.",
        ans: "<div class='step-line'>PE/EQ = 3.9 / 3 = <b>1.3</b>.<br>PF/FR = 3.6 / 2.4 = 3/2 = <b>1.5</b>.</div><div class='step-line'>Since PE/EQ ≠ PF/FR, by Converse of BPT, EF is <b>NOT parallel</b> to QR.</div><span class='ans-box'>No, EF is not parallel to QR</span>",
        teacherNote: "Simplify both fractions completely to compare accurately without guessing!",
        practice: { q: "Check again when PE = 4 cm, QE = 4.5 cm, PF = 8 cm, RF = 9 cm.", ans: "4/4.5 = 8/9 and PF/RF = 8/9 ⇒ <b>Yes, EF ∥ QR</b>." },
        steps: [{ badge: "Compute Ratios", html: "1.3 ≠ 1.5" }, { badge: "Converse BPT", html: "<b>Not parallel</b>" }]
      },
      {
        id: "c6_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. In △ABC, DE ∥ BC with AD = x, DB = x - 2, AE = x + 2, and EC = x - 1. Find x.",
        ans: "<div class='step-line'>By BPT: x / (x - 2) = (x + 2) / (x - 1).</div><div class='step-line'>Cross multiply: x(x - 1) = (x + 2)(x - 2) ⇒ x² - x = x² - 4 ⇒ -x = -4 ⇒ <b>x = 4</b>.</div><span class='ans-box'>x = 4</span>",
        teacherNote: "Both x² terms cancel immediately! Check: 4/2 = 6/3 = 2 ✓.",
        practice: { q: "If AD = x, DB = x + 1, AE = x + 3, EC = x + 5 (DE ∥ BC), find x.", ans: "x(x+5) = (x+1)(x+3) ⇒ x²+5x = x²+4x+3 ⇒ <b>x = 3</b>." },
        steps: [{ badge: "Cross Multiply", html: "x² - x = x² - 4" }, { badge: "Solve", html: "<b>x = 4</b>" }]
      },
      {
        id: "c6_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. In △ABC, LM ∥ CB and LN ∥ CD (where L lies on AC, M on AB, N on AD). Prove that AM/AB = AN/AD.",
        ans: "<div class='step-line'>In △ABC, LM ∥ CB ⇒ by BPT corollary: <b>AM/AB = AL/AC</b> ... (1).</div><div class='step-line'>In △ADC, LN ∥ CD ⇒ by BPT corollary: <b>AN/AD = AL/AC</b> ... (2).</div><div class='step-line'>From (1) and (2): <b>AM/AB = AN/AD</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Spot the <b>common bridge ratio</b> (AL/AC)! Whenever two triangles share a side AC with parallel lines, link both ratios to AL/AC.",
        practice: { q: "Does AM/MB = AN/ND also follow from the same two BPT statements?", ans: "<b>Yes</b> — both equal AL/LC!" },
        steps: [{ badge: "In △ABC", html: "AM/AB = AL/AC" }, { badge: "In △ADC", html: "AN/AD = AL/AC ⇒ equal ✓" }]
      },
      {
        id: "c6_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Using BPT, prove that a line drawn through the midpoint of one side of a triangle parallel to another side bisects the third side.",
        ans: "<div class='step-line'>Let D be the midpoint of AB (so <b>AD = DB ⇒ AD/DB = 1</b>) and DE ∥ BC.</div><div class='step-line'>By BPT: AE/EC = AD/DB = 1 ⇒ <b>AE = EC</b>. Therefore E is the midpoint of AC.</div><span class='ans-box'>Hence proved: DE bisects AC</span>",
        teacherNote: "Remember Class 9's Midpoint Theorem? BPT proves it in just TWO lines!",
        practice: { q: "Use Converse of BPT to prove the line joining midpoints D and E is parallel to BC.", ans: "AD/DB = 1 = AE/EC ⇒ <b>DE ∥ BC</b>." },
        steps: [{ badge: "Midpoint", html: "AD/DB = 1" }, { badge: "BPT", html: "AE/EC = 1 ⇒ AE = EC ✓" }]
      },
      {
        id: "c6_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. In △ABC, AB = 3, BC = 4, CA = 5; in △PQR, PQ = 6, QR = 8, RP = 10. Check if they are similar and write the criterion.",
        ans: "<div class='step-line'>AB/PQ = 3/6 = 1/2; BC/QR = 4/8 = 1/2; CA/RP = 5/10 = 1/2.</div><div class='step-line'>All three corresponding side ratios are equal (1/2) ⇒ <b>△ABC ~ △PQR by SSS similarity</b>.</div><span class='ans-box'>Yes, △ABC ~ △PQR (SSS)</span>",
        teacherNote: "Always compare smallest-to-smallest, middle-to-middle, largest-to-largest!",
        practice: { q: "Check △s with sides (2, 3, 5/2) and (4, 6, 5).", ans: "All ratios = 1/2 ⇒ <b>Similar (SSS)</b>." },
        steps: [{ badge: "Ratios", html: "3/6 = 4/8 = 5/10 = 1/2" }, { badge: "Criterion", html: "<b>SSS similarity</b>" }]
      },
      {
        id: "c6_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. In △ABC, points D and E lie on AB and AC such that ∠ADE = ∠B. If AD = 4 cm, DB = 2 cm, and BC = 9 cm, find DE.",
        ans: "<div class='step-line'>In △ADE and △ABC: ∠A = ∠A (common) and ∠ADE = ∠B (given) ⇒ <b>△ADE ~ △ABC (AA)</b>.</div><div class='step-line'>AD/AB = DE/BC ⇒ 4 / (4 + 2) = DE / 9 ⇒ 4/6 = DE/9 ⇒ <b>DE = 6 cm</b>.</div><span class='ans-box'>DE = 6 cm</span>",
        teacherNote: "Notice the question didn't even say DE ∥ BC explicitly — ∠ADE = ∠B proves similarity by AA directly!",
        practice: { q: "If ∠AED = ∠C, AE = 3 cm, EC = 5 cm, BC = 12 cm, find DE.", ans: "3/8 = DE/12 ⇒ <b>DE = 4.5 cm</b>." },
        steps: [{ badge: "AA Similarity", html: "∠A common, ∠ADE = ∠B" }, { badge: "Ratio", html: "4/6 = DE/9 ⇒ <b>6 cm</b>" }]
      },
      {
        id: "c6_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. In △ODC and △OBA (with diagonals intersecting at O), if △ODC ~ △OBA, ∠BOC = 125° and ∠CDO = 70°, find ∠DOC, ∠DCO, and ∠OAB.",
        ans: "<div class='step-line'>Linear pair: <b>∠DOC</b> = 180° - 125° = <b>55°</b>.</div><div class='step-line'>Angle sum in △ODC: <b>∠DCO</b> = 180° - (70° + 55°) = <b>55°</b>.</div><div class='step-line'>Since △ODC ~ △OBA, corresponding angles match: <b>∠OAB = ∠OCD = 55°</b>.</div><span class='ans-box'>∠DOC = 55°, ∠DCO = 55°, ∠OAB = 55°</span>",
        teacherNote: "Classic NCERT Ex 6.3 Q2! All three answers turn out to be 55° — verify letter order O-D-C ↔ O-B-A ⇒ ∠C = ∠A!",
        practice: { q: "If ∠BOC = 115° and ∠CDO = 65°, find ∠DOC, ∠DCO, and ∠OAB.", ans: "∠DOC = 65°, ∠DCO = 50°, <b>∠OAB = 50°</b>." },
        steps: [{ badge: "Linear Pair", html: "∠DOC = 55°" }, { badge: "Angle Sum + ~", html: "∠DCO = ∠OAB = <b>55°</b>" }]
      },
      {
        id: "c6_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. In a triangle, DE ∥ OQ and DF ∥ OR (where D lies on PO, E on PQ, F on PR). Show that EF ∥ QR.",
        ans: "<div class='step-line'>In △POQ, DE ∥ OQ ⇒ by BPT: <b>PD/DO = PE/EQ</b> ... (1).<br>In △POR, DF ∥ OR ⇒ by BPT: <b>PD/DO = PF/FR</b> ... (2).</div><div class='step-line'>Equating (1) &amp; (2): PE/EQ = PF/FR ⇒ by Converse of BPT in △PQR, <b>EF ∥ QR</b>.</div><span class='ans-box'>Hence proved: EF ∥ QR</span>",
        teacherNote: "Standard NCERT Ex 6.2 Q5 — link both BPT equations through the central segment PD/DO!",
        practice: { q: "Which theorem finishes the proof once PE/EQ = PF/FR?", ans: "<b>Converse of Basic Proportionality Theorem</b>." },
        steps: [{ badge: "Two BPTs", html: "PE/EQ = PD/DO = PF/FR" }, { badge: "Converse BPT", html: "<b>EF ∥ QR ✓</b>" }]
      },
      {
        id: "c6_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. Two triangles △PQR and △MNL have PQ = 2.5 cm, QR = 5 cm, ∠Q = 70°; MN = 5 cm, NL = 10 cm, ∠N = 70°. Are they similar? State the reason.",
        ans: "<div class='step-line'>PQ/MN = 2.5/5 = <b>1/2</b>; QR/NL = 5/10 = <b>1/2</b>.<br>Included angles: ∠Q = ∠N = <b>70°</b>.</div><div class='step-line'>Yes, <b>△PQR ~ △MNL by SAS similarity</b>.</div><span class='ans-box'>Yes, △PQR ~ △MNL (SAS)</span>",
        teacherNote: "Check carefully: ∠Q lies between PQ & QR, and ∠N lies between MN & NL — YES, included!",
        practice: { q: "If ∠P = 70° instead of ∠Q = 70°, would SAS still apply?", ans: "<b>No</b> (angle would not be included between PQ and QR)." },
        steps: [{ badge: "Side Ratios", html: "1/2 = 1/2" }, { badge: "Included Angle", html: "∠Q = ∠N = 70° ⇒ <b>SAS</b>" }]
      },
      {
        id: "c6_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. In △ABC, AB = 12 cm, AC = 15 cm, and DE ∥ BC with AD = 4 cm. Find AE and EC.",
        ans: "<div class='step-line'>By BPT corollary: AD/AB = AE/AC ⇒ 4/12 = AE/15 ⇒ 1/3 = AE/15 ⇒ <b>AE = 5 cm</b>.</div><div class='step-line'>EC = AC - AE = 15 - 5 = <b>10 cm</b>.</div><span class='ans-box'>AE = 5 cm, EC = 10 cm</span>",
        teacherNote: "Check: AD/DB = 4/8 = 1/2 and AE/EC = 5/10 = 1/2 ✓!",
        practice: { q: "Find BD if AB = 12 cm and AD = 4 cm.", ans: "12 - 4 = <b>8 cm</b>." },
        steps: [{ badge: "Find AE", html: "1/3 = AE/15 ⇒ 5 cm" }, { badge: "Find EC", html: "15 - 5 = <b>10 cm</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c6_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. ABCD is a trapezium with AB ∥ DC and diagonals AC, BD intersecting at O. Prove that AO/BO = CO/DO.",
        ans: "<div class='step-line'>In △OAB and △OCD:<br>∠OAB = ∠OCD (alternate interior angles, AB ∥ DC)<br>∠OBA = ∠ODC (alternate interior angles, AB ∥ DC)</div><div class='step-line'>⇒ <b>△OAB ~ △OCD (AA)</b>.<br>Corresponding sides: AO/CO = BO/DO ⇒ cross-swap: <b>AO/BO = CO/DO</b>.</div><span class='ans-box'>Hence proved: AO/BO = CO/DO</span>",
        teacherNote: "NCERT Ex 6.3 Q3 — way shorter using AA similarity than drawing a construction line for BPT!",
        practice: { q: "In trapezium ABCD (AB ∥ DC), if OA = 3x - 19, OC = x - 5, OB = x - 3, OD = 3, find x.", ans: "(3x-19)(3) = (x-5)(x-3) ⇒ x² - 17x + 72 = 0 ⇒ <b>x = 8 or 9</b>." },
        steps: [{ badge: "AA Similarity", html: "△OAB ~ △OCD (alt. angles)" }, { badge: "Swap Ratio", html: "AO/BO = CO/DO ✓" }]
      },
      {
        id: "c6_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. The diagonals of a quadrilateral ABCD intersect at O such that AO/BO = CO/DO. Show that ABCD is a trapezium.",
        ans: "<div class='step-line'><b>Construction:</b> Draw OE ∥ AB meeting AD at E.</div><div class='step-line'>In △ABD, OE ∥ AB ⇒ <b>DE/EA = DO/OB</b> ... (1) [by BPT].<br>Given AO/BO = CO/DO ⇒ swap: <b>AO/OC = BO/OD ⇒ CO/OA = DO/OB</b> ... (2).</div><div class='step-line'>From (1) &amp; (2): DE/EA = CO/OA ⇒ in △ADC, by Converse of BPT, <b>OE ∥ DC</b>.<br>Since OE ∥ AB and OE ∥ DC, <b>AB ∥ DC</b> ⇒ ABCD is a trapezium.</div><span class='ans-box'>Hence proved: ABCD is a trapezium</span>",
        teacherNote: "Notice the clean chain: BPT in △ABD → given ratio → Converse of BPT in △ADC → AB ∥ DC!",
        practice: { q: "Which construction line starts the proof?", ans: "Draw <b>OE ∥ AB</b> through O meeting AD at E." },
        steps: [{ badge: "BPT △ABD", html: "DE/EA = DO/OB" }, { badge: "Converse △ADC", html: "OE ∥ DC ⇒ AB ∥ DC ✓" }]
      },
      {
        id: "c6_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. D is a point on side BC of △ABC such that ∠ADC = ∠BAC. Show that CA² = CB · CD.",
        ans: "<div class='step-line'>In △ABC and △DAC:<br>∠BAC = ∠ADC (given)<br>∠C = ∠C (common angle)</div><div class='step-line'>⇒ <b>△ABC ~ △DAC (AA)</b>.<br>Corresponding sides: CB / CA = CA / CD ⇒ cross multiply: <b>CA² = CB · CD</b>.</div><span class='ans-box'>Hence proved: CA² = CB · CD</span>",
        teacherNote: "<b>Exam Trick:</b> Whenever you see <b>CA² = CB · CD</b>, reverse it into CB/CA = CA/CD to spot the two triangles instantly (△ABC and △DAC)!",
        practice: { q: "If CB = 9 cm and CD = 4 cm, find CA.", ans: "CA² = 36 ⇒ <b>CA = 6 cm</b>." },
        steps: [{ badge: "AA Similarity", html: "△ABC ~ △DAC" }, { badge: "Cross Multiply", html: "<b>CA² = CB · CD ✓</b>" }]
      },
      {
        id: "c6_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. E is a point on side AD produced of a parallelogram ABCD and BE intersects CD at F. Show that △ABE ~ △CFB.",
        ans: "<div class='step-line'>In △ABE and △CFB:<br>1. <b>∠A = ∠C</b> (opposite angles of parallelogram ABCD are equal).<br>2. <b>∠AEB = ∠CBF</b> (alternate interior angles, since AE ∥ BC and BE is transversal).</div><div class='step-line'>By <b>AA similarity</b>: <b>△ABE ~ △CFB</b>.</div><span class='ans-box'>Hence proved: △ABE ~ △CFB</span>",
        teacherNote: "Two-line proof once you spot AE ∥ BC (because E lies on AD produced)!",
        practice: { q: "Write the corresponding side ratio from △ABE ~ △CFB.", ans: "<b>AB/CF = BE/FB = AE/CB</b>." },
        steps: [{ badge: "Opp. Angles", html: "∠A = ∠C" }, { badge: "Alt. Angles", html: "∠AEB = ∠CBF ⇒ <b>AA ✓</b>" }]
      },
      {
        id: "c6_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. In △ABC and △AMP, right-angled at B and M respectively (with M on AB and P on AC produced, sharing ∠A), prove that (i) △ABC ~ △AMP and (ii) CA/PA = BC/MP.",
        ans: "<div class='step-line'><b>(i)</b> In △ABC and △AMP:<br>∠ABC = ∠AMP = 90° (both right-angled)<br>∠A = ∠A (common angle)<br>⇒ <b>△ABC ~ △AMP (AA)</b>.</div><div class='step-line'><b>(ii)</b> By corresponding sides of similar triangles: <b>CA/PA = BC/MP</b>.</div><span class='ans-box'>Hence proved (i) &amp; (ii)</span>",
        teacherNote: "Right angle + common angle = instant AA similarity! Match hypotenuse-to-hypotenuse (CA↔PA) and opposite-to-opposite (BC↔MP).",
        practice: { q: "If CA = 10, PA = 15, BC = 6, find MP.", ans: "10/15 = 6/MP ⇒ <b>MP = 9</b>." },
        steps: [{ badge: "AA", html: "90° + common ∠A" }, { badge: "Ratio", html: "CA/PA = BC/MP ✓" }]
      },
      {
        id: "c6_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. If △ABC ~ △PQR, and AD, PM are their corresponding medians, prove that AB/PQ = AD/PM.",
        ans: "<div class='step-line'>Since △ABC ~ △PQR: ∠B = ∠Q and AB/PQ = BC/QR.</div><div class='step-line'>Since D, M are midpoints: BC = 2BD and QR = 2QM ⇒ AB/PQ = (2BD)/(2QM) = <b>BD/QM</b>.</div><div class='step-line'>In △ABD and △PQM: AB/PQ = BD/QM and included ∠B = ∠Q ⇒ <b>△ABD ~ △PQM (SAS)</b>.<br>Hence <b>AB/PQ = AD/PM</b>.</div><span class='ans-box'>Hence proved: AB/PQ = AD/PM</span>",
        teacherNote: "Classic NCERT Ex 6.3 Q16 — replace BC/QR with (2BD)/(2QM), cancel 2, and apply SAS!",
        practice: { q: "If two similar triangles have sides in ratio 4 : 7, what is the ratio of their corresponding medians?", ans: "<b>4 : 7</b>." },
        steps: [{ badge: "Half Sides", html: "BC/QR = BD/QM" }, { badge: "SAS", html: "△ABD ~ △PQM ⇒ AD/PM = AB/PQ ✓" }]
      },
      {
        id: "c6_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. A girl of height 90 cm walks away from the base of a lamp-post at 1.2 m/s. If the lamp is 3.6 m above the ground, find the length of her shadow after 4 seconds.",
        ans: "<div class='step-line'>Convert height to metres: 90 cm = <b>0.9 m</b>.<br>Distance walked in 4 s: AB = 1.2 × 4 = <b>4.8 m</b>. Let shadow length = x m.</div><div class='step-line'>Big △ABE (lamp) ~ Small △CDE (girl) by AA (90° &amp; common tip angle).<br>3.6 / 0.9 = (4.8 + x) / x ⇒ 4 = (4.8 + x) / x ⇒ 4x = 4.8 + x ⇒ 3x = 4.8 ⇒ <b>x = 1.6 m</b>.</div><span class='ans-box'>1.6 m</span>",
        teacherNote: "<b>#1 Unit Trap:</b> convert 90 cm to <b>0.9 m</b> FIRST! Mixing cm and m ruins the ratio.",
        practice: { q: "Find her shadow length after 6 seconds instead.", ans: "AB = 7.2 ⇒ 3x = 7.2 ⇒ <b>2.4 m</b>." },
        steps: [{ badge: "Same Units", html: "0.9 m; distance = 4.8 m" }, { badge: "AA Ratio", html: "4 = (4.8+x)/x ⇒ <b>1.6 m</b>" }]
      },
      {
        id: "c6_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. Altitudes AD and CE of △ABC intersect at P. Show that (i) △AEP ~ △CDP and (ii) △ABD ~ △CBE.",
        ans: "<div class='step-line'><b>(i)</b> In △AEP and △CDP: ∠AEP = ∠CDP = 90° (altitudes) and ∠APE = ∠CPD (vertically opposite).<br>⇒ <b>△AEP ~ △CDP (AA)</b>.</div><div class='step-line'><b>(ii)</b> In △ABD and △CBE: ∠ADB = ∠CEB = 90° and ∠B = ∠B (common).<br>⇒ <b>△ABD ~ △CBE (AA)</b>.</div><span class='ans-box'>Both proved by AA similarity</span>",
        teacherNote: "NCERT Ex 6.3 Q7 — just look for 90° angles + either vertically opposite or common angle!",
        practice: { q: "In the same figure, show △AEP ~ △ADB.", ans: "∠AEP = ∠ADB = 90° and ∠A common ⇒ <b>AA ✓</b>." },
        steps: [{ badge: "Part (i)", html: "90° + VOA ⇒ △AEP ~ △CDP" }, { badge: "Part (ii)", html: "90° + ∠B ⇒ △ABD ~ △CBE" }]
      },
      {
        id: "c6_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. S and T are points on sides PR and QR of △PQR such that ∠P = ∠RTS. Show that △RPQ ~ △RTS.",
        ans: "<div class='step-line'>In △RPQ and △RTS:<br>1. <b>∠RPQ = ∠RTS</b> (given: ∠P = ∠RTS).<br>2. <b>∠R = ∠R</b> (common angle).</div><div class='step-line'>By <b>AA similarity</b>: <b>△RPQ ~ △RTS</b>.</div><span class='ans-box'>Hence proved: △RPQ ~ △RTS</span>",
        teacherNote: "Don't flip the triangle visually — just list the given equal angle and the shared vertex angle ∠R!",
        practice: { q: "If RT = 6, RP = 10, TS = 4.5, find PQ.", ans: "6/10 = 4.5/PQ ⇒ <b>PQ = 7.5</b>." },
        steps: [{ badge: "Two Angles", html: "∠P = ∠RTS, ∠R common" }, { badge: "AA", html: "<b>△RPQ ~ △RTS ✓</b>" }]
      },
      {
        id: "c6_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. In △PQR, QR/QS = QT/PR and ∠1 = ∠2 (where ∠1 = ∠PQR, ∠2 = ∠PRQ, S on QR, T on QP produced). Show that △PQS ~ △TQR.",
        ans: "<div class='step-line'>In △PQR, since ∠1 = ∠2, sides opposite equal angles are equal ⇒ <b>PR = PQ</b>.</div><div class='step-line'>Replace PR by PQ in the given ratio: QR/QS = QT/PQ, i.e., <b>QS/QR = PQ/QT</b>.</div><div class='step-line'>Also ∠Q = ∠Q (∠1) is the <b>included angle</b> in both triangles ⇒ <b>△PQS ~ △TQR (SAS)</b>.</div><span class='ans-box'>Hence proved: △PQS ~ △TQR</span>",
        teacherNote: "Classic NCERT Ex 6.3 Q4 — substituting PR = PQ turns the given ratio straight into SAS!",
        practice: { q: "Why is PR = PQ true in △PQR?", ans: "Sides opposite equal angles (∠1 = ∠2) are equal." },
        steps: [{ badge: "Isosceles", html: "∠1 = ∠2 ⇒ PR = PQ" }, { badge: "SAS", html: "QR/QS = QT/PQ, ∠Q common ✓" }]
      },

      /* ==================== PART D – 4 MARK PROOFS & CASE STUDY (10) ==================== */
      {
        id: "c6_q31", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Theorem Proof)", level: "both",
        q: "Q31. <b>State and prove the Basic Proportionality Theorem (Thales Theorem).</b>",
        ans: "<div class='step-line'><b>Statement:</b> If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.</div><div class='step-line'><b>Given:</b> △ABC with DE ∥ BC intersecting AB at D, AC at E. <b>To prove:</b> AD/DB = AE/EC.<br><b>Construction:</b> Join BE, CD; draw DM ⊥ AC and EN ⊥ AB.</div><div class='step-line'><b>Proof:</b><br>ar(△ADE)/ar(△BDE) = (½·AD·EN)/(½·DB·EN) = <b>AD/DB</b> ... (1)<br>ar(△ADE)/ar(△DEC) = (½·AE·DM)/(½·EC·DM) = <b>AE/EC</b> ... (2)<br>△BDE and △DEC lie on the same base DE and between the same parallels DE ∥ BC ⇒ <b>ar(△BDE) = ar(△DEC)</b> ... (3).<br>From (1), (2), (3): <b>AD/DB = AE/EC</b>.</div><span class='ans-box'>Hence proved: AD/DB = AE/EC</span>",
        teacherNote: "<b>#1 MOST IMPORTANT 4/5-MARK PROOF IN CBSE 2026–27!</b> Write all 5 headings neatly: Statement, Given, To Prove, Construction, Proof.",
        practice: { q: "Why are ar(△BDE) and ar(△DEC) equal?", ans: "They stand on the <b>same base DE</b> between the <b>same parallels DE ∥ BC</b>." },
        steps: [{ badge: "Two Ratios", html: "AD/DB and AE/EC via altitudes" }, { badge: "Equal Areas", html: "ar(△BDE)=ar(△DEC) ⇒ <b>BPT ✓</b>" }]
      },
      {
        id: "c6_q32", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q32. Prove that if a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side (<b>Converse of BPT</b>).",
        ans: "<div class='step-line'><b>Given:</b> △ABC, line DE with AD/DB = AE/EC. <b>To prove:</b> DE ∥ BC.</div><div class='step-line'><b>Proof (contradiction):</b> Assume DE is NOT parallel to BC. Draw DE' ∥ BC meeting AC at E'.<br>By BPT: AD/DB = AE'/E'C. Given: AD/DB = AE/EC.<br>Therefore AE'/E'C = AE/EC. Add 1 to both sides:<br>(AE' + E'C)/E'C = (AE + EC)/EC ⇒ <b>AC/E'C = AC/EC ⇒ E'C = EC</b>.</div><div class='step-line'>Thus E' and E coincide! Hence <b>DE ∥ BC</b>.</div><span class='ans-box'>Hence proved: DE ∥ BC</span>",
        teacherNote: "Adding 1 to both sides collapses both numerators into the SAME full side AC — super clean!",
        practice: { q: "What contradiction proves E' coincides with E?", ans: "Both lie on segment AC with <b>E'C = EC</b>." },
        steps: [{ badge: "Assume DE' ∥ BC", html: "AE'/E'C = AE/EC" }, { badge: "Add 1", html: "E'C = EC ⇒ E' = E ✓" }]
      },
      {
        id: "c6_q33", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "standard",
        q: "Q33. Sides AB and BC and median AD of △ABC are respectively proportional to sides PQ and QR and median PM of △PQR. Show that △ABC ~ △PQR.",
        ans: "<div class='step-line'>Given: AB/PQ = BC/QR = AD/PM. Since D, M are midpoints, BC/QR = (2BD)/(2QM) = <b>BD/QM</b>.</div><div class='step-line'>So in △ABD and △PQM: AB/PQ = BD/QM = AD/PM ⇒ <b>△ABD ~ △PQM (SSS)</b>.<br>Therefore corresponding angles match: <b>∠B = ∠Q</b>.</div><div class='step-line'>Now in △ABC and △PQR: AB/PQ = BC/QR and included ∠B = ∠Q ⇒ <b>△ABC ~ △PQR (SAS)</b>.</div><span class='ans-box'>Hence proved: △ABC ~ △PQR</span>",
        teacherNote: "NCERT Ex 6.3 Q12 (very frequent!): first prove small △s similar by <b>SSS</b> to unlock ∠B = ∠Q, then big △s by <b>SAS</b>!",
        practice: { q: "List the two similarity criteria used in order.", ans: "First <b>SSS</b>, then <b>SAS</b>." },
        steps: [{ badge: "Small △s (SSS)", html: "△ABD ~ △PQM ⇒ ∠B = ∠Q" }, { badge: "Big △s (SAS)", html: "△ABC ~ △PQR ✓" }]
      },
      {
        id: "c6_q34", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "standard",
        q: "Q34. Sides AB and AC and median AD of △ABC are respectively proportional to sides PQ and PR and median PM of △PQR. Show that △ABC ~ △PQR.",
        ans: "<div class='step-line'><b>Construction:</b> Extend AD to E so DE = AD (join CE); extend PM to N so MN = PM (join RN).</div><div class='step-line'>ABEC and PQNR are parallelograms (diagonals bisect each other) ⇒ <b>CE = AB, RN = PQ</b>, and AE = 2AD, PN = 2PM.</div><div class='step-line'>Now AC/PR = AB/PQ = CE/RN = 2AD/2PM = AE/PN ⇒ <b>△ACE ~ △PRN (SSS)</b> ⇒ <b>∠CAD = ∠RPM</b>.<br>Similarly ∠BAD = ∠QPM ⇒ add them: <b>∠A = ∠P</b>.</div><div class='step-line'>With AB/PQ = AC/PR and included ∠A = ∠P: <b>△ABC ~ △PQR (SAS)</b>.</div><span class='ans-box'>Hence proved: △ABC ~ △PQR</span>",
        teacherNote: "NCERT Ex 6.3 Q14 — tougher cousin of Q33! Doubling the medians builds parallelograms so all three sides enter △ACE and △PRN.",
        practice: { q: "Why is ABEC a parallelogram?", ans: "Its diagonals BC and AE <b>bisect each other</b> at D." },
        steps: [{ badge: "Extend Medians", html: "CE = AB, RN = PQ" }, { badge: "SSS then SAS", html: "∠A = ∠P ⇒ △ABC ~ △PQR ✓" }]
      },
      {
        id: "c6_q35", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q35. CD and GH are respectively the bisectors of ∠ACB and ∠EGF (D on AB, H on FE). If △ABC ~ △FEG, show that:<br>(i) CD/GH = AC/FG &nbsp; (ii) △DCB ~ △HGE &nbsp; (iii) △DCA ~ △HGF.",
        ans: "<div class='step-line'>Since △ABC ~ △FEG: ∠A = ∠F, ∠B = ∠E, and ∠C = ∠G ⇒ half-angles are equal: <b>∠ACD = ∠FGH</b> and <b>∠DCB = ∠HGE</b>.</div><div class='step-line'><b>(iii)</b> In △DCA and △HGF: ∠A = ∠F and ∠ACD = ∠FGH ⇒ <b>△DCA ~ △HGF (AA)</b>.</div><div class='step-line'><b>(i)</b> From (iii), corresponding sides give <b>CD/GH = AC/FG</b>.</div><div class='step-line'><b>(ii)</b> In △DCB and △HGE: ∠B = ∠E and ∠DCB = ∠HGE ⇒ <b>△DCB ~ △HGE (AA)</b>.</div><span class='ans-box'>All three parts proved</span>",
        teacherNote: "Proving part (iii) first unlocks part (i) in ONE line — smart exam sequencing!",
        practice: { q: "Write the corresponding ratio from part (ii).", ans: "<b>CD/GH = BC/EG = BD/EH</b>." },
        steps: [{ badge: "Halve Angles", html: "∠ACD = ∠FGH, ∠DCB = ∠HGE" }, { badge: "AA Twice", html: "(iii) ⇒ (i) and (ii) ✓" }]
      },
      {
        id: "c6_q36", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q36. In a right-angled △ABC (∠B = 90°), draw BD ⊥ AC. Show that:<br>(i) △ADB ~ △ABC &nbsp; (ii) △BDC ~ △ABC &nbsp; (iii) BD² = AD · CD.",
        ans: "<div class='step-line'><b>(i)</b> ∠ADB = ∠ABC = 90°, ∠A common ⇒ <b>△ADB ~ △ABC (AA)</b>.</div><div class='step-line'><b>(ii)</b> ∠BDC = ∠ABC = 90°, ∠C common ⇒ <b>△BDC ~ △ABC (AA)</b>.</div><div class='step-line'><b>(iii)</b> From (i) &amp; (ii), △ADB ~ △BDC ⇒ AD/BD = BD/CD ⇒ <b>BD² = AD · CD</b>.</div><span class='ans-box'>All three proved: BD² = AD · CD</span>",
        teacherNote: "Useful numerical rule (without needing deleted Pythagoras proof!): altitude to hypotenuse satisfies <b>BD² = AD · CD</b>!",
        practice: { q: "If AD = 4 cm and CD = 9 cm, find altitude BD.", ans: "BD² = 36 ⇒ <b>BD = 6 cm</b>." },
        steps: [{ badge: "Both ~ △ABC", html: "△ADB ~ △BDC" }, { badge: "Ratio", html: "<b>BD² = AD · CD ✓</b>" }]
      },
      {
        id: "c6_q37", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q37. A student measures the height of a school flagpole using a 1.5 m mirror placed on flat ground. Standing 2 m behind the mirror (eye level 1.6 m), she sees the top of the flagpole in the mirror, which is 10 m from the flagpole.<br>(i) Which similarity criterion links the two triangles?<br>(ii) Find the height of the flagpole.<br>(iii) If the mirror is moved so the distance to the pole is 15 m (eye 1.6 m, pole height same), how far must she stand from the mirror?",
        ans: "<div class='step-line'><b>(i)</b> Both stand perpendicular (90°) and angle of incidence = angle of reflection ⇒ <b>AA similarity</b>.</div><div class='step-line'><b>(ii)</b> h / 1.6 = 10 / 2 = 5 ⇒ h = 1.6 × 5 = <b>8 m</b>.</div><div class='step-line'><b>(iii)</b> 8 / 1.6 = 15 / d ⇒ 5 = 15 / d ⇒ <b>d = 3 m</b>.</div><span class='ans-box'>(i) AA • (ii) 8 m • (iii) 3 m</span>",
        teacherNote: "Real-life Physics + Maths! Law of reflection gives equal base angles with the ground, making the two right triangles similar.",
        practice: { q: "If the student's eye level were 1.2 m (pole 8 m, distance 10 m), how far from mirror?", ans: "1.2/8 = d/10 ⇒ <b>d = 1.5 m</b>." },
        steps: [{ badge: "Reflection + 90°", html: "AA similarity" }, { badge: "Proportions", html: "h = <b>8 m</b>; d = <b>3 m</b>" }]
      },
      {
        id: "c6_q38", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q38. Two vertical poles of heights 6 m and 11 m stand on a plane ground. A string runs from the top of the 6 m pole to the base of the 11 m pole, and another from the top of the 11 m pole to the base of the 6 m pole. Find the height h of their point of intersection above the ground.",
        ans: "<div class='step-line'>Let bases be separated by distance d, and intersection foot split d into x and y (x + y = d).</div><div class='step-line'>By AA similarity: <b>h/6 = y/d</b> and <b>h/11 = x/d</b>.<br>Add both equations: h(1/6 + 1/11) = (x + y)/d = d/d = <b>1</b>.</div><div class='step-line'>h(17/66) = 1 ⇒ <b>h = 66/17 ≈ 3.88 m</b>.</div><span class='ans-box'>h = 66/17 m (≈ 3.88 m)</span>",
        teacherNote: "Magic result: <b>1/h = 1/a + 1/b</b> — completely independent of the distance between the two poles!",
        practice: { q: "For poles of heights 4 m and 12 m, find the crossing height h.", ans: "1/h = 1/4 + 1/12 = 1/3 ⇒ <b>h = 3 m</b>!" },
        steps: [{ badge: "Add Ratios", html: "h(1/6 + 1/11) = 1" }, { badge: "Solve h", html: "<b>66/17 m</b>" }]
      },
      {
        id: "c6_q39", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Proof)", level: "standard",
        q: "Q39. In trapezium ABCD (AB ∥ DC), a line EF is drawn parallel to AB meeting AD at E and BC at F. Show that AE/ED = BF/FC.",
        ans: "<div class='step-line'>Join diagonal AC intersecting EF at G. Since EF ∥ AB and AB ∥ DC, we have <b>EG ∥ DC</b> and <b>GF ∥ AB</b>.</div><div class='step-line'>In △ADC, EG ∥ DC ⇒ by BPT: <b>AE/ED = AG/GC</b> ... (1).<br>In △CAB, GF ∥ AB ⇒ by BPT: <b>BF/FC = AG/GC</b> ... (2).</div><div class='step-line'>From (1) &amp; (2): <b>AE/ED = BF/FC</b>.</div><span class='ans-box'>Hence proved: AE/ED = BF/FC</span>",
        teacherNote: "Classic NCERT Example 2! Diagonal AC splits the trapezium into two triangles that share the bridge ratio AG/GC.",
        practice: { q: "If AE = 3 cm, ED = 5 cm, and BF = 6 cm, find FC.", ans: "3/5 = 6/FC ⇒ <b>FC = 10 cm</b>." },
        steps: [{ badge: "Join AC", html: "AE/ED = AG/GC = BF/FC" }, { badge: "Conclude", html: "<b>AE/ED = BF/FC ✓</b>" }]
      },
      {
        id: "c6_q40", part: "PART D – 4 MARK PROOFS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q40. In △ABC, ∠A = 90° and AD ⊥ BC. Find (i) a pair of similar triangles involving AD, (ii) if BD = 8 cm and CD = 2 cm, find AD, and (iii) check if AB/AC = BD/AD.",
        ans: "<div class='step-line'><b>(i)</b> <b>△ABD ~ △CAD</b> (∠ADB = ∠CDA = 90°, ∠BAD = 90° - ∠B = ∠C).</div><div class='step-line'><b>(ii)</b> AD/CD = BD/AD ⇒ AD² = BD × CD = 8 × 2 = 16 ⇒ <b>AD = 4 cm</b>.</div><div class='step-line'><b>(iii)</b> From △ABD ~ △CAD, corresponding sides give AB/CA = BD/AD ⇒ <b>Yes, AB/AC = BD/AD</b> (also check: 8/4 = 2 = AB/AC).</div><span class='ans-box'>△ABD ~ △CAD • AD = 4 cm • Yes</span>",
        teacherNote: "In any right triangle, the altitude to the hypotenuse splits it into TWO similar right triangles — both similar to the original!",
        practice: { q: "If BD = 9 cm and CD = 16 cm, find AD.", ans: "AD² = 144 ⇒ <b>AD = 12 cm</b>." },
        steps: [{ badge: "Similarity", html: "△ABD ~ △CAD" }, { badge: "AD² = BD·CD", html: "√16 = <b>4 cm</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c6_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. In a figure, PA, QB, and RC are each perpendicular to AC, with lengths x, z, and y respectively (Q lies between P and R, B on AC). Prove that 1/x + 1/y = 1/z.",
        ans: "<div class='step-line'>QB ∥ PA ⇒ △CBQ ~ △CAP (AA) ⇒ <b>z/x = BC/AC</b> ... (1).<br>QB ∥ RC ⇒ △ABQ ~ △ACR (AA) ⇒ <b>z/y = AB/AC</b> ... (2).</div><div class='step-line'>Add (1) and (2): z/x + z/y = (BC + AB)/AC = AC/AC = <b>1</b>.<br>Divide both sides by z: <b>1/x + 1/y = 1/z</b>.</div><span class='ans-box'>Hence proved: 1/x + 1/y = 1/z</span>",
        teacherNote: "Same gorgeous harmonic-mean proof as the two crossing poles (Q38)! Adding BC/AC + AB/AC = 1 finishes it cleanly.",
        practice: { q: "If x = 6 cm and y = 12 cm, find z.", ans: "1/z = 1/6 + 1/12 = 1/4 ⇒ <b>z = 4 cm</b>." },
        steps: [{ badge: "Add Ratios", html: "z/x + z/y = (BC+AB)/AC = 1" }, { badge: "Divide z", html: "<b>1/x + 1/y = 1/z ✓</b>" }]
      },
      {
        id: "c6_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. ABCD is a parallelogram; P is the midpoint of side DC and line BP meets diagonal AC at Q and AD produced at R. Prove that CQ : QA = 1 : 2 (and BP = PR).",
        ans: "<div class='step-line'>Since DC ∥ AB (PC ∥ AB), in △CQP and △AQB:<br>∠PCQ = ∠QAB (alt. angles), ∠CQP = ∠AQB (VOA) ⇒ <b>△CQP ~ △AQB (AA)</b>.</div><div class='step-line'>So CQ/QA = CP/AB. Since P is the midpoint of DC and DC = AB, CP = ½AB.<br>Hence <b>CQ/QA = 1/2 (CQ : QA = 1 : 2)</b>.</div><div class='step-line'>Also in △BCP and △RDP: ∠BCP = ∠RDP (alt. angles, BC ∥ AR), CP = DP (midpoint), ∠BPC = ∠RPD (VOA) ⇒ △BCP ≅ △RDP (ASA) ⇒ <b>BP = PR</b>.</div><span class='ans-box'>CQ : QA = 1 : 2 &amp; BP = PR</span>",
        teacherNote: "Always exploit PC = ½DC = ½AB in parallelogram midpoint problems!",
        practice: { q: "If diagonal AC = 18 cm, find CQ and QA.", ans: "1:2 split ⇒ <b>CQ = 6 cm, QA = 12 cm</b>." },
        steps: [{ badge: "AA Similarity", html: "△CQP ~ △AQB" }, { badge: "Midpoint", html: "CP/AB = 1/2 ⇒ <b>1 : 2 ✓</b>" }]
      },
      {
        id: "c6_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. Prove the internal angle bisector property using BPT: If AD bisects ∠A in △ABC meeting BC at D, then BD/DC = AB/AC.",
        ans: "<div class='step-line'><b>Construction:</b> Draw CE ∥ DA meeting BA produced at E.</div><div class='step-line'>In △BCE, DA ∥ CE ⇒ by BPT: <b>BD/DC = BA/AE</b> ... (1).<br>Angles: ∠BAD = ∠AEC (corr.) and ∠CAD = ∠ACE (alt.). Since ∠BAD = ∠CAD, <b>∠AEC = ∠ACE ⇒ AE = AC</b>.</div><div class='step-line'>Substitute AE = AC in (1): <b>BD/DC = AB/AC</b>.</div><span class='ans-box'>Hence proved: BD/DC = AB/AC</span>",
        teacherNote: "Classic HOTS application of BPT! Drawing CE ∥ DA turns △ACE isosceles instantly.",
        practice: { q: "In △ABC, AD bisects ∠A, AB = 6, AC = 8, BC = 7. Find BD.", ans: "BD/DC = 3/4 ⇒ <b>BD = 3 cm</b>, DC = 4 cm." },
        steps: [{ badge: "CE ∥ DA", html: "BD/DC = AB/AE" }, { badge: "AE = AC", html: "<b>BD/DC = AB/AC ✓</b>" }]
      },
      {
        id: "c6_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        videoUrl: "https://youtu.be/pzluLZ_38pc",
        q: "Q44. If a line intersects sides AB and AC of △ABC at D and E and is parallel to BC, prove that AD/AB = AE/AC (and DB/AB = EC/AC).",
        ans: "<div class='step-line'><b>Given:</b> In △ABC, DE ∥ BC. By standard BPT: <b>AD/DB = AE/EC</b>.</div><div class='step-line'><b>Step 1 (+1 trick):</b> Add 1 to both sides:<br>AD/DB + 1 = AE/EC + 1 ⇒ (AD + DB)/DB = (AE + EC)/EC.<br>Since AD + DB = AB and AE + EC = AC: <b>AB/DB = AC/EC</b>.</div><div class='step-line'><b>Step 2 (Reciprocal ⇒ Result 2):</b> Flip both fractions:<br><b>DB/AB = EC/AC ✓</b></div><div class='step-line'><b>Step 3 (Subtract from 1 ⇒ Result 1):</b><br>1 − DB/AB = 1 − EC/AC ⇒ (AB − DB)/AB = (AC − EC)/AC ⇒ <b>AD/AB = AE/AC ✓</b><br><i>(Real check: AD=4, DB=6, AE=6, EC=9 ⇒ 4/10 = 6/15 = 2/5 &amp; 6/10 = 9/15 = 3/5 ✓)</i></div><span class='ans-box'>Both BPT whole-side corollaries proved</span>",
        teacherNote: "<b>NCERT Example 1!</b> Notice the clean 3-move flow: start from AD/DB = AE/EC, apply the <b>+1 trick</b> to build whole sides AB and AC, flip to get DB/AB = EC/AC, and subtract from 1 for AD/AB = AE/AC!",
        practice: { q: "If AD/AB = 3/7 and EC = 8 cm, find AC.", ans: "DB/AB = EC/AC = 4/7 ⇒ <b>AC = 14 cm</b>." },
        steps: [
          {
            badge: "Standard BPT & Goal",
            html: "<div class='bb-factor-box'>Given: In △ABC, <b>DE ∥ BC</b><br>Goal 1: <b>AD/AB = AE/AC</b><br>Goal 2: <b>DB/AB = EC/AC</b></div><div style='margin-top:6px;'>Start with standard BPT (comparing triangle areas): <span class='bb-sub-ans'>AD / DB = AE / EC</span></div>",
            note: "Standard BPT compares part-to-part (AD/DB = AE/EC), whereas our corollaries compare each cut segment against the WHOLE side AB and AC.",
            speech: "In triangle A B C, D E is parallel to base B C. Our goal is to prove the whole side corollaries: A D over A B equals A E over A C, and D B over A B equals E C over A C. Start with standard B P T: A D over D B equals A E over E C."
          },
          {
            badge: "+1 on Both Sides",
            html: "<div class='bb-factor-box'>AD/DB + <b>1</b> = AE/EC + <b>1</b><br>Take common denominators:<br><b>(AD + DB) / DB = (AE + EC) / EC</b></div>",
            note: "Why add 1? Writing 1 as DB/DB on the left and EC/EC on the right joins the upper and lower parts in each numerator.",
            speech: "Use the plus 1 trick on both sides: A D over D B plus 1 equals A E over E C plus 1. Combining with common denominators gives A D plus D B, over D B, equals A E plus E C, over E C."
          },
          {
            badge: "Build Whole Sides AB & AC",
            html: "<div class='bb-factor-box'>From the triangle segments:<br>• AD + DB = Whole side <b>AB</b><br>• AE + EC = Whole side <b>AC</b></div><div style='margin-top:6px;'>Ratio becomes: <span class='bb-sub-ans'>AB / DB = AC / EC</span></div>",
            note: "Along sides AB and AC, adding the upper segment and lower segment forms the complete side lengths.",
            speech: "Look at the diagram. A D plus D B joins together to form the whole side A B, and A E plus E C forms whole side A C. Therefore, A B over D B equals A C over E C."
          },
          {
            badge: "Take Reciprocals → Result 2",
            html: "<div class='bb-factor-box'>Flip both fractions (reciprocals):<br>AB / DB = AC / EC<br>⇒ <b>DB / AB = EC / AC</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>✓ Result 2 Proved: DB/AB = EC/AC</span></div>",
            note: "Taking reciprocals of equal non-zero fractions keeps them equal — immediately proving our second whole-side corollary!",
            speech: "Next, take reciprocals by flipping both fractions upside down. Immediately we get D B over A B equals E C over A C. That proves the second corollary!"
          },
          {
            badge: "Subtract from 1 → Result 1",
            html: "<div class='bb-factor-box'>Subtract both sides from 1:<br><b>1 − DB/AB = 1 − EC/AC</b><br>(AB − DB) / AB = (AC − EC) / AC</div><div style='margin-top:6px;'>Since AB − DB = <b>AD</b> and AC − EC = <b>AE</b>:<br><span class='bb-ans-pill'>✓ Result 1 Proved: AD/AB = AE/AC</span></div>",
            note: "Taking lower segment DB away from whole side AB leaves upper segment AD (and similarly AE on AC). (Equivalently, flip BPT first and add 1.)",
            speech: "Now subtract this result from 1 on both sides. One minus D B over A B becomes A B minus D B, over A B. Taking D B away from A B leaves A D, and taking E C from A C leaves A E. So A D over A B equals A E over A C. First result proved!"
          },
          {
            badge: "Numerical Check & Exam Tip",
            html: "<div class='bb-factor-box'>Let AD = 4, DB = 6 (AB = 10) &amp; AE = 6, EC = 9 (AC = 15)<br>• Check 1: AD/AB = <b>4/10 = 2/5</b> &amp; AE/AC = <b>6/15 = 2/5 ✓</b><br>• Check 2: DB/AB = <b>6/10 = 3/5</b> &amp; EC/AC = <b>9/15 = 3/5 ✓</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>Both Corollaries Verified ✓</span></div>",
            note: "Exam cheat sheet: DE ∥ BC lets you switch smoothly between AD/DB, AD/AB, and DB/AB ratios across the whole side!",
            speech: "Let us check with real numbers! Take A D equals 4 and D B equals 6 so A B is 10; and A E equals 6 and E C equals 9 so A C is 15. Then 4 over 10 equals 6 over 15, both two fifths! And 6 over 10 equals 9 over 15, both three fifths! Both corollaries verified!"
          }
        ]
      },
      {
        id: "c6_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> In △ABC, if D and E are points on AB and AC such that AD = 3 cm, DB = 4 cm, AE = 6 cm, EC = 8 cm, then DE ∥ BC.<br><b>Reason (R):</b> If a line divides any two sides of a triangle in the same ratio, it is parallel to the third side.",
        ans: "<div class='step-line'>AD/DB = 3/4 and AE/EC = 6/8 = 3/4 (equal!) ⇒ by Converse of BPT, DE ∥ BC → A is <b>TRUE</b>.<br>R states Converse of BPT accurately and explains A → R is <b>TRUE</b>.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Check both ratios explicitly before selecting the option!",
        practice: { q: "What if EC were 9 cm instead of 8 cm?", ans: "3/4 ≠ 6/9 (2/3) ⇒ A becomes <b>FALSE</b>, R remains <b>TRUE</b>." },
        steps: [{ badge: "Check Ratios", html: "3/4 = 6/8 ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c6_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. <b>(a)</b> State and prove the <b>Basic Proportionality Theorem (Thales' Theorem)</b>.<br><b>(b)</b> Using the above theorem (and AA similarity), in △ABC where DE ∥ BC (D on AB and E on AC), if AD = 4 cm, DB = 6 cm, AE = 5 cm, and BC = 15 cm, find: (i) EC, (ii) AC, and (iii) DE.",
        ans: "<div class='step-line'><b>(a) Basic Proportionality Theorem (Thales' Theorem):</b><br><b>Statement:</b> If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.</div><div class='step-line'><b>Given:</b> △ABC in which DE ∥ BC, meeting AB at D and AC at E.<br><b>To Prove:</b> AD/DB = AE/EC.<br><b>Construction:</b> Join BE and CD. Draw DM ⊥ AC and EN ⊥ AB.</div><div class='step-line'><b>Proof:</b> Using Area = ½ × base × height:<br>ar(△ADE) / ar(△BDE) = (½ × AD × EN) / (½ × DB × EN) = <b>AD/DB</b> ... (1)<br>ar(△ADE) / ar(△DEC) = (½ × AE × DM) / (½ × EC × DM) = <b>AE/EC</b> ... (2)<br>Now, △BDE and △DEC lie on the <b>same base DE</b> and between the <b>same parallels DE ∥ BC</b>.<br>Therefore, <b>ar(△BDE) = ar(△DEC)</b> ... (3).<br>From (1), (2), and (3): LHS of (1) = LHS of (2) ⇒ <b>AD/DB = AE/EC</b>. <i>Hence proved.</i></div><div class='step-line'><b>(b) Numerical Application:</b><br><b>(i)</b> By BPT: AD/DB = AE/EC ⇒ 4/6 = 5/EC ⇒ 2/3 = 5/EC ⇒ EC = 15/2 = <b>7.5 cm</b>.<br><b>(ii)</b> AC = AE + EC = 5 + 7.5 = <b>12.5 cm</b>.<br><b>(iii)</b> In △ADE and △ABC: ∠A = ∠A (common) and ∠ADE = ∠ABC (corresponding angles, DE ∥ BC) ⇒ <b>△ADE ~ △ABC (AA)</b>.<br>Full side AB = AD + DB = 4 + 6 = 10 cm.<br>AD/AB = DE/BC ⇒ 4/10 = DE/15 ⇒ DE = 60/10 = <b>6 cm</b>.<br><i>Check:</i> AE/AC = 5/12.5 = 0.4 = 4/10 = 6/15 ✓.</div><span class='ans-box'>Proved • (i) EC = 7.5 cm • (ii) AC = 12.5 cm • (iii) DE = 6 cm</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 278' role='img' aria-label='Basic Proportionality Theorem diagram in triangle ABC with DE parallel to BC' style='width:100%;max-width:460px;height:auto;display:block;margin:0 auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;'><line x1='113.5' y1='137.8' x2='335' y2='226' stroke='#475569' stroke-width='1.6' stroke-dasharray='6,4'/><line x1='267.5' y1='137.8' x2='55' y2='226' stroke='#475569' stroke-width='1.6' stroke-dasharray='6,4'/><line x1='113.5' y1='137.8' x2='210.6' y2='63.5' stroke='#0284c7' stroke-width='1.8'/><line x1='267.5' y1='137.8' x2='160.5' y2='66.9' stroke='#0284c7' stroke-width='1.8'/><polyline points='203.5,68.9 208.9,76.1 216.1,70.6' fill='none' stroke='#0284c7' stroke-width='1.6'/><polyline points='168,71.8 163.1,79.3 155.6,74.4' fill='none' stroke='#0284c7' stroke-width='1.6'/><polygon points='185,30 55,226 335,226' fill='none' stroke='#0f172a' stroke-width='2.6' stroke-linejoin='round'/><line x1='113.5' y1='137.8' x2='267.5' y2='137.8' stroke='#b91c1c' stroke-width='2.6'/><polyline points='184,132.8 191,137.8 184,142.8' fill='none' stroke='#b91c1c' stroke-width='2'/><polyline points='191,132.8 198,137.8 191,142.8' fill='none' stroke='#b91c1c' stroke-width='2'/><polyline points='184,221 191,226 184,231' fill='none' stroke='#0f172a' stroke-width='2'/><polyline points='191,221 198,226 191,231' fill='none' stroke='#0f172a' stroke-width='2'/><circle cx='185' cy='30' r='3.5' fill='#0f172a'/><circle cx='55' cy='226' r='3.5' fill='#0f172a'/><circle cx='335' cy='226' r='3.5' fill='#0f172a'/><circle cx='113.5' cy='137.8' r='3.5' fill='#b91c1c'/><circle cx='267.5' cy='137.8' r='3.5' fill='#b91c1c'/><circle cx='210.6' cy='63.5' r='3' fill='#0284c7'/><circle cx='160.5' cy='66.9' r='3' fill='#0284c7'/><text x='185' y='20' text-anchor='middle' font-family='sans-serif' font-size='15' font-weight='700' fill='#0f172a'>A</text><text x='41' y='232' text-anchor='middle' font-family='sans-serif' font-size='15' font-weight='700' fill='#0f172a'>B</text><text x='349' y='232' text-anchor='middle' font-family='sans-serif' font-size='15' font-weight='700' fill='#0f172a'>C</text><text x='96' y='139' text-anchor='end' font-family='sans-serif' font-size='15' font-weight='700' fill='#b91c1c'>D</text><text x='283' y='139' text-anchor='start' font-family='sans-serif' font-size='15' font-weight='700' fill='#b91c1c'>E</text><text x='220' y='60' text-anchor='start' font-family='sans-serif' font-size='13' font-weight='700' fill='#0284c7'>M (DM ⊥ AC)</text><text x='150' y='62' text-anchor='end' font-family='sans-serif' font-size='13' font-weight='700' fill='#0284c7'>N (EN ⊥ AB)</text><text x='346' y='142' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='600' fill='#b91c1c'>DE ∥ BC</text><text x='195' y='246' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='600' fill='#334155'>Same base DE, between parallels DE ∥ BC</text><rect x='304' y='74' width='144' height='44' rx='7' fill='#eff6ff' stroke='#93c5fd' stroke-width='1.5'/><text x='376' y='92' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='700' fill='#1e3a8a'>Thales' Theorem</text><text x='376' y='110' text-anchor='middle' font-family='sans-serif' font-size='13' font-weight='800' fill='#0f172a'>AD / DB = AE / EC</text><text x='195' y='268' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='600' fill='#475569'>Dashed: BE &amp; CD &#160;|&#160; Solid blue: Altitudes DM &amp; EN</text></svg><div class='diagram-cap'>Fig 6.1: Basic Proportionality Theorem (Thales' Theorem) — DE ∥ BC with altitudes DM ⊥ AC, EN ⊥ AB and dashed diagonals BE, CD.</div></div>",
        teacherNote: "<b>Guaranteed 5-Mark Board Structure!</b> Examiners allot step marks separately for (1) Statement, (2) Neat labelled figure with construction, (3) Given &amp; To Prove, (4) Proof with the same-base-same-parallels reason, and (5) Numerical part. In part (b)(iii), ALWAYS use full side <b>AB = 10 cm</b>, never DB = 6 cm!",
        practice: {
          q: "Using the same theorem, in △ABC with DE ∥ BC, if AD = 3 cm, DB = 9 cm, AE = 2.5 cm, and BC = 20 cm, find (i) EC, (ii) AC, and (iii) DE.",
          ans: "(i) 3/9 = 2.5/EC ⇒ <b>EC = 7.5 cm</b>. (ii) AC = 2.5 + 7.5 = <b>10 cm</b>. (iii) AB = 12 ⇒ 3/12 = DE/20 ⇒ <b>DE = 5 cm</b>."
        },
        steps: [
          {
            badge: "Statement & Setup",
            html: "<div class='bb-factor-box'><b>Given:</b> △ABC with <b>DE ∥ BC</b><br><b>To Prove:</b> AD / DB = AE / EC<br><b>Construction:</b> Join BE, CD; draw <b>DM ⊥ AC</b> and <b>EN ⊥ AB</b>.</div>",
            note: "Start every BPT proof with the exact five headings: Statement, Given, To Prove, Construction, and Proof. Perpendicular EN serves as the common altitude for both △ADE and △BDE; DM serves as the common altitude for both △ADE and △DEC.",
            speech: "Students, let us master the Basic Proportionality Theorem, also called Thales Theorem. We are given triangle A B C with line D E parallel to B C. We must prove A D divided by D B equals A E divided by E C. For construction, join B E and C D, then draw perpendiculars D M on A C and E N on A B."
          },
          {
            badge: "Ratio 1 — Left Side (AB)",
            html: "<div class='bb-factor-box'>ar(△ADE) / ar(△BDE) = (½ · AD · EN) / (½ · DB · EN)<br>⇒ <span class='bb-sub-ans'>ar(△ADE) / ar(△BDE) = AD / DB ... (1)</span></div>",
            note: "Both △ADE and △BDE share the exact same altitude EN perpendicular to line AB, so ½ and EN cancel neatly, leaving AD/DB.",
            speech: "First, compare the areas of triangle A D E and triangle B D E. Both triangles stand along side A B and share the exact same height E N. Half and E N cancel cleanly, leaving A D divided by D B. Call this equation one."
          },
          {
            badge: "Ratio 2 — Right Side (AC) & Equal Areas",
            html: "<div class='bb-factor-box'>ar(△ADE) / ar(△DEC) = (½ · AE · DM) / (½ · EC · DM) = <b>AE / EC</b> ... (2)<br>△BDE &amp; △DEC: same base <b>DE</b>, between parallels <b>DE ∥ BC</b><br>⇒ <b>ar(△BDE) = ar(△DEC)</b> ... (3)</div><div style='margin-top:6px;'>From (1), (2), (3): <span class='bb-ans-pill'>AD / DB = AE / EC ✓</span></div>",
            note: "Similarly, altitude DM cancels along AC. Since △BDE and △DEC sit on the same base DE between the same parallel lines DE and BC, their areas are equal, making the left-hand sides of (1) and (2) identical!",
            speech: "Now compare triangle A D E and triangle D E C along side A C. The common height D M cancels, leaving A E divided by E C. Notice that triangles B D E and D E C share the same base D E and lie between the same parallel lines D E and B C, so their areas are equal. Therefore, A D over D B equals A E over E C. Hence proved."
          },
          {
            badge: "Part (b) — Find EC, AC, and DE",
            html: "<div class='bb-factor-box'>(i) 4/6 = 5/EC ⇒ EC = 30/4 = <b>7.5 cm</b><br>(ii) AC = 5 + 7.5 = <b>12.5 cm</b><br>(iii) △ADE ~ △ABC (AA), AB = 4 + 6 = <b>10 cm</b><br>4/10 = DE/15 ⇒ DE = 60/10 = <b>6 cm</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>EC = 7.5 cm • AC = 12.5 cm • DE = 6 cm</span></div>",
            note: "Remember the golden trap for finding DE: use the FULL side AB = 4 + 6 = 10 cm (not DB = 6 cm). Sanity check: all three ratios AD/AB, AE/AC, DE/BC equal 0.4!",
            speech: "Now apply the theorem. Four over six equals five over E C, giving E C equals 7.5 centimetres. Adding A E gives A C equals 12.5 centimetres. To find D E, compare small triangle A D E with big triangle A B C. Full side A B is 4 plus 6, equal to 10 centimetres. Four over ten equals D E over fifteen, so D E equals 6 centimetres."
          }
        ]
      },
      {
        id: "c6_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        videoUrl: "https://youtu.be/NdjZ0-FEmFg",
        q: "Q47. A school builds a triangular roof truss △ABC with rafters AB = 12 m, AC = 15 m, and base beam BC = 18 m. Two horizontal tie-beams DE and FG are fixed parallel to BC (D, F on AB; E, G on AC) such that AD = 4 m and AF = 8 m.<br><b>(i)</b> Prove that △ADE ~ △ABC and state the exact similarity criterion.<br><b>(ii)</b> Find the lengths of DB, AE, EC, and tie-beam DE.<br><b>(iii)</b> Find the lengths of AG, FG, and the perimeter of △AFG.<br><b>(iv)</b> Verify that D, F trisect AB while E, G trisect AC, and show P(△ADE)/P(△ABC) = AD/AB.",
        ans: "<div class='step-line'><b>(i)</b> In △ADE and △ABC: ∠A = ∠A (common angle) and ∠ADE = ∠ABC (corresponding angles, since DE ∥ BC).<br>Therefore, <b>△ADE ~ △ABC by AA similarity criterion</b>.</div><div class='step-line'><b>(ii)</b> DB = AB - AD = 12 - 4 = <b>8 m</b>.<br>Scale factor k = AD/AB = 4/12 = <b>1/3</b>.<br>Since △ADE ~ △ABC: AE/AC = DE/BC = 1/3.<br>AE = 15 × (1/3) = <b>5 m</b>; EC = AC - AE = 15 - 5 = <b>10 m</b>.<br>DE = 18 × (1/3) = <b>6 m</b>.</div><div class='step-line'><b>(iii)</b> Since FG ∥ BC, △AFG ~ △ABC (AA) with scale factor AF/AB = 8/12 = <b>2/3</b>.<br>AG = 15 × (2/3) = <b>10 m</b>; FG = 18 × (2/3) = <b>12 m</b>.<br>Perimeter of △AFG = AF + AG + FG = 8 + 10 + 12 = <b>30 m</b>.</div><div class='step-line'><b>(iv)</b> Segments on AB: AD = 4 m, DF = 8 - 4 = 4 m, FB = 12 - 8 = 4 m ⇒ <b>AD = DF = FB = 4 m</b> (trisected!).<br>Segments on AC: AE = 5 m, EG = 10 - 5 = 5 m, GC = 15 - 10 = 5 m ⇒ <b>AE = EG = GC = 5 m</b> (trisected!).<br>P(△ADE) = 4 + 5 + 6 = <b>15 m</b>; P(△ABC) = 12 + 15 + 18 = <b>45 m</b>.<br>P(△ADE) / P(△ABC) = 15 / 45 = <b>1/3</b> = 4/12 = <b>AD/AB ✓</b>.</div><span class='ans-box'>DB=8, AE=5, EC=10, DE=6 m • AG=10, FG=12, P(△AFG)=30 m • Ratio = 1/3 ✓</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 245' role='img' aria-label='Triangular roof truss ABC with parallel beams DE and FG showing AA similarity' style='width:100%;max-width:460px;height:auto;display:block;margin:0 auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;'><polygon points='220,30 70,210 370,210' fill='#eff6ff' fill-opacity='0.5' stroke='#0f172a' stroke-width='2.6' stroke-linejoin='round'/><line x1='170' y1='90' x2='270' y2='90' stroke='#0284c7' stroke-width='2.4'/><line x1='120' y1='150' x2='320' y2='150' stroke='#b91c1c' stroke-width='2.4'/><polyline points='216,86 223,90 216,94' fill='none' stroke='#0284c7' stroke-width='1.8'/><polyline points='216,146 223,150 216,154' fill='none' stroke='#b91c1c' stroke-width='1.8'/><polyline points='216,206 223,210 216,214' fill='none' stroke='#0f172a' stroke-width='1.8'/><circle cx='220' cy='30' r='3.5' fill='#0f172a'/><circle cx='70' cy='210' r='3.5' fill='#0f172a'/><circle cx='370' cy='210' r='3.5' fill='#0f172a'/><circle cx='170' cy='90' r='3.5' fill='#0284c7'/><circle cx='270' cy='90' r='3.5' fill='#0284c7'/><circle cx='120' cy='150' r='3.5' fill='#b91c1c'/><circle cx='320' cy='150' r='3.5' fill='#b91c1c'/><text x='220' y='20' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='700' fill='#0f172a'>A</text><text x='56' y='215' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='700' fill='#0f172a'>B</text><text x='384' y='215' text-anchor='middle' font-family='sans-serif' font-size='14' font-weight='700' fill='#0f172a'>C</text><text x='155' y='92' text-anchor='end' font-family='sans-serif' font-size='13' font-weight='700' fill='#0284c7'>D</text><text x='285' y='92' text-anchor='start' font-family='sans-serif' font-size='13' font-weight='700' fill='#0284c7'>E</text><text x='105' y='152' text-anchor='end' font-family='sans-serif' font-size='13' font-weight='700' fill='#b91c1c'>F</text><text x='335' y='152' text-anchor='start' font-family='sans-serif' font-size='13' font-weight='700' fill='#b91c1c'>G</text><text x='182' y='56' text-anchor='end' font-family='sans-serif' font-size='11' font-weight='600' fill='#334155'>4 m</text><text x='132' y='118' text-anchor='end' font-family='sans-serif' font-size='11' font-weight='600' fill='#334155'>4 m</text><text x='83' y='178' text-anchor='end' font-family='sans-serif' font-size='11' font-weight='600' fill='#334155'>4 m</text><text x='258' y='56' text-anchor='start' font-family='sans-serif' font-size='11' font-weight='600' fill='#334155'>5 m</text><text x='308' y='118' text-anchor='start' font-family='sans-serif' font-size='11' font-weight='600' fill='#334155'>5 m</text><text x='357' y='178' text-anchor='start' font-family='sans-serif' font-size='11' font-weight='600' fill='#334155'>5 m</text><text x='220' y='83' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='700' fill='#0284c7'>DE = 6 m</text><text x='220' y='143' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='700' fill='#b91c1c'>FG = 12 m</text><text x='220' y='228' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>BC = 18 m &#160;(DE ∥ FG ∥ BC)</text></svg><div class='diagram-cap'>Fig 6.2: Roof truss △ABC showing AA-similar triangles △ADE ~ △AFG ~ △ABC with scale factors 1/3, 2/3, and 1.</div></div>",
        teacherNote: "Real-world engineering makes similarity click! Notice how all three triangles scale linearly: perimeters are 15 m, 30 m, 45 m — an exact <b>1 : 2 : 3</b> ratio matching AD : AF : AB = 4 : 8 : 12!",
        practice: {
          q: "In a similar triangular frame △PQR with PQ = 9 m, PR = 12 m, and QR = 15 m, a horizontal beam XY ∥ QR is fixed at PX = 3 m. Find PY, XY, and the perimeter of △PXY.",
          ans: "Scale factor = 3/9 = 1/3 ⇒ <b>PY = 4 m, XY = 5 m</b>, P(△PXY) = 3 + 4 + 5 = <b>12 m</b> (which is 1/3 of 36 m ✓)."
        },
        steps: [
          {
            badge: "Step 1: Prove AA Similarity",
            html: "<div class='bb-factor-box'>In △ADE and △ABC:<br>• ∠A = ∠A (common angle)<br>• ∠ADE = ∠ABC (corresponding angles, DE ∥ BC)</div><div style='margin-top:6px;'><span class='bb-ans-pill'>△ADE ~ △ABC (AA Criterion)</span></div>",
            note: "Because DE ∥ BC, corresponding angles ∠ADE and ∠ABC are equal. Pairing that with shared angle ∠A gives AA similarity in just two lines.",
            speech: "First, compare small triangle A D E with big triangle A B C. Angle A is common to both. Since D E is parallel to B C, corresponding angles A D E and A B C are equal. Thus triangle A D E is similar to triangle A B C by A A similarity."
          },
          {
            badge: "Step 2: Solve △ADE (Scale 1/3)",
            html: "<div class='bb-factor-box'>k = AD / AB = 4 / 12 = <b>1/3</b><br>DB = 12 − 4 = <b>8 m</b><br>AE = 15 × (1/3) = <b>5 m</b> ⇒ EC = 15 − 5 = <b>10 m</b><br>DE = 18 × (1/3) = <b>6 m</b></div>",
            note: "Every side of △ADE is simply one-third of the matching side of △ABC! Subtract AE from AC to get EC = 10 m.",
            speech: "The scale factor is A D over A B, which is 4 over 12, equal to one-third. So D B is 8 metres. A E is one-third of 15, which is 5 metres, leaving E C equal to 10 metres. And tie-beam D E is one-third of 18, which is 6 metres."
          },
          {
            badge: "Step 3: Solve △AFG (Scale 2/3)",
            html: "<div class='bb-factor-box'>k = AF / AB = 8 / 12 = <b>2/3</b><br>AG = 15 × (2/3) = <b>10 m</b><br>FG = 18 × (2/3) = <b>12 m</b><br>P(△AFG) = 8 + 10 + 12 = <span class='bb-sub-ans'>30 m</span></div>",
            note: "△AFG is also AA-similar to △ABC with scale factor 8/12 = 2/3, so its perimeter is (2/3) × 45 = 30 m!",
            speech: "For the second beam F G, the scale factor is 8 over 12, equal to two-thirds. So A G equals 10 metres, F G equals 12 metres, and the perimeter of triangle A F G is 8 plus 10 plus 12, equal to 30 metres."
          },
          {
            badge: "Step 4: Trisection & Perimeter Ratio",
            html: "<div class='bb-factor-box'>On AB: AD = 4, DF = 4, FB = 4 m (trisected ✓)<br>On AC: AE = 5, EG = 5, GC = 5 m (trisected ✓)<br>P(△ADE) / P(△ABC) = 15 / 45 = <b>1/3</b> = AD / AB ✓</div><div style='margin-top:6px;'><span class='bb-ans-pill'>Linear Ratio Verified: 1 : 2 : 3</span></div>",
            note: "Parallel lines making equal intercepts on one transversal (4, 4, 4) automatically make equal intercepts on the other transversal (5, 5, 5) — and perimeters scale by the exact same ratio k!",
            speech: "Look at the segments along both rafters: 4, 4, 4 on A B and 5, 5, 5 on A C, so both rafters are trisected. Finally, the perimeter of triangle A D E is 15 metres and triangle A B C is 45 metres. Their ratio is one-third, matching A D over A B."
          }
        ]
      },
      {
        id: "c6_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. <b>(a)</b> In △ABC, D and E are points on sides AB and AC respectively such that DE ∥ BC and BD = CE. Prove that △ABC is an isosceles triangle.<br><b>(b)</b> In a quadrilateral ABCD, points P, Q, R, S lie on sides AB, BC, CD, DA respectively such that P is the midpoint of AB, R is the midpoint of CD, PQ ∥ AC, and RS ∥ AC. Prove that PQRS is a parallelogram and find PQ : SR.<br><b>(c)</b> If in part (a), AD = 3 cm, BD = 5 cm, and BC = 12 cm, find AC and DE.",
        ans: "<div class='step-line'><b>(a)</b> Since DE ∥ BC, by BPT: <b>AD / BD = AE / EC</b>.<br>Given BD = CE (i.e., BD = EC), multiply both sides by BD (EC): <b>AD = AE</b>.<br>Add BD = EC to both sides: AD + BD = AE + EC ⇒ <b>AB = AC</b>.<br>Therefore, <b>△ABC is an isosceles triangle</b>. <i>Hence proved.</i></div><div class='step-line'><b>(b)</b> In △ABC: P is the midpoint of AB (BP/BA = 1/2) and PQ ∥ AC.<br>By BPT: BQ/QC = AP/PB = 1 (so Q is the midpoint of BC).<br>By AA similarity (△PBQ ~ △ABC): PQ / AC = BP / BA = 1/2 ⇒ <b>PQ = ½ AC</b> ... (1).<br>Similarly, in △ADC: R is the midpoint of CD (DR/DC = 1/2) and RS ∥ AC.<br>By AA similarity (△DRS ~ △DCA): SR / AC = DR / DC = 1/2 ⇒ <b>SR = ½ AC</b> ... (2).<br>Since PQ ∥ AC and RS ∥ AC, we get <b>PQ ∥ SR</b>. From (1) &amp; (2), <b>PQ = SR = ½ AC</b>.<br>One pair of opposite sides is both parallel and equal ⇒ <b>PQRS is a parallelogram</b>, and <b>PQ : SR = 1 : 1</b>.</div><div class='step-line'><b>(c)</b> From (a), AE = AD = 3 cm and EC = BD = 5 cm ⇒ <b>AC</b> = AE + EC = 3 + 5 = <b>8 cm</b> (and AB = 8 cm).<br>Since △ADE ~ △ABC (AA): DE / BC = AD / AB ⇒ DE / 12 = 3 / 8 ⇒ DE = 36 / 8 = <b>4.5 cm</b>.</div><span class='ans-box'>(a) AB = AC (isosceles) • (b) PQRS parallelogram, 1:1 • (c) AC = 8 cm, DE = 4.5 cm</span>",
        teacherNote: "<b>Classic Standard 041 Proof Synthesis!</b> Notice part (b) proves Varignon's parallelogram result purely using BPT &amp; AA similarity (diagonal AC acts as the bridge for both parallelness and length ½AC). In part (c), double-check triangle inequality: sides 8, 8, 12 satisfy 8 + 8 &gt; 12 ✓.",
        practice: {
          q: "In △XYZ, MN ∥ YZ (M on XY, N on XZ) with MY = NZ. If XM = 4 cm, MY = 6 cm, and YZ = 15 cm, find XZ and MN.",
          ans: "By BPT, XM/MY = XN/NZ ⇒ XN = XM = 4 cm ⇒ <b>XZ = 10 cm</b>. By AA similarity, MN/15 = 4/10 ⇒ <b>MN = 6 cm</b>."
        },
        steps: [
          {
            badge: "Part (a): BPT ⇒ Isosceles",
            html: "<div class='bb-factor-box'>DE ∥ BC ⇒ AD / BD = AE / EC<br>Since <b>BD = CE</b>, cancel denominators ⇒ <b>AD = AE</b><br>Add BD = CE to both sides:<br>AD + BD = AE + EC ⇒ <span class='bb-ans-pill'>AB = AC (Isosceles ✓)</span></div>",
            note: "Cancelling equal denominators BD and CE instantly reveals AD = AE; adding back the equal segments builds the full sides AB = AC.",
            speech: "In part A, apply B P T: A D over B D equals A E over E C. Since B D equals C E, both denominators match and cancel, giving A D equals A E. Add B D equals C E to both sides to get A B equals A C. Hence triangle A B C is isosceles."
          },
          {
            badge: "Part (b): Bridge Through Diagonal AC",
            html: "<div class='bb-factor-box'>In △ABC (PQ ∥ AC, BP/BA = 1/2):<br>△PBQ ~ △ABC (AA) ⇒ <b>PQ = ½ AC</b><br>In △ADC (RS ∥ AC, DR/DC = 1/2):<br>△DRS ~ △DCA (AA) ⇒ <b>SR = ½ AC</b></div>",
            note: "Each triangle shares diagonal AC as its base! AA similarity yields both PQ = ½AC and SR = ½AC without needing any external theorem.",
            speech: "In part B, look at the two triangles separated by diagonal A C. In triangle A B C, P Q is parallel to A C and P is the midpoint of A B, so by A A similarity, P Q equals half of A C. Similarly, in triangle A D C, S R equals half of A C."
          },
          {
            badge: "Part (b): Conclude Parallelogram",
            html: "<div class='bb-factor-box'>PQ ∥ AC and RS ∥ AC ⇒ <b>PQ ∥ SR</b><br>PQ = ½ AC = SR ⇒ <b>PQ = SR</b><br>Ratio: <span class='bb-ans-pill'>PQRS is a parallelogram • PQ : SR = 1 : 1</span></div>",
            note: "Two lines parallel to the same line AC are parallel to each other. One pair of opposite sides being both parallel and equal guarantees PQRS is a parallelogram.",
            speech: "Since both P Q and S R are parallel to A C, they are parallel to each other. And since both equal half of A C, they are equal too. Therefore P Q R S is a parallelogram, and P Q to S R is in the ratio one to one."
          },
          {
            badge: "Part (c): Calculate AC and DE",
            html: "<div class='bb-factor-box'>AE = AD = 3 cm, EC = BD = 5 cm<br>⇒ AC = 3 + 5 = <b>8 cm</b> (AB = 8 cm)<br>△ADE ~ △ABC: DE / 12 = 3 / 8 ⇒ DE = 36 / 8 = <b>4.5 cm</b></div><div style='margin-top:6px;'><span class='bb-ans-pill'>AC = 8 cm • DE = 4.5 cm</span></div>",
            note: "Always remember DE compares with full side AB = 8 cm, not BD = 5 cm! 36 ÷ 8 = 4.5 cm.",
            speech: "For part C, A E equals 3 centimetres and E C equals 5 centimetres, so A C is 8 centimetres. Using similarity, D E over 12 equals 3 over 8, which gives D E equals 4.5 centimetres."
          }
        ]
      }
    ],
    mcqs: [
      { q: "In △ABC, DE ∥ BC, AD=1.5, DB=3, AE=1. Then EC =", options: ["1.5 cm", "2 cm", "3 cm", "4 cm"], ans: 1, exp: "1.5/3 = 1/EC ⇒ 2 cm." },
      { q: "In △ABC, DE ∥ BC, AD=2, DB=3, BC=10. Then DE =", options: ["4 cm", "5 cm", "6 cm", "6.67 cm"], ans: 0, exp: "2/5 = DE/10 ⇒ 4 cm." },
      { q: "All ______ triangles are always similar:", options: ["isosceles", "right", "equilateral", "scalene"], ans: 2, exp: "Angles 60°-60°-60°." },
      { q: "△ABC ~ △DEF, ∠A = 47°, ∠E = 83°. Then ∠C =", options: ["47°", "50°", "60°", "83°"], ans: 1, exp: "180 - 130 = 50°." },
      { q: "NOT a valid triangle similarity criterion:", options: ["AA", "SSS", "SAS", "SSA"], ans: 3, exp: "Angle must be included." },
      { q: "Sides of △ABC ~ △PQR in ratio 2:3; perimeter of △ABC = 24. P(△PQR) =", options: ["16 cm", "30 cm", "36 cm", "54 cm"], ans: 2, exp: "24×3/2 = 36 cm." },
      { q: "If AB/QR = BC/PR = CA/PQ, then:", options: ["△PQR~△CAB", "△PQR~△ABC", "△CBA~△PQR", "△BCA~△PQR"], ans: 0, exp: "A↔Q, B↔R, C↔P." },
      { q: "4 m stick casts 2.5 m shadow; tower casts 15 m shadow. Tower height:", options: ["20 m", "22 m", "24 m", "30 m"], ans: 2, exp: "4×(15/2.5) = 24 m." },
      { q: "In △ABC, DE ∥ BC, AD=x, DB=x-2, AE=x+2, EC=x-1. Then x =", options: ["2", "3", "4", "5"], ans: 2, exp: "x²-x = x²-4 ⇒ x=4." },
      { q: "If △ODC ~ △OBA, ∠BOC=125°, ∠CDO=70°, then ∠OAB =", options: ["50°", "55°", "65°", "70°"], ans: 1, exp: "180-70-55 = 55°." },
      { q: "In right △ABC (∠B=90°), BD⊥AC, AD=4, CD=9. Then BD =", options: ["5 cm", "6 cm", "6.5 cm", "13 cm"], ans: 1, exp: "BD² = 36 ⇒ 6 cm." },
      { q: "Two poles 6 m and 11 m cross lines at height:", options: ["17/2 m", "66/17 m", "33/17 m", "5 m"], ans: 1, exp: "1/h = 1/6+1/11." },
      { q: "In △ABC, AD bisects ∠A, AB=6, AC=8, BC=7. Then BD =", options: ["2 cm", "3 cm", "3.5 cm", "4 cm"], ans: 1, exp: "3:4 ratio of 7." },
      { q: "Basic Proportionality Theorem is also known as:", options: ["Euclid Theorem", "Thales Theorem", "Heron Theorem", "Apollonius Theorem"], ans: 1, exp: "Thales of Miletus." },
      { q: "If PA=6, RC=12 are ⊥ to AC, QB ⊥ AC meets diagonals at z:", options: ["3", "4", "5", "9"], ans: 1, exp: "1/z = 1/6+1/12 = 1/4." },
      { q: "Assertion (A): In △ABC, if DE ∥ BC with AD = 3 cm, DB = 6 cm, and BC = 12 cm, then DE = 4 cm. Reason (R): If DE ∥ BC, then by AA similarity △ADE ~ △ABC, so AD/AB = DE/BC.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "AB = 3 + 6 = 9 cm ⇒ AD/AB = 3/9 = 1/3 = DE/12 ⇒ DE = 4 cm; R directly explains A." },
      { q: "Assertion (A): Two triangles having all three pairs of corresponding angles equal are always congruent. Reason (R): Two triangles having all three pairs of corresponding angles equal are always similar (AAA similarity).", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "Equal angles ensure same shape (similarity), NOT equal size (congruence) — e.g., equilateral △s of sides 3 cm and 6 cm. So A is false, R is true." }
    ]
  }
]);
