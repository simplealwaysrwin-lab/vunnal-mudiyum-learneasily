/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Part 3: Chapters 11 to 14
   Every question includes: 1. Step-by-Step Solution, 2. Teacher Explanation,
   3. Practice Same-Type Question (+ Blackboard steps & Quick Revision Sheet).
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  /* -------------------------------------------------------------------------
     CHAPTER 11: AREAS RELATED TO CIRCLES (Unit VI: Mensuration — 10 Marks)
     ------------------------------------------------------------------------- */
  {
    num: 11,
    id: "m10_ch11",
    unit: "Unit VI: Mensuration",
    unitMarks: 10,
    title: "Areas Related to Circles",
    summary: "Arc length, area of minor & major sectors, area of minor & major segments, and clock-hand / umbrella / wiper applications.",
    deletedNote: "Rationalised NCERT numbering: Old Ch 11 (Constructions) is completely removed, so Areas Related to Circles is now Ch 11.",
    formulas: [
      { title: "Length of an Arc", expr: "l = (θ / 360°) × 2πr" },
      { title: "Area of a Sector", expr: "A = (θ / 360°) × πr²  =  ½ × l × r" },
      { title: "Area of Minor Segment", expr: "Area of Sector - Area of corresponding ΔOAB" },
      { title: "Area of Major Sector / Segment", expr: "πr² - Area of Minor Sector / Segment" },
      { title: "Minute Hand Angle", expr: "360° in 60 min ⇒ 6° per minute" }
    ],
    revisionTable: [
      { topic: "Arc length", rule: "(θ / 360°) × 2πr (units: cm / m)" },
      { topic: "Sector area", rule: "(θ / 360°) × πr²  or  ½lr (units: cm² / m²)" },
      { topic: "Quadrant area", rule: "θ = 90° ⇒ ¼ πr²" },
      { topic: "Minor segment", rule: "Minor sector - Triangle OAB" },
      { topic: "Clock hands", rule: "Minute hand = 6°/min; Hour hand = 0.5°/min" }
    ],
    questions: [
      {
        id: "cbse_m_c11_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Find the angle swept by the minute hand of a clock in 10 minutes.",
        ans: "<div class='step-line'>In 60 minutes, minute hand completes 360°.<br>In 1 minute = 360°/60 = 6°.<br>In 10 minutes = 10 × 6° = <b>60°</b>.</div><span class='ans-box'>60°</span>",
        teacherNote: "Memorise <b>6° per minute</b> — it saves time on every clock question (5 min = 30°, 10 min = 60°, 15 min = 90°).",
        practice: { q: "Find the angle swept by the minute hand in 25 minutes.", ans: "25 × 6° = <b>150°</b>." },
        steps: [{ badge: "6° per min", html: "10 × 6° = <b>60°</b>" }]
      },
      {
        id: "cbse_m_c11_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. If the perimeter and the area of a circle are numerically equal, find its radius.",
        ans: "<div class='step-line'>2πr = πr² ⇒ divide by πr (r &gt; 0): <b>r = 2 units</b>.</div><span class='ans-box'>r = 2 units</span>",
        teacherNote: "Since radius r is always positive, cancelling πr from both sides is completely valid.",
        practice: { q: "Find the area of a semicircle of radius 7 cm (π = 22/7).", ans: "½ × (22/7) × 49 = <b>77 cm²</b>." },
        steps: [{ badge: "Equate Formulas", html: "2πr = πr² ⇒ <b>r = 2 units</b>" }]
      },
      {
        id: "cbse_m_c11_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. Find the area of a sector of radius 6 cm with angle 60° (π = 22/7).",
        ans: "<div class='step-line'>A = (60/360) × (22/7) × 6 × 6 = (1/6) × (22/7) × 36 = <b>132/7 cm²</b> (≈ 18.86 cm²).</div><span class='ans-box'>132/7 cm² ≈ 18.86 cm²</span>",
        teacherNote: "Always simplify θ/360° first! 60/360 = 1/6 cancels one 6 immediately.",
        practice: { q: "Find the area of a sector of radius 7 cm with angle 90° (π = 22/7).", ans: "(1/4) × (22/7) × 49 = <b>38.5 cm²</b>." },
        steps: [{ badge: "Sector Formula", html: "(60/360) × (22/7) × 36" }, { badge: "Answer", html: "<b>132/7 cm²</b> (≈ 18.86 cm²)" }]
      },
      {
        id: "cbse_m_c11_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. Find the area of a quadrant of a circle whose circumference is 22 cm (π = 22/7).",
        ans: "<div class='step-line'>2πr = 22 ⇒ 2 × (22/7) × r = 22 ⇒ <b>r = 7/2 cm</b> (3.5 cm).</div><div class='step-line'>Quadrant area = ¼ πr² = (1/4) × (22/7) × (7/2) × (7/2) = 77/8 = <b>9.625 cm²</b>.</div><span class='ans-box'>77/8 cm² = 9.625 cm²</span>",
        teacherNote: "Keep r as a fraction (7/2) instead of 3.5 so 7 cancels with 7 and 2 cancels with 22 effortlessly!",
        practice: { q: "If circumference is 44 cm, find the area of a quadrant (π = 22/7).", ans: "r = 7 cm ⇒ ¼ × 154 = <b>38.5 cm²</b>." },
        steps: [{ badge: "Find Radius", html: "2πr = 22 ⇒ r = 7/2 cm" }, { badge: "Quadrant Area", html: "¼ × (22/7) × 49/4 = <b>9.625 cm²</b>" }]
      },
      {
        id: "cbse_m_c11_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. Find the perimeter of a sector of a circle of radius 10.5 cm and central angle 60° (π = 22/7).",
        ans: "<div class='step-line'>Arc length l = (60/360) × 2 × (22/7) × 10.5 = (1/6) × 66 = <b>11 cm</b>.</div><div class='step-line'>Perimeter of sector = l + 2r = 11 + 2(10.5) = 11 + 21 = <b>32 cm</b>.</div><span class='ans-box'>32 cm</span>",
        teacherNote: "Trap alert! <b>Perimeter of a sector = arc length + 2 radii</b> (don't forget the two straight boundary edges!).",
        practice: { q: "Find the perimeter of a semicircle of radius 7 cm (π = 22/7).", ans: "πr + 2r = 22 + 14 = <b>36 cm</b>." },
        steps: [{ badge: "Arc Length", html: "l = 11 cm" }, { badge: "Add Two Radii", html: "11 + 21 = <b>32 cm</b>" }]
      },
      {
        id: "cbse_m_c11_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. In a circle of radius 21 cm, an arc subtends 60° at the centre. Find: (i) arc length, (ii) sector area (π = 22/7).",
        ans: "<div class='step-line'><b>(i)</b> l = (60/360) × 2 × (22/7) × 21 = (1/6) × 132 = <b>22 cm</b>.</div><div class='step-line'><b>(ii)</b> A = (60/360) × (22/7) × 21 × 21 = (1/6) × 1386 = <b>231 cm²</b>.</div><span class='ans-box'>l = 22 cm • Area = 231 cm²</span>",
        teacherNote: "Quick verification trick: once l is found, check <b>A = ½ × l × r</b> = ½ × 22 × 21 = 231 cm² ✓!",
        practice: { q: "For the same circle (r = 21 cm, θ = 60°), find the area of the minor segment (use √3 ≈ 1.73).", ans: "Equilateral Δ area = (√3/4)(21²) ≈ 190.73 cm² ⇒ Segment ≈ 231 - 190.73 = <b>40.27 cm²</b>." },
        steps: [{ badge: "Arc Length", html: "<b>l = 22 cm</b>" }, { badge: "Sector Area", html: "<b>A = 231 cm²</b>" }, { badge: "Check", html: "½ × 22 × 21 = 231 ✓" }]
      },
      {
        id: "cbse_m_c11_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. The minute hand of a clock is 14 cm long. Find the area swept by it in 5 minutes (π = 22/7).",
        ans: "<div class='step-line'>Angle in 5 min: θ = 5 × 6° = <b>30°</b>.</div><div class='step-line'>Area = (30/360) × (22/7) × 14 × 14 = (1/12) × 616 = <b>154/3 cm²</b> (≈ 51.33 cm²).</div><span class='ans-box'>154/3 cm² ≈ 51.33 cm²</span>",
        teacherNote: "The clock hand length acts as the <b>radius r</b> of the swept sector!",
        practice: { q: "Find the area swept by a 14 cm minute hand in 15 minutes (π = 22/7).", ans: "θ = 90° ⇒ ¼ × 616 = <b>154 cm²</b>." },
        steps: [{ badge: "Angle θ", html: "5 × 6° = 30°" }, { badge: "Sector Area", html: "(1/12) × 616 = <b>154/3 cm²</b>" }]
      },
      {
        id: "cbse_m_c11_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q8. An umbrella has 8 equally spaced ribs. Assuming it to be a flat circle of radius 45 cm, find the area between two consecutive ribs (π = 22/7).",
        ans: "<div class='step-line'>8 equal sectors ⇒ central angle θ = 360° / 8 = 45° (fraction = <b>1/8</b>).</div><div class='step-line'>Area = (1/8) × (22/7) × 45 × 45 = (11 × 2025) / 28 = <b>22275/28 cm²</b> (≈ 795.54 cm²).</div><span class='ans-box'>22275/28 cm² ≈ 795.54 cm²</span>",
        teacherNote: "Because there are 8 equal sectors, you can skip θ and write <b>(1/8)πr²</b> directly — much cleaner!",
        practice: { q: "A car has two non-overlapping wipers of blade length 25 cm sweeping 115°. Write the total swept area formula.", ans: "2 × (115/360) × π × 25² = (23/36) × 625π = <b>14375π/36 cm²</b>." },
        steps: [{ badge: "Sector Fraction", html: "1/8 of full circle" }, { badge: "Compute", html: "(1/8)(22/7)(2025) = <b>22275/28 cm²</b>" }]
      },
      {
        id: "cbse_m_c11_q9", part: "PART D – 5 MARK QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q9. A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the areas of the minor segment and major sector (π = 3.14).",
        ans: "<div class='step-line'>Minor sector = (90/360) × 3.14 × 10 × 10 = <b>78.5 cm²</b>.<br>Right ΔOAB area = ½ × 10 × 10 = <b>50 cm²</b>.</div><div class='step-line'><b>Minor segment</b> = 78.5 - 50 = <b>28.5 cm²</b>.<br><b>Major sector</b> = 314 - 78.5 = <b>235.5 cm²</b>.</div><span class='ans-box'>Minor segment = 28.5 cm² • Major sector = 235.5 cm²</span>",
        teacherNote: "Read whether the exam gives <b>π = 3.14</b> or <b>π = 22/7</b>! Using the wrong π gives slightly different decimals.",
        practice: { q: "Find the major segment area for the same circle.", ans: "314 - 28.5 = <b>285.5 cm²</b>." },
        steps: [{ badge: "Minor Sector", html: "78.5 cm²" }, { badge: "Triangle OAB", html: "50 cm²" }, { badge: "Minor Segment", html: "78.5 - 50 = <b>28.5 cm²</b>" }, { badge: "Major Sector", html: "314 - 78.5 = <b>235.5 cm²</b>" }]
      },
      {
        id: "cbse_m_c11_q10", part: "PART D – 5 MARK QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "standard",
        q: "Q10. A horse is tied to a peg at one corner of a square grass field of side 15 m with a 5 m rope (π = 3.14).<br>(i) Find the area in which the horse can graze.<br>(ii) Find the increase in grazing area if the rope is increased to 10 m.",
        ans: "<div class='step-line'>Corner angle of a square = 90° (quadrant).</div><div class='step-line'><b>(i)</b> Area (r = 5 m) = ¼ × 3.14 × 25 = <b>19.625 m²</b>.</div><div class='step-line'><b>(ii)</b> Area (r = 10 m) = ¼ × 3.14 × 100 = <b>78.5 m²</b>.<br>Increase = 78.5 - 19.625 = <b>58.875 m²</b>.</div><span class='ans-box'>(i) 19.625 m² • (ii) +58.875 m²</span>",
        teacherNote: "Doubling the rope from 5 m to 10 m makes the area <b>4 times larger</b> (78.5 = 4 × 19.625), so the increase is 3 times the original area!",
        practice: { q: "If a horse is tied at the corner of a square field with a 7 m rope (π = 22/7), find the grazing area.", ans: "¼ × (22/7) × 49 = <b>38.5 m²</b>." },
        steps: [{ badge: "r = 5 m", html: "¼ × 3.14 × 25 = <b>19.625 m²</b>" }, { badge: "r = 10 m", html: "¼ × 3.14 × 100 = 78.5 m²" }, { badge: "Increase", html: "78.5 - 19.625 = <b>58.875 m²</b>" }]
      }
    ],
    mcqs: [
      { q: "Area of sector of angle p° and radius R:", options: ["(p/180)×2πR", "(p/180)×πR²", "(p/360)×2πR", "(p/720)×2πR²"], ans: 3, exp: "(p/720)×2πR² = (p/360)×πR²." },
      { q: "Angle swept by minute hand in 10 min:", options: ["30°", "45°", "60°", "90°"], ans: 2, exp: "10 × 6° = 60°." },
      { q: "If perimeter = area of a circle, radius is:", options: ["2 units", "π units", "4 units", "7 units"], ans: 0, exp: "2πr = πr² ⇒ r = 2." },
      { q: "Area of quadrant of radius 7 cm (π=22/7):", options: ["38.5 cm²", "77 cm²", "154 cm²", "19.25 cm²"], ans: 0, exp: "¼ × 154 = 38.5 cm²." },
      { q: "Arc length of 90° sector, r = 14 cm (π=22/7):", options: ["11 cm", "22 cm", "44 cm", "88 cm"], ans: 1, exp: "¼ × 88 = 22 cm." },
      { q: "In a circle of radius r, central angle of a semicircle is:", options: ["90°", "120°", "180°", "360°"], ans: 2, exp: "Half of 360° = 180°." },
      { q: "Area of a minor sector is 1/6 of the circle. Its central angle is:", options: ["30°", "45°", "60°", "90°"], ans: 2, exp: "360° / 6 = 60°." },
      { q: "If radius is halved, the area of a circle becomes:", options: ["Half", "One-fourth", "Double", "Four times"], ans: 1, exp: "(½)² = ¼." },
      { q: "Number of sectors formed by 4 equally spaced diameters:", options: ["4", "6", "8", "12"], ans: 2, exp: "Each diameter has 2 radii ⇒ 8 sectors." },
      { q: "Formula for area of sector using arc length l and radius r:", options: ["lr", "½lr", "2lr", "lr²"], ans: 1, exp: "A = ½ × l × r." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 12: SURFACE AREAS AND VOLUMES (Unit VI: Mensuration)
     ------------------------------------------------------------------------- */
  {
    num: 12,
    id: "m10_ch12",
    unit: "Unit VI: Mensuration",
    unitMarks: 10,
    title: "Surface Areas and Volumes",
    summary: "Surface areas and volumes of combinations of solids: cube, cuboid, cylinder, cone, sphere, and hemisphere.",
    deletedNote: "Removed from NCERT: Conversion of solids from one shape to another, and Frustum of a cone.",
    formulas: [
      { title: "Cylinder", expr: "CSA = 2πrh • TSA = 2πr(r + h) • V = πr²h" },
      { title: "Cone (l = √(r² + h²))", expr: "CSA = πrl • TSA = πr(l + r) • V = (1/3)πr²h" },
      { title: "Sphere", expr: "SA = 4πr² • V = (4/3)πr³" },
      { title: "Hemisphere", expr: "CSA = 2πr² • TSA = 3πr² • V = (2/3)πr³" },
      { title: "Cube & Cuboid", expr: "Cube: TSA=6a², V=a³ • Cuboid: TSA=2(lb+bh+hl), V=lbh" }
    ],
    revisionTable: [
      { topic: "Surface area of combined solids", rule: "ADD only visible outer surfaces (subtract hidden joints!)" },
      { topic: "Volume of combined solids", rule: "Simply ADD volumes (subtract for hollowed-out cavities)" },
      { topic: "Slant height of cone", rule: "l = √(r² + h²)" },
      { topic: "Solid hemisphere TSA", rule: "3πr² (curved 2πr² + flat circle πr²)" },
      { topic: "Factor πr first", rule: "Avoid multiplying π twice — factor out πr first!" }
    ],
    questions: [
      {
        id: "cbse_m_c12_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Write the ratio of the volume of a cone to a cylinder of the same base radius and height.",
        ans: "<div class='step-line'>[(1/3)πr²h] : [πr²h] = <b>1 : 3</b>.</div><span class='ans-box'>1 : 3</span>",
        teacherNote: "Three cones fill one cylinder of the exact same radius and height!",
        practice: { q: "If a cylinder has volume 90 cm³, what is the volume of a cone of the same base and height?", ans: "90 ÷ 3 = <b>30 cm³</b>." },
        steps: [{ badge: "Compare Volumes", html: "(1/3)πr²h : πr²h = <b>1 : 3</b>" }]
      },
      {
        id: "cbse_m_c12_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. If the radius of a sphere is doubled, by what factor does its surface area increase?",
        ans: "<div class='step-line'>New SA = 4π(2r)² = 4(4πr²) = <b>4 times</b> the original.</div><span class='ans-box'>4 times (volume becomes 8 times)</span>",
        teacherNote: "Area scales with the <b>square</b> (2² = 4); Volume scales with the <b>cube</b> (2³ = 8)!",
        practice: { q: "If the edge of a cube is tripled, how many times larger does its volume become?", ans: "3³ = <b>27 times</b>." },
        steps: [{ badge: "Scale Factor", html: "SA ∝ r² ⇒ 2² = <b>4 times</b>" }]
      },
      {
        id: "cbse_m_c12_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. Two cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.",
        ans: "<div class='step-line'>a³ = 64 ⇒ <b>a = 4 cm</b>. Cuboid dimensions: l = 8 cm, b = 4 cm, h = 4 cm.</div><div class='step-line'>TSA = 2(8×4 + 4×4 + 4×8) = 2(32 + 16 + 32) = 2 × 80 = <b>160 cm²</b>.</div><span class='ans-box'>160 cm²</span>",
        teacherNote: "Why is it 160 cm² and NOT 2 × 96 = 192 cm²? Because two faces (16 cm² each) are glued together inside and hidden!",
        practice: { q: "Three cubes of side 3 cm are joined in a row. Find the TSA of the cuboid.", ans: "l = 9, b = 3, h = 3 ⇒ 2(27 + 9 + 27) = <b>126 cm²</b>." },
        steps: [{ badge: "Find Edge & Cuboid", html: "a = 4 ⇒ l=8, b=4, h=4" }, { badge: "TSA", html: "2(32 + 16 + 32) = <b>160 cm²</b>" }]
      },
      {
        id: "cbse_m_c12_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. A vessel is a hollow hemisphere mounted by a hollow cylinder. Diameter = 14 cm, total height = 13 cm. Find the inner surface area (π = 22/7).",
        ans: "<div class='step-line'>Radius r = 7 cm; cylinder height h = 13 - 7 = 6 cm.</div><div class='step-line'>Inner SA = 2πrh + 2πr² = 2πr(h + r) = 2 × (22/7) × 7 × (6 + 7) = 44 × 13 = <b>572 cm²</b>.</div><span class='ans-box'>572 cm²</span>",
        teacherNote: "Notice the total height (13 cm) INCLUDES the hemisphere's radius (7 cm) — always subtract r to get cylinder height h = 6 cm!",
        practice: { q: "For the same vessel, if total height is 17 cm and diameter is 14 cm, find inner SA.", ans: "h = 10 ⇒ 44 × (10 + 7) = <b>748 cm²</b>." },
        steps: [{ badge: "Dimensions", html: "r = 7 cm, h = 13 - 7 = 6 cm" }, { badge: "Factor 2πr", html: "44 × 13 = <b>572 cm²</b>" }]
      },
      {
        id: "cbse_m_c12_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. Find the volume of the largest cone that can be cut out of a cube of edge 7 cm (π = 22/7).",
        ans: "<div class='step-line'>r = 7/2 = 3.5 cm, h = 7 cm.</div><div class='step-line'>V = (1/3) × (22/7) × (7/2) × (7/2) × 7 = 539/6 ≈ <b>89.83 cm³</b>.</div><span class='ans-box'>539/6 cm³ ≈ 89.83 cm³</span>",
        teacherNote: "The cone's <b>diameter</b> (not radius!) equals the cube's edge 7 cm, so r = 3.5 cm!",
        practice: { q: "Find the volume of the largest sphere that fits inside a cube of edge 6 cm (leave in terms of π).", ans: "r = 3 ⇒ (4/3)π(27) = <b>36π cm³</b>." },
        steps: [{ badge: "Dimensions", html: "r = 7/2 cm, h = 7 cm" }, { badge: "Volume", html: "539/6 ≈ <b>89.83 cm³</b>" }]
      },
      {
        id: "cbse_m_c12_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. A solid consists of a cone on a hemisphere (both r = 1 cm, cone height h = 1 cm). Find its volume in terms of π.",
        ans: "<div class='step-line'>V = (1/3)πr²h + (2/3)πr³ = (1/3)π(1) + (2/3)π(1) = (3/3)π = <b>π cm³</b>.</div><span class='ans-box'>π cm³</span>",
        teacherNote: "1/3 + 2/3 = 1 — whenever r = h for a cone on a hemisphere, the combined volume equals a single πr³!",
        practice: { q: "If both radii and cone height equal 3 cm, find the total volume in terms of π.", ans: "π(3³) = <b>27π cm³</b>." },
        steps: [{ badge: "Add Volumes", html: "(1/3)π + (2/3)π = <b>π cm³</b>" }]
      },
      {
        id: "cbse_m_c12_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q7. A medicine capsule is a cylinder with two hemispheres at its ends. Length = 14 mm, diameter = 5 mm. Find its surface area (π = 22/7).",
        ans: "<div class='step-line'>r = 2.5 mm; cylinder length h = 14 - 2(2.5) = <b>9 mm</b>.</div><div class='step-line'>SA = 2πrh + 4πr² = 2πr(h + 2r) = 2 × (22/7) × 2.5 × (9 + 5) = 2 × 22 × 2.5 × 2 = <b>220 mm²</b>.</div><span class='ans-box'>220 mm²</span>",
        teacherNote: "Two hemispheres together make <b>one full sphere (4πr²)</b>, and subtracting BOTH radii (2.5 + 2.5 = 5 mm) gives the cylinder length h = 9 mm!",
        practice: { q: "Find the volume of the same capsule in terms of π.", ans: "π(2.5)²(9) + (4/3)π(2.5)³ = 6.25π(9 + 10/3) = <b>231.25π/3 mm³</b>." },
        steps: [{ badge: "Dimensions", html: "r = 2.5 mm, h = 9 mm" }, { badge: "Factor 2πr", html: "2 × (22/7) × 2.5 × 14 = <b>220 mm²</b>" }]
      },
      {
        id: "cbse_m_c12_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q8. A cubical block of side 7 cm is surmounted by a hemisphere. What is the greatest diameter of the hemisphere? Find the surface area of the solid (π = 22/7).",
        ans: "<div class='step-line'>Greatest diameter = side of cube = <b>7 cm</b> ⇒ r = 3.5 cm.</div><div class='step-line'>SA = Cube TSA - Circle base + Hemisphere CSA = 6a² + πr²<br>= 6(49) + (22/7)(3.5)(3.5) = 294 + 38.5 = <b>332.5 cm²</b>.</div><span class='ans-box'>Diameter = 7 cm • SA = 332.5 cm²</span>",
        teacherNote: "Shortcut formula: -πr² + 2πr² simplifies to <b>+πr²</b>! So total SA = 6a² + πr².",
        practice: { q: "If a hemispherical depression is cut out instead of mounted on top of the 7 cm cube, find its SA.", ans: "Same exposed area: 6a² - πr² + 2πr² = <b>332.5 cm²</b>!" },
        steps: [{ badge: "Max Diameter", html: "<b>7 cm</b> (r = 3.5 cm)" }, { badge: "Surface Area", html: "294 + 38.5 = <b>332.5 cm²</b>" }]
      },
      {
        id: "cbse_m_c12_q9", part: "PART D – 5 MARK QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q9. A toy is a cone of radius 3.5 cm mounted on a hemisphere of the same radius. Total height is 15.5 cm. Find the total surface area of the toy (π = 22/7).",
        ans: "<div class='step-line'>Cone height h = 15.5 - 3.5 = <b>12 cm</b>.<br>Slant height l = √(3.5² + 12²) = √(12.25 + 144) = √156.25 = <b>12.5 cm</b>.</div><div class='step-line'>TSA = πrl + 2πr² = πr(l + 2r) = (22/7) × 3.5 × (12.5 + 7) = 11 × 19.5 = <b>214.5 cm²</b>.</div><span class='ans-box'>214.5 cm²</span>",
        teacherNote: "Recognise (3.5, 12, 12.5) = half of the classic (7, 24, 25) Pythagorean triple! Instant check on slant height!",
        practice: { q: "If the toy had radius 7 cm and cone height 24 cm, find its TSA (π = 22/7).", ans: "l = 25 ⇒ 22 × (25 + 14) = 22 × 39 = <b>858 cm²</b>." },
        steps: [{ badge: "Height & Slant Height", html: "h = 12 cm, l = 12.5 cm" }, { badge: "TSA", html: "11 × 19.5 = <b>214.5 cm²</b>" }]
      },
      {
        id: "cbse_m_c12_q10", part: "PART D – 5 MARK QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q10. From a solid cylinder of height 2.4 cm and diameter 1.4 cm, a conical cavity of the same height and diameter is hollowed out. Find the total surface area of the remaining solid (to nearest cm², π = 22/7).",
        ans: "<div class='step-line'>r = 0.7 cm, h = 2.4 cm ⇒ l = √(0.7² + 2.4²) = √6.25 = <b>2.5 cm</b>.</div><div class='step-line'>TSA = CSA(cylinder) + Base circle + CSA(cone) = 2πrh + πr² + πrl = πr(2h + r + l)</div><div class='step-line'>= (22/7) × 0.7 × (4.8 + 0.7 + 2.5) = 2.2 × 8 = <b>17.6 cm² ≈ 18 cm²</b>.</div><span class='ans-box'>17.6 cm² ≈ 18 cm²</span>",
        teacherNote: "Hollowing out a cavity <b>ADDS</b> the inside cone wall area (πrl) — it does NOT subtract it! Only the volume is subtracted.",
        practice: { q: "Find the remaining volume of the cylinder after removing the conical cavity.", ans: "(2/3)πr²h = (2/3)(22/7)(0.49)(2.4) = <b>2.464 cm³</b>." },
        steps: [{ badge: "Slant Height", html: "l = √(0.49 + 5.76) = 2.5 cm" }, { badge: "Add 3 Surfaces", html: "2.2 × (4.8 + 0.7 + 2.5) = <b>17.6 cm²</b>" }]
      }
    ],
    mcqs: [
      { q: "Cone : Cylinder volume ratio (same r, h):", options: ["1 : 2", "1 : 3", "3 : 1", "2 : 3"], ans: 1, exp: "1/3 : 1 = 1 : 3." },
      { q: "TSA of a solid hemisphere of radius r:", options: ["2πr²", "3πr²", "4πr²", "(2/3)πr³"], ans: 1, exp: "2πr² + πr² = 3πr²." },
      { q: "Volume of largest cone in a 7 cm cube (π=22/7):", options: ["89.83 cm³", "147 cm³", "179.67 cm³", "343 cm³"], ans: 0, exp: "539/6 ≈ 89.83 cm³." },
      { q: "Doubling a sphere's radius multiplies its SA by:", options: ["2", "3", "4", "8"], ans: 2, exp: "2² = 4." },
      { q: "Visible SA of cylinder + hemisphere on top (with base):", options: ["2πrh+3πr²", "2πrh+2πr²", "πrh+3πr²", "2πrh+4πr²"], ans: 0, exp: "2πrh + πr² + 2πr²." },
      { q: "Slant height of cone with r = 6 cm, h = 8 cm:", options: ["10 cm", "12 cm", "14 cm", "7 cm"], ans: 0, exp: "√(36 + 64) = 10 cm." },
      { q: "Volume of a hemisphere of radius r:", options: ["(4/3)πr³", "(2/3)πr³", "2πr³", "3πr²"], ans: 1, exp: "Half of (4/3)πr³." },
      { q: "CSA of a cylinder with r = 7 cm, h = 10 cm (π=22/7):", options: ["220 cm²", "440 cm²", "1540 cm²", "748 cm²"], ans: 1, exp: "2 × 22 × 10 = 440 cm²." },
      { q: "Ratio of sphere volume to cube volume (edge = 2r):", options: ["π : 6", "π : 3", "2π : 3", "π : 4"], ans: 0, exp: "(4/3)πr³ / (8r³) = π/6." },
      { q: "If a cone has r = 3, l = 5, its height h is:", options: ["2", "3", "4", "√34"], ans: 2, exp: "√(25 - 9) = 4." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 13: STATISTICS (Unit VII: Statistics & Probability — 11 Marks)
     ------------------------------------------------------------------------- */
  {
    num: 13,
    id: "m10_ch13",
    unit: "Unit VII: Statistics & Probability",
    unitMarks: 11,
    title: "Statistics",
    summary: "Mean (Direct, Assumed Mean, Step-Deviation), Mode, Median of grouped data, missing frequencies, and the empirical relation.",
    deletedNote: "Removed from NCERT: Ogives / Cumulative Frequency Curves.",
    formulas: [
      { title: "Mean (Direct Method)", expr: "x̄ = Σfᵢxᵢ / Σfᵢ" },
      { title: "Mean (Assumed Mean)", expr: "x̄ = a + (Σfᵢdᵢ / Σfᵢ), dᵢ = xᵢ - a" },
      { title: "Mean (Step-Deviation)", expr: "x̄ = a + h × (Σfᵢuᵢ / Σfᵢ), uᵢ = (xᵢ - a)/h" },
      { title: "Mode of Grouped Data", expr: "Mode = l + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h" },
      { title: "Median of Grouped Data", expr: "Median = l + [(n/2 - cf) / f] × h" },
      { title: "Empirical Relationship", expr: "3 Median = Mode + 2 Mean" }
    ],
    revisionTable: [
      { topic: "Class mark xᵢ", rule: "(Lower limit + Upper limit) / 2" },
      { topic: "Modal class", rule: "Class with HIGHEST frequency (f₁)" },
      { topic: "Median class", rule: "First class with cf ≥ n/2 (use PREVIOUS cf in formula!)" },
      { topic: "Continuous classes", rule: "If gaps exist (e.g. 1–10, 11–20), adjust by ±0.5 first!" },
      { topic: "Empirical rule", rule: "3 Median = Mode + 2 Mean" }
    ],
    questions: [
      {
        id: "cbse_m_c13_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Find the class mark of the class interval 25–35.",
        ans: "<div class='step-line'>Class mark = (25 + 35) / 2 = 60 / 2 = <b>30</b>.</div><span class='ans-box'>30</span>",
        teacherNote: "Class mark is simply the midpoint of the interval — average the two limits.",
        practice: { q: "Find the class mark of 10–25.", ans: "(10 + 25)/2 = <b>17.5</b>." },
        steps: [{ badge: "Midpoint", html: "(25 + 35)/2 = <b>30</b>" }]
      },
      {
        id: "cbse_m_c13_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. For 10–20 (f=4), 20–30 (f=9), 30–40 (f=6), identify the modal class and values of f₀, f₁, f₂.",
        ans: "<div class='step-line'>Highest frequency = 9 ⇒ modal class = <b>20–30</b>.<br>f₀ = 4, f₁ = 9, f₂ = 6.</div><span class='ans-box'>Modal class 20–30 • f₀=4, f₁=9, f₂=6</span>",
        teacherNote: "Order trick: <b>f₀ (before) → f₁ (modal) → f₂ (after)</b>!",
        practice: { q: "What is the class size h of 20–30?", ans: "30 - 20 = <b>10</b>." },
        steps: [{ badge: "Identify", html: "f₁ = 9 (modal 20–30), f₀ = 4, f₂ = 6" }]
      },
      {
        id: "cbse_m_c13_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. If the mean and mode of a distribution are 26 and 29, find its median.",
        ans: "<div class='step-line'>3 Median = Mode + 2 Mean = 29 + 2(26) = 29 + 52 = 81.<br>Median = 81 / 3 = <b>27</b>.</div><span class='ans-box'>Median = 27</span>",
        teacherNote: "Memory trick: <b>3 Median = Mode + 2 Mean</b> (notice alphabetical-like 3, 1, 2: 'Three medians make one mode and two means').",
        practice: { q: "If Median = 15 and Mean = 12, find the Mode.", ans: "Mode = 3(15) - 2(12) = 45 - 24 = <b>21</b>." },
        steps: [{ badge: "Formula", html: "3 Median = 29 + 52 = 81" }, { badge: "Divide by 3", html: "<b>Median = 27</b>" }]
      },
      {
        id: "cbse_m_c13_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. If the mean of x, x + 2, x + 4, x + 6, x + 8 is 11, find x.",
        ans: "<div class='step-line'>Mean = (5x + 20) / 5 = x + 4 = 11 ⇒ <b>x = 7</b>.</div><span class='ans-box'>x = 7</span>",
        teacherNote: "For evenly spaced data (an AP), the mean equals the <b>middle term</b> (x + 4) directly!",
        practice: { q: "Find the mean of the first 5 prime numbers.", ans: "(2 + 3 + 5 + 7 + 11)/5 = 28/5 = <b>5.6</b>." },
        steps: [{ badge: "Middle Term", html: "x + 4 = 11 ⇒ <b>x = 7</b>" }]
      },
      {
        id: "cbse_m_c13_q5", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q5. Find the mode:<br><div class='table-scroll'><table class='cbse-table'><tr><th>Class</th><td>10–25</td><td>25–40</td><td>40–55</td><td>55–70</td><td>70–85</td></tr><tr><th>Freq</th><td>2</td><td>3</td><td>7</td><td>6</td><td>6</td></tr></table></div>",
        ans: "<div class='step-line'>Highest f = 7 ⇒ modal class <b>40–55</b> (l = 40, h = 15, f₁ = 7, f₀ = 3, f₂ = 6).</div><div class='step-line'>Mode = 40 + [(7 - 3)/(14 - 3 - 6)] × 15 = 40 + (4/5) × 15 = 40 + 12 = <b>52</b>.</div><span class='ans-box'>Mode = 52</span>",
        teacherNote: "Sanity check: Mode MUST lie inside the modal class (40–55). Here 52 is inside 40–55 ✓!",
        practice: { q: "In class 5–15 (6), 15–25 (11), 25–35 (21), 35–45 (23), 45–55 (14), find the mode.", ans: "l=35, h=10, f₁=23, f₀=21, f₂=14 ⇒ 35 + (2/11)×10 ≈ <b>36.82</b>." },
        steps: [{ badge: "Modal Class", html: "40–55 (l=40, h=15, f₁=7, f₀=3, f₂=6)" }, { badge: "Compute", html: "40 + 12 = <b>52</b>" }]
      },
      {
        id: "cbse_m_c13_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q6. Find the mean using the Assumed Mean Method (a = 25):<br><div class='table-scroll'><table class='cbse-table'><tr><th>Class</th><td>0–10</td><td>10–20</td><td>20–30</td><td>30–40</td><td>40–50</td></tr><tr><th>Freq</th><td>5</td><td>8</td><td>15</td><td>16</td><td>6</td></tr></table></div>",
        ans: "<div class='step-line'>xᵢ: 5, 15, 25, 35, 45 ⇒ dᵢ = xᵢ - 25: -20, -10, 0, +10, +20.</div><div class='step-line'>fᵢdᵢ: -100, -80, 0, +160, +120 ⇒ Σfᵢdᵢ = <b>+100</b>; Σfᵢ = 50.</div><div class='step-line'>Mean = a + Σfᵢdᵢ / Σfᵢ = 25 + 100/50 = 25 + 2 = <b>27</b>.</div><span class='ans-box'>Mean = 27</span>",
        teacherNote: "Choosing the middle class mark (a = 25) makes positive and negative deviations cancel cleanly!",
        practice: { q: "In the Step-Deviation method with h = 10 and a = 25, what is Σfᵢuᵢ for this data?", ans: "uᵢ = dᵢ/10 ⇒ Σfᵢuᵢ = 100/10 = <b>10</b>; Mean = 25 + 10(10/50) = 27." },
        steps: [{ badge: "Find dᵢ = xᵢ - 25", html: "-20, -10, 0, 10, 20" }, { badge: "Compute Mean", html: "25 + 100/50 = <b>27</b>" }]
      },
      {
        id: "cbse_m_c13_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q7. The mean of the following distribution is 18. Find the missing frequency f:<br><div class='table-scroll'><table class='cbse-table'><tr><th>xᵢ</th><td>12</td><td>14</td><td>16</td><td>18</td><td>20</td><td>22</td><td>24</td></tr><tr><th>fᵢ</th><td>7</td><td>6</td><td>9</td><td>13</td><td>f</td><td>5</td><td>4</td></tr></table></div>",
        ans: "<div class='step-line'>Σfᵢ = 44 + f; Σfᵢxᵢ = 84 + 84 + 144 + 234 + 20f + 110 + 96 = <b>752 + 20f</b>.</div><div class='step-line'>18 = (752 + 20f) / (44 + f) ⇒ 792 + 18f = 752 + 20f ⇒ 2f = 40 ⇒ <b>f = 20</b>.</div><span class='ans-box'>f = 20</span>",
        teacherNote: "Missing frequency questions are guaranteed board hits! Multiply (Mean × Σfᵢ) carefully across both 44 and f.",
        practice: { q: "If Σfᵢ = 20 + p, Σfᵢxᵢ = 310 + 15p, and Mean = 15.4, find p.", ans: "308 + 15.4p = 310 + 15p ⇒ 0.4p = 2 ⇒ <b>p = 5</b>." },
        steps: [{ badge: "Totals", html: "Σf = 44 + f; Σfx = 752 + 20f" }, { badge: "Solve", html: "792 + 18f = 752 + 20f ⇒ <b>f = 20</b>" }]
      },
      {
        id: "cbse_m_c13_q8", part: "PART D – 5 MARK QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q8. Find the mean by the Direct Method:<br><div class='table-scroll'><table class='cbse-table'><tr><th>Class</th><td>0–10</td><td>10–20</td><td>20–30</td><td>30–40</td><td>40–50</td></tr><tr><th>Freq</th><td>5</td><td>8</td><td>15</td><td>16</td><td>6</td></tr></table></div>",
        ans: "<div class='step-line'>xᵢ: 5, 15, 25, 35, 45<br>fᵢxᵢ: 25, 120, 375, 560, 270</div><div class='step-line'>Σfᵢ = 50, Σfᵢxᵢ = 1350 ⇒ Mean x̄ = 1350 / 50 = <b>27</b>.</div><span class='ans-box'>Mean = 27</span>",
        teacherNote: "Double-check Σfᵢxᵢ by adding top-to-bottom AND bottom-to-top — one tiny addition slip ruins a 5-mark table!",
        practice: { q: "Find the mean of 0–2 (1), 2–4 (2), 4–6 (1), 6–8 (5), 8–10 (6), 10–12 (2), 12–14 (3).", ans: "Σfx = 162, Σf = 20 ⇒ <b>8.1</b>." },
        steps: [{ badge: "Class Marks xᵢ", html: "5, 15, 25, 35, 45" }, { badge: "fᵢxᵢ & Sum", html: "Σfx = 1350, Σf = 50" }, { badge: "Divide", html: "<b>Mean = 27</b>" }]
      },
      {
        id: "cbse_m_c13_q9", part: "PART D – 5 MARK QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q9. Find the median of:<br><div class='table-scroll'><table class='cbse-table'><tr><th>Class</th><td>0–10</td><td>10–20</td><td>20–30</td><td>30–40</td><td>40–50</td></tr><tr><th>Freq</th><td>5</td><td>8</td><td>20</td><td>15</td><td>7</td></tr></table></div>",
        ans: "<div class='step-line'>cf: 5, 13, <b>33</b>, 48, 55 ⇒ n = 55 ⇒ n/2 = 27.5.</div><div class='step-line'>Median class = <b>20–30</b> (l = 20, h = 10, f = 20, preceding cf = 13).</div><div class='step-line'>Median = 20 + [(27.5 - 13)/20] × 10 = 20 + 7.25 = <b>27.25</b>.</div><span class='ans-box'>Median = 27.25</span>",
        teacherNote: "<b>#1 Median mistake:</b> plugging in cf = 33 instead of the <b>PRECEDING</b> cf = 13! Always circle the row ABOVE the median class for cf.",
        practice: { q: "Verify that the final cf (55) equals Σfᵢ.", ans: "5 + 8 + 20 + 15 + 7 = <b>55 ✓</b>." },
        steps: [{ badge: "Find n/2", html: "n = 55 ⇒ n/2 = 27.5 ⇒ class <b>20–30</b>" }, { badge: "Formula", html: "20 + [(27.5 - 13)/20] × 10 = <b>27.25</b>" }]
      },
      {
        id: "cbse_m_c13_q10", part: "PART D – 5 MARK QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q10. If the median of the following distribution is 28.5 and total frequency is 60, find x and y:<br><div class='table-scroll'><table class='cbse-table'><tr><th>Class</th><td>0–10</td><td>10–20</td><td>20–30</td><td>30–40</td><td>40–50</td><td>50–60</td></tr><tr><th>Freq</th><td>5</td><td>x</td><td>20</td><td>15</td><td>y</td><td>5</td></tr></table></div>",
        ans: "<div class='step-line'>Total: 45 + x + y = 60 ⇒ <b>x + y = 15</b> ... (1)</div><div class='step-line'>Median 28.5 lies in <b>20–30</b> (l = 20, h = 10, f = 20, preceding cf = 5 + x, n/2 = 30).</div><div class='step-line'>28.5 = 20 + [(30 - (5 + x))/20] × 10 ⇒ 8.5 = (25 - x)/2 ⇒ 17 = 25 - x ⇒ <b>x = 8</b>.</div><div class='step-line'>From (1): y = 15 - 8 = <b>7</b>.</div><span class='ans-box'>x = 8, y = 7</span>",
        teacherNote: "Because Median (28.5) is GIVEN, use it to spot the median class (20–30) directly — no guessing needed! Check: 8 + 7 = 15 ✓.",
        practice: { q: "In the table above, what is the cumulative frequency up to class 30–40 after substituting x = 8?", ans: "5 + 8 + 20 + 15 = <b>48</b>." },
        steps: [{ badge: "Sum Equation", html: "x + y = 15" }, { badge: "Use Median = 28.5", html: "8.5 = (25 - x)/2 ⇒ <b>x = 8</b>" }, { badge: "Find y", html: "<b>y = 7</b>" }]
      }
    ],
    mcqs: [
      { q: "Empirical relation among Mean, Median, Mode:", options: ["3 Median = Mode + 2 Mean", "3 Mean = Mode + 2 Median", "Mode = 3 Mean - 2 Median", "Median = Mode + Mean"], ans: 0, exp: "3 Median = Mode + 2 Mean." },
      { q: "Class mark of 25–35:", options: ["25", "30", "35", "10"], ans: 1, exp: "(25 + 35)/2 = 30." },
      { q: "Modal class of 10–20(4), 20–30(9), 30–40(6):", options: ["10–20", "20–30", "30–40", "None"], ans: 1, exp: "Max frequency = 9." },
      { q: "Mean of x, x+2, x+4, x+6, x+8 is 11. Find x:", options: ["5", "6", "7", "8"], ans: 2, exp: "x + 4 = 11 ⇒ x = 7." },
      { q: "In assumed mean method, dᵢ equals:", options: ["xᵢ + a", "xᵢ - a", "(xᵢ - a)/h", "fᵢ - a"], ans: 1, exp: "Deviation from assumed mean." },
      { q: "Which measure of central tendency is affected most by extreme values?", options: ["Mean", "Median", "Mode", "None"], ans: 0, exp: "Mean includes every value directly." },
      { q: "If Mean = 20 and Mode = 26, then Median is:", options: ["21", "22", "23", "24"], ans: 1, exp: "(26 + 40)/3 = 22." },
      { q: "Median class is the class whose cumulative frequency is:", options: ["Minimum", "Maximum", "Just ≥ n/2", "Equal to f"], ans: 2, exp: "Standard definition of median class." },
      { q: "For continuous adjustment of 1–10 and 11–20, the gap is split as:", options: ["0.5–10.5, 10.5–20.5", "0–10, 10–20", "1–11, 11–21", "1.5–10.5"], ans: 0, exp: "Subtract 0.5 from lower, add 0.5 to upper." },
      { q: "Sum of deviations of data from its actual mean is always:", options: ["1", "-1", "0", "n"], ans: 2, exp: "Σ(xᵢ - x̄) = 0." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 14: PROBABILITY (Unit VII: Statistics & Probability)
     ------------------------------------------------------------------------- */
  {
    num: 14,
    id: "m10_ch14",
    unit: "Unit VII: Statistics & Probability",
    unitMarks: 11,
    title: "Probability",
    summary: "Classical (theoretical) probability, sure/impossible events, complementary events, coins, dice, and 52 playing cards.",
    deletedNote: "Rationalised NCERT numbering: Probability is now Ch 14 (full theoretical probability retained).",
    formulas: [
      { title: "Theoretical Probability", expr: "P(E) = Favourable outcomes / Total possible outcomes" },
      { title: "Range", expr: "0 ≤ P(E) ≤ 1  (Impossible = 0, Sure = 1)" },
      { title: "Complementary Event", expr: "P(E) + P(not E) = 1  ⇒  P(Ē) = 1 - P(E)" },
      { title: "52 Playing Cards", expr: "4 suits (13 each): 26 Red, 26 Black • 12 Face cards (J, Q, K)" },
      { title: "Coins & Dice", expr: "2 Coins: 4 outcomes • 3 Coins: 8 outcomes • 2 Dice: 36 outcomes" }
    ],
    revisionTable: [
      { topic: "Never negative or > 1", rule: "Probability always lies between 0 and 1 inclusive" },
      { topic: "At least / At most", rule: "At least 1 = 1 - P(none) (super fast!)" },
      { topic: "Face cards in 52", rule: "12 cards (4 J + 4 Q + 4 K) — Ace is NOT a face card!" },
      { topic: "Two dice doublets", rule: "(1,1) to (6,6) = 6/36 = 1/6" },
      { topic: "Leap year days", rule: "366 days = 52 weeks + 2 extra days (non-leap = +1 day)" }
    ],
    questions: [
      {
        id: "cbse_m_c14_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. If P(E) = 0.05, find P(not E).",
        ans: "<div class='step-line'>P(not E) = 1 - P(E) = 1 - 0.05 = <b>0.95</b>.</div><span class='ans-box'>0.95</span>",
        teacherNote: "Write 1.00 - 0.05 carefully — avoid writing 0.5 by mistake!",
        practice: { q: "If P(winning) = 0.62, find P(losing).", ans: "1 - 0.62 = <b>0.38</b>." },
        steps: [{ badge: "Complement", html: "1 - 0.05 = <b>0.95</b>" }]
      },
      {
        id: "cbse_m_c14_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Can 3/2 or -0.4 be the probability of an event? Give a reason.",
        ans: "<div class='step-line'><b>No.</b> Because probability always satisfies <b>0 ≤ P(E) ≤ 1</b>. 3/2 &gt; 1 and -0.4 &lt; 0 are impossible.</div><span class='ans-box'>No — must be between 0 and 1</span>",
        teacherNote: "Check percentages too: 15% = 0.15 (valid ✓), 105% = 1.05 (invalid ✗)!",
        practice: { q: "Which is valid: 120%, -1/3, 0.001, or 5/4?", ans: "<b>0.001</b> (lies in [0, 1])." },
        steps: [{ badge: "Range Rule", html: "0 ≤ P(E) ≤ 1 ⇒ neither is valid." }]
      },
      {
        id: "cbse_m_c14_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. A bag has 3 red and 5 black balls. A ball is drawn at random. Find the probability of drawing: (i) red, (ii) not red.",
        ans: "<div class='step-line'>Total balls = 3 + 5 = 8.<br><b>(i)</b> P(red) = <b>3/8</b>.<br><b>(ii)</b> P(not red) = 1 - 3/8 = <b>5/8</b>.</div><span class='ans-box'>3/8 and 5/8</span>",
        teacherNote: "Check sum: 3/8 + 5/8 = 8/8 = 1 ✓!",
        practice: { q: "A box has 5 red, 8 white, 4 green marbles. Find P(not green).", ans: "13 / 17." },
        steps: [{ badge: "Total = 8", html: "P(red) = 3/8" }, { badge: "Not Red", html: "1 - 3/8 = <b>5/8</b>" }]
      },
      {
        id: "cbse_m_c14_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. Two coins are tossed simultaneously. Find the probability of getting: (i) two heads, (ii) at least one head.",
        ans: "<div class='step-line'>Sample space: {HH, HT, TH, TT} (Total = 4).<br><b>(i)</b> Two heads {HH}: <b>1/4</b>.<br><b>(ii)</b> At least one head {HH, HT, TH}: <b>3/4</b>.</div><span class='ans-box'>1/4 and 3/4</span>",
        teacherNote: "HT and TH are <b>two different outcomes</b> (Coin 1 vs Coin 2)! Never count only 3 outcomes {HH, HT, TT}.",
        practice: { q: "Find P(at most one head) when two coins are tossed.", ans: "{HT, TH, TT} = <b>3/4</b>." },
        steps: [{ badge: "Outcomes (4)", html: "{HH, HT, TH, TT}" }, { badge: "Answers", html: "(i) 1/4, (ii) 3/4" }]
      },
      {
        id: "cbse_m_c14_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. Savita and Hamida are friends. What is the probability that both have (i) different birthdays, (ii) the same birthday (ignoring leap year)?",
        ans: "<div class='step-line'>Total days = 365.<br><b>(i)</b> Same birthday = <b>1/365</b>.<br><b>(ii)</b> Different birthdays = 1 - 1/365 = <b>364/365</b>.</div><span class='ans-box'>(i) 364/365 • (ii) 1/365</span>",
        teacherNote: "Notice part (i) asks for <b>DIFFERENT</b> birthdays first — read the order carefully so you don't swap the two answers!",
        practice: { q: "In a leap year, what is the probability of 53 Sundays?", ans: "2 extra days (7 pairs, 2 contain Sun) ⇒ <b>2/7</b>." },
        steps: [{ badge: "Same Day", html: "1 / 365" }, { badge: "Different Days", html: "1 - 1/365 = <b>364 / 365</b>" }]
      },
      {
        id: "cbse_m_c14_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. A die is thrown once. Find the probability of getting: (i) a prime number, (ii) a number between 2 and 6, (iii) an odd number.",
        ans: "<div class='step-line'>S = {1, 2, 3, 4, 5, 6}, n(S) = 6.<br><b>(i)</b> Primes {2, 3, 5}: 3/6 = <b>1/2</b>.<br><b>(ii)</b> Between 2 and 6 {3, 4, 5}: 3/6 = <b>1/2</b>.<br><b>(iii)</b> Odd {1, 3, 5}: 3/6 = <b>1/2</b>.</div><span class='ans-box'>1/2, 1/2, 1/2</span>",
        teacherNote: "<b>1 is NOT prime</b>, so primes are {2, 3, 5} (three numbers, NOT four)! Always reduce 3/6 to lowest form 1/2.",
        practice: { q: "Find P(number greater than 4) when a die is thrown once.", ans: "{5, 6} ⇒ 2/6 = <b>1/3</b>." },
        steps: [{ badge: "Sample Space", html: "{1, 2, 3, 4, 5, 6}" }, { badge: "3 Answers", html: "All three simplify to 3/6 = <b>1/2</b>" }]
      },
      {
        id: "cbse_m_c14_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. One card is drawn from a well-shuffled deck of 52 cards. Find P of: (i) a red king, (ii) a face card, (iii) the queen of diamonds.",
        ans: "<div class='step-line'><b>(i)</b> Red kings (Hearts, Diamonds) = 2 ⇒ 2/52 = <b>1/26</b>.<br><b>(ii)</b> Face cards (4J + 4Q + 4K) = 12 ⇒ 12/52 = <b>3/13</b>.<br><b>(iii)</b> Queen of diamonds = 1 ⇒ <b>1/52</b>.</div><span class='ans-box'>1/26, 3/13, 1/52</span>",
        teacherNote: "Remember: <b>Ace is NOT a face card!</b> Only Jack, Queen, and King are face cards (3 × 4 = 12).",
        practice: { q: "From a deck of 52 cards, find P(black face card) and P(a spade).", ans: "Black face cards = 6/52 = <b>3/26</b>; Spade = 13/52 = <b>1/4</b>." },
        steps: [{ badge: "Red King", html: "2/52 = <b>1/26</b>" }, { badge: "Face Card", html: "12/52 = <b>3/13</b>" }, { badge: "Queen of Diamonds", html: "<b>1/52</b>" }]
      },
      {
        id: "cbse_m_c14_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q8. All kings, queens, and jacks of clubs are removed from a deck of 52 cards. Find P of drawing: (i) a heart, (ii) a king, (iii) a club.",
        ans: "<div class='step-line'>3 cards removed ⇒ remaining = 52 - 3 = <b>49 cards</b>.<br><b>(i)</b> Hearts = 13 ⇒ <b>13/49</b>.<br><b>(ii)</b> Remaining kings = 4 - 1 = 3 ⇒ <b>3/49</b>.<br><b>(iii)</b> Remaining clubs = 13 - 3 = 10 ⇒ <b>10/49</b>.</div><span class='ans-box'>13/49, 3/49, 10/49</span>",
        teacherNote: "The denominator changes from 52 to <b>49</b>! Always update the total first before counting favourable cards.",
        practice: { q: "If both red queens are removed from 52 cards, find P(a queen).", ans: "2/50 = <b>1/25</b>." },
        steps: [{ badge: "New Total", html: "52 - 3 = <b>49 cards</b>" }, { badge: "Answers", html: "13/49, 3/49, 10/49" }]
      },
      {
        id: "cbse_m_c14_q9", part: "PART D – 4 & 5 MARK QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q9. Two dice are thrown at the same time. Find P that the sum on top is: (i) 8, (ii) 13, (iii) less than or equal to 12.",
        ans: "<div class='step-line'>Total outcomes = 6 × 6 = <b>36</b>.<br><b>(i)</b> Sum 8: {(2,6), (3,5), (4,4), (5,3), (6,2)} = <b>5/36</b>.<br><b>(ii)</b> Sum 13: Impossible (max sum = 12) ⇒ <b>0</b>.<br><b>(iii)</b> Sum ≤ 12: Sure event ⇒ 36/36 = <b>1</b>.</div><span class='ans-box'>5/36, 0, 1</span>",
        teacherNote: "Two-dice sum count triangle: sum 2→1, 3→2, 4→3, 5→4, 6→5, <b>7→6 (peak!)</b>, 8→5, 9→4, 10→3, 11→2, 12→1!",
        practice: { q: "Find P(sum is 7) and P(doublet) when two dice are thrown.", ans: "Sum 7 = 6/36 = <b>1/6</b>; Doublet = 6/36 = <b>1/6</b>." },
        steps: [{ badge: "Total = 36", html: "6 × 6 ordered pairs" }, { badge: "Sum 8 / 13 / ≤12", html: "<b>5/36, 0, 1</b>" }]
      },
      {
        id: "cbse_m_c14_q10", part: "PART D – 4 & 5 MARK QUESTIONS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q10. A box contains 90 discs numbered 1 to 90. One disc is drawn at random. Find P of: (i) a two-digit number, (ii) a perfect square number, (iii) a number divisible by 5.",
        ans: "<div class='step-line'>Total = 90.<br><b>(i)</b> Two-digit (10 to 90) = 90 - 9 = 81 ⇒ 81/90 = <b>9/10</b>.<br><b>(ii)</b> Perfect squares {1,4,9,16,25,36,49,64,81} = 9 ⇒ 9/90 = <b>1/10</b>.<br><b>(iii)</b> Multiples of 5 = 90/5 = 18 ⇒ 18/90 = <b>1/5</b>.</div><span class='ans-box'>9/10, 1/10, 1/5</span>",
        teacherNote: "Common trap: two-digit numbers from 1 to 90 are <b>81</b> (only 1 to 9 are excluded, NOT 10!).",
        practice: { q: "For the same 1–90 discs, find P(number divisible by both 2 and 3).", ans: "Multiples of 6 = 90/6 = 15 ⇒ 15/90 = <b>1/6</b>." },
        steps: [{ badge: "Two-digit (81)", html: "81/90 = <b>9/10</b>" }, { badge: "Perfect Squares (9)", html: "9/90 = <b>1/10</b>" }, { badge: "Divisible by 5 (18)", html: "18/90 = <b>1/5</b>" }]
      }
    ],
    mcqs: [
      { q: "Cannot be the probability of an event:", options: ["2/3", "-1.5", "15%", "0.7"], ans: 1, exp: "Cannot be negative." },
      { q: "Bag with 3 red, 5 black balls. P(red):", options: ["3/5", "3/8", "5/8", "1/3"], ans: 1, exp: "3/8." },
      { q: "P(doublet) on two dice:", options: ["1/36", "1/6", "1/12", "1/3"], ans: 1, exp: "6/36 = 1/6." },
      { q: "P(vowel) from 'PROBABILITY':", options: ["3/11", "4/11", "5/11", "2/11"], ans: 1, exp: "O, A, I, I = 4/11." },
      { q: "Two coins tossed: P(at least one head):", options: ["1/4", "1/2", "3/4", "1"], ans: 2, exp: "3/4." },
      { q: "Probability of an impossible event:", options: ["1", "0", "-1", "1/2"], ans: 1, exp: "Always 0." },
      { q: "Number of face cards in a standard 52-card deck:", options: ["4", "8", "12", "16"], ans: 2, exp: "4 Jacks + 4 Queens + 4 Kings." },
      { q: "If P(E) = 0.37, then P(Ē) equals:", options: ["0.37", "0.63", "0.73", "1.37"], ans: 1, exp: "1 - 0.37 = 0.63." },
      { q: "Probability of getting 53 Mondays in a non-leap year:", options: ["1/7", "2/7", "53/365", "0"], ans: 0, exp: "365 = 52 weeks + 1 extra day ⇒ 1/7." },
      { q: "A die is thrown once. P(even prime number):", options: ["1/2", "1/3", "1/6", "0"], ans: 2, exp: "Only even prime is 2 ⇒ 1/6." }
    ]
  }
]);
