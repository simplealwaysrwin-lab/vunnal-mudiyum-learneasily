/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 11: Areas Related to Circles
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   Strictly rationalised NCERT 2026–27 numbering & Ex 11.1 (Sector & Segment).
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 11,
    id: "m10_ch11",
    unit: "Unit VI: Mensuration",
    unitMarks: 10,
    title: "Areas Related to Circles",
    summary: "Complete 45-question mastery bank (rationalised 2026–27): Arc length, minor & major sector, minor & major segment (60°/90°/120°), clock minute hand, horse tied to corner, car wipers, umbrella ribs, brooch wire, round table cover, lighthouse beam, and HOTS.",
    deletedNote: "Rationalised NCERT numbering: Old Ch 11 (Constructions) is removed, so Areas Related to Circles is now Ch 11 (focused on Sector, Arc & Segment).",
    formulas: [
      { title: "Circumference & Area", expr: "C = 2πr • Area = πr²  (π = 22/7 unless 3.14 is stated)" },
      { title: "Arc Length (angle θ)", expr: "l = (θ / 360°) × 2πr" },
      { title: "Area of Sector (angle θ)", expr: "A = (θ / 360°) × πr² = ½ × l × r" },
      { title: "Area of Minor Segment", expr: "A = (θ / 360°)πr² - Area of △OAB" },
      { title: "△OAB Area Tricks", expr: "θ = 90°: ½r² • θ = 60°: (√3/4)r² • θ = 120°: (√3/4)r²" },
      { title: "Major Sector / Segment", expr: "Major = πr² - Minor (always subtract minor from full circle!)" }
    ],
    revisionTable: [
      { topic: "Clock minute hand", rule: "60 min = 360° ⇒ 1 min = 6° (5 min = 30°, 10 min = 60°)" },
      { topic: "Clock hour hand", rule: "12 hrs = 360° ⇒ 1 hr = 30° (1 min = 0.5°)" },
      { topic: "Major angle", rule: "Major sector angle = 360° - θ (NOT just 180° - θ!)" },
      { topic: "Segment at 120°", rule: "Area of △OAB at 120° ALSO equals (√3/4)r² (same as 60°!)" },
      { topic: "A = ½ · l · r", rule: "Instant shortcut when arc length l and radius r are given" },
      { topic: "Check π value", rule: "Use π = 3.14 when asked; otherwise always use 22/7" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Segments / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c11_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Write the formulas for arc length and area of a sector of radius r and central angle θ.",
        ans: "<div class='step-line'>Arc length <b>l = (θ/360°) × 2πr</b>.<br>Sector area <b>A = (θ/360°) × πr²</b> (= ½ × l × r).</div><span class='ans-box'>l = (θ/360°)2πr • A = (θ/360°)πr²</span>",
        teacherNote: "The handy shortcut A = ½lr works just like triangle area ½bh!",
        practice: { q: "Find the area of a sector with radius 6 cm and arc length 10 cm.", ans: "½ × 10 × 6 = <b>30 cm²</b>." },
        steps: [{ badge: "Fraction θ/360", html: "l = (θ/360)2πr; A = (θ/360)πr²" }]
      },
      {
        id: "c11_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Find the area of a sector of a circle with radius 6 cm if the sector angle is 60° (π = 22/7).",
        ans: "<div class='step-line'>A = (60°/360°) × (22/7) × 6² = (1/6) × (22/7) × 36 = <b>132/7 cm²</b> (≈ 18.86 cm²).</div><span class='ans-box'>132/7 cm²</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q1!</b> Cancel 6 with 36 first → 6 × 22 / 7 = 132/7 cm².",
        practice: { q: "Find the area of a sector of radius 7 cm and angle 90°.", ans: "(1/4)(22/7)(49) = 77/2 = <b>38.5 cm²</b>." },
        steps: [{ badge: "1/6 × πr²", html: "6 × 22/7 = <b>132/7 cm²</b>" }]
      },
      {
        id: "c11_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. What is the angle swept by the minute hand of a clock in 1 minute and in 5 minutes?",
        ans: "<div class='step-line'>In 60 min: 360° ⇒ in 1 min: 360°/60 = <b>6°</b>.<br>In 5 min: 5 × 6° = <b>30°</b>.</div><span class='ans-box'>1 min = 6° • 5 min = 30°</span>",
        teacherNote: "Guaranteed MCQ favourite! Don't confuse minute hand (6°/min) with hour hand (0.5°/min).",
        practice: { q: "Find the angle swept by the minute hand in 12 minutes.", ans: "12 × 6° = <b>72°</b>." },
        steps: [{ badge: "360° ÷ 60", html: "6°/min ⇒ <b>30° in 5 min</b>" }]
      },
      {
        id: "c11_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. If the perimeter and area of a circle are numerically equal, find its radius.",
        ans: "<div class='step-line'>2πr = πr² ⇒ divide by πr (r ≠ 0): <b>r = 2 units</b>.</div><span class='ans-box'>2 units</span>",
        teacherNote: "Check: C = 4π, A = 4π ✓!",
        practice: { q: "What is the diameter of that circle?", ans: "2 × 2 = <b>4 units</b>." },
        steps: [{ badge: "2πr = πr²", html: "<b>r = 2 units</b>" }]
      },
      {
        id: "c11_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. Find the area of a quadrant of a circle whose circumference is 22 cm (π = 22/7).",
        ans: "<div class='step-line'>2 × (22/7) × r = 22 ⇒ <b>r = 7/2 cm</b>.<br>Quadrant area = (1/4) × (22/7) × (7/2)² = (1/4) × (77/2) = <b>77/8 cm²</b> (9.625 cm²).</div><span class='ans-box'>77/8 cm² (9.625 cm²)</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q2!</b> Quadrant means θ = 90° = ¼ of the full circle!",
        practice: { q: "Repeat if circumference is 44 cm.", ans: "r = 7 ⇒ ¼(154) = <b>38.5 cm²</b>." },
        steps: [{ badge: "r = 7/2", html: "¼πr² = <b>77/8 cm²</b>" }]
      },
      {
        id: "c11_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Find the area of a sector of angle p° in a circle of radius R.",
        ans: "<div class='step-line'>A = (p / 360) × πR² = <b>(p / 720) × 2πR²</b>.</div><span class='ans-box'>(p / 360)πR²  [or (p / 720)2πR²]</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q14 MCQ!</b> They sneakily write (p/720)×2πR² as the correct option — notice 2/720 cancels to 1/360!",
        practice: { q: "Simplify (p/180) × 2πR.", ans: "2×(1/180) = <b>(p/90)πR</b> (double the arc length!)." },
        steps: [{ badge: "Equivalent Form", html: "p/360 × πR² = p/720 × 2πR²" }]
      },
      {
        id: "c11_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. Find the radius of a circle whose area equals the sum of areas of two circles of radii 3 cm and 4 cm.",
        ans: "<div class='step-line'>πR² = π(3² + 4²) = π(9 + 16) = 25π ⇒ <b>R = 5 cm</b>.</div><span class='ans-box'>5 cm</span>",
        teacherNote: "3-4-5 triple strikes again! π cancels immediately.",
        practice: { q: "Repeat for radii 8 cm and 6 cm.", ans: "√(64 + 36) = <b>10 cm</b>." },
        steps: [{ badge: "3-4-5", html: "R² = 9+16 ⇒ <b>5 cm</b>" }]
      },
      {
        id: "c11_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the length of an arc of a sector with radius 21 cm and central angle 60° (π = 22/7).",
        ans: "<div class='step-line'>l = (60°/360°) × 2 × (22/7) × 21 = (1/6) × 2 × 66 = <b>22 cm</b>.</div><span class='ans-box'>22 cm</span>",
        teacherNote: "Cancel 7 with 21 (→3), then 2×3 = 6 cancels with 1/6 — leaves pure 22 cm!",
        practice: { q: "Find the perimeter of this whole sector.", ans: "l + 2r = 22 + 42 = <b>64 cm</b>." },
        steps: [{ badge: "Cancel 6 & 7", html: "<b>22 cm</b>" }]
      },
      {
        id: "c11_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. What is the ratio of areas of two circles whose circumferences are in ratio 2 : 3?",
        ans: "<div class='step-line'>r₁ : r₂ = C₁ : C₂ = 2 : 3 ⇒ A₁ : A₂ = r₁² : r₂² = <b>4 : 9</b>.</div><span class='ans-box'>4 : 9</span>",
        teacherNote: "Area ratio is always the <b>square</b> of the radius/circumference ratio!",
        practice: { q: "If areas are in ratio 16 : 25, find ratio of circumferences.", ans: "√16 : √25 = <b>4 : 5</b>." },
        steps: [{ badge: "Square Ratio", html: "2² : 3² = <b>4 : 9</b>" }]
      },
      {
        id: "c11_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. Find the area of a minor sector of radius 10 cm and angle 90° (π = 3.14).",
        ans: "<div class='step-line'>A = (1/4) × 3.14 × 100 = 314 / 4 = <b>78.5 cm²</b>.</div><span class='ans-box'>78.5 cm²</span>",
        teacherNote: "Multiplying 3.14 × 100 = 314 first makes dividing by 4 effortless!",
        practice: { q: "Find the area of the corresponding major sector.", ans: "314 - 78.5 = <b>235.5 cm²</b>." },
        steps: [{ badge: "¼πr²", html: "314/4 = <b>78.5 cm²</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c11_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. The length of the minute hand of a clock is 14 cm. Find the area swept by it in 5 minutes (π = 22/7).",
        ans: "<div class='step-line'>Angle in 5 min: θ = 5 × 6° = <b>30°</b>.<br>A = (30°/360°) × (22/7) × 14 × 14 = (1/12) × 22 × 28 = <b>154/3 cm²</b> (≈ 51.33 cm²).</div><span class='ans-box'>154/3 cm² (≈ 51.33 cm²)</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q3!</b> Simplify 28/12 = 7/3, then 22 × 7 / 3 = 154/3 cm²!",
        practice: { q: "Find the area swept by the same 14 cm hand in 15 minutes.", ans: "¼ × 616 = <b>154 cm²</b>." },
        steps: [{ badge: "θ = 30°", html: "(1/12)(22)(28)" }, { badge: "Simplify", html: "<b>154/3 cm²</b>" }]
      },
      {
        id: "c11_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Find the area of a sector of radius 4 cm and angle 30°, and also the corresponding major sector (π = 3.14).",
        ans: "<div class='step-line'>Minor sector = (30°/360°) × 3.14 × 16 = (1/12) × 50.24 ≈ <b>4.19 cm²</b>.</div><div class='step-line'>Full circle = 3.14 × 16 = 50.24 cm².<br>Major sector = 50.24 - 4.19 = <b>46.05 cm²</b>.</div><span class='ans-box'>Minor: 4.19 cm² • Major: 46.05 cm²</span>",
        teacherNote: "Subtracting minor from full circle is faster than computing (330/360)πr² separately!",
        practice: { q: "Check (330/360) × 50.24.", ans: "(11/12) × 50.24 ≈ <b>46.05 cm² ✓</b>." },
        steps: [{ badge: "Minor", html: "4.19 cm²" }, { badge: "Major", html: "50.24 - 4.19 = <b>46.05 cm²</b>" }]
      },
      {
        id: "c11_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. A pendulum swings through an angle of 30° and describes an arc 8.8 cm long. Find the length of the pendulum (π = 22/7).",
        ans: "<div class='step-line'>l = (θ/360°) × 2πr ⇒ 8.8 = (30/360) × 2 × (22/7) × r.</div><div class='step-line'>8.8 = (1/6) × (22/7) × r ⇒ r = (8.8 × 42) / 22 = 0.4 × 42 = <b>16.8 cm</b>.</div><span class='ans-box'>16.8 cm</span>",
        teacherNote: "Spot 8.8 ÷ 22 = 0.4 immediately — kills the fraction in one move!",
        practice: { q: "If arc length is 11 cm at 45°, find pendulum length.", ans: "11 = (1/4)(22/7)r ⇒ <b>r = 14 cm</b>." },
        steps: [{ badge: "Solve r", html: "0.4 × 42 = <b>16.8 cm</b>" }]
      },
      {
        id: "c11_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. The area of a sector of a circle of radius 10.5 cm is 69.3 cm². Find its central angle θ (π = 22/7).",
        ans: "<div class='step-line'>(θ/360) × (22/7) × 10.5 × 10.5 = 69.3.<br>Simplify (22/7) × 10.5 = 33 ⇒ (θ/360) × 33 × 10.5 = 69.3.</div><div class='step-line'>θ = (69.3 × 360) / (33 × 10.5) = (2.1 × 360) / 10.5 = 0.2 × 360 = <b>72°</b>.</div><span class='ans-box'>θ = 72°</span>",
        teacherNote: "69.3 ÷ 33 = 2.1, then 2.1 ÷ 10.5 = 0.2 = 1/5, and 360° ÷ 5 = 72° — silky clean!",
        practice: { q: "Check the sector area for r = 10.5 cm, θ = 72°.", ans: "(1/5)(22/7)(10.5)² = <b>69.3 cm² ✓</b>." },
        steps: [{ badge: "Cancel 33", html: "2.1/10.5 = 1/5" }, { badge: "Angle", html: "360°/5 = <b>72°</b>" }]
      },
      {
        id: "c11_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Find the perimeter of a semicircular protractor whose diameter is 14 cm (π = 22/7).",
        ans: "<div class='step-line'>Radius r = 7 cm.<br>Perimeter = curved arc + diameter = <b>πr + 2r</b> = (22/7)(7) + 14 = 22 + 14 = <b>36 cm</b>.</div><span class='ans-box'>36 cm</span>",
        teacherNote: "<b>Top Trap!</b> Don't forget to ADD the flat diameter (+ 2r = 14 cm)! Writing 22 cm loses a mark.",
        practice: { q: "Find the perimeter of a semicircle of radius 21 cm.", ans: "66 + 42 = <b>108 cm</b>." },
        steps: [{ badge: "πr + 2r", html: "22 + 14 = <b>36 cm</b>" }]
      },
      {
        id: "c11_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Find the area of a minor segment of a circle of radius 7 cm whose chord subtends 90° at the centre (π = 22/7).",
        ans: "<div class='step-line'>Sector = (1/4)(22/7)(49) = 77/2 = <b>38.5 cm²</b>.<br>△OAB (90°) = ½ × 7 × 7 = 49/2 = <b>24.5 cm²</b>.</div><div class='step-line'>Minor segment = 38.5 - 24.5 = <b>14 cm²</b>.</div><span class='ans-box'>14 cm²</span>",
        teacherNote: "Nice mental check: segment at 90° = (2/7)r² when π = 22/7! Here (2/7)(49) = <b>14 cm²</b>!",
        practice: { q: "Find the area of the minor segment for r = 14 cm, θ = 90° (π = 22/7).", ans: "(2/7)(196) = <b>56 cm²</b>!" },
        steps: [{ badge: "Sector - △", html: "38.5 - 24.5 = <b>14 cm²</b>" }]
      },
      {
        id: "c11_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. An umbrella has 8 ribs equally spaced. Assuming the umbrella to be a flat circle of radius 45 cm, find the area between two consecutive ribs (π = 22/7).",
        ans: "<div class='step-line'>8 equal sectors ⇒ area of one sector = (1/8) × πr².<br>= (1/8) × (22/7) × 45 × 45 = (11 × 2025) / 28 = <b>22275 / 28 cm²</b> (≈ 795.54 cm²).</div><span class='ans-box'>22275/28 cm² (≈ 795.54 cm²)</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q10!</b> No need to compute θ = 45° — just use <b>1/8</b> directly!",
        practice: { q: "If it had 10 equally spaced ribs (r = 35 cm), find area between two ribs.", ans: "(1/10)(22/7)(1225) = <b>385 cm²</b>." },
        steps: [{ badge: "1/8 × πr²", html: "11×2025 / 28 = <b>795.54 cm²</b>" }]
      },
      {
        id: "c11_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. Two circles touch externally; the sum of their areas is 130π cm² and the distance between their centres is 14 cm. Find their radii.",
        ans: "<div class='step-line'>r₁ + r₂ = 14 and r₁² + r₂² = 130.<br>Square r₁ + r₂: r₁² + r₂² + 2r₁r₂ = 196 ⇒ 2r₁r₂ = 66 ⇒ r₁r₂ = 33.</div><div class='step-line'>Numbers summing to 14 with product 33: <b>11 cm and 3 cm</b>!</div><span class='ans-box'>11 cm and 3 cm</span>",
        teacherNote: "Check: 11² + 3² = 121 + 9 = 130 ✓, and 11 + 3 = 14 ✓!",
        practice: { q: "What is the distance between their centres if they touch internally instead?", ans: "11 - 3 = <b>8 cm</b>." },
        steps: [{ badge: "Sum & Product", html: "r₁+r₂=14, r₁r₂=33" }, { badge: "Radii", html: "<b>11 cm and 3 cm</b>" }]
      },
      {
        id: "c11_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. A lighthouse spreads a red-coloured light over a sector of angle 80° to a distance of 16.5 km. Find the area of sea warned (π = 3.14).",
        ans: "<div class='step-line'>A = (80°/360°) × 3.14 × 16.5 × 16.5 = (2/9) × 3.14 × 272.25.<br>272.25 / 9 = 30.25 ⇒ 2 × 30.25 × 3.14 = 60.5 × 3.14 = <b>189.97 km²</b>.</div><span class='ans-box'>189.97 km²</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q12!</b> Dividing 16.5 by 3 twice (= 5.5 × 5.5 = 30.25) kills the 9 cleanly!",
        practice: { q: "Find the arc length along the outer boundary of this warned zone.", ans: "(2/9) × 2 × 3.14 × 16.5 = <b>23.03 km</b>." },
        steps: [{ badge: "2/9 × πr²", html: "60.5 × 3.14 = <b>189.97 km²</b>" }]
      },
      {
        id: "c11_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. Find the area of a ring (annulus) between two concentric circles of radii 10.5 cm and 7 cm (π = 22/7).",
        ans: "<div class='step-line'>A = π(R² - r²) = π(R + r)(R - r) = (22/7)(10.5 + 7)(10.5 - 7)<br>= (22/7)(17.5)(3.5) = 22 × 17.5 × 0.5 = 11 × 17.5 = <b>192.5 cm²</b>.</div><span class='ans-box'>192.5 cm²</span>",
        teacherNote: "Using <b>(R + r)(R - r)</b> saves squaring big decimals every single time!",
        practice: { q: "Find the ring area for R = 21 cm and r = 14 cm.", ans: "(22/7)(35)(7) = <b>770 cm²</b>." },
        steps: [{ badge: "a² - b²", html: "(22/7)(17.5)(3.5) = <b>192.5 cm²</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c11_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. In a circle of radius 21 cm, an arc subtends an angle of 60° at the centre. Find (i) arc length, (ii) area of sector, and (iii) area of segment formed by the chord (π = 22/7).",
        ans: "<div class='step-line'><b>(i)</b> Arc length l = (60/360) × 2 × (22/7) × 21 = <b>22 cm</b>.</div><div class='step-line'><b>(ii)</b> Sector area = (1/6) × (22/7) × 441 = <b>231 cm²</b>.</div><div class='step-line'><b>(iii)</b> Equilateral △OAB = (√3/4)(21²) = <b>(441√3)/4 cm²</b>.<br>Segment = <b>[231 - (441√3)/4] cm²</b> (≈ 40.05 cm²).</div><span class='ans-box'>(i) 22 cm • (ii) 231 cm² • (iii) 231 - 441√3/4 cm²</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q5 — guaranteed exam model!</b> Leave exact surd unless √3 value is given in the question.",
        practice: { q: "Check sector area using ½ × l × r.", ans: "½ × 22 × 21 = <b>231 cm² ✓</b>." },
        steps: [{ badge: "l & Sector", html: "22 cm; 231 cm²" }, { badge: "Segment", html: "231 - 441√3/4 cm²" }]
      },
      {
        id: "c11_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of (i) minor segment and (ii) major sector (π = 3.14).",
        ans: "<div class='step-line'><b>(i)</b> Minor sector = (1/4)(3.14)(100) = <b>78.5 cm²</b>.<br>△OAB = ½ × 10 × 10 = <b>50 cm²</b>.<br>Minor segment = 78.5 - 50 = <b>28.5 cm²</b>.</div><div class='step-line'><b>(ii)</b> Major sector = (3/4) × 314 = <b>235.5 cm²</b>.</div><span class='ans-box'>Minor segment: 28.5 cm² • Major sector: 235.5 cm²</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q4!</b> Remember: major <b>sector</b> (270° = ¾πr² = 235.5 cm²) is different from major <b>segment</b> (314 - 28.5 = 285.5 cm²)!",
        practice: { q: "Find the area of the corresponding major segment.", ans: "314 - 28.5 = <b>285.5 cm²</b>." },
        steps: [{ badge: "Minor Seg.", html: "78.5 - 50 = <b>28.5 cm²</b>" }, { badge: "Major Sec.", html: "¾ × 314 = <b>235.5 cm²</b>" }]
      },
      {
        id: "c11_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. A chord of a circle of radius 15 cm subtends an angle of 60° at the centre. Find the areas of the corresponding minor and major segments (π = 3.14, √3 = 1.73).",
        ans: "<div class='step-line'>Minor sector = (1/6) × 3.14 × 225 = 3.14 × 37.5 = <b>117.75 cm²</b>.<br>△OAB = (√3/4)(225) = (1.73 × 225)/4 = <b>97.3125 cm²</b>.</div><div class='step-line'><b>Minor segment</b> = 117.75 - 97.3125 = <b>20.4375 cm²</b>.<br>Full circle = 3.14 × 225 = 706.5 cm².<br><b>Major segment</b> = 706.5 - 20.4375 = <b>686.0625 cm²</b>.</div><span class='ans-box'>Minor: 20.4375 cm² • Major: 686.0625 cm²</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q6!</b> Notice how 225 ÷ 6 = 37.5 cleanly!",
        practice: { q: "Verify 117.75 × 6.", ans: "<b>706.5 cm² ✓</b> (full circle area)." },
        steps: [{ badge: "Sector & △", html: "117.75 - 97.3125" }, { badge: "Minor & Major", html: "<b>20.4375 &amp; 686.0625 cm²</b>" }]
      },
      {
        id: "c11_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. A chord of a circle of radius 12 cm subtends an angle of 120° at the centre. Find the area of the corresponding segment (π = 3.14, √3 = 1.73).",
        ans: "<div class='step-line'>Sector = (120°/360°) × 3.14 × 144 = (1/3) × 3.14 × 144 = 3.14 × 48 = <b>150.72 cm²</b>.</div><div class='step-line'>In isosceles △OAB (∠O = 120°), draw OM ⊥ AB (splits into two 30°-60°-90° △s):<br>OM = 12 cos 60° = <b>6 cm</b>; AB = 2(12 sin 60°) = <b>12√3 cm</b>.<br>ar(△OAB) = ½ × 12√3 × 6 = <b>36√3</b> = 36 × 1.73 = <b>62.28 cm²</b>.</div><div class='step-line'>Segment = 150.72 - 62.28 = <b>88.44 cm²</b>.</div><span class='ans-box'>88.44 cm²</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q7 — SUPER IMPORTANT!</b> Notice ar(△OAB) = (√3/4)(12²) = 36√3 — same formula as 60°!",
        practice: { q: "Find the length of the chord AB for r = 12 cm, θ = 120°.", ans: "12√3 ≈ <b>20.76 cm</b>." },
        steps: [{ badge: "Sector (1/3)", html: "150.72 cm²" }, { badge: "△OAB = 36√3", html: "150.72 - 62.28 = <b>88.44 cm²</b>" }]
      },
      {
        id: "c11_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. A car has two wipers which do not overlap. Each wiper has a blade of length 25 cm sweeping through an angle of 115°. Find the total area cleaned at each sweep (π = 22/7).",
        ans: "<div class='step-line'>2 wipers ⇒ total area = 2 × (115°/360°) × (22/7) × 25 × 25.</div><div class='step-line'>Simplify 115/360 = 23/72 ⇒ (2 × 23 × 22 × 625) / (72 × 7) = (23 × 11 × 625) / (18 × 7)<br>= <b>158125 / 126 cm²</b> (≈ 1254.96 cm²).</div><span class='ans-box'>158125/126 cm² (≈ 1254.96 cm²)</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q11!</b> Don't forget to multiply by <b>2</b> (two wipers!) — easiest mark to keep!",
        practice: { q: "Find the area cleaned by just ONE wiper blade.", ans: "158125 / 252 ≈ <b>627.48 cm²</b>." },
        steps: [{ badge: "2 × Sector", html: "2 × (23/72) × (22/7) × 625" }, { badge: "Result", html: "<b>158125/126 cm²</b>" }]
      },
      {
        id: "c11_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. A brooch is made with silver wire in the form of a circle of diameter 35 mm. The wire is also used in making 5 diameters dividing the circle into 10 equal sectors. Find (i) total length of silver wire and (ii) area of each sector (π = 22/7).",
        ans: "<div class='step-line'><b>(i)</b> Circumference = πd = (22/7) × 35 = <b>110 mm</b>.<br>5 diameters = 5 × 35 = <b>175 mm</b>.<br>Total wire = 110 + 175 = <b>285 mm</b>.</div><div class='step-line'><b>(ii)</b> Area of 1 sector = (1/10) × (22/7) × (35/2)² = (1/10) × (11 × 35 × 5)/2 = <b>385/4 mm²</b> (96.25 mm²).</div><span class='ans-box'>Wire: 285 mm • Sector: 385/4 mm² (96.25 mm²)</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q9!</b> Using C = πd skips dividing 35 by 2 in part (i)!",
        practice: { q: "Find the angle of each of the 10 equal sectors.", ans: "360° / 10 = <b>36°</b>." },
        steps: [{ badge: "Total Wire", html: "110 + 175 = <b>285 mm</b>" }, { badge: "1/10 Area", html: "<b>96.25 mm²</b>" }]
      },
      {
        id: "c11_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. A horse is tied to a peg at one corner of a square grass field of side 15 m by a 5 m long rope. Find (i) area the horse can graze, and (ii) increase in grazing area if the rope were 10 m long (π = 3.14).",
        ans: "<div class='step-line'>Corner angle = 90° (quadrant!).<br><b>(i)</b> Area (r = 5 m) = (1/4) × 3.14 × 25 = <b>19.625 m²</b>.</div><div class='step-line'><b>(ii)</b> Area (r = 10 m) = (1/4) × 3.14 × 100 = <b>78.5 m²</b>.<br>Increase = 78.5 - 19.625 = <b>58.875 m²</b>!</div><span class='ans-box'>(i) 19.625 m² • Increase: 58.875 m²</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q8!</b> Doubling the rope makes the area <b>4× bigger</b> (increase = 3× original = 3 × 19.625 = 58.875 m²!).",
        practice: { q: "What fraction of the square field can the horse graze with the 5 m rope?", ans: "19.625 / 225 ≈ <b>8.7%</b>." },
        steps: [{ badge: "r = 5", html: "19.625 m²" }, { badge: "r = 10 diff", html: "78.5 - 19.625 = <b>58.875 m²</b>" }]
      },
      {
        id: "c11_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. The wheels of a car are of diameter 80 cm each. How many complete revolutions does each wheel make in 10 minutes at a speed of 66 km/h (π = 22/7)?",
        ans: "<div class='step-line'>Radius r = 40 cm = 0.4 m. Distance per revolution = C = 2 × (22/7) × 40 = <b>1760/7 cm</b>.</div><div class='step-line'>Speed = 66 km/h = 66 × 1000 × 100 / 60 = <b>110,000 cm/min</b>.<br>Distance in 10 min = <b>1,100,000 cm</b>.</div><div class='step-line'>Revolutions = 1,100,000 ÷ (1760/7) = (1,100,000 × 7) / 1760 = 625 × 7 = <b>4375 revolutions</b>.</div><span class='ans-box'>4375 revolutions</span>",
        teacherNote: "Put EVERYTHING in cm (or m) first! Speed = 1.1 km/min = 11 km in 10 min.",
        practice: { q: "How many metres does the car travel in 10 minutes?", ans: "11 km = <b>11,000 m</b>." },
        steps: [{ badge: "10 min Dist.", html: "1,100,000 cm" }, { badge: "Divide by C", html: "<b>4375 revolutions</b>" }]
      },
      {
        id: "c11_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. Find the area of the sector of a circle of radius 21 cm if its corresponding arc length is 22 cm, and find the central angle θ (π = 22/7).",
        ans: "<div class='step-line'>Use shortcut A = ½ × l × r = ½ × 22 × 21 = <b>231 cm²</b>.</div><div class='step-line'>From l = (θ/360)2πr: 22 = (θ/360)(2)(22/7)(21) = (θ/360)(132) ⇒ θ = (22 × 360)/132 = <b>60°</b>.</div><span class='ans-box'>Area = 231 cm² • θ = 60°</span>",
        teacherNote: "A = ½lr gives the area immediately even before finding θ!",
        practice: { q: "Check area with (60/360) × (22/7) × 21².", ans: "<b>231 cm² ✓</b>." },
        steps: [{ badge: "½·l·r", html: "231 cm²" }, { badge: "Angle θ", html: "<b>60°</b>" }]
      },
      {
        id: "c11_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. A piece of wire 22 cm long is bent into an arc of a circle subtending 60° at its centre. Find the radius of the circle and the area of the sector (π = 22/7).",
        ans: "<div class='step-line'>22 = (60°/360°) × 2 × (22/7) × r ⇒ 22 = (1/3) × (22/7) × r ⇒ <b>r = 21 cm</b>.</div><div class='step-line'>Sector area = ½ × l × r = ½ × 22 × 21 = <b>231 cm²</b>.</div><span class='ans-box'>r = 21 cm • Area = 231 cm²</span>",
        teacherNote: "Notice how 22 cancels on both sides — leaving 1 = r/21 immediately!",
        practice: { q: "What radius would a 44 cm wire bent at 60° produce?", ans: "<b>42 cm</b> (double!)." },
        steps: [{ badge: "Cancel 22", html: "r = 21 cm" }, { badge: "½lr", html: "<b>231 cm²</b>" }]
      },

      /* ==================== PART D – 4 MARK SEGMENTS & CASE STUDY (10) ==================== */
      {
        id: "c11_q31", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks (Top NCERT)", level: "both",
        q: "Q31. A round table cover has six equal designs around its circular rim (6 identical minor segments). If the radius of the cover is 28 cm, find the cost of making the designs at ₹0.35 per cm² (√3 = 1.7).",
        ans: "<div class='step-line'>6 equal designs ⇒ central angle of each = 360° / 6 = <b>60°</b>.<br>Total area of 6 segments = <b>Full circle - Regular hexagon (6 equilateral △s)</b>!</div><div class='step-line'>Circle = (22/7) × 28 × 28 = 22 × 4 × 28 = <b>2464 cm²</b>.<br>6 equilateral △s = 6 × (√3/4) × 28² = 6 × 1.7 × 7 × 28 = <b>1999.2 cm²</b>.</div><div class='step-line'>Design area = 2464 - 1999.2 = <b>464.8 cm²</b>.<br>Cost = 464.8 × 0.35 = <b>₹162.68</b>.</div><span class='ans-box'>Area: 464.8 cm² • Cost: ₹162.68</span>",
        teacherNote: "<b>NCERT Ex 11.1 Q13 — TOP 4-MARK QUESTION!</b> Doing full circle minus 6 triangles is 5× cleaner than finding 1 segment and multiplying by 6!",
        practice: { q: "Find the area of just ONE of the 6 equal designs.", ans: "464.8 / 6 ≈ <b>77.47 cm²</b>." },
        steps: [{ badge: "Circle - Hexagon", html: "2464 - 1999.2 = 464.8 cm²" }, { badge: "× ₹0.35", html: "<b>₹162.68</b>" }]
      },
      {
        id: "c11_q32", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q32. A school garden has a semicircular lawn of diameter 14 m with a circular fountain bed of radius 3.5 m inside. A decorative border runs around the outer rim of the lawn (π = 22/7).<br>(i) Find the length of the decorative border.<br>(ii) Find the area of the grass excluding the fountain.<br>(iii) Cost of turfing the grass at ₹20 per m².",
        ans: "<div class='step-line'><b>(i)</b> Border = πr + 2r = (22/7)(7) + 14 = 22 + 14 = <b>36 m</b>.</div><div class='step-line'><b>(ii)</b> Lawn = ½(22/7)(7²) = 77 m². Fountain = (22/7)(3.5)² = 38.5 m².<br>Grass = 77 - 38.5 = <b>38.5 m²</b>.</div><div class='step-line'><b>(iii)</b> Cost = 38.5 × 20 = <b>₹770</b>.</div><span class='ans-box'>Border: 36 m • Grass: 38.5 m² • Cost: ₹770</span>",
        teacherNote: "Cool check: fountain radius is HALF the lawn radius, so full fountain area = ½ full lawn = ½ of 77 = 38.5 m²!",
        practice: { q: "What is the diameter of the fountain?", ans: "2 × 3.5 = <b>7 m</b>." },
        steps: [{ badge: "Perimeter", html: "36 m" }, { badge: "Grass & Cost", html: "38.5 m²; <b>₹770</b>" }]
      },
      {
        id: "c11_q33", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q33. A sprinkler rotates through 120° spraying water up to 21 m in a park (π = 22/7).<br>(i) Find the area watered by the sprinkler.<br>(ii) Find the outer curved edge length.<br>(iii) If the spray range is reduced to 14 m, how much area is saved from watering?",
        ans: "<div class='step-line'><b>(i)</b> A₁ = (1/3)(22/7)(21²) = (1/3)(1386) = <b>462 m²</b>.</div><div class='step-line'><b>(ii)</b> l = (1/3)(2)(22/7)(21) = <b>44 m</b>.</div><div class='step-line'><b>(iii)</b> A₂ = (1/3)(22/7)(14²) = 616/3 m².<br>Difference = (1/3)(22/7)(21² - 14²) = (1/3)(22/7)(35)(7) = <b>770/3 ≈ 256.67 m²</b>.</div><span class='ans-box'>462 m² • 44 m • 770/3 m²</span>",
        teacherNote: "Factor (21 + 14)(21 - 14) = 35 × 7 — cancels the 7 cleanly!",
        practice: { q: "Find the total perimeter of the 21 m watered sector.", ans: "44 + 21 + 21 = <b>86 m</b>." },
        steps: [{ badge: "A₁ & Arc", html: "462 m²; 44 m" }, { badge: "Saved Area", html: "<b>770/3 m²</b>" }]
      },
      {
        id: "c11_q34", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q34. A circular park of radius 20 m has a running path 3.5 m wide all around outside it. Find the area of the path and the cost of paving it at ₹40 per m² (π = 22/7).",
        ans: "<div class='step-line'>Inner r = 20 m; outer R = 20 + 3.5 = <b>23.5 m</b>.</div><div class='step-line'>Area = π(R + r)(R - r) = (22/7)(43.5)(3.5) = 22 × 43.5 × 0.5 = 11 × 43.5 = <b>478.5 m²</b>.</div><div class='step-line'>Cost = 478.5 × 40 = <b>₹19,140</b>.</div><span class='ans-box'>478.5 m² • ₹19,140</span>",
        teacherNote: "Notice 3.5 / 7 = 0.5 — multiplying by 0.5 cancels the 22 down to 11 immediately!",
        practice: { q: "Check 478.5 × 40 mentally.", ans: "478.5 × 2 = 957; 957 × 20 = <b>19,140 ✓</b>." },
        steps: [{ badge: "π(R+r)(R-r)", html: "11 × 43.5 = 478.5 m²" }, { badge: "Cost", html: "<b>₹19,140</b>" }]
      },
      {
        id: "c11_q35", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q35. An elastic belt wraps around a pulley of radius 5 cm and is pulled taut to a point P located 10 cm from the centre O, forming two tangents PA and PB. Find the length of belt in contact with the pulley AND the total area bounded by the belt and the pulley rim (π = 3.14, √3 = 1.73).",
        ans: "<div class='step-line'>In right △OAP: cos(∠AOP) = 5/10 = 1/2 ⇒ ∠AOP = 60° ⇒ reflex angle = 360° - 120° = <b>240°</b>.</div><div class='step-line'>Belt arc in contact = (240/360) × 2π(5) = (2/3)(10)(3.14) = <b>20.93 cm</b>.<br>Shaded region (outside circle, inside tangents): PA = 5√3 cm.<br>ar(OAPB) - sector(120°) = 2(½ × 5 × 5√3) - (1/3)(3.14)(25) = 25√3 - 26.17 = 43.25 - 26.17 = <b>17.08 cm²</b>.</div><span class='ans-box'>Arc: 20.93 cm • Shaded gap: 17.08 cm²</span>",
        teacherNote: "Famous NCERT Exemplar / board 4-marker tying Circles + Trig + Mensuration together!",
        practice: { q: "Find the total belt length (2 tangents + contact arc).", ans: "2(5√3) + 20.93 = 17.3 + 20.93 = <b>38.23 cm</b>." },
        steps: [{ badge: "∠AOB = 120°", html: "Contact arc = 240°" }, { badge: "Kite - Sector", html: "43.25 - 26.17 = <b>17.08 cm²</b>" }]
      },
      {
        id: "c11_q36", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q36. Find the difference between the areas of the minor segment and the corresponding minor sector of a circle of radius 14 cm with angle 90° (and also for 60°), explaining what geometric shape the difference equals.",
        ans: "<div class='step-line'>Sector - Minor segment = <b>Area of △OAB</b>!</div><div class='step-line'>At 90°: △OAB = ½ × 14 × 14 = <b>98 cm²</b>.<br>At 60°: △OAB = (√3/4)(14²) = <b>49√3 cm²</b> (≈ 84.87 cm²).</div><span class='ans-box'>98 cm² (90°) • 49√3 cm² (60°)</span>",
        teacherNote: "No need to compute π at all! Sector minus Segment is literally the central triangle △OAB.",
        practice: { q: "For 120° and r = 14 cm, what is Sector minus Minor segment?", ans: "Same as 60°: <b>49√3 cm²</b>!" },
        steps: [{ badge: "Concept", html: "Sector - Segment = △OAB" }, { badge: "Values", html: "<b>98 &amp; 49√3 cm²</b>" }]
      },
      {
        id: "c11_q37", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q37. A pizza of diameter 28 cm is cut into 8 equal slices (π = 22/7).<br>(i) Find the area of 1 slice.<br>(ii) Find the crust (arc) length of 1 slice.<br>(iii) If 3 slices are eaten, find the remaining pizza area.",
        ans: "<div class='step-line'>Radius r = 14 cm.<br><b>(i)</b> 1 slice = (1/8)(22/7)(196) = 616 / 8 = <b>77 cm²</b>.</div><div class='step-line'><b>(ii)</b> Crust = (1/8)(2)(22/7)(14) = 88 / 8 = <b>11 cm</b>.</div><div class='step-line'><b>(iii)</b> 5 slices left ⇒ 5 × 77 = <b>385 cm²</b>.</div><span class='ans-box'>77 cm² • 11 cm • 385 cm²</span>",
        teacherNote: "Full pizza area is 616 cm² (memorise r = 7 ⇒ 154, r = 14 ⇒ 616, r = 21 ⇒ 1386!).",
        practice: { q: "Find the total perimeter of 1 slice (crust + 2 straight cuts).", ans: "11 + 14 + 14 = <b>39 cm</b>." },
        steps: [{ badge: "1/8 Pizza", html: "77 cm²; arc 11 cm" }, { badge: "5 Slices", html: "<b>385 cm²</b>" }]
      },
      {
        id: "c11_q38", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q38. Three horses are tied at the three vertices of a triangular plot of sides 15 m, 16 m, 17 m with ropes each of length 7 m. Find the total area grazed by the three horses inside the plot (π = 22/7).",
        ans: "<div class='step-line'>Angles of any triangle sum to <b>∠A + ∠B + ∠C = 180°</b>!</div><div class='step-line'>Total grazed area = [(∠A + ∠B + ∠C)/360°] × πr² = (180°/360°) × (22/7) × 7 × 7<br>= ½ × 154 = <b>77 m²</b>.</div><span class='ans-box'>77 m² (exact semicircle!)</span>",
        teacherNote: "Classic magic trick! Since r = 7 is less than half the shortest side (7.5 m), the sectors don't overlap and combine into <b>exactly one semicircle</b>!",
        practice: { q: "What is the total grazed area for FOUR cows at corners of ANY quadrilateral (7 m non-overlapping ropes)?", ans: "360°/360° = <b>full circle = 154 m²</b>!" },
        steps: [{ badge: "Angle Sum 180°", html: "½ × πr²" }, { badge: "Compute", html: "½ × 154 = <b>77 m²</b>" }]
      },
      {
        id: "c11_q39", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q39. A chord AB of a circle of radius 10 cm makes a 60° angle at the centre. Find the ratio of the area of the minor segment to the area of the major segment (π = 3.14, √3 = 1.73).",
        ans: "<div class='step-line'>Full circle = 3.14 × 100 = <b>314 cm²</b>.<br>Minor sector = (1/6)(314) ≈ <b>52.33 cm²</b>.<br>△OAB = (1.73/4)(100) = <b>43.25 cm²</b>.</div><div class='step-line'>Minor segment = 52.33 - 43.25 = <b>9.08 cm²</b>.<br>Major segment = 314 - 9.08 = <b>304.92 cm²</b>.<br>Ratio ≈ 9.08 / 304.92 ≈ <b>1 : 33.6</b>.</div><span class='ans-box'>9.08 cm² : 304.92 cm² (≈ 1 : 33.6)</span>",
        teacherNote: "A 60° chord trims off less than 3% of the circle — sanity check complete!",
        practice: { q: "What % of the full circle is the minor sector at 60°?", ans: "60/360 = <b>16.67%</b>." },
        steps: [{ badge: "Segments", html: "9.08 and 304.92" }, { badge: "Ratio", html: "<b>≈ 1 : 33.6</b>" }]
      },
      {
        id: "c11_q40", part: "PART D – 4 MARK SEGMENTS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q40. The short and long hands of a clock are 4 cm and 6 cm long respectively. Find the sum of distances travelled by their tips in 2 days (48 hours) (π = 22/7).",
        ans: "<div class='step-line'>In 48 hours:<br><b>Short (hour) hand</b> completes 48/12 = <b>4 revolutions</b>: d₁ = 4 × 2π(4) = <b>32π cm</b>.<br><b>Long (minute) hand</b> completes <b>48 revolutions</b>: d₂ = 48 × 2π(6) = <b>576π cm</b>.</div><div class='step-line'>Total = 32π + 576π = 608 × (22/7) = <b>13376/7 ≈ 1910.86 cm</b>.</div><span class='ans-box'>13376/7 cm (≈ 1910.86 cm)</span>",
        teacherNote: "Keep π factored until the very end! Watch: hour hand completes 2 rounds per day (4 in 2 days), minute hand 24 rounds per day (48 in 2 days).",
        practice: { q: "How many revolutions does the minute hand make in 1 day (24 hours)?", ans: "<b>24 revolutions</b>." },
        steps: [{ badge: "Revolutions", html: "Hour: 4; Minute: 48" }, { badge: "Sum", html: "608π ≈ <b>1910.86 cm</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c11_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. Prove that the area of a minor segment of angle θ is r²[(πθ / 360°) - sin(θ/2)cos(θ/2)]. Verify for θ = 90° and r = 14 cm.",
        ans: "<div class='step-line'>Sector area = r²(πθ/360°).<br>Drop OM ⊥ AB (bisects θ into θ/2): OM = r cos(θ/2), AB = 2r sin(θ/2).<br>ar(△OAB) = ½ × 2r sin(θ/2) × r cos(θ/2) = <b>r² sin(θ/2) cos(θ/2)</b>.</div><div class='step-line'>Subtract: <b>Segment = r²[(πθ/360°) - sin(θ/2)cos(θ/2)]</b>.<br>Check (θ=90°, r=14): 196[(22/7)(1/4) - (1/√2)(1/√2)] = 196[11/14 - 7/14] = 196(4/14) = <b>56 cm² ✓</b>!</div><span class='ans-box'>Proved • Check: 56 cm² ✓</span>",
        teacherNote: "One universal formula handles 60°, 90°, AND 120° effortlessly — and check sin 60° cos 60° = √3/4 (matches Q24!).",
        practice: { q: "Check sin(θ/2)cos(θ/2) at θ = 60° and θ = 120°.", ans: "At 60°: ½×√3/2 = <b>√3/4</b>; at 120°: √3/2×½ = <b>√3/4</b>!" },
        steps: [{ badge: "Drop OM ⊥ AB", html: "△ = r² sin(θ/2)cos(θ/2)" }, { badge: "Check 90°", html: "<b>56 cm² ✓</b>" }]
      },
      {
        id: "c11_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. A chord of a circle of radius 14 cm makes a 90° angle at the centre. Compare the perimeter of the minor segment with the perimeter of the minor sector (π = 22/7, √2 = 1.414).",
        ans: "<div class='step-line'>Arc length l = (1/4)(2)(22/7)(14) = <b>22 cm</b>.<br><b>Sector perimeter</b> = l + 2r = 22 + 28 = <b>50 cm</b>.</div><div class='step-line'>Chord AB = r√2 = 14√2 ≈ <b>19.80 cm</b>.<br><b>Segment perimeter</b> = l + AB = 22 + 19.80 = <b>41.80 cm</b>.</div><div class='step-line'>Difference = 50 - 41.80 = <b>8.20 cm</b> (sector perimeter is longer!).</div><span class='ans-box'>Sector: 50 cm • Segment: 41.80 cm</span>",
        teacherNote: "By triangle inequality in △OAB, 2r &gt; AB always, so the sector perimeter is ALWAYS larger than the segment perimeter!",
        practice: { q: "Which boundary is shared by both sector and segment?", ans: "The <b>minor arc AB (22 cm)</b>." },
        steps: [{ badge: "Sector P", html: "22 + 28 = 50 cm" }, { badge: "Segment P", html: "22 + 14√2 ≈ <b>41.80 cm</b>" }]
      },
      {
        id: "c11_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. A sector of angle 120° and radius 21 cm is cut out from a circular sheet. Find the percentage of the circular sheet remaining.",
        ans: "<div class='step-line'>Angle left = 360° - 120° = 240°.<br>Percentage remaining = (240° / 360°) × 100% = (2/3) × 100% = <b>66⅔% (≈ 66.67%)</b>.</div><span class='ans-box'>66⅔% (independent of radius!)</span>",
        teacherNote: "Smart exam instinct: πr² cancels out completely — never waste time calculating r = 21!",
        practice: { q: "What area of the sheet remains (π = 22/7)?", ans: "(2/3) × 1386 = <b>924 cm²</b>." },
        steps: [{ badge: "Angle Fraction", html: "240/360 = <b>66⅔%</b>" }]
      },
      {
        id: "c11_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If a circular wire of radius 42 cm is cut and bent into a sector of angle 120° of a circle of radius R, find R (use total perimeter = 2πr).",
        ans: "<div class='step-line'>Wire length = 2π(42) = <b>84π cm</b>.<br>Sector perimeter = 2R + (120/360)(2πR) = R(2 + 2π/3).</div><div class='step-line'>With π = 22/7: 84 × (22/7) = <b>264 cm</b>.<br>2 + 2(22)/(21) = (42 + 44)/21 = <b>86/21</b> ⇒ R = (264 × 21)/86 = <b>2772/43 ≈ 64.47 cm</b>.</div><span class='ans-box'>R = 2772/43 cm (≈ 64.47 cm)</span>",
        teacherNote: "Total perimeter of a sector includes BOTH straight radii (2R) plus the curved arc!",
        practice: { q: "If the arc alone (not including 2R) equals 84π cm, what would R be?", ans: "(1/3)(2πR) = 84π ⇒ <b>R = 126 cm</b>." },
        steps: [{ badge: "Wire = 264", html: "R(86/21) = 264" }, { badge: "Solve R", html: "<b>64.47 cm</b>" }]
      },
      {
        id: "c11_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> For the same circle, doubling the central angle of a sector doubles both its arc length and its sector area.<br><b>Reason (R):</b> Both l = (θ/360°)2πr and A = (θ/360°)πr² are directly proportional to θ (for fixed r).",
        ans: "<div class='step-line'>If θ becomes 2θ (for 2θ ≤ 360°), l doubles and A doubles ⇒ A is <b>TRUE</b>.<br>R gives the exact formulas showing direct proportionality to θ ⇒ R is <b>TRUE</b> and explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Contrast this with doubling radius <b>r</b>: arc length doubles (×2), while area quadruples (×4)!",
        practice: { q: "If you double radius r while keeping θ fixed, how do l and A change?", ans: "l becomes <b>2×</b>; A becomes <b>4×</b>." },
        steps: [{ badge: "Check Proportionality", html: "l, A ∝ θ ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c11_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. A chord PQ of a circle of radius 21 cm subtends an angle of 120° at the centre O. Using π = 22/7 and √3 = 1.73, find:<br>(i) the length of the minor arc PQ,<br>(ii) the area of the minor sector OPRQ,<br>(iii) the area of △OPQ,<br>(iv) the area of the minor segment PRQ,<br>(v) the area of the corresponding major segment.",
        ans: "<div class='step-line'><b>(i) Length of minor arc PQ:</b><br>l = (θ/360°) × 2πr = (120°/360°) × 2 × (22/7) × 21 = (1/3) × 132 = <b>44 cm</b>.</div><div class='step-line'><b>(ii) Area of minor sector OPRQ:</b><br>A_sector = (120°/360°) × (22/7) × 21 × 21 = (1/3) × 1386 = <b>462 cm²</b>.<br><i>Quick check:</i> ½ × l × r = ½ × 44 × 21 = 462 cm² ✓.</div><div class='step-line'><b>(iii) Area of △OPQ:</b><br>Draw OM ⊥ PQ (bisects ∠POQ = 120° into two 60° angles):<br>OM = 21 cos 60° = <b>21/2 cm</b> • PQ = 2(21 sin 60°) = <b>21√3 cm</b>.<br>ar(△OPQ) = ½ × 21√3 × (21/2) = (441√3)/4 = 110.25 × 1.73 = <b>190.7325 ≈ 190.73 cm²</b>.</div><div class='step-line'><b>(iv) Area of minor segment PRQ:</b><br>Minor segment = Sector - ar(△OPQ) = 462 - 190.7325 = <b>271.2675 ≈ 271.27 cm²</b>.</div><div class='step-line'><b>(v) Area of major segment:</b><br>Full circle = (22/7) × 21 × 21 = <b>1386 cm²</b>.<br>Major segment = 1386 - 271.2675 = <b>1114.7325 ≈ 1114.73 cm²</b>.</div><span class='ans-box'>(i) 44 cm • (ii) 462 cm² • (iii) 190.73 cm² • (iv) 271.27 cm² • (v) 1114.73 cm²</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 480 280' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Circle showing minor sector, chord PQ, minor segment, centre O, radius r, angle theta, and arc length l'><rect x='2' y='2' width='476' height='276' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='240' y='23' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a' text-anchor='middle'>Circle Sector &amp; Minor Segment (r = 21 cm, θ = 120°)</text><circle cx='145' cy='132' r='96' fill='#ffffff' stroke='#0f172a' stroke-width='2.2'/><path d='M 145 132 L 61.86 180 A 96 96 0 0 0 228.14 180 Z' fill='#dbeafe' stroke='#0f172a' stroke-width='2'/><path d='M 61.86 180 A 96 96 0 0 0 228.14 180 Z' fill='#fed7aa' stroke='#c2410c' stroke-width='1.8'/><line x1='61.86' y1='180' x2='228.14' y2='180' stroke='#0f172a' stroke-width='2.2'/><line x1='145' y1='132' x2='145' y2='180' stroke='#475569' stroke-width='1.4' stroke-dasharray='4 3'/><rect x='145' y='172' width='8' height='8' fill='none' stroke='#475569' stroke-width='1.2'/><path d='M 124.2 144 A 24 24 0 0 0 165.8 144' fill='none' stroke='#0369a1' stroke-width='2'/><circle cx='145' cy='132' r='3.5' fill='#0f172a'/><circle cx='61.86' cy='180' r='3' fill='#0f172a'/><circle cx='228.14' cy='180' r='3' fill='#0f172a'/><circle cx='145' cy='228' r='3' fill='#c2410c'/><text x='145' y='121' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#0f172a' text-anchor='middle'>O</text><text x='145' y='162' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0369a1' text-anchor='middle'>θ = 120°</text><text x='89' y='150' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a' text-anchor='middle'>r = 21</text><text x='202' y='150' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a' text-anchor='middle'>r = 21</text><text x='48' y='188' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#0f172a' text-anchor='middle'>P</text><text x='241' y='188' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#0f172a' text-anchor='middle'>Q</text><text x='136' y='175' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#334155' text-anchor='end'>M</text><text x='145' y='204' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#9a3412' text-anchor='middle'>Minor Segment</text><text x='145' y='246' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#b45309' text-anchor='middle'>R • Arc l = 44 cm</text><text x='145' y='74' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#475569' text-anchor='middle'>Major Segment</text><rect x='272' y='46' width='192' height='196' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.4'/><text x='368' y='67' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#0f172a' text-anchor='middle'>Key Labels &amp; Formulas</text><rect x='284' y='80' width='14' height='14' rx='3' fill='#dbeafe' stroke='#0f172a' stroke-width='1.2'/><text x='305' y='91' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a'>Minor Sector OPRQ (△ + seg)</text><rect x='284' y='102' width='14' height='14' rx='3' fill='#fed7aa' stroke='#c2410c' stroke-width='1.2'/><text x='305' y='113' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#9a3412'>Minor Segment PRQ</text><line x1='284' y1='128' x2='452' y2='128' stroke='#e2e8f0' stroke-width='1.2'/><text x='284' y='147' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a'>Arc l = (θ/360°) × 2πr</text><text x='284' y='167' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a'>Sector = (θ/360°) × πr² = ½lr</text><text x='284' y='187' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a'>△OPQ (120°) = (√3/4)r²</text><text x='284' y='207' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a'>Segment = Sector - ar(△OPQ)</text><text x='284' y='227' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0369a1'>Major = πr² - Minor</text></svg><div class='diagram-cap'>Minor sector OPRQ (blue + amber), chord PQ, perpendicular OM, and minor segment PRQ (amber).</div></div>",
        teacherNote: "<b>Top 5-Mark Board Classic!</b> Remember the 120° trick: splitting △OPQ along OM gives two 30°-60°-90° triangles whose combined area equals <b>(√3/4)r²</b> — the exact same formula as 60°! Always verify Sector with ½lr.",
        practice: { q: "Repeat parts (i)–(v) for a circle of radius 14 cm and central angle 120° (π = 22/7, √3 = 1.73).", ans: "l = 88/3 ≈ <b>29.33 cm</b> • Sector = 616/3 ≈ <b>205.33 cm²</b> • △ = 49×1.73 = <b>84.77 cm²</b> • Minor seg ≈ <b>120.56 cm²</b> • Major seg ≈ <b>495.44 cm²</b>." },
        steps: [
          {
            badge: "Step 1: Arc Length & Sector Area",
            html: "<div class='bb-factor-box'>θ/360° = 120°/360° = <b>1/3</b><br>l = (1/3) × 2 × (22/7) × 21 = <span class='bb-ans-pill'>44 cm</span><br>Sector = (1/3) × (22/7) × 21 × 21 = <span class='bb-ans-pill'>462 cm²</span></div><div class='bb-sub-ans'>Check: ½ × l × r = ½ × 44 × 21 = 462 cm² ✓</div>",
            note: "Because 120° is exactly one-third of 360°, the fraction simplifies immediately to 1/3. Cross-check the sector area with ½lr.",
            speech: "Students, first simplify 120 degrees divided by 360 degrees to one-third. The minor arc length equals one-third times 2 times 22 by 7 times 21, which gives 44 centimetres. The minor sector area equals one-third times 22 by 7 times 21 squared, which is 462 square centimetres. Quick check: half times 44 times 21 is also 462."
          },
          {
            badge: "Step 2: Area of Central Triangle △OPQ",
            html: "<div class='bb-factor-box'>Drop OM ⊥ PQ ⇒ ∠POM = ∠QOM = <b>60°</b><br>OM = 21 cos 60° = 21/2 cm<br>PQ = 2 × 21 sin 60° = 21√3 cm<br>ar(△OPQ) = ½ × 21√3 × (21/2) = (441√3)/4<br>= 110.25 × 1.73 = <span class='bb-ans-pill'>190.73 cm²</span></div>",
            note: "Drawing OM perpendicular to PQ bisects both the 120° angle and chord PQ. Notice (441√3)/4 matches the 60° equilateral triangle formula (√3/4)r²!",
            speech: "Next, drop perpendicular O M from the centre to chord P Q. It splits the 120 degree angle into two 60 degree angles. So O M equals 21 by 2, and chord P Q equals 21 root 3. Triangle area is half times base times height, giving 441 root 3 by 4. Using root 3 as 1.73 gives 190.73 square centimetres."
          },
          {
            badge: "Step 3: Minor & Major Segment Areas",
            html: "<div class='bb-factor-box'><b>Minor segment</b> = 462 - 190.7325 = <span class='bb-ans-pill'>271.27 cm²</span><br><b>Full circle</b> = (22/7) × 441 = <b>1386 cm²</b><br><b>Major segment</b> = 1386 - 271.2675 = <span class='bb-ans-pill'>1114.73 cm²</span></div><div class='bb-sub-ans'>Final: 44 cm • 462 cm² • 190.73 cm² • 271.27 cm² • 1114.73 cm²</div>",
            note: "Always subtract the minor segment from the full circle (1386 cm²) to get the major segment — keep full decimals until rounding at the end!",
            speech: "Finally, subtract the triangle from the sector to get the minor segment: 462 minus 190.7325 equals 271.27 square centimetres. The full circle area is 1386 square centimetres. Subtract the minor segment from 1386 to get the major segment: 1114.73 square centimetres."
          }
        ]
      },
      {
        id: "c11_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. A rectangular grassy courtyard ABCD measures 48 m × 30 m. At corners A and B, two cows are tied with 7 m long ropes each. At corner C, a horse is tied with a 14 m long rope. At corner D, a rotating sprinkler sprays water up to 21 m covering a 60° sector inside the courtyard. (Use π = 22/7; verify no two regions overlap.)<br>(i) Find the total area grazed by the two cows.<br>(ii) Find the area grazed by the horse.<br>(iii) Find the area watered by the sprinkler and its outer curved arc length.<br>(iv) Find the remaining uncovered area of the courtyard.<br>(v) Find the cost of tiling the remaining area at ₹50 per m².",
        ans: "<div class='step-line'><b>Overlap check:</b> AB: 7+7=14 &lt; 48 • BC: 7+14=21 &lt; 30 • CD: 14+21=35 &lt; 48 • DA: 21+7=28 &lt; 30 ⇒ <b>zero overlap ✓</b>.</div><div class='step-line'><b>(i) Two cows (A &amp; B, quadrants of r = 7 m):</b><br>2 quadrants = 1 semicircle ⇒ ½ × (22/7) × 7² = ½ × 154 = <b>77 m²</b>.</div><div class='step-line'><b>(ii) Horse (C, quadrant of r = 14 m):</b><br>¼ × (22/7) × 14² = ¼ × 616 = <b>154 m²</b>.</div><div class='step-line'><b>(iii) Sprinkler (D, θ = 60°, r = 21 m):</b><br>Area = (60°/360°) × (22/7) × 21² = (1/6) × 1386 = <b>231 m²</b>.<br>Arc length = (1/6) × 2 × (22/7) × 21 = <b>22 m</b>.</div><div class='step-line'><b>(iv) Remaining uncovered area:</b><br>Courtyard area = 48 × 30 = <b>1440 m²</b>.<br>Total covered = 77 + 154 + 231 = <b>462 m²</b>.<br>Remaining = 1440 - 462 = <b>978 m²</b>.</div><div class='step-line'><b>(v) Tiling cost:</b><br>Cost = 978 × ₹50 = <b>₹48,900</b>.</div><span class='ans-box'>(i) 77 m² • (ii) 154 m² • (iii) 231 m², 22 m • (iv) 978 m² • (v) ₹48,900</span>",
        teacherNote: "Every corner of a rectangle is <b>90°</b> (a quadrant). Combining the two equal 7 m cow quadrants into one semicircle halves your work! And notice the quick multiple check: 77, 154, and 231 are literally 1×77, 2×77, 3×77 ⇒ sum = 6×77 = <b>462 m²</b>!",
        practice: { q: "A square park measures 40 m × 40 m with four horses tied at the four corners by 7 m ropes each (π = 22/7). Find the total grazed area and the remaining area.", ans: "4 quadrants = 1 full circle = (22/7)×49 = <b>154 m²</b>. Remaining = 1600 - 154 = <b>1446 m²</b>." },
        steps: [
          {
            badge: "Step 1: Verify Non-Overlap & Cows (A, B)",
            html: "<div class='bb-factor-box'>Edges: 7+7 &lt; 48, 7+14 &lt; 30, 14+21 &lt; 48, 21+7 &lt; 30 ✓<br>2 cows = 2 × (90°/360°)π(7²) = ½ × (22/7) × 49<br>= <span class='bb-ans-pill'>77 m²</span></div>",
            note: "Checking non-overlap first earns full conceptual credit! Two 90° quadrants of the same radius combine cleanly into one semicircle.",
            speech: "First confirm none of the sectors overlap along any edge of the 48 by 30 metre courtyard. At corners A and B, two 7 metre quadrants combine into one semicircle. Half times 22 by 7 times 49 gives 77 square metres grazed by the two cows."
          },
          {
            badge: "Step 2: Horse (C) & Sprinkler (D)",
            html: "<div class='bb-factor-box'><b>Horse (90°, r = 14 m):</b> ¼ × (22/7) × 196 = <span class='bb-ans-pill'>154 m²</span><br><b>Sprinkler (60°, r = 21 m):</b><br>Area = (1/6) × (22/7) × 441 = <span class='bb-ans-pill'>231 m²</span><br>Arc = (1/6) × 2 × (22/7) × 21 = <span class='bb-ans-pill'>22 m</span></div>",
            note: "Spot the neat pattern: 77, 154, and 231 are 1×, 2×, and 3× of 77 — making the total easy to check mentally!",
            speech: "At corner C, the horse grazes a quarter circle of radius 14 metres, giving 154 square metres. At corner D, the 60 degree sprinkler of radius 21 metres waters one-sixth of a circle, which is 231 square metres, with an outer curved arc of 22 metres."
          },
          {
            badge: "Step 3: Remaining Area & Tiling Cost",
            html: "<div class='bb-factor-box'>Courtyard = 48 × 30 = <b>1440 m²</b><br>Covered = 77 + 154 + 231 = <b>462 m²</b><br>Remaining = 1440 - 462 = <span class='bb-ans-pill'>978 m²</span><br>Cost = 978 × ₹50 = <span class='bb-ans-pill'>₹48,900</span></div><div class='bb-sub-ans'>Final: 77 m² • 154 m² • 231 m² (arc 22 m) • 978 m² • ₹48,900</div>",
            note: "Multiply 978 × 50 quickly as 978 × 100 ÷ 2 = 97,800 ÷ 2 = ₹48,900!",
            speech: "Now find the courtyard area: 48 times 30 equals 1440 square metres. Total covered area is 77 plus 154 plus 231, equal to 462 square metres. Subtracting leaves 978 square metres. Multiplying by 50 rupees per square metre gives a tiling cost of 48,900 rupees."
          }
        ]
      },
      {
        id: "c11_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. A sector OAB of a circle has perimeter 100 cm and area 616 cm². (Use π = 22/7 and √2 = 1.414.)<br>(i) Form a quadratic equation in radius r and find both possible values of r (and corresponding arc lengths l).<br>(ii) Taking the larger radius r = 28 cm, find the central angle θ.<br>(iii) Find the areas of the minor segment and the corresponding major segment.<br>(iv) Find the ratio of minor segment area to major segment area.<br>(v) Find the perimeter of the minor segment.",
        ans: "<div class='step-line'><b>(i) Quadratic in r:</b><br>Perimeter = 2r + l = 100 ⇒ <b>l = 100 - 2r</b>.<br>Area = ½lr = 616 ⇒ lr = 1232 ⇒ r(100 - 2r) = 1232.<br>2r² - 100r + 1232 = 0 ⇒ divide by 2: <b>r² - 50r + 616 = 0</b>.<br>Split middle term (-28 - 22 = -50; 28 × 22 = 616):<br>(r - 28)(r - 22) = 0 ⇒ <b>r = 28 cm (l = 44 cm)</b> OR <b>r = 22 cm (l = 56 cm)</b>.</div><div class='step-line'><b>(ii) Central angle θ (for r = 28 cm, l = 44 cm):</b><br>44 = (θ/360°) × 2 × (22/7) × 28 = (θ/360°) × 176.<br>θ = (44 × 360°) / 176 = 360° / 4 = <b>90°</b>.</div><div class='step-line'><b>(iii) Minor &amp; Major segments (r = 28 cm, θ = 90°):</b><br>ar(△OAB) = ½ × 28 × 28 = <b>392 cm²</b>.<br>Minor segment = 616 - 392 = <b>224 cm²</b>.<br>Full circle = (22/7) × 28² = <b>2464 cm²</b>.<br>Major segment = 2464 - 224 = <b>2240 cm²</b>.</div><div class='step-line'><b>(iv) Ratio of areas:</b><br>Minor : Major = 224 : 2240 = <b>1 : 10</b>!</div><div class='step-line'><b>(v) Perimeter of minor segment:</b><br>Chord AB = r√2 = 28 × 1.414 = <b>39.592 ≈ 39.59 cm</b>.<br>Perimeter = l + AB = 44 + 39.592 = <b>83.592 ≈ 83.59 cm</b>.</div><span class='ans-box'>r = 28 or 22 cm • θ = 90° • 224 &amp; 2240 cm² • Ratio 1:10 • P = 83.59 cm</span>",
        teacherNote: "<b>Standard 041 Synthesis Gem!</b> Links Quadratics (Ch 4) directly to Sectors &amp; Segments (Ch 11). Note that for r = 22 cm, l = 56 cm gives θ ≈ 145.8° &lt; 360°, so both radii are mathematically valid sectors! Also verify minor segment at 90°: (2/7)r² = (2/7)(784) = <b>224 cm² ✓</b>!",
        practice: { q: "A sector has perimeter 50 cm and area 154 cm². Form the quadratic in r, find both radii, and for the larger radius find θ and the minor segment area (π = 22/7).", ans: "r² - 25r + 154 = 0 ⇒ (r - 14)(r - 11) = 0 ⇒ <b>r = 14 cm (l = 22)</b> or <b>11 cm (l = 28)</b>. For r = 14 cm: <b>θ = 90°</b>, minor segment = 154 - 98 = <b>56 cm²</b>." },
        steps: [
          {
            badge: "Step 1: Form & Solve Quadratic in r",
            html: "<div class='bb-factor-box'>2r + l = 100 ⇒ <b>l = 100 - 2r</b><br>½lr = 616 ⇒ r(100 - 2r) = 1232<br><b>r² - 50r + 616 = 0</b><br>(r - 28)(r - 22) = 0</div><div class='bb-sub-ans'>r = 28 cm (l = 44 cm) &nbsp;or&nbsp; r = 22 cm (l = 56 cm)</div>",
            note: "Using A = ½lr turns the perimeter-and-area clue directly into a clean quadratic! Always check: 28 + 22 = 50 and 28 × 22 = 616.",
            speech: "First use the sector perimeter 2 r plus l equals 100 to write l equals 100 minus 2 r. Substitute into area equals half l r equals 616. Simplifying gives the quadratic r squared minus 50 r plus 616 equals 0. Factorising yields r equals 28 centimetres with arc 44, or r equals 22 centimetres with arc 56."
          },
          {
            badge: "Step 2: Central Angle θ (for r = 28 cm)",
            html: "<div class='bb-factor-box'>l = (θ/360°) × 2πr<br>44 = (θ/360°) × 2 × (22/7) × 28 = (θ/360°) × 176<br>θ = (44 × 360°)/176 = <span class='bb-ans-pill'>θ = 90°</span></div>",
            note: "Notice 44 is exactly one-fourth of 176, so the central angle is a clean 90° quadrant!",
            speech: "Taking r equal to 28 and l equal to 44, substitute into the arc length formula. The full circumference is 176 centimetres, and 44 is one-fourth of 176. So the central angle theta is 90 degrees."
          },
          {
            badge: "Step 3: Segments & Ratio",
            html: "<div class='bb-factor-box'>ar(△OAB) = ½ × 28 × 28 = <b>392 cm²</b><br>Minor segment = 616 - 392 = <span class='bb-ans-pill'>224 cm²</span><br>Full circle = (22/7) × 784 = <b>2464 cm²</b><br>Major segment = 2464 - 224 = <span class='bb-ans-pill'>2240 cm²</span><br>Ratio = 224 : 2240 = <span class='bb-ans-pill'>1 : 10</span></div>",
            note: "Shortcut check for 90° with π = 22/7: (2/7)r² = (2/7)×784 = 224 cm², and 224 × 10 = 2240 cm²!",
            speech: "For a 90 degree sector, the right triangle area is half times 28 times 28, which is 392 square centimetres. Minor segment equals 616 minus 392, equal to 224 square centimetres. Subtracting from the full circle area 2464 gives the major segment 2240 square centimetres. Their ratio is exactly 1 is to 10."
          },
          {
            badge: "Step 4: Perimeter of Minor Segment",
            html: "<div class='bb-factor-box'>Chord AB = r√2 = 28 × 1.414 = <b>39.592 cm</b><br>Perimeter = l + AB = 44 + 39.592 = <span class='bb-ans-pill'>83.59 cm</span></div><div class='bb-sub-ans'>Final: r = 28 or 22 cm • θ = 90° • 224 &amp; 2240 cm² • 1:10 • 83.59 cm</div>",
            note: "Remember: sector perimeter uses 2 radii (l + 2r = 100 cm), while segment perimeter uses the straight chord AB (l + AB ≈ 83.59 cm)!",
            speech: "Finally, in the right triangle O A B, the chord length equals 28 root 2, which is about 39.59 centimetres. Adding the arc length 44 gives the minor segment perimeter of 83.59 centimetres."
          }
        ]
      }
    ],
    mcqs: [
      { q: "Area of sector of angle p° and radius R:", options: ["(p/180)2πR", "(p/180)πR²", "(p/360)2πR", "(p/720)2πR²"], ans: 3, exp: "2/720 = 1/360." },
      { q: "Angle swept by minute hand in 5 minutes:", options: ["15°", "30°", "36°", "60°"], ans: 1, exp: "5 × 6° = 30°." },
      { q: "Perimeter & area of circle numerically equal ⇒ radius:", options: ["2 units", "π units", "4 units", "7 units"], ans: 0, exp: "2πr = πr² ⇒ r = 2." },
      { q: "Area of sector r = 6 cm, θ = 60° (π = 22/7):", options: ["132/7 cm²", "66/7 cm²", "132 cm²", "22 cm²"], ans: 0, exp: "(1/6)(22/7)(36)." },
      { q: "Area of quadrant with circumference 22 cm:", options: ["77/2 cm²", "77/4 cm²", "77/8 cm²", "77 cm²"], ans: 2, exp: "r=7/2; ¼πr²=77/8." },
      { q: "Minute hand 14 cm sweeps in 5 min:", options: ["154 cm²", "154/3 cm²", "77 cm²", "44 cm²"], ans: 1, exp: "(1/12)(616)=154/3." },
      { q: "Area of minor segment r=10 cm, θ=90° (π=3.14):", options: ["28.5 cm²", "50 cm²", "78.5 cm²", "235.5 cm²"], ans: 0, exp: "78.5 - 50 = 28.5." },
      { q: "Perimeter of semicircular protractor of diameter 14 cm:", options: ["22 cm", "36 cm", "44 cm", "77 cm"], ans: 1, exp: "22 + 14 = 36 cm." },
      { q: "Arc length r=21 cm, θ=60°:", options: ["11 cm", "22 cm", "44 cm", "66 cm"], ans: 1, exp: "(1/6)(132)=22 cm." },
      { q: "Area of sector with r=6 cm, arc length l=10 cm:", options: ["20 cm²", "30 cm²", "60 cm²", "15 cm²"], ans: 1, exp: "½lr = 30 cm²." },
      { q: "If circumferences are in ratio 2:3, areas are in ratio:", options: ["2:3", "3:2", "4:9", "√2:√3"], ans: 2, exp: "Square the ratio." },
      { q: "Radius of circle whose area = sum of areas of r=3, r=4:", options: ["5 cm", "6 cm", "7 cm", "12 cm"], ans: 0, exp: "3-4-5 triple." },
      { q: "Area of minor segment r=7 cm, θ=90° (π=22/7):", options: ["7 cm²", "14 cm²", "24.5 cm²", "38.5 cm²"], ans: 1, exp: "38.5 - 24.5 = 14." },
      { q: "3 horses at △ corners with 7 m non-overlapping ropes graze:", options: ["77 m²", "154 m²", "38.5 m²", "308 m²"], ans: 0, exp: "180° = semicircle = 77." },
      { q: "120° sector cut from circle; % remaining:", options: ["33.3%", "50%", "66.67%", "75%"], ans: 2, exp: "240/360 = 66⅔%." },
      { q: "Assertion (A): If the circumference and area of a circle are numerically equal, its diameter is 4 units. Reason (R): Equating 2πr = πr² gives r = 2 units, and diameter d = 2r.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "2πr = πr² ⇒ r = 2 ⇒ d = 2(2) = 4 units; R directly explains A." },
      { q: "Assertion (A): In a circle of radius 14 cm, the area of the minor segment for a 90° chord is 56 cm² (π = 22/7). Reason (R): Area of a minor segment equals minor sector area minus major segment area.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 2, exp: "Sector = 154 cm² and △OAB = 98 cm², so minor segment = 56 cm² (A true). Minor segment = sector − ar(△OAB), NOT major segment (R false)." }
    ]
  }
]);
