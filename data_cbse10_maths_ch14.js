/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 14: Probability
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 14,
    id: "m10_ch14",
    unit: "Unit VII: Statistics & Probability",
    unitMarks: 11,
    title: "Probability",
    summary: "Complete 45-question mastery bank: Theoretical probability, complementary events, coins (1, 2, 3), dice (1 die & 2 dice — sums, products, doublets), 52 playing cards, balls/marbles, defective pens/bulbs, leap vs non-leap year 53 Sundays, birthdays, geometric dartboards, and HOTS.",
    deletedNote: "Rationalised NCERT numbering: Probability is now Ch 14 (full theoretical probability retained — guaranteed high scorer!).",
    formulas: [
      { title: "Theoretical Probability", expr: "P(E) = Favourable outcomes / Total equally likely outcomes" },
      { title: "Probability Range", expr: "0 ≤ P(E) ≤ 1  (Impossible = 0 • Sure/Certain = 1)" },
      { title: "Complementary Event", expr: "P(E) + P(not E) = 1  ⇒  P(not E) = 1 - P(E)" },
      { title: "Coins Sample Space", expr: "1 coin: 2 • 2 coins: 4 • 3 coins: 8  (always 2ⁿ)" },
      { title: "Dice Sample Space", expr: "1 die: 6 • 2 dice: 36 (6 doublets)  (always 6ⁿ)" },
      { title: "52 Playing Cards", expr: "26 Red + 26 Black • 4 suits × 13 • 12 Face cards (4K, 4Q, 4J)" }
    ],
    revisionTable: [
      { topic: "Face cards count", rule: "12 ONLY (King, Queen, Jack × 4 suits). Ace is NOT a face card!" },
      { topic: "'At least one head'", rule: "Use complement: 1 - P(no head) — huge time saver!" },
      { topic: "Sum of all elementary probs", rule: "Always equals 1" },
      { topic: "Invalid probabilities", rule: "Negative numbers, > 1, or > 100% can NEVER be a probability" },
      { topic: "2-dice sum table", rule: "Count peaks at 7 (6 ways), 6 & 8 (5 ways), ..., 2 & 12 (1 way)" },
      { topic: "Non-leap vs Leap year", rule: "53 Sundays: non-leap = 1/7 • leap = 2/7" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Cards / 2 Dice / Case Study)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c14_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. State the range of probability of any event E, and the probabilities of an impossible event and a sure event.",
        ans: "<div class='step-line'><b>0 ≤ P(E) ≤ 1</b>.<br>Impossible event: <b>0</b> • Sure (certain) event: <b>1</b>.</div><span class='ans-box'>0 ≤ P(E) ≤ 1 • 0 • 1</span>",
        teacherNote: "No probability can ever be negative or greater than 1!",
        practice: { q: "Which cannot be a probability: 2/3, -1.5, 15%, 0.7?", ans: "<b>-1.5</b> (negative!)." },
        steps: [{ badge: "Range", html: "0 ≤ P(E) ≤ 1" }]
      },
      {
        id: "c14_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. If P(E) = 0.05, what is the probability of 'not E'?",
        ans: "<div class='step-line'>P(not E) = 1 - P(E) = 1 - 0.05 = <b>0.95</b>.</div><span class='ans-box'>0.95</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q5!</b> Line up decimals carefully: 1.00 - 0.05 = 0.95!",
        practice: { q: "If P(E) = 0.37, find P(not E).", ans: "1 - 0.37 = <b>0.63</b>." },
        steps: [{ badge: "1 - P(E)", html: "1 - 0.05 = <b>0.95</b>" }]
      },
      {
        id: "c14_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. What is the probability of getting a number greater than 4 when a fair die is thrown once?",
        ans: "<div class='step-line'>Outcomes &gt; 4: {5, 6} (2 outcomes out of 6).<br>P = 2/6 = <b>1/3</b>.</div><span class='ans-box'>1/3</span>",
        teacherNote: "Watch strict wording: 'greater than 4' excludes 4; '4 or more' includes 4 (3/6 = 1/2)!",
        practice: { q: "Find P(prime number) on a single die.", ans: "{2, 3, 5} ⇒ 3/6 = <b>1/2</b>." },
        steps: [{ badge: "{5, 6}", html: "2/6 = <b>1/3</b>" }]
      },
      {
        id: "c14_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. What is the probability of drawing a face card from a well-shuffled deck of 52 cards?",
        ans: "<div class='step-line'>Face cards = 4 Kings + 4 Queens + 4 Jacks = <b>12</b>.<br>P = 12/52 = <b>3/13</b>.</div><span class='ans-box'>3/13</span>",
        teacherNote: "<b>#1 Card Trap:</b> Ace is <b>NOT</b> a face card — there are only 12 face cards!",
        practice: { q: "Find P(red face card) from 52 cards.", ans: "6/52 = <b>3/26</b>." },
        steps: [{ badge: "12 Face Cards", html: "12/52 = <b>3/13</b>" }]
      },
      {
        id: "c14_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. A bag contains 3 red balls and 5 black balls. Find the probability that a ball drawn at random is (i) red, (ii) not red.",
        ans: "<div class='step-line'>Total = 3 + 5 = 8.<br>(i) P(red) = <b>3/8</b> • (ii) P(not red) = 1 - 3/8 = <b>5/8</b>.</div><span class='ans-box'>Red: 3/8 • Not red: 5/8</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q8!</b> Check: 3/8 + 5/8 = 1 ✓!",
        practice: { q: "A box has 5 red, 8 white, 4 green marbles. Find P(not green).", ans: "(5+8)/17 = <b>13/17</b>." },
        steps: [{ badge: "Total = 8", html: "3/8 and 5/8" }]
      },
      {
        id: "c14_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. What is the probability of getting a doublet when two fair dice are thrown together?",
        ans: "<div class='step-line'>Doublets: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) — 6 out of 36.<br>P = 6/36 = <b>1/6</b>.</div><span class='ans-box'>1/6</span>",
        teacherNote: "Always reduce fractions to lowest terms: 6/36 → <b>1/6</b>!",
        practice: { q: "Find P(not a doublet) when two dice are thrown.", ans: "1 - 1/6 = <b>5/6</b>." },
        steps: [{ badge: "6/36", html: "<b>1/6</b>" }]
      },
      {
        id: "c14_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. A letter is chosen at random from the word MATHEMATICS. What is the probability that it is a vowel?",
        ans: "<div class='step-line'>Total letters = 11. Vowels: A, E, A, I (<b>4</b> vowels, counting repeats!).<br>P = <b>4/11</b>.</div><span class='ans-box'>4/11</span>",
        teacherNote: "Count EVERY tile including repeated letters (both A's count separately)!",
        practice: { q: "Find P(consonant) from MATHEMATICS.", ans: "7/11." },
        steps: [{ badge: "4 Vowels / 11", html: "<b>4/11</b>" }]
      },
      {
        id: "c14_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. Find the probability of drawing a black queen from a standard 52-card deck.",
        ans: "<div class='step-line'>Black queens = Queen of Spades + Queen of Clubs = <b>2</b>.<br>P = 2/52 = <b>1/26</b>.</div><span class='ans-box'>1/26</span>",
        teacherNote: "Every suit has 1 king, 1 queen, 1 jack, 1 ace — so 2 red and 2 black of each rank!",
        practice: { q: "Find P(Queen of Hearts).", ans: "<b>1/52</b>." },
        steps: [{ badge: "2/52", html: "<b>1/26</b>" }]
      },
      {
        id: "c14_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. What is the probability that a non-leap year has 53 Sundays?",
        ans: "<div class='step-line'>365 = 52 weeks + <b>1 extra day</b> (7 equally likely choices).<br>P(53 Sundays) = <b>1/7</b>.</div><span class='ans-box'>1/7</span>",
        teacherNote: "Memorise the pair: <b>non-leap = 1/7</b>; <b>leap year = 2/7</b>!",
        practice: { q: "What is the probability that a non-leap year has 52 Sundays only?", ans: "1 - 1/7 = <b>6/7</b>." },
        steps: [{ badge: "1 Extra Day", html: "<b>1/7</b>" }]
      },
      {
        id: "c14_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. A bag contains only lemon-flavoured candies. Malini picks one without looking. Find P(orange candy) and P(lemon candy).",
        ans: "<div class='step-line'>P(orange candy) = <b>0</b> (impossible event).<br>P(lemon candy) = <b>1</b> (sure event).</div><span class='ans-box'>Orange: 0 • Lemon: 1</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q6!</b> Textbook illustration of impossible vs sure events.",
        practice: { q: "What is P(getting 7 on a standard 1–6 die)?", ans: "<b>0</b> (impossible)." },
        steps: [{ badge: "Impossible & Sure", html: "0 and 1" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c14_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Two unbiased coins are tossed simultaneously. Find the probability of getting (i) exactly one head, (ii) at least one head, (iii) at most one head.",
        ans: "<div class='step-line'>Sample space = {HH, HT, TH, TT} (4 outcomes).<br>(i) Exactly 1 head {HT, TH}: 2/4 = <b>1/2</b>.<br>(ii) At least 1 head {HH, HT, TH}: <b>3/4</b>.<br>(iii) At most 1 head {HT, TH, TT}: <b>3/4</b>.</div><span class='ans-box'>(i) 1/2 • (ii) 3/4 • (iii) 3/4</span>",
        teacherNote: "<b>'At least one'</b> = 1 or more; <b>'at most one'</b> = 0 or 1! Check both count carefully.",
        practice: { q: "Find P(two heads) and P(no heads).", ans: "<b>1/4</b> and <b>1/4</b>." },
        steps: [{ badge: "4 Outcomes", html: "HH, HT, TH, TT" }, { badge: "Probabilities", html: "1/2, 3/4, 3/4" }]
      },
      {
        id: "c14_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. In a group of 2 students, the probability of them NOT having the same birthday is 0.992. What is the probability they share the same birthday?",
        ans: "<div class='step-line'>P(same) = 1 - P(not same) = 1 - 0.992 = <b>0.008</b>.</div><span class='ans-box'>0.008</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q7!</b> Line up zeros: 1.000 - 0.992 = 0.008 (not 0.08!).",
        practice: { q: "Why is 0.008 slightly larger than 1/365 ≈ 0.0027?", ans: "It's just the given rounded problem figure from NCERT!" },
        steps: [{ badge: "Complement", html: "1.000 - 0.992 = <b>0.008</b>" }]
      },
      {
        id: "c14_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. A die is thrown once. Find the probability of getting (i) a prime number, (ii) a number between 2 and 6, (iii) an odd number.",
        ans: "<div class='step-line'>Total = 6 ({1, 2, 3, 4, 5, 6}).<br>(i) Primes {2, 3, 5}: 3/6 = <b>1/2</b>.<br>(ii) Strictly between 2 &amp; 6 {3, 4, 5}: 3/6 = <b>1/2</b>.<br>(iii) Odd {1, 3, 5}: 3/6 = <b>1/2</b>.</div><span class='ans-box'>1/2, 1/2, and 1/2</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q13!</b> Remember <b>1 is NOT prime</b> and 'between 2 and 6' excludes both 2 and 6!",
        practice: { q: "Find P(composite number) on a fair die.", ans: "{4, 6} ⇒ 2/6 = <b>1/3</b>." },
        steps: [{ badge: "List Sets", html: "All three have 3/6 = <b>1/2</b>" }]
      },
      {
        id: "c14_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. 12 defective pens are accidentally mixed with 132 good ones. One pen is drawn at random. Find the probability that it is a good pen.",
        ans: "<div class='step-line'>Total pens = 12 + 132 = <b>144</b>.<br>P(good) = 132 / 144 = <b>11/12</b>.</div><span class='ans-box'>11/12</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q16!</b> Trap: dividing 132 by 132 or 12 instead of total <b>144</b>!",
        practice: { q: "Find P(defective pen).", ans: "12 / 144 = <b>1/12</b>." },
        steps: [{ badge: "Total = 144", html: "132/144 = <b>11/12</b>" }]
      },
      {
        id: "c14_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. A box contains 90 discs numbered 1 to 90. One disc is drawn at random. Find P(a two-digit number), P(a perfect square), and P(divisible by 5).",
        ans: "<div class='step-line'>Total = 90.<br>(i) Two-digit (10 to 90): 81 numbers ⇒ 81/90 = <b>9/10</b>.<br>(ii) Perfect squares {1,4,9,16,25,36,49,64,81}: 9 numbers ⇒ 9/90 = <b>1/10</b>.<br>(iii) Divisible by 5 (5,10,...,90): 18 numbers ⇒ 18/90 = <b>1/5</b>.</div><span class='ans-box'>9/10 • 1/10 • 1/5</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q18!</b> Count two-digit numbers carefully: 90 - 9 (single digits 1–9) = <b>81</b> (NOT 80!).",
        practice: { q: "Find P(number divisible by BOTH 2 and 5, i.e., 10).", ans: "9 / 90 = <b>1/10</b>." },
        steps: [{ badge: "Counts", html: "81, 9, 18 out of 90" }, { badge: "Reduce", html: "<b>9/10, 1/10, 1/5</b>" }]
      },
      {
        id: "c14_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. A piggy bank contains hundred 50p coins, fifty ₹1 coins, twenty ₹2 coins, and ten ₹5 coins. One coin falls out. Find P(50p coin) and P(not a ₹5 coin).",
        ans: "<div class='step-line'>Total coins = 100 + 50 + 20 + 10 = <b>180</b>.<br>(i) P(50p) = 100/180 = <b>5/9</b>.<br>(ii) P(not ₹5) = 1 - 10/180 = 170/180 = <b>17/18</b>.</div><span class='ans-box'>5/9 and 17/18</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q10!</b> Always use coin COUNT (180), never the rupee value!",
        practice: { q: "Find P(a ₹2 coin).", ans: "20 / 180 = <b>1/9</b>." },
        steps: [{ badge: "Total = 180", html: "100/180 = 5/9; 170/180 = <b>17/18</b>" }]
      },
      {
        id: "c14_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. A lot of 20 bulbs contains 4 defective ones. (i) One bulb is drawn — find P(defective). (ii) Suppose the drawn bulb is GOOD and NOT replaced; find P(next bulb is NOT defective).",
        ans: "<div class='step-line'>(i) P(defective) = 4/20 = <b>1/5</b>.</div><div class='step-line'>(ii) After removing 1 GOOD bulb: total = <b>19</b>, good = 16 - 1 = <b>15</b>.<br>P(not defective) = <b>15/19</b>.</div><span class='ans-box'>(i) 1/5 • (ii) 15/19</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q17!</b> Read 'not replaced' carefully — BOTH numerator (good: 16→15) and denominator (total: 20→19) drop by 1!",
        practice: { q: "In part (ii), what is P(next bulb IS defective)?", ans: "<b>4/19</b> (check: 15/19 + 4/19 = 1 ✓)." },
        steps: [{ badge: "Drop 1 Good", html: "15 good / 19 left = <b>15/19</b>" }]
      },
      {
        id: "c14_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. A game of chance spins an arrow pointing to one of the numbers 1 to 8. Find P(8), P(odd number), P(greater than 2), and P(less than 9).",
        ans: "<div class='step-line'>Total = 8.<br>P(8) = <b>1/8</b> • P(odd {1,3,5,7}) = 4/8 = <b>1/2</b> • P(&gt;2 {3..8}) = 6/8 = <b>3/4</b> • P(&lt;9) = 8/8 = <b>1</b>.</div><span class='ans-box'>1/8 • 1/2 • 3/4 • 1</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q12!</b> 'Less than 9' covers every number 1–8 — sure event = 1!",
        practice: { q: "Find P(a multiple of 3) on this 1–8 spinner.", ans: "{3, 6} ⇒ 2/8 = <b>1/4</b>." },
        steps: [{ badge: "Total = 8", html: "1/8, 1/2, 3/4, 1" }]
      },
      {
        id: "c14_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. A child has a die whose six faces show the letters A, B, C, D, E, A. Find P(getting A) and P(getting D).",
        ans: "<div class='step-line'>Total faces = 6. 'A' appears <b>twice</b>; 'D' appears <b>once</b>.<br>P(A) = 2/6 = <b>1/3</b> • P(D) = <b>1/6</b>.</div><span class='ans-box'>P(A) = 1/3 • P(D) = 1/6</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q19!</b> Count faces, not unique letters!",
        practice: { q: "Find P(a consonant) on this letter die.", ans: "{B, C, D} ⇒ 3/6 = <b>1/2</b>." },
        steps: [{ badge: "2 A's, 1 D", html: "1/3 and 1/6" }]
      },
      {
        id: "c14_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. A jar contains 24 marbles, some green and others blue. If P(green) = 2/3, find the number of blue marbles in the jar.",
        ans: "<div class='step-line'>Number of green = (2/3) × 24 = <b>16</b>.<br>Number of blue = 24 - 16 = <b>8 marbles</b>.</div><span class='ans-box'>8 blue marbles</span>",
        teacherNote: "Shortcut: P(blue) = 1 - 2/3 = 1/3 ⇒ (1/3) × 24 = 8!",
        practice: { q: "If a bag has 5 red and x blue balls with P(blue) = 2 × P(red), find x.", ans: "x = 2 × 5 = <b>10 blue balls</b>." },
        steps: [{ badge: "P(blue)=1/3", html: "24/3 = <b>8 blue</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c14_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. One card is drawn from a well-shuffled deck of 52 cards. Find P(king of red colour), P(face card), P(red face card), P(jack of hearts), P(spade), and P(queen of diamonds).",
        ans: "<div class='step-line'>Total = 52.<br>• Red king (♥K, ♦K): 2/52 = <b>1/26</b><br>• Face card (4K+4Q+4J): 12/52 = <b>3/13</b><br>• Red face card: 6/52 = <b>3/26</b><br>• Jack of hearts: <b>1/52</b><br>• Spade: 13/52 = <b>1/4</b><br>• Queen of diamonds: <b>1/52</b></div><span class='ans-box'>1/26 • 3/13 • 3/26 • 1/52 • 1/4 • 1/52</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q14 — CLASSIC CARD SUITE!</b> Know the 52-card tree by heart for guaranteed full marks.",
        practice: { q: "Find P(neither a king nor a queen).", ans: "(52 - 8)/52 = 44/52 = <b>11/13</b>." },
        steps: [{ badge: "Count Cards", html: "2, 12, 6, 1, 13, 1 out of 52" }]
      },
      {
        id: "c14_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. Five cards — ten, jack, queen, king, and ace of diamonds — are shuffled face down. One card is picked. (i) Find P(queen). (ii) If the queen is drawn and PUT ASIDE, find P(second card is an ace) and P(second card is a queen).",
        ans: "<div class='step-line'><b>(i)</b> Total = 5 ⇒ P(queen) = <b>1/5</b>.</div><div class='step-line'><b>(ii)</b> Remaining = 4 cards {10, J, K, A} (no queen!).<br>P(ace) = <b>1/4</b> • P(queen) = 0/4 = <b>0</b>.</div><span class='ans-box'>(i) 1/5 • (ii) Ace: 1/4, Queen: 0</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q15!</b> 'Put aside' reduces total from 5 → 4 AND removes the queen completely!",
        practice: { q: "In part (ii), what is P(a face card)?", ans: "{J, K} ⇒ 2/4 = <b>1/2</b>." },
        steps: [{ badge: "5 → 4 Cards", html: "1/5; then 1/4 and 0" }]
      },
      {
        id: "c14_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. Three unbiased coins are tossed together (Hanif's game). Find P(all heads or all tails), P(at least 2 heads), P(exactly 2 tails), and P(Hanif loses if he wins only on 3H or 3T).",
        ans: "<div class='step-line'>Total = 2³ = 8: {HHH, HHT, HTH, THH, HTT, THT, TTH, TTT}.</div><div class='step-line'>• 3H or 3T {HHH, TTT}: 2/8 = <b>1/4</b>.<br>• At least 2H {HHH, HHT, HTH, THH}: 4/8 = <b>1/2</b>.<br>• Exactly 2T {HTT, THT, TTH}: <b>3/8</b>.<br>• Hanif loses: 1 - 1/4 = <b>3/4</b>.</div><span class='ans-box'>1/4 • 1/2 • 3/8 • 3/4</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q23!</b> Always write out all 8 triples cleanly in 2 rows (4 with ≥2H, 4 with ≥2T)!",
        practice: { q: "Find P(at least one head) for 3 coins.", ans: "1 - P(TTT) = 1 - 1/8 = <b>7/8</b>." },
        steps: [{ badge: "8 Outcomes", html: "1/4, 1/2, 3/8, 3/4" }]
      },
      {
        id: "c14_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. A die is thrown twice. What is the probability that (i) 5 will NOT come up either time, (ii) 5 will come up at least once?",
        ans: "<div class='step-line'>Total = 36.<br><b>(ii)</b> Pairs containing at least one 5: row 5 (6 pairs) + col 5 (5 new pairs) = <b>11</b> outcomes.<br>P(at least one 5) = <b>11/36</b>.</div><div class='step-line'><b>(i)</b> P(no 5 either time) = 1 - 11/36 = <b>25/36</b>.</div><span class='ans-box'>(i) 25/36 • (ii) 11/36</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q24!</b> Don't double-count (5, 5)! 6 + 6 - 1 = <b>11</b> (check: 5×5 = 25 have no 5!).",
        practice: { q: "What is P(6 comes up at least once) in two throws?", ans: "Same symmetry: <b>11/36</b>." },
        steps: [{ badge: "11 Pairs", html: "At least one 5 = 11/36" }, { badge: "Complement", html: "No 5 = <b>25/36</b>" }]
      },
      {
        id: "c14_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Two dice are thrown simultaneously. Find the probability of getting (i) sum = 8, (ii) sum = 13, (iii) sum ≤ 12.",
        ans: "<div class='step-line'>Total = 36.<br>(i) Sum 8: {(2,6),(3,5),(4,4),(5,3),(6,2)} → <b>5/36</b>.<br>(ii) Sum 13: impossible (max sum is 12) → <b>0</b>.<br>(iii) Sum ≤ 12: every outcome → 36/36 = <b>1</b>.</div><span class='ans-box'>5/36 • 0 • 1</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q22!</b> Quick triangle pattern for 2-dice sums: sum 2→1, 3→2, 4→3, 5→4, 6→5, 7→6, 8→5, 9→4, 10→3, 11→2, 12→1!",
        practice: { q: "Find P(sum = 7) and P(sum = 10).", ans: "6/36 = <b>1/6</b>; 3/36 = <b>1/12</b>." },
        steps: [{ badge: "Sum Counts", html: "5/36, 0, 1" }]
      },
      {
        id: "c14_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. What is the probability that a LEAP year selected at random contains 53 Sundays?",
        ans: "<div class='step-line'>A leap year has <b>366 days</b> = 52 full weeks (364 days) + <b>2 consecutive extra days</b>.</div><div class='step-line'>7 equally likely pairs: (Sun,Mon), (Mon,Tue), (Tue,Wed), (Wed,Thu), (Thu,Fri), (Fri,Sat), (Sat,Sun).<br>Pairs containing Sunday: <b>2</b> ⇒ P = <b>2/7</b>.</div><span class='ans-box'>2/7</span>",
        teacherNote: "Classic contrast: non-leap year = 1/7; leap year = 2/7!",
        practice: { q: "Find P(a leap year has 53 Sundays AND 53 Mondays).", ans: "Only (Sun, Mon) ⇒ <b>1/7</b>!" },
        steps: [{ badge: "2 Extra Days", html: "2/7 pairs contain Sun" }]
      },
      {
        id: "c14_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. A die is dropped at random on a rectangular region of size 3 m × 2 m containing a circular target of diameter 1 m. Find the probability it lands inside the circle (leave in π).",
        ans: "<div class='step-line'>Area of rectangle = 3 × 2 = <b>6 m²</b>.<br>Circle radius = 1/2 m ⇒ Area = π(1/2)² = <b>π/4 m²</b>.</div><div class='step-line'>P(inside circle) = (π/4) / 6 = <b>π / 24</b> (≈ 0.131).</div><span class='ans-box'>π / 24</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q20 (Optional)!</b> Geometric probability = Target Area / Total Area!",
        practice: { q: "Find P(lands outside the circle).", ans: "<b>1 - π/24</b>." },
        steps: [{ badge: "Area Ratio", html: "(π/4) / 6 = <b>π/24</b>" }]
      },
      {
        id: "c14_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. All kings, queens, and aces are removed from a 52-card deck. One card is drawn from the remaining cards. Find P(black face card), P(red card), and P(black card).",
        ans: "<div class='step-line'>Removed: 4K + 4Q + 4A = 12 cards ⇒ remaining = <b>40 cards</b>.<br>• Black face cards left = 2 black Jacks only ⇒ 2/40 = <b>1/20</b>.<br>• Red cards left = 26 - 6 = 20 ⇒ 20/40 = <b>1/2</b>.<br>• Black cards left = 26 - 6 = 20 ⇒ 20/40 = <b>1/2</b>.</div><span class='ans-box'>1/20 • 1/2 • 1/2</span>",
        teacherNote: "Super common board twist! Subtract removed cards from BOTH suit and total!",
        practice: { q: "Find P(a heart) from the remaining 40 cards.", ans: "(13 - 3)/40 = 10/40 = <b>1/4</b>." },
        steps: [{ badge: "40 Cards Left", html: "2/40, 20/40, 20/40" }]
      },
      {
        id: "c14_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. A bag contains 12 balls out of which x are white. (i) If one ball is drawn, find P(white). (ii) If 6 more white balls are put in the bag, P(white) becomes double that in (i). Find x.",
        ans: "<div class='step-line'><b>(i)</b> P₁ = <b>x / 12</b>.</div><div class='step-line'><b>(ii)</b> Now total = 18, white = x + 6 ⇒ P₂ = (x + 6) / 18.<br>Given P₂ = 2P₁: (x + 6)/18 = 2(x/12) = x/6.<br>Multiply by 18: x + 6 = 3x ⇒ 2x = 6 ⇒ <b>x = 3</b>!</div><span class='ans-box'>(i) x/12 • (ii) x = 3</span>",
        teacherNote: "<b>NCERT Optional classic!</b> Verify: 3/12 = 1/4; add 6 white → 9/18 = 1/2 (exact double ✓!).",
        practice: { q: "How many white balls are in the bag after adding 6 more?", ans: "3 + 6 = <b>9</b>." },
        steps: [{ badge: "Set P₂ = 2P₁", html: "x + 6 = 3x ⇒ <b>x = 3</b>" }]
      },
      {
        id: "c14_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. A jar contains 54 marbles (blue, green, white). P(blue) = 1/3 and P(green) = 4/9. Find the number of white marbles.",
        ans: "<div class='step-line'>P(white) = 1 - (1/3 + 4/9) = 1 - (3/9 + 4/9) = 1 - 7/9 = <b>2/9</b>.</div><div class='step-line'>White marbles = (2/9) × 54 = 2 × 6 = <b>12 marbles</b>.</div><span class='ans-box'>12 white marbles</span>",
        teacherNote: "Check all counts: blue = 18, green = 24, white = 12 → 18 + 24 + 12 = 54 ✓!",
        practice: { q: "Find the number of blue and green marbles.", ans: "Blue: <b>18</b>; Green: <b>24</b>." },
        steps: [{ badge: "P(white)=2/9", html: "(2/9)×54 = <b>12</b>" }]
      },

      /* ==================== PART D – 4 MARK SCENARIOS & CASE STUDY (10) ==================== */
      {
        id: "c14_q31", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (2 Dice)", level: "both",
        q: "Q31. Two fair dice (one blue, one grey) are thrown together. Find P that:<br>(i) sum of numbers is 9.<br>(ii) sum is at least 10.<br>(iii) product of numbers is even.<br>(iv) difference of numbers is 2.",
        ans: "<div class='step-line'>Total = 36.<br><b>(i)</b> Sum 9: {(3,6),(4,5),(5,4),(6,3)} → 4/36 = <b>1/9</b>.<br><b>(ii)</b> Sum ≥ 10 (10,11,12): 3+2+1 = 6 → 6/36 = <b>1/6</b>.<br><b>(iii)</b> Product even = 1 - P(both odd) = 1 - (9/36) = 27/36 = <b>3/4</b>!<br><b>(iv)</b> |a - b| = 2: {(1,3),(2,4),(3,5),(4,6),(3,1),(4,2),(5,3),(6,4)} → 8/36 = <b>2/9</b>.</div><span class='ans-box'>1/9 • 1/6 • 3/4 • 2/9</span>",
        teacherNote: "For (iii), 'product is even' uses the complement trick: product is ODD only when BOTH dice are odd (3×3 = 9 ways) ⇒ 1 - 9/36 = 3/4!",
        practice: { q: "Find P(product of two dice is a prime number).", ans: "{(1,2),(2,1),(1,3),(3,1),(1,5),(5,1)} ⇒ 6/36 = <b>1/6</b>." },
        steps: [{ badge: "4 Events", html: "4/36, 6/36, 27/36, 8/36" }]
      },
      {
        id: "c14_q32", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (Cards)", level: "both",
        q: "Q32. From a 52-card deck, all black face cards are removed. A card is drawn from the remaining deck. Find:<br>(i) P(black card)<br>(ii) P(face card)<br>(iii) P(red king)<br>(iv) P(neither red nor queen).",
        ans: "<div class='step-line'>Black face cards removed = 6 (♠K,Q,J &amp; ♣K,Q,J) ⇒ remaining = <b>46 cards</b>.</div><div class='step-line'><b>(i)</b> Black left = 26 - 6 = 20 ⇒ 20/46 = <b>10/23</b>.<br><b>(ii)</b> Face left = 6 red face cards ⇒ 6/46 = <b>3/23</b>.<br><b>(iii)</b> Red kings = 2 ⇒ 2/46 = <b>1/23</b>.<br><b>(iv)</b> Not red &amp; not queen = remaining black cards (no black Q is left!) = 20/46 = <b>10/23</b>!</div><span class='ans-box'>10/23 • 3/23 • 1/23 • 10/23</span>",
        teacherNote: "Clever check on (iv): since all black queens were ALREADY removed, 'neither red nor queen' is just all 20 remaining black cards!",
        practice: { q: "How many aces remain in the 46-card deck?", ans: "All <b>4 aces</b> (Aces are not face cards!)." },
        steps: [{ badge: "46 Left", html: "10/23, 3/23, 1/23, 10/23" }]
      },
      {
        id: "c14_q33", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q33. A carton has 100 shirts: 88 good, 8 minor defects, 4 major defects. Jimmy accepts only good shirts; Sujatha rejects only major-defect shirts. One shirt is picked at random.<br>(i) P(acceptable to Jimmy).<br>(ii) P(acceptable to Sujatha).<br>(iii) P(rejected by Jimmy).",
        ans: "<div class='step-line'><b>(i)</b> Good = 88 ⇒ 88/100 = <b>0.88 (22/25)</b>.<br><b>(ii)</b> Not major = 88 + 8 = 96 ⇒ 96/100 = <b>0.96 (24/25)</b>.<br><b>(iii)</b> 1 - 0.88 = <b>0.12 (3/25)</b>.</div><span class='ans-box'>0.88 • 0.96 • 0.12</span>",
        teacherNote: "<b>NCERT Example 10!</b> Always read carefully who rejects which defect category!",
        practice: { q: "Find P(rejected by Sujatha).", ans: "4/100 = <b>0.04 (1/25)</b>." },
        steps: [{ badge: "Total = 100", html: "0.88, 0.96, 0.12" }]
      },
      {
        id: "c14_q34", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q34. A school carnival wheel has numbers 1 to 50 painted on equal sectors.<br>(i) P(multiple of 5).<br>(ii) P(prime number less than 20).<br>(iii) P(divisible by 3 AND 4).<br>(iv) P(perfect cube).",
        ans: "<div class='step-line'>Total = 50.<br><b>(i)</b> Mult of 5 (5..50): 10 ⇒ 10/50 = <b>1/5</b>.<br><b>(ii)</b> Primes &lt;20 {2,3,5,7,11,13,17,19}: 8 ⇒ 8/50 = <b>4/25</b>.<br><b>(iii)</b> Div by LCM(3,4)=12 {12,24,36,48}: 4 ⇒ 4/50 = <b>2/25</b>.<br><b>(iv)</b> Perfect cubes {1, 8, 27}: 3 ⇒ <b>3/50</b>.</div><span class='ans-box'>1/5 • 4/25 • 2/25 • 3/50</span>",
        teacherNote: "Don't forget <b>1³ = 1</b> is a perfect cube AND 'divisible by 3 AND 4' means divisible by 12!",
        practice: { q: "Find P(number is a multiple of 3 OR 4) from 1 to 50.", ans: "16 + 12 - 4 = 24 ⇒ 24/50 = <b>12/25</b>." },
        steps: [{ badge: "Total = 50", html: "10, 8, 4, 3 out of 50" }]
      },
      {
        id: "c14_q35", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (Number Cards)", level: "both",
        q: "Q35. Cards marked with numbers 6 to 70 are placed in a box (both 6 and 70 included). Find:<br>(i) Total number of cards.<br>(ii) P(a one-digit number).<br>(iii) P(a number divisible by 5).<br>(iv) P(an odd number less than 30).",
        ans: "<div class='step-line'><b>(i)</b> Inclusive count: 70 - 6 + 1 = <b>65 cards</b> (NOT 64!).</div><div class='step-line'><b>(ii)</b> One-digit {6, 7, 8, 9}: <b>4/65</b>.<br><b>(iii)</b> Mult of 5 (10,15,...,70): 13 ⇒ 13/65 = <b>1/5</b>.<br><b>(iv)</b> Odd &lt;30 (7,9,...,29): 12 ⇒ <b>12/65</b>.</div><span class='ans-box'>65 cards • 4/65 • 1/5 • 12/65</span>",
        teacherNote: "<b>#1 Counting Trap:</b> from a to b inclusive, total count = <b>b - a + 1</b>!",
        practice: { q: "Count integers from 13 to 60 inclusive.", ans: "60 - 13 + 1 = <b>48</b>." },
        steps: [{ badge: "70-6+1 = 65", html: "4/65, 13/65, 12/65" }]
      },
      {
        id: "c14_q36", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q36. Two customers Shyam and Ekta visit a shop during the same week (Tuesday to Saturday — 5 days). Each is equally likely to visit any day. Find P that both visit on (i) the same day, (ii) consecutive days, (iii) different days.",
        ans: "<div class='step-line'>Total ordered pairs = 5 × 5 = <b>25</b>.</div><div class='step-line'><b>(i)</b> Same day {(T,T),(W,W),(Th,Th),(F,F),(S,S)}: 5/25 = <b>1/5</b>.<br><b>(ii)</b> Consecutive (4 forward + 4 backward): 8 ⇒ <b>8/25</b>.<br><b>(iii)</b> Different days: 1 - 1/5 = <b>4/5</b>.</div><span class='ans-box'>1/5 • 8/25 • 4/5</span>",
        teacherNote: "<b>NCERT Optional Ex Q1!</b> Remember BOTH directions count for consecutive days: (Tue, Wed) AND (Wed, Tue)!",
        practice: { q: "Check 4 forward pairs: (T,W), (W,Th), (Th,F), (F,S). Doubled = ?", ans: "<b>8 pairs</b> ⇒ 8/25 ✓." },
        steps: [{ badge: "5×5 = 25", html: "5/25, 8/25, 20/25" }]
      },
      {
        id: "c14_q37", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (Reasoning)", level: "both",
        q: "Q37. A student argues: 'Two dice sum can be 2, 3, 4, ..., 12 (11 outcomes), so P(sum = 2) = 1/11.' Explain clearly whether this argument is correct and find the true probabilities for sum = 2 and sum = 7.",
        ans: "<div class='step-line'><b>INCORRECT!</b> The 11 sums are <b>NOT equally likely</b> — e.g. sum 7 happens 6 ways while sum 2 happens only 1 way.</div><div class='step-line'>Out of 36 equally likely ordered pairs:<br>P(sum = 2) = <b>1/36</b> • P(sum = 7) = 6/36 = <b>1/6</b>.</div><span class='ans-box'>Incorrect • P(2) = 1/36 • P(7) = 1/6</span>",
        teacherNote: "<b>NCERT Ex 14.1 Q25!</b> Always check if outcomes are 'equally likely' before writing 1/n!",
        practice: { q: "Which sum has the highest probability when two dice are thrown?", ans: "<b>Sum = 7</b> (6/36 = 1/6)." },
        steps: [{ badge: "Not Equally Likely", html: "1/36 vs 6/36 = 1/6" }]
      },
      {
        id: "c14_q38", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (Geometric)", level: "both",
        q: "Q38. A dartboard consists of a square of side 14 cm with an inscribed circle touching all four sides (π = 22/7). A dart hits the square randomly. Find (i) P(hits inside circle), (ii) P(hits outside circle, in the 4 corners).",
        ans: "<div class='step-line'>Square area = 14² = <b>196 cm²</b>.<br>Inscribed circle radius = 7 cm ⇒ Area = (22/7)(49) = <b>154 cm²</b>.</div><div class='step-line'><b>(i)</b> P(circle) = 154 / 196 = <b>11/14</b> (≈ 78.6%).<br><b>(ii)</b> P(corners) = 1 - 11/14 = <b>3/14</b> (≈ 21.4%).</div><span class='ans-box'>Circle: 11/14 • Corners: 3/14</span>",
        teacherNote: "Fun constant: a circle inside its bounding square ALWAYS covers π/4 = 11/14 ≈ 78.6% of the square regardless of size!",
        practice: { q: "If square side were 28 cm, what is P(dart hits inside circle)?", ans: "Still <b>11/14</b> (radius cancels!)." },
        steps: [{ badge: "154/196", html: "11/14 and 3/14" }]
      },
      {
        id: "c14_q39", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (Bags & Algebra)", level: "standard",
        q: "Q39. A bag contains 15 white and some black balls. If the probability of drawing a black ball is thrice that of drawing a white ball, find the number of black balls.",
        ans: "<div class='step-line'>Let black balls = b; total = 15 + b.<br>P(black) = 3 × P(white) ⇒ b/(15 + b) = 3 × 15/(15 + b).</div><div class='step-line'>Cancel denominator (15 + b): <b>b = 45 black balls</b>!</div><span class='ans-box'>45 black balls</span>",
        teacherNote: "Easy sanity check: 45 is 3×15, so P(black) = 45/60 = 3/4 and P(white) = 15/60 = 1/4 ✓!",
        practice: { q: "Find total balls in the bag.", ans: "15 + 45 = <b>60 balls</b>." },
        steps: [{ badge: "Cancel Denom", html: "b = 3 × 15 = <b>45</b>" }]
      },
      {
        id: "c14_q40", part: "PART D – 4 MARK SCENARIOS & CASE STUDY", marks: 4, type: "4 Marks (3 Coins)", level: "both",
        q: "Q40. Three coins are tossed simultaneously. Find (i) P(at most 2 heads), (ii) P(exactly 1 tail), (iii) P(no head), (iv) P(alternating H and T).",
        ans: "<div class='step-line'>Total = 8.<br><b>(i)</b> At most 2H = 1 - P(HHH) = <b>7/8</b>.<br><b>(ii)</b> Exactly 1T {HHT, HTH, THH}: <b>3/8</b>.<br><b>(iii)</b> No head {TTT}: <b>1/8</b>.<br><b>(iv)</b> Alternating {HTH, THT}: 2/8 = <b>1/4</b>.</div><span class='ans-box'>7/8 • 3/8 • 1/8 • 1/4</span>",
        teacherNote: "Notice (i) uses complement immediately: everything except HHH!",
        practice: { q: "Find P(more heads than tails) for 3 coins.", ans: "4/8 = <b>1/2</b> (symmetry!)." },
        steps: [{ badge: "8 Outcomes", html: "7/8, 3/8, 1/8, 1/4" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c14_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. Two dice are numbered differently: Die A has faces {1, 2, 2, 3, 3, 6} and Die B has faces {1, 2, 3, 4, 5, 6}. Both are thrown and their scores added. Find P(total sum = 6), P(total sum is odd), and P(total sum = 12).",
        ans: "<div class='step-line'>Total = 6 × 6 = 36.<br>• <b>Sum = 6:</b> (1,5), (2,4)×2, (3,3)×2 → <b>5/36</b>.<br>• <b>Sum = odd:</b> Die A has 3 even (2,2,6) &amp; 3 odd (1,3,3); Die B has 3 even &amp; 3 odd ⇒ P(odd) = (3×3 + 3×3)/36 = 18/36 = <b>1/2</b>.<br>• <b>Sum = 12:</b> (6,6) only → <b>1/36</b>.</div><span class='ans-box'>5/36 • 1/2 • 1/36</span>",
        teacherNote: "Count repeated faces carefully: both '2's and both '3's on Die A produce separate pairs!",
        practice: { q: "Find P(total sum = 2) with these two dice.", ans: "Only (1, 1) ⇒ <b>1/36</b>." },
        steps: [{ badge: "Count Repeats", html: "5/36, 18/36, 1/36" }]
      },
      {
        id: "c14_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. What is the probability that a randomly selected integer from 1 to 100 is divisible by 2 OR 3 (or both)?",
        ans: "<div class='step-line'>Mult of 2 (1..100): 50 • Mult of 3: 33 • Mult of LCM(2,3)=6: <b>16</b>.<br>Inclusion–Exclusion: 50 + 33 - 16 = <b>67 numbers</b>.</div><div class='step-line'>P = <b>67/100 (0.67)</b>.</div><span class='ans-box'>67/100 (0.67)</span>",
        teacherNote: "<b>Always subtract the overlap (LCM)!</b> Without subtracting 16 multiples of 6, they get double-counted.",
        practice: { q: "Find P(neither divisible by 2 nor by 3) from 1 to 100.", ans: "1 - 67/100 = <b>33/100</b>." },
        steps: [{ badge: "50 + 33 - 16", html: "<b>67/100</b>" }]
      },
      {
        id: "c14_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. A box has 4 red, 6 blue, and x yellow balls. If P(yellow) = 1/3, find x and also P(blue after drawing and keeping 1 yellow ball).",
        ans: "<div class='step-line'>x / (10 + x) = 1/3 ⇒ 3x = 10 + x ⇒ 2x = 10 ⇒ <b>x = 5 yellow balls</b> (total = 15).</div><div class='step-line'>After keeping 1 yellow ball: total = <b>14</b>, blue = 6 ⇒ P(blue) = 6/14 = <b>3/7</b>.</div><span class='ans-box'>x = 5 • P(blue) = 3/7</span>",
        teacherNote: "Two crisp steps: solve x first (5), then adjust denominator (15 → 14)!",
        practice: { q: "Check P(yellow) with x = 5.", ans: "5 / 15 = <b>1/3 ✓</b>." },
        steps: [{ badge: "Solve x", html: "x = 5 (total 15)" }, { badge: "Keep 1 Yellow", html: "6/14 = <b>3/7</b>" }]
      },
      {
        id: "c14_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. A number x is chosen at random from {-3, -2, -1, 0, 1, 2, 3}. Find the probability that |x| &lt; 2 and the probability that x² ≤ 4.",
        ans: "<div class='step-line'>Total = 7.<br>• |x| &lt; 2: {-1, 0, 1} → <b>3/7</b>.<br>• x² ≤ 4: {-2, -1, 0, 1, 2} → <b>5/7</b>.</div><span class='ans-box'>|x|&lt;2: 3/7 • x²≤4: 5/7</span>",
        teacherNote: "Squaring negative numbers gives positives: (-2)² = 4 ≤ 4, (-3)² = 9 &gt; 4!",
        practice: { q: "Find P(x² &lt; 1) from the same set.", ans: "Only {0} ⇒ <b>1/7</b>." },
        steps: [{ badge: "List Values", html: "3/7 and 5/7" }]
      },
      {
        id: "c14_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> The probability of drawing an Ace from a 52-card deck is 1/13.<br><b>Reason (R):</b> Aces are face cards, and there are 4 face cards in a deck.",
        ans: "<div class='step-line'>P(Ace) = 4/52 = 1/13 ⇒ A is <b>TRUE</b>.<br>R is <b>FALSE</b>! (Aces are NOT face cards, and there are 12 face cards: 4K, 4Q, 4J.)</div><span class='ans-box'>A is true, but R is false.</span>",
        teacherNote: "Classic Assertion–Reason trap — ALWAYS verify BOTH statements independently before picking the option!",
        practice: { q: "How many non-face cards are in a standard 52-card deck?", ans: "52 - 12 = <b>40 cards</b> (includes Aces!)." },
        steps: [{ badge: "Check A & R", html: "A true (4/52); R false (12 face cards)." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c14_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. One card is drawn at random from a well-shuffled standard deck of 52 playing cards. Find the probability of drawing:<br>(i) a red non-face card,<br>(ii) a black card that is either a king or an ace,<br>(iii) a card numbered 2 to 6 (inclusive) of any suit,<br>(iv) neither a spade nor a face card,<br>(v) a diamond that is NOT a number card.",
        ans: "<div class='step-line'><b>Total equally likely outcomes = 52</b> (26 Red + 26 Black; 4 suits × 13; 12 Face cards = 4K + 4Q + 4J; 4 Aces; 36 number cards).</div><div class='step-line'><b>(i) Red non-face card:</b><br>Red = 26; Red face cards = 6 (♥K,Q,J &amp; ♦K,Q,J).<br>Favourable = 26 - 6 = <b>20</b> ⇒ P = 20/52 = <b>5/13</b>.</div><div class='step-line'><b>(ii) Black king or black ace:</b><br>2 black kings (♠K, ♣K) + 2 black aces (♠A, ♣A) = <b>4</b> ⇒ P = 4/52 = <b>1/13</b>.</div><div class='step-line'><b>(iii) Numbered 2 to 6 inclusive:</b><br>5 ranks {2, 3, 4, 5, 6} × 4 suits = <b>20</b> ⇒ P = 20/52 = <b>5/13</b>.</div><div class='step-line'><b>(iv) Neither a spade nor a face card:</b><br>Spades = 13; Face cards = 12; Overlap (spade face cards) = <b>3</b> (♠K, ♠Q, ♠J).<br>Excluded = 13 + 12 - 3 = 22 ⇒ Favourable = 52 - 22 = <b>30</b> ⇒ P = 30/52 = <b>15/26</b>.</div><div class='step-line'><b>(v) Diamond that is NOT a number card:</b><br>Non-number diamonds = {♦A, ♦J, ♦Q, ♦K} = <b>4</b> ⇒ P = 4/52 = <b>1/13</b>.</div><span class='ans-box'>(i) 5/13 • (ii) 1/13 • (iii) 5/13 • (iv) 15/26 • (v) 1/13</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 480 280' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='52 playing cards breakdown chart showing 26 red cards (13 hearts, 13 diamonds), 26 black cards (13 spades, 13 clubs), 12 face cards, 4 aces, and 36 number cards'><rect x='2' y='2' width='476' height='276' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='240' y='23' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a' text-anchor='middle'>Standard Deck of 52 Playing Cards (Complete Map)</text><line x1='240' y1='64' x2='128' y2='86' stroke='#b91c1c' stroke-width='2'/><line x1='240' y1='64' x2='352' y2='86' stroke='#0f172a' stroke-width='2'/><line x1='128' y1='114' x2='73' y2='136' stroke='#b91c1c' stroke-width='1.8'/><line x1='128' y1='114' x2='183' y2='136' stroke='#b91c1c' stroke-width='1.8'/><line x1='352' y1='114' x2='297' y2='136' stroke='#0f172a' stroke-width='1.8'/><line x1='352' y1='114' x2='407' y2='136' stroke='#0f172a' stroke-width='1.8'/><rect x='155' y='34' width='170' height='30' rx='8' fill='#0f172a'/><text x='240' y='53' font-family='system-ui,sans-serif' font-size='12' font-weight='800' fill='#fef08a' text-anchor='middle'>52 Playing Cards</text><rect x='40' y='86' width='176' height='28' rx='7' fill='#fee2e2' stroke='#b91c1c' stroke-width='1.8'/><text x='128' y='104' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#991b1b' text-anchor='middle'>Red Cards = 26</text><rect x='264' y='86' width='176' height='28' rx='7' fill='#e2e8f0' stroke='#0f172a' stroke-width='1.8'/><text x='352' y='104' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a' text-anchor='middle'>Black Cards = 26</text><rect x='24' y='136' width='98' height='68' rx='8' fill='#fff1f2' stroke='#b91c1c' stroke-width='1.6'/><text x='73' y='157' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#b91c1c' text-anchor='middle'>♥ Hearts</text><text x='73' y='173' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>13 cards</text><text x='73' y='188' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#475569' text-anchor='middle'>A • 2–10</text><text x='73' y='199' font-family='system-ui,sans-serif' font-size='9.5' font-weight='800' fill='#9a3412' text-anchor='middle'>J, Q, K (3 face)</text><rect x='134' y='136' width='98' height='68' rx='8' fill='#fff1f2' stroke='#b91c1c' stroke-width='1.6'/><text x='183' y='157' font-family='system-ui,sans-serif' font-size='12.5' font-weight='800' fill='#b91c1c' text-anchor='middle'>♦ Diamonds</text><text x='183' y='173' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>13 cards</text><text x='183' y='188' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#475569' text-anchor='middle'>A • 2–10</text><text x='183' y='199' font-family='system-ui,sans-serif' font-size='9.5' font-weight='800' fill='#9a3412' text-anchor='middle'>J, Q, K (3 face)</text><rect x='248' y='136' width='98' height='68' rx='8' fill='#f1f5f9' stroke='#0f172a' stroke-width='1.6'/><text x='297' y='157' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a' text-anchor='middle'>♠ Spades</text><text x='297' y='173' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>13 cards</text><text x='297' y='188' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#475569' text-anchor='middle'>A • 2–10</text><text x='297' y='199' font-family='system-ui,sans-serif' font-size='9.5' font-weight='800' fill='#9a3412' text-anchor='middle'>J, Q, K (3 face)</text><rect x='358' y='136' width='98' height='68' rx='8' fill='#f1f5f9' stroke='#0f172a' stroke-width='1.6'/><text x='407' y='157' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a' text-anchor='middle'>♣ Clubs</text><text x='407' y='173' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>13 cards</text><text x='407' y='188' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#475569' text-anchor='middle'>A • 2–10</text><text x='407' y='199' font-family='system-ui,sans-serif' font-size='9.5' font-weight='800' fill='#9a3412' text-anchor='middle'>J, Q, K (3 face)</text><rect x='24' y='220' width='140' height='44' rx='8' fill='#fef3c7' stroke='#b45309' stroke-width='1.5'/><text x='94' y='238' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#92400e' text-anchor='middle'>Face Cards = 12</text><text x='94' y='254' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#78350f' text-anchor='middle'>4 Kings + 4 Q + 4 J</text><rect x='174' y='220' width='132' height='44' rx='8' fill='#e0f2fe' stroke='#0369a1' stroke-width='1.5'/><text x='240' y='238' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0c4a6e' text-anchor='middle'>Aces = 4</text><text x='240' y='254' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#075985' text-anchor='middle'>NOT face cards!</text><rect x='316' y='220' width='140' height='44' rx='8' fill='#dcfce7' stroke='#15803d' stroke-width='1.5'/><text x='386' y='238' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#14532d' text-anchor='middle'>Number Cards = 36</text><text x='386' y='254' font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#166534' text-anchor='middle'>Ranks 2–10 × 4 suits</text></svg><div class='diagram-cap'>Check: 12 (face) + 4 (aces) + 36 (number cards) = 52 total cards.</div></div>",
        teacherNote: "<b>Two Top Board Traps in One Question:</b> (1) Ace is NOT a face card (only 12 face cards exist), and (2) in part (iv), never subtract 13 + 12 = 25 without adding back the <b>3 spade face cards</b> you double-subtracted!",
        practice: { q: "From a standard 52-card deck, find P(black non-face card) and P(neither a heart nor a king).", ans: "Black non-face: (26 - 6)/52 = 20/52 = <b>5/13</b> • Neither heart nor king: 52 - (13 + 4 - 1) = 36/52 = <b>9/13</b>." },
        steps: [
          {
            badge: "Step 1: Parts (i), (ii) & (iii)",
            html: "<div class='bb-factor-box'><b>(i) Red non-face:</b> 26 - 6 = 20 ⇒ 20/52 = <span class='bb-ans-pill'>5/13</span><br><b>(ii) Black K or A:</b> 2 + 2 = 4 ⇒ 4/52 = <span class='bb-ans-pill'>1/13</span><br><b>(iii) Ranks 2–6 (all suits):</b> 5 × 4 = 20 ⇒ 20/52 = <span class='bb-ans-pill'>5/13</span></div>",
            note: "Reduce every fraction to lowest terms! Dividing 20/52 by 4 gives 5/13 immediately.",
            speech: "First count cleanly out of 52 cards. For part 1, subtract the 6 red face cards from 26 red cards to get 20, so probability is 20 by 52, or 5 by 13. For part 2, there are 2 black kings and 2 black aces, giving 4 by 52, or 1 by 13. For part 3, five ranks from 2 to 6 across 4 suits give 20 cards, again 5 by 13."
          },
          {
            badge: "Step 2: Part (iv) — Avoid Double-Counting!",
            html: "<div class='bb-factor-box'>Spades = <b>13</b> • Face cards = <b>12</b><br>Overlap (♠K, ♠Q, ♠J) = <b>3</b><br>Excluded = 13 + 12 - 3 = <b>22</b><br>Favourable = 52 - 22 = 30 ⇒ 30/52 = <span class='bb-ans-pill'>15/26</span></div>",
            note: "Check directly: 39 non-spade cards minus 9 non-spade face cards (hearts, diamonds, clubs) = 30 cards ✓!",
            speech: "For part 4, count spades plus face cards carefully: 13 plus 12 minus the 3 overlapping spade face cards equals 22 excluded cards. That leaves 52 minus 22, equal to 30 favourable cards. Reducing 30 by 52 gives 15 by 26."
          },
          {
            badge: "Step 3: Part (v) — Non-Number Diamonds",
            html: "<div class='bb-factor-box'>Diamond suit (13) = 9 number (2–10) + <b>4 non-number</b><br>{♦A, ♦J, ♦Q, ♦K} ⇒ 4/52 = <span class='bb-ans-pill'>1/13</span></div><div class='bb-sub-ans'>Final: 5/13 • 1/13 • 5/13 • 15/26 • 1/13</div>",
            note: "Don't forget Ace (♦A)! Ace is neither a number card nor a face card.",
            speech: "Finally, in the 13 diamonds, 9 are numbered 2 to 10, and the remaining 4 are the Ace, Jack, Queen, and King. So the probability is 4 by 52, which reduces to 1 by 13."
          }
        ]
      },
      {
        id: "c14_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. In a school board-game competition, two fair dice (one red, one blue) are thrown simultaneously and ordered pairs (a, b) are recorded (36 equally likely outcomes). Find the probability of getting:<br>(i) a sum of 7 (highlighted in the 6×6 grid below),<br>(ii) a sum that is a prime number,<br>(iii) a sum that is a multiple of 3,<br>(iv) a prime number on BOTH dice,<br>(v) a sum less than 6 OR a doublet.",
        ans: "<div class='step-line'><b>Total equally likely ordered pairs = 6 × 6 = 36.</b></div><div class='step-line'><b>(i) Sum = 7:</b> {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)} → 6 pairs ⇒ 6/36 = <b>1/6</b>.</div><div class='step-line'><b>(ii) Prime sum {2, 3, 5, 7, 11}:</b><br>Counts: 1 (sum 2) + 2 (sum 3) + 4 (sum 5) + 6 (sum 7) + 2 (sum 11) = <b>15</b> ⇒ 15/36 = <b>5/12</b>.</div><div class='step-line'><b>(iii) Sum is a multiple of 3 {3, 6, 9, 12}:</b><br>Counts: 2 (sum 3) + 5 (sum 6) + 4 (sum 9) + 1 (sum 12) = <b>12</b> ⇒ 12/36 = <b>1/3</b>.</div><div class='step-line'><b>(iv) Both dice show prime {2, 3, 5}:</b><br>3 × 3 = <b>9 pairs</b> {(2,2),(2,3),(2,5),(3,2),(3,3),(3,5),(5,2),(5,3),(5,5)} ⇒ 9/36 = <b>1/4</b>.</div><div class='step-line'><b>(v) Sum &lt; 6 OR doublet:</b><br>Sum &lt; 6 {2, 3, 4, 5}: 1 + 2 + 3 + 4 = <b>10 pairs</b>.<br>Doublets: <b>6 pairs</b>.<br>Overlap {(1,1), (2,2)} = <b>2 pairs</b> (1+1=2 &amp; 2+2=4 are both &lt; 6!).<br>Total = 10 + 6 - 2 = <b>14</b> ⇒ 14/36 = <b>7/18</b>.</div><span class='ans-box'>(i) 1/6 • (ii) 5/12 • (iii) 1/3 • (iv) 1/4 • (v) 7/18</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 480 280' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Two-dice 6 by 6 sample space grid of 36 ordered pairs highlighting the diagonal where the sum equals 7'><rect x='2' y='2' width='476' height='276' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='240' y='22' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a' text-anchor='middle'>Two-Dice 6×6 Sample Space (36 Outcomes • Sum = 7 Highlighted)</text><text x='200' y='43' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0369a1' text-anchor='middle'>Die B (Blue)</text><text x='22' y='152' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#b91c1c' text-anchor='middle' transform='rotate(-90 22 152)'>Die A (Red)</text><text x='105' y='57' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0369a1' text-anchor='middle'>1</text><text x='143' y='57' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0369a1' text-anchor='middle'>2</text><text x='181' y='57' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0369a1' text-anchor='middle'>3</text><text x='219' y='57' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0369a1' text-anchor='middle'>4</text><text x='257' y='57' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0369a1' text-anchor='middle'>5</text><text x='295' y='57' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#0369a1' text-anchor='middle'>6</text><text x='72' y='83' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#b91c1c' text-anchor='middle'>1</text><text x='72' y='112' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#b91c1c' text-anchor='middle'>2</text><text x='72' y='141' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#b91c1c' text-anchor='middle'>3</text><text x='72' y='170' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#b91c1c' text-anchor='middle'>4</text><text x='72' y='199' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#b91c1c' text-anchor='middle'>5</text><text x='72' y='228' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#b91c1c' text-anchor='middle'>6</text><rect x='86' y='64' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='124' y='64' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='162' y='64' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='200' y='64' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='238' y='64' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='276' y='64' width='38' height='29' fill='#fde68a' stroke='#b45309' stroke-width='1.8'/><rect x='86' y='93' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='124' y='93' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='162' y='93' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='200' y='93' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='238' y='93' width='38' height='29' fill='#fde68a' stroke='#b45309' stroke-width='1.8'/><rect x='276' y='93' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='86' y='122' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='124' y='122' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='162' y='122' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='200' y='122' width='38' height='29' fill='#fde68a' stroke='#b45309' stroke-width='1.8'/><rect x='238' y='122' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='276' y='122' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='86' y='151' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='124' y='151' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='162' y='151' width='38' height='29' fill='#fde68a' stroke='#b45309' stroke-width='1.8'/><rect x='200' y='151' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='238' y='151' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='276' y='151' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='86' y='180' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='124' y='180' width='38' height='29' fill='#fde68a' stroke='#b45309' stroke-width='1.8'/><rect x='162' y='180' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='200' y='180' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='238' y='180' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='276' y='180' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='86' y='209' width='38' height='29' fill='#fde68a' stroke='#b45309' stroke-width='1.8'/><rect x='124' y='209' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='162' y='209' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='200' y='209' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='238' y='209' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><rect x='276' y='209' width='38' height='29' fill='#ffffff' stroke='#0f172a' stroke-width='1'/><g font-family='system-ui,sans-serif' font-size='9.5' font-weight='700' fill='#334155' text-anchor='middle'><text x='105' y='82'>(1,1)</text><text x='143' y='82'>(1,2)</text><text x='181' y='82'>(1,3)</text><text x='219' y='82'>(1,4)</text><text x='257' y='82'>(1,5)</text><text x='295' y='82' fill='#92400e' font-weight='800'>(1,6)</text><text x='105' y='111'>(2,1)</text><text x='143' y='111'>(2,2)</text><text x='181' y='111'>(2,3)</text><text x='219' y='111'>(2,4)</text><text x='257' y='111' fill='#92400e' font-weight='800'>(2,5)</text><text x='295' y='111'>(2,6)</text><text x='105' y='140'>(3,1)</text><text x='143' y='140'>(3,2)</text><text x='181' y='140'>(3,3)</text><text x='219' y='140' fill='#92400e' font-weight='800'>(3,4)</text><text x='257' y='140'>(3,5)</text><text x='295' y='140'>(3,6)</text><text x='105' y='169'>(4,1)</text><text x='143' y='169'>(4,2)</text><text x='181' y='169' fill='#92400e' font-weight='800'>(4,3)</text><text x='219' y='169'>(4,4)</text><text x='257' y='169'>(4,5)</text><text x='295' y='169'>(4,6)</text><text x='105' y='198'>(5,1)</text><text x='143' y='198' fill='#92400e' font-weight='800'>(5,2)</text><text x='181' y='198'>(5,3)</text><text x='219' y='198'>(5,4)</text><text x='257' y='198'>(5,5)</text><text x='295' y='198'>(5,6)</text><text x='105' y='227' fill='#92400e' font-weight='800'>(6,1)</text><text x='143' y='227'>(6,2)</text><text x='181' y='227'>(6,3)</text><text x='219' y='227'>(6,4)</text><text x='257' y='227'>(6,5)</text><text x='295' y='227'>(6,6)</text></g><rect x='330' y='64' width='134' height='174' rx='9' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.4'/><text x='397' y='84' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#0f172a' text-anchor='middle'>Sum Frequency</text><rect x='342' y='94' width='12' height='12' rx='2' fill='#fde68a' stroke='#b45309' stroke-width='1.2'/><text x='359' y='104' font-family='system-ui,sans-serif' font-size='9.5' font-weight='800' fill='#92400e'>Sum = 7 (6/36 = 1/6)</text><line x1='342' y1='114' x2='452' y2='114' stroke='#e2e8f0' stroke-width='1'/><text x='344' y='131' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#334155'>2, 12 → 1 way each</text><text x='344' y='149' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#334155'>3, 11 → 2 ways each</text><text x='344' y='167' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#334155'>4, 10 → 3 ways each</text><text x='344' y='185' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#334155'>5,  9 → 4 ways each</text><text x='344' y='203' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#334155'>6,  8 → 5 ways each</text><text x='344' y='222' font-family='system-ui,sans-serif' font-size='10' font-weight='800' fill='#92400e'>7     → 6 ways (Peak!)</text><text x='200' y='261' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#334155' text-anchor='middle'>Sum = 7 diagonal: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — 6 out of 36 outcomes</text></svg><div class='diagram-cap'>Notice the symmetric triangle pattern: sum counts rise 1→6 at sum 7, then drop 5→1 at sum 12.</div></div>",
        teacherNote: "<b>Memorise the Sum Triangle:</b> 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 (total = 36!). It lets you answer ANY two-dice sum question in 5 seconds without recounting!",
        practice: { q: "Using the same 6×6 grid, find P(sum is a multiple of 4) and P(sum is a perfect square).", ans: "Multiple of 4 {4, 8, 12}: 3 + 5 + 1 = 9 ⇒ 9/36 = <b>1/4</b> • Perfect square {4, 9}: 3 + 4 = <b>7/36</b>." },
        steps: [
          {
            badge: "Step 1: Sum = 7 & Prime Sums",
            html: "<div class='bb-factor-box'><b>(i) Sum = 7:</b> 6 diagonal pairs ⇒ 6/36 = <span class='bb-ans-pill'>1/6</span><br><b>(ii) Prime sums {2, 3, 5, 7, 11}:</b><br>1 + 2 + 4 + 6 + 2 = <b>15 pairs</b> ⇒ 15/36 = <span class='bb-ans-pill'>5/12</span></div>",
            note: "Sum = 9 is NOT prime (3×3), and 1 is impossible on two dice!",
            speech: "Out of 36 ordered pairs, the amber diagonal gives 6 ways to roll a sum of 7, so its probability is 1 by 6. For prime sums 2, 3, 5, 7, and 11, add their counts: 1 plus 2 plus 4 plus 6 plus 2 equals 15. Reducing 15 by 36 gives 5 by 12."
          },
          {
            badge: "Step 2: Multiple of 3 & Both Dice Prime",
            html: "<div class='bb-factor-box'><b>(iii) Sum mult. of 3 {3, 6, 9, 12}:</b><br>2 + 5 + 4 + 1 = <b>12 pairs</b> ⇒ 12/36 = <span class='bb-ans-pill'>1/3</span><br><b>(iv) Both prime {2, 3, 5} × {2, 3, 5}:</b><br>3 × 3 = <b>9 pairs</b> ⇒ 9/36 = <span class='bb-ans-pill'>1/4</span></div>",
            note: "Remember 1 is NOT prime! Only {2, 3, 5} are prime faces on a standard die.",
            speech: "Sums divisible by 3 are 3, 6, 9, and 12, giving 2 plus 5 plus 4 plus 1 equals 12 outcomes, or 1 by 3. When both dice show a prime number from 2, 3, or 5, there are 3 times 3 equals 9 pairs, giving probability 1 by 4."
          },
          {
            badge: "Step 3: Sum < 6 OR Doublet (Overlap!)",
            html: "<div class='bb-factor-box'>Sum &lt; 6 {2, 3, 4, 5}: 1 + 2 + 3 + 4 = <b>10</b><br>Doublets: <b>6</b> • Overlap: {(1,1), (2,2)} = <b>2</b><br>10 + 6 - 2 = <b>14 pairs</b> ⇒ 14/36 = <span class='bb-ans-pill'>7/18</span></div><div class='bb-sub-ans'>Final: 1/6 • 5/12 • 1/3 • 1/4 • 7/18</div>",
            note: "Always subtract the overlap {(1,1), (2,2)} so those two outcomes aren't counted twice!",
            speech: "For part 5, sums less than 6 give 10 pairs, and doublets give 6 pairs. The pairs 1,1 and 2,2 belong to both groups, so subtract 2 to get 14 outcomes. Dividing 14 by 36 reduces to 7 by 18."
          }
        ]
      },
      {
        id: "c14_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. A jar contains x red marbles, y blue marbles, and 16 green marbles. When one marble is drawn at random, P(red) = 1/3 and P(blue) = 2/5.<br>(i) Find P(green), the total number of marbles n, and the values of x and y.<br>(ii) Now 4 red and 4 blue marbles are removed (not replaced), and 2 green marbles are added. Find the new probabilities P'(red), P'(blue), and P'(green).<br>(iii) All remaining marbles are numbered 1 to 54 (one number per marble) and one is picked at random. Find P(number divisible by 3 OR 4).<br>(iv) Find P(number divisible by neither 3 nor 4).<br>(v) Find P(number is a perfect square).",
        ans: "<div class='step-line'><b>(i) Initial counts:</b><br>P(green) = 1 - (1/3 + 2/5) = 1 - (5/15 + 6/15) = 1 - 11/15 = <b>4/15</b>.<br>Since (4/15)n = 16 ⇒ n = (16 × 15)/4 = <b>60 marbles</b>.<br>x = (1/3) × 60 = <b>20 red</b> • y = (2/5) × 60 = <b>24 blue</b>.<br><i>Check:</i> 20 + 24 + 16 = 60 ✓.</div><div class='step-line'><b>(ii) Updated jar:</b><br>Red = 20 - 4 = <b>16</b> • Blue = 24 - 4 = <b>20</b> • Green = 16 + 2 = <b>18</b>.<br>New total = 16 + 20 + 18 = <b>54 marbles</b>.<br>P'(red) = 16/54 = <b>8/27</b> • P'(blue) = 20/54 = <b>10/27</b> • P'(green) = 18/54 = <b>1/3</b> (9/27).<br><i>Check:</i> 8/27 + 10/27 + 9/27 = 27/27 = 1 ✓.</div><div class='step-line'><b>(iii) Divisible by 3 OR 4 (from 1 to 54):</b><br>Mult of 3: ⌊54/3⌋ = <b>18</b> • Mult of 4: ⌊54/4⌋ = <b>13</b>.<br>Overlap → Mult of LCM(3, 4) = 12: ⌊54/12⌋ = <b>4</b> {12, 24, 36, 48}.<br>Inclusion–Exclusion: 18 + 13 - 4 = <b>27</b> ⇒ P = 27/54 = <b>1/2</b>!</div><div class='step-line'><b>(iv) Neither divisible by 3 nor by 4:</b><br>Complement = 1 - 1/2 = <b>1/2</b>.</div><div class='step-line'><b>(v) Perfect square (1 to 54):</b><br>{1, 4, 9, 16, 25, 36, 49} = <b>7 numbers</b> ⇒ P = <b>7/54</b>.</div><span class='ans-box'>n=60 (20R,24B,16G) • New: 8/27, 10/27, 1/3 • 1/2 • 1/2 • 7/54</span>",
        teacherNote: "<b>Complete Standard 041 Multi-Concept 5-Marker:</b> Tests complementary probabilities, proportional equation solving, non-replacement updates, Inclusion–Exclusion with <b>LCM(3, 4) = 12</b>, and perfect-square counting (never forget 1² = 1!).",
        practice: { q: "Among integers 1 to 60, find P(divisible by 3 OR 5) and P(perfect cube).", ans: "⌊60/3⌋ + ⌊60/5⌋ - ⌊60/15⌋ = 20 + 12 - 4 = 28 ⇒ 28/60 = <b>7/15</b> • Cubes {1, 8, 27} ⇒ 3/60 = <b>1/20</b>." },
        steps: [
          {
            badge: "Step 1: Find P(green), Total n, x & y",
            html: "<div class='bb-factor-box'>P(green) = 1 - (1/3 + 2/5) = 1 - 11/15 = <span class='bb-ans-pill'>4/15</span><br>(4/15)n = 16 ⇒ n = 16 × 15 ÷ 4 = <span class='bb-ans-pill'>60</span><br>Red x = 20 • Blue y = 24 • Green = 16</div>",
            note: "Because all probabilities sum to 1, subtracting P(red) + P(blue) instantly unlocks P(green) and total count n!",
            speech: "First use the rule that all probabilities sum to 1. One third plus two fifths equals 11 by 15, so probability of green is 4 by 15. Since there are 16 green marbles, total marbles n equals 16 times 15 divided by 4, giving 60. Thus there are 20 red marbles and 24 blue marbles."
          },
          {
            badge: "Step 2: Updated Jar Probabilities",
            html: "<div class='bb-factor-box'>New counts: R = 20-4 = <b>16</b> • B = 24-4 = <b>20</b> • G = 16+2 = <b>18</b><br>New total = 16 + 20 + 18 = <b>54</b><br>P'(R) = <span class='bb-ans-pill'>8/27</span> • P'(B) = <span class='bb-ans-pill'>10/27</span> • P'(G) = <span class='bb-ans-pill'>1/3</span></div><div class='bb-sub-ans'>Check: 8/27 + 10/27 + 9/27 = 27/27 = 1 ✓</div>",
            note: "Always verify that the three updated probabilities sum to exactly 1!",
            speech: "After removing 4 red and 4 blue marbles and adding 2 green ones, the jar holds 16 red, 20 blue, and 18 green marbles, totalling 54. Reducing each fraction gives 8 by 27 for red, 10 by 27 for blue, and 1 by 3 for green. Notice their sum is exactly 1."
          },
          {
            badge: "Step 3: Divisible by 3 OR 4 & Neither",
            html: "<div class='bb-factor-box'>Mult of 3: 54 ÷ 3 = <b>18</b> • Mult of 4: ⌊54/4⌋ = <b>13</b><br>Overlap (LCM 12): ⌊54/12⌋ = <b>4</b> {12, 24, 36, 48}<br>Count = 18 + 13 - 4 = <b>27</b> ⇒ 27/54 = <span class='bb-ans-pill'>1/2</span><br>Neither 3 nor 4: 1 - 1/2 = <span class='bb-ans-pill'>1/2</span></div>",
            note: "Take the integer quotient (floor) for 54 ÷ 4 = 13.5 → 13 and 54 ÷ 12 = 4.5 → 4, and subtract the LCM overlap!",
            speech: "From 1 to 54, there are 18 multiples of 3 and 13 multiples of 4. Their overlap consists of multiples of 12, which are 12, 24, 36, and 48, giving 4 numbers. So 18 plus 13 minus 4 equals 27 numbers, giving probability exactly one-half. Therefore neither 3 nor 4 also has probability one-half."
          },
          {
            badge: "Step 4: Perfect Squares (1 to 54)",
            html: "<div class='bb-factor-box'>Squares ≤ 54: {1, 4, 9, 16, 25, 36, 49}<br>Count = <b>7</b> ⇒ P = <span class='bb-ans-pill'>7/54</span></div><div class='bb-sub-ans'>Final: n=60 • 8/27, 10/27, 1/3 • 1/2 • 1/2 • 7/54</div>",
            note: "Common slip: forgetting 1² = 1! Next square 8² = 64 exceeds 54, so there are exactly 7.",
            speech: "Finally list all perfect squares up to 54: 1, 4, 9, 16, 25, 36, and 49. That is 7 numbers out of 54, so the probability is 7 by 54."
          }
        ]
      }
    ],
    mcqs: [
      { q: "Which of these CANNOT be the probability of an event?", options: ["2/3", "-1.5", "15%", "0.7"], ans: 1, exp: "Probability is never negative." },
      { q: "If P(E) = 0.05, then P(not E) =", options: ["0.05", "0.5", "0.9", "0.95"], ans: 3, exp: "1 - 0.05 = 0.95." },
      { q: "Probability of drawing a face card from 52 cards:", options: ["1/13", "3/13", "4/13", "1/4"], ans: 1, exp: "12/52 = 3/13." },
      { q: "Bag has 3 red and 5 black balls. P(not red):", options: ["3/8", "5/8", "3/5", "1/2"], ans: 1, exp: "5/8." },
      { q: "12 defective pens mixed with 132 good ones. P(good):", options: ["11/12", "1/12", "11/13", "1/11"], ans: 0, exp: "132/144 = 11/12." },
      { q: "Two coins tossed. P(at least one head):", options: ["1/4", "1/2", "3/4", "1"], ans: 2, exp: "{HH,HT,TH}/4." },
      { q: "Two dice thrown. P(sum = 7):", options: ["1/6", "5/36", "7/36", "1/12"], ans: 0, exp: "6/36 = 1/6." },
      { q: "Two dice thrown. P(doublet):", options: ["1/12", "1/6", "1/36", "5/6"], ans: 1, exp: "6/36 = 1/6." },
      { q: "A die thrown twice. P(5 comes up at least once):", options: ["11/36", "12/36", "25/36", "1/3"], ans: 0, exp: "6+6-1 = 11/36." },
      { q: "Probability that a leap year has 53 Sundays:", options: ["1/7", "2/7", "52/366", "3/7"], ans: 1, exp: "2 extra days." },
      { q: "Probability that a non-leap year has 53 Sundays:", options: ["1/7", "2/7", "6/7", "0"], ans: 0, exp: "1 extra day." },
      { q: "Discs numbered 1 to 90. P(a two-digit number):", options: ["8/9", "9/10", "80/90", "1/10"], ans: 1, exp: "81/90 = 9/10." },
      { q: "Probability of a black queen from 52 cards:", options: ["1/13", "1/26", "1/52", "2/13"], ans: 1, exp: "2/52 = 1/26." },
      { q: "x chosen from {-3,-2,-1,0,1,2,3}. P(|x| < 2):", options: ["2/7", "3/7", "4/7", "5/7"], ans: 1, exp: "{-1,0,1}/7." },
      { q: "Integer from 1 to 100 divisible by 2 or 3:", options: ["67/100", "83/100", "50/100", "16/100"], ans: 0, exp: "50+33-16 = 67." },
      { q: "Assertion (A): The probability that a leap year selected at random has 53 Sundays is 2/7. Reason (R): A leap year has 366 days, which equals 52 complete weeks and 2 consecutive extra days.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "2 out of 7 consecutive day-pairs contain Sunday (Sat–Sun, Sun–Mon) ⇒ P = 2/7; R directly explains A." },
      { q: "Assertion (A): When two fair dice are thrown together, the probability of getting a sum of 2 is 1/11. Reason (R): There are 11 possible sums from 2 to 12 when two dice are thrown.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "The 11 sums are NOT equally likely, so P(sum = 2) = 1/36 (not 1/11). Thus A is false and R is true." }
    ]
  }
]);
