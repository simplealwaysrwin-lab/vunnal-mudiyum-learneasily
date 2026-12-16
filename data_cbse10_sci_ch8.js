/* ============================================================================
   CBSE Class 10 Science (Code 086, NCERT 2026–27) — Ch 8: Heredity
   Note: Evolution section is rationalised out (NOT in 2026–27 Board Exam).
   ============================================================================ */
window.CBSE10_SCIENCE_CHAPTERS = (window.CBSE10_SCIENCE_CHAPTERS || []).concat([
  {
    num: 8, id: "s10_ch8", subject: "science",
    unit: "Unit II: Biology", unitMarks: 25,
    title: "Heredity",
    summary: "Accumulation of variations, Mendel's monohybrid & dihybrid crosses, dominant vs recessive traits, independent inheritance, and sex determination in human beings (XX / XY).",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Evolution, Speciation, Fossils, Homologous/Analogous organs, and Human Evolution.",
    formulas: [
      { title: "Monohybrid F₂ Phenotypic Ratio", expr: "3 Tall : 1 Dwarf (3 : 1)" },
      { title: "Monohybrid F₂ Genotypic Ratio", expr: "1 TT : 2 Tt : 1 tt (1 : 2 : 1)" },
      { title: "Dihybrid F₂ Phenotypic Ratio", expr: "9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green" },
      { title: "Human Sex Chromosomes", expr: "Female: XX (all ova carry X) • Male: XY (50% X, 50% Y sperms)" },
      { title: "Offspring Sex Probability", expr: "XX = Girl (50%) • XY = Boy (50%)" }
    ],
    revisionTable: [
      { topic: "Dominant trait", rule: "Expressed even with single copy (e.g. Tall T in Tt)" },
      { topic: "Recessive trait", rule: "Expressed only when both copies are recessive (tt)" },
      { topic: "Why pea plant?", rule: "Short life cycle, clear contrasting traits, easy self/cross pollination" },
      { topic: "7 traits in pea", rule: "Height (Tall/Dwarf), Seed shape (Round/Wrinkled), Seed colour (Yellow/Green)..." },
      { topic: "Who decides child's sex?", rule: "Father (contributes either X or Y chromosome)" },
      { topic: "Gene", rule: "Segment of DNA coding for a specific protein (controls a trait)" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark", count: "8 Qs (incl. 2 Assertion–Reason ✓)" },
      { type: "PART B – 2 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART C – 3 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART D – 4 Marks (Case Study)", count: "4 Qs (Included ✓)" },
      { type: "PART E – 5 Marks (Long Answer)", count: "4 Qs (Included ✓)" }
    ],
    questions: [
      { id: "sc8_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Define heredity and gene.",
        ans: "<div class='step-line'><b>Heredity:</b> Transmission of traits/characteristics from parents to offspring.<br><b>Gene:</b> Specific segment of DNA containing information to make one protein that controls a trait.</div><span class='ans-box'>Trait transfer • DNA segment = gene</span>",
        teacherNote: "Genes work in <b>pairs (alleles)</b> in diploid organisms like humans and pea plants!",
        practice: { q: "How many copies of each gene does a human gamete carry?", ans: "<b>1 copy</b> (half the parent chromosomes)." },
        steps: [{ badge: "Definitions", html: "Heredity = inheritance; Gene = DNA protein code." }] },
      { id: "sc8_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Distinguish between dominant and recessive traits.",
        ans: "<div class='step-line'><b>Dominant:</b> Expressed even if only one copy is present (e.g. Tall <b>T</b> in Tt).<br><b>Recessive:</b> Expressed only when both copies are identical recessive alleles (e.g. Dwarf <b>tt</b>).</div><span class='ans-box'>T expresses in Tt • t only in tt</span>",
        teacherNote: "Recessive trait hides in F₁ generation and reappears in F₂ generation!",
        practice: { q: "In Mendel's pea cross (RR × rr), what is the F₁ seed shape?", ans: "All <b>Round (Rr)</b>." },
        steps: [{ badge: "Rule", html: "TT/Tt → dominant; tt → recessive." }] },
      { id: "sc8_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. What is the percentage of dwarf plants in the F₂ generation of a monohybrid cross (Tt × Tt)?",
        ans: "<div class='step-line'>TT : Tt : tt = 1 : 2 : 1 → only 1 out of 4 is dwarf (<b>tt</b>) = <b>25%</b>.</div><span class='ans-box'>25% dwarf (1/4)</span>",
        teacherNote: "Tall = 75% (3/4), Dwarf = 25% (1/4)!",
        practice: { q: "What % of F₁ plants are tall when TT is crossed with tt?", ans: "<b>100%</b> tall (all Tt)." },
        steps: [{ badge: "Ratio", html: "1/4 tt = <b>25%</b>." }] },
      { id: "sc8_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Who determines the sex of a baby in human beings — mother or father?",
        ans: "<div class='step-line'><b>Father</b>, because mother always gives an <b>X</b> chromosome, while father contributes either <b>X</b> (girl, XX) or <b>Y</b> (boy, XY) with 50% chance each.</div><span class='ans-box'>Father (X or Y sperm)</span>",
        teacherNote: "All mothers are genetically XX (identical gametes); fathers are XY (two types of gametes).",
        practice: { q: "How many pairs of chromosomes do humans have?", ans: "<b>23 pairs</b> (22 autosome pairs + 1 sex chromosome pair)." },
        steps: [{ badge: "Fact", html: "Mother = XX; Father = XY → Father determines sex." }] },
      { id: "sc8_q17", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q17. Define phenotype and genotype with one example from Mendel&apos;s pea plants.",
        ans: "<div class='step-line'><b>Phenotype:</b> Externally observable physical trait (e.g., <b>Tall</b> or <b>Dwarf</b>).<br><b>Genotype:</b> Internal genetic makeup / pair of alleles (e.g., <b>TT, Tt,</b> or <b>tt</b>).</div><span class='ans-box'>Tall (phenotype) • TT / Tt (genotype)</span>",
        teacherNote: "Two different genotypes (TT and Tt) can share the exact same phenotype (Tall)!",
        practice: { q: "State the phenotype of a pea plant with genotype Rr.", ans: "<b>Round seeds</b>." },
        steps: [{ badge: "Phenotype", html: "Visible trait (Tall)." }, { badge: "Genotype", html: "Allele pair (TT or Tt)." }] },
      { id: "sc8_q18", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q18. Name the pair of sex chromosomes present in (i) a normal human male and (ii) a normal human female.",
        ans: "<div class='step-line'><b>(i) Male:</b> <b>XY</b> (a mismatched pair — Y is shorter than X).<br><b>(ii) Female:</b> <b>XX</b> (a perfect matched pair).</div><span class='ans-box'>Male: XY • Female: XX</span>",
        teacherNote: "Humans have <b>22 pairs of autosomes</b> + <b>1 pair of sex chromosomes</b> = 23 pairs total!",
        practice: { q: "Which human sex chromosome is shorter in size?", ans: "<b>Y chromosome</b>." },
        steps: [{ badge: "Pairs", html: "Male: <b>XY</b>; Female: <b>XX</b>." }] },
      { id: "sc8_q19", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q19. <b>Assertion (A):</b> In humans, there is a 50% chance of having a boy or a girl in every pregnancy.<br><b>Reason (R):</b> Every human ovum carries an X chromosome, while half the sperms carry an X chromosome and half carry a Y chromosome.",
        ans: "<div class='step-line'><b>Assertion (A):</b> True — probability of XX (girl) is 1/2 (50%) and XY (boy) is 1/2 (50%).</div><div class='step-line'><b>Reason (R):</b> True — ovum (X) meeting X-sperm gives XX (50%) and meeting Y-sperm gives XY (50%), explaining the equal chance.</div><span class='ans-box'>(a) Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Every pregnancy is an independent 50–50 event — previous children do NOT change future odds!",
        practice: { q: "Which sex chromosome is present in all human ova (eggs)?", ans: "<b>X chromosome</b>." },
        steps: [{ badge: "Check A & R", html: "Both A and R are <b>true</b>." }, { badge: "Link", html: "50% X vs 50% Y sperms explain 50–50 chance → <b>Option (a)</b>." }] },
      { id: "sc8_q20", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q20. <b>Assertion (A):</b> A recessive trait like dwarfness (t) disappears permanently in the F₁ generation of a TT × tt cross.<br><b>Reason (R):</b> F₁ plants carry both T and t alleles (Tt), so the recessive trait can reappear in the F₂ generation.",
        ans: "<div class='step-line'><b>Assertion (A):</b> False — the recessive trait is only <b>masked/hidden</b> in F₁, NOT permanently lost.</div><div class='step-line'><b>Reason (R):</b> True — heterozygous F₁ plants carry both T and t alleles, and tt plants (25%) reappear in F₂.</div><span class='ans-box'>(d) A is false, but R is true.</span>",
        teacherNote: "Key distinction: <b>hidden/masked in F₁</b> ≠ disappeared permanently!",
        practice: { q: "Which allele stays hidden in a Tt pea plant?", ans: "<b>t (dwarfness)</b>." },
        steps: [{ badge: "Check A", html: "Not permanently lost → <b>False</b>." }, { badge: "Check R", html: "F₁ is Tt; tt reappears in F₂ → <b>True → Option (d)</b>." }] },
      { id: "sc8_q05", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. Give two reasons why Mendel chose the garden pea plant (Pisum sativum) for his experiments.",
        ans: "<div class='step-line'>1. Easily visible <b>contrasting traits</b> (tall/dwarf, round/wrinkled, yellow/green).<br>2. <b>Short life cycle</b> (grows fast, many seeds per generation) &amp; naturally self-pollinating yet easy to cross-pollinate manually.</div><span class='ans-box'>Clear traits • Short life cycle • Easy pollination</span>",
        teacherNote: "Mention at least 2 distinct points for full 2/2!",
        practice: { q: "Give two contrasting traits of pea seeds.", ans: "Shape (<b>Round/Wrinkled</b>), Colour (<b>Yellow/Green</b>)." },
        steps: [{ badge: "Reasons", html: "Contrasting traits, short cycle, self/cross pollination." }] },
      { id: "sc8_q06", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q6. How do Mendel's experiments show that traits may be dominant or recessive?",
        ans: "<div class='step-line'>When Mendel crossed pure tall (TT) × pure dwarf (tt), <b>all F₁ plants were tall (Tt)</b> — dwarfness was hidden. Self-pollinating F₁ produced both tall and dwarf plants in <b>3 : 1</b> ratio in F₂. This proved tallness is <b>dominant</b> and dwarfness is <b>recessive</b>.</div><span class='ans-box'>Hidden in F₁, reappears in F₂ (3:1)</span>",
        teacherNote: "Always write TT, tt, Tt clearly!",
        practice: { q: "Why were no medium-height pea plants formed in F₁?", ans: "Because <b>T</b> is completely dominant over <b>t</b>." },
        steps: [{ badge: "F₁ & F₂", html: "TT×tt → all Tt; Tt×Tt → 3 tall : 1 dwarf." }] },
      { id: "sc8_q07", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q7. How do genes control characteristics (traits) like plant height?",
        ans: "<div class='step-line'>Each gene codes for a specific <b>protein/enzyme</b>. An efficient enzyme produces more plant growth hormone → plant grows <b>tall</b>; a less-efficient altered gene makes less hormone → plant stays <b>dwarf</b>.</div><span class='ans-box'>Gene → Enzyme → Growth hormone → Height</span>",
        teacherNote: "Exact NCERT link: DNA/Gene → Enzyme → Hormone → Trait!",
        practice: { q: "Which molecule is coded by a gene?", ans: "<b>Protein (enzyme)</b>." },
        steps: [{ badge: "Chain", html: "Gene → protein/enzyme → hormone → trait." }] },
      { id: "sc8_q08", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q8. Why is the progeny of sexually reproducing organisms always more varied than asexual organisms?",
        ans: "<div class='step-line'>Sexual reproduction combines DNA from <b>two different parents</b> and reshuffles genes during gamete formation, producing new combinations. Asexual reproduction copies one parent's DNA directly with only minor errors.</div><span class='ans-box'>2 parents mix genes vs 1 parent clone</span>",
        teacherNote: "Remember: Asexual variation = copying inaccuracies; Sexual variation = DNA mixing + meiosis!",
        practice: { q: "If a trait A exists in 10% and trait B in 60% of an asexually reproducing species, which likely arose earlier?", ans: "<b>Trait B (60%)</b> — more time to spread." },
        steps: [{ badge: "Compare", html: "2 parents combine alleles → greater variation." }] },
      { id: "sc8_q21", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q21. Distinguish between homozygous and heterozygous conditions with one example of each.",
        ans: "<div class='step-line'><b>Homozygous:</b> Both copies (alleles) of a gene for a trait are <b>identical</b>.<br><i>Example:</i> <b>TT</b> (pure tall) or <b>tt</b> (pure dwarf).</div><div class='step-line'><b>Heterozygous:</b> The two copies (alleles) of a gene for a trait are <b>different</b>.<br><i>Example:</i> <b>Tt</b> (hybrid tall).</div><span class='ans-box'>TT/tt (identical) vs Tt (different)</span>",
        teacherNote: "Prefix trick: <b>Homo</b> = same; <b>Hetero</b> = different!",
        practice: { q: "Is a pea plant with genotype yy homozygous or heterozygous?", ans: "<b>Homozygous recessive</b>." },
        steps: [{ badge: "Homo vs Hetero", html: "Same alleles (TT, tt) vs Different alleles (Tt)." }] },
      { id: "sc8_q22", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q22. What are free and attached earlobes in humans? State which variant is dominant.",
        ans: "<div class='step-line'>Human earlobes show two inherited variants: <b>free earlobes</b> (lowest part hangs free from the head) and <b>attached earlobes</b> (closely joined to the side of the head).</div><div class='step-line'><b>Free earlobe</b> is the <b>dominant</b> trait; <b>attached earlobe</b> is the <b>recessive</b> trait.</div><span class='ans-box'>Free = Dominant • Attached = Recessive</span>",
        teacherNote: "Directly from NCERT Fig. 8.2 — classic everyday example of inherited variants in a human population!",
        practice: { q: "If attached earlobe is recessive (e), what genotype produces it?", ans: "<b>ee</b> (homozygous recessive)." },
        steps: [{ badge: "Variants", html: "Free (hangs loose) vs Attached (joined to head)." }, { badge: "Dominance", html: "Free = dominant; Attached = recessive." }] },
      { id: "sc8_q23", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q23. A pure tall pea plant (TT) is crossed with a hybrid tall pea plant (Tt). Find the phenotypic and genotypic ratios of the progeny.",
        ans: "<div class='step-line'><b>Parents:</b> TT × Tt → <b>Gametes:</b> T × (T, t)</div><div class='step-line'><b>Progeny:</b> <b>TT, Tt</b> (equal proportions).</div><div class='step-line'><b>Phenotypic ratio:</b> <b>100% Tall</b> (no dwarf plants).<br><b>Genotypic ratio:</b> <b>1 TT : 1 Tt</b> (50% : 50%).</div><span class='ans-box'>100% Tall • 1 TT : 1 Tt</span>",
        teacherNote: "Easy check: TT can only donate <b>T</b>, so NO offspring can ever become <b>tt</b>!",
        practice: { q: "What fraction of progeny in TT × Tt are homozygous tall?", ans: "<b>1/2 (50%)</b>." },
        steps: [{ badge: "Cross", html: "T with T → TT; T with t → Tt." }, { badge: "Ratios", html: "All tall; 1 TT : 1 Tt." }] },
      { id: "sc8_q09", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q9. How do Mendel's experiments show that traits are inherited independently? (Dihybrid cross summary)",
        ans: "<div class='step-line'>Crossing Round-Yellow (<b>RRYY</b>) × Wrinkled-Green (<b>rryy</b>) gave all Round-Yellow (<b>RrYy</b>) in F₁.</div><div class='step-line'>Self-crossing F₁ gave <b>9 : 3 : 3 : 1</b> in F₂ — including two <b>new parental-mixed combinations</b> (Round-Green and Wrinkled-Yellow)! This proves seed shape and seed colour inherit independently.</div><span class='ans-box'>9 : 3 : 3 : 1 (new combos prove independence)</span>",
        teacherNote: "Key evidence: appearance of <b>Round-Green</b> & <b>Wrinkled-Yellow</b> combinations!",
        practice: { q: "In a dihybrid cross with 1600 F₂ plants, how many are wrinkled-green?", ans: "1/16 × 1600 = <b>100 plants</b>." },
        steps: [{ badge: "Cross", html: "RRYY × rryy → F₁ RrYy" }, { badge: "F₂ Ratio", html: "<b>9 : 3 : 3 : 1</b> (new combos formed)." }] },
      { id: "sc8_q10", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q10. A green-stemmed rose (GG) is crossed with a brown-stemmed rose (gg). Find: (i) F₁ colour, (ii) % brown stem in F₂, (iii) GG : Gg ratio in F₂.",
        ans: "<div class='step-line'><b>(i)</b> F₁ = all <b>Gg (Green)</b>.</div><div class='step-line'><b>(ii)</b> F₂ = GG, Gg, Gg, gg → brown (gg) = 1/4 = <b>25%</b>.</div><div class='step-line'><b>(iii)</b> GG : Gg = <b>1 : 2</b>.</div><span class='ans-box'>F₁: Green • Brown: 25% • GG:Gg = 1:2</span>",
        teacherNote: "Always read carefully whether the question asks <b>GG:Gg (1:2)</b> or <b>GG:Gg:gg (1:2:1)</b>!",
        practice: { q: "If F₂ has 200 plants, how many have genotype Gg?", ans: "2/4 × 200 = <b>100 plants</b>." },
        steps: [{ badge: "Punnett", html: "GG, Gg, Gg, gg" }, { badge: "Answers", html: "Green; 25% brown; 1:2." }] },
      { id: "sc8_q11", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q11. Explain why equal genetic contribution of male and female parents is ensured in the progeny.",
        ans: "<div class='step-line'>Every normal human cell has <b>23 pairs (46)</b> chromosomes. During gamete formation (meiosis), chromosome number is <b>halved</b> so sperm has 23 chromosomes and egg has 23 chromosomes. Fusion restores <b>46 chromosomes (23 pairs)</b> — half from father, half from mother.</div><span class='ans-box'>23 (sperm) + 23 (egg) = 46 chromosomes</span>",
        teacherNote: "Without halving (meiosis), chromosome number would double every generation!",
        practice: { q: "What is the number of chromosomes in a human zygote?", ans: "<b>46</b> (23 pairs)." },
        steps: [{ badge: "Halving", html: "Sperm (23) + Egg (23) = Zygote (46)." }] },
      { id: "sc8_q12", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q12. In some reptiles (like turtles and crocodiles), how is sex determined differently from humans?",
        ans: "<div class='step-line'>In humans, sex is genetically determined by <b>X and Y chromosomes</b>. In some reptiles (e.g. turtles, lizards), sex depends on the <b>environmental temperature</b> at which fertilised eggs are incubated! (In snails, individuals can even change sex during life.)</div><span class='ans-box'>Temperature-dependent (not chromosomes)</span>",
        teacherNote: "High exam-relevance NCERT contrast box!",
        practice: { q: "Can snails change sex during their lifetime?", ans: "<b>Yes</b> — sex is not genetically fixed in snails." },
        steps: [{ badge: "Contrast", html: "Humans: XX/XY genes; Turtles: egg temperature." }] },
      { id: "sc8_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. Differentiate between autosomes and sex chromosomes in humans. How many of each are found in a body cell vs a gamete?",
        ans: "<div class='step-line'><b>Autosomes:</b> Chromosomes controlling general body traits (non-sex characters).<br><b>Sex chromosomes:</b> The single pair determining biological sex (<b>XX</b> in females, <b>XY</b> in males).</div><div class='step-line'><b>Body (somatic) cell:</b> <b>22 pairs (44)</b> autosomes + <b>1 pair (2)</b> sex chromosomes = <b>46 total</b>.<br><b>Gamete (sperm/ovum):</b> <b>22</b> autosomes + <b>1</b> sex chromosome (X or Y) = <b>23 total</b>.</div><span class='ans-box'>Body: 44 + 2 = 46 • Gamete: 22 + 1 = 23</span>",
        teacherNote: "Notice: a gamete has <b>22 + X</b> or <b>22 + Y</b> — NOT 22 pairs!",
        practice: { q: "How many autosomes are present in a single human ovum?", ans: "<b>22 autosomes</b> (plus 1 X chromosome)." },
        steps: [{ badge: "Somatic Cell", html: "44 autosomes + 2 sex chromosomes (23 pairs)." }, { badge: "Gamete", html: "22 autosomes + 1 sex chromosome (23 total)." }] },
      { id: "sc8_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. State Mendel&apos;s three main conclusions from his pea plant inheritance experiments.",
        ans: "<div class='step-line'><b>1. Dominance:</b> When two pure contrasting parents are crossed (TT × tt), only the <b>dominant trait</b> appears in F₁ (Tt); the recessive trait stays masked.</div><div class='step-line'><b>2. Segregation:</b> Each individual has two alleles per trait that <b>separate independently</b> during gamete formation, so each gamete receives only one allele.</div><div class='step-line'><b>3. Independent assortment:</b> Different pairs of traits (e.g., seed shape &amp; seed colour) are <b>inherited independently</b> of one another (giving 9:3:3:1 in F₂).</div><span class='ans-box'>Dominance • Segregation • Independent Assortment</span>",
        teacherNote: "Write a clear one-line meaning for each principle to earn 3/3 cleanly!",
        practice: { q: "Which cross ratio proved independent assortment?", ans: "<b>9 : 3 : 3 : 1</b> (dihybrid F₂ ratio)." },
        steps: [{ badge: "3 Laws", html: "Dominance, Segregation, Independent assortment." }] },
      { id: "sc8_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. Pure round-yellow pea seeds (RRYY) are crossed with wrinkled-green pea seeds (rryy). Find: (i) Gametes of each parent, (ii) F₁ genotype &amp; phenotype, (iii) Four gametes produced by F₁ plants.",
        ans: "<div class='step-line'><b>(i) Parent gametes:</b> RRYY → <b>RY</b>; rryy → <b>ry</b>.</div><div class='step-line'><b>(ii) F₁ generation:</b> Genotype = <b>RrYy</b> • Phenotype = <b>All Round-Yellow</b> (R and Y are dominant).</div><div class='step-line'><b>(iii) Four F₁ gametes:</b> <b>RY, Ry, rY, ry</b> (equal 25% each).</div><span class='ans-box'>F₁: RrYy (Round-Yellow) • Gametes: RY, Ry, rY, ry</span>",
        teacherNote: "Easy foil method for F₁ gametes of RrYy: pair R with (Y, y) → <b>RY, Ry</b>; pair r with (Y, y) → <b>rY, ry</b>!",
        practice: { q: "How many distinct types of gametes does an RrYy plant produce?", ans: "<b>4 types</b> (RY, Ry, rY, ry)." },
        steps: [{ badge: "Parents → F₁", html: "RY × ry → RrYy (Round-Yellow)." }, { badge: "F₁ Gametes", html: "<b>RY, Ry, rY, ry</b>." }] },
      { id: "sc8_q13", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q13. A couple has 3 daughters and expects a 4th child. Draw the genetic cross for human sex determination and answer: (i) Probability of a boy, (ii) Probability of a girl, (iii) Why previous children do not affect the 4th child.",
        ans: "<div class='step-line'>Parents: Father (<b>XY</b>) × Mother (<b>XX</b>).<br>Gametes: Sperm (<b>X, Y</b>) × Ovum (<b>X, X</b>).<br>Combinations: <b>XX, XX, XY, XY</b> → 2 girls : 2 boys.</div><div class='step-line'><b>(i)</b> Boy (XY) = <b>50% (1/2)</b>. <b>(ii)</b> Girl (XX) = <b>50% (1/2)</b>. <b>(iii)</b> Every fertilisation is an independent random event — either an X-sperm or Y-sperm fertilises the egg.</div><span class='ans-box'>Boy: 50% • Girl: 50% (Independent)</span>",
        visualHtml: "<div class='diagram-box'><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 295' role='img' aria-label='Human sex determination cross Mother XX and Father XY'><rect x='2' y='2' width='636' height='291' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><rect x='108' y='18' width='164' height='46' rx='10' fill='#fce7f3' stroke='#db2777' stroke-width='2.2'/><text x='190' y='39' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#831843'>Mother (Female)</text><text x='190' y='55' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#be185d'>XX</text><text x='320' y='46' text-anchor='middle' font-family='system-ui,sans-serif' font-size='20' font-weight='800' fill='#0f172a'>×</text><rect x='368' y='18' width='164' height='46' rx='10' fill='#dbeafe' stroke='#2563eb' stroke-width='2.2'/><text x='450' y='39' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#1e3a8a'>Father (Male)</text><text x='450' y='55' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#1d4ed8'>XY</text><line x1='168' y1='64' x2='146' y2='96' stroke='#db2777' stroke-width='2'/><line x1='212' y1='64' x2='234' y2='96' stroke='#db2777' stroke-width='2'/><line x1='428' y1='64' x2='406' y2='96' stroke='#2563eb' stroke-width='2'/><line x1='472' y1='64' x2='494' y2='96' stroke='#2563eb' stroke-width='2'/><circle cx='144' cy='114' r='19' fill='#fdf2f8' stroke='#db2777' stroke-width='2'/><text x='144' y='119' text-anchor='middle' font-family='system-ui,sans-serif' font-size='14' font-weight='800' fill='#9d174d'>X</text><circle cx='236' cy='114' r='19' fill='#fdf2f8' stroke='#db2777' stroke-width='2'/><text x='236' y='119' text-anchor='middle' font-family='system-ui,sans-serif' font-size='14' font-weight='800' fill='#9d174d'>X</text><circle cx='404' cy='114' r='19' fill='#eff6ff' stroke='#2563eb' stroke-width='2'/><text x='404' y='119' text-anchor='middle' font-family='system-ui,sans-serif' font-size='14' font-weight='800' fill='#1d4ed8'>X</text><circle cx='496' cy='114' r='19' fill='#eff6ff' stroke='#2563eb' stroke-width='2'/><text x='496' y='119' text-anchor='middle' font-family='system-ui,sans-serif' font-size='14' font-weight='800' fill='#1d4ed8'>Y</text><text x='64' y='118' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#334155'>Gametes</text><text x='190' y='146' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#9d174d'>All Ova carry X</text><text x='450' y='146' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#1d4ed8'>50% X • 50% Y Sperms</text><line x1='144' y1='133' x2='106' y2='190' stroke='#db2777' stroke-width='2' opacity='0.85'/><line x1='404' y1='133' x2='116' y2='190' stroke='#db2777' stroke-width='1.8' opacity='0.75'/><line x1='236' y1='133' x2='244' y2='190' stroke='#db2777' stroke-width='2' opacity='0.85'/><line x1='404' y1='133' x2='254' y2='190' stroke='#db2777' stroke-width='1.8' opacity='0.75'/><line x1='144' y1='133' x2='384' y2='190' stroke='#2563eb' stroke-width='1.8' opacity='0.75'/><line x1='496' y1='133' x2='394' y2='190' stroke='#2563eb' stroke-width='2' opacity='0.85'/><line x1='236' y1='133' x2='524' y2='190' stroke='#2563eb' stroke-width='1.8' opacity='0.75'/><line x1='496' y1='133' x2='534' y2='190' stroke='#2563eb' stroke-width='2' opacity='0.85'/><rect x='54' y='190' width='112' height='48' rx='10' fill='#fce7f3' stroke='#db2777' stroke-width='2'/><text x='110' y='211' text-anchor='middle' font-family='system-ui,sans-serif' font-size='15' font-weight='800' fill='#831843'>XX</text><text x='110' y='228' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#be185d'>Girl (25%)</text><rect x='194' y='190' width='112' height='48' rx='10' fill='#fce7f3' stroke='#db2777' stroke-width='2'/><text x='250' y='211' text-anchor='middle' font-family='system-ui,sans-serif' font-size='15' font-weight='800' fill='#831843'>XX</text><text x='250' y='228' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#be185d'>Girl (25%)</text><rect x='334' y='190' width='112' height='48' rx='10' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='390' y='211' text-anchor='middle' font-family='system-ui,sans-serif' font-size='15' font-weight='800' fill='#1e3a8a'>XY</text><text x='390' y='228' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#1d4ed8'>Boy (25%)</text><rect x='474' y='190' width='112' height='48' rx='10' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='530' y='211' text-anchor='middle' font-family='system-ui,sans-serif' font-size='15' font-weight='800' fill='#1e3a8a'>XY</text><text x='530' y='228' text-anchor='middle' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#1d4ed8'>Boy (25%)</text><rect x='54' y='252' width='532' height='28' rx='8' fill='#ecfdf5' stroke='#059669' stroke-width='1.5'/><text x='320' y='270' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#065f46'>Each pregnancy: 50% Girl (XX)  •  50% Boy (XY) — Father&apos;s sperm determines sex</text></svg><div class='diagram-cap'>Fig. 8.1 — Human Sex Determination Flow Cross (Mother XX × Father XY)</div></div>",
        teacherNote: "Blaming mothers for child's gender is scientifically false — only father produces Y-sperms!",
        practice: { q: "Which sex chromosome is shorter in humans?", ans: "<b>Y chromosome</b> (mismatched pair in males)." },
        steps: [
          {
            badge: "Parent genotypes & gametes",
            html: "<div class='bb-factor-box'><div>• <b>Mother (Female):</b> <b>XX</b> → All ova carry only <b>X</b>.<br>• <b>Father (Male):</b> <b>XY</b> → Half sperms carry <b>X</b>, half carry <b>Y</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Gametes: (X, X) × (X, Y)</span></div></div>",
            note: "Students, notice that a mother always passes an X chromosome. Only the father can donate either X or Y!",
            speech: "Students, let us understand human sex determination step by step. A mother has XX chromosomes, so every egg carries an X chromosome. A father has XY chromosomes, so half of his sperms carry X and half carry Y."
          },
          {
            badge: "Four possible zygote combinations",
            html: "<div class='bb-factor-box'><div>1. Ovum <b>X</b> + Sperm <b>X</b> → <b>XX (Girl)</b><br>2. Ovum <b>X</b> + Sperm <b>X</b> → <b>XX (Girl)</b><br>3. Ovum <b>X</b> + Sperm <b>Y</b> → <b>XY (Boy)</b><br>4. Ovum <b>X</b> + Sperm <b>Y</b> → <b>XY (Boy)</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Ratio = 2 Girls (XX) : 2 Boys (XY) = 1 : 1</span></div></div>",
            note: "Out of four equally likely combinations, two are XX (girls) and two are XY (boys).",
            speech: "When gametes fuse, there are four equally likely outcomes: XX, XX, XY, and XY. Two outcomes produce a girl and two produce a boy, giving a one-to-one ratio."
          },
          {
            badge: "Probabilities (i) & (ii)",
            html: "<div class='bb-factor-box'><div>• <b>Answer (i) Probability of a boy (XY):</b> 2/4 = <b>1/2 (50%)</b><br>• <b>Answer (ii) Probability of a girl (XX):</b> 2/4 = <b>1/2 (50%)</b></div></div>",
            note: "Always write both the fraction (1/2) and percentage (50%) cleanly!",
            speech: "Therefore, answer one: the probability of having a boy is one half, or fifty percent. Answer two: the probability of having a girl is also one half, or fifty percent."
          },
          {
            badge: "Why previous children don't matter",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Answer (iii):</b> Every fertilisation is an <b>independent random event</b> (just like tossing a fair coin). Having 3 daughters earlier does NOT alter whether an X-sperm or Y-sperm fertilises the 4th egg.</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Scientifically, the <b>father&apos;s sperm</b> determines the sex of the child — blaming the mother is completely false and baseless!</div>",
            note: "A coin has no memory — neither does fertilisation! Every single pregnancy resets to 50% boy and 50% girl.",
            speech: "Finally, answer three: having three daughters before does not affect the fourth child because every fertilisation is an independent random event, just like flipping a coin. Scientifically, only the father's sperm determines whether the child is a boy or a girl."
          }
        ] },
      { id: "sc8_q14", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q14. A man with blood group A marries a woman with blood group O and their daughter has blood group O. Is this information enough to tell which trait (A or O) is dominant?",
        ans: "<div class='step-line'><b>No.</b> Two possibilities exist:<br>1. If <b>A is dominant</b> (father Iᴬi, mother ii) → daughter can get <b>i + i = ii (O)</b>.<br>2. If <b>O is dominant</b> (mother IᴼIᴬ or IᴼIᴼ, father IᴬIᴬ) → daughter could also inherit O.</div><div class='step-line'>So one family alone cannot confirm dominance without knowing both parents' exact genotypes!</div><span class='ans-box'>No — insufficient information</span>",
        teacherNote: "Classic NCERT textbook reasoning question (remember: in reality, A is dominant over O, though this single case alone doesn't prove it!).",
        practice: { q: "In real human blood groups, which alleles are dominant over O?", ans: "Both <b>Iᴬ and Iᴮ</b> are dominant over i (O)." },
        steps: [
          {
            badge: "Understand what is given",
            html: "<div class='bb-factor-box'><div>• Father&apos;s blood group: <b>A</b><br>• Mother&apos;s blood group: <b>O</b><br>• Daughter&apos;s blood group: <b>O</b></div><div style='margin-top:8px;'><b>Question:</b> Does this single family <i>prove</i> whether A or O is dominant?</div></div>",
            note: "Students, read the exact logic carefully — this is NOT asking which allele is dominant in real biology, it is asking whether this given clue alone is enough to prove it!",
            speech: "Students, read this famous NCERT reasoning question carefully. A father with blood group A and a mother with blood group O have a daughter with blood group O. We must test whether this single clue alone proves which trait is dominant."
          },
          {
            badge: "Case 1: Assume A is dominant over O",
            html: "<div class='bb-factor-box'><div>If <b>A is dominant</b> and O is recessive (<b>i</b>):<br>• Father can be heterozygous (<b>A O</b>) and Mother is homozygous (<b>O O</b>).<br>• Daughter inherits <b>O</b> from Father + <b>O</b> from Mother → <b>O O (Blood group O)</b> ✓ Possible!</div></div>",
            note: "So if A is dominant, having a daughter with blood group O is completely possible!",
            speech: "Let us test case one: assume A is dominant over O. Then the father can carry one A and one O allele, while the mother carries two O alleles. The daughter can inherit O from each parent and have blood group O. So case one works."
          },
          {
            badge: "Case 2: Assume O is dominant over A",
            html: "<div class='bb-factor-box'><div>If <b>O is dominant</b> and A is recessive:<br>• Father is homozygous (<b>A A</b>) and Mother carries at least one <b>O</b> (<b>O O</b> or <b>O A</b>).<br>• Daughter inherits <b>O</b> from Mother + <b>A</b> from Father → expresses <b>O</b> ✓ Also possible!</div></div>",
            note: "Surprise! Even if O were dominant, a daughter with blood group O is STILL possible!",
            speech: "Now test case two: assume O is dominant over A. Then the mother passes a dominant O allele and the father passes a recessive A allele. The daughter would still express blood group O. So case two also works."
          },
          {
            badge: "Final logical verdict & exam tip",
            html: "<div class='bb-factor-box'><div style='text-align:center;'><span class='bb-ans-pill'>Final Answer: NO — Information is NOT sufficient</span></div><div style='margin-top:8px;'>Both dominance hypotheses can produce a daughter with blood group O, so this single family cannot confirm which trait is dominant without knowing both parents&apos; genotypes (or checking more generations/children).</div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> In <i>real human genetics</i>, allele <b>A (Iᴬ)</b> and <b>B (Iᴮ)</b> are dominant over <b>O (i)</b> — write this bonus line clearly!</div>",
            note: "Stating both cases clearly plus the verdict NO gets full 4 out of 4 marks.",
            speech: "Therefore, the final answer is no, the information is insufficient. Both assumptions can produce a daughter with blood group O. As a bonus note for real biology, blood group A is indeed dominant over blood group O, though this single family alone cannot prove it."
          }
        ] },
      { id: "sc8_q27", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q27. A student crosses two pea plants with violet flowers (Ww × Ww), where violet (W) is dominant over white (w), and obtains 400 plants in the next generation. (i) List all four genotype combinations. (ii) Find the expected number of violet and white flowered plants. (iii) How many violet plants are homozygous (WW)? (iv) What percentage of all 400 plants are heterozygous (Ww)?",
        ans: "<div class='step-line'><b>(i)</b> Gametes (W, w) × (W, w) → <b>WW, Ww, Ww, ww</b>.</div><div class='step-line'><b>(ii)</b> Ratio = 3 Violet : 1 White → Violet = (3/4) × 400 = <b>300</b>; White = (1/4) × 400 = <b>100</b>.</div><div class='step-line'><b>(iii)</b> Homozygous violet (WW) = (1/4) × 400 = <b>100 plants</b>.</div><div class='step-line'><b>(iv)</b> Heterozygous (Ww) = (2/4) × 100% = <b>50%</b> (200 plants).</div><span class='ans-box'>300 Violet • 100 White • 100 WW • 50% Ww</span>",
        teacherNote: "Quick check: 100 (WW) + 200 (Ww) + 100 (ww) = <b>400 plants</b> ✓!",
        practice: { q: "If 1200 plants were obtained from Ww × Ww, how many would have white flowers?", ans: "(1/4) × 1200 = <b>300 white plants</b>." },
        steps: [
          {
            badge: "Set up gametes & 2×2 cross",
            html: "<div class='bb-factor-box'><div><b>Cross:</b> Ww × Ww → Gametes: (W, w) × (W, w)</div><table class='bb-table' style='margin-top:8px;'><thead><tr><th></th><th>W</th><th>w</th></tr></thead><tbody><tr><td><b>W</b></td><td><b>WW</b> (Violet)</td><td><b>Ww</b> (Violet)</td></tr><tr><td><b>w</b></td><td><b>Ww</b> (Violet)</td><td><b>ww</b> (White)</td></tr></tbody></table></div><div class='bb-sub-ans'><b>Answer (i):</b> WW, Ww, Ww, ww</div>",
            note: "Students, write the 2×2 Punnett square first — every answer flows cleanly from those 4 boxes!",
            speech: "Students, let us solve this four-mark flower colour numerical. Crossing Ww with Ww gives four genotype boxes: WW, Ww, Ww, and ww. Answer one is WW, Ww, Ww, and ww."
          },
          {
            badge: "Find violet & white plant counts",
            html: "<div class='bb-factor-box'><div>Total plants = <b>400</b> (Phenotypic ratio = <b>3 Violet : 1 White</b>)</div><div style='margin-top:8px;'>• Violet (WW + Ww) = (3/4) × 400 = <b>300 plants</b><br>• White (ww) = (1/4) × 400 = <b>100 plants</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (ii): 300 Violet &amp; 100 White</span></div></div>",
            note: "Quick sanity check: 300 + 100 = 400!",
            speech: "Second, out of 400 plants, three-fourths are violet, which equals 300 plants, and one-fourth are white, which equals 100 plants."
          },
          {
            badge: "Homozygous violet (WW) count",
            html: "<div class='bb-factor-box'><div>Only <b>1 out of 4</b> boxes is pure (homozygous) violet <b>WW</b>:</div><div style='margin-top:8px;'>WW = (1/4) × 400 = <b>100 plants</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (iii): 100 pure violet (WW) plants</span></div></div>",
            note: "Be careful! Out of 300 violet plants, only 100 are WW — the other 200 are Ww!",
            speech: "Third, how many violet plants are homozygous? Only one of the four boxes is WW, so one-fourth of 400 gives 100 homozygous violet plants."
          },
          {
            badge: "Heterozygous percentage & check",
            html: "<div class='bb-factor-box'><div><b>Heterozygous (Ww):</b> 2 out of 4 boxes = <b>200 plants</b></div><div style='margin-top:6px;'>Percentage = (2/4) × 100% = <b>50%</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (iv): 50% (200 plants)</span></div></div><div class='bb-tip-box'><b>✓ Final Total Check:</b> 100 (WW) + 200 (Ww) + 100 (ww) = <b>400 plants</b>!</div>",
            note: "Always verify that your three genotype counts add back up to the total given in the question!",
            speech: "Fourth, heterozygous Ww occupies two out of four boxes, which is 50 percent, or 200 plants. Double check: 100 plus 200 plus 100 equals 400 plants."
          }
        ] },
      { id: "sc8_q28", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q28. In a class survey of 60 students, 45 students have free earlobes (dominant trait, E) and 15 students have attached earlobes (recessive trait, e). Answer: (i) Write the ratio of free to attached earlobes. (ii) What possible genotypes can a student with free earlobes have? (iii) What is the only possible genotype for attached earlobes? (iv) If two heterozygous parents (Ee × Ee) have children, what fraction would have attached earlobes?",
        ans: "<div class='step-line'><b>(i)</b> 45 : 15 = <b>3 : 1</b> (75% free : 25% attached).</div><div class='step-line'><b>(ii)</b> Free earlobes (dominant) can be <b>EE</b> (homozygous) or <b>Ee</b> (heterozygous).</div><div class='step-line'><b>(iii)</b> Attached earlobes (recessive) can only be <b>ee</b>.</div><div class='step-line'><b>(iv)</b> Ee × Ee → EE, Ee, Ee, ee → attached (ee) = <b>1/4 (25%)</b>.</div><span class='ans-box'>Ratio 3:1 • EE/Ee • ee • 1/4 (25%)</span>",
        teacherNote: "A recessive trait is ALWAYS genetically pure (homozygous) — you can read its exact genotype straight from its phenotype!",
        practice: { q: "If a parent has attached earlobes (ee) and the other is heterozygous (Ee), what % of children could have attached earlobes?", ans: "<b>50%</b> (1 Ee : 1 ee)." },
        steps: [
          {
            badge: "Compute the observed ratio",
            html: "<div class='bb-factor-box'><div>Free earlobes = <b>45</b> • Attached earlobes = <b>15</b></div><div style='margin-top:6px;'>Ratio = 45 : 15 (divide both by 15) = <b>3 : 1</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (i): 3 : 1 (75% : 25%)</span></div></div>",
            note: "Students, always simplify ratios to lowest terms — writing 3:1 is essential!",
            speech: "Students, let us solve this earlobe survey case study. Dividing 45 and 15 by 15 simplifies the ratio to 3 to 1. Answer one: 3 free to 1 attached."
          },
          {
            badge: "Possible genotypes for free earlobes",
            html: "<div class='bb-factor-box'><div>Since free earlobe (<b>E</b>) is <b>dominant</b>, even a single copy expresses it:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (ii): EE or Ee</span></div></div>",
            note: "Dominant phenotype always hides whether the second allele is dominant or recessive!",
            speech: "Second, because free earlobe is dominant, a student with free earlobes can have either genotype E E or genotype E e."
          },
          {
            badge: "Only genotype for attached earlobes",
            html: "<div class='bb-factor-box'><div>Since attached earlobe (<b>e</b>) is <b>recessive</b>, it appears only when <b>both alleles are recessive</b>:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (iii): ee (homozygous recessive)</span></div></div>",
            note: "Remember: any recessive phenotype is 100% guaranteed to be homozygous!",
            speech: "Third, attached earlobe is recessive, so it is expressed only when both alleles are recessive. Answer three: genotype e e only."
          },
          {
            badge: "Cross Ee × Ee & exam tip",
            html: "<div class='bb-factor-box'><div><b>Cross:</b> Ee × Ee → <b>EE, Ee, Ee, ee</b></div><div style='margin-top:6px;'>Attached earlobes (<b>ee</b>) = <b>1 out of 4</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Answer (iv): 1/4 (25%)</span></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Dominant phenotype = <b>2 possible genotypes</b> (EE or Ee). Recessive phenotype = <b>only 1 genotype</b> (ee).</div>",
            note: "Keep this golden rule in mind for every Mendelian genetics case study!",
            speech: "Fourth, crossing two heterozygous parents E e and E e produces E E, E e, E e, and e e. Therefore, one-fourth or 25 percent of the children would have attached earlobes."
          }
        ] },
      { id: "sc8_q15", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q15. Explain Mendel's Monohybrid Cross (TT × tt) showing Parents, Gametes, F₁, F₂ Punnett square, Phenotypic ratio, and Genotypic ratio.",
        ans: "<div class='step-line'><b>P:</b> Pure Tall (TT) × Pure Dwarf (tt) → Gametes: T × t</div><div class='step-line'><b>F₁:</b> All <b>Tt (Tall)</b> — Law of Dominance.</div><div class='step-line'><b>F₁ selfing (Tt × Tt):</b> Gametes (T, t) × (T, t) → F₂: <b>TT, Tt, Tt, tt</b>.</div><div class='step-line'><b>Phenotypic ratio:</b> <b>3 Tall : 1 Dwarf</b><br><b>Genotypic ratio:</b> <b>1 TT : 2 Tt : 1 tt</b></div><span class='ans-box'>Pheno 3:1 • Geno 1:2:1</span>",
        visualHtml: "<div class='diagram-box'><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 285' role='img' aria-label='Monohybrid Punnett Square Tt cross Tt'><rect x='2' y='2' width='636' height='281' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><rect x='130' y='14' width='380' height='32' rx='8' fill='#e0e7ff' stroke='#4338ca' stroke-width='1.5'/><text x='320' y='34' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#1e1b4b'>F₁ Self-Pollination: Tt (Tall) × Tt (Tall)</text><text x='236' y='68' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#334155'>Male Gametes (Pollen)</text><text x='176' y='88' text-anchor='middle' font-family='system-ui,sans-serif' font-size='15' font-weight='800' fill='#1d4ed8'>T</text><text x='296' y='88' text-anchor='middle' font-family='system-ui,sans-serif' font-size='15' font-weight='800' fill='#b45309'>t</text><text x='48' y='170' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#334155' transform='rotate(-90 48 170)'>Female Gametes (Ova)</text><text x='92' y='141' text-anchor='middle' font-family='system-ui,sans-serif' font-size='15' font-weight='800' fill='#1d4ed8'>T</text><text x='92' y='221' text-anchor='middle' font-family='system-ui,sans-serif' font-size='15' font-weight='800' fill='#b45309'>t</text><rect x='116' y='96' width='120' height='80' fill='#dcfce7' stroke='#0f172a' stroke-width='2'/><rect x='236' y='96' width='120' height='80' fill='#e0f2fe' stroke='#0f172a' stroke-width='2'/><rect x='116' y='176' width='120' height='80' fill='#e0f2fe' stroke='#0f172a' stroke-width='2'/><rect x='236' y='176' width='120' height='80' fill='#fef3c7' stroke='#0f172a' stroke-width='2'/><text x='176' y='133' text-anchor='middle' font-family='system-ui,sans-serif' font-size='22' font-weight='800' fill='#14532d'>TT</text><text x='176' y='156' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='700' fill='#166534'>Pure Tall</text><text x='296' y='133' text-anchor='middle' font-family='system-ui,sans-serif' font-size='22' font-weight='800' fill='#0c4a6e'>Tt</text><text x='296' y='156' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='700' fill='#0369a1'>Hybrid Tall</text><text x='176' y='213' text-anchor='middle' font-family='system-ui,sans-serif' font-size='22' font-weight='800' fill='#0c4a6e'>Tt</text><text x='176' y='236' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='700' fill='#0369a1'>Hybrid Tall</text><text x='296' y='213' text-anchor='middle' font-family='system-ui,sans-serif' font-size='22' font-weight='800' fill='#78350f'>tt</text><text x='296' y='236' text-anchor='middle' font-family='system-ui,sans-serif' font-size='11.5' font-weight='700' fill='#92400e'>Dwarf</text><rect x='386' y='96' width='228' height='160' rx='10' fill='#ffffff' stroke='#0f172a' stroke-width='1.8'/><text x='500' y='121' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a'>F₂ Generation Ratios</text><line x1='404' y1='130' x2='596' y2='130' stroke='#cbd5e1' stroke-width='1.2'/><text x='404' y='152' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#14532d'>Phenotypic Ratio:</text><text x='404' y='171' font-family='system-ui,sans-serif' font-size='14' font-weight='800' fill='#0f172a'>3 Tall : 1 Dwarf</text><text x='404' y='186' font-family='system-ui,sans-serif' font-size='10.5' fill='#475569'>(75% Tall • 25% Dwarf)</text><line x1='404' y1='198' x2='596' y2='198' stroke='#cbd5e1' stroke-width='1.2'/><text x='404' y='218' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0369a1'>Genotypic Ratio:</text><text x='404' y='237' font-family='system-ui,sans-serif' font-size='14' font-weight='800' fill='#0f172a'>1 TT : 2 Tt : 1 tt</text><text x='404' y='250' font-family='system-ui,sans-serif' font-size='10.5' fill='#475569'>(25% : 50% : 25%)</text></svg><div class='diagram-cap'>Fig. 8.2 — Mendel&apos;s Monohybrid Cross Punnett Square (F₁ Selfing: Tt × Tt)</div></div>",
        teacherNote: "Always draw the 2×2 Punnett square in exams for clean 5/5 presentation!",
        practice: { q: "How many tall plants in F₂ are pure (homozygous) tall?", ans: "<b>1/4 (25%)</b> — genotype TT." },
        steps: [
          {
            badge: "Parental generation (P) & gametes",
            html: "<div class='bb-factor-box'><div><b>Parents (P):</b> Pure Tall pea plant (<b>TT</b>) × Pure Dwarf pea plant (<b>tt</b>)</div><div style='margin-top:6px;'><b>Gametes formed:</b> <b>T</b> (from TT) and <b>t</b> (from tt)</div></div>",
            note: "Students, a monohybrid cross studies just one single contrasting trait — here, stem height (Tall versus Dwarf).",
            speech: "Students, let us master Mendel's monohybrid cross step by step. In the parental generation, Mendel crossed a pure tall pea plant, T T, with a pure dwarf pea plant, t t. The gametes formed are capital T and small t."
          },
          {
            badge: "F₁ generation (Law of Dominance)",
            html: "<div class='bb-factor-box'><div>Fusion of gametes <b>T × t</b> gives all <b>Tt</b> plants.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>F₁ = 100% Tall (Tt)</span></div><div style='margin-top:6px;'>Only the dominant trait (<b>Tallness, T</b>) expresses; dwarfness (<b>t</b>) stays hidden.</div></div>",
            note: "Notice: NO medium-height plants appear — tallness is completely dominant over dwarfness!",
            speech: "In the F one generation, all offspring have the genotype T t and look tall. No medium plants appear because tallness is dominant over dwarfness."
          },
          {
            badge: "F₁ self-pollination & Punnett square",
            html: "<div class='bb-factor-box'><div><b>Self-cross:</b> Tt × Tt → Gametes: (T, t) × (T, t)</div><table class='bb-table' style='margin-top:8px;'><thead><tr><th></th><th>T</th><th>t</th></tr></thead><tbody><tr><td><b>T</b></td><td><b>TT</b> (Pure Tall)</td><td><b>Tt</b> (Hybrid Tall)</td></tr><tr><td><b>t</b></td><td><b>Tt</b> (Hybrid Tall)</td><td><b>tt</b> (Dwarf)</td></tr></tbody></table></div>",
            note: "When F₁ plants are self-pollinated, the hidden dwarf trait suddenly reappears in F₂!",
            speech: "Next, Mendel self-pollinated F one plants, crossing T t with T t. Each parent produces both T and t gametes. Filling the two-by-two Punnett square gives T T, T t, T t, and t t."
          },
          {
            badge: "Phenotypic & genotypic ratios",
            html: "<div class='bb-factor-box'><div>• <b>Phenotypic Ratio (visible trait):</b><br><span class='bb-ans-pill'>3 Tall : 1 Dwarf (75% : 25%)</span></div><div style='margin-top:10px;'>• <b>Genotypic Ratio (allele makeup):</b><br><span class='bb-ans-pill'>1 TT : 2 Tt : 1 tt (25% : 50% : 25%)</span></div></div>",
            note: "Never swap these two ratios! 3:1 is visible (Phenotype); 1:2:1 is genetic (Genotype).",
            speech: "From the Punnett square, read both ratios carefully. The phenotypic ratio is 3 tall to 1 dwarf, or 75 percent to 25 percent. The genotypic ratio is 1 T T to 2 T t to 1 t t."
          },
          {
            badge: "CBSE quick tip",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Remember <b>P → G → F₁ → Selfing → F₂ Punnett Square → Phenotypic &amp; Genotypic Ratios</b>. Showing all 6 headings guarantees 5/5 marks!</div>",
            note: "Present all six clean steps neatly in your board exam paper.",
            speech: "For full five marks in the board exam, write clear headings for parents, gametes, F one generation, selfing, the F two Punnett square, and both phenotypic and genotypic ratios."
          }
        ] },
      { id: "sc8_q16", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q16. In a dihybrid cross (RRYY × rryy), out of 800 F₂ pea plants, calculate the expected number of: (i) Round-Yellow, (ii) Round-Green, (iii) Wrinkled-Yellow, (iv) Wrinkled-Green. State the ratio.",
        ans: "<div class='step-line'>Ratio = <b>9 : 3 : 3 : 1</b> (Total parts = 9 + 3 + 3 + 1 = <b>16</b>).</div><div class='step-line'>One part = 800 ÷ 16 = <b>50 plants</b>.</div><div class='step-line'><b>(i)</b> Round-Yellow = 9 × 50 = <b>450</b><br><b>(ii)</b> Round-Green = 3 × 50 = <b>150</b><br><b>(iii)</b> Wrinkled-Yellow = 3 × 50 = <b>150</b><br><b>(iv)</b> Wrinkled-Green = 1 × 50 = <b>50</b></div><span class='ans-box'>450 • 150 • 150 • 50</span>",
        teacherNote: "Quick check: 450 + 150 + 150 + 50 = 800 ✓!",
        practice: { q: "Find Round-Green count out of 320 F₂ plants.", ans: "(3/16) × 320 = <b>60 plants</b>." },
        steps: [
          {
            badge: "State the dihybrid F₂ ratio",
            html: "<div class='bb-factor-box'><div>In Mendel&apos;s dihybrid cross (RRYY × rryy → F₁ RrYy → selfed):</div><div style='margin-top:8px;'><span class='bb-ans-pill'>9 : 3 : 3 : 1</span></div><div style='margin-top:6px;'>Total ratio parts = 9 + 3 + 3 + 1 = <b>16</b></div></div>",
            note: "Students, every dihybrid numerical starts with dividing by 16 (the total parts in 9:3:3:1)!",
            speech: "Students, let us solve this dihybrid cross numerical cleanly. The F two phenotypic ratio of a dihybrid cross is 9 to 3 to 3 to 1. Adding all parts gives 9 plus 3 plus 3 plus 1 equals 16 total parts."
          },
          {
            badge: "Find the value of 1 part",
            html: "<div class='bb-factor-box'><div>Given total F₂ plants = <b>800</b></div><div style='margin-top:8px;'>1 part = 800 ÷ 16 = <span class='bb-ans-pill'>50 plants</span></div></div>",
            note: "Dividing 800 by 16 gives 50 — super clean number!",
            speech: "Next, divide the total number of 800 plants by 16. That gives 50 plants for each single ratio part."
          },
          {
            badge: "Calculate Round-Yellow & Round-Green",
            html: "<div class='bb-factor-box'><div><b>(i) Round-Yellow (9 parts):</b><br>9 × 50 = <span class='bb-ans-pill'>450 plants</span></div><div style='margin-top:10px;'><b>(ii) Round-Green (3 parts):</b><br>3 × 50 = <span class='bb-ans-pill'>150 plants</span></div></div>",
            note: "Remember Round-Green is a NEW non-parental combination!",
            speech: "Now multiply. Answer one: round-yellow has 9 parts, so 9 times 50 equals 450 plants. Answer two: round-green has 3 parts, so 3 times 50 equals 150 plants."
          },
          {
            badge: "Calculate Wrinkled-Yellow & Wrinkled-Green",
            html: "<div class='bb-factor-box'><div><b>(iii) Wrinkled-Yellow (3 parts):</b><br>3 × 50 = <span class='bb-ans-pill'>150 plants</span></div><div style='margin-top:10px;'><b>(iv) Wrinkled-Green (1 part):</b><br>1 × 50 = <span class='bb-ans-pill'>50 plants</span></div></div>",
            note: "Wrinkled-Green is the double recessive trait (rryy) — always the smallest group (1/16)!",
            speech: "Answer three: wrinkled-yellow has 3 parts, so 3 times 50 equals 150 plants. Answer four: wrinkled-green has 1 part, so 1 times 50 equals 50 plants."
          },
          {
            badge: "Final verification table",
            html: "<table class='bb-table'><thead><tr><th>Phenotype</th><th>Fraction</th><th>Count (of 800)</th></tr></thead><tbody><tr><td>Round-Yellow</td><td>9/16</td><td><b>450</b></td></tr><tr><td>Round-Green (new)</td><td>3/16</td><td><b>150</b></td></tr><tr><td>Wrinkled-Yellow (new)</td><td>3/16</td><td><b>150</b></td></tr><tr><td>Wrinkled-Green</td><td>1/16</td><td><b>50</b></td></tr><tr><td><b>Total Check</b></td><td><b>16/16</b></td><td><b>800 ✓</b></td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Always add all four answers (450 + 150 + 150 + 50 = 800 ✓) before moving on!</div>",
            note: "One quick addition check prevents any silly arithmetic slip!",
            speech: "Always verify your answer by adding all four numbers: 450 plus 150 plus 150 plus 50 equals 800. Exact match, full five marks."
          }
        ] },
      { id: "sc8_q29", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q29. Explain Mendel&apos;s Dihybrid Cross (RRYY × rryy) with gametes, F₁ generation, complete 4×4 F₂ Punnett square, phenotype ratio, and explain how it proves independent inheritance.",
        ans: "<div class='step-line'><b>P:</b> Round-Yellow (RRYY) × Wrinkled-Green (rryy) → Gametes: RY × ry</div><div class='step-line'><b>F₁:</b> All <b>RrYy (Round-Yellow)</b>.</div><div class='step-line'><b>F₁ selfing (RrYy × RrYy):</b> Gametes = <b>RY, Ry, rY, ry</b> → 16 F₂ boxes giving <b>9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green</b>.</div><div class='step-line'><b>Proof of independent inheritance:</b> Two <b>new non-parental combinations</b> (Round-Green and Wrinkled-Yellow) appear in F₂, proving seed shape and seed colour inherit independently.</div><span class='ans-box'>9 : 3 : 3 : 1 (New combos = independence)</span>",
        teacherNote: "Underline the two NEW combinations: <b>Round-Green</b> and <b>Wrinkled-Yellow</b>!",
        practice: { q: "In the 16-box dihybrid Punnett square, how many plants are rryy?", ans: "<b>1 out of 16</b> (Wrinkled-Green)." },
        steps: [
          {
            badge: "Parents, gametes & F₁ generation",
            html: "<div class='bb-factor-box'><div><b>Parents (P):</b> Round-Yellow (<b>RRYY</b>) × Wrinkled-Green (<b>rryy</b>)<br><b>Gametes:</b> <b>RY</b> × <b>ry</b><br><b>F₁ Generation:</b> All <b>RrYy</b> (Round-Yellow)</div></div>",
            note: "Students, a dihybrid cross tracks TWO independent contrasting traits simultaneously — seed shape (R/r) and seed colour (Y/y).",
            speech: "Students, in a dihybrid cross we study two traits together: seed shape and seed colour. Crossing pure round-yellow R R Y Y with wrinkled-green r r y y gives gametes R Y and r y, producing all round-yellow R r Y y plants in F one."
          },
          {
            badge: "Four gametes from F₁ selfing",
            html: "<div class='bb-factor-box'><div>Self-pollinating <b>RrYy × RrYy</b> produces <b>4 distinct gametes</b> from each parent:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>RY • Ry • rY • ry</span></div></div>",
            note: "Pair R with Y and y, then r with Y and y — zero missed gametes!",
            speech: "During F one selfing, each R r Y y plant produces four types of gametes in equal proportions: capital R capital Y, capital R small y, small r capital Y, and small r small y."
          },
          {
            badge: "Complete 4×4 F₂ Punnett square",
            html: "<table class='bb-table' style='font-size:11.5px;'><thead><tr><th></th><th>RY</th><th>Ry</th><th>rY</th><th>ry</th></tr></thead><tbody><tr><td><b>RY</b></td><td>RRYY</td><td>RRYy</td><td>RrYY</td><td>RrYy</td></tr><tr><td><b>Ry</b></td><td>RRYy</td><td>RRyy</td><td>RrYy</td><td>Rryy</td></tr><tr><td><b>rY</b></td><td>RrYY</td><td>RrYy</td><td>rrYY</td><td>rrYy</td></tr><tr><td><b>ry</b></td><td>RrYy</td><td>Rryy</td><td>rrYy</td><td>rryy</td></tr></tbody></table>",
            note: "Count each phenotype cleanly straight out of the 16 boxes!",
            speech: "Combining all four male gametes with all four female gametes fills the sixteen-box F two Punnett square shown on the board."
          },
          {
            badge: "Phenotypic ratio (9:3:3:1)",
            html: "<div class='bb-factor-box'><div>• <b>Round-Yellow (R_Y_):</b> <b>9</b> / 16 (Parental)<br>• <b>Round-Green (R_yy):</b> <b>3</b> / 16 (<b>NEW</b>)<br>• <b>Wrinkled-Yellow (rrY_):</b> <b>3</b> / 16 (<b>NEW</b>)<br>• <b>Wrinkled-Green (rryy):</b> <b>1</b> / 16 (Parental)</div><div style='margin-top:8px;'><span class='bb-ans-pill'>9 : 3 : 3 : 1</span></div></div>",
            note: "Double check: 9 + 3 + 3 + 1 = 16 boxes!",
            speech: "Counting the sixteen boxes yields 9 round-yellow, 3 round-green, 3 wrinkled-yellow, and 1 wrinkled-green, giving the famous 9 to 3 to 3 to 1 ratio."
          },
          {
            badge: "Conclusion: independent inheritance",
            html: "<div class='bb-tip-box'><b>Key Proof:</b> The appearance of two <b>new non-parental combinations</b> — <b>Round-Green</b> and <b>Wrinkled-Yellow</b> — proves that seed shape (round/wrinkled) and seed colour (yellow/green) are <b>inherited independently</b> of one another!</div>",
            note: "If they had stayed locked together, F₂ would only show Round-Yellow and Wrinkled-Green!",
            speech: "Finally, why does this prove independent inheritance? Because two brand-new combinations that were not present in the original parents appear in F two, namely round-green and wrinkled-yellow. This shows seed shape and seed colour inherit independently."
          }
        ] },
      { id: "sc8_q30", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q30. Explain (i) how genes express traits via proteins/hormones, (ii) how equal genetic contribution of parents is maintained across generations, and (iii) compare genetic vs environmental sex determination with examples.",
        ans: "<div class='step-line'><b>(i) Gene → Trait:</b> A gene is a segment of DNA coding for a specific <b>protein/enzyme</b>. An efficient enzyme produces more growth hormone → <b>tall plant</b>; an altered, less-efficient enzyme makes less hormone → <b>dwarf plant</b>.</div><div class='step-line'><b>(ii) Equal contribution:</b> Parents have 23 pairs (46) chromosomes. Gametes undergo <b>meiosis</b> (halving to 23 each). Fertilisation restores <b>46 chromosomes (23 pairs)</b> — half from father, half from mother.</div><div class='step-line'><b>(iii) Sex determination:</b> <i>Genetic (Humans):</i> <b>XX</b> (female) / <b>XY</b> (male) chromosomes decide sex. <i>Environmental (Turtles/some reptiles):</i> <b>Temperature</b> of egg incubation decides sex; in <i>snails</i>, individuals can even change sex during life.</div><span class='ans-box'>DNA→Protein→Trait • 23+23=46 • XX/XY vs Temp</span>",
        teacherNote: "All three major conceptual pillars of NCERT Ch 8 (Heredity) combined neatly in one 5M question!",
        practice: { q: "What happens to chromosome count if gametes did NOT halve before fertilisation?", ans: "It would <b>double in every generation</b> (46 → 92 → 184...)." },
        steps: [
          {
            badge: "(i) How DNA/genes control a trait",
            html: "<div class='bb-factor-box'><div>Cellular DNA is the information source for making <b>proteins</b>. A section of DNA coding for one protein is a <b>gene</b>.</div><div style='margin-top:8px;'><b>Chain for height:</b> Gene → <b>Enzyme</b> → Plant <b>Growth Hormone</b> → <b>Tall / Dwarf</b></div><div style='margin-top:6px;'>• Efficient enzyme → more hormone → <b>Tall</b><br>• Altered enzyme → less hormone → <b>Dwarf</b></div></div>",
            note: "Students, NCERT uses plant height to link invisible DNA molecules to visible traits!",
            speech: "Students, part one explains how genes actually control visible traits. A gene is a section of DNA coding for a protein or enzyme. For plant height, an efficient enzyme produces more growth hormone so the plant grows tall, whereas an altered less-efficient enzyme makes less hormone so the plant stays dwarf."
          },
          {
            badge: "(ii) Equal genetic contribution",
            html: "<div class='bb-factor-box'><div>Every human somatic cell has <b>23 pairs (46) chromosomes</b>.</div><div style='margin-top:6px;'>• During gamete formation (meiosis), chromosome number is <b>halved</b>:<br>&nbsp;&nbsp;Sperm = <b>23</b> • Ovum = <b>23</b><br>• On fertilisation: <b>23 + 23 = 46 chromosomes (23 pairs)</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Prevents doubling • 50% Mother + 50% Father</span></div></div>",
            note: "Thus both father and mother contribute strictly equal amounts of genetic DNA to the child.",
            speech: "Part two explains how equal genetic contribution is ensured. Before gametes fuse, chromosome numbers are halved so each sperm has 23 chromosomes and each egg has 23 chromosomes. Fusion restores 46 chromosomes, half from the father and half from the mother."
          },
          {
            badge: "(iii) Genetic sex determination (humans)",
            html: "<div class='bb-factor-box'><div>Humans possess <b>22 autosome pairs + 1 sex chromosome pair</b>:</div><div style='margin-top:6px;'>• Female = <b>XX</b> (perfect pair) • Male = <b>XY</b> (mismatched pair)<br>• Sex is fixed strictly at fertilisation by whether an X-sperm or Y-sperm fertilises the egg.</div></div>",
            note: "Humans rely completely on genetics (chromosomes), never temperature!",
            speech: "Part three compares sex determination strategies. In humans, sex is strictly genetic: females carry XX chromosomes and males carry XY chromosomes, so the fertilising sperm fixes the baby's sex."
          },
          {
            badge: "Environmental sex determination",
            html: "<div class='bb-factor-box'><div>• <b>Some reptiles (turtles, crocodiles, lizards):</b> Sex depends entirely on the <b>temperature</b> at which fertilised eggs are incubated.<br>• <b>Snails:</b> Individuals can even <b>change sex</b> during their lifetime — sex is not genetically fixed.</div></div>",
            note: "Exact NCERT contrast examples: turtles/reptiles (temperature) and snails (change sex)!",
            speech: "In contrast, some animals use environmental cues rather than chromosomes. In turtles and some other reptiles, the temperature at which fertilised eggs are incubated decides the sex. Snails can even change sex during their lifetime."
          },
          {
            badge: "Final CBSE 5-mark recap table",
            html: "<table class='bb-table'><thead><tr><th>Concept</th><th>Core Rule</th></tr></thead><tbody><tr><td>Gene → Trait</td><td>DNA → Enzyme → Hormone → Height</td></tr><tr><td>Equal DNA</td><td>Sperm (23) + Egg (23) = Zygote (46)</td></tr><tr><td>Human Sex</td><td>XX (female) vs XY (male) — Genetic</td></tr><tr><td>Turtle / Snail</td><td>Incubation temperature / Changeable sex</td></tr></tbody></table><div class='bb-tip-box'><b>⚠️ Syllabus Note (2026–27):</b> Focus strictly on Heredity, Mendel&apos;s crosses, and Sex Determination!</div>",
            note: "All three concepts mastered cleanly in one revision frame.",
            speech: "Review all four summary points: gene to enzyme to hormone for traits, 23 plus 23 equals 46 for equal contribution, XX and XY chromosomes in humans, and temperature or changeable sex in turtles and snails."
          }
        ] }
    ],
    mcqs: [
      { q: "The phenotypic ratio of a monohybrid cross in F₂ is:", options: ["1 : 2 : 1", "3 : 1", "9 : 3 : 3 : 1", "1 : 1"], ans: 1, exp: "3 dominant : 1 recessive." },
      { q: "The genotypic ratio of F₂ in Tt × Tt is:", options: ["3 : 1", "1 : 2 : 1", "2 : 1", "1 : 1 : 1 : 1"], ans: 1, exp: "1 TT : 2 Tt : 1 tt." },
      { q: "Dihybrid cross F₂ phenotypic ratio is:", options: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "9 : 7"], ans: 2, exp: "Classic 9:3:3:1 independent assortment ratio." },
      { q: "A zygote with X chromosome from father and X from mother develops into:", options: ["Boy", "Girl", "Either", "None"], ans: 1, exp: "XX = female (girl)." },
      { q: "In Mendel's pea cross, which trait is dominant?", options: ["Dwarf stem", "Wrinkled seed", "Round seed", "Green seed"], ans: 2, exp: "Round seed (R) dominates wrinkled (r)." },
      { q: "Total chromosome pairs in a normal human cell:", options: ["22", "23", "46", "44"], ans: 1, exp: "23 pairs (46 chromosomes total)." },
      { q: "A segment of DNA providing information for one protein is a:", options: ["Chromosome", "Gene", "Gamete", "Allele"], ans: 1, exp: "Gene codes for a protein." },
      { q: "In turtles, sex of offspring is determined by:", options: ["XY chromosomes", "Egg incubation temperature", "Food supply", "Sunlight"], ans: 1, exp: "Environmental temperature determines sex." },
      { q: "In Tt × tt, the ratio of tall to dwarf offspring is:", options: ["3 : 1", "1 : 1", "2 : 1", "4 : 0"], ans: 1, exp: "Produces 2 Tt : 2 tt = 1 : 1." },
      { q: "Which plant did Mendel study?", options: ["Rose", "Garden pea", "Hibiscus", "Mango"], ans: 1, exp: "Pisum sativum (garden pea)." },
      { q: "How many pairs of autosomes are present in a normal human body cell?", options: ["1 pair", "22 pairs", "23 pairs", "44 pairs"], ans: 1, exp: "Humans have 22 pairs of autosomes plus 1 pair of sex chromosomes (total 23 pairs)." },
      { q: "A heterozygous tall pea plant (Tt) appears tall because:", options: ["Both alleles are recessive", "T is dominant over t", "t destroys T", "Height is not genetic"], ans: 1, exp: "A single copy of the dominant allele T expresses tallness in Tt." },
      { q: "Out of 400 F₂ pea plants from a Tt × Tt cross, how many are expected to be homozygous tall (TT)?", options: ["100", "200", "300", "50"], ans: 0, exp: "TT is 1/4 of F₂ offspring: (1/4) × 400 = 100 plants." },
      { q: "Assertion (A): In Mendel's dihybrid cross (RRYY × rryy), new combinations like Round-Green and Wrinkled-Yellow appear in the F₂ generation. Reason (R): Seed shape and seed colour are inherited independently of each other.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "Independent inheritance of seed shape and colour produces new non-parental combinations in F₂ (9:3:3:1)." },
      { q: "Assertion (A): The mother determines the biological sex of a human child. Reason (R): All human ova carry only an X chromosome.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "The father determines sex because sperms carry either X or Y; mothers only produce X ova." }
    ]
  }
]);
