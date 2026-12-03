// 10-ஆம் வகுப்பு கணிதம் - அலகு 4: வடிவியல் (Geometry)
// தமிழ்நாடு சமச்சீர் கல்வி வினா-விடை வழிகாட்டி (தமிழ் வழி)

const MATHS_TM_UNIT_4_DATA = {
  unitId: "math_tm_u4",
  unitName: "அலகு 4: வடிவியல்",
  subject: "கணிதம் (தமிழ் வழி)",
  syllabus: "தமிழ்நாடு அரசு சமச்சீர் கல்வி 10-ஆம் வகுப்பு கணிதம்",

  // முக்கிய தேற்றங்கள் & சூத்திரங்கள்
  formulas: [
    { title: "அடிப்படை விகிதசமத் தேற்றம் (தேல்ஸ் தேற்றம்)", rule: "முக்கோணம் ABC-யில் DE || BC எனில் AD / DB = AE / EC" },
    { title: "கோண இருசமவெட்டித் தேற்றம் (ABT)", rule: "முக்கோணம் ABC-யில் AD என்பது ∠A-ன் உட்புற இருசமவெட்டி எனில் BD / DC = AB / AC" },
    { title: "பிதாகரஸ் தேற்றம்", rule: "செங்கோண முக்கோணத்தில்: கர்ணம்² = பக்கம்₁² + பக்கம்₂² (AC² = AB² + BC²)" },
    { title: "வடிவொத்த முக்கோணங்களின் பரப்பளவு", rule: "பரப்பு(ΔABC) / பரப்பு(ΔPQR) = (AB / PQ)² = (BC / QR)² = (AC / PR)²" },
    { title: "வெளிப்புள்ளியிலிருந்து தொடுகோடுகள்", rule: "வட்டத்திற்கு வெளியே உள்ள புள்ளியிலிருந்து வரையப்படும் இரு தொடுகோடுகளின் நீளங்கள் சமம் (PA = PB)" },
    { title: "மாற்று வட்டத்துண்டுத் தேற்றம்", rule: "தொடுகோட்டிற்கும் நாணிற்கும் இடைப்பட்ட கோணம் மாற்று வட்டத்துண்டில் அமையும் கோணத்திற்குச் சமம் (∠PAB = ∠ACB)" },
    { title: "தொடுபுள்ளி ஆரம் செங்குத்து", rule: "வட்டத்தின் தொடுபுள்ளி வழியே செல்லும் ஆரமும் தொடுகோடும் ஒன்றுக்கொன்று செங்குத்து (OA ⊥ PQ)" },
    { title: "நடுக்கோட்டு மையம் (Centroid G)", rule: "நடுக்கோடுகள் சந்திக்கும் புள்ளி நடுக்கோட்டு மையம் G ஆகும்; இது ஒவ்வொரு நடுக்கோட்டையும் 2 : 1 என்ற விகிதத்தில் பிரிக்கும்" }
  ],

  subSections: [
    {
      id: "sec_m_tm_4_1",
      title: "பகுதி 1: முக்கிய 5-மதிப்பெண் தேற்றங்கள் & கணக்குகள் (கரும்பலகை சிறப்பு 10 வினாக்கள்)",
      author: "அலகு 4: வடிவியல் - முக்கிய 5 மதிப்பெண் (வினாக்கள் 1 முதல் 10 வரை)",
      questions: [
        {
          id: "m_tm_4_1_3",
          blackboard: {"title":"தேல்ஸ் தேற்றம் (BPT) • AD/DB = AE/EC","engTitle":"Thales Theorem (BPT) • AD/DB = AE/EC","steps":[{"stepNum":1,"badge":"📌 படி 1: கூற்று, கொடுக்கப்பட்டது & நிரூபிக்க வேண்டியது","badgeEn":"📌 Step 1: Statement, Given & Why Similarity?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">தேல்ஸ் தேற்றம் (அடிப்படை விகிதசமத் தேற்றம்):</div><div class=\"bb-line\">ஒரு முக்கோணத்தின் ஒரு பக்கத்திற்கு இணையாக வரையப்படும் நேர்க்கோடு மற்ற இரு பக்கங்களை வெட்டுமானால், அக்கோடானது அவற்றைச் <b>சம விகிதத்தில்</b> பிரிக்கும்.</div><div class=\"bb-line\" style=\"margin-top:8px; color:#86efac;\">• <b>கொடுக்கப்பட்டது:</b> ΔABC-ல் DE ∥ BC (D on AB, E on AC)</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>நிரூபிக்க:</b> AD / DB = AE / EC</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் வடிவொத்த விதி?</b> DE ∥ BC என்பதால் சமமான ஒத்த கோணங்கள் உருவாகும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Basic Proportionality Theorem (Thales Theorem):</div><div class=\"bb-line\">A line drawn parallel to one side of a triangle divides the other two sides in the <b>same ratio</b>.</div><div class=\"bb-line\" style=\"margin-top:8px; color:#86efac;\">• <b>Given:</b> In ΔABC, DE ∥ BC (intersecting AB at D, AC at E)</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>To Prove:</b> AD / DB = AE / EC</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Similarity?</b> Parallel lines DE ∥ BC immediately give equal corresponding angles!</div></div>","audioScriptEn":"Step 1. Look at what is given: in triangle A B C, line D E is parallel to side B C. Why do we choose triangle similarity here? Because parallel lines always create equal corresponding angles! Our goal is to prove A D by D B equals A E by E C.","audioScriptTa":"படி 1. முதலில் கொடுக்கப்பட்டதைக் கவனியுங்கள்: முக்கோணம் A B C-யில் D E என்ற கோடு B C-க்கு இணையாக உள்ளது. இங்கே ஏன் வடிவொத்த முக்கோண விதியைப் பயன்படுத்துகிறோம்? ஏனெனில் இணைகோடுகள் எப்போதும் சமமான ஒத்த கோணங்களை உருவாக்கும்! நாம் A D கீழ் D B சமம் A E கீழ் E C என நிரூபிக்க வேண்டும்."},{"stepNum":2,"badge":"📐 படி 2: வரைபடம் & AAA வடிவொத்த முக்கோணங்கள்","badgeEn":"📐 Step 2: Diagram & AAA Similarity (ΔADE ~ ΔABC)","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">ΔADE மற்றும் ΔABC-ஐ ஒப்பிடுதல்:</div><div class=\"bb-line\">1. DE ∥ BC என்பதால் ஒத்த கோணங்கள் சமம்:</div><div class=\"bb-line\" style=\"margin-left:14px;\">• <b>∠ADE = ∠ABC</b> மற்றும் <b>∠AED = ∠ACB</b></div><div class=\"bb-line\" style=\"margin-top:4px;\">2. <b>∠DAE = ∠BAC</b> (பொதுக் கோணம்)</div><div class=\"bb-pill-magenta\" style=\"margin-top:10px;\">∴ AAA விதிப்படி ΔADE ~ ΔABC</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Comparing ΔADE and ΔABC:</div><div class=\"bb-line\">1. Since DE ∥ BC, corresponding angles are equal:</div><div class=\"bb-line\" style=\"margin-left:14px;\">• <b>∠ADE = ∠ABC</b> and <b>∠AED = ∠ACB</b></div><div class=\"bb-line\" style=\"margin-top:4px;\">2. <b>∠DAE = ∠BAC</b> (Common angle)</div><div class=\"bb-pill-magenta\" style=\"margin-top:10px;\">∴ By AAA similarity, ΔADE ~ ΔABC</div></div>","audioScriptEn":"Step 2. Compare the small triangle A D E with the big triangle A B C. Because D E is parallel to B C, corresponding angles A D E and A B C are equal, and angles A E D and A C B are equal. Also, top angle A is common to both. Therefore, by the A A A similarity criterion, triangle A D E is similar to triangle A B C.","audioScriptTa":"படி 2. சிறிய முக்கோணம் A D E-யையும் பெரிய முக்கோணம் A B C-யையும் ஒப்பிடுவோம். D E இணை B C என்பதால் ஒத்த கோணங்கள் கோணம் A D E சமம் கோணம் A B C மற்றும் கோணம் A E D சமம் கோணம் A C B. மேலும் உச்சி கோணம் A பொதுவானது. எனவே A A A வடிவொத்த விதிப்படி முக்கோணம் A D E மற்றும் முக்கோணம் A B C வடிவொத்தவை ஆகும்."},{"stepNum":3,"badge":"➗ படி 3: பக்கங்களின் விகிதம் & பிரித்து எழுதுதல்","badgeEn":"➗ Step 3: Side Proportion & Splitting AB, AC","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்கள் சம விகிதத்தில் அமையும்:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:6px 0;\">AD / AB = AE / AC</div><div class=\"bb-line\">படத்திலிருந்து AB = AD + DB மற்றும் AC = AE + EC எனப் பிரதியிட:</div><div class=\"bb-line\" style=\"font-weight:800; color:#86efac; margin-top:6px;\">AD / (AD + DB) = AE / (AE + EC)</div><div class=\"bb-line\" style=\"margin-top:6px;\">குறுக்குப் பெருக்கல்: <b>AD(AE + EC) = AE(AD + DB)</b></div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">Corresponding sides of similar triangles are proportional:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:6px 0;\">AD / AB = AE / AC</div><div class=\"bb-line\">Since AB = AD + DB and AC = AE + EC, substitute them:</div><div class=\"bb-line\" style=\"font-weight:800; color:#86efac; margin-top:6px;\">AD / (AD + DB) = AE / (AE + EC)</div><div class=\"bb-line\" style=\"margin-top:6px;\">Cross-multiply: <b>AD(AE + EC) = AE(AD + DB)</b></div></div>","audioScriptEn":"Step 3. Once two triangles are similar, their corresponding sides are proportional. So we write A D by A B equals A E by A C. Now look at the whole side A B: it is simply A D plus D B, and A C is A E plus E C. Substitute these and cross multiply to get A D into A E plus E C equals A E into A D plus D B.","audioScriptTa":"படி 3. முக்கோணங்கள் வடிவொத்தவை என்பதால் அவற்றின் ஒத்த பக்கங்கள் சம விகிதத்தில் இருக்கும். எனவே A D கீழ் A B சமம் A E கீழ் A C. இதில் முழுப் பக்கம் A B என்பது A D கூட்டல் D B, அதேபோல் A C என்பது A E கூட்டல் E C. இதைப் பிரதியிட்டுக் குறுக்குப் பெருக்கல் செய்தால் A D பெருக்கல் A E கூட்டல் E C சமம் A E பெருக்கல் A D கூட்டல் D B எனக் கிடைக்கும்."},{"stepNum":4,"badge":"⭐ படி 4: சுருக்குதல் & இறுதித் தீர்வு","badgeEn":"⭐ Step 4: Simplifying & Final Proved Result","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">விரிவுபடுத்த: AD·AE + AD·EC = AE·AD + AE·DB</div><div class=\"bb-line\">இருபுறமும் பொதுவான <b>AD·AE</b>-ஐ நீக்க:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:4px 0;\">AD · EC = AE · DB</div><div class=\"bb-line\">இருபுறமும் <b>(DB · EC)</b>-ஆல் வகுக்க:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ AD / DB = AE / EC (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Expanding: AD·AE + AD·EC = AE·AD + AE·DB</div><div class=\"bb-line\">Cancel common term <b>AD·AE</b> from both sides:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:4px 0;\">AD · EC = AE · DB</div><div class=\"bb-line\">Divide both sides by <b>(DB · EC)</b>:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ AD / DB = AE / EC (Hence Proved!)</div></div>","audioScriptEn":"Step 4. Expand both sides: A D into A E plus A D into E C equals A E into A D plus A E into D B. Cancel the identical term A D into A E from both sides, leaving A D into E C equals A E into D B. Finally, divide both sides by D B into E C, and we get A D by D B equals A E by E C. Basic Proportionality Theorem is proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 4. இருபுறமும் பெருக்கி விரிவுபடுத்தினால், இரு பக்கத்திலும் பொதுவாக உள்ள A D பெருக்கல் A E நீக்கப்பட்டு விடும். மீதம் A D பெருக்கல் E C சமம் A E பெருக்கல் D B கிடைக்கும். இறுதியாக இருபுறமும் D B பெருக்கல் E C-ஆல் வகுத்தால், A D கீழ் D B சமம் A E கீழ் E C எனத் தேற்றம் வெற்றிகரமாக நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "அடிப்படை விகிதசமத் தேற்றம் அல்லது தேல்ஸ் தேற்றத்தைக் கூறி நிறுவுவோம். முக்கோணம் A B C-யில் ஒரு பக்கத்திற்கு இணையாக D E என்ற கோடு வரையப்பட்டால், ஏன் இங்கே வடிவொத்த முக்கோண விதியைப் பயன்படுத்துகிறோம்? ஏனெனில் இணைகோடுகள் உடனடியாக சமமான ஒத்த கோணங்களை உருவாக்கும்! படி 1: கொடுக்கப்பட்ட முக்கோணம் A B C-யில் D E இணை B C. நாம் A D கீழ் D B சமம் A E கீழ் E C என நிரூபிக்க வேண்டும். படி 2: D E இணை B C என்பதால் ஒத்த கோணங்கள் கோணம் A D E சமம் கோணம் A B C, கோணம் A E D சமம் கோணம் A C B, மற்றும் கோணம் A பொதுவானது. எனவே A A A வடிவொத்த விதிப்படி முக்கோணம் A D E மற்றும் முக்கோணம் A B C வடிவொத்தவை. படி 3: ஒத்த பக்கங்கள் சம விகிதத்தில் அமையும் என்பதால் A D கீழ் A B சமம் A E கீழ் A C. இதில் A B-க்கு பதிலாக A D கூட்டல் D B என்றும், A C-க்கு பதிலாக A E கூட்டல் E C என்றும் இட்டுக் குறுக்குப் பெருக்கல் செய்யலாம். படி 4: இருபுறமும் உள்ள A D பெருக்கல் A E-ஐ நீக்கி விட்டு, D B பெருக்கல் E C-ஆல் வகுத்தால் A D கீழ் D B சமம் A E கீழ் E C எனத் தேற்றம் நிறுவப்படுகிறது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு, எந்தத் தேற்றம் பொருந்தும் எனத் தேர்ந்தெடுத்துப் படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          videoUrl: "https://youtu.be/2zVgkVWNeUg",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2024",
          examTag: "2024* (தேற்றம்)",
          isImportant: true,
          q: "அடிப்படை விகிதசமத் தேற்றம் அல்லது தேல்ஸ் தேற்றத்தைக் (Basic Proportionality Theorem) கூறி நிறுவுக.",
          diagramImg: "math_ch4_5m_q1_bpt_bb.jpg",
          diagramCaption: "அடிப்படை விகிதசமத் தேற்றம் (தேல்ஸ் தேற்றம்) - DE || BC (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>அடிப்படை விகிதசமத் தேற்றம் (தேல்ஸ் தேற்றம்):</b><br>
              <i>ஒரு முக்கோணத்தின் ஒரு பக்கத்திற்கு இணையாக வரையப்படும் நேர்க்கோடு மற்ற இரு பக்கங்களை வெட்டுமானால், அக்கோடானது அவ்விரண்டு பக்கங்களையும் சம விகிதத்தில் பிரிக்கிறது.</i>
            </div>

            <b>கொடுக்கப்பட்டது:</b><br>
            ΔABC-ல் DE || BC என்ற கோடு AB-ஐ D-யிலும், AC-ஐ E-யிலும் வெட்டுகிறது.<br><br>

            <b>நிரூபிக்க வேண்டியது:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              AD / DB = AE / EC
            </div><br>

            <b>அமைப்பு:</b><br>
            DE || BC என்ற கோடு வரைக (இது AB-ஐ D-யிலும், AC-ஐ E-யிலும் சந்திக்கிறது).<br><br>

            <b>நிரூபணம் (வடிவொத்த முக்கோணங்கள் முறை):</b><br>
            <table style="width:100%; border-collapse:collapse; margin:10px 0;">
              <thead>
                <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                  <th style="padding:8px 10px; width:8%;">எண்</th>
                  <th style="padding:8px 10px; width:52%;">கூற்று</th>
                  <th style="padding:8px 10px; width:40%;">காரணம்</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">1.</td>
                  <td style="padding:8px 10px;">DE || BC என்பதால்,<br>∠ADE = ∠ABC மற்றும் ∠AED = ∠ACB</td>
                  <td style="padding:8px 10px; color:#475569;">ஒத்த கோணங்கள் சமம்</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">2.</td>
                  <td style="padding:8px 10px;">∠DAE = ∠BAC</td>
                  <td style="padding:8px 10px; color:#475569;">பொதுக் கோணம்</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">3.</td>
                  <td style="padding:8px 10px;"><b>ΔADE ~ ΔABC</b></td>
                  <td style="padding:8px 10px; color:#475569;">AAA வடிவொத்த விதி</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">4.</td>
                  <td style="padding:8px 10px;">AD / AB = AE / AC = DE / BC</td>
                  <td style="padding:8px 10px; color:#475569;">வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்கள் சம விகிதத்தில் அமையும்</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">5.</td>
                  <td style="padding:8px 10px;">AD / AB = AE / AC<br>⇒ AD / (AD + DB) = AE / (AE + EC)</td>
                  <td style="padding:8px 10px; color:#475569;">ஏனெனில் AB = AD + DB மற்றும் AC = AE + EC</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">6.</td>
                  <td style="padding:8px 10px;">குறுக்குப் பெருக்கல் செய்ய:<br>AD(AE + EC) = AE(AD + DB)<br>AD · AE + AD · EC = AE · AD + AE · DB<br>⇒ <b>AD · EC = AE · DB</b></td>
                  <td style="padding:8px 10px; color:#475569;">இருபுறமும் உள்ள AD · AE நீக்கப்பட்டு எஞ்சியது</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; font-weight:700;">7.</td>
                  <td style="padding:8px 10px;">இருபுறமும் DB · EC-ஆல் வகுக்க:<br><b style="color:#15803d; font-size:15px;">AD / DB = AE / EC</b></td>
                  <td style="padding:8px 10px; font-weight:700; color:#15803d;">தேற்றம் நிறுவப்பட்டது!</td>
                </tr>
              </tbody>
            </table>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ AD / DB = AE / EC (அடிப்படை விகிதசமத் தேற்றம் வெற்றிகரமாக நிறுவப்பட்டது)
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. அடிப்படை விகிதசமத் தேற்றத்தின் மற்றொரு பிரபலமான பெயர் என்ன?",
              options: ["அ. பிதாகரஸ் தேற்றம்", "ஆ. நடுப்புள்ளித் தேற்றம்", "இ. தேல்ஸ் தேற்றம் (Thales Theorem)", "ஈ. யூக்ளிட் தேற்றம்"],
              ans: 2,
              explanation: "கிரேக்க கணித மேதை தேல்ஸ் என்பவரால் நிறுவப்பட்டதால் இது 'தேல்ஸ் தேற்றம்' என அழைக்கப்படுகிறது."
            },
            {
              q: "2. ஒரு முக்கோணத்தின் ஒரு பக்கத்திற்கு இணையாக வரையப்படும் நேர்க்கோடு மற்ற இரு பக்கங்களை எவ்வாறு பிரிக்கும்?",
              options: ["அ. செங்குத்தாக", "ஆ. சம பாதிகளாக", "இ. 2:1 விகிதத்தில்", "ஈ. சம விகிதத்தில்"],
              ans: 3,
              explanation: "ஒரு பக்கத்திற்கு இணையான கோடு மற்ற இரு பக்கங்களையும் ஒரே விகிதத்தில் (AD/DB = AE/EC) பிரிக்கும்."
            },
            {
              q: "3. DE || BC என்பதால் ∠ADE மற்றும் ∠ABC சமமாவதற்கான காரணம் என்ன?",
              options: ["அ. குத்தெதிர்க் கோணங்கள்", "ஆ. ஒத்த கோணங்கள் சமம்", "இ. ஒன்றுவிட்ட கோணங்கள்", "ஈ. மிகைநிரப்புக் கோணங்கள்"],
              ans: 1,
              explanation: "DE || BC மற்றும் AB குறுக்குவெட்டி என்பதால் ∠ADE மற்றும் ∠ABC ஆகியவை ஒத்த கோணங்கள் ஆகும்."
            },
            {
              q: "4. ΔADE மற்றும் ΔABC வடிவொத்தவை என்பதை எந்த விதி உறுதி செய்கிறது?",
              options: ["அ. SSS விதி", "ஆ. AAA வடிவொத்த விதி", "இ. RHS விதி", "ஈ. SAS விதி"],
              ans: 1,
              explanation: "இரு சோடி ஒத்த கோணங்கள் சமம் மற்றும் உச்சி A பொதுவானது என்பதால் AAA விதியின்படி இரு முக்கோணங்களும் வடிவொத்தவை."
            },
            {
              q: "5. வடிவொத்த முக்கோணங்கள் ΔADE ~ ΔABC-லிருந்து பெறப்படும் பக்கங்களின் விகிதம் யாது?",
              options: ["அ. AD / AB = AE / AC = DE / BC", "ஆ. AD / DB = EC / AE", "இ. AB / AD = AC / AE", "ஈ. AD × DB = AE × EC"],
              ans: 0,
              explanation: "வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்கள் சம விகிதத்தில் அமையும்: AD/AB = AE/AC = DE/BC."
            },
            {
              q: "6. AB என்ற முழு பக்கத்தை அதன் துண்டுகளின் வடிவில் எவ்வாறு எழுதலாம்?",
              options: ["அ. AD - DB", "ஆ. AD × DB", "இ. AD + DB", "ஈ. 2 AD"],
              ans: 2,
              explanation: "D என்ற புள்ளி AB-யின் மேல் அமைவதால் AB = AD + DB ஆகும்."
            },
            {
              q: "7. AD(AE + EC) = AE(AD + DB) என்பதைப் பெருக்கினால் இருபுறமும் நீக்கப்படும் பொது உறுப்பு எது?",
              options: ["அ. AD · EC", "ஆ. AE · DB", "இ. AD · AE", "ஈ. DB · EC"],
              ans: 2,
              explanation: "AD · AE இருபுறமும் சமமாக இருப்பதால் அது கழிக்கப்பட்டு AD · EC = AE · DB எஞ்சுகிறது."
            },
            {
              q: "8. AD · EC = AE · DB என்பதிலிருந்து AD/DB = AE/EC பெற இருபுறமும் எதனால் வகுக்க வேண்டும்?",
              options: ["அ. AD · AE", "ஆ. DB · EC", "இ. AB · AC", "ஈ. DE · BC"],
              ans: 1,
              explanation: "(DB · EC)-ஆல் வகுக்கும்போது AD/DB = AE/EC கிடைக்கிறது."
            },
            {
              q: "9. AD = 4 செ.மீ, DB = 6 செ.மீ, AE = 5 செ.மீ எனில் EC-ன் மதிப்பு என்ன?",
              options: ["அ. 6.5 செ.மீ", "ஆ. 8 செ.மீ", "இ. 7.5 செ.மீ", "ஈ. 9 செ.மீ"],
              ans: 2,
              explanation: "4/6 = 5/EC ⇒ EC = (5 × 6)/4 = 30/4 = 7.5 செ.மீ."
            },
            {
              q: "10. தேல்ஸ் தேற்றத்தின் மறுதலை என்ன கூறுகிறது?",
              options: [
                "அ. ஒரு கோடு இரு பக்கங்களை சம விகிதத்தில் பிரித்தால் அது மூன்றாம் பக்கத்திற்கு இணையாகும்",
                "ஆ. மூன்று கோணங்களும் சமம்",
                "இ. நடுக்கோடுகள் சந்திக்கும்",
                "ஈ. தொடுகோடுகள் சமம்"
              ],
              ans: 0,
              explanation: "ஒரு நேர்க்கோடு முக்கோணத்தின் இரு பக்கங்களை சம விகிதத்தில் பிரித்தால், அக்கோடானது மூன்றாம் பக்கத்திற்கு இணையாக இருக்கும்."
            }
          ],
          ansTamil: "தேல்ஸ் தேற்றத்தின் வடிவொத்த முக்கோண நிரூபணம் மூலம் AD/DB = AE/EC நிறுவப்பட்டது."
        },

        {
          id: "m_tm_4_2_3",
          blackboard: {"title":"பிதாகரஸ் தேற்றம் • AC² = AB² + BC²","engTitle":"Pythagoras Theorem • AC² = AB² + BC²","steps":[{"stepNum":1,"badge":"📌 படி 1: கூற்று, அமைப்பு & ஏன் BD ⊥ AC?","badgeEn":"📌 Step 1: Statement, Diagram & Why BD ⊥ AC?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">பிதாகரஸ் தேற்றம்:</div><div class=\"bb-line\">ஒரு செங்கோண முக்கோணத்தில் கர்ணத்தின் வர்க்கம் மற்ற இரு பக்கங்களின் வர்க்கங்களின் கூடுதலுக்குச் சமம்.</div><div class=\"bb-line\" style=\"margin-top:8px; color:#86efac;\">• <b>கொடுக்கப்பட்டது:</b> ΔABC-ல் ∠B = 90°</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>நிரூபிக்க:</b> AC² = AB² + BC² | <b>அமைப்பு:</b> BD ⊥ AC வரைக.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் BD ⊥ AC?</b> இது ΔABC-க்கு வடிவொத்த இரு சிறிய செங்கோண முக்கோணங்களை உருவாக்கும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Pythagoras Theorem:</div><div class=\"bb-line\">In a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides.</div><div class=\"bb-line\" style=\"margin-top:8px; color:#86efac;\">• <b>Given:</b> In ΔABC, ∠B = 90°</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>To Prove:</b> AC² = AB² + BC² | <b>Construction:</b> Draw BD ⊥ AC.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Draw BD ⊥ AC?</b> It creates two smaller right triangles, both similar to the original ΔABC!</div></div>","audioScriptEn":"Step 1. We want to prove A C squared equals A B squared plus B C squared in right triangle A B C where angle B is 90 degrees. Why do we construct altitude B D perpendicular to hypotenuse A C? Because dropping this perpendicular splits triangle A B C into two smaller right triangles that are both similar to the whole triangle by A A similarity!","audioScriptTa":"படி 1. செங்கோண முக்கோணம் A B C-யில் கோணம் B சமம் 90 டிகிரி எனும்போது A C ஸ்கொயர் சமம் A B ஸ்கொயர் கூட்டல் B C ஸ்கொயர் என நிரூபிக்க வேண்டும். இங்கே ஏன் B-யிலிருந்து கர்ணம் A C-க்கு B D செங்குத்துக்கோடு வரைகிறோம்? ஏனெனில் இந்தச் செங்குத்துக்கோடு பெரிய முக்கோணத்தை அதற்கு வடிவொத்த இரு சிறிய செங்கோண முக்கோணங்களாகப் பிரிக்கும்!"},{"stepNum":2,"badge":"📐 படி 2: ΔADB ~ ΔABC மூலம் சமன்பாடு (1)","badgeEn":"📐 Step 2: From ΔADB ~ ΔABC get Equation (1)","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">ΔADB மற்றும் ΔABC-ஐ ஒப்பிட:</div><div class=\"bb-line\">• ∠ADB = ∠ABC = 90° மற்றும் ∠A பொதுக் கோணம்</div><div class=\"bb-line\" style=\"color:#86efac;\">⇒ AA விதிப்படி <b>ΔADB ~ ΔABC</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">ஒத்த பக்கங்களின் விகிதம்: AD / AB = AB / AC</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">AB² = AC × AD &nbsp;---- (1)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Compare ΔADB and ΔABC:</div><div class=\"bb-line\">• ∠ADB = ∠ABC = 90° and ∠A is common</div><div class=\"bb-line\" style=\"color:#86efac;\">⇒ By AA similarity, <b>ΔADB ~ ΔABC</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">Ratio of sides: AD / AB = AB / AC</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">AB² = AC × AD &nbsp;---- (1)</div></div>","audioScriptEn":"Step 2. Compare left triangle A D B with full triangle A B C. Both have a 90 degree angle and share angle A, so triangle A D B is similar to triangle A B C by A A similarity. Taking corresponding sides A D by A B equals A B by A C, and cross multiplying gives equation 1: A B squared equals A C into A D.","audioScriptTa":"படி 2. இடதுபுற முக்கோணம் A D B-யையும் முழு முக்கோணம் A B C-யையும் ஒப்பிடுவோம். இரண்டிலும் 90 டிகிரி கோணமும் பொதுவான கோணம் A-வும் உள்ளதால் A A விதிப்படி அவை வடிவொத்தவை. பக்க விகிதம் A D கீழ் A B சமம் A B கீழ் A C என்பதிலிருந்து சமன்பாடு 1: A B ஸ்கொயர் சமம் A C பெருக்கல் A D கிடைக்கிறது."},{"stepNum":3,"badge":"📐 படி 3: ΔBDC ~ ΔABC மூலம் சமன்பாடு (2)","badgeEn":"📐 Step 3: From ΔBDC ~ ΔABC get Equation (2)","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">ΔBDC மற்றும் ΔABC-ஐ ஒப்பிட:</div><div class=\"bb-line\">• ∠BDC = ∠ABC = 90° மற்றும் ∠C பொதுக் கோணம்</div><div class=\"bb-line\" style=\"color:#86efac;\">⇒ AA விதிப்படி <b>ΔBDC ~ ΔABC</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">ஒத்த பக்கங்களின் விகிதம்: CD / BC = BC / AC</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">BC² = AC × CD &nbsp;---- (2)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Compare ΔBDC and ΔABC:</div><div class=\"bb-line\">• ∠BDC = ∠ABC = 90° and ∠C is common</div><div class=\"bb-line\" style=\"color:#86efac;\">⇒ By AA similarity, <b>ΔBDC ~ ΔABC</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">Ratio of sides: CD / BC = BC / AC</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">BC² = AC × CD &nbsp;---- (2)</div></div>","audioScriptEn":"Step 3. Now compare the right side triangle B D C with full triangle A B C. Both have a 90 degree angle and share angle C, so triangle B D C is similar to triangle A B C. Taking C D by B C equals B C by A C and cross multiplying gives equation 2: B C squared equals A C into C D.","audioScriptTa":"படி 3. இப்போது வலதுபுற முக்கோணம் B D C-யையும் முழு முக்கோணம் A B C-யையும் ஒப்பிடுவோம். இரண்டிலும் 90 டிகிரி கோணமும் பொதுவான கோணம் C-யும் உள்ளதால் A A விதிப்படி அவை வடிவொத்தவை. பக்க விகிதம் C D கீழ் B C சமம் B C கீழ் A C என்பதிலிருந்து சமன்பாடு 2: B C ஸ்கொயர் சமம் A C பெருக்கல் C D கிடைக்கிறது."},{"stepNum":4,"badge":"⭐ படி 4: (1) மற்றும் (2)-ஐக் கூட்டி நிறுவுதல்","badgeEn":"⭐ Step 4: Add Equations (1) & (2) to Prove","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">(1) + (2) ⇒ AB² + BC² = (AC × AD) + (AC × CD)</div><div class=\"bb-line\">AC-ஐப் பொதுவாக வெளியே எடுக்க:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047;\">AB² + BC² = AC (AD + CD)</div><div class=\"bb-line\">படத்திலிருந்து AD + CD = AC என்பதால்: AB² + BC² = AC × AC</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ AC² = AB² + BC² (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Adding (1) + (2): AB² + BC² = (AC × AD) + (AC × CD)</div><div class=\"bb-line\">Factor out common AC:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047;\">AB² + BC² = AC (AD + CD)</div><div class=\"bb-line\">From diagram, AD + CD = AC, so AB² + BC² = AC × AC</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ AC² = AB² + BC² (Hence Proved!)</div></div>","audioScriptEn":"Step 4. Now add equations 1 and 2 together to form A B squared plus B C squared. That equals A C into A D plus A C into C D. Take A C out as a common factor: A C into A D plus C D. Look at the hypotenuse: A D plus C D is just A C! So A B squared plus B C squared equals A C into A C, which is A C squared. Pythagoras Theorem is proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 4. இப்போது சமன்பாடுகள் 1 மற்றும் 2-ஐக் கூட்டுவோம். A B ஸ்கொயர் கூட்டல் B C ஸ்கொயர் சமம் A C பெருக்கல் A D கூட்டல் A C பெருக்கல் C D. இதில் A C-ஐப் பொதுவாக வெளியே எடுத்தால் A C பெருக்கல் A D கூட்டல் C D கிடைக்கும். படத்தில் A D கூட்டல் C D என்பது முழு கர்ணம் A C ஆகும்! எனவே A B ஸ்கொயர் கூட்டல் B C ஸ்கொயர் சமம் A C ஸ்கொயர் என பிதாகரஸ் தேற்றம் நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "பிதாகரஸ் தேற்றத்தைக் கூறி நிறுவுவோம். செங்கோண முக்கோணம் A B C-யில் கோணம் B சமம் 90 டிகிரி எனில், A C ஸ்கொயர் சமம் A B ஸ்கொயர் கூட்டல் B C ஸ்கொயர் என நிரூபிக்க வேண்டும். இங்கே ஏன் கர்ணம் A C-க்கு செங்குத்துக்கோடு B D வரைகிறோம்? ஏனெனில் அது பெரிய முக்கோணத்தை A B C-க்கு வடிவொத்த இரு சிறிய செங்கோண முக்கோணங்களாகப் பிரிக்கும்! முதல் வடிவொத்த சோடியிலிருந்து A B ஸ்கொயர் சமம் A C பெருக்கல் A D-யும், இரண்டாவது சோடியிலிருந்து B C ஸ்கொயர் சமம் A C பெருக்கல் C D-யும் கிடைக்கும். இரண்டையும் கூட்டினால் A B ஸ்கொயர் கூட்டல் B C ஸ்கொயர் சமம் A C ஸ்கொயர் என நிறுவப்படும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          videoUrl: "https://youtu.be/_qDOEKHN2D8",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2023",
          examTag: "2023* (தேற்றம்)",
          isImportant: true,
          q: "பிதாகரஸ் தேற்றத்தைக் (Pythagoras Theorem) கூறி நிறுவுக.",
          diagramImg: "math_ch4_5m_q2_pythagoras.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: பிதாகரஸ் தேற்றம் நிரூபணம் (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>பிதாகரஸ் தேற்றம்:</b><br>
              <i>ஒரு செங்கோண முக்கோணத்தில் கர்ணத்தின் வர்க்கமானது மற்ற இரு பக்கங்களின் வர்க்கங்களின் கூடுதலுக்குச் சமம்.</i>
            </div>

            <b>கொடுக்கப்பட்டது:</b><br>
            செங்கோண முக்கோணம் ΔABC-ல் ∠B = 90°.<br><br>

            <b>நிரூபிக்க வேண்டியது:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              AC² = AB² + BC²
            </div><br>

            <b>அமைப்பு:</b><br>
            BD ⊥ AC வரைக.<br><br>

            <b>நிரூபணம்:</b><br>
            <table style="width:100%; border-collapse:collapse; margin:10px 0;">
              <thead>
                <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                  <th style="padding:8px 10px; width:8%;">படி</th>
                  <th style="padding:8px 10px; width:52%;">கூற்று</th>
                  <th style="padding:8px 10px; width:40%;">காரணம்</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">1.</td>
                  <td style="padding:8px 10px;">ΔADB மற்றும் ΔABC-ஐ ஒப்பிட:<br>• ∠ADB = ∠ABC = 90°<br>• ∠A பொதுக் கோணம்<br>⇒ <b>ΔADB ~ ΔABC</b></td>
                  <td style="padding:8px 10px; color:#475569;">AA வடிவொத்த விதி</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">2.</td>
                  <td style="padding:8px 10px;">AD / AB = AB / AC<br>குறுக்குப் பெருக்கல் செய்ய:<br><b>AB² = AC × AD</b></td>
                  <td style="padding:8px 10px; color:#475569;">ஒத்த பக்கங்களின் விகிதம் ---- (1)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">3.</td>
                  <td style="padding:8px 10px;">ΔBDC மற்றும் ΔABC-ஐ ஒப்பிட:<br>• ∠BDC = ∠ABC = 90°<br>• ∠C பொதுக் கோணம்<br>⇒ <b>ΔBDC ~ ΔABC</b></td>
                  <td style="padding:8px 10px; color:#475569;">AA வடிவொத்த விதி</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">4.</td>
                  <td style="padding:8px 10px;">CD / BC = BC / AC<br>குறுக்குப் பெருக்கல் செய்ய:<br><b>BC² = AC × CD</b></td>
                  <td style="padding:8px 10px; color:#475569;">ஒத்த பக்கங்களின் விகிதம் ---- (2)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">5.</td>
                  <td style="padding:8px 10px;">(1) மற்றும் (2)-ஐக் கூட்ட:<br>AB² + BC² = (AC × AD) + (AC × CD)<br>AB² + BC² = AC (AD + CD)</td>
                  <td style="padding:8px 10px; color:#475569;">AC-ஐப் பொதுவாக வெளியே எடுக்க</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; font-weight:700;">6.</td>
                  <td style="padding:8px 10px;">படத்திலிருந்து AD + CD = AC என்பதால்:<br>AB² + BC² = AC × AC<br><b style="color:#15803d; font-size:15px;">AC² = AB² + BC²</b></td>
                  <td style="padding:8px 10px; font-weight:700; color:#15803d;">தேற்றம் நிறுவப்பட்டது!</td>
                </tr>
              </tbody>
            </table>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ AC² = AB² + BC² (பிதாகரஸ் தேற்றம் வெற்றிகரமாக நிறுவப்பட்டது)
            </div>
          </div>`,
          ansTamil: "செங்கோண முக்கோணங்களின் வடிவொத்த தன்மை மூலம் AC² = AB² + BC² என நிறுவப்பட்டது."
        },

        {
          id: "m_tm_4_1_4",
          blackboard: {"title":"கோண இருசமவெட்டித் தேற்றம் • BD/DC = AB/AC","engTitle":"Angle Bisector Theorem • BD/DC = AB/AC","steps":[{"stepNum":1,"badge":"📌 படி 1: கூற்று, அமைப்பு & ஏன் CE ∥ AB?","badgeEn":"📌 Step 1: Statement, Diagram & Why Draw CE ∥ AB?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">கோண இருசமவெட்டித் தேற்றம் (ABT):</div><div class=\"bb-line\">முக்கோணத்தின் ஒரு கோணத்தின் உட்புற இருசமவெட்டி எதிர்பக்கத்தை மற்ற இரு பக்கங்களின் விகிதத்தில் உட்புறமாகப் பிரிக்கும்.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">• <b>நிரூபிக்க:</b> BD / DC = AB / AC</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>அமைப்பு:</b> C வழியே CE ∥ AB வரைந்து, AD-ஐ E வரை நீட்டவும்.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் CE ∥ AB?</b> இது ΔACE-ஐ இருசமபக்க முக்கோணமாக்கி AC = CE ஆக்கும், மேலும் ΔABD ~ ΔECD உருவாகும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Angle Bisector Theorem (ABT):</div><div class=\"bb-line\">The internal bisector of an angle divides the opposite side in the ratio of the sides containing the angle.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">• <b>To Prove:</b> BD / DC = AB / AC</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>Construction:</b> Draw CE ∥ AB and extend AD to meet it at E.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why CE ∥ AB?</b> It creates equal alternate angles so AC = CE, and forms similar triangles ΔABD ~ ΔECD!</div></div>","audioScriptEn":"Step 1. In triangle A B C, A D bisects angle A. We must prove B D by D C equals A B by A C. Why do we construct C E parallel to A B and extend A D to E? Because parallel lines give equal alternate angles, which lets us link side A C to segment C E and use similar triangles!","audioScriptTa":"படி 1. முக்கோணம் A B C-யில் கோணம் A-வின் இருசமவெட்டி A D. நாம் B D கீழ் D C சமம் A B கீழ் A C என நிரூபிக்க வேண்டும். இங்கே ஏன் A B-க்கு இணையாக C E வரைந்து A D-ஐ E வரை நீட்டுகிறோம்? ஏனெனில் இணைகோடுகளால் ஒன்றுவிட்ட கோணங்கள் சமமாகி A C-யும் C E-யும் சமமாகும், மேலும் வடிவொத்த முக்கோணங்களும் கிடைக்கும்!"},{"stepNum":2,"badge":"📐 படி 2: இருசமபக்க ΔACE மூலம் AC = CE எனக் காட்டுதல்","badgeEn":"📐 Step 2: Proving AC = CE in ΔACE","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">1. AB ∥ CE என்பதால்: <b>∠AEC = ∠BAE</b> (ஒன்றுவிட்ட உட்கோணங்கள்)</div><div class=\"bb-line\">2. AD கோண இருசமவெட்டி என்பதால்: <b>∠BAE = ∠CAE</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">⇒ <b>∠AEC = ∠CAE</b></div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">∴ ΔACE-ல் AC = CE (சம கோணங்களின் எதிர்ப்பக்கங்கள்)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">1. Since AB ∥ CE: <b>∠AEC = ∠BAE</b> (alternate interior angles)</div><div class=\"bb-line\">2. Since AD bisects ∠A: <b>∠BAE = ∠CAE</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">⇒ <b>∠AEC = ∠CAE</b></div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">∴ In ΔACE, AC = CE (sides opposite equal angles)</div></div>","audioScriptEn":"Step 2. Because A B is parallel to C E, alternate interior angles A E C and B A E are equal. Since A D bisects angle A, angle B A E equals angle C A E. So in triangle A C E, angles A E C and C A E are equal. Since sides opposite to equal angles are equal, we get A C equals C E.","audioScriptTa":"படி 2. A B இணை C E என்பதால் ஒன்றுவிட்ட உட்கோணங்கள் கோணம் A E C சமம் கோணம் B A E. மேலும் A D இருசமவெட்டி என்பதால் கோணம் B A E சமம் கோணம் C A E. ஆகவே கோணம் A E C சமம் கோணம் C A E. சம கோணங்களுக்கு எதிரேயுள்ள பக்கங்கள் சமம் என்பதால் A C சமம் C E ஆகும்."},{"stepNum":3,"badge":"⭐ படி 3: ΔABD ~ ΔECD & இறுதித் தீர்வு","badgeEn":"⭐ Step 3: ΔABD ~ ΔECD & Final Proof","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">ΔABD மற்றும் ΔECD-ல்:</div><div class=\"bb-line\">• ∠BAD = ∠CED (ஒன்றுவிட்ட கோணங்கள்) &nbsp;|&nbsp; ∠ADB = ∠EDC (குத்தெதிர்க் கோணங்கள்)</div><div class=\"bb-line\" style=\"color:#fde047;\">⇒ AA விதிப்படி <b>ΔABD ~ ΔECD</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">∴ BD / DC = AB / CE</div><div class=\"bb-line\">CE = AC எனப் பிரதியிட:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ BD / DC = AB / AC (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">In ΔABD and ΔECD:</div><div class=\"bb-line\">• ∠BAD = ∠CED (alternate angles) &nbsp;|&nbsp; ∠ADB = ∠EDC (vertically opposite)</div><div class=\"bb-line\" style=\"color:#fde047;\">⇒ By AA similarity, <b>ΔABD ~ ΔECD</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">∴ BD / DC = AB / CE</div><div class=\"bb-line\">Substituting CE = AC:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ BD / DC = AB / AC (Hence Proved!)</div></div>","audioScriptEn":"Step 3. Compare triangles A B D and E C D. Alternate angles B A D and C E D are equal, and vertically opposite angles at D are equal. So by A A similarity, triangle A B D is similar to triangle E C D. Hence B D by D C equals A B by C E. Replacing C E with A C gives B D by D C equals A B by A C. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. முக்கோணம் A B D மற்றும் E C D ஆகியவற்றில் ஒன்றுவிட்ட கோணங்கள் மற்றும் D-யில் உள்ள குத்தெதிர்க் கோணங்கள் சமம். எனவே A A விதிப்படி அவை வடிவொத்தவை. ஆகவே B D கீழ் D C சமம் A B கீழ் C E. இதில் C E-க்குப் பதிலாக A C எனப் பிரதியிட B D கீழ் D C சமம் A B கீழ் A C எனத் தேற்றம் நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "கோண இருசமவெட்டித் தேற்றத்தைக் கூறி நிறுவுவோம். முக்கோணம் A B C-யில் கோணம் A-வின் உட்புற இருசமவெட்டி A D ஆனது B C-ஐ D-யில் சந்திக்கிறது. B D கீழ் D C சமம் A B கீழ் A C என நிரூபிக்க வேண்டும். இங்கே ஏன் A B-க்கு இணையாக C வழியே C E என்ற கோடு வரைந்து A D-ஐ E வரை நீட்டுகிறோம்? ஏனெனில் இணைகோடுகளின் ஒன்றுவிட்ட கோணங்கள் சமமாவதால் முக்கோணம் A C E இருசமபக்க முக்கோணமாகி A C சமம் C E ஆகும், மேலும் A A விதிப்படி முக்கோணம் A B D மற்றும் E C D வடிவொத்தவையாகும்! எனவே B D கீழ் D C சமம் A B கீழ் C E-ல் C E-க்குப் பதிலாக A C எனப் பிரதியிட B D கீழ் D C சமம் A B கீழ் A C என நிறுவப்படும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          videoUrl: "https://youtu.be/FcVbNmC7NlA",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2023",
          examTag: "முக்கிய 5M தேற்றம்",
          isImportant: true,
          q: "கோண இருசமவெட்டித் தேற்றத்தைக் (Angle Bisector Theorem) கூறி நிறுவுக.",
          diagramImg: "math_ch4_5m_q3_abt.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: கோண இருசமவெட்டித் தேற்றம் நிரூபணம் (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>கோண இருசமவெட்டித் தேற்றம் (ABT):</b><br>
              <i>ஒரு முக்கோணத்தின் ஒரு கோணத்தின் உட்புற இருசமவெட்டியானது, அக்கோணத்தை அடக்கிய பக்கங்களின் விகிதத்தில் எதிர்பக்கத்தை உட்புறமாகப் பிரிக்கும்.</i>
            </div>

            <b>கொடுக்கப்பட்டது:</b><br>
            ΔABC-ல் ∠A-ன் உட்புற இருசமவெட்டி AD ஆனது எதிர்பக்கம் BC-ஐ D-யில் சந்திக்கிறது.<br><br>

            <b>நிரூபிக்க வேண்டியது:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              BD / DC = AB / AC
            </div><br>

            <b>அமைப்பு:</b><br>
            C வழியே AB-க்கு இணையாக ஒரு கோடு வரைக. AD-ஐ நீட்டி அக்கோட்டை E-ல் சந்திக்கச் செய்க.<br><br>

            <b>நிரூபணம்:</b><br>
            <table style="width:100%; border-collapse:collapse; margin:10px 0;">
              <thead>
                <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                  <th style="padding:8px 10px; width:8%;">எண்</th>
                  <th style="padding:8px 10px; width:52%;">கூற்று</th>
                  <th style="padding:8px 10px; width:40%;">காரணம்</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">1.</td>
                  <td style="padding:8px 10px;">AB || CE மற்றும் AE குறுக்குவெட்டி என்பதால்:<br><b>∠AEC = ∠BAE</b></td>
                  <td style="padding:8px 10px; color:#475569;">ஒன்றுவிட்ட உட்கோணங்கள் சமம் ---- (1)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">2.</td>
                  <td style="padding:8px 10px;">AD ஆனது ∠BAC-ன் இருசமவெட்டி என்பதால்:<br><b>∠BAE = ∠CAE</b></td>
                  <td style="padding:8px 10px; color:#475569;">கொடுக்கப்பட்டது ---- (2)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">3.</td>
                  <td style="padding:8px 10px;">(1) மற்றும் (2)-லிருந்து:<br>∠AEC = ∠CAE<br>⇒ <b>AC = CE</b></td>
                  <td style="padding:8px 10px; color:#475569;">ΔACE-ல் சமமான கோணங்களுக்கு எதிரேயுள்ள பக்கங்கள் சமம் ---- (3)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">4.</td>
                  <td style="padding:8px 10px;">ΔABD மற்றும் ΔECD-ஐ ஒப்பிட:<br>• ∠BAD = ∠CED (ஒன்றுவிட்ட கோணங்கள்)<br>• ∠ADB = ∠EDC (குத்தெதிர்க் கோணங்கள்)<br>⇒ <b>ΔABD ~ ΔECD</b></td>
                  <td style="padding:8px 10px; color:#475569;">AA வடிவொத்த விதி</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">5.</td>
                  <td style="padding:8px 10px;">BD / DC = AB / CE</td>
                  <td style="padding:8px 10px; color:#475569;">வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்களின் விகிதம் சமம்</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; font-weight:700;">6.</td>
                  <td style="padding:8px 10px;">CE = AC எனப் பிரதியிட:<br><b style="color:#15803d; font-size:15px;">BD / DC = AB / AC</b></td>
                  <td style="padding:8px 10px; font-weight:700; color:#15803d;">தேற்றம் நிறுவப்பட்டது!</td>
                </tr>
              </tbody>
            </table>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ BD / DC = AB / AC (கோண இருசமவெட்டித் தேற்றம் நிறுவப்பட்டது)
            </div>
          </div>`,
          ansTamil: "கோண இருசமவெட்டித் தேற்றப்படி BD/DC = AB/AC என்பது அமைப்பு மற்றும் வடிவொத்த முக்கோணங்கள் மூலம் நிறுவப்பட்டது."
        },

        {
          id: "m_tm_4_1_5",
          blackboard: {"title":"நடுக்கோடுகள் ஒரு புள்ளியில் சந்தித்தல் • சீவாஸின் தேற்றம்","engTitle":"Concurrency of Medians • Ceva's Theorem","steps":[{"stepNum":1,"badge":"📌 படி 1: கொடுக்கப்பட்டது & ஏன் சீவாஸின் தேற்றம்?","badgeEn":"📌 Step 1: Diagram, Given & Why Ceva's Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>கொடுக்கப்பட்டது:</b> ΔABC-ல் D, E, F என்பன முறையே BC, CA, AB-யின் நடுப்புள்ளிகள்; AD, BE, CF நடுக்கோடுகள்.</div><div class=\"bb-line\" style=\"color:#fde047; margin-top:6px;\">• <b>நிரூபிக்க:</b> AD, BE, CF ஒரு புள்ளி வழிச் செல்பவை.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் சீவாஸின் தேற்றத்தின் மறுதலை?</b> முக்கோண உச்சிகளிலிருந்து வரையும் 3 கோடுகள் ஒரு புள்ளியில் சந்திக்கின்றனவா எனச் சோதிக்க பக்க விகிதங்களின் பெருக்கற்பலன் 1 என்பதைக் காட்ட இதுவே நேரடித் தேற்றம்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>Given:</b> In ΔABC, D, E, F are midpoints of BC, CA, AB; AD, BE, CF are medians.</div><div class=\"bb-line\" style=\"color:#fde047; margin-top:6px;\">• <b>To Prove:</b> Medians AD, BE, CF are concurrent.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Converse of Ceva's Theorem?</b> Whenever we must prove 3 lines from vertices meet at one point, checking if the product of side ratios equals 1 proves concurrency directly!</div></div>","audioScriptEn":"Step 1. D, E, and F are midpoints of sides B C, C A, and A B, making A D, B E, and C F the three medians. Why do we pick the Converse of Ceva's Theorem here? Because whenever we need to prove that three lines from the vertices meet at a single point, Ceva's Theorem lets us test it simply by multiplying the three side-segment ratios!","audioScriptTa":"படி 1. D, E, F என்பன பக்கங்கள் B C, C A, A B-யின் நடுப்புள்ளிகள். எனவே A D, B E, C F நடுக்கோடுகள் ஆகும். இங்கே ஏன் சீவாஸின் தேற்றத்தின் மறுதலையைத் தேர்ந்தெடுக்கிறோம்? ஏனெனில் உச்சிகளிலிருந்து வரையும் 3 கோடுகள் ஒரே புள்ளியில் சந்திக்கின்றனவா என்பதைப் பக்கப் பிரிவு விகிதங்களின் பெருக்கற்பலன் 1 எனக் காட்டுவதன் மூலம் நேரடியாக நிரூபிக்க முடியும்!"},{"stepNum":2,"badge":"➗ படி 2: நடுப்புள்ளி விகிதங்கள் காணுதல்","badgeEn":"➗ Step 2: Segment Ratios from Midpoints","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">• D என்பது BC-ன் நடுப்புள்ளி ⇒ BD = DC ⇒ <b>BD / DC = 1</b> ---- (1)</div><div class=\"bb-line\">• E என்பது CA-ன் நடுப்புள்ளி ⇒ CE = EA ⇒ <b>CE / EA = 1</b> ---- (2)</div><div class=\"bb-line\">• F என்பது AB-ன் நடுப்புள்ளி ⇒ AF = FB ⇒ <b>AF / FB = 1</b> ---- (3)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">• D is midpoint of BC ⇒ BD = DC ⇒ <b>BD / DC = 1</b> ---- (1)</div><div class=\"bb-line\">• E is midpoint of CA ⇒ CE = EA ⇒ <b>CE / EA = 1</b> ---- (2)</div><div class=\"bb-line\">• F is midpoint of AB ⇒ AF = FB ⇒ <b>AF / FB = 1</b> ---- (3)</div></div>","audioScriptEn":"Step 2. Since D is the midpoint of B C, B D equals D C, so B D by D C equals 1. Similarly, E is the midpoint of C A, so C E by E A equals 1. And F is the midpoint of A B, so A F by F B equals 1.","audioScriptTa":"படி 2. D நடுப்புள்ளி என்பதால் B D சமம் D C, எனவே B D கீழ் D C சமம் 1. அதேபோல் E நடுப்புள்ளி என்பதால் C E கீழ் E A சமம் 1. F நடுப்புள்ளி என்பதால் A F கீழ் F B சமம் 1 ஆகும்."},{"stepNum":3,"badge":"⭐ படி 3: விகிதப் பெருக்கல் & முடிவு","badgeEn":"⭐ Step 3: Multiply Ratios & Conclusion","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">(1), (2), (3)-ஐப் பெருக்க:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:6px 0;\">(BD / DC) × (CE / EA) × (AF / FB) = 1 × 1 × 1 = 1</div><div class=\"bb-line\">(ஆயத்தொலை முறையில் பொதுப் புள்ளி: G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3))</div><div class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:10px;\">∴ நடுக்கோடுகள் AD, BE, CF ஒரு புள்ளியில் சந்திக்கின்றன (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Multiplying (1), (2), and (3):</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:6px 0;\">(BD / DC) × (CE / EA) × (AF / FB) = 1 × 1 × 1 = 1</div><div class=\"bb-line\">(Coordinate check: all meet at centroid G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3))</div><div class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:10px;\">∴ By Converse of Ceva's Theorem, Medians are Concurrent!</div></div>","audioScriptEn":"Step 3. Multiply all three ratios together: B D by D C times C E by E A times A F by F B equals 1 times 1 times 1, which equals 1. Since the product is 1, by the Converse of Ceva's Theorem, the medians A D, B E, and C F are concurrent at the centroid G! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. இம்மூன்று விகிதங்களையும் பெருக்கினால் 1 பெருக்கல் 1 பெருக்கல் 1 சமம் 1 எனக் கிடைக்கிறது. பெருக்கற்பலன் 1 என்பதால் சீவாஸின் தேற்றத்தின் மறுதலைப்படி மூன்று நடுக்கோடுகளும் நடுக்கோட்டு மையம் G-ல் ஒரு புள்ளியில் சந்திக்கின்றன என்பது நிரூபிக்கப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "ஒரு முக்கோணத்தின் மூன்று நடுக்கோடுகள் ஒரு புள்ளி வழிச் செல்லும் என நிறுவுவோம். நடுக்கோடு என்றால் உச்சியையும் எதிர்பக்கத்தின் நடுப்புள்ளியையும் இணைக்கும் கோடு. மூன்று கோடுகள் ஒரே புள்ளியில் சந்திக்கின்றன என்பதை நிரூபிக்க எந்தத் தேற்றத்தை ஏன் பயன்படுத்த வேண்டும்? நாம் சீவாஸின் தேற்றத்தின் மறுதலையைப் பயன்படுத்துகிறோம், ஏனெனில் பக்கப் பிரிவுகளின் விகிதப் பெருக்கற்பலன் 1 எனில் அக்கோடுகள் ஒரு புள்ளி வழிச் செல்லும் என அது உறுதி செய்கிறது! படி 1: D, E, F நடுப்புள்ளிகள் என்பதால் B D சமம் D C, C E சமம் E A, A F சமம் F B. படி 2: எனவே B D கீழ் D C, C E கீழ் E A, A F கீழ் F B ஆகிய மூன்று விகிதங்களும் தனித்தனியே 1 ஆகும். படி 3: மூன்றையும் பெருக்கினால் 1 பெருக்கல் 1 பெருக்கல் 1 சமம் 1 கிடைக்கும். சீவாஸின் தேற்றத்தின் மறுதலைப்படி மூன்று நடுக்கோடுகளும் நடுக்கோட்டு மையம் G-ல் ஒரு புள்ளியில் சந்திக்கின்றன! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2024",
          examTag: "அரசுத் தேர்வு 5M",
          isImportant: true,
          q: "ஒரு முக்கோணத்தின் நடுக்கோடுகள் ஒரு புள்ளி வழிச் செல்லும் (ஒரு புள்ளியில் சந்திக்கும்) என நிறுவுக.",
          diagramImg: "math_ch4_5m_q4_medians.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: முக்கோணத்தின் நடுக்கோடுகள் ஒரு புள்ளியில் சந்திக்கும் நிரூபணம் (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>கூற்று:</b><br>
              <i>ஒரு முக்கோணத்தின் மூன்று நடுக்கோடுகளும் ஒரே புள்ளியில் சந்திக்கும் (அப்புள்ளி நடுக்கோட்டு மையம் எனப்படும்).</i>
            </div>

            <b>கொடுக்கப்பட்டது:</b><br>
            ΔABC-ல் D, E மற்றும் F என்பன முறையே பக்கங்கள் BC, CA மற்றும் AB ஆகியவற்றின் நடுப்புள்ளிகள் ஆகும்.<br>
            AD, BE மற்றும் CF என்பன முக்கோணத்தின் நடுக்கோடுகள் ஆகும்.<br><br>

            <b>நிரூபிக்க வேண்டியது:</b><br>
            நடுக்கோடுகள் AD, BE மற்றும் CF ஆகியவை ஒரு புள்ளி வழிச் செல்பவை.<br><br>

            <b>முறை 1: சீவாஸின் தேற்றத்தின் மறுதலை மூலம் (வடிவியல் முறை):</b><br>
            <div style="margin:6px 0 6px 12px; line-height:1.9;">
              • D என்பது BC-ன் நடுப்புள்ளி என்பதால்: <b>BD = DC</b> ⇒ <b>BD / DC = 1</b> ---- (1)<br>
              • E என்பது CA-ன் நடுப்புள்ளி என்பதால்: <b>CE = EA</b> ⇒ <b>CE / EA = 1</b> ---- (2)<br>
              • F என்பது AB-ன் நடுப்புள்ளி என்பதால்: <b>AF = FB</b> ⇒ <b>AF / FB = 1</b> ---- (3)<br><br>
              சமன்பாடுகள் (1), (2) மற்றும் (3)-ஐப் பெருக்க:<br>
              <div style="margin:6px 0 6px 18px; font-weight:700; color:#1d4ed8; font-size:15px;">
                (BD / DC) × (CE / EA) × (AF / FB) = 1 × 1 × 1 = 1
              </div><br>
              சீவாஸின் தேற்றத்தின் மறுதலைப்படி, AD, BE மற்றும் CF என்ற நடுக்கோடுகள் <b>ஒரு புள்ளி வழிச் செல்பவை</b> ஆகும்!
            </div><br>

            <b>முறை 2: ஆயத்தொலை வடிவியல் முறை (கரும்பலகைத் தீர்வு):</b><br>
            <div style="margin:6px 0 6px 12px; line-height:1.9;">
              உச்சிகள் A(x₁, y₁), B(x₂, y₂), C(x₃, y₃) என்க.<br>
              பக்கங்களின் நடுப்புள்ளிகள் D((x₂+x₃)/2, (y₂+y₃)/2), E((x₁+x₃)/2, (y₁+y₃)/2), F((x₁+x₂)/2, (y₁+y₂)/2).<br>
              நடுக்கோடுகளை 2 : 1 என்ற விகிதத்தில் உட்புறமாகப் பிரிக்கும் புள்ளி:<br>
              <div style="margin:6px 0 6px 18px; font-weight:700; color:#15803d; font-size:15px;">
                G = ((x₁ + x₂ + x₃) / 3, (y₁ + y₂ + y₃) / 3)
              </div><br>
              மூன்று நடுக்கோடுகளும் ஒரே பொதுவான புள்ளி G வழியே செல்வதால், அவை ஒரு புள்ளியில் சந்திப்பவை ஆகும்.
            </div>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ நடுக்கோடுகள் AD, BE, CF ஆகியவை நடுக்கோட்டு மையம் G-ல் ஒரு புள்ளியில் சந்திக்கின்றன. (நிரூபிக்கப்பட்டது!)
            </div>
          </div>`,
          ansTamil: "சீவாஸின் தேற்றத்தின் பெருக்கற்பலன் 1 என அமைவதால் நடுக்கோடுகள் ஒரு புள்ளி வழிச் செல்வது நிறுவப்பட்டது."
        },

        {
          id: "m_tm_4_2_4",
          blackboard: {"title":"செங்கோண முக்கோணப் பக்கங்கள் • x, 2x+4, 2x+6","engTitle":"Right Triangle Sides • x, 2x+4, 2x+6","steps":[{"stepNum":1,"badge":"📌 படி 1: பக்கங்களைக் குறித்தல் & ஏன் பிதாகரஸ் தேற்றம்?","badgeEn":"📌 Step 1: Assign Variables & Why Pythagoras Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• சிறிய பக்கம் = <b>x மீ</b></div><div class=\"bb-line\">• கர்ணம் = <b>(2x + 6) மீ</b> &nbsp;|&nbsp; மூன்றாவது பக்கம் = (2x + 6) − 2 = <b>(2x + 4) மீ</b></div><div class=\"bb-line\" style=\"margin-top:8px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் பிதாகரஸ் தேற்றம்?</b> இது ஒரு செங்கோண முக்கோணம், மேலும் மூன்று பக்கங்களும் x வடிவில் உள்ளதால் அவற்றைச் சமன்படுத்த AC² = AB² + BC² பயன்படுத்துகிறோம்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Shortest side = <b>x m</b></div><div class=\"bb-line\">• Hypotenuse = <b>(2x + 6) m</b> &nbsp;|&nbsp; Third side = (2x + 6) − 2 = <b>(2x + 4) m</b></div><div class=\"bb-line\" style=\"margin-top:8px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras Theorem?</b> Because the triangle is right-angled and all three sides are in terms of x, giving one equation to solve for x!</div></div>","audioScriptEn":"Step 1. Let the shortest side be x metres. Twice x plus 6 gives the hypotenuse 2x plus 6, and 2 less than that gives the third side 2x plus 4. Why do we apply Pythagoras Theorem here? Because it is a right-angled triangle and relating the three sides via Hypotenuse squared equals sum of squares of the other two sides gives us an equation to solve for x!","audioScriptTa":"படி 1. சிறிய பக்கம் x மீட்டர் என்க. அதன் இருமடங்கை விட 6 அதிகம் என்பதால் கர்ணம் 2x கூட்டல் 6. கர்ணத்தை விட 2 குறைவு என்பதால் மூன்றாவது பக்கம் 2x கூட்டல் 4. இங்கே ஏன் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்? ஏனெனில் செங்கோண முக்கோணத்தின் மூன்று பக்கங்களையும் ஒரே சமன்பாட்டில் இணைத்து x-ன் மதிப்பைக் காண இதுவே சரியான தேற்றம்!"},{"stepNum":2,"badge":"✏️ படி 2: இருபடிச் சமன்பாடு அமைத்தல்","badgeEn":"✏️ Step 2: Form & Simplify Quadratic Equation","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">பிதாகரஸ் தேற்றப்படி: <b>x² + (2x + 4)² = (2x + 6)²</b></div><div class=\"bb-line\">x² + (4x² + 16x + 16) = 4x² + 24x + 36</div><div class=\"bb-line\">இருபுறமும் 4x²-ஐ நீக்க: x² + 16x + 16 = 24x + 36</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">x² − 8x − 20 = 0</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">By Pythagoras Theorem: <b>x² + (2x + 4)² = (2x + 6)²</b></div><div class=\"bb-line\">x² + (4x² + 16x + 16) = 4x² + 24x + 36</div><div class=\"bb-line\">Cancel 4x² on both sides: x² + 16x + 16 = 24x + 36</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">x² − 8x − 20 = 0</div></div>","audioScriptEn":"Step 2. Apply Pythagoras Theorem: x squared plus 2x plus 4 whole squared equals 2x plus 6 whole squared. Expand using a plus b whole squared: x squared plus 4x squared plus 16x plus 16 equals 4x squared plus 24x plus 36. Cancel 4x squared from both sides and bring terms to the left to get x squared minus 8x minus 20 equals 0.","audioScriptTa":"படி 2. பிதாகரஸ் தேற்றப்படி x ஸ்கொயர் கூட்டல் 2x கூட்டல் 4 முழுவதின் வர்க்கம் சமம் 2x கூட்டல் 6 முழுவதின் வர்க்கம். விரிவுபடுத்தி இருபுறமும் உள்ள 4x ஸ்கொயரை நீக்கிச் சுருக்கினால், x ஸ்கொயர் கழித்தல் 8x கழித்தல் 20 சமம் 0 என்ற இருபடிச் சமன்பாடு கிடைக்கிறது."},{"stepNum":3,"badge":"⭐ படி 3: காரணிப்படுத்துதல் & பக்கங்கள் காணுதல்","badgeEn":"⭐ Step 3: Factorise & Verify All Three Sides","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">(x − 10)(x + 2) = 0 ⇒ <b>x = 10</b> (x = −2 நீளமாக இருக்காது)</div><div class=\"bb-line\" style=\"margin-top:6px;\">• சிறிய பக்கம் = <b>10 மீ</b> | மூன்றாவது பக்கம் = 2(10)+4 = <b>24 மீ</b> | கர்ணம் = 2(10)+6 = <b>26 மீ</b></div><div class=\"bb-line\" style=\"color:#fde047; font-size:13.5px;\">✔ சரிபார்ப்பு: 10² + 24² = 100 + 576 = 676 = 26²</div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">விடை: 10 மீ, 24 மீ, 26 மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">(x − 10)(x + 2) = 0 ⇒ <b>x = 10</b> (reject x = −2 since length > 0)</div><div class=\"bb-line\" style=\"margin-top:6px;\">• Shortest = <b>10 m</b> | Third side = 2(10)+4 = <b>24 m</b> | Hypotenuse = 2(10)+6 = <b>26 m</b></div><div class=\"bb-line\" style=\"color:#fde047; font-size:13.5px;\">✔ Check: 10² + 24² = 100 + 576 = 676 = 26²</div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Answer: 10 m, 24 m, and 26 m</div></div>","audioScriptEn":"Step 3. Factorise x squared minus 8x minus 20 equals 0: we need two numbers whose product is minus 20 and sum is minus 8, which are minus 10 and plus 2. So x equals 10 or x equals minus 2. Reject minus 2 because a side length cannot be negative. Therefore, shortest side equals 10 metres, third side equals 24 metres, and hypotenuse equals 26 metres. Notice 10 squared plus 24 squared equals 676 equals 26 squared! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. x ஸ்கொயர் கழித்தல் 8x கழித்தல் 20 சமம் 0 என்பதைக் காரணிப்படுத்தினால் x கழித்தல் 10 பெருக்கல் x கூட்டல் 2 சமம் 0. எனவே x சமம் 10 அல்லது x சமம் மைனஸ் 2. பக்க நீளம் எதிரெண்ணாக இருக்க முடியாது என்பதால் x சமம் 10 மீட்டர். ஆகவே சிறிய பக்கம் 10 மீட்டர், மூன்றாவது பக்கம் 24 மீட்டர், கர்ணம் 26 மீட்டர் ஆகும். 10 ஸ்கொயர் கூட்டல் 24 ஸ்கொயர் சமம் 676 சமம் 26 ஸ்கொயர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "இந்தச் செங்கோண முக்கோணக் கணக்கைத் தீர்ப்போம். சிறிய பக்கம் x மீட்டர் என்க. கர்ணம் சிறிய பக்கத்தின் இருமடங்கை விட 6 மீட்டர் அதிகம் என்பதால் கர்ணம் சமம் 2x கூட்டல் 6. மூன்றாவது பக்கம் கர்ணத்தை விட 2 மீட்டர் குறைவு என்பதால் 2x கூட்டல் 4 ஆகும். செங்கோண முக்கோணத்தின் மூன்று பக்கங்களையும் இணைக்கும் தேற்றம் எது? பிதாகரஸ் தேற்றம்! அதன்படி x ஸ்கொயர் கூட்டல் 2x கூட்டல் 4 முழுவதின் வர்க்கம் சமம் 2x கூட்டல் 6 முழுவதின் வர்க்கம். இதனைச் சுருக்கினால் x ஸ்கொயர் கழித்தல் 8x கழித்தல் 20 சமம் 0 என்ற இருபடிச் சமன்பாடு கிடைக்கும். காரணிப்படுத்தினால் x சமம் 10 அல்லது x சமம் மைனஸ் 2. நீளம் எதிரெண்ணாக இருக்க முடியாது என்பதால் x சமம் 10 மீட்டர். எனவே பக்கங்கள் 10 மீட்டர், 24 மீட்டர் மற்றும் 26 மீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          videoUrl: "https://youtu.be/4zGDE_n8U1k",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2024",
          examTag: "அரசு மாதிரி 5M",
          isImportant: true,
          q: "ஒரு செங்கோண முக்கோணத்தின் கர்ணமானது அதன் சிறிய பக்கத்தின் இருமடங்கை விட 6 மீ அதிகம். மூன்றாவது பக்கமானது கர்ணத்தை விட 2 மீ குறைவு எனில், முக்கோணத்தின் மூன்று பக்கங்களையும் காண்க.",
          diagramImg: "math_ch4_5m_q5_rt_triangle.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: செங்கோண முக்கோணப் பக்கங்கள் (கர்ணம் 2x+6, பக்கங்கள் x, 2x+4) (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு முறை:</b><br>
            • சிறிய பக்கம் = <b>x மீ</b> என்க.<br>
            • கர்ணம் = <b>(2x + 6) மீ</b><br>
            • மூன்றாவது பக்கம் = (2x + 6) - 2 = <b>(2x + 4) மீ</b><br><br>

            <b>பிதாகரஸ் தேற்றப்படி:</b><br>
            x² + (2x + 4)² = (2x + 6)²<br>
            x² + (4x² + 16x + 16) = 4x² + 24x + 36<br><br>

            <b>இருபடிச் சமன்பாட்டைச் சுருக்குதல்:</b><br>
            x² + 16x + 16 = 24x + 36<br>
            x² - 8x - 20 = 0<br><br>

            <b>காரணிப்படுத்துதல்:</b><br>
            (x - 10)(x + 2) = 0<br>
            x = 10 அல்லது x = -2<br>
            நீளம் எதிரெண்ணாக இருக்க முடியாது என்பதால் x = -2 நிராகரிக்கப்படுகிறது.<br>
            எனவே, <b>x = 10 மீ</b>.<br><br>

            <b>முக்கோணத்தின் மூன்று பக்கங்கள்:</b><br>
            1. சிறிய பக்கம் = x = <b>10 மீ</b><br>
            2. மூன்றாவது பக்கம் = 2(10) + 4 = <b>24 மீ</b><br>
            3. கர்ணம் = 2(10) + 6 = <b>26 மீ</b><br><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              விடை: முக்கோணத்தின் பக்கங்கள் 10 மீ, 24 மீ மற்றும் 26 மீ ஆகும்.
            </div>
          </div>`,
          ansTamil: "இருபடிச் சமன்பாடு x² - 8x - 20 = 0-ஐத் தீர்ப்பதன் மூலம் பக்கங்கள் 10 மீ, 24 மீ, 26 மீ பெறப்படுகின்றன."
        },

        {
          id: "m_tm_4_2_5",
          blackboard: {"title":"வட்டம் & தொடுகோடு • PA = 3.75 செ.மீ","engTitle":"Circle & Tangent Length • PA = 3.75 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: நாண் பண்பு & ஏன் இரு முறைகள்?","badgeEn":"📌 Step 1: Diagram, Chord Bisector & Strategy","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ஆரம் OA = <b>5 செ.மீ</b> | நாண் AB = <b>6 செ.மீ</b></div><div class=\"bb-line\">• OP ஆனது நாண் AB-யின் மையக்குத்துக் கோடு (M நடுப்புள்ளி)</div><div class=\"bb-line\" style=\"color:#fde047;\">⇒ <b>AM = 6 / 2 = 3 செ.மீ</b> மற்றும் <b>∠OMA = 90°</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>உத்தி:</b> முதலில் ΔOAM-ல் பிதாகரஸ் தேற்றத்தால் OM காண்போம்; பிறகு OP தெரியாததால் வடிவொத்த முக்கோணங்களால் PA காண்போம்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Radius OA = <b>5 cm</b> | Chord AB = <b>6 cm</b></div><div class=\"bb-line\">• OP is the perpendicular bisector of chord AB at midpoint M</div><div class=\"bb-line\" style=\"color:#fde047;\">⇒ <b>AM = 6 / 2 = 3 cm</b> and <b>∠OMA = 90°</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Strategy:</b> First find OM via Pythagoras in ΔOAM; then since OP is unknown, use Similar Triangles to find PA!</div></div>","audioScriptEn":"Step 1. Radius O A is 5 cm and chord A B is 6 cm. Notice why we draw O P through midpoint M of A B: the line joining the centre to external point P is always the perpendicular bisector of chord A B. So A M is half of 6, which is 3 cm, and angle O M A is 90 degrees.","audioScriptTa":"படி 1. ஆரம் O A சமம் 5 சென்டிமீட்டர், நாண் A B சமம் 6 சென்டிமீட்டர். மையம் O-வையும் வெளிப்புள்ளி P-யையும் இணைக்கும் கோடு OP நாண் A B-க்கு மையக்குத்துக்கோடு என்பதால் M நடுப்புள்ளி ஆகும். எனவே A M சமம் 3 சென்டிமீட்டர் மற்றும் கோணம் O M A சமம் 90 டிகிரி."},{"stepNum":2,"badge":"📐 படி 2: ΔOAM-ல் OM காணுதல் (பிதாகரஸ்)","badgeEn":"📐 Step 2: Find OM using Pythagoras Theorem","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">செங்கோண ΔOAM-ல் (∠OMA = 90°):</div><div class=\"bb-line\">OM² = OA² − AM² = 5² − 3² = 25 − 9 = 16</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">OM = √16 = 4 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">In right ΔOAM (∠OMA = 90°):</div><div class=\"bb-line\">OM² = OA² − AM² = 5² − 3² = 25 − 9 = 16</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">OM = √16 = 4 cm</div></div>","audioScriptEn":"Step 2. In right triangle O M A, we know hypotenuse O A is 5 cm and side A M is 3 cm. Applying Pythagoras Theorem gives O M equals square root of 5 squared minus 3 squared, which is square root of 25 minus 9 equals square root of 16 equals 4 cm.","audioScriptTa":"படி 2. செங்கோண முக்கோணம் O M A-யில் கர்ணம் O A சமம் 5, பக்கம் A M சமம் 3. பிதாகரஸ் தேற்றப்படி O M சமம் ரூட் 5 ஸ்கொயர் கழித்தல் 3 ஸ்கொயர் சமம் ரூட் 16 சமம் 4 சென்டிமீட்டர் ஆகும்."},{"stepNum":3,"badge":"⭐ படி 3: வடிவொத்த விதியால் PA காணுதல்","badgeEn":"⭐ Step 3: Find PA using Similar Triangles","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">தொடுபுள்ளி ஆரம் செங்குத்து என்பதால் <b>∠OAP = 90°</b></div><div class=\"bb-line\">செங்கோண முக்கோணங்கள் <b>ΔAMP ~ ΔOMA</b> (AA விதி)</div><div class=\"bb-line\" style=\"margin-top:6px; color:#fde047; font-weight:800;\">PA / OA = AM / OM &nbsp;⇒&nbsp; PA / 5 = 3 / 4</div><div class=\"bb-line\">PA = (5 × 3) / 4 = 15 / 4 = <b>3.75 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">விடை: தொடுகோடு PA = 3.75 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Radius ⊥ Tangent at contact point A ⇒ <b>∠OAP = 90°</b></div><div class=\"bb-line\">By AA similarity: <b>ΔAMP ~ ΔOMA</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#fde047; font-weight:800;\">PA / OA = AM / OM &nbsp;⇒&nbsp; PA / 5 = 3 / 4</div><div class=\"bb-line\">PA = (5 × 3) / 4 = 15 / 4 = <b>3.75 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Answer: Tangent PA = 3.75 cm</div></div>","audioScriptEn":"Step 3. Why do we switch to similar triangles now? Because radius O A is perpendicular to tangent P A, giving angle O A P equals 90 degrees, so right triangle A M P is similar to right triangle O M A. Taking corresponding sides: P A by O A equals A M by O M. Substituting gives P A by 5 equals 3 by 4. So P A equals 15 by 4, which is 3.75 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. ஆரம் O A தொடுகோட்டிற்குச் செங்குத்து என்பதால் கோணம் O A P சமம் 90 டிகிரி. எனவே செங்கோண முக்கோணங்கள் A M P மற்றும் O M A வடிவொத்தவை. ஒத்த பக்கங்களின் விகிதப்படி P A கீழ் O A சமம் A M கீழ் O M. அதாவது P A கீழ் 5 சமம் 3 கீழ் 4. குறுக்குப் பெருக்கினால் P A சமம் 15 கீழ் 4 சமம் 3.75 சென்டிமீட்டர் கிடைக்கும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "5 சென்டிமீட்டர் ஆரமுள்ள வட்டத்தில் 6 சென்டிமீட்டர் நீளமுள்ள நாண் A B உள்ளது எனில் தொடுகோடு P A-யின் நீளம் காண்போம். படி 1: O P என்ற கோடு நாண் A B-க்கு மையக்குத்துக்கோடு என்பதால் M என்பது நடுப்புள்ளி, எனவே A M சமம் 3 சென்டிமீட்டர் மற்றும் கோணம் O M A சமம் 90 டிகிரி. படி 2: செங்கோண முக்கோணம் O M A-யில் பிதாகரஸ் தேற்றப்படி O M சமம் ரூட் 5 ஸ்கொயர் கழித்தல் 3 ஸ்கொயர் சமம் 4 சென்டிமீட்டர். படி 3: அடுத்து ஏன் வடிவொத்த முக்கோண விகிதத்தைப் பயன்படுத்துகிறோம்? ஏனெனில் O P-யின் நீளம் நமக்குத் தெரியாது! தொடுபுள்ளி ஆரம் செங்குத்து என்பதால் கோணம் O A P சமம் 90 டிகிரி, ஆகவே முக்கோணம் A M P மற்றும் முக்கோணம் O M A வடிவொத்தவை. எனவே P A கீழ் O A சமம் A M கீழ் O M. மதிப்பிட P A சமம் 15 கீழ் 4 சமம் 3.75 சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2023",
          examTag: "வடிவியல் 5M",
          isImportant: true,
          q: "5 செ.மீ ஆரமுள்ள வட்டத்தில் 6 செ.மீ நீளமுள்ள நாண் AB உள்ளது. A மற்றும் B வழியே செல்லும் தொடுகோடுகள் P-ல் சந்திக்கின்றன எனில், தொடுகோடு PA-ன் நீளம் காண்க.",
          diagramImg: "math_ch4_5m_q6_circle_tangent.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: வட்டம் மற்றும் தொடுகோடு PA நீளம் காணுதல் (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்டவை:</b><br>
            • வட்டத்தின் ஆரம் r = OA = 5 செ.மீ<br>
            • நாண் AB = 6 செ.மீ<br>
            • மையம் O மற்றும் P-ஐ இணைக்கும் கோடு OP ஆனது AB-க்கு மையக்குத்துக் கோடாகும்.<br>
            • எனவே, M என்பது AB-ன் நடுப்புள்ளி ⇒ <b>AM = 6 / 2 = 3 செ.மீ</b>.<br><br>

            <b>படி 1: செங்கோண ΔOAM-ல் OM-ன் நீளம் காணுதல்:</b><br>
            OM = √(OA² - AM²) = √(5² - 3²) = √(25 - 9) = √16 = <b>4 செ.மீ</b>.<br><br>

            <b>படி 2: செங்கோண வடிவொத்த முக்கோணங்கள் மூலம் PA காணுதல்:</b><br>
            ஆரம் தொடுபுள்ளியில் தொடுகோட்டிற்குச் செங்குத்து என்பதால் ∠OAP = 90°.<br>
            ΔAMP ~ ΔOMA என்பதால்:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700; font-size:16px;">
              PA / OA = AM / OM
            </div><br>
            PA / 5 = 3 / 4<br>
            PA = (5 × 3) / 4 = 15 / 4 = <b>3.75 செ.மீ</b>.<br><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              விடை: தொடுகோடு PA-ன் நீளம் 3.75 செ.மீ ஆகும்.
            </div>
          </div>`,
          ansTamil: "வடிவொத்த முக்கோணங்களைப் பயன்படுத்தி தொடுகோடு PA = 3.75 செ.மீ எனக் கணக்கிடப்பட்டது."
        },

        {
          id: "m_tm_4_2_6",
          blackboard: {"title":"நடுப்புள்ளிப் பிதாகரஸ் • 4(AQ² + BP²) = 5AB²","engTitle":"Midpoint Pythagoras • 4(AQ² + BP²) = 5AB²","steps":[{"stepNum":1,"badge":"📌 படி 1: நடுப்புள்ளிகள் & ஏன் 3 முறை பிதாகரஸ்?","badgeEn":"📌 Step 1: Diagram, Midpoints & Why 3× Pythagoras?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ∠C = 90° | AC = <b>a</b>, BC = <b>b</b> என்க.</div><div class=\"bb-line\">• P, Q நடுப்புள்ளிகள் ⇒ <b>CP = a/2</b>, <b>CQ = b/2</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் 3 முறை பிதாகரஸ்?</b> AQ², BP², AB² ஆகிய மூன்றும் C-ல் 90° கொண்ட மூன்று செங்கோண முக்கோணங்களின் (ΔACQ, ΔBCP, ΔABC) கர்ணங்கள்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ∠C = 90° | Let AC = <b>a</b>, BC = <b>b</b></div><div class=\"bb-line\">• P, Q are midpoints ⇒ <b>CP = a/2</b>, <b>CQ = b/2</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras 3 Times?</b> Notice AQ², BP², and AB² are the hypotenuses of three right triangles (ΔACQ, ΔBCP, ΔABC) all sharing ∠C = 90°!</div></div>","audioScriptEn":"Step 1. Let side A C be a and B C be b. Since P and Q are midpoints, C P equals a by 2 and C Q equals b by 2. Why do we apply Pythagoras Theorem three times here? Because look at the formula to prove: A Q squared, B P squared, and A B squared are the hypotenuses of three right triangles all sharing the 90 degree angle at C!","audioScriptTa":"படி 1. A C சமம் a, B C சமம் b என்க. P, Q நடுப்புள்ளிகள் என்பதால் C P சமம் a கீழ் 2 மற்றும் C Q சமம் b கீழ் 2. இங்கே ஏன் பிதாகரஸ் தேற்றத்தை மூன்று முறை பயன்படுத்துகிறோம்? ஏனெனில் A Q ஸ்கொயர், B P ஸ்கொயர், A B ஸ்கொயர் ஆகிய மூன்றும் கோணம் C சமம் 90 டிகிரியைக் கொண்ட மூன்று செங்கோண முக்கோணங்களின் கர்ணங்கள் ஆகும்!"},{"stepNum":2,"badge":"✏️ படி 2: ΔACQ மற்றும் ΔBCP-ல் பிதாகரஸ்","badgeEn":"✏️ Step 2: Pythagoras in ΔACQ and ΔBCP","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">• ΔACQ-ல்: AQ² = AC² + CQ² = <b>a² + b²/4</b> ---- (1)</div><div class=\"bb-line\">• ΔBCP-ல்: BP² = BC² + CP² = <b>b² + a²/4</b> ---- (2)</div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">(1) + (2) ⇒ AQ² + BP² = (a² + a²/4) + (b² + b²/4)</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">AQ² + BP² = (5/4)(a² + b²)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">• In ΔACQ: AQ² = AC² + CQ² = <b>a² + b²/4</b> ---- (1)</div><div class=\"bb-line\">• In ΔBCP: BP² = BC² + CP² = <b>b² + a²/4</b> ---- (2)</div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">Adding (1) + (2): AQ² + BP² = (a² + a²/4) + (b² + b²/4)</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">AQ² + BP² = (5/4)(a² + b²)</div></div>","audioScriptEn":"Step 2. In right triangle A C Q, A Q squared equals a squared plus b squared by 4. In right triangle B C P, B P squared equals b squared plus a squared by 4. Adding both equations gives a squared plus a squared by 4, which is 5 a squared by 4, plus 5 b squared by 4, giving 5 by 4 into a squared plus b squared.","audioScriptTa":"படி 2. செங்கோண முக்கோணம் A C Q-ல் A Q ஸ்கொயர் சமம் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் கீழ் 4. அதேபோல் முக்கோணம் B C P-ல் B P ஸ்கொயர் சமம் b ஸ்கொயர் கூட்டல் a ஸ்கொயர் கீழ் 4. இரண்டையும் கூட்டினால் 5 கீழ் 4 பெருக்கல் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் கிடைக்கும்."},{"stepNum":3,"badge":"⭐ படி 3: 4-ஆல் பெருக்கி AB² பிரதியிடுதல்","badgeEn":"⭐ Step 3: Multiply by 4 & Substitute AB²","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">இருபுறமும் 4-ஆல் பெருக்க: 4(AQ² + BP²) = 5(a² + b²)</div><div class=\"bb-line\">பெரிய செங்கோண ΔABC-ல்: <b>a² + b² = AB²</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ 4(AQ² + BP²) = 5AB² (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Multiply both sides by 4: 4(AQ² + BP²) = 5(a² + b²)</div><div class=\"bb-line\">In main right ΔABC: <b>a² + b² = AB²</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ 4(AQ² + BP²) = 5AB² (Hence Proved!)</div></div>","audioScriptEn":"Step 3. Multiply both sides by 4 to clear the fraction: 4 into A Q squared plus B P squared equals 5 into a squared plus b squared. Finally, in main right triangle A B C, by Pythagoras Theorem, a squared plus b squared equals A B squared. Substituting gives 4 into A Q squared plus B P squared equals 5 A B squared. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. பின்னத்தை நீக்க இருபுறமும் 4-ஆல் பெருக்கினால் 4 பெருக்கல் A Q ஸ்கொயர் கூட்டல் B P ஸ்கொயர் சமம் 5 பெருக்கல் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் கிடைக்கும். பெரிய செங்கோண முக்கோணம் A B C-ல் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் சமம் A B ஸ்கொயர் ஆகும். அதனைப் பிரதியிட 4 பெருக்கல் A Q ஸ்கொயர் கூட்டல் B P ஸ்கொயர் சமம் 5 A B ஸ்கொயர் என நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "C-யில் செங்கோணத்தைக் கொண்ட முக்கோணம் A B C-யில் C A, C B-யின் நடுப்புள்ளிகள் P, Q எனில் 4 பெருக்கல் A Q ஸ்கொயர் கூட்டல் B P ஸ்கொயர் சமம் 5 A B ஸ்கொயர் என நிறுவுவோம். இங்கே ஏன் பிதாகரஸ் தேற்றத்தை மூன்று முறை பயன்படுத்துகிறோம்? நிரூபிக்க வேண்டிய சமன்பாட்டில் A Q ஸ்கொயர், B P ஸ்கொயர், A B ஸ்கொயர் ஆகிய மூன்றும் கோணம் C சமம் 90 டிகிரியைக் கொண்ட மூன்று செங்கோண முக்கோணங்களின் கர்ணங்களின் வர்க்கங்கள் ஆகும்! படி 1: A C சமம் a, B C சமம் b எனில் C P சமம் a கீழ் 2, C Q சமம் b கீழ் 2. படி 2: முக்கோணம் A C Q-ல் A Q ஸ்கொயர் சமம் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் கீழ் 4; முக்கோணம் B C P-ல் B P ஸ்கொயர் சமம் b ஸ்கொயர் கூட்டல் a ஸ்கொயர் கீழ் 4. படி 3: இரண்டையும் கூட்டி 4-ஆல் பெருக்கி, a ஸ்கொயர் கூட்டல் b ஸ்கொயர் இடத்தில் A B ஸ்கொயரைப் பிரதியிட்டால் 4 பெருக்கல் A Q ஸ்கொயர் கூட்டல் B P ஸ்கொயர் சமம் 5 A B ஸ்கொயர் என நிறுவப்படும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          videoUrl: "https://youtu.be/Y4ss__Lhs50",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2024",
          examTag: "முக்கிய நிரூபணம் 5M",
          isImportant: true,
          q: "C-ல் செங்கோணத்தைக் கொண்டுள்ள ΔABC-ல் CA மற்றும் CB ஆகியவற்றின் நடுப்புள்ளிகள் முறையே P மற்றும் Q எனில், 4(AQ² + BP²) = 5AB² என நிறுவுக.",
          diagramImg: "math_ch4_5m_q7_midpoint_pythag.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: நடுப்புள்ளி பயன்பாடு 4(AQ² + BP²) = 5AB² (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <b>நிரூபணம்:</b><br>
            ΔABC-ல் ∠C = 90°. AC = a மற்றும் BC = b என்க.<br>
            P, Q என்பன நடுப்புள்ளிகள் என்பதால் CP = a/2 மற்றும் CQ = b/2.<br><br>

            <b>படி 1: செங்கோண ΔACQ-ல் பிதாகரஸ் தேற்றப்படி:</b><br>
            AQ² = AC² + CQ² = a² + (b/2)² = a² + b²/4 ---- (1)<br><br>

            <b>படி 2: செங்கோண ΔBCP-ல் பிதாகரஸ் தேற்றப்படி:</b><br>
            BP² = BC² + CP² = b² + (a/2)² = b² + a²/4 ---- (2)<br><br>

            <b>படி 3: சமன்பாடுகள் (1) மற்றும் (2)-ஐக் கூட்ட:</b><br>
            AQ² + BP² = (a² + b²/4) + (b² + a²/4)<br>
            AQ² + BP² = (5a²/4) + (5b²/4) = (5/4)(a² + b²)<br><br>

            <b>படி 4: 4-ஆல் பெருக்க:</b><br>
            4(AQ² + BP²) = 5(a² + b²)<br><br>
            செங்கோண ΔABC-ல் a² + b² = AB² என்பதால்:<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; color:#15803d; font-size:16px;">
              4(AQ² + BP²) = 5AB²
            </div><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ 4(AQ² + BP²) = 5AB² என்பது நிறுவப்பட்டது!
            </div>
          </div>`,
          ansTamil: "இரு செங்கோண முக்கோணங்களின் பிதாகரஸ் முடிவுகளைக் கூட்டி 4(AQ² + BP²) = 5AB² நிறுவப்பட்டது."
        },

        {
          id: "m_tm_4_2_7",
          blackboard: {"title":"மாற்று வட்டத்துண்டுத் தேற்றம் • ∠PAB = ∠ACB","engTitle":"Alternate Segment Theorem • ∠PAB = ∠ACB","steps":[{"stepNum":1,"badge":"📌 படி 1: கூற்று, அமைப்பு & ஏன் விட்டம் AD?","badgeEn":"📌 Step 1: Statement, Diagram & Why Diameter AD?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">மாற்று வட்டத்துண்டுத் தேற்றம்:</div><div class=\"bb-line\">தொடுகோட்டிற்கும் நாணிற்கும் இடைப்பட்ட கோணம், மாற்று வட்டத்துண்டில் அமையும் கோணத்திற்குச் சமம் (<b>∠PAB = ∠ACB</b>).</div><div class=\"bb-line\" style=\"margin-top:6px; color:#fde047;\">• <b>அமைப்பு:</b> A வழியே விட்டம் AD வரைந்து BD-ஐ இணைக்கவும்.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் விட்டம் AD?</b> விட்டம் நமக்கு இரண்டு 90° கோணங்களைத் தரும்: (1) ∠PAD = 90° (தொடுபுள்ளி), (2) ∠ABD = 90° (அரைவட்டம்)!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Alternate Segment Theorem:</div><div class=\"bb-line\">The angle between a tangent and a chord equals the angle subtended by the chord in the alternate segment (<b>∠PAB = ∠ACB</b>).</div><div class=\"bb-line\" style=\"margin-top:6px; color:#fde047;\">• <b>Construction:</b> Draw diameter AD through O and join BD.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Diameter AD?</b> A diameter gives two 90° angles immediately: ∠PAD = 90° (tangent) and ∠ABD = 90° (semicircle)!</div></div>","audioScriptEn":"Step 1. We want to prove angle P A B equals angle A C B. Why do we construct diameter A D through centre O and join B D? Because diameter A D instantly gives us two 90 degree angles: one with the tangent at A, and one inscribed in the semicircle at B!","audioScriptTa":"படி 1. கோணம் P A B சமம் கோணம் A C B என நிரூபிக்க வேண்டும். இங்கே ஏன் A வழியே விட்டம் A D வரைந்து B D-ஐ இணைக்கிறோம்? ஏனெனில் விட்டம் A D உடனடியாக நமக்கு இரண்டு 90 டிகிரி கோணங்களைத் தருகிறது: ஒன்று A-யில் தொடுகோட்டுடனும், மற்றொன்று B-யில் அரைவட்டத்திலும்!"},{"stepNum":2,"badge":"📐 படி 2: இரு 90° கோணங்களை இணைத்தல்","badgeEn":"📐 Step 2: Express Both Angles as 90° − ∠DAB","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">1. விட்டம் AD ⊥ தொடுகோடு PA ⇒ ∠PAD = 90°</div><div class=\"bb-line\" style=\"color:#fde047; margin-left:12px;\">⇒ <b>∠PAB = 90° − ∠DAB</b> ---- (1)</div><div class=\"bb-line\" style=\"margin-top:6px;\">2. அரைவட்டக் கோணம் ∠ABD = 90° என்பதால் ΔABD-ல்:</div><div class=\"bb-line\" style=\"color:#86efac; margin-left:12px;\">⇒ <b>∠ADB = 90° − ∠DAB</b> ---- (2)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">1. Diameter AD ⊥ Tangent PA ⇒ ∠PAD = 90°</div><div class=\"bb-line\" style=\"color:#fde047; margin-left:12px;\">⇒ <b>∠PAB = 90° − ∠DAB</b> ---- (1)</div><div class=\"bb-line\" style=\"margin-top:6px;\">2. Angle in semicircle ∠ABD = 90°, so in right ΔABD:</div><div class=\"bb-line\" style=\"color:#86efac; margin-left:12px;\">⇒ <b>∠ADB = 90° − ∠DAB</b> ---- (2)</div></div>","audioScriptEn":"Step 2. Since diameter A D is perpendicular to tangent P A, angle P A D is 90 degrees, so angle P A B equals 90 degrees minus angle D A B. Next, in triangle A B D, angle A B D is in a semicircle, so it is 90 degrees. Therefore, the remaining acute angles sum to 90 degrees, giving angle A D B equals 90 degrees minus angle D A B.","audioScriptTa":"படி 2. விட்டம் தொடுகோட்டிற்குச் செங்குத்து என்பதால் கோணம் P A D சமம் 90 டிகிரி, ஆகவே கோணம் P A B சமம் 90 டிகிரி கழித்தல் கோணம் D A B. அடுத்து அரைவட்டக் கோணம் A B D சமம் 90 டிகிரி என்பதால் செங்கோண முக்கோணம் A B D-யில் கோணம் A D B சமம் 90 டிகிரி கழித்தல் கோணம் D A B கிடைக்கும்."},{"stepNum":3,"badge":"⭐ படி 3: ஒரே வட்டத்துண்டுக் கோணம் & முடிவு","badgeEn":"⭐ Step 3: Angles in Same Segment & Conclusion","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">(1) மற்றும் (2)-லிருந்து: <b>∠PAB = ∠ADB</b></div><div class=\"bb-line\">ஒரே வட்டத்துண்டில் அமையும் கோணங்கள் சமம் என்பதால்: <b>∠ADB = ∠ACB</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ ∠PAB = ∠ACB (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">From (1) and (2): <b>∠PAB = ∠ADB</b></div><div class=\"bb-line\">Angles in the same segment subtended by chord AB are equal: <b>∠ADB = ∠ACB</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ ∠PAB = ∠ACB (Hence Proved!)</div></div>","audioScriptEn":"Step 3. Since both angle P A B and angle A D B equal 90 degrees minus angle D A B, we get angle P A B equals angle A D B. Now look at angles A D B and A C B: both stand on the same chord A B in the same segment, so angle A D B equals angle A C B. Therefore, angle P A B equals angle A C B. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. சமன்பாடுகள் 1 மற்றும் 2-லிருந்து கோணம் P A B சமம் கோணம் A D B எனத் தெரிகிறது. மேலும் நாண் A B ஒரே வட்டத்துண்டில் தாங்கும் கோணங்கள் சமம் என்பதால் கோணம் A D B சமம் கோணம் A C B ஆகும். எனவே கோணம் P A B சமம் கோணம் A C B எனத் தேற்றம் நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "மாற்று வட்டத்துண்டுத் தேற்றத்தைக் கூறி நிறுவுவோம். A என்ற புள்ளியில் தொடுகோடு P A-வும் நாண் A B-யும் ஏற்படுத்தும் கோணம் P A B சமம் மாற்று வட்டத்துண்டுக் கோணம் A C B என நிரூபிக்க வேண்டும். இங்கே ஏன் A வழியே விட்டம் A D வரைந்து B D-ஐ இணைக்கிறோம்? ஏனெனில் விட்டம் நமக்கு இரண்டு 90 டிகிரி செங்கோணங்களைத் தரும்: ஒன்று தொடுகோடு-ஆரம் செங்குத்து, மற்றொன்று அரைவட்டக் கோணம்! படி 1: கோணம் P A D சமம் 90 டிகிரி என்பதால் கோணம் P A B சமம் 90 டிகிரி கழித்தல் கோணம் D A B. படி 2: அரைவட்டக் கோணம் A B D சமம் 90 டிகிரி என்பதால் கோணம் A D B சமம் 90 டிகிரி கழித்தல் கோணம் D A B. படி 3: எனவே கோணம் P A B சமம் கோணம் A D B. ஒரே வட்டத்துண்டுக் கோணங்கள் சமம் என்பதால் கோணம் A D B சமம் கோணம் A C B, ஆகவே கோணம் P A B சமம் கோணம் A C B என நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          videoUrl: "https://youtu.be/1P1iQmAbIAM",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2024",
          examTag: "அரசுத் தேர்வுத் தேற்றம்",
          isImportant: true,
          q: "மாற்று வட்டத்துண்டுத் தேற்றத்தைக் (Alternate Segment Theorem) கூறி நிறுவுக.",
          diagramImg: "math_ch4_5m_q8_alternate_segment.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: மாற்று வட்டத்துண்டுத் தேற்றம் நிரூபணம் (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>மாற்று வட்டத்துண்டுத் தேற்றம்:</b><br>
              <i>ஒரு வட்டத்தின் தொடுகோட்டின் தொடுபுள்ளி வழியே ஒரு நாண் வரையப்பட்டால், அந்த நாண் தொடுகோட்டுடன் ஏற்படுத்தும் கோணங்கள் முறையே அவற்றின் மாற்று வட்டத்துண்டுகளில் அமைந்த கோணங்களுக்குச் சமம்.</i>
            </div>

            <b>கொடுக்கப்பட்டது:</b><br>
            O-வை மையமாகக் கொண்ட வட்டத்தில் PA என்பது A என்ற புள்ளியிலுள்ள தொடுகோடு. AB ஒரு நாண். C என்பது மாற்று வட்டத்துண்டில் உள்ள புள்ளி.<br><br>

            <b>நிரூபிக்க வேண்டியது:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              ∠PAB = ∠ACB
            </div><br>

            <b>அமைப்பு:</b><br>
            A வழியே விட்டம் AD வரைக. BD-ஐ இணைக்க.<br><br>

            <b>நிரூபணம்:</b><br>
            1. விட்டம் தொடுகோட்டிற்குச் செங்குத்து என்பதால்: ∠PAD = 90°.<br>
            2. ∠PAB = 90° - ∠DAB ---- (1)<br>
            3. அரைவட்டத்தில் அமையும் கோணம் செங்கோணம் என்பதால் ∠ABD = 90°.<br>
            4. செங்கோண ΔABD-ல்: ∠ADB = 90° - ∠DAB ---- (2)<br>
            5. (1) மற்றும் (2)-லிருந்து: ∠PAB = ∠ADB ---- (3)<br>
            6. ஒரே வட்டத்துண்டில் அமையும் கோணங்கள் சமம் என்பதால்: ∠ADB = ∠ACB.<br>
            7. எனவே, <b>∠PAB = ∠ACB</b>.<br><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ ∠PAB = ∠ACB (மாற்று வட்டத்துண்டுத் தேற்றம் நிறுவப்பட்டது)
            </div>
          </div>`,
          ansTamil: "அரைவட்டக் கோணம் மற்றும் தொடுபுள்ளி ஆரம் செங்குத்து பண்புகள் மூலம் மாற்று வட்டத்துண்டுத் தேற்றம் நிறுவப்பட்டது."
        },

        {
          id: "m_tm_4_2_8",
          blackboard: {"title":"தொடுபுள்ளி ஆரம் செங்குத்து • OA ⊥ PQ","engTitle":"Radius ⊥ Tangent Proof • OA ⊥ PQ","steps":[{"stepNum":1,"badge":"📌 படி 1: அமைப்பு & ஏன் மிகக் குறைந்த தொலைவு தத்துவம்?","badgeEn":"📌 Step 1: Diagram, Setup & Why Shortest Distance?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>கொடுக்கப்பட்டது:</b> வட்ட மையம் O, A-ல் தொடுகோடு PQ, ஆரம் OA.</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>அமைப்பு:</b> PQ மீது A தவிர வேறொரு புள்ளி Q எடுத்து OQ இணைக்க (வட்டத்தை R-ல் வெட்டட்டும்).</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் இம்முறை?</b> கோண அளவு கொடுக்கப்படாததால், 'ஒரு புள்ளியிலிருந்து கோட்டிற்கு வரையப்படும் மிகக் குறைந்த தூரம் செங்குத்து ஆகும்' என்ற பண்பைப் பயன்படுத்துகிறோம்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>Given:</b> Circle centre O, tangent PQ touching at A, radius OA.</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>Construction:</b> Pick any point Q ≠ A on PQ; join OQ meeting circle at R.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Shortest Distance?</b> No angle is given, so we prove OA is shorter than every other segment OQ—and the shortest segment to a line is always perpendicular!</div></div>","audioScriptEn":"Step 1. Tangent P Q touches the circle only at point A. Why do we pick another point Q on P Q and use the shortest distance principle? Because no angles are given! If we prove O A is shorter than every other segment O Q to the line, geometry guarantees O A must be perpendicular to P Q.","audioScriptTa":"படி 1. தொடுகோடு P Q வட்டத்தை A என்ற ஒரே புள்ளியில் மட்டுமே தொடுகிறது. கோண அளவுகள் கொடுக்கப்படாததால், தொடுகோட்டின் மீது A-ஐத் தவிர வேறு புள்ளி Q எடுத்து O A-வே மிகக் குறைந்த தொலைவு எனக் காட்டப் போகிறோம்!"},{"stepNum":2,"badge":"⭐ படி 2: OQ > OA எனக் காட்டி செங்குத்தை நிறுவுதல்","badgeEn":"⭐ Step 2: Show OQ > OA & Conclude OA ⊥ PQ","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">1. PQ வட்டத்தை A-ல் மட்டுமே தொடுவதால் Q வட்டத்திற்கு வெளியே அமையும் ⇒ <b>OQ > OR</b></div><div class=\"bb-line\">2. OR மற்றும் OA ஆரங்கள் என்பதால் OR = OA ⇒ <b>OQ > OA</b></div><div class=\"bb-line\">3. எனவே O-விலிருந்து PQ-க்கு <b>OA-வே மிகக் குறைந்த தொலைவு</b>.</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ OA ⊥ PQ (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">1. Since PQ touches circle only at A, Q lies outside ⇒ <b>OQ > OR</b></div><div class=\"bb-line\">2. Both OR and OA are radii, so OR = OA ⇒ <b>OQ > OA</b></div><div class=\"bb-line\">3. This holds for every point Q ≠ A on PQ, so <b>OA is the shortest distance</b>.</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ OA ⊥ PQ (Hence Proved!)</div></div>","audioScriptEn":"Step 2. Since Q lies outside the circle, segment O Q extends beyond point R on the circle, so O Q is greater than O R. Because O R and O A are both radii of the same circle, O R equals O A. Substituting gives O Q is greater than O A for every point Q other than A. Thus O A is the shortest distance from centre O to tangent P Q, which proves O A is perpendicular to P Q! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. Q வட்டத்திற்கு வெளியே அமைவதால் O Q பெரியது O R ஆகும். O R மற்றும் O A இரண்டும் ஒரே வட்டத்தின் ஆரங்கள் என்பதால் O R சமம் O A. எனவே O Q பெரியது O A. இது PQ-வின் மற்ற அனைத்துப் புள்ளிகளுக்கும் பொருந்துவதால் O A-வே மிகக் குறைந்த தொலைவு, ஆகவே O A செங்குத்து P Q என நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "வட்டத்தின் தொடுகோடு P Q-வும் தொடுபுள்ளி ஆரம் O A-வும் செங்குத்து என நிறுவுவோம். இங்கே ஏன் மிகக் குறைந்த தொலைவுத் தத்துவத்தைப் பயன்படுத்துகிறோம்? ஏனெனில் நமக்குக் கோண அளவு எதுவும் தெரியாது! தொடுகோடு P Q-வின் மீது A-ஐத் தவிர வேறு ஒரு புள்ளி Q எடுத்து O Q-வை இணைப்போம், அது வட்டத்தை R-ல் வெட்டட்டும். Q வட்டத்திற்கு வெளியே உள்ளதால் O Q பெரியது O R. ஆனால் O R மற்றும் O A இரண்டும் ஆரங்கள் என்பதால் O R சமம் O A. ஆகவே O Q பெரியது O A. இது P Q-வின் மற்ற அனைத்துப் புள்ளிகளுக்கும் பொருந்துவதால் O-விலிருந்து P Q-விற்கு O A-வே மிகக் குறைந்த தொலைவு. மிகக் குறைந்த தொலைவு எப்போதும் செங்குத்துத் தொலைவு என்பதால் O A செங்குத்து P Q என நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          videoUrl: "https://youtu.be/QzgfbX1CaQI",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2023",
          examTag: "அடிப்படைத் தேற்றம் 5M",
          isImportant: true,
          q: "வட்டத்தின் தொடுகோடும், தொடுபுள்ளி வழியே செல்லும் ஆரமும் ஒன்றுக்கொன்று செங்குத்து என நிறுவுக.",
          diagramImg: "math_ch4_5m_q9_radius_perpendicular.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: தொடுபுள்ளி ஆரம் OA ⊥ PQ தொடுகோடு (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>கூற்று:</b><br>
              <i>வட்டத்தின் தொடுகோடும், தொடுபுள்ளி வழியே செல்லும் ஆரமும் தொடுபுள்ளியில் ஒன்றுக்கொன்று செங்குத்தாக இருக்கும்.</i>
            </div>

            <b>கொடுக்கப்பட்டது:</b><br>
            மையம் O கொண்ட வட்டத்தில் A என்ற புள்ளியில் தொடுகோடு PQ வரையப்பட்டுள்ளது. OA என்பது தொடுபுள்ளி ஆரம்.<br><br>

            <b>நிரூபிக்க வேண்டியது:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              OA ⊥ PQ
            </div><br>

            <b>அமைப்பு:</b><br>
            PQ-ன் மீது A-ஐத் தவிர்த்து மற்றொரு புள்ளி Q-ஐக் குறிக்க. OQ-ஐ இணைக்க. இது வட்டத்தை R-ல் வெட்டட்டும்.<br><br>

            <b>நிரூபணம்:</b><br>
            1. PQ என்பது தொடுகோடு என்பதால், அது A என்ற ஒரே ஒரு புள்ளியில் மட்டுமே வட்டத்தைத் தொடும்.<br>
            2. எனவே, PQ-ன் மீதான மற்ற அனைத்துப் புள்ளிகளும் வட்டத்திற்கு வெளியில்தான் அமையும்.<br>
            3. Q வட்டத்திற்கு வெளியே அமைவதால், OQ > OR ஆகும்.<br>
            4. OR மற்றும் OA இரண்டும் ஒரே வட்டத்தின் ஆரங்கள் என்பதால் OR = OA.<br>
            5. எனவே, OQ > OA (அதாவது OA < OQ).<br>
            6. இது தொடுபுள்ளி A-ஐத் தவிர PQ-ன் மீதான அனைத்துப் புள்ளிகளுக்கும் பொருந்தும்.<br>
            7. எனவே, O-விலிருந்து PQ-க்கு வரையப்படும் கோட்டுத்துண்டுகளில் <b>OA மிகக் குறைந்த நீளமுடையது</b>.<br>
            8. ஒரு புள்ளியிலிருந்து ஒரு கோட்டிற்கு வரையப்படும் மிகக் குறைந்த தொலைவு செங்குத்துத் தொலைவே ஆகும்.<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; color:#15803d; font-size:16px;">
              ∴ OA ⊥ PQ
            </div>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ தொடுபுள்ளி வழியே செல்லும் ஆரம் தொடுகோட்டிற்குச் செங்குத்து என்பது நிறுவப்பட்டது!
            </div>
          </div>`,
          ansTamil: "மையத்திலிருந்து தொடுகோட்டிற்கு வரையப்படும் மிகக் குறைந்த தூரம் செங்குத்துத் தூரமே என்பதால் OA ⊥ PQ நிறுவப்பட்டது."
        },

        {
          id: "m_tm_4_1_6",
          blackboard: {"title":"விளக்குக் கம்ப உயரம் • h = 3.3 மீ","engTitle":"Lamp Post Height • h = 3.3 m","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் AA வடிவொத்த விதி?","badgeEn":"📌 Step 1: Diagram, Given & Why AA Similarity?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• பெண் CD = <b>1.25 மீ</b>, கண்ணாடி தூரம் DM = <b>2.5 மீ</b></div><div class=\"bb-line\">• கம்பம் தூரம் BM = <b>6.6 மீ</b>, கம்ப உயரம் AB = <b>h மீ</b> என்க.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் AA வடிவொத்த விதி?</b> இரண்டும் தரையில் 90° செங்குத்து (∠ABM = ∠CDM = 90°), மற்றும் ஒளி எதிரொளிப்பு விதிப்படி ∠AMB = ∠CMD. எனவே ΔABM ~ ΔCDM!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Girl CD = <b>1.25 m</b>, Girl-to-mirror DM = <b>2.5 m</b></div><div class=\"bb-line\">• Post-to-mirror BM = <b>6.6 m</b>, Let lamp post height AB = <b>h m</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why AA Similarity?</b> Both stand vertical (∠ABM = ∠CDM = 90°) and by Law of Reflection, incidence = reflection (∠AMB = ∠CMD), so ΔABM ~ ΔCDM!</div></div>","audioScriptEn":"Step 1. The girl's height C D is 1.25 m, distance D M is 2.5 m, and lamp post distance B M is 6.6 m. Why do we use A A similarity here? Because both the girl and the lamp post make 90 degrees with the flat ground, and by the Law of Reflection in the mirror, angle A M B equals angle C M D. Thus two angles match, making triangles A B M and C D M similar!","audioScriptTa":"படி 1. பெண்ணின் உயரம் C D சமம் 1.25 மீட்டர், தூரம் D M சமம் 2.5 மீட்டர், விளக்குக் கம்பம் தூரம் B M சமம் 6.6 மீட்டர். இங்கே ஏன் A A வடிவொத்த விதியைப் பயன்படுத்துகிறோம்? ஏனெனில் இரண்டும் தரையில் 90 டிகிரி செங்குத்தாக உள்ளன, மேலும் ஒளி எதிரொளிப்பு விதியின்படி படுகோணம் சமம் எதிரொளிப்புக் கோணம் என்பதால் முக்கோணங்கள் A B M மற்றும் C D M வடிவொத்தவை!"},{"stepNum":2,"badge":"⭐ படி 2: விகிதம் & எளிய கணக்கீடு","badgeEn":"⭐ Step 2: Side Ratio & Calculation","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">ஒத்த பக்கங்களின் விகிதம்: <b>AB / CD = BM / DM</b></div><div class=\"bb-line\" style=\"margin-top:4px;\">h / 1.25 = 6.6 / 2.5</div><div class=\"bb-line\">h = (1.25 × 6.6) / 2.5 = 6.6 / 2 &nbsp;(ஏனெனில் 1.25 / 2.5 = 1/2)</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: விளக்குக் கம்ப உயரம் h = 3.3 மீ (330 செ.மீ)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Proportion of similar sides: <b>AB / CD = BM / DM</b></div><div class=\"bb-line\" style=\"margin-top:4px;\">h / 1.25 = 6.6 / 2.5</div><div class=\"bb-line\">h = (1.25 × 6.6) / 2.5 = 6.6 / 2 &nbsp;(since 1.25 / 2.5 = 0.5)</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Height of Lamp Post h = 3.3 m (330 cm)</div></div>","audioScriptEn":"Step 2. From similar triangles, write the proportion: A B by C D equals B M by D M. Substitute values: h by 1.25 equals 6.6 by 2.5. Here is a smart shortcut: 1.25 divided by 2.5 is exact half, 0.5! So h equals 6.6 divided by 2, giving 3.3 metres. Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்களின் விகிதப்படி A B கீழ் C D சமம் B M கீழ் D M. மதிப்புகளைப் பிரதியிட h கீழ் 1.25 சமம் 6.6 கீழ் 2.5. ஒரு எளிய சுருக்கு வழி: 1.25-ஐ 2.5-ஆல் வகுத்தால் சரியாக அரை கிடைக்கும்! எனவே h சமம் 6.6 கீழ் 2 சமம் 3.3 மீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "கண்ணாடி எதிரொளிப்புக் கணக்கின் மூலம் விளக்குக் கம்பத்தின் உயரம் காண்போம். 1.25 மீட்டர் உயரமுள்ள பெண் கண்ணாடியிலிருந்து 2.5 மீட்டர் தூரத்திலும், கண்ணாடி விளக்குக் கம்பத்திலிருந்து 6.6 மீட்டர் தூரத்திலும் உள்ளன. இங்கே ஏன் A A வடிவொத்த முக்கோண விதியைப் பயன்படுத்துகிறோம்? ஏனெனில் பெண்ணும் கம்பமும் தரையில் 90 டிகிரி செங்குத்தாக நிற்கின்றனர், மேலும் ஒளி எதிரொளிப்பு விதிப்படி கண்ணாடியில் படுகோணம் சமம் எதிரொளிப்புக் கோணம்! எனவே முக்கோணம் A B M மற்றும் C D M வடிவொத்தவை. ஒத்த பக்கங்களின் விகிதப்படி h கீழ் 1.25 சமம் 6.6 கீழ் 2.5. இதில் 1.25 கீழ் 2.5 என்பது அரை ஆகும். எனவே h சமம் 6.6 கீழ் 2 சமம் 3.3 மீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          videoUrl: "https://youtu.be/NdkofuwBhOI",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2024",
          examTag: "பயன்பாட்டுக் கணக்கு 5M",
          isImportant: true,
          q: "1.25 மீ உயரமுள்ள ஒரு பெண் தரையிலுள்ள கண்ணாடியிலிருந்து 2.5 மீ தொலைவில் நிற்கிறாள். அக்கண்ணாடி ஒரு விளக்குக் கம்பத்திலிருந்து 6.6 மீ தொலைவில் உள்ளது எனில், விளக்குக் கம்பத்தின் உயரம் காண்க.",
          diagramImg: "math_ch4_5m_q10_lamp_post.jpg",
          diagramCaption: "கரும்பலகைத் தீர்வு: வடிவொத்த முக்கோணங்கள் - விளக்குக் கம்பத்தின் உயரம் (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்ட தகவல்கள்:</b><br>
            • பெண்ணின் உயரம் (CD) = 1.25 மீ<br>
            • பெண்ணிற்கும் கண்ணாடிக்கும் உள்ள தொலைவு (DM) = 2.5 மீ<br>
            • விளக்குக் கம்பத்திற்கும் கண்ணாடிக்கும் உள்ள தொலைவு (BM) = 6.6 மீ<br>
            • விளக்குக் கம்பத்தின் உயரம் (AB) = <b>h மீ</b> என்க.<br><br>

            <b>வடிவொத்த முக்கோணக் கோட்பாடு:</b><br>
            1. விளக்குக் கம்பமும் பெண்ணும் தரையில் செங்குத்தாக நிற்கின்றனர்:<br>
            ∠ABM = ∠CDM = 90°.<br>
            2. ஒளி எதிரொளிப்பு விதியின்படி (படுகோணம் = எதிரொளிப்புக் கோணம்):<br>
            ∠AMB = ∠CMD.<br>
            3. எனவே, <b>AA வடிவொத்த விதியின்படி</b>:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700; color:#1d4ed8; font-size:15px;">
              ΔABM ~ ΔCDM
            </div><br>

            <b>ஒத்த பக்கங்களின் விகிதம்:</b><br>
            AB / CD = BM / DM<br><br>
            மதிப்புகளைப் பிரதியிட:<br>
            h / 1.25 = 6.6 / 2.5<br><br>
            2.5 × h = 1.25 × 6.6<br>
            h = (1.25 × 6.6) / 2.5<br>
            1.25 / 2.5 = 1 / 2 = 0.5 என்பதால்:<br>
            h = 6.6 / 2<br>
            <b style="color:#15803d; font-size:16px;">h = 3.3 மீ</b><br><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              விடை: விளக்குக் கம்பத்தின் உயரம் 3.3 மீட்டர்கள் ஆகும்.
            </div>
          </div>`,
          ansTamil: "வடிவொத்த முக்கோணங்களின் விகிதத்தைப் பயன்படுத்தி விளக்குக் கம்பத்தின் உயரம் 3.3 மீ எனப் பெறப்படுகிறது."
        },

        {
          id: "m_tm_4_2_9",
          blackboard: {"title":"அலகு 4: வடிவியல் • 10 முக்கியத் தேற்றங்கள் தொகுப்பு","engTitle":"Unit 4 Geometry • Top 10 Theorems Master Guide","steps":[{"stepNum":1,"badge":"📌 தொகுப்பு 1: முக்கோணத் தேற்றங்கள் (Q1–Q4, Q10)","badgeEn":"📌 Group 1: Triangle Theorems & When to Use Them","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>DE ∥ BC வந்தால் ➔ தேல்ஸ் தேற்றம்:</b> AD/DB = AE/EC</div><div class=\"bb-line\">• <b>கோண இருசமவெட்டி AD ➔ ABT:</b> BD/DC = AB/AC</div><div class=\"bb-line\">• <b>செங்கோண முக்கோணம் ➔ பிதாகரஸ்:</b> AC² = AB² + BC²</div><div class=\"bb-line\">• <b>நடுக்கோடுகள் சந்திப்பு ➔ சீவாஸின் தேற்றம்:</b> விகிதப் பெருக்கல் = 1</div><div class=\"bb-line\">• <b>நிழல் / கண்ணாடி உயரம் ➔ AA வடிவொத்த விதி</b></div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>Parallel line DE ∥ BC ➔ Thales (BPT):</b> AD/DB = AE/EC</div><div class=\"bb-line\">• <b>Angle Bisector AD ➔ ABT:</b> BD/DC = AB/AC</div><div class=\"bb-line\">• <b>Right Triangle (90°) ➔ Pythagoras:</b> AC² = AB² + BC²</div><div class=\"bb-line\">• <b>Medians Concurrency ➔ Ceva's Theorem:</b> Ratio product = 1</div><div class=\"bb-line\">• <b>Shadow / Mirror Heights ➔ AA Similarity</b></div></div>","audioScriptEn":"Step 1. Look at how to choose the right triangle theorem in the exam: if a line is parallel to a side, use Thales Theorem; if an angle bisector is given, use Angle Bisector Theorem; if a 90 degree angle appears, use Pythagoras Theorem; and for heights with shadows or mirrors, use A A similarity.","audioScriptTa":"படி 1. தேர்வில் முக்கோணத் தேற்றத்தைத் தேர்ந்தெடுக்கும் எளிய வழிகள்: இணைக்கோடு கொடுத்தால் தேல்ஸ் தேற்றம், கோண இருசமவெட்டி கொடுத்தால் A B T, 90 டிகிரி செங்கோணம் வந்தால் பிதாகரஸ் தேற்றம், நிழல் அல்லது கண்ணாடி உயரம் கேட்டால் A A வடிவொத்த விதியைப் பயன்படுத்துங்கள்."},{"stepNum":2,"badge":"⭐ தொகுப்பு 2: வட்டம் & தொடுகோடுகள் (Q5–Q9) + வரைபடம்","badgeEn":"⭐ Group 2: Circles, Tangents & Master Chart","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">• <b>தொடுபுள்ளி ஆரம் ➔ OA ⊥ PQ</b> (∠OAP = 90°)</div><div class=\"bb-line\">• <b>வெளிப்புள்ளி P-லிருந்து 2 தொடுகோடுகள் ➔ PA = PB</b></div><div class=\"bb-line\">• <b>தொடுகோடு & நாண் கோணம் ➔ மாற்று வட்டத்துண்டுத் தேற்றம்:</b> ∠PAB = ∠ACB</div><div class=\"bb-line\" style=\"color:#fde047; margin-top:6px;\">💡 கீழே உள்ள பெருங்கரும்பலகைப் படத்தைத் தொட்டுப் பெரிதாக்கி 10 வினாக்களையும் காண்க!</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">• <b>Radius at contact point ➔ OA ⊥ PQ</b> (90° right angle)</div><div class=\"bb-line\">• <b>Two tangents from external point P ➔ PA = PB</b></div><div class=\"bb-line\">• <b>Tangent & Chord angle ➔ Alternate Segment Theorem:</b> ∠PAB = ∠ACB</div><div class=\"bb-line\" style=\"color:#fde047; margin-top:6px;\">💡 Tap the Master Chalkboard below to zoom and revise all 10 problems visually!</div></div>","audioScriptEn":"Step 2. For circle problems: always remember radius is perpendicular to tangent at 90 degrees, tangents from an external point have equal length P A equals P B, and the angle between a tangent and chord equals the alternate segment angle. Tap the master board image to zoom and study all 10 diagrams! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. வட்டக் கணக்குகளில்: தொடுபுள்ளியில் ஆரம் தொடுகோட்டிற்கு 90 டிகிரி செங்குத்து, வெளிப்புள்ளியிலிருந்து வரையப்படும் இரு தொடுகோடுகள் P A சமம் P B, மற்றும் தொடுகோடு-நாண் கோணம் மாற்று வட்டத்துண்டுக் கோணத்திற்குச் சமம். மேலுள்ள பெருங்கரும்பலகைப் படத்தைப் பெரிதாக்கி 10 வினாக்களையும் படியுங்கள்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "அலகு 4 வடிவியல் பெருங்கரும்பலகை திருப்புதலுக்கு வரவேற்கிறோம்! தேர்வில் எந்தக் கேள்விக்கு எந்தத் தேற்றத்தைத் தேர்ந்தெடுக்க வேண்டும் என விரைவாக நினைவு கூர்வோம். முக்கோணப் பக்கத்திற்கு இணைக்கோடு வந்தால் தேல்ஸ் தேற்றம்: A D கீழ் D B சமம் A E கீழ் E C. கோண இருசமவெட்டி வந்தால் கோண இருசமவெட்டித் தேற்றம்: B D கீழ் D C சமம் A B கீழ் A C. செங்கோண முக்கோணம் எனில் பிதாகரஸ் தேற்றம். நடுக்கோடுகள் சந்திப்புக்கு சீவாஸின் தேற்றம். தொடுகோடு-நாண் கோணம் எனில் மாற்று வட்டத்துண்டுத் தேற்றம். மேலும் தொடுபுள்ளியில் ஆரம் தொடுகோட்டிற்கு 90 டிகிரி செங்குத்து என்பதை மறவாதீர்கள்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "முழுத் தொகுப்பு",
          examTag: "பெருங்கரும்பலகை",
          isImportant: true,
          q: "10-ஆம் வகுப்பு கணிதம் அலகு 4: வடிவியல் - முக்கிய 10 ஐந்து மதிப்பெண் வினா-விடைகள் பெருங்கரும்பலகைத் தொகுப்பு",
          diagramImg: "math_bb_ch4_all10.jpg",
          diagramCaption: "10-ஆம் வகுப்பு கணிதம் அலகு 4: வடிவியல் - முக்கிய 10 ஐந்து மதிப்பெண் வினா-விடைகள் பெருங்கரும்பலகை (தொட்டுப் பெரிதாகக் காண்க)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>அலகு 4 வடிவியல் - முக்கிய 10 ஐந்து மதிப்பெண் வினாக்களின் முழுமையான கரும்பலகைத் தொகுப்பு:</b><br>
              <i>அரசு பொதுத்தேர்வுக்குரிய 10 முக்கிய தேற்றங்கள், வரைபடங்கள் மற்றும் படிகளுடன் கூடிய தீர்வுகள் அனைத்தும் ஒரே கரும்பலகைக் காட்சியில்!</i>
            </div>

            <b>அடங்கியுள்ள 10 முக்கிய வினாக்களின் சுருக்கம்:</b><br>
            <ol style="margin:8px 0 12px 20px; line-height:2.0;">
              <li><b>கேள்வி 1: தேல்ஸ் தேற்றம் (அடிப்படை விகிதசமத் தேற்றம்):</b> ΔABC-ல் DE || BC எனில் AD/DB = AE/EC என நிறுவுதல்.</li>
              <li><b>கேள்வி 2: பிதாகரஸ் தேற்றம்:</b> செங்கோண ΔABC-ல் AC² = AB² + BC² என நிறுவுதல்.</li>
              <li><b>கேள்வி 3: கோண இருசமவெட்டித் தேற்றம்:</b> உட்புற இருசமவெட்டி AD-க்கு BD/DC = AB/AC என நிறுவுதல்.</li>
              <li><b>கேள்வி 4: நடுக்கோடுகள் ஒரு புள்ளியில் சந்திக்கும்:</b> சீவாஸின் தேற்றம் மற்றும் ஆயத்தொலைவு மூலம் நிறுவுதல்.</li>
              <li><b>கேள்வி 5: செங்கோண முக்கோணப் பக்கங்கள்:</b> கர்ணம் 2x+6, பக்கங்கள் x, 2x+4 கொண்டு 10 மீ, 24 மீ, 26 மீ காணுதல்.</li>
              <li><b>கேள்வி 6: வட்டம் மற்றும் தொடுகோடுகள்:</b> நாண் AB = 6 செ.மீ, ஆரம் 5 செ.மீ கொண்டு தொடுகோடு PA = 3.75 செ.மீ காணுதல்.</li>
              <li><b>கேள்வி 7: நடுப்புள்ளிப் பயன்பாடு:</b> செங்கோண முக்கோண நடுப்புள்ளிகளுக்கு 4(AQ² + BP²) = 5AB² என நிறுவுதல்.</li>
              <li><b>கேள்வி 8: மாற்று வட்டத்துண்டுத் தேற்றம்:</b> தொடுகோட்டு கோணம் = மாற்று வட்டத்துண்டு கோணம் (∠PAB = ∠ACB) நிறுவுதல்.</li>
              <li><b>கேள்வி 9: ஆரம் தொடுகோட்டிற்குச் செங்குத்து:</b> தொடுபுள்ளியில் OA ⊥ PQ என மிகக் குறைந்த தொலைவு விதி மூலம் நிறுவுதல்.</li>
              <li><b>கேள்வி 10: விளக்குக் கம்பத்தின் உயரம்:</b> கண்ணாடி பிரதிபலிப்பு வடிவொத்த முக்கோணங்கள் மூலம் h = 3.3 மீ காணுதல்.</li>
            </ol>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:15px;">
              💡 குறிப்பு: மேலே உள்ள கரும்பலகைப் படத்தை தொட்டுப் பெரிதாக்கி அனைத்து 10 வினாக்களையும் உயர் தெளிவுத்திறனில் படிக்கலாம்!
            </div>
          </div>`,
          ansTamil: "அலகு 4 வடிவியலின் 10 முக்கிய 5 மதிப்பெண் வினா-விடைகளின் முழுமையான தொகுப்பு."
        }
      ]
    },
    {
      id: "sec_m_tm_4_2",
      title: "பகுதி 2: 1 & 2 மதிப்பெண் பயிற்சி வினாக்கள் (பயிற்சி 4.1 முதல் 4.4 வரை)",
      author: "அலகு 4: வடிவியல் - 1M & 2M அடிப்படைக் கணக்குகள்",
      questions: [
        {
          id: "m_tm_4_1_1",
          blackboard: {"title":"தேல்ஸ் தேற்றக் கணக்கு • EC = 7.5 செ.மீ","engTitle":"Thales Theorem (1M) • EC = 7.5 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: கொடுக்கப்பட்டது & ஏன் தேல்ஸ் தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Thales Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ΔABC-ல் <b>DE ∥ BC</b> | AD = 4 செ.மீ, DB = 6 செ.மீ, AE = 5 செ.மீ</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் தேல்ஸ் தேற்றம்?</b> DE ∥ BC என இணைக்கோடு கொடுக்கப்பட்டிருப்பதால், பக்கத் துண்டுகளை இணைக்கும் தேல்ஸ் தேற்றம் (AD / DB = AE / EC) பொருந்தும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• In ΔABC, <b>DE ∥ BC</b> | AD = 4 cm, DB = 6 cm, AE = 5 cm</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Thales Theorem (BPT)?</b> Because DE ∥ BC is given, BPT directly relates the divided segments: AD / DB = AE / EC!</div></div>","audioScriptEn":"Step 1. Look at the clue in the question: D E is parallel to B C. That tells us immediately to use Thales Theorem, A D by D B equals A E by E C, because a line parallel to one side divides the other two sides in the same ratio.","audioScriptTa":"படி 1. வினாவிலுள்ள முக்கிய குறிப்பு: D E இணை B C. முக்கோணத்தின் ஒரு பக்கத்திற்கு இணைக்கோடு கொடுக்கப்பட்டிருப்பதால், பக்கப் பிரிவுகளை இணைக்கும் தேல்ஸ் தேற்றம் A D கீழ் D B சமம் A E கீழ் E C-ஐத் தேர்ந்தெடுக்கிறோம்."},{"stepNum":2,"badge":"⭐ படி 2: பிரதியிடல் & விடை (b) 7.5 செ.மீ","badgeEn":"⭐ Step 2: Solve for EC = 7.5 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / 6 = 5 / EC &nbsp;⇒&nbsp; 4 × EC = 5 × 6 = 30</div><div class=\"bb-line\">EC = 30 / 4 = <b>7.5 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">சரியான விடை: ஆ) 7.5 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / 6 = 5 / EC &nbsp;⇒&nbsp; 4 × EC = 5 × 6 = 30</div><div class=\"bb-line\">EC = 30 / 4 = <b>7.5 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Correct Answer: b) 7.5 cm</div></div>","audioScriptEn":"Step 2. Substitute A D equals 4, D B equals 6, and A E equals 5: 4 by 6 equals 5 by E C. Cross multiplying gives 4 E C equals 30, so E C equals 30 divided by 4, which is 7.5 cm. Option b is correct! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. மதிப்புகளைப் பிரதியிட 4 கீழ் 6 சமம் 5 கீழ் E C. குறுக்குப் பெருக்கல் செய்தால் 4 E C சமம் 30, ஆகவே E C சமம் 30 கீழ் 4 சமம் 7.5 சென்டிமீட்டர். சரியான விடை ஆ) 7.5 சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "முக்கோணம் A B C-யில் D E இணை B C. A D சமம் 4 சென்டிமீட்டர், D B சமம் 6 சென்டிமீட்டர், A E சமம் 5 சென்டிமீட்டர் எனில் E C காண்போம். இங்கே எந்தத் தேற்றத்தை ஏன் பயன்படுத்த வேண்டும்? D E ஆனது B C-க்கு இணை எனக் கொடுக்கப்பட்டுள்ளதால் தேல்ஸ் தேற்றம் எனப்படும் அடிப்படை விகிதசமத் தேற்றத்தைப் பயன்படுத்துகிறோம்: A D கீழ் D B சமம் A E கீழ் E C. மதிப்புகளை இட்டால் 4 கீழ் 6 சமம் 5 கீழ் E C. குறுக்குப் பெருக்கல் செய்ய 4 பெருக்கல் E C சமம் 30, எனவே E C சமம் 30 கீழ் 4 சமம் 7.5 சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examTag: "அரசு மாதிரி",
          q: "ΔABC-யில் DE || BC. AD = 4 செ.மீ, DB = 6 செ.மீ மற்றும் AE = 5 செ.மீ எனில் EC-ன் மதிப்பு காண்க.",
          options: ["அ) 6.5 செ.மீ", "ஆ) 7.5 செ.மீ", "இ) 8 செ.மீ", "ஈ) 9 செ.மீ"],
          ans: "விடை: <b>ஆ) 7.5 செ.மீ</b><br>விளக்கம்: தேல்ஸ் தேற்றப்படி AD/DB = AE/EC. 4/6 = 5/EC ⇒ EC = (5 × 6) / 4 = 30 / 4 = <b>7.5 செ.மீ</b>.",
          ansTamil: "அடிப்படை விகிதசமத் தேற்றத்தைப் பயன்படுத்தி EC = 7.5 செ.மீ எனப் பெறப்படுகிறது."
        },

        {
          id: "m_tm_4_1_2",
          blackboard: {"title":"கோண இருசமவெட்டிக் கணக்கு • DC = 3 செ.மீ","engTitle":"Angle Bisector Sum • DC = 3 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் ABT தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Angle Bisector Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• AB = 8 செ.மீ, AC = 6 செ.மீ, BD = 4 செ.மீ, DC = ?</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் கோண இருசமவெட்டித் தேற்றம் (ABT)?</b> AD என்பது ∠A-ன் உட்புற இருசமவெட்டி என்பதால் அது எதிர்பக்கம் BC-ஐ AB/AC விகிதத்தில் பிரிக்கும்: <b>BD / DC = AB / AC</b>!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• AB = 8 cm, AC = 6 cm, BD = 4 cm, DC = ?</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Angle Bisector Theorem (ABT)?</b> Because AD bisects ∠A internally, dividing opposite side BC in the ratio of sides AB and AC: <b>BD / DC = AB / AC</b>!</div></div>","audioScriptEn":"Step 1. We are given A B equals 8 cm, A C equals 6 cm, and B D equals 4 cm. Why do we choose the Angle Bisector Theorem? Because A D is given as the internal bisector of angle A, which always divides opposite side B C in the ratio B D by D C equals A B by A C!","audioScriptTa":"படி 1. A B சமம் 8, A C சமம் 6, B D சமம் 4 சென்டிமீட்டர் எனக் கொடுக்கப்பட்டுள்ளது. இங்கே ஏன் கோண இருசமவெட்டித் தேற்றத்தைத் தேர்ந்தெடுக்கிறோம்? ஏனெனில் A D என்பது கோணம் A-வின் உட்புற இருசமவெட்டி எனக் கொடுத்துள்ளதால், அது எதிர்பக்கம் B C-ஐ A B கீழ் A C என்ற விகிதத்தில் பிரிக்கும்!"},{"stepNum":2,"badge":"⭐ படி 2: பிரதியிடல் & விடை DC = 3 செ.மீ","badgeEn":"⭐ Step 2: Solve for DC = 3 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / DC = 8 / 6 &nbsp;⇒&nbsp; 4 / DC = 4 / 3</div><div class=\"bb-line\">குறுக்குப் பெருக்கல்: 4 × DC = 4 × 3</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: DC = 3 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / DC = 8 / 6 &nbsp;⇒&nbsp; 4 / DC = 4 / 3</div><div class=\"bb-line\">Cross multiply: 4 × DC = 4 × 3</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: DC = 3 cm</div></div>","audioScriptEn":"Step 2. Substitute the values: 4 by D C equals 8 by 6. Simplify 8 by 6 by dividing top and bottom by 2 to get 4 by 3. Since 4 by D C equals 4 by 3, D C equals 3 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. மதிப்புகளைப் பிரதியிட 4 கீழ் D C சமம் 8 கீழ் 6. 8 கீழ் 6-ஐ 2-ஆல் சுருக்கினால் 4 கீழ் 3 கிடைக்கும். எனவே D C சமம் 3 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "முக்கோணம் A B C-யில் கோணம் A-வின் உட்புற இருசமவெட்டி A D ஆனது B C-ஐ D-யில் சந்திக்கிறது. A B சமம் 8 சென்டிமீட்டர், A C சமம் 6 சென்டிமீட்டர், B D சமம் 4 சென்டிமீட்டர் எனில் D C காண்போம். இங்கே ஏன் கோண இருசமவெட்டித் தேற்றத்தைப் பயன்படுத்துகிறோம்? ஏனெனில் A D என்பது கோண இருசமவெட்டி எனக் கொடுத்து எதிர்பக்கத்தின் பகுதியான D C-ஐக் கேட்டுள்ளனர்! தேற்றப்படி B D கீழ் D C சமம் A B கீழ் A C. பிரதியிட 4 கீழ் D C சமம் 8 கீழ் 6, சுருக்கினால் 4 கீழ் 3. எனவே D C சமம் 3 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "2m",
          mark: "2 மதிப்பெண்",
          examYear: "2023",
          examTag: "2023*",
          q: "ΔABC-யில் ∠A-ன் இருசமவெட்டி AD ஆனது BC-ஐ D-யில் சந்திக்கிறது. AB = 8 செ.மீ, AC = 6 செ.மீ மற்றும் BD = 4 செ.மீ எனில் DC-ன் நீளம் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு:</b><br>
            கோண இருசமவெட்டித் தேற்றத்தின்படி (ABT):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">BD / DC = AB / AC</div><br>
            கொடுக்கப்பட்ட மதிப்புகளைப் பிரதியிட:<br>
            4 / DC = 8 / 6<br>
            4 / DC = 4 / 3<br>
            குறுக்குப் பெருக்கல் செய்ய:<br>
            4 × DC = 4 × 3<br>
            <b>DC = 3 செ.மீ</b>
          </div>`,
          ansTamil: "கோண இருசமவெட்டித் தேற்றப்படி எதிர்பக்கத்தின் விகிதம் மற்ற இரு பக்கங்களின் விகிதத்திற்கு சமமாக DC = 3 செ.மீ கிடைக்கிறது."
        },

        {
          id: "m_tm_4_2_1",
          blackboard: {"title":"வட்ட ஆரம் காணுதல் • r = 6 செ.மீ","engTitle":"Find Circle Radius (1M) • r = 6 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் பிதாகரஸ் தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Pythagoras Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• மையத்திலிருந்து தூரம் OP = <b>10 செ.மீ</b> | தொடுகோடு PT = <b>8 செ.மீ</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் பிதாகரஸ் தேற்றம்?</b> தொடுபுள்ளி ஆரம் தொடுகோட்டிற்கு 90° செங்குத்து என்பதால் ΔOPT ஒரு செங்கோண முக்கோணம் (கர்ணம் OP = 10)!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Distance from centre OP = <b>10 cm</b> | Tangent PT = <b>8 cm</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras Theorem?</b> Because radius OT ⊥ tangent PT (90°), ΔOPT is a right triangle with hypotenuse OP = 10 cm!</div></div>","audioScriptEn":"Step 1. Distance from centre O P is 10 cm and tangent P T is 8 cm. Why do we use Pythagoras Theorem? Because the radius is always perpendicular to the tangent at 90 degrees, making triangle O P T a right-angled triangle with hypotenuse O P!","audioScriptTa":"படி 1. மையத்திலிருந்து தூரம் O P சமம் 10 சென்டிமீட்டர், தொடுகோடு P T சமம் 8 சென்டிமீட்டர். தொடுபுள்ளியில் ஆரம் தொடுகோட்டிற்கு 90 டிகிரி செங்குத்து என்பதால் O P-ஐக் கர்ணமாகக் கொண்ட செங்கோண முக்கோணம் உருவாகிறது, எனவே பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 6 செ.மீ","badgeEn":"⭐ Step 2: Calculate Radius r = 6 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">r = √(OP² − PT²) = √(10² − 8²) = √(100 − 64) = √36 = <b>6 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">சரியான விடை: இ) 6 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">r = √(OP² − PT²) = √(10² − 8²) = √(100 − 64) = √36 = <b>6 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Correct Answer: c) 6 cm</div></div>","audioScriptEn":"Step 2. Radius r equals square root of 10 squared minus 8 squared, which is square root of 100 minus 64 equals square root of 36 equals 6 cm. Option c is correct! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. ஆரம் r சமம் ரூட் 10 ஸ்கொயர் கழித்தல் 8 ஸ்கொயர் சமம் ரூட் 100 கழித்தல் 64 சமம் ரூட் 36 சமம் 6 சென்டிமீட்டர். சரியான விடை இ) 6 சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "வட்ட மையத்திலிருந்து 10 சென்டிமீட்டர் தொலைவில் உள்ள புள்ளியிலிருந்து வரையப்பட்ட தொடுகோட்டின் நீளம் 8 சென்டிமீட்டர் எனில் ஆரம் காண்போம். இங்கே எந்தத் தேற்றத்தை ஏன் பயன்படுத்துகிறோம்? தொடுபுள்ளியில் ஆரம் தொடுகோட்டிற்கு 90 டிகிரி செங்குத்து என்பதால் இது O P சமம் 10 சென்டிமீட்டரைக் கர்ணமாகக் கொண்ட செங்கோண முக்கோணமாக மாறுகிறது! எனவே பிதாகரஸ் தேற்றப்படி ஆரம் r சமம் ரூட் 10 ஸ்கொயர் கழித்தல் 8 ஸ்கொயர் சமம் ரூட் 100 கழித்தல் 64 சமம் ரூட் 36 சமம் 6 சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "வட்டத்தின் மையத்திலிருந்து 10 செ.மீ தொலைவில் உள்ள புள்ளியிலிருந்து வட்டத்திற்கு வரையப்பட்ட தொடுகோட்டின் நீளம் 8 செ.மீ எனில், வட்டத்தின் ஆரம் காண்க.",
          options: ["அ) 4 செ.மீ", "ஆ) 5 செ.மீ", "இ) 6 செ.மீ", "ஈ) 7 செ.மீ"],
          ans: "விடை: <b>இ) 6 செ.மீ</b><br>விளக்கம்: தொடுபுள்ளியில் ஆரம் தொடுகோட்டிற்குச் செங்குத்து. பிதாகரஸ் தேற்றப்படி ஆரம் r = √(10² - 8²) = √(100 - 64) = √36 = <b>6 செ.மீ</b>.",
          ansTamil: "செங்கோண முக்கோணத்தில் r = √(100 - 64) = 6 செ.மீ கிடைக்கிறது."
        },

        {
          id: "m_tm_4_2_2",
          blackboard: {"title":"திசை தூரம் • d = 30 மீ","engTitle":"Direction Distance • d = 30 m","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் பிதாகரஸ் தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Pythagoras Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• கிழக்கு தூரம் = <b>18 மீ</b> | வடக்கு தூரம் = <b>24 மீ</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் பிதாகரஸ் தேற்றம்?</b> கிழக்கும் வடக்கும் 90° செங்குத்து திசைகள்! எனவே தேவையான நேர்க்கோட்டுத் தூரம் செங்கோண முக்கோணத்தின் கர்ணம் ஆகும்.</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Distance East = <b>18 m</b> | Distance North = <b>24 m</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras Theorem?</b> East and North meet at 90°, forming a right-angled triangle where the straight-line distance is the hypotenuse!</div></div>","audioScriptEn":"Step 1. The man moves 18 metres East and 24 metres North. Why do we pick Pythagoras Theorem? Because East and North directions are at 90 degrees to each other, forming a right triangle whose hypotenuse is the required distance from the start!","audioScriptTa":"படி 1. அவர் 18 மீட்டர் கிழக்கிலும் 24 மீட்டர் வடக்கிலும் செல்கிறார். இங்கே ஏன் பிதாகரஸ் தேற்றத்தைத் தேர்ந்தெடுக்கிறோம்? ஏனெனில் கிழக்கும் வடக்கும் 90 டிகிரி செங்குத்தாக உள்ளதால் அவை ஒரு செங்கோண முக்கோணத்தை உருவாக்குகின்றன, அதன் கர்ணமே நாம் காண வேண்டிய தூரம்!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 30 மீ","badgeEn":"⭐ Step 2: Calculate Distance d = 30 m","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">d = √(18² + 24²) = √(324 + 576) = √900 = <b>30 மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: 30 மீட்டர்</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">d = √(18² + 24²) = √(324 + 576) = √900 = <b>30 m</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: 30 metres</div></div>","audioScriptEn":"Step 2. Compute d equals square root of 18 squared plus 24 squared, which is square root of 324 plus 576 equals square root of 900 equals 30 metres. Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. தூரம் d சமம் ரூட் 18 ஸ்கொயர் கூட்டல் 24 ஸ்கொயர், அதாவது ரூட் 324 கூட்டல் 576 சமம் ரூட் 900 சமம் 30 மீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "ஒரு மனிதர் 18 மீட்டர் கிழக்கு நோக்கியும், பின்னர் 24 மீட்டர் வடக்கு நோக்கியும் செல்கிறார். தொடங்கிய இடத்திலிருந்து உள்ள தூரத்தைக் காண்போம். இங்கே எந்தத் தேற்றத்தை ஏன் பயன்படுத்த வேண்டும்? கிழக்கு மற்றும் வடக்கு திசைகள் ஒன்றுக்கொன்று 90 டிகிரி செங்குத்தாக உள்ளதால் அவருடைய பாதை ஒரு செங்கோண முக்கோணத்தை அமைக்கிறது, தேவையான தூரம் அதன் கர்ணம் ஆகும்! எனவே பிதாகரஸ் தேற்றப்படி தூரம் d சமம் ரூட் 18 ஸ்கொயர் கூட்டல் 24 ஸ்கொயர் சமம் ரூட் 324 கூட்டல் 576 சமம் ரூட் 900 சமம் 30 மீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "2m",
          mark: "2 மதிப்பெண்",
          q: "ஒரு மனிதர் தொடக்கப் புள்ளியிலிருந்து 18 மீ கிழக்கு நோக்கியும், பின்னர் 24 மீ வடக்கு நோக்கியும் செல்கிறார். அவர் தொடங்கிய இடத்திலிருந்து உள்ள தூரத்தைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு:</b><br>
            கிழக்கு மற்றும் வடக்கு திசைகள் செங்குத்தானவை (90° கோணம்).<br>
            பிதாகரஸ் தேற்றப்படி தேவையான தொலைவு d = √(18² + 24²)<br>
            d = √(324 + 576) = √900<br>
            <b>d = 30 மீ</b><br>
            எனவே, அவர் தொடக்க இடத்திலிருந்து 30 மீ தொலைவில் உள்ளார்.
          </div>`,
          ansTamil: "செங்கோண முக்கோணக் கர்ணம் = √(324 + 576) = 30 மீ."
        }
      ]
    }
    ,
    // -------------------------------------------------------------
    // பகுதி 2: செய்முறை வடிவியல் - அரசுப் பொதுத்தேர்வு 8-மதிப்பெண் வினாக்கள் (பயிற்சி 4.1 - 4.4)
    // -------------------------------------------------------------
    {
      id: "sec_math_tm_4_2",
      title: "பகுதி 2: செய்முறை வடிவியல் - அரசுப் பொதுத்தேர்வு 8-மதிப்பெண் சிறப்பு வினாக்கள் (Practical Geometry)",
      author: "வடிவியல் - செய்முறை வடிவியல் (வினா எண் 43)",
      questions: [
        {
          id: "m_tm_4_2_10",
          blackboard: {"title":"வடிவொத்த முக்கோணம் வரைதல் • அளவு காரணி 3/5 < 1","engTitle":"Construct Similar Triangle • Scale Factor 3/5 < 1","steps":[{"stepNum":1,"badge":"📌 படி 1: உதவிப் படம் & ஏன் 3/5 < 1 உள்ளே அமையும்?","badgeEn":"📌 Step 1: Rough Diagram & Why 3/5 < 1 Lies Inside?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• அளவு காரணி <b>3/5 &lt; 1</b> என்பதால் புதிய முக்கோணம் ΔP'QR' மூல முக்கோணத்திற்கு <b>உள்ளே</b> சிறியதாக அமையும்.</div><div class=\"bb-line\" style=\"margin-top:6px;\">1. உதவிப் படம் வரைந்து, ஏதேனும் ஓர் அளவில் <b>ΔPQR</b> வரைக.</div><div class=\"bb-line\">2. QR-க்கு கீழே குறுங்கோணக் கதிர் <b>QX</b> வரைக.</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Since scale factor <b>3/5 &lt; 1</b>, the new triangle ΔP'QR' is smaller and lies <b>inside</b> ΔPQR.</div><div class=\"bb-line\" style=\"margin-top:6px;\">1. Sketch rough diagram, then draw any convenient <b>ΔPQR</b>.</div><div class=\"bb-line\">2. Draw an acute ray <b>QX</b> below QR opposite to vertex P.</div></div>","audioScriptEn":"Step 1. Since the scale factor 3 by 5 is less than 1, the new triangle will be smaller and lie inside triangle P Q R. Draw a rough diagram, construct triangle P Q R, and draw an acute ray Q X below Q R.","audioScriptTa":"படி 1. அளவு காரணி 3 கீழ் 5 என்பது 1-ஐ விடச் சிறியது என்பதால் புதிய முக்கோணம் சிறியதாக P Q R-க்குள் அமையும். உதவிப் படம் வரைந்து, முக்கோணம் P Q R வரைந்து, Q R-க்குக் கீழே குறுங்கோணக் கதிர் Q X வரைக."},{"stepNum":2,"badge":"📐 படி 2: 5 சமப் பிரிவுகள் & இணைக்கோடுகள் (தேல்ஸ் தேற்றம்)","badgeEn":"📐 Step 2: 5 Equal Arcs & Parallel Lines (Why Thales?)","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">3. 3/5-ல் பெரிய எண் 5 என்பதால் QX-ல் <b>QQ₁ = Q₁Q₂ = Q₂Q₃ = Q₃Q₄ = Q₄Q₅</b> என 5 சமவில் வெட்டுக.</div><div class=\"bb-line\">4. பகுதி எண் 5 என்பதால் <b>Q₅R</b>-ஐ இணைக்க.</div><div class=\"bb-line\">5. Q₃ வழியே Q₅R-க்கு இணையாக கோடு வரைந்து QR-ல் <b>R'</b> குறிக்க.</div><div class=\"bb-line\" style=\"margin-top:4px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் இணைக்கோடு?</b> தேல்ஸ் தேற்றப்படி Q₃R' ∥ Q₅R என்பதால் QR'/QR = 3/5!</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">3. Greater number is 5, so mark 5 equal arcs <b>Q₁ to Q₅</b> on QX.</div><div class=\"bb-line\">4. Denominator is 5, so join <b>Q₅R</b>.</div><div class=\"bb-line\">5. Through Q₃ (numerator 3), draw a line parallel to Q₅R meeting QR at <b>R'</b>.</div><div class=\"bb-line\" style=\"margin-top:4px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Parallel?</b> By Thales Theorem, Q₃R' ∥ Q₅R guarantees QR'/QR = 3/5!</div></div>","audioScriptEn":"Step 2. Mark 5 equal arcs Q 1 to Q 5 on ray Q X because 5 is the larger number. Always join the denominator point Q 5 to R. Then through the numerator point Q 3, draw a line parallel to Q 5 R cutting Q R at R dash. Why parallel? By Thales Theorem, this divides Q R in the exact ratio 3 by 5!","audioScriptTa":"படி 2. 3 கீழ் 5-ல் பெரிய எண் 5 என்பதால் Q X-ன் மீது 5 சமவில் Q 1 முதல் Q 5 வரை வெட்டுக. பகுதி எண் 5 என்பதால் Q 5-ஐ R-உடன் இணைக்கவும். தொகுதி எண் 3 என்பதால் Q 3 வழியே Q 5 R-க்கு இணைக்கோடு வரைந்து Q R-ல் R டேஷ் குறிக்கவும். தேல்ஸ் தேற்றப்படி இது சரியான 3க்கு 5 விகிதத்தைத் தரும்!"},{"stepNum":3,"badge":"⭐ படி 3: ΔP'QR' நிறைவு செய்தல்","badgeEn":"⭐ Step 3: Complete ΔP'QR'","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">6. R' வழியே RP-க்கு இணையாகக் கோடு வரைந்து QP-ஐ <b>P'</b>-ல் வெட்டச் செய்க.</div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">∴ ΔP'QR' தேவையான வடிவொத்த முக்கோணம் (3/5) ஆகும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">6. Through R', draw a line parallel to RP meeting QP at <b>P'</b>.</div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">∴ ΔP'QR' is the required similar triangle (scale 3/5)!</div></div>","audioScriptEn":"Step 3. Through R dash, draw a line parallel to R P to intersect Q P at P dash. Now triangle P dash Q R dash is our required similar triangle with scale factor 3 by 5! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. R டேஷ் வழியே R P-க்கு இணையாக ஒரு கோடு வரைந்து Q P-ஐ P டேஷ்-ல் வெட்டச் செய்க. இப்போது கிடைக்கும் முக்கோணம் P டேஷ் Q R டேஷ் என்பது 3 கீழ் 5 விகிதமுடைய தேவையான வடிவொத்த முக்கோணம் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "கொடுக்கப்பட்ட முக்கோணம் P Q R-க்கு அளவு காரணி 3 கீழ் 5 கொண்ட வடிவொத்த முக்கோணம் வரைவோம். முதலில் புதிய முக்கோணம் ஏன் P Q R-க்குள் அமையும்? ஏனெனில் 3 கீழ் 5 என்பது 1-ஐ விடக் குறைவு என்பதால் புதிய முக்கோணம் சிறியதாக இருக்கும்! படி 1: உதவிப் படம் வரைந்து முக்கோணம் P Q R வரைக; Q R-க்குக் கீழே குறுங்கோணக் கதிர் Q X வரைக. படி 2: 3 கீழ் 5-ல் பெரிய எண் 5 என்பதால் Q X-ன் மீது Q 1 முதல் Q 5 வரை 5 சமவில் வெட்டுக. பகுதி எண் 5 என்பதால் Q 5-ஐ R-உடன் இணைக்கவும். படி 3: Q 3 வழியே Q 5 R-க்கு இணைக்கோடு வரைந்து R டேஷ்-யும், R டேஷ் வழியே R P-க்கு இணைக்கோடு வரைந்து P டேஷ்-யும் குறிக்கவும். ஏன் இணைக்கோடுகள்? தேல்ஸ் தேற்றப்படி இணைக்கோடுகளே சரியான 3க்கு 5 விகிதத்தைத் தரும்! எனவே முக்கோணம் P டேஷ் Q R டேஷ் தேவையான வடிவொத்த முக்கோணமாகும். நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "8m",
          mark: "8 மதிப்பெண்",
          is8Mark: true,
          examYear: "2024",
          examTag: "அரசுப் பொதுத்தேர்வு (வினா 43)",
          isImportant: true,
          q: "கொடுக்கப்பட்ட முக்கோணம் PQR-க்கு ஒத்த பக்கங்களின் விகிதம் 3/5 என அமையுமாறு ஒரு வடிவொத்த முக்கோணம் வரைக. (அளவு காரணி 3/5 < 1).",
          ans: `<div style="line-height:1.8;">
            <b>படிநிலை 1: உதவிப் படம் (Rough Diagram):</b><br>
            ஏதேனும் ஓர் அளவில் ΔPQR வரைக. உள்ளே ΔP'QR' என்ற சிறிய முக்கோணத்தைக் குறிக்க.<br><br>
            <b>படிநிலை 2: உண்மைப் படம் வரைமுறை (Steps of Construction):</b><br>
            1. ஏதேனும் ஓர் அளவைக் கொண்டு <b>ΔPQR</b> வரைக.<br>
            2. QR என்ற கோட்டுத்துண்டிற்கு கீழே குறுங்கோணத்தை ஏற்படுத்துமாறு <b>QX</b> என்ற கதிர் வரைக.<br>
            3. அளவு காரணி 3/5-ல் 5 பெரியது என்பதால், QX-ன் மீது <b>QQ₁ = Q₁Q₂ = Q₂Q₃ = Q₃Q₄ = Q₄Q₅</b> என்றவாறு 5 சமவில் வெட்டுக.<br>
            4. <b>Q₅</b>-ஐ R-உடன் இணைக்க (Q₅R).<br>
            5. Q₃ வழியே Q₅R-க்கு இணையாக ஒரு கோடு வரைக. அது QR-ஐ <b>R'</b> இல் வெட்டுகிறது.<br>
            6. R' வழியே RP-க்கு இணையாக ஒரு கோடு வரைக. அது QP-ஐ <b>P'</b> இல் வெட்டுகிறது.<br>
            7. இப்போது கிடைக்கும் <b>ΔP'QR'</b> என்பது கொடுக்கப்பட்ட ΔPQR-க்கு 3/5 விகிதமுடைய தேவையான வடிவொத்த முக்கோணம் ஆகும்.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              வடிவொத்த முக்கோணம் ΔP'QR' வெற்றிகரமாக வரையப்பட்டது!
            </div>
          </div>`,
          ansTamil: "அளவு காரணி 3/5 < 1 கொண்ட வடிவொத்த முக்கோணம் ΔP'QR' வரைமுறைப்படி வெற்றிகரமாக வரையப்பட்டது."
        },
        {
          id: "m_tm_4_2_11",
          blackboard: {"title":"வடிவொத்த முக்கோணம் வரைதல் • அளவு காரணி 7/4 > 1","engTitle":"Construct Similar Triangle • Scale Factor 7/4 > 1","steps":[{"stepNum":1,"badge":"📌 படி 1: உதவிப் படம் & ஏன் 7/4 > 1 வெளியே அமையும்?","badgeEn":"📌 Step 1: Rough Diagram & Why 7/4 > 1 Lies Outside?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• அளவு காரணி <b>7/4 &gt; 1</b> என்பதால் புதிய முக்கோணம் ΔA'BC' மூல முக்கோணத்திற்கு <b>வெளியே</b> பெரிதாக அமையும்.</div><div class=\"bb-line\" style=\"margin-top:6px;\">1. உதவிப் படம் வரைந்து, ΔABC மற்றும் குறுங்கோணக் கதிர் <b>BX</b> வரைக.</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Since scale factor <b>7/4 &gt; 1</b>, the new triangle ΔA'BC' is larger and lies <b>outside</b> ΔABC.</div><div class=\"bb-line\" style=\"margin-top:6px;\">1. Sketch rough diagram, draw ΔABC and acute ray <b>BX</b> below BC.</div></div>","audioScriptEn":"Step 1. Since scale factor 7 by 4 is greater than 1, the enlarged triangle will lie outside triangle A B C. Draw a rough diagram, construct triangle A B C, and draw an acute ray B X below B C.","audioScriptTa":"படி 1. அளவு காரணி 7 கீழ் 4 என்பது 1-ஐ விடப் பெரியது என்பதால் புதிய முக்கோணம் A B C-க்கு வெளியே பெரிதாக அமையும். உதவிப் படம் வரைந்து முக்கோணம் A B C மற்றும் குறுங்கோணக் கதிர் B X வரைக."},{"stepNum":2,"badge":"📐 படி 2: 7 சமப் பிரிவுகள் & B₄C இணைத்தல்","badgeEn":"📐 Step 2: Mark 7 Arcs & Join Denominator B₄C","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">2. 7/4-ல் பெரிய எண் 7 என்பதால் BX-ல் <b>B₁ முதல் B₇ வரை 7 சமவில்</b> வெட்டுக.</div><div class=\"bb-line\">3. பகுதி எண் 4 என்பதால் முதலில் <b>B₄C</b>-ஐ இணைக்க.</div><div class=\"bb-line\">4. B₇ வழியே B₄C-க்கு இணையாகக் கோடு வரைந்து நீட்டப்பட்ட BC-ஐ <b>C'</b>-ல் வெட்டச் செய்க.</div><div class=\"bb-line\" style=\"margin-top:4px; color:#93c5fd; font-size:13.5px;\">💡 <b>முக்கிய விதி:</b> எப்போதும் பகுதி எண்ணை (4) முதலில் C-உடன் இணைக்க வேண்டும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">2. Greater number is 7, so mark 7 equal arcs <b>B₁ to B₇</b> on BX.</div><div class=\"bb-line\">3. Denominator is 4, so join <b>B₄C</b> first.</div><div class=\"bb-line\">4. Through B₇, draw a line parallel to B₄C meeting extended BC at <b>C'</b>.</div><div class=\"bb-line\" style=\"margin-top:4px; color:#93c5fd; font-size:13.5px;\">💡 <b>Golden Rule:</b> Always join the denominator point (B₄) to C first!</div></div>","audioScriptEn":"Step 2. Mark 7 equal arcs B 1 through B 7 on ray B X. Remember the golden rule: always join the denominator point B 4 to C first! Then through numerator point B 7, draw a line parallel to B 4 C meeting extended B C at C dash.","audioScriptTa":"படி 2. பெரிய எண் 7 என்பதால் B X-ன் மீது 7 சமவில் B 1 முதல் B 7 வரை வெட்டுக. எப்போதும் பகுதி எண் B 4-ஐத்தான் முதலில் C-உடன் இணைக்க வேண்டும்! பின்னர் B 7 வழியே B 4 C-க்கு இணைக்கோடு வரைந்து நீட்டப்பட்ட B C-யில் C டேஷ் குறிக்கவும்."},{"stepNum":3,"badge":"⭐ படி 3: ΔA'BC' நிறைவு செய்தல்","badgeEn":"⭐ Step 3: Complete Enlarged ΔA'BC'","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">5. C' வழியே CA-க்கு இணையாகக் கோடு வரைந்து நீட்டப்பட்ட BA-ஐ <b>A'</b>-ல் வெட்டச் செய்க.</div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">∴ ΔA'BC' தேவையான வடிவொத்த முக்கோணம் (7/4) ஆகும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">5. Through C', draw a line parallel to CA meeting extended BA at <b>A'</b>.</div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">∴ ΔA'BC' is the required enlarged similar triangle (7/4)!</div></div>","audioScriptEn":"Step 3. Through C dash, draw a line parallel to C A meeting extended B A at A dash. By Thales Theorem, triangle A dash B C dash is the required similar triangle with scale factor 7 by 4! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. C டேஷ் வழியே C A-க்கு இணையாக ஒரு கோடு வரைந்து நீட்டப்பட்ட B A-ஐ A டேஷ்-ல் வெட்டச் செய்க. தேல்ஸ் தேற்றப்படி இப்போது கிடைக்கும் முக்கோணம் A டேஷ் B C டேஷ் என்பது 7 கீழ் 4 விகிதமுடைய தேவையான வடிவொத்த முக்கோணம் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "கொடுக்கப்பட்ட முக்கோணம் A B C-க்கு அளவு காரணி 7 கீழ் 4 கொண்ட வடிவொத்த முக்கோணம் வரைவோம். புதிய முக்கோணம் ஏன் A B C-க்கு வெளியே பெரிதாக அமையும்? ஏனெனில் 7 கீழ் 4 என்பது 1-ஐ விடப் பெரியது! படி 1: முக்கோணம் A B C வரைந்து, B C-க்குக் கீழே குறுங்கோணக் கதிர் B X வரைக. படி 2: 7 கீழ் 4-ல் பெரிய எண் 7 என்பதால் B X-ன் மீது B 1 முதல் B 7 வரை 7 சமவில் வெட்டுக. எப்போதும் பகுதி எண் 4-ஐத்தான் முதலில் இணைக்க வேண்டும்: B 4 C இணைக்க! படி 3: தொகுதி எண் B 7 வழியே B 4 C-க்கு இணைக்கோடு வரைந்து நீட்டப்பட்ட B C-ல் C டேஷ்-யும், C டேஷ் வழியே C A-க்கு இணைக்கோடு வரைந்து நீட்டப்பட்ட B A-ல் A டேஷ்-யும் குறிக்கவும். தேல்ஸ் தேற்றப்படி முக்கோணம் A டேஷ் B C டேஷ் தேவையான வடிவொத்த முக்கோணம் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "8m",
          mark: "8 மதிப்பெண்",
          is8Mark: true,
          examYear: "2023",
          examTag: "அரசுப் பொதுத்தேர்வு (வினா 43)",
          isImportant: true,
          q: "கொடுக்கப்பட்ட முக்கோணம் ABC-க்கு ஒத்த பக்கங்களின் விகிதம் 7/4 என அமையுமாறு ஒரு வடிவொத்த முக்கோணம் வரைக. (அளவு காரணி 7/4 > 1).",
          ans: `<div style="line-height:1.8;">
            <b>படிநிலை 1: உதவிப் படம் (Rough Diagram):</b><br>
            ΔABC வரைக. அதன் வெளிப்பகுதியில் ΔA'BC' என்ற பெரிய முக்கோணத்தைக் குறிக்க.<br><br>
            <b>படிநிலை 2: உண்மைப் படம் வரைமுறை (Steps of Construction):</b><br>
            1. ஏதேனும் ஓர் அளவைக் கொண்டு <b>ΔABC</b> வரைக.<br>
            2. BC என்ற கோட்டிற்கு கீழே குறுங்கோணக் கதிர் <b>BX</b> வரைக.<br>
            3. 7/4-ல் 7 பெரிய எண் என்பதால், BX-ன் மீது <b>B₁ முதல் B₇ வரை 7 சமவில் வெட்டுக</b>.<br>
            4. 4 சிறிய பகுதி என்பதால் <b>B₄</b>-ஐ C உடன் இணைக்க (B₄C).<br>
            5. B₇ வழியே B₄C-க்கு இணையாக ஒரு கோடு வரைக. அது நீட்டப்பட்ட BC-ஐ <b>C'</b> இல் வெட்டுகிறது.<br>
            6. C' வழியே CA-க்கு இணையாக ஒரு கோடு வரைக. அது நீட்டப்பட்ட BA-ஐ <b>A'</b> இல் வெட்டுகிறது.<br>
            7. இப்போது கிடைக்கும் <b>ΔA'BC'</b> என்பது தேவையான வடிவொத்த முக்கோணம் ஆகும்.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              வடிவொத்த முக்கோணம் ΔA'BC' (அளவு காரணி 7/4 > 1) வெற்றிகரமாக வரையப்பட்டது!
            </div>
          </div>`,
          ansTamil: "அளவு காரணி 7/4 > 1 கொண்ட வடிவொத்த முக்கோணம் ΔA'BC' வெற்றிகரமாக வரையப்பட்டது."
        },
        {
          id: "m_tm_4_2_12",
          blackboard: {"title":"இரு தொடுகோடுகள் வரைதல் • PA = PB = 4 செ.மீ","engTitle":"Construct Two Tangents • PA = PB = 4 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: வட்டம், OP = 5 செ.மீ & ஏன் துணை வட்டம்?","badgeEn":"📌 Step 1: Draw Circle, OP = 5 cm & Why Second Circle?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">1. O-வை மையமாகக் கொண்டு <b>r = 3 செ.மீ</b> ஆர வட்டம் வரைந்து, <b>OP = 5 செ.மீ</b> குறிக்க.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் OP விட்டமாகக் கொண்ட இரண்டாவது வட்டம்?</b> அரைவட்டத்தில் அமையும் கோணம் 90°! எனவே வெட்டும் புள்ளிகள் A, B-ல் ∠OAP = ∠OBP = 90° ஆகி PA, PB துல்லியமான தொடுகோடுகளாகும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">1. Draw a circle of radius <b>r = 3 cm</b> with centre O, and mark <b>OP = 5 cm</b>.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Draw a Second Circle on Diameter OP?</b> Because angle in a semicircle is 90°! At intersections A and B, ∠OAP = ∠OBP = 90°, ensuring PA and PB are true tangents!</div></div>","audioScriptEn":"Step 1. Draw a circle of radius 3 cm with centre O and mark point P at O P equals 5 cm. Why do we bisect O P and draw a second circle with O P as diameter? Because the angle in a semicircle is 90 degrees, which guarantees radius O A is perpendicular to P A at the intersection point!","audioScriptTa":"படி 1. O-வை மையமாகக் கொண்டு 3 சென்டிமீட்டர் ஆர வட்டம் வரைந்து O P சமம் 5 சென்டிமீட்டர் குறிக்கவும். அடுத்து ஏன் O P-க்கு மையக்குத்துக்கோடு வரைந்து அதை விட்டமாகக் கொண்டு இரண்டாவது வட்டம் வரைகிறோம்? ஏனெனில் அரைவட்டத்தில் அமையும் கோணம் 90 டிகிரி என்பதால் ஆரம் தொடுகோட்டிற்குச் செங்குத்தாக அமையும்!"},{"stepNum":2,"badge":"📐 படி 2: மையக்குத்துக்கோடு & தொடுகோடுகள் PA, PB","badgeEn":"📐 Step 2: Bisect OP, Intersect at A, B & Join PA, PB","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">2. OP-க்கு மையக்குத்துக்கோடு வரைந்து நடுப்புள்ளி <b>M</b> காண்க.</div><div class=\"bb-line\">3. M-ஐ மையமாகவும் MO = MP-ஐ ஆரமாகவும் கொண்டு வட்டம் வரைக.</div><div class=\"bb-line\">4. இரு வட்டங்களும் வெட்டும் புள்ளிகள் <b>A, B</b>-ஐ P-உடன் இணைக்க (PA, PB).</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">2. Draw perpendicular bisector of OP to find midpoint <b>M</b>.</div><div class=\"bb-line\">3. With M as centre and radius MO = MP, draw the second circle.</div><div class=\"bb-line\">4. Mark intersections <b>A, B</b> and join <b>PA</b> and <b>PB</b>.</div></div>","audioScriptEn":"Step 2. Draw the perpendicular bisector of O P to find midpoint M. With M as centre and radius M O, draw a circle cutting the first circle at points A and B. Join P A and P B—these are the required tangents.","audioScriptTa":"படி 2. O P-க்கு மையக்குத்துக்கோடு வரைந்து நடுப்புள்ளி M-ஐக் காண்க. M-ஐ மையமாகவும் M O-வை ஆரமாகவும் கொண்டு வட்டம் வரைந்து, அது முதல் வட்டத்தை வெட்டும் புள்ளிகள் A, B-ஐ P-உடன் இணைக்கவும். P A மற்றும் P B தேவையான தொடுகோடுகள் ஆகும்."},{"stepNum":3,"badge":"⭐ படி 3: பிதாகரஸ் சரிபார்ப்பு (PA = PB = 4 செ.மீ)","badgeEn":"⭐ Step 3: Verify Length by Pythagoras (PA = PB = 4 cm)","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">செங்கோண ΔOAP-ல் பிதாகரஸ் தேற்றப்படி:</div><div class=\"bb-line\">PA = √(OP² − OA²) = √(5² − 3²) = √(25 − 9) = √16 = <b>4 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">தொடுகோடு நீளம்: PA = PB = 4 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Verify in right ΔOAP using Pythagoras Theorem:</div><div class=\"bb-line\">PA = √(OP² − OA²) = √(5² − 3²) = √(25 − 9) = √16 = <b>4 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Tangent Lengths: PA = PB = 4 cm (Verified)</div></div>","audioScriptEn":"Step 3. Verify the measured length using Pythagoras Theorem in right triangle O A P: P A equals square root of 5 squared minus 3 squared, which equals square root of 16 equals 4 cm. Both tangents P A and P B measure 4 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. பிதாகரஸ் தேற்றப்படி சரிபார்ப்போம்: P A சமம் ரூட் 5 ஸ்கொயர் கழித்தல் 3 ஸ்கொயர் சமம் ரூட் 16 சமம் 4 சென்டிமீட்டர். அளக்கப்பட்ட தொடுகோடுகளின் நீளம் P A சமம் P B சமம் 4 சென்டிமீட்டர் எனச் சரிபார்க்கப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "3 சென்டிமீட்டர் ஆரமுள்ள வட்டத்திற்கு மையத்திலிருந்து 5 சென்டிமீட்டர் தொலைவிலுள்ள புள்ளி P-லிருந்து இரு தொடுகோடுகள் வரைந்து நீளம் அளப்போம். படி 1: O-வை மையமாகக் கொண்டு 3 சென்டிமீட்டர் ஆர வட்டம் வரைந்து O P சமம் 5 சென்டிமீட்டர் குறிக்கவும். படி 2: O P-க்கு மையக்குத்துக்கோடு வரைந்து நடுப்புள்ளி M-ஐக் கொண்டு M O ஆரத்தில் ஏன் இரண்டாவது வட்டம் வரைகிறோம்? ஏனெனில் அரைவட்டத்தில் அமையும் கோணம் 90 டிகிரி என்பதால் வெட்டும் புள்ளிகள் A, B-யில் கோணம் O A P மற்றும் O B P சமம் 90 டிகிரி ஆகி P A, P B சரியான தொடுகோடுகளாக அமையும்! படி 3: P A, P B-ஐ இணைத்து பிதாகரஸ் தேற்றத்தால் சரிபார்த்தால் P A சமம் P B சமம் ரூட் 5 ஸ்கொயர் கழித்தல் 3 ஸ்கொயர் சமம் 4 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "8m",
          mark: "8 மதிப்பெண்",
          is8Mark: true,
          examYear: "2024",
          examTag: "அரசுப் பொதுத்தேர்வு (வினா 43)",
          isImportant: true,
          q: "3 செ.மீ ஆரமுள்ள வட்டம் வரைக. வட்டத்தின் மையத்திலிருந்து 5 செ.மீ தொலைவில் உள்ள புள்ளியைக் குறித்து, அப்புள்ளியிலிருந்து வட்டத்திற்கு இரு தொடுகோடுகள் வரைக. மேலும் தொடுகோடுகளின் நீளங்களை அளந்து எழுதுக.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்டவை:</b><br>
            ஆரம் r = 3 செ.மீ; புள்ளி P-ன் தொலைவு OP = d = 5 செ.மீ.<br><br>
            <b>படிநிலை 1: உதவிப் படம் (Rough Diagram):</b><br>
            மையம் O, ஆரம் 3 செ.மீ கொண்ட வட்டம் வரைக. வெளிப்புள்ளி P-லிருந்து PA, PB தொடுகோடுகள் வரைக.<br><br>
            <b>படிநிலை 2: உண்மைப் படம் வரைமுறை (Steps of Construction):</b><br>
            1. 'O'-வை மையமாகக் கொண்டு <b>3 செ.மீ ஆரமுள்ள வட்டம்</b> வரைக.<br>
            2. <b>OP = 5 செ.மீ</b> அளவில் நேர்க்கோடு வரைக.<br>
            3. OP-க்கு மையக்குத்துக்கோடு வரைந்து, அதன் நடுப்புள்ளி <b>M</b>-ஐக் காண்க.<br>
            4. 'M'-ஐ மையமாகவும், <b>MO = MP</b>-ஐ ஆரமாகவும் கொண்டு மற்றொரு வட்டம் வரைக.<br>
            5. இவ்விரண்டு வட்டங்களும் வெட்டும் புள்ளிகளை <b>A</b> மற்றும் <b>B</b> எனக் குறிக்க.<br>
            6. <b>PA</b> மற்றும் <b>PB</b>-ஐ இணைக்க. இவை தேவையான தொடுகோடுகள் ஆகும்.<br><br>
            <b>படிநிலை 3: தொடுகோட்டின் நீளத்தை அளத்தல் & சரிபார்த்தல் (Calculation):</b><br>
            செங்கோண முக்கோணம் ΔOAP-ல் (பிதாகரஸ் தேற்றப்படி):<br>
            PA = √(OP² - OA²)<br>
            PA = √(5² - 3²) = √(25 - 9) = √16 = <b>4 செ.மீ</b>.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              அளக்கப்பட்ட தொடுகோட்டின் நீளம்: PA = PB = 4 செ.மீ (சரிபார்க்கப்பட்டது).
            </div>
          </div>`,
          ansTamil: "மையத்திலிருந்து 5 செ.மீ தொலைவில் உள்ள புள்ளியிலிருந்து வரையப்பட்ட இரு தொடுகோடுகளின் நீளம் PA = PB = 4 செ.மீ."
        }
      ]
    },

    // -------------------------------------------------------------
    // கூடுதல் பயிற்சி வினாக்கள் (பாடப்பகுதி உள்வினாக்கள்)
    // -------------------------------------------------------------
    {
      id: "sec_math_tm_u4_add_practice",
      title: "கூடுதல் பயிற்சி வினாக்கள் (பாடப்பகுதி உள்வினாக்கள்)",
      author: "அலகு 4: வடிவியல் - கூடுதல் தேர்வுப் பயிற்சி",
      questions: [
        {
          id: "m_tm_u4_add_q1",
          blackboard: {"title":"வடிவொத்த முக்கோணப் பரப்பளவு • 9 : 25","engTitle":"Area Ratio of Similar Triangles • 9 : 25","steps":[{"stepNum":1,"badge":"📌 படி 1: சூத்திரம் & ஏன் வர்க்கம் செய்கிறோம்?","badgeEn":"📌 Step 1: Formula & Why Square the Side Ratio?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ஒத்த பக்கங்களின் விகிதம் s₁ : s₂ = <b>3 : 5</b></div><div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\"><b>தேற்றம்:</b> பரப்பு(Δ₁) / பரப்பு(Δ₂) = (s₁ / s₂)²</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் வர்க்கம்?</b> பரப்பளவு = ½ × அடிப்பக்கம் × உயரம்; அடிப்பக்கமும் உயரமும் 3:5 விகிதத்தில் மாறுவதால் (3/5)² ஆகிறது!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Ratio of corresponding sides s₁ : s₂ = <b>3 : 5</b></div><div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\"><b>Theorem:</b> Area(Δ₁) / Area(Δ₂) = (s₁ / s₂)²</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Square It?</b> Area = ½ × base × height (2 dimensions), so both base and height scale by 3/5, giving (3/5)²!</div></div>","audioScriptEn":"Step 1. We are given side ratio 3 to 5 and asked for the area ratio. Why do we square the side ratio? Because area depends on two lengths, base and height, and both scale by 3 by 5 in similar triangles!","audioScriptTa":"படி 1. ஒத்த பக்கங்களின் விகிதம் 3 க்கு 5 எனக் கொடுக்கப்பட்டு பரப்பளவு விகிதம் கேட்கப்பட்டுள்ளது. இங்கே ஏன் பக்க விகிதத்தை வர்க்கம் செய்கிறோம்? ஏனெனில் பரப்பளவு என்பது அடிப்பக்கம் மற்றும் உயரம் ஆகிய இரு அளவுகளைப் பொறுத்தது!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 9 : 25","badgeEn":"⭐ Step 2: Calculate Area Ratio = 9 : 25","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">பரப்பு(Δ₁) / பரப்பு(Δ₂) = (3 / 5)² = 3² / 5² = <b>9 / 25</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: பரப்பளவுகளின் விகிதம் = 9 : 25</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Area(Δ₁) / Area(Δ₂) = (3 / 5)² = 3² / 5² = <b>9 / 25</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Ratio of Areas = 9 : 25</div></div>","audioScriptEn":"Step 2. Squaring 3 by 5 gives 9 by 25. Therefore, the ratio of their areas is 9 to 25! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. 3 கீழ் 5-ஐ வர்க்கப்படுத்தினால் 9 கீழ் 25 கிடைக்கும். எனவே அவற்றின் பரப்பளவுகளின் விகிதம் 9 க்கு 25 ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "இரு வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்களின் விகிதம் 3 க்கு 5 எனில், அவற்றின் பரப்பளவுகளின் விகிதம் காண்போம். இங்கே எந்தச் சூத்திரத்தை ஏன் பயன்படுத்த வேண்டும்? வடிவொத்த முக்கோணங்களின் பரப்பளவுத் தேற்றப்படி: பரப்பளவு 1 கீழ் பரப்பளவு 2 சமம் பக்கம் 1 கீழ் பக்கம் 2 முழுவதின் வர்க்கம்! ஏன் வர்க்கம் செய்கிறோம்? ஏனெனில் பரப்பளவு என்பது அடிப்பக்கம் பெருக்கல் உயரம் என்ற இரு பரிமாண அளவு என்பதால் இரு அளவுகளும் விகிதத்தில் மாறும்! எனவே 3 கீழ் 5 முழுவதின் வர்க்கம் சமம் 9 கீழ் 25. பரப்பளவுகளின் விகிதம் 9 க்கு 25 ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "இரு வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்களின் விகிதம் 3 : 5 எனில், அவற்றின் பரப்பளவுகளின் விகிதத்தைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>வடிவொத்த முக்கோணங்களின் தேற்றம்:</b><br>
            இரு வடிவொத்த முக்கோணங்களின் பரப்பளவுகளின் விகிதமானது, அவற்றின் ஒத்த பக்கங்களின் வர்க்கங்களின் விகிதத்திற்குச் சமம்.<br><br>
            <b>கொடுக்கப்பட்டவை:</b><br>
            ஒத்த பக்கங்களின் விகிதம் = s₁ : s₂ = 3 : 5<br><br>
            <b>கணக்கீடு:</b><br>
            பரப்பளவு(Δ₁) / பரப்பளவு(Δ₂) = (s₁ / s₂)²<br>
            பரப்பளவு(Δ₁) / பரப்பளவு(Δ₂) = (3 / 5)² = <b>9 / 25</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              அவற்றின் பரப்பளவுகளின் விகிதம் = 9 : 25
            </div>
          </div>`,
        },
        {
          id: "m_tm_u4_add_q2",
          blackboard: {"title":"ஆரம் & தொடுகோடு கோணம் • ∠OPT = 90°","engTitle":"Angle Between Radius & Tangent • 90°","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & தேற்றத் தேர்வு","badgeEn":"📐 Step 1: Diagram & Why Radius Length Doesn't Affect Angle","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"240\" height=\"150\" viewBox=\"0 0 240 150\" style=\"background:#ffffff; border-radius:8px;\"><circle cx=\"80\" cy=\"75\" r=\"50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"80\" cy=\"75\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"65\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">O</text><line x1=\"80\" y1=\"75\" x2=\"130\" y2=\"75\" stroke=\"#16a34a\" stroke-width=\"2.5\" /><text x=\"92\" y=\"68\" font-size=\"11\" font-weight=\"700\" fill=\"#166534\">r = 7 cm</text><circle cx=\"130\" cy=\"75\" r=\"3.5\" fill=\"#dc2626\" /><text x=\"135\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">P</text><line x1=\"130\" y1=\"20\" x2=\"130\" y2=\"130\" stroke=\"#7c3aed\" stroke-width=\"2.5\" /><text x=\"138\" y=\"30\" font-size=\"13\" font-weight=\"700\" fill=\"#7c3aed\">T</text><rect x=\"120\" y=\"65\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"145\" y=\"100\" font-size=\"12\" font-weight=\"700\" fill=\"#dc2626\">90°</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் இந்தத் தேற்றம்?</b> வட்டத்தின் ஆரம் எவ்வளவாக (7 செ.மீ) இருந்தாலும், தொடுபுள்ளியில் ஆரம் எப்போதும் தொடுகோட்டிற்கு <b>செங்குத்து</b> ஆகும்!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"240\" height=\"150\" viewBox=\"0 0 240 150\" style=\"background:#ffffff; border-radius:8px;\"><circle cx=\"80\" cy=\"75\" r=\"50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"80\" cy=\"75\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"65\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">O</text><line x1=\"80\" y1=\"75\" x2=\"130\" y2=\"75\" stroke=\"#16a34a\" stroke-width=\"2.5\" /><text x=\"92\" y=\"68\" font-size=\"11\" font-weight=\"700\" fill=\"#166534\">r = 7 cm</text><circle cx=\"130\" cy=\"75\" r=\"3.5\" fill=\"#dc2626\" /><text x=\"135\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">P</text><line x1=\"130\" y1=\"20\" x2=\"130\" y2=\"130\" stroke=\"#7c3aed\" stroke-width=\"2.5\" /><text x=\"138\" y=\"30\" font-size=\"13\" font-weight=\"700\" fill=\"#7c3aed\">T</text><rect x=\"120\" y=\"65\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"145\" y=\"100\" font-size=\"12\" font-weight=\"700\" fill=\"#dc2626\">90°</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Key Concept:</b> Regardless of the radius (7 cm), the radius through the point of contact is ALWAYS perpendicular to the tangent!</div></div>","audioScriptEn":"Step 1. Look at the diagram. Notice 7 cm is given for the radius, yet it does not change the angle! Why? Because by the Tangent-Radius Theorem, any radius meeting a tangent at the point of contact P is perpendicular to it.","audioScriptTa":"படி 1. படத்தைக் கவனியுங்கள். ஆரம் 7 சென்டிமீட்டர் எனக் கொடுக்கப்பட்டிருந்தாலும் அது கோணத்தை மாற்றாது! ஏனெனில் தொடுபுள்ளி P-யில் ஆரம் எப்போதும் தொடுகோட்டிற்குச் செங்குத்தாகவே இருக்கும்."},{"stepNum":2,"badge":"⭐ படி 2: முடிவு ∠OPT = 90°","badgeEn":"⭐ Step 2: Final Answer ∠OPT = 90°","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">ஆரம் OP ⊥ தொடுகோடு PT</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: ∠OPT = 90°</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Radius OP ⊥ Tangent PT</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: ∠OPT = 90°</div></div>","audioScriptEn":"Step 2. Since O P is perpendicular to P T, the angle between them is 90 degrees! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. ஆரம் O P செங்குத்து தொடுகோடு P T என்பதால் அவற்றுக்கு இடைப்பட்ட கோணம் 90 டிகிரி ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "வட்டத்தின் புள்ளி P-ல் தொடுகோடு P T வரையப்படுகிறது, ஆரம் O P சமம் 7 சென்டிமீட்டர். O P மற்றும் P T-க்கு இடைப்பட்ட கோணம் காண்போம். இங்கே கோணம் காண 7 சென்டிமீட்டர் என்ற மதிப்பு தேவையில்லை, ஏன்? தொடுபுள்ளி ஆரம் செங்குத்துத் தேற்றப்படி, வட்டத்தின் ஆரம் எவ்வளவாக இருந்தாலும் தொடுபுள்ளியில் ஆரம் எப்போதும் தொடுகோட்டிற்கு 90 டிகிரி செங்குத்தாகவே இருக்கும்! எனவே கோணம் O P T சமம் 90 டிகிரி ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          diagramSvg: true,
          diagram: true,
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "வட்டத்தின் பரிதியிலுள்ள புள்ளி P-ல் ஒரு தொடுகோடு PT வரையப்படுகிறது. வட்டத்தின் ஆரம் OP = 7 செ.மீ எனில், ஆரம் OP மற்றும் தொடுகோடு PT ஆகியவற்றிற்கு இடைப்பட்ட கோணத்தைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <div style="text-align:center; margin:10px 0;">
              <svg width="240" height="150" viewBox="0 0 240 150" style="background:#ffffff; border:1px solid #e2e8f0; border-radius:8px;">
                <!-- Circle -->
                <circle cx="80" cy="75" r="50" fill="none" stroke="#2563eb" stroke-width="2.5" />
                <!-- Center O -->
                <circle cx="80" cy="75" r="3.5" fill="#1e40af" />
                <text x="65" y="70" font-size="13" font-weight="700" fill="#1e40af">O</text>
                <!-- Radius OP -->
                <line x1="80" y1="75" x2="130" y2="75" stroke="#16a34a" stroke-width="2.5" />
                <text x="94" y="68" font-size="11" font-weight="700" fill="#166534">ஆரம் = 7 செ.மீ</text>
                <!-- Point P -->
                <circle cx="130" cy="75" r="3.5" fill="#dc2626" />
                <text x="135" y="70" font-size="13" font-weight="700" fill="#dc2626">P</text>
                <!-- Tangent PT -->
                <line x1="130" y1="20" x2="130" y2="130" stroke="#7c3aed" stroke-width="2.5" />
                <text x="138" y="30" font-size="13" font-weight="700" fill="#7c3aed">T</text>
                <!-- Right angle symbol at P -->
                <rect x="120" y="65" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.5" />
                <text x="145" y="100" font-size="12" font-weight="700" fill="#dc2626">90°</text>
              </svg>
            </div>
            <b>தொடுகோடு தேற்றம்:</b><br>
            வட்டத்தின் தொடுபுள்ளியில் வரையப்படும் ஆரமானது தொடுகோட்டிற்குச் செங்குத்தாக அமையும்.<br><br>
            <b>முடிவு:</b><br>
            ஆரம் OP ⊥ தொடுகோடு PT<br>
            எனவே, ∠OPT = <b>90°</b>.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              OP மற்றும் தொடுகோட்டிற்கு இடைப்பட்ட கோணம் = 90°
            </div>
          </div>`,
        },
        {
          id: "m_tm_u4_add_q3",
          blackboard: {"title":"கர்ணம் & பரப்பளவு • AC = 10 செ.மீ, பரப்பு = 24 செ.மீ²","engTitle":"Hypotenuse & Area • AC = 10 cm, Area = 24 cm²","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & பிதாகரஸ் தேற்றத்தால் AC காணுதல்","badgeEn":"📐 Step 1: Diagram & Find AC (Why Pythagoras?)","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"220\" height=\"150\" viewBox=\"0 0 220 150\" style=\"background:#ffffff; border-radius:8px;\"><polygon points=\"40,120 180,120 40,30\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><rect x=\"40\" y=\"106\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"25\" y=\"25\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">A</text><text x=\"20\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">B (90°)</text><text x=\"185\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">C</text><text x=\"10\" y=\"80\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">AB = 6 cm</text><text x=\"95\" y=\"138\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">BC = 8 cm</text><text x=\"115\" y=\"65\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">AC = 10 cm</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் பிதாகரஸ்?</b> ∠B = 90° என்பதால் இரு பக்கங்களிலிருந்து கர்ணம் AC காண AC² = AB² + BC² பயன்படுகிறது.</div><div class=\"bb-line\" style=\"margin-top:4px; color:#fde047;\">AC² = 6² + 8² = 36 + 64 = 100 ⇒ <b>AC = 10 செ.மீ</b></div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"220\" height=\"150\" viewBox=\"0 0 220 150\" style=\"background:#ffffff; border-radius:8px;\"><polygon points=\"40,120 180,120 40,30\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><rect x=\"40\" y=\"106\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"25\" y=\"25\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">A</text><text x=\"20\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">B (90°)</text><text x=\"185\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">C</text><text x=\"10\" y=\"80\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">AB = 6 cm</text><text x=\"95\" y=\"138\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">BC = 8 cm</text><text x=\"115\" y=\"65\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">AC = 10 cm</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Why Pythagoras?</b> Since ∠B = 90°, we find hypotenuse AC directly from the two legs: AC² = AB² + BC².</div><div class=\"bb-line\" style=\"margin-top:4px; color:#fde047;\">AC² = 6² + 8² = 36 + 64 = 100 ⇒ <b>AC = 10 cm</b></div></div>","audioScriptEn":"Step 1. Look at the right triangle diagram with angle B equals 90 degrees. To find the hypotenuse A C from legs 6 cm and 8 cm, we use Pythagoras Theorem: A C squared equals 6 squared plus 8 squared equals 36 plus 64 equals 100. Taking the square root gives A C equals 10 cm.","audioScriptTa":"படி 1. கோணம் B சமம் 90 டிகிரி கொண்ட செங்கோண முக்கோணப் படத்தைப் பாருங்கள். 6 மற்றும் 8 சென்டிமீட்டர் பக்கங்களிலிருந்து கர்ணம் A C காண பிதாகரஸ் தேற்றப்படி A C ஸ்கொயர் சமம் 6 ஸ்கொயர் கூட்டல் 8 ஸ்கொயர் சமம் 36 கூட்டல் 64 சமம் 100. எனவே A C சமம் 10 சென்டிமீட்டர்."},{"stepNum":2,"badge":"⭐ படி 2: பரப்பளவு (½ × b × h) & முடிவு","badgeEn":"⭐ Step 2: Area Formula (Why ½ × b × h?) & Result","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\" style=\"color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் ½ × அடிப்பக்கம் × உயரம்?</b> AB மற்றும் BC 90° செங்குத்தாக உள்ளதால் அவையே உயரமும் அடிப்பக்கமும் ஆகும்!</div><div class=\"bb-line\" style=\"margin-top:6px;\">பரப்பளவு = ½ × 8 × 6 = 4 × 6 = <b>24 செ.மீ²</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">AC = 10 செ.மீ | பரப்பளவு = 24 செ.மீ²</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\" style=\"color:#93c5fd; font-size:13.5px;\">💡 <b>Why ½ × base × height?</b> Because AB ⊥ BC at 90°, BC is the base and AB is already the exact perpendicular height!</div><div class=\"bb-line\" style=\"margin-top:6px;\">Area = ½ × 8 × 6 = 4 × 6 = <b>24 cm²</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">AC = 10 cm | Area = 24 cm²</div></div>","audioScriptEn":"Step 2. Next, why is the area formula half base times height so easy here? Because angle B is 90 degrees, side B C is the base and side A B is already the exact perpendicular height! So Area equals half times 8 times 6, which equals 24 square cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. அடுத்து பரப்பளவு காண ஏன் அரை பெருக்கல் அடிப்பக்கம் பெருக்கல் உயரம் சூத்திரம் எளிதாகப் பொருந்துகிறது? ஏனெனில் கோணம் B சமம் 90 டிகிரி என்பதால் B C அடிப்பக்கமாகவும் A B நேரடிச் செங்குத்து உயரமாகவும் அமைகிறது! எனவே பரப்பளவு சமம் அரை பெருக்கல் 8 பெருக்கல் 6 சமம் 24 சதுர சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "செங்கோண முக்கோணம் A B C-யில் கோணம் B சமம் 90 டிகிரி, A B சமம் 6 சென்டிமீட்டர், B C சமம் 8 சென்டிமீட்டர் எனில் கர்ணம் A C மற்றும் பரப்பளவு காண்போம். இங்கே ஏன் இரு வேறு சூத்திரங்களைப் பயன்படுத்துகிறோம்? முதலில் 90 டிகிரி கோணத்திற்கு எதிரேயுள்ள கர்ணம் A C-ஐக் காண பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்: A C சமம் ரூட் 6 ஸ்கொயர் கூட்டல் 8 ஸ்கொயர் சமம் ரூட் 100 சமம் 10 சென்டிமீட்டர். அடுத்து பரப்பளவு காண, A B மற்றும் B C செங்குத்தாக உள்ளதால் அரை பெருக்கல் அடிப்பக்கம் பெருக்கல் உயரம் என்ற சூத்திரத்தைப் பயன்படுத்தி அரை பெருக்கல் 8 பெருக்கல் 6 சமம் 24 சதுர சென்டிமீட்டர் எனக் காண்கிறோம்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          diagramSvg: true,
          diagram: true,
          type: "5m",
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "செங்கோண முக்கோணம் ABC-ல் ∠B = 90°, AB = 6 செ.மீ மற்றும் BC = 8 செ.மீ எனில், கர்ணம் AC-ன் நீளம் மற்றும் முக்கோணத்தின் பரப்பளவைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <div style="text-align:center; margin:10px 0;">
              <svg width="220" height="150" viewBox="0 0 220 150" style="background:#ffffff; border:1px solid #e2e8f0; border-radius:8px;">
                <!-- Triangle ABC -->
                <polygon points="40,120 180,120 40,30" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
                <!-- Right angle at B -->
                <rect x="40" y="106" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="1.5" />
                <!-- Labels -->
                <text x="25" y="25" font-size="13" font-weight="700" fill="#1e40af">A</text>
                <text x="20" y="132" font-size="13" font-weight="700" fill="#dc2626">B (90°)</text>
                <text x="185" y="132" font-size="13" font-weight="700" fill="#1e40af">C</text>
                <text x="6" y="80" font-size="11" font-weight="700" fill="#1e40af">6 செ.மீ</text>
                <text x="95" y="138" font-size="11" font-weight="700" fill="#1e40af">8 செ.மீ</text>
                <text x="115" y="65" font-size="12" font-weight="800" fill="#15803d">AC = ?</text>
              </svg>
            </div>
            <b>படி 1: பிதாகரஸ் தேற்றத்தைப் பயன்படுத்திக் கர்ணம் AC-ஐக் காண்க:</b><br>
            செங்கோண ΔABC-ல் ∠B = 90°:<br>
            AC² = AB² + BC²<br>
            AC² = 6² + 8²<br>
            AC² = 36 + 64 = 100<br>
            AC = √100 = <b>10 செ.மீ</b><br><br>
            <b>படி 2: முக்கோணத்தின் பரப்பளவைக் காண்க:</b><br>
            பரப்பளவு = (1 / 2) × அடிப்பக்கம் × உயரம்<br>
            பரப்பளவு = (1 / 2) × BC × AB<br>
            பரப்பளவு = (1 / 2) × 8 × 6 = 4 × 6 = <b>24 செ.மீ²</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              கர்ணம் AC = 10 செ.மீ &nbsp;|&nbsp; முக்கோணத்தின் பரப்பளவு = 24 செ.மீ²
            </div>
          </div>`,
        }        ,
        {
          id: "m_tm_u4_add_q4",
          blackboard: {"title":"வடிவொத்த முக்கோணப் பரப்பளவு • 16 : 49","engTitle":"Area Ratio of Similar Triangles • 16 : 49","steps":[{"stepNum":1,"badge":"📌 படி 1: சூத்திரத் தேர்வு & காரணம்","badgeEn":"📌 Step 1: Choose Formula & Why It Works","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• பக்க விகிதம் s₁ : s₂ = <b>4 : 7</b></div><div class=\"bb-line\" style=\"color:#fde047;\"><b>சூத்திரம்:</b> பரப்பு(Δ₁) / பரப்பு(Δ₂) = (s₁ / s₂)²</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன்?</b> வடிவொத்த முக்கோணங்களில் அடிப்பக்கமும் உயரமும் 4:7 விகிதத்தில் உள்ளதால் பரப்பளவு (4/7)² விகிதத்தில் இருக்கும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Side ratio s₁ : s₂ = <b>4 : 7</b></div><div class=\"bb-line\" style=\"color:#fde047;\"><b>Formula:</b> Area(Δ₁) / Area(Δ₂) = (s₁ / s₂)²</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why?</b> Since both base and height scale by 4/7 in similar triangles, area scales by (4/7)²!</div></div>","audioScriptEn":"Step 1. The sides ratio is 4 to 7. To find the area ratio, we use the Similar Triangles Area Theorem: Area 1 by Area 2 equals side 1 by side 2 whole squared, because both base and height scale by 4 by 7.","audioScriptTa":"படி 1. பக்க விகிதம் 4 க்கு 7. பரப்பளவு விகிதம் காண வடிவொத்த முக்கோணப் பரப்பளவுத் தேற்றம் பரப்பு 1 கீழ் பரப்பு 2 சமம் பக்கம் 1 கீழ் பக்கம் 2 முழுவதின் வர்க்கம் பயன்படுத்துகிறோம்."},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 16 : 49","badgeEn":"⭐ Step 2: Calculate Area Ratio = 16 : 49","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">பரப்பு(Δ₁) / பரப்பு(Δ₂) = (4 / 7)² = 4² / 7² = <b>16 / 49</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: பரப்பளவுகளின் விகிதம் = 16 : 49</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Area(Δ₁) / Area(Δ₂) = (4 / 7)² = 4² / 7² = <b>16 / 49</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Ratio of Areas = 16 : 49</div></div>","audioScriptEn":"Step 2. Squaring 4 gives 16, and squaring 7 gives 49. Therefore, the ratio of their areas is 16 to 49! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. 4-ன் வர்க்கம் 16, 7-ன் வர்க்கம் 49. எனவே அவற்றின் பரப்பளவுகளின் விகிதம் 16 க்கு 49 ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "இரு வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்களின் விகிதம் 4 க்கு 7 எனில் அவற்றின் பரப்பளவுகளின் விகிதம் காண்போம். இங்கே எந்தச் சூத்திரத்தை ஏன் பயன்படுத்த வேண்டும்? வடிவொத்த முக்கோணங்களின் பரப்பளவுகள் அவற்றின் ஒத்த பக்கங்களின் வர்க்கங்களின் விகிதத்திற்குச் சமம், ஏனெனில் பரப்பளவு இரு பரிமாண அளவு! எனவே 4 கீழ் 7 முழுவதின் வர்க்கம் சமம் 16 கீழ் 49. பரப்பளவுகளின் விகிதம் 16 க்கு 49 ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "இரு வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்களின் விகிதம் 4 : 7 எனில், அவற்றின் பரப்பளவுகளின் விகிதத்தைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>வடிவொத்த முக்கோணங்களின் தேற்றம்:</b><br>
            இரு வடிவொத்த முக்கோணங்களின் பரப்பளவுகளின் விகிதமானது, அவற்றின் ஒத்த பக்கங்களின் வர்க்கங்களின் விகிதத்திற்குச் சமம்.<br><br>
            <b>கொடுக்கப்பட்டவை:</b><br>
            ஒத்த பக்கங்களின் விகிதம் = s₁ : s₂ = 4 : 7<br><br>
            <b>கணக்கீடு:</b><br>
            பரப்பளவு(Δ₁) / பரப்பளவு(Δ₂) = (s₁ / s₂)²<br>
            பரப்பளவு(Δ₁) / பரப்பளவு(Δ₂) = (4 / 7)² = <b>16 / 49</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              அவற்றின் பரப்பளவுகளின் விகிதம் = 16 : 49
            </div>
          </div>`,
        },
        {
          id: "m_tm_u4_add_q5",
          blackboard: {"title":"கர்ணம் காணுதல் • c = 15 செ.மீ","engTitle":"Find Hypotenuse • c = 15 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் பிதாகரஸ் தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Pythagoras Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• செங்குத்துப் பக்கங்கள் a = <b>9 செ.மீ</b>, b = <b>12 செ.மீ</b> | கர்ணம் c = ?</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் பிதாகரஸ் தேற்றம்?</b> 90° கோணத்தைத் தாங்கும் இரு செங்குத்துப் பக்கங்கள் கொடுக்கப்பட்டுள்ளதால் கர்ணம் காண c² = a² + b² பயன்படுகிறது!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Perpendicular legs a = <b>9 cm</b>, b = <b>12 cm</b> | Hypotenuse c = ?</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras Theorem?</b> Given the two perpendicular legs around 90°, c² = a² + b² directly computes the hypotenuse!</div></div>","audioScriptEn":"Step 1. The two perpendicular sides are a equals 9 cm and b equals 12 cm. Since they meet at 90 degrees and we want the hypotenuse c opposite the right angle, we apply Pythagoras Theorem: c squared equals a squared plus b squared.","audioScriptTa":"படி 1. இரு செங்குத்துப் பக்கங்கள் 9 சென்டிமீட்டர் மற்றும் 12 சென்டிமீட்டர். அவை 90 டிகிரியில் சந்திப்பதால் கர்ணம் c காண பிதாகரஸ் தேற்றம் c ஸ்கொயர் சமம் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் பயன்படுத்துகிறோம்."},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 15 செ.மீ","badgeEn":"⭐ Step 2: Calculate c = 15 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">c² = 9² + 12² = 81 + 144 = 225</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: கர்ணம் c = √225 = 15 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">c² = 9² + 12² = 81 + 144 = 225</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Hypotenuse c = √225 = 15 cm</div></div>","audioScriptEn":"Step 2. Calculate 9 squared plus 12 squared equals 81 plus 144 equals 225. Taking the square root of 225 gives 15 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. 9 ஸ்கொயர் கூட்டல் 12 ஸ்கொயர் சமம் 81 கூட்டல் 144 சமம் 225. ரூட் 225 சமம் 15 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "ஒரு செங்கோண முக்கோணத்தின் செங்குத்துப் பக்கங்கள் 9 சென்டிமீட்டர் மற்றும் 12 சென்டிமீட்டர் எனில் கர்ணம் காண்போம். இங்கே ஏன் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்? 90 டிகிரியில் சந்திக்கும் இரு செங்குத்துப் பக்கங்கள் கொடுக்கப்பட்டு அதற்கு எதிரேயுள்ள கர்ணம் கேட்கப்பட்டுள்ளதால் c ஸ்கொயர் சமம் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் என்பதே நேரடிச் சூத்திரம்! பிரதியிட 9 ஸ்கொயர் கூட்டல் 12 ஸ்கொயர் சமம் 81 கூட்டல் 144 சமம் 225. ரூட் 225 சமம் 15 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "ஒரு செங்கோண முக்கோணத்தின் செங்குத்துப் பக்கங்கள் 9 செ.மீ மற்றும் 12 செ.மீ எனில், அதன் கர்ணத்தைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்டவை:</b><br>
            செங்குத்துப் பக்கங்கள் a = 9 செ.மீ, b = 12 செ.மீ<br>
            கர்ணம் = c என்க.<br><br>
            <b>பிதாகரஸ் தேற்றப்படி:</b><br>
            c² = a² + b²<br>
            c² = 9² + 12²<br>
            c² = 81 + 144 = 225<br>
            c = √225 = <b>15 செ.மீ</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              கர்ணத்தின் நீளம் = 15 செ.மீ
            </div>
          </div>`,
        },
        {
          id: "m_tm_u4_add_q6",
          blackboard: {"title":"தேல்ஸ் தேற்றம் (முழுப் பக்கம்) • AE = 5 செ.மீ","engTitle":"Thales Theorem (Full-Side Form) • AE = 5 cm","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & ஏன் AD/AB = AE/AC வடிவம்?","badgeEn":"📐 Step 1: Diagram & Why Pick AD/AB = AE/AC?","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"200\" viewBox=\"0 0 340 220\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><polygon points=\"170,20 50,190 290,190\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><line x1=\"110\" y1=\"105\" x2=\"230\" y2=\"105\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><circle cx=\"170\" cy=\"20\" r=\"4\" fill=\"#1e40af\" /><text x=\"165\" y=\"14\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">A</text><circle cx=\"50\" cy=\"190\" r=\"4\" fill=\"#1e40af\" /><text x=\"35\" y=\"205\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">B</text><circle cx=\"290\" cy=\"190\" r=\"4\" fill=\"#1e40af\" /><text x=\"295\" y=\"205\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">C</text><circle cx=\"110\" cy=\"105\" r=\"4\" fill=\"#dc2626\" /><text x=\"90\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">D</text><circle cx=\"230\" cy=\"105\" r=\"4\" fill=\"#dc2626\" /><text x=\"240\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">E</text><text x=\"115\" y=\"60\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AD = 4</text><text x=\"55\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AB = 8</text><text x=\"205\" y=\"60\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\">AE = ?</text><text x=\"255\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AC = 10</text><text x=\"145\" y=\"125\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">DE ∥ BC</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் AD/AB = AE/AC?</b> இங்கே DB, EC கொடுக்கப்படாமல் முழு பக்கங்கள் AB = 8, AC = 10 கொடுக்கப்பட்டுள்ளன! எனவே தேல்ஸ் தேற்றத்தின் முழுப்பக்க வடிவம் நேரடியாகப் பொருந்தும்!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"200\" viewBox=\"0 0 340 220\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><polygon points=\"170,20 50,190 290,190\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><line x1=\"110\" y1=\"105\" x2=\"230\" y2=\"105\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><circle cx=\"170\" cy=\"20\" r=\"4\" fill=\"#1e40af\" /><text x=\"165\" y=\"14\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">A</text><circle cx=\"50\" cy=\"190\" r=\"4\" fill=\"#1e40af\" /><text x=\"35\" y=\"205\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">B</text><circle cx=\"290\" cy=\"190\" r=\"4\" fill=\"#1e40af\" /><text x=\"295\" y=\"205\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">C</text><circle cx=\"110\" cy=\"105\" r=\"4\" fill=\"#dc2626\" /><text x=\"90\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">D</text><circle cx=\"230\" cy=\"105\" r=\"4\" fill=\"#dc2626\" /><text x=\"240\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">E</text><text x=\"115\" y=\"60\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AD = 4 cm</text><text x=\"55\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AB = 8 cm</text><text x=\"205\" y=\"60\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\">AE = ?</text><text x=\"255\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AC = 10 cm</text><text x=\"145\" y=\"125\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">DE ∥ BC</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Why Pick AD/AB = AE/AC?</b> Here the full sides AB = 8 cm and AC = 10 cm are given (not DB and EC), so the full-side corollary of Thales Theorem solves it in one step!</div></div>","audioScriptEn":"Step 1. Look at what is given: D E is parallel to B C, and we know full sides A B equals 8 and A C equals 10, along with A D equals 4. Why do we pick the formula A D by A B equals A E by A C instead of A D by D B? Because full sides A B and A C are given directly!","audioScriptTa":"படி 1. இங்கே D E இணை B C என்பதோடு முழு பக்கங்கள் A B சமம் 8 மற்றும் A C சமம் 10 கொடுக்கப்பட்டுள்ளன. எனவே A D கீழ் D B என்பதற்குப் பதிலாக முழுப்பக்க தேல்ஸ் தேற்ற வடிவமான A D கீழ் A B சமம் A E கீழ் A C-ஐத் தேர்ந்தெடுக்கிறோம்!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை AE = 5 செ.மீ","badgeEn":"⭐ Step 2: Solve for AE = 5 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / 8 = AE / 10 &nbsp;⇒&nbsp; 1 / 2 = AE / 10</div><div class=\"bb-line\">2 × AE = 10 &nbsp;⇒&nbsp; AE = 10 / 2 = <b>5 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: AE = 5 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / 8 = AE / 10 &nbsp;⇒&nbsp; 1 / 2 = AE / 10</div><div class=\"bb-line\">2 × AE = 10 &nbsp;⇒&nbsp; AE = 10 / 2 = <b>5 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: AE = 5 cm</div></div>","audioScriptEn":"Step 2. Substitute values: 4 by 8 equals A E by 10. Simplify 4 by 8 to 1 by 2. Cross multiplying gives 2 A E equals 10, so A E equals 5 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. மதிப்புகளைப் பிரதியிட 4 கீழ் 8 சமம் A E கீழ் 10. சுருக்கினால் 1 கீழ் 2 சமம் A E கீழ் 10. எனவே A E சமம் 10 கீழ் 2 சமம் 5 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "முக்கோணம் A B C-யில் D E இணை B C. A B சமம் 8 சென்டிமீட்டர், A D சமம் 4 சென்டிமீட்டர், A C சமம் 10 சென்டிமீட்டர் எனில் A E காண்போம். இங்கே தேல்ஸ் தேற்றத்தின் எந்த வடிவத்தை ஏன் தேர்ந்தெடுக்கிறோம் எனக் கவனியுங்கள்! இங்கே கீழ்த்துண்டுகள் D B, E C கொடுக்கப்படாமல் முழு பக்கங்கள் A B மற்றும் A C கொடுக்கப்பட்டுள்ளன. எனவே A D கீழ் A B சமம் A E கீழ் A C என்ற வடிவத்தை நேரடியாகப் பயன்படுத்துகிறோம்! மதிப்புகளை இட்டால் 4 கீழ் 8 சமம் A E கீழ் 10, அதாவது 1 கீழ் 2 சமம் A E கீழ் 10. எனவே A E சமம் 10 கீழ் 2 சமம் 5 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          diagramSvg: true,
          diagram: true,
          type: "5m",
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "முக்கோணம் ABC-யில், D என்ற புள்ளி AB-யின் மீதும், E என்ற புள்ளி AC-யின் மீதும் அமைந்துள்ளன. DE ஆனது BC-க்கு இணை (DE ∥ BC) மற்றும் AB = 8 செ.மீ, AD = 4 செ.மீ, AC = 10 செ.மீ எனில், AE-யின் மதிப்பைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்டவை:</b><br>
            ΔABC-யில், DE ∥ BC.<br>
            AB = 8 செ.மீ, AD = 4 செ.மீ, AC = 10 செ.மீ<br><br>
            <b>வடிவியல் வரைபடம்:</b><br>
            <div style="text-align:center; margin:12px 0;">
              <svg width="340" height="220" viewBox="0 0 340 220" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <!-- Triangle ABC: A=(170, 20), B=(50, 190), C=(290, 190) -->
                <polygon points="170,20 50,190 290,190" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
                <!-- Line DE parallel to BC -->
                <line x1="110" y1="105" x2="230" y2="105" stroke="#dc2626" stroke-width="2.5" />
                <polygon points="175,105 165,100 168,105 165,110" fill="#dc2626" />
                <polygon points="175,190 165,185 168,190 165,195" fill="#2563eb" />
                <!-- Vertices -->
                <circle cx="170" cy="20" r="4" fill="#1e40af" />
                <text x="165" y="14" font-size="13" font-weight="800" fill="#1e40af">A</text>
                <circle cx="50" cy="190" r="4" fill="#1e40af" />
                <text x="35" y="205" font-size="13" font-weight="800" fill="#1e40af">B</text>
                <circle cx="290" cy="190" r="4" fill="#1e40af" />
                <text x="295" y="205" font-size="13" font-weight="800" fill="#1e40af">C</text>
                <circle cx="110" cy="105" r="4" fill="#dc2626" />
                <text x="90" y="108" font-size="13" font-weight="800" fill="#dc2626">D</text>
                <circle cx="230" cy="105" r="4" fill="#dc2626" />
                <text x="240" y="108" font-size="13" font-weight="800" fill="#dc2626">E</text>
                <!-- Length Labels -->
                <text x="110" y="60" font-size="11" font-weight="700" fill="#1d4ed8">AD = 4 செ.மீ</text>
                <text x="50" y="150" font-size="11" font-weight="700" fill="#1d4ed8">AB = 8 செ.மீ</text>
                <text x="200" y="60" font-size="11" font-weight="800" fill="#15803d">AE = 5 செ.மீ</text>
                <text x="250" y="150" font-size="11" font-weight="700" fill="#1d4ed8">AC = 10 செ.மீ</text>
                <text x="145" y="125" font-size="11" font-weight="700" fill="#b91c1c">DE ∥ BC</text>
              </svg>
            </div>
            <b>தேல்ஸ் தேற்றப்படி (அடிப்படை விகிதசமத் தேற்றம்):</b><br>
            AD / AB = AE / AC<br><br>
            <b>மதிப்புகளைப் பிரதியிட:</b><br>
            4 / 8 = AE / 10<br>
            1 / 2 = AE / 10<br><br>
            <b>குறுக்குப் பெருக்க:</b><br>
            2 × AE = 10<br>
            AE = 10 / 2 = <b>5 செ.மீ</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              AE-யின் நீளம் = 5 செ.மீ
            </div>
          </div>`,
        },
        {
          id: "m_tm_u4_add_q7",
          blackboard: {"title":"இரு தொடுகோடுகள் சமம் • PB = 8 செ.மீ","engTitle":"Two Tangents From External Point • PB = 8 cm","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & ஏன் PA = PB?","badgeEn":"📐 Step 1: Diagram & Why PA = PB?","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"200\" viewBox=\"0 0 340 220\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><circle cx=\"110\" cy=\"110\" r=\"55\" fill=\"#f8fafc\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"110\" cy=\"110\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"95\" y=\"115\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">O</text><circle cx=\"280\" cy=\"110\" r=\"4.5\" fill=\"#dc2626\" /><text x=\"290\" y=\"115\" font-size=\"14\" font-weight=\"800\" fill=\"#dc2626\">P</text><circle cx=\"145\" cy=\"68\" r=\"4\" fill=\"#16a34a\" /><text x=\"140\" y=\"60\" font-size=\"13\" font-weight=\"800\" fill=\"#16a34a\">A</text><circle cx=\"145\" cy=\"152\" r=\"4\" fill=\"#16a34a\" /><text x=\"140\" y=\"170\" font-size=\"13\" font-weight=\"800\" fill=\"#16a34a\">B</text><line x1=\"110\" y1=\"110\" x2=\"145\" y2=\"68\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><line x1=\"110\" y1=\"110\" x2=\"145\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><line x1=\"280\" y1=\"110\" x2=\"145\" y2=\"68\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><line x1=\"280\" y1=\"110\" x2=\"145\" y2=\"152\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><text x=\"205\" y=\"80\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">PA = 8</text><text x=\"205\" y=\"145\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">PB = 8</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>தேற்றம் & காரணம்:</b> ΔOAP மற்றும் ΔOBP இரண்டும் RHS விதிப்படி சர்வசமம் என்பதால், வெளிப்புள்ளி P-லிருந்து வரையப்படும் இரு தொடுகோடுகளும் எப்போதும் சமம் (<b>PA = PB</b>)!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"200\" viewBox=\"0 0 340 220\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><circle cx=\"110\" cy=\"110\" r=\"55\" fill=\"#f8fafc\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"110\" cy=\"110\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"95\" y=\"115\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">O</text><circle cx=\"280\" cy=\"110\" r=\"4.5\" fill=\"#dc2626\" /><text x=\"290\" y=\"115\" font-size=\"14\" font-weight=\"800\" fill=\"#dc2626\">P</text><circle cx=\"145\" cy=\"68\" r=\"4\" fill=\"#16a34a\" /><text x=\"140\" y=\"60\" font-size=\"13\" font-weight=\"800\" fill=\"#16a34a\">A</text><circle cx=\"145\" cy=\"152\" r=\"4\" fill=\"#16a34a\" /><text x=\"140\" y=\"170\" font-size=\"13\" font-weight=\"800\" fill=\"#16a34a\">B</text><line x1=\"110\" y1=\"110\" x2=\"145\" y2=\"68\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><line x1=\"110\" y1=\"110\" x2=\"145\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><line x1=\"280\" y1=\"110\" x2=\"145\" y2=\"68\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><line x1=\"280\" y1=\"110\" x2=\"145\" y2=\"152\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><text x=\"205\" y=\"80\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">PA = 8 cm</text><text x=\"205\" y=\"145\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">PB = 8 cm</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Theorem & Why:</b> Because right triangles ΔOAP and ΔOBP are congruent by RHS, the two tangents from external point P are ALWAYS equal: <b>PA = PB</b>!</div></div>","audioScriptEn":"Step 1. Look at the diagram showing tangents P A and P B from external point P. Why are they always equal? Because joining O to A, B, and P creates two congruent right triangles by R H S congruence, so P B equals P A!","audioScriptTa":"படி 1. வெளிப்புள்ளி P-லிருந்து வரையப்பட்ட P A மற்றும் P B தொடுகோடுகளின் படத்தைப் பாருங்கள். இவை இரண்டும் ஏன் எப்போதும் சமம்? O A P மற்றும் O B P ஆகிய செங்கோண முக்கோணங்கள் R H S விதிப்படி சர்வசமமாக இருப்பதால் P B சமம் P A ஆகும்!"},{"stepNum":2,"badge":"⭐ படி 2: முடிவு PB = 8 செ.மீ","badgeEn":"⭐ Step 2: Final Result PB = 8 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">PA = 8 செ.மீ மற்றும் PA = PB என்பதால்:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: தொடுகோடு PB = 8 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Since PA = PB and PA = 8 cm:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Tangent PB = 8 cm</div></div>","audioScriptEn":"Step 2. Given P A equals 8 cm, we immediately get P B equals 8 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. P A சமம் 8 சென்டிமீட்டர் என்பதால் P B சமம் 8 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "வெளிப்புள்ளி P-லிருந்து வட்டத்திற்கு P A, P B என்ற இரு தொடுகோடுகள் வரையப்பட்டுள்ளன. P A சமம் 8 சென்டிமீட்டர் எனில் P B காண்போம். இங்கே எந்தத் தேற்றம் ஏன் பயன்படுகிறது? வெளிப்புள்ளித் தொடுகோடு தேற்றப்படி, வட்டத்திற்கு வெளியே உள்ள ஒரு புள்ளியிலிருந்து வரையப்படும் இரு தொடுகோடுகளின் நீளங்கள் சமம்! ஏனெனில் முக்கோணங்கள் O A P மற்றும் O B P ஆகியவை R H S விதிப்படி சர்வசமமாகும். எனவே P B சமம் P A சமம் 8 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          diagramSvg: true,
          diagram: true,
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "வட்டத்திற்கு வெளியே உள்ள ஒரு புள்ளி P-யிலிருந்து PA மற்றும் PB என்ற இரு தொடுகோடுகள் வரையப்பட்டுள்ளன. PA = 8 செ.மீ எனில், தொடுகோடு PB-யின் நீளத்தைக் காண்க. பயன்படுத்திய தேற்றத்தைக் கூறுக.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்டவை:</b><br>
            வெளிப்புள்ளி P-யிலிருந்து வட்டத்திற்கு வரையப்பட்ட தொடுகோடுகள் PA, PB.<br>
            PA = 8 செ.மீ<br><br>
            <b>வடிவியல் வரைபடம்:</b><br>
            <div style="text-align:center; margin:12px 0;">
              <svg width="340" height="220" viewBox="0 0 340 220" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <!-- Circle: centre O=(110, 110), radius r=55 -->
                <circle cx="110" cy="110" r="55" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5" />
                <circle cx="110" cy="110" r="3.5" fill="#1e40af" />
                <text x="95" y="115" font-size="13" font-weight="800" fill="#1e40af">O</text>
                <!-- External Point P=(280, 110) -->
                <circle cx="280" cy="110" r="4.5" fill="#dc2626" />
                <text x="290" y="115" font-size="14" font-weight="800" fill="#dc2626">P</text>
                <!-- Contact points A and B -->
                <circle cx="145" cy="68" r="4" fill="#16a34a" />
                <text x="140" y="60" font-size="13" font-weight="800" fill="#16a34a">A</text>
                <circle cx="145" cy="152" r="4" fill="#16a34a" />
                <text x="140" y="170" font-size="13" font-weight="800" fill="#16a34a">B</text>
                <!-- Radii OA and OB -->
                <line x1="110" y1="110" x2="145" y2="68" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3,3" />
                <line x1="110" y1="110" x2="145" y2="152" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3,3" />
                <!-- Tangents PA and PB -->
                <line x1="280" y1="110" x2="145" y2="68" stroke="#dc2626" stroke-width="2.5" />
                <line x1="280" y1="110" x2="145" y2="152" stroke="#dc2626" stroke-width="2.5" />
                <!-- Center line OP -->
                <line x1="110" y1="110" x2="280" y2="110" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="2,2" />
                <!-- Tangent Lengths -->
                <text x="200" y="80" font-size="11" font-weight="800" fill="#b91c1c">PA = 8 செ.மீ</text>
                <text x="200" y="145" font-size="11" font-weight="800" fill="#b91c1c">PB = 8 செ.மீ</text>
                <!-- Theorem badge -->
                <rect x="25" y="15" width="135" height="28" rx="6" fill="#f0fdf4" stroke="#16a34a" />
                <text x="35" y="34" font-size="11" font-weight="800" fill="#15803d">தேற்றம்: PA = PB</text>
              </svg>
            </div>
            <b>வெளிப்புள்ளியிலிருந்து தொடுகோடுகள் தேற்றம்:</b><br>
            வட்டத்திற்கு வெளியே உள்ள ஒரு புள்ளியிலிருந்து வட்டத்திற்கு வரையப்படும் இரு தொடுகோடுகளின் நீளங்கள் சமம் ஆகும்.<br>
            <b>PA = PB</b><br><br>
            <b>விடை:</b><br>
            PB = <b>8 செ.மீ</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              தொடுகோடு PB-யின் நீளம் = 8 செ.மீ
            </div>
          </div>`,
        },
        {
          id: "m_tm_u4_add_q8",
          blackboard: {"title":"நிழல் வடிவொத்த விதி • மர உயரம் = 15 மீ","engTitle":"Shadow Similarity • Tree Height = 15 m","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & ஏன் AA வடிவொத்த விதி?","badgeEn":"📐 Step 1: Diagram & Why AA Similarity?","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"210\" viewBox=\"0 0 340 230\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><line x1=\"15\" y1=\"190\" x2=\"325\" y2=\"190\" stroke=\"#475569\" stroke-width=\"2\" /><circle cx=\"35\" cy=\"30\" r=\"12\" fill=\"#fbbf24\" stroke=\"#f59e0b\" stroke-width=\"2\" /><line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"3.5\" /><line x1=\"70\" y1=\"190\" x2=\"120\" y2=\"190\" stroke=\"#1d4ed8\" stroke-width=\"3\" /><line x1=\"70\" y1=\"125\" x2=\"120\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><text x=\"20\" y=\"155\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">6 m</text><text x=\"65\" y=\"208\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">4 m</text><line x1=\"195\" y1=\"190\" x2=\"195\" y2=\"25\" stroke=\"#16a34a\" stroke-width=\"4\" /><circle cx=\"195\" cy=\"25\" r=\"12\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" /><line x1=\"195\" y1=\"190\" x2=\"320\" y2=\"190\" stroke=\"#15803d\" stroke-width=\"3\" /><line x1=\"195\" y1=\"25\" x2=\"320\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><text x=\"135\" y=\"85\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">h = 15 m</text><text x=\"235\" y=\"208\" font-size=\"10\" font-weight=\"700\" fill=\"#166534\">10 m</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் வடிவொத்த முக்கோணங்கள்?</b> கம்பமும் மரமும் 90° செங்குத்து; 'அதே நேரத்தில்' சூரியக் கதிர்களின் கோணம் θ சமம் என்பதால் இரு முக்கோணங்களும் AA விதிப்படி வடிவொத்தவை!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"210\" viewBox=\"0 0 340 230\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><line x1=\"15\" y1=\"190\" x2=\"325\" y2=\"190\" stroke=\"#475569\" stroke-width=\"2\" /><circle cx=\"35\" cy=\"30\" r=\"12\" fill=\"#fbbf24\" stroke=\"#f59e0b\" stroke-width=\"2\" /><line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"3.5\" /><line x1=\"70\" y1=\"190\" x2=\"120\" y2=\"190\" stroke=\"#1d4ed8\" stroke-width=\"3\" /><line x1=\"70\" y1=\"125\" x2=\"120\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><text x=\"20\" y=\"155\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">Pole: 6 m</text><text x=\"65\" y=\"208\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">Shadow: 4 m</text><line x1=\"195\" y1=\"190\" x2=\"195\" y2=\"25\" stroke=\"#16a34a\" stroke-width=\"4\" /><circle cx=\"195\" cy=\"25\" r=\"12\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" /><line x1=\"195\" y1=\"190\" x2=\"320\" y2=\"190\" stroke=\"#15803d\" stroke-width=\"3\" /><line x1=\"195\" y1=\"25\" x2=\"320\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><text x=\"135\" y=\"85\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">Tree: h = 15 m</text><text x=\"235\" y=\"208\" font-size=\"10\" font-weight=\"700\" fill=\"#166534\">Shadow: 10 m</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Why Similar Triangles?</b> Both stand vertical (90°) and 'at the same time' the sun's rays make the same angle θ, so the shadow triangles are similar by AA!</div></div>","audioScriptEn":"Step 1. Look at the shadow diagram. Why do we use Similar Triangles here? Because both pole and tree stand at 90 degrees, and at the same time of day the sun casts shadows at the exact same angle! That gives two equal angles, so the triangles are similar.","audioScriptTa":"படி 1. நிழல் வரைபடத்தைப் பாருங்கள். இங்கே ஏன் வடிவொத்த முக்கோண விதியைப் பயன்படுத்துகிறோம்? ஏனெனில் கம்பமும் மரமும் 90 டிகிரி செங்குத்தாக உள்ளன, மேலும் ஒரே நேரத்தில் சூரியனின் சாய்வுக் கோணம் சமமாக இருப்பதால் இரு முக்கோணங்களும் வடிவொத்தவை ஆகும்."},{"stepNum":2,"badge":"⭐ படி 2: விகிதம் & மரத்தின் உயரம் h = 15 மீ","badgeEn":"⭐ Step 2: Side Ratio & Tree Height h = 15 m","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">h / 6 = 10 / 4 &nbsp;⇒&nbsp; 4h = 60</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: மரத்தின் உயரம் h = 60 / 4 = 15 மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">h / 6 = 10 / 4 &nbsp;⇒&nbsp; 4h = 60</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Height of Tree h = 60 / 4 = 15 m</div></div>","audioScriptEn":"Step 2. Set up the ratio of heights to shadows: h by 6 equals 10 by 4. Cross multiplying gives 4h equals 60, so h equals 60 divided by 4, which is 15 metres! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. உயரம் மற்றும் நிழல் விகிதத்தை எழுதலாம்: h கீழ் 6 சமம் 10 கீழ் 4. குறுக்குப் பெருக்கல் செய்தால் 4 h சமம் 60, ஆகவே h சமம் 60 கீழ் 4 சமம் 15 மீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "6 மீட்டர் உயரமுள்ள கம்பம் 4 மீட்டர் நிழலையும், அதே நேரத்தில் ஒரு மரம் 10 மீட்டர் நிழலையும் ஏற்படுத்துகிறது எனில் மரத்தின் உயரம் காண்போம். இங்கே எந்த விதியை ஏன் பயன்படுத்த வேண்டும்? நாம் A A வடிவொத்த முக்கோண விதியைப் பயன்படுத்துகிறோம்! ஏனெனில் கம்பமும் மரமும் தரையில் 90 டிகிரி செங்குத்தாக உள்ளன, மேலும் ஒரே நேரத்தில் சூரியக் கதிர்களின் சாய்வுக் கோணம் சமமாக இருக்கும்! எனவே மரத்தின் உயரம் கீழ் கம்பத்தின் உயரம் சமம் மரத்தின் நிழல் கீழ் கம்பத்தின் நிழல். அதாவது h கீழ் 6 சமம் 10 கீழ் 4. குறுக்குப் பெருக்க 4 h சமம் 60, எனவே h சமம் 15 மீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          diagramSvg: true,
          diagram: true,
          type: "5m",
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "6 மீ உயரமுள்ள ஒரு செங்குத்துக் கம்பமானது தரையில் 4 மீ நீளமுள்ள நிழலை ஏற்படுத்துகிறது. அதே நேரத்தில் ஒரு மரம் 10 மீ நீளமுள்ள நிழலை ஏற்படுத்துகிறது எனில், மரத்தின் உயரத்தைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்டவை:</b><br>
            • செங்குத்துக் கம்பத்தின் உயரம் = 6 மீ<br>
            • கம்பத்தின் நிழலின் நீளம் = 4 மீ<br>
            • மரத்தின் நிழலின் நீளம் = 10 மீ<br>
            • மரத்தின் உயரம் h மீ என்க.<br><br>
            <b>வடிவொத்த முக்கோண வரைபடம்:</b><br>
            <div style="text-align:center; margin:12px 0;">
              <svg width="340" height="230" viewBox="0 0 340 230" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <!-- Ground line -->
                <line x1="15" y1="190" x2="325" y2="190" stroke="#475569" stroke-width="2" />
                <text x="25" y="208" font-size="10" font-weight="600" fill="#64748b">தரைப்பகுதி</text>
                <!-- Sun -->
                <circle cx="35" cy="30" r="12" fill="#fbbf24" stroke="#f59e0b" stroke-width="2" />
                <line x1="35" y1="10" x2="35" y2="5" stroke="#f59e0b" stroke-width="2" />
                <line x1="35" y1="50" x2="35" y2="55" stroke="#f59e0b" stroke-width="2" />
                <line x1="15" y1="30" x2="10" y2="30" stroke="#f59e0b" stroke-width="2" />
                <line x1="55" y1="30" x2="60" y2="30" stroke="#f59e0b" stroke-width="2" />
                <text x="55" y="25" font-size="10" font-weight="700" fill="#d97706">சூரியனின் கதிர்கள் (ஏற்றக்கோணம் θ)</text>
                <!-- Pole (left) -->
                <line x1="70" y1="190" x2="70" y2="125" stroke="#2563eb" stroke-width="3.5" />
                <line x1="70" y1="190" x2="120" y2="190" stroke="#1d4ed8" stroke-width="3" />
                <line x1="70" y1="125" x2="120" y2="190" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,3" />
                <text x="20" y="155" font-size="11" font-weight="700" fill="#1d4ed8">கம்பம்: 6 மீ</text>
                <text x="65" y="205" font-size="10" font-weight="700" fill="#1e40af">நிழல்: 4 மீ</text>
                <!-- Tree (right) -->
                <line x1="195" y1="190" x2="195" y2="25" stroke="#16a34a" stroke-width="4" />
                <circle cx="195" cy="25" r="12" fill="#22c55e" stroke="#15803d" stroke-width="2" />
                <line x1="195" y1="190" x2="320" y2="190" stroke="#15803d" stroke-width="3" />
                <line x1="195" y1="25" x2="320" y2="190" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,3" />
                <text x="135" y="85" font-size="12" font-weight="800" fill="#15803d">மரம்: h = 15 மீ</text>
                <text x="235" y="205" font-size="10" font-weight="700" fill="#166534">நிழல்: 10 மீ</text>
              </svg>
            </div>
            <b>வடிவொத்த முக்கோணக் கொள்கை:</b><br>
            ஒரே நேரத்தில் சூரியனின் கதிர்கள் ஒரே கோணத்தை ஏற்படுத்துவதால், கம்பம் மற்றும் மரம் அவற்றின் நிழல்களுடன் அமைக்கும் முக்கோணங்கள் வடிவொத்தவை (Δ₁ ~ Δ₂).<br><br>
            <b>ஒத்த பக்கங்களின் விகிதம்:</b><br>
            (மரத்தின் உயரம்) / (கம்பத்தின் உயரம்) = (மரத்தின் நிழல்) / (கம்பத்தின் நிழல்)<br>
            h / 6 = 10 / 4<br><br>
            <b>குறுக்குப் பெருக்க:</b><br>
            4h = 6 × 10<br>
            4h = 60<br>
            h = 60 / 4 = <b>15 மீ</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              மரத்தின் உயரம் = 15 மீ
            </div>
          </div>`,
        },
        {
          id: "m_tm_u4_add_q9",
          blackboard: {"title":"தொடுகோடு நீளம் • PT = 12 செ.மீ","engTitle":"Tangent Length PT • PT = 12 cm","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & ஏன் ΔOPT-ல் பிதாகரஸ்?","badgeEn":"📐 Step 1: Diagram & Why Pythagoras in ΔOPT?","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"205\" viewBox=\"0 0 340 230\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><circle cx=\"100\" cy=\"85\" r=\"48\" fill=\"#f8fafc\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"100\" cy=\"85\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"85\" y=\"90\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">O</text><circle cx=\"148\" cy=\"85\" r=\"4\" fill=\"#dc2626\" /><text x=\"156\" y=\"80\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">P</text><line x1=\"100\" y1=\"85\" x2=\"148\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2.5\" /><text x=\"108\" y=\"76\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\">OP = 5</text><line x1=\"148\" y1=\"85\" x2=\"148\" y2=\"205\" stroke=\"#7c3aed\" stroke-width=\"3\" /><circle cx=\"148\" cy=\"205\" r=\"4.5\" fill=\"#7c3aed\" /><text x=\"156\" y=\"210\" font-size=\"13\" font-weight=\"800\" fill=\"#7c3aed\">T</text><text x=\"156\" y=\"150\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">PT = 12</text><rect x=\"136\" y=\"85\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"124\" y=\"106\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">90°</text><line x1=\"100\" y1=\"85\" x2=\"148\" y2=\"205\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"3,3\" /><text x=\"92\" y=\"165\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">OT = 13</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் பிதாகரஸ்?</b> தொடுபுள்ளியில் ஆரம் செங்குத்து என்பதால் <b>∠OPT = 90°</b>. எனவே மையம் முதல் T வரையுள்ள OT = 13 செ.மீ கர்ணம் ஆகும்!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"205\" viewBox=\"0 0 340 230\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><circle cx=\"100\" cy=\"85\" r=\"48\" fill=\"#f8fafc\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"100\" cy=\"85\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"85\" y=\"90\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">O</text><circle cx=\"148\" cy=\"85\" r=\"4\" fill=\"#dc2626\" /><text x=\"156\" y=\"80\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">P</text><line x1=\"100\" y1=\"85\" x2=\"148\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2.5\" /><text x=\"108\" y=\"76\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\">OP = 5 cm</text><line x1=\"148\" y1=\"85\" x2=\"148\" y2=\"205\" stroke=\"#7c3aed\" stroke-width=\"3\" /><circle cx=\"148\" cy=\"205\" r=\"4.5\" fill=\"#7c3aed\" /><text x=\"156\" y=\"210\" font-size=\"13\" font-weight=\"800\" fill=\"#7c3aed\">T</text><text x=\"156\" y=\"150\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">PT = 12 cm</text><rect x=\"136\" y=\"85\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"124\" y=\"106\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">90°</text><line x1=\"100\" y1=\"85\" x2=\"148\" y2=\"205\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"3,3\" /><text x=\"92\" y=\"165\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">OT = 13 cm</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Why Pythagoras?</b> Since radius OP ⊥ tangent PT at contact point P, <b>∠OPT = 90°</b>, making OT = 13 cm the hypotenuse!</div></div>","audioScriptEn":"Step 1. Since radius O P is perpendicular to tangent P T at point P, angle O P T is 90 degrees. Look at the diagram: O T equals 13 cm is opposite the 90 degree angle, so O T is the hypotenuse, which is why we apply Pythagoras Theorem!","audioScriptTa":"படி 1. தொடுபுள்ளி P-யில் ஆரம் O P தொடுகோட்டிற்குச் செங்குத்து என்பதால் கோணம் O P T சமம் 90 டிகிரி. படத்தில் 90 டிகிரிக்கு எதிரேயுள்ள O T சமம் 13 சென்டிமீட்டரே கர்ணம் என்பதால் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை PT = 12 செ.மீ","badgeEn":"⭐ Step 2: Calculate Tangent PT = 12 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">OT² = OP² + PT² &nbsp;⇒&nbsp; 13² = 5² + PT²</div><div class=\"bb-line\">PT² = 169 − 25 = 144</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: தொடுகோடு PT = √144 = 12 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">OT² = OP² + PT² &nbsp;⇒&nbsp; 13² = 5² + PT²</div><div class=\"bb-line\">PT² = 169 − 25 = 144</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Tangent PT = √144 = 12 cm</div></div>","audioScriptEn":"Step 2. Substitute O T equals 13 and O P equals 5: 13 squared equals 5 squared plus P T squared. That gives P T squared equals 169 minus 25 equals 144. Taking square root gives P T equals 12 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. மதிப்புகளைப் பிரதியிட 13 ஸ்கொயர் சமம் 5 ஸ்கொயர் கூட்டல் P T ஸ்கொயர். ஆகவே P T ஸ்கொயர் சமம் 169 கழித்தல் 25 சமம் 144. எனவே தொடுகோடு P T சமம் ரூட் 144 சமம் 12 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "மையம் O கொண்ட வட்டத்திற்கு P-ல் தொடுகோடு P T வரையப்பட்டுள்ளது. ஆரம் O P சமம் 5 சென்டிமீட்டர் மற்றும் O T சமம் 13 சென்டிமீட்டர் எனில் P T காண்போம். இங்கே ஏன் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்? தொடுபுள்ளி P-யில் ஆரம் O P தொடுகோட்டிற்கு 90 டிகிரி செங்குத்து என்பதால் கோணம் O P T சமம் 90 டிகிரி ஆகும்! 90 டிகிரிக்கு எதிரேயுள்ள O T சமம் 13 சென்டிமீட்டரே கர்ணம் ஆகும். எனவே O T ஸ்கொயர் சமம் O P ஸ்கொயர் கூட்டல் P T ஸ்கொயர். 169 சமம் 25 கூட்டல் P T ஸ்கொயர் என்பதிலிருந்து P T ஸ்கொயர் சமம் 144, ஆகவே P T சமம் 12 சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!",
          diagramSvg: true,
          diagram: true,
          type: "5m",
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u4_add_practice",
          q: "மையம் O கொண்ட வட்டத்திற்கு P என்ற புள்ளியில் தொடுகோடு PT வரையப்பட்டுள்ளது. ஆரம் OP = 5 செ.மீ மற்றும் வட்ட மையத்திலிருந்து புள்ளி T உள்ள தூரம் OT = 13 செ.மீ எனில், தொடுகோடு PT-யின் நீளத்தைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்டவை:</b><br>
            • வட்டம் மையம் O, ஆரம் OP = 5 செ.மீ<br>
            • தொடுகோடு PT தொடும் புள்ளி P<br>
            • மையத்திலிருந்து தூரம் OT = 13 செ.மீ<br><br>
            <b>வடிவியல் வரைபடம்:</b><br>
            <div style="text-align:center; margin:12px 0;">
              <svg width="340" height="230" viewBox="0 0 340 230" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <!-- Circle centre O=(100, 85), radius r=48 -->
                <circle cx="100" cy="85" r="48" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5" />
                <circle cx="100" cy="85" r="3.5" fill="#1e40af" />
                <text x="85" y="90" font-size="13" font-weight="800" fill="#1e40af">O</text>
                <!-- Point of contact P=(148, 85) -->
                <circle cx="148" cy="85" r="4" fill="#dc2626" />
                <text x="156" y="80" font-size="13" font-weight="800" fill="#dc2626">P</text>
                <!-- Radius OP -->
                <line x1="100" y1="85" x2="148" y2="85" stroke="#16a34a" stroke-width="2.5" />
                <text x="105" y="76" font-size="11" font-weight="800" fill="#15803d">OP = 5 செ.மீ</text>
                <!-- Tangent PT: vertical down to T=(148, 205) -->
                <line x1="148" y1="85" x2="148" y2="205" stroke="#7c3aed" stroke-width="3" />
                <circle cx="148" cy="205" r="4.5" fill="#7c3aed" />
                <text x="156" y="210" font-size="13" font-weight="800" fill="#7c3aed">T</text>
                <text x="156" y="150" font-size="11" font-weight="800" fill="#6d28d9">PT = 12 செ.மீ</text>
                <!-- Right angle at P -->
                <rect x="136" y="85" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.5" />
                <text x="124" y="106" font-size="10" font-weight="700" fill="#dc2626">90°</text>
                <!-- Hypotenuse OT -->
                <line x1="100" y1="85" x2="148" y2="205" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3,3" />
                <text x="90" y="165" font-size="11" font-weight="800" fill="#b91c1c">OT = 13 செ.மீ</text>
                <!-- Formula banner -->
                <rect x="175" y="20" width="155" height="36" rx="6" fill="#fef2f2" stroke="#dc2626" />
                <text x="183" y="37" font-size="11" font-weight="800" fill="#b91c1c">PT² = OT² - OP²</text>
                <text x="183" y="50" font-size="10" font-weight="700" fill="#dc2626">PT = √144 = 12 செ.மீ</text>
              </svg>
            </div>
            <b>தொடுகோடு - ஆரத்தின் பண்பு:</b><br>
            தொடுபுள்ளியில் வரையப்படும் ஆரம் தொடுகோட்டிற்குச் செங்குத்தாகும்.<br>
            எனவே, ∠OPT = 90° (செங்கோண முக்கோணம்).<br><br>
            <b>செங்கோண ΔOPT-யில் பிதாகரஸ் தேற்றப்படி:</b><br>
            OT² = OP² + PT²<br>
            13² = 5² + PT²<br>
            169 = 25 + PT²<br>
            PT² = 169 - 25<br>
            PT² = 144<br>
            PT = √144 = <b>12 செ.மீ</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              தொடுகோடு PT-யின் நீளம் = 12 செ.மீ
            </div>
          </div>`,
        }

      ]
    }
  ]
};
