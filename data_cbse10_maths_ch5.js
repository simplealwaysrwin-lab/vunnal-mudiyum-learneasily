/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 5: Arithmetic Progressions
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 5,
    id: "m10_ch5",
    unit: "Unit II: Algebra",
    unitMarks: 20,
    title: "Arithmetic Progressions",
    summary: "Complete 45-question mastery bank: AP checks, common difference, nth term from start & end, finding missing terms, sum of n terms (Sₙ), aₙ = Sₙ - Sₙ₋₁, divisible-number counting, word problems (salary, savings, seating, logs, potato race), and HOTS proofs.",
    deletedNote: "Full chapter retained in CBSE 2026–27 (high-scoring chapter in Unit II: Algebra!).",
    formulas: [
      { title: "General Form of AP", expr: "a, a + d, a + 2d, a + 3d, ... (common diff d = aₙ - aₙ₋₁)" },
      { title: "nth Term (from Start)", expr: "aₙ = a + (n - 1)d" },
      { title: "nth Term (from End)", expr: "l - (n - 1)d" },
      { title: "Sum of First n Terms", expr: "Sₙ = (n/2)[2a + (n - 1)d] = (n/2)(a + l)" },
      { title: "Term from Sum", expr: "aₙ = Sₙ - Sₙ₋₁ (for n ≥ 2), and a₁ = S₁" },
      { title: "Choosing Terms", expr: "3 terms: a - d, a, a + d • 4 terms: a - 3d, a - d, a + d, a + 3d" }
    ],
    revisionTable: [
      { topic: "AP check", rule: "a₂ - a₁ = a₃ - a₂ = a₄ - a₃ (constant d, may be +, -, or 0)" },
      { topic: "nth term", rule: "aₙ = a + (n - 1)d (always n - 1, NOT n!)" },
      { topic: "Valid n", rule: "n must ALWAYS be a positive integer (natural number)" },
      { topic: "Sum Sₙ", rule: "Use (n/2)(a + l) when last term l is known; else (n/2)[2a + (n - 1)d]" },
      { topic: "Sum of 1st n naturals", rule: "1 + 2 + ... + n = n(n + 1)/2" },
      { topic: "From Sₙ to d", rule: "If Sₙ = pn² + qn, then common difference d = 2p!" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Word Problems / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c5_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Write the first term a and common difference d of the AP: 3, 1, -1, -3, ...",
        ans: "<div class='step-line'>First term <b>a = 3</b>.<br>d = a₂ - a₁ = 1 - 3 = <b>-2</b>.</div><span class='ans-box'>a = 3, d = -2</span>",
        teacherNote: "Always do <b>second minus first</b> (a₂ - a₁), never first minus second! Decreasing APs have negative d.",
        practice: { q: "Find a and d for -5, -1, 3, 7, ...", ans: "<b>a = -5</b>, d = -1 - (-5) = <b>4</b>." },
        steps: [{ badge: "a and d", html: "a = 3; d = 1 - 3 = <b>-2</b>" }]
      },
      {
        id: "c5_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Write the formula for the nth term of an AP with first term a and common difference d.",
        ans: "<div class='step-line'><b>aₙ = a + (n - 1)d</b></div><span class='ans-box'>aₙ = a + (n - 1)d</span>",
        teacherNote: "Notice the 10th term is a + 9d, the 25th term is a + 24d — always one less than the term number!",
        practice: { q: "Write the 17th term and 30th term in terms of a and d.", ans: "a₁₇ = <b>a + 16d</b>, a₃₀ = <b>a + 29d</b>." },
        steps: [{ badge: "Formula", html: "aₙ = a + (n - 1)d" }]
      },
      {
        id: "c5_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. Is the sequence √2, √8, √18, √32, ... an AP? If yes, find d.",
        ans: "<div class='step-line'>Simplify each term: √2, 2√2, 3√2, 4√2, ...<br>Differences: 2√2 - √2 = √2, 3√2 - 2√2 = √2 (constant!).</div><span class='ans-box'>Yes, AP with d = √2</span>",
        teacherNote: "Never subtract inside square roots! Always simplify radicals first: √8 = 2√2, √18 = 3√2, √32 = 4√2.",
        practice: { q: "Check if √3, √12, √27, √48, ... is an AP.", ans: "√3, 2√3, 3√3, 4√3 ⇒ <b>Yes, d = √3</b>." },
        steps: [{ badge: "Simplify", html: "√2, 2√2, 3√2, 4√2 ⇒ <b>d = √2</b>" }]
      },
      {
        id: "c5_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Find the 10th term of the AP: 2, 7, 12, ...",
        ans: "<div class='step-line'>a = 2, d = 7 - 2 = 5, n = 10.<br>a₁₀ = 2 + (10 - 1)(5) = 2 + 45 = <b>47</b>.</div><span class='ans-box'>a₁₀ = 47</span>",
        teacherNote: "Quick check: multiply 9 × 5 = 45, then add first term 2 → 47.",
        practice: { q: "Find the 12th term of 4, 10, 16, ...", ans: "4 + 11(6) = <b>70</b>." },
        steps: [{ badge: "Plug in", html: "2 + 9(5) = <b>47</b>" }]
      },
      {
        id: "c5_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. If 2x, x + 10, and 3x + 2 are three consecutive terms of an AP, find x.",
        ans: "<div class='step-line'>Middle term rule: 2(middle) = first + third.<br>2(x + 10) = 2x + (3x + 2) ⇒ 2x + 20 = 5x + 2 ⇒ 18 = 3x ⇒ <b>x = 6</b>.</div><span class='ans-box'>x = 6</span>",
        teacherNote: "For any 3 consecutive AP terms A, B, C, remember <b>2B = A + C</b>! Check: 12, 16, 20 (d = 4 ✓).",
        practice: { q: "Find k if k + 2, 4k - 6, and 3k - 2 are in AP.", ans: "2(4k - 6) = 4k ⇒ 4k = 12 ⇒ <b>k = 3</b>." },
        steps: [{ badge: "2B = A + C", html: "2x + 20 = 5x + 2 ⇒ <b>x = 6</b>" }]
      },
      {
        id: "c5_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. Find the common difference d if a₁₈ - a₁₄ = 32.",
        ans: "<div class='step-line'>(a + 17d) - (a + 13d) = 32 ⇒ 4d = 32 ⇒ <b>d = 8</b>.</div><span class='ans-box'>d = 8</span>",
        teacherNote: "Shortcut: aₚ - a_q = (p - q)d! Here (18 - 14)d = 4d = 32 ⇒ d = 8 instantly.",
        practice: { q: "If a₂₅ - a₁₅ = 50, find d.", ans: "10d = 50 ⇒ <b>d = 5</b>." },
        steps: [{ badge: "Shortcut", html: "(18 - 14)d = 32 ⇒ <b>d = 8</b>" }]
      },
      {
        id: "c5_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. If the nth term of an AP is aₙ = 3n + 5, find its common difference.",
        ans: "<div class='step-line'>a₁ = 3(1) + 5 = 8; a₂ = 3(2) + 5 = 11.<br>d = a₂ - a₁ = 11 - 8 = <b>3</b>.</div><span class='ans-box'>d = 3</span>",
        teacherNote: "Whenever aₙ = pn + q (linear in n), the common difference is simply the <b>coefficient of n</b> (here 3)!",
        practice: { q: "Find d if aₙ = 7 - 4n.", ans: "Coefficient of n ⇒ <b>d = -4</b>." },
        steps: [{ badge: "a₂ - a₁", html: "11 - 8 = <b>3</b>" }]
      },
      {
        id: "c5_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the missing term in the AP: 2, □, 26.",
        ans: "<div class='step-line'>Missing middle term = (2 + 26) / 2 = 28 / 2 = <b>14</b>.</div><span class='ans-box'>14</span>",
        teacherNote: "The arithmetic mean of two numbers is their exact midpoint! Check: 2, 14, 26 (d = 12 ✓).",
        practice: { q: "Find the missing term in 5, □, 9½.", ans: "(5 + 9.5) / 2 = <b>7.25 (or 7¼)</b>." },
        steps: [{ badge: "Midpoint", html: "(2 + 26)/2 = <b>14</b>" }]
      },
      {
        id: "c5_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. Find the sum of the first 20 natural numbers.",
        ans: "<div class='step-line'>Sₙ = n(n + 1)/2 = 20 × 21 / 2 = 10 × 21 = <b>210</b>.</div><span class='ans-box'>210</span>",
        teacherNote: "Memorise n(n + 1)/2 — it saves huge time in MCQs and 1-mark questions!",
        practice: { q: "Find the sum of the first 100 natural numbers.", ans: "100 × 101 / 2 = <b>5050</b>." },
        steps: [{ badge: "n(n+1)/2", html: "20 × 21 / 2 = <b>210</b>" }]
      },
      {
        id: "c5_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. Find the 4th term of an AP whose first term is -2 and common difference is 0.",
        ans: "<div class='step-line'>d = 0 means every term stays the same: -2, -2, -2, -2, ...<br>a₄ = -2 + 3(0) = <b>-2</b>.</div><span class='ans-box'>a₄ = -2</span>",
        teacherNote: "A constant sequence IS a valid AP with common difference d = 0!",
        practice: { q: "Find the sum of the first 10 terms of 7, 7, 7, ...", ans: "10 × 7 = <b>70</b>." },
        steps: [{ badge: "d = 0", html: "-2 + 0 = <b>-2</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c5_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Which term of the AP: 3, 8, 13, 18, ... is 78?",
        ans: "<div class='step-line'>a = 3, d = 5, aₙ = 78.</div><div class='step-line'>3 + (n - 1)(5) = 78 ⇒ 5(n - 1) = 75 ⇒ n - 1 = 15 ⇒ <b>n = 16</b>.</div><span class='ans-box'>16th term</span>",
        teacherNote: "Don't stop at n - 1 = 15! Always add 1 to get n = 16.",
        practice: { q: "Which term of 21, 18, 15, ... is -81?", ans: "21 + (n - 1)(-3) = -81 ⇒ -3(n - 1) = -102 ⇒ <b>35th term</b>." },
        steps: [{ badge: "Set aₙ = 78", html: "5(n - 1) = 75" }, { badge: "Solve n", html: "<b>n = 16</b>" }]
      },
      {
        id: "c5_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Find the number of terms in the finite AP: 7, 13, 19, ..., 205.",
        ans: "<div class='step-line'>a = 7, d = 6, l = aₙ = 205.</div><div class='step-line'>7 + (n - 1)(6) = 205 ⇒ 6(n - 1) = 198 ⇒ n - 1 = 33 ⇒ <b>n = 34</b>.</div><span class='ans-box'>34 terms</span>",
        teacherNote: "Quick check: 7 + 33(6) = 7 + 198 = 205 ✓!",
        practice: { q: "How many terms are in 18, 15½, 13, ..., -47?", ans: "-2.5(n - 1) = -65 ⇒ n - 1 = 26 ⇒ <b>27 terms</b>." },
        steps: [{ badge: "Last Term", html: "6(n - 1) = 198" }, { badge: "Find n", html: "<b>n = 34</b>" }]
      },
      {
        id: "c5_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Check whether -150 is a term of the AP: 11, 8, 5, 2, ...",
        ans: "<div class='step-line'>a = 11, d = -3. Assume aₙ = -150:<br>11 + (n - 1)(-3) = -150 ⇒ -3(n - 1) = -161 ⇒ n - 1 = 161/3.</div><div class='step-line'>n = 164/3 = 54⅔, which is <b>NOT a positive integer</b>.</div><span class='ans-box'>No, -150 is not a term of this AP</span>",
        teacherNote: "A term position n can ONLY be 1, 2, 3, ... A fractional or negative n immediately proves the number is NOT in the AP!",
        practice: { q: "Check whether 301 is a term of 5, 11, 17, 23, ...", ans: "6(n - 1) = 296 ⇒ n = 151/3 (not integer) ⇒ <b>No</b>." },
        steps: [{ badge: "Solve n", html: "n = 164/3 (fraction)" }, { badge: "Conclude", html: "<b>Not a term</b>" }]
      },
      {
        id: "c5_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Find the 20th term from the last term of the AP: 3, 8, 13, ..., 253.",
        ans: "<div class='step-line'>Last term l = 253, common difference d = 5.</div><div class='step-line'>20th term from end = l - (n - 1)d = 253 - 19(5) = 253 - 95 = <b>158</b>.</div><span class='ans-box'>158</span>",
        teacherNote: "Easier method: reverse the AP to 253, 248, 243, ..., 3 (d = -5) and find its 20th term → 253 + 19(-5) = 158!",
        practice: { q: "Find the 11th term from the end of 10, 7, 4, ..., -62.", ans: "-62 - 10(-3) = -62 + 30 = <b>-32</b>." },
        steps: [{ badge: "Formula", html: "l - (n - 1)d = 253 - 19(5)" }, { badge: "Value", html: "<b>158</b>" }]
      },
      {
        id: "c5_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Find the missing terms in the AP: □, 13, □, 3.",
        ans: "<div class='step-line'>a₂ = a + d = 13 and a₄ = a + 3d = 3.</div><div class='step-line'>Subtract: 2d = -10 ⇒ <b>d = -5</b>. Then a = 13 - (-5) = <b>18</b>, and a₃ = 13 + (-5) = <b>8</b>.</div><span class='ans-box'>18 and 8</span>",
        teacherNote: "Check the full AP: 18, 13, 8, 3 (decreases by 5 each step ✓!).",
        practice: { q: "Find the missing terms in 5, □, □, 9½.", ans: "3d = 4.5 ⇒ d = 1.5 ⇒ <b>6½ and 8</b>." },
        steps: [{ badge: "Find d", html: "2d = 3 - 13 = -10 ⇒ d = -5" }, { badge: "Fill boxes", html: "<b>18, 8</b>" }]
      },
      {
        id: "c5_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Find the sum of the first 10 terms of the AP: 2, 7, 12, ...",
        ans: "<div class='step-line'>a = 2, d = 5, n = 10.</div><div class='step-line'>S₁₀ = (10/2)[2(2) + (10 - 1)(5)] = 5[4 + 45] = 5 × 49 = <b>245</b>.</div><span class='ans-box'>S₁₀ = 245</span>",
        teacherNote: "Always simplify inside the square bracket first (4 + 45 = 49) before multiplying by n/2.",
        practice: { q: "Find the sum of the first 12 terms of -37, -33, -29, ...", ans: "6[-74 + 44] = 6(-30) = <b>-180</b>." },
        steps: [{ badge: "Formula", html: "5[4 + 45]" }, { badge: "Result", html: "<b>245</b>" }]
      },
      {
        id: "c5_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. Find the sum: 34 + 32 + 30 + ... + 10.",
        ans: "<div class='step-line'>a = 34, d = -2, l = 10.<br>Find n: 34 + (n - 1)(-2) = 10 ⇒ -2(n - 1) = -24 ⇒ n - 1 = 12 ⇒ <b>n = 13</b>.</div><div class='step-line'>S₁₃ = (13/2)(34 + 10) = (13/2)(44) = 13 × 22 = <b>286</b>.</div><span class='ans-box'>286</span>",
        teacherNote: "Classic 2-step board problem: find <b>n</b> first using aₙ = l, then plug into (n/2)(a + l)!",
        practice: { q: "Find the sum: -5 + (-8) + (-11) + ... + (-230).", ans: "n = 76; S = 38(-235) = <b>-8930</b>." },
        steps: [{ badge: "Find n", html: "n = 13" }, { badge: "Sum", html: "(13/2)(44) = <b>286</b>" }]
      },
      {
        id: "c5_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. How many two-digit numbers are divisible by 3?",
        ans: "<div class='step-line'>AP of 2-digit multiples of 3: 12, 15, 18, ..., 99 (a = 12, d = 3, l = 99).</div><div class='step-line'>12 + (n - 1)(3) = 99 ⇒ 3(n - 1) = 87 ⇒ n - 1 = 29 ⇒ <b>n = 30</b>.</div><span class='ans-box'>30 numbers</span>",
        teacherNote: "Two-digit numbers run from 10 to 99. First multiple of 3 ≥ 10 is <b>12</b>; last ≤ 99 is <b>99</b>.",
        practice: { q: "How many three-digit numbers are divisible by 7?", ans: "105, 112, ..., 994 ⇒ 7(n-1) = 889 ⇒ <b>128 numbers</b>." },
        steps: [{ badge: "Form AP", html: "12, 15, ..., 99" }, { badge: "Find n", html: "<b>n = 30</b>" }]
      },
      {
        id: "c5_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. Find the sum of the first 15 multiples of 8.",
        ans: "<div class='step-line'>AP: 8, 16, 24, ..., 120 (a = 8, d = 8, l = 15 × 8 = 120, n = 15).</div><div class='step-line'>S₁₅ = (15/2)(8 + 120) = (15/2)(128) = 15 × 64 = <b>960</b>.</div><span class='ans-box'>960</span>",
        teacherNote: "Shortcut: 8(1 + 2 + ... + 15) = 8 × (15 × 16 / 2) = 8 × 120 = 960!",
        practice: { q: "Find the sum of the first 40 positive integers divisible by 6.", ans: "6 × (40 × 41 / 2) = <b>4920</b>." },
        steps: [{ badge: "AP", html: "8, 16, ..., 120" }, { badge: "Sum", html: "15 × 64 = <b>960</b>" }]
      },
      {
        id: "c5_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. Find the 31st term of an AP whose 11th term is 38 and 16th term is 73.",
        ans: "<div class='step-line'>a + 10d = 38 and a + 15d = 73.<br>Subtract: 5d = 35 ⇒ <b>d = 7</b>. Substitute: a + 70 = 38 ⇒ <b>a = -32</b>.</div><div class='step-line'>a₃₁ = -32 + 30(7) = -32 + 210 = <b>178</b>.</div><span class='ans-box'>a₃₁ = 178</span>",
        teacherNote: "Don't panic when first term a is negative (-32)! Just substitute carefully: 210 - 32 = 178.",
        practice: { q: "If a₃ = 4 and a₉ = -8, which term is zero?", ans: "6d = -12 ⇒ d = -2, a = 8 ⇒ 8 - 2(n-1) = 0 ⇒ <b>5th term</b>." },
        steps: [{ badge: "Find a, d", html: "d = 7, a = -32" }, { badge: "a₃₁", html: "-32 + 210 = <b>178</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c5_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Determine the AP whose 3rd term is 16 and the 7th term exceeds the 5th term by 12.",
        ans: "<div class='step-line'>a₇ - a₅ = 12 ⇒ (a + 6d) - (a + 4d) = 12 ⇒ 2d = 12 ⇒ <b>d = 6</b>.</div><div class='step-line'>a₃ = 16 ⇒ a + 2(6) = 16 ⇒ <b>a = 4</b>.</div><div class='step-line'>AP: 4, 4 + 6, 4 + 12, ... = <b>4, 10, 16, 22, ...</b></div><span class='ans-box'>4, 10, 16, 22, ...</span>",
        teacherNote: "Always write at least 3–4 terms with dots (...) when asked to 'determine the AP'.",
        practice: { q: "Determine the AP whose 3rd term is 5 and 7th term is 9.", ans: "4d = 4 ⇒ d = 1, a = 3 ⇒ <b>3, 4, 5, 6, ...</b>." },
        steps: [{ badge: "a₇ - a₅ = 12", html: "2d = 12 ⇒ d = 6" }, { badge: "Find a", html: "a = 4 ⇒ <b>4, 10, 16, ...</b>" }]
      },
      {
        id: "c5_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. For what value of n are the nth terms of the two APs 63, 65, 67, ... and 3, 10, 17, ... equal?",
        ans: "<div class='step-line'>AP 1: aₙ = 63 + (n - 1)(2) = 2n + 61.<br>AP 2: bₙ = 3 + (n - 1)(7) = 7n - 4.</div><div class='step-line'>Equate them: 2n + 61 = 7n - 4 ⇒ 65 = 5n ⇒ <b>n = 13</b>.</div><span class='ans-box'>n = 13 (both equal 87)</span>",
        teacherNote: "Verify: AP 1 gives 63 + 12(2) = 87; AP 2 gives 3 + 12(7) = 87 ✓!",
        practice: { q: "When do 15, 19, 23, ... and 51, 49, 47, ... have the same nth term?", ans: "11 + 4n = 53 - 2n ⇒ 6n = 42 ⇒ <b>n = 7</b> (value 39)." },
        steps: [{ badge: "Both nth terms", html: "2n + 61 = 7n - 4" }, { badge: "Solve", html: "5n = 65 ⇒ <b>n = 13</b>" }]
      },
      {
        id: "c5_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. If the sum of the first n terms of an AP is Sₙ = 4n - n², find the 1st term, 2nd term, 10th term, and the nth term.",
        ans: "<div class='step-line'><b>a₁ = S₁</b> = 4(1) - 1² = <b>3</b>.<br>S₂ = 4(2) - 2² = 8 - 4 = 4 ⇒ <b>a₂ = S₂ - S₁</b> = 4 - 3 = <b>1</b>.</div><div class='step-line'>Common diff d = 1 - 3 = -2.<br><b>aₙ</b> = a + (n - 1)d = 3 + (n - 1)(-2) = <b>5 - 2n</b>.<br><b>a₁₀</b> = 5 - 2(10) = <b>-15</b>.</div><span class='ans-box'>a₁ = 3, a₂ = 1, a₁₀ = -15, aₙ = 5 - 2n</span>",
        teacherNote: "TOP NCERT EXAM QUESTION! Remember: S₂ is the <b>SUM</b> of the first two terms (a₁ + a₂), NOT the 2nd term itself!",
        practice: { q: "If Sₙ = 3n² + 5n, find the nth term aₙ.", ans: "a₁ = 8, S₂ = 22 ⇒ a₂ = 14, d = 6 ⇒ <b>aₙ = 6n + 2</b>." },
        steps: [{ badge: "S₁ and S₂", html: "a₁ = 3, S₂ = 4 ⇒ a₂ = 1" }, { badge: "aₙ and a₁₀", html: "<b>5 - 2n</b>; a₁₀ = <b>-15</b>" }]
      },
      {
        id: "c5_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. How many terms of the AP: 9, 17, 25, ... must be taken to give a sum of 636?",
        ans: "<div class='step-line'>a = 9, d = 8, Sₙ = 636.<br>(n/2)[18 + (n - 1)(8)] = 636 ⇒ n(4n + 5) = 636 ⇒ 4n² + 5n - 636 = 0.</div><div class='step-line'>Split middle term: 4n² + 53n - 48n - 636 = 0 ⇒ (4n + 53)(n - 12) = 0.<br>Reject n = -53/4 ⇒ <b>n = 12</b>.</div><span class='ans-box'>12 terms</span>",
        teacherNote: "Simplify (18 + 8n - 8)/2 = 4n + 5 FIRST to keep the quadratic coefficients small! Check: 12(48 + 5) = 12 × 53 = 636 ✓.",
        practice: { q: "How many terms of 24, 21, 18, ... must be taken so their sum is 78?", ans: "n² - 17n + 52 = 0 ⇒ (n - 4)(n - 13) = 0 ⇒ <b>4 or 13 terms</b>!" },
        steps: [{ badge: "Form Quadratic", html: "4n² + 5n - 636 = 0" }, { badge: "Factor", html: "(4n+53)(n-12)=0 ⇒ <b>n = 12</b>" }]
      },
      {
        id: "c5_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Find the sum of all odd numbers between 0 and 50.",
        ans: "<div class='step-line'>Odd numbers between 0 and 50: 1, 3, 5, ..., 49 (a = 1, d = 2, l = 49).</div><div class='step-line'>Find n: 1 + (n - 1)(2) = 49 ⇒ 2(n - 1) = 48 ⇒ <b>n = 25</b>.</div><div class='step-line'>S₂₅ = (25/2)(1 + 49) = (25/2)(50) = 25 × 25 = <b>625</b>.</div><span class='ans-box'>625</span>",
        teacherNote: "Fun pattern: sum of the first n odd numbers is ALWAYS <b>n²</b>! Here 25² = 625 ✓!",
        practice: { q: "Find the sum of all odd numbers between 100 and 200.", ans: "101, 103, ..., 199 (n = 50) ⇒ 25(300) = <b>7500</b>." },
        steps: [{ badge: "Find n", html: "n = 25" }, { badge: "Sum", html: "25² = <b>625</b>" }]
      },
      {
        id: "c5_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. If the sum of the first 7 terms of an AP is 49 and that of 17 terms is 289, find the sum of the first n terms.",
        ans: "<div class='step-line'>S₇ = (7/2)(2a + 6d) = 49 ⇒ 7(a + 3d) = 49 ⇒ <b>a + 3d = 7</b>.<br>S₁₇ = (17/2)(2a + 16d) = 289 ⇒ 17(a + 8d) = 289 ⇒ <b>a + 8d = 17</b>.</div><div class='step-line'>Subtract: 5d = 10 ⇒ <b>d = 2</b>; then a = 7 - 6 = <b>1</b>.<br>Sₙ = (n/2)[2(1) + (n - 1)(2)] = (n/2)(2n) = <b>n²</b>.</div><span class='ans-box'>Sₙ = n²</span>",
        teacherNote: "Look at the numbers 7→49 and 17→289 (both squares!) — a great hint that Sₙ should simplify cleanly to n²!",
        practice: { q: "Check S₁₀ from Sₙ = n² using a = 1, d = 2.", ans: "10² = 100; 5[2 + 18] = 100 ✓." },
        steps: [{ badge: "Two Equations", html: "a+3d=7, a+8d=17" }, { badge: "Find a, d & Sₙ", html: "a=1, d=2 ⇒ <b>Sₙ = n²</b>" }]
      },
      {
        id: "c5_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. The sum of three numbers in AP is 24 and their product is 440. Find the numbers.",
        ans: "<div class='step-line'>Choose the 3 terms as <b>a - d, a, a + d</b>.</div><div class='step-line'>Sum: 3a = 24 ⇒ <b>a = 8</b>.<br>Product: (8 - d)(8)(8 + d) = 440 ⇒ 64 - d² = 55 ⇒ d² = 9 ⇒ <b>d = ±3</b>.</div><div class='step-line'>If d = 3: <b>5, 8, 11</b>. If d = -3: <b>11, 8, 5</b>.</div><span class='ans-box'>5, 8, 11 (or 11, 8, 5)</span>",
        teacherNote: "Picking (a - d, a, a + d) makes d vanish immediately when summing — massive shortcut!",
        practice: { q: "Sum of 3 AP terms is 15 and sum of their squares is 83. Find the terms.", ans: "a = 5; 25 + (25+d²) + (25+d²) = 83 ⇒ d = ±2 ⇒ <b>3, 5, 7</b>." },
        steps: [{ badge: "Symmetric Form", html: "a - d, a, a + d ⇒ a = 8" }, { badge: "Product", html: "64 - d² = 55 ⇒ d = ±3" }]
      },
      {
        id: "c5_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. Find the sum of all multiples of 4 lying between 10 and 250.",
        ans: "<div class='step-line'>AP: 12, 16, 20, ..., 248 (a = 12, d = 4, l = 248).</div><div class='step-line'>Find n: 12 + (n - 1)(4) = 248 ⇒ 4(n - 1) = 236 ⇒ n - 1 = 59 ⇒ <b>n = 60</b>.</div><div class='step-line'>S₆₀ = (60/2)(12 + 248) = 30 × 260 = <b>7800</b>.</div><span class='ans-box'>7800</span>",
        teacherNote: "Double-check endpoints: 10 is NOT divisible by 4 (start at 12), and 250 ÷ 4 = 62.5 (end at 248).",
        practice: { q: "How many multiples of 4 lie between 10 and 250?", ans: "<b>60</b> multiples." },
        steps: [{ badge: "Find n", html: "12, 16, ..., 248 ⇒ n = 60" }, { badge: "Sum", html: "30 × 260 = <b>7800</b>" }]
      },
      {
        id: "c5_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. Show that a₁, a₂, ..., aₙ form an AP where aₙ = 3 + 4n. Also find the sum of the first 15 terms.",
        ans: "<div class='step-line'>aₙ₊₁ - aₙ = [3 + 4(n + 1)] - (3 + 4n) = <b>4</b> (constant, independent of n!). Hence it is an AP.</div><div class='step-line'>a₁ = 3 + 4(1) = 7, d = 4, n = 15.<br>S₁₅ = (15/2)[2(7) + 14(4)] = (15/2)(14 + 56) = (15/2)(70) = 15 × 35 = <b>525</b>.</div><span class='ans-box'>AP proved (d = 4) • S₁₅ = 525</span>",
        teacherNote: "To prove it's an AP for ALL n (not just 3 examples!), show <b>aₙ₊₁ - aₙ = constant</b>!",
        practice: { q: "Repeat for aₙ = 9 - 5n and find S₁₅.", ans: "d = -5, a₁ = 4 ⇒ S₁₅ = (15/2)(8 - 70) = <b>-465</b>." },
        steps: [{ badge: "Prove Constant d", html: "aₙ₊₁ - aₙ = 4" }, { badge: "Find S₁₅", html: "15 × 35 = <b>525</b>" }]
      },
      {
        id: "c5_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. Find the middle term(s) of the finite AP: 6, 13, 20, ..., 216.",
        ans: "<div class='step-line'>a = 6, d = 7, l = 216.<br>6 + (n - 1)(7) = 216 ⇒ 7(n - 1) = 210 ⇒ n - 1 = 30 ⇒ <b>n = 31</b> (odd).</div><div class='step-line'>Middle term position = (n + 1)/2 = (31 + 1)/2 = <b>16th term</b>.<br>a₁₆ = 6 + 15(7) = 6 + 105 = <b>111</b>.</div><span class='ans-box'>16th term = 111</span>",
        teacherNote: "Notice (first + last)/2 = (6 + 216)/2 = 222/2 = <b>111</b> — instant sanity check for any odd-length AP!",
        practice: { q: "Find the two middle terms of 7, 13, 19, ..., 241 (if n is even) or the single middle term (if n is odd).", ans: "6(n-1) = 234 ⇒ n = 40 (even) ⇒ 20th = <b>121</b>, 21st = <b>127</b>." },
        steps: [{ badge: "Find n", html: "n = 31 (odd)" }, { badge: "Middle Term", html: "a₁₆ = <b>111</b>" }]
      },

      /* ==================== PART D – 4 MARK WORD PROBLEMS & CASE STUDY (10) ==================== */
      {
        id: "c5_q31", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q31. Subba Rao started work in 1995 at an annual salary of ₹5000 and received an increment of ₹200 each year. In which year did his income reach ₹7000?",
        ans: "<div class='step-line'>AP: 5000, 5200, 5400, ..., 7000 (a = 5000, d = 200, aₙ = 7000).</div><div class='step-line'>5000 + (n - 1)(200) = 7000 ⇒ 200(n - 1) = 2000 ⇒ n - 1 = 10 ⇒ <b>n = 11</b>.</div><div class='step-line'>1st year = 1995 ⇒ 11th year = 1995 + 10 = <b>2005</b>.</div><span class='ans-box'>11th year (Year 2005)</span>",
        teacherNote: "Watch the classic calendar trap: 1st year is 1995, so the 11th year is 1995 + (11 - 1) = <b>2005</b>, NOT 2006!",
        practice: { q: "Ramkali saved ₹5 in week 1 and increased by ₹1.75 each week. In which week did savings reach ₹20.75?", ans: "1.75(n - 1) = 15.75 ⇒ n - 1 = 9 ⇒ <b>10th week</b>." },
        steps: [{ badge: "Find n", html: "200(n-1) = 2000 ⇒ n = 11" }, { badge: "Calendar Year", html: "1995 + 10 = <b>2005</b>" }]
      },
      {
        id: "c5_q32", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q32. The sum of the 4th and 8th terms of an AP is 24 and the sum of the 6th and 10th terms is 44. Find the first three terms of the AP.",
        ans: "<div class='step-line'>a₄ + a₈ = (a + 3d) + (a + 7d) = 2a + 10d = 24 ⇒ <b>a + 5d = 12</b>.<br>a₆ + a₁₀ = (a + 5d) + (a + 9d) = 2a + 14d = 44 ⇒ <b>a + 7d = 22</b>.</div><div class='step-line'>Subtract: 2d = 10 ⇒ <b>d = 5</b>. Then a = 12 - 25 = <b>-13</b>.</div><div class='step-line'>First three terms: -13, -13 + 5, -13 + 10 = <b>-13, -8, -3</b>.</div><span class='ans-box'>-13, -8, -3</span>",
        teacherNote: "Divide both equations by 2 right away to avoid arithmetic mistakes!",
        practice: { q: "Find the 10th term of this same AP.", ans: "-13 + 9(5) = <b>32</b>." },
        steps: [{ badge: "Simplify Equations", html: "a+5d=12, a+7d=22" }, { badge: "Solve", html: "d=5, a=-13 ⇒ <b>-13, -8, -3</b>" }]
      },
      {
        id: "c5_q33", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q33. A contract on construction specifies a penalty for delay: ₹200 for the 1st day, ₹250 for the 2nd day, ₹300 for the 3rd day, etc. How much penalty must the contractor pay for a 30-day delay?",
        ans: "<div class='step-line'>AP: 200, 250, 300, ... with a = 200, d = 50, n = 30.</div><div class='step-line'>S₃₀ = (30/2)[2(200) + 29(50)] = 15[400 + 1450] = 15 × 1850 = <b>₹27,750</b>.</div><span class='ans-box'>₹27,750</span>",
        teacherNote: "Break 15 × 1850 mentally: 10 × 1850 = 18500, plus half (9250) = 27,750!",
        practice: { q: "What would the total penalty be for a 10-day delay?", ans: "5[400 + 450] = 5 × 850 = <b>₹4,250</b>." },
        steps: [{ badge: "Set up S₃₀", html: "15[400 + 1450]" }, { badge: "Multiply", html: "<b>₹27,750</b>" }]
      },
      {
        id: "c5_q34", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q34. A sum of ₹700 is to be used to give seven cash prizes to students. If each prize is ₹20 less than its preceding prize, find the value of each prize.",
        ans: "<div class='step-line'>n = 7, S₇ = 700, d = -20.</div><div class='step-line'>(7/2)[2a + 6(-20)] = 700 ⇒ 7(a - 60) = 700 ⇒ a - 60 = 100 ⇒ <b>a = ₹160</b>.</div><div class='step-line'>Seven prizes: <b>₹160, ₹140, ₹120, ₹100, ₹80, ₹60, ₹40</b>.</div><span class='ans-box'>₹160, ₹140, ₹120, ₹100, ₹80, ₹60, ₹40</span>",
        teacherNote: "Because n = 7 is odd, the middle (4th) prize equals the exact average: 700 ÷ 7 = <b>₹100</b>! Count ±20 outward to check ✓.",
        practice: { q: "If ₹1000 is split into 5 prizes decreasing by ₹30 each, find the prizes.", ans: "Middle = 200 ⇒ <b>₹260, ₹230, ₹200, ₹170, ₹140</b>." },
        steps: [{ badge: "Use S₇ = 700", html: "a - 60 = 100 ⇒ a = 160" }, { badge: "List all 7", html: "160 down to 40" }]
      },
      {
        id: "c5_q35", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q35. 200 logs are stacked as follows: 20 logs in the bottom row, 19 in the next, 18 in the next, and so on. In how many rows are the 200 logs placed, and how many logs are in the top row?",
        ans: "<div class='step-line'>a = 20, d = -1, Sₙ = 200.<br>(n/2)[40 + (n - 1)(-1)] = 200 ⇒ n(41 - n) = 400 ⇒ n² - 41n + 400 = 0.</div><div class='step-line'>(n - 16)(n - 25) = 0 ⇒ n = 16 or n = 25.<br>Check top row: if n = 25, a₂₅ = 20 - 24 = <b>-4</b> (impossible!).<br>If n = 16, a₁₆ = 20 - 15 = <b>5 logs</b>.</div><span class='ans-box'>16 rows • 5 logs in top row</span>",
        teacherNote: "MOST IMPORTANT CHECK in AP word problems: always test BOTH roots of the quadratic! Negative logs (-4) cannot exist, so reject n = 25!",
        practice: { q: "Verify that 20 + 19 + ... + 5 equals 200.", ans: "(16/2)(20 + 5) = 8 × 25 = <b>200 ✓</b>." },
        steps: [{ badge: "Quadratic", html: "(n - 16)(n - 25) = 0" }, { badge: "Test Top Row", html: "Reject n=25 (-4 logs) ⇒ <b>16 rows, 5 logs</b>" }]
      },
      {
        id: "c5_q36", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q36. A spiral is made up of successive semicircles with centres alternately at A and B of radii 0.5 cm, 1.0 cm, 1.5 cm, 2.0 cm, ... Find the total length of 13 consecutive semicircles (take π = 22/7).",
        ans: "<div class='step-line'>Length of each semicircle = πr.<br>Lengths: 0.5π, 1.0π, 1.5π, ..., 6.5π (a = 0.5π, d = 0.5π, n = 13).</div><div class='step-line'>S₁₃ = (13/2)(0.5π + 6.5π) = (13/2)(7π) = (13/2) × 7 × (22/7) = 13 × 11 = <b>143 cm</b>.</div><span class='ans-box'>143 cm</span>",
        teacherNote: "Factoring out π and using (n/2)(a + l) cancels the 7 with 22/7 beautifully!",
        practice: { q: "What is the length of the 13th semicircle alone (take π = 22/7)?", ans: "6.5 × 22/7 = <b>143/7 ≈ 20.43 cm</b>." },
        steps: [{ badge: "Semicircle AP", html: "0.5π, 1.0π, ..., 6.5π" }, { badge: "Sum & Cancel 7", html: "(13/2)(7)(22/7) = <b>143 cm</b>" }]
      },
      {
        id: "c5_q37", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        videoFile: "videos/cbse_m10_ch5_q37_auditorium.mp4",
        q: "Q37. In a school auditorium, Row 1 has 20 seats, Row 2 has 24 seats, Row 3 has 28 seats, and so on for 15 rows.<br>(i) How many seats are in the 15th (last) row?<br>(ii) How many total seats are in the auditorium?",
        ans: "<div class='step-line'><b>Identify AP Pattern:</b> Seats per row form 20, 24, 28, … (+4 seats added each row) for 15 rows ⇒ <b>a = 20, d = 4, n = 15</b>.</div><div class='step-line'><b>(i) Seats in the 15th (last) row — General Term aₙ = a + (n − 1)d:</b><br>Row 1 already has 20 seats, so we jump forward only <b>15 − 1 = 14 times</b> (NOT 15!):<br>a₁₅ = 20 + (15 − 1)(4) = 20 + 14(4) = 20 + 56 = <b>76 seats</b>.</div><div class='step-line'><b>(ii) Total seats in all 15 rows — Sum Formula Sₙ:</b><br>• Short form (using l = a₁₅ = 76): S₁₅ = (15/2)(20 + 76) = (15/2)(96) = 15 × 48 = <b>720 seats</b>.<br>• Full form check: S₁₅ = (15/2)[2(20) + (15 − 1)(4)] = (15/2)(40 + 56) = (15/2)(96) = <b>720 seats</b>.<br><i>Why it works (Opposite-Pairs Check):</i> Row 1 (20) + Row 15 (76) = <b>96</b>, Row 2 (24) + Row 14 (72) = <b>96</b>, … ⇒ (15/2) pairs × 96 = <b>720</b>!</div><span class='ans-box'>(i) 15th Row: 76 seats • (ii) Total Auditorium: 720 seats</span>",
        teacherNote: "<b>Exam Solving Points:</b><br>• <b>1. Why 14 Jumps (Not 15):</b> Row 1 already starts at 20 seats, so advancing to Row 15 takes <b>15 − 1 = 14</b> additions of +4 (avoid the trap 20 + 15 × 4 = 80 ❌).<br>• <b>2. Single Row vs Total Hall:</b> One specific row ('in the 15th row') uses <b>aₙ = a + (n − 1)d</b>, while entire auditorium ('total seats') uses <b>Sₙ</b>.<br>• <b>3. Opposite-Pairs Intuition:</b> Pairing ends inward — Row 1 (20) + Row 15 (76) = 96, Row 2 (24) + Row 14 (72) = 96 — explains why multiplying (15/2) × 96 gives 720!<br>• <b>4. Calculation Shortcut:</b> Once a₁₅ = 76 is known from (i), divide even 96 by 2 first (48) before multiplying 15 × 48 = 720.",
        practice: { q: "Which row has exactly 56 seats?", ans: "20 + 4(n - 1) = 56 ⇒ 4(n - 1) = 36 ⇒ <b>10th row</b>." },
        steps: [
          {
            badge: "Spot the Row Pattern (a, d, n)",
            html: "<div class='bb-factor-box'>Seats per row: <b>Row 1: 20</b> → <b>Row 2: 24</b> → <b>Row 3: 28</b> … (up to Row 15)<br>• First term: <b>a = 20</b> &nbsp;• Common difference: <b>d = +4</b> &nbsp;• Total rows: <b>n = 15</b><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Constant Jump:</b> Every new row increases by exactly +4 seats, forming an Arithmetic Progression.</div></div></div>",
            note: "List a = 20, d = 4, and n = 15 clearly before choosing any formula.",
            speech: "First spot the seating pattern: Row 1 has 20 seats, Row 2 has 24 seats, and Row 3 has 28 seats. Because every next row adds 4 seats, this is an Arithmetic Progression with first term a equals 20, common difference d equals 4, and total rows n equals 15."
          },
          {
            badge: "Part (i): Why 14 Jumps (Not 15!)",
            html: "<div class='bb-factor-box'>Formula for 1 specific row: <b>aₙ = a + (n − 1)d</b><br>For 15th row: <b>n − 1 = 15 − 1 = 14 steps</b> of +4<div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>⚠️ Crucial Understanding:</b> Why add 4 only <b>14 times</b> instead of 15? Because <b>Row 1 already starts with 20 seats</b> — we only step forward 14 gaps from Row 1 to Row 15!</div></div></div>",
            note: "Most common board-exam error here is computing 20 + 15(4) = 80 instead of 20 + 14(4) = 76.",
            speech: "Part 1 asks for seats in the 15th row alone, so use a n equals a plus n minus 1 times d. Notice 15 minus 1 gives 14 jumps of plus 4, not 15, because Row 1 already starts with 20 seats."
          },
          {
            badge: "Part (i): Calculate Row 15 Seats (76)",
            html: "<div class='bb-factor-box'>a₁₅ = 20 + (15 − 1)(4)<br>= 20 + 14 × 4 = 20 + 56<br>= <span class='bb-ans-pill'>76 seats in 15th row</span></div>",
            note: "Always write the unit 'seats' in your final boxed part (i) answer.",
            speech: "Substitute a equals 20 and 14 times 4 equals 56. Adding 20 plus 56 gives 76 seats in the 15th and last row."
          },
          {
            badge: "Part (ii): Total Auditorium Seats S₁₅",
            html: "<div class='bb-factor-box'>Short Form (with l = a₁₅ = 76): <b>Sₙ = (n/2)(a + l)</b><br>S₁₅ = (15/2)(20 + 76) = (15/2)(96) = 15 × 48 = <span class='bb-ans-pill'>720 total seats</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Full Formula Check:</b> S₁₅ = (15/2)[2(20) + (15 − 1)(4)] = (15/2)(40 + 56) = 15 × 48 = <b>720 seats</b> ✓<br><b>Mental Tip:</b> Halve 96 ÷ 2 = <b>48</b> first, then compute 15 × 48 = 720!</div></div></div>",
            note: "Using Sₙ = (n/2)(a + l) with l = 76 from part (i) saves time and matches Sₙ = (n/2)[2a + (n-1)d].",
            speech: "Part 2 asks for total seats across all 15 rows, so use the sum formula S n equals n divided by 2 times a plus l. Plug in 15 divided by 2 times 20 plus 76, which is 15 divided by 2 times 96. Divide 96 by 2 to get 48, and 15 times 48 gives 720 total seats."
          },
          {
            badge: "Visual Proof: Opposite-Pairs Method",
            html: "<div class='bb-factor-box'><b>Why does (15/2)(20 + 76) work?</b> Pair ends inward!<br>• Row 1 (20) + Row 15 (76) = <b>96 seats</b><br>• Row 2 (24) + Row 14 (72) = <b>96 seats</b><br>• Row 3 (28) + Row 13 (68) = <b>96 seats</b><br>(15/2) symmetric pairs × 96 = <span class='bb-ans-pill'>720 seats ✓</span></div>",
            note: "Gauss's pairing trick explains WHY the AP sum formula works—great for remembering (n/2)(a + l) under exam stress!",
            speech: "Why does this sum formula work? Pair outer rows moving inward: Row 1 with 20 seats plus Row 15 with 76 seats equals 96. Row 2 with 24 plus Row 14 with 72 also equals 96. Multiplying 15 divided by 2 pairs by 96 gives 720 total seats!"
          },
          {
            badge: "Exam Trap & Self-Check",
            html: "<div class='bb-tip-box'><b>🎯 Quick Classroom Exam Check:</b><br>• <b>Single Row (15th row):</b> use <b>aₙ</b> → <b>76 seats</b><br>• <b>Entire Auditorium (Total):</b> use <b>Sₙ</b> → <b>720 seats</b><br>• <b>Avoid Trap:</b> 15 rows ⇒ <b>14 additions</b> of d = 4 (not 15!)</div>",
            note: "Always re-read both parts to confirm single-row answer (76) vs cumulative auditorium total (720).",
            speech: "Before finishing, double check the two key exam rules: use a n for a single row to get 76 seats, use S n for total seats to get 720 seats, and always use n minus 1 jumps, 14 instead of 15."
          }
        ]
      },
      {
        id: "c5_q38", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "both",
        q: "Q38. In a school, students of Class I plant 1 tree, Class II plant 2 trees, ..., up to Class XII planting 12 trees. Each class has 3 sections. How many total trees are planted?",
        ans: "<div class='step-line'>Trees per class (all 3 sections together):<br>Class I: 3, Class II: 6, Class III: 9, ..., Class XII: 36.</div><div class='step-line'>AP: 3, 6, 9, ..., 36 (a = 3, l = 36, n = 12).<br>S₁₂ = (12/2)(3 + 36) = 6 × 39 = <b>234 trees</b>.</div><span class='ans-box'>234 trees</span>",
        teacherNote: "Check by shortcut: 3 × (12 × 13 / 2) = 3 × 78 = 234 ✓!",
        practice: { q: "If each class had 4 sections instead, how many total trees?", ans: "4 × 78 = <b>312 trees</b>." },
        steps: [{ badge: "Multiply by 3", html: "3, 6, 9, ..., 36" }, { badge: "Sum", html: "6 × 39 = <b>234 trees</b>" }]
      },
      {
        id: "c5_q39", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q39. In a potato race, a bucket is at the starting point, the 1st potato is 5 m away, and each subsequent potato is 3 m further apart in a straight line (10 potatoes in total). A competitor picks up one potato at a time and runs back to the bucket. Find the total distance run.",
        ans: "<div class='step-line'>Round-trip distance for each potato:<br>1st: 2 × 5 = 10 m; 2nd: 2 × 8 = 16 m; 3rd: 2 × 11 = 22 m; ...</div><div class='step-line'>AP: 10, 16, 22, ... (a = 10, d = 6, n = 10).<br>S₁₀ = (10/2)[2(10) + 9(6)] = 5[20 + 54] = 5 × 74 = <b>370 m</b>.</div><span class='ans-box'>370 m</span>",
        teacherNote: "Don't forget the <b>return trip (×2)</b> for every potato! A common mistake gives 185 m (half the answer).",
        practice: { q: "What is the round-trip distance for the 10th potato alone?", ans: "10 + 9(6) = <b>64 m</b> (32 m out + 32 m back)." },
        steps: [{ badge: "Round Trips", html: "10, 16, 22, ... (d = 6)" }, { badge: "S₁₀", html: "5 × 74 = <b>370 m</b>" }]
      },
      {
        id: "c5_q40", part: "PART D – 4 MARK WORD PROBLEMS & CASE STUDY", marks: 4, type: "4 Marks", level: "standard",
        q: "Q40. A manufacturer of TV sets produced 600 sets in the 3rd year and 700 sets in the 7th year. Assuming production increases uniformly by a fixed number every year, find (i) production in the 1st year, (ii) production in the 10th year, and (iii) total production in the first 7 years.",
        ans: "<div class='step-line'>a + 2d = 600 and a + 6d = 700 ⇒ 4d = 100 ⇒ <b>d = 25</b>.<br><b>(i)</b> a = 600 - 2(25) = <b>550 sets</b>.</div><div class='step-line'><b>(ii)</b> a₁₀ = 550 + 9(25) = 550 + 225 = <b>775 sets</b>.</div><div class='step-line'><b>(iii)</b> S₇ = (7/2)(550 + 700) = (7/2)(1250) = 7 × 625 = <b>4375 sets</b>.</div><span class='ans-box'>(i) 550 • (ii) 775 • (iii) 4375</span>",
        teacherNote: "Three easy questions packed into one! Check (iii): a₁ = 550, a₇ = 700, so (7/2)(a₁ + a₇) gives 4375 immediately.",
        practice: { q: "In which year does annual production reach 1000 sets?", ans: "550 + 25(n - 1) = 1000 ⇒ 25(n - 1) = 450 ⇒ <b>19th year</b>." },
        steps: [{ badge: "Find a, d", html: "d = 25, a = 550" }, { badge: "a₁₀ & S₇", html: "<b>775</b> and <b>4375</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c5_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. If the ratio of the sums of the first n terms of two APs is (7n + 1) : (4n + 27), find the ratio of their 9th terms.",
        ans: "<div class='step-line'>We know: Sₙ / S'ₙ = [2a + (n - 1)d] / [2a' + (n - 1)d'] = (7n + 1) / (4n + 27).</div><div class='step-line'>For the 9th term, we need (a + 8d) / (a' + 8d') = (2a + 16d) / (2a' + 16d').<br>Set <b>n - 1 = 16 ⇒ n = 17</b>!</div><div class='step-line'>Plug n = 17: (7(17) + 1) / (4(17) + 27) = (119 + 1) / (68 + 27) = 120 / 95 = <b>24 / 19</b>.</div><span class='ans-box'>24 : 19</span>",
        teacherNote: "PURE MAGIC SHORTCUT: to get the ratio of the <b>mth terms</b> from the ratio of sums Sₙ / S'ₙ, replace <b>n by (2m - 1)</b>! Here 2(9) - 1 = 17!",
        practice: { q: "Using the same APs, find the ratio of their 11th terms.", ans: "Plug n = 2(11) - 1 = 21: 148 / 111 = <b>4 : 3</b>!" },
        steps: [{ badge: "Set n = 2m - 1", html: "n = 2(9) - 1 = 17" }, { badge: "Substitute", html: "120/95 = <b>24 : 19</b>" }]
      },
      {
        id: "c5_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. If m times the mth term of an AP is equal to n times its nth term (m ≠ n), prove that its (m + n)th term is 0.",
        ans: "<div class='step-line'>m[a + (m - 1)d] = n[a + (n - 1)d].<br>a(m - n) + d[m² - n² - (m - n)] = 0.</div><div class='step-line'>Factor (m - n): (m - n)[a + (m + n - 1)d] = 0.<br>Since m ≠ n, divide by (m - n): <b>a + (m + n - 1)d = 0 ⇒ aₘ₊ₙ = 0</b>.</div><span class='ans-box'>Hence proved: aₘ₊ₙ = 0</span>",
        teacherNote: "Famous CBSE board proof! Notice m² - n² = (m - n)(m + n) unlocks the factor (m - n) cleanly.",
        practice: { q: "If 7 times the 7th term equals 11 times the 11th term, find the 18th term.", ans: "7 + 11 = 18 ⇒ <b>a₁₈ = 0</b> immediately!" },
        steps: [{ badge: "Group Terms", html: "(m-n)[a+(m+n-1)d] = 0" }, { badge: "Divide (m-n)", html: "<b>aₘ₊ₙ = 0 ✓</b>" }]
      },
      {
        id: "c5_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        videoUrl: "https://youtu.be/06vej0Fyr5w",
        q: "Q43. The houses of a row are numbered consecutively from 1 to 49. Show that there is a value of x such that the sum of numbers of houses preceding x equals the sum of numbers of houses following x. Find x.",
        ans: "<div class='step-line'><b>Understand Setup:</b> House x itself sits in the middle and is <b>not included</b> in either sum: left side has houses <b>1 to (x − 1)</b>; right side has houses <b>(x + 1) to 49</b>.</div><div class='step-line'><b>Use Formula Sₙ = n(n + 1)/2:</b> Total of all 49 houses: S₄₉ = (49 × 50)/2 = <b>1225</b>.<br>Sum before x = Sₓ₋₁ = <b>(x − 1)x / 2</b>.<br>Sum after x = S₄₉ − Sₓ = <b>1225 − x(x + 1) / 2</b>.</div><div class='step-line'><b>Solve &amp; Cancel Linear Terms:</b><br>(x − 1)x / 2 = 1225 − x(x + 1) / 2<br>⇒ (x² − x)/2 + (x² + x)/2 = 1225 ⇒ 2x²/2 = 1225 ⇒ <b>x² = 1225</b> ⇒ <b>x = 35</b> (reject −35).</div><div class='step-line'><b>Verify:</b> Before 35: 34 × 35 / 2 = <b>595</b>; After 35: 1225 − (35 × 36)/2 = 1225 − 630 = <b>595</b> ✓!</div><span class='ans-box'>x = 35</span>",
        teacherNote: "<b>Exam Solving Points:</b><br>• <b>1. Exclude House x Itself:</b> Houses before x stop at <b>(x − 1)</b>, NOT x!<br>• <b>2. Clever Right-Sum Trick:</b> Never build a messy AP from (x + 1) to 49 — simply subtract <b>S₄₉ − Sₓ</b>!<br>• <b>3. Clean Cancellation &amp; √1225 Trick:</b> −x and +x cancel out completely leaving x² = 1225. For numbers ending in 25: 12 = 3 × 4, so √1225 = <b>35</b> immediately!<br>• <b>4. Verification:</b> 595 before house 35 equals 595 after house 35 ✓.",
        practice: { q: "Check both sums for x = 35.", ans: "1..34: 34×35/2 = <b>595</b>; 36..49: 14×85/2 = <b>595 ✓</b>." },
        steps: [
          {
            badge: "Understand the Houses Row (1 to 49)",
            html: "<div class='bb-factor-box'>Houses on street: <b>1, 2, …, (x − 1)</b> | <b>[House x]</b> | <b>(x + 1), …, 49</b><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Key Point:</b> House <b>x</b> itself is left OUT of both sums!</div><div class='bb-detail-line'>• <b>Left side (preceding):</b> houses 1 to (x − 1)</div><div class='bb-detail-line'>• <b>Right side (following):</b> houses (x + 1) to 49</div></div></div>",
            note: "Setting the boundary at (x - 1) on the left and (x + 1) on the right avoids the common off-by-one mistake.",
            speech: "Let us understand the house numbers problem. Houses are numbered 1 to 49 in order. Remember that house x itself is left out of both sums: only houses 1 to x minus 1 go on the left, and x plus 1 to 49 go on the right."
          },
          {
            badge: "Use Formula Sₙ = n(n + 1)/2 for 1 to 49",
            html: "<div class='bb-factor-box'>Key Identity: <span class='bb-ans-pill'>Sₙ = n(n + 1) / 2</span><br>Total of all 49 houses: S₄₉ = (49 × 50) / 2 = 49 × 25 = <b>1225</b><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why this formula works:</b> House numbers start at 1 with step +1, so summing 1 to n is n(n + 1) / 2 immediately!</div></div></div>",
            note: "Computing S₄₉ = 1225 once now makes writing the right-side sum super clean.",
            speech: "Since house numbers go 1, 2, 3 up to 49, use the sum of natural numbers formula S n equals n into n plus 1, divided by 2. The total sum of all 49 houses is 49 times 50, divided by 2, which equals 1225."
          },
          {
            badge: "Express Left Sum & Right Sum Using Subtraction",
            html: "<div class='bb-factor-box'>• Left sum (1 to x − 1): <b>Sₓ₋₁ = (x − 1)x / 2</b><br>• Sum up to x (1 to x): <b>Sₓ = x(x + 1) / 2</b><br>• Right sum (x + 1 to 49): <b>S₄₉ − Sₓ = 1225 − x(x + 1) / 2</b><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why S₄₉ − Sₓ?</b> Subtracting houses 1..x from all 49 leaves houses (x + 1)..49 cleanly without finding number of remaining terms!</div></div></div>",
            note: "Always subtract Sₓ from total S₄₉ rather than computing a separate AP sum from x + 1 to 49.",
            speech: "Write the left sum as x minus 1 times x, divided by 2. Instead of building a separate A P from x plus 1 to 49, find the right sum cleanly by taking total 1225 minus S x, which is x times x plus 1, divided by 2."
          },
          {
            badge: "Equate Both Sums & Watch −x and +x Cancel",
            html: "<div class='bb-factor-box'>(x − 1)x / 2 = 1225 − x(x + 1) / 2<br>Move −Sₓ left: <b>(x² − x)/2 + (x² + x)/2 = 1225</b><br>(2x²) / 2 = 1225 ⇒ <span class='bb-ans-pill'>x² = 1225</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Key Observation:</b> <b>−x</b> and <b>+x</b> cancel completely, leaving pure x² = 1225 — no middle-term factoring needed!</div></div></div>",
            note: "Moving Sₓ to the left combines denominators cleanly and cancels linear x terms in one step.",
            speech: "Set both sums equal and move minus S x to the left. Expanding gives x squared minus x by 2 plus x squared plus x by 2 equals 1225. Notice minus x and plus x cancel completely! That leaves 2 x squared divided by 2 equals 1225, so x squared equals 1225."
          },
          {
            badge: "Solve x² = 1225 & Reality Check",
            html: "<div class='bb-factor-box'>x = ±√1225 = <b>±35</b><br>Reject x = −35 ❌ (house numbers run from 1 to 49)<br>Balancing House: <span class='bb-ans-pill'>x = 35</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Shortcut for √1225:</b> Numbers ending in 25 come from (k5)² = k(k+1)25. Since 12 = <b>3 × 4</b>, √1225 = <b>35</b>!</div></div></div>",
            note: "Remember both square roots (+35 and -35) before rejecting -35 with a clear reason.",
            speech: "Taking the square root gives x equals plus or minus 35. Since house numbers are positive between 1 and 49, reject minus 35. Use the k 5 shortcut: 12 equals 3 times 4, so square root of 1225 is 35 instantly!"
          },
          {
            badge: "Verify Balance (Before 35 = After 35)",
            html: "<div class='bb-factor-box'>• Before house 35 (1 to 34): (34 × 35) / 2 = <b>595</b><br>• After house 35 (36 to 49): 1225 − (35 × 36) / 2 = 1225 − 630 = <b>595 ✓</b></div><div class='bb-sub-ans'>595 = 595 verified! Final Answer: <span class='bb-ans-pill'>x = 35</span></div>",
            note: "Seeing 595 = 595 guarantees full marks and zero arithmetic slips.",
            speech: "Let us verify both sides: houses 1 to 34 sum to 595, and houses 36 to 49 give 1225 minus 630, which is also 595. Both sums match! So x equals 35."
          }
        ]
      },
      {
        id: "c5_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        videoUrl: "https://youtu.be/ajz0NNWR4ss",
        q: "Q44. Which term of the AP: 121, 117, 113, ... is its first negative term?",
        ans: "<div class='step-line'><b>Identify a &amp; d:</b> AP 121, 117, 113, … has <b>a = 121</b> and <b>d = 117 − 121 = −4</b> (negative d ⇒ decreasing sequence heading below 0).</div><div class='step-line'><b>Simplify aₙ:</b> aₙ = 121 + (n − 1)(−4) = 121 − 4n + 4 = <b>125 − 4n</b> (careful: (−1)(−4) = <b>+4</b>!).</div><div class='step-line'><b>Solve Inequality aₙ &lt; 0:</b> 125 − 4n &lt; 0 ⇒ 125 &lt; 4n (move −4n right to avoid flipping &lt;!) ⇒ n &gt; 125/4 = <b>31.25</b>.</div><div class='step-line'><b>Pick Next Whole Number &amp; Verify Boundary:</b> Smallest integer &gt; 31.25 is <b>n = 32</b> (never round down to 31!).<br>Check: a₃₁ = 125 − 124 = <b>+1</b> (positive); a₃₂ = 125 − 128 = <b>−3</b> (first negative ✓!).</div><span class='ans-box'>32nd term (value = −3)</span>",
        teacherNote: "<b>Exam Solving Points:</b><br>• <b>1. Negative Sign Trap:</b> In 121 + (n − 1)(−4), multiply both parts carefully: (−1) × (−4) = <b>+4</b>, giving 125 − 4n.<br>• <b>2. Safe Inequality Trick:</b> Move <b>−4n</b> to the right (125 &lt; 4n) so you divide by +4 and NEVER forget to flip '&lt;' when dividing by a negative!<br>• <b>3. Step UP Rule:</b> n &gt; 31.25 means n CANNOT be 31 — always jump UP to the next whole number, <b>n = 32</b>, and verify a₃₁ &gt; 0 vs a₃₂ &lt; 0.",
        practice: { q: "Find the first negative term of 20, 19¼, 18½, 17¾, ...", ans: "20.75 - 0.75n &lt; 0 ⇒ n &gt; 27.67 ⇒ <b>28th term (-¼)</b>." },
        steps: [
          {
            badge: "Identify First Term a & Common Difference d",
            html: "<div class='bb-factor-box'>Given AP: <b>121, 117, 113, ...</b><br>• First term: <b>a = 121</b> • Step: <b>d = 117 − 121 = −4</b><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why does it turn negative?</b> Because <b>d = −4</b> (negative), each term drops by 4 and eventually crosses below zero!</div></div></div>",
            note: "Always compute second term minus first term (117 - 121 = -4) so you don't accidentally write d = +4.",
            speech: "Look at the A P: 121, 117, 113. Here the first term a equals 121, and common difference d equals 117 minus 121, which is minus 4. Since d is negative, the terms drop by 4 each step and must eventually go below zero."
          },
          {
            badge: "Write & Simplify nth Term aₙ",
            html: "<div class='bb-factor-box'>aₙ = a + (n − 1)d = 121 + (n − 1)(−4)<br>= 121 − 4n + 4 ⇒ <span class='bb-ans-pill'>aₙ = 125 − 4n</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Sign Watch:</b> Multiply carefully: <b>(−1) × (−4) = +4</b>, so 121 + 4 = <b>125</b>!</div></div></div>",
            note: "Doubling-checking (-1) × (-4) = +4 prevents the #1 sign mistake in this question.",
            speech: "Write the nth term formula: a n equals 121 plus n minus 1 times minus 4. Careful with signs: minus 1 times minus 4 gives plus 4, so 121 plus 4 becomes 125 minus 4 n."
          },
          {
            badge: "Solve Inequality aₙ < 0 Safely",
            html: "<div class='bb-factor-box'>First negative term means <b>aₙ &lt; 0</b><br>125 − 4n &lt; 0 ⇒ 125 &lt; 4n<br>n &gt; 125 / 4 ⇒ <span class='bb-ans-pill'>n &gt; 31.25</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why move −4n right?</b> Adding 4n to both sides keeps coefficient <b>+4</b> positive so you NEVER forget to flip '&lt;' when dividing by a negative!</div></div></div>",
            note: "Moving -4n to the right turns it positive and keeps the inequality direction crystal clear.",
            speech: "Set the nth term less than zero: 125 minus 4 n less than zero. Move minus 4 n to the right side so it stays positive: 125 less than 4 n. Dividing by positive 4 gives n greater than 125 divided by 4, which is 31 point 25."
          },
          {
            badge: "Pick Whole Number n > 31.25 (Step UP!)",
            html: "<div class='bb-factor-box'>Term position <b>n</b> must be a positive integer.<br>Smallest integer strictly greater than 31.25:<br><span class='bb-ans-pill'>n = 32 (32nd term)</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Common Trap:</b> Do NOT round 31.25 down to 31! Term 31 is still positive!</div></div></div>",
            note: "Since n > 31.25, n must jump UP to 32.",
            speech: "Since term position n must be a whole number greater than 31 point 25, do not round down! Step up to the very next integer: n equals 32. So the 32nd term is the first negative term."
          },
          {
            badge: "Boundary Check: Compare a₃₁ vs a₃₂",
            html: "<div class='bb-factor-box'>• a₃₁ = 125 − 4(31) = 125 − 124 = <b>+1</b> (last positive)<br>• a₃₂ = 125 − 4(32) = 125 − 128 = <span class='bb-ans-pill'>−3</span> (first negative ✓)<div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why test both?</b> Seeing +1 flip to −3 proves 32 is the exact first crossing below zero!</div></div></div>",
            note: "Testing adjacent terms n = 31 and n = 32 gives 100% certainty before writing the final statement.",
            speech: "Verify both boundary terms: at n equals 31, a 31 equals 125 minus 124, which is plus 1, still positive. At n equals 32, a 32 equals 125 minus 128, which is minus 3, the very first negative term!"
          },
          {
            badge: "Final Board Exam Statement",
            html: "<div class='bb-factor-box'>Therefore, the <span class='bb-ans-pill'>32nd term</span> is the first negative term, and its value is <b>−3</b>.</div><div class='bb-sub-ans'>Tail of AP: …, 5, +1, −3, −7, … ✓</div>",
            note: "State both the term rank (32nd term) and its value (-3) clearly.",
            speech: "Therefore, the final answer is the 32nd term, with value minus 3. Always set a n less than zero, solve safely for n, and step up to the next integer!"
          }
        ]
      },
      {
        id: "c5_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> The sum of the first n even natural numbers is n(n + 1).<br><b>Reason (R):</b> 2, 4, 6, ... is an AP with a = 2 and d = 2, and Sₙ = (n/2)[2a + (n - 1)d].",
        ans: "<div class='step-line'>Plug a = 2, d = 2 into Sₙ: (n/2)[4 + 2n - 2] = (n/2)(2n + 2) = <b>n(n + 1)</b>.<br>Both A and R are <b>TRUE</b>, and R correctly explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Check with n = 3: 2 + 4 + 6 = 12, and 3(3 + 1) = 12 ✓!",
        practice: { q: "Find the sum of the first 25 even natural numbers.", ans: "25 × 26 = <b>650</b>." },
        steps: [{ badge: "Plug into Sₙ", html: "(n/2)(2n+2) = n(n+1) ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c5_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. In an arithmetic progression (AP), the first term is a = 5 and the common difference is d = 3.<br>(i) Write the first four terms (a, a + d, a + 2d, a + 3d) of the AP.<br>(ii) Find its 20th term (a₂₀).<br>(iii) Which term of this AP equals 152?<br>(iv) Find the sum of the first 20 terms (S₂₀) using Sₙ = (n/2)(a + l).<br>(v) Verify S₂₀ using Sₙ = (n/2)[2a + (n - 1)d].",
        ans: "<div class='step-line'><b>(i) First four terms:</b><br>a₁ = a = <b>5</b> • a₂ = 5 + 3 = <b>8</b> • a₃ = 5 + 2(3) = <b>11</b> • a₄ = 5 + 3(3) = <b>14</b>.<br>AP: <b>5, 8, 11, 14, ...</b></div><div class='step-line'><b>(ii) 20th term:</b><br>a₂₀ = a + (20 - 1)d = 5 + 19(3) = 5 + 57 = <b>62</b>.</div><div class='step-line'><b>(iii) Which term equals 152?</b><br>aₙ = 152 ⇒ 5 + (n - 1)(3) = 152 ⇒ 3(n - 1) = 147 ⇒ n - 1 = 49 ⇒ <b>n = 50</b> (50th term).</div><div class='step-line'><b>(iv) Sum S₂₀ using last term l = a₂₀ = 62:</b><br>S₂₀ = (20/2)(5 + 62) = 10 × 67 = <b>670</b>.</div><div class='step-line'><b>(v) Verify S₂₀ using general formula:</b><br>S₂₀ = (20/2)[2(5) + (20 - 1)(3)] = 10[10 + 57] = 10 × 67 = <b>670</b> ✓.</div><span class='ans-box'>(i) 5, 8, 11, 14 • (ii) a₂₀ = 62 • (iii) 50th term • (iv) &amp; (v) S₂₀ = 670</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 460 228' xmlns='http://www.w3.org/2000/svg'><rect x='2' y='2' width='456' height='224' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='230' y='23' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>AP Staircase Progression: a = 5, d = +3</text><line x1='40' y1='178' x2='424' y2='178' stroke='#0f172a' stroke-width='2'/><rect x='66' y='138' width='52' height='40' fill='#bfdbfe' stroke='#0f172a' stroke-width='1.8'/><rect x='152' y='138' width='52' height='40' fill='#93c5fd' stroke='#0f172a' stroke-width='1.8'/><rect x='152' y='114' width='52' height='24' fill='#fef08a' stroke='#0f172a' stroke-width='1.8'/><rect x='238' y='114' width='52' height='64' fill='#60a5fa' stroke='#0f172a' stroke-width='1.8'/><rect x='238' y='90' width='52' height='24' fill='#fef08a' stroke='#0f172a' stroke-width='1.8'/><rect x='324' y='90' width='52' height='88' fill='#3b82f6' stroke='#0f172a' stroke-width='1.8'/><rect x='324' y='66' width='52' height='24' fill='#fef08a' stroke='#0f172a' stroke-width='1.8'/><line x1='118' y1='138' x2='152' y2='138' stroke='#475569' stroke-width='1.3' stroke-dasharray='4 3'/><line x1='204' y1='114' x2='238' y2='114' stroke='#475569' stroke-width='1.3' stroke-dasharray='4 3'/><line x1='290' y1='90' x2='324' y2='90' stroke='#475569' stroke-width='1.3' stroke-dasharray='4 3'/><text x='178' y='130' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>+d = 3</text><text x='264' y='106' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>+d = 3</text><text x='350' y='82' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0f172a' text-anchor='middle'>+d = 3</text><text x='92' y='130' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>5</text><text x='178' y='106' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>8</text><text x='264' y='82' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>11</text><text x='350' y='58' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#0f172a' text-anchor='middle'>14</text><text x='400' y='128' font-family='system-ui,sans-serif' font-size='20' font-weight='800' fill='#475569' text-anchor='middle'>...</text><text x='92' y='195' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>a</text><text x='178' y='195' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>a + d</text><text x='264' y='195' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>a + 2d</text><text x='350' y='195' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>a + 3d</text><text x='230' y='214' font-family='system-ui,sans-serif' font-size='11' font-weight='700' fill='#334155' text-anchor='middle'>Every yellow step adds the constant common difference d = +3</text></svg><div class='diagram-cap'>Visual staircase of an AP: each consecutive bar rises by exactly the same height d = +3.</div></div>",
        teacherNote: "Complete NCERT 5-mark AP blueprint covering all 3 pillars: generating terms (a, a+d, …), using aₙ = a + (n - 1)d forward &amp; backward, and cross-checking Sₙ with BOTH sum formulas!",
        practice: { q: "For the AP with a = 7 and d = 4, find its first four terms, 15th term, which term equals 103, and S₁₅.", ans: "First 4 terms: <b>7, 11, 15, 19</b> • a₁₅ = 7 + 14(4) = <b>63</b> • 4(n - 1) = 96 ⇒ <b>25th term</b> • S₁₅ = (15/2)(7 + 63) = <b>525</b>." },
        steps: [
          {
            badge: "Step 1: First Four Terms",
            html: "<div class='bb-factor-box'>a = <b>5</b>, d = <b>3</b><br>a₁ = 5 • a₂ = 5 + 3 = <b>8</b><br>a₃ = 5 + 2(3) = <b>11</b> • a₄ = 5 + 3(3) = <b>14</b></div><div class='bb-sub-ans'>AP: 5, 8, 11, 14, ...</div>",
            note: "Each term simply adds the constant step d = 3 to the previous term — look at the staircase diagram!",
            speech: "Given first term a equals 5 and common difference d equals 3. Keep adding 3 to get the first four terms: 5, 8, 11, and 14."
          },
          {
            badge: "Step 2: Find the 20th Term (a₂₀)",
            html: "<div class='bb-factor-box'>aₙ = a + (n - 1)d<br>a₂₀ = 5 + (20 - 1)(3) = 5 + 19(3)<br>= 5 + 57 = <span class='bb-ans-pill'>a₂₀ = 62</span></div>",
            note: "Always use (n - 1) = 19, NOT 20! There are 19 jumps from the 1st term to the 20th term.",
            speech: "Use the nth term formula: a plus n minus 1 times d. For the 20th term, plug in 20 minus 1 equals 19. So 5 plus 19 times 3 gives 5 plus 57, which equals 62."
          },
          {
            badge: "Step 3: Which Term Equals 152?",
            html: "<div class='bb-factor-box'>5 + (n - 1)(3) = 152<br>3(n - 1) = 147 ⇒ n - 1 = 49<br>n = 49 + 1 = <span class='bb-ans-pill'>50th term</span></div>",
            note: "Don't stop at n - 1 = 49! Always add 1 back, then check: 5 + 49(3) = 5 + 147 = 152 ✓.",
            speech: "Set the nth term equal to 152. Subtract 5 to get 147. Divide by 3 to get n minus 1 equals 49. Adding 1 gives n equals 50, so 152 is the 50th term."
          },
          {
            badge: "Step 4: Find & Verify S₂₀",
            html: "<div class='bb-factor-box'><b>Formula 1:</b> S₂₀ = (20/2)(5 + 62) = 10 × 67 = <span class='bb-ans-pill'>670</span><br><b>Formula 2:</b> S₂₀ = (20/2)[2(5) + 19(3)] = 10[10 + 57] = <b>670</b> ✓</div><div class='bb-sub-ans'>Final: 5, 8, 11, 14 • a₂₀ = 62 • n = 50 • S₂₀ = 670</div>",
            note: "Using the shorter (n/2)(a + l) formula is super fast once you already know l = a₂₀ = 62!",
            speech: "Now find the sum of the first 20 terms. Using n by 2 times a plus l gives 10 times 5 plus 62, which is 10 times 67, equals 670. Checking with the general formula also gives 10 times 10 plus 57, equals 670. Verified!"
          }
        ]
      },
      {
        id: "c5_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        videoUrl: "https://youtu.be/_IG7jmXXfho",
        q: "Q47. A student starts a weekly saving plan by putting ₹50 in her piggy bank in Week 1, and increases her saving by ₹15 every subsequent week (₹50, ₹65, ₹80, ...).<br>(i) How much does she save in the 20th week alone?<br>(ii) In which week does her weekly saving reach ₹275?<br>(iii) Find her total savings at the end of 20 weeks.<br>(iv) After how many complete weeks will her total savings reach ₹2,600?",
        ans: "<div class='step-line'><b>Identify a &amp; d:</b> Weekly savings form 50, 65, 80, … ⇒ constant increase +15 each week ⇒ AP with <b>a = 50, d = 15</b>.</div><div class='step-line'><b>(i) Saving in 20th week alone (Forward Evaluation a₂₀):</b><br>a₂₀ = 50 + (20 − 1)(15) = 50 + 285 = <b>₹335</b>.</div><div class='step-line'><b>(ii) Week when weekly saving = ₹275 (Inverse Resolution n):</b><br>50 + (n − 1)(15) = 275 ⇒ 15(n − 1) = 225 ⇒ n − 1 = 15 ⇒ <b>n = 16</b> (16th week).</div><div class='step-line'><b>(iii) Total cumulative savings after 20 weeks (S₂₀):</b><br>S₂₀ = (20/2)[2(50) + (20 − 1)(15)] = 10(100 + 285) = 10 × 385 = <b>₹3,850</b>.</div><div class='step-line'><b>(iv) Weeks needed for cumulative savings Sₙ = ₹2,600:</b><br>(n/2)[2(50) + (n − 1)(15)] = 2600 ⇒ 5200 = n(15n + 85) ⇒ 15n² + 85n − 5200 = 0.<br>Divide by 5 early: <b>3n² + 17n − 1040 = 0</b>.<br>Split middle term (+65n − 48n = 17n; 65 × −48 = −3120):<br>3n(n − 16) + 65(n − 16) = 0 ⇒ (n − 16)(3n + 65) = 0.<br>Reject n = −65/3 (weeks n must be a positive whole number!) ⇒ <b>n = 16 weeks</b>.<br><i>Check:</i> S₁₆ = (16/2)(50 + 275) = 8 × 325 = ₹2,600 ✓!</div><span class='ans-box'>(i) ₹335 • (ii) 16th week • (iii) ₹3,850 • (iv) 16 weeks</span>",
        teacherNote: "<b>Exam Solving Points:</b><br>• <b>1. Two-Way Sequence Rule (aₙ):</b> Forward evaluation computes a₂₀ from n = 20; inverse resolution works backwards from aₙ = 275 to find n = 16.<br>• <b>2. Single Week vs Total Sum Trap:</b> Saving IN one single week (i &amp; ii) uses <b>aₙ = a + (n − 1)d</b>, whereas TOTAL cumulative savings (iii &amp; iv) uses <b>Sₙ = (n/2)[2a + (n − 1)d]</b>.<br>• <b>3. Why Quadratic Appears:</b> Whenever Sₙ is known and n is unknown, simplifying gives a quadratic — always divide by common factors (here ÷5) first, split +17n as (+65n − 48n), and reject negative/fractional n because weeks count as positive whole numbers.<br>• <b>4. Self-Check Bonus:</b> Week 16 hits BOTH ₹275/week AND ₹2,600 total (8 × 325 = ₹2,600 ✓)!",
        practice: { q: "A boy saves ₹100 in Month 1 and increases his saving by ₹20 each month. Find his saving in Month 12 and his total savings after 12 months.", ans: "a₁₂ = 100 + 11(20) = <b>₹320</b> • S₁₂ = (12/2)(100 + 320) = 6 × 420 = <b>₹2,520</b>." },
        steps: [
          {
            badge: "Identify Arithmetic Progression (a & d)",
            html: "<div class='bb-factor-box'>Weekly Savings: <b>Week 1: ₹50</b> → <b>Week 2: ₹65</b> → <b>Week 3: ₹80</b><br>• First term: <b>a = 50</b> • Common difference: <b>d = +15</b><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why is this an AP?</b> Savings jump by the exact same constant amount (+₹15) every week!</div></div></div>",
            note: "Always spot a and d first before touching any part — verify +15 works from Week 1 to 2 and Week 2 to 3.",
            speech: "First spot the pattern of weekly savings: 50 rupees in week 1, 65 in week 2, and 80 in week 3. Because it increases by a constant plus 15 each week, it forms an A P with first term a equals 50 and common difference d equals 15."
          },
          {
            badge: "Parts (i) & (ii) — Two-Way Term Formula aₙ",
            html: "<div class='bb-factor-box'>General Term: <b>aₙ = a + (n − 1)d</b><br>• <b>(i) Direct Evaluation (n = 20 → a₂₀):</b><br>&nbsp;&nbsp;a₂₀ = 50 + (20 − 1)(15) = 50 + 285 = <span class='bb-ans-pill'>₹335</span><br>• <b>(ii) Inverse Resolution (aₙ = 275 → n):</b><br>&nbsp;&nbsp;275 = 50 + (n − 1)(15) ⇒ 225 = 15(n − 1)<br>&nbsp;&nbsp;n − 1 = 225 / 15 = 15 ⇒ <span class='bb-ans-pill'>n = 16th week</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Key Link:</b> Forward computes amount aₙ from n; Inverse flips the same formula to solve week n from aₙ! (Also note 225 = 15²!)</div></div></div>",
            note: "Both parts (i) and (ii) use single-week amount aₙ because neither asks for total savings yet.",
            speech: "Now apply the general term formula a n equals a plus n minus 1 times d in two directions. For part 1, forward evaluation with n equals 20 gives a 20 equals 50 plus 19 times 15, equals 335 rupees. For part 2, inverse resolution sets 275 equal to 50 plus n minus 1 times 15, giving 225 divided by 15 equals 15, so n equals 16th week."
          },
          {
            badge: "Part (iii) — Total Cumulative Savings S₂₀",
            html: "<div class='bb-factor-box'>Sum Formula: <b>Sₙ = (n/2)[2a + (n − 1)d]</b><br>S₂₀ = (20/2)[2(50) + (20 − 1)(15)]<br>= 10 × [100 + 285] = 10 × 385 = <span class='bb-ans-pill'>₹3,850</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Why Sₙ here?</b> 'Total savings at the end of 20 weeks' adds all 20 weeks together — quick check via (n/2)(a₁ + a₂₀) = 10(50 + 335) = ₹3,850!</div></div></div>",
            note: "Evaluate inside the bracket (100 + 285 = 385) cleanly before multiplying by the outside 20/2 = 10.",
            speech: "Part 3 asks for total cumulative savings at the end of 20 weeks, so switch to the sum formula S n. Substitute n 20, a 50, and d 15 to get 20 divided by 2 times 100 plus 285. That is 10 times 385, equals 3,850 rupees."
          },
          {
            badge: "Part (iv) — Derive & Reduce Quadratic (Sₙ = 2600)",
            html: "<div class='bb-factor-box'>2600 = (n/2)[2(50) + (n − 1)(15)]<br>Multiply by 2: 5200 = n(15n + 85)<br>15n² + 85n − 5200 = 0 &nbsp;(Divide all terms by 5)<br><span class='bb-ans-pill'>3n² + 17n − 1040 = 0</span><div class='bb-detail-lines' style='margin-top:8px;'><div class='bb-detail-line'><b>Rule:</b> Whenever Total Sum Sₙ is known and weeks n are unknown, you get a quadratic — divide by 5 early to shrink coefficients!</div></div></div>",
            note: "Dividing 15n² + 85n - 5200 = 0 by 5 drops numbers from 5200 down to 1040 before factoring.",
            speech: "In part 4, total sum S n equals 2,600 is known while weeks n are unknown, which creates a quadratic equation. Double both sides to clear half: 5,200 equals 15 n squared plus 85 n. Rearrange and divide every term by 5 to shrink the equation to 3 n squared plus 17 n minus 1,040 equals zero."
          },
          {
            badge: "Middle-Term Split (+65n − 48n) & Factoring",
            html: "<div class='bb-factor-box'>Product = 3 × (−1040) = <b>−3120</b> • Sum = <b>+17</b><br>Split <b>+17n = +65n − 48n</b> (since 65 × −48 = −3120):<br>3n² − 48n + 65n − 1040 = 0<br>3n(n − 16) + 65(n − 16) = 0 ⇒ <span class='bb-ans-pill'>(n − 16)(3n + 65) = 0</span></div>",
            note: "Writing −48n next to 3n² makes factoring out 3n(n − 16) immediate.",
            speech: "Split middle term 17 n using two numbers multiplying to 3 times minus 1,040, which is minus 3,120, and adding to 17: plus 65 and minus 48. Grouping 3 n squared minus 48 n plus 65 n minus 1,040 factors cleanly into n minus 16 times 3 n plus 65 equals zero."
          },
          {
            badge: "Reality Check & Single-Week vs Cumulative Rule",
            html: "<div class='bb-factor-box'>Roots: <b>n = 16</b> &nbsp;or&nbsp; n = −65/3 ❌<br>Reject −65/3 (count of weeks must be a <b>positive whole number</b>)<br>Valid Answer: <span class='bb-ans-pill'>n = 16 weeks</span></div><div class='bb-tip-box'><b>⚠️ Crucial Exam Distinction:</b><br>• <b>Single Week Amount:</b> use <b>aₙ = a + (n − 1)d</b><br>• <b>Total Cumulative Sum:</b> use <b>Sₙ = (n/2)[2a + (n − 1)d]</b><br><i>Check S₁₆ = 8 × (50 + 275) = ₹2,600 ✓!</i></div>",
            note: "Notice Week 16 hits BOTH ₹275 single-week saving and ₹2,600 total cumulative savings!",
            speech: "Setting each factor to zero gives n equals 16 or minus 65 divided by 3. Since the number of weeks must be a positive whole number, reject the negative fraction and accept n equals 16 weeks. Always double-check whether a question asks for a single week amount a n or cumulative total S n!"
          }
        ]
      },
      {
        id: "c5_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. In an arithmetic progression, the sum of the first p terms equals the sum of the first q terms (Sₚ = S_q, where p ≠ q).<br>(i) Prove that the sum of its first (p + q) terms is zero (Sₚ₊_q = 0).<br>(ii) Verify this theorem numerically on the AP: 24, 20, 16, 12, ... by taking p = 4 and q = 9 (compute S₄, S₉, and S₁₃ explicitly).",
        ans: "<div class='step-line'><b>(i) General Algebraic Proof:</b><br>Given Sₚ = S_q (with p ≠ q):<br>(p/2)[2a + (p - 1)d] = (q/2)[2a + (q - 1)d].<br>Multiply both sides by 2:<br>2ap + p(p - 1)d = 2aq + q(q - 1)d<br>⇒ 2ap - 2aq + (p² - p - q² + q)d = 0<br>⇒ 2a(p - q) + [(p² - q²) - (p - q)]d = 0<br>⇒ 2a(p - q) + (p - q)(p + q - 1)d = 0<br>⇒ <b>(p - q)[2a + (p + q - 1)d] = 0</b>.<br>Since p ≠ q ⇒ (p - q) ≠ 0, divide by (p - q):<br><b>2a + (p + q - 1)d = 0</b> ... (★)<br>Now compute Sₚ₊_q:<br>Sₚ₊_q = [(p + q)/2] × [2a + (p + q - 1)d] = [(p + q)/2] × 0 = <b>0</b>. Hence proved!</div><div class='step-line'><b>(ii) Numerical Verification on 24, 20, 16, 12, ... (p = 4, q = 9):</b><br>Here a = 24, d = 20 - 24 = -4, and p + q = 13.<br>• <b>S₄</b> = (4/2)[2(24) + 3(-4)] = 2[48 - 12] = 2 × 36 = <b>72</b>.<br>• <b>S₉</b> = (9/2)[2(24) + 8(-4)] = (9/2)[48 - 32] = (9/2)(16) = <b>72</b> (so S₄ = S₉ ✓!).<br>• <b>S₁₃</b> = (13/2)[2(24) + 12(-4)] = (13/2)[48 - 48] = (13/2)(0) = <b>0</b> ✓!</div><span class='ans-box'>(i) Proved: Sₚ₊_q = 0 • (ii) S₄ = S₉ = 72 and S₁₃ = 0 ✓</span>",
        teacherNote: "Standard 041 Board Classic proof! Look why S₄ = S₉ works intuitively on 24, 20, 16, 12, ...: the next five terms (a₅ to a₉) are <b>8, 4, 0, -4, -8</b>, which sum to exactly <b>0</b>! Memorise the MCQ shortcut: <b>Sₚ = S_q ⇒ Sₚ₊_q = 0</b>.",
        practice: { q: "If S₆ = S₁₀ in an AP, state the value of S₁₆ immediately, and verify numerically using a = 30, d = -4.", ans: "By the theorem, <b>S₁₆ = 0</b>.<br>Check: S₆ = 3[60 - 20] = <b>120</b>; S₁₀ = 5[60 - 36] = <b>120</b> (S₆ = S₁₀ ✓); S₁₆ = 8[60 - 60] = <b>0 ✓</b>." },
        steps: [
          {
            badge: "Step 1: Equate Sₚ and S_q & Group (p - q)",
            html: "<div class='bb-factor-box'>(p/2)[2a + (p - 1)d] = (q/2)[2a + (q - 1)d]<br>Multiply by 2 &amp; shift to LHS:<br>2a(p - q) + d[(p² - q²) - (p - q)] = 0</div>",
            note: "Recognise p² - q² = (p - q)(p + q)! That unlocks the common factor (p - q) immediately.",
            speech: "Start by writing S p equal to S q and multiplying both sides by 2. Bring all terms to the left and group the 2 a terms and the d terms together. Notice p squared minus q squared factors as p minus q times p plus q."
          },
          {
            badge: "Step 2: Factor (p - q) & Prove Sₚ₊_q = 0",
            html: "<div class='bb-factor-box'>(p - q)[2a + (p + q - 1)d] = 0<br>Since p ≠ q, divide by (p - q):<br><b>2a + (p + q - 1)d = 0</b><br>Sₚ₊_q = ((p + q)/2) × 0 = <span class='bb-ans-pill'>0</span></div>",
            note: "Always write 'since p ≠ q, p - q ≠ 0' before dividing by (p - q) — examiners award a dedicated mark for that justification!",
            speech: "Factor out p minus q to get p minus q times 2 a plus p plus q minus 1 times d equals 0. Since p is not equal to q, we can divide by p minus q, leaving 2 a plus p plus q minus 1 times d equals 0. Substituting this directly into the formula for S p plus q gives zero. Hence proved!"
          },
          {
            badge: "Step 3: Check S₄ and S₉ on 24, 20, 16, ...",
            html: "<div class='bb-factor-box'>a = 24, d = -4, p = 4, q = 9<br>S₄ = 2[48 + 3(-4)] = 2 × 36 = <span class='bb-ans-pill'>72</span><br>S₉ = (9/2)[48 + 8(-4)] = (9/2) × 16 = <span class='bb-ans-pill'>72</span></div><div class='bb-sub-ans'>S₄ = S₉ = 72 ✓ (terms a₅..a₉ are 8, 4, 0, -4, -8 → sum 0!)</div>",
            note: "Seeing 8 + 4 + 0 + (-4) + (-8) = 0 makes the theorem click forever!",
            speech: "Now verify numerically on 24, 20, 16, 12, with a equals 24 and d equals minus 4. S 4 equals 2 times 36, which is 72. S 9 equals 9 by 2 times 16, which is also 72. Both match because terms 5 to 9 are 8, 4, 0, minus 4, and minus 8, which cancel to zero."
          },
          {
            badge: "Step 4: Compute S₁₃ & Final Answer",
            html: "<div class='bb-factor-box'>p + q = 4 + 9 = 13<br>S₁₃ = (13/2)[2(24) + 12(-4)]<br>= (13/2)(48 - 48) = <span class='bb-ans-pill'>0 ✓</span></div><div class='bb-sub-ans'>Final: Theorem proved • S₄ = S₉ = 72 • S₁₃ = 0 ✓</div>",
            note: "Double-check: 48 - 48 = 0 because a₇ = 0 is the exact centre of the 13 terms!",
            speech: "Finally compute S 13: 13 by 2 times 48 minus 48, which equals zero. Theorem verified numerically!"
          }
        ]
      }
    ],
    mcqs: [
      { q: "10th term of the AP: 2, 7, 12, ... is:", options: ["45", "47", "49", "52"], ans: 1, exp: "2 + 9(5) = 47." },
      { q: "Common difference of 3, 1, -1, -3, ... is:", options: ["2", "-2", "1", "-1"], ans: 1, exp: "1 - 3 = -2." },
      { q: "If a₁₈ - a₁₄ = 32, then d equals:", options: ["8", "-8", "4", "-4"], ans: 0, exp: "4d = 32 ⇒ d = 8." },
      { q: "Which term of 3, 8, 13, ... is 78?", options: ["14th", "15th", "16th", "17th"], ans: 2, exp: "5(n-1) = 75 ⇒ n = 16." },
      { q: "Sum of first 20 natural numbers:", options: ["190", "200", "210", "220"], ans: 2, exp: "20×21/2 = 210." },
      { q: "If 2x, x+10, 3x+2 are in AP, x equals:", options: ["4", "5", "6", "8"], ans: 2, exp: "2x+20 = 5x+2 ⇒ x=6." },
      { q: "Common difference of √2, √8, √18, ... is:", options: ["√2", "√6", "2", "√3"], ans: 0, exp: "2√2 - √2 = √2." },
      { q: "First negative term of 121, 117, 113, ... is:", options: ["30th", "31st", "32nd", "33rd"], ans: 2, exp: "a₃₂ = -3." },
      { q: "Two-digit numbers divisible by 3:", options: ["29", "30", "31", "33"], ans: 1, exp: "12..99 gives 30." },
      { q: "Sum of first 15 multiples of 8:", options: ["920", "940", "960", "980"], ans: 2, exp: "15×64 = 960." },
      { q: "If aₙ = 3n + 5, then d is:", options: ["5", "8", "3", "-3"], ans: 2, exp: "Coefficient of n." },
      { q: "20th term from end of 3, 8, 13, ..., 253:", options: ["153", "158", "163", "148"], ans: 1, exp: "253 - 19(5) = 158." },
      { q: "Sum of odd numbers from 1 to 49:", options: ["575", "600", "625", "650"], ans: 2, exp: "25² = 625." },
      { q: "If Sₙ = 4n - n², then first term a₁ is:", options: ["2", "3", "4", "5"], ans: 1, exp: "S₁ = 4 - 1 = 3." },
      { q: "If 7·a₇ = 11·a₁₁ in an AP, then a₁₈ equals:", options: ["18", "1", "0", "-1"], ans: 2, exp: "m·aₘ = n·aₙ ⇒ aₘ₊ₙ = 0." },
      { q: "Assertion (A): The sequence 5, 5, 5, 5, ... is an arithmetic progression. Reason (R): The common difference d of an arithmetic progression can be positive, negative, or zero.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "Here d = 5 - 5 = 0 is constant, so both A and R are true and R explains A." },
      { q: "Assertion (A): If Sₙ = 3n² + 2n for an AP, then its common difference is 3. Reason (R): If Sₙ = pn² + qn, the common difference of the AP is 2p.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "a₁ = S₁ = 5, S₂ = 16 ⇒ a₂ = 11 ⇒ d = 6 = 2(3), so A is false while R is true." }
    ]
  }
]);
