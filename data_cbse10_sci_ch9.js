/* ============================================================================
   CBSE Class 10 Science (Code 086, NCERT 2026–27) — Ch 9: Light – Reflection and Refraction
   ============================================================================ */
window.CBSE10_SCIENCE_CHAPTERS = (window.CBSE10_SCIENCE_CHAPTERS || []).concat([
  {
    num: 9, id: "s10_ch9", subject: "science",
    unit: "Unit III: Physics", unitMarks: 12,
    title: "Light – Reflection and Refraction",
    summary: "Spherical mirrors (concave/convex), mirror & magnification formulas, Cartesian sign convention, refraction, Snell's law, refractive index, lenses, and power of a lens.",
    deletedNote: "Full chapter included in CBSE Class 10 Science (Code 086, 2026–27). Note: Derivation of mirror/lens formulas is not required — focus on ray diagrams, Cartesian sign convention, numericals, magnification, and lens power.",
    formulas: [
      { title: "Focal Length & Radius", expr: "f = R / 2" },
      { title: "Mirror Formula & Mag.", expr: "1/v + 1/u = 1/f  •  m = h′/h = -v/u" },
      { title: "Snell's Law & Ref. Index", expr: "n = sin i / sin r = c / v  (c = 3 × 10⁸ m/s)" },
      { title: "Lens Formula & Mag.", expr: "1/v - 1/u = 1/f  •  m = h′/h = v/u" },
      { title: "Power of Lens (SI: Dioptre)", expr: "P = 1 / f(in m) = 100 / f(in cm)   [D = m⁻¹]" }
    ],
    revisionTable: [
      { topic: "Sign of u", rule: "ALWAYS negative (-u) for both mirrors and lenses" },
      { topic: "Sign of f", rule: "Concave mirror/lens: negative (-) • Convex mirror/lens: positive (+)" },
      { topic: "Sign of m", rule: "m < 0 → Real & inverted • m > 0 → Virtual & erect" },
      { topic: "Rear-view mirror", rule: "Convex mirror (always virtual, erect, diminished + wider field of view)" },
      { topic: "Shaving / Dentist mirror", rule: "Concave mirror (object inside F → erect, magnified virtual image)" },
      { topic: "Refraction ray rule", rule: "Rarer → Denser: bends TOWARDS normal • Denser → Rarer: AWAY from normal" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark", count: "8 Qs (incl. 2 Assertion–Reason ✓)" },
      { type: "PART B – 2 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART C – 3 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART D – 4 Marks (Case Study)", count: "4 Qs (Included ✓)" },
      { type: "PART E – 5 Marks (Numericals)", count: "4 Qs (Included ✓)" }
    ],
    questions: [
      { id: "sc9_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Why do we prefer a convex mirror as a rear-view mirror in vehicles?",
        ans: "<div class='step-line'>1. Always forms an <b>erect, virtual, and diminished</b> image.<br>2. Curved outward → provides a much <b>wider field of view</b> to see traffic behind safely.</div><span class='ans-box'>Erect image + Wider field of view</span>",
        teacherNote: "Write BOTH keywords: <b>erect &amp; diminished</b> + <b>wider field of view</b>!",
        practice: { q: "Which mirror is used in car headlights and solar furnaces?", ans: "<b>Concave mirror</b>." },
        steps: [{ badge: "Two Reasons", html: "Always erect &amp; diminished; wider field of view." }] },
      { id: "sc9_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. The radius of curvature of a spherical mirror is 20 cm. What is its focal length?",
        ans: "<div class='step-line'>f = R / 2 = 20 / 2 = <b>10 cm</b>.</div><span class='ans-box'>f = 10 cm</span>",
        teacherNote: "State sign if type is specified: concave = -10 cm, convex = +10 cm!",
        practice: { q: "Find R if focal length of a convex mirror is +15 cm.", ans: "R = 2f = <b>+30 cm</b>." },
        steps: [{ badge: "Formula", html: "f = R / 2 = 20 / 2 = <b>10 cm</b>." }] },
      { id: "sc9_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Define 1 dioptre of power of a lens.",
        ans: "<div class='step-line'><b>1 dioptre (1 D)</b> is the power of a lens whose focal length is <b>1 metre</b> (P = 1/f).</div><span class='ans-box'>Power of lens with f = 1 m</span>",
        teacherNote: "Always convert cm to m before applying P = 1/f!",
        practice: { q: "Find the power of a concave lens of focal length 50 cm.", ans: "f = -0.5 m ⇒ P = 1/(-0.5) = <b>-2 D</b>." },
        steps: [{ badge: "Definition", html: "1 D = power when f = 1 m." }] },
      { id: "sc9_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. The refractive index of diamond is 2.42. What does this statement mean?",
        ans: "<div class='step-line'>The ratio of speed of light in vacuum (c) to the speed of light in diamond (v) is <b>2.42</b> (light travels 2.42 times slower in diamond than in vacuum).</div><span class='ans-box'>c / v = 2.42</span>",
        teacherNote: "Refractive index has <b>no unit</b> because it is a ratio of two speeds!",
        practice: { q: "In which medium is light faster: water (1.33) or glass (1.50)?", ans: "<b>Water</b> (lower refractive index)." },
        steps: [{ badge: "Meaning", html: "n = c/v = 2.42 (no unit)." }] },
      { id: "sc9_q17", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. What is the minimum distance between an object and its real image formed by a concave mirror?",
        ans: "<div class='step-line'>When an object is placed at the <b>centre of curvature (C)</b> of a concave mirror, its real, inverted, same-size image also forms at <b>C</b>.</div><div class='step-line'>Therefore, the minimum distance between object and real image is <b>zero</b>.</div><span class='ans-box'>Zero (when object is at C)</span>",
        teacherNote: "Board trick! Students often guess '2f' — remember object and image coincide at C, so distance = 0.",
        practice: { q: "What is the magnification when object and image coincide at C?", ans: "<b>m = -1</b> (real, inverted, same size)." },
        steps: [{ badge: "Position", html: "Object at C ⇒ Image at C." }, { badge: "Distance", html: "Minimum distance = <b>0</b>." }] },
      { id: "sc9_q18", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Why does a light ray passing through the optical centre of a thin lens go undeviated?",
        ans: "<div class='step-line'>Near the optical centre (O), the opposite faces of a thin lens are almost <b>parallel</b>, acting like an extremely thin glass slab. Hence, the ray suffers negligible lateral shift and passes straight through <b>undeviated</b>.</div><span class='ans-box'>Passes straight (negligible shift)</span>",
        teacherNote: "This is one of the three standard rays used in every convex and concave lens ray diagram!",
        practice: { q: "What happens to a ray parallel to the principal axis after passing through a convex lens?", ans: "It refracts through the <b>principal focus (F₂)</b>." },
        steps: [{ badge: "Reason", html: "Lens faces act like a thin parallel slab at O ⇒ undeviated." }] },
      { id: "sc9_q19", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q7. <b>Assertion (A):</b> A convex mirror always forms a virtual, erect, and diminished image regardless of the object's distance.<br><b>Reason (R):</b> A convex mirror diverges reflected rays so they always appear to meet behind the mirror between P and F.",
        ans: "<div class='step-line'>• <b>Assertion (A) is TRUE:</b> A convex mirror produces only virtual, erect, diminished images for all finite object positions.</div><div class='step-line'>• <b>Reason (R) is TRUE</b> and directly explains why the image is always virtual, erect, and smaller behind the mirror.</div><span class='ans-box'>Option (a): Both A and R are true, and R is the correct explanation of A</span>",
        teacherNote: "CBSE standard AR options: (a) Both true &amp; R explains A; (b) Both true, R doesn't explain A; (c) A true, R false; (d) A false, R true.",
        practice: { q: "Does a concave mirror always form a real image?", ans: "<b>No</b> — when object is between P and F, it forms a virtual, erect, magnified image." },
        steps: [{ badge: "Evaluate A & R", html: "A = True; R = True (diverges reflected rays behind mirror)." }, { badge: "Option", html: "<b>(a)</b> R correctly explains A." }] },
      { id: "sc9_q20", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q8. <b>Assertion (A):</b> The refractive index of glass with respect to air is always greater than 1.<br><b>Reason (R):</b> Light travels faster in glass than in air.",
        ans: "<div class='step-line'>• <b>Assertion (A) is TRUE:</b> For glass, n = c/v ≈ 1.5 &gt; 1.</div><div class='step-line'>• <b>Reason (R) is FALSE:</b> Glass is optically denser than air, so light travels <b>slower</b> in glass (≈ 2 × 10⁸ m/s) than in air (≈ 3 × 10⁸ m/s).</div><span class='ans-box'>Option (c): A is true, but R is false</span>",
        teacherNote: "Higher optical density (higher n) ALWAYS means <b>lower</b> speed of light!",
        practice: { q: "Which medium has refractive index closest to 1?", ans: "<b>Vacuum (= 1)</b> or Air (≈ 1.0003)." },
        steps: [{ badge: "Evaluate A & R", html: "A = True (n ≈ 1.5); R = False (light is slower in glass)." }, { badge: "Option", html: "<b>(c)</b> A is true, R is false." }] },

      { id: "sc9_q05", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q9. State the two laws of refraction (including Snell's law).",
        ans: "<div class='step-line'>1. The incident ray, refracted ray, and normal at the point of incidence all lie in the <b>same plane</b>.<br>2. <b>Snell's law:</b> sin i / sin r = constant (= refractive index n₂₁) for given light colour and pair of media.</div><span class='ans-box'>Same plane • sin i / sin r = constant</span>",
        teacherNote: "Include 'for a given colour of light and pair of media' for perfect CBSE wording!",
        practice: { q: "What happens to a ray hitting a glass slab normally (i = 0°)?", ans: "Passes <b>undeviated</b> (r = 0°)." },
        steps: [{ badge: "Laws", html: "Coplanar rays; sin i / sin r = n." }] },
      { id: "sc9_q06", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q10. Light enters from air to a medium where its speed is 2 × 10⁸ m/s. Find the refractive index of the medium (c = 3 × 10⁸ m/s).",
        ans: "<div class='step-line'>n = c / v = (3 × 10⁸) / (2 × 10⁸) = 3 / 2 = <b>1.5</b>.</div><span class='ans-box'>n = 1.5</span>",
        teacherNote: "The 10⁸ cancels cleanly — fast 2-mark numerical!",
        practice: { q: "Find speed of light in water if n = 4/3.", ans: "v = (3 × 10⁸) ÷ (4/3) = <b>2.25 × 10⁸ m/s</b>." },
        steps: [{ badge: "Formula", html: "n = c / v = 3/2 = <b>1.5</b>." }] },
      { id: "sc9_q07", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. What does a magnification of m = +1 produced by a plane mirror signify?",
        ans: "<div class='step-line'>• <b>'+' sign:</b> Image is <b>virtual and erect</b>.<br>• <b>'1':</b> Image height equals object height (<b>same size</b>, h′ = h).</div><span class='ans-box'>Virtual, erect &amp; same size</span>",
        teacherNote: "Always split sign (+/−) and magnitude (|m|) separately in your answer!",
        practice: { q: "What does m = -2 mean for a concave mirror?", ans: "<b>Real, inverted, and twice the size</b> of object." },
        steps: [{ badge: "Split m", html: "+ → virtual &amp; erect; 1 → same size." }] },
      { id: "sc9_q08", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. A doctor prescribes a corrective lens of power +1.5 D. Find its focal length and state whether it is converging or diverging.",
        ans: "<div class='step-line'>f = 1 / P = 1 / (+1.5) = <b>+0.667 m = +66.7 cm</b>.<br>Positive power ⇒ <b>convex (converging) lens</b>.</div><span class='ans-box'>f = +66.7 cm (Converging / Convex)</span>",
        teacherNote: "+D = convex (converging); −D = concave (diverging)!",
        practice: { q: "Find f and lens type for P = -2.5 D.", ans: "f = <b>-40 cm</b> (concave / diverging)." },
        steps: [{ badge: "Calculate", html: "f = 1/1.5 = +66.7 cm → convex lens." }] },
      { id: "sc9_q21", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Two thin lenses of powers +3.5 D and -1.5 D are placed in contact. Calculate the net power and focal length of the combination.",
        ans: "<div class='step-line'>Net power: P = P₁ + P₂ = +3.5 + (-1.5) = <b>+2.0 D</b>.</div><div class='step-line'>Focal length: f = 1 / P = 1 / (+2.0) = <b>+0.5 m = +50 cm</b> (behaves as a <b>convex / converging</b> lens).</div><span class='ans-box'>P = +2.0 D • f = +50 cm</span>",
        teacherNote: "For thin lenses in contact, simply add powers algebraically with their signs!",
        practice: { q: "Find net power of +4 D and -4 D lenses in contact.", ans: "P = <b>0 D</b> (acts like a flat glass plate, f = ∞)." },
        steps: [{ badge: "Add Power", html: "P = 3.5 − 1.5 = <b>+2.0 D</b>." }, { badge: "Focal Length", html: "f = 1/2 = <b>+0.5 m (+50 cm)</b>." }] },
      { id: "sc9_q22", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. The absolute refractive indices of glass and water are 3/2 and 4/3 respectively. Find the refractive index of glass with respect to water and state where light travels faster.",
        ans: "<div class='step-line'>n<sub>gw</sub> = n<sub>g</sub> / n<sub>w</sub> = (3/2) ÷ (4/3) = (3/2) × (3/4) = <b>9/8 = 1.125</b>.</div><div class='step-line'>Since n<sub>w</sub> (1.33) &lt; n<sub>g</sub> (1.50), light travels faster in <b>water</b>.</div><span class='ans-box'>n<sub>gw</sub> = 1.125 • Faster in water</span>",
        teacherNote: "Relative index rule: n<sub>21</sub> = n<sub>2</sub> / n<sub>1</sub> = v<sub>1</sub> / v<sub>2</sub> (watch the flip for speeds!).",
        practice: { q: "Find refractive index of water with respect to glass (n<sub>wg</sub>).", ans: "n<sub>wg</sub> = (4/3) ÷ (3/2) = <b>8/9 ≈ 0.89</b>." },
        steps: [{ badge: "Ratio", html: "n<sub>gw</sub> = (3/2)/(4/3) = <b>9/8 = 1.125</b>." }, { badge: "Speed", html: "Lower n ⇒ faster in <b>water</b>." }] },
      { id: "sc9_q23", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. State two clear differences between a real image and a virtual image.",
        ans: "<div class='step-line'>1. <b>Ray formation:</b> Real image forms where reflected/refracted rays <b>actually meet</b>; virtual image forms where rays only <b>appear to meet</b> when extended backward.</div><div class='step-line'>2. <b>Screen &amp; orientation:</b> Real image <b>can be obtained on a screen</b> and is inverted; virtual image <b>cannot be obtained on a screen</b> and is erect.</div><span class='ans-box'>Actual meet (screen) vs Apparent meet (no screen)</span>",
        teacherNote: "Mention BOTH screen criterion and orientation (inverted vs erect) for full 2/2.",
        practice: { q: "Can a plane mirror form a real image of a real object?", ans: "<b>No</b> — it always forms a virtual, erect image." },
        steps: [{ badge: "Compare", html: "Real: actual meet, screen, inverted. Virtual: apparent meet, no screen, erect." }] },

      { id: "sc9_q09", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q16. A concave mirror has focal length 15 cm. Where should an object be placed to form an image of the same size? Find image distance and magnification.",
        ans: "<div class='step-line'>Same-size real image forms at <b>Centre of Curvature (C = 2F)</b>.<br>u = -2f = <b>-30 cm</b>.</div><div class='step-line'>Verify: 1/v = 1/f - 1/u = -1/15 - (-1/30) = -1/30 ⇒ <b>v = -30 cm</b>.<br>m = -v/u = -(-30)/(-30) = <b>-1</b> (real, inverted, same size).</div><span class='ans-box'>u = -30 cm • v = -30 cm • m = -1</span>",
        teacherNote: "At C = 2F: object and image sit together, same size, inverted!",
        practice: { q: "Where should an object stand before a concave mirror for a virtual erect magnified image?", ans: "<b>Between P (pole) and F (focus)</b>." },
        steps: [{ badge: "Position", html: "u = -2f = -30 cm (at C)." }, { badge: "Mirror Formula", html: "v = -30 cm, m = -1." }] },
      { id: "sc9_q10", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q17. An object is placed at 18 cm in front of a concave mirror of focal length 12 cm. Find the image distance, magnification, and nature.",
        ans: "<div class='step-line'>Given: u = -18 cm, f = -12 cm.<br>1/v = 1/f - 1/u = -1/12 + 1/18 = (-3 + 2)/36 = -1/36 ⇒ <b>v = -36 cm</b>.</div><div class='step-line'>m = -v/u = -(-36)/(-18) = <b>-2</b>.<br>Nature: <b>Real, inverted, and magnified (2×)</b>, formed beyond C.</div><span class='ans-box'>v = -36 cm • m = -2 (Real, inverted)</span>",
        teacherNote: "Quick check: object is between F (12) and C (24) → image MUST be beyond C (36 > 24) ✓!",
        practice: { q: "If object height is 3 cm, find image height.", ans: "h′ = m × h = -2 × 3 = <b>-6 cm</b> (6 cm inverted)." },
        steps: [{ badge: "Mirror Eqn", html: "1/v = -1/12 + 1/18 = -1/36 ⇒ v = -36 cm" }, { badge: "Nature", html: "m = -2 (real, inverted, enlarged)." }] },
      { id: "sc9_q11", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q18. Why does a pencil partly immersed in water appear bent at the water surface? What is lateral displacement in a glass slab?",
        ans: "<div class='step-line'>Light rays coming from the submerged part travel from <b>water (denser) to air (rarer)</b> and bend <b>away from the normal</b>. Our eyes trace them back straight, seeing the tip raised/shifted — making the pencil look bent.</div><div class='step-line'><b>Lateral displacement:</b> Perpendicular distance between the original path of the incident ray and the parallel emergent ray leaving a rectangular glass slab.</div><span class='ans-box'>Refraction (denser → rarer bends away)</span>",
        teacherNote: "Lateral displacement increases with slab thickness and refractive index!",
        practice: { q: "In a glass slab, is the emergent ray parallel to the incident ray?", ans: "<b>Yes</b> (∠e = ∠i)." },
        steps: [{ badge: "Bent Pencil", html: "Water → Air bends away from normal." }, { badge: "Slab", html: "Emergent ray shifts sideways (lateral shift)." }] },
      { id: "sc9_q12", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q19. State the key sign-convention difference between Mirror Formula and Lens Formula, and their magnification formulas.",
        ans: "<div class='step-line'><b>Mirror:</b> 1/v + 1/u = 1/f  and  m = <b>-v / u</b><br><b>Lens:</b> 1/v - 1/u = 1/f  and  m = <b>+v / u</b></div><div class='step-line'>Notice the opposite signs! In both cases, <b>u is always negative</b>, and h′ = m × h.</div><span class='ans-box'>Mirror (+, -v/u) • Lens (-, +v/u)</span>",
        teacherNote: "Mixing mirror '+' and lens '−' is the #1 reason students lose 3 marks in Physics!",
        practice: { q: "What is the sign of focal length of a convex lens?", ans: "<b>Positive (+)</b>." },
        steps: [{ badge: "Compare", html: "Mirror: 1/v+1/u=1/f, m=-v/u; Lens: 1/v-1/u=1/f, m=v/u." }] },
      { id: "sc9_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q20. A 4 cm tall object is placed 25 cm in front of a convex mirror of focal length 15 cm. Find the image position, magnification, image height, and nature.",
        ans: "<div class='step-line'>Given: h = +4 cm, u = -25 cm, f = +15 cm (convex mirror).</div><div class='step-line'>1/v = 1/f - 1/u = 1/15 - (-1/25) = (5 + 3)/75 = 8/75 ⇒ <b>v = +75/8 = +9.375 cm</b> (behind mirror).</div><div class='step-line'>m = -v/u = -(75/8)/(-25) = <b>+3/8 = +0.375</b>; h′ = m × h = 0.375 × 4 = <b>+1.5 cm</b>.</div><div class='step-line'>Nature: <b>Virtual, erect, and diminished</b> (1.5 cm tall, between P and F).</div><span class='ans-box'>v = +9.38 cm • m = +0.375 • h′ = +1.5 cm</span>",
        teacherNote: "Sanity check: image lies behind mirror between P (0) and F (+15) since 9.375 &lt; 15 ✓!",
        practice: { q: "If a convex mirror has f = +15 cm, what is its radius of curvature R?", ans: "R = 2f = <b>+30 cm</b>." },
        steps: [{ badge: "Mirror Formula", html: "1/v = 1/15 + 1/25 = 8/75 ⇒ v = +9.38 cm." }, { badge: "Size & Nature", html: "m = +0.375, h′ = +1.5 cm (virtual, erect)." }] },
      { id: "sc9_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. A light ray enters a rectangular glass slab obliquely from air (∠i = 45°). State: (i) direction of bending at the air–glass interface, (ii) relation between ∠i and angle of emergence ∠e, and (iii) two factors affecting lateral displacement.",
        ans: "<div class='step-line'><b>(i)</b> Travelling from air (rarer) to glass (denser), the ray bends <b>towards the normal</b> (∠r &lt; ∠i).</div><div class='step-line'><b>(ii)</b> The emergent ray is parallel to the incident ray, so <b>∠i = ∠e</b> (here ∠e = 45°).</div><div class='step-line'><b>(iii)</b> Lateral displacement increases with: (1) <b>thickness</b> of the glass slab, and (2) <b>refractive index</b> of the glass (also increases with angle of incidence ∠i).</div><span class='ans-box'>Towards normal • ∠i = ∠e • Thickness &amp; n</span>",
        teacherNote: "Remember: at the second face (glass → air), the ray bends <b>away from the normal</b> by the exact same amount!",
        practice: { q: "What happens if a ray hits a glass slab at ∠i = 0°?", ans: "Goes straight with <b>zero lateral displacement</b> (∠r = ∠e = 0°)." },
        steps: [{ badge: "Bending", html: "Air → Glass: bends towards normal." }, { badge: "Emergent Ray", html: "∠e = ∠i; shift depends on thickness &amp; n." }] },
      { id: "sc9_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Given refractive indices: Air = 1.0003, Water = 1.33, Glass = 1.50, Diamond = 2.42. (i) In which medium is speed of light maximum and minimum? (ii) Calculate speed of light in glass (c = 3 × 10⁸ m/s). (iii) What happens to frequency and wavelength when light enters glass from air?",
        ans: "<div class='step-line'><b>(i)</b> Maximum speed: <b>Air</b> (lowest n). Minimum speed: <b>Diamond</b> (highest n).</div><div class='step-line'><b>(ii)</b> v = c / n = (3 × 10⁸) / 1.50 = <b>2.0 × 10⁸ m/s</b>.</div><div class='step-line'><b>(iii)</b> <b>Frequency stays unchanged</b> (depends on source); <b>wavelength decreases</b> (since v = fλ and v decreases).</div><span class='ans-box'>Max: Air • Min: Diamond • v<sub>glass</sub> = 2 × 10⁸ m/s</span>",
        teacherNote: "Board MCQ favourite: Frequency of light <b>never changes</b> during refraction!",
        practice: { q: "Which of the four media is optically densest?", ans: "<b>Diamond</b> (n = 2.42)." },
        steps: [{ badge: "Compare n", html: "Lowest n (Air) → fastest; highest n (Diamond) → slowest." }, { badge: "Speed & Wave", html: "v = 2 × 10⁸ m/s; f constant, λ decreases." }] },

      { id: "sc9_q13", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q23. A concave mirror forms a real image 3 times larger than an object placed 10 cm in front of it. (i) Write m and u. (ii) Find image position v. (iii) Find focal length f. (iv) State where the image lies.",
        ans: "<div class='step-line'><b>(i)</b> Real image ⇒ m = <b>-3</b>; u = <b>-10 cm</b>.</div><div class='step-line'><b>(ii)</b> m = -v/u ⇒ -3 = -v/(-10) ⇒ <b>v = -30 cm</b> (in front of mirror).</div><div class='step-line'><b>(iii)</b> 1/f = 1/(-30) + 1/(-10) = -4/30 ⇒ <b>f = -7.5 cm</b>.</div><div class='step-line'><b>(iv)</b> Beyond C (since |C| = 15 cm and |v| = 30 cm).</div><span class='ans-box'>v = -30 cm • f = -7.5 cm</span>",
        visualHtml: "<div class='cs-stack-board'><div class='cs-stack-title'>Quick Sign Convention Cheat-Card</div><div class='cs-stack-items'><span class='cs-book' style='background:#fee2e2;border-color:#ef4444;color:#7f1d1d;'><b>u = (−)</b><small>Always left</small></span><span class='cs-book' style='background:#fef3c7;border-color:#f59e0b;color:#78350f;'><b>Concave f (−)</b><small>Mirror &amp; Lens</small></span><span class='cs-book' style='background:#dcfce7;border-color:#22c55e;color:#14532d;'><b>Convex f (+)</b><small>Mirror &amp; Lens</small></span><span class='cs-book' style='background:#dbeafe;border-color:#3b82f6;color:#1e3a8a;'><b>m &lt; 0 / m &gt; 0</b><small>Real / Virtual</small></span></div></div>",
        teacherNote: "Sanity check: u = -10 is between F (-7.5) and C (-15) → real magnified image beyond C ✓!",
        practice: { q: "If m = +3 instead, what would v be for u = -10 cm?", ans: "3 = -v/(-10) ⇒ <b>v = +30 cm</b> (behind mirror, virtual)." },
        steps: [
          {
            badge: "Identify magnification and object distance",
            html: "<div class='bb-factor-box'><div>Since the image is <b>real and inverted</b>, magnification is negative.<br>Object is always placed to the left of the mirror.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>m = −3 &nbsp;•&nbsp; u = −10 cm</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> m = −3 and u = −10 cm.</div>",
            note: "Students, first read the clue carefully: the concave mirror forms a real image three times larger than the object. By the Cartesian sign convention, a real inverted image has negative magnification, so magnification equals minus three. The object distance is always negative, so object distance equals minus ten centimetres.",
            speech: "Students, first read the clue carefully. The concave mirror forms a real image three times larger than the object. By the Cartesian sign convention, a real inverted image has negative magnification, so magnification equals minus three. The object distance is always negative, so object distance equals minus ten centimetres. Answer one: magnification is minus three, and object distance is minus ten centimetres."
          },
          {
            badge: "Find image position v",
            html: "<div class='bb-factor-box'><div>Mirror magnification formula: <b>m = −v / u</b></div><div style='margin-top:6px;'>−3 = −v / (−10) = +v / 10</div><div style='margin-top:8px;'><span class='bb-ans-pill'>v = −30 cm</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Image forms 30 cm in front of the mirror.</div>",
            note: "Now let us substitute into the mirror magnification formula, which is minus v divided by u. Two minus signs in minus v divided by minus ten cancel to give plus v divided by ten. Multiplying both sides by ten gives v equals minus thirty centimetres. The negative sign confirms the image is in front of the mirror.",
            speech: "Now let us substitute into the mirror magnification formula, which is minus v divided by u. Two minus signs in minus v divided by minus ten cancel to give plus v divided by ten. Multiplying both sides by ten gives v equals minus thirty centimetres. The negative sign confirms the image is formed thirty centimetres in front of the mirror."
          },
          {
            badge: "Calculate focal length f",
            html: "<div class='bb-factor-box'><div>Mirror formula: <b>1/f = 1/v + 1/u</b></div><div style='margin-top:6px;'>1/f = 1/(−30) + 1/(−10) = (−1 − 3) / 30 = −4 / 30</div><div style='margin-top:8px;'><span class='bb-ans-pill'>f = −30/4 = −7.5 cm</span></div></div><div class='bb-sub-ans'><b>Answer (iii):</b> Focal length f = −7.5 cm (negative confirms concave mirror).</div>",
            note: "Next, apply the mirror formula: one over focal length equals one over v plus one over u. Substituting minus thirty and minus ten gives minus four over thirty. Taking the reciprocal gives focal length equals minus seven point five centimetres. The negative sign nicely confirms it is a concave mirror.",
            speech: "Next, apply the mirror formula: one over focal length equals one over image distance plus one over object distance. Substituting minus thirty and minus ten gives minus four over thirty. Taking the reciprocal gives focal length equals minus seven point five centimetres. The negative sign confirms it is a concave mirror."
          },
          {
            badge: "Check image position and CBSE summary",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Centre of curvature:</b> C = 2f = −15 cm</div><div class='bb-detail-line'><b>Object at −10 cm:</b> Lies between F (−7.5 cm) and C (−15 cm)</div><div class='bb-detail-line'><b>Image at −30 cm:</b> Lies <b>beyond C</b> (real, inverted, enlarged)</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Always verify your numerical against ray-diagram positions! Object between F and C <b>must</b> give a real magnified image beyond C.</div>",
            note: "Let us double-check our answer using ray diagram logic. Since focal length is seven point five centimetres, the centre of curvature is at fifteen centimetres. Our object at ten centimetres lies between focus and centre of curvature, so the image must form beyond centre of curvature — and thirty centimetres is indeed beyond fifteen centimetres.",
            speech: "Let us double-check our answer using ray diagram logic. Since focal length is seven point five centimetres, the centre of curvature is at fifteen centimetres. Our object at ten centimetres lies between focus and centre of curvature, so the image must form beyond centre of curvature. Thirty centimetres is indeed beyond fifteen centimetres. Answer four: the image lies beyond the centre of curvature."
          }
        ] },
      { id: "sc9_q14", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q24. List the 6 image positions for a concave mirror briefly and state one practical use of concave mirror when object is (a) at focus and (b) between P and F.",
        ans: "<div class='step-line'>• At ∞ → at F (real, point) • Beyond C → between F &amp; C (diminished)<br>• At C → at C (same size) • Between F &amp; C → beyond C (enlarged)<br>• At F → at ∞ (highly enlarged) • Between P &amp; F → behind mirror (virtual, erect, enlarged)</div><div class='step-line'><b>(a)</b> At F: <b>Torches, searchlights, vehicle headlights</b> (parallel beam).<br><b>(b)</b> Between P &amp; F: <b>Shaving / Dentist mirror</b> (erect magnified view).</div><span class='ans-box'>6 Positions + Headlight &amp; Dentist Mirror</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 540 250' width='540' height='250' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Concave mirror ray diagram with object beyond C'><defs><marker id='ch9m-r' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#dc2626'/></marker><marker id='ch9m-b' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#2563eb'/></marker><marker id='ch9m-o' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#0f172a'/></marker></defs><rect x='0' y='0' width='540' height='250' fill='#f8fafc' rx='8'/><line x1='35' y1='130' x2='505' y2='130' stroke='#334155' stroke-width='1.5' stroke-dasharray='5 4'/><path d='M 454 45 Q 466 130 454 215' fill='none' stroke='#0f172a' stroke-width='3'/><g stroke='#64748b' stroke-width='1.2'><line x1='456' y1='52' x2='466' y2='45'/><line x1='458' y1='68' x2='468' y2='61'/><line x1='460' y1='84' x2='470' y2='77'/><line x1='461' y1='100' x2='471' y2='93'/><line x1='461' y1='116' x2='471' y2='109'/><line x1='461' y1='132' x2='471' y2='125'/><line x1='461' y1='148' x2='471' y2='141'/><line x1='460' y1='164' x2='470' y2='157'/><line x1='458' y1='180' x2='468' y2='173'/><line x1='456' y1='196' x2='466' y2='189'/><line x1='454' y1='212' x2='464' y2='205'/></g><circle cx='300' cy='130' r='3.5' fill='#0f172a'/><circle cx='380' cy='130' r='3.5' fill='#0f172a'/><circle cx='460' cy='130' r='3.5' fill='#0f172a'/><line x1='220' y1='130' x2='220' y2='74' stroke='#0f172a' stroke-width='2.6' marker-end='url(#ch9m-o)'/><line x1='340' y1='130' x2='340' y2='157' stroke='#059669' stroke-width='2.6' marker-end='url(#ch9m-o)'/><line x1='220' y1='70' x2='345' y2='70' stroke='#dc2626' stroke-width='1.9' marker-end='url(#ch9m-r)'/><line x1='340' y1='70' x2='457' y2='70' stroke='#dc2626' stroke-width='1.9'/><line x1='457' y1='70' x2='382' y2='128' stroke='#dc2626' stroke-width='1.9' marker-end='url(#ch9m-r)'/><line x1='382' y1='128' x2='296' y2='193' stroke='#dc2626' stroke-width='1.9'/><line x1='220' y1='70' x2='315' y2='106' stroke='#2563eb' stroke-width='1.9' marker-end='url(#ch9m-b)'/><line x1='312' y1='105' x2='458' y2='160' stroke='#2563eb' stroke-width='1.9'/><line x1='458' y1='160' x2='365' y2='160' stroke='#2563eb' stroke-width='1.9' marker-end='url(#ch9m-b)'/><line x1='368' y1='160' x2='248' y2='160' stroke='#2563eb' stroke-width='1.9'/><text x='214' y='62' font-size='12' font-weight='700' fill='#0f172a'>A</text><text x='214' y='148' font-size='12' font-weight='700' fill='#0f172a'>B</text><text x='180' y='96' font-size='11' font-weight='700' fill='#0f172a'>Object</text><text x='294' y='149' font-size='12' font-weight='800' fill='#0f172a'>C</text><text x='376' y='149' font-size='12' font-weight='800' fill='#0f172a'>F</text><text x='468' y='143' font-size='12' font-weight='800' fill='#0f172a'>P</text><text x='333' y='176' font-size='12' font-weight='700' fill='#059669'>A′</text><text x='334' y='121' font-size='12' font-weight='700' fill='#059669'>B′</text><text x='352' y='182' font-size='10.5' font-weight='700' fill='#059669'>Image (Real,</text><text x='352' y='195' font-size='10.5' font-weight='700' fill='#059669'>inverted, small)</text><text x='270' y='28' text-anchor='middle' font-size='12.5' font-weight='800' fill='#1e293b'>Concave Mirror: Object Beyond C → Image Between F and C</text><text x='420' y='230' font-size='10.5' font-weight='600' fill='#475569'>Concave mirror</text></svg><div class='diagram-cap'>Ray 1 (red): parallel to axis → reflects through F. Ray 2 (blue): through F → reflects parallel. Real, inverted, diminished image forms between F and C.</div></div>",
        teacherNote: "Same 6 positions apply to a <b>Convex lens</b> (replacing C with 2F)!",
        practice: { q: "Where does a convex mirror always form an image?", ans: "Behind mirror, <b>between P and F</b> (virtual, erect, diminished)." },
        steps: [
          {
            badge: "Three real diminished-to-same positions",
            html: "<table class='bb-table'><thead><tr><th>Object Position</th><th>Image Position</th><th>Size &amp; Nature</th></tr></thead><tbody><tr><td>At infinity (∞)</td><td>At F</td><td>Point-sized, real &amp; inverted</td></tr><tr><td>Beyond C</td><td>Between F and C</td><td>Diminished, real &amp; inverted</td></tr><tr><td>At C</td><td>At C</td><td>Same size, real &amp; inverted</td></tr></tbody></table>",
            note: "Students, memorize the first three concave mirror cases as a smooth pattern. As the object walks closer from infinity to C, the image walks away from focus F back to C, growing from a tiny point to the exact same size.",
            speech: "Students, memorize the first three concave mirror cases as a smooth pattern. When the object is at infinity, the image forms at focus F as a tiny real point. When the object moves beyond C, the image lies between F and C, real, inverted, and diminished. When the object reaches C, the image also arrives at C, real, inverted, and the exact same size."
          },
          {
            badge: "Three enlarged-to-virtual positions",
            html: "<table class='bb-table'><thead><tr><th>Object Position</th><th>Image Position</th><th>Size &amp; Nature</th></tr></thead><tbody><tr><td>Between F and C</td><td>Beyond C</td><td>Enlarged, real &amp; inverted</td></tr><tr><td>At F</td><td>At infinity (∞)</td><td>Highly enlarged, real &amp; inverted</td></tr><tr><td>Between P and F</td><td>Behind mirror</td><td>Enlarged, <b>virtual &amp; erect</b></td></tr></tbody></table>",
            note: "Now watch the final three cases. Once the object steps inside C, the image shoots beyond C and becomes enlarged. At F it goes to infinity as a parallel beam. Inside F, between pole P and focus F, it is the only case where a concave mirror forms a virtual, erect, and magnified image.",
            speech: "Now watch the final three cases. Between F and C, the image forms beyond C and is enlarged, real, and inverted. At focus F, the image shoots to infinity as a parallel beam. And finally, between pole P and focus F, the image moves behind the mirror. This is the only concave mirror case that is virtual, erect, and enlarged."
          },
          {
            badge: "Practical uses at F and inside F",
            html: "<div class='bb-factor-box'><div><b>(a) Object at Focus (F):</b> Reflected rays emerge as a strong <b>parallel beam</b>.</div><div style='margin-top:6px;'><span class='bb-ans-pill'>Vehicle headlights, torches &amp; searchlights</span></div><div style='margin-top:10px;'><b>(b) Object between P and F:</b> Gives a <b>virtual, erect, enlarged</b> image.</div><div style='margin-top:6px;'><span class='bb-ans-pill'>Shaving mirror &amp; Dentist mirror</span></div></div>",
            note: "Always connect each use directly to the image nature. Headlights place the bulb right at focus so reflected rays form a powerful parallel beam. Dentists and shaving mirrors hold the face or tooth inside focus to see an upright, magnified view.",
            speech: "Always connect each practical use directly to the ray diagram. In part a, placing a bulb at focus sends out a strong parallel beam, so concave mirrors are used in vehicle headlights, torches, and searchlights. In part b, placing an object between pole and focus produces a virtual, erect, and enlarged image, perfect for shaving mirrors and dentist mirrors."
          },
          {
            badge: "Quick memory tip for convex lens",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Bonus Tip:</b> Replace <b>C with 2F</b> and <b>P with O</b> — the exact same 6 positions and image sizes apply to a <b>Convex Lens</b>! Only difference: real images form on the <b>opposite side</b> of the lens.</div>",
            note: "Save revision time by linking concave mirror and convex lens together — swap C with two F and pole with optical centre.",
            speech: "One quick bonus tip for revision. Replace centre of curvature C with two F, and pole P with optical centre O. The exact same six object positions and image sizes apply to a convex lens, except real images form on the opposite side of the lens."
          }
        ] },
      { id: "sc9_q27", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q25. A student focuses sunlight/a distant tree onto a white screen using a convex lens and gets a sharp image 20 cm from the lens. Next, she places a burning candle 60 cm in front of the same lens. (i) What is the focal length f? (ii) Calculate the candle's image position v. (iii) Find magnification m and image nature. (iv) What happens if the lower half of the lens is covered with black paper?",
        ans: "<div class='step-line'><b>(i)</b> Distant object rays are parallel → converge at focus: <b>f = +20 cm</b>.</div><div class='step-line'><b>(ii)</b> u = -60 cm, f = +20 cm ⇒ 1/v = 1/f + 1/u = 1/20 - 1/60 = 2/60 = 1/30 ⇒ <b>v = +30 cm</b>.</div><div class='step-line'><b>(iii)</b> m = v / u = 30 / (-60) = <b>-0.5</b> → <b>Real, inverted, and diminished</b> (between F₂ and 2F₂).</div><div class='step-line'><b>(iv)</b> A <b>complete image</b> still forms at the same position, only its <b>brightness (intensity) decreases</b>.</div><span class='ans-box'>f = +20 cm • v = +30 cm • m = -0.5</span>",
        teacherNote: "Part (iv) is a classic CBSE competency trap! Covering half the lens does NOT cut the image in half — it just reduces brightness!",
        practice: { q: "Where should the candle sit for a same-size image with f = +20 cm?", ans: "At 2F₁: <b>u = -40 cm</b> (image forms at +40 cm)." },
        steps: [
          {
            badge: "Find focal length from distant tree",
            html: "<div class='bb-factor-box'><div>Rays from a distant tree are nearly <b>parallel</b> to the principal axis. A convex lens converges them at its <b>principal focus (F₂)</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>f = +20 cm</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Focal length of the convex lens is +20 cm.</div>",
            note: "Students, focusing a distant tree or the Sun onto a screen is the standard lab method to find a convex lens's focal length. Distance from lens to sharp image equals the focal length, positive twenty centimetres.",
            speech: "Students, focusing a distant tree onto a screen is the standard laboratory method to measure focal length. Parallel rays from infinity meet at the focus, so the focal length of this convex lens is plus twenty centimetres."
          },
          {
            badge: "Calculate candle image distance v",
            html: "<div class='bb-factor-box'><div>Given: u = −60 cm, f = +20 cm</div><div style='margin-top:6px;'>Lens formula: <b>1/v − 1/u = 1/f</b> ⇒ 1/v = 1/20 + 1/(−60)</div><div style='margin-top:6px;'>1/v = (3 − 1) / 60 = 2 / 60 = 1 / 30</div><div style='margin-top:8px;'><span class='bb-ans-pill'>v = +30 cm</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Image forms 30 cm on the opposite side of the lens.</div>",
            note: "Remember to use the minus sign in the lens formula. Rearranging gives one over v equals one over twenty minus one over sixty, which simplifies to one over thirty. So the image forms thirty centimetres on the right side.",
            speech: "Remember to use the lens formula with minus sign: one over v minus one over u equals one over f. Rearranging gives one over v equals one over twenty minus one over sixty, which equals two over sixty, or one over thirty. Therefore, the image position is plus thirty centimetres on the opposite side of the lens."
          },
          {
            badge: "Find magnification and nature",
            html: "<div class='bb-factor-box'><div>Lens magnification: <b>m = +v / u</b> = 30 / (−60) = <b>−0.5</b></div><div style='margin-top:6px;'>• Negative sign → <b>Real &amp; inverted</b><br>• |m| = 0.5 &lt; 1 → <b>Diminished</b> (half size)</div><div style='margin-top:8px;'><span class='bb-ans-pill'>m = −0.5 (Real, inverted, diminished)</span></div></div>",
            note: "For lenses, magnification is plus v over u. Thirty divided by minus sixty equals minus zero point five. Minus means real and inverted, and zero point five means half the candle's height. Sanity check: object at sixty is beyond two F equals forty, so image between twenty and forty fits perfectly.",
            speech: "For lenses, magnification is plus v over u. Thirty divided by minus sixty gives minus zero point five. The minus sign means real and inverted, and zero point five means diminished to half the size. Notice sixty centimetres is beyond two F, forty centimetres, so thirty centimetres sits cleanly between F and two F."
          },
          {
            badge: "Effect of covering half the lens",
            html: "<div class='bb-factor-box'><div>Light rays from <b>every point</b> of the candle still pass through the uncovered upper half of the lens and converge to the same image point.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Complete image forms • Brightness decreases</span></div></div><div class='bb-tip-box'><b>⚠️ Competency Trap:</b> NEVER write 'half the image disappears'! Half the lens simply lets through fewer rays, so the full image looks <b>dimmer</b>.</div>",
            note: "This is a famous board exam trap. Covering half the lens does not cut off half the candle image. Every point on the candle sends light across the entire lens surface, so the uncovered half still forms a full sharp image — only dimmer.",
            speech: "Watch out for this famous exam trap. If the lower half of the lens is covered with black paper, the full image of the candle still forms at the same position. Only its brightness decreases, because fewer light rays pass through the lens."
          }
        ] },
      { id: "sc9_q28", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q26. A dentist holds a concave mirror of focal length 10 cm at a distance of 6 cm from a tooth to inspect a cavity. (i) Write u and f with proper Cartesian signs. (ii) Calculate image distance v. (iii) Find magnification m and image nature. (iv) Why would a convex mirror NOT work for the dentist?",
        ans: "<div class='step-line'><b>(i)</b> u = <b>-6 cm</b>, f = <b>-10 cm</b>.</div><div class='step-line'><b>(ii)</b> 1/v = 1/f - 1/u = -1/10 - (-1/6) = (-3 + 5)/30 = 2/30 = 1/15 ⇒ <b>v = +15 cm</b> (behind mirror).</div><div class='step-line'><b>(iii)</b> m = -v/u = -(+15)/(-6) = <b>+2.5</b> → <b>Virtual, erect, and 2.5× magnified</b>.</div><div class='step-line'><b>(iv)</b> A convex mirror always forms a <b>diminished</b> image, making tiny cavities impossible to inspect clearly.</div><span class='ans-box'>v = +15 cm • m = +2.5 (Virtual, erect, enlarged)</span>",
        teacherNote: "Exact condition satisfied: |u| = 6 cm &lt; |f| = 10 cm ⇒ tooth lies between P and F ✓!",
        practice: { q: "If the tooth is moved to 12 cm in front of the same mirror, what type of image forms?", ans: "<b>Real, inverted, and enlarged</b> (since u is between F and C)." },
        steps: [
          {
            badge: "Record given values with signs",
            html: "<div class='bb-factor-box'><div>Concave mirror has negative focal length. Tooth is in front (left) of mirror.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>u = −6 cm &nbsp;•&nbsp; f = −10 cm</span></div></div><div class='bb-sub-ans'><b>Note:</b> |u| = 6 cm &lt; |f| = 10 cm ⇒ tooth sits between <b>P and F</b>!</div>",
            note: "Students, immediately notice the golden clue: the tooth is at six centimetres, which is less than the focal length of ten centimetres. So the tooth is between pole and focus, and we already expect a virtual, erect, magnified image behind the mirror.",
            speech: "Students, record the signs carefully: object distance u equals minus six centimetres, and focal length f equals minus ten centimetres because it is a concave mirror. Notice six centimetres is less than ten centimetres, so the tooth lies between pole and focus."
          },
          {
            badge: "Solve mirror formula for v",
            html: "<div class='bb-factor-box'><div>1/v = 1/f − 1/u = 1/(−10) − 1/(−6) = −1/10 + 1/6</div><div style='margin-top:6px;'>LCM of 10 and 6 is 30: (−3 + 5) / 30 = +2 / 30 = +1 / 15</div><div style='margin-top:8px;'><span class='bb-ans-pill'>v = +15 cm</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Virtual image forms 15 cm behind the mirror.</div>",
            note: "Let us substitute into the mirror formula carefully. Minus one over ten plus one over six, with common denominator thirty, gives minus three plus five over thirty, which is positive two over thirty, or positive one over fifteen. Therefore v equals plus fifteen centimetres — behind the mirror!",
            speech: "Substitute into the mirror formula: one over v equals minus one over ten plus one over six. Taking least common multiple thirty gives minus three plus five over thirty, which equals positive two over thirty, or one over fifteen. So v equals plus fifteen centimetres, behind the mirror."
          },
          {
            badge: "Compute magnification and nature",
            html: "<div class='bb-factor-box'><div>m = −v / u = −(+15) / (−6) = 15 / 6 = <b>+2.5</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Virtual, erect &amp; 2.5× magnified</span></div></div>",
            note: "Minus fifteen divided by minus six gives plus two point five. Plus confirms virtual and erect, so the dentist sees an upright tooth cavity two and a half times larger.",
            speech: "Magnification equals minus v over u, so minus fifteen divided by minus six equals positive two point five. That means the dentist sees a virtual, erect image that is two and a half times larger than the actual tooth."
          },
          {
            badge: "Why convex mirror is unsuitable",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Concave mirror (inside F):</b> Erect &amp; <b>magnified</b> → reveals tiny cavities clearly.</div><div class='bb-detail-line'><b>Convex mirror:</b> Erect &amp; <b>diminished</b> → makes small tooth details look even smaller!</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Keep this distinction sharp: <b>Rear-view</b> = convex (wide view, diminished); <b>Dentist/Shaving</b> = concave (close-up, magnified).</div>",
            note: "A convex mirror gives an erect image too, but it is always diminished. A dentist needs magnification to inspect tiny decay, so only a concave mirror works.",
            speech: "Finally, why can a dentist not use a convex mirror? Because a convex mirror always forms a diminished image, which would shrink tiny cavities and make them harder to inspect. So rear-view mirrors are convex, while dentist and shaving mirrors are concave."
          }
        ] },

      { id: "sc9_q15", part: "PART E – 5 MARK NUMERICALS", marks: 5, type: "5 Marks (Numerical)", level: "both",
        q: "Q27. A 2 cm tall object is placed perpendicular to the principal axis of a convex lens of focal length 10 cm at a distance of 15 cm. Find position, nature, magnification, and size of the image.",
        ans: "<div class='step-line'>Given: h = +2 cm, f = +10 cm, u = -15 cm.</div><div class='step-line'>Lens formula: 1/v - 1/u = 1/f ⇒ 1/v = 1/10 + 1/(-15) = (3 - 2)/30 = 1/30 ⇒ <b>v = +30 cm</b>.</div><div class='step-line'>Magnification: m = v / u = 30 / (-15) = <b>-2</b>.</div><div class='step-line'>Image height: h′ = m × h = -2 × 2 = <b>-4 cm</b>.</div><div class='step-line'>Nature: <b>Real, inverted, and enlarged (4 cm)</b>, 30 cm on the opposite side of the lens.</div><span class='ans-box'>v = +30 cm • m = -2 • h′ = -4 cm</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 540 245' width='540' height='245' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Convex lens ray diagram with object between F1 and 2F1'><defs><marker id='ch9l-r' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#dc2626'/></marker><marker id='ch9l-b' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#2563eb'/></marker><marker id='ch9l-o' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#0f172a'/></marker></defs><rect x='0' y='0' width='540' height='245' fill='#f8fafc' rx='8'/><line x1='15' y1='115' x2='520' y2='115' stroke='#334155' stroke-width='1.5' stroke-dasharray='5 4'/><path d='M 195 36 Q 214 115 195 194 Q 176 115 195 36 Z' fill='#dbeafe' fill-opacity='0.55' stroke='#1e293b' stroke-width='2.2'/><line x1='195' y1='32' x2='195' y2='198' stroke='#64748b' stroke-width='1' stroke-dasharray='3 3'/><circle cx='35' cy='115' r='3.5' fill='#0f172a'/><circle cx='115' cy='115' r='3.5' fill='#0f172a'/><circle cx='195' cy='115' r='3.5' fill='#0f172a'/><circle cx='275' cy='115' r='3.5' fill='#0f172a'/><circle cx='355' cy='115' r='3.5' fill='#0f172a'/><line x1='75' y1='115' x2='75' y2='86' stroke='#0f172a' stroke-width='2.6' marker-end='url(#ch9l-o)'/><line x1='435' y1='115' x2='435' y2='176' stroke='#059669' stroke-width='2.6' marker-end='url(#ch9l-o)'/><line x1='75' y1='83' x2='142' y2='83' stroke='#dc2626' stroke-width='1.9' marker-end='url(#ch9l-r)'/><line x1='139' y1='83' x2='195' y2='83' stroke='#dc2626' stroke-width='1.9'/><line x1='195' y1='83' x2='318' y2='132' stroke='#dc2626' stroke-width='1.9' marker-end='url(#ch9l-r)'/><line x1='315' y1='131' x2='455' y2='187' stroke='#dc2626' stroke-width='1.9'/><line x1='75' y1='83' x2='155' y2='104' stroke='#2563eb' stroke-width='1.9' marker-end='url(#ch9l-b)'/><line x1='152' y1='103' x2='322' y2='149' stroke='#2563eb' stroke-width='1.9' marker-end='url(#ch9l-b)'/><line x1='319' y1='148' x2='465' y2='187' stroke='#2563eb' stroke-width='1.9'/><text x='24' y='133' font-size='11.5' font-weight='800' fill='#0f172a'>2F₁</text><text x='108' y='133' font-size='11.5' font-weight='800' fill='#0f172a'>F₁</text><text x='184' y='133' font-size='11.5' font-weight='800' fill='#0f172a'>O</text><text x='268' y='133' font-size='11.5' font-weight='800' fill='#0f172a'>F₂</text><text x='345' y='133' font-size='11.5' font-weight='800' fill='#0f172a'>2F₂</text><text x='69' y='74' font-size='12' font-weight='700' fill='#0f172a'>A</text><text x='69' y='133' font-size='12' font-weight='700' fill='#0f172a'>B</text><text x='43' y='100' font-size='10.5' font-weight='700' fill='#0f172a'>2 cm</text><text x='442' y='182' font-size='12' font-weight='700' fill='#059669'>A′</text><text x='429' y='106' font-size='12' font-weight='700' fill='#059669'>B′</text><text x='442' y='152' font-size='10.5' font-weight='700' fill='#059669'>4 cm</text><text x='415' y='204' font-size='10.5' font-weight='700' fill='#059669'>Real, inverted, enlarged</text><text x='270' y='24' text-anchor='middle' font-size='11.5' font-weight='800' fill='#1e293b'>Convex Lens (f = +10 cm): Object at 15 cm (between F₁ and 2F₁) → v = +30 cm</text><text x='163' y='215' font-size='10.5' font-weight='700' fill='#1e3a8a'>Convex lens</text><text x='190' y='232' font-size='10' fill='#475569'>(1 horizontal grid unit = 8 px per cm; scaled vertically for clarity)</text></svg><div class='diagram-cap'>Ray 1 (red): parallel to axis → refracts through F₂. Ray 2 (blue): passes straight through O. Both rays meet beyond 2F₂ at v = +30 cm (m = −2, h′ = −4 cm).</div></div>",
        teacherNote: "Check: u = -15 is between F (10) and 2F (20) → image beyond 2F (30 > 20) ✓!",
        practice: { q: "Find the power of this convex lens.", ans: "P = 100 / 10 = <b>+10 D</b>." },
        steps: [
          {
            badge: "List given data with signs",
            html: "<div class='bb-factor-box'><div>• Object height: <b>h = +2 cm</b> (upright)<br>• Focal length (convex lens): <b>f = +10 cm</b><br>• Object distance: <b>u = −15 cm</b></div></div>",
            note: "Students, start every five-mark optics numerical by listing given values with exact Cartesian signs. Object height is plus two centimetres, focal length of a convex lens is positive ten centimetres, and object distance is always negative fifteen centimetres.",
            speech: "Students, start every five-mark optics numerical by writing given data with Cartesian signs. Object height h equals plus two centimetres, focal length f of the convex lens equals plus ten centimetres, and object distance u equals minus fifteen centimetres."
          },
          {
            badge: "Apply the lens formula",
            html: "<div class='bb-factor-box'><div>1/v − 1/u = 1/f ⇒ <b>1/v = 1/f + 1/u</b></div><div style='margin-top:6px;'>1/v = 1/10 + 1/(−15) = (3 − 2) / 30 = +1 / 30</div><div style='margin-top:8px;'><span class='bb-ans-pill'>v = +30 cm</span></div></div><div class='bb-sub-ans'>Image forms 30 cm on the opposite (right) side of the lens.</div>",
            note: "Notice carefully: in the lens formula, one over v equals one over f plus one over u. Plugging in plus ten and minus fifteen gives three minus two over thirty, which is positive one over thirty. So v equals plus thirty centimetres.",
            speech: "Rearrange the lens formula to get one over v equals one over f plus one over u. Substituting ten and minus fifteen gives three minus two over thirty, which equals positive one over thirty. Taking the reciprocal gives image distance v equals plus thirty centimetres, on the opposite side of the lens."
          },
          {
            badge: "Calculate magnification m",
            html: "<div class='bb-factor-box'><div>Lens magnification: <b>m = v / u</b> = (+30) / (−15)</div><div style='margin-top:8px;'><span class='bb-ans-pill'>m = −2</span></div></div>",
            note: "For a lens, magnification has no leading minus sign — it is simply v divided by u. Thirty divided by minus fifteen gives minus two.",
            speech: "Remember, for a lens, magnification equals v divided by u without a minus sign. Plus thirty divided by minus fifteen equals minus two."
          },
          {
            badge: "Find image height and nature",
            html: "<div class='bb-factor-box'><div>h′ = m × h = (−2) × (+2) = <b>−4 cm</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Real, inverted &amp; enlarged (4 cm tall)</span></div></div><div class='bb-tip-box'><b>✓ Sanity Check:</b> u = −15 cm is between F₁ (10 cm) and 2F₁ (20 cm), so the real image <b>must</b> lie beyond 2F₂ (30 cm &gt; 20 cm)! Matches our SVG ray diagram exactly.</div>",
            note: "Multiplying magnification minus two by object height two centimetres gives image height minus four centimetres. The minus sign means inverted and real, and four centimetres is twice as tall as the object. Check our diagram: thirty centimetres is cleanly beyond two F two.",
            speech: "Finally, image height h prime equals magnification times object height, which is minus two times two, giving minus four centimetres. Thus, the image is real, inverted, enlarged, and four centimetres tall, formed thirty centimetres beyond the lens, right beyond two F two."
          }
        ] },
      { id: "sc9_q16", part: "PART E – 5 MARK NUMERICALS", marks: 5, type: "5 Marks (Numerical)", level: "both",
        q: "Q28. An object is placed at 30 cm in front of a concave lens of focal length 15 cm. Find image distance, magnification, nature, and power of the lens.",
        ans: "<div class='step-line'>Given: u = -30 cm, f = -15 cm (concave lens).</div><div class='step-line'>Lens formula: 1/v = 1/f + 1/u = -1/15 + (-1/30) = -3/30 = -1/10 ⇒ <b>v = -10 cm</b>.</div><div class='step-line'>Magnification: m = v / u = (-10) / (-30) = <b>+1/3 ≈ +0.33</b>.</div><div class='step-line'>Nature: <b>Virtual, erect, and diminished</b> (same side as object).</div><div class='step-line'>Power: P = 100 / (-15) = <b>-6.67 D</b>.</div><span class='ans-box'>v = -10 cm • m = +0.33 • P = -6.67 D</span>",
        teacherNote: "A concave lens ALWAYS gives a virtual, erect, diminished image between O and F (10 < 15 ✓)!",
        practice: { q: "What is the sign of image distance v for a concave lens?", ans: "<b>Always negative (-)</b> (same side as object)." },
        steps: [
          {
            badge: "Record concave lens signs",
            html: "<div class='bb-factor-box'><div>Concave (diverging) lens ⇒ <b>negative focal length</b>.<br>u = <b>−30 cm</b> &nbsp;•&nbsp; f = <b>−15 cm</b></div></div>",
            note: "Students, a concave lens is a diverging lens, so its focal length is always negative — minus fifteen centimetres. The object distance is minus thirty centimetres.",
            speech: "Students, a concave lens is a diverging lens, so its focal length is negative fifteen centimetres. The object sits thirty centimetres in front, so u equals minus thirty centimetres."
          },
          {
            badge: "Solve lens formula for v",
            html: "<div class='bb-factor-box'><div>1/v = 1/f + 1/u = 1/(−15) + 1/(−30) = (−2 − 1) / 30 = −3 / 30 = −1 / 10</div><div style='margin-top:8px;'><span class='bb-ans-pill'>v = −10 cm</span></div></div><div class='bb-sub-ans'>Image forms 10 cm on the <b>same side</b> as the object (between O and F₁).</div>",
            note: "One over minus fifteen plus one over minus thirty gives minus three over thirty, which simplifies cleanly to minus one over ten. So v equals minus ten centimetres, sitting right between optical centre and focus on the object's side.",
            speech: "Apply the lens formula: one over v equals one over f plus one over u, which is minus one over fifteen minus one over thirty. That equals minus three over thirty, or minus one over ten. Hence v equals minus ten centimetres, on the same side as the object."
          },
          {
            badge: "Find magnification and nature",
            html: "<div class='bb-factor-box'><div>m = v / u = (−10) / (−30) = <b>+1/3 ≈ +0.33</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Virtual, erect &amp; diminished (1/3rd size)</span></div></div>",
            note: "Dividing minus ten by minus thirty cancels both minus signs and gives positive one-third. Positive means virtual and erect, and one-third means diminished.",
            speech: "Now find magnification: m equals v over u, so minus ten divided by minus thirty gives positive one-third, or approximately plus zero point three three. Therefore the image is virtual, erect, and diminished to one-third of the object height."
          },
          {
            badge: "Compute power in dioptres",
            html: "<div class='bb-factor-box'><div>Convert f to metres: −15 cm = −0.15 m (or use P = 100 / f<sub>cm</sub>)</div><div style='margin-top:6px;'>P = 100 / (−15) = −20 / 3 ≈ <b>−6.67 D</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>P = −6.67 D</span></div></div><div class='bb-tip-box'><b>⚠️ Exam Rule:</b> Never plug cm into 1/f! Always use <b>P = 1 / f(m)</b> or <b>P = 100 / f(cm)</b>.</div>",
            note: "Finally, calculate power using one hundred divided by focal length in centimetres: one hundred divided by minus fifteen gives minus six point six seven dioptres.",
            speech: "Finally, compute power using one hundred divided by focal length in centimetres. One hundred divided by minus fifteen equals minus six point six seven dioptres. Always remember to convert centimetres to metres or use the one hundred formula so you never lose marks."
          }
        ] },
      { id: "sc9_q29", part: "PART E – 5 MARK NUMERICALS", marks: 5, type: "5 Marks", level: "both",
        q: "Q29. An object 5 cm high is placed 20 cm in front of a convex mirror of radius of curvature 30 cm. Find: (i) focal length f, (ii) image distance v, (iii) magnification m, (iv) image size h′ and nature, and (v) prove algebraically why a convex mirror can never form a real image of a real object.",
        ans: "<div class='step-line'><b>(i)</b> f = +R / 2 = +30 / 2 = <b>+15 cm</b>.</div><div class='step-line'><b>(ii)</b> u = -20 cm ⇒ 1/v = 1/15 - (-1/20) = (4 + 3)/60 = 7/60 ⇒ <b>v = +60/7 ≈ +8.57 cm</b>.</div><div class='step-line'><b>(iii)</b> m = -v / u = -(60/7) / (-20) = <b>+3/7 ≈ +0.43</b>.</div><div class='step-line'><b>(iv)</b> h′ = m × h = (3/7) × 5 = <b>+15/7 ≈ +2.14 cm</b> → <b>Virtual, erect, and diminished</b>.</div><div class='step-line'><b>(v)</b> For a convex mirror f &gt; 0 and for a real object u &lt; 0, so 1/v = 1/f + 1/|u| is strictly <b>positive</b> → v is always <b>positive</b> (behind mirror, virtual).</div><span class='ans-box'>v = +8.57 cm • m = +0.43 • h′ = +2.14 cm</span>",
        teacherNote: "Keeping fractions (60/7 and 3/7) until the final decimal step avoids rounding errors!",
        practice: { q: "As the object moves closer to a convex mirror, where does the image move?", ans: "Moves closer to the <b>pole (P)</b> and grows slightly larger (but stays smaller than object)." },
        steps: [
          {
            badge: "Find focal length f from R",
            html: "<div class='bb-factor-box'><div>Convex mirror ⇒ <b>R = +30 cm</b>, <b>f = +R / 2</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>f = +15 cm</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Focal length f = +15 cm (positive for convex mirror).</div>",
            note: "Students, first find focal length from radius of curvature using R divided by two. For a convex mirror, both R and f are positive, so focal length is plus fifteen centimetres.",
            speech: "Students, first find focal length from radius of curvature. For a convex mirror, radius of curvature is positive thirty centimetres, so focal length equals half of thirty, which is plus fifteen centimetres."
          },
          {
            badge: "Calculate image position v",
            html: "<div class='bb-factor-box'><div>1/v = 1/f − 1/u = 1/15 − 1/(−20) = 1/15 + 1/20</div><div style='margin-top:6px;'>LCM(15, 20) = 60: (4 + 3) / 60 = 7 / 60</div><div style='margin-top:8px;'><span class='bb-ans-pill'>v = +60/7 ≈ +8.57 cm</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> 8.57 cm behind the mirror (between P and F).</div>",
            note: "Keep exact fractions! One over fifteen plus one over twenty equals seven over sixty. Flipping it gives plus sixty over seven, about plus eight point five seven centimetres behind the mirror.",
            speech: "Using the mirror formula, one over v equals one over fifteen plus one over twenty. With least common multiple sixty, that is four plus three over sixty, giving seven over sixty. Inverting gives v equals sixty over seven, approximately plus eight point five seven centimetres behind the mirror."
          },
          {
            badge: "Find magnification m and height h′",
            html: "<div class='bb-factor-box'><div>m = −v / u = −(60/7) / (−20) = <b>+3/7 ≈ +0.43</b></div><div style='margin-top:6px;'>h′ = m × h = (3/7) × 5 = <b>+15/7 ≈ +2.14 cm</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Virtual, erect &amp; diminished (2.14 cm)</span></div></div>",
            note: "Keep the fraction sixty over seven when calculating magnification — twenty divides sixty cleanly to give positive three over seven, around plus zero point four three. Multiplying by object height five centimetres gives plus fifteen over seven, or two point one four centimetres tall.",
            speech: "Keep the exact fraction when finding magnification so numbers stay neat. Minus sixty over seven divided by minus twenty equals positive three over seven, about zero point four three. Multiplying by object height five centimetres gives fifteen over seven, or two point one four centimetres tall. So the image is virtual, erect, and diminished."
          },
          {
            badge: "Algebraic proof: always virtual",
            html: "<div class='bb-factor-box'><div>• Convex mirror: <b>f &gt; 0</b> ⇒ 1/f &gt; 0<br>• Real object (in front): <b>u &lt; 0</b> ⇒ −1/u = +1/|u| &gt; 0<br>• Sum: <b>1/v = 1/f + 1/|u| &gt; 0</b> (and strictly &gt; 1/f ⇒ <b>0 &lt; v &lt; f</b>)</div><div style='margin-top:8px;'><span class='bb-ans-pill'>v is ALWAYS positive (virtual, between P &amp; F)</span></div></div>",
            note: "What a neat proof! Because one over v is the sum of two positive numbers, v is always positive and always smaller than f — proving algebraically that a convex mirror only forms virtual images between pole and focus.",
            speech: "Finally, look at that elegant algebraic proof. For a convex mirror, focal length is positive, and for a real object, object distance is negative. So one over v equals one over f plus one over the magnitude of u, which is always positive and strictly greater than one over f. Hence v is always positive and less than f — proving a convex mirror can never form a real image of a real object."
          }
        ] },
      { id: "sc9_q30", part: "PART E – 5 MARK NUMERICALS", marks: 5, type: "5 Marks", level: "both",
        q: "Q30. At what distance from a concave lens of focal length 20 cm should an object be placed so that its image forms at 15 cm from the lens? Find: (i) object distance u, (ii) magnification m, (iii) image height if object is 8 cm tall, (iv) power of the lens P, and (v) nature and one practical use of a concave lens.",
        ans: "<div class='step-line'><b>(i)</b> f = -20 cm, v = -15 cm (virtual, same side). 1/u = 1/v - 1/f = -1/15 - (-1/20) = (-4 + 3)/60 = -1/60 ⇒ <b>u = -60 cm</b>.</div><div class='step-line'><b>(ii)</b> m = v / u = (-15) / (-60) = <b>+1/4 = +0.25</b>.</div><div class='step-line'><b>(iii)</b> h′ = m × h = 0.25 × 8 = <b>+2 cm</b>.</div><div class='step-line'><b>(iv)</b> P = 100 / (-20) = <b>-5 D</b>.</div><div class='step-line'><b>(v)</b> Nature: <b>Virtual, erect, and diminished</b>. Use: Spectacles to correct <b>myopia</b> (or door peepholes).</div><span class='ans-box'>u = -60 cm • m = +0.25 • h′ = +2 cm • P = -5 D</span>",
        teacherNote: "Biggest trap here: students forget to make <b>v negative (-15 cm)</b> for a concave lens!",
        practice: { q: "Check: substitute u = -60, v = -15 into 1/v - 1/u.", ans: "-1/15 + 1/60 = (-4 + 1)/60 = -3/60 = <b>-1/20 = 1/f ✓</b>." },
        steps: [
          {
            badge: "Identify signs carefully (concave lens)",
            html: "<div class='bb-factor-box'><div>A concave lens <b>always</b> forms a virtual image on the <b>same side</b> as the object!</div><div style='margin-top:8px;'><span class='bb-ans-pill'>f = −20 cm &nbsp;•&nbsp; v = −15 cm</span></div></div>",
            note: "Students, watch out for the classic trap! The question says the image forms at fifteen centimetres, without writing a minus sign. Because it is a concave lens, the image is always virtual on the object's side — so v MUST be minus fifteen centimetres!",
            speech: "Students, watch out for the number one mistake in this question. Since a concave lens always produces a virtual image on the same side as the object, both focal length and image distance are negative: f equals minus twenty centimetres and v equals minus fifteen centimetres."
          },
          {
            badge: "Solve for object distance u",
            html: "<div class='bb-factor-box'><div>From 1/v − 1/u = 1/f ⇒ <b>1/u = 1/v − 1/f</b></div><div style='margin-top:6px;'>1/u = 1/(−15) − 1/(−20) = −1/15 + 1/20 = (−4 + 3) / 60 = −1 / 60</div><div style='margin-top:8px;'><span class='bb-ans-pill'>u = −60 cm</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Place the object <b>60 cm</b> in front of the concave lens.</div>",
            note: "Rearrange the lens formula cleanly: one over u equals one over v minus one over f. Minus one over fifteen plus one over twenty gives minus one over sixty, so u equals minus sixty centimetres. Negative u confirms our signs are right!",
            speech: "Rearranging the lens formula gives one over u equals one over v minus one over f. Substituting minus fifteen and minus twenty gives minus four plus three over sixty, which is minus one over sixty. Therefore, object distance u equals minus sixty centimetres."
          },
          {
            badge: "Magnification m and image height h′",
            html: "<div class='bb-factor-box'><div>m = v / u = (−15) / (−60) = <b>+1/4 = +0.25</b></div><div style='margin-top:6px;'>h′ = m × h = 0.25 × 8 = <b>+2 cm</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>m = +0.25 • h′ = +2 cm</span></div></div>",
            note: "Minus fifteen divided by minus sixty gives plus zero point two five — one quarter! One quarter of eight centimetres is two centimetres erect.",
            speech: "Next, magnification equals v over u, which is minus fifteen divided by minus sixty, giving positive zero point two five. Multiplying by the eight centimetre object height gives an erect image height of two centimetres."
          },
          {
            badge: "Power, nature, and practical use",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>(iv) Power:</b> P = 100 / f<sub>cm</sub> = 100 / (−20) = <b>−5 D</b></div><div class='bb-detail-line'><b>(v) Nature:</b> Virtual, erect, and diminished</div><div class='bb-detail-line'><b>Use:</b> Corrective spectacles for <b>myopia (near-sightedness)</b> and wide-angle door peepholes</div></div></div><div class='bb-tip-box'><b>✓ Quick Self-Check:</b> 1/(−15) − 1/(−60) = −3/60 = −1/20 = 1/f ✓</div>",
            note: "Finally, power equals one hundred divided by minus twenty, giving minus five dioptres. Concave lenses are used to correct myopia and in door peepholes.",
            speech: "Finally, the power of the lens is one hundred divided by minus twenty, which equals minus five dioptres. The image is virtual, erect, and diminished, and concave lenses are widely used in spectacles to correct myopia and in door peepholes."
          }
        ] }
    ],
    mcqs: [
      { q: "Mirror formula is:", options: ["1/v - 1/u = 1/f", "1/v + 1/u = 1/f", "v + u = f", "v - u = f"], ans: 1, exp: "Mirror formula uses '+', lens uses '−'." },
      { q: "SI unit of power of a lens is:", options: ["Watt", "Metre", "Dioptre", "Joule"], ans: 2, exp: "1 D = 1 m⁻¹." },
      { q: "Rear-view mirror in cars is a:", options: ["Concave mirror", "Plane mirror", "Convex mirror", "Concave lens"], ans: 2, exp: "Gives erect diminished image with wider view." },
      { q: "Speed of light in vacuum is:", options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "2 × 10⁸ m/s", "3 × 10⁵ m/s"], ans: 1, exp: "3 × 10⁸ m/s." },
      { q: "A lens of focal length -25 cm has power:", options: ["+4 D", "-4 D", "+2.5 D", "-0.4 D"], ans: 1, exp: "P = 100 / (-25) = -4 D." },
      { q: "When light enters glass from air, it bends:", options: ["Away from normal", "Towards the normal", "Goes straight", "Reflects back only"], ans: 1, exp: "Rarer to denser bends towards normal." },
      { q: "A concave mirror forms a virtual magnified image when object is:", options: ["At C", "Beyond C", "At F", "Between P and F"], ans: 3, exp: "Inside focal length gives erect magnified image." },
      { q: "Focal length of a mirror with R = 32 cm is:", options: ["64 cm", "16 cm", "8 cm", "32 cm"], ans: 1, exp: "f = R / 2 = 16 cm." },
      { q: "Magnification of a plane mirror is always:", options: ["-1", "+1", "0", "2"], ans: 1, exp: "Virtual, erect (+), same size (1)." },
      { q: "Refractive index of a medium is highest for:", options: ["Air", "Water", "Glass", "Diamond"], ans: 3, exp: "Diamond has n ≈ 2.42." },
      { q: "A magnification of -3 produced by a spherical mirror means the image is:", options: ["Virtual, erect, enlarged", "Real, inverted, 3 times enlarged", "Real, inverted, diminished", "Virtual, inverted, 3 times enlarged"], ans: 1, exp: "Negative sign = real & inverted; |m| = 3 means 3× enlarged." },
      { q: "A convex lens of f = +25 cm and a concave lens of f = -50 cm are placed in contact. The net power is:", options: ["+2 D", "-2 D", "+6 D", "-6 D"], ans: 0, exp: "P₁ = +100/25 = +4 D; P₂ = +100/(-50) = -2 D; P = +4 − 2 = +2 D." },
      { q: "The refractive index of glass is 1.5. The speed of light in glass is:", options: ["4.5 × 10⁸ m/s", "2.0 × 10⁸ m/s", "1.5 × 10⁸ m/s", "2.25 × 10⁸ m/s"], ans: 1, exp: "v = c / n = (3 × 10⁸) / 1.5 = 2.0 × 10⁸ m/s." },
      { q: "Assertion (A): A concave mirror is used by dentists to examine teeth. Reason (R): When an object is placed between the pole and focus of a concave mirror, a virtual, erect, and magnified image is formed.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 0, exp: "Inside focal length, a concave mirror magnifies teeth upright." },
      { q: "Assertion (A): A ray of light passing from air into water bends away from the normal. Reason (R): Water is optically denser than air.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 3, exp: "From rarer (air) to denser (water), light bends TOWARDS the normal, so A is false and R is true." }
    ]
  }
]);
