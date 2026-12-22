/* ============================================================================
   CBSE Class 10 Science (Code 086, NCERT 2026–27) — Ch 10: The Human Eye and the Colourful World
   ============================================================================ */
window.CBSE10_SCIENCE_CHAPTERS = (window.CBSE10_SCIENCE_CHAPTERS || []).concat([
  {
    num: 10, id: "s10_ch10", subject: "science",
    unit: "Unit III: Physics", unitMarks: 12,
    title: "The Human Eye and the Colourful World",
    summary: "Human eye parts & power of accommodation, defects of vision (myopia, hypermetropia, presbyopia) with corrective numericals, prism dispersion, rainbow, atmospheric refraction, and Tyndall scattering.",
    deletedNote: "Excluded from rationalised NCERT (NOT in Board Exam): Colour of the Sun at sunrise and sunset, 'Damage to or malfunction of any part of the visual system' box, and 'Why do we have two eyes for vision and not just one?' box. Scattering of light and why the sky appears blue remain included.",
    formulas: [
      { title: "Normal Range of Vision", expr: "Near point (D) = 25 cm  •  Far point = Infinity (∞)" },
      { title: "Myopia (Near-sightedness)", expr: "Concave lens: u = ∞, v = -far point  ⇒  P = -1 / (far pt in m)" },
      { title: "Hypermetropia (Far-sightedness)", expr: "Convex lens: u = -25 cm, v = -near point  ⇒  1/f = 1/v - 1/u" },
      { title: "Spectrum Order (Prism)", expr: "VIBGYOR — Violet bends MOST • Red bends LEAST" },
      { title: "Tyndall / Rayleigh Scattering", expr: "Shorter λ (blue) scatters strongly; longer λ (red) scatters least" }
    ],
    revisionTable: [
      { topic: "Cornea / Iris / Pupil", rule: "Cornea: most refraction • Iris: controls pupil size • Pupil: light entry" },
      { topic: "Ciliary muscles", rule: "Adjust focal length of eye lens (Power of accommodation)" },
      { topic: "Retina", rule: "Light-sensitive screen with rods (dim light) & cones (colour)" },
      { topic: "Myopia correction", rule: "Concave lens (image forms IN FRONT of retina)" },
      { topic: "Hypermetropia correction", rule: "Convex lens (image forms BEHIND retina)" },
      { topic: "Atmospheric refraction", rule: "Twinkling of stars, advanced sunrise (+2 min) & delayed sunset (+2 min)" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark", count: "8 Qs (incl. 2 Assertion–Reason ✓)" },
      { type: "PART B – 2 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART C – 3 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART D – 4 Marks (Case Study)", count: "4 Qs (Included ✓)" },
      { type: "PART E – 5 Marks (Long Answer)", count: "4 Qs (Included ✓)" }
    ],
    questions: [
      { id: "sc10_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. What is meant by power of accommodation of the human eye?",
        ans: "<div class='step-line'>The ability of the eye lens (assisted by <b>ciliary muscles</b>) to adjust its <b>focal length</b> so that both nearby and distant objects focus sharply on the retina.</div><span class='ans-box'>Eye lens adjusts focal length</span>",
        teacherNote: "Near object → muscles contract, lens thickens (f ↓). Far object → muscles relax, lens thins (f ↑).",
        practice: { q: "What is the least distance of distinct vision for a normal eye?", ans: "<b>25 cm</b>." },
        steps: [{ badge: "Definition", html: "Adjusts f using ciliary muscles to focus clearly." }] },
      { id: "sc10_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Why does the sky appear dark (black) to an astronaut in space?",
        ans: "<div class='step-line'>In space there is <b>no atmosphere</b> (no air molecules/particles) to scatter sunlight, so no scattered light reaches the astronaut's eyes.</div><span class='ans-box'>No atmosphere → no scattering</span>",
        teacherNote: "Same reason explains why daytime sky is blue on Earth!",
        practice: { q: "Why is danger signal light always red?", ans: "Red has longest wavelength → <b>scatters least</b> in fog/smoke." },
        steps: [{ badge: "Reason", html: "Vacuum has no scattering particles." }] },
      { id: "sc10_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Which colour deviates (i) the most and (ii) the least when white light passes through a glass prism?",
        ans: "<div class='step-line'><b>(i) Most deviation:</b> <b>Violet</b> (shortest wavelength, highest speed drop).<br><b>(ii) Least deviation:</b> <b>Red</b> (longest wavelength).</div><span class='ans-box'>Most: Violet • Least: Red</span>",
        teacherNote: "Order from top (least bent) to bottom (most bent): R-O-Y-G-B-I-V!",
        practice: { q: "Who first obtained the spectrum of sunlight using a glass prism?", ans: "<b>Sir Isaac Newton</b>." },
        steps: [{ badge: "Deviation", html: "Violet bends most; Red bends least." }] },
      { id: "sc10_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. What is cataract and how is it corrected?",
        ans: "<div class='step-line'>In old age, the crystalline eye lens becomes <b>milky and cloudy</b>, causing partial or complete vision loss. Corrected by <b>cataract surgery</b>.</div><span class='ans-box'>Cloudy lens • Corrected by surgery</span>",
        teacherNote: "Cataract cannot be corrected by spectacles — only surgery!",
        practice: { q: "Which defect requires bifocal lenses?", ans: "<b>Presbyopia</b>." },
        steps: [{ badge: "Cause & Fix", html: "Milky eye lens → surgery." }] },
      { id: "sc10_q17", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. State the far point and near point of a normal human eye.",
        ans: "<div class='step-line'>• <b>Far point:</b> <b>Infinity (∞)</b><br>• <b>Near point</b> (least distance of distinct vision): <b>25 cm</b>.</div><span class='ans-box'>Far point: ∞ • Near point: 25 cm</span>",
        teacherNote: "Range of vision of a normal young adult eye is 25 cm to infinity!",
        practice: { q: "What happens to the near point of an ageing person?", ans: "It gradually recedes <b>beyond 25 cm</b>." },
        steps: [{ badge: "Range", html: "25 cm (near) to ∞ (far)." }] },
      { id: "sc10_q18", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Name the part of the eye where an image is formed and state the nature of that image.",
        ans: "<div class='step-line'>The image forms on the <b>retina</b>, and it is <b>real and inverted</b> (the brain interprets it upright).</div><span class='ans-box'>Retina • Real and inverted</span>",
        teacherNote: "Retina contains light-sensitive cells called <b>rods</b> (dim light) and <b>cones</b> (colour).",
        practice: { q: "Which type of lens is the crystalline human eye lens?", ans: "<b>Convex (converging) lens</b> made of fibrous jelly-like material." },
        steps: [{ badge: "Screen & Nature", html: "Retina forms a real, inverted image." }] },
      { id: "sc10_q19", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q7. <b>Assertion (A):</b> A person with myopia can see nearby objects clearly but cannot see distant objects distinctly.<br><b>Reason (R):</b> In a myopic eye, the image of a distant object is formed in front of the retina.",
        ans: "<div class='step-line'>• <b>Assertion (A) is TRUE:</b> Myopia is near-sightedness (near clear, far blurred).</div><div class='step-line'>• <b>Reason (R) is TRUE</b> and directly explains why distant objects appear blurred — the rays converge before reaching the retina.</div><span class='ans-box'>Option (a): Both A and R are true, and R is the correct explanation of A</span>",
        teacherNote: "Remember: <b>Myopia</b> = image <i>in front of</i> retina (concave lens fixes it).",
        practice: { q: "Where does a near object's image form in a hypermetropic eye?", ans: "<b>Behind</b> the retina." },
        steps: [{ badge: "Evaluate A & R", html: "A = True; R = True (image before retina)." }, { badge: "Option", html: "<b>(a)</b> R correctly explains A." }] },
      { id: "sc10_q20", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q8. <b>Assertion (A):</b> Red colour is used for danger signals and stop lights.<br><b>Reason (R):</b> Red light has the shortest wavelength and therefore scatters the most in fog or smoke.",
        ans: "<div class='step-line'>• <b>Assertion (A) is TRUE:</b> Danger signals are red so they remain visible from far away even in fog.</div><div class='step-line'>• <b>Reason (R) is FALSE:</b> Red light has the <b>longest</b> visible wavelength and scatters the <b>least</b> (violet/blue have the shortest wavelength).</div><span class='ans-box'>Option (c): A is true, but R is false</span>",
        teacherNote: "Classic twist! Wavelength of red ≈ 700 nm (longest) vs blue/violet ≈ 400–450 nm (shortest).",
        practice: { q: "Which colour scatters the most by fine atmospheric molecules?", ans: "<b>Blue / Violet</b> (shortest wavelengths)." },
        steps: [{ badge: "Evaluate A & R", html: "A = True; R = False (red has longest λ, least scattering)." }, { badge: "Option", html: "<b>(c)</b> A is true, R is false." }] },

      { id: "sc10_q05", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q9. Why do stars twinkle, but planets do not twinkle?",
        ans: "<div class='step-line'><b>Stars</b> are very distant → act as <b>point sources</b> of light. Changing air density causes continuous <b>atmospheric refraction</b>, shifting star position &amp; brightness (twinkling).</div><div class='step-line'><b>Planets</b> are closer → act as <b>extended sources</b> (collection of many point sources); total brightness fluctuations average out to zero.</div><span class='ans-box'>Point source (stars) vs Extended source (planets)</span>",
        teacherNote: "Keywords: <b>point source</b>, <b>extended source</b>, <b>atmospheric refraction</b>, <b>averages to zero</b>!",
        practice: { q: "Do stars appear slightly higher or lower than their actual position?", ans: "Slightly <b>higher</b>." },
        steps: [{ badge: "Stars", html: "Point source + changing air refraction → twinkle." }, { badge: "Planets", html: "Extended source → variations cancel out." }] },
      { id: "sc10_q06", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q10. Why is the clear daytime sky blue?",
        ans: "<div class='step-line'>Air molecules and fine particles in Earth's atmosphere are smaller than the wavelength of visible light. They scatter <b>shorter wavelengths (blue)</b> far more strongly than longer wavelengths (red) — so blue light enters our eyes from all directions.</div><span class='ans-box'>Fine air particles scatter blue light strongly</span>",
        teacherNote: "Also know: why do clouds look white? Larger water droplets scatter ALL wavelengths equally!",
        practice: { q: "What is the Tyndall effect?", ans: "<b>Scattering of light</b> by colloidal particles making the beam path visible." },
        steps: [{ badge: "Scattering", html: "Short λ (blue) scatters most by fine molecules." }] },
      { id: "sc10_q07", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Why can we see the Sun about 2 minutes before actual sunrise and 2 minutes after actual sunset?",
        ans: "<div class='step-line'>Due to <b>atmospheric refraction</b>, sunlight bends downwards through denser lower air layers, making the Sun appear slightly above the horizon when it is actually just below. Total daylight increases by ~<b>4 minutes</b> (2 + 2).</div><span class='ans-box'>Atmospheric refraction (+4 min daylight)</span>",
        teacherNote: "Total extra daylight per day = 2 min (morning) + 2 min (evening) = <b>4 minutes</b>!",
        practice: { q: "Why does the Sun appear slightly flattened at sunrise/sunset?", ans: "Due to <b>atmospheric refraction</b>." },
        steps: [{ badge: "Reason", html: "Bending of rays raises apparent Sun position." }] },
      { id: "sc10_q08", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. What is presbyopia? How is it corrected using bifocal lenses?",
        ans: "<div class='step-line'>Age-related weakening of ciliary muscles and loss of eye lens flexibility reduces power of accommodation — difficulty seeing near (and sometimes far) objects.</div><div class='step-line'>Corrected by <b>bifocal lenses</b>: upper part = <b>concave</b> (distant vision); lower part = <b>convex</b> (near/reading vision).</div><span class='ans-box'>Bifocal: Upper concave, Lower convex</span>",
        teacherNote: "Easy picture: You look UP at the board (concave) and DOWN at your book (convex)!",
        practice: { q: "Which lens sits in the lower half of bifocal spectacles?", ans: "<b>Convex lens</b> (for reading)." },
        steps: [{ badge: "Cause", html: "Weak ciliary muscles with age." }, { badge: "Fix", html: "Upper concave (far); lower convex (near)." }] },
      { id: "sc10_q21", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Explain how the ciliary muscles adjust the eye lens when looking at (a) a nearby book and (b) a distant tree.",
        ans: "<div class='step-line'><b>(a) Nearby book:</b> Ciliary muscles <b>contract</b> → lens becomes <b>thicker</b> (more curved) → focal length <b>decreases</b> to focus near rays on retina.</div><div class='step-line'><b>(b) Distant tree:</b> Ciliary muscles <b>relax</b> → lens becomes <b>thinner</b> (less curved) → focal length <b>increases</b> to focus parallel rays on retina.</div><span class='ans-box'>Near: contract/thick/f↓ • Far: relax/thin/f↑</span>",
        teacherNote: "Don't flip contract and relax! Remember: looking at a close screen tires eyes because muscles are <b>contracted</b>.",
        practice: { q: "Can the focal length of a normal eye lens decrease below a certain limit?", ans: "<b>No</b> — that limit corresponds to the near point (<b>25 cm</b>)." },
        steps: [{ badge: "Nearby", html: "Contract → thick → f decreases." }, { badge: "Distant", html: "Relax → thin → f increases." }] },
      { id: "sc10_q22", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Why do thick clouds appear white whereas the clear daytime sky appears blue?",
        ans: "<div class='step-line'>• <b>Clear sky:</b> Very fine air molecules (smaller than light wavelength) scatter mainly <b>short-wavelength blue light</b>.</div><div class='step-line'>• <b>Thick clouds:</b> Large water droplets (larger than visible light wavelengths) scatter <b>all wavelengths equally</b>, combining to look <b>white</b>.</div><span class='ans-box'>Particle size decides scattered colour</span>",
        teacherNote: "Core NCERT rule: <b>Colour of scattered light depends on the size of scattering particles!</b>",
        practice: { q: "What happens when sunlight beams through a misty forest canopy?", ans: "The path becomes visible due to the <b>Tyndall effect</b>." },
        steps: [{ badge: "Compare Size", html: "Tiny air molecules → blue; big droplets → all colours (white)." }] },
      { id: "sc10_q23", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. A triangular glass prism splits white light into a spectrum, whereas a rectangular glass slab does not. Give the reason.",
        ans: "<div class='step-line'>In a <b>rectangular glass slab</b>, the opposite refracting faces are <b>parallel</b>, so all dispersed colours emerge parallel and recombine into white light (only lateral shift occurs).</div><div class='step-line'>In a <b>glass prism</b>, the two refracting faces are <b>inclined at an angle (∠A)</b>, so different colours bend through different angles and separate into a visible spectrum.</div><span class='ans-box'>Parallel faces (recombine) vs Inclined faces (separate)</span>",
        teacherNote: "A rectangular glass slab behaves like two identical inverted prisms joined face to face!",
        practice: { q: "What is the angle between two lateral faces of a prism called?", ans: "<b>Angle of the prism (∠A)</b>." },
        steps: [{ badge: "Slab vs Prism", html: "Parallel faces cancel dispersion; inclined faces amplify it." }] },

      { id: "sc10_q09", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q16. The far point of a myopic person is 80 cm in front of the eye. Find the nature and power of the lens required to correct the defect.",
        ans: "<div class='step-line'>Object at infinity: u = ∞; image must form at far point: v = <b>-80 cm = -0.8 m</b>.</div><div class='step-line'>1/f = 1/v - 1/u = 1/(-0.8) - 1/∞ = -1 / 0.8 ⇒ <b>f = -0.8 m = -80 cm</b>.</div><div class='step-line'>Power: P = 1 / (-0.8) = <b>-1.25 D</b> → <b>Concave (diverging) lens</b>.</div><span class='ans-box'>Concave lens • P = -1.25 D</span>",
        teacherNote: "Shortcut for myopia: P = -1 / (far point in metres) = -1 / 0.8 = -1.25 D ✓!",
        practice: { q: "Find power needed if a myopic far point is 2 m.", ans: "P = -1 / 2 = <b>-0.5 D (concave)</b>." },
        steps: [{ badge: "Given", html: "u = ∞, v = -0.8 m" }, { badge: "Power", html: "P = -1/0.8 = <b>-1.25 D (concave)</b>." }] },
      { id: "sc10_q10", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q17. The near point of a hypermetropic eye is 1 m. Calculate the power of the lens required to read a book kept at 25 cm.",
        ans: "<div class='step-line'>Given: u = -25 cm = <b>-0.25 m</b>, v = -1 m (image pushed back to eye's near point).</div><div class='step-line'>1/f = 1/v - 1/u = 1/(-1) - 1/(-0.25) = -1 + 4 = <b>+3 m⁻¹</b>.</div><div class='step-line'>Power: <b>P = +3 D</b> (f = +33.3 cm) → <b>Convex (converging) lens</b>.</div><span class='ans-box'>Convex lens • P = +3 D</span>",
        teacherNote: "Notice the signs: BOTH u (-0.25) and v (-1) are negative because the virtual image is on the same side as the book!",
        practice: { q: "Find P if near point is 50 cm (0.5 m) and u = -0.25 m.", ans: "1/f = -1/0.5 + 1/0.25 = -2 + 4 = <b>+2 D (convex)</b>." },
        steps: [{ badge: "Given", html: "u = -0.25 m, v = -1 m" }, { badge: "Power", html: "P = -1 + 4 = <b>+3 D (convex)</b>." }] },
      { id: "sc10_q11", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q18. How is a rainbow formed in the sky? State the three optical phenomena involved.",
        ans: "<div class='step-line'>After rain, tiny water droplets in the air act like miniature prisms. Sunlight undergoes three steps:</div><div class='step-line'>1. <b>Refraction and dispersion</b> (splitting into VIBGYOR) on entering the droplet.<br>2. <b>Internal reflection</b> from the back surface of the droplet.<br>3. <b>Refraction</b> again while exiting towards the observer's eye.</div><div class='step-line'>Always formed in the direction <b>opposite to the Sun</b>.</div><span class='ans-box'>Dispersion → Internal reflection → Refraction</span>",
        teacherNote: "Underline all 3 processes AND 'opposite to the Sun'!",
        practice: { q: "Where must the Sun be relative to you to see a rainbow?", ans: "<b>Behind you</b> (rainbow is opposite the Sun)." },
        steps: [{ badge: "3 Steps", html: "Refraction/dispersion → internal reflection → refraction." }] },
      { id: "sc10_q12", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q19. What is dispersion of white light? Explain Newton's double-prism recombination experiment.",
        ans: "<div class='step-line'><b>Dispersion:</b> Splitting of white light into its seven constituent colours (VIBGYOR) on passing through a glass prism.</div><div class='step-line'><b>Newton's experiment:</b> Placing an identical <b>inverted prism</b> right behind the first prism recombines the seven colours back into a single <b>white light beam</b> — proving white light is a mixture of seven colours.</div><span class='ans-box'>Dispersion + Inverted prism recombines to white</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 605 230' width='605' height='230' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Dispersion of white light through a glass prism into VIBGYOR spectrum'><defs><marker id='ch10d-w' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1e293b'/></marker></defs><rect x='0' y='0' width='605' height='230' fill='#f8fafc' rx='8'/><text x='302' y='24' text-anchor='middle' font-size='12.5' font-weight='800' fill='#1e293b'>Dispersion of White Light Through a Glass Prism</text><polygon points='235,42 150,185 320,185' fill='#e0f2fe' fill-opacity='0.65' stroke='#0f172a' stroke-width='2.4' stroke-linejoin='round'/><line x1='24' y1='132' x2='116' y2='124' stroke='#1e293b' stroke-width='3' marker-end='url(#ch10d-w)'/><line x1='112' y1='125' x2='190' y2='118' stroke='#1e293b' stroke-width='3'/><line x1='190' y1='118' x2='283' y2='123' stroke='#dc2626' stroke-width='2'/><line x1='190' y1='118' x2='286' y2='128' stroke='#f97316' stroke-width='2'/><line x1='190' y1='118' x2='289' y2='133' stroke='#eab308' stroke-width='2'/><line x1='190' y1='118' x2='292' y2='138' stroke='#16a34a' stroke-width='2'/><line x1='190' y1='118' x2='295' y2='143' stroke='#2563eb' stroke-width='2'/><line x1='190' y1='118' x2='298' y2='148' stroke='#4f46e5' stroke-width='2'/><line x1='190' y1='118' x2='301' y2='153' stroke='#7c3aed' stroke-width='2'/><line x1='283' y1='123' x2='455' y2='122' stroke='#dc2626' stroke-width='2.3'/><line x1='286' y1='128' x2='455' y2='136' stroke='#f97316' stroke-width='2.3'/><line x1='289' y1='133' x2='455' y2='150' stroke='#eab308' stroke-width='2.3'/><line x1='292' y1='138' x2='455' y2='164' stroke='#16a34a' stroke-width='2.3'/><line x1='295' y1='143' x2='455' y2='178' stroke='#2563eb' stroke-width='2.3'/><line x1='298' y1='148' x2='455' y2='192' stroke='#4f46e5' stroke-width='2.3'/><line x1='301' y1='153' x2='455' y2='206' stroke='#7c3aed' stroke-width='2.3'/><line x1='190' y1='118' x2='380' y2='102' stroke='#64748b' stroke-width='1.1' stroke-dasharray='4 4'/><rect x='455' y='112' width='10' height='104' rx='2' fill='#e2e8f0' stroke='#0f172a' stroke-width='1.6'/><text x='36' y='115' font-size='11.5' font-weight='800' fill='#0f172a'>White light</text><text x='229' y='37' font-size='11' font-weight='700' fill='#0f172a'>A</text><text x='136' y='194' font-size='11' font-weight='700' fill='#0f172a'>B</text><text x='324' y='194' font-size='11' font-weight='700' fill='#0f172a'>C</text><text x='204' y='176' font-size='10.5' font-weight='700' fill='#1e3a8a'>Glass prism</text><text x='472' y='126' font-size='10.5' font-weight='800' fill='#dc2626'>R (Red — least bent)</text><text x='472' y='140' font-size='10' font-weight='700' fill='#ea580c'>O (Orange)</text><text x='472' y='154' font-size='10' font-weight='700' fill='#ca8a04'>Y (Yellow)</text><text x='472' y='168' font-size='10' font-weight='700' fill='#15803d'>G (Green)</text><text x='472' y='182' font-size='10' font-weight='700' fill='#1d4ed8'>B (Blue)</text><text x='472' y='196' font-size='10' font-weight='700' fill='#4338ca'>I (Indigo)</text><text x='472' y='210' font-size='10.5' font-weight='800' fill='#6d28d9'>V (Violet — most bent)</text><text x='442' y='105' font-size='10.5' font-weight='700' fill='#334155'>Screen</text></svg><div class='diagram-cap'>White light splits into the VIBGYOR spectrum inside the prism. Red bends least (longest wavelength); Violet bends most (shortest wavelength).</div></div>",
        teacherNote: "The second prism MUST be placed <b>inverted</b> relative to the first!",
        practice: { q: "What is the band of 7 colours called?", ans: "<b>Spectrum</b>." },
        steps: [{ badge: "Recombine", html: "Upright prism splits; inverted prism rejoins to white." }] },
      { id: "sc10_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q20. A myopic person cannot see distinctly objects placed beyond 1.2 m from the eye. Calculate the focal length, power, and type of lens required to restore proper distant vision.",
        ans: "<div class='step-line'>Given: u = ∞, v = <b>-1.2 m</b> (far point).</div><div class='step-line'>1/f = 1/v - 1/u = 1/(-1.2) - 1/∞ = -1/1.2 ⇒ <b>f = -1.2 m (-120 cm)</b>.</div><div class='step-line'>Power: P = 1 / (-1.2) = -5/6 ≈ <b>-0.83 D</b> → <b>Concave (diverging) lens</b>.</div><span class='ans-box'>Concave lens • f = -1.2 m • P = -0.83 D</span>",
        teacherNote: "Shortcut check: for myopia, P = −1 / (far point in metres) = −1 / 1.2 = −0.83 D ✓!",
        practice: { q: "If a myopic far point is 50 cm, what lens power is needed?", ans: "P = -1 / 0.5 = <b>-2 D (concave)</b>." },
        steps: [{ badge: "Given", html: "u = ∞, v = -1.2 m ⇒ f = -1.2 m." }, { badge: "Power", html: "P = 1/(-1.2) = <b>-0.83 D (concave)</b>." }] },
      { id: "sc10_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. The near point of a hypermetropic person is 75 cm. Calculate the focal length and power of the lens required to read a book kept at 25 cm.",
        ans: "<div class='step-line'>Given: u = <b>-25 cm</b>, v = <b>-75 cm</b> (virtual image formed at eye's near point).</div><div class='step-line'>1/f = 1/v - 1/u = 1/(-75) - 1/(-25) = (-1 + 3) / 75 = +2 / 75 ⇒ <b>f = +37.5 cm (+0.375 m)</b>.</div><div class='step-line'>Power: P = 100 / 37.5 = 8/3 ≈ <b>+2.67 D</b> → <b>Convex (converging) lens</b>.</div><span class='ans-box'>Convex lens • f = +37.5 cm • P = +2.67 D</span>",
        teacherNote: "Quick check: 1/0.375 = 2.666… ≈ +2.67 D ✓! Always positive power for hypermetropia.",
        practice: { q: "Why is v taken as -75 cm (negative)?", ans: "Because the corrective lens forms an <b>erect virtual image</b> at 75 cm on the same side as the book." },
        steps: [{ badge: "Lens Formula", html: "1/f = -1/75 + 1/25 = 2/75 ⇒ f = +37.5 cm." }, { badge: "Power", html: "P = 100/37.5 = <b>+2.67 D</b>." }] },
      { id: "sc10_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. What causes dispersion of white light inside a glass prism? Explain why violet bends the most and red bends the least.",
        ans: "<div class='step-line'>In vacuum, all seven colours travel at the same speed (3 × 10⁸ m/s). Inside glass, different colours travel at <b>different speeds</b> because glass has slightly different refractive indices for different wavelengths.</div><div class='step-line'>• <b>Violet</b> has the shortest wavelength → travels <b>slowest</b> in glass → highest refractive index → deviates <b>most</b>.<br>• <b>Red</b> has the longest wavelength → travels <b>fastest</b> in glass → lowest refractive index → deviates <b>least</b>.</div><span class='ans-box'>Different speeds of colours in glass</span>",
        teacherNote: "Always mention: same speed in <b>vacuum</b>, different speeds in <b>glass</b>!",
        practice: { q: "Which colour lies in the middle of the seven-colour spectrum?", ans: "<b>Green</b> (VIB<b>G</b>YOR)." },
        steps: [{ badge: "Cause", html: "Different wavelengths travel at different speeds in glass." }, { badge: "Order", html: "Violet slowest (most bend); Red fastest (least bend)." }] },

      { id: "sc10_q13", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q23. A student sitting on the back bench cannot read the blackboard clearly, though she reads her textbook easily. (i) Identify the defect. (ii) Give two causes. (iii) Where does the image form? (iv) Suggest the corrective lens.",
        ans: "<div class='step-line'><b>(i) Defect:</b> <b>Myopia (near-sightedness)</b>.</div><div class='step-line'><b>(ii) Causes:</b> (1) <b>Excessive curvature</b> of the eye lens; (2) <b>Elongation</b> of the eyeball.</div><div class='step-line'><b>(iii) Image position:</b> <b>In front of</b> the retina.</div><div class='step-line'><b>(iv) Correction:</b> Suitable <b>concave (diverging) lens</b>.</div><span class='ans-box'>Myopia → In front of retina → Concave lens</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 560 220' width='560' height='220' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Myopia defect and correction using a concave lens'><defs><marker id='ch10m-r' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#dc2626'/></marker><marker id='ch10m-g' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#059669'/></marker></defs><rect x='0' y='0' width='560' height='220' fill='#f8fafc' rx='8'/><rect x='12' y='12' width='258' height='196' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><rect x='290' y='12' width='258' height='196' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='56' y='34' font-size='12' font-weight='800' fill='#b91c1c'>(a) Myopic Eye (Uncorrected)</text><ellipse cx='178' cy='116' rx='66' ry='48' fill='#fef2f2' stroke='#0f172a' stroke-width='2.2'/><ellipse cx='134' cy='116' rx='8' ry='23' fill='#bfdbfe' stroke='#1e3a8a' stroke-width='1.6'/><line x1='24' y1='99' x2='78' y2='99' stroke='#dc2626' stroke-width='1.8' marker-end='url(#ch10m-r)'/><line x1='74' y1='99' x2='134' y2='99' stroke='#dc2626' stroke-width='1.8'/><line x1='24' y1='133' x2='78' y2='133' stroke='#dc2626' stroke-width='1.8' marker-end='url(#ch10m-r)'/><line x1='74' y1='133' x2='134' y2='133' stroke='#dc2626' stroke-width='1.8'/><line x1='134' y1='99' x2='206' y2='116' stroke='#dc2626' stroke-width='1.8'/><line x1='134' y1='133' x2='206' y2='116' stroke='#dc2626' stroke-width='1.8'/><line x1='206' y1='116' x2='242' y2='124' stroke='#dc2626' stroke-width='1.4' stroke-dasharray='3 3'/><line x1='206' y1='116' x2='242' y2='108' stroke='#dc2626' stroke-width='1.4' stroke-dasharray='3 3'/><circle cx='206' cy='116' r='3.5' fill='#dc2626'/><text x='22' y='88' font-size='9.5' font-weight='700' fill='#334155'>Parallel rays</text><text x='22' y='150' font-size='9.5' font-weight='700' fill='#334155'>from ∞</text><text x='158' y='182' font-size='10.5' font-weight='700' fill='#b91c1c'>Image in front of retina</text><text x='192' y='108' font-size='9.5' font-weight='700' fill='#dc2626'>O</text><text x='228' y='147' font-size='9.5' font-weight='700' fill='#0f172a'>Retina</text><text x='324' y='34' font-size='12' font-weight='800' fill='#047857'>(b) Corrected with Concave Lens</text><ellipse cx='462' cy='116' rx='66' ry='48' fill='#ecfdf5' stroke='#0f172a' stroke-width='2.2'/><ellipse cx='418' cy='116' rx='8' ry='23' fill='#bfdbfe' stroke='#1e3a8a' stroke-width='1.6'/><path d='M 340 82 Q 345 116 340 150 L 354 150 Q 349 116 354 82 Z' fill='#dbeafe' stroke='#0f172a' stroke-width='1.8'/><line x1='298' y1='103' x2='326' y2='103' stroke='#059669' stroke-width='1.8' marker-end='url(#ch10m-g)'/><line x1='322' y1='103' x2='347' y2='103' stroke='#059669' stroke-width='1.8'/><line x1='298' y1='129' x2='326' y2='129' stroke='#059669' stroke-width='1.8' marker-end='url(#ch10m-g)'/><line x1='322' y1='129' x2='347' y2='129' stroke='#059669' stroke-width='1.8'/><line x1='347' y1='103' x2='418' y2='95' stroke='#059669' stroke-width='1.8'/><line x1='347' y1='129' x2='418' y2='137' stroke='#059669' stroke-width='1.8'/><line x1='418' y1='95' x2='528' y2='116' stroke='#059669' stroke-width='1.8'/><line x1='418' y1='137' x2='528' y2='116' stroke='#059669' stroke-width='1.8'/><circle cx='528' cy='116' r='3.8' fill='#059669'/><text x='318' y='168' font-size='10' font-weight='700' fill='#1e3a8a'>Concave lens</text><text x='436' y='182' font-size='10.5' font-weight='700' fill='#047857'>Sharp image ON retina</text><text x='492' y='105' font-size='9.5' font-weight='700' fill='#0f172a'>Retina</text></svg><div class='diagram-cap'>(a) Myopia: distant parallel rays converge in front of the retina. (b) A concave (diverging) lens spreads rays slightly so the eye lens focuses them sharply onto the retina.</div></div>",
        teacherNote: "Exact opposite for Hypermetropia: short eyeball, low curvature, image behind retina, convex lens!",
        practice: { q: "What is the defect if someone cannot read a nearby book clearly?", ans: "<b>Hypermetropia</b> (corrected by convex lens)." },
        steps: [
          {
            badge: "Identify the defect",
            html: "<div class='bb-factor-box'><div><b>Symptom:</b> Near textbook is clear, distant blackboard is blurred.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Myopia (Near-sightedness)</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> The student suffers from myopia.</div>",
            note: "Students, watch the wording carefully: near-sightedness means she can see NEAR objects clearly, not far objects. Since she sees her textbook clearly but cannot read the blackboard, she has myopia.",
            speech: "Students, do not get confused by the name near-sightedness. It means near objects are seen clearly while distant objects are blurred. Since the student reads her textbook easily but cannot read the blackboard clearly, the defect is myopia."
          },
          {
            badge: "Two causes of myopia",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Cause 1:</b> <b>Excessive curvature</b> of the eye lens (focal length becomes too short)</div><div class='bb-detail-line'><b>Cause 2:</b> <b>Elongation</b> of the eyeball (retina lies too far behind the lens)</div></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Excessive curvature of eye lens and elongation of eyeball.</div>",
            note: "Both causes do the exact same thing: rays bend too early and meet before reaching the retina. Write both causes clearly to earn full marks.",
            speech: "There are two classic causes of myopia. First, excessive curvature of the eye lens, which makes its focal length too short. Second, elongation of the eyeball, which pushes the retina too far back."
          },
          {
            badge: "Image position in uncorrected eye",
            html: "<div class='bb-factor-box'><div>Parallel rays from the distant blackboard converge <b>before</b> reaching the light-sensitive retina.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>In front of the retina</span></div></div><div class='bb-sub-ans'><b>Answer (iii):</b> Image forms in front of the retina (refer to diagram a).</div>",
            note: "Look at diagram part a: the red rays cross in front of the retina, leaving a blurred spot on the retina itself.",
            speech: "Because the eye converges light too strongly or is too long, the image of a distant object forms in front of the retina, causing blurred vision."
          },
          {
            badge: "Corrective lens and power sign",
            html: "<div class='bb-factor-box'><div>A <b>concave (diverging) lens</b> slightly diverges incoming parallel rays so the eye lens brings them back onto the retina.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Concave lens (Negative power, −D)</span></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Opposite defect <b>Hypermetropia</b> → eyeball too short / focal length too long → image <b>behind</b> retina → <b>Convex lens (+D)</b>.</div>",
            note: "Look at diagram part b: the concave lens spreads the rays just enough so that the eye lens focuses them sharply onto the retina. Remember negative power spectacles always mean myopia.",
            speech: "To correct myopia, we place a concave, or diverging, lens of suitable negative power in front of the eye. It gently spreads the rays outward so the eye lens brings the sharp image right back onto the retina. Answer four: concave lens."
          }
        ] },
      { id: "sc10_q14", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q24. State the exact functions of: (i) Cornea, (ii) Iris, (iii) Pupil, (iv) Ciliary muscles.",
        ans: "<div class='step-line'><b>(i) Cornea:</b> Transparent front bulge; performs <b>most of the refraction</b> of entering light.<br><b>(ii) Iris:</b> Dark muscular diaphragm; controls the <b>size of the pupil</b>.<br><b>(iii) Pupil:</b> Opening that regulates the <b>amount of light</b> entering the eye.<br><b>(iv) Ciliary muscles:</b> Change curvature/focal length of eye lens (accommodation).</div><span class='ans-box'>Cornea • Iris • Pupil • Ciliary muscles</span>",
        teacherNote: "Frequent confusion: <b>Iris</b> controls pupil size; <b>Pupil</b> controls light amount!",
        practice: { q: "Which nerve carries electrical signals from retina to brain?", ans: "<b>Optic nerve</b>." },
        steps: [
          {
            badge: "Cornea — main refraction",
            html: "<div class='bb-factor-box'><div>Thin transparent outer bulge at the front of the eyeball.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Performs most of the refraction of light</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Most refraction happens at the outer surface of the cornea.</div>",
            note: "Students, surprise fact for many: the crystalline eye lens only does fine focusing! Most of the bending of light actually happens right at the outer surface of the cornea.",
            speech: "Students, remember this important fact: the cornea is the transparent bulge at the front of the eye, and most of the refraction of light entering the eye occurs at the outer surface of the cornea."
          },
          {
            badge: "Iris and Pupil — light control team",
            html: "<table class='bb-table'><thead><tr><th>Part</th><th>Structure</th><th>Exact Function</th></tr></thead><tbody><tr><td><b>(ii) Iris</b></td><td>Dark muscular diaphragm behind cornea</td><td>Controls the <b>size of the pupil</b></td></tr><tr><td><b>(iii) Pupil</b></td><td>Adjustable central opening</td><td>Regulates the <b>amount of light</b> entering the eye</td></tr></tbody></table>",
            note: "Examiners love testing whether you mix up iris and pupil! Think of iris as the muscular curtain and pupil as the window gap. Iris adjusts the window size; pupil lets in the right amount of light.",
            speech: "Be careful never to swap iris and pupil. The iris is the dark muscular diaphragm behind the cornea that controls the size of the pupil. The pupil is the opening that regulates and controls the amount of light entering the eye."
          },
          {
            badge: "Ciliary muscles — accommodation",
            html: "<div class='bb-factor-box'><div>Muscles holding the crystalline eye lens in position. They modify its <b>curvature and focal length</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Power of accommodation</span></div></div><div class='bb-sub-ans'><b>Answer (iv):</b> Adjust focal length of eye lens so near and far objects focus on retina.</div>",
            note: "Ciliary muscles change the shape of the lens so you can shift your eyes quickly from your desk to the blackboard.",
            speech: "Fourth, the ciliary muscles modify the curvature and focal length of the crystalline eye lens. This enables the power of accommodation so both nearby and distant objects focus sharply on the retina."
          },
          {
            badge: "Quick CBSE summary check",
            html: "<div class='bb-tip-box'><b>⚠️ One-Line Recap:</b> <b>Cornea</b> bends light • <b>Iris</b> sets pupil size • <b>Pupil</b> admits light amount • <b>Ciliary muscles</b> adjust focal length • <b>Optic nerve</b> sends signals to brain.</div>",
            note: "Review all four keywords together so you write exact textbook phrasing in the exam.",
            speech: "Quick recap: cornea performs most refraction, iris controls pupil size, pupil regulates light amount, and ciliary muscles adjust the focal length of the eye lens."
          }
        ] },
      { id: "sc10_q27", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q25. A science teacher passes a narrow beam of white light through a triangular glass prism ABC and obtains a band of seven colours on a white screen. (i) Name the phenomenon and the band of seven colours. (ii) Which colour bends the least and which bends the most? (iii) How can the teacher recombine these colours back into white light using a second identical prism? (iv) Name one natural phenomenon caused by dispersion in water droplets.",
        ans: "<div class='step-line'><b>(i)</b> Phenomenon: <b>Dispersion of white light</b>; Band: <b>Spectrum (VIBGYOR)</b>.</div><div class='step-line'><b>(ii)</b> Least bent: <b>Red</b>; Most bent: <b>Violet</b>.</div><div class='step-line'><b>(iii)</b> Place a second identical glass prism in an <b>inverted (upside-down) position</b> directly behind the first prism so the colours recombine into a white light beam.</div><div class='step-line'><b>(iv)</b> Formation of a <b>rainbow</b> in the sky after rain.</div><span class='ans-box'>Dispersion • VIBGYOR • Inverted prism • Rainbow</span>",
        teacherNote: "Keyword in part (iii): the second prism MUST be <b>inverted</b> with respect to the first prism!",
        practice: { q: "In VIBGYOR from top to bottom on the screen, which colour appears on top?", ans: "<b>Red</b> (bends the least)." },
        steps: [
          {
            badge: "Name phenomenon and colour band",
            html: "<div class='bb-factor-box'><div>Splitting of white light into seven colours (Violet, Indigo, Blue, Green, Yellow, Orange, Red) is called:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Dispersion &nbsp;•&nbsp; Spectrum (VIBGYOR)</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Phenomenon = Dispersion; seven-colour band = Spectrum.</div>",
            note: "Students, write both exact terms cleanly: the splitting process is called dispersion, and the band of seven colours formed on the screen is called a spectrum.",
            speech: "Students, write both exact textbook terms. The splitting of white light into its component colours is called dispersion, and the band of seven colours obtained on the screen is called the spectrum, remembered as V I B G Y O R."
          },
          {
            badge: "Least and most deviated colours",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Red (top):</b> Longest wavelength → highest speed in glass → <b>bends least</b></div><div class='bb-detail-line'><b>Violet (bottom):</b> Shortest wavelength → lowest speed in glass → <b>bends most</b></div></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Least bent = Red; Most bent = Violet.</div>",
            note: "Red sits at the top of the screen because it bends the least. Violet sits at the bottom because it bends the most through glass.",
            speech: "Red light has the longest visible wavelength, travels fastest inside glass, and therefore bends the least. Violet light has the shortest wavelength, travels slowest inside glass, and therefore bends the most."
          },
          {
            badge: "Newton's inverted prism recombination",
            html: "<div class='bb-factor-box'><div>Place an <b>identical second prism inverted</b> (upside down) with respect to the first prism. Its opposite bending rejoins all seven rays into a single beam of <b>white light</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Inverted second prism → White light</span></div></div>",
            note: "This famous experiment by Sir Isaac Newton proved that a prism does not create colours — it simply separates the seven colours already present in sunlight!",
            speech: "To get white light back, place a second identical glass prism in an inverted, upside-down position behind the first prism. The second prism bends the colours in the opposite direction and recombines them into a single beam of white light."
          },
          {
            badge: "Natural example: Rainbow",
            html: "<div class='bb-factor-box'><div>Tiny water droplets after a rain shower act as miniature prisms: <b>Refraction &amp; dispersion → Internal reflection → Refraction</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Rainbow (always opposite the Sun)</span></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> A rainbow only appears when your <b>back faces the Sun</b>!</div>",
            note: "Every raindrop acts like a tiny glass prism, giving us nature's own spectrum — the rainbow.",
            speech: "A natural phenomenon caused by dispersion of sunlight in water droplets is the rainbow. Remember, a rainbow is always formed in the direction opposite to the Sun."
          }
        ] },
      { id: "sc10_q28", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q26. A 55-year-old teacher wears bifocal spectacles with power -1.5 D in the upper portion and +2.5 D in the lower portion. (i) Identify her defect of vision. (ii) Name the type of lens in the upper and lower portions. (iii) Calculate the focal length of the upper lens (her far point). (iv) Why does she require a positive-power lens for reading?",
        ans: "<div class='step-line'><b>(i)</b> Defect: <b>Presbyopia</b> (combined myopia and hypermetropia with age).</div><div class='step-line'><b>(ii)</b> Upper portion: <b>Concave lens</b> (distant vision). Lower portion: <b>Convex lens</b> (near/reading vision).</div><div class='step-line'><b>(iii)</b> f = 1 / P = 1 / (-1.5) = <b>-0.667 m = -66.7 cm</b> (far point ≈ <b>66.7 cm</b>).</div><div class='step-line'><b>(iv)</b> Weakening of ciliary muscles and reduced lens flexibility weaken accommodation, so a <b>convex lens</b> provides extra convergence to focus nearby text onto the retina.</div><span class='ans-box'>Presbyopia • Upper concave (−66.7 cm) • Lower convex</span>",
        teacherNote: "Quick daily-life check: look UP at the road/board (concave, −D); look DOWN at a book (convex, +D)!",
        practice: { q: "Calculate the focal length of the lower (+2.5 D) lens.", ans: "f = 1 / 2.5 = <b>+0.4 m = +40 cm</b> (convex lens)." },
        steps: [
          {
            badge: "Identify the defect from bifocal sign clue",
            html: "<div class='bb-factor-box'><div>She needs <b>both</b> negative power (for distant vision) and positive power (for reading) at age 55.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Presbyopia</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Presbyopia (age-related loss of accommodation).</div>",
            note: "Students, whenever a question mentions both minus and plus powers together in bifocal spectacles for an older person, the defect is immediately presbyopia.",
            speech: "Students, because this teacher needs both negative power and positive power in bifocal spectacles, her defect of vision is presbyopia — the age-related reduction in power of accommodation."
          },
          {
            badge: "Upper vs lower lens type",
            html: "<table class='bb-table'><thead><tr><th>Bifocal Part</th><th>Power</th><th>Lens Type</th><th>Purpose</th></tr></thead><tbody><tr><td><b>Upper</b></td><td>−1.5 D</td><td><b>Concave</b></td><td>Distant vision (looking up)</td></tr><tr><td><b>Lower</b></td><td>+2.5 D</td><td><b>Convex</b></td><td>Reading (looking down)</td></tr></tbody></table>",
            note: "Remember this simple picture: you look UP through the top half to see distant signs with a concave lens, and DOWN through the bottom half to read a book with a convex lens.",
            speech: "The upper portion with minus one point five dioptres is a concave lens, used for distant vision. The lower portion with plus two point five dioptres is a convex lens, used for near reading."
          },
          {
            badge: "Calculate upper lens focal length",
            html: "<div class='bb-factor-box'><div>f = 1 / P = 1 / (−1.5) = −2 / 3 m ≈ <b>−0.667 m</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>f = −66.7 cm (Far point ≈ 66.7 cm)</span></div></div><div class='bb-sub-ans'><b>Answer (iii):</b> Focal length of upper concave lens is −66.7 cm.</div>",
            note: "One divided by minus one point five is minus two-thirds of a metre, which equals minus sixty-six point seven centimetres. That tells us her uncorrected far point is about sixty-seven centimetres.",
            speech: "Now calculate the focal length of the upper lens using f equals one over power. One divided by minus one point five equals minus zero point six six seven metres, or minus sixty-six point seven centimetres. Hence her far point is about sixty-six point seven centimetres."
          },
          {
            badge: "Why positive power is needed for reading",
            html: "<div class='bb-factor-box'><div>With age, ciliary muscles weaken and the eye lens loses elasticity, so it cannot thicken enough to converge rays from a close book onto the retina. A <b>convex lens (+2.5 D)</b> supplies the extra converging power.</div></div><div class='bb-tip-box'><b>⚠️ Exam Check:</b> Don't confuse <b>Presbyopia</b> (bifocals) with <b>Cataract</b> (cloudy lens fixed only by surgery).</div>",
            note: "Write both biological causes of presbyopia: gradual weakening of ciliary muscles and diminishing flexibility of the crystalline eye lens.",
            speech: "Finally, she needs positive power for reading because with age, the ciliary muscles weaken and the eye lens loses flexibility. A convex lens provides the extra convergence needed to focus nearby print sharply onto the retina."
          }
        ] },

      { id: "sc10_q15", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q27. Compare Myopia and Hypermetropia on five points: vision affected, image position, two causes, corrective lens, and sign of lens power.",
        ans: "<div class='step-line'><b>Myopia:</b> Near clear / far blurred • Image <b>in front of</b> retina • Causes: excessive lens curvature / elongated eyeball • Lens: <b>Concave</b> • Power: <b>Negative (−)</b>.</div><div class='step-line'><b>Hypermetropia:</b> Far clear / near blurred • Image <b>behind</b> retina • Causes: focal length too long / eyeball too small • Lens: <b>Convex</b> • Power: <b>Positive (+)</b>.</div><span class='ans-box'>Myopia (−, Concave) vs Hypermetropia (+, Convex)</span>",
        teacherNote: "Sketch both uncorrected + corrected ray diagrams neatly for 5/5!",
        practice: { q: "A student wears -1.5 D spectacles. Which defect does she have?", ans: "<b>Myopia</b> (negative power = concave lens)." },
        steps: [
          {
            badge: "Vision affected & image position",
            html: "<table class='bb-table'><thead><tr><th>Point</th><th>Myopia</th><th>Hypermetropia</th></tr></thead><tbody><tr><td><b>1. Vision affected</b></td><td>Near clear; <b>distant blurred</b></td><td>Distant clear; <b>near blurred</b></td></tr><tr><td><b>2. Image position</b></td><td><b>In front of</b> the retina</td><td><b>Behind</b> the retina</td></tr></tbody></table>",
            note: "Students, always present comparison answers in a neat two-column table — examiners award full five marks quickly when every point lines up cleanly.",
            speech: "Students, let us compare myopia and hypermetropia in a clear five-point table. First, in myopia, nearby objects are clear but distant objects are blurred; in hypermetropia, distant objects are clear but nearby objects are blurred. Second, the image forms in front of the retina in myopia, and behind the retina in hypermetropia."
          },
          {
            badge: "Causes of both defects",
            html: "<table class='bb-table'><thead><tr><th>Cause</th><th>Myopia</th><th>Hypermetropia</th></tr></thead><tbody><tr><td><b>3a. Eye lens</b></td><td>Excessive curvature (f too short)</td><td>Focal length too long (too flat)</td></tr><tr><td><b>3b. Eyeball</b></td><td><b>Elongation</b> of eyeball</td><td>Eyeball becomes <b>too small</b></td></tr></tbody></table>",
            note: "Notice the causes are exact mirror opposites! Myopia = too curved / too long. Hypermetropia = too flat / too short.",
            speech: "Third, look at the two opposite causes. Myopia is caused by excessive curvature of the eye lens or elongation of the eyeball. Hypermetropia is caused by the focal length of the eye lens being too long, or the eyeball becoming too small."
          },
          {
            badge: "Corrective lens and sign of power",
            html: "<table class='bb-table'><thead><tr><th>Point</th><th>Myopia</th><th>Hypermetropia</th></tr></thead><tbody><tr><td><b>4. Corrective lens</b></td><td><b>Concave</b> (diverging) lens</td><td><b>Convex</b> (converging) lens</td></tr><tr><td><b>5. Sign of power</b></td><td><b>Negative (−D)</b></td><td><b>Positive (+D)</b></td></tr></tbody></table>",
            note: "In real life, almost all school students wearing spectacles with minus numbers have myopia, while reading glasses with plus numbers correct hypermetropia or near vision.",
            speech: "Fourth, myopia is corrected with a concave diverging lens, while hypermetropia is corrected with a convex converging lens. Fifth, lens power is negative for myopia and positive for hypermetropia."
          },
          {
            badge: "Quick formula check for numericals",
            html: "<div class='bb-tip-box'><b>⚠️ Quick Exam Cheat-Sheet:</b><br>• <b>Myopia:</b> u = ∞, v = −(far point) ⇒ <b>P = −1 / far point (m)</b><br>• <b>Hypermetropia:</b> u = −25 cm, v = −(near point) ⇒ <b>1/f = 1/v − 1/u</b></div>",
            note: "Attach this quick formula check when revising — both defect numericals are guaranteed board favourites!",
            speech: "Keep these two formula shortcuts ready for exam day: for myopia, power equals minus one divided by the far point in metres; for hypermetropia, substitute u equals minus twenty-five centimetres and v equals minus the near point into the lens formula."
          }
        ] },
      { id: "sc10_q16", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q28. Define the Tyndall effect. Give four real-life phenomena caused by scattering of light in nature.",
        ans: "<div class='step-line'><b>Tyndall effect:</b> Scattering of a beam of light by colloidal particles / tiny droplets making the path of light visible (e.g. sunlight through canopy in a misty forest).</div><div class='step-line'><b>4 Natural Scattering Examples:</b><br>1. Blue colour of the clear daytime sky.<br>2. White appearance of thick clouds (large droplets scatter all colours).<br>3. Red colour used for danger/traffic stop signals (least scattered).<br>4. Black/dark sky seen by astronauts (no atmosphere in space).</div><span class='ans-box'>Tyndall Effect + 4 Scattering Phenomena</span>",
        teacherNote: "Note: Colour of scattered light depends on <b>size of the scattering particle</b>!",
        practice: { q: "Why does smoke from a room window show sunbeams clearly?", ans: "<b>Tyndall effect</b> by dust/smoke particles." },
        steps: [
          {
            badge: "Define the Tyndall effect",
            html: "<div class='bb-factor-box'><div><b>Tyndall effect:</b> The phenomenon of <b>scattering of a beam of light</b> by colloidal particles (tiny dust, smoke, or mist droplets) suspended in air or liquid, making the path of the light beam visible.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Example: Sunbeams in a misty forest canopy</span></div></div>",
            note: "Students, underline the phrase 'making the path of the light beam visible'. Everyday examples include sunlight streaming through a dusty room window or headlights visible in fog.",
            speech: "Students, define the Tyndall effect clearly: it is the scattering of a beam of light by colloidal particles such as dust, smoke, or tiny mist droplets, which makes the path of the light beam visible. A classic example is sunlight passing through the canopy of a dense forest."
          },
          {
            badge: "Examples 1 & 2: Blue sky and white clouds",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>1. Blue clear sky:</b> Tiny air molecules (smaller than visible λ) scatter <b>blue light</b> much more strongly than red.</div><div class='bb-detail-line'><b>2. White thick clouds:</b> Large water droplets scatter <b>all colours equally</b>, appearing white.</div></div></div>",
            note: "Notice how comparing blue sky and white clouds proves the golden rule: particle size determines which wavelength scatters most!",
            speech: "Now look at the first two natural phenomena. One: the clear daytime sky looks blue because very fine air molecules scatter shorter blue wavelengths far more strongly than red. Two: thick clouds look white because their large water droplets scatter all wavelengths equally."
          },
          {
            badge: "Examples 3 & 4: Red signals and dark space",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>3. Red danger signals:</b> Red has the <b>longest wavelength</b>, so it scatters the <b>least</b> in fog or smoke — visible from far away.</div><div class='bb-detail-line'><b>4. Dark sky for astronauts:</b> Outer space has <b>no atmosphere</b>, so no scattering occurs and the sky looks black.</div></div></div>",
            note: "Pairing red danger signals with the dark sky in outer space completes four strong, syllabus-safe scattering phenomena!",
            speech: "Three: red is used for danger and stop signals because red has the longest wavelength and is least scattered by fog or smoke, staying bright from afar. Four: the sky appears black to astronauts in outer space because there is no atmosphere to scatter sunlight."
          },
          {
            badge: "Syllabus note & exam rule",
            html: "<div class='bb-tip-box'><b>⚠️ Particle Size Rule:</b> Very fine particles → scatter mainly <b>blue</b>. Larger particles → scatter longer wavelengths. Very large droplets → scatter <b>all colours (white)</b>.</div>",
            note: "Keep this particle-size rule handy for competency-based questions in the board exam.",
            speech: "Remember the golden rule for full marks: very fine particles scatter mainly blue light, larger particles scatter longer wavelengths, and very large particles make the scattered light appear white."
          }
        ] },
      { id: "sc10_q29", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q29. Define hypermetropia and state its two causes. Explain how a convex lens corrects it. Then calculate the focal length and power of the lens required by a hypermetropic person whose near point is 50 cm to read a book held at 25 cm.",
        ans: "<div class='step-line'><b>Hypermetropia (far-sightedness):</b> Person can see distant objects clearly, but cannot see nearby objects distinctly (image forms <b>behind</b> the retina).</div><div class='step-line'><b>Causes:</b> (1) Focal length of eye lens is <b>too long</b>; (2) Eyeball has become <b>too small</b>.</div><div class='step-line'><b>Correction:</b> A <b>convex (converging) lens</b> converges rays before they enter the eye, shifting the sharp image forward onto the retina.</div><div class='step-line'><b>Numerical:</b> u = -25 cm, v = -50 cm ⇒ 1/f = 1/(-50) - 1/(-25) = (-1 + 2)/50 = +1/50 ⇒ <b>f = +50 cm (+0.5 m)</b>.</div><div class='step-line'>Power: P = 1 / (+0.5) = <b>+2 D</b> (convex lens).</div><span class='ans-box'>Convex lens • f = +50 cm • P = +2 D</span>",
        teacherNote: "Sanity check: 1/(-0.5) - 1/(-0.25) = -2 + 4 = +2 D ✓! Clean board favourite!",
        practice: { q: "If a person wears +4 D reading glasses, what is his near point (for u = -25 cm)?", ans: "1/v = 4 + (-4) = 0 ⇒ <b>v = ∞</b> (can only see clearly with correction at infinity)." },
        steps: [
          {
            badge: "Define hypermetropia & state two causes",
            html: "<div class='bb-factor-box'><div><b>Hypermetropia (far-sightedness):</b> Distant objects are clear, but nearby objects (within near point) appear blurred because the image forms <b>behind the retina</b>.</div><div style='margin-top:8px;' class='bb-detail-lines'><div class='bb-detail-line'><b>Cause 1:</b> Focal length of the eye lens is <b>too long</b>.</div><div class='bb-detail-line'><b>Cause 2:</b> The eyeball has become <b>too small</b>.</div></div></div>",
            note: "Students, state the definition AND both causes separately so each mark is clearly visible to the examiner.",
            speech: "Students, define hypermetropia as far-sightedness: a person can see distant objects clearly, but cannot see nearby objects distinctly because the image forms behind the retina. Its two causes are: first, the focal length of the eye lens is too long, and second, the eyeball has become too small."
          },
          {
            badge: "How a convex lens corrects it",
            html: "<div class='bb-factor-box'><div>A <b>convex (converging) lens</b> adds converging power before rays enter the cornea, forming a virtual image of the book (at 25 cm) right at the eye's own near point (50 cm) so the eye focuses it sharply <b>on the retina</b>.</div></div>",
            note: "That sentence — forming a virtual image of the book at the person's near point — explains both the physics AND why v is negative!",
            speech: "A convex lens provides the extra converging power required. It forms a virtual image of a book held at twenty-five centimetres right at the person's own near point of fifty centimetres, allowing the eye lens to focus it sharply on the retina."
          },
          {
            badge: "Apply the lens formula for f",
            html: "<div class='bb-factor-box'><div>Given: u = −25 cm, v = −50 cm</div><div style='margin-top:6px;'>1/f = 1/v − 1/u = 1/(−50) − 1/(−25) = −1/50 + 2/50 = +1/50</div><div style='margin-top:8px;'><span class='bb-ans-pill'>f = +50 cm = +0.5 m</span></div></div>",
            note: "Notice how cleanly minus one over fifty plus two over fifty equals positive one over fifty! So focal length is plus fifty centimetres, or half a metre.",
            speech: "Now solve the numerical. Object distance u equals minus twenty-five centimetres and image distance v equals minus fifty centimetres. One over f equals minus one over fifty plus one over twenty-five, which is minus one plus two over fifty, giving plus one over fifty. Therefore focal length f equals plus fifty centimetres, or plus zero point five metres."
          },
          {
            badge: "Calculate power and final statement",
            html: "<div class='bb-factor-box'><div>P = 1 / f(in m) = 1 / (+0.5) = <b>+2.0 D</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Convex lens of power +2 D</span></div></div><div class='bb-tip-box'><b>✓ Final Check:</b> Always verify the sign! Hypermetropia → <b>Convex</b> → <b>Positive (+)</b> power ✓.</div>",
            note: "Dividing one by zero point five gives plus two dioptres. Always conclude with both the lens type and the power with its plus sign.",
            speech: "Finally, power equals one divided by plus zero point five metres, which gives plus two dioptres. So the person needs a convex lens of power plus two dioptres."
          }
        ] },
      { id: "sc10_q30", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q30. Describe the working of the human eye by explaining the exact roles of: (i) Cornea, (ii) Iris &amp; Pupil, (iii) Crystalline lens &amp; Ciliary muscles, (iv) Retina (rods and cones), and (v) Optic nerve. Also explain why you cannot see clearly for a few moments when entering a dark cinema hall from bright sunlight.",
        ans: "<div class='step-line'><b>(i) Cornea:</b> Transparent front bulge; does most refraction of incoming light.</div><div class='step-line'><b>(ii) Iris &amp; Pupil:</b> Iris adjusts pupil size; pupil regulates amount of light entering.</div><div class='step-line'><b>(iii) Eye lens &amp; Ciliary muscles:</b> Fine-focus adjustment (accommodation) to place image on retina.</div><div class='step-line'><b>(iv) Retina:</b> Light-sensitive screen with <b>rods</b> (dim light / brightness) and <b>cones</b> (colour vision); converts light into electrical signals.</div><div class='step-line'><b>(v) Optic nerve:</b> Transmits electrical signals from retina to the brain, which perceives the image upright.</div><div class='step-line'><b>Dark hall effect:</b> In bright sunlight the pupil is <b>small (contracted)</b>; upon entering darkness, the iris takes a few moments to <b>expand (dilate) the pupil</b> to let enough light in.</div><span class='ans-box'>5 Eye Parts + Pupil Dilation Delay</span>",
        teacherNote: "Underline <b>rods = dim light</b>, <b>cones = colour</b>, and <b>pupil expands slowly</b> in the dark hall part!",
        practice: { q: "Which cells on the retina stop functioning well in dim light, causing colour blindness at night?", ans: "<b>Cones</b> (rods work in dim light)." },
        steps: [
          {
            badge: "Front light-entry parts (Cornea, Iris, Pupil)",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>(i) Cornea:</b> Transparent front membrane — performs <b>most refraction</b>.</div><div class='bb-detail-line'><b>(ii) Iris:</b> Coloured muscular diaphragm — controls <b>pupil size</b>.</div><div class='bb-detail-line'><b>Pupil:</b> Central opening — controls the <b>amount of light</b> entering.</div></div></div>",
            note: "Students, trace a ray of light as a journey through the eye! First it hits the cornea for major bending, then passes through the pupil whose size is controlled by the iris.",
            speech: "Students, trace light as a journey straight through the eye. First, light enters through the transparent cornea, which performs most of the refraction. Next, it passes through the pupil, whose size is adjusted by the dark muscular iris to control how much light enters."
          },
          {
            badge: "Focusing unit (Lens & Ciliary muscles)",
            html: "<div class='bb-factor-box'><div><b>(iii) Crystalline lens &amp; Ciliary muscles:</b> Convex fibrous lens adjusts its thickness/focal length via ciliary muscles (<b>accommodation</b>) to fine-focus real, inverted images on the retina.</div></div>",
            note: "Think of the cornea as the coarse focus knob and the crystalline lens with ciliary muscles as the fine focus knob.",
            speech: "Third, light reaches the crystalline convex eye lens. Ciliary muscles relax or contract to adjust the lens's focal length, fine-focusing a sharp, real, inverted image onto the retina."
          },
          {
            badge: "Signal detection (Retina & Optic nerve)",
            html: "<table class='bb-table'><thead><tr><th>Part</th><th>Exact Role</th></tr></thead><tbody><tr><td><b>(iv) Retina</b></td><td>Delicate screen containing <b>rods</b> (dim light) &amp; <b>cones</b> (colour); converts light into electrical signals</td></tr><tr><td><b>(v) Optic nerve</b></td><td>Carries electrical signals to the brain, which interprets the inverted image upright</td></tr></tbody></table>",
            note: "Do not forget the difference between rods and cones: rods help us see in dim light, cones detect bright colours. The optic nerve sends those electrical signals straight to the brain.",
            speech: "Fourth, the image falls on the retina, which acts like a film screen packed with light-sensitive cells called rods for dim light and cones for colour vision. These generate electrical signals. Fifth, the optic nerve carries those signals to the brain, which processes them so we see the object upright."
          },
          {
            badge: "Why a dark cinema hall looks blind at first",
            html: "<div class='bb-factor-box'><div>• In <b>bright sunlight</b>: iris contracts → <b>pupil is tiny</b> (protects retina).<br>• Entering <b>dark hall</b>: iris takes a few seconds to relax → <b>pupil expands slowly</b> to admit enough light for clear vision.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Delay in pupil dilation</span></div></div>",
            note: "This everyday observation is a favourite competency question — link it cleanly to the iris expanding the pupil!",
            speech: "Finally, why can you not see clearly when entering a dark cinema hall from bright sunlight? Outdoors in bright sunlight, the iris shrinks the pupil to limit excess light. When you suddenly step into darkness, the iris takes a few seconds to widen the pupil so enough dim light can enter the eye."
          }
        ] }
    ],
    mcqs: [
      { q: "The eye forms the image of an object on the:", options: ["Cornea", "Iris", "Retina", "Pupil"], ans: 2, exp: "Retina acts as the light-sensitive screen." },
      { q: "Least distance of distinct vision for a normal adult eye is:", options: ["25 m", "2.5 cm", "25 cm", "2.5 m"], ans: 2, exp: "25 cm." },
      { q: "Which lens corrects myopia?", options: ["Convex", "Concave", "Cylindrical", "Plane"], ans: 1, exp: "Concave (diverging) lens." },
      { q: "Least deviated colour through a glass prism is:", options: ["Violet", "Blue", "Yellow", "Red"], ans: 3, exp: "Red has the longest visible wavelength." },
      { q: "Twinkling of stars is caused by:", options: ["Dispersion", "Atmospheric refraction", "Scattering", "Reflection"], ans: 1, exp: "Varying density refracts starlight continuously." },
      { q: "Blue colour of clear sky is due to:", options: ["Dispersion", "Total internal reflection", "Scattering of light", "Refraction"], ans: 2, exp: "Fine molecules scatter shorter blue wavelengths." },
      { q: "Advanced sunrise and delayed sunset extend daylight by:", options: ["1 min", "2 min", "4 min", "8 min"], ans: 2, exp: "2 min morning + 2 min evening = 4 min." },
      { q: "Which defect is corrected with bifocal lenses?", options: ["Myopia", "Hypermetropia", "Presbyopia", "Cataract"], ans: 2, exp: "Upper concave + lower convex." },
      { q: "A person needs -2 D lens. His far point is:", options: ["2 m", "0.5 m", "1 m", "4 m"], ans: 1, exp: "f = -1/2 = -0.5 m (50 cm)." },
      { q: "Power of accommodation is controlled by:", options: ["Optic nerve", "Ciliary muscles", "Retina", "Cornea"], ans: 1, exp: "Ciliary muscles alter eye-lens curvature." },
      { q: "Which three optical phenomena are involved in rainbow formation?", options: ["Reflection, scattering, absorption", "Refraction, dispersion, and internal reflection", "Scattering, dispersion, diffraction", "Only refraction and scattering"], ans: 1, exp: "Sunlight undergoes refraction & dispersion, internal reflection, then refraction again." },
      { q: "Thick clouds appear white mainly because large water droplets:", options: ["Absorb all light", "Scatter only blue light", "Scatter all wavelengths of light equally", "Reflect only red light"], ans: 2, exp: "Large droplets scatter all visible colours together, giving white." },
      { q: "A hypermetropic person wears a convex lens of power +2 D to read a book at 25 cm. His near point is:", options: ["33.3 cm", "50 cm", "75 cm", "100 cm"], ans: 1, exp: "1/f = +2 m⁻¹; u = -0.25 m ⇒ 1/v = 1/f + 1/u = 2 − 4 = -2 ⇒ v = -0.5 m = 50 cm." },
      { q: "Assertion (A): Stars appear to twinkle at night, whereas planets do not. Reason (R): Stars act as point sources undergoing varying atmospheric refraction, while planets act as extended sources whose brightness fluctuations average out to zero.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 0, exp: "Point vs extended source explains why only stars twinkle." },
      { q: "Assertion (A): The sky appears dark to an astronaut in outer space. Reason (R): Blue light scatters the most in the vacuum of outer space.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 2, exp: "There is no atmosphere in space, so no scattering occurs — A is true, R is false." }
    ]
  }
]);
