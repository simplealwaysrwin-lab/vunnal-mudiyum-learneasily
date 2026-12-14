/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 12: Surface Areas and Volumes
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   Strictly rationalised NCERT 2026–27: Combinations of basic solids ONLY
   (NO deleted Conversion/Melting of solids, NO Frustum of a cone).
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 12,
    id: "m10_ch12",
    unit: "Unit VI: Mensuration",
    unitMarks: 10,
    title: "Surface Areas and Volumes",
    summary: "Complete 45-question mastery bank (rationalised 2026–27 Ex 12.1 & 12.2): Surface areas and volumes of combined solids — cubes, cuboids, cylinders, cones, spheres, hemispheres, capsules, tents, cavities, gulab jamuns, pen stands, iron poles, and overflow vessels.",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Conversion/recasting of solids from one shape to another, and Frustum of a cone.",
    formulas: [
      { title: "Cuboid & Cube", expr: "Cuboid: TSA=2(lb+bh+hl), V=lbh • Cube: TSA=6a², V=a³" },
      { title: "Cylinder", expr: "CSA = 2πrh • TSA = 2πr(r + h) • V = πr²h" },
      { title: "Cone (l = √(r² + h²))", expr: "CSA = πrl • TSA = πr(l + r) • V = (1/3)πr²h" },
      { title: "Sphere", expr: "SA = 4πr² • V = (4/3)πr³" },
      { title: "Hemisphere", expr: "CSA = 2πr² • TSA = 3πr² • V = (2/3)πr³" },
      { title: "Combination Rule", expr: "Surface Area = ONLY visible outer/inner surfaces • Volume = ADD (or SUBTRACT cavity)" }
    ],
    revisionTable: [
      { topic: "TSA of combined solid", rule: "NEVER blindly add TSAs! Add ONLY exposed CSAs + exposed bases" },
      { topic: "Hemisphere cavity in cube", rule: "TSA = 6a² - πr² (removed circle) + 2πr² (hollow dome) = 6a² + πr²!" },
      { topic: "Hemisphere mounted on cube", rule: "SAME formula: 6a² - πr² + 2πr² = 6a² + πr²!" },
      { topic: "Volume of cavity solid", rule: "Subtract cavity volume (e.g., V_cylinder - V_cone)" },
      { topic: "Factor common terms", rule: "Pull out πr² or πr FIRST to halve calculation time" },
      { topic: "Excluded (2026–27)", rule: "NO melting/recasting solids and NO frustum (bucket) problems" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Combined Solids / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c12_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Write the CSA, TSA, and Volume formulas of a right circular cone (radius r, height h, slant height l).",
        ans: "<div class='step-line'>l = √(r² + h²) • CSA = <b>πrl</b> • TSA = <b>πr(l + r)</b> • Volume = <b>(1/3)πr²h</b>.</div><span class='ans-box'>CSA: πrl • TSA: πr(l+r) • V: ⅓πr²h</span>",
        teacherNote: "A cone holds exactly <b>1/3</b> the volume of a cylinder with the same base and height!",
        practice: { q: "Find slant height l if r = 6 cm and h = 8 cm.", ans: "6-8-10 ⇒ <b>l = 10 cm</b>." },
        steps: [{ badge: "Cone", html: "πrl, πr(l+r), ⅓πr²h" }]
      },
      {
        id: "c12_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Write the CSA, TSA, and Volume of a solid hemisphere of radius r.",
        ans: "<div class='step-line'>CSA = <b>2πr²</b> • TSA = <b>3πr²</b> • Volume = <b>(2/3)πr³</b>.</div><span class='ans-box'>CSA: 2πr² • TSA: 3πr² • V: ⅔πr³</span>",
        teacherNote: "Don't confuse CSA (2πr², curved dome only) with TSA (3πr², dome + flat circular top)!",
        practice: { q: "Find TSA of a solid hemisphere of radius 7 cm (π = 22/7).", ans: "3 × (22/7) × 49 = <b>462 cm²</b>." },
        steps: [{ badge: "Hemisphere", html: "2πr², 3πr², ⅔πr³" }]
      },
      {
        id: "c12_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. What is the ratio of the volume of a cylinder, a cone, and a hemisphere of the same radius r and height h = r?",
        ans: "<div class='step-line'>Cylinder = πr³ • Hemisphere = (2/3)πr³ • Cone = (1/3)πr³.<br>Ratio (Cylinder : Hemisphere : Cone) = 1 : 2/3 : 1/3 = <b>3 : 2 : 1</b>.</div><span class='ans-box'>Cylinder : Cone : Hemisphere = 3 : 1 : 2</span>",
        teacherNote: "Watch the order asked in the question: Cylinder (3), Cone (1), Hemisphere (2)!",
        practice: { q: "If cylinder volume is 90 cm³, find cone volume (same r, h).", ans: "90 / 3 = <b>30 cm³</b>." },
        steps: [{ badge: "Same r, h = r", html: "<b>3 : 1 : 2</b>" }]
      },
      {
        id: "c12_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. What is the TSA of a solid formed by joining a cone and a hemisphere of equal base radius r?",
        ans: "<div class='step-line'>The two circular bases glue together INSIDE (hidden!). Only the two curved surfaces are visible:<br><b>TSA = πrl + 2πr² = πr(l + 2r)</b>.</div><span class='ans-box'>πrl + 2πr²</span>",
        teacherNote: "<b>#1 Board Rule:</b> hidden joined faces NEVER count in surface area!",
        practice: { q: "Write the TSA of a capsule (cylinder + 2 hemispheres of radius r).", ans: "2πrh + 4πr² = <b>2πr(h + 2r)</b>." },
        steps: [{ badge: "Exposed Only", html: "πrl + 2πr²" }]
      },
      {
        id: "c12_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. Two cubes each of volume 64 cm³ are joined end to end. Find the side of each cube and dimensions of the cuboid formed.",
        ans: "<div class='step-line'>a³ = 64 ⇒ <b>a = 4 cm</b>.<br>Cuboid dimensions: l = 4 + 4 = <b>8 cm</b>, b = <b>4 cm</b>, h = <b>4 cm</b>.</div><span class='ans-box'>8 cm × 4 cm × 4 cm</span>",
        teacherNote: "Only length doubles! Breadth and height stay 4 cm.",
        practice: { q: "Find the surface area of the cuboid formed (8 × 4 × 4).", ans: "2(32 + 16 + 32) = <b>160 cm²</b>." },
        steps: [{ badge: "a = 4 cm", html: "Cuboid: <b>8 × 4 × 4 cm</b>" }]
      },
      {
        id: "c12_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. A cone is cut out from the top of a solid cylinder of same radius r and height h. Write the formula for the remaining volume.",
        ans: "<div class='step-line'>V = πr²h - (1/3)πr²h = <b>(2/3)πr²h</b>.</div><span class='ans-box'>(2/3)πr²h</span>",
        teacherNote: "Removing 1/3 leaves exactly <b>2/3</b> of the cylinder!",
        practice: { q: "If cylinder volume was 150 cm³, what volume remains after scooping out the cone?", ans: "(2/3) × 150 = <b>100 cm³</b>." },
        steps: [{ badge: "1 - 1/3 = 2/3", html: "<b>(2/3)πr²h</b>" }]
      },
      {
        id: "c12_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. What is the maximum diameter of a hemisphere that can be placed on top of a cube of side 7 cm?",
        ans: "<div class='step-line'>The circular base must fit inside the square face of side 7 cm ⇒ max diameter = <b>7 cm</b> (radius = 3.5 cm).</div><span class='ans-box'>7 cm (radius 3.5 cm)</span>",
        teacherNote: "NCERT Ex 12.1 Q4! Always divide diameter by 2 to get radius r = 3.5 cm.",
        practice: { q: "If the cube side is 10 cm, what is the max radius of the hemisphere?", ans: "<b>5 cm</b>." },
        steps: [{ badge: "Fits Square", html: "d = side = <b>7 cm</b>" }]
      },
      {
        id: "c12_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the volume of the largest right circular cone carved out of a cube of edge 6 cm (leave in terms of π).",
        ans: "<div class='step-line'>Diameter = 6 ⇒ <b>r = 3 cm</b>, height <b>h = 6 cm</b>.<br>V = (1/3)π(3²)(6) = <b>18π cm³</b>.</div><span class='ans-box'>18π cm³</span>",
        teacherNote: "Cone base fills the bottom square (r = a/2) and apex touches the top face (h = a)!",
        practice: { q: "Find the volume of the largest sphere carved inside the same 6 cm cube.", ans: "(4/3)π(3³) = <b>36π cm³</b>." },
        steps: [{ badge: "r=3, h=6", html: "⅓π(9)(6) = <b>18π cm³</b>" }]
      },
      {
        id: "c12_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. Write the TSA of a solid made of a cylinder (r, h) with a conical cavity (same r, slant height l) scooped from one end.",
        ans: "<div class='step-line'>Visible surfaces: cylinder CSA + bottom flat circle + inner conical wall.<br><b>TSA = 2πrh + πr² + πrl = πr(2h + r + l)</b>.</div><span class='ans-box'>πr(2h + r + l)</span>",
        teacherNote: "Even though volume is SUBTRACTED, surface area of a cavity is <b>ADDED</b> because the hollow inner cone becomes newly exposed!",
        practice: { q: "What happens to the surface area when a cavity is scooped out of a solid?", ans: "Surface area <b>INCREASES</b> (you can paint inside the hollow!)." },
        steps: [{ badge: "3 Faces", html: "2πrh + πr² + πrl" }]
      },
      {
        id: "c12_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. Find the volume of a solid toy made of a cone (r = 3, h = 4) mounted on a hemisphere (r = 3) in terms of π.",
        ans: "<div class='step-line'>V = (1/3)π(3²)(4) + (2/3)π(3³) = 12π + 18π = <b>30π cm³</b>.</div><span class='ans-box'>30π cm³</span>",
        teacherNote: "Check by factoring: (1/3)πr²(h + 2r) = (1/3)π(9)(4 + 6) = 30π ✓!",
        practice: { q: "Find the total height of this toy.", ans: "h + r = 4 + 3 = <b>7 cm</b>." },
        steps: [{ badge: "Add Volumes", html: "12π + 18π = <b>30π cm³</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c12_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Two cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.",
        ans: "<div class='step-line'>a³ = 64 ⇒ a = 4 cm. Cuboid dimensions: l = 8 cm, b = 4 cm, h = 4 cm.</div><div class='step-line'>TSA = 2(lb + bh + hl) = 2(8×4 + 4×4 + 4×8) = 2(32 + 16 + 32) = 2 × 80 = <b>160 cm²</b>.</div><span class='ans-box'>160 cm²</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q1!</b> Quick check: 2 cubes have 12 faces; 2 faces glue together leaving 10 faces × 16 cm² = <b>160 cm² ✓</b>!",
        practice: { q: "Repeat if 3 cubes of side 4 cm are joined in a straight row.", ans: "14 exposed faces × 16 = <b>224 cm²</b>." },
        steps: [{ badge: "8×4×4", html: "2(32+16+32) = <b>160 cm²</b>" }]
      },
      {
        id: "c12_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. A vessel is a hollow hemisphere mounted by a hollow cylinder. The diameter of the hemisphere is 14 cm and total height of the vessel is 13 cm. Find its inner surface area (π = 22/7).",
        ans: "<div class='step-line'>Radius r = 14/2 = <b>7 cm</b>.<br>Cylinder height h = 13 - 7 = <b>6 cm</b> (subtract hemisphere radius!).</div><div class='step-line'>Inner SA = 2πrh + 2πr² = 2πr(h + r) = 2 × (22/7) × 7 × (6 + 7) = 44 × 13 = <b>572 cm²</b>.</div><span class='ans-box'>572 cm²</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q2!</b> Notice 2πr(h + r) = 2πr × TOTAL HEIGHT (13)! Instant genius shortcut!",
        practice: { q: "If diameter = 14 cm and total height = 20 cm, find inner SA.", ans: "44 × 20 = <b>880 cm²</b>!" },
        steps: [{ badge: "2πr(h+r)", html: "44 × 13 = <b>572 cm²</b>" }]
      },
      {
        id: "c12_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. A cubical block of side 7 cm is surmounted by a hemisphere. Find the greatest diameter and the surface area of the solid (π = 22/7).",
        ans: "<div class='step-line'>Greatest diameter = <b>7 cm</b> ⇒ radius r = <b>7/2 = 3.5 cm</b>.</div><div class='step-line'>TSA = 6a² - πr² + 2πr² = <b>6a² + πr²</b><br>= 6(49) + (22/7)(7/2)(7/2) = 294 + 77/2 = 294 + 38.5 = <b>332.5 cm²</b>.</div><span class='ans-box'>Diameter: 7 cm • TSA: 332.5 cm²</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q4!</b> Combine -πr² + 2πr² = <b>+πr²</b> FIRST before plugging numbers!",
        practice: { q: "Find TSA if a cubical block of side 14 cm is surmounted by a hemisphere of diameter 14 cm.", ans: "6(196) + 154 = 1176 + 154 = <b>1330 cm²</b>." },
        steps: [{ badge: "6a² + πr²", html: "294 + 38.5 = <b>332.5 cm²</b>" }]
      },
      {
        id: "c12_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. A hemispherical depression is cut out from one face of a cubical wooden block of edge l (diameter = l). Determine the surface area of the remaining solid.",
        ans: "<div class='step-line'>Radius r = l/2.<br>SA = 6l² - πr² + 2πr² = 6l² + π(l/2)² = 6l² + (πl²)/4 = <b>(l²/4)(24 + π)</b>.</div><span class='ans-box'>(l²/4)(24 + π)</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q5!</b> Same formula as Q13 — hollowing out a dome adds +πr² just like putting one on top!",
        practice: { q: "Evaluate (l²/4)(24 + π) for l = 7 cm, π = 22/7.", ans: "(49/4)(190/7) = 665/2 = <b>332.5 cm² ✓</b> (matches Q13!)." },
        steps: [{ badge: "6l² + π(l/2)²", html: "<b>(l²/4)(24 + π)</b>" }]
      },
      {
        id: "c12_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. A solid is in the shape of a cone standing on a hemisphere with both radii equal to 1 cm and the height of the cone equal to its radius. Find its volume in terms of π.",
        ans: "<div class='step-line'>r = 1 cm, h = 1 cm.<br>V = (1/3)π(1²)(1) + (2/3)π(1³) = (1/3)π + (2/3)π = <b>π cm³</b>.</div><span class='ans-box'>π cm³</span>",
        teacherNote: "<b>NCERT Ex 12.2 Q1!</b> 1/3 + 2/3 = 1 whole π cm³ — super satisfying!",
        practice: { q: "What if r = h = 3 cm instead?", ans: "π(3³) = <b>27π cm³</b>." },
        steps: [{ badge: "⅓π + ⅔π", html: "<b>π cm³</b>" }]
      },
      {
        id: "c12_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Find the total surface area of a toy consisting of a cone (r = 3.5 cm, height 12 cm) mounted on a hemisphere of radius 3.5 cm (π = 22/7).",
        ans: "<div class='step-line'>Cone slant height: l = √(3.5² + 12²) = √(12.25 + 144) = √156.25 = <b>12.5 cm</b>!</div><div class='step-line'>TSA = πrl + 2πr² = πr(l + 2r) = (22/7)(3.5)(12.5 + 7) = 11 × 19.5 = <b>214.5 cm²</b>.</div><span class='ans-box'>214.5 cm²</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q3!</b> Memorise 3.5-12-12.5 (it's half of the 7-24-25 triple!). Note total toy height = 12 + 3.5 = 15.5 cm.",
        practice: { q: "What is the total height of this toy?", ans: "12 + 3.5 = <b>15.5 cm</b>." },
        steps: [{ badge: "l = 12.5 cm", html: "πr(l + 2r)" }, { badge: "Compute", html: "11 × 19.5 = <b>214.5 cm²</b>" }]
      },
      {
        id: "c12_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. A medicine capsule is a cylinder with two hemispheres stuck at each end. Total length is 14 mm and diameter is 5 mm. Find its surface area (π = 22/7).",
        ans: "<div class='step-line'>Radius r = <b>2.5 mm</b>. Cylinder length h = 14 - 2(2.5) = <b>9 mm</b>.</div><div class='step-line'>SA = 2πrh + 4πr² = 2πr(h + 2r) = 2 × (22/7) × 2.5 × (9 + 5)<br>= 2 × (22/7) × 2.5 × 14 = 2 × 22 × 5 = <b>220 mm²</b>.</div><span class='ans-box'>220 mm²</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q6!</b> Notice (h + 2r) = TOTAL CAPSULE LENGTH (14 mm), which cancels 7 cleanly to leave 220 mm²!",
        practice: { q: "Find the SA of a capsule if total length = 21 mm and diameter = 7 mm.", ans: "2 × (22/7) × 3.5 × 21 = <b>462 mm²</b>." },
        steps: [{ badge: "2πr(h+2r)", html: "2 × (22/7) × 2.5 × 14 = <b>220 mm²</b>" }]
      },
      {
        id: "c12_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. From a solid cylinder of height 2.4 cm and diameter 1.4 cm, a conical cavity of the same height and diameter is hollowed out. Find the TSA of the remaining solid to the nearest cm² (π = 22/7).",
        ans: "<div class='step-line'>Radius r = <b>0.7 cm</b>, h = <b>2.4 cm</b>.<br>Slant height l = √(0.7² + 2.4²) = √(0.49 + 5.76) = √6.25 = <b>2.5 cm</b> (7-24-25 scaled ÷10!).</div><div class='step-line'>TSA = 2πrh + πr² + πrl = πr(2h + r + l)<br>= (22/7)(0.7)(4.8 + 0.7 + 2.5) = 2.2 × 8 = <b>17.6 cm² ≈ 18 cm²</b>.</div><span class='ans-box'>17.6 cm² (≈ 18 cm²)</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q8!</b> Look how 4.8 + 0.7 + 2.5 adds cleanly to <b>8.0</b>!",
        practice: { q: "Find the volume of the remaining solid.", ans: "⅔ × (22/7)(0.49)(2.4) = <b>2.464 cm³</b>." },
        steps: [{ badge: "l = 2.5 cm", html: "πr(2h + r + l)" }, { badge: "Round", html: "2.2 × 8 = 17.6 ≈ <b>18 cm²</b>" }]
      },
      {
        id: "c12_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. A wooden article was made by scooping out a hemisphere from each end of a solid cylinder. If height = 10 cm and radius = 3.5 cm, find its TSA (π = 22/7).",
        ans: "<div class='step-line'>TSA = cylinder CSA + 2 hemisphere CSAs = 2πrh + 4πr² = 2πr(h + 2r).</div><div class='step-line'>= 2 × (22/7) × 3.5 × (10 + 7) = 22 × 17 = <b>374 cm²</b>.</div><span class='ans-box'>374 cm²</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q9!</b> Notice same formula as capsule Q17: 2πr(h + 2r)!",
        practice: { q: "Compare TSA of this scooped article with the TSA of the original solid cylinder (2πr(h+r)).", ans: "Original = 22 × 13.5 = 297 cm²; scooped = <b>374 cm²</b> (+77 cm² bigger!)." },
        steps: [{ badge: "2πr(h+2r)", html: "22 × 17 = <b>374 cm²</b>" }]
      },
      {
        id: "c12_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. Find the volume of a solid cylinder of radius 7 cm and height 10 cm with a hemispherical scoop (r = 7 cm) removed from the top (π = 22/7).",
        ans: "<div class='step-line'>V = πr²h - (2/3)πr³ = πr²(h - 2r/3)<br>= (22/7)(49)(10 - 14/3) = 154 × (16/3) = <b>2464/3 cm³</b> (≈ 821.33 cm³).</div><span class='ans-box'>2464/3 cm³ (≈ 821.33 cm³)</span>",
        teacherNote: "Check: cylinder = 1540, hemisphere = 2156/3 ≈ 718.67, diff = 821.33 cm³ ✓!",
        practice: { q: "What if r = 3 cm and h = 10 cm (leave in π)?", ans: "90π - 18π = <b>72π cm³</b>." },
        steps: [{ badge: "V_cyl - V_hemi", html: "154 × 16/3 = <b>821.33 cm³</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c12_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. A tent is in the shape of a cylinder surmounted by a conical top. If cylindrical height = 2.1 m, diameter = 4 m, and cone slant height = 2.8 m, find the canvas area used and its cost at ₹500 per m² (π = 22/7).",
        ans: "<div class='step-line'>Radius r = 2 m. (No canvas on the floor!)<br>Canvas area = 2πrh + πrl = πr(2h + l) = (22/7)(2)(4.2 + 2.8) = (44/7) × 7 = <b>44 m²</b>.</div><div class='step-line'>Cost = 44 × ₹500 = <b>₹22,000</b>.</div><span class='ans-box'>Canvas: 44 m² • Cost: ₹22,000</span>",
        teacherNote: "<b>NCERT Ex 12.1 Q7!</b> Notice 4.2 + 2.8 = <b>7.0</b> cancels the 7 in 22/7 completely!",
        practice: { q: "Why is the circular base of the tent NOT included in canvas area?", ans: "Because the base rests on the ground (no canvas needed!)." },
        steps: [{ badge: "πr(2h + l)", html: "(44/7)(7) = 44 m²" }, { badge: "Cost", html: "<b>₹22,000</b>" }]
      },
      {
        id: "c12_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Rachel made a model shaped like a cylinder with two cones attached at its two ends. Diameter = 3 cm, total length = 12 cm, and each cone height = 2 cm. Find the volume of air inside (π = 22/7).",
        ans: "<div class='step-line'>Radius r = <b>1.5 cm</b>. Cylinder height h = 12 - 2(2) = <b>8 cm</b>.</div><div class='step-line'>V = πr²h + 2 × (1/3)πr²(2) = πr²(h + 4/3)<br>= (22/7)(2.25)(8 + 4/3) = (22/7)(9/4)(28/3) = 22 × 3 = <b>66 cm³</b>!</div><span class='ans-box'>66 cm³</span>",
        teacherNote: "<b>NCERT Ex 12.2 Q2!</b> Writing 2.25 as 9/4 and 8 + 4/3 as 28/3 cancels EVERYTHING cleanly to <b>66 cm³</b>!",
        practice: { q: "Verify 7×4×3 = 84 and 9×28 = 252; 252 ÷ 84 = ?", ans: "<b>3</b> ⇒ 22 × 3 = 66 cm³ ✓!" },
        steps: [{ badge: "Factor πr²", html: "(22/7)(9/4)(28/3)" }, { badge: "Cancel All", html: "<b>66 cm³</b>" }]
      },
      {
        id: "c12_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. A pen stand made of wood is a cuboid (15 cm × 10 cm × 3.5 cm) with four conical depressions (r = 0.5 cm, depth = 1.4 cm) to hold pens. Find the volume of wood in the stand (π = 22/7).",
        ans: "<div class='step-line'>Cuboid volume = 15 × 10 × 3.5 = <b>525 cm³</b>.</div><div class='step-line'>4 cone depressions = 4 × (1/3) × (22/7) × (0.5)² × 1.4<br>= 4 × (1/3) × 22 × 0.25 × 0.2 = 4.4 / 3 ≈ <b>1.47 cm³</b>.</div><div class='step-line'>Wood volume = 525 - 1.47 = <b>523.53 cm³</b>.</div><span class='ans-box'>523.53 cm³</span>",
        teacherNote: "<b>NCERT Ex 12.2 Q4!</b> Check: 4 × 0.25 = 1, so only (22 × 0.2)/3 = 4.4/3 remains!",
        practice: { q: "Find the volume of ONE conical depression.", ans: "1.47 / 4 ≈ <b>0.37 cm³</b>." },
        steps: [{ badge: "Cuboid", html: "525 cm³" }, { badge: "- 4 Cones", html: "525 - 1.47 = <b>523.53 cm³</b>" }]
      },
      {
        id: "c12_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. A vessel is an inverted cone of height 8 cm and top radius 5 cm, filled with water to the brim. When 0.5 cm radius lead shots are dropped in, 1/4 of the water flows out. Find the number of lead shots dropped.",
        ans: "<div class='step-line'>Volume of water overflowed = ¼ × V_cone = ¼ × (1/3)π(5²)(8) = <b>(50/3)π cm³</b>.</div><div class='step-line'>Volume of 1 spherical lead shot = (4/3)π(0.5)³ = (4/3)π(1/8) = <b>(1/6)π cm³</b>.</div><div class='step-line'>Number of shots = [(50/3)π] ÷ [(1/6)π] = (50/3) × 6 = <b>100 lead shots</b>!</div><span class='ans-box'>100 lead shots</span>",
        teacherNote: "<b>NCERT Ex 12.2 Q5!</b> NEVER plug π = 22/7 when dividing two π-volumes — π cancels completely!",
        practice: { q: "If 1/2 of the water had overflowed instead, how many shots?", ans: "<b>200 shots</b>." },
        steps: [{ badge: "Keep π", html: "Overflow = (50/3)π" }, { badge: "Divide Shot", html: "(50/3)÷(1/6) = <b>100</b>" }]
      },
      {
        id: "c12_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. A solid iron pole consists of a cylinder (height 220 cm, base diameter 24 cm) surmounted by another cylinder (height 60 cm, radius 8 cm). Find the mass of the pole if 1 cm³ of iron has mass 8 g (π = 3.14).",
        ans: "<div class='step-line'>Lower cylinder: r₁ = 12 cm, h₁ = 220 cm ⇒ V₁ = π(144)(220) = <b>31680π cm³</b>.<br>Upper cylinder: r₂ = 8 cm, h₂ = 60 cm ⇒ V₂ = π(64)(60) = <b>3840π cm³</b>.</div><div class='step-line'>Total volume = 35520 × 3.14 = <b>111,532.8 cm³</b>.<br>Mass = 111,532.8 × 8 g = 892,262.4 g = <b>892.26 kg</b>.</div><span class='ans-box'>892.26 kg</span>",
        teacherNote: "<b>NCERT Ex 12.2 Q6!</b> Keep π factored while adding V₁ + V₂ — multiply by 3.14 only ONCE, then divide grams by 1000 for kg!",
        practice: { q: "Check 144 × 220 + 64 × 60.", ans: "31,680 + 3,840 = <b>35,520 ✓</b>." },
        steps: [{ badge: "Factor π", html: "35520 × 3.14 = 111532.8" }, { badge: "×8 ÷1000", html: "<b>892.26 kg</b>" }]
      },
      {
        id: "c12_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. A spherical glass vessel has a cylindrical neck 8 cm long, 2 cm in diameter; diameter of spherical part is 8.5 cm. Find the volume of water it holds (π = 3.14).",
        ans: "<div class='step-line'>Neck: r₁ = 1 cm, h = 8 cm ⇒ V₁ = π(1²)(8) = <b>8π cm³</b>.<br>Sphere: r₂ = 4.25 cm ⇒ V₂ = (4/3)π(4.25)³ ≈ <b>102.354π cm³</b>.</div><div class='step-line'>Total = 110.354 × 3.14 ≈ <b>346.51 cm³</b>!</div><span class='ans-box'>≈ 346.51 cm³</span>",
        teacherNote: "<b>NCERT Ex 12.2 Q8!</b> (The child in NCERT got 345 cm³, so she was slightly off — exact answer is 346.51 cm³!)",
        practice: { q: "Find 4.25 × 4.25 quickly.", ans: "(17/4)² = 289/16 = <b>18.0625</b>." },
        steps: [{ badge: "Add Volumes", html: "8π + 102.354π = 110.354π" }, { badge: "× 3.14", html: "<b>346.51 cm³</b>" }]
      },
      {
        id: "c12_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. A juice glass has inner diameter 5 cm and height 10 cm, but a raised hemispherical bottom reduces its capacity. Find apparent and actual capacity of the glass (π = 3.14).",
        ans: "<div class='step-line'>r = 2.5 cm, h = 10 cm.<br><b>Apparent capacity</b> (cylinder) = 3.14 × 6.25 × 10 = <b>196.25 cm³</b>.</div><div class='step-line'>Hemisphere bump = (2/3) × 3.14 × (2.5)³ ≈ <b>32.71 cm³</b>.<br><b>Actual capacity</b> = 196.25 - 32.71 = <b>163.54 cm³</b>.</div><span class='ans-box'>Apparent: 196.25 cm³ • Actual: 163.54 cm³</span>",
        teacherNote: "Real-life geometry! Sellers sometimes raise the bottom of a glass to reduce actual drink volume.",
        practice: { q: "Find the fraction of volume lost due to the hemisphere bump.", ans: "(2r/3) / h = (5/3)/10 = <b>1/6 (16.7%)</b>." },
        steps: [{ badge: "Cylinder", html: "196.25 cm³" }, { badge: "- Hemisphere", html: "<b>163.54 cm³</b>" }]
      },
      {
        id: "c12_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. A solid consists of a right circular cone (height 120 cm, radius 60 cm) standing on a hemisphere (radius 60 cm). It is placed upright in a cylinder (radius 60 cm, height 180 cm) full of water. Find the water left in the cylinder (π = 22/7).",
        ans: "<div class='step-line'>Notice total solid height = 120 + 60 = 180 cm (exact fit!).<br>V_cyl = π(60²)(180).<br>V_solid = (1/3)π(60²)(120) + (2/3)π(60³) = π(60²)(40 + 40) = <b>π(60²)(80)</b>!</div><div class='step-line'>Water left = π(60²)(180 - 80) = π(3600)(100) = 360,000 × (22/7)<br>≈ <b>1,131,428.57 cm³ = 1.131 m³</b>!</div><span class='ans-box'>≈ 1.131 m³ (1,131,429 cm³)</span>",
        teacherNote: "<b>NCERT Ex 12.2 Q7!</b> Factor π(60²) FIRST: 180 - (40 + 40) = 100 — saves massive multiplications! Divide cm³ by <b>1,000,000 (10⁶)</b> to convert to m³!",
        practice: { q: "How many cm³ are in 1 m³?", ans: "100 × 100 × 100 = <b>1,000,000 cm³</b>." },
        steps: [{ badge: "Factor π(60²)", html: "180 - 80 = 100" }, { badge: "To m³", html: "<b>1.131 m³</b>" }]
      },
      {
        id: "c12_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. A tent is cylindrical up to 3 m and conical above. If the diameter of the base is 105 m and slant height of the cone is 53 m, find the total canvas area required (π = 22/7).",
        ans: "<div class='step-line'>Radius r = 105/2 = <b>52.5 m</b>.<br>Canvas = 2πrh + πrl = πr(2h + l) = (22/7)(105/2)(6 + 53).</div><div class='step-line'>Simplify (22/7)(105/2) = 11 × 15 = <b>165</b>.<br>Total canvas = 165 × 59 = <b>9735 m²</b>!</div><span class='ans-box'>9735 m²</span>",
        teacherNote: "Check 165 × 59 = 165 × (60 - 1) = 9900 - 165 = <b>9735 ✓</b>!",
        practice: { q: "Find the total cost of canvas at ₹40 per m².", ans: "9735 × 40 = <b>₹3,89,400</b>." },
        steps: [{ badge: "πr = 165", html: "165 × (6 + 53)" }, { badge: "Multiply", html: "<b>9735 m²</b>" }]
      },
      {
        id: "c12_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. A cylindrical container (r = 6 cm, h = 15 cm) is filled with ice cream. Find the exact volume of ice cream and how much of it fills a single cone (r = 3 cm, h = 12 cm) topped with a hemisphere (r = 3 cm) (leave in π).",
        ans: "<div class='step-line'>Tub volume = π(6²)(15) = <b>540π cm³</b>.</div><div class='step-line'>1 cone + hemisphere = (1/3)π(3²)(12) + (2/3)π(3³) = 36π + 18π = <b>54π cm³</b>.<br>Number of full cones served = 540π ÷ 54π = <b>10 cones</b>!</div><span class='ans-box'>Tub: 540π • 1 serving: 54π • 10 cones</span>",
        teacherNote: "Notice how this stays purely in volume-division / serving count (ratio of combined solid to container) — super clean π cancellation!",
        practice: { q: "If each cone had radius 3 cm and height 6 cm instead (plus hemisphere), what is 1 serving?", ans: "18π + 18π = <b>36π cm³</b> (15 servings!)." },
        steps: [{ badge: "540π ÷ 54π", html: "<b>10 cones</b>" }]
      },

      /* ==================== PART D – 4 MARK COMBINED SOLIDS & CASE STUDY (10) ==================== */
      {
        id: "c12_q31", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Top NCERT)", level: "both",
        q: "Q31. A gulab jamun contains sugar syrup up to about 30% of its volume. Find approximately how much syrup is in 45 gulab jamuns, each shaped like a cylinder with two hemispherical ends, length 5 cm and diameter 2.8 cm (π = 22/7).",
        ans: "<div class='step-line'>Radius r = <b>1.4 cm</b>. Cylinder length h = 5 - 2(1.4) = <b>2.2 cm</b>.</div><div class='step-line'>Volume of 1 gulab jamun = πr²h + (4/3)πr³ = πr²(h + 4r/3)<br>= (22/7)(1.4)(1.4)(2.2 + 5.6/3) = 6.16 × (12.2/3) ≈ <b>25.05 cm³</b>.</div><div class='step-line'>45 gulab jamuns = 45 × 6.16 × (12.2/3) = 15 × 6.16 × 12.2 = <b>1127.28 cm³</b>.<br>30% syrup = 0.30 × 1127.28 = <b>338.18 cm³ ≈ 338 cm³</b>.</div><span class='ans-box'>≈ 338 cm³ of syrup</span>",
        teacherNote: "<b>NCERT Ex 12.2 Q3 — TOP 4-MARK QUESTION!</b> Cancel 45 with 3 (= 15) BEFORE rounding so your answer is exact: <b>338.18 cm³</b>!",
        practice: { q: "Verify 15 × 6.16.", ans: "10 × 6.16 + 5 × 6.16 = 61.6 + 30.8 = <b>92.4 ✓</b>." },
        steps: [{ badge: "1 GJ Vol", html: "6.16 × 12.2/3" }, { badge: "×45 × 0.3", html: "<b>≈ 338 cm³</b>" }]
      },
      {
        id: "c12_q32", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q32. A grain storage silo consists of a vertical cylinder (radius 7 m, height 10 m) topped by a hemisphere dome (radius 7 m) (π = 22/7).<br>(i) Find the total height of the silo.<br>(ii) Find the outer curved area to be painted (excluding base).<br>(iii) Find the total storage volume inside.",
        ans: "<div class='step-line'><b>(i)</b> Total height = 10 + 7 = <b>17 m</b>.</div><div class='step-line'><b>(ii)</b> Paint area = 2πrh + 2πr² = 2πr(h + r) = 2(22/7)(7)(17) = <b>748 m²</b>.</div><div class='step-line'><b>(iii)</b> Volume = πr²h + (2/3)πr³ = 154 × (10 + 14/3) = 154 × (44/3) = <b>6776/3 ≈ 2258.67 m³</b>.</div><span class='ans-box'>17 m • 748 m² • 2258.67 m³</span>",
        teacherNote: "Same handy shortcut in (ii): 2πr × total height = 44 × 17 = 748 m²!",
        practice: { q: "Find the painting cost at ₹25 per m².", ans: "748 × 25 = <b>₹18,700</b>." },
        steps: [{ badge: "SA", html: "44 × 17 = 748 m²" }, { badge: "Volume", html: "<b>2258.67 m³</b>" }]
      },
      {
        id: "c12_q33", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q33. A circus tent is cylindrical up to 4 m and conical above with base diameter 28 m and slant height 18 m. Find (i) height of the conical part, (ii) canvas area needed, and (iii) cost at ₹150 per m² (π = 22/7).",
        ans: "<div class='step-line'>r = 14 m, h_cyl = 4 m, l = 18 m.<br><b>(i)</b> Cone height h = √(18² - 14²) = √(324 - 196) = √128 = <b>8√2 ≈ 11.31 m</b>.</div><div class='step-line'><b>(ii)</b> Canvas = πr(2h_cyl + l) = (22/7)(14)(8 + 18) = 44 × 26 = <b>1144 m²</b>.</div><div class='step-line'><b>(iii)</b> Cost = 1144 × 150 = <b>₹1,71,600</b>.</div><span class='ans-box'>h = 8√2 m • 1144 m² • ₹1,71,600</span>",
        teacherNote: "Notice how 2πrh + πrl = πr(2h + l) factors cleanly to 44 × 26!",
        practice: { q: "What is the total peak height of the circus tent?", ans: "4 + 11.31 = <b>15.31 m</b>." },
        steps: [{ badge: "Canvas", html: "44 × 26 = 1144 m²" }, { badge: "Cost", html: "<b>₹1,71,600</b>" }]
      },
      {
        id: "c12_q34", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q34. A decorative block consists of a cube of edge 5 cm surmounted by a hemisphere of diameter 4.2 cm. Find (i) total surface area and (ii) volume of the block (π = 22/7).",
        ans: "<div class='step-line'>r = 2.1 cm.<br><b>(i)</b> TSA = 6a² + πr² = 6(25) + (22/7)(2.1)(2.1) = 150 + 13.86 = <b>163.86 cm²</b>.</div><div class='step-line'><b>(ii)</b> Volume = a³ + (2/3)πr³ = 125 + (2/3)(22/7)(2.1)³ = 125 + 19.404 = <b>144.404 cm³</b>.</div><span class='ans-box'>TSA: 163.86 cm² • Vol: 144.40 cm³</span>",
        teacherNote: "<b>NCERT Example 2!</b> Notice (22/7)(2.1)(2.1) = 22 × 0.3 × 2.1 = 13.86 cm² cleanly!",
        practice: { q: "Verify (2/3) × 13.86 × 2.1.", ans: "2 × 4.62 × 2.1 = <b>19.404 cm³ ✓</b>." },
        steps: [{ badge: "6a² + πr²", html: "150 + 13.86 = 163.86" }, { badge: "a³ + ⅔πr³", html: "<b>144.404 cm³</b>" }]
      },
      {
        id: "c12_q35", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q35. A wooden toy rocket is a cone mounted on a cylinder. Total height = 26 cm, cone height = 6 cm, cone base diameter = 5 cm, cylinder base diameter = 3 cm. Find the area painted orange (cone) and yellow (cylinder) (π = 3.14).",
        ans: "<div class='step-line'><b>Cone:</b> r₁ = 2.5 cm, h₁ = 6 cm ⇒ l = √(2.5² + 6²) = √(6.25 + 36) = √42.25 = <b>6.5 cm</b>!<br><b>Orange area</b> = cone CSA + exposed ring on base = πr₁l + π(r₁² - r₂²)<br>= 3.14[2.5(6.5) + (6.25 - 2.25)] = 3.14[16.25 + 4] = 3.14 × 20.25 = <b>63.585 cm²</b>.</div><div class='step-line'><b>Yellow area</b> = cylinder CSA + bottom circle = 2πr₂h₂ + πr₂² = 3.14[2(1.5)(20) + 2.25]<br>= 3.14 × 62.25 = <b>195.465 cm²</b>.</div><span class='ans-box'>Orange: 63.585 cm² • Yellow: 195.465 cm²</span>",
        teacherNote: "<b>NCERT Example 3!</b> Classic overhanging-cone trap: remember the exposed <b>annular ring π(r₁² - r₂²)</b> on the underside of the cone!",
        practice: { q: "Check Pythagoras triple 2.5 - 6 - 6.5.", ans: "Half of 5-12-13 ⇒ 6.25 + 36 = 42.25 = 6.5² ✓!" },
        steps: [{ badge: "Orange (+ring)", html: "3.14 × 20.25 = 63.585" }, { badge: "Yellow", html: "3.14 × 62.25 = <b>195.465 cm²</b>" }]
      },
      {
        id: "c12_q36", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q36. A bird-bath in a park is a hollow cylinder (height 1.45 m, radius 30 cm) topped by a hemispherical bowl of radius 30 cm (open at the top) (π = 22/7).<br>(i) Convert height to cm and check consistent units.<br>(ii) Find the total surface area of the bird-bath (in m²).<br>(iii) Find the water volume held by the bowl (in litres).",
        ans: "<div class='step-line'><b>(i)</b> h = 1.45 m = <b>145 cm</b>; r = <b>30 cm</b>.</div><div class='step-line'><b>(ii)</b> TSA = cylinder CSA + bowl inner CSA = 2πrh + 2πr² = 2πr(h + r)<br>= 2(22/7)(30)(175) = 2 × 22 × 30 × 25 = <b>33,000 cm² = 3.3 m²</b>!</div><div class='step-line'><b>(iii)</b> Bowl volume = (2/3)(22/7)(30³) ≈ <b>56,571 cm³ ≈ 56.57 litres</b> (1000 cm³ = 1 L).</div><span class='ans-box'>3.3 m² • ≈ 56.57 litres</span>",
        teacherNote: "<b>NCERT Example 4!</b> Spot 145 + 30 = <b>175</b> = 7 × 25 — cancels the 7 completely to give exact <b>3.3 m²</b>!",
        practice: { q: "How many cm² equal 1 m²?", ans: "100 × 100 = <b>10,000 cm²</b> (so 33,000 cm² = 3.3 m²)." },
        steps: [{ badge: "2πr(h+r)", html: "33,000 cm² = <b>3.3 m²</b>" }, { badge: "Litres", html: "<b>56.57 L</b>" }]
      },
      {
        id: "c12_q37", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "both",
        q: "Q37. Shanta runs an industry in a cuboid shed (15 m × 7 m × 8 m) topped by a half-cylinder (diameter 7 m, length 15 m). Find the volume of air inside the shed (π = 22/7).",
        ans: "<div class='step-line'>Cuboid = 15 × 7 × 8 = <b>840 m³</b>.<br>Half-cylinder (r = 3.5 m, h = 15 m) = ½ × (22/7) × (7/2)² × 15 = (11 × 7 × 15)/4 = <b>288.75 m³</b>.</div><div class='step-line'>Total air volume = 840 + 288.75 = <b>1128.75 m³</b>.</div><span class='ans-box'>1128.75 m³</span>",
        teacherNote: "<b>NCERT Example 5!</b> Remember the roof is a <b>HALF</b>-cylinder (multiply πr²h by ½!).",
        practice: { q: "If machinery takes 300 m³ and 20 workers occupy 0.08 m³ each, how much air space remains?", ans: "1128.75 - 301.6 = <b>827.15 m³</b>." },
        steps: [{ badge: "Cuboid + ½Cyl", html: "840 + 288.75 = <b>1128.75 m³</b>" }]
      },
      {
        id: "c12_q38", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q38. A hollow cylindrical pipe has outer radius 5 cm, inner radius 4 cm, and length 14 cm. Find (i) volume of metal used, and (ii) total surface area including both rings (π = 22/7).",
        ans: "<div class='step-line'><b>(i)</b> V = π(R² - r²)h = (22/7)(25 - 16)(14) = 44 × 9 = <b>396 cm³</b>.</div><div class='step-line'><b>(ii)</b> TSA = outer CSA + inner CSA + 2 rings = 2π(R + r)h + 2π(R² - r²)<br>= 2(22/7)(9)(14) + 2(22/7)(9) = 792 + 396/7 = <b>5940/7 ≈ 848.57 cm²</b>.</div><span class='ans-box'>Vol: 396 cm³ • TSA: 848.57 cm²</span>",
        teacherNote: "Common error in hollow pipes: forgetting the <b>inner wall</b> or the <b>two end rings</b>!",
        practice: { q: "Find just the outer curved surface area of the pipe.", ans: "2(22/7)(5)(14) = <b>440 cm²</b>." },
        steps: [{ badge: "Metal Vol", html: "44 × 9 = 396 cm³" }, { badge: "Full TSA", html: "<b>848.57 cm²</b>" }]
      },
      {
        id: "c12_q39", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q39. A solid toy is a right circular cylinder (radius 7 cm, height 10 cm) with a cone on top (radius 7 cm, height 24 cm) and a hemisphere at the bottom (radius 7 cm). Find its total volume and surface area (π = 22/7).",
        ans: "<div class='step-line'>Cone slant height l = √(7² + 24²) = <b>25 cm</b> (7-24-25!).</div><div class='step-line'><b>TSA</b> = πrl + 2πrh + 2πr² = πr(l + 2h + 2r) = 22(25 + 20 + 14) = 22 × 59 = <b>1298 cm²</b>.</div><div class='step-line'><b>Volume</b> = πr²(h_cone/3 + h_cyl + 2r/3) = 154(8 + 10 + 14/3) = 154 × (68/3) = <b>10472/3 ≈ 3490.67 cm³</b>.</div><span class='ans-box'>TSA: 1298 cm² • Vol: 3490.67 cm³</span>",
        teacherNote: "Three stacked shapes — factoring πr for SA and πr² for Volume keeps it to just two tiny lines!",
        practice: { q: "What is the total height of this 3-part toy?", ans: "24 + 10 + 7 = <b>41 cm</b>." },
        steps: [{ badge: "TSA", html: "22 × 59 = 1298 cm²" }, { badge: "Volume", html: "154 × 68/3 = <b>3490.67 cm³</b>" }]
      },
      {
        id: "c12_q40", part: "PART D – 4 MARK COMBINED SOLIDS & CASE STUDY", marks: 4, type: "4 Marks (Application)", level: "standard",
        q: "Q40. A conical vessel of radius 6 cm and height 8 cm is completely filled with water. A sphere is lowered into it such that when it touches the sides it is just immersed (inscribed in the cone). Find the fraction of water that overflows.",
        ans: "<div class='step-line'>Slant height of cone l = √(6² + 8²) = <b>10 cm</b>.</div><div class='step-line'>Sphere radius r = inradius of isosceles triangle cross-section (sides 10, 10, 12; area = ½×12×8 = 48; s = 16):<br><b>r = Area / s = 48 / 16 = 3 cm</b>!</div><div class='step-line'>Fraction overflowed = V_sphere / V_cone = [(4/3)π(3³)] / [(1/3)π(6²)(8)] = (36π) / (96π) = <b>3/8</b>!</div><span class='ans-box'>3/8 of the water overflows</span>",
        teacherNote: "<b>Iconic NCERT Optional/HOTS Gem!</b> Using r = Area / s = 48 / 16 = 3 cm solves the inscribed sphere radius in 5 seconds!",
        practice: { q: "What fraction of water remains inside the cone?", ans: "1 - 3/8 = <b>5/8</b>." },
        steps: [{ badge: "r = A/s = 3", html: "V_sph = 36π; V_cone = 96π" }, { badge: "Ratio", html: "<b>3/8</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c12_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. A solid sphere of radius r is cut into two equal hemispheres. Find the percentage increase in total surface area.",
        ans: "<div class='step-line'>Original sphere SA = <b>4πr²</b>.<br>Two hemispheres SA = 2 × (3πr²) = <b>6πr²</b> (two new circular flat faces appear!).</div><div class='step-line'>Increase = 2πr² ⇒ % increase = (2πr² / 4πr²) × 100% = <b>50%</b>!</div><span class='ans-box'>50% increase</span>",
        teacherNote: "Each cut exposes 2 flat circular faces (+2πr² on top of 4πr² = +50%)!",
        practice: { q: "What is the % increase if a sphere is cut into 4 equal quarter-spheres?", ans: "Original 4πr² → 4 × (2πr²) = 8πr² ⇒ <b>100% increase!</b>" },
        steps: [{ badge: "4πr² → 6πr²", html: "+2πr² / 4πr² = <b>50%</b>" }]
      },
      {
        id: "c12_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. A hemispherical bowl of internal radius 9 cm is full of liquid. Compare its volume with a cylindrical bottle of diameter 3 cm and height 4 cm, and find how many bottles are needed to empty the bowl.",
        ans: "<div class='step-line'>Bowl volume = (2/3)π(9³) = <b>486π cm³</b>.<br>1 bottle (r = 1.5, h = 4) = π(3/2)²(4) = <b>9π cm³</b>.</div><div class='step-line'>Number of bottles = 486π ÷ 9π = <b>54 bottles</b>!</div><span class='ans-box'>54 bottles</span>",
        teacherNote: "Keep π and write 1.5 as 3/2 so (3/2)² × 4 = 9 instantly!",
        practice: { q: "Verify 54 × 9.", ans: "<b>486 ✓</b>." },
        steps: [{ badge: "486π ÷ 9π", html: "<b>54 bottles</b>" }]
      },
      {
        id: "c12_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. A cube of side 7 cm has a cylinder of max radius (3.5 cm) and full height (7 cm) drilled straight through it. Write the remaining surface area (π = 22/7).",
        ans: "<div class='step-line'>TSA = 6a² - 2πr² (top &amp; bottom holes) + 2πrh (inner tunnel wall).</div><div class='step-line'>= 6(49) - 2(22/7)(3.5²) + 2(22/7)(3.5)(7) = 294 - 77 + 154 = <b>371 cm²</b>!</div><span class='ans-box'>371 cm²</span>",
        teacherNote: "Notice the inner cylinder wall (+154) is double the two removed circles (-77), adding +77 cm² net!",
        practice: { q: "Find the volume of wood remaining after drilling.", ans: "343 - (22/7)(12.25)(7) = 343 - 269.5 = <b>73.5 cm³</b>." },
        steps: [{ badge: "6a²-2πr²+2πrh", html: "294 - 77 + 154 = <b>371 cm²</b>" }]
      },
      {
        id: "c12_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If a sphere and a cube have the same surface area, which solid holds the larger volume? (Justify algebraically.)",
        ans: "<div class='step-line'>4πr² = 6a² ⇒ a² = (2π/3)r² ⇒ a = r√(2π/3).<br>V_sphere / V_cube = [(4/3)πr³] / [r³(2π/3)√(2π/3)] = 2 / √(2π/3) = <b>√(6/π) ≈ √1.91 ≈ 1.38 &gt; 1</b>.</div><div class='step-line'>Hence the <b>sphere</b> holds ~38% MORE volume!</div><span class='ans-box'>Sphere (≈ 1.38× larger volume)</span>",
        teacherNote: "That's why soap bubbles and raindrops are always spherical — a sphere packs maximum volume in minimum surface area!",
        practice: { q: "Check 6 / π using π ≈ 3.14.", ans: "6 / 3.14 ≈ <b>1.91</b>; √1.91 ≈ 1.38 &gt; 1 ✓." },
        steps: [{ badge: "Ratio", html: "V_sph/V_cube = √(6/π) > 1 ⇒ <b>Sphere</b>" }]
      },
      {
        id: "c12_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> When a hemispherical depression of radius r is scooped out of a cube of edge a (a ≥ 2r), the total surface area INCREASES by πr².<br><b>Reason (R):</b> One flat circular face (-πr²) is replaced by a curved hemispherical inner surface (+2πr²), giving a net change of +πr².",
        ans: "<div class='step-line'>New TSA = 6a² - πr² + 2πr² = 6a² + πr² ⇒ net increase is +πr².<br>Both A and R are <b>TRUE</b>, and R correctly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Volume shrinks when you scoop a cavity, yet surface area GROWS by +πr²!",
        practice: { q: "What is the volume change for the same hemispherical scoop?", ans: "Decreases by <b>(2/3)πr³</b>." },
        steps: [{ badge: "-πr² + 2πr²", html: "+πr² ⇒ Both true &amp; linked." }]
      }
    ],
    mcqs: [
      { q: "Two cubes of volume 64 cm³ joined end to end. Cuboid TSA:", options: ["128 cm²", "160 cm²", "192 cm²", "256 cm²"], ans: 1, exp: "10 faces × 16 = 160 cm²." },
      { q: "Volume ratio of cylinder : cone : hemisphere (same r, h=r):", options: ["1:2:3", "3:1:2", "3:2:1", "2:3:1"], ans: 1, exp: "1 : 1/3 : 2/3." },
      { q: "TSA of solid hemisphere of radius r:", options: ["2πr²", "3πr²", "4πr²", "⅔πr³"], ans: 1, exp: "2πr² + πr²." },
      { q: "Cone (same r, h) scooped from cylinder. Remaining volume:", options: ["⅓πr²h", "⅔πr²h", "½πr²h", "πr²h"], ans: 1, exp: "1 - 1/3 = 2/3." },
      { q: "TSA of cone (r, l) on hemisphere (r):", options: ["πr(l+r)", "πr(l+2r)", "πr(l+3r)", "2πrl"], ans: 1, exp: "πrl + 2πr²." },
      { q: "Hemisphere mounted on cube of side 7 cm (max d=7). TSA:", options: ["294 cm²", "332.5 cm²", "371 cm²", "308 cm²"], ans: 1, exp: "294 + 38.5." },
      { q: "Capsule d=5 mm, total length 14 mm. SA:", options: ["110 mm²", "220 mm²", "330 mm²", "440 mm²"], ans: 1, exp: "2πr×14 = 220." },
      { q: "Cone r=h=1 cm on hemisphere r=1 cm. Volume:", options: ["π cm³", "2π cm³", "⅓π cm³", "4π/3 cm³"], ans: 0, exp: "⅓π + ⅔π = π." },
      { q: "Hollow cylinder (r=7) + hemisphere (r=7), total h=13. Inner SA:", options: ["286 cm²", "440 cm²", "572 cm²", "616 cm²"], ans: 2, exp: "44 × 13 = 572." },
      { q: "Largest cone inside cube of edge 6 cm has volume:", options: ["9π cm³", "18π cm³", "36π cm³", "54π cm³"], ans: 1, exp: "⅓π(9)(6) = 18π." },
      { q: "Sphere cut into 2 hemispheres. % increase in TSA:", options: ["25%", "50%", "75%", "100%"], ans: 1, exp: "4πr² → 6πr²." },
      { q: "Conical tank r=5, h=8; 0.5 cm shots spill ¼ water. Shots =", options: ["50", "80", "100", "200"], ans: 2, exp: "(50/3)÷(1/6) = 100." },
      { q: "TSA of scooped cylinder (h=10, r=3.5, 2 hemispheres):", options: ["297 cm²", "374 cm²", "440 cm²", "220 cm²"], ans: 1, exp: "22 × 17 = 374." },
      { q: "Scooping a hemispherical cavity from a cube changes TSA by:", options: ["-πr²", "+πr²", "+2πr²", "0"], ans: 1, exp: "-πr² + 2πr² = +πr²." },
      { q: "1 m³ equals how many cm³?", options: ["10³", "10⁴", "10⁵", "10⁶"], ans: 3, exp: "100³ = 1,000,000." }
    ]
  }
]);
