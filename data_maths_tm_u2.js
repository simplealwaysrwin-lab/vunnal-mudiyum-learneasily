// 10-ஆம் வகுப்பு கணிதம் - அலகு 2: எண்களும் தொடர்வரிசைகளும்
// தமிழ்நாடு அரசு சமச்சீர் கல்வி வழிகாட்டி (தமிழ் வழி)

const MATHS_TM_UNIT_2_DATA = {
  "unitId": "math_tm_u2",
  "unitName": "அலகு 2: எண்களும் தொடர்வரிசைகளும்",
  "subject": "கணிதம் (தமிழ் வழி)",
  "syllabus": "தமிழ்நாடு அரசு சமச்சீர் கல்வி 10-ஆம் வகுப்பு கணிதம்",
  "formulas": [
    {
      "title": "யூக்ளிடின் வகுத்தல் துணைத்தேற்றம்",
      "rule": "a = bq + r, இங்கு 0 ≤ r &lt; b (a: வகுபடும் எண், b: வகுக்கும் எண், q: ஈவு, r: மீதி)"
    },
    {
      "title": "மட்டு எண்கணிதம் (Modular Arithmetic)",
      "rule": "a ≡ b (mod m) எனில் a - b ஆனது m-ன் மடங்கு ஆகும் (a - b = km)"
    },
    {
      "title": "கூட்டுத்தொடர்வரிசை (AP) - n-ஆம் உறுப்பு",
      "rule": "tₙ = a + (n - 1)d, இங்கு a = முதல் உறுப்பு, d = t₂ - t₁ (பொது வித்தியாசம்)"
    },
    {
      "title": "கூட்டுத்தொடர்வரிசை - உறுப்புகளின் எண்ணிக்கை",
      "rule": "n = [(l - a) / d] + 1, இங்கு l = கடைசி உறுப்பு"
    },
    {
      "title": "கூட்டுத்தொடர்வரிசை - முதல் n உறுப்புகளின் கூடுதல்",
      "rule": "Sₙ = (n / 2) [2a + (n - 1)d] அல்லது Sₙ = (n / 2) [a + l]"
    },
    {
      "title": "பெருக்குத்தொடர்வரிசை (GP) - n-ஆம் உறுப்பு",
      "rule": "tₙ = a · rⁿ⁻¹, இங்கு r = t₂ / t₁ (பொது விகிதம்)"
    },
    {
      "title": "பெருக்குத்தொடர்வரிசை - முதல் n உறுப்புகளின் கூடுதல்",
      "rule": "Sₙ = a(rⁿ - 1) / (r - 1) (r ≠ 1)"
    },
    {
      "title": "சிறப்புத் தொடர்கள் (முதல் n இயல் எண்கள்)",
      "rule": "1 + 2 + 3 + ... + n = n(n + 1) / 2"
    },
    {
      "title": "சிறப்புத் தொடர்கள் (இயல் எண்களின் வர்க்கங்கள்)",
      "rule": "1² + 2² + 3² + ... + n² = n(n + 1)(2n + 1) / 6"
    },
    {
      "title": "சிறப்புத் தொடர்கள் (இயல் எண்களின் கனங்கள்)",
      "rule": "1³ + 2³ + 3³ + ... + n³ = [n(n + 1) / 2]² = (Σn)²"
    }
  ],
  "subSections": [
    {
      "id": "sec_tm_2_1",
      "title": "பயிற்சி 2.1 & 2.2: யூக்ளிடின் வகுத்தல் துணைத்தேற்றம் & அடிப்படை எண்ணியல் தேற்றம்",
      "author": "அத்தியாயம் 2: எண்களும் தொடர்வரிசைகளும்",
      "questions": [
        {
          "id": "m_tm_2_1",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "examTag": "அரசு மாதிரி",
          "q": "யூக்ளிடின் வகுத்தல் துணைத்தேற்றத்தின்படி, a மற்றும் b என்ற மிகை முழுக்களுக்கு a = bq + r எனில் r பூர்த்தி செய்யும் நிபந்தனை யாது?",
          "options": [
            "அ) 0 &lt; r &lt; b",
            "ஆ) 0 ≤ r ≤ b",
            "இ) 0 ≤ r &lt; b",
            "ஈ) 0 &lt; r ≤ b"
          ],
          "ans": "விடை: <b>இ) 0 ≤ r &lt; b</b>. யூக்ளிடின் வகுத்தல் துணைத்தேற்றத்தின்படி மீதி r எப்போதுமே பூஜ்ஜியமாகவோ அல்லது பூஜ்ஜியத்தை விடப் பெரியதாகவோ மற்றும் வகுக்கும் எண் b-ஐ விடச் சிறியதாகவும் அமையும்.",
          "ansTamil": "மீதி எப்போதுமே வகுக்கும் எண்ணை விடக் குறைவாகவும், பூஜ்ஜியம் அல்லது மிகை எண்ணாகவும் இருக்கும்."
        },
        {
          "id": "m_tm_2_mcq_2",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "13824 = 2ᵃ × 3ᵇ எனில் a மற்றும் b-யின் மதிப்புகள் யாவை?",
          "options": [
            "அ) a = 9, b = 3",
            "ஆ) a = 7, b = 3",
            "இ) a = 8, b = 2",
            "ஈ) a = 6, b = 4"
          ],
          "ans": "விடை: <b>அ) a = 9, b = 3</b>. 13824 = 2⁹ × 3³ = 512 × 27 = 13824.",
          "ansTamil": "பகா காரணிப்படுத்தும்போது 2⁹ × 3³ கிடைக்கும்."
        },
        {
          "id": "m_tm_2_mcq_3",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "1 முதல் 10 வரையுள்ள அனைத்து எண்களாலும் (இரண்டும் உட்பட) மீதியின்றி வகுபடும் மிகச்சிறிய மிகை முழு எது?",
          "options": [
            "அ) 100",
            "ஆ) 504",
            "இ) 2520",
            "ஈ) 5040"
          ],
          "ans": "விடை: <b>இ) 2520</b>. மீ.சி.ம(1 முதல் 10 வரை) = 2³ × 3² × 5 × 7 = 2520.",
          "ansTamil": "1 முதல் 10 வரையிலான எண்களின் மீ.சி.ம 2520."
        },
        {
          "id": "m_tm_2_mcq_4",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "7 × 11 × 13 + 13 என்ற எண்ணை 13-ஆல் வகுக்கும்போது கிடைக்கும் மீதி யாது?",
          "options": [
            "அ) 1",
            "ஆ) 0",
            "இ) 7",
            "ஈ) 11"
          ],
          "ans": "விடை: <b>ஆ) 0</b>. 7 × 11 × 13 + 13 = 13 × (77 + 1) = 13 × 78, இது 13-ஆல் மீதியின்றி வகுபடும்.",
          "ansTamil": "13 பொதுக் காரணியாக இருப்பதால் மீதி 0."
        },
        {
          "id": "m_tm_2_mcq_5",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "ஒரு கூட்டுத்தொடர் வரிசையின் முதல் உறுப்பு 5 மற்றும் பொது வித்தியாசம் 3 எனில், அதன் 10-வது உறுப்பு t₁₀ யாது?",
          "options": [
            "அ) 30",
            "ஆ) 32",
            "இ) 35",
            "ஈ) 28"
          ],
          "ans": "விடை: <b>ஆ) 32</b>. tₙ = a + (n - 1)d. t₁₀ = 5 + (10 - 1) × 3 = 5 + 27 = 32.",
          "ansTamil": "10-வது உறுப்பு = 32."
        },
        {
          "id": "m_tm_2_mcq_6",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "முதல் n இயல் எண்களின் கூடுதல் 1 + 2 + 3 + ... + n என்பது:",
          "options": [
            "அ) n²",
            "ஆ) n(n + 1) / 2",
            "இ) [n(n + 1) / 2]²",
            "ஈ) n(2n + 1)"
          ],
          "ans": "விடை: <b>ஆ) n(n + 1) / 2</b>. முதல் n இயல் எண்களின் கூடுதல் Sₙ = n(n + 1) / 2.",
          "ansTamil": "இயல் எண்களின் கூடுதல் n(n + 1) / 2."
        },
        {
          "id": "m_tm_2_mcq_7",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "முதல் n ஒற்றை இயல் எண்களின் கூடுதல் 1 + 3 + 5 + ... + (2n - 1) என்பது:",
          "options": [
            "அ) 2n - 1",
            "ஆ) n(n + 1)",
            "இ) n²",
            "ஈ) n(n - 1)"
          ],
          "ans": "விடை: <b>இ) n²</b>. முதல் n ஒற்றை இயல் எண்களின் கூடுதல் எப்போதுமே n² ஆகும்.",
          "ansTamil": "ஒற்றை இயல் எண்களின் கூடுதல் n²."
        },
        {
          "id": "m_tm_2_mcq_8",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "a, b, c என்பன ஒரு கூட்டுத்தொடர் வரிசையில் அமைந்தால் அவற்றுக்கிடையேயான தொடர்பு யாது?",
          "options": [
            "அ) b² = ac",
            "ஆ) 2b = a + c",
            "இ) b = a + c",
            "ஈ) 2a = b + c"
          ],
          "ans": "விடை: <b>ஆ) 2b = a + c</b>. பொது வித்தியாசம் d = b - a = c - b எனில் 2b = a + c.",
          "ansTamil": "கூட்டுத்தொடரில் நடு உறுப்பின் இருமடங்கு மற்ற இரு உறுப்புகளின் கூடுதலுக்குச் சமம்."
        },
        {
          "id": "m_tm_2_mcq_9",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "3/16, 1/8, 1/12, 1/18, ... என்ற பெருக்குத்தொடர் வரிசையின் அடுத்த உறுப்பு யாது?",
          "options": [
            "அ) 1/24",
            "ஆ) 1/27",
            "இ) 2/27",
            "ஈ) 1/36"
          ],
          "ans": "விடை: <b>ஆ) 1/27</b>. பொது விகிதம் r = (1/8) / (3/16) = 2/3. அடுத்த உறுப்பு = (1/18) × (2/3) = 1/27.",
          "ansTamil": "அடுத்த உறுப்பு = 1/27."
        },
        {
          "id": "m_tm_2_mcq_10",
          "type": "1m",
          "mark": "1 மதிப்பெண்",
          "q": "8x ≡ 1 (மட்டு 11) என்ற ஒருங்கிசைவை நிறைவு செய்யும் x-ன் மிகச்சிறிய மிகை முழு யாது?",
          "options": [
            "அ) 7",
            "ஆ) 5",
            "இ) 3",
            "ஈ) 2"
          ],
          "ans": "விடை: <b>அ) 7</b>. x = 7 எனில் 8(7) = 56; 56 - 1 = 55 = 11 × 5.",
          "ansTamil": "மிகச்சிறிய மிகை முழு 7."
        },
        {
          "id": "m_tm_2_2",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examYear": "2023",
          "examTag": "2023*",
          "isImportant": true,
          "q": "யூக்ளிடின் வகுத்தல் வழிமுறையைப் பயன்படுத்தி 340 மற்றும் 412 ஆகியவற்றின் மீப்பெரு பொது வகுத்தி (மீ.பொ.வ / HCF) காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>படிமுறைத் தீர்வு (Step-by-Step Evaluation):</b><br><br>\n            யூக்ளிடின் வகுத்தல் வழிமுறை சூத்திரம்:<br>\n            <div style=\"background:rgba(0,0,0,0.45); padding:10px 14px; border-radius:8px; border:1.5px dashed #fde047; border-left:4px solid #facc15; margin:8px 0; font-weight:800; color:#fde047; text-shadow:0 0 2px rgba(253,224,71,0.6);\">\n              வகுபடும் எண் (a) = வகுக்கும் எண் (b) × ஈவு (q) + மீதி (r), இங்கு 0 ≤ r &lt; b\n            </div>\n            மீதி 0 ஆகும் வரை இம்முறையை நாம் படிப் படியாகப் பயன்படுத்துவோம்.<br><br>\n            <b>படி 1:</b> 412 &gt; 340 என்பதால், 412-ஐ 340-ஆல் வகுக்க:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>412 = 340 × 1 + 72</b> (மீதி 72 ≠ 0)<br><br>\n            <b>படி 2:</b> இப்போது புதிய வகுபடும் எண் 340 மற்றும் வகுக்கும் எண் 72-க்கு தேற்றத்தைப் பயன்படுத்த:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>340 = 72 × 4 + 52</b> (மீதி 52 ≠ 0)<br><br>\n            <b>படி 3:</b> 72 மற்றும் 52-க்கு தேற்றத்தைப் பயன்படுத்த:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>72 = 52 × 1 + 20</b> (மீதி 20 ≠ 0)<br><br>\n            <b>படி 4:</b> 52 மற்றும் 20-க்கு தேற்றத்தைப் பயன்படுத்த:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>52 = 20 × 2 + 12</b> (மீதி 12 ≠ 0)<br><br>\n            <b>படி 5:</b> 20 மற்றும் 12-க்கு தேற்றத்தைப் பயன்படுத்த:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>20 = 12 × 1 + 8</b> (மீதி 8 ≠ 0)<br><br>\n            <b>படி 6:</b> 12 மற்றும் 8-க்கு தேற்றத்தைப் பயன்படுத்த:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>12 = 8 × 1 + 4</b> (மீதி 4 ≠ 0)<br><br>\n            <b>படி 7:</b> 8 மற்றும் 4-க்கு தேற்றத்தைப் பயன்படுத்த:<br>\n            &nbsp;&nbsp;&nbsp;&nbsp;<b>8 = 4 × 2 + 0</b> (மீதி தற்போது 0 ஆகிவிட்டது!)<br><br>\n            இந்த இறுதிப் படிநிலையில் உள்ள வகுக்கும் எண் <b>4</b> ஆகும்.<br>\n            <div style=\"background:#dcfce7; color:#15803d; padding:10px 14px; border-radius:8px; font-weight:800; font-size:15px; margin-top:8px;\">\n              எனவே, 340 மற்றும் 412 ஆகியவற்றின் மீப்பெரு பொது வகுத்தி (மீ.பொ.வ / HCF) 4 ஆகும்.\n            </div>\n          </div>",
          "ansTamil": "மீதி பூஜ்ஜியம் வரும் வரை தொடர்ந்து வகுக்க வேண்டும். பூஜ்ஜியம் வரும் படிநிலையின் வகுக்கும் எண்ணே மீ.பொ.வ ஆகும்.",
          "blackboard": {
            "title": "யூக்ளிடின் வகுத்தல் வழிமுறை: 340 மற்றும் 412-ன் மீ.பொ.வ",
            "engTitle": "Euclid's Division Algorithm: Step-by-Step Teaching",
            "steps": [
              {
                "stepNum": 0,
                "badge": "📐 அடிப்படைக் கருத்து & சூத்திரம்",
                "badgeEn": "📐 Concept & Formula",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">யூக்ளிடின் வகுத்தல் துணைத்தேற்றம் (சூத்திரம்)</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">அடிப்படைச் சமன்பாடு:</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#ffffff; margin:6px 0;\">\n                      வகுபடும் எண் (a) = வகுக்கும் எண் (b) × ஈவு (q) + மீதி (r)\n                    </div>\n                    <div class=\"bb-line\" style=\"color:#fde047; font-size:15px; font-weight:700;\">\n                      இங்கு 0 ≤ r &lt; b\n                    </div>\n                  </div>\n                  <div class=\"bb-box-yellow\" style=\"margin-top:10px;\">\n                    <div class=\"bb-line\" style=\"font-size:14px; color:#ffffff; line-height:1.6;\">\n                      💡 மீதி <b>r</b> பூஜ்ஜியம் (0) ஆகும் வரை நாம் இந்த வகுத்தல் படிநிலைகளைத் தொடர்ந்து செய்வோம்.\n                    </div>\n                  </div>\n                ",
                "audioScriptTa": "கவனிப்போம்: யூக்ளிடின் வகுத்தல் துணைத்தேற்ற சூத்திரம்: வகுபடும் எண் a சமம் வகுக்கும் எண் b பெருக்கல் ஈவு q கூட்டல் மீதி r; இங்கு மீதி r பூஜ்ஜியம் அல்லது பூஜ்ஜியத்தை விடப் பெரியது மற்றும் b-ஐ விடச் சிறியது. மீதி பூஜ்ஜியம் வரும் வரை நாம் இந்தப் படிநிலைகளைத் தொடர்ந்து செய்வோம்.",
                "audioScriptEn": "Let us understand the step-by-step evaluation. Euclid's division algorithm is based on: Dividend a equals Divisor b times Quotient q plus Remainder r, where 0 <= r < b. We apply this until the remainder becomes 0.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">யூக்ளிடின் வகுத்தல் துணைத்தேற்றம் (சூத்திரம்)</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-box-title\" style=\"color:#67e8f9;\">அடிப்படைச் சமன்பாடு:</div>\n                    <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#ffffff; margin:6px 0;\">\n                      வகுபடும் எண் (a) = வகுக்கும் எண் (b) × ஈவு (q) + மீதி (r)\n                    </div>\n                    <div class=\"bb-line\" style=\"color:#fde047; font-size:15px; font-weight:700;\">\n                      இங்கு 0 ≤ r &lt; b\n                    </div>\n                  </div>\n                  <div class=\"bb-box-yellow\" style=\"margin-top:10px;\">\n                    <div class=\"bb-line\" style=\"font-size:14px; color:#ffffff; line-height:1.6;\">\n                      💡 மீதி <b>r</b> பூஜ்ஜியம் (0) ஆகும் வரை நாம் இந்த வகுத்தல் படிநிலைகளைத் தொடர்ந்து செய்வோம்.\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 1,
                "badge": "① படி 1: 412-ஐ 340-ஆல் வகுத்தல்",
                "badgeEn": "① Step 1: Divide 412 by 340",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 1: முதல் வகுத்தல்</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">எண்களை ஒப்பிட: <b>412 &gt; 340</b></div>\n                    <div class=\"bb-line\" style=\"font-size:14px; color:#93c5fd; margin-top:4px;\">412-ஐ 340-ஆல் வகுப்போம்:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      412 = 340 × 1 + 72\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 1, மீதி r = 72 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptTa": "படி ஒன்று: இங்கு 412 என்பது 340-ஐ விடப் பெரியது. எனவே 412-ஐ 340-ஆல் வகுப்போம். 340 ஒரு முறை அடங்கும், மீதி 72 வரும். 412 சமம் 340 பெருக்கல் 1 கூட்டல் 72. இங்கு மீதி 72 பூஜ்ஜியம் அல்ல. எனவே அடுத்த படிக்குச் செல்வோம்.",
                "audioScriptEn": "Step 1: Since 412 is greater than 340, we divide 412 by 340. 412 equals 340 times 1 plus 72. The remainder is 72, which is not 0.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 1: முதல் வகுத்தல்</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">எண்களை ஒப்பிட: <b>412 &gt; 340</b></div>\n                    <div class=\"bb-line\" style=\"font-size:14px; color:#93c5fd; margin-top:4px;\">412-ஐ 340-ஆல் வகுப்போம்:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      412 = 340 × 1 + 72\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 1, மீதி r = 72 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 2,
                "badge": "② படி 2: 340 மற்றும் 72-ஐ வகுத்தல்",
                "badgeEn": "② Step 2: Apply to 340 and 72",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 2: இரண்டாம் வகுத்தல்</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">புதிய வகுபடும் எண் <b>340</b>, வகுக்கும் எண் <b>72</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      340 = 72 × 4 + 52\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 4, மீதி r = 52 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptTa": "படி இரண்டு: இப்போது முந்தைய வகுக்கும் எண் 340-ஐ வகுபடும் எண்ணாகவும், மீதி 72-ஐ வகுக்கும் எண்ணாகவும் கொள்வோம். 340 சமம் 72 பெருக்கல் 4 கூட்டல் 52. இங்கு மீதி 52 பூஜ்ஜியம் அல்ல.",
                "audioScriptEn": "Step 2: Apply lemma to new dividend 340 and divisor 72. 340 equals 72 times 4 plus 52. Remainder is 52, which is not zero.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 2: இரண்டாம் வகுத்தல்</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">புதிய வகுபடும் எண் <b>340</b>, வகுக்கும் எண் <b>72</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      340 = 72 × 4 + 52\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 4, மீதி r = 52 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 3,
                "badge": "③ படி 3: 72 மற்றும் 52-ஐ வகுத்தல்",
                "badgeEn": "③ Step 3: Apply to 72 and 52",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 3: மூன்றாம் வகுத்தல்</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>72</b>, வகுக்கும் எண் <b>52</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      72 = 52 × 1 + 20\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 1, மீதி r = 20 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptTa": "படி மூன்று: அடுத்ததாக 72 மற்றும் 52-க்குத் தேற்றத்தைப் பொருத்துவோம். 72-ல் 52 ஒரு முறை அடங்கும், மீதி 20 கிடைக்கும். 72 சமம் 52 பெருக்கல் 1 கூட்டல் 20. இங்கு மீதி 20 பூஜ்ஜியம் அல்ல.",
                "audioScriptEn": "Step 3: Apply lemma to 72 and 52. 72 equals 52 times 1 plus 20. Remainder is 20, not zero.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 3: மூன்றாம் வகுத்தல்</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>72</b>, வகுக்கும் எண் <b>52</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      72 = 52 × 1 + 20\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 1, மீதி r = 20 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 4,
                "badge": "④ படி 4: 52 மற்றும் 20-ஐ வகுத்தல்",
                "badgeEn": "④ Step 4: Apply to 52 and 20",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 4: நான்காம் வகுத்தல்</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>52</b>, வகுக்கும் எண் <b>20</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      52 = 20 × 2 + 12\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 2, மீதி r = 12 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptTa": "படி நான்கு: இப்போது 52-ஐ 20-ஆல் வகுப்போம். 20 இரண்டு முறை அடங்கி 40 ஆகும், மீதி 12 வரும். 52 சமம் 20 பெருக்கல் 2 கூட்டல் 12. இங்கு மீதி 12 பூஜ்ஜியம் அல்ல.",
                "audioScriptEn": "Step 4: Apply lemma to 52 and 20. 52 equals 20 times 2 plus 12. Remainder is 12, not zero.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 4: நான்காம் வகுத்தல்</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>52</b>, வகுக்கும் எண் <b>20</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      52 = 20 × 2 + 12\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 2, மீதி r = 12 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 5,
                "badge": "⑤ படி 5: 20 மற்றும் 12-ஐ வகுத்தல்",
                "badgeEn": "⑤ Step 5: Apply to 20 and 12",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 5: ஐந்தாம் வகுத்தல்</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>20</b>, வகுக்கும் எண் <b>12</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      20 = 12 × 1 + 8\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 1, மீதி r = 8 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptTa": "படி ஐந்து: அடுத்து 20-ஐ 12-ஆல் வகுப்போம். 12 ஒரு முறை அடங்கும், மீதி 8 கிடைக்கும். 20 சமம் 12 பெருக்கல் 1 கூட்டல் 8. இங்கு மீதி 8 பூஜ்ஜியம் அல்ல.",
                "audioScriptEn": "Step 5: Apply lemma to 20 and 12. 20 equals 12 times 1 plus 8. Remainder is 8, not zero.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 5: ஐந்தாம் வகுத்தல்</div>\n                  <div class=\"bb-box-blue\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>20</b>, வகுக்கும் எண் <b>12</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      20 = 12 × 1 + 8\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 1, மீதி r = 8 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 6,
                "badge": "⑥ படி 6: 12 மற்றும் 8-ஐ வகுத்தல்",
                "badgeEn": "⑥ Step 6: Apply to 12 and 8",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 6: ஆறாம் வகுத்தல்</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>12</b>, வகுக்கும் எண் <b>8</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      12 = 8 × 1 + 4\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 1, மீதி r = 4 ≠ 0\n                    </div>\n                  </div>\n                ",
                "audioScriptTa": "படி ஆறு: இப்போது 12-ஐ 8-ஆல் வகுப்போம். 8 ஒரு முறை அடங்கும், மீதி 4 வரும். 12 சமம் 8 பெருக்கல் 1 கூட்டல் 4. இங்கு மீதி 4 பூஜ்ஜியம் அல்ல.",
                "audioScriptEn": "Step 6: Apply lemma to 12 and 8. 12 equals 8 times 1 plus 4. Remainder is 4, not zero.",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 6: ஆறாம் வகுத்தல்</div>\n                  <div class=\"bb-box-cyan\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>12</b>, வகுக்கும் எண் <b>8</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:20px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      12 = 8 × 1 + 4\n                    </div>\n                    <div class=\"bb-pill-cyan\" style=\"font-size:14px; font-weight:700; color:#fde047;\">\n                      ஈவு q = 1, மீதி r = 4 ≠ 0\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 7,
                "badge": "⑦ படி 7: 8 மற்றும் 4-ஐ வகுத்தல் (மீதி = 0)",
                "badgeEn": "⑦ Step 7: Apply to 8 and 4 (Remainder = 0)",
                "chalkHtml": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 7: இறுதி வகுத்தல்</div>\n                  <div class=\"bb-box-green\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>8</b>, வகுக்கும் எண் <b>4</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:22px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      8 = 4 × 2 + 0\n                    </div>\n                    <div class=\"bb-pill-magenta\" style=\"font-size:15px; font-weight:800; color:#86efac; margin-top:8px;\">\n                      🎉 மீதி தற்போது 0 ஆகிவிட்டது!\n                    </div>\n                  </div>\n                ",
                "audioScriptTa": "படி ஏழு: இறுதியாக 8-ஐ 4-ஆல் வகுப்போம். 4 இரண்டு முறை சரியாக அடங்கி மீதி பூஜ்ஜியம் கிடைக்கிறது! 8 சமம் 4 பெருக்கல் 2 கூட்டல் 0. மீதி பூஜ்ஜியம் வந்துவிட்டது!",
                "audioScriptEn": "Step 7: Apply lemma to 8 and 4. 8 equals 4 times 2 plus 0. The remainder has now become 0!",
                "chalkHtmlEn": "\n                  <div class=\"bb-line bb-title\" style=\"color:#fde047; font-weight:800;\">படி 7: இறுதி வகுத்தல்</div>\n                  <div class=\"bb-box-green\">\n                    <div class=\"bb-line\">வகுபடும் எண் <b>8</b>, வகுக்கும் எண் <b>4</b>:</div>\n                    <div class=\"bb-line\" style=\"font-size:22px; font-weight:800; color:#ffffff; margin:8px 0;\">\n                      8 = 4 × 2 + 0\n                    </div>\n                    <div class=\"bb-pill-magenta\" style=\"font-size:15px; font-weight:800; color:#86efac; margin-top:8px;\">\n                      🎉 மீதி தற்போது 0 ஆகிவிட்டது!\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 8,
                "badge": "🏆 இறுதி முடிவு & மீ.பொ.வ",
                "badgeEn": "🏆 Final Conclusion & HCF",
                "chalkHtml": "\n                  <div class=\"bb-box-yellow\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047; font-size:16px;\">இறுதி முடிவு:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:6px; line-height:1.6;\">\n                      மீதி பூஜ்ஜியம் வரும் இந்த இறுதிப் படிநிலையில் உள்ள வகுக்கும் எண் <b>4</b> ஆகும்.\n                    </div>\n                    <div class=\"bb-pill-magenta\" style=\"font-size:20px; font-weight:800; margin-top:14px; text-align:center;\">\n                      மீ.பொ.வ (340, 412) = 4\n                    </div>\n                  </div>\n                \n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "audioScriptTa": "முடிவு: மீதி பூஜ்ஜியம் வரும் இந்த இறுதிப் படிநிலையில் உள்ள வகுக்கும் எண் 4 ஆகும். எனவே, 340 மற்றும் 412 ஆகியவற்றின் மீப்பெரு பொது வகுத்தி 4 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Conclusion: The divisor at this final stage is 4, which is the required HCF. Highest Common Factor of 340 and 412 is 4. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!",
                "chalkHtmlEn": "\n                  <div class=\"bb-box-yellow\">\n                    <div class=\"bb-box-title\" style=\"color:#fde047; font-size:16px;\">இறுதி முடிவு:</div>\n                    <div class=\"bb-line\" style=\"font-size:15px; color:#ffffff; margin-top:6px; line-height:1.6;\">\n                      மீதி பூஜ்ஜியம் வரும் இந்த இறுதிப் படிநிலையில் உள்ள வகுக்கும் எண் <b>4</b> ஆகும்.\n                    </div>\n                    <div class=\"bb-pill-magenta\" style=\"font-size:20px; font-weight:800; margin-top:14px; text-align:center;\">\n                      மீ.பொ.வ (340, 412) = 4\n                    </div>\n                  </div>\n                \n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>"
              }
            ]
          }
        },
        {
          "id": "m_tm_2_3",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examYear": "2022",
          "examTag": "2022*",
          "q": "13824 = 2ᵃ × 3ᵇ எனில், a மற்றும் b ஆகியவற்றின் மதிப்பைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            13824-ஐப் பகா காரணிப்படுத்துதல்:<br>\n            13824 ÷ 2 = 6912<br>\n            6912 ÷ 2 = 3456<br>\n            3456 ÷ 2 = 1728<br>\n            1728 ÷ 2 = 864<br>\n            864 ÷ 2 = 432<br>\n            432 ÷ 2 = 216<br>\n            216 ÷ 2 = 108<br>\n            108 ÷ 2 = 54<br>\n            54 ÷ 2 = 27<br>\n            27 = 3 × 3 × 3 = 3³<br><br>\n            எனவே, 13824 = 2⁹ × 3³<br>\n            கொடுக்கப்பட்டது: 13824 = 2ᵃ × 3ᵇ<br>\n            அடுக்குகளை ஒப்பிட:<br>\n            <b>a = 9</b> மற்றும் <b>b = 3</b>\n          </div>",
          "ansTamil": "கொடுக்கப்பட்ட எண்ணைத் தொடர்ந்து 2 மற்றும் 3-ஆல் பகா காரணிப்படுத்தி அடுக்குகளை ஒப்பிட விடை கிடைக்கும்.",
          "blackboard": {
            "title": "அடிப்படை எண்ணியல் தேற்றம்: 13824 = 2ᵃ × 3ᵇ",
            "engTitle": "Fundamental Theorem of Arithmetic: 13824 = 2ᵃ × 3ᵇ",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① 2-ஆல் பகா காரணிப்படுத்துதல்",
                "badgeEn": "① Prime Factorize by 2",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: 13824-ஐ 2-ஆல் தொடர்ந்து வகுத்தல்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">13824 ÷ 2 = 6912 &nbsp;|&nbsp; 6912 ÷ 2 = 3456 &nbsp;|&nbsp; 3456 ÷ 2 = 1728</div>\n            <div class=\"bb-line\">1728 ÷ 2 = 864 &nbsp;|&nbsp; 864 ÷ 2 = 432 &nbsp;|&nbsp; 432 ÷ 2 = 216</div>\n            <div class=\"bb-line\">216 ÷ 2 = 108 &nbsp;|&nbsp; 108 ÷ 2 = 54 &nbsp;|&nbsp; 54 ÷ 2 = <b>27</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">மொத்தம் 9 முறை 2-ஆல் வகுக்கப்படுகிறது ➔ 2⁹ × 27</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Repeatedly Divide 13824 by 2</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">13824 ÷ 2 = 6912 &nbsp;|&nbsp; 6912 ÷ 2 = 3456 &nbsp;|&nbsp; 3456 ÷ 2 = 1728</div>\n            <div class=\"bb-line\">1728 ÷ 2 = 864 &nbsp;|&nbsp; 864 ÷ 2 = 432 &nbsp;|&nbsp; 432 ÷ 2 = 216</div>\n            <div class=\"bb-line\">216 ÷ 2 = 108 &nbsp;|&nbsp; 108 ÷ 2 = 54 &nbsp;|&nbsp; 54 ÷ 2 = <b>27</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Divided by 2 nine times ➔ 2⁹ × 27</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 13824 என்ற எண்ணை 2-ஆல் தொடர்ந்து வகுப்போம். 6912, 3456, 1728, 864, 432, 216, 108, 54, இறுதியாக 27 கிடைக்கிறது. மொத்தம் 9 முறை 2 வருவதால் 2 இன் அடுக்கு 9 பெருக்கல் 27 என எழுதலாம்.",
                "audioScriptEn": "Step 1: Let us divide 13824 repeatedly by 2. We get 6912, 3456, 1728, 864, 432, 216, 108, 54, and finally 27. Counting the twos gives 2 to the power 9 times 27."
              },
              {
                "stepNum": 2,
                "badge": "② 27-ஐ 3-ஆல் காரணிப்படுத்துதல்",
                "badgeEn": "② Factorize 27 by 3",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">27 = 3 × 3 × 3 = <b>3³</b></div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; font-size:16px; margin-top:6px;\">எனவே, 13824 = 2⁹ × 3³</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">27 = 3 × 3 × 3 = <b>3³</b></div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; font-size:16px; margin-top:6px;\">Therefore, 13824 = 2⁹ × 3³</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: 27-ஐ 3 பெருக்கல் 3 பெருக்கல் 3, அதாவது 3 இன் அடுக்கு 3 என எழுதலாம். எனவே 13824 சமம் 2 இன் அடுக்கு 9 பெருக்கல் 3 இன் அடுக்கு 3.",
                "audioScriptEn": "Step 2: Next, 27 equals 3 times 3 times 3, which is 3 cubed. So 13824 equals 2 to the power 9 multiplied by 3 cubed."
              },
              {
                "stepNum": 3,
                "badge": "③ அடுக்குகளை ஒப்பிட்டு விடை காணல்",
                "badgeEn": "③ Compare Powers & Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">கொடுக்கப்பட்டது: 2ᵃ × 3ᵇ = 2⁹ × 3³</div>\n            <div class=\"bb-line\">இருபுறமும் 2 மற்றும் 3-ன் அடுக்குகளை ஒப்பிட:</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: a = 9, b = 3</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
      "id": "sec_tm_2_2",
      "title": "பயிற்சி 2.3: மட்டு எண்கணிதம் (Modular Arithmetic)",
      "author": "அத்தியாயம் 2: எண்களும் தொடர்வரிசைகளும்",
      "questions": [
        {
          "id": "m_tm_2_4",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examYear": "2024",
          "examTag": "2024*",
          "isImportant": true,
          "q": "8x ≡ 1 (mod 11) என்ற சமன்பாட்டை நிறைவு செய்யும் x-ன் குறைந்தபட்ச மிகை முழு மதிப்பைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            8x ≡ 1 (mod 11)<br>\n            மட்டு எண்கணித வரையறைப்படி:<br>\n            8x - 1 ஆனது 11-ன் மடங்கு ஆகும்.<br>\n            8x - 1 = 11k (இங்கு k என்பது ஏதேனும் ஒரு முழு)<br>\n            8x = 11k + 1<br>\n            <b>x = (11k + 1) / 8</b><br><br>\n            x ஒரு முழு எண் ஆக அமைய k-க்கு 1, 2, 3, ... எனப் பிரதியிட:<br>\n            • k = 1 எனில்: x = (11(1) + 1)/8 = 12/8 (முழு எண் அல்ல)<br>\n            • k = 2 எனில்: x = (11(2) + 1)/8 = 23/8 (முழு எண் அல்ல)<br>\n            • k = 3 எனில்: x = (11(3) + 1)/8 = (33 + 1)/8 = 34/8 (முழு எண் அல்ல)<br>\n            • k = 4 எனில்: x = (11(4) + 1)/8 = (44 + 1)/8 = 45/8 (முழு எண் அல்ல)<br>\n            • k = 5 எனில்: x = (11(5) + 1)/8 = (55 + 1)/8 = 56/8 = <b>7</b> (முழு எண்!)<br><br>\n            <b>எனவே, x-ன் குறைந்தபட்ச மிகை முழு மதிப்பு = 7 ஆகும்.</b>\n          </div>",
          "ansTamil": "8x - 1 என்பது 11-ஆல் வகுபட வேண்டும். 8 பெருக்கல் 7 கழித்தல் ஒன்று சமம் 55, இது 11-ஆல் வகுபடும்.",
          "blackboard": {
            "title": "மட்டு எண்கணிதம்: 8x ≡ 1 (மட்டு 11) தீர்வு",
            "engTitle": "Solving Congruence: 8x ≡ 1 (mod 11)",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① மட்டு சமன்பாட்டை நேரியல் சமன்பாடாக மாற்றுதல்",
                "badgeEn": "① Convert Congruence to Linear Equation",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: மட்டு வரையறைப்படி எழுதுதல்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">8x ≡ 1 (mod 11) &nbsp;➔&nbsp; 8x - 1 ஆனது 11-ன் மடங்கு</div>\n            <div class=\"bb-line\">8x - 1 = 11k &nbsp;(k ஒரு முழு எண்)</div>\n            <div class=\"bb-line\" style=\"font-size:16.5px; font-weight:800; color:#fde047; margin-top:6px;\">x = (11k + 1) / 8</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Apply Modular Arithmetic Definition</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">8x ≡ 1 (mod 11) &nbsp;➔&nbsp; 8x - 1 is divisible by 11</div>\n            <div class=\"bb-line\">8x - 1 = 11k &nbsp;(for integer k)</div>\n            <div class=\"bb-line\" style=\"font-size:16.5px; font-weight:800; color:#fde047; margin-top:6px;\">x = (11k + 1) / 8</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 8x ஒருங்கிசைவு 1 மட்டு 11 என்றால், 8x கழித்தல் 1 என்பது 11-ஆல் வகுபடும். ஆகவே 8x கழித்தல் 1 சமம் 11k. இதில் இருந்து x சமம் 11k கூட்டல் 1 கீழ் 8 என எழுதுவோம்.",
                "audioScriptEn": "Step 1: 8x congruent to 1 modulo 11 means 8x minus 1 is a multiple of 11. So 8x minus 1 equals 11k, which gives x equals 11k plus 1 divided by 8."
              },
              {
                "stepNum": 2,
                "badge": "② k = 1, 2, 3, 4 மதிப்புகளைச் சோதித்தல்",
                "badgeEn": "② Test k = 1, 2, 3, 4",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">• k = 1 ➔ x = (11 + 1)/8 = 12/8 (முழு எண் அல்ல)</div>\n            <div class=\"bb-line\">• k = 2 ➔ x = (22 + 1)/8 = 23/8 (முழு எண் அல்ல)</div>\n            <div class=\"bb-line\">• k = 3 ➔ x = (33 + 1)/8 = 34/8 (முழு எண் அல்ல)</div>\n            <div class=\"bb-line\">• k = 4 ➔ x = (44 + 1)/8 = 45/8 (முழு எண் அல்ல)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">• For k = 1 ➔ x = 12/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 2 ➔ x = 23/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 3 ➔ x = 34/8 (Not an integer)</div>\n            <div class=\"bb-line\">• For k = 4 ➔ x = 45/8 (Not an integer)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: x முழு எண்ணாகக் கிடைக்க k-க்கு 1, 2, 3, 4 எனப் பிரதியிட்டால் 12 கீழ் 8, 23 கீழ் 8, 34 கீழ் 8, 45 கீழ் 8 ஆகியவை முழு எண்களாக அமையவில்லை.",
                "audioScriptEn": "Step 2: Let us test positive integer values of k. For k equals 1, 2, 3, and 4, we get 12 by 8, 23 by 8, 34 by 8, and 45 by 8. None of these are integers."
              },
              {
                "stepNum": 3,
                "badge": "③ k = 5 பிரதியிட்டு x = 7 பெறுதல்",
                "badgeEn": "③ Substitute k = 5 & Find Least x",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• k = 5 ➔ x = (11 × 5 + 1) / 8 = 56 / 8 = <b>7</b> (முழு எண்!)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: x = 7</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">• For k = 5 ➔ x = (11 × 5 + 1) / 8 = 56 / 8 = <b>7</b> (Integer!)</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: x = 7</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: இப்போது k சமம் 5 எனப் பிரதியிட, 55 கூட்டல் 1 சமம் 56. 56-ஐ 8-ஆல் வகுத்தால் 7 கிடைக்கிறது. எனவே x-ன் குறைந்தபட்ச மிகை முழு மதிப்பு 7 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Now substituting k equals 5 gives 55 plus 1 equals 56. Dividing 56 by 8 gives 7. Therefore, the least positive value of x is 7. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_2_5",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "q": "முற்பகல் 7 மணிக்கு 100 மணி நேரத்திற்குப் பிறகு நேரம் என்னவாக இருக்கும்?",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கடிகாரத்தில் ஒரு முழு சுற்று என்பது 24 மணி நேரம் கொண்ட மட்டு ஆகும் (mod 24).<br>\n            தற்போதைய நேரம்: காலை 7:00 மணி.<br>\n            100 மணி நேரத்தை 24-ஆல் வகுத்து மட்டு காண:<br>\n            100 = 24 × 4 + 4<br>\n            அதாவது, 100 ≡ 4 (mod 24)<br><br>\n            எனவே, 100 மணி நேரத்திற்குப் பிறகு நேரம் = 7 + 4 = 11 மணி.<br>\n            <b>விடை: முற்பகல் 11:00 மணி (11:00 AM) ஆகும்.</b>\n          </div>",
          "ansTamil": "100-ஐ 24-ஆல் வகுத்தால் 4 முழு சுற்றுகள் முடிந்து மீதி 4 மணி நேரம் வரும். 7 உடன் 4-ஐக் கூட்டினால் காலை 11 மணி ஆகும்.",
          "blackboard": {
            "title": "கடிகார மட்டு கணக்கு: 100 மணி நேரத்திற்குப் பிறகு நேரம்",
            "engTitle": "Clock Modular Arithmetic: Time 100 Hours After 7:00 a.m.",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① 24 மணி நேர கடிகார மட்டு (mod 24)",
                "badgeEn": "① Understand 24-Hour Clock Modulo",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: கடிகார மட்டு விதி</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• ஒரு நாளில் <b>24 மணி நேரம்</b> உள்ளது (மட்டு 24).</div>\n            <div class=\"bb-line\">• தற்போதைய நேரம் = <b>முற்பகல் 7:00 மணி</b></div>\n            <div class=\"bb-line\">• கடக்க வேண்டிய நேரம் = <b>100 மணி நேரம்</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: 24-Hour Clock Rule</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• One complete day has <b>24 hours</b> (Modulo 24).</div>\n            <div class=\"bb-line\">• Current time = <b>7:00 a.m.</b></div>\n            <div class=\"bb-line\">• Hours to add = <b>100 hours</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: ஒரு முழு நாளில் 24 மணி நேரம் உள்ளதால், நாம் மட்டு 24 பயன்படுத்த வேண்டும். தற்போதைய நேரம் காலை 7 மணி. இதிலிருந்து 100 மணி நேரத்திற்குப் பிறகு நேரம் என்ன எனக் காண்போம்.",
                "audioScriptEn": "Step 1: A complete day has 24 hours, so we work with modulo 24. Starting from 7:00 a.m., we want the time after 100 hours."
              },
              {
                "stepNum": 2,
                "badge": "② 100-ஐ 24-ஆல் வகுத்து மீதி காணல்",
                "badgeEn": "② Divide 100 by 24 (Find Remainder)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">100 = 24 × 4 + <b>4</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">அதாவது, 100 ≡ 4 (mod 24)</div>\n            <div class=\"bb-line\" style=\"font-size:13.5px; color:#cbd5e1; margin-top:4px;\">(4 முழு நாட்கள் + கூடுதலாக 4 மணி நேரம்)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">100 = 24 × 4 + <b>4</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">That is, 100 ≡ 4 (mod 24)</div>\n            <div class=\"bb-line\" style=\"font-size:13.5px; color:#cbd5e1; margin-top:4px;\">(4 full days = 96 hours, plus 4 extra hours)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: 100-ஐ 24-ஆல் வகுத்தால், 24 பெருக்கல் 4 சமம் 96, மீதி 4 கிடைக்கும். அதாவது 4 முழு நாட்களுக்குப் பிறகு கூடுதலாக 4 மணி நேரம் செல்லும்.",
                "audioScriptEn": "Step 2: Dividing 100 by 24 gives 24 times 4 equals 96 with remainder 4. So after 4 complete days, 4 extra hours remain."
              },
              {
                "stepNum": 3,
                "badge": "③ 7 மணியுடன் 4 மணி சேர்த்து விடை காணல்",
                "badgeEn": "③ Add 4 Hours to 7:00 a.m.",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">தேவையான நேரம் = 7:00 + 4 மணி நேரம்</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: முற்பகல் 11:00 மணி (11:00 a.m.)</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
      "id": "sec_tm_2_3",
      "title": "பயிற்சி 2.5 & 2.6: கூட்டுத்தொடர்வரிசை (Arithmetic Progression - AP)",
      "author": "அத்தியாயம் 2: எண்களும் தொடர்வரிசைகளும்",
      "questions": [
        {
          "id": "m_tm_2_6",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examYear": "2023",
          "examTag": "2023*",
          "isImportant": true,
          "q": "3 + k, 18 - k, 5k + 1 என்பவை ஒரு கூட்டுத்தொடர்வரிசையில் உள்ளன எனில், k-ன் மதிப்பைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கொடுக்கப்பட்டவை கூட்டுத்தொடர்வரிசையில் உள்ளதால், பொது வித்தியாசம் சமமாக இருக்கும்:<br>\n            <b>t₂ - t₁ = t₃ - t₂</b> (அல்லது 2t₂ = t₁ + t₃)<br><br>\n            இங்கு:<br>\n            t₁ = 3 + k<br>\n            t₂ = 18 - k<br>\n            t₃ = 5k + 1<br><br>\n            2(18 - k) = (3 + k) + (5k + 1)<br>\n            36 - 2k = 6k + 4<br>\n            36 - 4 = 6k + 2k<br>\n            32 = 8k<br>\n            k = 32 / 8<br>\n            <b>k = 4</b><br><br>\n            <b>விடை: k = 4 ஆகும்.</b>\n          </div>",
          "ansTamil": "கூட்டுத்தொடரின் முக்கிய விதி: 2b = a + c. நடு உறுப்பின் இரண்டு மடங்கு முதல் மற்றும் மூன்றாம் உறுப்புகளின் கூடுதலுக்குச் சமம்.",
          "blackboard": {
            "title": "கூட்டுத்தொடர்வரிசையில் k-ன் மதிப்பு காணுதல்",
            "engTitle": "Finding k in an Arithmetic Progression (A.P.)",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① கூட்டுத்தொடர் நிபந்தனை (2t₂ = t₁ + t₃)",
                "badgeEn": "① A.P. Property (2t₂ = t₁ + t₃)",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: மூன்று உறுப்புகளுக்கான நிபந்தனை</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">t₁ = 3 + k, &nbsp; t₂ = 18 - k, &nbsp; t₃ = 5k + 1</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">பொது வித்தியாசம் சமம் ➔ t₂ - t₁ = t₃ - t₂ (அல்லது 2t₂ = t₁ + t₃)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Condition for Three Terms in A.P.</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">t₁ = 3 + k, &nbsp; t₂ = 18 - k, &nbsp; t₃ = 5k + 1</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Common difference is equal ➔ 2t₂ = t₁ + t₃</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: மூன்று உறுப்புகள் கூட்டுத்தொடர்வரிசையில் இருந்தால், நடு உறுப்பின் இரு மடங்கு முதல் மற்றும் மூன்றாம் உறுப்புகளின் கூடுதலுக்குச் சமம். அதாவது 2t2 சமம் t1 கூட்டல் t3.",
                "audioScriptEn": "Step 1: When three terms t1, t2, t3 are in an Arithmetic Progression, twice the middle term equals the sum of the outer terms: 2 t2 equals t1 plus t3."
              },
              {
                "stepNum": 2,
                "badge": "② மதிப்புகளைப் பிரதியிட்டு சுருக்குதல்",
                "badgeEn": "② Substitute and Simplify",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">2(18 - k) = (3 + k) + (5k + 1)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\">36 - 2k = 6k + 4</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">2(18 - k) = (3 + k) + (5k + 1)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\">36 - 2k = 6k + 4</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: மதிப்புகளைப் பிரதியிடுவோம். 2 பெருக்கல் 18 கழித்தல் k சமம் 3 கூட்டல் k கூட்டல் 5k கூட்டல் 1. சுருக்கினால் 36 கழித்தல் 2k சமம் 6k கூட்டல் 4 கிடைக்கும்.",
                "audioScriptEn": "Step 2: Substituting the expressions: 2 into 18 minus k equals 3 plus k plus 5k plus 1. Expanding gives 36 minus 2k equals 6k plus 4."
              },
              {
                "stepNum": 3,
                "badge": "③ k-ன் மதிப்பு காணுதல்",
                "badgeEn": "③ Solve for k",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">36 - 4 = 6k + 2k &nbsp;➔&nbsp; 32 = 8k</div>\n            <div class=\"bb-line\">k = 32 / 8</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: k = 4</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">36 - 4 = 6k + 2k &nbsp;➔&nbsp; 32 = 8k</div>\n            <div class=\"bb-line\">k = 32 / 8</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: k = 4</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 36 கழித்தல் 4 சமம் 32. 6k கூட்டல் 2k சமம் 8k. எனவே 32-ஐ 8-ஆல் வகுத்தால் k சமம் 4 என விடை கிடைக்கிறது. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Grouping terms gives 32 equals 8k. Dividing 32 by 8 gives k equals 4. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_2_7",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examTag": "அரசு மாதிரி",
          "q": "-11, -15, -19, ... என்ற கூட்டுத்தொடர்வரிசையின் 19-வது உறுப்பைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கொடுக்கப்பட்ட தொடர்வரிசை: -11, -15, -19, ...<br>\n            முதல் உறுப்பு a = -11<br>\n            பொது வித்தியாசம் d = t₂ - t₁ = -15 - (-11) = -15 + 11 = <b>-4</b><br><br>\n            n-ஆம் உறுப்பு சூத்திரம்: <b>tₙ = a + (n - 1)d</b><br>\n            19-வது உறுப்பு t₁₉ = -11 + (19 - 1)(-4)<br>\n            t₁₉ = -11 + 18(-4)<br>\n            t₁₉ = -11 - 72<br>\n            <b>t₁₉ = -83</b><br><br>\n            <b>விடை: 19-வது உறுப்பு -83 ஆகும்.</b>\n          </div>",
          "ansTamil": "சூத்திரம் t_n = a + (n-1)d. பொது வித்தியாசம் மைனஸ் 4 என்பதால் உறுப்புகள் குறைந்து கொண்டே செல்லும்.",
          "blackboard": {
            "title": "கூட்டுத்தொடர்வரிசையின் 19-வது உறுப்பு காணுதல்",
            "engTitle": "Finding the 19th Term of an A.P.",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① முதல் உறுப்பு (a) & பொது வித்தியாசம் (d)",
                "badgeEn": "① Identify a, d and n",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: கொடுக்கப்பட்ட கூட்டுத்தொடர்: -11, -15, -19, ...</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• முதல் உறுப்பு <b>a = -11</b></div>\n            <div class=\"bb-line\">• பொது வித்தியாசம் <b>d = t₂ - t₁ = -15 - (-11) = -15 + 11 = -4</b></div>\n            <div class=\"bb-line\">• n = 19</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Given A.P.: -11, -15, -19, ...</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = -11</b></div>\n            <div class=\"bb-line\">• Common difference <b>d = t₂ - t₁ = -15 - (-11) = -15 + 11 = -4</b></div>\n            <div class=\"bb-line\">• n = 19</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட கூட்டுத்தொடரில் முதல் உறுப்பு a சமம் மைனஸ் 11. பொது வித்தியாசம் d சமம் மைனஸ் 15 கழித்தல் மைனஸ் 11, அதாவது மைனஸ் 4. n சமம் 19.",
                "audioScriptEn": "Step 1: In the given A.P., the first term a is minus 11. Common difference d is minus 15 minus of minus 11, which equals minus 4. Here n equals 19."
              },
              {
                "stepNum": 2,
                "badge": "② n-வது உறுப்பு சூத்திரத்தில் பிரதியிடுதல்",
                "badgeEn": "② Apply tₙ = a + (n - 1)d",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">சூத்திரம்: <b>tₙ = a + (n - 1)d</b></div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">t₁₉ = -11 + (19 - 1)(-4)</div>\n            <div class=\"bb-line\" style=\"color:#fde047;\">t₁₉ = -11 + 18(-4)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a + (n - 1)d</b></div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">t₁₉ = -11 + (19 - 1)(-4)</div>\n            <div class=\"bb-line\" style=\"color:#fde047;\">t₁₉ = -11 + 18(-4)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: n-வது உறுப்பு சூத்திரம் t n சமம் a கூட்டல் n கழித்தல் 1 பெருக்கல் d. இதில் மதிப்புகளைப் பிரதியிட மைனஸ் 11 கூட்டல் 18 பெருக்கல் மைனஸ் 4 எனக் கிடைக்கும்.",
                "audioScriptEn": "Step 2: Using the nth term formula tn equals a plus n minus 1 into d, substituting values gives t19 equals minus 11 plus 18 times minus 4."
              },
              {
                "stepNum": 3,
                "badge": "③ சுருக்கி 19-வது உறுப்பு காணல்",
                "badgeEn": "③ Calculate Final Value",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">t₁₉ = -11 - 72</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: 19-வது உறுப்பு (t₁₉) = -83</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">t₁₉ = -11 - 72</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 19th term (t₁₉) = -83</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 18 பெருக்கல் மைனஸ் 4 சமம் மைனஸ் 72. மைனஸ் 11 மற்றும் மைனஸ் 72-ஐக் கூட்டினால் மைனஸ் 83 கிடைக்கும். எனவே 19-வது உறுப்பு மைனஸ் 83. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: 18 times minus 4 is minus 72. Adding minus 11 and minus 72 gives minus 83. So the 19th term is minus 83. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_2_8",
          "videoUrl": "https://youtu.be/L3lXX2Z5XHs",
          "detailedSolution": {
            "title": "விரிவான படிநிலைத் தீர்வு (Step-by-Step Derivation):",
            "sections": [
              {
                "stepNum": 1,
                "title": "எல்லைகளைப் பகுப்பாய்வு செய்து AP அமைத்தல்",
                "badge": "படி 1",
                "html": "\n                  <div style=\"margin-bottom:8px;\"><b>1.1 தொடக்க எண் காணுதல்:</b><br>\n                  300-ஐ 7-ஆல் வகுத்தால்: <b>300 ÷ 7 = 42</b>, மீதி = <b>6</b>.<br>\n                  எனவே 300-க்கு அடுத்த 7-ஆல் வகுபடும் முதல் எண்: <b>a = 300 + (7 - 6) = 301</b>.</div>\n                  <div style=\"margin-bottom:8px;\"><b>1.2 கடைசி எண் காணுதல்:</b><br>\n                  600-ஐ 7-ஆல் வகுத்தால்: <b>600 ÷ 7 = 85</b>, மீதி = <b>5</b>.<br>\n                  எனவே 600-க்கு முந்தைய 7-ஆல் வகுபடும் கடைசி எண்: <b>l = 600 - 5 = 595</b>.</div>\n                  <div style=\"background:#eff6ff; padding:8px 12px; border-radius:8px; border-left:3px solid #2563eb; color:#1e40af; font-weight:700;\">\n                    அமைந்த கூட்டுத்தொடர்வரிசை: 301, 308, 315, ..., 595<br>\n                    (முதல் உறுப்பு a = 301, பொது வித்தியாசம் d = 7, கடைசி உறுப்பு l = 595)\n                  </div>\n                "
              },
              {
                "stepNum": 2,
                "title": "உறுப்புகளின் எண்ணிக்கை (n) கணக்கிடுதல்",
                "badge": "படி 2",
                "html": "\n                  <div style=\"background:#fefce8; padding:8px 12px; border-radius:8px; border:1px solid #facc15; margin-bottom:8px; color:#854d0e;\">\n                    <b>பயன்படுத்தப்படும் சூத்திரம்:</b> n = [(l - a) / d] + 1\n                  </div>\n                  <div>\n                    n = [(595 - 301) / 7] + 1<br>\n                    n = [294 / 7] + 1<br>\n                    n = 42 + 1<br>\n                    <b style=\"color:#15803d; font-size:15px;\">n = 43 உறுப்புகள்</b>\n                  </div>\n                "
              },
              {
                "stepNum": 3,
                "title": "கூட்டுத்தொடரின் கூடுதல் (S₄₃) கணக்கிடுதல்",
                "badge": "படி 3",
                "html": "\n                  <div style=\"background:#f0fdf4; padding:8px 12px; border-radius:8px; border:1px solid #86efac; margin-bottom:8px; color:#166534;\">\n                    <b>கூடுதல் சூத்திரம்:</b> Sₙ = (n / 2) [a + l]\n                  </div>\n                  <div style=\"line-height:1.9;\">\n                    S₄₃ = (43 / 2) [301 + 595]<br>\n                    S₄₃ = (43 / 2) [896]<br>\n                    S₄₃ = 43 × 448<br>\n                    <div style=\"margin:8px 0; background:#f8fafc; padding:8px 12px; border-radius:6px; border:1px dashed #cbd5e1; font-size:13px;\">\n                      ✍️ <b>செய்முறை (Working):</b> 448 × 40 = 17,920; 448 × 3 = 1,344 ➔ 17,920 + 1,344 = <b>19,264</b>\n                    </div>\n                    <div style=\"font-size:16px; font-weight:800; color:#15803d; background:#dcfce7; padding:8px 14px; border-radius:8px; display:inline-block; border:1px solid #86efac;\">\n                      விடை: எண்களின் கூடுதல் S₄₃ = 19,264\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 4,
                "title": "பொதுத்தேர்வு மதிப்பெண் பங்கீடு (Mark Allocation Guide)",
                "badge": "தேர்வு வழிகாட்டி",
                "html": "\n                  <ul style=\"margin:4px 0 4px 18px; line-height:1.7; font-size:13px; color:#475569;\">\n                    <li>முதல் எண் a=301 மற்றும் கடைசி எண் l=595 கண்டறிதல்: <b>1 மதிப்பெண்</b></li>\n                    <li>சூத்திரம் n = [(l-a)/d]+1 எழுதி n=43 கணக்கிடுதல்: <b>1.5 மதிப்பெண்</b></li>\n                    <li>சூத்திரம் Sₙ = (n/2)[a+l] எழுதி பிரதியிடுதல்: <b>1.5 மதிப்பெண்</b></li>\n                    <li>சரியான இறுதி விடை 19,264 கண்டறிதல்: <b>1 மதிப்பெண்</b></li>\n                  </ul>\n                "
              }
            ]
          },
          "type": "5m",
          "mark": "5 மதிப்பெண்",
          "examYear": "2022",
          "examTag": "2022*",
          "isImportant": true,
          "q": "300-க்கும் 600-க்கும் இடையே 7-ஆல் வகுபடும் அனைத்து இயல் எண்களின் கூடுதல் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            300-க்கும் 600-க்கும் இடையே 7-ஆல் வகுபடும் எண்கள்:<br>\n            • 300 ÷ 7 = 42, மீதி 6. எனவே முதல் எண் = 300 + (7 - 6) = <b>301</b><br>\n            • 600 ÷ 7 = 85, மீதி 5. எனவே கடைசி எண் = 600 - 5 = <b>595</b><br><br>\n            அமைந்த கூட்டுத்தொடர்வரிசை: <b>301, 308, 315, ..., 595</b><br>\n            இங்கு a = 301, d = 7, l = 595.<br><br>\n            <b>1. உறுப்புகளின் எண்ணிக்கை (n):</b><br>\n            n = [(l - a) / d] + 1<br>\n            n = [(595 - 301) / 7] + 1<br>\n            n = [294 / 7] + 1 = 42 + 1 = <b>43 உறுப்புகள்</b><br><br>\n            <b>2. கூடுதல் (Sₙ):</b><br>\n            Sₙ = (n / 2) [a + l]<br>\n            S₄₃ = (43 / 2) [301 + 595]<br>\n            S₄₃ = (43 / 2) [896]<br>\n            S₄₃ = 43 × 448<br>\n            <b>S₄₃ = 19264</b><br><br>\n            <b>விடை: எண்களின் கூடுதல் = 19,264 ஆகும்.</b>\n          </div>",
          "ansTamil": "முதலில் முதல் எண் (301), கடைசி எண் (595) கண்டறிந்து, n = [(l-a)/d]+1 மூலம் எண்ணிக்கை கண்டு, பின்னர் S_n = (n/2)(a+l) சூத்திரத்தைப் பயன்படுத்த வேண்டும்.",
          "blackboard": {
            "title": "300 முதல் 600 வரை 7-ஆல் வகுபடும் எண்களின் கூடுதல்",
            "engTitle": "Sum of Multiples of 7 Between 300 and 600",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① முதல் (a), கடைசி (l) & d காணல்",
                "badgeEn": "① Find a, l and d",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: முதல் எண் (a), கடைசி எண் (l) & பொது வித்தியாசம் (d)</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• 300 ÷ 7 = 42, மீதி 6 ➔ அடுத்த மடங்கு: 7 × 43 = <b>301</b> &nbsp;(<b>a = 301</b>)</div>\n            <div class=\"bb-line\">• 600 ÷ 7 = 85, மீதி 5 ➔ கடைசி மடங்கு: 7 × 85 = <b>595</b> &nbsp;(<b>l = 595</b>)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">தொடர்: 301, 308, 315, ..., 595 &nbsp;(<b>d = 7</b>)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Find First Term (a), Last Term (l) & d</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• 300 ÷ 7 = 42, Remainder 6 ➔ Next multiple: 7 × 43 = <b>301</b> &nbsp;(<b>a = 301</b>)</div>\n            <div class=\"bb-line\">• 600 ÷ 7 = 85, Remainder 5 ➔ Last multiple: 7 × 85 = <b>595</b> &nbsp;(<b>l = 595</b>)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">A.P.: 301, 308, 315, ..., 595 &nbsp;(<b>d = 7</b>)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: முதலில் 300-க்கும் 600-க்கும் இடையே 7-ஆல் வகுபடும் முதல் மற்றும் கடைசி எண்களைக் காண்போம். 300-ஐ 7-ஆல் வகுத்தால், ஈவு 42, மீதி 6. எனவே அடுத்த மடங்கு 7 பெருக்கல் 43, முதல் உறுப்பு a சமம் 301. அடுத்து 600-ஐ 7-ஆல் வகுத்தால், ஈவு 85, மீதி 5. எனவே கடைசி மடங்கு 7 பெருக்கல் 85, கடைசி உறுப்பு l சமம் 595. ஒவ்வொரு எண்ணும் 7 கூடுவதால், பொது வித்தியாசம் d சமம் 7.",
                "audioScriptEn": "Step 1: First, let us find the first and last numbers between 300 and 600 that are divisible by 7. Divide 300 by 7. We get 42 with remainder 6. So the next multiple is 7 times 43, which gives the first term, a equals 301. Next, divide 600 by 7. We get 85 with remainder 5. So the last multiple is 7 times 85, giving the last term, l equals 595. Each number increases by 7, so common difference d equals 7."
              },
              {
                "stepNum": 2,
                "badge": "② உறுப்புகளின் எண்ணிக்கை (n) காணல்",
                "badgeEn": "② Find n Using l = a + (n-1)d",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">சூத்திரம்: l = a + (n - 1)d</div>\n            <div class=\"bb-line\">595 = 301 + (n - 1) × 7</div>\n            <div class=\"bb-line\">595 - 301 = 7(n - 1) &nbsp;➔&nbsp; 294 = 7(n - 1)</div>\n            <div class=\"bb-line\">294 ÷ 7 = n - 1 &nbsp;➔&nbsp; 42 = n - 1</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:6px;\">எனவே n = 43 உறுப்புகள்</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Formula: l = a + (n - 1)d</div>\n            <div class=\"bb-line\">595 = 301 + (n - 1) × 7</div>\n            <div class=\"bb-line\">595 - 301 = 7(n - 1) &nbsp;➔&nbsp; 294 = 7(n - 1)</div>\n            <div class=\"bb-line\">294 ÷ 7 = n - 1 &nbsp;➔&nbsp; 42 = n - 1</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:6px;\">Therefore, n = 43 terms</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இப்போது உறுப்புகளின் எண்ணிக்கை n-ஐக் காண்போம். சூத்திரம் l சமம் a கூட்டல் n கழித்தல் 1 பெருக்கல் d. மதிப்புகளைப் பிரதியிட்டால், 595 சமம் 301 கூட்டல் n கழித்தல் 1 பெருக்கல் 7. 595-லிருந்து 301-ஐக் கழித்தால், 294 சமம் 7 பெருக்கல் n கழித்தல் 1. 294-ஐ 7-ஆல் வகுத்தால், 42 சமம் n கழித்தல் 1. எனவே n சமம் 43 உறுப்புகள்.",
                "audioScriptEn": "Step 2: Now let us find the number of terms n. We use the A.P. formula: l equals a plus n minus 1 into d. Substitute the values: 595 equals 301 plus n minus 1 times 7. Subtract 301 from both sides: 294 equals 7 into n minus 1. Divide 294 by 7: 42 equals n minus 1. Therefore, n equals 43 terms."
              },
              {
                "stepNum": 3,
                "badge": "③ கூடுதல் S₄₃ கணக்கிடுதல்",
                "badgeEn": "③ Compute Sum S₄₃",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">சூத்திரம்: <b>Sₙ = (n / 2)(a + l)</b></div>\n            <div class=\"bb-line\">S₄₃ = (43 / 2)(301 + 595) = (43 / 2) × 896</div>\n            <div class=\"bb-line\">S₄₃ = 43 × 448</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: S₄₃ = 19,264</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
      "id": "sec_tm_2_4",
      "title": "பயிற்சி 2.7 & 2.8: பெருக்குத்தொடர்வரிசை (Geometric Progression - GP)",
      "author": "அத்தியாயம் 2: எண்களும் தொடர்வரிசைகளும்",
      "questions": [
        {
          "id": "m_tm_2_9",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examTag": "அரசு மாதிரி",
          "q": "9, 3, 1, ... என்ற பெருக்குத்தொடர்வரிசையின் 8-வது உறுப்பைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            முதல் உறுப்பு a = 9<br>\n            பொது விகிதம் r = t₂ / t₁ = 3 / 9 = <b>1/3</b><br><br>\n            n-ஆம் உறுப்பு சூத்திரம்: <b>tₙ = a · rⁿ⁻¹</b><br>\n            8-வது உறுப்பு t₈ = 9 × (1/3)⁸⁻¹<br>\n            t₈ = 9 × (1/3)⁷<br>\n            t₈ = 3² × (1 / 3⁷) = 1 / 3⁵<br>\n            3⁵ = 243<br>\n            <b>t₈ = 1 / 243</b><br><br>\n            <b>விடை: 8-வது உறுப்பு 1/243 ஆகும்.</b>\n          </div>",
          "ansTamil": "பெருக்குத்தொடரின் பொது விகிதம் r = 1/3. சூத்திரம் t_n = a r^(n-1).",
          "blackboard": {
            "title": "பெருக்குத்தொடர்வரிசையின் 8-வது உறுப்பு காணுதல்",
            "engTitle": "Finding the 8th Term of a G.P.",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① முதல் உறுப்பு (a) & பொது விகிதம் (r)",
                "badgeEn": "① Identify a and r",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: கொடுக்கப்பட்ட பெருக்குத்தொடர்: 9, 3, 1, ...</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• முதல் உறுப்பு <b>a = 9</b></div>\n            <div class=\"bb-line\">• பொது விகிதம் <b>r = t₂ / t₁ = 3 / 9 = 1/3</b></div>\n            <div class=\"bb-line\">• n = 8</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Given G.P.: 9, 3, 1, ...</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = 9</b></div>\n            <div class=\"bb-line\">• Common ratio <b>r = t₂ / t₁ = 3 / 9 = 1/3</b></div>\n            <div class=\"bb-line\">• n = 8</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட பெருக்குத்தொடரில் முதல் உறுப்பு a சமம் 9. பொது விகிதம் r சமம் 3 வகுத்தல் 9, சுருக்கினால் 1 கீழ் 3. நாம் 8-வது உறுப்பைக் காண வேண்டும்.",
                "audioScriptEn": "Step 1: For the given G.P. 9, 3, 1, the first term a is 9. Common ratio r is 3 divided by 9, which is 1 by 3. Here n equals 8."
              },
              {
                "stepNum": 2,
                "badge": "② சூத்திரத்தில் பிரதியிடுதல் (tₙ = a · rⁿ⁻¹)",
                "badgeEn": "② Apply tₙ = a · rⁿ⁻¹",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">சூத்திரம்: <b>tₙ = a · rⁿ⁻¹</b></div>\n            <div class=\"bb-line\">t₈ = 9 × (1/3)⁸⁻¹ = 9 × (1/3)⁷</div>\n            <div class=\"bb-line\" style=\"color:#fde047;\">t₈ = 3² × (1 / 3⁷) = 1 / 3⁵</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a · rⁿ⁻¹</b></div>\n            <div class=\"bb-line\">t₈ = 9 × (1/3)⁸⁻¹ = 9 × (1/3)⁷</div>\n            <div class=\"bb-line\" style=\"color:#fde047;\">t₈ = 3² × (1 / 3⁷) = 1 / 3⁵</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: n-வது உறுப்பு சூத்திரம் a பெருக்கல் r இன் அடுக்கு n கழித்தல் 1. எனவே t8 சமம் 9 பெருக்கல் 1 கீழ் 3 இன் அடுக்கு 7. 9-ஐ 3 ஸ்கொயர் என எழுதினால் 1 கீழ் 3 இன் அடுக்கு 5 கிடைக்கும்.",
                "audioScriptEn": "Step 2: Using tn equals a into r to the power n minus 1, t8 equals 9 times 1 by 3 to the power 7. Writing 9 as 3 squared, we simplify to 1 by 3 to the power 5."
              },
              {
                "stepNum": 3,
                "badge": "③ 3⁵ = 243 பயன்படுத்தி விடை காணல்",
                "badgeEn": "③ Evaluate 3⁵ = 243",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">3⁵ = 3 × 3 × 3 × 3 × 3 = <b>243</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: 8-வது உறுப்பு (t₈) = 1 / 243</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">3⁵ = 3 × 3 × 3 × 3 × 3 = <b>243</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 8th term (t₈) = 1 / 243</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 3 இன் அடுக்கு 5 என்பது 243 ஆகும். ஆகவே 8-வது உறுப்பு 1 கீழ் 243 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Since 3 to the power 5 equals 243, the 8th term is 1 by 243. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_2_10",
          "detailedSolution": {
            "title": "விரிவான படிநிலைத் தீர்வு (Step-by-Step Derivation):",
            "sections": [
              {
                "stepNum": 1,
                "title": "5-ஐப் பொதுவெளியாக எடுத்து 9-ஆல் பெருக்குதல்",
                "badge": "படி 1",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    கொடுக்கப்பட்ட தொடர்: Sₙ = 5 + 55 + 555 + ... n உறுப்புகள் வரை<br>\n                    <b>5-ஐப் பொது காரணியாக எடுக்க:</b><br>\n                    Sₙ = 5 [1 + 11 + 111 + ... n உறுப்புகள்]<br>\n                    <b>பெருக்குத்தொடர் (GP) வடிவில் மாற்ற 9-ஆல் பெருக்கி வகுக்க:</b><br>\n                    <b style=\"color:#2563eb;\">Sₙ = (5/9) [9 + 99 + 999 + ... n உறுப்புகள்]</b>\n                  </div>\n                "
              },
              {
                "stepNum": 2,
                "title": "10-ன் அடுக்குகளாகப் பிரித்து இரு தொடர்களாக்குதல்",
                "badge": "படி 2",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    9 = (10 - 1), 99 = (10² - 1), 999 = (10³ - 1) என எழுத:<br>\n                    Sₙ = (5/9) [ (10 - 1) + (10² - 1) + (10³ - 1) + ... n உறுப்புகள் ]<br>\n                    10-ன் அடுக்குகளை ஒரு தொடராகவும், 1-களை மற்றொரு தொடராகவும் பிரிக்க:<br>\n                    <b style=\"color:#15803d;\">Sₙ = (5/9) [ (10 + 10² + 10³ + ... n உறுப்புகள்) - (1 + 1 + 1 + ... n முறை) ]</b>\n                  </div>\n                "
              },
              {
                "stepNum": 3,
                "title": "GP கூடுதல் சூத்திரம் பொருத்தி இறுதி விடை காணுதல்",
                "badge": "படி 3",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    (10 + 10² + 10³ + ... n உறுப்புகள்) என்பது முதல் உறுப்பு a = 10 மற்றும் பொது விகிதம் r = 10 கொண்ட GP ஆகும்.<br>\n                    GP கூடுதல் சூத்திரம்: <b>Sₙ = a(rⁿ - 1) / (r - 1)</b><br>\n                    = 10(10ⁿ - 1) / (10 - 1) = <b>10(10ⁿ - 1) / 9</b><br>\n                    மற்றும் 1 + 1 + ... n முறை = <b>n</b>.<br><br>\n                    பிரதியிட:<br>\n                    <b>Sₙ = (5/9) [ {10(10ⁿ - 1) / 9} - n ]</b><br><br>\n                    உள்ளே பெருக்கினால்:<br>\n                    <div style=\"font-size:16px; font-weight:800; color:#15803d; background:#dcfce7; padding:8px 14px; border-radius:8px; display:inline-block; border:1px solid #86efac;\">\n                      Sₙ = [ 50(10ⁿ - 1) / 81 ] - (5n / 9)\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 4,
                "title": "பொதுத்தேர்வு மதிப்பெண் பங்கீடு (Mark Allocation Guide)",
                "badge": "தேர்வு வழிகாட்டி",
                "html": "\n                  <ul style=\"margin:4px 0 4px 18px; line-height:1.7; font-size:13px; color:#475569;\">\n                    <li>5-ஐ வெளியே எடுத்து (5/9)[9+99+999+...] என மாற்றுதல்: <b>1 மதிப்பெண்</b></li>\n                    <li>(10-1) + (10²-1) என மாற்றி இரு தொடர்களாகப் பிரித்தல்: <b>1 மதிப்பெண்</b></li>\n                    <li>GP சூத்திரம் எழுதி 10(10ⁿ-1)/9 மற்றும் n எனத் தீர்த்தல்: <b>1.5 மதிப்பெண்</b></li>\n                    <li>சரியான இறுதி வடிவம் Sₙ = 50(10ⁿ-1)/81 - 5n/9 தருவித்தல்: <b>1.5 மதிப்பெண்</b></li>\n                  </ul>\n                "
              }
            ]
          },
          "type": "5m",
          "mark": "5 மதிப்பெண்",
          "examYear": "2024",
          "examTag": "2024*",
          "isImportant": true,
          "q": "5 + 55 + 555 + ... என்ற தொடரின் முதல் n உறுப்புகளின் கூடுதல் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            Sₙ = 5 + 55 + 555 + ... n உறுப்புகள் வரை<br><br>\n            <b>படி 1:</b> 5-ஐப் பொதுவெளியாக எடுக்க:<br>\n            Sₙ = 5 [1 + 11 + 111 + ... n உறுப்புகள்]<br><br>\n            <b>படி 2:</b> 9-ஆல் பெருக்கி வகுக்க:<br>\n            Sₙ = (5/9) [9 + 99 + 999 + ... n உறுப்புகள்]<br><br>\n            <b>படி 3:</b> 9 = (10 - 1), 99 = (10² - 1) என எழுத:<br>\n            Sₙ = (5/9) [(10 - 1) + (10² - 1) + (10³ - 1) + ... n உறுப்புகள்]<br>\n            Sₙ = (5/9) [(10 + 10² + 10³ + ... n உறுப்புகள்) - (1 + 1 + 1 + ... n உறுப்புகள்)]<br><br>\n            <b>படி 4:</b> (10 + 10² + ... n உறுப்புகள்) என்பது a = 10, r = 10 கொண்ட GP ஆகும்.<br>\n            இதன் கூடுதல் = 10(10ⁿ - 1) / (10 - 1) = 10(10ⁿ - 1) / 9<br>\n            மற்றும் 1 + 1 + ... n முறை = n.<br><br>\n            <b>படி 5:</b> பிரதியிட:<br>\n            <b>Sₙ = (5/9) [ {10(10ⁿ - 1) / 9} - n ]</b> அல்லது<br>\n            <b>Sₙ = 50(10ⁿ - 1) / 81 - 5n / 9</b>\n          </div>",
          "ansTamil": "இது மிக முக்கியமான பொதுத்தேர்வு 5 மதிப்பெண் வினா. 5-ஐ வெளியே எடுத்து, 9-ஆல் பெருக்கி வகுத்து, (10-1), (100-1) என மாற்றித் தீர்க்க வேண்டும்.",
          "blackboard": {
            "title": "5 + 55 + 555 + ... தொடரின் n உறுப்புகள் கூடுதல்",
            "engTitle": "Sum to n Terms of 5 + 55 + 555 + ...",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① 5-ஐ பொதுவாக எடுத்து 9-ஆல் மாற்றுதல்",
                "badgeEn": "① Factor 5 & Multiply/Divide by 9",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: தொடரை 5-ஆல் பிரித்து (5/9) வடிவமாக்குதல்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Sₙ = 5 + 55 + 555 + ... &nbsp;(இது A.P. அல்ல; 5 என்ற இலக்கம் கூடுகிறது)</div>\n            <div class=\"bb-line\">5-ஐ பொதுவாக எடுத்தால்: <b>Sₙ = 5 [1 + 11 + 111 + ... ]</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">9-ஆல் பெருக்கி வகுக்க: Sₙ = (5 / 9) [9 + 99 + 999 + ... (n உறுப்புகள்)]</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Spot Pattern & Convert Using 5 and 9</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Sₙ = 5 + 55 + 555 + ... &nbsp;(Not an A.P.; digits of 5 increase)</div>\n            <div class=\"bb-line\">Take 5 common: <b>Sₙ = 5 [1 + 11 + 111 + ... ]</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">Multiply & divide by 9: Sₙ = (5 / 9) [9 + 99 + 999 + ... (n terms)]</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 5, 55, 555 என்ற தொடரைக் கவனமாகப் பாருங்கள். ஒவ்வொரு உறுப்பிலும் 5 என்ற இலக்கம் ஒன்று அதிகரிக்கிறது; எனவே இது கூட்டுத்தொடர் அல்ல. இதை எளிதாக்க, முதலில் 5-ஐப் பொதுவாக எடுப்போம்: 5 பெருக்கல் 1 கூட்டல் 11 கூட்டல் 111. அடுத்து 9-ஆல் பெருக்கி வகுப்போம். எனவே S n சமம் 5 கீழ் 9 பெருக்கல் 9 கூட்டல் 99 கூட்டல் 999 என n உறுப்புகள் வரை மாறும்.",
                "audioScriptEn": "Step 1: Look carefully at this series: 5, 55, 555, and so on. Every term adds one more digit 5, so this is not an Arithmetic Progression. First, take 5 as a common factor: 5 into 1 plus 11 plus 111. Next, multiply and divide by 9. This gives 5 by 9 into 9 plus 99 plus 999 up to n terms."
              },
              {
                "stepNum": 2,
                "badge": "② 10-ன் அடுக்குகளாகப் பிரித்தல்",
                "badgeEn": "② Powers of 10 Minus 1 & Separate",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">9 = (10 - 1), &nbsp; 99 = (10² - 1), &nbsp; 999 = (10³ - 1)</div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">Sₙ = (5 / 9) [(10 - 1) + (10² - 1) + (10³ - 1) + ... ]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">= (5 / 9) [(10 + 10² + 10³ + ... n உறுப்புகள்) - (1 + 1 + ... n முறை)]</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">9 = (10 - 1), &nbsp; 99 = (10² - 1), &nbsp; 999 = (10³ - 1)</div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">Sₙ = (5 / 9) [(10 - 1) + (10² - 1) + (10³ - 1) + ... ]</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">= (5 / 9) [(10 + 10² + 10³ + ... n terms) - (1 + 1 + ... n times)]</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இப்போது 9-ஐ 10 கழித்தல் 1 என்றும், 99-ஐ 10 ஸ்கொயர் கழித்தல் 1 என்றும், 999-ஐ 10 கியூப் கழித்தல் 1 என்றும் எழுதுவோம். பின்னர் 10-ன் அடுக்குகளை ஒரு தொகுதியாகவும், n முறை வரும் 1-களை தனித் தொகுதியாகவும் பிரிப்போம்.",
                "audioScriptEn": "Step 2: Now rewrite 9 as 10 minus 1, 99 as 10 squared minus 1, and 999 as 10 cubed minus 1. Separate the two groups inside the bracket: 10 plus 10 squared plus 10 cubed up to n terms, minus 1 plus 1 plus 1 repeated n times."
              },
              {
                "stepNum": 3,
                "badge": "③ GP கூடுதல் சூத்திரம் பொருத்துதல்",
                "badgeEn": "③ Apply G.P. Sum Formula",
                "chalkHtml": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">10 + 10² + ... + 10ⁿ என்பது <b>a = 10, r = 10</b> கொண்ட பெருக்குத்தொடர் (G.P.)</div>\n            <div class=\"bb-line\">G.P. கூடுதல் = a(rⁿ - 1) / (r - 1) = <b>10(10ⁿ - 1) / 9</b></div>\n            <div class=\"bb-line\">மற்றும் (1 + 1 + ... n முறை) = <b>n</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">10 + 10² + ... + 10ⁿ is a G.P. with <b>a = 10, r = 10</b></div>\n            <div class=\"bb-line\">G.P. Sum = a(rⁿ - 1) / (r - 1) = <b>10(10ⁿ - 1) / 9</b></div>\n            <div class=\"bb-line\">And (1 + 1 + ... n times) = <b>n</b></div>\n          </div>",
                "audioScriptTa": "படி மூன்று: 10 கூட்டல் 10 ஸ்கொயர் என்பது முதல் உறுப்பு a சமம் 10 மற்றும் பொது விகிதம் r சமம் 10 கொண்ட பெருக்குத்தொடர் ஆகும். G.P. கூடுதல் சூத்திரத்தின்படி, இதன் கூடுதல் 10 பெருக்கல் 10-ன் அடுக்கு n கழித்தல் 1, கீழ் 9 ஆகும். மேலும் 1-ஐ n முறை கூட்டினால் n கிடைக்கும்.",
                "audioScriptEn": "Step 3: Notice that 10, 100, 1000 forms a Geometric Progression with a equals 10 and r equals 10. Using the G.P. sum formula, a into r to the power n minus 1 divided by r minus 1, we get 10 into 10 to the power n minus 1, all divided by 9. And the sum of n ones is simply n."
              },
              {
                "stepNum": 4,
                "badge": "④ இறுதி விடை சுருக்குதல்",
                "badgeEn": "④ Final Simplified Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Sₙ = (5 / 9) [ {10(10ⁿ - 1) / 9} - n ]</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:16.5px; margin-top:8px;\">விடை: Sₙ = 50(10ⁿ - 1) / 81 - 5n / 9 &nbsp;=&nbsp; (5 / 81)[10(10ⁿ - 1) - 9n]</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
      "id": "sec_tm_2_5",
      "title": "பயிற்சி 2.9: சிறப்புத் தொடர்கள் (Special Series)",
      "author": "அத்தியாயம் 2: எண்களும் தொடர்வரிசைகளும்",
      "questions": [
        {
          "id": "m_tm_2_11",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examYear": "2023",
          "examTag": "2023*",
          "isImportant": true,
          "q": "1 + 2 + 3 + ... + k = 325 எனில், 1³ + 2³ + 3³ + ... + k³-ன் மதிப்பு காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கொடுக்கப்பட்டது:<br>\n            1 + 2 + 3 + ... + k = 325<br>\n            அதாவது, Σk = 325.<br><br>\n            சிறப்புத் தொடர்களின் சூத்திரம்:<br>\n            <b>1³ + 2³ + 3³ + ... + k³ = [k(k + 1) / 2]² = (Σk)²</b><br><br>\n            மதிப்பைப் பிரதியிட:<br>\n            1³ + 2³ + ... + k³ = (325)²<br>\n            325 × 325 = 1,05,625<br><br>\n            <b>விடை: 1³ + 2³ + ... + k³ = 1,05,625 ஆகும்.</b>\n          </div>",
          "ansTamil": "கனங்களின் கூடுதல் என்பது இயல் எண்களின் கூடுதலின் வர்க்கத்திற்குச் சமம்: Σk³ = (Σk)².",
          "blackboard": {
            "title": "சிறப்புத் தொடர்கள்: கனங்களின் கூடுதல் காணுதல்",
            "engTitle": "Special Series: Finding Sum of Cubes from Σk",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① கொடுக்கப்பட்டது & சூத்திரத் தொடர்பு",
                "badgeEn": "① Given Data & Identity",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: சிறப்புத் தொடர்கள் சூத்திரம்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">கொடுக்கப்பட்டது: 1 + 2 + 3 + ... + k = <b>325</b> (அதாவது Σk = 325)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">சூத்திரம்: 1³ + 2³ + 3³ + ... + k³ = [k(k + 1) / 2]² = (Σk)²</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Recall the Special Series Identity</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Given: 1 + 2 + 3 + ... + k = <b>325</b> (i.e., Σk = 325)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Identity: 1³ + 2³ + 3³ + ... + k³ = [k(k + 1) / 2]² = (Σk)²</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 1 முதல் k வரை உள்ள எண்களின் கூடுதல் 325 எனக் கொடுக்கப்பட்டுள்ளது. முதல் k இயல் எண்களின் கனங்களின் கூடுதல் என்பது, அவற்றின் கூடுதலின் வர்க்கத்திற்குச் சமம்.",
                "audioScriptEn": "Step 1: We are given that the sum of first k natural numbers is 325. The key identity is that the sum of cubes equals the square of the sum of natural numbers."
              },
              {
                "stepNum": 2,
                "badge": "② 325-ன் வர்க்கம் கணக்கிடுதல்",
                "badgeEn": "② Substitute & Compute (325)²",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">1³ + 2³ + 3³ + ... + k³ = (325)²</div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">= 325 × 325</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">1³ + 2³ + 3³ + ... + k³ = (325)²</div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">= 325 × 325</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: 325-ஐ வர்க்கப்படுத்த வேண்டும். அதாவது 325 பெருக்கல் 325.",
                "audioScriptEn": "Step 2: Substituting 325 gives 325 squared, which is 325 multiplied by 325."
              },
              {
                "stepNum": 3,
                "badge": "③ இறுதி விடை",
                "badgeEn": "③ Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">325 × 325 = <b>1,05,625</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: 1³ + 2³ + ... + k³ = 1,05,625</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">325 × 325 = <b>1,05,625</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 1³ + 2³ + ... + k³ = 1,05,625</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 325 பெருக்கல் 325 சமம் 1 லட்சத்து ஐயாயிரத்து அறுநூற்று இருபத்தைந்து. இதுவே சரியான விடை. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: 325 multiplied by 325 equals 105,625. That gives our exact answer. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_2_12",
          "type": "2m",
          "mark": "2 மதிப்பெண்",
          "examTag": "அரசு மாதிரி",
          "q": "1³ + 2³ + 3³ + ... + k³ = 44100 எனில், 1 + 2 + 3 + ... + k-ன் மதிப்பைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            கொடுக்கப்பட்டது:<br>\n            1³ + 2³ + 3³ + ... + k³ = 44100<br>\n            சூத்திரம்: <b>(Σk)² = 44100</b><br><br>\n            இருபுறமும் வர்க்கமூலம் காண:<br>\n            Σk = √44100<br>\n            √441 = 21 என்பதால், √44100 = 210.<br><br>\n            <b>விடை: 1 + 2 + 3 + ... + k = 210 ஆகும்.</b>\n          </div>",
          "ansTamil": "கனங்களின் கூடுதல் 44,100 எனில், அதன் வர்க்கமூலம் கண்டால் இயல் எண்களின் கூடுதல் 210 கிடைக்கும்.",
          "blackboard": {
            "title": "சிறப்புத் தொடர்கள்: கனக் கூடுதலிலிருந்து Σk காணல்",
            "engTitle": "Special Series: Finding Σk from Sum of Cubes",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① கொடுக்கப்பட்டது & சூத்திரம்",
                "badgeEn": "① Given Data & Identity",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: கனங்களின் கூடுதல் சூத்திரம்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">கொடுக்கப்பட்டது: 1³ + 2³ + 3³ + ... + k³ = <b>44100</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">சூத்திரம்: (Σk)² = 44100</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Use the Special Series Identity</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Given: 1³ + 2³ + 3³ + ... + k³ = <b>44100</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">Identity: (Σk)² = 44100</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: 1 கியூப் முதல் k கியூப் வரையிலான கூடுதல் 44100 எனக் கொடுக்கப்பட்டுள்ளது. சூத்திரப்படி (Σk) ஸ்கொயர் சமம் 44100 ஆகும்.",
                "audioScriptEn": "Step 1: We are given that the sum of cubes 1 cubed plus 2 cubed up to k cubed equals 44100. Using our identity, the square of sigma k equals 44100."
              },
              {
                "stepNum": 2,
                "badge": "② இருபுறமும் வர்க்கமூலம் எடுத்தல்",
                "badgeEn": "② Take Square Root on Both Sides",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Σk = √44100 = √(441 × 100)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\">√441 = 21 மற்றும் √100 = 10</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Σk = √44100 = √(441 × 100)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\">Since √441 = 21 and √100 = 10</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இருபுறமும் வர்க்கமூலம் காண்போம். 441-ன் வர்க்கமூலம் 21 மற்றும் 100-ன் வர்க்கமூலம் 10 ஆகும்.",
                "audioScriptEn": "Step 2: Taking the square root on both sides, we split 44100 into 441 times 100. Square root of 441 is 21 and square root of 100 is 10."
              },
              {
                "stepNum": 3,
                "badge": "③ இறுதி விடை",
                "badgeEn": "③ Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Σk = 21 × 10 = <b>210</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: 1 + 2 + 3 + ... + k = 210</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Σk = 21 × 10 = <b>210</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 1 + 2 + 3 + ... + k = 210</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 21 பெருக்கல் 10 சமம் 210. எனவே 1 முதல் k வரை உள்ள இயல் எண்களின் கூடுதல் 210 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Multiplying 21 by 10 gives 210. Therefore, 1 plus 2 plus 3 up to k equals 210. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_2_13",
          "videoUrl": "https://youtu.be/c5omulb9dfQ",
          "detailedSolution": {
            "title": "விரிவான படிநிலைத் தீர்வு (Step-by-Step Derivation):",
            "sections": [
              {
                "stepNum": 1,
                "title": "கொடுக்கப்பட்ட தொடரை இரு இயல் எண்களின் வர்க்கத் தொடர்களாகப் பிரித்தல்",
                "badge": "படி 1",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    வினா: 16² + 17² + 18² + ... + 30²<br>\n                    இது 1-லிருந்து தொடங்கவில்லை என்பதால், 1 முதல் 30 வரையிலான வர்க்கங்களிலிருந்து 1 முதல் 15 வரையிலான வர்க்கங்களைக் கழிக்க வேண்டும்:<br>\n                    <b style=\"color:#2563eb; font-size:14.5px;\">16² + 17² + ... + 30² = (1² + 2² + ... + 30²) - (1² + 2² + ... + 15²)</b>\n                  </div>\n                "
              },
              {
                "stepNum": 2,
                "title": "சூத்திரம் & இரு பகுதிகளின் தனித்தனி மதிப்புகள் காணுதல்",
                "badge": "படி 2",
                "html": "\n                  <div style=\"background:#fefce8; padding:8px 12px; border-radius:8px; border:1px solid #facc15; margin-bottom:8px; color:#854d0e;\">\n                    <b>சூத்திரம்:</b> முதல் n இயல் எண்களின் வர்க்கங்களின் கூடுதல்: Σn² = n(n + 1)(2n + 1) / 6\n                  </div>\n                  <div style=\"margin-bottom:10px;\">\n                    <b>பகுதி 1: n = 30 ஆக உள்ள போது:</b><br>\n                    = [30 × (30 + 1) × (2(30) + 1)] / 6<br>\n                    = [30 × 31 × 61] / 6<br>\n                    = 5 × 31 × 61<br>\n                    = 155 × 61 = <b>9,455</b>\n                  </div>\n                  <div>\n                    <b>பகுதி 2: n = 15 ஆக உள்ள போது:</b><br>\n                    = [15 × (15 + 1) × (2(15) + 1)] / 6<br>\n                    = [15 × 16 × 31] / 6<br>\n                    = 5 × 8 × 31<br>\n                    = 40 × 31 = <b>1,240</b>\n                  </div>\n                "
              },
              {
                "stepNum": 3,
                "title": "கழித்து இறுதி விடை பெறுதல்",
                "badge": "படி 3",
                "html": "\n                  <div style=\"line-height:1.8;\">\n                    கூடுதல் = 9,455 - 1,240<br>\n                    <div style=\"font-size:16px; font-weight:800; color:#15803d; background:#dcfce7; padding:8px 14px; border-radius:8px; display:inline-block; border:1px solid #86efac; margin-top:6px;\">\n                      விடை: கூடுதல் = 8,215\n                    </div>\n                  </div>\n                "
              },
              {
                "stepNum": 4,
                "title": "பொதுத்தேர்வு மதிப்பெண் பங்கீடு (Mark Allocation Guide)",
                "badge": "தேர்வு வழிகாட்டி",
                "html": "\n                  <ul style=\"margin:4px 0 4px 18px; line-height:1.7; font-size:13px; color:#475569;\">\n                    <li>தொடரை (1²+...+30²) - (1²+...+15²) எனப் பிரித்து எழுதுதல்: <b>1 மதிப்பெண்</b></li>\n                    <li>சூத்திரம் Σn² = n(n+1)(2n+1)/6 எழுதுதல்: <b>1 மதிப்பெண்</b></li>\n                    <li>முதல் பகுதி = 9455 கணக்கிடுதல்: <b>1.5 மதிப்பெண்</b></li>\n                    <li>இரண்டாம் பகுதி = 1240 கணக்கிட்டு கழித்து 8215 பெறுதல்: <b>1.5 மதிப்பெண்</b></li>\n                  </ul>\n                "
              }
            ]
          },
          "blackboard": {
            "title": "16² + 17² + ... + 30² வர்க்கங்களின் கூடுதல்",
            "engTitle": "Sum of Squares: 16² + 17² + ... + 30²",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① தொடரைப் பிரித்தல் & சூத்திரம்",
                "badgeEn": "① Why Split & Squares Formula",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: 1-லிருந்து தொடங்கும் வர்க்கங்களாகப் பிரித்தல்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">சூத்திரம் (1² முதல் தொடங்க): <b>1² + 2² + ... + n² = n(n + 1)(2n + 1) / 6</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">16² + 17² + ... + 30² = (1² + 2² + ... + 30²) - (1² + 2² + ... + 15²)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Formula & Splitting from 1²</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Formula (starts from 1²): <b>1² + 2² + ... + n² = n(n + 1)(2n + 1) / 6</b></div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">16² + 17² + ... + 30² = (1² + 2² + ... + 30²) - (1² + 2² + ... + 15²)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: இங்கு 16 ஸ்கொயர் முதல் 30 ஸ்கொயர் வரை கூட்ட வேண்டும். முதல் n எண்களின் வர்க்கக் கூடுதல் சூத்திரம் n பெருக்கல் n கூட்டல் 1 பெருக்கல் 2n கூட்டல் 1, கீழ் 6 ஆகும். இச்சூத்திரம் 1-லிருந்து தொடங்கினால் மட்டுமே பயன்படும். எனவே 1 முதல் 30 வரையிலான வர்க்கக் கூடுதலிலிருந்து 1 முதல் 15 வரையிலான வர்க்கக் கூடுதலைக் கழிக்க வேண்டும்.",
                "audioScriptEn": "Step 1: In this question, we need to add squares from 16 squared to 30 squared. The sum of squares formula, n into n plus 1 into 2n plus 1 divided by 6, works only starting from 1 squared. So we calculate the sum of squares from 1 to 30, and subtract the sum of squares from 1 to 15."
              },
              {
                "stepNum": 2,
                "badge": "② 1² முதல் 30² கூடுதல் (n = 30)",
                "badgeEn": "② Sum from 1² to 30² (n = 30)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">n = 30 எனில்: &nbsp; [30 × (30 + 1) × (2(30) + 1)] / 6</div>\n            <div class=\"bb-line\">= (30 × 31 × 61) / 6 &nbsp;(30 ÷ 6 = 5 எனச் சுருக்க)</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">= 5 × 31 × 61 = 155 × 61 = <b>9,455</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">For n = 30: &nbsp; [30 × (30 + 1) × (2(30) + 1)] / 6</div>\n            <div class=\"bb-line\">= (30 × 31 × 61) / 6 &nbsp;(Cancel 30 ÷ 6 = 5)</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">= 5 × 31 × 61 = 155 × 61 = <b>9,455</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: முதலில் n சமம் 30 வரை காண்போம். 30 பெருக்கல் 31 பெருக்கல் 61, கீழ் 6. 30-ஐ 6-ஆல் வகுத்தால் 5. எனவே 5 பெருக்கல் 31 சமம் 155, மற்றும் 155 பெருக்கல் 61 சமம் 9,455 கிடைக்கிறது.",
                "audioScriptEn": "Step 2: First find the sum up to 30. Substitute n equals 30: 30 times 31 times 61 divided by 6. Cancel 30 divided by 6 equals 5. Multiplying 5 times 31 gives 155, and 155 times 61 equals 9,455."
              },
              {
                "stepNum": 3,
                "badge": "③ 1² முதல் 15² கூடுதல் (n = 15)",
                "badgeEn": "③ Sum from 1² to 15² (n = 15)",
                "chalkHtml": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">n = 15 எனில்: &nbsp; [15 × (15 + 1) × (2(15) + 1)] / 6</div>\n            <div class=\"bb-line\">= (15 × 16 × 31) / 6 &nbsp;(15 ÷ 3 = 5, 16 ÷ 2 = 8 எனச் சுருக்க)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">= 5 × 8 × 31 = 40 × 31 = <b>1,240</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-yellow\">\n            <div class=\"bb-line\">For n = 15: &nbsp; [15 × (15 + 1) × (2(15) + 1)] / 6</div>\n            <div class=\"bb-line\">= (15 × 16 × 31) / 6 &nbsp;(Cancel 15 ÷ 3 = 5, 16 ÷ 2 = 8)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">= 5 × 8 × 31 = 40 × 31 = <b>1,240</b></div>\n          </div>",
                "audioScriptTa": "படி மூன்று: அடுத்து n சமம் 15 வரை காண்போம். 15 பெருக்கல் 16 பெருக்கல் 31, கீழ் 6. 15-ஐ 3-ஆல் வகுத்தால் 5, 16-ஐ 2-ஆல் வகுத்தால் 8. எனவே 5 பெருக்கல் 8 சமம் 40, மற்றும் 40 பெருக்கல் 31 சமம் 1,240 கிடைக்கிறது.",
                "audioScriptEn": "Step 3: Next find the sum up to 15. Substitute n equals 15: 15 times 16 times 31 divided by 6. Cancelling 15 by 3 gives 5, and 16 by 2 gives 8. Multiplying 5 times 8 equals 40, and 40 times 31 equals 1,240."
              },
              {
                "stepNum": 4,
                "badge": "④ கழித்து இறுதி விடை காணல்",
                "badgeEn": "④ Subtract & Final Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">16² + 17² + ... + 30² = 9,455 - 1,240</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: 8,215</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">16² + 17² + ... + 30² = 9,455 - 1,240</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Final Answer: 8,215</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி நான்கு: இப்போது 9,455-லிருந்து 1,240-ஐக் கழித்தால், இறுதி விடை 8,215 கிடைக்கிறது. மிக நன்று! ஒவ்வொரு வர்க்கமாகக் கூட்டாமல் இம்முறையில் எளிதாக விடை காணலாம். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 4: Subtract the two answers: 9,455 minus 1,240 gives the final answer 8,215. Very good! Subtracting the squares up to 15 from the squares up to 30 saves us from adding all the squares one by one. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          },
          "type": "5m",
          "mark": "5 மதிப்பெண்",
          "examYear": "2024",
          "examTag": "2024*",
          "isImportant": true,
          "q": "கூடுதல் காண்க: 16² + 17² + 18² + ... + 30²",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>தீர்வு:</b><br>\n            16² + 17² + 18² + ... + 30² = (1² + 2² + ... + 30²) - (1² + 2² + ... + 15²)<br><br>\n            முதல் n இயல் எண்களின் வர்க்கங்களின் கூடுதல் சூத்திரம்:<br>\n            <b>Σn² = n(n + 1)(2n + 1) / 6</b><br><br>\n            <b>1. முதல் 30 எண்களின் வர்க்கங்களின் கூடுதல் (n = 30):</b><br>\n            = 30 × (30 + 1) × (2(30) + 1) / 6<br>\n            = 30 × 31 × 61 / 6<br>\n            = 5 × 31 × 61<br>\n            = 155 × 61 = <b>9455</b><br><br>\n            <b>2. முதல் 15 எண்களின் வர்க்கங்களின் கூடுதல் (n = 15):</b><br>\n            = 15 × (15 + 1) × (2(15) + 1) / 6<br>\n            = 15 × 16 × 31 / 6<br>\n            = 5 × 8 × 31<br>\n            = 40 × 31 = <b>1240</b><br><br>\n            <b>3. கழித்துப் பெறப்படும் கூடுதல்:</b><br>\n            16² + 17² + ... + 30² = 9455 - 1240 = <b>8215</b><br><br>\n            <b>விடை: கூடுதல் = 8215 ஆகும்.</b>\n          </div>",
          "ansTamil": "இடைப்பட்ட தொடர் என்பதால், 1 முதல் 30 வரையிலான வர்க்கங்களின் கூடுதலிலிருந்து, விடுபட்ட 1 முதல் 15 வரையிலான வர்க்கங்களின் கூடுதலைக் கழிக்க வேண்டும்."
        }
      ]
    },
    {
      "id": "sec_math_tm_u2_add_practice",
      "title": "கூடுதல் பயிற்சி வினாக்கள் (பாடப்பகுதி உள்வினாக்கள்)",
      "author": "அலகு 2: எண்களும் தொடர்வரிசைகளும் - கூடுதல் தேர்வுப் பயிற்சி",
      "questions": [
        {
          "id": "m_tm_u2_add_q1",
          "type": "2m",
          "mark": "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u2_add_practice",
          "q": "யூக்ளிடின் வகுத்தல் வழிமுறையைப் பயன்படுத்தி 96 மற்றும் 144 ஆகிய எண்களின் மீப்பெரு பொது வகுத்தி (மீ.பொ.வ / HCF) காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>யூக்ளிடின் வகுத்தல் துணைத் தேற்றம்:</b> a = bq + r, இங்கு 0 ≤ r &lt; b.<br><br>\n            <b>படி 1:</b> பெரிய எண் 144-ஐ 96-ஆல் வகுக்க:<br>\n            144 = 96 × 1 + 48 &nbsp;(மீதி r = 48 ≠ 0)<br><br>\n            <b>படி 2:</b> வகுக்கும் எண் 96 மற்றும் மீதி 48-க்கு விதியைப் பயன்படுத்த:<br>\n            96 = 48 × 2 + 0 &nbsp;(மீதி r = 0)<br><br>\n            மீதி பூஜ்ஜியமாக இருப்பதால், இந்த நிலையில் உள்ள வகுக்கும் எண்ணே மீ.பொ.வ ஆகும்.<br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              மீ.பொ.வ(96, 144) = 48\n            </div>\n          </div>",
          "audioScript": "யூக்ளிடின் வகுத்தல் வழிமுறை: a சமம் bq plus r. படி 1: 144 சமம் 96 பெருக்கல் 1 கூட்டல் 48. படி 2: 96 சமம் 48 பெருக்கல் 2 கூட்டல் பூஜ்ஜியம். மீதி பூஜ்ஜியமாக இருப்பதால் 96 மற்றும் 144-ன் மீப்பெரு பொது வகுத்தி 48 ஆகும்.",
          "blackboard": {
            "title": "யூக்ளிடின் வழிமுறை: 96 & 144 மீ.பொ.வ (HCF)",
            "engTitle": "Euclid's Algorithm: HCF of 96 and 144",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① யூக்ளிடின் விதி & முதல் வகுத்தல்",
                "badgeEn": "① Apply Lemma to 144 and 96",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: a = bq + r (0 ≤ r &lt; b)</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">144 &gt; 96 என்பதால் 144-ஐ 96-ஆல் வகுக்க:</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">144 = 96 × 1 + 48 &nbsp;(மீதி r = 48 ≠ 0)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Formula a = bq + r (0 ≤ r &lt; b)</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Since 144 &gt; 96, divide 144 by 96:</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:4px;\">144 = 96 × 1 + 48 &nbsp;(Remainder r = 48 ≠ 0)</div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: யூக்ளிடின் வகுத்தல் துணைத் தேற்றம் a சமம் bq கூட்டல் r. பெரிய எண் 144-ஐ 96-ஆல் வகுக்க, 96 பெருக்கல் 1 கூட்டல் 48 கிடைக்கும். இங்கு மீதி 48 பூஜ்ஜியம் அல்ல.",
                "audioScriptEn": "Step 1: Using Euclid division lemma a equals bq plus r, divide 144 by 96. We get 144 equals 96 times 1 plus 48. Remainder is 48, not zero."
              },
              {
                "stepNum": 2,
                "badge": "② அடுத்த வகுத்தல் (மீதி = 0)",
                "badgeEn": "② Divide 96 by 48 (Remainder = 0)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">வகுக்கும் எண் 96 மற்றும் மீதி 48-க்கு விதியைப் பயன்படுத்த:</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">96 = 48 × 2 + 0 &nbsp;(மீதி r = 0)</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Apply the lemma to divisor 96 and remainder 48:</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">96 = 48 × 2 + 0 &nbsp;(Remainder r = 0)</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: இப்போது 96-ஐ மீதி 48-ஆல் வகுத்தால் 48 பெருக்கல் 2 கூட்டல் 0 கிடைக்கிறது. மீதி பூஜ்ஜியம் ஆகிவிட்டது!",
                "audioScriptEn": "Step 2: Now divide 96 by remainder 48. We get 96 equals 48 times 2 plus 0. The remainder is now zero!"
              },
              {
                "stepNum": 3,
                "badge": "③ இறுதி விடை: மீ.பொ.வ (HCF)",
                "badgeEn": "③ Final HCF Answer",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">மீதி 0 தரும் கடைசி வகுக்கும் எண் = <b>48</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: மீ.பொ.வ(96, 144) = 48</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">Last non-zero divisor giving remainder 0 = <b>48</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: HCF(96, 144) = 48</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: மீதி பூஜ்ஜியம் தரும் வகுக்கும் எண் 48 என்பதால், 96 மற்றும் 144-ன் மீப்பெரு பொது வகுத்தி 48 ஆகும். நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: Since the last divisor giving zero remainder is 48, the HCF of 96 and 144 is 48. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_u2_add_q2",
          "type": "2m",
          "mark": "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u2_add_practice",
          "q": "7, 11, 15, 19, ... என்ற கூட்டுத் தொடர்வரிசையின் 15-வது உறுப்பைக் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>கொடுக்கப்பட்ட கூட்டுத் தொடர்வரிசை:</b> 7, 11, 15, 19, ...<br><br>\n            <b>படி 1: மதிப்புகளைக் கண்டறிதல்:</b><br>\n            • முதல் உறுப்பு a = 7<br>\n            • பொது வித்தியாசம் d = 11 - 7 = 4<br>\n            • உறுப்புகளின் எண்ணிக்கை n = 15<br><br>\n            <b>படி 2: n-வது உறுப்பிற்கான சூத்திரம்:</b><br>\n            t<sub>n</sub> = a + (n - 1)d<br><br>\n            <b>படி 3: பிரதியிட:</b><br>\n            t<sub>15</sub> = 7 + (15 - 1) × 4<br>\n            t<sub>15</sub> = 7 + 14 × 4<br>\n            t<sub>15</sub> = 7 + 56 = <b>63</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              15-வது உறுப்பு (t₁₅) = 63\n            </div>\n          </div>",
          "audioScript": "கூட்டுத் தொடர்வரிசை 7, 11, 15, 19. முதல் உறுப்பு a சமம் 7, பொது வித்தியாசம் d சமம் 4. சூத்திரம் t sub n சமம் a கூட்டல் n minus 1 பெருக்கல் d. t sub 15 சமம் 7 கூட்டல் 14 பெருக்கல் 4, அதாவது 7 கூட்டல் 56 சமம் 63.",
          "blackboard": {
            "title": "7, 11, 15, 19, ... கூட்டுத்தொடரின் 15-வது உறுப்பு",
            "engTitle": "15th Term of A.P.: 7, 11, 15, 19, ...",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① முதல் உறுப்பு (a) & பொது வித்தியாசம் (d)",
                "badgeEn": "① Identify a, d and n",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: மதிப்புகளைக் கண்டறிதல்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• முதல் உறுப்பு <b>a = 7</b></div>\n            <div class=\"bb-line\">• பொது வித்தியாசம் <b>d = 11 - 7 = 4</b></div>\n            <div class=\"bb-line\">• உறுப்பு எண் <b>n = 15</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Identify Given Values</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">• First term <b>a = 7</b></div>\n            <div class=\"bb-line\">• Common difference <b>d = 11 - 7 = 4</b></div>\n            <div class=\"bb-line\">• Term number <b>n = 15</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட கூட்டுத்தொடர்வரிசையில் முதல் உறுப்பு a சமம் 7. பொது வித்தியாசம் d சமம் 11 கழித்தல் 7 சமம் 4. நாம் 15-வது உறுப்பைக் காண வேண்டும்.",
                "audioScriptEn": "Step 1: In the given A.P. 7, 11, 15, 19, the first term a is 7, common difference d is 11 minus 7 equals 4, and n equals 15."
              },
              {
                "stepNum": 2,
                "badge": "② சூத்திரத்தில் பிரதியிடுதல்",
                "badgeEn": "② Substitute in tₙ = a + (n - 1)d",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">சூத்திரம்: <b>tₙ = a + (n - 1)d</b></div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">t₁₅ = 7 + (15 - 1) × 4 = 7 + 14 × 4</div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\">Formula: <b>tₙ = a + (n - 1)d</b></div>\n            <div class=\"bb-line\" style=\"margin-top:4px;\">t₁₅ = 7 + (15 - 1) × 4 = 7 + 14 × 4</div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: t n சமம் a கூட்டல் n கழித்தல் 1 பெருக்கல் d என்ற சூத்திரத்தில் பிரதியிட, 7 கூட்டல் 14 பெருக்கல் 4 கிடைக்கும்.",
                "audioScriptEn": "Step 2: Substituting into the formula tn equals a plus n minus 1 into d, we get t15 equals 7 plus 14 times 4."
              },
              {
                "stepNum": 3,
                "badge": "③ சுருக்கி 15-வது உறுப்பு காணல்",
                "badgeEn": "③ Calculate Final Value",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">t₁₅ = 7 + 56 = <b>63</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: 15-வது உறுப்பு (t₁₅) = 63</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
                "chalkHtmlEn": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">t₁₅ = 7 + 56 = <b>63</b></div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">Answer: 15th term (t₁₅) = 63</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:16px; font-weight:800; color:#86efac;\">★ \"You can do maths. Believe in yourself!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 Download 'Vunnal Mudiyum' App & Keep Practicing!</div>\n</div>",
                "audioScriptTa": "படி மூன்று: 14 பெருக்கல் 4 சமம் 56. 7 உடன் 56-ஐக் கூட்டினால் 63 கிடைக்கும். எனவே 15-வது உறுப்பு 63. நன்றாகச் செய்தீர்கள்! முதலில் வினாவைப் புரிந்து கொண்டு, படி படியாகத் தீர்வு காணுங்கள். உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்! 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!",
                "audioScriptEn": "Step 3: 14 times 4 equals 56. Adding 7 and 56 gives 63. Therefore, the 15th term is 63. Well done! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself! Download Vunnal Mudiyum app and keep practicing!"
              }
            ]
          }
        },
        {
          "id": "m_tm_u2_add_q3",
          "type": "5m",
          "mark": "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          "sectionTag": "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          "isAdditionalPractice": true,
          "subSectionId": "sec_math_tm_u2_add_practice",
          "q": "3, 7, 11, 15, ... என்ற கூட்டுத் தொடர்வரிசையின் முதல் 20 உறுப்புகளின் கூடுதல் காண்க.",
          "ans": "<div style=\"line-height:1.8;\">\n            <b>கொடுக்கப்பட்ட கூட்டுத் தொடர்வரிசை:</b> 3, 7, 11, 15, ...<br><br>\n            <b>படி 1: மதிப்புகளைக் கண்டறிதல்:</b><br>\n            • முதல் உறுப்பு a = 3<br>\n            • பொது வித்தியாசம் d = 7 - 3 = 4<br>\n            • உறுப்புகளின் எண்ணிக்கை n = 20<br><br>\n            <b>படி 2: முதல் n உறுப்புகளின் கூடுதலுக்கான சூத்திரம்:</b><br>\n            S<sub>n</sub> = (n / 2) [2a + (n - 1)d]<br><br>\n            <b>படி 3: பிரதியிட:</b><br>\n            S<sub>20</sub> = (20 / 2) [2(3) + (20 - 1) × 4]<br>\n            S<sub>20</sub> = 10 [6 + 19 × 4]<br>\n            S<sub>20</sub> = 10 [6 + 76]<br>\n            S<sub>20</sub> = 10 × 82 = <b>820</b><br><br>\n            <div style=\"padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;\">\n              முதல் 20 உறுப்புகளின் கூடுதல் (S₂₀) = 820\n            </div>\n          </div>",
          "audioScript": "கூட்டுத் தொடர்வரிசை 3, 7, 11, 15. முதல் உறுப்பு a சமம் 3, பொது வித்தியாசம் d சமம் 4, n சமம் 20. கூடுதல் சூத்திரம் S sub n சமம் n கீழ் 2 பெருக்கல் அடைப்புக்குறிக்குள் 2a கூட்டல் n minus 1 பெருக்கல் d. S sub 20 சமம் 10 பெருக்கல் அடைப்புக்குறிக்குள் 6 கூட்டல் 76, அதாவது 10 பெருக்கல் 82 சமம் 820.",
          "blackboard": {
            "title": "3, 7, 11, ... முதல் 20 உறுப்புகளின் கூடுதல்",
            "engTitle": "Sum of First 20 Terms of A.P.: 3, 7, 11, ...",
            "steps": [
              {
                "stepNum": 1,
                "badge": "① தொடர் சரிபார்ப்பு & மதிப்புகள்",
                "badgeEn": "① Check A.P. & Values",
                "chalkHtml": "<div class=\"bb-line bb-title\">படி 1: தொடரைச் சரிபார்த்து மதிப்புகளை எழுதுதல்</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">தொடர்: 3, 7, 11, 15, ... &nbsp;(7 - 3 = 4, 11 - 7 = 4 ➔ இது ஒரு A.P.)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">முதல் உறுப்பு <b>a = 3</b>, &nbsp; பொது வித்தியாசம் <b>d = 4</b>, &nbsp; <b>n = 20</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-line bb-title\">Step 1: Check A.P. & Identify Values</div>\n          <div class=\"bb-box-cyan\">\n            <div class=\"bb-line\">Series: 3, 7, 11, 15, ... &nbsp;(7 - 3 = 4, 11 - 7 = 4 ➔ It is an A.P.)</div>\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800; margin-top:6px;\">First term <b>a = 3</b>, &nbsp; Common difference <b>d = 4</b>, &nbsp; <b>n = 20</b></div>\n          </div>",
                "audioScriptTa": "படி ஒன்று: கொடுக்கப்பட்ட தொடர் 3, 7, 11, 15. அடுத்தடுத்த உறுப்புகளின் வித்தியாசம் பாருங்கள்: 7 கழித்தல் 3 சமம் 4, 11 கழித்தல் 7 சமம் 4. வித்தியாசம் எப்போதும் 4 என்பதால் இது ஒரு கூட்டுத்தொடர்வரிசை. இங்கு முதல் உறுப்பு a சமம் 3, பொது வித்தியாசம் d சமம் 4, மற்றும் n சமம் 20.",
                "audioScriptEn": "Step 1: Look at the given series: 3, 7, 11, 15, and so on. Observe the difference between consecutive terms: 7 minus 3 is 4, 11 minus 7 is 4, and 15 minus 11 is 4. The difference is always 4, so this is an Arithmetic Progression. Therefore, first term a equals 3, common difference d equals 4, and number of terms n equals 20."
              },
              {
                "stepNum": 2,
                "badge": "② 20-வது உறுப்பு (a₂₀ = 79) காணல்",
                "badgeEn": "② Find 20th Term (a₂₀ = 79)",
                "chalkHtml": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">20-வது உறுப்பு சூத்திரம்: aₙ = a + (n - 1)d</div>\n            <div class=\"bb-line\">a₂₀ = 3 + (20 - 1) × 4 = 3 + 19 × 4</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">a₂₀ = 3 + 76 = <b>79</b></div>\n          </div>",
                "chalkHtmlEn": "<div class=\"bb-box-blue\">\n            <div class=\"bb-line\" style=\"color:#fde047; font-weight:800;\">Find 20th Term: aₙ = a + (n - 1)d</div>\n            <div class=\"bb-line\">a₂₀ = 3 + (20 - 1) × 4 = 3 + 19 × 4</div>\n            <div class=\"bb-line\" style=\"color:#86efac; font-weight:800; margin-top:4px;\">a₂₀ = 3 + 76 = <b>79</b></div>\n          </div>",
                "audioScriptTa": "படி இரண்டு: முதலில் 20-வது உறுப்பைக் காண்போம். சூத்திரம் a n சமம் a கூட்டல் n கழித்தல் 1 பெருக்கல் d. மதிப்புகளைப் பிரதியிட்டால், a 20 சமம் 3 கூட்டல் 19 பெருக்கல் 4. ஏன் 20-க்குப் பதில் 19 பெருக்கினோம்? முதல் உறுப்பு 3 ஏற்கனவே இருப்பதால், 20-வது உறுப்பை அடைய பொது வித்தியாசம் 4-ஐ 19 முறை கூட்டுகிறோம். 19 பெருக்கல் 4 சமம் 76; 3 கூட்டல் 76 சமம் 79.",
                "audioScriptEn": "Step 2: First let us find the 20th term using a n equals a plus n minus 1 into d. Substitute a equals 3, n equals 20, and d equals 4. That gives 3 plus 19 times 4. Why did we use 19 instead of 20? Because the first term 3 is already there. To reach the 20th term, we add the common difference 4 nineteen times. 19 times 4 is 76, plus 3 gives a 20 equals 79."
              },
              {
                "stepNum": 3,
                "badge": "③ கூடுதல் (S₂₀ = 820) கணக்கிடுதல்",
                "badgeEn": "③ Find Sum (S₂₀ = 820)",
                "chalkHtml": "<div class=\"bb-box-green\">\n            <div class=\"bb-line\">சூத்திரம்: <b>Sₙ = (n / 2)(a + aₙ)</b></div>\n            <div class=\"bb-line\">S₂₀ = (20 / 2)(3 + 79) = 10 × 82</div>\n            <div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:8px;\">விடை: S₂₀ = 820</div>\n          </div>\n<div class=\"bb-box-yellow\" style=\"margin-top:10px; text-align:center;\">\n  <div class=\"bb-line\" style=\"font-size:15.5px; font-weight:800; color:#86efac;\">★ \"உங்களால் கணக்கில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!\" ★</div>\n  <div class=\"bb-line\" style=\"font-size:13px; color:#fde047; margin-top:4px;\">📱 'உன்னால் முடியும்' ஆப் டவுன்லோட் செய்து தொடர்ந்து பயிலுங்கள்!</div>\n</div>",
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
