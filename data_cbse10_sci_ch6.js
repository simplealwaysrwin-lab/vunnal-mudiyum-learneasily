/* ============================================================================
   CBSE Class 10 Science (Code 086, NCERT 2026–27) — Ch 6: Control and Coordination
   ============================================================================ */
window.CBSE10_SCIENCE_CHAPTERS = (window.CBSE10_SCIENCE_CHAPTERS || []).concat([
  {
    num: 6, id: "s10_ch6", subject: "science",
    unit: "Unit II: Biology", unitMarks: 25,
    title: "Control and Coordination",
    summary: "Neuron & synapse, reflex arc, human brain (fore, mid, hind brain), plant tropic movements, phytohormones (auxin, gibberellin, cytokinin, ABA), and human endocrine hormones.",
    deletedNote: "Full chapter included in CBSE Class 10 Science (Code 086, 2026–27) — no topics removed from this chapter. Practice neuron/brain diagrams, reflex arc flow, plant tropisms, and hormone functions.",
    formulas: [
      { title: "Reflex Arc Pathway", expr: "Receptor → Sensory neuron → Spinal cord → Motor neuron → Effector" },
      { title: "Impulse Direction", expr: "Dendrite → Cell body → Axon → Nerve ending → Synapse" },
      { title: "Growth-Promoting Plant Hormones", expr: "Auxin • Gibberellin • Cytokinin" },
      { title: "Growth-Inhibiting Plant Hormone", expr: "Abscisic Acid (ABA — wilting of leaves)" },
      { title: "Key Endocrine Hormones", expr: "Insulin (Pancreas) • Thyroxine (Thyroid) • Adrenaline (Adrenal) • GH (Pituitary)" }
    ],
    revisionTable: [
      { topic: "Fore-brain (Cerebrum)", rule: "Thinking, memory, voluntary actions, hearing/sight/smell" },
      { topic: "Cerebellum (Hind-brain)", rule: "Posture, balance & precision of voluntary movements" },
      { topic: "Medulla (Hind-brain)", rule: "Involuntary actions: BP, salivation, vomiting, heartbeat" },
      { topic: "Phototropism", rule: "Shoot bends toward light (auxin moves to shaded side)" },
      { topic: "Geotropism / Hydrotropism", rule: "Roots grow toward gravity & water; shoots away from gravity" },
      { topic: "Iodine & Thyroxine", rule: "Iodine needed for thyroxine; deficiency causes goitre" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark", count: "8 Qs (incl. 2 Assertion–Reason ✓)" },
      { type: "PART B – 2 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART C – 3 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART D – 4 Marks (Case Study)", count: "4 Qs (Included ✓)" },
      { type: "PART E – 5 Marks (Long Answer)", count: "4 Qs (Included ✓)" }
    ],
    questions: [
      { id: "sc6_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. What happens at the synapse between two neurons?",
        ans: "<div class='step-line'>Electrical impulse reaching the axon terminal triggers release of <b>chemical neurotransmitters</b> that cross the synaptic gap and start a new electrical impulse in the next neuron's dendrite.</div><span class='ans-box'>Electrical → Chemical → Electrical</span>",
        teacherNote: "Synapse ensures nerve impulses travel in <b>one direction only</b>!",
        practice: { q: "Which part of a neuron receives incoming information?", ans: "<b>Dendrite</b>." },
        steps: [{ badge: "Conversion", html: "Electrical impulse → chemical signal across gap." }] },
      { id: "sc6_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Why is the use of iodised salt advisable?",
        ans: "<div class='step-line'>Iodine is essential for the thyroid gland to synthesise <b>thyroxine hormone</b>, which regulates carbohydrate, protein, and fat metabolism. Deficiency causes <b>goitre</b> (swollen neck).</div><span class='ans-box'>Needed for thyroxine • Prevents goitre</span>",
        teacherNote: "Keyword pair: <b>Iodine → Thyroxine → Prevents Goitre</b>.",
        practice: { q: "Which gland secretes thyroxine?", ans: "<b>Thyroid gland</b>." },
        steps: [{ badge: "Link", html: "Iodine → thyroxine → balanced metabolism." }] },
      { id: "sc6_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Name the plant hormone responsible for wilting of leaves.",
        ans: "<div class='step-line'><b>Abscisic acid (ABA)</b> inhibits growth and causes wilting/closing of stomata during water stress.</div><span class='ans-box'>Abscisic acid (ABA)</span>",
        teacherNote: "ABA is the ONLY growth-<b>inhibiting</b> phytohormone in Class 10 syllabus!",
        practice: { q: "Name the plant hormone concentrated in fruits and seeds (cell division).", ans: "<b>Cytokinin</b>." },
        steps: [{ badge: "Hormone", html: "<b>Abscisic acid (ABA)</b> inhibits growth." }] },
      { id: "sc6_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Which part of the brain controls posture and balance of the body?",
        ans: "<div class='step-line'><b>Cerebellum</b> (part of hind-brain) maintains posture, equilibrium, and precision of voluntary movements (like riding a bicycle).</div><span class='ans-box'>Cerebellum (hind-brain)</span>",
        teacherNote: "Don't confuse <b>Cerebrum</b> (thinking) with <b>Cerebellum</b> (balance)!",
        practice: { q: "Which part of the hind-brain controls vomiting and blood pressure?", ans: "<b>Medulla</b>." },
        steps: [{ badge: "Brain Part", html: "<b>Cerebellum</b> = balance &amp; posture." }] },
      { id: "sc6_q17", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. State the exact sequence in which a nerve impulse travels through a single neuron.",
        ans: "<div class='step-line'><b>Dendrite</b> (receives info) → <b>Cell body (cyton)</b> → <b>Axon</b> → <b>Nerve ending (axon terminal)</b> → Synapse.</div><span class='ans-box'>Dendrite → Cell body → Axon → Nerve ending</span>",
        teacherNote: "Impulses travel in <b>one direction only</b> inside a neuron and across a synapse!",
        practice: { q: "In which form does information travel along the axon?", ans: "As an <b>electrical impulse</b>." },
        steps: [{ badge: "Order", html: "Dendrite → Cell body → Axon → Terminal." }] },
      { id: "sc6_q18", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Which part of the brain controls the sensation of feeling full (hunger), and what fluid cushions the brain?",
        ans: "<div class='step-line'>A separate centre in the <b>fore-brain</b> controls the sensation of feeling full (hunger). The brain is cushioned by a shock-absorbing fluid called <b>cerebrospinal fluid (CSF)</b> inside the bony cranium.</div><span class='ans-box'>Fore-brain • Cerebrospinal fluid (CSF)</span>",
        teacherNote: "Remember: <b>Cranium</b> = bony box; <b>CSF</b> = fluid-filled shock absorber!",
        practice: { q: "Which organ is protected by the vertebral column?", ans: "<b>Spinal cord</b>." },
        steps: [{ badge: "Hunger", html: "<b>Fore-brain</b>." }, { badge: "Cushion", html: "<b>CSF</b> inside skull (cranium)." }] },
      { id: "sc6_q19", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q7. <b>Assertion (A):</b> Auxin helps the shoot tip of a plant bend towards light.<br><b>Reason (R):</b> When light falls from one side, auxin diffuses towards the shaded side and stimulates those cells to grow longer.",
        ans: "<div class='step-line'><b>Assertion (A):</b> True — shoots show positive phototropism due to auxin.</div><div class='step-line'><b>Reason (R):</b> True — higher auxin concentration on the shaded side causes faster cell elongation there, bending the shoot towards light.</div><span class='ans-box'>(a) Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Shoot bends toward light because the <b>shaded side grows longer</b>, NOT because the lighted side shrinks!",
        practice: { q: "Where is auxin synthesised in a growing plant?", ans: "At the <b>shoot tip</b>." },
        steps: [{ badge: "Check A & R", html: "Both A and R are <b>true</b>." }, { badge: "Link", html: "Uneven auxin directly causes bending → <b>Option (a)</b>." }] },
      { id: "sc6_q20", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q8. <b>Assertion (A):</b> Gustatory receptors detect taste whereas olfactory receptors detect smell.<br><b>Reason (R):</b> Both gustatory and olfactory receptors are located inside the spinal cord.",
        ans: "<div class='step-line'><b>Assertion (A):</b> True — gustatory receptors detect taste and olfactory receptors detect smell.</div><div class='step-line'><b>Reason (R):</b> False — gustatory receptors are located on the <b>tongue</b> and olfactory receptors in the <b>nose</b>, not inside the spinal cord.</div><span class='ans-box'>(c) A is true, but R is false.</span>",
        teacherNote: "Quick memory hook: <b>O</b>lfactory = <b>O</b>dour (nose); <b>G</b>ustatory = Taste (tongue)!",
        practice: { q: "Where are photoreceptors located in the human body?", ans: "In the <b>eyes (retina)</b>." },
        steps: [{ badge: "Check A", html: "Gustatory = taste, Olfactory = smell → <b>True</b>." }, { badge: "Check R", html: "Located in tongue/nose, not spinal cord → <b>False → Option (c)</b>." }] },
      { id: "sc6_q05", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q9. How does a tendril coil around a support?",
        ans: "<div class='step-line'>Tendrils are sensitive to touch (<b>thigmotropism</b>). When a tendril touches a support, <b>auxin</b> moves to the side <i>away</i> from contact. That side grows faster than the touching side, making the tendril circle around the support.</div><span class='ans-box'>Auxin slows contact side → coils around</span>",
        teacherNote: "Same auxin principle explains both tendrils AND phototropism!",
        practice: { q: "Name the hormone controlling directional growth of tendrils.", ans: "<b>Auxin</b>." },
        steps: [{ badge: "Mechanism", html: "Auxin shifts away from touch → faster outer growth." }] },
      { id: "sc6_q06", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q10. Why are some diabetic patients treated by giving insulin injections?",
        ans: "<div class='step-line'><b>Insulin</b> (secreted by pancreas) regulates and lowers blood sugar level. In diabetes, pancreas secretes insufficient insulin, raising blood sugar dangerously — so insulin injections bring sugar back to normal.</div><span class='ans-box'>Lowers elevated blood sugar</span>",
        teacherNote: "Regulated by the <b>feedback mechanism</b>!",
        practice: { q: "Which gland secretes insulin?", ans: "<b>Pancreas</b>." },
        steps: [{ badge: "Cause", html: "Low insulin → high blood sugar (diabetes)." }, { badge: "Fix", html: "Insulin injection regulates glucose." }] },
      { id: "sc6_q07", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Distinguish between movement in a touch-me-not plant (Mimosa) and movement of a leg.",
        ans: "<div class='step-line'><b>Sensitive plant:</b> No nervous tissue; uses <b>electrochemical signals</b> &amp; changes in <b>water content</b> of cells (turgor) to fold leaves rapidly (non-directional).</div><div class='step-line'><b>Leg movement:</b> Voluntary action controlled by brain via <b>neurons &amp; specialised muscle proteins</b> that contract/relax.</div><span class='ans-box'>Water turgor vs Brain + muscles</span>",
        teacherNote: "Sensitive plant movement is <b>growth-independent (nastic)</b>!",
        practice: { q: "Is folding of Mimosa leaves dependent on growth?", ans: "<b>No</b> — growth-independent." },
        steps: [{ badge: "Mimosa", html: "Water change in cells, no nerves." }, { badge: "Leg", html: "Nerves + muscle protein contraction." }] },
      { id: "sc6_q08", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. What is chemotropism? Give one example.",
        ans: "<div class='step-line'>Directional growth movement of a plant part in response to a <b>chemical stimulus</b>.</div><div class='step-line'><i>Example:</i> Growth of <b>pollen tube towards ovules</b> inside the ovary during fertilisation.</div><span class='ans-box'>Pollen tube growth towards ovule</span>",
        teacherNote: "Chemo = chemical stimulus; classic 2-mark example = pollen tube!",
        practice: { q: "Give an example of positive hydrotropism.", ans: "Growth of <b>roots towards water</b>." },
        steps: [{ badge: "Definition", html: "Growth towards/away from chemicals." }, { badge: "Example", html: "Pollen tube → ovule." }] },
      { id: "sc6_q21", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Distinguish between voluntary, involuntary, and reflex actions with one example each.",
        ans: "<div class='step-line'><b>Voluntary action:</b> Consciously controlled by the <b>fore-brain</b> (e.g., walking, writing, clapping).</div><div class='step-line'><b>Involuntary action:</b> Automatic vital control by <b>mid-brain/hind-brain (medulla)</b> (e.g., heartbeat, blood pressure, salivation).</div><div class='step-line'><b>Reflex action:</b> Instant protective response coordinated by the <b>spinal cord</b> (e.g., pulling hand back from a hot flame).</div><span class='ans-box'>Fore-brain • Medulla • Spinal cord</span>",
        teacherNote: "Write the controlling organ + one example for each type!",
        practice: { q: "Is mouth watering on seeing tasty food voluntary or involuntary?", ans: "<b>Involuntary action</b> (controlled by medulla)." },
        steps: [{ badge: "3 Actions", html: "Voluntary (fore-brain), Involuntary (medulla), Reflex (spinal cord)." }] },
      { id: "sc6_q22", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Why does sugar taste the same whether our nose is blocked or not, yet food seems less flavourful during a severe cold?",
        ans: "<div class='step-line'>Pure taste (sweet/salty) is detected by <b>gustatory receptors</b> on the tongue alone, so sugar still tastes sweet. However, overall flavour depends on <b>both taste and smell</b>; during a cold, mucus blocks <b>olfactory receptors</b> in the nose, reducing flavour perception.</div><span class='ans-box'>Blocked nose blocks olfactory receptors</span>",
        teacherNote: "Classic NCERT Activity 6.1 conceptual question!",
        practice: { q: "Which receptors on the tongue detect sweet taste?", ans: "<b>Gustatory receptors</b>." },
        steps: [{ badge: "Tongue vs Nose", html: "Gustatory = taste; Olfactory = smell." }, { badge: "Result", html: "Mucus blocks smell → bland flavour." }] },
      { id: "sc6_q23", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. What is the feedback mechanism of hormone regulation? Explain using insulin as an example.",
        ans: "<div class='step-line'><b>Feedback mechanism:</b> Self-regulatory mechanism controlling the exact <b>timing and amount</b> of hormone released by glands.</div><div class='step-line'><i>Example:</i> When blood sugar rises, cells of the <b>pancreas</b> detect it and secrete more <b>insulin</b>. As blood sugar falls back to normal, insulin secretion automatically reduces/stops.</div><span class='ans-box'>Auto-controls hormone timing &amp; amount</span>",
        teacherNote: "Prevents both excess and shortage of hormones inside blood!",
        practice: { q: "What happens if blood sugar falls back to normal after insulin acts?", ans: "Pancreas <b>reduces insulin secretion</b>." },
        steps: [{ badge: "Sugar ↑", html: "Pancreas releases more insulin." }, { badge: "Sugar normal", html: "Insulin secretion slows down." }] },
      { id: "sc6_q09", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q16. How does our body respond when adrenaline is secreted into the blood during an emergency?",
        ans: "<div class='step-line'>1. <b>Heartbeat increases</b> → more O₂ supplied to muscles.<br>2. Blood flow to digestive system &amp; skin <b>decreases</b> (arteries constrict) → diverted to skeletal muscles.<br>3. <b>Breathing rate rises</b> due to faster contractions of diaphragm and rib muscles.</div><span class='ans-box'>Fight-or-flight response (Adrenal gland)</span>",
        teacherNote: "Write all 3 points: heartbeat ↑, breathing rate ↑, blood diverted to muscles!",
        practice: { q: "Where are adrenal glands located?", ans: "Just above the <b>kidneys</b>." },
        steps: [{ badge: "3 Changes", html: "Heartbeat ↑, breathing ↑, blood → muscles." }] },
      { id: "sc6_q10", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q17. Explain phototropism in plants and the role of auxin in bending the shoot towards light.",
        ans: "<div class='step-line'>When light falls from one side of a growing shoot, <b>auxin diffuses towards the shaded side</b>. Higher auxin stimulates cells on the shaded side to grow <b>longer and faster</b> than the lighted side — causing the shoot to bend towards light (positive phototropism).</div><span class='ans-box'>Auxin → shaded side → bends to light</span>",
        teacherNote: "Remember: Shoot = positive phototropism & negative geotropism; Root = opposite!",
        practice: { q: "Is a root positively or negatively geotropic?", ans: "<b>Positively geotropic</b>." },
        steps: [{ badge: "Auxin Shift", html: "Moves to shaded side of shoot tip." }, { badge: "Result", html: "Shaded side elongates → bends toward light." }] },
      { id: "sc6_q11", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q18. State the functions of the three main regions of the human brain (fore-brain, mid-brain, hind-brain).",
        ans: "<div class='step-line'><b>Fore-brain (Cerebrum):</b> Thinking, memory, learning, hunger, sensory processing &amp; voluntary actions.</div><div class='step-line'><b>Mid-brain:</b> Controls involuntary reflexes of sight/hearing (pupil size, eye movement).</div><div class='step-line'><b>Hind-brain:</b> <i>Pons</i> (respiration), <i>Medulla</i> (BP, salivation, vomiting), <i>Cerebellum</i> (balance &amp; posture).</div><span class='ans-box'>Fore: thinking • Mid: reflexes • Hind: balance/vital</span>",
        teacherNote: "Brain is protected by the bony <b>cranium (skull)</b> and shock-absorbing <b>CSF fluid</b>!",
        practice: { q: "What protects the spinal cord?", ans: "<b>Vertebral column (backbone)</b>." },
        steps: [{ badge: "Fore & Mid", html: "Cerebrum (thinking); Mid-brain (sight/sound reflexes)." }, { badge: "Hind", html: "Cerebellum (balance), Medulla (involuntary)." }] },
      { id: "sc6_q12", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q19. State the limitations of electrical impulses in nervous coordination and how chemical signalling overcomes them.",
        ans: "<div class='step-line'>1. Electrical impulses reach only cells connected by <b>nervous tissue</b>, not every body cell.<br>2. After firing, a neuron needs time to reset before sending another impulse.<br>3. <b>Chemical hormones</b> overcome both limits — they travel via blood to <i>all cells</i> and act steadily for longer duration.</div><span class='ans-box'>Reaches all cells steadily via blood</span>",
        teacherNote: "Great 3-mark conceptual comparison between nervous and endocrine systems!",
        practice: { q: "Which system acts faster: nervous or hormonal?", ans: "<b>Nervous system</b>." },
        steps: [{ badge: "Limits", html: "Only wired cells; reset delay." }, { badge: "Hormones", html: "Diffuse via blood to every target cell." }] },
      { id: "sc6_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q20. Describe the structure of a neuron with a labeled diagram and explain how an impulse passes across a synapse.",
        ans: "<div class='step-line'><b>1. Dendrites:</b> Branched tips that acquire information from environment or previous neuron.<br><b>2. Cell body (cyton):</b> Contains the <b>nucleus</b>; converts stimulus into an electrical impulse.<br><b>3. Axon:</b> Long fibre (insulated by <b>myelin sheath</b>) conducting electrical impulse rapidly to terminals.<br><b>4. Nerve endings &amp; Synapse:</b> Electrical signal releases <b>chemicals</b> that cross the synaptic gap to trigger a new electrical impulse in the next neuron&apos;s dendrite.</div><span class='ans-box'>Dendrite → Cell body → Axon → Synapse</span>",
        visualHtml: "<div class='diagram-box'><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 245' role='img' aria-label='Labeled diagram of a human neuron and synapse'><defs><marker id='ch6n-arr' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 1 L10 5 L0 9 z' fill='#1d4ed8'/></marker></defs><rect x='2' y='2' width='636' height='241' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><line x1='150' y1='26' x2='480' y2='26' stroke='#1d4ed8' stroke-width='2.2' marker-end='url(#ch6n-arr)'/><text x='315' y='20' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#1d4ed8'>Direction of Nerve Impulse →</text><path d='M120 120 L74 88 M92 100 L68 102 M116 128 L66 130 M90 129 L68 148 M124 142 L82 174 M102 158 L98 184 M134 102 L112 68 M152 102 L162 66 M146 150 L152 184' fill='none' stroke='#0f172a' stroke-width='2.4' stroke-linecap='round'/><ellipse cx='144' cy='125' rx='36' ry='32' fill='#dbeafe' stroke='#0f172a' stroke-width='2.4'/><circle cx='144' cy='125' r='13' fill='#1e3a8a' stroke='#0f172a' stroke-width='1.8'/><circle cx='141' cy='122' r='3' fill='#93c5fd'/><path d='M180 125 L478 125' stroke='#0f172a' stroke-width='5'/><rect x='204' y='111' width='68' height='28' rx='11' fill='#fde68a' stroke='#0f172a' stroke-width='2'/><rect x='288' y='111' width='68' height='28' rx='11' fill='#fde68a' stroke='#0f172a' stroke-width='2'/><rect x='372' y='111' width='68' height='28' rx='11' fill='#fde68a' stroke='#0f172a' stroke-width='2'/><path d='M478 125 L516 96 M478 125 L524 114 M478 125 L524 136 M478 125 L516 154' fill='none' stroke='#0f172a' stroke-width='2.4' stroke-linecap='round'/><circle cx='518' cy='95' r='4.5' fill='#f97316' stroke='#0f172a' stroke-width='1.4'/><circle cx='526' cy='114' r='4.5' fill='#f97316' stroke='#0f172a' stroke-width='1.4'/><circle cx='526' cy='136' r='4.5' fill='#f97316' stroke='#0f172a' stroke-width='1.4'/><circle cx='518' cy='155' r='4.5' fill='#f97316' stroke='#0f172a' stroke-width='1.4'/><circle cx='540' cy='110' r='2' fill='#dc2626'/><circle cx='542' cy='125' r='2' fill='#dc2626'/><circle cx='540' cy='140' r='2' fill='#dc2626'/><path d='M558 92 L584 125 L558 158 M584 125 L616 125' fill='none' stroke='#64748b' stroke-width='2.4' stroke-linecap='round'/><text x='64' y='64' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a'>Dendrites</text><line x1='80' y1='68' x2='96' y2='86' stroke='#334155' stroke-width='1.2'/><text x='144' y='204' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a'>Cell Body (Cyton)</text><text x='144' y='217' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9.5' fill='#334155'>with Nucleus</text><line x1='144' y1='157' x2='144' y2='189' stroke='#334155' stroke-width='1.2'/><text x='240' y='74' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a'>Nucleus</text><line x1='154' y1='117' x2='212' y2='76' stroke='#334155' stroke-width='1.2'/><text x='322' y='178' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#92400e'>Myelin Sheath</text><text x='322' y='191' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9.5' fill='#334155'>(Insulates axon)</text><line x1='322' y1='139' x2='322' y2='164' stroke='#334155' stroke-width='1.2'/><text x='368' y='74' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a'>Axon</text><line x1='364' y1='123' x2='368' y2='79' stroke='#334155' stroke-width='1.2'/><text x='496' y='186' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#c2410c'>Nerve Endings</text><line x1='510' y1='158' x2='498' y2='172' stroke='#334155' stroke-width='1.2'/><text x='576' y='74' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#b91c1c'>Synapse (Gap)</text><line x1='542' y1='104' x2='562' y2='79' stroke='#b91c1c' stroke-width='1.2'/><text x='590' y='176' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#475569'>Next Neuron</text></svg><div class='diagram-cap'>Fig. 6.1 — Labeled Structure of a Neuron showing Dendrites, Cell Body, Axon, Myelin Sheath &amp; Synapse</div></div>",
        teacherNote: "The neuron is the structural &amp; functional unit of the nervous system! Always draw dendrites → cyton → axon → nerve endings.",
        practice: { q: "Which gap converts an electrical impulse into a chemical signal?", ans: "<b>Synapse</b>." },
        steps: [{ badge: "Parts", html: "Dendrites, cell body (nucleus), axon (myelin), nerve endings." }, { badge: "Synapse", html: "Chemical neurotransmitters bridge to next dendrite." }] },
      { id: "sc6_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Distinguish between tropic and nastic movements in plants with one example of each.",
        ans: "<div class='step-line'><b>Tropic movement:</b> (1) <b>Directional</b> movement (towards or away from stimulus). (2) <b>Growth-dependent</b> and relatively slow. (3) Controlled by phytohormones like auxin.<br><i>Example:</i> Phototropism (shoot bending towards light), geotropism, hydrotropism, chemotropism.</div><div class='step-line'><b>Nastic movement:</b> (1) <b>Non-directional</b> movement (independent of stimulus direction). (2) <b>Growth-independent</b> and rapid (turgor water changes in cells).<br><i>Example:</i> Folding of leaves in touch-me-not plant (<i>Mimosa pudica</i>) on touching.</div><span class='ans-box'>Directional &amp; growth vs Non-directional &amp; turgor</span>",
        teacherNote: "Easy cue: <b>Tropic</b> = growth/slow/directional; <b>Nastic</b> = water change/fast/non-directional!",
        practice: { q: "Which type of movement is shown by a pollen tube growing towards an ovule?", ans: "<b>Tropic movement</b> (chemotropism)." },
        steps: [{ badge: "Tropic", html: "Directional, growth-dependent, slow." }, { badge: "Nastic", html: "Non-directional, turgor change, fast." }] },
      { id: "sc6_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. How are the human brain and spinal cord protected from mechanical injuries?",
        ans: "<div class='step-line'><b>Brain:</b> (1) Enclosed inside a hard bony box called the <b>cranium (skull)</b>. (2) Surrounded by three protective membranes containing a shock-absorbing liquid — <b>cerebrospinal fluid (CSF)</b> (acts like a fluid-filled balloon cushion).</div><div class='step-line'><b>Spinal cord:</b> Protected by the hard, segmented bony <b>vertebral column (backbone)</b> and cushioned by CSF.</div><span class='ans-box'>Cranium + CSF (Brain) • Backbone (Spinal cord)</span>",
        teacherNote: "Both the delicate brain AND spinal cord rely on bone + shock-absorbing fluid!",
        practice: { q: "What acts as a shock absorber around the brain?", ans: "<b>Cerebrospinal fluid (CSF)</b>." },
        steps: [{ badge: "Brain", html: "Bony cranium + fluid-filled CSF cushion." }, { badge: "Spinal Cord", html: "Vertebral column (backbone)." }] },
      { id: "sc6_q13", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q23. A student touches a hot iron and instantly pulls her hand away before feeling pain. (i) Name the action. (ii) Trace the reflex arc. (iii) Why is spinal cord involved instead of waiting for brain? (iv) Name the effector.",
        ans: "<div class='step-line'><b>(i)</b> <b>Reflex action</b>.</div><div class='step-line'><b>(ii)</b> Heat receptor (skin) → Sensory neuron → Spinal cord (relay neuron) → Motor neuron → Hand muscle (effector).</div><div class='step-line'><b>(iii)</b> Thinking in the brain takes longer; spinal cord gives an instant protective response to avoid burns.</div><div class='step-line'><b>(iv)</b> <b>Skeletal muscle</b> of the arm/hand.</div><span class='ans-box'>Receptor → Sensory → Spine → Motor → Muscle</span>",
        visualHtml: "<div class='diagram-box'><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 270' role='img' aria-label='Flowchart of a human reflex arc'><defs><marker id='ch6r-sens' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0 1 L10 5 L0 9 z' fill='#2563eb'/></marker><marker id='ch6r-mot' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0 1 L10 5 L0 9 z' fill='#dc2626'/></marker><marker id='ch6r-grey' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 1 L10 5 L0 9 z' fill='#64748b'/></marker></defs><rect x='2' y='2' width='636' height='266' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><rect x='235' y='14' width='170' height='36' rx='18' fill='#f1f5f9' stroke='#64748b' stroke-width='1.8' stroke-dasharray='5,3'/><text x='320' y='30' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#334155'>BRAIN</text><text x='320' y='43' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9' fill='#475569'>(Receives pain signal later)</text><line x1='320' y1='84' x2='320' y2='54' stroke='#64748b' stroke-width='2' stroke-dasharray='4,3' marker-end='url(#ch6r-grey)'/><rect x='205' y='84' width='230' height='74' rx='37' fill='#fef3c7' stroke='#0f172a' stroke-width='2.3'/><text x='320' y='108' text-anchor='middle' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a'>SPINAL CORD (CNS)</text><rect x='262' y='118' width='116' height='28' rx='8' fill='#fde68a' stroke='#b45309' stroke-width='1.6'/><text x='320' y='136' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#78350f'>Relay Neuron</text><rect x='30' y='190' width='175' height='58' rx='12' fill='#dbeafe' stroke='#0f172a' stroke-width='2'/><text x='117' y='213' text-anchor='middle' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#1e3a8a'>Skin (Receptor)</text><text x='117' y='230' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10' fill='#1e40af'>Detects heat stimulus</text><rect x='435' y='190' width='175' height='58' rx='12' fill='#fee2e2' stroke='#0f172a' stroke-width='2'/><text x='522' y='213' text-anchor='middle' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#991b1b'>Arm Muscle (Effector)</text><text x='522' y='230' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10' fill='#b91c1c'>Contracts: pulls hand away</text><path d='M118 190 C118 124 150 121 200 121' fill='none' stroke='#2563eb' stroke-width='3' marker-end='url(#ch6r-sens)'/><text x='108' y='140' text-anchor='end' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#1d4ed8'>Sensory</text><text x='108' y='153' text-anchor='end' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#1d4ed8'>Neuron</text><path d='M440 121 C490 121 522 124 522 185' fill='none' stroke='#dc2626' stroke-width='3' marker-end='url(#ch6r-mot)'/><text x='534' y='140' text-anchor='start' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#b91c1c'>Motor</text><text x='534' y='153' text-anchor='start' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#b91c1c'>Neuron</text><path d='M238 132 L259 132' stroke='#2563eb' stroke-width='2.2' marker-end='url(#ch6r-sens)'/><path d='M380 132 L404 132' stroke='#dc2626' stroke-width='2.2' marker-end='url(#ch6r-mot)'/><rect x='232' y='204' width='176' height='32' rx='8' fill='#ecfdf5' stroke='#059669' stroke-width='1.4'/><text x='320' y='219' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#065f46'>Instant Protective Response</text><text x='320' y='231' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9.5' fill='#047857'>Stimulus → Action in &lt;0.1 s</text></svg><div class='diagram-cap'>Fig. 6.2 — Reflex Arc Pathway through the Spinal Cord (Fastest Protective Route)</div></div>",
        teacherNote: "The brain still receives the message afterwards (that's why you feel pain a split-second later)!",
        practice: { q: "Where are reflex arcs primarily formed?", ans: "<b>Spinal cord</b>." },
        steps: [
          {
            badge: "Identify the action",
            html: "<div class='bb-factor-box'><div>Pulling your hand away instantly from a hot iron without conscious thinking is a <b>reflex action</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (i): Reflex action</span></div></div>",
            note: "Students, a sudden, automatic, and protective response to a stimulus without conscious thought is called a reflex action.",
            speech: "Students, touching a hot iron and instantly pulling the hand away happens automatically before we even think. Answer one: this rapid, involuntary, protective response is called a reflex action."
          },
          {
            badge: "Trace the reflex arc pathway",
            html: "<div class='bb-factor-box'><div><b>Complete Reflex Arc:</b><br>Heat stimulus → <b>Receptor (Skin)</b> → <b>Sensory neuron</b> → <b>Spinal cord (Relay neuron)</b> → <b>Motor neuron</b> → <b>Effector (Arm muscle)</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (ii): 5-step Reflex Arc</span></div></div>",
            note: "Memorise this exact 5-step chain: Receptor, Sensory neuron, Spinal cord relay neuron, Motor neuron, Effector.",
            speech: "Second, let us trace the reflex arc pathway. The heat receptor in the skin detects heat and sends a signal along the sensory neuron to the relay neuron inside the spinal cord. From there, the motor neuron carries the command straight to the arm muscle, which is the effector."
          },
          {
            badge: "Why spinal cord acts before brain",
            html: "<div class='bb-factor-box'><div>Conscious <b>thinking in the brain</b> involves complex neural circuits and takes longer time.</div><div style='margin-top:6px;'>Bypassing thinking at the <b>spinal cord</b> produces an instant response, preventing severe burn injuries.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (iii): Faster protection from burns</span></div></div>",
            note: "Does the brain still know about the burn? Yes! The message travels up to the brain as well, so you feel pain just a moment later.",
            speech: "Third, why is the spinal cord involved instead of waiting for the brain? Thinking in the brain is slow and takes valuable time. Forming the reflex arc in the spinal cord ensures an immediate withdrawal, preventing serious burns. Of course, a message still goes to the brain so we feel the pain shortly afterwards."
          },
          {
            badge: "Name the effector & exam tip",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Answer (iv) Effector:</b> <b>Skeletal muscle</b> of the arm/hand (contracts to pull hand away).</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Do NOT confuse <b>Receptor</b> (skin/sense organ receiving stimulus) with <b>Effector</b> (muscle/gland producing response)!</div>",
            note: "Final check: receptor receives the signal, effector performs the action!",
            speech: "Fourth, name the effector. The skeletal muscle of the arm is the effector because it contracts and pulls the hand away. Remember the exam tip: do not confuse receptor with effector."
          }
        ] },
      { id: "sc6_q14", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q24. List four major plant hormones and state one specific function of each.",
        ans: "<div class='step-line'>1. <b>Auxin:</b> Cell elongation &amp; phototropism at shoot tips.<br>2. <b>Gibberellin:</b> Stem elongation &amp; growth.<br>3. <b>Cytokinin:</b> Rapid cell division (abundant in fruits &amp; seeds).<br>4. <b>Abscisic Acid (ABA):</b> Growth inhibition, wilting of leaves &amp; stomatal closure.</div><span class='ans-box'>Auxin • Gibberellin • Cytokinin • ABA</span>",
        teacherNote: "First 3 promote growth; ABA inhibits growth!",
        practice: { q: "Which plant hormone helps in breaking seed dormancy/stem growth?", ans: "<b>Gibberellin</b>." },
        steps: [
          {
            badge: "Two groups of plant hormones",
            html: "<div class='bb-factor-box'><div>Plants lack a nervous system and coordinate responses using chemical <b>phytohormones</b>.</div><div style='margin-top:8px;'>• <b>Growth Promoters (3):</b> Auxin, Gibberellin, Cytokinin<br>• <b>Growth Inhibitor (1):</b> Abscisic Acid (ABA)</div></div>",
            note: "Students, classifying the four phytohormones into promoters and inhibitors makes them effortless to remember for the board exam!",
            speech: "Students, plants do not have a nervous system. Instead they coordinate growth and responses using four major phytohormones. Three promote growth: auxin, gibberellin, and cytokinin. One inhibits growth: abscisic acid."
          },
          {
            badge: "Auxin & gibberellin",
            html: "<div class='bb-factor-box'><div><b>1. Auxin:</b> Synthesised at the <b>shoot tip</b>; helps cells grow <b>longer</b> and drives phototropism (bending toward light) and tendril coiling.</div><div style='margin-top:8px;'><b>2. Gibberellin:</b> Promotes <b>growth of the stem</b> (like auxin).</div></div>",
            note: "Keep auxin linked to cell elongation at shoot tips, and gibberellin linked to stem growth.",
            speech: "First, auxin is made at the growing shoot tip. It helps cells grow longer and drives bending movements like phototropism and tendril coiling. Second, gibberellin works alongside auxin to promote elongation of the stem."
          },
          {
            badge: "Cytokinin & abscisic acid (ABA)",
            html: "<div class='bb-factor-box'><div><b>3. Cytokinin:</b> Promotes rapid <b>cell division</b>; present in higher concentration in areas of rapid growth such as <b>fruits and seeds</b>.</div><div style='margin-top:8px;'><b>4. Abscisic Acid (ABA):</b> <b>Inhibits growth</b>; causes <b>wilting of leaves</b> and closing of stomata during water shortage.</div></div>",
            note: "Notice the exact clue: cytokinin = cell division (fruits and seeds); ABA = wilting of leaves!",
            speech: "Third, cytokinin promotes rapid cell division, so it is abundant in fast-growing areas like fruits and seeds. Fourth, abscisic acid is the growth inhibitor. Its effects include wilting of leaves and closing stomata during dry conditions."
          },
          {
            badge: "Board exam quick table",
            html: "<table class='bb-table'><thead><tr><th>Hormone</th><th>Category</th><th>Key Function</th></tr></thead><tbody><tr><td><b>Auxin</b></td><td>Promoter</td><td>Cell elongation / phototropism</td></tr><tr><td><b>Gibberellin</b></td><td>Promoter</td><td>Stem growth</td></tr><tr><td><b>Cytokinin</b></td><td>Promoter</td><td>Cell division (fruits &amp; seeds)</td></tr><tr><td><b>ABA</b></td><td>Inhibitor</td><td>Inhibits growth, leaf wilting</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> In MCQs, if asked for the <b>only growth-inhibiting hormone</b>, always select <b>Abscisic acid (ABA)</b>!</div>",
            note: "Four clean rows equal a guaranteed 4 out of 4 in CBSE exams.",
            speech: "Let us quickly revise the four hormones in one table: auxin for cell elongation, gibberellin for stem growth, cytokinin for cell division in fruits and seeds, and abscisic acid for inhibiting growth and wilting of leaves."
          }
        ] },
      { id: "sc6_q27", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q25. A potted plant is laid horizontally on its side near a sunny window for a week. Its stem bends upward while its roots bend downward toward moist soil. (i) Name the movement of the shoot relative to gravity and relative to light. (ii) Name the movement of the root relative to gravity and relative to water. (iii) Why are these responses advantageous? (iv) How is hydrotropism demonstrated in the laboratory?",
        ans: "<div class='step-line'><b>(i) Shoot:</b> <b>Negative geotropism</b> (away from gravity) and <b>positive phototropism</b> (towards light).</div><div class='step-line'><b>(ii) Root:</b> <b>Positive geotropism</b> (towards gravity) and <b>positive hydrotropism</b> (towards water).</div><div class='step-line'><b>(iii)</b> Shoots reach <b>sunlight</b> for photosynthesis; roots grow deep into soil to anchor the plant and absorb <b>water &amp; minerals</b>.</div><div class='step-line'><b>(iv)</b> Keep germinating seeds in moist sawdust on a wire mesh inside a tray; roots bend <b>back toward moisture</b> even against gravity.</div><span class='ans-box'>Shoot: −Geo, +Photo • Root: +Geo, +Hydro</span>",
        teacherNote: "Remember the sign convention: <b>Towards stimulus = Positive (+)</b>; <b>Away from stimulus = Negative (−)</b>!",
        practice: { q: "Which tropic movement is shown by roots growing downward?", ans: "<b>Positive geotropism</b>." },
        steps: [
          {
            badge: "Identify shoot tropisms",
            html: "<div class='bb-factor-box'><div>Growth <b>toward</b> a stimulus = <b>Positive</b>.<br>Growth <b>away from</b> a stimulus = <b>Negative</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (i): − Geotropism &amp; + Phototropism</span></div></div>",
            note: "Students, shoots grow upward away from earth's gravity (negative geotropism) and bend toward the window light (positive phototropism).",
            speech: "Students, remember the simple rule: bending toward a stimulus is positive, and bending away is negative. Because the shoot grows upward away from gravity and toward window light, answer one is negative geotropism and positive phototropism."
          },
          {
            badge: "Identify root tropisms",
            html: "<div class='bb-factor-box'><div>Roots grow <b>downward</b> toward the earth&apos;s pull and bend toward <b>moisture</b> in soil.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (ii): + Geotropism &amp; + Hydrotropism</span></div></div>",
            note: "Exact opposite of shoots! Roots are positively geotropic and positively hydrotropic.",
            speech: "Second, look at the roots. They grow downward along gravity and turn toward moisture in the soil. Therefore, answer two is positive geotropism and positive hydrotropism."
          },
          {
            badge: "Biological advantage",
            html: "<div class='bb-factor-box'><div>• <b>Shoots upward:</b> Capture maximum <b>sunlight</b> for photosynthesis and display flowers for pollination.<br>• <b>Roots downward:</b> Anchor the plant firmly and absorb <b>water and minerals</b> from deep soil.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (iii): Ensures light, anchorage &amp; water</span></div></div>",
            note: "Both opposite directions work together so the plant survives even after tipping sideways.",
            speech: "Third, why are these opposite responses helpful? Shoots growing upward capture sunlight needed for photosynthesis, while roots growing downward anchor the plant and search for water and dissolved minerals."
          },
          {
            badge: "Hydrotropism activity & tip",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Answer (iv):</b> Sprouting seeds placed in moist sawdust on a sieve grow roots downward initially, then curve back <b>upward toward the moist sawdust</b>.</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> This shows that <b>hydrotropism is stronger than geotropism</b> in roots when water is nearby!</div>",
            note: "Highlight that roots curve back toward moist sawdust even against gravity.",
            speech: "Fourth, how do we demonstrate hydrotropism? Germinating seeds in moist sawdust on a wire mesh show roots bending back toward the moisture even against gravity, proving hydrotropism is stronger than geotropism."
          }
        ] },
      { id: "sc6_q28", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q26. Two patients visit a clinic: Rahul (15 years old) is unusually short for his age, while Meera (40 years old) has a swollen neck and complains of fatigue. (i) Name the gland, hormone deficiency, and condition affecting Rahul. (ii) Name the gland, hormone, mineral deficiency, and condition affecting Meera. (iii) What dietary advice should Meera follow? (iv) What would happen if Rahul&apos;s gland secreted excess hormone in childhood?",
        ans: "<div class='step-line'><b>(i) Rahul:</b> Gland = <b>Pituitary</b> • Hormone = <b>Growth Hormone (GH)</b> deficiency • Condition = <b>Dwarfism</b>.</div><div class='step-line'><b>(ii) Meera:</b> Gland = <b>Thyroid</b> • Hormone = <b>Thyroxine</b> • Mineral = <b>Iodine</b> deficiency • Condition = <b>Goitre</b>.</div><div class='step-line'><b>(iii)</b> Include <b>iodised salt</b> (or seafood) regularly in the diet.</div><div class='step-line'><b>(iv)</b> Excess GH during childhood causes abnormal excessive height — <b>gigantism</b>.</div><span class='ans-box'>Rahul: Dwarfism (GH) • Meera: Goitre (Iodine)</span>",
        teacherNote: "Classic diagnostic case study! Keep <b>GH → Pituitary → Dwarfism/Gigantism</b> and <b>Thyroxine → Thyroid → Iodine → Goitre</b> razor sharp.",
        practice: { q: "Which hormone regulates carbohydrate, protein, and fat metabolism?", ans: "<b>Thyroxine</b>." },
        steps: [
          {
            badge: "Diagnose Rahul's condition",
            html: "<div class='bb-factor-box'><div><b>Symptom:</b> Unusually short height at age 15.<br>• Gland: <b>Pituitary gland</b><br>• Hormone: <b>Growth Hormone (GH)</b><br>• Cause: Deficiency in childhood</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (i): Dwarfism</span></div></div>",
            note: "Students, the pituitary gland sits at the base of the brain and regulates body growth through growth hormone.",
            speech: "Students, let us diagnose both patients carefully. Rahul is unusually short for his age because of under-secretion of growth hormone by the pituitary gland during childhood. Answer one: pituitary gland, growth hormone deficiency, and the condition is dwarfism."
          },
          {
            badge: "Diagnose Meera's condition",
            html: "<div class='bb-factor-box'><div><b>Symptom:</b> Swollen neck and fatigue.<br>• Gland: <b>Thyroid gland</b><br>• Hormone: <b>Thyroxine</b><br>• Missing mineral: <b>Iodine</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (ii): Goitre</span></div></div>",
            note: "Swollen neck is the unmistakable textbook clue for goitre caused by iodine deficiency.",
            speech: "Next, look at Meera's symptoms: a swollen neck and fatigue. Her thyroid gland lacks iodine needed to make thyroxine hormone, which regulates metabolism. Answer two: thyroid gland, thyroxine hormone, iodine deficiency, and the condition is goitre."
          },
          {
            badge: "Dietary advice & excess GH",
            html: "<div class='bb-factor-box'><div><b>Answer (iii) Advice for Meera:</b> Consume <b>iodised salt</b> daily in meals (iodine supports thyroxine synthesis).</div><div style='margin-top:8px;'><b>Answer (iv) Excess GH in childhood:</b> Causes unusually tall height known as <b>gigantism</b>.</div></div>",
            note: "Both over-secretion and under-secretion of growth hormone lead to noticeable growth disorders.",
            speech: "Third, Meera should use iodised salt in her daily diet to supply enough iodine. Fourth, if the pituitary gland releases excess growth hormone during childhood, it leads to gigantism."
          },
          {
            badge: "Endocrine disorder cheat sheet",
            html: "<table class='bb-table'><thead><tr><th>Hormone</th><th>Deficiency</th><th>Excess</th></tr></thead><tbody><tr><td><b>Growth Hormone</b></td><td>Dwarfism</td><td>Gigantism</td></tr><tr><td><b>Thyroxine</b></td><td>Goitre (low iodine)</td><td>—</td></tr><tr><td><b>Insulin</b></td><td>Diabetes</td><td>—</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Always write the <b>gland name, hormone name, AND disease name</b> in diagnostic case studies!</div>",
            note: "Three quick pairs cover nearly every CBSE endocrine diagnostic case study.",
            speech: "Keep this quick disorder table in mind: low growth hormone causes dwarfism while excess causes gigantism, low iodine causes goitre, and low insulin causes diabetes."
          }
        ] },
      { id: "sc6_q15", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q27. Name five human endocrine glands, the hormone each secretes, its main function, and one disorder if applicable.",
        ans: "<div class='step-line'><b>1. Pituitary:</b> Growth Hormone (GH) — body growth (deficiency: dwarfism; excess: gigantism).</div><div class='step-line'><b>2. Thyroid:</b> Thyroxine — metabolism of carbs/fats/proteins (deficiency: goitre).</div><div class='step-line'><b>3. Pancreas:</b> Insulin — lowers blood glucose (deficiency: diabetes).</div><div class='step-line'><b>4. Adrenal:</b> Adrenaline — emergency fight-or-flight response.</div><div class='step-line'><b>5. Testes / Ovaries:</b> Testosterone / Oestrogen — puberty &amp; secondary sexual characters.</div><span class='ans-box'>5 Endocrine Glands &amp; Hormones</span>",
        teacherNote: "Master table! Covers 90% of CBSE hormone MCQs and long questions.",
        practice: { q: "What is the feedback mechanism?", ans: "Auto-regulation of hormone timing &amp; amount (e.g. insulin stops once blood sugar drops)." },
        steps: [
          {
            badge: "What are endocrine glands?",
            html: "<div class='bb-factor-box'><div><b>Endocrine glands</b> are ductless glands that pour chemical messengers called <b>hormones</b> directly into the bloodstream to act on target organs.</div></div>",
            note: "Students, remember endocrine glands have NO ducts — hormones travel via blood!",
            speech: "Students, endocrine glands are ductless glands that release hormones directly into the bloodstream. Let us review the five key human endocrine glands required for the board exam."
          },
          {
            badge: "Pituitary & thyroid glands",
            html: "<div class='bb-factor-box'><div><b>1. Pituitary (brain):</b> Secretes <b>Growth Hormone (GH)</b> — regulates growth &amp; development. Low: <i>dwarfism</i>; High: <i>gigantism</i>.</div><div style='margin-top:8px;'><b>2. Thyroid (neck):</b> Secretes <b>Thyroxine</b> — regulates carbohydrate, protein &amp; fat metabolism. Low iodine → <i>goitre</i>.</div></div>",
            note: "Always connect thyroid with iodine and metabolism!",
            speech: "First, the pituitary gland at the base of the brain secretes growth hormone, controlling overall body growth. Deficiency causes dwarfism and excess causes gigantism. Second, the thyroid gland in the neck secretes thyroxine to regulate metabolism; iodine deficiency causes goitre."
          },
          {
            badge: "Pancreas & adrenal glands",
            html: "<div class='bb-factor-box'><div><b>3. Pancreas (abdomen):</b> Secretes <b>Insulin</b> — regulates/lowers blood sugar level. Low insulin → <i>diabetes</i>.</div><div style='margin-top:8px;'><b>4. Adrenal (above kidneys):</b> Secretes <b>Adrenaline</b> — prepares body for emergency fight-or-flight (faster heartbeat &amp; breathing).</div></div>",
            note: "Pancreas is special — it also releases pancreatic enzymes into the intestine via a duct!",
            speech: "Third, the pancreas secretes insulin, which regulates blood sugar levels. Insufficient insulin leads to diabetes. Fourth, the adrenal glands located above the kidneys secrete adrenaline during emergencies, increasing heartbeat and breathing rate."
          },
          {
            badge: "Testes & ovaries (puberty hormones)",
            html: "<div class='bb-factor-box'><div><b>5. Testes (males):</b> Secrete <b>Testosterone</b> — triggers male puberty changes (beard, deeper voice, sperm formation).</div><div style='margin-top:8px;'><b>Ovaries (females):</b> Secrete <b>Oestrogen</b> — triggers female puberty changes (breast development, menstruation).</div></div>",
            note: "Testosterone in males and oestrogen in females bring dramatic puberty changes around age 10–12.",
            speech: "Fifth, sex glands govern puberty. In males, testes secrete testosterone, driving facial hair, deeper voice, and sperm formation. In females, ovaries secrete oestrogen, regulating female puberty changes and menstruation."
          },
          {
            badge: "Master 5-mark table",
            html: "<table class='bb-table'><thead><tr><th>Gland</th><th>Hormone</th><th>Function / Disorder</th></tr></thead><tbody><tr><td>Pituitary</td><td>GH</td><td>Growth (dwarfism / gigantism)</td></tr><tr><td>Thyroid</td><td>Thyroxine</td><td>Metabolism (goitre)</td></tr><tr><td>Pancreas</td><td>Insulin</td><td>Blood sugar (diabetes)</td></tr><tr><td>Adrenal</td><td>Adrenaline</td><td>Emergency response</td></tr><tr><td>Testes / Ovaries</td><td>Testosterone / Oestrogen</td><td>Puberty changes</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Hormone timing &amp; amount are regulated automatically by the <b>feedback mechanism</b>!</div>",
            note: "Draw this crisp 3-column table for guaranteed 5 out of 5 marks!",
            speech: "Present all five glands in a neat table with columns for gland, hormone, function, and disorder to score full five marks easily."
          }
        ] },
      { id: "sc6_q16", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q28. Compare the nervous system and the hormonal (endocrine) system on five points.",
        ans: "<div class='step-line'><b>1. Signal type:</b> Electrical/chemical impulses vs Chemical hormones.<br><b>2. Path:</b> Via nerve fibres (neurons) vs Via bloodstream.<br><b>3. Speed:</b> Very rapid vs Relatively slow.<br><b>4. Duration:</b> Short-lived vs Long-lasting effects.<br><b>5. Reach:</b> Specific connected organs/muscles vs Widespread target cells across the body.</div><span class='ans-box'>Fast &amp; brief (Nerves) vs Slow &amp; sustained (Hormones)</span>",
        teacherNote: "Clean table format earns instant 5/5 in CBSE Board Exams!",
        practice: { q: "Give one example of a gland that acts as both exocrine and endocrine.", ans: "<b>Pancreas</b>." },
        steps: [
          {
            badge: "Why animals need both systems",
            html: "<div class='bb-factor-box'><div>Electrical impulses are super fast, while chemical hormones reach <b>every single target cell</b> and last longer.</div><div style='margin-top:6px;'>Together, they give humans both instant reflexes and steady growth control.</div></div>",
            note: "Students, nervous and hormonal systems work together like text alerts (fast & local) and a radio broadcast (wider & longer lasting).",
            speech: "Students, animals use both nervous and hormonal systems because each solves a limitation of the other. Let us compare them on five clear points."
          },
          {
            badge: "Points 1 & 2: signal type and path",
            html: "<div class='bb-factor-box'><div><b>1. Nature of signal:</b><br>• Nervous: Electrical impulses (chemical at synapse).<br>• Hormonal: Chemical messengers (hormones).</div><div style='margin-top:8px;'><b>2. Pathway:</b><br>• Nervous: Travels along nerve fibres (neurons).<br>• Hormonal: Travels through the bloodstream.</div></div>",
            note: "First point = what travels; second point = where it travels!",
            speech: "Point one is the nature of the signal. The nervous system uses electrical impulses, converting to chemicals only at synapses, while the hormonal system uses chemical hormones. Point two is the pathway: nerve impulses travel along neurons, while hormones travel through the blood."
          },
          {
            badge: "Points 3 & 4: speed and duration",
            html: "<div class='bb-factor-box'><div><b>3. Speed of response:</b><br>• Nervous: <b>Very rapid</b> (fraction of a second).<br>• Hormonal: <b>Relatively slow</b>.</div><div style='margin-top:8px;'><b>4. Duration of effect:</b><br>• Nervous: <b>Short-lived</b> (brief).<br>• Hormonal: <b>Long-lasting</b> (sustained).</div></div>",
            note: "Notice the trade-off: rapid reflex = brief effect; slow hormone = sustained effect!",
            speech: "Point three is speed: nervous responses are very rapid, whereas hormonal responses are slower. Point four is duration: nervous effects are short-lived, whereas hormonal effects last much longer."
          },
          {
            badge: "Point 5: reach & target area",
            html: "<div class='bb-factor-box'><div><b>5. Target reach:</b><br>• Nervous: Reaches only cells directly connected by <b>nervous tissue</b> (localised).<br>• Hormonal: Diffuses via blood to <b>target cells throughout the body</b> (widespread).</div></div>",
            note: "Remember: after firing, a neuron also takes reset time before transmitting another impulse.",
            speech: "Point five is target reach. Nervous impulses only reach cells directly wired by nervous tissue. Hormones travel in the blood and can steadily influence every target cell across the entire body."
          },
          {
            badge: "5-point board exam table",
            html: "<table class='bb-table'><thead><tr><th>Basis</th><th>Nervous System</th><th>Hormonal System</th></tr></thead><tbody><tr><td>1. Signal</td><td>Electrical impulses</td><td>Chemical hormones</td></tr><tr><td>2. Path</td><td>Neurons (nerve fibres)</td><td>Bloodstream</td></tr><tr><td>3. Speed</td><td>Very fast</td><td>Slow</td></tr><tr><td>4. Duration</td><td>Short-lived</td><td>Long-lasting</td></tr><tr><td>5. Reach</td><td>Connected cells only</td><td>All target body cells</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Always write comparisons in a <b>table with a Basis column</b> for clean 5/5 marks!</div>",
            note: "Adding the Basis column stops you from writing mismatched points.",
            speech: "Always present this five-mark comparison as a neat table with a basis column: signal, path, speed, duration, and reach. That guarantees full marks."
          }
        ] },
      { id: "sc6_q29", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q29. Explain the organisation of the human nervous system (CNS &amp; PNS) and describe the functions of the fore-brain, mid-brain, and all three parts of the hind-brain.",
        ans: "<div class='step-line'><b>CNS (Central Nervous System):</b> Brain + Spinal cord (integrates information).<br><b>PNS (Peripheral Nervous System):</b> Cranial nerves (from brain) + Spinal nerves (from spinal cord) connecting CNS to body parts.</div><div class='step-line'><b>Fore-brain (Cerebrum):</b> Main thinking part — voluntary actions, memory, learning, sensory input &amp; hunger.<br><b>Mid-brain:</b> Involuntary sight/hearing reflexes (pupil size, eye movement).<br><b>Hind-brain:</b> (1) <i>Pons</i> — helps regulate respiration; (2) <i>Medulla</i> — involuntary actions (BP, salivation, vomiting); (3) <i>Cerebellum</i> — posture, balance &amp; precision of voluntary actions.</div><span class='ans-box'>CNS + PNS • Fore / Mid / Hind-brain</span>",
        teacherNote: "Underline all <b>three parts of the hind-brain</b>: Pons, Medulla, Cerebellum!",
        practice: { q: "Which cranial/spinal nerves form the Peripheral Nervous System (PNS)?", ans: "<b>Cranial nerves</b> (from brain) and <b>spinal nerves</b> (from spinal cord)." },
        steps: [
          {
            badge: "CNS & PNS organisation",
            html: "<div class='bb-factor-box'><div>• <b>CNS (Central Nervous System):</b> <b>Brain + Spinal cord</b> — receives and integrates information from all parts of the body.</div><div style='margin-top:8px;'>• <b>PNS (Peripheral Nervous System):</b> <b>Cranial nerves</b> (from brain) + <b>Spinal nerves</b> (from spinal cord) — carry signals between CNS and body organs.</div></div>",
            note: "Students, think of CNS as the central computer and PNS as the wiring connecting every organ to it!",
            speech: "Students, the human nervous system has two main divisions. The central nervous system consists of the brain and spinal cord, which process all information. The peripheral nervous system consists of cranial nerves from the brain and spinal nerves from the spinal cord, facilitating communication with the rest of the body."
          },
          {
            badge: "Fore-brain (main thinking part)",
            html: "<div class='bb-factor-box'><div>The <b>fore-brain (cerebrum)</b> is the largest and main thinking part of the brain.</div><div style='margin-top:6px;'>• Receives sensory impulses (sight, hearing, smell, taste, touch).<br>• Controls <b>voluntary actions</b> (walking, writing).<br>• Houses memory, reasoning &amp; the centre for feeling full (hunger).</div></div>",
            note: "Separate specialised areas exist in the fore-brain for hearing, smell, sight, and storing past information.",
            speech: "First region of the brain is the fore-brain, mainly the cerebrum. It is the main thinking part of the brain. It has specialised regions for hearing, smell, and sight, stores memory, controls voluntary actions, and even has a centre that senses when our stomach is full."
          },
          {
            badge: "Mid-brain",
            html: "<div class='bb-factor-box'><div>The <b>mid-brain</b> connects fore-brain and hind-brain.</div><div style='margin-top:6px;'>• Controls involuntary reflex actions related to <b>sight and hearing</b> (such as changing pupil size in bright light).</div></div>",
            note: "Remember: pupil contraction in bright light is a classic mid-brain reflex!",
            speech: "Second region is the mid-brain. It controls certain involuntary reflexes linked to vision and hearing, such as adjusting the size of the pupil in bright light."
          },
          {
            badge: "Hind-brain (3 key parts)",
            html: "<div class='bb-factor-box'><div><b>1. Pons:</b> Helps regulate respiration and relays signals.<br><b>2. Medulla:</b> Controls vital involuntary actions — <b>blood pressure, salivation, vomiting</b>.<br><b>3. Cerebellum:</b> Controls <b>posture, balance</b>, and precision of voluntary actions (e.g., riding a bicycle, picking up a pencil).</div></div>",
            note: "Classic distinction: Cerebrum = thinking (fore-brain); Cerebellum = balance (hind-brain).",
            speech: "Third region is the hind-brain, made of three parts. The pons helps regulate breathing. The medulla controls involuntary actions like blood pressure, salivation, and vomiting. The cerebellum controls posture, balance, and precision of voluntary movements such as riding a bicycle."
          },
          {
            badge: "Quick brain revision table",
            html: "<table class='bb-table'><thead><tr><th>Part</th><th>Main Functions</th></tr></thead><tbody><tr><td><b>Fore-brain</b></td><td>Thinking, memory, voluntary actions, hunger</td></tr><tr><td><b>Mid-brain</b></td><td>Sight &amp; hearing involuntary reflexes</td></tr><tr><td><b>Pons</b></td><td>Respiration support</td></tr><tr><td><b>Medulla</b></td><td>BP, salivation, vomiting</td></tr><tr><td><b>Cerebellum</b></td><td>Posture, balance, precise motion</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Brain = protected by <b>Cranium + CSF</b>; Spinal cord = protected by <b>Vertebral column</b>.</div>",
            note: "Write all five parts clearly in your answer for an effortless 5 out of 5!",
            speech: "Review all five entries in the table: fore-brain for thinking and voluntary actions, mid-brain for sight and hearing reflexes, pons for respiration, medulla for blood pressure and vomiting, and cerebellum for balance and posture."
          }
        ] },
      { id: "sc6_q30", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q30. Explain how plant hormones coordinate directional growth in (i) phototropism, (ii) geotropism, and (iii) tendril coiling (thigmotropism), and state two differences between chemical coordination in plants and animals.",
        ans: "<div class='step-line'><b>(i) Phototropism:</b> Light from one side causes <b>auxin</b> to diffuse to the <b>shaded side</b> of the shoot tip. Those cells elongate faster, bending the shoot towards light.</div><div class='step-line'><b>(ii) Geotropism:</b> Shoots show <b>negative geotropism</b> (grow upward away from gravity) while roots show <b>positive geotropism</b> (grow downward towards gravity).</div><div class='step-line'><b>(iii) Tendril coiling (Thigmotropism):</b> On touching a support, auxin shifts away from the contact side; the outer side grows longer faster, causing the tendril to circle around the support.</div><div class='step-line'><b>Plants vs Animals (2 points):</b> (1) Plants have <b>no specialised endocrine glands or blood</b> — hormones diffuse from cell to cell; animals secrete hormones from glands into blood. (2) Plant hormones regulate growth direction (tropic movements); animal hormones regulate rapid metabolism, stress &amp; homeostasis.</div><span class='ans-box'>Auxin drives uneven growth • No glands in plants</span>",
        teacherNote: "Tie all three tropic responses back to one unified idea: <b>uneven auxin concentration → uneven cell elongation!</b>",
        practice: { q: "Name the directional movement of a plant part in response to touch.", ans: "<b>Thigmotropism</b>." },
        steps: [
          {
            badge: "Core principle: uneven growth",
            html: "<div class='bb-factor-box'><div>All directional (tropic) movements in plants occur due to <b>differential (uneven) growth</b> controlled by the plant hormone <b>auxin</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Higher Auxin → Longer Cells → Bending</span></div></div>",
            note: "Students, grasp this one simple rule: if one side of a shoot grows longer than the opposite side, the stem naturally bends away from the longer side!",
            speech: "Students, remember one unifying rule for plant tropisms: bending happens because one side grows faster and longer than the other side, regulated mainly by the plant hormone auxin."
          },
          {
            badge: "(i) Phototropism (response to light)",
            html: "<div class='bb-factor-box'><div>When sunlight hits a growing shoot from one side:</div><div style='margin-top:6px;'>1. <b>Auxin</b> diffuses towards the <b>shaded side</b>.<br>2. Cells on the shaded side elongate <b>more rapidly</b>.<br>3. The shoot bends <b>towards light</b> (positive phototropism).</div></div>",
            note: "Never say light pushes auxin away — write auxin diffuses towards the shaded side.",
            speech: "First, in phototropism, when light falls from one side of a growing shoot, auxin diffuses to the shaded side. This higher concentration stimulates shaded cells to grow longer faster, curving the shoot towards light."
          },
          {
            badge: "(ii) Geotropism (response to gravity)",
            html: "<div class='bb-factor-box'><div>• <b>Shoots:</b> Grow upward away from gravity → <b>negative geotropism</b>.<br>• <b>Roots:</b> Grow downward toward gravity → <b>positive geotropism</b>.</div><div style='margin-top:6px;'>This ensures leaves always get light and roots always anchor into soil.</div></div>",
            note: "Opposite responses to the exact same stimulus (gravity)!",
            speech: "Second, in geotropism, shoots always bend upward away from the pull of gravity, showing negative geotropism, while roots grow downward towards gravity, showing positive geotropism."
          },
          {
            badge: "(iii) Tendril coiling (thigmotropism)",
            html: "<div class='bb-factor-box'><div>Pea plant tendrils are sensitive to touch:</div><div style='margin-top:6px;'>When a part touches a support, <b>auxin moves to the side away from contact</b>. The outer side grows faster than the touching side, making the tendril <b>circle and cling</b> around the support.</div></div>",
            note: "Notice the exact same auxin mechanism drives both phototropism and tendril coiling!",
            speech: "Third, in tendril coiling or thigmotropism, when a tendril touches a support, auxin shifts to the side not touching the support. That outer side elongates faster than the contacting side, causing the tendril to circle tightly around the support."
          },
          {
            badge: "Plants vs animals chemical control",
            html: "<table class='bb-table'><thead><tr><th>Feature</th><th>Plants</th><th>Animals</th></tr></thead><tbody><tr><td><b>Origin</b></td><td>Growing tips / tissues (no glands)</td><td>Dedicated endocrine glands</td></tr><tr><td><b>Transport</b></td><td>Cell-to-cell diffusion</td><td>Bloodstream</td></tr><tr><td><b>Main role</b></td><td>Directional growth &amp; wilting</td><td>Metabolism, emergency &amp; puberty</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Keep the three tropism keywords sharp: <b>Photo</b> = light, <b>Geo</b> = gravity, <b>Thigmo</b> = touch, <b>Hydro</b> = water, <b>Chemo</b> = chemicals.</div>",
            note: "Compare plants and animals neatly in a table for full 5 out of 5 marks!",
            speech: "Finally, compare chemical coordination in plants and animals. Plants have no specialised endocrine glands or blood; hormones are made at growing tissues and diffuse cell to cell. Animals produce hormones in dedicated endocrine glands and transport them quickly through the bloodstream."
          }
        ] }
    ],
    mcqs: [
      { q: "The gap between two neurons is called a:", options: ["Dendrite", "Synapse", "Axon", "Impulse"], ans: 1, exp: "Neurotransmitters cross the synapse." },
      { q: "Which part of the brain maintains posture and balance?", options: ["Cerebrum", "Cerebellum", "Medulla", "Pons"], ans: 1, exp: "Cerebellum coordinates balance and posture." },
      { q: "Plant hormone that inhibits growth is:", options: ["Auxin", "Gibberellin", "Cytokinin", "Abscisic acid"], ans: 3, exp: "ABA causes wilting of leaves." },
      { q: "Deficiency of iodine causes:", options: ["Diabetes", "Goitre", "Dwarfism", "Anaemia"], ans: 1, exp: "Low thyroxine causes swollen thyroid (goitre)." },
      { q: "Insulin is secreted by:", options: ["Thyroid", "Pituitary", "Pancreas", "Adrenal"], ans: 2, exp: "Pancreas secretes insulin to control blood sugar." },
      { q: "Growth of pollen tube towards ovule is:", options: ["Phototropism", "Geotropism", "Chemotropism", "Hydrotropism"], ans: 2, exp: "Triggered by chemical signals from ovule." },
      { q: "Reflex actions are mainly coordinated by:", options: ["Cerebrum", "Spinal cord", "Cerebellum", "Heart"], ans: 1, exp: "Spinal cord produces instant protective responses." },
      { q: "Hormone released during emergency stress is:", options: ["Thyroxine", "Insulin", "Adrenaline", "Oestrogen"], ans: 2, exp: "Fight-or-flight hormone from adrenal glands." },
      { q: "Which phytohormone promotes rapid cell division?", options: ["ABA", "Cytokinin", "Auxin", "Ethylene"], ans: 1, exp: "Cytokinins promote cell division in fruits/seeds." },
      { q: "Involuntary actions like blood pressure and vomiting are controlled by:", options: ["Cerebrum", "Medulla", "Cerebellum", "Skull"], ans: 1, exp: "Medulla in hind-brain regulates vital reflexes." },
      { q: "Gustatory receptors are located in the:", options: ["Nose", "Tongue", "Ear", "Skin"], ans: 1, exp: "Gustatory receptors detect taste on the tongue; olfactory receptors detect smell in the nose." },
      { q: "The protective bony box enclosing the human brain is called the:", options: ["Vertebral column", "Cranium", "Rib cage", "Sternum"], ans: 1, exp: "The skull/cranium and CSF fluid protect the brain." },
      { q: "Which plant hormone promotes stem elongation?", options: ["Abscisic acid", "Gibberellin", "Adrenaline", "Insulin"], ans: 1, exp: "Gibberellins promote stem elongation and growth." },
      { q: "Assertion (A): The cerebellum is responsible for maintaining posture and balance of the body. Reason (R): Involuntary actions such as blood pressure, salivation, and vomiting are controlled by the medulla in the hind-brain.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 1, exp: "Both statements are true facts about different parts of the hind-brain, so R does not explain A." },
      { q: "Assertion (A): Insulin is secreted by the thyroid gland to regulate blood sugar level. Reason (R): Deficiency of insulin causes diabetes.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "Insulin is secreted by the pancreas, not the thyroid gland; however, insulin deficiency indeed causes diabetes." }
    ]
  }
]);
