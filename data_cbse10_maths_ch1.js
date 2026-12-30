/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 1: Real Numbers
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 1,
    id: "m10_ch1",
    unit: "Unit I: Number Systems",
    unitMarks: 6,
    title: "Real Numbers",
    summary: "Complete 45-question mastery bank: Primes & composites, Fundamental Theorem of Arithmetic, prime factorisation, HCF & LCM applications, nᵏ ending in 0, and irrationality proofs (√2, √3, √5, √7, a + b√c).",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Euclid's Division Lemma & Algorithm, and Terminating/Non-Terminating Decimal Expansion proofs.",
    formulas: [
      { title: "Fundamental Theorem of Arithmetic (FTA)", expr: "Every composite number = unique product of prime powers (ignoring order)" },
      { title: "HCF–LCM Product Rule (2 numbers a, b)", expr: "HCF(a, b) × LCM(a, b) = a × b" },
      { title: "HCF from Prime Factors", expr: "Product of smallest power of each COMMON prime factor" },
      { title: "LCM from Prime Factors", expr: "Product of greatest power of ALL prime factors involved" },
      { title: "Prime Divisibility Lemma", expr: "If prime p divides a², then p divides a (where a is a positive integer)" },
      { title: "Number Ending in 0", expr: "Divisible by 10 = 2 × 5 ⇒ must contain BOTH primes 2 and 5" }
    ],
    revisionTable: [
      { topic: "Prime number", rule: "Natural number > 1 with exactly 2 distinct factors (1 and itself)" },
      { topic: "1 is special", rule: "Neither prime nor composite (only 1 factor)" },
      { topic: "HCF", rule: "Smallest powers of common prime factors" },
      { topic: "LCM", rule: "Greatest powers of all prime factors" },
      { topic: "2-number rule", rule: "HCF × LCM = a × b (does NOT hold for 3 numbers!)" },
      { topic: "Irrationality proof", rule: "Assume rational (a/b, coprime), prove common factor → contradiction" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Proof / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c1_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. What is a prime number?",
        ans: "<div class='step-line'>A <b>prime number</b> is a natural number greater than 1 which has <b>exactly two distinct factors</b>: 1 and itself.</div><div class='step-line'>Examples: 2, 3, 5, 7, 11, 13.</div><span class='ans-box'>Exactly 2 factors: 1 and itself</span>",
        teacherNote: "Remember: <b>2</b> is the smallest prime and the <b>only even prime</b>. All other even numbers are divisible by 2 and therefore composite.",
        practice: { q: "List all prime numbers between 10 and 20.", ans: "<b>11, 13, 17, 19</b> (4 primes)." },
        steps: [{ badge: "Definition", html: "Natural number &gt; 1 with exactly two distinct factors: 1 and itself." }, { badge: "Examples", html: "2, 3, 5, 7, 11, 13..." }]
      },
      {
        id: "c1_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. State the Fundamental Theorem of Arithmetic.",
        ans: "<div class='step-line'>Every <b>composite number</b> can be expressed as a product of <b>prime numbers</b>, and this factorisation is <b>unique</b>, apart from the order in which the prime factors occur.</div><span class='ans-box'>Unique prime factorisation (ignoring order)</span>",
        teacherNote: "For example, 18 = 2 × 3 × 3 = 3 × 2 × 3. Changing the order doesn't create a new factorisation. The key word examiners check is <b>'unique'</b>.",
        practice: { q: "Express 30 as a product of primes.", ans: "30 = <b>2 × 3 × 5</b>." },
        steps: [{ badge: "Statement", html: "Composite number = product of primes." }, { badge: "Key Property", html: "Factorisation is <b>unique</b> apart from order." }]
      },
      {
        id: "c1_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Is 1 a prime number? Give a reason.",
        ans: "<div class='step-line'><b>No.</b> 1 has only <b>one factor</b> (itself), whereas a prime number must have <b>exactly two distinct factors</b>.</div><span class='ans-box'>No — 1 is neither prime nor composite</span>",
        teacherNote: "One of the most frequent 1-mark MCQ traps! Prime numbers start at <b>2</b>, composite numbers start at <b>4</b>, and <b>1</b> is neither.",
        practice: { q: "Is 0 a prime number? Why?", ans: "<b>No.</b> Primes are natural numbers greater than 1." },
        steps: [{ badge: "Answer", html: "<b>No</b>." }, { badge: "Reason", html: "1 has only 1 factor, not 2 distinct factors." }]
      },
      {
        id: "c1_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. What are coprime numbers? Give one example.",
        ans: "<div class='step-line'>Two natural numbers are <b>coprime</b> if their only common factor is 1, i.e., <b>HCF(a, b) = 1</b>.</div><div class='step-line'>Example: 8 and 15 (neither is prime, yet HCF(8, 15) = 1).</div><span class='ans-box'>HCF(a, b) = 1</span>",
        teacherNote: "Big misconception busted: coprime numbers do <b>NOT</b> have to be prime themselves! Any two consecutive integers (like 8 and 9) are always coprime.",
        practice: { q: "Are 18 and 35 coprime?", ans: "18 = 2 × 3², 35 = 5 × 7 ⇒ HCF = 1 ⇒ <b>Yes, coprime</b>." },
        steps: [{ badge: "Condition", html: "HCF(a, b) = 1." }, { badge: "Example", html: "8 and 15 share no prime factor." }]
      },
      {
        id: "c1_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. Write the HCF of the smallest prime number and the smallest composite number.",
        ans: "<div class='step-line'>Smallest prime number = <b>2</b>.<br>Smallest composite number = <b>4</b> (= 2²).</div><div class='step-line'>HCF(2, 4) = <b>2</b>.</div><span class='ans-box'>HCF = 2</span>",
        teacherNote: "Favourite CBSE 1-marker! They also ask for the <b>LCM</b> of the same pair → LCM(2, 4) = 4.",
        practice: { q: "Find the LCM of the smallest prime and the smallest odd composite number.", ans: "Smallest prime = 2, smallest odd composite = 9 ⇒ LCM(2, 9) = <b>18</b>." },
        steps: [{ badge: "Identify Both", html: "Smallest prime = 2, smallest composite = 4." }, { badge: "HCF", html: "HCF(2, 4) = <b>2</b>" }]
      },
      {
        id: "c1_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Write the exponent of 2 in the prime factorisation of 144.",
        ans: "<div class='step-line'>144 = 2 × 72 = 2² × 36 = 2³ × 18 = 2⁴ × 9 = <b>2⁴ × 3²</b>.</div><span class='ans-box'>Exponent of 2 = 4</span>",
        teacherNote: "Quick mental split: 144 = 12² = (2² × 3)² = 2⁴ × 3². Exponent of 2 is 4!",
        practice: { q: "Find the sum of exponents of prime factors in the prime factorisation of 196.", ans: "196 = 2² × 7² ⇒ sum of exponents = 2 + 2 = <b>4</b>." },
        steps: [{ badge: "Factorise", html: "144 = 2⁴ × 3²" }, { badge: "Exponent", html: "Power of 2 is <b>4</b>." }]
      },
      {
        id: "c1_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. If a = x³y² and b = xy³ (x, y are primes), find HCF(a, b).",
        ans: "<div class='step-line'>Take the smallest power of each common prime:<br>min(3, 1) = 1 for x; min(2, 3) = 2 for y.</div><span class='ans-box'>HCF(a, b) = xy²</span>",
        teacherNote: "HCF = pick <b>minimum</b> powers; LCM = pick <b>maximum</b> powers. Here LCM(a, b) would be x³y³.",
        practice: { q: "If p = a²b³ and q = a³b (a, b primes), find LCM(p, q).", ans: "Take greatest powers: <b>a³b³</b>." },
        steps: [{ badge: "Smallest Powers", html: "x¹ and y² ⇒ <b>xy²</b>" }]
      },
      {
        id: "c1_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. What is the nature (rational/irrational) of the product of a non-zero rational number and an irrational number?",
        ans: "<div class='step-line'>It is <b>always irrational</b>.</div><div class='step-line'>Example: 2 × √3 = 2√3 (irrational).</div><span class='ans-box'>Always irrational</span>",
        teacherNote: "Watch the word <b>'non-zero'</b>! If the rational number is 0, then 0 × √3 = 0, which IS rational!",
        practice: { q: "Is (2 + √3) + (2 - √3) rational or irrational?", ans: "= 4 ⇒ <b>Rational</b> (√3 cancels out!)." },
        steps: [{ badge: "Rule", html: "Non-zero rational × irrational = <b>irrational</b>." }]
      },
      {
        id: "c1_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. The ratio of LCM to HCF of 5, 15 and 20 is?",
        ans: "<div class='step-line'>5 = 5, 15 = 3 × 5, 20 = 2² × 5.<br>HCF = 5; LCM = 2² × 3 × 5 = 60.</div><div class='step-line'>LCM : HCF = 60 : 5 = <b>12 : 1</b>.</div><span class='ans-box'>12 : 1</span>",
        teacherNote: "Read the ratio order carefully! 'LCM to HCF' is 12 : 1, NOT 1 : 12.",
        practice: { q: "Find the ratio HCF : LCM of 6 and 18.", ans: "HCF = 6, LCM = 18 ⇒ <b>1 : 3</b>." },
        steps: [{ badge: "HCF & LCM", html: "HCF = 5, LCM = 60" }, { badge: "Ratio", html: "60 : 5 = <b>12 : 1</b>" }]
      },
      {
        id: "c1_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. What is the HCF of two consecutive even natural numbers?",
        ans: "<div class='step-line'>Any two consecutive even numbers can be written as 2n and 2(n + 1). Since n and (n + 1) are coprime, their only common factor is <b>2</b>.</div><span class='ans-box'>HCF = 2</span>",
        teacherNote: "Test quickly with examples: HCF(4, 6) = 2; HCF(10, 12) = 2; HCF(100, 102) = 2! Always 2.",
        practice: { q: "What is the HCF of two consecutive odd numbers?", ans: "<b>1</b> (e.g., HCF(7, 9) = 1)." },
        steps: [{ badge: "Represent", html: "2n and 2(n + 1)" }, { badge: "HCF", html: "Only common factor = <b>2</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c1_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Find the prime factorisation of 140.",
        ans: "<div class='step-line'><b>Step 1:</b> 140 ÷ 2 = 70</div><div class='step-line'><b>Step 2:</b> 70 ÷ 2 = 35; 35 ÷ 5 = 7; 7 ÷ 7 = 1</div><div class='step-line'><b>Step 3:</b> 140 = 2 × 2 × 5 × 7</div><span class='ans-box'>140 = 2² × 5 × 7</span>",
        teacherNote: "Always divide by the smallest prime first (2, then 3, then 5, then 7). Verify: 4 × 5 × 7 = 140 ✓.",
        practice: { q: "Find the prime factorisation of 156.", ans: "156 = <b>2² × 3 × 13</b>." },
        steps: [{ badge: "Divide by 2", html: "140 → 70 → 35" }, { badge: "Divide by 5 & 7", html: "35 → 7 → 1" }, { badge: "Answer", html: "<b>140 = 2² × 5 × 7</b>" }]
      },
      {
        id: "c1_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Find the prime factorisation of 360.",
        ans: "<div class='step-line'>360 = 2 × 180 = 2 × 2 × 90 = 2 × 2 × 2 × 45 = 2³ × 3 × 15 = 2³ × 3 × 3 × 5</div><span class='ans-box'>360 = 2³ × 3² × 5</span>",
        teacherNote: "Quick mental check: 360 = 36 × 10 = (2² × 3²)(2 × 5) = 2³ × 3² × 5. Always group identical primes as powers!",
        practice: { q: "Find the prime factorisation of 420.", ans: "420 = <b>2² × 3 × 5 × 7</b>." },
        steps: [{ badge: "Factor 2s", html: "360 = 2³ × 45" }, { badge: "Factor 45", html: "45 = 3² × 5" }, { badge: "Answer", html: "<b>360 = 2³ × 3² × 5</b>" }]
      },
      {
        id: "c1_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Find the HCF and LCM of 24 and 36 using prime factorisation, and verify HCF × LCM = 24 × 36.",
        ans: "<div class='step-line'>24 = 2³ × 3; 36 = 2² × 3².</div><div class='step-line'>HCF = 2² × 3 = 4 × 3 = <b>12</b>.<br>LCM = 2³ × 3² = 8 × 9 = <b>72</b>.</div><div class='step-line'>Verify: 12 × 72 = 864 and 24 × 36 = 864 ✓.</div><span class='ans-box'>HCF = 12, LCM = 72</span>",
        teacherNote: "HCF = common primes with <b>smallest</b> powers; LCM = all primes with <b>greatest</b> powers.",
        practice: { q: "Find HCF and LCM of 26 and 91 and verify.", ans: "<b>HCF = 13, LCM = 182</b>; 13 × 182 = 2366 = 26 × 91 ✓." },
        steps: [{ badge: "Prime Factors", html: "24 = 2³×3, 36 = 2²×3²" }, { badge: "HCF & LCM", html: "HCF = 12, LCM = 72" }, { badge: "Verify", html: "12 × 72 = 864 = 24 × 36 ✓" }]
      },
      {
        id: "c1_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Given that HCF(306, 657) = 9, find LCM(306, 657).",
        ans: "<div class='step-line'>HCF × LCM = 306 × 657<br>LCM = (306 × 657) ÷ 9 = 34 × 657 = <b>22,338</b>.</div><span class='ans-box'>LCM = 22,338</span>",
        teacherNote: "Always divide 306 ÷ 9 = 34 FIRST before multiplying by 657 — zero risk of giant multiplication errors!",
        practice: { q: "If HCF(26, 169) = 13, find LCM(26, 169).", ans: "(26 ÷ 13) × 169 = <b>338</b>." },
        steps: [{ badge: "Divide First", html: "306 ÷ 9 = 34" }, { badge: "Multiply", html: "34 × 657 = <b>22,338</b>" }]
      },
      {
        id: "c1_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Express 3825 as a product of its prime factors.",
        ans: "<div class='step-line'>3825 ÷ 3 = 1275; 1275 ÷ 3 = 425;<br>425 ÷ 5 = 85; 85 ÷ 5 = 17; 17 ÷ 17 = 1.</div><span class='ans-box'>3825 = 3² × 5² × 17</span>",
        teacherNote: "Divisibility trick for 3: digit sum 3+8+2+5 = 18 (divisible by 3!). Always spot 3 and 5 before trying bigger primes.",
        practice: { q: "Express 5005 as a product of prime factors.", ans: "5005 = <b>5 × 7 × 11 × 13</b>." },
        steps: [{ badge: "Divide by 3", html: "3825 → 1275 → 425" }, { badge: "Divide by 5 & 17", html: "425 → 85 → 17 → 1" }, { badge: "Answer", html: "<b>3² × 5² × 17</b>" }]
      },
      {
        id: "c1_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Find the prime factorisation of 7429.",
        ans: "<div class='step-line'>Test primes in order (2, 3, 5, 7, 11, 13 don't divide 7429):<br>7429 ÷ 17 = 437<br>437 ÷ 19 = 23<br>23 is prime.</div><span class='ans-box'>7429 = 17 × 19 × 23</span>",
        teacherNote: "<b>Textbook famous question!</b> Remember the trio of consecutive primes <b>17 × 19 × 23 = 7429</b> — students often give up at 13 thinking 7429 is prime!",
        practice: { q: "Check whether 299 is prime or composite.", ans: "299 = <b>13 × 23</b> (composite)." },
        steps: [{ badge: "Divide by 17", html: "7429 ÷ 17 = 437" }, { badge: "Divide by 19", html: "437 ÷ 19 = 23 (prime)" }, { badge: "Answer", html: "<b>17 × 19 × 23</b>" }]
      },
      {
        id: "c1_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. If HCF(a, 18) = 2 and LCM(a, 18) = 36, find a.",
        ans: "<div class='step-line'>a × 18 = HCF × LCM = 2 × 36 = 72.<br>a = 72 ÷ 18 = <b>4</b>.</div><span class='ans-box'>a = 4</span>",
        teacherNote: "Cross-check your answer: HCF(4, 18) = 2 ✓ and LCM(4, 18) = 36 ✓!",
        practice: { q: "The HCF of two numbers is 16 and their product is 3072. Find their LCM.", ans: "3072 ÷ 16 = <b>192</b>." },
        steps: [{ badge: "Product Rule", html: "18a = 2 × 36 = 72" }, { badge: "Solve", html: "<b>a = 4</b>" }]
      },
      {
        id: "c1_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. Explain why 7 × 11 × 13 + 13 is a composite number.",
        ans: "<div class='step-line'>Factor out 13:<br>7 × 11 × 13 + 13 = 13 × (7 × 11 + 1) = 13 × (77 + 1) = <b>13 × 78</b>.</div><div class='step-line'>Since it has factors 1, 13, 78 (and more than 2 factors), it is a <b>composite number</b>.</div><span class='ans-box'>13 × 78 → Composite number</span>",
        teacherNote: "Never multiply 7 × 11 × 13 + 13 first! Simply <b>pull out the common factor (13)</b> — instant proof that it is divisible by 13.",
        practice: { q: "Explain why 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 is composite.", ans: "Factor 5: 5 × (1008 + 1) = <b>5 × 1009</b> (more than 2 factors) ⇒ composite." },
        steps: [{ badge: "Factor Out 13", html: "13(7 × 11 + 1) = 13 × 78" }, { badge: "Conclude", html: "More than 2 factors ⇒ <b>Composite</b>" }]
      },
      {
        id: "c1_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. Can two numbers have 18 as their HCF and 380 as their LCM? Give reason.",
        ans: "<div class='step-line'><b>Rule:</b> HCF must always divide LCM completely.</div><div class='step-line'>Check: 380 ÷ 18 = 21 with remainder <b>2 ≠ 0</b>.</div><span class='ans-box'>No — 18 does not divide 380</span>",
        teacherNote: "Remember this golden rule: <b>HCF is ALWAYS a factor of LCM</b>! If LCM ÷ HCF leaves any non-zero remainder, such a pair cannot exist.",
        practice: { q: "Can two numbers have HCF = 15 and LCM = 175?", ans: "175 ÷ 15 gives remainder 10 ≠ 0 ⇒ <b>No</b>." },
        steps: [{ badge: "Rule", html: "HCF must divide LCM exactly." }, { badge: "Check", html: "380 ÷ 18 leaves remainder 2 ⇒ <b>No</b>." }]
      },
      {
        id: "c1_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. Find the HCF and LCM of 17, 23, and 29.",
        ans: "<div class='step-line'>All three numbers 17, 23, and 29 are <b>prime numbers</b>.</div><div class='step-line'><b>HCF</b> = 1<br><b>LCM</b> = 17 × 23 × 29 = <b>11,339</b></div><span class='ans-box'>HCF = 1, LCM = 11,339</span>",
        teacherNote: "For prime numbers: HCF is always <b>1</b>, and LCM is simply their product! Multiply neatly: 17 × 23 = 391, then 391 × 29 = 11,339.",
        practice: { q: "Find HCF and LCM of 8, 9, and 25.", ans: "No common prime factors ⇒ <b>HCF = 1, LCM = 1800</b>." },
        steps: [{ badge: "All Prime", html: "No common factor other than 1 ⇒ HCF = 1." }, { badge: "Multiply", html: "17 × 23 × 29 = <b>11,339</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c1_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Find the HCF and LCM of 96 and 404 by prime factorisation.",
        ans: "<div class='step-line'>96 = 2⁵ × 3<br>404 = 2² × 101</div><div class='step-line'>HCF = 2² = <b>4</b><br>LCM = 2⁵ × 3 × 101 = 96 × 101 = <b>9696</b></div><span class='ans-box'>HCF = 4, LCM = 9696</span>",
        teacherNote: "101 is prime! Fast check: HCF × LCM = 4 × 9696 = 38,784 = 96 × 404 ✓.",
        practice: { q: "Find HCF and LCM of 510 and 92 and verify.", ans: "510 = 2×3×5×17, 92 = 2²×23 ⇒ <b>HCF = 2, LCM = 23,460</b>." },
        steps: [{ badge: "Factorise", html: "96 = 2⁵×3, 404 = 2²×101" }, { badge: "HCF", html: "2² = <b>4</b>" }, { badge: "LCM", html: "96 × 101 = <b>9696</b>" }]
      },
      {
        id: "c1_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Explain why the number 6ⁿ cannot end with the digit 0, where n is a natural number.",
        ans: "<div class='step-line'>A number ending in 0 must be divisible by 10 = 2 × 5, so its prime factorisation must contain both 2 and 5.</div><div class='step-line'>6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ. Only primes 2 and 3 appear; <b>5 is absent</b>.</div><div class='step-line'>By uniqueness of the Fundamental Theorem of Arithmetic, 6ⁿ can never end with 0.</div><span class='ans-box'>6ⁿ can never end with 0</span>",
        teacherNote: "Always write the uniqueness sentence citing <b>FTA</b> — that earns the final justification mark!",
        practice: { q: "Check whether 12ⁿ can end with the digit 0 for any natural number n.", ans: "12ⁿ = 2²ⁿ × 3ⁿ (no prime factor 5) ⇒ <b>No</b>." },
        steps: [{ badge: "Need 2 & 5", html: "Ending in 0 ⇒ divisible by 10 = 2 × 5." }, { badge: "Factorise", html: "6ⁿ = 2ⁿ × 3ⁿ (no 5)." }, { badge: "FTA Uniqueness", html: "Cannot end with 0." }]
      },
      {
        id: "c1_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. Find the HCF and LCM of 12, 15, and 21 using prime factorisation.",
        ans: "<div class='step-line'>12 = 2² × 3<br>15 = 3 × 5<br>21 = 3 × 7</div><div class='step-line'>HCF = <b>3</b> (only common prime)<br>LCM = 2² × 3 × 5 × 7 = 4 × 105 = <b>420</b></div><span class='ans-box'>HCF = 3, LCM = 420</span>",
        teacherNote: "Warning: HCF × LCM = 3 × 420 = 1260, while 12 × 15 × 21 = 3780! The product rule does <b>NOT</b> work for 3 numbers.",
        practice: { q: "Find HCF and LCM of 6, 72, and 120.", ans: "6=2×3, 72=2³×3², 120=2³×3×5 ⇒ <b>HCF = 6, LCM = 360</b>." },
        steps: [{ badge: "Factorise All 3", html: "2²×3, 3×5, 3×7" }, { badge: "HCF & LCM", html: "HCF = <b>3</b>, LCM = <b>420</b>" }]
      },
      {
        id: "c1_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. Find the HCF and LCM of 336 and 54 and verify HCF × LCM = 336 × 54.",
        ans: "<div class='step-line'>336 = 2⁴ × 3 × 7<br>54 = 2 × 3³</div><div class='step-line'>HCF = 2 × 3 = <b>6</b><br>LCM = 2⁴ × 3³ × 7 = 16 × 27 × 7 = <b>3024</b></div><div class='step-line'>Verify: 6 × 3024 = 18,144 and 336 × 54 = 18,144 ✓.</div><span class='ans-box'>HCF = 6, LCM = 3024</span>",
        teacherNote: "Group 16 × 7 = 112, then 112 × 27 = 3024 — double-check with the product rule (18,144 = 18,144 ✓)!",
        practice: { q: "Find HCF and LCM of 180 and 252.", ans: "180 = 2²×3²×5, 252 = 2²×3²×7 ⇒ <b>HCF = 36, LCM = 1260</b>." },
        steps: [{ badge: "Factorise", html: "336 = 2⁴×3×7, 54 = 2×3³" }, { badge: "HCF & LCM", html: "HCF = 6, LCM = 3024" }, { badge: "Verify", html: "6 × 3024 = 18,144 = 336 × 54 ✓" }]
      },
      {
        id: "c1_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Three alarm clocks ring at intervals of 4, 7, and 14 minutes. All three ring together at 6:00 AM. When will they ring together again?",
        ans: "<div class='step-line'>Find LCM(4, 7, 14): 4 = 2², 7 = 7, 14 = 2 × 7.<br>LCM = 2² × 7 = <b>28 minutes</b>.</div><div class='step-line'>Next ring together: 6:00 AM + 28 min = <b>6:28 AM</b>.</div><span class='ans-box'>6:28 AM</span>",
        teacherNote: "'Ring together again' → ALWAYS take <b>LCM</b> and add it to the starting time!",
        practice: { q: "Three bells toll every 9, 12, and 15 minutes starting at 8:00 AM. When do they toll together next?", ans: "LCM = 180 min = 3 hours ⇒ <b>11:00 AM</b>." },
        steps: [{ badge: "Take LCM", html: "LCM(4, 7, 14) = 28 min" }, { badge: "Add to Start Time", html: "6:00 AM + 28 min = <b>6:28 AM</b>" }]
      },
      {
        id: "c1_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. Prove that 3 + 2√5 is irrational (given √5 is irrational).",
        ans: "<div class='step-line'>Assume 3 + 2√5 = r (rational).<br>2√5 = r - 3 ⇒ <b>√5 = (r - 3) / 2</b>.</div><div class='step-line'>Since r, 3, and 2 are rational, (r - 3)/2 is rational ⇒ √5 must be rational — a contradiction!</div><span class='ans-box'>Hence proved: 3 + 2√5 is irrational</span>",
        teacherNote: "Do NOT square this! Simply isolate √5 on one side and use the fact that (rational - rational)/rational is rational.",
        practice: { q: "Prove that 5 - √3 is irrational (given √3 is irrational).", ans: "√3 = 5 - r (rational) → contradiction ⇒ <b>5 - √3 is irrational</b>." },
        steps: [{ badge: "Assume Rational", html: "3 + 2√5 = r" }, { badge: "Isolate √5", html: "√5 = (r - 3)/2" }, { badge: "Contradiction", html: "RHS rational, √5 irrational ✓" }]
      },
      {
        id: "c1_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. Prove that 1/√2 is irrational (given √2 is irrational).",
        ans: "<div class='step-line'>Assume 1/√2 = a/b (a, b coprime integers, a ≠ 0, b ≠ 0).</div><div class='step-line'>Take reciprocals: <b>√2 = b/a</b>.</div><div class='step-line'>Since b and a are integers (a ≠ 0), b/a is rational ⇒ √2 is rational — contradiction!</div><span class='ans-box'>Hence proved: 1/√2 is irrational</span>",
        teacherNote: "Remember to specify <b>a ≠ 0</b> before taking the reciprocal! Taking reciprocals makes it a 3-line proof.",
        practice: { q: "Prove that 7√5 is irrational (given √5 is irrational).", ans: "Assume 7√5 = a/b ⇒ √5 = a/(7b) (rational) → contradiction ⇒ <b>7√5 is irrational</b>." },
        steps: [{ badge: "Assume Rational", html: "1/√2 = a/b (a, b ≠ 0)" }, { badge: "Reciprocal", html: "√2 = b/a (rational) → contradiction!" }]
      },
      {
        id: "c1_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q28. Find the greatest number that will divide 445, 572, and 699 leaving remainders 4, 5, and 6 respectively.",
        ans: "<div class='step-line'>Subtract remainders first:<br>445 - 4 = <b>441</b> = 3² × 7²<br>572 - 5 = <b>567</b> = 3⁴ × 7<br>699 - 6 = <b>693</b> = 3² × 7 × 11</div><div class='step-line'>HCF(441, 567, 693) = 3² × 7 = 9 × 7 = <b>63</b>.</div><span class='ans-box'>63</span>",
        teacherNote: "<b>HCF Remainder Rule:</b> subtract each remainder FIRST, then take HCF! Verify: 445 = 63×7 + 4 ✓, 572 = 63×9 + 5 ✓, 699 = 63×11 + 6 ✓.",
        practice: { q: "Find the largest number dividing 70 and 125 leaving remainders 5 and 8 respectively.", ans: "HCF(65, 117) = <b>13</b>." },
        steps: [{ badge: "Subtract Remainders", html: "441, 567, 693" }, { badge: "HCF", html: "3² × 7 = <b>63</b>" }]
      },
      {
        id: "c1_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q29. Two tankers contain 850 L and 680 L of kerosene. Find the maximum capacity of a container that can measure the oil of both tankers an exact number of times.",
        ans: "<div class='step-line'>'Maximum capacity' dividing both evenly ⇒ find <b>HCF(850, 680)</b>.</div><div class='step-line'>850 = 2 × 5² × 17<br>680 = 2³ × 5 × 17</div><div class='step-line'>HCF = 2 × 5 × 17 = <b>170 litres</b>.</div><span class='ans-box'>170 litres</span>",
        teacherNote: "Notice 850 = 170 × 5 and 680 = 170 × 4 — and 5, 4 are coprime, confirming 170 is truly the maximum!",
        practice: { q: "Two ropes measure 36 m and 48 m. What is the maximum length of equal pieces with no leftover?", ans: "HCF(36, 48) = <b>12 m</b>." },
        steps: [{ badge: "Factorise", html: "850 = 2×5²×17, 680 = 2³×5×17" }, { badge: "HCF", html: "2 × 5 × 17 = <b>170 L</b>" }]
      },
      {
        id: "c1_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q30. Check whether 4ⁿ can end with the digit 5 for any natural number n.",
        ans: "<div class='step-line'>Any number ending with digit 5 must be divisible by <b>5</b>.</div><div class='step-line'>4ⁿ = (2²)ⁿ = 2²ⁿ. The only prime factor of 4ⁿ is 2 (5 is absent).</div><div class='step-line'>By uniqueness of FTA, <b>4ⁿ can never end with 5</b>.</div><span class='ans-box'>No — 5 is not a prime factor of 4ⁿ</span>",
        teacherNote: "In fact, powers of 4 alternate ending digits between 4 and 6 (4, 16, 64, 256…) — never 0 or 5!",
        practice: { q: "Can 15ⁿ end with the digit 0 for any natural number n?", ans: "15ⁿ = 3ⁿ × 5ⁿ (no prime factor 2) ⇒ <b>No</b>." },
        steps: [{ badge: "Need Prime 5", html: "Ending in 5 ⇒ divisible by 5." }, { badge: "Factorise 4ⁿ", html: "2²ⁿ (no 5) ⇒ <b>No</b>." }]
      },

      /* ==================== PART D – 4 MARK PROOF / CASE STUDY (10) ==================== */
      {
        id: "c1_q31", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q31. Prove that √2 is an irrational number.",
        ans: "<div class='step-line'><b>Step 1:</b> Assume √2 = <span class='frac'><span class='num'>a</span><span class='den'>b</span></span> (a, b coprime integers, b ≠ 0).</div><div class='step-line'><b>Step 2:</b> Square both sides: 2 = a²/b² ⇒ <b>a² = 2b²</b>.</div><div class='step-line'><b>Step 3:</b> 2 divides a² ⇒ 2 divides a. Put a = 2k.</div><div class='step-line'><b>Step 4:</b> (2k)² = 2b² ⇒ 4k² = 2b² ⇒ <b>b² = 2k²</b> ⇒ 2 divides b.</div><div class='step-line'><b>Step 5:</b> Both a and b are divisible by 2, contradicting that a and b are coprime.</div><span class='ans-box'>Hence proved: √2 is irrational</span>",
        teacherNote: "Learn this 5-step template by heart — it covers √2, √3, √5, √7, √11 in every board exam!",
        practice: { q: "If a² = 2b² and a = 2k, write the equation obtained for b².", ans: "<b>b² = 2k²</b>." },
        steps: [{ badge: "Assume", html: "√2 = a/b (coprime)" }, { badge: "2 | a", html: "a² = 2b² ⇒ a = 2k" }, { badge: "2 | b", html: "b² = 2k² ⇒ 2 | b" }, { badge: "Contradiction", html: "Common factor 2 ⇒ irrational ✓" }]
      },
      {
        id: "c1_q32", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Proof)", level: "both",
        videoUrl: "https://youtu.be/xIPID4-k1Ag?si=yK84PKs6DkTdHBz4",
        q: "Q32. Prove that √3 is an irrational number.",
        ans: "<div class='step-line'><b>Step 1 (Assumption):</b> Let us assume √3 is rational. Then √3 = <span class='frac'><span class='num'>p</span><span class='den'>q</span></span>, where q ≠ 0 and p, q are <b>integers and co-prime</b> (no common factor other than 1).</div><div class='step-line'><b>Step 2 (Square Both Sides):</b> (√3)² = (p/q)² ⇒ 3 = p²/q² ⇒ <b>3q² = p²</b> … (1).</div><div class='step-line'><b>Step 3 (3 divides p):</b> 3 divides p² ⇒ since 3 is prime, <b>3 divides p</b> (e.g., 3 | 9² = 81 ⇒ 3 | 9; 3 | 6² = 36 ⇒ 3 | 6).</div><div class='step-line'><b>Step 4 (Substitute p = 3c):</b> Let p = 3c (where c is a constant / integer). Squaring both sides: (3c)² = p². Using (1): 9c² = 3q² ⇒ 9c²/3 = q² ⇒ <b>3c² = q²</b>.</div><div class='step-line'><b>Step 5 (3 divides q):</b> 3 divides q² ⇒ since 3 is prime, <b>3 divides q</b>.</div><div class='step-line'><b>Step 6 (Contradiction &amp; Conclusion):</b> 3 is a common factor of both p and q, so p and q are <b>not co-prime</b>. Our assumption is wrong.</div><span class='ans-box'>Hence proved: √3 is irrational</span>",
        teacherNote: "<b>Exam Solving Points:</b><br>• <b>1. Proof by Contradiction Rule:</b> Assume the opposite (√3 = p/q rational, co-prime with q ≠ 0) and prove both p and q share prime factor 3.<br>• <b>2. Why Prime Matters:</b> When 3 divides a square p², prime property guarantees 3 divides p (compare: 3|81 ⇒ 3|9 and 3|36 ⇒ 3|6).<br>• <b>3. Letter Freedom:</b> Using p/q &amp; p = 3c is mathematically identical to NCERT's a/b &amp; a = 3k!<br>• <b>4. Bonus Skill:</b> Once √3 is proved irrational, expressions like 5 − √3 are easily proved irrational too.",
        practice: { q: "If p² = 3q² and p = 3c, why is q divisible by 3?", ans: "Because 9c² = 3q² simplifies to <b>q² = 3c²</b>, and 3 is prime." },
        steps: [
          {
            badge: "Assume √3 is Rational",
            html: "<div class='bb-factor-box'>Assume √3 = <b>p / q</b><br>• q ≠ 0<br>• p, q are <b>integers</b> and <b>co-prime</b> (only common factor is 1)<div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Method:</b> Proof by Contradiction — assume rational first, then show it breaks the co-prime condition!</div></div></div>",
            note: "Always write 'p and q are co-prime integers, q ≠ 0' — missing 'co-prime' loses 1 mark in CBSE!",
            speech: "Students, let us prove that root 3 is irrational using proof by contradiction. First, assume that root 3 is rational. Then we can write root 3 equals p by q, where q is not equal to zero, and p and q are integers and co-prime. That means p and q have no common factor other than 1."
          },
          {
            badge: "Square Both Sides — Equation (1)",
            html: "<div class='bb-factor-box'>(√3)² = (p / q)² ⇒ 3 = p² / q²<br><span class='bb-ans-pill'>3q² = p²</span> &nbsp;⋯ (1)<div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why square?</b> Squaring removes the radical sign √3 cleanly and links p² to a multiple of 3.</div></div></div>",
            note: "Square both sides and cross-multiply q² to form Equation (1): 3q² = p².",
            speech: "Next, square both sides. Root 3 whole squared equals p by q whole squared. This gives 3 equals p squared by q squared. Cross-multiplying gives 3 q squared equals p squared. Call this equation 1."
          },
          {
            badge: "Show 3 Divides p",
            html: "<div class='bb-factor-box'>From (1): 3q² = p² ⇒ 3 divides p²<br>⇒ <b>3 divides p</b> (since 3 is <b>prime</b>)<div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Quick Intuition:</b> 3 | 9² (81) ⇒ 3 | 9 • 3 | 6² (36) ⇒ 3 | 6!</div></div></div>",
            note: "Mentioning 'since 3 is prime' justifies stepping from 3 | p² to 3 | p.",
            speech: "From equation 1, 3 q squared equals p squared, which means 3 divides p squared. Since 3 is a prime number, 3 also divides p. You can verify this with numbers: 3 divides 9 squared, which is 81, and 3 divides 9. Similarly, 3 divides 6 squared, which is 36, and 3 divides 6."
          },
          {
            badge: "Put p = 3c & Substitute into (1)",
            html: "<div class='bb-factor-box'>Let <b>p = 3c</b> (c is an integer constant)<br>(3c)² = p² ⇒ replace p² = 3q²:<br>9c² = 3q² ⇒ divide by 3: <span class='bb-ans-pill'>3c² = q²</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Note:</b> You can write p = 3c or p = 3k — both mean 'some multiple of 3'.</div></div></div>",
            note: "Squaring 3c gives 9c², and dividing by 3 isolates q² = 3c² immediately.",
            speech: "Since 3 divides p, we can write p equals 3 c, where c is an integer constant. Now square both sides: 3 c whole squared equals p squared. Substitute p squared equals 3 q squared from equation 1. That gives 9 c squared equals 3 q squared. Divide both sides by 3, and we get 3 c squared equals q squared."
          },
          {
            badge: "Show 3 Divides q",
            html: "<div class='bb-factor-box'>From 3c² = q² ⇒ 3 divides q²<br>⇒ <span class='bb-ans-pill'>3 divides q</span> (since 3 is <b>prime</b>)</div>",
            note: "Now q² = 3 × c² forces prime 3 to divide q as well.",
            speech: "Now look at 3 c squared equals q squared. This means 3 divides q squared. Again, since 3 is a prime number, 3 must divide q."
          },
          {
            badge: "Contradiction & Conclusion",
            html: "<div class='bb-factor-box'>• <b>3 divides p</b> AND <b>3 divides q</b><br>• So <b>3 is a common factor</b> of p and q ⇒ <b>NOT co-prime!</b><br>• Contradicts our starting assumption ⇒ assumption is false!</div><div class='bb-sub-ans'><span class='bb-ans-pill'>Hence proved: √3 is irrational ✓</span></div>",
            note: "Always connect back explicitly to 'p and q have common factor 3, contradicting co-prime'!",
            speech: "Putting both results together: 3 divides p and 3 divides q. So 3 is a common factor of p and q. That means p and q are not co-prime! This contradicts our starting assumption. Therefore, our assumption is wrong, and root 3 is irrational. Hence proved! And remember, once you know root 3 is irrational, you can also easily prove expressions like 5 minus root 3 are irrational."
          }
        ]
      },
      {
        id: "c1_q33", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Proof)", level: "both",
        q: "Q33. Prove that √5 is an irrational number.",
        ans: "<div class='step-line'>Assume √5 = a/b (a, b coprime integers, b ≠ 0).</div><div class='step-line'>Square: a² = 5b² ⇒ 5 divides a² ⇒ 5 divides a. Put a = 5k.</div><div class='step-line'>Substitute: 25k² = 5b² ⇒ b² = 5k² ⇒ 5 divides b² ⇒ 5 divides b.</div><div class='step-line'>Common factor 5 contradicts that a and b are coprime.</div><span class='ans-box'>Hence proved: √5 is irrational</span>",
        teacherNote: "The #1 most asked proof in CBSE Class 10 Board Exams! Don't skip the line 'since 5 is prime'.",
        practice: { q: "Write the contradiction line for proving √5 irrational.", ans: "'Both a and b have 5 as a common factor, contradicting our assumption that a and b are coprime.'" },
        steps: [{ badge: "Assume", html: "√5 = a/b (coprime)" }, { badge: "5 | a & 5 | b", html: "a² = 5b², b² = 5k²" }, { badge: "Contradiction", html: "<b>√5 is irrational</b> ✓" }]
      },
      {
        id: "c1_q34", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Proof)", level: "both",
        videoUrl: "https://youtu.be/ryRF7j4U2i8?si=Hvs_CDdsNjVA6QYk",
        q: "Q34. Prove that √7 is an irrational number.",
        ans: "<div class='step-line'><b>Step 1 (Assumption &amp; Setup):</b> Suppose √7 is a rational number. Then we can find two integers a and b such that √7 = <span class='frac'><span class='num'>a</span><span class='den'>b</span></span> (b ≠ 0), where a and b are <b>co-prime</b> (no common factor other than 1).</div><div class='step-line'><b>Step 2 (Rearrangement):</b> Squaring both sides and rearranging: <b>7b² = a²</b> … (1).</div><div class='step-line'><b>Step 3 (Analysis of a):</b> 7 divides a² ⇒ <b>7 divides a</b> (since 7 is prime). Dividing a by 7 gives quotient c (an integer), so <b>a = 7c</b>.</div><div class='step-line'><b>Step 4 (Substitute &amp; Analysis of b):</b> Put a = 7c in (1): 7b² = (7c)² = 49c² ⇒ <b>b² = 7c²</b> ⇒ 7 divides b² ⇒ <b>7 divides b</b>.</div><div class='step-line'><b>Step 5 (Contradiction &amp; Conclusion):</b> Both a and b have at least one common factor other than 1, namely <b>7</b>. This contradicts our assumption that a and b are co-prime, caused by the erroneous assumption that √7 is rational.</div><span class='ans-box'>Hence proved: √7 is irrational</span>",
        teacherNote: "<b>Exam Solving Points:</b><br>• <b>1. Co-Prime Rule:</b> Assuming a and b have no common factor other than 1 is essential for the final contradiction.<br>• <b>2. Why Prime 7 Is Needed:</b> Notice why this proof fails for √4: 4 is NOT prime, so '4 divides a² ⇒ 4 divides a' is false (4 divides 6² = 36, yet 4 does NOT divide 6!). Because 7 IS prime, 7 | a² guarantees 7 | a.<br>• <b>3. Variable Choice:</b> Integer quotient c (or k) both mean a = 7 × (integer).",
        practice: { q: "Does the proof work for √11?", ans: "<b>Yes</b> — 11 is prime, so substitute 11 everywhere (121k² = 11b² ⇒ b² = 11k²)." },
        steps: [
          {
            badge: "Assumption & Setup",
            html: "<div class='bb-factor-box'>Suppose <b>√7 is rational</b> ⇒ √7 = <b>a / b</b> &nbsp;(b ≠ 0)<br>• a and b are <b>co-prime integers</b> (no common factor other than 1)<div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Goal:</b> Show a and b share factor 7, contradicting co-prime!</div></div></div>",
            note: "State both conditions clearly: b ≠ 0 and a, b are co-prime integers.",
            speech: "Students, let us prove that the square root of 7 is an irrational number. First, suppose that root 7 is a rational number. Therefore, we can obtain two integers a and b such that root 7 equals a upon b, and b is not equal to zero. Also assume that a and b do not have any common factor other than 1, which means a and b are co-prime."
          },
          {
            badge: "Square Both Sides & Rearrange — Equation (1)",
            html: "<div class='bb-factor-box'>(√7)² = (a / b)² ⇒ 7 = a² / b²<br><span class='bb-ans-pill'>7b² = a²</span> &nbsp;⋯ (1)</div>",
            note: "Squaring removes √7 and gives Equation (1): 7b² = a² cleanly.",
            speech: "By squaring both sides and rearranging, we get 7 b squared equals a squared. Call this equation 1."
          },
          {
            badge: "Show 7 Divides a & Write a = 7c",
            html: "<div class='bb-factor-box'>7b² = a² ⇒ 7 divides a² ⇒ <b>7 divides a</b> (7 is prime)<br>Dividing a by 7 gives integer quotient c ⇒ <b>a = 7c</b><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why does prime 7 matter?</b> For composite 4, 4 | 6² does NOT mean 4 | 6 — only primes guarantee p | a² ⇒ p | a!</div></div></div>",
            note: "Always write 'since 7 is prime' before concluding 7 divides a and letting a = 7c.",
            speech: "Equation 1 means that 7 divides a squared. Therefore, since 7 is prime, 7 will also divide a. Suppose when we divide a by 7, we get c as a quotient, where c is an integer. So we can write a equals 7 c."
          },
          {
            badge: "Substitute a = 7c & Show 7 Divides b",
            html: "<div class='bb-factor-box'>Put a = 7c in (1): 7b² = (7c)² = 49c²<br>Divide by 7: <b>b² = 7c²</b><br>⇒ 7 divides b² ⇒ <span class='bb-ans-pill'>7 divides b</span></div>",
            note: "Simplify 7b² = 49c² carefully by dividing both sides by 7 first.",
            speech: "Now put the value a equals 7 c in equation 1 and solve. 7 b squared equals 49 c squared. Dividing both sides by 7, we get b squared equals 7 c squared. This shows that 7 divides b squared, so 7 will also divide b."
          },
          {
            badge: "Finding the Contradiction",
            html: "<div class='bb-factor-box'>• Result 1: <b>7 divides a</b> • Result 2: <b>7 divides b</b><br>⇒ a and b share common factor <b>7</b> (other than 1)<br><b>Contradiction!</b> Assumed a and b are co-prime!</div>",
            note: "Both a and b being multiples of 7 directly breaks the co-prime assumption.",
            speech: "We get two results here: 7 divides a, and 7 divides b. Thus, we know that a and b have at least one common factor, and that common factor is 7. Note that we had assumed a and b do not have any common factor other than 1. So the opposite, or contradiction, of our assumption is obtained."
          },
          {
            badge: "Proof Conclusion",
            html: "<div class='bb-factor-box'>Contradiction arose from our <b>incorrect assumption</b> that √7 is rational.</div><div class='bb-sub-ans'><span class='bb-ans-pill'>Hence proved: √7 is irrational ✓</span></div>",
            note: "Close with the exact CBSE concluding sentence stating why our rational assumption failed.",
            speech: "This contradiction has occurred because we made an incorrect, or erroneous, assumption that the square root of 7 is a rational number. Therefore, we have proven that root 7 is an irrational number, because we found a common factor other than 1 in a and b."
          }
        ]
      },
      {
        id: "c1_q35", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        videoUrl: "https://youtu.be/I7V84TTdB7Y?si=aSrU4nZq1vcPhWjP",
        q: "Q35. Sonia takes 18 minutes to drive one round of a circular field, while Ravi takes 12 minutes. Both start together from the same point. After how many minutes will they meet again at the start?",
        ans: "<div class='step-line'><b>Given:</b> Sonia = 18 min/round • Ravi = 12 min/round (same point, same time, same direction).</div><div class='step-line'><b>Why LCM?</b> Sonia returns at multiples of 18 (18, 36, 54, …) and Ravi returns at multiples of 12 (12, 24, 36, 48, …). Their <i>first</i> meeting at the start is the <b>smallest (least) common multiple</b> = <b>LCM(18, 12)</b>.</div><div class='step-line'><b>Prime Factorisation:</b><br>18 = 2 × 9 = 2¹ × 3²<br>12 = 4 × 3 = 2² × 3¹</div><div class='step-line'><b>LCM (greatest powers of all primes):</b> LCM(18, 12) = 2² × 3² = 4 × 9 = <b>36 minutes</b>.<br><i>(Check: in 36 min, Sonia completes 2 rounds and Ravi completes 3 rounds.)</i></div><span class='ans-box'>After 36 minutes</span>",
        teacherNote: "<b>Exam Solving Points (LCM vs HCF):</b><br>• <b>1. Quick Size Trick:</b> If the expected answer must be <b>≥ given numbers</b> (here ≥ 18 min so Sonia finishes at least 1 round), find <b>LCM</b>; if smaller, find HCF.<br>• <b>2. Logical Way:</b> Sonia lands at start at 18, 36, 54… min; Ravi lands at 12, 24, 36… min ⇒ earliest shared time = <b>LCM(18, 12) = 36 min</b>.<br>• <b>3. Power Rule:</b> LCM picks ALL primes with <b>GREATEST</b> powers (2² × 3² = 36), whereas HCF picks ONLY common primes with smallest powers!",
        practice: { q: "If Sonia took 20 min and Ravi took 15 min, when would they meet again?", ans: "LCM(20, 15) = <b>60 minutes</b> (1 hour)." },
        steps: [
          {
            badge: "Given & Quick Trick (LCM or HCF?)",
            html: "<div class='bb-factor-box'>• <b>Sonia:</b> 18 min/round • <b>Ravi:</b> 12 min/round<br>• Same start, same time, same direction<br><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Quick Exam Trick:</b> First meeting cannot happen before Sonia completes 1 round (18 min) ⇒ answer ≥ 18 (bigger) ⇒ find <b>LCM</b>! (Smaller answer ⇒ HCF)</div></div></div>",
            note: "Decide LCM vs HCF first: since meeting together takes ≥ 18 minutes, we must find LCM.",
            speech: "Students, first read what is given. Sonia takes 18 minutes for one full round, and Ravi takes 12 minutes for one full round. Both start from the same point, at the same time, in the same direction. Now, should we find L C M or H C F? Here is a quick trick: their first meeting must be at 18 minutes or more, so the expected answer is bigger than 18 and 12. When the expected answer is bigger, we find L C M."
          },
          {
            badge: "Logical Reason (Multiples of 18 & 12)",
            html: "<div class='bb-factor-box'>• <b>Sonia</b> returns at multiples of 18: <b>18</b>, <b>36</b>, 54, 72… min<br>• <b>Ravi</b> returns at multiples of 12: 12, 24, <b>36</b>, 48… min<br><br>Earliest shared return = <b>Smallest Common Multiple = LCM(18, 12)</b></div>",
            note: "Listing a few multiples immediately builds intuition for why LCM answers 'meet again at start' problems.",
            speech: "Now understand this logically. Sonia completes one round in 18 minutes, the second round in 36 minutes, the third in 54 minutes — all multiples of 18. Ravi completes rounds in 12, 24, 36, and 48 minutes — all multiples of 12. They meet at the starting point at the common multiples of 18 and 12. So their first meeting happens at the smallest common multiple, which is the L C M of 18 and 12."
          },
          {
            badge: "Prime Factorisation of 18 and 12",
            html: "<div class='bb-factor-box'>18 = 2 × 9 = <b>2¹ × 3²</b><br>12 = 4 × 3 = <b>2² × 3¹</b><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Always write exponents:</b> Keeping 2¹ and 3¹ visible prevents missing the highest power in the next step!</div></div></div>",
            note: "Express both numbers in prime-power form before comparing exponents.",
            speech: "Now find the L C M by prime factorisation. 18 equals 2 times 9, which is 2 to the power 1 times 3 squared. 12 equals 4 times 3, which is 2 squared times 3 to the power 1. Notice the only prime factors appearing are 2 and 3."
          },
          {
            badge: "Find LCM (Greatest Powers Rule)",
            html: "<div class='bb-factor-box'>Pick <b>ALL</b> primes with their <b>GREATEST</b> power:<br>• Highest power of 2 = <b>2²</b><br>• Highest power of 3 = <b>3²</b><br>LCM(18, 12) = 2² × 3² = 4 × 9 = <span class='bb-ans-pill'>36 minutes</span></div>",
            note: "Don't mix up LCM and HCF: LCM uses greatest powers (2² × 3²), while HCF uses smallest.",
            speech: "For L C M, we multiply all prime factors using their biggest power. The biggest power of 2 is 2 squared, and the biggest power of 3 is 3 squared. So L C M of 18 and 12 equals 2 squared times 3 squared, which is 4 times 9, equals 36 minutes."
          },
          {
            badge: "Final Answer & Round Verification",
            html: "<div class='bb-factor-box'>• Sonia in 36 min: 36 ÷ 18 = <b>2 full rounds</b><br>• Ravi in 36 min: 36 ÷ 12 = <b>3 full rounds</b><br>Both cross the start line together again!</div><div class='bb-sub-ans'><span class='bb-ans-pill'>After 36 minutes ✓</span></div>",
            note: "Checking integer lap counts (2 rounds & 3 rounds) confirms 36 minutes is 100% right!",
            speech: "Let us double-check: in 36 minutes, Sonia completes 36 divided by 18, which is 2 full rounds, and Ravi completes 36 divided by 12, which is 3 full rounds. Both arrive together at the starting point! So our final answer is: after 36 minutes."
          }
        ]
      },
      {
        id: "c1_q36", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q36. A library has 78 English books, 104 Maths books, and 156 Science books. It wants equal stacks of the same subject with maximum books per stack. Find: (i) books per stack, (ii) total stacks.",
        ans: "<div class='step-line'><b>Given:</b> English = 78 books, Maths = 104 books, Science = 156 books.</div><div class='step-line'><b>Step 1 (Concept):</b> Equal stacks with the <i>maximum</i> books per stack → find <b>HCF(78, 104, 156)</b>.</div><div class='step-line'><b>Step 2 (Prime Factorisation):</b><br>78 = 2 × 3 × 13<br>104 = 2³ × 13<br>156 = 2² × 3 × 13<br>Common prime factors (smallest powers): 2 and 13.<br><b>HCF = 2 × 13 = 26</b> → Maximum <b>26 books per stack</b>.</div><div class='step-line'><b>Step 3 (Stacks per Subject):</b><br>English = 78 ÷ 26 = <b>3 stacks</b><br>Maths = 104 ÷ 26 = <b>4 stacks</b><br>Science = 156 ÷ 26 = <b>6 stacks</b></div><div class='step-line'><b>Step 4 (Total Stacks):</b> 3 + 4 + 6 = <b>13 stacks</b>.<br><i>Check:</i> 13 × 26 = 338 = 78 + 104 + 156 ✓.</div><span class='ans-box'>(i) 26 books per stack • (ii) 13 total stacks</span>",
        visualHtml: "<div class='cs-stack-board'><div class='cs-stack-title'>Real-Life Case-Study Illustration (26 books in every stack)</div><div class='cs-stack-row'><div class='cs-stack-lbl eng'>English<small>78 books • 3 stacks</small></div><div class='cs-stack-items'><span class='cs-book eng'><b>26</b><small>Stack 1</small></span><span class='cs-book eng'><b>26</b><small>Stack 2</small></span><span class='cs-book eng'><b>26</b><small>Stack 3</small></span></div></div><div class='cs-stack-row'><div class='cs-stack-lbl mat'>Maths<small>104 books • 4 stacks</small></div><div class='cs-stack-items'><span class='cs-book mat'><b>26</b><small>Stack 1</small></span><span class='cs-book mat'><b>26</b><small>Stack 2</small></span><span class='cs-book mat'><b>26</b><small>Stack 3</small></span><span class='cs-book mat'><b>26</b><small>Stack 4</small></span></div></div><div class='cs-stack-row'><div class='cs-stack-lbl sci'>Science<small>156 books • 6 stacks</small></div><div class='cs-stack-items'><span class='cs-book sci'><b>26</b><small>S1</small></span><span class='cs-book sci'><b>26</b><small>S2</small></span><span class='cs-book sci'><b>26</b><small>S3</small></span><span class='cs-book sci'><b>26</b><small>S4</small></span><span class='cs-book sci'><b>26</b><small>S5</small></span><span class='cs-book sci'><b>26</b><small>S6</small></span></div></div><div class='cs-stack-foot'>Total: 3 + 4 + 6 = <b>13 equal stacks</b> × 26 books = <b>338 books</b> ✓</div></div>",
        teacherNote: "Two-part Case Studies often ask for BOTH the HCF (maximum size per group) AND the sum of quotients (total number of groups). Always verify: total groups × HCF = sum of given quantities (13 × 26 = 338 = 78 + 104 + 156)!",
        practice: {
          q: "A shop has 48 apples, 72 oranges, and 96 mangoes. The shopkeeper wants to pack them into equal-sized boxes, keeping each fruit separately.<br>Find: (1) Maximum fruits in each box. (2) Total number of boxes.",
          ans: "48 = 2⁴ × 3, 72 = 2³ × 3², 96 = 2⁵ × 3 ⇒ HCF = 2³ × 3 = <b>24 fruits per box</b>.<br>Boxes = 48/24 + 72/24 + 96/24 = 2 + 3 + 4 = <b>9 boxes</b>. (Check: 9 × 24 = 216 = 48 + 72 + 96 ✓)"
        },
        steps: [
          {
            badge: "Understand the question",
            html: "<div>• English books = <b>78</b><br>• Maths books = <b>104</b><br>• Science books = <b>156</b><br>Arrange each subject separately in equal stacks with the <b>maximum</b> books per stack ⇒ use <b>HCF (Highest Common Factor)</b>.</div>",
            note: "Students, first let us understand the question. The library has three different types of books: English, Maths and Science. We need to arrange each subject separately into equal-sized stacks. Every stack must contain the same maximum number of books. So, which mathematical concept should we use? Yes! We should use HCF, which means Highest Common Factor.",
            speech: "Students, first let us understand the question. The library has three different types of books: English, Maths and Science. We need to arrange each subject separately into equal-sized stacks. Every stack must contain the same maximum number of books. So, which mathematical concept should we use? Yes! We should use H C F, which means Highest Common Factor."
          },
          {
            badge: "Find the HCF",
            html: "<div class='bb-factor-box'>78 = <b>2</b> × 3 × <b>13</b><br>104 = <b>2³</b> × <b>13</b><br>156 = <b>2²</b> × 3 × <b>13</b></div><div style='margin-top:8px;'>Common prime factors (smallest powers): <b>2</b> and <b>13</b><br>HCF = 2 × 13 = <span class='bb-ans-pill'>HCF = 26</span></div>",
            note: "Now students, look carefully at the prime factors. We need to identify the factors common to all three numbers. The common factors are 2 and 13. For HCF, we take the smallest power of each common prime factor. Therefore, HCF = 2 × 13 = 26. So, the maximum number of books in each stack is 26.",
            speech: "Now students, look carefully at the prime factors of 78, 104, and 156. 78 equals 2 multiplied by 3 multiplied by 13. 104 equals 2 cubed multiplied by 13. 156 equals 2 squared multiplied by 3 multiplied by 13. We need to identify the factors common to all three numbers. The common factors are 2 and 13. For H C F, we take the smallest power of each common prime factor. Therefore, H C F equals 2 multiplied by 13, equals 26. So, the maximum number of books in each stack is 26."
          },
          {
            badge: "Find the number of stacks",
            html: "<div>• English: 78 ÷ 26 = <b>3 stacks</b><br>• Maths: 104 ÷ 26 = <b>4 stacks</b><br>• Science: 156 ÷ 26 = <b>6 stacks</b></div>",
            note: "Students, we have found that each stack contains 26 books. Now divide the number of books in each subject by 26. English gives 3 stacks. Maths gives 4 stacks. Science gives 6 stacks.",
            speech: "Students, we have found that each stack contains 26 books. Now divide the number of books in each subject by 26. English: 78 divided by 26 gives 3 stacks. Maths: 104 divided by 26 gives 4 stacks. Science: 156 divided by 26 gives 6 stacks."
          },
          {
            badge: "Total number of stacks & Final Answer",
            html: "<div>Total stacks = 3 + 4 + 6 = <span class='bb-ans-pill'>13 stacks</span></div><div style='margin-top:8px;'><b>Final Answer:</b><br>(i) Books per stack = <b>26</b><br>(ii) Total number of stacks = <b>13</b></div>",
            note: "Add all the stacks together: 3 + 4 + 6 = 13 stacks. Final answer: 26 books per stack and 13 total stacks. Quick check: 13 × 26 = 338, which equals 78 + 104 + 156.",
            speech: "Now add all the stacks together: 3 plus 4 plus 6 equals 13 stacks. Final answer: part 1, books per stack equals 26. Part 2, total number of stacks equals 13. Quick check: 13 multiplied by 26 equals 338, which matches 78 plus 104 plus 156."
          },
          {
            badge: "Visual understanding (Book Stacks)",
            html: "<div class='cs-stack-board dark-bb'><div class='cs-stack-row'><div class='cs-stack-lbl eng'>English<small>78 books</small></div><div class='cs-stack-items'><span class='cs-book eng'><b>26</b><small>Stack 1</small></span><span class='cs-book eng'><b>26</b><small>Stack 2</small></span><span class='cs-book eng'><b>26</b><small>Stack 3</small></span></div></div><div class='cs-stack-row'><div class='cs-stack-lbl mat'>Maths<small>104 books</small></div><div class='cs-stack-items'><span class='cs-book mat'><b>26</b><small>Stack 1</small></span><span class='cs-book mat'><b>26</b><small>Stack 2</small></span><span class='cs-book mat'><b>26</b><small>Stack 3</small></span><span class='cs-book mat'><b>26</b><small>Stack 4</small></span></div></div><div class='cs-stack-row'><div class='cs-stack-lbl sci'>Science<small>156 books</small></div><div class='cs-stack-items'><span class='cs-book sci'><b>26</b><small>S1</small></span><span class='cs-book sci'><b>26</b><small>S2</small></span><span class='cs-book sci'><b>26</b><small>S3</small></span><span class='cs-book sci'><b>26</b><small>S4</small></span><span class='cs-book sci'><b>26</b><small>S5</small></span><span class='cs-book sci'><b>26</b><small>S6</small></span></div></div><div class='cs-stack-foot'>Every stack contains exactly <b>26 books</b> • Total = <b>13 stacks</b></div></div>",
            speech: "Look at the visual stacks on the board. English has 3 stacks of 26 books each. Maths has 4 stacks of 26 books each. Science has 6 stacks of 26 books each. Every single stack contains exactly 26 books, giving 13 stacks in total."
          }
        ]
      },
      {
        id: "c1_q37", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Proof)", level: "standard",
        q: "Q37. Prove that 2√3 - 5 is irrational (given √3 is irrational).",
        ans: "<div class='step-line'>Assume 2√3 - 5 = r (rational).<br>2√3 = r + 5 ⇒ <b>√3 = (r + 5) / 2</b>.</div><div class='step-line'>RHS is rational (since r, 5, 2 are rational), contradicting that √3 is irrational.</div><span class='ans-box'>Hence proved: 2√3 - 5 is irrational</span>",
        teacherNote: "Adding 5 first then dividing by 2 isolates √3 cleanly without introducing any negative signs.",
        practice: { q: "Prove that 6 + √2 is irrational (given √2 is irrational).", ans: "√2 = r - 6 (rational) → contradiction ⇒ <b>6 + √2 is irrational</b>." },
        steps: [{ badge: "Isolate √3", html: "√3 = (r + 5)/2" }, { badge: "Contradiction", html: "RHS rational ≠ √3 irrational ✓" }]
      },
      {
        id: "c1_q38", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q38. Three friends walk together with step lengths 63 cm, 70 cm, and 77 cm. What is the minimum distance each should cover so all cover it in complete steps?",
        ans: "<div class='step-line'>Find LCM(63, 70, 77):<br>63 = 3² × 7; 70 = 2 × 5 × 7; 77 = 7 × 11.</div><div class='step-line'>LCM = 2 × 3² × 5 × 7 × 11 = 90 × 77 = <b>6930 cm</b> (= <b>69.3 m</b>).</div><span class='ans-box'>6930 cm (69.3 m)</span>",
        teacherNote: "Grouping 2 × 5 = 10 with 3² = 9 gives 90 × 77 = 6930 instantaneously! Converting to metres (69.3 m) is great presentation.",
        practice: { q: "Three step lengths are 40 cm, 42 cm, and 45 cm. Find the minimum common distance.", ans: "LCM = 2³ × 3² × 5 × 7 = <b>2520 cm (25.2 m)</b>." },
        steps: [{ badge: "Factorise", html: "63=3²×7, 70=2×5×7, 77=7×11" }, { badge: "LCM", html: "<b>6930 cm = 69.3 m</b>" }]
      },
      {
        id: "c1_q39", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q39. A rectangular courtyard is 18 m 72 cm long and 13 m 20 cm broad. It is to be paved with square tiles of the same size. Find the largest possible tile size and the least number of tiles required.",
        ans: "<div class='step-line'>Convert to cm: L = 1872 cm, B = 1320 cm.<br>1872 = 2⁴ × 3² × 13; 1320 = 2³ × 3 × 5 × 11.</div><div class='step-line'>Tile side = HCF(1872, 1320) = 2³ × 3 = <b>24 cm</b>.</div><div class='step-line'>Number of tiles = (1872 × 1320) / (24 × 24) = 78 × 55 = <b>4290 tiles</b>.</div><span class='ans-box'>Tile side = 24 cm • 4290 tiles</span>",
        teacherNote: "To get the LEAST number of square tiles, make each tile as <b>LARGE</b> as possible (HCF)! Divide each dimension separately by 24: 78 × 55 = 4290.",
        practice: { q: "Find the largest square tile to pave a 12 m × 8 m floor and number of tiles needed.", ans: "Tile = HCF(12, 8) = <b>4 m</b>; tiles = 3 × 2 = <b>6 tiles</b>." },
        steps: [{ badge: "Convert & HCF", html: "HCF(1872, 1320) = <b>24 cm</b>" }, { badge: "Count Tiles", html: "78 × 55 = <b>4290 tiles</b>" }]
      },
      {
        id: "c1_q40", part: "PART D – 4 MARK PROOF & CASE STUDY QUESTIONS", marks: 4, type: "4 Marks", level: "both",
        q: "Q40. Prove that √2 + √5 is an irrational number.",
        ans: "<div class='step-line'>Assume √2 + √5 = r (rational). Square both sides:</div><div class='step-line'>2 + 5 + 2√10 = r² ⇒ 2√10 = r² - 7 ⇒ <b>√10 = (r² - 7) / 2</b>.</div><div class='step-line'>RHS is rational, so √10 must be rational. Wait — √10 is irrational (since 10 = 2 × 5 has no squared prime factor)! Contradiction.</div><span class='ans-box'>Hence proved: √2 + √5 is irrational</span>",
        teacherNote: "For a <b>sum of two roots</b> (√a + √b), isolate one root or square once so you end up with a single root √(ab) equal to a rational expression!",
        practice: { q: "Prove that √2 + √3 is irrational.", ans: "Square: 5 + 2√6 = r² ⇒ √6 = (r² - 5)/2 (rational) → contradicts √6 irrational ✓." },
        steps: [{ badge: "Square Both Sides", html: "7 + 2√10 = r²" }, { badge: "Isolate √10", html: "√10 = (r² - 7)/2 (rational)" }, { badge: "Contradiction", html: "√10 is irrational ⇒ <b>√2 + √5 is irrational</b> ✓" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c1_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. Prove that for any two positive primes p and q, √p + √q is irrational.",
        ans: "<div class='step-line'>Assume √p + √q = r (rational). Then √q = r - √p.</div><div class='step-line'>Square both sides: q = r² - 2r√p + p ⇒ 2r√p = r² + p - q.</div><div class='step-line'>Note r = √p + √q &gt; 0, so r ≠ 0. Thus <b>√p = (r² + p - q) / (2r)</b>.</div><div class='step-line'>RHS is rational, contradicting that √p is irrational (since p is prime).</div><span class='ans-box'>Hence proved: √p + √q is irrational</span>",
        teacherNote: "Moving √p first avoids even having to prove √(pq) is irrational separately! Remember to state <b>r ≠ 0</b> before dividing by 2r.",
        practice: { q: "Why is r ≠ 0 guaranteed in this proof?", ans: "Because √p &gt; 0 and √q &gt; 0, so their sum r is strictly positive." },
        steps: [{ badge: "Rearrange", html: "√q = r - √p" }, { badge: "Square & Isolate √p", html: "√p = (r² + p - q) / (2r)" }, { badge: "Contradiction", html: "RHS rational, √p irrational ✓" }]
      },
      {
        id: "c1_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q42. Find the smallest number which when increased by 17 is exactly divisible by both 520 and 468.",
        ans: "<div class='step-line'>520 = 2³ × 5 × 13; 468 = 2² × 3² × 13.<br>LCM(520, 468) = 2³ × 3² × 5 × 13 = 8 × 9 × 65 = <b>4680</b>.</div><div class='step-line'>Required number = LCM - 17 = 4680 - 17 = <b>4663</b>.</div><span class='ans-box'>4663</span>",
        teacherNote: "Tricky wording! 'Increased by 17 gives a multiple of LCM' means <b>n + 17 = LCM ⇒ n = LCM - 17</b>. Always check: 4663 + 17 = 4680 ✓!",
        practice: { q: "Find the smallest number which when decreased by 7 is divisible by 12, 16, and 18.", ans: "LCM(12, 16, 18) = 144 ⇒ 144 + 7 = <b>151</b>." },
        steps: [{ badge: "Find LCM", html: "LCM(520, 468) = 4680" }, { badge: "Subtract 17", html: "4680 - 17 = <b>4663</b>" }]
      },
      {
        id: "c1_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. Explain why 3 × 5 × 7 + 7 is a composite number, and find its prime factorisation.",
        ans: "<div class='step-line'>3 × 5 × 7 + 7 = 7 × (3 × 5 + 1) = 7 × 16 = <b>2⁴ × 7</b>.</div><div class='step-line'>It has prime factors 2 and 7 (total factors = 5 × 2 = 10 &gt; 2), so it is composite.</div><span class='ans-box'>2⁴ × 7 (Composite)</span>",
        teacherNote: "Bonus formula for MCQs: if N = pᵃ · qᵇ, total positive factors = <b>(a + 1)(b + 1)</b>! For 2⁴ × 7¹, factors = 5 × 2 = 10.",
        practice: { q: "How many positive factors does 72 = 2³ × 3² have?", ans: "(3 + 1)(2 + 1) = 4 × 3 = <b>12 factors</b>." },
        steps: [{ badge: "Factor 7", html: "7(15 + 1) = 7 × 16 = 2⁴ × 7" }, { badge: "Conclude", html: "Composite number ✓" }]
      },
      {
        id: "c1_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q44. If p is a prime number and p divides a², prove why p must divide a (for any positive integer a) using the Fundamental Theorem of Arithmetic.",
        ans: "<div class='step-line'>Let the unique prime factorisation of a be: a = p₁ p₂ ... pₙ.</div><div class='step-line'>Then a² = (p₁ p₂ ... pₙ)² = p₁² p₂² ... pₙ².</div><div class='step-line'>Since p divides a² and p is prime, by the <b>uniqueness of FTA</b>, p must be one of the primes p₁, p₂, ..., pₙ. Therefore <b>p divides a</b>.</div><span class='ans-box'>Proved via uniqueness of FTA</span>",
        teacherNote: "Squaring a number NEVER introduces any new prime factor — it only doubles the exponent of every prime already present!",
        practice: { q: "If a = 2 × 3² × 5, write the prime factorisation of a² and verify no new primes appear.", ans: "a² = <b>2² × 3⁴ × 5²</b> (same primes: 2, 3, 5)." },
        steps: [{ badge: "Factorise a & a²", html: "a = p₁p₂…pₙ ⇒ a² = p₁²p₂²…pₙ²" }, { badge: "FTA Uniqueness", html: "Prime p ∈ {p₁…pₙ} ⇒ <b>p divides a</b> ✓" }]
      },
      {
        id: "c1_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> The product of two consecutive positive integers is always divisible by 2.<br><b>Reason (R):</b> Out of any two consecutive integers, exactly one is always even.",
        ans: "<div class='step-line'>Assertion (A) is <b>TRUE</b> (e.g., 3×4 = 12, 7×8 = 56).</div><div class='step-line'>Reason (R) is <b>TRUE</b>, and it directly explains why the product always contains factor 2.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "In fact, the product of any <b>3 consecutive integers</b> is always divisible by 3! = <b>6</b> (one multiple of 3 and at least one even).",
        practice: { q: "Check if 11 × 12 × 13 is divisible by 6.", ans: "11 × 12 × 13 = 1716; 1716 ÷ 6 = 286 (exact) ⇒ <b>Yes</b>." },
        steps: [{ badge: "Check A & R", html: "Both statements are true." }, { badge: "Link", html: "R directly explains A." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c1_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. Using the Fundamental Theorem of Arithmetic (prime factorisation), find the HCF and LCM of 144, 180, and 360. Also verify that HCF(144, 360) × LCM(144, 360) = 144 × 360, and show whether the same product rule holds for all three numbers together.",
        ans: "<div class='step-line'><b>Step 1 (Prime Factorisation):</b><br>144 = 2⁴ × 3² (since 16 × 9 = 144)<br>180 = 2² × 3² × 5 (since 4 × 9 × 5 = 180)<br>360 = 2³ × 3² × 5 (since 8 × 9 × 5 = 360)</div><div class='step-line'><b>Step 2 (HCF of 144, 180, 360):</b> Take smallest power of each <i>common</i> prime (2 and 3):<br>HCF = 2² × 3² = 4 × 9 = <b>36</b>.</div><div class='step-line'><b>Step 3 (LCM of 144, 180, 360):</b> Take greatest power of <i>all</i> primes (2, 3, and 5):<br>LCM = 2⁴ × 3² × 5 = 16 × 9 × 5 = <b>720</b>.</div><div class='step-line'><b>Step 4 (Verify 2-Number Rule for 144 &amp; 360):</b><br>HCF(144, 360) = 2³ × 3² = 72; LCM(144, 360) = 2⁴ × 3² × 5 = 720.<br>LHS = 72 × 720 = <b>51,840</b>.<br>RHS = 144 × 360 = <b>51,840</b> ⇒ LHS = RHS ✓.</div><div class='step-line'><b>Step 5 (Check 3-Number Product Rule):</b><br>HCF × LCM = 36 × 720 = <b>25,920</b>.<br>144 × 180 × 360 = <b>9,331,200</b> ≠ 25,920.<br>Hence HCF × LCM ≠ a × b × c for three numbers.</div><span class='ans-box'>HCF = 36, LCM = 720 • 2-number rule verified (51,840) • 3-number rule fails</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 285' xmlns='http://www.w3.org/2000/svg'><rect x='2' y='2' width='456' height='281' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='230' y='23' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a' text-anchor='middle'>Factor Tree of 360 (Prime Factorisation)</text><line x1='230' y1='48' x2='135' y2='105' stroke='#0f172a' stroke-width='2'/><line x1='230' y1='48' x2='345' y2='105' stroke='#0f172a' stroke-width='2'/><line x1='135' y1='105' x2='80' y2='165' stroke='#0f172a' stroke-width='2'/><line x1='135' y1='105' x2='195' y2='165' stroke='#0f172a' stroke-width='2'/><line x1='345' y1='105' x2='305' y2='165' stroke='#0f172a' stroke-width='2'/><line x1='345' y1='105' x2='385' y2='165' stroke='#0f172a' stroke-width='2'/><line x1='80' y1='165' x2='48' y2='222' stroke='#0f172a' stroke-width='2'/><line x1='80' y1='165' x2='112' y2='222' stroke='#0f172a' stroke-width='2'/><line x1='195' y1='165' x2='163' y2='222' stroke='#0f172a' stroke-width='2'/><line x1='195' y1='165' x2='227' y2='222' stroke='#0f172a' stroke-width='2'/><circle cx='230' cy='48' r='21' fill='#dbeafe' stroke='#0f172a' stroke-width='2'/><text x='230' y='53' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a' text-anchor='middle'>360</text><circle cx='135' cy='105' r='19' fill='#e0f2fe' stroke='#0f172a' stroke-width='2'/><text x='135' y='110' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>36</text><circle cx='345' cy='105' r='19' fill='#e0f2fe' stroke='#0f172a' stroke-width='2'/><text x='345' y='110' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>10</text><circle cx='80' cy='165' r='17' fill='#e0f2fe' stroke='#0f172a' stroke-width='2'/><text x='80' y='170' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>4</text><circle cx='195' cy='165' r='17' fill='#e0f2fe' stroke='#0f172a' stroke-width='2'/><text x='195' y='170' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>9</text><circle cx='305' cy='165' r='17' fill='#dcfce7' stroke='#15803d' stroke-width='2.4'/><text x='305' y='170' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#14532d' text-anchor='middle'>2</text><circle cx='385' cy='165' r='17' fill='#dcfce7' stroke='#15803d' stroke-width='2.4'/><text x='385' y='170' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#14532d' text-anchor='middle'>5</text><circle cx='48' cy='222' r='17' fill='#dcfce7' stroke='#15803d' stroke-width='2.4'/><text x='48' y='227' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#14532d' text-anchor='middle'>2</text><circle cx='112' cy='222' r='17' fill='#dcfce7' stroke='#15803d' stroke-width='2.4'/><text x='112' y='227' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#14532d' text-anchor='middle'>2</text><circle cx='163' cy='222' r='17' fill='#dcfce7' stroke='#15803d' stroke-width='2.4'/><text x='163' y='227' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#14532d' text-anchor='middle'>3</text><circle cx='227' cy='222' r='17' fill='#dcfce7' stroke='#15803d' stroke-width='2.4'/><text x='227' y='227' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#14532d' text-anchor='middle'>3</text><circle cx='295' cy='222' r='7' fill='#dcfce7' stroke='#15803d' stroke-width='1.8'/><text x='308' y='226' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#14532d'>Prime factor (stop splitting)</text><rect x='65' y='250' width='330' height='24' rx='12' fill='#0f172a'/><text x='230' y='266' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#fef08a' text-anchor='middle'>360 = 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5</text></svg><div class='diagram-cap'>Green circles mark prime factors where branching stops — unique by the Fundamental Theorem of Arithmetic.</div></div>",
        teacherNote: "CBSE loves checking whether students remember the <b>2-number limit</b> of HCF × LCM = Product! Also notice the quick factorisation trick: 360 = 36 × 10 = (4 × 9) × (2 × 5) = 2³ × 3² × 5.",
        practice: { q: "Find the HCF and LCM of 72, 108, and 180 by prime factorisation, and verify HCF(72, 108) × LCM(72, 108) = 72 × 108.", ans: "72 = 2³×3², 108 = 2²×3³, 180 = 2²×3²×5 ⇒ <b>HCF = 36, LCM = 1080</b>.<br>For 72 &amp; 108: HCF = 36, LCM = 216 ⇒ 36 × 216 = <b>7776</b> = 72 × 108 ✓." },
        steps: [
          {
            badge: "Step 1: Prime Factorisation",
            html: "<div class='bb-factor-box'>144 = 16 × 9 = <b>2⁴ × 3²</b><br>180 = 4 × 9 × 5 = <b>2² × 3² × 5</b><br>360 = 8 × 9 × 5 = <b>2³ × 3² × 5</b></div>",
            note: "Break each number cleanly into prime powers. Notice 144 has no factor of 5, while 180 and 360 share all three primes 2, 3, and 5.",
            speech: "Students, first write the prime factorisation of all three numbers. 144 equals 2 to the power 4 times 3 squared. 180 equals 2 squared times 3 squared times 5. And 360 equals 2 cubed times 3 squared times 5."
          },
          {
            badge: "Step 2: Find HCF and LCM",
            html: "<div class='bb-factor-box'><b>Common primes</b> (smallest powers): 2² and 3²<br>HCF = 4 × 9 = <span class='bb-ans-pill'>HCF = 36</span><br><br><b>All primes</b> (greatest powers): 2⁴, 3², and 5¹<br>LCM = 16 × 9 × 5 = <span class='bb-ans-pill'>LCM = 720</span></div>",
            note: "For HCF pick minimum exponents of common primes only (5 is excluded). For LCM pick maximum exponents of every prime appearing in any number.",
            speech: "For H C F, take the smallest powers of only the common primes, 2 and 3. So H C F equals 2 squared times 3 squared, which is 4 times 9, equals 36. For L C M, take the greatest powers of all primes involved: 2 to the power 4 times 3 squared times 5, which is 16 times 9 times 5, equals 720."
          },
          {
            badge: "Step 3: Verify 2-Number Rule (144 & 360)",
            html: "<div class='bb-factor-box'>HCF(144, 360) = 2³ × 3² = <b>72</b><br>LCM(144, 360) = 2⁴ × 3² × 5 = <b>720</b><br>LHS: 72 × 720 = <b>51,840</b><br>RHS: 144 × 360 = <b>51,840</b></div><div class='bb-sub-ans'>LHS = RHS = 51,840 ✓ (Rule holds for 2 numbers!)</div>",
            note: "Check carefully: HCF of just 144 and 360 is 72 (not 36!). Multiplying 72 × 720 gives 51,840, matching 144 × 360 exactly.",
            speech: "Now check the product rule for the two numbers 144 and 360. Their H C F is 2 cubed times 3 squared, equals 72, and their L C M is 720. Left-hand side: 72 times 720 equals 51,840. Right-hand side: 144 times 360 also equals 51,840. Both sides match!"
          },
          {
            badge: "Step 4: Check 3-Number Rule & Final Answer",
            html: "<div class='bb-factor-box'>HCF × LCM = 36 × 720 = <b>25,920</b><br>144 × 180 × 360 = <b>9,331,200</b><br>25,920 ≠ 9,331,200</div><div class='bb-sub-ans'>Final: HCF = 36 • LCM = 720 • 3-number product rule does NOT hold.</div>",
            note: "Always warn yourself in exams: HCF × LCM = Product holds ONLY for two positive integers, never directly for three numbers.",
            speech: "Finally, test all three numbers together. H C F times L C M is 36 times 720, equals 25,920. Whereas 144 times 180 times 360 equals 9,331,200. Clearly they are not equal, confirming that the product rule does not hold for three numbers."
          }
        ]
      },
      {
        id: "c1_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. A sports academy has 312 footballs, 260 basketballs, and 156 volleyballs. The coach wants to pack them into identical boxes so that each box holds only one kind of ball and has the maximum possible number of balls.<br>(i) Find the maximum number of balls in each box.<br>(ii) Find the number of boxes required for each sport and the total number of boxes.<br>(iii) During practice, three whistles blow every 12, 15, and 20 minutes respectively. If all three blow together at 7:00 AM, when will they blow together next?",
        ans: "<div class='step-line'><b>(i) Maximum balls per box → HCF(312, 260, 156):</b><br>312 = 2³ × 3 × 13<br>260 = 2² × 5 × 13<br>156 = 2² × 3 × 13<br>Common primes (smallest powers): 2² × 13 = 4 × 13 = <b>52 balls per box</b>.</div><div class='step-line'><b>(ii) Boxes per sport &amp; Total boxes:</b><br>Footballs = 312 ÷ 52 = <b>6 boxes</b><br>Basketballs = 260 ÷ 52 = <b>5 boxes</b><br>Volleyballs = 156 ÷ 52 = <b>3 boxes</b><br>Total boxes = 6 + 5 + 3 = <b>14 boxes</b>. (Check: 14 × 52 = 728 = 312 + 260 + 156 ✓)</div><div class='step-line'><b>(iii) Next simultaneous whistle → LCM(12, 15, 20):</b><br>12 = 2² × 3, 15 = 3 × 5, 20 = 2² × 5.<br>LCM = 2² × 3 × 5 = <b>60 minutes = 1 hour</b>.<br>7:00 AM + 1 hour = <b>8:00 AM</b>.</div><span class='ans-box'>(i) 52 balls/box • (ii) 6, 5, 3 (14 total) • (iii) 8:00 AM</span>",
        teacherNote: "Super smart 5-mark synthesis question: <b>'maximum equal packing' → HCF</b>, while <b>'next time together' → LCM</b>. Always cross-check packing totals: Total boxes × HCF = Total items (14 × 52 = 728 ✓)!",
        practice: { q: "A florist has 120 roses, 168 lilies, and 216 marigolds to pack into identical single-flower bouquets of maximum size. Find max flowers per bouquet and total bouquets.", ans: "120 = 2³×3×5, 168 = 2³×3×7, 216 = 2³×3³ ⇒ HCF = <b>24 flowers/bouquet</b>.<br>Bouquets = 5 + 7 + 9 = <b>21 bouquets</b> (21 × 24 = 504 = 120 + 168 + 216 ✓)." },
        steps: [
          {
            badge: "Step 1: Choose HCF vs LCM",
            html: "<div class='bb-factor-box'>• Parts (i) &amp; (ii): Equal boxes, <b>maximum</b> balls per box ⇒ use <b>HCF</b><br>• Part (iii): Blowing <b>together again</b> ⇒ use <b>LCM</b></div>",
            note: "Before calculating anything, identify the right tool for each part: maximum equal division always means HCF, and repeating intervals meeting together always means LCM.",
            speech: "First students, decide which concept fits each part. For equal boxes with the maximum number of balls, we use H C F. For three whistles blowing together again, we use L C M."
          },
          {
            badge: "Step 2: Find HCF(312, 260, 156)",
            html: "<div class='bb-factor-box'>312 = <b>2³</b> × 3 × <b>13</b><br>260 = <b>2²</b> × 5 × <b>13</b><br>156 = <b>2²</b> × 3 × <b>13</b><br>HCF = 2² × 13 = 4 × 13 = <span class='bb-ans-pill'>52 balls/box</span></div>",
            note: "Notice 13 divides all three quantities cleanly! Smallest power of 2 is 2², smallest power of 13 is 13¹, so HCF = 52.",
            speech: "Factorise each count: 312 equals 2 cubed times 3 times 13. 260 equals 2 squared times 5 times 13. 156 equals 2 squared times 3 times 13. Taking smallest powers of the common primes 2 and 13 gives H C F equal to 4 times 13, which is 52 balls per box."
          },
          {
            badge: "Step 3: Count Boxes & Check Sum",
            html: "<div class='bb-factor-box'>• Footballs: 312 ÷ 52 = <b>6 boxes</b><br>• Basketballs: 260 ÷ 52 = <b>5 boxes</b><br>• Volleyballs: 156 ÷ 52 = <b>3 boxes</b><br>Total = 6 + 5 + 3 = <span class='bb-ans-pill'>14 boxes</span></div><div class='bb-sub-ans'>Check: 14 × 52 = 728 = 312 + 260 + 156 ✓</div>",
            note: "Always verify that total boxes multiplied by balls per box equals the sum of all balls.",
            speech: "Now divide each count by 52. Footballs need 6 boxes, basketballs need 5 boxes, and volleyballs need 3 boxes. Adding them gives 14 boxes in total. Quick check: 14 times 52 equals 728, matching 312 plus 260 plus 156."
          },
          {
            badge: "Step 4: Find Next Whistle Time (LCM)",
            html: "<div class='bb-factor-box'>12 = 2² × 3 • 15 = 3 × 5 • 20 = 2² × 5<br>LCM = 2² × 3 × 5 = <b>60 min = 1 hour</b><br>7:00 AM + 1 hour = <span class='bb-ans-pill'>8:00 AM</span></div><div class='bb-sub-ans'>Final: (i) 52 balls • (ii) 6, 5, 3 (14 boxes) • (iii) 8:00 AM</div>",
            note: "Adding the 60-minute LCM to 7:00 AM gives 8:00 AM — remember to write AM clearly in board exams!",
            speech: "For part 3, find the L C M of 12, 15, and 20. Taking greatest powers gives 2 squared times 3 times 5, which is 60 minutes, or 1 hour. Adding 1 hour to 7 A M, all three whistles will blow together again at 8 A M."
          }
        ]
      },
      {
        id: "c1_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. (i) Prove that √11 is an irrational number.<br>(ii) Using part (i), prove that 4 - 3√11 is an irrational number.<br>(iii) Check whether (√11 + 2)(√11 - 2) is rational or irrational, giving proper justification.",
        ans: "<div class='step-line'><b>(i) Proof that √11 is irrational:</b><br>Suppose √11 is rational. Then √11 = a/b, where a and b are <b>coprime integers</b> and b ≠ 0.<br>Squaring both sides: 11 = a²/b² ⇒ <b>a² = 11b²</b> ... (1).<br>Thus 11 divides a². Since 11 is prime (by uniqueness of FTA), <b>11 divides a</b>.<br>Let a = 11k for some integer k. Substituting in (1):<br>(11k)² = 11b² ⇒ 121k² = 11b² ⇒ <b>b² = 11k²</b>.<br>Thus 11 divides b² ⇒ <b>11 divides b</b> (since 11 is prime).<br>Hence 11 is a common factor of both a and b, contradicting our assumption that a and b are coprime.<br>Therefore, <b>√11 is irrational</b>.</div><div class='step-line'><b>(ii) Proof that 4 - 3√11 is irrational:</b><br>Assume 4 - 3√11 = r, where r is rational.<br>Rearranging: 3√11 = 4 - r ⇒ <b>√11 = (4 - r) / 3</b>.<br>Since 4, r, and 3 are rational (and 3 ≠ 0), (4 - r)/3 is rational ⇒ √11 is rational, contradicting part (i).<br>Therefore, <b>4 - 3√11 is irrational</b>.</div><div class='step-line'><b>(iii) Nature of (√11 + 2)(√11 - 2):</b><br>Using (x + y)(x - y) = x² - y²:<br>(√11 + 2)(√11 - 2) = (√11)² - 2² = 11 - 4 = <b>7 = 7/1</b>.<br>Since 7 can be written as p/q with integers p = 7, q = 1 ≠ 0, it is a <b>rational number</b>.</div><span class='ans-box'>(i) √11 irrational • (ii) 4 - 3√11 irrational • (iii) Rational (value = 7)</span>",
        teacherNote: "Standard 041 5-mark Board favourite! Notice the crucial contrast in part (iii): multiplying two irrational conjugates can eliminate the square root and produce a <b>rational</b> integer!",
        practice: { q: "Prove that √13 is irrational, deduce that 5 + 2√13 is irrational, and check whether (√13 + 3)(√13 - 3) is rational.", ans: "Follow the exact contradiction proof with 13 (169k² = 13b² ⇒ b² = 13k²). Then √13 = (r - 5)/2 gives contradiction. Finally (√13 + 3)(√13 - 3) = 13 - 9 = <b>4 (Rational)</b>." },
        steps: [
          {
            badge: "Step 1: Assume √11 Rational & Show 11 | a",
            html: "<div class='bb-factor-box'>Assume √11 = a/b (a, b <b>coprime</b>, b ≠ 0)<br>Square: 11 = a²/b² ⇒ <b>a² = 11b²</b><br>11 divides a² ⇒ (11 is prime) ⇒ <b>11 divides a</b></div>",
            note: "Always explicitly state that a and b are coprime integers with b ≠ 0 — CBSE awards a full mark for the opening setup and prime-divisibility reason.",
            speech: "Assume to the contrary that root 11 is rational, so root 11 equals a by b where a and b are coprime integers and b is not zero. Squaring gives a squared equals 11 b squared. Since 11 divides a squared and 11 is prime, 11 must divide a."
          },
          {
            badge: "Step 2: Show 11 | b & Contradiction",
            html: "<div class='bb-factor-box'>Put a = 11k ⇒ (11k)² = 11b²<br>121k² = 11b² ⇒ <b>b² = 11k²</b><br>11 divides b² ⇒ <b>11 divides b</b></div><div class='bb-sub-ans'>Common factor 11 contradicts coprimality ⇒ √11 is irrational ✓</div>",
            note: "Don't forget 11² = 121! Dividing 121k² = 11b² by 11 cleanly yields b² = 11k², completing the contradiction.",
            speech: "Put a equal to 11 k. Substituting gives 121 k squared equals 11 b squared, so b squared equals 11 k squared. Hence 11 divides b squared, which means 11 also divides b. So a and b share a common factor 11, contradicting that they are coprime. Therefore root 11 is irrational."
          },
          {
            badge: "Step 3: Deduce 4 - 3√11 is Irrational",
            html: "<div class='bb-factor-box'>Assume 4 - 3√11 = r (rational)<br>3√11 = 4 - r ⇒ <b>√11 = (4 - r) / 3</b><br>RHS is rational, LHS (√11) is irrational!</div><div class='bb-sub-ans'>Contradiction ⇒ 4 - 3√11 is irrational ✓</div>",
            note: "Never square in part (ii)! Simply isolate √11 on one side and use closure of rational numbers.",
            speech: "For part 2, assume 4 minus 3 root 11 equals a rational number r. Rearranging gives root 11 equals 4 minus r, divided by 3. Since the right-hand side is rational while root 11 is irrational, we hit a contradiction. So 4 minus 3 root 11 is irrational."
          },
          {
            badge: "Step 4: Evaluate (√11 + 2)(√11 - 2)",
            html: "<div class='bb-factor-box'>(√11 + 2)(√11 - 2) = (√11)² - 2²<br>= 11 - 4 = <span class='bb-ans-pill'>7 (Rational)</span></div><div class='bb-sub-ans'>Final: (i) √11 irrational • (ii) 4 - 3√11 irrational • (iii) Rational (7 = 7/1)</div>",
            note: "Recall (x + y)(x - y) = x² - y²: irrational conjugates always multiply to give a rational result!",
            speech: "For part 3, apply the identity x plus y times x minus y equals x squared minus y squared. Root 11 squared minus 2 squared equals 11 minus 4, which is 7. Since 7 equals 7 by 1, it is a rational number."
          }
        ]
      }
    ],
    mcqs: [
      { q: "If a = p³q² and b = pq³ (p, q primes), HCF(a, b) is:", options: ["pq", "pq²", "p³q³", "p²q²"], ans: 1, exp: "Smallest powers: pq²." },
      { q: "Exponent of 2 in prime factorisation of 144:", options: ["2", "3", "4", "6"], ans: 2, exp: "144 = 2⁴ × 3²." },
      { q: "HCF and LCM of 12, 15, 21:", options: ["3 and 420", "3 and 210", "6 and 420", "1 and 3780"], ans: 0, exp: "HCF=3, LCM=420." },
      { q: "Non-zero rational × irrational is always:", options: ["Rational", "Irrational", "Zero", "Integer"], ans: 1, exp: "Always irrational." },
      { q: "If HCF(26, 169) = 13, LCM(26, 169) is:", options: ["26", "169", "338", "2197"], ans: 2, exp: "(26×169)/13 = 338." },
      { q: "Which of these is NOT prime?", options: ["2", "17", "29", "1"], ans: 3, exp: "1 is neither prime nor composite." },
      { q: "Least number divisible by 1 to 10:", options: ["10", "100", "504", "2520"], ans: 3, exp: "2³×3²×5×7 = 2520." },
      { q: "Total factors of a prime number:", options: ["1", "2", "3", "Infinite"], ans: 1, exp: "1 and itself." },
      { q: "If LCM(a, 18) = 36 and HCF(a, 18) = 2, a is:", options: ["1", "2", "3", "4"], ans: 3, exp: "a = 72/18 = 4." },
      { q: "Prime factorisation of 3825:", options: ["3²×5²×17", "3×5²×17", "3²×5×17", "3²×5²×19"], ans: 0, exp: "9×25×17 = 3825." },
      { q: "HCF of smallest prime and smallest composite:", options: ["1", "2", "4", "8"], ans: 1, exp: "HCF(2, 4) = 2." },
      { q: "Ratio LCM : HCF of 5, 15, 20:", options: ["1 : 12", "12 : 1", "4 : 3", "9 : 1"], ans: 1, exp: "60 : 5 = 12 : 1." },
      { q: "6ⁿ ends with digit 0 for:", options: ["n = 1", "n = 5", "All even n", "No natural n"], ans: 3, exp: "No prime factor 5." },
      { q: "If HCF(p, q) = 12 and p×q = 1800, LCM(p, q) is:", options: ["120", "150", "180", "300"], ans: 1, exp: "1800 / 12 = 150." },
      { q: "Prime factorisation of 7429:", options: ["13×17×23", "17×19×23", "11×19×29", "17×23×29"], ans: 1, exp: "17×19×23 = 7429." },
      { q: "Assertion (A): The LCM of two distinct prime numbers p and q is always pq. Reason (R): The HCF of two distinct prime numbers is 1.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "HCF(p, q) = 1 ⇒ LCM(p, q) = (p × q) / 1 = pq." },
      { q: "Assertion (A): The number 12ⁿ can end with the digit 0 for n = 5. Reason (R): A number ends with the digit 0 only if its prime factorisation contains both 2 and 5.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "12ⁿ = 2²ⁿ × 3ⁿ lacks prime factor 5, so A is false while R is true." }
    ]
  }
]);
