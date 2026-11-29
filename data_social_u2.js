// 10-ஆம் வகுப்பு சமூக அறிவியல் - புவியியல் அலகு 1: இந்தியா - அமைவிடம், நிலத்தோற்றம் மற்றும் வடிகாலமைப்பு
// தமிழ்நாடு அரசு சமச்சீர் கல்வி வினா-விடை வழிகாட்டி

const SOCIAL_UNIT_2_DATA = {
  unitId: "soc_g1",
  unitName: "புவியியல் 1: இந்தியா - அமைவிடம், நிலத்தோற்றம் மற்றும் வடிகாலமைப்பு",
  subject: "சமூக அறிவியல் (Social Science)",
  syllabus: "தமிழ்நாடு அரசு சமச்சீர் கல்வி 10-ஆம் வகுப்பு சமூக அறிவியல் - புவியியல்",

  // முக்கிய புவியியல் குறிப்புகள்
  geoHighlights: [
    { title: "மொத்த பரப்பளவு", val: "32,87,263 சதுர கிலோமீட்டர் (உலகின் 7-வது பெரிய நாடு, ஆசியாவில் 2-வது இடம்)" },
    { title: "நில எல்லைகள்", val: "15,200 கி.மீ (வடக்கே சீனா, நேபாளம், பூடான்; மேற்கே பாகிஸ்தான்; கிழக்கே வங்கதேசம், மியான்மர்)" },
    { title: "கடற்கரை நீளம்", val: "7,516.6 கி.மீ (தீவுக் கூட்டங்களையும் சேர்த்து; முதன்மை நிலப்பரப்பு 6,100 கி.மீ)" },
    { title: "திட்ட தீர்க்கரேகை (IST)", val: "82° 30' கிழக்கு தீர்க்கரேகை (மிர்சாபூர் / அலகாபாத் வழியே செல்கிறது - GMT + 5 மணி 30 நிமிடம்)" }
  ],

  subSections: [
    // -------------------------------------------------------------
    // பகுதி 1: இந்தியாவின் அமைவிடம், பரப்பளவு மற்றும் எல்லைகள்
    // -------------------------------------------------------------
    {
      id: "sec_soc_2_1",
      title: "பகுதி 1: அமைவிடம், பரப்பளவு மற்றும் எல்லைகள்",
      author: "புவியியல் - அலகு 1",
      questions: [
        {
          id: "soc_2_1",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examTag: "அரசு மாதிரி",
          q: "இந்தியாவின் தென்கோடி முனை எவ்வாறு அழைக்கப்படுகிறது?",
          options: ["அ) கன்னியாகுமரி", "ஆ) இந்திரா முனை (Indira Point)", "இ) இந்திரா கோல்", "ஈ) கட்ச் வளைகுடா"],
          ans: "விடை: <strong>ஆ) இந்திரா முனை (Indira Point)</strong>. அந்தமான் நிக்கோபார் தீவுக் கூட்டத்தில் 6°45' வட அட்சத்தில் அமைந்துள்ள 'இந்திரா முனை' (பிக்மேலியன் முனை) இந்தியாவின் தென்கோடி முனையாகும். (இந்திய நிலப்பகுதியின் தென்கோடி முனை கன்னியாகுமரி ஆகும்).",
          ansTamil: "இந்தியாவின் தென்கோடி முனை அந்தமானில் உள்ள இந்திரா முனை ஆகும்."
        },
        {
          id: "soc_2_2",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examYear: "2023",
          examTag: "2023*",
          q: "இந்திய திட்ட நேரமானது (IST) எந்த தீர்க்கரேகையை அடிப்படையாகக் கொண்டு கணக்கிடப்படுகிறது?",
          options: ["அ) 80° கிழக்கு", "ஆ) 82°30' கிழக்கு", "இ) 85° கிழக்கு", "ஈ) 0° கிரீன்விச்"],
          ans: "விடை: <b>ஆ) 82°30' கிழக்கு தீர்க்கரேகை</b>. இது மிர்சாபூர் (உத்தரப் பிரதேசம்) வழியே செல்கிறது. இது கிரீன்விச் சராசரி நேரத்தை விட 5 மணி நேரம் 30 நிமிடம் முன்னதாக உள்ளது.",
          ansTamil: "இந்தியாவின் திட்ட தீர்க்கரேகை 82°30' கிழக்கு ஆகும்."
        },
        {
          id: "soc_2_mcq_3",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "காஷ்மீர் முதல் கன்னியாகுமரி வரையிலான இந்தியாவின் வடக்கு-தெற்கு நீளம் எவ்வளவு?",
          options: ["அ) 2,933 கி.மீ", "ஆ) 3,214 கி.மீ", "இ) 3,500 கி.மீ", "ஈ) 3,000 கி.மீ"],
          ans: "விடை: <b>ஆ) 3,214 கி.மீ</b>. இந்தியாவின் வடக்கு-தெற்கு பரவல் 3,214 கி.மீ ஆகும்.",
          ansTamil: "வடக்கு-தெற்கு நீளம் 3,214 கி.மீ."
        },
        {
          id: "soc_2_mcq_4",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "இந்திய நிலப்பகுதியின் தென்கோடி முனை எது?",
          options: ["அ) இந்திரா முனை", "ஆ) கன்னியாகுமரி (முனை குமரி)", "இ) இராமேஸ்வரம்", "ஈ) கோவளம்"],
          ans: "விடை: <b>ஆ) கன்னியாகுமரி (முனை குமரி)</b>. இந்திய நிலப்பரப்பின் தென்கோடி முனை கன்னியாகுமரி (8° 4' வட அட்சம்) ஆகும்.",
          ansTamil: "நிலப்பரப்பின் தென்கோடி கன்னியாகுமரி."
        },
        {
          id: "soc_2_mcq_5",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "தென்னிந்தியாவின் மிக உயரமான சிகரம் எது?",
          options: ["அ) தொட்டபெட்டா", "ஆ) ஆனைமுடி", "இ) மகேந்திரகிரி", "ஈ) கல்சுபாய்"],
          ans: "விடை: <b>ஆ) ஆனைமுடி</b>. ஆனைமலைத் தொடரில் உள்ள ஆனைமுடி (2,695 மீ) தென்னிந்தியாவின் உயரமான சிகரமாகும்.",
          ansTamil: "ஆனைமுடி தென்னிந்தியாவின் உயரமான சிகரம்."
        },
        {
          id: "soc_2_mcq_6",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "வட இந்தியப் பெரும் சமவெளியில் காணப்படும் பழைய வண்டல் மண் படிவுகள் எவ்வாறு அழைக்கப்படுகின்றன?",
          options: ["அ) பாபர்", "ஆ) தராய்", "இ) பாங்கர் (Bhangar)", "ஈ) காதர் (Khadar)"],
          ans: "விடை: <b>இ) பாங்கர் (Bhangar)</b>. மேட்டு நிலங்களில் காணப்படும் பழைய வண்டல் மண் படிவுகள் பாங்கர் எனப்படும்.",
          ansTamil: "பழைய வண்டல் மண் பாங்கர் எனப்படும்."
        },
        {
          id: "soc_2_mcq_7",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "வெள்ளப் பெருக்குச் சமவெளிகளில் ஆண்டுதோறும் படிய வைக்கப்படும் புதிய வண்டல் மண் படிவுகள் எவ்வாறு அழைக்கப்படுகின்றன?",
          options: ["அ) பாங்கர்", "ஆ) காதர் (Khadar)", "இ) தராய்", "ஈ) பாபர்"],
          ans: "விடை: <b>ஆ) காதர் (Khadar)</b>. புதிய வண்டல் மண் படிவுகள் காதர் அல்லது பெட் நிலம் எனப்படும்.",
          ansTamil: "புதிய வண்டல் மண் காதர் எனப்படும்."
        },
        {
          id: "soc_2_mcq_8",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "இந்தியாவையும் இலங்கையையும் பிரிக்கும் குறுகிய ஆழமற்ற கடல் பகுதி எது?",
          options: ["அ) பத்து டிகிரி கால்வாய்", "ஆ) பால்க் நீரிணை மற்றும் மன்னார் வளைகுடா", "இ) டங்கன் பாசேஜ்", "ஈ) கிரேட் சேனல்"],
          ans: "விடை: <b>ஆ) பால்க் நீரிணை மற்றும் மன்னார் வளைகுடா</b>. பால்க் நீரிணை இந்தியாவையும் இலங்கையையும் பிரிக்கிறது.",
          ansTamil: "பால்க் நீரிணை இலங்கையைப் பிரிக்கிறது."
        },
        {
          id: "soc_2_mcq_9",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "அடிக்கடி தனது போக்கை மாற்றி வெள்ளப்பெருக்கை ஏற்படுத்துவதால் 'பீகாரின் துயரம்' என்று அழைக்கப்படும் ஆறு எது?",
          options: ["அ) காக்ரா", "ஆ) கண்டக்", "இ) கோசி", "ஈ) தாமோதர்"],
          ans: "விடை: <b>இ) கோசி</b>. கோசி ஆறு பீகாரின் துயரம் என அழைக்கப்படுகிறது.",
          ansTamil: "கோசி ஆறு பீகாரின் துயரம் ஆகும்."
        },
        {
          id: "soc_2_mcq_10",
          type: "1m",
          mark: "1 மதிப்பெண்",
          q: "குஜராத்தின் ரான் ஆஃப் கட்ச் முதல் அருணாச்சலப் பிரதேசம் வரையிலான இந்தியாவின் கிழக்கு-மேற்கு பரவல் எவ்வளவு?",
          options: ["அ) 2,933 கி.மீ", "ஆ) 3,214 கி.மீ", "இ) 3,100 கி.மீ", "ஈ) 2,800 கி.மீ"],
          ans: "விடை: <b>அ) 2,933 கி.மீ</b>. இந்தியாவின் கிழக்கு-மேற்கு நீளம் 2,933 கி.மீ ஆகும்.",
          ansTamil: "கிழக்கு-மேற்கு நீளம் 2,933 கி.மீ."
        },
        {
          id: "soc_2_3",
          type: "2m",
          mark: "2 மதிப்பெண்",
          examYear: "2022",
          examTag: "2022*",
          isImportant: true,
          q: "இந்திய திட்டநேரத்தின் முக்கியத்துவம் பற்றி கூறுக. <br><span style='font-size:13.5px; color:var(--text-muted); font-weight:600;'>(அல்லது) இந்திய திட்ட நேரம் எவ்வாறு கணக்கிடப்படுகிறது?</span>",
          ans: `<div style="line-height:1.8;">
            <b>இந்திய திட்டநேரத்தின் முக்கியத்துவம் மற்றும் கணக்கீடு:</b><br><br>
            <b>1. நேர வேறுபாடு:</b> இந்தியாவின் கிழக்கே உள்ள அருணாச்சல பிரதேசத்திற்கும், மேற்கே உள்ள குஜராத்திற்கும் இடையே உள்ள தீர்க்கரேகை வேறுபாட்டால், சூரியன் உதயமாகும் நேரத்தில் சுமார் <b>2 மணி நேரம்</b> வேறுபாடு ஏற்படுகிறது.<br><br>
            <b>2. மத்திய தீர்க்கரேகை:</b> இந்த நேர குழப்பத்தைத் தவிர்ப்பதற்காக, இந்தியாவின் மத்திய பகுதி வழியாகச் செல்லும் <b>82°30' கிழக்கு தீர்க்கரேகை (82.5° E)</b> இந்தியாவின் திட்ட தீர்க்கரேகையாக எடுத்துக் கொள்ளப்பட்டுள்ளது.<br><br>
            <b>3. அமைவிடம்:</b> இத்தீர்க்கரேகை உத்தரப்பிரதேச மாநிலத்திலுள்ள <b>மிர்சாபூர் (அலகாபாத்)</b> வழியாகச் செல்கிறது.<br><br>
            <b>4. திட்ட நேரம்:</b> இந்த தீர்க்கரேகையின் உள்ளூர் நேரமே இந்தியா முழுவதும் <b>இந்திய திட்ட நேரமாக (IST)</b> பின்பற்றப்படுகிறது.<br><br>
            <b>5. GMT ஒப்பீடு:</b> இந்திய திட்ட நேரமானது கிரீன்விச் திட்ட நேரத்தை (Greenwich Meridian Time - GMT) விட <b>5 மணி 30 நிமிடங்கள்</b> முன்னதாக இருக்கும் (+5:30 மணி).
          </div>`,
          ansTamil: "அருணாச்சலப் பிரதேசத்திற்கும் குஜராத்திற்கும் 2 மணி நேர வித்தியாசம் உள்ளதால் 82°30' E மிர்சாபூர் தீர்க்கரேகை திட்ட நேரமாக (GMT+5:30) பின்பற்றப்படுகிறது.",
          blackboard: {
            title: "இந்திய திட்டநேரத்தின் முக்கியத்துவம் (Indian Standard Time - IST)",
            engTitle: "Importance of Indian Standard Time & Calculation",
            steps: [
              {
                stepNum: 1,
                badge: "① நேர வேறுபாடு (2 மணி நேரம்)",
                badgeEn: "① Time Difference (2 Hours)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">1. நேர வேறுபாடு (Time Difference)</div>
                  <div class="bb-box-cyan">
                    <div class="bb-box-title" style="color:#67e8f9;">கிழக்கு - மேற்கு தீர்க்கரேகை இடைவெளி:</div>
                    <div class="bb-line" style="font-size:15px; color:#ffffff; margin:6px 0; line-height:1.6;">
                      • மேற்கே குஜராத்: <b>68° 7' E</b><br>
                      • கிழக்கே அருணாச்சல பிரதேசம்: <b>97° 25' E</b><br>
                      • தீர்க்கரேகை வேறுபாடு: சுமார் <b>30° (29° 18')</b>
                    </div>
                    <div class="bb-pill-cyan" style="font-size:15px; font-weight:800; color:#fde047; margin-top:6px;">
                      சூரியன் உதயமாகும் நேரத்தில் சுமார் 2 மணி நேரம் வேறுபாடு ஏற்படுகிறது!
                    </div>
                  </div>
                `,
                audioScriptTa: "படி ஒன்று: நேர வேறுபாடு. இந்தியாவின் கிழக்கே உள்ள அருணாச்சல பிரதேசத்திற்கும், மேற்கே உள்ள குஜராத்திற்கும் இடையே உள்ள தீர்க்கரேகை வேறுபாட்டால், சூரியன் உதயமாகும் நேரத்தில் சுமார் இரண்டு மணி நேரம் வேறுபாடு ஏற்படுகிறது.",
                audioScriptEn: "Point 1: Time Difference. Due to the longitudinal difference of about 30 degrees between Arunachal Pradesh in the east and Gujarat in the west, there is a time difference of about 2 hours in sunrise."
              },
              {
                stepNum: 2,
                badge: "② மத்திய தீர்க்கரேகை (82°30' E)",
                badgeEn: "② Standard Meridian (82°30' E)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">2. மத்திய தீர்க்கரேகை (Standard Meridian)</div>
                  <div class="bb-box-blue">
                    <div class="bb-line" style="font-size:15px; color:#ffffff; line-height:1.6;">
                      நாட்டின் பல்வேறு பகுதிகளில் ஏற்படும் நேரக் குழப்பத்தைத் தவிர்ப்பதற்காக:
                    </div>
                    <div class="bb-line" style="font-size:20px; font-weight:800; color:#fde047; margin:8px 0;">
                      82° 30' கிழக்கு தீர்க்கரேகை (82.5° E)
                    </div>
                    <div class="bb-pill-cyan" style="font-size:14px; color:#ffffff; font-weight:700;">
                      இந்தியாவின் மத்திய திட்ட தீர்க்கரேகையாக எடுத்துக் கொள்ளப்பட்டுள்ளது.
                    </div>
                  </div>
                `,
                audioScriptTa: "படி இரண்டு: மத்திய தீர்க்கரேகை. இந்த நேர குழப்பத்தைத் தவிர்ப்பதற்காக, இந்தியாவின் மத்திய பகுதி வழியாகச் செல்லும் 82 டிகிரி 30 கலை கிழக்கு தீர்க்கரேகை, இந்தியாவின் திட்ட தீர்க்கரேகையாக எடுத்துக் கொள்ளப்பட்டுள்ளது.",
                audioScriptEn: "Point 2: Standard Meridian. To avoid time confusion across states, the 82 degrees 30 minutes East longitude passing centrally through India is taken as the Standard Meridian."
              },
              {
                stepNum: 3,
                badge: "③ அமைவிடம் (மிர்சாபூர் / உ.பி)",
                badgeEn: "③ Location (Mirzapur, UP)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">3. அமைவிடம் (Geographical Route)</div>
                  <div class="bb-box-yellow">
                    <div class="bb-line" style="font-size:16px; color:#ffffff; line-height:1.6;">
                      📍 இத்தீர்க்கரேகை உத்தரப்பிரதேச மாநிலத்திலுள்ள <b>மிர்சாபூர் (அலகாபாத்)</b> வழியாகச் செல்கிறது.
                    </div>
                    <div style="background:rgba(0,0,0,0.3); padding:8px 12px; border-radius:8px; margin-top:8px; font-size:14px; color:#fde047;">
                      உத்தரப் பிரதேசம், மத்தியப் பிரதேசம், சத்தீஸ்கர், ஒடிசா மற்றும் ஆந்திரப் பிரதேசம் வழியே கடந்து செல்கிறது.
                    </div>
                  </div>
                `,
                audioScriptTa: "படி மூன்று: அமைவிடம். இத்தீர்க்கரேகை உத்தரப்பிரதேச மாநிலத்திலுள்ள மிர்சாபூர் மற்றும் அலகாபாத் வழியாகச் செல்கிறது.",
                audioScriptEn: "Point 3: Location. This standard meridian passes through Mirzapur near Prayagraj in the state of Uttar Pradesh."
              },
              {
                stepNum: 4,
                badge: "④ திட்ட நேரம் (IST)",
                badgeEn: "④ Indian Standard Time (IST)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">4. திட்ட நேரம் (Indian Standard Time)</div>
                  <div class="bb-box-green">
                    <div class="bb-line" style="font-size:16px; color:#ffffff; line-height:1.6;">
                      இந்த மத்திய தீர்க்கரேகையின் உள்ளூர் தல நேரமே:
                    </div>
                    <div class="bb-line" style="font-size:22px; font-weight:800; color:#86efac; margin:8px 0;">
                      🇮🇳 இந்திய திட்ட நேரம் (IST)
                    </div>
                    <div class="bb-line" style="font-size:14px; color:#e2e8f0;">
                      இது இந்தியா முழுவதும் அனைத்து நிர்வாகம், இரயில்வே மற்றும் ஊடகங்களுக்கு ஒரே சீரான பொதுவான நேரமாகப் பின்பற்றப்படுகிறது.
                    </div>
                  </div>
                `,
                audioScriptTa: "படி நான்கு: திட்ட நேரம். இந்த தீர்க்கரேகையின் உள்ளூர் நேரமே இந்தியா முழுவதும் இந்திய திட்ட நேரமாக (IST) பின்பற்றப்படுகிறது.",
                audioScriptEn: "Point 4: Standard Time. The local time of this central meridian is officially followed across the entire country as the Indian Standard Time."
              },
              {
                stepNum: 5,
                badge: "⑤ GMT ஒப்பீடு (+5:30 மணி)",
                badgeEn: "⑤ GMT Comparison (+5:30 hrs)",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800;">5. GMT நேர ஒப்பீடு (+5:30 மணி)</div>
                  <div class="bb-box-cyan">
                    <div class="bb-line" style="font-size:15px; color:#ffffff; line-height:1.6;">
                      கிரீன்விச் திட்ட நேரம் (GMT 0°) உடன் ஒப்பீடு:<br>
                      1° தீர்க்கரேகை = 4 நிமிடங்கள்
                    </div>
                    <div class="bb-line" style="font-size:18px; font-weight:800; color:#fde047; margin:6px 0;">
                      82.5° × 4 நிமிடம் = 330 நிமிடங்கள் = 5 மணி 30 நிமிடங்கள்
                    </div>
                    <div class="bb-pill-magenta" style="font-size:18px; font-weight:800; color:#ffffff; text-align:center; margin-top:8px;">
                      IST = GMT + 5 மணி 30 நிமிடங்கள் (முன்னதாக இருக்கும்)
                    </div>
                  </div>
                `,
                audioScriptTa: "படி ஐந்து: ஜி.எம்.டி ஒப்பீடு. இந்திய திட்ட நேரமானது கிரீன்விச் திட்ட நேரத்தை விட 5 மணி 30 நிமிடங்கள் முன்னதாக இருக்கும். அதாவது ஜி.எம்.டி கூட்டல் 5 மணி 30 நிமிடங்கள் ஆகும்.",
                audioScriptEn: "Point 5: GMT Comparison. Indian Standard Time is ahead of Greenwich Meridian Time by 5 hours and 30 minutes, written as GMT plus 5:30 hours."
              }
            ]
          }
        },
        {
          id: "soc_2_4",
          type: "2m",
          mark: "2 மதிப்பெண்",
          q: "இந்தியாவின் அண்டை நாடுகள் யாவை?",
          ans: `<div style="line-height:1.8;">
            <b>எல்லைகளைப் பகிர்ந்து கொள்ளும் நாடுகள்:</b><br>
            1. <b>வடமேற்கில்:</b> பாகிஸ்தான், ஆப்கானிஸ்தான்<br>
            2. <b>வடக்கே:</b> சீனா, நேபாளம், பூடான்<br>
            3. <b>கிழக்கே:</b> வங்காளதேசம், மியான்மர்<br>
            4. <b>தெற்கே (கடல் எல்லை):</b> இலங்கை மற்றும் மாலத்தீவுகள்.<br><br>
            <i>(குறிப்பு: இந்தியாவையும் இலங்கையையும் பிரிக்கும் குறுகிய கடல் பகுதி 'பாக் நீரிணை' (Palk Strait) ஆகும்).</i>
          </div>`,
          ansTamil: "பாகிஸ்தான், சீனா, நேபாளம், பூடான், வங்கதேசம், மியான்மர் ஆகியவை நில அண்டை நாடுகள்; இலங்கை கடல் அண்டை நாடு."
        }
      ]
    },

    // -------------------------------------------------------------
    // பகுதி 2: இமயமலை, சமவெளிகள் மற்றும் பீடபூமிகள்
    // -------------------------------------------------------------
    {
      id: "sec_soc_2_2",
      title: "பகுதி 2: இமயமலை, பெரும் சமவெளிகள் & பீடபூமிகள்",
      author: "புவியியல் - அலகு 1",
      questions: [
        {
          id: "soc_2_5",
          type: "2m",
          mark: "2 மதிப்பெண்",
          examYear: "2023",
          examTag: "2023*",
          isImportant: true,
          audioFile: "audio/soc_2_5.mp3",
          audioScript: "மேற்குத் தொடர்ச்சி மலைகள் மற்றும் கிழக்குத் தொடர்ச்சி மலைகள் வேறுபாடுகள். அமைவிடம்: மேற்குத் தொடர்ச்சி மலைகள் தீபகற்ப பீடபூமியின் மேற்கு விளிம்பில் அரபிக் கடலுக்கு இணையாக அமைந்துள்ளது. கிழக்குத் தொடர்ச்சி மலைகள் தீபகற்ப பீடபூமியின் கிழக்கு விளிம்பில் வங்காள விரிகுடாவிற்கு இணையாக அமைந்துள்ளது. மலைத்தொடரின் தன்மை: மேற்குத் தொடர்ச்சி மலைகள் ஒரு தொடர்ச்சியான மலைத்தொடர் ஆகும். கிழக்குத் தொடர்ச்சி மலைகள் ஆறுகளால் அரிக்கப்பட்ட தொடர்ச்சியற்ற மலைத்தொடர் ஆகும். உயரம்: மேற்குத் தொடர்ச்சி மலைகளின் உயரம் அதிகம், ஒன்பது நூறு மீட்டர் முதல் ஆயிரத்து அறுநூறு மீட்டர் வரை. கிழக்குத் தொடர்ச்சி மலைகளின் உயரம் குறைவு, சராசரியாக அறுநூறு மீட்டர் வரை. மிக உயரமான சிகரம்: மேற்குத் தொடர்ச்சி மலையின் உயரமான சிகரம் ஆனைமுடி, இரண்டாயிரத்து அறுநூற்று தொண்ணூற்று ஐந்து மீட்டர். கிழக்குத் தொடர்ச்சி மலைகளின் உயரமான சிகரம் ஜிந்தகடா, ஆயிரத்து அறுநூற்று தொண்ணூறு மீட்டர். மழைப்பொழிவு: மேற்குத் தொடர்ச்சி மலைகள் அதிக மழைப்பொழிவைத் தருகிறது. கிழக்குத் தொடர்ச்சி மலைகள் குறைந்த அளவு மழைப்பொழிவையே தருகிறது.",
          diagramSvg: `<svg viewBox="0 0 900 645" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" style="background:#0b132b; border-radius:16px; border:2px solid #1e293b; box-shadow:0 10px 30px rgba(0,0,0,0.4); font-family:system-ui, -apple-system, 'Mukta Malar', sans-serif;">
  <defs>
    <linearGradient id="wgSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f2b48"/>
      <stop offset="50%" stop-color="#1b4965"/>
      <stop offset="100%" stop-color="#2a6f97"/>
    </linearGradient>
    <linearGradient id="egSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3d2645"/>
      <stop offset="50%" stop-color="#8338ec" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#f77f00" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="wgPeakGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="60%" stop-color="#047857"/>
      <stop offset="100%" stop-color="#064e3b"/>
    </linearGradient>
    <linearGradient id="egPeakGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="60%" stop-color="#d97706"/>
      <stop offset="100%" stop-color="#78350f"/>
    </linearGradient>
    <filter id="cardShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.5"/>
    </filter>
  </defs>

  <!-- Main Title Banner -->
  <rect x="20" y="16" width="860" height="52" rx="12" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <text x="450" y="42" fill="#fde047" font-size="18" font-weight="800" text-anchor="middle">
    ⛰️ படம் 1 &amp; 2: மேற்குத் தொடர்ச்சி மலைகள் vs கிழக்குத் தொடர்ச்சி மலைகள் ஒப்பீடு
  </text>
  <text x="450" y="58" fill="#94a3b8" font-size="12" font-weight="600" text-anchor="middle">
    (10-ஆம் வகுப்பு புவியியல் - அலகு 1 | 2 மதிப்பெண் வரைபட ஒப்பீட்டு விளக்கம்)
  </text>

  <!-- ================= DRAWING 1: WESTERN GHATS ================= -->
  <g transform="translate(20, 80)">
    <!-- Container Card -->
    <rect x="0" y="0" width="420" height="475" rx="14" fill="#0f172a" stroke="#059669" stroke-width="2" filter="url(#cardShadow)"/>
    
    <!-- Title Ribbon -->
    <rect x="0" y="0" width="420" height="42" rx="12" fill="url(#wgPeakGrad)"/>
    <text x="210" y="27" fill="#ffffff" font-size="15" font-weight="800" text-anchor="middle">
      ⛰️ படம் 1: மேற்குத் தொடர்ச்சி மலைகள் (WESTERN GHATS)
    </text>

    <!-- Sky Background for Drawing 1 -->
    <rect x="12" y="50" width="396" height="230" rx="10" fill="url(#wgSky)"/>

    <!-- Rain Clouds & Monsoon Rain (Arabian Sea SW Monsoon) -->
    <g transform="translate(30, 60)">
      <!-- Clouds -->
      <path d="M 20 30 Q 30 15 50 20 Q 65 10 85 20 Q 105 15 115 30 Q 125 45 105 50 L 25 50 Q 10 45 20 30 Z" fill="#64748b" opacity="0.95"/>
      <path d="M 80 25 Q 95 10 115 15 Q 130 5 150 15 Q 170 10 180 25 Q 190 40 170 45 L 85 45 Z" fill="#94a3b8" opacity="0.9"/>
      <!-- Rain drops/arrows -->
      <line x1="40" y1="58" x2="30" y2="90" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,4"/>
      <line x1="60" y1="58" x2="50" y2="95" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,4"/>
      <line x1="85" y1="58" x2="75" y2="100" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,4"/>
      <line x1="110" y1="58" x2="100" y2="95" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,4"/>
      <line x1="135" y1="58" x2="125" y2="90" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,4"/>
      <line x1="160" y1="58" x2="150" y2="85" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,4"/>
      
      <!-- Rainfall Badge -->
      <rect x="65" y="60" width="150" height="22" rx="6" fill="#0284c7" opacity="0.9"/>
      <text x="140" y="75" fill="#ffffff" font-size="11" font-weight="700" text-anchor="middle">🌧️ அதிக தென்மேற்கு மழை</text>
    </g>

    <!-- Continuous Mountain Range (Unbroken Tall Wall) -->
    <!-- Background Ridge -->
    <path d="M 12 240 L 40 160 L 90 190 L 140 140 L 190 175 L 240 120 L 300 165 L 350 130 L 408 190 L 408 280 L 12 280 Z" fill="#047857" opacity="0.6"/>

    <!-- Foreground Solid Continuous Mountain Ridge -->
    <path d="M 12 280 L 12 230 Q 50 160 85 180 T 160 160 T 235 110 T 310 150 T 380 140 L 408 170 L 408 280 Z" fill="url(#wgPeakGrad)"/>

    <!-- Highlight Wall line showing Continuous Mountain Wall -->
    <path d="M 12 225 Q 50 155 85 175 T 160 155 T 235 105 T 310 145 T 380 135 L 408 165" fill="none" stroke="#6ee7b7" stroke-width="3"/>

    <!-- Highest Peak Flag: ANAMUDI 2695 m -->
    <g transform="translate(235, 105)">
      <!-- Flagpole -->
      <line x1="0" y1="0" x2="0" y2="-45" stroke="#fde047" stroke-width="2.5"/>
      <!-- Flag -->
      <polygon points="0,-45 28,-36 0,-27" fill="#ef4444"/>
      <!-- Summit Node -->
      <circle cx="0" cy="0" r="4.5" fill="#fde047"/>
      <!-- Label Tag -->
      <rect x="-75" y="-72" width="150" height="24" rx="6" fill="#1e293b" stroke="#fde047" stroke-width="1.5"/>
      <text x="0" y="-56" fill="#fde047" font-size="11.5" font-weight="800" text-anchor="middle">🚩 ஆனைமுடி (2695 மீ)</text>
    </g>

    <!-- Western Edge Arabian Sea Label -->
    <rect x="22" y="235" width="115" height="36" rx="6" fill="#0369a1" stroke="#38bdf8" stroke-width="1"/>
    <text x="79" y="250" fill="#ffffff" font-size="11" font-weight="800" text-anchor="middle">🌊 அரபிக் கடல்</text>
    <text x="79" y="264" fill="#bae6fd" font-size="9.5" font-weight="700" text-anchor="middle">(மேற்கு விளிம்பு)</text>

    <!-- Elevation Marker Badge -->
    <rect x="260" y="235" width="138" height="36" rx="6" fill="#064e3b" stroke="#34d399" stroke-width="1"/>
    <text x="329" y="250" fill="#a7f3d0" font-size="10.5" font-weight="800" text-anchor="middle">📏 உயரம் அதிகம்</text>
    <text x="329" y="264" fill="#ffffff" font-size="10" font-weight="700" text-anchor="middle">900 மீ – 1600 மீ</text>

    <!-- Key Bullet Summary Points Inside Drawing 1 -->
    <g transform="translate(16, 292)">
      <rect x="0" y="0" width="388" height="170" rx="10" fill="#1e293b" stroke="#334155" stroke-width="1"/>
      
      <text x="14" y="24" fill="#34d399" font-size="13" font-weight="800">✅ முக்கிய அம்சங்கள் (5 வேறுபாடுகள்):</text>
      
      <text x="14" y="48" fill="#e2e8f0" font-size="12" font-weight="600">1. <tspan fill="#38bdf8" font-weight="700">அமைவிடம்:</tspan> மேற்கு விளிம்பில் அரபிக் கடலுக்கு இணை.</text>
      <text x="14" y="72" fill="#e2e8f0" font-size="12" font-weight="600">2. <tspan fill="#34d399" font-weight="700">தன்மை:</tspan> <tspan fill="#6ee7b7" font-weight="800">தொடர்ச்சியான</tspan> மலைத்தொடர் (பிளவுகள் இல்லை).</text>
      <text x="14" y="96" fill="#e2e8f0" font-size="12" font-weight="600">3. <tspan fill="#fde047" font-weight="700">உயரம்:</tspan> அதிகம் (900 மீ முதல் 1600 மீ வரை).</text>
      <text x="14" y="120" fill="#e2e8f0" font-size="12" font-weight="600">4. <tspan fill="#f87171" font-weight="700">உயரமான சிகரம்:</tspan> <tspan fill="#fde047" font-weight="800">ஆனைமுடி (2695 மீ)</tspan>.</text>
      <text x="14" y="144" fill="#e2e8f0" font-size="12" font-weight="600">5. <tspan fill="#60a5fa" font-weight="700">மழைப்பொழிவு:</tspan> <tspan fill="#93c5fd" font-weight="800">அதிக மழைப்பொழிவைத்</tspan> தருகிறது.</text>
    </g>
  </g>

  <!-- ================= DRAWING 2: EASTERN GHATS ================= -->
  <g transform="translate(460, 80)">
    <!-- Container Card -->
    <rect x="0" y="0" width="420" height="475" rx="14" fill="#0f172a" stroke="#d97706" stroke-width="2" filter="url(#cardShadow)"/>
    
    <!-- Title Ribbon -->
    <rect x="0" y="0" width="420" height="42" rx="12" fill="url(#egPeakGrad)"/>
    <text x="210" y="27" fill="#ffffff" font-size="15" font-weight="800" text-anchor="middle">
      🏞️ படம் 2: கிழக்குத் தொடர்ச்சி மலைகள் (EASTERN GHATS)
    </text>

    <!-- Sky Background for Drawing 2 -->
    <rect x="12" y="50" width="396" height="230" rx="10" fill="url(#egSky)"/>

    <!-- Light Clouds & Low Rainfall (Rain shadow) -->
    <g transform="translate(40, 60)">
      <path d="M 20 25 Q 35 15 50 20 Q 65 12 80 20 Q 95 18 100 28 Q 105 38 90 40 L 25 40 Z" fill="#cbd5e1" opacity="0.6"/>
      <rect x="120" y="60" width="130" height="22" rx="6" fill="#78350f" opacity="0.9"/>
      <text x="185" y="75" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">⛅ குறைந்த மழைப்பொழிவு</text>
    </g>

    <!-- Discontinuous Broken Hills with River Gaps -->
    <!-- Broken Hill 1 (North - near Mahanadi) -->
    <path d="M 12 280 L 12 220 Q 35 160 65 175 Q 95 190 105 240 L 105 280 Z" fill="url(#egPeakGrad)"/>
    <path d="M 12 215 Q 35 155 65 170 Q 95 185 105 235" fill="none" stroke="#fde047" stroke-width="2.5"/>

    <!-- River Gap 1: Mahanadi -->
    <path d="M 105 250 Q 118 240 128 280" fill="none" stroke="#38bdf8" stroke-width="4"/>
    <text x="116" y="228" fill="#38bdf8" font-size="9" font-weight="800" text-anchor="middle">மகாநதி</text>

    <!-- Broken Hill 2 (Central - with Jindhagada Peak) -->
    <path d="M 128 280 L 132 240 Q 170 145 205 150 Q 240 155 260 240 L 260 280 Z" fill="url(#egPeakGrad)"/>
    <path d="M 132 235 Q 170 140 205 145 Q 240 150 260 235" fill="none" stroke="#fde047" stroke-width="2.5"/>

    <!-- Highest Peak Flag: JINDHAGADA 1690 m -->
    <g transform="translate(205, 145)">
      <line x1="0" y1="0" x2="0" y2="-40" stroke="#fde047" stroke-width="2.5"/>
      <polygon points="0,-40 26,-32 0,-24" fill="#ea580c"/>
      <circle cx="0" cy="0" r="4.5" fill="#fde047"/>
      <rect x="-72" y="-66" width="144" height="24" rx="6" fill="#1e293b" stroke="#f97316" stroke-width="1.5"/>
      <text x="0" y="-50" fill="#fed7aa" font-size="11.5" font-weight="800" text-anchor="middle">🚩 ஜிந்தகடா (1690 மீ)</text>
    </g>

    <!-- River Gap 2: Godavari & Krishna -->
    <path d="M 260 245 Q 275 230 288 280" fill="none" stroke="#38bdf8" stroke-width="5"/>
    <text x="274" y="222" fill="#38bdf8" font-size="8.5" font-weight="800" text-anchor="middle">கோதாவரி /</text>
    <text x="274" y="233" fill="#38bdf8" font-size="8.5" font-weight="800" text-anchor="middle">கிருஷ்ணா</text>

    <!-- Broken Hill 3 (South - Cauvery dissected) -->
    <path d="M 288 280 L 292 235 Q 325 180 355 190 Q 380 200 408 245 L 408 280 Z" fill="url(#egPeakGrad)"/>
    <path d="M 292 230 Q 325 175 355 185 Q 380 195 408 240" fill="none" stroke="#fde047" stroke-width="2.5"/>

    <!-- River Gap 3: Cauvery label -->
    <text x="375" y="225" fill="#38bdf8" font-size="9" font-weight="800" text-anchor="middle">காவேரி ➔</text>

    <!-- Broken Chain Banner Indicator -->
    <rect x="90" y="105" width="230" height="24" rx="6" fill="#78350f" stroke="#f59e0b" stroke-width="1"/>
    <text x="205" y="121" fill="#fef08a" font-size="11" font-weight="800" text-anchor="middle">⚡ ஆறுகளால் அரிக்கப்பட்ட பிளவுகள்</text>

    <!-- Eastern Edge Bay of Bengal Label -->
    <rect x="22" y="235" width="115" height="36" rx="6" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1"/>
    <text x="79" y="250" fill="#ffffff" font-size="11" font-weight="800" text-anchor="middle">🌊 வங்க விரிகுடா</text>
    <text x="79" y="264" fill="#bfdbfe" font-size="9.5" font-weight="700" text-anchor="middle">(கிழக்கு விளிம்பு)</text>

    <!-- Elevation Marker Badge -->
    <rect x="260" y="235" width="138" height="36" rx="6" fill="#451a03" stroke="#f59e0b" stroke-width="1"/>
    <text x="329" y="250" fill="#fef08a" font-size="10.5" font-weight="800" text-anchor="middle">📏 உயரம் குறைவு</text>
    <text x="329" y="264" fill="#ffffff" font-size="10" font-weight="700" text-anchor="middle">சராசரி 600 மீ</text>

    <!-- Key Bullet Summary Points Inside Drawing 2 -->
    <g transform="translate(16, 292)">
      <rect x="0" y="0" width="388" height="170" rx="10" fill="#1e293b" stroke="#334155" stroke-width="1"/>
      
      <text x="14" y="24" fill="#fbbf24" font-size="13" font-weight="800">✅ முக்கிய அம்சங்கள் (5 வேறுபாடுகள்):</text>
      
      <text x="14" y="48" fill="#e2e8f0" font-size="12" font-weight="600">1. <tspan fill="#38bdf8" font-weight="700">அமைவிடம்:</tspan> கிழக்கு விளிம்பில் வங்காள விரிகுடாவிற்கு இணை.</text>
      <text x="14" y="72" fill="#e2e8f0" font-size="12" font-weight="600">2. <tspan fill="#f59e0b" font-weight="700">தன்மை:</tspan> <tspan fill="#fcd34d" font-weight="800">தொடர்ச்சியற்ற</tspan> மலைத்தொடர் (ஆறுகளால் அரிக்கப்பட்டது).</text>
      <text x="14" y="96" fill="#e2e8f0" font-size="12" font-weight="600">3. <tspan fill="#fde047" font-weight="700">உயரம்:</tspan> குறைவு (சராசரியாக 600 மீ வரை).</text>
      <text x="14" y="120" fill="#e2e8f0" font-size="12" font-weight="600">4. <tspan fill="#f87171" font-weight="700">உயரமான சிகரம்:</tspan> <tspan fill="#fed7aa" font-weight="800">ஜிந்தகடா (1690 மீ)</tspan>.</text>
      <text x="14" y="144" fill="#e2e8f0" font-size="12" font-weight="600">5. <tspan fill="#60a5fa" font-weight="700">மழைப்பொழிவு:</tspan> <tspan fill="#fed7aa" font-weight="800">குறைந்த அளவு மழைப்பொழிவையே</tspan> தருகிறது.</text>
    </g>
  </g>

  <!-- Peninsula India Junction Overview Footer -->
  <g transform="translate(20, 565)">
    <rect x="0" y="0" width="860" height="65" rx="10" fill="#0f172a" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="430" y="26" fill="#60a5fa" font-size="13.5" font-weight="800" text-anchor="middle">
      📍 இரு மலைகளும் சந்திக்கும் இடம்: நீலகிரி மலைகள் (Nilgiri Hills, Tamil Nadu)
    </text>
    <text x="430" y="48" fill="#cbd5e1" font-size="11.5" font-weight="600" text-anchor="middle">
      தீபகற்ப இந்தியாவில் மேற்குத் தொடர்ச்சி மலைகளும் கிழக்குத் தொடர்ச்சி மலைகளும் நீலகிரி மலையில் ஒன்றாக இணைகின்றன!
    </text>
  </g>
</svg>`,
          diagramCaption: "படம் 1 & 2: மேற்குத் தொடர்ச்சி மலைகள் (தொடர்ச்சியானது, ஆனைமுடி 2695 மீ) மற்றும் கிழக்குத் தொடர்ச்சி மலைகள் (தொடர்ச்சியற்றது, ஜிந்தகடா 1690 மீ) ஒப்பீட்டு வரைபடங்கள்",
          q: "வேறுபடுத்துக: மேற்குத் தொடர்ச்சி மலைகள் மற்றும் கிழக்குத் தொடர்ச்சி மலைகள்.",
          ans: `<div style="line-height:1.7;">
            <div style="font-weight:800; color:var(--text-main); margin-bottom:10px; font-size:15px;">
              ⛰️ மேற்குத் தொடர்ச்சி மலைகள் மற்றும் 🏞️ கிழக்குத் தொடர்ச்சி மலைகள் வேறுபாடுகள்:
            </div>
            <!-- Mobile-Friendly Comparison Table -->
            <div style="overflow-x:auto; -webkit-overflow-scrolling:touch; border-radius:10px; border:1px solid var(--border); margin-top:8px;">
              <table style="width:100%; border-collapse:collapse; font-size:13.5px; text-align:left; min-width:320px;">
                <thead>
                  <tr style="background:linear-gradient(90deg, #1e3a8a, #065f46); color:#ffffff;">
                    <th style="padding:10px 12px; width:20%; border-right:1px solid rgba(255,255,255,0.15);">வேறுபாடு</th>
                    <th style="padding:10px 12px; width:40%; color:#93c5fd; border-right:1px solid rgba(255,255,255,0.15);">⛰️ மேற்குத் தொடர்ச்சி மலைகள்</th>
                    <th style="padding:10px 12px; width:40%; color:#86efac;">🏞️ கிழக்குத் தொடர்ச்சி மலைகள்</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style="background:var(--bg-card); border-bottom:1px solid var(--border);">
                    <td style="padding:9px 12px; font-weight:700; color:var(--primary); border-right:1px solid var(--border);">அமைவிடம்</td>
                    <td style="padding:9px 12px; border-right:1px solid var(--border);">தீபகற்ப பீடபூமியின் <b>மேற்கு விளிம்பில்</b>, அரபிக் கடலுக்கு இணையாக அமைந்துள்ளது.</td>
                    <td style="padding:9px 12px;">தீபகற்ப பீடபூமியின் <b>கிழக்கு விளிம்பில்</b>, வங்காள விரிகுடாவிற்கு இணையாக அமைந்துள்ளது.</td>
                  </tr>
                  <tr style="background:var(--bg-page); border-bottom:1px solid var(--border);">
                    <td style="padding:9px 12px; font-weight:700; color:var(--primary); border-right:1px solid var(--border);">தன்மை</td>
                    <td style="padding:9px 12px; border-right:1px solid var(--border);">இது ஒரு <b>தொடர்ச்சியான</b> மலைத்தொடர் ஆகும்.</td>
                    <td style="padding:9px 12px;">இது ஆறுகளால் அரிக்கப்பட்ட <b>தொடர்ச்சியற்ற</b> மலைத்தொடர் ஆகும்.</td>
                  </tr>
                  <tr style="background:var(--bg-card); border-bottom:1px solid var(--border);">
                    <td style="padding:9px 12px; font-weight:700; color:var(--primary); border-right:1px solid var(--border);">உயரம்</td>
                    <td style="padding:9px 12px; border-right:1px solid var(--border);"><b>உயரம் அதிகம்</b> (900 மீ முதல் 1600 மீ வரை).</td>
                    <td style="padding:9px 12px;"><b>உயரம் குறைவு</b> (சராசரியாக 600 மீ வரை).</td>
                  </tr>
                  <tr style="background:var(--bg-page); border-bottom:1px solid var(--border);">
                    <td style="padding:9px 12px; font-weight:700; color:var(--primary); border-right:1px solid var(--border);">சிகரம்</td>
                    <td style="padding:9px 12px; border-right:1px solid var(--border);">உயரமான சிகரம்: <b>ஆனைமுடி (2695 மீட்டர்)</b>.</td>
                    <td style="padding:9px 12px;">உயரமான சிகரம்: <b>ஜிந்தகடா (1690 மீட்டர்)</b>.</td>
                  </tr>
                  <tr style="background:var(--bg-card);">
                    <td style="padding:9px 12px; font-weight:700; color:var(--primary); border-right:1px solid var(--border);">மழை</td>
                    <td style="padding:9px 12px; border-right:1px solid var(--border);"><b>அதிக மழைப்பொழிவை</b> தருகிறது.</td>
                    <td style="padding:9px 12px;"><b>குறைந்த அளவு மழைப்பொழிவையே</b> தருகிறது.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Visual 2 Drawings Section in Answer -->
            <div style="margin-top:14px; background:var(--bg-page); border-radius:12px; padding:12px; border:1px solid var(--border);">
              <div style="font-size:13.5px; font-weight:800; color:var(--primary); margin-bottom:8px; display:flex; align-items:center; gap:6px;">
                <span>🎨 வேறுபாடுகளை விளக்கும் ஒப்பீட்டு வரைபடங்கள் (Comparative Drawings):</span>
              </div>
              <div style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">
                படம் 1: மேற்குத் தொடர்ச்சி மலைகள் (தொடர்ச்சியான மலைச்சுவர், ஆனைமுடி 2695 மீ, தென்மேற்குப் பருவமழை) | படம் 2: கிழக்குத் தொடர்ச்சி மலைகள் (மகாநதி, கோதாவரி, கிருஷ்ணா, காவேரி ஆறுகளால் அரிக்கப்பட்ட தொடர்ச்சியற்ற குன்றுகள், ஜிந்தகடா 1690 மீ)
              </div>
            </div>
          </div>`,
          ansTamil: "மேற்குத் தொடர்ச்சி மலைகள் தொடர்ச்சியானவை, உயரம் அதிகம் (ஆனைமுடி 2695 மீ), அதிக மழை தரும். கிழக்குத் தொடர்ச்சி மலைகள் தொடர்ச்சியற்றவை, உயரம் குறைவு (ஜிந்தகடா 1690 மீ), குறைந்த மழை தரும்.",
          blackboard: {
            title: "வேறுபடுத்துக: மேற்கு & கிழக்குத் தொடர்ச்சி மலைகள்",
            engTitle: "Distinguish: Western Ghats vs Eastern Ghats",
            introAudio: "audio/soc_2_5_step0.mp3",
            steps: [
              {
                stepNum: 1,
                badge: "① அமைவிடம் (Location)",
                badgeEn: "① Location",
                audioFile: "audio/soc_2_5_step1.mp3",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    1. அமைவிடம் (Location)
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ மேற்கு</span>
                      <span class="bb-compare-text">தீபகற்ப பீடபூமியின் <b>மேற்கு விளிம்பில்</b>, அரபிக் கடலுக்கு இணையாக அமைந்துள்ளது.</span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ கிழக்கு</span>
                      <span class="bb-compare-text">தீபகற்ப பீடபூமியின் <b>கிழக்கு விளிம்பில்</b>, வங்காள விரிகுடாவிற்கு இணையாக அமைந்துள்ளது.</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    1. Location
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ Western</span>
                      <span class="bb-compare-text">Parallel to the Arabian Sea along the <b>western edge</b> of Deccan Plateau.</span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ Eastern</span>
                      <span class="bb-compare-text">Parallel to the Bay of Bengal along the <b>eastern edge</b> of Deccan Plateau.</span>
                    </div>
                  </div>
                `,
                audioScriptTa: "அமைவிடம்: மேற்கு தொடர்ச்சி மலைகள் தீபகற்ப பீடபூமியின் மேற்கு விளிம்பில் அரபிக் கடலுக்கு இணையாக அமைந்துள்ளது. கிழக்கு தொடர்ச்சி மலைகள் தீபகற்ப பீடபூமியின் கிழக்கு விளிம்பில் வங்காள விரிகுடாவிற்கு இணையாக அமைந்துள்ளது.",
                audioScriptEn: "Western Ghats lie along the western edge parallel to the Arabian Sea. Eastern Ghats lie along the eastern edge parallel to the Bay of Bengal."
              },
              {
                stepNum: 2,
                badge: "② தன்மை (Continuity)",
                badgeEn: "② Continuity",
                audioFile: "audio/soc_2_5_step2.mp3",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    2. மலைத்தொடரின் தன்மை (Continuity)
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ மேற்கு</span>
                      <span class="bb-compare-text">இது ஒரு <b>தொடர்ச்சியான</b> மலைத்தொடர் ஆகும்.</span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ கிழக்கு</span>
                      <span class="bb-compare-text">இது ஆறுகளால் அரிக்கப்பட்ட <b>தொடர்ச்சியற்ற</b> மலைத்தொடர் ஆகும்.</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    2. Continuity
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ Western</span>
                      <span class="bb-compare-text">It is a <b>continuous</b> range of mountains.</span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ Eastern</span>
                      <span class="bb-compare-text">It is a <b>discontinuous</b> range dissected by east-flowing rivers.</span>
                    </div>
                  </div>
                `,
                audioScriptTa: "மலைத்தொடரின் தன்மை: மேற்கு தொடர்ச்சி மலைகள் ஒரு தொடர்ச்சியான மலைத்தொடர் ஆகும். கிழக்கு தொடர்ச்சி மலைகள் ஆறுகளால் அரிக்கப்பட்ட தொடர்ச்சியற்ற மலைத்தொடர் ஆகும்.",
                audioScriptEn: "Western Ghats form a continuous mountain range. Eastern Ghats form a discontinuous mountain range."
              },
              {
                stepNum: 3,
                badge: "③ உயரம் (Elevation)",
                badgeEn: "③ Elevation",
                audioFile: "audio/soc_2_5_step3.mp3",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    3. உயரம் (Elevation)
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ மேற்கு</span>
                      <span class="bb-compare-text"><b>உயரம் அதிகம்</b> (900 மீட்டர் முதல் 1600 மீட்டர் வரை).</span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ கிழக்கு</span>
                      <span class="bb-compare-text"><b>உயரம் குறைவு</b> (சராசரியாக 600 மீட்டர் வரை).</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    3. Elevation
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ Western</span>
                      <span class="bb-compare-text"><b>Higher elevation</b> (900 m to 1600 m).</span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ Eastern</span>
                      <span class="bb-compare-text"><b>Lower elevation</b> (average 600 m).</span>
                    </div>
                  </div>
                `,
                audioScriptTa: "உயரம்: மேற்கு தொடர்ச்சி மலைகளின் உயரம் அதிகம், ஒன்பது நூறு மீட்டர் முதல் ஆயிரத்து அறுநூறு மீட்டர் வரை. கிழக்கு தொடர்ச்சி மலைகளின் உயரம் குறைவு, சராசரியாக அறுநூறு மீட்டர் ஆகும்.",
                audioScriptEn: "Western Ghats have high elevation. Eastern Ghats have lower elevation."
              },
              {
                stepNum: 4,
                badge: "④ சிகரம் (Highest Peak)",
                badgeEn: "④ Highest Peak",
                audioFile: "audio/soc_2_5_step4.mp3",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    4. மிக உயரமான சிகரம் (Highest Peak)
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ மேற்கு</span>
                      <span class="bb-compare-text">உயரமான சிகரம்: <b style="color:#fde047;">ஆனைமுடி (2695 மீட்டர்)</b></span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ கிழக்கு</span>
                      <span class="bb-compare-text">உயரமான சிகரம்: <b style="color:#86efac;">ஜிந்தகடா (1690 மீட்டர்)</b></span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    4. Highest Peak
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ Western</span>
                      <span class="bb-compare-text">Highest Peak: <b style="color:#fde047;">Anamudi (2,695 m)</b></span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ Eastern</span>
                      <span class="bb-compare-text">Highest Peak: <b style="color:#86efac;">Jindhagada (1,690 m)</b></span>
                    </div>
                  </div>
                `,
                audioScriptTa: "உயரமான சிகரம்: மேற்கு தொடர்ச்சி மலையின் உயரமான சிகரம் ஆனைமுடி, இரண்டாயிரத்து அறுநூற்று தொண்ணூற்று ஐந்து மீட்டர். கிழக்கு தொடர்ச்சி மலைகளின் உயரமான சிகரம் ஜிந்தகடா, ஆயிரத்து அறுநூற்று தொண்ணூறு மீட்டர் ஆகும்.",
                audioScriptEn: "The highest peak in Western Ghats is Anamudi at 2695 meters. The highest peak in Eastern Ghats is Jindhagada at 1690 meters."
              },
              {
                stepNum: 5,
                badge: "⑤ மழைப்பொழிவு (Rainfall)",
                badgeEn: "⑤ Rainfall",
                audioFile: "audio/soc_2_5_step5.mp3",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    5. மழைப்பொழிவு (Rainfall)
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ மேற்கு</span>
                      <span class="bb-compare-text"><b>அதிக மழைப்பொழிவைத்</b> தருகிறது (தென்மேற்குப் பருவமழை).</span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ கிழக்கு</span>
                      <span class="bb-compare-text"><b>குறைந்த அளவு மழைப்பொழிவையே</b> தருகிறது.</span>
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    5. Rainfall
                  </div>
                  <div class="bb-compare-card">
                    <div class="bb-compare-row bb-row-west">
                      <span class="bb-compare-badge-west">⛰️ Western</span>
                      <span class="bb-compare-text">Receives <b>heavy rainfall</b> from Southwest monsoon.</span>
                    </div>
                    <div class="bb-compare-row bb-row-east">
                      <span class="bb-compare-badge-east">🏞️ Eastern</span>
                      <span class="bb-compare-text">Receives <b>comparatively low rainfall</b>.</span>
                    </div>
                  </div>
                `,
                audioScriptTa: "மழைப்பொழிவு: மேற்கு தொடர்ச்சி மலைகள் அதிக மழைப்பொழிவைத் தருகிறது. கிழக்கு தொடர்ச்சி மலைகள் குறைந்த அளவு மழைப்பொழிவையே தருகிறது.",
                audioScriptEn: "Western Ghats receive heavy rainfall. Eastern Ghats receive lower rainfall."
              },
              {
                stepNum: 6,
                badge: "⑥ ஒப்பீட்டு வரைபடங்கள் (2 Drawings)",
                badgeEn: "⑥ Comparative Drawings",
                chalkHtml: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    வரைபட ஒப்பீடு (Comparative Visual Drawings)
                  </div>
                  <div style="background:rgba(0,0,0,0.3); border-radius:10px; padding:10px; border:1px solid rgba(255,255,255,0.1); margin-top:6px;">
                    <div style="font-size:13.5px; color:#ffffff; line-height:1.7;">
                      • <b style="color:#34d399;">படம் 1 (மேற்கு):</b> தொடர்ச்சியான உயர்ந்த மலைச்சுவர் (900-1600 மீ), மிக உயரமான சிகரம் <b style="color:#fde047;">ஆனைமுடி (2695 மீ)</b>, அரபிக் கடல் தென்மேற்கு பருவமழையால் அதிக மழை.<br>
                      • <b style="color:#fbbf24;">படம் 2 (கிழக்கு):</b> மகாநதி, கோதாவரி, கிருஷ்ணா, காவேரி ஆறுகளால் அரிக்கப்பட்ட தொடர்ச்சியற்ற குன்றுகள் (600 மீ), மிக உயரமான சிகரம் <b style="color:#fed7aa;">ஜிந்தகடா (1690 மீ)</b>, குறைந்த மழை.<br>
                      • <b style="color:#60a5fa;">சந்திக்கும் இடம்:</b> தீபகற்ப இந்தியாவின் தெற்கில் உள்ள <b>நீலகிரி மலையில்</b> இரு மலைத்தொடர்களும் ஒன்றிணைகின்றன.
                    </div>
                  </div>
                `,
                chalkHtmlEn: `
                  <div class="bb-line bb-title" style="color:#fde047; font-weight:800; font-size:15px; margin-bottom:8px;">
                    Comparative Visual Drawings
                  </div>
                  <div style="background:rgba(0,0,0,0.3); border-radius:10px; padding:10px; border:1px solid rgba(255,255,255,0.1); margin-top:6px;">
                    <div style="font-size:13.5px; color:#ffffff; line-height:1.7;">
                      • <b style="color:#34d399;">Drawing 1 (West):</b> Continuous high mountain wall (900-1600m), highest peak <b style="color:#fde047;">Anamudi (2695m)</b>, heavy Arabian Sea SW monsoon rainfall.<br>
                      • <b style="color:#fbbf24;">Drawing 2 (East):</b> Discontinuous dissected hills cut by Mahanadi, Godavari, Krishna, Cauvery (600m), highest peak <b style="color:#fed7aa;">Jindhagada (1690m)</b>, low rainfall.<br>
                      • <b style="color:#60a5fa;">Meeting Point:</b> Both ranges meet at the <b>Nilgiri Hills</b> in South India.
                    </div>
                  </div>
                `,
                audioScriptTa: "வரைபட ஒப்பீடு: மேற்குத் தொடர்ச்சி மலைகள் தொடர்ச்சியான சுவர்போன்ற மலைத்தொடர், ஆனைமுடி இரண்டாயிரத்து அறுநூற்று தொண்ணூற்று ஐந்து மீட்டர் இதன் உயரமான சிகரம். கிழக்குத் தொடர்ச்சி மலைகள் ஆறுகளால் அரிக்கப்பட்ட தொடர்ச்சியற்ற மலைத்தொடர், ஜிந்தகடா ஆயிரத்து அறுநூற்று தொண்ணூறு மீட்டர் இதன் உயரமான சிகரம். இரண்டும் நீலகிரி மலையில் ஒன்றாகச் சந்திக்கின்றன.",
                audioScriptEn: "Visual Comparison: Western Ghats form a continuous high wall with Anamudi peak at 2,695m. Eastern Ghats form a discontinuous range broken by rivers, with Jindhagada peak at 1,690m. Both ranges meet at the Nilgiri Hills."
              }
            ]
          }
        },
        {
          id: "soc_2_6",
          type: "8m",
          mark: "5 மதிப்பெண்",
          examYear: "2024",
          examTag: "2024*",
          isImportant: true,
          checkpoints: [
            {
              q: "1. ஒரு காலநிலை அரணாக இமயமலையின் மிக முக்கியப் பங்கு யாது?",
              options: ["A. மத்திய ஆசியாவிலிருந்து வீசும் குளிர்காற்றை இந்தியாவிற்குள் அனுமதிக்கிறது", "B. மத்திய ஆசியக் கடும் குளிர்காற்றைத் தடுத்து, பருவமழை பெய்ய உதவுகிறது", "C. வட இந்தியச் சமவெளிகளில் மழை பெய்வதைத் தடுக்கிறது", "D. வட சமவெளிகளில் ஆண்டு முழுவதும் வெப்பநிலையை அதிகரிக்கிறது"],
              ans: 1,
              explanation: "மத்திய ஆசியாவிலிருந்து வரும் கடும் குளிர்காற்றைத் தடுத்து இந்தியாவைப் பாதுகாப்பதுடன், தென்மேற்குப் பருவக்காற்றைத் தடுத்து வட இந்தியாவில் கனமழையைத் தருகிறது."
            },
            {
              q: "2. இமயமலையில் உற்பத்தியாகும் பல ஆறுகள் ஆண்டு முழுவதும் தொடர்ந்து பாய்வது (ஜீவ நதிகள்) ஏன்?",
              options: ["A. மழை நீரால் மட்டுமே நிரப்பப்படுவதால்", "B. நிலத்தடி வழியாக மட்டுமே பாய்வதால்", "C. பனி மற்றும் பனியாறுகள் (Glaciers) உருகுவதால் நீர் பெறுவதால்", "D. கடல் அலைகளால் நீர் வழங்கப்படுவதால்"],
              ans: 2,
              explanation: "இமயமலை ஆறுகள் பனி மற்றும் பனியாறுகள் உருகுவதன் மூலம் கோடையிலும் வற்றாமல் தொடர்ந்து நீர் பெற்று வற்றாத ஜீவ நதிகளாகப் பாய்கின்றன."
            },
            {
              q: "3. இந்தியப் பருவமழையை இமயமலை எவ்வாறு பாதிக்கிறது?",
              options: ["A. ஈரப்பதம் மிகுந்த பருவக்காற்றை மேலே எழும்பச் செய்து, குளிரவைத்து மழையைத் தருகிறது", "B. பருவக்காற்றை வறண்ட காற்றாக மாற்றுகிறது", "C. பருவக்காற்றைக் குளிர்காலத்தில் மட்டுமே வீச வைக்கிறது", "D. பருவக்காற்று இந்தியாவிற்குள் நுழைவதைத் தடுக்கிறது"],
              ans: 0,
              explanation: "இமயமலை ஒரு பெரும் இயற்கைச் சுவராக நின்று தென்மேற்குப் பருவக்காற்றைத் தடுத்து மேலே எழும்பச் செய்து குளிர்ந்து கனமழை பொழியச் செய்கிறது."
            },
            {
              q: "4. இமயமலை வளமான பல்லுயிர் பெருக்கத்திற்கு ஆதரவளிப்பதன் முக்கியக் காரணம் என்ன?",
              options: ["A. கடலுக்கு மிக அருகில் அமைந்திருப்பதால்", "B. காடுகளே இல்லாத சமவெளி என்பதால்", "C. மாறுபட்ட உயரங்களும் பல்வேறு வகையான காலநிலைகளும் கொண்டிருப்பதால்", "D. ஆண்டு முழுவதும் ஒரே மாதிரியான வெப்பநிலை நிலவுவதால்"],
              ans: 2,
              explanation: "அடிவாரம் முதல் உச்சி வரை உள்ள பல்வேறு உயர வேறுபாடுகளும் பலதரப்பட்ட காலநிலைகளும் பல்வேறு உயிரினங்கள் வாழ ஏற்ற வாழ்விடங்களை உருவாக்குகின்றன."
            },
            {
              q: "5. இந்தியாவின் பாதுகாப்பில் இமயமலை ஏன் ஒரு முக்கியப் பங்கு வகிக்கிறது?",
              options: ["A. சாலைகள் அமைக்க தட்டையான நிலத்தை வழங்குகிறது", "B. மீன் வளத்தில் சிறந்து விளங்குகிறது", "C. நாட்டின் வடக்கில் பிரம்மாண்டமான இயற்கை எல்லைச் சுவராக நின்று பாதுகாக்கிறது", "D. அனைத்து வர்த்தகங்களையும் தடை செய்கிறது"],
              ans: 2,
              explanation: "இமயமலை வடக்கில் ஊடுருவ முடியாத மிக உயரமான இயற்கை எல்லையாக அமைந்து அந்நியப் படையெடுப்புகளிலிருந்து நாட்டைப் பாதுகாக்கும் இயற்கை அரணாகத் திகழ்கிறது."
            },
            {
              q: "6. இமயமலையின் கலாச்சார மற்றும் ஆன்மிக முக்கியத்துவத்தை வெளிப்படுத்தும் கூற்று எது?",
              options: ["A. எண்ணற்ற புனிதத் தலங்கள், யாத்ரீக மையங்கள் மற்றும் பல்வேறு சமுதாயங்களின் தாயகமாக விளங்குகிறது", "B. நிலக்கரிச் சுரங்கத் தொழிலுக்கு மட்டுமே பயன்படுகிறது", "C. விமானப் போக்குவரத்திற்கு மட்டுமே பயன்படுகிறது", "D. எவ்வித வழிபாட்டுத் தலங்களும் அங்கு இல்லை"],
              ans: 0,
              explanation: "அமர்நாத், கேதார்நாத், பத்ரிநாத் போன்ற புனிதத் தலங்களும் பலதரப்பட்ட கலாச்சார மக்கள் வாழும் பகுதியாகவும் இமயமலை திகழ்கிறது."
            },
            {
              q: "7. இமயமலை ஆறுகள் வட இந்தியச் சமவெளிகளில் விவசாயத்திற்கு எவ்வாறு உதவுகின்றன?",
              options: ["A. மண்ணின் வளத்தைக் குறைக்கின்றன", "B. நிலத்தை பாறைகளாக மாற்றுகின்றன", "C. வளம் மிகுந்த வண்டல் மண்ணை (Alluvium) சமவெளிகளில் படிய வைக்கின்றன", "D. எப்போதும் வறட்சியை ஏற்படுத்துகின்றன"],
              ans: 2,
              explanation: "இமயமலை ஆறுகள் அடித்து வரும் நுண் வண்டல் மண் வட இந்தியச் சமவெளிகளில் படிய வைக்கப்பட்டு, உலகின் மிக வளமான விவசாய நிலங்களை உருவாக்குகின்றன."
            },
            {
              q: "8. இமயமலையின் இயற்கை எழிலும் சாகச விளையாட்டுகளும் எவ்வகைச் செயல்பாட்டை ஊக்குவிக்கின்றன?",
              options: ["A. நிலக்கரிச் சுரங்கம் மட்டும்", "B. சுற்றுலா மற்றும் சாகசச் சுற்றுலா (Adventure Tourism)", "C. ஆழ்கடல் மீன்பிடித்தல்", "D. பவளப்பாறை வளர்ப்பு"],
              ans: 1,
              explanation: "சிம்லா, மணாலி, டார்ஜிலிங் போன்ற கோடைவாழிடங்களும் மலையேற்றம், பனிச்சறுக்கு போன்ற சாகசங்களும் சுற்றுலாவை வெகுவாக ஊக்குவிக்கின்றன."
            },
            {
              q: "9. இமயமலை நிலநடுக்கங்கள் மற்றும் நிலச்சரிவுகளுக்கு ஆளாகக்கூடிய பகுதியாக இருப்பதன் காரணம் என்ன?",
              options: ["A. கடலின் நடுவே அமைந்திருப்பதால்", "B. தட்டையான படிவுப் பாறைகளால் ஆனது என்பதால்", "C. செங்குத்தான மற்றும் நிலையற்ற சரிவுகளைக் கொண்ட இளம் மடிப்பு மலை என்பதால்", "D. மனித நடமாட்டமே இல்லாததால்"],
              ans: 2,
              explanation: "இமயமலை இன்னும் உருவாகிக் கொண்டிருக்கும் இளம் மடிப்பு மலை என்பதால், அதன் செங்குத்தான சரிவுகளில் நில அதிர்வுகளும் நிலச்சரிவுகளும் அடிக்கடி ஏற்படுகின்றன."
            },
            {
              q: "10. இந்தியாவின் இயற்கை வளங்களில் இமயமலை கொண்டுள்ள மிக முக்கியப் பங்கு எது?",
              options: ["A. மரம், மூலிகைத் தாவரங்கள், கனிமங்கள் மற்றும் வற்றாத நன்னீரை வழங்குகிறது", "B. பனிப்பொழிவிற்கு மட்டுமே பயன்படுகிறது", "C. ஆறுகள் உற்பத்தியாவதைத் தடுக்கிறது", "D. காடுகளோ அல்லது கனிமங்களோ அங்கு இல்லை"],
              ans: 0,
              explanation: "இமயமலை காடுகளிலிருந்து விலைமதிப்பற்ற மரங்கள், ஆயுர்வேத மூலிகைகள், கனிமங்கள் மற்றும் வற்றாத ஆறுகளின் மூலம் குடிநீர் மற்றும் நீர்ப்பாசன வசதியைத் தருகிறது."
            }
          ],
          q: "இமயமலையின் முக்கியத்துவத்தை விவரி (Significance of the Himalayas).",
          ans: `<div style="line-height:1.8;">
            <b>இமயமலையின் முக்கியத்துவம்:</b><br>
            1. <b>இயற்கை அரண்:</b> இந்தியாவின் வடக்கு எல்லையில் மிக பிரம்மாண்டமான இயற்கைச் சுவராக நின்று அந்நியப் படையெடுப்புகளிலிருந்து நாட்டைப் பாதுகாக்கிறது.<br>
            2. <b>பருவக்காற்று தடுப்பு:</b> தென்பசுபிக் மற்றும் இந்தியப் பெருங்கடலிலிருந்து வரும் தென்மேற்குப் பருவக்காற்றைத் தடுத்து, வட இந்தியா முழுவதும் மிகக் கனமழையைத் தருகிறது.<br>
            3. <b>வற்றாத ஜீவ நதிகள்:</b> சிந்து, கங்கை, பிரம்மபுத்திரா போன்ற வற்றாத வற்றா ஜீவ நதிகளின் பிறப்பிடமாகத் திகழ்கிறது.<br>
            4. <b>குளிர்காற்று தடுப்பு:</b> மத்திய ஆசியாவிலிருந்து வீசும் கடும் குளிர்காற்றைத் தடுத்து, இந்தியாவை மிதமான வெப்பமண்டலப் பகுதியாகப் பாதுகாக்கிறது.<br>
            5. <b>பல்லுயிர் வளம்:</b> அடர்ந்த காடுகள், மூலிகைகள் மற்றும் அரிய வகை வனவிலங்குகளின் வாழ்விடமாகத் திகழ்கிறது.<br>
            6. <b>சுற்றுலா & ஆன்மிகத் தலங்கள்:</b> சிம்லா, குலு, மணாலி போன்ற கோடைவாழிடங்களும், அமர்நாத், கேதார்நாத், பத்ரிநாத் போன்ற புகழ்பெற்ற ஆன்மிகத் தலங்களும் இங்கு அமைந்துள்ளன.<br>
            7. <b>நீர் மின் உற்பத்தி:</b> விரைந்து பாயும் மலை ஆறுகளில் நீர்மின் திட்டங்களை அமைத்துப் பெரும் மின்னாற்றல் பெறப்படுகிறது.
          </div>`,
          ansTamil: "இமயமலை பருவமழை பொழியச் செய்கிறது, மத்திய ஆசியக் குளிர்காற்றைத் தடுக்கிறது, ஜீவ நதிகளுக்குத் தாயகமாக விளங்குகிறது."
        }
      ]
    },

    // -------------------------------------------------------------
    // பகுதி 3: இந்திய வடிகாலமைப்பு - ஆறுகள்
    // -------------------------------------------------------------
    {
      id: "sec_soc_2_3",
      title: "பகுதி 3: இந்திய வடிகாலமைப்பு (Rivers of India)",
      author: "புவியியல் - அலகு 1",
      questions: [
        {
          id: "soc_2_7",
          type: "2m",
          mark: "2 மதிப்பெண்",
          examYear: "2022",
          examTag: "2022*",
          q: "மேற்கு நோக்கிப் பாய்ந்து அரபிக்கடலில் கலக்கும் முக்கிய இந்திய ஆறுகள் யாவை?",
          ans: `<div style="line-height:1.8;">
            <b>அரபிக்கடலில் கலக்கும் ஆறுகள்:</b><br>
            1. <b>நர்மதை (Narmada):</b> அமர்கண்டாக் பீடபூமியில் உற்பத்தியாகி 1312 கி.மீ நீளம் பாய்ந்து காம்பே வளைகுடா வழியாக அரபிக்கடலில் கலக்கிறது. (தீபகற்ப இந்தியாவில் மேற்கு நோக்கிப் பாயும் மிக நீளமான ஆறு).<br>
            2. <b>தபதி (Tapti):</b> மத்தியப் பிரதேசத்தின் பெதுல் மாவட்டத்தில் முல்டாய் என்ற இடத்தில் உற்பத்தியாகி 724 கி.மீ நீளம் பாய்ந்து அரபிக்கடலில் கலக்கிறது.<br>
            3. <b>மாகி (Mahi)</b> மற்றும் <b>சபர்மதி (Sabarmati)</b>.<br><br>
            <i>(குறிப்பு: இவ்விரு ஆறுகளும் பிளவுப் பள்ளத்தாக்குகள் வழியாகப் பாய்வதால் கழிமுகங்களை (Deltas) உருவாக்குவதில்லை; முகத்துவாரங்களை (Estuaries) உருவாக்குகின்றன).</i>
          </div>`,
          ansTamil: "நர்மதை மற்றும் தபதி ஆகியவை மேற்கு நோக்கிப் பாய்ந்து அரபிக்கடலில் கலக்கும் முக்கிய ஆறுகள்."
        },
        {
          id: "soc_2_8",
          type: "8m",
          mark: "8 மதிப்பெண்",
          examYear: "2023",
          examTag: "2023* 8M முக்கிய வினா",
          isImportant: true,
          q: "இமயமலையில் தோன்றும் ஆறுகளுக்கும் தீபகற்ப ஆறுகளுக்கும் உள்ள வேறுபாடுகளை அட்டவணைப்படுத்துக.",
          ans: `<div class="chalk-table-responsive" style="overflow-x:auto; -webkit-overflow-scrolling:touch; margin:6px 0;">
            <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:13.5px; line-height:1.6;">
              <thead>
                <tr style="background:#fef3c7; color:#92400e;">
                  <th style="padding:8px 10px; border:1px solid #fcd34d; text-align:left; width:18%;">அம்சம்</th>
                  <th style="padding:8px 10px; border:1px solid #fcd34d; text-align:left; width:41%;">இமயமலை ஆறுகள் (Himalayan Rivers)</th>
                  <th style="padding:8px 10px; border:1px solid #fcd34d; text-align:left; width:41%;">தீபகற்ப ஆறுகள் (Peninsular Rivers)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:6px 10px; border:1px solid #fde68a; font-weight:700;">1. தோன்றும் இடம்</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">இமயமலையின் பனிப்பாறைகள் மற்றும் பனிபடர்ந்த சிகரங்களில் தோன்றுகின்றன.</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">தீபகற்ப பீடபூமி மற்றும் மேற்குத் தொடர்ச்சி மலைகளில் தோன்றுகின்றன.</td>
                </tr>
                <tr>
                  <td style="padding:6px 10px; border:1px solid #fde68a; font-weight:700;">2. நீர் ஆதாரம்</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">பனி உருகுதல் மற்றும் பருவமழை இரண்டினாலும் நீரைப் பெறுகின்றன.</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">முக்கியமாக தென்மேற்கு மற்றும் வடகிழக்குப் பருவமழையால் மட்டுமே நீரைப் பெறுகின்றன.</td>
                </tr>
                <tr>
                  <td style="padding:6px 10px; border:1px solid #fde68a; font-weight:700;">3. ஆற்றின் தன்மை</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;"><b>வற்றாத ஜீவ நதிகள்</b> (ஆண்டு முழுவதும் தொடர்ந்து நீர் பாய்கிறது).</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;"><b>பருவகால ஆறுகள்</b> (மழைக் காலத்தில் வெள்ளப்பெருக்கும், கோடையில் வறண்டும் காணப்படும்).</td>
                </tr>
                <tr>
                  <td style="padding:6px 10px; border:1px solid #fde68a; font-weight:700;">4. நீளம் & வடிநிலம்</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">நீளமானவை; மிக விரிவான பரந்த வடிநிலத்தைக் (Drainage basin) கொண்டவை.</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">ஒப்பீட்டளவில் குறுகிய நீளம் மற்றும் சிறிய வடிநிலப் பகுதிகளைக் கொண்டவை.</td>
                </tr>
                <tr>
                  <td style="padding:6px 10px; border:1px solid #fde68a; font-weight:700;">5. பள்ளத்தாக்குகள்</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">ஆழமான, செங்குத்தான சரிவுகளைக் கொண்ட 'V' வடிவ பள்ளத்தாக்குகளை உருவாக்குகின்றன.</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">அகலமான, ஆழம் குறைந்த, சமன்படுத்தப்பட்ட பள்ளத்தாக்குகளை உருவாக்குகின்றன.</td>
                </tr>
                <tr>
                  <td style="padding:6px 10px; border:1px solid #fde68a; font-weight:700;">6. படிவுகள் & மண் உருவாக்கம்</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">அதிகளவு வண்டல் மண்ணைச் சுமந்து வந்து சமவெளிகளில் வளமான வண்டல் படிவுகளை உருவாக்குகின்றன.</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">கடினப் பாறைப் பகுதிகளில் பாய்வதால் குறைவான வண்டல் மண் படிவுகளை உருவாக்குகின்றன.</td>
                </tr>
                <tr>
                  <td style="padding:6px 10px; border:1px solid #fde68a; font-weight:700;">7. ஆற்றின் போக்கு & பயன்பாடு</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">சமவெளிகளில் வளைந்து நெளிந்து பாய்கின்றன (Meanders); உள்நாட்டு நீர்வழிப் போக்குவரத்திற்கு மிகவும் உகந்தவை.</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">பெரும்பாலும் நேரான பாதையில் பாய்கின்றன; செங்குத்துச் சரிவுகளில் நீர்வீழ்ச்சிகள் உள்ளதால் நீர்மின் உற்பத்திக்கு ஏற்றவை.</td>
                </tr>
                <tr>
                  <td style="padding:6px 10px; border:1px solid #fde68a; font-weight:700;">8. எடுத்துக்காட்டு</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">சிந்து, கங்கை, பிரம்மபுத்திரா.</td>
                  <td style="padding:6px 10px; border:1px solid #fde68a;">மகாநதி, கோதாவரி, கிருஷ்ணா, காவிரி, நர்மதை, தபதி.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style="margin-top:8px; font-size:13px; color:#1e3a8a; background:#eff6ff; padding:8px 12px; border-radius:6px; border-left:4px solid #3b82f6;">
            <b>தேர்வு குறிப்பு:</b> 8 மதிப்பெண் வினாவிற்கு 8 வேறுபாடுகளையும் தலைப்புகளுடன் அட்டவணையாக எழுதுவது முழு மதிப்பெண் பெற உதவும்.
          </div>`,
          ansTamil: "இமயமலை ஆறுகள் பனி உருகுவதால் பாயும் வற்றாத நீண்ட ஜீவ நதிகள் (கங்கை, சிந்து). தீபகற்ப ஆறுகள் மழையைச் சார்ந்த குறுகிய பருவகால ஆறுகள் (காவிரி, கோதாவரி).",
          checkpoints: [
            { pt: 1, text: "Origin: Glaciers of the Himalayas vs Highlands and Western Ghats of Peninsular plateau.", taText: "தோற்றம்: இமயமலையின் பனிப்பாறைகளில் தோன்றுபவை vs தீபகற்ப பீடபூமி மற்றும் மேற்குத் தொடர்ச்சி மலையில் தோன்றுபவை." },
            { pt: 2, text: "Water source: Fed by both snowmelt and rainfall vs purely rain-fed monsoon dependence.", taText: "நீர் ஆதாரம்: பனி உருகுதல் மற்றும் மழை இரண்டினாலும் நீர்பெறுபவை vs மழையை மட்டுமே நம்பியுள்ளவை." },
            { pt: 3, text: "Flow nature: Perennial rivers flowing all year vs seasonal monsoon-dependent rivers.", taText: "ஆற்றின் தன்மை: ஆண்டு முழுவதும் ஓடும் வற்றாத ஜீவ நதிகள் vs மழைக் காலத்தில் மட்டும் பாயும் பருவகால ஆறுகள்." },
            { pt: 4, text: "Length and basin: Very long with vast drainage basins vs shorter length with smaller basins.", taText: "நீளம் & வடிநிலம்: நீண்ட தொலைவு பாயும் பெரும் வடிநிலங்கள் vs ஒப்பீட்டளவில் குறுகிய சிறிய வடிநிலங்கள்." },
            { pt: 5, text: "Valleys: Deep steep V-shaped valleys and gorges vs shallow, wide, graded valleys.", taText: "பள்ளத்தாக்குகள்: ஆழமான 'V' வடிவ பள்ளத்தாக்குகள் vs அகலமான ஆழம் குறைந்த பள்ளத்தாக்குகள்." },
            { pt: 6, text: "Deposition: Heavy sediment loads forming fertile alluvial plains vs lower sediment deposition.", taText: "படிவுகள்: செழிமையான வண்டல் மண் படிவுகளை உருவாக்குபவை vs குறைவான வண்டல் படிவுகள்." },
            { pt: 7, text: "Course and utility: Meandering course suitable for inland navigation vs straight course ideal for hydroelectricity.", taText: "போக்கு & பயன்: வளைந்து நெளிந்து பாய்ந்து நீர்வழிப் போக்குவரத்திற்கு உகந்தவை vs நீர்மின்சார உற்பத்திக்கு உகந்தவை." },
            { pt: 8, text: "Examples: Indus, Ganga, Brahmaputra vs Mahanadi, Godavari, Krishna, Cauvery, Narmada, Tapti.", taText: "எடுத்துக்காட்டு: சிந்து, கங்கை, பிரம்மபுத்திரா vs மகாநதி, கோதாவரி, கிருஷ்ணா, காவிரி, நர்மதை, தபதி." }
          ]
        }
      ]
    }
  ,
    {
      id: "sec_soc_2_map",
      title: "வரைபடப் பயிற்சி: இந்திய ஆறுகள் (Map Q&A)",
      author: "புவியியல் - அலகு 1 வரைபட வழிகாட்டி",
      questions: [
        {
          id: "soc_2_map_1",
          type: "8m",
          mark: "5 / 8 மதிப்பெண் வரைபடம்",
          examYear: "2024",
          examTag: "அரசு பொதுத்தேர்வு மாதிரி வரைபடம்",
          isImportant: true,
          q: "கொடுக்கப்பட்டுள்ள இந்திய வரைபடத்தில் கீழ்க்கண்ட 9 முக்கிய ஆறுகளின் உற்பத்தி இடம், பாயும் திசை, பாதை மற்றும் முகத்துவாரத்தை துல்லியமாகக் குறித்துப் பெயரிடுக:<br>1. சிந்து ஆறு (மானசரோவர் -> லடாக் -> பாகிஸ்தான் -> அரபிக்கடல்)<br>2. கங்கை ஆறு (கங்கோத்ரி -> ஹரித்வார் -> பிரயாக்ராஜ் -> சுந்தரவன டெல்டா / வங்காள விரிகுடா)<br>3. பிரம்மபுத்திரா ஆறு (செமாயுங்துங் -> சாங்போ -> அசாம் -> வங்காள விரிகுடா)<br>4. நர்மதை ஆறு (அமர்கண்டாக் -> பிளவுப் பள்ளத்தாக்கு -> காம்பே வளைகுடா / அரபிக்கடல்)<br>5. தபதி ஆறு (முல்டாய் -> பெதுல் -> காம்பே வளைகுடா / அரபிக்கடல்)<br>6. மகாநதி ஆறு (சிகாவா -> ஒடிசா -> பாரதீப் டெல்டா / வங்காள விரிகுடா)<br>7. கோதாவரி ஆறு (திரியம்பக் -> நாசிக் -> ராஜமுந்திரி டெல்டா / வங்காள விரிகுடா)<br>8. கிருஷ்ணா ஆறு (மகாபலேஸ்வர் -> ஆந்திரா -> ஹம்சலாதீவி / வங்காள விரிகுடா)<br>9. காவிரி ஆறு (தலைக்காவிரி -> கர்நாடகா -> தமிழ்நாடு -> பூம்புகார் / வங்காள விரிகுடா)",
          ans: `<div style="line-height:1.8;">
            <b style="color:#0284c7; font-size:15px;">இந்திய ஆறுகளை பொதுத்தேர்வு வரைபடத்தில் துல்லியமாகக் குறிக்கும் முறை (Step-by-Step River Marking Guide):</b><br><br>
            <b>1. சிந்து ஆறு (River Indus):</b> திபெத்தில் உள்ள மானசரோவர் ஏரிக்கு அருகே (பொகர் சூ பனியாறு) உற்பத்தியாகி, லடாக் மற்றும் ஜாஸ்கர் மலைத்தொடர்களுக்கு இடையே வடமேற்காகப் பாய்ந்து, பின் தென்மேற்காக பாகிஸ்தான் வழியாக 2,880 கி.மீ (இந்தியாவில் 709 கி.மீ) பாய்ந்து கராச்சி அருகே <b>அரபிக்கடலில்</b> கலக்கிறது.<br>
            <b>2. கங்கை ஆறு (River Ganga):</b> உத்தரகாண்ட் மாநில உத்தரகாசி மாவட்டத்தில் உள்ள கங்கோத்ரி பனியாற்றிலிருந்து பாகீரதி என்ற பெயரில் உற்பத்தியாகிறது. தேவப்பிரயாகையில் அலக்நந்தாவுடன் இணைந்து, உ.பி, பீகார், மேற்கு வங்காளம் வழியாக 2,525 கி.மீ நீளம் பாய்ந்து, உலகின் மிகப்பெரிய டெல்டாவான சுந்தரவன டெல்டா வழியாக <b>வங்காள விரிகுடாவில்</b> கலக்கிறது.<br>
            <b>3. பிரம்மபுத்திரா ஆறு (River Brahmaputra):</b> திபெத்தில் உள்ள மானசரோவர் ஏரிக்கு கிழக்கே செமாயுங்துங் பனியாற்றில் உற்பத்தியாகி, 'சாங்போ' (தூய்மை) என்ற பெயரில் கிழக்காகப் பாய்ந்து, நம்சபர்வா அருகே கொண்டை ஊசி வளைவு எடுத்து அருணாச்சல பிரதேசம் (திஹாங்) மற்றும் அசாம் பள்ளத்தாக்கு வழியாகப் பாய்ந்து கங்கையுடன் இணைந்து <b>வங்காள விரிகுடாவில்</b> கலக்கிறது.<br>
            <b>4. நர்மதை ஆறு (River Narmada):</b> மத்தியப் பிரதேசத்தின் அமர்கண்டாக் பீடபூமியில் 1,057 மீ உயரத்தில் உற்பத்தியாகி, விந்திய மற்றும் சாத்பூரா மலைத்தொடர்களுக்கு இடையே உள்ள பிளவுப் பள்ளத்தாக்கு வழியாக 1,312 கி.மீ நீளம் <b>மேற்கு நோக்கிப் பாய்ந்து</b> காம்பே வளைகுடா வழியாக <b>அரபிக்கடலில்</b> கலக்கிறது.<br>
            <b>5. தபதி ஆறு (River Tapi):</b> மத்தியப் பிரதேசத்தின் பெதுல் மாவட்டத்தில் உள்ள முல்டாய் என்ற இடத்தில் 752 மீ உயரத்தில் உற்பத்தியாகி, சாத்பூரா மலைக்குத் தெற்கே மகாராஷ்டிரா, குஜராத் வழியாக 724 கி.மீ நீளம் <b>மேற்கு நோக்கிப் பாய்ந்து</b> காம்பே வளைகுடாவில் (அரபிக்கடல்) கலக்கிறது.<br>
            <b>6. மகாநதி (River Mahanadi):</b> சத்தீஸ்கர் மாநிலத்தின் ராய்ப்பூர்/தம்தரி மாவட்டத்தில் உள்ள சிகாவா அருகே உற்பத்தியாகி, ஒடிசா மாநிலத்தின் வழியாக 851 கி.மீ பாய்ந்து, உலகின் மிக நீளமான ஹிராகுட் அணையைக் கடந்து பாரதீப் அருகே <b>வங்காள விரிகுடாவில்</b> கலக்கிறது.<br>
            <b>7. கோதாவரி ஆறு (River Godavari):</b> மகாராஷ்டிர மாநிலம் நாசிக் மாவட்டத்தில் மேற்குத் தொடர்ச்சி மலையில் உள்ள திரியம்பகேஸ்வரில் உற்பத்தியாகி, தெலங்கானா மற்றும் ஆந்திரப் பிரதேசம் வழியாக 1,465 கி.மீ பாய்ந்து ராஜமுந்திரி அருகே டெல்டாவை உருவாக்கி <b>வங்காள விரிகுடாவில்</b> கலக்கிறது. இது தீபகற்ப இந்தியாவின் மிக நீளமான ஆறாகும் (தட்சிண கங்கா).<br>
            <b>8. கிருஷ்ணா ஆறு (River Krishna):</b> மகாராஷ்டிர மாநில மேற்குத் தொடர்ச்சி மலையில் உள்ள மகாபலேஸ்வர் பகுதியில் ஒரு நீரூற்றில் உற்பத்தியாகி, கர்நாடகா, ஆந்திரப் பிரதேசம் வழியாக 1,400 கி.மீ பாய்ந்து ஹம்சலாதீவி அருகே <b>வங்காள விரிகுடாவில்</b> கலக்கிறது.<br>
            <b>9. காவிரி ஆறு (River Kaveri):</b> கர்நாடக மாநில குடகு மலையில் உள்ள தலைக்காவிரியில் (பிரம்மகிரி குன்றுகள்) உற்பத்தியாகி, கர்நாடகா (சிவசமுத்திரம் நீர்வீழ்ச்சி) மற்றும் தமிழ்நாடு (ஒகேனக்கல், மேட்டூர் அணை, திருச்சி, தஞ்சாவூர் வளமான டெல்டா) வழியாக 800 கி.மீ தென்கிழக்காகப் பாய்ந்து பூம்புகார் அருகே <b>வங்காள விரிகுடாவில்</b> கலக்கிறது.<br><br>
            <div style="background:#eff6ff; border-left:4px solid #2563eb; padding:10px 14px; border-radius:6px; font-size:13px; color:#1e40af;">
              <b>🎯 பொதுத்தேர்வு முக்கியக் குறிப்புகள் (Exam Traps & Rules):</b><br>
              • <b>உற்பத்தி இடம் (Origins):</b> வரைபடத்தில் ஆறுகளை வரையும்போது வட்டமிட்டு உற்பத்தியாகும் இடத்தை தெளிவாகக் குறிக்க வேண்டும் (எ.கா: குடகு மலையில் தலைக்காவிரி, மகாபலேஸ்வர், திரியம்பக், கங்கோத்ரி, அமர்கண்டாக்).<br>
              • <b>பாயும் திசை (Direction of Flow):</b> நீரோட்டத்தின் போக்கில் கீழ்நோக்கிய அம்பு குறியிட வேண்டும். <b>நர்மதை மற்றும் தபதி</b> மட்டுமே மேற்கு நோக்கிப் பாய்ந்து அரபிக்கடலில் கலக்கின்றன; <b>கங்கை, பிரம்மபுத்திரா, மகாநதி, கோதாவரி, கிருஷ்ணா மற்றும் காவிரி</b> கிழக்கு நோக்கிப் பாய்ந்து வங்காள விரிகுடாவில் கலக்கின்றன.<br>
              • <b>முகத்துவாரம் (River Mouths / Deltas):</b> ஆறுகளை நிலப்பரப்பின் பாதியிலேயே நிறுத்திவிடக் கூடாது! அவை கடலில் கலக்கும் கடற்கரை முகத்துவாரம் / டெல்டா பகுதி வரை முழுமையாக வரைய வேண்டும்.
            </div>
          </div>`,
          ansTamil: "இமயமலை ஆறுகள்: சிந்து, கங்கை, பிரம்மபுத்திரா. தீபகற்ப ஆறுகள்: நர்மதை, தபதி (மேற்குப் பாயும் ஆறுகள்); மகாநதி, கோதாவரி, கிருஷ்ணா, காவிரி (கிழக்குப் பாயும் ஆறுகள்).",
          diagramImg: "images/soc_rivers_map.jpg",
          diagramCaption: "இந்திய வரைபடம்: முக்கிய ஆறுகள் (India: Major River Systems - Indus, Ganga, Brahmaputra, Narmada, Tapti, Mahanadi, Godavari, Krishna, Kaveri)"
        }
      ]
    },
    {
      id: "sec_soc_2_extra",
      title: "கூடுதல் பயிற்சி வினா-விடைகள் (SSLC பொதுத்தேர்வு சிறப்பு வினாக்கள்)",
      author: "புவியியல் அலகு 1: இந்தியா - அமைவிடம், நிலத்தோற்றம் மற்றும் வடிகாலமைப்பு - கூடுதல் வினா-விடை வழிகாட்டி",
      isAdditionalPractice: true,
      questions: [
        {
          id: "soc_2_extra_1m_1",
          subSectionId: "sec_soc_2_extra",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (1M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்தியாவை ஏறத்தாழ இரு சம பகுதிகளாகப் பிரிக்கும் அட்சரேகை எது?",
          options: ["அ) மகர ரேகை (23°30' தெ)","ஆ) கடக ரேகை (23°30' வ)","இ) பூமத்திய ரேகை (0°)","ஈ) ஆர்க்டிக் வட்டம் (66°30' வ)"],
          ans: `<div style="line-height:1.8;">விடை: <b>ஆ) கடக ரேகை (23°30' வ)</b>.<br>23°30' வட அட்சரேகையான கடக ரேகை இந்தியாவை ஏறத்தாழ இரு சம பகுதிகளாகப் பிரிக்கிறது. இதன் வட பகுதி மிதவெப்ப மண்டலமாகவும், தென் பகுதி வெப்ப மண்டலமாகவும் அமைந்துள்ளது.</div>`,
          explanation: "கடக ரேகை (23°30' வ) இந்தியாவை இரு சம பகுதிகளாகப் பிரிக்கிறது.",
          audioScript: "வினா: இந்தியாவை ஏறத்தாழ இரு சம பகுதிகளாகப் பிரிக்கும் அட்சரேகை எது? விடை: கடக ரேகை (23 பாகை 30 கலை வட அட்சம்)."
        },
        {
          id: "soc_2_extra_1m_2",
          subSectionId: "sec_soc_2_extra",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (1M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்தியாவின் தென்கோடி நிலப்பகுதி (முதன்மை நிலப்பரப்பின் தென்கோடி முனை) எது?",
          options: ["அ) இந்திரா முனை","ஆ) கன்னியாகுமரி (கன்னியாமுனை)","இ) ராமேஸ்வரம்","ஈ) கோடியக்கரை"],
          ans: `<div style="line-height:1.8;">விடை: <b>ஆ) கன்னியாகுமரி (கன்னியாமுனை)</b>.<br>இந்தியாவின் முதன்மை நிலப்பரப்பின் தென்கோடி முனை கன்னியாகுமரி (8°4' வ) ஆகும். (இந்திய ஒன்றியத்தின் ஒட்டுமொத்த தென்கோடி முனை அந்தமான் நிகோபார் தீவில் உள்ள இந்திரா முனை ஆகும்).</div>`,
          explanation: "இந்தியாவின் முதன்மை நிலப்பரப்பின் தென்கோடி முனை கன்னியாகுமரி ஆகும்.",
          audioScript: "வினா: இந்தியாவின் தென்கோடி நிலப்பகுதி எது? விடை: கன்னியாகுமரி."
        },
        {
          id: "soc_2_extra_1m_3",
          subSectionId: "sec_soc_2_extra",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (1M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்தியாவின் திட்ட நேரத் தீர்க்கரேகை எது?",
          options: ["அ) 80°30′ கிழக்கு","ஆ) 82°30′ கிழக்கு","இ) 84°30′ கிழக்கு","ஈ) 88°30′ கிழக்கு"],
          ans: `<div style="line-height:1.8;">விடை: <b>ஆ) 82°30′ கிழக்கு தீர்க்கரேகை</b>.<br>மிர்சாபூர் (பிரயாக்ராஜ்/அலகாபாத், உ.பி.) வழியே செல்லும் 82°30′ கிழக்கு தீர்க்கரேகை இந்தியாவின் திட்ட நேரத் தீர்க்கரேகையாகக் கொள்ளப்படுகிறது.</div>`,
          explanation: "82°30' கிழக்கு தீர்க்கரேகை இந்திய திட்ட நேரமாக ஏற்றுக்கொள்ளப்பட்டுள்ளது.",
          audioScript: "வினா: இந்தியாவின் திட்ட நேரத் தீர்க்கரேகை எது? விடை: 82 பாகை 30 கலை கிழக்கு தீர்க்கரேகை."
        },
        {
          id: "soc_2_extra_1m_4",
          subSectionId: "sec_soc_2_extra",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (1M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்தியாவையும் இலங்கையையும் பிரிக்கும் நீரிணை எது?",
          options: ["அ) பாக் நீரிணை மற்றும் மன்னார் வளைகுடா","ஆ) பத்து டிகிரி கால்வாய்","இ) டங்கன் பாசேஜ்","ஈ) மலாக்கா நீரிணை"],
          ans: `<div style="line-height:1.8;">விடை: <b>அ) பாக் நீரிணை மற்றும் மன்னார் வளைகுடா</b>.<br>இந்தியாவையும் இலங்கையையும் பிரிக்கும் ஆழமற்ற குறுகிய கடல் பகுதி பாக் நீரிணை மற்றும் மன்னார் வளைகுடா எனப்படும்.</div>`,
          explanation: "பாக் நீரிணை இந்தியாவையும் இலங்கையையும் பிரிக்கிறது.",
          audioScript: "வினா: இந்தியாவையும் இலங்கையையும் பிரிக்கும் நீரிணை எது? விடை: பாக் நீரிணை மற்றும் மன்னார் வளைகுடா."
        },
        {
          id: "soc_2_extra_1m_5",
          subSectionId: "sec_soc_2_extra",
          type: "1m",
          mark: "1 மதிப்பெண்",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (1M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "அரபிக்கடலில் அமைந்துள்ள இந்திய தீவுக்கூட்டம் எது?",
          options: ["அ) அந்தமான் நிகோபார் தீவுகள்","ஆ) இலட்சத்தீவுகள்","இ) மாலத்தீவு","ஈ) மினிகாய் தீவு"],
          ans: `<div style="line-height:1.8;">விடை: <b>ஆ) இலட்சத்தீவுகள்</b>.<br>அரபிக்கடலில் கேரளாவின் மலபார் கடற்கரைக்கு அப்பால் அமைந்துள்ள பவளப்பாறைகளால் உருவான தீவுக்கூட்டம் இலட்சத்தீவுகள் ஆகும்.</div>`,
          explanation: "இலட்சத்தீவுகள் அரபிக்கடலில் அமைந்துள்ள பவளத்தீவுகள் ஆகும்.",
          audioScript: "வினா: அரபிக்கடலில் அமைந்துள்ள தீவுக்கூட்டம் எது? விடை: இலட்சத்தீவுகள்."
        },
        {
          id: "soc_2_extra_2m_1",
          subSectionId: "sec_soc_2_extra",
          type: "2m",
          mark: "2 மதிப்பெண்கள்",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (2M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்தியா ஏன் துணைக்கண்டம் என அழைக்கப்படுகிறது?",
          ans: `<div style="line-height:1.8;">
        <b>இந்தியா ஒரு துணைக்கண்டம்:</b><br>
        • பாகிஸ்தான், நேபாளம், பூடான், பங்களாதேஷ், இலங்கை போன்ற அண்டை நாடுகளுடன் இணைந்து ஒரு கண்டத்திற்குரிய அனைத்து புவியியல் அமைப்புகளையும் இந்தியா கொண்டுள்ளது.<br>
        • இமயமலை, வட இந்திய வளமான சமவெளிகள், தீபகற்பப் பீடபூமி, தார்ப் பாலைவனம் மற்றும் நீண்ட கடற்கரைகள் போன்ற மாறுபட்ட நிலத்தோற்றங்களைக் கொண்டுள்ளது.<br>
        • பல்வேறு காலநிலைகள், தாவரங்கள், விலங்கினங்கள் மற்றும் பலதரப்பட்ட மக்கள், மொழி, பண்பாட்டு பன்முகத்தன்மையைக் கொண்டுள்ளதால் இது 'துணைக்கண்டம்' என அழைக்கப்படுகிறது.
      </div>`,
          explanation: "கண்டத்திற்குரிய நிலத்தோற்றம், காலநிலை, பண்பாட்டு பன்முகத்தன்மை கொண்டதால் இந்தியா துணைக்கண்டம் எனப்படுகிறது.",
          audioScript: "வினா: இந்தியா ஏன் துணைக்கண்டம் என அழைக்கப்படுகிறது? விடை: இந்தியா மிகப்பெரிய நிலப்பரப்பையும், மலைகள், பீடபூமிகள், சமவெளிகள் போன்ற இயற்கை அமைப்புகளையும், தனித்துவமான புவியியல் மற்றும் பண்பாட்டு அடையாளத்தையும் கொண்டுள்ளதால் துணைக்கண்டம் என அழைக்கப்படுகிறது."
        },
        {
          id: "soc_2_extra_2m_2",
          subSectionId: "sec_soc_2_extra",
          type: "2m",
          mark: "2 மதிப்பெண்கள்",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (2M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்திய திட்ட நேரத்தின் முக்கியத்துவம் என்ன?",
          ans: `<div style="line-height:1.8;">
        <b>திட்ட நேரத்தின் முக்கியத்துவம் (82°30′ கிழக்கு):</b><br>
        • இந்தியா மேற்கில் குஜராத் (68°7′ கி) முதல் கிழக்கில் அருணாச்சலப் பிரதேசம் (97°25′ கி) வரை சுமார் 30° தீர்க்கரேகைகளில் பரவியுள்ளது.<br>
        • இதனால் அருணாச்சலப் பிரதேசத்திற்கும் குஜராத்திற்கும் இடையே சுமார் 2 மணி நேர உள்ளூர் நேர வேறுபாடு ஏற்படுகிறது.<br>
        • இரயில்வே கால அட்டவணை, விமானப் போக்குவரத்து, தொலைக்காட்சி/வானொலி ஒளிபரப்பு மற்றும் அலுவலக நிர்வாகக் குழப்பங்களைத் தவிர்க்க, நாட்டின் மையத்தில் செல்லும் 82°30′ கிழக்கு தீர்க்கரேகை நாடு முழுமைக்கும் ஒரே <b>திட்ட நேரமாக (IST)</b> ஏற்றுக்கொள்ளப்பட்டுள்ளது.<br>
        • இது கிரீன்விச் சராசரி நேரத்தை விட <b>5 மணி 30 நிமிடம் முன்னதாக</b> உள்ளது (GMT + 5:30).
      </div>`,
          explanation: "நாடு முழுமைக்கும் ஒரே சீரான நேரத்தைப் பின்பற்ற 82°30' கிழக்கு தீர்க்கரேகை திட்ட நேரமாகக் கொள்ளப்படுகிறது.",
          audioScript: "வினா: இந்திய திட்ட நேரத்தின் முக்கியத்துவம் என்ன? விடை: இந்தியா பல தீர்க்கரேகைகளில் பரவியுள்ளதால் ஏற்படும் 2 மணி நேர வேறுபாட்டைத் தவிர்த்து, நாடு முழுவதும் ஒரே நேரத்தைப் பின்பற்ற 82 பாகை 30 கலை கிழக்கு தீர்க்கரேகை திட்ட நேரமாகக் கொள்ளப்படுகிறது. இது கிரீன்விச் நேரத்தை விட 5 மணி 30 நிமிடம் முன்னதாகும்."
        },
        {
          id: "soc_2_extra_2m_3",
          subSectionId: "sec_soc_2_extra",
          type: "2m",
          mark: "3 மதிப்பெண்கள் (குறுவினா)",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (3M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்தியாவின் புவியியல் அமைவிடத்தின் நன்மைகளை எழுதுக.",
          ans: `<div style="line-height:1.8;">
        <b>அமைவிடத்தின் நன்மைகள்:</b><br>
        1. <b>மைய அமைவிடம்:</b> இந்தியா இந்தியப் பெருங்கடலின் தலைப்பகுதியில், கிழக்கு மற்றும் மேற்கு ஆசியாவிற்கு இடையே மைய அமைவிடத்தைப் பெற்றுள்ளது.<br>
        2. <b>சர்வதேச கடல் வழித்தடங்கள்:</b> சூயஸ் கால்வாய் மற்றும் மலாக்கா நீரிணை வழியே ஐரோப்பிய, ஆப்பிரிக்க நாடுகளையும் தென்கிழக்கு ஆசிய நாடுகளையும் இணைக்கும் சர்வதேச கடல் வழித்தடங்கள் இந்தியா வழியே செல்கின்றன.<br>
        3. <b>வணிக மற்றும் பண்பாட்டுத் தொடர்பு:</b> இந்திய தீபகற்பம் இந்தியப் பெருங்கடலில் நீண்டு அமைந்துள்ளதால், மேற்கு கடற்கரை வழியாக மேற்கு ஆசியா மற்றும் ஐரோப்பாவுடனும், கிழக்கு கடற்கரை வழியாக தென்கிழக்கு ஆசியாவுடனும் நெருங்கிய வர்த்தக, பண்பாட்டுத் தொடர்புகளைப் பேண உதவுகிறது.
      </div>`,
          explanation: "இந்திய பெருங்கடலில் மைய அமைவிடம் கிழக்கு மற்றும் மேற்கு நாடுகளிடையே வணிக மற்றும் பண்பாட்டுத் தொடர்பை ஏற்படுத்துகிறது.",
          audioScript: "வினா: இந்தியாவின் புவியியல் அமைவிடத்தின் நன்மைகளை எழுதுக. விடை: இந்தியா இந்தியப் பெருங்கடலின் மையப் பகுதியில் அமைந்துள்ளது. இது கிழக்கு மற்றும் மேற்கு நாடுகளுக்கிடையே கடல்வழி தொடர்பை ஏற்படுத்தி, சர்வதேச வணிகம் மற்றும் பண்பாட்டுப் பரிமாற்றத்திற்கு உதவுகிறது."
        },
        {
          id: "soc_2_extra_2m_4",
          subSectionId: "sec_soc_2_extra",
          type: "2m",
          mark: "3 மதிப்பெண்கள் (குறுவினா)",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (3M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்தியாவின் முக்கிய இயற்கைப் பிரிவுகளைப் பட்டியலிடுக.",
          ans: `<div style="line-height:1.8;">
        <b>இந்தியாவின் முக்கிய இயற்கைப் பிரிவுகள்:</b><br>
        1. <b>வடக்கு மலைகள் (இமயமலைத் தொடர்)</b><br>
        2. <b>வட இந்தியப் பெரும் சமவெளிகள்</b> (சிந்து, கங்கை, பிரம்மபுத்திரா படுகைகள்)<br>
        3. <b>தீபகற்பப் பீடபூமி</b> (மத்திய உயர்நிலங்கள் மற்றும் தக்காணப் பீடபூமி)<br>
        4. <b>இந்தியப் பாலைவனம் (தார்ப் பாலைவனம்)</b><br>
        5. <b>கடற்கரைச் சமவெளிகள்</b> (மேற்கு மற்றும் கிழக்கு கடற்கரைச் சமவெளிகள்)<br>
        6. <b>தீவுகள்</b> (அந்தமான் நிகோபார் தீவுகள் & இலட்சத்தீவுகள்)
      </div>`,
          explanation: "இமயமலை, வட இந்திய சமவெளி, தீபகற்ப பீடபூமி, தார் பாலைவனம், கடற்கரை சமவெளி, தீவுகள்.",
          audioScript: "வினா: இந்தியாவின் முக்கிய இயற்கைப் பிரிவுகளைப் பட்டியலிடுக. விடை: 1. இமயமலைத் தொடர், 2. வட இந்தியச் சமவெளி, 3. தீபகற்பப் பீடபூமி, 4. இந்தியப் பாலைவனம், 5. கடற்கரைச் சமவெளிகள், 6. தீவுகள்."
        },
        {
          id: "soc_2_extra_5m_1",
          subSectionId: "sec_soc_2_extra",
          type: "5m",
          mark: "5 மதிப்பெண்கள் (விரிவான விடை)",
          examYear: "2025/2026",
          examTag: "கூடுதல் விரிவான வினா (5M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "இந்தியாவின் புவியியல் அமைவிடத்தின் முக்கியத்துவத்தை விளக்குக.",
          ans: `<div style="line-height:1.8;">
        <b>இந்தியாவின் புவியியல் அமைவிடத்தின் முக்கியத்துவம்:</b><br><br>
        <b>1. அரைக்கோள அமைவிடம்:</b><br>
        • இந்தியா முழுமையாக வடக்கு மற்றும் கிழக்கு அரைக்கோளங்களில் அமைந்துள்ளது. ஆசியக் கண்டத்தின் தென்பகுதியில் தீபகற்பமாக அமைந்துள்ளது.<br><br>
        <b>2. இந்தியப் பெருங்கடலில் முதன்மையான நிலை:</b><br>
        • இந்தியப் பெருங்கடலில் வேறு எந்த நாட்டிற்கும் இல்லாத வகையில் இந்தியா மிக நீண்ட கடற்கரையைப் பெற்றுள்ளது. இதனால் இப்பெருங்கடலுக்கு இந்தியா என்ற நாட்டின் பெயர் சூட்டப்பட்டுள்ளது.<br><br>
        <b>3. சர்வதேச வர்த்தக மையம்:</b><br>
        • சூயஸ் கால்வாய் வழியாக ஐரோப்பா, ஆப்பிரிக்கா மற்றும் மேற்கு ஆசிய நாடுகளுடனும், மலாக்கா நீரிணை வழியே கிழக்கு மற்றும் தென்கிழக்கு ஆசிய நாடுகளுடனும் கடல்வழியாக வணிகம் செய்ய மிகச் சாதகமான அமைவிடத்தைப் பெற்றுள்ளது.<br><br>
        <b>4. இயற்கை அரண் மற்றும் பருவக்காற்று பாதுகாப்பு:</b><br>
        • வடக்கில் உள்ள பிரம்மாண்டமான இமயமலை மத்திய ஆசியாவிலிருந்து வீசும் கடும் குளிர்காற்றைத் தடுத்து, தென்மேற்கு பருவக்காற்றை ஈர்த்து இந்தியாவிற்கு வளமான மழையைத் தருகிறது.<br><br>
        <b>5. வரலாற்று மற்றும் பண்பாட்டுப் பரிமாற்றம்:</b><br>
        • பண்டைய காலத்திலிருந்தே கைபர், போலன் கணவாய்கள் மற்றும் கடல்வழிகள் மூலம் இந்திய தத்துவங்கள் (உபநிடதங்கள், இராமாயணம்), எண் கணிதம், மசாலாப் பொருட்கள் உலக நாடுகளுக்குப் பரவ இந்த அமைவிடம் வழிவகுத்தது.
      </div>`,
          detailedSolution: {
            step1: "அரைக்கோள அமைவிடம் மற்றும் இந்தியப் பெருங்கடலில் நீண்ட கடற்கரையுடன் முதன்மை நிலை",
            step2: "சூயஸ் கால்வாய் மற்றும் மலாக்கா நீரிணை வழியே சர்வதேச வர்த்தக இணைப்பு",
            step3: "இமயமலையின் பருவமழைப் பாதுகாப்பு மற்றும் வரலாற்று பண்பாட்டுப் பரிமாற்றம்"
          },
          mistake_warning: `🎯 பொதுத்தேர்வு வழிகாட்டி:
• இந்திய பெருங்கடலின் தலைப்பகுதி, சூயஸ் கால்வாய் வர்த்தக வழித்தடங்கள் ஆகியவற்றை முதன்மையாகக் குறிப்பிடவும்.
• இமயமலையின் அரண் மற்றும் பருவமழைப் பாதுகாப்பைத் தெளிவாக விளக்கவும்.`,
          explanation: "இந்திய பெருங்கடலில் மைய அமைவிடம் சர்வதேச கடல் வணிகம், பருவமழை பாதுகாப்பு மற்றும் பண்பாட்டு பரிமாற்றத்திற்கு உதவுகிறது.",
          audioScript: "வினா: இந்தியாவின் புவியியல் அமைவிடத்தின் முக்கியத்துவத்தை விளக்குக. விடை: இந்தியா வடக்கு கிழக்கு அரைக்கோளத்தில் அமைந்துள்ளது. இந்திய பெருங்கடலில் நீண்ட கடற்கரையைப் பெற்றுள்ளது. சர்வதேச வர்த்தக வழித்தடங்கள் இணையும் மையமாக உள்ளது. வடக்கில் உள்ள இமயமலை நாட்டின் காலநிலையைப் பாதுகாக்கிறது."
        },
        {
          id: "soc_2_extra_2m_5",
          subSectionId: "sec_soc_2_extra",
          type: "2m",
          mark: "2 மதிப்பெண்கள்",
          examYear: "2025/2026",
          examTag: "கூடுதல் வினா (2M)",
          sectionTag: "கூடுதல் பயிற்சி வினாக்கள்",
          isImportant: true,
          isAdditionalPractice: true,
          q: "குஜராத்திற்கும் அருணாச்சலப் பிரதேசத்திற்கும் இடையேயான உள்ளூர் நேர வேறுபாட்டைக் கணக்கிடுக.",
          ans: `<div style="line-height:1.8;">
        <b>நேரக் கணக்கீடு:</b><br>
        • இந்தியாவின் தீர்க்கரேகைப் பரவல்: <b>68°7′ கிழக்கு (குஜராத்) முதல் 97°25′ கிழக்கு (அருணாச்சலப் பிரதேசம்) வரை</b>.<br>
        • தீர்க்கரேகை வேறுபாடு = 97°25′ - 68°7′ ≈ <b>29°18′ (தோராயமாக 30°)</b>.<br>
        • பூமி 1° தீர்க்கரேகையைக் கடக்க எடுத்துக்கொள்ளும் நேரம் = <b>4 நிமிடங்கள்</b>.<br>
        • மொத்த நேர வேறுபாடு = 30° × 4 நிமிடங்கள் = <b>120 நிமிடங்கள் = 2 மணி நேரம்</b>.<br>
        • எனவே, அருணாச்சலப் பிரதேசத்தில் குஜராத்தை விட <b>2 மணி நேரம் முன்னதாகவே</b> சூரியன் உதயமாகிறது.
      </div>`,
          explanation: "1 டிகிரிக்கு 4 நிமிடங்கள் வீதம், 30 டிகிரிக்கு 120 நிமிடங்கள் (2 மணி நேரம்) நேர வேறுபாடு ஏற்படுகிறது.",
          audioScript: "வினா: குஜராத்திற்கும் அருணாச்சலப் பிரதேசத்திற்கும் உள்ள நேர வேறுபாட்டைக் கணக்கிடுக. விடை: தீர்க்கரேகை வேறுபாடு சுமார் 30 பாகை. ஒரு பாகைக்கு 4 நிமிடங்கள் வீதம் 120 நிமிடங்கள், அதாவது 2 மணி நேர வேறுபாடு ஏற்படுகிறது."
        }
      ]
    }

  ]
};
if (typeof window !== 'undefined') { window.SOCIAL_UNIT_2_DATA = SOCIAL_UNIT_2_DATA; }
