// 10th Standard Mathematics - Unit 4: Geometry (English Medium)
// Tamil Nadu State Board Samacheer Kalvi Question Bank & Step-by-Step Solutions

const MATHS_EM_UNIT_4_DATA = {
  unitId: "math_em_u4",
  unitName: "Unit 4: Geometry",
  subject: "Mathematics (English Medium)",
  syllabus: "Tamil Nadu State Board Samacheer Kalvi Class 10 Mathematics",

  // Key Formulas & Theorems
  formulas: [
    { title: "Basic Proportionality Theorem (BPT / Thales Theorem)", rule: "In ΔABC, if DE || BC, then AD / DB = AE / EC" },
    { title: "Angle Bisector Theorem (ABT)", rule: "In ΔABC, if AD is internal bisector of ∠A, then BD / DC = AB / AC" },
    { title: "Pythagoras Theorem", rule: "In a right triangle: (Hypotenuse)² = (Side₁)² + (Side₂)² (i.e. AC² = AB² + BC²)" },
    { title: "Ratio of Areas of Similar Triangles", rule: "Area(ΔABC) / Area(ΔPQR) = (AB / PQ)² = (BC / QR)² = (AC / PR)²" },
    { title: "Tangents from an External Point", rule: "Lengths of tangents drawn from an external point to a circle are equal (PA = PB)" },
    { title: "Alternate Segment Theorem", rule: "Angle between tangent and chord through point of contact = angle in alternate segment (∠PAB = ∠ACB)" },
    { title: "Radius-Tangent Perpendicularity", rule: "The tangent at any point of a circle is perpendicular to the radius through the point of contact (OA ⊥ PQ)" },
    { title: "Concurrency of Medians (Centroid)", rule: "Medians AD, BE, CF meet at centroid G, dividing each median in the ratio 2 : 1" }
  ],

  subSections: [
    {
      id: "sec_m_em_4_1",
      title: "Section 1: Top 10 Important 5-Mark Questions & Theorems (Blackboard Special)",
      author: "Chapter 4: Geometry - Important 5 Marks (Questions 1 to 10)",
      questions: [
        {
          id: "m_em_4_1_3",
          blackboard: {"title":"தேல்ஸ் தேற்றம் (BPT) • AD/DB = AE/EC","engTitle":"Thales Theorem (BPT) • AD/DB = AE/EC","steps":[{"stepNum":1,"badge":"📌 படி 1: கூற்று, கொடுக்கப்பட்டது & நிரூபிக்க வேண்டியது","badgeEn":"📌 Step 1: Statement, Given & Why Similarity?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">தேல்ஸ் தேற்றம் (அடிப்படை விகிதசமத் தேற்றம்):</div><div class=\"bb-line\">ஒரு முக்கோணத்தின் ஒரு பக்கத்திற்கு இணையாக வரையப்படும் நேர்க்கோடு மற்ற இரு பக்கங்களை வெட்டுமானால், அக்கோடானது அவற்றைச் <b>சம விகிதத்தில்</b> பிரிக்கும்.</div><div class=\"bb-line\" style=\"margin-top:8px; color:#86efac;\">• <b>கொடுக்கப்பட்டது:</b> ΔABC-ல் DE ∥ BC (D on AB, E on AC)</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>நிரூபிக்க:</b> AD / DB = AE / EC</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் வடிவொத்த விதி?</b> DE ∥ BC என்பதால் சமமான ஒத்த கோணங்கள் உருவாகும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Basic Proportionality Theorem (Thales Theorem):</div><div class=\"bb-line\">A line drawn parallel to one side of a triangle divides the other two sides in the <b>same ratio</b>.</div><div class=\"bb-line\" style=\"margin-top:8px; color:#86efac;\">• <b>Given:</b> In ΔABC, DE ∥ BC (intersecting AB at D, AC at E)</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>To Prove:</b> AD / DB = AE / EC</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Similarity?</b> Parallel lines DE ∥ BC immediately give equal corresponding angles!</div></div>","audioScriptEn":"Step 1. Look at what is given: in triangle A B C, line D E is parallel to side B C. Why do we choose triangle similarity here? Because parallel lines always create equal corresponding angles! Our goal is to prove A D by D B equals A E by E C.","audioScriptTa":"படி 1. முதலில் கொடுக்கப்பட்டதைக் கவனியுங்கள்: முக்கோணம் A B C-யில் D E என்ற கோடு B C-க்கு இணையாக உள்ளது. இங்கே ஏன் வடிவொத்த முக்கோண விதியைப் பயன்படுத்துகிறோம்? ஏனெனில் இணைகோடுகள் எப்போதும் சமமான ஒத்த கோணங்களை உருவாக்கும்! நாம் A D கீழ் D B சமம் A E கீழ் E C என நிரூபிக்க வேண்டும்."},{"stepNum":2,"badge":"📐 படி 2: வரைபடம் & AAA வடிவொத்த முக்கோணங்கள்","badgeEn":"📐 Step 2: Diagram & AAA Similarity (ΔADE ~ ΔABC)","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">ΔADE மற்றும் ΔABC-ஐ ஒப்பிடுதல்:</div><div class=\"bb-line\">1. DE ∥ BC என்பதால் ஒத்த கோணங்கள் சமம்:</div><div class=\"bb-line\" style=\"margin-left:14px;\">• <b>∠ADE = ∠ABC</b> மற்றும் <b>∠AED = ∠ACB</b></div><div class=\"bb-line\" style=\"margin-top:4px;\">2. <b>∠DAE = ∠BAC</b> (பொதுக் கோணம்)</div><div class=\"bb-pill-magenta\" style=\"margin-top:10px;\">∴ AAA விதிப்படி ΔADE ~ ΔABC</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Comparing ΔADE and ΔABC:</div><div class=\"bb-line\">1. Since DE ∥ BC, corresponding angles are equal:</div><div class=\"bb-line\" style=\"margin-left:14px;\">• <b>∠ADE = ∠ABC</b> and <b>∠AED = ∠ACB</b></div><div class=\"bb-line\" style=\"margin-top:4px;\">2. <b>∠DAE = ∠BAC</b> (Common angle)</div><div class=\"bb-pill-magenta\" style=\"margin-top:10px;\">∴ By AAA similarity, ΔADE ~ ΔABC</div></div>","audioScriptEn":"Step 2. Compare the small triangle A D E with the big triangle A B C. Because D E is parallel to B C, corresponding angles A D E and A B C are equal, and angles A E D and A C B are equal. Also, top angle A is common to both. Therefore, by the A A A similarity criterion, triangle A D E is similar to triangle A B C.","audioScriptTa":"படி 2. சிறிய முக்கோணம் A D E-யையும் பெரிய முக்கோணம் A B C-யையும் ஒப்பிடுவோம். D E இணை B C என்பதால் ஒத்த கோணங்கள் கோணம் A D E சமம் கோணம் A B C மற்றும் கோணம் A E D சமம் கோணம் A C B. மேலும் உச்சி கோணம் A பொதுவானது. எனவே A A A வடிவொத்த விதிப்படி முக்கோணம் A D E மற்றும் முக்கோணம் A B C வடிவொத்தவை ஆகும்."},{"stepNum":3,"badge":"➗ படி 3: பக்கங்களின் விகிதம் & பிரித்து எழுதுதல்","badgeEn":"➗ Step 3: Side Proportion & Splitting AB, AC","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்கள் சம விகிதத்தில் அமையும்:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:6px 0;\">AD / AB = AE / AC</div><div class=\"bb-line\">படத்திலிருந்து AB = AD + DB மற்றும் AC = AE + EC எனப் பிரதியிட:</div><div class=\"bb-line\" style=\"font-weight:800; color:#86efac; margin-top:6px;\">AD / (AD + DB) = AE / (AE + EC)</div><div class=\"bb-line\" style=\"margin-top:6px;\">குறுக்குப் பெருக்கல்: <b>AD(AE + EC) = AE(AD + DB)</b></div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">Corresponding sides of similar triangles are proportional:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:6px 0;\">AD / AB = AE / AC</div><div class=\"bb-line\">Since AB = AD + DB and AC = AE + EC, substitute them:</div><div class=\"bb-line\" style=\"font-weight:800; color:#86efac; margin-top:6px;\">AD / (AD + DB) = AE / (AE + EC)</div><div class=\"bb-line\" style=\"margin-top:6px;\">Cross-multiply: <b>AD(AE + EC) = AE(AD + DB)</b></div></div>","audioScriptEn":"Step 3. Once two triangles are similar, their corresponding sides are proportional. So we write A D by A B equals A E by A C. Now look at the whole side A B: it is simply A D plus D B, and A C is A E plus E C. Substitute these and cross multiply to get A D into A E plus E C equals A E into A D plus D B.","audioScriptTa":"படி 3. முக்கோணங்கள் வடிவொத்தவை என்பதால் அவற்றின் ஒத்த பக்கங்கள் சம விகிதத்தில் இருக்கும். எனவே A D கீழ் A B சமம் A E கீழ் A C. இதில் முழுப் பக்கம் A B என்பது A D கூட்டல் D B, அதேபோல் A C என்பது A E கூட்டல் E C. இதைப் பிரதியிட்டுக் குறுக்குப் பெருக்கல் செய்தால் A D பெருக்கல் A E கூட்டல் E C சமம் A E பெருக்கல் A D கூட்டல் D B எனக் கிடைக்கும்."},{"stepNum":4,"badge":"⭐ படி 4: சுருக்குதல் & இறுதித் தீர்வு","badgeEn":"⭐ Step 4: Simplifying & Final Proved Result","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">விரிவுபடுத்த: AD·AE + AD·EC = AE·AD + AE·DB</div><div class=\"bb-line\">இருபுறமும் பொதுவான <b>AD·AE</b>-ஐ நீக்க:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:4px 0;\">AD · EC = AE · DB</div><div class=\"bb-line\">இருபுறமும் <b>(DB · EC)</b>-ஆல் வகுக்க:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ AD / DB = AE / EC (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Expanding: AD·AE + AD·EC = AE·AD + AE·DB</div><div class=\"bb-line\">Cancel common term <b>AD·AE</b> from both sides:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:4px 0;\">AD · EC = AE · DB</div><div class=\"bb-line\">Divide both sides by <b>(DB · EC)</b>:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ AD / DB = AE / EC (Hence Proved!)</div></div>","audioScriptEn":"Step 4. Expand both sides: A D into A E plus A D into E C equals A E into A D plus A E into D B. Cancel the identical term A D into A E from both sides, leaving A D into E C equals A E into D B. Finally, divide both sides by D B into E C, and we get A D by D B equals A E by E C. Basic Proportionality Theorem is proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 4. இருபுறமும் பெருக்கி விரிவுபடுத்தினால், இரு பக்கத்திலும் பொதுவாக உள்ள A D பெருக்கல் A E நீக்கப்பட்டு விடும். மீதம் A D பெருக்கல் E C சமம் A E பெருக்கல் D B கிடைக்கும். இறுதியாக இருபுறமும் D B பெருக்கல் E C-ஆல் வகுத்தால், A D கீழ் D B சமம் A E கீழ் E C எனத் தேற்றம் வெற்றிகரமாக நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us state and prove the Basic Proportionality Theorem, also called Thales Theorem. Whenever a line DE is drawn parallel to side BC of triangle ABC, why do we use triangle similarity here? Because parallel lines immediately create equal corresponding angles! Step 1: Draw triangle ABC with DE parallel to BC cutting AB at D and AC at E. We need to prove AD by DB equals AE by EC. Step 2: Since DE is parallel to BC, corresponding angles ADE equals ABC and AED equals ACB, and angle A is common. So by AAA similarity criterion, triangle ADE is similar to triangle ABC. Step 3: Corresponding sides of similar triangles are proportional, so AD by AB equals AE by AC. Replace AB with AD plus DB and AC with AE plus EC, then cross multiply: AD into AE plus EC equals AE into AD plus DB. Step 4: Expanding gives AD into AE plus AD into EC equals AE into AD plus AE into DB. Cancelling AD into AE from both sides leaves AD into EC equals AE into DB. Dividing both sides by DB into EC gives AD by DB equals AE by EC. Hence proved! Well done, children! Remember, understand the question first, then pick the matching theorem and solve it step by step. You can do maths. Believe in yourself!",
          videoUrl: "https://youtu.be/2zVgkVWNeUg",
          type: "5m",
          mark: "5 Marks",
          examYear: "2024",
          examTag: "2024* (Theorem Proof)",
          isImportant: true,
          q: "State and prove the Basic Proportionality Theorem (Thales Theorem).",
          diagramImg: "math_ch4_5m_q1_bpt_bb.jpg",
          diagramCaption: "Basic Proportionality Theorem (Thales Theorem) Proof & Construction (DE || BC) (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>Basic Proportionality Theorem (Thales Theorem):</b><br>
              <i>If a line is drawn parallel to one side of a triangle and intersects the other two sides in distinct points, then it divides the two sides in the same ratio.</i>
            </div>

            <b>Given:</b><br>
            In ΔABC, a line DE is drawn parallel to BC, which intersects AB at D and AC at E.<br><br>

            <b>To Prove:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              AD / DB = AE / EC
            </div><br>

            <b>Construction:</b><br>
            Through A, draw a line parallel to DE (which is already given parallel to BC), or draw DE || BC intersecting AB at D and AC at E.<br><br>

            <b>Proof:</b><br>
            <table style="width:100%; border-collapse:collapse; margin:10px 0;">
              <thead>
                <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                  <th style="padding:8px 10px; width:8%;">No.</th>
                  <th style="padding:8px 10px; width:52%;">Mathematical Statement</th>
                  <th style="padding:8px 10px; width:40%;">Reason / Justification</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">1.</td>
                  <td style="padding:8px 10px;">Since DE || BC,<br>∠ADE = ∠ABC and ∠AED = ∠ACB</td>
                  <td style="padding:8px 10px; color:#475569;">Corresponding angles</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">2.</td>
                  <td style="padding:8px 10px;">∠DAE = ∠BAC</td>
                  <td style="padding:8px 10px; color:#475569;">Common angle</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">3.</td>
                  <td style="padding:8px 10px;"><b>ΔADE ~ ΔABC</b></td>
                  <td style="padding:8px 10px; color:#475569;">AAA similarity criterion</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">4.</td>
                  <td style="padding:8px 10px;">AD / AB = AE / AC = DE / BC</td>
                  <td style="padding:8px 10px; color:#475569;">Corresponding sides of similar triangles</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">5.</td>
                  <td style="padding:8px 10px;">From AD / AB = AE / AC<br>⇒ AD / (AD + DB) = AE / (AE + EC)</td>
                  <td style="padding:8px 10px; color:#475569;">Since AB = AD + DB and AC = AE + EC</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">6.</td>
                  <td style="padding:8px 10px;">Cross-multiplying:<br>AD(AE + EC) = AE(AD + DB)<br>AD · AE + AD · EC = AE · AD + AE · DB<br>⇒ <b>AD · EC = AE · DB</b></td>
                  <td style="padding:8px 10px; color:#475569;">Cancelling AD · AE from both sides</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; font-weight:700;">7.</td>
                  <td style="padding:8px 10px;">Dividing both sides by DB · EC:<br><b style="color:#15803d; font-size:15px;">AD / DB = AE / EC</b></td>
                  <td style="padding:8px 10px; font-weight:700; color:#15803d;">Hence proved!</td>
                </tr>
              </tbody>
            </table>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ AD / DB = AE / EC (Basic Proportionality Theorem is successfully proved)
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. What is another common name for the Basic Proportionality Theorem (BPT)?",
              options: ["A. Pythagorean Theorem", "B. Midpoint Theorem", "C. Thales Theorem", "D. Euclid Theorem"],
              ans: 2,
              explanation: "The Basic Proportionality Theorem is famously credited to the Greek philosopher and mathematician Thales of Miletus, and is widely known as Thales Theorem."
            },
            {
              q: "2. In triangle ABC, if a line DE is drawn parallel to BC intersecting the other two sides at D and E, in what manner does it divide them?",
              options: ["A. Perpendicularly", "B. Into equal halves", "C. In a 2:1 ratio", "D. In the same ratio"],
              ans: 3,
              explanation: "The theorem states that a line drawn parallel to one side of a triangle divides the other two sides in the same ratio: AD/DB = AE/EC."
            },
            {
              q: "3. In the similarity proof of BPT, why is ∠ADE equal to ∠ABC?",
              options: ["A. Vertically opposite angles", "B. Alternate interior angles", "C. Corresponding angles formed by parallel lines DE || BC", "D. Complementary angles"],
              ans: 2,
              explanation: "Since DE is parallel to BC and AB is a transversal line, ∠ADE and ∠ABC are corresponding angles and therefore equal."
            },
            {
              q: "4. Which criterion establishes that ΔADE is similar to ΔABC in the standard Tamil Nadu textbook proof?",
              options: ["A. SSS similarity", "B. AAA (or AA) similarity criterion", "C. RHS congruence", "D. SAS similarity"],
              ans: 1,
              explanation: "Because both corresponding pairs of angles are equal (∠ADE = ∠ABC, ∠AED = ∠ACB) and ∠A is common, ΔADE ~ ΔABC by AAA similarity."
            },
            {
              q: "5. From ΔADE ~ ΔABC, which proportional relation is directly obtained from the ratio of sides?",
              options: ["A. AD / DB = EC / AE", "B. AD / AB = AE / AC = DE / BC", "C. AB / AD = EC / AE", "D. AD × AB = AE × AC"],
              ans: 1,
              explanation: "Corresponding sides of similar triangles are in proportion: AD / AB = AE / AC = DE / BC."
            },
            {
              q: "6. How is the total side AB expressed in terms of segments AD and DB?",
              options: ["A. AB = AD - DB", "B. AB = AD × DB", "C. AB = AD + DB", "D. AB = 2 AD"],
              ans: 2,
              explanation: "Since point D lies strictly between A and B on line segment AB, the total length AB = AD + DB."
            },
            {
              q: "7. When expanding AD(AE + EC) = AE(AD + DB), which common term cancels from both sides?",
              options: ["A. AD · EC", "B. AE · DB", "C. AD · AE", "D. DB · EC"],
              ans: 2,
              explanation: "AD · AE + AD · EC = AE · AD + AE · DB. Since AD · AE is on both sides, subtracting it leaves AD · EC = AE · DB."
            },
            {
              q: "8. What do we divide both sides by to arrive at AD/DB = AE/EC from AD · EC = AE · DB?",
              options: ["A. AD · AE", "B. DB · EC", "C. AB · AC", "D. BC · DE"],
              ans: 1,
              explanation: "Dividing AD · EC = AE · DB by (DB · EC) gives (AD / DB) = (AE / EC)."
            },
            {
              q: "9. If AD = 4 cm, DB = 6 cm, and AE = 5 cm with DE || BC, what is the length of EC?",
              options: ["A. 6.5 cm", "B. 8 cm", "C. 7.5 cm", "D. 9 cm"],
              ans: 2,
              explanation: "AD/DB = AE/EC ⇒ 4/6 = 5/EC ⇒ EC = (5 × 6)/4 = 30/4 = 7.5 cm."
            },
            {
              q: "10. What does the converse of Thales Theorem state?",
              options: [
                "A. If a line divides two sides in the same ratio, it is parallel to the third side",
                "B. If two angles are equal, the triangle is equilateral",
                "C. The medians meet at the centroid",
                "D. Tangents from an external point are equal"
              ],
              ans: 0,
              explanation: "The converse of BPT states that if a straight line divides two sides of a triangle in the same ratio, then the line must be parallel to the third side."
            }
          ],
          explanation: "Step-by-step similarity proof of Thales Theorem establishing AD/DB = AE/EC via ΔADE ~ ΔABC."
        },

        {
          id: "m_em_4_2_3",
          blackboard: {"title":"பிதாகரஸ் தேற்றம் • AC² = AB² + BC²","engTitle":"Pythagoras Theorem • AC² = AB² + BC²","steps":[{"stepNum":1,"badge":"📌 படி 1: கூற்று, அமைப்பு & ஏன் BD ⊥ AC?","badgeEn":"📌 Step 1: Statement, Diagram & Why BD ⊥ AC?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">பிதாகரஸ் தேற்றம்:</div><div class=\"bb-line\">ஒரு செங்கோண முக்கோணத்தில் கர்ணத்தின் வர்க்கம் மற்ற இரு பக்கங்களின் வர்க்கங்களின் கூடுதலுக்குச் சமம்.</div><div class=\"bb-line\" style=\"margin-top:8px; color:#86efac;\">• <b>கொடுக்கப்பட்டது:</b> ΔABC-ல் ∠B = 90°</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>நிரூபிக்க:</b> AC² = AB² + BC² | <b>அமைப்பு:</b> BD ⊥ AC வரைக.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் BD ⊥ AC?</b> இது ΔABC-க்கு வடிவொத்த இரு சிறிய செங்கோண முக்கோணங்களை உருவாக்கும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Pythagoras Theorem:</div><div class=\"bb-line\">In a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides.</div><div class=\"bb-line\" style=\"margin-top:8px; color:#86efac;\">• <b>Given:</b> In ΔABC, ∠B = 90°</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>To Prove:</b> AC² = AB² + BC² | <b>Construction:</b> Draw BD ⊥ AC.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Draw BD ⊥ AC?</b> It creates two smaller right triangles, both similar to the original ΔABC!</div></div>","audioScriptEn":"Step 1. We want to prove A C squared equals A B squared plus B C squared in right triangle A B C where angle B is 90 degrees. Why do we construct altitude B D perpendicular to hypotenuse A C? Because dropping this perpendicular splits triangle A B C into two smaller right triangles that are both similar to the whole triangle by A A similarity!","audioScriptTa":"படி 1. செங்கோண முக்கோணம் A B C-யில் கோணம் B சமம் 90 டிகிரி எனும்போது A C ஸ்கொயர் சமம் A B ஸ்கொயர் கூட்டல் B C ஸ்கொயர் என நிரூபிக்க வேண்டும். இங்கே ஏன் B-யிலிருந்து கர்ணம் A C-க்கு B D செங்குத்துக்கோடு வரைகிறோம்? ஏனெனில் இந்தச் செங்குத்துக்கோடு பெரிய முக்கோணத்தை அதற்கு வடிவொத்த இரு சிறிய செங்கோண முக்கோணங்களாகப் பிரிக்கும்!"},{"stepNum":2,"badge":"📐 படி 2: ΔADB ~ ΔABC மூலம் சமன்பாடு (1)","badgeEn":"📐 Step 2: From ΔADB ~ ΔABC get Equation (1)","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">ΔADB மற்றும் ΔABC-ஐ ஒப்பிட:</div><div class=\"bb-line\">• ∠ADB = ∠ABC = 90° மற்றும் ∠A பொதுக் கோணம்</div><div class=\"bb-line\" style=\"color:#86efac;\">⇒ AA விதிப்படி <b>ΔADB ~ ΔABC</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">ஒத்த பக்கங்களின் விகிதம்: AD / AB = AB / AC</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">AB² = AC × AD &nbsp;---- (1)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Compare ΔADB and ΔABC:</div><div class=\"bb-line\">• ∠ADB = ∠ABC = 90° and ∠A is common</div><div class=\"bb-line\" style=\"color:#86efac;\">⇒ By AA similarity, <b>ΔADB ~ ΔABC</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">Ratio of sides: AD / AB = AB / AC</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">AB² = AC × AD &nbsp;---- (1)</div></div>","audioScriptEn":"Step 2. Compare left triangle A D B with full triangle A B C. Both have a 90 degree angle and share angle A, so triangle A D B is similar to triangle A B C by A A similarity. Taking corresponding sides A D by A B equals A B by A C, and cross multiplying gives equation 1: A B squared equals A C into A D.","audioScriptTa":"படி 2. இடதுபுற முக்கோணம் A D B-யையும் முழு முக்கோணம் A B C-யையும் ஒப்பிடுவோம். இரண்டிலும் 90 டிகிரி கோணமும் பொதுவான கோணம் A-வும் உள்ளதால் A A விதிப்படி அவை வடிவொத்தவை. பக்க விகிதம் A D கீழ் A B சமம் A B கீழ் A C என்பதிலிருந்து சமன்பாடு 1: A B ஸ்கொயர் சமம் A C பெருக்கல் A D கிடைக்கிறது."},{"stepNum":3,"badge":"📐 படி 3: ΔBDC ~ ΔABC மூலம் சமன்பாடு (2)","badgeEn":"📐 Step 3: From ΔBDC ~ ΔABC get Equation (2)","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">ΔBDC மற்றும் ΔABC-ஐ ஒப்பிட:</div><div class=\"bb-line\">• ∠BDC = ∠ABC = 90° மற்றும் ∠C பொதுக் கோணம்</div><div class=\"bb-line\" style=\"color:#86efac;\">⇒ AA விதிப்படி <b>ΔBDC ~ ΔABC</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">ஒத்த பக்கங்களின் விகிதம்: CD / BC = BC / AC</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">BC² = AC × CD &nbsp;---- (2)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Compare ΔBDC and ΔABC:</div><div class=\"bb-line\">• ∠BDC = ∠ABC = 90° and ∠C is common</div><div class=\"bb-line\" style=\"color:#86efac;\">⇒ By AA similarity, <b>ΔBDC ~ ΔABC</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">Ratio of sides: CD / BC = BC / AC</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">BC² = AC × CD &nbsp;---- (2)</div></div>","audioScriptEn":"Step 3. Now compare the right side triangle B D C with full triangle A B C. Both have a 90 degree angle and share angle C, so triangle B D C is similar to triangle A B C. Taking C D by B C equals B C by A C and cross multiplying gives equation 2: B C squared equals A C into C D.","audioScriptTa":"படி 3. இப்போது வலதுபுற முக்கோணம் B D C-யையும் முழு முக்கோணம் A B C-யையும் ஒப்பிடுவோம். இரண்டிலும் 90 டிகிரி கோணமும் பொதுவான கோணம் C-யும் உள்ளதால் A A விதிப்படி அவை வடிவொத்தவை. பக்க விகிதம் C D கீழ் B C சமம் B C கீழ் A C என்பதிலிருந்து சமன்பாடு 2: B C ஸ்கொயர் சமம் A C பெருக்கல் C D கிடைக்கிறது."},{"stepNum":4,"badge":"⭐ படி 4: (1) மற்றும் (2)-ஐக் கூட்டி நிறுவுதல்","badgeEn":"⭐ Step 4: Add Equations (1) & (2) to Prove","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">(1) + (2) ⇒ AB² + BC² = (AC × AD) + (AC × CD)</div><div class=\"bb-line\">AC-ஐப் பொதுவாக வெளியே எடுக்க:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047;\">AB² + BC² = AC (AD + CD)</div><div class=\"bb-line\">படத்திலிருந்து AD + CD = AC என்பதால்: AB² + BC² = AC × AC</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ AC² = AB² + BC² (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Adding (1) + (2): AB² + BC² = (AC × AD) + (AC × CD)</div><div class=\"bb-line\">Factor out common AC:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047;\">AB² + BC² = AC (AD + CD)</div><div class=\"bb-line\">From diagram, AD + CD = AC, so AB² + BC² = AC × AC</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ AC² = AB² + BC² (Hence Proved!)</div></div>","audioScriptEn":"Step 4. Now add equations 1 and 2 together to form A B squared plus B C squared. That equals A C into A D plus A C into C D. Take A C out as a common factor: A C into A D plus C D. Look at the hypotenuse: A D plus C D is just A C! So A B squared plus B C squared equals A C into A C, which is A C squared. Pythagoras Theorem is proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 4. இப்போது சமன்பாடுகள் 1 மற்றும் 2-ஐக் கூட்டுவோம். A B ஸ்கொயர் கூட்டல் B C ஸ்கொயர் சமம் A C பெருக்கல் A D கூட்டல் A C பெருக்கல் C D. இதில் A C-ஐப் பொதுவாக வெளியே எடுத்தால் A C பெருக்கல் A D கூட்டல் C D கிடைக்கும். படத்தில் A D கூட்டல் C D என்பது முழு கர்ணம் A C ஆகும்! எனவே A B ஸ்கொயர் கூட்டல் B C ஸ்கொயர் சமம் A C ஸ்கொயர் என பிதாகரஸ் தேற்றம் நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us state and prove Pythagoras Theorem. In a right-angled triangle A B C with angle B equals 90 degrees, we need to prove A C squared equals A B squared plus B C squared. Why do we drop an altitude B D perpendicular to hypotenuse A C? Because that splits the big right triangle into two smaller right triangles, A D B and B D C, which are both similar to A B C! From triangle A D B similar to A B C, we get A B squared equals A C into A D. From triangle B D C similar to A B C, we get B C squared equals A C into C D. Adding both equations gives A B squared plus B C squared equals A C into A D plus C D, which is A C into A C equals A C squared. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          videoUrl: "https://youtu.be/_qDOEKHN2D8",
          type: "5m",
          mark: "5 Marks",
          examYear: "2023",
          examTag: "2023* (Theorem Proof)",
          isImportant: true,
          q: "State and prove Pythagoras Theorem.",
          diagramImg: "math_ch4_5m_q2_pythagoras.jpg",
          diagramCaption: "Blackboard Solution: Pythagoras Theorem Proof by Similarity (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>Statement (Pythagoras Theorem):</b><br>
              <i>In a right-angled triangle, the square on the hypotenuse is equal to the sum of the squares on the other two sides.</i>
            </div>

            <b>Given:</b><br>
            In right-angled triangle ΔABC, ∠B = 90°.<br><br>

            <b>To Prove:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              AC² = AB² + BC²
            </div><br>

            <b>Construction:</b><br>
            Draw BD ⊥ AC (altitude from right angle vertex B to hypotenuse AC).<br><br>

            <b>Proof:</b><br>
            <table style="width:100%; border-collapse:collapse; margin:10px 0;">
              <thead>
                <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                  <th style="padding:8px 10px; width:8%;">No.</th>
                  <th style="padding:8px 10px; width:52%;">Mathematical Statement</th>
                  <th style="padding:8px 10px; width:40%;">Reason / Justification</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">1.</td>
                  <td style="padding:8px 10px;">Compare ΔADB and ΔABC:<br>• ∠ADB = ∠ABC = 90°<br>• ∠BAD = ∠BAC (common angle)<br>⇒ <b>ΔADB ~ ΔABC</b></td>
                  <td style="padding:8px 10px; color:#475569;">AA similarity criterion</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">2.</td>
                  <td style="padding:8px 10px;">AD / AB = AB / AC<br>Cross multiplying:<br><b>AB² = AC × AD</b></td>
                  <td style="padding:8px 10px; color:#475569;">Corresponding sides of similar triangles ---- (1)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">3.</td>
                  <td style="padding:8px 10px;">Compare ΔBDC and ΔABC:<br>• ∠BDC = ∠ABC = 90°<br>• ∠BCD = ∠BCA (common angle)<br>⇒ <b>ΔBDC ~ ΔABC</b></td>
                  <td style="padding:8px 10px; color:#475569;">AA similarity criterion</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">4.</td>
                  <td style="padding:8px 10px;">CD / BC = BC / AC<br>Cross multiplying:<br><b>BC² = AC × CD</b></td>
                  <td style="padding:8px 10px; color:#475569;">Corresponding sides of similar triangles ---- (2)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">5.</td>
                  <td style="padding:8px 10px;">Adding equations (1) and (2):<br>AB² + BC² = (AC × AD) + (AC × CD)<br>AB² + BC² = AC (AD + CD)</td>
                  <td style="padding:8px 10px; color:#475569;">Taking common factor AC</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; font-weight:700;">6.</td>
                  <td style="padding:8px 10px;">From the diagram, AD + CD = AC:<br>AB² + BC² = AC × AC<br><b style="color:#15803d; font-size:15px;">AC² = AB² + BC²</b></td>
                  <td style="padding:8px 10px; font-weight:700; color:#15803d;">Hence proved!</td>
                </tr>
              </tbody>
            </table>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ AC² = AB² + BC² (Pythagoras Theorem is successfully proved)
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. What type of triangle is strictly required for Pythagoras Theorem to apply?",
              options: ["A. Equilateral triangle", "B. Scalene triangle", "C. Right-angled triangle", "D. Obtuse triangle"],
              ans: 2,
              explanation: "Pythagoras Theorem applies exclusively to right-angled triangles, which have one angle equal to 90 degrees."
            },
            {
              q: "2. In the Pythagorean equation a² + b² = c², what does 'c' represent?",
              options: ["A. The altitude", "B. The shortest side", "C. The adjacent side", "D. The hypotenuse"],
              ans: 3,
              explanation: "In a right triangle, 'c' represents the hypotenuse, which is the longest side opposite the right angle."
            },
            {
              q: "3. Which construction line is crucial in the textbook similarity proof?",
              options: ["A. Median from B", "B. Altitude BD ⊥ AC dropped onto the hypotenuse", "C. Angle bisector of C", "D. Line parallel to AB"],
              ans: 1,
              explanation: "Drawing altitude BD perpendicular to hypotenuse AC splits ΔABC into two right triangles that are both similar to the original triangle."
            },
            {
              q: "4. Which relation is derived from ΔADB ~ ΔABC?",
              options: ["A. AB² = AC × AD", "B. BC² = AC × CD", "C. BD² = AD × CD", "D. AC² = AD × CD"],
              ans: 0,
              explanation: "From AD / AB = AB / AC, cross multiplying yields AB² = AC × AD."
            },
            {
              q: "5. Which relation is derived from ΔBDC ~ ΔABC?",
              options: ["A. AB² = AC × AD", "B. BC² = AC × CD", "C. AC² = AB × BC", "D. BD = CD"],
              ans: 1,
              explanation: "From CD / BC = BC / AC, cross multiplying yields BC² = AC × CD."
            },
            {
              q: "6. What is (AD + CD) equal to in terms of the hypotenuse segments?",
              options: ["A. BD", "B. AC", "C. AB", "D. 2 AC"],
              ans: 1,
              explanation: "Since point D lies on hypotenuse segment AC, AD + CD = AC."
            },
            {
              q: "7. Which of the following is a classic fundamental Pythagorean triple?",
              options: ["A. (3, 4, 5)", "B. (2, 3, 4)", "C. (1, 2, 3)", "D. (5, 6, 7)"],
              ans: 0,
              explanation: "3² + 4² = 9 + 16 = 25 = 5². Thus (3, 4, 5) is a Pythagorean triple."
            },
            {
              q: "8. If hypotenuse is 13 cm and one side is 5 cm, what is the third side?",
              options: ["A. 8 cm", "B. 10 cm", "C. 12 cm", "D. 11 cm"],
              ans: 2,
              explanation: "√(13² - 5²) = √(169 - 25) = √144 = 12 cm."
            },
            {
              q: "9. What does the converse of Pythagoras Theorem state?",
              options: [
                "A. If a² + b² = c² in a triangle, then the triangle is right-angled",
                "B. If a triangle has equal sides, it has equal angles",
                "C. All right triangles are similar",
                "D. The hypotenuse is always the longest side"
              ],
              ans: 0,
              explanation: "The converse states that if the square of the longest side equals the sum of squares of the other two sides, the angle opposite the longest side is 90°."
            },
            {
              q: "10. In ancient Indian mathematics, by what name is Pythagoras Theorem known in Sulba Sutras?",
              options: ["A. Baudhayana Theorem", "B. Aryabhata Rule", "C. Brahmagupta Formula", "D. Ramanujan Identity"],
              ans: 0,
              explanation: "Indian mathematician Baudhayana stated this geometric theorem in the Baudhayana Sulba Sutra centuries before Pythagoras."
            }
          ],
          explanation: "Similarity of right sub-triangles ΔADB and ΔBDC with whole ΔABC proves AC² = AB² + BC²."
        },

        {
          id: "m_em_4_1_4",
          blackboard: {"title":"கோண இருசமவெட்டித் தேற்றம் • BD/DC = AB/AC","engTitle":"Angle Bisector Theorem • BD/DC = AB/AC","steps":[{"stepNum":1,"badge":"📌 படி 1: கூற்று, அமைப்பு & ஏன் CE ∥ AB?","badgeEn":"📌 Step 1: Statement, Diagram & Why Draw CE ∥ AB?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">கோண இருசமவெட்டித் தேற்றம் (ABT):</div><div class=\"bb-line\">முக்கோணத்தின் ஒரு கோணத்தின் உட்புற இருசமவெட்டி எதிர்பக்கத்தை மற்ற இரு பக்கங்களின் விகிதத்தில் உட்புறமாகப் பிரிக்கும்.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">• <b>நிரூபிக்க:</b> BD / DC = AB / AC</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>அமைப்பு:</b> C வழியே CE ∥ AB வரைந்து, AD-ஐ E வரை நீட்டவும்.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் CE ∥ AB?</b> இது ΔACE-ஐ இருசமபக்க முக்கோணமாக்கி AC = CE ஆக்கும், மேலும் ΔABD ~ ΔECD உருவாகும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Angle Bisector Theorem (ABT):</div><div class=\"bb-line\">The internal bisector of an angle divides the opposite side in the ratio of the sides containing the angle.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">• <b>To Prove:</b> BD / DC = AB / AC</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>Construction:</b> Draw CE ∥ AB and extend AD to meet it at E.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why CE ∥ AB?</b> It creates equal alternate angles so AC = CE, and forms similar triangles ΔABD ~ ΔECD!</div></div>","audioScriptEn":"Step 1. In triangle A B C, A D bisects angle A. We must prove B D by D C equals A B by A C. Why do we construct C E parallel to A B and extend A D to E? Because parallel lines give equal alternate angles, which lets us link side A C to segment C E and use similar triangles!","audioScriptTa":"படி 1. முக்கோணம் A B C-யில் கோணம் A-வின் இருசமவெட்டி A D. நாம் B D கீழ் D C சமம் A B கீழ் A C என நிரூபிக்க வேண்டும். இங்கே ஏன் A B-க்கு இணையாக C E வரைந்து A D-ஐ E வரை நீட்டுகிறோம்? ஏனெனில் இணைகோடுகளால் ஒன்றுவிட்ட கோணங்கள் சமமாகி A C-யும் C E-யும் சமமாகும், மேலும் வடிவொத்த முக்கோணங்களும் கிடைக்கும்!"},{"stepNum":2,"badge":"📐 படி 2: இருசமபக்க ΔACE மூலம் AC = CE எனக் காட்டுதல்","badgeEn":"📐 Step 2: Proving AC = CE in ΔACE","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">1. AB ∥ CE என்பதால்: <b>∠AEC = ∠BAE</b> (ஒன்றுவிட்ட உட்கோணங்கள்)</div><div class=\"bb-line\">2. AD கோண இருசமவெட்டி என்பதால்: <b>∠BAE = ∠CAE</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">⇒ <b>∠AEC = ∠CAE</b></div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">∴ ΔACE-ல் AC = CE (சம கோணங்களின் எதிர்ப்பக்கங்கள்)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">1. Since AB ∥ CE: <b>∠AEC = ∠BAE</b> (alternate interior angles)</div><div class=\"bb-line\">2. Since AD bisects ∠A: <b>∠BAE = ∠CAE</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">⇒ <b>∠AEC = ∠CAE</b></div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">∴ In ΔACE, AC = CE (sides opposite equal angles)</div></div>","audioScriptEn":"Step 2. Because A B is parallel to C E, alternate interior angles A E C and B A E are equal. Since A D bisects angle A, angle B A E equals angle C A E. So in triangle A C E, angles A E C and C A E are equal. Since sides opposite to equal angles are equal, we get A C equals C E.","audioScriptTa":"படி 2. A B இணை C E என்பதால் ஒன்றுவிட்ட உட்கோணங்கள் கோணம் A E C சமம் கோணம் B A E. மேலும் A D இருசமவெட்டி என்பதால் கோணம் B A E சமம் கோணம் C A E. ஆகவே கோணம் A E C சமம் கோணம் C A E. சம கோணங்களுக்கு எதிரேயுள்ள பக்கங்கள் சமம் என்பதால் A C சமம் C E ஆகும்."},{"stepNum":3,"badge":"⭐ படி 3: ΔABD ~ ΔECD & இறுதித் தீர்வு","badgeEn":"⭐ Step 3: ΔABD ~ ΔECD & Final Proof","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">ΔABD மற்றும் ΔECD-ல்:</div><div class=\"bb-line\">• ∠BAD = ∠CED (ஒன்றுவிட்ட கோணங்கள்) &nbsp;|&nbsp; ∠ADB = ∠EDC (குத்தெதிர்க் கோணங்கள்)</div><div class=\"bb-line\" style=\"color:#fde047;\">⇒ AA விதிப்படி <b>ΔABD ~ ΔECD</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">∴ BD / DC = AB / CE</div><div class=\"bb-line\">CE = AC எனப் பிரதியிட:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ BD / DC = AB / AC (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">In ΔABD and ΔECD:</div><div class=\"bb-line\">• ∠BAD = ∠CED (alternate angles) &nbsp;|&nbsp; ∠ADB = ∠EDC (vertically opposite)</div><div class=\"bb-line\" style=\"color:#fde047;\">⇒ By AA similarity, <b>ΔABD ~ ΔECD</b></div><div class=\"bb-line\" style=\"margin-top:6px;\">∴ BD / DC = AB / CE</div><div class=\"bb-line\">Substituting CE = AC:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ BD / DC = AB / AC (Hence Proved!)</div></div>","audioScriptEn":"Step 3. Compare triangles A B D and E C D. Alternate angles B A D and C E D are equal, and vertically opposite angles at D are equal. So by A A similarity, triangle A B D is similar to triangle E C D. Hence B D by D C equals A B by C E. Replacing C E with A C gives B D by D C equals A B by A C. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. முக்கோணம் A B D மற்றும் E C D ஆகியவற்றில் ஒன்றுவிட்ட கோணங்கள் மற்றும் D-யில் உள்ள குத்தெதிர்க் கோணங்கள் சமம். எனவே A A விதிப்படி அவை வடிவொத்தவை. ஆகவே B D கீழ் D C சமம் A B கீழ் C E. இதில் C E-க்குப் பதிலாக A C எனப் பிரதியிட B D கீழ் D C சமம் A B கீழ் A C எனத் தேற்றம் நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us state and prove the Angle Bisector Theorem. In triangle A B C, A D bisects angle A internally meeting B C at D. We need to prove B D by D C equals A B by A C. Why do we draw a line C E parallel to A B and extend A D to E? Because parallel lines create alternate interior angles, turning triangle A C E into an isosceles triangle with A C equal to C E, and making triangle A B D similar to triangle E C D! From similarity, B D by D C equals A B by C E. Replacing C E with A C gives B D by D C equals A B by A C. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          videoUrl: "https://youtu.be/FcVbNmC7NlA",
          type: "5m",
          mark: "5 Marks",
          examYear: "2023",
          examTag: "Important 5M (Theorem)",
          isImportant: true,
          q: "State and prove the Angle Bisector Theorem (ABT).",
          diagramImg: "math_ch4_5m_q3_abt.jpg",
          diagramCaption: "Blackboard Solution: Angle Bisector Theorem (ABT) Proof & Ratio (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>Angle Bisector Theorem (ABT):</b><br>
              <i>The internal bisector of an angle of a triangle divides the opposite side internally in the ratio of the corresponding sides containing the angle.</i>
            </div>

            <b>Given:</b><br>
            In ΔABC, AD is the internal bisector of ∠A meeting the opposite side BC at D.<br><br>

            <b>To Prove:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              BD / DC = AB / AC
            </div><br>

            <b>Construction:</b><br>
            Draw a line through C parallel to AB. Extend the bisector line AD to intersect this parallel line at point E.<br><br>

            <b>Proof:</b><br>
            <table style="width:100%; border-collapse:collapse; margin:10px 0;">
              <thead>
                <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                  <th style="padding:8px 10px; width:8%;">No.</th>
                  <th style="padding:8px 10px; width:52%;">Mathematical Statement</th>
                  <th style="padding:8px 10px; width:40%;">Reason / Justification</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">1.</td>
                  <td style="padding:8px 10px;">Since AB || CE and AE is transversal line:<br><b>∠AEC = ∠BAE</b></td>
                  <td style="padding:8px 10px; color:#475569;">Alternate interior angles ---- (1)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">2.</td>
                  <td style="padding:8px 10px;">Since AD bisects ∠BAC:<br><b>∠BAE = ∠CAE</b></td>
                  <td style="padding:8px 10px; color:#475569;">Given (AD is angle bisector) ---- (2)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">3.</td>
                  <td style="padding:8px 10px;">From (1) and (2):<br>∠AEC = ∠CAE<br>⇒ <b>AC = CE</b></td>
                  <td style="padding:8px 10px; color:#475569;">In ΔACE, sides opposite to equal angles are equal ---- (3)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">4.</td>
                  <td style="padding:8px 10px;">Compare ΔABD and ΔECD:<br>• ∠BAD = ∠CED (alternate angles)<br>• ∠ADB = ∠EDC (vertically opposite)<br>⇒ <b>ΔABD ~ ΔECD</b></td>
                  <td style="padding:8px 10px; color:#475569;">AA similarity criterion</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">5.</td>
                  <td style="padding:8px 10px;">BD / DC = AB / CE</td>
                  <td style="padding:8px 10px; color:#475569;">Corresponding sides of similar triangles are in proportion</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; font-weight:700;">6.</td>
                  <td style="padding:8px 10px;">Substituting CE = AC from (3):<br><b style="color:#15803d; font-size:15px;">BD / DC = AB / AC</b></td>
                  <td style="padding:8px 10px; font-weight:700; color:#15803d;">Hence proved!</td>
                </tr>
              </tbody>
            </table>

            <div style="margin-top:10px; padding:8px 12px; background:#f8fafc; border-left:3px solid #64748b; font-size:13px; color:#334155;">
              <b>Alternative Area Method (as shown on Chalkboard):</b><br>
              Area(ΔABD) / Area(ΔACD) = Base ratio = BD / DC ... (1)<br>
              Using angle formula: Area(ΔABD) / Area(ΔACD) = (½ AB · AD sin(∠A/2)) / (½ AC · AD sin(∠A/2)) = AB / AC ... (2)<br>
              Equating (1) and (2) gives <b>BD / DC = AB / AC</b>.
            </div>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ BD / DC = AB / AC (Angle Bisector Theorem is successfully proved)
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. What does the Angle Bisector Theorem (ABT) relate?",
              options: [
                "A. Area of triangle to perimeter",
                "B. Segments of opposite side to the other two sides containing the angle",
                "C. Radius of circumcircle to incircle",
                "D. Altitude to base"
              ],
              ans: 1,
              explanation: "ABT states that the internal bisector of an angle divides the opposite side in the ratio of the other two sides: BD/DC = AB/AC."
            },
            {
              q: "2. In the standard geometric proof, which construction line is drawn?",
              options: ["A. Altitude from A to BC", "B. Line through C parallel to AB meeting extended AD at E", "C. Perpendicular bisector of BC", "D. Circle through A, B, and C"],
              ans: 1,
              explanation: "Drawing CE parallel to AB and extending AD to meet it at E creates similar triangles and an isosceles triangle ΔACE."
            },
            {
              q: "3. Why does ΔACE become an isosceles triangle with AC = CE?",
              options: ["A. Because ∠AEC = ∠CAE", "B. Because CE is equal to BC", "C. By Pythagoras theorem", "D. Because ∠C = 90°"],
              ans: 0,
              explanation: "Since ∠AEC = ∠BAE (alternate interior angles) and ∠BAE = ∠CAE (angle bisector), we get ∠AEC = ∠CAE, so AC = CE."
            },
            {
              q: "4. Which pair of triangles are proved similar in the proof of ABT?",
              options: ["A. ΔABC ~ ΔADE", "B. ΔABD ~ ΔECD", "C. ΔADC ~ ΔABC", "D. ΔACE ~ ΔABD"],
              ans: 1,
              explanation: "By AA similarity (alternate interior angles and vertically opposite angles at D), ΔABD ~ ΔECD."
            },
            {
              q: "5. From ΔABD ~ ΔECD, what is the ratio of corresponding sides?",
              options: ["A. BD / DC = AB / CE", "B. AB / BD = DC / CE", "C. AD / DC = BD / CE", "D. BD × DC = AB × CE"],
              ans: 0,
              explanation: "Comparing corresponding sides gives BD / DC = AB / CE."
            },
            {
              q: "6. Replacing CE with which equal side completes the proof?",
              options: ["A. BC", "B. BD", "C. AC", "D. AD"],
              ans: 2,
              explanation: "Since AC = CE from the isosceles triangle ΔACE, substituting gives BD / DC = AB / AC."
            },
            {
              q: "7. If in ΔABC, AB = 10 cm, AC = 6 cm, and BD = 5 cm with AD as bisector of ∠A, what is DC?",
              options: ["A. 2.5 cm", "B. 3 cm", "C. 4 cm", "D. 3.5 cm"],
              ans: 1,
              explanation: "BD/DC = AB/AC ⇒ 5/DC = 10/6 ⇒ 5/DC = 5/3 ⇒ DC = 3 cm."
            },
            {
              q: "8. Does the external angle bisector theorem also hold a similar ratio?",
              options: ["A. No, only internal bisector", "B. Yes, BD/DC = AB/AC externally", "C. Only in right triangles", "D. Only when AB = AC"],
              ans: 1,
              explanation: "The external angle bisector divides the opposite side externally in the ratio of the sides: BD/DC = AB/AC."
            },
            {
              q: "9. When does the angle bisector AD also bisect the side BC (i.e. BD = DC)?",
              options: ["A. Only when triangle is isosceles with AB = AC", "B. In all triangles", "C. Only in scalene triangles", "D. Never"],
              ans: 0,
              explanation: "If AB = AC, then BD/DC = AB/AC = 1, meaning BD = DC, so the bisector is also a median (in isosceles/equilateral triangles)."
            },
            {
              q: "10. What is the converse of Angle Bisector Theorem?",
              options: [
                "A. If a line through a vertex divides the opposite side in ratio of containing sides, it bisects the vertex angle",
                "B. If two angles are equal, sides are equal",
                "C. Altitudes of a triangle are equal",
                "D. Tangents to a circle are equal"
              ],
              ans: 0,
              explanation: "The converse states that if a ray from vertex A divides BC in the ratio AB/AC, then the ray is the internal bisector of ∠A."
            }
          ],
          explanation: "Angle Bisector Theorem proof establishing BD/DC = AB/AC using construction CE || AB and AA similarity."
        },

        {
          id: "m_em_4_1_5",
          blackboard: {"title":"நடுக்கோடுகள் ஒரு புள்ளியில் சந்தித்தல் • சீவாஸின் தேற்றம்","engTitle":"Concurrency of Medians • Ceva's Theorem","steps":[{"stepNum":1,"badge":"📌 படி 1: கொடுக்கப்பட்டது & ஏன் சீவாஸின் தேற்றம்?","badgeEn":"📌 Step 1: Diagram, Given & Why Ceva's Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>கொடுக்கப்பட்டது:</b> ΔABC-ல் D, E, F என்பன முறையே BC, CA, AB-யின் நடுப்புள்ளிகள்; AD, BE, CF நடுக்கோடுகள்.</div><div class=\"bb-line\" style=\"color:#fde047; margin-top:6px;\">• <b>நிரூபிக்க:</b> AD, BE, CF ஒரு புள்ளி வழிச் செல்பவை.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் சீவாஸின் தேற்றத்தின் மறுதலை?</b> முக்கோண உச்சிகளிலிருந்து வரையும் 3 கோடுகள் ஒரு புள்ளியில் சந்திக்கின்றனவா எனச் சோதிக்க பக்க விகிதங்களின் பெருக்கற்பலன் 1 என்பதைக் காட்ட இதுவே நேரடித் தேற்றம்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>Given:</b> In ΔABC, D, E, F are midpoints of BC, CA, AB; AD, BE, CF are medians.</div><div class=\"bb-line\" style=\"color:#fde047; margin-top:6px;\">• <b>To Prove:</b> Medians AD, BE, CF are concurrent.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Converse of Ceva's Theorem?</b> Whenever we must prove 3 lines from vertices meet at one point, checking if the product of side ratios equals 1 proves concurrency directly!</div></div>","audioScriptEn":"Step 1. D, E, and F are midpoints of sides B C, C A, and A B, making A D, B E, and C F the three medians. Why do we pick the Converse of Ceva's Theorem here? Because whenever we need to prove that three lines from the vertices meet at a single point, Ceva's Theorem lets us test it simply by multiplying the three side-segment ratios!","audioScriptTa":"படி 1. D, E, F என்பன பக்கங்கள் B C, C A, A B-யின் நடுப்புள்ளிகள். எனவே A D, B E, C F நடுக்கோடுகள் ஆகும். இங்கே ஏன் சீவாஸின் தேற்றத்தின் மறுதலையைத் தேர்ந்தெடுக்கிறோம்? ஏனெனில் உச்சிகளிலிருந்து வரையும் 3 கோடுகள் ஒரே புள்ளியில் சந்திக்கின்றனவா என்பதைப் பக்கப் பிரிவு விகிதங்களின் பெருக்கற்பலன் 1 எனக் காட்டுவதன் மூலம் நேரடியாக நிரூபிக்க முடியும்!"},{"stepNum":2,"badge":"➗ படி 2: நடுப்புள்ளி விகிதங்கள் காணுதல்","badgeEn":"➗ Step 2: Segment Ratios from Midpoints","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">• D என்பது BC-ன் நடுப்புள்ளி ⇒ BD = DC ⇒ <b>BD / DC = 1</b> ---- (1)</div><div class=\"bb-line\">• E என்பது CA-ன் நடுப்புள்ளி ⇒ CE = EA ⇒ <b>CE / EA = 1</b> ---- (2)</div><div class=\"bb-line\">• F என்பது AB-ன் நடுப்புள்ளி ⇒ AF = FB ⇒ <b>AF / FB = 1</b> ---- (3)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">• D is midpoint of BC ⇒ BD = DC ⇒ <b>BD / DC = 1</b> ---- (1)</div><div class=\"bb-line\">• E is midpoint of CA ⇒ CE = EA ⇒ <b>CE / EA = 1</b> ---- (2)</div><div class=\"bb-line\">• F is midpoint of AB ⇒ AF = FB ⇒ <b>AF / FB = 1</b> ---- (3)</div></div>","audioScriptEn":"Step 2. Since D is the midpoint of B C, B D equals D C, so B D by D C equals 1. Similarly, E is the midpoint of C A, so C E by E A equals 1. And F is the midpoint of A B, so A F by F B equals 1.","audioScriptTa":"படி 2. D நடுப்புள்ளி என்பதால் B D சமம் D C, எனவே B D கீழ் D C சமம் 1. அதேபோல் E நடுப்புள்ளி என்பதால் C E கீழ் E A சமம் 1. F நடுப்புள்ளி என்பதால் A F கீழ் F B சமம் 1 ஆகும்."},{"stepNum":3,"badge":"⭐ படி 3: விகிதப் பெருக்கல் & முடிவு","badgeEn":"⭐ Step 3: Multiply Ratios & Conclusion","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">(1), (2), (3)-ஐப் பெருக்க:</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:6px 0;\">(BD / DC) × (CE / EA) × (AF / FB) = 1 × 1 × 1 = 1</div><div class=\"bb-line\">(ஆயத்தொலை முறையில் பொதுப் புள்ளி: G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3))</div><div class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:10px;\">∴ நடுக்கோடுகள் AD, BE, CF ஒரு புள்ளியில் சந்திக்கின்றன (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Multiplying (1), (2), and (3):</div><div class=\"bb-line\" style=\"font-weight:800; color:#fde047; margin:6px 0;\">(BD / DC) × (CE / EA) × (AF / FB) = 1 × 1 × 1 = 1</div><div class=\"bb-line\">(Coordinate check: all meet at centroid G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3))</div><div class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:10px;\">∴ By Converse of Ceva's Theorem, Medians are Concurrent!</div></div>","audioScriptEn":"Step 3. Multiply all three ratios together: B D by D C times C E by E A times A F by F B equals 1 times 1 times 1, which equals 1. Since the product is 1, by the Converse of Ceva's Theorem, the medians A D, B E, and C F are concurrent at the centroid G! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. இம்மூன்று விகிதங்களையும் பெருக்கினால் 1 பெருக்கல் 1 பெருக்கல் 1 சமம் 1 எனக் கிடைக்கிறது. பெருக்கற்பலன் 1 என்பதால் சீவாஸின் தேற்றத்தின் மறுதலைப்படி மூன்று நடுக்கோடுகளும் நடுக்கோட்டு மையம் G-ல் ஒரு புள்ளியில் சந்திக்கின்றன என்பது நிரூபிக்கப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us prove that the three medians of a triangle are concurrent. What is a median? A line joining a vertex to the midpoint of the opposite side. Which theorem should we use to prove three lines through the vertices meet at one point, and why? We use the Converse of Ceva's Theorem, because Ceva's Theorem directly tests concurrency using the product of side ratios! Step 1: Since D, E, and F are midpoints of sides B C, C A, and A B, we have B D equals D C, C E equals E A, and A F equals F B. Step 2: Therefore, each ratio B D by D C, C E by E A, and A F by F B equals 1. Step 3: Multiplying all three ratios gives 1 times 1 times 1 equals 1. By the Converse of Ceva's Theorem, the three medians A D, B E, and C F are concurrent at the centroid G! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "5m",
          mark: "5 Marks",
          examYear: "2024",
          examTag: "Board Favorite 5M",
          isImportant: true,
          q: "Prove that the medians of a triangle are concurrent.",
          diagramImg: "math_ch4_5m_q4_medians.jpg",
          diagramCaption: "Blackboard Solution: Concurrency of Medians & Centroid G (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>Statement:</b><br>
              <i>The three medians of a triangle meet at a single point called the centroid (i.e., medians are concurrent).</i>
            </div>

            <b>Given:</b><br>
            In ΔABC, D, E, and F are the midpoints of the sides BC, CA, and AB respectively.<br>
            AD, BE, and CF are the medians drawn from vertices A, B, and C.<br><br>

            <b>To Prove:</b><br>
            The medians AD, BE, and CF are concurrent.<br><br>

            <b>Proof Method 1: By Ceva's Theorem (Textbook Theorem Method):</b><br>
            <div style="margin:6px 0 6px 12px; line-height:1.9;">
              • D is the midpoint of BC ⇒ <b>BD = DC</b> ⇒ <b>BD / DC = 1</b> ---- (1)<br>
              • E is the midpoint of CA ⇒ <b>CE = EA</b> ⇒ <b>CE / EA = 1</b> ---- (2)<br>
              • F is the midpoint of AB ⇒ <b>AF = FB</b> ⇒ <b>AF / FB = 1</b> ---- (3)<br><br>
              Multiplying equations (1), (2), and (3):<br>
              <div style="margin:6px 0 6px 18px; font-weight:700; color:#1d4ed8; font-size:15px;">
                (BD / DC) × (CE / EA) × (AF / FB) = 1 × 1 × 1 = 1
              </div><br>
              By the converse of Ceva's Theorem, the lines AD, BE, and CF are <b>concurrent</b>!
            </div><br>

            <b>Proof Method 2: By Coordinate Geometry (as shown on Chalkboard):</b><br>
            <div style="margin:6px 0 6px 12px; line-height:1.9;">
              Let the vertices of ΔABC be A(x₁, y₁), B(x₂, y₂), and C(x₃, y₃).<br>
              The midpoints of the sides are:<br>
              • D = ((x₂ + x₃)/2, (y₂ + y₃)/2)<br>
              • E = ((x₁ + x₃)/2, (y₁ + y₃)/2)<br>
              • F = ((x₁ + x₂)/2, (y₁ + y₂)/2)<br><br>
              The point dividing median AD in the internal ratio 2 : 1 has coordinates:<br>
              x = [2((x₂ + x₃)/2) + 1(x₁)] / (2 + 1) = (x₁ + x₂ + x₃) / 3<br>
              y = [2((y₂ + y₃)/2) + 1(y₁)] / (2 + 1) = (y₁ + y₂ + y₃) / 3<br><br>
              Similarly, the point dividing medians BE and CF in the ratio 2 : 1 yields the exact same coordinates:<br>
              <div style="margin:6px 0 6px 18px; font-weight:700; color:#15803d; font-size:15px;">
                G = ((x₁ + x₂ + x₃) / 3, (y₁ + y₂ + y₃) / 3)
              </div><br>
              Since all three medians pass through the common point G, they are concurrent.
            </div>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ The three medians AD, BE, and CF are concurrent at centroid G. (Hence proved!)
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. What is a median of a triangle?",
              options: [
                "A. A line segment from a vertex to the midpoint of the opposite side",
                "B. A perpendicular dropped from a vertex to the opposite side",
                "C. A ray bisecting a vertex angle",
                "D. The perpendicular bisector of a side"
              ],
              ans: 0,
              explanation: "A median connects any vertex of a triangle to the midpoint of its opposite side."
            },
            {
              q: "2. What is the special name given to the point of concurrency of the three medians?",
              options: ["A. Orthocentre", "B. Incentre", "C. Centroid", "D. Circumcentre"],
              ans: 2,
              explanation: "The point where the three medians of a triangle intersect is known as the centroid (denoted as G)."
            },
            {
              q: "3. In what ratio does the centroid divide each median from the vertex to the base?",
              options: ["A. 1 : 1", "B. 2 : 1", "C. 3 : 1", "D. 1 : 2"],
              ans: 1,
              explanation: "The centroid divides each median in the ratio 2 : 1, with the larger part extending towards the vertex."
            },
            {
              q: "4. According to Ceva's Theorem, what is the product of ratios (BD/DC) × (CE/EA) × (AF/FB) for medians?",
              options: ["A. 0", "B. 2", "C. 1", "D. -1"],
              ans: 2,
              explanation: "Since D, E, F are midpoints, BD/DC = 1, CE/EA = 1, and AF/FB = 1. Their product is 1 × 1 × 1 = 1."
            },
            {
              q: "5. What are the Cartesian coordinates of the centroid of ΔABC with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃)?",
              options: [
                "A. ((x₁ + x₂ + x₃)/2, (y₁ + y₂ + y₃)/2)",
                "B. ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3)",
                "C. (x₁x₂x₃, y₁y₂y₃)",
                "D. ((x₁ + x₂)/2, (y₁ + y₂)/2)"
              ],
              ans: 1,
              explanation: "Centroid G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3)."
            },
            {
              q: "6. Does the centroid of a triangle always lie inside the triangle?",
              options: ["A. Yes, always inside for all triangles", "B. No, outside for obtuse triangles", "C. On the hypotenuse for right triangles", "D. Only inside equilateral triangles"],
              ans: 0,
              explanation: "Unlike the orthocentre or circumcentre, the centroid always lies strictly inside the triangle for every type of triangle."
            },
            {
              q: "7. How many triangles of equal area are formed when the three medians divide the triangle?",
              options: ["A. 3", "B. 4", "C. 6", "D. 8"],
              ans: 2,
              explanation: "The three medians divide the original triangle into six smaller triangles of equal area."
            },
            {
              q: "8. If the vertices are (0, 0), (6, 0), and (0, 6), what is the centroid?",
              options: ["A. (3, 3)", "B. (2, 2)", "C. (1, 1)", "D. (2, 3)"],
              ans: 1,
              explanation: "G = ((0 + 6 + 0)/3, (0 + 0 + 6)/3) = (6/3, 6/3) = (2, 2)."
            },
            {
              q: "9. Which theorem is specifically used in 10th geometry to prove concurrency of cevians?",
              options: ["A. Ceva's Theorem", "B. Menelaus Theorem", "C. Thales Theorem", "D. Pythagoras Theorem"],
              ans: 0,
              explanation: "Ceva's Theorem provides the necessary and sufficient condition for the concurrency of three cevians in a triangle."
            },
            {
              q: "10. What physical property does the centroid represent for a uniform triangular lamina?",
              options: ["A. Center of buoyancy", "B. Center of gravity (balance point)", "C. Center of curvature", "D. Magnetic center"],
              ans: 1,
              explanation: "In physics and mechanics, the centroid is the center of gravity where a uniform triangular lamina can be perfectly balanced on a point."
            }
          ],
          explanation: "Proof that medians meet at centroid G using Ceva's Theorem and coordinate section formula."
        },

        {
          id: "m_em_4_2_4",
          blackboard: {"title":"செங்கோண முக்கோணப் பக்கங்கள் • x, 2x+4, 2x+6","engTitle":"Right Triangle Sides • x, 2x+4, 2x+6","steps":[{"stepNum":1,"badge":"📌 படி 1: பக்கங்களைக் குறித்தல் & ஏன் பிதாகரஸ் தேற்றம்?","badgeEn":"📌 Step 1: Assign Variables & Why Pythagoras Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• சிறிய பக்கம் = <b>x மீ</b></div><div class=\"bb-line\">• கர்ணம் = <b>(2x + 6) மீ</b> &nbsp;|&nbsp; மூன்றாவது பக்கம் = (2x + 6) − 2 = <b>(2x + 4) மீ</b></div><div class=\"bb-line\" style=\"margin-top:8px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் பிதாகரஸ் தேற்றம்?</b> இது ஒரு செங்கோண முக்கோணம், மேலும் மூன்று பக்கங்களும் x வடிவில் உள்ளதால் அவற்றைச் சமன்படுத்த AC² = AB² + BC² பயன்படுத்துகிறோம்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Shortest side = <b>x m</b></div><div class=\"bb-line\">• Hypotenuse = <b>(2x + 6) m</b> &nbsp;|&nbsp; Third side = (2x + 6) − 2 = <b>(2x + 4) m</b></div><div class=\"bb-line\" style=\"margin-top:8px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras Theorem?</b> Because the triangle is right-angled and all three sides are in terms of x, giving one equation to solve for x!</div></div>","audioScriptEn":"Step 1. Let the shortest side be x metres. Twice x plus 6 gives the hypotenuse 2x plus 6, and 2 less than that gives the third side 2x plus 4. Why do we apply Pythagoras Theorem here? Because it is a right-angled triangle and relating the three sides via Hypotenuse squared equals sum of squares of the other two sides gives us an equation to solve for x!","audioScriptTa":"படி 1. சிறிய பக்கம் x மீட்டர் என்க. அதன் இருமடங்கை விட 6 அதிகம் என்பதால் கர்ணம் 2x கூட்டல் 6. கர்ணத்தை விட 2 குறைவு என்பதால் மூன்றாவது பக்கம் 2x கூட்டல் 4. இங்கே ஏன் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்? ஏனெனில் செங்கோண முக்கோணத்தின் மூன்று பக்கங்களையும் ஒரே சமன்பாட்டில் இணைத்து x-ன் மதிப்பைக் காண இதுவே சரியான தேற்றம்!"},{"stepNum":2,"badge":"✏️ படி 2: இருபடிச் சமன்பாடு அமைத்தல்","badgeEn":"✏️ Step 2: Form & Simplify Quadratic Equation","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">பிதாகரஸ் தேற்றப்படி: <b>x² + (2x + 4)² = (2x + 6)²</b></div><div class=\"bb-line\">x² + (4x² + 16x + 16) = 4x² + 24x + 36</div><div class=\"bb-line\">இருபுறமும் 4x²-ஐ நீக்க: x² + 16x + 16 = 24x + 36</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">x² − 8x − 20 = 0</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">By Pythagoras Theorem: <b>x² + (2x + 4)² = (2x + 6)²</b></div><div class=\"bb-line\">x² + (4x² + 16x + 16) = 4x² + 24x + 36</div><div class=\"bb-line\">Cancel 4x² on both sides: x² + 16x + 16 = 24x + 36</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">x² − 8x − 20 = 0</div></div>","audioScriptEn":"Step 2. Apply Pythagoras Theorem: x squared plus 2x plus 4 whole squared equals 2x plus 6 whole squared. Expand using a plus b whole squared: x squared plus 4x squared plus 16x plus 16 equals 4x squared plus 24x plus 36. Cancel 4x squared from both sides and bring terms to the left to get x squared minus 8x minus 20 equals 0.","audioScriptTa":"படி 2. பிதாகரஸ் தேற்றப்படி x ஸ்கொயர் கூட்டல் 2x கூட்டல் 4 முழுவதின் வர்க்கம் சமம் 2x கூட்டல் 6 முழுவதின் வர்க்கம். விரிவுபடுத்தி இருபுறமும் உள்ள 4x ஸ்கொயரை நீக்கிச் சுருக்கினால், x ஸ்கொயர் கழித்தல் 8x கழித்தல் 20 சமம் 0 என்ற இருபடிச் சமன்பாடு கிடைக்கிறது."},{"stepNum":3,"badge":"⭐ படி 3: காரணிப்படுத்துதல் & பக்கங்கள் காணுதல்","badgeEn":"⭐ Step 3: Factorise & Verify All Three Sides","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">(x − 10)(x + 2) = 0 ⇒ <b>x = 10</b> (x = −2 நீளமாக இருக்காது)</div><div class=\"bb-line\" style=\"margin-top:6px;\">• சிறிய பக்கம் = <b>10 மீ</b> | மூன்றாவது பக்கம் = 2(10)+4 = <b>24 மீ</b> | கர்ணம் = 2(10)+6 = <b>26 மீ</b></div><div class=\"bb-line\" style=\"color:#fde047; font-size:13.5px;\">✔ சரிபார்ப்பு: 10² + 24² = 100 + 576 = 676 = 26²</div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">விடை: 10 மீ, 24 மீ, 26 மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">(x − 10)(x + 2) = 0 ⇒ <b>x = 10</b> (reject x = −2 since length > 0)</div><div class=\"bb-line\" style=\"margin-top:6px;\">• Shortest = <b>10 m</b> | Third side = 2(10)+4 = <b>24 m</b> | Hypotenuse = 2(10)+6 = <b>26 m</b></div><div class=\"bb-line\" style=\"color:#fde047; font-size:13.5px;\">✔ Check: 10² + 24² = 100 + 576 = 676 = 26²</div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Answer: 10 m, 24 m, and 26 m</div></div>","audioScriptEn":"Step 3. Factorise x squared minus 8x minus 20 equals 0: we need two numbers whose product is minus 20 and sum is minus 8, which are minus 10 and plus 2. So x equals 10 or x equals minus 2. Reject minus 2 because a side length cannot be negative. Therefore, shortest side equals 10 metres, third side equals 24 metres, and hypotenuse equals 26 metres. Notice 10 squared plus 24 squared equals 676 equals 26 squared! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. x ஸ்கொயர் கழித்தல் 8x கழித்தல் 20 சமம் 0 என்பதைக் காரணிப்படுத்தினால் x கழித்தல் 10 பெருக்கல் x கூட்டல் 2 சமம் 0. எனவே x சமம் 10 அல்லது x சமம் மைனஸ் 2. பக்க நீளம் எதிரெண்ணாக இருக்க முடியாது என்பதால் x சமம் 10 மீட்டர். ஆகவே சிறிய பக்கம் 10 மீட்டர், மூன்றாவது பக்கம் 24 மீட்டர், கர்ணம் 26 மீட்டர் ஆகும். 10 ஸ்கொயர் கூட்டல் 24 ஸ்கொயர் சமம் 676 சமம் 26 ஸ்கொயர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us solve this right-angled triangle word problem. Let the shortest side be x metres. The hypotenuse is 6 metres more than twice the shortest side, so hypotenuse equals 2x plus 6. The third side is 2 metres less than the hypotenuse, so third side equals 2x plus 4. Which theorem connects all three sides of a right triangle? Pythagoras Theorem: shortest side squared plus third side squared equals hypotenuse squared! Substituting gives x squared plus 2x plus 4 whole squared equals 2x plus 6 whole squared. Simplifying gives the quadratic equation x squared minus 8x minus 20 equals 0. Factoring gives x minus 10 into x plus 2 equals 0. Since length cannot be negative, x equals 10 metres. Thus the sides are 10 metres, 24 metres, and 26 metres! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          videoUrl: "https://youtu.be/4zGDE_n8U1k",
          type: "5m",
          mark: "5 Marks",
          examYear: "2024",
          examTag: "Algebra-Geometry 5M",
          isImportant: true,
          q: "The hypotenuse of a right triangle is 6 m more than twice its shortest side. The third side is 2 m less than the hypotenuse. Find all three sides.",
          diagramImg: "math_ch4_5m_q5_rt_triangle.jpg",
          diagramCaption: "Blackboard Solution: Right Triangle Sides (Hypotenuse 2x+6, Shortest x) (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <b>Problem Statement:</b><br>
            The hypotenuse of a right triangle is 6 m more than twice its shortest side. The third side is 2 m less than the hypotenuse. Find the lengths of all three sides of the triangle.<br><br>

            <b>Formulation:</b><br>
            • Let the shortest side = <b>x metres</b><br>
            • Hypotenuse = <b>(2x + 6) metres</b><br>
            • Third side = (2x + 6) - 2 = <b>(2x + 4) metres</b><br><br>

            <b>Applying Pythagoras Theorem:</b><br>
            (Shortest side)² + (Third side)² = (Hypotenuse)²<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; color:#1d4ed8; font-size:15px;">
              x² + (2x + 4)² = (2x + 6)²
            </div><br>

            <b>Expanding Algebraic Terms:</b><br>
            x² + [(2x)² + 2(2x)(4) + 4²] = [(2x)² + 2(2x)(6) + 6²]<br>
            x² + (4x² + 16x + 16) = 4x² + 24x + 36<br><br>

            <b>Simplifying the Quadratic Equation:</b><br>
            Subtract 4x² from both sides:<br>
            x² + 16x + 16 = 24x + 36<br>
            x² + 16x - 24x + 16 - 36 = 0<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:15px; color:#b91c1c;">
              x² - 8x - 20 = 0
            </div><br>

            <b>Factorizing the Quadratic:</b><br>
            Find two numbers whose product is -20 and sum is -8: (-10 and +2)<br>
            (x - 10)(x + 2) = 0<br>
            x - 10 = 0  ⇒  <b>x = 10</b><br>
            x + 2 = 0   ⇒  x = -2 (Rejected, length of a side cannot be negative)<br><br>

            <b>Calculating All Three Sides:</b><br>
            1. Shortest side = x = <b>10 m</b><br>
            2. Third side = 2x + 4 = 2(10) + 4 = 20 + 4 = <b>24 m</b><br>
            3. Hypotenuse = 2x + 6 = 2(10) + 6 = 20 + 6 = <b>26 m</b><br><br>

            <b>Verification:</b><br>
            10² + 24² = 100 + 576 = 676<br>
            26² = 676. (100 + 576 = 676 ✔ Perfectly verified)<br><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              Answer: The lengths of the sides are 10 m, 24 m, and 26 m.
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. If shortest side is x, how is the hypotenuse represented from the problem text?",
              options: ["A. x + 6", "B. 2x + 6", "C. 2x - 6", "D. 6x + 2"],
              ans: 1,
              explanation: "'6 m more than twice its shortest side' translates algebraically to 2x + 6."
            },
            {
              q: "2. How is the third side expressed?",
              options: ["A. 2x + 4", "B. 2x + 8", "C. x + 4", "D. 2x - 2"],
              ans: 0,
              explanation: "'2 m less than the hypotenuse': (2x + 6) - 2 = 2x + 4."
            },
            {
              q: "3. What quadratic equation is formed after applying Pythagoras theorem?",
              options: ["A. x² - 8x - 20 = 0", "B. x² + 8x + 20 = 0", "C. x² - 10x - 24 = 0", "D. x² - 6x - 16 = 0"],
              ans: 0,
              explanation: "Expanding and simplifying x² + (2x+4)² = (2x+6)² yields x² - 8x - 20 = 0."
            },
            {
              q: "4. What are the factors of x² - 8x - 20 = 0?",
              options: ["A. (x - 4)(x + 5)", "B. (x - 10)(x + 2)", "C. (x + 10)(x - 2)", "D. (x - 20)(x + 1)"],
              ans: 1,
              explanation: "-10 × 2 = -20 and -10 + 2 = -8, so the factors are (x - 10)(x + 2) = 0."
            },
            {
              q: "5. Why is the solution x = -2 rejected?",
              options: ["A. Because it is an odd number", "B. Geometric side lengths cannot be negative", "C. It does not satisfy the equation", "D. Because hypotenuse is larger"],
              ans: 1,
              explanation: "A physical geometric length cannot be negative, so x = -2 is invalid."
            },
            {
              q: "6. What is the length of the shortest side?",
              options: ["A. 8 m", "B. 10 m", "C. 12 m", "D. 14 m"],
              ans: 1,
              explanation: "The shortest side is x = 10 m."
            },
            {
              q: "7. What is the length of the hypotenuse?",
              options: ["A. 24 m", "B. 26 m", "C. 28 m", "D. 30 m"],
              ans: 1,
              explanation: "Hypotenuse = 2(10) + 6 = 26 m."
            },
            {
              q: "8. What is the length of the third side?",
              options: ["A. 20 m", "B. 22 m", "C. 24 m", "D. 25 m"],
              ans: 2,
              explanation: "Third side = 2(10) + 4 = 24 m."
            },
            {
              q: "9. Is (10, 24, 26) a Pythagorean triple?",
              options: ["A. Yes, it is twice the primitive triple (5, 12, 13)", "B. No", "C. Only in circles", "D. Only for equilateral triangles"],
              ans: 0,
              explanation: "10² + 24² = 100 + 576 = 676 = 26². It is 2 × (5, 12, 13)."
            },
            {
              q: "10. What is the area of this right-angled triangle?",
              options: ["A. 240 m²", "B. 120 m²", "C. 260 m²", "D. 130 m²"],
              ans: 1,
              explanation: "Area = ½ × base × height = ½ × 10 × 24 = 120 m²."
            }
          ],
          explanation: "Pythagoras application leading to x² - 8x - 20 = 0 yielding sides 10 m, 24 m, and 26 m."
        },

        {
          id: "m_em_4_2_5",
          blackboard: {"title":"வட்டம் & தொடுகோடு • PA = 3.75 செ.மீ","engTitle":"Circle & Tangent Length • PA = 3.75 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: நாண் பண்பு & ஏன் இரு முறைகள்?","badgeEn":"📌 Step 1: Diagram, Chord Bisector & Strategy","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ஆரம் OA = <b>5 செ.மீ</b> | நாண் AB = <b>6 செ.மீ</b></div><div class=\"bb-line\">• OP ஆனது நாண் AB-யின் மையக்குத்துக் கோடு (M நடுப்புள்ளி)</div><div class=\"bb-line\" style=\"color:#fde047;\">⇒ <b>AM = 6 / 2 = 3 செ.மீ</b> மற்றும் <b>∠OMA = 90°</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>உத்தி:</b> முதலில் ΔOAM-ல் பிதாகரஸ் தேற்றத்தால் OM காண்போம்; பிறகு OP தெரியாததால் வடிவொத்த முக்கோணங்களால் PA காண்போம்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Radius OA = <b>5 cm</b> | Chord AB = <b>6 cm</b></div><div class=\"bb-line\">• OP is the perpendicular bisector of chord AB at midpoint M</div><div class=\"bb-line\" style=\"color:#fde047;\">⇒ <b>AM = 6 / 2 = 3 cm</b> and <b>∠OMA = 90°</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Strategy:</b> First find OM via Pythagoras in ΔOAM; then since OP is unknown, use Similar Triangles to find PA!</div></div>","audioScriptEn":"Step 1. Radius O A is 5 cm and chord A B is 6 cm. Notice why we draw O P through midpoint M of A B: the line joining the centre to external point P is always the perpendicular bisector of chord A B. So A M is half of 6, which is 3 cm, and angle O M A is 90 degrees.","audioScriptTa":"படி 1. ஆரம் O A சமம் 5 சென்டிமீட்டர், நாண் A B சமம் 6 சென்டிமீட்டர். மையம் O-வையும் வெளிப்புள்ளி P-யையும் இணைக்கும் கோடு OP நாண் A B-க்கு மையக்குத்துக்கோடு என்பதால் M நடுப்புள்ளி ஆகும். எனவே A M சமம் 3 சென்டிமீட்டர் மற்றும் கோணம் O M A சமம் 90 டிகிரி."},{"stepNum":2,"badge":"📐 படி 2: ΔOAM-ல் OM காணுதல் (பிதாகரஸ்)","badgeEn":"📐 Step 2: Find OM using Pythagoras Theorem","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">செங்கோண ΔOAM-ல் (∠OMA = 90°):</div><div class=\"bb-line\">OM² = OA² − AM² = 5² − 3² = 25 − 9 = 16</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">OM = √16 = 4 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">In right ΔOAM (∠OMA = 90°):</div><div class=\"bb-line\">OM² = OA² − AM² = 5² − 3² = 25 − 9 = 16</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">OM = √16 = 4 cm</div></div>","audioScriptEn":"Step 2. In right triangle O M A, we know hypotenuse O A is 5 cm and side A M is 3 cm. Applying Pythagoras Theorem gives O M equals square root of 5 squared minus 3 squared, which is square root of 25 minus 9 equals square root of 16 equals 4 cm.","audioScriptTa":"படி 2. செங்கோண முக்கோணம் O M A-யில் கர்ணம் O A சமம் 5, பக்கம் A M சமம் 3. பிதாகரஸ் தேற்றப்படி O M சமம் ரூட் 5 ஸ்கொயர் கழித்தல் 3 ஸ்கொயர் சமம் ரூட் 16 சமம் 4 சென்டிமீட்டர் ஆகும்."},{"stepNum":3,"badge":"⭐ படி 3: வடிவொத்த விதியால் PA காணுதல்","badgeEn":"⭐ Step 3: Find PA using Similar Triangles","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">தொடுபுள்ளி ஆரம் செங்குத்து என்பதால் <b>∠OAP = 90°</b></div><div class=\"bb-line\">செங்கோண முக்கோணங்கள் <b>ΔAMP ~ ΔOMA</b> (AA விதி)</div><div class=\"bb-line\" style=\"margin-top:6px; color:#fde047; font-weight:800;\">PA / OA = AM / OM &nbsp;⇒&nbsp; PA / 5 = 3 / 4</div><div class=\"bb-line\">PA = (5 × 3) / 4 = 15 / 4 = <b>3.75 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">விடை: தொடுகோடு PA = 3.75 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Radius ⊥ Tangent at contact point A ⇒ <b>∠OAP = 90°</b></div><div class=\"bb-line\">By AA similarity: <b>ΔAMP ~ ΔOMA</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#fde047; font-weight:800;\">PA / OA = AM / OM &nbsp;⇒&nbsp; PA / 5 = 3 / 4</div><div class=\"bb-line\">PA = (5 × 3) / 4 = 15 / 4 = <b>3.75 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Answer: Tangent PA = 3.75 cm</div></div>","audioScriptEn":"Step 3. Why do we switch to similar triangles now? Because radius O A is perpendicular to tangent P A, giving angle O A P equals 90 degrees, so right triangle A M P is similar to right triangle O M A. Taking corresponding sides: P A by O A equals A M by O M. Substituting gives P A by 5 equals 3 by 4. So P A equals 15 by 4, which is 3.75 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. ஆரம் O A தொடுகோட்டிற்குச் செங்குத்து என்பதால் கோணம் O A P சமம் 90 டிகிரி. எனவே செங்கோண முக்கோணங்கள் A M P மற்றும் O M A வடிவொத்தவை. ஒத்த பக்கங்களின் விகிதப்படி P A கீழ் O A சமம் A M கீழ் O M. அதாவது P A கீழ் 5 சமம் 3 கீழ் 4. குறுக்குப் பெருக்கினால் P A சமம் 15 கீழ் 4 சமம் 3.75 சென்டிமீட்டர் கிடைக்கும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us find the tangent length P A when chord A B is 6 cm in a circle of radius 5 cm. Step 1: First, why do we join O to P intersecting A B at M? By circle symmetry, O P is the perpendicular bisector of chord A B, so A M equals half of A B, which is 3 cm, and angle O M A is 90 degrees. Step 2: In right triangle O M A, use Pythagoras Theorem to find O M: O M equals square root of 5 squared minus 3 squared, which is square root of 16 equals 4 cm. Step 3: Why do we use triangle similarity next instead of Pythagoras on triangle O A P? Because we don't know O P yet! Since radius O A is perpendicular to tangent P A, angle O A P is 90 degrees, making right triangle O A P similar to right triangle O M A. So P A by O A equals A M by O M. Substituting gives P A by 5 equals 3 by 4, so P A equals 15 by 4 equals 3.75 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "5m",
          mark: "5 Marks",
          examYear: "2023",
          examTag: "Circles & Tangents 5M",
          isImportant: true,
          q: "AB is a chord of length 6 cm in a circle of radius 5 cm. The tangents at A and B meet at P. Find the length of PA.",
          diagramImg: "math_ch4_5m_q6_circle_tangent.jpg",
          diagramCaption: "Blackboard Solution: Tangents PA & PB to Circle with Chord AB = 6 cm (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <b>Problem Statement:</b><br>
            AB is a chord of length 6 cm in a circle of radius 5 cm. The tangents at A and B intersect at an external point P. Find the length of tangent PA.<br><br>

            <b>Given Data:</b><br>
            • Radius of the circle (OA = OB) = <b>r = 5 cm</b><br>
            • Length of chord AB = <b>6 cm</b><br>
            • Tangents PA and PB meet at external point P.<br><br>

            <b>Geometric Properties:</b><br>
            1. The line OP joining the centre O to external point P is the perpendicular bisector of chord AB.<br>
            2. Let OP intersect AB at point M.<br>
            • M is the midpoint of AB ⇒ <b>AM = AB / 2 = 6 / 2 = 3 cm</b>.<br>
            • ∠OMA = 90°.<br><br>

            <b>Step 1: Finding OM in right ΔOAM:</b><br>
            In right triangle ΔOAM (∠OMA = 90°):<br>
            By Pythagoras Theorem:<br>
            OM² = OA² - AM²<br>
            OM = √(5² - 3²) = √(25 - 9) = √16<br>
            <b style="color:#1d4ed8; font-size:15px;">OM = 4 cm</b><br><br>

            <b>Step 2: Finding PA using Right Triangle Similarity:</b><br>
            Since the radius is perpendicular to the tangent at the point of contact:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              ∠OAP = 90°
            </div><br>
            In right triangle ΔOAP with altitude AM ⊥ OP:<br>
            <b>ΔAMP ~ ΔOMA</b> (or ΔOAP ~ ΔOMA)<br><br>
            Taking the ratio of corresponding sides:<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px;">
              PA / OA = AM / OM
            </div><br>
            Substitute the values:<br>
            PA / 5 = 3 / 4<br><br>
            PA = (5 × 3) / 4<br>
            PA = 15 / 4<br>
            <b style="color:#15803d; font-size:16px;">PA = 3.75 cm</b><br><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              Answer: The length of the tangent PA is 3.75 cm.
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. What is the relation between line OP and chord AB?",
              options: [
                "A. OP is parallel to AB",
                "B. OP is the perpendicular bisector of chord AB",
                "C. OP equals AB",
                "D. OP is tangent to AB"
              ],
              ans: 1,
              explanation: "The line segment connecting the center to the external point where tangents meet is the perpendicular bisector of the chord of contact."
            },
            {
              q: "2. What is the length of AM if chord AB = 6 cm?",
              options: ["A. 2 cm", "B. 3 cm", "C. 4 cm", "D. 5 cm"],
              ans: 1,
              explanation: "M is the midpoint of AB, so AM = 6 / 2 = 3 cm."
            },
            {
              q: "3. What is the calculated length of OM?",
              options: ["A. 3 cm", "B. 4 cm", "C. 5 cm", "D. 2.5 cm"],
              ans: 1,
              explanation: "In right ΔOAM: OM = √(5² - 3²) = √(25 - 9) = √16 = 4 cm."
            },
            {
              q: "4. What is the measure of ∠OAP?",
              options: ["A. 45°", "B. 60°", "C. 90°", "D. 120°"],
              ans: 2,
              explanation: "The radius drawn to the point of contact is perpendicular to the tangent (∠OAP = 90°)."
            },
            {
              q: "5. Which similarity relation is used to find PA?",
              options: ["A. PA / OA = AM / OM", "B. PA / OM = OA / AM", "C. PA × OA = AM × OM", "D. PA = OA + AM"],
              ans: 0,
              explanation: "Comparing right triangles ΔAMP and ΔOMA gives the proportion PA / OA = AM / OM."
            },
            {
              q: "6. What is the calculated length of tangent PA?",
              options: ["A. 3.25 cm", "B. 3.5 cm", "C. 3.75 cm", "D. 4.25 cm"],
              ans: 2,
              explanation: "PA = (5 × 3) / 4 = 15 / 4 = 3.75 cm."
            },
            {
              q: "7. What is the length of tangent PB from the same external point P?",
              options: ["A. 3.75 cm", "B. 5 cm", "C. 4 cm", "D. 3 cm"],
              ans: 0,
              explanation: "Tangents drawn from an external point to a circle are equal in length, so PB = PA = 3.75 cm."
            },
            {
              q: "8. What is the formula for the length of tangent in terms of r, AM, and OM?",
              options: ["A. PA = (r × AM) / OM", "B. PA = r × OM / AM", "C. PA = √(r² + OM²)", "D. PA = r - AM"],
              ans: 0,
              explanation: "From similarity: PA = (r × AM) / OM."
            },
            {
              q: "9. What is the total length of OP?",
              options: ["A. 6.25 cm", "B. 6.5 cm", "C. 7 cm", "D. 5.75 cm"],
              ans: 0,
              explanation: "In right ΔOAP: OP = √(OA² + PA²) = √(5² + 3.75²) = √(25 + 14.0625) = √39.0625 = 6.25 cm."
            },
            {
              q: "10. In which unit of Class 10 does this problem appear?",
              options: ["A. Chapter 4: Geometry (Exercise 4.4)", "B. Chapter 6: Trigonometry", "C. Chapter 7: Mensuration", "D. Chapter 1: Relations"],
              ans: 0,
              explanation: "This is a classic 5-mark question in Chapter 4 Geometry under Exercise 4.4 (Circles & Tangents)."
            }
          ],
          explanation: "In circle with r=5, chord=6, OM=4, right triangle similarity yields tangent PA = 3.75 cm."
        },

        {
          id: "m_em_4_2_6",
          blackboard: {"title":"நடுப்புள்ளிப் பிதாகரஸ் • 4(AQ² + BP²) = 5AB²","engTitle":"Midpoint Pythagoras • 4(AQ² + BP²) = 5AB²","steps":[{"stepNum":1,"badge":"📌 படி 1: நடுப்புள்ளிகள் & ஏன் 3 முறை பிதாகரஸ்?","badgeEn":"📌 Step 1: Diagram, Midpoints & Why 3× Pythagoras?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ∠C = 90° | AC = <b>a</b>, BC = <b>b</b> என்க.</div><div class=\"bb-line\">• P, Q நடுப்புள்ளிகள் ⇒ <b>CP = a/2</b>, <b>CQ = b/2</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் 3 முறை பிதாகரஸ்?</b> AQ², BP², AB² ஆகிய மூன்றும் C-ல் 90° கொண்ட மூன்று செங்கோண முக்கோணங்களின் (ΔACQ, ΔBCP, ΔABC) கர்ணங்கள்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ∠C = 90° | Let AC = <b>a</b>, BC = <b>b</b></div><div class=\"bb-line\">• P, Q are midpoints ⇒ <b>CP = a/2</b>, <b>CQ = b/2</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras 3 Times?</b> Notice AQ², BP², and AB² are the hypotenuses of three right triangles (ΔACQ, ΔBCP, ΔABC) all sharing ∠C = 90°!</div></div>","audioScriptEn":"Step 1. Let side A C be a and B C be b. Since P and Q are midpoints, C P equals a by 2 and C Q equals b by 2. Why do we apply Pythagoras Theorem three times here? Because look at the formula to prove: A Q squared, B P squared, and A B squared are the hypotenuses of three right triangles all sharing the 90 degree angle at C!","audioScriptTa":"படி 1. A C சமம் a, B C சமம் b என்க. P, Q நடுப்புள்ளிகள் என்பதால் C P சமம் a கீழ் 2 மற்றும் C Q சமம் b கீழ் 2. இங்கே ஏன் பிதாகரஸ் தேற்றத்தை மூன்று முறை பயன்படுத்துகிறோம்? ஏனெனில் A Q ஸ்கொயர், B P ஸ்கொயர், A B ஸ்கொயர் ஆகிய மூன்றும் கோணம் C சமம் 90 டிகிரியைக் கொண்ட மூன்று செங்கோண முக்கோணங்களின் கர்ணங்கள் ஆகும்!"},{"stepNum":2,"badge":"✏️ படி 2: ΔACQ மற்றும் ΔBCP-ல் பிதாகரஸ்","badgeEn":"✏️ Step 2: Pythagoras in ΔACQ and ΔBCP","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">• ΔACQ-ல்: AQ² = AC² + CQ² = <b>a² + b²/4</b> ---- (1)</div><div class=\"bb-line\">• ΔBCP-ல்: BP² = BC² + CP² = <b>b² + a²/4</b> ---- (2)</div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">(1) + (2) ⇒ AQ² + BP² = (a² + a²/4) + (b² + b²/4)</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">AQ² + BP² = (5/4)(a² + b²)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">• In ΔACQ: AQ² = AC² + CQ² = <b>a² + b²/4</b> ---- (1)</div><div class=\"bb-line\">• In ΔBCP: BP² = BC² + CP² = <b>b² + a²/4</b> ---- (2)</div><div class=\"bb-line\" style=\"margin-top:6px; color:#86efac;\">Adding (1) + (2): AQ² + BP² = (a² + a²/4) + (b² + b²/4)</div><div class=\"bb-pill-magenta\" style=\"margin-top:8px;\">AQ² + BP² = (5/4)(a² + b²)</div></div>","audioScriptEn":"Step 2. In right triangle A C Q, A Q squared equals a squared plus b squared by 4. In right triangle B C P, B P squared equals b squared plus a squared by 4. Adding both equations gives a squared plus a squared by 4, which is 5 a squared by 4, plus 5 b squared by 4, giving 5 by 4 into a squared plus b squared.","audioScriptTa":"படி 2. செங்கோண முக்கோணம் A C Q-ல் A Q ஸ்கொயர் சமம் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் கீழ் 4. அதேபோல் முக்கோணம் B C P-ல் B P ஸ்கொயர் சமம் b ஸ்கொயர் கூட்டல் a ஸ்கொயர் கீழ் 4. இரண்டையும் கூட்டினால் 5 கீழ் 4 பெருக்கல் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் கிடைக்கும்."},{"stepNum":3,"badge":"⭐ படி 3: 4-ஆல் பெருக்கி AB² பிரதியிடுதல்","badgeEn":"⭐ Step 3: Multiply by 4 & Substitute AB²","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">இருபுறமும் 4-ஆல் பெருக்க: 4(AQ² + BP²) = 5(a² + b²)</div><div class=\"bb-line\">பெரிய செங்கோண ΔABC-ல்: <b>a² + b² = AB²</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ 4(AQ² + BP²) = 5AB² (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Multiply both sides by 4: 4(AQ² + BP²) = 5(a² + b²)</div><div class=\"bb-line\">In main right ΔABC: <b>a² + b² = AB²</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ 4(AQ² + BP²) = 5AB² (Hence Proved!)</div></div>","audioScriptEn":"Step 3. Multiply both sides by 4 to clear the fraction: 4 into A Q squared plus B P squared equals 5 into a squared plus b squared. Finally, in main right triangle A B C, by Pythagoras Theorem, a squared plus b squared equals A B squared. Substituting gives 4 into A Q squared plus B P squared equals 5 A B squared. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. பின்னத்தை நீக்க இருபுறமும் 4-ஆல் பெருக்கினால் 4 பெருக்கல் A Q ஸ்கொயர் கூட்டல் B P ஸ்கொயர் சமம் 5 பெருக்கல் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் கிடைக்கும். பெரிய செங்கோண முக்கோணம் A B C-ல் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் சமம் A B ஸ்கொயர் ஆகும். அதனைப் பிரதியிட 4 பெருக்கல் A Q ஸ்கொயர் கூட்டல் B P ஸ்கொயர் சமம் 5 A B ஸ்கொயர் என நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us prove that 4 times A Q squared plus B P squared equals 5 A B squared in triangle A B C right-angled at C, where P and Q are midpoints of C A and C B. Why do we apply Pythagoras Theorem three times here? Look at the expression we need to prove: A Q squared, B P squared, and A B squared are the squares of the hypotenuses of three right triangles sharing the right angle at C! Step 1: Let A C equals a and B C equals b, so C P equals a by 2 and C Q equals b by 2. Step 2: In right triangle A C Q, A Q squared equals a squared plus b squared by 4. In right triangle B C P, B P squared equals b squared plus a squared by 4. Step 3: Adding both equations gives A Q squared plus B P squared equals 5 by 4 into a squared plus b squared. Multiply by 4 and replace a squared plus b squared with A B squared from triangle A B C, giving 4 into A Q squared plus B P squared equals 5 A B squared. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          videoUrl: "https://youtu.be/Y4ss__Lhs50",
          type: "5m",
          mark: "5 Marks",
          examYear: "2024",
          examTag: "Board Favorite 5M",
          isImportant: true,
          q: "P and Q are the midpoints of CA and CB respectively, of ΔABC, right-angled at C. Prove that 4(AQ² + BP²) = 5AB².",
          diagramImg: "math_ch4_5m_q7_midpoint_pythag.jpg",
          diagramCaption: "Blackboard Solution: Midpoint Theorem Application 4(AQ² + BP²) = 5AB² (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <b>Problem Statement:</b><br>
            P and Q are the midpoints of the sides CA and CB respectively, of a triangle ΔABC right-angled at C. Prove that:<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              4(AQ² + BP²) = 5AB²
            </div><br>

            <b>Given:</b><br>
            • In ΔABC, ∠C = 90°.<br>
            • P is the midpoint of CA ⇒ <b>CP = PA = AC / 2</b>.<br>
            • Q is the midpoint of CB ⇒ <b>CQ = QB = BC / 2</b>.<br><br>

            <b>Let Side Lengths:</b><br>
            Let AC = <b>a</b> and BC = <b>b</b>.<br>
            Then CP = <b>a/2</b> and CQ = <b>b/2</b>.<br><br>

            <b>Step 1: Applying Pythagoras Theorem in right ΔACQ:</b><br>
            In right triangle ΔACQ (∠C = 90°):<br>
            AQ² = AC² + CQ²<br>
            AQ² = a² + (b/2)²<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              AQ² = a² + b²/4 ---- (1)
            </div><br>

            <b>Step 2: Applying Pythagoras Theorem in right ΔBCP:</b><br>
            In right triangle ΔBCP (∠C = 90°):<br>
            BP² = BC² + CP²<br>
            BP² = b² + (a/2)²<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              BP² = b² + a²/4 ---- (2)
            </div><br>

            <b>Step 3: Adding Equations (1) and (2):</b><br>
            AQ² + BP² = (a² + b²/4) + (b² + a²/4)<br>
            AQ² + BP² = (a² + a²/4) + (b² + b²/4)<br>
            AQ² + BP² = (5a²/4) + (5b²/4)<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; color:#1d4ed8; font-size:15px;">
              AQ² + BP² = (5/4)(a² + b²)
            </div><br>

            <b>Step 4: Multiplying both sides by 4:</b><br>
            4(AQ² + BP²) = 5(a² + b²) ---- (3)<br><br>

            <b>Step 5: Relating to Hypotenuse AB:</b><br>
            In the main right triangle ΔABC (∠C = 90°):<br>
            AB² = AC² + BC² = a² + b² ---- (4)<br><br>

            Substituting equation (4) into equation (3):<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; color:#15803d; font-size:16px;">
              4(AQ² + BP²) = 5AB²
            </div><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ 4(AQ² + BP²) = 5AB² (Hence proved!)
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. At which vertex is the triangle ΔABC right-angled?",
              options: ["A. Vertex A", "B. Vertex B", "C. Vertex C (∠C = 90°)", "D. Vertex P"],
              ans: 2,
              explanation: "The problem clearly states that ΔABC is right-angled at C."
            },
            {
              q: "2. Since P is the midpoint of CA, what is the length of CP?",
              options: ["A. CA / 2", "B. CA", "C. 2 CA", "D. CA / 4"],
              ans: 0,
              explanation: "Midpoint divides a line segment into two equal halves: CP = CA / 2 = a / 2."
            },
            {
              q: "3. What is CQ² in terms of b (where b = BC)?",
              options: ["A. b²", "B. b² / 2", "C. b² / 4", "D. b² / 16"],
              ans: 2,
              explanation: "CQ = b / 2, so CQ² = (b / 2)² = b² / 4."
            },
            {
              q: "4. What is the expression for AQ² in right ΔACQ?",
              options: ["A. a² + b²", "B. a² + b²/4", "C. a²/4 + b²", "D. a² - b²/4"],
              ans: 1,
              explanation: "By Pythagoras theorem in ΔACQ: AQ² = AC² + CQ² = a² + b²/4."
            },
            {
              q: "5. What is the expression for BP² in right ΔBCP?",
              options: ["A. b² + a²/4", "B. b² + a²", "C. a² + b²/2", "D. a² - b²/4"],
              ans: 0,
              explanation: "By Pythagoras theorem in ΔBCP: BP² = BC² + CP² = b² + a²/4."
            },
            {
              q: "6. What is the sum (a² + a²/4) equal to?",
              options: ["A. 2a²", "B. 5a² / 4", "C. 3a² / 4", "D. 4a² / 5"],
              ans: 1,
              explanation: "a² + a²/4 = (4a² + a²)/4 = 5a²/4."
            },
            {
              q: "7. What common factor is factored out from AQ² + BP²?",
              options: ["A. 4/5", "B. 5/4", "C. 5", "D. 4"],
              ans: 1,
              explanation: "AQ² + BP² = (5a²/4) + (5b²/4) = (5/4)(a² + b²)."
            },
            {
              q: "8. What does (a² + b²) represent in right ΔABC?",
              options: ["A. AB", "B. AB²", "C. 2 AB²", "D. AB / 2"],
              ans: 1,
              explanation: "By Pythagoras Theorem in ΔABC: AC² + BC² = a² + b² = AB²."
            },
            {
              q: "9. Cross-multiplying the denominator 4 to the left-hand side yields what final identity?",
              options: ["A. 5(AQ² + BP²) = 4AB²", "B. 4(AQ² + BP²) = 5AB²", "C. AQ² + BP² = 5AB²", "D. 4(AQ + BP) = 5AB"],
              ans: 1,
              explanation: "Multiplying (AQ² + BP²) = (5/4)AB² by 4 gives 4(AQ² + BP²) = 5AB²."
            },
            {
              q: "10. In which exercise of Chapter 4 Geometry is this standard problem found?",
              options: ["A. Exercise 4.1", "B. Exercise 4.2", "C. Exercise 4.3 (Pythagoras Theorem Applications)", "D. Exercise 4.4"],
              ans: 2,
              explanation: "This classic algebraic Pythagoras problem is from Exercise 4.3 in the Tamil Nadu Class 10 Maths textbook."
            }
          ],
          explanation: "Applying Pythagoras to ΔACQ and ΔBCP yields AQ²+BP² = (5/4)(a²+b²) = (5/4)AB², proving 4(AQ²+BP²) = 5AB²."
        },

        {
          id: "m_em_4_2_7",
          blackboard: {"title":"மாற்று வட்டத்துண்டுத் தேற்றம் • ∠PAB = ∠ACB","engTitle":"Alternate Segment Theorem • ∠PAB = ∠ACB","steps":[{"stepNum":1,"badge":"📌 படி 1: கூற்று, அமைப்பு & ஏன் விட்டம் AD?","badgeEn":"📌 Step 1: Statement, Diagram & Why Diameter AD?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">மாற்று வட்டத்துண்டுத் தேற்றம்:</div><div class=\"bb-line\">தொடுகோட்டிற்கும் நாணிற்கும் இடைப்பட்ட கோணம், மாற்று வட்டத்துண்டில் அமையும் கோணத்திற்குச் சமம் (<b>∠PAB = ∠ACB</b>).</div><div class=\"bb-line\" style=\"margin-top:6px; color:#fde047;\">• <b>அமைப்பு:</b> A வழியே விட்டம் AD வரைந்து BD-ஐ இணைக்கவும்.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் விட்டம் AD?</b> விட்டம் நமக்கு இரண்டு 90° கோணங்களைத் தரும்: (1) ∠PAD = 90° (தொடுபுள்ளி), (2) ∠ABD = 90° (அரைவட்டம்)!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-box-title\" style=\"color:#fde047;\">Alternate Segment Theorem:</div><div class=\"bb-line\">The angle between a tangent and a chord equals the angle subtended by the chord in the alternate segment (<b>∠PAB = ∠ACB</b>).</div><div class=\"bb-line\" style=\"margin-top:6px; color:#fde047;\">• <b>Construction:</b> Draw diameter AD through O and join BD.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Diameter AD?</b> A diameter gives two 90° angles immediately: ∠PAD = 90° (tangent) and ∠ABD = 90° (semicircle)!</div></div>","audioScriptEn":"Step 1. We want to prove angle P A B equals angle A C B. Why do we construct diameter A D through centre O and join B D? Because diameter A D instantly gives us two 90 degree angles: one with the tangent at A, and one inscribed in the semicircle at B!","audioScriptTa":"படி 1. கோணம் P A B சமம் கோணம் A C B என நிரூபிக்க வேண்டும். இங்கே ஏன் A வழியே விட்டம் A D வரைந்து B D-ஐ இணைக்கிறோம்? ஏனெனில் விட்டம் A D உடனடியாக நமக்கு இரண்டு 90 டிகிரி கோணங்களைத் தருகிறது: ஒன்று A-யில் தொடுகோட்டுடனும், மற்றொன்று B-யில் அரைவட்டத்திலும்!"},{"stepNum":2,"badge":"📐 படி 2: இரு 90° கோணங்களை இணைத்தல்","badgeEn":"📐 Step 2: Express Both Angles as 90° − ∠DAB","chalkHtml":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">1. விட்டம் AD ⊥ தொடுகோடு PA ⇒ ∠PAD = 90°</div><div class=\"bb-line\" style=\"color:#fde047; margin-left:12px;\">⇒ <b>∠PAB = 90° − ∠DAB</b> ---- (1)</div><div class=\"bb-line\" style=\"margin-top:6px;\">2. அரைவட்டக் கோணம் ∠ABD = 90° என்பதால் ΔABD-ல்:</div><div class=\"bb-line\" style=\"color:#86efac; margin-left:12px;\">⇒ <b>∠ADB = 90° − ∠DAB</b> ---- (2)</div></div>","chalkHtmlEn":"<div class=\"bb-box-yellow\"><div class=\"bb-line\">1. Diameter AD ⊥ Tangent PA ⇒ ∠PAD = 90°</div><div class=\"bb-line\" style=\"color:#fde047; margin-left:12px;\">⇒ <b>∠PAB = 90° − ∠DAB</b> ---- (1)</div><div class=\"bb-line\" style=\"margin-top:6px;\">2. Angle in semicircle ∠ABD = 90°, so in right ΔABD:</div><div class=\"bb-line\" style=\"color:#86efac; margin-left:12px;\">⇒ <b>∠ADB = 90° − ∠DAB</b> ---- (2)</div></div>","audioScriptEn":"Step 2. Since diameter A D is perpendicular to tangent P A, angle P A D is 90 degrees, so angle P A B equals 90 degrees minus angle D A B. Next, in triangle A B D, angle A B D is in a semicircle, so it is 90 degrees. Therefore, the remaining acute angles sum to 90 degrees, giving angle A D B equals 90 degrees minus angle D A B.","audioScriptTa":"படி 2. விட்டம் தொடுகோட்டிற்குச் செங்குத்து என்பதால் கோணம் P A D சமம் 90 டிகிரி, ஆகவே கோணம் P A B சமம் 90 டிகிரி கழித்தல் கோணம் D A B. அடுத்து அரைவட்டக் கோணம் A B D சமம் 90 டிகிரி என்பதால் செங்கோண முக்கோணம் A B D-யில் கோணம் A D B சமம் 90 டிகிரி கழித்தல் கோணம் D A B கிடைக்கும்."},{"stepNum":3,"badge":"⭐ படி 3: ஒரே வட்டத்துண்டுக் கோணம் & முடிவு","badgeEn":"⭐ Step 3: Angles in Same Segment & Conclusion","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">(1) மற்றும் (2)-லிருந்து: <b>∠PAB = ∠ADB</b></div><div class=\"bb-line\">ஒரே வட்டத்துண்டில் அமையும் கோணங்கள் சமம் என்பதால்: <b>∠ADB = ∠ACB</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ ∠PAB = ∠ACB (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">From (1) and (2): <b>∠PAB = ∠ADB</b></div><div class=\"bb-line\">Angles in the same segment subtended by chord AB are equal: <b>∠ADB = ∠ACB</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ ∠PAB = ∠ACB (Hence Proved!)</div></div>","audioScriptEn":"Step 3. Since both angle P A B and angle A D B equal 90 degrees minus angle D A B, we get angle P A B equals angle A D B. Now look at angles A D B and A C B: both stand on the same chord A B in the same segment, so angle A D B equals angle A C B. Therefore, angle P A B equals angle A C B. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 3. சமன்பாடுகள் 1 மற்றும் 2-லிருந்து கோணம் P A B சமம் கோணம் A D B எனத் தெரிகிறது. மேலும் நாண் A B ஒரே வட்டத்துண்டில் தாங்கும் கோணங்கள் சமம் என்பதால் கோணம் A D B சமம் கோணம் A C B ஆகும். எனவே கோணம் P A B சமம் கோணம் A C B எனத் தேற்றம் நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us state and prove the Alternate Segment Theorem. For tangent P A touching at A and chord A B, we must prove angle P A B equals angle A C B in the alternate segment. Why do we construct diameter A D through centre O and join B D? Because a diameter automatically gives us two 90 degree right angles: one between the diameter and the tangent, and one inscribed in the semicircle! Step 1: Angle P A D is 90 degrees, so angle P A B equals 90 degrees minus angle D A B. Step 2: Angle A B D in the semicircle is 90 degrees, so in right triangle A B D, angle A D B also equals 90 degrees minus angle D A B. Step 3: Therefore angle P A B equals angle A D B. Since angles in the same segment subtended by chord A B are equal, angle A D B equals angle A C B. Thus angle P A B equals angle A C B. Hence proved! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          videoUrl: "https://youtu.be/1P1iQmAbIAM",
          type: "5m",
          mark: "5 Marks",
          examYear: "2024",
          examTag: "2024* (Theorem Proof)",
          isImportant: true,
          q: "State and prove Alternate Segment Theorem.",
          diagramImg: "math_ch4_5m_q8_alternate_segment.jpg",
          diagramCaption: "Blackboard Solution: Alternate Segment Theorem Proof ∠PAB = ∠ACB (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>Alternate Segment Theorem:</b><br>
              <i>The angle between a tangent and a chord through the point of contact is equal to the angle subtended by the chord in the alternate segment.</i>
            </div>

            <b>Given:</b><br>
            • A circle with centre O.<br>
            • A tangent PA touches the circle at point A.<br>
            • AB is a chord drawn through the point of contact A.<br>
            • C is any point on the circle in the alternate segment.<br><br>

            <b>To Prove:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              ∠PAB = ∠ACB
            </div><br>

            <b>Construction:</b><br>
            Draw the diameter AD through centre O. Join BD.<br><br>

            <b>Proof:</b><br>
            <table style="width:100%; border-collapse:collapse; margin:10px 0;">
              <thead>
                <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                  <th style="padding:8px 10px; width:8%;">No.</th>
                  <th style="padding:8px 10px; width:52%;">Mathematical Statement</th>
                  <th style="padding:8px 10px; width:40%;">Reason / Justification</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">1.</td>
                  <td style="padding:8px 10px;">AD is diameter and PA is tangent:<br><b>∠PAD = 90°</b></td>
                  <td style="padding:8px 10px; color:#475569;">Radius/diameter is perpendicular to tangent at point of contact</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">2.</td>
                  <td style="padding:8px 10px;">∠PAB = ∠PAD - ∠DAB<br>⇒ <b>∠PAB = 90° - ∠DAB</b></td>
                  <td style="padding:8px 10px; color:#475569;">From angle addition property ---- (1)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">3.</td>
                  <td style="padding:8px 10px;">In ΔABD, AD is diameter:<br><b>∠ABD = 90°</b></td>
                  <td style="padding:8px 10px; color:#475569;">Angle inscribed in a semicircle is a right angle (90°)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">4.</td>
                  <td style="padding:8px 10px;">In right ΔABD:<br>∠ADB + ∠DAB = 90°<br>⇒ <b>∠ADB = 90° - ∠DAB</b></td>
                  <td style="padding:8px 10px; color:#475569;">Sum of acute angles in a right triangle ---- (2)</td>
                </tr>
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px 10px; font-weight:700;">5.</td>
                  <td style="padding:8px 10px;">From (1) and (2):<br><b>∠PAB = ∠ADB</b></td>
                  <td style="padding:8px 10px; color:#475569;">Both equal (90° - ∠DAB) ---- (3)</td>
                </tr>
                <tr>
                  <td style="padding:8px 10px; font-weight:700;">6.</td>
                  <td style="padding:8px 10px;">∠ADB = ∠ACB<br>⇒ <b style="color:#15803d; font-size:15px;">∠PAB = ∠ACB</b></td>
                  <td style="padding:8px 10px; font-weight:700; color:#15803d;">Angles subtended by chord AB in the same segment are equal!</td>
                </tr>
              </tbody>
            </table>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ ∠PAB = ∠ACB (Alternate Segment Theorem is successfully proved)
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. What does the Alternate Segment Theorem state?",
              options: [
                "A. Tangent is equal to the chord",
                "B. Angle between tangent and chord equals the angle in the alternate segment",
                "C. Opposite angles in cyclic quad sum to 360°",
                "D. Angle at center is equal to angle at circumference"
              ],
              ans: 1,
              explanation: "The theorem states that the angle between a tangent and a chord equals the angle subtended by that chord in the opposite (alternate) segment."
            },
            {
              q: "2. Which diameter is drawn as a construction line?",
              options: ["A. Diameter passing through B", "B. Diameter AD passing through contact point A", "C. Diameter through C", "D. Any random chord"],
              ans: 1,
              explanation: "Diameter AD drawn from contact point A creates a 90° angle with the tangent."
            },
            {
              q: "3. What is the value of ∠PAD?",
              options: ["A. 45°", "B. 60°", "C. 90°", "D. 180°"],
              ans: 2,
              explanation: "Diameter AD contains radius OA, and radius is perpendicular to tangent PA at contact point A, so ∠PAD = 90°."
            },
            {
              q: "4. Why is ∠ABD equal to 90° in the construction?",
              options: ["A. Angle in a semicircle is a right angle", "B. Alternate angle", "C. Tangent theorem", "D. By definition"],
              ans: 0,
              explanation: "Since AD is the diameter of the circle, the inscribed angle subtended by a diameter (in a semicircle) is always 90°."
            },
            {
              q: "5. Both ∠PAB and ∠ADB are equal to which expression?",
              options: ["A. 90° + ∠DAB", "B. 90° - ∠DAB", "C. 180° - ∠DAB", "D. 2 ∠DAB"],
              ans: 1,
              explanation: "∠PAB = 90° - ∠DAB and in right ΔABD, ∠ADB = 90° - ∠DAB. Hence ∠PAB = ∠ADB."
            },
            {
              q: "6. Why is ∠ADB equal to ∠ACB?",
              options: ["A. Vertically opposite angles", "B. Angles in the same segment of a circle are equal", "C. Alternate angles", "D. Radii are equal"],
              ans: 1,
              explanation: "Both ∠ADB and ∠ACB are subtended by the same chord AB in the same segment of the circle, so they are equal."
            },
            {
              q: "7. If ∠PAB = 65°, what is the measure of ∠ACB?",
              options: ["A. 25°", "B. 65°", "C. 115°", "D. 130°"],
              ans: 1,
              explanation: "By the Alternate Segment Theorem, ∠ACB = ∠PAB = 65°."
            },
            {
              q: "8. If ∠ACB = 50°, what is the angle between the tangent and the chord?",
              options: ["A. 40°", "B. 50°", "C. 100°", "D. 25°"],
              ans: 1,
              explanation: "The angle between the tangent and chord ∠PAB equals the alternate segment angle ∠ACB = 50°."
            },
            {
              q: "9. Does the theorem hold for chords of any length?",
              options: ["A. Yes, for any chord and tangent pair", "B. Only for diameters", "C. Only if chord equals radius", "D. No"],
              ans: 0,
              explanation: "The Alternate Segment Theorem is universal for any tangent and any chord through the point of contact."
            },
            {
              q: "10. In Tamil Nadu State Board Class 10, in which chapter is Alternate Segment Theorem studied?",
              options: ["A. Chapter 4: Geometry", "B. Chapter 3: Algebra", "C. Chapter 5: Coordinate Geometry", "D. Chapter 7: Mensuration"],
              ans: 0,
              explanation: "It is Theorem 6 in Chapter 4 Geometry (Section 4.4 Circles and Tangents)."
            }
          ],
          explanation: "Alternate Segment Theorem proof establishing ∠PAB = ∠ACB via diameter construction and semicircle 90° angle."
        },

        {
          id: "m_em_4_2_8",
          blackboard: {"title":"தொடுபுள்ளி ஆரம் செங்குத்து • OA ⊥ PQ","engTitle":"Radius ⊥ Tangent Proof • OA ⊥ PQ","steps":[{"stepNum":1,"badge":"📌 படி 1: அமைப்பு & ஏன் மிகக் குறைந்த தொலைவு தத்துவம்?","badgeEn":"📌 Step 1: Diagram, Setup & Why Shortest Distance?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>கொடுக்கப்பட்டது:</b> வட்ட மையம் O, A-ல் தொடுகோடு PQ, ஆரம் OA.</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>அமைப்பு:</b> PQ மீது A தவிர வேறொரு புள்ளி Q எடுத்து OQ இணைக்க (வட்டத்தை R-ல் வெட்டட்டும்).</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் இம்முறை?</b> கோண அளவு கொடுக்கப்படாததால், 'ஒரு புள்ளியிலிருந்து கோட்டிற்கு வரையப்படும் மிகக் குறைந்த தூரம் செங்குத்து ஆகும்' என்ற பண்பைப் பயன்படுத்துகிறோம்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>Given:</b> Circle centre O, tangent PQ touching at A, radius OA.</div><div class=\"bb-line\" style=\"color:#fde047;\">• <b>Construction:</b> Pick any point Q ≠ A on PQ; join OQ meeting circle at R.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Shortest Distance?</b> No angle is given, so we prove OA is shorter than every other segment OQ—and the shortest segment to a line is always perpendicular!</div></div>","audioScriptEn":"Step 1. Tangent P Q touches the circle only at point A. Why do we pick another point Q on P Q and use the shortest distance principle? Because no angles are given! If we prove O A is shorter than every other segment O Q to the line, geometry guarantees O A must be perpendicular to P Q.","audioScriptTa":"படி 1. தொடுகோடு P Q வட்டத்தை A என்ற ஒரே புள்ளியில் மட்டுமே தொடுகிறது. கோண அளவுகள் கொடுக்கப்படாததால், தொடுகோட்டின் மீது A-ஐத் தவிர வேறு புள்ளி Q எடுத்து O A-வே மிகக் குறைந்த தொலைவு எனக் காட்டப் போகிறோம்!"},{"stepNum":2,"badge":"⭐ படி 2: OQ > OA எனக் காட்டி செங்குத்தை நிறுவுதல்","badgeEn":"⭐ Step 2: Show OQ > OA & Conclude OA ⊥ PQ","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">1. PQ வட்டத்தை A-ல் மட்டுமே தொடுவதால் Q வட்டத்திற்கு வெளியே அமையும் ⇒ <b>OQ > OR</b></div><div class=\"bb-line\">2. OR மற்றும் OA ஆரங்கள் என்பதால் OR = OA ⇒ <b>OQ > OA</b></div><div class=\"bb-line\">3. எனவே O-விலிருந்து PQ-க்கு <b>OA-வே மிகக் குறைந்த தொலைவு</b>.</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ OA ⊥ PQ (நிரூபிக்கப்பட்டது!)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">1. Since PQ touches circle only at A, Q lies outside ⇒ <b>OQ > OR</b></div><div class=\"bb-line\">2. Both OR and OA are radii, so OR = OA ⇒ <b>OQ > OA</b></div><div class=\"bb-line\">3. This holds for every point Q ≠ A on PQ, so <b>OA is the shortest distance</b>.</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">∴ OA ⊥ PQ (Hence Proved!)</div></div>","audioScriptEn":"Step 2. Since Q lies outside the circle, segment O Q extends beyond point R on the circle, so O Q is greater than O R. Because O R and O A are both radii of the same circle, O R equals O A. Substituting gives O Q is greater than O A for every point Q other than A. Thus O A is the shortest distance from centre O to tangent P Q, which proves O A is perpendicular to P Q! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. Q வட்டத்திற்கு வெளியே அமைவதால் O Q பெரியது O R ஆகும். O R மற்றும் O A இரண்டும் ஒரே வட்டத்தின் ஆரங்கள் என்பதால் O R சமம் O A. எனவே O Q பெரியது O A. இது PQ-வின் மற்ற அனைத்துப் புள்ளிகளுக்கும் பொருந்துவதால் O A-வே மிகக் குறைந்த தொலைவு, ஆகவே O A செங்குத்து P Q என நிறுவப்பட்டது! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us prove that the tangent P Q at point A is perpendicular to the radius O A. Why do we use the Shortest Distance Principle instead of measuring angles? Because we do not know any angle yet! Take any other point Q on tangent P Q and join O Q cutting the circle at R. Since Q lies strictly outside the circle, O Q is greater than O R. Since O R and O A are both radii of the same circle, O R equals O A, which means O Q is greater than O A for every point Q other than A. Thus O A is the shortest distance from centre O to line P Q. Since the shortest segment from a point to a line is always perpendicular, O A is perpendicular to P Q! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          videoUrl: "https://youtu.be/QzgfbX1CaQI",
          type: "5m",
          mark: "5 Marks",
          examYear: "2023",
          examTag: "Fundamental Theorem 5M",
          isImportant: true,
          q: "Prove that the radius is perpendicular to the tangent at the point of contact.",
          diagramImg: "math_ch4_5m_q9_radius_perpendicular.jpg",
          diagramCaption: "Blackboard Solution: Tangent PQ ⊥ Radius OA at Point of Contact A (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>Statement:</b><br>
              <i>The tangent at any point of a circle is perpendicular to the radius through the point of contact.</i>
            </div>

            <b>Given:</b><br>
            • A circle with centre O.<br>
            • A line PQ is tangent to the circle at point A.<br>
            • OA is the radius connecting centre O to point of contact A.<br><br>

            <b>To Prove:</b><br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px; color:#1d4ed8;">
              OA ⊥ PQ
            </div><br>

            <b>Construction:</b><br>
            Take any point Q (other than A) on the tangent line PQ. Join the line segment OQ. Let OQ intersect the circle at point R.<br><br>

            <b>Proof:</b><br>
            <div style="margin:6px 0 6px 12px; line-height:1.9;">
              1. A line is tangent to a circle if and only if it touches the circle at exactly <b>one single point</b>.<br>
              2. Point A is the only point of contact where tangent PQ touches the circle.<br>
              3. Therefore, every other point on the tangent line PQ must lie <b>strictly outside</b> the circle.<br>
              4. Since point Q lies outside the circle, the distance from centre O to Q must be greater than the radius:<br>
              <div style="margin:4px 0 4px 18px; font-weight:700;">
                OQ > OR
              </div>
              5. But OR and OA are both radii of the same circle, so <b>OR = OA</b>.<br>
              6. Substituting OR = OA:<br>
              <div style="margin:4px 0 4px 18px; font-weight:700; color:#1d4ed8;">
                OQ > OA  (or OA < OQ)
              </div>
              7. This inequality holds true for <b>every point</b> on the tangent line PQ, except the point of contact A.<br>
              8. Consequently, the line segment <b>OA is the shortest distance</b> from the centre O to the tangent line PQ.<br>
              9. By the fundamental geometric theorem, the shortest distance from an external point to a straight line is the <b>perpendicular distance</b>.<br>
              <div style="margin:6px 0 6px 18px; font-weight:700; color:#15803d; font-size:16px;">
                ∴ OA ⊥ PQ
              </div>
            </div>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              ∴ The radius OA is perpendicular to the tangent PQ at the point of contact A. (Hence proved!)
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. How many points of intersection does a tangent have with a circle?",
              options: ["A. Two points", "B. Exactly one point", "C. Infinite points", "D. Zero points"],
              ans: 1,
              explanation: "By definition, a tangent touches a circle at exactly one single point of contact."
            },
            {
              q: "2. Where does every point on a tangent line (except the point of contact) lie relative to the circle?",
              options: ["A. Inside the circle", "B. Strictly outside the circle", "C. On the circle", "D. At the centre"],
              ans: 1,
              explanation: "Because only the point of contact touches the circle, all other points on the tangent line must lie outside the circle."
            },
            {
              q: "3. If Q lies outside the circle and R is the intersection of OQ with the circle, what is true?",
              options: ["A. OQ = OR", "B. OQ < OR", "C. OQ > OR", "D. OQ + OR = 0"],
              ans: 2,
              explanation: "Since point Q lies outside the circle, the segment OQ extends beyond the circle's boundary, so OQ > OR."
            },
            {
              q: "4. Why is OR equal to OA?",
              options: ["A. Both are chords", "B. Both are radii of the same circle", "C. Both are tangents", "D. By Pythagoras theorem"],
              ans: 1,
              explanation: "Points A and R both lie on the circle, so OA and OR are radii of the same circle and equal in length."
            },
            {
              q: "5. What inequality relates OA and OQ for any external point Q on the tangent?",
              options: ["A. OA > OQ", "B. OA < OQ (i.e. OQ > OA)", "C. OA = OQ", "D. OA × OQ = 1"],
              ans: 1,
              explanation: "OA is equal to the radius, while OQ is strictly greater than the radius, so OA < OQ."
            },
            {
              q: "6. What does OA represent among all line segments joining O to line PQ?",
              options: ["A. The longest segment", "B. The median segment", "C. The shortest distance", "D. The diagonal"],
              ans: 2,
              explanation: "Since OA is smaller than OQ for any other point Q on PQ, OA is the unique shortest segment."
            },
            {
              q: "7. What geometric property does the shortest distance from a point to a line have?",
              options: ["A. It is parallel to the line", "B. It is perpendicular to the line", "C. It makes a 45° angle", "D. It is tangent to the line"],
              ans: 1,
              explanation: "The shortest distance between a point and a straight line is always along the perpendicular line dropped to it."
            },
            {
              q: "8. What is the angle between the radius and the tangent at the contact point?",
              options: ["A. 45°", "B. 60°", "C. 90°", "D. 180°"],
              ans: 2,
              explanation: "Because OA ⊥ PQ, the angle between the radius and the tangent is exactly 90°."
            },
            {
              q: "9. How many tangents can be drawn to a circle from a point on the circle itself?",
              options: ["A. Exactly one", "B. Two", "C. Infinite", "D. Zero"],
              ans: 0,
              explanation: "At any given point on a circle, there is one and only one tangent line perpendicular to the radius at that point."
            },
            {
              q: "10. How many tangents can be drawn to a circle from an external point?",
              options: ["A. One", "B. Exactly two", "C. Three", "D. Infinite"],
              ans: 1,
              explanation: "From any point outside a circle, exactly two tangents can be drawn to the circle, and both are equal in length."
            }
          ],
          explanation: "Logical proof showing OA is the shortest distance from center O to tangent line PQ, therefore OA ⊥ PQ."
        },

        {
          id: "m_em_4_1_6",
          blackboard: {"title":"விளக்குக் கம்ப உயரம் • h = 3.3 மீ","engTitle":"Lamp Post Height • h = 3.3 m","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் AA வடிவொத்த விதி?","badgeEn":"📌 Step 1: Diagram, Given & Why AA Similarity?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• பெண் CD = <b>1.25 மீ</b>, கண்ணாடி தூரம் DM = <b>2.5 மீ</b></div><div class=\"bb-line\">• கம்பம் தூரம் BM = <b>6.6 மீ</b>, கம்ப உயரம் AB = <b>h மீ</b> என்க.</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் AA வடிவொத்த விதி?</b> இரண்டும் தரையில் 90° செங்குத்து (∠ABM = ∠CDM = 90°), மற்றும் ஒளி எதிரொளிப்பு விதிப்படி ∠AMB = ∠CMD. எனவே ΔABM ~ ΔCDM!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Girl CD = <b>1.25 m</b>, Girl-to-mirror DM = <b>2.5 m</b></div><div class=\"bb-line\">• Post-to-mirror BM = <b>6.6 m</b>, Let lamp post height AB = <b>h m</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why AA Similarity?</b> Both stand vertical (∠ABM = ∠CDM = 90°) and by Law of Reflection, incidence = reflection (∠AMB = ∠CMD), so ΔABM ~ ΔCDM!</div></div>","audioScriptEn":"Step 1. The girl's height C D is 1.25 m, distance D M is 2.5 m, and lamp post distance B M is 6.6 m. Why do we use A A similarity here? Because both the girl and the lamp post make 90 degrees with the flat ground, and by the Law of Reflection in the mirror, angle A M B equals angle C M D. Thus two angles match, making triangles A B M and C D M similar!","audioScriptTa":"படி 1. பெண்ணின் உயரம் C D சமம் 1.25 மீட்டர், தூரம் D M சமம் 2.5 மீட்டர், விளக்குக் கம்பம் தூரம் B M சமம் 6.6 மீட்டர். இங்கே ஏன் A A வடிவொத்த விதியைப் பயன்படுத்துகிறோம்? ஏனெனில் இரண்டும் தரையில் 90 டிகிரி செங்குத்தாக உள்ளன, மேலும் ஒளி எதிரொளிப்பு விதியின்படி படுகோணம் சமம் எதிரொளிப்புக் கோணம் என்பதால் முக்கோணங்கள் A B M மற்றும் C D M வடிவொத்தவை!"},{"stepNum":2,"badge":"⭐ படி 2: விகிதம் & எளிய கணக்கீடு","badgeEn":"⭐ Step 2: Side Ratio & Calculation","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">ஒத்த பக்கங்களின் விகிதம்: <b>AB / CD = BM / DM</b></div><div class=\"bb-line\" style=\"margin-top:4px;\">h / 1.25 = 6.6 / 2.5</div><div class=\"bb-line\">h = (1.25 × 6.6) / 2.5 = 6.6 / 2 &nbsp;(ஏனெனில் 1.25 / 2.5 = 1/2)</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: விளக்குக் கம்ப உயரம் h = 3.3 மீ (330 செ.மீ)</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Proportion of similar sides: <b>AB / CD = BM / DM</b></div><div class=\"bb-line\" style=\"margin-top:4px;\">h / 1.25 = 6.6 / 2.5</div><div class=\"bb-line\">h = (1.25 × 6.6) / 2.5 = 6.6 / 2 &nbsp;(since 1.25 / 2.5 = 0.5)</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Height of Lamp Post h = 3.3 m (330 cm)</div></div>","audioScriptEn":"Step 2. From similar triangles, write the proportion: A B by C D equals B M by D M. Substitute values: h by 1.25 equals 6.6 by 2.5. Here is a smart shortcut: 1.25 divided by 2.5 is exact half, 0.5! So h equals 6.6 divided by 2, giving 3.3 metres. Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்களின் விகிதப்படி A B கீழ் C D சமம் B M கீழ் D M. மதிப்புகளைப் பிரதியிட h கீழ் 1.25 சமம் 6.6 கீழ் 2.5. ஒரு எளிய சுருக்கு வழி: 1.25-ஐ 2.5-ஆல் வகுத்தால் சரியாக அரை கிடைக்கும்! எனவே h சமம் 6.6 கீழ் 2 சமம் 3.3 மீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Let us find the height of the lamp post using the mirror reflection problem. A girl of height 1.25 m stands 2.5 m from a mirror, and the mirror is 6.6 m from the lamp post. Why do we use Similar Triangles by the A A criterion here? Because both the girl and the lamp post stand vertically at 90 degrees to the ground, and by the law of reflection of light, the angle of incidence equals the angle of reflection at the mirror! So triangle A B M is similar to triangle C D M. Comparing corresponding sides gives lamp post height A B by girl's height C D equals B M by D M. Substituting gives h by 1.25 equals 6.6 by 2.5. Notice 1.25 by 2.5 is exact half, 0.5, so h equals 6.6 divided by 2, which is 3.3 metres! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          videoUrl: "https://youtu.be/NdkofuwBhOI",
          type: "5m",
          mark: "5 Marks",
          examYear: "2024",
          examTag: "Practical Geometry 5M",
          isImportant: true,
          q: "A girl of height 1.25 m stands 2.5 m from a mirror on the ground. The mirror is 6.6 m from a lamp post. Find the height of the lamp post.",
          diagramImg: "math_ch4_5m_q10_lamp_post.jpg",
          diagramCaption: "Blackboard Solution: Similar Triangles - Mirror Reflection & Lamp Post Height (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <b>Problem Statement:</b><br>
            A girl of height 1.25 m stands 2.5 m away from a mirror placed horizontally on the ground. The mirror is 6.6 m away from the foot of a lamp post. If the girl can see the top of the lamp post reflected in the mirror, find the height of the lamp post.<br><br>

            <b>Given Data:</b><br>
            • Height of the girl (CD) = 1.25 m<br>
            • Distance from girl to the mirror (DM) = 2.5 m<br>
            • Distance from lamp post to the mirror (BM) = 6.6 m<br>
            • Let the height of the lamp post (AB) = <b>h metres</b><br><br>

            <b>Geometric Analysis using Similar Triangles:</b><br>
            1. The lamp post and the girl both stand vertically upright on the horizontal ground:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              ∠ABM = ∠CDM = 90°
            </div><br>
            2. By the physical <b>Law of Reflection of Light</b>, the angle of incidence equals the angle of reflection:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              ∠AMB = ∠CMD
            </div><br>
            3. Therefore, by <b>AA similarity criterion</b>:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700; color:#1d4ed8; font-size:15px;">
              ΔABM ~ ΔCDM
            </div><br>

            <b>Proportion of Corresponding Sides:</b><br>
            Since corresponding sides of similar triangles are proportional:<br>
            <div style="margin:6px 0 6px 18px; font-weight:700; font-size:16px;">
              AB / CD = BM / DM
            </div><br>
            Substitute the given numerical values:<br>
            h / 1.25 = 6.6 / 2.5<br><br>

            <b>Step-by-Step Calculation:</b><br>
            Cross-multiplying:<br>
            2.5 × h = 1.25 × 6.6<br><br>
            h = (1.25 × 6.6) / 2.5<br><br>
            Notice that 1.25 / 2.5 = 1 / 2 = 0.5:<br>
            h = 6.6 / 2<br>
            <b style="color:#15803d; font-size:16px;">h = 3.3 m</b><br><br>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:16px;">
              Answer: The height of the lamp post is 3.3 metres (or 330 cm).
            </div>
          </div>`,
          checkpoints: [
            {
              q: "1. Which geometric principle is used to find the lamp post's height?",
              options: ["A. Congruence of triangles", "B. Similarity of triangles (AA criterion)", "C. Coordinate distance formula", "D. Volume ratio"],
              ans: 1,
              explanation: "Both right triangles share identical angles due to vertical standing (90°) and reflection angles, making them similar by AA."
            },
            {
              q: "2. Why is ∠AMB equal to ∠CMD?",
              options: ["A. Vertically opposite angles", "B. Law of reflection: angle of incidence equals angle of reflection", "C. Alternate angles", "D. Right angles"],
              ans: 1,
              explanation: "The reflection of light in the plane mirror ensures that the angle of incidence equals the angle of reflection."
            },
            {
              q: "3. What is the ratio of heights (AB / CD) equal to?",
              options: ["A. BM / DM", "B. DM / BM", "C. AM / CM", "D. CD / AB"],
              ans: 0,
              explanation: "In similar triangles ΔABM ~ ΔCDM, the ratio of vertical heights AB/CD equals the ratio of ground distances BM/DM."
            },
            {
              q: "4. What is the value of 1.25 / 2.5?",
              options: ["A. 2", "B. 0.5 (or ½)", "C. 0.25", "D. 0.75"],
              ans: 1,
              explanation: "1.25 × 2 = 2.50, so 1.25 / 2.5 = 0.5 = 1/2."
            },
            {
              q: "5. What is the calculated height of the lamp post?",
              options: ["A. 4.2 m", "B. 3.3 m", "C. 2.8 m", "D. 3.6 m"],
              ans: 1,
              explanation: "h = (1.25 × 6.6) / 2.5 = 6.6 / 2 = 3.3 m."
            },
            {
              q: "6. If the mirror distance to the lamp post was doubled to 13.2 m while others remained constant, what would the height be?",
              options: ["A. 6.6 m", "B. 3.3 m", "C. 9.9 m", "D. 5.5 m"],
              ans: 0,
              explanation: "Height is directly proportional to distance: h = (1.25 × 13.2) / 2.5 = 13.2 / 2 = 6.6 m."
            },
            {
              q: "7. Which exercise in Tamil Nadu Class 10 Chapter 4 contains this real-world application problem?",
              options: ["A. Exercise 4.1", "B. Exercise 4.2", "C. Exercise 4.3", "D. Exercise 4.4"],
              ans: 0,
              explanation: "This classic problem is in Exercise 4.1 (Similar Triangles Applications)."
            },
            {
              q: "8. Both the girl and the lamp post form what angle with the horizontal ground?",
              options: ["A. 45°", "B. 60°", "C. 90° (perpendicular)", "D. 180°"],
              ans: 2,
              explanation: "Structures and people standing upright on flat ground make a 90° right angle."
            },
            {
              q: "9. Can similar triangles be used to measure celestial or unreachable heights?",
              options: ["A. Yes, Thales famously used shadow similarity to calculate the height of the Great Pyramids", "B. No, only right triangles under 10 m", "C. Only in outer space", "D. No"],
              ans: 0,
              explanation: "Historically, Greek mathematician Thales measured the height of Egyptian pyramids using similar triangles and shadows."
            },
            {
              q: "10. What is 3.3 metres expressed in centimetres?",
              options: ["A. 33 cm", "B. 330 cm", "C. 3300 cm", "D. 0.33 cm"],
              ans: 1,
              explanation: "1 metre = 100 cm, so 3.3 m = 3.3 × 100 = 330 cm."
            }
          ],
          explanation: "Similar triangle application problem: h / 1.25 = 6.6 / 2.5 gives lamp post height h = 3.3 m."
        },

        {
          id: "m_em_4_2_9",
          blackboard: {"title":"அலகு 4: வடிவியல் • 10 முக்கியத் தேற்றங்கள் தொகுப்பு","engTitle":"Unit 4 Geometry • Top 10 Theorems Master Guide","steps":[{"stepNum":1,"badge":"📌 தொகுப்பு 1: முக்கோணத் தேற்றங்கள் (Q1–Q4, Q10)","badgeEn":"📌 Group 1: Triangle Theorems & When to Use Them","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>DE ∥ BC வந்தால் ➔ தேல்ஸ் தேற்றம்:</b> AD/DB = AE/EC</div><div class=\"bb-line\">• <b>கோண இருசமவெட்டி AD ➔ ABT:</b> BD/DC = AB/AC</div><div class=\"bb-line\">• <b>செங்கோண முக்கோணம் ➔ பிதாகரஸ்:</b> AC² = AB² + BC²</div><div class=\"bb-line\">• <b>நடுக்கோடுகள் சந்திப்பு ➔ சீவாஸின் தேற்றம்:</b> விகிதப் பெருக்கல் = 1</div><div class=\"bb-line\">• <b>நிழல் / கண்ணாடி உயரம் ➔ AA வடிவொத்த விதி</b></div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• <b>Parallel line DE ∥ BC ➔ Thales (BPT):</b> AD/DB = AE/EC</div><div class=\"bb-line\">• <b>Angle Bisector AD ➔ ABT:</b> BD/DC = AB/AC</div><div class=\"bb-line\">• <b>Right Triangle (90°) ➔ Pythagoras:</b> AC² = AB² + BC²</div><div class=\"bb-line\">• <b>Medians Concurrency ➔ Ceva's Theorem:</b> Ratio product = 1</div><div class=\"bb-line\">• <b>Shadow / Mirror Heights ➔ AA Similarity</b></div></div>","audioScriptEn":"Step 1. Look at how to choose the right triangle theorem in the exam: if a line is parallel to a side, use Thales Theorem; if an angle bisector is given, use Angle Bisector Theorem; if a 90 degree angle appears, use Pythagoras Theorem; and for heights with shadows or mirrors, use A A similarity.","audioScriptTa":"படி 1. தேர்வில் முக்கோணத் தேற்றத்தைத் தேர்ந்தெடுக்கும் எளிய வழிகள்: இணைக்கோடு கொடுத்தால் தேல்ஸ் தேற்றம், கோண இருசமவெட்டி கொடுத்தால் A B T, 90 டிகிரி செங்கோணம் வந்தால் பிதாகரஸ் தேற்றம், நிழல் அல்லது கண்ணாடி உயரம் கேட்டால் A A வடிவொத்த விதியைப் பயன்படுத்துங்கள்."},{"stepNum":2,"badge":"⭐ தொகுப்பு 2: வட்டம் & தொடுகோடுகள் (Q5–Q9) + வரைபடம்","badgeEn":"⭐ Group 2: Circles, Tangents & Master Chart","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">• <b>தொடுபுள்ளி ஆரம் ➔ OA ⊥ PQ</b> (∠OAP = 90°)</div><div class=\"bb-line\">• <b>வெளிப்புள்ளி P-லிருந்து 2 தொடுகோடுகள் ➔ PA = PB</b></div><div class=\"bb-line\">• <b>தொடுகோடு & நாண் கோணம் ➔ மாற்று வட்டத்துண்டுத் தேற்றம்:</b> ∠PAB = ∠ACB</div><div class=\"bb-line\" style=\"color:#fde047; margin-top:6px;\">💡 கீழே உள்ள பெருங்கரும்பலகைப் படத்தைத் தொட்டுப் பெரிதாக்கி 10 வினாக்களையும் காண்க!</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">• <b>Radius at contact point ➔ OA ⊥ PQ</b> (90° right angle)</div><div class=\"bb-line\">• <b>Two tangents from external point P ➔ PA = PB</b></div><div class=\"bb-line\">• <b>Tangent & Chord angle ➔ Alternate Segment Theorem:</b> ∠PAB = ∠ACB</div><div class=\"bb-line\" style=\"color:#fde047; margin-top:6px;\">💡 Tap the Master Chalkboard below to zoom and revise all 10 problems visually!</div></div>","audioScriptEn":"Step 2. For circle problems: always remember radius is perpendicular to tangent at 90 degrees, tangents from an external point have equal length P A equals P B, and the angle between a tangent and chord equals the alternate segment angle. Tap the master board image to zoom and study all 10 diagrams! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. வட்டக் கணக்குகளில்: தொடுபுள்ளியில் ஆரம் தொடுகோட்டிற்கு 90 டிகிரி செங்குத்து, வெளிப்புள்ளியிலிருந்து வரையப்படும் இரு தொடுகோடுகள் P A சமம் P B, மற்றும் தொடுகோடு-நாண் கோணம் மாற்று வட்டத்துண்டுக் கோணத்திற்குச் சமம். மேலுள்ள பெருங்கரும்பலகைப் படத்தைப் பெரிதாக்கி 10 வினாக்களையும் படியுங்கள்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Welcome to the Chapter 4 Geometry Master Revision Board! Let us quickly review which theorem to pick for each exam question. Whenever you see a line parallel to a triangle side, pick Thales Theorem: A D by D B equals A E by E C. When an internal angle bisector appears, pick Angle Bisector Theorem: B D by D C equals A B by A C. For any right-angled triangle, use Pythagoras Theorem: A C squared equals A B squared plus B C squared. For concurrency of medians, use Ceva's Theorem. For tangent and chord angles, use Alternate Segment Theorem: angle P A B equals angle A C B. And always remember: radius is perpendicular to tangent at the point of contact! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "5m",
          mark: "5 Marks",
          examYear: "Master Chart",
          examTag: "Master Blackboard",
          isImportant: true,
          q: "10th Std Mathematics - Chapter 4: Geometry - Top 10 Important 5 Marks Questions Master Board",
          diagramImg: "math_bb_ch4_all10.jpg",
          diagramCaption: "10th Std Mathematics Chapter 4: Geometry - Top 10 Important 5 Marks Questions (with Solutions) Master Chalkboard (Tap to Zoom)",
          ans: `<div style="line-height:1.8;">
            <div style="padding:10px 14px; background:#eff6ff; border-left:4px solid #2563eb; border-radius:6px; margin-bottom:12px;">
              <b>Comprehensive Master Overview: Chapter 4 Geometry (Top 10 Important 5-Marks Questions)</b><br>
              <i>All 10 high-yield board exam questions with complete theorem proofs, constructions, and step-by-step solutions compiled in one visual master board!</i>
            </div>

            <b>Summary of the 10 Questions Covered:</b><br>
            <ol style="margin:8px 0 12px 20px; line-height:2.0;">
              <li><b>Q1: Basic Proportionality Theorem (Thales Theorem):</b> Proves AD/DB = AE/EC in ΔABC with DE || BC.</li>
              <li><b>Q2: Pythagoras Theorem:</b> Proves AC² = AB² + BC² in right-angled ΔABC (∠B = 90°).</li>
              <li><b>Q3: Angle Bisector Theorem (ABT):</b> Proves BD/DC = AB/AC for internal bisector AD of ∠A.</li>
              <li><b>Q4: Concurrency of Medians:</b> Proves medians AD, BE, CF meet at centroid G using Ceva's Theorem & coordinates.</li>
              <li><b>Q5: Right-Angled Triangle Word Problem:</b> Solves for sides 10 m, 24 m, 26 m from hypotenuse 2x+6 and sides x, 2x+4.</li>
              <li><b>Q6: Circle and Tangents:</b> Calculates tangent length PA = 3.75 cm for chord AB = 6 cm and radius r = 5 cm.</li>
              <li><b>Q7: Midpoint Theorem Application:</b> Proves 4(AQ² + BP²) = 5AB² for midpoints P and Q of legs in right ΔABC.</li>
              <li><b>Q8: Alternate Segment Theorem:</b> Proves angle between tangent and chord equals alternate segment angle (∠PAB = ∠ACB).</li>
              <li><b>Q9: Radius Perpendicular to Tangent:</b> Proves OA ⊥ PQ at point of contact A using shortest distance principle.</li>
              <li><b>Q10: Similar Triangles - Height of Lamp Post:</b> Calculates lamp post height h = 3.3 m using mirror reflection similarity.</li>
            </ol>

            <div style="margin-top:12px; padding:10px 14px; background:#f0fdf4; border:1.5px solid #22c55e; border-radius:8px; font-weight:700; text-align:center; color:#166534; font-size:15px;">
              💡 Tip: Tap the blackboard illustration above to zoom in and study all 10 diagrams and solutions in high resolution!
            </div>
          </div>`,
          explanation: "Master overview of all 10 crucial 5-mark geometry questions for 10th standard board examinations."
        }
      ]
    },
    {
      id: "sec_m_em_4_2",
      title: "Section 2: 1-Mark & 2-Mark Practice Questions (Exercises 4.1 to 4.4)",
      author: "Chapter 4: Geometry - 1M & 2M Key Concepts",
      questions: [
        {
          id: "m_em_4_1_1",
          blackboard: {"title":"தேல்ஸ் தேற்றக் கணக்கு • EC = 7.5 செ.மீ","engTitle":"Thales Theorem (1M) • EC = 7.5 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: கொடுக்கப்பட்டது & ஏன் தேல்ஸ் தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Thales Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ΔABC-ல் <b>DE ∥ BC</b> | AD = 4 செ.மீ, DB = 6 செ.மீ, AE = 5 செ.மீ</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் தேல்ஸ் தேற்றம்?</b> DE ∥ BC என இணைக்கோடு கொடுக்கப்பட்டிருப்பதால், பக்கத் துண்டுகளை இணைக்கும் தேல்ஸ் தேற்றம் (AD / DB = AE / EC) பொருந்தும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• In ΔABC, <b>DE ∥ BC</b> | AD = 4 cm, DB = 6 cm, AE = 5 cm</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Thales Theorem (BPT)?</b> Because DE ∥ BC is given, BPT directly relates the divided segments: AD / DB = AE / EC!</div></div>","audioScriptEn":"Step 1. Look at the clue in the question: D E is parallel to B C. That tells us immediately to use Thales Theorem, A D by D B equals A E by E C, because a line parallel to one side divides the other two sides in the same ratio.","audioScriptTa":"படி 1. வினாவிலுள்ள முக்கிய குறிப்பு: D E இணை B C. முக்கோணத்தின் ஒரு பக்கத்திற்கு இணைக்கோடு கொடுக்கப்பட்டிருப்பதால், பக்கப் பிரிவுகளை இணைக்கும் தேல்ஸ் தேற்றம் A D கீழ் D B சமம் A E கீழ் E C-ஐத் தேர்ந்தெடுக்கிறோம்."},{"stepNum":2,"badge":"⭐ படி 2: பிரதியிடல் & விடை (b) 7.5 செ.மீ","badgeEn":"⭐ Step 2: Solve for EC = 7.5 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / 6 = 5 / EC &nbsp;⇒&nbsp; 4 × EC = 5 × 6 = 30</div><div class=\"bb-line\">EC = 30 / 4 = <b>7.5 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">சரியான விடை: ஆ) 7.5 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / 6 = 5 / EC &nbsp;⇒&nbsp; 4 × EC = 5 × 6 = 30</div><div class=\"bb-line\">EC = 30 / 4 = <b>7.5 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Correct Answer: b) 7.5 cm</div></div>","audioScriptEn":"Step 2. Substitute A D equals 4, D B equals 6, and A E equals 5: 4 by 6 equals 5 by E C. Cross multiplying gives 4 E C equals 30, so E C equals 30 divided by 4, which is 7.5 cm. Option b is correct! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. மதிப்புகளைப் பிரதியிட 4 கீழ் 6 சமம் 5 கீழ் E C. குறுக்குப் பெருக்கல் செய்தால் 4 E C சமம் 30, ஆகவே E C சமம் 30 கீழ் 4 சமம் 7.5 சென்டிமீட்டர். சரியான விடை ஆ) 7.5 சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "In triangle A B C, D E is parallel to B C. Given A D equals 4 cm, D B equals 6 cm, and A E equals 5 cm. We need to find E C. Which theorem should we use and why? Since D E is parallel to B C, we use Thales Theorem, also called Basic Proportionality Theorem, which states A D by D B equals A E by E C. Substituting gives 4 by 6 equals 5 by E C. Cross multiplying gives 4 into E C equals 30, so E C equals 30 by 4, which is 7.5 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "1m",
          mark: "1 Mark",
          examTag: "Board Model",
          q: "In ΔABC, DE || BC. If AD = 4 cm, DB = 6 cm, and AE = 5 cm, calculate the length of EC.",
          options: ["a) 6.5 cm", "b) 7.5 cm", "c) 8 cm", "d) 9 cm"],
          ans: "Answer: <b>b) 7.5 cm</b><br>Explanation: By Thales Theorem (BPT), AD / DB = AE / EC ⇒ 4 / 6 = 5 / EC ⇒ EC = (5 × 6) / 4 = 30 / 4 = <b>7.5 cm</b>.",
          explanation: "Applying BPT: AD/DB = AE/EC yields EC = 7.5 cm."
        },

        {
          id: "m_em_4_1_2",
          blackboard: {"title":"கோண இருசமவெட்டிக் கணக்கு • DC = 3 செ.மீ","engTitle":"Angle Bisector Sum • DC = 3 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் ABT தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Angle Bisector Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• AB = 8 செ.மீ, AC = 6 செ.மீ, BD = 4 செ.மீ, DC = ?</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் கோண இருசமவெட்டித் தேற்றம் (ABT)?</b> AD என்பது ∠A-ன் உட்புற இருசமவெட்டி என்பதால் அது எதிர்பக்கம் BC-ஐ AB/AC விகிதத்தில் பிரிக்கும்: <b>BD / DC = AB / AC</b>!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• AB = 8 cm, AC = 6 cm, BD = 4 cm, DC = ?</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Angle Bisector Theorem (ABT)?</b> Because AD bisects ∠A internally, dividing opposite side BC in the ratio of sides AB and AC: <b>BD / DC = AB / AC</b>!</div></div>","audioScriptEn":"Step 1. We are given A B equals 8 cm, A C equals 6 cm, and B D equals 4 cm. Why do we choose the Angle Bisector Theorem? Because A D is given as the internal bisector of angle A, which always divides opposite side B C in the ratio B D by D C equals A B by A C!","audioScriptTa":"படி 1. A B சமம் 8, A C சமம் 6, B D சமம் 4 சென்டிமீட்டர் எனக் கொடுக்கப்பட்டுள்ளது. இங்கே ஏன் கோண இருசமவெட்டித் தேற்றத்தைத் தேர்ந்தெடுக்கிறோம்? ஏனெனில் A D என்பது கோணம் A-வின் உட்புற இருசமவெட்டி எனக் கொடுத்துள்ளதால், அது எதிர்பக்கம் B C-ஐ A B கீழ் A C என்ற விகிதத்தில் பிரிக்கும்!"},{"stepNum":2,"badge":"⭐ படி 2: பிரதியிடல் & விடை DC = 3 செ.மீ","badgeEn":"⭐ Step 2: Solve for DC = 3 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / DC = 8 / 6 &nbsp;⇒&nbsp; 4 / DC = 4 / 3</div><div class=\"bb-line\">குறுக்குப் பெருக்கல்: 4 × DC = 4 × 3</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: DC = 3 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / DC = 8 / 6 &nbsp;⇒&nbsp; 4 / DC = 4 / 3</div><div class=\"bb-line\">Cross multiply: 4 × DC = 4 × 3</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: DC = 3 cm</div></div>","audioScriptEn":"Step 2. Substitute the values: 4 by D C equals 8 by 6. Simplify 8 by 6 by dividing top and bottom by 2 to get 4 by 3. Since 4 by D C equals 4 by 3, D C equals 3 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. மதிப்புகளைப் பிரதியிட 4 கீழ் D C சமம் 8 கீழ் 6. 8 கீழ் 6-ஐ 2-ஆல் சுருக்கினால் 4 கீழ் 3 கிடைக்கும். எனவே D C சமம் 3 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "In triangle A B C, A D is the internal bisector of angle A meeting B C at D. Given A B equals 8 cm, A C equals 6 cm, and B D equals 4 cm, find D C. Why do we use the Angle Bisector Theorem here? Because the problem explicitly says A D is the internal bisector of angle A, and asks for a segment of the opposite side! The Angle Bisector Theorem states B D by D C equals A B by A C. Substituting gives 4 by D C equals 8 by 6, which simplifies to 4 by 3. Cross multiplying gives D C equals 3 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "2m",
          mark: "2 Marks",
          examYear: "2023",
          examTag: "2023*",
          q: "In ΔABC, AD is the internal bisector of ∠A meeting BC at D. If AB = 8 cm, AC = 6 cm, and BD = 4 cm, find DC.",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            By Angle Bisector Theorem (ABT):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">BD / DC = AB / AC</div><br>
            Substituting the given values:<br>
            4 / DC = 8 / 6<br>
            4 / DC = 4 / 3<br>
            Cross multiplying:<br>
            4 × DC = 4 × 3<br>
            <b>DC = 3 cm</b>
          </div>`,
          explanation: "Angle Bisector Theorem ratio BD/DC = AB/AC gives DC = 3 cm."
        },

        {
          id: "m_em_4_2_1",
          blackboard: {"title":"வட்ட ஆரம் காணுதல் • r = 6 செ.மீ","engTitle":"Find Circle Radius (1M) • r = 6 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் பிதாகரஸ் தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Pythagoras Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• மையத்திலிருந்து தூரம் OP = <b>10 செ.மீ</b> | தொடுகோடு PT = <b>8 செ.மீ</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் பிதாகரஸ் தேற்றம்?</b> தொடுபுள்ளி ஆரம் தொடுகோட்டிற்கு 90° செங்குத்து என்பதால் ΔOPT ஒரு செங்கோண முக்கோணம் (கர்ணம் OP = 10)!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Distance from centre OP = <b>10 cm</b> | Tangent PT = <b>8 cm</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras Theorem?</b> Because radius OT ⊥ tangent PT (90°), ΔOPT is a right triangle with hypotenuse OP = 10 cm!</div></div>","audioScriptEn":"Step 1. Distance from centre O P is 10 cm and tangent P T is 8 cm. Why do we use Pythagoras Theorem? Because the radius is always perpendicular to the tangent at 90 degrees, making triangle O P T a right-angled triangle with hypotenuse O P!","audioScriptTa":"படி 1. மையத்திலிருந்து தூரம் O P சமம் 10 சென்டிமீட்டர், தொடுகோடு P T சமம் 8 சென்டிமீட்டர். தொடுபுள்ளியில் ஆரம் தொடுகோட்டிற்கு 90 டிகிரி செங்குத்து என்பதால் O P-ஐக் கர்ணமாகக் கொண்ட செங்கோண முக்கோணம் உருவாகிறது, எனவே பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 6 செ.மீ","badgeEn":"⭐ Step 2: Calculate Radius r = 6 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">r = √(OP² − PT²) = √(10² − 8²) = √(100 − 64) = √36 = <b>6 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">சரியான விடை: இ) 6 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">r = √(OP² − PT²) = √(10² − 8²) = √(100 − 64) = √36 = <b>6 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">Correct Answer: c) 6 cm</div></div>","audioScriptEn":"Step 2. Radius r equals square root of 10 squared minus 8 squared, which is square root of 100 minus 64 equals square root of 36 equals 6 cm. Option c is correct! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. ஆரம் r சமம் ரூட் 10 ஸ்கொயர் கழித்தல் 8 ஸ்கொயர் சமம் ரூட் 100 கழித்தல் 64 சமம் ரூட் 36 சமம் 6 சென்டிமீட்டர். சரியான விடை இ) 6 சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "A tangent from a point 10 cm away from the centre has length 8 cm. Find the radius. Which theorem should we use and why? First, the radius is perpendicular to the tangent at the point of contact, forming a 90 degree right-angled triangle O P T with hypotenuse O P equals 10 cm. So we use Pythagoras Theorem: radius squared equals O P squared minus P T squared, which is 10 squared minus 8 squared equals 100 minus 64 equals 36. Thus radius r equals square root of 36, which is 6 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "1m",
          mark: "1 Mark",
          q: "The length of the tangent to a circle from a point 10 cm away from the centre is 8 cm. Find the radius of the circle.",
          options: ["a) 4 cm", "b) 5 cm", "c) 6 cm", "d) 7 cm"],
          ans: "Answer: <b>c) 6 cm</b><br>Explanation: The radius is perpendicular to the tangent at the point of contact. By Pythagoras Theorem: Radius r = √(OP² - PT²) = √(10² - 8²) = √(100 - 64) = √36 = <b>6 cm</b>.",
          explanation: "In right triangle OPT, r = √(10² - 8²) = 6 cm."
        },

        {
          id: "m_em_4_2_2",
          blackboard: {"title":"திசை தூரம் • d = 30 மீ","engTitle":"Direction Distance • d = 30 m","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் பிதாகரஸ் தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Pythagoras Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• கிழக்கு தூரம் = <b>18 மீ</b> | வடக்கு தூரம் = <b>24 மீ</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் பிதாகரஸ் தேற்றம்?</b> கிழக்கும் வடக்கும் 90° செங்குத்து திசைகள்! எனவே தேவையான நேர்க்கோட்டுத் தூரம் செங்கோண முக்கோணத்தின் கர்ணம் ஆகும்.</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Distance East = <b>18 m</b> | Distance North = <b>24 m</b></div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras Theorem?</b> East and North meet at 90°, forming a right-angled triangle where the straight-line distance is the hypotenuse!</div></div>","audioScriptEn":"Step 1. The man moves 18 metres East and 24 metres North. Why do we pick Pythagoras Theorem? Because East and North directions are at 90 degrees to each other, forming a right triangle whose hypotenuse is the required distance from the start!","audioScriptTa":"படி 1. அவர் 18 மீட்டர் கிழக்கிலும் 24 மீட்டர் வடக்கிலும் செல்கிறார். இங்கே ஏன் பிதாகரஸ் தேற்றத்தைத் தேர்ந்தெடுக்கிறோம்? ஏனெனில் கிழக்கும் வடக்கும் 90 டிகிரி செங்குத்தாக உள்ளதால் அவை ஒரு செங்கோண முக்கோணத்தை உருவாக்குகின்றன, அதன் கர்ணமே நாம் காண வேண்டிய தூரம்!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 30 மீ","badgeEn":"⭐ Step 2: Calculate Distance d = 30 m","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">d = √(18² + 24²) = √(324 + 576) = √900 = <b>30 மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: 30 மீட்டர்</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">d = √(18² + 24²) = √(324 + 576) = √900 = <b>30 m</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: 30 metres</div></div>","audioScriptEn":"Step 2. Compute d equals square root of 18 squared plus 24 squared, which is square root of 324 plus 576 equals square root of 900 equals 30 metres. Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. தூரம் d சமம் ரூட் 18 ஸ்கொயர் கூட்டல் 24 ஸ்கொயர், அதாவது ரூட் 324 கூட்டல் 576 சமம் ரூட் 900 சமம் 30 மீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "A man walks 18 m due east and then 24 m due north. Find his distance from the starting point. Which theorem should we use and why? Notice East and North are perpendicular directions at 90 degrees! So his path forms a right-angled triangle where the straight-line distance from start to finish is the hypotenuse. Therefore we use Pythagoras Theorem: distance d equals square root of 18 squared plus 24 squared, which is square root of 324 plus 576 equals square root of 900 equals 30 metres! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "2m",
          mark: "2 Marks",
          q: "A man goes 18 m due east and then 24 m due north. Find his distance from the starting point.",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            East and North directions are perpendicular (angle = 90°).<br>
            The path forms a right-angled triangle where the required distance is the hypotenuse.<br><br>
            By Pythagoras Theorem:<br>
            Distance d = √(18² + 24²)<br>
            d = √(324 + 576)<br>
            d = √900<br>
            <b>d = 30 m</b><br><br>
            Hence, he is 30 metres away from the starting point.
          </div>`,
          explanation: "Hypotenuse = √(18² + 24²) = √900 = 30 m."
        }
      ]
    }
    ,
    // -------------------------------------------------------------
    // Section 2: Practical Geometry - Public Exam 8-Mark Special Questions (Exercise 4.1 - 4.4)
    // -------------------------------------------------------------
    {
      id: "sec_math_em_4_2",
      title: "Section 2: Practical Geometry - Public Exam 8-Mark Special Questions (Exercise 4.1 - 4.4)",
      author: "Chapter 4: Geometry - Practical Geometry (Q.43)",
      questions: [
        {
          id: "m_em_4_2_10",
          videoUrl: "https://youtu.be/WSy115W3RcU?si=IQ3NdUDoaX7QNsAc",
          diagramSvg: true,
          diagram: true,
          blackboard: {"title":"வடிவொத்த முக்கோணம் வரைதல் • அளவு காரணி 3/5 \u003c 1 (ΔPQR)","engTitle":"Construct Similar Triangle • Scale Factor 3/5 \u003c 1 (ΔPQR)","steps":[{"audioScriptTa":"படி 1. அளவு காரணி 3 கீழ் 5 என்பது 1-ஐ விடக் குறைவு. வீடியோவில் சொல்லிய எளிய விதியை நினைவில் கொள்ளுங்கள்: 1-ஐ விடக் குறைவு என்றால் முதலில் பெரிய முக்கோணம் P Q R வரைய வேண்டும்; அதற்கு உள்ளேதான் சிறிய முக்கோணம் P டேஷ் Q R டேஷ் அமையும் என உதவிப் படம் வரைக!","stepNum":1,"badge":"📌 படி 1: உதவிப் படம் \u0026 \u0027\u003c 1\u0027 எதிர் விதி (பெரிய ΔPQR முதலில்!)","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"190\" viewBox=\"0 -14 320 199\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\"\u003eஉதவிப் படம் (Rough Diagram) • 3/5 \u0026lt; 1\u003c/text\u003e\u003cpolygon points=\"145,30 55,150 265,150\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cpolygon points=\"109,78 55,150 181,150\" fill=\"rgba(22,163,74,0.18)\" stroke=\"#16a34a\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\"/\u003e\u003ccircle cx=\"145\" cy=\"30\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"142\" y=\"24\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"150\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"40\" y=\"164\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ccircle cx=\"265\" cy=\"150\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"270\" y=\"164\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ccircle cx=\"109\" cy=\"78\" r=\"3.5\" fill=\"#16a34a\"/\u003e\u003ctext x=\"88\" y=\"78\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eP\u0027\u003c/text\u003e\u003ccircle cx=\"181\" cy=\"150\" r=\"3.5\" fill=\"#16a34a\"/\u003e\u003ctext x=\"176\" y=\"166\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eR\u0027\u003c/text\u003e\u003crect x=\"102\" y=\"118\" width=\"126\" height=\"20\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#16a34a\"/\u003e\u003ctext x=\"165\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#166534\"\u003e3/5 \u0026lt; 1 ⇒ ΔP\u0027QR\u0027 உள்ளே!\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eவீடியோ முக்கிய குறிப்பு (\u0027\u0026lt; 1\u0027 எதிர் விதி):\u003c/b\u003e அளவு காரணி \u003cb\u003e3/5 \u0026lt; 1\u003c/b\u003e என்றால் முதலில் \u003cb\u003eபெரிய முக்கோணம் ΔPQR\u003c/b\u003e வரைய வேண்டும்; புதிய சிறிய முக்கோணம் \u003cb\u003eΔP\u0027QR\u0027 உள்ளே\u003c/b\u003e அமையும்!\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:4px;\"\u003e• முதலில் பெரிய ΔPQR மற்றும் அதன் உள்ளே சிறிய ΔP\u0027QR\u0027 கொண்டு \u003cb\u003eஉதவிப் படம்\u003c/b\u003e வரைக.\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 1. Look at the scale factor 3 by 5, which is less than 1. Remember the video\u0027s easy trick: when it is less than 1, first draw a rough diagram with the BIG triangle P Q R outside and the smaller similar triangle P dash Q R dash inside it!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"190\" viewBox=\"0 -14 320 199\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\"\u003eRough Diagram • Scale Factor 3/5 \u0026lt; 1\u003c/text\u003e\u003cpolygon points=\"145,30 55,150 265,150\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cpolygon points=\"109,78 55,150 181,150\" fill=\"rgba(22,163,74,0.18)\" stroke=\"#16a34a\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\"/\u003e\u003ccircle cx=\"145\" cy=\"30\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"142\" y=\"24\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"150\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"40\" y=\"164\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ccircle cx=\"265\" cy=\"150\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"270\" y=\"164\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ccircle cx=\"109\" cy=\"78\" r=\"3.5\" fill=\"#16a34a\"/\u003e\u003ctext x=\"88\" y=\"78\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eP\u0027\u003c/text\u003e\u003ccircle cx=\"181\" cy=\"150\" r=\"3.5\" fill=\"#16a34a\"/\u003e\u003ctext x=\"176\" y=\"166\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eR\u0027\u003c/text\u003e\u003crect x=\"98\" y=\"118\" width=\"134\" height=\"20\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#16a34a\"/\u003e\u003ctext x=\"165\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#166534\"\u003e3/5 \u0026lt; 1 ⇒ ΔP\u0027QR\u0027 Inside\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eVideo Golden Tip (\u0027\u0026lt; 1\u0027 Opposite Rule):\u003c/b\u003e Whenever scale factor is \u003cb\u003e3/5 \u0026lt; 1\u003c/b\u003e, draw the \u003cb\u003eBIG triangle ΔPQR first\u003c/b\u003e! The new smaller similar triangle \u003cb\u003eΔP\u0027QR\u0027\u003c/b\u003e lies \u003cb\u003einside\u003c/b\u003e it.\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:4px;\"\u003e• First sketch the \u003cb\u003eRough Diagram\u003c/b\u003e showing ΔPQR with smaller ΔP\u0027QR\u0027 inside.\u003c/div\u003e\u003c/div\u003e","badgeEn":"📌 Step 1: Rough Diagram \u0026 \u0027\u003c 1\u0027 Rule (Draw BIG ΔPQR First!)"},{"audioScriptTa":"படி 2. இப்போது உண்மைப் படம் வரைவோம்! கீழே விற்கள் வெட்டத் தாராளமாக இடம் விட்டு ஏதேனும் ஓர் அளவில் பெரிய முக்கோணம் P Q R வரைக. பிறகு Q R-க்குக் கீழே விரிகோணமாக இல்லாமல் ஒரு குறுங்கோணக் கதிர் Q X வரைக.","stepNum":2,"badge":"📐 படி 2: பெரிய ΔPQR \u0026 குறுங்கோணக் கதிர் QX வரைதல்","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 -16 360 271\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"2\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eஉண்மைப் படம் — படி 2: பெரிய ΔPQR \u0026amp; கதிர் QX\u003c/text\u003e\u003cpolygon points=\"155,24 55,140 285,140\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"55\" y1=\"140\" x2=\"230\" y2=\"250\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"230,250 220,249 225,241\" fill=\"#0284c7\"/\u003e\u003cpath d=\"M 88,140 A 33,33 0 0,1 83,158\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/\u003e\u003ctext x=\"92\" y=\"154\" font-size=\"10\" font-weight=\"800\" fill=\"#b45309\"\u003eகுறுங்கோணம்\u003c/text\u003e\u003ccircle cx=\"155\" cy=\"24\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"152\" y=\"18\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"140\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"38\" y=\"144\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ccircle cx=\"285\" cy=\"140\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"292\" y=\"144\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ctext x=\"236\" y=\"252\" font-size=\"13\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e1. தாளில் விற்களுக்குத் தாராளமாக இடம் விட்டு, ஏதேனும் ஓர் அளவில் பெரிய \u003cb\u003eΔPQR\u003c/b\u003e வரைக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e2. QR-க்குக் கீழே \u003cb\u003eகுறுங்கோணத்தை\u003c/b\u003e (விரிகோணம் அல்ல!) ஏற்படுத்துமாறு \u003cb\u003eQX\u003c/b\u003e என்ற கதிர் வரைக.\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 2. Now start the fair diagram! Draw a big triangle P Q R with any convenient measurement, leaving enough space at the bottom for arcs. Below Q R, draw a ray Q X at an acute angle—make sure it is not too wide!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 -16 360 271\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"2\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eFair Diagram — Step 2: Big ΔPQR \u0026amp; Acute Ray QX\u003c/text\u003e\u003cpolygon points=\"155,24 55,140 285,140\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"55\" y1=\"140\" x2=\"230\" y2=\"250\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"230,250 220,249 225,241\" fill=\"#0284c7\"/\u003e\u003cpath d=\"M 88,140 A 33,33 0 0,1 83,158\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/\u003e\u003ctext x=\"92\" y=\"154\" font-size=\"10\" font-weight=\"800\" fill=\"#b45309\"\u003eAcute ∠\u003c/text\u003e\u003ccircle cx=\"155\" cy=\"24\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"152\" y=\"18\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"140\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"38\" y=\"144\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ccircle cx=\"285\" cy=\"140\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"292\" y=\"144\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ctext x=\"236\" y=\"252\" font-size=\"13\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e1. Leave plenty of space below for arcs, and draw a big \u003cb\u003eΔPQR\u003c/b\u003e with any convenient measurements.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e2. Draw a ray \u003cb\u003eQX\u003c/b\u003e making an \u003cb\u003eacute angle\u003c/b\u003e (not wide/obtuse) below QR.\u003c/div\u003e\u003c/div\u003e","badgeEn":"📐 Step 2: Fair Diagram — Draw ΔPQR \u0026 Acute Ray QX"},{"audioScriptTa":"படி 3. வீடியோ விதிப்படி பெரிய எண் 5 என்பதால் காம்பஸில் சற்றுப் பெரிய அளவு எடுத்து Q X-ன் மீது Q 1 முதல் Q 5 வரை 5 சமவிற்கள் வெட்டுங்கள். முதல் இணைப்பு எப்போதும் பகுதியோடுதான் என்பதால் Q 5-ஐ R-உடன் இணைக்கவும்!","stepNum":3,"badge":"📏 படி 3: 5 சமவிற்கள் (Q₁–Q₅) \u0026 முதல் இணைப்பு பகுதி Q₅R","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"240\" viewBox=\"0 -16 360 276\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"2\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eபடி 3: 5 சமவிற்கள் \u0026amp; பகுதி Q₅-ஐ R உடன் இணைத்தல்\u003c/text\u003e\u003cpolygon points=\"155,24 55,140 285,140\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"55\" y1=\"140\" x2=\"231\" y2=\"254\" stroke=\"#0284c7\" stroke-width=\"2\"/\u003e\u003cpolygon points=\"231,254 221,253 226,245\" fill=\"#0284c7\"/\u003e\u003cline x1=\"206\" y1=\"238\" x2=\"285\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"2.4\"/\u003e\u003cpath d=\"M 80,165 Q 86,160 88,153\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 110,185 Q 116,180 118,173\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 140,204 Q 146,199 148,192\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 170,224 Q 176,219 178,212\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 200,243 Q 206,238 208,231\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003ccircle cx=\"85\" cy=\"160\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"72\" y=\"174\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₁\u003c/text\u003e\u003ccircle cx=\"115\" cy=\"179\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"102\" y=\"193\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₂\u003c/text\u003e\u003ccircle cx=\"146\" cy=\"199\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"132\" y=\"213\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₃\u003c/text\u003e\u003ccircle cx=\"176\" cy=\"218\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"162\" y=\"232\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₄\u003c/text\u003e\u003ccircle cx=\"206\" cy=\"238\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"193\" y=\"252\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\"\u003eQ₅\u003c/text\u003e\u003ccircle cx=\"155\" cy=\"24\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"152\" y=\"18\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"140\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"38\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ccircle cx=\"285\" cy=\"140\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"292\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ctext x=\"236\" y=\"255\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003ctext x=\"252\" y=\"196\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eமுதல் இணைப்பு Q₅R\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e3. \u003cb\u003eபெரிய எண் = விற்கள்:\u003c/b\u003e 3/5-ல் பெரிய எண் 5 என்பதால் காம்பஸில் சற்றுப் பெரிய சம அளவை எடுத்து QX-ல் \u003cb\u003eQ₁, Q₂, Q₃, Q₄, Q₅\u003c/b\u003e என 5 சமவிற்கள் வெட்டுக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e4. \u003cb\u003eமுதல் இணைப்பு எப்போதும் பகுதியோடு:\u003c/b\u003e பகுதி எண் 5 என்பதால் \u003cb\u003eQ₅R\u003c/b\u003e-ஐ இணைக்க!\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 3. Remember the video rule: greater number decides the arcs, and first join is always with the denominator! Take a fairly big compass measurement so arcs do not crowd, and mark 5 equal arcs Q 1 to Q 5 on ray Q X. Since 5 is the denominator, join Q 5 to R first!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"240\" viewBox=\"0 -16 360 276\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"2\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eStep 3: 5 Equal Arcs \u0026amp; First Join Q₅R (Denominator)\u003c/text\u003e\u003cpolygon points=\"155,24 55,140 285,140\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"55\" y1=\"140\" x2=\"231\" y2=\"254\" stroke=\"#0284c7\" stroke-width=\"2\"/\u003e\u003cpolygon points=\"231,254 221,253 226,245\" fill=\"#0284c7\"/\u003e\u003cline x1=\"206\" y1=\"238\" x2=\"285\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"2.4\"/\u003e\u003cpath d=\"M 80,165 Q 86,160 88,153\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 110,185 Q 116,180 118,173\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 140,204 Q 146,199 148,192\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 170,224 Q 176,219 178,212\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 200,243 Q 206,238 208,231\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2\"/\u003e\u003ccircle cx=\"85\" cy=\"160\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"72\" y=\"174\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₁\u003c/text\u003e\u003ccircle cx=\"115\" cy=\"179\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"102\" y=\"193\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₂\u003c/text\u003e\u003ccircle cx=\"146\" cy=\"199\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"132\" y=\"213\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₃\u003c/text\u003e\u003ccircle cx=\"176\" cy=\"218\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"162\" y=\"232\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₄\u003c/text\u003e\u003ccircle cx=\"206\" cy=\"238\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"193\" y=\"252\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\"\u003eQ₅\u003c/text\u003e\u003ccircle cx=\"155\" cy=\"24\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"152\" y=\"18\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"140\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"38\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ccircle cx=\"285\" cy=\"140\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"292\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ctext x=\"236\" y=\"255\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003ctext x=\"248\" y=\"196\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eFirst Join: Q₅ → R\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e3. \u003cb\u003eGreater Number = Arcs:\u003c/b\u003e In 3/5, 5 is greater. Take a generous compass radius (not too tiny!) and cut 5 equal arcs \u003cb\u003eQ₁ to Q₅\u003c/b\u003e on QX.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e4. \u003cb\u003eFirst Join is ALWAYS Denominator:\u003c/b\u003e Denominator is 5, so join \u003cb\u003eQ₅R\u003c/b\u003e!\u003c/div\u003e\u003c/div\u003e","badgeEn":"📏 Step 3: 5 Equal Arcs (Q₁–Q₅) \u0026 First Join Q₅R"},{"audioScriptTa":"படி 4. அடுத்து தொகுதி எண் Q 3-லிருந்து இணைக்க Q R-ல் புள்ளி தேவை! காம்பஸ் அளவைச் சற்றுக் குறைத்து Q 5-ல் ஒரு வில்லும், அதே அளவில் Q 3-ல் ஒரு வில்லும் வரையுங்கள். Q 5 வில்லின் அகலத்தை அளந்து Q 3 வில்லை வெட்டி, ஸ்கேல் கொண்டு Q 3 வழியே இணைத்தால் R டேஷ் கிடைக்கும்!","stepNum":4,"badge":"🧭 படி 4: Q₅ \u0026 Q₃ விற்கள் மூலம் R\u0027 குறித்தல் (Q₃R\u0027 ∥ Q₅R)","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"240\" viewBox=\"0 -16 360 276\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"2\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eபடி 4: சமகோண விற்கள் மூலம் Q₃R\u0027 ∥ Q₅R வரைதல்\u003c/text\u003e\u003cpolygon points=\"155,24 55,140 285,140\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"55\" y1=\"140\" x2=\"231\" y2=\"254\" stroke=\"#0284c7\" stroke-width=\"2\"/\u003e\u003cline x1=\"206\" y1=\"238\" x2=\"285\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"146\" y1=\"199\" x2=\"193\" y2=\"140\" stroke=\"#16a34a\" stroke-width=\"2.6\"/\u003e\u003cpath d=\"M 188,226 A 21,21 0 0,1 219,221\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 128,187 A 21,21 0 0,1 163,182\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 154,179 L 163,186\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/\u003e\u003ccircle cx=\"146\" cy=\"199\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"132\" y=\"214\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₃\u003c/text\u003e\u003ccircle cx=\"206\" cy=\"238\" r=\"3\" fill=\"#dc2626\"/\u003e\u003ctext x=\"193\" y=\"252\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\"\u003eQ₅\u003c/text\u003e\u003ccircle cx=\"193\" cy=\"140\" r=\"4\" fill=\"#16a34a\"/\u003e\u003ctext x=\"188\" y=\"132\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eR\u0027\u003c/text\u003e\u003ctext x=\"152\" y=\"18\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ctext x=\"38\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ctext x=\"292\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ctext x=\"236\" y=\"255\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003ctext x=\"166\" y=\"174\" font-size=\"10\" font-weight=\"800\" fill=\"#15803d\"\u003eQ₃R\u0027 ∥ Q₅R\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e5. தொகுதி எண் \u003cb\u003eQ₃\u003c/b\u003e வழியே இணைக்க QR-ல் புள்ளி இல்லை; எனவே காம்பஸால் \u003cb\u003eQ₅\u003c/b\u003e-ல் ஒரு சிறிய வில்லும், அதே அளவில் \u003cb\u003eQ₃\u003c/b\u003e-ல் ஒரு வில்லும் வரைக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e6. Q₅ வில்லின் அகலத்தை அளந்து Q₃ வில்லை வெட்டி, வெட்டுப்புள்ளி வழியே \u003cb\u003eQ₃R\u0027\u003c/b\u003e இணைத்தால் QR-ல் \u003cb\u003eR\u0027\u003c/b\u003e கிடைக்கும் (Q₃R\u0027 ∥ Q₅R).\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 4. Next we must draw from numerator Q 3, so we use compass arcs to locate R dash on Q R! Reduce your compass slightly, draw an arc at Q 5, and draw the same-radius arc at Q 3. Measure the arc width at Q 5, cut the arc at Q 3, and join Q 3 through that intersection with a ruler to mark R dash!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"240\" viewBox=\"0 -16 360 276\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"2\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eStep 4: Locate R\u0027 Using Compass Arcs (Q₃R\u0027 ∥ Q₅R)\u003c/text\u003e\u003cpolygon points=\"155,24 55,140 285,140\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"55\" y1=\"140\" x2=\"231\" y2=\"254\" stroke=\"#0284c7\" stroke-width=\"2\"/\u003e\u003cline x1=\"206\" y1=\"238\" x2=\"285\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"146\" y1=\"199\" x2=\"193\" y2=\"140\" stroke=\"#16a34a\" stroke-width=\"2.6\"/\u003e\u003cpath d=\"M 188,226 A 21,21 0 0,1 219,221\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 128,187 A 21,21 0 0,1 163,182\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 154,179 L 163,186\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/\u003e\u003ccircle cx=\"146\" cy=\"199\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"132\" y=\"214\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₃\u003c/text\u003e\u003ccircle cx=\"206\" cy=\"238\" r=\"3\" fill=\"#dc2626\"/\u003e\u003ctext x=\"193\" y=\"252\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\"\u003eQ₅\u003c/text\u003e\u003ccircle cx=\"193\" cy=\"140\" r=\"4\" fill=\"#16a34a\"/\u003e\u003ctext x=\"188\" y=\"132\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eR\u0027\u003c/text\u003e\u003ctext x=\"152\" y=\"18\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ctext x=\"38\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ctext x=\"292\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ctext x=\"236\" y=\"255\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003ctext x=\"166\" y=\"174\" font-size=\"10\" font-weight=\"800\" fill=\"#15803d\"\u003eQ₃R\u0027 ∥ Q₅R\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e5. Next join is with numerator \u003cb\u003eQ₃\u003c/b\u003e! Since QR has no point yet, reduce compass radius slightly: draw an arc at \u003cb\u003eQ₅\u003c/b\u003e and the \u003cb\u003esame-radius arc at Q₃\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e6. Measure the arc width at Q₅, cut across the arc at Q₃, and join Q₃ through that intersection to meet QR at \u003cb\u003eR\u0027\u003c/b\u003e (Q₃R\u0027 ∥ Q₅R).\u003c/div\u003e\u003c/div\u003e","badgeEn":"🧭 Step 4: Copy Angle Arcs at Q₅ \u0026 Q₃ to Draw Q₃R\u0027 ∥ Q₅R"},{"audioScriptTa":"படி 5. அதே வில் முறையை R மற்றும் R டேஷ்-ல் செய்து, R டேஷ் வழியே இணைத்து Q P-ல் P டேஷ் குறிக்கவும்! இப்போது உள்ளே கிடைக்கும் முக்கோணம் P டேஷ் Q R டேஷ் என்பது 3 கீழ் 5 விகிதமுடைய தேவையான வடிவொத்த முக்கோணம் ஆகும்! பெரிய எண் விற்கள், முதல் இணைப்பு பகுதியோடு என்பதை மறவாதீர்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும்!","stepNum":5,"badge":"⭐ படி 5: R, R\u0027 விற்கள் மூலம் P\u0027 \u0026 முழு ΔP\u0027QR\u0027 நிறைவு","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"240\" viewBox=\"0 -16 360 276\" style=\"background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"2\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#15803d\"\u003eநிறைவுப் படம்: ΔP\u0027QR\u0027 (அளவு காரணி 3/5 \u0026lt; 1)\u003c/text\u003e\u003cpolygon points=\"155,24 55,140 285,140\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"115,69 55,140 193,140\" fill=\"rgba(22,163,74,0.2)\" stroke=\"#16a34a\" stroke-width=\"2.8\"/\u003e\u003cline x1=\"55\" y1=\"140\" x2=\"231\" y2=\"254\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"206\" y1=\"238\" x2=\"285\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"2\"/\u003e\u003cline x1=\"146\" y1=\"199\" x2=\"193\" y2=\"140\" stroke=\"#16a34a\" stroke-width=\"2.2\"/\u003e\u003cpath d=\"M 255,140 A 30,30 0 0,1 263,120\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 163,140 A 30,30 0 0,1 171,120\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 166,115 L 175,123\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/\u003e\u003ccircle cx=\"155\" cy=\"24\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"152\" y=\"18\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"140\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"38\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ccircle cx=\"285\" cy=\"140\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"292\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ccircle cx=\"115\" cy=\"69\" r=\"4\" fill=\"#15803d\"/\u003e\u003ctext x=\"92\" y=\"68\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eP\u0027\u003c/text\u003e\u003ccircle cx=\"193\" cy=\"140\" r=\"4\" fill=\"#15803d\"/\u003e\u003ctext x=\"189\" y=\"156\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eR\u0027\u003c/text\u003e\u003ctext x=\"74\" y=\"174\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₁\u003c/text\u003e\u003ctext x=\"104\" y=\"193\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₂\u003c/text\u003e\u003ctext x=\"134\" y=\"212\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₃\u003c/text\u003e\u003ctext x=\"164\" y=\"232\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₄\u003c/text\u003e\u003ctext x=\"194\" y=\"251\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\"\u003eQ₅\u003c/text\u003e\u003ctext x=\"236\" y=\"255\" font-size=\"11\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003e7. அதே வில் முறையை \u003cb\u003eR\u003c/b\u003e மற்றும் \u003cb\u003eR\u0027\u003c/b\u003e-ல் செய்து, R\u0027 வழியே RP-க்கு இணையாகக் கோடு வரைந்து QP-ஐ \u003cb\u003eP\u0027\u003c/b\u003e-ல் வெட்டச் செய்க.\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\"\u003e∴ ΔP\u0027QR\u0027 தேவையான வடிவொத்த முக்கோணம் (3/5) ஆகும்!\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 5. Repeat the exact same compass arc method at R and R dash to copy the angle, and join R dash through the intersection to meet Q P at P dash! Now the shaded triangle P dash Q R dash inside P Q R is our required similar triangle with scale factor 3 by 5. Remember: greater number equals arcs, and first join is always with the denominator! You can do maths. Believe in yourself!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"240\" viewBox=\"0 -16 360 276\" style=\"background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"2\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#15803d\"\u003eFinal Construction: ΔP\u0027QR\u0027 (Scale Factor 3/5 \u0026lt; 1)\u003c/text\u003e\u003cpolygon points=\"155,24 55,140 285,140\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"115,69 55,140 193,140\" fill=\"rgba(22,163,74,0.2)\" stroke=\"#16a34a\" stroke-width=\"2.8\"/\u003e\u003cline x1=\"55\" y1=\"140\" x2=\"231\" y2=\"254\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"206\" y1=\"238\" x2=\"285\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"2\"/\u003e\u003cline x1=\"146\" y1=\"199\" x2=\"193\" y2=\"140\" stroke=\"#16a34a\" stroke-width=\"2.2\"/\u003e\u003cpath d=\"M 255,140 A 30,30 0 0,1 263,120\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 163,140 A 30,30 0 0,1 171,120\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 166,115 L 175,123\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/\u003e\u003ccircle cx=\"155\" cy=\"24\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"152\" y=\"18\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eP\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"140\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"38\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eQ\u003c/text\u003e\u003ccircle cx=\"285\" cy=\"140\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"292\" y=\"144\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eR\u003c/text\u003e\u003ccircle cx=\"115\" cy=\"69\" r=\"4\" fill=\"#15803d\"/\u003e\u003ctext x=\"92\" y=\"68\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eP\u0027\u003c/text\u003e\u003ccircle cx=\"193\" cy=\"140\" r=\"4\" fill=\"#15803d\"/\u003e\u003ctext x=\"189\" y=\"156\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eR\u0027\u003c/text\u003e\u003ctext x=\"74\" y=\"174\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₁\u003c/text\u003e\u003ctext x=\"104\" y=\"193\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₂\u003c/text\u003e\u003ctext x=\"134\" y=\"212\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₃\u003c/text\u003e\u003ctext x=\"164\" y=\"232\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eQ₄\u003c/text\u003e\u003ctext x=\"194\" y=\"251\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\"\u003eQ₅\u003c/text\u003e\u003ctext x=\"236\" y=\"255\" font-size=\"11\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003e7. Repeat the same compass-arc copying at \u003cb\u003eR\u003c/b\u003e and \u003cb\u003eR\u0027\u003c/b\u003e, then join R\u0027 through the arc intersection to cut QP at \u003cb\u003eP\u0027\u003c/b\u003e (R\u0027P\u0027 ∥ RP).\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\"\u003e∴ ΔP\u0027QR\u0027 is the required similar triangle (scale 3/5)!\u003c/div\u003e\u003c/div\u003e","badgeEn":"⭐ Step 5: Repeat Arcs at R \u0026 R\u0027 to Complete ΔP\u0027QR\u0027"}]},
          audioScript: "Let us construct a triangle similar to triangle P Q R with scale factor 3 by 5. First, why does the new triangle P dash Q R dash lie inside P Q R? Because 3 by 5 is less than 1, so we first draw a rough diagram with the big triangle P Q R outside and smaller P dash Q R dash inside. In the fair diagram, draw big triangle P Q R and an acute ray Q X below Q R. Take a generous compass radius and cut 5 equal arcs Q 1 to Q 5 since 5 is the greater number. First join is always the denominator: join Q 5 to R! Next, copy the angle with compass arcs at Q 5 and Q 3 to locate R dash on Q R, and repeat at R and R dash to locate P dash on Q P. Thus triangle P dash Q R dash is our required similar triangle! You can do maths. Believe in yourself!",
          type: "8m",
          mark: "8 Marks",
          is8Mark: true,
          examYear: "2024",
          examTag: "Public Exam (Q.43)",
          isImportant: true,
          q: "Construct a triangle similar to a given triangle PQR with its sides equal to 3/5 of the corresponding sides of triangle PQR (scale factor 3/5 < 1).",
          ans: `<div style="line-height:1.8;">
            <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin:10px 0 14px;">
              <svg width="320" height="190" viewBox="0 -14 320 199" style="background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;"><text x="160" y="4" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Rough Diagram • Scale Factor 3/5 &lt; 1</text><polygon points="145,30 55,150 265,150" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/><polygon points="109,78 55,150 181,150" fill="rgba(22,163,74,0.18)" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="5,3"/><circle cx="145" cy="30" r="3.5" fill="#1e40af"/><text x="142" y="24" font-size="12" font-weight="800" fill="#1e40af">P</text><circle cx="55" cy="150" r="3.5" fill="#1e40af"/><text x="40" y="164" font-size="12" font-weight="800" fill="#1e40af">Q</text><circle cx="265" cy="150" r="3.5" fill="#1e40af"/><text x="270" y="164" font-size="12" font-weight="800" fill="#1e40af">R</text><circle cx="109" cy="78" r="3.5" fill="#16a34a"/><text x="88" y="78" font-size="12" font-weight="800" fill="#15803d">P'</text><circle cx="181" cy="150" r="3.5" fill="#16a34a"/><text x="176" y="166" font-size="12" font-weight="800" fill="#15803d">R'</text><rect x="98" y="118" width="134" height="20" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="165" y="132" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">3/5 &lt; 1 ⇒ ΔP'QR' Inside</text></svg>
              <svg width="330" height="240" viewBox="0 -16 360 276" style="background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;"><text x="180" y="2" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">Final Construction: ΔP'QR' (Scale Factor 3/5 &lt; 1)</text><polygon points="155,24 55,140 285,140" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/><polygon points="115,69 55,140 193,140" fill="rgba(22,163,74,0.2)" stroke="#16a34a" stroke-width="2.8"/><line x1="55" y1="140" x2="231" y2="254" stroke="#0284c7" stroke-width="1.8"/><line x1="206" y1="238" x2="285" y2="140" stroke="#dc2626" stroke-width="2"/><line x1="146" y1="199" x2="193" y2="140" stroke="#16a34a" stroke-width="2.2"/><path d="M 255,140 A 30,30 0 0,1 263,120" fill="none" stroke="#ea580c" stroke-width="2"/><path d="M 163,140 A 30,30 0 0,1 171,120" fill="none" stroke="#ea580c" stroke-width="2"/><path d="M 166,115 L 175,123" fill="none" stroke="#dc2626" stroke-width="1.8"/><circle cx="155" cy="24" r="3.5" fill="#1e40af"/><text x="152" y="18" font-size="12" font-weight="800" fill="#1e40af">P</text><circle cx="55" cy="140" r="3.5" fill="#1e40af"/><text x="38" y="144" font-size="12" font-weight="800" fill="#1e40af">Q</text><circle cx="285" cy="140" r="3.5" fill="#1e40af"/><text x="292" y="144" font-size="12" font-weight="800" fill="#1e40af">R</text><circle cx="115" cy="69" r="4" fill="#15803d"/><text x="92" y="68" font-size="13" font-weight="800" fill="#15803d">P'</text><circle cx="193" cy="140" r="4" fill="#15803d"/><text x="189" y="156" font-size="13" font-weight="800" fill="#15803d">R'</text><text x="74" y="174" font-size="10" font-weight="800" fill="#6d28d9">Q₁</text><text x="104" y="193" font-size="10" font-weight="800" fill="#6d28d9">Q₂</text><text x="134" y="212" font-size="10" font-weight="800" fill="#6d28d9">Q₃</text><text x="164" y="232" font-size="10" font-weight="800" fill="#6d28d9">Q₄</text><text x="194" y="251" font-size="10" font-weight="800" fill="#dc2626">Q₅</text><text x="236" y="255" font-size="11" font-weight="800" fill="#0284c7">X</text></svg>
            </div>
            <b>Step 1: Rough Diagram:</b><br>
            Since 3/5 &lt; 1, draw a big triangle ΔPQR and sketch the smaller similar triangle ΔP'QR' inside it.<br><br>
            <b>Step 2: Steps of Construction:</b><br>
            1. Construct a big <b>ΔPQR</b> with any convenient measurements (leaving ample space below for arcs).<br>
            2. Draw a ray <b>QX</b> making an acute angle with QR on the side opposite to vertex P.<br>
            3. Since 5 is greater in 3/5, take a generous compass radius and mark 5 equal arcs on QX: <b>QQ₁ = Q₁Q₂ = Q₂Q₃ = Q₃Q₄ = Q₄Q₅</b>.<br>
            4. First join is always with the denominator: join <b>Q₅R</b>.<br>
            5. Using compass arcs at Q₅ and Q₃ (equal-angle method), draw a line through Q₃ parallel to Q₅R to intersect QR at <b>R'</b>.<br>
            6. Repeating the compass-arc method at R and R', draw a line through R' parallel to RP to intersect QP at <b>P'</b>.<br>
            7. <b>ΔP'QR'</b> is the required similar triangle with scale factor 3/5.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Similar Triangle ΔP'QR' successfully constructed!
            </div>
          </div>`,
          explanation: "Constructed similar triangle P'QR' inside big ΔPQR with scale factor 3/5 < 1 using 5 equal arcs on QX, joining denominator Q₅R first, and copying angles with compass arcs."
        },        {
          id: "m_em_4_2_11",
          videoUrl: "https://youtu.be/KcZ91wwO1G4?si=Z_pdMPNmagoAGWSn",
          diagramSvg: true,
          diagram: true,
          blackboard: {"title":"வடிவொத்த முக்கோணம் வரைதல் • அளவு காரணி 7/4 \u003e 1 (ΔABC)","engTitle":"Construct Similar Triangle • Scale Factor 7/4 \u003e 1 (ΔABC)","steps":[{"audioScriptTa":"படி 1. இங்கே அளவு காரணி 7 கீழ் 4 என்பது 1-ஐ விடப் பெரியது. வீடியோ விதிப்படி 1-ஐ விடப் பெரியது என்றால் முதலில் சிறிய முக்கோணம் A B C வரைய வேண்டும்; அதற்கு வெளியேதான் பெரிய முக்கோணம் A டேஷ் B C டேஷ் அமையும் என உதவிப் படம் வரைக!","stepNum":1,"badge":"📌 படி 1: உதவிப் படம் \u0026 \u0027\u003e 1\u0027 எதிர் விதி (சிறிய ΔABC முதலில்!)","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"185\" viewBox=\"0 0 320 185\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"18\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\"\u003eஉதவிப் படம் (Rough Diagram) • 7/4 \u0026gt; 1\u003c/text\u003e\u003cpolygon points=\"160,26 55,150 265,150\" fill=\"rgba(22,163,74,0.14)\" stroke=\"#16a34a\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\"/\u003e\u003cpolygon points=\"115,79 55,150 175,150\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003ccircle cx=\"115\" cy=\"79\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"78\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"150\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"40\" y=\"164\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ccircle cx=\"175\" cy=\"150\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"171\" y=\"166\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ccircle cx=\"160\" cy=\"26\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"166\" y=\"32\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u0027\u003c/text\u003e\u003ccircle cx=\"265\" cy=\"150\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"270\" y=\"164\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eC\u0027\u003c/text\u003e\u003crect x=\"182\" y=\"96\" width=\"124\" height=\"20\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#16a34a\"/\u003e\u003ctext x=\"244\" y=\"110\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#166534\"\u003e7/4 \u0026gt; 1 ⇒ ΔA\u0027BC\u0027 வெளியே!\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eவீடியோ முக்கிய குறிப்பு (\u0027\u0026gt; 1\u0027 எதிர் விதி):\u003c/b\u003e அளவு காரணி \u003cb\u003e7/4 \u0026gt; 1\u003c/b\u003e என்றால் முதலில் \u003cb\u003eசிறிய முக்கோணம் ΔABC\u003c/b\u003e வரைய வேண்டும்; புதிய பெரிய முக்கோணம் \u003cb\u003eΔA\u0027BC\u0027 வெளியே\u003c/b\u003e அமையும்!\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:4px; color:#fde047; font-size:13px;\"\u003e🎬 (வீடியோ எடுத்துக்காட்டு 4.11-ல் ΔPQR பெயரிலும் இதே 7/4 படிநிலைகளே பின்பற்றப்படுகின்றன!)\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 1. Here the scale factor is 7 by 4, which is greater than 1. Remember the opposite rule from the video: for greater than 1, first draw a SMALL triangle A B C in your rough diagram, because the new larger triangle A dash B C dash will come outside!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"185\" viewBox=\"0 0 320 185\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"18\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\"\u003eRough Diagram • Scale Factor 7/4 \u0026gt; 1\u003c/text\u003e\u003cpolygon points=\"160,26 55,150 265,150\" fill=\"rgba(22,163,74,0.14)\" stroke=\"#16a34a\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\"/\u003e\u003cpolygon points=\"115,79 55,150 175,150\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003ccircle cx=\"115\" cy=\"79\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"78\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ccircle cx=\"55\" cy=\"150\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"40\" y=\"164\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ccircle cx=\"175\" cy=\"150\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"171\" y=\"166\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ccircle cx=\"160\" cy=\"26\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"166\" y=\"32\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u0027\u003c/text\u003e\u003ccircle cx=\"265\" cy=\"150\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"270\" y=\"164\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eC\u0027\u003c/text\u003e\u003crect x=\"180\" y=\"96\" width=\"128\" height=\"20\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#16a34a\"/\u003e\u003ctext x=\"244\" y=\"110\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#166534\"\u003e7/4 \u0026gt; 1 ⇒ ΔA\u0027BC\u0027 Outside\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eVideo Golden Tip (\u0027\u0026gt; 1\u0027 Opposite Rule):\u003c/b\u003e Whenever scale factor is \u003cb\u003e7/4 \u0026gt; 1\u003c/b\u003e, draw a \u003cb\u003eSMALL triangle ΔABC first\u003c/b\u003e! The new larger triangle \u003cb\u003eΔA\u0027BC\u0027\u003c/b\u003e will lie \u003cb\u003eoutside\u003c/b\u003e ΔABC.\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:4px; color:#fde047; font-size:13px;\"\u003e🎬 (Note: Video Example 4.11 uses ΔPQR with these exact same 7/4 construction steps!)\u003c/div\u003e\u003c/div\u003e","badgeEn":"📌 Step 1: Rough Diagram \u0026 \u0027\u003e 1\u0027 Rule (Draw SMALL ΔABC First!)"},{"audioScriptTa":"படி 2. வலதுபுறமும் மேல்புறமும் கோடுகளை நீட்டிக்கத் தாராளமாக இடம் விட்டு சிறிய முக்கோணம் A B C வரைக. B C-க்குக் கீழே குறுங்கோணக் கதிர் B X வரைக.","stepNum":2,"badge":"📐 படி 2: சிறிய ΔABC \u0026 குறுங்கோணக் கதிர் BX வரைதல்","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 0 360 265\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"16\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eஉண்மைப் படம் — படி 2: சிறிய ΔABC \u0026amp; கதிர் BX\u003c/text\u003e\u003cpolygon points=\"108,78 45,145 175,145\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"45\" y1=\"145\" x2=\"238\" y2=\"260\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"238,260 228,259 233,251\" fill=\"#0284c7\"/\u003e\u003cpath d=\"M 78,145 A 33,33 0 0,1 73,162\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/\u003e\u003ctext x=\"82\" y=\"158\" font-size=\"10\" font-weight=\"800\" fill=\"#b45309\"\u003eகுறுங்கோணம்\u003c/text\u003e\u003ccircle cx=\"108\" cy=\"78\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"92\" y=\"75\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ccircle cx=\"45\" cy=\"145\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"28\" y=\"149\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ccircle cx=\"175\" cy=\"145\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"181\" y=\"142\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ctext x=\"244\" y=\"261\" font-size=\"13\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e1. வலது மற்றும் மேல்புறம் நீட்டிப்பதற்குத் தாராளமாக இடம் விட்டு, சிறிய அளவில் \u003cb\u003eΔABC\u003c/b\u003e வரைக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e2. BC-க்குக் கீழே \u003cb\u003eகுறுங்கோணக் கதிர் BX\u003c/b\u003e வரைக.\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 2. Draw a small triangle A B C on the left, leaving room on the right and top to extend later. Below B C, draw an acute ray B X.","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 0 360 265\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"16\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eFair Diagram — Step 2: Small ΔABC \u0026amp; Acute Ray BX\u003c/text\u003e\u003cpolygon points=\"108,78 45,145 175,145\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"45\" y1=\"145\" x2=\"238\" y2=\"260\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"238,260 228,259 233,251\" fill=\"#0284c7\"/\u003e\u003cpath d=\"M 78,145 A 33,33 0 0,1 73,162\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/\u003e\u003ctext x=\"82\" y=\"158\" font-size=\"10\" font-weight=\"800\" fill=\"#b45309\"\u003eAcute ∠\u003c/text\u003e\u003ccircle cx=\"108\" cy=\"78\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"92\" y=\"75\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ccircle cx=\"45\" cy=\"145\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"28\" y=\"149\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ccircle cx=\"175\" cy=\"145\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"181\" y=\"142\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ctext x=\"244\" y=\"261\" font-size=\"13\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e1. Leaving generous space on the right and top for extension, draw a small \u003cb\u003eΔABC\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e2. Draw an acute ray \u003cb\u003eBX\u003c/b\u003e below BC.\u003c/div\u003e\u003c/div\u003e","badgeEn":"📐 Step 2: Fair Diagram — Small ΔABC \u0026 Acute Ray BX"},{"audioScriptTa":"படி 3. அதே மாறா விதி: பெரிய எண் 7 என்பதால் B X-ன் மீது 7 விற்களும் சரியாக இடங்கொள்ளுமாறு B 1 முதல் B 7 வரை வெட்டுங்கள். எப்போதும் பகுதியோடுதான் முதல் இணைப்பு என்பதால் பகுதி எண் B 4-ஐ C-உடன் இணைக்கவும்!","stepNum":3,"badge":"📏 படி 3: 7 சமவிற்கள் (B₁–B₇) \u0026 முதல் இணைப்பு பகுதி B₄C","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 0 360 265\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"16\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eபடி 3: 7 சமவிற்கள் \u0026amp; பகுதி B₄-ஐ C உடன் இணைத்தல்\u003c/text\u003e\u003cpolygon points=\"108,78 45,145 175,145\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"45\" y1=\"145\" x2=\"238\" y2=\"260\" stroke=\"#0284c7\" stroke-width=\"2\"/\u003e\u003cline x1=\"141\" y1=\"203\" x2=\"175\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"2.5\"/\u003e\u003ccircle cx=\"69\" cy=\"159\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"58\" y=\"174\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₁\u003c/text\u003e\u003ccircle cx=\"93\" cy=\"174\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"82\" y=\"188\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₂\u003c/text\u003e\u003ccircle cx=\"117\" cy=\"188\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"106\" y=\"203\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₃\u003c/text\u003e\u003ccircle cx=\"141\" cy=\"203\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"129\" y=\"218\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eB₄\u003c/text\u003e\u003ccircle cx=\"165\" cy=\"217\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"154\" y=\"232\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₅\u003c/text\u003e\u003ccircle cx=\"189\" cy=\"232\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"178\" y=\"246\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₆\u003c/text\u003e\u003ccircle cx=\"213\" cy=\"246\" r=\"3.2\" fill=\"#16a34a\"/\u003e\u003ctext x=\"202\" y=\"260\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eB₇\u003c/text\u003e\u003ctext x=\"92\" y=\"75\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ctext x=\"28\" y=\"149\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ctext x=\"181\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ctext x=\"244\" y=\"261\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003ctext x=\"166\" y=\"184\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eமுதல் இணைப்பு B₄C\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e3. \u003cb\u003eஅதே மாறா விதி:\u003c/b\u003e 7/4-ல் பெரிய எண் 7 என்பதால் BX-ல் 7 சமவிற்கள் \u003cb\u003eB₁ முதல் B₇ வரை\u003c/b\u003e சற்றுப் பெரிய அளவில் வெட்டுக (இடம் கொள்ளுமாறு சரிபார்த்து வெட்டுக).\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e4. \u003cb\u003eமுதல் இணைப்பு எப்போதும் பகுதியோடு:\u003c/b\u003e பகுதி எண் 4 என்பதால் முதலில் \u003cb\u003eB₄C\u003c/b\u003e-ஐ இணைக்க!\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 3. The golden rule never changes: greater number is 7, so check that all 7 arcs fit comfortably on ray B X and cut B 1 through B 7. Then always join the denominator first—since 4 is the denominator in 7 by 4, join B 4 to C!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 0 360 265\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"16\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eStep 3: 7 Equal Arcs \u0026amp; First Join B₄C (Denominator)\u003c/text\u003e\u003cpolygon points=\"108,78 45,145 175,145\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"45\" y1=\"145\" x2=\"238\" y2=\"260\" stroke=\"#0284c7\" stroke-width=\"2\"/\u003e\u003cline x1=\"141\" y1=\"203\" x2=\"175\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"2.5\"/\u003e\u003ccircle cx=\"69\" cy=\"159\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"58\" y=\"174\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₁\u003c/text\u003e\u003ccircle cx=\"93\" cy=\"174\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"82\" y=\"188\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₂\u003c/text\u003e\u003ccircle cx=\"117\" cy=\"188\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"106\" y=\"203\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₃\u003c/text\u003e\u003ccircle cx=\"141\" cy=\"203\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"129\" y=\"218\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eB₄\u003c/text\u003e\u003ccircle cx=\"165\" cy=\"217\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"154\" y=\"232\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₅\u003c/text\u003e\u003ccircle cx=\"189\" cy=\"232\" r=\"2.8\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"178\" y=\"246\" font-size=\"10\" font-weight=\"800\" fill=\"#6d28d9\"\u003eB₆\u003c/text\u003e\u003ccircle cx=\"213\" cy=\"246\" r=\"3.2\" fill=\"#16a34a\"/\u003e\u003ctext x=\"202\" y=\"260\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eB₇\u003c/text\u003e\u003ctext x=\"92\" y=\"75\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ctext x=\"28\" y=\"149\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ctext x=\"181\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ctext x=\"244\" y=\"261\" font-size=\"12\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003ctext x=\"166\" y=\"184\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eFirst Join: B₄ → C\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e3. \u003cb\u003eUnchanged Rule:\u003c/b\u003e Greater number is 7, so check space first and cut 7 comfortably spaced arcs \u003cb\u003eB₁ to B₇\u003c/b\u003e on BX.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e4. \u003cb\u003eFirst Join is ALWAYS Denominator:\u003c/b\u003e Denominator is 4, so join \u003cb\u003eB₄C\u003c/b\u003e first!\u003c/div\u003e\u003c/div\u003e","badgeEn":"📏 Step 3: 7 Equal Arcs (B₁–B₇) \u0026 First Join B₄C"},{"audioScriptTa":"படி 4. காம்பஸ் அளவைச் சற்றுக் குறைத்து B 4-லும் B 7-லும் சமவிற்கள் வரைந்து, B 4 வில்லின் அகலத்தை அளந்து B 7 வில்லை வெட்டுங்கள். B 7 வழியே வெட்டுப்புள்ளியை இணைத்து, B C-ஐ வெளியே நீட்டி C டேஷ் குறிக்கவும்!","stepNum":4,"badge":"🧭 படி 4: B₄ \u0026 B₇ விற்கள் \u0026 நீட்டப்பட்ட BC-ல் C\u0027 (B₇C\u0027 ∥ B₄C)","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 0 360 265\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"16\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eபடி 4: சமகோண விற்கள் \u0026amp; BC-ஐ C\u0027 வரை நீட்டித்தல்\u003c/text\u003e\u003cpolygon points=\"108,78 45,145 175,145\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"175\" y1=\"145\" x2=\"312\" y2=\"145\" stroke=\"#16a34a\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/\u003e\u003cline x1=\"45\" y1=\"145\" x2=\"238\" y2=\"260\" stroke=\"#0284c7\" stroke-width=\"2\"/\u003e\u003cline x1=\"141\" y1=\"203\" x2=\"175\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"213\" y1=\"246\" x2=\"273\" y2=\"145\" stroke=\"#16a34a\" stroke-width=\"2.6\"/\u003e\u003cpath d=\"M 124,193 A 19,19 0 0,1 151,186\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 196,236 A 19,19 0 0,1 224,228\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 218,224 L 226,233\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/\u003e\u003ccircle cx=\"141\" cy=\"203\" r=\"3\" fill=\"#dc2626\"/\u003e\u003ctext x=\"129\" y=\"218\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eB₄\u003c/text\u003e\u003ccircle cx=\"213\" cy=\"246\" r=\"3\" fill=\"#16a34a\"/\u003e\u003ctext x=\"202\" y=\"260\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eB₇\u003c/text\u003e\u003ccircle cx=\"273\" cy=\"145\" r=\"4\" fill=\"#16a34a\"/\u003e\u003ctext x=\"272\" y=\"136\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eC\u0027\u003c/text\u003e\u003ctext x=\"92\" y=\"75\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ctext x=\"28\" y=\"149\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ctext x=\"171\" y=\"138\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ctext x=\"256\" y=\"196\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eB₇C\u0027 ∥ B₄C\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e5. B₄-ல் ஒரு வில்லும், அதே அளவில் \u003cb\u003eB₇\u003c/b\u003e-ல் ஒரு வில்லும் வரைந்து, B₄ வில்லின் அகலத்தை அளந்து B₇ வில்லை வெட்டுக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e6. B₇ வழியே வெட்டுப்புள்ளியை இணைத்து மேலே நீட்டி, \u003cb\u003eBC-ஐ C\u0027 வரை நீட்டி\u003c/b\u003e சந்திக்கச் செய்க (B₇C\u0027 ∥ B₄C).\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 4. Using a slightly smaller compass radius, draw an arc at B 4 and the same arc at B 7. Measure the arc width at B 4 and cut at B 7. Join B 7 through that intersection and extend B C outwards to meet it at C dash!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 0 360 265\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"16\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eStep 4: Compass Arcs at B₄ \u0026amp; B₇, Extend BC to C\u0027\u003c/text\u003e\u003cpolygon points=\"108,78 45,145 175,145\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"175\" y1=\"145\" x2=\"312\" y2=\"145\" stroke=\"#16a34a\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/\u003e\u003cline x1=\"45\" y1=\"145\" x2=\"238\" y2=\"260\" stroke=\"#0284c7\" stroke-width=\"2\"/\u003e\u003cline x1=\"141\" y1=\"203\" x2=\"175\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"213\" y1=\"246\" x2=\"273\" y2=\"145\" stroke=\"#16a34a\" stroke-width=\"2.6\"/\u003e\u003cpath d=\"M 124,193 A 19,19 0 0,1 151,186\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 196,236 A 19,19 0 0,1 224,228\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 218,224 L 226,233\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/\u003e\u003ccircle cx=\"141\" cy=\"203\" r=\"3\" fill=\"#dc2626\"/\u003e\u003ctext x=\"129\" y=\"218\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eB₄\u003c/text\u003e\u003ccircle cx=\"213\" cy=\"246\" r=\"3\" fill=\"#16a34a\"/\u003e\u003ctext x=\"202\" y=\"260\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eB₇\u003c/text\u003e\u003ccircle cx=\"273\" cy=\"145\" r=\"4\" fill=\"#16a34a\"/\u003e\u003ctext x=\"272\" y=\"136\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eC\u0027\u003c/text\u003e\u003ctext x=\"92\" y=\"75\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ctext x=\"28\" y=\"149\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ctext x=\"171\" y=\"138\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ctext x=\"256\" y=\"196\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eB₇C\u0027 ∥ B₄C\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e5. Draw a smaller arc at \u003cb\u003eB₄\u003c/b\u003e and same-radius arc at \u003cb\u003eB₇\u003c/b\u003e; measure the arc width at B₄ and cut across the arc at B₇.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e6. Draw the line from B₇ through that intersection and \u003cb\u003eextend BC\u003c/b\u003e to meet it at \u003cb\u003eC\u0027\u003c/b\u003e (B₇C\u0027 ∥ B₄C).\u003c/div\u003e\u003c/div\u003e","badgeEn":"🧭 Step 4: Copy Arcs at B₄ \u0026 B₇, Extend BC to C\u0027 (B₇C\u0027 ∥ B₄C)"},{"audioScriptTa":"படி 5. அதே வில் முறையை C மற்றும் C டேஷ்-ல் செய்து, C டேஷ் வழியே இணைக்கோடு வரைந்து B A-ஐ மேல்நோக்கி நீட்டி A டேஷ்-ல் வெட்டச் செய்க! இப்போது கிடைக்கும் பெரிய முக்கோணம் A டேஷ் B C டேஷ் என்பது 7 கீழ் 4 விகிதமுடைய தேவையான வடிவொத்த முக்கோணம் ஆகும்! உங்களால் கணிதத்தில் சாதிக்க முடியும்!","stepNum":5,"badge":"⭐ படி 5: C, C\u0027 விற்கள், BA நீட்டிப்பு A\u0027 \u0026 ΔA\u0027BC\u0027 நிறைவு","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 0 360 265\" style=\"background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"16\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#15803d\"\u003eநிறைவுப் படம்: ΔA\u0027BC\u0027 (அளவு காரணி 7/4 \u0026gt; 1)\u003c/text\u003e\u003cpolygon points=\"155,28 45,145 273,145\" fill=\"rgba(22,163,74,0.16)\" stroke=\"#16a34a\" stroke-width=\"2.8\"/\u003e\u003cpolygon points=\"108,78 45,145 175,145\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.3\"/\u003e\u003cline x1=\"45\" y1=\"145\" x2=\"238\" y2=\"260\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"141\" y1=\"203\" x2=\"175\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"2\"/\u003e\u003cline x1=\"213\" y1=\"246\" x2=\"273\" y2=\"145\" stroke=\"#16a34a\" stroke-width=\"2.2\"/\u003e\u003cpath d=\"M 150,145 A 25,25 0 0,1 157,127\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 248,145 A 25,25 0 0,1 255,127\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 250,122 L 259,130\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/\u003e\u003ccircle cx=\"108\" cy=\"78\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"91\" y=\"75\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ccircle cx=\"45\" cy=\"145\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"28\" y=\"149\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ccircle cx=\"175\" cy=\"145\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"171\" y=\"136\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ccircle cx=\"155\" cy=\"28\" r=\"4\" fill=\"#15803d\"/\u003e\u003ctext x=\"162\" y=\"32\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u0027\u003c/text\u003e\u003ccircle cx=\"273\" cy=\"145\" r=\"4\" fill=\"#15803d\"/\u003e\u003ctext x=\"278\" y=\"149\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eC\u0027\u003c/text\u003e\u003ctext x=\"129\" y=\"218\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\"\u003eB₄\u003c/text\u003e\u003ctext x=\"202\" y=\"260\" font-size=\"10\" font-weight=\"800\" fill=\"#15803d\"\u003eB₇\u003c/text\u003e\u003ctext x=\"244\" y=\"261\" font-size=\"11\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003e7. அதே வில் முறையை \u003cb\u003eC\u003c/b\u003e மற்றும் \u003cb\u003eC\u0027\u003c/b\u003e-ல் செய்து C\u0027 வழியே கோடு வரைந்து, \u003cb\u003eBA-ஐ நீட்டி A\u0027\u003c/b\u003e-ல் சந்திக்கச் செய்க (C\u0027A\u0027 ∥ CA).\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\"\u003e∴ ΔA\u0027BC\u0027 தேவையான வடிவொத்த முக்கோணம் (7/4) ஆகும்!\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 5. Repeat the same compass arc method at C and C dash, draw the parallel line through C dash, and extend B A upwards so both meet at A dash! Thus triangle A dash B C dash is our required enlarged similar triangle with scale factor 7 by 4! You can do maths. Believe in yourself!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"330\" height=\"235\" viewBox=\"0 0 360 265\" style=\"background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"180\" y=\"16\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#15803d\"\u003eFinal Construction: ΔA\u0027BC\u0027 (Scale Factor 7/4 \u0026gt; 1)\u003c/text\u003e\u003cpolygon points=\"155,28 45,145 273,145\" fill=\"rgba(22,163,74,0.16)\" stroke=\"#16a34a\" stroke-width=\"2.8\"/\u003e\u003cpolygon points=\"108,78 45,145 175,145\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.3\"/\u003e\u003cline x1=\"45\" y1=\"145\" x2=\"238\" y2=\"260\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"141\" y1=\"203\" x2=\"175\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"2\"/\u003e\u003cline x1=\"213\" y1=\"246\" x2=\"273\" y2=\"145\" stroke=\"#16a34a\" stroke-width=\"2.2\"/\u003e\u003cpath d=\"M 150,145 A 25,25 0 0,1 157,127\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 248,145 A 25,25 0 0,1 255,127\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 250,122 L 259,130\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/\u003e\u003ccircle cx=\"108\" cy=\"78\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"91\" y=\"75\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eA\u003c/text\u003e\u003ccircle cx=\"45\" cy=\"145\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"28\" y=\"149\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eB\u003c/text\u003e\u003ccircle cx=\"175\" cy=\"145\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"171\" y=\"136\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eC\u003c/text\u003e\u003ccircle cx=\"155\" cy=\"28\" r=\"4\" fill=\"#15803d\"/\u003e\u003ctext x=\"162\" y=\"32\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u0027\u003c/text\u003e\u003ccircle cx=\"273\" cy=\"145\" r=\"4\" fill=\"#15803d\"/\u003e\u003ctext x=\"278\" y=\"149\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eC\u0027\u003c/text\u003e\u003ctext x=\"129\" y=\"218\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\"\u003eB₄\u003c/text\u003e\u003ctext x=\"202\" y=\"260\" font-size=\"10\" font-weight=\"800\" fill=\"#15803d\"\u003eB₇\u003c/text\u003e\u003ctext x=\"244\" y=\"261\" font-size=\"11\" font-weight=\"800\" fill=\"#0284c7\"\u003eX\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003e7. Repeat the exact same compass-arc copying at \u003cb\u003eC\u003c/b\u003e and \u003cb\u003eC\u0027\u003c/b\u003e, draw through the intersection and \u003cb\u003eextend BA\u003c/b\u003e to meet at \u003cb\u003eA\u0027\u003c/b\u003e (C\u0027A\u0027 ∥ CA).\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\"\u003e∴ ΔA\u0027BC\u0027 is the required enlarged similar triangle (7/4)!\u003c/div\u003e\u003c/div\u003e","badgeEn":"⭐ Step 5: Copy Arcs at C \u0026 C\u0027, Extend BA to A\u0027 \u0026 Complete ΔA\u0027BC\u0027"}]},
          audioScript: "Let us construct a triangle similar to triangle A B C with scale factor 7 by 4. Remember the video rule: 7 by 4 is greater than 1, so first draw a small triangle A B C in both rough and fair diagrams, leaving space to enlarge outside! Draw acute ray B X below B C and cut 7 equal arcs B 1 to B 7. First join is always the denominator: join B 4 to C. Copy the angle with compass arcs at B 4 and B 7 and extend B C to C dash; repeat at C and C dash and extend B A to A dash. Thus triangle A dash B C dash is our required similar triangle! You can do maths. Believe in yourself!",
          type: "8m",
          mark: "8 Marks",
          is8Mark: true,
          examYear: "2023",
          examTag: "Public Exam (Q.43)",
          isImportant: true,
          q: "Construct a triangle similar to a given triangle ABC with its sides equal to 7/4 of the corresponding sides of triangle ABC (scale factor 7/4 > 1).",
          ans: `<div style="line-height:1.8;">
            <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin:10px 0 14px;">
              <svg width="320" height="185" viewBox="0 0 320 185" style="background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;"><text x="160" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Rough Diagram • Scale Factor 7/4 &gt; 1</text><polygon points="160,26 55,150 265,150" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="5,3"/><polygon points="115,79 55,150 175,150" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/><circle cx="115" cy="79" r="3.5" fill="#1e40af"/><text x="96" y="78" font-size="12" font-weight="800" fill="#1e40af">A</text><circle cx="55" cy="150" r="3.5" fill="#1e40af"/><text x="40" y="164" font-size="12" font-weight="800" fill="#1e40af">B</text><circle cx="175" cy="150" r="3.5" fill="#1e40af"/><text x="171" y="166" font-size="12" font-weight="800" fill="#1e40af">C</text><circle cx="160" cy="26" r="3.5" fill="#15803d"/><text x="166" y="32" font-size="12" font-weight="800" fill="#15803d">A'</text><circle cx="265" cy="150" r="3.5" fill="#15803d"/><text x="270" y="164" font-size="12" font-weight="800" fill="#15803d">C'</text><rect x="180" y="96" width="128" height="20" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="244" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">7/4 &gt; 1 ⇒ ΔA'BC' Outside</text></svg>
              <svg width="330" height="235" viewBox="0 0 360 265" style="background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;"><text x="180" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">Final Construction: ΔA'BC' (Scale Factor 7/4 &gt; 1)</text><polygon points="155,28 45,145 273,145" fill="rgba(22,163,74,0.16)" stroke="#16a34a" stroke-width="2.8"/><polygon points="108,78 45,145 175,145" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.3"/><line x1="45" y1="145" x2="238" y2="260" stroke="#0284c7" stroke-width="1.8"/><line x1="141" y1="203" x2="175" y2="145" stroke="#dc2626" stroke-width="2"/><line x1="213" y1="246" x2="273" y2="145" stroke="#16a34a" stroke-width="2.2"/><path d="M 150,145 A 25,25 0 0,1 157,127" fill="none" stroke="#ea580c" stroke-width="2"/><path d="M 248,145 A 25,25 0 0,1 255,127" fill="none" stroke="#ea580c" stroke-width="2"/><path d="M 250,122 L 259,130" fill="none" stroke="#dc2626" stroke-width="1.8"/><circle cx="108" cy="78" r="3.5" fill="#1e40af"/><text x="91" y="75" font-size="12" font-weight="800" fill="#1e40af">A</text><circle cx="45" cy="145" r="3.5" fill="#1e40af"/><text x="28" y="149" font-size="12" font-weight="800" fill="#1e40af">B</text><circle cx="175" cy="145" r="3.5" fill="#1e40af"/><text x="171" y="136" font-size="12" font-weight="800" fill="#1e40af">C</text><circle cx="155" cy="28" r="4" fill="#15803d"/><text x="162" y="32" font-size="13" font-weight="800" fill="#15803d">A'</text><circle cx="273" cy="145" r="4" fill="#15803d"/><text x="278" y="149" font-size="13" font-weight="800" fill="#15803d">C'</text><text x="129" y="218" font-size="10" font-weight="800" fill="#dc2626">B₄</text><text x="202" y="260" font-size="10" font-weight="800" fill="#15803d">B₇</text><text x="244" y="261" font-size="11" font-weight="800" fill="#0284c7">X</text></svg>
            </div>
            <b>Step 1: Rough Diagram:</b><br>
            Since 7/4 &gt; 1, draw a small ΔABC and sketch the larger similar triangle ΔA'BC' outside it. <i>(Note: Video Example 4.11 uses the same 7/4 steps with ΔPQR.)</i><br><br>
            <b>Step 2: Steps of Construction:</b><br>
            1. Construct a small <b>ΔABC</b> with any convenient measurements (leaving space on the right &amp; top).<br>
            2. Draw a ray <b>BX</b> making an acute angle with BC.<br>
            3. Since 7 is greater in 7/4, locate 7 comfortably spaced equal points <b>B₁ to B₇</b> on BX.<br>
            4. First join is always with the denominator (4): join <b>B₄C</b>.<br>
            5. Using compass arcs at B₄ and B₇, draw a line through B₇ parallel to B₄C intersecting extended BC at <b>C'</b>.<br>
            6. Repeating the compass-arc method at C and C', draw a line through C' parallel to CA intersecting extended BA at <b>A'</b>.<br>
            7. <b>ΔA'BC'</b> is the required enlarged triangle with scale factor 7/4.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Similar Triangle ΔA'BC' (scale factor 7/4 > 1) successfully constructed!
            </div>
          </div>`,
          explanation: "Constructed enlarged similar triangle A'BC' outside small ΔABC using 7 equal arcs on BX, joining denominator B₄C first, and extending BC & BA."
        },        {
          id: "m_em_4_2_12",
          videoUrl: "https://youtu.be/XdnyuO0mtrQ?si=pGVF4hrFNKyndEjv",
          diagramSvg: true,
          diagram: true,
          blackboard: {"title":"இரு தொடுகோடுகள் வரைதல் • PA = PB = 4 செ.மீ","engTitle":"Construct Two Tangents • PA = PB = 4 cm","steps":[{"audioScriptTa":"படி 1. இங்கே வட்டத்தின் ஆரம் 3 சென்டிமீட்டர் மற்றும் மையம் O-லிருந்து புள்ளி P-ன் தொலைவு 5 சென்டிமீட்டர் எனக் கொடுக்கப்பட்டுள்ளது. முதலில் வட்டம் மற்றும் இரு தொடுகோடுகள் P A, P B காட்டும் உதவிப் படம் வரைக.","stepNum":1,"badge":"📌 படி 1: உதவிப் படம் \u0026 கொடுக்கப்பட்டவை (r = 3, OP = 5 செ.மீ)","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"180\" viewBox=\"0 0 320 180\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"18\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\"\u003eஉதவிப் படம் (Rough Diagram)\u003c/text\u003e\u003ccircle cx=\"105\" cy=\"100\" r=\"52\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.4\"/\u003e\u003cline x1=\"105\" y1=\"100\" x2=\"240\" y2=\"100\" stroke=\"#475569\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/\u003e\u003cline x1=\"105\" y1=\"100\" x2=\"136\" y2=\"58\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"240\" y1=\"100\" x2=\"136\" y2=\"58\" stroke=\"#16a34a\" stroke-width=\"2.4\"/\u003e\u003cline x1=\"240\" y1=\"100\" x2=\"136\" y2=\"142\" stroke=\"#16a34a\" stroke-width=\"2.4\"/\u003e\u003ccircle cx=\"105\" cy=\"100\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"92\" y=\"104\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"240\" cy=\"100\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"246\" y=\"104\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003ctext x=\"132\" y=\"49\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u003c/text\u003e\u003ctext x=\"132\" y=\"158\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eB\u003c/text\u003e\u003ctext x=\"95\" y=\"76\" font-size=\"10\" font-weight=\"800\" fill=\"#0284c7\"\u003e3 செ.மீ\u003c/text\u003e\u003ctext x=\"168\" y=\"95\" font-size=\"10\" font-weight=\"800\" fill=\"#475569\"\u003e5 செ.மீ\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eகொடுக்கப்பட்டவை:\u003c/b\u003e ஆரம் \u003cb\u003er = 3 செ.மீ\u003c/b\u003e; மையத்திலிருந்து வெளிப்புள்ளி தொலைவு \u003cb\u003eOP = 5 செ.மீ\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e• முதலில் மையம் O, வட்டம் மற்றும் இரு தொடுகோடுகள் PA, PB காட்டும் \u003cb\u003eஉதவிப் படம்\u003c/b\u003e வரைக.\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 1. We are given a circle of radius 3 cm and a point P at a distance of 5 cm from centre O. First draw a rough diagram showing the circle, external point P, and the two tangents P A and P B.","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"180\" viewBox=\"0 0 320 180\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"18\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\"\u003eRough Diagram (r = 3 cm, OP = 5 cm)\u003c/text\u003e\u003ccircle cx=\"105\" cy=\"100\" r=\"52\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.4\"/\u003e\u003cline x1=\"105\" y1=\"100\" x2=\"240\" y2=\"100\" stroke=\"#475569\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/\u003e\u003cline x1=\"105\" y1=\"100\" x2=\"136\" y2=\"58\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"240\" y1=\"100\" x2=\"136\" y2=\"58\" stroke=\"#16a34a\" stroke-width=\"2.4\"/\u003e\u003cline x1=\"240\" y1=\"100\" x2=\"136\" y2=\"142\" stroke=\"#16a34a\" stroke-width=\"2.4\"/\u003e\u003ccircle cx=\"105\" cy=\"100\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"92\" y=\"104\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"240\" cy=\"100\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"246\" y=\"104\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003ctext x=\"132\" y=\"49\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u003c/text\u003e\u003ctext x=\"132\" y=\"158\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\"\u003eB\u003c/text\u003e\u003ctext x=\"95\" y=\"76\" font-size=\"10\" font-weight=\"800\" fill=\"#0284c7\"\u003e3 cm\u003c/text\u003e\u003ctext x=\"168\" y=\"95\" font-size=\"10\" font-weight=\"800\" fill=\"#475569\"\u003e5 cm\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eGiven:\u003c/b\u003e Radius \u003cb\u003er = 3 cm\u003c/b\u003e; distance of external point \u003cb\u003eOP = 5 cm\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e• First sketch the \u003cb\u003eRough Diagram\u003c/b\u003e showing circle with centre O, point P, and two tangents PA, PB.\u003c/div\u003e\u003c/div\u003e","badgeEn":"📌 Step 1: Rough Diagram \u0026 Given (r = 3 cm, OP = 5 cm)"},{"audioScriptTa":"படி 2. உண்மைப் படத்தில் O-வை மையமாகக் கொண்டு 3 சென்டிமீட்டர் ஆரமுள்ள வட்டம் வரைக. அடுத்து O-லிருந்து 5 சென்டிமீட்டர் தொலைவில் வெளிப்புள்ளி P-ஐக் குறித்து O P-ஐ இணைக்கவும்.","stepNum":2,"badge":"⭕ படி 2: 3 செ.மீ வட்டம் \u0026 OP = 5 செ.மீ வரைதல்","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"225\" viewBox=\"0 0 330 250\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"165\" y=\"18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eபடி 2: r = 3 செ.மீ வட்டம் \u0026amp; OP = 5 செ.மீ\u003c/text\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"90\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"260\" y2=\"125\" stroke=\"#0f172a\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"55\" y2=\"54\" stroke=\"#0284c7\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"142\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"260\" cy=\"125\" r=\"4\" fill=\"#dc2626\"/\u003e\u003ctext x=\"267\" y=\"129\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003ctext x=\"68\" y=\"98\" font-size=\"11\" font-weight=\"800\" fill=\"#0284c7\"\u003e3 செ.மீ\u003c/text\u003e\u003ctext x=\"205\" y=\"118\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\"\u003eOP = 5 செ.மீ\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e1. \u003cb\u003eO\u003c/b\u003e-வை மையமாகக் கொண்டு காம்பஸால் \u003cb\u003er = 3 செ.மீ\u003c/b\u003e ஆரமுள்ள வட்டம் வரைக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e2. மையம் O-லிருந்து \u003cb\u003e5 செ.மீ\u003c/b\u003e தொலைவில் வெளிப்புள்ளி \u003cb\u003eP\u003c/b\u003e-ஐக் குறித்து \u003cb\u003eOP\u003c/b\u003e-ஐ இணைக்க.\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 2. Now start the fair diagram: take O as centre and with radius 3 cm draw a circle. Then mark an external point P at a distance of 5 cm from O and join O P.","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"225\" viewBox=\"0 0 330 250\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"165\" y=\"18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eStep 2: Draw Circle (r = 3 cm) \u0026amp; Join OP = 5 cm\u003c/text\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"90\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"260\" y2=\"125\" stroke=\"#0f172a\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"55\" y2=\"54\" stroke=\"#0284c7\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"4\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"142\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"260\" cy=\"125\" r=\"4\" fill=\"#dc2626\"/\u003e\u003ctext x=\"267\" y=\"129\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003ctext x=\"68\" y=\"98\" font-size=\"11\" font-weight=\"800\" fill=\"#0284c7\"\u003e3 cm\u003c/text\u003e\u003ctext x=\"205\" y=\"118\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\"\u003eOP = 5 cm\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e1. Take point \u003cb\u003eO\u003c/b\u003e as centre and draw a circle of radius \u003cb\u003e3 cm\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e2. Mark point \u003cb\u003eP\u003c/b\u003e outside the circle at a distance of \u003cb\u003e5 cm\u003c/b\u003e from O and join \u003cb\u003eOP\u003c/b\u003e.\u003c/div\u003e\u003c/div\u003e","badgeEn":"⭕ Step 2: Draw Circle (r = 3 cm) \u0026 Join OP = 5 cm"},{"audioScriptTa":"படி 3. O P-க்கு மையக்குத்துக்கோடு வரைவோம்! காம்பஸில் O P-ன் பாதிக்கு மேல் அளவு எடுத்து, O மற்றும் P-லிருந்து மேலேயும் கீழேயும் வெட்டும் விற்கள் வரைந்து இணைத்தால் நடுப்புள்ளி M கிடைக்கும்.","stepNum":3,"badge":"📐 படி 3: OP-க்கு மையக்குத்துக்கோடு வரைந்து நடுப்புள்ளி M காணல்","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"225\" viewBox=\"0 0 330 250\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"165\" y=\"18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eபடி 3: OP-ன் மையக்குத்துக்கோடு \u0026amp; நடுப்புள்ளி M\u003c/text\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"90\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"260\" y2=\"125\" stroke=\"#0f172a\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"185\" y1=\"34\" x2=\"185\" y2=\"216\" stroke=\"#7c3aed\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/\u003e\u003cpath d=\"M 173,46 Q 185,40 197,46\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 173,38 Q 185,44 197,38\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 173,204 Q 185,210 197,204\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 173,212 Q 185,206 197,212\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003crect x=\"185\" y=\"115\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"4\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"170\" y=\"142\" font-size=\"13\" font-weight=\"800\" fill=\"#6d28d9\"\u003eM\u003c/text\u003e\u003ccircle cx=\"260\" cy=\"125\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"267\" y=\"129\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e3. காம்பஸில் OP-ன் \u003cb\u003eபாதிக்கு மேல்\u003c/b\u003e அளவு எடுத்து, O-லிருந்தும் P-லிருந்தும் மேலேயும் கீழேயும் வெட்டும் விற்கள் வரைக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e4. அவ்விரு வெட்டுப்புள்ளிகளை இணைக்க, OP-ன் \u003cb\u003eமையக்குத்துக்கோடு\u003c/b\u003e நடுப்புள்ளி \u003cb\u003eM\u003c/b\u003e-ல் வெட்டும்.\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 3. Draw the perpendicular bisector of O P! Take more than half of O P in your compass, keep at O and cut arcs above and below, then keep at P and cross both arcs. Join the two points to locate the exact midpoint M.","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"225\" viewBox=\"0 0 330 250\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"165\" y=\"18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eStep 3: Perpendicular Bisector of OP at Midpoint M\u003c/text\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"90\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"260\" y2=\"125\" stroke=\"#0f172a\" stroke-width=\"2.2\"/\u003e\u003cline x1=\"185\" y1=\"34\" x2=\"185\" y2=\"216\" stroke=\"#7c3aed\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/\u003e\u003cpath d=\"M 173,46 Q 185,40 197,46\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 173,38 Q 185,44 197,38\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 173,204 Q 185,210 197,204\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003cpath d=\"M 173,212 Q 185,206 197,212\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2\"/\u003e\u003crect x=\"185\" y=\"115\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"4\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"170\" y=\"142\" font-size=\"13\" font-weight=\"800\" fill=\"#6d28d9\"\u003eM\u003c/text\u003e\u003ccircle cx=\"260\" cy=\"125\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"267\" y=\"129\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e3. Open compass to \u003cb\u003emore than half of OP\u003c/b\u003e; from O and P draw crossing arcs above and below OP.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e4. Join those two intersection points to get the \u003cb\u003eperpendicular bisector\u003c/b\u003e cutting OP at midpoint \u003cb\u003eM\u003c/b\u003e.\u003c/div\u003e\u003c/div\u003e","badgeEn":"📐 Step 3: Perpendicular Bisector of OP (Find Midpoint M)"},{"audioScriptTa":"படி 4. M-ஐ மையமாகவும் M O அல்லது M P-ஐ ஆரமாகவும் கொண்டு இரண்டாவது வட்டம் வரைக. அது முதல் வட்டத்தை வெட்டும் புள்ளிகளை A மற்றும் B எனக் குறிக்கவும். அரைவட்டத்தில் அமையும் கோணம் 90 டிகிரி!","stepNum":4,"badge":"🔵 படி 4: M மையம் MO ஆர வட்டம் \u0026 வெட்டும் புள்ளிகள் A, B","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"225\" viewBox=\"0 0 330 250\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"165\" y=\"18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eபடி 4: M மைய வட்டம் \u0026amp; வெட்டும் புள்ளிகள் A, B\u003c/text\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"90\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"75\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2.2\" stroke-dasharray=\"6,4\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"260\" y2=\"125\" stroke=\"#0f172a\" stroke-width=\"2\"/\u003e\u003cline x1=\"185\" y1=\"36\" x2=\"185\" y2=\"214\" stroke=\"#7c3aed\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"3.5\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"176\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#6d28d9\"\u003eM\u003c/text\u003e\u003ccircle cx=\"260\" cy=\"125\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"267\" y=\"129\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003ccircle cx=\"164\" cy=\"53\" r=\"4.5\" fill=\"#16a34a\"/\u003e\u003ctext x=\"162\" y=\"44\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u003c/text\u003e\u003ccircle cx=\"164\" cy=\"197\" r=\"4.5\" fill=\"#16a34a\"/\u003e\u003ctext x=\"162\" y=\"214\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eB\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e5. \u003cb\u003eM\u003c/b\u003e-ஐ மையமாகவும் \u003cb\u003eMO\u003c/b\u003e (அல்லது MP)-ஐ ஆரமாகவும் கொண்டு இரண்டாவது வட்டம் வரைக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e6. அது முதல் வட்டத்தை வெட்டும் புள்ளிகளை \u003cb\u003eA\u003c/b\u003e மற்றும் \u003cb\u003eB\u003c/b\u003e எனக் குறிக்க. (அரைவட்டக் கோணம் 90°!)\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 4. With M as centre and M O or M P as radius, draw the second circle cutting the first circle at points A and B. Since angle in a semicircle is 90 degrees, angle O A P and angle O B P will automatically be right angles!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"225\" viewBox=\"0 0 330 250\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"165\" y=\"18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#0f172a\"\u003eStep 4: Second Circle (Centre M, Radius MO) Cuts at A, B\u003c/text\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"90\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"75\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2.2\" stroke-dasharray=\"6,4\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"260\" y2=\"125\" stroke=\"#0f172a\" stroke-width=\"2\"/\u003e\u003cline x1=\"185\" y1=\"36\" x2=\"185\" y2=\"214\" stroke=\"#7c3aed\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"3.5\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"176\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#6d28d9\"\u003eM\u003c/text\u003e\u003ccircle cx=\"260\" cy=\"125\" r=\"3.5\" fill=\"#dc2626\"/\u003e\u003ctext x=\"267\" y=\"129\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003ccircle cx=\"164\" cy=\"53\" r=\"4.5\" fill=\"#16a34a\"/\u003e\u003ctext x=\"162\" y=\"44\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u003c/text\u003e\u003ccircle cx=\"164\" cy=\"197\" r=\"4.5\" fill=\"#16a34a\"/\u003e\u003ctext x=\"162\" y=\"214\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eB\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e5. With \u003cb\u003eM\u003c/b\u003e as centre and \u003cb\u003eMO = MP\u003c/b\u003e as radius, draw the second circle passing through O and P.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e6. Mark the two intersection points on the first circle as \u003cb\u003eA\u003c/b\u003e and \u003cb\u003eB\u003c/b\u003e. (Angle in a semicircle is 90°!)\u003c/div\u003e\u003c/div\u003e","badgeEn":"🔵 Step 4: Draw Circle with Centre M, Radius MO to Cut at A, B"},{"audioScriptTa":"படி 5. இறுதியாக P-லிருந்து A மற்றும் B-ஐ இணைத்தால் தேவையான தொடுகோடுகள் P A, P B கிடைக்கும்! ஸ்கேலால் அளந்தால் இரண்டும் 4 சென்டிமீட்டர் இருக்கும். பிதாகரஸ் தேற்றப்படி ரூட் 5 ஸ்கொயர் கழித்தல் 3 ஸ்கொயர் சமம் 4 சென்டிமீட்டர் எனச் சரிபார்க்கப்பட்டது!","stepNum":5,"badge":"⭐ படி 5: தொடுகோடுகள் PA, PB இணைத்து அளத்தல் (4 செ.மீ) \u0026 சரிபார்ப்பு","chalkHtml":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"225\" viewBox=\"0 0 330 250\" style=\"background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"165\" y=\"18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#15803d\"\u003eநிறைவுப் படம்: தொடுகோடுகள் PA = PB = 4 செ.மீ\u003c/text\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"90\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"75\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"1.6\" stroke-dasharray=\"5,4\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"260\" y2=\"125\" stroke=\"#475569\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"164\" y2=\"53\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"164\" y2=\"197\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"260\" y1=\"125\" x2=\"164\" y2=\"53\" stroke=\"#16a34a\" stroke-width=\"2.8\"/\u003e\u003cline x1=\"260\" y1=\"125\" x2=\"164\" y2=\"197\" stroke=\"#16a34a\" stroke-width=\"2.8\"/\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"180\" y=\"140\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eM\u003c/text\u003e\u003ccircle cx=\"260\" cy=\"125\" r=\"4\" fill=\"#dc2626\"/\u003e\u003ctext x=\"267\" y=\"129\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003ccircle cx=\"164\" cy=\"53\" r=\"4\" fill=\"#16a34a\"/\u003e\u003ctext x=\"162\" y=\"44\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u003c/text\u003e\u003ccircle cx=\"164\" cy=\"197\" r=\"4\" fill=\"#16a34a\"/\u003e\u003ctext x=\"162\" y=\"214\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eB\u003c/text\u003e\u003ctext x=\"115\" y=\"85\" font-size=\"10.5\" font-weight=\"800\" fill=\"#0284c7\"\u003e3 செ.மீ\u003c/text\u003e\u003ctext x=\"216\" y=\"82\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\"\u003e4 செ.மீ\u003c/text\u003e\u003ctext x=\"216\" y=\"178\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\"\u003e4 செ.மீ\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003e7. \u003cb\u003ePA\u003c/b\u003e மற்றும் \u003cb\u003ePB\u003c/b\u003e-ஐ இணைத்து ஸ்கேலால் அளக்க: \u003cb\u003ePA = PB = 4 செ.மீ\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003eசரிபார்ப்பு: PA = √(OP² − OA²) = √(5² − 3²) = √16 = \u003cb\u003e4 செ.மீ\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\"\u003eதொடுகோடு நீளம்: PA = PB = 4 செ.மீ\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 5. Finally, join P to A and P to B—these are your required tangents! Measure with a scale: both P A and P B equal 4 cm. Verify by Pythagoras: square root of 5 squared minus 3 squared equals 4 cm! Well done, children! You can do maths. Believe in yourself!","chalkHtmlEn":"\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"225\" viewBox=\"0 0 330 250\" style=\"background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"165\" y=\"18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#15803d\"\u003eFinal Construction: Tangents PA = PB = 4 cm\u003c/text\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"90\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"75\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"1.6\" stroke-dasharray=\"5,4\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"260\" y2=\"125\" stroke=\"#475569\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"164\" y2=\"53\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"110\" y1=\"125\" x2=\"164\" y2=\"197\" stroke=\"#0284c7\" stroke-width=\"1.8\"/\u003e\u003cline x1=\"260\" y1=\"125\" x2=\"164\" y2=\"53\" stroke=\"#16a34a\" stroke-width=\"2.8\"/\u003e\u003cline x1=\"260\" y1=\"125\" x2=\"164\" y2=\"197\" stroke=\"#16a34a\" stroke-width=\"2.8\"/\u003e\u003ccircle cx=\"110\" cy=\"125\" r=\"3.5\" fill=\"#1e40af\"/\u003e\u003ctext x=\"96\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#1e40af\"\u003eO\u003c/text\u003e\u003ccircle cx=\"185\" cy=\"125\" r=\"3\" fill=\"#7c3aed\"/\u003e\u003ctext x=\"180\" y=\"140\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\"\u003eM\u003c/text\u003e\u003ccircle cx=\"260\" cy=\"125\" r=\"4\" fill=\"#dc2626\"/\u003e\u003ctext x=\"267\" y=\"129\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\"\u003eP\u003c/text\u003e\u003ccircle cx=\"164\" cy=\"53\" r=\"4\" fill=\"#16a34a\"/\u003e\u003ctext x=\"162\" y=\"44\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u003c/text\u003e\u003ccircle cx=\"164\" cy=\"197\" r=\"4\" fill=\"#16a34a\"/\u003e\u003ctext x=\"162\" y=\"214\" font-size=\"13\" font-weight=\"800\" fill=\"#15803d\"\u003eB\u003c/text\u003e\u003ctext x=\"115\" y=\"85\" font-size=\"10.5\" font-weight=\"800\" fill=\"#0284c7\"\u003e3 cm\u003c/text\u003e\u003ctext x=\"216\" y=\"82\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\"\u003e4 cm\u003c/text\u003e\u003ctext x=\"216\" y=\"178\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\"\u003e4 cm\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003e7. Join \u003cb\u003ePA\u003c/b\u003e and \u003cb\u003ePB\u003c/b\u003e; measuring with a scale gives \u003cb\u003ePA = PB = 4 cm\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003eVerify: PA = √(OP² − OA²) = √(5² − 3²) = √16 = \u003cb\u003e4 cm\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:17px; margin-top:8px;\"\u003eTangent Lengths: PA = PB = 4 cm (Verified)\u003c/div\u003e\u003c/div\u003e","badgeEn":"⭐ Step 5: Join Tangents PA, PB, Measure (4 cm) \u0026 Verify"}]},
          audioScript: "Let us construct a pair of tangents to a circle of radius 3 cm from a point 5 cm away from its centre, and measure their lengths. First draw a rough diagram. In the fair diagram, take O as centre and draw a circle of radius 3 cm, then join O P equals 5 cm. Draw the perpendicular bisector of O P to find midpoint M. With M as centre and M O as radius, draw a second circle cutting the first circle at A and B. Join P A and P B, measure with a scale to get 4 cm, and verify by Pythagoras Theorem! You can do maths. Believe in yourself!",
          type: "8m",
          mark: "8 Marks",
          is8Mark: true,
          examYear: "2024",
          examTag: "Public Exam (Q.43)",
          isImportant: true,
          q: "Draw a circle of radius 3 cm. From a point 5 cm away from its centre, construct the pair of tangents to the circle and measure their lengths.",
          ans: `<div style="line-height:1.8;">
            <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin:10px 0 14px;">
              <svg width="320" height="180" viewBox="0 0 320 180" style="background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;"><text x="160" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Rough Diagram (r = 3 cm, OP = 5 cm)</text><circle cx="105" cy="100" r="52" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/><line x1="105" y1="100" x2="240" y2="100" stroke="#475569" stroke-width="1.8" stroke-dasharray="4,3"/><line x1="105" y1="100" x2="136" y2="58" stroke="#0284c7" stroke-width="1.8"/><line x1="240" y1="100" x2="136" y2="58" stroke="#16a34a" stroke-width="2.4"/><line x1="240" y1="100" x2="136" y2="142" stroke="#16a34a" stroke-width="2.4"/><circle cx="105" cy="100" r="3.5" fill="#1e40af"/><text x="92" y="104" font-size="12" font-weight="800" fill="#1e40af">O</text><circle cx="240" cy="100" r="3.5" fill="#dc2626"/><text x="246" y="104" font-size="12" font-weight="800" fill="#dc2626">P</text><text x="132" y="49" font-size="12" font-weight="800" fill="#15803d">A</text><text x="132" y="158" font-size="12" font-weight="800" fill="#15803d">B</text><text x="95" y="76" font-size="10" font-weight="800" fill="#0284c7">3 cm</text><text x="168" y="95" font-size="10" font-weight="800" fill="#475569">5 cm</text></svg>
              <svg width="320" height="225" viewBox="0 0 330 250" style="background:#ffffff; border:2px solid #16a34a; border-radius:10px; max-width:100%; height:auto;"><text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">Final Construction: Tangents PA = PB = 4 cm</text><circle cx="110" cy="125" r="90" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="185" cy="125" r="75" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="110" y1="125" x2="260" y2="125" stroke="#475569" stroke-width="1.8"/><line x1="110" y1="125" x2="164" y2="53" stroke="#0284c7" stroke-width="1.8"/><line x1="110" y1="125" x2="164" y2="197" stroke="#0284c7" stroke-width="1.8"/><line x1="260" y1="125" x2="164" y2="53" stroke="#16a34a" stroke-width="2.8"/><line x1="260" y1="125" x2="164" y2="197" stroke="#16a34a" stroke-width="2.8"/><circle cx="110" cy="125" r="3.5" fill="#1e40af"/><text x="96" y="142" font-size="12" font-weight="800" fill="#1e40af">O</text><circle cx="185" cy="125" r="3" fill="#7c3aed"/><text x="180" y="140" font-size="11" font-weight="800" fill="#6d28d9">M</text><circle cx="260" cy="125" r="4" fill="#dc2626"/><text x="267" y="129" font-size="13" font-weight="800" fill="#dc2626">P</text><circle cx="164" cy="53" r="4" fill="#16a34a"/><text x="162" y="44" font-size="13" font-weight="800" fill="#15803d">A</text><circle cx="164" cy="197" r="4" fill="#16a34a"/><text x="162" y="214" font-size="13" font-weight="800" fill="#15803d">B</text><text x="115" y="85" font-size="10.5" font-weight="800" fill="#0284c7">3 cm</text><text x="216" y="82" font-size="11" font-weight="800" fill="#15803d">4 cm</text><text x="216" y="178" font-size="11" font-weight="800" fill="#15803d">4 cm</text></svg>
            </div>
            <b>Given:</b><br>
            Radius r = 3 cm; Distance OP = d = 5 cm.<br><br>
            <b>Step 1: Rough Diagram:</b><br>
            Draw a circle with center O, mark external point P at 5 cm, draw tangents PA and PB.<br><br>
            <b>Step 2: Steps of Construction:</b><br>
            1. With 'O' as center, draw a <b>circle of radius 3 cm</b>.<br>
            2. Mark point <b>P</b> at 5 cm from O and join <b>OP = 5 cm</b>.<br>
            3. Draw the perpendicular bisector of OP to find its midpoint <b>M</b>.<br>
            4. With 'M' as center and <b>MO = MP</b> as radius, draw another circle.<br>
            5. Let this circle intersect the given circle at points <b>A</b> and <b>B</b>.<br>
            6. Join <b>PA</b> and <b>PB</b>. Measure their lengths using a scale: <b>PA = PB = 4 cm</b>.<br><br>
            <b>Step 3: Verification (Calculation):</b><br>
            In right triangle ΔOAP (by Pythagoras theorem):<br>
            PA = √(OP² - OA²) = √(5² - 3²) = √(25 - 9) = √16 = <b>4 cm</b>.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Measured length of tangents: PA = PB = 4 cm (verified).
            </div>
          </div>`,
          explanation: "Constructed pair of tangents PA and PB from external point P = 5 cm to 3 cm radius circle. Tangent length = 4 cm."
        }
      ]
    },

    // -------------------------------------------------------------
    // Additional Practice Questions (In-Text)
    // -------------------------------------------------------------
    {
      id: "sec_math_em_u4_add_practice",
      title: "Additional Practice Questions (In-Text)",
      author: "Unit 4: Geometry - Extra Exam Practice",
      questions: [
        {
          id: "m_em_u4_add_q1",
          blackboard: {"title":"வடிவொத்த முக்கோணப் பரப்பளவு • 9 : 25","engTitle":"Area Ratio of Similar Triangles • 9 : 25","steps":[{"stepNum":1,"badge":"📌 படி 1: சூத்திரம் & ஏன் வர்க்கம் செய்கிறோம்?","badgeEn":"📌 Step 1: Formula & Why Square the Side Ratio?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• ஒத்த பக்கங்களின் விகிதம் s₁ : s₂ = <b>3 : 5</b></div><div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\"><b>தேற்றம்:</b> பரப்பு(Δ₁) / பரப்பு(Δ₂) = (s₁ / s₂)²</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் வர்க்கம்?</b> பரப்பளவு = ½ × அடிப்பக்கம் × உயரம்; அடிப்பக்கமும் உயரமும் 3:5 விகிதத்தில் மாறுவதால் (3/5)² ஆகிறது!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Ratio of corresponding sides s₁ : s₂ = <b>3 : 5</b></div><div class=\"bb-line\" style=\"color:#fde047; margin-top:4px;\"><b>Theorem:</b> Area(Δ₁) / Area(Δ₂) = (s₁ / s₂)²</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Square It?</b> Area = ½ × base × height (2 dimensions), so both base and height scale by 3/5, giving (3/5)²!</div></div>","audioScriptEn":"Step 1. We are given side ratio 3 to 5 and asked for the area ratio. Why do we square the side ratio? Because area depends on two lengths, base and height, and both scale by 3 by 5 in similar triangles!","audioScriptTa":"படி 1. ஒத்த பக்கங்களின் விகிதம் 3 க்கு 5 எனக் கொடுக்கப்பட்டு பரப்பளவு விகிதம் கேட்கப்பட்டுள்ளது. இங்கே ஏன் பக்க விகிதத்தை வர்க்கம் செய்கிறோம்? ஏனெனில் பரப்பளவு என்பது அடிப்பக்கம் மற்றும் உயரம் ஆகிய இரு அளவுகளைப் பொறுத்தது!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 9 : 25","badgeEn":"⭐ Step 2: Calculate Area Ratio = 9 : 25","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">பரப்பு(Δ₁) / பரப்பு(Δ₂) = (3 / 5)² = 3² / 5² = <b>9 / 25</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: பரப்பளவுகளின் விகிதம் = 9 : 25</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Area(Δ₁) / Area(Δ₂) = (3 / 5)² = 3² / 5² = <b>9 / 25</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Ratio of Areas = 9 : 25</div></div>","audioScriptEn":"Step 2. Squaring 3 by 5 gives 9 by 25. Therefore, the ratio of their areas is 9 to 25! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. 3 கீழ் 5-ஐ வர்க்கப்படுத்தினால் 9 கீழ் 25 கிடைக்கும். எனவே அவற்றின் பரப்பளவுகளின் விகிதம் 9 க்கு 25 ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Two similar triangles have corresponding sides in the ratio 3 to 5. Find the ratio of their areas. Which formula should we use and why? We use the Areas of Similar Triangles Theorem: Area 1 by Area 2 equals side 1 by side 2 whole squared! Why is it squared? Because area is two-dimensional—both base and height scale by 3 by 5! Substituting gives 3 by 5 whole squared, which equals 9 by 25. So the ratio of their areas is 9 to 25! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "2m",
          mark: "2 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "Two similar triangles have corresponding sides in the ratio 3 : 5. Find the ratio of their areas.",
          ans: `<div style="line-height:1.8;">
            <b>Theorem on Similar Triangles:</b><br>
            The ratio of the areas of two similar triangles is equal to the ratio of the squares of their corresponding sides.<br><br>
            <b>Given:</b><br>
            Ratio of corresponding sides = s₁ : s₂ = 3 : 5<br><br>
            <b>Calculation:</b><br>
            Area(Δ₁) / Area(Δ₂) = (s₁ / s₂)²<br>
            Area(Δ₁) / Area(Δ₂) = (3 / 5)² = <b>9 / 25</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Ratio of their areas = 9 : 25
            </div>
          </div>`,
        },
        {
          id: "m_em_u4_add_q2",
          blackboard: {"title":"ஆரம் & தொடுகோடு கோணம் • ∠OPT = 90°","engTitle":"Angle Between Radius & Tangent • 90°","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & தேற்றத் தேர்வு","badgeEn":"📐 Step 1: Diagram & Why Radius Length Doesn't Affect Angle","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"240\" height=\"150\" viewBox=\"0 0 240 150\" style=\"background:#ffffff; border-radius:8px;\"><circle cx=\"80\" cy=\"75\" r=\"50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"80\" cy=\"75\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"65\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">O</text><line x1=\"80\" y1=\"75\" x2=\"130\" y2=\"75\" stroke=\"#16a34a\" stroke-width=\"2.5\" /><text x=\"92\" y=\"68\" font-size=\"11\" font-weight=\"700\" fill=\"#166534\">r = 7 cm</text><circle cx=\"130\" cy=\"75\" r=\"3.5\" fill=\"#dc2626\" /><text x=\"135\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">P</text><line x1=\"130\" y1=\"20\" x2=\"130\" y2=\"130\" stroke=\"#7c3aed\" stroke-width=\"2.5\" /><text x=\"138\" y=\"30\" font-size=\"13\" font-weight=\"700\" fill=\"#7c3aed\">T</text><rect x=\"120\" y=\"65\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"145\" y=\"100\" font-size=\"12\" font-weight=\"700\" fill=\"#dc2626\">90°</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் இந்தத் தேற்றம்?</b> வட்டத்தின் ஆரம் எவ்வளவாக (7 செ.மீ) இருந்தாலும், தொடுபுள்ளியில் ஆரம் எப்போதும் தொடுகோட்டிற்கு <b>செங்குத்து</b> ஆகும்!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"240\" height=\"150\" viewBox=\"0 0 240 150\" style=\"background:#ffffff; border-radius:8px;\"><circle cx=\"80\" cy=\"75\" r=\"50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"80\" cy=\"75\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"65\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">O</text><line x1=\"80\" y1=\"75\" x2=\"130\" y2=\"75\" stroke=\"#16a34a\" stroke-width=\"2.5\" /><text x=\"92\" y=\"68\" font-size=\"11\" font-weight=\"700\" fill=\"#166534\">r = 7 cm</text><circle cx=\"130\" cy=\"75\" r=\"3.5\" fill=\"#dc2626\" /><text x=\"135\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">P</text><line x1=\"130\" y1=\"20\" x2=\"130\" y2=\"130\" stroke=\"#7c3aed\" stroke-width=\"2.5\" /><text x=\"138\" y=\"30\" font-size=\"13\" font-weight=\"700\" fill=\"#7c3aed\">T</text><rect x=\"120\" y=\"65\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"145\" y=\"100\" font-size=\"12\" font-weight=\"700\" fill=\"#dc2626\">90°</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Key Concept:</b> Regardless of the radius (7 cm), the radius through the point of contact is ALWAYS perpendicular to the tangent!</div></div>","audioScriptEn":"Step 1. Look at the diagram. Notice 7 cm is given for the radius, yet it does not change the angle! Why? Because by the Tangent-Radius Theorem, any radius meeting a tangent at the point of contact P is perpendicular to it.","audioScriptTa":"படி 1. படத்தைக் கவனியுங்கள். ஆரம் 7 சென்டிமீட்டர் எனக் கொடுக்கப்பட்டிருந்தாலும் அது கோணத்தை மாற்றாது! ஏனெனில் தொடுபுள்ளி P-யில் ஆரம் எப்போதும் தொடுகோட்டிற்குச் செங்குத்தாகவே இருக்கும்."},{"stepNum":2,"badge":"⭐ படி 2: முடிவு ∠OPT = 90°","badgeEn":"⭐ Step 2: Final Answer ∠OPT = 90°","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">ஆரம் OP ⊥ தொடுகோடு PT</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: ∠OPT = 90°</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Radius OP ⊥ Tangent PT</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: ∠OPT = 90°</div></div>","audioScriptEn":"Step 2. Since O P is perpendicular to P T, the angle between them is 90 degrees! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. ஆரம் O P செங்குத்து தொடுகோடு P T என்பதால் அவற்றுக்கு இடைப்பட்ட கோணம் 90 டிகிரி ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "A tangent P T touches a circle at point P where radius O P is 7 cm. Find the angle between O P and P T. Notice we don't even need the number 7 cm to find the angle! Why? By the Tangent-Radius Perpendicularity Theorem, the tangent at any point of a circle is always perpendicular to the radius through the point of contact, regardless of the circle's radius! Therefore, angle O P T equals 90 degrees! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          diagramSvg: true,
          diagram: true,
          type: "2m",
          mark: "2 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "A tangent is drawn to a circle at point P. The radius OP is 7 cm. Find the angle between OP and the tangent line PT.",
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
                <text x="94" y="68" font-size="11" font-weight="700" fill="#166534">r = 7 cm</text>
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
            <b>Theorem:</b><br>
            The tangent at any point of a circle is perpendicular to the radius drawn through the point of contact.<br><br>
            <b>Conclusion:</b><br>
            Radius OP ⊥ Tangent PT<br>
            Therefore, ∠OPT = <b>90°</b>.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Angle between OP and the tangent line = 90°
            </div>
          </div>`,
        },
        {
          id: "m_em_u4_add_q3",
          blackboard: {"title":"கர்ணம் & பரப்பளவு • AC = 10 செ.மீ, பரப்பு = 24 செ.மீ²","engTitle":"Hypotenuse & Area • AC = 10 cm, Area = 24 cm²","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & பிதாகரஸ் தேற்றத்தால் AC காணுதல்","badgeEn":"📐 Step 1: Diagram & Find AC (Why Pythagoras?)","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"220\" height=\"150\" viewBox=\"0 0 220 150\" style=\"background:#ffffff; border-radius:8px;\"><polygon points=\"40,120 180,120 40,30\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><rect x=\"40\" y=\"106\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"25\" y=\"25\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">A</text><text x=\"20\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">B (90°)</text><text x=\"185\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">C</text><text x=\"10\" y=\"80\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">AB = 6 cm</text><text x=\"95\" y=\"138\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">BC = 8 cm</text><text x=\"115\" y=\"65\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">AC = 10 cm</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் பிதாகரஸ்?</b> ∠B = 90° என்பதால் இரு பக்கங்களிலிருந்து கர்ணம் AC காண AC² = AB² + BC² பயன்படுகிறது.</div><div class=\"bb-line\" style=\"margin-top:4px; color:#fde047;\">AC² = 6² + 8² = 36 + 64 = 100 ⇒ <b>AC = 10 செ.மீ</b></div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"220\" height=\"150\" viewBox=\"0 0 220 150\" style=\"background:#ffffff; border-radius:8px;\"><polygon points=\"40,120 180,120 40,30\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><rect x=\"40\" y=\"106\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"25\" y=\"25\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">A</text><text x=\"20\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">B (90°)</text><text x=\"185\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#1e40af\">C</text><text x=\"10\" y=\"80\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">AB = 6 cm</text><text x=\"95\" y=\"138\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">BC = 8 cm</text><text x=\"115\" y=\"65\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">AC = 10 cm</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Why Pythagoras?</b> Since ∠B = 90°, we find hypotenuse AC directly from the two legs: AC² = AB² + BC².</div><div class=\"bb-line\" style=\"margin-top:4px; color:#fde047;\">AC² = 6² + 8² = 36 + 64 = 100 ⇒ <b>AC = 10 cm</b></div></div>","audioScriptEn":"Step 1. Look at the right triangle diagram with angle B equals 90 degrees. To find the hypotenuse A C from legs 6 cm and 8 cm, we use Pythagoras Theorem: A C squared equals 6 squared plus 8 squared equals 36 plus 64 equals 100. Taking the square root gives A C equals 10 cm.","audioScriptTa":"படி 1. கோணம் B சமம் 90 டிகிரி கொண்ட செங்கோண முக்கோணப் படத்தைப் பாருங்கள். 6 மற்றும் 8 சென்டிமீட்டர் பக்கங்களிலிருந்து கர்ணம் A C காண பிதாகரஸ் தேற்றப்படி A C ஸ்கொயர் சமம் 6 ஸ்கொயர் கூட்டல் 8 ஸ்கொயர் சமம் 36 கூட்டல் 64 சமம் 100. எனவே A C சமம் 10 சென்டிமீட்டர்."},{"stepNum":2,"badge":"⭐ படி 2: பரப்பளவு (½ × b × h) & முடிவு","badgeEn":"⭐ Step 2: Area Formula (Why ½ × b × h?) & Result","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\" style=\"color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் ½ × அடிப்பக்கம் × உயரம்?</b> AB மற்றும் BC 90° செங்குத்தாக உள்ளதால் அவையே உயரமும் அடிப்பக்கமும் ஆகும்!</div><div class=\"bb-line\" style=\"margin-top:6px;\">பரப்பளவு = ½ × 8 × 6 = 4 × 6 = <b>24 செ.மீ²</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">AC = 10 செ.மீ | பரப்பளவு = 24 செ.மீ²</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\" style=\"color:#93c5fd; font-size:13.5px;\">💡 <b>Why ½ × base × height?</b> Because AB ⊥ BC at 90°, BC is the base and AB is already the exact perpendicular height!</div><div class=\"bb-line\" style=\"margin-top:6px;\">Area = ½ × 8 × 6 = 4 × 6 = <b>24 cm²</b></div><div class=\"bb-pill-magenta\" style=\"font-size:18px; margin-top:10px;\">AC = 10 cm | Area = 24 cm²</div></div>","audioScriptEn":"Step 2. Next, why is the area formula half base times height so easy here? Because angle B is 90 degrees, side B C is the base and side A B is already the exact perpendicular height! So Area equals half times 8 times 6, which equals 24 square cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. அடுத்து பரப்பளவு காண ஏன் அரை பெருக்கல் அடிப்பக்கம் பெருக்கல் உயரம் சூத்திரம் எளிதாகப் பொருந்துகிறது? ஏனெனில் கோணம் B சமம் 90 டிகிரி என்பதால் B C அடிப்பக்கமாகவும் A B நேரடிச் செங்குத்து உயரமாகவும் அமைகிறது! எனவே பரப்பளவு சமம் அரை பெருக்கல் 8 பெருக்கல் 6 சமம் 24 சதுர சென்டிமீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "In right triangle A B C with angle B equals 90 degrees, A B equals 6 cm and B C equals 8 cm. Find hypotenuse A C and the area of the triangle. Why do we pick two different formulas here? First, to find the missing third side A C opposite the 90 degree angle, we use Pythagoras Theorem: A C squared equals A B squared plus B C squared, giving 6 squared plus 8 squared equals 36 plus 64 equals 100, so A C equals 10 cm. Second, to find the area, we use half into base into height because A B and B C are already perpendicular at B! Half into 8 into 6 gives 24 square centimetres! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          diagramSvg: true,
          diagram: true,
          type: "5m",
          mark: "5 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "In a right-angled triangle ABC, ∠B = 90°, AB = 6 cm and BC = 8 cm. Find AC and the area of the triangle.",
          ans: `<div style="line-height:1.8;">
            <div style="text-align:center; margin:10px 0;">
              <svg width="220" height="150" viewBox="0 0 220 150" style="background:#ffffff; border:1px solid #e2e8f0; border-radius:8px;">
                <!-- Triangle ABC: B=(40,120), C=(180,120), A=(40,30) -->
                <polygon points="40,120 180,120 40,30" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
                <!-- Right angle symbol at B -->
                <rect x="40" y="106" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="1.5" />
                <!-- Labels -->
                <text x="25" y="25" font-size="13" font-weight="700" fill="#1e40af">A</text>
                <text x="20" y="132" font-size="13" font-weight="700" fill="#dc2626">B (90°)</text>
                <text x="185" y="132" font-size="13" font-weight="700" fill="#1e40af">C</text>
                <!-- Dimensions -->
                <text x="10" y="80" font-size="11" font-weight="700" fill="#1e40af">AB = 6 cm</text>
                <text x="95" y="138" font-size="11" font-weight="700" fill="#1e40af">BC = 8 cm</text>
                <text x="115" y="65" font-size="12" font-weight="800" fill="#15803d">AC = ?</text>
              </svg>
            </div>
            <b>Part 1: Find hypotenuse AC using Pythagoras Theorem:</b><br>
            In right ΔABC with ∠B = 90°:<br>
            AC² = AB² + BC²<br>
            AC² = 6² + 8²<br>
            AC² = 36 + 64 = 100<br>
            AC = √100 = <b>10 cm</b><br><br>
            <b>Part 2: Find the Area of the Triangle:</b><br>
            Area = (1 / 2) × base × height<br>
            Area = (1 / 2) × BC × AB<br>
            Area = (1 / 2) × 8 × 6 = 4 × 6 = <b>24 cm²</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Hypotenuse AC = 10 cm &nbsp;|&nbsp; Area of ΔABC = 24 cm²
            </div>
          </div>`,
        }        ,
        {
          id: "m_em_u4_add_q4",
          blackboard: {"title":"வடிவொத்த முக்கோணப் பரப்பளவு • 16 : 49","engTitle":"Area Ratio of Similar Triangles • 16 : 49","steps":[{"stepNum":1,"badge":"📌 படி 1: சூத்திரத் தேர்வு & காரணம்","badgeEn":"📌 Step 1: Choose Formula & Why It Works","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• பக்க விகிதம் s₁ : s₂ = <b>4 : 7</b></div><div class=\"bb-line\" style=\"color:#fde047;\"><b>சூத்திரம்:</b> பரப்பு(Δ₁) / பரப்பு(Δ₂) = (s₁ / s₂)²</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன்?</b> வடிவொத்த முக்கோணங்களில் அடிப்பக்கமும் உயரமும் 4:7 விகிதத்தில் உள்ளதால் பரப்பளவு (4/7)² விகிதத்தில் இருக்கும்!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Side ratio s₁ : s₂ = <b>4 : 7</b></div><div class=\"bb-line\" style=\"color:#fde047;\"><b>Formula:</b> Area(Δ₁) / Area(Δ₂) = (s₁ / s₂)²</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why?</b> Since both base and height scale by 4/7 in similar triangles, area scales by (4/7)²!</div></div>","audioScriptEn":"Step 1. The sides ratio is 4 to 7. To find the area ratio, we use the Similar Triangles Area Theorem: Area 1 by Area 2 equals side 1 by side 2 whole squared, because both base and height scale by 4 by 7.","audioScriptTa":"படி 1. பக்க விகிதம் 4 க்கு 7. பரப்பளவு விகிதம் காண வடிவொத்த முக்கோணப் பரப்பளவுத் தேற்றம் பரப்பு 1 கீழ் பரப்பு 2 சமம் பக்கம் 1 கீழ் பக்கம் 2 முழுவதின் வர்க்கம் பயன்படுத்துகிறோம்."},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 16 : 49","badgeEn":"⭐ Step 2: Calculate Area Ratio = 16 : 49","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">பரப்பு(Δ₁) / பரப்பு(Δ₂) = (4 / 7)² = 4² / 7² = <b>16 / 49</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: பரப்பளவுகளின் விகிதம் = 16 : 49</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Area(Δ₁) / Area(Δ₂) = (4 / 7)² = 4² / 7² = <b>16 / 49</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Ratio of Areas = 16 : 49</div></div>","audioScriptEn":"Step 2. Squaring 4 gives 16, and squaring 7 gives 49. Therefore, the ratio of their areas is 16 to 49! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. 4-ன் வர்க்கம் 16, 7-ன் வர்க்கம் 49. எனவே அவற்றின் பரப்பளவுகளின் விகிதம் 16 க்கு 49 ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "Two similar triangles have corresponding sides in the ratio 4 to 7. Find the ratio of their areas. Which formula do we use and why? We use Area 1 by Area 2 equals side 1 by side 2 whole squared, because in similar triangles, areas scale with the square of their corresponding linear sides! Substituting 4 by 7 and squaring both gives 16 by 49. Thus, the ratio of their areas is 16 to 49! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "2m",
          mark: "2 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "Two similar triangles have corresponding sides in the ratio 4 : 7. Find the ratio of their areas.",
          ans: `<div style="line-height:1.8;">
            <b>Theorem on Similar Triangles:</b><br>
            The ratio of the areas of two similar triangles is equal to the ratio of the squares of their corresponding sides.<br><br>
            <b>Given:</b><br>
            Ratio of corresponding sides = s₁ : s₂ = 4 : 7<br><br>
            <b>Calculation:</b><br>
            Area(Δ₁) / Area(Δ₂) = (s₁ / s₂)²<br>
            Area(Δ₁) / Area(Δ₂) = (4 / 7)² = <b>16 / 49</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Ratio of their areas = 16 : 49
            </div>
          </div>`,
        },
        {
          id: "m_em_u4_add_q5",
          blackboard: {"title":"கர்ணம் காணுதல் • c = 15 செ.மீ","engTitle":"Find Hypotenuse • c = 15 cm","steps":[{"stepNum":1,"badge":"📌 படி 1: தரவு & ஏன் பிதாகரஸ் தேற்றம்?","badgeEn":"📌 Step 1: Given & Why Pythagoras Theorem?","chalkHtml":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• செங்குத்துப் பக்கங்கள் a = <b>9 செ.மீ</b>, b = <b>12 செ.மீ</b> | கர்ணம் c = ?</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>ஏன் பிதாகரஸ் தேற்றம்?</b> 90° கோணத்தைத் தாங்கும் இரு செங்குத்துப் பக்கங்கள் கொடுக்கப்பட்டுள்ளதால் கர்ணம் காண c² = a² + b² பயன்படுகிறது!</div></div>","chalkHtmlEn":"<div class=\"bb-box-cyan\"><div class=\"bb-line\">• Perpendicular legs a = <b>9 cm</b>, b = <b>12 cm</b> | Hypotenuse c = ?</div><div class=\"bb-line\" style=\"margin-top:6px; color:#93c5fd; font-size:13.5px;\">💡 <b>Why Pythagoras Theorem?</b> Given the two perpendicular legs around 90°, c² = a² + b² directly computes the hypotenuse!</div></div>","audioScriptEn":"Step 1. The two perpendicular sides are a equals 9 cm and b equals 12 cm. Since they meet at 90 degrees and we want the hypotenuse c opposite the right angle, we apply Pythagoras Theorem: c squared equals a squared plus b squared.","audioScriptTa":"படி 1. இரு செங்குத்துப் பக்கங்கள் 9 சென்டிமீட்டர் மற்றும் 12 சென்டிமீட்டர். அவை 90 டிகிரியில் சந்திப்பதால் கர்ணம் c காண பிதாகரஸ் தேற்றம் c ஸ்கொயர் சமம் a ஸ்கொயர் கூட்டல் b ஸ்கொயர் பயன்படுத்துகிறோம்."},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை 15 செ.மீ","badgeEn":"⭐ Step 2: Calculate c = 15 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">c² = 9² + 12² = 81 + 144 = 225</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: கர்ணம் c = √225 = 15 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">c² = 9² + 12² = 81 + 144 = 225</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Hypotenuse c = √225 = 15 cm</div></div>","audioScriptEn":"Step 2. Calculate 9 squared plus 12 squared equals 81 plus 144 equals 225. Taking the square root of 225 gives 15 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. 9 ஸ்கொயர் கூட்டல் 12 ஸ்கொயர் சமம் 81 கூட்டல் 144 சமம் 225. ரூட் 225 சமம் 15 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "A right-angled triangle has perpendicular sides 9 cm and 12 cm. Find its hypotenuse. Why do we use Pythagoras Theorem here? Whenever the two perpendicular legs meeting at 90 degrees are given and we need the longest side opposite 90 degrees, Pythagoras Theorem c squared equals a squared plus b squared gives the exact hypotenuse! Substituting gives c squared equals 9 squared plus 12 squared, which is 81 plus 144 equals 225. Taking square root of 225 gives 15 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          type: "2m",
          mark: "2 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "A right-angled triangle has perpendicular sides 9 cm and 12 cm. Find its hypotenuse.",
          ans: `<div style="line-height:1.8;">
            <b>Given:</b><br>
            Let the perpendicular sides be a = 9 cm and b = 12 cm.<br>
            Hypotenuse = c<br><br>
            <b>Pythagoras Theorem:</b><br>
            c² = a² + b²<br>
            c² = 9² + 12²<br>
            c² = 81 + 144 = 225<br>
            c = √225 = <b>15 cm</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Hypotenuse = 15 cm
            </div>
          </div>`,
        },
        {
          id: "m_em_u4_add_q6",
          blackboard: {"title":"தேல்ஸ் தேற்றம் (முழுப் பக்கம்) • AE = 5 செ.மீ","engTitle":"Thales Theorem (Full-Side Form) • AE = 5 cm","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & ஏன் AD/AB = AE/AC வடிவம்?","badgeEn":"📐 Step 1: Diagram & Why Pick AD/AB = AE/AC?","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"200\" viewBox=\"0 0 340 220\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><polygon points=\"170,20 50,190 290,190\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><line x1=\"110\" y1=\"105\" x2=\"230\" y2=\"105\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><circle cx=\"170\" cy=\"20\" r=\"4\" fill=\"#1e40af\" /><text x=\"165\" y=\"14\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">A</text><circle cx=\"50\" cy=\"190\" r=\"4\" fill=\"#1e40af\" /><text x=\"35\" y=\"205\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">B</text><circle cx=\"290\" cy=\"190\" r=\"4\" fill=\"#1e40af\" /><text x=\"295\" y=\"205\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">C</text><circle cx=\"110\" cy=\"105\" r=\"4\" fill=\"#dc2626\" /><text x=\"90\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">D</text><circle cx=\"230\" cy=\"105\" r=\"4\" fill=\"#dc2626\" /><text x=\"240\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">E</text><text x=\"115\" y=\"60\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AD = 4</text><text x=\"55\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AB = 8</text><text x=\"205\" y=\"60\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\">AE = ?</text><text x=\"255\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AC = 10</text><text x=\"145\" y=\"125\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">DE ∥ BC</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் AD/AB = AE/AC?</b> இங்கே DB, EC கொடுக்கப்படாமல் முழு பக்கங்கள் AB = 8, AC = 10 கொடுக்கப்பட்டுள்ளன! எனவே தேல்ஸ் தேற்றத்தின் முழுப்பக்க வடிவம் நேரடியாகப் பொருந்தும்!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"200\" viewBox=\"0 0 340 220\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><polygon points=\"170,20 50,190 290,190\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><line x1=\"110\" y1=\"105\" x2=\"230\" y2=\"105\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><circle cx=\"170\" cy=\"20\" r=\"4\" fill=\"#1e40af\" /><text x=\"165\" y=\"14\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">A</text><circle cx=\"50\" cy=\"190\" r=\"4\" fill=\"#1e40af\" /><text x=\"35\" y=\"205\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">B</text><circle cx=\"290\" cy=\"190\" r=\"4\" fill=\"#1e40af\" /><text x=\"295\" y=\"205\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">C</text><circle cx=\"110\" cy=\"105\" r=\"4\" fill=\"#dc2626\" /><text x=\"90\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">D</text><circle cx=\"230\" cy=\"105\" r=\"4\" fill=\"#dc2626\" /><text x=\"240\" y=\"108\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">E</text><text x=\"115\" y=\"60\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AD = 4 cm</text><text x=\"55\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AB = 8 cm</text><text x=\"205\" y=\"60\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\">AE = ?</text><text x=\"255\" y=\"150\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">AC = 10 cm</text><text x=\"145\" y=\"125\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">DE ∥ BC</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Why Pick AD/AB = AE/AC?</b> Here the full sides AB = 8 cm and AC = 10 cm are given (not DB and EC), so the full-side corollary of Thales Theorem solves it in one step!</div></div>","audioScriptEn":"Step 1. Look at what is given: D E is parallel to B C, and we know full sides A B equals 8 and A C equals 10, along with A D equals 4. Why do we pick the formula A D by A B equals A E by A C instead of A D by D B? Because full sides A B and A C are given directly!","audioScriptTa":"படி 1. இங்கே D E இணை B C என்பதோடு முழு பக்கங்கள் A B சமம் 8 மற்றும் A C சமம் 10 கொடுக்கப்பட்டுள்ளன. எனவே A D கீழ் D B என்பதற்குப் பதிலாக முழுப்பக்க தேல்ஸ் தேற்ற வடிவமான A D கீழ் A B சமம் A E கீழ் A C-ஐத் தேர்ந்தெடுக்கிறோம்!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை AE = 5 செ.மீ","badgeEn":"⭐ Step 2: Solve for AE = 5 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / 8 = AE / 10 &nbsp;⇒&nbsp; 1 / 2 = AE / 10</div><div class=\"bb-line\">2 × AE = 10 &nbsp;⇒&nbsp; AE = 10 / 2 = <b>5 செ.மீ</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: AE = 5 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">4 / 8 = AE / 10 &nbsp;⇒&nbsp; 1 / 2 = AE / 10</div><div class=\"bb-line\">2 × AE = 10 &nbsp;⇒&nbsp; AE = 10 / 2 = <b>5 cm</b></div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: AE = 5 cm</div></div>","audioScriptEn":"Step 2. Substitute values: 4 by 8 equals A E by 10. Simplify 4 by 8 to 1 by 2. Cross multiplying gives 2 A E equals 10, so A E equals 5 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. மதிப்புகளைப் பிரதியிட 4 கீழ் 8 சமம் A E கீழ் 10. சுருக்கினால் 1 கீழ் 2 சமம் A E கீழ் 10. எனவே A E சமம் 10 கீழ் 2 சமம் 5 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "In triangle A B C, D E is parallel to B C. Given A B equals 8 cm, A D equals 4 cm, and A C equals 10 cm, find A E. Pay close attention to which form of Thales Theorem we pick and why! Here we are given the full sides A B and A C, NOT the lower parts D B and E C. So instead of A D by D B, we choose the corollary form: A D by A B equals A E by A C! That saves us extra subtraction! Substituting gives 4 by 8 equals A E by 10, which simplifies to 1 by 2 equals A E by 10. Cross multiplying gives A E equals 5 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          diagramSvg: true,
          diagram: true,
          type: "5m",
          mark: "5 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "In triangle ABC, D lies on AB and E lies on AC. If DE is parallel to BC, AB = 8 cm, AD = 4 cm and AC = 10 cm, find AE.",
          ans: `<div style="line-height:1.8;">
            <b>Given:</b><br>
            In ΔABC, DE ∥ BC.<br>
            AB = 8 cm, AD = 4 cm, AC = 10 cm<br><br>
            <b>Geometric Diagram:</b><br>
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
                <text x="120" y="60" font-size="11" font-weight="700" fill="#1d4ed8">AD = 4 cm</text>
                <text x="55" y="150" font-size="11" font-weight="700" fill="#1d4ed8">AB = 8 cm</text>
                <text x="205" y="60" font-size="11" font-weight="800" fill="#15803d">AE = 5 cm</text>
                <text x="260" y="150" font-size="11" font-weight="700" fill="#1d4ed8">AC = 10 cm</text>
                <text x="145" y="125" font-size="11" font-weight="700" fill="#b91c1c">DE ∥ BC</text>
              </svg>
            </div>
            <b>By Thales Theorem (Basic Proportionality Theorem):</b><br>
            AD / AB = AE / AC<br><br>
            <b>Substitute values:</b><br>
            4 / 8 = AE / 10<br>
            1 / 2 = AE / 10<br><br>
            <b>Cross multiplication:</b><br>
            2 × AE = 10<br>
            AE = 10 / 2 = <b>5 cm</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Length of AE = 5 cm
            </div>
          </div>`,
        },
        {
          id: "m_em_u4_add_q7",
          blackboard: {"title":"இரு தொடுகோடுகள் சமம் • PB = 8 செ.மீ","engTitle":"Two Tangents From External Point • PB = 8 cm","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & ஏன் PA = PB?","badgeEn":"📐 Step 1: Diagram & Why PA = PB?","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"200\" viewBox=\"0 0 340 220\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><circle cx=\"110\" cy=\"110\" r=\"55\" fill=\"#f8fafc\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"110\" cy=\"110\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"95\" y=\"115\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">O</text><circle cx=\"280\" cy=\"110\" r=\"4.5\" fill=\"#dc2626\" /><text x=\"290\" y=\"115\" font-size=\"14\" font-weight=\"800\" fill=\"#dc2626\">P</text><circle cx=\"145\" cy=\"68\" r=\"4\" fill=\"#16a34a\" /><text x=\"140\" y=\"60\" font-size=\"13\" font-weight=\"800\" fill=\"#16a34a\">A</text><circle cx=\"145\" cy=\"152\" r=\"4\" fill=\"#16a34a\" /><text x=\"140\" y=\"170\" font-size=\"13\" font-weight=\"800\" fill=\"#16a34a\">B</text><line x1=\"110\" y1=\"110\" x2=\"145\" y2=\"68\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><line x1=\"110\" y1=\"110\" x2=\"145\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><line x1=\"280\" y1=\"110\" x2=\"145\" y2=\"68\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><line x1=\"280\" y1=\"110\" x2=\"145\" y2=\"152\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><text x=\"205\" y=\"80\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">PA = 8</text><text x=\"205\" y=\"145\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">PB = 8</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>தேற்றம் & காரணம்:</b> ΔOAP மற்றும் ΔOBP இரண்டும் RHS விதிப்படி சர்வசமம் என்பதால், வெளிப்புள்ளி P-லிருந்து வரையப்படும் இரு தொடுகோடுகளும் எப்போதும் சமம் (<b>PA = PB</b>)!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"200\" viewBox=\"0 0 340 220\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><circle cx=\"110\" cy=\"110\" r=\"55\" fill=\"#f8fafc\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"110\" cy=\"110\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"95\" y=\"115\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">O</text><circle cx=\"280\" cy=\"110\" r=\"4.5\" fill=\"#dc2626\" /><text x=\"290\" y=\"115\" font-size=\"14\" font-weight=\"800\" fill=\"#dc2626\">P</text><circle cx=\"145\" cy=\"68\" r=\"4\" fill=\"#16a34a\" /><text x=\"140\" y=\"60\" font-size=\"13\" font-weight=\"800\" fill=\"#16a34a\">A</text><circle cx=\"145\" cy=\"152\" r=\"4\" fill=\"#16a34a\" /><text x=\"140\" y=\"170\" font-size=\"13\" font-weight=\"800\" fill=\"#16a34a\">B</text><line x1=\"110\" y1=\"110\" x2=\"145\" y2=\"68\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><line x1=\"110\" y1=\"110\" x2=\"145\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><line x1=\"280\" y1=\"110\" x2=\"145\" y2=\"68\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><line x1=\"280\" y1=\"110\" x2=\"145\" y2=\"152\" stroke=\"#dc2626\" stroke-width=\"2.5\" /><text x=\"205\" y=\"80\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">PA = 8 cm</text><text x=\"205\" y=\"145\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">PB = 8 cm</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Theorem & Why:</b> Because right triangles ΔOAP and ΔOBP are congruent by RHS, the two tangents from external point P are ALWAYS equal: <b>PA = PB</b>!</div></div>","audioScriptEn":"Step 1. Look at the diagram showing tangents P A and P B from external point P. Why are they always equal? Because joining O to A, B, and P creates two congruent right triangles by R H S congruence, so P B equals P A!","audioScriptTa":"படி 1. வெளிப்புள்ளி P-லிருந்து வரையப்பட்ட P A மற்றும் P B தொடுகோடுகளின் படத்தைப் பாருங்கள். இவை இரண்டும் ஏன் எப்போதும் சமம்? O A P மற்றும் O B P ஆகிய செங்கோண முக்கோணங்கள் R H S விதிப்படி சர்வசமமாக இருப்பதால் P B சமம் P A ஆகும்!"},{"stepNum":2,"badge":"⭐ படி 2: முடிவு PB = 8 செ.மீ","badgeEn":"⭐ Step 2: Final Result PB = 8 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">PA = 8 செ.மீ மற்றும் PA = PB என்பதால்:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: தொடுகோடு PB = 8 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">Since PA = PB and PA = 8 cm:</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Tangent PB = 8 cm</div></div>","audioScriptEn":"Step 2. Given P A equals 8 cm, we immediately get P B equals 8 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. P A சமம் 8 சென்டிமீட்டர் என்பதால் P B சமம் 8 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "From an external point P, two tangents P A and P B are drawn to a circle, with P A equals 8 cm. Find P B and state the theorem used. Which theorem applies and why? We use the Equal Tangents Theorem: the lengths of two tangents drawn from an external point to a circle are always equal, because triangles O A P and O B P are congruent by R H S! Therefore, P B equals P A equals 8 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          diagramSvg: true,
          diagram: true,
          type: "2m",
          mark: "2 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "From an external point P, two tangents PA and PB are drawn to a circle. If PA = 8 cm, find the length of PB. State the theorem used.",
          ans: `<div style="line-height:1.8;">
            <b>Given:</b><br>
            PA and PB are tangents drawn from external point P to a circle.<br>
            PA = 8 cm<br><br>
            <b>Geometric Diagram:</b><br>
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
                <text x="210" y="80" font-size="11" font-weight="800" fill="#b91c1c">PA = 8 cm</text>
                <text x="210" y="145" font-size="11" font-weight="800" fill="#b91c1c">PB = 8 cm</text>
                <!-- Theorem badge -->
                <rect x="25" y="15" width="125" height="28" rx="6" fill="#f0fdf4" stroke="#16a34a" />
                <text x="35" y="34" font-size="11" font-weight="800" fill="#15803d">Theorem: PA = PB</text>
              </svg>
            </div>
            <b>Theorem on Tangents from External Point:</b><br>
            The lengths of the two tangents drawn from an external point to a circle are equal.<br>
            <b>PA = PB</b><br><br>
            <b>Result:</b><br>
            PB = <b>8 cm</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Length of tangent PB = 8 cm
            </div>
          </div>`,
        },
        {
          id: "m_em_u4_add_q8",
          blackboard: {"title":"நிழல் வடிவொத்த விதி • மர உயரம் = 15 மீ","engTitle":"Shadow Similarity • Tree Height = 15 m","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & ஏன் AA வடிவொத்த விதி?","badgeEn":"📐 Step 1: Diagram & Why AA Similarity?","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"210\" viewBox=\"0 0 340 230\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><line x1=\"15\" y1=\"190\" x2=\"325\" y2=\"190\" stroke=\"#475569\" stroke-width=\"2\" /><circle cx=\"35\" cy=\"30\" r=\"12\" fill=\"#fbbf24\" stroke=\"#f59e0b\" stroke-width=\"2\" /><line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"3.5\" /><line x1=\"70\" y1=\"190\" x2=\"120\" y2=\"190\" stroke=\"#1d4ed8\" stroke-width=\"3\" /><line x1=\"70\" y1=\"125\" x2=\"120\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><text x=\"20\" y=\"155\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">6 m</text><text x=\"65\" y=\"208\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">4 m</text><line x1=\"195\" y1=\"190\" x2=\"195\" y2=\"25\" stroke=\"#16a34a\" stroke-width=\"4\" /><circle cx=\"195\" cy=\"25\" r=\"12\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" /><line x1=\"195\" y1=\"190\" x2=\"320\" y2=\"190\" stroke=\"#15803d\" stroke-width=\"3\" /><line x1=\"195\" y1=\"25\" x2=\"320\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><text x=\"135\" y=\"85\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">h = 15 m</text><text x=\"235\" y=\"208\" font-size=\"10\" font-weight=\"700\" fill=\"#166534\">10 m</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் வடிவொத்த முக்கோணங்கள்?</b> கம்பமும் மரமும் 90° செங்குத்து; 'அதே நேரத்தில்' சூரியக் கதிர்களின் கோணம் θ சமம் என்பதால் இரு முக்கோணங்களும் AA விதிப்படி வடிவொத்தவை!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"210\" viewBox=\"0 0 340 230\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><line x1=\"15\" y1=\"190\" x2=\"325\" y2=\"190\" stroke=\"#475569\" stroke-width=\"2\" /><circle cx=\"35\" cy=\"30\" r=\"12\" fill=\"#fbbf24\" stroke=\"#f59e0b\" stroke-width=\"2\" /><line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"3.5\" /><line x1=\"70\" y1=\"190\" x2=\"120\" y2=\"190\" stroke=\"#1d4ed8\" stroke-width=\"3\" /><line x1=\"70\" y1=\"125\" x2=\"120\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><text x=\"20\" y=\"155\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">Pole: 6 m</text><text x=\"65\" y=\"208\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">Shadow: 4 m</text><line x1=\"195\" y1=\"190\" x2=\"195\" y2=\"25\" stroke=\"#16a34a\" stroke-width=\"4\" /><circle cx=\"195\" cy=\"25\" r=\"12\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" /><line x1=\"195\" y1=\"190\" x2=\"320\" y2=\"190\" stroke=\"#15803d\" stroke-width=\"3\" /><line x1=\"195\" y1=\"25\" x2=\"320\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\" /><text x=\"135\" y=\"85\" font-size=\"12\" font-weight=\"800\" fill=\"#15803d\">Tree: h = 15 m</text><text x=\"235\" y=\"208\" font-size=\"10\" font-weight=\"700\" fill=\"#166534\">Shadow: 10 m</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Why Similar Triangles?</b> Both stand vertical (90°) and 'at the same time' the sun's rays make the same angle θ, so the shadow triangles are similar by AA!</div></div>","audioScriptEn":"Step 1. Look at the shadow diagram. Why do we use Similar Triangles here? Because both pole and tree stand at 90 degrees, and at the same time of day the sun casts shadows at the exact same angle! That gives two equal angles, so the triangles are similar.","audioScriptTa":"படி 1. நிழல் வரைபடத்தைப் பாருங்கள். இங்கே ஏன் வடிவொத்த முக்கோண விதியைப் பயன்படுத்துகிறோம்? ஏனெனில் கம்பமும் மரமும் 90 டிகிரி செங்குத்தாக உள்ளன, மேலும் ஒரே நேரத்தில் சூரியனின் சாய்வுக் கோணம் சமமாக இருப்பதால் இரு முக்கோணங்களும் வடிவொத்தவை ஆகும்."},{"stepNum":2,"badge":"⭐ படி 2: விகிதம் & மரத்தின் உயரம் h = 15 மீ","badgeEn":"⭐ Step 2: Side Ratio & Tree Height h = 15 m","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">h / 6 = 10 / 4 &nbsp;⇒&nbsp; 4h = 60</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: மரத்தின் உயரம் h = 60 / 4 = 15 மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">h / 6 = 10 / 4 &nbsp;⇒&nbsp; 4h = 60</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Height of Tree h = 60 / 4 = 15 m</div></div>","audioScriptEn":"Step 2. Set up the ratio of heights to shadows: h by 6 equals 10 by 4. Cross multiplying gives 4h equals 60, so h equals 60 divided by 4, which is 15 metres! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. உயரம் மற்றும் நிழல் விகிதத்தை எழுதலாம்: h கீழ் 6 சமம் 10 கீழ் 4. குறுக்குப் பெருக்கல் செய்தால் 4 h சமம் 60, ஆகவே h சமம் 60 கீழ் 4 சமம் 15 மீட்டர்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "A 6 m vertical pole casts a 4 m shadow, and at the same time a tree casts a 10 m shadow. Find the tree's height. Which geometric principle do we use and why? We use Similar Triangles by the A A criterion! Why? Both the pole and tree stand at 90 degrees to the ground, and at the same time of day the sun's rays hit at the exact same angle! So height of tree by height of pole equals shadow of tree by shadow of pole. Substituting gives h by 6 equals 10 by 4. Cross multiplying gives 4h equals 60, so h equals 15 metres! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          diagramSvg: true,
          diagram: true,
          type: "5m",
          mark: "5 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "A vertical pole of height 6 m casts a shadow of 4 m on the ground. At the same time, a tree casts a shadow of 10 m. Find the height of the tree.",
          ans: `<div style="line-height:1.8;">
            <b>Given:</b><br>
            • Height of pole = 6 m<br>
            • Shadow of pole = 4 m<br>
            • Shadow of tree = 10 m<br>
            • Let height of the tree = h m<br><br>
            <b>Similar Triangles Diagram:</b><br>
            <div style="text-align:center; margin:12px 0;">
              <svg width="340" height="230" viewBox="0 0 340 230" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <!-- Ground line -->
                <line x1="15" y1="190" x2="325" y2="190" stroke="#475569" stroke-width="2" />
                <text x="25" y="208" font-size="10" font-weight="600" fill="#64748b">Ground Line</text>
                <!-- Sun -->
                <circle cx="35" cy="30" r="12" fill="#fbbf24" stroke="#f59e0b" stroke-width="2" />
                <line x1="35" y1="10" x2="35" y2="5" stroke="#f59e0b" stroke-width="2" />
                <line x1="35" y1="50" x2="35" y2="55" stroke="#f59e0b" stroke-width="2" />
                <line x1="15" y1="30" x2="10" y2="30" stroke="#f59e0b" stroke-width="2" />
                <line x1="55" y1="30" x2="60" y2="30" stroke="#f59e0b" stroke-width="2" />
                <text x="55" y="25" font-size="10" font-weight="700" fill="#d97706">Sun rays (Angle θ)</text>
                <!-- Pole (left) -->
                <line x1="70" y1="190" x2="70" y2="125" stroke="#2563eb" stroke-width="3.5" />
                <line x1="70" y1="190" x2="120" y2="190" stroke="#1d4ed8" stroke-width="3" />
                <line x1="70" y1="125" x2="120" y2="190" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,3" />
                <text x="25" y="155" font-size="11" font-weight="700" fill="#1d4ed8">Pole: 6 m</text>
                <text x="65" y="205" font-size="10" font-weight="700" fill="#1e40af">Shadow: 4 m</text>
                <!-- Tree (right) -->
                <line x1="195" y1="190" x2="195" y2="25" stroke="#16a34a" stroke-width="4" />
                <circle cx="195" cy="25" r="12" fill="#22c55e" stroke="#15803d" stroke-width="2" />
                <line x1="195" y1="190" x2="320" y2="190" stroke="#15803d" stroke-width="3" />
                <line x1="195" y1="25" x2="320" y2="190" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,3" />
                <text x="140" y="85" font-size="12" font-weight="800" fill="#15803d">Tree: h = 15 m</text>
                <text x="235" y="205" font-size="10" font-weight="700" fill="#166534">Shadow: 10 m</text>
              </svg>
            </div>
            <b>Concept of Similar Triangles:</b><br>
            At any given time, the sun casts shadows at the same angle of inclination. Thus, the two right-angled triangles formed by the objects and their shadows are similar (Δ₁ ~ Δ₂).<br><br>
            <b>Ratio of corresponding sides:</b><br>
            (Height of tree) / (Height of pole) = (Shadow of tree) / (Shadow of pole)<br>
            h / 6 = 10 / 4<br><br>
            <b>Cross multiplication:</b><br>
            4h = 6 × 10<br>
            4h = 60<br>
            h = 60 / 4 = <b>15 m</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Height of the tree = 15 m
            </div>
          </div>`,
        },
        {
          id: "m_em_u4_add_q9",
          blackboard: {"title":"தொடுகோடு நீளம் • PT = 12 செ.மீ","engTitle":"Tangent Length PT • PT = 12 cm","steps":[{"stepNum":1,"badge":"📐 படி 1: வரைபடம் & ஏன் ΔOPT-ல் பிதாகரஸ்?","badgeEn":"📐 Step 1: Diagram & Why Pythagoras in ΔOPT?","chalkHtml":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"205\" viewBox=\"0 0 340 230\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><circle cx=\"100\" cy=\"85\" r=\"48\" fill=\"#f8fafc\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"100\" cy=\"85\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"85\" y=\"90\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">O</text><circle cx=\"148\" cy=\"85\" r=\"4\" fill=\"#dc2626\" /><text x=\"156\" y=\"80\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">P</text><line x1=\"100\" y1=\"85\" x2=\"148\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2.5\" /><text x=\"108\" y=\"76\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\">OP = 5</text><line x1=\"148\" y1=\"85\" x2=\"148\" y2=\"205\" stroke=\"#7c3aed\" stroke-width=\"3\" /><circle cx=\"148\" cy=\"205\" r=\"4.5\" fill=\"#7c3aed\" /><text x=\"156\" y=\"210\" font-size=\"13\" font-weight=\"800\" fill=\"#7c3aed\">T</text><text x=\"156\" y=\"150\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">PT = 12</text><rect x=\"136\" y=\"85\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"124\" y=\"106\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">90°</text><line x1=\"100\" y1=\"85\" x2=\"148\" y2=\"205\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"3,3\" /><text x=\"92\" y=\"165\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">OT = 13</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>ஏன் பிதாகரஸ்?</b> தொடுபுள்ளியில் ஆரம் செங்குத்து என்பதால் <b>∠OPT = 90°</b>. எனவே மையம் முதல் T வரையுள்ள OT = 13 செ.மீ கர்ணம் ஆகும்!</div></div>","chalkHtmlEn":"<div style=\"text-align:center; margin:6px 0;\"><svg width=\"320\" height=\"205\" viewBox=\"0 0 340 230\" style=\"background:#ffffff; border-radius:8px; max-width:100%; height:auto;\"><circle cx=\"100\" cy=\"85\" r=\"48\" fill=\"#f8fafc\" stroke=\"#2563eb\" stroke-width=\"2.5\" /><circle cx=\"100\" cy=\"85\" r=\"3.5\" fill=\"#1e40af\" /><text x=\"85\" y=\"90\" font-size=\"13\" font-weight=\"800\" fill=\"#1e40af\">O</text><circle cx=\"148\" cy=\"85\" r=\"4\" fill=\"#dc2626\" /><text x=\"156\" y=\"80\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">P</text><line x1=\"100\" y1=\"85\" x2=\"148\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2.5\" /><text x=\"108\" y=\"76\" font-size=\"11\" font-weight=\"800\" fill=\"#15803d\">OP = 5 cm</text><line x1=\"148\" y1=\"85\" x2=\"148\" y2=\"205\" stroke=\"#7c3aed\" stroke-width=\"3\" /><circle cx=\"148\" cy=\"205\" r=\"4.5\" fill=\"#7c3aed\" /><text x=\"156\" y=\"210\" font-size=\"13\" font-weight=\"800\" fill=\"#7c3aed\">T</text><text x=\"156\" y=\"150\" font-size=\"11\" font-weight=\"800\" fill=\"#6d28d9\">PT = 12 cm</text><rect x=\"136\" y=\"85\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\" /><text x=\"124\" y=\"106\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">90°</text><line x1=\"100\" y1=\"85\" x2=\"148\" y2=\"205\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"3,3\" /><text x=\"92\" y=\"165\" font-size=\"11\" font-weight=\"800\" fill=\"#b91c1c\">OT = 13 cm</text></svg></div><div class=\"bb-box-cyan\"><div class=\"bb-line\">💡 <b>Why Pythagoras?</b> Since radius OP ⊥ tangent PT at contact point P, <b>∠OPT = 90°</b>, making OT = 13 cm the hypotenuse!</div></div>","audioScriptEn":"Step 1. Since radius O P is perpendicular to tangent P T at point P, angle O P T is 90 degrees. Look at the diagram: O T equals 13 cm is opposite the 90 degree angle, so O T is the hypotenuse, which is why we apply Pythagoras Theorem!","audioScriptTa":"படி 1. தொடுபுள்ளி P-யில் ஆரம் O P தொடுகோட்டிற்குச் செங்குத்து என்பதால் கோணம் O P T சமம் 90 டிகிரி. படத்தில் 90 டிகிரிக்கு எதிரேயுள்ள O T சமம் 13 சென்டிமீட்டரே கர்ணம் என்பதால் பிதாகரஸ் தேற்றத்தைப் பயன்படுத்துகிறோம்!"},{"stepNum":2,"badge":"⭐ படி 2: கணக்கீடு & விடை PT = 12 செ.மீ","badgeEn":"⭐ Step 2: Calculate Tangent PT = 12 cm","chalkHtml":"<div class=\"bb-box-green\"><div class=\"bb-line\">OT² = OP² + PT² &nbsp;⇒&nbsp; 13² = 5² + PT²</div><div class=\"bb-line\">PT² = 169 − 25 = 144</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">விடை: தொடுகோடு PT = √144 = 12 செ.மீ</div></div>","chalkHtmlEn":"<div class=\"bb-box-green\"><div class=\"bb-line\">OT² = OP² + PT² &nbsp;⇒&nbsp; 13² = 5² + PT²</div><div class=\"bb-line\">PT² = 169 − 25 = 144</div><div class=\"bb-pill-magenta\" style=\"font-size:19px; margin-top:10px;\">Answer: Tangent PT = √144 = 12 cm</div></div>","audioScriptEn":"Step 2. Substitute O T equals 13 and O P equals 5: 13 squared equals 5 squared plus P T squared. That gives P T squared equals 169 minus 25 equals 144. Taking square root gives P T equals 12 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!","audioScriptTa":"படி 2. மதிப்புகளைப் பிரதியிட 13 ஸ்கொயர் சமம் 5 ஸ்கொயர் கூட்டல் P T ஸ்கொயர். ஆகவே P T ஸ்கொயர் சமம் 169 கழித்தல் 25 சமம் 144. எனவே தொடுகோடு P T சமம் ரூட் 144 சமம் 12 சென்டிமீட்டர் ஆகும்! நன்றாகச் செய்தீர்கள் மாணவர்களே! முதலில் வினாவைப் புரிந்து கொண்டு படிப்படியாகத் தீர்வு காணுங்கள். உங்களால் கணிதத்தில் சாதிக்க முடியும். உங்களை நீங்கள் நம்புங்கள்!"}]},
          audioScript: "A tangent P T touches a circle with centre O at P, with radius O P equals 5 cm and distance O T equals 13 cm. Find P T. Why do we use Pythagoras Theorem here? Because radius O P is perpendicular to tangent P T at point P, giving angle O P T equals 90 degrees! Notice O T is opposite the 90 degree angle, so O T equals 13 cm is the hypotenuse! Therefore, O T squared equals O P squared plus P T squared. Substituting gives 13 squared equals 5 squared plus P T squared, so 169 equals 25 plus P T squared. Thus P T squared equals 144, giving P T equals 12 cm! Well done, children! Remember, understand the question first, then solve it step by step. You can do maths. Believe in yourself!",
          diagramSvg: true,
          diagram: true,
          type: "5m",
          mark: "5 Marks | Additional Practice (In-Text)",
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u4_add_practice",
          q: "A tangent PT touches a circle with centre O at point P. If the radius OP = 5 cm and the distance from the centre to point T is OT = 13 cm, find the length of the tangent PT.",
          ans: `<div style="line-height:1.8;">
            <b>Given:</b><br>
            • Circle centre O, radius OP = 5 cm<br>
            • Tangent PT touching circle at P<br>
            • Distance from centre OT = 13 cm<br><br>
            <b>Geometric Diagram:</b><br>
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
                <text x="108" y="76" font-size="11" font-weight="800" fill="#15803d">OP = 5 cm</text>
                <!-- Tangent PT: vertical down to T=(148, 205) -->
                <line x1="148" y1="85" x2="148" y2="205" stroke="#7c3aed" stroke-width="3" />
                <circle cx="148" cy="205" r="4.5" fill="#7c3aed" />
                <text x="156" y="210" font-size="13" font-weight="800" fill="#7c3aed">T</text>
                <text x="156" y="150" font-size="11" font-weight="800" fill="#6d28d9">PT = 12 cm</text>
                <!-- Right angle at P -->
                <rect x="136" y="85" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.5" />
                <text x="124" y="106" font-size="10" font-weight="700" fill="#dc2626">90°</text>
                <!-- Hypotenuse OT -->
                <line x1="100" y1="85" x2="148" y2="205" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3,3" />
                <text x="95" y="165" font-size="11" font-weight="800" fill="#b91c1c">OT = 13 cm</text>
                <!-- Formula banner -->
                <rect x="180" y="20" width="145" height="36" rx="6" fill="#fef2f2" stroke="#dc2626" />
                <text x="188" y="37" font-size="11" font-weight="800" fill="#b91c1c">PT² = OT² - OP²</text>
                <text x="188" y="50" font-size="10" font-weight="700" fill="#dc2626">PT = √144 = 12 cm</text>
              </svg>
            </div>
            <b>Property of Tangent and Radius:</b><br>
            The radius is perpendicular to the tangent at the point of contact.<br>
            Therefore, ∠OPT = 90° (right angle at P).<br><br>
            <b>Pythagoras Theorem in right ΔOPT:</b><br>
            OT² = OP² + PT²<br>
            13² = 5² + PT²<br>
            169 = 25 + PT²<br>
            PT² = 169 - 25<br>
            PT² = 144<br>
            PT = √144 = <b>12 cm</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Length of tangent PT = 12 cm
            </div>
          </div>`,
        }

      ]
    }
  ]
};
