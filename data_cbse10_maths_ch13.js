/* ============================================================================
   CBSE Class 10 Mathematics (NCERT 2026–27) — Chapter 13: Statistics
   COMPLETE BANK: 45 Solved 3-Part Questions (10×1M + 10×2M + 10×3M + 10×4M + 5×HOTS)
   + 45 Same-Type Practice Questions + 15 MCQs + Quick Revision Sheet
   Strictly rationalised NCERT 2026–27: Mean, Mode, Median of grouped data
   (NO deleted Ogives / Cumulative Frequency Curves).
   ============================================================================ */
window.CBSE10_MATHS_CHAPTERS = (window.CBSE10_MATHS_CHAPTERS || []).concat([
  {
    num: 13,
    id: "m10_ch13",
    unit: "Unit VII: Statistics & Probability",
    unitMarks: 11,
    title: "Statistics",
    summary: "Complete 45-question mastery bank (rationalised 2026–27): Mean (Direct, Assumed Mean, Step-Deviation), Mode, Median of grouped data, empirical relationship (3 Median = Mode + 2 Mean), missing frequencies f₁/f₂, inclusive-to-exclusive classes, 'less than' tables, and HOTS.",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Ogives / Cumulative Frequency Curves.",
    formulas: [
      { title: "Direct Mean", expr: "x̄ = Σfᵢxᵢ / Σfᵢ  (class mark xᵢ = (upper + lower)/2)" },
      { title: "Assumed Mean Method", expr: "x̄ = a + (Σfᵢdᵢ / Σfᵢ), where dᵢ = xᵢ - a" },
      { title: "Step-Deviation Method", expr: "x̄ = a + h × (Σfᵢuᵢ / Σfᵢ), where uᵢ = (xᵢ - a)/h" },
      { title: "Mode (Grouped)", expr: "Mode = l + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h" },
      { title: "Median (Grouped)", expr: "Median = l + [(n/2 - cf) / f] × h" },
      { title: "Empirical Relationship", expr: "3 Median = Mode + 2 Mean" }
    ],
    revisionTable: [
      { topic: "Modal class", rule: "Class with the HIGHEST frequency f₁ (prev = f₀, next = f₂)" },
      { topic: "Median class", rule: "FIRST class whose cumulative frequency cf ≥ n/2" },
      { topic: "cf in Median formula", rule: "Always use the cf of the class PRECEDING the median class!" },
      { topic: "Inclusive classes (1–5, 6–10)", rule: "Convert to continuous FIRST: -0.5 lower, +0.5 upper (0.5–5.5, 5.5–10.5)" },
      { topic: "Less-than table", rule: "Given values are cf — subtract consecutive rows to recover frequencies f!" },
      { topic: "Excluded (2026–27)", rule: "Ogives / cumulative frequency curves are REMOVED" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark (VSA)", count: "10 (All Included ✓)" },
      { type: "PART B – 2 Marks", count: "10 (All Included ✓)" },
      { type: "PART C – 3 Marks", count: "10 (All Included ✓)" },
      { type: "PART D – 4 Marks (Grouped Tables / Missing f)", count: "10 (All Included ✓)" },
      { type: "PART E – HOTS / Competency", count: "5 (All Included ✓)" },
      { type: "PART F – 5 Marks (Long Answer)", count: "3 (All Included ✓)" }
    ],
    questions: [
      /* ==================== PART A – 1 MARK QUESTIONS (10) ==================== */
      {
        id: "c13_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. State the empirical relationship connecting Mean, Median, and Mode.",
        ans: "<div class='step-line'><b>3 Median = Mode + 2 Mean</b> (equivalently Mode = 3 Median - 2 Mean).</div><span class='ans-box'>3 Median = Mode + 2 Mean</span>",
        teacherNote: "<b>#1 Guaranteed MCQ Formula!</b> Memory trick: '3-M = 1-M + 2-M' (3 Median = 1 Mode + 2 Mean; alphabetical order: Mean, Median, Mode → 2, 3, 1!).",
        practice: { q: "If Mean = 20 and Median = 22, find Mode.", ans: "3(22) - 2(20) = 66 - 40 = <b>26</b>." },
        steps: [{ badge: "Empirical", html: "3 Median = Mode + 2 Mean" }]
      },
      {
        id: "c13_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. Find the class mark of the class interval 25–35.",
        ans: "<div class='step-line'>xᵢ = (lower limit + upper limit) / 2 = (25 + 35) / 2 = 60 / 2 = <b>30</b>.</div><span class='ans-box'>30</span>",
        teacherNote: "Class mark is simply the exact midpoint of the class!",
        practice: { q: "Find the class mark of 140–160 and its class size h.", ans: "Class mark = <b>150</b>; h = <b>20</b>." },
        steps: [{ badge: "Midpoint", html: "(25+35)/2 = <b>30</b>" }]
      },
      {
        id: "c13_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. What is the modal class in the table: 0–10 (4), 10–20 (7), 20–30 (15), 30–40 (8)?",
        ans: "<div class='step-line'>Highest frequency is 15, belonging to <b>20–30</b>.</div><span class='ans-box'>20–30</span>",
        teacherNote: "Never write '15' as the modal class — 15 is the frequency; <b>20–30</b> is the modal class!",
        practice: { q: "Identify f₀, f₁, f₂, l, and h for this modal class.", ans: "l=20, h=10, <b>f₀=7, f₁=15, f₂=8</b>." },
        steps: [{ badge: "Max f = 15", html: "<b>20–30</b>" }]
      },
      {
        id: "c13_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. Convert the inclusive class 118–126 into a continuous (exclusive) class interval.",
        ans: "<div class='step-line'>Gap = 1 ⇒ adjustment = 1/2 = 0.5.<br>Subtract 0.5 from lower, add 0.5 to upper: <b>117.5–126.5</b>.</div><span class='ans-box'>117.5–126.5</span>",
        teacherNote: "Class size h becomes 126.5 - 117.5 = <b>9</b> (NOT 8 — classic trap!).",
        practice: { q: "Convert 6–10 into continuous form and give its class size h.", ans: "<b>5.5–10.5</b>; h = <b>5</b>." },
        steps: [{ badge: "±0.5", html: "<b>117.5–126.5</b>" }]
      },
      {
        id: "c13_q05", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q5. If the mean of five observations x, x + 2, x + 4, x + 6, x + 8 is 11, find x.",
        ans: "<div class='step-line'>Mean of evenly spaced numbers = middle term = <b>x + 4</b>.<br>x + 4 = 11 ⇒ <b>x = 7</b>.</div><span class='ans-box'>x = 7</span>",
        teacherNote: "Shortcut works for any AP! Check: 7 + 9 + 11 + 13 + 15 = 55; 55 ÷ 5 = 11 ✓.",
        practice: { q: "Find the mean of the first 5 odd natural numbers.", ans: "1,3,5,7,9 ⇒ middle = <b>5</b>." },
        steps: [{ badge: "Middle Term", html: "x + 4 = 11 ⇒ <b>x = 7</b>" }]
      },
      {
        id: "c13_q06", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q6. If Σfᵢ = 30 and Σfᵢxᵢ = 750, find the mean.",
        ans: "<div class='step-line'>x̄ = 750 / 30 = <b>25</b>.</div><span class='ans-box'>25</span>",
        teacherNote: "Cancel trailing zeros first: 75 ÷ 3 = 25!",
        practice: { q: "If x̄ = 18 and Σfᵢ = 20, find Σfᵢxᵢ.", ans: "18 × 20 = <b>360</b>." },
        steps: [{ badge: "Direct Mean", html: "750/30 = <b>25</b>" }]
      },
      {
        id: "c13_q07", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q7. How do we locate the median class from a grouped frequency distribution table?",
        ans: "<div class='step-line'><b>Median class rule (2026–27):</b> Compute n = Σfᵢ, find n/2, and locate the <b>FIRST class with cumulative frequency cf ≥ n/2</b>.</div><span class='ans-box'>First class where cf ≥ n/2</span>",
        teacherNote: "Note: Ogive curve plotting is removed from 2026–27 NCERT — focus on the grouped table Median formula!",
        practice: { q: "If n = 53, what value of n/2 do you look for in the cf column?", ans: "53 / 2 = <b>26.5</b>." },
        steps: [{ badge: "Locate Class", html: "First cf ≥ n/2" }]
      },
      {
        id: "c13_q08", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q8. In the Assumed Mean formula x̄ = a + (Σfᵢdᵢ / Σfᵢ), what is dᵢ?",
        ans: "<div class='step-line'><b>dᵢ = xᵢ - a</b> (deviation of class mark xᵢ from assumed mean a).</div><span class='ans-box'>dᵢ = xᵢ - a</span>",
        teacherNote: "Watch the order: <b>xᵢ minus a</b> (NOT a minus xᵢ!). Positive deviations above a, negative below a.",
        practice: { q: "If a = 25 and xᵢ = 15, find dᵢ.", ans: "15 - 25 = <b>-10</b>." },
        steps: [{ badge: "Deviation", html: "dᵢ = xᵢ - a" }]
      },
      {
        id: "c13_q09", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q9. For classes 10–20 (cf=4), 20–30 (cf=12), 30–40 (cf=25), 40–50 (cf=36), find the median class.",
        ans: "<div class='step-line'>n = 36 ⇒ n/2 = <b>18</b>. First cf ≥ 18 is <b>25</b> ⇒ median class is <b>30–40</b>.</div><span class='ans-box'>30–40</span>",
        teacherNote: "Also note: the frequency f of 30–40 is 25 - 12 = 13, and the preceding cf to plug in the formula is <b>12</b>!",
        practice: { q: "Identify l, f, cf, and h for this median class.", ans: "<b>l=30, f=13, cf=12, h=10</b>." },
        steps: [{ badge: "cf ≥ 18", html: "25 ⇒ <b>30–40</b>" }]
      },
      {
        id: "c13_q10", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q10. Find the mean of the first 10 prime numbers.",
        ans: "<div class='step-line'>First 10 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.<br>Sum = <b>129</b> ⇒ Mean = 129 / 10 = <b>12.9</b>.</div><span class='ans-box'>12.9</span>",
        teacherNote: "Remember <b>1 is NOT prime</b> and <b>2 IS prime</b>!",
        practice: { q: "Find the median of the first 10 prime numbers.", ans: "(11 + 13) / 2 = <b>12</b>." },
        steps: [{ badge: "Sum = 129", html: "129/10 = <b>12.9</b>" }]
      },

      /* ==================== PART B – 2 MARK QUESTIONS (10) ==================== */
      {
        id: "c13_q11", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q11. Using the empirical relation, find the Mean when Mode = 24 and Median = 20.",
        ans: "<div class='step-line'>3 Median = Mode + 2 Mean ⇒ 3(20) = 24 + 2 Mean ⇒ 60 - 24 = 2 Mean ⇒ 36 = 2 Mean ⇒ <b>Mean = 18</b>.</div><span class='ans-box'>Mean = 18</span>",
        teacherNote: "Sanity check: Median (20) always sits BETWEEN Mean (18) and Mode (24)!",
        practice: { q: "Find Median if Mean = 12 and Mode = 15.", ans: "(15 + 24)/3 = <b>13</b>." },
        steps: [{ badge: "3M = Mo + 2x̄", html: "2x̄ = 36 ⇒ <b>18</b>" }]
      },
      {
        id: "c13_q12", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q12. Find the missing value k if the mean of the data is 6: x = [2, 4, 6, 10, k + 5] with f = [3, 2, 3, 1, 2].",
        ans: "<div class='step-line'>Σfᵢ = 3 + 2 + 3 + 1 + 2 = <b>11</b>.<br>Σfᵢxᵢ = 6 + 8 + 18 + 10 + 2(k + 5) = <b>52 + 2k</b>.</div><div class='step-line'>(52 + 2k)/11 = 6 ⇒ 52 + 2k = 66 ⇒ 2k = 14 ⇒ <b>k = 7</b>.</div><span class='ans-box'>k = 7</span>",
        teacherNote: "Watch the bracket: 2(k + 5) = 2k + 10 (don't forget to multiply 5 by 2!).",
        practice: { q: "Find p if mean of [5, 10, 15, 20] with f = [2, p, 3, 1] is 12.", ans: "(75 + 10p)/(6 + p) = 12 ⇒ 3 = 2p ⇒ <b>p = 1.5</b> (check: 90/7.5 = 12)." },
        steps: [{ badge: "Σfx/Σf = 6", html: "52 + 2k = 66 ⇒ <b>k = 7</b>" }]
      },
      {
        id: "c13_q13", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q13. Find the mean using Direct Method: 0–2 (1), 2–4 (2), 4–6 (1), 6–8 (5), 8–10 (6), 10–12 (2), 12–14 (3).",
        ans: "<div class='step-line'>xᵢ = 1, 3, 5, 7, 9, 11, 13; Σfᵢ = <b>20</b>.<br>fᵢxᵢ = 1, 6, 5, 35, 54, 22, 39 ⇒ Σfᵢxᵢ = <b>162</b>.</div><div class='step-line'>x̄ = 162 / 20 = <b>8.1</b>.</div><span class='ans-box'>Mean = 8.1</span>",
        teacherNote: "<b>NCERT Ex 13.1 Q1!</b> Direct Method is fastest whenever numbers are small (≤ 15).",
        practice: { q: "Compute 162 / 20 mentally.", ans: "162/2 = 81, then ÷10 = <b>8.1 ✓</b>." },
        steps: [{ badge: "Σfx = 162", html: "162/20 = <b>8.1</b>" }]
      },
      {
        id: "c13_q14", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q14. Given Σfᵢ = 50, a = 150, and Σfᵢdᵢ = -240, find the mean using Assumed Mean Method.",
        ans: "<div class='step-line'>x̄ = a + (Σfᵢdᵢ / Σfᵢ) = 150 + (-240 / 50) = 150 - 4.8 = <b>145.2</b>.</div><span class='ans-box'>145.2</span>",
        teacherNote: "Watch the MINUS sign! Adding -4.8 means subtracting 4.8 from 150.",
        practice: { q: "If a = 50, h = 10, Σfᵢuᵢ = 14, and Σfᵢ = 40, find Mean.", ans: "50 + 10(14/40) = 50 + 3.5 = <b>53.5</b>." },
        steps: [{ badge: "a + Σfd/Σf", html: "150 - 4.8 = <b>145.2</b>" }]
      },
      {
        id: "c13_q15", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q15. Find the sum of the lower limit of the modal class and the upper limit of the median class: 0–5 (10), 5–10 (15), 10–15 (12), 15–20 (20), 20–25 (9).",
        ans: "<div class='step-line'>Highest f = 20 ⇒ modal class = <b>15–20</b> (lower limit = <b>15</b>).</div><div class='step-line'>cf: 10, 25, 37, 57, 66. Here n/2 = 66/2 = <b>33</b> ⇒ first cf ≥ 33 is 37 ⇒ median class = <b>10–15</b> (upper limit = <b>15</b>).</div><div class='step-line'>Sum = 15 + 15 = <b>30</b>.</div><span class='ans-box'>30</span>",
        teacherNote: "Super common CBSE 2-mark MCQ style question! Read 'lower' vs 'upper' carefully!",
        practice: { q: "Find the difference between upper limit of modal class and lower limit of median class.", ans: "20 - 10 = <b>10</b>." },
        steps: [{ badge: "Modal & Median", html: "15–20 (l=15); 10–15 (u=15)" }, { badge: "Add", html: "15 + 15 = <b>30</b>" }]
      },
      {
        id: "c13_q16", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q16. Convert this 'less than' cumulative distribution into an ordinary frequency table: Below 20 (4), Below 30 (11), Below 40 (29), Below 50 (40).",
        ans: "<div class='step-line'>Subtract each previous cf from the current one:<br>10–20: <b>4</b> • 20–30: 11 - 4 = <b>7</b> • 30–40: 29 - 11 = <b>18</b> • 40–50: 40 - 29 = <b>11</b>.</div><span class='ans-box'>Frequencies: 4, 7, 18, 11 (total = 40)</span>",
        teacherNote: "Always check Σf = last cf (4 + 7 + 18 + 11 = 40 ✓)!",
        practice: { q: "Find the modal class of this converted table.", ans: "Max f = 18 ⇒ <b>30–40</b>." },
        steps: [{ badge: "Subtract cf", html: "4, 7, 18, 11" }]
      },
      {
        id: "c13_q17", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q17. Find the mode of: 0–20 (10), 20–40 (35), 40–60 (52), 60–80 (61), 80–100 (38), 100–120 (29).",
        ans: "<div class='step-line'>Modal class = <b>60–80</b> (l = 60, h = 20, f₁ = 61, f₀ = 52, f₂ = 38).</div><div class='step-line'>Mode = 60 + [(61 - 52) / (122 - 52 - 38)] × 20 = 60 + (9/32) × 20 = 60 + 5.625 = <b>65.625 hours</b>.</div><span class='ans-box'>65.625 hours</span>",
        teacherNote: "<b>NCERT Ex 13.2 Q2!</b> Check denominator: 2(61) - 52 - 38 = 122 - 90 = 32; answer 65.625 lies cleanly inside 60–80 ✓!",
        practice: { q: "If your computed mode fell outside 60–80, what would that prove?", ans: "There is an <b>arithmetic error</b> — Mode MUST lie inside the modal class!" },
        steps: [{ badge: "Plug Formula", html: "60 + (9/32)(20)" }, { badge: "Result", html: "<b>65.625</b>" }]
      },
      {
        id: "c13_q18", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q18. Find the mean of the squares of the first 5 natural numbers.",
        ans: "<div class='step-line'>Squares: 1, 4, 9, 16, 25.<br>Sum = 1 + 4 + 9 + 16 + 25 = 55 ⇒ Mean = 55 / 5 = <b>11</b>.</div><span class='ans-box'>11</span>",
        teacherNote: "Quick formula check: (n + 1)(2n + 1)/6 = (6)(11)/6 = <b>11 ✓</b>!",
        practice: { q: "Find the median of 1, 4, 9, 16, 25.", ans: "<b>9</b>." },
        steps: [{ badge: "Sum = 55", html: "55/5 = <b>11</b>" }]
      },
      {
        id: "c13_q19", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q19. If every observation in a data set is increased by 5, how do the Mean, Median, and Mode change?",
        ans: "<div class='step-line'>ALL three measures of central tendency (Mean, Median, Mode) <b>increase by 5</b>!</div><span class='ans-box'>All three increase by 5</span>",
        teacherNote: "Shifting every number shifts the entire distribution right by 5!",
        practice: { q: "If every observation is doubled, what happens to the Mean?", ans: "Mean also <b>doubles (×2)</b>." },
        steps: [{ badge: "Shift +5", html: "Mean, Median, Mode all +5" }]
      },
      {
        id: "c13_q20", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q20. Find the mode of the grouped data: 1–3 (7), 3–5 (8), 5–7 (2), 7–9 (2), 9–11 (1).",
        ans: "<div class='step-line'>Modal class = <b>3–5</b> (l = 3, h = 2, f₁ = 8, f₀ = 7, f₂ = 2).</div><div class='step-line'>Mode = 3 + [(8 - 7) / (16 - 7 - 2)] × 2 = 3 + (1/7)(2) = 3 + 2/7 ≈ <b>3.29</b>.</div><span class='ans-box'>3.29 (3²⁄₇)</span>",
        teacherNote: "<b>NCERT Ex 13.2 Q5!</b> Check: 3.29 sits inside 3–5 ✓!",
        practice: { q: "What is 2 / 7 rounded to 2 decimal places?", ans: "<b>0.29</b> (0.2857...)." },
        steps: [{ badge: "Modal 3–5", html: "3 + 2/7 = <b>3.29</b>" }]
      },

      /* ==================== PART C – 3 MARK QUESTIONS (10) ==================== */
      {
        id: "c13_q21", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q21. Find the mean daily wages using Assumed Mean Method: 500–520 (12), 520–540 (14), 540–560 (8), 560–580 (6), 580–600 (10).",
        ans: "<div class='step-line'>xᵢ = 510, 530, 550, 570, 590. Take <b>a = 550</b>; Σfᵢ = <b>50</b>.<br>dᵢ = -40, -20, 0, +20, +40.<br>fᵢdᵢ = -480, -280, 0, +120, +400 ⇒ Σfᵢdᵢ = <b>-240</b>.</div><div class='step-line'>x̄ = 550 + (-240 / 50) = 550 - 4.8 = <b>₹545.20</b>.</div><span class='ans-box'>₹545.20</span>",
        teacherNote: "<b>NCERT Ex 13.1 Q2!</b> Choosing middle xᵢ = 550 turns dᵢ symmetric (-40, -20, 0, 20, 40)!",
        practice: { q: "Using h = 20, verify Σfᵢuᵢ for this same table.", ans: "-24 - 14 + 0 + 6 + 20 = <b>-12</b> ⇒ 550 + 20(-12/50) = <b>545.20 ✓</b>!" },
        steps: [{ badge: "Σfd = -240", html: "550 - 240/50" }, { badge: "Mean", html: "<b>₹545.20</b>" }]
      },
      {
        id: "c13_q22", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q22. The mean pocket allowance is ₹18. Find the missing frequency f: 11–13 (7), 13–15 (6), 15–17 (9), 17–19 (13), 19–21 (f), 21–23 (5), 23–25 (4).",
        ans: "<div class='step-line'>xᵢ = 12, 14, 16, 18, 20, 22, 24. Use Assumed Mean <b>a = 18</b>!<br>dᵢ = -6, -4, -2, 0, +2, +4, +6.<br>fᵢdᵢ = -42, -24, -18, 0, +2f, +20, +24 ⇒ Σfᵢdᵢ = <b>2f - 40</b>.</div><div class='step-line'>Since x̄ = 18 = a, we MUST have <b>Σfᵢdᵢ = 0</b>!<br>2f - 40 = 0 ⇒ <b>f = 20</b>!</div><span class='ans-box'>f = 20</span>",
        teacherNote: "<b>NCERT Ex 13.1 Q3 — GENIUS SHORTCUT!</b> Setting assumed mean <b>a = the given mean (18)</b> makes Σfᵢdᵢ = 0 immediately, wiping out the fraction!",
        practice: { q: "Check Σfᵢdᵢ with f = 20.", ans: "-84 + 40 + 44 = <b>0 ✓</b>!" },
        steps: [{ badge: "Set a = 18", html: "Σfᵢdᵢ = 2f - 40 = 0" }, { badge: "Solve", html: "<b>f = 20</b>" }]
      },
      {
        id: "c13_q23", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q23. Find the mean and mode of: 5–15 (6), 15–25 (11), 25–35 (21), 35–45 (23), 45–55 (14), 55–65 (5).",
        ans: "<div class='step-line'><b>Mode:</b> Modal class = 35–45 (l=35, h=10, f₁=23, f₀=21, f₂=14).<br>Mode = 35 + [(23-21)/(46-21-14)] × 10 = 35 + 20/11 ≈ <b>36.82</b>.</div><div class='step-line'><b>Mean:</b> xᵢ = 10,20,30,40,50,60; take a=30; Σf=80.<br>fᵢdᵢ = -120, -110, 0, +230, +280, +150 ⇒ Σfd = <b>+430</b>.<br>Mean = 30 + 430/80 = 30 + 5.375 = <b>35.38</b>.</div><span class='ans-box'>Mode: 36.82 • Mean: 35.38</span>",
        teacherNote: "<b>NCERT Ex 13.2 Q1!</b> Both answers sit nicely inside 35–45!",
        practice: { q: "Check 430 / 80.", ans: "43 / 8 = <b>5.375</b> ⇒ 35.375 ≈ 35.38 ✓." },
        steps: [{ badge: "Mode", html: "35 + 20/11 = 36.82" }, { badge: "Mean", html: "30 + 430/80 = <b>35.38</b>" }]
      },
      {
        id: "c13_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. Find the median of: 65–85 (4), 85–105 (5), 105–125 (13), 125–145 (20), 145–165 (14), 165–185 (8), 185–205 (4).",
        ans: "<div class='step-line'>cf: 4, 9, 22, 42, 56, 64, 68 ⇒ n = 68, <b>n/2 = 34</b>.<br>Median class = <b>125–145</b> (first cf ≥ 34 is 42).<br>l = 125, h = 20, f = 20, preceding <b>cf = 22</b>.</div><div class='step-line'>Median = 125 + [(34 - 22) / 20] × 20 = 125 + 12 = <b>137 units</b>!</div><span class='ans-box'>137 units</span>",
        teacherNote: "<b>NCERT Ex 13.3 Q1!</b> Cancel 20 with 20 immediately — pure 125 + 12 = 137!",
        practice: { q: "Why did we plug cf = 22 instead of cf = 42?", ans: "Median formula ALWAYS uses the cf of the class <b>before</b> the median class!" },
        steps: [{ badge: "n/2 = 34", html: "Class 125–145; cf=22, f=20" }, { badge: "Cancel 20", html: "125 + 12 = <b>137</b>" }]
      },
      {
        id: "c13_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Find the median of the continuous-converted leaf lengths (given as 118–126 [3], 127–135 [5], 136–144 [9], 145–153 [12], 154–162 [5], 163–171 [4], 172–180 [2]).",
        ans: "<div class='step-line'>Convert to continuous (±0.5): median class 145–153 becomes <b>144.5–153.5</b> (h = <b>9</b>!).</div><div class='step-line'>cf: 3, 8, 17, 29, 34, 38, 40 ⇒ n = 40, <b>n/2 = 20</b>.<br>l = 144.5, cf = 17, f = 12, h = 9.</div><div class='step-line'>Median = 144.5 + [(20 - 17)/12] × 9 = 144.5 + (3/12)(9) = 144.5 + 2.25 = <b>146.75 mm</b>.</div><span class='ans-box'>146.75 mm</span>",
        teacherNote: "<b>NCERT Ex 13.3 Q4 — TOP TRAP QUESTION!</b> Both l = 144.5 AND h = 9 (NOT 8!) change after converting!",
        practice: { q: "Check 153.5 - 144.5.", ans: "<b>9</b> (NOT 8!) ✓." },
        steps: [{ badge: "Continuous", html: "144.5–153.5, h = 9" }, { badge: "Median", html: "144.5 + 2.25 = <b>146.75 mm</b>" }]
      },
      {
        id: "c13_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. Find the mean using Step-Deviation Method: 0–10 (5), 10–20 (8), 20–30 (15), 30–40 (16), 40–50 (6).",
        ans: "<div class='step-line'>xᵢ = 5, 15, 25, 35, 45; take <b>a = 25, h = 10</b>; Σf = <b>50</b>.<br>uᵢ = (xᵢ - 25)/10 = -2, -1, 0, +1, +2.<br>fᵢuᵢ = -10, -8, 0, +16, +12 ⇒ Σfᵢuᵢ = <b>+10</b>.</div><div class='step-line'>x̄ = 25 + 10 × (10 / 50) = 25 + 2 = <b>27</b>.</div><span class='ans-box'>Mean = 27</span>",
        teacherNote: "Check tiny integers uᵢ = -2, -1, 0, 1, 2 — nearly impossible to make arithmetic mistakes!",
        practice: { q: "Verify Σfᵢuᵢ: -10 - 8 + 16 + 12.", ans: "-18 + 28 = <b>+10 ✓</b>." },
        steps: [{ badge: "Σfu = 10", html: "25 + 10(10/50) = <b>27</b>" }]
      },
      {
        id: "c13_q27", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q27. Find the median weight of 30 students: 40–45 (2), 45–50 (3), 50–55 (8), 55–60 (6), 60–65 (6), 65–70 (3), 70–75 (2).",
        ans: "<div class='step-line'>cf: 2, 5, 13, 19, 25, 28, 30 ⇒ n/2 = <b>15</b>.<br>Median class = <b>55–60</b> (l = 55, h = 5, f = 6, cf = 13).</div><div class='step-line'>Median = 55 + [(15 - 13)/6] × 5 = 55 + 10/6 = 55 + 1.67 = <b>56.67 kg</b>.</div><span class='ans-box'>56.67 kg</span>",
        teacherNote: "<b>NCERT Ex 13.3 Q7!</b> Always round cleanly to 2 decimal places.",
        practice: { q: "What is the modal class of this table?", ans: "Max f = 8 ⇒ <b>50–55</b>." },
        steps: [{ badge: "Class 55–60", html: "55 + 10/6 = <b>56.67 kg</b>" }]
      },
      {
        id: "c13_q28", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q28. Find the mode of the batsmen runs: 3000–4000 (4), 4000–5000 (18), 5000–6000 (9), 6000–7000 (7), 7000–8000 (6), 8000–9000 (3), 9000–10000 (1), 10000–11000 (1).",
        ans: "<div class='step-line'>Modal class = <b>4000–5000</b> (l = 4000, h = 1000, f₁ = 18, f₀ = 4, f₂ = 9).</div><div class='step-line'>Mode = 4000 + [(18 - 4)/(36 - 4 - 9)] × 1000 = 4000 + (14/23) × 1000<br>= 4000 + 608.70 = <b>4608.7 runs</b>.</div><span class='ans-box'>4608.7 runs</span>",
        teacherNote: "<b>NCERT Ex 13.2 Q5!</b> Check denominator: 36 - 13 = 23.",
        practice: { q: "What is 14000 ÷ 23 to 1 decimal place?", ans: "<b>608.7 ✓</b>." },
        steps: [{ badge: "4000–5000", html: "4000 + 14000/23 = <b>4608.7</b>" }]
      },
      {
        id: "c13_q29", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q29. Find the mean concentration of SO₂ in ppm: 0.00–0.04 (4), 0.04–0.08 (9), 0.08–0.12 (9), 0.12–0.16 (2), 0.16–0.20 (4), 0.20–0.24 (2).",
        ans: "<div class='step-line'>xᵢ = 0.02, 0.06, 0.10, 0.14, 0.18, 0.22; Σf = <b>30</b>.<br>Take a = 0.10, h = 0.04 ⇒ uᵢ = -2, -1, 0, 1, 2, 3.<br>fᵢuᵢ = -8, -9, 0, +2, +8, +6 ⇒ Σfᵢuᵢ = <b>-1</b>.</div><div class='step-line'>x̄ = 0.10 + 0.04 × (-1/30) = 0.10 - 0.0013 = <b>0.099 ppm</b>.</div><span class='ans-box'>0.099 ppm</span>",
        teacherNote: "<b>NCERT Ex 13.1 Q7!</b> Step-deviation kills ugly decimals completely — Σfu is just -1!",
        practice: { q: "Verify Σfᵢuᵢ: -8 - 9 + 2 + 8 + 6.", ans: "-17 + 16 = <b>-1 ✓</b>." },
        steps: [{ badge: "Σfu = -1", html: "0.10 - 0.04/30 = <b>0.099 ppm</b>" }]
      },
      {
        id: "c13_q30", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "standard",
        q: "Q30. Find the mean of the inclusive table: 50–52 (15), 53–55 (110), 56–58 (135), 59–61 (115), 62–64 (25).",
        ans: "<div class='step-line'>Class marks stay identical even after ±0.5 conversion!<br>xᵢ = 51, 54, 57, 60, 63; take <b>a = 57, h = 3</b>; Σf = <b>400</b>.</div><div class='step-line'>uᵢ = -2, -1, 0, +1, +2.<br>fᵢuᵢ = -30, -110, 0, +115, +50 ⇒ Σfᵢuᵢ = <b>+25</b>.</div><div class='step-line'>x̄ = 57 + 3 × (25 / 400) = 57 + 3/16 = 57 + 0.1875 = <b>57.19 mangoes</b>.</div><span class='ans-box'>57.19 mangoes</span>",
        teacherNote: "<b>NCERT Ex 13.1 Q5!</b> Pro tip: for <b>Mean</b>, class marks don't change when converting inclusive→exclusive (you only need continuous boundaries for Mode &amp; Median!).",
        practice: { q: "What is 25 / 400 simplified?", ans: "<b>1 / 16</b> (so 3/16 = 0.1875)." },
        steps: [{ badge: "Σfu = 25", html: "57 + 3/16 = <b>57.19</b>" }]
      },

      /* ==================== PART D – 4 MARK TABLES & MISSING f (10) ==================== */
      {
        id: "c13_q31", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (Top Board)", level: "both",
        q: "Q31. <b>If the median of the distribution is 28.5, find x and y:</b> 0–10 (5), 10–20 (x), 20–30 (20), 30–40 (15), 40–50 (y), 50–60 (5). Total n = 60.",
        ans: "<div class='step-line'>Total equation: 5 + x + 20 + 15 + y + 5 = 60 ⇒ <b>x + y = 15</b> ... (1).</div><div class='step-line'>Median = 28.5 lies inside class <b>20–30</b>!<br>cf up to 10–20 = <b>5 + x</b>; f = 20; l = 20; h = 10; n/2 = 30.</div><div class='step-line'>28.5 = 20 + [(30 - (5 + x)) / 20] × 10 ⇒ 8.5 = (25 - x) / 2<br>⇒ 17 = 25 - x ⇒ <b>x = 8</b>. From (1): y = 15 - 8 = <b>7</b>!</div><span class='ans-box'>x = 8, y = 7</span>",
        teacherNote: "<b>#1 MOST REPEATED 4-MARK STATS QUESTION (NCERT Ex 13.3 Q2)!</b> Put brackets around <b>-(5 + x) = -5 - x</b> so you get 25 - x (never 35 + x!).",
        practice: { q: "Check Σf = 60 with x = 8 and y = 7.", ans: "5 + 8 + 20 + 15 + 7 + 5 = <b>60 ✓</b>." },
        steps: [{ badge: "x + y = 15", html: "Median class = 20–30" }, { badge: "Solve", html: "25 - x = 17 ⇒ <b>x=8, y=7</b>" }]
      },
      {
        id: "c13_q32", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (Missing f)", level: "both",
        q: "Q32. The mean of the following distribution is 50 and total frequency is 120. Find f₁ and f₂: 0–20 (17), 20–40 (f₁), 40–60 (32), 60–80 (f₂), 80–100 (19).",
        ans: "<div class='step-line'>Sum equation: 17 + f₁ + 32 + f₂ + 19 = 120 ⇒ <b>f₁ + f₂ = 52</b> ... (1).</div><div class='step-line'>xᵢ = 10, 30, 50, 70, 90. Use Assumed Mean <b>a = 50 (= given Mean!)</b> ⇒ Σfᵢdᵢ = 0!<br>dᵢ = -40, -20, 0, +20, +40.<br>Σfᵢdᵢ = -680 - 20f₁ + 0 + 20f₂ + 760 = 0 ⇒ 20(f₂ - f₁) = -80 ⇒ <b>f₁ - f₂ = 4</b> ... (2).</div><div class='step-line'>Add (1) &amp; (2): 2f₁ = 56 ⇒ <b>f₁ = 28</b>; then f₂ = 52 - 28 = <b>24</b>!</div><span class='ans-box'>f₁ = 28, f₂ = 24</span>",
        teacherNote: "Setting a = 50 gives Σfᵢdᵢ = 0 cleanly — zero giant numbers like 6000!",
        practice: { q: "Check f₁ + f₂ and f₁ - f₂ for (28, 24).", ans: "28 + 24 = 52 ✓; 28 - 24 = 4 ✓." },
        steps: [{ badge: "f₁ + f₂ = 52", html: "a=50 ⇒ f₁ - f₂ = 4" }, { badge: "Solve", html: "<b>f₁=28, f₂=24</b>" }]
      },
      {
        id: "c13_q33", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (Less-Than Table)", level: "both",
        q: "Q33. Find the median age of 100 policy holders: Below 20 (2), Below 25 (6), Below 30 (24), Below 35 (45), Below 40 (78), Below 45 (89), Below 50 (92), Below 55 (98), Below 60 (100).",
        ans: "<div class='step-line'>Given column IS cumulative frequency (cf)! n = 100 ⇒ <b>n/2 = 50</b>.<br>First cf ≥ 50 is <b>78</b> ⇒ median class = <b>35–40</b>!</div><div class='step-line'>l = 35, h = 5, preceding <b>cf = 45</b>, frequency <b>f = 78 - 45 = 33</b>.</div><div class='step-line'>Median = 35 + [(50 - 45) / 33] × 5 = 35 + 25/33 = 35 + 0.76 = <b>35.76 years</b>.</div><span class='ans-box'>35.76 years</span>",
        teacherNote: "<b>NCERT Ex 13.3 Q3!</b> Don't plug 78 as f — subtract 78 - 45 = <b>33</b> to get the class frequency!",
        practice: { q: "What is the frequency of the class 25–30?", ans: "24 - 6 = <b>18</b>." },
        steps: [{ badge: "35–40", html: "cf=45, f=78-45=33" }, { badge: "Median", html: "35 + 25/33 = <b>35.76 yrs</b>" }]
      },
      {
        id: "c13_q34", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (All 3 Measures)", level: "both",
        q: "Q34. Find the Median, Mean, and Mode of monthly electricity consumption: 65–85 (4), 85–105 (5), 105–125 (13), 125–145 (20), 145–165 (14), 165–185 (8), 185–205 (4).",
        ans: "<div class='step-line'><b>Median</b> (from Q24): <b>137 units</b>.</div><div class='step-line'><b>Mode:</b> Class 125–145 (f₀=13, f₁=20, f₂=14, h=20):<br>125 + [(20-13)/(40-13-14)] × 20 = 125 + 140/13 = <b>135.77 units</b>.</div><div class='step-line'><b>Mean:</b> xᵢ = 75..195, a = 135, h = 20, Σf = 68.<br>fᵢuᵢ = -12, -10, -13, 0, +14, +16, +12 ⇒ Σfu = <b>+7</b>.<br>Mean = 135 + 20(7/68) = 135 + 2.06 = <b>137.06 units</b>.</div><span class='ans-box'>Median: 137 • Mode: 135.77 • Mean: 137.06</span>",
        teacherNote: "<b>NCERT Ex 13.3 Q1 full version!</b> Quick empirical check: 3(137) = 411; 135.77 + 2(137.06) = 409.89 (super close ✓!).",
        practice: { q: "Check Σfᵢuᵢ = -12 - 10 - 13 + 14 + 16 + 12.", ans: "-35 + 42 = <b>+7 ✓</b>." },
        steps: [{ badge: "Median & Mode", html: "137 &amp; 135.77" }, { badge: "Mean", html: "<b>137.06 units</b>" }]
      },
      {
        id: "c13_q35", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q35. A class of 40 students scored marks in Maths: 0–20 (6), 20–40 (8), 40–60 (10), 60–80 (12), 80–100 (4).<br>(i) Find the modal class and Mode.<br>(ii) Find the median class and Median.<br>(iii) Using the empirical relation, estimate the Mean.",
        ans: "<div class='step-line'><b>(i)</b> Modal class = 60–80 (f₀=10, f₁=12, f₂=4, h=20):<br>Mode = 60 + [(12-10)/(24-10-4)] × 20 = 60 + (2/10)(20) = <b>64 marks</b>.</div><div class='step-line'><b>(ii)</b> cf: 6, 14, 24, 36, 40; n/2 = 20 ⇒ median class = 40–60:<br>Median = 40 + [(20-14)/10] × 20 = 40 + 12 = <b>52 marks</b>.</div><div class='step-line'><b>(iii)</b> 3(52) = 64 + 2 Mean ⇒ 156 - 64 = 2 Mean ⇒ <b>Mean ≈ 46 marks</b>.</div><span class='ans-box'>Mode: 64 • Median: 52 • Est. Mean: 46</span>",
        teacherNote: "Compare estimated Mean (46) vs exact Direct Mean: (60+240+500+840+360)/40 = 2000/40 = 50 (empirical relation is an approximation!).",
        practice: { q: "Compute exact Direct Mean of this class table.", ans: "2000 / 40 = <b>50 marks</b>." },
        steps: [{ badge: "Mode", html: "64" }, { badge: "Median & Mean", html: "52 &amp; ≈ <b>46</b>" }]
      },
      {
        id: "c13_q36", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (Missing f + Mode)", level: "standard",
        q: "Q36. If the Mode of the following distribution is 55, find the missing frequency f: 0–15 (10), 15–30 (7), 30–45 (f), 45–60 (15), 60–75 (10), 75–90 (12).",
        ans: "<div class='step-line'>Mode = 55 lies inside class <b>45–60</b> (l = 45, h = 15, f₁ = 15, f₀ = f, f₂ = 10).</div><div class='step-line'>55 = 45 + [(15 - f) / (30 - f - 10)] × 15 ⇒ 10 = 15(15 - f) / (20 - f).</div><div class='step-line'>Divide by 5: 2(20 - f) = 3(15 - f) ⇒ 40 - 2f = 45 - 3f ⇒ <b>f = 5</b>!</div><span class='ans-box'>f = 5</span>",
        teacherNote: "Check: f = 5 is less than f₁ = 15, confirming 45–60 truly IS the modal class ✓!",
        practice: { q: "Find the total frequency Σfᵢ after substituting f = 5.", ans: "10+7+5+15+10+12 = <b>59</b>." },
        steps: [{ badge: "Class 45–60", html: "2(20-f) = 3(15-f)" }, { badge: "Solve f", html: "<b>f = 5</b>" }]
      },
      {
        id: "c13_q37", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (Mean + Mode)", level: "both",
        q: "Q37. Find the Median of bulb lifetimes (hrs): 1500–2000 (14), 2000–2500 (56), 2500–3000 (60), 3000–3500 (86), 3500–4000 (74), 4000–4500 (62), 4500–5000 (48).",
        ans: "<div class='step-line'>cf: 14, 70, 130, 216, 290, 352, 400 ⇒ n/2 = <b>200</b>.<br>Median class = <b>3000–3500</b> (l = 3000, h = 500, cf = 130, f = 86).</div><div class='step-line'>Median = 3000 + [(200 - 130)/86] × 500 = 3000 + 35000/86 ≈ 3000 + 406.98 = <b>3406.98 hours</b>.</div><span class='ans-box'>3406.98 hours</span>",
        teacherNote: "<b>NCERT Ex 13.3 Q5!</b> Check: 3406.98 lies right near the top of 3000–3500 because 200 is close to 216 ✓!",
        practice: { q: "Check 200 - 130 and multiply by 500.", ans: "70 × 500 = <b>35,000</b>." },
        steps: [{ badge: "3000–3500", html: "3000 + 35000/86" }, { badge: "Result", html: "<b>3406.98 hrs</b>" }]
      },
      {
        id: "c13_q38", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q38. A survey recorded the percentage of female teachers across 35 states/UTs: 15–25 (6), 25–35 (11), 35–45 (7), 45–55 (4), 55–65 (4), 65–75 (2), 75–85 (1).<br>(i) Find the Mean %.<br>(ii) Find the Mode %.",
        ans: "<div class='step-line'><b>(i) Mean:</b> xᵢ = 20..80, a = 50, h = 10, Σf = 35.<br>fᵢuᵢ = -18, -22, -7, 0, +4, +4, +3 ⇒ Σfu = <b>-36</b>.<br>Mean = 50 + 10(-36/35) = 50 - 10.29 = <b>39.71%</b>.</div><div class='step-line'><b>(ii) Mode:</b> Class 25–35 (l=25, h=10, f₀=6, f₁=11, f₂=7):<br>25 + [(11-6)/(22-6-7)] × 10 = 25 + 50/9 = <b>30.56%</b>.</div><span class='ans-box'>Mean: 39.71% • Mode: 30.56%</span>",
        teacherNote: "<b>NCERT Ex 13.1 Q8 / Ex 13.2 Q4!</b> Verify Σf = 6+11+7+4+4+2+1 = 35 ✓!",
        practice: { q: "Find the median class of these 35 states/UTs.", ans: "n/2 = 17.5; cf: 6, 17, 24 ⇒ <b>35–45</b>." },
        steps: [{ badge: "Mean", html: "50 - 360/35 = 39.71%" }, { badge: "Mode", html: "25 + 50/9 = <b>30.56%</b>" }]
      },
      {
        id: "c13_q39", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (More-Than Table)", level: "standard",
        q: "Q39. Convert this 'more than or equal to' table into a normal table and find the Median: ≥0 (50), ≥10 (42), ≥20 (28), ≥30 (16), ≥40 (6), ≥50 (0).",
        ans: "<div class='step-line'>Subtract consecutive rows to get f:<br>0–10: 8 • 10–20: 14 • 20–30: 12 • 30–40: 10 • 40–50: 6. (Total n = 50, n/2 = <b>25</b>.)</div><div class='step-line'>Ordinary cf: 8, 22, 34, 44, 50 ⇒ median class = <b>20–30</b> (l=20, cf=22, f=12, h=10).<br>Median = 20 + [(25 - 22)/12] × 10 = 20 + 2.5 = <b>22.5</b>.</div><span class='ans-box'>Median = 22.5</span>",
        teacherNote: "Remember: a 'more than' table shrinks downward — subtract row below from row above to recover frequencies!",
        practice: { q: "Check Σf = 8 + 14 + 12 + 10 + 6.", ans: "<b>50 ✓</b>." },
        steps: [{ badge: "Recover f", html: "8, 14, 12, 10, 6" }, { badge: "Median", html: "20 + 2.5 = <b>22.5</b>" }]
      },
      {
        id: "c13_q40", part: "PART D – 4 MARK GROUPED TABLES & MISSING f", marks: 4, type: "4 Marks (Unequal Width)", level: "standard",
        q: "Q40. Find the Mean of a table with unequal class widths: 0–6 (11), 6–10 (10), 10–14 (7), 14–20 (4), 20–28 (4), 28–38 (3), 38–40 (1).",
        ans: "<div class='step-line'>Since class widths vary, use <b>Direct Method</b> (NOT Step-Deviation!).<br>xᵢ = 3, 8, 12, 17, 24, 33, 39; Σf = <b>40</b>.</div><div class='step-line'>fᵢxᵢ = 33, 80, 84, 68, 96, 99, 39 ⇒ Σfᵢxᵢ = <b>499</b>.<br>x̄ = 499 / 40 = <b>12.475 ≈ 12.48 days</b>.</div><span class='ans-box'>12.48 days</span>",
        teacherNote: "<b>NCERT Ex 13.1 Q8!</b> Direct or Assumed Mean handles unequal class widths cleanly — check 33+80+84+68+96+99+39 = 499!",
        practice: { q: "Check 499 ÷ 40 mentally.", ans: "500/40 - 1/40 = 12.5 - 0.025 = <b>12.475 ✓</b>." },
        steps: [{ badge: "Direct Method", html: "Σfx = 499, Σf = 40" }, { badge: "Divide", html: "<b>12.48 days</b>" }]
      },

      /* ==================== PART E – HOTS / COMPETENCY (5) ==================== */
      {
        id: "c13_q41", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q41. Find the combined mean when Class A (30 students) has mean score 72 and Class B (20 students) has mean score 82.",
        ans: "<div class='step-line'>Total marks A = 30 × 72 = 2160.<br>Total marks B = 20 × 82 = 1640.<br>Combined mean = (2160 + 1640) / (30 + 20) = 3800 / 50 = <b>76</b>!</div><span class='ans-box'>Combined Mean = 76</span>",
        teacherNote: "Never just average 72 and 82 (= 77)! Larger class pulls the mean closer to 72!",
        practice: { q: "If both classes had 25 students each, what would the combined mean be?", ans: "(72 + 82) / 2 = <b>77</b>." },
        steps: [{ badge: "Weighted Sum", html: "(2160 + 1640)/50 = <b>76</b>" }]
      },
      {
        id: "c13_q42", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (4M)", level: "standard",
        q: "Q42. The mean of 100 observations was calculated as 40. Later it was discovered that an observation 53 was misread as 83. Find the correct mean.",
        ans: "<div class='step-line'>Wrong sum = 100 × 40 = 4000.<br>Correct sum = 4000 - 83 (wrong) + 53 (right) = 4000 - 30 = <b>3970</b>.</div><div class='step-line'>Correct mean = 3970 / 100 = <b>39.7</b>.</div><span class='ans-box'>39.7</span>",
        teacherNote: "Always: <b>Correct Sum = Wrong Sum - Wrong Value + Right Value</b>!",
        practice: { q: "If 83 had been misread as 53 instead, find the correct mean.", ans: "(4000 + 30) / 100 = <b>40.3</b>." },
        steps: [{ badge: "Adjust Sum", html: "4000 - 83 + 53 = 3970" }, { badge: "÷100", html: "<b>39.7</b>" }]
      },
      {
        id: "c13_q43", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q43. Prove that the sum of deviations of all observations from their mean is ALWAYS zero: Σ(xᵢ - x̄) = 0.",
        ans: "<div class='step-line'>Σ(xᵢ - x̄) = Σxᵢ - Σx̄ = Σxᵢ - n·x̄.</div><div class='step-line'>Since x̄ = (Σxᵢ)/n ⇒ <b>n·x̄ = Σxᵢ</b>.<br>Substitute: Σxᵢ - Σxᵢ = <b>0</b>!</div><span class='ans-box'>Hence proved: Σ(xᵢ - x̄) = 0</span>",
        teacherNote: "That's the exact reason our Q22 &amp; Q32 shortcut worked: setting a = x̄ guarantees Σfᵢdᵢ = 0!",
        practice: { q: "Verify for data 2, 5, 8 (mean = 5).", ans: "(2-5) + (5-5) + (8-5) = -3 + 0 + 3 = <b>0 ✓</b>." },
        steps: [{ badge: "Split Σ", html: "Σxᵢ - n·x̄ = Σxᵢ - Σxᵢ = <b>0 ✓</b>" }]
      },
      {
        id: "c13_q44", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 3, type: "HOTS (3M)", level: "standard",
        q: "Q44. If the Mode of a data set is 12 and its Mean is 18, find the Median, and also state what happens if Mean = Median = 15.",
        ans: "<div class='step-line'>3 Median = Mode + 2 Mean = 12 + 2(18) = 48 ⇒ <b>Median = 16</b>.</div><div class='step-line'>If Mean = Median = 15: Mode = 3(15) - 2(15) = <b>15</b> (symmetric distribution!).</div><span class='ans-box'>Median = 16 • Symmetric ⇒ Mode = 15</span>",
        teacherNote: "Whenever Mean = Median, the data is balanced and all three measures match!",
        practice: { q: "If Mode = Mean = 40, find Median.", ans: "(40 + 80)/3 = <b>40</b>." },
        steps: [{ badge: "3M = Mo + 2x̄", html: "48/3 = <b>16</b>" }]
      },
      {
        id: "c13_q45", part: "PART E – HOTS / COMPETENCY QUESTIONS", marks: 4, type: "HOTS (Assertion–Reason)", level: "standard",
        q: "Q45. <b>Assertion (A):</b> For computing the Median of an inclusive class distribution (e.g., 1–5, 6–10), converting to exclusive form (0.5–5.5, 5.5–10.5) is essential.<br><b>Reason (R):</b> Using unadjusted lower limits and class sizes causes errors in both l and h.",
        ans: "<div class='step-line'>In Q25 (145–153 → 144.5–153.5), unadjusted l = 145 and h = 8 would give the WRONG median! Both A and R are <b>TRUE</b>, and R explains A.</div><span class='ans-box'>Both A and R are true, and R is the correct explanation of A.</span>",
        teacherNote: "Mean doesn't need ±0.5 conversion, while Median AND Mode ALWAYS do!",
        practice: { q: "Does Mean change when 118–126 is converted to 117.5–126.5?", ans: "<b>No</b> — both have midpoint xᵢ = 122!" },
        steps: [{ badge: "Verify", html: "l and h both shift ⇒ Both true &amp; linked." }]
      },

      /* ==================== PART F – 5 MARK LONG ANSWER QUESTIONS (3) ==================== */
      {
        id: "c13_q46", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q46. The marks scored by 80 students in a Mathematics test are given below:<br><b>0–10:</b> 6 &nbsp;•&nbsp; <b>10–20:</b> 10 &nbsp;•&nbsp; <b>20–30:</b> 16 &nbsp;•&nbsp; <b>30–40:</b> 24 &nbsp;•&nbsp; <b>40–50:</b> 14 &nbsp;•&nbsp; <b>50–60:</b> 10.<br>Find: (i) the <b>Mean</b> (using Step-Deviation Method), (ii) the <b>Mode</b>, (iii) the <b>Median</b>, and (iv) verify how closely the empirical relationship <b>3 Median ≈ Mode + 2 Mean</b> holds.",
        ans: "<div class='step-line'><b>(i) Mean (Step-Deviation, a = 35, h = 10):</b><br>xᵢ = 5, 15, 25, 35, 45, 55 • uᵢ = (xᵢ - 35)/10 = -3, -2, -1, 0, +1, +2.<br>fᵢuᵢ = -18, -20, -16, 0, +14, +20 ⇒ <b>Σfᵢuᵢ = -20</b>; Σfᵢ = <b>80</b>.<br>x̄ = 35 + 10 × (-20/80) = 35 - 2.5 = <b>32.5 marks</b>.</div><div class='step-line'><b>(ii) Mode (Modal class = 30–40):</b><br>l = 30, h = 10, f₀ = 16, f₁ = 24, f₂ = 14.<br>Mode = 30 + [(24 - 16) / (48 - 16 - 14)] × 10 = 30 + (8/18) × 10 = 30 + 40/9 ≈ <b>34.44 marks</b>.</div><div class='step-line'><b>(iii) Median (n/2 = 40):</b><br>cf = 6, 16, 32, 56, 70, 80 ⇒ first cf ≥ 40 is 56 ⇒ median class = <b>30–40</b>.<br>l = 30, h = 10, preceding cf = 32, f = 24.<br>Median = 30 + [(40 - 32) / 24] × 10 = 30 + (8/24) × 10 = 30 + 10/3 ≈ <b>33.33 marks</b>.</div><div class='step-line'><b>(iv) Empirical Check:</b><br>LHS: 3 × 33.333 = <b>100.00</b>.<br>RHS: 34.444 + 2(32.5) = 34.444 + 65 = <b>99.44</b> (diff = 0.56 — very close ✓!).</div><span class='ans-box'>Mean: 32.5 • Mode: 34.44 • Median: 33.33</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 480 285' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Grouped frequency distribution histogram highlighting modal class 30 to 40 with f0, f1, f2, class width h, and graphical mode line'><rect x='2' y='2' width='476' height='281' rx='10' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.5'/><text x='240' y='23' font-family='system-ui,sans-serif' font-size='13' font-weight='800' fill='#0f172a' text-anchor='middle'>Grouped Frequency Histogram (Highlighting Modal Class 30–40)</text><line x1='60' y1='190' x2='430' y2='190' stroke='#e2e8f0' stroke-width='1'/><line x1='60' y1='157' x2='430' y2='157' stroke='#e2e8f0' stroke-width='1'/><line x1='60' y1='125' x2='430' y2='125' stroke='#e2e8f0' stroke-width='1'/><line x1='60' y1='92' x2='430' y2='92' stroke='#e2e8f0' stroke-width='1'/><line x1='60' y1='60' x2='430' y2='60' stroke='#e2e8f0' stroke-width='1'/><rect x='60' y='183' width='60' height='39' fill='#cbd5e1' stroke='#0f172a' stroke-width='1.6'/><rect x='120' y='157' width='60' height='65' fill='#cbd5e1' stroke='#0f172a' stroke-width='1.6'/><rect x='180' y='118' width='60' height='104' fill='#bfdbfe' stroke='#0f172a' stroke-width='1.8'/><rect x='240' y='66' width='60' height='156' fill='#fcd34d' stroke='#0f172a' stroke-width='2.2'/><rect x='300' y='131' width='60' height='91' fill='#bfdbfe' stroke='#0f172a' stroke-width='1.8'/><rect x='360' y='157' width='60' height='65' fill='#cbd5e1' stroke='#0f172a' stroke-width='1.6'/><line x1='240' y1='66' x2='300' y2='131' stroke='#b91c1c' stroke-width='1.4' stroke-dasharray='4 2'/><line x1='300' y1='66' x2='240' y2='118' stroke='#b91c1c' stroke-width='1.4' stroke-dasharray='4 2'/><line x1='266.7' y1='94.9' x2='266.7' y2='222' stroke='#b91c1c' stroke-width='1.8' stroke-dasharray='4 2'/><circle cx='266.7' cy='94.9' r='3.5' fill='#b91c1c'/><line x1='60' y1='222' x2='440' y2='222' stroke='#0f172a' stroke-width='2'/><line x1='60' y1='42' x2='60' y2='222' stroke='#0f172a' stroke-width='2'/><text x='90' y='177' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#334155' text-anchor='middle'>6</text><text x='150' y='151' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#334155' text-anchor='middle'>10</text><text x='210' y='111' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#1e3a8a' text-anchor='middle'>f₀ = 16</text><text x='270' y='54' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#9a3412' text-anchor='middle'>f₁ = 24 (Modal)</text><text x='330' y='124' font-family='system-ui,sans-serif' font-size='11' font-weight='800' fill='#1e3a8a' text-anchor='middle'>f₂ = 14</text><text x='390' y='151' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#334155' text-anchor='middle'>10</text><line x1='243' y1='206' x2='297' y2='206' stroke='#0f172a' stroke-width='1.4'/><polyline points='248,202 243,206 248,210' fill='none' stroke='#0f172a' stroke-width='1.4'/><polyline points='292,202 297,206 292,210' fill='none' stroke='#0f172a' stroke-width='1.4'/><text x='270' y='199' font-family='system-ui,sans-serif' font-size='10' font-weight='800' fill='#0f172a' text-anchor='middle'>h = 10</text><rect x='304' y='74' width='120' height='22' rx='5' fill='#fee2e2' stroke='#b91c1c' stroke-width='1.2'/><text x='364' y='89' font-family='system-ui,sans-serif' font-size='10' font-weight='800' fill='#991b1b' text-anchor='middle'>Mode = 34.44</text><line x1='270' y1='94' x2='304' y2='86' stroke='#b91c1c' stroke-width='1.1'/><text x='60' y='239' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a' text-anchor='middle'>0</text><text x='120' y='239' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a' text-anchor='middle'>10</text><text x='180' y='239' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a' text-anchor='middle'>20</text><text x='240' y='239' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#9a3412' text-anchor='middle'>30</text><text x='300' y='239' font-family='system-ui,sans-serif' font-size='10.5' font-weight='800' fill='#9a3412' text-anchor='middle'>40</text><text x='360' y='239' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a' text-anchor='middle'>50</text><text x='420' y='239' font-family='system-ui,sans-serif' font-size='10.5' font-weight='700' fill='#0f172a' text-anchor='middle'>60</text><text x='245' y='262' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a' text-anchor='middle'>Marks (Class Intervals, width h = 10)</text><text x='51' y='226' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#475569' text-anchor='end'>0</text><text x='51' y='193' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#475569' text-anchor='end'>5</text><text x='51' y='160' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#475569' text-anchor='end'>10</text><text x='51' y='128' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#475569' text-anchor='end'>15</text><text x='51' y='95' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#475569' text-anchor='end'>20</text><text x='51' y='63' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#475569' text-anchor='end'>25</text><text x='20' y='132' font-family='system-ui,sans-serif' font-size='11.5' font-weight='800' fill='#0f172a' text-anchor='middle' transform='rotate(-90 20 132)'>Frequency (f)</text></svg><div class='diagram-cap'>Notice the diagonal cross-lines in the modal bar pinpoint Mode = 34.44 (closer to 30 since f₀ = 16 &gt; f₂ = 14).</div></div>",
        teacherNote: "<b>All-in-One 5-Mark Board Model!</b> Always sanity-check that BOTH Mode (34.44) and Median (33.33) lie cleanly inside <b>30–40</b>, and note that 3 Median ≈ Mode + 2 Mean is an <i>approximate</i> empirical check!",
        practice: { q: "Verify the Direct Mean of this same table by computing Σfᵢxᵢ / 80.", ans: "30 + 150 + 400 + 840 + 630 + 550 = <b>2600</b> ⇒ 2600 / 80 = <b>32.5 marks ✓</b>." },
        steps: [
          {
            badge: "Step 1: Mean via Step-Deviation",
            html: "<div class='bb-factor-box'>Choose a = 35, h = 10 • Σfᵢ = <b>80</b><br>fᵢuᵢ: 6(-3) + 10(-2) + 16(-1) + 24(0) + 14(1) + 10(2)<br>= -18 - 20 - 16 + 0 + 14 + 20 = <b>-20</b><br>x̄ = 35 + 10 × (-20/80) = 35 - 2.5 = <span class='bb-ans-pill'>32.5 marks</span></div>",
            note: "Picking the middle-ish class mark a = 35 turns large marks into tiny integers -3 to +2! Watch the minus sign on Σfᵢuᵢ = -20.",
            speech: "First compute the mean using step deviation with assumed mean 35 and class width 10. Multiplying each frequency by u i gives minus 18, minus 20, minus 16, 0, plus 14, and plus 20. They sum to minus 20. So the mean equals 35 plus 10 times minus 20 by 80, which is 35 minus 2.5, equal to 32.5 marks."
          },
          {
            badge: "Step 2: Mode (Modal Class 30–40)",
            html: "<div class='bb-factor-box'>Max frequency f₁ = 24 ⇒ modal class <b>30–40</b><br>l = 30, h = 10, f₀ = 16, f₁ = 24, f₂ = 14<br>Mode = 30 + [(24 - 16) / (48 - 16 - 14)] × 10<br>= 30 + (8/18) × 10 = 30 + 4.44 = <span class='bb-ans-pill'>34.44 marks</span></div>",
            note: "Check the histogram: because f₀ (16) is slightly higher than f₂ (14), the Mode sits slightly left of midpoint 35 — exactly at 34.44!",
            speech: "The highest frequency is 24, so the modal class is 30 to 40, with f 0 equal to 16 and f 2 equal to 14. Plugging into the mode formula gives 30 plus 8 divided by 18, times 10. That is 30 plus 4.44, giving a mode of 34.44 marks."
          },
          {
            badge: "Step 3: Median (n/2 = 40)",
            html: "<div class='bb-factor-box'>cf: 6, 16, <b>32</b>, <b>56</b>, 70, 80<br>n/2 = 40 ⇒ median class <b>30–40</b> (l=30, cf=32, f=24, h=10)<br>Median = 30 + [(40 - 32)/24] × 10 = 30 + 10/3 = <span class='bb-ans-pill'>33.33 marks</span></div>",
            note: "Remember: ALWAYS plug the cumulative frequency of the class BEFORE the median class (32, NOT 56!).",
            speech: "Next build the cumulative frequency column: 6, 16, 32, 56, 70, 80. Half of 80 is 40, so the first cumulative frequency at least 40 is 56, giving median class 30 to 40. Using preceding c f equal to 32 and frequency 24 gives 30 plus 8 by 24 times 10, which is 33.33 marks."
          },
          {
            badge: "Step 4: Empirical Verification",
            html: "<div class='bb-factor-box'>3 Median = 3 × 33.333 = <b>100.00</b><br>Mode + 2 Mean = 34.444 + 2(32.5) = <b>99.44</b><br>Difference = 0.56 (very close ✓)</div><div class='bb-sub-ans'>Final: Mean = 32.5 • Mode = 34.44 • Median = 33.33</div>",
            note: "The empirical rule checks that all three measures are consistent with each other — zero silly sign or slip errors!",
            speech: "Finally verify the empirical relation. Three times the median is 100. Mode plus twice the mean is 34.44 plus 65, equal to 99.44. The two values match closely, confirming all three calculations."
          }
        ]
      },
      {
        id: "c13_q47", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q47. A school counsellor surveyed the daily recreational screen time (in minutes) of 50 teenagers and recorded the data in <b>inclusive</b> classes:<br><b>21–30:</b> 4 &nbsp;•&nbsp; <b>31–40:</b> 8 &nbsp;•&nbsp; <b>41–50:</b> 14 &nbsp;•&nbsp; <b>51–60:</b> 12 &nbsp;•&nbsp; <b>61–70:</b> 7 &nbsp;•&nbsp; <b>71–80:</b> 5.<br>(i) Convert the classes into continuous (exclusive) form and state the class width h.<br>(ii) Find the <b>Mean</b> daily screen time.<br>(iii) Find the <b>Mode</b>.<br>(iv) Find the <b>Median</b>.<br>(v) What percentage of teenagers spend more than 50.5 minutes per day?",
        ans: "<div class='step-line'><b>(i) Continuous (exclusive) classes (±0.5):</b><br>20.5–30.5 (4), 30.5–40.5 (8), 40.5–50.5 (14), 50.5–60.5 (12), 60.5–70.5 (7), 70.5–80.5 (5).<br>Class width <b>h = 30.5 - 20.5 = 10 min</b> (NOT 9!).</div><div class='step-line'><b>(ii) Mean (Step-Deviation, a = 45.5, h = 10):</b><br>xᵢ = 25.5, 35.5, 45.5, 55.5, 65.5, 75.5 • uᵢ = -2, -1, 0, +1, +2, +3.<br>fᵢuᵢ = -8, -8, 0, +12, +14, +15 ⇒ <b>Σfᵢuᵢ = +25</b>; Σfᵢ = 50.<br>x̄ = 45.5 + 10 × (25/50) = 45.5 + 5 = <b>50.5 minutes</b>.</div><div class='step-line'><b>(iii) Mode (Modal class = 40.5–50.5):</b><br>l = 40.5, h = 10, f₀ = 8, f₁ = 14, f₂ = 12.<br>Mode = 40.5 + [(14 - 8) / (28 - 8 - 12)] × 10 = 40.5 + (6/8) × 10 = 40.5 + 7.5 = <b>48.0 minutes</b>.</div><div class='step-line'><b>(iv) Median (n/2 = 25):</b><br>cf = 4, 12, 26, 38, 45, 50 ⇒ first cf ≥ 25 is 26 ⇒ median class = <b>40.5–50.5</b>.<br>l = 40.5, h = 10, preceding cf = 12, f = 14.<br>Median = 40.5 + [(25 - 12) / 14] × 10 = 40.5 + 130/14 = 40.5 + 9.29 ≈ <b>49.79 minutes</b>.</div><div class='step-line'><b>(v) Teenagers &gt; 50.5 min:</b><br>12 + 7 + 5 = 24 out of 50 ⇒ (24/50) × 100% = <b>48%</b>.</div><span class='ans-box'>h = 10 • Mean: 50.5 min • Mode: 48.0 min • Median: 49.79 min • 48%</span>",
        teacherNote: "<b>#1 Inclusive-Class Trap:</b> Converting 21–30 → <b>20.5–30.5</b> changes BOTH the lower limit l (41 → 40.5) AND the class width h (9 → 10)! Check empirical rule: 3(49.79) = 149.37 vs 48 + 2(50.5) = 149.00 ✓!",
        practice: { q: "Convert 1–10, 11–20, 21–30 into continuous form and state h and the midpoint of the middle class.", ans: "0.5–10.5, 10.5–20.5, 20.5–30.5 • <b>h = 10</b> • midpoint = <b>15.5</b>." },
        steps: [
          {
            badge: "Step 1: Convert Inclusive → Continuous",
            html: "<div class='bb-factor-box'>Gap = 31 - 30 = 1 ⇒ adjustment = ±0.5<br>20.5–30.5 (4), 30.5–40.5 (8), <b>40.5–50.5 (14)</b>,<br>50.5–60.5 (12), 60.5–70.5 (7), 70.5–80.5 (5)<br>True class width: h = 30.5 - 20.5 = <span class='bb-ans-pill'>h = 10</span></div>",
            note: "ALWAYS convert inclusive classes before Mode or Median! Notice h is 10, not 9.",
            speech: "Because the intervals jump from 30 to 31, subtract 0.5 from every lower limit and add 0.5 to every upper limit. That gives continuous classes 20.5 to 30.5, up to 70.5 to 80.5, with true class width h equal to 10."
          },
          {
            badge: "Step 2: Mean (Step-Deviation)",
            html: "<div class='bb-factor-box'>a = 45.5, h = 10, Σfᵢ = 50<br>Σfᵢuᵢ = -8 - 8 + 0 + 12 + 14 + 15 = <b>+25</b><br>Mean = 45.5 + 10 × (25/50) = 45.5 + 5 = <span class='bb-ans-pill'>50.5 min</span></div>",
            note: "Fun check: class marks of 21–30 and 20.5–30.5 are both 25.5, so Mean is identical either way!",
            speech: "Using assumed mean 45.5 and width 10, the f i u i values are minus 8, minus 8, 0, 12, 14, and 15, summing to plus 25. So the mean equals 45.5 plus 10 times 25 by 50, which is 50.5 minutes."
          },
          {
            badge: "Step 3: Mode & Median",
            html: "<div class='bb-factor-box'><b>Mode (40.5–50.5):</b> 40.5 + [(14-8)/(28-8-12)] × 10<br>= 40.5 + (6/8) × 10 = <span class='bb-ans-pill'>48.0 min</span><br><br><b>Median (n/2 = 25, cf = 12, f = 14):</b><br>40.5 + [(25 - 12)/14] × 10 = 40.5 + 9.29 = <span class='bb-ans-pill'>49.79 min</span></div>",
            note: "Both Mode and Median share the class 40.5–50.5! Notice using l = 41 or h = 9 would ruin both answers.",
            speech: "Both mode and median lie in class 40.5 to 50.5. For mode, 40.5 plus 6 divided by 8 times 10 gives exactly 48.0 minutes. For median, n by 2 is 25, preceding c f is 12, and f is 14, giving 40.5 plus 130 by 14, which is about 49.79 minutes."
          },
          {
            badge: "Step 4: Percentage Above 50.5 Minutes",
            html: "<div class='bb-factor-box'>Above 50.5 min: 12 + 7 + 5 = <b>24 teenagers</b><br>% = (24 / 50) × 100% = <span class='bb-ans-pill'>48%</span></div><div class='bb-sub-ans'>Final: h=10 • Mean 50.5 • Mode 48.0 • Median 49.79 • 48%</div>",
            note: "Just double the numerator when denominator is 50: 24 × 2 = 48%!",
            speech: "Finally, add the frequencies above 50.5 minutes: 12 plus 7 plus 5 equals 24 teenagers. Out of 50, that is 48 percent."
          }
        ]
      },
      {
        id: "c13_q48", part: "PART F – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "standard",
        q: "Q48. The <b>Median</b> of the following distribution is <b>525</b>. Find the missing frequencies <b>x</b> and <b>y</b> if the total frequency is <b>100</b>:<br><b>0–100:</b> 2 • <b>100–200:</b> 5 • <b>200–300:</b> x • <b>300–400:</b> 12 • <b>400–500:</b> 17 • <b>500–600:</b> 20 • <b>600–700:</b> y • <b>700–800:</b> 9 • <b>800–900:</b> 7 • <b>900–1000:</b> 4.<br>After finding x and y:<br>(ii) identify the modal class and compute the exact <b>Mode</b>,<br>(iii) estimate the <b>Mean</b> using the empirical relationship 3 Median = Mode + 2 Mean.",
        ans: "<div class='step-line'><b>(i) Equation 1 (Sum of frequencies):</b><br>2 + 5 + x + 12 + 17 + 20 + y + 9 + 7 + 4 = 100<br>76 + x + y = 100 ⇒ <b>x + y = 24</b> ... (1).</div><div class='step-line'><b>Cumulative frequencies (cf):</b><br>2, 7, 7 + x, 19 + x, <b>36 + x</b>, 56 + x, 56 + x + y, 65 + x + y, 72 + x + y, 76 + x + y (= 100).</div><div class='step-line'><b>Median = 525 lies in class 500–600:</b><br>l = 500, h = 100, f = 20, preceding <b>cf = 36 + x</b>, n/2 = 50.<br>525 = 500 + [(50 - (36 + x)) / 20] × 100<br>25 = 5 × (14 - x) ⇒ 5 = 14 - x ⇒ <b>x = 9</b>.<br>From (1): y = 24 - 9 = <b>15</b>.</div><div class='step-line'><b>(ii) Mode (with x = 9, y = 15):</b><br>Highest frequency f₁ = 20 ⇒ modal class = <b>500–600</b> (l = 500, h = 100, f₀ = 17, f₂ = 15).<br>Mode = 500 + [(20 - 17) / (40 - 17 - 15)] × 100 = 500 + (3/8) × 100 = 500 + 37.5 = <b>537.5</b>.</div><div class='step-line'><b>(iii) Estimated Mean (Empirical relation):</b><br>3(525) = 537.5 + 2 Mean ⇒ 1575 - 537.5 = 2 Mean<br>1037.5 = 2 Mean ⇒ <b>Mean ≈ 518.75</b>.</div><span class='ans-box'>x = 9, y = 15 • Mode = 537.5 • Est. Mean ≈ 518.75</span>",
        teacherNote: "<b>#1 Standard 041 5-Mark Board Classic (NCERT Ex 13.3)!</b> Watch the bracket trap: <b>50 - (36 + x) = 14 - x</b> (never 14 + x!). Bonus check: exact Direct Mean with x = 9, y = 15 is <b>522</b> — within 3.25 of the empirical estimate 518.75 ✓!",
        practice: { q: "Check Σf = 100 and calculate the exact Direct Mean using x = 9 and y = 15 for the table in Q48.", ans: "Sum = 2+5+9+12+17+20+15+9+7+4 = <b>100 ✓</b>. Σfᵢxᵢ = <b>52,200</b> ⇒ exact Mean = <b>522</b>." },
        steps: [
          {
            badge: "Step 1: Total Frequency Equation",
            html: "<div class='bb-factor-box'>Known sum: 2 + 5 + 12 + 17 + 20 + 9 + 7 + 4 = <b>76</b><br>76 + x + y = 100 ⇒ <span class='bb-ans-pill'>x + y = 24</span> &nbsp;… (1)</div>",
            note: "Always build the frequency-sum equation FIRST before writing cumulative frequencies.",
            speech: "First add all the known frequencies: 2, 5, 12, 17, 20, 9, 7, and 4. That gives 76. Subtracting 76 from the total 100 gives our first equation: x plus y equals 24."
          },
          {
            badge: "Step 2: Locate Median Class & Solve x, y",
            html: "<div class='bb-factor-box'>Median = <b>525</b> ∈ <b>500–600</b> (l=500, h=100, f=20)<br>n/2 = 50 • preceding cf = <b>36 + x</b><br>525 = 500 + [(50 - (36 + x)) / 20] × 100<br>25 = 5(14 - x) ⇒ 5 = 14 - x ⇒ <span class='bb-ans-pill'>x = 9</span><br>From (1): y = 24 - 9 = <span class='bb-ans-pill'>y = 15</span></div>",
            note: "Put parentheses around (36 + x) so the minus sign distributes to BOTH terms: 50 - 36 - x = 14 - x!",
            speech: "Since the median is 525, the median class is 500 to 600. The cumulative frequency before this class is 36 plus x, and its frequency is 20. Carefully subtract inside brackets: 50 minus 36 minus x equals 14 minus x. Cancelling 100 by 20 leaves 5. So 25 equals 5 times 14 minus x, giving 5 equals 14 minus x, hence x equals 9. From equation 1, y equals 24 minus 9, which is 15."
          },
          {
            badge: "Step 3: Exact Mode (with x = 9, y = 15)",
            html: "<div class='bb-factor-box'>Modal class: <b>500–600</b> (f₀ = 17, f₁ = 20, f₂ = 15)<br>Mode = 500 + [(20 - 17)/(40 - 17 - 15)] × 100<br>= 500 + (3/8) × 100 = 500 + 37.5 = <span class='bb-ans-pill'>537.5</span></div>",
            note: "Double-check f₁ = 20 is strictly larger than BOTH f₀ = 17 and f₂ = y = 15, confirming 500–600 is the modal class!",
            speech: "Substituting x as 9 and y as 15 confirms 500 to 600 is also the modal class, with frequency 20. Plugging f 0 as 17 and f 2 as 15 gives 500 plus 3 divided by 8 times 100, which equals 537.5."
          },
          {
            badge: "Step 4: Estimate Mean (Empirical Rule)",
            html: "<div class='bb-factor-box'>3 Median = Mode + 2 Mean<br>3(525) = 537.5 + 2 Mean<br>1575 - 537.5 = 1037.5 = 2 Mean<br>Mean ≈ 1037.5 ÷ 2 = <span class='bb-ans-pill'>518.75</span></div><div class='bb-sub-ans'>Final: x = 9, y = 15 • Mode = 537.5 • Est. Mean ≈ 518.75</div>",
            note: "Exact Mean of this table is 522, showing how close the empirical estimate 518.75 is!",
            speech: "Finally apply 3 median equals mode plus 2 mean. Three times 525 is 1575. Subtracting 537.5 gives 1037.5, and dividing by 2 gives an estimated mean of 518.75."
          }
        ]
      }
    ],
    mcqs: [
      { q: "Empirical relation between Mean, Median, Mode:", options: ["3 Mean = Mode + 2 Median", "3 Median = Mode + 2 Mean", "2 Median = Mode + 3 Mean", "Mode = 2 Median - 3 Mean"], ans: 1, exp: "3 Median = Mode + 2 Mean." },
      { q: "If Mean = 20 and Median = 22, Mode =", options: ["24", "26", "28", "18"], ans: 1, exp: "66 - 40 = 26." },
      { q: "Class mark of 25–35:", options: ["10", "25", "30", "35"], ans: 2, exp: "(25+35)/2 = 30." },
      { q: "Inclusive class 118–126 in continuous form:", options: ["117.5–126.5", "118.5–125.5", "117–127", "118–126.5"], ans: 0, exp: "Subtract 0.5, add 0.5." },
      { q: "Class size h of 117.5–126.5:", options: ["8", "8.5", "9", "9.5"], ans: 2, exp: "126.5 - 117.5 = 9." },
      { q: "If mean of x, x+2, x+4, x+6, x+8 is 11, x =", options: ["5", "6", "7", "8"], ans: 2, exp: "x + 4 = 11 ⇒ 7." },
      { q: "If Σfᵢ = 30 and Σfᵢxᵢ = 750, mean =", options: ["20", "22", "25", "30"], ans: 2, exp: "750/30 = 25." },
      { q: "Modal class of 0–10(4), 10–20(7), 20–30(15), 30–40(8):", options: ["10–20", "20–30", "30–40", "15"], ans: 1, exp: "Max f = 15." },
      { q: "If Σfᵢ = 50, a = 150, Σfᵢdᵢ = -240, mean =", options: ["145.2", "154.8", "146", "140.4"], ans: 0, exp: "150 - 4.8 = 145.2." },
      { q: "Mean of first 10 prime numbers:", options: ["12.5", "12.9", "13.0", "11.9"], ans: 1, exp: "129/10 = 12.9." },
      { q: "In Median formula, cf refers to:", options: ["median class cf", "preceding class cf", "next class cf", "total n"], ans: 1, exp: "Class before median class." },
      { q: "In Median = 28.5 (n=60), 0–10(5),10–20(x),20–30(20),30–40(15),40–50(y),50–60(5):", options: ["x=8, y=7", "x=7, y=8", "x=9, y=6", "x=6, y=9"], ans: 0, exp: "25-x = 17 ⇒ x=8." },
      { q: "Mean of squares of first 5 natural numbers:", options: ["9", "10", "11", "12"], ans: 2, exp: "55/5 = 11." },
      { q: "If every observation increases by 5, the mean:", options: ["stays same", "increases by 5", "multiplies by 5", "decreases by 5"], ans: 1, exp: "Shifts right by 5." },
      { q: "Combined mean of 30 students (avg 72) and 20 students (avg 82):", options: ["75", "76", "77", "78"], ans: 1, exp: "3800/50 = 76." },
      { q: "Assertion (A): If every observation in a data set is increased by 7, its Mean increases by 7 while the class width h remains unchanged. Reason (R): Adding a constant c to every observation shifts all values by c without changing the spacing between them.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 0, exp: "Shifting every observation by +7 adds +7 to the mean and leaves spacing (class width h) unchanged; R explains A." },
      { q: "Assertion (A): Converting an inclusive distribution (like 11–20, 21–30) into continuous form (10.5–20.5, 20.5–30.5) changes the value of the Mean. Reason (R): The class marks of 11–20 and 10.5–20.5 are both equal to 15.5.", options: ["Both A and R are true, and R is the correct explanation of A.", "Both A and R are true, but R is NOT the correct explanation of A.", "A is true, but R is false.", "A is false, but R is true."], ans: 3, exp: "Because class marks stay identical (15.5), the Mean does NOT change (A false, R true)." }
    ]
  }
]);
