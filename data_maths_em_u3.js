// 10th Standard Mathematics - Unit 3: Algebra (English Medium)
// Tamil Nadu State Board Samacheer Kalvi Question Bank & Step-by-Step Solutions

const MATHS_EM_UNIT_3_DATA = {
  "unitId": "math_em_u3",
  "unitName": "Unit 3: Algebra",
  "subject": "Mathematics (English Medium)",
  "syllabus": "Tamil Nadu State Board Samacheer Kalvi Class 10 Mathematics",
  "formulas": [
    {
      "title": "Relationship of Polynomials",
      "rule": "f(x) × g(x) = GCD[f(x), g(x)] × LCM[f(x), g(x)]"
    },
    {
      "title": "Quadratic Formula",
      "rule": "x = [-b ± √(b² - 4ac)] / (2a)"
    },
    {
      "title": "Nature of Roots (Discriminant Δ)",
      "rule": "Δ = b² - 4ac; If Δ > 0: Real and unequal; If Δ = 0: Real and equal; If Δ < 0: No real roots"
    },
    {
      "title": "Sum and Product of Roots",
      "rule": "α + β = -b/a and αβ = c/a; Form of Quadratic Equation: x² - (α + β)x + αβ = 0"
    },
    {
      "title": "Matrix Multiplication Condition",
      "rule": "If A is of order m × n and B is of order n × p, then product AB exists and is of order m × p"
    },
    {
      "title": "Properties of Transpose",
      "rule": "(A^T)^T = A, (A + B)^T = A^T + B^T, and (AB)^T = B^T A^T (Reversal Law)"
    }
  ],
  "subSections": [
    {
      "id": "sec_math_em_3_1",
      "title": "Section 1: Linear Equations in Three Variables & GCD of Polynomials",
      "author": "Chapter 3: Algebra - Exercises 3.1 & 3.2",
      "questions": [
        {
          "id": "m_em_3_1_1",
          "type": "1m",
          "mark": "1 Mark",
          "examTag": "Board Model",
          "q": "If (x - 6) is the HCF / GCD of x² - 2x - 24 and x² - kx - 6, find the value of k.",
          "options": [
            "a) 3",
            "b) 5",
            "c) 6",
            "d) 8"
          ],
          "ans": "Answer: <b>b) 5</b><br>Explanation: Since (x - 6) is a factor, substituting x = 6 makes the polynomial zero. 6² - 6k - 6 = 0 ⇒ 36 - 6 - 6k = 0 ⇒ 30 = 6k ⇒ <b>k = 5</b>.",
          "explanation": "By Factor Theorem, setting x = 6 yields 30 - 6k = 0, so k = 5."
        },
        {
          "id": "m_em_3_1_2",
          "type": "2m",
          "mark": "2 Marks",
          "examYear": "2023",
          "examTag": "2023*",
          "q": "Find the GCD (Greatest Common Divisor) of the polynomials:<br>16x³y² and 24xy³z",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given terms:<br>\n            • 16x³y² = 2⁴ × x³ × y²<br>\n            • 24xy³z = 2³ × 3 × x × y³ × z<br><br>\n            Numerical coefficients GCD(16, 24) = 8.<br>\n            Taking the lowest powers of common variables:<br>\n            • Common variable x: Lowest power is x<br>\n            • Common variable y: Lowest power is y²<br>\n            • z is not present in the first term.<br><br>\n            Therefore, <b>GCD = 8xy²</b>.\n          </div>",
          "explanation": "Take common numerical divisor 8 and lowest exponents of common algebraic variables.",
          "blackboard": {
            "title": "GCD of 16x³y² and 24xy³z",
            "engTitle": "GCD of 16x³y² and 24xy³z",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Factorise Both Terms",
                "badgeEn": "① Factorise Both Terms",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Break into Prime & Variable Factors</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• 16x³y² = <b>2⁴ × x³ × y²</b></div>\n            <div class=\"bb-line\">• 24xy³z = <b>2³ × 3 × x¹ × y³ × z¹</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Break into Prime & Variable Factors</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• 16x³y² = <b>2⁴ × x³ × y²</b></div>\n            <div class=\"bb-line\">• 24xy³z = <b>2³ × 3 × x¹ × y³ × z¹</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் இரண்டு உறுப்புகளையும் காரணிகளாகப் பிரிப்போம். 16 x கியூப் y ஸ்கொயர் என்பது 2 அடுக்கு 4 பெருக்கல் x அடுக்கு 3 பெருக்கல் y அடுக்கு 2. 24 x y கியூப் z என்பது 2 அடுக்கு 3 பெருக்கல் 3 பெருக்கல் x பெருக்கல் y அடுக்கு 3 பெருக்கல் z.",
                "audioScriptEn": "Step 1: First let us break both terms into factors. 16 x cubed y squared equals 2 to the power 4 times x cubed times y squared. 24 x y cubed z equals 2 cubed times 3 times x times y cubed times z."
              },
              {
                "stepNum": 2,
                "badge": "② Pick Lowest Common Powers ➔ GCD = 8xy²",
                "badgeEn": "② Pick Lowest Common Powers ➔ GCD = 8xy²",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• Numerical GCD(16, 24) = 2³ = <b>8</b></div>\n            <div class=\"bb-line\">• Lowest powers of common variables: <b>x¹</b> and <b>y²</b> (z is not common)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: GCD = 8xy²</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• Numerical GCD(16, 24) = 2³ = <b>8</b></div>\n            <div class=\"bb-line\">• Lowest powers of common variables: <b>x¹</b> and <b>y²</b> (z is not common)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: GCD = 8xy²</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: மீ.பொ.வ காண, பொதுவானவற்றின் குறைந்த அடுக்கை எடுக்க வேண்டும். 16 மற்றும் 24-ன் மீ.பொ.வ 8. x-ன் குறைந்த அடுக்கு x, y-ன் குறைந்த அடுக்கு y ஸ்கொயர். z முதல் உறுப்பில் இல்லை. எனவே விடை 8 x y ஸ்கொயர்.",
                "audioScriptEn": "Step 2: To find GCD, take the lowest power of common factors. GCD of 16 and 24 is 8. For x, the lowest power is x. For y, it is y squared. Since z is missing in the first term, leave it out. Therefore, GCD is 8 x y squared."
              }
            ]
          }
        },
        {
          "id": "m_em_3_1_3",
          "videoUrl": "https://youtu.be/8zuChWmJTIk",
          "type": "5m",
          "mark": "5 Marks",
          "isImportant": true,
          "diagramCaption": "Blackboard Solution: System of Linear Equations in Three Variables (Tap to Zoom)",
          "blackboard": {
            "title": "Solve Linear System in 3 Variables",
            "engTitle": "Solve Linear System in 3 Variables",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Eliminate y Using (1) + (2)",
                "badgeEn": "① Eliminate y Using (1) + (2)",
                "chalkHtml": "<div class=\"bb-line bb-title\">Step 1: Add Equations (1) and (2) to Eliminate y</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">(1) x + y + z = 5 &nbsp;|&nbsp; (2) 2x - y + z = 9 &nbsp;|&nbsp; (3) x - 2y + 3z = 16</div>\n            <div class=\"bb-line\">(1) + (2) ➔ (x + y + z) + (2x - y + z) = 5 + 9</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">➔ 3x + 2z = 14 &nbsp;---- (4)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Add Equations (1) and (2) to Eliminate y</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">(1) x + y + z = 5 &nbsp;|&nbsp; (2) 2x - y + z = 9 &nbsp;|&nbsp; (3) x - 2y + 3z = 16</div>\n            <div class=\"bb-line\">(1) + (2) ➔ (x + y + z) + (2x - y + z) = 5 + 9</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">➔ 3x + 2z = 14 &nbsp;---- (4)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட மூன்று சமன்பாடுகளை 1, 2, 3 எனக் குறிப்போம். சமன்பாடு 1-ல் கூட்டல் y-ம், சமன்பாடு 2-ல் கழித்தல் y-ம் உள்ளதால், இரண்டையும் நேரடியாகக் கூட்டினால் y நீங்கும். x கூட்டல் 2x சமம் 3x, z கூட்டல் z சமம் 2z, 5 கூட்டல் 9 சமம் 14. எனவே 3x கூட்டல் 2z சமம் 14, இது சமன்பாடு 4.",
                "audioScriptEn": "Step 1: Label the equations 1, 2, and 3. Notice equation 1 has plus y and equation 2 has minus y. Simply add equations 1 and 2 to cancel y directly. x plus 2x is 3x, z plus z is 2z, and 5 plus 9 is 14. So 3x plus 2z equals 14, call this equation 4."
              },
              {
                "stepNum": 2,
                "badge": "② Eliminate y Again Using 2×(1) + (3)",
                "badgeEn": "② Eliminate y Again Using 2×(1) + (3)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">2 × (1) ➔ 2x + 2y + 2z = 10</div>\n            <div class=\"bb-line\">(3) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;➔ &nbsp;x - 2y + 3z = 16</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">Adding ➔ 3x + 5z = 26 &nbsp;---- (5)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">2 × (1) ➔ 2x + 2y + 2z = 10</div>\n            <div class=\"bb-line\">(3) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;➔ &nbsp;x - 2y + 3z = 16</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">Adding ➔ 3x + 5z = 26 &nbsp;---- (5)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: மீண்டும் y-ஐ நீக்க, சமன்பாடு 1-ஐ 2-ஆல் பெருக்கி 2x கூட்டல் 2y கூட்டல் 2z சமம் 10 என எழுதி, சமன்பாடு 3 உடன் கூட்டுவோம். 2y மற்றும் கழித்தல் 2y நீங்கும். நமக்கு 3x கூட்டல் 5z சமம் 26 கிடைக்கும், இது சமன்பாடு 5.",
                "audioScriptEn": "Step 2: Now eliminate y again using equations 1 and 3. Multiply equation 1 by 2 to get 2x plus 2y plus 2z equals 10, then add to equation 3. Plus 2y and minus 2y cancel out, leaving 3x plus 5z equals 26, call this equation 5."
              },
              {
                "stepNum": 3,
                "badge": "③ Subtract (4) from (5) to Find z = 4",
                "badgeEn": "③ Subtract (4) from (5) to Find z = 4",
                "chalkHtml": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">(3x + 5z) - (3x + 2z) = 26 - 14</div>\n            <div class=\"bb-line\">3z = 12 &nbsp;➔&nbsp; z = 12 ÷ 3</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">z = 4</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">(3x + 5z) - (3x + 2z) = 26 - 14</div>\n            <div class=\"bb-line\">3z = 12 &nbsp;➔&nbsp; z = 12 ÷ 3</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">z = 4</div>\n          </div>",
                "audioScriptTa": "படி மூன்று: சமன்பாடு 4 மற்றும் 5 இரண்டிலும் 3x உள்ளது. எனவே 5-லிருந்து 4-ஐக் கழித்தால் 3x நீங்கும். 5z கழித்தல் 2z சமம் 3z; 26 கழித்தல் 14 சமம் 12. 12-ஐ 3-ஆல் வகுத்தால் z சமம் 4.",
                "audioScriptEn": "Step 3: Both equations 4 and 5 have 3x. Subtract equation 4 from equation 5 to eliminate x. 5z minus 2z gives 3z, and 26 minus 14 gives 12. Dividing by 3 gives z equals 4."
              },
              {
                "stepNum": 4,
                "badge": "④ Back-Substitute to Find x & y",
                "badgeEn": "④ Back-Substitute to Find x & y",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• Put z = 4 in (4): 3x + 2(4) = 14 ➔ 3x = 6 ➔ <b>x = 2</b></div>\n            <div class=\"bb-line\">• Put x = 2, z = 4 in (1): 2 + y + 4 = 5 ➔ <b>y = -1</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution: x = 2, y = -1, z = 4</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• Put z = 4 in (4): 3x + 2(4) = 14 ➔ 3x = 6 ➔ <b>x = 2</b></div>\n            <div class=\"bb-line\">• Put x = 2, z = 4 in (1): 2 + y + 4 = 5 ➔ <b>y = -1</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution: x = 2, y = -1, z = 4</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி நான்கு: z சமம் 4-ஐ சமன்பாடு 4-ல் பிரதியிட்டால், 3x கூட்டல் 8 சமம் 14, எனவே 3x சமம் 6, x சமம் 2. அடுத்து x சமம் 2, z சமம் 4-ஐ சமன்பாடு 1-ல் பிரதியிட்டால், 2 கூட்டல் y கூட்டல் 4 சமம் 5, எனவே y சமம் கழித்தல் 1. இறுதித் தீர்வு: x சமம் 2, y சமம் கழித்தல் 1, z சமம் 4. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 4: Substitute z equals 4 into equation 4: 3x plus 8 equals 14, so 3x equals 6, giving x equals 2. Next, substitute x equals 2 and z equals 4 into equation 1: 2 plus y plus 4 equals 5, giving y equals minus 1. Therefore, the final solution is x equals 2, y equals minus 1, and z equals 4. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          },
          "q": "Solve the following system of linear equations in three variables:<br>x + y + z = 5<br>2x - y + z = 9<br>x - 2y + 3z = 16",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given equations:<br>\n            (1) x + y + z = 5<br>\n            (2) 2x - y + z = 9<br>\n            (3) x - 2y + 3z = 16<br><br>\n            <b>Step 1: Eliminate y by adding (1) and (2):</b><br>\n            (x + y + z) + (2x - y + z) = 5 + 9<br>\n            <b>3x + 2z = 14</b> ---- (4)<br><br>\n            <b>Step 2: Multiply equation (1) by 2 and add to (3):</b><br>\n            2 × (1) ⇒ 2x + 2y + 2z = 10<br>\n            (3) ⇒ x - 2y + 3z = 16<br>\n            Adding both gives: <b>3x + 5z = 26</b> ---- (5)<br><br>\n            <b>Step 3: Subtract equation (4) from equation (5):</b><br>\n            (3x + 5z) - (3x + 2z) = 26 - 14<br>\n            3z = 12 ⇒ <b>z = 4</b><br><br>\n            <b>Step 4: Substitute z = 4 in (4):</b><br>\n            3x + 2(4) = 14 ⇒ 3x + 8 = 14 ⇒ 3x = 6 ⇒ <b>x = 2</b><br><br>\n            <b>Step 5: Substitute x = 2 and z = 4 in (1):</b><br>\n            2 + y + 4 = 5 ⇒ y + 6 = 5 ⇒ <b>y = -1</b><br><br>\n            <b>Hence, the solution is: x = 2, y = -1, z = 4</b>\n          </div>",
          "noVoice": true,
          "checkpoints": [
            {
              "q": "1. What is the primary goal when solving a system of three linear equations using elimination?",
              "options": [
                "A. To find the values of all three variables simultaneously in the first step",
                "B. To convert the equations into quadratic equations",
                "C. To reduce the system to two equations with two variables",
                "D. To eliminate all variables and solve for a constant"
              ],
              "ans": 2,
              "explanation": "The standard method for solving a 3x3 linear system is to eliminate one variable using pairs of equations, reducing the system to two equations with two variables."
            },
            {
              "q": "2. Given the first equation x + y + z = 5, what is the value of z if x = 2 and y = 1?",
              "options": [
                "A. 1",
                "B. 2",
                "C. 3",
                "D. 4"
              ],
              "ans": 1,
              "explanation": "Substitute x = 2 and y = 1: 2 + 1 + z = 5 => 3 + z = 5, which simplifies to z = 2."
            },
            {
              "q": "3. If you add the first equation (x + y + z = 5) and the second equation (2x - y + z = 9), what is the resulting equation?",
              "options": [
                "A. 3x + y = 14",
                "B. 3x - 2y + 2z = 14",
                "C. x + 2y = 4",
                "D. 3x + 2z = 14"
              ],
              "ans": 3,
              "explanation": "Adding (x + y + z = 5) and (2x - y + z = 9) eliminates y: (x + 2x) + (y - y) + (z + z) = 5 + 9 => 3x + 2z = 14 [Equation 4]."
            },
            {
              "q": "4. What is the value of x in the final solution to the system?",
              "options": [
                "A. 2",
                "B. 3",
                "C. 4",
                "D. 5"
              ],
              "ans": 0,
              "explanation": "From Equation (4): 3x + 2z = 14. Substituting z = 4 yields: 3x + 2(4) = 14 => 3x + 8 = 14 => 3x = 6 => x = 2."
            },
            {
              "q": "5. What is the value of y in the final solution to the system?",
              "options": [
                "A. 2",
                "B. 1",
                "C. 0",
                "D. -1"
              ],
              "ans": 3,
              "explanation": "Substitute x = 2 and z = 4 into Eq (1): 2 + y + 4 = 5 => y + 6 = 5 => y = 5 - 6 = -1."
            },
            {
              "q": "6. What is the value of z in the final solution to the system?",
              "options": [
                "A. 4",
                "B. 1",
                "C. 5",
                "D. 7"
              ],
              "ans": 0,
              "explanation": "Subtracting Eq (5) - Eq (4): (3x + 5z) - (3x + 2z) = 26 - 14 => 3z = 12 => z = 4."
            },
            {
              "q": "7. Which method is generally NOT used to solve a system of three linear equations?",
              "options": [
                "A. Gaussian Elimination",
                "B. Matrix Inversion (Cramer's Rule)",
                "C. Substitution method",
                "D. Pythagorean Theorem"
              ],
              "ans": 3,
              "explanation": "The Pythagorean theorem is used in geometry for right-angled triangles, not for solving systems of linear equations."
            },
            {
              "q": "8. If you check the solution (x = 2, y = -1, z = 4) in the third equation (x - 2y + 3z = 16), does it hold true?",
              "options": [
                "A. No, it equals 10",
                "B. No, it equals 14",
                "C. No, it equals 18",
                "D. Yes, 2 - 2(-1) + 3(4) = 2 + 2 + 12 = 16"
              ],
              "ans": 3,
              "explanation": "Substitute x = 2, y = -1, z = 4: 2 - 2(-1) + 3(4) = 2 + 2 + 12 = 16. LHS = RHS, so the solution is verified correct!"
            },
            {
              "q": "9. What does a consistent and independent system of three linear equations graphically represent in 3D space?",
              "options": [
                "A. Three planes intersecting at a single unique point",
                "B. Three parallel planes",
                "C. The exact same plane repeated three times",
                "D. Three intersecting lines on a 2D plane"
              ],
              "ans": 0,
              "explanation": "A consistent and independent system of three linear equations represents three flat planes that intersect at a single unique point (the unique solution triplet x, y, z)."
            },
            {
              "q": "10. If a system of linear equations has infinitely many solutions, what does it mean algebraically during elimination?",
              "options": [
                "A. You will get a true identity like 0 = 0",
                "B. You will get a false statement like 0 = 5",
                "C. You will find a unique coordinate triplet (x, y, z)",
                "D. All variables will equal zero"
              ],
              "ans": 0,
              "explanation": "An infinite number of solutions typically leads to dependent equations resulting in a true identity such as 0 = 0 during the elimination process."
            }
          ],
          "explanation": "Variable elimination method yields unique solution x = 2, y = -1, z = 4."
        }
      ]
    },
    {
      "id": "sec_math_em_3_2",
      "title": "Section 2: Square Root of Polynomials & Quadratic Equations",
      "author": "Chapter 3: Algebra - Exercises 3.8 & 3.13",
      "questions": [
        {
          "id": "m_em_3_2_1",
          "type": "1m",
          "mark": "1 Mark",
          "q": "What is the nature of the roots of the quadratic equation 2x² - 4x + 1 = 0?",
          "options": [
            "a) Real and equal",
            "b) Real and unequal",
            "c) No real roots",
            "d) Imaginary"
          ],
          "ans": "Answer: <b>b) Real and unequal</b><br>Explanation: Here a = 2, b = -4, c = 1. Discriminant Δ = b² - 4ac = (-4)² - 4(2)(1) = 16 - 8 = <b>8 > 0</b>. Since Δ > 0, roots are real and unequal.",
          "explanation": "Since discriminant Δ > 0, roots are distinct real numbers."
        },
        {
          "id": "m_em_3_2_2",
          "type": "2m",
          "mark": "2 Marks",
          "examTag": "Board Exam",
          "q": "Determine the quadratic equation whose sum of roots is -9 and product of roots is 20.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given:<br>\n            • Sum of roots (α + β) = -9<br>\n            • Product of roots (αβ) = 20<br><br>\n            The general form of a quadratic equation is:<br>\n            <b>x² - (Sum of roots)x + (Product of roots) = 0</b><br><br>\n            Substituting the given values:<br>\n            x² - (-9)x + 20 = 0<br>\n            <b>x² + 9x + 20 = 0</b>\n          </div>",
          "explanation": "Standard quadratic equation format: x² - (sum)x + product = 0.",
          "blackboard": {
            "title": "Form Quadratic Equation (Sum = -9, Product = 20)",
            "engTitle": "Form Quadratic Equation (Sum = -9, Product = 20)",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Standard Formula & Given Values",
                "badgeEn": "① Standard Formula & Given Values",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Sum of roots (α + β) = <b>-9</b>, &nbsp; Product (αβ) = <b>20</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Formula: x² - (Sum of roots)x + (Product of roots) = 0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Sum of roots (α + β) = <b>-9</b>, &nbsp; Product (αβ) = <b>20</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Formula: x² - (Sum of roots)x + (Product of roots) = 0</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: மூலங்களின் கூடுதல் கழித்தல் 9 மற்றும் பெருக்கற்பலன் 20 எனக் கொடுக்கப்பட்டுள்ளது. இருபடிச் சமன்பாடு அமைக்கும் சூத்திரம்: x ஸ்கொயர் கழித்தல் கூடுதல் பெருக்கல் x, கூட்டல் பெருக்கற்பலன் சமம் பூஜ்ஜியம்.",
                "audioScriptEn": "Step 1: Given sum of roots is minus 9 and product is 20. The standard quadratic formula is: x squared minus sum of roots times x plus product of roots equals 0."
              },
              {
                "stepNum": 2,
                "badge": "② Substitute & Simplify ➔ x² + 9x + 20 = 0",
                "badgeEn": "② Substitute & Simplify ➔ x² + 9x + 20 = 0",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">x² - (-9)x + 20 = 0 &nbsp;(Minus × Minus = Plus)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x² + 9x + 20 = 0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">x² - (-9)x + 20 = 0 &nbsp;(Minus × Minus = Plus)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x² + 9x + 20 = 0</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: மதிப்புகளைப் பிரதியிட்டால், x ஸ்கொயர் கழித்தல் கழித்தல் 9x கூட்டல் 20 சமம் பூஜ்ஜியம். கழித்தல் பெருக்கல் கழித்தல் கூட்டலாகும். எனவே விடை x ஸ்கொயர் கூட்டல் 9x கூட்டல் 20 சமம் பூஜ்ஜியம்.",
                "audioScriptEn": "Step 2: Substituting the values, we get x squared minus minus 9x plus 20 equals 0. Since minus times minus becomes plus, the final equation is x squared plus 9x plus 20 equals 0."
              }
            ]
          }
        },
        {
          "id": "m_em_3_2_3",
          "videoUrl": "https://youtu.be/C3djN9tURD8",
          "type": "5m",
          "mark": "5 Marks",
          "examYear": "2024",
          "examTag": "2024*",
          "isImportant": true,
          "q": "Find the square root of 64x⁴ - 16x³ + 17x² - 2x + 1 by division method.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution (Long Division Method):</b><br>\n            Step 1: First term is 64x⁴. Its square root is <b>8x²</b>.<br>\n            Multiply (8x²) × (8x²) = 64x⁴; subtracting leaves 0.<br><br>\n            Step 2: Bring down next two terms: -16x³ + 17x².<br>\n            Double the quotient: 2 × (8x²) = 16x².<br>\n            Divide (-16x³) / (16x²) = <b>-x</b>.<br>\n            Multiply (16x² - x) × (-x) = -16x³ + x².<br>\n            Subtracting gives remainder: 16x².<br><br>\n            Step 3: Bring down remaining two terms: 16x² - 2x + 1.<br>\n            Double the existing quotient: 16x² - 2x.<br>\n            Divide (16x²) / (16x²) = <b>+1</b>.<br>\n            Multiply (16x² - 2x + 1) × 1 = 16x² - 2x + 1.<br>\n            Subtracting gives remainder: 0.<br><br>\n            <b>Therefore, √(64x⁴ - 16x³ + 17x² - 2x + 1) = |8x² - x + 1|</b>\n          </div>",
          "noVoice": true,
          "checkpoints": [
            {
              "q": "1. What is the first term in the square root of the polynomial 64x⁴ - 16x³ + 17x² - 2x + 1?",
              "options": [
                "A. 8x²",
                "B. 4x²",
                "C. 16x²",
                "D. 8x"
              ],
              "ans": 0,
              "explanation": "The first term of the polynomial is 64x⁴. Its principal square root is 8x², which forms the first term of the root."
            },
            {
              "q": "2. After subtracting the square of the first term (8x²)² from the given polynomial, what is the first remainder polynomial?",
              "options": [
                "A. 32x³ - 2x + 1",
                "B. 16x³ + 17x² - 2x + 1",
                "C. -8x³ + 17x²",
                "D. -16x³ + 17x² - 2x + 1"
              ],
              "ans": 3,
              "explanation": "Subtracting (8x²)² = 64x⁴ from the original polynomial leaves the remainder -16x³ + 17x² - 2x + 1."
            },
            {
              "q": "3. When dividing the leading term of the remainder (-16x³) by twice the current root (2 × 8x² = 16x²), what is the second term of the square root?",
              "options": [
                "A. 2x",
                "B. x",
                "C. -2x",
                "D. -x"
              ],
              "ans": 3,
              "explanation": "Dividing (-16x³) / (16x²) = -x, which is the second term of the square root."
            },
            {
              "q": "4. What is the complete divisor expression used for the second step of division?",
              "options": [
                "A. 16x² - x",
                "B. 8x² - x",
                "C. 16x² - 2x",
                "D. 8x² - 2x"
              ],
              "ans": 0,
              "explanation": "The divisor for step 2 is formed by taking twice the first term (16x²) and appending the new term (-x), giving 16x² - x."
            },
            {
              "q": "5. After subtracting the product (16x² - x)(-x) from the previous remainder, what is the new remainder brought down with remaining terms?",
              "options": [
                "A. 0",
                "B. 8x² - 2x + 1",
                "C. -2x + 1",
                "D. 16x² - 2x + 1"
              ],
              "ans": 3,
              "explanation": "(-16x³ + 17x²) - (-16x³ + x²) = 16x². Bringing down -2x + 1 gives 16x² - 2x + 1."
            },
            {
              "q": "6. What is the third term of the square root polynomial?",
              "options": [
                "A. 1",
                "B. -1",
                "C. 2",
                "D. x"
              ],
              "ans": 0,
              "explanation": "Dividing the leading term of the new remainder (16x²) by the leading term of the divisor (16x²) gives +1."
            },
            {
              "q": "7. What is the final expression for the square root of 64x⁴ - 16x³ + 17x² - 2x + 1?",
              "options": [
                "A. |8x² + x + 1|",
                "B. |8x² - x - 1|",
                "C. |4x² - x + 1|",
                "D. |8x² - x + 1|"
              ],
              "ans": 3,
              "explanation": "The terms of the square root are 8x², -x, and +1. Hence, the square root is |8x² - x + 1|."
            },
            {
              "q": "8. What is the final remainder obtained at the end of the division process for a perfect square polynomial?",
              "options": [
                "A. 1",
                "B. -1",
                "C. x",
                "D. 0"
              ],
              "ans": 3,
              "explanation": "Because the polynomial is a perfect square, the final remainder after complete division is 0."
            },
            {
              "q": "9. Which algebraic identity is closely related to finding the square root of a 4th-degree polynomial?",
              "options": [
                "A. a² - b² = (a - b)(a + b)",
                "B. (a + b)³ = a³ + 3a²b + 3ab² + b³",
                "C. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca",
                "D. (a + b)² = a² + 2ab + b²"
              ],
              "ans": 2,
              "explanation": "Finding the square root of a 5-term 4th-degree polynomial corresponds to expanding a trinomial square (a + b + c)²."
            },
            {
              "q": "10. What is the degree of the resulting polynomial after finding the square root of a 4th-degree polynomial?",
              "options": [
                "A. 2",
                "B. 1",
                "C. 3",
                "D. 4"
              ],
              "ans": 0,
              "explanation": "Taking the square root of a polynomial halves its degree: Degree 4 / 2 = Degree 2."
            }
          ],
          "explanation": "Polynomial square root division method yields |8x² - x + 1|.",
          "blackboard": {
            "title": "Square Root of 64x⁴ - 16x³ + 17x² - 2x + 1",
            "engTitle": "Square Root of 64x⁴ - 16x³ + 17x² - 2x + 1",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① First Term: √(64x⁴) = 8x²",
                "badgeEn": "① First Term: √(64x⁴) = 8x²",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• √(64x⁴) = <b>8x²</b> &nbsp;(8x² × 8x² = 64x⁴)</div>\n            <div class=\"bb-line\">• 64x⁴ - 64x⁴ = 0 ➔ Bring down next two terms: <b>-16x³ + 17x²</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• √(64x⁴) = <b>8x²</b> &nbsp;(8x² × 8x² = 64x⁴)</div>\n            <div class=\"bb-line\">• 64x⁴ - 64x⁴ = 0 ➔ Bring down next two terms: <b>-16x³ + 17x²</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதல் உறுப்பு 64 x அடுக்கு 4-ன் வர்க்கமூலம் 8x ஸ்கொயர். 8x ஸ்கொயர் பெருக்கல் 8x ஸ்கொயர் சமம் 64 x அடுக்கு 4. கழித்தால் பூஜ்ஜியம். இப்போது அடுத்த இரு உறுப்புகளான கழித்தல் 16x கியூப் கூட்டல் 17x ஸ்கொயரைக் கீழே இறக்குவோம்.",
                "audioScriptEn": "Step 1: Look at the first term, 64 x to the power 4. Its square root is 8x squared. Multiply 8x squared by 8x squared to get 64 x to the power 4. Subtracting gives 0. Now bring down the next two terms: minus 16x cubed plus 17x squared."
              },
              {
                "stepNum": 2,
                "badge": "② Double Quotient & Find Second Term (-x)",
                "badgeEn": "② Double Quotient & Find Second Term (-x)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">• Double quotient: 2 × (8x²) = <b>16x²</b></div>\n            <div class=\"bb-line\">• Divide: (-16x³) ÷ (16x²) = <b>-x</b></div>\n            <div class=\"bb-line\">• Multiply: (16x² - x) × (-x) = -16x³ + x²</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Subtract from (-16x³ + 17x²) ➔ Remainder = <b>16x²</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">• Double quotient: 2 × (8x²) = <b>16x²</b></div>\n            <div class=\"bb-line\">• Divide: (-16x³) ÷ (16x²) = <b>-x</b></div>\n            <div class=\"bb-line\">• Multiply: (16x² - x) × (-x) = -16x³ + x²</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Subtract from (-16x³ + 17x²) ➔ Remainder = <b>16x²</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: ஈவான 8x ஸ்கொயரை 2-ஆல் பெருக்கினால் 16x ஸ்கொயர் கிடைக்கும். இப்போது கழித்தல் 16x கியூபை 16x ஸ்கொயரால் வகுத்தால் கழித்தல் x கிடைக்கும். 16x ஸ்கொயர் கழித்தல் x-ஐ கழித்தல் x-ஆல் பெருக்கினால் கழித்தல் 16x கியூப் கூட்டல் x ஸ்கொயர் வரும். கழித்தால் மீதி 16x ஸ்கொயர்.",
                "audioScriptEn": "Step 2: Double the quotient 8x squared to get 16x squared. Divide minus 16x cubed by 16x squared, which gives the second term minus x. Now multiply 16x squared minus x by minus x to get minus 16x cubed plus x squared. Subtracting leaves 16x squared."
              },
              {
                "stepNum": 3,
                "badge": "③ Find Third Term (+1) & Final Answer",
                "badgeEn": "③ Find Third Term (+1) & Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• Bring down remaining terms: <b>16x² - 2x + 1</b></div>\n            <div class=\"bb-line\">• Double quotient: 2(8x² - x) = <b>16x² - 2x</b>; &nbsp; 16x² ÷ 16x² = <b>+1</b></div>\n            <div class=\"bb-line\">• (16x² - 2x + 1) × 1 = 16x² - 2x + 1 ➔ Remainder = <b>0</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: √(Polynomial) = |8x² - x + 1|</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• Bring down remaining terms: <b>16x² - 2x + 1</b></div>\n            <div class=\"bb-line\">• Double quotient: 2(8x² - x) = <b>16x² - 2x</b>; &nbsp; 16x² ÷ 16x² = <b>+1</b></div>\n            <div class=\"bb-line\">• (16x² - 2x + 1) × 1 = 16x² - 2x + 1 ➔ Remainder = <b>0</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: √(Polynomial) = |8x² - x + 1|</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: மீதமுள்ள கழித்தல் 2x கூட்டல் 1-ஐக் கீழே இறக்கவும். ஈவு 8x ஸ்கொயர் கழித்தல் x-ஐ இரட்டித்தால் 16x ஸ்கொயர் கழித்தல் 2x. 16x ஸ்கொயரை 16x ஸ்கொயரால் வகுத்தால் கூட்டல் 1. அனைத்தையும் 1-ஆல் பெருக்கினால் சரியாகப் பொருந்தி மீதி பூஜ்ஜியம் வரும். இறுதியில் மட்டுக் குறியீடு போட மறக்காதீர்கள்: விடை மாடுலஸ் 8x ஸ்கொயர் கழித்தல் x கூட்டல் 1. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Bring down minus 2x plus 1 to make 16x squared minus 2x plus 1. Double the quotient 8x squared minus x to get 16x squared minus 2x. Divide 16x squared by 16x squared, giving plus 1. Multiplying by 1 matches completely and gives remainder 0. Remember to always put modulus bars for square root: the answer is modulus of 8x squared minus x plus 1. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    },
    {
      "id": "sec_math_em_3_3",
      "title": "Section 3: Matrices (Operations & Transpose Properties)",
      "author": "Chapter 3: Algebra - Exercises 3.17 & 3.18",
      "questions": [
        {
          "id": "m_em_3_3_1",
          "type": "1m",
          "mark": "1 Mark",
          "q": "If matrix A is of order 2 × 3 and matrix B is of order 3 × 4, what is the order of the product matrix AB?",
          "options": [
            "a) 2 × 3",
            "b) 3 × 2",
            "c) 2 × 4",
            "d) 4 × 2"
          ],
          "ans": "Answer: <b>c) 2 × 4</b><br>Explanation: Number of columns of A (3) matches number of rows of B (3). The resulting product matrix takes rows of A and columns of B, which is <b>2 × 4</b>.",
          "explanation": "Order of product matrix AB is (rows of A) × (cols of B) = 2 × 4."
        },
        {
          "id": "m_em_3_3_2",
          "type": "2m",
          "mark": "2 Marks",
          "q": "If A = [[1, 2], [3, 4]] and B = [[4, 3], [2, 1]], find A + B and A - B.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            <b>1. Value of A + B:</b><br>\n            A + B = [[1+4, 2+3], [3+2, 4+1]] = <b>[[5, 5], [5, 5]]</b><br><br>\n            <b>2. Value of A - B:</b><br>\n            A - B = [[1-4, 2-3], [3-2, 4-1]] = <b>[[-3, -1], [1, 3]]</b>\n          </div>",
          "explanation": "Element-wise addition and subtraction of corresponding 2×2 entries.",
          "blackboard": {
            "title": "Find A + B and A - B",
            "engTitle": "Find A + B and A - B",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Find A + B (Add Corresponding Elements)",
                "badgeEn": "① Find A + B (Add Corresponding Elements)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">A = [[1, 2], [3, 4]], &nbsp; B = [[4, 3], [2, 1]]</div>\n            <div class=\"bb-line\">A + B = [[1+4, 2+3], [3+2, 4+1]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">A + B = [[5, 5], [5, 5]]</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">A = [[1, 2], [3, 4]], &nbsp; B = [[4, 3], [2, 1]]</div>\n            <div class=\"bb-line\">A + B = [[1+4, 2+3], [3+2, 4+1]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">A + B = [[5, 5], [5, 5]]</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: A கூட்டல் B காண, அதே இடத்தில் உள்ள ஒத்த உறுப்புகளைக் கூட்ட வேண்டும். 1 கூட்டல் 4 சமம் 5, 2 கூட்டல் 3 சமம் 5, 3 கூட்டல் 2 சமம் 5, 4 கூட்டல் 1 சமம் 5. எனவே A கூட்டல் B சமம் 5, 5 மற்றும் 5, 5.",
                "audioScriptEn": "Step 1: To find A plus B, simply add the numbers in matching positions. 1 plus 4 is 5, 2 plus 3 is 5, 3 plus 2 is 5, and 4 plus 1 is 5. So A plus B equals row 5, 5 and row 5, 5."
              },
              {
                "stepNum": 2,
                "badge": "② Find A - B (Subtract Corresponding Elements)",
                "badgeEn": "② Find A - B (Subtract Corresponding Elements)",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">A - B = [[1-4, 2-3], [3-2, 4-1]]</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: A - B = [[-3, -1], [1, 3]]</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">A - B = [[1-4, 2-3], [3-2, 4-1]]</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: A - B = [[-3, -1], [1, 3]]</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: A கழித்தல் B காண, அதே இட உறுப்புகளைக் கழிக்கவும். 1 கழித்தல் 4 சமம் கழித்தல் 3, 2 கழித்தல் 3 சமம் கழித்தல் 1, 3 கழித்தல் 2 சமம் 1, 4 கழித்தல் 1 சமம் 3.",
                "audioScriptEn": "Step 2: To find A minus B, subtract matching elements. 1 minus 4 is minus 3, 2 minus 3 is minus 1, 3 minus 2 is 1, and 4 minus 1 is 3."
              }
            ]
          }
        },
        {
          "id": "m_em_3_3_3",
          "type": "5m",
          "mark": "5 Marks",
          "examYear": "2023",
          "examTag": "2023*",
          "isImportant": true,
          "q": "If A = [[1, 2], [3, 1]] and B = [[1, -2], [-3, 1]], verify that (AB)^T = B^T A^T.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Solution:</b><br>\n            Given matrices: A = [[1, 2], [3, 1]] and B = [[1, -2], [-3, 1]]<br><br>\n            <b>Left Hand Side (LHS): (AB)^T</b><br>\n            AB = [[1(1) + 2(-3), 1(-2) + 2(1)], [3(1) + 1(-3), 3(-2) + 1(1)]]<br>\n            AB = [[1 - 6, -2 + 2], [3 - 3, -6 + 1]] = [[-5, 0], [0, -5]]<br>\n            <b>(AB)^T = [[-5, 0], [0, -5]]</b> ---- (1)<br><br>\n            <b>Right Hand Side (RHS): B^T A^T</b><br>\n            B^T = [[1, -3], [-2, 1]]<br>\n            A^T = [[1, 3], [2, 1]]<br>\n            B^T A^T = [[1(1) + (-3)(2), 1(3) + (-3)(1)], [-2(1) + 1(2), -2(3) + 1(1)]]<br>\n            B^T A^T = [[1 - 6, 3 - 3], [-2 + 2, -6 + 1]] = [[-5, 0], [0, -5]] ---- (2)<br><br>\n            From (1) and (2), LHS = RHS.<br>\n            <b>Hence, (AB)^T = B^T A^T is verified.</b>\n          </div>",
          "noVoice": true,
          "checkpoints": [
            {
              "q": "1. What is the product matrix AB for A = [[1, 2], [3, 1]] and B = [[1, -2], [-3, 1]]?",
              "options": [
                "A. [[-5, 0], [0, -5]]",
                "B. [[7, 0], [0, 7]]",
                "C. [[-5, 4], [0, -5]]",
                "D. [[1, -4], [-9, 1]]"
              ],
              "ans": 0,
              "explanation": "Row-by-column multiplication: (1)(1)+2(-3) = -5, (1)(-2)+2(1) = 0, (3)(1)+1(-3) = 0, (3)(-2)+1(1) = -5. Thus AB = [[-5, 0], [0, -5]]."
            },
            {
              "q": "2. What is the transpose of matrix A, denoted as A^T?",
              "options": [
                "A. [[1, 2], [3, 1]]",
                "B. [[1, 3], [2, 1]]",
                "C. [[-1, -2], [-3, -1]]",
                "D. [[1, -3], [-2, 1]]"
              ],
              "ans": 1,
              "explanation": "Interchanging rows and columns of A: Row 1 [1, 2] becomes Column 1, and Row 2 [3, 1] becomes Column 2. Hence A^T = [[1, 3], [2, 1]]."
            },
            {
              "q": "3. What is the transpose of matrix B, denoted as B^T?",
              "options": [
                "A. [[1, -2], [-3, 1]]",
                "B. [[-1, 2], [3, -1]]",
                "C. [[1, -3], [-2, 1]]",
                "D. [[2, 1], [1, 3]]"
              ],
              "ans": 2,
              "explanation": "Interchanging rows and columns of B gives B^T = [[1, -3], [-2, 1]]."
            },
            {
              "q": "4. What is the transpose of the product matrix AB, i.e., (AB)^T?",
              "options": [
                "A. [[5, 0], [0, 5]]",
                "B. [[-5, 0], [0, -5]]",
                "C. [[0, -5], [-5, 0]]",
                "D. [[-5, 5], [5, -5]]"
              ],
              "ans": 1,
              "explanation": "Since AB is a scalar diagonal matrix [[-5, 0], [0, -5]], swapping off-diagonal zeros leaves it identical: (AB)^T = [[-5, 0], [0, -5]]."
            },
            {
              "q": "5. What is the product B^T A^T?",
              "options": [
                "A. [[-1, -6], [-6, -1]]",
                "B. [[7, -3], [-3, 7]]",
                "C. [[-5, 0], [0, -5]]",
                "D. [[0, -5], [-5, 0]]"
              ],
              "ans": 2,
              "explanation": "Multiplying B^T and A^T gives [[-5, 0], [0, -5]], which exactly equals (AB)^T."
            },
            {
              "q": "6. Which matrix property is verified by showing (AB)^T = B^T A^T?",
              "options": [
                "A. Commutative property of matrix multiplication",
                "B. Associative property of matrix addition",
                "C. Distributive property of matrices",
                "D. Reversal law of matrix transpose"
              ],
              "ans": 3,
              "explanation": "The reversal law of transpose states that the transpose of a product equals the product of their transposes in reverse order: (AB)^T = B^T A^T."
            },
            {
              "q": "7. What type of matrices are A and B in terms of their dimensions?",
              "options": [
                "A. 2×2 square matrices",
                "B. 2×3 matrices",
                "C. 3×3 matrices",
                "D. 1×2 row vectors"
              ],
              "ans": 0,
              "explanation": "Both matrices have 2 rows and 2 columns, making them 2×2 square matrices."
            },
            {
              "q": "8. What is the determinant of matrix A = [[1, 2], [3, 1]]?",
              "options": [
                "A. 1",
                "B. 5",
                "C. -5",
                "D. -1"
              ],
              "ans": 2,
              "explanation": "det(A) = (1)(1) - (2)(3) = 1 - 6 = -5."
            },
            {
              "q": "9. What is the trace (sum of leading diagonal elements) of matrix B = [[1, -2], [-3, 1]]?",
              "options": [
                "A. -2",
                "B. 0",
                "C. 1",
                "D. 2"
              ],
              "ans": 3,
              "explanation": "The diagonal elements of B are 1 and 1. Their sum is 1 + 1 = 2."
            },
            {
              "q": "10. What is the result of adding matrices A and B (A + B)?",
              "options": [
                "A. [[2, 0], [0, 2]]",
                "B. [[2, -4], [0, 2]]",
                "C. [[0, 4], [6, 0]]",
                "D. [[1, 0], [0, 1]]"
              ],
              "ans": 0,
              "explanation": "Adding corresponding entries: [1+1, 2+(-2)] = [2, 0] and [3+(-3), 1+1] = [0, 2]. Hence A + B = [[2, 0], [0, 2]] = 2I."
            }
          ],
          "explanation": "Reversal law of matrix transpose (AB)^T = B^T A^T holds true.",
          "blackboard": {
            "title": "Verify (AB)^T = B^T A^T",
            "engTitle": "Verify (AB)^T = B^T A^T",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Multiply A × B (Row × Column)",
                "badgeEn": "① Multiply A × B (Row × Column)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">A = [[1, 2], [3, 1]], &nbsp; B = [[1, -2], [-3, 1]]</div>\n            <div class=\"bb-line\">AB = [[1(1)+2(-3), 1(-2)+2(1)], &nbsp;[3(1)+1(-3), 3(-2)+1(1)]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">AB = [[1-6, -2+2], [3-3, -6+1]] = <b>[[-5, 0], [0, -5]]</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">A = [[1, 2], [3, 1]], &nbsp; B = [[1, -2], [-3, 1]]</div>\n            <div class=\"bb-line\">AB = [[1(1)+2(-3), 1(-2)+2(1)], &nbsp;[3(1)+1(-3), 3(-2)+1(1)]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">AB = [[1-6, -2+2], [3-3, -6+1]] = <b>[[-5, 0], [0, -5]]</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் இடதுபக்கத்திற்காக A பெருக்கல் B காண்போம். முதல் நிரையை முதல் நிரலால் பெருக்கினால் 1 கழித்தல் 6 சமம் கழித்தல் 5. முதல் நிரை இரண்டாம் நிரல் கழித்தல் 2 கூட்டல் 2 சமம் பூஜ்ஜியம். இரண்டாம் நிரையில் 3 கழித்தல் 3 சமம் பூஜ்ஜியம், கழித்தல் 6 கூட்டல் 1 சமம் கழித்தல் 5. எனவே AB என்பது கழித்தல் 5, 0 மற்றும் 0, கழித்தல் 5.",
                "audioScriptEn": "Step 1: First calculate A B for the left hand side by multiplying rows by columns. First row times first column gives 1 minus 6 equals minus 5. First row times second column gives minus 2 plus 2 equals 0. Second row gives 3 minus 3 equals 0, and minus 6 plus 1 equals minus 5. So A B is minus 5, 0 and 0, minus 5."
              },
              {
                "stepNum": 2,
                "badge": "② Find Left Hand Side (AB)^T",
                "badgeEn": "② Find Left Hand Side (AB)^T",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Swap rows and columns to find Transpose:</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800;\">LHS = (AB)^T = <b>[[-5, 0], [0, -5]]</b> &nbsp;---- (1)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Swap rows and columns to find Transpose:</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800;\">LHS = (AB)^T = <b>[[-5, 0], [0, -5]]</b> &nbsp;---- (1)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: AB-ன் இடமாற்று அணி (AB)^T காண நிரைகளை நிரல்களாக மாற்ற வேண்டும். மாற்றிய பிறகும் கழித்தல் 5, 0 மற்றும் 0, கழித்தல் 5 கிடைக்கிறது. இது சமன்பாடு 1.",
                "audioScriptEn": "Step 2: Find the transpose of A B by turning rows into columns. We get minus 5, 0 and 0, minus 5. Call this equation 1."
              },
              {
                "stepNum": 3,
                "badge": "③ Find B^T, A^T and Multiply B^T A^T",
                "badgeEn": "③ Find B^T, A^T and Multiply B^T A^T",
                "chalkHtml": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">B^T = [[1, -3], [-2, 1]], &nbsp; A^T = [[1, 3], [2, 1]]</div>\n            <div class=\"bb-line\">B^T A^T = [[1(1)+(-3)(2), 1(3)+(-3)(1)], &nbsp;[-2(1)+1(2), -2(3)+1(1)]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">RHS = B^T A^T = <b>[[-5, 0], [0, -5]]</b> &nbsp;---- (2)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">B^T = [[1, -3], [-2, 1]], &nbsp; A^T = [[1, 3], [2, 1]]</div>\n            <div class=\"bb-line\">B^T A^T = [[1(1)+(-3)(2), 1(3)+(-3)(1)], &nbsp;[-2(1)+1(2), -2(3)+1(1)]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">RHS = B^T A^T = <b>[[-5, 0], [0, -5]]</b> &nbsp;---- (2)</div>\n          </div>",
                "audioScriptTa": "படி மூன்று: வலதுபக்கத்திற்காக B^T மற்றும் A^T எழுதுவோம். B^T என்பது 1, கழித்தல் 3 மற்றும் கழித்தல் 2, 1. A^T என்பது 1, 3 மற்றும் 2, 1. கவனியுங்கள்: வரிசை B^T முதலில் வர வேண்டும்! இரண்டையும் பெருக்கினால் கழித்தல் 5, 0 மற்றும் 0, கழித்தல் 5 கிடைக்கும். இது சமன்பாடு 2.",
                "audioScriptEn": "Step 3: For the right hand side, write B transpose as 1, minus 3 and minus 2, 1, and A transpose as 1, 3 and 2, 1. Be careful of the order: B transpose comes first! Multiplying B transpose by A transpose gives minus 5, 0 and 0, minus 5. Call this equation 2."
              },
              {
                "stepNum": 4,
                "badge": "④ Compare LHS = RHS (Verified)",
                "badgeEn": "④ Compare LHS = RHS (Verified)",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">From (1) and (2): Left Hand Side = Right Hand Side</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Verified: (AB)^T = B^T A^T = [[-5, 0], [0, -5]]</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">From (1) and (2): Left Hand Side = Right Hand Side</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Verified: (AB)^T = B^T A^T = [[-5, 0], [0, -5]]</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி நான்கு: சமன்பாடு 1 மற்றும் 2 இரண்டும் சமமாக இருப்பதால், இடதுபக்கம் சமம் வலதுபக்கம், அதாவது (AB)^T சமம் B^T A^T என்பது சரிபார்க்கப்பட்டது. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 4: Comparing equations 1 and 2, both matrices are identical. So Left Hand Side equals Right Hand Side, and the identity is verified. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    },
    {
      "id": "sec_math_em_3_4",
      "title": "Section 4: Graph - Public Exam 8-Mark Special Questions (Exercise 3.16)",
      "author": "Chapter 3: Algebra - Quadratic Graphs (Q.44)",
      "questions": [
        {
          "id": "m_em_3_4_1",
          "type": "8m",
          "mark": "8 Marks",
          "is8Mark": true,
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "examYear": "2024",
          "examTag": "Public Exam (Q.44)",
          "isImportant": true,
          "q": "Draw the graph of y = x² - 9 and state the nature of solutions.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Step 1: Given Quadratic Function:</b><br>\n            y = x² - 9<br><br>\n            <b>Step 2: Table of Values:</b><br>\n            <table style=\"width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;\">\n              <tr style=\"background:#f1f5f9; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-3</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-2</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">2</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">3</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x²</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">16</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">16</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">-9</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n              </tr>\n              <tr style=\"background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1; color:#0369a1;\">y</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">7</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-5</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-8</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-8</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-5</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">7</td>\n              </tr>\n            </table><br>\n            <b>Step 3: Points to be Plotted:</b><br>\n            (-4, 7), (-3, 0), (-2, -5), (-1, -8), (0, -9), (1, -8), (2, -5), (3, 0), (4, 7).<br><br>\n            <b>Step 4: Scale:</b><br>\n            • X-axis: 1 cm = 1 unit<br>\n            • Y-axis: 1 cm = 2 units<br><br>\n                        <div class=\"ai-svg-diagram-wrapper\" style=\"margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;\">\n              <div style=\"font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;\">\n                <span>📊 Graphical Parabola: y = x² - 9</span>\n              </div>\n              <svg width=\"360\" height=\"300\" viewBox=\"0 0 360 300\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_8m_1_em\" width=\"28\" height=\"24\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 28 0 L 0 0 0 24\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                  <marker id=\"arrow_u3_1_em\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n                    <path d=\"M 0 1.5 L 8 5 L 0 8.5 z\" fill=\"#334155\" />\n                  </marker>\n                </defs>\n                <rect width=\"360\" height=\"300\" fill=\"url(#grid_u3_8m_1_em)\" />\n                <line x1=\"20\" y1=\"150\" x2=\"340\" y2=\"150\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_1_em)\" />\n                <line x1=\"340\" y1=\"150\" x2=\"20\" y2=\"150\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_1_em)\" />\n                <line x1=\"180\" y1=\"285\" x2=\"180\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_1_em)\" />\n                <line x1=\"180\" y1=\"15\" x2=\"180\" y2=\"285\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_1_em)\" />\n                <text x=\"345\" y=\"145\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X</text>\n                <text x=\"12\" y=\"145\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X'</text>\n                <text x=\"186\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y</text>\n                <text x=\"186\" y=\"295\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y'</text>\n                <text x=\"166\" y=\"165\" font-size=\"11\" font-weight=\"bold\" fill=\"#64748b\">O(0,0)</text>\n                <text x=\"68\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-4</text>\n                <text x=\"96\" y=\"168\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">-3</text>\n                <text x=\"124\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-2</text>\n                <text x=\"152\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-1</text>\n                <text x=\"208\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">1</text>\n                <text x=\"236\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">2</text>\n                <text x=\"264\" y=\"168\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">3</text>\n                <text x=\"292\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">4</text>\n                <text x=\"172\" y=\"69\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">6</text>\n                <text x=\"172\" y=\"105\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">4</text>\n                <text x=\"172\" y=\"195\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">-4</text>\n                <text x=\"172\" y=\"243\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">-8</text>\n                <path d=\"M 58,26 Q 110,180 180,258 Q 250,180 302,26\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                <circle cx=\"68\" cy=\"66\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"124\" cy=\"210\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"152\" cy=\"246\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"180\" cy=\"258\" r=\"4.5\" fill=\"#7c3aed\" />\n                <text x=\"180\" y=\"274\" font-size=\"9.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#7c3aed\">Vertex (0, -9)</text>\n                <circle cx=\"208\" cy=\"246\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"236\" cy=\"210\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"292\" cy=\"66\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"96\" cy=\"150\" r=\"6\" fill=\"#dc2626\" />\n                <circle cx=\"96\" cy=\"150\" r=\"9\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\" />\n                <rect x=\"36\" y=\"118\" width=\"80\" height=\"20\" rx=\"4\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1\" />\n                <text x=\"76\" y=\"132\" font-size=\"10\" font-weight=\"bold\" fill=\"#b91c1c\" text-anchor=\"middle\">Root: (-3, 0)</text>\n                <circle cx=\"264\" cy=\"150\" r=\"6\" fill=\"#16a34a\" />\n                <circle cx=\"264\" cy=\"150\" r=\"9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\" />\n                <rect x=\"244\" y=\"118\" width=\"76\" height=\"20\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1\" />\n                <text x=\"282\" y=\"132\" font-size=\"10\" font-weight=\"bold\" fill=\"#15803d\" text-anchor=\"middle\">Root: (3, 0)</text>\n                <rect x=\"235\" y=\"28\" width=\"112\" height=\"38\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1\" />\n                <text x=\"242\" y=\"42\" font-size=\"9\" font-weight=\"bold\" fill=\"#334155\">Scale:</text>\n                <text x=\"242\" y=\"52\" font-size=\"8.5\" fill=\"#475569\">X-axis: 1 cm = 1 unit</text>\n                <text x=\"242\" y=\"62\" font-size=\"8.5\" fill=\"#475569\">Y-axis: 1 cm = 2 units</text>\n                <rect x=\"30\" y=\"28\" width=\"96\" height=\"24\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1\" />\n                <text x=\"78\" y=\"44\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\" text-anchor=\"middle\">y = x² - 9</text>\n              </svg>\n              <div style=\"font-size:11.5px; color:#166534; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;\">\n                ✔ Parabola cuts X-axis at two distinct points (-3, 0) and (3, 0) ⇒ Real and Unequal Roots. Solution: {-3, 3}\n              </div>\n            </div>\n            <b>Step 5: Nature of Solutions:</b><br>\n            Plot these points and draw a smooth parabola.<br>\n            The curve intersects the X-axis at two distinct points: <b>(-3, 0)</b> and <b>(3, 0)</b>.<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Conclusion: Since the parabola intersects the X-axis at two distinct points, the equation has <u>Real and Unequal Roots</u>.<br>\n              Solution Set = {-3, 3}.\n            </div>\n          </div>",
          "explanation": "Parabola intersects X-axis at two points (-3, 0) and (3, 0), hence real and unequal roots with solution {-3, 3}.",
          "blackboard": {
            "title": "Graph: y = x² - 9 & Nature of Solutions",
            "engTitle": "Graph: y = x² - 9 & Nature of Solutions",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Table of Values (-4 ≤ x ≤ 4)",
                "badgeEn": "① Table of Values (-4 ≤ x ≤ 4)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 9</b></div>\n            <div class=\"bb-line\">x: &nbsp;-4, &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;4</div>\n            <div class=\"bb-line\">x²: 16, &nbsp;9, &nbsp;&nbsp;4, &nbsp;&nbsp;1, &nbsp;&nbsp;0, &nbsp;1, &nbsp;4, &nbsp;9, &nbsp;16</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;7, &nbsp;&nbsp;0, &nbsp;-5, &nbsp;-8, -9, -8, -5, &nbsp;0, &nbsp;7</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 9</b></div>\n            <div class=\"bb-line\">x: &nbsp;-4, &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;4</div>\n            <div class=\"bb-line\">x²: 16, &nbsp;9, &nbsp;&nbsp;4, &nbsp;&nbsp;1, &nbsp;&nbsp;0, &nbsp;1, &nbsp;4, &nbsp;9, &nbsp;16</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;7, &nbsp;&nbsp;0, &nbsp;-5, &nbsp;-8, -9, -8, -5, &nbsp;0, &nbsp;7</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் y சமம் x ஸ்கொயர் கழித்தல் 9-க்கு மதிப்பு அட்டவணை அமைப்போம். x மதிப்புகளை கழித்தல் 4 முதல் கூட்டல் 4 வரை எடுப்போம். ஒவ்வொரு x-ஐயும் வர்க்கம் செய்து 9-ஐக் கழித்தால், y மதிப்புகள் 7, 0, கழித்தல் 5, கழித்தல் 8, கழித்தல் 9, கழித்தல் 8, கழித்தல் 5, 0, 7 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: First prepare the table of values for y equals x squared minus 9 from x equals minus 4 to plus 4. Square each x and subtract 9. Notice the symmetry: y equals 7, 0, minus 5, minus 8, minus 9 at the centre, and back to minus 8, minus 5, 0, 7."
              },
              {
                "stepNum": 2,
                "badge": "② Plot Parabola Graph & Points",
                "badgeEn": "② Plot Parabola Graph & Points",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Scale: X-axis 1 cm = 1 unit, &nbsp; Y-axis 1 cm = 2 units</div>\n            <div class=\"bb-line\">Points: (-4, 7), (-3, 0), (-2, -5), (-1, -8), (0, -9), (1, -8), (2, -5), (3, 0), (4, 7)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Scale: X-axis 1 cm = 1 unit, &nbsp; Y-axis 1 cm = 2 units</div>\n            <div class=\"bb-line\">Points: (-4, 7), (-3, 0), (-2, -5), (-1, -8), (0, -9), (1, -8), (2, -5), (3, 0), (4, 7)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: வரைபடத் தாளில் X-அச்சில் 1 சென்டிமீட்டர் சமம் 1 அலகு, Y-அச்சில் 1 சென்டிமீட்டர் சமம் 2 அலகுகள் என அளவுத்திட்டம் எடுத்து, இந்த ஒன்பது புள்ளிகளையும் குறித்து மென்மையான பரவளைய வளைவரை வரைவோம்.",
                "audioScriptEn": "Step 2: Choose scale 1 cm equals 1 unit on X-axis and 1 cm equals 2 units on Y-axis. Plot all 9 points and join them smoothly with a freehand U-shaped parabola."
              },
              {
                "stepNum": 3,
                "badge": "③ Nature of Solutions & Roots {-3, 3}",
                "badgeEn": "③ Nature of Solutions & Roots {-3, 3}",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The parabola cuts X-axis at TWO distinct points: <b>(-3, 0)</b> and <b>(3, 0)</b>.</div>\n            <div class=\"bb-line\">Therefore, roots are <b>Real and Unequal</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution Set: {-3, 3}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The parabola cuts X-axis at TWO distinct points: <b>(-3, 0)</b> and <b>(3, 0)</b>.</div>\n            <div class=\"bb-line\">Therefore, roots are <b>Real and Unequal</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution Set: {-3, 3}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: பரவளையம் X-அச்சை கழித்தல் 3, பூஜ்ஜியம் மற்றும் 3, பூஜ்ஜியம் ஆகிய இரு வேறுபட்ட புள்ளிகளில் வெட்டுவதால், மூலங்கள் மெய் மற்றும் சமமற்றவை ஆகும். தீர்வுக் கணம் கழித்தல் 3 மற்றும் 3. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Observe where the parabola crosses the X-axis. It cuts at two distinct points, minus 3 comma 0 and 3 comma 0. Therefore, the roots are real and unequal, and the solution set is minus 3 and 3. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_3_4_2",
          "type": "8m",
          "mark": "8 Marks",
          "is8Mark": true,
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "examYear": "2023",
          "examTag": "Public Exam (Q.44)",
          "isImportant": true,
          "q": "Draw the graph of y = x² - 4x + 4 and state the nature of solutions.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Step 1: Function:</b><br>\n            y = x² - 4x + 4<br><br>\n            <b>Step 2: Table of Values:</b><br>\n            <table style=\"width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;\">\n              <tr style=\"background:#f1f5f9; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">2</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">3</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">5</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x²</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">16</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">25</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">-4x</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-8</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-12</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-16</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-20</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">+4</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n              </tr>\n              <tr style=\"background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1; color:#0369a1;\">y</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n              </tr>\n            </table><br>\n            <b>Step 3: Points to Plot:</b><br>\n            (-1, 9), (0, 4), (1, 1), (2, 0), (3, 1), (4, 4), (5, 9).<br><br>\n            <b>Step 4: Scale:</b><br>\n            • X-axis: 1 cm = 1 unit<br>\n            • Y-axis: 1 cm = 1 unit<br><br>\n                        <div class=\"ai-svg-diagram-wrapper\" style=\"margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;\">\n              <div style=\"font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;\">\n                <span>📊 Graphical Parabola: y = x² - 4x + 4</span>\n              </div>\n              <svg width=\"360\" height=\"300\" viewBox=\"0 0 360 300\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_8m_2_em\" width=\"36\" height=\"20\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 36 0 L 0 0 0 20\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                  <marker id=\"arrow_u3_2_em\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n                    <path d=\"M 0 1.5 L 8 5 L 0 8.5 z\" fill=\"#334155\" />\n                  </marker>\n                </defs>\n                <rect width=\"360\" height=\"300\" fill=\"url(#grid_u3_8m_2_em)\" />\n                <line x1=\"20\" y1=\"230\" x2=\"340\" y2=\"230\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_2_em)\" />\n                <line x1=\"340\" y1=\"230\" x2=\"20\" y2=\"230\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_2_em)\" />\n                <line x1=\"90\" y1=\"285\" x2=\"90\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_2_em)\" />\n                <line x1=\"90\" y1=\"15\" x2=\"90\" y2=\"285\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_2_em)\" />\n                <text x=\"345\" y=\"225\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X</text>\n                <text x=\"12\" y=\"225\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X'</text>\n                <text x=\"96\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y</text>\n                <text x=\"96\" y=\"295\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y'</text>\n                <text x=\"76\" y=\"244\" font-size=\"11\" font-weight=\"bold\" fill=\"#64748b\">O(0,0)</text>\n                <text x=\"54\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-1</text>\n                <text x=\"126\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">1</text>\n                <text x=\"162\" y=\"252\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#15803d\">2</text>\n                <text x=\"198\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">3</text>\n                <text x=\"234\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">4</text>\n                <text x=\"270\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">5</text>\n                <text x=\"82\" y=\"162\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#64748b\">4</text>\n                <text x=\"82\" y=\"72\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#64748b\">9</text>\n                <path d=\"M 44,48 Q 110,230 162,230 Q 214,230 280,48\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                <circle cx=\"54\" cy=\"68\" r=\"3.5\" fill=\"#2563eb\" />\n                <text x=\"44\" y=\"64\" font-size=\"9\" fill=\"#1e3a8a\">(-1, 9)</text>\n                <circle cx=\"90\" cy=\"158\" r=\"3.5\" fill=\"#2563eb\" />\n                <text x=\"100\" y=\"156\" font-size=\"9\" fill=\"#1e3a8a\">(0, 4)</text>\n                <circle cx=\"126\" cy=\"212\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"198\" cy=\"212\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"234\" cy=\"158\" r=\"3.5\" fill=\"#2563eb\" />\n                <text x=\"244\" y=\"156\" font-size=\"9\" fill=\"#1e3a8a\">(4, 4)</text>\n                <circle cx=\"270\" cy=\"68\" r=\"3.5\" fill=\"#2563eb\" />\n                <text x=\"278\" y=\"64\" font-size=\"9\" fill=\"#1e3a8a\">(5, 9)</text>\n                <circle cx=\"162\" cy=\"230\" r=\"6\" fill=\"#16a34a\" />\n                <circle cx=\"162\" cy=\"230\" r=\"10\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"2,2\" />\n                <rect x=\"102\" y=\"180\" width=\"120\" height=\"24\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.2\" />\n                <text x=\"162\" y=\"196\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#15803d\" text-anchor=\"middle\">Root: (2, 0) [Touches X-axis]</text>\n                <rect x=\"235\" y=\"18\" width=\"112\" height=\"38\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1\" />\n                <text x=\"242\" y=\"32\" font-size=\"9\" font-weight=\"bold\" fill=\"#334155\">Scale:</text>\n                <text x=\"242\" y=\"42\" font-size=\"8.5\" fill=\"#475569\">X-axis: 1 cm = 1 unit</text>\n                <text x=\"242\" y=\"52\" font-size=\"8.5\" fill=\"#475569\">Y-axis: 1 cm = 2 units</text>\n                <rect x=\"110\" y=\"24\" width=\"116\" height=\"24\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1\" />\n                <text x=\"168\" y=\"40\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\" text-anchor=\"middle\">y = (x - 2)²</text>\n              </svg>\n              <div style=\"font-size:11.5px; color:#15803d; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;\">\n                ✔ Parabola touches X-axis at only one point (2, 0) ⇒ Real and Equal Roots. Solution Set: {2}\n              </div>\n            </div>\n            <b>Step 5: Nature of Solutions:</b><br>\n            The parabola touches the X-axis at only one point: <b>(2, 0)</b>.<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Conclusion: Since the curve touches the X-axis at only one point, the roots are <u>Real and Equal</u>.<br>\n              Solution = 2.\n            </div>\n          </div>",
          "explanation": "Curve touches X-axis at (2, 0) giving real and equal root x = 2.",
          "blackboard": {
            "title": "Graph: y = x² - 4x + 4 & Nature of Solutions",
            "engTitle": "Graph: y = x² - 4x + 4 & Nature of Solutions",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Table of Values (-1 ≤ x ≤ 5)",
                "badgeEn": "① Table of Values (-1 ≤ x ≤ 5)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 4x + 4</b></div>\n            <div class=\"bb-line\">x: &nbsp;-1, &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;4, &nbsp;5</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;9, &nbsp;4, &nbsp;1, &nbsp;0, &nbsp;1, &nbsp;4, &nbsp;9</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 4x + 4</b></div>\n            <div class=\"bb-line\">x: &nbsp;-1, &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;4, &nbsp;5</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;9, &nbsp;4, &nbsp;1, &nbsp;0, &nbsp;1, &nbsp;4, &nbsp;9</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: y சமம் x ஸ்கொயர் கழித்தல் 4x கூட்டல் 4-க்கு கழித்தல் 1 முதல் 5 வரை மதிப்புகள் கணக்கிடுவோம். x சமம் 2 எனும்போது y பூஜ்ஜியமாகிறது. y மதிப்புகள் 9, 4, 1, 0, 1, 4, 9 என சமச்சீராகக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: Prepare the table for y equals x squared minus 4x plus 4 from x equals minus 1 to 5. Notice at x equals 2, y becomes 0, and the y values are symmetric: 9, 4, 1, 0, 1, 4, 9."
              },
              {
                "stepNum": 2,
                "badge": "② Plot Parabola Graph & Points",
                "badgeEn": "② Plot Parabola Graph & Points",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Scale: 1 cm = 1 unit on both axes</div>\n            <div class=\"bb-line\">Points: (-1, 9), (0, 4), (1, 1), <b>(2, 0)</b>, (3, 1), (4, 4), (5, 9)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Scale: 1 cm = 1 unit on both axes</div>\n            <div class=\"bb-line\">Points: (-1, 9), (0, 4), (1, 1), <b>(2, 0)</b>, (3, 1), (4, 4), (5, 9)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இரண்டு அச்சுகளிலும் 1 சென்டிமீட்டர் சமம் 1 அலகு என எடுத்து, அனைத்துப் புள்ளிகளையும் குறித்து பரவளையம் வரைவோம்.",
                "audioScriptEn": "Step 2: Use scale 1 cm equals 1 unit on both axes, plot the seven points, and draw a smooth parabola."
              },
              {
                "stepNum": 3,
                "badge": "③ Nature of Solutions & Equal Root {2}",
                "badgeEn": "③ Nature of Solutions & Equal Root {2}",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The parabola touches the X-axis at ONLY ONE point: <b>(2, 0)</b>.</div>\n            <div class=\"bb-line\">Therefore, roots are <b>Real and Equal</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution Set: {2}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The parabola touches the X-axis at ONLY ONE point: <b>(2, 0)</b>.</div>\n            <div class=\"bb-line\">Therefore, roots are <b>Real and Equal</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution Set: {2}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: பரவளையம் X-அச்சை வெட்டாமல் 2, பூஜ்ஜியம் என்ற ஒரே ஒரு புள்ளியில் மட்டும் தொட்டுச் செல்கிறது. எனவே மூலங்கள் மெய் மற்றும் சமமானவை; தீர்வு x சமம் 2. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Notice the parabola touches the X-axis at only one single point, 2 comma 0. Therefore, the roots are real and equal, and the solution is x equals 2. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_3_4_3",
          "type": "8m",
          "mark": "8 Marks",
          "is8Mark": true,
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "examYear": "2024",
          "examTag": "Public Exam Model (Q.44)",
          "isImportant": true,
          "q": "Draw the graph of y = x² + 3x - 4 and hence use it to solve x² + 3x - 4 = 0.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Step 1: Table for Parabola y = x² + 3x - 4:</b><br>\n            <table style=\"width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;\">\n              <tr style=\"background:#f1f5f9; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-5</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-3</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-2</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">2</td>\n              </tr>\n              <tr style=\"background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1; color:#0369a1;\">y</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">6</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-6</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-6</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">6</td>\n              </tr>\n            </table><br>\n            <b>Step 2: Subtract equations to find line equation:</b><br>\n            y = x² + 3x - 4<br>\n            0 = x² + 3x - 4<br>\n            ----------------<br>\n            <b>y = 0</b> (the X-axis itself)<br><br>\n                        <div class=\"ai-svg-diagram-wrapper\" style=\"margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;\">\n              <div style=\"font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;\">\n                <span>📊 Graphical Solution: y = x² + 3x - 4</span>\n              </div>\n              <svg width=\"360\" height=\"300\" viewBox=\"0 0 360 300\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_8m_3_em\" width=\"28\" height=\"20\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 28 0 L 0 0 0 20\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                  <marker id=\"arrow_u3_3_em\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n                    <path d=\"M 0 1.5 L 8 5 L 0 8.5 z\" fill=\"#334155\" />\n                  </marker>\n                </defs>\n                <rect width=\"360\" height=\"300\" fill=\"url(#grid_u3_8m_3_em)\" />\n                <line x1=\"20\" y1=\"170\" x2=\"340\" y2=\"170\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_3_em)\" />\n                <line x1=\"340\" y1=\"170\" x2=\"20\" y2=\"170\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_3_em)\" />\n                <line x1=\"210\" y1=\"285\" x2=\"210\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_3_em)\" />\n                <line x1=\"210\" y1=\"15\" x2=\"210\" y2=\"285\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_3_em)\" />\n                <text x=\"345\" y=\"165\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X</text>\n                <text x=\"12\" y=\"165\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X'</text>\n                <text x=\"216\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y</text>\n                <text x=\"216\" y=\"295\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y'</text>\n                <text x=\"216\" y=\"185\" font-size=\"11\" font-weight=\"bold\" fill=\"#64748b\">O(0,0)</text>\n                <text x=\"70\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-5</text>\n                <text x=\"98\" y=\"188\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">-4</text>\n                <text x=\"126\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-3</text>\n                <text x=\"154\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-2</text>\n                <text x=\"182\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-1</text>\n                <text x=\"238\" y=\"188\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#15803d\">1</text>\n                <text x=\"266\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">2</text>\n                <text x=\"204\" y=\"88\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">6</text>\n                <text x=\"204\" y=\"228\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">-4</text>\n                <text x=\"204\" y=\"256\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">-6</text>\n                <path d=\"M 60,50 Q 120,257 168,257 Q 216,257 276,50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                <circle cx=\"70\" cy=\"86\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"126\" cy=\"226\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"154\" cy=\"254\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"168\" cy=\"257.5\" r=\"4.5\" fill=\"#7c3aed\" />\n                <text x=\"168\" y=\"274\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#7c3aed\">Vertex (-1.5, -6.25)</text>\n                <circle cx=\"182\" cy=\"254\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"210\" cy=\"226\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"266\" cy=\"86\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"98\" cy=\"170\" r=\"6\" fill=\"#dc2626\" />\n                <circle cx=\"98\" cy=\"170\" r=\"9\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\" />\n                <rect x=\"42\" y=\"138\" width=\"76\" height=\"20\" rx=\"4\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1\" />\n                <text x=\"80\" y=\"152\" font-size=\"10\" font-weight=\"bold\" fill=\"#b91c1c\" text-anchor=\"middle\">Root: (-4, 0)</text>\n                <circle cx=\"238\" cy=\"170\" r=\"6\" fill=\"#16a34a\" />\n                <circle cx=\"238\" cy=\"170\" r=\"9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\" />\n                <rect x=\"222\" y=\"138\" width=\"72\" height=\"20\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1\" />\n                <text x=\"258\" y=\"152\" font-size=\"10\" font-weight=\"bold\" fill=\"#15803d\" text-anchor=\"middle\">Root: (1, 0)</text>\n                <rect x=\"235\" y=\"22\" width=\"112\" height=\"38\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1\" />\n                <text x=\"242\" y=\"36\" font-size=\"9\" font-weight=\"bold\" fill=\"#334155\">Scale:</text>\n                <text x=\"242\" y=\"46\" font-size=\"8.5\" fill=\"#475569\">X-axis: 1 cm = 1 unit</text>\n                <text x=\"242\" y=\"56\" font-size=\"8.5\" fill=\"#475569\">Y-axis: 1 cm = 2 units</text>\n                <rect x=\"26\" y=\"24\" width=\"116\" height=\"24\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1\" />\n                <text x=\"84\" y=\"40\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#1d4ed8\" text-anchor=\"middle\">y = x² + 3x - 4</text>\n              </svg>\n              <div style=\"font-size:11.5px; color:#166534; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;\">\n                ✔ Parabola intersects X-axis at (-4, 0) and (1, 0) ⇒ Solutions of x² + 3x - 4 = 0 are x = -4, 1\n              </div>\n            </div>\n            <b>Step 3: Points of Intersection:</b><br>\n            The parabola intersects the line y = 0 (X-axis) at <b>(-4, 0)</b> and <b>(1, 0)</b>.<br>\n            The X-coordinates of these points are the roots.<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Solution Set = {-4, 1}.\n            </div>\n          </div>",
          "explanation": "Parabola y = x² + 3x - 4 intersects the line y = 0 at x = -4 and x = 1.",
          "blackboard": {
            "title": "Graph: Solve x² + 3x - 4 = 0 Using y = x² + 3x - 4",
            "engTitle": "Graph: Solve x² + 3x - 4 = 0 Using y = x² + 3x - 4",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Table for Parabola y = x² + 3x - 4",
                "badgeEn": "① Table for Parabola y = x² + 3x - 4",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x: &nbsp;-5, &nbsp;-4, &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;&nbsp;0, &nbsp;1, &nbsp;2</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;6, &nbsp;&nbsp;0, &nbsp;-4, &nbsp;-6, &nbsp;-6, &nbsp;-4, &nbsp;0, &nbsp;6</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x: &nbsp;-5, &nbsp;-4, &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;&nbsp;0, &nbsp;1, &nbsp;2</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;6, &nbsp;&nbsp;0, &nbsp;-4, &nbsp;-6, &nbsp;-6, &nbsp;-4, &nbsp;0, &nbsp;6</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: y சமம் x ஸ்கொயர் கூட்டல் 3x கழித்தல் 4-க்கு x மதிப்புகள் கழித்தல் 5 முதல் 2 வரை அட்டவணை அமைப்போம். y மதிப்புகள் 6, 0, கழித்தல் 4, கழித்தல் 6, கழித்தல் 6, கழித்தல் 4, 0, 6 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: Prepare the table of values for y equals x squared plus 3x minus 4 from x equals minus 5 to 2. The y values are 6, 0, minus 4, minus 6, minus 6, minus 4, 0, and 6."
              },
              {
                "stepNum": 2,
                "badge": "② Subtract Equations to Find Line y = 0",
                "badgeEn": "② Subtract Equations to Find Line y = 0",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">&nbsp;&nbsp;y = x² + 3x - 4</div>\n            <div class=\"bb-line\">(-) 0 = x² + 3x - 4</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">➔ y = 0 &nbsp;(the X-axis itself)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">&nbsp;&nbsp;y = x² + 3x - 4</div>\n            <div class=\"bb-line\">(-) 0 = x² + 3x - 4</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">➔ y = 0 &nbsp;(the X-axis itself)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: கொடுக்கப்பட்ட பரவளையச் சமன்பாட்டிலிருந்து தீர்க்க வேண்டிய 0 சமம் x ஸ்கொயர் கூட்டல் 3x கழித்தல் 4-ஐக் கழித்தால், y சமம் பூஜ்ஜியம் என்ற நேர்க்கோடு, அதாவது X-அச்சே கிடைக்கும்.",
                "audioScriptEn": "Step 2: Subtract the equation to be solved, 0 equals x squared plus 3x minus 4, from y equals x squared plus 3x minus 4. Every x term cancels, giving y equals 0, which is simply the X-axis."
              },
              {
                "stepNum": 3,
                "badge": "③ Plot Graph & Read Intersection Roots {-4, 1}",
                "badgeEn": "③ Plot Graph & Read Intersection Roots {-4, 1}",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The parabola intersects y = 0 (X-axis) at <b>(-4, 0)</b> and <b>(1, 0)</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution Set: {-4, 1}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The parabola intersects y = 0 (X-axis) at <b>(-4, 0)</b> and <b>(1, 0)</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution Set: {-4, 1}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: பரவளையம் வரைந்து பார்க்கும்போது, அது X-அச்சை கழித்தல் 4, பூஜ்ஜியம் மற்றும் 1, பூஜ்ஜியம் ஆகிய புள்ளிகளில் வெட்டுகிறது. அவற்றின் X-ஆயத்தொலைவுகளே தீர்வுகள்: x சமம் கழித்தல் 4 மற்றும் 1. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Plot the parabola and look where it crosses y equals 0, the X-axis. It cuts at minus 4 comma 0 and 1 comma 0. The X-coordinates give the solution set minus 4 and 1. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    },
    {
      "id": "sec_math_em_u3_add_practice",
      "title": "Additional Practice Questions (In-Text)",
      "author": "Unit 3: Algebra - Extra Exam Practice",
      "questions": [
        {
          "id": "m_em_u3_add_q1",
          "type": "2m",
          "mark": "2 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u3_add_practice",
          "q": "Find the roots of the equation: x² - 9 = 0.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Given equation:</b> x² - 9 = 0<br><br>\n            <b>Method: Difference of Two Squares:</b><br>\n            Formula: a² - b² = (a - b)(a + b)<br><br>\n            x² - 3² = 0<br>\n            (x - 3)(x + 3) = 0<br><br>\n            <b>Equate each factor to zero:</b><br>\n            • x - 3 = 0 &nbsp;⇒&nbsp; <b>x = 3</b><br>\n            • x + 3 = 0 &nbsp;⇒&nbsp; <b>x = -3</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Roots of the equation: x = ±3 &nbsp;(x = 3, -3)\n            </div>\n          </div>",
          "audioScript": "Given equation x squared minus 9 equals 0. Using difference of squares formula, x squared minus 3 squared equals 0, giving x minus 3 times x plus 3 equals 0. Either x minus 3 equals 0 which gives x equals 3, or x plus 3 equals 0 which gives x equals minus 3. Final answer: x equals plus or minus 3.",
          "blackboard": {
            "title": "Find Roots of x² - 9 = 0",
            "engTitle": "Find Roots of x² - 9 = 0",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Apply Difference of Squares a² - b²",
                "badgeEn": "① Apply Difference of Squares a² - b²",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x² - 9 = 0 &nbsp;➔&nbsp; x² - 3² = 0</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">(x - 3)(x + 3) = 0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x² - 9 = 0 &nbsp;➔&nbsp; x² - 3² = 0</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">(x - 3)(x + 3) = 0</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 9-ஐ 3 ஸ்கொயர் என எழுதுவோம். a ஸ்கொயர் கழித்தல் b ஸ்கொயர் சூத்திரப்படி, x கழித்தல் 3 பெருக்கல் x கூட்டல் 3 சமம் பூஜ்ஜியம் எனக் காரணிப்படுத்தலாம்.",
                "audioScriptEn": "Step 1: Write 9 as 3 squared. Using the identity a squared minus b squared equals a minus b into a plus b, we factor x squared minus 3 squared as x minus 3 into x plus 3 equals 0."
              },
              {
                "stepNum": 2,
                "badge": "② Solve Factors ➔ x = 3, -3",
                "badgeEn": "② Solve Factors ➔ x = 3, -3",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">x - 3 = 0 ➔ <b>x = 3</b> &nbsp;|&nbsp; x + 3 = 0 ➔ <b>x = -3</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: Roots are x = 3, -3</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">x - 3 = 0 ➔ <b>x = 3</b> &nbsp;|&nbsp; x + 3 = 0 ➔ <b>x = -3</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: Roots are x = 3, -3</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: ஒவ்வொரு காரணியையும் பூஜ்ஜியத்திற்குச் சமப்படுத்தினால், x சமம் 3 மற்றும் x சமம் கழித்தல் 3 என்ற இரு மூலங்கள் கிடைக்கும்.",
                "audioScriptEn": "Step 2: Equate each factor to zero: x minus 3 equals 0 gives x equals 3, and x plus 3 equals 0 gives x equals minus 3. So the roots are 3 and minus 3."
              }
            ]
          }
        },
        {
          "id": "m_em_u3_add_q2",
          "type": "2m",
          "mark": "2 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u3_add_practice",
          "q": "Solve the quadratic equation: 2x² - 7x + 3 = 0.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Given equation:</b> 2x² - 7x + 3 = 0<br><br>\n            <b>Step 1: Factorise by splitting the middle term:</b><br>\n            • Product = a × c = 2 × 3 = 6<br>\n            • Sum = b = -7<br>\n            • Suitable factors are -6 and -1<br><br>\n            2x² - 6x - x + 3 = 0<br>\n            2x(x - 3) - 1(x - 3) = 0<br>\n            (2x - 1)(x - 3) = 0<br><br>\n            <b>Step 2: Solve for x:</b><br>\n            • 2x - 1 = 0 &nbsp;⇒&nbsp; 2x = 1 &nbsp;⇒&nbsp; <b>x = 1/2</b><br>\n            • x - 3 = 0 &nbsp;⇒&nbsp; <b>x = 3</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Roots of the quadratic equation: x = 1/2, 3\n            </div>\n          </div>",
          "audioScript": "Quadratic equation: 2x squared minus 7x plus 3 equals 0. Splitting the middle term: 2x squared minus 6x minus x plus 3 equals 0. Factoring gives 2x minus 1 times x minus 3 equals 0. Therefore, x equals 1 over 2, or x equals 3. Solution set is x equals half and 3.",
          "blackboard": {
            "title": "Solve 2x² - 7x + 3 = 0",
            "engTitle": "Solve 2x² - 7x + 3 = 0",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Split the Middle Term (-6 and -1)",
                "badgeEn": "① Split the Middle Term (-6 and -1)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Product = 2 × 3 = <b>6</b>, &nbsp; Sum = <b>-7</b> ➔ Factors: <b>-6, -1</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">2x² - 6x - x + 3 = 0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Product = 2 × 3 = <b>6</b>, &nbsp; Sum = <b>-7</b> ➔ Factors: <b>-6, -1</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">2x² - 6x - x + 3 = 0</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் பெருக்கற்பலன் 2 பெருக்கல் 3 சமம் 6 மற்றும் கூடுதல் கழித்தல் 7 தரும் இரு எண்களைக் காண்போம்: கழித்தல் 6 மற்றும் கழித்தல் 1. எனவே நடு உறுப்பை கழித்தல் 6x கழித்தல் 1x எனப் பிரிப்போம்.",
                "audioScriptEn": "Step 1: Multiply first and last coefficients: 2 times 3 equals 6. We need two numbers whose product is 6 and sum is minus 7, which are minus 6 and minus 1. Split the middle term as minus 6x minus x."
              },
              {
                "stepNum": 2,
                "badge": "② Factorise & Solve ➔ x = 1/2, 3",
                "badgeEn": "② Factorise & Solve ➔ x = 1/2, 3",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">2x(x - 3) - 1(x - 3) = 0 &nbsp;➔&nbsp; (2x - 1)(x - 3) = 0</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x = 1/2, 3</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">2x(x - 3) - 1(x - 3) = 0 &nbsp;➔&nbsp; (2x - 1)(x - 3) = 0</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x = 1/2, 3</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: 2x-ஐப் பொதுவாக எடுத்தால் 2x பெருக்கல் x கழித்தல் 3, கழித்தல் 1 பெருக்கல் x கழித்தல் 3 சமம் பூஜ்ஜியம். காரணிகள் 2x கழித்தல் 1 மற்றும் x கழித்தல் 3. எனவே தீர்வுகள் x சமம் 1 கீழ் 2 மற்றும் 3.",
                "audioScriptEn": "Step 2: Take 2x common from the first pair and minus 1 from the second pair to get factors 2x minus 1 and x minus 3. Equating to zero gives x equals 1 by 2 and x equals 3."
              }
            ]
          }
        },
        {
          "id": "m_em_u3_add_q3",
          "type": "5m",
          "mark": "5 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u3_add_practice",
          "blackboard": {
            "title": "Word Problem: Finding Two Numbers (Step-by-Step Teacher Masterclass)",
            "engTitle": "Word Problem: Finding Two Numbers (Step-by-Step Teacher Masterclass)",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Understand Problem & Form Equations",
                "badgeEn": "① Understand Problem & Form Equations",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 1: Understand Problem & Assign Variables</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">Concept Breakdown:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• <b>Sum</b> = Addition (+) &nbsp;➔&nbsp; When added, gives <b>15</b></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• <b>Product</b> = Multiplication (×) &nbsp;➔&nbsp; When multiplied, gives <b>54</b></div>\n                  </div>\n                  <div class=\"bb-box-yellow\" style=\"margin-top:10px;\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047;\">Let the two numbers be x and y:</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff;\">1. x + y = 15 &nbsp;...(Sum)</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;\">2. xy = 54 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...(Product)</div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 1: Understand Problem & Assign Variables</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">Concept Breakdown:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• <b>Sum</b> = Addition (+) &nbsp;➔&nbsp; When added, gives <b>15</b></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• <b>Product</b> = Multiplication (×) &nbsp;➔&nbsp; When multiplied, gives <b>54</b></div>\n                  </div>\n                  <div class=\"bb-box-yellow\" style=\"margin-top:10px;\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047;\">Let the two numbers be x and y:</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff;\">1. x + y = 15 &nbsp;...(Sum)</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;\">2. xy = 54 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...(Product)</div>\n                  </div>\n                ",
                "audioScriptEn": "Hello children! First, let us understand what the question says. The sum of two numbers is 15. Sum means addition! So, when we add the two numbers, we get 15. The product of two numbers is 54. Product means multiplication. Now, let us assume the first number as x and the second number as y. Look at the blackboard: x plus y equal to 15 is our first equation, and xy equal to 54 is our second equation.",
                "audioScriptTa": "வணக்கம் குழந்தைகளே! இரு எண்களின் கூடுதல் 15, பெருக்கற்பலன் 54. கூடுதல் என்றால் கூட்டுவது, பெருக்கற்பலன் என்றால் பெருக்குவது! முதல் எண்ணை x என்றும் இரண்டாம் எண்ணை y என்றும் கொள்வோம். கூடுதல் 15 என்பதால் x கூட்டல் y சமம் 15, பெருக்கற்பலன் 54 என்பதால் xy சமம் 54."
              },
              {
                "stepNum": 2,
                "badge": "② Make y the Subject",
                "badgeEn": "② Make y the Subject",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 2: Express y in terms of x</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\" style=\"font-size:16px; color:#ffffff;\">From Equation (1): &nbsp;x + y = 15</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#93c5fd; margin-top:6px;\">Take x to the right-hand side:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#fde047; margin-top:6px;\">\n                      y = 15 - x\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 2: Express y in terms of x</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\" style=\"font-size:16px; color:#ffffff;\">From Equation (1): &nbsp;x + y = 15</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#93c5fd; margin-top:6px;\">Take x to the right-hand side:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#fde047; margin-top:6px;\">\n                      y = 15 - x\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Now, children, we have two variables, x and y. It will be easier if we write one variable in terms of the other. From our first equation, x plus y equal to 15. Take x to the right-hand side. So, y equal to 15 minus x. Very good! Now we know the value of y in terms of x.",
                "audioScriptTa": "இப்போது முதல் சமன்பாட்டிலிருந்து y-ஐ x-ல் எழுதுவோம். x கூட்டல் y சமம் 15. x-ஐ வலது பக்கம் கொண்டு போனால் y சமம் 15 கழித்தல் x என வரும். மிக நன்று!"
              },
              {
                "stepNum": 3,
                "badge": "③ Form Quadratic Equation",
                "badgeEn": "③ Form Quadratic Equation",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 3: Substitute into Product Equation</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">Substitute y = 15 - x into xy = 54:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#fde047; margin-top:6px;\">\n                      x(15 - x) = 54\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:16px; color:#ffffff; margin-top:6px;\">\n                      15x - x² = 54\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#94a3b8; margin-top:6px;\">\n                      Rearrange terms (signs change when crossing =):\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:22px; font-weight:800; color:#86efac; margin-top:6px;\">\n                      x² - 15x + 54 = 0\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 3: Substitute into Product Equation</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">Substitute y = 15 - x into xy = 54:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#fde047; margin-top:6px;\">\n                      x(15 - x) = 54\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:16px; color:#ffffff; margin-top:6px;\">\n                      15x - x² = 54\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#94a3b8; margin-top:6px;\">\n                      Rearrange terms (signs change when crossing =):\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:22px; font-weight:800; color:#86efac; margin-top:6px;\">\n                      x² - 15x + 54 = 0\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Now look at our second equation: x into y equal to 54. We already found that y is 15 minus x. Substitute it: x into 15 minus x equal to 54. Multiply x inside: 15x minus x square equal to 54. Bring everything to one side. Remember, when a term crosses the equal sign, its sign changes! So we get: x square minus 15x plus 54 equal to zero.",
                "audioScriptTa": "இரண்டாம் சமன்பாட்டில் y-க்கு பதிலாக 15 கழித்தல் x-ஐப் பிரதியிடுங்கள். x பெருக்கல் 15 கழித்தல் x சமம் 54. அடைப்பை நீக்கினால் 15x கழித்தல் x squared சமம் 54. அனைத்தையும் ஒரே பக்கமாகக் கொண்டு வர x squared minus 15x plus 54 சமம் 0 என்ற இருபடிச் சமன்பாடு கிடைக்கிறது."
              },
              {
                "stepNum": 4,
                "badge": "④ Finding 6 & 9 (Factor Pairs of 54)",
                "badgeEn": "④ Finding 6 & 9 (Factor Pairs of 54)",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 4: Finding the Magic Numbers for Factorisation</div>\n                  <div class=\"bb-box-yellow\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047;\">We need two numbers with: Product = 54 &nbsp;|&nbsp; Sum = 15</div>\n                    <table style=\"width:100%; border-collapse:collapse; margin-top:8px; font-size:14px; text-align:center; background:rgba(0,0,0,0.3); border-radius:6px; overflow:hidden;\" border=\"1\">\n                      <tr style=\"background:#0284c7; color:#ffffff; font-weight:700;\">\n                        <th style=\"padding:5px;\">Factor Pair</th>\n                        <th style=\"padding:5px;\">Product</th>\n                        <th style=\"padding:5px;\">Sum</th>\n                        <th style=\"padding:5px;\">Result</th>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">1 × 54</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">1 + 54 = 55</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">2 × 27</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">2 + 27 = 29</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">3 × 18</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">3 + 18 = 21</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr style=\"background:rgba(34,197,94,0.3); font-weight:800; color:#86efac;\">\n                        <td style=\"padding:5px;\">6 × 9</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">6 + 9 = 15</td>\n                        <td style=\"padding:5px;\">✅ MATCH!</td>\n                      </tr>\n                    </table>\n                    <div class=\"bb-line\" style=\"font-size:15px; font-weight:700; color:#67e8f9; margin-top:8px;\">\n                      • The two numbers for factorisation are <b>6 and 9</b>!\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 4: Finding the Magic Numbers for Factorisation</div>\n                  <div class=\"bb-box-yellow\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047;\">We need two numbers with: Product = 54 &nbsp;|&nbsp; Sum = 15</div>\n                    <table style=\"width:100%; border-collapse:collapse; margin-top:8px; font-size:14px; text-align:center; background:rgba(0,0,0,0.3); border-radius:6px; overflow:hidden;\" border=\"1\">\n                      <tr style=\"background:#0284c7; color:#ffffff; font-weight:700;\">\n                        <th style=\"padding:5px;\">Factor Pair</th>\n                        <th style=\"padding:5px;\">Product</th>\n                        <th style=\"padding:5px;\">Sum</th>\n                        <th style=\"padding:5px;\">Result</th>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">1 × 54</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">1 + 54 = 55</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">2 × 27</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">2 + 27 = 29</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">3 × 18</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">3 + 18 = 21</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr style=\"background:rgba(34,197,94,0.3); font-weight:800; color:#86efac;\">\n                        <td style=\"padding:5px;\">6 × 9</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">6 + 9 = 15</td>\n                        <td style=\"padding:5px;\">✅ MATCH!</td>\n                      </tr>\n                    </table>\n                    <div class=\"bb-line\" style=\"font-size:15px; font-weight:700; color:#67e8f9; margin-top:8px;\">\n                      • The two numbers for factorisation are <b>6 and 9</b>!\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Now children, look at the factor pairs table of 54. We need two conditions: when we multiply, it must give 54, and when we add, it must give 15. Let us check each pair slowly. 1 times 54 gives 54. But 1 plus 54 gives 55. That does not give 15. 2 times 27 gives 54. But 2 plus 27 gives 29. That does not give 15. 3 times 18 gives 54. But 3 plus 18 gives 21. That does not give 15 either. Now look at 6 and 9: 6 times 9 gives 54. And 6 plus 9 gives 15! Yes, exactly 15! We have found our two numbers: 6 and 9.",
                "audioScriptTa": "குழந்தைகளே, கரும்பலகையில் உள்ள காரணிகள் அட்டவணையைப் பாருங்கள். நமக்கு இரண்டு நிபந்தனைகள்: பெருக்கினால் 54 வர வேண்டும், கூட்டினால் 15 வர வேண்டும். ஒவ்வொரு ஜோடியாகப் பார்ப்போம். 1 பெருக்கல் 54 தரும் 54. ஆனால் 1 கூட்டல் 54 தரும் 55, இது 15 இல்லை. 2 பெருக்கல் 27 தரும் 54. ஆனால் 2 கூட்டல் 27 தரும் 29, இதுவும் 15 இல்லை. 3 பெருக்கல் 18 தரும் 54. ஆனால் 3 கூட்டல் 18 தரும் 21, இதுவும் 15 இல்லை. இப்போது 6 மற்றும் 9-ஐப் பாருங்கள்: 6 பெருக்கல் 9 தரும் 54, மற்றும் 6 கூட்டல் 9 தரும் 15! ஆம்! மிகச் சரியாக 15 கிடைத்துவிட்டது! நமது இரண்டு எண்கள் 6 மற்றும் 9 ஆகும்!"
              },
              {
                "stepNum": 5,
                "badge": "⑤ Factorisation",
                "badgeEn": "⑤ Factorisation",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 5: Factorise by Splitting the Middle Term</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">Split -15x into -6x and -9x:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#ffffff; margin-top:6px;\">\n                      x² - 6x - 9x + 54 = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#93c5fd; margin-top:6px;\">Take common factors:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#ffffff; margin-top:4px;\">\n                      x(x - 6) - 9(x - 6) = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:18px; font-weight:800; color:#fde047; margin-top:8px;\">\n                      (x - 6)(x - 9) = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#67e8f9; margin-top:6px;\">\n                      x = 6 &nbsp;or&nbsp; x = 9\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 5: Factorise by Splitting the Middle Term</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">Split -15x into -6x and -9x:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#ffffff; margin-top:6px;\">\n                      x² - 6x - 9x + 54 = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#93c5fd; margin-top:6px;\">Take common factors:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#ffffff; margin-top:4px;\">\n                      x(x - 6) - 9(x - 6) = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:18px; font-weight:800; color:#fde047; margin-top:8px;\">\n                      (x - 6)(x - 9) = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#67e8f9; margin-top:6px;\">\n                      x = 6 &nbsp;or&nbsp; x = 9\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Now let us use 6 and 9 in our equation. Split minus 15x into minus 6x and minus 9x: x square minus 6x minus 9x plus 54 equal to zero. Take x common from first two terms: x into x minus 6. Take minus 9 common from last two terms: minus 9 into x minus 6 equal to zero. Taking x minus 6 common gives x minus 6 into x minus 9 equal to zero. Therefore, x is 6 or x is 9. Excellent children!",
                "audioScriptTa": "இப்போது மைனஸ் 15x-ஐ, மைனஸ் 6x மற்றும் மைனஸ் 9x எனப் பிரிக்கவும்: x squared minus 6x minus 9x plus 54 சமம் 0. பொது உறுப்புகளை எடுக்க: x பெருக்கல் x minus 6, கழித்தல் 9 பெருக்கல் x minus 6 சமம் 0. எனவே x minus 6 பெருக்கல் x minus 9 சமம் 0 கிடைக்கிறது. இதனால் x சமம் 6 அல்லது 9 ஆகும்."
              },
              {
                "stepNum": 6,
                "badge": "⑥ Determine Both Numbers",
                "badgeEn": "⑥ Determine Both Numbers",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 6: Determine the Value of Both Numbers</div>\n                  <div class=\"bb-box-green\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• If x = 6 &nbsp;➔&nbsp; y = 15 - 6 = <b>9</b></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:4px;\">• If x = 9 &nbsp;➔&nbsp; y = 15 - 9 = <b>6</b></div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff; margin-top:8px;\">\n                      The required two numbers are <b style=\"color:#fde047;\">6</b> and <b style=\"color:#67e8f9;\">9</b>.\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 6: Determine the Value of Both Numbers</div>\n                  <div class=\"bb-box-green\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• If x = 6 &nbsp;➔&nbsp; y = 15 - 6 = <b>9</b></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:4px;\">• If x = 9 &nbsp;➔&nbsp; y = 15 - 9 = <b>6</b></div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff; margin-top:8px;\">\n                      The required two numbers are <b style=\"color:#fde047;\">6</b> and <b style=\"color:#67e8f9;\">9</b>.\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "If x is 6, the other number y is 15 minus 6, which is 9. If x is 9, the other number y is 15 minus 9, which is 6. So children, the two numbers are 6 and 9!",
                "audioScriptTa": "x சமம் 6 எனில் y சமம் 15 கழித்தல் 6, அதாவது 9. x சமம் 9 எனில் y சமம் 15 கழித்தல் 9, அதாவது 6. எனவே தேவையான இரண்டு எண்கள் 6 மற்றும் 9 ஆகும்!"
              },
              {
                "stepNum": 7,
                "badge": "⑦ Verification & Final Answer",
                "badgeEn": "⑦ Verification & Final Answer",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 7: Verification & Final Highlight</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">Checking our answer:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">1. Sum: 6 + 9 = 15 &nbsp;<span style=\"color:#86efac; font-weight:800;\">✔ Correct!</span></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:4px;\">2. Product: 6 × 9 = 54 &nbsp;<span style=\"color:#86efac; font-weight:800;\">✔ Correct!</span></div>\n                  </div>\n                  <div style=\"margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);\">\n                    <div style=\"font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;\">⭐ VERIFIED CONCLUSION ⭐</div>\n                    <div style=\"font-size:22px; font-weight:900; color:#ffffff; text-shadow:0 0 10px rgba(253,224,71,0.8); margin-top:4px;\">\n                      FINAL ANSWER: 6 AND 9\n                    </div>\n                    <div style=\"font-size:14px; color:#86efac; margin-top:6px; font-style:italic;\">\n                      \"You can do maths. Believe in yourself!\"\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 7: Verification & Final Highlight</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">Checking our answer:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">1. Sum: 6 + 9 = 15 &nbsp;<span style=\"color:#86efac; font-weight:800;\">✔ Correct!</span></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:4px;\">2. Product: 6 × 9 = 54 &nbsp;<span style=\"color:#86efac; font-weight:800;\">✔ Correct!</span></div>\n                  </div>\n                  <div style=\"margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);\">\n                    <div style=\"font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;\">⭐ VERIFIED CONCLUSION ⭐</div>\n                    <div style=\"font-size:22px; font-weight:900; color:#ffffff; text-shadow:0 0 10px rgba(253,224,71,0.8); margin-top:4px;\">\n                      FINAL ANSWER: 6 AND 9\n                    </div>\n                    <div style=\"font-size:14px; color:#86efac; margin-top:6px; font-style:italic;\">\n                      \"You can do maths. Believe in yourself!\"\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Let us check our answer! Six plus nine is fifteen. Correct! Six multiplied by nine is fifty-four. Correct! So, our answer is absolutely right. Highlighted in glowing chalk: FINAL ANSWER: 6 AND 9! Well done, children! Remember, understand the question first. Then solve it step by step. You can do maths. Believe in yourself!",
                "audioScriptTa": "நமது விடையைச் சோதிப்போம்! ஆறு கூட்டல் ஒன்பது பதினைந்து, ஆறு பெருக்கல் ஒன்பது ஐம்பத்து நான்கு! நமது விடை மிகச் சரி! கரும்பலகையில் இறுதி விடை: 6 மற்றும் 9! மிகச் சிறப்பு குழந்தைகளே! கேள்வியைப் புரிந்து கொண்டு படிப் படியாகப் போட்டால் கணிதம் மிக எளிது. உங்களால் முடியும், உங்கள் மீது நம்பிக்கை வையுங்கள்!"
              }
            ]
          },
          "q": "The sum of two numbers is 15 and their product is 54. Find the numbers.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Step 1: Understand question & assign variables:</b><br>\n            • Sum = 15 &nbsp;⇒&nbsp; x + y = 15<br>\n            • Product = 54 &nbsp;⇒&nbsp; xy = 54<br>\n            Let the two numbers be x and y.<br><br>\n            <b>Step 2: Make one variable the subject:</b><br>\n            From (1): <b>y = 15 - x</b><br><br>\n            <b>Step 3: Substitute and form quadratic equation:</b><br>\n            x(15 - x) = 54<br>\n            15x - x² = 54<br>\n            <b>x² - 15x + 54 = 0</b><br><br>\n            <b>Step 4: Factorisation by finding factor pairs of 54:</b><br>\n            • Product = 54, Sum = 15 &nbsp;⇒&nbsp; 6 × 9 = 54 and 6 + 9 = 15<br>\n            x² - 6x - 9x + 54 = 0<br>\n            x(x - 6) - 9(x - 6) = 0<br>\n            (x - 6)(x - 9) = 0<br>\n            <b>x = 6 &nbsp;or&nbsp; x = 9</b><br><br>\n            <b>Step 5: Find the numbers:</b><br>\n            • If x = 6, y = 15 - 6 = 9<br>\n            • If x = 9, y = 15 - 9 = 6<br><br>\n            <b>Step 6: Verification:</b><br>\n            • Sum: 6 + 9 = 15 &nbsp;✔<br>\n            • Product: 6 × 9 = 54 &nbsp;✔<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              FINAL ANSWER: The required two numbers are 6 and 9.\n            </div>\n          </div>",
          "audioScript": "Hello children! Today we solve an algebra problem: The sum of two numbers is 15 and their product is 54. Find the numbers. Step 1: Let the numbers be x and y. So x plus y equals 15, and xy equals 54. Step 2: From equation 1, y equals 15 minus x. Step 3: Substituting gives x into 15 minus x equals 54. Rearranging gives x squared minus 15x plus 54 equals zero. Step 4: Finding factor pairs of 54, six times nine is 54 and six plus nine is 15. Splitting the middle term gives x minus 6 into x minus 9 equals zero. Thus x equals 6 or 9. Step 5: The two numbers are 6 and 9. Step 6: Verification: 6 plus 9 is 15, and 6 times 9 is 54. Final Answer: 6 and 9! Believe in yourself, you can do maths!"
        },
        {
          "id": "m_em_u3_add_q4",
          "type": "5m",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "mark": "5 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u3_add_practice",
          "q": "Draw the table of values and describe the graphical representation of the linear equation: x + y = 5. Find the points where it intersects the axes.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Given Linear Equation:</b><br>\n            x + y = 5 &nbsp;⇒&nbsp; <b>y = 5 - x</b><br><br>\n            <b>Step 1: Table of Values:</b><br>\n            <table style=\"width:100%; max-width:400px; border-collapse:collapse; margin:10px 0; text-align:center;\" border=\"1\">\n              <tr style=\"background:#e0f2fe; color:#0369a1; font-weight:700;\">\n                <th style=\"padding:6px;\">x</th>\n                <td style=\"padding:6px;\">0</td>\n                <td style=\"padding:6px;\">1</td>\n                <td style=\"padding:6px;\">2</td>\n                <td style=\"padding:6px;\">3</td>\n                <td style=\"padding:6px;\">5</td>\n              </tr>\n              <tr>\n                <th style=\"padding:6px; background:#f0f9ff; color:#0284c7;\">y = 5 - x</th>\n                <td style=\"padding:6px; font-weight:700;\">5</td>\n                <td style=\"padding:6px; font-weight:700;\">4</td>\n                <td style=\"padding:6px; font-weight:700;\">3</td>\n                <td style=\"padding:6px; font-weight:700;\">2</td>\n                <td style=\"padding:6px; font-weight:700;\">0</td>\n              </tr>\n            </table>\n            <b>Step 2: Plotted Points:</b><br>\n            (0, 5), (1, 4), (2, 3), (3, 2), (5, 0)<br><br>\n            <b>Step 3: Graph Diagram:</b><br>\n            <div style=\"text-align:center; margin:12px 0;\">\n              <svg width=\"340\" height=\"280\" viewBox=\"0 0 340 280\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_q4\" width=\"28\" height=\"28\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 28 0 L 0 0 0 28\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                </defs>\n                <rect width=\"340\" height=\"280\" fill=\"url(#grid_u3_q4)\" />\n                <!-- Axes -->\n                <line x1=\"30\" y1=\"230\" x2=\"310\" y2=\"230\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"310,230 302,226 302,234\" fill=\"#334155\" />\n                <text x=\"312\" y=\"234\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">X</text>\n                <line x1=\"60\" y1=\"260\" x2=\"60\" y2=\"20\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"60,20 56,28 64,28\" fill=\"#334155\" />\n                <text x=\"56\" y=\"14\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">Y</text>\n                <text x=\"46\" y=\"244\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">O</text>\n                <!-- Ticks -->\n                <text x=\"216\" y=\"244\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">5</text>\n                <text x=\"48\" y=\"74\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">5</text>\n                <!-- Straight Line -->\n                <line x1=\"44\" y1=\"54\" x2=\"242\" y2=\"252\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                <!-- Points -->\n                <circle cx=\"60\" cy=\"70\" r=\"4.5\" fill=\"#dc2626\" />\n                <text x=\"70\" y=\"68\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">(0, 5)</text>\n                <circle cx=\"92\" cy=\"102\" r=\"4\" fill=\"#dc2626\" />\n                <text x=\"100\" y=\"100\" font-size=\"10\" font-weight=\"700\" fill=\"#b91c1c\">(1, 4)</text>\n                <circle cx=\"124\" cy=\"134\" r=\"4\" fill=\"#dc2626\" />\n                <text x=\"132\" y=\"132\" font-size=\"10\" font-weight=\"700\" fill=\"#b91c1c\">(2, 3)</text>\n                <circle cx=\"156\" cy=\"166\" r=\"4\" fill=\"#dc2626\" />\n                <text x=\"164\" y=\"164\" font-size=\"10\" font-weight=\"700\" fill=\"#b91c1c\">(3, 2)</text>\n                <circle cx=\"220\" cy=\"230\" r=\"4.5\" fill=\"#dc2626\" />\n                <text x=\"205\" y=\"222\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">(5, 0)</text>\n                <!-- Info banner -->\n                <rect x=\"175\" y=\"25\" width=\"145\" height=\"36\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#3b82f6\" />\n                <text x=\"183\" y=\"42\" font-size=\"11\" font-weight=\"800\" fill=\"#1d4ed8\">Line: x + y = 5</text>\n                <text x=\"183\" y=\"55\" font-size=\"10\" fill=\"#1e40af\">Straight Line Graph</text>\n              </svg>\n            </div>\n            <b>Step 4: Nature of Graph:</b><br>\n            Joining these points with a straight edge yields a <b>Straight Line</b>.<br><br>\n            <b>Step 5: Intercepts:</b><br>\n            • X-axis intersection (put y = 0): <b>(5, 0)</b><br>\n            • Y-axis intersection (put x = 0): <b>(0, 5)</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Graph is a Straight Line &nbsp;|&nbsp; Intercepts: (5, 0) and (0, 5)\n            </div>\n          </div>",
          "audioScript": "Given linear equation x plus y equals 5, which gives y equals 5 minus x. Taking values for x as 0, 1, 2, 3, and 5, corresponding y values are 5, 4, 3, 2, and 0. Plotting points (0, 5), (1, 4), (2, 3), (3, 2), and (5, 0) on the graph and joining them forms a straight line. X-intercept is (5, 0) and Y-intercept is (0, 5).",
          "blackboard": {
            "title": "Linear Graph: x + y = 5 & Intercepts",
            "engTitle": "Linear Graph: x + y = 5 & Intercepts",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Rewrite as y = 5 - x & Make Table",
                "badgeEn": "① Rewrite as y = 5 - x & Make Table",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Equation: x + y = 5 &nbsp;➔&nbsp; <b>y = 5 - x</b></div>\n            <div class=\"bb-line\">x: &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;5</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;5, &nbsp;4, &nbsp;3, &nbsp;2, &nbsp;0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Equation: x + y = 5 &nbsp;➔&nbsp; <b>y = 5 - x</b></div>\n            <div class=\"bb-line\">x: &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;5</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;5, &nbsp;4, &nbsp;3, &nbsp;2, &nbsp;0</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் x கூட்டல் y சமம் 5 என்பதை y சமம் 5 கழித்தல் x என மாற்றுவோம். x-க்கு 0, 1, 2, 3, 5 என மதிப்புகள் கொடுத்தால், y மதிப்புகள் 5, 4, 3, 2, 0 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: First rewrite x plus y equals 5 as y equals 5 minus x. Substitute x equals 0, 1, 2, 3, and 5 to get corresponding y values 5, 4, 3, 2, and 0."
              },
              {
                "stepNum": 2,
                "badge": "② List Points to Plot",
                "badgeEn": "② List Points to Plot",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Ordered pairs: <b>(0, 5), (1, 4), (2, 3), (3, 2), (5, 0)</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Ordered pairs: <b>(0, 5), (1, 4), (2, 3), (3, 2), (5, 0)</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: கிடைத்த வரிசை ஜோடிப் புள்ளிகள் 0, 5; 1, 4; 2, 3; 3, 2 மற்றும் 5, 0 ஆகியவற்றை வரைபடத் தாளில் குறிப்போம்.",
                "audioScriptEn": "Step 2: Write down the ordered pairs to plot: 0 comma 5, 1 comma 4, 2 comma 3, 3 comma 2, and 5 comma 0."
              },
              {
                "stepNum": 3,
                "badge": "③ Plot Graph & Read Axes Intercepts",
                "badgeEn": "③ Plot Graph & Read Axes Intercepts",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Joining these points forms a <b>Straight Line</b>.</div>\n            <div class=\"bb-line\">• X-axis intercept (y=0): <b>(5, 0)</b> &nbsp;|&nbsp; Y-axis intercept (x=0): <b>(0, 5)</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\">Result: Straight Line | Intercepts: (5, 0) & (0, 5)</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Joining these points forms a <b>Straight Line</b>.</div>\n            <div class=\"bb-line\">• X-axis intercept (y=0): <b>(5, 0)</b> &nbsp;|&nbsp; Y-axis intercept (x=0): <b>(0, 5)</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\">Result: Straight Line | Intercepts: (5, 0) & (0, 5)</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: அனைத்துப் புள்ளிகளையும் இணைத்தால் ஒரு நேர்க்கோடு கிடைக்கும். இக்கோடு X-அச்சை 5, பூஜ்ஜியம் என்ற புள்ளியிலும், Y-அச்சை பூஜ்ஜியம், 5 என்ற புள்ளியிலும் வெட்டுகிறது. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Joining the points gives a straight line. It crosses the X-axis at 5 comma 0 and the Y-axis at 0 comma 5. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_u3_add_q5",
          "type": "5m",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "mark": "5 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u3_add_practice",
          "q": "Find the graphical solution of the system of linear equations: x + y = 6 and x - y = 2 by constructing their tables of values and determining their point of intersection.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Given System of Equations:</b><br>\n            1) x + y = 6 &nbsp;⇒&nbsp; <b>y = 6 - x</b><br>\n            2) x - y = 2 &nbsp;⇒&nbsp; <b>y = x - 2</b><br><br>\n            <b>Table 1: for Line 1 (x + y = 6):</b><br>\n            <table style=\"width:100%; max-width:360px; border-collapse:collapse; margin:8px 0; text-align:center;\" border=\"1\">\n              <tr style=\"background:#e0f2fe; color:#0369a1; font-weight:700;\">\n                <th style=\"padding:5px;\">x</th><td>0</td><td>2</td><td>4</td><td>6</td>\n              </tr>\n              <tr>\n                <th style=\"padding:5px; background:#f0f9ff;\">y = 6 - x</th>\n                <td style=\"padding:5px; font-weight:700;\">6</td>\n                <td style=\"padding:5px; font-weight:700;\">4</td>\n                <td style=\"padding:5px; font-weight:700; color:#dc2626; background:#fef2f2;\">2</td>\n                <td style=\"padding:5px; font-weight:700;\">0</td>\n              </tr>\n            </table>\n            Points: (0, 6), (2, 4), (4, 2), (6, 0)<br><br>\n            <b>Table 2: for Line 2 (x - y = 2):</b><br>\n            <table style=\"width:100%; max-width:360px; border-collapse:collapse; margin:8px 0; text-align:center;\" border=\"1\">\n              <tr style=\"background:#fef3c7; color:#92400e; font-weight:700;\">\n                <th style=\"padding:5px;\">x</th><td>0</td><td>2</td><td>4</td><td>6</td>\n              </tr>\n              <tr>\n                <th style=\"padding:5px; background:#fffbeb;\">y = x - 2</th>\n                <td style=\"padding:5px; font-weight:700;\">-2</td>\n                <td style=\"padding:5px; font-weight:700;\">0</td>\n                <td style=\"padding:5px; font-weight:700; color:#dc2626; background:#fef2f2;\">2</td>\n                <td style=\"padding:5px; font-weight:700;\">4</td>\n              </tr>\n            </table>\n            Points: (0, -2), (2, 0), (4, 2), (6, 4)<br><br>\n            <b>Graphical Representation:</b><br>\n            <div style=\"text-align:center; margin:12px 0;\">\n              <svg width=\"340\" height=\"280\" viewBox=\"0 0 340 280\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_q5\" width=\"25\" height=\"25\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 25 0 L 0 0 0 25\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                </defs>\n                <rect width=\"340\" height=\"280\" fill=\"url(#grid_u3_q5)\" />\n                <!-- Axes -->\n                <line x1=\"25\" y1=\"200\" x2=\"315\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"315,200 307,196 307,204\" fill=\"#334155\" />\n                <text x=\"318\" y=\"204\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">X</text>\n                <line x1=\"60\" y1=\"265\" x2=\"60\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"60,15 56,23 64,23\" fill=\"#334155\" />\n                <text x=\"56\" y=\"12\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">Y</text>\n                <text x=\"46\" y=\"214\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">O</text>\n                <!-- Line 1: y = 6 - x (Blue) -->\n                <line x1=\"47\" y1=\"31\" x2=\"235\" y2=\"219\" stroke=\"#2563eb\" stroke-width=\"2.5\" />\n                <text x=\"75\" y=\"40\" font-size=\"11\" font-weight=\"800\" fill=\"#2563eb\">x + y = 6</text>\n                <!-- Line 2: y = x - 2 (Orange) -->\n                <line x1=\"47\" y1=\"265\" x2=\"235\" y2=\"77\" stroke=\"#ea580c\" stroke-width=\"2.5\" />\n                <text x=\"210\" y=\"70\" font-size=\"11\" font-weight=\"800\" fill=\"#ea580c\">x - y = 2</text>\n                <!-- Intersection at (4, 2) -->\n                <circle cx=\"164\" cy=\"148\" r=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\" />\n                <circle cx=\"164\" cy=\"148\" r=\"4.5\" fill=\"#dc2626\" />\n                <!-- Solution Tag -->\n                <rect x=\"180\" y=\"115\" width=\"145\" height=\"36\" rx=\"6\" fill=\"#fef2f2\" stroke=\"#dc2626\" />\n                <text x=\"188\" y=\"130\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">Intersection: (4, 2)</text>\n                <text x=\"188\" y=\"144\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">Solution: x = 4, y = 2</text>\n              </svg>\n            </div>\n            <b>Point of Intersection:</b><br>\n            The two straight lines intersect at <b>(4, 2)</b>.<br><br>\n            <b>Verification:</b><br>\n            • 4 + 2 = 6 (Satisfied)<br>\n            • 4 - 2 = 2 (Satisfied)<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Graphical Solution: x = 4, y = 2\n            </div>\n          </div>",
          "audioScript": "Solving system of linear equations graphically: First equation gives y equals 6 minus x, with points (0, 6), (2, 4), (4, 2), and (6, 0). Second equation gives y equals x minus 2, with points (0, minus 2), (2, 0), (4, 2), and (6, 4). Drawing both lines on the graph reveals they intersect at point (4, 2). Hence the graphical solution is x equals 4 and y equals 2. Verification shows both equations are satisfied.",
          "blackboard": {
            "title": "Graphical Solution: x + y = 6 & x - y = 2",
            "engTitle": "Graphical Solution: x + y = 6 & x - y = 2",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Table for Line 1: y = 6 - x",
                "badgeEn": "① Table for Line 1: y = 6 - x",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x + y = 6 ➔ <b>y = 6 - x</b></div>\n            <div class=\"bb-line\">x: 0, 2, 4, 6 &nbsp;➔&nbsp; y: <b>6, 4, 2, 0</b></div>\n            <div class=\"bb-line\">Points: (0, 6), (2, 4), (4, 2), (6, 0)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x + y = 6 ➔ <b>y = 6 - x</b></div>\n            <div class=\"bb-line\">x: 0, 2, 4, 6 &nbsp;➔&nbsp; y: <b>6, 4, 2, 0</b></div>\n            <div class=\"bb-line\">Points: (0, 6), (2, 4), (4, 2), (6, 0)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதல் சமன்பாடு x கூட்டல் y சமம் 6 என்பதை y சமம் 6 கழித்தல் x என மாற்றி x சமம் 0, 2, 4, 6-க்கு y மதிப்புகள் 6, 4, 2, 0 எனக் காண்போம்.",
                "audioScriptEn": "Step 1: Rewrite the first equation x plus y equals 6 as y equals 6 minus x. Taking x as 0, 2, 4, 6 gives y values 6, 4, 2, 0."
              },
              {
                "stepNum": 2,
                "badge": "② Table for Line 2: y = x - 2",
                "badgeEn": "② Table for Line 2: y = x - 2",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">x - y = 2 ➔ <b>y = x - 2</b></div>\n            <div class=\"bb-line\">x: 0, 2, 4, 6 &nbsp;➔&nbsp; y: <b>-2, 0, 2, 4</b></div>\n            <div class=\"bb-line\">Points: (0, -2), (2, 0), (4, 2), (6, 4)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">x - y = 2 ➔ <b>y = x - 2</b></div>\n            <div class=\"bb-line\">x: 0, 2, 4, 6 &nbsp;➔&nbsp; y: <b>-2, 0, 2, 4</b></div>\n            <div class=\"bb-line\">Points: (0, -2), (2, 0), (4, 2), (6, 4)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இரண்டாவது சமன்பாடு x கழித்தல் y சமம் 2 என்பதை y சமம் x கழித்தல் 2 என மாற்றி x சமம் 0, 2, 4, 6-க்கு y மதிப்புகள் கழித்தல் 2, 0, 2, 4 எனக் காண்போம்.",
                "audioScriptEn": "Step 2: Rewrite the second equation x minus y equals 2 as y equals x minus 2. Taking x as 0, 2, 4, 6 gives y values minus 2, 0, 2, 4."
              },
              {
                "stepNum": 3,
                "badge": "③ Plot Graph & Find Intersection (4, 2)",
                "badgeEn": "③ Plot Graph & Find Intersection (4, 2)",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Both straight lines intersect at <b>(4, 2)</b>.</div>\n            <div class=\"bb-line\">Check: 4 + 2 = 6 ✔, &nbsp; 4 - 2 = 2 ✔</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Graphical Solution: x = 4, y = 2</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Both straight lines intersect at <b>(4, 2)</b>.</div>\n            <div class=\"bb-line\">Check: 4 + 2 = 6 ✔, &nbsp; 4 - 2 = 2 ✔</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Graphical Solution: x = 4, y = 2</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: இரண்டு கோடுகளையும் வரைந்தால், அவை இரண்டும் 4, 2 என்ற புள்ளியில் வெட்டுகின்றன. எனவே தீர்வு x சமம் 4, y சமம் 2. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Plot both lines on the same graph. They intersect cleanly at 4 comma 2. Checking: 4 plus 2 is 6 and 4 minus 2 is 2. So the solution is x equals 4 and y equals 2. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_em_u3_add_q6",
          "type": "5m",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "mark": "5 Marks | Additional Practice (In-Text)",
          "sectionTag": "Additional Practice (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_em_u3_add_practice",
          "q": "Construct a table of values for the quadratic function y = x² - 4. State the nature of its graph, the coordinates of the turning point (vertex), and the roots of the equation x² - 4 = 0.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>Given Quadratic Function:</b><br>\n            y = x² - 4<br><br>\n            <b>Step 1: Value Table (-3 ≤ x ≤ 3):</b><br>\n            <table style=\"width:100%; max-width:440px; border-collapse:collapse; margin:10px 0; text-align:center;\" border=\"1\">\n              <tr style=\"background:#f1f5f9; color:#334155; font-weight:700;\">\n                <th style=\"padding:5px;\">x</th><td>-3</td><td>-2</td><td>-1</td><td>0</td><td>1</td><td>2</td><td>3</td>\n              </tr>\n              <tr>\n                <th style=\"padding:5px; background:#f8fafc;\">x²</th><td>9</td><td>4</td><td>1</td><td>0</td><td>1</td><td>4</td><td>9</td>\n              </tr>\n              <tr>\n                <th style=\"padding:5px; background:#f8fafc;\">-4</th><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td>\n              </tr>\n              <tr style=\"background:#e0f2fe; color:#0369a1; font-weight:700;\">\n                <th style=\"padding:5px;\">y</th>\n                <td>5</td>\n                <td style=\"color:#dc2626; background:#fef2f2;\">0</td>\n                <td>-3</td>\n                <td style=\"color:#7c3aed; background:#f5f3ff;\">-4</td>\n                <td>-3</td>\n                <td style=\"color:#dc2626; background:#fef2f2;\">0</td>\n                <td>5</td>\n              </tr>\n            </table>\n            <b>Step 2: Points to Plot:</b><br>\n            (-3, 5), (-2, 0), (-1, -3), (0, -4), (1, -3), (2, 0), (3, 5)<br><br>\n            <b>Step 3: Parabola Graph Diagram:</b><br>\n            <div style=\"text-align:center; margin:12px 0;\">\n              <svg width=\"340\" height=\"280\" viewBox=\"0 0 340 280\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_q6\" width=\"25\" height=\"25\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 25 0 L 0 0 0 25\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                </defs>\n                <rect width=\"340\" height=\"280\" fill=\"url(#grid_u3_q6)\" />\n                <!-- Axes -->\n                <line x1=\"20\" y1=\"150\" x2=\"320\" y2=\"150\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"320,150 312,146 312,154\" fill=\"#334155\" />\n                <text x=\"322\" y=\"154\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">X</text>\n                <line x1=\"170\" y1=\"265\" x2=\"170\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"170,15 166,23 174,23\" fill=\"#334155\" />\n                <text x=\"166\" y=\"12\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">Y</text>\n                <text x=\"156\" y=\"164\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">O</text>\n                <!-- Parabola curve -->\n                <path d=\"M 74 70 C 95 140 130 214 170 214 C 210 214 245 140 266 70\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"3\" />\n                <!-- Roots -->\n                <circle cx=\"106\" cy=\"150\" r=\"4.5\" fill=\"#dc2626\" />\n                <text x=\"76\" y=\"142\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">(-2, 0)</text>\n                <circle cx=\"234\" cy=\"150\" r=\"4.5\" fill=\"#dc2626\" />\n                <text x=\"238\" y=\"142\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">(2, 0)</text>\n                <!-- Vertex -->\n                <circle cx=\"170\" cy=\"214\" r=\"4.5\" fill=\"#7c3aed\" />\n                <text x=\"125\" y=\"235\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">Vertex (0, -4)</text>\n                <!-- Equation label box -->\n                <rect x=\"25\" y=\"25\" width=\"125\" height=\"38\" rx=\"6\" fill=\"#f5f3ff\" stroke=\"#8b5cf6\" />\n                <text x=\"33\" y=\"42\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">y = x² - 4</text>\n                <text x=\"33\" y=\"55\" font-size=\"10\" font-weight=\"700\" fill=\"#7c3aed\">Roots: x = -2, 2</text>\n              </svg>\n            </div>\n            <b>Step 4: Nature of Graph:</b><br>\n            Joining the points with a smooth continuous curve gives a <b>Parabola opening upwards</b>.<br><br>\n            <b>Step 5: Vertex (Turning Point):</b><br>\n            Minimum point of the parabola is at <b>(0, -4)</b>.<br><br>\n            <b>Step 6: Roots of x² - 4 = 0:</b><br>\n            The curve intersects the X-axis (y = 0) at (-2, 0) and (2, 0).<br>\n            Therefore, the roots are <b>x = -2 and x = 2</b> (Real and unequal roots).<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              Graph: Upward Parabola &nbsp;|&nbsp; Vertex: (0, -4) &nbsp;|&nbsp; Roots: x = -2, 2\n            </div>\n          </div>",
          "audioScript": "For quadratic function y equals x squared minus 4, prepare table for x from minus 3 to plus 3. The points are (-3, 5), (-2, 0), (-1, -3), (0, -4), (1, -3), (2, 0), and (3, 5). Plotting these points and joining them with a smooth curve yields an upward parabola shown on the graph. The turning point or vertex is (0, -4). The curve intersects the x-axis at x equals minus 2 and x equals 2, which are the real roots of the equation.",
          "blackboard": {
            "title": "Quadratic Graph: y = x² - 4, Vertex & Roots",
            "engTitle": "Quadratic Graph: y = x² - 4, Vertex & Roots",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① Table of Values (-3 ≤ x ≤ 3)",
                "badgeEn": "① Table of Values (-3 ≤ x ≤ 3)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 4</b></div>\n            <div class=\"bb-line\">x: &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;&nbsp;0, &nbsp;&nbsp;1, &nbsp;2, &nbsp;3</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;5, &nbsp;&nbsp;0, &nbsp;-3, &nbsp;-4, &nbsp;-3, &nbsp;0, &nbsp;5</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 4</b></div>\n            <div class=\"bb-line\">x: &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;&nbsp;0, &nbsp;&nbsp;1, &nbsp;2, &nbsp;3</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;5, &nbsp;&nbsp;0, &nbsp;-3, &nbsp;-4, &nbsp;-3, &nbsp;0, &nbsp;5</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: y சமம் x ஸ்கொயர் கழித்தல் 4-க்கு x மதிப்புகள் கழித்தல் 3 முதல் 3 வரை அட்டவணை அமைப்போம். y மதிப்புகள் 5, 0, கழித்தல் 3, கழித்தல் 4, கழித்தல் 3, 0, 5 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: Construct the table for y equals x squared minus 4 for x from minus 3 to 3. The y values are 5, 0, minus 3, minus 4, minus 3, 0, and 5."
              },
              {
                "stepNum": 2,
                "badge": "② Plot Parabola Graph & Vertex (0, -4)",
                "badgeEn": "② Plot Parabola Graph & Vertex (0, -4)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Smooth curve is a <b>Parabola opening upwards</b>.</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Minimum Turning Point (Vertex) = <b>(0, -4)</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Smooth curve is a <b>Parabola opening upwards</b>.</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Minimum Turning Point (Vertex) = <b>(0, -4)</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: புள்ளிகளைக் குறித்து இணைத்தால் மேல்நோக்கித் திறந்த பரவளையம் கிடைக்கும். இதன் மிகக் குறைந்த திரும்பும் புள்ளியான உச்சிப் புள்ளி பூஜ்ஜியம், கழித்தல் 4 ஆகும்.",
                "audioScriptEn": "Step 2: Plot the points and draw a smooth curve. It forms a parabola opening upwards with its lowest turning point, the vertex, at 0 comma minus 4."
              },
              {
                "stepNum": 3,
                "badge": "③ Read X-Intercepts & Roots x = -2, 2",
                "badgeEn": "③ Read X-Intercepts & Roots x = -2, 2",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The curve cuts the X-axis at <b>(-2, 0)</b> and <b>(2, 0)</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Result: Vertex (0, -4) | Roots: x = -2, 2</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The curve cuts the X-axis at <b>(-2, 0)</b> and <b>(2, 0)</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Result: Vertex (0, -4) | Roots: x = -2, 2</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: பரவளையம் X-அச்சை கழித்தல் 2, பூஜ்ஜியம் மற்றும் 2, பூஜ்ஜியம் ஆகிய புள்ளிகளில் வெட்டுவதால், மூலங்கள் x சமம் கழித்தல் 2 மற்றும் x சமம் 2 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: The parabola crosses the X-axis at minus 2 comma 0 and 2 comma 0. Therefore, the roots of x squared minus 4 equals 0 are x equals minus 2 and 2. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        }
      ]
    }
  ]
};
