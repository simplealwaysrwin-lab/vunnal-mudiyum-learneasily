/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 9: Some Applications of Trigonometry
   COMPLETE BANK: 48 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS + 3×5M LA)
   + 48 Same-Type Practice Questions + 17 MCQs + Quick Revision Sheet
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 9,
    id: "m10_ch9",
    unit: "Unit V: Trigonometry",
    unitMarks: 12,
    title: "Some Applications of Trigonometry",
    summary: "Complete 48-question mastery bank: Line of sight, angles of elevation & depression (30°, 45°, 60°), broken tree, kite, pedestal + statue, boy walking, shadow change, two ships/buildings, clouds/aeroplanes/balloons, highway car approaching tower, and HOTS proofs.",
    deletedNote: "Full chapter retained (always draw a neat labelled right triangle first — worth marks!).",
    formulas: [
      { title: "Angle of Elevation", expr: "Measured UP from the horizontal line of sight to an object above" },
      { title: "Angle of Depression", expr: "Measured DOWN from horizontal = alternate angle of elevation below" },
      { title: "Quick Ratios (30°–45°–60°)", expr: "tan 30° = 1/√3 • tan 45° = 1 • tan 60° = √3" },
      { title: "45° Shortcut", expr: "Height = Base (perpendicular equals horizontal distance!)" },
      { title: "30°–60° Two-Triangle Trick", expr: "If same height h: dist(30°) = h√3, dist(60°) = h/√3, diff = (2h)/√3" },
      { title: "Useful Surd Values", expr: "√2 ≈ 1.414 • √3 ≈ 1.732 (always use value given in question!)" }
    ],
    revisionTable: [
      { topic: "First step ALWAYS", rule: "Draw a neat right-angled diagram with 90° and horizontal line marked" },
      { topic: "Depression angle", rule: "Always mark between the HORIZONTAL (top) and line of sight — then Z-angle down!" },
      { topic: "Eye height", rule: "When observer height (e.g. 1.5 m) is given, add it to the triangle height!" },
      { topic: "45° right triangle", rule: "Instant win: opposite side = adjacent side" },
      { topic: "Rationalise final surd", rule: "Write h/√3 as (h√3)/3 — leave NO √3 in denominator" },
      { topic: "Unit & rounding", rule: "Include units (m / km / s) and use √3 = 1.73 or 1.732 only as stated" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Two-Triangle / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c9_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Define angle of elevation and angle of depression.",
        ans: "<div class='step-line'><b>Angle of elevation:</b> Angle between the horizontal level and the line of sight when looking <b>UP</b> at an object.<br><b>Angle of depression:</b> Angle between the horizontal level and the line of sight when looking <b>DOWN</b> at an object.</div><span class='ans-box'>Both measured from the HORIZONTAL</span>",
        teacherNote: "Never measure either angle from the vertical pole/wall! Both are ALWAYS measured from the horizontal.",
        practice: { q: "If a lighthouse guard looks down at a ship at depression 30°, what is the ship's angle of elevation to the guard?", ans: "<b>30°</b> (alternate interior angles)." },
        steps: [{ badge: "From Horizontal", html: "Looking UP = elevation; DOWN = depression" }]
      },
      {
        id: "c9_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. If the height of a pole equals the length of its shadow, find the angle of elevation of the sun.",
        ans: "<div class='step-line'>tan θ = height / shadow = h / h = 1 = tan 45° ⇒ <b>θ = 45°</b>.</div><span class='ans-box'>45°</span>",
        teacherNote: "Equal opposite & adjacent sides ALWAYS give 45°!",
        practice: { q: "If shadow length is √3 times the height of a pole, find the sun's elevation.", ans: "tan θ = 1/√3 ⇒ <b>30°</b>." },
        steps: [{ badge: "tan θ = 1", html: "<b>45°</b>" }]
      },
      {
        id: "c9_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. A tower is 20 m high. Find the angle of elevation of its top from a point 20√3 m away from its foot.",
        ans: "<div class='step-line'>tan θ = 20 / (20√3) = 1/√3 = tan 30° ⇒ <b>θ = 30°</b>.</div><span class='ans-box'>30°</span>",
        teacherNote: "Shadow longer than height (20√3 &gt; 20) means small angle (30°)! Short shadow means steep angle (60°).",
        practice: { q: "What if the height is 20√3 m and the shadow is 20 m?", ans: "tan θ = √3 ⇒ <b>60°</b>." },
        steps: [{ badge: "tan θ = 1/√3", html: "<b>30°</b>" }]
      },
      {
        id: "c9_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. A ladder 10 m long leans against a wall making 60° with the ground. How far is its foot from the wall?",
        ans: "<div class='step-line'>cos 60° = base / 10 ⇒ 1/2 = base / 10 ⇒ <b>base = 5 m</b>.</div><span class='ans-box'>5 m</span>",
        teacherNote: "Ladder length is always the <b>hypotenuse</b>; wall = P; ground = B.",
        practice: { q: "Find how high the same ladder reaches up the wall.", ans: "10 sin 60° = <b>5√3 m</b>." },
        steps: [{ badge: "cos 60°", html: "10 × 1/2 = <b>5 m</b>" }]
      },
      {
        id: "c9_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. A circus artist climbs a 20 m rope tightly stretched from the top of a vertical pole to the ground at 30°. Find the height of the pole.",
        ans: "<div class='step-line'>sin 30° = h / 20 ⇒ 1/2 = h / 20 ⇒ <b>h = 10 m</b>.</div><span class='ans-box'>10 m</span>",
        teacherNote: "NCERT Ex 9.1 Q1! Opposite/Hypotenuse = sin 30° = 1/2 — pole is half the rope length.",
        practice: { q: "If rope length is 14 m and angle is 30°, find pole height.", ans: "14 × 1/2 = <b>7 m</b>." },
        steps: [{ badge: "sin 30°", html: "20 × 1/2 = <b>10 m</b>" }]
      },
      {
        id: "c9_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. The angle of elevation of the top of a tower from a point 30 m from its foot is 30°. Find the height of the tower.",
        ans: "<div class='step-line'>tan 30° = h / 30 ⇒ 1/√3 = h / 30 ⇒ h = 30/√3 = <b>10√3 m</b>.</div><span class='ans-box'>10√3 m</span>",
        teacherNote: "Rationalise 30/√3 = (30√3)/3 = <b>10√3 m</b> (always simplify!).",
        practice: { q: "If the angle is 60° instead (same 30 m distance), find height.", ans: "30√3 ≈ <b>51.96 m</b>." },
        steps: [{ badge: "tan 30°", html: "30/√3 = <b>10√3 m</b>" }]
      },
      {
        id: "c9_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. A kite flies at a height of 60 m above the ground with its string inclined at 60°. Find the string length (no slack).",
        ans: "<div class='step-line'>sin 60° = 60 / L ⇒ √3/2 = 60 / L ⇒ L = 120/√3 = <b>40√3 m</b>.</div><span class='ans-box'>40√3 m</span>",
        teacherNote: "Rationalise 120/√3 = (120√3)/3 = 40√3 m!",
        practice: { q: "If the string makes 30° at height 60 m, find string length.", ans: "60 / (1/2) = <b>120 m</b>." },
        steps: [{ badge: "sin 60°", html: "120/√3 = <b>40√3 m</b>" }]
      },
      {
        id: "c9_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. If a shadow becomes shorter as the sun rises higher, does the sun's angle of elevation increase or decrease?",
        ans: "<div class='step-line'>tan θ = height / shadow. When denominator (shadow) decreases, tan θ increases ⇒ <b>angle of elevation INCREASES</b>.</div><span class='ans-box'>Increases</span>",
        teacherNote: "Noon = shortest shadow, steepest angle (near 90°); morning/evening = longest shadow, smallest angle!",
        practice: { q: "Does a longer shadow mean a smaller or larger elevation angle?", ans: "<b>Smaller</b> angle." },
        steps: [{ badge: "Inverse Link", html: "Shadow ↓ ⇒ θ ↑" }]
      },
      {
        id: "c9_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. From a point 15 m away from a tower's base, the angle of elevation of the top is 45°. Find the tower's height.",
        ans: "<div class='step-line'>tan 45° = h / 15 ⇒ 1 = h / 15 ⇒ <b>h = 15 m</b>.</div><span class='ans-box'>15 m</span>",
        teacherNote: "45° is the best angle on an exam — height ALWAYS equals horizontal distance!",
        practice: { q: "If observer's eye height is 1.5 m above ground, what is the total tower height?", ans: "15 + 1.5 = <b>16.5 m</b>." },
        steps: [{ badge: "tan 45° = 1", html: "<b>15 m</b>" }]
      },
      {
        id: "c9_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. Find the ratio of the height of a rod to its shadow when the sun's altitude is 60°.",
        ans: "<div class='step-line'>Height / Shadow = tan 60° = √3 / 1 ⇒ <b>√3 : 1</b>.</div><span class='ans-box'>√3 : 1</span>",
        teacherNote: "Write ratio in exact asked order: height FIRST, shadow SECOND!",
        practice: { q: "Find the ratio of height to shadow at sun's altitude 30°.", ans: "<b>1 : √3</b>." },
        steps: [{ badge: "tan 60°", html: "<b>√3 : 1</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c9_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. A tree breaks due to a storm and the broken part bends so the top touches the ground making 30° with it, 8 m from the foot of the tree. Find the total height of the tree.",
        ans: "<div class='step-line'>Standing part h₁: tan 30° = h₁ / 8 ⇒ <b>h₁ = 8/√3 m</b>.<br>Bent part h₂ (hypotenuse): cos 30° = 8 / h₂ ⇒ <b>h₂ = 16/√3 m</b>.</div><div class='step-line'>Total height = h₁ + h₂ = 24/√3 = <b>8√3 m</b> (≈ 13.86 m).</div><span class='ans-box'>8√3 m</span>",
        teacherNote: "<b>NCERT Ex 9.1 Q2!</b> Never forget to ADD both parts (standing + broken hypotenuse)!",
        practice: { q: "If the top touches 15 m from the foot at 30°, find original tree height.", ans: "15/√3 + 30/√3 = 45/√3 = <b>15√3 m</b>." },
        steps: [{ badge: "h₁ and h₂", html: "8/√3 + 16/√3 = 24/√3" }, { badge: "Rationalise", html: "<b>8√3 m</b>" }]
      },
      {
        id: "c9_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. A contractor installs two slides: for kids below 5 yrs (top 1.5 m, angle 30°) and older kids (top 3 m, angle 60°). Find the length of each slide.",
        ans: "<div class='step-line'>Slide 1: sin 30° = 1.5 / L₁ ⇒ 1/2 = 1.5 / L₁ ⇒ <b>L₁ = 3 m</b>.</div><div class='step-line'>Slide 2: sin 60° = 3 / L₂ ⇒ √3/2 = 3 / L₂ ⇒ L₂ = 6/√3 = <b>2√3 m</b> (≈ 3.46 m).</div><span class='ans-box'>3 m and 2√3 m</span>",
        teacherNote: "Slide length = hypotenuse, so use <b>sin</b> for both!",
        practice: { q: "Which slide is longer and by roughly how much?", ans: "2√3 ≈ 3.46 m is longer by <b>≈ 0.46 m</b>." },
        steps: [{ badge: "sin 30°", html: "L₁ = 3 m" }, { badge: "sin 60°", html: "L₂ = <b>2√3 m</b>" }]
      },
      {
        id: "c9_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. An observer 1.5 m tall is 28.5 m away from a chimney. The angle of elevation of its top from her eyes is 45°. Find the height of the chimney.",
        ans: "<div class='step-line'>Height above eye level: tan 45° = x / 28.5 ⇒ <b>x = 28.5 m</b>.</div><div class='step-line'>Total chimney height = x + eye height = 28.5 + 1.5 = <b>30 m</b>.</div><span class='ans-box'>30 m</span>",
        teacherNote: "Classic trap: stopping at 28.5 m loses a mark! Always add the observer's height (1.5 m)!",
        practice: { q: "If a 1.6 m tall observer stands 20 m away at 45°, find pole height.", ans: "20 + 1.6 = <b>21.6 m</b>." },
        steps: [{ badge: "tan 45°", html: "x = 28.5 m" }, { badge: "+ Eye Height", html: "28.5 + 1.5 = <b>30 m</b>" }]
      },
      {
        id: "c9_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. From the top of a 7 m high building, the angle of depression of a car on the road is 45°. Find the car's distance from the foot of the building.",
        ans: "<div class='step-line'>By alternate interior angles, elevation from car = <b>45°</b>.<br>tan 45° = 7 / d ⇒ 1 = 7 / d ⇒ <b>d = 7 m</b>.</div><span class='ans-box'>7 m</span>",
        teacherNote: "Always write 'alternate interior angles' when transferring depression angle down to the ground triangle!",
        practice: { q: "If depression angle is 30° instead (building 7 m), find distance d.", ans: "d = 7 / tan 30° = <b>7√3 m</b>." },
        steps: [{ badge: "Alt. Angle", html: "θ = 45°" }, { badge: "tan 45°", html: "<b>7 m</b>" }]
      },
      {
        id: "c9_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. The length of a string between a kite and a ground point is 85 m. If tan θ = 15/8 with the level ground, find the height of the kite.",
        ans: "<div class='step-line'>P/B = 15/8 ⇒ H = √(15² + 8²) = √(225 + 64) = √289 = <b>17</b> (8-15-17 triple!).</div><div class='step-line'>sin θ = P/H = 15/17 ⇒ h / 85 = 15 / 17 ⇒ h = 15 × 5 = <b>75 m</b>.</div><span class='ans-box'>75 m</span>",
        teacherNote: "Spot 85 = 17 × 5 immediately! Scale the whole 8-15-17 triangle by 5 → 40, 75, 85!",
        practice: { q: "Find the horizontal distance of the kite from the point.", ans: "8 × 5 = <b>40 m</b>." },
        steps: [{ badge: "8-15-17", html: "sin θ = 15/17" }, { badge: "Scale ×5", html: "<b>75 m</b>" }]
      },
      {
        id: "c9_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. From a point on the ground, the angle of elevation of the top of a tower is 30°. If the tower is 45 m high, find the distance of the point from the tower (√3 = 1.732).",
        ans: "<div class='step-line'>tan 30° = 45 / d ⇒ d = 45√3 = 45 × 1.732 = <b>77.94 m</b>.</div><span class='ans-box'>45√3 m (≈ 77.94 m)</span>",
        teacherNote: "Keep exact 45√3 first, then multiply 45 × 1.732 cleanly: 45×1.732 = 90×0.866 = 77.94!",
        practice: { q: "Find the straight-line distance from the point to the top of the tower.", ans: "45 / sin 30° = <b>90 m</b>." },
        steps: [{ badge: "tan 30°", html: "d = 45√3 = <b>77.94 m</b>" }]
      },
      {
        id: "c9_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. A bridge across a river makes 45° with the bank. If the bridge length across the river is 150 m, find the width of the river.",
        ans: "<div class='step-line'>sin 45° = width / 150 ⇒ 1/√2 = width / 150.<br>width = 150/√2 = <b>75√2 m</b> (≈ 106.05 m).</div><span class='ans-box'>75√2 m (≈ 106.05 m)</span>",
        teacherNote: "Rationalise 150/√2 = (150√2)/2 = 75√2 m!",
        practice: { q: "If the bridge makes 30° with the bank (length 150 m), find river width.", ans: "150 × 1/2 = <b>75 m</b>." },
        steps: [{ badge: "sin 45°", html: "150/√2 = <b>75√2 m</b>" }]
      },
      {
        id: "c9_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. From the top of a 50 m cliff, the angle of depression of a buoy is 60°. Find the distance of the buoy from the foot of the cliff.",
        ans: "<div class='step-line'>tan 60° = 50 / d ⇒ √3 = 50 / d ⇒ d = 50/√3 = <b>(50√3)/3 m</b> (≈ 28.87 m).</div><span class='ans-box'>50√3 / 3 m (≈ 28.87 m)</span>",
        teacherNote: "Quick check: since 60° is steep, distance d (28.9 m) should be LESS than height (50 m) ✓!",
        practice: { q: "What if the cliff height were 50√3 m?", ans: "d = 50√3 / √3 = <b>50 m</b>." },
        steps: [{ badge: "tan 60°", html: "50/√3 = <b>50√3/3 m</b>" }]
      },
      {
        id: "c9_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. An electrician repairs a fault at 3.7 m height on a 5 m electric pole. What ladder length inclined at 60° does she need to reach that point?",
        ans: "<div class='step-line'>Height needed = <b>3.7 m</b> (NOT 5 m — the fault is 1.3 m below the top!).</div><div class='step-line'>sin 60° = 3.7 / L ⇒ L = 7.4 / √3 = (7.4 × 1.732) / 3 ≈ <b>4.27 m</b>.</div><span class='ans-box'>≈ 4.27 m</span>",
        teacherNote: "Like NCERT Ex 9.1 Q2 variant (5 m pole, 1.3 m below top ⇒ 5 - 1.3 = 3.7 m). Read carefully!",
        practice: { q: "How far from the foot of the pole should the ladder stand?", ans: "3.7 / √3 ≈ <b>2.14 m</b>." },
        steps: [{ badge: "sin 60°", html: "L = 7.4/√3 ≈ <b>4.27 m</b>" }]
      },
      {
        id: "c9_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. A vertical tower casts a 12 m shadow when the sun's altitude is 60°. Find the tower height and its shadow when the altitude drops to 45°.",
        ans: "<div class='step-line'>At 60°: h = 12 tan 60° = <b>12√3 m</b> (≈ 20.78 m).</div><div class='step-line'>At 45°: shadow = h / tan 45° = h = <b>12√3 m</b>.</div><span class='ans-box'>Height = 12√3 m • Shadow at 45° = 12√3 m</span>",
        teacherNote: "At 45°, shadow = height automatically — zero extra calculation!",
        practice: { q: "Find the shadow length when altitude drops further to 30°.", ans: "12√3 × √3 = <b>36 m</b> (3× longer than at 60°!)." },
        steps: [{ badge: "At 60°", html: "h = 12√3 m" }, { badge: "At 45°", html: "shadow = <b>12√3 m</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c9_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. A statue 1.6 m tall stands on the top of a pedestal. From a ground point, the elevation of the top of the statue is 60° and of the top of the pedestal is 45°. Find the height of the pedestal.",
        ans: "<div class='step-line'>Let pedestal height = h and horizontal distance = x.<br>Small △ (45°): tan 45° = h / x ⇒ <b>x = h</b>.</div><div class='step-line'>Big △ (60°): tan 60° = (h + 1.6) / x ⇒ √3 = (h + 1.6) / h.<br>h(√3 - 1) = 1.6 ⇒ h = 1.6 / (√3 - 1) = 1.6(√3 + 1) / (3 - 1) = <b>0.8(√3 + 1) m</b> (≈ 2.19 m).</div><span class='ans-box'>0.8(√3 + 1) m (≈ 2.19 m)</span>",
        teacherNote: "<b>NCERT Ex 9.1 Q8!</b> Rationalise 1/(√3 - 1) = (√3 + 1)/2 immediately → 1.6/2 = 0.8!",
        practice: { q: "If a 20 m building has a flagstaff raising elevation from 45° to 60°, find flagstaff height.", ans: "x = 20; 20 + h = 20√3 ⇒ <b>20(√3 - 1) m</b>." },
        steps: [{ badge: "x = h", html: "h√3 = h + 1.6" }, { badge: "Rationalise", html: "<b>0.8(√3 + 1) m</b>" }]
      },
      {
        id: "c9_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. From a point P on the ground, the angle of elevation of the top of a 10 m tall building is 30°. A flag is hoisted on top and its top has elevation 45° from P. Find (i) distance from P to building and (ii) length of the flagstaff (√3 = 1.732).",
        ans: "<div class='step-line'><b>(i)</b> tan 30° = 10 / x ⇒ x = 10√3 = <b>17.32 m</b>.</div><div class='step-line'><b>(ii)</b> tan 45° = (10 + h) / x ⇒ 10 + h = 17.32 ⇒ <b>h = 7.32 m</b> (= 10(√3 - 1) m).</div><span class='ans-box'>Distance: 17.32 m • Flagstaff: 7.32 m</span>",
        teacherNote: "NCERT Example 4! Using exact 10√3 first makes 10√3 - 10 = 10(0.732) = 7.32 m effortless.",
        practice: { q: "Check: if flagstaff is 7.32 m and building is 10 m, total height = ?", ans: "<b>17.32 m</b> = x (matches tan 45° = 1 ✓!)." },
        steps: [{ badge: "x = 10√3", html: "17.32 m" }, { badge: "h = x - 10", html: "<b>7.32 m</b>" }]
      },
      {
        id: "c9_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. The shadow of a tower standing on level ground is found to be 40 m longer when the sun's altitude is 30° than when it is 60°. Find the height of the tower.",
        ans: "<div class='step-line'>Let shorter shadow = x (at 60°), height = h.<br>At 60°: h = x√3 ⇒ <b>x = h/√3</b>.<br>At 30°: tan 30° = h / (x + 40) ⇒ <b>x + 40 = h√3</b>.</div><div class='step-line'>Subtract: 40 = h√3 - h/√3 = (3h - h)/√3 = (2h)/√3 ⇒ <b>h = 20√3 m</b> (≈ 34.64 m).</div><span class='ans-box'>20√3 m</span>",
        teacherNote: "<b>Instant Shortcut for 30°–60° same-side shadows:</b> diff = (2h)/√3 ⇒ <b>h = (diff × √3)/2</b>! Here 40√3/2 = 20√3 m!",
        practice: { q: "If the shadow grows 60 m longer from 60° to 30°, find tower height.", ans: "60√3 / 2 = <b>30√3 m</b>." },
        steps: [{ badge: "Two Equations", html: "x = h/√3; x+40 = h√3" }, { badge: "Subtract", html: "2h/√3 = 40 ⇒ <b>20√3 m</b>" }]
      },
      {
        id: "c9_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. The angle of elevation of the top of a building from the foot of a tower is 30°, and the angle of elevation of the top of the tower from the foot of the building is 60°. If the tower is 50 m high, find the height of the building.",
        ans: "<div class='step-line'>Let distance between feet = d, building height = h.<br>From building foot to tower top: tan 60° = 50 / d ⇒ <b>d = 50/√3 m</b>.</div><div class='step-line'>From tower foot to building top: tan 30° = h / d ⇒ h = d / √3 = (50/√3)/√3 = <b>50/3 m</b> (16⅔ m).</div><span class='ans-box'>50/3 m (16⅔ m)</span>",
        teacherNote: "<b>NCERT Ex 9.1 Q9!</b> Divide by √3 twice → 50 / (√3 × √3) = <b>50/3 m</b> (tower is exactly 3× taller than building!).",
        practice: { q: "If tower height were 60 m instead, find building height.", ans: "60 / 3 = <b>20 m</b>!" },
        steps: [{ badge: "Find d", html: "d = 50/√3" }, { badge: "Find h", html: "d/√3 = <b>50/3 m</b>" }]
      },
      {
        id: "c9_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Two poles of equal heights stand opposite each other on either side of an 80 m wide road. From a point between them on the road, elevations of their tops are 60° and 30°. Find the height of each pole and the distances of the point from the poles.",
        ans: "<div class='step-line'>Let the point be x m from pole 1 (60°) and (80 - x) m from pole 2 (30°); common height = h.</div><div class='step-line'>h = x√3 and h = (80 - x)/√3.<br>Equate: x√3 = (80 - x)/√3 ⇒ 3x = 80 - x ⇒ 4x = 80 ⇒ <b>x = 20 m</b>.</div><div class='step-line'>Other distance = 80 - 20 = <b>60 m</b>. Height h = 20√3 ≈ <b>34.64 m</b>.</div><span class='ans-box'>Height: 20√3 m • Distances: 20 m and 60 m</span>",
        teacherNote: "<b>Notice the magic 1 : 3 split!</b> Whenever angles are 60° and 30° with equal heights, the road always splits in ratio <b>1 : 3</b> (20 m &amp; 60 m)!",
        practice: { q: "If the road is 100 m wide (same 60° &amp; 30° angles), find both distances and height.", ans: "<b>25 m, 75 m</b>; height = <b>25√3 m</b>." },
        steps: [{ badge: "Equate h", html: "3x = 80 - x ⇒ x = 20" }, { badge: "Results", html: "20 m, 60 m; h = <b>20√3 m</b>" }]
      },
      {
        id: "c9_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. As observed from the top of a 75 m high lighthouse from sea-level, the angles of depression of two ships (one directly behind the other on the same side) are 30° and 45°. Find the distance between the two ships.",
        ans: "<div class='step-line'>Nearer ship (45°): d₁ = 75 / tan 45° = <b>75 m</b>.<br>Farther ship (30°): d₂ = 75 / tan 30° = <b>75√3 m</b>.</div><div class='step-line'>Distance between ships = d₂ - d₁ = 75√3 - 75 = <b>75(√3 - 1) m</b> (≈ 54.9 m).</div><span class='ans-box'>75(√3 - 1) m (≈ 54.9 m)</span>",
        teacherNote: "Factor 75 out! Check: 75 × 0.732 = 54.9 m (shorter than 75 m, looks totally sensible ✓).",
        practice: { q: "What if the two ships were on <b>opposite</b> sides of the lighthouse?", ans: "Add instead of subtract: <b>75(√3 + 1) m</b> (≈ 204.9 m)!" },
        steps: [{ badge: "Two Ships", html: "d₁ = 75, d₂ = 75√3" }, { badge: "Subtract", html: "<b>75(√3 - 1) m</b>" }]
      },
      {
        id: "c9_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. From a point on a bridge across a river, the angles of depression of the banks on opposite sides of the river are 30° and 45°. If the bridge is 3 m above the banks, find the width of the river.",
        ans: "<div class='step-line'>Since the banks are on <b>opposite sides</b>, ADD the two horizontal segments:<br>Left part (30°): d₁ = 3 / tan 30° = <b>3√3 m</b>.<br>Right part (45°): d₂ = 3 / tan 45° = <b>3 m</b>.</div><div class='step-line'>Total width = d₁ + d₂ = 3√3 + 3 = <b>3(√3 + 1) m</b> (≈ 8.20 m).</div><span class='ans-box'>3(√3 + 1) m (≈ 8.20 m)</span>",
        teacherNote: "Read carefully: <b>same side ⇒ subtract</b>; <b>opposite sides ⇒ add</b>!",
        practice: { q: "If the bridge were 10 m above the banks (same 30° and 45°), find river width.", ans: "<b>10(√3 + 1) m</b> (≈ 27.32 m)." },
        steps: [{ badge: "Opposite Sides", html: "d₁ = 3√3, d₂ = 3" }, { badge: "Add", html: "<b>3(√3 + 1) m</b>" }]
      },
      {
        id: "c9_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower.",
        ans: "<div class='step-line'>Lower △ (depression 45°): horizontal distance d = 7 / tan 45° = <b>7 m</b>.</div><div class='step-line'>Upper △ (elevation 60°): height above building h₁ = d tan 60° = <b>7√3 m</b>.</div><div class='step-line'>Total tower height = 7 + 7√3 = <b>7(√3 + 1) m</b> (≈ 19.12 m).</div><span class='ans-box'>7(√3 + 1) m (≈ 19.12 m)</span>",
        teacherNote: "<b>NCERT Ex 9.1 Q12!</b> Find the shared horizontal distance d from the lower triangle FIRST, then jump to the upper triangle!",
        practice: { q: "If building is 10 m high (same 60° elevation, 45° depression), find tower height.", ans: "<b>10(√3 + 1) m</b>." },
        steps: [{ badge: "Lower △ (45°)", html: "d = 7 m" }, { badge: "Upper △ (60°)", html: "7 + 7√3 = <b>7(√3+1) m</b>" }]
      },
      {
        id: "c9_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. A 1.5 m tall boy stands at some distance from a 30 m tall building. As he walks towards it, the angle of elevation of the top increases from 30° to 60°. Find the distance he walked.",
        ans: "<div class='step-line'>Effective height above boy's eyes = 30 - 1.5 = <b>28.5 m</b>.</div><div class='step-line'>Initial dist (30°): d₁ = 28.5√3.<br>Final dist (60°): d₂ = 28.5/√3.<br>Distance walked = d₁ - d₂ = 28.5(√3 - 1/√3) = 28.5 × (2/√3) = 57/√3 = <b>19√3 m</b> (≈ 32.91 m).</div><span class='ans-box'>19√3 m (≈ 32.91 m)</span>",
        teacherNote: "<b>NCERT Ex 9.1 Q6!</b> Notice 57 ÷ 3 = 19, so 57/√3 rationalises cleanly to <b>19√3 m</b>!",
        practice: { q: "Verify 30 - 1.5 = 28.5 and 2 × 28.5 / √3.", ans: "57/√3 = (57√3)/3 = <b>19√3 m ✓</b>." },
        steps: [{ badge: "Effective h", html: "30 - 1.5 = 28.5 m" }, { badge: "Subtract d₁-d₂", html: "57/√3 = <b>19√3 m</b>" }]
      },
      {
        id: "c9_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q30. A TV tower stands vertically on a canal bank. From a point directly opposite on the other bank, elevation of its top is 60°. From another point 20 m further back on the same line, elevation is 30°. Find the height of the tower and width of the canal.",
        ans: "<div class='step-line'>Let canal width = x, tower height = h.<br>h = x√3 and h = (x + 20)/√3.</div><div class='step-line'>Equate: 3x = x + 20 ⇒ 2x = 20 ⇒ <b>x = 10 m</b>.<br>Height h = 10√3 ≈ <b>17.32 m</b>.</div><span class='ans-box'>Width: 10 m • Height: 10√3 m</span>",
        teacherNote: "<b>NCERT Ex 9.1 Q11!</b> For 30° &amp; 60° on same side, the extra 20 m is ALWAYS <b>double</b> the canal width (x = 10 m)!",
        practice: { q: "If the second point is 30 m further back, find canal width and tower height.", ans: "x = <b>15 m</b>; h = <b>15√3 m</b>." },
        steps: [{ badge: "Equate h", html: "3x = x + 20 ⇒ x = 10 m" }, { badge: "Find h", html: "<b>10√3 m</b>" }]
      },

      /* ==================== PART D – 4 MARK PROOFS & CASE STUDY (10) ==================== */
      {
        id: "c9_q31", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Top NCERT)", level: "both",
        q: "Q31. A 1.2 m tall girl spots a balloon moving horizontally in a line at height 88.2 m from the ground. The elevation changes from 60° to 30° after some time. Find the distance travelled by the balloon.",
        ans: "<div class='step-line'>Height above girl's eyes: h = 88.2 - 1.2 = <b>87 m</b>!</div><div class='step-line'>1st position (60°): x₁ = 87 / √3 = <b>29√3 m</b>.<br>2nd position (30°): x₂ = <b>87√3 m</b>.</div><div class='step-line'>Distance travelled = x₂ - x₁ = 87√3 - 29√3 = <b>58√3 m</b> (≈ 100.46 m).</div><span class='ans-box'>58√3 m (≈ 100.46 m)</span>",
        teacherNote: "<b>NCERT Ex 9.1 Q14!</b> Notice 88.2 - 1.2 = 87 is divisible by 3 (87/3 = 29)! Instant sanity check!",
        practice: { q: "If the balloon took 10 seconds to move this distance, find its speed (√3 = 1.732).", ans: "100.46 / 10 ≈ <b>10.05 m/s</b>." },
        steps: [{ badge: "Subtract Eyes", html: "h = 87 m" }, { badge: "x₂ - x₁", html: "87√3 - 29√3 = <b>58√3 m</b>" }]
      },
      {
        id: "c9_q32", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Top NCERT)", level: "both",
        q: "Q32. A straight highway leads to the foot of a tower. A man on top observes a car at depression 30° approaching at uniform speed. Six seconds later, depression is 60°. Find the further time taken by the car to reach the foot of the tower.",
        ans: "<div class='step-line'>Let tower height = h, speed = v.<br>Distance at 30° = h√3; distance at 60° = h/√3.</div><div class='step-line'>Distance covered in 6 s = h√3 - h/√3 = <b>(2h)/√3</b>.<br>Remaining distance = <b>h/√3</b> — EXACTLY <b>HALF</b> the distance covered in 6 s!</div><div class='step-line'>At uniform speed, remaining time = 6 / 2 = <b>3 seconds</b>!</div><span class='ans-box'>3 seconds</span>",
        teacherNote: "<b>NCERT Ex 9.1 Q15 — pure magic!</b> Time doesn't depend on tower height at all: from 30°→60° takes t seconds, then 60°→foot ALWAYS takes <b>t/2 seconds</b>!",
        practice: { q: "If depression goes from 30° to 60° in 10 seconds, how many more seconds to reach the tower?", ans: "10 / 2 = <b>5 seconds</b>!" },
        steps: [{ badge: "Compare Distances", html: "Walked 2h/√3; Left h/√3" }, { badge: "Half Distance", html: "6 / 2 = <b>3 seconds</b>" }]
      },
      {
        id: "c9_q33", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q33. An aeroplane flying horizontally 3000 m above ground has elevation 60° from a point. After 15 seconds, the elevation becomes 30°. Find the speed of the aeroplane in m/s and km/h (√3 = 1.732).",
        ans: "<div class='step-line'>d₁ (60°) = 3000/√3 = <b>1000√3 m</b>; d₂ (30°) = <b>3000√3 m</b>.<br>Distance flown in 15 s = 3000√3 - 1000√3 = <b>2000√3 m</b>.</div><div class='step-line'>Speed (m/s) = (2000√3) / 15 = (400√3)/3 ≈ <b>230.93 m/s</b>.<br>Speed (km/h) = (2000√3/15) × (18/5) = <b>480√3 ≈ 831.36 km/h</b>.</div><span class='ans-box'>≈ 230.9 m/s • ≈ 831.4 km/h</span>",
        teacherNote: "Multiplying m/s by <b>18/5</b> converts directly to km/h — check: jet plane speed ≈ 830 km/h makes total real-world sense ✓!",
        practice: { q: "If altitude were 1500√3 m and time were 15 s (60°→30°), find speed in m/s.", ans: "d₂ - d₁ = 4500 - 1500 = 3000 m ⇒ <b>200 m/s (720 km/h)</b>!" },
        steps: [{ badge: "d₂ - d₁", html: "2000√3 m in 15 s" }, { badge: "Speed", html: "<b>230.9 m/s (831.4 km/h)</b>" }]
      },
      {
        id: "c9_q34", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q34. From the top of a multi-storeyed building, the angles of depression of the top and bottom of an 8 m tall building are 30° and 45° respectively. Find the height of the multi-storeyed building and the distance between the two buildings.",
        ans: "<div class='step-line'>Let tall building height = H and distance = d.<br>Bottom (45°): tan 45° = H / d ⇒ <b>d = H</b>.</div><div class='step-line'>Top (30°): tan 30° = (H - 8) / d ⇒ 1/√3 = (H - 8) / H.<br>H = H√3 - 8√3 ⇒ H(√3 - 1) = 8√3 ⇒ H = 8√3(√3 + 1)/2 = <b>4(3 + √3) m</b> (≈ 18.93 m).</div><div class='step-line'>Distance d = H = <b>4(3 + √3) m</b> (≈ 18.93 m).</div><span class='ans-box'>Height = Distance = 4(3 + √3) m</span>",
        teacherNote: "<b>NCERT Example 6!</b> Watch how √3(√3 + 1) = 3 + √3 cleanly gives both H and d!",
        practice: { q: "Check H - 8 for H = 4(3 + √3) ≈ 18.93 m.", ans: "10.93 / 18.93 ≈ 0.577 = <b>tan 30° ✓</b>!" },
        steps: [{ badge: "d = H", html: "H(√3 - 1) = 8√3" }, { badge: "Rationalise", html: "<b>4(3 + √3) m</b>" }]
      },
      {
        id: "c9_q35", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q35. The angle of elevation of a cloud from a point h metres above a lake is α, and the angle of depression of its reflection in the lake is β. Prove that the height of the cloud above the lake is h(tan β + tan α) / (tan β - tan α). (Check with h = 60 m, α = 30°, β = 60°.)",
        ans: "<div class='step-line'>Let cloud height above lake = H, horizontal distance = x.<br>Above observer: <b>x = (H - h) / tan α</b>.<br>Reflection lies H m BELOW lake, so (H + h) m below observer: <b>x = (H + h) / tan β</b>.</div><div class='step-line'>Equate: (H - h) tan β = (H + h) tan α ⇒ H(tan β - tan α) = h(tan β + tan α)<br>⇒ <b>H = h(tan β + tan α) / (tan β - tan α)</b>.</div><div class='step-line'>Check (h = 60, α = 30°, β = 60°): H = 60(√3 + 1/√3)/(√3 - 1/√3) = 60(4/2) = <b>120 m</b>!</div><span class='ans-box'>Proved • Numerical: 120 m</span>",
        teacherNote: "<b>Top CBSE Classic!</b> Remember: reflection is H m BELOW the lake surface, so its drop below the observer is <b>H + h</b> (NOT H - h)!",
        practice: { q: "Find H if h = 200 m, α = 30°, β = 60°.", ans: "200 × (4/2) = <b>400 m</b> (always 2h for 30° &amp; 60°!)." },
        steps: [{ badge: "Two x Equations", html: "(H-h)/tan α = (H+h)/tan β" }, { badge: "Solve H", html: "<b>h(tan β+tan α)/(tan β-tan α) ✓</b>" }]
      },
      {
        id: "c9_q36", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q36. A lighthouse 60 m high stands at sea. Two rescue boats A and B are in line on the same side with depression angles 60° (A) and 30° (B).<br>(i) Find distance of boat A from lighthouse.<br>(ii) Find distance of boat B from lighthouse.<br>(iii) Find distance between A and B.",
        ans: "<div class='step-line'><b>(i)</b> dₐ = 60 / tan 60° = 60/√3 = <b>20√3 m</b> (≈ 34.64 m).</div><div class='step-line'><b>(ii)</b> d_b = 60 / tan 30° = <b>60√3 m</b> (≈ 103.92 m).</div><div class='step-line'><b>(iii)</b> AB = 60√3 - 20√3 = <b>40√3 m</b> (≈ 69.28 m).</div><span class='ans-box'>A: 20√3 m • B: 60√3 m • AB: 40√3 m</span>",
        teacherNote: "Notice the clean ratio: dₐ : AB : d_b = 1 : 2 : 3 (20√3 : 40√3 : 60√3)!",
        practice: { q: "Which boat is closer to the lighthouse, and why?", ans: "<b>Boat A</b> — larger depression angle (60° &gt; 30°) means closer!" },
        steps: [{ badge: "dₐ & d_b", html: "20√3 and 60√3" }, { badge: "AB", html: "<b>40√3 m</b>" }]
      },
      {
        id: "c9_q37", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q37. A drone hovers vertically above point O on a flat school ground. Two students stand at P (elevation 45°) and Q (elevation 30°) on opposite sides of O. If the drone is 30 m high:<br>(i) Find OP.<br>(ii) Find OQ.<br>(iii) Find total distance PQ between the students (√3 = 1.732).",
        ans: "<div class='step-line'><b>(i)</b> OP = 30 / tan 45° = <b>30 m</b>.</div><div class='step-line'><b>(ii)</b> OQ = 30 / tan 30° = <b>30√3 ≈ 51.96 m</b>.</div><div class='step-line'><b>(iii)</b> PQ = 30 + 51.96 = <b>81.96 m</b> (= 30(1 + √3) m).</div><span class='ans-box'>OP: 30 m • OQ: 30√3 m • PQ: 81.96 m</span>",
        teacherNote: "Opposite sides → ADD OP and OQ!",
        practice: { q: "If both students were on the same side of O, find distance PQ.", ans: "51.96 - 30 = <b>21.96 m</b>." },
        steps: [{ badge: "OP & OQ", html: "30 m, 30√3 m" }, { badge: "Add", html: "<b>81.96 m</b>" }]
      },
      {
        id: "c9_q38", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q38. From the top of a 120 m high tower, a man sees two cyclists approaching on opposite sides at angles of depression 30° and 60°. Find the distance between the two cyclists (√3 = 1.732).",
        ans: "<div class='step-line'>d₁ = 120/√3 = <b>40√3 m</b>; d₂ = <b>120√3 m</b>.</div><div class='step-line'>Total distance = d₁ + d₂ = 160√3 = 160 × 1.732 = <b>277.12 m</b>.</div><span class='ans-box'>160√3 m (≈ 277.12 m)</span>",
        teacherNote: "Combine surds first: 40√3 + 120√3 = 160√3, THEN multiply once by 1.732!",
        practice: { q: "If both cyclists were on the same side, find the distance between them.", ans: "120√3 - 40√3 = <b>80√3 ≈ 138.56 m</b>." },
        steps: [{ badge: "d₁ + d₂", html: "40√3 + 120√3 = 160√3" }, { badge: "Decimal", html: "<b>277.12 m</b>" }]
      },
      {
        id: "c9_q39", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q39. A window is 15 m above the street. From the window, the angles of elevation and depression of the top and foot of another house across the street are 30° and 45°. Show that the height of the opposite house is 15(1 + 1/√3) = 5(3 + √3) m (≈ 23.66 m).",
        ans: "<div class='step-line'>From depression 45°: street width d = 15 / tan 45° = <b>15 m</b>.</div><div class='step-line'>Upper part above window: h₁ = d tan 30° = 15/√3 = <b>5√3 m</b>.</div><div class='step-line'>Total height = 15 + 5√3 = <b>5(3 + √3) m</b> ≈ 15 + 8.66 = <b>23.66 m</b>.</div><span class='ans-box'>5(3 + √3) m (≈ 23.66 m)</span>",
        teacherNote: "Rationalising 15/√3 = 5√3 lets you factor out 5 cleanly!",
        practice: { q: "If the window is 12 m high instead, find the opposite house height.", ans: "12 + 4√3 = <b>4(3 + √3) m</b>." },
        steps: [{ badge: "Street Width", html: "d = 15 m" }, { badge: "Total h", html: "15 + 5√3 = <b>5(3+√3) m</b>" }]
      },
      {
        id: "c9_q40", part: "PART D – 4 MARK TWO-TRIANGLE & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q40. A round balloon of radius r subtends an angle α at the eye of an observer while the angle of elevation of its centre is β. Prove that the height of the centre of the balloon is r sin β cosec(α/2).",
        ans: "<div class='step-line'>Draw two tangents OA and OB from observer O to balloon centre C. By symmetry, line OC bisects ∠AOB ⇒ <b>∠AOC = α/2</b>.</div><div class='step-line'>In right △OAC (∠A = 90°, tangent ⊥ radius):<br>sin(α/2) = r / OC ⇒ <b>OC = r cosec(α/2)</b>.</div><div class='step-line'>In right △OCD (CD = height h above ground):<br>sin β = h / OC ⇒ <b>h = OC sin β = r sin β cosec(α/2)</b>.</div><span class='ans-box'>Hence proved: h = r sin β cosec(α/2)</span>",
        teacherNote: "Gorgeous bridge between Ch 9 (Trig) and Ch 10 (Circles)! Two linked right triangles sharing hypotenuse OC!",
        practice: { q: "If r = 2 m, α = 60°, β = 45°, find the height of the centre.", ans: "2 × (1/√2) × cosec 30° = 2 × (1/√2) × 2 = <b>2√2 m</b>." },
        steps: [{ badge: "In △OAC", html: "OC = r cosec(α/2)" }, { badge: "In △OCD", html: "<b>h = r sin β cosec(α/2) ✓</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c9_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. Two towers of heights h₁ and h₂ stand on level ground. At the midpoint of the line joining their feet, the angles of elevation of their tops are 60° and 30° respectively. Prove that h₁ : h₂ = 3 : 1.",
        ans: "<div class='step-line'>Let the distance between their feet be 2d, so each tower is at distance <b>d</b> from the midpoint.</div><div class='step-line'>h₁ = d tan 60° = <b>d√3</b>.<br>h₂ = d tan 30° = <b>d/√3</b>.</div><div class='step-line'>Ratio h₁ / h₂ = (d√3) / (d/√3) = √3 × √3 = <b>3 / 1 (i.e., 3 : 1)</b>.</div><span class='ans-box'>Hence proved: h₁ : h₂ = 3 : 1</span>",
        teacherNote: "Instant ratio trick: for two towers viewed from the midpoint at angles 60° and 30°, their heights are ALWAYS in ratio <b>tan 60° : tan 30° = 3 : 1</b> (uses zero complementary-angle formulas!).",
        practice: { q: "If the shorter tower is 12 m high, find the taller tower's height.", ans: "3 × 12 = <b>36 m</b>." },
        steps: [{ badge: "Same Base d", html: "h₁ = d√3, h₂ = d/√3" }, { badge: "Divide", html: "<b>h₁ : h₂ = 3 : 1 ✓</b>" }]
      },
      {
        id: "c9_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. A vertical flagstaff stands on a horizontal plane. From a point on the plane, the angles of elevation of the bottom and top of the flagstaff are α and β respectively. Prove that the height of the flagstaff is h(tan β - tan α)/tan α, where h is the pedestal height.",
        ans: "<div class='step-line'>Let distance = d, pedestal height = h, flagstaff height = f.<br>From bottom: tan α = h / d ⇒ <b>d = h / tan α</b>.</div><div class='step-line'>From top: tan β = (h + f) / d ⇒ h + f = d tan β = (h tan β) / tan α.</div><div class='step-line'>Subtract h: f = h(tan β / tan α - 1) = <b>h(tan β - tan α) / tan α</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "General symbolic version of Q21 &amp; Q22 — test with α = 45°, β = 60°: f = h(√3 - 1) ✓!",
        practice: { q: "Substitute h = 20 m, α = 45°, β = 60°.", ans: "20(√3 - 1) / 1 = <b>20(√3 - 1) m</b>." },
        steps: [{ badge: "d = h/tan α", html: "h + f = h tan β/tan α" }, { badge: "Isolate f", html: "<b>h(tan β-tan α)/tan α ✓</b>" }]
      },
      {
        id: "c9_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q43. A man on a cliff observes a boat at depression 30° sailing uniformly towards shore. After 6 minutes, depression is 45°. Find the total time (in minutes) from the first sighting to reach shore (√3 = 1.732).",
        ans: "<div class='step-line'>d₁ = h√3; d₂ = h. Distance in 6 min = h(√3 - 1).<br>Remaining distance = h.</div><div class='step-line'>Remaining time = 6 × [h / (h(√3 - 1))] = 6 / (√3 - 1) = 3(√3 + 1) ≈ <b>8.20 min</b>.</div><div class='step-line'><b>Total time</b> from 1st sighting = 6 + 8.20 = <b>14.20 min</b> (≈ 14 min 12 s).</div><span class='ans-box'>Remaining: 8.20 min • Total: 14.20 min</span>",
        teacherNote: "Watch the wording: 'TOTAL time from the first sighting' means ADD the initial 6 minutes!",
        practice: { q: "Convert 0.20 minutes to seconds.", ans: "0.20 × 60 = <b>12 seconds</b>." },
        steps: [{ badge: "Remaining", html: "3(√3+1) ≈ 8.20 min" }, { badge: "Add 6 min", html: "<b>14.20 min</b>" }]
      },
      {
        id: "c9_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. A ladder rests against a wall at inclination α to the horizontal. Its foot is pulled away a distance 'a' so it slides down 'b' along the wall, making inclination β. Show that a/b = (cos β - cos α) / (sin α - sin β).",
        ans: "<div class='step-line'>Let ladder length = L.<br>Horizontal pull: <b>a = L cos β - L cos α = L(cos β - cos α)</b>.<br>Vertical slide: <b>b = L sin α - L sin β = L(sin α - sin β)</b>.</div><div class='step-line'>Divide a by b (L cancels!): <b>a/b = (cos β - cos α) / (sin α - sin β)</b>.</div><span class='ans-box'>Hence proved</span>",
        teacherNote: "Classic NCERT Exemplar problem! Ladder length L stays constant in both positions and cancels completely!",
        practice: { q: "Check signs: when pulled away, does β become smaller than α?", ans: "<b>Yes</b> ⇒ cos β &gt; cos α and sin α &gt; sin β, so both a and b are positive ✓!" },
        steps: [{ badge: "Two Positions", html: "a = L(cos β-cos α), b = L(sin α-sin β)" }, { badge: "Divide", html: "L cancels ✓" }]
      },
      {
        id: "c9_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> When the angle of elevation of the top of a tower increases from 30° to 60°, the observer moves closer to the tower.<br><b>Reason (R):</b> For constant height h, horizontal distance d = h / tan θ decreases as θ increases from 0° to 90°.",
        ans: "<div class='step-line'>As θ rises from 30° to 60°, tan θ rises from 1/√3 to √3, so d = h/tan θ shrinks from h√3 to h/√3 ⇒ observer IS closer.<br>Both A and R are <b>TRUE</b>, and R correctly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Always compare concrete values (h√3 vs h/√3) to stay 100% sure on Assertion–Reason!",
        practice: { q: "What is the exact fraction d(60°) / d(30°)?", ans: "(h/√3) / (h√3) = <b>1/3</b>." },
        steps: [{ badge: "Check Formula", html: "d = h/tan θ ↓ ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c9_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. From the top of a <b>12 m high</b> school building, the angle of elevation of the top of a mobile transmission tower is <b>60°</b> and the angle of depression of its foot is <b>30°</b>.<br><b>(i)</b> State the angle of elevation of the top of the building from the foot of the tower, with geometric reason.<br><b>(ii)</b> Find the horizontal distance <b>d</b> between the building and the tower (exact and decimal, √3 = 1.732).<br><b>(iii)</b> Find the total height <b>H</b> of the transmission tower.<br><b>(iv)</b> Find the straight-line distance <b>L</b> from the observer to the top of the tower.",
        ans: "<div class='step-line'><b>(i)</b> Horizontal line of sight BM ∥ flat ground AC. By <b>alternate interior angles</b>, angle of elevation from tower foot C to building top B = <b>∠BCA = 30°</b>.</div><div class='step-line'><b>(ii) Lower Right △BAC (∠A = 90°, ∠BCA = 30°):</b><br>tan 30° = AB / AC = 12 / d ⇒ 1/√3 = 12 / d ⇒ <b>d = 12√3 m</b> ≈ 12 × 1.732 = <b>20.78 m</b>.</div><div class='step-line'><b>(iii) Upper Right △BMD (∠M = 90°, ∠DBM = 60°):</b><br>Here BM = d = 12√3 m and CM = AB = 12 m.<br>tan 60° = MD / BM ⇒ √3 = h₁ / (12√3) ⇒ h₁ = 12 × 3 = <b>36 m</b>.<br>Total tower height H = CM + MD = 12 + 36 = <b>48 m</b>!</div><div class='step-line'><b>(iv) Straight-Line Distance L = BD:</b><br>cos 60° = BM / BD ⇒ 1/2 = (12√3) / L ⇒ <b>L = 24√3 m</b> ≈ 24 × 1.732 = <b>41.57 m</b>.<br><i>Check (Pythagoras):</i> (12√3)² + 36² = 432 + 1296 = 1728 = (24√3)² ✓.</div><span class='ans-box'>∠BCA = 30° • d = 12√3 m (20.78 m) • H = 48 m • L = 24√3 m (41.57 m)</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 286' role='img' aria-label='Angle of elevation 60 degrees and angle of depression 30 degrees from 12 m building to 48 m tower' style='width:100%;max-width:460px;height:auto;display:block;margin:0 auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;'><line x1='40' y1='248' x2='375' y2='248' stroke='#0f172a' stroke-width='2.4'/><line x1='115' y1='248' x2='115' y2='200' stroke='#0f172a' stroke-width='3.2'/><line x1='198.1' y1='248' x2='198.1' y2='56' stroke='#0f172a' stroke-width='3.2'/><line x1='115' y1='200' x2='198.1' y2='200' stroke='#475569' stroke-width='1.8' stroke-dasharray='6,4'/><line x1='115' y1='200' x2='198.1' y2='56' stroke='#b91c1c' stroke-width='2.4'/><line x1='115' y1='200' x2='198.1' y2='248' stroke='#0284c7' stroke-width='2.2'/><polyline points='115,240 123,240 123,248' fill='none' stroke='#0f172a' stroke-width='1.4'/><polyline points='190.1,200 190.1,192 198.1,192' fill='none' stroke='#475569' stroke-width='1.4'/><polyline points='190.1,248 190.1,240 198.1,240' fill='none' stroke='#0f172a' stroke-width='1.4'/><path d='M 149,200 A 34,34 0 0,0 132,170.6' fill='none' stroke='#b91c1c' stroke-width='2'/><path d='M 149,200 A 34,34 0 0,1 144.4,217' fill='none' stroke='#0284c7' stroke-width='2'/><path d='M 164.1,248 A 34,34 0 0,1 168.7,231' fill='none' stroke='#0284c7' stroke-width='2'/><circle cx='115' cy='200' r='3.5' fill='#0f172a'/><circle cx='198.1' cy='56' r='3.5' fill='#b91c1c'/><circle cx='198.1' cy='248' r='3.5' fill='#0f172a'/><text x='103' y='203' text-anchor='end' font-family='sans-serif' font-size='13' font-weight='700' fill='#0f172a'>B</text><text x='103' y='254' text-anchor='end' font-family='sans-serif' font-size='13' font-weight='700' fill='#0f172a'>A</text><text x='204' y='52' text-anchor='start' font-family='sans-serif' font-size='13' font-weight='700' fill='#b91c1c'>D (Tower Top)</text><text x='207' y='204' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='700' fill='#475569'>M</text><text x='207' y='254' text-anchor='start' font-family='sans-serif' font-size='13' font-weight='700' fill='#0f172a'>C</text><text x='105' y='228' text-anchor='end' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>12 m</text><text x='149' y='173' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='700' fill='#b91c1c'>60°</text><text x='152' y='215' text-anchor='start' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#0284c7'>30°</text><text x='161' y='237' text-anchor='end' font-family='sans-serif' font-size='11' font-weight='700' fill='#0284c7'>alt. 30°</text><text x='156' y='268' text-anchor='middle' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>d = 12√3 m</text><text x='207' y='132' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>h₁ = 36 m</text><text x='207' y='228' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='600' fill='#334155'>12 m</text><line x1='286' y1='56' x2='286' y2='248' stroke='#334155' stroke-width='1.5'/><line x1='280' y1='56' x2='292' y2='56' stroke='#334155' stroke-width='1.5'/><line x1='280' y1='248' x2='292' y2='248' stroke='#334155' stroke-width='1.5'/><text x='296' y='156' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='800' fill='#0f172a'>H = 48 m</text><text x='145' y='124' text-anchor='end' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#b91c1c'>L = 24√3 m</text><rect x='298' y='64' width='152' height='58' rx='7' fill='#eff6ff' stroke='#93c5fd' stroke-width='1.4'/><text x='374' y='82' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='700' fill='#1e3a8a'>Horizontal Line BM</text><text x='374' y='98' text-anchor='middle' font-family='sans-serif' font-size='10.5' font-weight='600' fill='#b91c1c'>↑ Elevation = 60° (above)</text><text x='374' y='113' text-anchor='middle' font-family='sans-serif' font-size='10.5' font-weight='600' fill='#0284c7'>↓ Depression = 30° (below)</text></svg><div class='diagram-cap'>Fig 9.1: True-scale 30°/60° diagram showing observer at B, horizontal line of sight BM, angle of elevation (60°), angle of depression (30°), and alternate interior angle ∠BCA = 30°.</div></div>",
        teacherNote: "<b>Two-Angle Shortcut Check!</b> Whenever depression to the foot is 30° and elevation to the top is 60°, the upper height h₁ is always <b>3×</b> the building height (12 × 3 = 36 m), making total tower height <b>4×</b> the building height (12 × 4 = 48 m)!",
        practice: {
          q: "From the top of a 10 m building, the angle of elevation of the top of a tower is 60° and the angle of depression of its foot is 30°. Find the distance between them and total tower height.",
          ans: "d = 10√3 ≈ <b>17.32 m</b>; h₁ = 10√3 × √3 = 30 m ⇒ Total height = 10 + 30 = <b>40 m</b>."
        },
        steps: [
          {
            badge: "Part (i): Transfer Depression Angle",
            html: "<div class='bb-factor-box'>Horizontal line of sight <b>BM ∥ ground AC</b><br>∠MBC = 30° (angle of depression)<br>⇒ <span class='bb-ans-pill'>∠BCA = 30° (alternate interior angles)</span></div>",
            note: "Both elevation and depression are measured from the horizontal — never from the vertical wall! The Z-shape between BM and AC transfers 30° cleanly to ∠BCA.",
            speech: "First, look at the horizontal line of sight B M through the observer's eye. It is parallel to the flat ground A C. So the 30 degree angle of depression drops down as an equal 30 degree alternate interior angle at the foot of the tower."
          },
          {
            badge: "Part (ii): Lower △BAC ⇒ Distance d",
            html: "<div class='bb-factor-box'>tan 30° = AB / AC = 12 / d<br>1 / √3 = 12 / d ⇒ d = <b>12√3 m</b><br>d ≈ 12 × 1.732 = <span class='bb-ans-pill'>20.78 m</span></div>",
            note: "Find the shared horizontal distance d from the lower triangle FIRST — it bridges directly to the upper triangle!",
            speech: "Now work in the lower right triangle B A C. Tan 30 degrees equals 12 over d. Since tan 30 is 1 over root 3, d equals 12 root 3 metres, approximately 20.78 metres."
          },
          {
            badge: "Part (iii): Upper △BMD ⇒ Tower Height H",
            html: "<div class='bb-factor-box'>BM = d = 12√3 m &nbsp;|&nbsp; tan 60° = h₁ / BM<br>√3 = h₁ / (12√3) ⇒ h₁ = 12 × 3 = <b>36 m</b><br>Total H = 12 + 36 = <span class='bb-ans-pill'>48 m</span></div>",
            note: "Watch how cleanly √3 × √3 = 3 gives an exact integer 36 m! Remember to ADD the 12 m building height below M.",
            speech: "Move to the upper right triangle B M D. Tan 60 degrees is root 3, so h one equals 12 root 3 times root 3, which is 36 metres. Don't forget to add the 12 metre building height below M, giving total tower height 48 metres."
          },
          {
            badge: "Part (iv): Line-of-Sight Distance L",
            html: "<div class='bb-factor-box'>cos 60° = BM / L ⇒ 1/2 = (12√3) / L<br>L = 2 × 12√3 = <b>24√3 m</b> ≈ <span class='bb-ans-pill'>41.57 m</span></div>",
            note: "Quick check using Pythagoras: (12√3)² + 36² = 432 + 1296 = 1728 = (24√3)² ✓!",
            speech: "Finally, to find the straight-line distance L to the top of the tower, use cosine 60 degrees equal to base over hypotenuse. One-half equals 12 root 3 over L, giving L equals 24 root 3 metres, approximately 41.57 metres."
          }
        ]
      },
      {
        id: "c9_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. A straight park avenue leads directly to the foot O of a <b>45 m tall</b> heritage monument OT. From point A on the avenue, the angle of elevation of top T is <b>30°</b>. A cyclist rides uniformly towards the monument and reaches point B after <b>10 seconds</b>, where the elevation becomes <b>60°</b>.<br><b>(i)</b> Find the horizontal distances OA and OB from the foot of the monument (√3 = 1.732).<br><b>(ii)</b> Find the distance AB covered by the cyclist in 10 seconds.<br><b>(iii)</b> Find the cyclist's speed in <b>m/s</b> and <b>km/h</b>.<br><b>(iv)</b> Find the additional time needed to reach the foot O from point B.",
        ans: "<div class='step-line'><b>(i) Distances OB and OA:</b><br>In right △BOT (60°): tan 60° = 45 / OB ⇒ √3 = 45 / OB ⇒ OB = 45/√3 = <b>15√3 m</b> ≈ <b>25.98 m</b>.<br>In right △AOT (30°): tan 30° = 45 / OA ⇒ 1/√3 = 45 / OA ⇒ OA = <b>45√3 m</b> ≈ <b>77.94 m</b>.</div><div class='step-line'><b>(ii) Distance Travelled AB:</b><br>AB = OA - OB = 45√3 - 15√3 = <b>30√3 m</b> ≈ <b>51.96 m</b>. (Check: 77.94 - 25.98 = 51.96 m ✓.)</div><div class='step-line'><b>(iii) Speed of Cyclist:</b><br>Speed (m/s) = AB / 10 = (30√3) / 10 = <b>3√3 m/s</b> ≈ <b>5.20 m/s</b>.<br>Speed (km/h) = (3√3) × (18/5) = (54√3)/5 = 10.8√3 ≈ <b>18.71 km/h</b>.</div><div class='step-line'><b>(iv) Further Time from B to O:</b><br>Remaining distance OB = 15√3 m.<br>Time = OB / speed = (15√3) / (3√3) = <b>5 seconds</b>! (Exact half of 10 s!)</div><span class='ans-box'>OB=15√3, OA=45√3 m • AB=30√3 m • 3√3 m/s (18.71 km/h) • 5 s</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 228' role='img' aria-label='Two-angle observation diagram of cyclist riding from A (30 deg) to B (60 deg) toward 45 m monument OT' style='width:100%;max-width:460px;height:auto;display:block;margin:0 auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;'><line x1='35' y1='178' x2='420' y2='178' stroke='#0f172a' stroke-width='2.4'/><line x1='382' y1='178' x2='382' y2='36' stroke='#0f172a' stroke-width='3.6'/><line x1='70' y1='178' x2='382' y2='36' stroke='#0284c7' stroke-width='2.2'/><line x1='278' y1='178' x2='382' y2='36' stroke='#b91c1c' stroke-width='2.2'/><polyline points='372,178 372,168 382,168' fill='none' stroke='#0f172a' stroke-width='1.5'/><path d='M 112,178 A 42,42 0 0,0 108.2,160.6' fill='none' stroke='#0284c7' stroke-width='2'/><path d='M 310,178 A 32,32 0 0,0 297,152.1' fill='none' stroke='#b91c1c' stroke-width='2'/><circle cx='70' cy='178' r='4' fill='#0284c7'/><circle cx='278' cy='178' r='4' fill='#b91c1c'/><circle cx='382' cy='178' r='3.5' fill='#0f172a'/><circle cx='382' cy='36' r='3.5' fill='#0f172a'/><text x='70' y='196' text-anchor='middle' font-family='sans-serif' font-size='13' font-weight='700' fill='#0284c7'>A</text><text x='278' y='196' text-anchor='middle' font-family='sans-serif' font-size='13' font-weight='700' fill='#b91c1c'>B</text><text x='382' y='196' text-anchor='middle' font-family='sans-serif' font-size='13' font-weight='700' fill='#0f172a'>O</text><text x='382' y='26' text-anchor='middle' font-family='sans-serif' font-size='13' font-weight='700' fill='#0f172a'>T</text><text x='119' y='170' font-family='sans-serif' font-size='12' font-weight='700' fill='#0284c7'>30°</text><text x='314' y='168' font-family='sans-serif' font-size='12' font-weight='700' fill='#b91c1c'>60°</text><text x='392' y='112' text-anchor='start' font-family='sans-serif' font-size='12' font-weight='700' fill='#0f172a'>45 m</text><text x='174' y='197' text-anchor='middle' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#0284c7'>AB = 30√3 m (10 s)</text><text x='330' y='197' text-anchor='middle' font-family='sans-serif' font-size='11.5' font-weight='700' fill='#b91c1c'>15√3 m (5 s)</text><line x1='70' y1='212' x2='382' y2='212' stroke='#334155' stroke-width='1.3'/><text x='226' y='224' text-anchor='middle' font-family='sans-serif' font-size='11' font-weight='700' fill='#334155'>Total OA = 45√3 m (≈ 77.94 m)</text><polyline points='165,178 173,174 173,182' fill='#0284c7' transform='rotate(180 169 178)'/></svg><div class='diagram-cap'>Fig 9.2: Two-angle monument diagram showing 2 : 1 horizontal split (AB = 30√3 m in 10 s, OB = 15√3 m in 5 s).</div></div>",
        teacherNote: "<b>Verify the 2 : 1 Ratio Every Time!</b> Between 30° and 60° on the same side of any tower, AB is ALWAYS <b>double</b> OB — so if AB takes 10 s, OB always takes <b>5 s</b>! Multiply m/s by <b>18/5</b> to convert cleanly to km/h.",
        practice: {
          q: "If a 60 m tower sees a jogger move from elevation 30° to 60° in 16 seconds, find the distance run, speed in m/s (exact surd), and further time to reach the tower.",
          ans: "OB = 20√3 m, OA = 60√3 m ⇒ AB = <b>40√3 m</b>; speed = (40√3)/16 = <b>(5√3)/2 ≈ 4.33 m/s</b>; further time = 16/2 = <b>8 seconds</b>."
        },
        steps: [
          {
            badge: "Part (i): Find OB & OA",
            html: "<div class='bb-factor-box'>OB = 45 / tan 60° = 45/√3 = <b>15√3 m</b> (≈ 25.98 m)<br>OA = 45 / tan 30° = <b>45√3 m</b> (≈ 77.94 m)</div>",
            note: "Rationalise 45/√3 = (45√3)/3 = 15√3 immediately so combining with 45√3 is effortless!",
            speech: "First compute both distances from the monument. At 60 degrees, O B equals 45 divided by root 3, which rationalises to 15 root 3 metres. At 30 degrees, O A equals 45 root 3 metres."
          },
          {
            badge: "Part (ii): Distance AB",
            html: "<div class='bb-factor-box'>AB = OA − OB = 45√3 − 15√3 = <span class='bb-ans-pill'>30√3 m (≈ 51.96 m)</span></div>",
            note: "Keep exact surds until the very end to avoid rounding drift!",
            speech: "Subtract O B from O A: 45 root 3 minus 15 root 3 equals 30 root 3 metres, approximately 51.96 metres."
          },
          {
            badge: "Part (iii): Speed (m/s & km/h)",
            html: "<div class='bb-factor-box'>v = (30√3) / 10 = <b>3√3 m/s</b> (≈ 5.20 m/s)<br>In km/h: 3√3 × (18/5) = 10.8√3 ≈ <span class='bb-ans-pill'>18.71 km/h</span></div>",
            note: "18.7 km/h is a super realistic cycling speed — great real-world sanity check!",
            speech: "Divide distance by 10 seconds to get speed equal to 3 root 3 metres per second, about 5.20 metres per second. Multiply by 18 over 5 to convert to kilometres per hour, giving approximately 18.71 kilometres per hour."
          },
          {
            badge: "Part (iv): Further Time to Reach O",
            html: "<div class='bb-factor-box'>Time = OB / v = (15√3) / (3√3) = <span class='bb-ans-pill'>5 seconds ✓</span></div>",
            note: "Because remaining distance 15√3 is exactly half of 30√3, remaining time is exactly half of 10 s = 5 s!",
            speech: "Finally, divide the remaining distance 15 root 3 by speed 3 root 3. Root 3 cancels completely, giving exactly 5 seconds more to reach the monument."
          }
        ]
      },
      {
        id: "c9_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. A weather helicopter flies horizontally at a constant altitude <b>H</b> above a straight coastal road, crossing directly over a tracking station O.<br><b>(a)</b> If the helicopter moves from position P (angle of elevation <b>β</b> from O) to position Q (angle of elevation <b>α</b> from O) on <b>opposite sides</b> of O in <b>t</b> seconds, prove that its uniform speed is <b>v = H(cot α + cot β) / t</b> (equivalently <b>H(tan α + tan β) / (t tan α tan β)</b>).<br><b>(b)</b> If H = 1500 m, β = 60°, α = 45°, and t = 20 s, find (i) total distance PQ flown, and (ii) the helicopter's speed in m/s and km/h (√3 = 1.732).",
        ans: "<div class='step-line'><b>(a) Symbolic Proof:</b><br>Drop perpendiculars PM ⊥ road and QN ⊥ road. Then PM = QN = H, and O lies strictly between M and N (opposite sides).<br>In right △OMP (∠M = 90°): tan β = H / OM ⇒ <b>OM = H / tan β = H cot β</b>.<br>In right △ONQ (∠N = 90°): tan α = H / ON ⇒ <b>ON = H / tan α = H cot α</b>.<br>Total horizontal distance flown: <b>PQ = MN = OM + ON = H(cot α + cot β)</b><br>= H(1/tan α + 1/tan β) = H(tan α + tan β) / (tan α tan β).<br>Therefore uniform speed <b>v = PQ / t = H(cot α + cot β) / t = H(tan α + tan β) / (t tan α tan β)</b>. <i>Hence proved.</i></div><div class='step-line'><b>(b) Numerical Evaluation (H = 1500 m, β = 60°, α = 45°, t = 20 s):</b><br><b>(i)</b> cot 60° = 1/√3; cot 45° = 1.<br>OM = 1500/√3 = <b>500√3 m</b> (≈ 866 m); ON = 1500 × 1 = <b>1500 m</b>.<br>PQ = 1500 + 500√3 = <b>500(3 + √3) m</b> ≈ 1500 + 866 = <b>2366 m</b>.<br><b>(ii)</b> Speed (m/s) = 500(3 + √3) / 20 = <b>25(3 + √3) m/s</b> ≈ 25 × 4.732 = <b>118.3 m/s</b>.<br>Speed (km/h) = 25(3 + √3) × (18/5) = <b>90(3 + √3)</b> ≈ 90 × 4.732 = <b>425.88 km/h</b>.</div><span class='ans-box'>Proved • PQ = 500(3+√3) m (2366 m) • 118.3 m/s (425.88 km/h)</span>",
        teacherNote: "<b>Read 'Same Side' vs 'Opposite Sides'!</b> Opposite sides ⇒ <b>ADD</b> (cot α + cot β); same side ⇒ <b>SUBTRACT</b> (|cot α - cot β|). Also check: 118.3 × 3.6 = 425.88 km/h ✓!",
        practice: {
          q: "Using v = H(cot α + cot β)/t, if an aircraft at altitude 2000 m crosses directly over O from β = 45° to α = 45° in 16 seconds, find PQ and speed in m/s and km/h.",
          ans: "PQ = 2000(1 + 1) = <b>4000 m</b>; v = 4000/16 = <b>250 m/s</b> = 250 × 18/5 = <b>900 km/h</b>."
        },
        steps: [
          {
            badge: "Part (a): Two Right Triangles",
            html: "<div class='bb-factor-box'>△OMP (∠M = 90°): OM = H / tan β = <b>H cot β</b><br>△ONQ (∠N = 90°): ON = H / tan α = <b>H cot α</b></div>",
            note: "Because the helicopter flies horizontally, both vertical drops PM and QN equal the exact same altitude H.",
            speech: "Drop perpendiculars from P and Q to the road. Both vertical legs equal altitude H. From right triangle O M P, O M equals H cot beta. From triangle O N Q, O N equals H cot alpha."
          },
          {
            badge: "Part (a): Add Opposite Sides & Divide by t",
            html: "<div class='bb-factor-box'>PQ = OM + ON = H(cot α + cot β)<br>= H(tan α + tan β) / (tan α tan β)<br>⇒ <span class='bb-ans-pill'>v = H(cot α + cot β) / t ✓</span></div>",
            note: "Station O lies between M and N, so ADD the two ground segments. Converting cot = 1/tan yields the equivalent tan form immediately!",
            speech: "Because P and Q are on opposite sides of station O, add O M and O N to get total distance P Q equals H times cot alpha plus cot beta. Divide by time t to prove the speed formula."
          },
          {
            badge: "Part (b)(i): Substitute Values for PQ",
            html: "<div class='bb-factor-box'>OM = 1500/√3 = <b>500√3 m</b> (≈ 866 m)<br>ON = 1500 × 1 = <b>1500 m</b><br>PQ = 1500 + 500√3 = <span class='bb-sub-ans'>500(3 + √3) m ≈ 2366 m</span></div>",
            note: "Factoring out 500 makes both the m/s and km/h divisions razor-clean!",
            speech: "Now plug in H equals 1500, beta equals 60, and alpha equals 45. O M is 500 root 3 metres and O N is 1500 metres. Factor out 500 to get total distance 500 times 3 plus root 3, approximately 2366 metres."
          },
          {
            badge: "Part (b)(ii): Speed in m/s & km/h",
            html: "<div class='bb-factor-box'>v = 500(3 + √3) / 20 = <b>25(3 + √3) m/s</b> ≈ <b>118.3 m/s</b><br>km/h: 25(3 + √3) × (18/5) = <b>90(3 + √3)</b> ≈ <span class='bb-ans-pill'>425.88 km/h</span></div>",
            note: "Double-check: 3 + 1.732 = 4.732, and 90 × 4.732 = 425.88 km/h!",
            speech: "Divide by 20 seconds to get 25 times 3 plus root 3 metres per second, about 118.3 metres per second. Multiply by 18 over 5 to get 90 times 3 plus root 3, approximately 425.88 kilometres per hour."
          }
        ]
      }
    ],
    mcqs: [
      { q: "Height of a pole = length of its shadow ⇒ sun's elevation:", options: ["30°", "45°", "60°", "90°"], ans: 1, exp: "tan θ = 1 ⇒ 45°." },
      { q: "20 m tower, point 20√3 m from base. Elevation angle:", options: ["30°", "45°", "60°", "75°"], ans: 0, exp: "tan θ = 1/√3 ⇒ 30°." },
      { q: "20 m rope at 30° to ground. Pole height:", options: ["10 m", "10√3 m", "20√3 m", "40 m"], ans: 0, exp: "20 sin 30° = 10 m." },
      { q: "Kite at 60 m height, string at 60°. String length:", options: ["30√3 m", "40√3 m", "60√3 m", "120 m"], ans: 1, exp: "120/√3 = 40√3 m." },
      { q: "10 m ladder at 60° to ground. Foot from wall:", options: ["5 m", "5√3 m", "10√3 m", "20 m"], ans: 0, exp: "10 cos 60° = 5 m." },
      { q: "Ratio of height to shadow at sun altitude 60°:", options: ["1:√3", "√3:1", "1:1", "2:1"], ans: 1, exp: "tan 60° = √3:1." },
      { q: "Tree breaks touching 8 m away at 30°. Total tree height:", options: ["8 m", "8√3 m", "16 m", "24 m"], ans: 1, exp: "8/√3 + 16/√3 = 8√3." },
      { q: "1.5 m girl stands 28.5 m from chimney at 45°. Chimney height:", options: ["28.5 m", "29 m", "30 m", "31.5 m"], ans: 2, exp: "28.5 + 1.5 = 30 m." },
      { q: "Shadow grows 40 m longer from 60° to 30°. Tower height:", options: ["20 m", "20√3 m", "40 m", "40√3 m"], ans: 1, exp: "40√3/2 = 20√3 m." },
      { q: "Two equal poles on 80 m road, angles 60° and 30°. Pole height:", options: ["20 m", "20√3 m", "40 m", "40√3 m"], ans: 1, exp: "x = 20, h = 20√3 m." },
      { q: "Car depression 30°→60° in 6 s. Further time to tower:", options: ["2 s", "3 s", "4 s", "6 s"], ans: 1, exp: "Half distance = 3 s." },
      { q: "From 50 m tower foot to building 30°, reverse 60°. Building height:", options: ["50/3 m", "25 m", "50√3 m", "150 m"], ans: 0, exp: "50/3 m." },
      { q: "3 m bridge sees banks on opposite sides at 30°, 45°. River width:", options: ["3(√3-1) m", "3(√3+1) m", "6 m", "3√3 m"], ans: 1, exp: "Add: 3√3 + 3." },
      { q: "75 m lighthouse sees ships on same side at 30°, 45°. Gap:", options: ["75(√3-1) m", "75(√3+1) m", "75 m", "150 m"], ans: 0, exp: "75√3 - 75." },
      { q: "Two towers subtend 60° and 30° at midpoint between their feet. Ratio of heights:", options: ["√3:1", "2:1", "3:1", "4:1"], ans: 2, exp: "tan 60° / tan 30° = 3:1." },
      { q: "Assertion (A): If a vertical tower of height 10 m casts a shadow of length 10√3 m, then the sun's angle of elevation is 30°. Reason (R): tan θ = height / shadow, and tan 30° = 1/√3.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "tan θ = 10/(10√3) = 1/√3 = tan 30° ⇒ θ = 30°. Both true and R explains A." },
      { q: "Assertion (A): From the top of a lighthouse, if the angle of depression of a ship is 60°, then the angle of elevation of the top of the lighthouse from the ship is 30°. Reason (R): The angle of depression and the corresponding angle of elevation are alternate interior angles formed by two parallel horizontal lines.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "Alternate interior angles are EQUAL, so the angle of elevation is 60° (not 30°). Thus A is false and R is true." }
    ]
  }
]);
