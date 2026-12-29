// ============================================================================
// Vunnal Mudiyum (உன்னால் முடியும்) - 10-Stage "Identify – Understand – Apply" Coach
// Tailored for struggling / dull students across Maths Chapters 1-8 (EM & TM)
// Attaches `.coach10` (sampleQ, stages[1..10], practice) to every formula object.
// ============================================================================
(function () {
  'use strict';

  function c(sampleQ, s1, s2, s3, s4, clues, s6, s7, s8, s9, s10, pq, opts, ans, exp) {
    return {
      sampleQ: sampleQ,
      clues: clues,
      stages: [
        { num: 1, titleEn: 'What is the meaning?', titleTa: 'இதன் பொருள் என்ன?', text: s1 },
        { num: 2, titleEn: 'Why do we need it?', titleTa: 'இது ஏன் தேவைப்படுகிறது?', text: s2 },
        { num: 3, titleEn: 'Where is it used?', titleTa: 'இது எங்கே பயன்படுகிறது?', text: s3 },
        { num: 4, titleEn: 'How to identify the question?', titleTa: 'வினாவை எப்படி அடையாளம் காண்பது?', text: s4 },
        { num: 5, titleEn: 'Which words give us a clue?', titleTa: 'எந்த வார்த்தைகள் துப்பு தருகின்றன?', text: clues.join('  •  '), isClue: true },
        { num: 6, titleEn: 'Which formula should we select?', titleTa: 'எந்தச் சூத்திரத்தைத் தேர்ந்தெடுக்க வேண்டும்?', text: s6, isFormula: true },
        { num: 7, titleEn: 'Where do the numbers come from?', titleTa: 'எண்கள் எங்கிருந்து கிடைத்தன?', text: s7 },
        { num: 8, titleEn: 'How to substitute step by step?', titleTa: 'படிப்படியாகப் பிரதியிடுவது எப்படி?', text: s8 },
        { num: 9, titleEn: 'How to calculate the answer?', titleTa: 'விடையைக் கணக்கிடுவது எப்படி?', text: s9 },
        { num: 10, titleEn: 'How to check the final answer?', titleTa: 'இறுதி விடையை எப்படிச் சரிபார்ப்பது?', text: s10 }
      ],
      practice: {
        q: pq,
        clues: clues,
        options: opts,
        ans: ans,
        exp: exp
      }
    };
  }

  // --------------------------------------------------------------------------
  // ENGLISH MEDIUM (Units 1 to 8)
  // --------------------------------------------------------------------------
  const COACH_EM = {
    1: [
      // 1. Cartesian Product
      c(
        'If A has 2 elements and B has 3 elements, find the number of elements in A × B.',
        'Cartesian Product means pairing every element of the first set A with every element of the second set B, like matching 2 shirts with 3 pants.',
        'Instead of listing and counting every single pair one by one, multiplication gives the total count in 2 seconds! Each of the 2 elements in A gives 3 pairs: 3 + 3 = 6, which is 2 × 3 = 6.',
        'Used in Unit 1 (1M & 2M) whenever a question asks for pairs (a, b) or total count of pairs in A × B or B × A.',
        'Look for two sets (or their counts) and the "×" symbol between capital set letters like A × B.',
        ['Number of elements', 'Cartesian product', 'A × B', 'n(A × B)'],
        'n(A × B) = n(A) × n(B)',
        '• 2 comes from counting elements in set A: n(A) = 2.\n• 3 comes from counting elements in set B: n(B) = 3.',
        'Substitute n(A) = 2 and n(B) = 3 into the formula:\nn(A × B) = 2 × 3',
        'Multiply 2 × 3 = 6. Total number of ordered pairs = 6.',
        'List mentally: 1st item of A pairs with 3 items of B (3 pairs) + 2nd item of A pairs with 3 items of B (3 pairs) = 6. Matches!',
        'If A has 4 elements and B has 5 elements, find the number of elements in A × B. Which formula should you select?',
        ['Area of a triangle', 'Number of elements in Cartesian product: n(A) × n(B)', 'Distance formula', 'Arithmetic progression formula'],
        1,
        'The clue words "elements" and "A × B" tell us directly to multiply n(A) × n(B) = 4 × 5 = 20.'
      ),
      // 2. Distributive Laws
      c(
        'Let A = {0, 1}, B = {2, 3, 4}, C = {3, 5}. Verify A × (B ∪ C) = (A × B) ∪ (A × C).',
        'Just like 2 × (3 + 4) = (2×3) + (2×4) in numbers, Cartesian product × distributes over Union (∪) and Intersection (∩) of sets.',
        'It proves that grouping sets first (B ∪ C) and pairing, or pairing first and joining later, gives the exact same pairs.',
        'Used in Unit 1 (5M compulsory proofs) with three sets A, B, C and symbols ∪ or ∩.',
        'Look for three sets A, B, C, the word "Verify / Show that", and brackets with ∪ or ∩.',
        ['Verify', 'Show that', 'B ∪ C', 'B ∩ C', 'A × (B ∪ C)'],
        'A × (B ∪ C) = (A × B) ∪ (A × C)   |   A × (B ∩ C) = (A × B) ∩ (A × C)',
        '• A = {0, 1} (Whole numbers < 2)\n• B = {2, 3, 4} (Natural numbers 1 < x ≤ 4)\n• C = {3, 5}',
        'LHS: First find B ∪ C = {2, 3, 4, 5}, then pair A × (B ∪ C).\nRHS: Find A × B and A × C separately, then combine with ∪.',
        'LHS has 2 × 4 = 8 pairs; RHS also combines to the exact same 8 pairs. Hence LHS = RHS.',
        'Count the pairs on both sides: n(LHS) must equal n(RHS) = 8, and no pair should be repeated!',
        'If A = {1, 2}, B = {3, 4}, C = {4, 5} and the question says "Verify A × (B ∩ C) = (A × B) ∩ (A × C)", which rule do you apply?',
        ['Quadratic formula', 'Distributive law of Cartesian product over intersection', 'Slope of a line', 'Standard deviation'],
        1,
        'Three sets with × and ∩ inside brackets clearly mean Distributive Law of Cartesian Product.'
      ),
      // 3. Relations
      c(
        'Let A = {1, 2, 3, 4} and R = {(x, y) | y = x + 3, x ∈ {0, 1, 2}}. Find Domain and Range.',
        'A Relation is a rule that connects selected numbers from an input set (x) to an output set (y).',
        'In real life, not every pair is connected—we need a filter rule (like y = x + 3) to pick valid pairs and name their inputs (Domain) and outputs (Range).',
        'Used in Unit 1 Ex 1.2 (2M & 5M): Arrow diagram, Graph, Roster form, Domain & Range.',
        'Look for an equation connecting x and y inside curly braces {(x, y) | ...} plus "Domain" or "Range".',
        ['Relation R', 'Domain', 'Range', 'Arrow diagram', '{(x, y) | ...}'],
        'Domain = all valid x values  |  Range = all resulting y values',
        '• x values come from the given set {0, 1, 2}.\n• Rule y = x + 3 tells us what to add to each x.',
        '• x = 0 → y = 0 + 3 = 3\n• x = 1 → y = 1 + 3 = 4\n• x = 2 → y = 2 + 3 = 5',
        'Pairs R = {(0,3), (1,4), (2,5)}. Domain = {0, 1, 2}, Range = {3, 4, 5}.',
        'Check: Does every y value exist inside the allowed co-domain? Are first numbers in Domain and second numbers in Range?',
        'Given R = {(x, y) | y = 2x, x ∈ {1, 2, 3}}. The question asks to find its Domain and Range. What concept should you use?',
        ['Relation: Substitute x into y = 2x to list pairs (x, y)', 'Euclid Division Lemma', 'Pythagoras Theorem', 'Probability Addition Theorem'],
        0,
        'Clue words "{(x, y) | y = 2x}", "Domain", and "Range" mean Relations.'
      ),
      // 4. Function Tests
      c(
        'Check whether f = {(1, 2), (2, 4), (3, 6)} from A={1,2,3} to B={2,4,6,8} is One-to-One or Onto.',
        'A Function is a special rule where every input x has ONE and ONLY ONE output y (no confusion, no missing input).',
        'Testing Vertical/Horizontal lines or arrow diagrams instantly tells us whether a graph/rule is a valid Function or One-to-One.',
        'Used in Unit 1 Ex 1.3 & 1.4 (1M, 2M, 5M): Identifying Functions, One-to-One, Onto, Bijection.',
        'Look for "Function", "One-to-One", "Onto", "Vertical Line Test", or "Horizontal Line Test".',
        ['Function', 'One-to-One', 'Onto', 'Bijection', 'Line Test'],
        'Vertical line hits ≤ 1 point → Function  |  Horizontal line hits ≤ 1 point → One-to-One',
        '• Inputs A = {1, 2, 3} each map to 2, 4, 6.\n• Co-domain B = {2, 4, 6, 8} has an extra unused 8.',
        'Check 1-1: Do 1, 2, 3 go to different outputs? Yes (2, 4, 6).\nCheck Onto: Is every item in B used? No, 8 is left out.',
        'Therefore, f is One-to-One, but NOT Onto.',
        'Remember: "All A used once = Function; Different B = One-to-One; No leftover in B = Onto."',
        'A graph is drawn and the question asks: "Does this curve represent a ONE-TO-ONE function?" Which test should you select?',
        ['Horizontal Line Test', 'Shoelace Formula', 'Euclid Algorithm', 'Midpoint Formula'],
        0,
        'Clue words "graph" + "one-to-one" point directly to the Horizontal Line Test.'
      ),
      // 5. Composition of Functions
      c(
        'If f(x) = 2x − 1 and g(x) = x + 3, find (f ∘ g)(x).',
        'Composition (f ∘ g) means chaining two machines together: the output of g(x) goes straight inside f(x).',
        'It lets us combine two steps into a single fast formula instead of calculating twice.',
        'Used in Unit 1 Ex 1.5 (2M & 5M): Find f ∘ g, g ∘ f, or verify (f ∘ g) ∘ h = f ∘ (g ∘ h).',
        'Look for the small open circle symbol "∘" between functions, like f ∘ g or (f ∘ g)(x).',
        ['f ∘ g', 'g ∘ f', '(f ∘ g) ∘ h', 'Composition'],
        '(f ∘ g)(x) = f( g(x) )',
        '• Inner function is g(x) = x + 3.\n• Outer function is f(x) = 2x − 1 (here "x" is the empty box waiting for g(x)!).',
        'Replace "x" inside f(x) with the entire g(x) = (x + 3):\nf(g(x)) = 2(x + 3) − 1',
        'Expand: 2x + 6 − 1 = 2x + 5.',
        'Test with x = 1: g(1) = 4, f(4) = 2(4)−1 = 7. And 2(1)+5 = 7. Both match!',
        'If f(x) = x² and g(x) = x + 1, find (f ∘ g)(x). Which formula rule should you start with?',
        ['(f ∘ g)(x) = f(x) × g(x)', '(f ∘ g)(x) = f(g(x))', 'f(x) + g(x)', 'y = mx + c'],
        1,
        'The circle symbol "∘" means function composition: feed the right function g(x) inside the left function f.'
      )
    ],

    2: [
      // 1. Euclid
      c(
        'Find the HCF of 396 and 504 using Euclid’s Division Algorithm.',
        'Euclid’s Lemma is simply repeated division: keep dividing the divisor by the remainder until nothing is left.',
        'For large numbers, listing all factors takes too long; Euclid’s steps give the exact HCF cleanly.',
        'Used in Unit 2 Ex 2.1 & 2.2 (1M, 2M, 5M).',
        'Look for "HCF", "Euclid’s division", "highest common factor", or "remainder".',
        ['HCF', 'Euclid', 'Division Lemma', 'Remainder'],
        'a = bq + r,  where 0 ≤ r < b',
        '• Larger number is a = 504.\n• Smaller number is b = 396.',
        '504 = 396 × 1 + 108\n396 = 108 × 3 + 72\n108 = 72 × 1 + 36\n72 = 36 × 2 + 0',
        'Since remainder became 0 at divisor 36, HCF = 36.',
        'Check: Does 36 divide both 396 (36×11) and 504 (36×14)? Yes!',
        'Find the HCF of 252525 and 363636 using division algorithm. Which formula should you select?',
        ['a = bq + r (Euclid’s Division Lemma)', 'tₙ = a + (n − 1)d', 'n(n + 1)/2', 'πr²h'],
        0,
        'Clues "HCF" and "division algorithm" mean Euclid’s Division Lemma: a = bq + r.'
      ),
      // 2. AP
      c(
        'Find the 19th term of the A.P. −11, −15, −19, ...',
        'An Arithmetic Progression (A.P.) is a number ladder where each step adds (or subtracts) the exact same number d.',
        'Instead of writing 19 numbers by hand, the formula jumps straight to the 19th step.',
        'Used in Unit 2 Ex 2.5 & 2.6 (2M & 5M): finding tₙ, number of terms n, or sum Sₙ.',
        'Look for constant difference between terms, "A.P.", "19th term", "divisible by", or "sum of terms".',
        ['A.P.', '19th term', 'Common difference', 'Sum of n terms'],
        'tₙ = a + (n − 1)d   |   n = [(l − a)/d] + 1   |   Sₙ = (n/2)[a + l]',
        '• First number a = −11.\n• Jump d = t₂ − t₁ = −15 − (−11) = −4.\n• Position asked n = 19.',
        't₁₉ = −11 + (19 − 1)(−4) = −11 + 18(−4)',
        't₁₉ = −11 − 72 = −83.',
        'Notice terms go down by 4 each time (−11, −15, −19...), so the 19th term MUST be a negative number smaller than −19. −83 makes sense!',
        'Find the sum of all natural numbers between 300 and 600 divisible by 7. Which pair of formulas should you select?',
        ['GP nth term & S∞', 'AP: n = [(l−a)/d]+1 and Sₙ = (n/2)[a+l]', 'Special series Σn³', 'Quadratic formula'],
        1,
        'Numbers divisible by 7 increase by a constant +7 each step, so it is an A.P. with d = 7!'
      ),
      // 3. GP
      c(
        'Find the sum of the first 6 terms of the G.P. 5, 15, 45, ...',
        'A Geometric Progression (G.P.) is a sequence where you MULTIPLY by the same ratio r at every step.',
        'Multiplication grows numbers super fast, so G.P. formulas compute big sums or distant terms accurately.',
        'Used in Unit 2 Ex 2.7 & 2.8 (1M, 2M, 5M) and 5 + 55 + 555 + ... problems.',
        'Look for constant multiplication ratio (t₂/t₁ = t₃/t₂), "G.P.", or repeating digit series like 5+55+555.',
        ['G.P.', 'Common ratio', '5 + 55 + 555', 'Product of terms'],
        'tₙ = a·rⁿ⁻¹   |   Sₙ = a(rⁿ − 1)/(r − 1)  (when r > 1)',
        '• First term a = 5.\n• Ratio r = 15 / 5 = 3 (> 1).\n• Number of terms n = 6.',
        'S₆ = 5(3⁶ − 1) / (3 − 1) = 5(729 − 1) / 2',
        'S₆ = 5(728) / 2 = 5 × 364 = 1820.',
        'Check: 5 + 15 + 45 + 135 + 405 + 1215 = 1820. Exact match!',
        'If each term of a sequence is 3 times the previous term (2, 6, 18, 54...), which formula family applies?',
        ['Arithmetic Progression (AP)', 'Geometric Progression (GP)', 'Sum of squares Σn²', 'Euclid Lemma'],
        1,
        'Multiplying by a constant factor (×3) means Geometric Progression (GP) with r = 3.'
      ),
      // 4. Special Series
      c(
        'Find the sum of 16² + 17² + ... + 30².',
        'Special Series formulas are shortcuts for adding natural numbers (1+2+...), their squares (1²+2²+...), or cubes (1³+2³+...).',
        'Adding 15 squared numbers by hand is slow and error-prone; Σn² gives the answer in 3 lines.',
        'Used in Unit 2 Ex 2.9 (2M & 5M).',
        'Look for powers ² or ³ in a continuous series like 1² + 2² + ... + n² or 16² + ... + 30².',
        ['1² + 2² + ...', '1³ + 2³ + ...', 'Sum of squares', 'Sum of cubes'],
        'Σn² = n(n + 1)(2n + 1) / 6   |   Middle series = (1² to 30²) − (1² to 15²)',
        '• Upper end is 30 → n = 30.\n• Missing start is 1 to 15 → subtract n = 15.',
        '• Sum(1..30) = 30×31×61 / 6 = 9,455\n• Sum(1..15) = 15×16×31 / 6 = 1,240',
        '9,455 − 1,240 = 8,215.',
        'Notice we subtract up to 15² (NOT 16²), because 16² must stay inside our answer!',
        'To evaluate 1³ + 2³ + 3³ + ... + 10³, which formula should you select?',
        ['n(n + 1) / 2', '[n(n + 1) / 2]²', 'n(n + 1)(2n + 1) / 6', 'a + (n − 1)d'],
        1,
        'Powers of 3 (cubes) always use Σn³ = [n(n + 1)/2]²!'
      )
    ],

    3: [
      // 1. 3-var & GCD/LCM
      c(
        'Solve: (1) x + y + z = 5, (2) 2x − y + z = 9, (3) x − 2y + 3z = 16.',
        'A 3-variable linear system is three clues hiding three mystery numbers x, y, z.',
        'Eliminating one variable twice shrinks a scary 3-unknown puzzle into a simple 2-unknown puzzle.',
        'Used in Unit 3 Ex 3.1 (5M) and Ex 3.2–3.3 (GCD × LCM = f × g).',
        'Look for three equations with x, y, z OR "GCD", "LCM", "f(x) × g(x)".',
        ['Three variables', 'x, y, z', 'GCD', 'LCM'],
        'Eliminate SAME variable from (1)&(2) and (1)&(3)   |   f(x)·g(x) = GCD × LCM',
        'Notice (1) has +y and (2) has −y — opposite signs! So y is the easiest variable to cancel first.',
        '• (1) + (2) → 3x + 2z = 14\n• 2×(1) + (3) → 3x + 5z = 26',
        'Subtract: 3z = 12 → z = 4. Then 3x + 8 = 14 → x = 2. From (1): 2 + y + 4 = 5 → y = −1.',
        'Plug (2, −1, 4) into Eq (1): 2 + (−1) + 4 = 5. Plug into Eq (2): 4 − (−1) + 4 = 9. 100% verified!',
        'If (x − 6) is the HCF of x² − 2x − 24 and x² − kx − 6, how do you start?',
        ['Put x = 6 into x² − kx − 6 = 0', 'Use Shoelace Formula', 'Draw a parabola', 'Find discriminant b²−4ac'],
        0,
        'If (x − 6) is HCF/factor, then x = 6 makes the polynomial equal to 0!'
      ),
      // 2. Square root
      c(
        'Find the square root of 64x⁴ − 16x³ + 17x² − 2x + 1 by division method.',
        'Polynomial square root finds the expression whose square equals the given 4th-degree polynomial.',
        'Long division works systematically even when numbers and x-powers are mixed together.',
        'Used in Unit 3 Ex 3.8 (5M compulsory): finding square root or finding missing a, b.',
        'Look for degree-4 polynomial (x⁴) and words "square root" + "division method".',
        ['Square root', 'Division method', 'x⁴', 'Perfect square'],
        'Step 1: √(first term)  |  Next divisor = 2 × (current quotient)',
        '• First term = 64x⁴ → √(64x⁴) = 8x².\n• Remaining terms brought down in pairs: (−16x³ + 17x²), then (−2x + 1).',
        'Double 8x² → 16x². Divide −16x³ by 16x² → −x. Next double (8x² − x) → 16x² − 2x, plus +1.',
        'Quotient = 8x² − x + 1 → Final Answer = | 8x² − x + 1 |.',
        'Multiply (8x² − x + 1)² mentally: first term is 64x⁴ and last term is (+1)² = +1. Matches!',
        'When finding the square root of 9x⁴ + 12x³ + 28x² + ax + b by division method, what is the FIRST term of the quotient?',
        ['9x²', '3x²', '3x⁴', '6x²'],
        1,
        'Take √ of the first term: √(9x⁴) = 3x²!'
      ),
      // 3. Quadratic
      c(
        'Find the nature of roots of 2x² − 4x + 1 = 0.',
        'The Discriminant Δ = b² − 4ac is a quick scanner that tells whether a quadratic equation has 2 solutions, 1 solution, or 0 real solutions.',
        'We don’t even have to solve the full equation just to know the nature of its roots!',
        'Used in Unit 3 Ex 3.9–3.14 (1M, 2M, 5M).',
        'Look for ax² + bx + c = 0, "nature of roots", "equal roots", "α and β", or "sum & product of roots".',
        ['Nature of roots', 'Equal roots', 'α, β', 'Sum and product'],
        'Δ = b² − 4ac   |   x = [−b ± √(b² − 4ac)] / 2a   |   α+β = −b/a, αβ = c/a',
        'Compare 2x² − 4x + 1 = 0 with ax² + bx + c = 0:\n• a = 2, b = −4, c = 1.',
        'Δ = (−4)² − 4(2)(1) = 16 − 8',
        'Δ = 8 (> 0). Since Δ > 0, roots are REAL and UNEQUAL.',
        'Check signs: b is −4, and (−4)² is ALWAYS positive (+16)!',
        'A question asks: "Determine the quadratic equation whose sum of roots is −9 and product of roots is 20." Which formula should you select?',
        ['x² − (Sum)x + (Product) = 0', 'Δ = b² − 4ac', 'y = mx + c', 'πr²'],
        0,
        'Clue words "sum of roots" and "product of roots" directly match x² − (α+β)x + αβ = 0!'
      ),
      // 4. Matrices
      c(
        'If A is of order 2 × 3 and B is of order 3 × 4, what is the order of AB?',
        'A Matrix is a neat grid of numbers arranged in rows (across) and columns (down).',
        'Before multiplying two matrices, we must check if their sizes are compatible so rows match columns.',
        'Used in Unit 3 Ex 3.17–3.19 (1M, 2M, 5M): Order of AB, A + B, verify (AB)ᵀ = BᵀAᵀ.',
        'Look for "Matrix", "order m × n", "AB", or transpose symbol "T" like (AB)ᵀ.',
        ['Matrix', 'Order', 'AB', 'Transpose (T)'],
        'A(m × n) · B(n × p) = AB(m × p)   |   (AB)ᵀ = Bᵀ Aᵀ',
        '• A has m = 2 rows, n = 3 columns.\n• B has n = 3 rows, p = 4 columns.',
        'Match inner numbers: 3 = 3 (multiplication IS possible!). Take outer numbers: 2 × 4.',
        'Order of AB = 2 × 4.',
        'Remember: Row comes BEFORE Column ("RC"). Inner match → Outer size!',
        'If A = [[1, 2], [3, 1]] and B = [[1, −2], [−3, 1]], and the question asks to verify (AB)ᵀ = BᵀAᵀ, what do you compute on LHS?',
        ['Multiply A and B first, then swap rows & columns', 'Add A and B', 'Find determinant', 'Subtract B from A'],
        0,
        'Inside bracket (AB) comes first: multiply A × B, then apply Transpose (swap rows and columns).'
      ),
      // 5. Graphs
      c(
        'Draw the graph of y = x² + 3x − 4 and hence solve x² + 3x − 4 = 0.',
        'Drawing y = ax² + bx + c creates a smooth U-shaped curve (parabola). Where it cuts the X-axis (or straight line) gives the answers!',
        'Seeing the curve visually shows whether there are 2 answers, 1 touching answer, or no real answer.',
        'Used in Unit 3 Ex 3.15 & 3.16 (Compulsory 8-Mark Graph!).',
        'Look for "Draw the graph", "nature of solutions", or "hence solve".',
        ['Draw the graph', 'Nature of solutions', 'Hence solve', 'Parabola'],
        'Plot y = parabola; Subtract target equation (0 = ...) to get straight line y = mx + k',
        'Choose x from −5 to +2 so the bottom turning point (vertex) fits cleanly inside the table.',
        'Subtract 0 = x² + 3x − 4 from y = x² + 3x − 4 → y = 0 (the X-axis itself!).',
        'The parabola crosses the X-axis at (−4, 0) and (1, 0), so solutions are x = −4, 1.',
        'Check by factoring: (x + 4)(x − 1) = 0 gives x = −4 and x = 1. Exact match!',
        'You drew the graph of y = x² − 4x + 4 and the curve touches the X-axis at just ONE point (2, 0). What is the nature of solutions?',
        ['Real and unequal roots', 'Real and equal roots', 'No real roots'],
        1,
        'Touching at 1 point means both roots are the same: Real and Equal roots!'
      )
    ],

    4: [
      // 1. Scale < 1 vs > 1
      c(
        'Construct a triangle similar to ΔPQR with sides 3/5 of ΔPQR (and compare with 7/4).',
        'A Similar Triangle has the exact same angles (shape) as the original triangle, just scaled smaller or larger.',
        'In 8M Practical Geometry, students often draw the wrong size! Checking the fraction p/q tells you BEFORE you start whether the new triangle sits INSIDE (< 1) or OUTSIDE (> 1).',
        'Used in Unit 4 Ex 4.1 (Compulsory 8-Mark Practical Geometry!).',
        'Look for "Construct a triangle similar to", "scale factor", and a fraction like 3/5, 2/3, 7/4, or 5/3.',
        ['Construct', 'Similar triangle', 'Scale factor', '3/5', '7/4'],
        'Scale p/q < 1 (e.g. 3/5) → New Δ INSIDE  |  Scale p/q > 1 (e.g. 7/4) → New Δ OUTSIDE',
        '• Top number (Numerator p) = New triangle size.\n• Bottom number (Denominator q) = Original triangle size.',
        '1) Draw ΔPQR & ray QX.\n2) Mark max(p,q) arcs (5 arcs for 3/5; 7 arcs for 7/4).\n3) ALWAYS connect DENOMINATOR mark (5 or 4) to R/C first!\n4) Draw parallel from NUMERATOR mark (3 or 7).',
        'For 3/5 (< 1), ΔP\'QR\' sits INSIDE ΔPQR. For 7/4 (> 1), extend sides and ΔA\'BC\' sits OUTSIDE ΔABC.',
        'Sanity check: Is 3/5 smaller than 1? Yes → new triangle MUST look smaller! Is 7/4 bigger than 1? Yes → new triangle MUST look larger!',
        'A question asks to construct a similar triangle with scale factor 5/3. Which type of diagram should you draw?',
        ['New triangle INSIDE the original triangle', 'New triangle OUTSIDE (LARGER than) the original triangle', 'Circle with two tangents'],
        1,
        'Numerator 5 > Denominator 3 → 5/3 > 1! So extend the sides and draw the LARGER triangle OUTSIDE!'
      ),
      // 2. Two Tangents
      c(
        'Draw a circle of radius 3 cm. From a point P, 5 cm away from centre O, draw two tangents and measure length.',
        'A Tangent is a straight line that just kisses the circle at one single point at 90° to the radius.',
        'From outside a circle, you can ALWAYS draw two equal tangents PA and PB.',
        'Used in Unit 4 Ex 4.4 (8-Mark Practical Geometry Choice).',
        'Look for "circle of radius r", "point P at distance d from centre", and "two tangents".',
        ['Radius', 'From centre', 'Two tangents', 'External point'],
        'Bisect OP at M → Draw circle(M, MO) cutting main circle at A, B → PA = PB = √(d² − r²)',
        '• Radius r = 3 cm.\n• Distance from centre d = OP = 5 cm.',
        'Draw circle(O, 3cm). Mark OP = 5cm. Bisect OP at M. Draw circle with centre M, radius MO to cut at A & B. Join PA, PB.',
        'Measured length PA = PB = 4 cm.',
        'Check using Pythagoras: √(5² − 3²) = √(25 − 9) = √16 = 4 cm. Exact match!',
        'For a circle of radius 6 cm and a point 10 cm away from its centre, what will the tangent length be?',
        ['4 cm', '8 cm', '16 cm', '10 cm'],
        1,
        'PA = √(d² − r²) = √(10² − 6²) = √(100 − 36) = √64 = 8 cm!'
      ),
      // 3. BPT
      c(
        'In ΔABC, DE ∥ BC. If AD = 3, DB = 6, AE = 2, find EC (or prove Thales Theorem).',
        'Thales Theorem (BPT) says a line parallel to a triangle’s base slices the two sides in the exact same proportion.',
        'Whenever lines are parallel inside a triangle, side ratios become super easy cross-multiplication.',
        'Used in Unit 4 Ex 4.2 (5M Theorem Proof & 2M missing-length sums).',
        'Look for "parallel" (∥), "Thales", "Basic Proportionality", or a line DE cutting AB and AC.',
        ['Parallel', 'DE ∥ BC', 'Thales Theorem', 'BPT', 'Same ratio'],
        'AD / DB = AE / EC',
        '• Top-left AD = 3, Bottom-left DB = 6.\n• Top-right AE = 2, Bottom-right EC = ?',
        '3 / 6 = 2 / EC  ➔  3 × EC = 12',
        'EC = 12 / 3 = 4.',
        'Check ratios: 3/6 = 1/2 and 2/4 = 1/2. Both sides match!',
        'In ΔABC, if DE ∥ BC and AD = 4, DB = 8, AE = 3, which theorem finds EC?',
        ['Basic Proportionality Theorem (Thales)', 'Alternate Segment Theorem', 'Distance Formula', 'Euclid Lemma'],
        0,
        'The parallel symbol DE ∥ BC inside a triangle always triggers Thales / BPT: AD/DB = AE/EC.'
      ),
      // 4. ABT & Pythagoras
      c(
        'In ΔABC, AD is the internal bisector of ∠A. If BD = 4, DC = 3, AB = 6, find AC.',
        'Angle Bisector Theorem links the two segments of the opposite side to the two sides touching the bisected angle.',
        'Pythagoras connects all 3 sides of any 90° right triangle.',
        'Used in Unit 4 Ex 4.2 & 4.3 (5M Theorem Proofs & 2M/5M sums).',
        'Look for "bisector of angle" (ABT) OR "right-angled / 90° / hypotenuse" (Pythagoras).',
        ['Angle bisector', 'Right-angled', '90°', 'Hypotenuse'],
        'ABT: BD / DC = AB / AC   |   Pythagoras: Hypotenuse² = Side₁² + Side₂²',
        '• Angle A is bisected → segments on BC are BD = 4, DC = 3; side AB = 6.',
        '4 / 3 = 6 / AC  ➔  4 × AC = 18',
        'AC = 18 / 4 = 4.5.',
        'Check: Left ratio 4/3 = 1.33; Right ratio 6/4.5 = 1.33. Matches!',
        'A ladder 10 m long reaches a window 8 m high. Which theorem finds the foot distance from the wall?',
        ['Angle Bisector Theorem', 'Pythagoras Theorem', 'Thales Theorem', 'Alternate Segment Theorem'],
        1,
        'Wall + ground form 90°, with ladder as hypotenuse → Pythagoras Theorem!'
      ),
      // 5. Alternate Segment & Radius
      c(
        'AB is a chord of length 6 cm in a circle of radius 5 cm. Find tangent length PA.',
        'A radius drawn to the point where a tangent touches a circle ALWAYS makes 90°.',
        'That 90° unlocks Pythagoras and Alternate Segment angle proofs inside circle questions.',
        'Used in Unit 4 Ex 4.4 (5M proofs & circle-tangent sums).',
        'Look for "tangent", "chord", "point of contact", or "alternate segment".',
        ['Tangent', 'Chord', 'Point of contact', 'Alternate segment'],
        'Radius ⊥ Tangent (90°)   |   ∠ between tangent & chord = ∠ in alternate segment',
        '• Radius OA = 5 cm, Half-chord AM = 3 cm (perpendicular from O bisects chord!).',
        'By Pythagoras in ΔOMA: OM = √(5² − 3²) = 4 cm. Using similar ΔOAP ~ ΔOMA: PA / OA = AM / OM.',
        'PA / 5 = 3 / 4  ➔  PA = 15 / 4 = 3.75 cm.',
        'Check: Tangent PA (3.75) < hypotenuse OP! Everything fits geometry rules.',
        'A tangent touches a circle at point A and OA is the radius. What is ∠OAP?',
        ['45°', '60°', '90°', '180°'],
        2,
        'Radius is always perpendicular (90°) to the tangent at the point of contact.'
      )
    ],

    5: [
      // 1. Shoelace Area
      c(
        'Find the area of the quadrilateral with vertices A(−9, −2), B(−8, −4), C(2, 2), D(1, −3).',
        'Shoelace Formula finds the exact area of any triangle or quadrilateral directly from its (x, y) coordinates.',
        'Without Shoelace, we would have to measure side lengths and heights with trigonometry—Shoelace does it with simple multiplication!',
        'Used in Unit 5 Ex 5.1 (1M, 2M, 5M Q1 & Collinear tests).',
        'Look for 3 or 4 coordinate points + "area of triangle / quadrilateral" OR "collinear".',
        ['Vertices', 'Area of triangle', 'Area of quadrilateral', 'Collinear'],
        'Area = ½ | (x₁y₂ + x₂y₃ + ... + xₙy₁) − (y₁x₂ + y₂x₃ + ... + yₙx₁) |',
        'Plot rough sketch first! Given A, B, C, D crosses sides; anti-clockwise boundary order is A(−9,−2) → B(−8,−4) → D(1,−3) → C(2,2).',
        'S₁ (down) = (−9)(−4) + (−8)(−3) + (1)(2) + (2)(−2) = 58.\nS₂ (up) = (−2)(−8) + (−4)(1) + (−3)(2) + (2)(−9) = −12.',
        'Area = ½ |58 − (−12)| = ½ |58 + 12| = 70 / 2 = 35 sq. units.',
        'Check: Area must ALWAYS be positive (because of | |). Subtracting −12 turns into +12!',
        'Three points (1, 2), (3, 6), and (5, 10) are given and the question asks "Show that the points are COLLINEAR". What should Area equal?',
        ['1', '0', '−1', '10'],
        1,
        'Points on the same straight line enclose zero space, so Area of Δ = 0!'
      ),
      // 2. Slope & Parallel/Perpendicular
      c(
        'Find the slope of the line perpendicular to 2x + 3y − 5 = 0.',
        'Slope (m) measures how steep a line is (rise over run).',
        'Comparing slopes instantly tells us if two roads/lines are parallel (same steepness) or perpendicular (meet at 90°).',
        'Used in Unit 5 Ex 5.2 (1M, 2M, 5M): Perpendicular bisector, parallelogram, right triangle.',
        'Look for "slope", "inclination θ", "parallel", "perpendicular", or "perpendicular bisector".',
        ['Slope', 'Inclination', 'Parallel', 'Perpendicular'],
        'm = tan θ = (y₂−y₁)/(x₂−x₁) = −a/b   |   Parallel: m₁ = m₂   |   Perpendicular: m₁·m₂ = −1',
        '• From 2x + 3y − 5 = 0: a = 2, b = 3.\n• Given slope m₁ = −a/b = −2/3.',
        'For perpendicular line: m₂ = −1 / m₁ = −1 / (−2/3)',
        'Flip & change sign: m₂ = +3/2.',
        'Multiply m₁ × m₂ = (−2/3) × (3/2) = −1. Confirmed perpendicular!',
        'Line L₁ has slope m₁ = −3/5. Line L₂ is PERPENDICULAR to L₁. What is slope m₂?',
        ['−3/5', '3/5', '5/3', '−5/3'],
        2,
        'For perpendicular lines, flip the fraction and reverse the sign: −3/5 becomes +5/3!'
      ),
      // 3. Straight Line Equations
      c(
        'Find the equation of a line passing through (1, −1) with slope 5/3.',
        'A Straight Line Equation is an algebraic address tag (ax + by + c = 0) that every point on that line obeys.',
        'Picking the right one of the 4 forms saves half the work!',
        'Used in Unit 5 Ex 5.3 & 5.4 (2M & 5M).',
        'Look for "Find the equation of a straight line" plus what is given: (m, c), (point, m), (2 points), or (intercepts a, b).',
        ['Equation of straight line', 'Slope and point', 'Intercepts', 'Two points'],
        'Point-Slope Form: y − y₁ = m(x − x₁)',
        '• Given point (x₁, y₁) = (1, −1).\n• Given slope m = 5/3.',
        'y − (−1) = (5/3)(x − 1)  ➔  3(y + 1) = 5(x − 1)',
        '3y + 3 = 5x − 5  ➔  5x − 3y − 8 = 0.',
        'Test point (1, −1) in 5x − 3y − 8: 5(1) − 3(−1) − 8 = 5 + 3 − 8 = 0. Correct!',
        'A question gives x-intercept = 4 and y-intercept = −3 and asks for the line equation. Which form should you select?',
        ['y = mx + c', 'x/a + y/b = 1 (Intercept Form)', 'y − y₁ = m(x − x₁)', 'm = tan θ'],
        1,
        'Both x and y intercepts (a, b) given directly → Intercept Form x/a + y/b = 1!'
      )
    ],

    6: [
      // 0. Six Trigonometric Ratios
      c(
        'In a right-angled triangle ABC (∠B = 90°), Opposite = 3 cm, Adjacent = 4 cm, Hypotenuse = 5 cm. Find sin θ, cos θ, tan θ.',
        'Trigonometric ratios compare two sides of a right-angled triangle with respect to an acute angle θ.',
        'They let us find unknown angles or side lengths in triangles, buildings, ladders, and shadows using simple division.',
        'Used in Unit 6 Ex 6.1–6.4 (1M, 2M & 5M).',
        'Look for a right-angled triangle with Opposite (P), Adjacent (B), and Hypotenuse (H) given or asked.',
        ['Opposite', 'Adjacent', 'Hypotenuse', 'sin θ', 'cos θ', 'tan θ'],
        'sin θ = P/H   |   cos θ = B/H   |   tan θ = P/B',
        '• Opposite (P) = 3 cm.\n• Adjacent / Base (B) = 4 cm.\n• Hypotenuse (H) = 5 cm.',
        '• sin θ = 3 / 5\n• cos θ = 4 / 5\n• tan θ = 3 / 4',
        'Flip each to get reciprocals: cosec θ = 5/3, sec θ = 5/4, cot θ = 4/3.',
        'Check: sin θ (3/5 = 0.6) and cos θ (4/5 = 0.8) are both less than 1 because Hypotenuse is the longest side!',
        'In a right triangle, Opposite = 3 cm and Hypotenuse = 5 cm. Which ratio gives sin θ?',
        ['Opposite / Hypotenuse (3/5)', 'Adjacent / Hypotenuse (4/5)', 'Opposite / Adjacent (3/4)', 'Hypotenuse / Opposite (5/3)'],
        0,
        'sin θ = Opposite / Hypotenuse (P / H) = 3 / 5!'
      ),
      // 1. Reciprocal & Quotient Formulae
      c(
        'If sin θ = 5/13, find cosec θ using reciprocal relation.',
        'Reciprocal ratios are flipped pairs of the three main ratios: sin ↔ cosec, cos ↔ sec, tan ↔ cot.',
        'If you know one ratio, flipping it gives its partner immediately without redrawing any triangle!',
        'Used in Unit 6 Ex 6.1 (1M, 2M & 5M proofs).',
        'Look for one ratio given and its partner ratio asked, OR sec/cosec/cot in a proof.',
        ['cosec θ', 'sec θ', 'cot θ', 'Reciprocal'],
        'cosec θ = 1 / sin θ   |   sec θ = 1 / cos θ   |   cot θ = 1 / tan θ',
        '• Given sin θ = 5 / 13.',
        'cosec θ = 1 / (5 / 13)',
        'Flip the fraction: cosec θ = 13 / 5.',
        'Check: Multiply sin θ × cosec θ = (5/13) × (13/5) = 1. Correct!',
        'Remember S ↔ C rule! Which ratio is the reciprocal of cos θ?',
        ['cosec θ', 'sec θ (1 / cos θ)', 'cot θ', 'sin θ'],
        1,
        'S always pairs with C: cos θ pairs with sec θ (sec θ = 1 / cos θ), and sin θ pairs with cosec θ!'
      ),
      // 2. Three Fundamental Identities (Self-Test Q1)
      c(
        'Prove that (sin θ − 2sin³θ) / (2cos³θ − cos θ) = tan θ. (Also: Simplify sec²θ − tan²θ = 1)',
        'Trigonometric identities are equations linking sin, cos, tan, sec, cosec, cot that are ALWAYS true for every angle.',
        'They help rewrite messy trig fractions into one simple ratio.',
        'Used in Unit 6 Ex 6.1 (1M, 2M, 5M proofs).',
        'Look for "Prove that" or squared triggers like sin²θ + cos²θ, 1 + tan²θ, sec²θ − tan²θ, 1 − cos²θ.',
        ['Prove that', '1 + tan²θ', 'sec²θ − tan²θ', 'sin²θ + cos²θ'],
        'sin²θ + cos²θ = 1   |   1 + tan²θ = sec²θ   |   1 + cot²θ = cosec²θ',
        'Look at RHS = tan θ = sin θ / cos θ. Factor sin θ on top and cos θ on bottom!',
        'LHS = [sin θ(1 − 2sin²θ)] / [cos θ(2cos²θ − 1)]. Substitute sin²θ = 1 − cos²θ in numerator.',
        '1 − 2(1 − cos²θ) = 2cos²θ − 1. Both brackets cancel → sin θ / cos θ = tan θ.',
        'Test with θ = 45° or check each sign: −2 × (−cos²θ) = +2cos²θ!',
        'Self-Test Q1: If the question contains 1 + tan²θ, which formula should you use?',
        ['sin²θ + cos²θ = 1', '1 + tan²θ = sec²θ', '1 + cot²θ = cosec²θ'],
        1,
        'Formula 2 directly matches: 1 + tan²θ = sec²θ (and transposing gives sec²θ − tan²θ = 1)!'
      ),
      // 3. Complementary Angle Formulae (Self-Test Q4)
      c(
        'Evaluate: sin 35° / cos 55° using Complementary Angle Formulae.',
        'Complementary angles are two angles that add up to 90°. Changing θ to (90° − θ) swaps each ratio with its "co-" partner.',
        'It lets us simplify angles like 35° and 55° without needing a calculator or table!',
        'Used in Unit 6 (1M & 2M Public Exam questions).',
        'Look for (90° − θ) OR two angles whose sum equals 90° (like 35° + 55° = 90°).',
        ['90° − θ', 'Complementary', 'sin(90° − θ)', 'tan(90° − θ)'],
        'sin(90° − θ) = cos θ   |   tan(90° − θ) = cot θ   |   sec(90° − θ) = cosec θ',
        '• Notice 35° + 55° = 90° (complementary!).',
        'Change ONLY the numerator: sin 35° = sin(90° − 55°) = cos 55°.',
        'Now divide: cos 55° / cos 55° = 1.',
        'Check: Never change both top and bottom at the same time—change only ONE angle!',
        'Self-Test Q4: What is tan(90° − θ)?',
        ['sin θ', 'sec θ', 'cot θ'],
        2,
        'Add "co-" when changing to (90° − θ): tan(90° − θ) = cot θ!'
      ),
      // 4. Standard Angle Table (Self-Test Q3)
      c(
        'Find tan 60° + cos 60° (and also: Tower at 48 m, 30° elevation → find height).',
        'Standard trig values give the exact side ratios for 0°, 30°, 45°, 60°, and 90° right triangles.',
        'We can evaluate exact expressions AND measure tall buildings, trees, and mountains from one angle and ground distance!',
        'Used in Unit 6 Ex 6.1–6.4 (1M, 2M & 5M).',
        'Look for angles 0°, 30°, 45°, 60°, 90° along with height, tower, ladder, or shadow.',
        ['0°, 30°, 45°, 60°, 90°', 'sin 30°', 'tan 60°', 'Height & Distance'],
        'sin: √0/2, √1/2, √2/2, √3/2, √4/2   |   tan 30°=1/√3, tan 45°=1, tan 60°=√3',
        '• From Standard Angle Table: tan 60° = √3 and cos 60° = 1/2.',
        'Substitute into expression: tan 60° + cos 60° = √3 + 1/2.',
        'Final exact value = √3 + 1/2 (or (2√3 + 1) / 2).',
        'Sanity check: Remember sin 30° = 1/2 and cos 60° = 1/2 are equal because 30° + 60° = 90°!',
        'Self-Test Q3: What is sin 30°?',
        ['1', '1/2', '√3/2'],
        1,
        'Using √1 / 2 = 1/2: sin 30° = 1/2!'
      ),
      // 5. Angle of Elevation vs Angle of Depression
      c(
        'From the top of a rock 50√3 m high, the angle of depression of a car is 30°. Find car distance.',
        'Angle of Elevation looks UP from eye level; Angle of Depression looks DOWN from eye level.',
        'Because the top horizontal line is parallel to the ground, Depression angle at top = Elevation angle at bottom!',
        'Used in Unit 6 Ex 6.2–6.4 (2M & 5M).',
        'Look for "from the top of", "angle of depression", "ship", "car", or "lighthouse".',
        ['Angle of depression', 'From the top', 'Angle of elevation'],
        'Angle of Depression = Angle of Elevation (Alternate Angles)  |  tan θ = Height / Distance',
        '• Rock height AB = 50√3 m.\n• Depression = 30° → Elevation at car ∠ACB = 30°.',
        'tan 30° = AB / BC  ➔  1/√3 = 50√3 / BC',
        'BC = 50√3 × √3 = 50 × 3 = 150 m.',
        'Notice √3 × √3 = 3! Always transfer the depression angle down to the ground triangle first.',
        'An observer on top of a lighthouse looks DOWN at a boat at an angle of depression of 45°. What is the elevation angle at the boat?',
        ['30°', '45°', '60°', '90°'],
        1,
        'By alternate interior angles between parallel horizontal lines, Angle of Elevation = Angle of Depression = 45°!'
      ),
      // 6. Pythagoras Theorem (Self-Test Q5)
      c(
        'In a right-angled triangle, Perpendicular = 3 cm and Base = 4 cm. Find the Hypotenuse.',
        'Pythagoras Theorem connects the three sides of any right-angled triangle: Square of Hypotenuse = Sum of squares of the other two sides.',
        'Whenever 2 sides are known and the 3rd side is missing, Pythagoras finds it so we can write all 6 trig ratios!',
        'Used in Unit 6 Ex 6.1 (1M, 2M) & Mensuration slant height l = √(r² + h²).',
        'Look for two given sides of a right triangle when the third side is required.',
        ['Two sides given', 'Third side', 'Hypotenuse', 'H² = P² + B²'],
        'H² = P² + B²',
        '• Perpendicular P = 3 cm.\n• Base B = 4 cm.',
        'H² = 3² + 4² = 9 + 16',
        'H² = 25  ➔  H = √25 = 5 cm.',
        'Check: Hypotenuse (5 cm) is strictly larger than both 3 cm and 4 cm (3-4-5 triple)!',
        'Self-Test Q5: Which formula is used when two sides of a right triangle are given and the third side is required?',
        ['Pythagoras theorem', 'Reciprocal identity', 'Complementary angle formula'],
        0,
        'Pythagoras theorem (H² = P² + B²) directly finds the missing third side of any right-angled triangle!'
      ),
      // 7. Question Identification + Solved Example 1 (Self-Test Q2)
      c(
        'If sin θ = 3/5, find cos θ using the right identity.',
        'Question identification means reading clue words first so you pick the exact formula without guessing.',
        'Saves exam time and prevents starting with the wrong formula!',
        'Used across ALL Unit 6 Public Exam 1M, 2M & 5M questions.',
        'Look for one given ratio (sin θ = 3/5) and another asked (cos θ), without triangle sides.',
        ['sin θ given', 'Find cos θ', 'Identity', 'sin²θ + cos²θ = 1'],
        'sin²θ + cos²θ = 1',
        '• Given sin θ = 3/5.',
        '(3/5)² + cos²θ = 1  ➔  9/25 + cos²θ = 1',
        'cos²θ = 1 − 9/25 = 16/25  ➔  cos θ = 4/5.',
        'Quick check with 3-4-5 triangle: sin θ = 3/5 means P=3, H=5, so B=4 ⇒ cos θ = 4/5!',
        'Self-Test Q2: If sin θ = 5/13, which formula helps to find cos θ?',
        ['sin²θ + cos²θ = 1', '1 + tan²θ = sec²θ', 'Reciprocal formula'],
        0,
        'sin²θ + cos²θ = 1 directly links sin θ and cos θ! ((5/13)² + cos²θ = 1 gives cos θ = 12/13.)'
      ),
      // 8. Final Revision Sheet & Proof Strategy
      c(
        'Prove that √[(1 + cos θ) / (1 − cos θ)] = cosec θ + cot θ.',
        'Our Final Revision Sheet puts Ratios, Identities, Complementary Angles, and Pythagoras in one place before proofs.',
        'Having all 4 formula groups at your fingertips makes 2M & 5M "Prove that" questions effortless!',
        'Used in Unit 6 Ex 6.1 (2M & 5M Public Exam proofs).',
        'Look for square root fractions like √[(1+cosθ)/(1−cosθ)] or "Prove that".',
        ['Prove that', '√[(1+cosθ)/(1−cosθ)]', 'Conjugate', 'Convert to sin & cos'],
        'Multiply by conjugate (1 + cos θ)  |  1 − cos²θ = sin²θ  |  cosec θ = 1/sin θ, cot θ = cos θ/sin θ',
        '• Denominator inside root is (1 − cos θ), so its conjugate is (1 + cos θ).',
        'Multiply top and bottom inside √ by (1 + cos θ): denominator becomes (1 − cos²θ) = sin²θ.',
        'Take √: (1 + cos θ) / sin θ = 1/sin θ + cos θ/sin θ = cosec θ + cot θ = RHS.',
        'Test with θ = 60° or verify every identity step!',
        'To prove √[(1 + cos θ)/(1 − cos θ)] = cosec θ + cot θ, what is the FIRST step?',
        ['Multiply numerator & denominator inside root by conjugate (1 + cos θ)', 'Square LHS and set to 0', 'Use Pythagoras on 30°', 'Find tan 45°'],
        0,
        'Multiplying top & bottom by conjugate (1 + cos θ) turns denominator into 1 − cos²θ = sin²θ so the root disappears!'
      )
    ],

    7: [
      // 1. Cylinder
      c(
        'Find CSA and TSA of a cylindrical drum of height 20 cm and radius 14 cm.',
        'A Cylinder is a circular tube like a drum or pipe: CSA is the curved side wrapper, TSA adds the top & bottom circular lids.',
        'Helps find metal sheet needed for drums, paint area for pillars, or water capacity.',
        'Used in Unit 7 Ex 7.1 & 7.2 (2M & 5M).',
        'Look for "cylinder", "drum", "pipe", "road roller", "CSA", or "TSA".',
        ['Cylinder', 'Curved Surface Area', 'Total Surface Area', 'Diameter'],
        'CSA = 2πrh   |   TSA = 2πr(h + r)   |   Volume = πr²h',
        '• Radius r = 14 cm (if diameter d is given, halve it first!).\n• Height h = 20 cm.',
        '• CSA = 2 × (22/7) × 14 × 20\n• TSA = 2 × (22/7) × 14 × (20 + 14)',
        '• CSA = 88 × 20 = 1,760 cm²\n• TSA = 88 × 34 = 2,992 cm².',
        'Check: TSA (2,992) must ALWAYS be larger than CSA (1,760)! And units are cm² (area).',
        'A cylindrical pillar has DIAMETER 14 m and height 10 m. Before using CSA = 2πrh, what must you find first?',
        ['Radius r = 14 / 2 = 7 m', 'Double 14 to 28 m', 'Use d = 14 directly as r'],
        0,
        'Always halve diameter to get radius r = d/2 = 7 m!'
      ),
      // 2. Cone & Frustum
      c(
        'Find the volume of a cone with radius 7 cm and height 24 cm.',
        'A Cone tapers to a point (1/3 the volume of a cylinder); a Frustum is a cone with its top chopped off (like a bucket).',
        'Calculates ice-cream cones, tent tops, and bucket capacities.',
        'Used in Unit 7 Ex 7.1–7.3 (2M & 5M).',
        'Look for "cone", "tent", "slant height l", "frustum", or "bucket (two radii R, r)".',
        ['Cone', 'Slant height', 'Frustum', 'Bucket'],
        'Cone: l = √(r²+h²), CSA = πrl, Vol = ⅓πr²h   |   Frustum Vol = ⅓πh(R²+r²+Rr)',
        '• Radius r = 7 cm, Height h = 24 cm (Volume uses h, NOT l!).',
        'V = (1/3) × (22/7) × 7 × 7 × 24',
        'Cancel 7 with 7 and 24/3 = 8: V = 22 × 7 × 8 = 1,232 cm³.',
        'Check unit: Volume → cm³! If CSA was asked instead, we would first find l = √(7²+24²) = 25 cm.',
        'A bucket has top radius R = 20 cm, bottom radius r = 10 cm, and height h = 15 cm. Which shape formula should you use?',
        ['Right Circular Cylinder', 'Solid Sphere', 'Frustum of a Cone', 'Hemisphere'],
        2,
        'Two different circular radii (R and r) at top and bottom = Frustum of a Cone!'
      ),
      // 3. Sphere & Hemisphere
      c(
        'A solid toy is a hemisphere surmounted by a cone (h = 4 cm, diameter = 6 cm, π = 3.14). Find volume.',
        'A Sphere is a round ball; a Hemisphere is half a ball.',
        'Combines real-world toys, domes, and bowls accurately.',
        'Used in Unit 7 Ex 7.1–7.3 (1M, 2M, 5M).',
        'Look for "sphere", "hemisphere", "surmounted", "diameter", or "π = 3.14".',
        ['Sphere', 'Hemisphere', 'Surmounted', 'π = 3.14'],
        'Toy Vol = Hemisphere Vol (⅔πr³) + Cone Vol (⅓πr²h)',
        '• Diameter = 6 cm → r = 3 cm.\n• Cone height h = 4 cm.\n• π = 3.14 (given!).',
        '• V₁ (Hemisphere) = (2/3)×3.14×3³ = 56.52 cm³\n• V₂ (Cone) = (1/3)×3.14×3²×4 = 37.68 cm³',
        'Total Volume = 56.52 + 37.68 = 94.2 cm³.',
        'Quick check: Factorized ⅓πr²(h+2r) = ⅓×3.14×9×(4+6) = 3.14×30 = 94.2 cm³!',
        'A solid hemisphere has radius r. Which formula gives its TOTAL Surface Area (including the flat circular top)?',
        ['2πr²', '3πr²', '4πr²', '(2/3)πr³'],
        1,
        'Curved part = 2πr² + flat circular lid = πr² → Total Surface Area = 3πr²!'
      ),
      // 4. Combined & Melting
      c(
        'A metallic sphere of radius 16 cm is melted and recast into small spheres of radius 2 cm. How many?',
        'Melting and recasting reshapes metal without losing any material — so Total Volume BEFORE = Total Volume AFTER.',
        'Cancelling (4/3)π on both sides turns a huge decimal problem into one 2-second division!',
        'Used in Unit 7 Ex 7.3 & 7.4 (5M Compulsory!).',
        'Look for "melted", "recast", "how many", "tent canvas (no floor)".',
        ['Melted', 'Recast', 'How many', 'Canvas of tent'],
        'n × Vol(small) = Vol(big)  ➔  n = (R / r)³',
        '• Big radius R = 16 cm.\n• Small radius r = 2 cm.',
        'n = [(4/3)π(16)³] / [(4/3)π(2)³] = (16 / 2)³',
        'n = 8³ = 8 × 8 × 8 = 512 small spheres.',
        'Never multiply π = 22/7 here, and never put cm³ on a count (512 spheres)!',
        'A solid metal cylinder is melted and recast into a cone of the same radius. Which quantity stays EQUAL?',
        ['Curved Surface Area', 'Total Surface Area', 'Volume'],
        2,
        'Melting & recasting always conserves Volume (Vol₁ = Vol₂)!'
      )
    ],

    8: [
      // 1. Range & SD
      c(
        'Find the standard deviation of the first 21 natural numbers.',
        'Standard Deviation (σ) tells how spread out numbers are around their average (mean).',
        'Instead of subtracting 21 numbers from their mean and squaring them, √[(n²−1)/12] solves it in 10 seconds!',
        'Used in Unit 8 Ex 8.1 (1M, 2M, 5M).',
        'Look for "Range", "Standard Deviation", "Variance", or "first n natural numbers".',
        ['Standard Deviation', 'First n natural numbers', 'Variance', 'Range'],
        'First n natural nos: σ = √[(n² − 1) / 12]   |   Raw data: σ = √[Σ(x − x̄)² / n]',
        '• "first 21 natural numbers" gives n = 21.',
        'σ = √[(21² − 1) / 12] = √[(441 − 1) / 12] = √(440 / 12)',
        'σ = √(36.67) ≈ 6.06.',
        'Check: SD is always positive and smaller than the range (21 − 1 = 20)!',
        'The Variance of a data set is 64. What is its Standard Deviation (σ)?',
        ['32', '8', '4096', '64'],
        1,
        'Variance = σ², so Standard Deviation σ = √64 = 8!'
      ),
      // 2. C.V.
      c(
        'Student A has Mean 60, SD 8. Student B has Mean 70, SD 4. Who is more consistent?',
        'Coefficient of Variation (C.V.) measures percentage spread relative to the mean — fair comparison between two different teams or students.',
        'Mean alone can fool us! C.V. tells us who performs steadily without wild ups and downs.',
        'Used in Unit 8 Ex 8.1 (5M Consistency questions).',
        'Look for "more consistent", "more stable", "reliable", or two data sets A and B.',
        ['More consistent', 'More stable', 'Coefficient of Variation', 'C.V.'],
        'C.V. = (σ / x̄) × 100%   (SMALLER C.V. = MORE consistent)',
        '• For A: σ = 8, x̄ = 60.\n• For B: σ = 4, x̄ = 70.',
        '• C.V._A = (8 / 60) × 100 = 13.33%\n• C.V._B = (4 / 70) × 100 = 5.71%',
        'Since 5.71% < 13.33%, Student B is more consistent.',
        'Remember: LOWER C.V. % wins the consistency title!',
        'Team X has C.V. = 18% and Team Y has C.V. = 12%. Which team is MORE consistent?',
        ['Team X (18%)', 'Team Y (12%)', 'Both equal'],
        1,
        'Smaller Coefficient of Variation (12% < 18%) = MORE consistent (Team Y)!'
      ),
      // 3. Probability
      c(
        'Two dice are rolled once. Find P(even number on 1st die OR total of 8).',
        'Probability measures how likely an event is, always from 0 (impossible) to 1 (certain).',
        'When a question says "A OR B", some pairs fit BOTH — we subtract the overlap once so nothing gets double-counted.',
        'Used in Unit 8 Ex 8.3 & 8.4 (1M, 2M, 5M).',
        'Look for "probability", "dice", "cards", "coins", "OR (∪)", or "NOT".',
        ['Probability', 'Two dice', 'OR', 'At least one'],
        'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)   |   P(A\') = 1 − P(A)',
        '• 2 dice → n(S) = 36.\n• n(A) even on 1st die = 18.\n• n(B) sum 8 = 5.\n• Overlap A∩B = {(2,6),(4,4),(6,2)} → n(A∩B) = 3.',
        'P(A ∪ B) = 18/36 + 5/36 − 3/36 = 20/36',
        'Divide top & bottom by 4 → 5/9.',
        'Check: Is 5/9 between 0 and 1? Yes! Is 20/36 reduced to simplest form 5/9? Yes!',
        'Two dice are rolled. What is the total number of outcomes n(S)?',
        ['6', '12', '36', '18'],
        2,
        'Each die has 6 faces, so two dice give 6 × 6 = 36 total outcomes!'
      )
    ]
  };

  // --------------------------------------------------------------------------
  // TAMIL MEDIUM (Units 1 to 8)
  // --------------------------------------------------------------------------
  const COACH_TM = {
    1: [
      c(
        'A கணத்தில் 2 உறுப்புகளும் B கணத்தில் 3 உறுப்புகளும் இருந்தால், A × B-ல் எத்தனை உறுப்புகள் இருக்கும்?',
        'கார்ட்டீசியன் பெருக்கல் என்றால் முதல் கணம் A-ன் ஒவ்வொரு உறுப்பையும் இரண்டாம் கணம் B-ன் ஒவ்வொரு உறுப்புடனும் சோடி சேர்ப்பது (2 சட்டை × 3 பேன்ட் போல).',
        'ஒவ்வொரு சோடியாக எழுதி எண்ணுவதை விட பெருக்கல் 2 நொடிகளில் விடை தரும்! A-ல் உள்ள 2 உறுப்புகளும் தலா 3 சோடிகள் தரும்: 3 + 3 = 6 = 2 × 3.',
        'அலகு 1 (1M & 2M)-ல் வரிசைச் சோடிகள் அல்லது n(A × B) கேட்கும்போது பயன்படுகிறது.',
        'இரு கணங்கள் (அல்லது உறுப்பு எண்ணிக்கை) மற்றும் A × B என்ற "×" குறியீடு உள்ளதா எனப் பார்க்கவும்.',
        ['உறுப்புகளின் எண்ணிக்கை', 'கார்ட்டீசியன் பெருக்கல்', 'A × B', 'n(A × B)'],
        'n(A × B) = n(A) × n(B)',
        '• 2 என்பது A கண உறுப்புகளின் எண்ணிக்கை: n(A) = 2.\n• 3 என்பது B கண உறுப்புகளின் எண்ணிக்கை: n(B) = 3.',
        'சூத்திரத்தில் பிரதியிடவும்:\nn(A × B) = 2 × 3',
        '2 × 3 = 6. மொத்த வரிசைச் சோடிகள் = 6.',
        'சரிபார்ப்பு: A-ன் 1-வது உறுப்பு 3 சோடி + 2-வது உறுப்பு 3 சோடி = மொத்தம் 6. சரியானது!',
        'A கணத்தில் 4 உறுப்புகளும் B கணத்தில் 5 உறுப்புகளும் இருந்தால், n(A × B) காண எந்தச் சூத்திரத்தைத் தேர்ந்தெடுப்பீர்கள்?',
        ['முக்கோணப் பரப்பளவு', 'n(A × B) = n(A) × n(B)', 'தொலைவுச் சூத்திரம்', 'கூட்டுத் தொடர்வரிசை'],
        1,
        '"உறுப்புகள்" மற்றும் "A × B" என்ற துப்பு வார்த்தைகள் n(A) × n(B) = 4 × 5 = 20 எனக் காட்டுகின்றன.'
      ),
      c(
        'A = {0, 1}, B = {2, 3, 4}, C = {3, 5} எனில் A × (B ∪ C) = (A × B) ∪ (A × C) சரிபார்க்கவும்.',
        'எண்களில் 2 × (3 + 4) = (2×3) + (2×4) என்பது போல, கணங்களிலும் × ஆனது ∪ மற்றும் ∩ மீது பங்கீடு செய்யப்படும்.',
        'முதலில் சேர்த்துவிட்டுப் பெருக்கினாலும், தனித்தனியே பெருக்கிச் சேர்த்தாலும் ஒரே சோடிகள் வரும் என்பதை நிரூபிக்க உதவுகிறது.',
        'அலகு 1 (5M கட்டாய வினா)-ல் மூன்று கணங்கள் A, B, C உடன் ∪ அல்லது ∩ வரும்போது.',
        'A, B, C மூன்று கணங்கள், "சரிபார்க்க / நிறுவுக" மற்றும் அடைப்புக்குறியில் ∪ அல்லது ∩.',
        ['சரிபார்க்க', 'நிறுவுக', 'B ∪ C', 'B ∩ C', 'A × (B ∪ C)'],
        'A × (B ∪ C) = (A × B) ∪ (A × C)   |   A × (B ∩ C) = (A × B) ∩ (A × C)',
        '• A = {0, 1} (2-ஐ விடச் சிறிய முழு எண்கள்)\n• B = {2, 3, 4}\n• C = {3, 5}',
        'LHS: முதலில் B ∪ C = {2, 3, 4, 5}, பிறகு A × (B ∪ C).\nRHS: A × B மற்றும் A × C கண்டு ∪ செய்க.',
        'இரு பக்கமும் சமமான 8 வரிசைச் சோடிகள் கிடைக்கும். எனவே LHS = RHS.',
        'இரு பக்கமும் உள்ள சோடிகளின் எண்ணிக்கை 8 எனச் சமமாக உள்ளதா & ஒரே சோடி திரும்ப வரவில்லையா எனச் சரிபார்க்கவும்!',
        '"A × (B ∩ C) = (A × B) ∩ (A × C) எனச் சரிபார்க்க" என்ற வினாவிற்கு எந்த விதியைப் பயன்படுத்துவீர்கள்?',
        ['இருபடிச் சூத்திரம்', 'கார்ட்டீசியன் பெருக்கலின் பங்கீட்டு விதி', 'சாய்வுச் சூத்திரம்', 'திட்டவிலக்கம்'],
        1,
        'மூன்று கணங்கள் + × + ∩ = கார்ட்டீசியன் பெருக்கலின் பங்கீட்டு விதி!'
      ),
      c(
        'R = {(x, y) | y = x + 3, x ∈ {0, 1, 2}} எனில் மதிப்பகம் & வீச்சகம் காண்க.',
        'உறவு என்பது முதல் கணத்தின் (x) உறுப்புகளை ஒரு விதி மூலம் இரண்டாம் கணத்தின் (y) உறுப்புகளுடன் இணைப்பதாகும்.',
        'எல்லா சோடிகளும் தேவையில்லை; சமன்பாட்டு விதிப்படி பொருந்தும் சோடிகளை மட்டும் தேர்ந்தெடுத்து மதிப்பகம் & வீச்சகம் காண உதவுகிறது.',
        'அலகு 1 பயிற்சி 1.2 (2M & 5M): அம்புக்குறிப் படம், வரைபடம், பட்டியல் முறை.',
        '{(x, y) | ...} வடிவ சமன்பாடு மற்றும் "மதிப்பகம்", "வீச்சகம்" என்ற வார்த்தைகள்.',
        ['உறவு R', 'மதிப்பகம்', 'வீச்சகம்', 'அம்புக்குறிப் படம்'],
        'மதிப்பகம் = பயன்படும் x மதிப்புகள்  |  வீச்சகம் = கிடைக்கும் y மதிப்புகள்',
        '• x மதிப்புகள் = {0, 1, 2}\n• விதி y = x + 3.',
        'x = 0 → y = 3 | x = 1 → y = 4 | x = 2 → y = 5',
        'R = {(0,3), (1,4), (2,5)}. மதிப்பகம் = {0, 1, 2}, வீச்சகம் = {3, 4, 5}.',
        'கிடைத்த y மதிப்புகள் துணை மதிப்பகத்திற்குள் உள்ளனவா எனச் சரிபார்க்கவும்.',
        'R = {(x, y) | y = 2x, x ∈ {1, 2, 3}} என்பதன் மதிப்பகம் மற்றும் வீச்சகம் காண என்ன செய்வீர்கள்?',
        ['ஒவ்வொரு x-ஐயும் y = 2x-ல் பிரதியிட்டு சோடிகள் எழுத வேண்டும்', 'யூக்ளிட் வகுத்தல்', 'பிதாகரஸ் தேற்றம்', 'நிகழ்தகவு'],
        0,
        '"{(x, y) | y = 2x}" மற்றும் "மதிப்பகம், வீச்சகம்" என்றால் உறவு விதியில் பிரதியிட வேண்டும்.'
      ),
      c(
        'f = {(1, 2), (2, 4), (3, 6)} என்பது ஒன்றுக்கொன்றான சார்பா அல்லது மேல்சார்பா?',
        'சார்பு என்றால் ஒவ்வொரு உள்ளீட்டுக்கும் (x) ஒரே ஒரு வெளியீடு (y) மட்டும் இருக்க வேண்டும்.',
        'ஒரு வரைபடம் அல்லது அம்புக்குறிப் படம் சார்பா, ஒன்றுக்கொன்றானதா என உடனடியாகக் கண்டறியக் கோடு சோதனைகள் உதவுகின்றன.',
        'அலகு 1 பயிற்சி 1.3 & 1.4 (1M, 2M, 5M).',
        '"சார்பு", "ஒன்றுக்கொன்று", "மேல்சார்பு", "குத்துக்கோடு / கிடைமட்டக்கோடு".',
        ['சார்பு', 'ஒன்றுக்கொன்று', 'மேல்சார்பு', 'இருபுறச் சார்பு'],
        'குத்துக்கோடு (≤1 புள்ளி) → சார்பு  |  கிடைமட்டக்கோடு (≤1 புள்ளி) → ஒன்றுக்கொன்று',
        'A={1,2,3} ஒவ்வொன்றும் வெவ்வேறு {2,4,6}-க்குச் செல்கிறது; B={2,4,6,8}-ல் 8 மீதி உள்ளது.',
        'ஒவ்வொன்றுக்கும் தனி வெளியீடு → ஒன்றுக்கொன்று. B-ல் 8 பயன்படுத்தப்படவில்லை → மேல்சார்பு இல்லை.',
        'இது ஒன்றுக்கொன்றான சார்பு; ஆனால் மேல்சார்பு அல்ல.',
        'நினைவு: B-ல் தனித்த உறுப்பு இருந்தால் மேல்சார்பு இல்லை!',
        'ஒரு வரைபடம் "ஒன்றுக்கொன்றான சார்பா?" எனக் கேட்டால் எந்தச் சோதனையைப் பயன்படுத்துவீர்கள்?',
        ['கிடைமட்டக்கோடு சோதனை', 'ஷூலேஸ் சூத்திரம்', 'யூக்ளிட் விதி', 'நடுப்புள்ளி சூத்திரம்'],
        0,
        '"வரைபடம்" + "ஒன்றுக்கொன்று" = கிடைமட்டக்கோடு சோதனை!'
      ),
      c(
        'f(x) = 2x − 1 மற்றும் g(x) = x + 3 எனில் (f ∘ g)(x) காண்க.',
        'சார்புகளின் சேர்ப்பு (f ∘ g) என்றால் g(x)-ன் விடையை எடுத்து அப்படியே f(x)-க்குள் அனுப்புவதாகும்.',
        'இரண்டு தனிப் படிகளை ஒரே சூத்திரமாகச் சுருக்க உதவுகிறது.',
        'அலகு 1 பயிற்சி 1.5 (2M & 5M).',
        'சார்புகளுக்கு இடையே "∘" என்ற சிறிய வட்டக் குறியீடு.',
        ['f ∘ g', 'g ∘ f', '(f ∘ g) ∘ h', 'சேர்ப்பு'],
        '(f ∘ g)(x) = f( g(x) )',
        '• உள்ளே இருப்பது g(x) = x + 3.\n• வெளியே இருப்பது f(x) = 2x − 1.',
        'f(x)-ல் x உள்ள இடத்தில் (x + 3)-ஐ வைக்க: 2(x + 3) − 1',
        '2x + 6 − 1 = 2x + 5.',
        'x = 1 போட்டுச் சரிபார்: g(1)=4, f(4)=7; மற்றும் 2(1)+5 = 7. சமம்!',
        'f(x) = x² மற்றும் g(x) = x + 1 எனில் (f ∘ g)(x) காண எதைப் பயன்படுத்துவீர்கள்?',
        ['f(x) × g(x)', 'f(g(x))', 'f(x) + g(x)', 'y = mx + c'],
        1,
        '"∘" குறியீடு எப்போதும் வலது சார்பை இடது சார்புக்குள் வைக்கும் f(g(x)) ஆகும்.'
      )
    ],

    2: [
      c(
        '396 மற்றும் 504 ஆகிய எண்களின் மீ.பொ.வ-வை யூக்ளிட் முறையில் காண்க.',
        'யூக்ளிட் முறை என்பது மீதி 0 வரும் வரை தொடர்ந்து வகுப்பதாகும்.',
        'பெரிய எண்களுக்குப் பகாக்காரணி எழுதுவதை விட இது மிக விரைவாக விடை தரும்.',
        'அலகு 2 பயிற்சி 2.1 & 2.2 (1M, 2M, 5M).',
        '"மீ.பொ.வ", "HCF", "யூக்ளிட்", "வகுத்தல் துணைத் தேற்றம்".',
        ['மீ.பொ.வ', 'யூக்ளிட்', 'மீதி', 'வகுத்தல்'],
        'a = bq + r,  இங்கு 0 ≤ r < b',
        'பெரிய எண் a = 504, சிறிய எண் b = 396.',
        '504 = 396×1 + 108 → 396 = 108×3 + 72 → 108 = 72×1 + 36 → 72 = 36×2 + 0',
        'மீதி 0 வந்த இடத்தில் வகுத்தி 36 என்பதால் மீ.பொ.வ = 36.',
        '36 × 11 = 396, 36 × 14 = 504 என இரண்டும் வகுபடுவதால் சரி!',
        '252525 மற்றும் 363636-ன் மீ.பொ.வ காண எந்தச் சூத்திரத்தைப் பயன்படுத்துவீர்கள்?',
        ['a = bq + r (யூக்ளிட் வகுத்தல்)', 'tₙ = a + (n − 1)d', 'n(n+1)/2', 'πr²h'],
        0,
        '"மீ.பொ.வ" + பெரிய எண்கள் = யூக்ளிட் வகுத்தல் a = bq + r!'
      ),
      c(
        '−11, −15, −19, ... என்ற கூட்டுத் தொடர்வரிசையின் 19-வது உறுப்பைக் காண்க.',
        'கூட்டுத் தொடர்வரிசை (A.P.) என்பது ஒவ்வொரு படியிலும் ஒரே எண்ணைக் கூட்டிக் கொண்டே (அல்லது கழித்து) செல்வதாகும்.',
        '19 உறுப்புகளை எழுதாமல் 19-வது உறுப்பை நேரடியாகக் காண உதவுகிறது.',
        'அலகு 2 பயிற்சி 2.5 & 2.6 (2M & 5M).',
        '"கூட்டுத் தொடர்வரிசை (A.P.)", "n-வது உறுப்பு", "வகுபடும் எண்கள்", "கூடுதல்".',
        ['கூட்டுத் தொடர்வரிசை', '19-வது உறுப்பு', 'பொது வித்தியாசம்', 'கூடுதல்'],
        'tₙ = a + (n − 1)d   |   n = [(l − a)/d] + 1   |   Sₙ = (n/2)[a + l]',
        '• முதல் எண் a = −11.\n• வித்தியாசம் d = −15 − (−11) = −4.\n• n = 19.',
        't₁₉ = −11 + (19 − 1)(−4) = −11 + 18(−4)',
        't₁₉ = −11 − 72 = −83.',
        'தொடர் குறைந்து செல்வதால் விடை −19-ஐ விடச் சிறிய குறை எண்ணாக இருக்க வேண்டும்!',
        '300-க்கும் 600-க்கும் இடையே 7-ஆல் வகுபடும் எண்களின் கூடுதல் காண எதைப் பயன்படுத்துவீர்கள்?',
        ['G.P. சூத்திரம்', 'A.P.: n = [(l−a)/d]+1 மற்றும் Sₙ = (n/2)[a+l]', 'Σn³', 'இருபடிச் சூத்திரம்'],
        1,
        '7-ஆல் வகுபடும் எண்கள் 7 கூடிக்கொண்டே போவதால் A.P. (d = 7)!'
      ),
      c(
        '5, 15, 45, ... என்ற பெருக்குத் தொடர்வரிசையின் முதல் 6 உறுப்புகளின் கூடுதல் காண்க.',
        'பெருக்குத் தொடர்வரிசை (G.P.) என்பது ஒவ்வொரு படியிலும் ஒரே எண்ணால் (r) பெருக்குவதாகும்.',
        'பெருக்கலால் எண்கள் மிகப் பெரிதாக வளரும்போது கூடுதல் காண எளிதான வழி தருகிறது.',
        'அலகு 2 பயிற்சி 2.7 & 2.8 (1M, 2M, 5M) & 5+55+555+... கணக்குகள்.',
        '"பெருக்குத் தொடர்வரிசை (G.P.)", "பொது விகிதம்", "5 + 55 + 555".',
        ['பெருக்குத் தொடர்வரிசை', 'பொது விகிதம்', '5 + 55 + 555'],
        'tₙ = a·rⁿ⁻¹   |   Sₙ = a(rⁿ − 1)/(r − 1)  (r > 1)',
        '• முதல் எண் a = 5.\n• விகிதம் r = 15 / 5 = 3 (> 1).\n• n = 6.',
        'S₆ = 5(3⁶ − 1)/(3 − 1) = 5(728)/2',
        '5 × 364 = 1820.',
        'கூட்டிப் பார்: 5+15+45+135+405+1215 = 1820. சரியானது!',
        '2, 6, 18, 54, ... என 3 மடங்காகப் பெருகும் தொடர்வரிசை எது?',
        ['கூட்டுத் தொடர்வரிசை (A.P.)', 'பெருக்குத் தொடர்வரிசை (G.P.)', 'வர்க்கத் தொடர்', 'யூக்ளிட்'],
        1,
        'ஒரே எண்ணால் (×3) பெருகினால் அது பெருக்குத் தொடர்வரிசை (G.P.)!'
      ),
      c(
        '16² + 17² + ... + 30² கூடுதல் காண்க.',
        'சிறப்புத் தொடர்கள் 1+2+..., 1²+2²+..., 1³+2³+... கூடுதல்களை விரைவாகக் காண உதவும் சூத்திரங்கள்.',
        '15 வர்க்க எண்களைக் கையால் கூட்டுவதை விட 3 வரிகளில் விடை பெறலாம்.',
        'அலகு 2 பயிற்சி 2.9 (2M & 5M).',
        'வர்க்கங்கள் (²) அல்லது கனங்கள் (³) தொடர்ச்சியாகக் கூட்டப்பட்டிருக்கும்.',
        ['1² + 2² + ...', '1³ + 2³ + ...', 'வர்க்கங்களின் கூடுதல்'],
        'Σn² = n(n + 1)(2n + 1) / 6   |   நடுத் தொடர் = (1² முதல் 30²) − (1² முதல் 15²)',
        '• மேல் எல்லை n = 30.\n• விடுபட்ட பகுதி 1 முதல் 15 வரை → n = 15.',
        'Sum(1..30) = 9,455  |  Sum(1..15) = 1,240',
        '9,455 − 1,240 = 8,215.',
        '16² நம் விடையிலேயே இருக்க வேண்டும் என்பதால் 15² வரை மட்டுமே கழிக்க வேண்டும்!',
        '1³ + 2³ + ... + 10³ கூடுதல் காண எந்தச் சூத்திரத்தைப் பயன்படுத்துவீர்கள்?',
        ['n(n + 1)/2', '[n(n + 1)/2]²', 'n(n + 1)(2n + 1)/6', 'a + (n − 1)d'],
        1,
        'கனங்களின் (³) கூடுதல் = [n(n + 1)/2]²!'
      )
    ],

    3: [
      c(
        'தீர்க்க: x + y + z = 5, 2x − y + z = 9, x − 2y + 3z = 16.',
        'மூன்று மாறிகளில் சமன்பாடு என்பது x, y, z ஆகிய மூன்று மறைந்த எண்களைக் கண்டுபிடிக்கும் புதிர்.',
        'ஒரே மாறியை இருமுறை நீக்கினால் அது எளிய 2-மாறி சமன்பாடாகச் சுருங்கிவிடும்.',
        'அலகு 3 பயிற்சி 3.1 (5M) & 3.2–3.3 (மீ.பொ.வ × மீ.பொ.ம).',
        'x, y, z கொண்ட மூன்று சமன்பாடுகள் அல்லது மீ.பொ.வ / மீ.பொ.ம.',
        ['x, y, z', 'தீர்க்க', 'மீ.பொ.வ', 'மீ.பொ.ம'],
        '(1)+(2) & 2(1)+(3) மூலம் y-ஐ நீக்குக  |  f(x)·g(x) = மீ.பொ.வ × மீ.பொ.ம',
        '(1)-ல் +y, (2)-ல் −y என எதிர் குறிகள் இருப்பதால் y-ஐ நீக்குவது எளிது.',
        '3x + 2z = 14 மற்றும் 3x + 5z = 26 ➔ 3z = 12 ➔ z = 4.',
        'x = 2, y = −1, z = 4.',
        'சமன்பாடு (1)-ல் பிரதியிட்டுப் பார்: 2 + (−1) + 4 = 5. சரி!',
        'x² − 2x − 24 மற்றும் x² − kx − 6-ன் மீ.பொ.வ (x − 6) எனில் k காண எப்படித் தொடங்குவீர்கள்?',
        ['x² − kx − 6 = 0 சமன்பாட்டில் x = 6 பிரதியிடுவோம்', 'ஷூலேஸ் சூத்திரம்', 'பரவளையம் வரைவோம்', 'Δ காண்போம்'],
        0,
        '(x − 6) காரணி என்பதால் x = 6 பிரதியிட்டால் மதிப்பு 0 ஆகும்!'
      ),
      c(
        '64x⁴ − 16x³ + 17x² − 2x + 1-ன் வர்க்கமூலம் காண்க.',
        'வகுத்தல் முறை வர்க்கமூலம் என்பது கொடுக்கப்பட்ட கோவை எந்தக் கோவையின் வர்க்கம் எனக் கண்டறிவது.',
        '4-ம் படி பல்லுறுப்புக்கோவைக்குப் படிப்படியாகத் தவறின்றி விடை காண உதவுகிறது.',
        'அலகு 3 பயிற்சி 3.8 (5M கட்டாய வினா).',
        '"வர்க்கமூலம்", "வகுத்தல் முறை", x⁴ படி.',
        ['வர்க்கமூலம்', 'வகுத்தல் முறை', 'x⁴', 'முழு வர்க்கம்'],
        'முதல் படி = √(முதல் உறுப்பு)  |  அடுத்த வகுத்தி = 2 × (தற்போதைய ஈவு)',
        '√(64x⁴) = 8x². மீதி இரு உறுப்புகளாக (−16x³+17x²), (−2x+1) இறக்கவும்.',
        '8x²-ஐ 2-ஆல் பெருக்க 16x². −x & +1 எனப் படிப்படியாக வகுக்க ஈவு = 8x² − x + 1.',
        '| 8x² − x + 1 |.',
        '(8x²)² = 64x⁴ மற்றும் (+1)² = +1 என முதல்-கடைசி உறுப்புகளைச் சரிபார்க்கலாம்!',
        '9x⁴ + 12x³ + 28x² + ax + b வர்க்கமூலத்தில் ஈவின் முதல் உறுப்பு என்ன?',
        ['9x²', '3x²', '3x⁴', '6x²'],
        1,
        '√(9x⁴) = 3x²!'
      ),
      c(
        '2x² − 4x + 1 = 0 சமன்பாட்டின் மூலங்களின் தன்மையைக் காண்க.',
        'தன்மைக்காட்டி Δ = b² − 4ac என்பது சமன்பாட்டிற்கு 2 தீர்வு, 1 தீர்வு, அல்லது தீர்வு இல்லையா எனச் சொல்லும் ஸ்கேனர்!',
        'முழுச் சமன்பாட்டையும் தீர்க்காமலேயே மூலங்களின் தன்மையை 2 வரியில் அறியலாம்.',
        'அலகு 3 பயிற்சி 3.9–3.14 (1M, 2M, 5M).',
        '"மூலங்களின் தன்மை", "சமமான மூலங்கள்", "α, β", "கூடுதல் & பெருக்கல்".',
        ['மூலங்களின் தன்மை', 'சம மூலங்கள்', 'α, β', 'கூடுதல்'],
        'Δ = b² − 4ac  |  α+β = −b/a, αβ = c/a  |  x² − (α+β)x + αβ = 0',
        'a = 2, b = −4, c = 1.',
        'Δ = (−4)² − 4(2)(1) = 16 − 8 = 8',
        'Δ = 8 > 0 என்பதால் மூலங்கள் மெய் மற்றும் சமமில்லாதவை.',
        '(−4)² எப்போதும் +16 என்ற மிகை எண்ணாகவே இருக்கும்!',
        'மூலங்களின் கூடுதல் −9 மற்றும் பெருக்கல் 20 எனில் இருபடிச் சமன்பாடு அமைக்க எந்தச் சூத்திரம்?',
        ['x² − (கூடுதல்)x + பெருக்கல் = 0', 'Δ = b² − 4ac', 'y = mx + c', 'πr²'],
        0,
        'கூடுதல் & பெருக்கல் கொடுத்தால் x² − (α+β)x + αβ = 0!'
      ),
      c(
        'அணி A-ன் வரிசை 2 × 3 மற்றும் B-ன் வரிசை 3 × 4 எனில் AB-ன் வரிசை என்ன?',
        'அணி என்பது எண்களை நிரை (Row) மற்றும் நிரல் (Column) வடிவில் ஒழுங்காக அமைப்பது.',
        'இரு அணிகளைப் பெருக்க முடியுமா & விடை வரிசை என்ன என முன்பே அறிய உதவுகிறது.',
        'அலகு 3 பயிற்சி 3.17–3.19 (1M, 2M, 5M).',
        '"அணி", "வரிசை", "AB", "(AB)ᵀ".',
        ['அணி', 'வரிசை', 'AB', 'நிரை-நிரல் மாற்று (T)'],
        'A(m × n) · B(n × p) = AB(m × p)  |  (AB)ᵀ = Bᵀ Aᵀ',
        'A = 2 × 3, B = 3 × 4.',
        'உள் எண்கள் 3 = 3 சமம்! வெளி எண்கள் 2 × 4.',
        'AB-ன் வரிசை = 2 × 4.',
        'உள் எண் சமம் → வெளி எண் விடை!',
        '(AB)ᵀ = Bᵀ Aᵀ சரிபார்க்க LHS-ல் முதலில் என்ன செய்ய வேண்டும்?',
        ['முதலில் A மற்றும் B-ஐப் பெருக்கி, பின் நிரை-நிரல் மாற்ற வேண்டும்', 'A+B கூட்ட வேண்டும்', 'கழிக்க வேண்டும்'],
        0,
        'அடைப்புக்குறிக்குள் (AB) உள்ளதால் முதலில் பெருக்கி, பிறகு Transpose எடுக்க வேண்டும்.'
      ),
      c(
        'y = x² + 3x − 4 வரைபடம் வரைந்து x² + 3x − 4 = 0 தீர்க்கவும்.',
        'இருபடிச் சமன்பாடு U-வடிவப் பரவளையம் தரும்; அது X-அச்சை வெட்டும் இடங்களே தீர்வுகள்!',
        'வரைபடம் மூலம் தீர்வுகளின் எண்ணிக்கையைக் கண்ணால் பார்க்கலாம்.',
        'அலகு 3 பயிற்சி 3.15 & 3.16 (8M கட்டாய வரைபடம்!).',
        '"வரைபடம் வரைக", "தீர்வுகளின் தன்மை", "தீர்க்க".',
        ['வரைபடம்', 'தீர்வுகளின் தன்மை', 'பரவளையம்'],
        'பரவளையம் வரைந்து, சமன்பாட்டைக் கழித்து வரும் நேர்க்கோடு வெட்டும் x-மதிப்புகளை எடுக்கவும்',
        'x = −5 முதல் 2 வரை அட்டவணை அமைக்கவும்.',
        'கழிக்க y = 0 (X-அச்சு) கிடைக்கும்.',
        'X-அச்சை (−4, 0) மற்றும் (1, 0)-ல் வெட்டுவதால் தீர்வுகள் x = −4, 1.',
        '(x+4)(x−1) = 0 ➔ x = −4, 1 எனச் சரிபார்க்கலாம்!',
        'பரவளையம் X-அச்சை ஒரே ஒரு புள்ளியில் மட்டும் தொட்டால் தீர்வுகளின் தன்மை என்ன?',
        ['மெய் மற்றும் சமமில்லை', 'மெய் மற்றும் சமம்', 'மெய் மூலங்கள் இல்லை'],
        1,
        'ஒரே புள்ளியில் தொட்டால் மெய் மற்றும் சமமான மூலங்கள்!'
      )
    ],

    4: [
      c(
        'அளவு காரணி 3/5 (மற்றும் 7/4) கொண்ட வடிவொத்த முக்கோணம் வரைக.',
        'வடிவொத்த முக்கோணம் என்றால் அதே கோணங்கள் கொண்ட சிறிய அல்லது பெரிய நகல் முக்கோணம்.',
        'பின்னத்தைப் பார்த்தாலே (1-ஐ விடச் சிறியதா பெரியதா) புதிய முக்கோணம் உள்ளே வருமா வெளியே வருமா என முன்பே தெரிந்துவிடும்!',
        'அலகு 4 பயிற்சி 4.1 (8M கட்டாய செய்முறை வடிவியல்!).',
        '"வடிவொத்த முக்கோணம் வரைக", "அளவு காரணி", "3/5", "7/4".',
        ['வடிவொத்த முக்கோணம்', 'அளவு காரணி', '3/5', '7/4'],
        'p/q < 1 (எ.கா: 3/5) → புதிய Δ உள்ளே  |  p/q > 1 (எ.கா: 7/4) → புதிய Δ வெளியே',
        'மேல் எண் (தொகுதி) = புதிய Δ அளவு; கீழ் எண் (பகுதி) = முதல் Δ அளவு.',
        '1) Δ வரைந்து BX கதிர் வரைக. 2) பெரிய எண் அளவு விற்கள் வெட்டுக. 3) எப்போதும் பகுதி எண்ணை C-உடன் இணை! 4) தொகுதியில் இணைகோடு வரைக.',
        '3/5 (<1) உள்ளே அமையும்; 7/4 (>1) பக்கங்களை நீட்டி வெளியே பெரிதாக அமையும்.',
        'சரிபார்ப்பு: 3/5 < 1 எனில் புதிய படம் சிறியதாகவும், 7/4 > 1 எனில் பெரியதாகவும் உள்ளதா?',
        'அளவு காரணி 5/3 கொண்ட வடிவொத்த முக்கோணம் வரைய எந்த வகைப் படம் போடுவீர்கள்?',
        ['கொடுக்கப்பட்ட முக்கோணத்திற்கு உள்ளே (சிறியதாக)', 'வெளியே (பெரியதாக)', 'இரு தொடுகோடு வட்டம்'],
        1,
        'தொகுதி 5 > பகுதி 3 ➔ 5/3 > 1 என்பதால் பக்கங்களை நீட்டி வெளியே பெரிதாக வரைய வேண்டும்!'
      ),
      c(
        '3 செ.மீ ஆரமுள்ள வட்டத்திற்கு மையத்திலிருந்து 5 செ.மீ தொலைவில் உள்ள P-லிருந்து இரு தொடுகோடுகள் வரைக.',
        'தொடுகோடு என்பது வட்டத்தை ஒரே ஒரு புள்ளியில் 90° கோணத்தில் தொட்டுச் செல்லும் கோடு.',
        'வெளிப்புள்ளியிலிருந்து எப்போதும் சம நீளமுள்ள இரு தொடுகோடுகள் வரையலாம்.',
        'அலகு 4 பயிற்சி 4.4 (8M செய்முறை வடிவியல்).',
        '"ஆரம் r", "மையத்திலிருந்து d தொலைவு", "இரு தொடுகோடுகள்".',
        ['ஆரம்', 'மையத்திலிருந்து', 'இரு தொடுகோடுகள்'],
        'OP-ஐ M-ல் இருசமக்கூறிட்டு வட்டம் வரைக → PA = PB = √(d² − r²)',
        'ஆரம் r = 3 செ.மீ, தொலைவு d = OP = 5 செ.மீ.',
        'OP-க்கு மையக்குத்துக்கோடு M கண்டு, MO ஆரத்தில் வட்டம் வரைந்து A, B வெட்டி PA, PB இணைக்கவும்.',
        'தொடுகோட்டின் நீளம் PA = PB = 4 செ.மீ.',
        'சரிபார்ப்பு: √(5² − 3²) = √(25 − 9) = √16 = 4 செ.மீ!',
        'ஆரம் 6 செ.மீ, மையத் தொலைவு 10 செ.மீ எனில் தொடுகோட்டின் நீளம் என்ன?',
        ['4 செ.மீ', '8 செ.மீ', '16 செ.மீ'],
        1,
        'PA = √(10² − 6²) = √64 = 8 செ.மீ!'
      ),
      c(
        'ΔABC-ல் DE ∥ BC. AD = 3, DB = 6, AE = 2 எனில் EC காண்க.',
        'தேல்ஸ் தேற்றம் (BPT): முக்கோணத்தின் ஒரு பக்கத்திற்கு இணையாக வரையப்படும் கோடு மற்ற இரு பக்கங்களைச் சம விகிதத்தில் பிரிக்கும்.',
        'இணைகோடு (∥) வந்தாலே பக்கங்களின் விகிதம் சமம் என எளிதில் கணக்கிடலாம்.',
        'அலகு 4 பயிற்சி 4.2 (5M தேற்றம் & 2M கணக்குகள்).',
        '"இணை (∥)", "தேல்ஸ் தேற்றம்", "அடிப்படை விகிதசமத் தேற்றம்".',
        ['DE ∥ BC', 'தேல்ஸ் தேற்றம்', 'சம விகிதம்'],
        'AD / DB = AE / EC',
        'AD = 3, DB = 6, AE = 2.',
        '3 / 6 = 2 / EC  ➔  3·EC = 12',
        'EC = 4.',
        '3/6 = 1/2 மற்றும் 2/4 = 1/2 என இரு விகிதமும் சமம்!',
        'ΔABC-ல் DE ∥ BC எனக் கொடுத்தால் எந்தத் தேற்றம் பயன்படும்?',
        ['தேல்ஸ் தேற்றம் (BPT)', 'மாற்று வட்டத்துண்டுத் தேற்றம்', 'தொலைவுச் சூத்திரம்'],
        0,
        'முக்கோணத்தில் DE ∥ BC என்ற இணைகோடு = தேல்ஸ் தேற்றம்!'
      ),
      c(
        'ΔABC-ல் ∠A-ன் உட்புற இருசமவெட்டி AD. BD = 4, DC = 3, AB = 6 எனில் AC காண்க.',
        'கோண இருசமவெட்டித் தேற்றம் எதிர் பக்கப் பகுதிகளைக் கோணத்தைத் தாங்கும் இரு பக்கங்களின் விகிதத்துடன் இணைக்கிறது.',
        'பிதாகரஸ் 90° செங்கோண முக்கோணத்தின் 3 பக்கங்களை இணைக்கிறது.',
        'அலகு 4 பயிற்சி 4.2 & 4.3 (5M & 2M).',
        '"கோண இருசமவெட்டி" (ABT) அல்லது "செங்கோண முக்கோணம் / 90°" (பிதாகரஸ்).',
        ['கோண இருசமவெட்டி', 'செங்கோணம்', '90°', 'கர்ணம்'],
        'ABT: BD / DC = AB / AC   |   பிதாகரஸ்: கர்ணம்² = பக்கம்₁² + பக்கம்₂²',
        'BD = 4, DC = 3, AB = 6.',
        '4 / 3 = 6 / AC  ➔  4·AC = 18',
        'AC = 4.5.',
        '4/3 = 6/4.5 = 1.33. சரியானது!',
        '10 மீ ஏணி 8 மீ உயர சன்னலைத் தொடுகிறது எனில் அடித்தொலைவு காண எந்தத் தேற்றம்?',
        ['கோண இருசமவெட்டித் தேற்றம்', 'பிதாகரஸ் தேற்றம்', 'தேல்ஸ் தேற்றம்'],
        1,
        'சுவர் + தரை = 90° செங்கோண முக்கோணம் → பிதாகரஸ் தேற்றம்!'
      ),
      c(
        'ஆரம் OA மற்றும் தொடுகோடு AP இடையே உள்ள கோணம் & மாற்று வட்டத்துண்டுத் தேற்றம்.',
        'தொடுபுள்ளியில் ஆரம் எப்போதும் தொடுகோட்டிற்கு 90° செங்குத்தாக இருக்கும்.',
        'இது வட்ட-நாண் கணக்குகளில் பிதாகரஸ் மற்றும் கோணங்களைக் காண உதவுகிறது.',
        'அலகு 4 பயிற்சி 4.4 (5M & 2M).',
        '"தொடுகோடு", "நாண்", "தொடுபுள்ளி", "மாற்று வட்டத்துண்டு".',
        ['தொடுகோடு', 'நாண்', 'மாற்று வட்டத்துண்டு'],
        'ஆரம் ⊥ தொடுகோடு (90°)   |   தொடுகோடு-நாண் கோணம் = மாற்று வட்டத்துண்டுக் கோணம்',
        'ஆரம் OA, தொடுகோடு AP.',
        '∠OAP = 90° எனப் பிரதியிடவும்.',
        '90° செங்கோண முக்கோண விதியால் மற்ற பக்கங்கள்/கோணங்கள் கிடைக்கும்.',
        'விட்டம் மற்றும் தொடுகோடு இரண்டும் 90° தரும்.',
        'தொடுபுள்ளி A-ல் ஆரம் OA மற்றும் தொடுகோடு PQ உருவாக்கும் கோணம் எவ்வளவு?',
        ['45°', '60°', '90°', '180°'],
        2,
        'ஆரம் எப்போதும் தொடுகோட்டிற்குச் செங்குத்து (90°)!'
      )
    ],

    5: [
      c(
        'A(−9,−2), B(−8,−4), C(2,2), D(1,−3) ஆகிய புள்ளிகளைக் கொண்ட நாற்கரப் பரப்பளவு காண்க.',
        'ஷூலேஸ் சூத்திரம் (x, y) புள்ளிகளிலிருந்து நேரடியாக முக்கோணம் / நாற்கரப் பரப்பளவைக் கண்டறிகிறது.',
        'உயரம் அல்லது கோணம் தெரியாமலே எளிய பெருக்கல் மூலம் பரப்பளவு கிடைக்கும்!',
        'அலகு 5 பயிற்சி 5.1 (1M, 2M, 5M Q1).',
        '"முனைகள்", "முக்கோணப் பரப்பு", "நாற்கரப் பரப்பு", "ஒரே கோடமை".',
        ['முனைகள்', 'பரப்பளவு', 'நாற்கரம்', 'ஒரே கோடு'],
        'பரப்பளவு = ½ | (x₁y₂ + ... + xₙy₁) − (y₁x₂ + ... + yₙx₁) |',
        'கரடுமுரடான படம் போட்டு எல்லை வரிசை A → B → D → C எடுக்கவும்.',
        'S₁ (கீழ்) = 58, S₂ (மேல்) = −12.',
        '½ |58 − (−12)| = ½ × 70 = 35 ச.அலகுகள்.',
        '−12 கழிக்கும்போது +12 ஆக மாறும்; பரப்பு எப்போதும் மிகை எண்!',
        'மூன்று புள்ளிகள் "ஒரே நேர்க்கோட்டில் அமைந்துள்ளன" எனில் முக்கோணப் பரப்பளவு என்ன?',
        ['1', '0', '−1'],
        1,
        'ஒரே கோட்டில் உள்ள புள்ளிகளுக்குப் பரப்பளவு = 0!'
      ),
      c(
        '2x + 3y − 5 = 0 கோட்டிற்குச் செங்குத்தான கோட்டின் சாய்வு காண்க.',
        'சாய்வு (m) என்பது ஒரு கோட்டின் சாய்ந்த தன்மையைக் குறிக்கும் எண்.',
        'இரு கோடுகள் இணையானவையா (m₁=m₂) அல்லது செங்குத்தானவையா (m₁m₂=−1) என உடனே அறியலாம்.',
        'அலகு 5 பயிற்சி 5.2 (1M, 2M, 5M).',
        '"சாய்வு", "சாய்வுக் கோணம்", "இணை", "செங்குத்து".',
        ['சாய்வு', 'இணை', 'செங்குத்து', 'மையக்குத்துக்கோடு'],
        'm = tan θ = (y₂−y₁)/(x₂−x₁) = −a/b   |   செங்குத்து: m₂ = −1/m₁',
        '2x + 3y − 5 = 0 ➔ a = 2, b = 3 ➔ m₁ = −2/3.',
        'செங்குத்துச் சாய்வு = தலைகீழ் + குறி மாற்றம்.',
        'm₂ = +3/2.',
        '(−2/3) × (3/2) = −1 எனச் சரிபார்க்கலாம்!',
        'm₁ = −3/5 கோட்டிற்குச் செங்குத்தான கோட்டின் சாய்வு m₂ என்ன?',
        ['−3/5', '3/5', '5/3'],
        2,
        'தலைகீழாக்கி குறி மாற்றினால் +5/3!'
      ),
      c(
        '(1, −1) புள்ளி வழிச் செல்லும், சாய்வு 5/3 கொண்ட கோட்டின் சமன்பாடு காண்க.',
        'நேர்க்கோட்டுச் சமன்பாடு என்பது அக்கோட்டின் அனைத்துப் புள்ளிகளும் நிறைவு செய்யும் ax + by + c = 0 வடிவம்.',
        'தரப்பட்ட விவரத்திற்கு ஏற்ற 4 வடிவங்களில் ஒன்றைத் தேர்ந்தெடுத்தால் போதும்.',
        'அலகு 5 பயிற்சி 5.3 & 5.4 (2M & 5M).',
        '"நேர்க்கோட்டின் சமன்பாடு", "சாய்வு & புள்ளி", "வெட்டுத்துண்டுகள்".',
        ['சமன்பாடு', 'சாய்வு', 'புள்ளி', 'வெட்டுத்துண்டு'],
        'y − y₁ = m(x − x₁)',
        '(x₁, y₁) = (1, −1), m = 5/3.',
        'y + 1 = (5/3)(x − 1) ➔ 3y + 3 = 5x − 5.',
        '5x − 3y − 8 = 0.',
        '(1, −1)-ஐப் பிரதியிட 5(1) − 3(−1) − 8 = 0. சரி!',
        'x-வெட்டுத்துண்டு 4, y-வெட்டுத்துண்டு −3 எனக் கொடுத்தால் எந்தச் சமன்பாட்டு வடிவம்?',
        ['y = mx + c', 'x/a + y/b = 1 (வெட்டுத்துண்டு வடிவம்)', 'y − y₁ = m(x − x₁)'],
        1,
        'இரு வெட்டுத்துண்டுகள் a, b கொடுத்தால் x/a + y/b = 1!'
      )
    ],

    6: [
      c(
        'செங்கோண முக்கோணம் ABC-ல் எதிர்பக்கம் = 3 செ.மீ, அடுத்துள்ள பக்கம் = 4 செ.மீ, கர்ணம் = 5 செ.மீ எனில் sin θ, cos θ, tan θ காண்க.',
        'முக்கோணவியல் விகிதங்கள் செங்கோண முக்கோணத்தின் இரு பக்கங்களின் விகிதத்தைக் காட்டுகின்றன.',
        'கோபுரம், ஏணி, நிழல் ஆகியவற்றின் உயரமும் தொலைவும் எளிதாகக் காண உதவுகின்றன.',
        'அலகு 6 பயிற்சி 6.1–6.4 (1M, 2M & 5M).',
        'எதிர்பக்கம் (P), அடுத்துள்ள பக்கம் (B), கர்ணம் (H) கொடுத்தால்.',
        ['எதிர்பக்கம்', 'அடுத்துள்ள பக்கம்', 'கர்ணம்', 'sin θ', 'cos θ', 'tan θ'],
        'sin θ = P/H   |   cos θ = B/H   |   tan θ = P/B',
        'P = 3 செ.மீ, B = 4 செ.மீ, H = 5 செ.மீ.',
        'sin θ = 3/5, cos θ = 4/5, tan θ = 3/4.',
        'தலைகீழிகள்: cosec θ = 5/3, sec θ = 5/4, cot θ = 4/3.',
        'கர்ணம் மிக நீளமான பக்கம் என்பதால் sin, cos மதிப்புகள் 1-ஐ விடக் குறைவாக இருக்கும். சரி!',
        'செங்கோண முக்கோணத்தில் எதிர்பக்கம் 3 செ.மீ, கர்ணம் 5 செ.மீ எனில் sin θ என்ன?',
        ['எதிர்பக்கம் / கர்ணம் (3/5)', 'அடுத்துள்ள பக்கம் / கர்ணம் (4/5)', 'எதிர்பக்கம் / அடுத்துள்ள பக்கம் (3/4)'],
        0,
        'sin θ = எதிர்பக்கம் / கர்ணம் (P / H) = 3 / 5!'
      ),
      c(
        'sin θ = 5/13 எனில் தலைகீழி சூத்திரம் மூலம் cosec θ காண்க.',
        'sin ↔ cosec, cos ↔ sec, tan ↔ cot ஆகியவை ஒன்றுக்கொன்று தலைகீழி ஜோடிகள்.',
        'ஒரு விகிதம் தெரிந்தால் பின்னத்தைத் திருப்பி உடனே மற்றொரு விகிதம் பெறலாம்.',
        'அலகு 6 பயிற்சி 6.1 (1M, 2M & 5M).',
        'தலைகீழி விகிதம் அல்லது sec, cosec, cot நிரூபணம்.',
        ['cosec θ', 'sec θ', 'cot θ', 'தலைகீழி'],
        'cosec θ = 1 / sin θ   |   sec θ = 1 / cos θ   |   cot θ = 1 / tan θ',
        'sin θ = 5 / 13.',
        'cosec θ = 1 / (5 / 13)',
        'பின்னத்தைத் திருப்ப: cosec θ = 13 / 5.',
        'சரிபார்ப்பு: (5/13) × (13/5) = 1. மிகச் சரி!',
        'S ↔ C ஜோடி விதிப்படி cos θ-ன் தலைகீழி எது?',
        ['cosec θ', 'sec θ (1 / cos θ)', 'cot θ'],
        1,
        'cos-ன் தலைகீழி sec θ = 1 / cos θ; sin-ன் தலைகீழி cosec θ!'
      ),
      c(
        '(sin θ − 2sin³θ) / (2cos³θ − cos θ) = tan θ என நிரூபிக்க. (மற்றும் sec²θ − tan²θ = 1)',
        'முக்கோணவியல் முற்றொருமைகள் எல்லா கோணங்களுக்கும் பொருந்தும் உண்மைச் சமன்பாடுகள்.',
        'பெரிய பின்னங்களைச் சுருக்கி எளிய விடை பெற உதவுகின்றன.',
        'அலகு 6 பயிற்சி 6.1 (1M, 2M, 5M).',
        '"நிரூபிக்க" அல்லது sin²θ + cos²θ, 1 + tan²θ, sec²θ − tan²θ.',
        ['நிரூபிக்க', '1 + tan²θ', 'sec²θ − tan²θ', 'sin²θ + cos²θ'],
        'sin²θ + cos²θ = 1   |   1 + tan²θ = sec²θ   |   1 + cot²θ = cosec²θ',
        'RHS = tan θ = sin θ / cos θ என்பதால் மேலே sin θ, கீழே cos θ பொதுவாக எடுக்கவும்.',
        '1 − 2(1 − cos²θ) = 2cos²θ − 1. இரு சம காரணிகளும் நீங்கும்.',
        'sin θ / cos θ = tan θ = RHS.',
        '−2 × (−cos²θ) = +2cos²θ எனக் குறியைச் சரிபார்க்கவும்!',
        'சுயசோதனை வினா 1: கணக்கில் 1 + tan²θ வந்தால் எந்தச் சூத்திரத்தைப் பயன்படுத்துவீர்கள்?',
        ['sin²θ + cos²θ = 1', '1 + tan²θ = sec²θ', '1 + cot²θ = cosec²θ'],
        1,
        'சூத்திரம் 2 நேரடியாகப் பொருந்தும்: 1 + tan²θ = sec²θ!'
      ),
      c(
        'நிரப்புக் கோணச் சூத்திரம் மூலம் sin 35° / cos 55° மதிப்பு காண்க.',
        'கூடுதல் 90° தரும் இரு கோணங்கள் நிரப்புக் கோணங்கள் ஆகும்.',
        'அட்டவணை இல்லாத 35°, 55° போன்ற கோணங்களை 1 நொடியில் சுருக்க உதவுகிறது.',
        'அலகு 6 (1M & 2M பொதுத்தேர்வு).',
        '(90° − θ) அல்லது கூடுதல் 90° வரும் இரு கோணங்கள்.',
        ['90° − θ', 'நிரப்புக் கோணம்', 'sin(90° − θ)', 'tan(90° − θ)'],
        'sin(90° − θ) = cos θ   |   tan(90° − θ) = cot θ   |   sec(90° − θ) = cosec θ',
        '35° + 55° = 90°.',
        'மேலே உள்ளதை மட்டும் மாற்றுக: sin 35° = sin(90° − 55°) = cos 55°.',
        'cos 55° / cos 55° = 1.',
        'ஒரு கோணத்தை மட்டும் மாற்ற வேண்டும்; இரண்டையும் மாற்றக் கூடாது!',
        'சுயசோதனை வினா 4: tan(90° − θ) என்பது எதற்குச் சமம்?',
        ['sin θ', 'sec θ', 'cot θ'],
        2,
        'tan(90° − θ) = cot θ!'
      ),
      c(
        'tan 60° + cos 60° மதிப்பு காண்க (மற்றும் 48 மீ தொலைவில் 30° ஏற்றக்கோணம் எனில் கோபுர உயரம்).',
        'திட்டக் கோண மதிப்புகள் 0°, 30°, 45°, 60°, 90° ஆகியவற்றின் விகிதங்களைத் தருகின்றன.',
        'கோணங்களின் மதிப்புகளைப் பிரதியிட்டு உயரமும் தொலைவும் கணக்கிட உதவுகிறது.',
        'அலகு 6 பயிற்சி 6.1–6.4 (1M, 2M & 5M).',
        '0°, 30°, 45°, 60°, 90° மற்றும் உயரம், தொலைவு, ஏணி.',
        ['0°, 30°, 45°, 60°, 90°', 'sin 30°', 'tan 60°', 'உயரம்'],
        'sin: √0/2, √1/2, √2/2, √3/2, √4/2   |   tan 30°=1/√3, tan 45°=1, tan 60°=√3',
        'அட்டவணையிலிருந்து: tan 60° = √3, cos 60° = 1/2.',
        'tan 60° + cos 60° = √3 + 1/2.',
        'துல்லிய விடை = √3 + 1/2.',
        'sin 30° = 1/2 மற்றும் cos 60° = 1/2 இரண்டும் சமம் (30° + 60° = 90°)!',
        'சுயசோதனை வினா 3: sin 30°-ன் மதிப்பு என்ன?',
        ['1', '1/2', '√3/2'],
        1,
        '√1 / 2 = 1/2 என்பதால் sin 30° = 1/2!'
      ),
      c(
        '50√3 மீ உயரப் பாறையிலிருந்து காரின் இறக்கக்கோணம் 30° எனில் தொலைவு காண்க.',
        'மேலே பார்ப்பது ஏற்றக்கோணம்; மேலிருந்து கீழே பார்ப்பது இறக்கக்கோணம்.',
        'இரு கிடைமட்டக் கோடுகள் இணை என்பதால் இறக்கக்கோணம் = ஏற்றக்கோணம்!',
        'அலகு 6 பயிற்சி 6.2–6.4 (2M & 5M).',
        '"உச்சியிலிருந்து", "இறக்கக்கோணம்", "கார்", "கப்பல்".',
        ['இறக்கக்கோணம்', 'உச்சியிலிருந்து', 'ஏற்றக்கோணம்'],
        'இறக்கக்கோணம் = ஏற்றக்கோணம் (ஒன்றுவிட்ட உள்கோணங்கள்)  |  tan θ = உயரம் / தொலைவு',
        'உயரம் AB = 50√3 மீ, θ = 30°.',
        'tan 30° = 50√3 / BC ➔ 1/√3 = 50√3 / BC',
        'BC = 50√3 × √3 = 150 மீ.',
        '√3 × √3 = 3! மறக்காதீர்கள்.',
        'கலங்கரை விளக்க உச்சியிலிருந்து கப்பலை 45° இறக்கக்கோணத்தில் பார்த்தால் கப்பலின் ஏற்றக்கோணம் என்ன?',
        ['30°', '45°', '60°'],
        1,
        'ஒன்றுவிட்ட உள்கோணங்கள் சமம் என்பதால் 45°!'
      ),
      c(
        'செங்கோண முக்கோணத்தில் எதிர்பக்கம் P = 3 செ.மீ, அடிப்பக்கம் B = 4 செ.மீ எனில் கர்ணம் H காண்க.',
        'பிதாகரஸ் தேற்றம்: செங்கோண முக்கோணத்தில் கர்ணத்தின் வர்க்கம் மற்ற இரு பக்கங்களின் வர்க்கங்களின் கூடுதலுக்குச் சமம்.',
        'இரு பக்கங்கள் தெரியும்போது விடுபட்ட 3-வது பக்கத்தைக் காண உதவுகிறது.',
        'அலகு 6 பயிற்சி 6.1 (1M, 2M) & அளவியல் சாயுயரம் l.',
        'இரு பக்கங்கள் கொடுத்து 3-வது பக்கம் கேட்டால்.',
        ['இரு பக்கங்கள்', '3-வது பக்கம்', 'கர்ணம்', 'H² = P² + B²'],
        'H² = P² + B²',
        'P = 3 செ.மீ, B = 4 செ.மீ.',
        'H² = 3² + 4² = 9 + 16',
        'H² = 25 ➔ H = √25 = 5 செ.மீ.',
        'கர்ணம் (5 செ.மீ) மற்ற இரு பக்கங்களை (3, 4) விடப் பெரியது. சரி!',
        'சுயசோதனை வினா 5: செங்கோண முக்கோணத்தின் இரு பக்கங்கள் கொடுத்து மூன்றாவது பக்கம் கேட்டால் எந்தச் சூத்திரம் பயன்படும்?',
        ['பிதாகரஸ் தேற்றம்', 'தலைகீழி முற்றொருமை', 'நிரப்புக் கோணச் சூத்திரம்'],
        0,
        'பிதாகரஸ் தேற்றம் (H² = P² + B²) 3-வது பக்கத்தை உடனே தரும்!'
      ),
      c(
        'sin θ = 3/5 எனில் cos θ காண்க.',
        'வினாவில் உள்ள துப்பு வார்த்தைகளைக் கொண்டு சரியான சூத்திரத்தை முதலில் தேர்ந்தெடுப்பது நேரம் மிச்சப்படுத்தும்.',
        'தவறான சூத்திரத்தில் நேரத்தை வீணாக்காமல் சரியான வழியில் செல்ல உதவுகிறது.',
        'அனைத்து அலகு 6 பொதுத்தேர்வு வினாக்களிலும்.',
        'sin θ கொடுத்து cos θ கேட்டால்.',
        ['sin θ = 3/5', 'cos θ காண்க', 'sin²θ + cos²θ = 1'],
        'sin²θ + cos²θ = 1',
        'கொடுக்கப்பட்டது: sin θ = 3/5.',
        '(3/5)² + cos²θ = 1 ➔ 9/25 + cos²θ = 1',
        'cos²θ = 1 − 9/25 = 16/25 ➔ cos θ = 4/5.',
        '3-4-5 முக்கோணம் வழியாகவும் சரிபார்க்க: B = 4 ⇒ cos θ = 4/5!',
        'சுயசோதனை வினா 2: sin θ = 5/13 எனில் cos θ காண உதவும் சூத்திரம் எது?',
        ['sin²θ + cos²θ = 1', '1 + tan²θ = sec²θ', 'தலைகீழி சூத்திரம்'],
        0,
        'sin²θ + cos²θ = 1 சூத்திரம் sin θ-லிருந்து cos θ = 12/13 எனத் தரும்!'
      ),
      c(
        '√[(1 + cos θ) / (1 − cos θ)] = cosec θ + cot θ என நிரூபிக்க.',
        'இறுதித் திருப்புதல் தாளில் 6 விகிதங்கள், 3 முற்றொருமைகள், நிரப்புக் கோணங்கள், பிதாகரஸ் ஆகிய அனைத்தும் ஒரே இடத்தில் உள்ளன.',
        'அனைத்துச் சூத்திரங்களையும் நினைவில் வைத்திருந்தால் 2M & 5M நிரூபணங்கள் மிக எளிதாகும்.',
        'அலகு 6 பயிற்சி 6.1 (2M & 5M பொதுத்தேர்வு).',
        'வர்க்கமூலப் பின்னம் √[(1+cosθ)/(1−cosθ)] அல்லது "நிரூபிக்க".',
        ['நிரூபிக்க', '√[(1+cosθ)/(1−cosθ)]', 'இணைக் காரணி', 'sin, cos'],
        'இணைக்காரணி (1 + cos θ)-ஆல் பெருக்குக | 1 − cos²θ = sin²θ',
        'பகுதி (1 − cos θ) என்பதால் இணைக்காரணி (1 + cos θ).',
        'மேலும் கீழும் (1 + cos θ)-ஆல் பெருக்கக் கீழே sin²θ கிடைக்கும்.',
        '√ எடுக்க: (1 + cos θ)/sin θ = 1/sin θ + cos θ/sin θ = cosec θ + cot θ.',
        'ஒவ்வொரு படியிலும் முற்றொருமை குறிகளைச் சரிபார்க்கவும்!',
        '√[(1+cos θ)/(1−cos θ)] = cosec θ + cot θ நிரூபிக்க முதல் படி என்ன?',
        ['இணைக்காரணி (1+cos θ)-ஆல் மேலும் கீழும் பெருக்க வேண்டும்', 'வர்க்கம் எடுக்க', 'tan 45° போட'],
        0,
        '(1 − cos θ)-ன் இணைக்காரணி (1 + cos θ)-ஆல் பெருக்கக் கீழே sin²θ வரும்!'
      )
    ],

    7: [
      c(
        'உயரம் 20 செ.மீ, ஆரம் 14 செ.மீ கொண்ட உருளையின் CSA மற்றும் TSA காண்க.',
        'உருளையின் வளைந்த பகுதி CSA; மேல்+கீழ் வட்ட மூடிகள் சேர்ந்தால் TSA.',
        'டிரம், தூண், குழாய் ஆகியவற்றின் பரப்பு காண உதவுகிறது.',
        'அலகு 7 பயிற்சி 7.1 & 7.2 (2M & 5M).',
        '"உருளை", "டிரம்", "குழாய்", "CSA", "TSA".',
        ['உருளை', 'CSA', 'TSA', 'விட்டம்'],
        'CSA = 2πrh   |   TSA = 2πr(h + r)   |   கனஅளவு = πr²h',
        'r = 14 செ.மீ, h = 20 செ.மீ.',
        'CSA = 2×(22/7)×14×20  |  TSA = 2×(22/7)×14×34',
        'CSA = 1,760 செ.மீ²  |  TSA = 2,992 செ.மீ².',
        'எப்போதும் TSA > CSA இருக்க வேண்டும்!',
        'உருளையின் விட்டம் 14 மீ எனக் கொடுத்தால் 2πrh சூத்திரத்தில் r-க்கு என்ன போடுவீர்கள்?',
        ['7 மீ (விட்டத்தில் பாதி)', '14 மீ', '28 மீ'],
        0,
        'விட்டம் d = 14 எனில் ஆரம் r = d/2 = 7 மீ!'
      ),
      c(
        'ஆரம் 7 செ.மீ, உயரம் 24 செ.மீ கொண்ட கூம்பின் கனஅளவு காண்க.',
        'கூம்பு என்பது உருளையில் 1/3 பங்கு; இடைக்கண்டம் என்பது மேல் பாகம் வெட்டப்பட்ட கூம்பு (வாளி).',
        'கூம்பு & வாளி அளவுகளைக் காண உதவுகிறது.',
        'அலகு 7 பயிற்சி 7.1–7.3 (2M & 5M).',
        '"கூம்பு", "கூடாரம்", "சாயுயரம் l", "இடைக்கண்டம் / வாளி".',
        ['கூம்பு', 'சாயுயரம்', 'இடைக்கண்டம்', 'வாளி'],
        'கூம்பு: l = √(r²+h²), Vol = ⅓πr²h   |   இடைக்கண்டம் Vol = ⅓πh(R²+r²+Rr)',
        'r = 7 செ.மீ, h = 24 செ.மீ.',
        'V = (1/3)×(22/7)×7×7×24',
        '22 × 7 × 8 = 1,232 செ.மீ³.',
        'கனஅளவு அலகு செ.மீ³ (கன செ.மீ)!',
        'மேல் ஆரம் R = 20, கீழ் ஆரம் r = 10 கொண்ட வாளியின் கனஅளவு காண எந்தச் சூத்திரம்?',
        ['உருளை', 'கோளம்', 'கூம்பின் இடைக்கண்டம் (Frustum)', 'அரைக்கோளம்'],
        2,
        'இரு வெவ்வேறு ஆரங்கள் R, r கொண்ட வாளி = கூம்பின் இடைக்கண்டம்!'
      ),
      c(
        'அரைக்கோளத்தின் மேல் கூம்பு (h=4, விட்டம்=6, π=3.14) கொண்ட பொம்மையின் கனஅளவு காண்க.',
        'கோளம் என்பது பந்து; அரைக்கோளம் என்பது பாதி பந்து.',
        'இணைந்த உருவங்களின் கனஅளவைக் கூட்டி மொத்த அளவு காண உதவுகிறது.',
        'அலகு 7 பயிற்சி 7.1–7.3 (1M, 2M, 5M).',
        '"கோளம்", "அரைக்கோளம்", "பொம்மை", "π = 3.14".',
        ['கோளம்', 'அரைக்கோளம்', 'விட்டம்', 'π = 3.14'],
        'மொத்த V = அரைக்கோளம் (⅔πr³) + கூம்பு (⅓πr²h)',
        'விட்டம் 6 → ஆரம் r = 3 செ.மீ; h = 4 செ.மீ; π = 3.14.',
        'V₁ = 56.52, V₂ = 37.68',
        'V = 56.52 + 37.68 = 94.2 செ.மீ³.',
        '⅓πr²(h+2r) = 3.14 × 3 × 10 = 94.2 எனச் சரிபார்க்கலாம்!',
        'திண்ம அரைக்கோளத்தின் மொத்தப் புறப்பரப்பளவு (TSA) சூத்திரம் எது?',
        ['2πr²', '3πr²', '4πr²'],
        1,
        'வளைபரப்பு 2πr² + மேல் வட்டம் πr² = 3πr²!'
      ),
      c(
        '16 செ.மீ ஆரமுள்ள கோளத்தை உருக்கி 2 செ.மீ ஆரமுள்ள எத்தனை சிறிய கோளங்கள் செய்யலாம்?',
        'உருக்கி வார்க்கும்போது பொருளின் கனஅளவு மாறாமல் இருக்கும்.',
        'இருபுறமும் (4/3)π நீங்கிவிடுவதால் பெரிய கணக்கீடின்றி விடை கிடைக்கும்!',
        'அலகு 7 பயிற்சி 7.3 & 7.4 (5M கட்டாய வினா).',
        '"உருக்கி", "வார்க்க", "எத்தனை", "கூடாரத் துணி".',
        ['உருக்கி', 'வார்க்க', 'எத்தனை'],
        'n = (R / r)³',
        'R = 16 செ.மீ, r = 2 செ.மீ.',
        'n = (16 / 2)³ = 8³',
        '8 × 8 × 8 = 512.',
        'எண்ணிக்கைக்கு அலகு (செ.மீ) எழுதக் கூடாது!',
        'ஒரு உலோக உருளையை உருக்கிக் கூம்பாக மாற்றினால் எது மாறாமல் இருக்கும்?',
        ['வளைபரப்பு', 'மொத்தப் பரப்பு', 'கனஅளவு (Volume)'],
        2,
        'உருக்கி வார்த்தலில் எப்போதும் கனஅளவு சமம்!'
      )
    ],

    8: [
      c(
        'முதல் 21 இயல் எண்களின் திட்டவிலக்கம் காண்க.',
        'திட்டவிலக்கம் (σ) என்பது எண்கள் சராசரியை விட்டு எவ்வளவு பரவியுள்ளன என்பதைக் காட்டும் அளவு.',
        '21 எண்களைக் கையால் கணக்கிடாமல் √[(n²−1)/12] எளிய விடை தரும்!',
        'அலகு 8 பயிற்சி 8.1 (1M, 2M, 5M).',
        '"திட்டவிலக்கம்", "முதல் n இயல் எண்கள்", "விலக்க வர்க்கச் சராசரி", "வீச்சு".',
        ['திட்டவிலக்கம்', 'முதல் n இயல் எண்கள்', 'வீச்சு'],
        'σ = √[(n² − 1) / 12]',
        'n = 21.',
        '√[(441 − 1)/12] = √(440/12) = √36.67',
        'σ ≈ 6.06.',
        'திட்டவிலக்கம் எப்போதும் மிகை எண்ணாகவும் வீச்சை விடக் குறைவாகவும் இருக்கும்.',
        'விலக்க வர்க்கச் சராசரி (Variance) 64 எனில் திட்டவிலக்கம் σ எவ்வளவு?',
        ['32', '8', '4096'],
        1,
        'திட்டவிலக்கம் σ = √64 = 8!'
      ),
      c(
        'மாணவர் A (சராசரி 60, σ=8) vs B (சராசரி 70, σ=4) — யார் அதிக நிலைத்தன்மை?',
        'மாறுபாட்டுக் கெழு (C.V.) இரு குழுக்களின் சீரான தன்மையைச் சதவீதத்தில் ஒப்பிடுகிறது.',
        'சராசரி மட்டும் போதாது; ஏற்ற இறக்கம் இல்லாதவர் யார் என C.V. காட்டும்.',
        'அலகு 8 பயிற்சி 8.1 (5M).',
        '"அதிக நிலைத்தன்மை", "சீரான", "மாறுபாட்டுக் கெழு".',
        ['நிலைத்தன்மை', 'சீரான', 'C.V.'],
        'C.V. = (σ / x̄) × 100%  (குறைந்த C.V. = அதிக நிலைத்தன்மை)',
        'A: 8/60×100 = 13.33%  |  B: 4/70×100 = 5.71%.',
        '5.71% < 13.33% ஒப்பீடு.',
        'மாணவர் B அதிக நிலைத்தன்மை கொண்டவர்.',
        'எப்போதும் குறைந்த % பெற்றவரே அதிக நிலைத்தன்மை!',
        'அணி X-ன் C.V. = 18%, அணி Y-ன் C.V. = 12% எனில் யார் அதிக நிலைத்தன்மை?',
        ['அணி X (18%)', 'அணி Y (12%)', 'சமம்'],
        1,
        'குறைந்த C.V. (12% < 18%) = அணி Y!'
      ),
      c(
        'இரு பகடை உருட்டலில் முதல் பகடை இரட்டை எண் அல்லது கூடுதல் 8 கிடைக்க நிகழ்தகவு காண்க.',
        'நிகழ்தகவு என்பது ஒரு நிகழ்ச்சி நடக்க உள்ள வாய்ப்பின் அளவு (0 முதல் 1 வரை).',
        '"அல்லது" வரும்போது பொதுவான வாய்ப்புகள் இருமுறை எண்ணப்படாமல் கழிக்க உதவுகிறது.',
        'அலகு 8 பயிற்சி 8.3 & 8.4 (1M, 2M, 5M).',
        '"நிகழ்தகவு", "பகடை", "சீட்டு", "அல்லது".',
        ['நிகழ்தகவு', 'பகடை', 'அல்லது'],
        'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
        'n(S)=36, n(A)=18, n(B)=5, பொது n(A∩B)=3.',
        '18/36 + 5/36 − 3/36 = 20/36',
        '4-ஆல் சுருக்க = 5/9.',
        '0 ≤ 5/9 ≤ 1 மற்றும் எளிய பின்னம் 5/9!',
        'இரு பகடைகளை உருட்டும்போது மொத்த வாய்ப்புகள் n(S) எத்தனை?',
        ['6', '12', '36'],
        2,
        '6 × 6 = 36 வாய்ப்புகள்!'
      )
    ]
  };

  function attachCoachToUnits(unitMap, coachMap) {
    for (let u = 1; u <= 8; u++) {
      const unitObj = unitMap[u];
      const coaches = coachMap[u];
      if (!unitObj || !Array.isArray(unitObj.formulas) || !Array.isArray(coaches)) continue;
      unitObj.formulas.forEach((f, idx) => {
        if (coaches[idx]) {
          f.coach10 = coaches[idx];
        }
      });
    }
  }

  const em = {
    1: typeof MATHS_EM_UNIT_1_DATA !== 'undefined' ? MATHS_EM_UNIT_1_DATA : null,
    2: typeof MATHS_EM_UNIT_2_DATA !== 'undefined' ? MATHS_EM_UNIT_2_DATA : null,
    3: typeof MATHS_EM_UNIT_3_DATA !== 'undefined' ? MATHS_EM_UNIT_3_DATA : null,
    4: typeof MATHS_EM_UNIT_4_DATA !== 'undefined' ? MATHS_EM_UNIT_4_DATA : null,
    5: typeof MATHS_EM_UNIT_5_DATA !== 'undefined' ? MATHS_EM_UNIT_5_DATA : null,
    6: typeof MATHS_EM_UNIT_6_DATA !== 'undefined' ? MATHS_EM_UNIT_6_DATA : null,
    7: typeof MATHS_EM_UNIT_7_DATA !== 'undefined' ? MATHS_EM_UNIT_7_DATA : null,
    8: typeof MATHS_EM_UNIT_8_DATA !== 'undefined' ? MATHS_EM_UNIT_8_DATA : null
  };
  const tm = {
    1: typeof MATHS_TM_UNIT_1_DATA !== 'undefined' ? MATHS_TM_UNIT_1_DATA : null,
    2: typeof MATHS_TM_UNIT_2_DATA !== 'undefined' ? MATHS_TM_UNIT_2_DATA : null,
    3: typeof MATHS_TM_UNIT_3_DATA !== 'undefined' ? MATHS_TM_UNIT_3_DATA : null,
    4: typeof MATHS_TM_UNIT_4_DATA !== 'undefined' ? MATHS_TM_UNIT_4_DATA : null,
    5: typeof MATHS_TM_UNIT_5_DATA !== 'undefined' ? MATHS_TM_UNIT_5_DATA : null,
    6: typeof MATHS_TM_UNIT_6_DATA !== 'undefined' ? MATHS_TM_UNIT_6_DATA : null,
    7: typeof MATHS_TM_UNIT_7_DATA !== 'undefined' ? MATHS_TM_UNIT_7_DATA : null,
    8: typeof MATHS_TM_UNIT_8_DATA !== 'undefined' ? MATHS_TM_UNIT_8_DATA : null
  };

  attachCoachToUnits(em, COACH_EM);
  attachCoachToUnits(tm, COACH_TM);
})();
