/* ============================================================================
   CBSE Class 10 Science (Code 086, NCERT 2026–27) — Ch 13: Our Environment
   ============================================================================ */
window.CBSE10_SCIENCE_CHAPTERS = (window.CBSE10_SCIENCE_CHAPTERS || []).concat([
  {
    num: 13, id: "s10_ch13", subject: "science",
    unit: "Unit V: Environment", unitMarks: 5,
    title: "Our Environment",
    summary: "Ecosystem components (biotic & abiotic), food chains & webs, 10% energy law, unidirectional energy flow, biological magnification, ozone depletion (CFCs), and biodegradable vs non-biodegradable waste.",
    deletedNote: "Full chapter included in CBSE Class 10 Science (Code 086, 2026–27). Note: Old NCERT Ch 14 (Sources of Energy) is deleted, and old Ch 16 (Management of Natural Resources) is for internal assessment only — NOT in the Board Exam.",
    formulas: [
      { title: "Ecosystem Components", expr: "Biotic (living) + Abiotic (temperature, water, soil, light, wind)" },
      { title: "10% Energy Law (Lindeman)", expr: "Only 10% energy passes to the next trophic level (90% lost as heat/life)" },
      { title: "Unidirectional Energy Flow", expr: "Sun (1%) → Producers → Primary → Secondary → Tertiary consumers" },
      { title: "Ozone Formation (Stratosphere)", expr: "O₂ → O + O (UV)  •  O + O₂ → O₃ (Ozone)" },
      { title: "Main Ozone Depleters", expr: "CFCs (Chlorofluorocarbons — refrigerators, ACs, aerosols)" }
    ],
    revisionTable: [
      { topic: "Sunlight captured by plants", rule: "Only ~1% of solar energy falling on leaves becomes food energy" },
      { topic: "Max trophic levels", rule: "Usually 3–4 levels (too little energy remains beyond 4th level)" },
      { topic: "Biological magnification", rule: "Harmful chemicals (DDT) build up MOST at the TOP trophic level (humans)" },
      { topic: "Decomposers", rule: "Bacteria & fungi — clean environment & recycle nutrients to soil" },
      { topic: "Ozone shield", rule: "Blocks harmful UV radiation (prevents skin cancer & cataracts)" },
      { topic: "UNEP 1987 agreement", rule: "Froze CFC production worldwide at 1986 levels" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark", count: "8 Qs (incl. 2 Assertion–Reason ✓)" },
      { type: "PART B – 2 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART C – 3 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART D – 4 Marks (Case Study)", count: "4 Qs (Included ✓)" },
      { type: "PART E – 5 Marks (Long Answer)", count: "4 Qs (Included ✓)" }
    ],
    questions: [
      { id: "sc13_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Why is flow of energy in a food chain always unidirectional?",
        ans: "<div class='step-line'>Energy captured by autotrophs does <b>not revert</b> to solar input, and energy passed to consumers cannot return to lower levels — it moves strictly from <b>producers → herbivores → carnivores</b>.</div><span class='ans-box'>Cannot revert to previous level / Sun</span>",
        teacherNote: "Compare: Energy flow = <b>unidirectional</b>; Nutrient/material flow = <b>cyclic</b>!",
        practice: { q: "What % of sunlight falling on green leaves is converted into food energy?", ans: "About <b>1%</b>." },
        steps: [{ badge: "Reason", html: "Energy cannot go backward to lower levels or Sun." }] },
      { id: "sc13_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. What is the role of decomposers in an ecosystem?",
        ans: "<div class='step-line'>Bacteria and fungi break down dead remains and wastes into simple inorganic substances that <b>replenish soil nutrients</b> and naturally clean the environment.</div><span class='ans-box'>Recycle nutrients &amp; clean environment</span>",
        teacherNote: "Without decomposers, garbage/dead bodies would pile up and soil would lose fertility!",
        practice: { q: "Give two examples of decomposers.", ans: "<b>Bacteria</b> and <b>Fungi</b>." },
        steps: [{ badge: "Role", html: "Natural replenishment + waste breakdown." }] },
      { id: "sc13_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. What is biological magnification?",
        ans: "<div class='step-line'>Progressive accumulation of <b>non-biodegradable toxic chemicals</b> (like pesticides/DDT) at each higher trophic level of a food chain. <b>Humans</b> (top level) receive the highest concentration.</div><span class='ans-box'>Toxins concentrate most at top level</span>",
        teacherNote: "Washing fruits helps on the surface, but absorbed internal pesticides cannot be washed off!",
        practice: { q: "Which level gets the maximum pesticide in: Grass → Deer → Lion?", ans: "<b>Lion</b> (top trophic level)." },
        steps: [{ badge: "Trend", html: "Low in producers → highest in top carnivores/humans." }] },
      { id: "sc13_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Name the synthetic chemicals responsible for depletion of the ozone layer.",
        ans: "<div class='step-line'><b>Chlorofluorocarbons (CFCs)</b>, earlier widely used in refrigerators, air conditioners, and aerosol sprays.</div><span class='ans-box'>CFCs (Chlorofluorocarbons)</span>",
        teacherNote: "Note: Ozone is deadly <b>poison at ground level</b>, yet a lifesaving UV shield in the <b>stratosphere</b>!",
        practice: { q: "Which harmful radiation is blocked by the ozone layer?", ans: "<b>Ultraviolet (UV) radiation</b>." },
        steps: [{ badge: "Chemical", html: "<b>CFCs</b> destroy stratospheric O₃." }] },
      { id: "sc13_q17", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. Why are green plants and certain blue-green algae called producers?",
        ans: "<div class='step-line'>They capture solar energy and prepare organic food (sugar/starch) from inorganic CO₂ and H₂O through <b>photosynthesis</b>, forming the base (T1) of every food chain.</div><span class='ans-box'>Make food via photosynthesis (autotrophs)</span>",
        teacherNote: "All heterotrophs (herbivores, carnivores, omnivores) depend directly or indirectly on producers!",
        practice: { q: "Which trophic level do producers always occupy?", ans: "<b>First trophic level (T1)</b>." },
        steps: [{ badge: "Reason", html: "Convert solar energy → chemical food energy (photosynthesis)." }] },
      { id: "sc13_q18", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Write the chemical formula of ozone and name the atmospheric layer containing the protective ozone shield.",
        ans: "<div class='step-line'>Chemical formula: <b>O₃</b> (triatomic oxygen molecule). Layer: <b>Stratosphere</b> (higher levels of the atmosphere).</div><span class='ans-box'>O₃ • Stratosphere</span>",
        teacherNote: "Remember: oxygen we breathe = O₂; protective shield = O₃!",
        practice: { q: "Which radiation splits O₂ into free oxygen atoms (O)?", ans: "High-energy <b>UV (ultraviolet) radiation</b>." },
        steps: [{ badge: "Fact", html: "Formula = <b>O₃</b>; Layer = <b>Stratosphere</b>." }] },
      { id: "sc13_q19", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q7. <b>Assertion (A):</b> A food chain generally has only three or four trophic levels.<br><b>Reason (R):</b> Only about 10% of the energy at each trophic level passes to the next level, leaving very little usable energy beyond the fourth level.",
        ans: "<div class='step-line'>• <b>Assertion (A) is TRUE:</b> Most food chains stop at T3 or T4.</div><div class='step-line'>• <b>Reason (R) is TRUE</b> and directly explains why longer food chains cannot be supported.</div><span class='ans-box'>Option (a): Both A and R are true, and R is the correct explanation of A</span>",
        teacherNote: "Always pair the '3–4 trophic levels' fact with the '<b>10% law</b>'!",
        practice: { q: "How much energy is lost as heat/life processes at each step?", ans: "About <b>90%</b>." },
        steps: [{ badge: "Evaluate A & R", html: "A = True; R = True (10% law limits levels)." }, { badge: "Option", html: "<b>(a)</b> R correctly explains A." }] },
      { id: "sc13_q20", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q8. <b>Assertion (A):</b> Biological magnification of non-biodegradable pesticides is lowest in humans.<br><b>Reason (R):</b> Non-biodegradable chemicals like DDT cannot be broken down or excreted easily and accumulate progressively up the food chain.",
        ans: "<div class='step-line'>• <b>Assertion (A) is FALSE:</b> Humans sit at the <b>top trophic level</b> of most food chains, so pesticide concentration is <b>highest</b> (not lowest) in humans.</div><div class='step-line'>• <b>Reason (R) is TRUE:</b> Persistent chemicals accumulate progressively at higher levels.</div><span class='ans-box'>Option (d): A is false, but R is true</span>",
        teacherNote: "Energy <b>decreases</b> upward (10% law), whereas toxins <b>increase</b> upward (biomagnification)!",
        practice: { q: "In Water → Algae → Fish → Bird, which organism has maximum DDT?", ans: "<b>Bird</b> (top trophic level)." },
        steps: [{ badge: "Evaluate A & R", html: "A = False (highest in humans); R = True." }, { badge: "Option", html: "<b>(d)</b> A is false, R is true." }] },

      { id: "sc13_q05", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q9. In a food chain Grass → Grasshopper → Frog → Snake, if grass has 10,000 J of energy, how much reaches the snake?",
        ans: "<div class='step-line'>By the <b>10% law</b>:<br>Grass = 10,000 J → Grasshopper = 1,000 J → Frog = 100 J → Snake = <b>10 J</b>.</div><span class='ans-box'>10 J reaches the snake</span>",
        visualHtml: "<div class='cs-stack-board'><div class='cs-stack-title'>10% Energy Law Pyramid (Grass → Snake)</div><div class='cs-stack-items'><span class='cs-book sci'><b>10,000 J</b><small>T1: Grass</small></span><span class='cs-book mat'><b>1,000 J</b><small>T2: Grasshopper</small></span><span class='cs-book eng'><b>100 J</b><small>T3: Frog</small></span><span class='cs-book' style='background:#fce7f3;border-color:#ec4899;color:#831843;'><b>10 J</b><small>T4: Snake</small></span></div><div class='cs-stack-foot'>90% lost as heat/life processes at every step!</div></div>",
        teacherNote: "Watch the question direction! Moving UP divides by 10; moving DOWN multiplies by 10!",
        practice: { q: "If a lion (T3) gets 50 J, how much energy was in producers (T1)?", ans: "50 × 10 × 10 = <b>5,000 J</b>." },
        steps: [{ badge: "10% Rule", html: "10,000 → 1,000 → 100 → <b>10 J</b>." }] },
      { id: "sc13_q06", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q10. Why does a food chain generally have only 3 or 4 trophic levels?",
        ans: "<div class='step-line'>Because <b>90% of energy is lost</b> as heat and life activities at each step, only 10% transfers upward. After 3–4 levels, <b>very little usable energy</b> remains to sustain another trophic level.</div><span class='ans-box'>90% lost per step → too little left after T4</span>",
        teacherNote: "Exact tie-in to the 10% Law!",
        practice: { q: "How much energy is lost between two consecutive trophic levels?", ans: "About <b>90%</b>." },
        steps: [{ badge: "Reason", html: "10% rule leaves negligible energy beyond 4th level." }] },
      { id: "sc13_q07", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. How is ozone formed in the upper atmosphere? Why is it essential for life on Earth?",
        ans: "<div class='step-line'>High-energy UV splits O₂ into free oxygen atoms, which combine with O₂:<br><b>O₂ → O + O</b> (UV)  and  <b>O + O₂ → O₃</b></div><div class='step-line'>Essential because it shields Earth from harmful <b>UV rays</b> that cause <b>skin cancer</b>, cataracts, and crop damage.</div><span class='ans-box'>O₂ + O → O₃ • Blocks UV (skin cancer)</span>",
        teacherNote: "Include both equations for full 2/2!",
        practice: { q: "In which atmospheric layer is the protective ozone layer found?", ans: "<b>Stratosphere</b>." },
        steps: [{ badge: "Equations", html: "O₂ → O + O; O + O₂ → O₃." }] },
      { id: "sc13_q08", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Why does a natural pond or forest not need to be cleaned like an aquarium?",
        ans: "<div class='step-line'>A pond/forest is a <b>self-sustaining natural ecosystem</b> with abundant <b>decomposers</b> (bacteria, fungi) that break down dead matter and recycle nutrients. An aquarium is an artificial, incomplete ecosystem lacking sufficient decomposers.</div><span class='ans-box'>Pond has decomposers; aquarium does not</span>",
        teacherNote: "Classify ecosystems cleanly: Natural (forest, pond, lake) vs Artificial (aquarium, garden, crop field).",
        practice: { q: "Give two examples of artificial (man-made) ecosystems.", ans: "<b>Aquarium, Crop field, Garden</b>." },
        steps: [{ badge: "Compare", html: "Self-sustaining decomposers vs incomplete man-made tank." }] },
      { id: "sc13_q21", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. In the food chain Plants → Mice → Snakes → Hawks, if hawks receive 500 J of energy, how much energy was available at (i) the herbivore level (mice) and (ii) the producer level (plants)?",
        ans: "<div class='step-line'>Moving <b>downward</b> multiplies energy by <b>10</b> at each step:</div><div class='step-line'>Hawks (T4) = 500 J → Snakes (T3) = 5,000 J → <b>Mice (T2) = 50,000 J</b> → <b>Plants (T1) = 5,00,000 J (5 × 10⁵ J)</b>.</div><span class='ans-box'>Mice: 50,000 J • Plants: 5,00,000 J</span>",
        teacherNote: "Reverse check: 5,00,000 → 50,000 → 5,000 → 500 J ✓! Always count the arrows carefully.",
        practice: { q: "If snakes (T3) have 200 J, how much energy did plants (T1) hold?", ans: "200 × 10 × 10 = <b>20,000 J</b>." },
        steps: [{ badge: "Reverse 10% Law", html: "500 → 5,000 → <b>50,000 J</b> → <b>5,00,000 J</b>." }] },
      { id: "sc13_q22", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Why are some waste substances biodegradable while others are non-biodegradable?",
        ans: "<div class='step-line'><b>Enzymes are specific in their action</b> — a particular enzyme breaks down only a specific type of substance.</div><div class='step-line'>Decomposers (bacteria/fungi) have enzymes to digest natural organic matter (vegetable peels, paper), but lack enzymes to break down synthetic man-made materials (<b>plastics, glass, DDT</b>), making them non-biodegradable.</div><span class='ans-box'>Specificity of microbial enzymes</span>",
        teacherNote: "Keyword to underline: <b>'Enzymes are specific in their action'</b> — direct NCERT line!",
        practice: { q: "Name one non-biodegradable chemical that enters human food grains.", ans: "<b>DDT</b> (or chemical pesticides)." },
        steps: [{ badge: "Keyword", html: "Microbial enzymes are specific — cannot digest synthetic plastics." }] },
      { id: "sc13_q23", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. How does ground-level ozone differ from stratospheric ozone in its effect on living beings?",
        ans: "<div class='step-line'>• <b>Ground-level (tropospheric) ozone:</b> A <b>deadly poison</b> / harmful air pollutant that damages lungs, eyes, and crops.</div><div class='step-line'>• <b>Stratospheric (upper-atmosphere) ozone:</b> A vital <b>protective shield</b> absorbing harmful solar <b>UV radiation</b> (preventing skin cancer and cataracts).</div><span class='ans-box'>Ground: Poison • Stratosphere: UV Shield</span>",
        teacherNote: "One molecule (O₃) — deadly at ground level, lifesaving high up!",
        practice: { q: "Expand the term CFC.", ans: "<b>Chlorofluorocarbon</b>." },
        steps: [{ badge: "Contrast", html: "Troposphere: poison/pollutant. Stratosphere: protective UV shield." }] },

      { id: "sc13_q09", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q16. Distinguish between biodegradable and non-biodegradable wastes with two examples and one environmental impact of each.",
        ans: "<div class='step-line'><b>Biodegradable:</b> Broken down naturally by microbial enzymes (e.g. vegetable peels, paper, cotton). Impact: brief foul smell/flies if dumped openly, but turns into useful compost.</div><div class='step-line'><b>Non-biodegradable:</b> Cannot be broken down by microbes (e.g. plastic bags, glass, DDT). Impact: persists for centuries, clogs drains, pollutes soil/water, causes <b>biomagnification</b>.</div><span class='ans-box'>Microbes decompose vs Persist &amp; biomagnify</span>",
        teacherNote: "Enzymes are <b>specific in action</b> — that's why microbes cannot digest plastics!",
        practice: { q: "Why can't bacteria decompose plastic?", ans: "Bacteria lack the <b>specific enzymes</b> needed to break down plastic polymers." },
        steps: [{ badge: "Compare", html: "Decomposed by enzymes vs persists/biomagnifies." }] },
      { id: "sc13_q10", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q17. Differentiate between a food chain and a food web (3 points).",
        ans: "<div class='step-line'><b>Food chain:</b> Linear single pathway • Each organism feeds on one fixed level • Less stable if one species disappears.</div><div class='step-line'><b>Food web:</b> Network of interconnected food chains • Organisms have multiple food sources • <b>More stable</b> ecosystem.</div><span class='ans-box'>Linear vs Interconnected network</span>",
        teacherNote: "Removing all organisms at one trophic level severely disrupts a simple food chain!",
        practice: { q: "If all frogs vanish from Grass → Grasshopper → Frog → Snake, what happens?", ans: "Grasshoppers increase (eat grass); snakes decrease (starve)." },
        steps: [{ badge: "3 Points", html: "Pathway, food choices, stability." }] },
      { id: "sc13_q11", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q18. State three eco-friendly practices to manage household and school waste effectively.",
        ans: "<div class='step-line'>1. <b>Segregate waste</b> at source (green bin: biodegradable; blue bin: recyclable/non-biodegradable).<br>2. <b>Compost</b> kitchen peels into organic manure.<br>3. Replace disposable plastics with <b>cloth bags, steel bottles, and paper/kulhad cups</b> (Follow 3R: Reduce, Reuse, Recycle).</div><span class='ans-box'>Segregate • Compost • Reduce single-use plastic</span>",
        teacherNote: "Mention <b>green vs blue bins</b> and <b>Reduce, Reuse, Recycle</b>!",
        practice: { q: "Which is better for environment: disposable plastic cups or kulhads/paper cups?", ans: "<b>Paper cups</b> (biodegradable; kulhads strip fertile topsoil if made in billions!)." },
        steps: [{ badge: "Actions", html: "Segregate bins, compost, cloth/steel reuse." }] },
      { id: "sc13_q12", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q19. What damage occurs to the ozone layer? What global step was taken in 1987 to protect it?",
        ans: "<div class='step-line'>In the 1980s, sharp ozone thinning (ozone hole) was linked to <b>CFCs</b> from refrigerants &amp; sprays, raising UV exposure (skin cancer, cataracts, harmed phytoplankton).</div><div class='step-line'>In <b>1987</b>, the <b>United Nations Environment Programme (UNEP)</b> forged an agreement to <b>freeze CFC production at 1986 levels</b> worldwide (mandatory CFC-free refrigerators).</div><span class='ans-box'>UNEP (1987): Freeze CFCs at 1986 levels</span>",
        teacherNote: "Exact year check: <b>UNEP agreement = 1987</b> (frozen at 1986 levels)!",
        practice: { q: "Expand CFC and UNEP.", ans: "<b>Chlorofluorocarbon</b>; <b>United Nations Environment Programme</b>." },
        steps: [{ badge: "Step Taken", html: "1987 UNEP agreement froze CFCs." }] },
      { id: "sc13_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q20. What will happen if we kill all organisms in one trophic level — for example, all deer (herbivores) in the forest food chain Grass → Deer → Lion? Give three ecological consequences.",
        ans: "<div class='step-line'>1. <b>Producers (grass):</b> Without grazing, grass and shrubs <b>overgrow uncontrollably</b> and compete for light/space.</div><div class='step-line'>2. <b>Carnivores (lions):</b> Deprived of their food source, lions <b>starve, decline sharply, or die out / migrate</b>.</div><div class='step-line'>3. <b>Ecosystem imbalance:</b> Energy transfer stops beyond T1, collapsing the entire food chain and reducing biodiversity.</div><span class='ans-box'>Grass overgrows • Lions starve • Balance collapses</span>",
        teacherNote: "Always cover BOTH adjacent levels: the level <b>below</b> (spikes) AND the level <b>above</b> (crashes)!",
        practice: { q: "What happens if all lions (T3) are removed from Grass → Deer → Lion?", ans: "Deer population explodes → overgrazes grass → turns area barren (desertification)." },
        steps: [{ badge: "Chain Impact", html: "Below level (grass) increases; above level (lions) starves." }] },
      { id: "sc13_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Why are food webs more stable than single food chains? Give one simple example of an organism feeding at more than one level.",
        ans: "<div class='step-line'>In a <b>food web</b>, interconnected food chains give organisms <b>alternative food sources</b>. If one species drops sharply or disappears, predators can switch to another prey — keeping populations balanced and making the ecosystem <b>far more stable</b>.</div><div class='step-line'><b>Example:</b> A <b>snake</b> eats both frogs and mice; an <b>eagle/owl</b> eats snakes, mice, and rabbits (linking multiple chains).</div><span class='ans-box'>Alternative food options = Higher stability</span>",
        teacherNote: "Nature rarely runs in isolated straight lines — real ecosystems always form branching webs!",
        practice: { q: "Is a food web unidirectional in energy flow?", ans: "<b>Yes</b> — energy always moves forward from producers to consumers." },
        steps: [{ badge: "Stability", html: "Multiple prey choices cushion population shocks." }, { badge: "Example", html: "Owl/eagle eats mice, rabbits &amp; snakes." }] },
      { id: "sc13_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Explain biological magnification using an aquatic food chain. Why cannot washing fruits and vegetables completely remove pesticide residues?",
        ans: "<div class='step-line'><b>Aquatic chain:</b> Pesticides washed into water → <b>Phytoplankton (low)</b> → <b>Zooplankton</b> → <b>Small fish</b> → <b>Large fish / Humans (highest)</b>. Because toxins are non-biodegradable and cannot be excreted, each predator accumulates the toxins from many prey.</div><div class='step-line'><b>Why washing isn't enough:</b> Pesticides absorbed by soil and roots become trapped <b>inside plant tissues</b> — surface washing removes only exterior residue, not internal accumulated chemicals.</div><span class='ans-box'>Bio-accumulation peaks at top • Absorbed internally</span>",
        teacherNote: "Remember: even clean-looking grains, meat, and milk carry magnified pesticide traces!",
        practice: { q: "Suggest one eco-friendly way to reduce pesticide biomagnification.", ans: "Adopt <b>organic farming / biological pest control</b> (reduce synthetic sprays)." },
        steps: [{ badge: "Aquatic Trend", html: "Low in plankton → highest in top fish/humans." }, { badge: "Washing", html: "Cannot remove chemicals absorbed inside tissues." }] },

      { id: "sc13_q13", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q23. A pond ecosystem contains: Phytoplankton → Zooplankton → Small fish → Large fish → Fish-eating bird. (i) Identify producer &amp; top carnivore. (ii) If 20,000 J enters phytoplankton, how much reaches large fish? (iii) Where is pesticide concentration highest? (iv) What happens if all small fish die?",
        ans: "<div class='step-line'><b>(i)</b> Producer: <b>Phytoplankton</b>; Top carnivore: <b>Fish-eating bird</b>.</div><div class='step-line'><b>(ii)</b> 20,000 → 2,000 → 200 → <b>20 J</b> (Large fish, T4).</div><div class='step-line'><b>(iii)</b> Highest in <b>fish-eating bird</b> (biomagnification).</div><div class='step-line'><b>(iv)</b> Zooplankton spike; large fish &amp; birds starve/decline.</div><span class='ans-box'>20 J in large fish • Max DDT in bird</span>",
        teacherNote: "Count steps carefully: T1=20,000, T2=2,000, T3=200, T4=20 J!",
        practice: { q: "How much energy reaches the fish-eating bird (T5)?", ans: "20 ÷ 10 = <b>2 J</b>." },
        steps: [
          {
            badge: "Identify producer and top carnivore",
            html: "<div class='bb-factor-box'><div>• <b>Producer (T1):</b> <b>Phytoplankton</b> (microscopic photosynthetic algae)<br>• <b>Top carnivore (T5):</b> <b>Fish-eating bird</b></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Producer = Phytoplankton; Top carnivore = Fish-eating bird.</div>",
            note: "Students, always read the food chain left to right: the first organism making food from sunlight is the producer, and the final predator is the top carnivore.",
            speech: "Students, read the aquatic food chain from left to right. Phytoplankton sit at the start as the producers making food from sunlight, and the fish-eating bird sits at the top as the top carnivore."
          },
          {
            badge: "Apply the 10% law up to large fish (T4)",
            html: "<table class='bb-table'><thead><tr><th>Level</th><th>Organism</th><th>Available Energy</th></tr></thead><tbody><tr><td>T1</td><td>Phytoplankton</td><td>20,000 J</td></tr><tr><td>T2</td><td>Zooplankton</td><td>2,000 J</td></tr><tr><td>T3</td><td>Small fish</td><td>200 J</td></tr><tr><td><b>T4</b></td><td><b>Large fish</b></td><td><b>20 J</b></td></tr></tbody></table><div class='bb-sub-ans'><b>Answer (ii):</b> <b>20 J</b> reaches the large fish.</div>",
            note: "Stop right at Large Fish — do not accidentally divide one extra time for the bird! Large fish is the fourth trophic level, so twenty thousand divides by ten three times to give twenty joules.",
            speech: "Now apply the ten percent law step by step. Phytoplankton have twenty thousand joules. Zooplankton receive two thousand joules. Small fish receive two hundred joules. And large fish at the fourth trophic level receive twenty joules. Be careful to stop at large fish as asked."
          },
          {
            badge: "Peak biological magnification",
            html: "<div class='bb-factor-box'><div>Non-biodegradable pesticides accumulate at every step (biomagnification), peaking at the <b>highest trophic level</b>:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Fish-eating bird (T5)</span></div></div>",
            note: "Spot the opposite trends! Energy is lowest in the bird (just two joules), yet pesticide concentration is highest in the bird!",
            speech: "Third, pesticide concentration is highest in the fish-eating bird at the top trophic level because non-biodegradable chemicals concentrate progressively upward through biological magnification."
          },
          {
            badge: "Impact if all small fish die",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Zooplankton (below):</b> No predator ⇒ population <b>increases sharply</b> (overgrazes phytoplankton).</div><div class='bb-detail-line'><b>Large fish &amp; birds (above):</b> Lose food source ⇒ <b>starve and decline</b>.</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Energy goes <b>DOWN</b> up the chain (10% law); Toxins go <b>UP</b> up the chain (biomagnification)!</div>",
            note: "Always describe BOTH adjacent levels — below spikes, above starves!",
            speech: "Finally, if all small fish die, zooplankton below them spike sharply in number because they have no predators, while large fish and birds above them starve and decline, disrupting the entire pond ecosystem."
          }
        ] },
      { id: "sc13_q14", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q24. What are trophic levels? Give an example of a 4-step grassland food chain and label each trophic level (T1 to T4).",
        ans: "<div class='step-line'><b>Trophic level:</b> Each step or feeding level in a food chain where energy transfer occurs.</div><div class='step-line'><b>T1 (Producers / Autotrophs):</b> Grass<br><b>T2 (Primary Consumer / Herbivore):</b> Grasshopper / Deer<br><b>T3 (Secondary Consumer / Small Carnivore):</b> Frog / Jackal<br><b>T4 (Tertiary Consumer / Top Carnivore):</b> Snake / Eagle</div><span class='ans-box'>T1 Producers → T2 → T3 → T4 Top Carnivores</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 540 245' width='540' height='245' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='10 percent energy law trophic pyramid from producers 10000 J to tertiary consumers 10 J'><defs><marker id='ch13p-u' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#047857'/></marker><marker id='ch13p-o' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#dc2626'/></marker></defs><rect x='0' y='0' width='540' height='245' fill='#f8fafc' rx='8'/><text x='128' y='24' font-size='12.5' font-weight='800' fill='#1e293b'>10% Energy Law — Grassland Trophic Pyramid</text><polygon points='175,40 265,40 285,78 155,78' fill='#be123c' stroke='#0f172a' stroke-width='1.8'/><polygon points='150,84 290,84 315,124 125,124' fill='#ea580c' stroke='#0f172a' stroke-width='1.8'/><polygon points='120,130 320,130 345,170 95,170' fill='#d97706' stroke='#0f172a' stroke-width='1.8'/><polygon points='90,176 350,176 378,216 62,216' fill='#15803d' stroke='#0f172a' stroke-width='1.8'/><text x='220' y='64' text-anchor='middle' font-size='11' font-weight='800' fill='#ffffff'>T4: 10 J</text><text x='220' y='109' text-anchor='middle' font-size='11.5' font-weight='800' fill='#ffffff'>T3: Frog — 100 J</text><text x='220' y='155' text-anchor='middle' font-size='11.5' font-weight='800' fill='#ffffff'>T2: Grasshopper — 1,000 J</text><text x='220' y='201' text-anchor='middle' font-size='12' font-weight='800' fill='#ffffff'>T1: Producers (Grass) — 10,000 J</text><line x1='38' y1='212' x2='38' y2='46' stroke='#047857' stroke-width='2.6' marker-end='url(#ch13p-u)'/><text x='26' y='132' font-size='10.5' font-weight='800' fill='#047857' transform='rotate(-90 26 132)'>Unidirectional flow</text><line x1='362' y1='190' x2='405' y2='184' stroke='#dc2626' stroke-width='1.8' marker-end='url(#ch13p-o)'/><text x='412' y='188' font-size='9.8' font-weight='700' fill='#991b1b'>90% lost as heat</text><line x1='334' y1='144' x2='390' y2='138' stroke='#dc2626' stroke-width='1.8' marker-end='url(#ch13p-o)'/><text x='397' y='142' font-size='9.8' font-weight='700' fill='#991b1b'>90% lost as heat</text><line x1='304' y1='98' x2='375' y2='92' stroke='#dc2626' stroke-width='1.8' marker-end='url(#ch13p-o)'/><text x='382' y='96' font-size='9.8' font-weight='700' fill='#991b1b'>90% lost as heat</text><text x='295' y='62' font-size='10.5' font-weight='800' fill='#881337'>Snake (Tertiary consumer)</text><rect x='62' y='222' width='316' height='18' rx='4' fill='#fef3c7' stroke='#d97706' stroke-width='1'/><text x='220' y='234' text-anchor='middle' font-size='9.8' font-weight='700' fill='#78350f'>Green plants capture only ~1% of sunlight falling on leaves!</text></svg><div class='diagram-cap'>At each trophic transfer only 10% energy passes upward (10,000 → 1,000 → 100 → 10 J); 90% is lost as heat and life activities.</div></div>",
        teacherNote: "Autotrophs (green plants) ALWAYS occupy the first trophic level (T1)!",
        practice: { q: "Which organisms fix solar energy into chemical food energy?", ans: "<b>Producers (green plants/algae)</b>." },
        steps: [
          {
            badge: "Define trophic level",
            html: "<div class='bb-factor-box'><div><b>Trophic level:</b> Each distinct step or feeding level in a food chain where the <b>transfer of food energy</b> takes place from one group of organisms to another.</div></div>",
            note: "Students, think of trophic levels as rungs on an energy ladder — every feeding step from green plants up to top carnivores is one trophic level.",
            speech: "Students, a trophic level is each distinct step or level in a food chain where the transfer of food energy occurs."
          },
          {
            badge: "4-step grassland food chain (T1 → T4)",
            html: "<table class='bb-table'><thead><tr><th>Trophic Level</th><th>Category</th><th>Grassland Example</th></tr></thead><tbody><tr><td><b>T1</b></td><td>Producers (Autotrophs)</td><td><b>Grass</b></td></tr><tr><td><b>T2</b></td><td>Primary consumer (Herbivore)</td><td><b>Grasshopper</b> (or Deer)</td></tr><tr><td><b>T3</b></td><td>Secondary consumer (Small carnivore)</td><td><b>Frog</b> (or Jackal)</td></tr><tr><td><b>T4</b></td><td>Tertiary consumer (Top carnivore)</td><td><b>Snake</b> (or Eagle)</td></tr></tbody></table>",
            note: "Look at our SVG trophic pyramid right above — producers ALWAYS sit at the wide bottom base (T1) because they hold the maximum energy and biomass!",
            speech: "In our four-step grassland food chain, T one is grass as producers, T two is grasshopper as primary consumers or herbivores, T three is frog as secondary consumers, and T four is snake as tertiary or top consumers."
          },
          {
            badge: "Why the pyramid narrows sharply upward",
            html: "<div class='bb-factor-box'><div>By Lindeman's <b>10% law</b>, energy drops tenfold at every rung: <b>10,000 J → 1,000 J → 100 J → 10 J</b>, while 90% escapes as heat and life activities.</div></div>",
            note: "That ten-fold drop explains why every ecosystem has vastly more blades of grass than snakes or eagles!",
            speech: "As our pyramid diagram illustrates, energy falls tenfold at every step — ten thousand joules in grass, one thousand in grasshoppers, one hundred in frogs, and just ten joules in snakes — because ninety percent is lost as heat and life processes."
          },
          {
            badge: "Key exam reminder",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Green plants always occupy <b>T1</b> and capture only about <b>1%</b> of the sunlight falling on their leaves!</div>",
            note: "Don't confuse the 1% solar capture rule with the 10% trophic transfer rule!",
            speech: "Exam reminder: green plants capture only about one percent of sunlight reaching their leaves, whereas transfers between trophic levels follow the ten percent law."
          }
        ] },
      { id: "sc13_q27", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q25. In the 1980s, scientists noticed alarming thinning of the ozone layer in the upper atmosphere, raising fears of skin cancer and cataracts. (i) Write the two chemical equations showing how ozone forms in the stratosphere. (ii) Name the synthetic chemicals mainly responsible for ozone depletion and two appliances that used them. (iii) What global agreement did UNEP forge in 1987? (iv) State two harmful effects of excess UV rays reaching Earth.",
        ans: "<div class='step-line'><b>(i)</b> High-energy UV splits O₂: <b>O₂ → O + O</b> (UV) &nbsp;•&nbsp; Free atom joins O₂: <b>O + O₂ → O₃ (Ozone)</b>.</div><div class='step-line'><b>(ii)</b> <b>Chlorofluorocarbons (CFCs)</b> — formerly used in <b>refrigerators, air conditioners</b>, and fire extinguishers/aerosol sprays.</div><div class='step-line'><b>(iii)</b> In <b>1987</b>, UNEP forged an international agreement to <b>freeze CFC production at 1986 levels</b> worldwide (CFC-free refrigerators became mandatory).</div><div class='step-line'><b>(iv)</b> Excess UV causes <b>skin cancer</b>, eye <b>cataracts</b>, weakened immunity, and damage to crops/phytoplankton.</div><span class='ans-box'>O₂ + O → O₃ • CFCs • UNEP (1987) • Skin cancer &amp; cataracts</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 560 220' width='560' height='220' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Ozone formation equations and stratospheric UV shield blocking ultraviolet rays'><defs><marker id='ch13o-u' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#7c3aed'/></marker><marker id='ch13o-r' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#dc2626'/></marker><marker id='ch13o-g' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#d97706'/></marker></defs><rect x='0' y='0' width='560' height='220' fill='#f8fafc' rx='8'/><circle cx='78' cy='42' r='22' fill='#fde047' stroke='#ca8a04' stroke-width='2'/><text x='66' y='46' font-size='11' font-weight='800' fill='#713f12'>SUN</text><text x='172' y='24' font-size='12.5' font-weight='800' fill='#1e293b'>Stratospheric Ozone (O₃) Shield &amp; UV Absorption</text><line x1='102' y1='46' x2='156' y2='82' stroke='#7c3aed' stroke-width='2.4' marker-end='url(#ch13o-u)'/><line x1='110' y1='38' x2='245' y2='80' stroke='#7c3aed' stroke-width='2.4' marker-end='url(#ch13o-u)'/><line x1='88' y1='64' x2='88' y2='176' stroke='#f59e0b' stroke-width='2' stroke-dasharray='5 4' marker-end='url(#ch13o-g)'/><text x='145' y='60' font-size='10.5' font-weight='800' fill='#6d28d9'>Harmful UV rays</text><rect x='22' y='86' width='516' height='56' rx='8' fill='#bae6fd' stroke='#0284c7' stroke-width='2'/><text x='36' y='105' font-size='10.8' font-weight='800' fill='#0c4a6e'>STRATOSPHERE — Ozone Layer (O₃ Shield)</text><rect x='176' y='110' width='146' height='24' rx='5' fill='#ffffff' stroke='#0284c7' stroke-width='1.3'/><text x='186' y='126' font-size='10.5' font-weight='800' fill='#0f172a'>O₂ —(UV)→ O + O</text><rect x='336' y='110' width='126' height='24' rx='5' fill='#ffffff' stroke='#0284c7' stroke-width='1.3'/><text x='346' y='126' font-size='10.5' font-weight='800' fill='#0f172a'>O + O₂ → O₃</text><text x='128' y='126' font-size='9.8' font-weight='800' fill='#047857'>Blocked!</text><rect x='468' y='86' width='70' height='56' rx='8' fill='#fecaca' stroke='#dc2626' stroke-width='1.6' stroke-dasharray='4 3'/><text x='477' y='110' font-size='9.5' font-weight='800' fill='#991b1b'>Thinning</text><text x='474' y='124' font-size='9' font-weight='700' fill='#991b1b'>(O₃ Hole)</text><line x1='503' y1='174' x2='503' y2='144' stroke='#dc2626' stroke-width='2.2' marker-end='url(#ch13o-r)'/><text x='452' y='162' font-size='9.2' font-weight='800' fill='#b91c1c'>CFCs rise ↑</text><rect x='22' y='178' width='516' height='28' rx='6' fill='#86efac' stroke='#15803d' stroke-width='1.6'/><text x='38' y='196' font-size='10.5' font-weight='800' fill='#14532d'>Earth's Surface — Safe visible light reaches life</text><text x='314' y='196' font-size='9.8' font-weight='700' fill='#7f1d1d'>Old ACs, Fridges, Sprays (CFCs)</text><text x='22' y='162' font-size='9.5' font-weight='700' fill='#b45309'>Safe sunlight</text></svg><div class='diagram-cap'>UV radiation splits O₂ into free oxygen atoms (O) which combine with O₂ to form the protective O₃ shield. CFCs deplete this layer, letting harmful UV through.</div></div>",
        teacherNote: "Write the two equations in order AND keep the exact years straight: <b>1987 agreement → 1986 levels</b>!",
        practice: { q: "Which disease is most commonly highlighted by NCERT as caused by UV exposure?", ans: "<b>Skin cancer</b> (also cataracts)." },
        steps: [
          {
            badge: "Two-step ozone formation equations",
            html: "<div class='bb-factor-box'><div>Step 1 (UV splits O₂): <b>O₂ —(UV)→ O + O</b></div><div style='margin-top:6px;'>Step 2 (Combine): <b>O + O₂ → O₃</b> (Ozone)</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Stratospheric Ozone (O₃)</span></div></div>",
            note: "Students, look at the stratosphere band in our SVG diagram! High-energy ultraviolet light breaks normal oxygen molecules into single reactive oxygen atoms, which quickly join intact oxygen molecules to build ozone.",
            speech: "Students, ozone forms in the stratosphere in two steps. First, high-energy ultraviolet radiation splits oxygen molecules into free oxygen atoms: O two forms O plus O. Second, a free oxygen atom combines with an oxygen molecule to form ozone: O plus O two forms O three."
          },
          {
            badge: "Ozone-depleting chemicals (CFCs)",
            html: "<div class='bb-factor-box'><div><b>Chlorofluorocarbons (CFCs)</b> — formerly used widely in:</div><div style='margin-top:6px;'>• <b>Refrigerators</b> &nbsp;•&nbsp; <b>Air conditioners (ACs)</b> &nbsp;•&nbsp; <b>Aerosol sprays / fire extinguishers</b></div></div>",
            note: "Always write the full name — chlorofluorocarbons — at least once before abbreviating to CFCs!",
            speech: "The synthetic chemicals mainly responsible for ozone depletion are chlorofluorocarbons, commonly called C F Cs, which were used as refrigerants in refrigerators and air conditioners and in fire extinguishers and aerosol sprays."
          },
          {
            badge: "1987 UNEP global agreement",
            html: "<div class='bb-factor-box'><div>In <b>1987</b>, the <b>United Nations Environment Programme (UNEP)</b> succeeded in forging an international agreement to <b>freeze CFC production at 1986 levels</b> worldwide.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>1987 Agreement • Freeze at 1986 levels</span></div></div>",
            note: "Underline both exact years! Agreement signed in 1987; production frozen at 1986 levels.",
            speech: "In nineteen eighty-seven, the United Nations Environment Programme forged a global agreement to freeze chlorofluorocarbon production at nineteen eighty-six levels, making C F C-free refrigerators mandatory worldwide."
          },
          {
            badge: "Harmful effects of excess UV rays",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>1.</b> Causes <b>skin cancer</b> and eye <b>cataracts</b> in humans.</div><div class='bb-detail-line'><b>2.</b> Harms crop yields, marine phytoplankton, and weakens immunity.</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Ground-level O₃ = <b>deadly poison</b>; Stratospheric O₃ = <b>lifesaving UV shield</b>!</div>",
            note: "Link UV exposure directly to skin cancer and cataracts for full marks.",
            speech: "Excess ultraviolet radiation reaching Earth's surface causes skin cancer and cataracts in humans, weakens immunity, and damages crops and marine plankton."
          }
        ] },
      { id: "sc13_q28", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q26. A school canteen switches from disposable plastic cups to biodegradable paper cups and installs colour-coded green and blue dustbins. (i) State which waste goes into the green bin and which into the blue bin. (ii) Why are paper cups preferred over both plastic cups and clay kulhads? (iii) Name the biological process that converts wet kitchen waste into manure. (iv) State two benefits of reducing single-use plastics.",
        ans: "<div class='step-line'><b>(i)</b> <b>Green bin:</b> Wet / <b>biodegradable</b> waste (peels, leftover food). <b>Blue bin:</b> Dry / <b>non-biodegradable</b> recyclable waste (wrappers, cans, glass).</div><div class='step-line'><b>(ii)</b> Plastic is non-biodegradable; making billions of clay <b>kulhads</b> removes fertile <b>topsoil</b>. Disposable <b>paper cups</b> are biodegradable and do not strip topsoil.</div><div class='step-line'><b>(iii)</b> <b>Composting</b> (aerobic microbial decomposition).</div><div class='step-line'><b>(iv)</b> Prevents clogged drains/flooding, protects cattle &amp; marine wildlife from swallowing plastic, and cuts toxic burning fumes.</div><span class='ans-box'>Green: Wet • Blue: Dry • Paper cups save topsoil • Composting</span>",
        teacherNote: "Exact NCERT 'kulhad debate' question — examiners love the phrase <b>'loss of fertile topsoil'</b>!",
        practice: { q: "Which bin should a torn cotton cloth or banana peel go into?", ans: "<b>Green bin</b> (biodegradable)." },
        steps: [
          {
            badge: "Colour-coded waste segregation bins",
            html: "<table class='bb-table'><thead><tr><th>Bin Colour</th><th>Waste Type</th><th>Examples</th></tr></thead><tbody><tr><td><b>Green Bin</b></td><td>Wet / Biodegradable</td><td>Vegetable peels, leftover food, dry leaves</td></tr><tr><td><b>Blue Bin</b></td><td>Dry / Non-biodegradable</td><td>Plastic wrappers, glass, metal cans</td></tr></tbody></table>",
            note: "Students, remember 'Green = Garden/Organic (biodegradable)' and 'Blue = Bottles/Wrappers (dry recyclables)'.",
            speech: "Students, source segregation is the first step in waste management. The green bin holds wet biodegradable waste like vegetable peels and leftover food. The blue bin holds dry non-biodegradable recyclables like plastic wrappers, metal cans, and glass."
          },
          {
            badge: "Why paper cups beat plastic AND kulhads",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Plastic cups:</b> Non-biodegradable — stay for centuries, clog drains.</div><div class='bb-detail-line'><b>Clay kulhads:</b> Large-scale production destroys <b>fertile topsoil</b>!</div><div class='bb-detail-line'><b>Paper cups:</b> <b>Biodegradable</b>, lightweight, and do not deplete topsoil.</div></div></div>",
            note: "This classic NCERT railway tea-cup debate shows why even a seemingly natural product like clay kulhads can harm the environment when produced in billions!",
            speech: "Why are disposable paper cups preferred over both plastic cups and clay kulhads? Plastic cups are non-biodegradable and persist for centuries. Making clay kulhads on a massive scale strips away fertile agricultural topsoil. Paper cups are biodegradable and avoid harming topsoil."
          },
          {
            badge: "Process turning wet waste into manure",
            html: "<div class='bb-factor-box'><div>Microorganisms (bacteria &amp; fungi) decompose organic kitchen waste into nutrient-rich humus/manure by:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Composting</span></div></div>",
            note: "Composting turns kitchen garbage into free, organic fertiliser for school gardens!",
            speech: "The biological process that converts wet organic kitchen waste into nutrient-rich organic manure is called composting."
          },
          {
            badge: "Two benefits of cutting single-use plastic",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>1.</b> Stops <b>drain clogging</b> and urban waterlogging during monsoons.</div><div class='bb-detail-line'><b>2.</b> Protects stray cattle &amp; marine wildlife and avoids toxic fumes from burning plastics.</div></div></div>",
            note: "Pair every problem neatly with a concrete everyday benefit for clean full marks.",
            speech: "Reducing single-use plastics prevents clogged drains and flooding, protects stray animals and marine wildlife from choking on plastic, and eliminates toxic fumes produced when plastic waste is burned."
          }
        ] },

      { id: "sc13_q15", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q27. Explain the problems caused by non-biodegradable wastes we generate (give 5 points) and suggest solutions.",
        ans: "<div class='step-line'><b>Problems:</b> (1) Stay in environment for hundreds of years causing land/water pollution. (2) Clog drains &amp; cause waterlogging. (3) Kill cattle/marine animals that swallow plastics. (4) Pesticides biomagnify through food chains into humans. (5) Burning plastics releases toxic greenhouse/acidic fumes.</div><div class='step-line'><b>Solutions:</b> Segregation, recycling, banning single-use plastics, cloth/jute bags, safe e-waste disposal, composting wet waste.</div><span class='ans-box'>5 Impacts + Sustainable Disposal</span>",
        teacherNote: "Pair each problem with one practical solution for a strong 5/5 essay answer!",
        practice: { q: "Which gas is formed during anaerobic composting of wet waste?", ans: "<b>Biogas (mainly methane, CH₄)</b>." },
        steps: [
          {
            badge: "Problems 1–3: Persistence, clogging & wildlife",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>1. Long-term pollution:</b> Microbes lack enzymes to break them down → persist for centuries in soil and water.</div><div class='bb-detail-line'><b>2. Clogged drains:</b> Plastic bags block sewers causing waterlogging and mosquito breeding.</div><div class='bb-detail-line'><b>3. Harm to wildlife:</b> Stray cattle, birds, and marine animals swallow plastic wastes and die.</div></div></div>",
            note: "Students, write numbered bullet points so the examiner can count all five impacts at a glance!",
            speech: "Students, list five distinct problems caused by non-biodegradable wastes. First, because microbes lack enzymes to break them down, they persist for centuries, polluting soil and water. Second, plastics clog drains and cause waterlogging. Third, stray cattle and marine animals swallow plastic wastes and choke."
          },
          {
            badge: "Problems 4–5: Biomagnification & toxic fumes",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>4. Biological magnification:</b> Non-biodegradable pesticides (DDT) accumulate in food chains, peaking in humans.</div><div class='bb-detail-line'><b>5. Air pollution:</b> Burning plastics releases hazardous, toxic gases damaging respiratory health.</div></div></div>",
            note: "Including biological magnification and toxic burning fumes rounds out five textbook-accurate environmental hazards.",
            speech: "Fourth, toxic non-biodegradable chemicals such as pesticides undergo biological magnification up food chains and accumulate most in humans. Fifth, burning plastics releases harmful toxic fumes that pollute the air."
          },
          {
            badge: "Sustainable waste management solutions",
            html: "<div class='bb-factor-box'><div>Follow the <b>3R principle (Reduce, Reuse, Recycle)</b>:</div><div style='margin-top:6px;'>• Segregate waste into <b>green (wet)</b> and <b>blue (dry)</b> bins.<br>• Carry <b>cloth or jute bags</b> instead of single-use plastic.<br>• Recycle plastics, glass, metals &amp; safely dispose of e-waste.<br>• Compost wet kitchen peels into manure.</div></div>",
            note: "Practical, actionable habits finish a five-mark essay strongly!",
            speech: "To solve these problems, segregate waste into green and blue bins at source, replace single-use plastics with cloth or jute bags, recycle plastics, glass, and metals responsibly, safely collect e-waste, and compost organic kitchen waste."
          },
          {
            badge: "Exam scoring tip",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Keep 5 distinct problems AND at least 3 concrete solutions clearly headed so the marker awards the full <b>5/5</b> instantly!</div>",
            note: "Clean headings = effortless full marks!",
            speech: "Present five clear numbered problems followed by concrete solutions for guaranteed full marks."
          }
        ] },
      { id: "sc13_q16", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q28. Define ecosystem and describe its biotic and abiotic components. Trace how energy flows from the Sun through all components.",
        ans: "<div class='step-line'><b>Ecosystem:</b> Functional unit of nature where living (biotic) organisms interact among themselves and with the non-living (abiotic) environment.</div><div class='step-line'><b>Biotic:</b> Producers (plants), Consumers (herbivores, carnivores, omnivores, parasites), Decomposers (bacteria, fungi).<br><b>Abiotic:</b> Sunlight, air, water, soil, temperature, rainfall, minerals.</div><div class='step-line'><b>Energy flow:</b> Producers capture ~1% of sunlight → 10% transfers per trophic level (unidirectional) → remaining 90% dissipates as heat and life processes; decomposers return nutrients back to soil.</div><span class='ans-box'>Biotic + Abiotic • 1% capture • 10% transfer</span>",
        teacherNote: "Write the two classic stats: <b>1% solar capture</b> and <b>10% trophic transfer</b>!",
        practice: { q: "Is a garden an ecosystem?", ans: "<b>Yes</b> — an artificial ecosystem." },
        steps: [
          {
            badge: "Define ecosystem",
            html: "<div class='bb-factor-box'><div><b>Ecosystem:</b> A self-sustaining functional unit of nature comprising all interacting <b>living (biotic)</b> organisms together with the <b>non-living (abiotic)</b> physical environment of an area.</div><div style='margin-top:6px;'><i>Examples:</i> Natural — forest, pond, lake • Artificial — aquarium, garden, crop field.</div></div>",
            note: "Students, always drop one natural AND one artificial example right below your definition!",
            speech: "Students, define an ecosystem as the functional unit of nature where all living biotic organisms interact with each other and with the non-living abiotic environment. Natural examples include forests and ponds; artificial examples include gardens, crop fields, and aquariums."
          },
          {
            badge: "Biotic and abiotic components table",
            html: "<table class='bb-table'><thead><tr><th>Component</th><th>Meaning</th><th>Examples</th></tr></thead><tbody><tr><td><b>Biotic</b></td><td>All living organisms</td><td><b>Producers</b> (plants), <b>Consumers</b> (herbivores/carnivores/omnivores), <b>Decomposers</b> (bacteria, fungi)</td></tr><tr><td><b>Abiotic</b></td><td>Non-living physical factors</td><td>Sunlight, temperature, rainfall, wind, water, soil, minerals</td></tr></tbody></table>",
            note: "Make sure you list all three biotic groups: producers, consumers, AND decomposers!",
            speech: "An ecosystem has two components. Biotic components are all living organisms: producers such as green plants, consumers such as herbivores, carnivores, and omnivores, and decomposers such as bacteria and fungi. Abiotic components are non-living physical factors like sunlight, temperature, rainfall, wind, water, soil, and minerals."
          },
          {
            badge: "Trace energy flow from the Sun",
            html: "<div class='bb-factor-box'><div>• Producers capture <b>~1% of sunlight</b> falling on green leaves → chemical food energy.<br>• At each transfer (T1 → T2 → T3 → T4), only <b>10%</b> passes to the next level; <b>90%</b> is lost as heat &amp; life activities.<br>• Flow is strictly <b>unidirectional</b> (never returns to Sun or lower levels).</div></div>",
            note: "Put both headline numbers — one percent solar capture and ten percent trophic transfer — right in bold!",
            speech: "Energy flows unidirectionally from the Sun through all components. Green plants capture only about one percent of sunlight falling on leaves and convert it into food energy. At each trophic transfer, only ten percent passes upward while ninety percent dissipates as heat and life activities. Energy never reverts back to the Sun or previous levels."
          },
          {
            badge: "Nutrient recycling by decomposers",
            html: "<div class='bb-tip-box'><b>⚠️ Key Contrast:</b> <b>Energy flow</b> is <b>unidirectional</b> (one-way). <b>Nutrient/mineral flow</b> is <b>cyclic</b> — decomposers (bacteria &amp; fungi) return minerals from dead matter straight back into the soil!</div>",
            note: "Ending with that sharp contrast shows real mastery of ecosystem ecology!",
            speech: "While energy flow is strictly one-way, nutrient flow is cyclic: decomposers break down dead remains and return simple minerals back to the soil for plants to reuse."
          }
        ] },
      { id: "sc13_q29", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q29. State Lindeman's 10% Law of energy transfer. If 10,00,000 J (10⁶ J) of solar energy falls on green plants in a grassland food chain (Grass → Deer → Jackal → Lion), calculate the energy: (i) captured by grass (T1, 1%), (ii) passed to deer (T2), (iii) passed to jackal (T3), (iv) passed to lion (T4), and (v) explain why energy flow is unidirectional and cannot sustain more than 4–5 levels.",
        ans: "<div class='step-line'><b>10% Law:</b> Only <b>10%</b> of the energy at any trophic level transfers to the next higher level; ~90% is lost as heat, digestion, movement, and respiration.</div><div class='step-line'><b>(i) Grass (T1, 1% of solar):</b> 1% of 10,00,000 J = <b>10,000 J</b>.</div><div class='step-line'><b>(ii) Deer (T2):</b> 10% of 10,000 J = <b>1,000 J</b>.</div><div class='step-line'><b>(iii) Jackal (T3):</b> 10% of 1,000 J = <b>100 J</b>.</div><div class='step-line'><b>(iv) Lion (T4):</b> 10% of 100 J = <b>10 J</b>.</div><div class='step-line'><b>(v)</b> Energy lost as heat cannot revert to lower levels or the Sun (unidirectional). Beyond T4 only ~1 J remains — far too little to support a viable fifth trophic level!</div><span class='ans-box'>T1: 10,000 J • T2: 1,000 J • T3: 100 J • T4: 10 J</span>",
        teacherNote: "Watch the #1 exam trap: <b>Solar → T1 uses 1%</b> (NOT 10%!), while <b>T1 → T2 → T3 → T4 use 10%</b>!",
        practice: { q: "If 5,00,000 J of solar energy hits plants, how much reaches T2 (herbivores)?", ans: "T1 = 1% = 5,000 J ⇒ T2 = 10% = <b>500 J</b>." },
        steps: [
          {
            badge: "State Lindeman's 10% Law",
            html: "<div class='bb-factor-box'><div>Only <b>10%</b> of the energy available at one trophic level is transferred to the next higher trophic level. The remaining <b>90%</b> is lost to the environment as heat and used in life processes (respiration, movement, growth, digestion).</div></div>",
            note: "Students, state BOTH halves of the law: ten percent moves up, ninety percent is lost!",
            speech: "Students, Lindeman's ten percent law states that only ten percent of the energy present at any trophic level transfers to the next higher trophic level. The remaining ninety percent is lost as heat and spent in life processes such as respiration, growth, and movement."
          },
          {
            badge: "Step (i): Solar energy → Grass (1% rule!)",
            html: "<div class='bb-factor-box'><div>Solar energy falling on leaves = <b>10,00,000 J</b> (10⁶ J)</div><div style='margin-top:6px;'>Green plants capture only <b>1%</b> of sunlight!</div><div style='margin-top:6px;'>T1 = (1 / 100) × 10,00,000 J</div><div style='margin-top:8px;'><span class='bb-ans-pill'>T1 (Grass) = 10,000 J</span></div></div>",
            note: "WHOA — catch the #1 CBSE trap! Going from SUNLIGHT to plants takes ONE percent, NOT ten percent! Ten lakh times one over hundred equals ten thousand joules!",
            speech: "Watch out for the number one exam trap in this chapter. Converting sunlight into plant food uses the one percent rule, not ten percent. One percent of ten lakh joules equals ten thousand joules captured by grass at level T one."
          },
          {
            badge: "Steps (ii)–(iv): T1 → T2 → T3 → T4 (10% law)",
            html: "<table class='bb-table'><thead><tr><th>Trophic Level</th><th>Organism</th><th>Calculation</th><th>Energy</th></tr></thead><tbody><tr><td>T1</td><td>Grass</td><td>1% of 10,00,000 J</td><td>10,000 J</td></tr><tr><td><b>(ii) T2</b></td><td>Deer</td><td>10% of 10,000 J</td><td><b>1,000 J</b></td></tr><tr><td><b>(iii) T3</b></td><td>Jackal</td><td>10% of 1,000 J</td><td><b>100 J</b></td></tr><tr><td><b>(iv) T4</b></td><td>Lion</td><td>10% of 100 J</td><td><b>10 J</b></td></tr></tbody></table>",
            note: "Now simply drop one zero at every trophic transfer! Ten thousand → one thousand → one hundred → ten joules!",
            speech: "Now apply the ten percent rule at each trophic transfer. Deer at T two receive one thousand joules. Jackals at T three receive one hundred joules. Lions at T four receive just ten joules."
          },
          {
            badge: "Why flow is unidirectional & max 4–5 levels",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Unidirectional:</b> Energy captured by plants cannot revert to the Sun; heat dissipated cannot re-enter lower levels.</div><div class='bb-detail-line'><b>Level limit:</b> Beyond T4 only <b>~1 J</b> remains — too little usable energy to sustain a viable T5 population.</div></div></div><div class='bb-tip-box'><b>⚠️ Golden Trap Check:</b> <b>Sun → T1 = 1%</b> • <b>T1 → T2 → T3 → T4 = 10%</b>!</div>",
            note: "Double-check whether a question starts with 'solar energy' (1% first!) or 'energy in grass' (10% directly!).",
            speech: "Finally, energy flow is unidirectional because heat lost to the environment never re-enters lower levels or the Sun. Beyond the fourth level, only about one joule remains, which is far too little to sustain another trophic level."
          }
        ] },
      { id: "sc13_q30", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q30. Distinguish between biodegradable and non-biodegradable wastes on three points. Explain the exact role of decomposers in nature, and predict three consequences if all decomposers suddenly disappeared from Earth.",
        ans: "<div class='step-line'><b>Biodegradable vs Non-biodegradable:</b> (1) Broken down by microbial enzymes vs NOT broken down. (2) Origin: mostly natural organic (peels, paper, cotton) vs synthetic (plastic, glass, DDT). (3) Impact: turns into useful manure vs persists, pollutes, clogs drains &amp; causes biomagnification.</div><div class='step-line'><b>Role of decomposers (bacteria &amp; fungi):</b> Break down complex dead bodies and wastes into simple inorganic nutrients that return to soil, naturally cleaning the environment.</div><div class='step-line'><b>If decomposers disappeared:</b> (1) Dead bodies, leaves, and garbage would <b>pile up</b> endlessly across Earth. (2) Soil would lose <b>nutrient replenishment</b>, becoming infertile so plants fail to grow. (3) Food chains &amp; life on Earth would eventually <b>collapse</b> (plus foul smell/disease spread).</div><span class='ans-box'>Compare 3 pts • Recycle nutrients • Earth fills with waste &amp; soil turns barren</span>",
        teacherNote: "Combine waste types + decomposer role cleanly — covers two high-weightage NCERT concepts in one 5M question!",
        practice: { q: "Are decomposers placed inside the standard T1–T4 food chain arrows?", ans: "No — they act on <b>dead remains from ALL trophic levels</b> to recycle nutrients." },
        steps: [
          {
            badge: "3-point comparison table of wastes",
            html: "<table class='bb-table'><thead><tr><th>Basis</th><th>Biodegradable Waste</th><th>Non-biodegradable Waste</th></tr></thead><tbody><tr><td><b>1. Microbial action</b></td><td>Broken down by microbial enzymes</td><td><b>Cannot</b> be broken down by enzymes</td></tr><tr><td><b>2. Examples</b></td><td>Peels, paper, cotton, cow dung</td><td>Plastics, glass, aluminium, DDT</td></tr><tr><td><b>3. Impact</b></td><td>Recycles into useful compost</td><td>Persists, clogs drains, biomagnifies</td></tr></tbody></table>",
            note: "Students, writing this crisp three-point comparison immediately locks in two or three marks right at the start!",
            speech: "Students, begin with a clean three-point comparison table. Biodegradable wastes are broken down by microbial enzymes, include natural items like peels, paper, and cotton, and turn into useful compost. Non-biodegradable wastes cannot be broken down by enzymes, include plastics, glass, and D D T, and persist for centuries causing pollution and biomagnification."
          },
          {
            badge: "Role of decomposers in nature",
            html: "<div class='bb-factor-box'><div><b>Decomposers (bacteria &amp; fungi)</b> break down complex organic dead remains and animal wastes into simple inorganic substances, performing two vital jobs:</div><div style='margin-top:6px;'>1. <b>Clean the environment</b> naturally<br>2. <b>Replenish soil nutrients</b> for green plants</div></div>",
            note: "Think of decomposers as nature's recycling crew AND sanitation workers combined!",
            speech: "Decomposers such as bacteria and fungi break down dead remains and wastes into simple inorganic nutrients. They perform two essential roles: they naturally clean the environment and replenish soil nutrients so green plants keep growing."
          },
          {
            badge: "Three consequences if decomposers vanished",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>1. Piles of waste:</b> Dead bodies, fallen leaves, and organic garbage would accumulate endlessly.</div><div class='bb-detail-line'><b>2. Infertile soil:</b> Nutrient cycling stops — soil loses minerals, preventing plant growth.</div><div class='bb-detail-line'><b>3. Collapse of life:</b> Without fertile soil and plants, all food chains collapse and diseases spread.</div></div></div>",
            note: "Notice the logical domino chain: garbage piles up → soil goes barren → plants die → all animals starve!",
            speech: "If all decomposers vanished suddenly, three severe consequences would follow. First, dead bodies, leaves, and wastes would pile up across Earth. Second, nutrient recycling would halt, leaving soil barren and unable to support plants. Third, with plants failing and wastes rotting, food chains and life itself would collapse."
          },
          {
            badge: "Exam takeaway",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Decomposers are why a <b>natural pond</b> stays clean by itself, while an <b>artificial aquarium</b> needs manual cleaning!</div>",
            note: "Connect that insight back to the aquarium question for total chapter mastery.",
            speech: "Remember this connection: abundant decomposers are the reason a natural forest or pond stays self-sustaining, whereas a man-made aquarium must be cleaned regularly."
          }
        ] }
    ],
    mcqs: [
      { q: "Which of the following constitutes a food chain?", options: ["Grass, wheat and mango", "Grass, goat and human", "Goat, cow and elephant", "Grass, fish and goat"], ans: 1, exp: "Producer → herbivore → omnivore." },
      { q: "Percentage of solar energy captured by green leaves is about:", options: ["1%", "10%", "50%", "90%"], ans: 0, exp: "Only ~1% is converted to food energy." },
      { q: "Percentage of energy transferred to the next trophic level is:", options: ["1%", "10%", "25%", "90%"], ans: 1, exp: "Lindeman's 10% law." },
      { q: "Which chemical is mainly responsible for ozone depletion?", options: ["CO₂", "CH₄", "CFCs", "O₂"], ans: 2, exp: "Chlorofluorocarbons." },
      { q: "Ozone layer protects Earth from:", options: ["Infrared rays", "UV rays", "X-rays", "Radio waves"], ans: 1, exp: "Blocks harmful ultraviolet radiation." },
      { q: "Maximum pesticide concentration occurs in:", options: ["Producers", "Herbivores", "Small carnivores", "Top trophic level"], ans: 3, exp: "Due to biological magnification." },
      { q: "Which of the following is biodegradable?", options: ["Plastic bag", "Glass bottle", "Vegetable peel", "DDT"], ans: 2, exp: "Broken down by microbes." },
      { q: "Flow of energy in an ecosystem is:", options: ["Cyclic", "Bidirectional", "Unidirectional", "Random"], ans: 2, exp: "Never returns to previous levels." },
      { q: "UNEP agreement to freeze CFC production was signed in:", options: ["1972", "1980", "1987", "2000"], ans: 2, exp: "1987 (frozen at 1986 levels)." },
      { q: "Which group converts dead matter into simple soil nutrients?", options: ["Producers", "Herbivores", "Decomposers", "Top carnivores"], ans: 2, exp: "Bacteria and fungi recycle nutrients." },
      { q: "In the food chain Grass → Deer → Tiger, if deer have 2,000 J of energy, how much energy was available in grass?", options: ["200 J", "2,000 J", "20,000 J", "2,00,000 J"], ans: 2, exp: "Moving down one trophic level multiplies by 10: 2,000 × 10 = 20,000 J." },
      { q: "Which of the following is an artificial (man-made) ecosystem?", options: ["Forest", "Pond", "Lake", "Aquarium"], ans: 3, exp: "Aquarium is created and maintained by humans." },
      { q: "Why were disposable clay kulhads discouraged as a large-scale replacement for plastic tea cups?", options: ["Too expensive to ship", "They strip fertile topsoil when produced in billions", "They cause ozone depletion", "They are toxic to tea"], ans: 1, exp: "Massive clay kulhad production removes fertile agricultural topsoil." },
      { q: "Assertion (A): Ozone is a deadly poison at ground level, yet it is essential in the stratosphere. Reason (R): Stratospheric ozone shields Earth's surface from harmful ultraviolet (UV) radiation from the Sun.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 0, exp: "Stratospheric O₃ absorbs harmful UV rays while ground-level O₃ harms living tissues." },
      { q: "Assertion (A): Energy flow in an ecosystem is cyclic, just like nutrient flow. Reason (R): Energy captured by producers does not revert back to solar input and is progressively lost as heat at higher levels.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 3, exp: "Energy flow is unidirectional, NOT cyclic — A is false and R is true." }
    ]
  }
]);
