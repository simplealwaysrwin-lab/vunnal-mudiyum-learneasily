/* ============================================================================
   CBSE Class 10 Mathematics (NCERT) — Part 3: Chapters 11 to 14
   Units: VI (Mensuration) & VII (Statistics & Probability)
   Note: Rationalised NCERT numbering (old Ch 11 Constructions removed)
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
    summary: "Arc length, area of minor and major sectors, and area of minor and major segments of a circle.",
    deletedNote: "Rationalised NCERT numbering: Old Ch 11 (Constructions) is completely removed, so Areas Related to Circles is now Ch 11.",
    formulas: [
      { title: "Length of an Arc (angle θ)", expr: "l = (θ / 360°) × 2πr" },
      { title: "Area of a Sector (angle θ)", expr: "A = (θ / 360°) × πr²  =  ½ × l × r" },
      { title: "Area of Minor Segment", expr: "Area of Sector - Area of corresponding ΔOAB" },
      { title: "Area of Major Sector / Segment", expr: "πr² - Area of Minor Sector / Minor Segment" },
      { title: "Minute Hand Angle", expr: "360° in 60 min ⇒ 6° per minute" }
    ],
    questions: [
      {
        id: "cbse_m_c11_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Find the area of a sector of a circle with radius 6 cm if the angle of the sector is 60° (use π = 22/7).",
        ans: "Area of sector = (θ/360°) × πr² = (60/360) × (22/7) × 6 × 6<br>= (1/6) × (22/7) × 36 = 132/7 cm² ≈ <b>18.86 cm²</b>.",
        steps: [
          { badge: "Formula", html: "Area of sector = <b>(θ / 360°) × πr²</b>" },
          { badge: "Substitute", html: "= (60 / 360) × (22 / 7) × 6 × 6" },
          { badge: "Calculate", html: "= (1 / 6) × (22 / 7) × 36 = <b>132/7 cm²</b> (≈ 18.86 cm²)" }
        ]
      },
      {
        id: "cbse_m_c11_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "In a circle of radius 21 cm, an arc subtends an angle of 60° at the centre. Find: (i) length of the arc, (ii) area of the sector (use π = 22/7).",
        ans: "(i) Arc length l = (60/360) × 2 × (22/7) × 21 = (1/6) × 132 = <b>22 cm</b>.<br>(ii) Area of sector = (60/360) × (22/7) × 21 × 21 = (1/6) × 1386 = <b>231 cm²</b>.",
        steps: [
          { badge: "Arc Length", html: "l = (60 / 360) × 2 × (22 / 7) × 21 = (1/6) × 132 = <b>22 cm</b>" },
          { badge: "Sector Area", html: "A = (60 / 360) × (22 / 7) × 21 × 21 = <b>231 cm²</b>" },
          { badge: "Cross-check", html: "A = ½ × l × r = ½ × 22 × 21 = 231 cm² ✓" }
        ]
      },
      {
        id: "cbse_m_c11_q3",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "The length of the minute hand of a clock is 14 cm. Find the area swept by the minute hand in 5 minutes (use π = 22/7).",
        ans: "Angle swept in 60 min = 360° ⇒ in 5 min, θ = (360/60) × 5 = 30°.<br>Area = (30/360) × (22/7) × 14 × 14 = (1/12) × 616 = <b>154/3 cm²</b> (≈ 51.33 cm²).",
        steps: [
          { badge: "Find Angle θ", html: "60 min = 360° ⇒ 5 min = (360 / 60) × 5 = <b>30°</b>" },
          { badge: "Sector Area", html: "A = (30 / 360) × (22 / 7) × 14 × 14 = (1/12) × 616" },
          { badge: "Simplify", html: "A = <b>154/3 cm²</b> (≈ 51.33 cm²)" }
        ]
      },
      {
        id: "cbse_m_c11_q4",
        marks: 5,
        type: "LA (5M)",
        level: "standard",
        q: "A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the areas of the corresponding minor segment and major sector (use π = 3.14).",
        ans: "Minor sector = (90/360) × 3.14 × 10 × 10 = 78.5 cm².<br>Right ΔOAB area = ½ × 10 × 10 = 50 cm².<br><b>Minor segment</b> = 78.5 - 50 = <b>28.5 cm²</b>.<br><b>Major sector</b> = (270/360) × 3.14 × 100 = <b>235.5 cm²</b>.",
        steps: [
          { badge: "Minor Sector", html: "(90 / 360) × 3.14 × 100 = ¼ × 314 = <b>78.5 cm²</b>" },
          { badge: "Triangle Area", html: "Right ΔOAB = ½ × 10 × 10 = <b>50 cm²</b>" },
          { badge: "Minor Segment", html: "78.5 - 50 = <b>28.5 cm²</b>" },
          { badge: "Major Sector", html: "314 - 78.5 = <b>235.5 cm²</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "The area of a sector of angle p (in degrees) of a circle with radius R is:",
        options: ["(p/180) × 2πR", "(p/180) × πR²", "(p/360) × 2πR", "(p/720) × 2πR²"],
        ans: 3,
        exp: "(p/720) × 2πR² simplifies to (p/360) × πR²."
      },
      {
        q: "The angle swept by the minute hand of a clock in 10 minutes is:",
        options: ["30°", "45°", "60°", "90°"],
        ans: 2,
        exp: "Minute hand sweeps 6° per minute ⇒ 10 × 6° = 60°."
      },
      {
        q: "If the perimeter and area of a circle are numerically equal, its radius is:",
        options: ["2 units", "π units", "4 units", "7 units"],
        ans: 0,
        exp: "2πr = πr² ⇒ r = 2 units (since r > 0)."
      },
      {
        q: "The area of a quadrant of a circle of radius 7 cm (π = 22/7) is:",
        options: ["38.5 cm²", "77 cm²", "154 cm²", "19.25 cm²"],
        ans: 0,
        exp: "¼ × (22/7) × 7 × 7 = 154 / 4 = 38.5 cm²."
      },
      {
        q: "The length of an arc of a sector of angle 90° and radius 14 cm (π = 22/7) is:",
        options: ["11 cm", "22 cm", "44 cm", "88 cm"],
        ans: 1,
        exp: "(90/360) × 2 × (22/7) × 14 = ¼ × 88 = 22 cm."
      }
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
    summary: "Surface areas and volumes of combinations of standard solids: cube, cuboid, cylinder, cone, sphere, and hemisphere.",
    deletedNote: "Removed from NCERT: Conversion of a solid from one shape to another, and Frustum of a cone.",
    formulas: [
      { title: "Cylinder", expr: "CSA = 2πrh • TSA = 2πr(r + h) • Volume = πr²h" },
      { title: "Cone (l = √(r² + h²))", expr: "CSA = πrl • TSA = πr(l + r) • Volume = (1/3)πr²h" },
      { title: "Sphere", expr: "SA = 4πr² • Volume = (4/3)πr³" },
      { title: "Hemisphere", expr: "CSA = 2πr² • TSA = 3πr² • Volume = (2/3)πr³" },
      { title: "Cube & Cuboid", expr: "Cube: TSA = 6a², V = a³ • Cuboid: TSA = 2(lb + bh + hl), V = lbh" }
    ],
    questions: [
      {
        id: "cbse_m_c12_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Two cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.",
        ans: "Volume of each cube = a³ = 64 ⇒ a = 4 cm.<br>Resulting cuboid dimensions: l = 8 cm, b = 4 cm, h = 4 cm.<br>TSA = 2(lb + bh + hl) = 2(8×4 + 4×4 + 4×8) = 2(32 + 16 + 32) = 2 × 80 = <b>160 cm²</b>.",
        steps: [
          { badge: "Find Cube Edge", html: "a³ = 64 ⇒ <b>a = 4 cm</b>" },
          { badge: "Cuboid Dimensions", html: "l = 4 + 4 = 8 cm, b = 4 cm, h = 4 cm" },
          { badge: "Compute TSA", html: "TSA = 2(32 + 16 + 32) = 2 × 80 = <b>160 cm²</b>" }
        ]
      },
      {
        id: "cbse_m_c12_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "A solid is in the shape of a cone standing on a hemisphere with both radii equal to 1 cm and the height of the cone equal to its radius. Find the volume of the solid in terms of π.",
        ans: "Given r = 1 cm, h = 1 cm.<br>Volume = Vol(cone) + Vol(hemisphere) = (1/3)πr²h + (2/3)πr³<br>= (1/3)π(1)²(1) + (2/3)π(1)³ = (1/3 + 2/3)π = <b>π cm³</b>.",
        steps: [
          { badge: "Write Combined Formula", html: "Total V = (1/3)πr²h + (2/3)πr³" },
          { badge: "Substitute r = 1, h = 1", html: "V = (1/3)π + (2/3)π" },
          { badge: "Simplify", html: "V = (3/3)π = <b>π cm³</b>" }
        ]
      },
      {
        id: "cbse_m_c12_q3",
        marks: 5,
        type: "LA (5M)",
        level: "both",
        q: "A toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of the same radius. The total height of the toy is 15.5 cm. Find the total surface area of the toy (use π = 22/7).",
        ans: "Cone height h = 15.5 - 3.5 = 12 cm.<br>Slant height l = √(r² + h²) = √(3.5² + 12²) = √(12.25 + 144) = √156.25 = 12.5 cm.<br>TSA = CSA(cone) + CSA(hemisphere) = πrl + 2πr² = πr(l + 2r)<br>= (22/7) × 3.5 × (12.5 + 7) = 11 × 19.5 = <b>214.5 cm²</b>.",
        steps: [
          { badge: "Find Cone Height h", html: "h = 15.5 - 3.5 = <b>12 cm</b>" },
          { badge: "Find Slant Height l", html: "l = √(3.5² + 12²) = √156.25 = <b>12.5 cm</b>" },
          { badge: "Total Surface Area", html: "TSA = πr(l + 2r) = (22/7) × 3.5 × (12.5 + 7) = 11 × 19.5 = <b>214.5 cm²</b>" }
        ]
      },
      {
        id: "cbse_m_c12_q4",
        marks: 3,
        type: "SA (3M)",
        level: "standard",
        q: "A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each of its ends. The length of the entire capsule is 14 mm and the diameter is 5 mm. Find its surface area (use π = 22/7).",
        ans: "Radius r = 5/2 = 2.5 mm.<br>Cylinder length h = 14 - 2(2.5) = 9 mm.<br>SA = CSA(cylinder) + 2 × CSA(hemisphere) = 2πrh + 4πr² = 2πr(h + 2r)<br>= 2 × (22/7) × 2.5 × (9 + 5) = 2 × 22 × 2.5 × 2 = <b>220 mm²</b>.",
        steps: [
          { badge: "Dimensions", html: "r = 2.5 mm; cylinder length h = 14 - 5 = <b>9 mm</b>" },
          { badge: "Combined Surface Area", html: "SA = 2πrh + 4πr² = <b>2πr(h + 2r)</b>" },
          { badge: "Calculate", html: "= 2 × (22/7) × 2.5 × 14 = <b>220 mm²</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "A cone and a cylinder have the same base radius and height. The ratio of their volumes (cone : cylinder) is:",
        options: ["1 : 2", "1 : 3", "3 : 1", "2 : 3"],
        ans: 1,
        exp: "Vol(cone) = (1/3)πr²h and Vol(cylinder) = πr²h ⇒ ratio is 1 : 3."
      },
      {
        q: "The total surface area of a solid hemisphere of radius r is:",
        options: ["2πr²", "3πr²", "4πr²", "(2/3)πr³"],
        ans: 1,
        exp: "Curved surface area (2πr²) + flat circular base (πr²) = 3πr²."
      },
      {
        q: "The volume of the largest right circular cone that can be cut out of a cube of edge 7 cm is (π = 22/7):",
        options: ["89.83 cm³", "147 cm³", "179.67 cm³", "343 cm³"],
        ans: 0,
        exp: "r = 3.5 cm, h = 7 cm ⇒ V = (1/3)(22/7)(3.5)(3.5)(7) = 539/6 ≈ 89.83 cm³."
      },
      {
        q: "If the radius of a sphere is doubled, its surface area becomes:",
        options: ["2 times", "3 times", "4 times", "8 times"],
        ans: 2,
        exp: "SA ∝ r², so doubling r multiplies SA by 2² = 4."
      },
      {
        q: "For a cylinder of radius r and height h surmounted by a hemisphere of radius r, the visible surface area (including flat base) is:",
        options: ["2πrh + 3πr²", "2πrh + 2πr²", "πrh + 3πr²", "2πrh + 4πr²"],
        ans: 0,
        exp: "Cylinder curved (2πrh) + base circle (πr²) + hemisphere curved (2πr²) = 2πrh + 3πr²."
      }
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
    summary: "Mean (Direct, Assumed Mean, Step-Deviation), Mode, and Median of grouped frequency distributions, plus the empirical relation.",
    deletedNote: "Removed from NCERT: Graphical Representation of Cumulative Frequency Distribution (Ogives).",
    formulas: [
      { title: "Mean (Direct Method)", expr: "x̄ = Σfᵢxᵢ / Σfᵢ" },
      { title: "Mean (Assumed Mean Method)", expr: "x̄ = a + (Σfᵢdᵢ / Σfᵢ), where dᵢ = xᵢ - a" },
      { title: "Mean (Step-Deviation Method)", expr: "x̄ = a + h × (Σfᵢuᵢ / Σfᵢ), where uᵢ = (xᵢ - a) / h" },
      { title: "Mode of Grouped Data", expr: "Mode = l + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h" },
      { title: "Median of Grouped Data", expr: "Median = l + [(n/2 - cf) / f] × h" },
      { title: "Empirical Relationship", expr: "3 Median = Mode + 2 Mean" }
    ],
    questions: [
      {
        id: "cbse_m_c13_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "If the mean and mode of a distribution are 26 and 29 respectively, find its median using the empirical relationship.",
        ans: "3 Median = Mode + 2 Mean = 29 + 2(26) = 29 + 52 = 81.<br><b>Median</b> = 81 / 3 = <b>27</b>.",
        steps: [
          { badge: "Empirical Formula", html: "<b>3 Median = Mode + 2 Mean</b>" },
          { badge: "Substitute", html: "3 Median = 29 + 2 × 26 = 29 + 52 = 81" },
          { badge: "Answer", html: "Median = 81 / 3 = <b>27</b>" }
        ]
      },
      {
        id: "cbse_m_c13_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Find the mode of the following frequency distribution:<br><div class='table-scroll'><table class='cbse-table'><tr><th>Class</th><td>10–25</td><td>25–40</td><td>40–55</td><td>55–70</td><td>70–85</td></tr><tr><th>Freq</th><td>2</td><td>3</td><td>7</td><td>6</td><td>6</td></tr></table></div>",
        ans: "Highest frequency is 7 ⇒ modal class is <b>40–55</b>.<br>l = 40, h = 15, f₁ = 7, f₀ = 3, f₂ = 6.<br>Mode = 40 + [(7 - 3)/(14 - 3 - 6)] × 15 = 40 + (4/5) × 15 = 40 + 12 = <b>52</b>.",
        steps: [
          { badge: "Modal Class", html: "Max frequency = 7 ⇒ Modal class = <b>40–55</b><br>l = 40, h = 15, f₁ = 7, f₀ = 3, f₂ = 6" },
          { badge: "Apply Mode Formula", html: "Mode = 40 + [(7 - 3) / (2×7 - 3 - 6)] × 15" },
          { badge: "Simplify", html: "= 40 + (4 / 5) × 15 = 40 + 12 = <b>52</b>" }
        ]
      },
      {
        id: "cbse_m_c13_q3",
        marks: 5,
        type: "LA (5M)",
        level: "both",
        q: "Find the mean of the following data by the Direct Method:<br><div class='table-scroll'><table class='cbse-table'><tr><th>Class</th><td>0–10</td><td>10–20</td><td>20–30</td><td>30–40</td><td>40–50</td></tr><tr><th>Freq (fᵢ)</th><td>5</td><td>8</td><td>15</td><td>16</td><td>6</td></tr></table></div>",
        ans: "Class marks (xᵢ): 5, 15, 25, 35, 45.<br>fᵢxᵢ: 25, 120, 375, 560, 270.<br>Σfᵢ = 5 + 8 + 15 + 16 + 6 = <b>50</b>.<br>Σfᵢxᵢ = 25 + 120 + 375 + 560 + 270 = <b>1350</b>.<br><b>Mean x̄</b> = 1350 / 50 = <b>27</b>.",
        steps: [
          { badge: "Find Class Marks xᵢ", html: "xᵢ = (Lower + Upper) / 2<br>Values: <b>5, 15, 25, 35, 45</b>" },
          { badge: "Compute fᵢxᵢ", html: "5×5=25, 8×15=120, 15×25=375, 16×35=560, 6×45=270" },
          { badge: "Divide Totals", html: "Σfᵢ = 50, Σfᵢxᵢ = 1350<br>Mean = 1350 / 50 = <b>27</b>" }
        ]
      },
      {
        id: "cbse_m_c13_q4",
        marks: 5,
        type: "LA (5M)",
        level: "both",
        q: "Find the median of the following distribution:<br><div class='table-scroll'><table class='cbse-table'><tr><th>Class</th><td>0–10</td><td>10–20</td><td>20–30</td><td>30–40</td><td>40–50</td></tr><tr><th>Freq</th><td>5</td><td>8</td><td>20</td><td>15</td><td>7</td></tr></table></div>",
        ans: "Cumulative frequencies (cf): 5, 13, 33, 48, 55. Total n = 55 ⇒ n/2 = 27.5.<br>Median class (first cf ≥ 27.5) is <b>20–30</b>.<br>l = 20, h = 10, f = 20, cf (preceding) = 13.<br>Median = 20 + [(27.5 - 13)/20] × 10 = 20 + 14.5/2 = 20 + 7.25 = <b>27.25</b>.",
        steps: [
          { badge: "Cumulative Frequency", html: "cf: 5, 13, <b>33</b>, 48, 55<br>n = 55 ⇒ n/2 = <b>27.5</b>" },
          { badge: "Median Class", html: "Class <b>20–30</b> (cf 33 ≥ 27.5)<br>l = 20, h = 10, f = 20, cf = 13" },
          { badge: "Compute Median", html: "20 + [(27.5 - 13) / 20] × 10 = 20 + 7.25 = <b>27.25</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "The empirical relationship among Mean, Median and Mode is:",
        options: ["3 Median = Mode + 2 Mean", "3 Mean = Mode + 2 Median", "Mode = 3 Mean - 2 Median", "Median = Mode + Mean"],
        ans: 0,
        exp: "Mode = 3 Median - 2 Mean, equivalently 3 Median = Mode + 2 Mean."
      },
      {
        q: "The class mark of the class interval 25–35 is:",
        options: ["25", "30", "35", "10"],
        ans: 1,
        exp: "Class mark = (25 + 35) / 2 = 30."
      },
      {
        q: "For the data 10–20 (f=4), 20–30 (f=9), 30–40 (f=6), the modal class is:",
        options: ["10–20", "20–30", "30–40", "None"],
        ans: 1,
        exp: "The class with highest frequency (9) is 20–30."
      },
      {
        q: "If the mean of 5 observations x, x+2, x+4, x+6, x+8 is 11, then x is:",
        options: ["5", "6", "7", "8"],
        ans: 2,
        exp: "(5x + 20) / 5 = 11 ⇒ x + 4 = 11 ⇒ x = 7."
      },
      {
        q: "In the assumed mean formula x̄ = a + (Σfᵢdᵢ / Σfᵢ), dᵢ stands for:",
        options: ["xᵢ + a", "xᵢ - a", "(xᵢ - a)/h", "fᵢ - a"],
        ans: 1,
        exp: "dᵢ is the deviation of class mark xᵢ from assumed mean a."
      }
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
    summary: "Theoretical (classical) probability, complementary events, coins, dice, and a well-shuffled deck of 52 playing cards.",
    deletedNote: "Rationalised NCERT numbering: Probability is now Ch 14 (full theoretical probability retained).",
    formulas: [
      { title: "Theoretical Probability", expr: "P(E) = (Number of favourable outcomes) / (Total possible outcomes)" },
      { title: "Range of Probability", expr: "0 ≤ P(E) ≤ 1  (Impossible = 0, Sure/Certain = 1)" },
      { title: "Complementary Event", expr: "P(E) + P(not E) = 1  ⇒  P(Ē) = 1 - P(E)" },
      { title: "Standard Deck (52 cards)", expr: "4 suits (13 each): 26 Red, 26 Black • 12 Face cards (J, Q, K)" },
      { title: "Two Coins / Two Dice", expr: "2 Coins: 4 outcomes • 2 Dice: 36 outcomes" }
    ],
    questions: [
      {
        id: "cbse_m_c14_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "If P(E) = 0.05, what is the probability of 'not E'?",
        ans: "P(not E) = 1 - P(E) = 1 - 0.05 = <b>0.95</b>.",
        steps: [
          { badge: "Complementary Rule", html: "<b>P(E) + P(not E) = 1</b>" },
          { badge: "Subtract", html: "P(not E) = 1 - 0.05 = <b>0.95</b>" }
        ]
      },
      {
        id: "cbse_m_c14_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "A die is thrown once. Find the probability of getting: (i) a prime number, (ii) a number lying between 2 and 6, (iii) an odd number.",
        ans: "Sample space S = {1, 2, 3, 4, 5, 6}, n(S) = 6.<br>(i) Primes {2, 3, 5}: 3/6 = <b>1/2</b>.<br>(ii) Between 2 and 6 {3, 4, 5}: 3/6 = <b>1/2</b>.<br>(iii) Odd {1, 3, 5}: 3/6 = <b>1/2</b>.",
        steps: [
          { badge: "Sample Space", html: "S = {1, 2, 3, 4, 5, 6} ⇒ Total = <b>6</b>" },
          { badge: "(i) Prime Number", html: "Primes: {2, 3, 5} → 3/6 = <b>1/2</b>" },
          { badge: "(ii) Between 2 & 6", html: "{3, 4, 5} → 3/6 = <b>1/2</b>" },
          { badge: "(iii) Odd Number", html: "{1, 3, 5} → 3/6 = <b>1/2</b>" }
        ]
      },
      {
        id: "cbse_m_c14_q3",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting: (i) a king of red colour, (ii) a face card, (iii) the queen of diamonds.",
        ans: "Total cards = 52.<br>(i) Red kings (Hearts & Diamonds) = 2 ⇒ 2/52 = <b>1/26</b>.<br>(ii) Face cards (4 Jacks + 4 Queens + 4 Kings) = 12 ⇒ 12/52 = <b>3/13</b>.<br>(iii) Queen of diamonds = 1 ⇒ <b>1/52</b>.",
        steps: [
          { badge: "(i) Red King", html: "Hearts King & Diamonds King = 2<br>P = 2/52 = <b>1/26</b>" },
          { badge: "(ii) Face Card", html: "4 × (J, Q, K) = 12 face cards<br>P = 12/52 = <b>3/13</b>" },
          { badge: "(iii) Queen of Diamonds", html: "Only 1 such card<br>P = <b>1/52</b>" }
        ]
      },
      {
        id: "cbse_m_c14_q4",
        marks: 4,
        type: "Case Study (4M)",
        level: "both",
        q: "Two dice are thrown at the same time. Find the probability that the sum of the two numbers appearing on the top of the dice is: (i) 8, (ii) 13, (iii) less than or equal to 12.",
        ans: "Total outcomes = 6 × 6 = 36.<br>(i) Sum 8: {(2,6), (3,5), (4,4), (5,3), (6,2)} = 5 ⇒ <b>5/36</b>.<br>(ii) Sum 13: Impossible (max sum is 12) ⇒ <b>0</b>.<br>(iii) Sum ≤ 12: Sure event (all 36 outcomes) ⇒ 36/36 = <b>1</b>.",
        steps: [
          { badge: "Total Outcomes", html: "6 × 6 = <b>36</b> equally likely pairs" },
          { badge: "(i) Sum is 8", html: "{(2,6), (3,5), (4,4), (5,3), (6,2)} → <b>5/36</b>" },
          { badge: "(ii) Sum is 13", html: "Maximum sum is 6 + 6 = 12 → impossible event: <b>0</b>" },
          { badge: "(iii) Sum ≤ 12", html: "Every outcome satisfies this → sure event: <b>1</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "Which of the following CANNOT be the probability of an event?",
        options: ["2/3", "-1.5", "15%", "0.7"],
        ans: 1,
        exp: "Probability always lies in [0, 1]; it can never be negative."
      },
      {
        q: "A bag has 3 red and 5 black balls. The probability of drawing a red ball at random is:",
        options: ["3/5", "3/8", "5/8", "1/3"],
        ans: 1,
        exp: "Total = 3 + 5 = 8, Red = 3 ⇒ P(red) = 3/8."
      },
      {
        q: "The probability of getting a doublet (both dice showing the same number) when two dice are thrown is:",
        options: ["1/36", "1/6", "1/12", "1/3"],
        ans: 1,
        exp: "Doublets are (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) = 6/36 = 1/6."
      },
      {
        q: "The probability of selecting a vowel at random from the word 'PROBABILITY' is:",
        options: ["3/11", "4/11", "5/11", "2/11"],
        ans: 1,
        exp: "Total letters = 11; vowels = O, A, I, I (4 vowels) ⇒ 4/11."
      },
      {
        q: "Two coins are tossed simultaneously. The probability of getting at least one head is:",
        options: ["1/4", "1/2", "3/4", "1"],
        ans: 2,
        exp: "Outcomes: {HH, HT, TH, TT}. At least one head: {HH, HT, TH} = 3/4."
      }
    ]
  }
]);
