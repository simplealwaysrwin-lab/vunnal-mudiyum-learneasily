/* ============================================================================
   CBSE Class 10 Science (Code 086, NCERT 2026–27) — Ch 5: Life Processes
   ============================================================================ */
window.CBSE10_SCIENCE_CHAPTERS = (window.CBSE10_SCIENCE_CHAPTERS || []).concat([
  {
    num: 5, id: "s10_ch5", subject: "science",
    unit: "Unit II: Biology", unitMarks: 25,
    title: "Life Processes",
    summary: "Nutrition (autotrophic & human digestive system), respiration (aerobic vs anaerobic), transportation (human heart double circulation, xylem & phloem), and excretion (nephron).",
    deletedNote: "Full chapter included in CBSE Class 10 Science (Code 086, 2026–27) — no topics removed from this chapter. Master photosynthesis, aerobic vs anaerobic pathways, double circulation, and nephron structure.",
    formulas: [
      { title: "Photosynthesis", expr: "6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O (sunlight, chlorophyll)" },
      { title: "Aerobic Respiration", expr: "Glucose → Pyruvate → 6CO₂ + 6H₂O + Energy (38 ATP in mitochondria)" },
      { title: "Anaerobic (Yeast)", expr: "Glucose → Pyruvate → Ethanol + CO₂ + Energy" },
      { title: "Muscle Cramp Pathway", expr: "Glucose → Pyruvate → Lactic acid + Energy (lack of O₂)" },
      { title: "Normal Blood Pressure", expr: "120 / 80 mm Hg (Systolic / Diastolic)" }
    ],
    revisionTable: [
      { topic: "Digestive enzymes", rule: "Salivary amylase (starch), Pepsin (protein), Lipase (fats), Trypsin" },
      { topic: "Bile juice (Liver)", rule: "No enzyme; emulsifies fats & makes acidic chyme alkaline" },
      { topic: "Villi (Small intestine)", rule: "Finger-like projections maximising surface area for absorption" },
      { topic: "Xylem vs Phloem", rule: "Xylem: water/minerals (upward) • Phloem: food/translocation (bidirectional)" },
      { topic: "Double circulation", rule: "Blood passes through heart twice per cycle (pulmonary + systemic)" },
      { topic: "Nephron steps", rule: "Ultrafiltration (Bowman's capsule) → Selective reabsorption → Secretion" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark", count: "8 Qs (incl. 2 Assertion–Reason ✓)" },
      { type: "PART B – 2 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART C – 3 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART D – 4 Marks (Case Study)", count: "4 Qs (Included ✓)" },
      { type: "PART E – 5 Marks (Long Answer)", count: "4 Qs (Included ✓)" }
    ],
    questions: [
      { id: "sc5_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. State the role of hydrochloric acid (HCl) in the human stomach.",
        ans: "<div class='step-line'>1. Creates an <b>acidic medium</b> required to activate the protein-digesting enzyme <b>pepsin</b>.<br>2. Kills harmful germs/bacteria entering with food.</div><span class='ans-box'>Activates pepsin &amp; kills germs</span>",
        teacherNote: "Mucus protects the inner stomach lining from HCl corrosion!",
        practice: { q: "Which substance protects stomach walls from HCl?", ans: "<b>Mucus</b>." },
        steps: [{ badge: "Two Roles", html: "Acidic medium for pepsin; kills bacteria." }] },
      { id: "sc5_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Why do herbivores have a longer small intestine than carnivores?",
        ans: "<div class='step-line'>Herbivores eat plant cellulose, which is <b>difficult and slow to digest</b>. Meat eaten by carnivores digests easily, so herbivores need a longer small intestine.</div><span class='ans-box'>To digest cellulose completely</span>",
        teacherNote: "Keyword: <b>cellulose</b> takes longer to digest!",
        practice: { q: "Where does complete digestion of food occur?", ans: "<b>Small intestine</b>." },
        steps: [{ badge: "Reason", html: "Cellulose digestion needs longer tract." }] },
      { id: "sc5_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. What is the function of guard cells around stomata?",
        ans: "<div class='step-line'>Guard cells regulate the <b>opening and closing of stomatal pores</b>: swelling with water opens stomata for gas exchange &amp; transpiration; shrinking closes them to prevent water loss.</div><span class='ans-box'>Open/close stomatal pores</span>",
        teacherNote: "In desert plants, stomata open at <b>night</b> to absorb CO₂ and conserve water!",
        practice: { q: "Name the pore used for gaseous exchange in woody stems.", ans: "<b>Lenticels</b>." },
        steps: [{ badge: "Mechanism", html: "Water enters → swell/open; water leaves → shrink/close." }] },
      { id: "sc5_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Why do rings of cartilage surround the human trachea (windpipe)?",
        ans: "<div class='step-line'>C-shaped rings of cartilage ensure the air passage <b>does not collapse</b> even when there is very little air inside.</div><span class='ans-box'>Prevents trachea from collapsing</span>",
        teacherNote: "Frequent 1-mark CBSE board question — always write <b>does not collapse</b>.",
        practice: { q: "Where does actual gas exchange happen inside the lungs?", ans: "<b>Alveoli</b>." },
        steps: [{ badge: "Function", html: "Keeps airway open continuously." }] },
      { id: "sc5_q17", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. State the role of saliva in the digestion of food.",
        ans: "<div class='step-line'>Saliva contains the enzyme <b>salivary amylase</b>, which breaks down complex <b>starch into simple sugars (maltose)</b>. It also moistens food so it can be swallowed smoothly.</div><span class='ans-box'>Breaks starch → sugar &amp; moistens food</span>",
        teacherNote: "Digestion starts right in the <b>mouth</b> — don't say stomach!",
        practice: { q: "Which chemical test detects starch remaining in chewed bread?", ans: "<b>Iodine solution</b> (turns blue-black if starch is present)." },
        steps: [{ badge: "Enzyme", html: "Salivary amylase digests starch → simple sugars." }, { badge: "Wet Food", html: "Moistens food for easy swallowing." }] },
      { id: "sc5_q18", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Name the energy currency produced during cellular respiration. Where is most of it synthesised?",
        ans: "<div class='step-line'>The energy currency of most cellular processes is <b>ATP (Adenosine Triphosphate)</b>, mainly synthesised inside the <b>mitochondria</b> during aerobic respiration.</div><span class='ans-box'>ATP (synthesised in mitochondria)</span>",
        teacherNote: "1 ATP releases about <b>30.5 kJ/mol</b> of energy when its terminal phosphate linkage is broken using water!",
        practice: { q: "Expand ATP.", ans: "<b>Adenosine Triphosphate</b>." },
        steps: [{ badge: "Molecule", html: "<b>ATP</b> (Adenosine Triphosphate)." }, { badge: "Site", html: "<b>Mitochondria</b> (aerobic breakdown)." }] },
      { id: "sc5_q19", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q7. <b>Assertion (A):</b> Veins have valves whereas arteries generally do not.<br><b>Reason (R):</b> Blood flows through veins under low pressure and valves prevent its backflow.",
        ans: "<div class='step-line'><b>Assertion (A):</b> True — veins carry blood back to the heart and contain one-way valves; arteries carry blood under high pressure and lack valves.</div><div class='step-line'><b>Reason (R):</b> True — because venous blood pressure is low, valves ensure blood flows in one direction only towards the heart, preventing backflow.</div><span class='ans-box'>(a) Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "For Assertion–Reason items, always verify: (1) Is A true? (2) Is R true? (3) Does R explain <i>why</i> A happens?",
        practice: { q: "Why do arteries have thick elastic walls?", ans: "Blood emerges from the heart under <b>high pressure</b>." },
        steps: [{ badge: "Check A & R", html: "Both A and R are <b>true</b>." }, { badge: "Link", html: "Low pressure explains why valves are needed → <b>Option (a)</b>." }] },
      { id: "sc5_q20", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q8. <b>Assertion (A):</b> The inner lining of the small intestine has numerous finger-like projections called villi.<br><b>Reason (R):</b> Villi secrete hydrochloric acid to kill bacteria entering the intestine.",
        ans: "<div class='step-line'><b>Assertion (A):</b> True — villi richly supplied with blood vessels cover the inner lining of the small intestine to increase surface area for absorption.</div><div class='step-line'><b>Reason (R):</b> False — hydrochloric acid (HCl) is secreted by gastric glands in the <b>stomach</b>, not by villi.</div><span class='ans-box'>(c) A is true, but R is false.</span>",
        teacherNote: "Watch out for swapped organ functions in CBSE Assertion–Reason questions (villi = absorption, stomach = HCl)!",
        practice: { q: "Which lining contains villi in the digestive tract?", ans: "<b>Small intestine</b>." },
        steps: [{ badge: "Check A", html: "Villi line small intestine → <b>True</b>." }, { badge: "Check R", html: "HCl comes from stomach, not villi → <b>False → Option (c)</b>." }] },
      { id: "sc5_q05", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q9. Write the three main events that occur during photosynthesis.",
        ans: "<div class='step-line'>1. <b>Absorption</b> of light energy by chlorophyll.<br>2. <b>Conversion</b> of light energy to chemical energy &amp; splitting of water (H₂O → H₂ + O₂).<br>3. <b>Reduction</b> of carbon dioxide (CO₂) into carbohydrates (glucose).</div><span class='ans-box'>Absorb → Split H₂O → Reduce CO₂</span>",
        teacherNote: "These steps do NOT have to happen immediately one after the other (e.g. desert plants absorb CO₂ at night!).",
        practice: { q: "Write the balanced equation for photosynthesis.", ans: "6CO₂ + 12H₂O → <b>C₆H₁₂O₆ + 6O₂ + 6H₂O</b>." },
        steps: [{ badge: "Events", html: "1. Light absorption; 2. Photolysis of water; 3. CO₂ reduction." }] },
      { id: "sc5_q06", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q10. What is the role of bile juice in digestion even though it contains no digestive enzymes?",
        ans: "<div class='step-line'>1. Makes acidic food coming from the stomach <b>alkaline</b> so pancreatic enzymes (trypsin, lipase) can work.<br>2. <b>Emulsifies fats</b> — breaks large fat globules into smaller droplets, increasing surface area for lipase.</div><span class='ans-box'>Alkaline medium + Fat emulsification</span>",
        teacherNote: "Secreted by <b>liver</b>, stored in <b>gall bladder</b>!",
        practice: { q: "Which organ secretes bile juice?", ans: "<b>Liver</b> (stored in gall bladder)." },
        steps: [{ badge: "Two Roles", html: "Neutralises acid; emulsifies fats for lipase." }] },
      { id: "sc5_q07", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Differentiate between arteries and veins (any two points).",
        ans: "<div class='step-line'><b>Arteries:</b> Carry blood <i>away</i> from heart under high pressure → <b>thick elastic walls</b>; usually no valves.<br><b>Veins:</b> Carry blood <i>back</i> to heart under low pressure → <b>thinner walls</b>; possess <b>valves</b> to prevent backflow.</div><span class='ans-box'>Thick wall (no valve) vs Thin wall (valves)</span>",
        teacherNote: "Exception: <b>Pulmonary artery</b> carries deoxygenated blood; <b>pulmonary vein</b> carries oxygenated blood!",
        practice: { q: "Why do ventricles have thicker walls than atria?", ans: "They pump blood to the <b>entire body / lungs</b> under higher pressure." },
        steps: [{ badge: "Arteries", html: "Away from heart, thick walls, high pressure." }, { badge: "Veins", html: "To heart, thin walls, valves prevent backflow." }] },
      { id: "sc5_q08", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Why is diffusion alone insufficient to meet the oxygen requirement of multicellular organisms like humans?",
        ans: "<div class='step-line'>In large multicellular organisms, <b>not all cells are in direct contact</b> with the environment. Diffusion is very slow and would take years to supply oxygen to internal organs — hence specialised respiratory and circulatory systems are needed.</div><span class='ans-box'>Too slow; internal cells lack direct contact</span>",
        teacherNote: "Fun NCERT fact: Without haemoglobin, O₂ would take ~3 years to diffuse from lungs to toes!",
        practice: { q: "Name the respiratory pigment in human RBCs.", ans: "<b>Haemoglobin</b>." },
        steps: [{ badge: "Reason", html: "Not all cells touch air; diffusion is too slow." }] },
      { id: "sc5_q21", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. How do <i>Amoeba</i> and <i>Paramoecium</i> obtain their nutrition?",
        ans: "<div class='step-line'><b>Amoeba:</b> Uses temporary finger-like extensions (<b>pseudopodia</b>) to engulf food particles, forming a <b>food vacuole</b> where digestion occurs; wastes are thrown out via cell surface.</div><div class='step-line'><b>Paramoecium:</b> Has a definite shape; movement of hair-like <b>cilia</b> covering the whole cell sweeps food to a specific spot on the surface.</div><span class='ans-box'>Pseudopodia (Amoeba) • Cilia (Paramoecium)</span>",
        teacherNote: "Both are unicellular organisms showing <b>holozoic</b> nutrition!",
        practice: { q: "Where does digestion take place inside Amoeba?", ans: "Inside the <b>food vacuole</b>." },
        steps: [{ badge: "Amoeba", html: "Pseudopodia fuse → food vacuole." }, { badge: "Paramoecium", html: "Cilia move food to a fixed spot." }] },
      { id: "sc5_q22", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Why do fishes have a two-chambered heart whereas birds and mammals have a four-chambered heart?",
        ans: "<div class='step-line'><b>Fishes (2 chambers):</b> Blood passes through the heart only <b>once</b> per cycle (gill oxygenation → body). Being cold-blooded, they have lower energy demands and can tolerate some mixing of blood.</div><div class='step-line'><b>Birds &amp; Mammals (4 chambers):</b> Complete separation of oxygenated and deoxygenated blood delivers maximum O₂ efficiently to meet high energy needs for maintaining constant body temperature.</div><span class='ans-box'>Single circulation (low E) vs Double (high E)</span>",
        teacherNote: "Amphibians and most reptiles have <b>3-chambered hearts</b> (tolerate some mixing because they are cold-blooded)!",
        practice: { q: "How many chambers does a frog's heart have?", ans: "<b>3 chambers</b>." },
        steps: [{ badge: "Fish", html: "2 chambers, single circulation." }, { badge: "Birds/Mammals", html: "4 chambers, no mixing, constant body temperature." }] },
      { id: "sc5_q23", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. What is lymph (tissue fluid)? State any two functions of the lymphatic system.",
        ans: "<div class='step-line'><b>Lymph:</b> A colourless fluid containing plasma, proteins (less than blood), and blood cells that escapes through pores in capillary walls into intercellular spaces.</div><div class='step-line'><b>Functions:</b> (1) Carries <b>digested and absorbed fat</b> from the intestine. (2) Drains excess tissue fluid from extracellular spaces back into the blood.</div><span class='ans-box'>Carries absorbed fat • Drains excess fluid</span>",
        teacherNote: "Lymph is colourless because it lacks <b>red blood cells (haemoglobin)</b>!",
        practice: { q: "Is lymph red or colourless?", ans: "<b>Colourless</b> (contains less protein and no RBCs)." },
        steps: [{ badge: "Definition", html: "Colourless tissue fluid from capillary pores." }, { badge: "2 Functions", html: "Transports absorbed fats; drains excess fluid." }] },
      { id: "sc5_q09", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q16. Compare aerobic and anaerobic respiration (oxygen, site, products, energy yield).",
        ans: "<div class='step-line'><b>Aerobic:</b> Requires O₂ • Occurs in cytoplasm + <b>mitochondria</b> • End products: <b>CO₂ + H₂O</b> • <b>High</b> energy yield.</div><div class='step-line'><b>Anaerobic:</b> No O₂ • Occurs in <b>cytoplasm</b> only • End products: <b>Ethanol + CO₂</b> (yeast) or <b>Lactic acid</b> (muscles) • <b>Low</b> energy yield.</div><span class='ans-box'>O₂ &amp; mitochondria (high E) vs No O₂ (low E)</span>",
        teacherNote: "Remember: Glucose → Pyruvate (3-C) ALWAYS happens in the <b>cytoplasm</b> first!",
        practice: { q: "What causes cramps in athletes after sprinting?", ans: "Accumulation of <b>lactic acid</b> in muscle cells." },
        steps: [{ badge: "Aerobic", html: "With O₂, mitochondria, CO₂ + H₂O, high ATP." }, { badge: "Anaerobic", html: "No O₂, cytoplasm, ethanol/lactic acid, low ATP." }] },
      { id: "sc5_q10", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q17. Distinguish between transport in xylem and phloem (3 points).",
        ans: "<div class='step-line'><b>Xylem:</b> (1) Transports <b>water &amp; minerals</b>. (2) Movement is <b>unidirectional</b> (roots → leaves). (3) Driven by <b>physical forces</b> (transpiration pull &amp; root pressure).</div><div class='step-line'><b>Phloem:</b> (1) Transports <b>food/sucrose</b> (translocation). (2) Movement is <b>bidirectional</b> (up &amp; down). (3) Requires <b>ATP energy</b>.</div><span class='ans-box'>Xylem: water (up) • Phloem: food (both ways)</span>",
        teacherNote: "Memory trick: <b>X</b>ylem = water; <b>Ph</b>loem = <b>F</b>ood!",
        practice: { q: "Name the energy currency used in phloem translocation.", ans: "<b>ATP</b>." },
        steps: [{ badge: "Xylem", html: "Water/minerals, upward, physical forces." }, { badge: "Phloem", html: "Food, bidirectional, uses ATP." }] },
      { id: "sc5_q11", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q18. How are alveoli designed to maximise exchange of gases?",
        ans: "<div class='step-line'>1. Millions of balloon-like sacs provide an <b>enormous surface area</b> (~80 m²).<br>2. Walls are <b>extremely thin</b> (single-cell thick) for fast diffusion.<br>3. Surrounded by a dense network of <b>blood capillaries</b> to carry O₂ away and bring CO₂.</div><span class='ans-box'>Large area • Thin walls • Capillary network</span>",
        teacherNote: "Same 3 design rules also explain villi in small intestine!",
        practice: { q: "What keeps lungs from emptying completely on exhalation?", ans: "<b>Residual volume</b> of air." },
        steps: [{ badge: "3 Features", html: "Huge surface area, thin walls, rich capillaries." }] },
      { id: "sc5_q12", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q19. Mention any three strategies used by plants to get rid of excretory waste.",
        ans: "<div class='step-line'>1. Release excess <b>O₂</b> (photosynthesis), <b>CO₂</b> (respiration), and excess <b>water</b> (transpiration) via stomata.<br>2. Store wastes as <b>resins and gums</b> in old xylem.<br>3. Store wastes in dead leaves that fall off, or excrete some wastes into surrounding soil.</div><span class='ans-box'>Gases/transpiration • Resins/gums • Leaf fall</span>",
        teacherNote: "Very common 3-mark NCERT biology question!",
        practice: { q: "Where do plants store resins and gums?", ans: "In <b>old xylem</b>." },
        steps: [{ badge: "Methods", html: "Stomata gases, old xylem gums/resins, falling leaves." }] },
      { id: "sc5_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q20. Explain the mechanism of breathing (inhalation and exhalation) in human beings.",
        ans: "<div class='step-line'><b>Inhalation:</b> Ribs lift upward and outward; diaphragm <b>flattens</b> → chest cavity volume increases → air pressure inside drops → outside air rushes in to fill the alveoli.</div><div class='step-line'><b>Exhalation:</b> Ribs move downward and inward; diaphragm relaxes (domes upward) → chest cavity volume decreases → pressure increases → CO₂-rich air is pushed out.</div><div class='step-line'><b>Note:</b> A small <b>residual volume</b> of air always stays inside the lungs to ensure sufficient time for O₂ absorption and CO₂ release.</div><span class='ans-box'>Diaphragm flattens (in) • Domes up (out)</span>",
        teacherNote: "Volume ↑ ⇒ Pressure ↓ (inhalation); Volume ↓ ⇒ Pressure ↑ (exhalation)!",
        practice: { q: "Which dome-shaped muscular sheet separates chest and abdominal cavities?", ans: "<b>Diaphragm</b>." },
        steps: [{ badge: "Inhalation", html: "Ribs up, diaphragm flat → volume ↑ → air enters." }, { badge: "Exhalation", html: "Ribs down, diaphragm dome → air pushed out." }] },
      { id: "sc5_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. What is transpiration? Explain how root pressure and transpiration pull lift water through xylem in tall trees.",
        ans: "<div class='step-line'><b>Transpiration:</b> Loss of water in the form of vapour from aerial parts of a plant (mainly stomata).</div><div class='step-line'><b>1. Root pressure (major at night):</b> Root cells actively take up ions from soil, creating a concentration difference; water moves into roots and pushes water slightly upward.</div><div class='step-line'><b>2. Transpiration pull (major during day):</b> Evaporation of water from leaf cells creates a <b>suction force</b> pulling a continuous water column upward from the roots through xylem vessels.</div><span class='ans-box'>Root pressure (push) + Transpiration pull (suction)</span>",
        teacherNote: "Transpiration also helps in <b>temperature regulation</b> of the plant!",
        practice: { q: "Which force is more important for lifting water in tall trees during daytime?", ans: "<b>Transpiration pull</b>." },
        steps: [{ badge: "Definition", html: "Water vapour loss via stomata." }, { badge: "2 Forces", html: "Root pressure (night push) + Transpiration pull (day suction)." }] },
      { id: "sc5_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Describe the role of platelets in blood clotting and explain why blood vessels require a leakage-repair mechanism.",
        ans: "<div class='step-line'><b>Why needed:</b> Blood vessels are a closed pumping network. Any bleeding or leakage causes loss of blood and <b>reduces blood pressure</b>, lowering the efficiency of the heart's pumping system.</div><div class='step-line'><b>Role of platelets:</b> Platelets circulate in blood and gather at the site of injury, plugging leaks by helping form a <b>blood clot</b> to stop further bleeding immediately.</div><span class='ans-box'>Platelets clot blood → maintain pressure</span>",
        teacherNote: "Keyword to score full 3 marks: leakage reduces <b>pumping efficiency</b>!",
        practice: { q: "Which blood component transports oxygen and which helps clot blood?", ans: "<b>RBCs (haemoglobin)</b> carry O₂; <b>platelets</b> clot blood." },
        steps: [{ badge: "Problem", html: "Leakage drops pressure → lowers pumping efficiency." }, { badge: "Fix", html: "Platelets clot blood at injury site." }] },
      { id: "sc5_q13", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q23. What is double circulation in humans? Trace the complete flow of blood through the heart and explain why separation of oxygenated and deoxygenated blood is necessary.",
        ans: "<div class='step-line'>In each complete cycle, blood passes through the heart <b>twice</b>: (1) <b>Pulmonary circulation:</b> Right ventricle → lungs (oxygenation) → Left atrium. (2) <b>Systemic circulation:</b> Left ventricle → body (via aorta) → Right atrium (via vena cava).</div><div class='step-line'><i>Why necessary:</i> Humans are <b>warm-blooded</b> with high energy demand; complete separation prevents mixing and ensures efficient O₂ supply to maintain constant body temperature.</div><span class='ans-box'>2 circuits: Lungs &amp; Body (High O₂ efficiency)</span>",
        visualHtml: "<div class='diagram-box'><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 320' role='img' aria-label='Schematic diagram of human double circulation'><defs><marker id='ch5h-blue' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0 1 L10 5 L0 9 z' fill='#2563eb'/></marker><marker id='ch5h-red' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0 1 L10 5 L0 9 z' fill='#dc2626'/></marker></defs><rect x='2' y='2' width='636' height='316' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><rect x='225' y='18' width='190' height='46' rx='23' fill='#e0f2fe' stroke='#0f172a' stroke-width='2'/><text x='320' y='38' text-anchor='middle' font-family='system-ui,sans-serif' font-size='14' font-weight='800' fill='#0f172a'>LUNGS</text><text x='320' y='54' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' fill='#334155'>Gas exchange (O₂ in, CO₂ out)</text><rect x='215' y='112' width='210' height='104' rx='14' fill='#ffffff' stroke='#0f172a' stroke-width='2.2'/><line x1='320' y1='112' x2='320' y2='216' stroke='#0f172a' stroke-width='2.5'/><line x1='215' y1='164' x2='425' y2='164' stroke='#1e293b' stroke-width='1.6' stroke-dasharray='4,3'/><rect x='218' y='115' width='100' height='47' rx='8' fill='#dbeafe'/><rect x='218' y='166' width='100' height='47' rx='8' fill='#bfdbfe'/><rect x='322' y='115' width='100' height='47' rx='8' fill='#fee2e2'/><rect x='322' y='166' width='100' height='47' rx='8' fill='#fecaca'/><text x='268' y='136' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#1e3a8a'>Right Atrium</text><text x='268' y='152' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10' fill='#1e40af'>(RA)</text><text x='268' y='187' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#1e3a8a'>Right Ventricle</text><text x='268' y='203' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10' fill='#1e40af'>(RV)</text><text x='372' y='136' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#991b1b'>Left Atrium</text><text x='372' y='152' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10' fill='#b91c1c'>(LA)</text><text x='372' y='187' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#991b1b'>Left Ventricle</text><text x='372' y='203' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10' fill='#b91c1c'>(LV)</text><text x='320' y='105' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#0f172a'>HUMAN HEART (4 Chambers)</text><rect x='220' y='254' width='200' height='44' rx='10' fill='#f1f5f9' stroke='#0f172a' stroke-width='2'/><text x='320' y='274' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13.5' font-weight='800' fill='#0f172a'>BODY ORGANS</text><text x='320' y='289' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' fill='#334155'>Tissues use O₂, release CO₂</text><path d='M215 190 L155 190 L155 41 L220 41' fill='none' stroke='#2563eb' stroke-width='3' marker-end='url(#ch5h-blue)'/><text x='145' y='112' text-anchor='end' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#1d4ed8'>Pulmonary Artery</text><text x='145' y='126' text-anchor='end' font-family='system-ui,sans-serif' font-size='9.5' fill='#1e40af'>(Deoxygenated)</text><path d='M415 41 L485 41 L485 138 L430 138' fill='none' stroke='#dc2626' stroke-width='3' marker-end='url(#ch5h-red)'/><text x='495' y='88' text-anchor='start' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#b91c1c'>Pulmonary Vein</text><text x='495' y='102' text-anchor='start' font-family='system-ui,sans-serif' font-size='9.5' fill='#991b1b'>(Oxygenated)</text><path d='M425 190 L520 190 L520 276 L425 276' fill='none' stroke='#dc2626' stroke-width='3' marker-end='url(#ch5h-red)'/><text x='530' y='230' text-anchor='start' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#b91c1c'>Aorta</text><text x='530' y='244' text-anchor='start' font-family='system-ui,sans-serif' font-size='9.5' fill='#991b1b'>(O₂-rich blood)</text><path d='M220 276 L115 276 L115 138 L210 138' fill='none' stroke='#2563eb' stroke-width='3' marker-end='url(#ch5h-blue)'/><text x='105' y='215' text-anchor='end' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#1d4ed8'>Vena Cava</text><text x='105' y='229' text-anchor='end' font-family='system-ui,sans-serif' font-size='9.5' fill='#1e40af'>(CO₂-rich blood)</text><path d='M268 158 L268 169' fill='none' stroke='#2563eb' stroke-width='2.2' marker-end='url(#ch5h-blue)'/><path d='M372 158 L372 169' fill='none' stroke='#dc2626' stroke-width='2.2' marker-end='url(#ch5h-red)'/><rect x='14' y='14' width='128' height='44' rx='7' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><line x1='22' y1='29' x2='44' y2='29' stroke='#dc2626' stroke-width='3'/><text x='50' y='33' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#991b1b'>Oxygenated (O₂)</text><line x1='22' y1='46' x2='44' y2='46' stroke='#2563eb' stroke-width='3'/><text x='50' y='50' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#1e3a8a'>Deoxygenated</text></svg><div class='diagram-cap'>Fig. 5.1 — Schematic flow of Double Circulation in the Human Heart (Pulmonary + Systemic Circuits)</div></div>",
        teacherNote: "Left side of heart = ALWAYS oxygenated (L-O); Right side = deoxygenated! Notice pulmonary artery is the ONLY artery carrying deoxygenated blood.",
        practice: { q: "How many chambers does a fish heart have?", ans: "<b>2 chambers</b> (single circulation)." },
        steps: [
          {
            badge: "Meaning of double circulation",
            html: "<div class='bb-factor-box'><div>In humans, blood passes through the heart <b>twice</b> during one complete cycle of the body.</div><div style='margin-top:8px;'>• <b>Pulmonary Circulation:</b> Heart ↔ Lungs<br>• <b>Systemic Circulation:</b> Heart ↔ Body organs</div><div style='margin-top:8px;'><span class='bb-ans-pill'>2 Complete Circuits per Cycle</span></div></div><div class='bb-sub-ans'><b>Key Fact:</b> The muscular septum divides the heart into right and left halves to stop blood from mixing.</div>",
            note: "Students, in human beings, blood passes through the heart twice in one complete cycle. First, it travels between the heart and the lungs. Second, it travels between the heart and the rest of the body. This is called double circulation.",
            speech: "Students, first let us understand double circulation. In human beings, blood passes through the heart twice during one complete cycle around the body. The first loop between the heart and the lungs is called pulmonary circulation. The second loop between the heart and the body organs is called systemic circulation. A thick wall called the septum keeps the right and left sides separate."
          },
          {
            badge: "Pulmonary circulation (deoxygenated path)",
            html: "<div class='bb-factor-box'><div><b>Deoxygenated blood flow:</b><br>Body organs → <b>Vena Cava</b> → <b>Right Atrium (RA)</b> → <b>Right Ventricle (RV)</b> → <b>Pulmonary Artery</b> → <b>Lungs</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>RA → RV → Pulmonary Artery → Lungs</span></div></div><div class='bb-sub-ans'>In the lungs, carbon dioxide is given out and oxygen is absorbed into the blood.</div>",
            note: "Let us trace the blue path first. Carbon dioxide rich blood from the body enters the right atrium through the vena cava, moves down to the right ventricle, and is pumped through the pulmonary artery to the lungs for oxygenation.",
            speech: "Now let us trace the pulmonary circuit. Carbon dioxide rich blood returns from body organs through the vena cava into the right atrium. It then moves into the right ventricle, which pumps it through the pulmonary artery to the lungs. Remember, the pulmonary artery is the special artery that carries deoxygenated blood."
          },
          {
            badge: "Systemic circulation (oxygenated path)",
            html: "<div class='bb-factor-box'><div><b>Oxygenated blood flow:</b><br>Lungs → <b>Pulmonary Vein</b> → <b>Left Atrium (LA)</b> → <b>Left Ventricle (LV)</b> → <b>Aorta</b> → <b>Body organs</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Lungs → LA → LV → Aorta → Body</span></div></div><div class='bb-sub-ans'>The <b>left ventricle</b> has the thickest muscular wall because it pumps blood to the entire body.</div>",
            note: "After picking up oxygen in the lungs, blood returns via the pulmonary vein into the left atrium, moves into the thick-walled left ventricle, and is pumped out through the aorta to every organ in the body.",
            speech: "Next let us trace the systemic circuit. Oxygen rich blood returns from the lungs through the pulmonary vein into the left atrium. It flows into the left ventricle, which has the thickest muscular wall, and is pumped out through the aorta to all body organs. Remember, the pulmonary vein carries oxygenated blood."
          },
          {
            badge: "Why separation is necessary",
            html: "<div class='bb-factor-box'><div>Humans are <b>warm-blooded</b> animals and continuously use energy to maintain a constant body temperature.</div><div style='margin-top:6px;'>Complete separation of oxygenated and deoxygenated blood prevents mixing and ensures a <b>highly efficient supply of oxygen</b> to cells.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>High O₂ Efficiency → Constant Body Temperature</span></div></div>",
            note: "Why must oxygenated and deoxygenated blood never mix? Because humans are warm-blooded animals needing plenty of oxygen constantly to generate energy and keep body temperature steady.",
            speech: "Now ask why separation is necessary. Humans are warm-blooded animals with a very high energy demand to maintain a constant body temperature. Preventing oxygenated and deoxygenated blood from mixing guarantees a highly efficient supply of oxygen to every tissue."
          },
          {
            badge: "CBSE quick revision table",
            html: "<table class='bb-table'><thead><tr><th>Vessel</th><th>Path</th><th>Blood Type</th></tr></thead><tbody><tr><td><b>Vena Cava</b></td><td>Body → Right Atrium</td><td>Deoxygenated (CO₂)</td></tr><tr><td><b>Pulmonary Artery</b></td><td>Right Ventricle → Lungs</td><td>Deoxygenated (CO₂)</td></tr><tr><td><b>Pulmonary Vein</b></td><td>Lungs → Left Atrium</td><td>Oxygenated (O₂)</td></tr><tr><td><b>Aorta</b></td><td>Left Ventricle → Body</td><td>Oxygenated (O₂)</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Do NOT write that arteries always carry oxygenated blood! The <b>pulmonary artery</b> carries deoxygenated blood, and the <b>pulmonary vein</b> carries oxygenated blood.</div>",
            note: "Important exam tip: do not forget the pulmonary exceptions! Pulmonary artery carries deoxygenated blood, and pulmonary vein carries oxygenated blood.",
            speech: "Let us review the summary table for board examination presentation. Vena cava brings deoxygenated blood to the right atrium. Pulmonary artery carries deoxygenated blood to the lungs. Pulmonary vein brings oxygenated blood to the left atrium. Aorta carries oxygenated blood to the body. One important exam tip: never assume all arteries carry oxygenated blood, because the pulmonary artery carries deoxygenated blood and the pulmonary vein carries oxygenated blood."
          }
        ] },
      { id: "sc5_q14", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q24. Describe the structure of a nephron and explain the three steps of urine formation. Name four substances selectively reabsorbed.",
        ans: "<div class='step-line'>A nephron has a cup-shaped <b>Bowman's capsule</b> (holding capillary cluster <b>glomerulus</b>) connected to a coiled tubular duct leading to a collecting duct.</div><div class='step-line'><b>1. Glomerular filtration:</b> Wastes, water, glucose, amino acids, salts filter into Bowman's capsule.<br><b>2. Selective reabsorption:</b> Useful substances (<b>glucose, amino acids, salts, major water</b>) are reabsorbed along the tubule.<br><b>3. Collection:</b> Remaining urine passes via ureters → urinary bladder → urethra.</div><span class='ans-box'>Glucose • Amino acids • Salts • Water</span>",
        visualHtml: "<div class='diagram-box'><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 295' role='img' aria-label='Labeled diagram of a human nephron'><defs><marker id='ch5n-arr' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 1 L10 5 L0 9 z' fill='#0f172a'/></marker></defs><rect x='2' y='2' width='636' height='291' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><path d='M45 78 L112 78' stroke='#dc2626' stroke-width='5' fill='none' marker-end='url(#ch5n-arr)'/><text x='36' y='62' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#991b1b'>Branch of</text><text x='36' y='75' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#991b1b'>Renal Artery</text><path d='M165 44 C118 44 102 72 102 98 C102 128 122 148 164 148 L195 148' fill='#fef3c7' stroke='#0f172a' stroke-width='2.4'/><path d='M116 78 C126 60 156 62 152 84 C148 106 118 102 134 118 C148 132 172 106 164 82' fill='none' stroke='#dc2626' stroke-width='3'/><path d='M164 82 L195 72 L255 72 L255 215 C255 232 308 232 308 215 L308 118 L398 118' fill='none' stroke='#dc2626' stroke-width='2' stroke-dasharray='5,3' opacity='0.8'/><path d='M195 142 L238 142 C265 142 265 240 296 240 L330 240 C360 240 356 140 388 140 L446 140 C464 140 472 128 472 110 L472 52' fill='none' stroke='#b45309' stroke-width='11' stroke-linecap='round' opacity='0.28'/><path d='M195 142 L238 142 C265 142 265 240 296 240 L330 240 C360 240 356 140 388 140 L446 140 C464 140 472 128 472 110' fill='none' stroke='#0f172a' stroke-width='2.5' fill-rule='evenodd'/><rect x='464' y='54' width='18' height='196' rx='6' fill='#fde68a' stroke='#0f172a' stroke-width='2.2'/><path d='M473 250 L473 274' stroke='#0f172a' stroke-width='2.5' marker-end='url(#ch5n-arr)'/><line x1='138' y1='64' x2='175' y2='28' stroke='#334155' stroke-width='1.3'/><text x='180' y='30' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#991b1b'>Glomerulus</text><text x='180' y='43' font-family='system-ui,sans-serif' font-size='9.5' fill='#334155'>(Capillary tuft: ultrafiltration)</text><line x1='128' y1='140' x2='88' y2='184' stroke='#334155' stroke-width='1.3'/><text x='16' y='198' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a'>Bowman&apos;s Capsule</text><text x='16' y='211' font-family='system-ui,sans-serif' font-size='9.5' fill='#334155'>(Collects initial filtrate)</text><rect x='232' y='252' width='168' height='32' rx='6' fill='#dcfce7' stroke='#15803d' stroke-width='1.4'/><text x='316' y='265' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#14532d'>Selective Reabsorption</text><text x='316' y='278' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9' fill='#166534'>Glucose, amino acids, salts, water</text><line x1='313' y1='240' x2='313' y2='252' stroke='#15803d' stroke-width='1.5'/><line x1='406' y1='118' x2='406' y2='86' stroke='#334155' stroke-width='1.3'/><text x='352' y='72' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#b91c1c'>Capillary Network</text><text x='352' y='84' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9' fill='#334155'>(Reabsorbs useful solutes)</text><text x='492' y='118' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a'>Collecting Duct</text><text x='492' y='132' font-family='system-ui,sans-serif' font-size='9.5' fill='#334155'>(Gathers urine from</text><text x='492' y='144' font-family='system-ui,sans-serif' font-size='9.5' fill='#334155'>many nephrons)</text><text x='492' y='268' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a'>To Ureter → Bladder</text><text x='232' y='128' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#92400e'>Tubular Part</text></svg><div class='diagram-cap'>Fig. 5.2 — Structure of a Nephron showing Glomerular Filtration, Tubular Reabsorption &amp; Collecting Duct</div></div>",
        teacherNote: "Don't forget the 4 reabsorbed substances — examiners check all four: glucose, amino acids, salts, water!",
        practice: { q: "What is the main nitrogenous waste removed by human kidneys?", ans: "<b>Urea</b>." },
        steps: [
          {
            badge: "Structure of a nephron",
            html: "<div class='bb-factor-box'><div>Each kidney contains about <b>one million nephrons</b> — the basic filtration units.</div><div style='margin-top:8px;'>• <b>Bowman&apos;s capsule:</b> Cup-shaped end holding a capillary cluster.<br>• <b>Glomerulus:</b> Cluster of very thin-walled blood capillaries.<br>• <b>Tubular part:</b> Long coiled duct wrapped in capillaries.<br>• <b>Collecting duct:</b> Gathers urine leading to the ureter.</div></div>",
            note: "Students, each human kidney contains nearly one million tiny filtration units called nephrons. A nephron begins with a cup-shaped Bowman's capsule enclosing a cluster of blood capillaries called the glomerulus, followed by a coiled tubule and a collecting duct.",
            speech: "Students, let us understand the structure of a nephron, the filtration unit of the kidney. Each kidney contains about one million nephrons. It starts with a cup-shaped Bowman's capsule containing a thin-walled capillary cluster called the glomerulus. This opens into a long coiled tubule surrounded by capillaries, which finally drains into a collecting duct."
          },
          {
            badge: "Step 1: Glomerular filtration",
            html: "<div class='bb-factor-box'><div>Blood carrying wastes enters the <b>glomerulus</b> under high pressure.</div><div style='margin-top:6px;'>Water, urea, uric acid, glucose, amino acids, and salts filter into <b>Bowman&apos;s capsule</b> as initial filtrate.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Filtration occurs in Bowman&apos;s Capsule</span></div></div>",
            note: "First step is glomerular filtration. Under pressure, small molecules like water, urea, glucose, amino acids, and salts pass from the glomerulus capillaries into Bowman's capsule.",
            speech: "The first step of urine formation is glomerular filtration. Blood enters the glomerulus under pressure, and water along with urea, glucose, amino acids, and salts filters into the Bowman's capsule as the initial filtrate."
          },
          {
            badge: "Step 2: Selective reabsorption",
            html: "<div class='bb-factor-box'><div>As filtrate flows along the coiled tubule, useful substances are pulled <b>back into surrounding blood capillaries</b>:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Glucose • Amino acids • Salts • Major water</span></div></div><div class='bb-sub-ans'>Amount of water reabsorbed depends on how much <b>excess water</b> is in the body and how much <b>dissolved waste</b> needs removal.</div>",
            note: "Second step is selective reabsorption. Remember these four key substances reabsorbed along the tubule: glucose, amino acids, salts, and a major amount of water.",
            speech: "The second step is selective reabsorption. As the filtrate flows along the tubule, the body cannot afford to lose useful materials. Four vital substances are selectively reabsorbed back into the blood: glucose, amino acids, salts, and a major amount of water."
          },
          {
            badge: "Step 3: Collection & excretion",
            html: "<div class='bb-factor-box'><div>Remaining fluid containing urea, uric acid, excess salts, and water is <b>urine</b>.</div><div style='margin-top:8px;'><b>Pathway:</b> Collecting duct → <b>Ureters</b> → <b>Urinary Bladder</b> → <b>Urethra</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Stored in bladder (muscular, nervous control)</span></div></div>",
            note: "Finally, urine enters the collecting duct, flows through the ureters to the muscular urinary bladder where it is stored, and exits via the urethra.",
            speech: "The third step is urine collection. The remaining waste fluid enters the collecting duct, passes through the ureters into the muscular urinary bladder for storage, and leaves the body through the urethra under nervous control."
          },
          {
            badge: "Important CBSE exam checklist",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Healthy kidneys filter about <b>180 litres</b> of initial filtrate per day, but only <b>1 to 2 litres</b> is excreted as urine! Almost all remaining water and useful solutes are selectively reabsorbed along the nephron tubule.</div><div class='bb-factor-box' style='margin-top:10px;'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Main waste:</b> Urea (nitrogenous waste)</div><div class='bb-detail-line'><b>4 Reabsorbed items:</b> Glucose, amino acids, salts, water</div></div></div>",
            note: "Remember this classic CBSE number: 180 litres filtered daily, only 1 to 2 litres excreted as urine!",
            speech: "Important board exam checklist: list all four selectively reabsorbed substances, namely glucose, amino acids, salts, and water. Remember that although healthy kidneys produce about 180 litres of initial filtrate each day, only about one to two litres is excreted as urine because of selective reabsorption."
          }
        ] },
      { id: "sc5_q27", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q25. A student keeps a potted plant with variegated leaves (money plant / <i>Croton</i>) in a dark room for 3 days, then places it in sunlight for 6 hours. One leaf is boiled in water, heated in alcohol using a water bath, washed, and tested with iodine solution. Answer: (i) Why was the plant kept in dark first? (ii) Why is alcohol heated in a water bath? (iii) Which part of the leaf turns blue-black? (iv) What does this prove?",
        ans: "<div class='step-line'><b>(i)</b> To <b>destarch</b> the leaves (existing stored starch is used up during darkness).</div><div class='step-line'><b>(ii)</b> Alcohol is <b>highly inflammable</b>; heating directly over a flame can catch fire. Boiling in alcohol extracts green chlorophyll so colour changes are clearly visible.</div><div class='step-line'><b>(iii)</b> Only the <b>green patches</b> (containing chlorophyll) turn blue-black with iodine; non-green patches stay brown.</div><div class='step-line'><b>(iv)</b> <b>Chlorophyll is essential</b> for photosynthesis (starch formation).</div><span class='ans-box'>Destarch → Water bath → Green = blue-black</span>",
        teacherNote: "Standard NCERT Activity 5.1! Always write <b>destarch</b> for step (i) and <b>inflammable</b> for step (ii).",
        practice: { q: "Which chemical tests for the presence of starch?", ans: "<b>Iodine solution</b> (turns starch blue-black)." },
        steps: [
          {
            badge: "Why keep the plant in the dark?",
            html: "<div class='bb-factor-box'><div>Before starting the experiment, the plant already contains stored starch from earlier days.</div><div style='margin-top:6px;'>Keeping it in darkness for 3 days stops photosynthesis so the plant uses up all stored starch.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (i): To destarch the leaves</span></div></div>",
            note: "Students, first step is destarching. Without keeping the plant in the dark, old starch would give a false blue-black colour even in non-working areas.",
            speech: "Students, let us solve this classic variegated leaf case study step by step. First, why is the potted plant kept in a dark room for three days? Before the experiment starts, leaves already store starch. Darkness halts photosynthesis so the plant consumes that old starch. Answer one: to destarch the leaves."
          },
          {
            badge: "Why use a water bath with alcohol?",
            html: "<div class='bb-factor-box'><div>Boiling in water kills the leaf cells and stops reactions.</div><div style='margin-top:6px;'>Boiling in <b>alcohol</b> removes green <b>chlorophyll</b> (decolourises the leaf) so iodine colour is visible.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (ii): Alcohol is inflammable (safety)</span></div></div>",
            note: "Remember: alcohol dissolves chlorophyll, and we use a water bath because alcohol catches fire easily over a direct flame.",
            speech: "Second, why do we boil the leaf in alcohol placed inside a water bath instead of heating it directly? Alcohol dissolves the green chlorophyll pigment, making the leaf pale so the iodine colour stands out clearly. Because alcohol is highly inflammable, a water bath is used for safety."
          },
          {
            badge: "Iodine test observation",
            html: "<div class='bb-factor-box'><div>Dip the decolourised leaf in dilute <b>iodine solution</b>:</div><div style='margin-top:6px;'>• <b>Green areas</b> (had chlorophyll) → turn <b>blue-black</b> (starch present)<br>• <b>White/yellow areas</b> (no chlorophyll) → stay <b>brownish</b> (no starch)</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (iii): Only green parts turn blue-black</span></div></div>",
            note: "Notice you can trace the original green patches on paper before boiling so you can compare easily after the iodine test!",
            speech: "Third, what happens when we add iodine solution? Only the patches that were originally green turn blue-black, showing starch is present there. The non-green patches remain brownish because no starch was formed."
          },
          {
            badge: "Conclusion & exam tip",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Answer (iv) Conclusion:</b> <b>Chlorophyll is essential for photosynthesis</b> (to produce starch in sunlight).</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> In the parallel <b>CO₂ activity (bell jars + KOH)</b>, remember <b>KOH (potassium hydroxide)</b> absorbs carbon dioxide — proving CO₂ is essential for photosynthesis!</div>",
            note: "Wrap up with the conclusion clearly, and remember the parallel KOH bell-jar activity for board exams.",
            speech: "Finally, answer four: the conclusion is that chlorophyll is essential for photosynthesis. One useful board exam tip: remember the parallel bell jar experiment where potassium hydroxide absorbs carbon dioxide to prove that carbon dioxide is also necessary for photosynthesis."
          }
        ] },
      { id: "sc5_q28", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q26. A patient with kidney failure undergoes haemodialysis (artificial kidney), where blood flows through semi-permeable tubes immersed in a tank of dialysing fluid. (i) How does dialysing fluid compare in osmotic pressure to blood? (ii) How are nitrogenous wastes removed? (iii) How does dialysis differ from a normal kidney? (iv) How much filtrate vs actual urine is formed daily in a healthy adult?",
        ans: "<div class='step-line'><b>(i)</b> Dialysing fluid has the <b>same osmotic pressure</b> as blood, except it is <b>devoid of nitrogenous wastes</b> (like urea).</div><div class='step-line'><b>(ii)</b> By <b>diffusion</b> across the selectively permeable lining of the tubes — wastes move from high concentration (blood) to zero concentration (fluid).</div><div class='step-line'><b>(iii)</b> In a natural kidney, useful solutes are <b>reabsorbed</b> along tubules; in an artificial kidney, there is <b>no reabsorption</b> involved.</div><div class='step-line'><b>(iv)</b> Healthy adults form ~<b>180 L</b> initial filtrate daily, but excrete only <b>1–2 L</b> urine after reabsorption.</div><span class='ans-box'>No waste in fluid • No reabsorption in dialysis</span>",
        teacherNote: "CBSE favourite case-study contrast: <b>Natural kidney = filtration + reabsorption</b>; <b>Artificial kidney = filtration only (NO reabsorption)!</b>",
        practice: { q: "Which process moves urea from blood into dialysing fluid?", ans: "<b>Diffusion</b> across a semi-permeable membrane." },
        steps: [
          {
            badge: "Composition of dialysing fluid",
            html: "<div class='bb-factor-box'><div>The tank contains dialysing fluid having the <b>same osmotic pressure</b> as blood — keeping glucose, salts, and blood cells inside the blood.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (i): Same osmotic pressure, NO wastes</span></div></div>",
            note: "Students, if dialysing fluid lacked glucose or essential salts, those would leak out of the patient's blood too! It matches blood osmotic pressure except it has zero nitrogenous waste.",
            speech: "Students, let us study how an artificial kidney works during haemodialysis. First, the dialysing fluid surrounding the tubes has the exact same osmotic pressure as blood, except it is completely free of nitrogenous wastes like urea. This ensures useful solutes are not lost."
          },
          {
            badge: "How wastes are removed",
            html: "<div class='bb-factor-box'><div>Blood passes through tubes with a <b>selectively permeable lining</b>.</div><div style='margin-top:6px;'>Since urea concentration is high in blood and zero in fresh dialysing fluid, wastes move out by <b>diffusion</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (ii): Diffusion into dialysing fluid</span></div></div>",
            note: "No active pump is needed across the membrane — diffusion naturally drives wastes from higher concentration to zero concentration.",
            speech: "Second, how are wastes removed? Because the tubes have a selectively permeable lining, waste products pass from the blood into the dialysing fluid by diffusion. The purified blood is then pumped back into the patient."
          },
          {
            badge: "Difference from natural kidney",
            html: "<div class='bb-factor-box'><div><b>Natural kidney (nephron):</b> Performs filtration <i>AND</i> <b>selective reabsorption</b>.<br><b>Artificial kidney (dialysis):</b> Performs waste removal only — <b>NO reabsorption</b> takes place.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (iii): No reabsorption in dialysis</span></div></div>",
            note: "This one line — no reabsorption involved — is the exact marking-scheme point for board exams!",
            speech: "Third, what is the key difference between an artificial kidney and a healthy natural kidney? In a healthy kidney, selective reabsorption recovers glucose, amino acids, salts, and water. In dialysis, there is no reabsorption involved."
          },
          {
            badge: "Healthy filtrate vs daily urine & table",
            html: "<table class='bb-table'><thead><tr><th>Metric (Healthy Adult)</th><th>Volume per Day</th></tr></thead><tbody><tr><td>Initial filtrate in kidneys</td><td><b>~180 litres</b></td></tr><tr><td>Actual urine excreted</td><td><b>1 to 2 litres</b></td></tr></tbody></table><div class='bb-tip-box'><b>Answer (iv):</b> About <b>180 L</b> initial filtrate produces only <b>1–2 L</b> urine daily because the remaining water and useful substances are reabsorbed in the nephron tubules.</div>",
            note: "Remember both numbers cleanly — 180 litres filtered and only 1 to 2 litres excreted per day.",
            speech: "Finally, answer four: in a healthy adult, kidneys produce about 180 litres of initial filtrate every day, yet only one to two litres is actually excreted as urine because the remaining filtrate is reabsorbed along the kidney tubules."
          }
        ] },
      { id: "sc5_q15", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q27. Explain the complete digestion of food in the human alimentary canal from mouth to small intestine.",
        ans: "<div class='step-line'><b>1. Mouth:</b> Salivary amylase converts starch → simple sugars (maltose).</div><div class='step-line'><b>2. Stomach:</b> HCl activates <b>pepsin</b> (proteins → peptones); mucus protects lining.</div><div class='step-line'><b>3. Small Intestine (liver &amp; pancreas):</b> Bile emulsifies fats &amp; neutralises acid; pancreatic <b>trypsin</b> (proteins), <b>lipase</b> (emulsified fats → fatty acids + glycerol).</div><div class='step-line'><b>4. Intestinal juice:</b> Final breakdown → carbohydrates to <b>glucose</b>, proteins to <b>amino acids</b>, fats to <b>fatty acids &amp; glycerol</b>.</div><div class='step-line'><b>5. Absorption:</b> Millions of <b>villi</b> absorb digested nutrients into blood.</div><span class='ans-box'>Complete Digestion in Small Intestine</span>",
        teacherNote: "Write the 3 final products: <b>glucose, amino acids, fatty acids + glycerol</b>!",
        practice: { q: "Where is water mainly absorbed from undigested food?", ans: "<b>Large intestine</b>." },
        steps: [
          {
            badge: "Mouth (buccal cavity) & oesophagus",
            html: "<div class='bb-factor-box'><div><b>Teeth:</b> Crush food into small pieces.<br><b>Salivary amylase:</b> Breaks complex <b>starch → simple sugar</b>.</div><div style='margin-top:6px;'><b>Oesophagus:</b> Rhythmic <b>peristaltic movements</b> push food down to the stomach.</div></div>",
            note: "Students, let us trace food from start to finish. Digestion begins in the mouth where salivary amylase converts starch into simple sugar. Then peristalsis pushes food down the oesophagus.",
            speech: "Students, let us trace complete digestion in the human alimentary canal. First, in the mouth, teeth crush food and saliva releases salivary amylase, which breaks starch into simple sugars. Next, muscular peristaltic movements push food down the food pipe into the stomach."
          },
          {
            badge: "Stomach (gastric glands)",
            html: "<div class='bb-factor-box'><div>Gastric glands in the stomach wall release three secretions:</div><div style='margin-top:6px;'>1. <b>HCl:</b> Creates acidic medium &amp; kills germs.<br>2. <b>Pepsin:</b> Digests <b>proteins</b> in acidic medium.<br>3. <b>Mucus:</b> Protects inner stomach lining from HCl.</div></div>",
            note: "Always write all three gastric secretions: HCl, pepsin, and mucus.",
            speech: "Second, inside the stomach, gastric glands release three substances: hydrochloric acid to make the medium acidic and kill germs, pepsin to digest proteins in that acidic medium, and mucus to protect the stomach lining from acid damage."
          },
          {
            badge: "Small intestine — liver & pancreas",
            html: "<div class='bb-factor-box'><div><b>Bile juice (from Liver):</b> Makes acidic food <b>alkaline</b> and <b>emulsifies</b> large fat globules into small droplets (no enzyme!).</div><div style='margin-top:6px;'><b>Pancreatic juice (from Pancreas):</b><br>• <b>Trypsin</b> → digests proteins<br>• <b>Lipase</b> → breaks down emulsified fats</div></div>",
            note: "Liver secretes bile (stored in gall bladder) and pancreas secretes trypsin and lipase into the small intestine.",
            speech: "Third, food enters the small intestine, the site of complete digestion. The liver supplies bile juice, which makes acidic food alkaline and emulsifies large fat globules into tiny droplets. The pancreas supplies trypsin to digest proteins and lipase to break down emulsified fats."
          },
          {
            badge: "Intestinal juice & final end products",
            html: "<div class='bb-factor-box'><div>Glands in the small intestine wall secrete intestinal juice to complete breakdown:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Carbohydrates → Glucose</span></div><div style='margin-top:6px;'><span class='bb-ans-pill'>Proteins → Amino acids</span></div><div style='margin-top:6px;'><span class='bb-ans-pill'>Fats → Fatty acids + Glycerol</span></div></div>",
            note: "Examiners always check these exact three final end products: glucose, amino acids, and fatty acids plus glycerol!",
            speech: "Fourth, intestinal juice completes digestion of all three nutrients. Carbohydrates turn into glucose, proteins turn into amino acids, and fats turn into fatty acids and glycerol."
          },
          {
            badge: "Absorption & egestion summary",
            html: "<table class='bb-table'><thead><tr><th>Region</th><th>Key Enzyme / Action</th></tr></thead><tbody><tr><td>Mouth</td><td>Salivary amylase (starch → sugar)</td></tr><tr><td>Stomach</td><td>HCl + Pepsin + Mucus (protein)</td></tr><tr><td>Small Intestine</td><td>Bile + Trypsin + Lipase + Intestinal juice</td></tr><tr><td>Villi</td><td>Absorb nutrients into blood</td></tr><tr><td>Large Intestine</td><td>Absorbs water; waste exits via anus</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Finger-like <b>villi</b> increase surface area for absorption; the <b>large intestine</b> absorbs remaining water from unabsorbed food.</div>",
            note: "Finish neatly by mentioning villi for nutrient absorption and the large intestine for water absorption.",
            speech: "Fifth, millions of finger-like projections called villi absorb the digested nutrients into the blood vessels. Any unabsorbed food moves to the large intestine where water is absorbed, and the remaining waste leaves the body through the anus."
          }
        ] },
      { id: "sc5_q16", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q28. Trace the three pathways of glucose breakdown inside living cells and write the products of each.",
        ans: "<div class='step-line'>First, in <b>cytoplasm</b> (all cells): <b>Glucose (6-C) → Pyruvate (3-C) + Energy</b>.</div><div class='step-line'><b>1. Absence of O₂ (Yeast):</b> Ethanol (2-C) + CO₂ + Energy (fermentation)</div><div class='step-line'><b>2. Lack of O₂ (Human muscles):</b> Lactic acid (3-C) + Energy (causes cramps)</div><div class='step-line'><b>3. Presence of O₂ (Mitochondria):</b> CO₂ + H₂O + Large Energy (ATP)</div><span class='ans-box'>3 Glucose Pathways (NCERT Fig. 5.8)</span>",
        teacherNote: "State carbon counts: Glucose = <b>6-C</b>, Pyruvate = <b>3-C</b>, Lactic acid = <b>3-C</b>, Ethanol = <b>2-C</b>!",
        practice: { q: "Where does pyruvate break down in aerobic respiration?", ans: "<b>Mitochondria</b>." },
        steps: [
          {
            badge: "Common first step in cytoplasm",
            html: "<div class='bb-factor-box'><div>In <b>ALL organisms</b> (aerobic and anaerobic), glucose breakdown begins in the <b>cytoplasm</b>:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Glucose (6-C) → Pyruvate (3-C) + Energy</span></div></div><div class='bb-sub-ans'>Note the carbon count: one 6-carbon glucose molecule splits into two 3-carbon pyruvate molecules.</div>",
            note: "Students, whether an organism breathes oxygen or not, the very first step is always the same: inside the cytoplasm, 6-carbon glucose breaks into 3-carbon pyruvate.",
            speech: "Students, let us trace all three pathways of glucose breakdown. Remember that in every living cell, the very first step happens inside the cytoplasm. A six-carbon glucose molecule is broken down into a three-carbon molecule called pyruvate, releasing a small amount of energy."
          },
          {
            badge: "Pathway 1: Absence of oxygen (yeast)",
            html: "<div class='bb-factor-box'><div>Takes place in <b>yeast</b> during <b>fermentation</b> (anaerobic respiration):</div><div style='margin-top:8px;'>Pyruvate (3-C) → <b>Ethanol (2-C) + CO₂ + Energy</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Products: Ethanol + Carbon dioxide</span></div></div>",
            note: "Remember ethanol has 2 carbons, and CO₂ makes bread dough rise and produces fizz during fermentation.",
            speech: "Pathway one occurs in the complete absence of oxygen, such as in yeast during fermentation. Pyruvate is converted into two-carbon ethanol, carbon dioxide, and a small amount of energy."
          },
          {
            badge: "Pathway 2: Lack of oxygen (human muscles)",
            html: "<div class='bb-factor-box'><div>Takes place in <b>human muscle cells</b> during sudden vigorous exercise when oxygen supply runs low:</div><div style='margin-top:8px;'>Pyruvate (3-C) → <b>Lactic acid (3-C) + Energy</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Build-up causes muscle cramps</span></div></div>",
            note: "Do not confuse absence of oxygen (yeast → ethanol) with lack of oxygen (muscles → lactic acid)!",
            speech: "Pathway two happens when there is a lack of oxygen, such as in our muscle cells during sudden sprinting. Pyruvate breaks down into three-carbon lactic acid and a small amount of energy. Accumulation of lactic acid causes muscle cramps."
          },
          {
            badge: "Pathway 3: Presence of oxygen (mitochondria)",
            html: "<div class='bb-factor-box'><div>Takes place inside the <b>mitochondria</b> (aerobic respiration):</div><div style='margin-top:8px;'>Pyruvate (3-C) + O₂ → <b>CO₂ + H₂O + Large Energy (ATP)</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Highest ATP Energy Yield</span></div></div>",
            note: "Aerobic breakdown inside mitochondria yields far more ATP energy than either anaerobic pathway!",
            speech: "Pathway three occurs in the presence of oxygen inside the mitochondria. Here, pyruvate is completely broken down into carbon dioxide and water, releasing a large amount of energy stored as ATP."
          },
          {
            badge: "Summary comparison table",
            html: "<table class='bb-table'><thead><tr><th>Condition</th><th>Site</th><th>Products</th><th>Energy</th></tr></thead><tbody><tr><td>Absence of O₂</td><td>Yeast (cytoplasm)</td><td>Ethanol (2-C) + CO₂</td><td>Low</td></tr><tr><td>Lack of O₂</td><td>Muscles (cytoplasm)</td><td>Lactic acid (3-C)</td><td>Low</td></tr><tr><td>Presence of O₂</td><td>Mitochondria</td><td>CO₂ + H₂O</td><td><b>Very High</b></td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Carbon Count Trick:</b> Glucose = <b>6-C</b> • Pyruvate = <b>3-C</b> • Lactic acid = <b>3-C</b> • Ethanol = <b>2-C</b>. Writing carbon counts guarantees 5/5!</div>",
            note: "Memorise this neat 3-row table with exact carbon counts for full 5 marks.",
            speech: "Let us revise all three pathways using the summary table. Absence of oxygen in yeast gives two-carbon ethanol and carbon dioxide with low energy. Lack of oxygen in muscles gives three-carbon lactic acid with low energy. Presence of oxygen in mitochondria gives carbon dioxide and water with very high energy. Writing the carbon counts earns full marks."
          }
        ] },
      { id: "sc5_q29", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q29. Describe the four organs of the human excretory system with their functions, and explain how the amount of urine produced is regulated.",
        ans: "<div class='step-line'><b>1. Pair of kidneys</b> (abdomen, one on each side of backbone): Filter nitrogenous wastes (urea, uric acid) from blood to form urine.<br><b>2. Pair of ureters:</b> Tubes connecting kidneys to urinary bladder.<br><b>3. Urinary bladder:</b> Muscular bag storing urine until urge to pass it out.<br><b>4. Urethra:</b> Muscular tube releasing urine outside under nervous control.</div><div class='step-line'><b>Regulation of urine volume:</b> During selective reabsorption in nephrons, water reabsorbed depends on (a) how much <b>excess water</b> is present in the body, and (b) how much <b>dissolved waste</b> needs to be excreted.</div><span class='ans-box'>Kidneys → Ureters → Bladder → Urethra</span>",
        teacherNote: "Always mention the <b>two factors</b> regulating water reabsorption: excess water + dissolved waste!",
        practice: { q: "Is the urinary bladder under muscular or nervous control?", ans: "It is a <b>muscular</b> organ under <b>nervous control</b> (so we can control urination)." },
        steps: [
          {
            badge: "Overview of human excretory system",
            html: "<div class='bb-factor-box'><div>Excretion is the biological process of removing harmful <b>nitrogenous metabolic wastes</b> from the body.</div><div style='margin-top:8px;'><b>4 Main Parts:</b> A pair of <b>kidneys</b>, a pair of <b>ureters</b>, a <b>urinary bladder</b>, and a <b>urethra</b>.</div></div>",
            note: "Students, do not confuse egestion (removal of undigested food via anus) with excretion (removal of nitrogenous metabolic wastes like urea via kidneys).",
            speech: "Students, let us learn the four organs of the human excretory system. Remember, excretion removes harmful nitrogenous metabolic wastes like urea from the blood. The system consists of a pair of kidneys, a pair of ureters, a urinary bladder, and a urethra."
          },
          {
            badge: "Kidneys & ureters",
            html: "<div class='bb-factor-box'><div>• <b>Kidneys:</b> Located in the abdomen, one on either side of the backbone. Each holds ~1 million <b>nephrons</b> that filter urea and uric acid from blood.<br>• <b>Ureters:</b> Narrow paired tubes carrying urine formed in each kidney down to the urinary bladder.</div></div>",
            note: "Keep location exact: in the abdomen, one on each side of the backbone.",
            speech: "First, a pair of bean-shaped kidneys sit in the abdomen, one on either side of the backbone. They contain millions of nephrons that filter nitrogenous wastes out of the blood to form urine. Second, a pair of ureters carry this urine down from the kidneys to the urinary bladder."
          },
          {
            badge: "Urinary bladder & urethra",
            html: "<div class='bb-factor-box'><div>• <b>Urinary bladder:</b> A muscular sac that stores urine until the pressure builds up enough to trigger the urge to release it.<br>• <b>Urethra:</b> A tube opening outside the body through which stored urine is passed out.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Path: Kidneys → Ureters → Bladder → Urethra</span></div></div>",
            note: "Because the bladder is muscular and under nervous control, we can normally control the urge to urinate.",
            speech: "Third, the urinary bladder is a muscular organ that stores urine until pressure creates the urge to pass it out. Because the bladder is under nervous control, humans can usually control when to urinate. Fourth, the urethra releases urine outside the body."
          },
          {
            badge: "How urine volume is regulated",
            html: "<div class='bb-factor-box'><div>Water reabsorbed along nephron tubules depends on <b>two exact factors</b>:</div><div style='margin-top:8px;'>1. How much <b>excess water</b> is present in the body.<br>2. How much <b>dissolved waste</b> needs to be excreted.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>More excess water → Dilute, more urine</span></div></div>",
            note: "In hot summers when we sweat heavily, kidneys reabsorb more water so urine is concentrated and less in volume!",
            speech: "How is the amount of urine regulated? Inside the nephron tubules, the amount of water reabsorbed depends on two factors: first, how much excess water is in the body, and second, how much dissolved waste needs to be removed. On a hot day when you sweat more, more water is reabsorbed, producing less urine."
          },
          {
            badge: "Final CBSE exam table",
            html: "<table class='bb-table'><thead><tr><th>Organ</th><th>Main Function</th></tr></thead><tbody><tr><td><b>Kidneys (2)</b></td><td>Filter blood &amp; produce urine (urea)</td></tr><tr><td><b>Ureters (2)</b></td><td>Transport urine to bladder</td></tr><tr><td><b>Urinary Bladder</b></td><td>Store urine (nervous control)</td></tr><tr><td><b>Urethra</b></td><td>Release urine outside</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Always distinguish <b>Excretion</b> (urea via kidneys) from <b>Egestion</b> (undigested food via anus).</div>",
            note: "Present these four parts neatly in a table or bullet list in your board exam answer sheet.",
            speech: "Let us review the four organs: kidneys filter blood to produce urine, ureters carry urine to the bladder, the urinary bladder stores urine under nervous control, and the urethra releases it outside. Never confuse excretion with egestion."
          }
        ] },
      { id: "sc5_q30", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q30. Differentiate between autotrophic and heterotrophic nutrition, name the three types of heterotrophic nutrition with examples, and explain how desert plants perform photosynthesis without losing excess water.",
        ans: "<div class='step-line'><b>Autotrophic nutrition:</b> Organisms make their own food from simple inorganic substances (CO₂, H₂O) using sunlight &amp; chlorophyll (e.g., green plants, some bacteria).</div><div class='step-line'><b>Heterotrophic nutrition:</b> Organisms depend on others for ready-made organic food. Three types:<br>• <b>Saprophytic:</b> Break down dead/decaying matter outside body (<i>bread mould, yeast, mushrooms</i>).<br>• <b>Parasitic:</b> Live on/inside living host without killing it (<i>Cuscuta/amarbel, ticks, lice, tapeworms</i>).<br>• <b>Holozoic:</b> Take in whole solid food and digest internally (<i>humans, Amoeba, dogs</i>).</div><div class='step-line'><b>Desert plants:</b> Take up <b>CO₂ at night</b> (stomata open when cooler) to form an <b>intermediate compound</b>, which is acted upon by energy absorbed by chlorophyll during the <b>day</b> (stomata stay closed to conserve water).</div><span class='ans-box'>Auto vs Hetero (3 types) • Night CO₂ in desert</span>",
        teacherNote: "Exact NCERT wording for desert plants: <b>intermediate compound</b> formed at night, converted to carbohydrate using sunlight during the day!",
        practice: { q: "Name one parasitic plant mentioned in NCERT.", ans: "<b>Cuscuta (amarbel)</b>." },
        steps: [
          {
            badge: "Autotrophic vs heterotrophic nutrition",
            html: "<div class='bb-factor-box'><div><b>Autotrophic:</b> Organisms synthesise their own food from inorganic materials (CO₂ and H₂O) using light energy and chlorophyll.<br><i>Example:</i> Green plants, cyanobacteria.</div><div style='margin-top:8px;'><b>Heterotrophic:</b> Organisms obtain complex organic food prepared by other organisms.<br><i>Example:</i> Animals, fungi.</div></div>",
            note: "Students, start with clean definitions and one clear example each for autotrophic and heterotrophic nutrition.",
            speech: "Students, let us compare autotrophic and heterotrophic nutrition. Autotrophs prepare their own food from simple inorganic substances like carbon dioxide and water using sunlight and chlorophyll, for example green plants. Heterotrophs depend directly or indirectly on other organisms for ready-made organic food."
          },
          {
            badge: "Three types of heterotrophic nutrition",
            html: "<table class='bb-table'><thead><tr><th>Type</th><th>How Food Is Obtained</th><th>Examples</th></tr></thead><tbody><tr><td><b>Saprophytic</b></td><td>Digest dead/decaying matter outside body</td><td>Bread mould, yeast, mushrooms</td></tr><tr><td><b>Parasitic</b></td><td>Derive nutrition from living host</td><td><i>Cuscuta</i> (amarbel), lice, leeches, tapeworms</td></tr><tr><td><b>Holozoic</b></td><td>Ingest whole food &amp; digest internally</td><td>Humans, <i>Amoeba</i>, cow</td></tr></tbody></table>",
            note: "Examiners love examples! Remember Cuscuta (amarbel) is the classic NCERT plant parasite example.",
            speech: "Next, remember the three modes of heterotrophic nutrition. Saprophytes break down dead and decaying matter outside the body and then absorb it, like bread mould, yeast, and mushrooms. Parasites take nutrition from living hosts without killing them immediately, like Cuscuta, ticks, and tapeworms. Holozoic organisms take in whole food and digest it internally, like humans and Amoeba."
          },
          {
            badge: "Balanced photosynthesis equation",
            html: "<div class='bb-factor-box'><div style='text-align:center;'><b>6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O</b></div><div style='text-align:center;font-size:12px;margin-top:4px;'>(in presence of <b>Chlorophyll &amp; Sunlight</b>)</div><div style='margin-top:8px;'>Excess glucose not needed immediately is stored in plants as <b>starch</b> (animals store it as <b>glycogen</b>).</div></div>",
            note: "Bonus contrast to remember: plants store reserve energy as starch; animals store it as glycogen!",
            speech: "Remember the balanced equation for photosynthesis: six carbon dioxide plus twelve water, in the presence of sunlight and chlorophyll, produces one glucose, six oxygen, and six water. Plants store excess glucose as starch, whereas animals store it as glycogen."
          },
          {
            badge: "How desert plants adapt photosynthesis",
            html: "<div class='bb-factor-box'><div>In hot deserts, opening stomata during daytime causes severe water loss.</div><div style='margin-top:6px;'>1. <b>At night:</b> Stomata open and take up <b>CO₂</b>, preparing an <b>intermediate compound</b>.<br>2. <b>During day:</b> Stomata stay closed; chlorophyll absorbs sunlight energy to convert that intermediate compound into carbohydrates.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Night: CO₂ uptake • Day: Sunlight reaction</span></div></div>",
            note: "This proves the three events of photosynthesis need not occur immediately one after the other!",
            speech: "Finally, how do desert plants perform photosynthesis without losing excess water? They keep stomata closed during the hot day and open them at night to absorb carbon dioxide, storing it as an intermediate compound. During the day, energy absorbed by chlorophyll acts on that intermediate compound to complete food synthesis."
          },
          {
            badge: "CBSE quick tip",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Always write the keyword <b>intermediate compound</b> when explaining desert plants, and name <b>glycogen</b> (animals) vs <b>starch</b> (plants) for stored carbohydrate questions!</div>",
            note: "Two high-scoring NCERT keywords to underline in your board exam paper.",
            speech: "Important exam tip: underline the words intermediate compound when explaining desert plants, and remember starch in plants versus glycogen in animals for food storage questions."
          }
        ] }
    ],
    mcqs: [
      { q: "The structural and functional unit of kidney is:", options: ["Neuron", "Nephron", "Alveolus", "Villus"], ans: 1, exp: "Each kidney has about a million nephrons." },
      { q: "Break-down of pyruvate using oxygen takes place in:", options: ["Cytoplasm", "Mitochondria", "Chloroplast", "Nucleus"], ans: 1, exp: "Aerobic breakdown occurs in mitochondria." },
      { q: "Xylem in plants is responsible for transport of:", options: ["Food", "Water and minerals", "Hormones", "Oxygen"], ans: 1, exp: "Xylem carries water & minerals upward." },
      { q: "Which enzyme is present in saliva?", options: ["Pepsin", "Trypsin", "Salivary amylase", "Lipase"], ans: 2, exp: "Breaks starch into simple sugars." },
      { q: "Bile juice is secreted by:", options: ["Pancreas", "Liver", "Stomach", "Gall bladder"], ans: 1, exp: "Secreted by liver, stored in gall bladder." },
      { q: "Normal systolic/diastolic blood pressure is:", options: ["80/120 mm Hg", "120/80 mm Hg", "140/90 mm Hg", "100/60 mm Hg"], ans: 1, exp: "120 mm Hg systolic / 80 mm Hg diastolic." },
      { q: "Mode of nutrition in Cuscuta (amarbel) is:", options: ["Autotrophic", "Saprophytic", "Parasitic", "Holozoic"], ans: 2, exp: "Derives food from host plants." },
      { q: "Which blood vessel carries oxygenated blood from lungs to heart?", options: ["Pulmonary artery", "Pulmonary vein", "Vena cava", "Aorta"], ans: 1, exp: "Pulmonary vein carries O₂-rich blood to left atrium." },
      { q: "Opening and closing of stomata is controlled by:", options: ["Xylem", "Guard cells", "Root hairs", "Lenticels"], ans: 1, exp: "Turgor changes in guard cells control pores." },
      { q: "Muscle cramps occur due to build-up of:", options: ["Ethanol", "Lactic acid", "Acetic acid", "Urea"], ans: 1, exp: "Anaerobic breakdown in muscles forms lactic acid." },
      { q: "Which of the following carries digested and absorbed fat from the small intestine?", options: ["Lymph", "Platelets", "Saliva", "Urea"], ans: 0, exp: "Lymph absorbs and transports digested fats from the intestine." },
      { q: "Complete digestion of carbohydrates, proteins, and fats takes place in the:", options: ["Stomach", "Mouth", "Small intestine", "Large intestine"], ans: 2, exp: "Small intestine receives bile, pancreatic juice, and intestinal juice." },
      { q: "About how much initial filtrate is formed daily in the kidneys of a healthy adult?", options: ["1–2 litres", "18 litres", "180 litres", "50 litres"], ans: 2, exp: "About 180 L is filtered daily, and only 1–2 L becomes urine after reabsorption." },
      { q: "Assertion (A): Translocation of food in phloem requires energy in the form of ATP. Reason (R): Sucrose is actively transferred into phloem tissue, increasing osmotic pressure so water enters and moves material to tissues with less pressure.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "ATP powers sucrose loading into phloem, creating osmotic pressure for bidirectional translocation." },
      { q: "Assertion (A): Rings of cartilage surround the human trachea. Reason (R): Cartilage rings dissolve carbon dioxide before air enters the alveoli.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 2, exp: "Cartilage rings prevent the air passage from collapsing; they do not dissolve CO₂." }
    ]
  }
]);
