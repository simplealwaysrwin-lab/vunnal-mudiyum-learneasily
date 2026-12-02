// 10-ஆம் வகுப்பு கணிதம் - அலகு 3: இயற்கணிதம் (Algebra)
// தமிழ்நாடு சமச்சீர் கல்வி வினா-விடை வழிகாட்டி (தமிழ் வழி)

const MATHS_TM_UNIT_3_DATA = {
  "unitId": "math_tm_u3",
  "unitName": "அலகு 3: இயற்கணிதம்",
  "subject": "கணிதம் (தமிழ் வழி)",
  "syllabus": "தமிழ்நாடு அரசு சமச்சீர் கல்வி 10-ஆம் வகுப்பு கணிதம்",
  "formulas": [
    {
      "title": "பல்லுறுப்புக் கோவைகளின் தொடர்பு",
      "rule": "f(x) × g(x) = மீ.பொ.வ [f(x), g(x)] × மீ.பொ.ம [f(x), g(x)]"
    },
    {
      "title": "இருபடிச் சமன்பாட்டின் சூத்திரம்",
      "rule": "x = [-b ± √(b² - 4ac)] / (2a)"
    },
    {
      "title": "தன்மைகாட்டி (Discriminant)",
      "rule": "Δ = b² - 4ac; Δ > 0 எனில் மெய் & சமமற்றவை; Δ = 0 எனில் மெய் & சமமானவை; Δ < 0 எனில் மெய் மூலங்கள் இல்லை"
    },
    {
      "title": "மூலங்களுக்கும் கெழுக்களுக்கும் உள்ள தொடர்பு",
      "rule": "α + β = -b/a மற்றும் αβ = c/a; இருபடிச் சமன்பாடு: x² - (α + β)x + αβ = 0"
    },
    {
      "title": "அணிகளின் பெருக்கல் விதி",
      "rule": "A_{m × n} மற்றும் B_{n × p} எனில் AB_{m × p} சாத்தியமாகும் (A-ன் நிரல்களின் எண்ணிக்கை = B-ன் நிரைகளின் எண்ணிக்கை)"
    },
    {
      "title": "இடமாற்று அணியின் பண்பு",
      "rule": "(A^T)^T = A, (A + B)^T = A^T + B^T, மற்றும் (AB)^T = B^T A^T"
    }
  ],
  "subSections": [
    {
      "id": "sec_math_tm_3_1",
      "title": "பகுதி 1: மூன்று மாறிகளில் நேரியல் சமன்பாடுகள் & மீ.பொ.வ",
      "author": "இயற்கணிதம் - பயிற்சி 3.1 & 3.2",
      "questions": [
        {
          "id": "m_tm_3_1_1",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "examTag": "அரசுத் தேர்வு",
          "q": "x² - 2x - 24 மற்றும் x² - kx - 6 ஆகியவற்றின் மீ.பொ.வ (x - 6) எனில், k-ன் மதிப்பு காண்க.",
          "options": [
            "அ) 3",
            "ஆ) 5",
            "இ) 6",
            "ஈ) 8"
          ],
          "ans": "விடை: <b>ஆ) 5</b><br>விளக்கம்: (x - 6) என்பது பொதுக் காரணி என்பதால் x = 6 எனில் சமன்பாடு பூஜ்ஜியமாகும். 6² - 6k - 6 = 0 ⇒ 30 - 6k = 0 ⇒ 6k = 30 ⇒ <b>k = 5</b>.",
          "ansTamil": "காரணித் தேற்றப்படி x = 6 எனப் பிரதியிட k = 5 கிடைக்கிறது."
        },
        {
          "id": "m_tm_3_1_2",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examYear": "2023",
          "examTag": "2023*",
          "q": "பின்வரும் பல்லுறுப்புக் கோவைகளின் மீ.பொ.வ (HCF / GCD) காண்க:<br>16x³y² மற்றும் 24xy³z",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கொடுக்கப்பட்ட கோவைகள்:<br>\n            • 16x³y² = 2⁴ × x³ × y²<br>\n            • 24xy³z = 2³ × 3 × x × y³ × z<br><br>\n            எண்களின் மீ.பொ.வ (16, 24) = 8 = 2³.<br>\n            மாறிகளின் குறைந்த அடுக்குகள்:<br>\n            • x-ன் குறைந்த அடுக்கு = x<br>\n            • y-ன் குறைந்த அடுக்கு = y²<br>\n            எனவே, <b>மீ.பொ.வ = 8xy²</b> ஆகும்.\n          </div>",
          "ansTamil": "எண்களின் பொதுக் காரணி 8 மற்றும் மாறிகளின் மீச்சிறு பொது அடுக்குகள் xy².",
          "blackboard": {
            "title": "16x³y² மற்றும் 24xy³z-ன் மீ.பொ.வ (GCD)",
            "engTitle": "GCD of 16x³y² and 24xy³z",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① காரணிகளாகப் பிரித்தல்",
                "badgeEn": "① Factorise Both Terms",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: எண்கள் மற்றும் மாறிகளைப் பிரித்து எழுதுதல்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• 16x³y² = <b>2⁴ × x³ × y²</b></div>\n            <div class=\"bb-line\">• 24xy³z = <b>2³ × 3 × x¹ × y³ × z¹</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Break into Prime & Variable Factors</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• 16x³y² = <b>2⁴ × x³ × y²</b></div>\n            <div class=\"bb-line\">• 24xy³z = <b>2³ × 3 × x¹ × y³ × z¹</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் இரண்டு உறுப்புகளையும் காரணிகளாகப் பிரிப்போம். 16 x கியூப் y ஸ்கொயர் என்பது 2 அடுக்கு 4 பெருக்கல் x அடுக்கு 3 பெருக்கல் y அடுக்கு 2. 24 x y கியூப் z என்பது 2 அடுக்கு 3 பெருக்கல் 3 பெருக்கல் x பெருக்கல் y அடுக்கு 3 பெருக்கல் z.",
                "audioScriptEn": "Step 1: First let us break both terms into factors. 16 x cubed y squared equals 2 to the power 4 times x cubed times y squared. 24 x y cubed z equals 2 cubed times 3 times x times y cubed times z."
              },
              {
                "stepNum": 2,
                "badge": "② குறைந்த அடுக்குகள் ➔ மீ.பொ.வ = 8xy²",
                "badgeEn": "② Pick Lowest Common Powers ➔ GCD = 8xy²",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• எண்கள் மீ.பொ.வ(16, 24) = 2³ = <b>8</b></div>\n            <div class=\"bb-line\">• பொது மாறிகளின் குறைந்த அடுக்கு: <b>x¹</b> மற்றும் <b>y²</b> (z பொதுவல்ல)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: மீ.பொ.வ (GCD) = 8xy²</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• Numerical GCD(16, 24) = 2³ = <b>8</b></div>\n            <div class=\"bb-line\">• Lowest powers of common variables: <b>x¹</b> and <b>y²</b> (z is not common)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: GCD = 8xy²</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: மீ.பொ.வ காண, பொதுவானவற்றின் குறைந்த அடுக்கை எடுக்க வேண்டும். 16 மற்றும் 24-ன் மீ.பொ.வ 8. x-ன் குறைந்த அடுக்கு x, y-ன் குறைந்த அடுக்கு y ஸ்கொயர். z முதல் உறுப்பில் இல்லை. எனவே விடை 8 x y ஸ்கொயர்.",
                "audioScriptEn": "Step 2: To find GCD, take the lowest power of common factors. GCD of 16 and 24 is 8. For x, the lowest power is x. For y, it is y squared. Since z is missing in the first term, leave it out. Therefore, GCD is 8 x y squared."
              }
            ]
          }
        },
        {
          "id": "m_tm_3_1_3",
          "videoUrl": "https://youtu.be/8zuChWmJTIk",
          "type": "5m",
          "mark": "5 மதிப்பெண்",
          "isImportant": true,
          "diagramCaption": "கரும்பலகைத் தீர்வு: மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாட்டுத் தொகுப்பு (Tap to Zoom)",
          "blackboard": {
            "title": "மூன்று மாறி நேரியல் சமன்பாட்டுத் தொகுப்பு",
            "engTitle": "Solve Linear System in 3 Variables",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① y-ஐ நீக்கி சமன்பாடு (4) காணல்",
                "badgeEn": "① Eliminate y Using (1) + (2)",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: சமன்பாடுகள் (1) & (2)-லிருந்து y-ஐ நீக்குதல்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">(1) x + y + z = 5 &nbsp;|&nbsp; (2) 2x - y + z = 9 &nbsp;|&nbsp; (3) x - 2y + 3z = 16</div>\n            <div class=\"bb-line\">(1) + (2) ➔ (x + y + z) + (2x - y + z) = 5 + 9</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">➔ 3x + 2z = 14 &nbsp;---- (4)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Add Equations (1) and (2) to Eliminate y</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">(1) x + y + z = 5 &nbsp;|&nbsp; (2) 2x - y + z = 9 &nbsp;|&nbsp; (3) x - 2y + 3z = 16</div>\n            <div class=\"bb-line\">(1) + (2) ➔ (x + y + z) + (2x - y + z) = 5 + 9</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">➔ 3x + 2z = 14 &nbsp;---- (4)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட மூன்று சமன்பாடுகளை 1, 2, 3 எனக் குறிப்போம். சமன்பாடு 1-ல் கூட்டல் y-ம், சமன்பாடு 2-ல் கழித்தல் y-ம் உள்ளதால், இரண்டையும் நேரடியாகக் கூட்டினால் y நீங்கும். x கூட்டல் 2x சமம் 3x, z கூட்டல் z சமம் 2z, 5 கூட்டல் 9 சமம் 14. எனவே 3x கூட்டல் 2z சமம் 14, இது சமன்பாடு 4.",
                "audioScriptEn": "Step 1: Label the equations 1, 2, and 3. Notice equation 1 has plus y and equation 2 has minus y. Simply add equations 1 and 2 to cancel y directly. x plus 2x is 3x, z plus z is 2z, and 5 plus 9 is 14. So 3x plus 2z equals 14, call this equation 4."
              },
              {
                "stepNum": 2,
                "badge": "② 2×(1) + (3) மூலம் சமன்பாடு (5) காணல்",
                "badgeEn": "② Eliminate y Again Using 2×(1) + (3)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">2 × (1) ➔ 2x + 2y + 2z = 10</div>\n            <div class=\"bb-line\">(3) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;➔ &nbsp;x - 2y + 3z = 16</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">கூட்டினால் ➔ 3x + 5z = 26 &nbsp;---- (5)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">2 × (1) ➔ 2x + 2y + 2z = 10</div>\n            <div class=\"bb-line\">(3) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;➔ &nbsp;x - 2y + 3z = 16</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">Adding ➔ 3x + 5z = 26 &nbsp;---- (5)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: மீண்டும் y-ஐ நீக்க, சமன்பாடு 1-ஐ 2-ஆல் பெருக்கி 2x கூட்டல் 2y கூட்டல் 2z சமம் 10 என எழுதி, சமன்பாடு 3 உடன் கூட்டுவோம். 2y மற்றும் கழித்தல் 2y நீங்கும். நமக்கு 3x கூட்டல் 5z சமம் 26 கிடைக்கும், இது சமன்பாடு 5.",
                "audioScriptEn": "Step 2: Now eliminate y again using equations 1 and 3. Multiply equation 1 by 2 to get 2x plus 2y plus 2z equals 10, then add to equation 3. Plus 2y and minus 2y cancel out, leaving 3x plus 5z equals 26, call this equation 5."
              },
              {
                "stepNum": 3,
                "badge": "③ (5) - (4) கழித்து z = 4 காணல்",
                "badgeEn": "③ Subtract (4) from (5) to Find z = 4",
                "chalkHtml": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">(3x + 5z) - (3x + 2z) = 26 - 14</div>\n            <div class=\"bb-line\">3z = 12 &nbsp;➔&nbsp; z = 12 ÷ 3</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">z = 4</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">(3x + 5z) - (3x + 2z) = 26 - 14</div>\n            <div class=\"bb-line\">3z = 12 &nbsp;➔&nbsp; z = 12 ÷ 3</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">z = 4</div>\n          </div>",
                "audioScriptTa": "படி மூன்று: சமன்பாடு 4 மற்றும் 5 இரண்டிலும் 3x உள்ளது. எனவே 5-லிருந்து 4-ஐக் கழித்தால் 3x நீங்கும். 5z கழித்தல் 2z சமம் 3z; 26 கழித்தல் 14 சமம் 12. 12-ஐ 3-ஆல் வகுத்தால் z சமம் 4.",
                "audioScriptEn": "Step 3: Both equations 4 and 5 have 3x. Subtract equation 4 from equation 5 to eliminate x. 5z minus 2z gives 3z, and 26 minus 14 gives 12. Dividing by 3 gives z equals 4."
              },
              {
                "stepNum": 4,
                "badge": "④ x = 2, y = -1 & இறுதி விடை",
                "badgeEn": "④ Back-Substitute to Find x & y",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• z = 4-ஐ (4)-ல் இட: 3x + 2(4) = 14 ➔ 3x = 6 ➔ <b>x = 2</b></div>\n            <div class=\"bb-line\">• x = 2, z = 4-ஐ (1)-ல் இட: 2 + y + 4 = 5 ➔ <b>y = -1</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: x = 2, y = -1, z = 4</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• Put z = 4 in (4): 3x + 2(4) = 14 ➔ 3x = 6 ➔ <b>x = 2</b></div>\n            <div class=\"bb-line\">• Put x = 2, z = 4 in (1): 2 + y + 4 = 5 ➔ <b>y = -1</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution: x = 2, y = -1, z = 4</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி நான்கு: z சமம் 4-ஐ சமன்பாடு 4-ல் பிரதியிட்டால், 3x கூட்டல் 8 சமம் 14, எனவே 3x சமம் 6, x சமம் 2. அடுத்து x சமம் 2, z சமம் 4-ஐ சமன்பாடு 1-ல் பிரதியிட்டால், 2 கூட்டல் y கூட்டல் 4 சமம் 5, எனவே y சமம் கழித்தல் 1. இறுதித் தீர்வு: x சமம் 2, y சமம் கழித்தல் 1, z சமம் 4. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 4: Substitute z equals 4 into equation 4: 3x plus 8 equals 14, so 3x equals 6, giving x equals 2. Next, substitute x equals 2 and z equals 4 into equation 1: 2 plus y plus 4 equals 5, giving y equals minus 1. Therefore, the final solution is x equals 2, y equals minus 1, and z equals 4. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          },
          "q": "பின்வரும் மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாட்டுத் தொகுப்பைத் தீர்க்க:<br>x + y + z = 5<br>2x - y + z = 9<br>x - 2y + 3z = 16",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கொடுக்கப்பட்ட சமன்பாடுகள்:<br>\n            (1) x + y + z = 5<br>\n            (2) 2x - y + z = 9<br>\n            (3) x - 2y + 3z = 16<br><br>\n            <b>படி 1: y-ஐ நீக்க (1) மற்றும் (2)-ஐக் கூட்டுக:</b><br>\n            (x + y + z) + (2x - y + z) = 5 + 9<br>\n            <b>3x + 2z = 14</b> ---- (4)<br><br>\n            <b>படி 2: (1)-ஐ 2-ஆல் பெருக்கி (3)-உடன் கூட்டுக:</b><br>\n            2 × (1) ⇒ 2x + 2y + 2z = 10<br>\n            (3) ⇒ x - 2y + 3z = 16<br>\n            கூட்ட: <b>3x + 5z = 26</b> ---- (5)<br><br>\n            <b>படி 3: (5)-லிருந்து (4)-ஐக் கழிக்க:</b><br>\n            (3x + 5z) - (3x + 2z) = 26 - 14<br>\n            3z = 12 ⇒ <b>z = 4</b><br><br>\n            <b>படி 4: z = 4 என (4)-ல் பிரதியிட:</b><br>\n            3x + 2(4) = 14 ⇒ 3x + 8 = 14 ⇒ 3x = 6 ⇒ <b>x = 2</b><br><br>\n            <b>படி 5: x = 2, z = 4 என (1)-ல் பிரதியிட:</b><br>\n            2 + y + 4 = 5 ⇒ y + 6 = 5 ⇒ <b>y = -1</b><br><br>\n            <b>தீர்வு: x = 2, y = -1, z = 4</b>\n          </div>",
          "noVoice": true,
          "checkpoints": [
            {
              "q": "1. மூன்று மாறிகளில் அமைந்த ஒருபடிச் சமன்பாடுகளை நீக்கல் முறையில் தீர்ப்பதன் முதன்மை நோக்கம் என்ன?",
              "options": [
                "அ. முதல் படியிலேயே மூன்று மாறிகளின் மதிப்புகளையும் ஒரே நேரத்தில் கண்டறிதல்",
                "ஆ. சமன்பாடுகளை இருபடிச் சமன்பாடுகளாக மாற்றுதல்",
                "இ. சமன்பாடுகளை இரு மாறிகளில் அமைந்த இரு சமன்பாடுகளாகக் குறைத்தல்",
                "ஈ. அனைத்து மாறிகளையும் நீக்கி மாறிலியைக் கண்டறிதல்"
              ],
              "ans": 2,
              "explanation": "மூன்று மாறிகள் கொண்ட சமன்பாடுகளைத் தீர்க்கும்போது, ஏதேனும் இரு சமன்பாடுகளை இணைத்து ஒரு மாறியை நீக்குவதன் மூலம், அதனை இரு மாறிகளில் அமைந்த இரு சமன்பாடுகளாக மாற்றுவதே முதல் நோக்கம்."
            },
            {
              "q": "2. x + y + z = 5 என்ற முதல் சமன்பாட்டில் x = 2 மற்றும் y = 1 எனில், z-ன் மதிப்பு என்ன?",
              "options": [
                "அ. 1",
                "ஆ. 2",
                "இ. 3",
                "ஈ. 4"
              ],
              "ans": 1,
              "explanation": "x = 2, y = 1 எனப் பிரதியிட: 2 + 1 + z = 5 => 3 + z = 5 => z = 2."
            },
            {
              "q": "3. (1) x + y + z = 5 மற்றும் (2) 2x - y + z = 9 ஆகிய இரு சமன்பாடுகளையும் கூட்டினால் கிடைக்கும் சமன்பாடு எது?",
              "options": [
                "அ. 3x + y = 14",
                "ஆ. 3x - 2y + 2z = 14",
                "இ. x + 2y = 4",
                "ஈ. 3x + 2z = 14"
              ],
              "ans": 3,
              "explanation": "(x + y + z = 5) மற்றும் (2x - y + z = 9)-ஐக் கூட்டும்போது +y மற்றும் -y நீங்கி, 3x + 2z = 14 (சமன்பாடு 4) கிடைக்கிறது."
            },
            {
              "q": "4. இச்சமன்பாட்டுத் தொகுப்பின் தீர்வில் 'x'-ன் மதிப்பு என்ன?",
              "options": [
                "அ. 2",
                "ஆ. 3",
                "இ. 4",
                "ஈ. 5"
              ],
              "ans": 0,
              "explanation": "சமன்பாடு (4): 3x + 2z = 14. இதில் z = 4 எனப் பிரதியிட: 3x + 2(4) = 14 => 3x + 8 = 14 => 3x = 6 => x = 2."
            },
            {
              "q": "5. இச்சமன்பாட்டுத் தொகுப்பின் தீர்வில் 'y'-ன் மதிப்பு என்ன?",
              "options": [
                "அ. 2",
                "ஆ. 1",
                "இ. 0",
                "ஈ. -1"
              ],
              "ans": 3,
              "explanation": "x = 2, z = 4 என சமன்பாடு (1)-ல் பிரதியிட: 2 + y + 4 = 5 => y + 6 = 5 => y = 5 - 6 = -1."
            },
            {
              "q": "6. இச்சமன்பாட்டுத் தொகுப்பின் தீர்வில் 'z'-ன் மதிப்பு என்ன?",
              "options": [
                "அ. 4",
                "ஆ. 1",
                "இ. 5",
                "ஈ. 7"
              ],
              "ans": 0,
              "explanation": "சமன்பாடு (5) - (4) கழிக்க: (3x + 5z) - (3x + 2z) = 26 - 14 => 3z = 12 => z = 4."
            },
            {
              "q": "7. பொதுவாக மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாட்டுத் தொகுப்பைத் தீர்க்கப் பயன்படாத முறை எது?",
              "options": [
                "அ. காஸியன் நீக்கல் முறை",
                "ஆ. அணிக்கோவை முறை (கிராமரின் விதி)",
                "இ. பிரதியிடல் முறை",
                "ஈ. பித்தாகரஸ் தேற்றம்"
              ],
              "ans": 3,
              "explanation": "பித்தாகரஸ் தேற்றம் வடிவியலில் செங்கோண முக்கோணங்களுக்குப் பயன்படுவது; இயற்கணித நேரியல் சமன்பாடுகளைத் தீர்க்கப் பயன்படாது."
            },
            {
              "q": "8. தீர்வு (x = 2, y = -1, z = 4)-ஐ சமன்பாடு 3-ல் (x - 2y + 3z = 16) பிரதியிட்டுச் சரிபார்த்தால் சரியா?",
              "options": [
                "அ. தவறு, 10 வருகிறது",
                "ஆ. தவறு, 14 வருகிறது",
                "இ. தவறு, 18 வருகிறது",
                "ஈ. சரி, 2 - 2(-1) + 3(4) = 2 + 2 + 12 = 16"
              ],
              "ans": 3,
              "explanation": "2 - 2(-1) + 3(4) = 2 + 2 + 12 = 16 (இடப்பக்கம் = வலப்பக்கம்), எனவே தீர்வு சரியானது என உறுதி செய்யப்படுகிறது!"
            },
            {
              "q": "9. ஒருங்கமைவு உடைய மற்றும் ஒரே ஒரு தீர்வு கொண்ட மூன்று மாறிகளில் அமைந்த சமன்பாட்டுத் தொகுதி 3D வெளியில் எதனைக் குறிக்கும்?",
              "options": [
                "அ. மூன்று தளங்கள் ஒரே ஒரு புள்ளியில் வெட்டிக்கொள்வதைக் குறிக்கும்",
                "ஆ. மூன்று இணை தளங்களைக் குறிக்கும்",
                "இ. ஒரே தளம் மூன்று முறை அமைவதைக் குறிக்கும்",
                "ஈ. 2D தளத்தில் மூன்று வெட்டும் கோடுகளைக் குறிக்கும்"
              ],
              "ans": 0,
              "explanation": "மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாடுகள் முப்பரிமாணத்தில் (3D) தளங்களைக் குறிக்கும். ஒரே ஒரு தீர்வு (x, y, z) இருக்கும்போது, மூன்று தளங்களும் ஒரு பொதுப் புள்ளியில் வெட்டிக்கொள்கின்றன."
            },
            {
              "q": "10. ஒரு சமன்பாட்டுத் தொகுப்பிற்கு எண்ணற்ற தீர்வுகள் உள்ளன என்பதை நீக்கல் முறையில் தீர்க்கும்போது எப்படி அறியலாம்?",
              "options": [
                "அ. 0 = 0 போன்ற உண்மை முற்றொருமை கிடைக்கும்",
                "ஆ. 0 = 5 போன்ற தவறான கூற்று கிடைக்கும்",
                "இ. ஒரே ஒரு (x, y, z) புள்ளி மட்டும் கிடைக்கும்",
                "ஈ. அனைத்து மாறிகளின் மதிப்பும் பூஜ்ஜியமாகும்"
              ],
              "ans": 0,
              "explanation": "நீக்கல் முறையில் தீர்க்கும்போது மாறிகள் நீங்கி 0 = 0 என்ற மெய்க் கூற்று (முற்றொருமை) கிடைத்தால், அத்தொகுப்பிற்கு எண்ணற்ற தீர்வுகள் உண்டு."
            }
          ],
          "ansTamil": "படிநிலையாக மாறிகளை நீக்கும் முறை மூலம் x=2, y=-1, z=4 பெறப்படுகிறது."
        }
      ]
    },
    {
      "id": "sec_math_tm_3_2",
      "title": "பகுதி 2: பல்லுறுப்புக் கோவையின் வர்க்கமூலம் & இருபடிச் சமன்பாடுகள்",
      "author": "இயற்கணிதம் - பயிற்சி 3.8 & 3.13",
      "questions": [
        {
          "id": "m_tm_3_2_1",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "2x² - 4x + 1 = 0 என்ற சமன்பாட்டின் தன்மைகாட்டி (Δ)-ன் மதிப்பு என்ன?",
          "options": [
            "அ) 8",
            "ஆ) -8",
            "இ) 0",
            "ஈ) 16"
          ],
          "ans": "விடை: <b>அ) 8</b><br>விளக்கம்: a = 2, b = -4, c = 1. Δ = b² - 4ac = (-4)² - 4(2)(1) = 16 - 8 = <b>8</b> (Δ > 0, எனவே மூலங்கள் மெய் மற்றும் சமமற்றவை).",
          "ansTamil": "தன்மைகாட்டி Δ = b² - 4ac = 8 ஆகும்."
        },
        {
          "id": "m_tm_3_2_2",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examTag": "அரசு மாதிரி",
          "q": "மூலங்களின் கூடுதல் -9 மற்றும் பெருக்கற்பலன் 20 கொண்ட இருபடிச் சமன்பாட்டைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கொடுக்கப்பட்டவை:<br>\n            • மூலங்களின் கூடுதல் (α + β) = -9<br>\n            • மூலங்களின் பெருக்கற்பலன் (αβ) = 20<br><br>\n            இருபடிச் சமன்பாட்டின் பொது வடிவம்:<br>\n            <b>x² - (மூலங்களின் கூடுதல்)x + (மூலங்களின் பெருக்கற்பலன்) = 0</b><br><br>\n            மதிப்புகளைப் பிரதியிட:<br>\n            x² - (-9)x + 20 = 0<br>\n            <b>x² + 9x + 20 = 0</b>\n          </div>",
          "ansTamil": "x² - (கூடுதல்)x + பெருக்கல் = 0 என்ற சூத்திரத்தைப் பயன்படுத்தி x² + 9x + 20 = 0 பெறப்படுகிறது.",
          "blackboard": {
            "title": "இருபடிச் சமன்பாடு அமைத்தல் (கூடுதல் = -9, பெருக்கல் = 20)",
            "engTitle": "Form Quadratic Equation (Sum = -9, Product = 20)",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① சூத்திரம் & கொடுக்கப்பட்ட மதிப்புகள்",
                "badgeEn": "① Standard Formula & Given Values",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">மூலங்களின் கூடுதல் (α + β) = <b>-9</b>, &nbsp; பெருக்கற்பலன் (αβ) = <b>20</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">சூத்திரம்: x² - (கூடுதல்)x + (பெருக்கற்பலன்) = 0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Sum of roots (α + β) = <b>-9</b>, &nbsp; Product (αβ) = <b>20</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Formula: x² - (Sum of roots)x + (Product of roots) = 0</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: மூலங்களின் கூடுதல் கழித்தல் 9 மற்றும் பெருக்கற்பலன் 20 எனக் கொடுக்கப்பட்டுள்ளது. இருபடிச் சமன்பாடு அமைக்கும் சூத்திரம்: x ஸ்கொயர் கழித்தல் கூடுதல் பெருக்கல் x, கூட்டல் பெருக்கற்பலன் சமம் பூஜ்ஜியம்.",
                "audioScriptEn": "Step 1: Given sum of roots is minus 9 and product is 20. The standard quadratic formula is: x squared minus sum of roots times x plus product of roots equals 0."
              },
              {
                "stepNum": 2,
                "badge": "② பிரதியிட்டு சுருக்குதல் ➔ x² + 9x + 20 = 0",
                "badgeEn": "② Substitute & Simplify ➔ x² + 9x + 20 = 0",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">x² - (-9)x + 20 = 0 &nbsp;(கழித்தல் × கழித்தல் = கூட்டல்)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: x² + 9x + 20 = 0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">x² - (-9)x + 20 = 0 &nbsp;(Minus × Minus = Plus)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x² + 9x + 20 = 0</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: மதிப்புகளைப் பிரதியிட்டால், x ஸ்கொயர் கழித்தல் கழித்தல் 9x கூட்டல் 20 சமம் பூஜ்ஜியம். கழித்தல் பெருக்கல் கழித்தல் கூட்டலாகும். எனவே விடை x ஸ்கொயர் கூட்டல் 9x கூட்டல் 20 சமம் பூஜ்ஜியம்.",
                "audioScriptEn": "Step 2: Substituting the values, we get x squared minus minus 9x plus 20 equals 0. Since minus times minus becomes plus, the final equation is x squared plus 9x plus 20 equals 0."
              }
            ]
          }
        },
        {
          "id": "m_tm_3_2_3",
          "videoUrl": "https://youtu.be/C3djN9tURD8",
          "type": "5m",
          "mark": "5 மதிப்பெண்",
          "examYear": "2024",
          "examTag": "2024*",
          "isImportant": true,
          "q": "வகுத்தல் முறையில் 64x⁴ - 16x³ + 17x² - 2x + 1 என்ற பல்லுறுப்புக் கோவையின் வர்க்கமூலம் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு (வகுத்தல் முறை):</b><br>\n            படி 1: முதல் உறுப்பு 64x⁴. இதன் வர்க்கமூலம் <b>8x²</b>.<br>\n            (8x²) × (8x²) = 64x⁴ கழித்தால் 0 வரும்.<br><br>\n            படி 2: அடுத்த இரு உறுப்புகளைக் கீழே இறக்குக: -16x³ + 17x².<br>\n            ஈவை 2-ஆல் பெருக்க: 16x².<br>\n            (-16x³) / (16x²) = <b>-x</b>.<br>\n            (16x² - x) × (-x) = -16x³ + x².<br>\n            கழிக்க கிடைப்பது: 16x².<br><br>\n            படி 3: அடுத்த இரு உறுப்புகளைக் கீழே இறக்குக: 16x² - 2x + 1.<br>\n            புதிய வகுக்கி: 16x² - 2x.<br>\n            (16x²) / (16x²) = <b>+1</b>.<br>\n            (16x² - 2x + 1) × 1 = 16x² - 2x + 1.<br>\n            கழிக்க மீதி = 0.<br><br>\n            எனவே, <b>√(64x⁴ - 16x³ + 17x² - 2x + 1) = |8x² - x + 1|</b>\n          </div>",
          "noVoice": true,
          "checkpoints": [
            {
              "q": "1. 64x⁴ - 16x³ + 17x² - 2x + 1 என்ற பல்லுறுப்புக் கோவையின் வர்க்கமூலத்தின் முதல் உறுப்பு என்ன?",
              "options": [
                "அ. 8x²",
                "ஆ. 4x²",
                "இ. 16x²",
                "ஈ. 8x"
              ],
              "ans": 0,
              "explanation": "பல்லுறுப்புக் கோவையின் முதல் உறுப்பு 64x⁴. அதன் வர்க்கமூலம் 8x² ஆகும்."
            },
            {
              "q": "2. முதல் உறுப்பின் வர்க்கத்தைக் (8x²)² கழித்த பிறகு கிடைக்கும் முதல் மீதிக் கோவை எது?",
              "options": [
                "அ. 32x³ - 2x + 1",
                "ஆ. 16x³ + 17x² - 2x + 1",
                "இ. -8x³ + 17x²",
                "ஈ. -16x³ + 17x² - 2x + 1"
              ],
              "ans": 3,
              "explanation": "(8x²)² = 64x⁴-ஐக் கழித்த பின் மீதி -16x³ + 17x² - 2x + 1 கிடைக்கும்."
            },
            {
              "q": "3. மீதியின் முதல் உறுப்பை (-16x³), ஈவின் இருமடங்கால் (2 × 8x² = 16x²) வகுத்தால் கிடைக்கும் இரண்டாவது உறுப்பு எது?",
              "options": [
                "அ. 2x",
                "ஆ. x",
                "இ. -2x",
                "ஈ. -x"
              ],
              "ans": 3,
              "explanation": "(-16x³) / (16x²) = -x, இதுவே வர்க்கமூலத்தின் இரண்டாவது உறுப்பு ஆகும்."
            },
            {
              "q": "4. வகுத்தலின் இரண்டாவது படியில் பயன்படுத்தப்படும் முழுமையான வகுக்கும் கோவை எது?",
              "options": [
                "அ. 16x² - x",
                "ஆ. 8x² - x",
                "இ. 16x² - 2x",
                "ஈ. 8x² - 2x"
              ],
              "ans": 0,
              "explanation": "ஈவின் முதல் உறுப்பை இருமடங்காக்கி (16x²), புதிய உறுப்பைச் (-x) சேர்க்க 16x² - x கிடைக்கும்."
            },
            {
              "q": "5. (16x² - x)(-x)-ஐக் கழித்து, அடுத்த இரு உறுப்புகளை இறக்கிய பின் கிடைக்கும் புதிய கோவை என்ன?",
              "options": [
                "அ. 0",
                "ஆ. 8x² - 2x + 1",
                "இ. -2x + 1",
                "ஈ. 16x² - 2x + 1"
              ],
              "ans": 3,
              "explanation": "(-16x³ + 17x²) - (-16x³ + x²) = 16x². அடுத்த இரு உறுப்புகள் (-2x + 1)-ஐ இறக்க 16x² - 2x + 1 கிடைக்கும்."
            },
            {
              "q": "6. வர்க்கமூலக் கோவையின் மூன்றாவது உறுப்பு என்ன?",
              "options": [
                "அ. 1",
                "ஆ. -1",
                "இ. 2",
                "ஈ. x"
              ],
              "ans": 0,
              "explanation": "புதிய மீதியின் முதல் உறுப்பை (16x²), வகுக்கும் கோவையின் முதல் உறுப்பால் (16x²) வகுத்தால் (16x²/16x²) = +1 கிடைக்கும்."
            },
            {
              "q": "7. 64x⁴ - 16x³ + 17x² - 2x + 1-ன் வர்க்கமூலத்தின் இறுதி விடை என்ன?",
              "options": [
                "அ. |8x² + x + 1|",
                "ஆ. |8x² - x - 1|",
                "இ. |4x² - x + 1|",
                "ஈ. |8x² - x + 1|"
              ],
              "ans": 3,
              "explanation": "வர்க்கமூலத்தின் உறுப்புகள் 8x², -x, மற்றும் +1. எனவே வர்க்கமூலம் |8x² - x + 1| ஆகும்."
            },
            {
              "q": "8. முழு வர்க்கப் பல்லுறுப்புக் கோவைக்கு வகுத்தல் முறையின் இறுதியில் கிடைக்கும் மீதி என்ன?",
              "options": [
                "அ. 1",
                "ஆ. -1",
                "இ. x",
                "ஈ. 0"
              ],
              "ans": 3,
              "explanation": "கொடுக்கப்பட்ட கோவை ஒரு முழுவர்க்கம் என்பதால் வகுத்தலின் முடிவில் மீதி 0 ஆகும்."
            },
            {
              "q": "9. 4-ஆம் படி பல்லுறுப்புக் கோவையின் வர்க்கமூலம் காணும் முறையுடன் தொடர்புடைய இயற்கணித முற்றொருமை எது?",
              "options": [
                "அ. a² - b² = (a - b)(a + b)",
                "ஆ. (a + b)³ = a³ + 3a²b + 3ab² + b³",
                "இ. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca",
                "ஈ. (a + b)² = a² + 2ab + b²"
              ],
              "ans": 2,
              "explanation": "மூன்று உறுப்புகள் கொண்ட கோவையின் வர்க்க விரிவாக்கம் (a + b + c)² என்பதுடன் இவ்வகுத்தல் முறை தொடர்புடையது."
            },
            {
              "q": "10. 4-ஆம் படி பல்லுறுப்புக் கோவைக்கு வர்க்கமூலம் கண்டறிந்தால் கிடைக்கும் கோவையின் படி என்ன?",
              "options": [
                "அ. 2",
                "ஆ. 1",
                "இ. 3",
                "ஈ. 4"
              ],
              "ans": 0,
              "explanation": "வர்க்கமூலம் காணும்போது பல்லுறுப்புக் கோவையின் படி பாதியாகக் குறையும் (4 / 2 = 2)."
            }
          ],
          "ansTamil": "நீள் வகுத்தல் முறையில் வர்க்கமூலம் |8x² - x + 1| எனக் கணக்கிடப்படுகிறது.",
          "blackboard": {
            "title": "64x⁴ - 16x³ + 17x² - 2x + 1-ன் வர்க்கமூலம்",
            "engTitle": "Square Root of 64x⁴ - 16x³ + 17x² - 2x + 1",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① முதல் உறுப்பு: √(64x⁴) = 8x²",
                "badgeEn": "① First Term: √(64x⁴) = 8x²",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• √(64x⁴) = <b>8x²</b> &nbsp;(8x² × 8x² = 64x⁴)</div>\n            <div class=\"bb-line\">• 64x⁴ - 64x⁴ = 0 ➔ அடுத்த இரு உறுப்புகள் இறக்க: <b>-16x³ + 17x²</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• √(64x⁴) = <b>8x²</b> &nbsp;(8x² × 8x² = 64x⁴)</div>\n            <div class=\"bb-line\">• 64x⁴ - 64x⁴ = 0 ➔ Bring down next two terms: <b>-16x³ + 17x²</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதல் உறுப்பு 64 x அடுக்கு 4-ன் வர்க்கமூலம் 8x ஸ்கொயர். 8x ஸ்கொயர் பெருக்கல் 8x ஸ்கொயர் சமம் 64 x அடுக்கு 4. கழித்தால் பூஜ்ஜியம். இப்போது அடுத்த இரு உறுப்புகளான கழித்தல் 16x கியூப் கூட்டல் 17x ஸ்கொயரைக் கீழே இறக்குவோம்.",
                "audioScriptEn": "Step 1: Look at the first term, 64 x to the power 4. Its square root is 8x squared. Multiply 8x squared by 8x squared to get 64 x to the power 4. Subtracting gives 0. Now bring down the next two terms: minus 16x cubed plus 17x squared."
              },
              {
                "stepNum": 2,
                "badge": "② ஈவை இரட்டித்து 2-ம் உறுப்பு (-x) காணல்",
                "badgeEn": "② Double Quotient & Find Second Term (-x)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">• ஈவை இரட்டிக்க: 2 × (8x²) = <b>16x²</b></div>\n            <div class=\"bb-line\">• வகுக்க: (-16x³) ÷ (16x²) = <b>-x</b></div>\n            <div class=\"bb-line\">• (16x² - x) × (-x) = -16x³ + x²</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">கழிக்க (-16x³ + 17x²) - (-16x³ + x²) = <b>16x²</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">• Double quotient: 2 × (8x²) = <b>16x²</b></div>\n            <div class=\"bb-line\">• Divide: (-16x³) ÷ (16x²) = <b>-x</b></div>\n            <div class=\"bb-line\">• Multiply: (16x² - x) × (-x) = -16x³ + x²</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Subtract from (-16x³ + 17x²) ➔ Remainder = <b>16x²</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: ஈவான 8x ஸ்கொயரை 2-ஆல் பெருக்கினால் 16x ஸ்கொயர் கிடைக்கும். இப்போது கழித்தல் 16x கியூபை 16x ஸ்கொயரால் வகுத்தால் கழித்தல் x கிடைக்கும். 16x ஸ்கொயர் கழித்தல் x-ஐ கழித்தல் x-ஆல் பெருக்கினால் கழித்தல் 16x கியூப் கூட்டல் x ஸ்கொயர் வரும். கழித்தால் மீதி 16x ஸ்கொயர்.",
                "audioScriptEn": "Step 2: Double the quotient 8x squared to get 16x squared. Divide minus 16x cubed by 16x squared, which gives the second term minus x. Now multiply 16x squared minus x by minus x to get minus 16x cubed plus x squared. Subtracting leaves 16x squared."
              },
              {
                "stepNum": 3,
                "badge": "③ 3-ம் உறுப்பு (+1) & இறுதி விடை",
                "badgeEn": "③ Find Third Term (+1) & Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• கீழே இறக்க: <b>16x² - 2x + 1</b></div>\n            <div class=\"bb-line\">• ஈவை இரட்டிக்க: 2(8x² - x) = <b>16x² - 2x</b>; &nbsp; 16x² ÷ 16x² = <b>+1</b></div>\n            <div class=\"bb-line\">• (16x² - 2x + 1) × 1 = 16x² - 2x + 1 ➔ மீதி = <b>0</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: √(கோவை) = |8x² - x + 1|</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
      "id": "sec_math_tm_3_3",
      "title": "பகுதி 3: அணிகள் (செயல்கள் மற்றும் பண்புகள்)",
      "author": "இயற்கணிதம் - பயிற்சி 3.17 & 3.18",
      "questions": [
        {
          "id": "m_tm_3_3_1",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "A என்ற அணியின் வரிசை 2 × 3 மற்றும் B என்ற அணியின் வரிசை 3 × 4 எனில், AB என்ற அணியின் வரிசை யாது?",
          "options": [
            "அ) 2 × 3",
            "ஆ) 3 × 2",
            "இ) 2 × 4",
            "ஈ) 4 × 2"
          ],
          "ans": "விடை: <b>இ) 2 × 4</b><br>விளக்கம்: A_{2 × 3} மற்றும் B_{3 × 4} என்பதால், நடுவில் உள்ள 3 சமமாக இருப்பதால் பெருக்கல் சாத்தியம். விடை அணியின் வரிசை முதல் அணியின் நிரை × இரண்டாம் அணியின் நிரல் = <b>2 × 4</b>.",
          "ansTamil": "அணிப் பெருக்கலின் பொது விதியின்படி விளைவு அணியின் வரிசை 2 × 4."
        },
        {
          "id": "m_tm_3_3_2",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "q": "A = [[1, 2], [3, 4]] மற்றும் B = [[4, 3], [2, 1]] எனில் A + B மற்றும் A - B காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            <b>1. A + B-ன் மதிப்பு:</b><br>\n            A + B = [[1+4, 2+3], [3+2, 4+1]] = <b>[[5, 5], [5, 5]]</b><br><br>\n            <b>2. A - B-ன் மதிப்பு:</b><br>\n            A - B = [[1-4, 2-3], [3-2, 4-1]] = <b>[[-3, -1], [1, 3]]</b>\n          </div>",
          "ansTamil": "ஒத்த உறுப்புகளைக் கூட்டுவதன் மூலமும் கழிப்பதன் மூலமும் அணிகள் கணக்கிடப்படுகின்றன.",
          "blackboard": {
            "title": "A + B மற்றும் A - B காண்க",
            "engTitle": "Find A + B and A - B",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① A + B காணல் (ஒத்த உறுப்புகளைக் கூட்ட)",
                "badgeEn": "① Find A + B (Add Corresponding Elements)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">A = [[1, 2], [3, 4]], &nbsp; B = [[4, 3], [2, 1]]</div>\n            <div class=\"bb-line\">A + B = [[1+4, 2+3], [3+2, 4+1]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">A + B = [[5, 5], [5, 5]]</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">A = [[1, 2], [3, 4]], &nbsp; B = [[4, 3], [2, 1]]</div>\n            <div class=\"bb-line\">A + B = [[1+4, 2+3], [3+2, 4+1]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">A + B = [[5, 5], [5, 5]]</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: A கூட்டல் B காண, அதே இடத்தில் உள்ள ஒத்த உறுப்புகளைக் கூட்ட வேண்டும். 1 கூட்டல் 4 சமம் 5, 2 கூட்டல் 3 சமம் 5, 3 கூட்டல் 2 சமம் 5, 4 கூட்டல் 1 சமம் 5. எனவே A கூட்டல் B சமம் 5, 5 மற்றும் 5, 5.",
                "audioScriptEn": "Step 1: To find A plus B, simply add the numbers in matching positions. 1 plus 4 is 5, 2 plus 3 is 5, 3 plus 2 is 5, and 4 plus 1 is 5. So A plus B equals row 5, 5 and row 5, 5."
              },
              {
                "stepNum": 2,
                "badge": "② A - B காணல் (ஒத்த உறுப்புகளைக் கழிக்க)",
                "badgeEn": "② Find A - B (Subtract Corresponding Elements)",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">A - B = [[1-4, 2-3], [3-2, 4-1]]</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: A - B = [[-3, -1], [1, 3]]</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">A - B = [[1-4, 2-3], [3-2, 4-1]]</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: A - B = [[-3, -1], [1, 3]]</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: A கழித்தல் B காண, அதே இட உறுப்புகளைக் கழிக்கவும். 1 கழித்தல் 4 சமம் கழித்தல் 3, 2 கழித்தல் 3 சமம் கழித்தல் 1, 3 கழித்தல் 2 சமம் 1, 4 கழித்தல் 1 சமம் 3.",
                "audioScriptEn": "Step 2: To find A minus B, subtract matching elements. 1 minus 4 is minus 3, 2 minus 3 is minus 1, 3 minus 2 is 1, and 4 minus 1 is 3."
              }
            ]
          }
        },
        {
          "id": "m_tm_3_3_3",
          "type": "5m",
          "mark": "5 மதிப்பெண்",
          "examYear": "2023",
          "examTag": "2023*",
          "isImportant": true,
          "q": "A = [[1, 2], [3, 1]] மற்றும் B = [[1, -2], [-3, 1]] எனில், (AB)^T = B^T A^T என்பதைச் சரிபார்க்கவும்.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கொடுக்கப்பட்டவை: A = [[1, 2], [3, 1]], B = [[1, -2], [-3, 1]]<br><br>\n            <b>இடதுபக்கம் (LHS): (AB)^T</b><br>\n            AB = [[1(1) + 2(-3), 1(-2) + 2(1)], [3(1) + 1(-3), 3(-2) + 1(1)]]<br>\n            AB = [[1 - 6, -2 + 2], [3 - 3, -6 + 1]] = [[-5, 0], [0, -5]]<br>\n            <b>(AB)^T = [[-5, 0], [0, -5]]</b> ---- (1)<br><br>\n            <b>வலதுபக்கம் (RHS): B^T A^T</b><br>\n            B^T = [[1, -3], [-2, 1]]<br>\n            A^T = [[1, 3], [2, 1]]<br>\n            B^T A^T = [[1(1) + (-3)(2), 1(3) + (-3)(1)], [-2(1) + 1(2), -2(3) + 1(1)]]<br>\n            B^T A^T = [[1 - 6, 3 - 3], [-2 + 2, -6 + 1]] = [[-5, 0], [0, -5]] ---- (2)<br><br>\n            (1) மற்றும் (2)-லிருந்து <b>(AB)^T = B^T A^T</b> என்பது சரிபார்க்கப்பட்டது.\n          </div>",
          "noVoice": true,
          "checkpoints": [
            {
              "q": "1. A = [[1, 2], [3, 1]] மற்றும் B = [[1, -2], [-3, 1]] எனில், அணிகளின் பெருக்கல் AB என்ன?",
              "options": [
                "அ. [[-5, 0], [0, -5]]",
                "ஆ. [[7, 0], [0, 7]]",
                "இ. [[-5, 4], [0, -5]]",
                "ஈ. [[1, -4], [-9, 1]]"
              ],
              "ans": 0,
              "explanation": "நிரை-நிரல் பெருக்கல்: (1)(1)+2(-3) = -5, (1)(-2)+2(1) = 0, (3)(1)+1(-3) = 0, (3)(-2)+1(1) = -5. எனவே AB = [[-5, 0], [0, -5]]."
            },
            {
              "q": "2. A அணியின் நிறை-நிரல் மாற்று அணி (A^T) என்ன?",
              "options": [
                "அ. [[1, 2], [3, 1]]",
                "ஆ. [[1, 3], [2, 1]]",
                "இ. [[-1, -2], [-3, -1]]",
                "ஈ. [[1, -3], [-2, 1]]"
              ],
              "ans": 1,
              "explanation": "A-ன் நிரைகளை நிரல்களாக மாற்ற: முதல் நிரை [1, 2] முதல் நிரலாகவும், இரண்டாம் நிரை [3, 1] இரண்டாம் நிரலாகவும் மாறும். A^T = [[1, 3], [2, 1]]."
            },
            {
              "q": "3. B அணியின் நிறை-நிரல் மாற்று அணி (B^T) என்ன?",
              "options": [
                "அ. [[1, -2], [-3, 1]]",
                "ஆ. [[-1, 2], [3, -1]]",
                "இ. [[1, -3], [-2, 1]]",
                "ஈ. [[2, 1], [1, 3]]"
              ],
              "ans": 2,
              "explanation": "B-ன் நிரை மற்றும் நிரல்களை இடமாற்ற B^T = [[1, -3], [-2, 1]] கிடைக்கும்."
            },
            {
              "q": "4. பெருக்கல் அணி AB-ன் மாற்று அணி (AB)^T என்ன?",
              "options": [
                "அ. [[5, 0], [0, 5]]",
                "ஆ. [[-5, 0], [0, -5]]",
                "இ. [[0, -5], [-5, 0]]",
                "ஈ. [[-5, 5], [5, -5]]"
              ],
              "ans": 1,
              "explanation": "AB = [[-5, 0], [0, -5]] ஒரு மூலைவிட்ட அணி என்பதால், அதன் மாற்று அணியும் அதே [[-5, 0], [0, -5]] ஆகும்."
            },
            {
              "q": "5. B^T A^T பெருக்கலின் மதிப்பு என்ன?",
              "options": [
                "அ. [[-1, -6], [-6, -1]]",
                "ஆ. [[7, -3], [-3, 7]]",
                "இ. [[-5, 0], [0, -5]]",
                "ஈ. [[0, -5], [-5, 0]]"
              ],
              "ans": 2,
              "explanation": "B^T மற்றும் A^T அணிகளைப் பெருக்க [[-5, 0], [0, -5]] கிடைக்கிறது. இது (AB)^T-க்குச் சமம்."
            },
            {
              "q": "6. (AB)^T = B^T A^T என்பது அணிகளின் எந்தப் பண்பை உறுதி செய்கிறது?",
              "options": [
                "அ. அணிப் பெருக்கலின் பரிமாற்றுப் பண்பு",
                "ஆ. அணிக் கூட்டலின் சேர்ப்புப் பண்பு",
                "இ. அணிகளின் பங்கீட்டுப் பண்பு",
                "ஈ. அணி மாற்றுப் பெருக்கல் விதி (Reversal Law of Transpose)"
              ],
              "ans": 3,
              "explanation": "இரு அணிகளின் பெருக்கலின் மாற்று அணி, அவற்றின் தனித்தனி மாற்று அணிகளின் தலைகீழ் வரிசைப் பெருக்கலுக்குச் சமம்: (AB)^T = B^T A^T."
            },
            {
              "q": "7. A மற்றும் B அணிகள் அவற்றின் வரிசையின்படி எவ்வகை அணிகள்?",
              "options": [
                "அ. 2×2 சதுர அணிகள்",
                "ஆ. 2×3 அணிகள்",
                "இ. 3×3 அணிகள்",
                "ஈ. 1×2 நிரை அணிகள்"
              ],
              "ans": 0,
              "explanation": "இரு அணிகளும் 2 நிரைகள் மற்றும் 2 நிரல்களைக் கொண்டுள்ளதால் 2×2 சதுர அணிகள் ஆகும்."
            },
            {
              "q": "8. A = [[1, 2], [3, 1]] அணியின் அணிக்கோவை மதிப்பு |A| என்ன?",
              "options": [
                "அ. 1",
                "ஆ. 5",
                "இ. -5",
                "ஈ. -1"
              ],
              "ans": 2,
              "explanation": "|A| = (1)(1) - (2)(3) = 1 - 6 = -5."
            },
            {
              "q": "9. B = [[1, -2], [-3, 1]] அணியின் முதன்மை மூலைவிட்ட உறுப்புகளின் கூடுதல் (Trace) என்ன?",
              "options": [
                "அ. -2",
                "ஆ. 0",
                "இ. 1",
                "ஈ. 2"
              ],
              "ans": 3,
              "explanation": "மூலைவிட்ட உறுப்புகள் 1 மற்றும் 1. அவற்றின் கூடுதல் 1 + 1 = 2."
            },
            {
              "q": "10. A மற்றும் B அணிகளைக் கூட்டினால் (A + B) கிடைக்கும் அணி எது?",
              "options": [
                "அ. [[2, 0], [0, 2]]",
                "ஆ. [[2, -4], [0, 2]]",
                "இ. [[0, 4], [6, 0]]",
                "ஈ. [[1, 0], [0, 1]]"
              ],
              "ans": 0,
              "explanation": "ஒத்த உறுப்புகளைக் கூட்ட: [1+1, 2+(-2)] = [2, 0] மற்றும் [3+(-3), 1+1] = [0, 2]. எனவே A + B = [[2, 0], [0, 2]] = 2I."
            }
          ],
          "ansTamil": "அணி பெருக்கல் மற்றும் இடமாற்று பண்பு (AB)^T = B^T A^T நிரூபிக்கப்பட்டது.",
          "blackboard": {
            "title": "(AB)^T = B^T A^T எனச் சரிபார்த்தல்",
            "engTitle": "Verify (AB)^T = B^T A^T",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① AB பெருக்கல் (நிரை × நிரல்)",
                "badgeEn": "① Multiply A × B (Row × Column)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">A = [[1, 2], [3, 1]], &nbsp; B = [[1, -2], [-3, 1]]</div>\n            <div class=\"bb-line\">AB = [[1(1)+2(-3), 1(-2)+2(1)], &nbsp;[3(1)+1(-3), 3(-2)+1(1)]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">AB = [[1-6, -2+2], [3-3, -6+1]] = <b>[[-5, 0], [0, -5]]</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">A = [[1, 2], [3, 1]], &nbsp; B = [[1, -2], [-3, 1]]</div>\n            <div class=\"bb-line\">AB = [[1(1)+2(-3), 1(-2)+2(1)], &nbsp;[3(1)+1(-3), 3(-2)+1(1)]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">AB = [[1-6, -2+2], [3-3, -6+1]] = <b>[[-5, 0], [0, -5]]</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் இடதுபக்கத்திற்காக A பெருக்கல் B காண்போம். முதல் நிரையை முதல் நிரலால் பெருக்கினால் 1 கழித்தல் 6 சமம் கழித்தல் 5. முதல் நிரை இரண்டாம் நிரல் கழித்தல் 2 கூட்டல் 2 சமம் பூஜ்ஜியம். இரண்டாம் நிரையில் 3 கழித்தல் 3 சமம் பூஜ்ஜியம், கழித்தல் 6 கூட்டல் 1 சமம் கழித்தல் 5. எனவே AB என்பது கழித்தல் 5, 0 மற்றும் 0, கழித்தல் 5.",
                "audioScriptEn": "Step 1: First calculate A B for the left hand side by multiplying rows by columns. First row times first column gives 1 minus 6 equals minus 5. First row times second column gives minus 2 plus 2 equals 0. Second row gives 3 minus 3 equals 0, and minus 6 plus 1 equals minus 5. So A B is minus 5, 0 and 0, minus 5."
              },
              {
                "stepNum": 2,
                "badge": "② இடதுபக்கம் LHS = (AB)^T",
                "badgeEn": "② Find Left Hand Side (AB)^T",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">நிரைகளை நிரல்களாக மாற்ற (Transpose):</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800;\">LHS = (AB)^T = <b>[[-5, 0], [0, -5]]</b> &nbsp;---- (1)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Swap rows and columns to find Transpose:</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800;\">LHS = (AB)^T = <b>[[-5, 0], [0, -5]]</b> &nbsp;---- (1)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: AB-ன் இடமாற்று அணி (AB)^T காண நிரைகளை நிரல்களாக மாற்ற வேண்டும். மாற்றிய பிறகும் கழித்தல் 5, 0 மற்றும் 0, கழித்தல் 5 கிடைக்கிறது. இது சமன்பாடு 1.",
                "audioScriptEn": "Step 2: Find the transpose of A B by turning rows into columns. We get minus 5, 0 and 0, minus 5. Call this equation 1."
              },
              {
                "stepNum": 3,
                "badge": "③ B^T, A^T & வலதுபக்கம் B^T A^T",
                "badgeEn": "③ Find B^T, A^T and Multiply B^T A^T",
                "chalkHtml": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">B^T = [[1, -3], [-2, 1]], &nbsp; A^T = [[1, 3], [2, 1]]</div>\n            <div class=\"bb-line\">B^T A^T = [[1(1)+(-3)(2), 1(3)+(-3)(1)], &nbsp;[-2(1)+1(2), -2(3)+1(1)]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">RHS = B^T A^T = <b>[[-5, 0], [0, -5]]</b> &nbsp;---- (2)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">B^T = [[1, -3], [-2, 1]], &nbsp; A^T = [[1, 3], [2, 1]]</div>\n            <div class=\"bb-line\">B^T A^T = [[1(1)+(-3)(2), 1(3)+(-3)(1)], &nbsp;[-2(1)+1(2), -2(3)+1(1)]]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">RHS = B^T A^T = <b>[[-5, 0], [0, -5]]</b> &nbsp;---- (2)</div>\n          </div>",
                "audioScriptTa": "படி மூன்று: வலதுபக்கத்திற்காக B^T மற்றும் A^T எழுதுவோம். B^T என்பது 1, கழித்தல் 3 மற்றும் கழித்தல் 2, 1. A^T என்பது 1, 3 மற்றும் 2, 1. கவனியுங்கள்: வரிசை B^T முதலில் வர வேண்டும்! இரண்டையும் பெருக்கினால் கழித்தல் 5, 0 மற்றும் 0, கழித்தல் 5 கிடைக்கும். இது சமன்பாடு 2.",
                "audioScriptEn": "Step 3: For the right hand side, write B transpose as 1, minus 3 and minus 2, 1, and A transpose as 1, 3 and 2, 1. Be careful of the order: B transpose comes first! Multiplying B transpose by A transpose gives minus 5, 0 and 0, minus 5. Call this equation 2."
              },
              {
                "stepNum": 4,
                "badge": "④ LHS = RHS சரிபார்த்தல்",
                "badgeEn": "④ Compare LHS = RHS (Verified)",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">சமன்பாடுகள் (1) மற்றும் (2)-லிருந்து: LHS = RHS</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">(AB)^T = B^T A^T = [[-5, 0], [0, -5]] என நிரூபிக்கப்பட்டது!</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
      "id": "sec_math_tm_3_4",
      "title": "பகுதி 4: வரைபடம் - அரசுப் பொதுத்தேர்வு 8-மதிப்பெண் சிறப்பு வினாக்கள் (Graph)",
      "author": "இயற்கணிதம் - பயிற்சி 3.16 வரைபடம் (வினா எண் 44)",
      "questions": [
        {
          "id": "m_tm_3_4_1",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "type": "8m",
          "mark": "8 மதிப்பெண்",
          "is8Mark": true,
          "examYear": "2024",
          "examTag": "அரசுப் பொதுத்தேர்வு (வினா 44)",
          "isImportant": true,
          "q": "x² - 9 = 0 என்ற இருபடிச் சமன்பாட்டின் வரைபடம் வரைந்து, அதன் தீர்வுகளின் தன்மையைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>படி 1: சமன்பாட்டை y = f(x) என அமைத்தல்:</b><br>\n            y = x² - 9<br><br>\n            <b>படி 2: மதிப்புகளின் அட்டவணை (Table of Values):</b><br>\n            <table style=\"width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;\">\n              <tr style=\"background:#f1f5f9; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-3</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-2</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">2</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">3</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x²</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">16</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">16</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">-9</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n              </tr>\n              <tr style=\"background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1; color:#0369a1;\">y</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">7</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-5</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-8</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-8</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-5</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">7</td>\n              </tr>\n            </table><br>\n            <b>படி 3: குறிக்க வேண்டிய புள்ளிகள்:</b><br>\n            (-4, 7), (-3, 0), (-2, -5), (-1, -8), (0, -9), (1, -8), (2, -5), (3, 0), (4, 7).<br><br>\n            <b>படி 4: அளவுத் திட்டம் (Scale):</b><br>\n            • X-அச்சு: 1 செ.மீ = 1 அலகு<br>\n            • Y-அச்சு: 1 செ.மீ = 2 அலகுகள்<br><br>\n            <div class=\"ai-svg-diagram-wrapper\" style=\"margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;\">\n              <div style=\"font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;\">\n                <span>📊 இருபடி சார்பின் வரைபடம்: y = x² - 9</span>\n              </div>\n              <svg width=\"360\" height=\"300\" viewBox=\"0 0 360 300\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_8m_1_tm\" width=\"28\" height=\"24\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 28 0 L 0 0 0 24\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                  <marker id=\"arrow_u3_1_tm\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n                    <path d=\"M 0 1.5 L 8 5 L 0 8.5 z\" fill=\"#334155\" />\n                  </marker>\n                </defs>\n                <rect width=\"360\" height=\"300\" fill=\"url(#grid_u3_8m_1_tm)\" />\n                <line x1=\"20\" y1=\"150\" x2=\"340\" y2=\"150\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_1_tm)\" />\n                <line x1=\"340\" y1=\"150\" x2=\"20\" y2=\"150\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_1_tm)\" />\n                <line x1=\"180\" y1=\"285\" x2=\"180\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_1_tm)\" />\n                <line x1=\"180\" y1=\"15\" x2=\"180\" y2=\"285\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_1_tm)\" />\n                <text x=\"345\" y=\"145\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X</text>\n                <text x=\"12\" y=\"145\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X'</text>\n                <text x=\"186\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y</text>\n                <text x=\"186\" y=\"295\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y'</text>\n                <text x=\"166\" y=\"165\" font-size=\"11\" font-weight=\"bold\" fill=\"#64748b\">O(0,0)</text>\n                <text x=\"68\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-4</text>\n                <text x=\"96\" y=\"168\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">-3</text>\n                <text x=\"124\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-2</text>\n                <text x=\"152\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-1</text>\n                <text x=\"208\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">1</text>\n                <text x=\"236\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">2</text>\n                <text x=\"264\" y=\"168\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">3</text>\n                <text x=\"292\" y=\"165\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">4</text>\n                <text x=\"172\" y=\"69\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">6</text>\n                <text x=\"172\" y=\"105\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">4</text>\n                <text x=\"172\" y=\"195\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">-4</text>\n                <text x=\"172\" y=\"243\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">-8</text>\n                <path d=\"M 58,26 Q 110,180 180,258 Q 250,180 302,26\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                <circle cx=\"68\" cy=\"66\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"124\" cy=\"210\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"152\" cy=\"246\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"180\" cy=\"258\" r=\"4.5\" fill=\"#7c3aed\" />\n                <text x=\"180\" y=\"274\" font-size=\"9.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#7c3aed\">உச்சப்புள்ளி (0, -9)</text>\n                <circle cx=\"208\" cy=\"246\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"236\" cy=\"210\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"292\" cy=\"66\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"96\" cy=\"150\" r=\"6\" fill=\"#dc2626\" />\n                <circle cx=\"96\" cy=\"150\" r=\"9\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\" />\n                <rect x=\"36\" y=\"118\" width=\"80\" height=\"20\" rx=\"4\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1\" />\n                <text x=\"76\" y=\"132\" font-size=\"10\" font-weight=\"bold\" fill=\"#b91c1c\" text-anchor=\"middle\">மூலம்: (-3, 0)</text>\n                <circle cx=\"264\" cy=\"150\" r=\"6\" fill=\"#16a34a\" />\n                <circle cx=\"264\" cy=\"150\" r=\"9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\" />\n                <rect x=\"244\" y=\"118\" width=\"76\" height=\"20\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1\" />\n                <text x=\"282\" y=\"132\" font-size=\"10\" font-weight=\"bold\" fill=\"#15803d\" text-anchor=\"middle\">மூலம்: (3, 0)</text>\n                <rect x=\"220\" y=\"28\" width=\"128\" height=\"38\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1\" />\n                <text x=\"226\" y=\"42\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#334155\">அளவுத் திட்டம்:</text>\n                <text x=\"226\" y=\"52\" font-size=\"8\" fill=\"#475569\">X-அச்சு: 1 செ.மீ = 1 அலகு</text>\n                <text x=\"226\" y=\"62\" font-size=\"8\" fill=\"#475569\">Y-அச்சு: 1 செ.மீ = 2 அலகுகள்</text>\n                <rect x=\"30\" y=\"28\" width=\"96\" height=\"24\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1\" />\n                <text x=\"78\" y=\"44\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\" text-anchor=\"middle\">y = x² - 9</text>\n              </svg>\n              <div style=\"font-size:11.5px; color:#166534; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;\">\n                ✔ பரவளையம் X-அச்சை (-3, 0) மற்றும் (3, 0) என்ற இரு வெவ்வேறு புள்ளிகளில் வெட்டுவதால் மெய் மற்றும் சமமற்ற மூலங்கள் உண்டு. தீர்வு: {-3, 3}\n              </div>\n            </div>\n            <b>படி 5: வரைபடம் & தீர்வுகளின் தன்மை:</b><br>\n            இப்புள்ளிகளை வரைபடத்தாளில் குறித்து ஒரு சீரான பரவளையம் (Smooth Parabola) வரைக.<br>\n            இப்பரவளையமானது X-அச்சை <b>(-3, 0)</b> மற்றும் <b>(3, 0)</b> ஆகிய இரு வேறுபட்ட புள்ளிகளில் வெட்டுகிறது.<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              முடிவு: பரவளையம் X-அச்சை இரு வேறுபட்ட புள்ளிகளில் வெட்டுவதால், கொடுக்கப்பட்ட இருபடிச் சமன்பாட்டிற்கு <u>மெய் மற்றும் சமமற்ற மூலங்கள் (Real and Unequal Roots)</u> உண்டு.<br>\n              தீர்வுக்கணம் = {-3, 3}.\n            </div>\n          </div>",
          "ansTamil": "பரவளையம் X-அச்சை (-3, 0) மற்றும் (3, 0) என்ற இரு புள்ளிகளில் வெட்டுவதால் மெய் மற்றும் சமமற்ற மூலங்கள் உண்டு; தீர்வு: {-3, 3}.",
          "blackboard": {
            "title": "வரைபடம்: y = x² - 9 & தீர்வுகளின் தன்மை",
            "engTitle": "Graph: y = x² - 9 & Nature of Solutions",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① மதிப்புகளின் அட்டவணை (-4 ≤ x ≤ 4)",
                "badgeEn": "① Table of Values (-4 ≤ x ≤ 4)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">சமன்பாடு: <b>y = x² - 9</b></div>\n            <div class=\"bb-line\">x: &nbsp;-4, &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;4</div>\n            <div class=\"bb-line\">x²: 16, &nbsp;9, &nbsp;&nbsp;4, &nbsp;&nbsp;1, &nbsp;&nbsp;0, &nbsp;1, &nbsp;4, &nbsp;9, &nbsp;16</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;7, &nbsp;&nbsp;0, &nbsp;-5, &nbsp;-8, -9, -8, -5, &nbsp;0, &nbsp;7</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 9</b></div>\n            <div class=\"bb-line\">x: &nbsp;-4, &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;4</div>\n            <div class=\"bb-line\">x²: 16, &nbsp;9, &nbsp;&nbsp;4, &nbsp;&nbsp;1, &nbsp;&nbsp;0, &nbsp;1, &nbsp;4, &nbsp;9, &nbsp;16</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;7, &nbsp;&nbsp;0, &nbsp;-5, &nbsp;-8, -9, -8, -5, &nbsp;0, &nbsp;7</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் y சமம் x ஸ்கொயர் கழித்தல் 9-க்கு மதிப்பு அட்டவணை அமைப்போம். x மதிப்புகளை கழித்தல் 4 முதல் கூட்டல் 4 வரை எடுப்போம். ஒவ்வொரு x-ஐயும் வர்க்கம் செய்து 9-ஐக் கழித்தால், y மதிப்புகள் 7, 0, கழித்தல் 5, கழித்தல் 8, கழித்தல் 9, கழித்தல் 8, கழித்தல் 5, 0, 7 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: First prepare the table of values for y equals x squared minus 9 from x equals minus 4 to plus 4. Square each x and subtract 9. Notice the symmetry: y equals 7, 0, minus 5, minus 8, minus 9 at the centre, and back to minus 8, minus 5, 0, 7."
              },
              {
                "stepNum": 2,
                "badge": "② பரவளைய வரைபடம் வரைதல்",
                "badgeEn": "② Plot Parabola Graph & Points",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">அளவுத்திட்டம்: X-அச்சு 1 செ.மீ = 1 அலகு, &nbsp; Y-அச்சு 1 செ.மீ = 2 அலகுகள்</div>\n            <div class=\"bb-line\">குறிக்க வேண்டிய புள்ளிகள்: (-4, 7), (-3, 0), (-2, -5), (-1, -8), (0, -9), (1, -8), (2, -5), (3, 0), (4, 7)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Scale: X-axis 1 cm = 1 unit, &nbsp; Y-axis 1 cm = 2 units</div>\n            <div class=\"bb-line\">Points: (-4, 7), (-3, 0), (-2, -5), (-1, -8), (0, -9), (1, -8), (2, -5), (3, 0), (4, 7)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: வரைபடத் தாளில் X-அச்சில் 1 சென்டிமீட்டர் சமம் 1 அலகு, Y-அச்சில் 1 சென்டிமீட்டர் சமம் 2 அலகுகள் என அளவுத்திட்டம் எடுத்து, இந்த ஒன்பது புள்ளிகளையும் குறித்து மென்மையான பரவளைய வளைவரை வரைவோம்.",
                "audioScriptEn": "Step 2: Choose scale 1 cm equals 1 unit on X-axis and 1 cm equals 2 units on Y-axis. Plot all 9 points and join them smoothly with a freehand U-shaped parabola."
              },
              {
                "stepNum": 3,
                "badge": "③ தீர்வுகளின் தன்மை & மூலங்கள் {-3, 3}",
                "badgeEn": "③ Nature of Solutions & Roots {-3, 3}",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">வளைவரை X-அச்சை <b>(-3, 0)</b> மற்றும் <b>(3, 0)</b> ஆகிய இரு வெவ்வேறு புள்ளிகளில் வெட்டுகிறது.</div>\n            <div class=\"bb-line\">எனவே மூலங்கள் <b>மெய் மற்றும் சமமற்றவை</b> (Real & Unequal).</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">தீர்வுக் கணம்: {-3, 3}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The parabola cuts X-axis at TWO distinct points: <b>(-3, 0)</b> and <b>(3, 0)</b>.</div>\n            <div class=\"bb-line\">Therefore, roots are <b>Real and Unequal</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution Set: {-3, 3}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: பரவளையம் X-அச்சை கழித்தல் 3, பூஜ்ஜியம் மற்றும் 3, பூஜ்ஜியம் ஆகிய இரு வேறுபட்ட புள்ளிகளில் வெட்டுவதால், மூலங்கள் மெய் மற்றும் சமமற்றவை ஆகும். தீர்வுக் கணம் கழித்தல் 3 மற்றும் 3. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Observe where the parabola crosses the X-axis. It cuts at two distinct points, minus 3 comma 0 and 3 comma 0. Therefore, the roots are real and unequal, and the solution set is minus 3 and 3. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_3_4_2",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "type": "8m",
          "mark": "8 மதிப்பெண்",
          "is8Mark": true,
          "examYear": "2023",
          "examTag": "அரசுப் பொதுத்தேர்வு (வினா 44)",
          "isImportant": true,
          "q": "x² - 4x + 4 = 0 என்ற இருபடிச் சமன்பாட்டின் வரைபடம் வரைந்து, தீர்வுகளின் தன்மையைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>படி 1: சமன்பாட்டை அமைத்தல்:</b><br>\n            y = x² - 4x + 4<br><br>\n            <b>படி 2: மதிப்புகளின் அட்டவணை (Table of Values):</b><br>\n            <table style=\"width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;\">\n              <tr style=\"background:#f1f5f9; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">2</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">3</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">5</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x²</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">16</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">25</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">-4x</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-8</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-12</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-16</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-20</td>\n              </tr>\n              <tr style=\"border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">+4</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n              </tr>\n              <tr style=\"background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1; color:#0369a1;\">y</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">9</td>\n              </tr>\n            </table><br>\n            <b>படி 3: குறிக்க வேண்டிய புள்ளிகள்:</b><br>\n            (-1, 9), (0, 4), (1, 1), (2, 0), (3, 1), (4, 4), (5, 9).<br><br>\n            <b>படி 4: அளவுத் திட்டம்:</b><br>\n            • X-அச்சு: 1 செ.மீ = 1 அலகு<br>\n            • Y-அச்சு: 1 செ.மீ = 1 அலகு<br><br>\n            <div class=\"ai-svg-diagram-wrapper\" style=\"margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;\">\n              <div style=\"font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;\">\n                <span>📊 இருபடி சார்பின் வரைபடம்: y = x² - 4x + 4</span>\n              </div>\n              <svg width=\"360\" height=\"300\" viewBox=\"0 0 360 300\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_8m_2_tm\" width=\"36\" height=\"20\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 36 0 L 0 0 0 20\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                  <marker id=\"arrow_u3_2_tm\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n                    <path d=\"M 0 1.5 L 8 5 L 0 8.5 z\" fill=\"#334155\" />\n                  </marker>\n                </defs>\n                <rect width=\"360\" height=\"300\" fill=\"url(#grid_u3_8m_2_tm)\" />\n                <line x1=\"20\" y1=\"230\" x2=\"340\" y2=\"230\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_2_tm)\" />\n                <line x1=\"340\" y1=\"230\" x2=\"20\" y2=\"230\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_2_tm)\" />\n                <line x1=\"90\" y1=\"285\" x2=\"90\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_2_tm)\" />\n                <line x1=\"90\" y1=\"15\" x2=\"90\" y2=\"285\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_2_tm)\" />\n                <text x=\"345\" y=\"225\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X</text>\n                <text x=\"12\" y=\"225\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X'</text>\n                <text x=\"96\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y</text>\n                <text x=\"96\" y=\"295\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y'</text>\n                <text x=\"76\" y=\"244\" font-size=\"11\" font-weight=\"bold\" fill=\"#64748b\">O(0,0)</text>\n                <text x=\"54\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-1</text>\n                <text x=\"126\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">1</text>\n                <text x=\"162\" y=\"252\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#15803d\">2</text>\n                <text x=\"198\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">3</text>\n                <text x=\"234\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">4</text>\n                <text x=\"270\" y=\"245\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">5</text>\n                <text x=\"82\" y=\"162\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#64748b\">4</text>\n                <text x=\"82\" y=\"72\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#64748b\">9</text>\n                <path d=\"M 44,48 Q 110,230 162,230 Q 214,230 280,48\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                <circle cx=\"54\" cy=\"68\" r=\"3.5\" fill=\"#2563eb\" />\n                <text x=\"44\" y=\"64\" font-size=\"9\" fill=\"#1e3a8a\">(-1, 9)</text>\n                <circle cx=\"90\" cy=\"158\" r=\"3.5\" fill=\"#2563eb\" />\n                <text x=\"100\" y=\"156\" font-size=\"9\" fill=\"#1e3a8a\">(0, 4)</text>\n                <circle cx=\"126\" cy=\"212\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"198\" cy=\"212\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"234\" cy=\"158\" r=\"3.5\" fill=\"#2563eb\" />\n                <text x=\"244\" y=\"156\" font-size=\"9\" fill=\"#1e3a8a\">(4, 4)</text>\n                <circle cx=\"270\" cy=\"68\" r=\"3.5\" fill=\"#2563eb\" />\n                <text x=\"278\" y=\"64\" font-size=\"9\" fill=\"#1e3a8a\">(5, 9)</text>\n                <circle cx=\"162\" cy=\"230\" r=\"6\" fill=\"#16a34a\" />\n                <circle cx=\"162\" cy=\"230\" r=\"10\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"2,2\" />\n                <rect x=\"96\" y=\"180\" width=\"132\" height=\"24\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.2\" />\n                <text x=\"162\" y=\"196\" font-size=\"10\" font-weight=\"bold\" fill=\"#15803d\" text-anchor=\"middle\">தொடும் புள்ளி: (2, 0) [ஒரே மூலம்]</text>\n                <rect x=\"220\" y=\"18\" width=\"128\" height=\"38\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1\" />\n                <text x=\"226\" y=\"32\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#334155\">அளவுத் திட்டம்:</text>\n                <text x=\"226\" y=\"42\" font-size=\"8\" fill=\"#475569\">X-அச்சு: 1 செ.மீ = 1 அலகு</text>\n                <text x=\"226\" y=\"52\" font-size=\"8\" fill=\"#475569\">Y-அச்சு: 1 செ.மீ = 2 அலகுகள்</text>\n                <rect x=\"110\" y=\"24\" width=\"116\" height=\"24\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1\" />\n                <text x=\"168\" y=\"40\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\" text-anchor=\"middle\">y = (x - 2)²</text>\n              </svg>\n              <div style=\"font-size:11.5px; color:#15803d; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;\">\n                ✔ பரவளையம் X-அச்சை ஒரே ஒரு புள்ளியில் (2, 0) தொட்டுச் செல்வதால் மூலங்கள் மெய் மற்றும் சமம். தீர்வு கணம்: {2}\n              </div>\n            </div>\n            <b>படி 5: வரைபடம் & தீர்வுகளின் தன்மை:</b><br>\n            இப்பரவளையமானது X-அச்சை <b>(2, 0)</b> என்ற ஒரே ஒரு புள்ளியில் மட்டுமே தொட்டுச் செல்கிறது.<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              முடிவு: பரவளையம் X-அச்சை ஒரே புள்ளியில் தொடுவதால், சமன்பாட்டிற்கு <u>மெய் மற்றும் சமமான மூலங்கள் (Real and Equal Roots)</u> உண்டு.<br>\n              தீர்வு = 2.\n            </div>\n          </div>",
          "ansTamil": "பரவளையம் X-அச்சை (2, 0) என்ற ஒரே புள்ளியில் தொடுவதால் மெய் மற்றும் சமமான மூலங்கள் உண்டு; தீர்வு: x = 2.",
          "blackboard": {
            "title": "வரைபடம்: y = x² - 4x + 4 & தீர்வுகளின் தன்மை",
            "engTitle": "Graph: y = x² - 4x + 4 & Nature of Solutions",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① மதிப்புகளின் அட்டவணை (-1 ≤ x ≤ 5)",
                "badgeEn": "① Table of Values (-1 ≤ x ≤ 5)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">சமன்பாடு: <b>y = x² - 4x + 4</b></div>\n            <div class=\"bb-line\">x: &nbsp;-1, &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;4, &nbsp;5</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;9, &nbsp;4, &nbsp;1, &nbsp;0, &nbsp;1, &nbsp;4, &nbsp;9</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 4x + 4</b></div>\n            <div class=\"bb-line\">x: &nbsp;-1, &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;4, &nbsp;5</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;9, &nbsp;4, &nbsp;1, &nbsp;0, &nbsp;1, &nbsp;4, &nbsp;9</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: y சமம் x ஸ்கொயர் கழித்தல் 4x கூட்டல் 4-க்கு கழித்தல் 1 முதல் 5 வரை மதிப்புகள் கணக்கிடுவோம். x சமம் 2 எனும்போது y பூஜ்ஜியமாகிறது. y மதிப்புகள் 9, 4, 1, 0, 1, 4, 9 என சமச்சீராகக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: Prepare the table for y equals x squared minus 4x plus 4 from x equals minus 1 to 5. Notice at x equals 2, y becomes 0, and the y values are symmetric: 9, 4, 1, 0, 1, 4, 9."
              },
              {
                "stepNum": 2,
                "badge": "② பரவளைய வரைபடம் வரைதல்",
                "badgeEn": "② Plot Parabola Graph & Points",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">அளவுத்திட்டம்: X & Y அச்சுகள் 1 செ.மீ = 1 அலகு</div>\n            <div class=\"bb-line\">புள்ளிகள்: (-1, 9), (0, 4), (1, 1), <b>(2, 0)</b>, (3, 1), (4, 4), (5, 9)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Scale: 1 cm = 1 unit on both axes</div>\n            <div class=\"bb-line\">Points: (-1, 9), (0, 4), (1, 1), <b>(2, 0)</b>, (3, 1), (4, 4), (5, 9)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இரண்டு அச்சுகளிலும் 1 சென்டிமீட்டர் சமம் 1 அலகு என எடுத்து, அனைத்துப் புள்ளிகளையும் குறித்து பரவளையம் வரைவோம்.",
                "audioScriptEn": "Step 2: Use scale 1 cm equals 1 unit on both axes, plot the seven points, and draw a smooth parabola."
              },
              {
                "stepNum": 3,
                "badge": "③ தீர்வுகளின் தன்மை & சமமான மூலம் {2}",
                "badgeEn": "③ Nature of Solutions & Equal Root {2}",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">பரவளையம் X-அச்சை <b>(2, 0)</b> என்ற ஒரே ஒரு புள்ளியில் மட்டும் தொட்டுச் செல்கிறது.</div>\n            <div class=\"bb-line\">எனவே மூலங்கள் <b>மெய் மற்றும் சமமானவை</b> (Real & Equal).</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">தீர்வுக் கணம்: {2}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">The parabola touches the X-axis at ONLY ONE point: <b>(2, 0)</b>.</div>\n            <div class=\"bb-line\">Therefore, roots are <b>Real and Equal</b>.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Solution Set: {2}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: பரவளையம் X-அச்சை வெட்டாமல் 2, பூஜ்ஜியம் என்ற ஒரே ஒரு புள்ளியில் மட்டும் தொட்டுச் செல்கிறது. எனவே மூலங்கள் மெய் மற்றும் சமமானவை; தீர்வு x சமம் 2. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Notice the parabola touches the X-axis at only one single point, 2 comma 0. Therefore, the roots are real and equal, and the solution is x equals 2. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_3_4_3",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "type": "8m",
          "mark": "8 மதிப்பெண்",
          "is8Mark": true,
          "examYear": "2024",
          "examTag": "அரசு மாதிரி வினா 44",
          "isImportant": true,
          "q": "y = x² + 3x - 4-ன் வரைபடம் வரைந்து, அதனைப் பயன்படுத்தி x² + 3x - 4 = 0 என்ற சமன்பாட்டைத் தீர்க்கவும்.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>படி 1: y = x² + 3x - 4-க்கான அட்டவணை:</b><br>\n            <table style=\"width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;\">\n              <tr style=\"background:#f1f5f9; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1;\">x</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-5</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-3</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-2</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">1</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">2</td>\n              </tr>\n              <tr style=\"background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;\">\n                <th style=\"padding:6px; border:1px solid #cbd5e1; color:#0369a1;\">y</th>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">6</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-6</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-6</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">-4</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1; color:#15803d;\">0</td>\n                <td style=\"padding:6px; border:1px solid #cbd5e1;\">6</td>\n              </tr>\n            </table><br>\n            <b>படி 2: நேர்க்கோட்டின் சமன்பாட்டைக் காண சமன்பாடுகளைக் கழிக்க:</b><br>\n            y = x² + 3x - 4<br>\n            0 = x² + 3x - 4<br>\n            ----------------<br>\n            <b>y = 0</b> (இது X-அச்சைக் குறிக்கிறது)<br><br>\n            <b>படி 3: அளவுத் திட்டம்:</b><br>\n            • X-அச்சு: 1 செ.மீ = 1 அலகு<br>\n            • Y-அச்சு: 1 செ.மீ = 1 அலகு<br><br>\n            <div class=\"ai-svg-diagram-wrapper\" style=\"margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;\">\n              <div style=\"font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;\">\n                <span>📊 வரைபட முறைத் தீர்வு: y = x² + 3x - 4</span>\n              </div>\n              <svg width=\"360\" height=\"300\" viewBox=\"0 0 360 300\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_8m_3_tm\" width=\"28\" height=\"20\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 28 0 L 0 0 0 20\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                  <marker id=\"arrow_u3_3_tm\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n                    <path d=\"M 0 1.5 L 8 5 L 0 8.5 z\" fill=\"#334155\" />\n                  </marker>\n                </defs>\n                <rect width=\"360\" height=\"300\" fill=\"url(#grid_u3_8m_3_tm)\" />\n                <line x1=\"20\" y1=\"170\" x2=\"340\" y2=\"170\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_3_tm)\" />\n                <line x1=\"340\" y1=\"170\" x2=\"20\" y2=\"170\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_3_tm)\" />\n                <line x1=\"210\" y1=\"285\" x2=\"210\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_3_tm)\" />\n                <line x1=\"210\" y1=\"15\" x2=\"210\" y2=\"285\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arrow_u3_3_tm)\" />\n                <text x=\"345\" y=\"165\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X</text>\n                <text x=\"12\" y=\"165\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">X'</text>\n                <text x=\"216\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y</text>\n                <text x=\"216\" y=\"295\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Y'</text>\n                <text x=\"216\" y=\"185\" font-size=\"11\" font-weight=\"bold\" fill=\"#64748b\">O(0,0)</text>\n                <text x=\"70\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-5</text>\n                <text x=\"98\" y=\"188\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">-4</text>\n                <text x=\"126\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-3</text>\n                <text x=\"154\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-2</text>\n                <text x=\"182\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">-1</text>\n                <text x=\"238\" y=\"188\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#15803d\">1</text>\n                <text x=\"266\" y=\"185\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">2</text>\n                <text x=\"204\" y=\"88\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">6</text>\n                <text x=\"204\" y=\"228\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">-4</text>\n                <text x=\"204\" y=\"256\" font-size=\"9\" text-anchor=\"end\" fill=\"#64748b\">-6</text>\n                <path d=\"M 60,50 Q 120,257 168,257 Q 216,257 276,50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                <circle cx=\"70\" cy=\"86\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"126\" cy=\"226\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"154\" cy=\"254\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"168\" cy=\"257.5\" r=\"4.5\" fill=\"#7c3aed\" />\n                <text x=\"168\" y=\"274\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#7c3aed\">திருப்பப் புள்ளி (-1.5, -6.25)</text>\n                <circle cx=\"182\" cy=\"254\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"210\" cy=\"226\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"266\" cy=\"86\" r=\"3.5\" fill=\"#2563eb\" />\n                <circle cx=\"98\" cy=\"170\" r=\"6\" fill=\"#dc2626\" />\n                <circle cx=\"98\" cy=\"170\" r=\"9\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\" />\n                <rect x=\"42\" y=\"138\" width=\"76\" height=\"20\" rx=\"4\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1\" />\n                <text x=\"80\" y=\"152\" font-size=\"10\" font-weight=\"bold\" fill=\"#b91c1c\" text-anchor=\"middle\">மூலம்: (-4, 0)</text>\n                <circle cx=\"238\" cy=\"170\" r=\"6\" fill=\"#16a34a\" />\n                <circle cx=\"238\" cy=\"170\" r=\"9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\" />\n                <rect x=\"222\" y=\"138\" width=\"72\" height=\"20\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1\" />\n                <text x=\"258\" y=\"152\" font-size=\"10\" font-weight=\"bold\" fill=\"#15803d\" text-anchor=\"middle\">மூலம்: (1, 0)</text>\n                <rect x=\"220\" y=\"22\" width=\"128\" height=\"38\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1\" />\n                <text x=\"226\" y=\"36\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#334155\">அளவுத் திட்டம்:</text>\n                <text x=\"226\" y=\"46\" font-size=\"8\" fill=\"#475569\">X-அச்சு: 1 செ.மீ = 1 அலகு</text>\n                <text x=\"226\" y=\"56\" font-size=\"8\" fill=\"#475569\">Y-அச்சு: 1 செ.மீ = 2 அலகுகள்</text>\n                <rect x=\"26\" y=\"24\" width=\"116\" height=\"24\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1\" />\n                <text x=\"84\" y=\"40\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#1d4ed8\" text-anchor=\"middle\">y = x² + 3x - 4</text>\n              </svg>\n              <div style=\"font-size:11.5px; color:#166534; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;\">\n                ✔ பரவளையம் X-அச்சை (-4, 0) மற்றும் (1, 0) என்ற புள்ளிகளில் வெட்டுவதால் x² + 3x - 4 = 0-ன் தீர்வுகள் x = -4, 1 ஆகும்.\n              </div>\n            </div>\n            <b>படி 4: தீர்வு:</b><br>\n            y = 0 என்ற நேர்க்கோடு (X-அச்சு) பரவளையத்தை <b>(-4, 0)</b> மற்றும் <b>(1, 0)</b> ஆகிய புள்ளிகளில் வெட்டுகிறது.<br>\n            இப்புள்ளிகளின் X-ஆயத்தொலைவுகளே தேவையான தீர்வுகள் ஆகும்.<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              ∴ கொடுக்கப்பட்ட சமன்பாட்டின் தீர்வு = {-4, 1}.\n            </div>\n          </div>",
          "ansTamil": "y = x² + 3x - 4 பரவளையம் X-அச்சை (-4, 0) மற்றும் (1, 0) இல் வெட்டுவதால் தீர்வு: {-4, 1}.",
          "blackboard": {
            "title": "வரைபடம்: y = x² + 3x - 4 மூலம் தீர்வு காணல்",
            "engTitle": "Graph: Solve x² + 3x - 4 = 0 Using y = x² + 3x - 4",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① y = x² + 3x - 4 அட்டவணை",
                "badgeEn": "① Table for Parabola y = x² + 3x - 4",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x: &nbsp;-5, &nbsp;-4, &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;&nbsp;0, &nbsp;1, &nbsp;2</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;6, &nbsp;&nbsp;0, &nbsp;-4, &nbsp;-6, &nbsp;-6, &nbsp;-4, &nbsp;0, &nbsp;6</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x: &nbsp;-5, &nbsp;-4, &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;&nbsp;0, &nbsp;1, &nbsp;2</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;6, &nbsp;&nbsp;0, &nbsp;-4, &nbsp;-6, &nbsp;-6, &nbsp;-4, &nbsp;0, &nbsp;6</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: y சமம் x ஸ்கொயர் கூட்டல் 3x கழித்தல் 4-க்கு x மதிப்புகள் கழித்தல் 5 முதல் 2 வரை அட்டவணை அமைப்போம். y மதிப்புகள் 6, 0, கழித்தல் 4, கழித்தல் 6, கழித்தல் 6, கழித்தல் 4, 0, 6 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: Prepare the table of values for y equals x squared plus 3x minus 4 from x equals minus 5 to 2. The y values are 6, 0, minus 4, minus 6, minus 6, minus 4, 0, and 6."
              },
              {
                "stepNum": 2,
                "badge": "② சமன்பாடுகளைக் கழித்து நேர்க்கோடு காணல்",
                "badgeEn": "② Subtract Equations to Find Line y = 0",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">&nbsp;&nbsp;y = x² + 3x - 4</div>\n            <div class=\"bb-line\">(-) 0 = x² + 3x - 4</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">➔ y = 0 &nbsp;(X-அச்சு / X-axis)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">&nbsp;&nbsp;y = x² + 3x - 4</div>\n            <div class=\"bb-line\">(-) 0 = x² + 3x - 4</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">➔ y = 0 &nbsp;(the X-axis itself)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: கொடுக்கப்பட்ட பரவளையச் சமன்பாட்டிலிருந்து தீர்க்க வேண்டிய 0 சமம் x ஸ்கொயர் கூட்டல் 3x கழித்தல் 4-ஐக் கழித்தால், y சமம் பூஜ்ஜியம் என்ற நேர்க்கோடு, அதாவது X-அச்சே கிடைக்கும்.",
                "audioScriptEn": "Step 2: Subtract the equation to be solved, 0 equals x squared plus 3x minus 4, from y equals x squared plus 3x minus 4. Every x term cancels, giving y equals 0, which is simply the X-axis."
              },
              {
                "stepNum": 3,
                "badge": "③ வரைபடம் & வெட்டும் புள்ளிகள் {-4, 1}",
                "badgeEn": "③ Plot Graph & Read Intersection Roots {-4, 1}",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">பரவளையம் y = 0 (X-அச்சு) கோட்டை <b>(-4, 0)</b> மற்றும் <b>(1, 0)</b>-ல் வெட்டுகிறது.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">தீர்வுக் கணம்: {-4, 1}</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
      "id": "sec_math_tm_u3_add_practice",
      "title": "கூடுதல் பயிற்சி வினாக்கள் (பாடப்பகுதி உள்வினாக்கள்)",
      "author": "அலகு 3: இயற்கணிதம் - கூடுதல் தேர்வுப் பயிற்சி",
      "questions": [
        {
          "id": "m_tm_u3_add_q1",
          "type": "2m",
          "mark": "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u3_add_practice",
          "q": "x² - 9 = 0 என்ற இருபடிச் சமன்பாட்டின் மூலங்களைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>கொடுக்கப்பட்ட சமன்பாடு:</b> x² - 9 = 0<br><br>\n            <b>வர்க்கங்களின் வித்தியாச சூத்திரம்:</b><br>\n            a² - b² = (a - b)(a + b)<br><br>\n            x² - 3² = 0<br>\n            (x - 3)(x + 3) = 0<br><br>\n            <b>ஒவ்வொரு காரணியையும் பூஜ்ஜியத்திற்குச் சமன்படுத்துக:</b><br>\n            • x - 3 = 0 &nbsp;⇒&nbsp; <b>x = 3</b><br>\n            • x + 3 = 0 &nbsp;⇒&nbsp; <b>x = -3</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              சமன்பாட்டின் மூலங்கள்: x = ±3 &nbsp;(x = 3, -3)\n            </div>\n          </div>",
          "audioScript": "கொடுக்கப்பட்ட சமன்பாடு x squared minus 9 சமம் 0. வர்க்கங்களின் வித்தியாச சூத்திரப்படி x squared minus 3 squared சமம் 0. காரணிப்படுத்த x minus 3 பெருக்கல் x plus 3 சமம் 0. x minus 3 சமம் 0 எனில் x சமம் 3, மற்றும் x plus 3 சமம் 0 எனில் x சமம் minus 3. மூலங்கள் x சமம் plus or minus 3.",
          "blackboard": {
            "title": "x² - 9 = 0 சமன்பாட்டின் மூலங்கள்",
            "engTitle": "Find Roots of x² - 9 = 0",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① a² - b² = (a - b)(a + b) சூத்திரம்",
                "badgeEn": "① Apply Difference of Squares a² - b²",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x² - 9 = 0 &nbsp;➔&nbsp; x² - 3² = 0</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">(x - 3)(x + 3) = 0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x² - 9 = 0 &nbsp;➔&nbsp; x² - 3² = 0</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">(x - 3)(x + 3) = 0</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 9-ஐ 3 ஸ்கொயர் என எழுதுவோம். a ஸ்கொயர் கழித்தல் b ஸ்கொயர் சூத்திரப்படி, x கழித்தல் 3 பெருக்கல் x கூட்டல் 3 சமம் பூஜ்ஜியம் எனக் காரணிப்படுத்தலாம்.",
                "audioScriptEn": "Step 1: Write 9 as 3 squared. Using the identity a squared minus b squared equals a minus b into a plus b, we factor x squared minus 3 squared as x minus 3 into x plus 3 equals 0."
              },
              {
                "stepNum": 2,
                "badge": "② தீர்வு ➔ x = 3, -3",
                "badgeEn": "② Solve Factors ➔ x = 3, -3",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">x - 3 = 0 ➔ <b>x = 3</b> &nbsp;|&nbsp; x + 3 = 0 ➔ <b>x = -3</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: மூலங்கள் x = 3, -3</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">x - 3 = 0 ➔ <b>x = 3</b> &nbsp;|&nbsp; x + 3 = 0 ➔ <b>x = -3</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: Roots are x = 3, -3</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: ஒவ்வொரு காரணியையும் பூஜ்ஜியத்திற்குச் சமப்படுத்தினால், x சமம் 3 மற்றும் x சமம் கழித்தல் 3 என்ற இரு மூலங்கள் கிடைக்கும்.",
                "audioScriptEn": "Step 2: Equate each factor to zero: x minus 3 equals 0 gives x equals 3, and x plus 3 equals 0 gives x equals minus 3. So the roots are 3 and minus 3."
              }
            ]
          }
        },
        {
          "id": "m_tm_u3_add_q2",
          "type": "2m",
          "mark": "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u3_add_practice",
          "q": "2x² - 7x + 3 = 0 என்ற இருபடிச் சமன்பாட்டைத் தீர்க்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>கொடுக்கப்பட்ட இருபடிச் சமன்பாடு:</b> 2x² - 7x + 3 = 0<br><br>\n            <b>படி 1: நடு உறுப்பைப் பிரித்துக் காரணிப்படுத்துக:</b><br>\n            • பெருக்கற்பலன் = a × c = 2 × 3 = 6<br>\n            • கூடுதல் = b = -7<br>\n            • பொருத்தமான காரணிகள் -6 மற்றும் -1<br><br>\n            2x² - 6x - x + 3 = 0<br>\n            2x(x - 3) - 1(x - 3) = 0<br>\n            (2x - 1)(x - 3) = 0<br><br>\n            <b>படி 2: x-ன் மதிப்புகளைக் காண்க:</b><br>\n            • 2x - 1 = 0 &nbsp;⇒&nbsp; 2x = 1 &nbsp;⇒&nbsp; <b>x = 1/2</b><br>\n            • x - 3 = 0 &nbsp;⇒&nbsp; <b>x = 3</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              சமன்பாட்டின் தீர்வுகள்: x = 1/2, 3\n            </div>\n          </div>",
          "audioScript": "இருபடிச் சமன்பாடு 2x squared minus 7x plus 3 சமம் 0. நடு உறுப்பைப் பிரிக்க: 2x squared minus 6x minus x plus 3 சமம் 0. காரணிப்படுத்தினால் 2x minus 1 பெருக்கல் x minus 3 சமம் 0. எனவே x சமம் 1 கீழ் 2 அல்லது x சமம் 3. தீர்வு x சமம் அரை மற்றும் 3.",
          "blackboard": {
            "title": "2x² - 7x + 3 = 0 தீர்க்க",
            "engTitle": "Solve 2x² - 7x + 3 = 0",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① நடு உறுப்பைப் பிரித்தல் (-6, -1)",
                "badgeEn": "① Split the Middle Term (-6 and -1)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">பெருக்கல் = 2 × 3 = <b>6</b>, &nbsp; கூடுதல் = <b>-7</b> ➔ காரணிகள்: <b>-6, -1</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">2x² - 6x - x + 3 = 0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Product = 2 × 3 = <b>6</b>, &nbsp; Sum = <b>-7</b> ➔ Factors: <b>-6, -1</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">2x² - 6x - x + 3 = 0</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் பெருக்கற்பலன் 2 பெருக்கல் 3 சமம் 6 மற்றும் கூடுதல் கழித்தல் 7 தரும் இரு எண்களைக் காண்போம்: கழித்தல் 6 மற்றும் கழித்தல் 1. எனவே நடு உறுப்பை கழித்தல் 6x கழித்தல் 1x எனப் பிரிப்போம்.",
                "audioScriptEn": "Step 1: Multiply first and last coefficients: 2 times 3 equals 6. We need two numbers whose product is 6 and sum is minus 7, which are minus 6 and minus 1. Split the middle term as minus 6x minus x."
              },
              {
                "stepNum": 2,
                "badge": "② காரணிப்படுத்தி தீர்க்க ➔ x = 1/2, 3",
                "badgeEn": "② Factorise & Solve ➔ x = 1/2, 3",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">2x(x - 3) - 1(x - 3) = 0 &nbsp;➔&nbsp; (2x - 1)(x - 3) = 0</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: x = 1/2, 3</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">2x(x - 3) - 1(x - 3) = 0 &nbsp;➔&nbsp; (2x - 1)(x - 3) = 0</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x = 1/2, 3</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: 2x-ஐப் பொதுவாக எடுத்தால் 2x பெருக்கல் x கழித்தல் 3, கழித்தல் 1 பெருக்கல் x கழித்தல் 3 சமம் பூஜ்ஜியம். காரணிகள் 2x கழித்தல் 1 மற்றும் x கழித்தல் 3. எனவே தீர்வுகள் x சமம் 1 கீழ் 2 மற்றும் 3.",
                "audioScriptEn": "Step 2: Take 2x common from the first pair and minus 1 from the second pair to get factors 2x minus 1 and x minus 3. Equating to zero gives x equals 1 by 2 and x equals 3."
              }
            ]
          }
        },
        {
          "id": "m_tm_u3_add_q3",
          "type": "5m",
          "mark": "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u3_add_practice",
          "blackboard": {
            "title": "இரு எண்களைக் காணுதல் (ஆசிரியர் நேரடி கற்பித்தல்)",
            "engTitle": "Finding Two Numbers (Step-by-Step Teacher Masterclass)",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① வினாவைப் புரிந்துகொள்ளுதல் & சமன்பாடுகள்",
                "badgeEn": "① Understand Problem & Form Equations",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 1: வினாவைப் புரிந்துகொண்டு மாறிகளை அமைத்தல்</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">கருத்துப் புரிதல்:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• <b>கூடுதல்</b> = கூட்டுவது (+) &nbsp;➔&nbsp; கூட்டினால் <b>15</b></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• <b>பெருக்கற்பலன்</b> = பெருக்குவது (×) &nbsp;➔&nbsp; பெருக்கினால் <b>54</b></div>\n                  </div>\n                  <div class=\"bb-box-yellow\" style=\"margin-top:10px;\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047;\">தேவையான இரு எண்கள் x மற்றும் y என்க:</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff;\">1. x + y = 15 &nbsp;...(கூடுதல்)</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;\">2. xy = 54 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...(பெருக்கற்பலன்)</div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 1: Understand Problem & Assign Variables</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">Concept Breakdown:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• <b>Sum</b> = Addition (+) &nbsp;➔&nbsp; When added, gives <b>15</b></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• <b>Product</b> = Multiplication (×) &nbsp;➔&nbsp; When multiplied, gives <b>54</b></div>\n                  </div>\n                  <div class=\"bb-box-yellow\" style=\"margin-top:10px;\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047;\">Let the two numbers be x and y:</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff;\">1. x + y = 15 &nbsp;...(Sum)</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;\">2. xy = 54 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...(Product)</div>\n                  </div>\n                ",
                "audioScriptEn": "Hello children! First, let us understand what the question says. The sum of two numbers is 15. Sum means addition! So, when we add the two numbers, we get 15. The product of two numbers is 54. Product means multiplication. Now, let us assume the first number as x and the second number as y. Look at the blackboard: x plus y equal to 15 is our first equation, and xy equal to 54 is our second equation.",
                "audioScriptTa": "வணக்கம் குழந்தைகளே! இரு எண்களின் கூடுதல் 15, பெருக்கற்பலன் 54. கூடுதல் என்றால் கூட்டுவது, பெருக்கற்பலன் என்றால் பெருக்குவது! முதல் எண்ணை x என்றும் இரண்டாம் எண்ணை y என்றும் கொள்வோம். கூடுதல் 15 என்பதால் x கூட்டல் y சமம் 15, பெருக்கற்பலன் 54 என்பதால் xy சமம் 54."
              },
              {
                "stepNum": 2,
                "badge": "② y-ஐ x-ல் மாற்றுதல்",
                "badgeEn": "② Make y the Subject",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 2: ஒரு மாறியை மற்றொன்றில் அமைத்தல்</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\" style=\"font-size:16px; color:#ffffff;\">சமன்பாடு (1)-லிருந்து: &nbsp;x + y = 15</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#93c5fd; margin-top:6px;\">x-ஐ சமக்குறிக்கு வலது பக்கம் கொண்டு செல்ல:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#fde047; margin-top:6px;\">\n                      y = 15 - x\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 2: Express y in terms of x</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\" style=\"font-size:16px; color:#ffffff;\">From Equation (1): &nbsp;x + y = 15</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#93c5fd; margin-top:6px;\">Take x to the right-hand side:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#fde047; margin-top:6px;\">\n                      y = 15 - x\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Now, children, we have two variables, x and y. It will be easier if we write one variable in terms of the other. From our first equation, x plus y equal to 15. Take x to the right-hand side. So, y equal to 15 minus x. Very good! Now we know the value of y in terms of x.",
                "audioScriptTa": "இப்போது முதல் சமன்பாட்டிலிருந்து y-ஐ x-ல் எழுதுவோம். x கூட்டல் y சமம் 15. x-ஐ வலது பக்கம் கொண்டு போனால் y சமம் 15 கழித்தல் x என வரும். மிக நன்று!"
              },
              {
                "stepNum": 3,
                "badge": "③ இருபடிச் சமன்பாடு அமைத்தல்",
                "badgeEn": "③ Form Quadratic Equation",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 3: பெருக்கற்பலன் சமன்பாட்டில் பிரதியிடல்</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">xy = 54-ல் y = 15 - x எனப் பிரதியிட:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#fde047; margin-top:6px;\">\n                      x(15 - x) = 54\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:16px; color:#ffffff; margin-top:6px;\">\n                      15x - x² = 54\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#94a3b8; margin-top:6px;\">\n                      உறுப்புகளை இடமாற்ற (சமக்குறியைத் தாண்டும்போது குறியீடு மாறும்):\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:22px; font-weight:800; color:#86efac; margin-top:6px;\">\n                      x² - 15x + 54 = 0\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 3: Substitute into Product Equation</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">Substitute y = 15 - x into xy = 54:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#fde047; margin-top:6px;\">\n                      x(15 - x) = 54\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:16px; color:#ffffff; margin-top:6px;\">\n                      15x - x² = 54\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#94a3b8; margin-top:6px;\">\n                      Rearrange terms (signs change when crossing =):\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:22px; font-weight:800; color:#86efac; margin-top:6px;\">\n                      x² - 15x + 54 = 0\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Now look at our second equation: x into y equal to 54. We already found that y is 15 minus x. Substitute it: x into 15 minus x equal to 54. Multiply x inside: 15x minus x square equal to 54. Bring everything to one side. Remember, when a term crosses the equal sign, its sign changes! So we get: x square minus 15x plus 54 equal to zero.",
                "audioScriptTa": "இரண்டாம் சமன்பாட்டில் y-க்கு பதிலாக 15 கழித்தல் x-ஐப் பிரதியிடுங்கள். x பெருக்கல் 15 கழித்தல் x சமம் 54. அடைப்பை நீக்கினால் 15x கழித்தல் x squared சமம் 54. அனைத்தையும் ஒரே பக்கமாகக் கொண்டு வர x squared minus 15x plus 54 சமம் 0 என்ற இருபடிச் சமன்பாடு கிடைக்கிறது."
              },
              {
                "stepNum": 4,
                "badge": "④ 6 & 9 காரணிகளைக் கண்டறிதல் (அட்டவணை)",
                "badgeEn": "④ Finding 6 & 9 (Factor Pairs of 54)",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 4: காரணிப்படுத்த இரு எண்களைக் காணுதல்</div>\n                  <div class=\"bb-box-yellow\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047;\">நிபந்தனைகள்: பெருக்கற்பலன் = 54 &nbsp;|&nbsp; கூடுதல் = 15</div>\n                    <table style=\"width:100%; border-collapse:collapse; margin-top:8px; font-size:14px; text-align:center; background:rgba(0,0,0,0.3); border-radius:6px; overflow:hidden;\" border=\"1\">\n                      <tr style=\"background:#0284c7; color:#ffffff; font-weight:700;\">\n                        <th style=\"padding:5px;\">காரணி ஜோடி</th>\n                        <th style=\"padding:5px;\">பெருக்கற்பலன்</th>\n                        <th style=\"padding:5px;\">கூடுதல்</th>\n                        <th style=\"padding:5px;\">பொருந்துமா?</th>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">1 × 54</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">1 + 54 = 55</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ இல்லை</td>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">2 × 27</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">2 + 27 = 29</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ இல்லை</td>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">3 × 18</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">3 + 18 = 21</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ இல்லை</td>\n                      </tr>\n                      <tr style=\"background:rgba(34,197,94,0.3); font-weight:800; color:#86efac;\">\n                        <td style=\"padding:5px;\">6 × 9</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">6 + 9 = 15</td>\n                        <td style=\"padding:5px;\">✅ சரி! பொருந்துகிறது!</td>\n                      </tr>\n                    </table>\n                    <div class=\"bb-line\" style=\"font-size:15px; font-weight:700; color:#67e8f9; margin-top:8px;\">\n                      • காரணிப்படுத்துவதற்குத் தேவையான எண்கள் <b>6 மற்றும் 9</b>!\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 4: Finding the Magic Numbers for Factorisation</div>\n                  <div class=\"bb-box-yellow\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047;\">We need two numbers with: Product = 54 &nbsp;|&nbsp; Sum = 15</div>\n                    <table style=\"width:100%; border-collapse:collapse; margin-top:8px; font-size:14px; text-align:center; background:rgba(0,0,0,0.3); border-radius:6px; overflow:hidden;\" border=\"1\">\n                      <tr style=\"background:#0284c7; color:#ffffff; font-weight:700;\">\n                        <th style=\"padding:5px;\">Factor Pair</th>\n                        <th style=\"padding:5px;\">Product</th>\n                        <th style=\"padding:5px;\">Sum</th>\n                        <th style=\"padding:5px;\">Result</th>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">1 × 54</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">1 + 54 = 55</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">2 × 27</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">2 + 27 = 29</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr>\n                        <td style=\"padding:5px;\">3 × 18</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">3 + 18 = 21</td>\n                        <td style=\"padding:5px; color:#f87171;\">❌ No</td>\n                      </tr>\n                      <tr style=\"background:rgba(34,197,94,0.3); font-weight:800; color:#86efac;\">\n                        <td style=\"padding:5px;\">6 × 9</td>\n                        <td style=\"padding:5px;\">54</td>\n                        <td style=\"padding:5px;\">6 + 9 = 15</td>\n                        <td style=\"padding:5px;\">✅ MATCH!</td>\n                      </tr>\n                    </table>\n                    <div class=\"bb-line\" style=\"font-size:15px; font-weight:700; color:#67e8f9; margin-top:8px;\">\n                      • The two numbers for factorisation are <b>6 and 9</b>!\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Now children, look at the factor pairs table of 54. We need two conditions: when we multiply, it must give 54, and when we add, it must give 15. Let us check each pair slowly. 1 times 54 gives 54. But 1 plus 54 gives 55. That does not give 15. 2 times 27 gives 54. But 2 plus 27 gives 29. That does not give 15. 3 times 18 gives 54. But 3 plus 18 gives 21. That does not give 15 either. Now look at 6 and 9: 6 times 9 gives 54. And 6 plus 9 gives 15! Yes, exactly 15! We have found our two numbers: 6 and 9.",
                "audioScriptTa": "குழந்தைகளே, கரும்பலகையில் உள்ள காரணிகள் அட்டவணையைப் பாருங்கள். நமக்கு இரண்டு நிபந்தனைகள்: பெருக்கினால் 54 வர வேண்டும், கூட்டினால் 15 வர வேண்டும். ஒவ்வொரு ஜோடியாகப் பார்ப்போம். 1 பெருக்கல் 54 தரும் 54. ஆனால் 1 கூட்டல் 54 தரும் 55, இது 15 இல்லை. 2 பெருக்கல் 27 தரும் 54. ஆனால் 2 கூட்டல் 27 தரும் 29, இதுவும் 15 இல்லை. 3 பெருக்கல் 18 தரும் 54. ஆனால் 3 கூட்டல் 18 தரும் 21, இதுவும் 15 இல்லை. இப்போது 6 மற்றும் 9-ஐப் பாருங்கள்: 6 பெருக்கல் 9 தரும் 54, மற்றும் 6 கூட்டல் 9 தரும் 15! ஆம்! மிகச் சரியாக 15 கிடைத்துவிட்டது! நமது இரண்டு எண்கள் 6 மற்றும் 9 ஆகும்!"
              },
              {
                "stepNum": 5,
                "badge": "⑤ காரணிப்படுத்துதல்",
                "badgeEn": "⑤ Factorisation",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 5: நடு உறுப்பைப் பிரித்துக் காரணிப்படுத்துதல்</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">-15x-ஐ -6x மற்றும் -9x எனப் பிரிக்க:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#ffffff; margin-top:6px;\">\n                      x² - 6x - 9x + 54 = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#93c5fd; margin-top:6px;\">பொது உறுப்புகளை வெளியே எடுக்க:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#ffffff; margin-top:4px;\">\n                      x(x - 6) - 9(x - 6) = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:18px; font-weight:800; color:#fde047; margin-top:8px;\">\n                      (x - 6)(x - 9) = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#67e8f9; margin-top:6px;\">\n                      x = 6 &nbsp;அல்லது&nbsp; x = 9\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 5: Factorise by Splitting the Middle Term</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">Split -15x into -6x and -9x:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#ffffff; margin-top:6px;\">\n                      x² - 6x - 9x + 54 = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#93c5fd; margin-top:6px;\">Take common factors:</div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#ffffff; margin-top:4px;\">\n                      x(x - 6) - 9(x - 6) = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:18px; font-weight:800; color:#fde047; margin-top:8px;\">\n                      (x - 6)(x - 9) = 0\n                    </div>\n                    <div class=\"bb-line\" style=\"font-size:17px; font-weight:700; color:#67e8f9; margin-top:6px;\">\n                      x = 6 &nbsp;or&nbsp; x = 9\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Now let us use 6 and 9 in our equation. Split minus 15x into minus 6x and minus 9x: x square minus 6x minus 9x plus 54 equal to zero. Take x common from first two terms: x into x minus 6. Take minus 9 common from last two terms: minus 9 into x minus 6 equal to zero. Taking x minus 6 common gives x minus 6 into x minus 9 equal to zero. Therefore, x is 6 or x is 9. Excellent children!",
                "audioScriptTa": "இப்போது மைனஸ் 15x-ஐ, மைனஸ் 6x மற்றும் மைனஸ் 9x எனப் பிரிக்கவும்: x squared minus 6x minus 9x plus 54 சமம் 0. பொது உறுப்புகளை எடுக்க: x பெருக்கல் x minus 6, கழித்தல் 9 பெருக்கல் x minus 6 சமம் 0. எனவே x minus 6 பெருக்கல் x minus 9 சமம் 0 கிடைக்கிறது. இதனால் x சமம் 6 அல்லது 9 ஆகும்."
              },
              {
                "stepNum": 6,
                "badge": "⑥ இரு எண்களையும் கண்டறிதல்",
                "badgeEn": "⑥ Determine Both Numbers",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 6: தேவையான இரு எண்களின் மதிப்புகள்</div>\n                  <div class=\"bb-box-green\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• x = 6 எனில் &nbsp;➔&nbsp; y = 15 - 6 = <b>9</b></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:4px;\">• x = 9 எனில் &nbsp;➔&nbsp; y = 15 - 9 = <b>6</b></div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff; margin-top:8px;\">\n                      தேவையான இரண்டு எண்கள் <b style=\"color:#fde047;\">6</b> மற்றும் <b style=\"color:#67e8f9;\">9</b> ஆகும்.\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 6: Determine the Value of Both Numbers</div>\n                  <div class=\"bb-box-green\">\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">• If x = 6 &nbsp;➔&nbsp; y = 15 - 6 = <b>9</b></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:4px;\">• If x = 9 &nbsp;➔&nbsp; y = 15 - 9 = <b>6</b></div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:700; color:#ffffff; margin-top:8px;\">\n                      The required two numbers are <b style=\"color:#fde047;\">6</b> and <b style=\"color:#67e8f9;\">9</b>.\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "If x is 6, the other number y is 15 minus 6, which is 9. If x is 9, the other number y is 15 minus 9, which is 6. So children, the two numbers are 6 and 9!",
                "audioScriptTa": "x சமம் 6 எனில் y சமம் 15 கழித்தல் 6, அதாவது 9. x சமம் 9 எனில் y சமம் 15 கழித்தல் 9, அதாவது 6. எனவே தேவையான இரண்டு எண்கள் 6 மற்றும் 9 ஆகும்!"
              },
              {
                "stepNum": 7,
                "badge": "⑦ சரிபார்த்தல் & இறுதி விடை",
                "badgeEn": "⑦ Verification & Final Answer",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 7: விடையைச் சரிபார்த்தல் & முடிவு</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">சரிபார்த்தல்:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">1. கூடுதல்: 6 + 9 = 15 &nbsp;<span style=\"color:#86efac; font-weight:800;\">✔ சரி!</span></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:4px;\">2. பெருக்கற்பலன்: 6 × 9 = 54 &nbsp;<span style=\"color:#86efac; font-weight:800;\">✔ சரி!</span></div>\n                  </div>\n                  <div style=\"margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);\">\n                    <div style=\"font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;\">⭐ சரிபார்க்கப்பட்ட முடிவு ⭐</div>\n                    <div style=\"font-size:22px; font-weight:900; color:#ffffff; text-shadow:0 0 10px rgba(253,224,71,0.8); margin-top:4px;\">\n                      இறுதி விடை: 6 மற்றும் 9 (FINAL ANSWER: 6 AND 9)\n                    </div>\n                    <div style=\"font-size:14px; color:#86efac; margin-top:6px; font-style:italic;\">\n                      \"உங்களால் முடியும்! உங்கள் மீது நம்பிக்கை வையுங்கள்!\"\n                    </div>\n                  </div>\n                ",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">Step 7: Verification & Final Highlight</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">Checking our answer:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff;\">1. Sum: 6 + 9 = 15 &nbsp;<span style=\"color:#86efac; font-weight:800;\">✔ Correct!</span></div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:4px;\">2. Product: 6 × 9 = 54 &nbsp;<span style=\"color:#86efac; font-weight:800;\">✔ Correct!</span></div>\n                  </div>\n                  <div style=\"margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);\">\n                    <div style=\"font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;\">⭐ VERIFIED CONCLUSION ⭐</div>\n                    <div style=\"font-size:22px; font-weight:900; color:#ffffff; text-shadow:0 0 10px rgba(253,224,71,0.8); margin-top:4px;\">\n                      FINAL ANSWER: 6 AND 9\n                    </div>\n                    <div style=\"font-size:14px; color:#86efac; margin-top:6px; font-style:italic;\">\n                      \"You can do maths. Believe in yourself!\"\n                    </div>\n                  </div>\n                ",
                "audioScriptEn": "Let us check our answer! Six plus nine is fifteen. Correct! Six multiplied by nine is fifty-four. Correct! So, our answer is absolutely right. Highlighted in glowing chalk: FINAL ANSWER: 6 AND 9! Well done, children! Remember, understand the question first. Then solve it step by step. You can do maths. Believe in yourself!",
                "audioScriptTa": "நமது விடையைச் சோதிப்போம்! ஆறு கூட்டல் ஒன்பது பதினைந்து, ஆறு பெருக்கல் ஒன்பது ஐம்பத்து நான்கு! நமது விடை மிகச் சரி! கரும்பலகையில் இறுதி விடை: 6 மற்றும் 9! மிகச் சிறப்பு குழந்தைகளே! கேள்வியைப் புரிந்து கொண்டு படிப் படியாகப் போட்டால் கணிதம் மிக எளிது. உங்களால் முடியும், உங்கள் மீது நம்பிக்கை வையுங்கள்!"
              }
            ]
          },
          "q": "இரு எண்களின் கூடுதல் 15 மற்றும் அவற்றின் பெருக்கற்பலன் 54 எனில், அந்த எண்களைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>படி 1: வினாவைப் புரிந்துகொண்டு மாறிகளை அமைத்தல்:</b><br>\n            • கூடுதல் = 15 &nbsp;⇒&nbsp; x + y = 15<br>\n            • பெருக்கற்பலன் = 54 &nbsp;⇒&nbsp; xy = 54<br>\n            தேவையான இரு எண்கள் x மற்றும் y என்க.<br><br>\n            <b>படி 2: ஒரு மாறியை மற்றொன்றின் வழியே அமைத்தல்:</b><br>\n            சமன்பாடு (1)-லிருந்து: <b>y = 15 - x</b><br><br>\n            <b>படி 3: பிரதியிட்டு இருபடிச் சமன்பாடு அமைத்தல்:</b><br>\n            x(15 - x) = 54<br>\n            15x - x² = 54<br>\n            <b>x² - 15x + 54 = 0</b><br><br>\n            <b>படி 4: காரணிகள் அட்டவணை மூலம் எண்களைக் கண்டு காரணிப்படுத்துதல்:</b><br>\n            • பெருக்கற்பலன் = 54, கூடுதல் = 15 &nbsp;⇒&nbsp; 6 × 9 = 54 மற்றும் 6 + 9 = 15<br>\n            x² - 6x - 9x + 54 = 0<br>\n            x(x - 6) - 9(x - 6) = 0<br>\n            (x - 6)(x - 9) = 0<br>\n            <b>x = 6 &nbsp;அல்லது&nbsp; x = 9</b><br><br>\n            <b>படி 5: எண்களைக் கண்டறிதல்:</b><br>\n            • x = 6 எனில், y = 15 - 6 = 9<br>\n            • x = 9 எனில், y = 15 - 9 = 6<br><br>\n            <b>படி 6: விடையைச் சரிபார்த்தல்:</b><br>\n            • கூடுதல்: 6 + 9 = 15 &nbsp;✔ சரி<br>\n            • பெருக்கற்பலன்: 6 × 9 = 54 &nbsp;✔ சரி<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              இறுதி விடை: தேவையான இரண்டு எண்கள் 6 மற்றும் 9 ஆகும். (FINAL ANSWER: 6 AND 9)\n            </div>\n          </div>",
          "audioScript": "வணக்கம் மாணவச் செல்வங்களே! இரு எண்களின் கூடுதல் 15 மற்றும் அவற்றின் பெருக்கற்பலன் 54 எனில், அந்த எண்களைக் காண்க. படி 1: தேவையான இரு எண்களை x மற்றும் y என்க. x கூட்டல் y சமம் 15, மற்றும் xy சமம் 54. படி 2: y சமம் 15 கழித்தல் x. படி 3: பிரதியிட x squared minus 15x plus 54 சமம் 0 என்ற இருபடிச் சமன்பாடு கிடைக்கிறது. படி 4: 54-ன் காரணிகள் 6 மற்றும் 9. காரணிப்படுத்த x minus 6 பெருக்கல் x minus 9 சமம் 0, எனவே x சமம் 6 அல்லது 9. படி 5: தேவையான இரு எண்கள் 6 மற்றும் 9 ஆகும். படி 6: சரிபார்த்தல்: 6 கூட்டல் 9 பதினைந்து, 6 பெருக்கல் 9 ஐம்பத்து நான்கு. இறுதி விடை: 6 மற்றும் 9! உங்கள் மீது நம்பிக்கை வையுங்கள்!"
        },
        {
          "id": "m_tm_u3_add_q4",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "type": "5m",
          "mark": "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u3_add_practice",
          "q": "x + y = 5 என்ற நேரியல் சமன்பாட்டிற்கு மதிப்புகளின் அட்டவணையை அமைத்து வரைபடத் தன்மையை விவரிக்க. மேலும் அச்சுகளை வெட்டும் புள்ளிகளைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>கொடுக்கப்பட்ட நேரியல் சமன்பாடு:</b><br>\n            x + y = 5 &nbsp;⇒&nbsp; <b>y = 5 - x</b><br><br>\n            <b>படி 1: மதிப்புகளின் அட்டவணை:</b><br>\n            <table style=\"width:100%; max-width:400px; border-collapse:collapse; margin:10px 0; text-align:center;\" border=\"1\">\n              <tr style=\"background:#e0f2fe; color:#0369a1; font-weight:700;\">\n                <th style=\"padding:6px;\">x</th>\n                <td style=\"padding:6px;\">0</td>\n                <td style=\"padding:6px;\">1</td>\n                <td style=\"padding:6px;\">2</td>\n                <td style=\"padding:6px;\">3</td>\n                <td style=\"padding:6px;\">5</td>\n              </tr>\n              <tr>\n                <th style=\"padding:6px; background:#f0f9ff; color:#0284c7;\">y = 5 - x</th>\n                <td style=\"padding:6px; font-weight:700;\">5</td>\n                <td style=\"padding:6px; font-weight:700;\">4</td>\n                <td style=\"padding:6px; font-weight:700;\">3</td>\n                <td style=\"padding:6px; font-weight:700;\">2</td>\n                <td style=\"padding:6px; font-weight:700;\">0</td>\n              </tr>\n            </table>\n            <b>படி 2: குறிக்க வேண்டிய புள்ளிகள்:</b><br>\n            (0, 5), (1, 4), (2, 3), (3, 2), (5, 0)<br><br>\n            <b>படி 3: வரைபட விளக்கம்:</b><br>\n            <div style=\"text-align:center; margin:12px 0;\">\n              <svg width=\"340\" height=\"280\" viewBox=\"0 0 340 280\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_tm_q4\" width=\"28\" height=\"28\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 28 0 L 0 0 0 28\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                </defs>\n                <rect width=\"340\" height=\"280\" fill=\"url(#grid_u3_tm_q4)\" />\n                <!-- Axes -->\n                <line x1=\"30\" y1=\"230\" x2=\"310\" y2=\"230\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"310,230 302,226 302,234\" fill=\"#334155\" />\n                <text x=\"312\" y=\"234\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">X</text>\n                <line x1=\"60\" y1=\"260\" x2=\"60\" y2=\"20\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"60,20 56,28 64,28\" fill=\"#334155\" />\n                <text x=\"56\" y=\"14\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">Y</text>\n                <text x=\"46\" y=\"244\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">O</text>\n                <!-- Ticks -->\n                <text x=\"216\" y=\"244\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">5</text>\n                <text x=\"48\" y=\"74\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">5</text>\n                <!-- Straight Line -->\n                <line x1=\"44\" y1=\"54\" x2=\"242\" y2=\"252\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" />\n                <!-- Points -->\n                <circle cx=\"60\" cy=\"70\" r=\"4.5\" fill=\"#dc2626\" />\n                <text x=\"70\" y=\"68\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">(0, 5)</text>\n                <circle cx=\"92\" cy=\"102\" r=\"4\" fill=\"#dc2626\" />\n                <text x=\"100\" y=\"100\" font-size=\"10\" font-weight=\"700\" fill=\"#b91c1c\">(1, 4)</text>\n                <circle cx=\"124\" cy=\"134\" r=\"4\" fill=\"#dc2626\" />\n                <text x=\"132\" y=\"132\" font-size=\"10\" font-weight=\"700\" fill=\"#b91c1c\">(2, 3)</text>\n                <circle cx=\"156\" cy=\"166\" r=\"4\" fill=\"#dc2626\" />\n                <text x=\"164\" y=\"164\" font-size=\"10\" font-weight=\"700\" fill=\"#b91c1c\">(3, 2)</text>\n                <circle cx=\"220\" cy=\"230\" r=\"4.5\" fill=\"#dc2626\" />\n                <text x=\"205\" y=\"222\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">(5, 0)</text>\n                <!-- Info banner -->\n                <rect x=\"175\" y=\"25\" width=\"145\" height=\"36\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#3b82f6\" />\n                <text x=\"183\" y=\"42\" font-size=\"11\" font-weight=\"800\" fill=\"#1d4ed8\">நேர்கோடு: x + y = 5</text>\n                <text x=\"183\" y=\"55\" font-size=\"10\" fill=\"#1e40af\">நேர்கோட்டு வரைபடம்</text>\n              </svg>\n            </div>\n            <b>படி 4: வரைபடத்தின் தன்மை:</b><br>\n            இப்புள்ளிகளைக் குறித்து நேர் அளவுகோலால் இணைக்கும் போது ஒரு <b>நேர்கோடு</b> பெறப்படுகிறது.<br><br>\n            <b>படி 5: அச்சுகளை வெட்டும் புள்ளிகள்:</b><br>\n            • X-அச்சு வெட்டுப்புள்ளி (y = 0 எனில்): <b>(5, 0)</b><br>\n            • Y-அச்சு வெட்டுப்புள்ளி (x = 0 எனில்): <b>(0, 5)</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              வரைபடம் ஒரு நேர்கோடாகும் &nbsp;|&nbsp; வெட்டுப்புள்ளிகள்: (5, 0) மற்றும் (0, 5)\n            </div>\n          </div>",
          "audioScript": "நேரியல் சமன்பாடு எக்ஸ் கூட்டல் ஒய் சமம் 5, எனவே ஒய் சமம் 5 மைனஸ் எக்ஸ். எக்ஸ்-க்கு 0, 1, 2, 3, 5 என பிரதியிட்டால் ஒய்-ன் மதிப்புகள் முறையே 5, 4, 3, 2, 0 என கிடைக்கும். (0, 5), (1, 4), (2, 3), (3, 2), (5, 0) ஆகிய புள்ளிகளை வரைபடத்தில் குறித்து இணைக்க நேர்கோடு கிடைக்கிறது. எக்ஸ் அச்சை வெட்டும் புள்ளி (5, 0) மற்றும் ஒய் அச்சை வெட்டும் புள்ளி (0, 5) ஆகும்.",
          "blackboard": {
            "title": "நேரியல் வரைபடம்: x + y = 5 & வெட்டுப் புள்ளிகள்",
            "engTitle": "Linear Graph: x + y = 5 & Intercepts",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① y = 5 - x என மாற்றி அட்டவணை அமைத்தல்",
                "badgeEn": "① Rewrite as y = 5 - x & Make Table",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">சமன்பாடு: x + y = 5 &nbsp;➔&nbsp; <b>y = 5 - x</b></div>\n            <div class=\"bb-line\">x: &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;5</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;5, &nbsp;4, &nbsp;3, &nbsp;2, &nbsp;0</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Equation: x + y = 5 &nbsp;➔&nbsp; <b>y = 5 - x</b></div>\n            <div class=\"bb-line\">x: &nbsp;0, &nbsp;1, &nbsp;2, &nbsp;3, &nbsp;5</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;5, &nbsp;4, &nbsp;3, &nbsp;2, &nbsp;0</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் x கூட்டல் y சமம் 5 என்பதை y சமம் 5 கழித்தல் x என மாற்றுவோம். x-க்கு 0, 1, 2, 3, 5 என மதிப்புகள் கொடுத்தால், y மதிப்புகள் 5, 4, 3, 2, 0 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: First rewrite x plus y equals 5 as y equals 5 minus x. Substitute x equals 0, 1, 2, 3, and 5 to get corresponding y values 5, 4, 3, 2, and 0."
              },
              {
                "stepNum": 2,
                "badge": "② குறிக்க வேண்டிய புள்ளிகள்",
                "badgeEn": "② List Points to Plot",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">புள்ளிகள்: <b>(0, 5), (1, 4), (2, 3), (3, 2), (5, 0)</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Ordered pairs: <b>(0, 5), (1, 4), (2, 3), (3, 2), (5, 0)</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: கிடைத்த வரிசை ஜோடிப் புள்ளிகள் 0, 5; 1, 4; 2, 3; 3, 2 மற்றும் 5, 0 ஆகியவற்றை வரைபடத் தாளில் குறிப்போம்.",
                "audioScriptEn": "Step 2: Write down the ordered pairs to plot: 0 comma 5, 1 comma 4, 2 comma 3, 3 comma 2, and 5 comma 0."
              },
              {
                "stepNum": 3,
                "badge": "③ வரைபடம் & அச்சு வெட்டுப் புள்ளிகள்",
                "badgeEn": "③ Plot Graph & Read Axes Intercepts",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">இணைக்கும்போது ஒரு <b>நேர்க்கோடு (Straight Line)</b> கிடைக்கும்.</div>\n            <div class=\"bb-line\">• X-அச்சு வெட்டும் புள்ளி (y=0): <b>(5, 0)</b> &nbsp;|&nbsp; Y-அச்சு வெட்டும் புள்ளி (x=0): <b>(0, 5)</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\">விடை: நேர்க்கோடு | வெட்டுப் புள்ளிகள்: (5, 0), (0, 5)</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Joining these points forms a <b>Straight Line</b>.</div>\n            <div class=\"bb-line\">• X-axis intercept (y=0): <b>(5, 0)</b> &nbsp;|&nbsp; Y-axis intercept (x=0): <b>(0, 5)</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\">Result: Straight Line | Intercepts: (5, 0) & (0, 5)</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: அனைத்துப் புள்ளிகளையும் இணைத்தால் ஒரு நேர்க்கோடு கிடைக்கும். இக்கோடு X-அச்சை 5, பூஜ்ஜியம் என்ற புள்ளியிலும், Y-அச்சை பூஜ்ஜியம், 5 என்ற புள்ளியிலும் வெட்டுகிறது. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Joining the points gives a straight line. It crosses the X-axis at 5 comma 0 and the Y-axis at 0 comma 5. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_u3_add_q5",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "type": "5m",
          "mark": "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u3_add_practice",
          "q": "மதிப்புகளின் அட்டவணைகளை அமைத்து x + y = 6 மற்றும் x - y = 2 என்ற நேரியல் சமன்பாட்டுத் தொகுப்பின் வரைபடத் தீர்வைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>கொடுக்கப்பட்ட நேரியல் சமன்பாடுகள்:</b><br>\n            1) x + y = 6 &nbsp;⇒&nbsp; <b>y = 6 - x</b><br>\n            2) x - y = 2 &nbsp;⇒&nbsp; <b>y = x - 2</b><br><br>\n            <b>அட்டவணை 1: கோடு 1 (x + y = 6):</b><br>\n            <table style=\"width:100%; max-width:360px; border-collapse:collapse; margin:8px 0; text-align:center;\" border=\"1\">\n              <tr style=\"background:#e0f2fe; color:#0369a1; font-weight:700;\">\n                <th style=\"padding:5px;\">x</th><td>0</td><td>2</td><td>4</td><td>6</td>\n              </tr>\n              <tr>\n                <th style=\"padding:5px; background:#f0f9ff;\">y = 6 - x</th>\n                <td style=\"padding:5px; font-weight:700;\">6</td>\n                <td style=\"padding:5px; font-weight:700;\">4</td>\n                <td style=\"padding:5px; font-weight:700; color:#dc2626; background:#fef2f2;\">2</td>\n                <td style=\"padding:5px; font-weight:700;\">0</td>\n              </tr>\n            </table>\n            புள்ளிகள்: (0, 6), (2, 4), (4, 2), (6, 0)<br><br>\n            <b>அட்டவணை 2: கோடு 2 (x - y = 2):</b><br>\n            <table style=\"width:100%; max-width:360px; border-collapse:collapse; margin:8px 0; text-align:center;\" border=\"1\">\n              <tr style=\"background:#fef3c7; color:#92400e; font-weight:700;\">\n                <th style=\"padding:5px;\">x</th><td>0</td><td>2</td><td>4</td><td>6</td>\n              </tr>\n              <tr>\n                <th style=\"padding:5px; background:#fffbeb;\">y = x - 2</th>\n                <td style=\"padding:5px; font-weight:700;\">-2</td>\n                <td style=\"padding:5px; font-weight:700;\">0</td>\n                <td style=\"padding:5px; font-weight:700; color:#dc2626; background:#fef2f2;\">2</td>\n                <td style=\"padding:5px; font-weight:700;\">4</td>\n              </tr>\n            </table>\n            புள்ளிகள்: (0, -2), (2, 0), (4, 2), (6, 4)<br><br>\n            <b>வரைபட விளக்கம்:</b><br>\n            <div style=\"text-align:center; margin:12px 0;\">\n              <svg width=\"340\" height=\"280\" viewBox=\"0 0 340 280\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_tm_q5\" width=\"25\" height=\"25\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 25 0 L 0 0 0 25\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                </defs>\n                <rect width=\"340\" height=\"280\" fill=\"url(#grid_u3_tm_q5)\" />\n                <!-- Axes -->\n                <line x1=\"25\" y1=\"200\" x2=\"315\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"315,200 307,196 307,204\" fill=\"#334155\" />\n                <text x=\"318\" y=\"204\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">X</text>\n                <line x1=\"60\" y1=\"265\" x2=\"60\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"60,15 56,23 64,23\" fill=\"#334155\" />\n                <text x=\"56\" y=\"12\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">Y</text>\n                <text x=\"46\" y=\"214\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">O</text>\n                <!-- Line 1: y = 6 - x (Blue) -->\n                <line x1=\"47\" y1=\"31\" x2=\"235\" y2=\"219\" stroke=\"#2563eb\" stroke-width=\"2.5\" />\n                <text x=\"75\" y=\"40\" font-size=\"11\" font-weight=\"800\" fill=\"#2563eb\">x + y = 6</text>\n                <!-- Line 2: y = x - 2 (Orange) -->\n                <line x1=\"47\" y1=\"265\" x2=\"235\" y2=\"77\" stroke=\"#ea580c\" stroke-width=\"2.5\" />\n                <text x=\"210\" y=\"70\" font-size=\"11\" font-weight=\"800\" fill=\"#ea580c\">x - y = 2</text>\n                <!-- Intersection at (4, 2) -->\n                <circle cx=\"164\" cy=\"148\" r=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\" />\n                <circle cx=\"164\" cy=\"148\" r=\"4.5\" fill=\"#dc2626\" />\n                <!-- Solution Tag -->\n                <rect x=\"175\" y=\"115\" width=\"150\" height=\"36\" rx=\"6\" fill=\"#fef2f2\" stroke=\"#dc2626\" />\n                <text x=\"183\" y=\"130\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">வெட்டும் புள்ளி: (4, 2)</text>\n                <text x=\"183\" y=\"144\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">தீர்வு: x = 4, y = 2</text>\n              </svg>\n            </div>\n            <b>வெட்டும் புள்ளி:</b><br>\n            இரு நேர்கோடுகளும் வரைபடத்தில் வெட்டும் புள்ளி <b>(4, 2)</b> ஆகும்.<br><br>\n            <b>சரிபார்த்தல்:</b><br>\n            • 4 + 2 = 6 (சரி)<br>\n            • 4 - 2 = 2 (சரி)<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              வரைபடத் தீர்வு: x = 4, y = 2\n            </div>\n          </div>",
          "audioScript": "வரைபட முறையில் நேரியல் சமன்பாடுகளைத் தீர்த்தல்: முதல் சமன்பாடு ஒய் சமம் 6 மைனஸ் எக்ஸ், இதன் புள்ளிகள் (0, 6), (2, 4), (4, 2), (6, 0). இரண்டாம் சமன்பாடு ஒய் சமம் எக்ஸ் மைனஸ் 2, இதன் புள்ளிகள் (0, மைனஸ் 2), (2, 0), (4, 2), (6, 4). இவ்விரு நேர்கோடுகளையும் வரைபடத்தில் வரையும்போது வெட்டும் புள்ளி (4, 2) கிடைக்கிறது. எனவே வரைபடத் தீர்வு எக்ஸ் சமம் 4, ஒய் சமம் 2 ஆகும். சரிபார்த்தலில் இரு சமன்பாடுகளும் சரியாக உள்ளன.",
          "blackboard": {
            "title": "வரைபடத் தீர்வு: x + y = 6 & x - y = 2",
            "engTitle": "Graphical Solution: x + y = 6 & x - y = 2",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① கோடு 1 (y = 6 - x) அட்டவணை",
                "badgeEn": "① Table for Line 1: y = 6 - x",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x + y = 6 ➔ <b>y = 6 - x</b></div>\n            <div class=\"bb-line\">x: 0, 2, 4, 6 &nbsp;➔&nbsp; y: <b>6, 4, 2, 0</b></div>\n            <div class=\"bb-line\">புள்ளிகள்: (0, 6), (2, 4), (4, 2), (6, 0)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">x + y = 6 ➔ <b>y = 6 - x</b></div>\n            <div class=\"bb-line\">x: 0, 2, 4, 6 &nbsp;➔&nbsp; y: <b>6, 4, 2, 0</b></div>\n            <div class=\"bb-line\">Points: (0, 6), (2, 4), (4, 2), (6, 0)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதல் சமன்பாடு x கூட்டல் y சமம் 6 என்பதை y சமம் 6 கழித்தல் x என மாற்றி x சமம் 0, 2, 4, 6-க்கு y மதிப்புகள் 6, 4, 2, 0 எனக் காண்போம்.",
                "audioScriptEn": "Step 1: Rewrite the first equation x plus y equals 6 as y equals 6 minus x. Taking x as 0, 2, 4, 6 gives y values 6, 4, 2, 0."
              },
              {
                "stepNum": 2,
                "badge": "② கோடு 2 (y = x - 2) அட்டவணை",
                "badgeEn": "② Table for Line 2: y = x - 2",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">x - y = 2 ➔ <b>y = x - 2</b></div>\n            <div class=\"bb-line\">x: 0, 2, 4, 6 &nbsp;➔&nbsp; y: <b>-2, 0, 2, 4</b></div>\n            <div class=\"bb-line\">புள்ளிகள்: (0, -2), (2, 0), (4, 2), (6, 4)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">x - y = 2 ➔ <b>y = x - 2</b></div>\n            <div class=\"bb-line\">x: 0, 2, 4, 6 &nbsp;➔&nbsp; y: <b>-2, 0, 2, 4</b></div>\n            <div class=\"bb-line\">Points: (0, -2), (2, 0), (4, 2), (6, 4)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இரண்டாவது சமன்பாடு x கழித்தல் y சமம் 2 என்பதை y சமம் x கழித்தல் 2 என மாற்றி x சமம் 0, 2, 4, 6-க்கு y மதிப்புகள் கழித்தல் 2, 0, 2, 4 எனக் காண்போம்.",
                "audioScriptEn": "Step 2: Rewrite the second equation x minus y equals 2 as y equals x minus 2. Taking x as 0, 2, 4, 6 gives y values minus 2, 0, 2, 4."
              },
              {
                "stepNum": 3,
                "badge": "③ வரைபடம் & வெட்டும் புள்ளி (4, 2)",
                "badgeEn": "③ Plot Graph & Find Intersection (4, 2)",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">இரு நேர்க்கோடுகளும் <b>(4, 2)</b> என்ற புள்ளியில் வெட்டுகின்றன.</div>\n            <div class=\"bb-line\">சரிபார்ப்பு: 4 + 2 = 6 ✔, &nbsp; 4 - 2 = 2 ✔</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: x = 4, y = 2</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Both straight lines intersect at <b>(4, 2)</b>.</div>\n            <div class=\"bb-line\">Check: 4 + 2 = 6 ✔, &nbsp; 4 - 2 = 2 ✔</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Graphical Solution: x = 4, y = 2</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: இரண்டு கோடுகளையும் வரைந்தால், அவை இரண்டும் 4, 2 என்ற புள்ளியில் வெட்டுகின்றன. எனவே தீர்வு x சமம் 4, y சமம் 2. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Plot both lines on the same graph. They intersect cleanly at 4 comma 2. Checking: 4 plus 2 is 6 and 4 minus 2 is 2. So the solution is x equals 4 and y equals 2. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_u3_add_q6",
          "diagramSvg": true,
          "diagram": true,
          "isGraph": true,
          "type": "5m",
          "mark": "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u3_add_practice",
          "q": "y = x² - 4 என்ற இருபடி சார்பிற்கு மதிப்புகளின் அட்டவணையை அமைத்து, வரைபடத்தின் தன்மை, உச்சப் புள்ளி (திருப்பப் புள்ளி) மற்றும் x² - 4 = 0 என்ற சமன்பாட்டின் மூலங்களைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>கொடுக்கப்பட்ட இருபடிச் சார்பு:</b><br>\n            y = x² - 4<br><br>\n            <b>படி 1: மதிப்புகளின் அட்டவணை (-3 ≤ x ≤ 3):</b><br>\n            <table style=\"width:100%; max-width:440px; border-collapse:collapse; margin:10px 0; text-align:center;\" border=\"1\">\n              <tr style=\"background:#f1f5f9; color:#334155; font-weight:700;\">\n                <th style=\"padding:5px;\">x</th><td>-3</td><td>-2</td><td>-1</td><td>0</td><td>1</td><td>2</td><td>3</td>\n              </tr>\n              <tr>\n                <th style=\"padding:5px; background:#f8fafc;\">x²</th><td>9</td><td>4</td><td>1</td><td>0</td><td>1</td><td>4</td><td>9</td>\n              </tr>\n              <tr>\n                <th style=\"padding:5px; background:#f8fafc;\">-4</th><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td>\n              </tr>\n              <tr style=\"background:#e0f2fe; color:#0369a1; font-weight:700;\">\n                <th style=\"padding:5px;\">y</th>\n                <td>5</td>\n                <td style=\"color:#dc2626; background:#fef2f2;\">0</td>\n                <td>-3</td>\n                <td style=\"color:#7c3aed; background:#f5f3ff;\">-4</td>\n                <td>-3</td>\n                <td style=\"color:#dc2626; background:#fef2f2;\">0</td>\n                <td>5</td>\n              </tr>\n            </table>\n            <b>படி 2: குறிக்க வேண்டிய புள்ளிகள்:</b><br>\n            (-3, 5), (-2, 0), (-1, -3), (0, -4), (1, -3), (2, 0), (3, 5)<br><br>\n            <b>படி 3: பரவளைய வரைபடம்:</b><br>\n            <div style=\"text-align:center; margin:12px 0;\">\n              <svg width=\"340\" height=\"280\" viewBox=\"0 0 340 280\" style=\"background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;\">\n                <defs>\n                  <pattern id=\"grid_u3_tm_q6\" width=\"25\" height=\"25\" patternUnits=\"userSpaceOnUse\">\n                    <path d=\"M 25 0 L 0 0 0 25\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/>\n                  </pattern>\n                </defs>\n                <rect width=\"340\" height=\"280\" fill=\"url(#grid_u3_tm_q6)\" />\n                <!-- Axes -->\n                <line x1=\"20\" y1=\"150\" x2=\"320\" y2=\"150\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"320,150 312,146 312,154\" fill=\"#334155\" />\n                <text x=\"322\" y=\"154\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">X</text>\n                <line x1=\"170\" y1=\"265\" x2=\"170\" y2=\"15\" stroke=\"#334155\" stroke-width=\"2\" />\n                <polygon points=\"170,15 166,23 174,23\" fill=\"#334155\" />\n                <text x=\"166\" y=\"12\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">Y</text>\n                <text x=\"156\" y=\"164\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">O</text>\n                <!-- Parabola curve -->\n                <path d=\"M 74 70 C 95 140 130 214 170 214 C 210 214 245 140 266 70\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"3\" />\n                <!-- Roots -->\n                <circle cx=\"106\" cy=\"150\" r=\"4.5\" fill=\"#dc2626\" />\n                <text x=\"76\" y=\"142\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">(-2, 0)</text>\n                <circle cx=\"234\" cy=\"150\" r=\"4.5\" fill=\"#dc2626\" />\n                <text x=\"238\" y=\"142\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">(2, 0)</text>\n                <!-- Vertex -->\n                <circle cx=\"170\" cy=\"214\" r=\"4.5\" fill=\"#7c3aed\" />\n                <text x=\"110\" y=\"235\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">திருப்பப் புள்ளி (0, -4)</text>\n                <!-- Equation label box -->\n                <rect x=\"25\" y=\"25\" width=\"130\" height=\"38\" rx=\"6\" fill=\"#f5f3ff\" stroke=\"#8b5cf6\" />\n                <text x=\"33\" y=\"42\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">y = x² - 4</text>\n                <text x=\"33\" y=\"55\" font-size=\"10\" font-weight=\"700\" fill=\"#7c3aed\">மூலங்கள்: x = -2, 2</text>\n              </svg>\n            </div>\n            <b>படி 4: வரைபடத்தின் தன்மை:</b><br>\n            இப்புள்ளிகளை சீரான வளைவரையாக இணைக்க <b>மேல்நோக்கித் திறந்த பரவளையம் (Parabola)</b> பெறப்படுகிறது.<br><br>\n            <b>படி 5: திருப்பப் புள்ளி (Vertex):</b><br>\n            பரவளையத்தின் சிறுமப் புள்ளி <b>(0, -4)</b> ஆகும்.<br><br>\n            <b>படி 6: x² - 4 = 0-ன் மூலங்கள்:</b><br>\n            வளைவரை X-அச்சை வெட்டும் புள்ளிகள் (-2, 0) மற்றும் (2, 0) ஆகும்.<br>\n            எனவே மூலங்கள் <b>x = -2, 2</b> ஆகும் (மெய் மற்றும் சமமற்ற மூலங்கள்).<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              வரைபடம்: மேல்நோக்கிய பரவளையம் &nbsp;|&nbsp; திருப்பப் புள்ளி: (0, -4) &nbsp;|&nbsp; மூலங்கள்: x = -2, 2\n            </div>\n          </div>",
          "audioScript": "இருபடிச் சார்பு ஒய் சமம் எக்ஸ் ஸ்கொயர் மைனஸ் 4. எக்ஸ்-ன் மதிப்பு மைனஸ் 3 முதல் பிளஸ் 3 வரை அட்டவணை அமைத்தால் புள்ளிகள் (-3, 5), (-2, 0), (-1, -3), (0, -4), (1, -3), (2, 0), (3, 5) கிடைக்கும். இப்புள்ளிகளை வரைபடத்தில் குறித்து சீரான வளைவரையாக இணைக்க மேல்நோக்கித் திறந்த பரவளையம் கிடைக்கும். திருப்பப் புள்ளி (0, -4) ஆகும். பரவளையம் எக்ஸ் அச்சை வெட்டும் புள்ளிகள் மைனஸ் 2 மற்றும் 2, எனவே மூலங்கள் எக்ஸ் சமம் மைனஸ் 2, 2 ஆகும்.",
          "blackboard": {
            "title": "வரைபடம்: y = x² - 4, உச்சிப் புள்ளி & மூலங்கள்",
            "engTitle": "Quadratic Graph: y = x² - 4, Vertex & Roots",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① மதிப்புகளின் அட்டவணை (-3 ≤ x ≤ 3)",
                "badgeEn": "① Table of Values (-3 ≤ x ≤ 3)",
                "chalkHtml": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">சமன்பாடு: <b>y = x² - 4</b></div>\n            <div class=\"bb-line\">x: &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;&nbsp;0, &nbsp;&nbsp;1, &nbsp;2, &nbsp;3</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;5, &nbsp;&nbsp;0, &nbsp;-3, &nbsp;-4, &nbsp;-3, &nbsp;0, &nbsp;5</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Function: <b>y = x² - 4</b></div>\n            <div class=\"bb-line\">x: &nbsp;-3, &nbsp;-2, &nbsp;-1, &nbsp;&nbsp;0, &nbsp;&nbsp;1, &nbsp;2, &nbsp;3</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">y: &nbsp;&nbsp;5, &nbsp;&nbsp;0, &nbsp;-3, &nbsp;-4, &nbsp;-3, &nbsp;0, &nbsp;5</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: y சமம் x ஸ்கொயர் கழித்தல் 4-க்கு x மதிப்புகள் கழித்தல் 3 முதல் 3 வரை அட்டவணை அமைப்போம். y மதிப்புகள் 5, 0, கழித்தல் 3, கழித்தல் 4, கழித்தல் 3, 0, 5 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 1: Construct the table for y equals x squared minus 4 for x from minus 3 to 3. The y values are 5, 0, minus 3, minus 4, minus 3, 0, and 5."
              },
              {
                "stepNum": 2,
                "badge": "② பரவளைய வரைபடம் & உச்சிப் புள்ளி (0, -4)",
                "badgeEn": "② Plot Parabola Graph & Vertex (0, -4)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">புள்ளிகளை இணைத்தால் <b>மேல்நோக்கித் திறந்த பரவளையம்</b> கிடைக்கும்.</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">உச்சிப் புள்ளி (Vertex / Turning Point) = <b>(0, -4)</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Smooth curve is a <b>Parabola opening upwards</b>.</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Minimum Turning Point (Vertex) = <b>(0, -4)</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: புள்ளிகளைக் குறித்து இணைத்தால் மேல்நோக்கித் திறந்த பரவளையம் கிடைக்கும். இதன் மிகக் குறைந்த திரும்பும் புள்ளியான உச்சிப் புள்ளி பூஜ்ஜியம், கழித்தல் 4 ஆகும்.",
                "audioScriptEn": "Step 2: Plot the points and draw a smooth curve. It forms a parabola opening upwards with its lowest turning point, the vertex, at 0 comma minus 4."
              },
              {
                "stepNum": 3,
                "badge": "③ X-அச்சு வெட்டுப் புள்ளிகள் & மூலங்கள் x = -2, 2",
                "badgeEn": "③ Read X-Intercepts & Roots x = -2, 2",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">வளைவரை X-அச்சை <b>(-2, 0)</b> மற்றும் <b>(2, 0)</b>-ல் வெட்டுகிறது.</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: உச்சி (0, -4) | மூலங்கள்: x = -2, 2</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
