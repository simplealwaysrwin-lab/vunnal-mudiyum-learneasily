/* ============================================================================
   CBSE Class 10 Mathematics (NCERT) — Part 2: Chapters 6 to 10
   Units: III (Coordinate Geometry), IV (Geometry) & V (Trigonometry)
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
    summary: "Similar figures, Basic Proportionality Theorem (Thales Theorem) and its converse, and AAA/AA, SSS, SAS similarity criteria.",
    deletedNote: "Removed from NCERT: Areas of Similar Triangles Theorem, Pythagoras Theorem proof & its converse proof (note: basic applications in numericals can still be tested).",
    formulas: [
      { title: "Basic Proportionality Theorem (BPT)", expr: "If DE ∥ BC in ΔABC (D on AB, E on AC), then AD/DB = AE/EC" },
      { title: "Converse of BPT", expr: "If AD/DB = AE/EC, then DE ∥ BC" },
      { title: "AA / AAA Similarity", expr: "Corresponding angles equal ⇒ triangles similar (ΔABC ~ ΔDEF)" },
      { title: "SSS Similarity", expr: "AB/DE = BC/EF = AC/DF ⇒ ΔABC ~ ΔDEF" },
      { title: "SAS Similarity", expr: "One equal angle & including sides proportional ⇒ ΔABC ~ ΔDEF" }
    ],
    questions: [
      {
        id: "cbse_m_c6_q1",
        marks: 5,
        type: "LA (5M)",
        level: "both",
        q: "State and prove the Basic Proportionality Theorem (Thales Theorem).",
        ans: "<b>Statement:</b> If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.<br><b>Given:</b> ΔABC with DE ∥ BC intersecting AB at D and AC at E.<br><b>To Prove:</b> AD/DB = AE/EC.<br><b>Construction:</b> Join BE and CD. Draw DM ⊥ AC and EN ⊥ AB.<br><b>Proof:</b><br>ar(ΔADE) = ½ × AD × EN; ar(ΔBDE) = ½ × DB × EN ⇒ ar(ΔADE)/ar(ΔBDE) = AD/DB ... (1)<br>ar(ΔADE) = ½ × AE × DM; ar(ΔCDE) = ½ × EC × DM ⇒ ar(ΔADE)/ar(ΔCDE) = AE/EC ... (2)<br>Since ΔBDE and ΔCDE lie on the same base DE and between the same parallels DE and BC, ar(ΔBDE) = ar(ΔCDE).<br>From (1) and (2): <b>AD/DB = AE/EC</b>. Hence proved.",
        steps: [
          { badge: "Statement & Given", html: "Line DE ∥ BC cuts AB at D and AC at E.<br>To prove: <b>AD / DB = AE / EC</b>." },
          { badge: "Construction", html: "Join BE and CD. Draw <b>EN ⊥ AB</b> and <b>DM ⊥ AC</b>." },
          { badge: "Compare Areas (Left)", html: "ar(ΔADE) / ar(ΔBDE) = (½·AD·EN) / (½·DB·EN) = <b>AD / DB</b>" },
          { badge: "Compare Areas (Right)", html: "ar(ΔADE) / ar(ΔCDE) = (½·AE·DM) / (½·EC·DM) = <b>AE / EC</b>" },
          { badge: "Equal Denominators", html: "ΔBDE and ΔCDE share base DE between parallels DE ∥ BC, so ar(ΔBDE) = ar(ΔCDE).<br>Therefore, <b>AD / DB = AE / EC</b>. Hence proved!" }
        ]
      },
      {
        id: "cbse_m_c6_q2",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "In ΔABC, DE ∥ BC. If AD = 1.5 cm, DB = 3 cm and AE = 1 cm, find EC.",
        ans: "By BPT (since DE ∥ BC): AD/DB = AE/EC.<br>1.5/3 = 1/EC ⇒ 1/2 = 1/EC ⇒ <b>EC = 2 cm</b>.",
        steps: [
          { badge: "Apply BPT", html: "DE ∥ BC ⇒ <b>AD / DB = AE / EC</b>" },
          { badge: "Substitute", html: "1.5 / 3 = 1 / EC ⇒ 1 / 2 = 1 / EC" },
          { badge: "Answer", html: "<b>EC = 2 cm</b>" }
        ]
      },
      {
        id: "cbse_m_c6_q3",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "A vertical pole of length 6 m casts a shadow 4 m long on the ground and at the same time a tower casts a shadow 28 m long. Find the height of the tower.",
        ans: "Let height of tower = h m. The two right triangles formed by sun's rays are similar by AA criterion (same angle of elevation of the sun and right angles at ground).<br>h/6 = 28/4 = 7 ⇒ <b>h = 42 m</b>.",
        steps: [
          { badge: "Similar Triangles (AA)", html: "Both ground angles = 90° and sun's elevation angle is identical.<br>So the two right triangles are <b>similar</b>." },
          { badge: "Proportion of Sides", html: "Tower height / Pole height = Tower shadow / Pole shadow<br>h / 6 = 28 / 4" },
          { badge: "Compute", html: "h = 6 × 7 = <b>42 m</b>" }
        ]
      },
      {
        id: "cbse_m_c6_q4",
        marks: 3,
        type: "SA (3M)",
        level: "standard",
        q: "Diagonals AC and BD of a trapezium ABCD with AB ∥ DC intersect each other at point O. Using similarity, prove that OA/OC = OB/OD.",
        ans: "In ΔAOB and ΔCOD:<br>∠OAB = ∠OCD (alternate interior angles, AB ∥ DC)<br>∠OBA = ∠ODC (alternate interior angles, AB ∥ DC)<br>So ΔAOB ~ ΔCOD (AA similarity).<br>Corresponding sides are proportional: <b>OA/OC = OB/OD</b>. Hence proved.",
        steps: [
          { badge: "Identify Equal Angles", html: "Since AB ∥ DC:<br>∠OAB = ∠OCD and ∠OBA = ∠ODC (alternate interior angles)." },
          { badge: "AA Similarity", html: "Therefore <b>ΔAOB ~ ΔCOD</b> by AA criterion." },
          { badge: "Ratio of Sides", html: "Corresponding sides are proportional:<br><b>OA / OC = OB / OD</b>. Hence proved." }
        ]
      }
    ],
    mcqs: [
      {
        q: "In ΔABC, DE ∥ BC with AD = 2 cm, DB = 4 cm, AE = 3 cm. Then EC equals:",
        options: ["3 cm", "4 cm", "6 cm", "8 cm"],
        ans: 2,
        exp: "AD/DB = AE/EC ⇒ 2/4 = 3/EC ⇒ EC = 6 cm."
      },
      {
        q: "All circles and all squares are always:",
        options: ["Congruent", "Similar", "Equal in area", "None of these"],
        ans: 1,
        exp: "All circles have the same shape; all squares have equal angles and proportional sides — hence similar."
      },
      {
        q: "If ΔABC ~ ΔDEF, ∠A = 47° and ∠E = 83°, then ∠C equals:",
        options: ["47°", "50°", "83°", "130°"],
        ans: 1,
        exp: "∠B = ∠E = 83°. In ΔABC, ∠C = 180° - (47° + 83°) = 50°."
      },
      {
        q: "In ΔABC, DE ∥ BC with AD = x, DB = x - 2, AE = x + 2, EC = x - 1. The value of x is:",
        options: ["2", "3", "4", "5"],
        ans: 2,
        exp: "x(x - 1) = (x - 2)(x + 2) ⇒ x² - x = x² - 4 ⇒ x = 4."
      },
      {
        q: "If two triangles have their corresponding sides in the ratio 3 : 5, then the ratio of their perimeters is:",
        options: ["3 : 5", "9 : 25", "5 : 3", "6 : 10"],
        ans: 0,
        exp: "Perimeters of similar triangles are in the same ratio as their corresponding sides: 3 : 5."
      }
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
    summary: "Distance between two points, distance from the origin, section formula (internal division), and midpoint formula.",
    deletedNote: "Removed from NCERT: Area of a Triangle using coordinates.",
    formulas: [
      { title: "Distance Formula", expr: "AB = √[(x₂ - x₁)² + (y₂ - y₁)²]" },
      { title: "Distance from Origin (0, 0)", expr: "OP = √(x² + y²)" },
      { title: "Section Formula (ratio m₁ : m₂)", expr: "P(x, y) = ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))" },
      { title: "Midpoint Formula", expr: "M = ((x₁ + x₂)/2, (y₁ + y₂)/2)" }
    ],
    questions: [
      {
        id: "cbse_m_c7_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Find the distance between the points A(-5, 7) and B(-1, 3).",
        ans: "Using Distance Formula: AB = √[(-1 - (-5))² + (3 - 7)²]<br>= √[(4)² + (-4)²] = √(16 + 16) = √32 = <b>4√2 units</b>.",
        steps: [
          { badge: "Identify Points", html: "(x₁, y₁) = (-5, 7), (x₂, y₂) = (-1, 3)" },
          { badge: "Apply Formula", html: "AB = √[(x₂ - x₁)² + (y₂ - y₁)²]<br>= √[(-1 + 5)² + (3 - 7)²]" },
          { badge: "Simplify", html: "= √(16 + 16) = √32 = <b>4√2 units</b>" }
        ]
      },
      {
        id: "cbse_m_c7_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Find the coordinates of the point which divides the line segment joining (-1, 7) and (4, -3) in the ratio 2 : 3.",
        ans: "Here m₁ = 2, m₂ = 3, (x₁, y₁) = (-1, 7), (x₂, y₂) = (4, -3).<br>x = [2(4) + 3(-1)] / (2 + 3) = (8 - 3)/5 = 5/5 = <b>1</b>.<br>y = [2(-3) + 3(7)] / (2 + 3) = (-6 + 21)/5 = 15/5 = <b>3</b>.<br>Point is <b>(1, 3)</b>.",
        steps: [
          { badge: "Section Formula", html: "P = ((m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂))" },
          { badge: "Find x", html: "x = (2×4 + 3×(-1)) / 5 = (8 - 3) / 5 = <b>1</b>" },
          { badge: "Find y", html: "y = (2×(-3) + 3×7) / 5 = (-6 + 21) / 5 = <b>3</b><br>Answer: <b>(1, 3)</b>" }
        ]
      },
      {
        id: "cbse_m_c7_q3",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Find the point on the x-axis which is equidistant from (2, -5) and (-2, 9).",
        ans: "Let the point on the x-axis be P(x, 0). Since PA = PB ⇒ PA² = PB²:<br>(x - 2)² + (0 + 5)² = (x + 2)² + (0 - 9)²<br>x² - 4x + 4 + 25 = x² + 4x + 4 + 81 ⇒ -8x = 56 ⇒ x = -7.<br>The point is <b>(-7, 0)</b>.",
        steps: [
          { badge: "Assume Point", html: "Any point on the x-axis has y = 0: <b>P(x, 0)</b>." },
          { badge: "Set PA² = PB²", html: "(x - 2)² + 25 = (x + 2)² + 81<br>x² - 4x + 29 = x² + 4x + 85" },
          { badge: "Solve for x", html: "-8x = 56 ⇒ x = -7<br>Point: <b>(-7, 0)</b>" }
        ]
      },
      {
        id: "cbse_m_c7_q4",
        marks: 3,
        type: "SA (3M)",
        level: "standard",
        q: "Find the ratio in which the line segment joining A(1, -5) and B(-4, 5) is divided by the x-axis. Also find the coordinates of the point of division.",
        ans: "Let the ratio be k : 1. On the x-axis, y-coordinate = 0.<br>0 = (5k - 5)/(k + 1) ⇒ 5k = 5 ⇒ <b>k = 1</b>. So ratio is <b>1 : 1</b>.<br>x = (-4(1) + 1(1))/2 = <b>-3/2</b>.<br>Point of division is <b>(-3/2, 0)</b>.",
        steps: [
          { badge: "Let Ratio be k : 1", html: "Since the point lies on the x-axis, its y-coordinate is 0." },
          { badge: "Find k", html: "(k×5 + 1×(-5)) / (k + 1) = 0 ⇒ 5k = 5 ⇒ <b>k = 1</b> (ratio 1 : 1)" },
          { badge: "Find x", html: "x = (-4 + 1) / 2 = -3/2<br>Point: <b>(-3/2, 0)</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "The distance of the point P(-6, 8) from the origin is:",
        options: ["8", "10", "14", "2"],
        ans: 1,
        exp: "√[(-6)² + 8²] = √(36 + 64) = √100 = 10."
      },
      {
        q: "The midpoint of the segment joining (4, -6) and (2, 10) is:",
        options: ["(3, 2)", "(6, 4)", "(1, 8)", "(3, 8)"],
        ans: 0,
        exp: "M = ((4 + 2)/2, (-6 + 10)/2) = (3, 2)."
      },
      {
        q: "The distance between points (0, 5) and (-5, 0) is:",
        options: ["5", "5√2", "2√5", "10"],
        ans: 1,
        exp: "√[(-5 - 0)² + (0 - 5)²] = √(25 + 25) = √50 = 5√2."
      },
      {
        q: "If A(2, 3), B(4, y) and C(6, -3) with B as the midpoint of AC, then y is:",
        options: ["0", "3", "-3", "6"],
        ans: 0,
        exp: "y = (3 + (-3))/2 = 0."
      },
      {
        q: "The perpendicular distance of the point (3, 4) from the y-axis is:",
        options: ["3 units", "4 units", "5 units", "7 units"],
        ans: 0,
        exp: "Distance from y-axis is |x| = |3| = 3 units."
      }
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
    summary: "Trigonometric ratios of an acute angle, exact values at 0°, 30°, 45°, 60°, 90°, and the three fundamental trigonometric identities.",
    deletedNote: "Removed from NCERT: Trigonometric Ratios of Complementary Angles (e.g., sin(90° - A) = cos A).",
    formulas: [
      { title: "Basic Ratios", expr: "sin θ = P/H, cos θ = B/H, tan θ = P/B = sin θ / cos θ" },
      { title: "Reciprocal Ratios", expr: "cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ" },
      { title: "Identity 1", expr: "sin²θ + cos²θ = 1" },
      { title: "Identity 2", expr: "1 + tan²θ = sec²θ  (0° ≤ θ < 90°)" },
      { title: "Identity 3", expr: "1 + cot²θ = cosec²θ  (0° < θ ≤ 90°)" },
      { title: "Key Values (sin θ)", expr: "0°: 0 • 30°: 1/2 • 45°: 1/√2 • 60°: √3/2 • 90°: 1" }
    ],
    questions: [
      {
        id: "cbse_m_c8_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Evaluate: 2 tan² 45° + cos² 30° - sin² 60°.",
        ans: "tan 45° = 1, cos 30° = √3/2, sin 60° = √3/2.<br>= 2(1)² + (√3/2)² - (√3/2)² = 2 + 3/4 - 3/4 = <b>2</b>.",
        steps: [
          { badge: "Standard Values", html: "tan 45° = 1, cos 30° = √3/2, sin 60° = √3/2" },
          { badge: "Substitute", html: "= 2(1)² + (√3/2)² - (√3/2)²" },
          { badge: "Simplify", html: "= 2 + 3/4 - 3/4 = <b>2</b>" }
        ]
      },
      {
        id: "cbse_m_c8_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "If tan(A + B) = √3 and tan(A - B) = 1/√3, with 0° < A + B ≤ 90° and A > B, find A and B.",
        ans: "tan(A + B) = √3 = tan 60° ⇒ A + B = 60° ... (1)<br>tan(A - B) = 1/√3 = tan 30° ⇒ A - B = 30° ... (2)<br>Adding: 2A = 90° ⇒ <b>A = 45°</b>.<br>Subtracting: 2B = 30° ⇒ <b>B = 15°</b>.",
        steps: [
          { badge: "Convert to Angles", html: "A + B = 60° (since tan 60° = √3)<br>A - B = 30° (since tan 30° = 1/√3)" },
          { badge: "Add Equations", html: "2A = 90° ⇒ <b>A = 45°</b>" },
          { badge: "Find B", html: "45° + B = 60° ⇒ <b>B = 15°</b>" }
        ]
      },
      {
        id: "cbse_m_c8_q3",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Prove the identity: (cosec θ - cot θ)² = (1 - cos θ) / (1 + cos θ).",
        ans: "LHS = (1/sin θ - cos θ/sin θ)² = (1 - cos θ)² / sin²θ<br>= (1 - cos θ)² / (1 - cos²θ)<br>= (1 - cos θ)² / [(1 - cos θ)(1 + cos θ)]<br>= <b>(1 - cos θ) / (1 + cos θ)</b> = RHS. Hence proved.",
        steps: [
          { badge: "Convert to sin & cos", html: "LHS = (1/sin θ - cos θ/sin θ)² = (1 - cos θ)² / sin²θ" },
          { badge: "Use sin²θ = 1 - cos²θ", html: "= (1 - cos θ)² / [(1 - cos θ)(1 + cos θ)]" },
          { badge: "Cancel Common Factor", html: "= <b>(1 - cos θ) / (1 + cos θ) = RHS</b> ✓" }
        ]
      },
      {
        id: "cbse_m_c8_q4",
        marks: 5,
        type: "LA (5M)",
        level: "standard",
        q: "Prove that √[(1 + sin A) / (1 - sin A)] = sec A + tan A (for acute angle A).",
        ans: "Multiply numerator and denominator inside the root by (1 + sin A):<br>LHS = √[(1 + sin A)² / (1 - sin²A)] = √[(1 + sin A)² / cos²A]<br>= (1 + sin A) / cos A = 1/cos A + sin A/cos A = <b>sec A + tan A</b> = RHS.",
        steps: [
          { badge: "Rationalise", html: "Multiply top & bottom by (1 + sin A):<br>√[(1 + sin A)² / (1 - sin²A)]" },
          { badge: "Apply Identity", html: "Since 1 - sin²A = cos²A:<br>= √[(1 + sin A)² / cos²A] = (1 + sin A) / cos A" },
          { badge: "Split Fraction", html: "= 1/cos A + sin A/cos A = <b>sec A + tan A = RHS</b> ✓" }
        ]
      }
    ],
    mcqs: [
      {
        q: "The value of 9 sec²A - 9 tan²A is:",
        options: ["1", "9", "8", "0"],
        ans: 1,
        exp: "9(sec²A - tan²A) = 9(1) = 9."
      },
      {
        q: "If sin A = 3/5 (A acute), then cos A equals:",
        options: ["4/5", "3/4", "5/4", "5/3"],
        ans: 0,
        exp: "cos A = √(1 - sin²A) = √(1 - 9/25) = √(16/25) = 4/5."
      },
      {
        q: "The value of (2 tan 30°) / (1 + tan² 30°) equals:",
        options: ["sin 60°", "cos 60°", "tan 60°", "sin 30°"],
        ans: 0,
        exp: "tan 30° = 1/√3 ⇒ (2/√3)/(1 + 1/3) = (2/√3)/(4/3) = √3/2 = sin 60°."
      },
      {
        q: "If sin θ = cos θ (0° ≤ θ ≤ 90°), then θ is:",
        options: ["0°", "30°", "45°", "60°"],
        ans: 2,
        exp: "sin 45° = cos 45° = 1/√2."
      },
      {
        q: "(sec A + tan A)(1 - sin A) simplifies to:",
        options: ["sec A", "sin A", "cosec A", "cos A"],
        ans: 3,
        exp: "((1 + sin A)/cos A)(1 - sin A) = (1 - sin²A)/cos A = cos²A/cos A = cos A."
      }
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
    summary: "Heights and distances using angles of elevation and depression (30°, 45°, 60°). High-scoring 3M, 5M and Case-Study problems.",
    deletedNote: "Full chapter retained (use √3 ≈ 1.732 only if specified or leave exact in terms of √3).",
    formulas: [
      { title: "Angle of Elevation", expr: "Angle between horizontal line of sight and line up to an object above" },
      { title: "Angle of Depression", expr: "Angle between horizontal line and line down to an object (= alternate angle at ground)" },
      { title: "Quick Ratios (30°, 45°, 60°)", expr: "tan 30° = 1/√3 • tan 45° = 1 • tan 60° = √3" },
      { title: "Strategy", expr: "Always draw a neat labelled right triangle; apply tan θ = opposite / adjacent" }
    ],
    questions: [
      {
        id: "cbse_m_c9_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "The angle of elevation of the top of a tower from a point on the ground 30 m away from its foot is 30°. Find the height of the tower.",
        ans: "Let height = h m. tan 30° = h/30 ⇒ 1/√3 = h/30 ⇒ h = 30/√3 = (30√3)/3 = <b>10√3 m</b>.",
        steps: [
          { badge: "Form Ratio", html: "tan 30° = Opposite / Adjacent = h / 30" },
          { badge: "Substitute tan 30°", html: "1 / √3 = h / 30 ⇒ h = 30 / √3" },
          { badge: "Rationalise", html: "h = (30 × √3) / 3 = <b>10√3 m</b>" }
        ]
      },
      {
        id: "cbse_m_c9_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "A tree breaks due to storm and the broken part bends so that the top touches the ground making an angle 30° with it. The distance from the foot of the tree to where the top touches the ground is 8 m. Find the height of the tree.",
        ans: "Let standing part = h, broken part = l. Total height = h + l.<br>tan 30° = h/8 ⇒ h = 8/√3.<br>cos 30° = 8/l ⇒ √3/2 = 8/l ⇒ l = 16/√3.<br>Total height = 8/√3 + 16/√3 = 24/√3 = <b>8√3 m</b>.",
        steps: [
          { badge: "Standing Part h", html: "tan 30° = h / 8 ⇒ h = 8 / √3 m" },
          { badge: "Broken Part l", html: "cos 30° = 8 / l ⇒ √3 / 2 = 8 / l ⇒ l = 16 / √3 m" },
          { badge: "Total Height", html: "h + l = 24 / √3 = <b>8√3 m</b>" }
        ]
      },
      {
        id: "cbse_m_c9_q3",
        marks: 5,
        type: "LA (5M)",
        level: "standard",
        q: "Two poles of equal heights stand opposite each other on either side of an 80 m wide road. From a point on the road between them, the angles of elevation of the tops are 60° and 30°. Find the height of the poles and the distances of the point from the poles.",
        ans: "Let each pole height = h, distances = x and (80 - x).<br>tan 60° = h/x ⇒ h = x√3.<br>tan 30° = h/(80 - x) ⇒ 1/√3 = (x√3)/(80 - x) ⇒ 80 - x = 3x ⇒ 4x = 80 ⇒ <b>x = 20 m</b>.<br>Other distance = 80 - 20 = <b>60 m</b>.<br>Height h = 20√3 m = <b>20√3 m</b>.",
        steps: [
          { badge: "First Triangle (60°)", html: "h / x = tan 60° = √3 ⇒ <b>h = x√3</b>" },
          { badge: "Second Triangle (30°)", html: "h / (80 - x) = 1 / √3<br>Substitute h = x√3 ⇒ 3x = 80 - x" },
          { badge: "Solve", html: "4x = 80 ⇒ <b>x = 20 m</b>, other side = <b>60 m</b><br>Height h = <b>20√3 m</b>" }
        ]
      },
      {
        id: "cbse_m_c9_q4",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower.",
        ans: "Horizontal distance x: tan 45° = 7/x ⇒ x = 7 m.<br>Upper part of tower above building = y: tan 60° = y/7 ⇒ y = 7√3 m.<br>Total height of tower = 7 + 7√3 = <b>7(√3 + 1) m</b>.",
        steps: [
          { badge: "Horizontal Distance x", html: "From angle of depression 45°:<br>tan 45° = 7 / x ⇒ <b>x = 7 m</b>" },
          { badge: "Upper Part y", html: "tan 60° = y / 7 ⇒ <b>y = 7√3 m</b>" },
          { badge: "Total Height", html: "Height = 7 + 7√3 = <b>7(√3 + 1) m</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "If the length of the shadow of a pole equals its height, the angle of elevation of the sun is:",
        options: ["30°", "45°", "60°", "90°"],
        ans: 1,
        exp: "tan θ = h / h = 1 ⇒ θ = 45°."
      },
      {
        q: "A ladder 10 m long leans against a wall making an angle of 30° with the ground. The height reached on the wall is:",
        options: ["5 m", "5√3 m", "10√3 m", "20 m"],
        ans: 0,
        exp: "sin 30° = h / 10 ⇒ h = 10 × 1/2 = 5 m."
      },
      {
        q: "A kite flies at height 50√3 m with string making 60° with the ground. The length of the taut string is:",
        options: ["50 m", "100 m", "100√3 m", "150 m"],
        ans: 1,
        exp: "sin 60° = 50√3 / l ⇒ √3/2 = 50√3 / l ⇒ l = 100 m."
      },
      {
        q: "If a 6 m tall pole casts a shadow of 2√3 m, then the sun's elevation is:",
        options: ["30°", "45°", "60°", "90°"],
        ans: 2,
        exp: "tan θ = 6 / (2√3) = 3 / √3 = √3 ⇒ θ = 60°."
      },
      {
        q: "As an observer walks closer to a tower, the angle of elevation of its top:",
        options: ["Decreases", "Increases", "Remains constant", "Becomes 0°"],
        ans: 1,
        exp: "As horizontal distance decreases, h/d increases, so θ increases."
      }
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
    summary: "Tangent to a circle, Theorem 10.1 (radius ⊥ tangent at point of contact), and Theorem 10.2 (lengths of tangents from an external point are equal).",
    deletedNote: "Full rationalised chapter retained — both theorems are very frequently asked in Board Exams!",
    formulas: [
      { title: "Theorem 10.1", expr: "Tangent at any point of a circle ⊥ radius through point of contact (∠OPT = 90°)" },
      { title: "Theorem 10.2", expr: "Lengths of two tangents drawn from an external point P to a circle are equal (PQ = PR)" },
      { title: "Right Triangle Relation", expr: "OP² = OT² + PT²  (where O = centre, T = point of contact, P = external point)" },
      { title: "Supplementary Angles", expr: "For tangents PQ & PR from external point P: ∠QPR + ∠QOR = 180°" }
    ],
    questions: [
      {
        id: "cbse_m_c10_q1",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Prove that the lengths of tangents drawn from an external point to a circle are equal (Theorem 10.2).",
        ans: "<b>Given:</b> Circle with centre O; external point P; tangents PQ and PR touching at Q and R.<br><b>To Prove:</b> PQ = PR.<br><b>Proof:</b> Join OP, OQ, OR.<br>In right ΔOQP and ΔORP: ∠OQP = ∠ORP = 90° (radius ⊥ tangent).<br>OQ = OR (radii of same circle), OP = OP (common hypotenuse).<br>By RHS congruence, ΔOQP ≅ ΔORP ⇒ <b>PQ = PR</b> (CPCT). Hence proved.",
        steps: [
          { badge: "Construction", html: "Join <b>OP, OQ and OR</b> to form ΔOQP and ΔORP." },
          { badge: "Right Angles", html: "∠OQP = ∠ORP = 90° (Theorem 10.1: tangent ⊥ radius)." },
          { badge: "RHS Congruence", html: "Hypotenuse OP = OP (common)<br>Side OQ = OR (radii)<br>∴ <b>ΔOQP ≅ ΔORP</b> (RHS)" },
          { badge: "Conclusion", html: "By CPCT: <b>PQ = PR</b>. Hence proved!" }
        ]
      },
      {
        id: "cbse_m_c10_q2",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "From a point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the centre is 25 cm. Find the radius of the circle.",
        ans: "In right ΔOPQ (∠OPQ = 90°): OQ² = OP² + PQ².<br>25² = r² + 24² ⇒ r² = 625 - 576 = 49 ⇒ <b>r = 7 cm</b>.",
        steps: [
          { badge: "Apply Pythagoras", html: "OQ² = OP² + PQ² (since radius ⊥ tangent)" },
          { badge: "Substitute", html: "25² = r² + 24² ⇒ 625 = r² + 576" },
          { badge: "Solve", html: "r² = 49 ⇒ <b>r = 7 cm</b>" }
        ]
      },
      {
        id: "cbse_m_c10_q3",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.",
        ans: "Let the circle touch sides AB, BC, CD, DA at P, Q, R, S respectively.<br>By Theorem 10.2 (tangents from external point are equal):<br>AP = AS, BP = BQ, CR = CQ, DR = DS.<br>Adding all four: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)<br>⇒ <b>AB + CD = AD + BC</b>. Hence proved.",
        steps: [
          { badge: "Mark Touch Points", html: "Circle touches AB, BC, CD, DA at P, Q, R, S." },
          { badge: "Equal Tangents", html: "AP = AS, BP = BQ, CR = CQ, DR = DS" },
          { badge: "Add All Four", html: "(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)<br><b>AB + CD = AD + BC</b> ✓" }
        ]
      },
      {
        id: "cbse_m_c10_q4",
        marks: 3,
        type: "SA (3M)",
        level: "standard",
        q: "Two concentric circles are of radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.",
        ans: "Let centre = O, chord = AB touching smaller circle at M.<br>OM ⊥ AB (tangent ⊥ radius), so M bisects AB.<br>AM = √(OA² - OM²) = √(5² - 3²) = √16 = 4 cm.<br>Chord AB = 2 × AM = 2 × 4 = <b>8 cm</b>.",
        steps: [
          { badge: "Right Triangle OAM", html: "OA = 5 cm (outer radius), OM = 3 cm (inner radius), ∠OMA = 90°." },
          { badge: "Find Half-Chord AM", html: "AM = √(5² - 3²) = √(25 - 9) = √16 = <b>4 cm</b>" },
          { badge: "Full Chord AB", html: "AB = 2 × AM = 2 × 4 = <b>8 cm</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "The maximum number of tangents a circle can have parallel to a given secant is:",
        options: ["1", "2", "3", "Infinite"],
        ans: 1,
        exp: "Exactly two parallel tangents can be drawn on opposite sides of a circle."
      },
      {
        q: "If tangents PA and PB from a point P to a circle with centre O are inclined to each other at 80°, then ∠POA equals:",
        options: ["50°", "60°", "70°", "80°"],
        ans: 0,
        exp: "∠AOB = 180° - 80° = 100°. Since ΔOAP ≅ ΔOBP, ∠POA = 100° / 2 = 50°."
      },
      {
        q: "A line intersecting a circle in two distinct points is called a:",
        options: ["Tangent", "Secant", "Radius", "Normal"],
        ans: 1,
        exp: "A secant intersects a circle at two distinct points; a tangent touches at one point."
      },
      {
        q: "The angle between a tangent and the radius through the point of contact is:",
        options: ["45°", "60°", "90°", "180°"],
        ans: 2,
        exp: "By Theorem 10.1, the tangent is perpendicular (90°) to the radius at the point of contact."
      },
      {
        q: "If TP and TQ are tangents from T to a circle with centre O and ∠POQ = 110°, then ∠PTQ is:",
        options: ["60°", "70°", "80°", "90°"],
        ans: 1,
        exp: "∠PTQ + ∠POQ = 180° ⇒ ∠PTQ = 180° - 110° = 70°."
      }
    ]
  }
]);
