// 10-ஆம் வகுப்பு கணிதம் - அலகு 3: இயற்கணிதம் (Algebra)
// தமிழ்நாடு சமச்சீர் கல்வி வினா-விடை வழிகாட்டி (தமிழ் வழி)

const MATHS_TM_UNIT_3_DATA = {
  unitId: "math_tm_u3",
  unitName: "அலகு 3: இயற்கணிதம்",
  subject: "கணிதம் (தமிழ் வழி)",
  syllabus: "தமிழ்நாடு அரசு சமச்சீர் கல்வி 10-ஆம் வகுப்பு கணிதம்",

  // முக்கிய சூத்திரங்கள் & பண்புகள்
  formulas: [
    { title: "பல்லுறுப்புக் கோவைகளின் தொடர்பு", rule: "f(x) × g(x) = மீ.பொ.வ [f(x), g(x)] × மீ.பொ.ம [f(x), g(x)]" },
    { title: "இருபடிச் சமன்பாட்டின் சூத்திரம்", rule: "x = [-b ± √(b² - 4ac)] / (2a)" },
    { title: "தன்மைகாட்டி (Discriminant)", rule: "Δ = b² - 4ac; Δ > 0 எனில் மெய் & சமமற்றவை; Δ = 0 எனில் மெய் & சமமானவை; Δ < 0 எனில் மெய் மூலங்கள் இல்லை" },
    { title: "மூலங்களுக்கும் கெழுக்களுக்கும் உள்ள தொடர்பு", rule: "α + β = -b/a மற்றும் αβ = c/a; இருபடிச் சமன்பாடு: x² - (α + β)x + αβ = 0" },
    { title: "அணிகளின் பெருக்கல் விதி", rule: "A_{m × n} மற்றும் B_{n × p} எனில் AB_{m × p} சாத்தியமாகும் (A-ன் நிரல்களின் எண்ணிக்கை = B-ன் நிரைகளின் எண்ணிக்கை)" },
    { title: "இடமாற்று அணியின் பண்பு", rule: "(A^T)^T = A, (A + B)^T = A^T + B^T, மற்றும் (AB)^T = B^T A^T" }
  ],

  subSections: [
    // -------------------------------------------------------------
    // பகுதி 1: மூன்று மாறிகளில் நேரியல் சமன்பாடுகள் & மீ.பொ.வ
    // -------------------------------------------------------------
    {
      id: "sec_math_tm_3_1",
      title: "பகுதி 1: மூன்று மாறிகளில் நேரியல் சமன்பாடுகள் & மீ.பொ.வ",
      author: "இயற்கணிதம் - பயிற்சி 3.1 & 3.2",
      questions: [
        {
          id: "m_tm_3_1_1",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examTag: "அரசுத் தேர்வு",
          q: "x² - 2x - 24 மற்றும் x² - kx - 6 ஆகியவற்றின் மீ.பொ.வ (x - 6) எனில், k-ன் மதிப்பு காண்க.",
          options: ["அ) 3", "ஆ) 5", "இ) 6", "ஈ) 8"],
          ans: "விடை: <b>ஆ) 5</b><br>விளக்கம்: (x - 6) என்பது பொதுக் காரணி என்பதால் x = 6 எனில் சமன்பாடு பூஜ்ஜியமாகும். 6² - 6k - 6 = 0 ⇒ 30 - 6k = 0 ⇒ 6k = 30 ⇒ <b>k = 5</b>.",
          ansTamil: "காரணித் தேற்றப்படி x = 6 எனப் பிரதியிட k = 5 கிடைக்கிறது."
        },
        {
          id: "m_tm_3_1_2",
          type: "2m",
          mark: "2 மதிப்பெண்",
          examYear: "2023",
          examTag: "2023*",
          q: "பின்வரும் பல்லுறுப்புக் கோவைகளின் மீ.பொ.வ (HCF / GCD) காண்க:<br>16x³y² மற்றும் 24xy³z",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு:</b><br>
            கொடுக்கப்பட்ட கோவைகள்:<br>
            • 16x³y² = 2⁴ × x³ × y²<br>
            • 24xy³z = 2³ × 3 × x × y³ × z<br><br>
            எண்களின் மீ.பொ.வ (16, 24) = 8 = 2³.<br>
            மாறிகளின் குறைந்த அடுக்குகள்:<br>
            • x-ன் குறைந்த அடுக்கு = x<br>
            • y-ன் குறைந்த அடுக்கு = y²<br>
            எனவே, <b>மீ.பொ.வ = 8xy²</b> ஆகும்.
          </div>`,
          ansTamil: "எண்களின் பொதுக் காரணி 8 மற்றும் மாறிகளின் மீச்சிறு பொது அடுக்குகள் xy²."
        },
        {
          id: "m_tm_3_1_3",
          videoUrl: "https://youtu.be/8zuChWmJTIk",
          type: "5m",
          mark: "5 மதிப்பெண்",
          isImportant: true,
          // diagramImg removed: no file on disk
          diagramCaption: "கரும்பலகைத் தீர்வு: மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாட்டுத் தொகுப்பு (Tap to Zoom)",
          blackboard: {
            title: "மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாட்டுத் தொகுப்பைத் தீர்த்தல்",
            engTitle: "Solving System of Linear Equations in Three Variables",
            // fullBoardImg removed
          },
          q: "பின்வரும் மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாட்டுத் தொகுப்பைத் தீர்க்க:<br>x + y + z = 5<br>2x - y + z = 9<br>x - 2y + 3z = 16",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு:</b><br>
            கொடுக்கப்பட்ட சமன்பாடுகள்:<br>
            (1) x + y + z = 5<br>
            (2) 2x - y + z = 9<br>
            (3) x - 2y + 3z = 16<br><br>
            <b>படி 1: y-ஐ நீக்க (1) மற்றும் (2)-ஐக் கூட்டுக:</b><br>
            (x + y + z) + (2x - y + z) = 5 + 9<br>
            <b>3x + 2z = 14</b> ---- (4)<br><br>
            <b>படி 2: (1)-ஐ 2-ஆல் பெருக்கி (3)-உடன் கூட்டுக:</b><br>
            2 × (1) ⇒ 2x + 2y + 2z = 10<br>
            (3) ⇒ x - 2y + 3z = 16<br>
            கூட்ட: <b>3x + 5z = 26</b> ---- (5)<br><br>
            <b>படி 3: (5)-லிருந்து (4)-ஐக் கழிக்க:</b><br>
            (3x + 5z) - (3x + 2z) = 26 - 14<br>
            3z = 12 ⇒ <b>z = 4</b><br><br>
            <b>படி 4: z = 4 என (4)-ல் பிரதியிட:</b><br>
            3x + 2(4) = 14 ⇒ 3x + 8 = 14 ⇒ 3x = 6 ⇒ <b>x = 2</b><br><br>
            <b>படி 5: x = 2, z = 4 என (1)-ல் பிரதியிட:</b><br>
            2 + y + 4 = 5 ⇒ y + 6 = 5 ⇒ <b>y = -1</b><br><br>
            <b>தீர்வு: x = 2, y = -1, z = 4</b>
          </div>`,
          noVoice: true,
          checkpoints: [
            {
              q: "1. மூன்று மாறிகளில் அமைந்த ஒருபடிச் சமன்பாடுகளை நீக்கல் முறையில் தீர்ப்பதன் முதன்மை நோக்கம் என்ன?",
              options: [
                "அ. முதல் படியிலேயே மூன்று மாறிகளின் மதிப்புகளையும் ஒரே நேரத்தில் கண்டறிதல்",
                "ஆ. சமன்பாடுகளை இருபடிச் சமன்பாடுகளாக மாற்றுதல்",
                "இ. சமன்பாடுகளை இரு மாறிகளில் அமைந்த இரு சமன்பாடுகளாகக் குறைத்தல்",
                "ஈ. அனைத்து மாறிகளையும் நீக்கி மாறிலியைக் கண்டறிதல்"
              ],
              ans: 2,
              explanation: "மூன்று மாறிகள் கொண்ட சமன்பாடுகளைத் தீர்க்கும்போது, ஏதேனும் இரு சமன்பாடுகளை இணைத்து ஒரு மாறியை நீக்குவதன் மூலம், அதனை இரு மாறிகளில் அமைந்த இரு சமன்பாடுகளாக மாற்றுவதே முதல் நோக்கம்."
            },
            {
              q: "2. x + y + z = 5 என்ற முதல் சமன்பாட்டில் x = 2 மற்றும் y = 1 எனில், z-ன் மதிப்பு என்ன?",
              options: ["அ. 1", "ஆ. 2", "இ. 3", "ஈ. 4"],
              ans: 1,
              explanation: "x = 2, y = 1 எனப் பிரதியிட: 2 + 1 + z = 5 => 3 + z = 5 => z = 2."
            },
            {
              q: "3. (1) x + y + z = 5 மற்றும் (2) 2x - y + z = 9 ஆகிய இரு சமன்பாடுகளையும் கூட்டினால் கிடைக்கும் சமன்பாடு எது?",
              options: [
                "அ. 3x + y = 14",
                "ஆ. 3x - 2y + 2z = 14",
                "இ. x + 2y = 4",
                "ஈ. 3x + 2z = 14"
              ],
              ans: 3,
              explanation: "(x + y + z = 5) மற்றும் (2x - y + z = 9)-ஐக் கூட்டும்போது +y மற்றும் -y நீங்கி, 3x + 2z = 14 (சமன்பாடு 4) கிடைக்கிறது."
            },
            {
              q: "4. இச்சமன்பாட்டுத் தொகுப்பின் தீர்வில் 'x'-ன் மதிப்பு என்ன?",
              options: ["அ. 2", "ஆ. 3", "இ. 4", "ஈ. 5"],
              ans: 0,
              explanation: "சமன்பாடு (4): 3x + 2z = 14. இதில் z = 4 எனப் பிரதியிட: 3x + 2(4) = 14 => 3x + 8 = 14 => 3x = 6 => x = 2."
            },
            {
              q: "5. இச்சமன்பாட்டுத் தொகுப்பின் தீர்வில் 'y'-ன் மதிப்பு என்ன?",
              options: ["அ. 2", "ஆ. 1", "இ. 0", "ஈ. -1"],
              ans: 3,
              explanation: "x = 2, z = 4 என சமன்பாடு (1)-ல் பிரதியிட: 2 + y + 4 = 5 => y + 6 = 5 => y = 5 - 6 = -1."
            },
            {
              q: "6. இச்சமன்பாட்டுத் தொகுப்பின் தீர்வில் 'z'-ன் மதிப்பு என்ன?",
              options: ["அ. 4", "ஆ. 1", "இ. 5", "ஈ. 7"],
              ans: 0,
              explanation: "சமன்பாடு (5) - (4) கழிக்க: (3x + 5z) - (3x + 2z) = 26 - 14 => 3z = 12 => z = 4."
            },
            {
              q: "7. பொதுவாக மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாட்டுத் தொகுப்பைத் தீர்க்கப் பயன்படாத முறை எது?",
              options: [
                "அ. காஸியன் நீக்கல் முறை",
                "ஆ. அணிக்கோவை முறை (கிராமரின் விதி)",
                "இ. பிரதியிடல் முறை",
                "ஈ. பித்தாகரஸ் தேற்றம்"
              ],
              ans: 3,
              explanation: "பித்தாகரஸ் தேற்றம் வடிவியலில் செங்கோண முக்கோணங்களுக்குப் பயன்படுவது; இயற்கணித நேரியல் சமன்பாடுகளைத் தீர்க்கப் பயன்படாது."
            },
            {
              q: "8. தீர்வு (x = 2, y = -1, z = 4)-ஐ சமன்பாடு 3-ல் (x - 2y + 3z = 16) பிரதியிட்டுச் சரிபார்த்தால் சரியா?",
              options: [
                "அ. தவறு, 10 வருகிறது",
                "ஆ. தவறு, 14 வருகிறது",
                "இ. தவறு, 18 வருகிறது",
                "ஈ. சரி, 2 - 2(-1) + 3(4) = 2 + 2 + 12 = 16"
              ],
              ans: 3,
              explanation: "2 - 2(-1) + 3(4) = 2 + 2 + 12 = 16 (இடப்பக்கம் = வலப்பக்கம்), எனவே தீர்வு சரியானது என உறுதி செய்யப்படுகிறது!"
            },
            {
              q: "9. ஒருங்கமைவு உடைய மற்றும் ஒரே ஒரு தீர்வு கொண்ட மூன்று மாறிகளில் அமைந்த சமன்பாட்டுத் தொகுதி 3D வெளியில் எதனைக் குறிக்கும்?",
              options: [
                "அ. மூன்று தளங்கள் ஒரே ஒரு புள்ளியில் வெட்டிக்கொள்வதைக் குறிக்கும்",
                "ஆ. மூன்று இணை தளங்களைக் குறிக்கும்",
                "இ. ஒரே தளம் மூன்று முறை அமைவதைக் குறிக்கும்",
                "ஈ. 2D தளத்தில் மூன்று வெட்டும் கோடுகளைக் குறிக்கும்"
              ],
              ans: 0,
              explanation: "மூன்று மாறிகளில் அமைந்த நேரியல் சமன்பாடுகள் முப்பரிமாணத்தில் (3D) தளங்களைக் குறிக்கும். ஒரே ஒரு தீர்வு (x, y, z) இருக்கும்போது, மூன்று தளங்களும் ஒரு பொதுப் புள்ளியில் வெட்டிக்கொள்கின்றன."
            },
            {
              q: "10. ஒரு சமன்பாட்டுத் தொகுப்பிற்கு எண்ணற்ற தீர்வுகள் உள்ளன என்பதை நீக்கல் முறையில் தீர்க்கும்போது எப்படி அறியலாம்?",
              options: [
                "அ. 0 = 0 போன்ற உண்மை முற்றொருமை கிடைக்கும்",
                "ஆ. 0 = 5 போன்ற தவறான கூற்று கிடைக்கும்",
                "இ. ஒரே ஒரு (x, y, z) புள்ளி மட்டும் கிடைக்கும்",
                "ஈ. அனைத்து மாறிகளின் மதிப்பும் பூஜ்ஜியமாகும்"
              ],
              ans: 0,
              explanation: "நீக்கல் முறையில் தீர்க்கும்போது மாறிகள் நீங்கி 0 = 0 என்ற மெய்க் கூற்று (முற்றொருமை) கிடைத்தால், அத்தொகுப்பிற்கு எண்ணற்ற தீர்வுகள் உண்டு."
            }
          ],
          
          ansTamil: "படிநிலையாக மாறிகளை நீக்கும் முறை மூலம் x=2, y=-1, z=4 பெறப்படுகிறது."
        }
      ]
    },

    // -------------------------------------------------------------
    // பகுதி 2: வர்க்கமூலம் & இருபடிச் சமன்பாடுகள்
    // -------------------------------------------------------------
    {
      id: "sec_math_tm_3_2",
      title: "பகுதி 2: பல்லுறுப்புக் கோவையின் வர்க்கமூலம் & இருபடிச் சமன்பாடுகள்",
      author: "இயற்கணிதம் - பயிற்சி 3.8 & 3.13",
      questions: [
        {
          id: "m_tm_3_2_1",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "2x² - 4x + 1 = 0 என்ற சமன்பாட்டின் தன்மைகாட்டி (Δ)-ன் மதிப்பு என்ன?",
          options: ["அ) 8", "ஆ) -8", "இ) 0", "ஈ) 16"],
          ans: "விடை: <b>அ) 8</b><br>விளக்கம்: a = 2, b = -4, c = 1. Δ = b² - 4ac = (-4)² - 4(2)(1) = 16 - 8 = <b>8</b> (Δ > 0, எனவே மூலங்கள் மெய் மற்றும் சமமற்றவை).",
          ansTamil: "தன்மைகாட்டி Δ = b² - 4ac = 8 ஆகும்."
        },
        {
          id: "m_tm_3_2_2",
          type: "2m",
          mark: "2 மதிப்பெண்",
          examTag: "அரசு மாதிரி",
          q: "மூலங்களின் கூடுதல் -9 மற்றும் பெருக்கற்பலன் 20 கொண்ட இருபடிச் சமன்பாட்டைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு:</b><br>
            கொடுக்கப்பட்டவை:<br>
            • மூலங்களின் கூடுதல் (α + β) = -9<br>
            • மூலங்களின் பெருக்கற்பலன் (αβ) = 20<br><br>
            இருபடிச் சமன்பாட்டின் பொது வடிவம்:<br>
            <b>x² - (மூலங்களின் கூடுதல்)x + (மூலங்களின் பெருக்கற்பலன்) = 0</b><br><br>
            மதிப்புகளைப் பிரதியிட:<br>
            x² - (-9)x + 20 = 0<br>
            <b>x² + 9x + 20 = 0</b>
          </div>`,
          ansTamil: "x² - (கூடுதல்)x + பெருக்கல் = 0 என்ற சூத்திரத்தைப் பயன்படுத்தி x² + 9x + 20 = 0 பெறப்படுகிறது."
        },
        {
          id: "m_tm_3_2_3",
          videoUrl: "https://youtu.be/C3djN9tURD8",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2024",
          examTag: "2024*",
          isImportant: true,
          q: "வகுத்தல் முறையில் 64x⁴ - 16x³ + 17x² - 2x + 1 என்ற பல்லுறுப்புக் கோவையின் வர்க்கமூலம் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு (வகுத்தல் முறை):</b><br>
            படி 1: முதல் உறுப்பு 64x⁴. இதன் வர்க்கமூலம் <b>8x²</b>.<br>
            (8x²) × (8x²) = 64x⁴ கழித்தால் 0 வரும்.<br><br>
            படி 2: அடுத்த இரு உறுப்புகளைக் கீழே இறக்குக: -16x³ + 17x².<br>
            ஈவை 2-ஆல் பெருக்க: 16x².<br>
            (-16x³) / (16x²) = <b>-x</b>.<br>
            (16x² - x) × (-x) = -16x³ + x².<br>
            கழிக்க கிடைப்பது: 16x².<br><br>
            படி 3: அடுத்த இரு உறுப்புகளைக் கீழே இறக்குக: 16x² - 2x + 1.<br>
            புதிய வகுக்கி: 16x² - 2x.<br>
            (16x²) / (16x²) = <b>+1</b>.<br>
            (16x² - 2x + 1) × 1 = 16x² - 2x + 1.<br>
            கழிக்க மீதி = 0.<br><br>
            எனவே, <b>√(64x⁴ - 16x³ + 17x² - 2x + 1) = |8x² - x + 1|</b>
          </div>`,
          noVoice: true,
          checkpoints: [
            {
              q: "1. 64x⁴ - 16x³ + 17x² - 2x + 1 என்ற பல்லுறுப்புக் கோவையின் வர்க்கமூலத்தின் முதல் உறுப்பு என்ன?",
              options: ["அ. 8x²", "ஆ. 4x²", "இ. 16x²", "ஈ. 8x"],
              ans: 0,
              explanation: "பல்லுறுப்புக் கோவையின் முதல் உறுப்பு 64x⁴. அதன் வர்க்கமூலம் 8x² ஆகும்."
            },
            {
              q: "2. முதல் உறுப்பின் வர்க்கத்தைக் (8x²)² கழித்த பிறகு கிடைக்கும் முதல் மீதிக் கோவை எது?",
              options: ["அ. 32x³ - 2x + 1", "ஆ. 16x³ + 17x² - 2x + 1", "இ. -8x³ + 17x²", "ஈ. -16x³ + 17x² - 2x + 1"],
              ans: 3,
              explanation: "(8x²)² = 64x⁴-ஐக் கழித்த பின் மீதி -16x³ + 17x² - 2x + 1 கிடைக்கும்."
            },
            {
              q: "3. மீதியின் முதல் உறுப்பை (-16x³), ஈவின் இருமடங்கால் (2 × 8x² = 16x²) வகுத்தால் கிடைக்கும் இரண்டாவது உறுப்பு எது?",
              options: ["அ. 2x", "ஆ. x", "இ. -2x", "ஈ. -x"],
              ans: 3,
              explanation: "(-16x³) / (16x²) = -x, இதுவே வர்க்கமூலத்தின் இரண்டாவது உறுப்பு ஆகும்."
            },
            {
              q: "4. வகுத்தலின் இரண்டாவது படியில் பயன்படுத்தப்படும் முழுமையான வகுக்கும் கோவை எது?",
              options: ["அ. 16x² - x", "ஆ. 8x² - x", "இ. 16x² - 2x", "ஈ. 8x² - 2x"],
              ans: 0,
              explanation: "ஈவின் முதல் உறுப்பை இருமடங்காக்கி (16x²), புதிய உறுப்பைச் (-x) சேர்க்க 16x² - x கிடைக்கும்."
            },
            {
              q: "5. (16x² - x)(-x)-ஐக் கழித்து, அடுத்த இரு உறுப்புகளை இறக்கிய பின் கிடைக்கும் புதிய கோவை என்ன?",
              options: ["அ. 0", "ஆ. 8x² - 2x + 1", "இ. -2x + 1", "ஈ. 16x² - 2x + 1"],
              ans: 3,
              explanation: "(-16x³ + 17x²) - (-16x³ + x²) = 16x². அடுத்த இரு உறுப்புகள் (-2x + 1)-ஐ இறக்க 16x² - 2x + 1 கிடைக்கும்."
            },
            {
              q: "6. வர்க்கமூலக் கோவையின் மூன்றாவது உறுப்பு என்ன?",
              options: ["அ. 1", "ஆ. -1", "இ. 2", "ஈ. x"],
              ans: 0,
              explanation: "புதிய மீதியின் முதல் உறுப்பை (16x²), வகுக்கும் கோவையின் முதல் உறுப்பால் (16x²) வகுத்தால் (16x²/16x²) = +1 கிடைக்கும்."
            },
            {
              q: "7. 64x⁴ - 16x³ + 17x² - 2x + 1-ன் வர்க்கமூலத்தின் இறுதி விடை என்ன?",
              options: ["அ. |8x² + x + 1|", "ஆ. |8x² - x - 1|", "இ. |4x² - x + 1|", "ஈ. |8x² - x + 1|"],
              ans: 3,
              explanation: "வர்க்கமூலத்தின் உறுப்புகள் 8x², -x, மற்றும் +1. எனவே வர்க்கமூலம் |8x² - x + 1| ஆகும்."
            },
            {
              q: "8. முழு வர்க்கப் பல்லுறுப்புக் கோவைக்கு வகுத்தல் முறையின் இறுதியில் கிடைக்கும் மீதி என்ன?",
              options: ["அ. 1", "ஆ. -1", "இ. x", "ஈ. 0"],
              ans: 3,
              explanation: "கொடுக்கப்பட்ட கோவை ஒரு முழுவர்க்கம் என்பதால் வகுத்தலின் முடிவில் மீதி 0 ஆகும்."
            },
            {
              q: "9. 4-ஆம் படி பல்லுறுப்புக் கோவையின் வர்க்கமூலம் காணும் முறையுடன் தொடர்புடைய இயற்கணித முற்றொருமை எது?",
              options: [
                "அ. a² - b² = (a - b)(a + b)",
                "ஆ. (a + b)³ = a³ + 3a²b + 3ab² + b³",
                "இ. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca",
                "ஈ. (a + b)² = a² + 2ab + b²"
              ],
              ans: 2,
              explanation: "மூன்று உறுப்புகள் கொண்ட கோவையின் வர்க்க விரிவாக்கம் (a + b + c)² என்பதுடன் இவ்வகுத்தல் முறை தொடர்புடையது."
            },
            {
              q: "10. 4-ஆம் படி பல்லுறுப்புக் கோவைக்கு வர்க்கமூலம் கண்டறிந்தால் கிடைக்கும் கோவையின் படி என்ன?",
              options: ["அ. 2", "ஆ. 1", "இ. 3", "ஈ. 4"],
              ans: 0,
              explanation: "வர்க்கமூலம் காணும்போது பல்லுறுப்புக் கோவையின் படி பாதியாகக் குறையும் (4 / 2 = 2)."
            }
          ],
          ansTamil: "நீள் வகுத்தல் முறையில் வர்க்கமூலம் |8x² - x + 1| எனக் கணக்கிடப்படுகிறது."
        }
      ]
    },

    // -------------------------------------------------------------
    // பகுதி 3: அணிகள் (Matrices)
    // -------------------------------------------------------------
    {
      id: "sec_math_tm_3_3",
      title: "பகுதி 3: அணிகள் (செயல்கள் மற்றும் பண்புகள்)",
      author: "இயற்கணிதம் - பயிற்சி 3.17 & 3.18",
      questions: [
        {
          id: "m_tm_3_3_1",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "A என்ற அணியின் வரிசை 2 × 3 மற்றும் B என்ற அணியின் வரிசை 3 × 4 எனில், AB என்ற அணியின் வரிசை யாது?",
          options: ["அ) 2 × 3", "ஆ) 3 × 2", "இ) 2 × 4", "ஈ) 4 × 2"],
          ans: "விடை: <b>இ) 2 × 4</b><br>விளக்கம்: A_{2 × 3} மற்றும் B_{3 × 4} என்பதால், நடுவில் உள்ள 3 சமமாக இருப்பதால் பெருக்கல் சாத்தியம். விடை அணியின் வரிசை முதல் அணியின் நிரை × இரண்டாம் அணியின் நிரல் = <b>2 × 4</b>.",
          ansTamil: "அணிப் பெருக்கலின் பொது விதியின்படி விளைவு அணியின் வரிசை 2 × 4."
        },
        {
          id: "m_tm_3_3_2",
          type: "2m",
          mark: "2 மதிப்பெண்",
          q: "A = [[1, 2], [3, 4]] மற்றும் B = [[4, 3], [2, 1]] எனில் A + B மற்றும் A - B காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு:</b><br>
            <b>1. A + B-ன் மதிப்பு:</b><br>
            A + B = [[1+4, 2+3], [3+2, 4+1]] = <b>[[5, 5], [5, 5]]</b><br><br>
            <b>2. A - B-ன் மதிப்பு:</b><br>
            A - B = [[1-4, 2-3], [3-2, 4-1]] = <b>[[-3, -1], [1, 3]]</b>
          </div>`,
          ansTamil: "ஒத்த உறுப்புகளைக் கூட்டுவதன் மூலமும் கழிப்பதன் மூலமும் அணிகள் கணக்கிடப்படுகின்றன."
        },
        {
          id: "m_tm_3_3_3",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examYear: "2023",
          examTag: "2023*",
          isImportant: true,
          q: "A = [[1, 2], [3, 1]] மற்றும் B = [[1, -2], [-3, 1]] எனில், (AB)^T = B^T A^T என்பதைச் சரிபார்க்கவும்.",
          ans: `<div style="line-height:1.8;">
            <b>தீர்வு:</b><br>
            கொடுக்கப்பட்டவை: A = [[1, 2], [3, 1]], B = [[1, -2], [-3, 1]]<br><br>
            <b>இடதுபக்கம் (LHS): (AB)^T</b><br>
            AB = [[1(1) + 2(-3), 1(-2) + 2(1)], [3(1) + 1(-3), 3(-2) + 1(1)]]<br>
            AB = [[1 - 6, -2 + 2], [3 - 3, -6 + 1]] = [[-5, 0], [0, -5]]<br>
            <b>(AB)^T = [[-5, 0], [0, -5]]</b> ---- (1)<br><br>
            <b>வலதுபக்கம் (RHS): B^T A^T</b><br>
            B^T = [[1, -3], [-2, 1]]<br>
            A^T = [[1, 3], [2, 1]]<br>
            B^T A^T = [[1(1) + (-3)(2), 1(3) + (-3)(1)], [-2(1) + 1(2), -2(3) + 1(1)]]<br>
            B^T A^T = [[1 - 6, 3 - 3], [-2 + 2, -6 + 1]] = [[-5, 0], [0, -5]] ---- (2)<br><br>
            (1) மற்றும் (2)-லிருந்து <b>(AB)^T = B^T A^T</b> என்பது சரிபார்க்கப்பட்டது.
          </div>`,
          noVoice: true,
          checkpoints: [
            {
              q: "1. A = [[1, 2], [3, 1]] மற்றும் B = [[1, -2], [-3, 1]] எனில், அணிகளின் பெருக்கல் AB என்ன?",
              options: ["அ. [[-5, 0], [0, -5]]", "ஆ. [[7, 0], [0, 7]]", "இ. [[-5, 4], [0, -5]]", "ஈ. [[1, -4], [-9, 1]]"],
              ans: 0,
              explanation: "நிரை-நிரல் பெருக்கல்: (1)(1)+2(-3) = -5, (1)(-2)+2(1) = 0, (3)(1)+1(-3) = 0, (3)(-2)+1(1) = -5. எனவே AB = [[-5, 0], [0, -5]]."
            },
            {
              q: "2. A அணியின் நிறை-நிரல் மாற்று அணி (A^T) என்ன?",
              options: ["அ. [[1, 2], [3, 1]]", "ஆ. [[1, 3], [2, 1]]", "இ. [[-1, -2], [-3, -1]]", "ஈ. [[1, -3], [-2, 1]]"],
              ans: 1,
              explanation: "A-ன் நிரைகளை நிரல்களாக மாற்ற: முதல் நிரை [1, 2] முதல் நிரலாகவும், இரண்டாம் நிரை [3, 1] இரண்டாம் நிரலாகவும் மாறும். A^T = [[1, 3], [2, 1]]."
            },
            {
              q: "3. B அணியின் நிறை-நிரல் மாற்று அணி (B^T) என்ன?",
              options: ["அ. [[1, -2], [-3, 1]]", "ஆ. [[-1, 2], [3, -1]]", "இ. [[1, -3], [-2, 1]]", "ஈ. [[2, 1], [1, 3]]"],
              ans: 2,
              explanation: "B-ன் நிரை மற்றும் நிரல்களை இடமாற்ற B^T = [[1, -3], [-2, 1]] கிடைக்கும்."
            },
            {
              q: "4. பெருக்கல் அணி AB-ன் மாற்று அணி (AB)^T என்ன?",
              options: ["அ. [[5, 0], [0, 5]]", "ஆ. [[-5, 0], [0, -5]]", "இ. [[0, -5], [-5, 0]]", "ஈ. [[-5, 5], [5, -5]]"],
              ans: 1,
              explanation: "AB = [[-5, 0], [0, -5]] ஒரு மூலைவிட்ட அணி என்பதால், அதன் மாற்று அணியும் அதே [[-5, 0], [0, -5]] ஆகும்."
            },
            {
              q: "5. B^T A^T பெருக்கலின் மதிப்பு என்ன?",
              options: ["அ. [[-1, -6], [-6, -1]]", "ஆ. [[7, -3], [-3, 7]]", "இ. [[-5, 0], [0, -5]]", "ஈ. [[0, -5], [-5, 0]]"],
              ans: 2,
              explanation: "B^T மற்றும் A^T அணிகளைப் பெருக்க [[-5, 0], [0, -5]] கிடைக்கிறது. இது (AB)^T-க்குச் சமம்."
            },
            {
              q: "6. (AB)^T = B^T A^T என்பது அணிகளின் எந்தப் பண்பை உறுதி செய்கிறது?",
              options: [
                "அ. அணிப் பெருக்கலின் பரிமாற்றுப் பண்பு",
                "ஆ. அணிக் கூட்டலின் சேர்ப்புப் பண்பு",
                "இ. அணிகளின் பங்கீட்டுப் பண்பு",
                "ஈ. அணி மாற்றுப் பெருக்கல் விதி (Reversal Law of Transpose)"
              ],
              ans: 3,
              explanation: "இரு அணிகளின் பெருக்கலின் மாற்று அணி, அவற்றின் தனித்தனி மாற்று அணிகளின் தலைகீழ் வரிசைப் பெருக்கலுக்குச் சமம்: (AB)^T = B^T A^T."
            },
            {
              q: "7. A மற்றும் B அணிகள் அவற்றின் வரிசையின்படி எவ்வகை அணிகள்?",
              options: ["அ. 2×2 சதுர அணிகள்", "ஆ. 2×3 அணிகள்", "இ. 3×3 அணிகள்", "ஈ. 1×2 நிரை அணிகள்"],
              ans: 0,
              explanation: "இரு அணிகளும் 2 நிரைகள் மற்றும் 2 நிரல்களைக் கொண்டுள்ளதால் 2×2 சதுர அணிகள் ஆகும்."
            },
            {
              q: "8. A = [[1, 2], [3, 1]] அணியின் அணிக்கோவை மதிப்பு |A| என்ன?",
              options: ["அ. 1", "ஆ. 5", "இ. -5", "ஈ. -1"],
              ans: 2,
              explanation: "|A| = (1)(1) - (2)(3) = 1 - 6 = -5."
            },
            {
              q: "9. B = [[1, -2], [-3, 1]] அணியின் முதன்மை மூலைவிட்ட உறுப்புகளின் கூடுதல் (Trace) என்ன?",
              options: ["அ. -2", "ஆ. 0", "இ. 1", "ஈ. 2"],
              ans: 3,
              explanation: "மூலைவிட்ட உறுப்புகள் 1 மற்றும் 1. அவற்றின் கூடுதல் 1 + 1 = 2."
            },
            {
              q: "10. A மற்றும் B அணிகளைக் கூட்டினால் (A + B) கிடைக்கும் அணி எது?",
              options: ["அ. [[2, 0], [0, 2]]", "ஆ. [[2, -4], [0, 2]]", "இ. [[0, 4], [6, 0]]", "ஈ. [[1, 0], [0, 1]]"],
              ans: 0,
              explanation: "ஒத்த உறுப்புகளைக் கூட்ட: [1+1, 2+(-2)] = [2, 0] மற்றும் [3+(-3), 1+1] = [0, 2]. எனவே A + B = [[2, 0], [0, 2]] = 2I."
            }
          ],
          ansTamil: "அணி பெருக்கல் மற்றும் இடமாற்று பண்பு (AB)^T = B^T A^T நிரூபிக்கப்பட்டது."
        }
      ]
    }
    ,
    // -------------------------------------------------------------
    // பகுதி 4: வரைபடம் - அரசுப் பொதுத்தேர்வு 8-மதிப்பெண் வினாக்கள் (பயிற்சி 3.16)
    // -------------------------------------------------------------
    {
      id: "sec_math_tm_3_4",
      title: "பகுதி 4: வரைபடம் - அரசுப் பொதுத்தேர்வு 8-மதிப்பெண் சிறப்பு வினாக்கள் (Graph)",
      author: "இயற்கணிதம் - பயிற்சி 3.16 வரைபடம் (வினா எண் 44)",
      questions: [
        {
          id: "m_tm_3_4_1",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          type: "8m",
          mark: "8 மதிப்பெண்",
          is8Mark: true,
          examYear: "2024",
          examTag: "அரசுப் பொதுத்தேர்வு (வினா 44)",
          isImportant: true,
          q: "x² - 9 = 0 என்ற இருபடிச் சமன்பாட்டின் வரைபடம் வரைந்து, அதன் தீர்வுகளின் தன்மையைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>படி 1: சமன்பாட்டை y = f(x) என அமைத்தல்:</b><br>
            y = x² - 9<br><br>
            <b>படி 2: மதிப்புகளின் அட்டவணை (Table of Values):</b><br>
            <table style="width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;">
              <tr style="background:#f1f5f9; border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1;">x</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">-4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-3</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-2</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">2</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">3</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
              </tr>
              <tr style="border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1;">x²</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">16</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">16</td>
              </tr>
              <tr style="border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1;">-9</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
              </tr>
              <tr style="background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1; color:#0369a1;">y</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">7</td>
                <td style="padding:6px; border:1px solid #cbd5e1; color:#15803d;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-5</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-8</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-8</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-5</td>
                <td style="padding:6px; border:1px solid #cbd5e1; color:#15803d;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">7</td>
              </tr>
            </table><br>
            <b>படி 3: குறிக்க வேண்டிய புள்ளிகள்:</b><br>
            (-4, 7), (-3, 0), (-2, -5), (-1, -8), (0, -9), (1, -8), (2, -5), (3, 0), (4, 7).<br><br>
            <b>படி 4: அளவுத் திட்டம் (Scale):</b><br>
            • X-அச்சு: 1 செ.மீ = 1 அலகு<br>
            • Y-அச்சு: 1 செ.மீ = 2 அலகுகள்<br><br>
            <div class="ai-svg-diagram-wrapper" style="margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;">
              <div style="font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;">
                <span>📊 இருபடி சார்பின் வரைபடம்: y = x² - 9</span>
              </div>
              <svg width="360" height="300" viewBox="0 0 360 300" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <defs>
                  <pattern id="grid_u3_8m_1_tm" width="28" height="24" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 24" fill="none" stroke="#f1f5f9" stroke-width="1"/>
                  </pattern>
                  <marker id="arrow_u3_1_tm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#334155" />
                  </marker>
                </defs>
                <rect width="360" height="300" fill="url(#grid_u3_8m_1_tm)" />
                <line x1="20" y1="150" x2="340" y2="150" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_1_tm)" />
                <line x1="340" y1="150" x2="20" y2="150" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_1_tm)" />
                <line x1="180" y1="285" x2="180" y2="15" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_1_tm)" />
                <line x1="180" y1="15" x2="180" y2="285" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_1_tm)" />
                <text x="345" y="145" font-size="12" font-weight="bold" fill="#334155">X</text>
                <text x="12" y="145" font-size="12" font-weight="bold" fill="#334155">X'</text>
                <text x="186" y="22" font-size="12" font-weight="bold" fill="#334155">Y</text>
                <text x="186" y="295" font-size="12" font-weight="bold" fill="#334155">Y'</text>
                <text x="166" y="165" font-size="11" font-weight="bold" fill="#64748b">O(0,0)</text>
                <text x="68" y="165" font-size="10" text-anchor="middle" fill="#64748b">-4</text>
                <text x="96" y="168" font-size="10" font-weight="bold" text-anchor="middle" fill="#dc2626">-3</text>
                <text x="124" y="165" font-size="10" text-anchor="middle" fill="#64748b">-2</text>
                <text x="152" y="165" font-size="10" text-anchor="middle" fill="#64748b">-1</text>
                <text x="208" y="165" font-size="10" text-anchor="middle" fill="#64748b">1</text>
                <text x="236" y="165" font-size="10" text-anchor="middle" fill="#64748b">2</text>
                <text x="264" y="168" font-size="10" font-weight="bold" text-anchor="middle" fill="#dc2626">3</text>
                <text x="292" y="165" font-size="10" text-anchor="middle" fill="#64748b">4</text>
                <text x="172" y="69" font-size="9" text-anchor="end" fill="#64748b">6</text>
                <text x="172" y="105" font-size="9" text-anchor="end" fill="#64748b">4</text>
                <text x="172" y="195" font-size="9" text-anchor="end" fill="#64748b">-4</text>
                <text x="172" y="243" font-size="9" text-anchor="end" fill="#64748b">-8</text>
                <path d="M 58,26 Q 110,180 180,258 Q 250,180 302,26" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
                <circle cx="68" cy="66" r="3.5" fill="#2563eb" />
                <circle cx="124" cy="210" r="3.5" fill="#2563eb" />
                <circle cx="152" cy="246" r="3.5" fill="#2563eb" />
                <circle cx="180" cy="258" r="4.5" fill="#7c3aed" />
                <text x="180" y="274" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#7c3aed">உச்சப்புள்ளி (0, -9)</text>
                <circle cx="208" cy="246" r="3.5" fill="#2563eb" />
                <circle cx="236" cy="210" r="3.5" fill="#2563eb" />
                <circle cx="292" cy="66" r="3.5" fill="#2563eb" />
                <circle cx="96" cy="150" r="6" fill="#dc2626" />
                <circle cx="96" cy="150" r="9" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="2,2" />
                <rect x="36" y="118" width="80" height="20" rx="4" fill="#fee2e2" stroke="#ef4444" stroke-width="1" />
                <text x="76" y="132" font-size="10" font-weight="bold" fill="#b91c1c" text-anchor="middle">மூலம்: (-3, 0)</text>
                <circle cx="264" cy="150" r="6" fill="#16a34a" />
                <circle cx="264" cy="150" r="9" fill="none" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="2,2" />
                <rect x="244" y="118" width="76" height="20" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="1" />
                <text x="282" y="132" font-size="10" font-weight="bold" fill="#15803d" text-anchor="middle">மூலம்: (3, 0)</text>
                <rect x="220" y="28" width="128" height="38" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1" />
                <text x="226" y="42" font-size="8.5" font-weight="bold" fill="#334155">அளவுத் திட்டம்:</text>
                <text x="226" y="52" font-size="8" fill="#475569">X-அச்சு: 1 செ.மீ = 1 அலகு</text>
                <text x="226" y="62" font-size="8" fill="#475569">Y-அச்சு: 1 செ.மீ = 2 அலகுகள்</text>
                <rect x="30" y="28" width="96" height="24" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="1" />
                <text x="78" y="44" font-size="11" font-weight="bold" fill="#1d4ed8" text-anchor="middle">y = x² - 9</text>
              </svg>
              <div style="font-size:11.5px; color:#166534; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;">
                ✔ பரவளையம் X-அச்சை (-3, 0) மற்றும் (3, 0) என்ற இரு வெவ்வேறு புள்ளிகளில் வெட்டுவதால் மெய் மற்றும் சமமற்ற மூலங்கள் உண்டு. தீர்வு: {-3, 3}
              </div>
            </div>
            <b>படி 5: வரைபடம் & தீர்வுகளின் தன்மை:</b><br>
            இப்புள்ளிகளை வரைபடத்தாளில் குறித்து ஒரு சீரான பரவளையம் (Smooth Parabola) வரைக.<br>
            இப்பரவளையமானது X-அச்சை <b>(-3, 0)</b> மற்றும் <b>(3, 0)</b> ஆகிய இரு வேறுபட்ட புள்ளிகளில் வெட்டுகிறது.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              முடிவு: பரவளையம் X-அச்சை இரு வேறுபட்ட புள்ளிகளில் வெட்டுவதால், கொடுக்கப்பட்ட இருபடிச் சமன்பாட்டிற்கு <u>மெய் மற்றும் சமமற்ற மூலங்கள் (Real and Unequal Roots)</u> உண்டு.<br>
              தீர்வுக்கணம் = {-3, 3}.
            </div>
          </div>`,
          ansTamil: "பரவளையம் X-அச்சை (-3, 0) மற்றும் (3, 0) என்ற இரு புள்ளிகளில் வெட்டுவதால் மெய் மற்றும் சமமற்ற மூலங்கள் உண்டு; தீர்வு: {-3, 3}."
        },
        {
          id: "m_tm_3_4_2",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          type: "8m",
          mark: "8 மதிப்பெண்",
          is8Mark: true,
          examYear: "2023",
          examTag: "அரசுப் பொதுத்தேர்வு (வினா 44)",
          isImportant: true,
          q: "x² - 4x + 4 = 0 என்ற இருபடிச் சமன்பாட்டின் வரைபடம் வரைந்து, தீர்வுகளின் தன்மையைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>படி 1: சமன்பாட்டை அமைத்தல்:</b><br>
            y = x² - 4x + 4<br><br>
            <b>படி 2: மதிப்புகளின் அட்டவணை (Table of Values):</b><br>
            <table style="width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;">
              <tr style="background:#f1f5f9; border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1;">x</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">-1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">2</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">3</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">5</td>
              </tr>
              <tr style="border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1;">x²</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">16</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">25</td>
              </tr>
              <tr style="border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1;">-4x</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-8</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-12</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-16</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-20</td>
              </tr>
              <tr style="border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1;">+4</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
              </tr>
              <tr style="background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1; color:#0369a1;">y</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">9</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1; color:#15803d;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">9</td>
              </tr>
            </table><br>
            <b>படி 3: குறிக்க வேண்டிய புள்ளிகள்:</b><br>
            (-1, 9), (0, 4), (1, 1), (2, 0), (3, 1), (4, 4), (5, 9).<br><br>
            <b>படி 4: அளவுத் திட்டம்:</b><br>
            • X-அச்சு: 1 செ.மீ = 1 அலகு<br>
            • Y-அச்சு: 1 செ.மீ = 1 அலகு<br><br>
            <div class="ai-svg-diagram-wrapper" style="margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;">
              <div style="font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;">
                <span>📊 இருபடி சார்பின் வரைபடம்: y = x² - 4x + 4</span>
              </div>
              <svg width="360" height="300" viewBox="0 0 360 300" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <defs>
                  <pattern id="grid_u3_8m_2_tm" width="36" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 36 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" stroke-width="1"/>
                  </pattern>
                  <marker id="arrow_u3_2_tm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#334155" />
                  </marker>
                </defs>
                <rect width="360" height="300" fill="url(#grid_u3_8m_2_tm)" />
                <line x1="20" y1="230" x2="340" y2="230" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_2_tm)" />
                <line x1="340" y1="230" x2="20" y2="230" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_2_tm)" />
                <line x1="90" y1="285" x2="90" y2="15" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_2_tm)" />
                <line x1="90" y1="15" x2="90" y2="285" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_2_tm)" />
                <text x="345" y="225" font-size="12" font-weight="bold" fill="#334155">X</text>
                <text x="12" y="225" font-size="12" font-weight="bold" fill="#334155">X'</text>
                <text x="96" y="22" font-size="12" font-weight="bold" fill="#334155">Y</text>
                <text x="96" y="295" font-size="12" font-weight="bold" fill="#334155">Y'</text>
                <text x="76" y="244" font-size="11" font-weight="bold" fill="#64748b">O(0,0)</text>
                <text x="54" y="245" font-size="10" text-anchor="middle" fill="#64748b">-1</text>
                <text x="126" y="245" font-size="10" text-anchor="middle" fill="#64748b">1</text>
                <text x="162" y="252" font-size="11" font-weight="bold" text-anchor="middle" fill="#15803d">2</text>
                <text x="198" y="245" font-size="10" text-anchor="middle" fill="#64748b">3</text>
                <text x="234" y="245" font-size="10" text-anchor="middle" fill="#64748b">4</text>
                <text x="270" y="245" font-size="10" text-anchor="middle" fill="#64748b">5</text>
                <text x="82" y="162" font-size="9.5" text-anchor="end" fill="#64748b">4</text>
                <text x="82" y="72" font-size="9.5" text-anchor="end" fill="#64748b">9</text>
                <path d="M 44,48 Q 110,230 162,230 Q 214,230 280,48" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
                <circle cx="54" cy="68" r="3.5" fill="#2563eb" />
                <text x="44" y="64" font-size="9" fill="#1e3a8a">(-1, 9)</text>
                <circle cx="90" cy="158" r="3.5" fill="#2563eb" />
                <text x="100" y="156" font-size="9" fill="#1e3a8a">(0, 4)</text>
                <circle cx="126" cy="212" r="3.5" fill="#2563eb" />
                <circle cx="198" cy="212" r="3.5" fill="#2563eb" />
                <circle cx="234" cy="158" r="3.5" fill="#2563eb" />
                <text x="244" y="156" font-size="9" fill="#1e3a8a">(4, 4)</text>
                <circle cx="270" cy="68" r="3.5" fill="#2563eb" />
                <text x="278" y="64" font-size="9" fill="#1e3a8a">(5, 9)</text>
                <circle cx="162" cy="230" r="6" fill="#16a34a" />
                <circle cx="162" cy="230" r="10" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="2,2" />
                <rect x="96" y="180" width="132" height="24" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2" />
                <text x="162" y="196" font-size="10" font-weight="bold" fill="#15803d" text-anchor="middle">தொடும் புள்ளி: (2, 0) [ஒரே மூலம்]</text>
                <rect x="220" y="18" width="128" height="38" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1" />
                <text x="226" y="32" font-size="8.5" font-weight="bold" fill="#334155">அளவுத் திட்டம்:</text>
                <text x="226" y="42" font-size="8" fill="#475569">X-அச்சு: 1 செ.மீ = 1 அலகு</text>
                <text x="226" y="52" font-size="8" fill="#475569">Y-அச்சு: 1 செ.மீ = 2 அலகுகள்</text>
                <rect x="110" y="24" width="116" height="24" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="1" />
                <text x="168" y="40" font-size="11" font-weight="bold" fill="#1d4ed8" text-anchor="middle">y = (x - 2)²</text>
              </svg>
              <div style="font-size:11.5px; color:#15803d; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;">
                ✔ பரவளையம் X-அச்சை ஒரே ஒரு புள்ளியில் (2, 0) தொட்டுச் செல்வதால் மூலங்கள் மெய் மற்றும் சமம். தீர்வு கணம்: {2}
              </div>
            </div>
            <b>படி 5: வரைபடம் & தீர்வுகளின் தன்மை:</b><br>
            இப்பரவளையமானது X-அச்சை <b>(2, 0)</b> என்ற ஒரே ஒரு புள்ளியில் மட்டுமே தொட்டுச் செல்கிறது.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              முடிவு: பரவளையம் X-அச்சை ஒரே புள்ளியில் தொடுவதால், சமன்பாட்டிற்கு <u>மெய் மற்றும் சமமான மூலங்கள் (Real and Equal Roots)</u> உண்டு.<br>
              தீர்வு = 2.
            </div>
          </div>`,
          ansTamil: "பரவளையம் X-அச்சை (2, 0) என்ற ஒரே புள்ளியில் தொடுவதால் மெய் மற்றும் சமமான மூலங்கள் உண்டு; தீர்வு: x = 2."
        },
        {
          id: "m_tm_3_4_3",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          type: "8m",
          mark: "8 மதிப்பெண்",
          is8Mark: true,
          examYear: "2024",
          examTag: "அரசு மாதிரி வினா 44",
          isImportant: true,
          q: "y = x² + 3x - 4-ன் வரைபடம் வரைந்து, அதனைப் பயன்படுத்தி x² + 3x - 4 = 0 என்ற சமன்பாட்டைத் தீர்க்கவும்.",
          ans: `<div style="line-height:1.8;">
            <b>படி 1: y = x² + 3x - 4-க்கான அட்டவணை:</b><br>
            <table style="width:100%; border-collapse:collapse; text-align:center; margin:8px 0; font-size:13px;">
              <tr style="background:#f1f5f9; border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1;">x</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">-5</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-3</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-2</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">1</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">2</td>
              </tr>
              <tr style="background:#e0f2fe; font-weight:700; border:1px solid #cbd5e1;">
                <th style="padding:6px; border:1px solid #cbd5e1; color:#0369a1;">y</th>
                <td style="padding:6px; border:1px solid #cbd5e1;">6</td>
                <td style="padding:6px; border:1px solid #cbd5e1; color:#15803d;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-4</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-6</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-6</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">-4</td>
                <td style="padding:6px; border:1px solid #cbd5e1; color:#15803d;">0</td>
                <td style="padding:6px; border:1px solid #cbd5e1;">6</td>
              </tr>
            </table><br>
            <b>படி 2: நேர்க்கோட்டின் சமன்பாட்டைக் காண சமன்பாடுகளைக் கழிக்க:</b><br>
            y = x² + 3x - 4<br>
            0 = x² + 3x - 4<br>
            ----------------<br>
            <b>y = 0</b> (இது X-அச்சைக் குறிக்கிறது)<br><br>
            <b>படி 3: அளவுத் திட்டம்:</b><br>
            • X-அச்சு: 1 செ.மீ = 1 அலகு<br>
            • Y-அச்சு: 1 செ.மீ = 1 அலகு<br><br>
            <div class="ai-svg-diagram-wrapper" style="margin:16px 0; padding:12px; background:#f8fafc; border:1.5px solid #0284c7; border-radius:10px; text-align:center;">
              <div style="font-size:12.5px; font-weight:800; color:#0369a1; margin-bottom:8px; display:flex; align-items:center; justify-content:center; gap:6px;">
                <span>📊 வரைபட முறைத் தீர்வு: y = x² + 3x - 4</span>
              </div>
              <svg width="360" height="300" viewBox="0 0 360 300" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <defs>
                  <pattern id="grid_u3_8m_3_tm" width="28" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" stroke-width="1"/>
                  </pattern>
                  <marker id="arrow_u3_3_tm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#334155" />
                  </marker>
                </defs>
                <rect width="360" height="300" fill="url(#grid_u3_8m_3_tm)" />
                <line x1="20" y1="170" x2="340" y2="170" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_3_tm)" />
                <line x1="340" y1="170" x2="20" y2="170" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_3_tm)" />
                <line x1="210" y1="285" x2="210" y2="15" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_3_tm)" />
                <line x1="210" y1="15" x2="210" y2="285" stroke="#334155" stroke-width="2" marker-end="url(#arrow_u3_3_tm)" />
                <text x="345" y="165" font-size="12" font-weight="bold" fill="#334155">X</text>
                <text x="12" y="165" font-size="12" font-weight="bold" fill="#334155">X'</text>
                <text x="216" y="22" font-size="12" font-weight="bold" fill="#334155">Y</text>
                <text x="216" y="295" font-size="12" font-weight="bold" fill="#334155">Y'</text>
                <text x="216" y="185" font-size="11" font-weight="bold" fill="#64748b">O(0,0)</text>
                <text x="70" y="185" font-size="10" text-anchor="middle" fill="#64748b">-5</text>
                <text x="98" y="188" font-size="10" font-weight="bold" text-anchor="middle" fill="#dc2626">-4</text>
                <text x="126" y="185" font-size="10" text-anchor="middle" fill="#64748b">-3</text>
                <text x="154" y="185" font-size="10" text-anchor="middle" fill="#64748b">-2</text>
                <text x="182" y="185" font-size="10" text-anchor="middle" fill="#64748b">-1</text>
                <text x="238" y="188" font-size="10" font-weight="bold" text-anchor="middle" fill="#15803d">1</text>
                <text x="266" y="185" font-size="10" text-anchor="middle" fill="#64748b">2</text>
                <text x="204" y="88" font-size="9" text-anchor="end" fill="#64748b">6</text>
                <text x="204" y="228" font-size="9" text-anchor="end" fill="#64748b">-4</text>
                <text x="204" y="256" font-size="9" text-anchor="end" fill="#64748b">-6</text>
                <path d="M 60,50 Q 120,257 168,257 Q 216,257 276,50" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
                <circle cx="70" cy="86" r="3.5" fill="#2563eb" />
                <circle cx="126" cy="226" r="3.5" fill="#2563eb" />
                <circle cx="154" cy="254" r="3.5" fill="#2563eb" />
                <circle cx="168" cy="257.5" r="4.5" fill="#7c3aed" />
                <text x="168" y="274" font-size="9" font-weight="bold" text-anchor="middle" fill="#7c3aed">திருப்பப் புள்ளி (-1.5, -6.25)</text>
                <circle cx="182" cy="254" r="3.5" fill="#2563eb" />
                <circle cx="210" cy="226" r="3.5" fill="#2563eb" />
                <circle cx="266" cy="86" r="3.5" fill="#2563eb" />
                <circle cx="98" cy="170" r="6" fill="#dc2626" />
                <circle cx="98" cy="170" r="9" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="2,2" />
                <rect x="42" y="138" width="76" height="20" rx="4" fill="#fee2e2" stroke="#ef4444" stroke-width="1" />
                <text x="80" y="152" font-size="10" font-weight="bold" fill="#b91c1c" text-anchor="middle">மூலம்: (-4, 0)</text>
                <circle cx="238" cy="170" r="6" fill="#16a34a" />
                <circle cx="238" cy="170" r="9" fill="none" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="2,2" />
                <rect x="222" y="138" width="72" height="20" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="1" />
                <text x="258" y="152" font-size="10" font-weight="bold" fill="#15803d" text-anchor="middle">மூலம்: (1, 0)</text>
                <rect x="220" y="22" width="128" height="38" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1" />
                <text x="226" y="36" font-size="8.5" font-weight="bold" fill="#334155">அளவுத் திட்டம்:</text>
                <text x="226" y="46" font-size="8" fill="#475569">X-அச்சு: 1 செ.மீ = 1 அலகு</text>
                <text x="226" y="56" font-size="8" fill="#475569">Y-அச்சு: 1 செ.மீ = 2 அலகுகள்</text>
                <rect x="26" y="24" width="116" height="24" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="1" />
                <text x="84" y="40" font-size="10.5" font-weight="bold" fill="#1d4ed8" text-anchor="middle">y = x² + 3x - 4</text>
              </svg>
              <div style="font-size:11.5px; color:#166534; font-weight:700; margin-top:6px; background:#dcfce7; padding:6px 10px; border-radius:6px;">
                ✔ பரவளையம் X-அச்சை (-4, 0) மற்றும் (1, 0) என்ற புள்ளிகளில் வெட்டுவதால் x² + 3x - 4 = 0-ன் தீர்வுகள் x = -4, 1 ஆகும்.
              </div>
            </div>
            <b>படி 4: தீர்வு:</b><br>
            y = 0 என்ற நேர்க்கோடு (X-அச்சு) பரவளையத்தை <b>(-4, 0)</b> மற்றும் <b>(1, 0)</b> ஆகிய புள்ளிகளில் வெட்டுகிறது.<br>
            இப்புள்ளிகளின் X-ஆயத்தொலைவுகளே தேவையான தீர்வுகள் ஆகும்.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              ∴ கொடுக்கப்பட்ட சமன்பாட்டின் தீர்வு = {-4, 1}.
            </div>
          </div>`,
          ansTamil: "y = x² + 3x - 4 பரவளையம் X-அச்சை (-4, 0) மற்றும் (1, 0) இல் வெட்டுவதால் தீர்வு: {-4, 1}."
        }
      ]
    },

    // -------------------------------------------------------------
    // கூடுதல் பயிற்சி வினாக்கள் (பாடப்பகுதி உள்வினாக்கள்)
    // -------------------------------------------------------------
    {
      id: "sec_math_tm_u3_add_practice",
      title: "கூடுதல் பயிற்சி வினாக்கள் (பாடப்பகுதி உள்வினாக்கள்)",
      author: "அலகு 3: இயற்கணிதம் - கூடுதல் தேர்வுப் பயிற்சி",
      questions: [
        {
          id: "m_tm_u3_add_q1",
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u3_add_practice",
          q: "x² - 9 = 0 என்ற இருபடிச் சமன்பாட்டின் மூலங்களைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்ட சமன்பாடு:</b> x² - 9 = 0<br><br>
            <b>வர்க்கங்களின் வித்தியாச சூத்திரம்:</b><br>
            a² - b² = (a - b)(a + b)<br><br>
            x² - 3² = 0<br>
            (x - 3)(x + 3) = 0<br><br>
            <b>ஒவ்வொரு காரணியையும் பூஜ்ஜியத்திற்குச் சமன்படுத்துக:</b><br>
            • x - 3 = 0 &nbsp;⇒&nbsp; <b>x = 3</b><br>
            • x + 3 = 0 &nbsp;⇒&nbsp; <b>x = -3</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              சமன்பாட்டின் மூலங்கள்: x = ±3 &nbsp;(x = 3, -3)
            </div>
          </div>`,
          audioScript: "கொடுக்கப்பட்ட சமன்பாடு x squared minus 9 சமம் 0. வர்க்கங்களின் வித்தியாச சூத்திரப்படி x squared minus 3 squared சமம் 0. காரணிப்படுத்த x minus 3 பெருக்கல் x plus 3 சமம் 0. x minus 3 சமம் 0 எனில் x சமம் 3, மற்றும் x plus 3 சமம் 0 எனில் x சமம் minus 3. மூலங்கள் x சமம் plus or minus 3."
        },
        {
          id: "m_tm_u3_add_q2",
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u3_add_practice",
          q: "2x² - 7x + 3 = 0 என்ற இருபடிச் சமன்பாட்டைத் தீர்க்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்ட இருபடிச் சமன்பாடு:</b> 2x² - 7x + 3 = 0<br><br>
            <b>படி 1: நடு உறுப்பைப் பிரித்துக் காரணிப்படுத்துக:</b><br>
            • பெருக்கற்பலன் = a × c = 2 × 3 = 6<br>
            • கூடுதல் = b = -7<br>
            • பொருத்தமான காரணிகள் -6 மற்றும் -1<br><br>
            2x² - 6x - x + 3 = 0<br>
            2x(x - 3) - 1(x - 3) = 0<br>
            (2x - 1)(x - 3) = 0<br><br>
            <b>படி 2: x-ன் மதிப்புகளைக் காண்க:</b><br>
            • 2x - 1 = 0 &nbsp;⇒&nbsp; 2x = 1 &nbsp;⇒&nbsp; <b>x = 1/2</b><br>
            • x - 3 = 0 &nbsp;⇒&nbsp; <b>x = 3</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              சமன்பாட்டின் தீர்வுகள்: x = 1/2, 3
            </div>
          </div>`,
          audioScript: "இருபடிச் சமன்பாடு 2x squared minus 7x plus 3 சமம் 0. நடு உறுப்பைப் பிரிக்க: 2x squared minus 6x minus x plus 3 சமம் 0. காரணிப்படுத்தினால் 2x minus 1 பெருக்கல் x minus 3 சமம் 0. எனவே x சமம் 1 கீழ் 2 அல்லது x சமம் 3. தீர்வு x சமம் அரை மற்றும் 3."
        },
                {
          id: "m_tm_u3_add_q3",
          type: "5m",
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u3_add_practice",
          blackboard: {
            title: "இரு எண்களைக் காணுதல் (ஆசிரியர் நேரடி கற்பித்தல்)",
            engTitle: "Finding Two Numbers (Step-by-Step Teacher Masterclass)",
            steps: [
              {
                stepNum: 1,
                badge: "① வினாவைப் புரிந்துகொள்ளுதல் & சமன்பாடுகள்",
                badgeEn: "① Understand Problem & Form Equations",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">படி 1: வினாவைப் புரிந்துகொண்டு மாறிகளை அமைத்தல்</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">கருத்துப் புரிதல்:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• <b>கூடுதல்</b> = கூட்டுவது (+) &nbsp;➔&nbsp; கூட்டினால் <b>15</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• <b>பெருக்கற்பலன்</b> = பெருக்குவது (×) &nbsp;➔&nbsp; பெருக்கினால் <b>54</b></div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">தேவையான இரு எண்கள் x மற்றும் y என்க:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff;">1. x + y = 15 &nbsp;...(கூடுதல்)</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;">2. xy = 54 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...(பெருக்கற்பலன்)</div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 1: Understand Problem & Assign Variables</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Concept Breakdown:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• <b>Sum</b> = Addition (+) &nbsp;➔&nbsp; When added, gives <b>15</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• <b>Product</b> = Multiplication (×) &nbsp;➔&nbsp; When multiplied, gives <b>54</b></div>
                  </div>
                  <div class="bb-box-yellow" style="margin-top:10px;">
                    <div class="bb-box-title" style="color:#fde047;">Let the two numbers be x and y:</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff;">1. x + y = 15 &nbsp;...(Sum)</div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:4px;">2. xy = 54 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...(Product)</div>
                  </div>
                `,
                audioScriptEn: "Hello children! First, let us understand what the question says. The sum of two numbers is 15. Sum means addition! So, when we add the two numbers, we get 15. The product of two numbers is 54. Product means multiplication. Now, let us assume the first number as x and the second number as y. Look at the blackboard: x plus y equal to 15 is our first equation, and xy equal to 54 is our second equation.",
                audioScriptTa: "வணக்கம் குழந்தைகளே! இரு எண்களின் கூடுதல் 15, பெருக்கற்பலன் 54. கூடுதல் என்றால் கூட்டுவது, பெருக்கற்பலன் என்றால் பெருக்குவது! முதல் எண்ணை x என்றும் இரண்டாம் எண்ணை y என்றும் கொள்வோம். கூடுதல் 15 என்பதால் x கூட்டல் y சமம் 15, பெருக்கற்பலன் 54 என்பதால் xy சமம் 54."
              },
              {
                stepNum: 2,
                badge: "② y-ஐ x-ல் மாற்றுதல்",
                badgeEn: "② Make y the Subject",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">படி 2: ஒரு மாறியை மற்றொன்றில் அமைத்தல்</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">சமன்பாடு (1)-லிருந்து: &nbsp;x + y = 15</div>
                    <div class="bb-line" style="font-size:15px; color:#93c5fd; margin-top:6px;">x-ஐ சமக்குறிக்கு வலது பக்கம் கொண்டு செல்ல:</div>
                    <div class="bb-line" style="font-size:20px; font-weight:800; color:#fde047; margin-top:6px;">
                      y = 15 - x
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 2: Express y in terms of x</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:16px; color:#ffffff;">From Equation (1): &nbsp;x + y = 15</div>
                    <div class="bb-line" style="font-size:15px; color:#93c5fd; margin-top:6px;">Take x to the right-hand side:</div>
                    <div class="bb-line" style="font-size:20px; font-weight:800; color:#fde047; margin-top:6px;">
                      y = 15 - x
                    </div>
                  </div>
                `,
                audioScriptEn: "Now, children, we have two variables, x and y. It will be easier if we write one variable in terms of the other. From our first equation, x plus y equal to 15. Take x to the right-hand side. So, y equal to 15 minus x. Very good! Now we know the value of y in terms of x.",
                audioScriptTa: "இப்போது முதல் சமன்பாட்டிலிருந்து y-ஐ x-ல் எழுதுவோம். x கூட்டல் y சமம் 15. x-ஐ வலது பக்கம் கொண்டு போனால் y சமம் 15 கழித்தல் x என வரும். மிக நன்று!"
              },
              {
                stepNum: 3,
                badge: "③ இருபடிச் சமன்பாடு அமைத்தல்",
                badgeEn: "③ Form Quadratic Equation",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">படி 3: பெருக்கற்பலன் சமன்பாட்டில் பிரதியிடல்</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">xy = 54-ல் y = 15 - x எனப் பிரதியிட:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#fde047; margin-top:6px;">
                      x(15 - x) = 54
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      15x - x² = 54
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#94a3b8; margin-top:6px;">
                      உறுப்புகளை இடமாற்ற (சமக்குறியைத் தாண்டும்போது குறியீடு மாறும்):
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      x² - 15x + 54 = 0
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 3: Substitute into Product Equation</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Substitute y = 15 - x into xy = 54:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#fde047; margin-top:6px;">
                      x(15 - x) = 54
                    </div>
                    <div class="bb-line" style="font-size:16px; color:#ffffff; margin-top:6px;">
                      15x - x² = 54
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#94a3b8; margin-top:6px;">
                      Rearrange terms (signs change when crossing =):
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin-top:6px;">
                      x² - 15x + 54 = 0
                    </div>
                  </div>
                `,
                audioScriptEn: "Now look at our second equation: x into y equal to 54. We already found that y is 15 minus x. Substitute it: x into 15 minus x equal to 54. Multiply x inside: 15x minus x square equal to 54. Bring everything to one side. Remember, when a term crosses the equal sign, its sign changes! So we get: x square minus 15x plus 54 equal to zero.",
                audioScriptTa: "இரண்டாம் சமன்பாட்டில் y-க்கு பதிலாக 15 கழித்தல் x-ஐப் பிரதியிடுங்கள். x பெருக்கல் 15 கழித்தல் x சமம் 54. அடைப்பை நீக்கினால் 15x கழித்தல் x squared சமம் 54. அனைத்தையும் ஒரே பக்கமாகக் கொண்டு வர x squared minus 15x plus 54 சமம் 0 என்ற இருபடிச் சமன்பாடு கிடைக்கிறது."
              },
              {
                stepNum: 4,
                badge: "④ 6 & 9 காரணிகளைக் கண்டறிதல் (அட்டவணை)",
                badgeEn: "④ Finding 6 & 9 (Factor Pairs of 54)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">படி 4: காரணிப்படுத்த இரு எண்களைக் காணுதல்</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">நிபந்தனைகள்: பெருக்கற்பலன் = 54 &nbsp;|&nbsp; கூடுதல் = 15</div>
                    <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:14px; text-align:center; background:rgba(0,0,0,0.3); border-radius:6px; overflow:hidden;" border="1">
                      <tr style="background:#0284c7; color:#ffffff; font-weight:700;">
                        <th style="padding:5px;">காரணி ஜோடி</th>
                        <th style="padding:5px;">பெருக்கற்பலன்</th>
                        <th style="padding:5px;">கூடுதல்</th>
                        <th style="padding:5px;">பொருந்துமா?</th>
                      </tr>
                      <tr>
                        <td style="padding:5px;">1 × 54</td>
                        <td style="padding:5px;">54</td>
                        <td style="padding:5px;">1 + 54 = 55</td>
                        <td style="padding:5px; color:#f87171;">❌ இல்லை</td>
                      </tr>
                      <tr>
                        <td style="padding:5px;">2 × 27</td>
                        <td style="padding:5px;">54</td>
                        <td style="padding:5px;">2 + 27 = 29</td>
                        <td style="padding:5px; color:#f87171;">❌ இல்லை</td>
                      </tr>
                      <tr>
                        <td style="padding:5px;">3 × 18</td>
                        <td style="padding:5px;">54</td>
                        <td style="padding:5px;">3 + 18 = 21</td>
                        <td style="padding:5px; color:#f87171;">❌ இல்லை</td>
                      </tr>
                      <tr style="background:rgba(34,197,94,0.3); font-weight:800; color:#86efac;">
                        <td style="padding:5px;">6 × 9</td>
                        <td style="padding:5px;">54</td>
                        <td style="padding:5px;">6 + 9 = 15</td>
                        <td style="padding:5px;">✅ சரி! பொருந்துகிறது!</td>
                      </tr>
                    </table>
                    <div class="bb-line" style="font-size:15px; font-weight:700; color:#67e8f9; margin-top:8px;">
                      • காரணிப்படுத்துவதற்குத் தேவையான எண்கள் <b>6 மற்றும் 9</b>!
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 4: Finding the Magic Numbers for Factorisation</div>
                  <div class="bb-box-yellow">
                    <div class="bb-box-title" style="color:#fde047;">We need two numbers with: Product = 54 &nbsp;|&nbsp; Sum = 15</div>
                    <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:14px; text-align:center; background:rgba(0,0,0,0.3); border-radius:6px; overflow:hidden;" border="1">
                      <tr style="background:#0284c7; color:#ffffff; font-weight:700;">
                        <th style="padding:5px;">Factor Pair</th>
                        <th style="padding:5px;">Product</th>
                        <th style="padding:5px;">Sum</th>
                        <th style="padding:5px;">Result</th>
                      </tr>
                      <tr>
                        <td style="padding:5px;">1 × 54</td>
                        <td style="padding:5px;">54</td>
                        <td style="padding:5px;">1 + 54 = 55</td>
                        <td style="padding:5px; color:#f87171;">❌ No</td>
                      </tr>
                      <tr>
                        <td style="padding:5px;">2 × 27</td>
                        <td style="padding:5px;">54</td>
                        <td style="padding:5px;">2 + 27 = 29</td>
                        <td style="padding:5px; color:#f87171;">❌ No</td>
                      </tr>
                      <tr>
                        <td style="padding:5px;">3 × 18</td>
                        <td style="padding:5px;">54</td>
                        <td style="padding:5px;">3 + 18 = 21</td>
                        <td style="padding:5px; color:#f87171;">❌ No</td>
                      </tr>
                      <tr style="background:rgba(34,197,94,0.3); font-weight:800; color:#86efac;">
                        <td style="padding:5px;">6 × 9</td>
                        <td style="padding:5px;">54</td>
                        <td style="padding:5px;">6 + 9 = 15</td>
                        <td style="padding:5px;">✅ MATCH!</td>
                      </tr>
                    </table>
                    <div class="bb-line" style="font-size:15px; font-weight:700; color:#67e8f9; margin-top:8px;">
                      • The two numbers for factorisation are <b>6 and 9</b>!
                    </div>
                  </div>
                `,
                audioScriptEn: "Now children, look at the factor pairs table of 54. We need two conditions: when we multiply, it must give 54, and when we add, it must give 15. Let us check each pair slowly. 1 times 54 gives 54. But 1 plus 54 gives 55. That does not give 15. 2 times 27 gives 54. But 2 plus 27 gives 29. That does not give 15. 3 times 18 gives 54. But 3 plus 18 gives 21. That does not give 15 either. Now look at 6 and 9: 6 times 9 gives 54. And 6 plus 9 gives 15! Yes, exactly 15! We have found our two numbers: 6 and 9.",
                audioScriptTa: "குழந்தைகளே, கரும்பலகையில் உள்ள காரணிகள் அட்டவணையைப் பாருங்கள். நமக்கு இரண்டு நிபந்தனைகள்: பெருக்கினால் 54 வர வேண்டும், கூட்டினால் 15 வர வேண்டும். ஒவ்வொரு ஜோடியாகப் பார்ப்போம். 1 பெருக்கல் 54 தரும் 54. ஆனால் 1 கூட்டல் 54 தரும் 55, இது 15 இல்லை. 2 பெருக்கல் 27 தரும் 54. ஆனால் 2 கூட்டல் 27 தரும் 29, இதுவும் 15 இல்லை. 3 பெருக்கல் 18 தரும் 54. ஆனால் 3 கூட்டல் 18 தரும் 21, இதுவும் 15 இல்லை. இப்போது 6 மற்றும் 9-ஐப் பாருங்கள்: 6 பெருக்கல் 9 தரும் 54, மற்றும் 6 கூட்டல் 9 தரும் 15! ஆம்! மிகச் சரியாக 15 கிடைத்துவிட்டது! நமது இரண்டு எண்கள் 6 மற்றும் 9 ஆகும்!"
              },
              {
                stepNum: 5,
                badge: "⑤ காரணிப்படுத்துதல்",
                badgeEn: "⑤ Factorisation",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">படி 5: நடு உறுப்பைப் பிரித்துக் காரணிப்படுத்துதல்</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">-15x-ஐ -6x மற்றும் -9x எனப் பிரிக்க:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#ffffff; margin-top:6px;">
                      x² - 6x - 9x + 54 = 0
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#93c5fd; margin-top:6px;">பொது உறுப்புகளை வெளியே எடுக்க:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#ffffff; margin-top:4px;">
                      x(x - 6) - 9(x - 6) = 0
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin-top:8px;">
                      (x - 6)(x - 9) = 0
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#67e8f9; margin-top:6px;">
                      x = 6 &nbsp;அல்லது&nbsp; x = 9
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 5: Factorise by Splitting the Middle Term</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">Split -15x into -6x and -9x:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#ffffff; margin-top:6px;">
                      x² - 6x - 9x + 54 = 0
                    </div>
                    <div class="bb-line" style="font-size:15px; color:#93c5fd; margin-top:6px;">Take common factors:</div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#ffffff; margin-top:4px;">
                      x(x - 6) - 9(x - 6) = 0
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin-top:8px;">
                      (x - 6)(x - 9) = 0
                    </div>
                    <div class="bb-line" style="font-size:17px; font-weight:700; color:#67e8f9; margin-top:6px;">
                      x = 6 &nbsp;or&nbsp; x = 9
                    </div>
                  </div>
                `,
                audioScriptEn: "Now let us use 6 and 9 in our equation. Split minus 15x into minus 6x and minus 9x: x square minus 6x minus 9x plus 54 equal to zero. Take x common from first two terms: x into x minus 6. Take minus 9 common from last two terms: minus 9 into x minus 6 equal to zero. Taking x minus 6 common gives x minus 6 into x minus 9 equal to zero. Therefore, x is 6 or x is 9. Excellent children!",
                audioScriptTa: "இப்போது மைனஸ் 15x-ஐ, மைனஸ் 6x மற்றும் மைனஸ் 9x எனப் பிரிக்கவும்: x squared minus 6x minus 9x plus 54 சமம் 0. பொது உறுப்புகளை எடுக்க: x பெருக்கல் x minus 6, கழித்தல் 9 பெருக்கல் x minus 6 சமம் 0. எனவே x minus 6 பெருக்கல் x minus 9 சமம் 0 கிடைக்கிறது. இதனால் x சமம் 6 அல்லது 9 ஆகும்."
              },
              {
                stepNum: 6,
                badge: "⑥ இரு எண்களையும் கண்டறிதல்",
                badgeEn: "⑥ Determine Both Numbers",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">படி 6: தேவையான இரு எண்களின் மதிப்புகள்</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• x = 6 எனில் &nbsp;➔&nbsp; y = 15 - 6 = <b>9</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• x = 9 எனில் &nbsp;➔&nbsp; y = 15 - 9 = <b>6</b></div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:8px;">
                      தேவையான இரண்டு எண்கள் <b style="color:#fde047;">6</b> மற்றும் <b style="color:#67e8f9;">9</b> ஆகும்.
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 6: Determine the Value of Both Numbers</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">• If x = 6 &nbsp;➔&nbsp; y = 15 - 6 = <b>9</b></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">• If x = 9 &nbsp;➔&nbsp; y = 15 - 9 = <b>6</b></div>
                    <div class="bb-line" style="font-size:16px; font-weight:700; color:#ffffff; margin-top:8px;">
                      The required two numbers are <b style="color:#fde047;">6</b> and <b style="color:#67e8f9;">9</b>.
                    </div>
                  </div>
                `,
                audioScriptEn: "If x is 6, the other number y is 15 minus 6, which is 9. If x is 9, the other number y is 15 minus 9, which is 6. So children, the two numbers are 6 and 9!",
                audioScriptTa: "x சமம் 6 எனில் y சமம் 15 கழித்தல் 6, அதாவது 9. x சமம் 9 எனில் y சமம் 15 கழித்தல் 9, அதாவது 6. எனவே தேவையான இரண்டு எண்கள் 6 மற்றும் 9 ஆகும்!"
              },
              {
                stepNum: 7,
                badge: "⑦ சரிபார்த்தல் & இறுதி விடை",
                badgeEn: "⑦ Verification & Final Answer",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">படி 7: விடையைச் சரிபார்த்தல் & முடிவு</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">சரிபார்த்தல்:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">1. கூடுதல்: 6 + 9 = 15 &nbsp;<span style="color:#86efac; font-weight:800;">✔ சரி!</span></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">2. பெருக்கற்பலன்: 6 × 9 = 54 &nbsp;<span style="color:#86efac; font-weight:800;">✔ சரி!</span></div>
                  </div>
                  <div style="margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ சரிபார்க்கப்பட்ட முடிவு ⭐</div>
                    <div style="font-size:22px; font-weight:900; color:#ffffff; text-shadow:0 0 10px rgba(253,224,71,0.8); margin-top:4px;">
                      இறுதி விடை: 6 மற்றும் 9 (FINAL ANSWER: 6 AND 9)
                    </div>
                    <div style="font-size:14px; color:#86efac; margin-top:6px; font-style:italic;">
                      "உங்களால் முடியும்! உங்கள் மீது நம்பிக்கை வையுங்கள்!"
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">Step 7: Verification & Final Highlight</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">Checking our answer:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff;">1. Sum: 6 + 9 = 15 &nbsp;<span style="color:#86efac; font-weight:800;">✔ Correct!</span></div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin-top:4px;">2. Product: 6 × 9 = 54 &nbsp;<span style="color:#86efac; font-weight:800;">✔ Correct!</span></div>
                  </div>
                  <div style="margin-top:14px; padding:12px 16px; background:radial-gradient(circle, rgba(234,179,8,0.25) 0%, rgba(20,83,45,0.4) 100%); border:2px double #fde047; border-radius:12px; text-align:center; box-shadow:0 0 20px rgba(253,224,71,0.3);">
                    <div style="font-size:12px; font-weight:800; color:#fef08a; letter-spacing:0.12em; text-transform:uppercase;">⭐ VERIFIED CONCLUSION ⭐</div>
                    <div style="font-size:22px; font-weight:900; color:#ffffff; text-shadow:0 0 10px rgba(253,224,71,0.8); margin-top:4px;">
                      FINAL ANSWER: 6 AND 9
                    </div>
                    <div style="font-size:14px; color:#86efac; margin-top:6px; font-style:italic;">
                      "You can do maths. Believe in yourself!"
                    </div>
                  </div>
                `,
                audioScriptEn: "Let us check our answer! Six plus nine is fifteen. Correct! Six multiplied by nine is fifty-four. Correct! So, our answer is absolutely right. Highlighted in glowing chalk: FINAL ANSWER: 6 AND 9! Well done, children! Remember, understand the question first. Then solve it step by step. You can do maths. Believe in yourself!",
                audioScriptTa: "நமது விடையைச் சோதிப்போம்! ஆறு கூட்டல் ஒன்பது பதினைந்து, ஆறு பெருக்கல் ஒன்பது ஐம்பத்து நான்கு! நமது விடை மிகச் சரி! கரும்பலகையில் இறுதி விடை: 6 மற்றும் 9! மிகச் சிறப்பு குழந்தைகளே! கேள்வியைப் புரிந்து கொண்டு படிப் படியாகப் போட்டால் கணிதம் மிக எளிது. உங்களால் முடியும், உங்கள் மீது நம்பிக்கை வையுங்கள்!"
              }
            ]
          },
          q: "இரு எண்களின் கூடுதல் 15 மற்றும் அவற்றின் பெருக்கற்பலன் 54 எனில், அந்த எண்களைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>படி 1: வினாவைப் புரிந்துகொண்டு மாறிகளை அமைத்தல்:</b><br>
            • கூடுதல் = 15 &nbsp;⇒&nbsp; x + y = 15<br>
            • பெருக்கற்பலன் = 54 &nbsp;⇒&nbsp; xy = 54<br>
            தேவையான இரு எண்கள் x மற்றும் y என்க.<br><br>
            <b>படி 2: ஒரு மாறியை மற்றொன்றின் வழியே அமைத்தல்:</b><br>
            சமன்பாடு (1)-லிருந்து: <b>y = 15 - x</b><br><br>
            <b>படி 3: பிரதியிட்டு இருபடிச் சமன்பாடு அமைத்தல்:</b><br>
            x(15 - x) = 54<br>
            15x - x² = 54<br>
            <b>x² - 15x + 54 = 0</b><br><br>
            <b>படி 4: காரணிகள் அட்டவணை மூலம் எண்களைக் கண்டு காரணிப்படுத்துதல்:</b><br>
            • பெருக்கற்பலன் = 54, கூடுதல் = 15 &nbsp;⇒&nbsp; 6 × 9 = 54 மற்றும் 6 + 9 = 15<br>
            x² - 6x - 9x + 54 = 0<br>
            x(x - 6) - 9(x - 6) = 0<br>
            (x - 6)(x - 9) = 0<br>
            <b>x = 6 &nbsp;அல்லது&nbsp; x = 9</b><br><br>
            <b>படி 5: எண்களைக் கண்டறிதல்:</b><br>
            • x = 6 எனில், y = 15 - 6 = 9<br>
            • x = 9 எனில், y = 15 - 9 = 6<br><br>
            <b>படி 6: விடையைச் சரிபார்த்தல்:</b><br>
            • கூடுதல்: 6 + 9 = 15 &nbsp;✔ சரி<br>
            • பெருக்கற்பலன்: 6 × 9 = 54 &nbsp;✔ சரி<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              இறுதி விடை: தேவையான இரண்டு எண்கள் 6 மற்றும் 9 ஆகும். (FINAL ANSWER: 6 AND 9)
            </div>
          </div>`,
          audioScript: "வணக்கம் மாணவச் செல்வங்களே! இரு எண்களின் கூடுதல் 15 மற்றும் அவற்றின் பெருக்கற்பலன் 54 எனில், அந்த எண்களைக் காண்க. படி 1: தேவையான இரு எண்களை x மற்றும் y என்க. x கூட்டல் y சமம் 15, மற்றும் xy சமம் 54. படி 2: y சமம் 15 கழித்தல் x. படி 3: பிரதியிட x squared minus 15x plus 54 சமம் 0 என்ற இருபடிச் சமன்பாடு கிடைக்கிறது. படி 4: 54-ன் காரணிகள் 6 மற்றும் 9. காரணிப்படுத்த x minus 6 பெருக்கல் x minus 9 சமம் 0, எனவே x சமம் 6 அல்லது 9. படி 5: தேவையான இரு எண்கள் 6 மற்றும் 9 ஆகும். படி 6: சரிபார்த்தல்: 6 கூட்டல் 9 பதினைந்து, 6 பெருக்கல் 9 ஐம்பத்து நான்கு. இறுதி விடை: 6 மற்றும் 9! உங்கள் மீது நம்பிக்கை வையுங்கள்!"
        },
        {
          id: "m_tm_u3_add_q4",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          type: "5m",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u3_add_practice",
          q: "x + y = 5 என்ற நேரியல் சமன்பாட்டிற்கு மதிப்புகளின் அட்டவணையை அமைத்து வரைபடத் தன்மையை விவரிக்க. மேலும் அச்சுகளை வெட்டும் புள்ளிகளைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்ட நேரியல் சமன்பாடு:</b><br>
            x + y = 5 &nbsp;⇒&nbsp; <b>y = 5 - x</b><br><br>
            <b>படி 1: மதிப்புகளின் அட்டவணை:</b><br>
            <table style="width:100%; max-width:400px; border-collapse:collapse; margin:10px 0; text-align:center;" border="1">
              <tr style="background:#e0f2fe; color:#0369a1; font-weight:700;">
                <th style="padding:6px;">x</th>
                <td style="padding:6px;">0</td>
                <td style="padding:6px;">1</td>
                <td style="padding:6px;">2</td>
                <td style="padding:6px;">3</td>
                <td style="padding:6px;">5</td>
              </tr>
              <tr>
                <th style="padding:6px; background:#f0f9ff; color:#0284c7;">y = 5 - x</th>
                <td style="padding:6px; font-weight:700;">5</td>
                <td style="padding:6px; font-weight:700;">4</td>
                <td style="padding:6px; font-weight:700;">3</td>
                <td style="padding:6px; font-weight:700;">2</td>
                <td style="padding:6px; font-weight:700;">0</td>
              </tr>
            </table>
            <b>படி 2: குறிக்க வேண்டிய புள்ளிகள்:</b><br>
            (0, 5), (1, 4), (2, 3), (3, 2), (5, 0)<br><br>
            <b>படி 3: வரைபட விளக்கம்:</b><br>
            <div style="text-align:center; margin:12px 0;">
              <svg width="340" height="280" viewBox="0 0 340 280" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <defs>
                  <pattern id="grid_u3_tm_q4" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#f1f5f9" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="340" height="280" fill="url(#grid_u3_tm_q4)" />
                <!-- Axes -->
                <line x1="30" y1="230" x2="310" y2="230" stroke="#334155" stroke-width="2" />
                <polygon points="310,230 302,226 302,234" fill="#334155" />
                <text x="312" y="234" font-size="12" font-weight="800" fill="#0f172a">X</text>
                <line x1="60" y1="260" x2="60" y2="20" stroke="#334155" stroke-width="2" />
                <polygon points="60,20 56,28 64,28" fill="#334155" />
                <text x="56" y="14" font-size="12" font-weight="800" fill="#0f172a">Y</text>
                <text x="46" y="244" font-size="11" font-weight="700" fill="#64748b">O</text>
                <!-- Ticks -->
                <text x="216" y="244" font-size="10" font-weight="700" fill="#475569">5</text>
                <text x="48" y="74" font-size="10" font-weight="700" fill="#475569">5</text>
                <!-- Straight Line -->
                <line x1="44" y1="54" x2="242" y2="252" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
                <!-- Points -->
                <circle cx="60" cy="70" r="4.5" fill="#dc2626" />
                <text x="70" y="68" font-size="11" font-weight="800" fill="#b91c1c">(0, 5)</text>
                <circle cx="92" cy="102" r="4" fill="#dc2626" />
                <text x="100" y="100" font-size="10" font-weight="700" fill="#b91c1c">(1, 4)</text>
                <circle cx="124" cy="134" r="4" fill="#dc2626" />
                <text x="132" y="132" font-size="10" font-weight="700" fill="#b91c1c">(2, 3)</text>
                <circle cx="156" cy="166" r="4" fill="#dc2626" />
                <text x="164" y="164" font-size="10" font-weight="700" fill="#b91c1c">(3, 2)</text>
                <circle cx="220" cy="230" r="4.5" fill="#dc2626" />
                <text x="205" y="222" font-size="11" font-weight="800" fill="#b91c1c">(5, 0)</text>
                <!-- Info banner -->
                <rect x="175" y="25" width="145" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6" />
                <text x="183" y="42" font-size="11" font-weight="800" fill="#1d4ed8">நேர்கோடு: x + y = 5</text>
                <text x="183" y="55" font-size="10" fill="#1e40af">நேர்கோட்டு வரைபடம்</text>
              </svg>
            </div>
            <b>படி 4: வரைபடத்தின் தன்மை:</b><br>
            இப்புள்ளிகளைக் குறித்து நேர் அளவுகோலால் இணைக்கும் போது ஒரு <b>நேர்கோடு</b> பெறப்படுகிறது.<br><br>
            <b>படி 5: அச்சுகளை வெட்டும் புள்ளிகள்:</b><br>
            • X-அச்சு வெட்டுப்புள்ளி (y = 0 எனில்): <b>(5, 0)</b><br>
            • Y-அச்சு வெட்டுப்புள்ளி (x = 0 எனில்): <b>(0, 5)</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              வரைபடம் ஒரு நேர்கோடாகும் &nbsp;|&nbsp; வெட்டுப்புள்ளிகள்: (5, 0) மற்றும் (0, 5)
            </div>
          </div>`,
          audioScript: "நேரியல் சமன்பாடு எக்ஸ் கூட்டல் ஒய் சமம் 5, எனவே ஒய் சமம் 5 மைனஸ் எக்ஸ். எக்ஸ்-க்கு 0, 1, 2, 3, 5 என பிரதியிட்டால் ஒய்-ன் மதிப்புகள் முறையே 5, 4, 3, 2, 0 என கிடைக்கும். (0, 5), (1, 4), (2, 3), (3, 2), (5, 0) ஆகிய புள்ளிகளை வரைபடத்தில் குறித்து இணைக்க நேர்கோடு கிடைக்கிறது. எக்ஸ் அச்சை வெட்டும் புள்ளி (5, 0) மற்றும் ஒய் அச்சை வெட்டும் புள்ளி (0, 5) ஆகும்."
        },
        {
          id: "m_tm_u3_add_q5",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          type: "5m",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u3_add_practice",
          q: "மதிப்புகளின் அட்டவணைகளை அமைத்து x + y = 6 மற்றும் x - y = 2 என்ற நேரியல் சமன்பாட்டுத் தொகுப்பின் வரைபடத் தீர்வைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்ட நேரியல் சமன்பாடுகள்:</b><br>
            1) x + y = 6 &nbsp;⇒&nbsp; <b>y = 6 - x</b><br>
            2) x - y = 2 &nbsp;⇒&nbsp; <b>y = x - 2</b><br><br>
            <b>அட்டவணை 1: கோடு 1 (x + y = 6):</b><br>
            <table style="width:100%; max-width:360px; border-collapse:collapse; margin:8px 0; text-align:center;" border="1">
              <tr style="background:#e0f2fe; color:#0369a1; font-weight:700;">
                <th style="padding:5px;">x</th><td>0</td><td>2</td><td>4</td><td>6</td>
              </tr>
              <tr>
                <th style="padding:5px; background:#f0f9ff;">y = 6 - x</th>
                <td style="padding:5px; font-weight:700;">6</td>
                <td style="padding:5px; font-weight:700;">4</td>
                <td style="padding:5px; font-weight:700; color:#dc2626; background:#fef2f2;">2</td>
                <td style="padding:5px; font-weight:700;">0</td>
              </tr>
            </table>
            புள்ளிகள்: (0, 6), (2, 4), (4, 2), (6, 0)<br><br>
            <b>அட்டவணை 2: கோடு 2 (x - y = 2):</b><br>
            <table style="width:100%; max-width:360px; border-collapse:collapse; margin:8px 0; text-align:center;" border="1">
              <tr style="background:#fef3c7; color:#92400e; font-weight:700;">
                <th style="padding:5px;">x</th><td>0</td><td>2</td><td>4</td><td>6</td>
              </tr>
              <tr>
                <th style="padding:5px; background:#fffbeb;">y = x - 2</th>
                <td style="padding:5px; font-weight:700;">-2</td>
                <td style="padding:5px; font-weight:700;">0</td>
                <td style="padding:5px; font-weight:700; color:#dc2626; background:#fef2f2;">2</td>
                <td style="padding:5px; font-weight:700;">4</td>
              </tr>
            </table>
            புள்ளிகள்: (0, -2), (2, 0), (4, 2), (6, 4)<br><br>
            <b>வரைபட விளக்கம்:</b><br>
            <div style="text-align:center; margin:12px 0;">
              <svg width="340" height="280" viewBox="0 0 340 280" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <defs>
                  <pattern id="grid_u3_tm_q5" width="25" height="25" patternUnits="userSpaceOnUse">
                    <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#f1f5f9" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="340" height="280" fill="url(#grid_u3_tm_q5)" />
                <!-- Axes -->
                <line x1="25" y1="200" x2="315" y2="200" stroke="#334155" stroke-width="2" />
                <polygon points="315,200 307,196 307,204" fill="#334155" />
                <text x="318" y="204" font-size="12" font-weight="800" fill="#0f172a">X</text>
                <line x1="60" y1="265" x2="60" y2="15" stroke="#334155" stroke-width="2" />
                <polygon points="60,15 56,23 64,23" fill="#334155" />
                <text x="56" y="12" font-size="12" font-weight="800" fill="#0f172a">Y</text>
                <text x="46" y="214" font-size="11" font-weight="700" fill="#64748b">O</text>
                <!-- Line 1: y = 6 - x (Blue) -->
                <line x1="47" y1="31" x2="235" y2="219" stroke="#2563eb" stroke-width="2.5" />
                <text x="75" y="40" font-size="11" font-weight="800" fill="#2563eb">x + y = 6</text>
                <!-- Line 2: y = x - 2 (Orange) -->
                <line x1="47" y1="265" x2="235" y2="77" stroke="#ea580c" stroke-width="2.5" />
                <text x="210" y="70" font-size="11" font-weight="800" fill="#ea580c">x - y = 2</text>
                <!-- Intersection at (4, 2) -->
                <circle cx="164" cy="148" r="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2" />
                <circle cx="164" cy="148" r="4.5" fill="#dc2626" />
                <!-- Solution Tag -->
                <rect x="175" y="115" width="150" height="36" rx="6" fill="#fef2f2" stroke="#dc2626" />
                <text x="183" y="130" font-size="11" font-weight="800" fill="#b91c1c">வெட்டும் புள்ளி: (4, 2)</text>
                <text x="183" y="144" font-size="11" font-weight="700" fill="#dc2626">தீர்வு: x = 4, y = 2</text>
              </svg>
            </div>
            <b>வெட்டும் புள்ளி:</b><br>
            இரு நேர்கோடுகளும் வரைபடத்தில் வெட்டும் புள்ளி <b>(4, 2)</b> ஆகும்.<br><br>
            <b>சரிபார்த்தல்:</b><br>
            • 4 + 2 = 6 (சரி)<br>
            • 4 - 2 = 2 (சரி)<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              வரைபடத் தீர்வு: x = 4, y = 2
            </div>
          </div>`,
          audioScript: "வரைபட முறையில் நேரியல் சமன்பாடுகளைத் தீர்த்தல்: முதல் சமன்பாடு ஒய் சமம் 6 மைனஸ் எக்ஸ், இதன் புள்ளிகள் (0, 6), (2, 4), (4, 2), (6, 0). இரண்டாம் சமன்பாடு ஒய் சமம் எக்ஸ் மைனஸ் 2, இதன் புள்ளிகள் (0, மைனஸ் 2), (2, 0), (4, 2), (6, 4). இவ்விரு நேர்கோடுகளையும் வரைபடத்தில் வரையும்போது வெட்டும் புள்ளி (4, 2) கிடைக்கிறது. எனவே வரைபடத் தீர்வு எக்ஸ் சமம் 4, ஒய் சமம் 2 ஆகும். சரிபார்த்தலில் இரு சமன்பாடுகளும் சரியாக உள்ளன."
        },
        {
          id: "m_tm_u3_add_q6",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          type: "5m",
          diagramSvg: true,
          diagram: true,
          isGraph: true,
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u3_add_practice",
          q: "y = x² - 4 என்ற இருபடி சார்பிற்கு மதிப்புகளின் அட்டவணையை அமைத்து, வரைபடத்தின் தன்மை, உச்சப் புள்ளி (திருப்பப் புள்ளி) மற்றும் x² - 4 = 0 என்ற சமன்பாட்டின் மூலங்களைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்ட இருபடிச் சார்பு:</b><br>
            y = x² - 4<br><br>
            <b>படி 1: மதிப்புகளின் அட்டவணை (-3 ≤ x ≤ 3):</b><br>
            <table style="width:100%; max-width:440px; border-collapse:collapse; margin:10px 0; text-align:center;" border="1">
              <tr style="background:#f1f5f9; color:#334155; font-weight:700;">
                <th style="padding:5px;">x</th><td>-3</td><td>-2</td><td>-1</td><td>0</td><td>1</td><td>2</td><td>3</td>
              </tr>
              <tr>
                <th style="padding:5px; background:#f8fafc;">x²</th><td>9</td><td>4</td><td>1</td><td>0</td><td>1</td><td>4</td><td>9</td>
              </tr>
              <tr>
                <th style="padding:5px; background:#f8fafc;">-4</th><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td><td>-4</td>
              </tr>
              <tr style="background:#e0f2fe; color:#0369a1; font-weight:700;">
                <th style="padding:5px;">y</th>
                <td>5</td>
                <td style="color:#dc2626; background:#fef2f2;">0</td>
                <td>-3</td>
                <td style="color:#7c3aed; background:#f5f3ff;">-4</td>
                <td>-3</td>
                <td style="color:#dc2626; background:#fef2f2;">0</td>
                <td>5</td>
              </tr>
            </table>
            <b>படி 2: குறிக்க வேண்டிய புள்ளிகள்:</b><br>
            (-3, 5), (-2, 0), (-1, -3), (0, -4), (1, -3), (2, 0), (3, 5)<br><br>
            <b>படி 3: பரவளைய வரைபடம்:</b><br>
            <div style="text-align:center; margin:12px 0;">
              <svg width="340" height="280" viewBox="0 0 340 280" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <defs>
                  <pattern id="grid_u3_tm_q6" width="25" height="25" patternUnits="userSpaceOnUse">
                    <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#f1f5f9" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="340" height="280" fill="url(#grid_u3_tm_q6)" />
                <!-- Axes -->
                <line x1="20" y1="150" x2="320" y2="150" stroke="#334155" stroke-width="2" />
                <polygon points="320,150 312,146 312,154" fill="#334155" />
                <text x="322" y="154" font-size="12" font-weight="800" fill="#0f172a">X</text>
                <line x1="170" y1="265" x2="170" y2="15" stroke="#334155" stroke-width="2" />
                <polygon points="170,15 166,23 174,23" fill="#334155" />
                <text x="166" y="12" font-size="12" font-weight="800" fill="#0f172a">Y</text>
                <text x="156" y="164" font-size="11" font-weight="700" fill="#64748b">O</text>
                <!-- Parabola curve -->
                <path d="M 74 70 C 95 140 130 214 170 214 C 210 214 245 140 266 70" fill="none" stroke="#7c3aed" stroke-width="3" />
                <!-- Roots -->
                <circle cx="106" cy="150" r="4.5" fill="#dc2626" />
                <text x="76" y="142" font-size="11" font-weight="800" fill="#b91c1c">(-2, 0)</text>
                <circle cx="234" cy="150" r="4.5" fill="#dc2626" />
                <text x="238" y="142" font-size="11" font-weight="800" fill="#b91c1c">(2, 0)</text>
                <!-- Vertex -->
                <circle cx="170" cy="214" r="4.5" fill="#7c3aed" />
                <text x="110" y="235" font-size="11" font-weight="800" fill="#6d28d9">திருப்பப் புள்ளி (0, -4)</text>
                <!-- Equation label box -->
                <rect x="25" y="25" width="130" height="38" rx="6" fill="#f5f3ff" stroke="#8b5cf6" />
                <text x="33" y="42" font-size="11" font-weight="800" fill="#6d28d9">y = x² - 4</text>
                <text x="33" y="55" font-size="10" font-weight="700" fill="#7c3aed">மூலங்கள்: x = -2, 2</text>
              </svg>
            </div>
            <b>படி 4: வரைபடத்தின் தன்மை:</b><br>
            இப்புள்ளிகளை சீரான வளைவரையாக இணைக்க <b>மேல்நோக்கித் திறந்த பரவளையம் (Parabola)</b> பெறப்படுகிறது.<br><br>
            <b>படி 5: திருப்பப் புள்ளி (Vertex):</b><br>
            பரவளையத்தின் சிறுமப் புள்ளி <b>(0, -4)</b> ஆகும்.<br><br>
            <b>படி 6: x² - 4 = 0-ன் மூலங்கள்:</b><br>
            வளைவரை X-அச்சை வெட்டும் புள்ளிகள் (-2, 0) மற்றும் (2, 0) ஆகும்.<br>
            எனவே மூலங்கள் <b>x = -2, 2</b> ஆகும் (மெய் மற்றும் சமமற்ற மூலங்கள்).<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              வரைபடம்: மேல்நோக்கிய பரவளையம் &nbsp;|&nbsp; திருப்பப் புள்ளி: (0, -4) &nbsp;|&nbsp; மூலங்கள்: x = -2, 2
            </div>
          </div>`,
          audioScript: "இருபடிச் சார்பு ஒய் சமம் எக்ஸ் ஸ்கொயர் மைனஸ் 4. எக்ஸ்-ன் மதிப்பு மைனஸ் 3 முதல் பிளஸ் 3 வரை அட்டவணை அமைத்தால் புள்ளிகள் (-3, 5), (-2, 0), (-1, -3), (0, -4), (1, -3), (2, 0), (3, 5) கிடைக்கும். இப்புள்ளிகளை வரைபடத்தில் குறித்து சீரான வளைவரையாக இணைக்க மேல்நோக்கித் திறந்த பரவளையம் கிடைக்கும். திருப்பப் புள்ளி (0, -4) ஆகும். பரவளையம் எக்ஸ் அச்சை வெட்டும் புள்ளிகள் மைனஸ் 2 மற்றும் 2, எனவே மூலங்கள் எக்ஸ் சமம் மைனஸ் 2, 2 ஆகும்."
        }

      ]
    }
  ]
};
