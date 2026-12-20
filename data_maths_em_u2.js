// Class 10 Mathematics - Unit 2: Numbers and Sequences
// Tamil Nadu State Board Samacheer Kalvi Digital Guide (English Medium)
// Standard Public Exam Model Solutions, Blackboard Steps & Formulas

const MATHS_EM_UNIT_2_DATA = {
  "unitId": "math_em_u2",
  "unitName": "Unit 2: Numbers and Sequences",
  "subject": "Mathematics (English Medium)",
  "syllabus": "Tamil Nadu State Board Samacheer Kalvi Class 10 Mathematics",
  "formulas": [
    {
      "title": "Euclid's Division Lemma",
      "rule": "a = bq + r, where 0 ≤ r &lt; b (a: dividend, b: divisor, q: quotient, r: remainder)"
    },
    {
      "title": "Modular Arithmetic",
      "rule": "a ≡ b (mod m) implies (a - b) is divisible by m, i.e., a - b = km for integer k"
    },
    {
      "title": "Arithmetic Progression (AP) - nth Term",
      "rule": "tₙ = a + (n - 1)d, where a = first term, d = t₂ - t₁ (common difference)"
    },
    {
      "title": "Arithmetic Progression - Number of Terms",
      "rule": "n = [(l - a) / d] + 1, where l = last term"
    },
    {
      "title": "Arithmetic Progression - Sum of n Terms",
      "rule": "Sₙ = (n / 2) [2a + (n - 1)d] = (n / 2) [a + l]"
    },
    {
      "title": "Geometric Progression (GP) - nth Term",
      "rule": "tₙ = a · rⁿ⁻¹, where r = t₂ / t₁ (common ratio)"
    },
    {
      "title": "Geometric Progression - Sum of n Terms",
      "rule": "Sₙ = a(rⁿ - 1) / (r - 1) for r > 1, Sₙ = a(1 - rⁿ) / (1 - r) for r < 1"
    },
    {
      "title": "Special Series (First n Natural Numbers)",
      "rule": "1 + 2 + 3 + ... + n = n(n + 1) / 2"
    },
    {
      "title": "Special Series (Sum of Squares)",
      "rule": "1² + 2² + 3² + ... + n² = n(n + 1)(2n + 1) / 6"
    },
    {
      "title": "Special Series (Sum of Cubes)",
      "rule": "1³ + 2³ + 3³ + ... + n³ = [n(n + 1) / 2]² = (Σn)²"
    }
  ],
  "subSections": [
    {
      "id": "sec_em_2_1",
      "title": "Exercise 2.1 & 2.2: Euclid's Division Lemma and Fundamental Theorem of Arithmetic",
      "author": "Chapter 2: Numbers and Sequences",
      "questions": [
        {
          "id": "m_em_2_1",
          "type": "1m",
          "mark": "1 Mark",
          "examTag": "Govt Model",
          "q": "Euclid's division lemma states that for positive integers a and b, there exist unique integers q and r such that a = bq + r, where r must satisfy:",
          "options": [
            "A) 0 &lt; r &lt; b",
            "B) 0 ≤ r ≤ b",
            "C) 0 ≤ r &lt; b",
            "D) 0 &lt; r ≤ b"
          ],
          "ans": "Answer: <b>C) 0 ≤ r &lt; b</b>. By Euclid's Division Lemma, the remainder r is always non-negative and strictly less than the divisor b.",
          "explanation": "The remainder cannot be negative and cannot be equal to or greater than the divisor."
        },
        {
          "id": "m_em_2_mcq_2",
          "type": "1m",
          "mark": "1 Mark",
          "q": "If 13824 = 2ᵃ × 3ᵇ, then the values of a and b are ________.",
          "options": [
            "A) a = 9, b = 3",
            "B) a = 7, b = 3",
            "C) a = 8, b = 2",
            "D) a = 6, b = 4"
          ],
          "ans": "Answer: <b>A) a = 9, b = 3</b>. 13824 = 2⁹ × 3³ = 512 × 27 = 13824. Hence a = 9, b = 3.",
          "explanation": "Prime factorizing 13824 gives 2⁹ × 3³."
        },
        {
          "id": "m_em_2_mcq_3",
          "type": "1m",
          "mark": "1 Mark",
          "q": "The least positive integer divisible by all numbers from 1 to 10 (inclusive) is ________.",
          "options": [
            "A) 100",
            "B) 504",
            "C) 2520",
            "D) 5040"
          ],
          "ans": "Answer: <b>C) 2520</b>. LCM(1 to 10) = 2³ × 3² × 5 × 7 = 2520.",
          "explanation": "LCM of numbers 1 through 10 is 2520."
        },
        {
          "id": "m_em_2_mcq_4",
          "type": "1m",
          "mark": "1 Mark",
          "q": "The remainder when 7 × 11 × 13 + 13 is divided by 13 is ________.",
          "options": [
            "A) 1",
            "B) 0",
            "C) 7",
            "D) 11"
          ],
          "ans": "Answer: <b>B) 0</b>. 7 × 11 × 13 + 13 = 13 × (77 + 1) = 13 × 78, which is completely divisible by 13.",
          "explanation": "13 is a common factor, leaving remainder 0."
        },
        {
          "id": "m_em_2_mcq_5",
          "type": "1m",
          "mark": "1 Mark",
          "q": "If the first term of an A.P. is 5 and the common difference is 3, the 10th term t₁₀ is ________.",
          "options": [
            "A) 30",
            "B) 32",
            "C) 35",
            "D) 28"
          ],
          "ans": "Answer: <b>B) 32</b>. In an A.P., tₙ = a + (n - 1)d. Here t₁₀ = 5 + (10 - 1) × 3 = 5 + 27 = 32.",
          "explanation": "t₁₀ = 5 + 9(3) = 32."
        },
        {
          "id": "m_em_2_mcq_6",
          "type": "1m",
          "mark": "1 Mark",
          "q": "The sum of the first n natural numbers 1 + 2 + 3 + ... + n is given by ________.",
          "options": [
            "A) n²",
            "B) n(n + 1) / 2",
            "C) [n(n + 1) / 2]²",
            "D) n(2n + 1)"
          ],
          "ans": "Answer: <b>B) n(n + 1) / 2</b>. The sum of the first n natural numbers is Sₙ = n(n + 1) / 2.",
          "explanation": "Standard sum formula for first n natural numbers."
        },
        {
          "id": "m_em_2_mcq_7",
          "type": "1m",
          "mark": "1 Mark",
          "q": "The sum of the first n odd natural numbers 1 + 3 + 5 + ... + (2n - 1) is ________.",
          "options": [
            "A) 2n - 1",
            "B) n(n + 1)",
            "C) n²",
            "D) n(n - 1)"
          ],
          "ans": "Answer: <b>C) n²</b>. The sum of the first n odd positive integers is always n².",
          "explanation": "Sum of first n odd numbers is n²."
        },
        {
          "id": "m_em_2_mcq_8",
          "type": "1m",
          "mark": "1 Mark",
          "q": "If three terms a, b, c are in Arithmetic Progression (A.P.), then ________.",
          "options": [
            "A) b² = ac",
            "B) 2b = a + c",
            "C) b = a + c",
            "D) 2a = b + c"
          ],
          "ans": "Answer: <b>B) 2b = a + c</b>. Since common difference d = b - a = c - b, we have 2b = a + c.",
          "explanation": "In an A.P., 2b = a + c."
        },
        {
          "id": "m_em_2_mcq_9",
          "type": "1m",
          "mark": "1 Mark",
          "q": "The next term of the geometric sequence 3/16, 1/8, 1/12, 1/18, ... is ________.",
          "options": [
            "A) 1/24",
            "B) 1/27",
            "C) 2/27",
            "D) 1/36"
          ],
          "ans": "Answer: <b>B) 1/27</b>. Common ratio r = (1/8) / (3/16) = 2/3. Next term = (1/18) × (2/3) = 1/27.",
          "explanation": "Multiplying previous term by ratio 2/3 gives 1/27."
        },
        {
          "id": "m_em_2_mcq_10",
          "type": "1m",
          "mark": "1 Mark",
          "q": "Find the least positive value of x such that 8x ≡ 1 (mod 11).",
          "options": [
            "A) 7",
            "B) 5",
            "C) 3",
            "D) 2"
          ],
          "ans": "Answer: <b>A) 7</b>. For x = 7: 8(7) = 56. 56 - 1 = 55 = 11 × 5. Hence least positive x is 7.",
          "explanation": "8 × 7 = 56 ≡ 1 (mod 11)."
        },
        {
          "id": "m_em_2_2",
          "type": "2m",
          "mark": "2 Marks",
          "examYear": "2023",
          "examTag": "2023*",
          "isImportant": true,
          "q": "Use Euclid's Division Algorithm to find the Highest Common Factor (HCF) of 340 and 412.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Step-by-Step Evaluation:</b><br><br>\n            Euclid's division algorithm is based on the formula:<br>\n            <div style=\"background:rgba(0,0,0,0.45); padding:10px 14px; border-radius:8px; border:1.5px dashed #fde047; border-left:4px solid #facc15; margin:8px 0; font-weight:800; color:#fde047; text-shadow:0 0 2px rgba(253,224,71,0.6);\">\n              Dividend (a) = Divisor (b) × Quotient (q) + Remainder (r), where 0 ≤ r &lt; b\n            </div>\n            We apply this step-by-step until the remainder becomes 0.<br><br>\n            <b>Step 1:</b> Since 412 &gt; 340, we divide 412 by 340:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>412 = 340 × 1 + 72</b> (The remainder is 72 ≠ 0)<br><br>\n            <b>Step 2:</b> Now apply the lemma to the new dividend 340 and divisor 72:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>340 = 72 × 4 + 52</b> (The remainder is 52 ≠ 0)<br><br>\n            <b>Step 3:</b> Apply the lemma to 72 and 52:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>72 = 52 × 1 + 20</b> (The remainder is 20 ≠ 0)<br><br>\n            <b>Step 4:</b> Apply the lemma to 52 and 20:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>52 = 20 × 2 + 12</b> (The remainder is 12 ≠ 0)<br><br>\n            <b>Step 5:</b> Apply the lemma to 20 and 12:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>20 = 12 × 1 + 8</b> (The remainder is 8 ≠ 0)<br><br>\n            <b>Step 6:</b> Apply the lemma to 12 and 8:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>12 = 8 × 1 + 4</b> (The remainder is 4 ≠ 0)<br><br>\n            <b>Step 7:</b> Apply the lemma to 8 and 4:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>8 = 4 × 2 + 0</b> (The remainder has now become 0)<br><br>\n            The divisor at this final stage is <b>4</b>, which is the required HCF.<br>\n            <div style=\"background:#dcfce7; color:#15803d; padding:10px 14px; border-radius:8px; font-weight:800; font-size:15px; margin-top:8px;\">\n              The Highest Common Factor (HCF) of 340 and 412 is 4.\n            </div>\n          </div>",
          "explanation": "Repeat division step by step until the remainder is zero; the divisor at this final stage is the HCF.",
          "blackboard": {
            "title": "Euclid's Division Algorithm: HCF of 340 and 412",
            "engTitle": "Euclid's Division Algorithm: Step-by-Step Teaching",
            "steps": [
              {
                "stepNum": 0,
                "badge": "📐 Concept & Formula",
                "badgeEn": "📐 Concept & Formula",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Euclid's Division Algorithm (Formula)</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">Basic Formula:</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#ffffff; margin:6px 0;\">\n                      Dividend (a) = Divisor (b) × Quotient (q) + Remainder (r)\n                    </div>\n                    <div class=\"bb-line\" style=\"color:#fde047; font-size:15px; font-weight:700;\">\n                      where 0 ≤ r &lt; b\n                    </div>\n                  </div>\n                  <div class=\"bb-box-yellow\" style=\"margin-top:10px;\">\n                    <div class=\"bb-line\" style=\"font-size:14px; color:#ffffff; line-height:1.6;\">\n                      💡 We apply this division lemma step-by-step repeatedly until the remainder <b>r</b> becomes <b>0</b>.\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Let us understand the step-by-step evaluation. Euclid's division algorithm is based on the formula: Dividend a equals Divisor b times Quotient q plus Remainder r, where r is greater than or equal to 0 and strictly less than b. We will apply this step-by-step until the remainder becomes 0.",
                "audioScriptTa": "யூக்ளிடின் வகுத்தல் வழிமுறை சூத்திரம்: வகுபடும் எண் a சமம் வகுக்கும் எண் b பெருக்கல் ஈவு q கூட்டல் மீதி r; இங்கு மீதி r பூஜ்ஜியம் அல்லது பூஜ்ஜியத்தை விடப் பெரியது மற்றும் b-ஐ விடச் சிறியது. மீதி பூஜ்ஜியம் வரும் வரை நாம் இதனைப் படிப் படியாகச் செய்வோம்.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Euclid's Division Algorithm (Formula)</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">Basic Formula:</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#ffffff; margin:6px 0;\">\n                      Dividend (a) = Divisor (b) × Quotient (q) + Remainder (r)\n                    </div>\n                    <div class=\"bb-line\" style=\"color:#fde047; font-size:15px; font-weight:700;\">\n                      where 0 ≤ r &lt; b\n                    </div>\n                  </div>\n                  <div class=\"bb-box-yellow\" style=\"margin-top:10px;\">\n                    <div class=\"bb-line\" style=\"font-size:14px; color:#ffffff; line-height:1.6;\">\n                      💡 We apply this division lemma step-by-step repeatedly until the remainder <b>r</b> becomes <b>0</b>.\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 1,
                "badge": "① Step 1: Divide 412 by 340",
                "badgeEn": "① Step 1: Divide 412 by 340",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 1: First Division</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">Comparing the two numbers: <b>412 &gt; 340</b></div>\n                    <div class=\"bb-line\" style=\"font-size:14px; color:#93c5fd; margin-top:4px;\">We divide 412 by 340:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      412 = 340 × 1 + 72\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 1, Remainder r = 72 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Step 1: Since 412 is greater than 340, we divide 412 by 340. 340 goes 1 time, with a remainder of 72. 412 equals 340 times 1 plus 72. The remainder is 72, which is not equal to 0. So we proceed to step 2.",
                "audioScriptTa": "படி 1: இங்கு 412 என்பது 340-ஐ விடப் பெரியது. எனவே 412-ஐ 340-ஆல் வகுக்கிறோம். 412 சமம் 340 பெருக்கல் 1 கூட்டல் 72. இங்கு மீதி 72 பூஜ்ஜியம் அல்ல. எனவே அடுத்த படிநிலைக்குச் செல்வோம்.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 1: First Division</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">Comparing the two numbers: <b>412 &gt; 340</b></div>\n                    <div class=\"bb-line\" style=\"font-size:14px; color:#93c5fd; margin-top:4px;\">We divide 412 by 340:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      412 = 340 × 1 + 72\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 1, Remainder r = 72 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 2,
                "badge": "② Step 2: Apply to 340 and 72",
                "badgeEn": "② Step 2: Apply to 340 and 72",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 2: Second Division</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">Now apply the lemma to new dividend <b>340</b> and divisor <b>72</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      340 = 72 × 4 + 52\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 4, Remainder r = 52 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Step 2: Now apply the lemma to the new dividend 340 and divisor 72. 72 goes 4 times into 340, giving 288, and leaves a remainder of 52. 340 equals 72 times 4 plus 52. The remainder is 52, which is not equal to 0.",
                "audioScriptTa": "படி 2: இப்போது முந்தைய வகுக்கும் எண் 340-ஐ வகுபடும் எண்ணாகவும், மீதி 72-ஐ வகுக்கும் எண்ணாகவும் கொள்வோம். 340 சமம் 72 பெருக்கல் 4 கூட்டல் 52. இங்கு மீதி 52 பூஜ்ஜியம் அல்ல.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 2: Second Division</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">Now apply the lemma to new dividend <b>340</b> and divisor <b>72</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      340 = 72 × 4 + 52\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 4, Remainder r = 52 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 3,
                "badge": "③ Step 3: Apply to 72 and 52",
                "badgeEn": "③ Step 3: Apply to 72 and 52",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 3: Third Division</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>72</b> and divisor <b>52</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      72 = 52 × 1 + 20\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 1, Remainder r = 20 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Step 3: Apply the lemma to 72 and 52. 52 goes 1 time into 72, leaving remainder 20. 72 equals 52 times 1 plus 20. The remainder is 20, which is not equal to 0.",
                "audioScriptTa": "படி 3: அடுத்ததாக 72 மற்றும் 52-க்கு விதியைப் பயன்படுத்துவோம். 72 சமம் 52 பெருக்கல் 1 கூட்டல் 20. இங்கு மீதி 20 பூஜ்ஜியம் அல்ல.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 3: Third Division</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>72</b> and divisor <b>52</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      72 = 52 × 1 + 20\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 1, Remainder r = 20 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 4,
                "badge": "④ Step 4: Apply to 52 and 20",
                "badgeEn": "④ Step 4: Apply to 52 and 20",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 4: Fourth Division</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>52</b> and divisor <b>20</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      52 = 20 × 2 + 12\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 2, Remainder r = 12 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Step 4: Apply the lemma to 52 and 20. 20 goes 2 times into 52, which is 40, leaving remainder 12. 52 equals 20 times 2 plus 12. The remainder is 12, which is not equal to 0.",
                "audioScriptTa": "படி 4: இப்போது 52 மற்றும் 20-க்கு விதியைப் பயன்படுத்துவோம். 20 இரண்டு முறை அடங்கும். 52 சமம் 20 பெருக்கல் 2 கூட்டல் 12. இங்கு மீதி 12 பூஜ்ஜியம் அல்ல.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 4: Fourth Division</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>52</b> and divisor <b>20</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      52 = 20 × 2 + 12\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 2, Remainder r = 12 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 5,
                "badge": "⑤ Step 5: Apply to 20 and 12",
                "badgeEn": "⑤ Step 5: Apply to 20 and 12",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 5: Fifth Division</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>20</b> and divisor <b>12</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      20 = 12 × 1 + 8\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 1, Remainder r = 8 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Step 5: Apply the lemma to 20 and 12. 12 goes 1 time into 20, leaving remainder 8. 20 equals 12 times 1 plus 8. The remainder is 8, which is not equal to 0.",
                "audioScriptTa": "படி 5: அடுத்து 20 மற்றும் 12-க்கு விதியைப் பயன்படுத்துவோம். 20 சமம் 12 பெருக்கல் 1 கூட்டல் 8. இங்கு மீதி 8 பூஜ்ஜியம் அல்ல.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 5: Fifth Division</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>20</b> and divisor <b>12</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      20 = 12 × 1 + 8\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 1, Remainder r = 8 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 6,
                "badge": "⑥ Step 6: Apply to 12 and 8",
                "badgeEn": "⑥ Step 6: Apply to 12 and 8",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 6: Sixth Division</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>12</b> and divisor <b>8</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      12 = 8 × 1 + 4\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 1, Remainder r = 4 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Step 6: Apply the lemma to 12 and 8. 8 goes 1 time into 12, leaving remainder 4. 12 equals 8 times 1 plus 4. The remainder is 4, which is not equal to 0.",
                "audioScriptTa": "படி 6: இப்போது 12 மற்றும் 8-க்கு விதியைப் பொருத்துவோம். 12 சமம் 8 பெருக்கல் 1 கூட்டல் 4. இங்கு மீதி 4 பூஜ்ஜியம் அல்ல.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 6: Sixth Division</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>12</b> and divisor <b>8</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      12 = 8 × 1 + 4\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      Quotient q = 1, Remainder r = 4 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 7,
                "badge": "⑦ Step 7: Apply to 8 and 4 (Remainder = 0)",
                "badgeEn": "⑦ Step 7: Apply to 8 and 4 (Remainder = 0)",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 7: Final Division</div>\n                  <div class=\"bb-box-green\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>8</b> and divisor <b>4</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:22px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      8 = 4 × 2 + 0\n                    </div>\n                    <div class=\"bb-pill-magenta\" style=\"font-size:15px; font-weight:800; color:#86efac; margin-top:8px;\">\n                      🎉 The remainder has now become 0!\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Step 7: Apply the lemma to 8 and 4. 4 goes exactly 2 times into 8 with remainder 0. 8 equals 4 times 2 plus 0. The remainder has now become 0!",
                "audioScriptTa": "படி 7: இறுதியாக 8 மற்றும் 4-க்கு விதியைப் பயன்படுத்துவோம். 4 இரண்டு முறை சரியாக அடங்கி மீதி பூஜ்ஜியம் கிடைக்கிறது! 8 சமம் 4 பெருக்கல் 2 கூட்டல் 0. மீதி பூஜ்ஜியம் வந்துவிட்டது!",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 7: Final Division</div>\n                  <div class=\"bb-box-green\">\n                    <div class=\"bb-line\">Apply the lemma to dividend <b>8</b> and divisor <b>4</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:22px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      8 = 4 × 2 + 0\n                    </div>\n                    <div class=\"bb-pill-magenta\" style=\"font-size:15px; font-weight:800; color:#86efac; margin-top:8px;\">\n                      🎉 The remainder has now become 0!\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 8,
                "badge": "🏆 Final Conclusion & HCF",
                "badgeEn": "🏆 Final Conclusion & HCF",
                "chalkHtml": "\n                  <div class=\"bb-box-yellow\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047; font-size:16px;\">Final Conclusion:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:6px; line-height:1.6;\">\n                      The divisor at this final stage is <b>4</b>, which is the required HCF.\n                    </div>\n                    <div class=\"bb-pill-magenta\" style=\"font-size:20px; font-weight:800; margin-top:14px; text-align:center;\">\n                      HCF(340, 412) = 4\n                    </div>\n                  </div>\n                \n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptEn": "Conclusion: The divisor at this final stage is 4, which is the required HCF. Therefore, the Highest Common Factor (HCF) of 340 and 412 is 4. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!",
                "audioScriptTa": "முடிவு: மீதி பூஜ்ஜியம் வரும் இந்த இறுதிப் படிநிலையில் உள்ள வகுக்கும் எண் 4 ஆகும். எனவே, 340 மற்றும் 412 ஆகியவற்றின் மீப்பெரு பொது வகுத்தி (மீ.பொ.வ) 4 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "chalkHtmlEn": "\n                  <div class=\"bb-box-yellow\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047; font-size:16px;\">Final Conclusion:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:6px; line-height:1.6;\">\n                      The divisor at this final stage is <b>4</b>, which is the required HCF.\n                    </div>\n                    <div class=\"bb-pill-magenta\" style=\"font-size:20px; font-weight:800; margin-top:14px; text-align:center;\">\n                      HCF(340, 412) = 4\n                    </div>\n                  </div>\n                \n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>"
              }
            ]
          }
        },
        {
          "id": "m_em_2_3",
          "type": "2m",
          "mark": "2 Marks",
          "examYear": "2022",
          "examTag": "2022*",
          "q": "If 13824 = 2ᵃ × 3ᵇ, find the values of a and b.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Prime factorizing 13824:<br>\n            13824 ÷ 2 = 6912<br>\n            6912 ÷ 2 = 3456<br>\n            3456 ÷ 2 = 1728<br>\n            1728 ÷ 2 = 864<br>\n            864 ÷ 2 = 432<br>\n            432 ÷ 2 = 216<br>\n            216 ÷ 2 = 108<br>\n            108 ÷ 2 = 54<br>\n            54 ÷ 2 = 27<br>\n            27 = 3 × 3 × 3 = 3³<br><br>\n            Therefore, 13824 = 2⁹ × 3³.<br>\n            Given: 13824 = 2ᵃ × 3ᵇ.<br>\n            Comparing powers on both sides:<br>\n            <b>a = 9</b> and <b>b = 3</b>.\n          </div>",
          "explanation": "Use fundamental theorem of arithmetic to express 13824 as unique product of prime powers and compare exponents.",
          "blackboard": {
            "title": "Fundamental Theorem of Arithmetic: 13824 = 2ᵃ × 3ᵇ",
            "engTitle": "Fundamental Theorem of Arithmetic: 13824 = 2ᵃ × 3ᵇ",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Prime Factorize by 2",
                "badgeEn": "① Prime Factorize by 2",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Repeatedly Divide 13824 by 2</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">13824 ÷ 2 = 6912 &nbsp;|&nbsp; 6912 ÷ 2 = 3456 &nbsp;|&nbsp; 3456 ÷ 2 = 1728</div>\n            <div class=\"bb-line\">1728 ÷ 2 = 864 &nbsp;|&nbsp; 864 ÷ 2 = 432 &nbsp;|&nbsp; 432 ÷ 2 = 216</div>\n            <div class=\"bb-line\">216 ÷ 2 = 108 &nbsp;|&nbsp; 108 ÷ 2 = 54 &nbsp;|&nbsp; 54 ÷ 2 = <b>27</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Divided by 2 nine times ➔ 2⁹ × 27</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Repeatedly Divide 13824 by 2</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">13824 ÷ 2 = 6912 &nbsp;|&nbsp; 6912 ÷ 2 = 3456 &nbsp;|&nbsp; 3456 ÷ 2 = 1728</div>\n            <div class=\"bb-line\">1728 ÷ 2 = 864 &nbsp;|&nbsp; 864 ÷ 2 = 432 &nbsp;|&nbsp; 432 ÷ 2 = 216</div>\n            <div class=\"bb-line\">216 ÷ 2 = 108 &nbsp;|&nbsp; 108 ÷ 2 = 54 &nbsp;|&nbsp; 54 ÷ 2 = <b>27</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Divided by 2 nine times ➔ 2⁹ × 27</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 13824 என்ற எண்ணை 2-ஆல் தொடர்ந்து வகுப்போம். 6912, 3456, 1728, 864, 432, 216, 108, 54, இறுதியாக 27 கிடைக்கிறது. மொத்தம் 9 முறை 2 வருவதால் 2 இன் அடுக்கு 9 பெருக்கல் 27 என எழுதலாம்.",
                "audioScriptEn": "Step 1: Let us divide 13824 repeatedly by 2. We get 6912, 3456, 1728, 864, 432, 216, 108, 54, and finally 27. Counting the twos gives 2 to the power 9 times 27."
              },
              {
                "stepNum": 2,
                "badge": "② Factorize 27 by 3",
                "badgeEn": "② Factorize 27 by 3",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">27 = 3 × 3 × 3 = <b>3³</b></div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; font-size:16px; margin-top:6px;\">Therefore, 13824 = 2⁹ × 3³</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">27 = 3 × 3 × 3 = <b>3³</b></div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; font-size:16px; margin-top:6px;\">Therefore, 13824 = 2⁹ × 3³</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: 27-ஐ 3 பெருக்கல் 3 பெருக்கல் 3, அதாவது 3 இன் அடுக்கு 3 என எழுதலாம். எனவே 13824 சமம் 2 இன் அடுக்கு 9 பெருக்கல் 3 இன் அடுக்கு 3.",
                "audioScriptEn": "Step 2: Next, 27 equals 3 times 3 times 3, which is 3 cubed. So 13824 equals 2 to the power 9 multiplied by 3 cubed."
              },
              {
                "stepNum": 3,
                "badge": "③ Compare Powers & Final Answer",
                "badgeEn": "③ Compare Powers & Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Given: 2ᵃ × 3ᵇ = 2⁹ × 3³</div>\n            <div class=\"bb-line\">Comparing powers of 2 and 3 on both sides:</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: a = 9, b = 3</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Given: 2ᵃ × 3ᵇ = 2⁹ × 3³</div>\n            <div class=\"bb-line\">Comparing powers of 2 and 3 on both sides:</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: a = 9, b = 3</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: கொடுக்கப்பட்ட 2 இன் அடுக்கு a பெருக்கல் 3 இன் அடுக்கு b உடன் ஒப்பிடும்போது, a சமம் 9 மற்றும் b சமம் 3 என எளிதாக விடை கிடைக்கிறது. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Comparing 2 to the power a times 3 to the power b with 2 to the power 9 times 3 cubed, we get a equals 9 and b equals 3. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    },
    {
      "id": "sec_em_2_2",
      "title": "Exercise 2.3: Modular Arithmetic",
      "author": "Chapter 2: Numbers and Sequences",
      "questions": [
        {
          "id": "m_em_2_4",
          "type": "2m",
          "mark": "2 Marks",
          "examYear": "2024",
          "examTag": "2024*",
          "isImportant": true,
          "q": "Find the least positive value of x such that 8x ≡ 1 (mod 11).",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given congruence: 8x ≡ 1 (mod 11)<br>\n            By definition of modular arithmetic:<br>\n            8x - 1 is divisible by 11.<br>\n            8x - 1 = 11k for some integer k.<br>\n            8x = 11k + 1<br>\n            <b>x = (11k + 1) / 8</b><br><br>\n            Testing positive integer values for k:<br>\n            • For k = 1: x = (11(1) + 1)/8 = 12/8 (Not an integer)<br>\n            • For k = 2: x = (11(2) + 1)/8 = 23/8 (Not an integer)<br>\n            • For k = 3: x = (11(3) + 1)/8 = 34/8 (Not an integer)<br>\n            • For k = 4: x = (11(4) + 1)/8 = 45/8 (Not an integer)<br>\n            • For k = 5: x = (11(5) + 1)/8 = 56/8 = <b>7</b> (Integer!)<br><br>\n            <b>Therefore, the least positive value of x is 7.</b>\n          </div>",
          "explanation": "8x - 1 must be a multiple of 11. When x = 7, 8(7) - 1 = 56 - 1 = 55, which is exactly divisible by 11.",
          "blackboard": {
            "title": "Solving Congruence: 8x ≡ 1 (mod 11)",
            "engTitle": "Solving Congruence: 8x ≡ 1 (mod 11)",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Convert Congruence to Linear Equation",
                "badgeEn": "① Convert Congruence to Linear Equation",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Apply Modular Arithmetic Definition</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">8x ≡ 1 (mod 11) &nbsp;➔&nbsp; 8x - 1 is divisible by 11</div>\n            <div class=\"bb-line\">8x - 1 = 11k &nbsp;(for integer k)</div>\n            <div class=\"bb-line\" style=\"font-size:16.5px; font-weight:800; color:#fde047; margin-top:6px;\">x = (11k + 1) / 8</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Apply Modular Arithmetic Definition</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">8x ≡ 1 (mod 11) &nbsp;➔&nbsp; 8x - 1 is divisible by 11</div>\n            <div class=\"bb-line\">8x - 1 = 11k &nbsp;(for integer k)</div>\n            <div class=\"bb-line\" style=\"font-size:16.5px; font-weight:800; color:#fde047; margin-top:6px;\">x = (11k + 1) / 8</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 8x ஒருங்கிசைவு 1 மட்டு 11 என்றால், 8x கழித்தல் 1 என்பது 11-ஆல் வகுபடும். ஆகவே 8x கழித்தல் 1 சமம் 11k. இதில் இருந்து x சமம் 11k கூட்டல் 1 கீழ் 8 என எழுதுவோம்.",
                "audioScriptEn": "Step 1: 8x congruent to 1 modulo 11 means 8x minus 1 is a multiple of 11. So 8x minus 1 equals 11k, which gives x equals 11k plus 1 divided by 8."
              },
              {
                "stepNum": 2,
                "badge": "② Test k = 1, 2, 3, 4",
                "badgeEn": "② Test k = 1, 2, 3, 4",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">• For k = 1 ➔ x = 12/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 2 ➔ x = 23/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 3 ➔ x = 34/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 4 ➔ x = 45/8 (Not an integer)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">• For k = 1 ➔ x = 12/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 2 ➔ x = 23/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 3 ➔ x = 34/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 4 ➔ x = 45/8 (Not an integer)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: x முழு எண்ணாகக் கிடைக்க k-க்கு 1, 2, 3, 4 எனப் பிரதியிட்டால் 12 கீழ் 8, 23 கீழ் 8, 34 கீழ் 8, 45 கீழ் 8 ஆகியவை முழு எண்களாக அமையவில்லை.",
                "audioScriptEn": "Step 2: Let us test positive integer values of k. For k equals 1, 2, 3, and 4, we get 12 by 8, 23 by 8, 34 by 8, and 45 by 8. None of these are integers."
              },
              {
                "stepNum": 3,
                "badge": "③ Substitute k = 5 & Find Least x",
                "badgeEn": "③ Substitute k = 5 & Find Least x",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• For k = 5 ➔ x = (11 × 5 + 1) / 8 = 56 / 8 = <b>7</b> (Integer!)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x = 7</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• For k = 5 ➔ x = (11 × 5 + 1) / 8 = 56 / 8 = <b>7</b> (Integer!)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x = 7</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: இப்போது k சமம் 5 எனப் பிரதியிட, 55 கூட்டல் 1 சமம் 56. 56-ஐ 8-ஆல் வகுத்தால் 7 கிடைக்கிறது. எனவே x-ன் குறைந்தபட்ச மிகை முழு மதிப்பு 7 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Now substituting k equals 5 gives 55 plus 1 equals 56. Dividing 56 by 8 gives 7. Therefore, the least positive value of x is 7. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_2_5",
          "type": "2m",
          "mark": "2 Marks",
          "q": "What is the time 100 hours after 7:00 a.m.?",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            A standard day has 24 hours (clock modulo 24).<br>\n            Current time: 7:00 a.m.<br>\n            Dividing 100 by 24:<br>\n            100 = 24 × 4 + 4<br>\n            That is, 100 ≡ 4 (mod 24).<br><br>\n            So, after 4 complete days (96 hours), an additional 4 hours will elapse.<br>\n            Required time = 7:00 + 4 hours = <b>11:00 a.m.</b><br><br>\n            <b>Answer: The time will be 11:00 a.m.</b>\n          </div>",
          "explanation": "100 hours equals 4 complete 24-hour cycles plus 4 extra hours: 7:00 a.m. + 4 hours = 11:00 a.m.",
          "blackboard": {
            "title": "Clock Modular Arithmetic: Time 100 Hours After 7:00 a.m.",
            "engTitle": "Clock Modular Arithmetic: Time 100 Hours After 7:00 a.m.",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Understand 24-Hour Clock Modulo",
                "badgeEn": "① Understand 24-Hour Clock Modulo",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: 24-Hour Clock Rule</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• One complete day has <b>24 hours</b> (Modulo 24).</div>\n            <div class=\"bb-line\">• Current time = <b>7:00 a.m.</b></div>\n            <div class=\"bb-line\">• Hours to add = <b>100 hours</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: 24-Hour Clock Rule</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• One complete day has <b>24 hours</b> (Modulo 24).</div>\n            <div class=\"bb-line\">• Current time = <b>7:00 a.m.</b></div>\n            <div class=\"bb-line\">• Hours to add = <b>100 hours</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: ஒரு முழு நாளில் 24 மணி நேரம் உள்ளதால், நாம் மட்டு 24 பயன்படுத்த வேண்டும். தற்போதைய நேரம் காலை 7 மணி. இதிலிருந்து 100 மணி நேரத்திற்குப் பிறகு நேரம் என்ன எனக் காண்போம்.",
                "audioScriptEn": "Step 1: A complete day has 24 hours, so we work with modulo 24. Starting from 7:00 a.m., we want the time after 100 hours."
              },
              {
                "stepNum": 2,
                "badge": "② Divide 100 by 24 (Find Remainder)",
                "badgeEn": "② Divide 100 by 24 (Find Remainder)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">100 = 24 × 4 + <b>4</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">That is, 100 ≡ 4 (mod 24)</div>\n            <div class=\"bb-line\" style=\"font-size:13.5px; color:#cbd5e1; margin-top:4px;\">(4 full days = 96 hours, plus 4 extra hours)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">100 = 24 × 4 + <b>4</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">That is, 100 ≡ 4 (mod 24)</div>\n            <div class=\"bb-line\" style=\"font-size:13.5px; color:#cbd5e1; margin-top:4px;\">(4 full days = 96 hours, plus 4 extra hours)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: 100-ஐ 24-ஆல் வகுத்தால், 24 பெருக்கல் 4 சமம் 96, மீதி 4 கிடைக்கும். அதாவது 4 முழு நாட்களுக்குப் பிறகு கூடுதலாக 4 மணி நேரம் செல்லும்.",
                "audioScriptEn": "Step 2: Dividing 100 by 24 gives 24 times 4 equals 96 with remainder 4. So after 4 complete days, 4 extra hours remain."
              },
              {
                "stepNum": 3,
                "badge": "③ Add 4 Hours to 7:00 a.m.",
                "badgeEn": "③ Add 4 Hours to 7:00 a.m.",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Required Time = 7:00 a.m. + 4 hours</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 11:00 a.m.</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Required Time = 7:00 a.m. + 4 hours</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 11:00 a.m.</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: காலை 7 மணியுடன் இந்த 4 மணி நேரத்தைக் கூட்டினால் முற்பகல் 11 மணி கிடைக்கும். எனவே விடை காலை 11:00 மணி. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Adding 4 hours to 7:00 a.m. gives 11:00 a.m. Therefore, the time will be 11:00 a.m. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    },
    {
      "id": "sec_em_2_3",
      "title": "Exercise 2.5 & 2.6: Arithmetic Progression (AP)",
      "author": "Chapter 2: Numbers and Sequences",
      "questions": [
        {
          "id": "m_em_2_6",
          "type": "2m",
          "mark": "2 Marks",
          "examYear": "2023",
          "examTag": "2023*",
          "isImportant": true,
          "q": "If 3 + k, 18 - k, 5k + 1 are in Arithmetic Progression (A.P.), then find the value of k.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Since the terms are in A.P., the common difference is constant:<br>\n            <b>t₂ - t₁ = t₃ - t₂</b> (or <b>2t₂ = t₁ + t₃</b>)<br><br>\n            Here:<br>\n            t₁ = 3 + k<br>\n            t₂ = 18 - k<br>\n            t₃ = 5k + 1<br><br>\n            2(18 - k) = (3 + k) + (5k + 1)<br>\n            36 - 2k = 6k + 4<br>\n            36 - 4 = 6k + 2k<br>\n            32 = 8k<br>\n            k = 32 / 8<br>\n            <b>k = 4</b><br><br>\n            <b>Answer: k = 4.</b>\n          </div>",
          "explanation": "For three terms in A.P., twice the middle term equals the sum of the first and third terms: 2b = a + c.",
          "blackboard": {
            "title": "Finding k in an Arithmetic Progression (A.P.)",
            "engTitle": "Finding k in an Arithmetic Progression (A.P.)",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① A.P. Property (2t₂ = t₁ + t₃)",
                "badgeEn": "① A.P. Property (2t₂ = t₁ + t₃)",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Condition for Three Terms in A.P.</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">t₁ = 3 + k, &nbsp; t₂ = 18 - k, &nbsp; t₃ = 5k + 1</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Common difference is equal ➔ 2t₂ = t₁ + t₃</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Condition for Three Terms in A.P.</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">t₁ = 3 + k, &nbsp; t₂ = 18 - k, &nbsp; t₃ = 5k + 1</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Common difference is equal ➔ 2t₂ = t₁ + t₃</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: மூன்று உறுப்புகள் கூட்டுத்தொடர்வரிசையில் இருந்தால், நடு உறுப்பின் இரு மடங்கு முதல் மற்றும் மூன்றாம் உறுப்புகளின் கூடுதலுக்குச் சமம். அதாவது 2t2 சமம் t1 கூட்டல் t3.",
                "audioScriptEn": "Step 1: When three terms t1, t2, t3 are in an Arithmetic Progression, twice the middle term equals the sum of the outer terms: 2 t2 equals t1 plus t3."
              },
              {
                "stepNum": 2,
                "badge": "② Substitute and Simplify",
                "badgeEn": "② Substitute and Simplify",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">2(18 - k) = (3 + k) + (5k + 1)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\">36 - 2k = 6k + 4</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">2(18 - k) = (3 + k) + (5k + 1)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\">36 - 2k = 6k + 4</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: மதிப்புகளைப் பிரதியிடுவோம். 2 பெருக்கல் 18 கழித்தல் k சமம் 3 கூட்டல் k கூட்டல் 5k கூட்டல் 1. சுருக்கினால் 36 கழித்தல் 2k சமம் 6k கூட்டல் 4 கிடைக்கும்.",
                "audioScriptEn": "Step 2: Substituting the expressions: 2 into 18 minus k equals 3 plus k plus 5k plus 1. Expanding gives 36 minus 2k equals 6k plus 4."
              },
              {
                "stepNum": 3,
                "badge": "③ Solve for k",
                "badgeEn": "③ Solve for k",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">36 - 4 = 6k + 2k &nbsp;➔&nbsp; 32 = 8k</div>\n            <div class=\"bb-line\">k = 32 / 8</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: k = 4</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">36 - 4 = 6k + 2k &nbsp;➔&nbsp; 32 = 8k</div>\n            <div class=\"bb-line\">k = 32 / 8</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: k = 4</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 36 கழித்தல் 4 சமம் 32. 6k கூட்டல் 2k சமம் 8k. எனவே 32-ஐ 8-ஆல் வகுத்தால் k சமம் 4 என விடை கிடைக்கிறது. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Grouping terms gives 32 equals 8k. Dividing 32 by 8 gives k equals 4. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_2_7",
          "type": "2m",
          "mark": "2 Marks",
          "examTag": "Govt Model",
          "q": "Find the 19th term of an A.P. -11, -15, -19, ...",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given A.P.: -11, -15, -19, ...<br>\n            First term a = -11<br>\n            Common difference d = t₂ - t₁ = -15 - (-11) = -15 + 11 = <b>-4</b><br><br>\n            nth term formula: <b>tₙ = a + (n - 1)d</b><br>\n            19th term t₁₉ = -11 + (19 - 1)(-4)<br>\n            t₁₉ = -11 + 18(-4)<br>\n            t₁₉ = -11 - 72<br>\n            <b>t₁₉ = -83</b><br><br>\n            <b>Answer: The 19th term is -83.</b>\n          </div>",
          "explanation": "Use formula t_n = a + (n-1)d with a = -11 and d = -4.",
          "blackboard": {
            "title": "Finding the 19th Term of an A.P.",
            "engTitle": "Finding the 19th Term of an A.P.",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Identify a, d and n",
                "badgeEn": "① Identify a, d and n",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Given A.P.: -11, -15, -19, ...</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = -11</b></div>\n            <div class=\"bb-line\">• Common difference <b>d = t₂ - t₁ = -15 - (-11) = -15 + 11 = -4</b></div>\n            <div class=\"bb-line\">• n = 19</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Given A.P.: -11, -15, -19, ...</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = -11</b></div>\n            <div class=\"bb-line\">• Common difference <b>d = t₂ - t₁ = -15 - (-11) = -15 + 11 = -4</b></div>\n            <div class=\"bb-line\">• n = 19</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட கூட்டுத்தொடரில் முதல் உறுப்பு a சமம் மைனஸ் 11. பொது வித்தியாசம் d சமம் மைனஸ் 15 கழித்தல் மைனஸ் 11, அதாவது மைனஸ் 4. n சமம் 19.",
                "audioScriptEn": "Step 1: In the given A.P., the first term a is minus 11. Common difference d is minus 15 minus of minus 11, which equals minus 4. Here n equals 19."
              },
              {
                "stepNum": 2,
                "badge": "② Apply tₙ = a + (n - 1)d",
                "badgeEn": "② Apply tₙ = a + (n - 1)d",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a + (n - 1)d</b></div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">t₁₉ = -11 + (19 - 1)(-4)</div>\n            <div class=\"bb-line\" style=\"color:#fde047;\">t₁₉ = -11 + 18(-4)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a + (n - 1)d</b></div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">t₁₉ = -11 + (19 - 1)(-4)</div>\n            <div class=\"bb-line\" style=\"color:#fde047;\">t₁₉ = -11 + 18(-4)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: n-வது உறுப்பு சூத்திரம் t n சமம் a கூட்டல் n கழித்தல் 1 பெருக்கல் d. இதில் மதிப்புகளைப் பிரதியிட மைனஸ் 11 கூட்டல் 18 பெருக்கல் மைனஸ் 4 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 2: Using the nth term formula tn equals a plus n minus 1 into d, substituting values gives t19 equals minus 11 plus 18 times minus 4."
              },
              {
                "stepNum": 3,
                "badge": "③ Calculate Final Value",
                "badgeEn": "③ Calculate Final Value",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">t₁₉ = -11 - 72</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 19th term (t₁₉) = -83</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">t₁₉ = -11 - 72</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 19th term (t₁₉) = -83</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 18 பெருக்கல் மைனஸ் 4 சமம் மைனஸ் 72. மைனஸ் 11 மற்றும் மைனஸ் 72-ஐக் கூட்டினால் மைனஸ் 83 கிடைக்கும். எனவே 19-வது உறுப்பு மைனஸ் 83. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: 18 times minus 4 is minus 72. Adding minus 11 and minus 72 gives minus 83. So the 19th term is minus 83. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_2_8",
          "videoUrl": "https://youtu.be/L3lXX2Z5XHs",
          "detailedSolution": {
            "title": "Step-by-Step Detailed Solution & Working:",
            "sections": [
              {
                "stepNum": 1,
                "title": "Finding AP Boundaries Divisible by 7",
                "badge": "Step 1",
                "html": "\n                  <div style=\"margin-bottom:8px;\"><b>1.1 Finding First Term (a):</b><br>\n                  Dividing 300 by 7: <b>300 ÷ 7 = 42</b>, remainder = <b>6</b>.<br>\n                  Therefore, first number after 300 divisible by 7: <b>a = 300 + (7 - 6) = 301</b>.</div>\n                  <div style=\"margin-bottom:8px;\"><b>1.2 Finding Last Term (l):</b><br>\n                  Dividing 600 by 7: <b>600 ÷ 7 = 85</b>, remainder = <b>5</b>.<br>\n                  Therefore, last number before 600 divisible by 7: <b>l = 600 - 5 = 595</b>.</div>\n                  <div style=\"background:#eff6ff; padding:8px 12px; border-radius:8px; border-left:3px solid #2563eb; color:#1e40af; font-weight:700;\">\n                    Arithmetic Progression (A.P.): 301, 308, 315, ..., 595<br>\n                    (First term a = 301, Common difference d = 7, Last term l = 595)\n                  </div>\n                "
              },
              {
                "stepNum": 2,
                "title": "Finding Number of Terms (n)",
                "badge": "Step 2",
                "html": "\n                  <div style=\"background:#fefce8; padding:8px 12px; border-radius:8px; border:1px solid #facc15; margin-bottom:8px; color:#854d0e;\">\n                    <b>Formula Used:</b> n = [(l - a) / d] + 1\n                  </div>\n                  <div>\n                    n = [(595 - 301) / 7] + 1<br>\n                    n = [294 / 7] + 1<br>\n                    n = 42 + 1<br>\n                    <b style=\"color:#15803d; font-size:15px;\">n = 43 terms</b>\n                  </div>\n                "
              },
              {
                "stepNum": 3,
                "title": "Calculating Sum S₄₃",
                "badge": "Step 3",
                "html": "\n                  <div style=\"background:#f0fdf4; padding:8px 12px; border-radius:8px; border:1px solid #86efac; margin-bottom:8px; color:#166534;\">\n                    <b>Sum Formula:</b> Sₙ = (n / 2) [a + l]\n                  </div>\n                  <div style=\"line-height:1.9;\">\n                    S₄₃ = (43 / 2) [301 + 595]<br>\n                    S₄₃ = (43 / 2) [896]<br>\n                    S₄₃ = 43 × 448<br>\n                    <div style=\"margin:8px 0; background:#f8fafc; padding:8px 12px; border-radius:6px; border:1px dashed #cbd5e1; font-size:13px;\">\n                      ✍️ <b>Rough Working:</b> 448 × 40 = 17,920; 448 × 3 = 1,344 ➔ 17,920 + 1,344 = <b>19,264</b>\n                    </div>\n                    <div style=\"font-size:16px; font-weight:800; color:#15803d; background:#dcfce7; padding:8px 14px; border-radius:8px; display:inline-block; border:1px solid #86efac;\">\n                      Answer: Sum S₄₃ = 19,264\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 4,
                "title": "Board Exam Mark Allocation Guide",
                "badge": "Exam Guide",
                "html": "\n                  <ul style=\"margin:4px 0 4px 18px; line-height:1.7; font-size:13px; color:#475569;\">\n                    <li>Finding first term a=301 and last term l=595: <b>1 Mark</b></li>\n                    <li>Formula n = [(l-a)/d]+1 and computing n=43: <b>1.5 Marks</b></li>\n                    <li>Formula Sₙ = (n/2)[a+l] and substitution: <b>1.5 Marks</b></li>\n                    <li>Correct final answer 19,264: <b>1 Mark</b></li>\n                  </ul>\n                "
              }
            ]
          },
          "type": "5m",
          "mark": "5 Marks",
          "examYear": "2022",
          "examTag": "2022*",
          "isImportant": true,
          "q": "Find the sum of all natural numbers between 300 and 600 which are divisible by 7.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            The natural numbers between 300 and 600 divisible by 7 are:<br>\n            • First number > 300: 300 ÷ 7 = 42 R 6 ➔ 300 + (7 - 6) = <b>301</b><br>\n            • Last number < 600: 600 ÷ 7 = 85 R 5 ➔ 600 - 5 = <b>595</b><br><br>\n            Formed A.P.: <b>301, 308, 315, ..., 595</b><br>\n            Here a = 301, d = 7, l = 595.<br><br>\n            <b>1. Number of terms (n):</b><br>\n            n = [(l - a) / d] + 1<br>\n            n = [(595 - 301) / 7] + 1<br>\n            n = [294 / 7] + 1 = 42 + 1 = <b>43 terms</b><br><br>\n            <b>2. Sum of the terms (Sₙ):</b><br>\n            Sₙ = (n / 2) [a + l]<br>\n            S₄₃ = (43 / 2) [301 + 595]<br>\n            S₄₃ = (43 / 2) [896]<br>\n            S₄₃ = 43 × 448<br>\n            <b>S₄₃ = 19264</b><br><br>\n            <b>Answer: The sum is 19,264.</b>\n          </div>",
          "explanation": "Find first and last terms in the range divisible by 7, determine n, and apply sum formula S_n = (n/2)(a+l).",
          "blackboard": {
            "title": "Sum of Multiples of 7 Between 300 and 600",
            "engTitle": "Sum of Multiples of 7 Between 300 and 600",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Find a, l and d",
                "badgeEn": "① Find a, l and d",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Find First Term (a), Last Term (l) & d</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• 300 ÷ 7 = 42, Remainder 6 ➔ Next multiple: 7 × 43 = <b>301</b> &nbsp;(<b>a = 301</b>)</div>\n            <div class=\"bb-line\">• 600 ÷ 7 = 85, Remainder 5 ➔ Last multiple: 7 × 85 = <b>595</b> &nbsp;(<b>l = 595</b>)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">A.P.: 301, 308, 315, ..., 595 &nbsp;(<b>d = 7</b>)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Find First Term (a), Last Term (l) & d</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• 300 ÷ 7 = 42, Remainder 6 ➔ Next multiple: 7 × 43 = <b>301</b> &nbsp;(<b>a = 301</b>)</div>\n            <div class=\"bb-line\">• 600 ÷ 7 = 85, Remainder 5 ➔ Last multiple: 7 × 85 = <b>595</b> &nbsp;(<b>l = 595</b>)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">A.P.: 301, 308, 315, ..., 595 &nbsp;(<b>d = 7</b>)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் 300-க்கும் 600-க்கும் இடையே 7-ஆல் வகுபடும் முதல் மற்றும் கடைசி எண்களைக் காண்போம். 300-ஐ 7-ஆல் வகுத்தால், ஈவு 42, மீதி 6. எனவே அடுத்த மடங்கு 7 பெருக்கல் 43, முதல் உறுப்பு a சமம் 301. அடுத்து 600-ஐ 7-ஆல் வகுத்தால், ஈவு 85, மீதி 5. எனவே கடைசி மடங்கு 7 பெருக்கல் 85, கடைசி உறுப்பு l சமம் 595. ஒவ்வொரு எண்ணும் 7 கூடுவதால், பொது வித்தியாசம் d சமம் 7.",
                "audioScriptEn": "Step 1: First, let us find the first and last numbers between 300 and 600 that are divisible by 7. Divide 300 by 7. We get 42 with remainder 6. So the next multiple is 7 times 43, which gives the first term, a equals 301. Next, divide 600 by 7. We get 85 with remainder 5. So the last multiple is 7 times 85, giving the last term, l equals 595. Each number increases by 7, so common difference d equals 7."
              },
              {
                "stepNum": 2,
                "badge": "② Find n Using l = a + (n-1)d",
                "badgeEn": "② Find n Using l = a + (n-1)d",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Formula: l = a + (n - 1)d</div>\n            <div class=\"bb-line\">595 = 301 + (n - 1) × 7</div>\n            <div class=\"bb-line\">595 - 301 = 7(n - 1) &nbsp;➔&nbsp; 294 = 7(n - 1)</div>\n            <div class=\"bb-line\">294 ÷ 7 = n - 1 &nbsp;➔&nbsp; 42 = n - 1</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:6px;\">Therefore, n = 43 terms</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Formula: l = a + (n - 1)d</div>\n            <div class=\"bb-line\">595 = 301 + (n - 1) × 7</div>\n            <div class=\"bb-line\">595 - 301 = 7(n - 1) &nbsp;➔&nbsp; 294 = 7(n - 1)</div>\n            <div class=\"bb-line\">294 ÷ 7 = n - 1 &nbsp;➔&nbsp; 42 = n - 1</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:6px;\">Therefore, n = 43 terms</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இப்போது உறுப்புகளின் எண்ணிக்கை n-ஐக் காண்போம். சூத்திரம் l சமம் a கூட்டல் n கழித்தல் 1 பெருக்கல் d. மதிப்புகளைப் பிரதியிட்டால், 595 சமம் 301 கூட்டல் n கழித்தல் 1 பெருக்கல் 7. 595-லிருந்து 301-ஐக் கழித்தால், 294 சமம் 7 பெருக்கல் n கழித்தல் 1. 294-ஐ 7-ஆல் வகுத்தால், 42 சமம் n கழித்தல் 1. எனவே n சமம் 43 உறுப்புகள்.",
                "audioScriptEn": "Step 2: Now let us find the number of terms n. We use the A.P. formula: l equals a plus n minus 1 into d. Substitute the values: 595 equals 301 plus n minus 1 times 7. Subtract 301 from both sides: 294 equals 7 into n minus 1. Divide 294 by 7: 42 equals n minus 1. Therefore, n equals 43 terms."
              },
              {
                "stepNum": 3,
                "badge": "③ Compute Sum S₄₃",
                "badgeEn": "③ Compute Sum S₄₃",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Formula: <b>Sₙ = (n / 2)(a + l)</b></div>\n            <div class=\"bb-line\">S₄₃ = (43 / 2)(301 + 595) = (43 / 2) × 896</div>\n            <div class=\"bb-line\">S₄₃ = 43 × 448</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Final Answer: S₄₃ = 19,264</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Formula: <b>Sₙ = (n / 2)(a + l)</b></div>\n            <div class=\"bb-line\">S₄₃ = (43 / 2)(301 + 595) = (43 / 2) × 896</div>\n            <div class=\"bb-line\">S₄₃ = 43 × 448</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Final Answer: S₄₃ = 19,264</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: இப்போது கூடுதல் சூத்திரம் S n சமம் n கீழ் 2 பெருக்கல் a கூட்டல் l பயன்படுத்துவோம். S 43 சமம் 43 கீழ் 2 பெருக்கல் 301 கூட்டல் 595. 301-ம் 595-ம் கூட்டினால் 896. 896-ல் பாதி 448. 43 பெருக்கல் 448 சமம் 19,264. மிகச் சிறப்பு! 300 முதல் 600 வரை 7-ஆல் வகுபடும் 43 எண்களின் மொத்த கூடுதல் 19,264. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Finally, let us find the sum. The formula is S n equals n by 2 into a plus l. Substitute n equals 43, a equals 301, and l equals 595. 301 plus 595 is 896. Half of 896 is 448. Multiply 43 times 448, which gives 19,264. Excellent! We found 43 numbers divisible by 7 between 300 and 600, and their total sum is 19,264. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    },
    {
      "id": "sec_em_2_4",
      "title": "Exercise 2.7 & 2.8: Geometric Progression (GP)",
      "author": "Chapter 2: Numbers and Sequences",
      "questions": [
        {
          "id": "m_em_2_9",
          "type": "2m",
          "mark": "2 Marks",
          "examTag": "Govt Model",
          "q": "Find the 8th term of the G.P. 9, 3, 1, ...",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given G.P.: 9, 3, 1, ...<br>\n            First term a = 9<br>\n            Common ratio r = t₂ / t₁ = 3 / 9 = <b>1/3</b><br><br>\n            nth term formula: <b>tₙ = a · rⁿ⁻¹</b><br>\n            8th term t₈ = 9 × (1/3)⁸⁻¹<br>\n            t₈ = 9 × (1/3)⁷<br>\n            t₈ = 3² × (1 / 3⁷) = 1 / 3⁵<br>\n            Since 3⁵ = 243:<br>\n            <b>t₈ = 1 / 243</b><br><br>\n            <b>Answer: The 8th term is 1/243.</b>\n          </div>",
          "explanation": "In G.P., t_n = a r^(n-1). With a = 9 and r = 1/3, t_8 = 9 * (1/3)^7 = 1/243.",
          "blackboard": {
            "title": "Finding the 8th Term of a G.P.",
            "engTitle": "Finding the 8th Term of a G.P.",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Identify a and r",
                "badgeEn": "① Identify a and r",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Given G.P.: 9, 3, 1, ...</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = 9</b></div>\n            <div class=\"bb-line\">• Common ratio <b>r = t₂ / t₁ = 3 / 9 = 1/3</b></div>\n            <div class=\"bb-line\">• n = 8</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Given G.P.: 9, 3, 1, ...</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = 9</b></div>\n            <div class=\"bb-line\">• Common ratio <b>r = t₂ / t₁ = 3 / 9 = 1/3</b></div>\n            <div class=\"bb-line\">• n = 8</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட பெருக்குத்தொடரில் முதல் உறுப்பு a சமம் 9. பொது விகிதம் r சமம் 3 வகுத்தல் 9, சுருக்கினால் 1 கீழ் 3. நாம் 8-வது உறுப்பைக் காண வேண்டும்.",
                "audioScriptEn": "Step 1: For the given G.P. 9, 3, 1, the first term a is 9. Common ratio r is 3 divided by 9, which is 1 by 3. Here n equals 8."
              },
              {
                "stepNum": 2,
                "badge": "② Apply tₙ = a · rⁿ⁻¹",
                "badgeEn": "② Apply tₙ = a · rⁿ⁻¹",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a · rⁿ⁻¹</b></div>\n            <div class=\"bb-line\">t₈ = 9 × (1/3)⁸⁻¹ = 9 × (1/3)⁷</div>\n            <div class=\"bb-line\" style=\"color:#fde047;\">t₈ = 3² × (1 / 3⁷) = 1 / 3⁵</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a · rⁿ⁻¹</b></div>\n            <div class=\"bb-line\">t₈ = 9 × (1/3)⁸⁻¹ = 9 × (1/3)⁷</div>\n            <div class=\"bb-line\" style=\"color:#fde047;\">t₈ = 3² × (1 / 3⁷) = 1 / 3⁵</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: n-வது உறுப்பு சூத்திரம் a பெருக்கல் r இன் அடுக்கு n கழித்தல் 1. எனவே t8 சமம் 9 பெருக்கல் 1 கீழ் 3 இன் அடுக்கு 7. 9-ஐ 3 ஸ்கொயர் என எழுதினால் 1 கீழ் 3 இன் அடுக்கு 5 கிடைக்கும்.",
                "audioScriptEn": "Step 2: Using tn equals a into r to the power n minus 1, t8 equals 9 times 1 by 3 to the power 7. Writing 9 as 3 squared, we simplify to 1 by 3 to the power 5."
              },
              {
                "stepNum": 3,
                "badge": "③ Evaluate 3⁵ = 243",
                "badgeEn": "③ Evaluate 3⁵ = 243",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">3⁵ = 3 × 3 × 3 × 3 × 3 = <b>243</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 8th term (t₈) = 1 / 243</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">3⁵ = 3 × 3 × 3 × 3 × 3 = <b>243</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 8th term (t₈) = 1 / 243</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 3 இன் அடுக்கு 5 என்பது 243 ஆகும். ஆகவே 8-வது உறுப்பு 1 கீழ் 243 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Since 3 to the power 5 equals 243, the 8th term is 1 by 243. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_2_10",
          "detailedSolution": {
            "title": "Step-by-Step Detailed Solution & Working:",
            "sections": [
              {
                "stepNum": 1,
                "title": "Factoring 5 and Multiplying/Dividing by 9",
                "badge": "Step 1",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    Given series: Sₙ = 5 + 55 + 555 + ... to n terms<br>\n                    <b>Take 5 as common factor:</b><br>\n                    Sₙ = 5 [1 + 11 + 111 + ... to n terms]<br>\n                    <b>Multiply and divide by 9 to form G.P.:</b><br>\n                    <b style=\"color:#2563eb;\">Sₙ = (5/9) [9 + 99 + 999 + ... to n terms]</b>\n                  </div>\n                "
              },
              {
                "stepNum": 2,
                "title": "Expressing in Powers of 10 and Splitting into Two Series",
                "badge": "Step 2",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    Write 9 = (10 - 1), 99 = (10² - 1), 999 = (10³ - 1):<br>\n                    Sₙ = (5/9) [ (10 - 1) + (10² - 1) + (10³ - 1) + ... to n terms ]<br>\n                    Split into two separate series:<br>\n                    <b style=\"color:#15803d;\">Sₙ = (5/9) [ (10 + 10² + 10³ + ... to n terms) - (1 + 1 + 1 + ... n times) ]</b>\n                  </div>\n                "
              },
              {
                "stepNum": 3,
                "title": "Applying G.P. Sum Formula & Final Simplification",
                "badge": "Step 3",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    (10 + 10² + ... to n terms) is a G.P. with a = 10, r = 10.<br>\n                    G.P. Sum formula: <b>Sₙ = a(rⁿ - 1) / (r - 1)</b><br>\n                    = 10(10ⁿ - 1) / (10 - 1) = <b>10(10ⁿ - 1) / 9</b><br>\n                    And (1 + 1 + ... n times) = <b>n</b>.<br><br>\n                    Substituting back:<br>\n                    <b>Sₙ = (5/9) [ {10(10ⁿ - 1) / 9} - n ]</b><br><br>\n                    Multiplying through:<br>\n                    <div style=\"font-size:16px; font-weight:800; color:#15803d; background:#dcfce7; padding:8px 14px; border-radius:8px; display:inline-block; border:1px solid #86efac;\">\n                      Sₙ = [ 50(10ⁿ - 1) / 81 ] - (5n / 9)\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 4,
                "title": "Board Exam Mark Allocation Guide",
                "badge": "Exam Guide",
                "html": "\n                  <ul style=\"margin:4px 0 4px 18px; line-height:1.7; font-size:13px; color:#475569;\">\n                    <li>Factoring out 5 and writing (5/9)[9+99+999+...]: <b>1 Mark</b></li>\n                    <li>Converting to (10-1)+(10²-1) and separating series: <b>1 Mark</b></li>\n                    <li>Applying G.P. sum formula for 10(10ⁿ-1)/9 and n: <b>1.5 Marks</b></li>\n                    <li>Final simplified expression Sₙ = 50(10ⁿ-1)/81 - 5n/9: <b>1.5 Marks</b></li>\n                  </ul>\n                "
              }
            ]
          },
          "type": "5m",
          "mark": "5 Marks",
          "examYear": "2024",
          "examTag": "2024*",
          "isImportant": true,
          "q": "Find the sum to n terms of the series: 5 + 55 + 555 + ...",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Let Sₙ = 5 + 55 + 555 + ... to n terms<br><br>\n            <b>Step 1:</b> Factor out 5:<br>\n            Sₙ = 5 [1 + 11 + 111 + ... to n terms]<br><br>\n            <b>Step 2:</b> Multiply and divide by 9:<br>\n            Sₙ = (5/9) [9 + 99 + 999 + ... to n terms]<br><br>\n            <b>Step 3:</b> Express each term as powers of 10 minus 1:<br>\n            9 = 10 - 1, 99 = 10² - 1, 999 = 10³ - 1, ...<br>\n            Sₙ = (5/9) [(10 - 1) + (10² - 1) + (10³ - 1) + ... to n terms]<br>\n            Sₙ = (5/9) [(10 + 10² + 10³ + ... to n terms) - (1 + 1 + 1 + ... to n terms)]<br><br>\n            <b>Step 4:</b> (10 + 10² + ... to n terms) is a G.P. with a = 10 and r = 10.<br>\n            Sum of this G.P. = 10(10ⁿ - 1) / (10 - 1) = 10(10ⁿ - 1) / 9.<br>\n            And 1 + 1 + ... n times = n.<br><br>\n            <b>Step 5:</b> Substituting back:<br>\n            <b>Sₙ = (5/9) [ {10(10ⁿ - 1) / 9} - n ]</b> or<br>\n            <b>Sₙ = 50(10ⁿ - 1) / 81 - 5n / 9</b>\n          </div>",
          "explanation": "Standard public exam 5-mark question. Factor out the digit, multiply/divide by 9, decompose into G.P. of powers of 10 minus n.",
          "blackboard": {
            "title": "Sum to n Terms of 5 + 55 + 555 + ...",
            "engTitle": "Sum to n Terms of 5 + 55 + 555 + ...",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Factor 5 & Multiply/Divide by 9",
                "badgeEn": "① Factor 5 & Multiply/Divide by 9",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Spot Pattern & Convert Using 5 and 9</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Sₙ = 5 + 55 + 555 + ... &nbsp;(Not an A.P.; digits of 5 increase)</div>\n            <div class=\"bb-line\">Take 5 common: <b>Sₙ = 5 [1 + 11 + 111 + ... ]</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">Multiply & divide by 9: Sₙ = (5 / 9) [9 + 99 + 999 + ... (n terms)]</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Spot Pattern & Convert Using 5 and 9</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Sₙ = 5 + 55 + 555 + ... &nbsp;(Not an A.P.; digits of 5 increase)</div>\n            <div class=\"bb-line\">Take 5 common: <b>Sₙ = 5 [1 + 11 + 111 + ... ]</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">Multiply & divide by 9: Sₙ = (5 / 9) [9 + 99 + 999 + ... (n terms)]</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 5, 55, 555 என்ற தொடரைக் கவனமாகப் பாருங்கள். ஒவ்வொரு உறுப்பிலும் 5 என்ற இலக்கம் ஒன்று அதிகரிக்கிறது; எனவே இது கூட்டுத்தொடர் அல்ல. இதை எளிதாக்க, முதலில் 5-ஐப் பொதுவாக எடுப்போம்: 5 பெருக்கல் 1 கூட்டல் 11 கூட்டல் 111. அடுத்து 9-ஆல் பெருக்கி வகுப்போம். எனவே S n சமம் 5 கீழ் 9 பெருக்கல் 9 கூட்டல் 99 கூட்டல் 999 என n உறுப்புகள் வரை மாறும்.",
                "audioScriptEn": "Step 1: Look carefully at this series: 5, 55, 555, and so on. Every term adds one more digit 5, so this is not an Arithmetic Progression. First, take 5 as a common factor: 5 into 1 plus 11 plus 111. Next, multiply and divide by 9. This gives 5 by 9 into 9 plus 99 plus 999 up to n terms."
              },
              {
                "stepNum": 2,
                "badge": "② Powers of 10 Minus 1 & Separate",
                "badgeEn": "② Powers of 10 Minus 1 & Separate",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">9 = (10 - 1), &nbsp; 99 = (10² - 1), &nbsp; 999 = (10³ - 1)</div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">Sₙ = (5 / 9) [(10 - 1) + (10² - 1) + (10³ - 1) + ... ]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">= (5 / 9) [(10 + 10² + 10³ + ... n terms) - (1 + 1 + ... n times)]</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">9 = (10 - 1), &nbsp; 99 = (10² - 1), &nbsp; 999 = (10³ - 1)</div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">Sₙ = (5 / 9) [(10 - 1) + (10² - 1) + (10³ - 1) + ... ]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">= (5 / 9) [(10 + 10² + 10³ + ... n terms) - (1 + 1 + ... n times)]</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இப்போது 9-ஐ 10 கழித்தல் 1 என்றும், 99-ஐ 10 ஸ்கொயர் கழித்தல் 1 என்றும், 999-ஐ 10 கியூப் கழித்தல் 1 என்றும் எழுதுவோம். பின்னர் 10-ன் அடுக்குகளை ஒரு தொகுதியாகவும், n முறை வரும் 1-களை தனித் தொகுதியாகவும் பிரிப்போம்.",
                "audioScriptEn": "Step 2: Now rewrite 9 as 10 minus 1, 99 as 10 squared minus 1, and 999 as 10 cubed minus 1. Separate the two groups inside the bracket: 10 plus 10 squared plus 10 cubed up to n terms, minus 1 plus 1 plus 1 repeated n times."
              },
              {
                "stepNum": 3,
                "badge": "③ Apply G.P. Sum Formula",
                "badgeEn": "③ Apply G.P. Sum Formula",
                "chalkHtml": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">10 + 10² + ... + 10ⁿ is a G.P. with <b>a = 10, r = 10</b></div>\n            <div class=\"bb-line\">G.P. Sum = a(rⁿ - 1) / (r - 1) = <b>10(10ⁿ - 1) / 9</b></div>\n            <div class=\"bb-line\">And (1 + 1 + ... n times) = <b>n</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">10 + 10² + ... + 10ⁿ is a G.P. with <b>a = 10, r = 10</b></div>\n            <div class=\"bb-line\">G.P. Sum = a(rⁿ - 1) / (r - 1) = <b>10(10ⁿ - 1) / 9</b></div>\n            <div class=\"bb-line\">And (1 + 1 + ... n times) = <b>n</b></div>\n          </div>",
                "audioScriptTa": "படி மூன்று: 10 கூட்டல் 10 ஸ்கொயர் என்பது முதல் உறுப்பு a சமம் 10 மற்றும் பொது விகிதம் r சமம் 10 கொண்ட பெருக்குத்தொடர் ஆகும். G.P. கூடுதல் சூத்திரத்தின்படி, இதன் கூடுதல் 10 பெருக்கல் 10-ன் அடுக்கு n கழித்தல் 1, கீழ் 9 ஆகும். மேலும் 1-ஐ n முறை கூட்டினால் n கிடைக்கும்.",
                "audioScriptEn": "Step 3: Notice that 10, 100, 1000 forms a Geometric Progression with a equals 10 and r equals 10. Using the G.P. sum formula, a into r to the power n minus 1 divided by r minus 1, we get 10 into 10 to the power n minus 1, all divided by 9. And the sum of n ones is simply n."
              },
              {
                "stepNum": 4,
                "badge": "④ Final Simplified Answer",
                "badgeEn": "④ Final Simplified Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Sₙ = (5 / 9) [ {10(10ⁿ - 1) / 9} - n ]</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:16.5px; margin-top:8px;\">Answer: Sₙ = 50(10ⁿ - 1) / 81 - 5n / 9 &nbsp;=&nbsp; (5 / 81)[10(10ⁿ - 1) - 9n]</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Sₙ = (5 / 9) [ {10(10ⁿ - 1) / 9} - n ]</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:16.5px; margin-top:8px;\">Answer: Sₙ = 50(10ⁿ - 1) / 81 - 5n / 9 &nbsp;=&nbsp; (5 / 81)[10(10ⁿ - 1) - 9n]</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி நான்கு: 5 கீழ் 9-ஐ உள்ளே பெருக்கினால், இறுதி விடை S n சமம் 50 பெருக்கல் 10-ன் அடுக்கு n கழித்தல் 1, கீழ் 81, கழித்தல் 5n கீழ் 9 கிடைக்கும். இதை 5 கீழ் 81 பெருக்கல் 10 பெருக்கல் 10-ன் அடுக்கு n கழித்தல் 1, கழித்தல் 9n என்றும் எழுதலாம். நினைவில் கொள்ளுங்கள், 10-ன் அடுக்குகளாக மாற்றி G.P. சூத்திரத்தால் எளிதாகத் தீர்த்துவிட்டோம்! நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 4: Substitute back and multiply 5 by 9 inside. We get S n equals 50 into 10 to the power n minus 1, divided by 81, minus 5n by 9, which is also equal to 5 by 81 into 10 times 10 to the power n minus 1, minus 9n. Remember, this was not an A.P., so we converted it into a Geometric Progression to solve it easily! Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    },
    {
      "id": "sec_em_2_5",
      "title": "Exercise 2.9: Special Series",
      "author": "Chapter 2: Numbers and Sequences",
      "questions": [
        {
          "id": "m_em_2_11",
          "type": "2m",
          "mark": "2 Marks",
          "examYear": "2023",
          "examTag": "2023*",
          "isImportant": true,
          "q": "If 1 + 2 + 3 + ... + k = 325, then find the value of 1³ + 2³ + 3³ + ... + k³.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given:<br>\n            1 + 2 + 3 + ... + k = 325<br>\n            That is, Σk = 325.<br><br>\n            Special series identity:<br>\n            <b>1³ + 2³ + 3³ + ... + k³ = [k(k + 1) / 2]² = (Σk)²</b><br><br>\n            Substituting value:<br>\n            1³ + 2³ + ... + k³ = (325)²<br>\n            325 × 325 = 1,05,625<br><br>\n            <b>Answer: 1³ + 2³ + 3³ + ... + k³ = 1,05,625.</b>\n          </div>",
          "explanation": "The sum of cubes of first k natural numbers equals the square of the sum of first k natural numbers: Σk³ = (Σk)².",
          "blackboard": {
            "title": "Special Series: Finding Sum of Cubes from Σk",
            "engTitle": "Special Series: Finding Sum of Cubes from Σk",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Given Data & Identity",
                "badgeEn": "① Given Data & Identity",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Recall the Special Series Identity</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Given: 1 + 2 + 3 + ... + k = <b>325</b> (i.e., Σk = 325)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Identity: 1³ + 2³ + 3³ + ... + k³ = [k(k + 1) / 2]² = (Σk)²</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Recall the Special Series Identity</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Given: 1 + 2 + 3 + ... + k = <b>325</b> (i.e., Σk = 325)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Identity: 1³ + 2³ + 3³ + ... + k³ = [k(k + 1) / 2]² = (Σk)²</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 1 முதல் k வரை உள்ள எண்களின் கூடுதல் 325 எனக் கொடுக்கப்பட்டுள்ளது. முதல் k இயல் எண்களின் கனங்களின் கூடுதல் என்பது, அவற்றின் கூடுதலின் வர்க்கத்திற்குச் சமம்.",
                "audioScriptEn": "Step 1: We are given that the sum of first k natural numbers is 325. The key identity is that the sum of cubes equals the square of the sum of natural numbers."
              },
              {
                "stepNum": 2,
                "badge": "② Substitute & Compute (325)²",
                "badgeEn": "② Substitute & Compute (325)²",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">1³ + 2³ + 3³ + ... + k³ = (325)²</div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">= 325 × 325</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">1³ + 2³ + 3³ + ... + k³ = (325)²</div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">= 325 × 325</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: 325-ஐ வர்க்கப்படுத்த வேண்டும். அதாவது 325 பெருக்கல் 325.",
                "audioScriptEn": "Step 2: Substituting 325 gives 325 squared, which is 325 multiplied by 325."
              },
              {
                "stepNum": 3,
                "badge": "③ Final Answer",
                "badgeEn": "③ Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">325 × 325 = <b>1,05,625</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 1³ + 2³ + ... + k³ = 1,05,625</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">325 × 325 = <b>1,05,625</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 1³ + 2³ + ... + k³ = 1,05,625</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 325 பெருக்கல் 325 சமம் 1 லட்சத்து ஐயாயிரத்து அறுநூற்று இருபத்தைந்து. இதுவே சரியான விடை. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: 325 multiplied by 325 equals 105,625. That gives our exact answer. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_2_12",
          "type": "2m",
          "mark": "2 Marks",
          "examTag": "Govt Model",
          "q": "If 1³ + 2³ + 3³ + ... + k³ = 44100, then find 1 + 2 + 3 + ... + k.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given:<br>\n            1³ + 2³ + 3³ + ... + k³ = 44100<br>\n            Identity: <b>(Σk)² = 44100</b><br><br>\n            Taking square root on both sides:<br>\n            Σk = √44100<br>\n            Since √441 = 21, √44100 = 210.<br><br>\n            <b>Answer: 1 + 2 + 3 + ... + k = 210.</b>\n          </div>",
          "explanation": "Take square root of sum of cubes to get sum of first k natural numbers: √44100 = 210.",
          "blackboard": {
            "title": "Special Series: Finding Σk from Sum of Cubes",
            "engTitle": "Special Series: Finding Σk from Sum of Cubes",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Given Data & Identity",
                "badgeEn": "① Given Data & Identity",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Use the Special Series Identity</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Given: 1³ + 2³ + 3³ + ... + k³ = <b>44100</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Identity: (Σk)² = 44100</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Use the Special Series Identity</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Given: 1³ + 2³ + 3³ + ... + k³ = <b>44100</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Identity: (Σk)² = 44100</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 1 கியூப் முதல் k கியூப் வரையிலான கூடுதல் 44100 எனக் கொடுக்கப்பட்டுள்ளது. சூத்திரப்படி (Σk) ஸ்கொயர் சமம் 44100 ஆகும்.",
                "audioScriptEn": "Step 1: We are given that the sum of cubes 1 cubed plus 2 cubed up to k cubed equals 44100. Using our identity, the square of sigma k equals 44100."
              },
              {
                "stepNum": 2,
                "badge": "② Take Square Root on Both Sides",
                "badgeEn": "② Take Square Root on Both Sides",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Σk = √44100 = √(441 × 100)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\">Since √441 = 21 and √100 = 10</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Σk = √44100 = √(441 × 100)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\">Since √441 = 21 and √100 = 10</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இருபுறமும் வர்க்கமூலம் காண்போம். 441-ன் வர்க்கமூலம் 21 மற்றும் 100-ன் வர்க்கமூலம் 10 ஆகும்.",
                "audioScriptEn": "Step 2: Taking the square root on both sides, we split 44100 into 441 times 100. Square root of 441 is 21 and square root of 100 is 10."
              },
              {
                "stepNum": 3,
                "badge": "③ Final Answer",
                "badgeEn": "③ Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Σk = 21 × 10 = <b>210</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 1 + 2 + 3 + ... + k = 210</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Σk = 21 × 10 = <b>210</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 1 + 2 + 3 + ... + k = 210</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 21 பெருக்கல் 10 சமம் 210. எனவே 1 முதல் k வரை உள்ள இயல் எண்களின் கூடுதல் 210 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Multiplying 21 by 10 gives 210. Therefore, 1 plus 2 plus 3 up to k equals 210. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_2_13",
          "videoUrl": "https://youtu.be/c5omulb9dfQ",
          "detailedSolution": {
            "title": "Step-by-Step Detailed Solution & Working:",
            "sections": [
              {
                "stepNum": 1,
                "title": "Splitting into Difference of Two Sums of Squares",
                "badge": "Step 1",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    Question: 16² + 17² + 18² + ... + 30²<br>\n                    Since the series does not start from 1, we rewrite it as:<br>\n                    <b style=\"color:#2563eb; font-size:14.5px;\">16² + 17² + ... + 30² = (1² + 2² + ... + 30²) - (1² + 2² + ... + 15²)</b>\n                  </div>\n                "
              },
              {
                "stepNum": 2,
                "title": "Formula & Individual Sum Calculations",
                "badge": "Step 2",
                "html": "\n                  <div style=\"background:#fefce8; padding:8px 12px; border-radius:8px; border:1px solid #facc15; margin-bottom:8px; color:#854d0e;\">\n                    <b>Formula:</b> Sum of squares of first n natural numbers: Σn² = n(n + 1)(2n + 1) / 6\n                  </div>\n                  <div style=\"margin-bottom:10px;\">\n                    <b>Part 1: For n = 30:</b><br>\n                    = [30 × (30 + 1) × (2(30) + 1)] / 6<br>\n                    = [30 × 31 × 61] / 6<br>\n                    = 5 × 31 × 61<br>\n                    = 155 × 61 = <b>9,455</b>\n                  </div>\n                  <div>\n                    <b>Part 2: For n = 15:</b><br>\n                    = [15 × (15 + 1) × (2(15) + 1)] / 6<br>\n                    = [15 × 16 × 31] / 6<br>\n                    = 5 × 8 × 31<br>\n                    = 40 × 31 = <b>1,240</b>\n                  </div>\n                "
              },
              {
                "stepNum": 3,
                "title": "Subtracting to Obtain Final Sum",
                "badge": "Step 3",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    Sum = 9,455 - 1,240<br>\n                    <div style=\"font-size:16px; font-weight:800; color:#15803d; background:#dcfce7; padding:8px 14px; border-radius:8px; display:inline-block; border:1px solid #86efac; margin-top:6px;\">\n                      Answer: Sum = 8,215\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 4,
                "title": "Board Exam Mark Allocation Guide",
                "badge": "Exam Guide",
                "html": "\n                  <ul style=\"margin:4px 0 4px 18px; line-height:1.7; font-size:13px; color:#475569;\">\n                    <li>Writing series as (1²+...+30²) - (1²+...+15²): <b>1 Mark</b></li>\n                    <li>Stating formula Σn² = n(n+1)(2n+1)/6: <b>1 Mark</b></li>\n                    <li>Evaluating first part = 9455: <b>1.5 Marks</b></li>\n                    <li>Evaluating second part = 1240 and subtracting for 8215: <b>1.5 Marks</b></li>\n                  </ul>\n                "
              }
            ]
          },
          "blackboard": {
            "title": "Sum of Squares: 16² + 17² + ... + 30²",
            "engTitle": "Sum of Squares: 16² + 17² + ... + 30²",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Why Split & Squares Formula",
                "badgeEn": "① Why Split & Squares Formula",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Formula & Splitting from 1²</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Formula (starts from 1²): <b>1² + 2² + ... + n² = n(n + 1)(2n + 1) / 6</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">16² + 17² + ... + 30² = (1² + 2² + ... + 30²) - (1² + 2² + ... + 15²)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Formula & Splitting from 1²</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Formula (starts from 1²): <b>1² + 2² + ... + n² = n(n + 1)(2n + 1) / 6</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">16² + 17² + ... + 30² = (1² + 2² + ... + 30²) - (1² + 2² + ... + 15²)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: இங்கு 16 ஸ்கொயர் முதல் 30 ஸ்கொயர் வரை கூட்ட வேண்டும். முதல் n எண்களின் வர்க்கக் கூடுதல் சூத்திரம் n பெருக்கல் n கூட்டல் 1 பெருக்கல் 2n கூட்டல் 1, கீழ் 6 ஆகும். இச்சூத்திரம் 1-லிருந்து தொடங்கினால் மட்டுமே பயன்படும். எனவே 1 முதல் 30 வரையிலான வர்க்கக் கூடுதலிலிருந்து 1 முதல் 15 வரையிலான வர்க்கக் கூடுதலைக் கழிக்க வேண்டும்.",
                "audioScriptEn": "Step 1: In this question, we need to add squares from 16 squared to 30 squared. The sum of squares formula, n into n plus 1 into 2n plus 1 divided by 6, works only starting from 1 squared. So we calculate the sum of squares from 1 to 30, and subtract the sum of squares from 1 to 15."
              },
              {
                "stepNum": 2,
                "badge": "② Sum from 1² to 30² (n = 30)",
                "badgeEn": "② Sum from 1² to 30² (n = 30)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">For n = 30: &nbsp; [30 × (30 + 1) × (2(30) + 1)] / 6</div>\n            <div class=\"bb-line\">= (30 × 31 × 61) / 6 &nbsp;(Cancel 30 ÷ 6 = 5)</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">= 5 × 31 × 61 = 155 × 61 = <b>9,455</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">For n = 30: &nbsp; [30 × (30 + 1) × (2(30) + 1)] / 6</div>\n            <div class=\"bb-line\">= (30 × 31 × 61) / 6 &nbsp;(Cancel 30 ÷ 6 = 5)</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">= 5 × 31 × 61 = 155 × 61 = <b>9,455</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: முதலில் n சமம் 30 வரை காண்போம். 30 பெருக்கல் 31 பெருக்கல் 61, கீழ் 6. 30-ஐ 6-ஆல் வகுத்தால் 5. எனவே 5 பெருக்கல் 31 சமம் 155, மற்றும் 155 பெருக்கல் 61 சமம் 9,455 கிடைக்கிறது.",
                "audioScriptEn": "Step 2: First find the sum up to 30. Substitute n equals 30: 30 times 31 times 61 divided by 6. Cancel 30 divided by 6 equals 5. Multiplying 5 times 31 gives 155, and 155 times 61 equals 9,455."
              },
              {
                "stepNum": 3,
                "badge": "③ Sum from 1² to 15² (n = 15)",
                "badgeEn": "③ Sum from 1² to 15² (n = 15)",
                "chalkHtml": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">For n = 15: &nbsp; [15 × (15 + 1) × (2(15) + 1)] / 6</div>\n            <div class=\"bb-line\">= (15 × 16 × 31) / 6 &nbsp;(Cancel 15 ÷ 3 = 5, 16 ÷ 2 = 8)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">= 5 × 8 × 31 = 40 × 31 = <b>1,240</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">For n = 15: &nbsp; [15 × (15 + 1) × (2(15) + 1)] / 6</div>\n            <div class=\"bb-line\">= (15 × 16 × 31) / 6 &nbsp;(Cancel 15 ÷ 3 = 5, 16 ÷ 2 = 8)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">= 5 × 8 × 31 = 40 × 31 = <b>1,240</b></div>\n          </div>",
                "audioScriptTa": "படி மூன்று: அடுத்து n சமம் 15 வரை காண்போம். 15 பெருக்கல் 16 பெருக்கல் 31, கீழ் 6. 15-ஐ 3-ஆல் வகுத்தால் 5, 16-ஐ 2-ஆல் வகுத்தால் 8. எனவே 5 பெருக்கல் 8 சமம் 40, மற்றும் 40 பெருக்கல் 31 சமம் 1,240 கிடைக்கிறது.",
                "audioScriptEn": "Step 3: Next find the sum up to 15. Substitute n equals 15: 15 times 16 times 31 divided by 6. Cancelling 15 by 3 gives 5, and 16 by 2 gives 8. Multiplying 5 times 8 equals 40, and 40 times 31 equals 1,240."
              },
              {
                "stepNum": 4,
                "badge": "④ Subtract & Final Answer",
                "badgeEn": "④ Subtract & Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">16² + 17² + ... + 30² = 9,455 - 1,240</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Final Answer: 8,215</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">16² + 17² + ... + 30² = 9,455 - 1,240</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Final Answer: 8,215</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி நான்கு: இப்போது 9,455-லிருந்து 1,240-ஐக் கழித்தால், இறுதி விடை 8,215 கிடைக்கிறது. மிக நன்று! ஒவ்வொரு வர்க்கமாகக் கூட்டாமல் இம்முறையில் எளிதாக விடை காணலாம். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 4: Subtract the two answers: 9,455 minus 1,240 gives the final answer 8,215. Very good! Subtracting the squares up to 15 from the squares up to 30 saves us from adding all the squares one by one. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          },
          "type": "5m",
          "mark": "5 Marks",
          "examYear": "2024",
          "examTag": "2024*",
          "isImportant": true,
          "q": "Find the sum of the series: 16² + 17² + 18² + ... + 30²",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            16² + 17² + 18² + ... + 30² = (1² + 2² + ... + 30²) - (1² + 2² + ... + 15²)<br><br>\n            Formula for sum of squares of first n natural numbers:<br>\n            <b>Σn² = n(n + 1)(2n + 1) / 6</b><br><br>\n            <b>1. Sum of squares for first 30 numbers (n = 30):</b><br>\n            = 30 × (30 + 1) × (2(30) + 1) / 6<br>\n            = 30 × 31 × 61 / 6<br>\n            = 5 × 31 × 61<br>\n            = 155 × 61 = <b>9455</b><br><br>\n            <b>2. Sum of squares for first 15 numbers (n = 15):</b><br>\n            = 15 × (15 + 1) × (2(15) + 1) / 6<br>\n            = 15 × 16 × 31 / 6<br>\n            = 5 × 8 × 31<br>\n            = 40 × 31 = <b>1240</b><br><br>\n            <b>3. Subtracting the two sums:</b><br>\n            16² + 17² + ... + 30² = 9455 - 1240 = <b>8215</b><br><br>\n            <b>Answer: The sum is 8215.</b>\n          </div>",
          "explanation": "Calculate sum of first 30 squares minus sum of first 15 squares using Σn² = n(n+1)(2n+1)/6."
        }
      ]
    },
    {
      "id": "sec_math_em_u2_add_practice",
      "title": "Additional Practice Questions (In-Text)",
      "author": "Unit 2: Numbers and Sequences - Extra Exam Practice",
      "questions": [
        {
          "id": "m_em_u2_add_q1",
          "type": "2m",
          "mark": "2 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u2_add_practice",
          "q": "Find the HCF of 96 and 144 using the Euclidean Division Algorithm.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Euclid's Division Lemma:</b> a = bq + r, where 0 ≤ r &lt; b.<br><br>\n            <b>Step 1:</b> Divide the larger number 144 by 96:<br>\n            144 = 96 × 1 + 48 &nbsp;(Remainder r = 48 ≠ 0)<br><br>\n            <b>Step 2:</b> Apply the lemma to divisor 96 and remainder 48:<br>\n            96 = 48 × 2 + 0 &nbsp;(Remainder r = 0)<br><br>\n            Since the remainder is 0, the divisor at this step is the HCF.<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              HCF(96, 144) = 48\n            </div>\n          </div>",
          "audioScript": "Euclidean Division Algorithm: a equals bq plus r. Step 1: Divide 144 by 96. 144 equals 96 times 1 plus 48. Step 2: Divide 96 by 48. 96 equals 48 times 2 plus 0. Since the remainder is 0, the HCF is 48.",
          "blackboard": {
            "title": "Euclid's Algorithm: HCF of 96 and 144",
            "engTitle": "Euclid's Algorithm: HCF of 96 and 144",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Apply Lemma to 144 and 96",
                "badgeEn": "① Apply Lemma to 144 and 96",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Formula a = bq + r (0 ≤ r &lt; b)</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Since 144 &gt; 96, divide 144 by 96:</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">144 = 96 × 1 + 48 &nbsp;(Remainder r = 48 ≠ 0)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Formula a = bq + r (0 ≤ r &lt; b)</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Since 144 &gt; 96, divide 144 by 96:</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">144 = 96 × 1 + 48 &nbsp;(Remainder r = 48 ≠ 0)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: யூக்ளிடின் வகுத்தல் துணைத் தேற்றம் a சமம் bq கூட்டல் r. பெரிய எண் 144-ஐ 96-ஆல் வகுக்க, 96 பெருக்கல் 1 கூட்டல் 48 கிடைக்கும். இங்கு மீதி 48 பூஜ்ஜியம் அல்ல.",
                "audioScriptEn": "Step 1: Using Euclid division lemma a equals bq plus r, divide 144 by 96. We get 144 equals 96 times 1 plus 48. Remainder is 48, not zero."
              },
              {
                "stepNum": 2,
                "badge": "② Divide 96 by 48 (Remainder = 0)",
                "badgeEn": "② Divide 96 by 48 (Remainder = 0)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Apply the lemma to divisor 96 and remainder 48:</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">96 = 48 × 2 + 0 &nbsp;(Remainder r = 0)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Apply the lemma to divisor 96 and remainder 48:</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">96 = 48 × 2 + 0 &nbsp;(Remainder r = 0)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இப்போது 96-ஐ மீதி 48-ஆல் வகுத்தால் 48 பெருக்கல் 2 கூட்டல் 0 கிடைக்கிறது. மீதி பூஜ்ஜியம் ஆகிவிட்டது!",
                "audioScriptEn": "Step 2: Now divide 96 by remainder 48. We get 96 equals 48 times 2 plus 0. The remainder is now zero!"
              },
              {
                "stepNum": 3,
                "badge": "③ Final HCF Answer",
                "badgeEn": "③ Final HCF Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Last non-zero divisor giving remainder 0 = <b>48</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: HCF(96, 144) = 48</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Last non-zero divisor giving remainder 0 = <b>48</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: HCF(96, 144) = 48</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: மீதி பூஜ்ஜியம் தரும் வகுக்கும் எண் 48 என்பதால், 96 மற்றும் 144-ன் மீப்பெரு பொது வகுத்தி 48 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Since the last divisor giving zero remainder is 48, the HCF of 96 and 144 is 48. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_u2_add_q2",
          "type": "2m",
          "mark": "2 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u2_add_practice",
          "q": "Find the 15th term of the Arithmetic Progression (A.P.): 7, 11, 15, 19, ...",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Given A.P.:</b> 7, 11, 15, 19, ...<br><br>\n            <b>Step 1: Identify terms:</b><br>\n            • First term a = 7<br>\n            • Common difference d = 11 - 7 = 4<br>\n            • Term number n = 15<br><br>\n            <b>Step 2: Formula:</b><br>\n            t<sub>n</sub> = a + (n - 1)d<br><br>\n            <b>Step 3: Substitute:</b><br>\n            t<sub>15</sub> = 7 + (15 - 1) × 4<br>\n            t<sub>15</sub> = 7 + 14 × 4<br>\n            t<sub>15</sub> = 7 + 56 = <b>63</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              15th term (t₁₅) = 63\n            </div>\n          </div>",
          "audioScript": "Given arithmetic progression 7, 11, 15, 19. First term a equals 7, common difference d equals 4. Formula t sub n equals a plus n minus 1 times d. For n equals 15: t sub 15 equals 7 plus 14 times 4, which is 7 plus 56, giving 63.",
          "blackboard": {
            "title": "15th Term of A.P.: 7, 11, 15, 19, ...",
            "engTitle": "15th Term of A.P.: 7, 11, 15, 19, ...",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Identify a, d and n",
                "badgeEn": "① Identify a, d and n",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Identify Given Values</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = 7</b></div>\n            <div class=\"bb-line\">• Common difference <b>d = 11 - 7 = 4</b></div>\n            <div class=\"bb-line\">• Term number <b>n = 15</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Identify Given Values</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = 7</b></div>\n            <div class=\"bb-line\">• Common difference <b>d = 11 - 7 = 4</b></div>\n            <div class=\"bb-line\">• Term number <b>n = 15</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட கூட்டுத்தொடர்வரிசையில் முதல் உறுப்பு a சமம் 7. பொது வித்தியாசம் d சமம் 11 கழித்தல் 7 சமம் 4. நாம் 15-வது உறுப்பைக் காண வேண்டும்.",
                "audioScriptEn": "Step 1: In the given A.P. 7, 11, 15, 19, the first term a is 7, common difference d is 11 minus 7 equals 4, and n equals 15."
              },
              {
                "stepNum": 2,
                "badge": "② Substitute in tₙ = a + (n - 1)d",
                "badgeEn": "② Substitute in tₙ = a + (n - 1)d",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a + (n - 1)d</b></div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">t₁₅ = 7 + (15 - 1) × 4 = 7 + 14 × 4</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a + (n - 1)d</b></div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">t₁₅ = 7 + (15 - 1) × 4 = 7 + 14 × 4</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: t n சமம் a கூட்டல் n கழித்தல் 1 பெருக்கல் d என்ற சூத்திரத்தில் பிரதியிட, 7 கூட்டல் 14 பெருக்கல் 4 கிடைக்கும்.",
                "audioScriptEn": "Step 2: Substituting into the formula tn equals a plus n minus 1 into d, we get t15 equals 7 plus 14 times 4."
              },
              {
                "stepNum": 3,
                "badge": "③ Calculate Final Value",
                "badgeEn": "③ Calculate Final Value",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">t₁₅ = 7 + 56 = <b>63</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 15th term (t₁₅) = 63</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">t₁₅ = 7 + 56 = <b>63</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 15th term (t₁₅) = 63</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 14 பெருக்கல் 4 சமம் 56. 7 உடன் 56-ஐக் கூட்டினால் 63 கிடைக்கும். எனவே 15-வது உறுப்பு 63. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: 14 times 4 equals 56. Adding 7 and 56 gives 63. Therefore, the 15th term is 63. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_u2_add_q3",
          "type": "5m",
          "mark": "5 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u2_add_practice",
          "q": "Find the sum of the first 20 terms of the Arithmetic Progression: 3, 7, 11, 15, ...",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Given A.P.:</b> 3, 7, 11, 15, ...<br><br>\n            <b>Step 1: Identify values:</b><br>\n            • First term a = 3<br>\n            • Common difference d = 7 - 3 = 4<br>\n            • Number of terms n = 20<br><br>\n            <b>Step 2: Sum Formula:</b><br>\n            S<sub>n</sub> = (n / 2) [2a + (n - 1)d]<br><br>\n            <b>Step 3: Substitute:</b><br>\n            S<sub>20</sub> = (20 / 2) [2(3) + (20 - 1) × 4]<br>\n            S<sub>20</sub> = 10 [6 + 19 × 4]<br>\n            S<sub>20</sub> = 10 [6 + 76]<br>\n            S<sub>20</sub> = 10 × 82 = <b>820</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Sum of first 20 terms (S₂₀) = 820\n            </div>\n          </div>",
          "audioScript": "Given arithmetic progression 3, 7, 11, 15. First term a equals 3, common difference d equals 4, n equals 20. Sum formula S sub n equals n over 2 times bracket 2a plus n minus 1 times d bracket. S sub 20 equals 10 times bracket 6 plus 76 bracket, which is 10 times 82, giving 820.",
          "blackboard": {
            "title": "Sum of First 20 Terms of A.P.: 3, 7, 11, ...",
            "engTitle": "Sum of First 20 Terms of A.P.: 3, 7, 11, ...",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Check A.P. & Values",
                "badgeEn": "① Check A.P. & Values",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Check A.P. & Identify Values</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Series: 3, 7, 11, 15, ... &nbsp;(7 - 3 = 4, 11 - 7 = 4 ➔ It is an A.P.)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">First term <b>a = 3</b>, &nbsp; Common difference <b>d = 4</b>, &nbsp; <b>n = 20</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Check A.P. & Identify Values</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Series: 3, 7, 11, 15, ... &nbsp;(7 - 3 = 4, 11 - 7 = 4 ➔ It is an A.P.)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">First term <b>a = 3</b>, &nbsp; Common difference <b>d = 4</b>, &nbsp; <b>n = 20</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட தொடர் 3, 7, 11, 15. அடுத்தடுத்த உறுப்புகளின் வித்தியாசம் பாருங்கள்: 7 கழித்தல் 3 சமம் 4, 11 கழித்தல் 7 சமம் 4. வித்தியாசம் எப்போதும் 4 என்பதால் இது ஒரு கூட்டுத்தொடர்வரிசை. இங்கு முதல் உறுப்பு a சமம் 3, பொது வித்தியாசம் d சமம் 4, மற்றும் n சமம் 20.",
                "audioScriptEn": "Step 1: Look at the given series: 3, 7, 11, 15, and so on. Observe the difference between consecutive terms: 7 minus 3 is 4, 11 minus 7 is 4, and 15 minus 11 is 4. The difference is always 4, so this is an Arithmetic Progression. Therefore, first term a equals 3, common difference d equals 4, and number of terms n equals 20."
              },
              {
                "stepNum": 2,
                "badge": "② Find 20th Term (a₂₀ = 79)",
                "badgeEn": "② Find 20th Term (a₂₀ = 79)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Find 20th Term: aₙ = a + (n - 1)d</div>\n            <div class=\"bb-line\">a₂₀ = 3 + (20 - 1) × 4 = 3 + 19 × 4</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">a₂₀ = 3 + 76 = <b>79</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Find 20th Term: aₙ = a + (n - 1)d</div>\n            <div class=\"bb-line\">a₂₀ = 3 + (20 - 1) × 4 = 3 + 19 × 4</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">a₂₀ = 3 + 76 = <b>79</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: முதலில் 20-வது உறுப்பைக் காண்போம். சூத்திரம் a n சமம் a கூட்டல் n கழித்தல் 1 பெருக்கல் d. மதிப்புகளைப் பிரதியிட்டால், a 20 சமம் 3 கூட்டல் 19 பெருக்கல் 4. ஏன் 20-க்குப் பதில் 19 பெருக்கினோம்? முதல் உறுப்பு 3 ஏற்கனவே இருப்பதால், 20-வது உறுப்பை அடைய பொது வித்தியாசம் 4-ஐ 19 முறை கூட்டுகிறோம். 19 பெருக்கல் 4 சமம் 76; 3 கூட்டல் 76 சமம் 79.",
                "audioScriptEn": "Step 2: First let us find the 20th term using a n equals a plus n minus 1 into d. Substitute a equals 3, n equals 20, and d equals 4. That gives 3 plus 19 times 4. Why did we use 19 instead of 20? Because the first term 3 is already there. To reach the 20th term, we add the common difference 4 nineteen times. 19 times 4 is 76, plus 3 gives a 20 equals 79."
              },
              {
                "stepNum": 3,
                "badge": "③ Find Sum (S₂₀ = 820)",
                "badgeEn": "③ Find Sum (S₂₀ = 820)",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Formula: <b>Sₙ = (n / 2)(a + aₙ)</b></div>\n            <div class=\"bb-line\">S₂₀ = (20 / 2)(3 + 79) = 10 × 82</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Final Answer: S₂₀ = 820</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Formula: <b>Sₙ = (n / 2)(a + aₙ)</b></div>\n            <div class=\"bb-line\">S₂₀ = (20 / 2)(3 + 79) = 10 × 82</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Final Answer: S₂₀ = 820</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: இப்போது கூடுதல் சூத்திரம் S n சமம் n கீழ் 2 பெருக்கல் a கூட்டல் a n பயன்படுத்துவோம். S 20 சமம் 20 கீழ் 2 பெருக்கல் 3 கூட்டல் 79. 20-ல் பாதி 10, மற்றும் 3 கூட்டல் 79 சமம் 82. 10-ஐ 82-ஆல் பெருக்கினால், முதல் 20 உறுப்புகளின் கூடுதல் S 20 சமம் 820. அருமை! நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Now find the sum of 20 terms using S n equals n by 2 into a plus a n. Substitute n equals 20, a equals 3, and a 20 equals 79. 20 divided by 2 is 10, and 3 plus 79 is 82. Multiply 10 times 82, which gives S 20 equals 820. Excellent! Multiply 10 by the sum of the first and last terms to get 820 easily. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    }
  ]
};
