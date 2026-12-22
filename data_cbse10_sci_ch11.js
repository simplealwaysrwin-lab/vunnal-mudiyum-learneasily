/* ============================================================================
   CBSE Class 10 Science (Code 086, NCERT 2026–27) — Ch 11: Electricity
   ============================================================================ */
window.CBSE10_SCIENCE_CHAPTERS = (window.CBSE10_SCIENCE_CHAPTERS || []).concat([
  {
    num: 11, id: "s10_ch11", subject: "science",
    unit: "Unit IV: Physics", unitMarks: 13,
    title: "Electricity",
    summary: "Electric current & potential difference, Ohm's law, resistance & resistivity, series vs parallel combinations, Joule's heating law, electric power, commercial unit (kWh), and practical applications.",
    deletedNote: "Full chapter included in CBSE Class 10 Science (Code 086, 2026–27) — no topics removed from this chapter. Focus on Ohm's law, resistivity, series/parallel numericals, heating effect, electric power, and kWh conversions.",
    formulas: [
      { title: "Current & Charge", expr: "I = Q / t  (1 A = 1 C/s)  •  1 e⁻ = 1.6 × 10⁻¹⁹ C" },
      { title: "Potential Difference & Ohm's Law", expr: "V = W / Q  •  V = I R  (SI unit of R: Ω)" },
      { title: "Resistivity", expr: "R = ρ (L / A)   [SI unit of ρ: Ω·m]" },
      { title: "Series & Parallel Resistance", expr: "Rₛ = R₁ + R₂ + R₃  •  1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃" },
      { title: "Joule's Heating Law", expr: "H = I² R t = V I t = (V² / R) t" },
      { title: "Power & Energy Unit", expr: "P = V I = I² R = V² / R  •  1 kWh = 3.6 × 10⁶ J" }
    ],
    revisionTable: [
      { topic: "Ammeter vs Voltmeter", rule: "Ammeter: SERIES (low R) • Voltmeter: PARALLEL (high R)" },
      { topic: "Domestic wiring", rule: "Always PARALLEL (same 220 V, independent switches, lower total R)" },
      { topic: "Tungsten filament", rule: "High melting point (3380°C) & high resistance; filled with Ar/N₂" },
      { topic: "Heating alloys (Nichrome)", rule: "High resistivity + does NOT oxidise/burn easily at red heat" },
      { topic: "Fuse wire", rule: "Low melting point alloy (Sn-Pb), always connected in SERIES on live wire" },
      { topic: "If wire length doubles (stretched)", rule: "L → 2L, A → A/2 ⇒ Resistance becomes 4R!" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark", count: "8 Qs (incl. 2 Assertion–Reason ✓)" },
      { type: "PART B – 2 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART C – 3 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART D – 4 Marks (Case Study)", count: "4 Qs (Included ✓)" },
      { type: "PART E – 5 Marks (Numericals)", count: "4 Qs (Included ✓)" }
    ],
    questions: [
      { id: "sc11_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. State Ohm's law and its SI unit of resistance.",
        ans: "<div class='step-line'>At constant temperature, potential difference (V) across a metallic conductor is directly proportional to the current (I) flowing through it: <b>V = IR</b>. SI unit of R: <b>ohm (Ω)</b>.</div><span class='ans-box'>V = IR (constant T) • Unit: Ω</span>",
        teacherNote: "Don't forget the condition <b>'at constant temperature'</b> — examiners check for it!",
        practice: { q: "What is the shape of a V–I graph for an ohmic conductor?", ans: "<b>Straight line passing through the origin</b>." },
        steps: [{ badge: "Law", html: "V ∝ I ⇒ V = IR (at constant temperature)." }] },
      { id: "sc11_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. How are an ammeter and a voltmeter connected in an electric circuit?",
        ans: "<div class='step-line'>• <b>Ammeter</b> (measures current I): always in <b>series</b>.<br>• <b>Voltmeter</b> (measures potential difference V): always in <b>parallel</b>.</div><span class='ans-box'>Ammeter: Series • Voltmeter: Parallel</span>",
        teacherNote: "Ammeter has very low resistance; voltmeter has very high resistance.",
        practice: { q: "Which instrument measures electric potential difference?", ans: "<b>Voltmeter</b>." },
        steps: [{ badge: "Connections", html: "Ammeter = series; Voltmeter = parallel." }] },
      { id: "sc11_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Define 1 kWh and convert it into joules.",
        ans: "<div class='step-line'>1 kilowatt-hour (1 unit) = 1000 W × 3600 s = <b>3.6 × 10⁶ J</b>.</div><span class='ans-box'>1 kWh = 3.6 × 10⁶ J</span>",
        teacherNote: "Direct 1-mark favourite in CBSE Boards!",
        practice: { q: "What is the SI unit of electrical resistivity (ρ)?", ans: "<b>Ohm-metre (Ω·m)</b>." },
        steps: [{ badge: "Convert", html: "1000 J/s × 3600 s = <b>3.6 × 10⁶ J</b>." }] },
      { id: "sc11_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Why is tungsten used almost exclusively for filaments of incandescent bulbs?",
        ans: "<div class='step-line'>Tungsten has a very <b>high melting point (3380°C)</b> and high resistivity, so it glows white-hot without melting.</div><span class='ans-box'>Very high melting point (3380°C)</span>",
        teacherNote: "Bulbs are filled with unreactive <b>N₂ or Ar</b> gas to prolong filament life!",
        practice: { q: "Which gases are filled in electric bulbs?", ans: "<b>Nitrogen (N₂) and Argon (Ar)</b>." },
        steps: [{ badge: "Property", html: "High melting point (3380°C) + high resistance." }] },
      { id: "sc11_q17", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. Define 1 ohm of electrical resistance.",
        ans: "<div class='step-line'>The resistance of a conductor is <b>1 ohm (1 Ω)</b> if a potential difference of <b>1 volt</b> across its ends produces a current of <b>1 ampere</b> through it (1 Ω = 1 V / 1 A).</div><span class='ans-box'>1 Ω = 1 V / 1 A</span>",
        teacherNote: "Same exact '1 = 1/1' format works for 1 A = 1 C/s, 1 V = 1 J/C, and 1 W = 1 J/s!",
        practice: { q: "Define 1 volt of potential difference.", ans: "<b>1 J</b> of work done in moving <b>1 C</b> of charge (1 V = 1 J/C)." },
        steps: [{ badge: "Definition", html: "1 Ω when 1 V drives 1 A through a conductor." }] },
      { id: "sc11_q18", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. How much work is done in moving a charge of 2 C across two points having a potential difference of 12 V?",
        ans: "<div class='step-line'>V = W / Q ⇒ W = V × Q = 12 × 2 = <b>24 J</b>.</div><span class='ans-box'>W = 24 J</span>",
        teacherNote: "Direct NCERT in-text 1-marker! Never forget the SI unit <b>J (joules)</b>.",
        practice: { q: "If 60 J of work moves 5 C of charge, find potential difference V.", ans: "V = 60 / 5 = <b>12 V</b>." },
        steps: [{ badge: "Formula", html: "W = VQ = 12 × 2 = <b>24 J</b>." }] },
      { id: "sc11_q19", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q7. <b>Assertion (A):</b> Tungsten is used almost exclusively for filaments of incandescent electric bulbs.<br><b>Reason (R):</b> Tungsten has a very high melting point (3380°C) and emits bright light when heated without melting.",
        ans: "<div class='step-line'>• <b>Assertion (A) is TRUE:</b> Standard filament material is tungsten.</div><div class='step-line'>• <b>Reason (R) is TRUE</b> and directly explains why tungsten stays solid while glowing white-hot.</div><span class='ans-box'>Option (a): Both A and R are true, and R is the correct explanation of A</span>",
        teacherNote: "Bulbs also contain unreactive argon/nitrogen to prevent oxidation of the hot tungsten filament.",
        practice: { q: "Name a metal with very low resistivity used in connecting wires.", ans: "<b>Copper</b> (or Aluminium)." },
        steps: [{ badge: "Evaluate A & R", html: "A = True; R = True (m.p. 3380°C)." }, { badge: "Option", html: "<b>(a)</b> R correctly explains A." }] },
      { id: "sc11_q20", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q8. <b>Assertion (A):</b> In household domestic circuits, appliances are connected in series.<br><b>Reason (R):</b> In a series circuit, the same current passes through every appliance and if one fails, all others stop working.",
        ans: "<div class='step-line'>• <b>Assertion (A) is FALSE:</b> Domestic appliances are connected in <b>parallel</b>, not series.</div><div class='step-line'>• <b>Reason (R) is TRUE:</b> In series, current is identical and one break stops the whole circuit (which is exactly why parallel is used instead!).</div><span class='ans-box'>Option (d): A is false, but R is true</span>",
        teacherNote: "Read Assertion independently first — never jump straight to 'both true'!",
        practice: { q: "Which quantity stays equal across all parallel household devices?", ans: "<b>Potential difference (220 V)</b>." },
        steps: [{ badge: "Evaluate A & R", html: "A = False (homes use parallel); R = True." }, { badge: "Option", html: "<b>(d)</b> A is false, R is true." }] },

      { id: "sc11_q05", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q9. Why are coils of electric toasters and irons made of an alloy (nichrome) rather than pure metal?",
        ans: "<div class='step-line'>1. Alloys have much <b>higher resistivity</b> than pure metals (produce more heat, H = I²Rt).<br>2. Alloys do <b>not oxidise (burn) easily</b> even at very high temperatures.</div><span class='ans-box'>High resistivity + Does not oxidise easily</span>",
        teacherNote: "Write BOTH reasons for full 2/2!",
        practice: { q: "Which metal is best for electrical transmission lines?", ans: "<b>Copper or Aluminium</b> (low resistivity)." },
        steps: [{ badge: "Two Reasons", html: "High ρ for heat; resists oxidation when red-hot." }] },
      { id: "sc11_q06", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q10. List four factors on which the resistance of a conductor depends.",
        ans: "<div class='step-line'>1. <b>Length (L)</b>: R ∝ L<br>2. <b>Cross-sectional area (A)</b>: R ∝ 1/A<br>3. <b>Nature of material (ρ)</b><br>4. <b>Temperature</b></div><span class='ans-box'>L • 1/A • Material (ρ) • Temperature</span>",
        teacherNote: "Note: Resistivity (ρ) depends ONLY on material &amp; temperature — NOT on L or A!",
        practice: { q: "If a wire's radius is doubled (same length), what happens to R?", ans: "A → 4A ⇒ <b>R becomes 1/4th</b>." },
        steps: [{ badge: "Formula", html: "R = ρL/A + temperature effect." }] },
      { id: "sc11_q07", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Give two reasons why domestic appliances are connected in parallel rather than in series.",
        ans: "<div class='step-line'>1. If one appliance fails or is switched off, others <b>continue working normally</b>.<br>2. Every appliance gets the <b>full 220 V supply</b> and independent current as needed (lower equivalent resistance).</div><span class='ans-box'>Independent switches • Full 220 V each</span>",
        teacherNote: "Also note: in series, identical current passes through bulb &amp; heater — impossible to run both!",
        practice: { q: "In parallel, which electrical quantity stays the same across every branch?", ans: "<b>Potential difference (V)</b>." },
        steps: [{ badge: "Advantages", html: "No cascading failure; full V to every device." }] },
      { id: "sc11_q08", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. A current of 0.5 A is drawn by a filament for 10 minutes. Calculate the charge flowing through the circuit.",
        ans: "<div class='step-line'>I = 0.5 A, t = 10 min = 10 × 60 = <b>600 s</b>.<br>Q = I × t = 0.5 × 600 = <b>300 C</b>.</div><span class='ans-box'>Q = 300 C</span>",
        teacherNote: "Always convert <b>minutes → seconds</b> before multiplying!",
        practice: { q: "How many electrons make 1 coulomb of charge?", ans: "<b>6.25 × 10¹⁸ electrons</b>." },
        steps: [{ badge: "Convert & Solve", html: "t = 600 s; Q = 0.5 × 600 = <b>300 C</b>." }] },
      { id: "sc11_q21", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Calculate the number of electrons constituting 1 coulomb of charge (charge on one electron e = 1.6 × 10⁻¹⁹ C).",
        ans: "<div class='step-line'>Using Q = n × e ⇒ n = Q / e = 1 / (1.6 × 10⁻¹⁹)</div><div class='step-line'>n = 10¹⁹ / 1.6 = 10 × 10¹⁸ / 1.6 = <b>6.25 × 10¹⁸ electrons</b>.</div><span class='ans-box'>6.25 × 10¹⁸ electrons</span>",
        teacherNote: "Memorize <b>6.25 × 10¹⁸ electrons = 1 C</b> — asked both as a 2M derivation and 1M MCQ!",
        practice: { q: "How many electrons pass per second in a 2 A current?", ans: "2 × 6.25 × 10¹⁸ = <b>1.25 × 10¹⁹ electrons/s</b>." },
        steps: [{ badge: "Formula", html: "n = Q/e = 1 / (1.6 × 10⁻¹⁹) = <b>6.25 × 10¹⁸</b>." }] },
      { id: "sc11_q22", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Differentiate between electrical resistance (R) and resistivity (ρ) on two points.",
        ans: "<div class='step-line'>1. <b>Dependence:</b> Resistance (R) depends on <b>length (L), area (A), material, and temperature</b>. Resistivity (ρ) depends <b>only on material and temperature</b> (independent of shape/size).</div><div class='step-line'>2. <b>SI Unit:</b> Resistance → <b>ohm (Ω)</b>; Resistivity → <b>ohm-metre (Ω·m)</b>.</div><span class='ans-box'>R (Ω, L &amp; A) vs ρ (Ω·m, material only)</span>",
        teacherNote: "If a copper wire is cut in half, R halves — but <b>ρ stays identical</b>!",
        practice: { q: "Arrange in increasing resistivity: Silver, Nichrome, Glass.", ans: "<b>Silver &lt; Nichrome &lt; Glass</b>." },
        steps: [{ badge: "Compare", html: "R = Ω (depends on L, A); ρ = Ω·m (material &amp; T only)." }] },
      { id: "sc11_q23", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Two lamps rated 100 W, 220 V and 60 W, 220 V are connected in parallel to a 220 V mains supply. Calculate the total current drawn from the line.",
        ans: "<div class='step-line'>In parallel, both get 220 V: I₁ = 100/220 = 5/11 A ≈ 0.455 A; I₂ = 60/220 = 3/11 A ≈ 0.273 A.</div><div class='step-line'>Total current: I = I₁ + I₂ = (100 + 60) / 220 = 160 / 220 = <b>8/11 ≈ 0.73 A</b>.</div><span class='ans-box'>I = 0.73 A (8/11 A)</span>",
        teacherNote: "Fast shortcut in parallel at rated V: simply add powers first (100 + 60 = 160 W), then I = P/V = 160/220 ✓!",
        practice: { q: "Which of the two bulbs above has higher resistance?", ans: "<b>60 W bulb</b> (since R = V²/P, lower power means higher R)." },
        steps: [{ badge: "Add Power", html: "P_total = 160 W; I = 160/220 = <b>0.73 A</b>." }] },

      { id: "sc11_q09", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q16. An electric heater rated 1100 W operates at 220 V. Find: (i) current drawn, (ii) resistance of heater, (iii) suitable fuse rating.",
        ans: "<div class='step-line'><b>(i)</b> P = VI ⇒ I = 1100 / 220 = <b>5 A</b>.</div><div class='step-line'><b>(ii)</b> R = V / I = 220 / 5 = <b>44 Ω</b> (check: V²/P = 48400/1100 = 44 Ω ✓).</div><div class='step-line'><b>(iii)</b> Fuse rating must be slightly above 5 A → e.g. <b>6 A or 10 A</b> fuse (never ≤ 5 A!).</div><span class='ans-box'>I = 5 A • R = 44 Ω • Fuse &gt; 5 A</span>",
        teacherNote: "For a 5 A appliance, choose a fuse rated slightly higher than 5 A so it doesn't blow during normal use!",
        practice: { q: "Find heat generated in 44 Ω carrying 5 A for 10 s.", ans: "H = I²Rt = 25 × 44 × 10 = <b>11,000 J (11 kJ)</b>." },
        steps: [{ badge: "I & R", html: "I = 1100/220 = 5 A; R = 44 Ω" }, { badge: "Fuse", html: "Use slightly above 5 A." }] },
      { id: "sc11_q10", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q17. State Joule's law of heating. If 100 J of heat is produced each second in a 4 Ω resistor, find the potential difference across it.",
        ans: "<div class='step-line'><b>Joule's Law:</b> Heat produced H = <b>I²Rt</b> (proportional to square of current, resistance, and time).</div><div class='step-line'>Given: H = 100 J, t = 1 s, R = 4 Ω.<br>I² = H / (Rt) = 100 / (4 × 1) = 25 ⇒ <b>I = 5 A</b>.<br>V = IR = 5 × 4 = <b>20 V</b>.</div><span class='ans-box'>V = 20 V</span>",
        teacherNote: "Quick check: V²/R = 20²/4 = 400/4 = 100 W = 100 J/s ✓!",
        practice: { q: "Find heat in 20 Ω drawing 5 A for 30 s.", ans: "H = 25 × 20 × 30 = <b>15,000 J (15 kJ)</b>." },
        steps: [{ badge: "Find I", html: "I² = 100/4 = 25 ⇒ I = 5 A" }, { badge: "Find V", html: "V = 5 × 4 = <b>20 V</b>." }] },
      { id: "sc11_q11", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q18. Why does the connecting cord of an electric heater NOT glow while its heating element glows bright red?",
        ans: "<div class='step-line'>Both carry the <b>same current (I)</b> in series. By H = I²Rt, heat depends on <b>resistance (R)</b>. The heating element (nichrome) has <b>very high R</b> → glows hot; copper cord has <b>very low R</b> → stays cool.</div><span class='ans-box'>H ∝ R: Nichrome (high R) vs Copper (low R)</span>",
        teacherNote: "Always start with '<b>same current I</b> flows through both in series'!",
        practice: { q: "Define electric power in three equivalent formulas.", ans: "P = <b>VI</b> = <b>I²R</b> = <b>V²/R</b>." },
        steps: [{ badge: "Key Fact", html: "Same I → H ∝ R." }, { badge: "Compare", html: "Element high R glows; cord low R stays cool." }] },
      { id: "sc11_q12", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q19. A wire of resistance 10 Ω is stretched uniformly to double its original length. Find its new resistance.",
        ans: "<div class='step-line'>Volume stays constant: L′ = 2L ⇒ A′ = A / 2.</div><div class='step-line'>R′ = ρ(L′/A′) = ρ(2L / (A/2)) = 4(ρL/A) = 4R = 4 × 10 = <b>40 Ω</b>.</div><span class='ans-box'>New Resistance = 40 Ω</span>",
        teacherNote: "Classic HOTS trap! Stretching to <b>n times</b> length makes resistance <b>n² times</b> (here 2² = 4×)!",
        practice: { q: "What happens to resistivity (ρ) when the wire is stretched?", ans: "<b>Remains unchanged</b> (depends only on material &amp; temp)." },
        steps: [{ badge: "Geometry", html: "L′ = 2L, A′ = A/2" }, { badge: "Result", html: "R′ = 4 × 10 = <b>40 Ω</b>." }] },
      { id: "sc11_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q20. Three resistors of 5 Ω, 10 Ω, and 30 Ω are connected in parallel across a 12 V battery. Calculate: (i) current through each resistor, (ii) total current, and (iii) total circuit resistance.",
        ans: "<div class='step-line'><b>(i)</b> Same 12 V across each: I₁ = 12/5 = <b>2.4 A</b>; I₂ = 12/10 = <b>1.2 A</b>; I₃ = 12/30 = <b>0.4 A</b>.</div><div class='step-line'><b>(ii)</b> Total current: I = 2.4 + 1.2 + 0.4 = <b>4.0 A</b>.</div><div class='step-line'><b>(iii)</b> 1/Rₚ = 1/5 + 1/10 + 1/30 = (6 + 3 + 1)/30 = 10/30 = 1/3 ⇒ <b>Rₚ = 3 Ω</b> (check: 12/4 = 3 Ω ✓).</div><span class='ans-box'>I₁=2.4 A, I₂=1.2 A, I₃=0.4 A • I=4 A • Rₚ=3 Ω</span>",
        teacherNote: "Sanity check: Rₚ (3 Ω) is ALWAYS smaller than the smallest branch resistor (5 Ω)!",
        practice: { q: "Which resistor carries the largest current in parallel?", ans: "<b>5 Ω resistor</b> (lowest resistance draws highest current)." },
        steps: [{ badge: "Branch I", html: "2.4 A, 1.2 A, 0.4 A ⇒ Total = 4 A." }, { badge: "Total R", html: "Rₚ = 12/4 = <b>3 Ω</b>." }] },
      { id: "sc11_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. How many 176 Ω resistors connected in parallel are required to carry 5 A on a 220 V line?",
        ans: "<div class='step-line'>Required total resistance: Rₚ = V / I = 220 / 5 = <b>44 Ω</b>.</div><div class='step-line'>For <b>n</b> identical resistors of value R in parallel: Rₚ = R / n ⇒ 44 = 176 / n ⇒ n = 176 / 44 = <b>4 resistors</b>.</div><span class='ans-box'>4 resistors of 176 Ω in parallel</span>",
        teacherNote: "Exact NCERT Exercise Q10 — verify: 176 ÷ 4 = 44 Ω, and 220 ÷ 44 = 5 A ✓!",
        practice: { q: "What is the equivalent resistance of ten 50 Ω resistors in parallel?", ans: "50 ÷ 10 = <b>5 Ω</b>." },
        steps: [{ badge: "Find Rₚ", html: "Rₚ = 220/5 = 44 Ω." }, { badge: "Find n", html: "n = 176/44 = <b>4 resistors</b>." }] },
      { id: "sc11_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. A copper wire has diameter 0.5 mm and resistivity 1.6 × 10⁻⁸ Ω·m. What length of this wire is needed to make its resistance 10 Ω? (Take π = 3.14). How much does R change if the diameter is doubled?",
        ans: "<div class='step-line'>Diameter d = 0.5 mm = 5 × 10⁻⁴ m ⇒ radius r = 2.5 × 10⁻⁴ m.<br>Area A = πr² = 3.14 × (2.5 × 10⁻⁴)² = 3.14 × 6.25 × 10⁻⁸ = <b>1.9625 × 10⁻⁷ m²</b>.</div><div class='step-line'>Length L = (R × A) / ρ = (10 × 1.9625 × 10⁻⁷) / (1.6 × 10⁻⁸) = 196.25 / 1.6 ≈ <b>122.7 m</b>.</div><div class='step-line'>If diameter doubles (d → 2d), area becomes <b>4A</b> ⇒ R becomes <b>1/4th = 2.5 Ω</b>.</div><span class='ans-box'>L ≈ 122.7 m • R becomes 1/4th (2.5 Ω)</span>",
        teacherNote: "Classic unit conversion trap: always convert <b>mm → m (× 10⁻³)</b> AND remember to halve diameter to get radius!",
        practice: { q: "If diameter is tripled (same length), what fraction of original R remains?", ans: "A → 9A ⇒ <b>1/9th</b> of original resistance." },
        steps: [{ badge: "Area", html: "r = 2.5 × 10⁻⁴ m ⇒ A = 1.9625 × 10⁻⁷ m²." }, { badge: "Length & d→2d", html: "L ≈ 122.7 m; R → R/4 = 2.5 Ω." }] },

      { id: "sc11_q13", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q23. A 2 Ω resistor is connected in series with a parallel combination of 3 Ω and 6 Ω across a 12 V battery. Find: (i) parallel resistance, (ii) total resistance, (iii) total current, (iv) voltage across the 2 Ω resistor.",
        ans: "<div class='step-line'><b>(i)</b> 1/Rₚ = 1/3 + 1/6 = 3/6 = 1/2 ⇒ <b>Rₚ = 2 Ω</b>.</div><div class='step-line'><b>(ii)</b> Total R = 2 + 2 = <b>4 Ω</b>.</div><div class='step-line'><b>(iii)</b> Total I = V / R = 12 / 4 = <b>3 A</b>.</div><div class='step-line'><b>(iv)</b> V₂Ω = I × 2 = 3 × 2 = <b>6 V</b>.</div><span class='ans-box'>Rₚ = 2 Ω • R = 4 Ω • I = 3 A • V₂Ω = 6 V</span>",
        visualHtml: "<div class='cs-stack-board'><div class='cs-stack-title'>Series vs Parallel Circuit Cheat-Card</div><div class='cs-stack-items'><span class='cs-book eng'><b>Series</b><small>Same I • Add V</small></span><span class='cs-book eng'><b>Rₛ = ΣR</b><small>R increases</small></span><span class='cs-book sci'><b>Parallel</b><small>Same V • Add I</small></span><span class='cs-book sci'><b>1/Rₚ = Σ(1/R)</b><small>R decreases</small></span></div></div>",
        teacherNote: "Quick check: V across parallel block = 12 - 6 = 6 V → I₃Ω = 2 A, I₆Ω = 1 A, sum = 3 A ✓!",
        practice: { q: "Find current passing through the 6 Ω resistor above.", ans: "6 V ÷ 6 Ω = <b>1 A</b>." },
        steps: [
          {
            badge: "Reduce the parallel block first",
            html: "<div class='bb-factor-box'><div>1/Rₚ = 1/3 + 1/6 = (2 + 1) / 6 = 3 / 6 = 1 / 2</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Rₚ = 2 Ω</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Parallel combination equals 2 Ω.</div>",
            note: "Students, always collapse the parallel branch FIRST before adding the series resistor. One-third plus one-sixth equals three-sixths, or one-half. Flipping it gives two ohms.",
            speech: "Students, always simplify the parallel block first. One over R parallel equals one over three plus one over six, which is three over six, or one half. Taking the reciprocal gives R parallel equals two ohms."
          },
          {
            badge: "Find total equivalent resistance",
            html: "<div class='bb-factor-box'><div>Now 2 Ω (series) and Rₚ = 2 Ω are in series:</div><div style='margin-top:6px;'>R<sub>total</sub> = 2 + 2</div><div style='margin-top:8px;'><span class='bb-ans-pill'>R<sub>total</sub> = 4 Ω</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Total circuit resistance = 4 Ω.</div>",
            note: "Now the circuit is simply two ohms in series with two ohms. Adding them gives total resistance of four ohms.",
            speech: "Next, add the two ohm series resistor to the two ohm parallel block. Total equivalent resistance of the circuit is four ohms."
          },
          {
            badge: "Compute total current drawn",
            html: "<div class='bb-factor-box'><div>By Ohm's law: I = V / R<sub>total</sub> = 12 / 4</div><div style='margin-top:8px;'><span class='bb-ans-pill'>I = 3 A</span></div></div><div class='bb-sub-ans'><b>Answer (iii):</b> Total current drawn from the 12 V battery is 3 A.</div>",
            note: "Apply Ohm's law across the full battery voltage: twelve volts divided by four ohms equals three amperes.",
            speech: "By Ohm's law, total current equals voltage divided by total resistance. Twelve volts divided by four ohms gives three amperes."
          },
          {
            badge: "Voltage across the 2 Ω resistor & check",
            html: "<div class='bb-factor-box'><div>The full 3 A current flows through the 2 Ω series resistor:</div><div style='margin-top:6px;'>V<sub>2Ω</sub> = I × R = 3 × 2</div><div style='margin-top:8px;'><span class='bb-ans-pill'>V<sub>2Ω</sub> = 6 V</span></div></div><div class='bb-tip-box'><b>✓ Sanity Check:</b> Remaining voltage across parallel block = 12 − 6 = 6 V ⇒ I<sub>3Ω</sub> = 6/3 = 2 A, I<sub>6Ω</sub> = 6/6 = 1 A. Sum = 2 + 1 = <b>3 A ✓</b>!</div>",
            note: "Since the two ohm resistor sits in series with the battery, all three amperes pass through it. Three times two equals six volts. Check the remaining six volts across three and six ohms: two amps plus one amp equals three amps — exact match!",
            speech: "Finally, all three amperes flow through the two ohm resistor, so potential difference across it equals three times two, which is six volts. Sanity check: the remaining six volts falls across the parallel block, sending two amperes through three ohms and one ampere through six ohms, summing back to three amperes."
          }
        ] },
      { id: "sc11_q14", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q24. How can three resistors of 2 Ω, 3 Ω, and 6 Ω be connected to get a total resistance of: (a) 4 Ω and (b) 1 Ω?",
        ans: "<div class='step-line'><b>(a) To get 4 Ω:</b> Connect <b>3 Ω and 6 Ω in parallel</b> (gives 2 Ω), then in <b>series with 2 Ω</b>: 2 + 2 = <b>4 Ω</b>.</div><div class='step-line'><b>(b) To get 1 Ω:</b> Connect <b>all three in parallel</b>: 1/R = 1/2 + 1/3 + 1/6 = (3 + 2 + 1)/6 = 6/6 = 1 ⇒ <b>R = 1 Ω</b>.</div><span class='ans-box'>(a) 2 + (3‖6) = 4 Ω • (b) 2‖3‖6 = 1 Ω</span>",
        teacherNote: "Most repeated CBSE Electricity question of all time!",
        practice: { q: "What is the maximum resistance from 2 Ω, 3 Ω, 6 Ω?", ans: "All in series: 2 + 3 + 6 = <b>11 Ω</b>." },
        steps: [
          {
            badge: "Understand the target values",
            html: "<div class='bb-factor-box'><div>Available resistors: <b>2 Ω, 3 Ω, 6 Ω</b><br>• Max possible (all series) = 2 + 3 + 6 = <b>11 Ω</b><br>• Min possible (all parallel) = <b>1 Ω</b><br>• Target <b>4 Ω</b> lies in between ⇒ mixed (series + parallel) combination!</div></div>",
            note: "Students, this is the single most repeated CBSE Electricity question! Always start with a quick instinct check: maximum is eleven ohms, minimum is one ohm, so four ohms must be a mixed combination.",
            speech: "Students, this is one of the most repeated board exam questions. With two, three, and six ohms, all in series gives eleven ohms maximum, and all in parallel gives one ohm minimum. Since four ohms lies in between, it must be a mixed series and parallel connection."
          },
          {
            badge: "Part (a): Combination to get 4 Ω",
            html: "<div class='bb-factor-box'><div>Connect <b>3 Ω and 6 Ω in parallel</b>:</div><div style='margin-top:6px;'>1/Rₚ = 1/3 + 1/6 = 3/6 = 1/2 ⇒ <b>Rₚ = 2 Ω</b></div><div style='margin-top:6px;'>Connect this in <b>series with 2 Ω</b>: R = 2 + 2</div><div style='margin-top:8px;'><span class='bb-ans-pill'>2 Ω + (3 Ω ‖ 6 Ω) = 4 Ω</span></div></div>",
            note: "Pair three ohms and six ohms in parallel to get two ohms, then join the remaining two ohm resistor in series to hit exactly four ohms!",
            speech: "For part a, to obtain four ohms, connect the three ohm and six ohm resistors in parallel. One over three plus one over six equals one half, giving two ohms. Then connect this two ohm block in series with the remaining two ohm resistor. Two plus two equals four ohms."
          },
          {
            badge: "Part (b): Combination to get 1 Ω",
            html: "<div class='bb-factor-box'><div>Target (1 Ω) is <b>smaller</b> than every individual resistor (2 Ω) ⇒ connect <b>all three in parallel</b>:</div><div style='margin-top:6px;'>1/R = 1/2 + 1/3 + 1/6 = (3 + 2 + 1) / 6 = 6 / 6 = 1</div><div style='margin-top:8px;'><span class='bb-ans-pill'>2 Ω ‖ 3 Ω ‖ 6 Ω = 1 Ω</span></div></div>",
            note: "Notice the golden rule: whenever the target resistance is smaller than the smallest given resistor, connect everything in parallel! One-half plus one-third plus one-sixth equals six-sixths, which is one ohm.",
            speech: "For part b, one ohm is smaller than the smallest individual resistor, two ohms, so connect all three in parallel. One over two plus one over three plus one over six equals three plus two plus one over six, which is six over six, equal to one. Thus total resistance is one ohm."
          },
          {
            badge: "Quick exam check tip",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Always draw neat labeled resistor boxes showing the <b>3 Ω ‖ 6 Ω</b> branch clearly before writing the final answer — diagrams make mixed-circuit answers effortless to grade!</div>",
            note: "Draw a quick clear circuit diagram beside your math for guaranteed full marks.",
            speech: "Exam tip: always sketch neat labeled circuit diagrams for both four ohms and one ohm so the examiner awards full marks immediately."
          }
        ] },
      { id: "sc11_q27", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q25. In a laboratory experiment verifying Ohm's law, a student plots potential difference (V) against current (I) for a metallic wire and obtains a straight line through the origin with data points: (0.1 A, 2 V), (0.2 A, 4 V), (0.3 A, 6 V), (0.4 A, 8 V), (0.5 A, 10 V). (i) Calculate the resistance R from the slope of the V–I graph. (ii) What current flows when V = 7 V? (iii) Does the wire obey Ohm's law? State the essential condition. (iv) How would the graph line change if the wire were replaced by a 40 Ω resistor?",
        ans: "<div class='step-line'><b>(i)</b> R = Slope = ΔV / ΔI = (6 − 2) / (0.3 − 0.1) = 4 / 0.2 = <b>20 Ω</b>.</div><div class='step-line'><b>(ii)</b> I = V / R = 7 / 20 = <b>0.35 A</b>.</div><div class='step-line'><b>(iii)</b> <b>Yes</b> — straight line through the origin (V ∝ I). Essential condition: <b>constant temperature</b>.</div><div class='step-line'><b>(iv)</b> The straight line becomes <b>twice as steep</b> (slope doubles from 20 to 40), and current halves for the same voltage.</div><span class='ans-box'>R = 20 Ω • I = 0.35 A • Steeper slope for 40 Ω</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 500 250' width='500' height='250' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Ohm law straight-line V-I graph showing slope equal to resistance 20 ohms'><defs><marker id='ch11g-a' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#0f172a'/></marker></defs><rect x='0' y='0' width='500' height='250' fill='#f8fafc' rx='8'/><text x='130' y='24' font-size='12.5' font-weight='800' fill='#1e293b'>Ohm's Law: V–I Graph (Slope = Resistance R)</text><g stroke='#e2e8f0' stroke-width='1'><line x1='80' y1='173' x2='445' y2='173'/><line x1='80' y1='141' x2='445' y2='141'/><line x1='80' y1='109' x2='445' y2='109'/><line x1='80' y1='77' x2='445' y2='77'/><line x1='80' y1='45' x2='445' y2='45'/><line x1='150' y1='40' x2='150' y2='205'/><line x1='220' y1='40' x2='220' y2='205'/><line x1='290' y1='40' x2='290' y2='205'/><line x1='360' y1='40' x2='360' y2='205'/><line x1='430' y1='40' x2='430' y2='205'/></g><line x1='80' y1='205' x2='462' y2='205' stroke='#0f172a' stroke-width='2' marker-end='url(#ch11g-a)'/><line x1='80' y1='205' x2='80' y2='32' stroke='#0f172a' stroke-width='2' marker-end='url(#ch11g-a)'/><polygon points='150,173 290,173 290,109' fill='#fef3c7' fill-opacity='0.65' stroke='#d97706' stroke-width='1.5' stroke-dasharray='4 3'/><line x1='80' y1='205' x2='445' y2='38' stroke='#2563eb' stroke-width='2.8'/><circle cx='80' cy='205' r='3.5' fill='#1e3a8a'/><circle cx='150' cy='173' r='4.2' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><circle cx='220' cy='141' r='4.2' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><circle cx='290' cy='109' r='4.2' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><circle cx='360' cy='77' r='4.2' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><circle cx='430' cy='45' r='4.2' fill='#dc2626' stroke='#ffffff' stroke-width='1.2'/><text x='64' y='220' font-size='10.5' font-weight='700' fill='#334155'>0</text><text x='140' y='222' font-size='10.5' font-weight='700' fill='#334155'>0.1</text><text x='210' y='222' font-size='10.5' font-weight='700' fill='#334155'>0.2</text><text x='280' y='222' font-size='10.5' font-weight='700' fill='#334155'>0.3</text><text x='350' y='222' font-size='10.5' font-weight='700' fill='#334155'>0.4</text><text x='420' y='222' font-size='10.5' font-weight='700' fill='#334155'>0.5</text><text x='228' y='240' font-size='11.5' font-weight='800' fill='#0f172a'>Current, I (A)</text><text x='59' y='177' font-size='10.5' font-weight='700' fill='#334155'>2</text><text x='59' y='145' font-size='10.5' font-weight='700' fill='#334155'>4</text><text x='59' y='113' font-size='10.5' font-weight='700' fill='#334155'>6</text><text x='59' y='81' font-size='10.5' font-weight='700' fill='#334155'>8</text><text x='53' y='49' font-size='10.5' font-weight='700' fill='#334155'>10</text><text x='18' y='125' font-size='11.5' font-weight='800' fill='#0f172a' transform='rotate(-90 22 125)'>Voltage, V (V)</text><text x='204' y='189' font-size='10.5' font-weight='800' fill='#92400e'>ΔI = 0.2 A</text><text x='296' y='146' font-size='10.5' font-weight='800' fill='#92400e'>ΔV = 4 V</text><rect x='110' y='56' width='166' height='36' rx='6' fill='#dbeafe' stroke='#2563eb' stroke-width='1.2'/><text x='118' y='71' font-size='10.5' font-weight='800' fill='#1e3a8a'>Slope = R = ΔV / ΔI</text><text x='118' y='85' font-size='10.5' font-weight='800' fill='#1e3a8a'>= 4 V / 0.2 A = 20 Ω</text></svg><div class='diagram-cap'>V–I graph for an ohmic metallic conductor at constant temperature. The slope equals the constant resistance R = 20 Ω.</div></div>",
        teacherNote: "Watch the axes! If <b>I is on y-axis</b> and V on x-axis, slope equals <b>1/R</b> (conductance), NOT R!",
        practice: { q: "If a graph plots I (y-axis) vs V (x-axis), what does a steeper line represent?", ans: "<b>Lower resistance</b> (since slope = I/V = 1/R)." },
        steps: [
          {
            badge: "Find R from the slope of V–I graph",
            html: "<div class='bb-factor-box'><div>Pick two points on the line: (0.1 A, 2 V) and (0.3 A, 6 V)</div><div style='margin-top:6px;'>R = Slope = <b>ΔV / ΔI</b> = (6 − 2) / (0.3 − 0.1) = 4 / 0.2</div><div style='margin-top:8px;'><span class='bb-ans-pill'>R = 20 Ω</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Resistance of the metallic wire is 20 Ω.</div>",
            note: "Students, look at the yellow slope triangle on our SVG graph. Rise delta V equals six minus two, which is four volts. Run delta I equals zero point three minus zero point one, which is zero point two amperes. Four divided by zero point two gives twenty ohms!",
            speech: "Students, look at the dashed slope triangle on the graph. Resistance equals change in voltage divided by change in current. Six minus two volts gives four volts, and zero point three minus zero point one amperes gives zero point two amperes. Dividing four by zero point two gives a resistance of twenty ohms."
          },
          {
            badge: "Current at V = 7 V",
            html: "<div class='bb-factor-box'><div>By Ohm's law: I = V / R = 7 / 20</div><div style='margin-top:8px;'><span class='bb-ans-pill'>I = 0.35 A</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> At 7 V, current equals 0.35 A (halfway between 0.3 A at 6 V and 0.4 A at 8 V).</div>",
            note: "Check visually on the graph too! Seven volts sits halfway between six and eight, so current sits halfway between zero point three and zero point four — zero point three five amperes!",
            speech: "Next, find the current when voltage is seven volts. Using Ohm's law, current equals seven divided by twenty, which equals zero point three five amperes."
          },
          {
            badge: "Ohm's law check & condition",
            html: "<div class='bb-factor-box'><div>Straight line through origin ⇒ <b>V ∝ I</b> (ratio V/I = 20 Ω is constant for every reading).</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Yes, ohmic • Condition: Constant temperature</span></div></div>",
            note: "Never forget to write the essential condition: at constant temperature! Heating changes a wire's resistance.",
            speech: "Does this wire obey Ohm's law? Yes, because the graph is a straight line passing through the origin, keeping the ratio of voltage to current constant. The essential condition is that temperature must remain constant."
          },
          {
            badge: "Effect of replacing with 40 Ω",
            html: "<div class='bb-factor-box'><div>Doubling resistance from 20 Ω to 40 Ω doubles the <b>slope (ΔV/ΔI)</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Line becomes twice as steep (I halves)</span></div></div><div class='bb-tip-box'><b>⚠️ Exam Trap:</b> Always check which quantity is on the vertical axis! <b>V on y-axis</b> ⇒ steeper line = higher R. <b>I on y-axis</b> ⇒ steeper line = lower R!</div>",
            note: "Watch that classic axis-swap trap in MCQs! Here voltage is on the y-axis, so a steeper line always means higher resistance.",
            speech: "Finally, replacing the wire with a forty ohm resistor doubles the slope, so the straight line becomes twice as steep on a voltage-versus-current graph, and current halves for the same applied voltage."
          }
        ] },
      { id: "sc11_q28", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q26. A household uses these appliances daily: two 40 W LED bulbs for 5 h each, one 100 W ceiling fan for 10 h, and one 1500 W water geyser for 1 h. (i) Calculate daily energy consumed in kWh. (ii) Calculate total energy consumed in a 30-day month. (iii) Find the electricity bill at ₹6 per unit. (iv) Why must the geyser be connected to a 15 A socket rather than a 5 A socket?",
        ans: "<div class='step-line'><b>(i)</b> Bulbs: 2×40×5 = 400 Wh = 0.4 kWh • Fan: 100×10 = 1000 Wh = 1.0 kWh • Geyser: 1500×1 = 1500 Wh = 1.5 kWh. Total daily = 0.4 + 1.0 + 1.5 = <b>2.9 kWh</b>.</div><div class='step-line'><b>(ii)</b> 30-day total = 2.9 × 30 = <b>87 kWh (units)</b>.</div><div class='step-line'><b>(iii)</b> Bill = 87 × ₹6 = <b>₹522</b>.</div><div class='step-line'><b>(iv)</b> Geyser draws I = 1500 / 220 ≈ <b>6.82 A &gt; 5 A</b>, which would overload/blow a 5 A circuit, so a <b>15 A power socket</b> is needed.</div><span class='ans-box'>2.9 kWh/day • 87 units • ₹522</span>",
        teacherNote: "1 unit of electricity = <b>1 kWh</b>! Check: 0.4 + 1.0 + 1.5 = 2.9 kWh; 2.9 × 30 = 87; 87 × 6 = 522 ✓!",
        practice: { q: "Find the geyser's share of the monthly bill in rupees.", ans: "1.5 × 30 × ₹6 = 45 × ₹6 = <b>₹270</b> (more than half the bill!)." },
        steps: [
          {
            badge: "Calculate daily energy of each appliance",
            html: "<table class='bb-table'><thead><tr><th>Appliance</th><th>Power × Qty × Time</th><th>Wh</th><th>kWh</th></tr></thead><tbody><tr><td>2 LED Bulbs</td><td>2 × 40 W × 5 h</td><td>400 Wh</td><td><b>0.4 kWh</b></td></tr><tr><td>1 Ceiling Fan</td><td>1 × 100 W × 10 h</td><td>1000 Wh</td><td><b>1.0 kWh</b></td></tr><tr><td>1 Water Geyser</td><td>1 × 1500 W × 1 h</td><td>1500 Wh</td><td><b>1.5 kWh</b></td></tr><tr><td colspan='3'><b>Daily Total</b></td><td><b>2.9 kWh</b></td></tr></tbody></table>",
            note: "Students, converting each appliance into watt-hours first and then dividing by one thousand prevents silly decimal mistakes. Add zero point four, one point zero, and one point five to get two point nine kilowatt-hours per day.",
            speech: "Students, calculate each appliance carefully in watt-hours, then divide by one thousand for kilowatt-hours. Two forty watt bulbs for five hours consume four hundred watt-hours, or zero point four kilowatt-hours. One hundred watt fan for ten hours consumes one kilowatt-hour. One thousand five hundred watt geyser for one hour consumes one point five kilowatt-hours. Daily total equals two point nine kilowatt-hours."
          },
          {
            badge: "Monthly energy for 30 days",
            html: "<div class='bb-factor-box'><div>30-day energy = 2.9 kWh/day × 30 days</div><div style='margin-top:8px;'><span class='bb-ans-pill'>87 kWh (87 units)</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Monthly energy consumption = 87 units.</div>",
            note: "Remember: one commercial unit of electricity equals one kilowatt-hour. Two point nine times thirty equals eighty-seven units.",
            speech: "Multiply daily consumption by thirty days. Two point nine times thirty equals eighty-seven kilowatt-hours, which is eighty-seven commercial units of electricity."
          },
          {
            badge: "Calculate the electricity bill",
            html: "<div class='bb-factor-box'><div>Cost = Total units × Rate = 87 × ₹6</div><div style='margin-top:8px;'><span class='bb-ans-pill'>₹522</span></div></div><div class='bb-sub-ans'><b>Answer (iii):</b> Monthly bill = ₹522.</div>",
            note: "Eighty times six is four hundred eighty; seven times six is forty-two; together, five hundred twenty-two rupees!",
            speech: "Now multiply eighty-seven units by six rupees per unit. That gives a monthly electricity bill of five hundred and twenty-two rupees."
          },
          {
            badge: "Why a 15 A socket is required",
            html: "<div class='bb-factor-box'><div>Geyser current on 220 V supply: I = P / V = 1500 / 220 ≈ <b>6.82 A</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>6.82 A &gt; 5 A ⇒ Needs 15 A circuit</span></div></div><div class='bb-tip-box'><b>⚠️ Real-Life Check:</b> Heating appliances (geysers, ACs, ovens, irons) draw high current, so Indian homes always separate <b>5 A lighting</b> and <b>15 A power</b> circuits!</div>",
            note: "Notice how neatly part four checks real-world electrical safety: fifteen hundred divided by two hundred twenty is six point eight two amperes, exceeding a five ampere socket limit!",
            speech: "Finally, calculate the geyser's current using power divided by voltage. Fifteen hundred watts divided by two hundred twenty volts equals about six point eight two amperes. Because this exceeds five amperes, a five ampere socket would overload, so the geyser must use a fifteen ampere power socket."
          }
        ] },

      { id: "sc11_q15", part: "PART E – 5 MARK NUMERICALS", marks: 5, type: "5 Marks (Numerical)", level: "both",
        q: "Q27. An electric iron consumes energy at 840 W and operates for 2 hours every day. Calculate the energy consumed in 30 days (in kWh and joules) and the electricity bill at ₹5 per kWh.",
        ans: "<div class='step-line'>Power P = 840 W = <b>0.84 kW</b>; total time t = 2 × 30 = <b>60 hours</b>.</div><div class='step-line'>Energy (kWh) = P × t = 0.84 × 60 = <b>50.4 kWh (units)</b>.</div><div class='step-line'>Energy (Joules) = 50.4 × 3.6 × 10⁶ = <b>1.8144 × 10⁸ J</b>.</div><div class='step-line'>Bill cost = 50.4 × ₹5 = <b>₹252</b>.</div><span class='ans-box'>50.4 kWh • ₹252</span>",
        teacherNote: "Always convert Watts to <b>kW (÷1000)</b> first for electricity bills!",
        practice: { q: "Find monthly units for a 100 W bulb used 10 h/day for 30 days.", ans: "0.1 × 300 = <b>30 kWh</b>." },
        steps: [
          {
            badge: "Convert power to kW & find total hours",
            html: "<div class='bb-factor-box'><div>• Power: P = 840 W = 840 / 1000 = <b>0.84 kW</b><br>• Total time: t = 2 h/day × 30 days = <b>60 hours</b></div></div>",
            note: "Students, always convert watts into kilowatts by dividing by one thousand before using kilowatt-hours. Also multiply two hours by thirty days to get sixty hours total.",
            speech: "Students, first convert power from watts to kilowatts: eight hundred forty divided by one thousand equals zero point eight four kilowatts. Total operating time for thirty days is two times thirty, which equals sixty hours."
          },
          {
            badge: "Calculate energy in kWh (commercial units)",
            html: "<div class='bb-factor-box'><div>E = P(kW) × t(h) = 0.84 × 60</div><div style='margin-top:8px;'><span class='bb-ans-pill'>50.4 kWh (units)</span></div></div>",
            note: "Zero point eight four times sixty equals eight point four times six, which is fifty point four kilowatt-hours!",
            speech: "Energy in kilowatt-hours equals power in kilowatts times time in hours. Zero point eight four multiplied by sixty gives fifty point four kilowatt-hours, or fifty point four commercial units."
          },
          {
            badge: "Convert kWh into Joules",
            html: "<div class='bb-factor-box'><div>1 kWh = <b>3.6 × 10⁶ J</b></div><div style='margin-top:6px;'>E = 50.4 × 3.6 × 10⁶ = 181.44 × 10⁶ J</div><div style='margin-top:8px;'><span class='bb-ans-pill'>1.8144 × 10⁸ J</span></div></div>",
            note: "Write the final answer in proper scientific notation — shift the decimal two places left and raise the power from ten to the sixth to ten to the eighth.",
            speech: "To convert to joules, multiply fifty point four by three point six times ten to the power six. That equals one hundred eighty-one point four four times ten to the power six, or in scientific notation, one point eight one four four times ten to the power eight joules."
          },
          {
            badge: "Compute total electricity bill",
            html: "<div class='bb-factor-box'><div>Bill = 50.4 units × ₹5 / unit</div><div style='margin-top:8px;'><span class='bb-ans-pill'>₹252</span></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Quick check: 50 × 5 = 250; 0.4 × 5 = 2; total = <b>₹252 ✓</b>!</div>",
            note: "Multiplying fifty point four by five gives exactly two hundred fifty-two rupees.",
            speech: "Finally, multiply fifty point four units by five rupees per unit. The electricity bill is two hundred and fifty-two rupees."
          }
        ] },
      { id: "sc11_q16", part: "PART E – 5 MARK NUMERICALS", marks: 5, type: "5 Marks (Numerical)", level: "both",
        q: "Q28. Derive the equivalent resistance formulas for three resistors R₁, R₂, R₃ connected in (i) series and (ii) parallel.",
        ans: "<div class='step-line'><b>(i) Series:</b> Same current I flows; total voltage V = V₁ + V₂ + V₃.<br>By Ohm's law: IRₛ = IR₁ + IR₂ + IR₃ ⇒ divide by I ⇒ <b>Rₛ = R₁ + R₂ + R₃</b>.</div><div class='step-line'><b>(ii) Parallel:</b> Same voltage V across each; total current I = I₁ + I₂ + I₃.<br>By Ohm's law: V/Rₚ = V/R₁ + V/R₂ + V/R₃ ⇒ divide by V ⇒ <b>1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃</b>.</div><span class='ans-box'>Rₛ = R₁+R₂+R₃ • 1/Rₚ = 1/R₁+1/R₂+1/R₃</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 560 230' width='560' height='230' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Series and Parallel electric circuit diagrams with battery, switch, ammeter, voltmeter, and resistors R1 and R2'><rect x='0' y='0' width='560' height='230' fill='#f8fafc' rx='8'/><rect x='12' y='12' width='258' height='206' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><rect x='290' y='12' width='258' height='206' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='74' y='32' font-size='12' font-weight='800' fill='#1e3a8a'>(a) Series Circuit</text><polyline points='38,76 74,76' fill='none' stroke='#0f172a' stroke-width='2'/><rect x='74' y='68' width='48' height='16' fill='#fef3c7' stroke='#0f172a' stroke-width='1.8'/><text x='91' y='80' font-size='10.5' font-weight='800' fill='#0f172a'>R₁</text><line x1='122' y1='76' x2='156' y2='76' stroke='#0f172a' stroke-width='2'/><rect x='156' y='68' width='48' height='16' fill='#fef3c7' stroke='#0f172a' stroke-width='1.8'/><text x='173' y='80' font-size='10.5' font-weight='800' fill='#0f172a'>R₂</text><polyline points='204,76 244,76 244,186 202,186' fill='none' stroke='#0f172a' stroke-width='2'/><polyline points='38,76 38,118' fill='none' stroke='#0f172a' stroke-width='2'/><circle cx='38' cy='131' r='13' fill='#dbeafe' stroke='#0f172a' stroke-width='1.8'/><text x='34' y='135' font-size='11' font-weight='800' fill='#1e3a8a'>A</text><polyline points='38,144 38,186 118,186' fill='none' stroke='#0f172a' stroke-width='2'/><line x1='118' y1='174' x2='118' y2='198' stroke='#0f172a' stroke-width='2.6'/><line x1='126' y1='180' x2='126' y2='192' stroke='#0f172a' stroke-width='2.6'/><line x1='134' y1='174' x2='134' y2='198' stroke='#0f172a' stroke-width='2.6'/><line x1='142' y1='180' x2='142' y2='192' stroke='#0f172a' stroke-width='2.6'/><line x1='142' y1='186' x2='182' y2='186' stroke='#0f172a' stroke-width='2'/><text x='108' y='173' font-size='9.5' font-weight='700' fill='#0f172a'>+</text><text x='145' y='173' font-size='9.5' font-weight='700' fill='#0f172a'>−</text><circle cx='182' cy='186' r='3' fill='#0f172a'/><circle cx='202' cy='186' r='3' fill='#0f172a'/><text x='187' y='182' font-size='10' font-weight='800' fill='#0f172a'>K</text><polyline points='62,76 62,48 126,48' fill='none' stroke='#059669' stroke-width='1.5'/><polyline points='152,48 218,48 218,76' fill='none' stroke='#059669' stroke-width='1.5'/><circle cx='139' cy='48' r='13' fill='#d1fae5' stroke='#047857' stroke-width='1.6'/><text x='135' y='52' font-size='11' font-weight='800' fill='#064e3b'>V</text><text x='66' y='209' font-size='9.5' font-weight='700' fill='#334155'>Same current I • V = V₁ + V₂</text><text x='176' y='200' font-size='8.5' fill='#64748b'>Switch</text><text x='354' y='32' font-size='12' font-weight='800' fill='#047857'>(b) Parallel Circuit</text><polyline points='316,100 316,118' fill='none' stroke='#0f172a' stroke-width='2'/><circle cx='316' cy='131' r='13' fill='#dbeafe' stroke='#0f172a' stroke-width='1.8'/><text x='312' y='135' font-size='11' font-weight='800' fill='#1e3a8a'>A</text><polyline points='316,144 316,186 396,186' fill='none' stroke='#0f172a' stroke-width='2'/><line x1='396' y1='174' x2='396' y2='198' stroke='#0f172a' stroke-width='2.6'/><line x1='404' y1='180' x2='404' y2='192' stroke='#0f172a' stroke-width='2.6'/><line x1='412' y1='174' x2='412' y2='198' stroke='#0f172a' stroke-width='2.6'/><line x1='420' y1='180' x2='420' y2='192' stroke='#0f172a' stroke-width='2.6'/><line x1='420' y1='186' x2='462' y2='186' stroke='#0f172a' stroke-width='2'/><text x='386' y='173' font-size='9.5' font-weight='700' fill='#0f172a'>+</text><text x='423' y='173' font-size='9.5' font-weight='700' fill='#0f172a'>−</text><circle cx='462' cy='186' r='3' fill='#0f172a'/><circle cx='482' cy='186' r='3' fill='#0f172a'/><text x='467' y='182' font-size='10' font-weight='800' fill='#0f172a'>K</text><polyline points='482,186 520,186 520,100 486,100' fill='none' stroke='#0f172a' stroke-width='2'/><line x1='316' y1='100' x2='350' y2='100' stroke='#0f172a' stroke-width='2'/><circle cx='350' cy='100' r='3' fill='#0f172a'/><circle cx='486' cy='100' r='3' fill='#0f172a'/><polyline points='350,100 350,78 394,78' fill='none' stroke='#0f172a' stroke-width='2'/><rect x='394' y='70' width='48' height='16' fill='#fef3c7' stroke='#0f172a' stroke-width='1.8'/><text x='411' y='82' font-size='10.5' font-weight='800' fill='#0f172a'>R₁</text><polyline points='442,78 486,78 486,100' fill='none' stroke='#0f172a' stroke-width='2'/><polyline points='350,100 350,122 394,122' fill='none' stroke='#0f172a' stroke-width='2'/><rect x='394' y='114' width='48' height='16' fill='#fef3c7' stroke='#0f172a' stroke-width='1.8'/><text x='411' y='126' font-size='10.5' font-weight='800' fill='#0f172a'>R₂</text><polyline points='442,122 486,122 486,100' fill='none' stroke='#0f172a' stroke-width='2'/><polyline points='350,78 350,48 405,48' fill='none' stroke='#059669' stroke-width='1.5'/><polyline points='431,48 486,48 486,78' fill='none' stroke='#059669' stroke-width='1.5'/><circle cx='418' cy='48' r='13' fill='#d1fae5' stroke='#047857' stroke-width='1.6'/><text x='414' y='52' font-size='11' font-weight='800' fill='#064e3b'>V</text><text x='342' y='209' font-size='9.5' font-weight='700' fill='#334155'>Same voltage V • I = I₁ + I₂</text><text x='456' y='200' font-size='8.5' fill='#64748b'>Switch</text></svg><div class='diagram-cap'>Ammeter (A) is always in series; Voltmeter (V) is always in parallel across the resistors. Both show battery and closed switch key (K).</div></div>",
        teacherNote: "Draw neat circuit symbols + mention 'same I' (series) and 'same V' (parallel)!",
        practice: { q: "If two 10 Ω resistors are connected in parallel, find Rₚ.", ans: "10 / 2 = <b>5 Ω</b>." },
        steps: [
          {
            badge: "Derivation (i): Resistors in Series",
            html: "<div class='bb-factor-box'><div>• <b>Same current (I)</b> passes through R₁, R₂, R₃.<br>• Total voltage splits: <b>V = V₁ + V₂ + V₃</b><br>• Apply Ohm's law: IRₛ = IR₁ + IR₂ + IR₃<br>• Cancel common I from both sides:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Rₛ = R₁ + R₂ + R₃</span></div></div>",
            note: "Students, look at the first SVG diagram: in series there is only ONE path, so current I is identical everywhere while voltage divides as V one plus V two plus V three. Cancelling I gives R series equals R one plus R two plus R three.",
            speech: "Students, in a series circuit there is only a single path, so the exact same current flows through every resistor while the total potential difference adds up: V equals V one plus V two plus V three. Substituting Ohm's law gives I R series equals I R one plus I R two plus I R three. Dividing by I gives R series equals R one plus R two plus R three."
          },
          {
            badge: "Derivation (ii): Resistors in Parallel",
            html: "<div class='bb-factor-box'><div>• <b>Same voltage (V)</b> acts across R₁, R₂, R₃.<br>• Total current splits: <b>I = I₁ + I₂ + I₃</b><br>• Apply Ohm's law: V/Rₚ = V/R₁ + V/R₂ + V/R₃<br>• Cancel common V from both sides:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃</span></div></div>",
            note: "Now look at the second SVG diagram: in parallel, every branch connects between the exact same two terminals, so voltage V is identical while current divides! Cancelling V leaves the reciprocal sum.",
            speech: "In a parallel circuit, all resistors share the same two end points, so the potential difference V is identical across each resistor while total current divides: I equals I one plus I two plus I three. Substituting Ohm's law gives V over R parallel equals V over R one plus V over R two plus V over R three. Dividing by V gives one over R parallel equals one over R one plus one over R two plus one over R three."
          },
          {
            badge: "Quick comparison table",
            html: "<table class='bb-table'><thead><tr><th>Quantity</th><th>Series</th><th>Parallel</th></tr></thead><tbody><tr><td>Current (I)</td><td>Same through all</td><td>Splits (I = ΣIᵢ)</td></tr><tr><td>Voltage (V)</td><td>Splits (V = ΣVᵢ)</td><td>Same across all</td></tr><tr><td>Equivalent R</td><td>Larger than largest R</td><td>Smaller than smallest R</td></tr></tbody></table>",
            note: "Commit this three-row table to memory — it solves almost every circuit numerical in seconds!",
            speech: "Compare both combinations cleanly: in series, current stays the same, voltage splits, and total resistance increases. In parallel, voltage stays the same, current splits, and total resistance drops below the smallest resistor."
          },
          {
            badge: "Board exam presentation tip",
            html: "<div class='bb-tip-box'><b>⚠️ Diagram Tip:</b> Always include <b>Ammeter (A) in series</b>, <b>Voltmeter (V) in parallel</b>, battery (+/−), and closed switch key (K) in both derivation diagrams.</div>",
            note: "Examiners deduct half to one mark if ammeter or voltmeter is wired backwards.",
            speech: "Remember in the exam to always wire the ammeter in series and the voltmeter in parallel across the resistors in both diagrams."
          }
        ] },
      { id: "sc11_q29", part: "PART E – 5 MARK NUMERICALS", marks: 5, type: "5 Marks", level: "both",
        q: "Q29. Two resistors R₁ = 4 Ω and R₂ = 8 Ω are connected across a 12 V battery, first in series and then in parallel. Compare for both cases: (i) equivalent resistance, (ii) total current, (iii) power consumed, (iv) heat produced in 10 s, and (v) state which combination produces more heat at the same voltage and why.",
        ans: "<div class='step-line'><b>Series:</b> Rₛ = 4 + 8 = <b>12 Ω</b> • Iₛ = 12/12 = <b>1 A</b> • Pₛ = V²/Rₛ = 144/12 = <b>12 W</b> • Hₛ = 12 × 10 = <b>120 J</b>.</div><div class='step-line'><b>Parallel:</b> 1/Rₚ = 1/4 + 1/8 = 3/8 ⇒ Rₚ = <b>8/3 ≈ 2.67 Ω</b> • Iₚ = 12/(8/3) = <b>4.5 A</b> • Pₚ = 144/(8/3) = <b>54 W</b> • Hₚ = 54 × 10 = <b>540 J</b>.</div><div class='step-line'><b>(v)</b> <b>Parallel</b> produces <b>4.5× more heat</b> (540 J vs 120 J) because at constant voltage V, <b>H = (V²/R)t ∝ 1/R</b> — lower resistance draws much higher current!</div><span class='ans-box'>Series: 120 J • Parallel: 540 J (4.5× more)</span>",
        teacherNote: "Classic HOTS distinction! At <b>same current I</b>, H ∝ R (series hotter); at <b>same voltage V</b>, H ∝ 1/R (parallel hotter)!",
        practice: { q: "Find the ratio Hₚ : Hₛ above.", ans: "540 : 120 = <b>9 : 2 (or 4.5 : 1)</b>." },
        steps: [
          {
            badge: "Series calculations (4 Ω + 8 Ω on 12 V)",
            html: "<div class='bb-factor-box'><div>• Rₛ = 4 + 8 = <b>12 Ω</b><br>• Iₛ = V / Rₛ = 12 / 12 = <b>1 A</b><br>• Pₛ = V² / Rₛ = 144 / 12 = <b>12 W</b> (check: VI = 12 × 1 = 12 W ✓)<br>• Hₛ = Pₛ × t = 12 × 10 = <b>120 J</b></div></div>",
            note: "Students, solve series first — the numbers are super clean! Resistance is twelve ohms, current is one ampere, power is twelve watts, and heat in ten seconds is one hundred twenty joules.",
            speech: "Students, first solve the series case. R series equals four plus eight, which is twelve ohms. Current equals twelve divided by twelve, giving one ampere. Power equals twelve times one, which is twelve watts. Heat produced in ten seconds equals twelve times ten, giving one hundred twenty joules."
          },
          {
            badge: "Parallel calculations (4 Ω ‖ 8 Ω on 12 V)",
            html: "<div class='bb-factor-box'><div>• 1/Rₚ = 1/4 + 1/8 = 3/8 ⇒ <b>Rₚ = 8/3 ≈ 2.67 Ω</b><br>• Iₚ = 12 ÷ (8/3) = 36 / 8 = <b>4.5 A</b><br>• Pₚ = V × Iₚ = 12 × 4.5 = <b>54 W</b><br>• Hₚ = Pₚ × t = 54 × 10 = <b>540 J</b></div></div>",
            note: "Keeping R parallel as the exact fraction eight over three makes current an exact four point five amperes! Power is twelve times four point five equals fifty-four watts, and heat in ten seconds is five hundred forty joules.",
            speech: "Now solve the parallel case using exact fractions. One over R parallel equals one over four plus one over eight, giving three over eight, so R parallel equals eight over three ohms, about two point six seven ohms. Current equals twelve divided by eight over three, which is four point five amperes. Power equals twelve times four point five, giving fifty-four watts, and heat in ten seconds equals five hundred forty joules."
          },
          {
            badge: "Side-by-side comparison table",
            html: "<table class='bb-table'><thead><tr><th>Quantity</th><th>Series</th><th>Parallel</th></tr></thead><tbody><tr><td>Equivalent R</td><td>12 Ω</td><td>2.67 Ω (8/3 Ω)</td></tr><tr><td>Total Current (I)</td><td>1 A</td><td>4.5 A</td></tr><tr><td>Power (P)</td><td>12 W</td><td>54 W</td></tr><tr><td>Heat in 10 s (H)</td><td><b>120 J</b></td><td><b>540 J</b></td></tr></tbody></table>",
            note: "Putting both cases in a neat table highlights how dramatically resistance drops and current spikes in parallel.",
            speech: "Look at the comparison table: series has twelve ohms, one ampere, twelve watts, and one hundred twenty joules. Parallel has two point six seven ohms, four point five amperes, fifty-four watts, and five hundred forty joules."
          },
          {
            badge: "Why parallel produces more heat at constant V",
            html: "<div class='bb-factor-box'><div>At the <b>same supply voltage V</b>, use <b>H = (V² / R) × t</b> ⇒ <b>H ∝ 1 / R</b>. Since Rₚ &lt; Rₛ, parallel produces <b>4.5 times more heat</b> (540 / 120 = 9/2).</div></div><div class='bb-tip-box'><b>⚠️ HOTS Rule:</b> Same <b>I</b> ⇒ use H = I²Rt (H ∝ R). Same <b>V</b> ⇒ use H = (V²/R)t (H ∝ 1/R)!</div>",
            note: "This single HOTS distinction saves students countless marks in Board exams!",
            speech: "Finally, parallel produces four point five times more heat at the same supply voltage because heat equals voltage squared over resistance times time. Since voltage is fixed, lower resistance draws higher current and releases much more heat."
          }
        ] },
      { id: "sc11_q30", part: "PART E – 5 MARK NUMERICALS", marks: 5, type: "5 Marks", level: "both",
        q: "Q30. Explain three practical applications of Joule's heating effect (H = I²Rt): (i) electric heater/iron, (ii) incandescent electric bulb, and (iii) electric fuse. Also solve: an electric oven rated 2 kW operates on a 220 V domestic circuit with a 5 A current rating — what result do you expect and what precaution is needed?",
        ans: "<div class='step-line'><b>(i) Electric heater/iron:</b> Uses <b>nichrome</b> alloy coil — high resistivity generates large heat and it does not oxidise easily even when red-hot.</div><div class='step-line'><b>(ii) Electric bulb:</b> Uses thin <b>tungsten</b> filament (high melting point <b>3380°C</b>) inside a glass bulb filled with unreactive <b>Ar / N₂</b> gas so it glows white-hot without melting or burning.</div><div class='step-line'><b>(iii) Electric fuse:</b> Low melting point alloy wire (Sn-Pb) connected in <b>series on the live wire</b>; melts and breaks the circuit during short-circuit or overload.</div><div class='step-line'><b>Oven calculation:</b> P = 2 kW = 2000 W, V = 220 V ⇒ I = P / V = 2000 / 220 ≈ <b>9.09 A</b>. Since 9.09 A &gt; 5 A, the circuit will <b>overload and the 5 A fuse will blow</b>. Precaution: connect oven to a <b>15 A power circuit</b> (with proper fuse/MCB).</div><span class='ans-box'>Nichrome • Tungsten • Fuse • I = 9.09 A (&gt; 5 A → fuse blows)</span>",
        teacherNote: "Exact NCERT Ch 11 Exercise Q18 numerical! Always convert <b>2 kW → 2000 W</b> first!",
        practice: { q: "Why should a blown fuse never be replaced with thick copper wire?", ans: "Copper has a high melting point and low R — it will <b>not melt</b> during short-circuit, risking fire!" },
        steps: [
          {
            badge: "Applications (i) Heater & (ii) Bulb",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>(i) Heater / Iron (Nichrome alloy):</b> Very high resistivity → high heat (H = I²Rt); does <b>not oxidise/burn</b> at red heat.</div><div class='bb-detail-line'><b>(ii) Electric bulb (Tungsten filament):</b> Melting point <b>3380°C</b> + high R; bulb filled with unreactive <b>N₂ / Ar gas</b> to extend filament life.</div></div></div>",
            note: "Students, always pair the material name with its exact two physical properties: nichrome (high resistivity + resists oxidation), tungsten (high melting point + inert gas).",
            speech: "Students, remember the exact materials and properties. First, electric heaters and irons use nichrome alloy because it has high resistivity and does not oxidise easily at red heat. Second, incandescent bulbs use a tungsten filament because tungsten has a melting point of three thousand three hundred eighty degrees Celsius, sealed inside unreactive argon or nitrogen gas."
          },
          {
            badge: "Application (iii): Electric fuse",
            html: "<div class='bb-factor-box'><div>Safety device made of an alloy (tin-lead) with a <b>low melting point</b>, connected strictly in <b>series on the live wire</b>. If current exceeds the safe rating, H = I²Rt melts the wire and <b>breaks the circuit</b> instantly.</div></div>",
            note: "Never miss mentioning 'series on the live wire' — fuses must cut off the high-potential live supply immediately.",
            speech: "Third, the electric fuse is a safety device made of a low melting point tin-lead alloy placed in series with the live wire. During short-circuiting or overloading, excess current melts the fuse wire and breaks the circuit safely."
          },
          {
            badge: "Solve the 2 kW oven current",
            html: "<div class='bb-factor-box'><div>Convert P to Watts: 2 kW = <b>2000 W</b>; V = 220 V</div><div style='margin-top:6px;'>I = P / V = 2000 / 220 = 100 / 11 ≈ <b>9.09 A</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>I = 9.09 A &gt; 5 A circuit rating!</span></div></div>",
            note: "Always convert kilowatts to watts first! Two thousand divided by two hundred twenty equals about nine point zero nine amperes.",
            speech: "Now calculate the oven's current. Convert two kilowatts to two thousand watts. Dividing two thousand by two hundred twenty volts gives nine point zero nine amperes, which is well above the five ampere rating of the circuit."
          },
          {
            badge: "Expected result and safety precaution",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Expected result:</b> Circuit <b>overloads</b>, wires overheat, and the <b>5 A fuse melts (blows)</b> disconnecting the oven.</div><div class='bb-detail-line'><b>Precaution:</b> Plug the 2 kW oven into a dedicated <b>15 A power circuit</b> protected by a 10 A or 15 A fuse/MCB.</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> This is a direct NCERT textbook numerical — always conclude with BOTH 'fuse blows' and 'use a 15 A circuit'!</div>",
            note: "State both the consequence (overloading / fuse melts) and the practical fix (use a fifteen ampere power circuit).",
            speech: "Because nine point zero nine amperes exceeds five amperes, the circuit will overload and the five ampere fuse will blow. The safe precaution is to connect the oven to a fifteen ampere power circuit fitted with a suitable fuse or circuit breaker."
          }
        ] }
    ],
    mcqs: [
      { q: "SI unit of electric current is:", options: ["Volt", "Ohm", "Ampere", "Coulomb"], ans: 2, exp: "1 A = 1 C/s." },
      { q: "1 kWh equals:", options: ["3.6 × 10⁵ J", "3.6 × 10⁶ J", "3600 J", "1000 J"], ans: 1, exp: "1000 W × 3600 s = 3.6 × 10⁶ J." },
      { q: "SI unit of resistivity is:", options: ["Ω", "Ω/m", "Ω·m", "m/Ω"], ans: 2, exp: "ρ = RA/L ⇒ Ω·m." },
      { q: "Instrument used to measure current is:", options: ["Voltmeter", "Ammeter", "Galvanometer", "Rheostat"], ans: 1, exp: "Connected in series." },
      { q: "Five resistors of 1/5 Ω each in series give:", options: ["1/25 Ω", "1 Ω", "5 Ω", "25 Ω"], ans: 1, exp: "5 × (1/5) = 1 Ω." },
      { q: "Minimum resistance from five 1/5 Ω resistors is:", options: ["1/25 Ω", "1 Ω", "5 Ω", "1/5 Ω"], ans: 0, exp: "Parallel: (1/5) ÷ 5 = 1/25 Ω." },
      { q: "Heating elements are made of nichrome because:", options: ["Low resistivity", "High resistivity & resists oxidation", "Low melting point", "Cheap plastic"], ans: 1, exp: "High ρ produces heat without burning." },
      { q: "A 100 W, 220 V bulb uses how much power at 110 V?", options: ["100 W", "50 W", "25 W", "200 W"], ans: 2, exp: "P ∝ V² → half voltage gives 1/4th power = 25 W." },
      { q: "Which formula does NOT represent electrical power?", options: ["I²R", "IR²", "VI", "V²/R"], ans: 1, exp: "IR² is incorrect." },
      { q: "A stretched wire doubled in length has resistance:", options: ["2R", "4R", "R/2", "R/4"], ans: 1, exp: "R′ = n²R = 4R." },
      { q: "How much work is done in moving a charge of 3 C across a potential difference of 10 V?", options: ["3.33 J", "13 J", "30 J", "0.3 J"], ans: 2, exp: "W = V × Q = 10 × 3 = 30 J." },
      { q: "Three identical resistors of 6 Ω each connected in parallel give an equivalent resistance of:", options: ["18 Ω", "6 Ω", "3 Ω", "2 Ω"], ans: 3, exp: "Rₚ = 6 / 3 = 2 Ω." },
      { q: "The slope of a V (y-axis) versus I (x-axis) graph for an ohmic conductor equals:", options: ["Charge", "Resistance (R)", "Power (P)", "Resistivity (ρ)"], ans: 1, exp: "Slope = ΔV / ΔI = R." },
      { q: "Assertion (A): The connecting cord of an electric heater does not glow while the heating element glows bright red. Reason (R): Both carry the same current in series, and the heating element has much higher resistance than the copper cord.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 0, exp: "By H = I²Rt with identical I, higher R produces much more heat." },
      { q: "Assertion (A): The resistivity of a copper wire doubles when its length is doubled. Reason (R): Resistivity depends only on the nature of the material and temperature, not on length or cross-sectional area.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 3, exp: "Resistance doubles, NOT resistivity — A is false and R is true." }
    ]
  }
]);
