/* ============================================================================
   CBSE Class 10 Mathematics (NCERT) — Part 1: Chapters 1 to 5
   Units: I (Number Systems) & II (Algebra)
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
    summary: "Fundamental Theorem of Arithmetic, prime factorisation, HCF & LCM relationship, and proof of irrationality of √2, √3, √5 and expressions like 3 + 2√5.",
    deletedNote: "Removed from NCERT (not in exam): Euclid's Division Lemma & Algorithm, and Revisiting Rational Numbers & Decimal Expansions.",
    formulas: [
      { title: "Fundamental Theorem of Arithmetic", expr: "Every composite number = unique product of prime powers (ignoring order)" },
      { title: "HCF–LCM Product Rule (for 2 numbers a, b)", expr: "HCF(a, b) × LCM(a, b) = a × b" },
      { title: "HCF from Prime Factors", expr: "Product of smallest power of each common prime factor" },
      { title: "LCM from Prime Factors", expr: "Product of greatest power of each prime factor involved" },
      { title: "Divisibility Lemma (Prime p)", expr: "If prime p divides a², then p divides a (where a is a positive integer)" }
    ],
    questions: [
      {
        id: "cbse_m_c1_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Find the HCF and LCM of 96 and 404 by prime factorisation method.",
        ans: "96 = 2⁵ × 3<br>404 = 2² × 101<br><br><b>HCF(96, 404)</b> = 2² = <b>4</b><br><b>LCM(96, 404)</b> = (96 × 404) / 4 = 96 × 101 = <b>9696</b>.",
        steps: [
          { badge: "Prime Factorisation", html: "Write each number as a product of primes:<br>96 = 2 × 2 × 2 × 2 × 2 × 3 = <b>2⁵ × 3</b><br>404 = 2 × 2 × 101 = <b>2² × 101</b>" },
          { badge: "Find HCF", html: "Take the smallest power of each common prime factor.<br>Common prime: 2 (smallest power is 2²).<br><b>HCF(96, 404) = 2² = 4</b>" },
          { badge: "Find LCM", html: "Use HCF × LCM = a × b:<br>LCM = (96 × 404) / 4 = 96 × 101 = <b>9696</b>" }
        ]
      },
      {
        id: "cbse_m_c1_q2",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Given that HCF(306, 657) = 9, find LCM(306, 657).",
        ans: "We know that HCF(a, b) × LCM(a, b) = a × b.<br>LCM(306, 657) = (306 × 657) / 9 = 34 × 657 = <b>22,338</b>.",
        steps: [
          { badge: "Formula", html: "For any two positive integers a and b:<br><b>HCF(a, b) × LCM(a, b) = a × b</b>" },
          { badge: "Substitute Values", html: "9 × LCM(306, 657) = 306 × 657<br>LCM = (306 × 657) / 9" },
          { badge: "Simplify", html: "306 / 9 = 34<br>LCM = 34 × 657 = <b>22,338</b>" }
        ]
      },
      {
        id: "cbse_m_c1_q3",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Prove that √5 is an irrational number.",
        ans: "Assume to the contrary that √5 is rational, so √5 = a/b where a, b are co-prime integers (b ≠ 0).<br>Squaring: 5 = a²/b² ⇒ a² = 5b² ⇒ 5 divides a² ⇒ 5 divides a.<br>Let a = 5c. Then (5c)² = 5b² ⇒ 25c² = 5b² ⇒ b² = 5c² ⇒ 5 divides b² ⇒ 5 divides b.<br>Thus 5 is a common factor of a and b, contradicting that a and b are co-prime.<br>Therefore, <b>√5 is irrational</b>.",
        steps: [
          { badge: "Assumption", html: "Assume √5 is rational.<br>Write <b>√5 = a / b</b>, where a and b are co-prime integers and b ≠ 0." },
          { badge: "Show 5 divides a", html: "Square both sides: 5b² = a².<br>So 5 divides a². Since 5 is prime, <b>5 divides a</b>." },
          { badge: "Show 5 divides b", html: "Put a = 5c (c is an integer):<br>5b² = 25c² ⇒ b² = 5c².<br>So 5 divides b², hence <b>5 divides b</b>." },
          { badge: "Contradiction", html: "Both a and b have common factor 5, contradicting that a and b are co-prime.<br>Hence, <b>√5 is irrational</b>." }
        ]
      },
      {
        id: "cbse_m_c1_q4",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Prove that 3 + 2√5 is irrational (given √5 is irrational).",
        ans: "Assume 3 + 2√5 is rational, so 3 + 2√5 = a/b (a, b integers, b ≠ 0).<br>Then 2√5 = (a/b) - 3 = (a - 3b)/b ⇒ √5 = (a - 3b) / (2b).<br>Since a, b are integers, (a - 3b)/(2b) is rational, which implies √5 is rational — a contradiction.<br>Hence <b>3 + 2√5 is irrational</b>.",
        steps: [
          { badge: "Assumption", html: "Assume <b>3 + 2√5 = a / b</b>, where a and b are integers (b ≠ 0)." },
          { badge: "Isolate √5", html: "2√5 = (a / b) - 3 = (a - 3b) / b<br>√5 = <b>(a - 3b) / (2b)</b>" },
          { badge: "Conclusion", html: "RHS is rational (since a, b, 3, 2 are integers), but √5 is irrational.<br>This contradiction proves <b>3 + 2√5 is irrational</b>." }
        ]
      },
      {
        id: "cbse_m_c1_q5",
        marks: 2,
        type: "VSA (2M)",
        level: "standard",
        q: "Check whether 6ⁿ can end with the digit 0 for any natural number n.",
        ans: "For a number to end with digit 0, it must be divisible by 10 = 2 × 5.<br>Prime factorisation of 6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ.<br>The only primes in 6ⁿ are 2 and 3 (5 is absent).<br>By the uniqueness of the Fundamental Theorem of Arithmetic, <b>6ⁿ cannot end with the digit 0 for any natural number n</b>.",
        steps: [
          { badge: "Condition for Ending in 0", html: "Any number ending in 0 must have both <b>2 and 5</b> as prime factors." },
          { badge: "Factorise 6ⁿ", html: "6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ.<br>Prime factor <b>5 is not present</b>." },
          { badge: "Conclude", html: "By Fundamental Theorem of Arithmetic, prime factors are unique.<br>So <b>6ⁿ can never end with 0</b>." }
        ]
      }
    ],
    mcqs: [
      {
        q: "If two positive integers a = p³q² and b = pq³ (p, q are primes), then HCF(a, b) is:",
        options: ["pq", "pq²", "p³q³", "p²q²"],
        ans: 1,
        exp: "HCF takes the smallest powers of common primes: min(3,1)=1 for p, min(2,3)=2 for q ⇒ pq²."
      },
      {
        q: "The exponent of 2 in the prime factorisation of 144 is:",
        options: ["2", "3", "4", "6"],
        ans: 2,
        exp: "144 = 16 × 9 = 2⁴ × 3², so the exponent of 2 is 4."
      },
      {
        q: "The HCF and LCM of 12, 15 and 21 are respectively:",
        options: ["3 and 420", "3 and 210", "6 and 420", "1 and 3780"],
        ans: 0,
        exp: "12 = 2²×3, 15 = 3×5, 21 = 3×7. HCF = 3, LCM = 2²×3×5×7 = 420."
      },
      {
        q: "The product of a non-zero rational number and an irrational number is always:",
        options: ["Rational", "Irrational", "Zero", "An integer"],
        ans: 1,
        exp: "If r (≠ 0) is rational and x is irrational, r·x cannot be rational (otherwise x = (rx)/r would be rational)."
      },
      {
        q: "If HCF(26, 169) = 13, then LCM(26, 169) is:",
        options: ["26", "169", "338", "2197"],
        ans: 2,
        exp: "LCM = (26 × 169) / 13 = 2 × 169 = 338."
      }
    ]
  },

  /* -------------------------------------------------------------------------
     CHAPTER 2: POLYNOMIALS (Unit II: Algebra)
     ------------------------------------------------------------------------- */
  {
    num: 2,
    id: "m10_ch2",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Polynomials",
    summary: "Geometrical meaning of zeroes of a polynomial and the relationship between zeroes and coefficients of a quadratic polynomial.",
    deletedNote: "Removed from NCERT: Division Algorithm for Polynomials.",
    formulas: [
      { title: "Degree & Max Zeroes", expr: "A polynomial of degree n has at most n real zeroes (= x-intercepts of graph)" },
      { title: "Quadratic Polynomial", expr: "p(x) = ax² + bx + c, where a ≠ 0" },
      { title: "Sum of Zeroes (α, β)", expr: "α + β = -b / a" },
      { title: "Product of Zeroes (α, β)", expr: "αβ = c / a" },
      { title: "Form Quadratic from Zeroes", expr: "p(x) = k[x² - (α + β)x + αβ], where k ≠ 0" }
    ],
    questions: [
      {
        id: "cbse_m_c2_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Find a quadratic polynomial whose sum and product of zeroes are -3 and 2 respectively.",
        ans: "Given α + β = -3 and αβ = 2.<br>Required quadratic polynomial: p(x) = k[x² - (α + β)x + αβ]<br>= k[x² - (-3)x + 2] = <b>x² + 3x + 2</b> (for k = 1).",
        steps: [
          { badge: "Standard Form", html: "p(x) = k[x² - (Sum of zeroes)x + (Product of zeroes)]" },
          { badge: "Substitute", html: "Sum = -3, Product = 2<br>p(x) = k[x² - (-3)x + 2] = k[x² + 3x + 2]" },
          { badge: "Answer", html: "Taking k = 1, the polynomial is <b>x² + 3x + 2</b>." }
        ]
      },
      {
        id: "cbse_m_c2_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Find the zeroes of the quadratic polynomial x² + 7x + 10 and verify the relationship between the zeroes and the coefficients.",
        ans: "x² + 7x + 10 = (x + 2)(x + 5) = 0 ⇒ zeroes are <b>α = -2, β = -5</b>.<br>Sum: α + β = -2 + (-5) = -7 = -b/a (-7/1). Verified.<br>Product: αβ = (-2)(-5) = 10 = c/a (10/1). Verified.",
        steps: [
          { badge: "Factorise", html: "Split 7x as 5x + 2x:<br>x² + 5x + 2x + 10 = x(x + 5) + 2(x + 5) = <b>(x + 2)(x + 5)</b>" },
          { badge: "Find Zeroes", html: "x + 2 = 0 ⇒ x = -2<br>x + 5 = 0 ⇒ x = -5<br>Zeroes: <b>-2 and -5</b>" },
          { badge: "Verify Relations", html: "Here a = 1, b = 7, c = 10.<br>α + β = -2 - 5 = <b>-7</b> = -b/a ✓<br>αβ = (-2)(-5) = <b>10</b> = c/a ✓" }
        ]
      },
      {
        id: "cbse_m_c2_q3",
        marks: 3,
        type: "SA (3M)",
        level: "standard",
        q: "If α and β are the zeroes of p(x) = 2x² - 5x + 3, find the value of α² + β².",
        ans: "Here a = 2, b = -5, c = 3.<br>α + β = -b/a = 5/2, αβ = c/a = 3/2.<br>α² + β² = (α + β)² - 2αβ = (5/2)² - 2(3/2) = 25/4 - 3 = <b>13/4</b>.",
        steps: [
          { badge: "Find Sum & Product", html: "a = 2, b = -5, c = 3<br>α + β = 5/2, αβ = 3/2" },
          { badge: "Use Identity", html: "<b>α² + β² = (α + β)² - 2αβ</b>" },
          { badge: "Calculate", html: "= (5/2)² - 2(3/2) = 25/4 - 12/4 = <b>13/4</b>" }
        ]
      },
      {
        id: "cbse_m_c2_q4",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Find the zeroes of t² - 15 and verify the relation with coefficients.",
        ans: "t² - 15 = (t - √15)(t + √15) ⇒ zeroes are <b>√15 and -√15</b>.<br>Sum = √15 - √15 = 0 = -b/a (0/1).<br>Product = (√15)(-√15) = -15 = c/a (-15/1).",
        steps: [
          { badge: "Identity a² - b²", html: "t² - 15 = t² - (√15)² = (t - √15)(t + √15)" },
          { badge: "Zeroes", html: "<b>t = √15</b> and <b>t = -√15</b>" },
          { badge: "Verify", html: "a = 1, b = 0, c = -15.<br>Sum = 0 = -0/1 ✓, Product = -15 = -15/1 ✓" }
        ]
      }
    ],
    mcqs: [
      {
        q: "If the graph of y = p(x) intersects the x-axis at 3 distinct points, the number of zeroes of p(x) is:",
        options: ["1", "2", "3", "0"],
        ans: 2,
        exp: "Each point where y = p(x) cuts the x-axis corresponds to one real zero."
      },
      {
        q: "If one zero of 3x² + 8x + k is the reciprocal of the other, then k equals:",
        options: ["3", "-3", "1/3", "-1/3"],
        ans: 0,
        exp: "Product of zeroes = α · (1/α) = 1 = k/3 ⇒ k = 3."
      },
      {
        q: "The zeroes of x² - 3 are:",
        options: ["3, -3", "√3, -√3", "√3, √3", "9, -9"],
        ans: 1,
        exp: "x² = 3 ⇒ x = ±√3."
      },
      {
        q: "A quadratic polynomial with zeroes -2 and 5 is:",
        options: ["x² - 3x - 10", "x² + 3x - 10", "x² - 3x + 10", "x² + 7x + 10"],
        ans: 0,
        exp: "Sum = -2 + 5 = 3, Product = -10 ⇒ x² - 3x - 10."
      },
      {
        q: "If α, β are zeroes of x² - 4x + 1, then (1/α) + (1/β) is:",
        options: ["1", "-4", "4", "1/4"],
        ans: 2,
        exp: "(1/α) + (1/β) = (α + β)/(αβ) = 4/1 = 4."
      }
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
    summary: "Graphical representation, consistency conditions using coefficient ratios, and algebraic solutions by Substitution & Elimination methods.",
    deletedNote: "Removed from NCERT: Cross-Multiplication Method and equations reducible to a pair of linear equations.",
    formulas: [
      { title: "Standard Form", expr: "a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0" },
      { title: "Unique Solution (Intersecting)", expr: "a₁/a₂ ≠ b₁/b₂  (Consistent)" },
      { title: "Infinitely Many Solutions (Coincident)", expr: "a₁/a₂ = b₁/b₂ = c₁/c₂  (Consistent / Dependent)" },
      { title: "No Solution (Parallel Lines)", expr: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂  (Inconsistent)" }
    ],
    questions: [
      {
        id: "cbse_m_c3_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "For what value of k will the pair kx + 3y - (k - 3) = 0 and 12x + ky - k = 0 have infinitely many solutions?",
        ans: "For infinitely many solutions: a₁/a₂ = b₁/b₂ = c₁/c₂.<br>k/12 = 3/k = (k - 3)/k.<br>From k/12 = 3/k ⇒ k² = 36 ⇒ k = ±6.<br>From 3/k = (k - 3)/k ⇒ 3 = k - 3 ⇒ k = 6.<br>Hence, <b>k = 6</b>.",
        steps: [
          { badge: "Apply Condition", html: "For infinitely many solutions:<br><b>k / 12 = 3 / k = (k - 3) / k</b>" },
          { badge: "First Pair", html: "k² = 36 ⇒ k = 6 or k = -6" },
          { badge: "Check Second Pair", html: "Put k = 6: 3/6 = (6 - 3)/6 = 1/2 ✓<br>Put k = -6: 3/(-6) = -1/2 ≠ (-9)/(-6) = 3/2 ✗<br>Answer: <b>k = 6</b>" }
        ]
      },
      {
        id: "cbse_m_c3_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Solve using the elimination method: 3x + 4y = 10 and 2x - 2y = 2.",
        ans: "Multiply second equation by 2: 4x - 4y = 4.<br>Add to first equation: (3x + 4y) + (4x - 4y) = 10 + 4 ⇒ 7x = 14 ⇒ <b>x = 2</b>.<br>Substitute in 2x - 2y = 2: 4 - 2y = 2 ⇒ 2y = 2 ⇒ <b>y = 1</b>.",
        steps: [
          { badge: "Match y-Coefficients", html: "Eq(1): 3x + 4y = 10<br>Multiply Eq(2) by 2: <b>4x - 4y = 4</b>" },
          { badge: "Add Equations", html: "7x = 14 ⇒ <b>x = 2</b>" },
          { badge: "Substitute x = 2", html: "2(2) - 2y = 2 ⇒ 2y = 2 ⇒ <b>y = 1</b><br>Solution: <b>(2, 1)</b>" }
        ]
      },
      {
        id: "cbse_m_c3_q3",
        marks: 5,
        type: "LA (5M)",
        level: "both",
        q: "The sum of the digits of a two-digit number is 9. Also, nine times this number is twice the number obtained by reversing the order of the digits. Find the number.",
        ans: "Let tens digit = x, units digit = y. Original number = 10x + y, reversed = 10y + x.<br>Eq(1): x + y = 9.<br>Eq(2): 9(10x + y) = 2(10y + x) ⇒ 90x + 9y = 20y + 2x ⇒ 88x - 11y = 0 ⇒ 8x - y = 0 ⇒ y = 8x.<br>Substitute in Eq(1): x + 8x = 9 ⇒ 9x = 9 ⇒ x = 1, y = 8.<br>The number is <b>18</b>.",
        steps: [
          { badge: "Define Variables", html: "Tens digit = x, Units digit = y.<br>Original number = <b>10x + y</b>, Reversed = <b>10y + x</b>." },
          { badge: "Form Equations", html: "Eq(1): x + y = 9<br>Eq(2): 9(10x + y) = 2(10y + x) ⇒ 88x = 11y ⇒ <b>y = 8x</b>" },
          { badge: "Solve", html: "x + 8x = 9 ⇒ x = 1, y = 8<br>Required number = 10(1) + 8 = <b>18</b><br>Check: 9 × 18 = 162 = 2 × 81 ✓" }
        ]
      },
      {
        id: "cbse_m_c3_q4",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Solve by substitution method: s - t = 3 and s/3 + t/2 = 6.",
        ans: "From Eq(1): s = t + 3.<br>Multiply Eq(2) by 6: 2s + 3t = 36.<br>Substitute s = t + 3: 2(t + 3) + 3t = 36 ⇒ 5t + 6 = 36 ⇒ 5t = 30 ⇒ <b>t = 6</b>.<br>Then s = 6 + 3 = <b>9</b>.",
        steps: [
          { badge: "Express s in terms of t", html: "From s - t = 3, we get <b>s = t + 3</b>." },
          { badge: "Clear Fractions", html: "Multiply s/3 + t/2 = 6 by 6:<br><b>2s + 3t = 36</b>" },
          { badge: "Substitute & Solve", html: "2(t + 3) + 3t = 36 ⇒ 5t = 30 ⇒ <b>t = 6</b><br>s = 6 + 3 = <b>9</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "The lines 2x + 3y = 9 and 4x + 6y = 18 are:",
        options: ["Intersecting", "Parallel", "Coincident", "Perpendicular"],
        ans: 2,
        exp: "a₁/a₂ = 2/4 = 1/2, b₁/b₂ = 3/6 = 1/2, c₁/c₂ = 9/18 = 1/2 ⇒ coincident lines."
      },
      {
        q: "If x = a, y = b is the solution of x - y = 2 and x + y = 4, then (a, b) is:",
        options: ["(3, 1)", "(3, 5)", "(5, 3)", "(-1, -3)"],
        ans: 0,
        exp: "Adding gives 2x = 6 ⇒ x = 3; then y = 4 - 3 = 1."
      },
      {
        q: "For what value of k is the pair 3x + y = 1 and (2k - 1)x + (k - 1)y = 2k + 1 inconsistent (parallel)?",
        options: ["1", "2", "-1", "0"],
        ans: 1,
        exp: "3/(2k-1) = 1/(k-1) ⇒ 3k - 3 = 2k - 1 ⇒ k = 2. Check c ratio: 1/5 ≠ 1, so parallel."
      },
      {
        q: "The pair of equations x = 0 and y = -5 graphically represents lines that:",
        options: ["Are parallel", "Are coincident", "Intersect at (0, -5)", "Intersect at (-5, 0)"],
        ans: 2,
        exp: "x = 0 (y-axis) and y = -5 meet at (0, -5)."
      },
      {
        q: "If 217x + 131y = 913 and 131x + 217y = 827, then x + y is:",
        options: ["5", "6", "7", "8"],
        ans: 0,
        exp: "Add both equations: 348(x + y) = 1740 ⇒ x + y = 1740 / 348 = 5."
      }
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
    summary: "Standard form ax² + bx + c = 0, solution by factorisation and the quadratic formula, discriminant and nature of roots.",
    deletedNote: "Removed from NCERT: Completing the Square Method.",
    formulas: [
      { title: "Standard Form", expr: "ax² + bx + c = 0, where a ≠ 0" },
      { title: "Quadratic Formula", expr: "x = (-b ± √(b² - 4ac)) / (2a)" },
      { title: "Discriminant (D)", expr: "D = b² - 4ac" },
      { title: "Nature of Roots", expr: "D > 0: 2 distinct real roots • D = 0: 2 equal real roots • D < 0: No real roots" }
    ],
    questions: [
      {
        id: "cbse_m_c4_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Find the value of k so that the quadratic equation kx(x - 2) + 6 = 0 has two equal real roots.",
        ans: "Expand: kx² - 2kx + 6 = 0. Here a = k, b = -2k, c = 6.<br>For equal roots, D = b² - 4ac = 0 ⇒ (-2k)² - 4(k)(6) = 0 ⇒ 4k² - 24k = 0 ⇒ 4k(k - 6) = 0.<br>Since a = k ≠ 0 (for quadratic), <b>k = 6</b>.",
        steps: [
          { badge: "Write in Standard Form", html: "kx² - 2kx + 6 = 0<br>a = k, b = -2k, c = 6" },
          { badge: "Set D = 0", html: "(-2k)² - 4(k)(6) = 0<br>4k² - 24k = 0 ⇒ 4k(k - 6) = 0" },
          { badge: "Reject k = 0", html: "k = 0 makes it non-quadratic, so <b>k = 6</b>." }
        ]
      },
      {
        id: "cbse_m_c4_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Find the roots of 2x² - 7x + 3 = 0 using the quadratic formula.",
        ans: "a = 2, b = -7, c = 3.<br>D = (-7)² - 4(2)(3) = 49 - 24 = 25.<br>x = (7 ± √25) / 4 = (7 ± 5) / 4.<br>So <b>x = 3</b> or <b>x = 1/2</b>.",
        steps: [
          { badge: "Find Discriminant", html: "a = 2, b = -7, c = 3<br>D = b² - 4ac = 49 - 24 = <b>25</b>" },
          { badge: "Apply Formula", html: "x = (7 ± 5) / (2 × 2) = (7 ± 5) / 4" },
          { badge: "Roots", html: "x = 12/4 = <b>3</b> or x = 2/4 = <b>1/2</b>" }
        ]
      },
      {
        id: "cbse_m_c4_q3",
        marks: 5,
        type: "LA (5M)",
        level: "standard",
        q: "A motor boat whose speed is 18 km/h in still water takes 1 hour more to go 24 km upstream than to return downstream to the same spot. Find the speed of the stream.",
        ans: "Let speed of stream = x km/h (0 < x < 18).<br>Upstream speed = (18 - x), Downstream speed = (18 + x).<br>Time equation: 24/(18 - x) - 24/(18 + x) = 1.<br>24[(18 + x) - (18 - x)] = (18 - x)(18 + x) ⇒ 48x = 324 - x² ⇒ x² + 48x - 324 = 0.<br>(x + 54)(x - 6) = 0 ⇒ x = 6 (rejecting x = -54).<br>Speed of the stream = <b>6 km/h</b>.",
        steps: [
          { badge: "Set Up Speeds", html: "Let stream speed = x km/h.<br>Upstream = 18 - x, Downstream = 18 + x." },
          { badge: "Form Equation", html: "24/(18 - x) - 24/(18 + x) = 1<br>48x = 324 - x² ⇒ <b>x² + 48x - 324 = 0</b>" },
          { badge: "Factorise", html: "(x + 54)(x - 6) = 0 ⇒ x = 6 or -54<br>Speed is positive, so stream speed = <b>6 km/h</b>." }
        ]
      },
      {
        id: "cbse_m_c4_q4",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Determine the nature of the roots of 3x² - 4√3 x + 4 = 0 and find them if real.",
        ans: "a = 3, b = -4√3, c = 4.<br>D = (-4√3)² - 4(3)(4) = 48 - 48 = 0.<br>Since D = 0, the equation has <b>two equal real roots</b>.<br>x = -b/(2a) = 4√3 / 6 = <b>2√3 / 3</b> (or <b>2/√3</b>).",
        steps: [
          { badge: "Discriminant", html: "D = (-4√3)² - 4(3)(4) = 48 - 48 = <b>0</b>" },
          { badge: "Nature", html: "Since D = 0, there are <b>two equal real roots</b>." },
          { badge: "Roots", html: "x = (4√3) / 6 = <b>2 / √3, 2 / √3</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "The discriminant of 2x² - 4x + 3 = 0 is:",
        options: ["8", "-8", "40", "-40"],
        ans: 1,
        exp: "D = (-4)² - 4(2)(3) = 16 - 24 = -8."
      },
      {
        q: "Which of the following equations has two distinct real roots?",
        options: ["2x² - 3√2 x + 9/4 = 0", "x² + x - 5 = 0", "x² + 3x + 2√2 = 0", "5x² - 3x + 1 = 0"],
        ans: 1,
        exp: "For x² + x - 5 = 0, D = 1 - 4(1)(-5) = 21 > 0."
      },
      {
        q: "The roots of x² - 5x + 6 = 0 are:",
        options: ["2, 3", "-2, -3", "1, 6", "-1, 6"],
        ans: 0,
        exp: "x² - 5x + 6 = (x - 2)(x - 3) = 0 ⇒ x = 2, 3."
      },
      {
        q: "If 1/2 is a root of x² + kx - 5/4 = 0, then the value of k is:",
        options: ["2", "-2", "1/4", "1/2"],
        ans: 0,
        exp: "1/4 + k/2 - 5/4 = 0 ⇒ k/2 = 1 ⇒ k = 2."
      },
      {
        q: "The quadratic equation 2x² - √5 x + 1 = 0 has:",
        options: ["Two distinct real roots", "Two equal real roots", "No real roots", "More than 2 real roots"],
        ans: 2,
        exp: "D = (-√5)² - 4(2)(1) = 5 - 8 = -3 < 0 ⇒ no real roots."
      }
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
    summary: "General term aₙ, common difference d, sum of first n terms Sₙ, and real-life word problems / case studies on AP.",
    deletedNote: "Full chapter retained in CBSE 2026–27 (high weightage in Algebra unit).",
    formulas: [
      { title: "n-th Term of AP", expr: "aₙ = a + (n - 1)d" },
      { title: "n-th Term from the End", expr: "l - (n - 1)d" },
      { title: "Sum of First n Terms (with d)", expr: "Sₙ = (n/2) [2a + (n - 1)d]" },
      { title: "Sum of First n Terms (with last term l)", expr: "Sₙ = (n/2) (a + l)" },
      { title: "Relation between aₙ and Sₙ", expr: "aₙ = Sₙ - Sₙ₋₁" }
    ],
    questions: [
      {
        id: "cbse_m_c5_q1",
        marks: 2,
        type: "VSA (2M)",
        level: "both",
        q: "Which term of the AP: 3, 8, 13, 18, ... is 78?",
        ans: "Here a = 3, d = 8 - 3 = 5, aₙ = 78.<br>aₙ = a + (n - 1)d ⇒ 78 = 3 + (n - 1)(5) ⇒ 75 = 5(n - 1) ⇒ n - 1 = 15 ⇒ <b>n = 16</b>.<br>So the <b>16th term</b> is 78.",
        steps: [
          { badge: "Identify Values", html: "a = 3, d = 5, aₙ = 78" },
          { badge: "Use n-th Term Formula", html: "78 = 3 + (n - 1) × 5<br>75 = 5(n - 1)" },
          { badge: "Solve for n", html: "n - 1 = 15 ⇒ <b>n = 16</b> (16th term)" }
        ]
      },
      {
        id: "cbse_m_c5_q2",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "Find the sum of the first 40 positive integers divisible by 6.",
        ans: "AP is 6, 12, 18, ..., where a = 6, d = 6, n = 40.<br>S₄₀ = (40/2)[2(6) + (40 - 1)(6)] = 20[12 + 234] = 20 × 246 = <b>4920</b>.",
        steps: [
          { badge: "Form AP", html: "6, 12, 18, ... ⇒ a = 6, d = 6, n = 40" },
          { badge: "Apply Sum Formula", html: "S₄₀ = (40/2)[2(6) + 39 × 6]" },
          { badge: "Compute", html: "= 20[12 + 234] = 20 × 246 = <b>4920</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q3",
        marks: 3,
        type: "SA (3M)",
        level: "both",
        q: "How many two-digit numbers are divisible by 3?",
        ans: "First two-digit multiple of 3 is 12; last is 99. d = 3.<br>99 = 12 + (n - 1)(3) ⇒ 87 = 3(n - 1) ⇒ n - 1 = 29 ⇒ <b>n = 30</b>.",
        steps: [
          { badge: "Write AP", html: "12, 15, 18, ..., 99<br>a = 12, d = 3, aₙ = 99" },
          { badge: "Solve", html: "99 - 12 = 3(n - 1) ⇒ 87 = 3(n - 1)" },
          { badge: "Result", html: "n - 1 = 29 ⇒ <b>n = 30 numbers</b>" }
        ]
      },
      {
        id: "cbse_m_c5_q4",
        marks: 4,
        type: "Case Study (4M)",
        level: "both",
        q: "A school plants trees in rows such that Row 1 has 5 trees, Row 2 has 8 trees, Row 3 has 11 trees, and so on.<br>(i) How many trees are in Row 12?<br>(ii) How many total trees are planted in the first 10 rows?",
        ans: "AP: 5, 8, 11, ... with a = 5, d = 3.<br>(i) a₁₂ = 5 + (12 - 1)(3) = 5 + 33 = <b>38 trees</b>.<br>(ii) S₁₀ = (10/2)[2(5) + (10 - 1)(3)] = 5[10 + 27] = 5 × 37 = <b>185 trees</b>.",
        steps: [
          { badge: "Identify AP", html: "a = 5, d = 8 - 5 = 3" },
          { badge: "Row 12 (a₁₂)", html: "a₁₂ = 5 + 11 × 3 = 5 + 33 = <b>38 trees</b>" },
          { badge: "Total in 10 Rows (S₁₀)", html: "S₁₀ = 5[10 + 9 × 3] = 5 × 37 = <b>185 trees</b>" }
        ]
      }
    ],
    mcqs: [
      {
        q: "The 30th term of the AP: 10, 7, 4, ... is:",
        options: ["97", "77", "-77", "-87"],
        ans: 2,
        exp: "a = 10, d = -3. a₃₀ = 10 + 29(-3) = 10 - 87 = -77."
      },
      {
        q: "The sum of the first n positive integers is:",
        options: ["n(n - 1)/2", "n(n + 1)/2", "n²", "2n + 1"],
        ans: 1,
        exp: "AP 1, 2, ..., n has Sₙ = (n/2)(1 + n) = n(n + 1)/2."
      },
      {
        q: "If the common difference of an AP is 5, then a₁₈ - a₁₃ equals:",
        options: ["5", "20", "25", "30"],
        ans: 2,
        exp: "a₁₈ - a₁₃ = (18 - 13)d = 5 × 5 = 25."
      },
      {
        q: "If 2k, k + 10 and 3k + 2 are in AP, then k equals:",
        options: ["4", "5", "6", "7"],
        ans: 2,
        exp: "2(k + 10) = 2k + (3k + 2) ⇒ 2k + 20 = 5k + 2 ⇒ 3k = 18 ⇒ k = 6."
      },
      {
        q: "The 11th term of the AP: -3, -1/2, 2, ... is:",
        options: ["28", "22", "-38", "-48.5"],
        ans: 1,
        exp: "a = -3, d = 5/2. a₁₁ = -3 + 10(5/2) = -3 + 25 = 22."
      }
    ]
  }
]);
