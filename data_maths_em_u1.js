// Class 10 Mathematics - Unit 1: Relations and Functions
// Tamil Nadu State Board Samacheer Kalvi Digital Guide (English Medium)
// Note: English Medium is strictly in pure English without any Tamil words.

const MATHS_EM_UNIT_1_DATA = {
  unitId: "math_em_u1",
  unitName: "Unit 1: Relations and Functions",
  subject: "Mathematics (English Medium)",
  syllabus: "Tamil Nadu State Board Samacheer Kalvi Class 10 Mathematics",

  // Key Formula & Concept Cards
  formulas: [
    { title: "Cartesian Product", rule: "A × B = {(a, b) | a ∈ A, b ∈ B} and n(A × B) = n(A) × n(B)" },
    { title: "Distributive Properties", rule: "A × (B ∪ C) = (A × B) ∪ (A × C) and A × (B ∩ C) = (A × B) ∩ (A × C)" },
    { title: "Relation Definition", rule: "R ⊆ (A × B); Domain ⊆ A, Range ⊆ B (Co-domain)" },
    { title: "Function Definition", rule: "Every element in the domain has one and only one unique image in the co-domain." },
    { title: "Composition of Functions", rule: "(f ∘ g)(x) = f(g(x)); In general f ∘ g ≠ g ∘ f, but (f ∘ g) ∘ h = f ∘ (g ∘ h) always holds." }
  ],

  subSections: [
    // -------------------------------------------------------------
    // Section 1: Cartesian Product (Exercise 1.1)
    // -------------------------------------------------------------
    {
      id: "sec_em_1",
      title: "Exercise 1.1: Cartesian Product and Ordered Pairs",
      author: "Chapter 1: Relations and Functions",
      questions: [
        {
          id: "m_em_1_1",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.1 (Q1): Cartesian Products A × B, A × A and B × A",
            engTitle: "Exercise 1.1 (Q1): Cartesian Products A × B, A × A and B × A",
            steps: [
              {
                stepNum: 1,
                badge: "① Concept of Cartesian Product & Given Sets",
                badgeEn: "① Concept of Cartesian Product & Given Sets",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand Cartesian Product & Given Sets</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Sets:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff;">• A = {2, -2, 3} &nbsp;[3 elements]</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;">• B = {1, -4} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[2 elements]</div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Definition of Cartesian Product (A × B):</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• Set of all ordered pairs (a, b) such that <b>a ∈ A</b> and <b>b ∈ B</b>.</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; font-weight:700; margin-top:4px;">• Total pairs expected: n(A × B) = 3 × 2 = 6 ordered pairs.</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand Cartesian Product & Given Sets</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Sets:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff;">• A = {2, -2, 3} &nbsp;[3 elements]</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;">• B = {1, -4} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[2 elements]</div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Definition of Cartesian Product (A × B):</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• Set of all ordered pairs (a, b) such that <b>a ∈ A</b> and <b>b ∈ B</b>.</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; font-weight:700; margin-top:4px;">• Total pairs expected: n(A × B) = 3 × 2 = 6 ordered pairs.</div>
                  </div>
                `,
                audioScriptEn: "Hello children! Welcome to Chapter 1: Relations and Functions. Today we will learn Cartesian Product of Sets. We are given two sets: Set A has elements 2, minus 2, and 3. Set B has elements 1 and minus 4. The Cartesian product A cross B is the set of all ordered pairs where the first element comes from set A, and the second comes from set B. Since A has 3 elements and B has 2 elements, we expect 3 into 2, which gives 6 pairs!",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! பத்தாம் வகுப்பு கணிதத்தின் முதல் அத்தியாயத்திற்கு உங்களை அன்போடு வரவேற்கிறேன். இன்று நாம் கார்ட்டீசியன் பெருக்கல் பற்றிப் பார்ப்போம். A என்ற கணத்தில் 2, -2, 3 ஆகிய மூன்று உறுப்புகளும், B என்ற கணத்தில் 1, -4 ஆகிய இரண்டு உறுப்புகளும் உள்ளன. கார்ட்டீசியன் பெருக்கல் என்பது முதல் உறுப்பு A-யிலும், இரண்டாம் உறுப்பு B-யிலும் இருக்கும் அனைத்து வரிசைச் சோடிகளின் கணம் ஆகும். மொத்தம் 3 பெருக்கல் 2, அதாவது 6 சோடிகள் கிடைக்கும்!"
              },
              {
                stepNum: 2,
                badge: "② Calculate A × B",
                badgeEn: "② Calculate A × B",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Find Cartesian Product A × B</div>
                  <div class="bb-box-blue">
                    <div class="bb-box-title" style="color:#93c5fd;">Pair each element of A = {2, -2, 3} with B = {1, -4}:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• From <b>2</b> &nbsp;➔&nbsp; <span style="color:#fde047;">(2, 1), (2, -4)</span></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• From <b>-2</b> ➔&nbsp; <span style="color:#fde047;">(-2, 1), (-2, -4)</span></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• From <b>3</b> &nbsp;➔&nbsp; <span style="color:#fde047;">(3, 1), (3, -4)</span></div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:10px;">
                      A × B = {(2, 1), (2, -4), (-2, 1), (-2, -4), (3, 1), (3, -4)}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Find Cartesian Product A × B</div>
                  <div class="bb-box-blue">
                    <div class="bb-box-title" style="color:#93c5fd;">Pair each element of A = {2, -2, 3} with B = {1, -4}:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• From <b>2</b> &nbsp;➔&nbsp; <span style="color:#fde047;">(2, 1), (2, -4)</span></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• From <b>-2</b> ➔&nbsp; <span style="color:#fde047;">(-2, 1), (-2, -4)</span></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• From <b>3</b> &nbsp;➔&nbsp; <span style="color:#fde047;">(3, 1), (3, -4)</span></div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:10px;">
                      A × B = {(2, 1), (2, -4), (-2, 1), (-2, -4), (3, 1), (3, -4)}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Let us find A cross B. Take the first element of A, which is 2. Pair it with both elements of B: we get (2, 1) and (2, minus 4). Next, take minus 2: we get (minus 2, 1) and (minus 2, minus 4). Finally, take 3: we get (3, 1) and (3, minus 4). Put them all together inside set brackets: A cross B has exactly 6 ordered pairs!",
                audioScriptTa: "படி 2. A பெருக்கல் B காண்போம். A-ன் முதல் உறுப்பான 2-ஐ B-ன் உறுப்புகளோடு சோடி சேர்த்தால் (2, 1) மற்றும் (2, -4). அடுத்ததாக -2-ஐச் சேர்த்தால் (-2, 1) மற்றும் (-2, -4). இறுதியாக 3-ஐச் சேர்த்தால் (3, 1) மற்றும் (3, -4). எனவே A பெருக்கல் B-ல் மொத்தம் 6 வரிசைச் சோடிகள் உள்ளன!"
              },
              {
                stepNum: 3,
                badge: "③ Calculate A × A",
                badgeEn: "③ Calculate A × A",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Find Cartesian Product A × A</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Pair set A with itself: {2, -2, 3} × {2, -2, 3}</div>
                    <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:6px;">• From <b>2</b> &nbsp;➔ (2, 2), (2, -2), (2, 3)</div>
                    <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:3px;">• From <b>-2</b> ➔ (-2, 2), (-2, -2), (-2, 3)</div>
                    <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:3px;">• From <b>3</b> &nbsp;➔ (3, 2), (3, -2), (3, 3)</div>
                    <div class="bb-line" style="font-size:15px; font-weight:800; color:#fde047; margin-top:8px;">
                      A × A = {(2, 2), (2, -2), (2, 3), (-2, 2), (-2, -2), (-2, 3), (3, 2), (3, -2), (3, 3)}
                    </div>
                    <div class="bb-line" style="font-size:13px; color:#86efac; margin-top:4px;">Total pairs: 3 × 3 = 9 ordered pairs.</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Find Cartesian Product A × A</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Pair set A with itself: {2, -2, 3} × {2, -2, 3}</div>
                    <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:6px;">• From <b>2</b> &nbsp;➔ (2, 2), (2, -2), (2, 3)</div>
                    <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:3px;">• From <b>-2</b> ➔ (-2, 2), (-2, -2), (-2, 3)</div>
                    <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:3px;">• From <b>3</b> &nbsp;➔ (3, 2), (3, -2), (3, 3)</div>
                    <div class="bb-line" style="font-size:15px; font-weight:800; color:#fde047; margin-top:8px;">
                      A × A = {(2, 2), (2, -2), (2, 3), (-2, 2), (-2, -2), (-2, 3), (3, 2), (3, -2), (3, 3)}
                    </div>
                    <div class="bb-line" style="font-size:13px; color:#86efac; margin-top:4px;">Total pairs: 3 × 3 = 9 ordered pairs.</div>
                  </div>
                `,
                audioScriptEn: "Step 3. Now let us find A cross A. We pair elements of set A with set A itself! Since set A has 3 elements, 3 times 3 gives 9 ordered pairs. Pair 2 with all three elements, then minus 2 with all three elements, then 3 with all three elements. We get exactly 9 ordered pairs inside set A cross A.",
                audioScriptTa: "படி 3. A பெருக்கல் A காண்போம். A என்ற கணத்தை அதனுடனேயே பெருக்க வேண்டும்! 3 பெருக்கல் 3 மொத்தம் 9 வரிசைச் சோடிகள் கிடைக்கும். 2, -2, 3 ஆகிய ஒவ்வொன்றையும் சோடி சேர்த்தால் மொத்தம் 9 சோடிகள் கரும்பலகையில் உள்ளது போல் கிடைக்கின்றன."
              },
              {
                stepNum: 4,
                badge: "④ Calculate B × A",
                badgeEn: "④ Calculate B × A",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Find Cartesian Product B × A</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Set B comes first: B = {1, -4} and A = {2, -2, 3}</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• From <b>1</b> &nbsp;➔ (1, 2), (1, -2), (1, 3)</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• From <b>-4</b> ➔ (-4, 2), (-4, -2), (-4, 3)</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:10px;">
                      B × A = {(1, 2), (1, -2), (1, 3), (-4, 2), (-4, -2), (-4, 3)}
                    </div>
                    <div class="bb-line" style="font-size:13px; color:#cbd5e1; margin-top:4px;">Total pairs: 2 × 3 = 6 ordered pairs.</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Find Cartesian Product B × A</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Set B comes first: B = {1, -4} and A = {2, -2, 3}</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• From <b>1</b> &nbsp;➔ (1, 2), (1, -2), (1, 3)</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• From <b>-4</b> ➔ (-4, 2), (-4, -2), (-4, 3)</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:10px;">
                      B × A = {(1, 2), (1, -2), (1, 3), (-4, 2), (-4, -2), (-4, 3)}
                    </div>
                    <div class="bb-line" style="font-size:13px; color:#cbd5e1; margin-top:4px;">Total pairs: 2 × 3 = 6 ordered pairs.</div>
                  </div>
                `,
                audioScriptEn: "Step 4. Now let us find B cross A. Pay close attention children! Here, set B comes first! So the first element of each pair must come from set B. From 1, we get (1, 2), (1, minus 2), and (1, 3). From minus 4, we get (-4, 2), (-4, minus 2), and (-4, 3). B cross A has 6 ordered pairs.",
                audioScriptTa: "படி 4. B பெருக்கல் A காண்போம். இங்கே B என்ற கணம் முதலில் வருகிறது! எனவே முதல் உறுப்பு B-யிலிருந்து வர வேண்டும். 1-லிருந்து மூன்று சோடிகளும், -4-லிருந்து மூன்று சோடிகளும் என மொத்தம் 6 வரிசைச் சோடிகள் கிடைக்கின்றன."
              },
              {
                stepNum: 5,
                badge: "⑤ Final Answer & Key Property",
                badgeEn: "⑤ Final Answer & Key Property",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 5: Verified Conclusion & Important Property</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• A × B has 6 pairs | B × A has 6 pairs</div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; font-weight:700; margin-top:4px;">• <b>Note:</b> A × B ≠ B × A, but n(A × B) = n(B × A) = 6!</div>
                  </div>
                  <div style="margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ FINAL ANSWER ⭐</div>
                    <div style="font-size:15px; font-weight:700; color:#ffffff; margin-top:4px; text-align:left;">
                      • <b>A × B</b> = {(2, 1), (2, -4), (-2, 1), (-2, -4), (3, 1), (3, -4)}<br>
                      • <b>A × A</b> = {(2, 2), (2, -2), (2, 3), (-2, 2), (-2, -2), (-2, 3), (3, 2), (3, -2), (3, 3)}<br>
                      • <b>B × A</b> = {(1, 2), (1, -2), (1, 3), (-4, 2), (-4, -2), (-4, 3)}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 5: Verified Conclusion & Important Property</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• A × B has 6 pairs | B × A has 6 pairs</div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; font-weight:700; margin-top:4px;">• <b>Note:</b> A × B ≠ B × A, but n(A × B) = n(B × A) = 6!</div>
                  </div>
                  <div style="margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ FINAL ANSWER ⭐</div>
                    <div style="font-size:15px; font-weight:700; color:#ffffff; margin-top:4px; text-align:left;">
                      • <b>A × B</b> = {(2, 1), (2, -4), (-2, 1), (-2, -4), (3, 1), (3, -4)}<br>
                      • <b>A × A</b> = {(2, 2), (2, -2), (2, 3), (-2, 2), (-2, -2), (-2, 3), (3, 2), (3, -2), (3, 3)}<br>
                      • <b>B × A</b> = {(1, 2), (1, -2), (1, 3), (-4, 2), (-4, -2), (-4, 3)}
                    </div>
                  </div>
                `,
                audioScriptEn: "Notice an important mathematical concept, children! A cross B is not equal to B cross A, because (2, 1) is not the same as (1, 2). But their total counts are equal: both have 6 pairs! Look at the blackboard for our final answer. Excellent job! Believe in yourself, you can do maths!",
                audioScriptTa: "முக்கியமான ஒரு பண்பைக் கவனியுங்கள் குழந்தைகளே! A பெருக்கல் B மற்றும் B பெருக்கல் A இரண்டும் சமமல்ல! ஆனால் இரண்டிலும் உள்ள சோடிகளின் எண்ணிக்கை சமம். கரும்பலகையில் நமது இறுதி விடை தெளிவாக உள்ளது. மிகச் சிறப்பு! உங்களால் முடியும், உங்கள் மீது நம்பிக்கை வையுங்கள்!"
              }
            ]
          },
          q: "Find A × B, A × A and B × A for:<br><div style='margin:6px 0 6px 18px; font-weight:700;'>A = {2,&nbsp;-2,&nbsp;3} and B = {1,&nbsp;-4}</div>",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given sets:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">A = {2,&nbsp;-2,&nbsp;3}</div>
            <div style="margin:4px 0 4px 18px; font-weight:700;">B = {1,&nbsp;-4}</div><br>
            <b>1. A × B:</b><br>
            <div style="margin:4px 0 4px 18px;">
              A × B = {2,&nbsp;-2,&nbsp;3} × {1,&nbsp;-4}<br>
              <b>A × B = {(2,&nbsp;1), (2,&nbsp;-4), (-2,&nbsp;1), (-2,&nbsp;-4), (3,&nbsp;1), (3,&nbsp;-4)}</b>
            </div><br>
            <b>2. A × A:</b><br>
            <div style="margin:4px 0 4px 18px;">
              A × A = {2,&nbsp;-2,&nbsp;3} × {2,&nbsp;-2,&nbsp;3}<br>
              <b>A × A = {(2,&nbsp;2), (2,&nbsp;-2), (2,&nbsp;3), (-2,&nbsp;2), (-2,&nbsp;-2), (-2,&nbsp;3), (3,&nbsp;2), (3,&nbsp;-2), (3,&nbsp;3)}</b>
            </div><br>
            <b>3. B × A:</b><br>
            <div style="margin:4px 0 4px 18px;">
              B × A = {1,&nbsp;-4} × {2,&nbsp;-2,&nbsp;3}<br>
              <b>B × A = {(1,&nbsp;2), (1,&nbsp;-2), (1,&nbsp;3), (-4,&nbsp;2), (-4,&nbsp;-2), (-4,&nbsp;3)}</b>
            </div>
          </div>`,
          explanation: "In the Cartesian product, the first element comes from the first set and the second element comes from the second set."
        },
        {
          id: "m_em_1_2",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.1 (Q2): Equal Sets A = B = {p, q}",
            engTitle: "Exercise 1.1 (Q2): Equal Sets A = B = {p, q}",
            steps: [
              {
                stepNum: 1,
                badge: "① Equal Sets Concept",
                badgeEn: "① Equal Sets Concept",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand Equal Sets Condition</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Condition:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#fde047; margin:4px 0;">
                      A = B = {p, q}
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      • Both sets have the exact same elements: A = {p, q} and B = {p, q}.
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Key Rule for Equal Sets:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• When A = B, then <b>A × B = A × A = B × A</b>!</div>
                    <div class="bb-line" style="font-size:14px; color:#86efac; margin-top:4px;">• Number of elements: 2 × 2 = 4 pairs in each product.</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand Equal Sets Condition</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Condition:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#fde047; margin:4px 0;">
                      A = B = {p, q}
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      • Both sets have the exact same elements: A = {p, q} and B = {p, q}.
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Key Rule for Equal Sets:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• When A = B, then <b>A × B = A × A = B × A</b>!</div>
                    <div class="bb-line" style="font-size:14px; color:#86efac; margin-top:4px;">• Number of elements: 2 × 2 = 4 pairs in each product.</div>
                  </div>
                `,
                audioScriptEn: "Children, look at question 2: A equals B equals set {p, q}. What does this mean? It means both set A and set B have the exact same elements! Set A is {p, q} and Set B is {p, q}. When two sets are equal, A cross B, A cross A, and B cross A will all be identical! Let us find them on the blackboard.",
                audioScriptTa: "குழந்தைகளே, வினா இரண்டைப் பாருங்கள்: A சமம் B சமம் {p, q}. இதன் பொருள், A மற்றும் B ஆகிய இரண்டு கணங்களிலும் ஒரே உறுப்புகள் உள்ளன என்பதாகும். இரண்டு கணங்களும் சமமாக இருக்கும்போது, A பெருக்கல் B, A பெருக்கல் A, மற்றும் B பெருக்கல் A ஆகிய மூன்றுமே ஒரே மாதிரியாக அமையும்!"
              },
              {
                stepNum: 2,
                badge: "② Compute Cartesian Products",
                badgeEn: "② Compute Cartesian Products",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Form Ordered Pairs {p, q} × {p, q}</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Pair each element:</div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; margin-top:4px;">• From <b>p</b> &nbsp;➔ (p, p), (p, q)</div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; margin-top:4px;">• From <b>q</b> &nbsp;➔ (q, p), (q, q)</div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:10px;">
                      {(p, p), (p, q), (q, p), (q, q)}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Form Ordered Pairs {p, q} × {p, q}</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Pair each element:</div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; margin-top:4px;">• From <b>p</b> &nbsp;➔ (p, p), (p, q)</div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; margin-top:4px;">• From <b>q</b> &nbsp;➔ (q, p), (q, q)</div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:10px;">
                      {(p, p), (p, q), (q, p), (q, q)}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Let us form the pairs: Take p, pair it with p and q: we get (p, p) and (p, q). Take q, pair it with p and q: we get (q, p) and (q, q). This gives 4 ordered pairs.",
                audioScriptTa: "படி 2. சோடிகளை அமைப்போம்: p-ஐ p மற்றும் q-உடன் சேர்த்தால் (p, p) மற்றும் (p, q). q-ஐ சேர்த்தால் (q, p) மற்றும் (q, q). மொத்தம் 4 வரிசைச் சோடிகள் கிடைக்கின்றன."
              },
              {
                stepNum: 3,
                badge: "③ Final Answer",
                badgeEn: "③ Final Answer",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Verified Final Answer</div>
                  <div style="padding:14px 18px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ FINAL ANSWER ⭐</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:8px; text-align:left;">
                      • <b>A × B</b> = {(p, p), (p, q), (q, p), (q, q)}<br>
                      • <b>A × A</b> = {(p, p), (p, q), (q, p), (q, q)}<br>
                      • <b>B × A</b> = {(p, p), (p, q), (q, p), (q, q)}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Verified Final Answer</div>
                  <div style="padding:14px 18px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ FINAL ANSWER ⭐</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:8px; text-align:left;">
                      • <b>A × B</b> = {(p, p), (p, q), (q, p), (q, q)}<br>
                      • <b>A × A</b> = {(p, p), (p, q), (q, p), (q, q)}<br>
                      • <b>B × A</b> = {(p, p), (p, q), (q, p), (q, q)}
                    </div>
                  </div>
                `,
                audioScriptEn: "Since set A equals set B, all three products are identical! A cross B equals A cross A equals B cross A equals {(p, p), (p, q), (q, p), (q, q)}. Well done children, this question is solved!",
                audioScriptTa: "கணங்கள் A மற்றும் B சமமாக இருப்பதால், மூன்று கார்ட்டீசியன் பெருக்கல் விடைகளும் ஒரே மாதிரியாக இருக்கும்! A பெருக்கல் B, A பெருக்கல் A, B பெருக்கல் A ஆகிய மூன்றும் சமம். மிகச் சிறப்பு குழந்தைகளே!"
              }
            ]
          },
          q: "If A = B = {p,&nbsp;q}, then find A × B, A × A and B × A.",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">A = {p,&nbsp;q} and B = {p,&nbsp;q}</div>
            Since both sets are identical (A = B):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">A × B = A × A = B × A</div>
            <div style="margin:4px 0 4px 18px;">
              A × B = {p,&nbsp;q} × {p,&nbsp;q}<br>
              <b>A × B = {(p,&nbsp;p), (p,&nbsp;q), (q,&nbsp;p), (q,&nbsp;q)}</b><br><br>
              <b>A × A = {(p,&nbsp;p), (p,&nbsp;q), (q,&nbsp;p), (q,&nbsp;q)}</b><br><br>
              <b>B × A = {(p,&nbsp;p), (p,&nbsp;q), (q,&nbsp;p), (q,&nbsp;q)}</b>
            </div>
          </div>`,
          explanation: "When two sets are equal, all three Cartesian products are identical."
        },
        {
          id: "m_em_1_3",
          videoUrl: "https://youtu.be/aSeA9X6iIQ8",
          type: "2m",
          mark: "2 Marks",
          examYear: "2022",
          examTag: "2022*",
          isImportant: true,
          q: "If B × A = {(-2,&nbsp;3), (-2,&nbsp;4), (0,&nbsp;3), (0,&nbsp;4), (3,&nbsp;3), (3,&nbsp;4)}, find A and B.",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given Cartesian product:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              B × A = {(-2,&nbsp;3), (-2,&nbsp;4), (0,&nbsp;3), (0,&nbsp;4), (3,&nbsp;3), (3,&nbsp;4)}
            </div><br>
            • Set B is the set of all first coordinates in B × A:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              B = {-2,&nbsp;0,&nbsp;3}
            </div><br>
            • Set A is the set of all second coordinates in B × A:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              A = {3,&nbsp;4}
            </div>
          </div>`,
          explanation: "The first elements form the first set and the second elements form the second set.",
          blackboard: {
            title: "Exercise 1.1 (Q3): Finding Sets A and B from B × A",
            engTitle: "Exercise 1.1 (Q3): Finding Sets A and B from B × A",
            steps: [
              {
                stepNum: 1,
                badge: "① Given & Cartesian Product Concept",
                badgeEn: "① Given & Cartesian Product Concept",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Given Cartesian Product & Fundamental Rule</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Problem:</div>
                    <div class="bb-line" style="font-size:15px; font-weight:700; color:#ffffff; margin:6px 0;">
                      B × A = {(-2, 3), (-2, 4), (0, 3), (0, 4), (3, 3), (3, 4)}
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Cartesian Product Rule (Key Concept):</div>
                    <div class="bb-line">• <b>B</b> = Set of all <b>first coordinates</b> of elements in B × A</div>
                    <div class="bb-line">• <b>A</b> = Set of all <b>second coordinates</b> of elements in B × A</div>
                  </div>
                `,
                audioScriptEn: "Step 1: Understand the given problem and Cartesian product rule. We are given B cross A. Since set B comes first, the first coordinates of every ordered pair belong to set B. Since set A comes second, the second coordinates belong to set A."
              },
              {
                stepNum: 2,
                badge: "② Find Set B (First Coordinates)",
                badgeEn: "② Find Set B (First Coordinates)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Determine Set B (First Coordinates)</div>
                  <div class="bb-box-blue">
                    <div class="bb-box-title" style="color:#93c5fd;">First elements from the ordered pairs of B × A:</div>
                    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin:8px 0; font-size:14px; font-weight:700;">
                      <div class="bb-pill-cyan">(-2, 3) ➔ <b style="color:#fde047;">-2</b></div>
                      <div class="bb-pill-cyan">(-2, 4) ➔ <b style="color:#fde047;">-2</b></div>
                      <div class="bb-pill-cyan">(0, 3) ➔ <b style="color:#fde047;">0</b></div>
                      <div class="bb-pill-cyan">(0, 4) ➔ <b style="color:#fde047;">0</b></div>
                      <div class="bb-pill-cyan">(3, 3) ➔ <b style="color:#fde047;">3</b></div>
                      <div class="bb-pill-cyan">(3, 4) ➔ <b style="color:#fde047;">3</b></div>
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:10px;">
                    <div class="bb-line">Elements in a set must not be repeated:</div>
                    <div class="bb-pill-magenta" style="font-size:18px; margin-top:6px; font-weight:800;">
                      B = {-2, 0, 3}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2: Find set B. Looking at the first element in each ordered pair, we have: minus 2, minus 2, 0, 0, 3, and 3. In set theory, elements must not repeat. Therefore, set B equals minus 2, 0, and 3."
              },
              {
                stepNum: 3,
                badge: "③ Find Set A (Second Coordinates)",
                badgeEn: "③ Find Set A (Second Coordinates)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Determine Set A (Second Coordinates)</div>
                  <div class="bb-box-blue">
                    <div class="bb-box-title" style="color:#93c5fd;">Second elements from the ordered pairs of B × A:</div>
                    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin:8px 0; font-size:14px; font-weight:700;">
                      <div class="bb-pill-cyan">(-2, 3) ➔ <b style="color:#86efac;">3</b></div>
                      <div class="bb-pill-cyan">(-2, 4) ➔ <b style="color:#86efac;">4</b></div>
                      <div class="bb-pill-cyan">(0, 3) ➔ <b style="color:#86efac;">3</b></div>
                      <div class="bb-pill-cyan">(0, 4) ➔ <b style="color:#86efac;">4</b></div>
                      <div class="bb-pill-cyan">(3, 3) ➔ <b style="color:#86efac;">3</b></div>
                      <div class="bb-pill-cyan">(3, 4) ➔ <b style="color:#86efac;">4</b></div>
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:10px;">
                    <div class="bb-line">Second coordinates are only 3 and 4:</div>
                    <div class="bb-pill-magenta" style="font-size:18px; margin-top:6px; font-weight:800;">
                      A = {3, 4}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3: Find set A. Looking at the second coordinates, we have 3, 4, 3, 4, 3, and 4. Removing repeated numbers, we get set A equals 3 and 4."
              },
              {
                stepNum: 4,
                badge: "④ Verification & Final Answer",
                badgeEn: "④ Verification & Final Answer",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Verification and Final Answer Box</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Verification Check:</div>
                    <div class="bb-line">• n(B) = 3 elements &nbsp;|&nbsp; n(A) = 2 elements</div>
                    <div class="bb-line">• n(B × A) = n(B) × n(A) = 3 × 2 = <b>6 ordered pairs</b> (Matches perfectly!)</div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px; border:2px solid #fde047;">
                    <div class="bb-box-title" style="color:#fde047; font-size:15px;">⭐ Final Answer:</div>
                    <div style="font-size:18px; font-weight:800; color:#ffffff; line-height:1.8; margin-top:6px;">
                      <div>• A = {3, 4}</div>
                      <div>• B = {-2, 0, 3}</div>
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4: Verify the result and write the final answer. Set B has 3 elements and set A has 2 elements. 3 times 2 equals 6 ordered pairs, exactly matching the problem statement. Box the final answer clearly: A equals 3 and 4, B equals minus 2, 0, and 3."
              }
            ]
          }
        },
        {
          id: "m_em_1_4",
          videoUrl: "https://youtu.be/4Qz5ar5Vs-k",
          type: "5m",
          mark: "5 Marks",
          isImportant: true,
          diagramImg: "images/math_bb_ex1_4_en.png",
          diagramCaption: "Blackboard Solution: A × A = (B × B) ∩ (C × C) (Tap to Zoom)",
          q: "If A = {5,&nbsp;6}, B = {4,&nbsp;5,&nbsp;6}, C = {5,&nbsp;6,&nbsp;7}, show that:<br><div style='margin:6px 0 6px 18px; font-weight:700;'>A × A = (B × B) ∩ (C × C)</div>",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given sets:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              A = {5,&nbsp;6}<br>
              B = {4,&nbsp;5,&nbsp;6}<br>
              C = {5,&nbsp;6,&nbsp;7}
            </div><br>
            <b>L.H.S = A × A:</b><br>
            <div style="margin:4px 0 4px 18px;">
              A × A = {5,&nbsp;6} × {5,&nbsp;6}<br>
              <b>A × A = {(5,&nbsp;5), (5,&nbsp;6), (6,&nbsp;5), (6,&nbsp;6)} ---- (1)</b>
            </div><br>
            <b>R.H.S = (B × B) ∩ (C × C):</b><br>
            <div style="margin:4px 0 4px 18px;">
              B × B = {4,&nbsp;5,&nbsp;6} × {4,&nbsp;5,&nbsp;6}<br>
              = {(4,4), (4,5), (4,6), (5,4), <b>(5,5), (5,6)</b>, (6,4), <b>(6,5), (6,6)</b>}<br><br>
              C × C = {5,&nbsp;6,&nbsp;7} × {5,&nbsp;6,&nbsp;7}<br>
              = {<b>(5,5), (5,6)</b>, (5,7), <b>(6,5), (6,6)</b>, (6,7), (7,5), (7,6), (7,7)}
            </div><br>
            Taking the common ordered pairs (Intersection):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              (B × B) ∩ (C × C) = {(5,&nbsp;5), (5,&nbsp;6), (6,&nbsp;5), (6,&nbsp;6)} ---- (2)
            </div><br>
            From (1) and (2):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              L.H.S = R.H.S<br>
              Hence, A × A = (B × B) ∩ (C × C) is proved.
            </div>
          </div>`,
          explanation: "Find the intersection of the two Cartesian products to show it equals A × A.",
          blackboard: {
            title: "Exercise 1.1 (Q4): Prove A × A = (B × B) ∩ (C × C)",
            engTitle: "Exercise 1.1 (Q4): Prove A × A = (B × B) ∩ (C × C)",
            fullBoardImg: "images/math_bb_ex1_4_en.png",
            steps: [
              {
                stepNum: 1,
                badge: "① Given Sets & What to Prove",
                badgeEn: "① Given Sets & What to Prove",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Given Sets & Objective</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Given Sets:</div>
                    <div class="bb-line" style="font-size:15px; font-weight:700; color:#ffffff; margin-top:6px;">
                      • A = {5, 6}<br>
                      • B = {4, 5, 6}<br>
                      • C = {5, 6, 7}
                    </div>
                  </div>
                  <div class="bb-box-cyan" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#67e8f9;">To Prove:</div>
                    <div class="bb-pill-magenta" style="font-size:17px; margin-top:6px; font-weight:800; text-align:center;">
                      A × A = (B × B) ∩ (C × C)
                    </div>
                  </div>
                `,
                audioScriptTa: "படி ஒன்று: கொடுக்கப்பட்ட கணங்கள் மற்றும் என்ன நிரூபிக்க வேண்டும் என்பதைப் புரிந்துகொள்வோம். கணங்கள் A சமம் ஐந்து, ஆறு; B சமம் நான்கு, ஐந்து, ஆறு; C சமம் ஐந்து, ஆறு, ஏழு எனத் தரப்பட்டுள்ளன. நாம் A பெருக்கல் A சமம் B பெருக்கல் B வெட்டு C பெருக்கல் C என நிரூபிக்க வேண்டும்.",
                audioScriptEn: "Step 1: Understand the given sets and what needs to be proved. We are given sets A equals 5, 6; B equals 4, 5, 6; and C equals 5, 6, 7. We need to prove that A cross A equals B cross B intersection C cross C."
              },
              {
                stepNum: 2,
                badge: "② Left Hand Side (L.H.S): Find A × A",
                badgeEn: "② Left Hand Side (L.H.S): Find A × A",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Left Hand Side (L.H.S) = A × A</div>
                  <div class="bb-box-green">
                    <div class="bb-box-title" style="color:#86efac;">Cartesian Product A × A:</div>
                    <div class="bb-line" style="margin-top:6px;">
                      A × A = {5, 6} × {5, 6}
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:8px; margin:10px 0; font-size:15px; font-weight:700;">
                      <div class="bb-pill-cyan">Pairs of 5 ➔ (5, 5), (5, 6)</div>
                      <div class="bb-pill-cyan">Pairs of 6 ➔ (6, 5), (6, 6)</div>
                    </div>
                    <div class="bb-box-yellow" style="margin-top:8px; border:2px solid #fde047;">
                      <div class="bb-line" style="font-size:16px; font-weight:800; color:#fef08a;">
                        A × A = {(5, 5), (5, 6), (6, 5), (6, 6)} &nbsp; <b style="color:#ffffff;">---- (1)</b>
                      </div>
                    </div>
                  </div>
                `,
                audioScriptTa: "படி இரண்டு: இடதுபக்கம் உள்ள A பெருக்கல் A-ஐக் கணக்கிடுவோம். ஐந்து, ஐந்து; ஐந்து, ஆறு; ஆறு, ஐந்து; ஆறு, ஆறு ஆகிய நான்கு வரிசைச் சோடிகள் கிடைக்கின்றன. இதனைச் சமன்பாடு ஒன்று என வைத்துக் கொள்வோம்.",
                audioScriptEn: "Step 2: Calculate the Left Hand Side, A cross A. Pairing elements of set A with itself gives four ordered pairs: 5,5; 5,6; 6,5; and 6,6. Label this as equation 1."
              },
              {
                stepNum: 3,
                badge: "③ Right Hand Side Part 1: Find B × B (9 pairs)",
                badgeEn: "③ Right Hand Side Part 1: Find B × B (9 pairs)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Right Hand Side - Find B × B</div>
                  <div class="bb-box-blue">
                    <div class="bb-box-title" style="color:#93c5fd;">B × B = {4, 5, 6} × {4, 5, 6} (3 × 3 = 9 pairs):</div>
                    <div style="font-size:14.5px; line-height:1.8; margin-top:8px; background:rgba(0,0,0,0.3); padding:10px 14px; border-radius:8px;">
                      <div>• Pairs of 4: (4, 4), (4, 5), (4, 6)</div>
                      <div>• Pairs of 5: (5, 4), <b style="color:#fde047; background:#0369a1; padding:2px 6px; border-radius:4px;">(5, 5)</b>, <b style="color:#fde047; background:#0369a1; padding:2px 6px; border-radius:4px;">(5, 6)</b></div>
                      <div>• Pairs of 6: (6, 4), <b style="color:#fde047; background:#0369a1; padding:2px 6px; border-radius:4px;">(6, 5)</b>, <b style="color:#fde047; background:#0369a1; padding:2px 6px; border-radius:4px;">(6, 6)</b></div>
                    </div>
                  </div>
                `,
                audioScriptTa: "படி மூன்று: வலதுபக்கத்தின் முதல் பகுதியான B பெருக்கல் B-ஐக் கணக்கிடுவோம். மூன்று பெருக்கல் மூன்று மொத்தம் ஒன்பது வரிசைச் சோடிகள் உருவாகும்.",
                audioScriptEn: "Step 3: Calculate B cross B for the Right Hand Side. Since set B has 3 elements, 3 times 3 gives 9 ordered pairs. Note the pairs 5,5; 5,6; 6,5; and 6,6."
              },
              {
                stepNum: 4,
                badge: "④ Right Hand Side Part 2: Find C × C (9 pairs)",
                badgeEn: "④ Right Hand Side Part 2: Find C × C (9 pairs)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Right Hand Side - Find C × C</div>
                  <div class="bb-box-blue">
                    <div class="bb-box-title" style="color:#93c5fd;">C × C = {5, 6, 7} × {5, 6, 7} (3 × 3 = 9 pairs):</div>
                    <div style="font-size:14.5px; line-height:1.8; margin-top:8px; background:rgba(0,0,0,0.3); padding:10px 14px; border-radius:8px;">
                      <div>• Pairs of 5: <b style="color:#fde047; background:#0369a1; padding:2px 6px; border-radius:4px;">(5, 5)</b>, <b style="color:#fde047; background:#0369a1; padding:2px 6px; border-radius:4px;">(5, 6)</b>, (5, 7)</div>
                      <div>• Pairs of 6: <b style="color:#fde047; background:#0369a1; padding:2px 6px; border-radius:4px;">(6, 5)</b>, <b style="color:#fde047; background:#0369a1; padding:2px 6px; border-radius:4px;">(6, 6)</b>, (6, 7)</div>
                      <div>• Pairs of 7: (7, 5), (7, 6), (7, 7)</div>
                    </div>
                  </div>
                `,
                audioScriptTa: "படி நான்கு: வலதுபக்கத்தின் அடுத்த பகுதியான C பெருக்கல் C-ஐக் கணக்கிடுவோம். C கணத்திலும் மொத்தம் ஒன்பது சோடிகள் கிடைக்கும்.",
                audioScriptEn: "Step 4: Compute C cross C. Set C has elements 5, 6, and 7, resulting in 9 ordered pairs. Notice again the occurrence of pairs 5,5; 5,6; 6,5; and 6,6."
              },
              {
                stepNum: 5,
                badge: "⑤ Intersection (B × B) ∩ (C × C): Common Pairs",
                badgeEn: "⑤ Intersection (B × B) ∩ (C × C): Common Pairs",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 5: Intersection (B × B) ∩ (C × C)</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Symbol ∩ (Intersection): Ordered pairs common to both sets</div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin:6px 0;">
                      Pairs present in both B × B and C × C:
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:8px; margin:8px 0; font-size:15px; font-weight:800;">
                      <div class="bb-pill-cyan">✔ (5, 5)</div>
                      <div class="bb-pill-cyan">✔ (5, 6)</div>
                      <div class="bb-pill-cyan">✔ (6, 5)</div>
                      <div class="bb-pill-cyan">✔ (6, 6)</div>
                    </div>
                    <div class="bb-box-green" style="margin-top:8px; border:2px solid #4ade80;">
                      <div class="bb-line" style="font-size:16px; font-weight:800; color:#86efac;">
                        (B × B) ∩ (C × C) = {(5, 5), (5, 6), (6, 5), (6, 6)} &nbsp; <b style="color:#ffffff;">---- (2)</b>
                      </div>
                    </div>
                  </div>
                `,
                audioScriptTa: "படி ஐந்து: இப்போது இரண்டிற்கும் வெட்டுக்கணம் காண்போம். B பெருக்கல் B மற்றும் C பெருக்கல் C ஆகிய இரண்டிலும் பொதுவான சோடிகள் ஐந்து, ஐந்து; ஐந்து, ஆறு; ஆறு, ஐந்து; ஆறு, ஆறு ஆகிய நான்கு சோடிகள் மட்டுமே. இதனைச் சமன்பாடு இரண்டு என வைத்துக் கொள்வோம்.",
                audioScriptEn: "Step 5: Find the intersection of B cross B and C cross C. Intersection means selecting only the ordered pairs common to both sets. The common pairs are 5,5; 5,6; 6,5; and 6,6. Label this equation 2."
              },
              {
                stepNum: 6,
                badge: "⑥ Conclusion & Final Proof (Hence Proved)",
                badgeEn: "⑥ Conclusion & Final Proof (Hence Proved)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 6: Conclusion & Proof</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">From Equations (1) and (2):</div>
                    <div class="bb-line" style="line-height:1.8; margin:6px 0;">
                      • Eq (1): L.H.S = {(5, 5), (5, 6), (6, 5), (6, 6)}<br>
                      • Eq (2): R.H.S = {(5, 5), (5, 6), (6, 5), (6, 6)}
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#38bdf8;">
                      ∴ L.H.S = R.H.S
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:10px; border:2.5px solid #22c55e; text-align:center;">
                    <div class="bb-pill-magenta" style="font-size:20px; font-weight:900; color:#ffffff; padding:8px 16px;">
                      A × A = (B × B) ∩ (C × C)
                    </div>
                    <div style="font-size:18px; font-weight:800; color:#86efac; margin-top:8px;">
                      ✅ Hence Proved. ✓
                    </div>
                  </div>
                `,
                audioScriptTa: "படி ஆறு: சமன்பாடு ஒன்று மற்றும் சமன்பாடு இரண்டை ஒப்பிட்டுப் பாருங்கள். இரண்டின் விடைகளும் ஒரே மாதிரியாக உள்ளன. எனவே இடதுபக்கம் சமம் வலதுபக்கம். A பெருக்கல் A சமம் B பெருக்கல் B வெட்டு C பெருக்கல் C என்பது வெற்றிகரமாக நிரூபிக்கப்பட்டது.",
                audioScriptEn: "Step 6: Compare equations 1 and 2. Both sides contain exactly the same ordered pairs. Therefore, Left Hand Side equals Right Hand Side. Hence, A cross A equals B cross B intersection C cross C is proved. Box this final statement neatly to score full 5 marks in public exams."
              }
            ]
          }
        },
        {
          id: "m_em_1_5",
          videoUrl: "https://youtu.be/OhdYEnizwSE",
          type: "5m",
          mark: "5 Marks",
          examYear: "2024",
          examTag: "2024*",
          isImportant: true,
          q: "Let A = {x ∈ W | x < 2}, B = {x ∈ N | 1 < x ≤ 4} and<br><div style='margin:4px 0 6px 18px; font-weight:700;'><span class='math-set'>C = {3,&nbsp;5}</span>. Verify that:</div><div style='margin:6px 0 6px 18px; font-weight:700;'>A × (B ∪ C) = (A × B) ∪ (A × C)</div>",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Writing the given sets in roster form:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              • A = {0,&nbsp;1} (Whole numbers strictly less than 2)<br>
              • B = {2,&nbsp;3,&nbsp;4} (Natural numbers between 1 and 4)<br>
              • <span class="math-set">C = {3,&nbsp;5}</span>
            </div><br>
            <b>L.H.S = A × (B ∪ C):</b><br>
            <div style="margin:4px 0 4px 18px;">
              B ∪ C = {2,&nbsp;3,&nbsp;4} ∪ {3,&nbsp;5} = {2,&nbsp;3,&nbsp;4,&nbsp;5}<br>
              A × (B ∪ C) = {0,&nbsp;1} × {2,&nbsp;3,&nbsp;4,&nbsp;5}<br>
              <b>L.H.S = {(0, 2), (0, 3), (0, 4), (0, 5), (1, 2), (1, 3), (1, 4), (1, 5)} ---- (1)</b>
            </div><br>
            <b>R.H.S = (A × B) ∪ (A × C):</b><br>
            <div style="margin:4px 0 4px 18px;">
              A × B = {0,&nbsp;1} × {2,&nbsp;3,&nbsp;4}<br>
              = {(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)}<br><br>
              A × C = {0,&nbsp;1} × {3,&nbsp;5}<br>
              = {(0, 3), (0, 5), (1, 3), (1, 5)}<br><br>
              (A × B) ∪ (A × C) = {(0, 2), (0, 3), (0, 4), (0, 5), (1, 2), (1, 3), (1, 4), (1, 5)} ---- (2)
            </div><br>
            From (1) and (2):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              L.H.S = R.H.S<br>
              Hence, A × (B ∪ C) = (A × B) ∪ (A × C) is verified.
            </div>
          </div>`,
          explanation: "Cartesian product distributes over union of sets.",
          blackboard: {
            title: "Exercise 1.1: Cartesian Product & Distributive Law (7 Steps)",
            engTitle: "Exercise 1.1: Cartesian Product & Distributive Law (7 Steps)",
            fullBoardImg: "images/math_bb_ex1_1.jpg",
            steps: [
              {
                stepNum: 1,
                badge: "① Find A, B and C",
                badgeEn: "① Find A, B and C",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Find A, B and C in roster form</div>
                  <div class="bb-grid-3">
                    <div class="bb-box-cyan">
                      <div class="bb-box-title">A = {x ∈ W | x &lt; 2}</div>
                      <div class="bb-box-sub">Whole numbers less than 2</div>
                      <div class="bb-pill-magenta">A = {0, 1}</div>
                    </div>
                    <div class="bb-box-blue">
                      <div class="bb-box-title">B = {x ∈ N | 1 &lt; x ≤ 4}</div>
                      <div class="bb-box-sub">Natural numbers 1 &lt; x ≤ 4</div>
                      <div class="bb-pill-magenta">B = {2, 3, 4}</div>
                    </div>
                    <div class="bb-box-green">
                      <div class="bb-box-title">C = {3, 5}</div>
                      <div class="bb-box-sub">Given Set</div>
                      <div class="bb-pill-magenta">C = {3, 5}</div>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Find A, B and C in roster form</div>
                  <div class="bb-grid-3">
                    <div class="bb-box-cyan">
                      <div class="bb-box-title">A = {x ∈ W | x &lt; 2}</div>
                      <div class="bb-box-sub">Whole numbers less than 2</div>
                      <div class="bb-pill-magenta">A = {0, 1}</div>
                    </div>
                    <div class="bb-box-blue">
                      <div class="bb-box-title">B = {x ∈ N | 1 &lt; x ≤ 4}</div>
                      <div class="bb-box-sub">Natural numbers 1 &lt; x ≤ 4</div>
                      <div class="bb-pill-magenta">B = {2, 3, 4}</div>
                    </div>
                    <div class="bb-box-green">
                      <div class="bb-box-title">C = {3, 5}</div>
                      <div class="bb-box-sub">Given Set</div>
                      <div class="bb-pill-magenta">C = {3, 5}</div>
                    </div>
                  </div>
                `,
                audioScriptTa: "Step 1: Find sets A, B, and C. Whole numbers less than 2 gives set A equals 0 and 1. Natural numbers between 1 and 4 gives set B equals 2, 3, and 4. Set C equals 3 and 5.",
                audioScriptEn: "Step 1: Find sets A, B, and C. Whole numbers less than 2 gives set A equals 0 and 1. Natural numbers between 1 and 4 gives set B equals 2, 3, and 4. Set C equals 3 and 5."
              },
              {
                stepNum: 2,
                badge: "② Find B ∪ C",
                badgeEn: "② Find B ∪ C",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>B</b> = {2, 3, 4}, &nbsp; <b>C</b> = {3, 5}</div>
                    <div class="bb-line" style="margin-top:6px;">Combine all elements from both sets:</div>
                    <div class="bb-pill-magenta" style="font-size:16px; margin-top:8px;">B ∪ C = {2, 3, 4, 5}</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>B</b> = {2, 3, 4}, &nbsp; <b>C</b> = {3, 5}</div>
                    <div class="bb-line" style="margin-top:6px;">Combine all elements from both sets:</div>
                    <div class="bb-pill-magenta" style="font-size:16px; margin-top:8px;">B ∪ C = {2, 3, 4, 5}</div>
                  </div>
                `,
                audioScriptTa: "Step 2: Find the union B union C. Combining all elements from B and C without repetition gives 2, 3, 4, and 5.",
                audioScriptEn: "Step 2: Find the union B union C. Combining all elements from B and C without repetition gives 2, 3, 4, and 5."
              },
              {
                stepNum: 3,
                badge: "③ Find A × (B ∪ C) [Left-Hand Side]",
                badgeEn: "③ Find A × (B ∪ C) [Left-Hand Side]",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A</b> = {0, 1}, &nbsp; <b>B ∪ C</b> = {2, 3, 4, 5}</div>
                    <div class="bb-line" style="margin-top:4px;">Pair each element of A with every element of B union C:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px; line-height:1.7;">
                      A × (B ∪ C) = {(0, 2), (0, 3), (0, 4), (0, 5),<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(1, 2), (1, 3), (1, 4), (1, 5)} &nbsp; <span style="color:#fde047; font-weight:800;">---- (1)</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A</b> = {0, 1}, &nbsp; <b>B ∪ C</b> = {2, 3, 4, 5}</div>
                    <div class="bb-line" style="margin-top:4px;">Pair each element of A with every element of B union C:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px; line-height:1.7;">
                      A × (B ∪ C) = {(0, 2), (0, 3), (0, 4), (0, 5),<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(1, 2), (1, 3), (1, 4), (1, 5)} &nbsp; <span style="color:#fde047; font-weight:800;">---- (1)</span>
                    </div>
                  </div>
                `,
                audioScriptTa: "Step 3: Find the left-hand side, A cross B union C. Pairing each element of A with every element of B union C yields 8 ordered pairs. Mark this as equation 1.",
                audioScriptEn: "Step 3: Find the left-hand side, A cross B union C. Pairing each element of A with every element of B union C yields 8 ordered pairs. Mark this as equation 1."
              },
              {
                stepNum: 4,
                badge: "④ Find A × B",
                badgeEn: "④ Find A × B",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A</b> = {0, 1}, &nbsp; <b>B</b> = {2, 3, 4}</div>
                    <div class="bb-line" style="margin-top:4px;">Cartesian product of A and B:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px;">
                      A × B = {(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A</b> = {0, 1}, &nbsp; <b>B</b> = {2, 3, 4}</div>
                    <div class="bb-line" style="margin-top:4px;">Cartesian product of A and B:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px;">
                      A × B = {(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)}
                    </div>
                  </div>
                `,
                audioScriptTa: "Step 4: Find A cross B. Pairing elements of set A with set B gives 6 ordered pairs.",
                audioScriptEn: "Step 4: Find A cross B. Pairing elements of set A with set B gives 6 ordered pairs."
              },
              {
                stepNum: 5,
                badge: "⑤ Find A × C",
                badgeEn: "⑤ Find A × C",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A</b> = {0, 1}, &nbsp; <b>C</b> = {3, 5}</div>
                    <div class="bb-line" style="margin-top:4px;">Cartesian product of A and C:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px;">
                      A × C = {(0, 3), (0, 5), (1, 3), (1, 5)}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A</b> = {0, 1}, &nbsp; <b>C</b> = {3, 5}</div>
                    <div class="bb-line" style="margin-top:4px;">Cartesian product of A and C:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px;">
                      A × C = {(0, 3), (0, 5), (1, 3), (1, 5)}
                    </div>
                  </div>
                `,
                audioScriptTa: "Step 5: Find A cross C. Pairing elements of set A with set C gives 4 ordered pairs.",
                audioScriptEn: "Step 5: Find A cross C. Pairing elements of set A with set C gives 4 ordered pairs."
              },
              {
                stepNum: 6,
                badge: "⑥ Find (A × B) ∪ (A × C) [Right-Hand Side]",
                badgeEn: "⑥ Find (A × B) ∪ (A × C) [Right-Hand Side]",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A × B</b> = {(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)}</div>
                    <div class="bb-line">• <b>A × C</b> = {(0, 3), (0, 5), (1, 3), (1, 5)}</div>
                    <div class="bb-line" style="margin-top:6px;">Taking the union of both sets:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px; line-height:1.7;">
                      (A × B) ∪ (A × C) = {(0, 2), (0, 3), (0, 4), (0, 5),<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(1, 2), (1, 3), (1, 4), (1, 5)} &nbsp; <span style="color:#fde047; font-weight:800;">---- (2)</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A × B</b> = {(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)}</div>
                    <div class="bb-line">• <b>A × C</b> = {(0, 3), (0, 5), (1, 3), (1, 5)}</div>
                    <div class="bb-line" style="margin-top:6px;">Taking the union of both sets:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px; line-height:1.7;">
                      (A × B) ∪ (A × C) = {(0, 2), (0, 3), (0, 4), (0, 5),<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(1, 2), (1, 3), (1, 4), (1, 5)} &nbsp; <span style="color:#fde047; font-weight:800;">---- (2)</span>
                    </div>
                  </div>
                `,
                audioScriptTa: "Step 6: Find the union of A cross B and A cross C. Combining both sets gives 8 ordered pairs. Mark this as equation 2.",
                audioScriptEn: "Step 6: Find the union of A cross B and A cross C. Combining both sets gives 8 ordered pairs. Mark this as equation 2."
              },
              {
                stepNum: 7,
                badge: "⑦ Compare the two sides",
                badgeEn: "⑦ Compare the two sides",
                chalkHtml: `
                  <div class="bb-compare-container">
                    <div class="bb-compare-col">
                      <div class="bb-compare-title">Left-Hand Side (L.H.S)</div>
                      <div class="bb-pill-magenta" style="font-size:13px; line-height:1.6;">
                        A × (B ∪ C) =<br>{(0, 2), (0, 3), (0, 4), (0, 5),<br>(1, 2), (1, 3), (1, 4), (1, 5)}
                      </div>
                    </div>
                    <div class="bb-compare-eq">=</div>
                    <div class="bb-compare-col">
                      <div class="bb-compare-title">Right-Hand Side (R.H.S)</div>
                      <div class="bb-pill-magenta" style="font-size:13px; line-height:1.6;">
                        (A × B) ∪ (A × C) =<br>{(0, 2), (0, 3), (0, 4), (0, 5),<br>(1, 2), (1, 3), (1, 4), (1, 5)}
                      </div>
                    </div>
                  </div>
                  <div class="bb-banner-ribbon" style="margin-top:16px;">
                    Hence, A × (B ∪ C) = (A × B) ∪ (A × C) &nbsp; ✓
                  </div>
                  <div class="bb-sticky-note" style="margin-top:12px;">
                    💡 Identical ordered pairs are obtained on both sides. Hence the distributive law is verified!
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-compare-container">
                    <div class="bb-compare-col">
                      <div class="bb-compare-title">Left-Hand Side (L.H.S)</div>
                      <div class="bb-pill-magenta" style="font-size:13px; line-height:1.6;">
                        A × (B ∪ C) =<br>{(0, 2), (0, 3), (0, 4), (0, 5),<br>(1, 2), (1, 3), (1, 4), (1, 5)}
                      </div>
                    </div>
                    <div class="bb-compare-eq">=</div>
                    <div class="bb-compare-col">
                      <div class="bb-compare-title">Right-Hand Side (R.H.S)</div>
                      <div class="bb-pill-magenta" style="font-size:13px; line-height:1.6;">
                        (A × B) ∪ (A × C) =<br>{(0, 2), (0, 3), (0, 4), (0, 5),<br>(1, 2), (1, 3), (1, 4), (1, 5)}
                      </div>
                    </div>
                  </div>
                  <div class="bb-banner-ribbon" style="margin-top:16px;">
                    Hence, A × (B ∪ C) = (A × B) ∪ (A × C) &nbsp; ✓
                  </div>
                  <div class="bb-sticky-note" style="margin-top:12px;">
                    💡 Identical ordered pairs are obtained on both sides. Hence the distributive law is verified!
                  </div>
                `,
                audioScriptTa: "Step 7: Compare both sides. From equations 1 and 2, both sides have identical ordered pairs. L.H.S equals R.H.S. Hence, the distributive property is verified!",
                audioScriptEn: "Step 7: Compare both sides. From equations 1 and 2, both sides have identical ordered pairs. L.H.S equals R.H.S. Hence, the distributive property is verified!"
              }
            ]
          },
        },
        {
          id: "m_em_1_6",
          type: "5m",
          mark: "5 Marks",
          examYear: "2022",
          examTag: "2022*",
          isImportant: true,
          q: "Let A = {x ∈ W | x < 2}, B = {x ∈ N | 1 < x ≤ 4} and<br><div style='margin:4px 0 6px 18px; font-weight:700;'><span class='math-set'>C = {3,&nbsp;5}</span>. Verify that:</div><div style='margin:6px 0 6px 18px; font-weight:700;'>A × (B ∩ C) = (A × B) ∩ (A × C)</div>",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Sets in roster form:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              A = {0,&nbsp;1}<br>
              B = {2,&nbsp;3,&nbsp;4}<br>
              <span class="math-set">C = {3,&nbsp;5}</span>
            </div><br>
            <b>L.H.S = A × (B ∩ C):</b><br>
            <div style="margin:4px 0 4px 18px;">
              B ∩ C = {2,&nbsp;3,&nbsp;4} ∩ {3,&nbsp;5} = {3}<br>
              A × (B ∩ C) = {0,&nbsp;1} × {3}<br>
              <b>L.H.S = {(0,&nbsp;3), (1,&nbsp;3)} ---- (1)</b>
            </div><br>
            <b>R.H.S = (A × B) ∩ (A × C):</b><br>
            <div style="margin:4px 0 4px 18px;">
              A × B = {(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)}<br>
              A × C = {(0, 3), (0, 5), (1, 3), (1, 5)}<br>
              Common ordered pairs (Intersection):<br>
              <b>(A × B) ∩ (A × C) = {(0,&nbsp;3), (1,&nbsp;3)} ---- (2)</b>
            </div><br>
            From (1) and (2):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              L.H.S = R.H.S<br>
              Hence, A × (B ∩ C) = (A × B) ∩ (A × C) is verified.
            </div>
          </div>`,
          explanation: "Cartesian product distributes over intersection of sets.",
          blackboard: {
            title: "Exercise 1.1: Cartesian Product & Distributive Law over Intersection (6 Steps)",
            engTitle: "Exercise 1.1: Cartesian Product & Distributive Law over Intersection (6 Steps)",
            steps: [
              {
                stepNum: 1,
                badge: "① Find A, B and C",
                badgeEn: "① Find A, B and C",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Find sets A, B, and C in roster form</div>
                  <div class="bb-grid-3">
                    <div class="bb-box-cyan">
                      <div class="bb-box-title">A = {x ∈ W | x &lt; 2}</div>
                      <div class="bb-box-sub">Whole numbers less than 2</div>
                      <div class="bb-pill-magenta">A = {0, 1}</div>
                    </div>
                    <div class="bb-box-blue">
                      <div class="bb-box-title">B = {x ∈ N | 1 &lt; x ≤ 4}</div>
                      <div class="bb-box-sub">Natural numbers 1 &lt; x ≤ 4</div>
                      <div class="bb-pill-magenta">B = {2, 3, 4}</div>
                    </div>
                    <div class="bb-box-green">
                      <div class="bb-box-title">C = {3, 5}</div>
                      <div class="bb-box-sub">Given Set</div>
                      <div class="bb-pill-magenta">C = {3, 5}</div>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Find sets A, B, and C in roster form</div>
                  <div class="bb-grid-3">
                    <div class="bb-box-cyan">
                      <div class="bb-box-title">A = {x ∈ W | x &lt; 2}</div>
                      <div class="bb-box-sub">Whole numbers less than 2</div>
                      <div class="bb-pill-magenta">A = {0, 1}</div>
                    </div>
                    <div class="bb-box-blue">
                      <div class="bb-box-title">B = {x ∈ N | 1 &lt; x ≤ 4}</div>
                      <div class="bb-box-sub">Natural numbers 1 &lt; x ≤ 4</div>
                      <div class="bb-pill-magenta">B = {2, 3, 4}</div>
                    </div>
                    <div class="bb-box-green">
                      <div class="bb-box-title">C = {3, 5}</div>
                      <div class="bb-box-sub">Given Set</div>
                      <div class="bb-pill-magenta">C = {3, 5}</div>
                    </div>
                  </div>
                `,
                audioScriptTa: "Step 1: Write sets A, B, and C in roster form. A equals 0 and 1. B equals 2, 3, and 4. C equals 3 and 5.",
                audioScriptEn: "Step 1: Write sets A, B, and C in roster form. A equals 0 and 1. B equals 2, 3, and 4. C equals 3 and 5."
              },
              {
                stepNum: 2,
                badge: "② Find B ∩ C (Intersection)",
                badgeEn: "② Find B ∩ C (Intersection)",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>B</b> = {2, 3, 4}, &nbsp; <b>C</b> = {3, 5}</div>
                    <div class="bb-line" style="margin-top:6px;">Common elements in both sets:</div>
                    <div class="bb-pill-magenta" style="font-size:16px; margin-top:8px;">B ∩ C = {3}</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>B</b> = {2, 3, 4}, &nbsp; <b>C</b> = {3, 5}</div>
                    <div class="bb-line" style="margin-top:6px;">Common elements in both sets:</div>
                    <div class="bb-pill-magenta" style="font-size:16px; margin-top:8px;">B ∩ C = {3}</div>
                  </div>
                `,
                audioScriptTa: "Step 2: Find B intersection C. The only common element between set B and set C is 3. So B intersection C equals 3.",
                audioScriptEn: "Step 2: Find B intersection C. The only common element between set B and set C is 3. So B intersection C equals 3."
              },
              {
                stepNum: 3,
                badge: "③ Find A × (B ∩ C) [Left-Hand Side]",
                badgeEn: "③ Find A × (B ∩ C) [Left-Hand Side]",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A</b> = {0, 1}, &nbsp; <b>B ∩ C</b> = {3}</div>
                    <div class="bb-line" style="margin-top:4px;">Pair each element of A with elements of B intersection C:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px; font-size:15px;">
                      A × (B ∩ C) = {(0, 3), (1, 3)} &nbsp; <span style="color:#fde047; font-weight:800;">---- (1)</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A</b> = {0, 1}, &nbsp; <b>B ∩ C</b> = {3}</div>
                    <div class="bb-line" style="margin-top:4px;">Pair each element of A with elements of B intersection C:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px; font-size:15px;">
                      A × (B ∩ C) = {(0, 3), (1, 3)} &nbsp; <span style="color:#fde047; font-weight:800;">---- (1)</span>
                    </div>
                  </div>
                `,
                audioScriptTa: "Step 3: Find Left Hand Side A cross B intersection C. Pairing elements gives ordered pairs (0, 3) and (1, 3). Mark this as equation 1.",
                audioScriptEn: "Step 3: Find Left Hand Side A cross B intersection C. Pairing elements gives ordered pairs (0, 3) and (1, 3). Mark this as equation 1."
              },
              {
                stepNum: 4,
                badge: "④ Find A × B and A × C",
                badgeEn: "④ Find A × B and A × C",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A × B</b> = {(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)}</div>
                    <div class="bb-line" style="margin-top:6px;">• <b>A × C</b> = {(0, 3), (0, 5), (1, 3), (1, 5)}</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">• <b>A × B</b> = {(0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4)}</div>
                    <div class="bb-line" style="margin-top:6px;">• <b>A × C</b> = {(0, 3), (0, 5), (1, 3), (1, 5)}</div>
                  </div>
                `,
                audioScriptTa: "Step 4: Find the Cartesian products A cross B and A cross C.",
                audioScriptEn: "Step 4: Find the Cartesian products A cross B and A cross C."
              },
              {
                stepNum: 5,
                badge: "⑤ Find (A × B) ∩ (A × C) [Right-Hand Side]",
                badgeEn: "⑤ Find (A × B) ∩ (A × C) [Right-Hand Side]",
                chalkHtml: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">Common intersection pairs in both sets:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px; font-size:15px;">
                      (A × B) ∩ (A × C) = {(0, 3), (1, 3)} &nbsp; <span style="color:#fde047; font-weight:800;">---- (2)</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-box-cyan">
                    <div class="bb-line">Common intersection pairs in both sets:</div>
                    <div class="bb-pill-magenta" style="margin-top:8px; font-size:15px;">
                      (A × B) ∩ (A × C) = {(0, 3), (1, 3)} &nbsp; <span style="color:#fde047; font-weight:800;">---- (2)</span>
                    </div>
                  </div>
                `,
                audioScriptTa: "Step 5: Find the intersection of A cross B and A cross C. The common pairs are (0, 3) and (1, 3). Mark this as equation 2.",
                audioScriptEn: "Step 5: Find the intersection of A cross B and A cross C. The common pairs are (0, 3) and (1, 3). Mark this as equation 2."
              },
              {
                stepNum: 6,
                badge: "⑥ Compare both sides",
                badgeEn: "⑥ Compare both sides",
                chalkHtml: `
                  <div class="bb-compare-container">
                    <div class="bb-compare-col">
                      <div class="bb-compare-title">Left-Hand Side (L.H.S)</div>
                      <div class="bb-pill-magenta">{(0, 3), (1, 3)}</div>
                    </div>
                    <div class="bb-compare-eq">=</div>
                    <div class="bb-compare-col">
                      <div class="bb-compare-title">Right-Hand Side (R.H.S)</div>
                      <div class="bb-pill-magenta">{(0, 3), (1, 3)}</div>
                    </div>
                  </div>
                  <div class="bb-banner-ribbon" style="margin-top:16px;">
                    Hence, A × (B ∩ C) = (A × B) ∩ (A × C) &nbsp; ✓
                  </div>
                  <div class="bb-sticky-note" style="margin-top:12px;">
                    💡 From (1) and (2), L.H.S equals R.H.S. Hence verified!
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-compare-container">
                    <div class="bb-compare-col">
                      <div class="bb-compare-title">Left-Hand Side (L.H.S)</div>
                      <div class="bb-pill-magenta">{(0, 3), (1, 3)}</div>
                    </div>
                    <div class="bb-compare-eq">=</div>
                    <div class="bb-compare-col">
                      <div class="bb-compare-title">Right-Hand Side (R.H.S)</div>
                      <div class="bb-pill-magenta">{(0, 3), (1, 3)}</div>
                    </div>
                  </div>
                  <div class="bb-banner-ribbon" style="margin-top:16px;">
                    Hence, A × (B ∩ C) = (A × B) ∩ (A × C) &nbsp; ✓
                  </div>
                  <div class="bb-sticky-note" style="margin-top:12px;">
                    💡 From (1) and (2), L.H.S equals R.H.S. Hence verified!
                  </div>
                `,
                audioScriptTa: "Step 6: Comparing equations 1 and 2, both sides have identical ordered pairs. L.H.S equals R.H.S. Hence verified!",
                audioScriptEn: "Step 6: Comparing equations 1 and 2, both sides have identical ordered pairs. L.H.S equals R.H.S. Hence verified!"
              }
            ]
          }
        }
      ]
    },

    // -------------------------------------------------------------
    // Section 2: Relations (Exercise 1.2)
    // -------------------------------------------------------------
    {
      id: "sec_em_2",
      title: "Exercise 1.2: Relations, Domain and Range",
      author: "Chapter 1: Relations and Functions",
      questions: [
        {
          id: "m_em_2_1",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.2 (Q1): Identifying Relations from Set A to Set B",
            engTitle: "Exercise 1.2 (Q1): Identifying Relations from Set A to Set B",
            steps: [
              {
                stepNum: 1,
                badge: "① Definition of a Relation",
                badgeEn: "① Definition of a Relation",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Fundamental Definition of a Relation</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Sets:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff;">• A = {1, 2, 3, 7}</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;">• B = {3, 0, -1, 7}</div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Rule (Condition for a Relation):</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">A relation R from A to B must be a <b>subset of A × B</b> (R ⊆ A × B).</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; font-weight:700; margin-top:4px;">Every pair (a, b) in R must satisfy: <b>a ∈ A</b> and <b>b ∈ B</b>.</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Fundamental Definition of a Relation</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Sets:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff;">• A = {1, 2, 3, 7}</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;">• B = {3, 0, -1, 7}</div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Rule (Condition for a Relation):</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">A relation R from A to B must be a <b>subset of A × B</b> (R ⊆ A × B).</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; font-weight:700; margin-top:4px;">Every pair (a, b) in R must satisfy: <b>a ∈ A</b> and <b>b ∈ B</b>.</div>
                  </div>
                `,
                audioScriptEn: "Hello children! In Exercise 1.2, we learn what a relation is. A relation from set A to set B is simply a subset of the Cartesian product A cross B. That means, for every ordered pair (a, b) in the relation, the first element 'a' MUST belong to set A, and the second element 'b' MUST belong to set B. Let us check the three given sets on our blackboard.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! பயிற்சி 1.2-ல் உறவுகள் பற்றிப் பார்க்கிறோம். A-லிருந்து B-க்கான ஓர் உறவு என்பது A பெருக்கல் B-ன் உட்கணமாக இருக்க வேண்டும். அதாவது வரிசைச் சோடியில் உள்ள முதல் உறுப்பு A-யிலும், இரண்டாம் உறுப்பு B-யிலும் இருக்க வேண்டும். இப்போது கொடுக்கப்பட்ட மூன்று கணங்களையும் ஒவ்வொன்றாகச் சோதிப்போம்."
              },
              {
                stepNum: 2,
                badge: "② Check R₁ = {(2, 1), (7, 1)}",
                badgeEn: "② Check R₁ = {(2, 1), (7, 1)}",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Checking R₁ = {(2, 1), (7, 1)}</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Look at the second element: <b>1</b></div>
                    <div class="bb-line" style="font-size:16px; color:#f87171; font-weight:700; margin-top:6px;">
                      Is 1 in set B? &nbsp;➔&nbsp; 1 ∉ B = {3, 0, -1, 7}
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">Therefore, (2, 1) ∉ A × B.</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#f87171; margin-top:8px;">
                      ∴ R₁ is NOT a relation from A to B.
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Checking R₁ = {(2, 1), (7, 1)}</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Look at the second element: <b>1</b></div>
                    <div class="bb-line" style="font-size:16px; color:#f87171; font-weight:700; margin-top:6px;">
                      Is 1 in set B? &nbsp;➔&nbsp; 1 ∉ B = {3, 0, -1, 7}
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">Therefore, (2, 1) ∉ A × B.</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#f87171; margin-top:8px;">
                      ∴ R₁ is NOT a relation from A to B.
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Look at R1: it has pairs (2, 1) and (7, 1). Look at the second element, which is 1. Is 1 present in set B? No! Set B is {3, 0, -1, 7}. Since 1 does not belong to set B, (2, 1) is not in A cross B. Therefore, R1 is NOT a relation from A to B.",
                audioScriptTa: "படி 2. R1-ஐப் பாருங்கள்: இதில் (2, 1) மற்றும் (7, 1) உள்ளன. இரண்டாம் உறுப்பான 1 என்ற எண் B கணத்தில் உள்ளதா? இல்லை! எனவே (2, 1) என்ற சோடி A பெருக்கல் B-ல் இல்லை. இதனால் R1 என்பது ஓர் உறவு அல்ல!"
              },
              {
                stepNum: 3,
                badge: "③ Check R₂ = {(-1, 1)}",
                badgeEn: "③ Check R₂ = {(-1, 1)}",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Checking R₂ = {(-1, 1)}</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Look at the elements of (-1, 1):</div>
                    <div class="bb-line" style="font-size:16px; color:#f87171; font-weight:700; margin-top:6px;">
                      • -1 ∉ A = {1, 2, 3, 7} &nbsp;(First element not in A)<br>
                      • 1 ∉ B = {3, 0, -1, 7} &nbsp;&nbsp;(Second element not in B)
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#f87171; margin-top:8px;">
                      ∴ R₂ is NOT a relation from A to B.
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Checking R₂ = {(-1, 1)}</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Look at the elements of (-1, 1):</div>
                    <div class="bb-line" style="font-size:16px; color:#f87171; font-weight:700; margin-top:6px;">
                      • -1 ∉ A = {1, 2, 3, 7} &nbsp;(First element not in A)<br>
                      • 1 ∉ B = {3, 0, -1, 7} &nbsp;&nbsp;(Second element not in B)
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#f87171; margin-top:8px;">
                      ∴ R₂ is NOT a relation from A to B.
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Look at R2: it has (-1, 1). Here, minus 1 is not in set A, and 1 is not in set B! Both elements fail! Therefore, R2 is NOT a relation.",
                audioScriptTa: "படி 3. R2-ல் உள்ள (-1, 1) சோடியைப் பாருங்கள். முதல் உறுப்பான -1 கணம் A-ல் இல்லை, இரண்டாம் உறுப்பான 1 கணம் B-ல் இல்லை. எனவே R2 என்பதும் ஓர் உறவு அல்ல!"
              },
              {
                stepNum: 4,
                badge: "④ Check R₃ = {(2, -1), (7, 7), (1, 3)}",
                badgeEn: "④ Check R₃ = {(2, -1), (7, 7), (1, 3)}",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Checking R₃ = {(2, -1), (7, 7), (1, 3)}</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Testing each ordered pair:</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:4px;">• (2, -1): 2 ∈ A and -1 ∈ B &nbsp;✔ Valid!</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:3px;">• (7, 7): &nbsp;&nbsp;7 ∈ A and 7 ∈ B &nbsp;&nbsp;✔ Valid!</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:3px;">• (1, 3): &nbsp;&nbsp;1 ∈ A and 3 ∈ B &nbsp;&nbsp;✔ Valid!</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:8px;">
                      All pairs belong to A × B &nbsp;⇒&nbsp; R₃ ⊆ A × B!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Checking R₃ = {(2, -1), (7, 7), (1, 3)}</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Testing each ordered pair:</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:4px;">• (2, -1): 2 ∈ A and -1 ∈ B &nbsp;✔ Valid!</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:3px;">• (7, 7): &nbsp;&nbsp;7 ∈ A and 7 ∈ B &nbsp;&nbsp;✔ Valid!</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:3px;">• (1, 3): &nbsp;&nbsp;1 ∈ A and 3 ∈ B &nbsp;&nbsp;✔ Valid!</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:8px;">
                      All pairs belong to A × B &nbsp;⇒&nbsp; R₃ ⊆ A × B!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4. Now look at R3: it has three pairs: (2, -1), (7, 7), and (1, 3). For every pair, the first element is in A and the second is in B! All pairs belong to A cross B! Therefore, R3 is a relation from A to B.",
                audioScriptTa: "படி 4. R3-ஐப் பாருங்கள்: இதில் உள்ள (2, -1), (7, 7), (1, 3) ஆகிய மூன்று சோடிகளிலுமே முதல் உறுப்பு A-யிலும், இரண்டாம் உறுப்பு B-யிலும் உள்ளன! எனவே R3 என்பது A பெருக்கல் B-ன் உட்கணம் ஆகும். இதனால் R3 என்பது ஓர் உறவு ஆகும்!"
              },
              {
                stepNum: 5,
                badge: "⑤ Final Summary",
                badgeEn: "⑤ Final Summary",
                chalkHtml: `
                  <div style="padding:14px 18px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ FINAL CONCLUSION ⭐</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:8px; text-align:left;">
                      1. <b>R₁</b> is NOT a relation (1 ∉ B)<br>
                      2. <b>R₂</b> is NOT a relation (-1 ∉ A, 1 ∉ B)<br>
                      3. <b>R₃ is a valid relation from A to B</b> (R₃ ⊆ A × B)
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div style="padding:14px 18px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ FINAL CONCLUSION ⭐</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:8px; text-align:left;">
                      1. <b>R₁</b> is NOT a relation (1 ∉ B)<br>
                      2. <b>R₂</b> is NOT a relation (-1 ∉ A, 1 ∉ B)<br>
                      3. <b>R₃ is a valid relation from A to B</b> (R₃ ⊆ A × B)
                    </div>
                  </div>
                `,
                audioScriptEn: "To conclude: R1 is not a relation, R2 is not a relation, and R3 is a valid relation! Look at the chalkboard for our final summary. Excellent job children!",
                audioScriptTa: "முடிவாக: R1 உறவல்ல, R2 உறவல்ல, R3 மட்டுமே சரியான உறவு ஆகும்! கரும்பலகையில் நமது இறுதி விடை தெளிவாக உள்ளது. மிகச் சிறப்பு குழந்தைகளே!"
              }
            ]
          },
          q: "Let A = {1,&nbsp;2,&nbsp;3,&nbsp;7} and B = {3,&nbsp;0,&nbsp;-1,&nbsp;7}. Which of the following are relations from A to B?<br><div style='margin:6px 0 6px 18px;'>1. R₁ = {(2,&nbsp;1), (7,&nbsp;1)}<br>2. R₂ = {(-1,&nbsp;1)}<br>3. R₃ = {(2,&nbsp;-1), (7,&nbsp;7), (1,&nbsp;3)}</div>",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            <div style="margin:4px 0 4px 18px;">
              A × B = {(1,3), (1,0), (1,-1), (1,7), (2,3), (2,0), (2,-1), (2,7), (3,3), (3,0), (3,-1), (3,7), (7,3), (7,0), (7,-1), (7,7)}
            </div><br>
            <b>1. R₁ = {(2, 1), (7, 1)}:</b><br>
            <div style="margin:4px 0 4px 18px;">
              Here 1 ∉ B. So (2, 1) ∉ A × B.<br>
              Therefore, R₁ is not a subset of A × B.<br>
              <b>Hence, R₁ is not a relation.</b>
            </div><br>
            <b>2. R₂ = {(-1, 1)}:</b><br>
            <div style="margin:4px 0 4px 18px;">
              Here -1 ∉ A and 1 ∉ B. So (-1, 1) ∉ A × B.<br>
              <b>Hence, R₂ is not a relation.</b>
            </div><br>
            <b>3. R₃ = {(2, -1), (7, 7), (1, 3)}:</b><br>
            <div style="margin:4px 0 4px 18px;">
              All ordered pairs belong to A × B (R₃ ⊆ A × B).<br>
              <b>Hence, R₃ is a relation from A to B.</b>
            </div>
          </div>`,
          explanation: "A subset of the Cartesian product A × B is called a relation from A to B."
        },
        {
          id: "m_em_2_2",
          videoUrl: "https://youtu.be/zyRPNDJQD0Q",
          type: "2m",
          mark: "2 Marks",
          examYear: "2023",
          examTag: "2023*",
          isImportant: true,
          q: "A relation R is given by {(x, y) | y = x + 3, x ∈ {0,&nbsp;1,&nbsp;2,&nbsp;3,&nbsp;4,&nbsp;5}}. Determine its Domain and Range.",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given equation: y = x + 3<br>
            <div style="margin:4px 0 4px 18px;">
              • For x = 0 ⇒ y = 0 + 3 = 3 ⇒ (0, 3)<br>
              • For x = 1 ⇒ y = 1 + 3 = 4 ⇒ (1, 4)<br>
              • For x = 2 ⇒ y = 2 + 3 = 5 ⇒ (2, 5)<br>
              • For x = 3 ⇒ y = 3 + 3 = 6 ⇒ (3, 6)<br>
              • For x = 4 ⇒ y = 4 + 3 = 7 ⇒ (4, 7)<br>
              • For x = 5 ⇒ y = 5 + 3 = 8 ⇒ (5, 8)
            </div><br>
            Relation in roster form:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              R = {(0,&nbsp;3), (1,&nbsp;4), (2,&nbsp;5), (3,&nbsp;6), (4,&nbsp;7), (5,&nbsp;8)}
            </div><br>
            <b>Domain of R = {0,&nbsp;1,&nbsp;2,&nbsp;3,&nbsp;4,&nbsp;5}</b><br>
            <b>Range of R = {3,&nbsp;4,&nbsp;5,&nbsp;6,&nbsp;7,&nbsp;8}</b>
          </div>`,
          explanation: "Domain contains all first elements and Range contains all second elements of the relation.",
          blackboard: {
            title: "Exercise 1.2 (Q3): Finding Domain and Range of Relation R",
            engTitle: "Exercise 1.2 (Q3): Finding Domain and Range of Relation R",
            steps: [
              {
                stepNum: 1,
                badge: "① Given Equation & Domain Values",
                badgeEn: "① Given Equation & Domain Values",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Given Condition & Permissible Values of x</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Rule (Equation):</div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#fde047; margin:6px 0;">
                      y = x + 3
                    </div>
                    <div class="bb-line" style="font-size:15px; font-weight:700; color:#ffffff;">
                      where x ∈ {0, 1, 2, 3, 4, 5}
                    </div>
                  </div>
                  <div class="bb-box-blue" style="margin-top:10px;">
                    <div class="bb-line">Substitute each value of x into y = x + 3 to compute y and form ordered pairs (x, y).</div>
                  </div>
                `,
                audioScriptEn: "Step 1: Write down the given relation condition and values of x. The equation is y equals x plus 3, with x belonging to the set 0, 1, 2, 3, 4, and 5. We will substitute each value of x into the equation to find y."
              },
              {
                stepNum: 2,
                badge: "② Compute y & Ordered Pairs",
                badgeEn: "② Compute y & Ordered Pairs",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Calculate y for each x</div>
                  <div class="bb-grid-2">
                    <div class="bb-box-cyan">
                      <div class="bb-line">• For x = 0: y = 0 + 3 = <b>3</b> ➔ <b style="color:#fde047;">(0, 3)</b></div>
                      <div class="bb-line" style="margin-top:6px;">• For x = 1: y = 1 + 3 = <b>4</b> ➔ <b style="color:#fde047;">(1, 4)</b></div>
                      <div class="bb-line" style="margin-top:6px;">• For x = 2: y = 2 + 3 = <b>5</b> ➔ <b style="color:#fde047;">(2, 5)</b></div>
                    </div>
                    <div class="bb-box-cyan">
                      <div class="bb-line">• For x = 3: y = 3 + 3 = <b>6</b> ➔ <b style="color:#fde047;">(3, 6)</b></div>
                      <div class="bb-line" style="margin-top:6px;">• For x = 4: y = 4 + 3 = <b>7</b> ➔ <b style="color:#fde047;">(4, 7)</b></div>
                      <div class="bb-line" style="margin-top:6px;">• For x = 5: y = 5 + 3 = <b>8</b> ➔ <b style="color:#fde047;">(5, 8)</b></div>
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2: Substitute each x into y equals x plus 3. For x equals 0, y is 3, giving pair 0 comma 3. For x equals 1, y is 4, pair 1 comma 4. For x equals 2, y is 5, pair 2 comma 5. For x equals 3, y is 6, pair 3 comma 6. For x equals 4, y is 7, pair 4 comma 7. For x equals 5, y is 8, pair 5 comma 8."
              },
              {
                stepNum: 3,
                badge: "③ Relation R in Roster Form",
                badgeEn: "③ Relation R in Roster Form",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Relation R in Roster Form</div>
                  <div class="bb-box-green">
                    <div class="bb-box-title" style="color:#86efac;">Collect all computed ordered pairs:</div>
                    <div class="bb-pill-magenta" style="font-size:16px; margin:8px 0; font-weight:800; line-height:1.7;">
                      R = {(0, 3), (1, 4), (2, 5), (3, 6), (4, 7), (5, 8)}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3: Write relation R as a set of ordered pairs. R equals set of pairs: 0 comma 3, 1 comma 4, 2 comma 5, 3 comma 6, 4 comma 7, and 5 comma 8."
              },
              {
                stepNum: 4,
                badge: "④ Determine the Domain",
                badgeEn: "④ Determine the Domain",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Find the Domain of R</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Definition of Domain:</div>
                    <div class="bb-line">The set of all <b>first coordinates</b> of the ordered pairs in relation R.</div>
                    <div class="bb-line" style="margin-top:6px;">First coordinates: <b>0, 1, 2, 3, 4, 5</b></div>
                  </div>
                  <div class="bb-box-green" style="margin-top:10px;">
                    <div class="bb-pill-magenta" style="font-size:18px; font-weight:800;">
                      ⭐ Domain = {0, 1, 2, 3, 4, 5}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4: Find the domain. The domain consists of all first coordinates from the ordered pairs in relation R. These first coordinates are 0, 1, 2, 3, 4, and 5. Therefore, Domain equals set 0, 1, 2, 3, 4, and 5."
              },
              {
                stepNum: 5,
                badge: "⑤ Determine the Range & Final Answer",
                badgeEn: "⑤ Determine the Range & Final Answer",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 5: Find the Range of R and Box the Answer</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Definition of Range:</div>
                    <div class="bb-line">The set of all <b>second coordinates</b> of the ordered pairs in relation R.</div>
                    <div class="bb-line" style="margin-top:6px;">Second coordinates: <b>3, 4, 5, 6, 7, 8</b></div>
                  </div>
                  <div class="bb-box-cyan" style="margin-top:10px; border:2px solid #38bdf8;">
                    <div class="bb-box-title" style="color:#38bdf8; font-size:15px;">⭐ Final Answer:</div>
                    <div style="font-size:17px; font-weight:800; color:#ffffff; line-height:1.8; margin-top:6px;">
                      <div>• Domain = {0, 1, 2, 3, 4, 5}</div>
                      <div>• Range = {3, 4, 5, 6, 7, 8}</div>
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 5: Find the range and write the final boxed answer. The range is the set of all second coordinates in relation R, which are 3, 4, 5, 6, 7, and 8. Therefore, Range equals set 3, 4, 5, 6, 7, and 8. Box both answers cleanly for full 2 marks."
              }
            ]
          }
        },
        {
          id: "m_em_2_3",
          videoUrl: "https://youtu.be/dCyiAdWQEmg",
          type: "5m",
          mark: "5 Marks",
          blackboard: {
            title: "Exercise 1.2 (Q4): Representing Relation by Arrow Diagram, Graph and Ordered Pairs",
            engTitle: "Exercise 1.2 (Q4): Representing Relation by Arrow Diagram, Graph and Ordered Pairs",
            steps: [
              {
                stepNum: 1,
                badge: "① Given Rule & Find Pairs",
                badgeEn: "① Given Rule & Find Pairs",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Given Sets & Relation Rule</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Problem:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• Set X = {2, 3, 4, 5}</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:2px;">• Set Y = {1, 2, 3, 4}</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#fde047; margin-top:6px;">
                      Rule: x = 2y &nbsp;⇒&nbsp; y = x / 2
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Testing each x ∈ X:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• For x = 2 ➔ y = 2/2 = <b>1 ∈ Y</b> &nbsp;➔&nbsp; <b style="color:#86efac;">(2, 1)</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:2px;">• For x = 3 ➔ y = 3/2 = 1.5 ∉ Y &nbsp;(no pair)</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:2px;">• For x = 4 ➔ y = 4/2 = <b>2 ∈ Y</b> &nbsp;➔&nbsp; <b style="color:#86efac;">(4, 2)</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:2px;">• For x = 5 ➔ y = 5/2 = 2.5 ∉ Y &nbsp;(no pair)</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Given Sets & Relation Rule</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Problem:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• Set X = {2, 3, 4, 5}</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:2px;">• Set Y = {1, 2, 3, 4}</div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#fde047; margin-top:6px;">
                      Rule: x = 2y &nbsp;⇒&nbsp; y = x / 2
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Testing each x ∈ X:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• For x = 2 ➔ y = 2/2 = <b>1 ∈ Y</b> &nbsp;➔&nbsp; <b style="color:#86efac;">(2, 1)</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:2px;">• For x = 3 ➔ y = 3/2 = 1.5 ∉ Y &nbsp;(no pair)</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:2px;">• For x = 4 ➔ y = 4/2 = <b>2 ∈ Y</b> &nbsp;➔&nbsp; <b style="color:#86efac;">(4, 2)</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:2px;">• For x = 5 ➔ y = 5/2 = 2.5 ∉ Y &nbsp;(no pair)</div>
                  </div>
                `,
                audioScriptEn: "Hello children! This is a classic 5-mark question from Exercise 1.2. We are given Set X with elements 2, 3, 4, 5, and Set Y with elements 1, 2, 3, 4. The rule is x equals 2y, which means y equals x divided by 2. When x is 2, y is 1, which belongs to Y: so we get (2, 1). When x is 3, y is 1.5, which is not an integer in Y. When x is 4, y is 2, which gives (4, 2). When x is 5, y is 2.5, not in Y. So our relation has only two pairs: (2, 1) and (4, 2).",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! இது 5 மதிப்பெண் வினாவாகும். X கணத்தில் 2, 3, 4, 5 மற்றும் Y கணத்தில் 1, 2, 3, 4 உள்ளன. விதி x சமம் 2y, அதாவது y சமம் x வகுத்தல் 2. x சமம் 2 எனில் y சமம் 1 (Y-ல் உள்ளது), எனவே (2, 1). x சமம் 4 எனில் y சமம் 2 (Y-ல் உள்ளது), எனவே (4, 2). 3 மற்றும் 5-க்கு முழு எண்கள் கிடைக்காததால், உறவில் (2, 1) மற்றும் (4, 2) ஆகிய இரண்டு சோடிகள் மட்டுமே உள்ளன!"
              },
              {
                stepNum: 2,
                badge: "② Representation 1: Set of Ordered Pairs",
                badgeEn: "② Representation 1: Set of Ordered Pairs",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">(1) Set of Ordered Pairs (Roster Form)</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; text-align:center;">
                      R = {(2, 1), (4, 2)}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">(1) Set of Ordered Pairs (Roster Form)</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; text-align:center;">
                      R = {(2, 1), (4, 2)}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. The first representation is the Set of Ordered Pairs. We write the pairs inside curly brackets: R equals set containing (2, 1) and (4, 2).",
                audioScriptTa: "படி 2. முதல் முறை: வரிசைச் சோடிகளின் கணம். R சமம் கன அடைப்புக்குள் (2, 1) மற்றும் (4, 2) ஆகும்."
              },
              {
                stepNum: 3,
                badge: "③ Representation 2: Arrow Diagram",
                badgeEn: "③ Representation 2: Arrow Diagram",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">(2) Arrow Diagram Representation</div>
                  <div class="bb-box-blue" style="text-align:center;">
                    <div style="display:flex; justify-content:center; align-items:center; gap:30px; margin:10px 0;">
                      <div style="border:2px solid #38bdf8; border-radius:30px; padding:10px 16px; background:rgba(0,0,0,0.3);">
                        <div style="color:#38bdf8; font-weight:800; margin-bottom:6px;">Set X</div>
                        <div>2 ➔</div>
                        <div style="color:#94a3b8;">3</div>
                        <div>4 ➔</div>
                        <div style="color:#94a3b8;">5</div>
                      </div>
                      <div style="font-size:22px; color:#fde047;">➔</div>
                      <div style="border:2px solid #4ade80; border-radius:30px; padding:10px 16px; background:rgba(0,0,0,0.3);">
                        <div style="color:#4ade80; font-weight:800; margin-bottom:6px;">Set Y</div>
                        <div>➔ 1</div>
                        <div>➔ 2</div>
                        <div style="color:#94a3b8;">3</div>
                        <div style="color:#94a3b8;">4</div>
                      </div>
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1;">Arrows connect: 2 ➔ 1 and 4 ➔ 2. Elements 3 and 5 in X have no arrows.</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">(2) Arrow Diagram Representation</div>
                  <div class="bb-box-blue" style="text-align:center;">
                    <div style="display:flex; justify-content:center; align-items:center; gap:30px; margin:10px 0;">
                      <div style="border:2px solid #38bdf8; border-radius:30px; padding:10px 16px; background:rgba(0,0,0,0.3);">
                        <div style="color:#38bdf8; font-weight:800; margin-bottom:6px;">Set X</div>
                        <div>2 ➔</div>
                        <div style="color:#94a3b8;">3</div>
                        <div>4 ➔</div>
                        <div style="color:#94a3b8;">5</div>
                      </div>
                      <div style="font-size:22px; color:#fde047;">➔</div>
                      <div style="border:2px solid #4ade80; border-radius:30px; padding:10px 16px; background:rgba(0,0,0,0.3);">
                        <div style="color:#4ade80; font-weight:800; margin-bottom:6px;">Set Y</div>
                        <div>➔ 1</div>
                        <div>➔ 2</div>
                        <div style="color:#94a3b8;">3</div>
                        <div style="color:#94a3b8;">4</div>
                      </div>
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1;">Arrows connect: 2 ➔ 1 and 4 ➔ 2. Elements 3 and 5 in X have no arrows.</div>
                  </div>
                `,
                audioScriptEn: "Step 3. The second representation is the Arrow Diagram. Draw two ovals: the left oval for Set X with elements 2, 3, 4, 5, and the right oval for Set Y with elements 1, 2, 3, 4. Draw an arrow from 2 to 1, and an arrow from 4 to 2. Notice that 3 and 5 have no arrows.",
                audioScriptTa: "படி 3. இரண்டாம் முறை: அம்பு வரைபடம். இடதுபுறம் X கணத்திற்கான நீள்வட்டமும், வலதுபுறம் Y கணத்திற்கான நீள்வட்டமும் வரைவோம். 2-லிருந்து 1-க்கும், 4-லிருந்து 2-க்கும் அம்புக்குறிகள் இடுவோம். 3 மற்றும் 5-க்கு அம்புக்குறி கிடையாது."
              },
              {
                stepNum: 4,
                badge: "④ Representation 3: Cartesian Graph & Summary",
                badgeEn: "④ Representation 3: Cartesian Graph & Summary",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">(3) Graph Representation on Cartesian Plane</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Plot the two points on the XY axes:</div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin:8px 0;">
                      • Point A: (2, 1) &nbsp;&nbsp;|&nbsp;&nbsp; • Point B: (4, 2)
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1;">Both points lie on the line x = 2y.</div>
                  </div>
                  <div style="margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ 5 MARKS FULL CONCLUSION ⭐</div>
                    <div style="font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;">
                      Relation R = {(2, 1), (4, 2)} successfully represented by all 3 methods!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">(3) Graph Representation on Cartesian Plane</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Plot the two points on the XY axes:</div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin:8px 0;">
                      • Point A: (2, 1) &nbsp;&nbsp;|&nbsp;&nbsp; • Point B: (4, 2)
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1;">Both points lie on the line x = 2y.</div>
                  </div>
                  <div style="margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ 5 MARKS FULL CONCLUSION ⭐</div>
                    <div style="font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;">
                      Relation R = {(2, 1), (4, 2)} successfully represented by all 3 methods!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4. The third representation is the Graph. On the coordinate plane, plot the points (2, 1) and (4, 2). We have now successfully represented the relation in all three forms: ordered pairs, arrow diagram, and graph! Excellent work, children!",
                audioScriptTa: "படி 4. மூன்றாம் முறை: வரைபடம். கார்ட்டீசியன் தளத்தில் (2, 1) மற்றும் (4, 2) ஆகிய இரண்டு புள்ளிகளையும் குறிக்க வேண்டும். நாம் உறவினை வரிசைச் சோடிகள், அம்பு வரைபடம், வரைபடம் என மூன்று முறைகளிலும் வெற்றிகரமாகக் குறித்துவிட்டோம். மிகச் சிறப்பு குழந்தைகளே!"
              }
            ]
          },
          examYear: "2020",
          examTag: "2020*",
          isImportant: true,
          q: "Represent the relation by: (1) An Arrow diagram (2) A Graph (3) A Set in roster form:<br><div style='margin:6px 0 6px 18px; font-weight:700;'>{(x, y) | x = 2y, x ∈ {2,&nbsp;3,&nbsp;4,&nbsp;5}, y ∈ {1,&nbsp;2,&nbsp;3,&nbsp;4}}</div>",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given formula: x = 2y ⇒ y = x / 2<br>
            Given domain elements x ∈ {2,&nbsp;3,&nbsp;4,&nbsp;5} and co-domain elements y ∈ {1,&nbsp;2,&nbsp;3,&nbsp;4}:<br>
            <div style="margin:4px 0 4px 18px;">
              • For x = 2 ⇒ y = 2 / 2 = 1 ∈ y ⇒ <b>(2, 1)</b><br>
              • For x = 3 ⇒ y = 3 / 2 = 1.5 ∉ y (Not in set y)<br>
              • For x = 4 ⇒ y = 4 / 2 = 2 ∈ y ⇒ <b>(4, 2)</b><br>
              • For x = 5 ⇒ y = 5 / 2 = 2.5 ∉ y (Not in set y)
            </div><br>
            <b>1. Set in Roster Form:</b><br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              R = {(2,&nbsp;1), (4,&nbsp;2)}
            </div><br>
            <b>2. Arrow Diagram:</b> See Diagram (i) below (arrows connect 2 ➔ 1 and 4 ➔ 2).<br><br>
            <b>3. Graph:</b> See Cartesian Graph (ii) below (points (2, 1) and (4, 2) plotted on coordinate axes).
          </div>`,
          explanation: "Only elements satisfying the condition x = 2y form pairs in the relation.",
          diagramSvg: `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:14px; width:100%; margin:8px 0;">
            <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:12px; box-shadow:0 1px 4px rgba(0,0,0,0.04); text-align:center;">
              <div style="font-size:12.5px; font-weight:700; color:#1e3a8a; margin-bottom:8px;">🎯 (i) Arrow Diagram</div>
              <svg viewBox="0 0 380 255" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff; border-radius:8px; display:block;">
                <defs>
                  <marker id="arrowhead_em_q1" markerWidth="8" markerHeight="7" refX="7" refY="3.5" orient="auto">
                    <polygon points="0 0, 8 3.5, 0 7" fill="#dc2626"/>
                  </marker>
                </defs>
                <text x="190" y="18" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">Relation: x = 2y</text>
                
                <!-- Ellipse X -->
                <ellipse cx="85" cy="132" rx="52" ry="85" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
                <text x="85" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8">X (Domain)</text>
                
                <text x="64" y="77" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e3a8a">2</text>
                <circle cx="112" cy="72" r="4" fill="#1e40af"/>

                <text x="64" y="117" text-anchor="middle" font-size="14" font-weight="600" fill="#64748b">3</text>
                <circle cx="112" cy="112" r="4" fill="#94a3b8"/>

                <text x="64" y="157" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e3a8a">4</text>
                <circle cx="112" cy="152" r="4" fill="#1e40af"/>

                <text x="64" y="197" text-anchor="middle" font-size="14" font-weight="600" fill="#64748b">5</text>
                <circle cx="112" cy="192" r="4" fill="#94a3b8"/>

                <!-- Ellipse Y -->
                <ellipse cx="295" cy="132" rx="52" ry="85" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
                <text x="295" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#15803d">Y (Co-domain)</text>

                <circle cx="268" cy="72" r="4" fill="#15803d"/>
                <text x="314" y="77" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">1</text>

                <circle cx="268" cy="112" r="4" fill="#15803d"/>
                <text x="314" y="117" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">2</text>

                <circle cx="268" cy="152" r="4" fill="#94a3b8"/>
                <text x="314" y="157" text-anchor="middle" font-size="14" font-weight="600" fill="#64748b">3</text>

                <circle cx="268" cy="192" r="4" fill="#94a3b8"/>
                <text x="314" y="197" text-anchor="middle" font-size="14" font-weight="600" fill="#64748b">4</text>

                <!-- Arrows -->
                <line x1="116" y1="72" x2="260" y2="72" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowhead_em_q1)"/>
                <line x1="116" y1="152" x2="260" y2="114" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowhead_em_q1)"/>

                <rect x="120" y="226" width="140" height="20" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
                <text x="190" y="240" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#047857">Range = {1, 2}</text>
              </svg>
            </div>

            <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:12px; box-shadow:0 1px 4px rgba(0,0,0,0.04); text-align:center;">
              <div style="font-size:12.5px; font-weight:700; color:#1e3a8a; margin-bottom:8px;">📊 (ii) Cartesian Graph</div>
              <svg viewBox="0 0 380 255" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff; border-radius:8px; display:block;">
                <text x="190" y="18" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">Scale: 1 unit = 1 grid</text>

                <!-- Grid -->
                <line x1="55" y1="53" x2="340" y2="53" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="55" y1="91" x2="340" y2="91" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="55" y1="129" x2="340" y2="129" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="55" y1="167" x2="340" y2="167" stroke="#e2e8f0" stroke-width="1"/>

                <line x1="101" y1="40" x2="101" y2="205" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="147" y1="40" x2="147" y2="205" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="193" y1="40" x2="193" y2="205" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="239" y1="40" x2="239" y2="205" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="285" y1="40" x2="285" y2="205" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="331" y1="40" x2="331" y2="205" stroke="#e2e8f0" stroke-width="1"/>

                <!-- Relation Guideline: x = 2y -->
                <line x1="55" y1="205" x2="331" y2="91" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="4,3"/>
                <text x="330" y="82" font-size="10.5" font-weight="bold" fill="#2563eb" text-anchor="end">x = 2y</text>

                <!-- Projections -->
                <line x1="147" y1="205" x2="147" y2="167" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,3"/>
                <line x1="55" y1="167" x2="147" y2="167" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,3"/>

                <line x1="239" y1="205" x2="239" y2="129" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,3"/>
                <line x1="55" y1="129" x2="239" y2="129" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,3"/>

                <!-- Axes -->
                <line x1="35" y1="205" x2="355" y2="205" stroke="#1e293b" stroke-width="2"/>
                <polygon points="355 201, 363 205, 355 209" fill="#1e293b"/>
                <text x="368" y="209" font-size="12" font-weight="bold" fill="#1e293b">X</text>
                <text x="22" y="209" font-size="12" font-weight="bold" fill="#64748b">X'</text>

                <line x1="55" y1="225" x2="55" y2="35" stroke="#1e293b" stroke-width="2"/>
                <polygon points="51 35, 55 27, 59 35" fill="#1e293b"/>
                <text x="55" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">Y</text>
                <text x="55" y="238" text-anchor="middle" font-size="12" font-weight="bold" fill="#64748b">Y'</text>

                <text x="44" y="219" font-size="11" font-weight="bold" fill="#475569">O</text>

                <!-- Numbers -->
                <text x="101" y="221" text-anchor="middle" font-size="11" fill="#475569">1</text>
                <text x="147" y="221" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">2</text>
                <text x="193" y="221" text-anchor="middle" font-size="11" fill="#475569">3</text>
                <text x="239" y="221" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">4</text>
                <text x="285" y="221" text-anchor="middle" font-size="11" fill="#475569">5</text>
                <text x="331" y="221" text-anchor="middle" font-size="11" fill="#475569">6</text>

                <text x="44" y="171" text-anchor="end" font-size="11" font-weight="bold" fill="#dc2626">1</text>
                <text x="44" y="133" text-anchor="end" font-size="11" font-weight="bold" fill="#dc2626">2</text>
                <text x="44" y="95" text-anchor="end" font-size="11" fill="#475569">3</text>
                <text x="44" y="57" text-anchor="end" font-size="11" fill="#475569">4</text>

                <!-- Points -->
                <circle cx="147" cy="167" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
                <rect x="156" y="154" width="46" height="20" rx="4" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
                <text x="179" y="168" text-anchor="middle" font-size="11" font-weight="bold" fill="#b91c1c">(2, 1)</text>

                <circle cx="239" cy="129" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
                <rect x="248" y="116" width="46" height="20" rx="4" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
                <text x="271" y="130" text-anchor="middle" font-size="11" font-weight="bold" fill="#b91c1c">(4, 2)</text>
              </svg>
            </div>
          </div>`,
          diagramCaption: "Diagrams: (i) Arrow Diagram for Relation x = 2y and (ii) Cartesian Graph of Points (2, 1), (4, 2)"
        }
      ]
    },

    // -------------------------------------------------------------
    // Section 3: Functions (Exercise 1.3)
    // -------------------------------------------------------------
    {
      id: "sec_em_3",
      title: "Exercise 1.3: Functions and Function Values",
      author: "Chapter 1: Relations and Functions",
      questions: [
        {
          id: "m_em_3_1",
          videoUrl: "https://youtu.be/p_3GBkMwmBo",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.3 (Q1): Domain, Co-domain, Range and Function Test",
            engTitle: "Exercise 1.3 (Q1): Domain, Co-domain, Range and Function Test",
            steps: [
              {
                stepNum: 1,
                badge: "① Relation Rule on N",
                badgeEn: "① Relation Rule on N",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand Rule y = 2x on Natural Numbers N</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Natural Numbers N = {1, 2, 3, 4, 5, ...}</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">Rule: y = 2x (each y is double of x)</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:6px;">
                      • x = 1 ➔ y = 2(1) = 2 &nbsp;➔ (1, 2)<br>
                      • x = 2 ➔ y = 2(2) = 4 &nbsp;➔ (2, 4)<br>
                      • x = 3 ➔ y = 2(3) = 6 &nbsp;➔ (3, 6)<br>
                      • x = 4 ➔ y = 2(4) = 8 &nbsp;➔ (4, 8)
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      f = {(1, 2), (2, 4), (3, 6), (4, 8), ...}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand Rule y = 2x on Natural Numbers N</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Natural Numbers N = {1, 2, 3, 4, 5, ...}</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">Rule: y = 2x (each y is double of x)</div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:6px;">
                      • x = 1 ➔ y = 2(1) = 2 &nbsp;➔ (1, 2)<br>
                      • x = 2 ➔ y = 2(2) = 4 &nbsp;➔ (2, 4)<br>
                      • x = 3 ➔ y = 2(3) = 6 &nbsp;➔ (3, 6)<br>
                      • x = 4 ➔ y = 2(4) = 8 &nbsp;➔ (4, 8)
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      f = {(1, 2), (2, 4), (3, 6), (4, 8), ...}
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! In Exercise 1.3, we begin functions. We are given the relation y equals 2x on natural numbers N. When x is 1, y is 2. When x is 2, y is 4. When x is 3, y is 6. So relation f is {(1, 2), (2, 4), (3, 6), ...}. Every natural number is doubled.",
                audioScriptTa: "வணக்கம் குழந்தைகளே! பயிற்சி 1.3-ல் சார்புகள் பற்றிப் படிக்கிறோம். இயல் எண்கள் N-ல் y சமம் 2x என்ற விதி கொடுக்கப்பட்டுள்ளது. x சமம் 1 எனில் y சமம் 2. x சமம் 2 எனில் y சமம் 4. எனவே f = {(1, 2), (2, 4), (3, 6), ...} என அமையும்."
              },
              {
                stepNum: 2,
                badge: "② Domain, Co-domain and Range",
                badgeEn: "② Domain, Co-domain and Range",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Determine Domain, Co-domain & Range</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• <b>Domain:</b> Set of all inputs x ∈ N ➔ <b style="color:#fde047;">N = {1, 2, 3, 4, ...}</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• <b>Co-domain:</b> The destination set N ➔ <b style="color:#67e8f9;">N = {1, 2, 3, 4, ...}</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• <b>Range:</b> Set of all outputs (even numbers) ➔ <b style="color:#86efac;">{2, 4, 6, 8, ...}</b></div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Determine Domain, Co-domain & Range</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• <b>Domain:</b> Set of all inputs x ∈ N ➔ <b style="color:#fde047;">N = {1, 2, 3, 4, ...}</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• <b>Co-domain:</b> The destination set N ➔ <b style="color:#67e8f9;">N = {1, 2, 3, 4, ...}</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• <b>Range:</b> Set of all outputs (even numbers) ➔ <b style="color:#86efac;">{2, 4, 6, 8, ...}</b></div>
                  </div>
                `,
                audioScriptEn: "Step 2. Let us find the Domain, Co-domain, and Range. Domain is the set of all input values: N = {1, 2, 3, 4, ...}. Co-domain is the entire destination set N. And Range is the set of all outputs: {2, 4, 6, 8, ...}, which are all even natural numbers.",
                audioScriptTa: "படி 2. மதிப்பகம், துணை மதிப்பகம் மற்றும் வீச்சகம் காண்போம். மதிப்பகம் என்பது உள்ளீடுகளின் கணம் N = {1, 2, 3, ...}. துணை மதிப்பகமும் N ஆகும். வீச்சகம் என்பது வெளியீடுகளின் கணம், அதாவது இரட்டை இயல் எண்கள் {2, 4, 6, 8, ...} ஆகும்."
              },
              {
                stepNum: 3,
                badge: "③ Is this Relation a Function?",
                badgeEn: "③ Is this Relation a Function?",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Verification of Function Definition</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Function Condition Check:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#86efac; margin-top:6px;">
                      Every element in the Domain N has a <b>unique (one and only one) image</b> in the Co-domain N.
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin-top:8px;">
                      ∴ Yes, this relation is a FUNCTION!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Verification of Function Definition</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Function Condition Check:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#86efac; margin-top:6px;">
                      Every element in the Domain N has a <b>unique (one and only one) image</b> in the Co-domain N.
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin-top:8px;">
                      ∴ Yes, this relation is a FUNCTION!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Is this relation a function? Yes! Because every element in Domain N has a unique image in Co-domain N. No element has two images. Therefore, this relation is a function!",
                audioScriptTa: "படி 3. இந்த உறவு ஒரு சார்பாகுமா? ஆம்! ஏனென்றால் மதிப்பகம் N-ல் உள்ள ஒவ்வொரு உறுப்பிற்கும் துணை மதிப்பகம் N-ல் ஒரே ஒரு நிழலுரு மட்டுமே உள்ளது. எனவே இந்த உறவு ஒரு சார்பாகும்!"
              }
            ]
          },
          examYear: "2023",
          examTag: "2023*",
          isImportant: true,
          q: "Let f = {(x, y) | x, y ∈ N and y = 2x} be a relation on N. Find the Domain, Co-domain and Range. Is this relation a function?",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given: Natural numbers N = {1,&nbsp;2,&nbsp;3,&nbsp;4,&nbsp;5,&nbsp;...} and y = 2x.<br>
            <div style="margin:4px 0 4px 18px;">
              • For x = 1 ⇒ y = 2(1) = 2 ⇒ (1, 2)<br>
              • For x = 2 ⇒ y = 2(2) = 4 ⇒ (2, 4)<br>
              • For x = 3 ⇒ y = 2(3) = 6 ⇒ (3, 6)<br>
              • For x = 4 ⇒ y = 2(4) = 8 ⇒ (4, 8)
            </div><br>
            In roster form:<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              f = {(1,&nbsp;2), (2,&nbsp;4), (3,&nbsp;6), (4,&nbsp;8), ...}
            </div><br>
            1. <b>Domain</b> = N = {1,&nbsp;2,&nbsp;3,&nbsp;4,&nbsp;...}<br>
            2. <b>Co-domain</b> = N = {1,&nbsp;2,&nbsp;3,&nbsp;4,&nbsp;...}<br>
            3. <b>Range</b> = {2,&nbsp;4,&nbsp;6,&nbsp;8,&nbsp;...} (Set of all even natural numbers)<br><br>
            <b>Is it a Function?</b><br>
            Every element x ∈ N has one and only one unique image y ∈ N.<br>
            <b>Therefore, this relation is a function.</b>
          </div>`,
          explanation: "Since each input has exactly one output, it satisfies the definition of a function."
        },
        {
          id: "m_em_3_2",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.3 (Q2): Evaluating Quadratic Function f(x) = x² - 5x + 6",
            engTitle: "Exercise 1.3 (Q2): Evaluating Quadratic Function f(x) = x² - 5x + 6",
            steps: [
              {
                stepNum: 1,
                badge: "① Given Rule",
                badgeEn: "① Given Rule",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand the Given Function</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Function Rule:</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#ffffff; text-align:center; margin:8px 0;">
                      f(x) = x² - 5x + 6
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1;">
                      Whatever value is inside the bracket, replace every <b>x</b> with that value!
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">We need to calculate two parts:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">1. <b>f(-1)</b> &nbsp;➔&nbsp; substitute x = -1</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2. <b>f(2a)</b> &nbsp;➔&nbsp; substitute x = 2a</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand the Given Function</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Function Rule:</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#ffffff; text-align:center; margin:8px 0;">
                      f(x) = x² - 5x + 6
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1;">
                      Whatever value is inside the bracket, replace every <b>x</b> with that value!
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">We need to calculate two parts:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">1. <b>f(-1)</b> &nbsp;➔&nbsp; substitute x = -1</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2. <b>f(2a)</b> &nbsp;➔&nbsp; substitute x = 2a</div>
                  </div>
                `,
                audioScriptEn: "Hello children! Look at this nice question from Exercise 1.3. We are given the quadratic function f of x equals x square minus 5x plus 6. We need to evaluate two values: first f of minus 1, and second f of 2a. The golden rule in functions is simple: whatever is inside the brackets, replace every x in the formula with that value. Let us do part 1 now.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! பயிற்சி 1.3-ல் உள்ள இந்த வினாவைப் பாருங்கள். f(x) = x² - 5x + 6 என்ற சார்பு கொடுக்கப்பட்டுள்ளது. நாம் f(-1) மற்றும் f(2a) ஆகிய இரண்டையும் கணக்கிட வேண்டும். அடைப்புக்குறிக்குள் என்ன இருக்கிறதோ, அதனை x இருக்கும் இடங்களில் பிரதியிட வேண்டும். இப்போது முதல் பகுதியைக் காண்போம்."
              },
              {
                stepNum: 2,
                badge: "② Part 1: Calculate f(-1)",
                badgeEn: "② Part 1: Calculate f(-1)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Substitute x = -1 into f(x)</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      f(-1) = (-1)² - 5(-1) + 6
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      Let us simplify term by term:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • (-1)² = <b>+1</b> &nbsp;(negative times negative is positive)
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • -5(-1) = <b>+5</b> &nbsp;(minus into minus is plus)
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • + 6 remains unchanged
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:10px;">
                      f(-1) = 1 + 5 + 6 = 12
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ f(-1) = 12
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Substitute x = -1 into f(x)</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      f(-1) = (-1)² - 5(-1) + 6
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      Let us simplify term by term:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • (-1)² = <b>+1</b> &nbsp;(negative times negative is positive)
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • -5(-1) = <b>+5</b> &nbsp;(minus into minus is plus)
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • + 6 remains unchanged
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:10px;">
                      f(-1) = 1 + 5 + 6 = 12
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ f(-1) = 12
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Let us find f of minus 1. Replace x with minus 1. We get minus 1 squared, minus 5 times minus 1, plus 6. Watch the signs carefully! Minus 1 squared is positive 1. Minus 5 times minus 1 is positive 5. And plus 6. Adding them up: 1 plus 5 plus 6 gives 12! So our first answer is 12.",
                audioScriptTa: "படி 2. f(-1) மதிப்பைக் காண்போம். x-க்கு பதிலாக -1 பிரதியிடுவோம். (-1) ஸ்கொயர் - 5(-1) + 6. குறிகளை கவனமாகப் பாருங்கள்! (-1) ஸ்கொயர் என்பது +1 ஆகும். மைனஸ் 5 பெருக்கல் மைனஸ் 1 என்பது +5 ஆகும். இவற்றுடன் 6-ஐக் கூட்டினால்: 1 + 5 + 6 = 12. எனவே f(-1) = 12 ஆகும்."
              },
              {
                stepNum: 3,
                badge: "③ Part 2: Calculate f(2a)",
                badgeEn: "③ Part 2: Calculate f(2a)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Substitute x = 2a into f(x)</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      f(2a) = (2a)² - 5(2a) + 6
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      Carefully expand each term:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • (2a)² = 2² × a² = <b>4a²</b> &nbsp;(Square both the coefficient and the variable!)
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • -5(2a) = -5 × 2 × a = <b>-10a</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • + 6 remains as a constant
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:10px;">
                      f(2a) = 4a² - 10a + 6
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Substitute x = 2a into f(x)</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      f(2a) = (2a)² - 5(2a) + 6
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      Carefully expand each term:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • (2a)² = 2² × a² = <b>4a²</b> &nbsp;(Square both the coefficient and the variable!)
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • -5(2a) = -5 × 2 × a = <b>-10a</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">
                      • + 6 remains as a constant
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:10px;">
                      f(2a) = 4a² - 10a + 6
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Now let us find f of 2a. Replace x with 2a inside brackets. We get (2a) squared minus 5 times 2a plus 6. Remember, many students make a mistake here and write 2 a square! You must square 2 as well, which gives 4 a squared. Minus 5 into 2a gives minus 10a, plus 6. So f of 2a equals 4 a squared minus 10 a plus 6.",
                audioScriptTa: "படி 3. இப்போது f(2a) மதிப்பைக் காண்போம். x உள்ள இடத்தில் அடைப்புக்குறிக்குள் 2a எனப் பிரதியிடுவோம். (2a) ஹோல் ஸ்கொயர் - 5(2a) + 6. இங்கு பல மாணவர்கள் 2a² என்று தவறாக எழுதுவார்கள். 2 மற்றும் a இரண்டையும் வர்க்கப்படுத்தினால் 4a² கிடைக்கும். -5 பெருக்கல் 2a என்பது -10a ஆகும். எனவே f(2a) = 4a² - 10a + 6 ஆகும்."
              },
              {
                stepNum: 4,
                badge: "④ Final Answers",
                badgeEn: "④ Final Answers",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Summary of Final Answers</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac;">
                      (1) f(-1) = 12
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:8px;">
                      (2) f(2a) = 4a² - 10a + 6
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:10px;">
                      ★ Tip: Both are in simplest standard algebraic form. Full 2 Marks guaranteed!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Summary of Final Answers</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac;">
                      (1) f(-1) = 12
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:8px;">
                      (2) f(2a) = 4a² - 10a + 6
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:10px;">
                      ★ Tip: Both are in simplest standard algebraic form. Full 2 Marks guaranteed!
                    </div>
                  </div>
                `,
                audioScriptEn: "Excellent! Let us summarize our final answers. f of minus 1 equals 12, and f of 2a equals 4 a squared minus 10a plus 6. Write both clearly on your exam paper. Well done!",
                audioScriptTa: "மிக அருமை! நமது இறுதி விடைகள்: f(-1) = 12 மற்றும் f(2a) = 4a² - 10a + 6. தேர்வில் இவ்விரண்டையும் தனித்தனியாகப் பெட்டியிட்டு எழுதினால் முழு மதிப்பெண் கிடைக்கும்!"
              }
            ]
          },
          q: "A function f is defined by f(x) = x² - 5x + 6, calculate: (1) f(-1) and (2) f(2a).",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given formula: f(x) = x² - 5x + 6<br><br>
            <b>1. f(-1):</b><br>
            <div style="margin:4px 0 4px 18px;">
              f(-1) = (-1)² - 5(-1) + 6<br>
              f(-1) = 1 + 5 + 6 = <b>12</b>
            </div><br>
            <b>2. f(2a):</b><br>
            <div style="margin:4px 0 4px 18px;">
              f(2a) = (2a)² - 5(2a) + 6<br>
              f(2a) = <b>4a² - 10a + 6</b>
            </div>
          </div>`,
          explanation: "Substitute -1 and 2a into the algebraic expression for x and simplify."
        },
        {
          id: "m_em_3_3",
          videoUrl: "https://youtu.be/Cu_Mqrp-9X0",
          type: "5m",
          mark: "5 Marks",
          blackboard: {
            title: "Exercise 1.3 (Q5): Evaluating Linear Function f(x) = 2x - 3",
            engTitle: "Exercise 1.3 (Q5): Evaluating Linear Function f(x) = 2x - 3",
            steps: [
              {
                stepNum: 1,
                badge: "① Part 1: [f(0) + f(1)] / 2",
                badgeEn: "① Part 1: [f(0) + f(1)] / 2",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Part 1: Calculate [f(0) + f(1)] / 2</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Given Function: <b>f(x) = 2x - 3</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• f(0) = 2(0) - 3 = <b>-3</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:3px;">• f(1) = 2(1) - 3 = 2 - 3 = <b>-1</b></div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#fde047; margin-top:8px;">
                      [f(0) + f(1)] / 2 = [-3 + (-1)] / 2 = -4 / 2 = <span style="color:#86efac; font-size:22px;">-2</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Part 1: Calculate [f(0) + f(1)] / 2</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Given Function: <b>f(x) = 2x - 3</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:6px;">• f(0) = 2(0) - 3 = <b>-3</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:3px;">• f(1) = 2(1) - 3 = 2 - 3 = <b>-1</b></div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#fde047; margin-top:8px;">
                      [f(0) + f(1)] / 2 = [-3 + (-1)] / 2 = -4 / 2 = <span style="color:#86efac; font-size:22px;">-2</span>
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! Let us evaluate function f of x equals 2x minus 3. First, find f of 0: 2 into 0 minus 3 gives minus 3. Next, find f of 1: 2 into 1 minus 3 gives minus 1. Adding them: minus 3 plus minus 1 gives minus 4. Dividing by 2 gives minus 2! The answer for part 1 is minus 2.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! f(x) = 2x - 3 என்ற சார்பைக் காண்போம். f(0) சமம் மைனஸ் 3. f(1) சமம் மைனஸ் 1. இரண்டையும் கூட்டி 2-ஆல் வகுத்தால் மைனஸ் 4 வகுத்தல் 2 சமம் மைனஸ் 2 ஆகும்!"
              },
              {
                stepNum: 2,
                badge: "② Part 2: Find x such that f(x) = 0",
                badgeEn: "② Part 2: Find x such that f(x) = 0",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Part 2: Solve f(x) = 0 for x</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">Set f(x) equal to zero:</div>
                    <div class="bb-line" style="font-size:18px; font-weight:700; color:#ffffff; margin-top:6px;">2x - 3 = 0</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2x = 3</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      x = 3 / 2
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Part 2: Solve f(x) = 0 for x</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">Set f(x) equal to zero:</div>
                    <div class="bb-line" style="font-size:18px; font-weight:700; color:#ffffff; margin-top:6px;">2x - 3 = 0</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2x = 3</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      x = 3 / 2
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. In part 2, we are given f of x equals 0. So set 2x minus 3 equal to 0. Shifting minus 3 to the right gives 2x equals 3. Dividing by 2 gives x equals 3 over 2.",
                audioScriptTa: "படி 2. f(x) சமம் 0 எனில் x-ன் மதிப்பைக் காண: 2x கழித்தல் 3 சமம் 0. மைனஸ் 3-ஐ வலது பக்கம் கொண்டு சென்றால் 2x சமம் 3. எனவே x சமம் 3 வகுத்தல் 2 ஆகும்."
              },
              {
                stepNum: 3,
                badge: "③ Part 3: Find x such that f(x) = x",
                badgeEn: "③ Part 3: Find x such that f(x) = x",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Part 3: Solve f(x) = x for x</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">Set f(x) equal to x:</div>
                    <div class="bb-line" style="font-size:18px; font-weight:700; color:#ffffff; margin-top:6px;">2x - 3 = x</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2x - x = 3</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      x = 3
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Part 3: Solve f(x) = x for x</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">Set f(x) equal to x:</div>
                    <div class="bb-line" style="font-size:18px; font-weight:700; color:#ffffff; margin-top:6px;">2x - 3 = x</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2x - x = 3</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      x = 3
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. In part 3, f of x equals x. So 2x minus 3 equals x. Shifting x to the left gives 2x minus x equals 3. So x equals 3!",
                audioScriptTa: "படி 3. f(x) சமம் x எனில்: 2x கழித்தல் 3 சமம் x. x-ஐ இடது பக்கம் கொண்டு வர 2x கழித்தல் x சமம் 3, எனவே x சமம் 3 கிடைக்கிறது!"
              },
              {
                stepNum: 4,
                badge: "④ Part 4: Find x such that f(x) = f(1 - x)",
                badgeEn: "④ Part 4: Find x such that f(x) = f(1 - x)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Part 4: Solve f(x) = f(1 - x)</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• f(x) = 2x - 3</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• f(1 - x) = 2(1 - x) - 3 = 2 - 2x - 3 = <b>-2x - 1</b></div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">Equate both sides:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#fde047; margin-top:4px;">2x - 3 = -2x - 1</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2x + 2x = -1 + 3 &nbsp;➔&nbsp; 4x = 2</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      x = 2 / 4 = 1 / 2
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Part 4: Solve f(x) = f(1 - x)</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• f(x) = 2x - 3</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• f(1 - x) = 2(1 - x) - 3 = 2 - 2x - 3 = <b>-2x - 1</b></div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">Equate both sides:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#fde047; margin-top:4px;">2x - 3 = -2x - 1</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2x + 2x = -1 + 3 &nbsp;➔&nbsp; 4x = 2</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      x = 2 / 4 = 1 / 2
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4. In part 4, f of x equals f of 1 minus x. f of 1 minus x is 2 into (1 minus x) minus 3, which simplifies to minus 2x minus 1. Equating both sides: 2x minus 3 equals minus 2x minus 1. Adding 2x to both sides gives 4x equals 2. So x equals 2 over 4, which is half! Look at the chalkboard for all four verified answers. Excellent!",
                audioScriptTa: "படி 4. f(x) சமம் f(1 - x) எனில்: 2x கழித்தல் 3 சமம் மைனஸ் 2x கழித்தல் 1. x உறுப்புகளை ஒரு பக்கம் கொண்டு வந்தால் 4x சமம் 2. எனவே x சமம் 2 வகுத்தல் 4, அதாவது இரண்டில் ஒன்று (அரை) ஆகும். நான்கு விடைகளும் மிகத் தெளிவாக உள்ளன!"
              }
            ]
          },
          examYear: "2024",
          examTag: "2024*",
          isImportant: true,
          q: "A function f(x) = 2x - 3. Find:<br><div style='margin:6px 0 6px 18px;'>1. [f(0) + f(1)] / 2<br>2. x such that f(x) = 0<br>3. x such that f(x) = x<br>4. x such that f(x) = f(1 - x).</div>",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given function: f(x) = 2x - 3<br><br>
            <b>1. [f(0) + f(1)] / 2:</b><br>
            <div style="margin:4px 0 4px 18px;">
              f(0) = 2(0) - 3 = -3<br>
              f(1) = 2(1) - 3 = 2 - 3 = -1<br>
              [f(0) + f(1)] / 2 = [-3 + (-1)] / 2 = -4 / 2 = <b>-2</b>
            </div><br>
            <b>2. f(x) = 0:</b><br>
            <div style="margin:4px 0 4px 18px;">
              2x - 3 = 0 ⇒ 2x = 3 ⇒ <b>x = 3 / 2</b>
            </div><br>
            <b>3. f(x) = x:</b><br>
            <div style="margin:4px 0 4px 18px;">
              2x - 3 = x ⇒ 2x - x = 3 ⇒ <b>x = 3</b>
            </div><br>
            <b>4. f(x) = f(1 - x):</b><br>
            <div style="margin:4px 0 4px 18px;">
              f(1 - x) = 2(1 - x) - 3 = 2 - 2x - 3 = -2x - 1<br>
              Now, f(x) = f(1 - x)<br>
              2x - 3 = -2x - 1<br>
              2x + 2x = -1 + 3<br>
              4x = 2 ⇒ x = 2 / 4 ⇒ <b>x = 1 / 2</b>
            </div>
          </div>`,
          explanation: "Equate the function expressions to solve for x algebraically.",
        }
      ]
    },

    // -------------------------------------------------------------
    // Section 4: Types of Functions (Exercise 1.4)
    // -------------------------------------------------------------
    {
      id: "sec_em_4",
      title: "Exercise 1.4: Types of Functions and Graphic Tests",
      author: "Chapter 1: Relations and Functions",
      questions: [
        {
          id: "m_em_4_1",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.4 (Q1): The Vertical Line Test for Functions",
            engTitle: "Exercise 1.4 (Q1): The Vertical Line Test for Functions",
            steps: [
              {
                stepNum: 1,
                badge: "① Concept",
                badgeEn: "① Concept",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: What makes a curve a Function?</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Core Definition:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      In a function, <b>every input x must have ONE and ONLY ONE output y</b>.
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      On a Cartesian graph, an input x represents a <b>vertical line</b> (x = c).
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: What makes a curve a Function?</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Core Definition:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      In a function, <b>every input x must have ONE and ONLY ONE output y</b>.
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      On a Cartesian graph, an input x represents a <b>vertical line</b> (x = c).
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! In Exercise 1.4, we learn graphical tests. How can you tell if a graph represents a function just by looking at it? Remember our fundamental definition: for every single input x, there must be only one output y. On a graph, an input x is represented by a vertical line. Let us see the formal statement.",
                audioScriptTa: "வணக்கம் மாணவர்களே! பயிற்சி 1.4-ல் வரைபடச் சோதனைகளைப் பார்க்கிறோம். ஒரு வரைபடம் சார்பைக் குறிக்கிறதா இல்லையா என்பதை எப்படி எளிதாக அறிவது? சார்பின் அடிப்படை விதியின்படி, ஒவ்வொரு உள்ளீடு x-க்கும் ஒரே ஒரு வெளியீடு y மட்டுமே இருக்க வேண்டும். வரைபடத்தில் ஒரு x மதிப்பு என்பது செங்குத்துக் கோடாகும்."
              },
              {
                stepNum: 2,
                badge: "② Statement of the Test",
                badgeEn: "② Statement of the Test",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Statement of Vertical Line Test</div>
                  <div class="bb-box-green">
                    <div class="bb-box-title" style="color:#86efac;">Official Textbook Statement:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; line-height:1.6;">
                      "A curve on the coordinate plane represents a <b>function</b> if every vertical line intersects the curve in <b>at most one point</b>."
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; margin-top:8px;">
                      • At most one point = 0 points or 1 point (never 2 or more points).
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Statement of Vertical Line Test</div>
                  <div class="bb-box-green">
                    <div class="bb-box-title" style="color:#86efac;">Official Textbook Statement:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; line-height:1.6;">
                      "A curve on the coordinate plane represents a <b>function</b> if every vertical line intersects the curve in <b>at most one point</b>."
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; margin-top:8px;">
                      • At most one point = 0 points or 1 point (never 2 or more points).
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Here is the exact statement you must write in your exam: A curve on the coordinate plane represents a function if every vertical line intersects the curve in at most one point. At most one point means either one point or zero points, but never two or more points!",
                audioScriptTa: "படி 2. தேர்வில் எழுத வேண்டிய துல்லியமான கூற்று: ஒரு வளைவரை சார்பைக் குறிக்கும் எனில், தளத்தில் வரையப்படும் எந்தவொரு செங்குத்துக் கோடும் அந்த வளைவரையை அதிகபட்சமாக ஒரே ஒரு புள்ளியில் மட்டுமே வெட்ட வேண்டும்."
              },
              {
                stepNum: 3,
                badge: "③ Graphical Illustration",
                badgeEn: "③ Graphical Illustration",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Comparing Two Cases</div>
                  <div style="display:flex; gap:10px; margin-top:8px;">
                    <div class="bb-box-blue" style="flex:1;">
                      <div class="bb-box-title" style="color:#67e8f9;">Case A: Function ✔</div>
                      <div class="bb-line" style="font-size:14px; color:#ffffff;">Parabola y = x² or a straight line:</div>
                      <div class="bb-line" style="font-size:14px; color:#86efac; font-weight:700; margin-top:4px;">
                        Any vertical line cuts the curve at <b>exactly 1 point</b>.
                      </div>
                      <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:4px;">∴ It is a <b>Function</b>.</div>
                    </div>
                    <div class="bb-box-yellow" style="flex:1;">
                      <div class="bb-box-title" style="color:#f87171;">Case B: NOT a Function ✘</div>
                      <div class="bb-line" style="font-size:14px; color:#ffffff;">Circle x² + y² = r²:</div>
                      <div class="bb-line" style="font-size:14px; color:#f87171; font-weight:700; margin-top:4px;">
                        A vertical line cuts the circle at <b>2 points (P and Q)</b>.
                      </div>
                      <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:4px;">∴ It is <b>NOT a Function</b>.</div>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Comparing Two Cases</div>
                  <div style="display:flex; gap:10px; margin-top:8px;">
                    <div class="bb-box-blue" style="flex:1;">
                      <div class="bb-box-title" style="color:#67e8f9;">Case A: Function ✔</div>
                      <div class="bb-line" style="font-size:14px; color:#ffffff;">Parabola y = x² or a straight line:</div>
                      <div class="bb-line" style="font-size:14px; color:#86efac; font-weight:700; margin-top:4px;">
                        Any vertical line cuts the curve at <b>exactly 1 point</b>.
                      </div>
                      <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:4px;">∴ It is a <b>Function</b>.</div>
                    </div>
                    <div class="bb-box-yellow" style="flex:1;">
                      <div class="bb-box-title" style="color:#f87171;">Case B: NOT a Function ✘</div>
                      <div class="bb-line" style="font-size:14px; color:#ffffff;">Circle x² + y² = r²:</div>
                      <div class="bb-line" style="font-size:14px; color:#f87171; font-weight:700; margin-top:4px;">
                        A vertical line cuts the circle at <b>2 points (P and Q)</b>.
                      </div>
                      <div class="bb-line" style="font-size:14px; color:#ffffff; margin-top:4px;">∴ It is <b>NOT a Function</b>.</div>
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Look at these two examples on the board. For a straight line or parabola y equals x square, any vertical line cuts the curve at exactly one point, so it is a function. But for a circle, a vertical line cuts at two points, P and Q! One x has two different y values, so a circle is NOT a function.",
                audioScriptTa: "படி 3. கரும்பலகையில் உள்ள இரண்டு உதாரணங்களைப் பாருங்கள். நேர்க்கோடு அல்லது பரவளையத்தில் செங்குத்துக் கோடு ஒரே ஒரு புள்ளியில் மட்டுமே வெட்டுகிறது, எனவே அது சார்பாகும். ஆனால் ஒரு வட்டத்தில் செங்குத்துக் கோடு இரண்டு புள்ளிகளில் வெட்டுகிறது. அதனால் வட்டம் ஒரு சார்பு அல்ல!"
              }
            ]
          },
          q: "State the Vertical Line Test for functions.",
          ans: `<div style="line-height:1.8;">
            <b>Statement:</b><br>
            A curve on the coordinate plane represents a <b>function</b> if every vertical line intersects the curve in <b>at most one point</b>.<br><br>
            • If any vertical line intersects the curve at more than one point, then the curve <b>does not represent a function</b>.
          </div>`,
          explanation: "A vertical line test checks whether an input value maps to more than one output value.",
          diagramCaption: "Vertical Line Test Diagrams: (a) Parabola - Function, (b) Linear Line - Function, (c) Circle - Not a Function",
          diagramSvg: `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:12px; width:100%; margin:8px 0;">
            <!-- Panel 1: Parabola (Function) -->
            <div style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:12px; padding:10px; box-shadow:0 2px 6px rgba(0,0,0,0.05); text-align:center;">
              <div style="font-size:12px; font-weight:700; color:#1e3a8a; margin-bottom:6px;">(a) Parabola (Function)</div>
              <svg viewBox="0 0 280 200" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc; border-radius:8px; display:block; aspect-ratio:280/200;">
                <line x1="20" y1="50" x2="260" y2="50" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="100" x2="260" y2="100" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="150" x2="260" y2="150" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="160" x2="260" y2="160" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="260,160 252,156 252,164" fill="#64748b"/>
                <text x="254" y="176" font-size="11" fill="#475569" font-weight="bold">x</text>
                <line x1="140" y1="185" x2="140" y2="15" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="140,15 136,23 144,23" fill="#64748b"/>
                <text x="146" y="22" font-size="11" fill="#475569" font-weight="bold">y</text>
                <path d="M 50 35 Q 140 185 230 35" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="185" y1="15" x2="185" y2="185" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
                <circle cx="185" cy="95" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <text x="194" y="93" font-size="10.5" font-weight="bold" fill="#dc2626">P</text>
                <rect x="25" y="172" width="230" height="22" rx="6" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
                <text x="140" y="187" text-anchor="middle" font-size="11" font-weight="bold" fill="#047857">✓ Intersects at 1 point (Function)</text>
              </svg>
            </div>
            <!-- Panel 2: Straight Line (Function) -->
            <div style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:12px; padding:10px; box-shadow:0 2px 6px rgba(0,0,0,0.05); text-align:center;">
              <div style="font-size:12px; font-weight:700; color:#1e3a8a; margin-bottom:6px;">(b) Straight Line (Function)</div>
              <svg viewBox="0 0 280 200" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc; border-radius:8px; display:block; aspect-ratio:280/200;">
                <line x1="20" y1="50" x2="260" y2="50" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="100" x2="260" y2="100" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="150" x2="260" y2="150" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="110" x2="260" y2="110" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="260,110 252,106 252,114" fill="#64748b"/>
                <text x="254" y="125" font-size="11" fill="#475569" font-weight="bold">x</text>
                <line x1="140" y1="185" x2="140" y2="15" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="140,15 136,23 144,23" fill="#64748b"/>
                <text x="146" y="22" font-size="11" fill="#475569" font-weight="bold">y</text>
                <line x1="45" y1="175" x2="235" y2="35" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="185" y1="15" x2="185" y2="185" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
                <circle cx="185" cy="72" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <text x="194" y="70" font-size="10.5" font-weight="bold" fill="#dc2626">P</text>
                <rect x="25" y="172" width="230" height="22" rx="6" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
                <text x="140" y="187" text-anchor="middle" font-size="11" font-weight="bold" fill="#047857">✓ Intersects at 1 point (Function)</text>
              </svg>
            </div>
            <!-- Panel 3: Circle (Not a Function) -->
            <div style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:12px; padding:10px; box-shadow:0 2px 6px rgba(0,0,0,0.05); text-align:center;">
              <div style="font-size:12px; font-weight:700; color:#b91c1c; margin-bottom:6px;">(c) Circle (Not a Function)</div>
              <svg viewBox="0 0 280 200" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc; border-radius:8px; display:block; aspect-ratio:280/200;">
                <line x1="20" y1="50" x2="260" y2="50" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="100" x2="260" y2="100" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="150" x2="260" y2="150" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="20" y1="100" x2="260" y2="100" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="260,100 252,96 252,104" fill="#64748b"/>
                <text x="254" y="115" font-size="11" fill="#475569" font-weight="bold">x</text>
                <line x1="140" y1="185" x2="140" y2="15" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="140,15 136,23 144,23" fill="#64748b"/>
                <text x="146" y="22" font-size="11" fill="#475569" font-weight="bold">y</text>
                <circle cx="140" cy="100" r="60" fill="none" stroke="#2563eb" stroke-width="2.6"/>
                <line x1="175" y1="15" x2="175" y2="185" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
                <circle cx="175" cy="51" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <text x="183" y="49" font-size="10.5" font-weight="bold" fill="#dc2626">P</text>
                <circle cx="175" cy="149" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <text x="183" y="157" font-size="10.5" font-weight="bold" fill="#dc2626">Q</text>
                <rect x="20" y="172" width="240" height="22" rx="6" fill="#fef2f2" stroke="#fecaca" stroke-width="1"/>
                <text x="140" y="187" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b91c1c">✕ Intersects at 2 points (Not a Function)</text>
              </svg>
            </div>
          </div>`
        },
        {
          id: "m_em_4_2",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.4 (Q2): The Horizontal Line Test for One-to-One Functions",
            engTitle: "Exercise 1.4 (Q2): The Horizontal Line Test for One-to-One Functions",
            steps: [
              {
                stepNum: 1,
                badge: "① One-to-One Definition",
                badgeEn: "① One-to-One Definition",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: What is a One-to-One (Injective) Function?</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      A function f is <b>One-to-One</b> if distinct elements in the domain have distinct images in the co-domain:
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#fde047; text-align:center; margin:8px 0;">
                      If x₁ ≠ x₂, then f(x₁) ≠ f(x₂)
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1;">
                      That means no two different inputs can produce the same output y!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: What is a One-to-One (Injective) Function?</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      A function f is <b>One-to-One</b> if distinct elements in the domain have distinct images in the co-domain:
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#fde047; text-align:center; margin:8px 0;">
                      If x₁ ≠ x₂, then f(x₁) ≠ f(x₂)
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1;">
                      That means no two different inputs can produce the same output y!
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! Now let us learn the Horizontal Line Test. While the vertical line test checks if a curve is a function, the horizontal line test checks if a function is One-to-One. Remember, in a one-to-one function, two different inputs can never have the same output. Let us see the statement.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! இப்போது கிடைமட்டக் கோட்டுச் சோதனையைப் பார்ப்போம். செங்குத்துக் கோட்டுச் சோதனை சார்பா என்று அறிய உதவும்; கிடைமட்டக் கோட்டுச் சோதனை அது ஒன்றுக்கு ஒன்றான சார்பா என்று அறிய உதவும். ஒன்றுக்கு ஒன்றான சார்பிற்கு வெவ்வேறு உள்ளீடுகளுக்கு ஒரே வெளியீடு கிடைக்காது."
              },
              {
                stepNum: 2,
                badge: "② Statement of the Test",
                badgeEn: "② Statement of the Test",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Statement of Horizontal Line Test</div>
                  <div class="bb-box-green">
                    <div class="bb-box-title" style="color:#86efac;">Official Textbook Statement:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; line-height:1.6;">
                      "A curve on the coordinate plane represents a <b>One-to-One function</b> if every horizontal line intersects the curve in <b>at most one point</b>."
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; margin-top:8px;">
                      • If any horizontal line intersects the curve at <b>more than one point</b>, it is <b>many-to-one</b> (NOT one-to-one).
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Statement of Horizontal Line Test</div>
                  <div class="bb-box-green">
                    <div class="bb-box-title" style="color:#86efac;">Official Textbook Statement:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; line-height:1.6;">
                      "A curve on the coordinate plane represents a <b>One-to-One function</b> if every horizontal line intersects the curve in <b>at most one point</b>."
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#fde047; margin-top:8px;">
                      • If any horizontal line intersects the curve at <b>more than one point</b>, it is <b>many-to-one</b> (NOT one-to-one).
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. The statement is: A curve on the coordinate plane represents a One-to-One function if every horizontal line intersects the curve in at most one point. If any horizontal line intersects at two or more points, it means two different x-values share the same y-value, so it is many-to-one, not one-to-one.",
                audioScriptTa: "படி 2. கிடைமட்டக் கோட்டுச் சோதனையின் கூற்று: ஒரு வளைவரை ஒன்றுக்கு ஒன்றான சார்பைக் குறிக்கும் எனில், தளத்தில் வரையப்படும் எந்தவொரு கிடைமட்டக் கோடும் அந்த வளைவரையை அதிகபட்சமாக ஒரே ஒரு புள்ளியில் மட்டுமே வெட்ட வேண்டும். ஒன்றுக்கு மேற்பட்ட புள்ளிகளில் வெட்டினால் அது பலவற்றிற்கு ஒன்று சார்பாகும்."
              },
              {
                stepNum: 3,
                badge: "③ Vertical vs Horizontal Summary",
                badgeEn: "③ Vertical vs Horizontal Summary",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Quick Memory Comparison for Exams</div>
                  <div class="bb-box-yellow">
                    <table style="width:100%; border-collapse:collapse; color:#ffffff; font-size:14px; text-align:left;">
                      <tr style="border-bottom:1px solid #64748b; color:#fde047;">
                        <th style="padding:6px;">Test</th>
                        <th style="padding:6px;">Line Drawn</th>
                        <th style="padding:6px;">What it Checks</th>
                      </tr>
                      <tr style="border-bottom:1px solid #334155;">
                        <td style="padding:6px; font-weight:700;">Vertical Line Test</td>
                        <td style="padding:6px;">Vertical (x = c)</td>
                        <td style="padding:6px; color:#86efac;">Is it a <b>FUNCTION</b>?</td>
                      </tr>
                      <tr>
                        <td style="padding:6px; font-weight:700;">Horizontal Line Test</td>
                        <td style="padding:6px;">Horizontal (y = k)</td>
                        <td style="padding:6px; color:#67e8f9;">Is the function <b>ONE-TO-ONE</b>?</td>
                      </tr>
                    </table>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Quick Memory Comparison for Exams</div>
                  <div class="bb-box-yellow">
                    <table style="width:100%; border-collapse:collapse; color:#ffffff; font-size:14px; text-align:left;">
                      <tr style="border-bottom:1px solid #64748b; color:#fde047;">
                        <th style="padding:6px;">Test</th>
                        <th style="padding:6px;">Line Drawn</th>
                        <th style="padding:6px;">What it Checks</th>
                      </tr>
                      <tr style="border-bottom:1px solid #334155;">
                        <td style="padding:6px; font-weight:700;">Vertical Line Test</td>
                        <td style="padding:6px;">Vertical (x = c)</td>
                        <td style="padding:6px; color:#86efac;">Is it a <b>FUNCTION</b>?</td>
                      </tr>
                      <tr>
                        <td style="padding:6px; font-weight:700;">Horizontal Line Test</td>
                        <td style="padding:6px;">Horizontal (y = k)</td>
                        <td style="padding:6px; color:#67e8f9;">Is the function <b>ONE-TO-ONE</b>?</td>
                      </tr>
                    </table>
                  </div>
                `,
                audioScriptEn: "Step 3. Remember this golden comparison table: Vertical line test checks if a relation is a function. Horizontal line test checks if a function is one-to-one. Keep this in mind and you will score full marks in both questions!",
                audioScriptTa: "படி 3. இந்த நினைவுக் குறிப்பைப் பாருங்கள்: செங்குத்துக் கோடு சார்பா என்று சோதிக்கும்; கிடைமட்டக் கோடு ஒன்றுக்கு ஒன்றா என்று சோதிக்கும். இவ்விரண்டையும் தெளிவாக நினைவில் வைத்துக்கொண்டால் தேர்வில் முழு மதிப்பெண் நிச்சயம்!"
              }
            ]
          },
          q: "State the Horizontal Line Test for One-to-One functions.",
          ans: `<div style="line-height:1.8;">
            <b>Statement:</b><br>
            A curve on the coordinate plane represents a <b>One-to-One (Injective) function</b> if every horizontal line intersects the curve in <b>at most one point</b>.<br><br>
            • If any horizontal line intersects the curve at more than one point, then the function is <b>not one-to-one</b> (it is many-to-one).
          </div>`,
          explanation: "A horizontal line test checks whether two distinct inputs produce the same output.",
          diagramCaption: "Horizontal Line Test Diagrams: (a) Cubic Curve - One-to-One Function, (b) Parabola - Not One-to-One Function",
          diagramSvg: `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; width:100%; margin:8px 0;">
            <!-- Panel 1: Cubic Curve (One-to-One Function) -->
            <div style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:12px; padding:10px; box-shadow:0 2px 6px rgba(0,0,0,0.05); text-align:center;">
              <div style="font-size:12.5px; font-weight:700; color:#1e3a8a; margin-bottom:6px;">(a) One-to-One Function</div>
              <svg viewBox="0 0 320 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc; border-radius:8px; display:block; aspect-ratio:320/220;">
                <line x1="20" y1="110" x2="300" y2="110" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="300,110 292,106 292,114" fill="#64748b"/>
                <text x="296" y="125" font-size="11" fill="#475569" font-weight="bold">x</text>
                <line x1="160" y1="195" x2="160" y2="15" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="160,15 156,23 164,23" fill="#64748b"/>
                <text x="166" y="22" font-size="11" fill="#475569" font-weight="bold">y</text>
                <path d="M 60 185 C 130 175, 145 110, 160 110 C 175 110, 190 45, 260 35" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="30" y1="60" x2="290" y2="60" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
                <circle cx="230" cy="60" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <text x="238" y="56" font-size="10" font-weight="bold" fill="#dc2626">P</text>
                <line x1="30" y1="110" x2="290" y2="110" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
                <circle cx="160" cy="110" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <line x1="30" y1="160" x2="290" y2="160" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
                <circle cx="90" cy="160" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <text x="98" y="156" font-size="10" font-weight="bold" fill="#dc2626">Q</text>
                <rect x="15" y="190" width="290" height="22" rx="6" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
                <text x="160" y="205" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#047857">✓ Intersects at at most 1 point (1 - 1)</text>
              </svg>
            </div>
            <!-- Panel 2: Parabola (Not One-to-One Function) -->
            <div style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:12px; padding:10px; box-shadow:0 2px 6px rgba(0,0,0,0.05); text-align:center;">
              <div style="font-size:12.5px; font-weight:700; color:#b91c1c; margin-bottom:6px;">(b) Not One-to-One Function</div>
              <svg viewBox="0 0 320 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc; border-radius:8px; display:block; aspect-ratio:320/220;">
                <line x1="20" y1="165" x2="300" y2="165" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="300,165 292,161 292,169" fill="#64748b"/>
                <text x="296" y="179" font-size="11" fill="#475569" font-weight="bold">x</text>
                <line x1="160" y1="195" x2="160" y2="15" stroke="#64748b" stroke-width="1.6"/>
                <polygon points="160,15 156,23 164,23" fill="#64748b"/>
                <text x="166" y="22" font-size="11" fill="#475569" font-weight="bold">y</text>
                <path d="M 65 35 Q 160 175 255 35" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="30" y1="80" x2="290" y2="80" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
                <circle cx="100" cy="80" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <text x="90" y="74" font-size="10.5" font-weight="bold" fill="#dc2626">P</text>
                <circle cx="220" cy="80" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
                <text x="228" y="74" font-size="10.5" font-weight="bold" fill="#dc2626">Q</text>
                <rect x="15" y="190" width="290" height="22" rx="6" fill="#fef2f2" stroke="#fecaca" stroke-width="1"/>
                <text x="160" y="205" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b91c1c">✕ Intersects at 2 points (Many-to-One)</text>
              </svg>
            </div>
          </div>`
        },
        {
          id: "m_em_4_3",
          videoUrl: "https://youtu.be/oJXCaNbMQfE",
          type: "5m",
          mark: "5 Marks",
          blackboard: {
            title: "Exercise 1.4 (Q3): Representing f(x) = (x/2) - 1 in Four Forms",
            engTitle: "Exercise 1.4 (Q3): Representing f(x) = (x/2) - 1 in Four Forms",
            steps: [
              {
                stepNum: 1,
                badge: "① Calculate Images",
                badgeEn: "① Calculate Images",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Calculate f(x) for each element in Domain A</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      Given: A = {2, 4, 6, 10, 12}, &nbsp; B = {0, 1, 2, 4, 5, 9}<br>
                      Rule: <b>f(x) = (x / 2) - 1</b>
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:8px;">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      • For x = 2 &nbsp;➔&nbsp; f(2) = (2 / 2) - 1 = 1 - 1 = <b>0</b> ∈ B<br>
                      • For x = 4 &nbsp;➔&nbsp; f(4) = (4 / 2) - 1 = 2 - 1 = <b>1</b> ∈ B<br>
                      • For x = 6 &nbsp;➔&nbsp; f(6) = (6 / 2) - 1 = 3 - 1 = <b>2</b> ∈ B<br>
                      • For x = 10 ➔&nbsp; f(10) = (10 / 2) - 1 = 5 - 1 = <b>4</b> ∈ B<br>
                      • For x = 12 ➔&nbsp; f(12) = (12 / 2) - 1 = 6 - 1 = <b>5</b> ∈ B
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Calculate f(x) for each element in Domain A</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      Given: A = {2, 4, 6, 10, 12}, &nbsp; B = {0, 1, 2, 4, 5, 9}<br>
                      Rule: <b>f(x) = (x / 2) - 1</b>
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:8px;">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      • For x = 2 &nbsp;➔&nbsp; f(2) = (2 / 2) - 1 = 1 - 1 = <b>0</b> ∈ B<br>
                      • For x = 4 &nbsp;➔&nbsp; f(4) = (4 / 2) - 1 = 2 - 1 = <b>1</b> ∈ B<br>
                      • For x = 6 &nbsp;➔&nbsp; f(6) = (6 / 2) - 1 = 3 - 1 = <b>2</b> ∈ B<br>
                      • For x = 10 ➔&nbsp; f(10) = (10 / 2) - 1 = 5 - 1 = <b>4</b> ∈ B<br>
                      • For x = 12 ➔&nbsp; f(12) = (12 / 2) - 1 = 6 - 1 = <b>5</b> ∈ B
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! This is one of the most important 5-mark questions in the public exam. We are given set A with elements 2, 4, 6, 10, 12, and set B with elements 0, 1, 2, 4, 5, 9. The rule is f of x equals x divided by 2 minus 1. Let us calculate the image for each number: 2 divided by 2 is 1 minus 1 gives 0. 4 divided by 2 is 2 minus 1 gives 1. 6 divided by 2 is 3 minus 1 gives 2. 10 divided by 2 is 5 minus 1 gives 4. And 12 divided by 2 is 6 minus 1 gives 5. Notice every output belongs to set B! Now we will represent this in four ways.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! பொதுத்தேர்வில் அடிக்கடி கேட்கப்படும் மிக முக்கியமான 5 மதிப்பெண் வினா இது. A = {2, 4, 6, 10, 12} மற்றும் B = {0, 1, 2, 4, 5, 9}. விதி f(x) = (x / 2) - 1. ஒவ்வொரு எண்ணிற்கும் நிழலுருவைக் காண்போம்: 2/2 கழித்தல் 1 = 0, 4/2 கழித்தல் 1 = 1, 6/2 கழித்தல் 1 = 2, 10/2 கழித்தல் 1 = 4, 12/2 கழித்தல் 1 = 5. இவை அனைத்தும் B கணத்தில் உள்ளன!"
              },
              {
                stepNum: 2,
                badge: "② (1) Ordered Pairs & (2) Table",
                badgeEn: "② (1) Ordered Pairs & (2) Table",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Ordered Pairs and Table Representation</div>
                  <div class="bb-box-blue">
                    <div class="bb-box-title" style="color:#67e8f9;">(1) Set of Ordered Pairs:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#86efac; margin:6px 0;">
                      f = {(2, 0), (4, 1), (6, 2), (10, 4), (12, 5)}
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">(2) Table Representation:</div>
                    <table style="width:100%; border-collapse:collapse; text-align:center; margin-top:6px; font-size:15px; color:#ffffff;">
                      <tr style="background:#1e293b; color:#fde047; font-weight:700;">
                        <th style="border:1px solid #475569; padding:6px;">x</th>
                        <td style="border:1px solid #475569; padding:6px;">2</td>
                        <td style="border:1px solid #475569; padding:6px;">4</td>
                        <td style="border:1px solid #475569; padding:6px;">6</td>
                        <td style="border:1px solid #475569; padding:6px;">10</td>
                        <td style="border:1px solid #475569; padding:6px;">12</td>
                      </tr>
                      <tr style="background:#0f172a; color:#86efac; font-weight:800;">
                        <th style="border:1px solid #475569; padding:6px; color:#67e8f9;">f(x)</th>
                        <td style="border:1px solid #475569; padding:6px;">0</td>
                        <td style="border:1px solid #475569; padding:6px;">1</td>
                        <td style="border:1px solid #475569; padding:6px;">2</td>
                        <td style="border:1px solid #475569; padding:6px;">4</td>
                        <td style="border:1px solid #475569; padding:6px;">5</td>
                      </tr>
                    </table>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Ordered Pairs and Table Representation</div>
                  <div class="bb-box-blue">
                    <div class="bb-box-title" style="color:#67e8f9;">(1) Set of Ordered Pairs:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#86efac; margin:6px 0;">
                      f = {(2, 0), (4, 1), (6, 2), (10, 4), (12, 5)}
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">(2) Table Representation:</div>
                    <table style="width:100%; border-collapse:collapse; text-align:center; margin-top:6px; font-size:15px; color:#ffffff;">
                      <tr style="background:#1e293b; color:#fde047; font-weight:700;">
                        <th style="border:1px solid #475569; padding:6px;">x</th>
                        <td style="border:1px solid #475569; padding:6px;">2</td>
                        <td style="border:1px solid #475569; padding:6px;">4</td>
                        <td style="border:1px solid #475569; padding:6px;">6</td>
                        <td style="border:1px solid #475569; padding:6px;">10</td>
                        <td style="border:1px solid #475569; padding:6px;">12</td>
                      </tr>
                      <tr style="background:#0f172a; color:#86efac; font-weight:800;">
                        <th style="border:1px solid #475569; padding:6px; color:#67e8f9;">f(x)</th>
                        <td style="border:1px solid #475569; padding:6px;">0</td>
                        <td style="border:1px solid #475569; padding:6px;">1</td>
                        <td style="border:1px solid #475569; padding:6px;">2</td>
                        <td style="border:1px solid #475569; padding:6px;">4</td>
                        <td style="border:1px solid #475569; padding:6px;">5</td>
                      </tr>
                    </table>
                  </div>
                `,
                audioScriptEn: "Step 2. Part 1 is the set of ordered pairs: open a curly bracket and pair each input with its output: (2, 0), (4, 1), (6, 2), (10, 4), and (12, 5). Part 2 is the table: draw two rows, x on top and f of x on the bottom, with their corresponding values.",
                audioScriptTa: "படி 2. முதல் பகுதி வரிசைச் சோடிகளின் கணம்: f = {(2, 0), (4, 1), (6, 2), (10, 4), (12, 5)}. இரண்டாம் பகுதி அட்டவணை: முதல் வரியில் x மதிப்புகளையும், இரண்டாம் வரியில் அதற்குரிய f(x) மதிப்புகளையும் தெளிவாக எழுதவும்."
              },
              {
                stepNum: 3,
                badge: "③ (3) Arrow Diagram",
                badgeEn: "③ (3) Arrow Diagram",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: (3) Arrow Diagram</div>
                  <div class="bb-box-cyan" style="text-align:center;">
                    <div style="display:inline-flex; align-items:center; justify-content:center; gap:20px; margin:10px 0;">
                      <div style="border:2px solid #38bdf8; border-radius:24px; padding:12px 18px; background:#0c4a6e;">
                        <div style="font-weight:800; color:#38bdf8; margin-bottom:6px;">Set A</div>
                        <div style="line-height:2; font-size:16px; font-weight:700; color:#ffffff;">
                          2<br>4<br>6<br>10<br>12
                        </div>
                      </div>
                      <div style="font-size:20px; line-height:1.8; color:#fde047; font-weight:bold;">
                        ➔<br>➔<br>➔<br>➔<br>➔
                      </div>
                      <div style="border:2px solid #a855f7; border-radius:24px; padding:12px 18px; background:#581c87;">
                        <div style="font-weight:800; color:#c084fc; margin-bottom:6px;">Set B</div>
                        <div style="line-height:2; font-size:16px; font-weight:700; color:#ffffff;">
                          0<br>1<br>2<br>4<br>5<br><span style="color:#94a3b8; font-weight:normal;">9</span>
                        </div>
                      </div>
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:4px;">
                      Note: The element <b>9 ∈ B</b> has no pre-image, which is completely valid in a function!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: (3) Arrow Diagram</div>
                  <div class="bb-box-cyan" style="text-align:center;">
                    <div style="display:inline-flex; align-items:center; justify-content:center; gap:20px; margin:10px 0;">
                      <div style="border:2px solid #38bdf8; border-radius:24px; padding:12px 18px; background:#0c4a6e;">
                        <div style="font-weight:800; color:#38bdf8; margin-bottom:6px;">Set A</div>
                        <div style="line-height:2; font-size:16px; font-weight:700; color:#ffffff;">
                          2<br>4<br>6<br>10<br>12
                        </div>
                      </div>
                      <div style="font-size:20px; line-height:1.8; color:#fde047; font-weight:bold;">
                        ➔<br>➔<br>➔<br>➔<br>➔
                      </div>
                      <div style="border:2px solid #a855f7; border-radius:24px; padding:12px 18px; background:#581c87;">
                        <div style="font-weight:800; color:#c084fc; margin-bottom:6px;">Set B</div>
                        <div style="line-height:2; font-size:16px; font-weight:700; color:#ffffff;">
                          0<br>1<br>2<br>4<br>5<br><span style="color:#94a3b8; font-weight:normal;">9</span>
                        </div>
                      </div>
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:4px;">
                      Note: The element <b>9 ∈ B</b> has no pre-image, which is completely valid in a function!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Part 3 is the arrow diagram. Draw two ovals: Set A on the left with numbers 2, 4, 6, 10, 12. Set B on the right with numbers 0, 1, 2, 4, 5, 9. Draw straight arrows from 2 to 0, 4 to 1, 6 to 2, 10 to 4, and 12 to 5. Notice the number 9 in Set B has no arrow pointing to it, which is completely fine in a function!",
                audioScriptTa: "படி 3. மூன்றாம் பகுதி அம்பு வரைபடம். இடதுபுறம் A கணத்திற்கான நீள்வட்டத்தையும், வலதுபுறம் B கணத்திற்கான நீள்வட்டத்தையும் வரைக. 2-லிருந்து 0-க்கும், 4-லிருந்து 1-க்கும், 6-லிருந்து 2-க்கும், 10-லிருந்து 4-க்கும், 12-லிருந்து 5-க்கும் நேர்க்கோட்டு அம்புக்குறிகளை வரையவும். B கணத்தில் உள்ள 9-க்கு முன்னுரு இல்லை என்பதை கவனிக்கவும்."
              },
              {
                stepNum: 4,
                badge: "④ (4) Cartesian Graph",
                badgeEn: "④ (4) Cartesian Graph",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: (4) Cartesian Graph Representation</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      On graph paper or coordinate axes:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:4px;">
                      • Draw X-axis (values 0 to 14) and Y-axis (values 0 to 6).<br>
                      • Plot the five discrete points:
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#fde047; margin:8px 0;">
                      (2, 0), &nbsp;(4, 1), &nbsp;(6, 2), &nbsp;(10, 4), &nbsp;(12, 5)
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#86efac;">
                      ★ Exam Tip: Do NOT connect with a line, because domain A contains only discrete integers!
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#86efac;">
                      All 4 representations completed with perfection! Full 5 Marks!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: (4) Cartesian Graph Representation</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      On graph paper or coordinate axes:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:4px;">
                      • Draw X-axis (values 0 to 14) and Y-axis (values 0 to 6).<br>
                      • Plot the five discrete points:
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#fde047; margin:8px 0;">
                      (2, 0), &nbsp;(4, 1), &nbsp;(6, 2), &nbsp;(10, 4), &nbsp;(12, 5)
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#86efac;">
                      ★ Exam Tip: Do NOT connect with a line, because domain A contains only discrete integers!
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#86efac;">
                      All 4 representations completed with perfection! Full 5 Marks!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4. Finally, part 4 is the Cartesian graph. On your coordinate plane, plot the points (2, 0) on the x-axis, (4, 1), (6, 2), (10, 4), and (12, 5). Important tip: do not connect the dots with a continuous line, because our domain A consists of specific separate numbers. All four representations are complete, and you have secured all 5 marks!",
                audioScriptTa: "படி 4. நான்காவது பகுதி வரைபடம். ஆய அச்சுத் தளத்தில் (2, 0), (4, 1), (6, 2), (10, 4), (12, 5) ஆகிய ஐந்து புள்ளிகளைக் குறித்துக் காட்டவும். மதிப்பகத்தில் தனித்தனி எண்கள் மட்டுமே உள்ளதால் புள்ளிகளை கோட்டினால் இணைக்கக் கூடாது! இப்போது நான்கு பகுதிகளும் மிகத் தெளிவாக முடிந்துவிட்டன. முழு 5 மதிப்பெண்களும் உறுதி!"
              }
            ]
          },
          examYear: "2022",
          examTag: "2022*",
          isImportant: true,
          q: "Let f: A ➔ B be a function defined by f(x) = (x / 2) - 1, where A = {2,&nbsp;4,&nbsp;6,&nbsp;10,&nbsp;12}, B = {0,&nbsp;1,&nbsp;2,&nbsp;4,&nbsp;5,&nbsp;9}. Represent f by:<br><div style='margin:6px 0 6px 18px;'>1. Set of ordered pairs<br>2. A Table<br>3. An Arrow diagram<br>4. A Graph.</div>",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given formula: f(x) = (x / 2) - 1<br>
            <div style="margin:4px 0 4px 18px;">
              • For x = 2 ⇒ f(2) = (2 / 2) - 1 = 1 - 1 = <b>0</b> ∈ B<br>
              • For x = 4 ⇒ f(4) = (4 / 2) - 1 = 2 - 1 = <b>1</b> ∈ B<br>
              • For x = 6 ⇒ f(6) = (6 / 2) - 1 = 3 - 1 = <b>2</b> ∈ B<br>
              • For x = 10 ⇒ f(10) = (10 / 2) - 1 = 5 - 1 = <b>4</b> ∈ B<br>
              • For x = 12 ⇒ f(12) = (12 / 2) - 1 = 6 - 1 = <b>5</b> ∈ B
            </div><br>
            <b>1. Set of Ordered Pairs:</b><br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              f = {(2,&nbsp;0), (4,&nbsp;1), (6,&nbsp;2), (10,&nbsp;4), (12,&nbsp;5)}
            </div><br>
            <b>2. Table Form:</b><br>
            <table style="width:100%; border-collapse:collapse; margin:8px 0; font-size:13px; text-align:center;">
              <tr style="background:#eff6ff;"><th style="border:1px solid #94a3b8; padding:5px;">x</th><td style="border:1px solid #cbd5e1; padding:5px;">2</td><td style="border:1px solid #cbd5e1; padding:5px;">4</td><td style="border:1px solid #cbd5e1; padding:5px;">6</td><td style="border:1px solid #cbd5e1; padding:5px;">10</td><td style="border:1px solid #cbd5e1; padding:5px;">12</td></tr>
              <tr><th style="border:1px solid #94a3b8; padding:5px; background:#eff6ff;">f(x)</th><td style="border:1px solid #cbd5e1; padding:5px; font-weight:bold;">0</td><td style="border:1px solid #cbd5e1; padding:5px; font-weight:bold;">1</td><td style="border:1px solid #cbd5e1; padding:5px; font-weight:bold;">2</td><td style="border:1px solid #cbd5e1; padding:5px; font-weight:bold;">4</td><td style="border:1px solid #cbd5e1; padding:5px; font-weight:bold;">5</td></tr>
            </table><br>
            <b>3. Arrow Diagram:</b> See Diagram (i) below.<br><br>
            <b>4. Graph:</b> See Cartesian Graph (ii) below (points (2, 0), (4, 1), (6, 2), (10, 4), (12, 5) plotted on coordinate axes).
          </div>`,
          explanation: "A function can be represented as ordered pairs, a table, an arrow diagram, or a graph.",
          diagramSvg: `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:14px; width:100%; margin:8px 0;">
            <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:12px; box-shadow:0 1px 4px rgba(0,0,0,0.04); text-align:center;">
              <div style="font-size:12.5px; font-weight:700; color:#1e3a8a; margin-bottom:8px;">🎯 (i) Arrow Diagram</div>
              <svg viewBox="0 0 380 295" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff; border-radius:8px; display:block;">
                <defs>
                  <marker id="arrowhead_em_q2" markerWidth="8" markerHeight="7" refX="7" refY="3.5" orient="auto">
                    <polygon points="0 0, 8 3.5, 0 7" fill="#2563eb"/>
                  </marker>
                </defs>
                <text x="190" y="18" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">f(x) = (x / 2) - 1</text>
                
                <!-- Ellipse A -->
                <ellipse cx="85" cy="150" rx="52" ry="115" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
                <text x="85" y="32" text-anchor="middle" font-size="14" font-weight="bold" fill="#1d4ed8">A</text>
                
                <text x="64" y="67" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e3a8a">2</text>
                <circle cx="112" cy="62" r="3.5" fill="#1e40af"/>

                <text x="64" y="103" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e3a8a">4</text>
                <circle cx="112" cy="98" r="3.5" fill="#1e40af"/>

                <text x="64" y="139" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e3a8a">6</text>
                <circle cx="112" cy="134" r="3.5" fill="#1e40af"/>

                <text x="64" y="175" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e3a8a">10</text>
                <circle cx="112" cy="170" r="3.5" fill="#1e40af"/>

                <text x="64" y="211" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#1e3a8a">12</text>
                <circle cx="112" cy="206" r="3.5" fill="#1e40af"/>

                <!-- Ellipse B -->
                <ellipse cx="295" cy="150" rx="52" ry="115" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
                <text x="295" y="32" text-anchor="middle" font-size="14" font-weight="bold" fill="#15803d">B</text>

                <circle cx="268" cy="62" r="3.5" fill="#15803d"/>
                <text x="316" y="67" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#14532d">0</text>

                <circle cx="268" cy="98" r="3.5" fill="#15803d"/>
                <text x="316" y="103" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#14532d">1</text>

                <circle cx="268" cy="134" r="3.5" fill="#15803d"/>
                <text x="316" y="139" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#14532d">2</text>

                <circle cx="268" cy="170" r="3.5" fill="#15803d"/>
                <text x="316" y="175" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#14532d">4</text>

                <circle cx="268" cy="206" r="3.5" fill="#15803d"/>
                <text x="316" y="211" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#14532d">5</text>

                <circle cx="268" cy="242" r="3.5" fill="#94a3b8"/>
                <text x="316" y="247" text-anchor="middle" font-size="13.5" font-weight="600" fill="#64748b">9</text>

                <!-- Arrows -->
                <line x1="116" y1="62" x2="260" y2="62" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowhead_em_q2)"/>
                <line x1="116" y1="98" x2="260" y2="98" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowhead_em_q2)"/>
                <line x1="116" y1="134" x2="260" y2="134" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowhead_em_q2)"/>
                <line x1="116" y1="170" x2="260" y2="170" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowhead_em_q2)"/>
                <line x1="116" y1="206" x2="260" y2="206" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowhead_em_q2)"/>

                <rect x="50" y="272" width="280" height="18" rx="9" fill="#ecfdf5" stroke="#a7f3d0"/>
                <text x="190" y="285" text-anchor="middle" font-size="11" font-weight="bold" fill="#047857">Range = {0, 1, 2, 4, 5} (Into Function)</text>
              </svg>
            </div>

            <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:12px; box-shadow:0 1px 4px rgba(0,0,0,0.04); text-align:center;">
              <div style="font-size:12.5px; font-weight:700; color:#1e3a8a; margin-bottom:8px;">📊 (ii) Cartesian Graph</div>
              <svg viewBox="0 0 380 295" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff; border-radius:8px; display:block;">
                <text x="190" y="18" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">Scale: X: 1 cm = 2 units | Y: 1 cm = 1 unit</text>

                <!-- Grid -->
                <line x1="45" y1="65" x2="355" y2="65" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="45" y1="95" x2="355" y2="95" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="45" y1="125" x2="355" y2="125" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="45" y1="155" x2="355" y2="155" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="45" y1="185" x2="355" y2="185" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="45" y1="215" x2="355" y2="215" stroke="#e2e8f0" stroke-width="1"/>

                <line x1="89" y1="50" x2="89" y2="245" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="133" y1="50" x2="133" y2="245" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="177" y1="50" x2="177" y2="245" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="221" y1="50" x2="221" y2="245" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="265" y1="50" x2="265" y2="245" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="309" y1="50" x2="309" y2="245" stroke="#e2e8f0" stroke-width="1"/>
                <line x1="353" y1="50" x2="353" y2="245" stroke="#e2e8f0" stroke-width="1"/>

                <!-- Linear Function Line -->
                <line x1="67" y1="260" x2="331" y2="80" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>
                <text x="215" y="145" fill="#1d4ed8" font-size="10.5" font-weight="bold" transform="rotate(-30 215 145)">f(x) = (x/2) - 1</text>

                <!-- Projections -->
                <line x1="133" y1="245" x2="133" y2="215" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>
                <line x1="45" y1="215" x2="133" y2="215" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>

                <line x1="177" y1="245" x2="177" y2="185" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>
                <line x1="45" y1="185" x2="177" y2="185" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>

                <line x1="265" y1="245" x2="265" y2="125" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>
                <line x1="45" y1="125" x2="265" y2="125" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>

                <line x1="309" y1="245" x2="309" y2="95" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>
                <line x1="45" y1="95" x2="309" y2="95" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>

                <!-- Axes -->
                <line x1="28" y1="245" x2="362" y2="245" stroke="#1e293b" stroke-width="2"/>
                <polygon points="362 241, 370 245, 362 249" fill="#1e293b"/>
                <text x="373" y="249" font-size="12" font-weight="bold" fill="#1e293b">X</text>
                <text x="16" y="249" font-size="12" font-weight="bold" fill="#64748b">X'</text>

                <line x1="45" y1="265" x2="45" y2="35" stroke="#1e293b" stroke-width="2"/>
                <polygon points="41 35, 45 27, 49 35" fill="#1e293b"/>
                <text x="45" y="22" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">Y</text>
                <text x="45" y="278" text-anchor="middle" font-size="12" font-weight="bold" fill="#64748b">Y'</text>

                <text x="34" y="259" font-size="11" font-weight="bold" fill="#475569">O</text>

                <!-- Numbers -->
                <text x="89" y="262" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">2</text>
                <text x="133" y="262" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">4</text>
                <text x="177" y="262" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">6</text>
                <text x="221" y="262" text-anchor="middle" font-size="10.5" fill="#475569">8</text>
                <text x="265" y="262" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">10</text>
                <text x="309" y="262" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">12</text>
                <text x="353" y="262" text-anchor="middle" font-size="10.5" fill="#475569">14</text>

                <text x="36" y="219" text-anchor="end" font-size="10.5" font-weight="bold" fill="#dc2626">1</text>
                <text x="36" y="189" text-anchor="end" font-size="10.5" font-weight="bold" fill="#dc2626">2</text>
                <text x="36" y="159" text-anchor="end" font-size="10.5" fill="#475569">3</text>
                <text x="36" y="129" text-anchor="end" font-size="10.5" font-weight="bold" fill="#dc2626">4</text>
                <text x="36" y="99" text-anchor="end" font-size="10.5" font-weight="bold" fill="#dc2626">5</text>
                <text x="36" y="69" text-anchor="end" font-size="10.5" fill="#475569">6</text>

                <!-- Points -->
                <circle cx="89" cy="245" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/>
                <rect x="67" y="216" width="44" height="18" rx="4" fill="#fef2f2" stroke="#ef4444" stroke-width="1"/>
                <text x="89" y="229" text-anchor="middle" font-size="10" font-weight="bold" fill="#b91c1c">(2, 0)</text>

                <circle cx="133" cy="215" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/>
                <rect x="142" y="206" width="44" height="18" rx="4" fill="#fef2f2" stroke="#ef4444" stroke-width="1"/>
                <text x="164" y="219" text-anchor="middle" font-size="10" font-weight="bold" fill="#b91c1c">(4, 1)</text>

                <circle cx="177" cy="185" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/>
                <rect x="186" y="176" width="44" height="18" rx="4" fill="#fef2f2" stroke="#ef4444" stroke-width="1"/>
                <text x="208" y="189" text-anchor="middle" font-size="10" font-weight="bold" fill="#b91c1c">(6, 2)</text>

                <circle cx="265" cy="125" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/>
                <rect x="274" y="116" width="48" height="18" rx="4" fill="#fef2f2" stroke="#ef4444" stroke-width="1"/>
                <text x="298" y="129" text-anchor="middle" font-size="10" font-weight="bold" fill="#b91c1c">(10, 4)</text>

                <circle cx="309" cy="95" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/>
                <rect x="290" y="66" width="46" height="18" rx="4" fill="#fef2f2" stroke="#ef4444" stroke-width="1"/>
                <text x="313" y="79" text-anchor="middle" font-size="10" font-weight="bold" fill="#b91c1c">(12, 5)</text>
              </svg>
            </div>
          </div>`,
          diagramCaption: "Diagrams: (i) Arrow Diagram of f(x) = (x/2) - 1 and (ii) Cartesian Graph of Points"
        }
      ]
    },

    // -------------------------------------------------------------
    // Section 5: Composition of Functions (Exercise 1.5)
    // -------------------------------------------------------------
    {
      id: "sec_em_5",
      title: "Exercise 1.5: Composition of Functions",
      author: "Chapter 1: Relations and Functions",
      questions: [
        {
          id: "m_em_5_1",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.5 (Q1): Composition of Functions f ∘ g and g ∘ f",
            engTitle: "Exercise 1.5 (Q1): Composition of Functions f ∘ g and g ∘ f",
            steps: [
              {
                stepNum: 1,
                badge: "① Calculate (f ∘ g)(x)",
                badgeEn: "① Calculate (f ∘ g)(x)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Calculate (f ∘ g)(x)</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      Given: &nbsp; f(x) = x - 6 &nbsp;and&nbsp; g(x) = x²
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:8px;">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      By definition: &nbsp; <b>(f ∘ g)(x) = f(g(x))</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Substitute g(x) = x² into f:
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      f(g(x)) = f(x²) = x² - 6
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ (f ∘ g)(x) = x² - 6 &nbsp;--- (1)
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Calculate (f ∘ g)(x)</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      Given: &nbsp; f(x) = x - 6 &nbsp;and&nbsp; g(x) = x²
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:8px;">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      By definition: &nbsp; <b>(f ∘ g)(x) = f(g(x))</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Substitute g(x) = x² into f:
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      f(g(x)) = f(x²) = x² - 6
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ (f ∘ g)(x) = x² - 6 &nbsp;--- (1)
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! In Exercise 1.5, we learn composition of functions. We are given f of x equals x minus 6 and g of x equals x square. First, let us find f circle g. By definition, f circle g of x means f of g of x. Put the function g of x, which is x square, inside f. Since f subtracts 6 from its input, f of x square gives x square minus 6. This is equation 1.",
                audioScriptTa: "வணக்கம் மாணவர்களே! பயிற்சி 1.5-ல் சார்புகளின் சேர்ப்பு பார்க்கிறோம். f(x) = x - 6 மற்றும் g(x) = x² கொடுக்கப்பட்டுள்ளது. முதலில் f circle g காண்போம். வரைவிலக்கணப்படி, (f ∘ g)(x) = f(g(x)). g(x)-ன் மதிப்பான x²-ஐ f-ல் பிரதியிட்டால் x² - 6 கிடைக்கும். இது சமன்பாடு 1 ஆகும்."
              },
              {
                stepNum: 2,
                badge: "② Calculate (g ∘ f)(x)",
                badgeEn: "② Calculate (g ∘ f)(x)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Calculate (g ∘ f)(x)</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      By definition: &nbsp; <b>(g ∘ f)(x) = g(f(x))</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Substitute f(x) = x - 6 into g:
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      g(f(x)) = g(x - 6) = (x - 6)²
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Expand using (a - b)² = a² - 2ab + b²:
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:4px;">
                      (x - 6)² = x² - 12x + 36
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ (g ∘ f)(x) = x² - 12x + 36 &nbsp;--- (2)
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Calculate (g ∘ f)(x)</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      By definition: &nbsp; <b>(g ∘ f)(x) = g(f(x))</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Substitute f(x) = x - 6 into g:
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      g(f(x)) = g(x - 6) = (x - 6)²
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Expand using (a - b)² = a² - 2ab + b²:
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:4px;">
                      (x - 6)² = x² - 12x + 36
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ (g ∘ f)(x) = x² - 12x + 36 &nbsp;--- (2)
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Now let us find g circle f of x. That means g of f of x. Put the function f of x, which is x minus 6, inside g. Since function g squares its input, g of (x minus 6) is (x minus 6) whole squared. Expanding with formula gives x square minus 12x plus 36. This is equation 2.",
                audioScriptTa: "படி 2. இப்போது (g ∘ f)(x) மதிப்பைக் காண்போம். இதன் பொருள் g(f(x)) ஆகும். f(x) மதிப்பான x - 6-ஐ g-ல் பிரதியிட (x - 6) ஹோல் ஸ்கொயர் கிடைக்கும். (a - b)² சூத்திரப்படி விரித்தெழுதினால்: x² - 12x + 36. இது சமன்பாடு 2 ஆகும்."
              },
              {
                stepNum: 3,
                badge: "③ Compare (f ∘ g) and (g ∘ f)",
                badgeEn: "③ Compare (f ∘ g) and (g ∘ f)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Checking if f ∘ g = g ∘ f</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      From (1): &nbsp; (f ∘ g)(x) = <b>x² - 6</b><br>
                      From (2): &nbsp; (g ∘ f)(x) = <b>x² - 12x + 36</b>
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#f87171; margin-top:10px;">
                      Clearly, x² - 6 ≠ x² - 12x + 36
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      ∴ f ∘ g ≠ g ∘ f
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:8px;">
                      ★ Important Property: In general, composition of functions is <b>NOT commutative</b>!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Checking if f ∘ g = g ∘ f</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      From (1): &nbsp; (f ∘ g)(x) = <b>x² - 6</b><br>
                      From (2): &nbsp; (g ∘ f)(x) = <b>x² - 12x + 36</b>
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#f87171; margin-top:10px;">
                      Clearly, x² - 6 ≠ x² - 12x + 36
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      ∴ f ∘ g ≠ g ∘ f
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:8px;">
                      ★ Important Property: In general, composition of functions is <b>NOT commutative</b>!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Look at both equations on our blackboard. Equation 1 gave x square minus 6. Equation 2 gave x square minus 12x plus 36. Are they equal? No, they are completely different! Therefore, f circle g is NOT equal to g circle f. Remember this important property: function composition is generally not commutative.",
                audioScriptTa: "படி 3. கரும்பலகையில் சமன்பாடு 1 மற்றும் 2-ஐப் பாருங்கள். ஒன்று x² - 6, மற்றொன்று x² - 12x + 36. இரண்டும் சமமா? இல்லை, முற்றிலும் வெவ்வேறானவை! எனவே f ∘ g சமமல்ல g ∘ f ஆகும். பொதுவாக சார்புகளின் சேர்ப்பு பரிமாற்றுப் பண்பை நிறைவு செய்யாது என்பதை நினைவில் கொள்க."
              }
            ]
          },
          q: "Find f ∘ g and g ∘ f when f(x) = x - 6 and g(x) = x². Check whether f ∘ g = g ∘ f.",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given: f(x) = x - 6, g(x) = x²<br><br>
            <b>1. f ∘ g:</b><br>
            <div style="margin:4px 0 4px 18px;">
              (f ∘ g)(x) = f(g(x))<br>
              = f(x²)<br>
              = <b>x² - 6 ---- (1)</b>
            </div><br>
            <b>2. g ∘ f:</b><br>
            <div style="margin:4px 0 4px 18px;">
              (g ∘ f)(x) = g(f(x))<br>
              = g(x - 6)<br>
              = <b>(x - 6)² = x² - 12x + 36 ---- (2)</b>
            </div><br>
            From (1) and (2):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              x² - 6 ≠ x² - 12x + 36<br>
              Therefore, f ∘ g ≠ g ∘ f.
            </div>
          </div>`,
          explanation: "In general, composition of functions is not commutative."
        },
        {
          id: "m_em_5_2",
          type: "2m",
          mark: "2 Marks",
          blackboard: {
            title: "Exercise 1.5 (Q2): Finding Unknown Parameter k when f ∘ g = g ∘ f",
            engTitle: "Exercise 1.5 (Q2): Finding Unknown Parameter k when f ∘ g = g ∘ f",
            steps: [
              {
                stepNum: 1,
                badge: "① Find (f ∘ g)(x)",
                badgeEn: "① Find (f ∘ g)(x)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Compute (f ∘ g)(x)</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      Given: f(x) = 3x + 2, &nbsp; g(x) = 6x - k
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:8px;">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      (f ∘ g)(x) = f(g(x)) = f(6x - k)
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#cbd5e1; margin-top:6px;">
                      In f, replace x with (6x - k):
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      = 3(6x - k) + 2<br>
                      = 18x - 3k + 2
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ (f ∘ g)(x) = 18x - 3k + 2 &nbsp;--- (1)
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Compute (f ∘ g)(x)</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      Given: f(x) = 3x + 2, &nbsp; g(x) = 6x - k
                    </div>
                  </div>
                  <div class="bb-box-green" style="margin-top:8px;">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      (f ∘ g)(x) = f(g(x)) = f(6x - k)
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#cbd5e1; margin-top:6px;">
                      In f, replace x with (6x - k):
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      = 3(6x - k) + 2<br>
                      = 18x - 3k + 2
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ (f ∘ g)(x) = 18x - 3k + 2 &nbsp;--- (1)
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! This is a very frequent 2-mark board exam question. We are given f of x equals 3x plus 2, and g of x equals 6x minus k. We are told that f circle g equals g circle f, and we need to find the value of k. First, let us find f circle g: that is f of g of x, which is f of (6x minus k). Multiplying 3 inside gives 18x minus 3k plus 2. This is equation 1.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! அரசுத் தேர்வில் அடிக்கடி கேட்கப்படும் மிக முக்கியமான 2 மதிப்பெண் வினா இது. f(x) = 3x + 2 மற்றும் g(x) = 6x - k. f ∘ g = g ∘ f எனில் k-ன் மதிப்பைக் காண வேண்டும். முதலில் (f ∘ g)(x) காண்போம்: f(6x - k) = 3(6x - k) + 2. அடைப்பை நீக்கினால் 18x - 3k + 2 கிடைக்கும். இது சமன்பாடு 1 ஆகும்."
              },
              {
                stepNum: 2,
                badge: "② Find (g ∘ f)(x)",
                badgeEn: "② Find (g ∘ f)(x)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Compute (g ∘ f)(x)</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      (g ∘ f)(x) = g(f(x)) = g(3x + 2)
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#cbd5e1; margin-top:6px;">
                      In g, replace x with (3x + 2):
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      = 6(3x + 2) - k<br>
                      = 18x + 12 - k
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ (g ∘ f)(x) = 18x + 12 - k &nbsp;--- (2)
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Compute (g ∘ f)(x)</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      (g ∘ f)(x) = g(f(x)) = g(3x + 2)
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#cbd5e1; margin-top:6px;">
                      In g, replace x with (3x + 2):
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      = 6(3x + 2) - k<br>
                      = 18x + 12 - k
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#fde047; margin-top:6px;">
                      ∴ (g ∘ f)(x) = 18x + 12 - k &nbsp;--- (2)
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Next, let us find g circle f of x: that is g of f of x, which is g of (3x plus 2). Function g multiplies its input by 6 and subtracts k: so 6 into (3x plus 2) minus k gives 18x plus 12 minus k. This is equation 2.",
                audioScriptTa: "படி 2. அடுத்து (g ∘ f)(x) மதிப்பைக் காண்போம்: g(f(x)) = g(3x + 2). g-ல் x உள்ள இடத்தில் (3x + 2) எனப் பிரதியிட: 6(3x + 2) - k. 6-ஐ உள்ளே பெருக்கினால் 18x + 12 - k கிடைக்கும். இது சமன்பாடு 2 ஆகும்."
              },
              {
                stepNum: 3,
                badge: "③ Equate and Solve for k",
                badgeEn: "③ Equate and Solve for k",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Equate (1) and (2) since f ∘ g = g ∘ f</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      18x - 3k + 2 = 18x + 12 - k
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Cancel 18x from both sides:
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">
                      -3k + 2 = 12 - k
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Bring k terms to left and numbers to right:
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">
                      -3k + k = 12 - 2<br>
                      -2k = 10
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:8px;">
                      k = 10 / (-2) = -5
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin-top:6px;">
                      ∴ k = -5
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Equate (1) and (2) since f ∘ g = g ∘ f</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      18x - 3k + 2 = 18x + 12 - k
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Cancel 18x from both sides:
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">
                      -3k + 2 = 12 - k
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      Bring k terms to left and numbers to right:
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">
                      -3k + k = 12 - 2<br>
                      -2k = 10
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:8px;">
                      k = 10 / (-2) = -5
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin-top:6px;">
                      ∴ k = -5
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Since f circle g equals g circle f, equate both expressions: 18x minus 3k plus 2 equals 18x plus 12 minus k. 18x cancels from both sides! Bringing k to the left: minus 3k plus k is minus 2k. Bringing numbers to the right: 12 minus 2 is 10. So minus 2k equals 10, which gives k equals 10 divided by minus 2, which is minus 5. The value of k is minus 5!",
                audioScriptTa: "படி 3. f ∘ g = g ∘ f எனக் கொடுக்கப்பட்டுள்ளதால், சமன்பாடுகள் 1 மற்றும் 2-ஐ சமப்படுத்துவோம்: 18x - 3k + 2 = 18x + 12 - k. இருபுறமும் உள்ள 18x நீங்கிவிடும். -3k + k = 12 - 2, அதாவது -2k = 10. k = 10 வகுத்தல் -2, எனவே k = -5 ஆகும்!"
              },
              {
                stepNum: 4,
                badge: "④ Verification",
                badgeEn: "④ Verification",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Teacher's Verification Check</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      Let us substitute <b>k = -5</b> back into equations (1) and (2):
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:6px;">
                      • (f ∘ g)(x) = 18x - 3(-5) + 2 = 18x + 15 + 2 = <b>18x + 17</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:4px;">
                      • (g ∘ f)(x) = 18x + 12 - (-5) = 18x + 12 + 5 = <b>18x + 17</b>
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#fde047; margin-top:8px;">
                      Both sides equal 18x + 17! Our answer k = -5 is 100% correct!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Teacher's Verification Check</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      Let us substitute <b>k = -5</b> back into equations (1) and (2):
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:6px;">
                      • (f ∘ g)(x) = 18x - 3(-5) + 2 = 18x + 15 + 2 = <b>18x + 17</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#86efac; margin-top:4px;">
                      • (g ∘ f)(x) = 18x + 12 - (-5) = 18x + 12 + 5 = <b>18x + 17</b>
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#fde047; margin-top:8px;">
                      Both sides equal 18x + 17! Our answer k = -5 is 100% correct!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4. Let us quickly verify our result. If k is minus 5, then 18x minus 3 times minus 5 plus 2 gives 18x plus 17. And 18x plus 12 minus minus 5 gives 18x plus 17 as well! Both sides match exactly. Our answer k equals minus 5 is perfectly correct!",
                audioScriptTa: "படி 4. நமது விடையைச் சரிபார்ப்போம்: k = -5 எனப் பிரதியிட்டால், இரு சமன்பாடுகளிலும் 18x + 17 என்றே கிடைக்கிறது. எனவே நமது விடையான k = -5 என்பது நூறு சதவீதம் சரியானது!"
              }
            ]
          },
          examYear: "2023",
          examTag: "2023*",
          isImportant: true,
          q: "Find the value of k, such that f ∘ g = g ∘ f, where f(x) = 3x + 2 and g(x) = 6x - k.",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given: f(x) = 3x + 2, g(x) = 6x - k and f ∘ g = g ∘ f.<br><br>
            <div style="margin:4px 0 4px 18px;">
              (f ∘ g)(x) = f(g(x)) = f(6x - k) = 3(6x - k) + 2 = <b>18x - 3k + 2 ---- (1)</b><br><br>
              (g ∘ f)(x) = g(f(x)) = g(3x + 2) = 6(3x + 2) - k = <b>18x + 12 - k ---- (2)</b>
            </div><br>
            Since f ∘ g = g ∘ f, equate (1) and (2):<br>
            <div style="margin:4px 0 4px 18px;">
              18x - 3k + 2 = 18x + 12 - k<br>
              -3k + k = 12 - 2<br>
              -2k = 10<br>
              k = 10 / -2<br>
              <b>k = -5</b>
            </div>
          </div>`,
          explanation: "Equating the two composite functions yields the value of the unknown parameter k."
        },
        {
          id: "m_em_5_3",
          videoUrl: "https://youtu.be/EUWokdlnu2c",
          type: "5m",
          mark: "5 Marks",
          examYear: "2024",
          examTag: "2024*",
          isImportant: true,
          q: "If f(x) = x - 1, g(x) = 3x + 1 and h(x) = x², show that (f ∘ g) ∘ h = f ∘ (g ∘ h).",
          ans: `<div style="line-height:1.8;">
            <b>Solution:</b><br>
            Given: f(x) = x - 1, g(x) = 3x + 1, h(x) = x²<br><br>
            <b>L.H.S = (f ∘ g) ∘ h:</b><br>
            <div style="margin:4px 0 4px 18px;">
              First find (f ∘ g)(x):<br>
              (f ∘ g)(x) = f(g(x)) = f(3x + 1) = (3x + 1) - 1 = <b>3x</b><br><br>
              Now, ((f ∘ g) ∘ h)(x):<br>
              (f ∘ g)(h(x)) = (f ∘ g)(x²)<br>
              <b>L.H.S = 3(x²) = 3x² ---- (1)</b>
            </div><br>
            <b>R.H.S = f ∘ (g ∘ h):</b><br>
            <div style="margin:4px 0 4px 18px;">
              First find (g ∘ h)(x):<br>
              (g ∘ h)(x) = g(h(x)) = g(x²) = <b>3x² + 1</b><br><br>
              Now, (f ∘ (g ∘ h))(x):<br>
              f((g ∘ h)(x)) = f(3x² + 1) = (3x² + 1) - 1<br>
              <b>R.H.S = 3x² ---- (2)</b>
            </div><br>
            From (1) and (2):<br>
            <div style="margin:4px 0 4px 18px; font-weight:700;">
              L.H.S = R.H.S<br>
              Hence, (f ∘ g) ∘ h = f ∘ (g ∘ h) is proved.
            </div>
          </div>`,
          explanation: "Composition of functions always satisfies the associative property.",
          blackboard: {
            title: "Blackboard Demo: Associativity of Composite Functions",
            engTitle: "Blackboard Demo: Associativity of Composite Functions",
            steps: [
              {
                stepNum: 1,
                badge: "Step 1: Write given functions",
                badgeEn: "Step 1: Write given functions",
                chalkHtml: `
                  <div class="bb-line bb-title">Given Functions:</div>
                  <div class="bb-line">• <b>f(x)</b> = x - 1</div>
                  <div class="bb-line">• <b>g(x)</b> = 3x + 1</div>
                  <div class="bb-line">• <b>h(x)</b> = x²</div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title">Given Functions:</div>
                  <div class="bb-line">• <b>f(x)</b> = x - 1</div>
                  <div class="bb-line">• <b>g(x)</b> = 3x + 1</div>
                  <div class="bb-line">• <b>h(x)</b> = x²</div>
                `,
                audioScriptTa: "Step 1. Write the given functions. f of x equals x minus 1. g of x equals 3x plus 1. And h of x equals x squared.",
                audioScriptEn: "Step 1. Write the given functions. f of x equals x minus 1. g of x equals 3x plus 1. And h of x equals x squared."
              },
              {
                stepNum: 2,
                badge: "Step 2: L.H.S - First find (f ∘ g)",
                badgeEn: "Step 2: L.H.S - First find (f ∘ g)",
                chalkHtml: `
                  <div class="bb-line bb-title">L.H.S = (f ∘ g) ∘ h</div>
                  <div class="bb-line">First calculate the bracket term (f ∘ g)(x):</div>
                  <div class="bb-line highlight">(f ∘ g)(x) = f(g(x)) = f(3x + 1)</div>
                  <div class="bb-line">Substitute (3x + 1) into f:</div>
                  <div class="bb-line highlight">= (3x + 1) - 1 = <b style="color:#fde047;">3x</b></div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title">L.H.S = (f ∘ g) ∘ h</div>
                  <div class="bb-line">First calculate the bracket term (f ∘ g)(x):</div>
                  <div class="bb-line highlight">(f ∘ g)(x) = f(g(x)) = f(3x + 1)</div>
                  <div class="bb-line">Substitute (3x + 1) into f:</div>
                  <div class="bb-line highlight">= (3x + 1) - 1 = <b style="color:#fde047;">3x</b></div>
                `,
                audioScriptTa: "Step 2. To calculate Left Hand Side, first find f compose g. Substituting 3x plus 1 into f gives 3x plus 1 minus 1, which equals 3x.",
                audioScriptEn: "Step 2. To calculate Left Hand Side, first find f compose g. Substituting 3x plus 1 into f gives 3x plus 1 minus 1, which equals 3x."
              },
              {
                stepNum: 3,
                badge: "Step 3: L.H.S with h(x) (Equation 1)",
                badgeEn: "Step 3: L.H.S with h(x) (Equation 1)",
                chalkHtml: `
                  <div class="bb-line bb-title">Now compute ((f ∘ g) ∘ h)(x):</div>
                  <div class="bb-line">= (f ∘ g)(h(x)) = (f ∘ g)(x²)</div>
                  <div class="bb-line formula">
                    L.H.S = 3(x²) = 3x² <span class="bb-eq">---- (1)</span>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title">Now compute ((f ∘ g) ∘ h)(x):</div>
                  <div class="bb-line">= (f ∘ g)(h(x)) = (f ∘ g)(x²)</div>
                  <div class="bb-line formula">
                    L.H.S = 3(x²) = 3x² <span class="bb-eq">---- (1)</span>
                  </div>
                `,
                audioScriptTa: "Step 3. Substitute h of x which is x squared into f compose g. We get 3 times x squared, which is 3x squared. Mark this as equation 1.",
                audioScriptEn: "Step 3. Substitute h of x which is x squared into f compose g. We get 3 times x squared, which is 3x squared. Mark this as equation 1."
              },
              {
                stepNum: 4,
                badge: "Step 4: R.H.S - f ∘ (g ∘ h) (Equation 2)",
                badgeEn: "Step 4: R.H.S - f ∘ (g ∘ h) (Equation 2)",
                chalkHtml: `
                  <div class="bb-line bb-title">R.H.S = f ∘ (g ∘ h)</div>
                  <div class="bb-line">First (g ∘ h)(x) = g(h(x)) = g(x²) = <b style="color:#93c5fd;">3x² + 1</b></div>
                  <div class="bb-line" style="margin-top:6px;">Now f((g ∘ h)(x)) = f(3x² + 1) = (3x² + 1) - 1</div>
                  <div class="bb-line formula" style="margin-top:8px;">
                    R.H.S = 3x² <span class="bb-eq">---- (2)</span>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title">R.H.S = f ∘ (g ∘ h)</div>
                  <div class="bb-line">First (g ∘ h)(x) = g(h(x)) = g(x²) = <b style="color:#93c5fd;">3x² + 1</b></div>
                  <div class="bb-line" style="margin-top:6px;">Now f((g ∘ h)(x)) = f(3x² + 1) = (3x² + 1) - 1</div>
                  <div class="bb-line formula" style="margin-top:8px;">
                    R.H.S = 3x² <span class="bb-eq">---- (2)</span>
                  </div>
                `,
                audioScriptTa: "Step 4. For Right Hand Side, first g compose h gives 3x squared plus 1. Substituting this into f gives 3x squared plus 1 minus 1, which equals 3x squared. Mark this as equation 2.",
                audioScriptEn: "Step 4. For Right Hand Side, first g compose h gives 3x squared plus 1. Substituting this into f gives 3x squared plus 1 minus 1, which equals 3x squared. Mark this as equation 2."
              },
              {
                stepNum: 5,
                badge: "Step 5: Conclusion (Proved)",
                badgeEn: "Step 5: Conclusion (Proved)",
                chalkHtml: `
                  <div class="bb-line bb-title">Conclusion:</div>
                  <div class="bb-line">From equations (1) and (2):</div>
                  <div class="bb-line formula" style="color:#86efac; font-size:18px;">
                    L.H.S = R.H.S (3x² = 3x²)
                  </div>
                  <div class="bb-line" style="margin-top:10px; color:#fef08a; font-weight:800; font-size:17px;">
                    ∴ (f ∘ g) ∘ h = f ∘ (g ∘ h) is proved! ✓
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title">Conclusion:</div>
                  <div class="bb-line">From equations (1) and (2):</div>
                  <div class="bb-line formula" style="color:#86efac; font-size:18px;">
                    L.H.S = R.H.S (3x² = 3x²)
                  </div>
                  <div class="bb-line" style="margin-top:10px; color:#fef08a; font-weight:800; font-size:17px;">
                    ∴ (f ∘ g) ∘ h = f ∘ (g ∘ h) is proved! ✓
                  </div>
                `,
                audioScriptTa: "Step 5. From equations 1 and 2, both LHS and RHS equal 3x squared. Hence, the associative property of composite functions is proved.",
                audioScriptEn: "Step 5. From equations 1 and 2, both LHS and RHS equal 3x squared. Hence, the associative property of composite functions is proved."
              }
            ]
          },
        }
      ]
    },

    // -------------------------------------------------------------
    // Section 6: Book-Back Multiple Choice Questions (1-Mark MCQs)
    // -------------------------------------------------------------
    {
      id: "sec_em_6",
      title: "1-Mark Multiple Choice Questions",
      author: "Board Exam Revision Question Bank",
      questions: [
        {
          id: "m_em_mcq_1",
          type: "1m",
          mark: "1 Mark",
          examYear: "2022",
          examTag: "2022*",
          isImportant: true,
          q: "If n(A × B) = 6 and A = {1,&nbsp;3}, then n(B) is:",
          options: ["(A) 1", "(B) 2", "(C) 3", "(D) 6"],
          ans: "<b>(C) 3</b><br><b>Explanation:</b> Formula: n(A × B) = n(A) × n(B).<br>Here n(A) = 2. So 6 = 2 × n(B) ⇒ n(B) = 6 / 2 = 3.",
          explanation: "Apply formula n(A × B) = n(A) × n(B)."
        },
        {
          id: "m_em_mcq_2",
          type: "1m",
          mark: "1 Mark",
          examYear: "2024",
          examTag: "2024*",
          isImportant: true,
          q: "If A = {a,&nbsp;b,&nbsp;p}, B = {2,&nbsp;3}, C = {p,&nbsp;q,&nbsp;r,&nbsp;s}, then n[(A ∪ C) × B] is:",
          options: ["(A) 8", "(B) 20", "(C) 12", "(D) 16"],
          ans: "<b>(C) 12</b><br><b>Explanation:</b> A ∪ C = {a,&nbsp;b,&nbsp;p,&nbsp;q,&nbsp;r,&nbsp;s} ⇒ n(A ∪ C) = 6.<br>n(B) = 2.<br>n[(A ∪ C) × B] = 6 × 2 = 12.",
          explanation: "Multiply the cardinality of the union by the cardinality of B."
        },
        {
          id: "m_em_mcq_3",
          type: "1m",
          mark: "1 Mark",
          q: "If A = {1,&nbsp;2}, B = {1,&nbsp;2,&nbsp;3,&nbsp;4}, C = {5,&nbsp;6} and D = {5,&nbsp;6,&nbsp;7,&nbsp;8}, then state which of the following statement is true?",
          options: ["(A) (A × C) ⊂ (B × D)", "(B) (B × D) ⊂ (A × C)", "(C) (A × B) ⊂ (A × D)", "(D) (D × A) ⊂ (B × A)"],
          ans: "<b>(A) (A × C) ⊂ (B × D)</b><br><b>Explanation:</b> Since A ⊂ B and C ⊂ D, their Cartesian product is also a subset: (A × C) ⊂ (B × D).",
          explanation: "Subset property extends to Cartesian products."
        },
        {
          id: "m_em_mcq_4",
          type: "1m",
          mark: "1 Mark",
          q: "If there are 1024 relations from a set A = {1,&nbsp;2,&nbsp;3,&nbsp;4,&nbsp;5} to a set B, then the number of elements in B is:",
          options: ["(A) 3", "(B) 2", "(C) 4", "(D) 8"],
          ans: "<b>(B) 2</b><br><b>Explanation:</b> Total relations = 2^(n(A) × n(B)).<br>Given: n(A) = 5 and total relations = 1024 = 2^10.<br>Therefore, 5 × n(B) = 10 ⇒ n(B) = 10 / 5 = 2.",
          explanation: "Use 2^(p × q) = 1024 = 2^10 to find q."
        },
        {
          id: "m_em_mcq_5",
          type: "1m",
          mark: "1 Mark",
          q: "The range of the relation R = {(x, x²) | x is a prime number less than 13} is:",
          options: ["(A) {2,&nbsp;3,&nbsp;5,&nbsp;7}", "(B) {2,&nbsp;3,&nbsp;5,&nbsp;7,&nbsp;11}", "(C) {4,&nbsp;9,&nbsp;25,&nbsp;49,&nbsp;121}", "(D) {1,&nbsp;4,&nbsp;9,&nbsp;25,&nbsp;49,&nbsp;121}"],
          ans: "<b>(C) {4, 9, 25, 49, 121}</b><br><b>Explanation:</b> Prime numbers less than 13 are x = {2,&nbsp;3,&nbsp;5,&nbsp;7,&nbsp;11}.<br>Their squares (x²): 2² = 4, 3² = 9, 5² = 25, 7² = 49, 11² = 121.<br>Range = {4,&nbsp;9,&nbsp;25,&nbsp;49,&nbsp;121}.",
          explanation: "Squares of the prime numbers form the range set."
        },
        {
          id: "m_em_mcq_6",
          type: "1m",
          mark: "1 Mark",
          q: "If the ordered pairs (a + 2, 4) and (5, 2a + b) are equal, then (a, b) is:",
          options: ["(A) (2, -2)", "(B) (5, 1)", "(C) (2, 3)", "(D) (3, -2)"],
          ans: "<b>(D) (3, -2)</b><br><b>Explanation:</b> Equating corresponding coordinates:<br>• a + 2 = 5 ⇒ a = 5 - 2 = 3<br>• 2a + b = 4 ⇒ 2(3) + b = 4 ⇒ 6 + b = 4 ⇒ b = 4 - 6 = -2.<br>Thus, (a, b) = (3, -2).",
          explanation: "Equate x-coordinates and y-coordinates separately."
        },
        {
          id: "m_em_mcq_7",
          type: "1m",
          mark: "1 Mark",
          q: "Let n(A) = m and n(B) = n, then the total number of non-empty relations that can be defined from A to B is:",
          options: ["(A) m^n", "(B) n^m", "(C) 2^(mn) - 1", "(D) 2^(mn)"],
          ans: "<b>(C) 2^(mn) - 1</b><br><b>Explanation:</b> Total relations = 2^(mn). Subtracting the empty relation gives non-empty relations = 2^(mn) - 1.",
          explanation: "Deduct 1 for the empty set to get non-empty relations."
        },
        {
          id: "m_em_mcq_8",
          type: "1m",
          mark: "1 Mark",
          q: "If f: A ➔ B is a bijective function and if n(B) = 7, then n(A) is equal to:",
          options: ["(A) 7", "(B) 49", "(C) 1", "(D) 14"],
          ans: "<b>(A) 7</b><br><b>Explanation:</b> For a function to be bijective (one-to-one and onto), the number of elements in the domain and co-domain must be equal: n(A) = n(B) = 7.",
          explanation: "Bijective functions have equal domain and co-domain cardinalities."
        },
        {
          id: "m_em_mcq_9",
          type: "1m",
          mark: "1 Mark",
          q: "If f(x) = √(1 + x²), then:",
          options: ["(A) f(xy) = f(x).f(y)", "(B) f(xy) ≥ f(x).f(y)", "(C) f(xy) ≤ f(x).f(y)", "(D) None of these"],
          ans: "<b>(C) f(xy) ≤ f(x).f(y)</b><br><b>Explanation:</b> f(x).f(y) = √(1 + x²)√(1 + y²) = √(1 + x² + y² + x²y²).<br>f(xy) = √(1 + x²y²).<br>Since x² + y² ≥ 0, we always have f(xy) ≤ f(x).f(y).",
          explanation: "√(1 + x²y²) ≤ √(1 + x² + y² + x²y²) confirms f(xy) ≤ f(x).f(y)."
        },
        {
          id: "m_em_mcq_10",
          type: "1m",
          mark: "1 Mark",
          q: "The function f(x) = (x + 1)³ - (x - 1)³ represents:",
          options: ["(A) a linear function", "(B) a cubic function", "(C) a reciprocal function", "(D) a quadratic function"],
          ans: "<b>(D) a quadratic function</b><br><b>Explanation:</b> (x + 1)³ = x³ + 3x² + 3x + 1<br>(x - 1)³ = x³ - 3x² + 3x - 1<br>Subtracting gives: f(x) = 6x² + 2. Since the highest degree is 2, it is a quadratic function.",
          explanation: "The cubic terms cancel out leaving degree 2."
        }
      ]
    },

    // -------------------------------------------------------------
    // Additional Practice Questions (In-Text)
    // -------------------------------------------------------------
    {
      id: "sec_math_em_u1_add_practice",
      title: "Additional Practice Questions (In-Text)",
      author: "Unit 1: Relations and Functions - Extra Exam Practice",
      questions: [
        {
          id: "m_em_u1_add_q1",
          type: "2m",
          mark: "2 Marks | Additional Practice (In-Text)",
          blackboard: {
            title: "Additional Practice: Calculating Function Values for f(x) = 3x - 5",
            engTitle: "Additional Practice: Calculating Function Values for f(x) = 3x - 5",
            steps: [
              {
                stepNum: 1,
                badge: "① Given Rule",
                badgeEn: "① Given Rule",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand the Given Function</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Function Rule:</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#ffffff; text-align:center; margin:8px 0;">
                      f(x) = 3x - 5
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1;">
                      Multiply the input by 3, then subtract 5.
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">We need to calculate two values:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">1. <b>f(4)</b> &nbsp;➔&nbsp; substitute x = 4</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2. <b>f(-2)</b> &nbsp;➔&nbsp; substitute x = -2</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand the Given Function</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Function Rule:</div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#ffffff; text-align:center; margin:8px 0;">
                      f(x) = 3x - 5
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1;">
                      Multiply the input by 3, then subtract 5.
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">We need to calculate two values:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">1. <b>f(4)</b> &nbsp;➔&nbsp; substitute x = 4</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:4px;">2. <b>f(-2)</b> &nbsp;➔&nbsp; substitute x = -2</div>
                  </div>
                `,
                audioScriptEn: "Hello children! Let us solve this additional practice problem. We are given the linear function f of x equals 3x minus 5. We need to find the value of f of 4 and f of minus 2. It is direct substitution: replace x with each given value.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! இந்த கூடுதல் பயிற்சி வினாவைப் பார்ப்போம். f(x) = 3x - 5 என்ற நேரிய சார்பு கொடுக்கப்பட்டுள்ளது. f(4) மற்றும் f(-2) ஆகியவற்றின் மதிப்புகளைக் காண வேண்டும். x இருக்கும் இடங்களில் கொடுக்கப்பட்ட மதிப்புகளைப் பிரதியிட வேண்டும்."
              },
              {
                stepNum: 2,
                badge: "② Calculate f(4)",
                badgeEn: "② Calculate f(4)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Substitute x = 4</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      f(4) = 3(4) - 5
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      f(4) = 12 - 5
                    </div>
                    <div class="bb-line" style="font-size:20px; font-weight:800; color:#86efac; margin-top:8px;">
                      f(4) = 7
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Substitute x = 4</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      f(4) = 3(4) - 5
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      f(4) = 12 - 5
                    </div>
                    <div class="bb-line" style="font-size:20px; font-weight:800; color:#86efac; margin-top:8px;">
                      f(4) = 7
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Let us find f of 4. Replace x with 4 inside brackets. 3 times 4 gives 12. And 12 minus 5 gives 7! So f of 4 is 7.",
                audioScriptTa: "படி 2. f(4) மதிப்பைக் காண்போம். x உள்ள இடத்தில் 4-ஐப் பிரதியிடுவோம். 3 பெருக்கல் 4 என்பது 12. 12 கழித்தல் 5 என்பது 7 ஆகும்! எனவே f(4) = 7."
              },
              {
                stepNum: 3,
                badge: "③ Calculate f(-2)",
                badgeEn: "③ Calculate f(-2)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Substitute x = -2</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      f(-2) = 3(-2) - 5
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      f(-2) = -6 - 5
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:4px;">
                      Both numbers have negative signs, so add and keep negative sign:
                    </div>
                    <div class="bb-line" style="font-size:20px; font-weight:800; color:#86efac; margin-top:8px;">
                      f(-2) = -11
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Substitute x = -2</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      f(-2) = 3(-2) - 5
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      f(-2) = -6 - 5
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:4px;">
                      Both numbers have negative signs, so add and keep negative sign:
                    </div>
                    <div class="bb-line" style="font-size:20px; font-weight:800; color:#86efac; margin-top:8px;">
                      f(-2) = -11
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Now let us find f of minus 2. Replace x with minus 2. 3 times minus 2 gives minus 6. Then we have minus 5. Minus 6 and minus 5 gives minus 11. Be careful with signs: two negative numbers add up to a bigger negative number!",
                audioScriptTa: "படி 3. இப்போது f(-2) மதிப்பைக் காண்போம். x-க்கு பதிலாக -2 பிரதியிடுவோம். 3 பெருக்கல் -2 என்பது -6. அதனுடன் -5 ஐச் சேர்த்தால் -11 கிடைக்கும். குறிகளை கவனமாகப் பாருங்கள்: இரண்டு குறை எண்களைக் கூட்டும்போது விடை குறை எண்ணாகவே வரும்!"
              },
              {
                stepNum: 4,
                badge: "④ Final Answers",
                badgeEn: "④ Final Answers",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Final Results</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac;">
                      f(4) = 7
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:8px;">
                      f(-2) = -11
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Final Results</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac;">
                      f(4) = 7
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:8px;">
                      f(-2) = -11
                    </div>
                  </div>
                `,
                audioScriptEn: "Excellent! Our final answers are f of 4 equals 7 and f of minus 2 equals minus 11. Very simple and clear!",
                audioScriptTa: "மிக நன்று! நமது இறுதி விடைகள் f(4) = 7 மற்றும் f(-2) = -11 ஆகும். மிக எளிமையாகவும் தெளிவாகவும் விடை கிடைத்துவிட்டது!"
              }
            ]
          },
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u1_add_practice",
          q: "If f(x) = 3x - 5, find the values of f(4) and f(-2).",
          ans: `<div style="line-height:1.8;">
            <b>Given function:</b> f(x) = 3x - 5<br><br>
            <b>Step 1: Substitute x = 4:</b><br>
            f(4) = 3(4) - 5<br>
            f(4) = 12 - 5 = <b>7</b><br><br>
            <b>Step 2: Substitute x = -2:</b><br>
            f(-2) = 3(-2) - 5<br>
            f(-2) = -6 - 5 = <b>-11</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Final Answer: f(4) = 7 &nbsp;and&nbsp; f(-2) = -11
            </div>
          </div>`,
          audioScript: "Given function f of x equals 3x minus 5. Step 1: Substitute x equals 4. f of 4 equals 3 times 4 minus 5, which equals 12 minus 5, giving 7. Step 2: Substitute x equals minus 2. f of minus 2 equals 3 times minus 2 minus 5, which equals minus 6 minus 5, giving minus 11. Final answer: f of 4 is 7 and f of minus 2 is minus 11."
        },
        {
          id: "m_em_u1_add_q2",
          type: "2m",
          mark: "2 Marks | Additional Practice (In-Text)",
          blackboard: {
            title: "Additional Practice: Finding the Range of f(x) = 2x",
            engTitle: "Additional Practice: Finding the Range of f(x) = 2x",
            steps: [
              {
                stepNum: 1,
                badge: "① Given Data",
                badgeEn: "① Given Data",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand the Given Function and Sets</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      • Domain A = {1, 2, 3, 4}<br>
                      • Co-domain B = {2, 4, 6, 8}<br>
                      • Function Rule: <b>f(x) = 2x</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      To find the <b>Range</b>, we must compute the image of every element in Domain A!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand the Given Function and Sets</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      • Domain A = {1, 2, 3, 4}<br>
                      • Co-domain B = {2, 4, 6, 8}<br>
                      • Function Rule: <b>f(x) = 2x</b>
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      To find the <b>Range</b>, we must compute the image of every element in Domain A!
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! In this question, domain A is {1, 2, 3, 4} and co-domain B is {2, 4, 6, 8}. The function rule is f of x equals 2x. We need to find the range. What is range? Range is simply the set of all outputs, or images, produced by the function. Let us find them one by one.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! மதிப்பகம் A = {1, 2, 3, 4} மற்றும் துணை மதிப்பகம் B = {2, 4, 6, 8}. விதி f(x) = 2x. நாம் வீச்சகத்தைக் காண வேண்டும். வீச்சகம் என்பது மதிப்பக உறுப்புகளின் அனைத்து நிழலுருக்களின் கணமாகும். அவற்றை ஒவ்வொன்றாகக் காண்போம்."
              },
              {
                stepNum: 2,
                badge: "② Compute All Images",
                badgeEn: "② Compute All Images",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Find Images for each element in Domain A</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      • For x = 1 &nbsp;➔&nbsp; f(1) = 2(1) = <b>2</b> ∈ B<br>
                      • For x = 2 &nbsp;➔&nbsp; f(2) = 2(2) = <b>4</b> ∈ B<br>
                      • For x = 3 &nbsp;➔&nbsp; f(3) = 2(3) = <b>6</b> ∈ B<br>
                      • For x = 4 &nbsp;➔&nbsp; f(4) = 2(4) = <b>8</b> ∈ B
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Find Images for each element in Domain A</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      • For x = 1 &nbsp;➔&nbsp; f(1) = 2(1) = <b>2</b> ∈ B<br>
                      • For x = 2 &nbsp;➔&nbsp; f(2) = 2(2) = <b>4</b> ∈ B<br>
                      • For x = 3 &nbsp;➔&nbsp; f(3) = 2(3) = <b>6</b> ∈ B<br>
                      • For x = 4 &nbsp;➔&nbsp; f(4) = 2(4) = <b>8</b> ∈ B
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. Let us compute the outputs: 2 times 1 is 2. 2 times 2 is 4. 2 times 3 is 6. And 2 times 4 is 8. All four values belong to set B.",
                audioScriptTa: "படி 2. நிழலுருக்களைக் கணக்கிடுவோம்: 2 பெருக்கல் 1 = 2, 2 பெருக்கல் 2 = 4, 2 பெருக்கல் 3 = 6, 2 பெருக்கல் 4 = 8. இந்நான்கு மதிப்புகளும் B கணத்தில் உள்ளன."
              },
              {
                stepNum: 3,
                badge: "③ Write the Range Set",
                badgeEn: "③ Write the Range Set",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Range Set and Special Property</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Range Definition:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      Range of f = {all images}
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin:8px 0;">
                      Range of f = {2, 4, 6, 8}
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:6px;">
                      ★ Notice: Range of f = Co-domain B. Therefore, f is an <b>Onto (Surjective) function</b>!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Range Set and Special Property</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Range Definition:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      Range of f = {all images}
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin:8px 0;">
                      Range of f = {2, 4, 6, 8}
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:6px;">
                      ★ Notice: Range of f = Co-domain B. Therefore, f is an <b>Onto (Surjective) function</b>!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Now collect all the images inside curly brackets: Range of f equals {2, 4, 6, 8}. Also notice that the range is exactly equal to the co-domain B, which means this is an onto function. Excellent!",
                audioScriptTa: "படி 3. கிடைத்த நிழலுருக்களைக் கண அடைப்புக் குறிக்குள் எழுதினால்: f-ன் வீச்சகம் = {2, 4, 6, 8}. இங்கு வீச்சகமும் துணை மதிப்பகமும் சமமாக இருப்பதால், இது ஒரு மேல்சார்பாகும்!"
              }
            ]
          },
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u1_add_practice",
          q: "If A = {1, 2, 3, 4} and B = {2, 4, 6, 8}, and the function f: A → B is defined by f(x) = 2x, find the range of f.",
          ans: `<div style="line-height:1.8;">
            <b>Given:</b><br>
            • Domain A = {1, 2, 3, 4}<br>
            • Co-domain B = {2, 4, 6, 8}<br>
            • Rule: f(x) = 2x<br><br>
            <b>Step 1: Find the images of each element in domain A:</b><br>
            • f(1) = 2(1) = 2<br>
            • f(2) = 2(2) = 4<br>
            • f(3) = 2(3) = 6<br>
            • f(4) = 2(4) = 8<br><br>
            <b>Step 2: Write the Range:</b><br>
            The range is the set of all images.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Range of f = {2, 4, 6, 8}
            </div>
          </div>`,
          audioScript: "Domain A equals set of 1, 2, 3, 4. Co-domain B equals set of 2, 4, 6, 8. Rule is f of x equals 2x. Step 1: Find the images. f of 1 equals 2, f of 2 equals 4, f of 3 equals 6, and f of 4 equals 8. Step 2: The range is the set of all images. Therefore, Range of f equals set of 2, 4, 6, 8."
        },
        {
          id: "m_em_u1_add_q3",
          type: "2m",
          mark: "2 Marks | Additional Practice (In-Text)",
          blackboard: {
            title: "Additional Practice: Finding Roots of f(x) = x² + 2x - 3 = 0",
            engTitle: "Additional Practice: Finding Roots of f(x) = x² + 2x - 3 = 0",
            steps: [
              {
                stepNum: 1,
                badge: "① Set Equation f(x) = 0",
                badgeEn: "① Set Equation f(x) = 0",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Set the Quadratic Equation to Zero</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      Given function: f(x) = x² + 2x - 3
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      We are given that <b>f(x) = 0</b>:
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; text-align:center; margin:8px 0;">
                      x² + 2x - 3 = 0
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Factorisation Conditions:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• Product of two numbers must equal <b>-3</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• Sum of the two numbers must equal <b>+2</b></div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Set the Quadratic Equation to Zero</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#67e8f9;">
                      Given function: f(x) = x² + 2x - 3
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      We are given that <b>f(x) = 0</b>:
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; text-align:center; margin:8px 0;">
                      x² + 2x - 3 = 0
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Factorisation Conditions:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• Product of two numbers must equal <b>-3</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• Sum of the two numbers must equal <b>+2</b></div>
                  </div>
                `,
                audioScriptEn: "Hello children! In this question, we have f of x equals x square plus 2x minus 3, and we need to find the values of x for which f of x equals zero. So we set x square plus 2x minus 3 equal to zero. To factorise this quadratic equation, we need two numbers whose product is minus 3 and whose sum is plus 2. Let us find them slowly.",
                audioScriptTa: "வணக்கம் மாணவர்களே! f(x) = x² + 2x - 3 என்ற சார்பு பூச்சியமாகும் x-ன் மதிப்புகளைக் காண வேண்டும். எனவே x² + 2x - 3 = 0 என அமைப்போம். இருபடிச் சமன்பாட்டை காரணிப்படுத்த, பெருக்குத்தொகை -3 ஆகவும் கூடுதல் +2 ஆகவும் இருக்கும் இரு எண்களைக் காண வேண்டும்."
              },
              {
                stepNum: 2,
                badge: "② Factor Pairs of -3",
                badgeEn: "② Factor Pairs of -3",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Checking Factor Pairs of -3</div>
                  <div class="bb-box-blue">
                    <table style="width:100%; border-collapse:collapse; color:#ffffff; font-size:15px; text-align:center;">
                      <tr style="background:#1e293b; color:#fde047;">
                        <th style="padding:6px; border:1px solid #475569;">Pair</th>
                        <th style="padding:6px; border:1px solid #475569;">Product</th>
                        <th style="padding:6px; border:1px solid #475569;">Sum</th>
                        <th style="padding:6px; border:1px solid #475569;">Sum = +2?</th>
                      </tr>
                      <tr>
                        <td style="padding:6px; border:1px solid #475569;">1 and -3</td>
                        <td style="padding:6px; border:1px solid #475569;">-3</td>
                        <td style="padding:6px; border:1px solid #475569;">1 + (-3) = -2</td>
                        <td style="padding:6px; border:1px solid #475569; color:#f87171; font-weight:700;">Incorrect</td>
                      </tr>
                      <tr style="background:#0f2e1a;">
                        <td style="padding:6px; border:1px solid #475569; font-weight:bold; color:#86efac;">3 and -1</td>
                        <td style="padding:6px; border:1px solid #475569; color:#86efac;">-3</td>
                        <td style="padding:6px; border:1px solid #475569; color:#86efac;">3 + (-1) = +2</td>
                        <td style="padding:6px; border:1px solid #475569; color:#86efac; font-weight:800;">Correct Pair! ✔</td>
                      </tr>
                    </table>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Checking Factor Pairs of -3</div>
                  <div class="bb-box-blue">
                    <table style="width:100%; border-collapse:collapse; color:#ffffff; font-size:15px; text-align:center;">
                      <tr style="background:#1e293b; color:#fde047;">
                        <th style="padding:6px; border:1px solid #475569;">Pair</th>
                        <th style="padding:6px; border:1px solid #475569;">Product</th>
                        <th style="padding:6px; border:1px solid #475569;">Sum</th>
                        <th style="padding:6px; border:1px solid #475569;">Sum = +2?</th>
                      </tr>
                      <tr>
                        <td style="padding:6px; border:1px solid #475569;">1 and -3</td>
                        <td style="padding:6px; border:1px solid #475569;">-3</td>
                        <td style="padding:6px; border:1px solid #475569;">1 + (-3) = -2</td>
                        <td style="padding:6px; border:1px solid #475569; color:#f87171; font-weight:700;">Incorrect</td>
                      </tr>
                      <tr style="background:#0f2e1a;">
                        <td style="padding:6px; border:1px solid #475569; font-weight:bold; color:#86efac;">3 and -1</td>
                        <td style="padding:6px; border:1px solid #475569; color:#86efac;">-3</td>
                        <td style="padding:6px; border:1px solid #475569; color:#86efac;">3 + (-1) = +2</td>
                        <td style="padding:6px; border:1px solid #475569; color:#86efac; font-weight:800;">Correct Pair! ✔</td>
                      </tr>
                    </table>
                  </div>
                `,
                audioScriptEn: "Step 2. Let us check the factor pairs of minus 3. First, 1 times minus 3 gives minus 3, but 1 plus minus 3 gives minus 2, which does not give plus 2. Next, 3 times minus 1 gives minus 3, and 3 plus minus 1 gives exactly plus 2! That is our correct pair: plus 3 and minus 1.",
                audioScriptTa: "படி 2. -3-ன் காரணிகளைச் சோதிப்போம். 1 மற்றும் -3 ஆகியவற்றின் கூடுதல் -2, இது +2 அல்ல. ஆனால் +3 மற்றும் -1 ஆகியவற்றைப் பெருக்கினால் -3, கூட்டினால் துல்லியமாக +2 கிடைக்கிறது! எனவே நமது சரியான எண்கள் +3 மற்றும் -1 ஆகும்."
              },
              {
                stepNum: 3,
                badge: "③ Factorise and Solve",
                badgeEn: "③ Factorise and Solve",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Split Middle Term & Solve</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      x² + 3x - x - 3 = 0
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      x(x + 3) - 1(x + 3) = 0
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      (x + 3)(x - 1) = 0
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:8px;">
                      Therefore: &nbsp; x + 3 = 0 &nbsp;⇒&nbsp; <b>x = -3</b><br>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; x - 1 = 0 &nbsp;⇒&nbsp; <b>x = 1</b>
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin-top:10px;">
                      Values of x = {-3, 1}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Split Middle Term & Solve</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      x² + 3x - x - 3 = 0
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      x(x + 3) - 1(x + 3) = 0
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#86efac; margin-top:6px;">
                      (x + 3)(x - 1) = 0
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:8px;">
                      Therefore: &nbsp; x + 3 = 0 &nbsp;⇒&nbsp; <b>x = -3</b><br>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; x - 1 = 0 &nbsp;⇒&nbsp; <b>x = 1</b>
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin-top:10px;">
                      Values of x = {-3, 1}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Now split 2x into 3x minus x. We get x square plus 3x minus x minus 3 equals zero. Factor by grouping: x into (x plus 3) minus 1 into (x plus 3) equals zero. This gives (x plus 3) times (x minus 1) equals zero. So x plus 3 equals zero gives x equals minus 3, and x minus 1 equals zero gives x equals 1. Our answers are minus 3 and 1.",
                audioScriptTa: "படி 3. நடு உறுப்பான 2x-ஐ 3x - x எனப் பிரிப்போம். x² + 3x - x - 3 = 0. x(x + 3) - 1(x + 3) = 0. பொதுக் காரணியை எடுத்தால் (x + 3)(x - 1) = 0. இதிலிருந்து x = -3 அல்லது x = 1 கிடைக்கும். x-ன் மதிப்புகள் {-3, 1} ஆகும்."
              },
              {
                stepNum: 4,
                badge: "④ Verification",
                badgeEn: "④ Verification",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Verification Check</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      • For x = -3: &nbsp; (-3)² + 2(-3) - 3 = 9 - 6 - 3 = <b>0</b> ✔<br>
                      • For x = 1: &nbsp;&nbsp;&nbsp; (1)² + 2(1) - 3 = 1 + 2 - 3 = <b>0</b> ✔
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#86efac; margin-top:8px;">
                      Both values satisfy f(x) = 0. Verified 100%!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Verification Check</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      • For x = -3: &nbsp; (-3)² + 2(-3) - 3 = 9 - 6 - 3 = <b>0</b> ✔<br>
                      • For x = 1: &nbsp;&nbsp;&nbsp; (1)² + 2(1) - 3 = 1 + 2 - 3 = <b>0</b> ✔
                    </div>
                    <div class="bb-line" style="font-size:16px; font-weight:800; color:#86efac; margin-top:8px;">
                      Both values satisfy f(x) = 0. Verified 100%!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4. Let us quickly verify both answers. When x is minus 3, 9 minus 6 minus 3 is zero. When x is 1, 1 plus 2 minus 3 is zero. Both give zero! Our answers minus 3 and 1 are verified and completely correct. Well done children!",
                audioScriptTa: "படி 4. நமது விடைகளைச் சரிபார்ப்போம். x = -3 எனில் 9 - 6 - 3 = 0, மற்றும் x = 1 எனில் 1 + 2 - 3 = 0. இரண்டுமே பூச்சியத்தைத் தருகின்றன! எனவே -3 மற்றும் 1 ஆகிய இரண்டு விடைகளும் முற்றிலும் சரியானவை!"
              }
            ]
          },
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u1_add_practice",
          q: "If f(x) = x² + 2x - 3, find the values of x for which f(x) = 0.",
          ans: `<div style="line-height:1.8;">
            <b>Given:</b> f(x) = x² + 2x - 3<br><br>
            <b>Step 1: Set f(x) = 0:</b><br>
            x² + 2x - 3 = 0<br><br>
            <b>Step 2: Factorise the quadratic expression:</b><br>
            Product = -3, Sum = +2 ⇒ Factors are +3 and -1<br>
            x² + 3x - x - 3 = 0<br>
            x(x + 3) - 1(x + 3) = 0<br>
            (x + 3)(x - 1) = 0<br><br>
            <b>Step 3: Solve for x:</b><br>
            x + 3 = 0 &nbsp;⇒&nbsp; x = -3<br>
            x - 1 = 0 &nbsp;⇒&nbsp; x = 1<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              Values of x = {-3, 1}
            </div>
          </div>`,
          audioScript: "Given f of x equals x squared plus 2x minus 3. Step 1: Set f of x equals 0. x squared plus 2x minus 3 equals 0. Step 2: Factorise to get x plus 3 times x minus 1 equals 0. Step 3: Either x plus 3 equals 0 giving x equals minus 3, or x minus 1 equals 0 giving x equals 1. Final answer: x equals minus 3 and 1."
        },
        {
          id: "m_em_u1_add_q4",
          type: "5m",
          mark: "5 Marks | Additional Practice (In-Text)",
          blackboard: {
            title: "Additional Practice (5 Marks): Cartesian Products A × B, B × A and Cardinality",
            engTitle: "Additional Practice (5 Marks): Cartesian Products A × B, B × A and Cardinality",
            steps: [
              {
                stepNum: 1,
                badge: "① Given Sets & Cardinality",
                badgeEn: "① Given Sets & Cardinality",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand the Sets and their Sizes</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Sets:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      • Set A = {1, 2, 3} &nbsp;➔&nbsp; Number of elements <b>n(A) = 3</b><br>
                      • Set B = {2, 4} &nbsp;&nbsp;&nbsp;&nbsp;➔&nbsp; Number of elements <b>n(B) = 2</b>
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">We need to find three parts:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      (i) Cartesian Product <b>A × B</b><br>
                      (ii) Cartesian Product <b>B × A</b><br>
                      (iii) Total Number of elements <b>n(A × B)</b>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand the Sets and their Sizes</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Given Sets:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      • Set A = {1, 2, 3} &nbsp;➔&nbsp; Number of elements <b>n(A) = 3</b><br>
                      • Set B = {2, 4} &nbsp;&nbsp;&nbsp;&nbsp;➔&nbsp; Number of elements <b>n(B) = 2</b>
                    </div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">We need to find three parts:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      (i) Cartesian Product <b>A × B</b><br>
                      (ii) Cartesian Product <b>B × A</b><br>
                      (iii) Total Number of elements <b>n(A × B)</b>
                    </div>
                  </div>
                `,
                audioScriptEn: "Hello children! This 5-mark question tests our core understanding of Cartesian products. We have set A with 3 elements: 1, 2, 3. And set B with 2 elements: 2, 4. We need to find A cross B, B cross A, and the number of elements in A cross B. Let us do each part systematically.",
                audioScriptTa: "வணக்கம் மாணவச் செல்வங்களே! கார்டீசியன் பெருக்கலின் அடிப்படைக் கருத்துக்களைப் புரிந்து கொள்ள உதவும் 5 மதிப்பெண் வினா இது. A கணத்தில் 1, 2, 3 ஆகிய 3 உறுப்புகளும், B கணத்தில் 2, 4 ஆகிய 2 உறுப்புகளும் உள்ளன. A பெருக்கல் B, B பெருக்கல் A மற்றும் n(A பெருக்கல் B) ஆகியவற்றைக் காண வேண்டும்."
              },
              {
                stepNum: 2,
                badge: "② (i) Find A × B",
                badgeEn: "② (i) Find A × B",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: (i) Cartesian Product A × B</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      Pair each element of A = {1, 2, 3} with each element of B = {2, 4}:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      • From 1: &nbsp;(1, 2), (1, 4)<br>
                      • From 2: &nbsp;(2, 2), (2, 4)<br>
                      • From 3: &nbsp;(3, 2), (3, 4)
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:10px;">
                      A × B = {(1, 2), (1, 4), (2, 2), (2, 4), (3, 2), (3, 4)}
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: (i) Cartesian Product A × B</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      Pair each element of A = {1, 2, 3} with each element of B = {2, 4}:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      • From 1: &nbsp;(1, 2), (1, 4)<br>
                      • From 2: &nbsp;(2, 2), (2, 4)<br>
                      • From 3: &nbsp;(3, 2), (3, 4)
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:10px;">
                      A × B = {(1, 2), (1, 4), (2, 2), (2, 4), (3, 2), (3, 4)}
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 2. To find A cross B, start with elements of set A as the first component: 1 pairs with 2 and 4 to make (1, 2) and (1, 4). 2 pairs with 2 and 4 to make (2, 2) and (2, 4). 3 pairs with 2 and 4 to make (3, 2) and (3, 4). So A cross B contains 6 ordered pairs.",
                audioScriptTa: "படி 2. A பெருக்கல் B-ல் முதல் உறுப்பு A-யிலும், இரண்டாம் உறுப்பு B-யிலும் இருக்க வேண்டும். 1 உடன் சோடிகள் (1, 2), (1, 4). 2 உடன் সোடிகள் (2, 2), (2, 4). 3 உடன் சோடிகள் (3, 2), (3, 4). மொத்தம் 6 வரிசைச் சோடிகள் உள்ளன."
              },
              {
                stepNum: 3,
                badge: "③ (ii) Find B × A",
                badgeEn: "③ (ii) Find B × A",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: (ii) Cartesian Product B × A</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      Pair each element of B = {2, 4} with each element of A = {1, 2, 3}:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      • From 2: &nbsp;(2, 1), (2, 2), (2, 3)<br>
                      • From 4: &nbsp;(4, 1), (4, 2), (4, 3)
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:10px;">
                      B × A = {(2, 1), (2, 2), (2, 3), (4, 1), (4, 2), (4, 3)}
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:6px;">
                      Notice that (1, 2) ≠ (2, 1), so <b>A × B ≠ B × A</b>!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: (ii) Cartesian Product B × A</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">
                      Pair each element of B = {2, 4} with each element of A = {1, 2, 3}:
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:6px;">
                      • From 2: &nbsp;(2, 1), (2, 2), (2, 3)<br>
                      • From 4: &nbsp;(4, 1), (4, 2), (4, 3)
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:800; color:#86efac; margin-top:10px;">
                      B × A = {(2, 1), (2, 2), (2, 3), (4, 1), (4, 2), (4, 3)}
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#cbd5e1; margin-top:6px;">
                      Notice that (1, 2) ≠ (2, 1), so <b>A × B ≠ B × A</b>!
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 3. Now let us find B cross A. Here, the first component must come from set B, and the second from set A. 2 pairs with 1, 2, and 3 to give (2, 1), (2, 2), (2, 3). 4 pairs with 1, 2, and 3 to give (4, 1), (4, 2), (4, 3). Notice carefully: (1, 2) is not equal to (2, 1), so A cross B is not equal to B cross A!",
                audioScriptTa: "படி 3. இப்போது B பெருக்கல் A-ஐக் காண்போம். முதல் உறுப்பு B-யிலும், இரண்டாம் உறுப்பு A-யிலும் இருக்க வேண்டும். 2 உடன் சோடிகள் (2, 1), (2, 2), (2, 3). 4 உடன் சோடிகள் (4, 1), (4, 2), (4, 3). வரிசைச் சோடியில் உறுப்புகளின் வரிசை முக்கியம் என்பதால் (1, 2) மற்றும் (2, 1) சமமல்ல! எனவே A பெருக்கல் B சமமல்ல B பெருக்கல் A."
              },
              {
                stepNum: 4,
                badge: "④ (iii) Cardinality n(A × B)",
                badgeEn: "④ (iii) Cardinality n(A × B)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: (iii) Number of Elements n(A × B)</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Formula for Number of Elements:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      <b>n(A × B) = n(A) × n(B)</b>
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      Substitute n(A) = 3 and n(B) = 2:
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      n(A × B) = 3 × 2 = 6
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      ★ Notice: Even though A × B ≠ B × A, their counts are always equal: <b>n(A × B) = n(B × A) = 6</b>.
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: (iii) Number of Elements n(A × B)</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">Formula for Number of Elements:</div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">
                      <b>n(A × B) = n(A) × n(B)</b>
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      Substitute n(A) = 3 and n(B) = 2:
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      n(A × B) = 3 × 2 = 6
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#cbd5e1; margin-top:8px;">
                      ★ Notice: Even though A × B ≠ B × A, their counts are always equal: <b>n(A × B) = n(B × A) = 6</b>.
                    </div>
                  </div>
                `,
                audioScriptEn: "Step 4. Finally, part 3 asks for n of A cross B. Our formula states that n of A cross B equals n of A multiplied by n of B. 3 multiplied by 2 gives 6! If you count the pairs we listed on the blackboard, there are exactly 6 pairs. Even though A cross B is not equal to B cross A, both contain exactly 6 elements. Excellent work, all three parts are solved with full 5 marks!",
                audioScriptTa: "படி 4. இறுதியாக n(A பெருக்கல் B)-ஐக் காண்போம். சூத்திரம்: n(A பெருக்கல் B) = n(A) பெருக்கல் n(B). 3 பெருக்கல் 2 = 6 ஆகும்! கரும்பலகையில் நாம் எழுதியுள்ள சோடிகளை எண்ணினாலும் சரியாக 6 சோடிகள் உள்ளன. A பெருக்கல் B மற்றும் B பெருக்கல் A ஆகிய இரண்டும் வெவ்வேறு கணங்களாக இருந்தாலும் அவற்றின் உறுப்புகளின் எண்ணிக்கை சமமாகவே இருக்கும். முழு 5 மதிப்பெண்களும் உறுதி!"
              }
            ]
          },
          sectionTag: "Additional Practice (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_em_u1_add_practice",
          q: "Let A = {1, 2, 3} and B = {2, 4}. Find:<br>(i) A × B<br>(ii) B × A<br>(iii) n(A × B)",
          ans: `<div style="line-height:1.8;">
            <b>Given sets:</b><br>
            A = {1, 2, 3} &nbsp;⇒&nbsp; n(A) = 3<br>
            B = {2, 4} &nbsp;⇒&nbsp; n(B) = 2<br><br>
            <b>(i) Cartesian Product A × B:</b><br>
            Form all ordered pairs (a, b) where a ∈ A and b ∈ B:<br>
            <b>A × B = {(1, 2), (1, 4), (2, 2), (2, 4), (3, 2), (3, 4)}</b><br><br>
            <b>(ii) Cartesian Product B × A:</b><br>
            Form all ordered pairs (b, a) where b ∈ B and a ∈ A:<br>
            <b>B × A = {(2, 1), (2, 2), (2, 3), (4, 1), (4, 2), (4, 3)}</b><br><br>
            <b>(iii) Number of elements n(A × B):</b><br>
            Formula: n(A × B) = n(A) × n(B)<br>
            n(A × B) = 3 × 2 = <b>6</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              (i) A × B = {(1, 2), (1, 4), (2, 2), (2, 4), (3, 2), (3, 4)}<br>
              (ii) B × A = {(2, 1), (2, 2), (2, 3), (4, 1), (4, 2), (4, 3)}<br>
              (iii) n(A × B) = 6
            </div>
          </div>`,
          audioScript: "Given set A equals 1, 2, 3 and set B equals 2, 4. Part 1: Cartesian product A cross B equals set of ordered pairs (1, 2), (1, 4), (2, 2), (2, 4), (3, 2), and (3, 4). Part 2: B cross A equals set of ordered pairs (2, 1), (2, 2), (2, 3), (4, 1), (4, 2), and (4, 3). Part 3: Number of elements n of A cross B equals n of A multiplied by n of B, which is 3 times 2, giving 6."
        }
      ]
    }
  ]
};