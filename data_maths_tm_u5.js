// 10-ஆம் வகுப்பு கணிதம் - அலகு 5: ஆயத்தொலை வடிவியல் (Coordinate Geometry)
// தமிழ்நாடு சமச்சீர் கல்வி வினா-விடை வழிகாட்டி (தமிழ் வழி)

const MATHS_TM_UNIT_5_DATA = {
  unitId: "math_tm_u5",
  unitName: "அலகு 5: ஆயத்தொலை வடிவியல்",
  subject: "கணிதம் (தமிழ் வழி)",
  syllabus: "தமிழ்நாடு அரசு சமச்சீர் கல்வி 10-ஆம் வகுப்பு கணிதம்",

  // முக்கிய சூத்திரங்கள்
  formulas: [
    { title: "முக்கோணத்தின் பரப்பளவு", rule: "பரப்பளவு = (1/2) |(x₁(y₂ - y₃) + x₂(y₃ - y₁) + x₃(y₁ - y₂))| ச.அலகுகள்" },
    { title: "ஒரே நேர்க்கோட்டிலமையும் புள்ளிகள்", rule: "A, B, C புள்ளிகள் ஒரே நேர்க்கோட்டில் அமைந்தால் முக்கோணம் ABC-ன் பரப்பளவு = 0" },
    { title: "நாற்கரத்தின் பரப்பளவு", rule: "பரப்பளவு = (1/2) |(x₁y₂ + x₂y₃ + x₃y₄ + x₄y₁) - (x₂y₁ + x₃y₂ + x₄y₃ + x₁y₄)| ச.அலகுகள்" },
    { title: "நேர்க்கோட்டின் சாய்வு (m)", rule: "சாய்வுக்கோணம் θ எனில் m = tan θ; இரு புள்ளிகள் தரப்படின் m = (y₂ - y₁) / (x₂ - x₁)" },
    { title: "ax + by + c = 0-ன் சாய்வு", rule: "m = -a / b = -(x-ன் கெழு) / (y-ன் கெழு)" },
    { title: "இணைக்கோடுகளுக்கான நிபந்தனை", rule: "இரு நேர்க்கோடுகள் இணையாக இருக்க அவற்றின் சாய்வுகள் சமம்: m₁ = m₂" },
    { title: "செங்குத்துக் கோடுகளுக்கான நிபந்தனை", rule: "இரு நேர்க்கோடுகள் செங்குத்தாக இருக்க அவற்றின் சாய்வுகளின் பெருக்கற்பலன் -1: m₁ · m₂ = -1" },
    { title: "சாய்வு - வெட்டுத்துண்டு சமன்பாடு", rule: "y = mx + c (m: சாய்வு, c: y-வெட்டுத்துண்டு)" },
    { title: "புள்ளி - சாய்வு சமன்பாடு", rule: "y - y₁ = m(x - x₁) (புள்ளி (x₁, y₁) மற்றும் சாய்வு m)" },
    { title: "இருபுள்ளி வடிவச் சமன்பாடு", rule: "(y - y₁) / (y₂ - y₁) = (x - x₁) / (x₂ - x₁)" },
    { title: "வெட்டுத்துண்டு வடிவச் சமன்பாடு", rule: "x/a + y/b = 1 (a: x-வெட்டுத்துண்டு, b: y-வெட்டுத்துண்டு)" }
  ],

  subSections: [
    {
      id: "sec_m_tm_5_1",
      title: "பகுதி 1: முக்கோணம், நாற்கரத்தின் பரப்பளவு & ஒரே நேர்க்கோட்டிலமை புள்ளிகள்",
      author: "அத்தியாயம் 5: ஆயத்தொலை வடிவியல்",
      questions: [
        {
          id: "m_tm_5_1_1",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examTag: "அரசுத் தேர்வு",
          q: "(0, 0), (a, 0), மற்றும் (0, b) ஆகியவற்றை முனைகளாகக் கொண்ட முக்கோணத்தின் பரப்பளவு யாது?",
          options: ["அ) ab", "ஆ) (1/2) ab", "இ) 2ab", "ஈ) (1/4) ab"],
          ans: "விடை: <b>ஆ) (1/2) ab</b> ச.அலகுகள்."
        },
        {
          id: "m_tm_5_1_2",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "A, B, C ஆகிய புள்ளிகள் ஒரே நேர்க்கோட்டில் அமைந்தால், முக்கோணம் ABC-ன் பரப்பளவு:",
          options: ["அ) 1", "ஆ) -1", "இ) 0", "ஈ) வரம்பற்றது"],
          ans: "விடை: <b>இ) 0</b> (ஒரே நேர்க்கோட்டில் அமையும் புள்ளிகளால் முக்கோணம் உருவாகாது, எனவே பரப்பளவு பூஜ்ஜியம்)."
        },
        {
          id: "m_tm_5_1_3",
          examYear: "2023",
          type: "2m",
          mark: "2 மதிப்பெண்",
          examTag: "அரசு பொதுத்தேர்வு 2023 (2M)",
          isImportant: true,
          q: "(-3, 5), (5, 6), மற்றும் (5, -2) ஆகிய புள்ளிகளை முனைகளாகக் கொண்ட முக்கோணத்தின் பரப்பளவைக் காண்க.",
          ans: "<div style=\"line-height:1.8;\"><b>தீர்வு:</b><br>A(x₁, y₁) = (-3, 5), B(x₂, y₂) = (5, 6), C(x₃, y₃) = (5, -2).<br>சூத்திரம்: பரப்பளவு = (1/2) |(x₁y₂ + x₂y₃ + x₃y₁) - (x₂y₁ + x₃y₂ + x₁y₃)|<br>• கீழ்நோக்கிய பெருக்கல் = (-3)(6) + (5)(-2) + (5)(5) = -18 - 10 + 25 = <b>-3</b><br>• மேல்நோக்கிய பெருக்கல் = (5)(5) + (5)(6) + (-3)(-2) = 25 + 30 + 6 = <b>61</b><br>பரப்பளவு = (1/2) |(-3) - (61)| = (1/2) |-64| = <b>32 சதுர அலகுகள்</b>.</div>"
        },
        {
          id: "m_tm_5_1_4",
          diagram: true,
          diagramCaption: "நாற்கரத்தின் தோராயப் படம் - கடிகார எதிர் எல்லை வரிசை (A → B → D → C)",
          diagramSvg: `<svg width="340" height="260" viewBox="0 0 340 260" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto; box-shadow:0 2px 8px rgba(0,0,0,0.06);">
  <defs>
    <pattern id="grid_u5_quad_tm" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" stroke-width="1"/>
    </pattern>
    <marker id="arrow_tm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
    </marker>
  </defs>
  <rect width="340" height="260" fill="url(#grid_u5_quad_tm)" rx="10" />
  <rect x="10" y="10" width="198" height="24" rx="12" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1"/>
  <text x="18" y="26" font-size="11" font-weight="700" fill="#0369a1">&#x1F4D0; எல்லை வரிசை: A&#x2192;B&#x2192;D&#x2192;C</text>
  <rect x="213" y="10" width="119" height="24" rx="12" fill="#dcfce7" stroke="#86efac" stroke-width="1"/>
  <text x="220" y="26" font-size="10.5" font-weight="700" fill="#15803d">பரப்பு = 35 ச.அலகுகள்</text>
  <line x1="15" y1="110" x2="325" y2="110" stroke="#64748b" stroke-width="1.8" />
  <polygon points="325,110 317,106 317,114" fill="#64748b" />
  <polygon points="15,110 23,106 23,114" fill="#64748b" />
  <text x="323" y="105" font-size="11" font-weight="800" fill="#475569">X</text>
  <text x="5" y="105" font-size="11" font-weight="800" fill="#475569">X'</text>
  <line x1="230" y1="245" x2="230" y2="25" stroke="#64748b" stroke-width="1.8" />
  <polygon points="230,25 226,33 234,33" fill="#64748b" />
  <polygon points="230,245 226,237 234,237" fill="#64748b" />
  <text x="236" y="36" font-size="11" font-weight="800" fill="#475569">Y</text>
  <text x="236" y="252" font-size="11" font-weight="800" fill="#475569">Y'</text>
  <text x="218" y="124" font-size="10" font-weight="700" fill="#94a3b8">O(0,0)</text>
  <polygon points="68,150 86,190 248,170 266,70" fill="rgba(2, 132, 199, 0.15)" stroke="#0284c7" stroke-width="2.5" />
  <path d="M 68 150 L 78 172" stroke="#0284c7" stroke-width="2" marker-end="url(#arrow_tm)" fill="none" />
  <path d="M 86 190 L 175 179" stroke="#0284c7" stroke-width="2" marker-end="url(#arrow_tm)" fill="none" />
  <path d="M 248 170 L 258 115" stroke="#0284c7" stroke-width="2" marker-end="url(#arrow_tm)" fill="none" />
  <path d="M 266 70 L 157 114" stroke="#0284c7" stroke-width="2" marker-end="url(#arrow_tm)" fill="none" />
  <circle cx="68" cy="150" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5" />
  <text x="12" y="148" font-size="11.5" font-weight="800" fill="#b91c1c">A(-9, -2)</text>
  <circle cx="86" cy="190" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5" />
  <text x="28" y="212" font-size="11.5" font-weight="800" fill="#b45309">B(-8, -4)</text>
  <circle cx="248" cy="170" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.5" />
  <text x="256" y="185" font-size="11.5" font-weight="800" fill="#047857">D(1, -3)</text>
  <circle cx="266" cy="70" r="5" fill="#8b5cf6" stroke="#ffffff" stroke-width="1.5" />
  <text x="272" y="65" font-size="11.5" font-weight="800" fill="#6d28d9">C(2, 2)</text>
  <path d="M 155 130 A 20 20 0 1 0 180 145" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#arrow_tm)" />
  <text x="145" y="158" font-size="10" font-weight="700" fill="#b45309">&#x21BA; கடிகார எதிர் வரிசை</text>
</svg>`,
          examYear: "2024, 2022",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examTag: "அரசு பொதுத்தேர்வு (5M)",
          isImportant: true,
          q: "A(-9, -2), B(-8, -4), C(2, 2), மற்றும் D(1, -3) ஆகிய புள்ளிகளை முனைகளாகக் கொண்ட நாற்கரத்தின் பரப்பளவைக் காண்க.",
          blackboard: {"title":"கற்பித்தல் முறை • நாற்கரத்தின் பரப்பளவு (35 ச.அலகுகள்)","engTitle":"Teaching Mode • Area of a Quadrilateral (35 sq. units)","steps":[{"audioScriptTa":"படி 1: அறிமுகம். அன்பு மாணவர்களே, இன்று நான்கு முனைகளின் ஆயத்தொலைவுகள் கொடுக்கப்பட்டால் நாற்கரத்தின் பரப்பளவை எவ்வாறு காண்பது என்பதைக் கற்கப் போகிறோம். வினாவைக் கவனியுங்கள்: A மைனஸ் 9, மைனஸ் 2; B மைனஸ் 8, மைனஸ் 4; C 2, 2; D 1, மைனஸ் 3. இந்த 4 புள்ளிகளை இணைத்து உருவாகும் நாற்கரத்தின் பரப்பளவைக் காண வேண்டும்.","stepNum":1,"badge":"📌 படி 1: அறிமுகம் – வினாவைப் புரிந்து கொள்ளுதல்","chalkHtml":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:10px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:6px;\"\u003e👩‍🏫 ஆசிரியர் விளக்கம் (Teaching Mode):\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:14px; line-height:1.7;\"\u003e\"அன்பு மாணவர்களே, இன்று நான்கு முனைகளின் ஆயத்தொலைவுகள் கொடுக்கப்பட்டால் ஒரு நாற்கரத்தின் பரப்பளவை எவ்வாறு காண்பது என்பதைக் கற்கப் போகிறோம்.\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:14px; line-height:1.7; margin-top:4px;\"\u003eகொடுக்கப்பட்ட நான்கு புள்ளிகளைக் கவனியுங்கள்:\u003c/div\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eA(−9, −2)\u003c/b\u003e \u0026nbsp;|\u0026nbsp; \u003cb\u003eB(−8, −4)\u003c/b\u003e \u0026nbsp;|\u0026nbsp; \u003cb\u003eC(2, 2)\u003c/b\u003e \u0026nbsp;|\u0026nbsp; \u003cb\u003eD(1, −3)\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:8px; color:#bbf7d0; font-size:13.5px;\"\u003e💡 மாணவர்களே, இந்த 4 புள்ளிகளை இணைத்து உருவாகும் நாற்கரத்தின் பரப்பளவை நாம் கண்டறிய வேண்டும்.\"\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 1: Introduction. Dear students, today we are going to learn how to find the area of a quadrilateral when its four vertices are given in coordinate form. Look at the question carefully: A minus 9, minus 2; B minus 8, minus 4; C 2, 2; D 1, minus 3. We have to find the area enclosed by joining these four points.","chalkHtmlEn":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:10px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:6px;\"\u003e👩‍🏫 Teacher Explains (Teaching Mode):\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:14px; line-height:1.7;\"\u003e\"Dear students, today we are going to learn how to find the area of a quadrilateral when its four vertices are given in coordinate form.\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:14px; line-height:1.7; margin-top:4px;\"\u003eLook at the question carefully. Find the area of the quadrilateral whose vertices are:\u003c/div\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eA(−9, −2)\u003c/b\u003e \u0026nbsp;|\u0026nbsp; \u003cb\u003eB(−8, −4)\u003c/b\u003e \u0026nbsp;|\u0026nbsp; \u003cb\u003eC(2, 2)\u003c/b\u003e \u0026nbsp;|\u0026nbsp; \u003cb\u003eD(1, −3)\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:8px; color:#bbf7d0; font-size:13.5px;\"\u003e💡 Students, we are given four points. We have to find the area enclosed by joining these four points.\"\u003c/div\u003e\u003c/div\u003e","badgeEn":"📌 Step 1: Introduction – Understand the Question"},{"audioScriptTa":"படி 2: எந்தச் சூத்திரம் பயன்படுத்த வேண்டும்? மாணவர்களே, நாற்கரத்தின் நான்கு முனைகளின் ஆயத்தொலைவுகள் கொடுக்கப்பட்டால் நாம் ஷூலேஸ் சூத்திரத்தைப் பயன்படுத்துகிறோம். ஏன் இந்தச் சூத்திரத்தைப் பயன்படுத்துகிறோம்? ஏனெனில் நாற்கரத்தைத் தனித்தனி முக்கோணங்களாகப் பிரிக்காமல் ஆயத்தொலைவுகளிலிருந்து நேரடியாகப் பரப்பளவைக் கணக்கிட இது உதவுகிறது. மூன்று முக்கிய விதிகளை நினைவில் கொள்ளுங்கள்: 1, முதல் திசையில் குறுக்குப் பெருக்கல் செய்யவும். 2, எதிர் திசையில் குறுக்குப் பெருக்கல் செய்யவும். 3, இரண்டையும் கழித்து, மட்டு மதிப்பு எடுத்து 2-ஆல் வகுக்கவும்.","stepNum":2,"badge":"📐 படி 2: எந்தச் சூத்திரம் பயன்படுத்த வேண்டும்?","chalkHtml":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:10px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:6px;\"\u003e👩‍🏫 ஆசிரியர் விளக்கம்:\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:14px; line-height:1.7;\"\u003e\"மாணவர்களே, நாற்கரத்தின் 4 முனைகளின் ஆயத்தொலைவுகள் கொடுக்கப்பட்டால் நாம் \u003cb\u003eஷூலேஸ் சூத்திரத்தை (Shoelace Formula / ஆயத்தொலைவுப் பரப்பளவு சூத்திரம்)\u003c/b\u003e பயன்படுத்துகிறோம்.\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"color:#7dd3fc; font-weight:700; margin-top:6px;\"\u003eஏன் இந்தச் சூத்திரத்தைப் பயன்படுத்துகிறோம்?\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px; line-height:1.65;\"\u003eஏனெனில் நாற்கரத்தைத் தனித்தனி முக்கோணங்களாகப் பிரிக்காமல், ஆயத்தொலைவுகளிலிருந்து நேரடியாகப் பரப்பளவைக் கணக்கிட இது உதவுகிறது.\"\u003c/div\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\" style=\"color:#fde047;\"\u003e\u003cb\u003eசூத்திரம்:\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:14.5px; margin:4px 0;\"\u003eபரப்பளவு = ½ | (x₁y₂ + x₂y₃ + x₃y₄ + x₄y₁) − (y₁x₂ + y₂x₃ + y₃x₄ + y₄x₁) |\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:8px; color:#ffffff;\"\u003e\u003cb\u003eமாணவர்களே, 3 முக்கிய விதிகளை நினைவில் கொள்ளுங்கள்:\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px;\"\u003e1. முதல் திசையில் குறுக்குப் பெருக்கல் செய்யவும்.\u003cbr\u003e2. எதிர் திசையில் குறுக்குப் பெருக்கல் செய்யவும்.\u003cbr\u003e3. இரண்டு கூடுதல்களையும் கழித்து, மட்டு மதிப்பு எடுத்து 2-ஆல் வகுக்கவும்.\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 2: Which formula should we use? Students, when the coordinates of four vertices of a quadrilateral are given, we can use the Shoelace Formula, also called the Coordinate Geometry Area Formula. Why do we use this formula? Because it helps us calculate the area directly from the coordinates of the vertices. We do not need to divide the quadrilateral into separate triangles. Remember three important things: 1, Multiply diagonally in the first direction. 2, Multiply diagonally in the opposite direction. 3, Subtract the two sums, take the absolute value and divide by 2.","chalkHtmlEn":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:10px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:6px;\"\u003e👩‍🏫 Teacher Explains:\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:14px; line-height:1.7;\"\u003e\"Students, when the coordinates of four vertices of a quadrilateral are given, we can use the \u003cb\u003eShoelace Formula\u003c/b\u003e, also called the \u003cb\u003eCoordinate Geometry Area Formula\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"color:#7dd3fc; font-weight:700; margin-top:6px;\"\u003eWhy do we use this formula?\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px; line-height:1.65;\"\u003eBecause it helps us calculate the area directly from the coordinates of the vertices. We do not need to divide the quadrilateral into separate triangles.\"\u003c/div\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\" style=\"color:#fde047;\"\u003e\u003cb\u003eThe formula is:\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:14.5px; margin:4px 0;\"\u003eArea = ½ | (x₁y₂ + x₂y₃ + x₃y₄ + x₄y₁) − (y₁x₂ + y₂x₃ + y₃x₄ + y₄x₁) |\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:8px; color:#ffffff;\"\u003e\u003cb\u003eStudents, remember three important things:\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px;\"\u003e1. Multiply diagonally in the first direction.\u003cbr\u003e2. Multiply diagonally in the opposite direction.\u003cbr\u003e3. Subtract the two sums, take the absolute value and divide by 2.\u003c/div\u003e\u003c/div\u003e","badgeEn":"📐 Step 2: Which Formula Should We Use?"},{"audioScriptTa":"படி 3: முனைகளைச் சரியான வரிசையில் அமைத்தல். மாணவர்களே, மிக முக்கியமான ஒரு குறிப்பு! நாற்கரத்தின் எல்லை வழியாக வரும் வரிசையில் நான்கு முனைகளையும் அமைக்க வேண்டும். கொடுக்கப்பட்ட A, B, C, D வரிசையிலேயே இணைத்தால் பக்கங்கள் ஒன்றையொன்று வெட்டும். நமக்கு வெட்டும் வடிவம் வேண்டாம், உண்மையான நாற்கரம் வேண்டும்! எனவே முனைகளை A, B, D, C என வரிசைப்படுத்துகிறோம்: A மைனஸ் 9, மைனஸ் 2; B மைனஸ் 8, மைனஸ் 4; D 1, மைனஸ் 3; C 2, 2.","stepNum":3,"badge":"🧭 படி 3: முனைகளைச் சரியான வரிசையில் அமைத்தல் (A → B → D → C)","chalkHtml":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:8px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:4px;\"\u003e👩‍🏫 ஆசிரியர் விளக்கம்:\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px; line-height:1.65;\"\u003e\"மாணவர்களே, மிக முக்கியமான ஒரு குறிப்பு! நாற்கரத்தின் எல்லை வழியாக வரும் வரிசையில் நாம் நான்கு முனைகளையும் அமைக்க வேண்டும்.\u003cbr\u003e• கொடுக்கப்பட்ட வரிசை \u003cb\u003eA, B, C, D\u003c/b\u003e. ஆனால் இதே வரிசையில் இணைத்தால் பக்கங்கள் ஒன்றையொன்று குறுக்காக வெட்டும் (தவறான 12.5 ச.அலகுகள் வரும்).\u003cbr\u003e• நமக்கு வெட்டும் வடிவம் வேண்டாம், சரியான நாற்கரம் வேண்டும்! எனவே \u003cb\u003eA → B → D → C\u003c/b\u003e என எல்லை வரிசையில் அமைக்கிறோம்.\"\u003c/div\u003e\u003c/div\u003e\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"340\" height=\"175\" viewBox=\"0 0 340 175\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003crect x=\"6\" y=\"8\" width=\"160\" height=\"159\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.5\"/\u003e\u003ctext x=\"86\" y=\"24\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#b91c1c\"\u003e❌ குறுக்கு: A → B → C → D\u003c/text\u003e\u003cpolygon points=\"24,86 40,126 144,48 124,116\" fill=\"rgba(220,38,38,0.12)\" stroke=\"#dc2626\" stroke-width=\"2.2\"/\u003e\u003ccircle cx=\"24\" cy=\"86\" r=\"3.5\" fill=\"#b91c1c\"/\u003e\u003ctext x=\"12\" y=\"82\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eA\u003c/text\u003e\u003ccircle cx=\"40\" cy=\"126\" r=\"3.5\" fill=\"#b91c1c\"/\u003e\u003ctext x=\"34\" y=\"139\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eB\u003c/text\u003e\u003ccircle cx=\"144\" cy=\"48\" r=\"3.5\" fill=\"#b91c1c\"/\u003e\u003ctext x=\"148\" y=\"47\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eC\u003c/text\u003e\u003ccircle cx=\"124\" cy=\"116\" r=\"3.5\" fill=\"#b91c1c\"/\u003e\u003ctext x=\"129\" y=\"124\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eD\u003c/text\u003e\u003ctext x=\"86\" y=\"157\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#dc2626\"\u003eதவறு: 12.5 ச.அலகுகள்!\u003c/text\u003e\u003crect x=\"174\" y=\"8\" width=\"160\" height=\"159\" rx=\"8\" fill=\"#f0fdf4\" stroke=\"#86efac\" stroke-width=\"1.5\"/\u003e\u003ctext x=\"254\" y=\"24\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#15803d\"\u003e✅ எல்லை: A → B → D → C\u003c/text\u003e\u003cpolygon points=\"192,86 208,126 292,116 312,48\" fill=\"rgba(22,163,74,0.16)\" stroke=\"#16a34a\" stroke-width=\"2.4\"/\u003e\u003ccircle cx=\"192\" cy=\"86\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"180\" y=\"82\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u003c/text\u003e\u003ccircle cx=\"208\" cy=\"126\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"202\" y=\"139\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eB\u003c/text\u003e\u003ccircle cx=\"292\" cy=\"116\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"298\" y=\"124\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eD\u003c/text\u003e\u003ccircle cx=\"312\" cy=\"48\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"316\" y=\"47\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eC\u003c/text\u003e\u003ctext x=\"254\" y=\"157\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#15803d\"\u003eசரி: 35 ச.அலகுகள்!\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003e✅ \u003cb\u003eசரியான எல்லை வரிசை:\u003c/b\u003e A(−9, −2) → B(−8, −4) → D(1, −3) → C(2, 2)\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 3: Arrange the vertices in the correct order. Now, students, one important point! We must arrange the four vertices in the order in which they appear around the boundary of the quadrilateral. The given order is A, B, C, D. But if we connect them in this order, the sides cross each other. We do not want a crossed shape. We want the actual quadrilateral. So we arrange the vertices as A, B, D, C: A minus 9, minus 2; B minus 8, minus 4; D 1, minus 3; and C 2, 2. Now the points follow the boundary.","chalkHtmlEn":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:8px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:4px;\"\u003e👩‍🏫 Teacher Explains:\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px; line-height:1.65;\"\u003e\"Now, students, one important point! We must arrange the four vertices in the order in which they appear around the boundary of the quadrilateral.\u003cbr\u003e• The given order is \u003cb\u003eA, B, C, D\u003c/b\u003e. But if we connect them in this order, the sides cross each other (giving the wrong 12.5 sq. units). We do not want a crossed shape. We want the actual quadrilateral!\u003cbr\u003e• So, we arrange the vertices as \u003cb\u003eA, B, D, C\u003c/b\u003e. Now the points follow the boundary.\"\u003c/div\u003e\u003c/div\u003e\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"340\" height=\"175\" viewBox=\"0 0 340 175\" style=\"background:#ffffff; border:2px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003crect x=\"6\" y=\"8\" width=\"160\" height=\"159\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.5\"/\u003e\u003ctext x=\"86\" y=\"24\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003e❌ Crossed: A → B → C → D\u003c/text\u003e\u003cpolygon points=\"24,86 40,126 144,48 124,116\" fill=\"rgba(220,38,38,0.12)\" stroke=\"#dc2626\" stroke-width=\"2.2\"/\u003e\u003ccircle cx=\"24\" cy=\"86\" r=\"3.5\" fill=\"#b91c1c\"/\u003e\u003ctext x=\"12\" y=\"82\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eA\u003c/text\u003e\u003ccircle cx=\"40\" cy=\"126\" r=\"3.5\" fill=\"#b91c1c\"/\u003e\u003ctext x=\"34\" y=\"139\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eB\u003c/text\u003e\u003ccircle cx=\"144\" cy=\"48\" r=\"3.5\" fill=\"#b91c1c\"/\u003e\u003ctext x=\"148\" y=\"47\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eC\u003c/text\u003e\u003ccircle cx=\"124\" cy=\"116\" r=\"3.5\" fill=\"#b91c1c\"/\u003e\u003ctext x=\"129\" y=\"124\" font-size=\"10.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eD\u003c/text\u003e\u003ctext x=\"86\" y=\"157\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\"\u003eWrong: 12.5 sq. units!\u003c/text\u003e\u003crect x=\"174\" y=\"8\" width=\"160\" height=\"159\" rx=\"8\" fill=\"#f0fdf4\" stroke=\"#86efac\" stroke-width=\"1.5\"/\u003e\u003ctext x=\"254\" y=\"24\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003e✅ Boundary: A → B → D → C\u003c/text\u003e\u003cpolygon points=\"192,86 208,126 292,116 312,48\" fill=\"rgba(22,163,74,0.16)\" stroke=\"#16a34a\" stroke-width=\"2.4\"/\u003e\u003ccircle cx=\"192\" cy=\"86\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"180\" y=\"82\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eA\u003c/text\u003e\u003ccircle cx=\"208\" cy=\"126\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"202\" y=\"139\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eB\u003c/text\u003e\u003ccircle cx=\"292\" cy=\"116\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"298\" y=\"124\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eD\u003c/text\u003e\u003ccircle cx=\"312\" cy=\"48\" r=\"3.5\" fill=\"#15803d\"/\u003e\u003ctext x=\"316\" y=\"47\" font-size=\"10.5\" font-weight=\"800\" fill=\"#15803d\"\u003eC\u003c/text\u003e\u003ctext x=\"254\" y=\"157\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#15803d\"\u003eCorrect: 35 sq. units!\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003e✅ \u003cb\u003eBoundary Order:\u003c/b\u003e A(−9, −2) → B(−8, −4) → D(1, −3) → C(2, 2)\u003c/div\u003e\u003c/div\u003e","badgeEn":"🧭 Step 3: Arrange the Vertices in the Correct Order (A → B → D → C)"},{"audioScriptTa":"படி 4: படிநிலை கணக்கீடு. A, B, D, C ஆயத்தொலைவுகளை அட்டவணையில் எழுதிச் சூத்திரத்துடன் ஒப்பிடுவோம். முதலில் பெருக்கல் கூடுதல் 1: மைனஸ் 9 பெருக்கல் மைனஸ் 4 கூட்டல் மைனஸ் 8 பெருக்கல் மைனஸ் 3 கூட்டல் 1 பெருக்கல் 2 கூட்டல் 2 பெருக்கல் மைனஸ் 2. மைனஸ் பெருக்கல் மைனஸ் பிளஸ் ஆகும்! எனவே 36 கூட்டல் 24 கூட்டல் 2 கழித்தல் 4 சமம் 58. அருமை மாணவர்களே! இப்போது பெருக்கல் கூடுதல் 2: மைனஸ் 2 பெருக்கல் மைனஸ் 8 கூட்டல் மைனஸ் 4 பெருக்கல் 1 கூட்டல் மைனஸ் 3 பெருக்கல் 2 கூட்டல் 2 பெருக்கல் மைனஸ் 9 சமம் 16 கழித்தல் 4 கழித்தல் 6 கழித்தல் 18 சமம் மைனஸ் 12.","stepNum":4,"badge":"📋 படி 4: படிநிலை கணக்கீடு (அட்டவணை, S₁ \u0026 S₂)","chalkHtml":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:10px 14px; margin-bottom:8px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:4px;\"\u003e👩‍🏫 ஆசிரியர் விளக்கம்:\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px;\"\u003e\"இப்போது ஆயத்தொலைவுகளை அட்டவணையில் எழுதி, நம் சூத்திரத்துடன் ஒப்பிட்டு \u003cb\u003eS₁\u003c/b\u003e மற்றும் \u003cb\u003eS₂\u003c/b\u003e கணக்கிடுவோம்.\"\u003c/div\u003e\u003c/div\u003e\u003ctable style=\"width:100%; max-width:260px; margin:8px auto; border-collapse:collapse; text-align:center; font-size:13.5px; background:rgba(15,23,42,0.55); border:1px solid #38bdf8;\"\u003e\u003ctr style=\"background:#0369a1; color:#ffffff;\"\u003e\u003cth style=\"padding:4px 8px; border:1px solid #38bdf8;\"\u003eபுள்ளி\u003c/th\u003e\u003cth style=\"padding:4px 8px; border:1px solid #38bdf8;\"\u003ex\u003c/th\u003e\u003cth style=\"padding:4px 8px; border:1px solid #38bdf8;\"\u003ey\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e\u003cb\u003eA\u003c/b\u003e\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−9\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−2\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e\u003cb\u003eB\u003c/b\u003e\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−8\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−4\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e\u003cb\u003eD\u003c/b\u003e\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e1\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−3\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e\u003cb\u003eC\u003c/b\u003e\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e2\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e2\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"118\" viewBox=\"0 0 320 118\" style=\"background:#ffffff; border:2px solid #38bdf8; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"16\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0369a1\"\u003eபெருக்கல் கூடுதல் 1 (S₁): கீழ்நோக்கிய மூலைவிட்டம்\u003c/text\u003e\u003ctext x=\"48\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eA\u003c/text\u003e\u003ctext x=\"104\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eB\u003c/text\u003e\u003ctext x=\"160\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eD\u003c/text\u003e\u003ctext x=\"216\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eC\u003c/text\u003e\u003ctext x=\"272\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eA\u003c/text\u003e\u003ctext x=\"48\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-9\u003c/text\u003e\u003ctext x=\"104\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-8\u003c/text\u003e\u003ctext x=\"160\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e1\u003c/text\u003e\u003ctext x=\"216\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e2\u003c/text\u003e\u003ctext x=\"272\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-9\u003c/text\u003e\u003ctext x=\"48\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-2\u003c/text\u003e\u003ctext x=\"104\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-4\u003c/text\u003e\u003ctext x=\"160\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-3\u003c/text\u003e\u003ctext x=\"216\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e2\u003c/text\u003e\u003ctext x=\"272\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-2\u003c/text\u003e\u003cline x1=\"56\" y1=\"54\" x2=\"96\" y2=\"78\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"97,79 90,78 94,72\" fill=\"#0284c7\"/\u003e\u003cline x1=\"112\" y1=\"54\" x2=\"152\" y2=\"78\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"153,79 146,78 150,72\" fill=\"#0284c7\"/\u003e\u003cline x1=\"168\" y1=\"54\" x2=\"208\" y2=\"78\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"209,79 202,78 206,72\" fill=\"#0284c7\"/\u003e\u003cline x1=\"224\" y1=\"54\" x2=\"264\" y2=\"78\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"265,79 258,78 262,72\" fill=\"#0284c7\"/\u003e\u003ctext x=\"160\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0369a1\"\u003e36 + 24 + 2 - 4 = 58\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eபெருக்கல் கூடுதல் 1 (S₁)\u003c/b\u003e = (−9)(−4) + (−8)(−3) + (1)(2) + (2)(−2)\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13px; color:#bbf7d0;\"\u003e💡 மைனஸ் × மைனஸ் = பிளஸ்! எனவே = 36 + 24 + 2 − 4 = \u003cb style=\"color:#fde047;\"\u003e58\u003c/b\u003e (S₁ = 58). அருமை!\u003c/div\u003e\u003c/div\u003e\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"118\" viewBox=\"0 0 320 118\" style=\"background:#ffffff; border:2px solid #f59e0b; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"16\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b45309\"\u003eபெருக்கல் கூடுதல் 2 (S₂): மேல்நோக்கிய மூலைவிட்டம்\u003c/text\u003e\u003ctext x=\"48\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eA\u003c/text\u003e\u003ctext x=\"104\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eB\u003c/text\u003e\u003ctext x=\"160\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eD\u003c/text\u003e\u003ctext x=\"216\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eC\u003c/text\u003e\u003ctext x=\"272\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eA\u003c/text\u003e\u003ctext x=\"48\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-9\u003c/text\u003e\u003ctext x=\"104\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-8\u003c/text\u003e\u003ctext x=\"160\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e1\u003c/text\u003e\u003ctext x=\"216\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e2\u003c/text\u003e\u003ctext x=\"272\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-9\u003c/text\u003e\u003ctext x=\"48\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-2\u003c/text\u003e\u003ctext x=\"104\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-4\u003c/text\u003e\u003ctext x=\"160\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-3\u003c/text\u003e\u003ctext x=\"216\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e2\u003c/text\u003e\u003ctext x=\"272\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-2\u003c/text\u003e\u003cline x1=\"56\" y1=\"78\" x2=\"96\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"97,53 90,54 94,60\" fill=\"#ea580c\"/\u003e\u003cline x1=\"112\" y1=\"78\" x2=\"152\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"153,53 146,54 150,60\" fill=\"#ea580c\"/\u003e\u003cline x1=\"168\" y1=\"78\" x2=\"208\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"209,53 202,54 206,60\" fill=\"#ea580c\"/\u003e\u003cline x1=\"224\" y1=\"78\" x2=\"264\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"265,53 258,54 262,60\" fill=\"#ea580c\"/\u003e\u003ctext x=\"160\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b45309\"\u003e16 - 4 - 6 - 18 = -12\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eபெருக்கல் கூடுதல் 2 (S₂)\u003c/b\u003e = (−2)(−8) + (−4)(1) + (−3)(2) + (2)(−9)\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e= 16 − 4 − 6 − 18 = \u003cb style=\"color:#fde047;\"\u003e−12\u003c/b\u003e (S₂ = −12)\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 4: Step-by-step calculation. Let us write the coordinates A, B, D, C in a table and compare with our formula. First, calculate Product Sum 1: minus 9 into minus 4 plus minus 8 into minus 3 plus 1 into 2 plus 2 into minus 2. Minus multiplied by minus gives plus! So 36 plus 24 plus 2 minus 4 equals 58. Very good, students! Now let us calculate Product Sum 2: minus 2 into minus 8 plus minus 4 into 1 plus minus 3 into 2 plus 2 into minus 9 equals 16 minus 4 minus 6 minus 18 equals minus 12.","chalkHtmlEn":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:10px 14px; margin-bottom:8px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:4px;\"\u003e👩‍🏫 Teacher Explains:\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px;\"\u003e\"Let us write the coordinates in a table and compare these values with our formula. First, calculate Product Sum 1, then Product Sum 2.\"\u003c/div\u003e\u003c/div\u003e\u003ctable style=\"width:100%; max-width:260px; margin:8px auto; border-collapse:collapse; text-align:center; font-size:13.5px; background:rgba(15,23,42,0.55); border:1px solid #38bdf8;\"\u003e\u003ctr style=\"background:#0369a1; color:#ffffff;\"\u003e\u003cth style=\"padding:4px 8px; border:1px solid #38bdf8;\"\u003ePoint\u003c/th\u003e\u003cth style=\"padding:4px 8px; border:1px solid #38bdf8;\"\u003ex\u003c/th\u003e\u003cth style=\"padding:4px 8px; border:1px solid #38bdf8;\"\u003ey\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e\u003cb\u003eA\u003c/b\u003e\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−9\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−2\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e\u003cb\u003eB\u003c/b\u003e\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−8\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−4\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e\u003cb\u003eD\u003c/b\u003e\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e1\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e−3\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e\u003cb\u003eC\u003c/b\u003e\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e2\u003c/td\u003e\u003ctd style=\"padding:3px 8px; border:1px solid #334155;\"\u003e2\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"118\" viewBox=\"0 0 320 118\" style=\"background:#ffffff; border:2px solid #38bdf8; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"16\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0369a1\"\u003eShoelace Product Sum 1 (S₁): Downward Diagonals\u003c/text\u003e\u003ctext x=\"48\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eA\u003c/text\u003e\u003ctext x=\"104\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eB\u003c/text\u003e\u003ctext x=\"160\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eD\u003c/text\u003e\u003ctext x=\"216\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eC\u003c/text\u003e\u003ctext x=\"272\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eA\u003c/text\u003e\u003ctext x=\"48\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-9\u003c/text\u003e\u003ctext x=\"104\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-8\u003c/text\u003e\u003ctext x=\"160\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e1\u003c/text\u003e\u003ctext x=\"216\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e2\u003c/text\u003e\u003ctext x=\"272\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-9\u003c/text\u003e\u003ctext x=\"48\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-2\u003c/text\u003e\u003ctext x=\"104\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-4\u003c/text\u003e\u003ctext x=\"160\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-3\u003c/text\u003e\u003ctext x=\"216\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e2\u003c/text\u003e\u003ctext x=\"272\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-2\u003c/text\u003e\u003cline x1=\"56\" y1=\"54\" x2=\"96\" y2=\"78\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"97,79 90,78 94,72\" fill=\"#0284c7\"/\u003e\u003cline x1=\"112\" y1=\"54\" x2=\"152\" y2=\"78\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"153,79 146,78 150,72\" fill=\"#0284c7\"/\u003e\u003cline x1=\"168\" y1=\"54\" x2=\"208\" y2=\"78\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"209,79 202,78 206,72\" fill=\"#0284c7\"/\u003e\u003cline x1=\"224\" y1=\"54\" x2=\"264\" y2=\"78\" stroke=\"#0284c7\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"265,79 258,78 262,72\" fill=\"#0284c7\"/\u003e\u003ctext x=\"160\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0369a1\"\u003e36 + 24 + 2 - 4 = 58\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eProduct Sum 1 (S₁)\u003c/b\u003e = (−9)(−4) + (−8)(−3) + (1)(2) + (2)(−2)\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13px; color:#bbf7d0;\"\u003e💡 Minus multiplied by minus gives plus! So = 36 + 24 + 2 − 4 = \u003cb style=\"color:#fde047;\"\u003e58\u003c/b\u003e. Very good, students!\u003c/div\u003e\u003c/div\u003e\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"320\" height=\"118\" viewBox=\"0 0 320 118\" style=\"background:#ffffff; border:2px solid #f59e0b; border-radius:10px; max-width:100%; height:auto;\"\u003e\u003ctext x=\"160\" y=\"16\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b45309\"\u003eShoelace Product Sum 2 (S₂): Upward Diagonals\u003c/text\u003e\u003ctext x=\"48\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eA\u003c/text\u003e\u003ctext x=\"104\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eB\u003c/text\u003e\u003ctext x=\"160\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eD\u003c/text\u003e\u003ctext x=\"216\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eC\u003c/text\u003e\u003ctext x=\"272\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#64748b\"\u003eA\u003c/text\u003e\u003ctext x=\"48\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-9\u003c/text\u003e\u003ctext x=\"104\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-8\u003c/text\u003e\u003ctext x=\"160\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e1\u003c/text\u003e\u003ctext x=\"216\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e2\u003c/text\u003e\u003ctext x=\"272\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-9\u003c/text\u003e\u003ctext x=\"48\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-2\u003c/text\u003e\u003ctext x=\"104\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-4\u003c/text\u003e\u003ctext x=\"160\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-3\u003c/text\u003e\u003ctext x=\"216\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e2\u003c/text\u003e\u003ctext x=\"272\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#1e293b\"\u003e-2\u003c/text\u003e\u003cline x1=\"56\" y1=\"78\" x2=\"96\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"97,53 90,54 94,60\" fill=\"#ea580c\"/\u003e\u003cline x1=\"112\" y1=\"78\" x2=\"152\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"153,53 146,54 150,60\" fill=\"#ea580c\"/\u003e\u003cline x1=\"168\" y1=\"78\" x2=\"208\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"209,53 202,54 206,60\" fill=\"#ea580c\"/\u003e\u003cline x1=\"224\" y1=\"78\" x2=\"264\" y2=\"54\" stroke=\"#ea580c\" stroke-width=\"2.2\"/\u003e\u003cpolygon points=\"265,53 258,54 262,60\" fill=\"#ea580c\"/\u003e\u003ctext x=\"160\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#b45309\"\u003e16 - 4 - 6 - 18 = -12\u003c/text\u003e\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-yellow\"\u003e\u003cdiv class=\"bb-line\"\u003e• \u003cb\u003eProduct Sum 2 (S₂)\u003c/b\u003e = (−2)(−8) + (−4)(1) + (−3)(2) + (2)(−9)\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e= 16 − 4 − 6 − 18 = \u003cb style=\"color:#fde047;\"\u003e−12\u003c/b\u003e\u003c/div\u003e\u003c/div\u003e","badgeEn":"📋 Step 4: Step-by-Step Calculation (Table, S₁ \u0026 S₂)"},{"audioScriptTa":"படி 5: இறுதி கணக்கீடு. மாணவர்களே, நாம் இரண்டு பெருக்கல் கூடுதல்களையும் கணக்கிட்டு விட்டோம். பெருக்கல் கூடுதல் 1 சமம் 58. பெருக்கல் கூடுதல் 2 சமம் மைனஸ் 12. இப்போது சூத்திரத்தில் பிரதியிடுவோம்: பரப்பளவு சமம் அரை பெருக்கல் மட்டு 58 கழித்தல் மைனஸ் 12. ஒரு எதிர்மறை எண்ணைக் கழிக்கும்போது என்ன நடக்கும்? அது கூட்டலாக மாறும்! எனவே அரை பெருக்கல் 58 கூட்டல் 12 சமம் 70 கீழ் 2 சமம் 35 சதுர அலகுகள். மிக அருமை மாணவர்களே!","stepNum":5,"badge":"⭐ படி 5: இறுதி கணக்கீடு \u0026 வரைபடம் (35 ச.அலகுகள்)","chalkHtml":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:8px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:4px;\"\u003e👩‍🏫 ஆசிரியர் விளக்கம்:\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px; line-height:1.65;\"\u003e\"மாணவர்களே, நாம் இரண்டு பெருக்கல் கூடுதல்களையும் கண்டுபிடித்துவிட்டோம்:\u003cbr\u003e\u003cb\u003eS₁ = 58\u003c/b\u003e மற்றும் \u003cb\u003eS₂ = −12\u003c/b\u003e. இப்போது சூத்திரத்தில் பிரதியிடுவோம்.\u003cbr\u003e\u003cspan style=\"color:#fde047;\"\u003e\u003cb\u003eஒரு எதிர்மறை எண்ணைக் கழிக்கும்போது என்ன நடக்கும்? அது கூட்டலாக மாறும்!\u003c/b\u003e\u003c/span\u003e\"\u003c/div\u003e\u003c/div\u003e\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"340\" height=\"260\" viewBox=\"0 0 340 260\" style=\"background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto; box-shadow:0 2px 8px rgba(0,0,0,0.06);\"\u003e\n  \u003cdefs\u003e\n    \u003cpattern id=\"grid_u5_quad_tm\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"\u003e\n      \u003cpath d=\"M 20 0 L 0 0 0 20\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/\u003e\n    \u003c/pattern\u003e\n    \u003cmarker id=\"arrow_tm\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"\u003e\n      \u003cpath d=\"M 0 1.5 L 8 5 L 0 8.5 z\" fill=\"#0284c7\" /\u003e\n    \u003c/marker\u003e\n  \u003c/defs\u003e\n  \u003crect width=\"340\" height=\"260\" fill=\"url(#grid_u5_quad_tm)\" rx=\"10\" /\u003e\n  \u003crect x=\"10\" y=\"10\" width=\"198\" height=\"24\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#38bdf8\" stroke-width=\"1\"/\u003e\n  \u003ctext x=\"18\" y=\"26\" font-size=\"11\" font-weight=\"700\" fill=\"#0369a1\"\u003e\u0026#x1F4D0; எல்லை வரிசை: A\u0026#x2192;B\u0026#x2192;D\u0026#x2192;C\u003c/text\u003e\n  \u003crect x=\"213\" y=\"10\" width=\"119\" height=\"24\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#86efac\" stroke-width=\"1\"/\u003e\n  \u003ctext x=\"220\" y=\"26\" font-size=\"10.5\" font-weight=\"700\" fill=\"#15803d\"\u003eபரப்பு = 35 ச.அலகுகள்\u003c/text\u003e\n  \u003cline x1=\"15\" y1=\"110\" x2=\"325\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"1.8\" /\u003e\n  \u003cpolygon points=\"325,110 317,106 317,114\" fill=\"#64748b\" /\u003e\n  \u003cpolygon points=\"15,110 23,106 23,114\" fill=\"#64748b\" /\u003e\n  \u003ctext x=\"323\" y=\"105\" font-size=\"11\" font-weight=\"800\" fill=\"#475569\"\u003eX\u003c/text\u003e\n  \u003ctext x=\"5\" y=\"105\" font-size=\"11\" font-weight=\"800\" fill=\"#475569\"\u003eX\u0027\u003c/text\u003e\n  \u003cline x1=\"230\" y1=\"245\" x2=\"230\" y2=\"25\" stroke=\"#64748b\" stroke-width=\"1.8\" /\u003e\n  \u003cpolygon points=\"230,25 226,33 234,33\" fill=\"#64748b\" /\u003e\n  \u003cpolygon points=\"230,245 226,237 234,237\" fill=\"#64748b\" /\u003e\n  \u003ctext x=\"236\" y=\"36\" font-size=\"11\" font-weight=\"800\" fill=\"#475569\"\u003eY\u003c/text\u003e\n  \u003ctext x=\"236\" y=\"252\" font-size=\"11\" font-weight=\"800\" fill=\"#475569\"\u003eY\u0027\u003c/text\u003e\n  \u003ctext x=\"218\" y=\"124\" font-size=\"10\" font-weight=\"700\" fill=\"#94a3b8\"\u003eO(0,0)\u003c/text\u003e\n  \u003cpolygon points=\"68,150 86,190 248,170 266,70\" fill=\"rgba(2, 132, 199, 0.15)\" stroke=\"#0284c7\" stroke-width=\"2.5\" /\u003e\n  \u003cpath d=\"M 68 150 L 78 172\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#arrow_tm)\" fill=\"none\" /\u003e\n  \u003cpath d=\"M 86 190 L 175 179\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#arrow_tm)\" fill=\"none\" /\u003e\n  \u003cpath d=\"M 248 170 L 258 115\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#arrow_tm)\" fill=\"none\" /\u003e\n  \u003cpath d=\"M 266 70 L 157 114\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#arrow_tm)\" fill=\"none\" /\u003e\n  \u003ccircle cx=\"68\" cy=\"150\" r=\"5\" fill=\"#ef4444\" stroke=\"#ffffff\" stroke-width=\"1.5\" /\u003e\n  \u003ctext x=\"12\" y=\"148\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eA(-9, -2)\u003c/text\u003e\n  \u003ccircle cx=\"86\" cy=\"190\" r=\"5\" fill=\"#f59e0b\" stroke=\"#ffffff\" stroke-width=\"1.5\" /\u003e\n  \u003ctext x=\"28\" y=\"212\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b45309\"\u003eB(-8, -4)\u003c/text\u003e\n  \u003ccircle cx=\"248\" cy=\"170\" r=\"5\" fill=\"#10b981\" stroke=\"#ffffff\" stroke-width=\"1.5\" /\u003e\n  \u003ctext x=\"256\" y=\"185\" font-size=\"11.5\" font-weight=\"800\" fill=\"#047857\"\u003eD(1, -3)\u003c/text\u003e\n  \u003ccircle cx=\"266\" cy=\"70\" r=\"5\" fill=\"#8b5cf6\" stroke=\"#ffffff\" stroke-width=\"1.5\" /\u003e\n  \u003ctext x=\"272\" y=\"65\" font-size=\"11.5\" font-weight=\"800\" fill=\"#6d28d9\"\u003eC(2, 2)\u003c/text\u003e\n  \u003cpath d=\"M 155 130 A 20 20 0 1 0 180 145\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"3,2\" marker-end=\"url(#arrow_tm)\" /\u003e\n  \u003ctext x=\"145\" y=\"158\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\"\u003e\u0026#x21BA; கடிகார எதிர் வரிசை\u003c/text\u003e\n\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003eபரப்பளவு = ½ | 58 − (−12) |\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e= ½ | 58 + 12 | = ½ × 70 = 70 / 2 = \u003cb\u003e35 சதுர அலகுகள்\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:4px; color:#bbf7d0; font-size:13px;\"\u003e\"மிக அருமை மாணவர்களே! எனவே கொடுக்கப்பட்ட நாற்கரத்தின் பரப்பளவு 35 சதுர அலகுகள் ஆகும்.\"\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:17.5px; margin-top:8px;\"\u003eஇறுதி விடை: 35 சதுர அலகுகள்\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 5: Final calculation. Students, we have calculated both product sums. Product Sum 1 is 58. Product Sum 2 is minus 12. Now substitute these values into the area formula: Area equals half of absolute value of 58 minus minus 12. What happens when we subtract a negative number? It becomes addition! Therefore: half of 58 plus 12 equals half times 70 equals 70 by 2 equals 35 square units. Excellent, students! Therefore, the area of the given quadrilateral is 35 square units.","chalkHtmlEn":"\u003cdiv style=\"background:rgba(14,165,233,0.16); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:8px;\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:4px;\"\u003e👩‍🏫 Teacher Explains:\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"font-size:13.5px; line-height:1.65;\"\u003e\"Students, we have calculated both product sums: \u003cb\u003eProduct Sum 1 is 58\u003c/b\u003e and \u003cb\u003eProduct Sum 2 is −12\u003c/b\u003e. Now substitute these values into the area formula.\u003cbr\u003e\u003cspan style=\"color:#fde047;\"\u003e\u003cb\u003eWhat happens when we subtract a negative number? It becomes addition!\u003c/b\u003e\u003c/span\u003e\"\u003c/div\u003e\u003c/div\u003e\u003cdiv style=\"text-align:center; margin:6px 0;\"\u003e\u003csvg width=\"340\" height=\"260\" viewBox=\"0 0 340 260\" style=\"background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; max-width:100%; height:auto; box-shadow:0 2px 8px rgba(0,0,0,0.06);\"\u003e\n  \u003cdefs\u003e\n    \u003cpattern id=\"grid_u5_quad_em\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"\u003e\n      \u003cpath d=\"M 20 0 L 0 0 0 20\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"1\"/\u003e\n    \u003c/pattern\u003e\n    \u003cmarker id=\"arrow_em\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"\u003e\n      \u003cpath d=\"M 0 1.5 L 8 5 L 0 8.5 z\" fill=\"#0284c7\" /\u003e\n    \u003c/marker\u003e\n  \u003c/defs\u003e\n  \u003crect width=\"340\" height=\"260\" fill=\"url(#grid_u5_quad_em)\" rx=\"10\" /\u003e\n  \u003crect x=\"10\" y=\"10\" width=\"192\" height=\"24\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#38bdf8\" stroke-width=\"1\"/\u003e\n  \u003ctext x=\"18\" y=\"26\" font-size=\"11\" font-weight=\"700\" fill=\"#0369a1\"\u003e\u0026#x1F4D0; Boundary Order: A\u0026#x2192;B\u0026#x2192;D\u0026#x2192;C\u003c/text\u003e\n  \u003crect x=\"208\" y=\"10\" width=\"124\" height=\"24\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#86efac\" stroke-width=\"1\"/\u003e\n  \u003ctext x=\"216\" y=\"26\" font-size=\"11\" font-weight=\"700\" fill=\"#15803d\"\u003eArea = 35 sq. units\u003c/text\u003e\n  \u003cline x1=\"15\" y1=\"110\" x2=\"325\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"1.8\" /\u003e\n  \u003cpolygon points=\"325,110 317,106 317,114\" fill=\"#64748b\" /\u003e\n  \u003cpolygon points=\"15,110 23,106 23,114\" fill=\"#64748b\" /\u003e\n  \u003ctext x=\"323\" y=\"105\" font-size=\"11\" font-weight=\"800\" fill=\"#475569\"\u003eX\u003c/text\u003e\n  \u003ctext x=\"5\" y=\"105\" font-size=\"11\" font-weight=\"800\" fill=\"#475569\"\u003eX\u0027\u003c/text\u003e\n  \u003cline x1=\"230\" y1=\"245\" x2=\"230\" y2=\"25\" stroke=\"#64748b\" stroke-width=\"1.8\" /\u003e\n  \u003cpolygon points=\"230,25 226,33 234,33\" fill=\"#64748b\" /\u003e\n  \u003cpolygon points=\"230,245 226,237 234,237\" fill=\"#64748b\" /\u003e\n  \u003ctext x=\"236\" y=\"36\" font-size=\"11\" font-weight=\"800\" fill=\"#475569\"\u003eY\u003c/text\u003e\n  \u003ctext x=\"236\" y=\"252\" font-size=\"11\" font-weight=\"800\" fill=\"#475569\"\u003eY\u0027\u003c/text\u003e\n  \u003ctext x=\"218\" y=\"124\" font-size=\"10\" font-weight=\"700\" fill=\"#94a3b8\"\u003eO(0,0)\u003c/text\u003e\n  \u003cpolygon points=\"68,150 86,190 248,170 266,70\" fill=\"rgba(2, 132, 199, 0.15)\" stroke=\"#0284c7\" stroke-width=\"2.5\" /\u003e\n  \u003cpath d=\"M 68 150 L 78 172\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#arrow_em)\" fill=\"none\" /\u003e\n  \u003cpath d=\"M 86 190 L 175 179\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#arrow_em)\" fill=\"none\" /\u003e\n  \u003cpath d=\"M 248 170 L 258 115\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#arrow_em)\" fill=\"none\" /\u003e\n  \u003cpath d=\"M 266 70 L 157 114\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#arrow_em)\" fill=\"none\" /\u003e\n  \u003ccircle cx=\"68\" cy=\"150\" r=\"5\" fill=\"#ef4444\" stroke=\"#ffffff\" stroke-width=\"1.5\" /\u003e\n  \u003ctext x=\"12\" y=\"148\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b91c1c\"\u003eA(-9, -2)\u003c/text\u003e\n  \u003ccircle cx=\"86\" cy=\"190\" r=\"5\" fill=\"#f59e0b\" stroke=\"#ffffff\" stroke-width=\"1.5\" /\u003e\n  \u003ctext x=\"28\" y=\"212\" font-size=\"11.5\" font-weight=\"800\" fill=\"#b45309\"\u003eB(-8, -4)\u003c/text\u003e\n  \u003ccircle cx=\"248\" cy=\"170\" r=\"5\" fill=\"#10b981\" stroke=\"#ffffff\" stroke-width=\"1.5\" /\u003e\n  \u003ctext x=\"256\" y=\"185\" font-size=\"11.5\" font-weight=\"800\" fill=\"#047857\"\u003eD(1, -3)\u003c/text\u003e\n  \u003ccircle cx=\"266\" cy=\"70\" r=\"5\" fill=\"#8b5cf6\" stroke=\"#ffffff\" stroke-width=\"1.5\" /\u003e\n  \u003ctext x=\"272\" y=\"65\" font-size=\"11.5\" font-weight=\"800\" fill=\"#6d28d9\"\u003eC(2, 2)\u003c/text\u003e\n  \u003cpath d=\"M 155 130 A 20 20 0 1 0 180 145\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"3,2\" marker-end=\"url(#arrow_em)\" /\u003e\n  \u003ctext x=\"145\" y=\"158\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\"\u003e\u0026#x21BA; Anti-Clockwise Order\u003c/text\u003e\n\u003c/svg\u003e\u003c/div\u003e\u003cdiv class=\"bb-box-green\"\u003e\u003cdiv class=\"bb-line\"\u003eArea = ½ | 58 − (−12) |\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e= ½ | 58 + 12 | = ½ × 70 = 70 / 2 = \u003cb\u003e35 square units\u003c/b\u003e\u003c/div\u003e\u003cdiv class=\"bb-line\" style=\"margin-top:4px; color:#bbf7d0; font-size:13px;\"\u003e\"Excellent, students! Therefore, the area of the given quadrilateral is 35 square units.\"\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:17.5px; margin-top:8px;\"\u003eFinal Answer: 35 sq. units\u003c/div\u003e\u003c/div\u003e","badgeEn":"⭐ Step 5: Final Calculation \u0026 Plotted Graph (35 sq. units)"},{"audioScriptTa":"படி 6: பொதுத்தேர்வுக்கு நினைவில் கொள்ள 4 முக்கிய குறிப்புகள். அன்பு மாணவர்களே, இவற்றை நினைவில் கொள்ளுங்கள்: முனைகளின் ஆயத்தொலைவுகள் கொடுத்தால் ஷூலேஸ் சூத்திரம் பயன்படுத்துங்கள். முனைகளை எல்லை வழியாக வரிசைப்படுத்துங்கள். எதிர்மறைக் குறிகளில் கவனமாக இருந்து இரு பெருக்கல் கூடுதல்களையும் கணக்கிடுங்கள். பரப்பளவு எப்போதும் மிகை எண் என்பதால் மட்டு மதிப்பு பயன்படுத்துங்கள்!","stepNum":6,"badge":"🏆 படி 6: பொதுத்தேர்வுக்கு நினைவில் கொள்ள 4 முக்கிய குறிப்புகள்","chalkHtml":"\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:8px;\"\u003e👩‍🏫 \"அன்பு மாணவர்களே, பொதுத்தேர்வுக்கு இந்த 4 குறிப்புகளையும் நினைவில் கொள்ளுங்கள்:\"\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e1️⃣ முனைகளின் ஆயத்தொலைவுகள் கொடுக்கப்பட்டால் \u003cb\u003eஷூலேஸ் சூத்திரம்\u003c/b\u003e பயன்படுத்துக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e2️⃣ முனைகளை எல்லை வழியே தொடர்ச்சியாக \u003cb\u003e(A → B → D → C)\u003c/b\u003e வரிசைப்படுத்துக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e3️⃣ எதிர்மறைக் குறிகளில் (−) கவனமாக இருந்து இரு பெருக்கல் கூடுதல்களையும் கணக்கிடுக.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e4️⃣ பரப்பளவு எப்போதும் மிகை எண், எனவே \u003cb\u003eமட்டு மதிப்பு | |\u003c/b\u003e பயன்படுத்துக.\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:15.5px; margin-top:10px;\"\u003e⭐ கீழே உள்ள 4 பயிற்சி வினாக்களில் உங்களைச் சோதித்துப் பாருங்கள்!\u003c/div\u003e\u003c/div\u003e","audioScriptEn":"Step 6: Important points to remember for the public examination. Dear students, remember these four points: Use the Shoelace Formula when the coordinates of the vertices are given. Arrange the vertices consecutively around the boundary. Calculate both product sums carefully, paying attention to negative signs. Area is always positive, so use absolute value! Now check your understanding with the 4 practice test questions.","chalkHtmlEn":"\u003cdiv class=\"bb-box-cyan\"\u003e\u003cdiv style=\"color:#fde047; font-weight:800; font-size:14px; margin-bottom:8px;\"\u003e👩‍🏫 \"Dear students, remember these four points for the public examination:\"\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e1️⃣ Use the \u003cb\u003eShoelace Formula\u003c/b\u003e when the coordinates of the vertices are given.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e2️⃣ Arrange the vertices consecutively around the boundary (\u003cb\u003eA → B → D → C\u003c/b\u003e).\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e3️⃣ Calculate both product sums carefully, paying attention to negative signs.\u003c/div\u003e\u003cdiv class=\"bb-line\"\u003e4️⃣ Area is always positive, so use \u003cb\u003eabsolute value | |\u003c/b\u003e.\u003c/div\u003e\u003cdiv class=\"bb-pill-magenta\" style=\"font-size:15.5px; margin-top:10px;\"\u003e⭐ Check your understanding with the 4 practice questions below the card!\u003c/div\u003e\u003c/div\u003e","badgeEn":"🏆 Step 6: 4 Important Points for the Public Examination"}]},
          detailedSolution: {"sections":[{"title":"அறிமுகம் – வினாவைப் புரிந்து கொள்ளுதல்","badge":"படி 1","html":"\"அன்பு மாணவர்களே, 4 முனைகளின் ஆயத்தொலைவுகள் கொடுக்கப்பட்டால் நாற்கரத்தின் பரப்பளவை எவ்வாறு காண்பது என்பதைக் கற்போம்.\"\u003cbr\u003e\u003cb\u003eகொடுக்கப்பட்ட முனைகள்:\u003c/b\u003e A(-9, -2), B(-8, -4), C(2, 2), D(1, -3)."},{"title":"எந்தச் சூத்திரம் பயன்படுத்த வேண்டும்? (ஷூலேஸ் சூத்திரம்)","badge":"படி 2","html":"\u003cb\u003eஏன் இந்தச் சூத்திரத்தைப் பயன்படுத்துகிறோம்?\u003c/b\u003e\u003cbr\u003eநாற்கரத்தைத் தனித்தனி முக்கோணங்களாகப் பிரிக்காமல் ஆயத்தொலைவுகளிலிருந்து நேரடியாகப் பரப்பளவைக் கணக்கிட உதவுகிறது.\u003cbr\u003e\u003cb\u003eசூத்திரம்:\u003c/b\u003e பரப்பளவு = ½ | (x₁y₂ + x₂y₃ + x₃y₄ + x₄y₁) − (y₁x₂ + y₂x₃ + y₃x₄ + y₄x₁) |\u003cbr\u003e\u003cbr\u003e\u003cb\u003e3 முக்கிய விதிகள்:\u003c/b\u003e 1) முதல் திசையில் குறுக்குப் பெருக்கல் • 2) எதிர் திசையில் குறுக்குப் பெருக்கல் • 3) கழித்து மட்டு மதிப்பெடுத்து 2-ஆல் வகுக்க."},{"title":"முனைகளைச் சரியான எல்லை வரிசையில் அமைத்தல்","badge":"படி 3","html":"கொடுக்கப்பட்ட \u003cb\u003eA, B, C, D\u003c/b\u003e வரிசையிலேயே இணைத்தால் பக்கங்கள் ஒன்றையொன்று வெட்டித் தவறான 12.5 ச.அலகுகள் வரும். எனவே சரியான எல்லை வரிசை: \u003cb\u003eA(-9, -2) → B(-8, -4) → D(1, -3) → C(2, 2)\u003c/b\u003e."},{"title":"அட்டவணை \u0026 பெருக்கல் கூடுதல்கள் (S₁, S₂)","badge":"படி 4","html":"• \u003cb\u003eS₁\u003c/b\u003e = (-9)(-4) + (-8)(-3) + (1)(2) + (2)(-2) = 36 + 24 + 2 − 4 = \u003cb\u003e58\u003c/b\u003e \u003ci\u003e(− × − = +)\u003c/i\u003e\u003cbr\u003e• \u003cb\u003eS₂\u003c/b\u003e = (-2)(-8) + (-4)(1) + (-3)(2) + (2)(-9) = 16 − 4 − 6 − 18 = \u003cb\u003e-12\u003c/b\u003e"},{"title":"இறுதிப் பரப்பளவு (எதிர்மறையைக் கழித்தல் = கூட்டல்!)","badge":"படி 5","html":"பரப்பளவு = ½ | 58 − (−12) | = ½ | 58 + 12 | = ½ × 70 = \u003cb\u003e35 சதுர அலகுகள்\u003c/b\u003e."},{"title":"பொதுத்தேர்வுக்கு 4 முக்கிய குறிப்புகள்","badge":"படி 6","html":"1) ஆயத்தொலைவுகள் கொடுத்தால் ஷூலேஸ் சூத்திரம் பயன்படுத்துக • 2) எல்லை வரிசையில் (A → B → D → C) அமைக்க • 3) (−) குறிகளில் கவனமாக இருக்க • 4) பரப்பளவு எப்போதும் மிகை எண் (மட்டு மதிப்பு | |)."}],"title":"👨‍🏫 கற்பித்தல் முறை: படிநிலை வழிகாட்டி (நாற்கரப் பரப்பளவு = 35 ச.அலகுகள்)"},
          audioScript: "வினா: A மைனஸ் 9, மைனஸ் 2, B மைனஸ் 8, மைனஸ் 4, C 2, 2 மற்றும் D 1, மைனஸ் 3 ஆகிய புள்ளிகளை முனைகளாகக் கொண்ட நாற்கரத்தின் பரப்பளவைக் காண்க. அன்பு மாணவர்களே, நாற்கரத்தைத் தனித்தனி முக்கோணங்களாகப் பிரிக்காமல் நேரடியாகப் பரப்பளவைக் கணக்கிட ஷூலேஸ் சூத்திரத்தைப் பயன்படுத்துவோம். முதலில் முனைகளை எல்லை வழியாக வரிசைப்படுத்துவது மிக முக்கியம்! A, B, C, D வரிசையிலேயே இணைத்தால் பக்கங்கள் வெட்டித் தவறான 12.5 சதுர அலகுகள் வரும். எனவே சரியான எல்லை வரிசை A, B, D, C ஆகும். பெருக்கல் கூடுதல் 1 சமம் 58, பெருக்கல் கூடுதல் 2 சமம் மைனஸ் 12. எனவே பரப்பளவு சமம் அரை பெருக்கல் மட்டு 58 கழித்தல் மைனஸ் 12 சமம் அரை பெருக்கல் 70 சமம் 35 சதுர அலகுகள் ஆகும்!",
          checkpoints: [
            {
              q: "1. முனைகளின் ஆயத்தொலைவுகளிலிருந்து பரப்பளவு காணப் பயன்படும் சூத்திரம் எது?",
              options: ["தொலைவுச் சூத்திரம்", "ஷூலேஸ் சூத்திரம் (Shoelace Formula)", "நடுப்புள்ளிச் சூத்திரம்"],
              ans: 1,
              explanation: "ஆயத்தொலைவுகள் கொடுக்கப்பட்டால் நேரடியாகப் பரப்பளவு காண ஷூலேஸ் சூத்திரம் பயன்படுகிறது."
            },
            {
              q: "2. இவ்வினாவில் நாற்கர முனைகளின் சரியான எல்லை வரிசை எது?",
              options: ["A, B, C, D", "A, B, D, C", "A, C, B, D"],
              ans: 1,
              explanation: "A, B, C, D வரிசையில் இணைத்தால் பக்கங்கள் வெட்டித் தவறான 12.5 ச.அலகுகள் வரும். சரியான எல்லை வரிசை A(-9,-2) → B(-8,-4) → D(1,-3) → C(2,2)."
            },
            {
              q: "3. பெருக்கல் கூடுதல் 1 (S₁)-ன் மதிப்பு என்ன?",
              options: ["58", "12", "37"],
              ans: 0,
              explanation: "S₁ = (-9)(-4) + (-8)(-3) + (1)(2) + (2)(-2) = 36 + 24 + 2 - 4 = 58."
            },
            {
              q: "4. நாற்கரத்தின் இறுதிப் பரப்பளவு என்ன?",
              options: ["12.5 ச.அலகுகள்", "25 ச.அலகுகள்", "35 ச.அலகுகள்"],
              ans: 2,
              explanation: "பரப்பளவு = (1/2) |58 - (-12)| = (1/2) × 70 = 35 சதுர அலகுகள்."
            }
          ],
          ans: `<div style="line-height:1.8;">
            <div style="background:linear-gradient(135deg,#f0f9ff,#e0f2fe); border:1.5px solid #38bdf8; border-radius:10px; padding:12px 14px; margin-bottom:12px; color:#0c4a6e;">
              <div style="font-weight:800; color:#0369a1; font-size:14.5px; margin-bottom:6px;">👨‍🏫 ஆசிரியர் விளக்கம் (ஏன் ஷூலேஸ் சூத்திரம்?)</div>
              <div style="font-size:13.5px; line-height:1.65;">
                "மாணவர்களே, நாற்கரத்தின் 4 முனைகளின் ஆயத்தொலைவுகள் கொடுக்கப்பட்டால் <b>ஷூலேஸ் சூத்திரம் (Shoelace Formula)</b> பயன்படுத்துகிறோம்.<br>
                <b>ஏன்?</b> நாற்கரத்தைத் தனித்தனி முக்கோணங்களாகப் பிரிக்காமல் நேரடியாகப் பரப்பளவைக் கணக்கிட இது உதவுகிறது."
              </div>
              <div style="margin-top:8px; background:#ffffff; border:1px solid #bae6fd; border-radius:8px; padding:8px 12px; font-weight:700; color:#0f172a; text-align:center;">
                பரப்பளவு = ½ | (x₁y₂ + x₂y₃ + x₃y₄ + x₄y₁) − (y₁x₂ + y₂x₃ + y₃x₄ + y₄x₁) |
              </div>
              <div style="margin-top:8px; font-size:13px;">
                <b>3 முக்கிய விதிகள்:</b> 1) முதல் திசையில் குறுக்குப் பெருக்கல் → 2) எதிர் திசையில் குறுக்குப் பெருக்கல் → 3) கழித்து மட்டு மதிப்பெடுத்து 2-ஆல் வகுக்க.
              </div>
            </div>
            <div style="padding:8px 12px; background:#fef2f2; border-left:4px solid #dc2626; border-radius:6px; margin-bottom:10px; font-size:13.5px; color:#991b1b;">
              <b>⚠️ சரியான முனை வரிசை:</b> கொடுக்கப்பட்ட <b>A, B, C, D</b> வரிசையில் இணைத்தால் பக்கங்கள் வெட்டி தவறான 12.5 ச.அலகுகள் வரும். சரியான எல்லை வரிசை: <b>A → B → D → C</b>.
            </div>
            <b>ஆயத்தொலைவு அட்டவணை (எல்லை வரிசை A → B → D → C):</b><br>
            <table style="width:100%; max-width:260px; margin:6px 0 10px; border-collapse:collapse; text-align:center; font-size:13.5px; border:1px solid #cbd5e1;">
              <tr style="background:#0284c7; color:#ffffff;"><th style="padding:4px 8px; border:1px solid #cbd5e1;">புள்ளி</th><th style="padding:4px 8px; border:1px solid #cbd5e1;">x</th><th style="padding:4px 8px; border:1px solid #cbd5e1;">y</th></tr>
              <tr><td style="padding:4px 8px; border:1px solid #cbd5e1;"><b>A</b></td><td style="padding:4px 8px; border:1px solid #cbd5e1;">-9</td><td style="padding:4px 8px; border:1px solid #cbd5e1;">-2</td></tr>
              <tr><td style="padding:4px 8px; border:1px solid #cbd5e1;"><b>B</b></td><td style="padding:4px 8px; border:1px solid #cbd5e1;">-8</td><td style="padding:4px 8px; border:1px solid #cbd5e1;">-4</td></tr>
              <tr><td style="padding:4px 8px; border:1px solid #cbd5e1;"><b>D</b></td><td style="padding:4px 8px; border:1px solid #cbd5e1;">1</td><td style="padding:4px 8px; border:1px solid #cbd5e1;">-3</td></tr>
              <tr><td style="padding:4px 8px; border:1px solid #cbd5e1;"><b>C</b></td><td style="padding:4px 8px; border:1px solid #cbd5e1;">2</td><td style="padding:4px 8px; border:1px solid #cbd5e1;">2</td></tr>
            </table>
            <b>படி 1: பெருக்கல் கூடுதல் 1 (S₁):</b><br>
            S₁ = (-9)(-4) + (-8)(-3) + (1)(2) + (2)(-2) = 36 + 24 + 2 − 4 = <b>58</b> <i>(− × − = +)</i><br><br>
            <b>படி 2: பெருக்கல் கூடுதல் 2 (S₂):</b><br>
            S₂ = (-2)(-8) + (-4)(1) + (-3)(2) + (2)(-9) = 16 − 4 − 6 − 18 = <b>-12</b><br><br>
            <b>படி 3: இறுதிப் பரப்பளவு (எதிர்மறையைக் கழித்தல் = கூட்டல்!):</b><br>
            பரப்பளவு = (1/2) | 58 − (-12) | = (1/2) | 58 + 12 | = (1/2) × 70 = <b>35 சதுர அலகுகள்</b>.<br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              நாற்கரத்தின் பரப்பளவு = 35 சதுர அலகுகள்
            </div>
          </div>`,
          ansTamil: "முனைகளை எல்லை வரிசையில் A(-9,-2) → B(-8,-4) → D(1,-3) → C(2,2) என அமைத்து ஷூலேஸ் சூத்திரப்படி காண பரப்பளவு = 35 சதுர அலகுகள்."
        }
      ]
    },
    {
      id: "sec_m_tm_5_2",
      title: "பகுதி 2: நேர்க்கோட்டின் சாய்வு, இணை மற்றும் செங்குத்துக் கோடுகள்",
      author: "அத்தியாயம் 5: சாய்வுப் பண்புகள்",
      questions: [
        {
          id: "m_tm_5_2_1",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "சாய்வுக் கோணம் 60° எனில், அந்த நேர்க்கோட்டின் சாய்வு யாது?",
          options: ["அ) 1/√3", "ஆ) 1", "இ) √3", "ஈ) 0"],
          ans: "விடை: <b>இ) √3</b> (m = tan 60° = √3)."
        },
        {
          id: "m_tm_5_2_2",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "2x + 3y - 5 = 0 என்ற கோட்டிற்குச் செங்குத்தான கோட்டின் சாய்வு:",
          options: ["அ) -2/3", "ஆ) 3/2", "இ) 2/3", "ஈ) -3/2"],
          ans: "விடை: <b>ஆ) 3/2</b> (கொடுக்கப்பட்ட கோட்டின் சாய்வு m₁ = -2/3. செங்குத்துக் கோட்டின் சாய்வு m₂ = -1/m₁ = 3/2)."
        },
        {
          id: "m_tm_5_2_3",
          examYear: "2022",
          type: "2m",
          mark: "2 மதிப்பெண்",
          examTag: "அரசு பொதுத்தேர்வு 2022 (2M)",
          isImportant: true,
          q: "(5, √5) மற்றும் ஆதிப்புள்ளி (0, 0) ஆகிய புள்ளிகளை இணைக்கும் நேர்க்கோட்டின் சாய்வைக் காண்க.",
          ans: "<div style=\"line-height:1.8;\"><b>தீர்வு:</b><br>சாய்வு m = (y₂ - y₁) / (x₂ - x₁)<br>m = (√5 - 0) / (5 - 0) = √5 / 5 = √5 / (√5 · √5) = <b>1 / √5</b>.</div>"
        },
        {
          id: "m_tm_5_2_4",
          examYear: "2023",
          type: "5m",
          mark: "5 மதிப்பெண்",
          examTag: "அரசு பொதுத்தேர்வு 2023 (5M)",
          isImportant: true,
          q: "A(-4, 2) மற்றும் B(6, -4) ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் மையக்குத்துக் கோட்டின் சமன்பாட்டைக் காண்க.",
          chalkboard: {
            steps: [
              {
                stepNum: 1,
                title: "AB-ன் நடுப்புள்ளி காணுதல்",
                badge: "படி 1",
                html: "நடுப்புள்ளி M = [ (x₁ + x₂)/2 , (y₁ + y₂)/2 ] = [ (-4 + 6)/2 , (2 - 4)/2 ] = <b>(1, -1)</b>."
              },
              {
                stepNum: 2,
                title: "AB-ன் சாய்வு கணக்கிடுதல்",
                badge: "படி 2",
                html: "சாய்வு m₁ = (y₂ - y₁) / (x₂ - x₁) = (-4 - 2) / (6 - (-4)) = -6 / 10 = <b>-3/5</b>."
              },
              {
                stepNum: 3,
                title: "மையக்குத்துக் கோட்டின் சாய்வு காணுதல்",
                badge: "படி 3",
                html: "கோடுகள் செங்குத்து என்பதால், சாய்வு m₂ = -1 / m₁ = -1 / (-3/5) = <b>5/3</b>."
              },
              {
                stepNum: 4,
                title: "சமன்பாடு அமைத்தல்",
                badge: "படி 4",
                html: "y - y₁ = m(x - x₁) ➔ y - (-1) = (5/3)(x - 1) ➔ 3(y + 1) = 5(x - 1) ➔ <b style=\'color:#16a34a;\'>5x - 3y - 8 = 0</b>."
              }
            ]
          },
          ans: "<div style=\"line-height:1.8;\"><b>1. நடுப்புள்ளி:</b> M = [(-4 + 6)/2, (2 - 4)/2] = <b>(1, -1)</b>.<br><b>2. AB-ன் சாய்வு:</b> m₁ = (-4 - 2)/(6 - (-4)) = -6/10 = <b>-3/5</b>.<br><b>3. மையக்குத்தின் சாய்வு:</b> m = -1/m₁ = <b>5/3</b>.<br><b>4. சமன்பாடு:</b> y - (-1) = (5/3)(x - 1) ➔ 3y + 3 = 5x - 5 ➔ <b>5x - 3y - 8 = 0</b>.</div>"
        }
      ]
    },

    // -------------------------------------------------------------
    // கூடுதல் பயிற்சி வினாக்கள் (பாடப்பகுதி உள்வினாக்கள்)
    // -------------------------------------------------------------
    {
      id: "sec_math_tm_u5_add_practice",
      title: "கூடுதல் பயிற்சி வினாக்கள் (பாடப்பகுதி உள்வினாக்கள்)",
      author: "அலகு 5: ஆயத்தொலை வடிவியல் - கூடுதல் தேர்வுப் பயிற்சி",
      questions: [
        {
          id: "m_tm_u5_add_q1",
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u5_add_practice",
          q: "A(2, 3) மற்றும் B(5, 7) ஆகிய புள்ளிகளுக்கு இடையே உள்ள தொலைவைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <div style="background:linear-gradient(135deg,#f0fdf4,#dcfce7); border:1px solid #86efac; border-radius:10px; padding:12px 14px; margin-bottom:14px;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="font-size:20px;">👨‍🏫</span>
                <b style="color:#166534; font-size:15px;">ஆசிரியர் படிப் படியான நேரடி கற்பித்தல் வழிகாட்டி</b>
              </div>
              <div style="font-size:13px; color:#14532d; line-height:1.6;">
                வகுப்பறையில் ஆசிரியர் கற்பிப்பது போன்று முழு விளக்கத்தையும் கேட்க மேலே உள்ள '🎧 பதிலைக் கேட்க' பொத்தானை அழுத்தவும்!
              </div>
            </div>
            <b>கொடுக்கப்பட்ட புள்ளிகள்:</b> A(x₁, y₁) = (2, 3) மற்றும் B(x₂, y₂) = (5, 7)<br><br>
            <b>இரு புள்ளிகளுக்கு இடைப்பட்ட தொலைவுச் சூத்திரம்:</b><br>
            d = √[(x₂ - x₁)² + (y₂ - y₁)²]<br><br>
            <b>ஆயத்தொலைவுகளைப் பிரதியிட:</b> x₂ = 5, x₁ = 2, y₂ = 7, y₁ = 3<br>
            d = √[(5 - 2)² + (7 - 3)²]<br>
            d = √[3² + 4²]<br>
            d = √[9 + 16]<br>
            d = √25 = <b>5 அலகுகள்</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              விடை: A மற்றும் B புள்ளிகளுக்கு இடைப்பட்ட தொலைவு = 5 அலகுகள்
            </div>
          </div>`,
          audioScript: "வினா: A(2, 3) மற்றும் B(5, 7) ஆகிய புள்ளிகளுக்கு இடையே உள்ள தொலைவைக் காண்க. அன்பு மாணவர்களே, படிப் படியாகத் தீர்ப்போம். இரு புள்ளிகளுக்கு இடைப்பட்ட தொலைவுச் சூத்திரம் d சமம் square root of (x2 minus x1) squared plus (y2 minus y1) squared. x2 ஐ 5 எனவும், x1 ஐ 2 எனவும், y2 ஐ 7 எனவும், y1 ஐ 3 எனவும் ஆயத்தொலைவுகளைப் பிரதியிட: d சமம் square root of (5 minus 2) squared plus (7 minus 3) squared. இது d சமம் square root of 3 squared plus 4 squared தருகிறது. அதாவது d சமம் square root of 9 கூட்டல் 16, d சமம் square root of 25 சமம் 5. விடை: தொலைவு சமம் 5 அலகுகள் ஆகும். மிகச் சிறப்பு மாணவர்களே!"
        },
        {
          id: "m_tm_u5_add_q2",
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u5_add_practice",
          q: "A(4, 6) மற்றும் B(8, 10) ஆகிய புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் நடுப்புள்ளியைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்ட புள்ளிகள்:</b> A(x₁, y₁) = (4, 6) மற்றும் B(x₂, y₂) = (8, 10)<br><br>
            <b>நடுப்புள்ளிச் சூத்திரம்:</b><br>
            M(x, y) = ((x₁ + x₂) / 2, (y₁ + y₂) / 2)<br><br>
            <b>மதிப்புகளைப் பிரதியிட:</b><br>
            M = ((4 + 8) / 2, (6 + 10) / 2)<br>
            M = (12 / 2, 16 / 2)<br>
            <b>M = (6, 8)</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              நடுப்புள்ளி M = (6, 8)
            </div>
          </div>`,
          audioScript: "புள்ளிகள் A(4, 6) மற்றும் B(8, 10). நடுப்புள்ளிச் சூத்திரம் M சமம் ((x1 plus x2) கீழ் 2, (y1 plus y2) கீழ் 2). பிரதியிட (4 கூட்டல் 8 கீழ் 2, 6 கூட்டல் 10 கீழ் 2), அதாவது (12 கீழ் 2, 16 கீழ் 2). நடுப்புள்ளி (6, 8) ஆகும்."
        },
        {
          id: "m_tm_u5_add_q3",
          type: "5m",
          mark: "5 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u5_add_practice",
          q: "A(1, 2), B(5, 2) மற்றும் C(3, 6) ஆகிய புள்ளிகளை உச்சிகளாகக் கொண்ட முக்கோணத்தின் பரப்பளவைக் காண்க.",
          ans: `<div style="line-height:1.8;">
            <b>கொடுக்கப்பட்ட புள்ளிகள்:</b> A(1, 2), B(5, 2), C(3, 6)<br><br>
            <b>முக்கோணத்தின் பரப்பளவுச் சூத்திரம்:</b><br>
            பரப்பளவு = (1 / 2) |(x₁y₂ + x₂y₃ + x₃y₁) - (x₂y₁ + x₃y₂ + x₁y₃)|<br><br>
            <b>படி 1: பெருக்கற்பலன்களைக் கணக்கிடுக:</b><br>
            • (x₁y₂ + x₂y₃ + x₃y₁) = 1(2) + 5(6) + 3(2) = 2 + 30 + 6 = <b>38</b><br>
            • (x₂y₁ + x₃y₂ + x₁y₃) = 5(2) + 3(2) + 1(6) = 10 + 6 + 6 = <b>22</b><br><br>
            <b>படி 2: சூத்திரத்தில் பிரதியிட:</b><br>
            பரப்பளவு = (1 / 2) |38 - 22|<br>
            பரப்பளவு = (1 / 2) |16|<br>
            பரப்பளவு = <b>8 சதுர அலகுகள்</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              முக்கோணம் ABC-ன் பரப்பளவு = 8 சதுர அலகுகள்
            </div>
          </div>`,
          audioScript: "உச்சிகள் A(1, 2), B(5, 2), C(3, 6). முக்கோணத்தின் பரப்பளவு சூத்திரம் அரை பெருக்கல் மட்டு (x1 y2 plus x2 y3 plus x3 y1) minus (x2 y1 plus x3 y2 plus x1 y3). முதல் பெருக்கல் கூடுதல் 38, இரண்டாவது பெருக்கல் கூடுதல் 22. பரப்பளவு சமம் அரை பெருக்கல் (38 கழித்தல் 22), அதாவது அரை பெருக்கல் 16 சமம் 8 சதுர அலகுகள்."
        }        ,
        {
          id: "m_tm_u5_add_q4",
          diagramCaption: "கார்ட்டீசியன் தளத்தில் புள்ளிகள் A, B, C, D (Cartesian Plane)",
          diagramSvg: `<svg width="340" height="280" viewBox="0 0 340 280" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
  <defs>
    <pattern id="grid_u5_tm_q4" width="25" height="25" patternUnits="userSpaceOnUse">
      <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#f1f5f9" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="340" height="280" fill="url(#grid_u5_tm_q4)" />
  <text x="200" y="35" font-size="11" font-weight="700" fill="#0369a1">முதல் காற்பகுதி (I) (+,+)</text>
  <text x="20" y="35" font-size="11" font-weight="700" fill="#0369a1">இரண்டாம் காற்பகுதி (II) (-,+)</text>
  <text x="20" y="260" font-size="11" font-weight="700" fill="#0369a1">மூன்றாம் காற்பகுதி (III) (-,-)</text>
  <text x="195" y="260" font-size="11" font-weight="700" fill="#0369a1">நான்காம் காற்பகுதி (IV) (+,-)</text>
  <line x1="15" y1="140" x2="325" y2="140" stroke="#334155" stroke-width="2" />
  <polygon points="325,140 317,136 317,144" fill="#334155" />
  <polygon points="15,140 23,136 23,144" fill="#334155" />
  <text x="325" y="135" font-size="12" font-weight="800" fill="#0f172a">X</text>
  <text x="5" y="135" font-size="12" font-weight="800" fill="#0f172a">X'</text>
  <line x1="170" y1="265" x2="170" y2="15" stroke="#334155" stroke-width="2" />
  <polygon points="170,15 166,23 174,23" fill="#334155" />
  <polygon points="170,265 166,257 174,257" fill="#334155" />
  <text x="176" y="22" font-size="12" font-weight="800" fill="#0f172a">Y</text>
  <text x="176" y="275" font-size="12" font-weight="800" fill="#0f172a">Y'</text>
  <text x="156" y="154" font-size="11" font-weight="700" fill="#64748b">O</text>
  <line x1="226" y1="140" x2="226" y2="56" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
  <line x1="170" y1="56" x2="226" y2="56" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
  <circle cx="226" cy="56" r="4.5" fill="#16a34a" />
  <text x="233" y="54" font-size="12" font-weight="800" fill="#15803d">A(2, 3)</text>
  <line x1="114" y1="140" x2="114" y2="56" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
  <line x1="170" y1="56" x2="114" y2="56" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
  <circle cx="114" cy="56" r="4.5" fill="#2563eb" />
  <text x="56" y="54" font-size="12" font-weight="800" fill="#1d4ed8">B(-2, 3)</text>
  <line x1="114" y1="140" x2="114" y2="224" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
  <line x1="170" y1="224" x2="114" y2="224" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
  <circle cx="114" cy="224" r="4.5" fill="#dc2626" />
  <text x="48" y="235" font-size="12" font-weight="800" fill="#b91c1c">C(-2, -3)</text>
  <line x1="226" y1="140" x2="226" y2="224" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
  <line x1="170" y1="224" x2="226" y2="224" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
  <circle cx="226" cy="224" r="4.5" fill="#9333ea" />
  <text x="233" y="235" font-size="12" font-weight="800" fill="#7e22ce">D(2, -3)</text>
  <text x="222" y="153" font-size="10" font-weight="600" fill="#475569">2</text>
  <text x="110" y="153" font-size="10" font-weight="600" fill="#475569">-2</text>
  <text x="156" y="60" font-size="10" font-weight="600" fill="#475569">3</text>
  <text x="154" y="228" font-size="10" font-weight="600" fill="#475569">-3</text>
</svg>`,
          diagram: true,
          isGraph: true,
          type: "2m",
          mark: "2 மதிப்பெண் | கூடுதல் பயிற்சி வினா",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள் (In-Text)",
          isAdditionalPractice: true,
          subSectionId: "sec_math_tm_u5_add_practice",
          q: "கார்ட்டீசியன் தளத்தில் பின்வரும் புள்ளிகள் அமையும் காற்பகுதிகளைக் கண்டறிக: A(2, 3), B(-2, 3), C(-2, -3) மற்றும் D(2, -3). ஒவ்வொரு காற்பகுதியின் குறி விதியைக் கூறுக.",
          ans: `<div style="line-height:1.8;">
            <b>கார்ட்டீசியன் தளத்தின் காற்பகுதி குறி விதிகள்:</b><br>
            • முதல் காற்பகுதி (I): x > 0, y > 0 &nbsp;(+ , +)<br>
            • இரண்டாம் காற்பகுதி (II): x < 0, y > 0 &nbsp;(- , +)<br>
            • மூன்றாம் காற்பகுதி (III): x < 0, y < 0 &nbsp;(- , -)<br>
            • நான்காம் காற்பகுதி (IV): x > 0, y < 0 &nbsp;(+ , -)<br><br>
            <b>கார்ட்டீசியன் தள வரைபடம்:</b><br>
            <div class="diagram-img-wrap" onclick="openImageModalFromWrap(this)" style="cursor:zoom-in; text-align:center; margin:12px 0; display:block;">
              <div class="diagram-zoom-hint" style="margin-bottom:6px;"><span>🔍 தொட்டுப் பெரிதாகக் காண்க</span></div>
              <svg width="340" height="280" viewBox="0 0 340 280" style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; max-width:100%; height:auto;">
                <defs>
                  <pattern id="grid_u5_tm_q4" width="25" height="25" patternUnits="userSpaceOnUse">
                    <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#f1f5f9" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="340" height="280" fill="url(#grid_u5_tm_q4)" />
                <!-- Quadrant labels -->
                <text x="200" y="35" font-size="11" font-weight="700" fill="#0369a1">முதல் காற்பகுதி (I) (+,+)</text>
                <text x="20" y="35" font-size="11" font-weight="700" fill="#0369a1">இரண்டாம் காற்பகுதி (II) (-,+)</text>
                <text x="20" y="260" font-size="11" font-weight="700" fill="#0369a1">மூன்றாம் காற்பகுதி (III) (-,-)</text>
                <text x="195" y="260" font-size="11" font-weight="700" fill="#0369a1">நான்காம் காற்பகுதி (IV) (+,-)</text>
                <!-- Axes -->
                <line x1="15" y1="140" x2="325" y2="140" stroke="#334155" stroke-width="2" />
                <polygon points="325,140 317,136 317,144" fill="#334155" />
                <polygon points="15,140 23,136 23,144" fill="#334155" />
                <text x="325" y="135" font-size="12" font-weight="800" fill="#0f172a">X</text>
                <text x="5" y="135" font-size="12" font-weight="800" fill="#0f172a">X'</text>
                <line x1="170" y1="265" x2="170" y2="15" stroke="#334155" stroke-width="2" />
                <polygon points="170,15 166,23 174,23" fill="#334155" />
                <polygon points="170,265 166,257 174,257" fill="#334155" />
                <text x="176" y="22" font-size="12" font-weight="800" fill="#0f172a">Y</text>
                <text x="176" y="275" font-size="12" font-weight="800" fill="#0f172a">Y'</text>
                <text x="156" y="154" font-size="11" font-weight="700" fill="#64748b">O</text>
                <!-- Projections & Point A(2, 3) -->
                <line x1="226" y1="140" x2="226" y2="56" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
                <line x1="170" y1="56" x2="226" y2="56" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
                <circle cx="226" cy="56" r="4.5" fill="#16a34a" />
                <text x="233" y="54" font-size="12" font-weight="800" fill="#15803d">A(2, 3)</text>
                <!-- Projections & Point B(-2, 3) -->
                <line x1="114" y1="140" x2="114" y2="56" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
                <line x1="170" y1="56" x2="114" y2="56" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
                <circle cx="114" cy="56" r="4.5" fill="#2563eb" />
                <text x="56" y="54" font-size="12" font-weight="800" fill="#1d4ed8">B(-2, 3)</text>
                <!-- Projections & Point C(-2, -3) -->
                <line x1="114" y1="140" x2="114" y2="224" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
                <line x1="170" y1="224" x2="114" y2="224" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
                <circle cx="114" cy="224" r="4.5" fill="#dc2626" />
                <text x="48" y="235" font-size="12" font-weight="800" fill="#b91c1c">C(-2, -3)</text>
                <!-- Projections & Point D(2, -3) -->
                <line x1="226" y1="140" x2="226" y2="224" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
                <line x1="170" y1="224" x2="226" y2="224" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3" />
                <circle cx="226" cy="224" r="4.5" fill="#9333ea" />
                <text x="233" y="235" font-size="12" font-weight="800" fill="#7e22ce">D(2, -3)</text>
                <!-- Axis numbers -->
                <text x="222" y="153" font-size="10" font-weight="600" fill="#475569">2</text>
                <text x="110" y="153" font-size="10" font-weight="600" fill="#475569">-2</text>
                <text x="156" y="60" font-size="10" font-weight="600" fill="#475569">3</text>
                <text x="154" y="228" font-size="10" font-weight="600" fill="#475569">-3</text>
              </svg>
            </div>
            <b>கொடுக்கப்பட்ட புள்ளிகள் அமையும் இடம்:</b><br>
            • <b>A(2, 3):</b> இரு ஆயத்தொலைவுகளும் மிகை (+, +) &nbsp;⇒&nbsp; <b>முதல் காற்பகுதி (Quadrant I)</b><br>
            • <b>B(-2, 3):</b> x குறை, y மிகை (-, +) &nbsp;⇒&nbsp; <b>இரண்டாம் காற்பகுதி (Quadrant II)</b><br>
            • <b>C(-2, -3):</b> இரு ஆயத்தொலைவுகளும் குறை (-, -) &nbsp;⇒&nbsp; <b>மூன்றாம் காற்பகுதி (Quadrant III)</b><br>
            • <b>D(2, -3):</b> x மிகை, y குறை (+, -) &nbsp;⇒&nbsp; <b>நான்காம் காற்பகுதி (Quadrant IV)</b><br><br>
            <div style="padding:10px 14px; background:#f0fdf4; border-left:4px solid #16a34a; border-radius:6px; font-weight:700; color:#15803d;">
              A: முதல் காற்பகுதி | B: இரண்டாம் காற்பகுதி | C: மூன்றாம் காற்பகுதி | D: நான்காம் காற்பகுதி
            </div>
          </div>`,
          audioScript: "கார்ட்டீசியன் தளத்தில்: புள்ளி A(2, 3) இரண்டும் மிகை எண்கள் என்பதால் முதல் காற்பகுதியில் அமையும். புள்ளி B(-2, 3) எக்ஸ் குறை, ஒய் மிகை என்பதால் இரண்டாம் காற்பகுதியில் அமையும். புள்ளி C(-2, -3) இரண்டும் குறை எண்கள் என்பதால் மூன்றாம் காற்பகுதியில் அமையும். புள்ளி D(2, -3) எக்ஸ் மிகை, ஒய் குறை என்பதால் நான்காம் காற்பகுதியில் அமையும்."
        }

      ]
    }
  ]
};
