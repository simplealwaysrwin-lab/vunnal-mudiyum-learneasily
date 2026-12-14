/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Part 1: Chapters 1 to 5
   Every question includes: 1. Step-by-Step Solution, 2. Teacher Explanation,
   3. Practice Same-Type Question (+ Blackboard steps & Quick Revision Sheet).
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  /* -------------------------------------------------------------------------
     CHAPTER 1: REAL NUMBERS (Unit I — 6 Marks)
     ------------------------------------------------------------------------- */
  {
    num: 1,
    id: "m10_ch1",
    unit: "Unit I: Number Systems",
    unitMarks: 6,
    title: "Real Numbers",
    summary: "Prime numbers, Fundamental Theorem of Arithmetic, prime factorisation, HCF & LCM relationship, and proofs of irrationality (√2, √3, √5, 3 + 2√5).",
    deletedNote: "Removed from NCERT (not in exam): Euclid's Division Lemma & Algorithm, and Revisiting Rational Numbers & Decimal Expansions.",
    formulas: [
      { title: "Fundamental Theorem of Arithmetic (FTA)", expr: "Every composite number = unique product of prime powers (ignoring order)" },
      { title: "HCF–LCM Product Rule (2 numbers a, b)", expr: "HCF(a, b) × LCM(a, b) = a × b" },
      { title: "HCF from Prime Factors", expr: "Smallest powers of common prime factors only" },
      { title: "LCM from Prime Factors", expr: "Greatest powers of all prime factors involved" },
      { title: "Divisibility Lemma (Prime p)", expr: "If prime p divides a², then p divides a (a is a positive integer)" }
    ],
    revisionTable: [
      { topic: "Prime factorisation", rule: "Express the number as a product of prime numbers" },
      { topic: "HCF", rule: "Smallest powers of common prime factors" },
      { topic: "LCM", rule: "Greatest powers of all prime factors" },
      { topic: "FTA", rule: "Unique prime factorisation (apart from order)" },
      { topic: "Irrationality proof", rule: "Assume rational (a/b, coprime) and derive a contradiction" }
    ],
    practiceTargets: [
      { type: "1 Mark (MCQ / VSA)", count: "10" },
      { type: "2 Marks", count: "10" },
      { type: "3 Marks", count: "10" },
      { type: "4 Marks (Proof / Case Study)", count: "10" },
      { type: "HOTS / Competency", count: "5" }
    ],
    questions: [
      /* PART A – 1 MARK QUESTIONS */
      {
        id: "cbse_m_c1_q1",
        part: "PART A – 1 MARK QUESTIONS",
        marks: 1,
        type: "1 Mark",
        level: "both",
        q: "Q1. What is a prime number?",
        ans: "<div class='step-line'>A <b>prime number</b> is a natural number greater than 1 which has <b>exactly two distinct factors</b>: 1 and itself.</div><div class='step-line'>Examples: 2, 3, 5, 7, 11, 13.</div><span class='ans-box'>Exactly 2 factors: 1 and itself</span>",
        teacherNote: "Remember: <b>2</b> is the <b>only even prime number</b> (and the smallest prime). Numbers greater than 1 with more than 2 factors are called <b>composite numbers</b> (like 4, 6, 8, 9).",
        practice: { q: "Write the smallest even prime number and the smallest odd composite number.", ans: "Smallest even prime = <b>2</b>; Smallest odd composite = <b>9</b> (factors: 1, 3, 9)." },
        steps: [
          { badge: "Definition", html: "A natural number greater than 1 with <b>exactly two factors</b> (1 and itself)." },
          { badge: "Examples", html: "2, 3, 5, 7, 11, 13, 17, 19..." }
        ]
      },
      {
        id: "cbse_m_c1_q2",
        part: "PART A – 1 MARK QUESTIONS",
        marks: 1,
        type: "1 Mark",
        level: "both",
        q: "Q2. What is the Fundamental Theorem of Arithmetic?",
        ans: "<div class='step-line'>Every <b>composite number</b> can be expressed (factorised) as a product of <b>prime numbers</b>, and this factorisation is <b>unique</b>, apart from the order in which the prime factors occur.</div><span class='ans-box'>Unique prime factorisation (ignoring order)</span>",
        teacherNote: "For example, 12 = 2 × 2 × 3 = 3 × 2 × 2. Even if you write the factors in a different order, the prime building blocks (two 2s and one 3) never change. This uniqueness is the backbone of HCF, LCM, and irrationality proofs.",
        practice: { q: "Express 210 as a product of primes in ascending order and check if any other prime combination can give 210.", ans: "210 = <b>2 × 3 × 5 × 7</b>. No other prime combination works (by uniqueness of FTA)." },
        steps: [
          { badge: "Core Statement", html: "Every composite number = product of primes." },
          { badge: "Key Word: Unique", html: "The prime factorisation is <b>unique</b> apart from the order of the factors." }
        ]
      },
      {
        id: "cbse_m_c1_q3",
        part: "PART A – 1 MARK QUESTIONS",
        marks: 1,
        type: "1 Mark",
        level: "both",
        q: "Q3. Is 1 a prime number?",
        ans: "<div class='step-line'><b>No.</b></div><div class='step-line'><b>Reason:</b> 1 has only <b>one</b> factor (itself), whereas a prime number must have <b>exactly two distinct factors</b> (1 and itself).</div><span class='ans-box'>No — 1 is neither prime nor composite</span>",
        teacherNote: "This is a classic 1-mark MCQ trap! Students sometimes list 1 as a prime. Always remember: <b>1 is a unique unit — neither prime nor composite</b>. Prime numbers start from 2, and composite numbers start from 4.",
        practice: { q: "Is 91 a prime number? Give a reason.", ans: "<b>No.</b> 91 = 7 × 13, so it has factors 1, 7, 13, 91 (more than 2 factors) — it is composite." },
        steps: [
          { badge: "Answer", html: "<b>No</b>, 1 is NOT a prime number." },
          { badge: "Reason", html: "1 has only 1 factor, not 2 distinct factors. It is neither prime nor composite." }
        ]
      },

      /* PART B – 2 MARK QUESTIONS */
      {
        id: "cbse_m_c1_q4",
        part: "PART B – 2 MARK QUESTIONS",
        marks: 2,
        type: "2 Marks",
        level: "both",
        q: "Q4. Find the prime factorisation of 140.",
        ans: "<div class='step-line'><b>Step 1:</b> Divide by the smallest prime number.<br>140 ÷ 2 = 70</div><div class='step-line'><b>Step 2:</b> Continue dividing by prime numbers.<br>70 ÷ 2 = 35<br>35 ÷ 5 = 7<br>7 ÷ 7 = 1</div><div class='step-line'><b>Step 3:</b> Write the prime factors.<br>140 = 2 × 2 × 5 × 7</div><span class='ans-box'>140 = 2² × 5 × 7</span>",
        teacherNote: "Always divide by the <b>smallest prime first</b> (2, then 3, then 5, then 7…) so you never accidentally include a composite factor like 4 or 10. Quick check: 4 × 5 × 7 = 140 ✓.",
        practice: { q: "Find the prime factorisation of 156.", ans: "156 = 2 × 78 = 2 × 2 × 39 = 2 × 2 × 3 × 13 = <b>2² × 3 × 13</b>." },
        steps: [
          { badge: "Divide by 2", html: "140 ÷ 2 = 70<br>70 ÷ 2 = 35" },
          { badge: "Divide by 5 & 7", html: "35 ÷ 5 = 7<br>7 ÷ 7 = 1" },
          { badge: "Final Answer", html: "140 = 2 × 2 × 5 × 7 = <b>2² × 5 × 7</b>" }
        ]
      },
      {
        id: "cbse_m_c1_q5",
        part: "PART B – 2 MARK QUESTIONS",
        marks: 2,
        type: "2 Marks",
        level: "both",
        q: "Q5. Find the prime factorisation of 360.",
        ans: "<div class='step-line'><b>Step 1:</b> Divide continuously by prime numbers.<br>360 = 2 × 180<br>= 2 × 2 × 90<br>= 2 × 2 × 2 × 45<br>= 2³ × 3 × 15<br>= 2³ × 3 × 3 × 5</div><span class='ans-box'>360 = 2³ × 3² × 5</span>",
        teacherNote: "Whenever a number ends in 0, you can mentally spot 10 = 2 × 5 immediately (360 = 36 × 10 = 2² × 3² × 2 × 5 = 2³ × 3² × 5). Always collect identical primes as powers at the end!",
        practice: { q: "Find the prime factorisation of 420.", ans: "420 = 2 × 210 = 2² × 105 = 2² × 3 × 35 = <b>2² × 3 × 5 × 7</b>." },
        steps: [
          { badge: "Remove Factors of 2", html: "360 = 2 × 180 = 2 × 2 × 90 = <b>2³ × 45</b>" },
          { badge: "Factorise 45", html: "45 = 3 × 15 = 3 × 3 × 5 = <b>3² × 5</b>" },
          { badge: "Final Answer", html: "<b>360 = 2³ × 3² × 5</b>" }
        ]
      },
      {
        id: "cbse_m_c1_q6",
        part: "PART B – 2 MARK QUESTIONS",
        marks: 2,
        type: "2 Marks",
        level: "both",
        q: "Q6. Find the HCF and LCM of 24 and 36 using prime factorisation, and verify that HCF × LCM = product of the two numbers.",
        ans: "<div class='step-line'><b>Step 1:</b> Find prime factors.<br>24 = 2³ × 3<br>36 = 2² × 3²</div><div class='step-line'><b>Step 2:</b> Find HCF (common primes, smallest powers).<br>HCF = 2² × 3 = 4 × 3 = <b>12</b></div><div class='step-line'><b>Step 3:</b> Find LCM (all primes, greatest powers).<br>LCM = 2³ × 3² = 8 × 9 = <b>72</b></div><div class='step-line'><b>Verification:</b><br>HCF × LCM = 12 × 72 = 864<br>24 × 36 = 864 ✓ (Hence verified)</div><span class='ans-box'>HCF = 12, LCM = 72</span>",
        teacherNote: "Easy memory trick: <b>HCF = Smallest common</b> (H stands for 'Hold only common smallest powers'), <b>LCM = Largest of all</b>. Also note: HCF × LCM = a × b works for <b>TWO</b> numbers only — NOT for three numbers!",
        practice: { q: "Find the HCF and LCM of 26 and 91 and verify HCF × LCM = 26 × 91.", ans: "26 = 2 × 13, 91 = 7 × 13. <b>HCF = 13</b>, <b>LCM = 182</b>. Check: 13 × 182 = 2366 = 26 × 91 ✓." },
        steps: [
          { badge: "Prime Factors", html: "24 = 2³ × 3<br>36 = 2² × 3²" },
          { badge: "HCF (Smallest Common)", html: "HCF = 2² × 3 = 4 × 3 = <b>12</b>" },
          { badge: "LCM (Greatest of All)", html: "LCM = 2³ × 3² = 8 × 9 = <b>72</b>" },
          { badge: "Verify", html: "12 × 72 = 864 and 24 × 36 = 864 ✓" }
        ]
      },

      /* PART C – 3 MARK QUESTIONS */
      {
        id: "cbse_m_c1_q7",
        part: "PART C – 3 MARK QUESTIONS",
        marks: 3,
        type: "3 Marks",
        level: "both",
        q: "Q7. Find the HCF and LCM of 96 and 404 by prime factorisation.",
        ans: "<div class='step-line'><b>Step 1:</b> Prime factorisation of 96.<br>96 = 2 × 48 = 2 × 2 × 24 = <b>2⁵ × 3</b></div><div class='step-line'><b>Step 2:</b> Prime factorisation of 404.<br>404 = 2 × 202 = 2 × 2 × 101 = <b>2² × 101</b></div><div class='step-line'><b>Step 3:</b> Calculate HCF.<br>Common prime factor = 2 (smallest power: 2²).<br>HCF = 2² = <b>4</b></div><div class='step-line'><b>Step 4:</b> Calculate LCM.<br>LCM = 2⁵ × 3 × 101 = 32 × 3 × 101 = 96 × 101 = <b>9696</b></div><span class='ans-box'>HCF = 4, LCM = 9696</span>",
        teacherNote: "<b>101 is a prime number</b> — don't waste time trying to divide it! Shortcut to double-check LCM: once HCF = 4 is found, LCM = (96 × 404) ÷ 4 = 96 × 101 = 9696 in 2 seconds!",
        practice: { q: "Find the HCF and LCM of 12, 15, and 21 by prime factorisation.", ans: "12 = 2²×3, 15 = 3×5, 21 = 3×7. <b>HCF = 3</b>, <b>LCM = 420</b>." },
        steps: [
          { badge: "Factorise 96", html: "96 = 2⁵ × 3" },
          { badge: "Factorise 404", html: "404 = 2² × 101 (101 is prime)" },
          { badge: "HCF", html: "Common prime 2, smallest power = 2² = <b>4</b>" },
          { badge: "LCM", html: "2⁵ × 3 × 101 = 96 × 101 = <b>9696</b>" }
        ]
      },
      {
        id: "cbse_m_c1_q8",
        part: "PART C – 3 MARK QUESTIONS",
        marks: 3,
        type: "3 Marks",
        level: "both",
        q: "Q8. Explain why the number 6ⁿ cannot end with the digit 0, where n is a natural number.",
        ans: "<div class='step-line'><b>Step 1:</b> Understand the condition.<br>A number ending in 0 must be divisible by 10 = 2 × 5. So its prime factorisation must contain <b>both 2 and 5</b>.</div><div class='step-line'><b>Step 2:</b> Prime factors of 6ⁿ.<br>6 = 2 × 3 ⇒ 6ⁿ = (2 × 3)ⁿ = <b>2ⁿ × 3ⁿ</b></div><div class='step-line'><b>Step 3:</b> Compare prime factors.<br>The prime factors are only 2 and 3. Prime factor <b>5 is absent</b>.</div><div class='step-line'><b>Conclusion:</b> By uniqueness of the Fundamental Theorem of Arithmetic, 6ⁿ cannot be divisible by 10, so it <b>cannot end with the digit 0</b>.</div><span class='ans-box'>6ⁿ can never end with 0</span>",
        teacherNote: "CBSE asks this exact question with 4ⁿ, 6ⁿ, 9ⁿ, or 12ⁿ! Always write the magic phrase: <b>'by the uniqueness of the Fundamental Theorem of Arithmetic, there is no other prime factor'</b> — examiners award 1 full mark for that justification.",
        practice: { q: "Check whether 4ⁿ can end with the digit 0 for any natural number n.", ans: "<b>No.</b> 4ⁿ = (2²)ⁿ = 2²ⁿ. Prime factor 5 is missing, so by uniqueness of FTA it cannot end in 0." },
        steps: [
          { badge: "Condition for Ending in 0", html: "Must be divisible by 10 = <b>2 × 5</b>." },
          { badge: "Factorise 6ⁿ", html: "6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ (no factor 5)." },
          { badge: "Conclusion", html: "By uniqueness of FTA, 5 can never appear. So <b>6ⁿ cannot end with 0</b>." }
        ]
      },
      {
        id: "cbse_m_c1_q8b",
        part: "PART C – 3 MARK QUESTIONS",
        marks: 2,
        type: "2 Marks",
        level: "both",
        q: "Q8B. Given that HCF(306, 657) = 9, find LCM(306, 657).",
        ans: "<div class='step-line'><b>Step 1:</b> Use the product rule: HCF(a, b) × LCM(a, b) = a × b.</div><div class='step-line'><b>Step 2:</b> Substitute values.<br>9 × LCM(306, 657) = 306 × 657<br>LCM = (306 × 657) ÷ 9</div><div class='step-line'><b>Step 3:</b> Cancel 9 with 306 first (306 ÷ 9 = 34).<br>LCM = 34 × 657 = <b>22,338</b></div><span class='ans-box'>LCM(306, 657) = 22,338</span>",
        teacherNote: "Never multiply 306 × 657 first! <b>Always divide first</b> (306 ÷ 9 = 34), then multiply 34 × 657 — it avoids big arithmetic errors and saves 2 minutes in the exam.",
        practice: { q: "Given that HCF(26, 169) = 13, find LCM(26, 169).", ans: "LCM = (26 × 169) ÷ 13 = 2 × 169 = <b>338</b>." },
        steps: [
          { badge: "Formula", html: "HCF × LCM = a × b" },
          { badge: "Divide First", html: "LCM = (306 ÷ 9) × 657 = 34 × 657" },
          { badge: "Multiply", html: "LCM = <b>22,338</b>" }
        ]
      },

      /* PART D – 4 MARK PROOF QUESTIONS */
      {
        id: "cbse_m_c1_q9",
        part: "PART D – 4 MARK PROOF QUESTIONS",
        marks: 4,
        type: "4 Marks (Proof)",
        level: "both",
        q: "Q9. Prove that √2 is an irrational number.",
        ans: "<div class='step-line'><b>Step 1:</b> Assume the opposite — let √2 be rational.<br>Then √2 = <span class='frac'><span class='num'>a</span><span class='den'>b</span></span>, where a and b are <b>coprime integers</b> and b ≠ 0.</div><div class='step-line'><b>Step 2:</b> Square both sides.<br>(√2)² = a²/b² ⇒ 2 = a²/b² ⇒ <b>a² = 2b²</b></div><div class='step-line'><b>Step 3:</b> Since a² = 2b², 2 divides a². Therefore, <b>2 divides a</b>.<br>Let a = 2k, where k is an integer.</div><div class='step-line'><b>Step 4:</b> Substitute a = 2k into a² = 2b².<br>(2k)² = 2b² ⇒ 4k² = 2b² ⇒ <b>b² = 2k²</b><br>Therefore, 2 divides b², so <b>2 divides b</b>.</div><div class='step-line'><b>Step 5:</b> Both a and b are divisible by 2, which contradicts our assumption that a and b are coprime.</div><span class='ans-box'>Hence proved: √2 is irrational.</span>",
        teacherNote: "<b>Coprime</b> means HCF(a, b) = 1 (no common factor other than 1). Every proof by contradiction works the same way: assume opposite → prove a common factor → shout <i>Contradiction!</i> → conclude original statement is true.",
        practice: { q: "In the proof that √2 is irrational, if a² = 2b² and we substitute a = 2k, what is the relation obtained between b² and k²?", ans: "<b>b² = 2k²</b>, which proves that 2 divides b² and hence 2 divides b." },
        steps: [
          { badge: "Assume Opposite", html: "Let √2 = a/b (a, b coprime integers, b ≠ 0)." },
          { badge: "Square Both Sides", html: "2 = a²/b² ⇒ <b>a² = 2b²</b>" },
          { badge: "2 Divides a", html: "Since 2 divides a², <b>2 divides a</b>. Put a = 2k." },
          { badge: "2 Divides b", html: "4k² = 2b² ⇒ <b>b² = 2k²</b> ⇒ 2 divides b." },
          { badge: "Contradiction", html: "Both a and b have common factor 2 — contradicts coprime! Hence <b>√2 is irrational</b>." }
        ]
      },
      {
        id: "cbse_m_c1_q10",
        part: "PART D – 4 MARK PROOF QUESTIONS",
        marks: 4,
        type: "4 Marks (Proof)",
        level: "both",
        q: "Q10. Prove that √3 is an irrational number.",
        ans: "<div class='step-line'><b>Step 1:</b> Assume √3 is rational.<br>√3 = <span class='frac'><span class='num'>a</span><span class='den'>b</span></span> (a, b coprime integers, b ≠ 0).</div><div class='step-line'><b>Step 2:</b> Square both sides.<br>3 = a²/b² ⇒ <b>a² = 3b²</b><br>Therefore, 3 divides a², hence <b>3 divides a</b>. Let a = 3k.</div><div class='step-line'><b>Step 3:</b> Substitute a = 3k.<br>(3k)² = 3b² ⇒ 9k² = 3b² ⇒ <b>b² = 3k²</b><br>Therefore, 3 divides b², hence <b>3 divides b</b>.</div><div class='step-line'><b>Step 4:</b> Both a and b are divisible by 3, contradicting that a and b are coprime.</div><span class='ans-box'>Hence proved: √3 is irrational.</span>",
        teacherNote: "Compare Q9 and Q10 — it is the <b>exact same template</b> with 2 replaced by 3! Learn this single 4-step skeleton once and you automatically master √2, √3, √5, √7, √11!",
        practice: { q: "Prove that √7 is irrational (outline the 4 steps).", ans: "Assume √7 = a/b (coprime) → a² = 7b² (7 | a) → put a = 7k → b² = 7k² (7 | b) → contradicts coprime ⇒ <b>√7 is irrational</b>." },
        steps: [
          { badge: "Assume Rational", html: "√3 = a/b (a, b coprime, b ≠ 0)." },
          { badge: "Square & Show 3 | a", html: "a² = 3b² ⇒ 3 divides a. Put <b>a = 3k</b>." },
          { badge: "Substitute & Show 3 | b", html: "9k² = 3b² ⇒ b² = 3k² ⇒ 3 divides b." },
          { badge: "Contradiction", html: "Common factor 3 contradicts coprime! Hence <b>√3 is irrational</b>." }
        ]
      },
      {
        id: "cbse_m_c1_q11",
        part: "PART D – 4 MARK PROOF QUESTIONS",
        marks: 4,
        type: "4 Marks (Proof)",
        level: "both",
        q: "Q11. Prove that √5 is an irrational number.",
        ans: "<div class='step-line'><b>Step 1:</b> Assume √5 is rational.<br>√5 = <span class='frac'><span class='num'>a</span><span class='den'>b</span></span> (a, b coprime integers, b ≠ 0).</div><div class='step-line'><b>Step 2:</b> Square both sides.<br>5 = a²/b² ⇒ <b>a² = 5b²</b><br>Therefore, 5 divides a², so <b>5 divides a</b>. Let a = 5k.</div><div class='step-line'><b>Step 3:</b> Substitute a = 5k.<br>(5k)² = 5b² ⇒ 25k² = 5b² ⇒ <b>b² = 5k²</b><br>Therefore, 5 divides b², so <b>5 divides b</b>.</div><div class='step-line'><b>Step 4:</b> Both a and b are divisible by 5, contradicting that a and b are coprime.</div><span class='ans-box'>Hence proved: √5 is irrational.</span>",
        teacherNote: "√5 is the <b>#1 most repeated proof</b> in CBSE Class 10 Board Exams! Don't forget to mention: 'Since 5 is prime and 5 divides a², 5 divides a' — that line guarantees full marks.",
        practice: { q: "Explain why 'p divides a² ⇒ p divides a' requires p to be prime (give a counterexample if p is composite).", ans: "Example: 4 divides 6² = 36, yet 4 does <b>not</b> divide 6! So the lemma works only when p is <b>prime</b>." },
        steps: [
          { badge: "Assume Rational", html: "√5 = a/b (a, b coprime, b ≠ 0)." },
          { badge: "5 Divides a", html: "a² = 5b² ⇒ 5 divides a. Put <b>a = 5k</b>." },
          { badge: "5 Divides b", html: "25k² = 5b² ⇒ b² = 5k² ⇒ 5 divides b." },
          { badge: "Contradiction", html: "Common factor 5 contradicts coprime! Hence <b>√5 is irrational</b>." }
        ]
      },

      /* PART E – APPLICATION / HIGHER-ORDER QUESTIONS */
      {
        id: "cbse_m_c1_q12",
        part: "PART E – APPLICATION / HOTS QUESTIONS",
        marks: 3,
        type: "3 Marks (HOTS)",
        level: "standard",
        q: "Q12. Prove that 3 + 2√5 is irrational (given that √5 is irrational).",
        ans: "<div class='step-line'><b>Step 1:</b> Assume 3 + 2√5 is rational.<br>3 + 2√5 = r, where r is a rational number.</div><div class='step-line'><b>Step 2:</b> Rearrange to isolate √5.<br>2√5 = r - 3 ⇒ <b>√5 = <span class='frac'><span class='num'>r - 3</span><span class='den'>2</span></span></b></div><div class='step-line'><b>Step 3:</b> Apply rational number closure.<br>Since r, 3, and 2 are rational, (r - 3)/2 is rational. Therefore √5 must be rational.</div><div class='step-line'><b>Step 4:</b> Contradiction! We know √5 is irrational.</div><span class='ans-box'>Hence proved: 3 + 2√5 is irrational.</span>",
        teacherNote: "For combined expressions like 3 + 2√5 or 5 - √3, you do <b>NOT</b> need to square! Simply <b>isolate the square root</b> on the LHS and put all rational numbers on the RHS — super fast and zero chance of mistakes.",
        practice: { q: "Prove that 5 - √3 is irrational (given √3 is irrational).", ans: "Assume 5 - √3 = r (rational) ⇒ √3 = 5 - r, which is rational. Contradicts irrationality of √3. Hence <b>5 - √3 is irrational</b>." },
        steps: [
          { badge: "Assume Rational", html: "Let <b>3 + 2√5 = r</b> (r is rational)." },
          { badge: "Isolate √5", html: "2√5 = r - 3 ⇒ <b>√5 = (r - 3) / 2</b>" },
          { badge: "Closure Property", html: "RHS is rational, so √5 would be rational." },
          { badge: "Contradiction", html: "Contradicts that √5 is irrational. Hence <b>3 + 2√5 is irrational</b>." }
        ]
      },
      {
        id: "cbse_m_c1_q13",
        part: "PART E – APPLICATION / HOTS QUESTIONS",
        marks: 4,
        type: "4 Marks (Case Study)",
        level: "standard",
        q: "Q13. Sonia takes 18 minutes to drive one round of a circular sports field, while Ravi takes 12 minutes for the same. Suppose they both start at the same point and at the same time in the same direction. After how many minutes will they meet again at the starting point?",
        ans: "<div class='step-line'><b>Step 1:</b> Identify whether to find HCF or LCM.<br>They meet again at a time that is a common multiple of 18 and 12 — specifically the <b>least</b> such time, i.e., <b>LCM(18, 12)</b>.</div><div class='step-line'><b>Step 2:</b> Prime factorisation.<br>18 = 2 × 3²<br>12 = 2² × 3</div><div class='step-line'><b>Step 3:</b> Compute LCM (greatest powers).<br>LCM(18, 12) = 2² × 3² = 4 × 9 = <b>36</b></div><span class='ans-box'>They meet again after 36 minutes.</span>",
        teacherNote: "<b>Word Problem Keyword Trick:</b> 'Meet again / ring together / next time' → ALWAYS find <b>LCM</b>. 'Maximum group / largest tile / equal rows' → ALWAYS find <b>HCF</b>!",
        practice: { q: "Three bells toll at intervals of 9, 12, and 15 minutes. If they toll together at 8:00 AM, when will they toll together next?", ans: "LCM(9, 12, 15) = 2² × 3² × 5 = 180 min = 3 hours ⇒ <b>11:00 AM</b>." },
        steps: [
          { badge: "HCF or LCM?", html: "'Meet again at the same point' ⇒ find <b>LCM(18, 12)</b>." },
          { badge: "Prime Factorisation", html: "18 = 2 × 3², 12 = 2² × 3" },
          { badge: "Calculate LCM", html: "2² × 3² = 4 × 9 = <b>36 minutes</b>" }
        ]
      }
    ],
    mcqs: [
      { q: "If a = p³q² and b = pq³ (p, q are primes), then HCF(a, b) is:", options: ["pq", "pq²", "p³q³", "p²q²"], ans: 1, exp: "HCF takes the smallest powers of common primes: min(3,1)=1 for p and min(2,3)=2 for q ⇒ pq²." },
      { q: "The exponent of 2 in the prime factorisation of 144 is:", options: ["2", "3", "4", "6"], ans: 2, exp: "144 = 16 × 9 = 2⁴ × 3², so the exponent of 2 is 4." },
      { q: "The HCF and LCM of 12, 15 and 21 are respectively:", options: ["3 and 420", "3 and 210", "6 and 420", "1 and 3780"], ans: 0, exp: "12 = 2²×3, 15 = 3×5, 21 = 3×7. HCF = 3, LCM = 2²×3×5×7 = 420." },
      { q: "The product of a non-zero rational number and an irrational number is always:", options: ["Rational", "Irrational", "Zero", "An integer"], ans: 1, exp: "If r ≠ 0 is rational and x is irrational, r·x must be irrational." },
      { q: "If HCF(26, 169) = 13, then LCM(26, 169) is:", options: ["26", "169", "338", "2197"], ans: 2, exp: "LCM = (26 × 169) / 13 = 2 × 169 = 338." },
      { q: "Which of the following is NOT a prime number?", options: ["2", "17", "29", "1"], ans: 3, exp: "1 has only one factor, so it is neither prime nor composite." },
      { q: "The least number divisible by all numbers from 1 to 10 (both inclusive) is:", options: ["10", "100", "504", "2520"], ans: 3, exp: "LCM(1..10) = 2³ × 3² × 5 × 7 = 2520." },
      { q: "The total number of factors of a prime number is:", options: ["1", "2", "3", "Infinite"], ans: 1, exp: "A prime number has exactly 2 factors: 1 and itself." },
      { q: "If LCM(a, 18) = 36 and HCF(a, 18) = 2, then a equals:", options: ["1", "2", "3", "4"], ans: 3, exp: "a × 18 = 36 × 2 = 72 ⇒ a = 4." },
      { q: "The prime factorisation of 3825 is:", options: ["3² × 5² × 17", "3 × 5² × 17", "3² × 5 × 17", "3² × 5² × 19"], ans: 0, exp: "3825 = 9 × 25 × 17 = 3² × 5² × 17." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 2: POLYNOMIALS (Unit II: Algebra — 20 Marks unit)
     ------------------------------------------------------------------------- */
  {
    num: 2,
    id: "m10_ch2",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Polynomials",
    summary: "Geometrical meaning of zeroes, graph x-intercepts, relationship between zeroes and coefficients of a quadratic polynomial, and forming quadratics.",
    deletedNote: "Removed from NCERT: Division Algorithm for Polynomials.",
    formulas: [
      { title: "Degree & Max Zeroes", expr: "Degree n polynomial has at most n real zeroes (= x-intercepts)" },
      { title: "Quadratic Standard Form", expr: "p(x) = ax² + bx + c, where a ≠ 0" },
      { title: "Sum of Zeroes (α, β)", expr: "α + β = -b / a" },
      { title: "Product of Zeroes (α, β)", expr: "αβ = c / a" },
      { title: "Form Quadratic from Zeroes", expr: "p(x) = k[x² - (α + β)x + αβ], where k ≠ 0" },
      { title: "Key Algebraic Identity", expr: "α² + β² = (α + β)² - 2αβ" }
    ],
    revisionTable: [
      { topic: "Number of zeroes", rule: "Count how many times y = p(x) cuts/touches the x-axis" },
      { topic: "Sum of zeroes", rule: "α + β = -b/a" },
      { topic: "Product of zeroes", rule: "αβ = c/a" },
      { topic: "Build polynomial", rule: "x² - (Sum)x + (Product)" },
      { topic: "Reciprocal zeroes", rule: "Product α·(1/α) = 1 ⇒ c = a" }
    ],
    questions: [
      {
        id: "cbse_m_c2_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. What is the geometrical meaning of the zeroes of a polynomial y = p(x)?",
        ans: "<div class='step-line'>The zeroes of p(x) are the <b>x-coordinates</b> of the points where the graph of y = p(x) intersects (or touches) the <b>x-axis</b>.</div><span class='ans-box'>x-intercepts of y = p(x)</span>",
        teacherNote: "Watch out for the exam trick! If a parabola cuts the <b>y-axis</b>, that is NOT a zero — only intersections with the <b>x-axis</b> count as zeroes!",
        practice: { q: "A graph of y = p(x) is a straight line parallel to the x-axis (y = 5). How many zeroes does it have?", ans: "<b>0 zeroes</b> (it never intersects the x-axis)." },
        steps: [
          { badge: "Graph Meaning", html: "Set y = 0 ⇒ points lie on the <b>x-axis</b>." },
          { badge: "Count", html: "Number of distinct x-intercepts = number of distinct real zeroes." }
        ]
      },
      {
        id: "cbse_m_c2_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Write the sum and product of zeroes of p(x) = 3x² - 7x + 4.",
        ans: "<div class='step-line'>Comparing with ax² + bx + c: a = 3, b = -7, c = 4.</div><div class='step-line'>Sum: α + β = -b/a = -(-7)/3 = <b>7/3</b><br>Product: αβ = c/a = <b>4/3</b></div><span class='ans-box'>Sum = 7/3, Product = 4/3</span>",
        teacherNote: "Double-minus trap! Since b = -7, <b>-b</b> becomes <b>-(-7) = +7</b>. Always write the signs carefully in brackets before simplifying.",
        practice: { q: "Find the sum and product of zeroes of 5x² + 10x - 3.", ans: "Sum = -10/5 = <b>-2</b>, Product = <b>-3/5</b>." },
        steps: [
          { badge: "Coefficients", html: "a = 3, b = -7, c = 4" },
          { badge: "Sum & Product", html: "α + β = <b>7/3</b>, αβ = <b>4/3</b>" }
        ]
      },
      {
        id: "cbse_m_c2_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. Find a quadratic polynomial whose sum and product of zeroes are -3 and 2 respectively.",
        ans: "<div class='step-line'><b>Step 1:</b> Given α + β = -3 and αβ = 2.</div><div class='step-line'><b>Step 2:</b> p(x) = k[x² - (α + β)x + αβ] = k[x² - (-3)x + 2] = k(x² + 3x + 2).</div><span class='ans-box'>x² + 3x + 2 (for k = 1)</span>",
        teacherNote: "The minus sign sits <b>in front of the sum</b>, NOT in front of the product. If the sum is negative (-3), the middle term becomes positive (+3x)!",
        practice: { q: "Find a quadratic polynomial with sum of zeroes = 1/4 and product = -1.", ans: "k(x² - x/4 - 1). Taking k = 4: <b>4x² - x - 4</b>." },
        steps: [
          { badge: "Template", html: "p(x) = k[x² - (Sum)x + (Product)]" },
          { badge: "Substitute", html: "k[x² - (-3)x + 2] = <b>x² + 3x + 2</b> (k = 1)" }
        ]
      },
      {
        id: "cbse_m_c2_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. Find the zeroes of t² - 15 and verify the relation between zeroes and coefficients.",
        ans: "<div class='step-line'><b>Step 1:</b> t² - 15 = (t - √15)(t + √15) ⇒ <b>t = √15, -√15</b>.</div><div class='step-line'><b>Step 2:</b> Here a = 1, b = 0, c = -15.<br>Sum = √15 + (-√15) = 0 = -b/a (-0/1) ✓<br>Product = (√15)(-√15) = -15 = c/a (-15/1) ✓</div><span class='ans-box'>Zeroes: √15 and -√15</span>",
        teacherNote: "When the middle term (t) is missing, <b>b = 0</b>! Use the identity a² - b² = (a - b)(a + b) immediately.",
        practice: { q: "Find the zeroes of 4u² + 8u.", ans: "4u(u + 2) = 0 ⇒ zeroes are <b>0 and -2</b>." },
        steps: [
          { badge: "Factorise", html: "t² - (√15)² = (t - √15)(t + √15)" },
          { badge: "Verify", html: "Sum = 0 = -0/1 ✓, Product = -15 = -15/1 ✓" }
        ]
      },
      {
        id: "cbse_m_c2_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. If one zero of p(x) = 3x² + 8x + k is the reciprocal of the other, find k.",
        ans: "<div class='step-line'>Let the zeroes be α and 1/α.</div><div class='step-line'>Product of zeroes = α × (1/α) = <b>1</b>.<br>Also product = c/a = k/3.<br>Therefore k/3 = 1 ⇒ <b>k = 3</b>.</div><span class='ans-box'>k = 3</span>",
        teacherNote: "Shortcut rule: whenever two zeroes are <b>reciprocals</b> of each other, their product is 1, so simply set <b>c = a</b>! Here k = 3 in 1 second.",
        practice: { q: "If one zero of (a² + 9)x² + 13x + 6a is the reciprocal of the other, find a.", ans: "6a = a² + 9 ⇒ a² - 6a + 9 = 0 ⇒ (a - 3)² = 0 ⇒ <b>a = 3</b>." },
        steps: [
          { badge: "Reciprocal Property", html: "α × (1/α) = 1" },
          { badge: "Solve", html: "c/a = k/3 = 1 ⇒ <b>k = 3</b>" }
        ]
      },
      {
        id: "cbse_m_c2_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. Find the zeroes of x² + 7x + 10 and verify the relationship between the zeroes and the coefficients.",
        ans: "<div class='step-line'><b>Step 1:</b> Split the middle term: 5 × 2 = 10 and 5 + 2 = 7.<br>x² + 5x + 2x + 10 = x(x + 5) + 2(x + 5) = (x + 2)(x + 5)</div><div class='step-line'><b>Step 2:</b> Set to zero ⇒ <b>α = -2, β = -5</b>.</div><div class='step-line'><b>Step 3:</b> Verify (a = 1, b = 7, c = 10):<br>α + β = -2 + (-5) = -7 = -b/a (-7/1) ✓<br>αβ = (-2)(-5) = 10 = c/a (10/1) ✓</div><span class='ans-box'>Zeroes: -2 and -5</span>",
        teacherNote: "Always remember to flip the signs when moving from factors to zeroes: (x + 2) gives x = <b>-2</b>, NOT +2!",
        practice: { q: "Find the zeroes of x² - 2x - 8 and verify.", ans: "(x - 4)(x + 2) = 0 ⇒ <b>4, -2</b>. Sum = 2 = -(-2)/1 ✓, Product = -8 = -8/1 ✓." },
        steps: [
          { badge: "Factorise", html: "(x + 2)(x + 5) = 0" },
          { badge: "Zeroes", html: "<b>α = -2, β = -5</b>" },
          { badge: "Verify", html: "Sum = -7 = -b/a ✓, Product = 10 = c/a ✓" }
        ]
      },
      {
        id: "cbse_m_c2_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. Find the zeroes of 6x² - 3 - 7x and verify the relation with coefficients.",
        ans: "<div class='step-line'><b>Step 1:</b> Rearrange in standard descending order: <b>6x² - 7x - 3</b>.</div><div class='step-line'><b>Step 2:</b> Product = 6 × (-3) = -18; split -7x as -9x + 2x.<br>6x² - 9x + 2x - 3 = 3x(2x - 3) + 1(2x - 3) = (3x + 1)(2x - 3)</div><div class='step-line'><b>Step 3:</b> Zeroes: <b>-1/3</b> and <b>3/2</b>.<br>Sum = -1/3 + 3/2 = 7/6 = -(-7)/6 ✓<br>Product = (-1/3)(3/2) = -1/2 = -3/6 ✓</div><span class='ans-box'>Zeroes: -1/3 and 3/2</span>",
        teacherNote: "CBSE deliberately scrambles 6x² - 3 - 7x! <b>Always rewrite in ax² + bx + c order first</b>, otherwise students pick b = -3 instead of b = -7.",
        practice: { q: "Find the zeroes of 4s² - 4s + 1 and verify.", ans: "(2s - 1)² = 0 ⇒ <b>1/2, 1/2</b>. Sum = 1 = 4/4 ✓, Product = 1/4 ✓." },
        steps: [
          { badge: "Standard Order", html: "6x² - 7x - 3 (a=6, b=-7, c=-3)" },
          { badge: "Factorise", html: "(3x + 1)(2x - 3) = 0 ⇒ <b>-1/3, 3/2</b>" },
          { badge: "Verify", html: "Sum = 7/6 ✓, Product = -1/2 ✓" }
        ]
      },
      {
        id: "cbse_m_c2_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q8. If α and β are the zeroes of p(x) = 2x² - 5x + 3, find α² + β².",
        ans: "<div class='step-line'><b>Step 1:</b> a = 2, b = -5, c = 3.<br>α + β = 5/2, αβ = 3/2.</div><div class='step-line'><b>Step 2:</b> Use identity α² + β² = (α + β)² - 2αβ.</div><div class='step-line'><b>Step 3:</b> = (5/2)² - 2(3/2) = 25/4 - 3 = 25/4 - 12/4 = <b>13/4</b></div><span class='ans-box'>α² + β² = 13/4</span>",
        teacherNote: "You do NOT need to find α and β individually! Always rewrite symmetric expressions like α² + β², 1/α + 1/β, or α³ + β³ purely in terms of <b>(α + β)</b> and <b>αβ</b>.",
        practice: { q: "For the same polynomial 2x² - 5x + 3, find (1/α) + (1/β).", ans: "(α + β)/(αβ) = (5/2)/(3/2) = <b>5/3</b>." },
        steps: [
          { badge: "Sum & Product", html: "α + β = 5/2, αβ = 3/2" },
          { badge: "Identity", html: "(α + β)² - 2αβ" },
          { badge: "Simplify", html: "25/4 - 12/4 = <b>13/4</b>" }
        ]
      },
      {
        id: "cbse_m_c2_q9", part: "PART D – 4 MARK / HOTS QUESTIONS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q9. If α and β are zeroes of x² - 5x + 6, form a quadratic polynomial whose zeroes are 2α and 2β.",
        ans: "<div class='step-line'><b>Step 1:</b> For x² - 5x + 6: α + β = 5, αβ = 6.</div><div class='step-line'><b>Step 2:</b> New sum S = 2α + 2β = 2(5) = <b>10</b>.<br>New product P = (2α)(2β) = 4αβ = 4(6) = <b>24</b>.</div><div class='step-line'><b>Step 3:</b> New polynomial: x² - Sx + P = <b>x² - 10x + 24</b>.</div><span class='ans-box'>x² - 10x + 24</span>",
        teacherNote: "Notice how clean the S and P method is! Check: original zeroes are 2 and 3; doubled zeroes are 4 and 6; (x - 4)(x - 6) = x² - 10x + 24 ✓.",
        practice: { q: "If α, β are zeroes of x² - 4x + 3, form a polynomial with zeroes (α + 1) and (β + 1).", ans: "New sum = 4 + 2 = 6, New product = 3 + 4 + 1 = 8 ⇒ <b>x² - 6x + 8</b>." },
        steps: [
          { badge: "Old Sum & Product", html: "α + β = 5, αβ = 6" },
          { badge: "New Sum & Product", html: "S = 2(5) = 10, P = 4(6) = 24" },
          { badge: "Form Polynomial", html: "<b>x² - 10x + 24</b>" }
        ]
      },
      {
        id: "cbse_m_c2_q10", part: "PART D – 4 MARK / HOTS QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "standard",
        q: "Q10. The parabolic path of a ball thrown upwards is modelled by h(t) = -5t² + 20t (h in metres, t in seconds).<br>(i) After how many seconds does the ball hit the ground?<br>(ii) What is the sum and product of the zeroes of h(t)?",
        ans: "<div class='step-line'><b>(i)</b> At the ground, h(t) = 0 ⇒ -5t² + 20t = 0 ⇒ -5t(t - 4) = 0 ⇒ t = 0 or <b>t = 4 s</b>.<br>t = 0 is the launch instant, so it hits the ground at <b>4 seconds</b>.</div><div class='step-line'><b>(ii)</b> a = -5, b = 20, c = 0.<br>Sum = -20/(-5) = <b>4</b>, Product = 0/(-5) = <b>0</b>.</div><span class='ans-box'>4 seconds; Sum = 4, Product = 0</span>",
        teacherNote: "Real-life parabolic Case Studies are super common in CBSE Section E! At the ground height h = 0, so finding landing time simply means finding the positive zero of h(t).",
        practice: { q: "For h(t) = -t² + 6t, find the time when the ball returns to the ground.", ans: "-t(t - 6) = 0 ⇒ t = <b>6 seconds</b>." },
        steps: [
          { badge: "Set h(t) = 0", html: "-5t(t - 4) = 0 ⇒ t = 0 or t = 4" },
          { badge: "Answer (i)", html: "Hits ground after <b>4 seconds</b>." },
          { badge: "Answer (ii)", html: "Sum = 4, Product = 0" }
        ]
      }
    ],
    mcqs: [
      { q: "If y = p(x) intersects the x-axis at 3 distinct points, the number of zeroes is:", options: ["1", "2", "3", "0"], ans: 2, exp: "Each x-axis intersection corresponds to one real zero." },
      { q: "If one zero of 3x² + 8x + k is the reciprocal of the other, k equals:", options: ["3", "-3", "1/3", "-1/3"], ans: 0, exp: "Product = 1 = k/3 ⇒ k = 3." },
      { q: "The zeroes of x² - 3 are:", options: ["3, -3", "√3, -√3", "√3, √3", "9, -9"], ans: 1, exp: "x² = 3 ⇒ x = ±√3." },
      { q: "A quadratic polynomial with zeroes -2 and 5 is:", options: ["x² - 3x - 10", "x² + 3x - 10", "x² - 3x + 10", "x² + 7x + 10"], ans: 0, exp: "Sum = 3, Product = -10 ⇒ x² - 3x - 10." },
      { q: "If α, β are zeroes of x² - 4x + 1, then (1/α) + (1/β) is:", options: ["1", "-4", "4", "1/4"], ans: 2, exp: "(α + β)/(αβ) = 4/1 = 4." },
      { q: "If zeroes of x² + (a + 1)x + b are 2 and -3, then:", options: ["a = -7, b = -1", "a = 5, b = -1", "a = 2, b = -6", "a = 0, b = -6"], ans: 3, exp: "Sum = -1 = -(a+1) ⇒ a = 0; Product = -6 = b." },
      { q: "The maximum number of zeroes a quadratic polynomial can have is:", options: ["0", "1", "2", "3"], ans: 2, exp: "Degree 2 ⇒ at most 2 real zeroes." },
      { q: "If both zeroes of x² + 99x + 127 are examined, their signs are:", options: ["Both positive", "Both negative", "One +, one -", "Both zero"], ans: 1, exp: "Sum = -99 (< 0) and Product = +127 (> 0) ⇒ both negative." },
      { q: "The degree of the polynomial (x + 1)(x² - x - 4) is:", options: ["1", "2", "3", "4"], ans: 2, exp: "Highest term is x · x² = x³, so degree = 3." },
      { q: "If α, β are zeroes of 2x² + 6x - 5, then αβ equals:", options: ["-5/2", "5/2", "-3", "3"], ans: 0, exp: "Product = c/a = -5/2." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 3: PAIR OF LINEAR EQUATIONS IN TWO VARIABLES (Unit II: Algebra)
     ------------------------------------------------------------------------- */
  {
    num: 3,
    id: "m10_ch3",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Pair of Linear Equations in Two Variables",
    summary: "Graphical meaning, consistency conditions (a₁/a₂, b₁/b₂, c₁/c₂), Substitution & Elimination methods, and real-life word problems.",
    deletedNote: "Removed from NCERT: Cross-Multiplication Method and equations reducible to linear form.",
    formulas: [
      { title: "Standard Form", expr: "a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0" },
      { title: "Unique Solution (Intersecting)", expr: "a₁/a₂ ≠ b₁/b₂  (Consistent)" },
      { title: "Infinitely Many (Coincident)", expr: "a₁/a₂ = b₁/b₂ = c₁/c₂  (Consistent / Dependent)" },
      { title: "No Solution (Parallel)", expr: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂  (Inconsistent)" }
    ],
    revisionTable: [
      { topic: "Intersecting lines", rule: "a₁/a₂ ≠ b₁/b₂ → Exactly 1 solution" },
      { topic: "Coincident lines", rule: "a₁/a₂ = b₁/b₂ = c₁/c₂ → Infinite solutions" },
      { topic: "Parallel lines", rule: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → No solution" },
      { topic: "Substitution", rule: "Express x (or y) from Eq 1, substitute in Eq 2" },
      { topic: "Elimination", rule: "Match coefficient of one variable, then add/subtract" }
    ],
    questions: [
      {
        id: "cbse_m_c3_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. State whether 2x - 3y = 8 and 4x - 6y = 9 are consistent or inconsistent.",
        ans: "<div class='step-line'>a₁/a₂ = 2/4 = 1/2, b₁/b₂ = -3/-6 = 1/2, c₁/c₂ = 8/9.</div><div class='step-line'>Since a₁/a₂ = b₁/b₂ ≠ c₁/c₂, the lines are <b>parallel</b> (no solution).</div><span class='ans-box'>Inconsistent (No solution)</span>",
        teacherNote: "Bring both constants to the <b>same side</b> before comparing c₁/c₂ (here both are on the RHS, so comparing 8/9 is safe!).",
        practice: { q: "Check whether 5x - 4y + 8 = 0 and 7x + 6y - 9 = 0 intersect, are parallel, or coincide.", ans: "5/7 ≠ -4/6 ⇒ <b>Intersecting lines</b> (unique solution, consistent)." },
        steps: [
          { badge: "Find Ratios", html: "a₁/a₂ = 1/2, b₁/b₂ = 1/2, c₁/c₂ = 8/9" },
          { badge: "Conclude", html: "Parallel lines ⇒ <b>Inconsistent</b>" }
        ]
      },
      {
        id: "cbse_m_c3_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Where do the lines x = 0 and y = -5 intersect?",
        ans: "<div class='step-line'>x = 0 is the y-axis and y = -5 is a horizontal line 5 units below the x-axis.</div><span class='ans-box'>(0, -5)</span>",
        teacherNote: "Easy 1-marker! Simply combine the x-value and y-value directly into an ordered pair (x, y) = (0, -5).",
        practice: { q: "Do the lines y = 3 and y = -7 intersect?", ans: "<b>No</b> — both are horizontal lines, so they are parallel (no solution)." },
        steps: [
          { badge: "Combine Coordinates", html: "x = 0, y = -5 ⇒ intersection point is <b>(0, -5)</b>." }
        ]
      },
      {
        id: "cbse_m_c3_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. For what value of p does the pair 4x + py + 8 = 0 and 2x + 2y + 2 = 0 have a unique solution?",
        ans: "<div class='step-line'>For unique solution: a₁/a₂ ≠ b₁/b₂.</div><div class='step-line'>4/2 ≠ p/2 ⇒ 2 ≠ p/2 ⇒ <b>p ≠ 4</b>.</div><span class='ans-box'>All real values of p except 4</span>",
        teacherNote: "Careful! Students often write 'p = 4' by habit — for a <b>unique solution</b>, the answer is <b>'all real values except 4' (p ≠ 4)</b>!",
        practice: { q: "For what value of k will 2x + ky = 1 and 3x - 5y = 7 have NO solution?", ans: "2/3 = k/(-5) ⇒ <b>k = -10/3</b>." },
        steps: [
          { badge: "Unique Condition", html: "a₁/a₂ ≠ b₁/b₂ ⇒ 4/2 ≠ p/2" },
          { badge: "Solve", html: "<b>p ≠ 4</b> (any real number except 4)" }
        ]
      },
      {
        id: "cbse_m_c3_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. For what value of k will kx + 3y - (k - 3) = 0 and 12x + ky - k = 0 have infinitely many solutions?",
        ans: "<div class='step-line'>Condition: k/12 = 3/k = (k - 3)/k.</div><div class='step-line'>From k/12 = 3/k ⇒ k² = 36 ⇒ k = ±6.</div><div class='step-line'>Check 3/k = (k - 3)/k: k = 6 gives 1/2 = 1/2 ✓; k = -6 gives -1/2 ≠ 3/2 ✗.</div><span class='ans-box'>k = 6</span>",
        teacherNote: "<b>Always test BOTH values of ±6</b> in the third ratio! Half the class loses 1 mark by writing k = ±6 instead of rejecting -6.",
        practice: { q: "Find k so that 2x + 3y = 7 and (k - 1)x + (k + 2)y = 3k have infinitely many solutions.", ans: "2/(k-1) = 3/(k+2) ⇒ 2k + 4 = 3k - 3 ⇒ <b>k = 7</b>. Check: 2/6 = 3/9 = 7/21 = 1/3 ✓." },
        steps: [
          { badge: "Set Ratios Equal", html: "k/12 = 3/k = (k - 3)/k" },
          { badge: "Solve First Pair", html: "k² = 36 ⇒ k = 6 or -6" },
          { badge: "Verify Third Ratio", html: "Only <b>k = 6</b> satisfies all three ratios." }
        ]
      },
      {
        id: "cbse_m_c3_q5", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q5. Solve by elimination method: 3x + 4y = 10 and 2x - 2y = 2.",
        ans: "<div class='step-line'><b>Step 1:</b> Multiply Eq(2) by 2: 4x - 4y = 4.</div><div class='step-line'><b>Step 2:</b> Add Eq(1) and new Eq(2):<br>(3x + 4y) + (4x - 4y) = 10 + 4 ⇒ 7x = 14 ⇒ <b>x = 2</b>.</div><div class='step-line'><b>Step 3:</b> Put x = 2 in 2x - 2y = 2:<br>4 - 2y = 2 ⇒ 2y = 2 ⇒ <b>y = 1</b>.</div><span class='ans-box'>x = 2, y = 1</span>",
        teacherNote: "Opposite signs (+4y and -4y) cancel when you <b>ADD</b>; same signs cancel when you <b>SUBTRACT</b>. Always plug (2, 1) back into Eq(1): 3(2) + 4(1) = 10 ✓.",
        practice: { q: "Solve by elimination: x + y = 5 and 2x - 3y = 4.", ans: "x = <b>19/5</b>, y = <b>6/5</b>." },
        steps: [
          { badge: "Match y Terms", html: "3x + 4y = 10 and 4x - 4y = 4" },
          { badge: "Add Equations", html: "7x = 14 ⇒ <b>x = 2</b>" },
          { badge: "Find y", html: "4 - 2y = 2 ⇒ <b>y = 1</b>" }
        ]
      },
      {
        id: "cbse_m_c3_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. Solve by substitution method: s - t = 3 and s/3 + t/2 = 6.",
        ans: "<div class='step-line'><b>Step 1:</b> From Eq(1): s = t + 3.</div><div class='step-line'><b>Step 2:</b> Multiply Eq(2) by 6 to clear fractions: 2s + 3t = 36.</div><div class='step-line'><b>Step 3:</b> Substitute s = t + 3:<br>2(t + 3) + 3t = 36 ⇒ 5t + 6 = 36 ⇒ 5t = 30 ⇒ <b>t = 6</b>.<br>Then s = 6 + 3 = <b>9</b>.</div><span class='ans-box'>s = 9, t = 6</span>",
        teacherNote: "Multiply out fractions using the LCM of denominators (LCM of 3 and 2 is 6) <b>before</b> substituting — working with whole numbers eliminates silly fraction mistakes!",
        practice: { q: "Solve by substitution: x + y = 14 and x - y = 4.", ans: "<b>x = 9, y = 5</b>." },
        steps: [
          { badge: "Isolate s", html: "s = t + 3" },
          { badge: "Clear Fractions", html: "Multiply Eq(2) by 6: 2s + 3t = 36" },
          { badge: "Solve", html: "5t = 30 ⇒ t = 6, s = 9" }
        ]
      },
      {
        id: "cbse_m_c3_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. Solve 2x + 3y = 11 and 2x - 4y = -24, and hence find m such that y = mx + 3.",
        ans: "<div class='step-line'><b>Step 1:</b> Subtract Eq(2) from Eq(1): 7y = 35 ⇒ <b>y = 5</b>.</div><div class='step-line'><b>Step 2:</b> Substitute y = 5 in Eq(1): 2x + 15 = 11 ⇒ 2x = -4 ⇒ <b>x = -2</b>.</div><div class='step-line'><b>Step 3:</b> Put (-2, 5) into y = mx + 3:<br>5 = m(-2) + 3 ⇒ -2m = 2 ⇒ <b>m = -1</b>.</div><span class='ans-box'>x = -2, y = 5, m = -1</span>",
        teacherNote: "Don't stop after finding x and y! Re-read the final sentence of the question ('and hence find m') — that last step carries 1 full mark.",
        practice: { q: "Solve x + y = 10 and x - y = 2, then find k if y = kx - 2.", ans: "x = 6, y = 4 ⇒ 4 = 6k - 2 ⇒ <b>k = 1</b>." },
        steps: [
          { badge: "Subtract Equations", html: "7y = 35 ⇒ <b>y = 5</b>" },
          { badge: "Find x", html: "2x = -4 ⇒ <b>x = -2</b>" },
          { badge: "Find m", html: "5 = -2m + 3 ⇒ <b>m = -1</b>" }
        ]
      },
      {
        id: "cbse_m_c3_q8", part: "PART D – 5 MARK WORD PROBLEMS", marks: 5, type: "5 Marks", level: "both",
        q: "Q8. The sum of the digits of a two-digit number is 9. Also, nine times this number is twice the number obtained by reversing the digits. Find the number.",
        ans: "<div class='step-line'><b>Step 1:</b> Let tens digit = x, units digit = y. Number = 10x + y; reversed = 10y + x.</div><div class='step-line'><b>Step 2:</b> x + y = 9 ... (1)<br>9(10x + y) = 2(10y + x) ⇒ 90x + 9y = 20y + 2x ⇒ 88x = 11y ⇒ <b>y = 8x</b> ... (2)</div><div class='step-line'><b>Step 3:</b> Substitute (2) in (1): x + 8x = 9 ⇒ x = 1, y = 8.</div><span class='ans-box'>The number is 18</span>",
        teacherNote: "Never write a two-digit number as 'xy' (that means x times y!). Always write <b>10x + y</b>. Verify: 9 × 18 = 162 = 2 × 81 ✓.",
        practice: { q: "The sum of digits of a two-digit number is 8. If 18 is added to it, the digits reverse. Find the number.", ans: "x + y = 8 and y - x = 2 ⇒ x = 3, y = 5 ⇒ <b>35</b> (35 + 18 = 53 ✓)." },
        steps: [
          { badge: "Represent Number", html: "Original = 10x + y, Reversed = 10y + x" },
          { badge: "Form Equations", html: "x + y = 9 and 88x = 11y ⇒ y = 8x" },
          { badge: "Solve & Verify", html: "x = 1, y = 8 ⇒ <b>18</b> (9×18 = 162 = 2×81 ✓)" }
        ]
      },
      {
        id: "cbse_m_c3_q9", part: "PART D – 5 MARK WORD PROBLEMS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q9. A fraction becomes 1/3 when 1 is subtracted from the numerator, and becomes 1/4 when 8 is added to its denominator. Find the fraction.",
        ans: "<div class='step-line'><b>Step 1:</b> Let the fraction be x/y.</div><div class='step-line'><b>Step 2:</b> (x - 1)/y = 1/3 ⇒ 3x - 3 = y ... (1)<br>x/(y + 8) = 1/4 ⇒ 4x = y + 8 ... (2)</div><div class='step-line'><b>Step 3:</b> Substitute y = 3x - 3 in (2): 4x = (3x - 3) + 8 ⇒ <b>x = 5</b>.<br>Then y = 3(5) - 3 = <b>12</b>.</div><span class='ans-box'>Fraction = 5/12</span>",
        teacherNote: "Write the final answer as a <b>fraction (5/12)</b>, not just x = 5, y = 12. Check: (5-1)/12 = 4/12 = 1/3 ✓, and 5/(12+8) = 5/20 = 1/4 ✓.",
        practice: { q: "A fraction becomes 9/11 if 2 is added to both numerator and denominator; it becomes 5/6 if 3 is added to both. Find the fraction.", ans: "<b>7/9</b>." },
        steps: [
          { badge: "Equations", html: "3x - 3 = y and 4x = y + 8" },
          { badge: "Substitute", html: "4x = 3x + 5 ⇒ <b>x = 5</b>, <b>y = 12</b>" },
          { badge: "Final Answer", html: "Fraction = <b>5/12</b>" }
        ]
      },
      {
        id: "cbse_m_c3_q10", part: "PART D – 5 MARK WORD PROBLEMS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q10. Five years ago, Nuri was thrice as old as Sonu. Ten years later, Nuri will be twice as old as Sonu. How old are Nuri and Sonu now?",
        ans: "<div class='step-line'>Let present ages be Nuri = x, Sonu = y.</div><div class='step-line'>5 years ago: x - 5 = 3(y - 5) ⇒ x - 3y = -10 ... (1)<br>10 years later: x + 10 = 2(y + 10) ⇒ x - 2y = 10 ... (2)</div><div class='step-line'>Subtract (1) from (2): <b>y = 20</b>.<br>Put y = 20 in (2): x - 40 = 10 ⇒ <b>x = 50</b>.</div><span class='ans-box'>Nuri = 50 years, Sonu = 20 years</span>",
        teacherNote: "In age problems, <b>change BOTH people's ages</b> when going 5 years back or 10 years forward! Verify: 5 years ago 45 = 3 × 15 ✓; 10 years later 60 = 2 × 30 ✓.",
        practice: { q: "Five years hence, Jacob's age will be 3 times his son's; five years ago, it was 7 times. Find their present ages.", ans: "Jacob = <b>40 years</b>, Son = <b>10 years</b>." },
        steps: [
          { badge: "Equations", html: "x - 3y = -10 and x - 2y = 10" },
          { badge: "Subtract", html: "<b>y = 20</b>, then <b>x = 50</b>" }
        ]
      }
    ],
    mcqs: [
      { q: "The lines 2x + 3y = 9 and 4x + 6y = 18 are:", options: ["Intersecting", "Parallel", "Coincident", "Perpendicular"], ans: 2, exp: "2/4 = 3/6 = 9/18 = 1/2 ⇒ coincident lines." },
      { q: "If x = a, y = b solves x - y = 2 and x + y = 4, then (a, b) is:", options: ["(3, 1)", "(3, 5)", "(5, 3)", "(-1, -3)"], ans: 0, exp: "Add: 2x = 6 ⇒ x = 3, y = 1." },
      { q: "Value of k for which 3x + y = 1 and (2k - 1)x + (k - 1)y = 2k + 1 has no solution:", options: ["1", "2", "-1", "0"], ans: 1, exp: "3/(2k-1) = 1/(k-1) ⇒ k = 2; c ratio differs." },
      { q: "Equations x = 0 and y = -5 intersect at:", options: ["Parallel", "Coincident", "(0, -5)", "(-5, 0)"], ans: 2, exp: "y-axis meets y = -5 at (0, -5)." },
      { q: "If 217x + 131y = 913 and 131x + 217y = 827, then x + y equals:", options: ["5", "6", "7", "8"], ans: 0, exp: "Add: 348(x + y) = 1740 ⇒ x + y = 5." },
      { q: "The pair x = a and y = b represents lines that are:", options: ["Parallel", "Intersecting at (b, a)", "Coincident", "Intersecting at (a, b)"], ans: 3, exp: "Vertical line x = a and horizontal line y = b meet at (a, b)." },
      { q: "If a pair of linear equations is consistent, the lines will be:", options: ["Parallel", "Always coincident", "Intersecting or coincident", "Always intersecting"], ans: 2, exp: "Consistent means at least one solution (unique or infinite)." },
      { q: "The value of c for which cx - y = 2 and 6x - 2y = 3 has infinitely many solutions is:", options: ["3", "-3", "-12", "No value"], ans: 3, exp: "c/6 = -1/-2 = 1/2 ⇒ c = 3, but 2/3 ≠ 1/2, so no such value of c." },
      { q: "One equation of a dependent pair is -5x + 7y = 2. A second equation can be:", options: ["10x + 14y + 4 = 0", "-10x - 14y + 4 = 0", "-10x + 14y + 4 = 0", "10x - 14y = -4"], ans: 3, exp: "Multiply -5x + 7y = 2 by -2 ⇒ 10x - 14y = -4." },
      { q: "The area of the triangle formed by y = x, x = 6 and y = 0 is:", options: ["12 sq. units", "18 sq. units", "36 sq. units", "9 sq. units"], ans: 1, exp: "Vertices (0,0), (6,0), (6,6) ⇒ ½ × 6 × 6 = 18 sq. units." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 4: QUADRATIC EQUATIONS (Unit II: Algebra)
     ------------------------------------------------------------------------- */
  {
    num: 4,
    id: "m10_ch4",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Quadratic Equations",
    summary: "Standard form ax² + bx + c = 0, factorisation, Quadratic Formula, Discriminant (D = b² - 4ac), nature of roots, and word problems.",
    deletedNote: "Removed from NCERT: Completing the Square Method.",
    formulas: [
      { title: "Standard Form", expr: "ax² + bx + c = 0, where a ≠ 0" },
      { title: "Quadratic Formula", expr: "x = (-b ± √(b² - 4ac)) / (2a)" },
      { title: "Discriminant (D)", expr: "D = b² - 4ac" },
      { title: "Nature of Roots", expr: "D > 0: 2 distinct real • D = 0: 2 equal real • D < 0: No real roots" }
    ],
    revisionTable: [
      { topic: "Quadratic check", rule: "Simplify first; highest power of x must be 2 (a ≠ 0)" },
      { topic: "D > 0", rule: "Two distinct real roots" },
      { topic: "D = 0", rule: "Two equal real roots (each = -b / 2a)" },
      { topic: "D < 0", rule: "No real roots" },
      { topic: "Speed–Time rule", rule: "Time = Distance / Speed" }
    ],
    questions: [
      {
        id: "cbse_m_c4_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Find the discriminant of 2x² - 4x + 3 = 0 and state the nature of its roots.",
        ans: "<div class='step-line'>a = 2, b = -4, c = 3.<br>D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = <b>-8</b>.</div><div class='step-line'>Since D &lt; 0, the equation has <b>no real roots</b>.</div><span class='ans-box'>D = -8 (No real roots)</span>",
        teacherNote: "Watch the sign of (-4)²: a negative number squared is ALWAYS positive (+16), NOT -16!",
        practice: { q: "Find the discriminant of 3x² - 2x + 1/3 = 0 and state the nature of roots.", ans: "D = 4 - 4(3)(1/3) = 4 - 4 = <b>0</b> (two equal real roots)." },
        steps: [
          { badge: "Compute D", html: "D = (-4)² - 4(2)(3) = 16 - 24 = <b>-8</b>" },
          { badge: "Nature", html: "D &lt; 0 ⇒ <b>no real roots</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Check whether (x + 1)² = 2(x - 3) is a quadratic equation.",
        ans: "<div class='step-line'>x² + 2x + 1 = 2x - 6 ⇒ x² + 7 = 0.</div><div class='step-line'>It has the form ax² + bx + c = 0 with a = 1 (≠ 0), b = 0, c = 7.</div><span class='ans-box'>Yes, it is a quadratic equation.</span>",
        teacherNote: "Never judge from looks alone — always expand both sides and collect terms first! If x² cancels out completely, it is linear, NOT quadratic.",
        practice: { q: "Check whether (x - 2)(x + 1) = (x - 1)(x + 3) is quadratic.", ans: "x² - x - 2 = x² + 2x - 3 ⇒ 3x - 1 = 0. <b>No</b> (x² cancels; linear)." },
        steps: [
          { badge: "Expand", html: "x² + 2x + 1 = 2x - 6 ⇒ <b>x² + 7 = 0</b>" },
          { badge: "Conclude", html: "a = 1 ≠ 0 ⇒ <b>Yes, quadratic</b>." }
        ]
      },
      {
        id: "cbse_m_c4_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. Find the value of k so that kx(x - 2) + 6 = 0 has two equal real roots.",
        ans: "<div class='step-line'>Expand: kx² - 2kx + 6 = 0 (a = k, b = -2k, c = 6).</div><div class='step-line'>For equal roots, D = 0 ⇒ (-2k)² - 4(k)(6) = 0 ⇒ 4k² - 24k = 0 ⇒ 4k(k - 6) = 0.</div><div class='step-line'>Since a = k ≠ 0 (otherwise it is not quadratic), reject k = 0.</div><span class='ans-box'>k = 6</span>",
        teacherNote: "Classic board trap! k = 0 makes kx² disappear, turning the equation into 6 = 0 (impossible). Always reject k = 0 with a 1-line reason.",
        practice: { q: "Find k so that 2x² + kx + 3 = 0 has two equal real roots.", ans: "k² - 24 = 0 ⇒ <b>k = ±2√6</b>." },
        steps: [
          { badge: "Standard Form", html: "kx² - 2kx + 6 = 0" },
          { badge: "Set D = 0", html: "4k(k - 6) = 0 ⇒ k = 0 or 6" },
          { badge: "Reject k = 0", html: "<b>k = 6</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. Solve by factorisation: x² - 3x - 10 = 0.",
        ans: "<div class='step-line'>Find two numbers with product -10 and sum -3: <b>-5 and +2</b>.</div><div class='step-line'>x² - 5x + 2x - 10 = 0 ⇒ x(x - 5) + 2(x - 5) = 0 ⇒ (x - 5)(x + 2) = 0.</div><span class='ans-box'>x = 5 or x = -2</span>",
        teacherNote: "Because the product (-10) is negative, the two numbers MUST have <b>opposite signs</b>; because the sum (-3) is negative, the larger number (-5) is negative.",
        practice: { q: "Solve by factorisation: 2x² + x - 6 = 0.", ans: "(2x - 3)(x + 2) = 0 ⇒ <b>x = 3/2 or x = -2</b>." },
        steps: [
          { badge: "Split Middle Term", html: "x² - 5x + 2x - 10 = 0" },
          { badge: "Factorise", html: "(x - 5)(x + 2) = 0 ⇒ <b>x = 5, -2</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q5", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. Find two consecutive positive integers, the sum of whose squares is 365.",
        ans: "<div class='step-line'>Let integers be x and x + 1.</div><div class='step-line'>x² + (x + 1)² = 365 ⇒ 2x² + 2x - 364 = 0 ⇒ x² + x - 182 = 0.</div><div class='step-line'>(x + 14)(x - 13) = 0 ⇒ x = 13 (reject -14 since positive).</div><span class='ans-box'>13 and 14</span>",
        teacherNote: "Always divide the entire equation by 2 first (x² + x - 182 = 0). Check: 13² + 14² = 169 + 196 = 365 ✓.",
        practice: { q: "Find two numbers whose sum is 27 and product is 182.", ans: "x² - 27x + 182 = 0 ⇒ <b>13 and 14</b>." },
        steps: [
          { badge: "Form Equation", html: "2x² + 2x + 1 = 365 ⇒ x² + x - 182 = 0" },
          { badge: "Factorise", html: "(x + 14)(x - 13) = 0 ⇒ <b>13 and 14</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. Find the roots of 2x² - 7x + 3 = 0 using the quadratic formula.",
        ans: "<div class='step-line'>a = 2, b = -7, c = 3.<br>D = (-7)² - 4(2)(3) = 49 - 24 = 25.</div><div class='step-line'>x = (-b ± √D)/(2a) = (7 ± √25)/4 = (7 ± 5)/4.</div><div class='step-line'>x = 12/4 = 3 or x = 2/4 = 1/2.</div><span class='ans-box'>x = 3 or x = 1/2</span>",
        teacherNote: "Calculate D first! If D is a perfect square like 25, you know immediately the roots are clean rational numbers.",
        practice: { q: "Solve 2x² + x - 4 = 0 using the quadratic formula.", ans: "D = 33 ⇒ <b>x = (-1 ± √33) / 4</b>." },
        steps: [
          { badge: "Discriminant", html: "D = 49 - 24 = <b>25</b>" },
          { badge: "Apply Formula", html: "x = (7 ± 5)/4 ⇒ <b>3 or 1/2</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. Determine the nature of the roots of 3x² - 4√3 x + 4 = 0 and find them if real.",
        ans: "<div class='step-line'>a = 3, b = -4√3, c = 4.<br>D = (-4√3)² - 4(3)(4) = 48 - 48 = <b>0</b>.</div><div class='step-line'>Since D = 0, the equation has <b>two equal real roots</b>.</div><div class='step-line'>x = -b/(2a) = 4√3 / 6 = 2√3 / 3 = <b>2/√3</b>.</div><span class='ans-box'>Equal roots: 2/√3, 2/√3</span>",
        teacherNote: "How to square 4√3: square both parts separately → 4² × (√3)² = 16 × 3 = 48! And remember to write the equal root <b>twice</b> (2/√3, 2/√3).",
        practice: { q: "Find the nature and roots of 2x² - 6x + 3 = 0.", ans: "D = 12 &gt; 0 (distinct real); roots = <b>(3 ± √3) / 2</b>." },
        steps: [
          { badge: "Find D", html: "D = 48 - 48 = 0 ⇒ equal real roots" },
          { badge: "Find Roots", html: "x = 4√3 / 6 = <b>2/√3, 2/√3</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q8. Find the roots of 1/(x + 4) - 1/(x - 7) = 11/30 (x ≠ -4, 7).",
        ans: "<div class='step-line'>LHS = [(x - 7) - (x + 4)] / [(x + 4)(x - 7)] = -11 / (x² - 3x - 28).</div><div class='step-line'>Equate to 11/30 and divide both sides by 11:<br>-1 / (x² - 3x - 28) = 1/30 ⇒ x² - 3x - 28 = -30 ⇒ x² - 3x + 2 = 0.</div><div class='step-line'>(x - 1)(x - 2) = 0 ⇒ <b>x = 1 or x = 2</b>.</div><span class='ans-box'>x = 1, 2</span>",
        teacherNote: "Dividing both sides by 11 cancels the big numbers immediately! Also put brackets around (x + 4) when subtracting so the minus flips BOTH terms.",
        practice: { q: "Find the roots of x - 1/x = 3 (x ≠ 0).", ans: "x² - 3x - 1 = 0 ⇒ <b>x = (3 ± √13) / 2</b>." },
        steps: [
          { badge: "Combine LHS", html: "-11 / (x² - 3x - 28) = 11/30" },
          { badge: "Simplify", html: "x² - 3x + 2 = 0 ⇒ (x - 1)(x - 2) = 0" },
          { badge: "Roots", html: "<b>x = 1 or x = 2</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q9", part: "PART D – 5 MARK WORD PROBLEMS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q9. A motor boat whose speed is 18 km/h in still water takes 1 hour more to go 24 km upstream than downstream. Find the speed of the stream.",
        ans: "<div class='step-line'>Let speed of stream = x km/h (0 &lt; x &lt; 18).<br>Upstream speed = 18 - x, Downstream speed = 18 + x.</div><div class='step-line'>24/(18 - x) - 24/(18 + x) = 1<br>24[(18 + x) - (18 - x)] = (18 - x)(18 + x)<br>48x = 324 - x² ⇒ x² + 48x - 324 = 0</div><div class='step-line'>(x + 54)(x - 6) = 0 ⇒ x = 6 (reject -54).</div><span class='ans-box'>Speed of stream = 6 km/h</span>",
        teacherNote: "Upstream is <b>slower</b>, so it takes <b>MORE time</b> — always put upstream time FIRST when subtracting: T(up) - T(down) = 1. Check: 24/12 - 24/24 = 2 - 1 = 1 hr ✓.",
        practice: { q: "A train travels 360 km at uniform speed. If speed had been 5 km/h more, it takes 1 hour less. Find the speed.", ans: "360/x - 360/(x+5) = 1 ⇒ x² + 5x - 1800 = 0 ⇒ <b>40 km/h</b>." },
        steps: [
          { badge: "Set Speeds", html: "Up: 18 - x, Down: 18 + x" },
          { badge: "Time Equation", html: "24/(18 - x) - 24/(18 + x) = 1 ⇒ x² + 48x - 324 = 0" },
          { badge: "Solve", html: "(x + 54)(x - 6) = 0 ⇒ <b>6 km/h</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q10", part: "PART D – 5 MARK WORD PROBLEMS", marks: 5, type: "5 Marks", level: "both",
        q: "Q10. The altitude of a right triangle is 7 cm less than its base. If the hypotenuse is 13 cm, find the other two sides.",
        ans: "<div class='step-line'>Let base = x cm ⇒ altitude = (x - 7) cm.</div><div class='step-line'>By Pythagoras: x² + (x - 7)² = 13² ⇒ 2x² - 14x + 49 = 169 ⇒ 2x² - 14x - 120 = 0 ⇒ x² - 7x - 60 = 0.</div><div class='step-line'>(x - 12)(x + 5) = 0 ⇒ x = 12 (reject -5). Altitude = 12 - 7 = 5 cm.</div><span class='ans-box'>Base = 12 cm, Altitude = 5 cm</span>",
        teacherNote: "Recognise the famous Pythagorean triple <b>(5, 12, 13)</b> — instant mental verification! Also always reject negative lengths.",
        practice: { q: "The hypotenuse of a right triangle is 5 cm and the base is 1 cm longer than the height. Find the sides.", ans: "x² + (x - 1)² = 25 ⇒ <b>4 cm and 3 cm</b>." },
        steps: [
          { badge: "Pythagoras", html: "x² + (x - 7)² = 169 ⇒ x² - 7x - 60 = 0" },
          { badge: "Solve", html: "(x - 12)(x + 5) = 0 ⇒ <b>12 cm and 5 cm</b>" }
        ]
      }
    ],
    mcqs: [
      { q: "The discriminant of 2x² - 4x + 3 = 0 is:", options: ["8", "-8", "40", "-40"], ans: 1, exp: "D = 16 - 24 = -8." },
      { q: "Which equation has two distinct real roots?", options: ["2x² - 3√2 x + 9/4 = 0", "x² + x - 5 = 0", "x² + 3x + 2√2 = 0", "5x² - 3x + 1 = 0"], ans: 1, exp: "D = 1 - 4(1)(-5) = 21 > 0." },
      { q: "Roots of x² - 5x + 6 = 0 are:", options: ["2, 3", "-2, -3", "1, 6", "-1, 6"], ans: 0, exp: "(x - 2)(x - 3) = 0." },
      { q: "If 1/2 is a root of x² + kx - 5/4 = 0, then k is:", options: ["2", "-2", "1/4", "1/2"], ans: 0, exp: "1/4 + k/2 - 5/4 = 0 ⇒ k = 2." },
      { q: "The equation 2x² - √5 x + 1 = 0 has:", options: ["2 distinct real roots", "2 equal real roots", "No real roots", "3 real roots"], ans: 2, exp: "D = 5 - 8 = -3 < 0." },
      { q: "If the roots of ax² + bx + c = 0 are equal, then c equals:", options: ["-b/2a", "b/2a", "-b²/4a", "b²/4a"], ans: 3, exp: "b² - 4ac = 0 ⇒ c = b²/(4a)." },
      { q: "Which of the following has 2 as a root?", options: ["x² - 4x + 5 = 0", "x² + 3x - 12 = 0", "2x² - 7x + 6 = 0", "3x² - 6x - 2 = 0"], ans: 2, exp: "2(4) - 7(2) + 6 = 8 - 14 + 6 = 0." },
      { q: "The positive root of √(3x² + 6) = 9 is:", options: ["3", "4", "5", "√25/3"], ans: 2, exp: "3x² + 6 = 81 ⇒ 3x² = 75 ⇒ x² = 25 ⇒ x = 5." },
      { q: "The value(s) of k for which x² + 4x + k = 0 has real roots:", options: ["k ≤ 4", "k ≥ 4", "k < 4", "k > 4"], ans: 0, exp: "D ≥ 0 ⇒ 16 - 4k ≥ 0 ⇒ k ≤ 4." },
      { q: "A quadratic equation in x can have at most how many roots?", options: ["1", "2", "3", "Infinite"], ans: 1, exp: "Degree 2 ⇒ at most 2 roots." }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 5: ARITHMETIC PROGRESSIONS (Unit II: Algebra)
     ------------------------------------------------------------------------- */
  {
    num: 5,
    id: "m10_ch5",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Arithmetic Progressions",
    summary: "Common difference d, general term aₙ, sum of first n terms Sₙ, n-th term from the end, and real-life Case-Study problems.",
    deletedNote: "Full chapter retained in CBSE 2026–27 (high-scoring chapter in Algebra!).",
    formulas: [
      { title: "n-th Term", expr: "aₙ = a + (n - 1)d" },
      { title: "n-th Term from the End", expr: "l - (n - 1)d" },
      { title: "Sum of First n Terms", expr: "Sₙ = (n/2)[2a + (n - 1)d]" },
      { title: "Sum with Last Term l", expr: "Sₙ = (n/2)(a + l)" },
      { title: "Link between aₙ and Sₙ", expr: "aₙ = Sₙ - Sₙ₋₁" }
    ],
    revisionTable: [
      { topic: "Common difference d", rule: "a₂ - a₁ (must be constant for an AP)" },
      { topic: "n-th term", rule: "aₙ = a + (n - 1)d" },
      { topic: "From the end", rule: "l - (n - 1)d" },
      { topic: "Sum Sₙ", rule: "(n/2)[2a + (n - 1)d] or (n/2)(a + l)" },
      { topic: "Three terms in AP", rule: "Use a - d, a, a + d to cancel d fast" }
    ],
    questions: [
      {
        id: "cbse_m_c5_q1", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Find the common difference and the next term of the AP: -1.2, -3.2, -5.2, -7.2, ...",
        ans: "<div class='step-line'>d = a₂ - a₁ = -3.2 - (-1.2) = <b>-2</b>.</div><div class='step-line'>Next term = -7.2 + (-2) = <b>-9.2</b>.</div><span class='ans-box'>d = -2, Next term = -9.2</span>",
        teacherNote: "When terms are negative, wrap a₁ in brackets: -3.2 - (-1.2) = -3.2 + 1.2 = -2. Never subtract blindly!",
        practice: { q: "Find d and next term of: 3, 3 + √2, 3 + 2√2, ...", ans: "d = <b>√2</b>; next term = <b>3 + 3√2</b>." },
        steps: [
          { badge: "Find d", html: "d = -3.2 - (-1.2) = <b>-2</b>" },
          { badge: "Next Term", html: "-7.2 - 2 = <b>-9.2</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q2", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. For what value of k are 2k, k + 10 and 3k + 2 in AP?",
        ans: "<div class='step-line'>Condition for 3 terms A, B, C in AP: <b>2B = A + C</b>.</div><div class='step-line'>2(k + 10) = 2k + (3k + 2) ⇒ 2k + 20 = 5k + 2 ⇒ 3k = 18 ⇒ <b>k = 6</b>.</div><span class='ans-box'>k = 6</span>",
        teacherNote: "Remember: <b>Middle × 2 = First + Last</b>! Check k = 6: terms are 12, 16, 20 (common difference = 4 ✓).",
        practice: { q: "If k - 1, k + 3, and 3k - 1 are in AP, find k.", ans: "2(k + 3) = 4k - 2 ⇒ 2k = 8 ⇒ <b>k = 4</b>." },
        steps: [
          { badge: "AP Condition", html: "2(k + 10) = 2k + 3k + 2" },
          { badge: "Solve", html: "3k = 18 ⇒ <b>k = 6</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q3", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q3. Which term of the AP: 3, 8, 13, 18, ... is 78?",
        ans: "<div class='step-line'>a = 3, d = 5, aₙ = 78.<br>78 = 3 + (n - 1)(5) ⇒ 75 = 5(n - 1) ⇒ n - 1 = 15 ⇒ <b>n = 16</b>.</div><span class='ans-box'>16th term</span>",
        teacherNote: "n must ALWAYS be a <b>positive whole number</b>. If you ever get a decimal or negative n when asked 'is X a term of this AP?', the answer is NO!",
        practice: { q: "Check whether -150 is a term of the AP: 11, 8, 5, 2, ...", ans: "-150 = 11 + (n-1)(-3) ⇒ 3(n-1) = 161 ⇒ n = 54.67 (not integer) ⇒ <b>No</b>." },
        steps: [
          { badge: "Substitute", html: "78 = 3 + 5(n - 1)" },
          { badge: "Solve", html: "n - 1 = 15 ⇒ <b>n = 16</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q4", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q4. Find the 20th term from the last term of the AP: 3, 8, 13, ..., 253.",
        ans: "<div class='step-line'>Here last term l = 253, d = 5, n = 20.</div><div class='step-line'>n-th term from end = l - (n - 1)d = 253 - 19 × 5 = 253 - 95 = <b>158</b>.</div><span class='ans-box'>158</span>",
        teacherNote: "Super-fast trick: reverse the AP (253, 248, ..., 3) so a = 253 and d = -5! Same formula gives 253 + 19(-5) = 158.",
        practice: { q: "Find the 11th term from the last term of the AP: 10, 7, 4, ..., -62.", ans: "l = -62, d = -3 ⇒ -62 - 10(-3) = -62 + 30 = <b>-32</b>." },
        steps: [
          { badge: "Formula from End", html: "l - (n - 1)d" },
          { badge: "Compute", html: "253 - 19 × 5 = 253 - 95 = <b>158</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q5", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q5. How many two-digit numbers are divisible by 3?",
        ans: "<div class='step-line'>AP: 12, 15, 18, ..., 99 (a = 12, d = 3, aₙ = 99).</div><div class='step-line'>99 = 12 + (n - 1)(3) ⇒ 87 = 3(n - 1) ⇒ n - 1 = 29 ⇒ <b>n = 30</b>.</div><span class='ans-box'>30 numbers</span>",
        teacherNote: "Always verify the FIRST and LAST valid number! Smallest 2-digit multiple of 3 is <b>12</b> (not 3 or 9), and largest is <b>99</b>.",
        practice: { q: "How many three-digit numbers are divisible by 7?", ans: "105, 112, ..., 994 ⇒ 994 = 105 + 7(n-1) ⇒ n - 1 = 127 ⇒ <b>128 numbers</b>." },
        steps: [
          { badge: "Write AP", html: "12, 15, ..., 99 (a = 12, d = 3)" },
          { badge: "Solve for n", html: "87 = 3(n - 1) ⇒ <b>n = 30</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q6", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q6. Find the sum of the first 40 positive integers divisible by 6.",
        ans: "<div class='step-line'>AP: 6, 12, 18, ..., where a = 6, d = 6, n = 40.</div><div class='step-line'>S₄₀ = (40/2)[2(6) + (40 - 1)(6)] = 20[12 + 234] = 20 × 246 = <b>4920</b>.</div><span class='ans-box'>S₄₀ = 4920</span>",
        teacherNote: "Alternative quick check: last term l = 6 × 40 = 240. So S₄₀ = (40/2)(6 + 240) = 20 × 246 = 4920 ✓!",
        practice: { q: "Find the sum of the first 15 multiples of 8.", ans: "S₁₅ = (15/2)(8 + 120) = 15 × 64 = <b>960</b>." },
        steps: [
          { badge: "AP Details", html: "a = 6, d = 6, n = 40" },
          { badge: "Sum Formula", html: "20[12 + 39 × 6] = 20 × 246 = <b>4920</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q7", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q7. Determine the AP whose 3rd term is 16 and the 7th term exceeds the 5th term by 12.",
        ans: "<div class='step-line'>a₇ - a₅ = 12 ⇒ (a + 6d) - (a + 4d) = 12 ⇒ 2d = 12 ⇒ <b>d = 6</b>.</div><div class='step-line'>a₃ = 16 ⇒ a + 2d = 16 ⇒ a + 12 = 16 ⇒ <b>a = 4</b>.</div><span class='ans-box'>AP: 4, 10, 16, 22, ...</span>",
        teacherNote: "'Exceeds' simply means 'is larger by' → subtract! Notice a₇ - a₅ = 2d instantly gives d = 6 without writing two long equations.",
        practice: { q: "Find the 31st term of an AP whose 11th term is 38 and 16th term is 73.", ans: "5d = 35 ⇒ d = 7, a = -32 ⇒ a₃₁ = -32 + 30(7) = <b>178</b>." },
        steps: [
          { badge: "Find d", html: "a₇ - a₅ = 2d = 12 ⇒ <b>d = 6</b>" },
          { badge: "Find a", html: "a + 12 = 16 ⇒ <b>a = 4</b>" },
          { badge: "Write AP", html: "<b>4, 10, 16, 22, ...</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q8", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks (HOTS)", level: "standard",
        q: "Q8. If the sum of the first n terms of an AP is Sₙ = 4n - n², find the first term, common difference, and 10th term.",
        ans: "<div class='step-line'>S₁ = 4(1) - 1² = <b>3</b> ⇒ first term a = 3.</div><div class='step-line'>S₂ = 4(2) - 2² = 4 ⇒ a₂ = S₂ - S₁ = 4 - 3 = 1 ⇒ <b>d = a₂ - a₁ = -2</b>.</div><div class='step-line'>a₁₀ = a + 9d = 3 + 9(-2) = 3 - 18 = <b>-15</b>.</div><span class='ans-box'>a = 3, d = -2, a₁₀ = -15</span>",
        teacherNote: "Quick check shortcut: whenever Sₙ = pn² + qn, the common difference is <b>always d = 2p</b>! Here p = -1 ⇒ d = -2 ✓.",
        practice: { q: "If Sₙ = 3n² + 5n, find the common difference and the first term.", ans: "a₁ = S₁ = <b>8</b>; S₂ = 22 ⇒ a₂ = 14 ⇒ d = <b>6</b>." },
        steps: [
          { badge: "Find a₁ and a₂", html: "a₁ = S₁ = 3, S₂ = 4 ⇒ a₂ = 1" },
          { badge: "Find d & a₁₀", html: "d = 1 - 3 = -2; a₁₀ = 3 - 18 = <b>-15</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q9", part: "PART D – 4 & 5 MARK QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q9. A school plants trees in rows: Row 1 has 5 trees, Row 2 has 8 trees, Row 3 has 11 trees, and so on.<br>(i) How many trees are in Row 12?<br>(ii) How many total trees are planted in the first 10 rows?",
        ans: "<div class='step-line'>AP: 5, 8, 11, ... (a = 5, d = 3).</div><div class='step-line'><b>(i)</b> a₁₂ = 5 + (12 - 1)(3) = 5 + 33 = <b>38 trees</b>.</div><div class='step-line'><b>(ii)</b> S₁₀ = (10/2)[2(5) + (10 - 1)(3)] = 5[10 + 27] = 5 × 37 = <b>185 trees</b>.</div><span class='ans-box'>Row 12: 38 trees • 10 rows: 185 trees</span>",
        teacherNote: "In Case Studies, match the question word carefully: 'in Row 12' means <b>a₁₂</b> (single term); 'total in first 10 rows' means <b>S₁₀</b> (sum)!",
        practice: { q: "In the same plantation, which row will have 62 trees?", ans: "62 = 5 + (n - 1)(3) ⇒ 57 = 3(n - 1) ⇒ <b>Row 20</b>." },
        steps: [
          { badge: "Row 12 (a₁₂)", html: "5 + 11 × 3 = <b>38 trees</b>" },
          { badge: "Total (S₁₀)", html: "5[10 + 27] = <b>185 trees</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q10", part: "PART D – 4 & 5 MARK QUESTIONS", marks: 5, type: "5 Marks (HOTS)", level: "standard",
        q: "Q10. How many terms of the AP: 9, 17, 25, ... must be taken to give a sum of 636?",
        ans: "<div class='step-line'>a = 9, d = 8, Sₙ = 636.</div><div class='step-line'>(n/2)[2(9) + (n - 1)(8)] = 636 ⇒ n(9 + 4n - 4) = 636 ⇒ 4n² + 5n - 636 = 0.</div><div class='step-line'>Split 5n as +53n - 48n: (n - 12)(4n + 53) = 0 ⇒ n = 12 (reject -53/4).</div><span class='ans-box'>n = 12 terms</span>",
        teacherNote: "Divide the bracket inside (n/2)[...] by 2 right away to get n(4n + 5) = 636 — much smaller numbers! Since n counts terms, only positive integers are allowed.",
        practice: { q: "Find the sum of all odd numbers between 0 and 50.", ans: "1, 3, ..., 49 (n = 25) ⇒ S₂₅ = (25/2)(1 + 49) = 25 × 25 = <b>625</b>." },
        steps: [
          { badge: "Set Sₙ = 636", html: "n(4n + 5) = 636 ⇒ 4n² + 5n - 636 = 0" },
          { badge: "Factorise", html: "(n - 12)(4n + 53) = 0 ⇒ <b>n = 12</b>" }
        ]
      }
    ],
    mcqs: [
      { q: "The 30th term of the AP: 10, 7, 4, ... is:", options: ["97", "77", "-77", "-87"], ans: 2, exp: "10 + 29(-3) = -77." },
      { q: "The sum of the first n positive integers is:", options: ["n(n-1)/2", "n(n+1)/2", "n²", "2n+1"], ans: 1, exp: "Sₙ = n(n + 1)/2." },
      { q: "If d = 5, then a₁₈ - a₁₃ equals:", options: ["5", "20", "25", "30"], ans: 2, exp: "5d = 25." },
      { q: "If 2k, k + 10, 3k + 2 are in AP, k equals:", options: ["4", "5", "6", "7"], ans: 2, exp: "2k + 20 = 5k + 2 ⇒ k = 6." },
      { q: "The 11th term of -3, -1/2, 2, ... is:", options: ["28", "22", "-38", "-48.5"], ans: 1, exp: "-3 + 10(5/2) = 22." },
      { q: "The sum of the first 20 odd natural numbers is:", options: ["200", "400", "420", "210"], ans: 1, exp: "Sum of first n odd numbers = n² = 20² = 400." },
      { q: "If aₙ = 3n + 7, the common difference is:", options: ["3", "7", "10", "4"], ans: 0, exp: "Coefficient of n in linear aₙ is d = 3." },
      { q: "The first four terms of AP with a = -2, d = 0 are:", options: ["-2, 0, 2, 4", "-2, -2, -2, -2", "-2, 2, -2, 2", "0, -2, -4, -6"], ans: 1, exp: "Zero common difference keeps every term -2." },
      { q: "In an AP, if a = 3.5, d = 0, n = 101, then aₙ is:", options: ["0", "3.5", "103.5", "104.5"], ans: 1, exp: "3.5 + 100(0) = 3.5." },
      { q: "The 4th term from the end of -11, -8, -5, ..., 49 is:", options: ["37", "40", "43", "58"], ans: 1, exp: "49 - 3(3) = 40." }
    ]
  }
]);
