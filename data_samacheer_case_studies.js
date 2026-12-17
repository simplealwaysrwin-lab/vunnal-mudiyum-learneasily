/* ============================================================================
   Vunnal Mudiyum — Samacheer 10th Std Chapter-Wise Case Study Questions
   Hidden answers ("Think First!") + Teacher Explanation (Written & Voice TTS)
   Disclaimer: Additional learning questions designed for understanding &
   application — NOT copied from the textbook or claimed as public exam papers.
   ============================================================================ */
(function () {
  'use strict';

  window.SAMACHEER_CASE_STUDIES = {
    /* -----------------------------------------------------------------------
       MATHS UNIT 1 — RELATIONS AND FUNCTIONS (ENGLISH MEDIUM)
       ----------------------------------------------------------------------- */
    math_em_u1: {
      lang: 'en-IN',
      isEm: true,
      title: 'Relations and Functions — 5 Case Studies',
      subtitle: 'Chapter 1 • Think First + Real-Life Use! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m1_em_1',
          num: 1,
          title: 'School Students and Roll Numbers',
          concept: 'Domain and Range',
          mathForm: 'f: A → B  (Domain & Range)',
          realLife: 'Suppose a textbook sum asks for Domain, Range, and whether a mapping is a function. Many students wonder: ‘What is the use of learning this in real life?’ Let us see a real-time problem related to this! In every school, hospital, bank, and exam hall, each student or customer gets one unique Roll Number, ID, or Account Number. Computers use this exact one-to-one mapping so marks, attendance, and bank money never get mixed up between two people!',
          scenario: 'A school has five students. Each student is given a unique roll number.',
          table: {
            headers: ['Student', 'Roll Number'],
            rows: [['Arun', '101'], ['Bala', '102'], ['Chitra', '103'], ['Devi', '104'], ['Ezhil', '105']]
          },
          questions: [
            {
              q: 'Q1. What is the domain of this relation?',
              ans: 'The domain is the set of all students:<br><span class="cs-ans-box">{Arun, Bala, Chitra, Devi, Ezhil}</span>',
              teacher: 'The domain is always the set of all first elements (inputs). Here, the students are the inputs that get assigned roll numbers.'
            },
            {
              q: 'Q2. What is the range?',
              ans: '<span class="cs-ans-box">{101, 102, 103, 104, 105}</span>',
              teacher: 'The range is the set of all second elements (outputs) actually used. Here, every roll number from 101 to 105 is assigned.'
            },
            {
              q: 'Q3. Is this relation a function?',
              ans: '<b>Yes.</b> Every student has <b>exactly one</b> roll number.',
              teacher: 'To test whether a relation is a function, check every input on the left. No student has two roll numbers, and no student is left without one — so it is definitely a function.'
            },
            {
              q: 'Q4. Can two students have the same roll number in this system?',
              ans: '<b>No.</b> Each student is assigned a <b>unique</b> roll number.',
              teacher: 'In a school roll-number system, distinct students must get distinct roll numbers. In mathematics, this special type of function is called a one-to-one function.'
            }
          ]
        },
        {
          id: 'cs_m1_em_2',
          num: 2,
          title: 'Taxi Fare Calculation',
          concept: 'Function and Substitution',
          mathForm: 'f(x) = 50 + 15x',
          realLife: 'Suppose a textbook sum gives f(x) = 50 + 15x. Many students ask: ‘What is the use of learning this sum? Is this going to help in real life?’ Let us see a real-time problem related to this! A taxi charges ₹50 as a fixed charge and ₹15 for every km travelled. Whenever you book a cab, auto, or food delivery app, the app quietly uses f(x) = 50 + 15x — fixed charge + rate × distance — to show your exact bill even before the ride starts!',
          scenario: 'A taxi charges ₹50 as a fixed charge and ₹15 for every kilometre travelled.<br>The fare function is: <span class="cs-formula">f(x) = 50 + 15x</span> (where x is the distance in kilometres).',
          questions: [
            {
              q: 'Q1. Find the fare for 2 km.',
              ans: 'f(2) = 50 + 15(2) = 50 + 30 = <span class="cs-ans-box">₹80</span>',
              teacher: 'Simply replace x with 2. Multiply 15 times 2 first to get 30, then add the fixed charge 50 to get 80 rupees.'
            },
            {
              q: 'Q2. Find the fare for 5 km.',
              ans: 'f(5) = 50 + 15(5) = 50 + 75 = <span class="cs-ans-box">₹125</span>',
              teacher: 'Always follow BODMAS: multiply 15 by 5 equals 75 first, then add 50 to get 125 rupees.'
            },
            {
              q: 'Q3. Find the fare for 10 km.',
              ans: 'f(10) = 50 + 15(10) = 50 + 150 = <span class="cs-ans-box">₹200</span>',
              teacher: 'For 10 km, the distance charge is 150 rupees. Adding the fixed base fare of 50 rupees gives 200 rupees.'
            },
            {
              q: 'Q4. Find the distance travelled if the fare is ₹170.',
              ans: '50 + 15x = 170<br>15x = 170 - 50 = 120<br>x = 120 ÷ 15 = <span class="cs-ans-box">8 km</span>',
              teacher: 'Here the output 170 is given and we work backwards to find the input x. First subtract the fixed charge 50 to get 120, then divide by 15 rupees per km to get 8 kilometres.'
            }
          ]
        },
        {
          id: 'cs_m1_em_3',
          num: 3,
          title: 'Vending Machine',
          concept: 'Function',
          mathForm: 'f(x) = 20x',
          realLife: 'Suppose a textbook sum gives f(x) = 20x. You may wonder why we write ‘f(x)’ instead of just multiplying! Let us see a real-time problem: a vending machine sells one water bottle for ₹20. Supermarket scanners, ticket counters, and online shopping carts store this rule f(x) = 20x so that any quantity you enter instantly gives one exact, error-free total bill — 3 bottles can never show two different prices!',
          scenario: 'A vending machine sells one water bottle for ₹20.<br>The cost function is: <span class="cs-formula">f(x) = 20x</span> (where x is the number of bottles purchased).',
          questions: [
            {
              q: 'Q1. Find the cost of 3 bottles.',
              ans: 'f(3) = 20(3) = <span class="cs-ans-box">₹60</span>',
              teacher: 'Each bottle costs 20 rupees, so for 3 bottles substitute x equals 3: 20 multiplied by 3 equals 60 rupees.'
            },
            {
              q: 'Q2. Find the cost of 7 bottles.',
              ans: 'f(7) = 20(7) = <span class="cs-ans-box">₹140</span>',
              teacher: 'Substitute x equals 7 into f of x equals 20x: 20 multiplied by 7 equals 140 rupees.'
            },
            {
              q: 'Q3. How many bottles can be purchased for ₹200?',
              ans: '20x = 200<br>x = 200 ÷ 20 = <span class="cs-ans-box">10 bottles</span>',
              teacher: 'Set the total cost equal to 200 and divide by the price of one bottle (20). You can buy exactly 10 bottles.'
            },
            {
              q: 'Q4. Is the above relation a function?',
              ans: '<b>Yes.</b> Every number of bottles has <b>exactly one</b> total cost.',
              teacher: 'Buying 3 bottles can never have two different prices at the same machine! One input always gives one exact output, so it is a function.'
            }
          ]
        },
        {
          id: 'cs_m1_em_4',
          num: 4,
          title: 'Temperature Conversion',
          concept: 'Function and Algebra',
          mathForm: 'f(x) = (9/5)x + 32',
          realLife: 'Suppose a textbook sum gives f(x) = (9/5)x + 32. Students often ask: ‘Where will I ever use this fraction formula?’ Let us see it in real life! Hospitals measure fever in °F (like 98.6°F), while Indian weather news uses °C (like 37°C). Weather apps, digital thermometers, and cooking ovens run this exact function f(x) = (9/5)x + 32 to convert between Celsius and Fahrenheit accurately!',
          scenario: 'The relationship between Celsius and Fahrenheit is given by:<br><span class="cs-formula">f(x) = <span class="cs-frac"><span>9</span><span>5</span></span>x + 32</span> (where x represents temperature in Celsius).',
          questions: [
            {
              q: 'Q1. Convert 0°C into Fahrenheit.',
              ans: 'f(0) = (9/5)(0) + 32 = <span class="cs-ans-box">32°F</span>',
              teacher: 'Zero times anything is zero! So at 0 degrees Celsius — the freezing point of water — Fahrenheit is exactly 32 degrees.'
            },
            {
              q: 'Q2. Convert 100°C into Fahrenheit.',
              ans: 'f(100) = (9/5)(100) + 32 = 180 + 32 = <span class="cs-ans-box">212°F</span>',
              teacher: 'Cancel 5 with 100 first to get 20. Then 9 times 20 is 180, and 180 plus 32 equals 212 degrees Fahrenheit — the boiling point of water.'
            },
            {
              q: 'Q3. Convert 25°C into Fahrenheit.',
              ans: 'f(25) = (9/5)(25) + 32 = 45 + 32 = <span class="cs-ans-box">77°F</span>',
              teacher: 'Cancel 5 with 25 to get 5. Multiply 9 times 5 equals 45, then add 32 to get 77 degrees Fahrenheit.'
            },
            {
              q: 'Q4. Find Celsius temperature when Fahrenheit is 68°F.',
              ans: '68 = (9/5)x + 32<br>36 = (9/5)x<br>x = (36 × 5) ÷ 9 = <span class="cs-ans-box">20°C</span>',
              teacher: 'Subtract 32 from 68 first to get 36. Then multiply by 5 and divide by 9. Since 36 divided by 9 is 4, 4 times 5 gives 20 degrees Celsius.'
            }
          ]
        },
        {
          id: 'cs_m1_em_5',
          num: 5,
          title: 'Mapping Students to Their Favourite Subjects',
          concept: 'Mapping',
          mathForm: 'A → B  (Many-to-one Mapping)',
          realLife: 'Suppose a textbook sum draws arrows from set A to set B. Many students wonder: ‘Why do we learn arrow diagrams?’ Let us see a real-time example! When students pick their favourite subject, club, or elective — or when passengers book seats on one bus — two different people can pick the same choice. Apps use this many-to-one function to group students into clubs and count seats cleanly!',
          scenario: 'A group of students selects their favourite subjects.<br><b>A</b> = {A, B, C, D} &nbsp;•&nbsp; <b>B</b> = {Maths, Science, English}<br>Mapping: <b>A → Maths, B → Science, C → Maths, D → English</b>',
          questions: [
            {
              q: 'Q1. What is the domain?',
              ans: '<span class="cs-ans-box">{A, B, C, D}</span>',
              teacher: 'The domain is the complete set of inputs — all four students A, B, C, and D.'
            },
            {
              q: 'Q2. What is the range?',
              ans: '<span class="cs-ans-box">{Maths, Science, English}</span>',
              teacher: 'The range contains every subject that was chosen by at least one student. Notice Maths is written only once inside a set, even though two students chose it.'
            },
            {
              q: 'Q3. Is this a function?',
              ans: '<b>Yes.</b> Each student selects <b>exactly one</b> favourite subject.',
              teacher: 'Look at every arrow starting from A, B, C, and D — each student has exactly one outgoing arrow. Therefore, it is a valid function.'
            },
            {
              q: 'Q4. Can two students select the same favourite subject and still form a function?',
              ans: '<b>Yes.</b> Students A and C both selected Maths. This is still a function because each student has <b>exactly one output</b>.',
              teacher: 'This is a very important concept! Two inputs sharing the same output is completely allowed — it is called a many-to-one function. What is NOT allowed is one student having two different outputs.'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. Roll Numbers', concept: 'Domain and Range' },
        { caseName: '2. Taxi Fare', concept: 'Function and Substitution' },
        { caseName: '3. Vending Machine', concept: 'Function' },
        { caseName: '4. Temperature', concept: 'Function and Algebra' },
        { caseName: '5. Favourite Subjects', concept: 'Mapping' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 1 — உறவுகளும் சார்புகளும் (TAMIL MEDIUM — IDENTICAL VALUES!)
       ----------------------------------------------------------------------- */
    math_tm_u1: {
      lang: 'ta-IN',
      isEm: false,
      title: 'உறவுகளும் சார்புகளும் — 5 சூழ்நிலை வினாக்கள் (Case Studies)',
      subtitle: 'பாடம் 1 • முதலில் நீங்களே யோசித்துப் பாருங்கள் + நிஜ வாழ்க்கைப் பயன்பாடு! விடைகள் மறைக்கப்பட்டுள்ளன.',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m1_tm_1',
          num: 1,
          title: 'பள்ளி மாணவர்களும் வருகைப் பதிவு எண்களும் (Roll Numbers)',
          concept: 'மதிப்பகம் மற்றும் வீச்சகம் (Domain & Range)',
          mathForm: 'f: A → B  (மதிப்பகம் & வீச்சகம்)',
          realLife: 'பாடப்புத்தகத்தில் மதிப்பகம், வீச்சகம் மற்றும் சார்பு எனக் கேட்டால், ‘இதைக் கற்று நிஜ வாழ்க்கையில் என்ன பயன்?’ என்று பல மாணவர்கள் யோசிப்பார்கள். இதற்கான நிஜ வாழ்க்கை எடுத்துக்காட்டைப் பார்ப்போம்! ஒவ்வொரு பள்ளி, மருத்துவமனை, வங்கி மற்றும் தேர்வு அறையிலும் ஒவ்வொருவருக்கும் ஒரு தனிப்பட்ட பதிவு எண் (Roll No / Account No) வழங்கப்படுகிறது. மதிப்பெண்களும் வங்கிப் பணமும் இருவரிடையே மாறிவிடாமல் இருக்கக் கணினிகள் இந்த ஒன்றுக்கொன்றான சார்பைத்தான் பயன்படுத்துகின்றன!',
          scenario: 'ஒரு பள்ளியில் ஐந்து மாணவர்கள் உள்ளனர். ஒவ்வொரு மாணவருக்கும் தனிப்பட்ட வருகைப் பதிவு எண் (Roll Number) வழங்கப்பட்டுள்ளது.',
          table: {
            headers: ['மாணவர்', 'பதிவு எண்'],
            rows: [['அருண் (Arun)', '101'], ['பாலா (Bala)', '102'], ['சித்ரா (Chitra)', '103'], ['தேவி (Devi)', '104'], ['எழில் (Ezhil)', '105']]
          },
          questions: [
            {
              q: 'Q1. இந்த உறவின் மதிப்பகம் (Domain) என்ன?',
              ans: 'மதிப்பகம் என்பது அனைத்து மாணவர்களின் கணம்:<br><span class="cs-ans-box">{அருண், பாலா, சித்ரா, தேவி, எழில்}</span>',
              teacher: 'மதிப்பகம் என்பது எப்போதும் முதல் உறுப்புகளின் (உள்ளீடுகளின்) கணமாகும். இங்கே மாணவர்கள் அனைவரும் உள்ளீடுகளாக உள்ளனர்.'
            },
            {
              q: 'Q2. இதன் வீச்சகம் (Range) என்ன?',
              ans: '<span class="cs-ans-box">{101, 102, 103, 104, 105}</span>',
              teacher: 'வீச்சகம் என்பது கிடைத்த வெளியீடுகளின் கணமாகும். 101 முதல் 105 வரையிலான அனைத்துப் பதிவு எண்களும் பயன்படுத்தப்பட்டுள்ளன.'
            },
            {
              q: 'Q3. இந்த உறவு ஒரு சார்பா (Function)?',
              ans: '<b>ஆம்.</b> ஒவ்வொரு மாணவருக்கும் <b>ஒரே ஒரு</b> பதிவு எண் மட்டுமே உள்ளது.',
              teacher: 'ஒரு உறவு சார்பாக இருக்க வேண்டுமெனில், இடது புறமுள்ள ஒவ்வொரு உள்ளீட்டிற்கும் சரியாக ஒரே ஒரு வெளியீடு இருக்க வேண்டும். இங்கே எந்த மாணவருக்கும் இரண்டு எண்கள் இல்லை; எனவே இது ஒரு சார்பு.'
            },
            {
              q: 'Q4. இந்த முறையில் இரு மாணவர்களுக்கு ஒரே பதிவு எண் இருக்க முடியுமா?',
              ans: '<b>இல்லை.</b> ஒவ்வொரு மாணவருக்கும் <b>தனிப்பட்ட (Unique)</b> பதிவு எண் வழங்கப்படுகிறது.',
              teacher: 'வெவ்வேறு மாணவர்களுக்கு வெவ்வேறு பதிவு எண்கள் வழங்கப்படுவதால், கணிதத்தில் இது ஒரு ஒன்றுக்கொன்றான சார்பு (One-to-one function) எனப்படும்.'
            }
          ]
        },
        {
          id: 'cs_m1_tm_2',
          num: 2,
          title: 'வாடகைக் கார் கட்டணக் கணக்கீடு (Taxi Fare)',
          concept: 'சார்பு மற்றும் பிரதியிடல்',
          mathForm: 'f(x) = 50 + 15x',
          realLife: 'பாடப்புத்தகத்தில் f(x) = 50 + 15x என்று ஒரு கணக்கு கொடுக்கப்பட்டால், ‘இதைக் கற்று என்ன பயன்? நிஜ வாழ்க்கையில் இது உதவுமா?’ எனப் பல மாணவர்கள் கேட்பார்கள். இதற்கான நிஜ வாழ்க்கை எடுத்துக்காட்டைப் பார்ப்போம்! ஒரு வாடகைக் கார் ₹50 நிலையான கட்டணமாகவும், ஒவ்வொரு கிலோமீட்டருக்கும் ₹15 ஆகவும் வசூலிக்கிறது. நீங்கள் கார், ஆட்டோ அல்லது டெலிவரி ஆப் புக் செய்யும்போது, பயணம் தொடங்கும் முன்பே மொத்தக் கட்டணத்தைக் கணக்கிட அந்த ஆப் இதே f(x) = 50 + 15x சூத்திரத்தைத்தான் பயன்படுத்துகிறது!',
          scenario: 'ஒரு வாடகைக் கார் ₹50 நிலையான கட்டணமாகவும், பயணிக்கும் ஒவ்வொரு கிலோமீட்டருக்கும் ₹15 ஆகவும் வசூலிக்கிறது.<br>கட்டணச் சார்பு: <span class="cs-formula">f(x) = 50 + 15x</span> (x என்பது கிலோமீட்டரில் தூரம்).',
          questions: [
            {
              q: 'Q1. 2 கி.மீ தூரத்திற்கான கட்டணத்தைக் காண்க.',
              ans: 'f(2) = 50 + 15(2) = 50 + 30 = <span class="cs-ans-box">₹80</span>',
              teacher: 'x-க்குப் பதிலாக 2 எனப் பிரதியிடவும். முதலில் 15 பெருக்கல் 2 = 30 எனக் கணக்கிட்டு, பிறகு நிலையான கட்டணம் 50-ஐக் கூட்டினால் ₹80 கிடைக்கும்.'
            },
            {
              q: 'Q2. 5 கி.மீ தூரத்திற்கான கட்டணத்தைக் காண்க.',
              ans: 'f(5) = 50 + 15(5) = 50 + 75 = <span class="cs-ans-box">₹125</span>',
              teacher: 'முதலில் 15 பெருக்கல் 5 = 75 எனக் காணவும். அதனுடன் நிலையான கட்டணம் 50-ஐக் கூட்டினால் ₹125 வரும்.'
            },
            {
              q: 'Q3. 10 கி.மீ தூரத்திற்கான கட்டணத்தைக் காண்க.',
              ans: 'f(10) = 50 + 15(10) = 50 + 150 = <span class="cs-ans-box">₹200</span>',
              teacher: '10 கிலோமீட்டருக்கு தூரக் கட்டணம் 150 ரூபாய். அதனுடன் அடிப்படைக் கட்டணம் 50 ரூபாயைக் கூட்டினால் மொத்தம் 200 ரூபாய்.'
            },
            {
              q: 'Q4. மொத்தக் கட்டணம் ₹170 எனில் பயணித்த தூரத்தைக் காண்க.',
              ans: '50 + 15x = 170<br>15x = 170 - 50 = 120<br>x = 120 ÷ 15 = <span class="cs-ans-box">8 கி.மீ</span>',
              teacher: 'இங்கே வெளியீடு 170 கொடுக்கப்பட்டுள்ளது; உள்ளீடு x-ஐக் காண வேண்டும். முதலில் 170-இலிருந்து நிலையான கட்டணம் 50-ஐக் கழித்தால் 120 வரும். 120-ஐ 15-ஆல் வகுத்தால் 8 கிலோமீட்டர் கிடைக்கும்.'
            }
          ]
        },
        {
          id: 'cs_m1_tm_3',
          num: 3,
          title: 'தானியங்கி விற்பனை இயந்திரம் (Vending Machine)',
          concept: 'சார்பு (Function)',
          mathForm: 'f(x) = 20x',
          realLife: 'பாடப்புத்தகத்தில் f(x) = 20x எனப் பார்த்தால், ‘ஏன் f(x) என்று எழுத வேண்டும்?’ எனத் தோன்றலாம். இதற்கான நிஜ வாழ்க்கை எடுத்துக்காட்டு: ஒரு விற்பனை இயந்திரம் ஒரு தண்ணீர் பாட்டிலை ₹20-க்கு விற்கிறது. சூப்பர்மார்க்கெட் பில்லிங் கருவி, டிக்கெட் கவுண்டர், ஆன்லைன் கடைகள் அனைத்தும் இந்த f(x) = 20x விதியைச் சேமித்து வைத்திருப்பதால், நீங்கள் எந்த எண்ணிக்கையை உள்ளிட்டாலும் ஒரே துல்லியமான மொத்தத் தொகை தவறின்றி வருகிறது!',
          scenario: 'ஒரு தானியங்கி இயந்திரம் ஒரு தண்ணீர் பாட்டிலை ₹20-க்கு விற்கிறது.<br>விலைச் சார்பு: <span class="cs-formula">f(x) = 20x</span> (x என்பது வாங்கும் பாட்டில்களின் எண்ணிக்கை).',
          questions: [
            {
              q: 'Q1. 3 பாட்டில்களின் விலையைக் காண்க.',
              ans: 'f(3) = 20(3) = <span class="cs-ans-box">₹60</span>',
              teacher: 'ஒரு பாட்டில் 20 ரூபாய் என்பதால், 3 பாட்டில்களுக்கு 20 பெருக்கல் 3 = 60 ரூபாய்.'
            },
            {
              q: 'Q2. 7 பாட்டில்களின் விலையைக் காண்க.',
              ans: 'f(7) = 20(7) = <span class="cs-ans-box">₹140</span>',
              teacher: 'x-க்குப் பதிலாக 7 எனப் பிரதியிட்டால், 20 பெருக்கல் 7 = 140 ரூபாய் கிடைக்கும்.'
            },
            {
              q: 'Q3. ₹200-க்கு எத்தனை பாட்டில்கள் வாங்கலாம்?',
              ans: '20x = 200<br>x = 200 ÷ 20 = <span class="cs-ans-box">10 பாட்டில்கள்</span>',
              teacher: 'மொத்தத் தொகை 200-ஐ ஒரு பாட்டிலின் விலை 20-ஆல் வகுத்தால், சரியாக 10 பாட்டில்கள் வாங்க முடியும்.'
            },
            {
              q: 'Q4. மேலுள்ள உறவு ஒரு சார்பா?',
              ans: '<b>ஆம்.</b> ஒவ்வொரு பாட்டில் எண்ணிக்கைக்கும் <b>ஒரே ஒரு</b> மொத்த விலை மட்டுமே உள்ளது.',
              teacher: '3 பாட்டில்களுக்கு ஒரே நேரத்தில் இரு வேறு விலைகள் இருக்க முடியாது. ஒவ்வொரு உள்ளீட்டிற்கும் ஒரே ஒரு வெளியீடு இருப்பதால் இது ஒரு சார்பு.'
            }
          ]
        },
        {
          id: 'cs_m1_tm_4',
          num: 4,
          title: 'வெப்பநிலை மாற்றம் (Temperature Conversion)',
          concept: 'சார்பு மற்றும் இயற்கணிதம்',
          mathForm: 'f(x) = (9/5)x + 32',
          realLife: 'பாடப்புத்தகத்தில் f(x) = (9/5)x + 32 என்ற பின்னச் சூத்திரத்தைப் பார்த்தால், ‘இது எங்கே பயன்படுகிறது?’ என்று தோன்றும். நிஜ வாழ்க்கையில் பாருங்கள்! மருத்துவமனை தெர்மாமீட்டர் காய்ச்சலை °F (98.6°F) அளவில் காட்டுகிறது; ஆனால் வானிலைச் செய்திகள் °C (37°C) அளவில் காட்டுகின்றன. வானிலை ஆப், தெர்மாமீட்டர் மற்றும் அடுப்பு (oven) கருவிகள் செல்சியஸை ஃபாரன்ஹீட்டாக மாற்ற இதே f(x) = (9/5)x + 32 சூத்திரத்தைத்தான் பயன்படுத்துகின்றன!',
          scenario: 'செல்சியஸ் மற்றும் ஃபாரன்ஹீட் இடையிலான தொடர்பு:<br><span class="cs-formula">f(x) = <span class="cs-frac"><span>9</span><span>5</span></span>x + 32</span> (x என்பது செல்சியஸ் வெப்பநிலை).',
          questions: [
            {
              q: 'Q1. 0°C-ஐ ஃபாரன்ஹீட்டாக மாற்றுக.',
              ans: 'f(0) = (9/5)(0) + 32 = <span class="cs-ans-box">32°F</span>',
              teacher: 'எந்த எண்ணையும் 0-ஆல் பெருக்கினால் 0. எனவே நீரின் உறைநிலையான 0 டிகிரி செல்சியஸ் என்பது 32 டிகிரி ஃபாரன்ஹீட் ஆகும்.'
            },
            {
              q: 'Q2. 100°C-ஐ ஃபாரன்ஹீட்டாக மாற்றுக.',
              ans: 'f(100) = (9/5)(100) + 32 = 180 + 32 = <span class="cs-ans-box">212°F</span>',
              teacher: '100-ஐ 5-ஆல் வகுத்தால் 20. 9 பெருக்கல் 20 = 180. அதனுடன் 32 கூட்டினால் 212 டிகிரி ஃபாரன்ஹீட் — இது நீரின் கொதிநிலை.'
            },
            {
              q: 'Q3. 25°C-ஐ ஃபாரன்ஹீட்டாக மாற்றுக.',
              ans: 'f(25) = (9/5)(25) + 32 = 45 + 32 = <span class="cs-ans-box">77°F</span>',
              teacher: '25-ஐ 5-ஆல் வகுத்தால் 5. 9 பெருக்கல் 5 = 45. அதனுடன் 32 கூட்டினால் 77 டிகிரி ஃபாரன்ஹீட் கிடைக்கும்.'
            },
            {
              q: 'Q4. ஃபாரன்ஹீட் 68°F எனில் செல்சியஸ் வெப்பநிலையைக் காண்க.',
              ans: '68 = (9/5)x + 32<br>36 = (9/5)x<br>x = (36 × 5) ÷ 9 = <span class="cs-ans-box">20°C</span>',
              teacher: '68-இலிருந்து 32-ஐக் கழித்தால் 36 வரும். பிறகு 36-ஐ 9-ஆல் வகுத்தால் 4; 4 பெருக்கல் 5 = 20 டிகிரி செல்சியஸ்.'
            }
          ]
        },
        {
          id: 'cs_m1_tm_5',
          num: 5,
          title: 'மாணவர்களுக்கும் விருப்பப் பாடங்களுக்கும் இடையிலான சார்பு',
          concept: 'சார்புக் குறியீடு / பொருத்தம் (Mapping)',
          mathForm: 'A → B  (பலவற்றுக்கு ஒன்றான சார்பு)',
          realLife: 'கணத்தில் A-லிருந்து B-க்கு அம்புக்குறி வரைவதைப் பார்த்து ‘இதனால் நிஜ வாழ்க்கையில் என்ன பயன்?’ என மாணவர்கள் கேட்பார்கள். ஒரு பள்ளியில் மாணவர்கள் தங்களுக்குப் பிடித்த பாடம் அல்லது விளையாட்டு மன்றத்தைத் தேர்ந்தெடுக்கும்போது, பல மாணவர்கள் ஒரே பாடத்தைத் தேர்வு செய்யலாம். தேர்வுப் பட்டியல், பள்ளி மன்றப் பிரிவு மற்றும் பேருந்து முன்பதிவு மென்பொருட்கள் அனைத்தும் இந்தப் பலவற்றுக்கு ஒன்றான சார்பைத்தான் பயன்படுத்துகின்றன!',
          scenario: 'ஒரு குழுவிலுள்ள மாணவர்கள் தங்களுக்குப் பிடித்த பாடத்தைத் தேர்ந்தெடுக்கின்றனர்.<br><b>A</b> = {A, B, C, D} &nbsp;•&nbsp; <b>B</b> = {கணிதம், அறிவியல், ஆங்கிலம்}<br>பொருத்தம்: <b>A → கணிதம், B → அறிவியல், C → கணிதம், D → ஆங்கிலம்</b>',
          questions: [
            {
              q: 'Q1. இதன் மதிப்பகம் (Domain) என்ன?',
              ans: '<span class="cs-ans-box">{A, B, C, D}</span>',
              teacher: 'மதிப்பகம் என்பது உள்ளீடுகளின் கணம் — அதாவது A, B, C, D ஆகிய நான்கு மாணவர்களும்.'
            },
            {
              q: 'Q2. இதன் வீச்சகம் (Range) என்ன?',
              ans: '<span class="cs-ans-box">{கணிதம், அறிவியல், ஆங்கிலம்}</span>',
              teacher: 'குறைந்தது ஒரு மாணவரால் தேர்ந்தெடுக்கப்பட்ட பாடங்கள் வீச்சகத்தில் வரும். கணிதம் இரு முறை தேர்ந்தெடுக்கப்பட்டாலும் கணத்தில் ஒரு முறை மட்டுமே எழுத வேண்டும்.'
            },
            {
              q: 'Q3. இது ஒரு சார்பா?',
              ans: '<b>ஆம்.</b> ஒவ்வொரு மாணவரும் <b>ஒரே ஒரு</b> விருப்பப் பாடத்தை மட்டுமே தேர்ந்தெடுத்துள்ளனர்.',
              teacher: 'A, B, C, D ஆகிய ஒவ்வொரு மாணவரிடமிருந்தும் ஒரே ஒரு அம்புக்குறி மட்டுமே செல்கிறது; எனவே இது ஒரு சார்பு.'
            },
            {
              q: 'Q4. இரு மாணவர்கள் ஒரே விருப்பப் பாடத்தைத் தேர்ந்தெடுத்தாலும் அது சார்பாகுமா?',
              ans: '<b>ஆம்.</b> மாணவர்கள் A மற்றும் C இருவரும் கணிதத்தைத் தேர்ந்தெடுத்துள்ளனர். ஒவ்வொரு மாணவருக்கும் <b>ஒரே ஒரு வெளியீடு</b> இருப்பதால் இது ஒரு சார்புதான்.',
              teacher: 'இது மிக முக்கியமான கருத்து! பல உள்ளீடுகள் ஒரே வெளியீட்டுக்குச் செல்லலாம் — இதைப் பலவற்றுக்கு ஒன்றான சார்பு (Many-to-one function) என்போம். ஒரு உள்ளீட்டிற்கு இரு வேறு வெளியீடுகள் மட்டுமே இருக்கக் கூடாது.'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. வருகைப் பதிவு எண்கள்', concept: 'மதிப்பகம் மற்றும் வீச்சகம்' },
        { caseName: '2. வாடகைக் கார் கட்டணம்', concept: 'சார்பு மற்றும் பிரதியிடல்' },
        { caseName: '3. விற்பனை இயந்திரம்', concept: 'சார்பு' },
        { caseName: '4. வெப்பநிலை மாற்றம்', concept: 'சார்பு மற்றும் இயற்கணிதம்' },
        { caseName: '5. விருப்பப் பாடங்கள்', concept: 'பொருத்தம் (Mapping)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 2 — NUMBERS AND SEQUENCES (ENGLISH MEDIUM)
       ----------------------------------------------------------------------- */
    math_em_u2: {
      lang: 'en-IN',
      isEm: true,
      title: 'Numbers and Sequences — 5 Case Studies',
      subtitle: 'Chapter 2 • Think First + Real-Life Use! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      revTitle: 'Chapter 2 – Case Study Revision',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m2_em_1',
          num: 1,
          title: 'Packing Mangoes in Crates',
          concept: "Euclid's Division Lemma & HCF",
          mathForm: 'a = bq + r  (0 ≤ r < b)',
          realLife: 'Suppose a textbook sum asks you to write 140 = 12q + r or find the HCF of 140 and 168. Students often wonder: ‘Is this ever used outside exams?’ Look at a real-time problem: a farmer packs mangoes into crates of 12 per box! Wholesale fruit markets, egg trays, milk dairies, and delivery warehouses use a = bq + r and HCF every day to count full boxes, leftover pieces, and the largest equal box size that leaves zero waste!',
          scenario: 'A farmer harvests mangoes and packs them in crates holding <b>12 mangoes per crate</b>.<br>On Monday he harvests <b>140 mangoes</b>, and on Tuesday he harvests <b>168 mangoes</b>.',
          table: {
            headers: ['Day', 'Mangoes Harvested'],
            rows: [['Monday', '140'], ['Tuesday', '168']]
          },
          questions: [
            {
              q: 'Q1. Write Monday’s 140 mangoes in the form a = bq + r (with b = 12).',
              ans: '140 = 12 × 11 + 8<br><span class="cs-ans-box">q = 11 full crates, r = 8 leftover mangoes</span>',
              teacher: 'Divide 140 by 12. Twelve times 11 is 132, leaving a remainder of 8. Always check that remainder r is smaller than divisor 12 — here 8 is less than 12.'
            },
            {
              q: 'Q2. How many more mangoes are needed on Monday to fill one more full crate?',
              ans: '12 - 8 = <span class="cs-ans-box">4 mangoes</span>',
              teacher: 'Monday already has 8 leftover mangoes sitting outside the 11 full crates. Subtract 8 from the crate size 12 to get 4 more mangoes needed to reach 144.'
            },
            {
              q: 'Q3. Using Euclid’s Division Algorithm, find the HCF of 140 and 168 (largest equal crate size with zero leftovers on both days).',
              ans: '168 = 140 × 1 + 28<br>140 = 28 × 5 + 0<br><span class="cs-ans-box">HCF = 28 mangoes</span>',
              teacher: 'Divide the larger number 168 by 140 to get remainder 28. Then divide the previous divisor 140 by 28. The remainder becomes 0, so the last divisor 28 is the HCF.'
            },
            {
              q: 'Q4. When 168 mangoes are packed into 12-mango crates, what is the remainder r?',
              ans: '168 = 12 × 14 + 0<br><span class="cs-ans-box">r = 0 (14 full crates)</span>',
              teacher: 'Since 12 multiplied by 14 equals 168 exactly, there are zero mangoes left over. Whenever remainder is 0, the divisor divides the dividend completely.'
            }
          ]
        },
        {
          id: 'cs_m2_em_2',
          num: 2,
          title: 'School Bus & Digital Clock',
          concept: 'Modular Arithmetic',
          mathForm: 'a ≡ b (mod m)',
          realLife: 'Suppose a textbook sum asks for 47 ≡ 11 (mod 9) or (9 + 5) mod 12. Students often ask: ‘Who actually uses mod in real life?’ You do — every single day! A 12-hour clock works in mod 12, weekly days work in mod 7, and train schedules, nurse duty shifts, festival date predictors, and even bank OTP security codes run on modular arithmetic!',
          scenario: 'A school uses a 12-hour clock (<b>mod 12</b>) for its bus schedule and a 7-day cycle (<b>mod 7</b>) for weekly club meetings.<br>A bus starts at <b>9:00 AM</b> and takes <b>5 hours</b> for a round trip.',
          questions: [
            {
              q: 'Q1. Find the bus return time using modulo 12: (9 + 5) (mod 12).',
              ans: '9 + 5 = 14<br>14 ≡ 2 (mod 12) ⇒ <span class="cs-ans-box">2:00 PM</span>',
              teacher: 'On a 12-hour clock, time wraps around after 12. Since 14 is 2 more than 12, the clock moves past noon and shows 2:00 PM.'
            },
            {
              q: 'Q2. If a 17-hour maintenance check starts at midnight (0:00), what time does a 12-hour clock show when finished?',
              ans: '17 = 12 × 1 + 5 ⇒ 17 ≡ 5 (mod 12)<br><span class="cs-ans-box">5:00 PM</span>',
              teacher: 'Divide 17 by 12 and take the remainder 5. One full 12-hour cycle reaches noon, and 5 more hours takes us to 5:00 PM.'
            },
            {
              q: 'Q3. If today is Wednesday, what day of the week will it be 25 days later?',
              ans: '25 = 7 × 3 + 4 ⇒ 25 ≡ 4 (mod 7)<br>Wednesday + 4 days = <span class="cs-ans-box">Sunday</span>',
              teacher: 'Every 7 days brings us back to Wednesday! After 3 full weeks (21 days) it is Wednesday again, so count 4 days forward: Thursday, Friday, Saturday, Sunday.'
            },
            {
              q: 'Q4. Check whether 47 ≡ 11 (mod 9) is true or false.',
              ans: '47 - 11 = 36 = 9 × 4 (divisible by 9)<br><span class="cs-ans-box">Yes, True</span>',
              teacher: 'To test a congruence modulo 9, subtract the two numbers first. Here 47 minus 11 is 36, which divides evenly by 9 with remainder 0 — so the statement is true.'
            }
          ]
        },
        {
          id: 'cs_m2_em_3',
          num: 3,
          title: 'Auditorium Seating Plan',
          concept: 'Arithmetic Progression (AP)',
          mathForm: 'tₙ = a + (n − 1)d  |  Sₙ = (n/2)(a + l)',
          realLife: 'Suppose a textbook sum gives a = 20, d = 4 and asks for t₁₅ and S₁₅. You may wonder: ‘Why do I need this formula?’ Let us see a real-time problem: a school auditorium adds 4 extra chairs in every row! Stadium architects, cinema halls, wedding event planners, and even annual salary increment plans use AP formulas to calculate exact row counts and total capacity in seconds without counting every chair!',
          scenario: 'A school auditorium arranges chairs row by row in an Arithmetic Progression for <b>15 rows</b>.',
          table: {
            headers: ['Row Number', 'Number of Seats'],
            rows: [['Row 1', '20'], ['Row 2', '24'], ['Row 3', '28'], ['Row 4', '32']]
          },
          questions: [
            {
              q: 'Q1. Find the first term a and the common difference d.',
              ans: 'a = 20, d = 24 - 20 = 4<br><span class="cs-ans-box">a = 20, d = 4</span>',
              teacher: 'The first term a is simply the number of seats in Row 1, which is 20. Subtract Row 1 from Row 2 to get the constant step size d equals 4 seats.'
            },
            {
              q: 'Q2. How many seats are in the 10th row?',
              ans: 't₁₀ = a + (10 - 1)d = 20 + 9(4) = 20 + 36 = <span class="cs-ans-box">56 seats</span>',
              teacher: 'Use the nth term formula a plus (n minus 1) times d. For the 10th row, we add 9 jumps of 4 seats (36) to the first row (20) to get 56 seats.'
            },
            {
              q: 'Q3. How many seats are in the 15th (last) row?',
              ans: 't₁₅ = 20 + (15 - 1)(4) = 20 + 56 = <span class="cs-ans-box">76 seats</span>',
              teacher: 'For row 15, multiply 14 by 4 equals 56, then add 20. That gives 76 seats in the very last row.'
            },
            {
              q: 'Q4. Find the total number of seats in all 15 rows.',
              ans: 'S₁₅ = (15 ÷ 2)(a + l) = (15 ÷ 2)(20 + 76) = 15 × 48 = <span class="cs-ans-box">720 seats</span>',
              teacher: 'Since we already know the first row (20) and the last row (76), use the shortcut (n/2)(a + l). Half of 96 is 48, and 15 times 48 equals 720 seats.'
            }
          ]
        },
        {
          id: 'cs_m2_em_4',
          num: 4,
          title: 'Saving Coins & Doubling Pattern',
          concept: 'Geometric Progression (GP)',
          mathForm: 'tₙ = a · rⁿ⁻¹  |  Sₙ = a(rⁿ − 1)/(r − 1)',
          realLife: 'Suppose a textbook sum says a = 5, r = 2 and asks for t₆ and S₆. Does doubling happen in real life? YES! Divya’s weekly doubling savings shows how small amounts explode quickly. Banks use GP ideas for compound interest and long-term SIP savings; doctors use GP to track how fast bacteria multiply; and social media engineers use it to understand how a video goes viral!',
          scenario: 'Divya starts a weekly savings challenge where she <b>doubles</b> the amount she saves every week.',
          table: {
            headers: ['Week', 'Weekly Saving'],
            rows: [['Week 1', '₹5'], ['Week 2', '₹10'], ['Week 3', '₹20'], ['Week 4', '₹40']]
          },
          questions: [
            {
              q: 'Q1. Is this sequence a GP? Find the first term a and common ratio r.',
              ans: '10 ÷ 5 = 2, 20 ÷ 10 = 2, 40 ÷ 20 = 2 (constant!)<br><span class="cs-ans-box">Yes, GP with a = ₹5, r = 2</span>',
              teacher: 'Unlike an AP where we subtract, in a GP we divide each term by the previous term. Because the ratio is always 2, it is definitely a Geometric Progression.'
            },
            {
              q: 'Q2. How much does Divya save in Week 6?',
              ans: 't₆ = a · r⁶⁻¹ = 5 × 2⁵ = 5 × 32 = <span class="cs-ans-box">₹160</span>',
              teacher: 'Use the GP formula a times r to the power (n minus 1). Two to the power 5 is 32, and 5 times 32 equals 160 rupees.'
            },
            {
              q: 'Q3. In which week does her weekly saving reach ₹640?',
              ans: '5 × 2ⁿ⁻¹ = 640 ⇒ 2ⁿ⁻¹ = 128 = 2⁷<br>n - 1 = 7 ⇒ <span class="cs-ans-box">Week 8 (n = 8)</span>',
              teacher: 'Divide 640 by 5 to get 128. Recognise 128 as 2 to the power 7. Since n minus 1 equals 7, n equals 8 — so she reaches 640 rupees in Week 8.'
            },
            {
              q: 'Q4. Find her total savings after the first 6 weeks.',
              ans: 'S₆ = <span class="cs-frac"><span>a(r⁶ - 1)</span><span>r - 1</span></span> = <span class="cs-frac"><span>5(64 - 1)</span><span>2 - 1</span></span> = 5 × 63 = <span class="cs-ans-box">₹315</span>',
              teacher: 'Two to the power 6 is 64. Subtract 1 to get 63, divide by (2 minus 1 equals 1), and multiply by 5 to get 315 rupees total! Quick check: 5 + 10 + 20 + 40 + 80 + 160 = 315.'
            }
          ]
        },
        {
          id: 'cs_m2_em_5',
          num: 5,
          title: 'Staircase Blocks & Tile Towers',
          concept: 'Special Series (Σn, Σn², Σn³)',
          mathForm: 'Σn = n(n+1)/2  |  Σn²  |  Σn³',
          realLife: 'Suppose a textbook sum asks for 1² + 2² + … + 6² or 1³ + 2³ + … + 5³. Students often ask: ‘Who adds squares and cubes in real life?’ Builders stacking steel pipes in triangles, tile designers planning stepped stage layers, architects estimating concrete volumes, and computer programmers speeding up huge loops all use these exact shortcut formulas instead of adding thousands of terms one by one!',
          scenario: 'A student builds three patterns using natural numbers:<br>• A staircase with rows of <b>1, 2, 3, …, 10</b> blocks.<br>• Square tile layers of <b>1², 2², 3², …, 6²</b> tiles.<br>• Cube box layers of <b>1³, 2³, 3³, …, 5³</b> unit cubes.',
          questions: [
            {
              q: 'Q1. Find the total blocks in the 10-row staircase: 1 + 2 + 3 + … + 10.',
              ans: 'Sum = <span class="cs-frac"><span>n(n + 1)</span><span>2</span></span> = <span class="cs-frac"><span>10 × 11</span><span>2</span></span> = <span class="cs-ans-box">55 blocks</span>',
              teacher: 'Use the first natural numbers formula n times (n + 1) divided by 2. Ten times 11 is 110, and half of 110 is 55 blocks.'
            },
            {
              q: 'Q2. Find the total tiles in the 6 square layers: 1² + 2² + 3² + … + 6².',
              ans: 'Sum = <span class="cs-frac"><span>n(n + 1)(2n + 1)</span><span>6</span></span> = <span class="cs-frac"><span>6 × 7 × 13</span><span>6</span></span> = <span class="cs-ans-box">91 tiles</span>',
              teacher: 'Here n equals 6, n + 1 equals 7, and 2n + 1 equals 13. Cancel the 6 on top with the 6 on bottom! Seven times 13 gives 91 tiles.'
            },
            {
              q: 'Q3. Find the total unit cubes in the 5 cube layers: 1³ + 2³ + 3³ + 4³ + 5³.',
              ans: 'Sum = [<span class="cs-frac"><span>n(n + 1)</span><span>2</span></span>]² = [<span class="cs-frac"><span>5 × 6</span><span>2</span></span>]² = 15² = <span class="cs-ans-box">225 unit cubes</span>',
              teacher: 'The sum of cubes is just the square of the sum of natural numbers! First find 1 + 2 + 3 + 4 + 5 equals 15, then square 15 to get 225 unit cubes.'
            },
            {
              q: 'Q4. If 1 + 2 + 3 + … + k = 21, find the value of 1³ + 2³ + 3³ + … + k³.',
              ans: 'Since Σk³ = (Σk)², we get 21² = <span class="cs-ans-box">441</span>',
              teacher: 'You don’t even need to solve for k! Simply square 21 to get 441. (By the way, k equals 6, and 1 + 8 + 27 + 64 + 125 + 216 really is 441!)'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. Mango Crates', concept: "Euclid's Division Lemma & HCF" },
        { caseName: '2. Bus & Clock', concept: 'Modular Arithmetic (mod m)' },
        { caseName: '3. Auditorium Seats', concept: 'Arithmetic Progression (AP)' },
        { caseName: '4. Weekly Savings', concept: 'Geometric Progression (GP)' },
        { caseName: '5. Blocks & Towers', concept: 'Special Series (Σn, Σn², Σn³)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 2 — எண்களும் தொடர்வரிசைகளும் (TAMIL MEDIUM — IDENTICAL VALUES!)
       ----------------------------------------------------------------------- */
    math_tm_u2: {
      lang: 'ta-IN',
      isEm: false,
      title: 'எண்களும் தொடர்வரிசைகளும் — 5 சூழ்நிலை வினாக்கள் (Case Studies)',
      subtitle: 'பாடம் 2 • முதலில் நீங்களே யோசித்துப் பாருங்கள் + நிஜ வாழ்க்கைப் பயன்பாடு! விடைகள் மறைக்கப்பட்டுள்ளன.',
      revTitle: 'பாடம் 2 – சூழ்நிலை வினாக்கள் திருப்புதல்',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m2_tm_1',
          num: 1,
          title: 'மாம்பழங்களைப் பெட்டிகளில் அடுக்குதல் (Mango Crates)',
          concept: 'யூக்ளிடின் வகுத்தல் துணைத்தேற்றம் & மீ.பொ.வ (HCF)',
          mathForm: 'a = bq + r  (0 ≤ r < b)',
          realLife: 'பாடப்புத்தகத்தில் 140 = 12q + r என்றோ, 140 மற்றும் 168-இன் மீ.பொ.வ என்றோ கேட்டால் ‘இதனால் நிஜ வாழ்க்கையில் என்ன பயன்?’ என்று தோன்றும். ஒரு நிஜ வாழ்க்கை எடுத்துக்காட்டைப் பாருங்கள்! விவசாயி மாம்பழங்களை ஒரு பெட்டிக்கு 12 வீதம் அடுக்குகிறார். மொத்தப் பழக் கடைகள், முட்டைத் தட்டுகள், பால் பண்ணைகள் மற்றும் கிடங்குகள் மீதி இல்லாமல் எத்தனை முழுப் பெட்டிகள் நிரம்பும், மிகப் பெரிய சம அளவுப் பெட்டி எது (மீ.பொ.வ) என்பதைக் கணக்கிட இதே a = bq + r விதியைத்தான் பயன்படுத்துகின்றன!',
          scenario: 'ஒரு விவசாயி மாம்பழங்களை ஒரு பெட்டிக்கு <b>12 மாம்பழங்கள்</b> வீதம் அடுக்குகிறார்.<br>திங்கள்கிழமை <b>140 மாம்பழங்கள்</b> மற்றும் செவ்வாய்க்கிழமை <b>168 மாம்பழங்கள்</b> அறுவடை செய்கிறார்.',
          table: {
            headers: ['நாள்', 'அறுவடை செய்த மாம்பழங்கள்'],
            rows: [['திங்கள் (Monday)', '140'], ['செவ்வாய் (Tuesday)', '168']]
          },
          questions: [
            {
              q: 'Q1. திங்கள்கிழமை கிடைத்த 140 மாம்பழங்களை a = bq + r வடிவில் எழுதுக (b = 12).',
              ans: '140 = 12 × 11 + 8<br><span class="cs-ans-box">q = 11 முழுப் பெட்டிகள், r = 8 மீதி மாம்பழங்கள்</span>',
              teacher: '140-ஐ 12-ஆல் வகுக்கவும். 12 பெருக்கல் 11 என்பது 132; மீதி 8 வரும். மீதி r எப்போதும் வகுக்கும் எண் 12-ஐ விடச் சிறியதாக இருக்க வேண்டும் (8 < 12).'
            },
            {
              q: 'Q2. திங்கள்கிழமை மேலும் ஒரு முழுப் பெட்டியை நிரப்ப எத்தனை மாம்பழங்கள் தேவை?',
              ans: '12 - 8 = <span class="cs-ans-box">4 மாம்பழங்கள்</span>',
              teacher: 'ஏற்கனவே 11 முழுப் பெட்டிகள் போக மீதி 8 மாம்பழங்கள் உள்ளன. பெட்டி அளவு 12-இலிருந்து 8-ஐக் கழித்தால் இன்னும் 4 மாம்பழங்கள் தேவைப்படும் (144 = 12 × 12).'
            },
            {
              q: 'Q3. யூக்ளிடின் வகுத்தல் வழிமுறையைப் பயன்படுத்தி 140 மற்றும் 168-இன் மீ.பொ.வ (HCF) காண்க.',
              ans: '168 = 140 × 1 + 28<br>140 = 28 × 5 + 0<br><span class="cs-ans-box">மீ.பொ.வ (HCF) = 28 மாம்பழங்கள்</span>',
              teacher: 'பெரிய எண் 168-ஐ 140-ஆல் வகுத்தால் மீதி 28. பிறகு 140-ஐ 28-ஆல் வகுத்தால் மீதி 0 வருகிறது. எனவே கடைசி வகுக்கும் எண் 28-தான் மீ.பொ.வ.'
            },
            {
              q: 'Q4. 168 மாம்பழங்களை 12 வீதம் அடுக்கினால் மீதி r என்னவாக இருக்கும்?',
              ans: '168 = 12 × 14 + 0<br><span class="cs-ans-box">r = 0 (14 முழுப் பெட்டிகள்)</span>',
              teacher: '12 பெருக்கல் 14 என்பது சரியாக 168 என்பதால், ஒரு மாம்பழம் கூட மீதமிருக்காது. மீதி 0 வந்தால் முழுமையாக வகுபடுகிறது என்று அர்த்தம்.'
            }
          ]
        },
        {
          id: 'cs_m2_tm_2',
          num: 2,
          title: 'பள்ளிப் பேருந்து மற்றும் கடிகாரம் (Bus & Clock)',
          concept: 'மட்டு எண்கணிதம் (Modular Arithmetic)',
          mathForm: 'a ≡ b (mod m)',
          realLife: 'பாடப்புத்தகத்தில் 47 ≡ 11 (mod 9) அல்லது (9 + 5) mod 12 எனப் பார்த்தால் ‘இதை நிஜ வாழ்க்கையில் யார் பயன்படுத்துகிறார்கள்?’ எனப் பலர் கேட்பார்கள். நீங்களே தினமும் பயன்படுத்துகிறீர்கள்! 12-மணி நேரக் கடிகாரம் மட்டு 12-லும், வாரக் கிழமைகள் மட்டு 7-லும் இயங்குகின்றன. இரயில் நேர அட்டவணை, பணிச் சுழற்சி (shift roster), பண்டிகை நாட்கள் மற்றும் வங்கி OTP பாதுகாப்புக் குறியீடுகள் கூட மட்டு எண்கணிதத்தில்தான் இயங்குகின்றன!',
          scenario: 'ஒரு பள்ளியில் பேருந்து நேரத்திற்கு 12-மணி நேரக் கடிகாரமும் (<b>mod 12</b>), வாரந்திர மன்றக் கூட்டத்திற்கு 7-நாள் சுழற்சியும் (<b>mod 7</b>) பயன்படுத்தப்படுகின்றன.<br>ஒரு பேருந்து <b>காலை 9:00 மணிக்குப்</b> புறப்பட்டு சுற்றுப் பயணத்தை <b>5 மணி நேரத்தில்</b> முடிக்கிறது.',
          questions: [
            {
              q: 'Q1. மட்டு 12-ஐப் பயன்படுத்திப் பேருந்து திரும்பும் நேரத்தைக் காண்க: (9 + 5) (mod 12).',
              ans: '9 + 5 = 14<br>14 ≡ 2 (mod 12) ⇒ <span class="cs-ans-box">பிற்பகல் 2:00 மணி (2:00 PM)</span>',
              teacher: '12-மணி நேரக் கடிகாரத்தில் 12-க்குப் பிறகு மீண்டும் 1-இலிருந்து தொடங்கும். 14 என்பது 12-ஐ விட 2 அதிகம் என்பதால், மதியம் 2:00 மணி எனக் காட்டும்.'
            },
            {
              q: 'Q2. நள்ளிரவு 0:00 மணிக்குத் தொடங்கும் 17 மணி நேரப் பராமரிப்புப் பணி முடியும் போது 12-மணி நேரக் கடிகாரம் என்ன நேரம் காட்டும்?',
              ans: '17 = 12 × 1 + 5 ⇒ 17 ≡ 5 (mod 12)<br><span class="cs-ans-box">மாலை 5:00 மணி (5:00 PM)</span>',
              teacher: '17-ஐ 12-ஆல் வகுத்தால் மீதி 5. ஒரு முழு 12 மணி நேரச் சுழற்சி நண்பகலை அடையும்; கூடுதல் 5 மணி நேரம் மாலை 5:00 மணியைத் தரும்.'
            },
            {
              q: 'Q3. இன்று புதன்கிழமை எனில், 25 நாட்களுக்குப் பிறகு என்ன கிழமை வரும்?',
              ans: '25 = 7 × 3 + 4 ⇒ 25 ≡ 4 (mod 7)<br>புதன் + 4 நாட்கள் = <span class="cs-ans-box">ஞாயிற்றுக்கிழமை (Sunday)</span>',
              teacher: 'ஒவ்வொரு 7 நாட்களுக்கும் அதே புதன்கிழமை திரும்ப வரும். 3 முழு வாரங்களுக்குப் (21 நாட்கள்) பிறகு மீண்டும் புதன்; 4 நாட்கள் எண்ணினால் வியாழன், வெள்ளி, சனி, ஞாயிறு.'
            },
            {
              q: 'Q4. 47 ≡ 11 (mod 9) என்பது சரியா, தவறா எனச் சோதிக்கவும்.',
              ans: '47 - 11 = 36 = 9 × 4 (9-ஆல் வகுபடும்)<br><span class="cs-ans-box">ஆம், சரி (True)</span>',
              teacher: 'மட்டு 9 ஒருங்கிசைவைச் சோதிக்க இரு எண்களையும் கழிக்க வேண்டும். 47 கழித்தல் 11 என்பது 36. இது 9-ஆல் மீதியின்றி வகுபடுவதால் இக்கூற்று சரியானது.'
            }
          ]
        },
        {
          id: 'cs_m2_tm_3',
          num: 3,
          title: 'கலையரங்க இருக்கை அமைப்பு (Auditorium Seats)',
          concept: 'கூட்டுத்தொடர்வரிசை (AP)',
          mathForm: 'tₙ = a + (n − 1)d  |  Sₙ = (n/2)(a + l)',
          realLife: 'பாடப்புத்தகத்தில் a = 20, d = 4 எனக் கொடுத்து t₁₅, S₁₅ கேட்டால் ‘இது எங்கே பயன்படுகிறது?’ என்று தோன்றலாம். இதற்கான நிஜ வாழ்க்கை எடுத்துக்காட்டு: ஒரு கலையரங்கத்தில் ஒவ்வொரு வரிசையிலும் 4 இருக்கைகள் கூடுதலாக அமைக்கப்படுகின்றன! விளையாட்டு மைதானம், திரையரங்கு, திருமண மண்டப வடிவமைப்பு மற்றும் ஆண்டுச் சம்பள உயர்வுக் கணக்கீடுகளில் ஒவ்வொரு நாற்காலியையும் எண்ணாமல் மொத்த எண்ணிக்கையை நொடிகளில் காண AP சூத்திரம் உதவுகிறது!',
          scenario: 'ஒரு பள்ளிக் கலையரங்கத்தில் மொத்தம் <b>15 வரிசைகளில்</b> நாற்காலிகள் கூட்டுத்தொடர்வரிசையில் (AP) அமைக்கப்பட்டுள்ளன.',
          table: {
            headers: ['வரிசை எண்', 'இருக்கைகளின் எண்ணிக்கை'],
            rows: [['வரிசை 1', '20'], ['வரிசை 2', '24'], ['வரிசை 3', '28'], ['வரிசை 4', '32']]
          },
          questions: [
            {
              q: 'Q1. முதல் உறுப்பு a மற்றும் பொது வித்தியாசம் d ஆகியவற்றைக் காண்க.',
              ans: 'a = 20, d = 24 - 20 = 4<br><span class="cs-ans-box">a = 20, d = 4</span>',
              teacher: 'முதல் வரிசையில் உள்ள 20 இருக்கைகள்தான் முதல் உறுப்பு a. இரண்டாம் வரிசையிலிருந்து முதல் வரிசையைக் கழித்தால் பொது வித்தியாசம் d சமம் 4 கிடைக்கும்.'
            },
            {
              q: 'Q2. 10-ஆவது வரிசையில் எத்தனை இருக்கைகள் இருக்கும்?',
              ans: 't₁₀ = a + (10 - 1)d = 20 + 9(4) = 20 + 36 = <span class="cs-ans-box">56 இருக்கைகள்</span>',
              teacher: 'n-ஆம் உறுப்புச் சூத்திரம் a கூட்டல் (n கழித்தல் 1) பெருக்கல் d. 10-ஆம் வரிசைக்கு 9 பெருக்கல் 4 சமம் 36-ஐ 20-உடன் கூட்டினால் 56 இருக்கைகள்.'
            },
            {
              q: 'Q3. 15-ஆவது (கடைசி) வரிசையில் எத்தனை இருக்கைகள் இருக்கும்?',
              ans: 't₁₅ = 20 + (15 - 1)(4) = 20 + 56 = <span class="cs-ans-box">76 இருக்கைகள்</span>',
              teacher: '15-ஆவது வரிசைக்கு 14 பெருக்கல் 4 சமம் 56; அதனுடன் முதல் உறுப்பு 20-ஐக் கூட்டினால் 76 இருக்கைகள் கிடைக்கும்.'
            },
            {
              q: 'Q4. அனைத்து 15 வரிசைகளிலும் சேர்த்து மொத்தம் எத்தனை இருக்கைகள் உள்ளன?',
              ans: 'S₁₅ = (15 ÷ 2)(a + l) = (15 ÷ 2)(20 + 76) = 15 × 48 = <span class="cs-ans-box">720 இருக்கைகள்</span>',
              teacher: 'முதல் உறுப்பு (20) மற்றும் கடைசி உறுப்பு (76) இரண்டும் தெரிவதால் (n/2)(a + l) சூத்திரம் எளிதானது. 96-இல் பாதி 48; 15 பெருக்கல் 48 சமம் 720 இருக்கைகள்.'
            }
          ]
        },
        {
          id: 'cs_m2_tm_4',
          num: 4,
          title: 'சேமிப்பு நாணயங்கள் & இருமடங்கு முறை (Savings GP)',
          concept: 'பெருக்குத்தொடர்வரிசை (GP)',
          mathForm: 'tₙ = a · rⁿ⁻¹  |  Sₙ = a(rⁿ − 1)/(r − 1)',
          realLife: 'பாடப்புத்தகத்தில் a = 5, r = 2 எனக் கொடுத்து t₆, S₆ கேட்டால் ‘இருமடங்கு பெருக்கம் நிஜத்தில் நடக்குமா?’ எனத் தோன்றலாம். நிச்சயமாக! திவ்யாவின் வாரச் சேமிப்பு போல், வங்கிக் கூட்டு வட்டி (compound interest), நீண்டகால SIP சேமிப்பு, பாக்டீரியாக்களின் வளர்ச்சி மற்றும் ஒரு வீடியோ சமூக வலைதளங்களில் வேகமாகப் பரவும் (viral) முறை ஆகிய அனைத்தும் GP தத்துவத்தின் அடிப்படையிலேயே இயங்குகின்றன!',
          scenario: 'திவ்யா ஒவ்வொரு வாரமும் தனது சேமிப்புத் தொகையை <b>இருமடங்காக (Double)</b> உயர்த்திச் சேமிக்கிறார்.',
          table: {
            headers: ['வாரம்', 'வாரச் சேமிப்பு'],
            rows: [['வாரம் 1', '₹5'], ['வாரம் 2', '₹10'], ['வாரம் 3', '₹20'], ['வாரம் 4', '₹40']]
          },
          questions: [
            {
              q: 'Q1. இத்தொடர்வரிசை ஒரு பெருக்குத்தொடர்வரிசையா (GP)? முதல் உறுப்பு a மற்றும் பொது விகிதம் r காண்க.',
              ans: '10 ÷ 5 = 2, 20 ÷ 10 = 2, 40 ÷ 20 = 2 (மாறாத விகிதம்!)<br><span class="cs-ans-box">ஆம், GP (a = ₹5, r = 2)</span>',
              teacher: 'ஒவ்வொரு உறுப்பையும் முந்தைய உறுப்பால் வகுத்தால் எப்போதும் 2 வருகிறது. பொது விகிதம் மாறாமல் உள்ளதால் இது ஒரு பெருக்குத்தொடர்வரிசை.'
            },
            {
              q: 'Q2. 6-ஆவது வாரத்தில் திவ்யா எவ்வளவு சேமிப்பார்?',
              ans: 't₆ = a · r⁶⁻¹ = 5 × 2⁵ = 5 × 32 = <span class="cs-ans-box">₹160</span>',
              teacher: 'பெருக்குத்தொடர்வரிசைச் சூத்திரம் a பெருக்கல் r அடுக்கு (n கழித்தல் 1). 2 அடுக்கு 5 என்பது 32; 5 பெருக்கல் 32 என்பது 160 ரூபாய்.'
            },
            {
              q: 'Q3. எந்த வாரத்தில் அவரது வாரச் சேமிப்பு ₹640-ஐ அடையும்?',
              ans: '5 × 2ⁿ⁻¹ = 640 ⇒ 2ⁿ⁻¹ = 128 = 2⁷<br>n - 1 = 7 ⇒ <span class="cs-ans-box">வாரம் 8 (n = 8)</span>',
              teacher: '640-ஐ 5-ஆல் வகுத்தால் 128 கிடைக்கும். 128 என்பது 2 அடுக்கு 7. எனவே n கழித்தல் 1 சமம் 7; அதாவது 8-ஆம் வாரத்தில் ₹640 சேமிப்பார்.'
            },
            {
              q: 'Q4. முதல் 6 வாரங்களில் அவரது மொத்தச் சேமிப்பைக் காண்க.',
              ans: 'S₆ = <span class="cs-frac"><span>a(r⁶ - 1)</span><span>r - 1</span></span> = <span class="cs-frac"><span>5(64 - 1)</span><span>2 - 1</span></span> = 5 × 63 = <span class="cs-ans-box">₹315</span>',
              teacher: '2 அடுக்கு 6 என்பது 64. 1-ஐக் கழித்தால் 63; 5 பெருக்கல் 63 சமம் 315 ரூபாய்! சரிபார்க்க: 5 + 10 + 20 + 40 + 80 + 160 = 315.'
            }
          ]
        },
        {
          id: 'cs_m2_tm_5',
          num: 5,
          title: 'படிக்கட்டுக் கட்டைகளும் கோபுரங்களும் (Special Series)',
          concept: 'சிறப்புத் தொடர்கள் (Σn, Σn², Σn³)',
          mathForm: 'Σn = n(n+1)/2  |  Σn²  |  Σn³',
          realLife: 'பாடப்புத்தகத்தில் 1² + 2² + … + 6² அல்லது 1³ + 2³ + … + 5³ கூடுதல் கேட்டால் ‘வர்க்கங்களையும் கனங்களையும் நிஜத்தில் யார் கூட்டுகிறார்கள்?’ என்று மாணவர்கள் கேட்பார்கள். முக்கோண வடிவில் அடுக்கப்படும் குழாய்கள், படிப்படியான மேடை ஓடுகள், கட்டிடக் கணக்கீடுகள் மற்றும் கணினி நிரல்களின் வேகமான சுழற்சிக் (loop) கணக்கீடுகளில் ஒவ்வொன்றாகக் கூட்டாமல் உடனடி விடை காண இச்சிறப்புச் சூத்திரங்கள் பயன்படுகின்றன!',
          scenario: 'ஒரு மாணவர் இயல் எண்களைப் பயன்படுத்தி மூன்று வடிவங்களை உருவாக்குகிறார்:<br>• <b>1, 2, 3, …, 10</b> கட்டைகள் கொண்ட படிக்கட்டு.<br>• <b>1², 2², 3², …, 6²</b> சதுர ஓடுகள் கொண்ட அடுக்குகள்.<br>• <b>1³, 2³, 3³, …, 5³</b> அலகு கனசதுரங்கள் கொண்ட அடுக்குகள்.',
          questions: [
            {
              q: 'Q1. 10-வரிசைப் படிக்கட்டில் உள்ள மொத்தக் கட்டைகளைக் காண்க: 1 + 2 + 3 + … + 10.',
              ans: 'கூடுதல் = <span class="cs-frac"><span>n(n + 1)</span><span>2</span></span> = <span class="cs-frac"><span>10 × 11</span><span>2</span></span> = <span class="cs-ans-box">55 கட்டைகள்</span>',
              teacher: 'முதல் n இயல் எண்களின் கூடுதல் சூத்திரம் n பெருக்கல் (n கூட்டல் 1) வகுத்தல் 2. 10 பெருக்கல் 11 = 110; அதில் பாதி 55 கட்டைகள்.'
            },
            {
              q: 'Q2. 6 சதுர அடுக்குகளில் உள்ள மொத்த ஓடுகளைக் காண்க: 1² + 2² + 3² + … + 6².',
              ans: 'கூடுதல் = <span class="cs-frac"><span>n(n + 1)(2n + 1)</span><span>6</span></span> = <span class="cs-frac"><span>6 × 7 × 13</span><span>6</span></span> = <span class="cs-ans-box">91 ஓடுகள்</span>',
              teacher: 'n = 6, n + 1 = 7, 2n + 1 = 13. தொகுதியில் உள்ள 6-ஐ பகுதியிலுள்ள 6-உடன் நீக்கினால் 7 பெருக்கல் 13 = 91 ஓடுகள் கிடைக்கும்.'
            },
            {
              q: 'Q3. 5 கனசதுர அடுக்குகளில் உள்ள மொத்த அலகு கனசதுரங்களைக் காண்க: 1³ + 2³ + 3³ + 4³ + 5³.',
              ans: 'கூடுதல் = [<span class="cs-frac"><span>n(n + 1)</span><span>2</span></span>]² = [<span class="cs-frac"><span>5 × 6</span><span>2</span></span>]² = 15² = <span class="cs-ans-box">225 அலகு கனசதுரங்கள்</span>',
              teacher: 'கனங்களின் கூடுதல் என்பது இயல் எண்கள் கூடுதலின் வர்க்கமாகும்! முதலில் 1 முதல் 5 வரை கூட்டி 15 எனப் பெற்று, 15 வர்க்கம் = 225 எனக் காண்க.'
            },
            {
              q: 'Q4. 1 + 2 + 3 + … + k = 21 எனில், 1³ + 2³ + 3³ + … + k³ மதிப்பைக் காண்க.',
              ans: 'Σk³ = (Σk)² என்பதால், 21² = <span class="cs-ans-box">441</span>',
              teacher: 'k மதிப்பைத் தனியாகக் காண வேண்டிய அவசியமில்லை! 21-ஐ வர்க்கப்படுத்தினால் நேரடியாக 441 கிடைக்கும் (இங்கே k = 6 ஆகும்).'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. மாம்பழப் பெட்டிகள்', concept: 'யூக்ளிடின் வகுத்தல் & மீ.பொ.வ (HCF)' },
        { caseName: '2. பேருந்து & கடிகாரம்', concept: 'மட்டு எண்கணிதம் (mod m)' },
        { caseName: '3. கலையரங்க இருக்கைகள்', concept: 'கூட்டுத்தொடர்வரிசை (AP)' },
        { caseName: '4. வாரச் சேமிப்பு', concept: 'பெருக்குத்தொடர்வரிசை (GP)' },
        { caseName: '5. படிக்கட்டு & கோபுரங்கள்', concept: 'சிறப்புத் தொடர்கள் (Σn, Σn², Σn³)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 3 — ALGEBRA (ENGLISH MEDIUM)
       ----------------------------------------------------------------------- */
    math_em_u3: {
      lang: 'en-IN',
      isEm: true,
      title: 'Algebra — 5 Case Studies',
      subtitle: 'Chapter 3 • Think First + Real-Life Use! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      revTitle: 'Chapter 3 – Case Study Revision',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m3_em_1',
          num: 1,
          title: 'School Canteen Snacks Combo',
          concept: 'Simultaneous Linear Equations',
          mathForm: 'x + y = 30,  10x + 20y = 400',
          realLife: 'Suppose a textbook sum gives x + y = 30 and 10x + 20y = 400. Many students ask: ‘Why do we solve for x and y? Is this useful in real life?’ Look at a real-time problem: a school canteen sells ₹10 samosas and ₹20 juice cups, totaling 30 items and ₹400! Shopkeepers, festival stalls, ticket counters, and billing apps solve such equations daily to find exact item counts from total bills and stock!',
          scenario: 'On Sports Day, the school canteen sells <b>samosas for ₹10</b> and <b>juice cups for ₹20</b>.<br>During one break, <b>30 items</b> are sold in total, bringing in <b>₹400</b>. Let <b>x</b> = samosas and <b>y</b> = juice cups.',
          table: {
            headers: ['Item', 'Price per Item', 'Quantity Sold'],
            rows: [['Samosa', '₹10', 'x'], ['Juice Cup', '₹20', 'y'], ['Total', '₹400', '30 items']]
          },
          questions: [
            {
              q: 'Q1. Write the two linear equations for total items and total collection.',
              ans: '<span class="cs-ans-box">x + y = 30</span> and <span class="cs-ans-box">10x + 20y = 400</span> (simplified: x + 2y = 40)',
              teacher: 'The count equation adds the quantities: x plus y equals 30. The money equation multiplies each price by its quantity: 10x plus 20y equals 400. Dividing by 10 gives the simpler equation x plus 2y equals 40.'
            },
            {
              q: 'Q2. Find the number of juice cups (y) sold.',
              ans: '(x + 2y) - (x + y) = 40 - 30<br><span class="cs-ans-box">y = 10 juice cups</span>',
              teacher: 'Subtract the first equation x + y = 30 from x + 2y = 40. The x terms cancel cleanly, leaving y equals 10 juice cups.'
            },
            {
              q: 'Q3. Find the number of samosas (x) sold.',
              ans: 'x = 30 - 10 = <span class="cs-ans-box">20 samosas</span>',
              teacher: 'Substitute y equals 10 back into x + y = 30. Subtract 10 from 30 to get 20 samosas.'
            },
            {
              q: 'Q4. Verify the total collection using x = 20 and y = 10.',
              ans: '10(20) + 20(10) = 200 + 200 = <span class="cs-ans-box">₹400 (Verified!)</span>',
              teacher: 'Always check your answer in the original money equation: 20 samosas earn 200 rupees and 10 juice cups earn 200 rupees. Together that makes exactly 400 rupees!'
            }
          ]
        },
        {
          id: 'cs_m3_em_2',
          num: 2,
          title: 'Rectangular School Garden Fencing',
          concept: 'Quadratic Equations & Factorisation',
          mathForm: 'x² + 4x − 60 = 0',
          realLife: 'Suppose a textbook sum says: Solve x² + 4x − 60 = 0. Students often wonder: ‘Where on earth do x² equations show up in life?’ Look at a real-time problem: a school designs a 60 m² rectangular garden where length is 4 m more than breadth! Builders, farmers, and interior designers turn area plans into quadratic equations to find exact side lengths and buy the right amount of fence wire without wasting money!',
          scenario: 'A school builds a rectangular herbal garden whose <b>length is 4 m more than its breadth</b>.<br>The total area of the garden is <b>60 m²</b>. Let breadth = <b>x m</b>, so length = <b>(x + 4) m</b>.',
          questions: [
            {
              q: 'Q1. Form the quadratic equation representing the area of the garden.',
              ans: 'x(x + 4) = 60 ⇒ <span class="cs-ans-box">x² + 4x - 60 = 0</span>',
              teacher: 'Area of a rectangle is length times breadth. Multiply x by (x + 4) to get x² + 4x = 60, then bring 60 to the left side to form the standard quadratic equation x² + 4x - 60 = 0.'
            },
            {
              q: 'Q2. Factorise the equation and find the breadth x.',
              ans: '(x + 10)(x - 6) = 0 ⇒ x = -10 (rejected) or <span class="cs-ans-box">x = 6 m</span>',
              teacher: 'Find two numbers whose product is -60 and sum is +4: those numbers are +10 and -6. Since a garden breadth cannot be negative, reject -10 and keep x equals 6 metres.'
            },
            {
              q: 'Q3. Find the length of the garden.',
              ans: 'Length = x + 4 = 6 + 4 = <span class="cs-ans-box">10 m</span>',
              teacher: 'Add 4 metres to the breadth 6 metres. Quick area check: 6 times 10 equals 60 square metres!'
            },
            {
              q: 'Q4. Find the total length of fence wire needed around the boundary (perimeter).',
              ans: 'Perimeter = 2(l + b) = 2(10 + 6) = 2 × 16 = <span class="cs-ans-box">32 m</span>',
              teacher: 'A fence runs along all four sides, so use 2 times (length + breadth). Ten plus 6 is 16, and twice 16 is 32 metres of wire.'
            }
          ]
        },
        {
          id: 'cs_m3_em_3',
          num: 3,
          title: 'Toy Rocket Launch — Nature of Roots',
          concept: 'Discriminant (Δ = b² − 4ac)',
          mathForm: 'Δ = b² − 4ac',
          realLife: 'Suppose a textbook sum asks: Find Δ = b² − 4ac and state the nature of roots. Many students think: ‘What use is checking Δ > 0, Δ = 0, or Δ < 0?’ Let us see a real-time problem: a science club launches a toy rocket with height h(t) = −5t² + 20t! Engineers, sports coaches, and fountain designers use the discriminant Δ to know instantly whether a rocket, football, or water jet will cross a height twice, just touch its peak, or never reach it at all!',
          scenario: 'A science club tracks the height of a toy rocket: <span class="cs-formula">h(t) = -5t² + 20t</span> (height in metres, time t in seconds).<br>To check when it reaches target height <b>k</b>, solve <b>5t² - 20t + k = 0</b>.',
          questions: [
            {
              q: 'Q1. For k = 15 m, simplify to t² - 4t + 3 = 0 and find the discriminant Δ.',
              ans: 'Δ = (-4)² - 4(1)(3) = 16 - 12 = <span class="cs-ans-box">Δ = 4 &gt; 0 (2 real distinct roots)</span>',
              teacher: 'Compare t² - 4t + 3 = 0 with at² + bt + c = 0: here a = 1, b = -4, c = 3. Compute b² - 4ac = 16 - 12 = 4. Since Δ is positive, the rocket hits 15 metres at two different times!'
            },
            {
              q: 'Q2. Find the two times when the rocket is at 15 m height.',
              ans: '(t - 1)(t - 3) = 0 ⇒ <span class="cs-ans-box">t = 1 s (going up) &amp; t = 3 s (coming down)</span>',
              teacher: 'Factorise t² - 4t + 3 as (t - 1)(t - 3). The rocket passes 15 metres on the way up at 1 second, and passes 15 metres again on the way down at 3 seconds.'
            },
            {
              q: 'Q3. For k = 20 m (t² - 4t + 4 = 0), find Δ and explain what it means.',
              ans: 'Δ = (-4)² - 4(1)(4) = 16 - 16 = <span class="cs-ans-box">Δ = 0 (Peak height = 20 m at t = 2 s)</span>',
              teacher: 'When Δ equals zero, there is only one repeated time — t equals 2 seconds. Physically, that means 20 metres is the very peak height of the rocket!'
            },
            {
              q: 'Q4. Can the rocket reach 25 m? Check using Δ for t² - 4t + 5 = 0.',
              ans: 'Δ = (-4)² - 4(1)(5) = 16 - 20 = <span class="cs-ans-box">Δ = -4 &lt; 0 (No — never reaches 25 m)</span>',
              teacher: 'A negative discriminant means no real roots exist. In real life, that tells the science club right away that the rocket does not have enough launch power to reach 25 metres!'
            }
          ]
        },
        {
          id: 'cs_m3_em_4',
          num: 4,
          title: 'Bookstore Billing Using Matrices',
          concept: 'Matrix Multiplication',
          mathForm: 'Q₂ₓ₂ × P₂ₓ₁ = Bill₂ₓ₁',
          realLife: 'Suppose a textbook sum gives two grids of numbers (matrices) and asks you to multiply rows by columns. Students ask: ‘Why arrange numbers in brackets like this?’ Look at a real-time problem: two school branches order Maths and Science books at ₹100 and ₹120! Supermarkets, Excel spreadsheets, GST invoices, mobile screen pixels, and 3D video games multiply massive matrices every millisecond to total thousands of bills and animate graphics!',
          scenario: 'Two school branches order Maths (<b>₹100 each</b>) and Science (<b>₹120 each</b>) workbooks.<br>Quantity matrix: <span class="cs-formula">Q = [[20, 15], [30, 10]]</span> &nbsp;•&nbsp; Price matrix: <span class="cs-formula">P = [[100], [120]]</span>',
          table: {
            headers: ['Branch', 'Maths Books (₹100)', 'Science Books (₹120)'],
            rows: [['Branch 1', '20', '15'], ['Branch 2', '30', '10']]
          },
          questions: [
            {
              q: 'Q1. State the orders of Q and P. Is the product QP possible?',
              ans: 'Order of Q = 2 × 2, Order of P = 2 × 1.<br><span class="cs-ans-box">Yes, QP is possible (order 2 × 1)</span>',
              teacher: 'For matrix multiplication QP, the number of columns in Q must equal the number of rows in P. Here both are 2, so the product exists and gives a 2 by 1 bill matrix.'
            },
            {
              q: 'Q2. Calculate the total bill for Branch 1 (Row 1 of Q × P).',
              ans: '20(100) + 15(120) = 2000 + 1800 = <span class="cs-ans-box">₹3,800</span>',
              teacher: 'Multiply matching entries across Row 1 and down Column P: 20 Maths books times 100 equals 2000, plus 15 Science books times 120 equals 1800. Total bill is 3,800 rupees.'
            },
            {
              q: 'Q3. Calculate the total bill for Branch 2 (Row 2 of Q × P).',
              ans: '30(100) + 10(120) = 3000 + 1200 = <span class="cs-ans-box">₹4,200</span>',
              teacher: 'For Branch 2: 30 times 100 is 3000, plus 10 times 120 is 1200. Adding them gives 4,200 rupees.'
            },
            {
              q: 'Q4. If Branch 1 adds 5 Maths and 5 Science books, write the new row and find the extra cost.',
              ans: 'New row = [25, 20]<br>Extra cost = 5(100) + 5(120) = 500 + 600 = <span class="cs-ans-box">₹1,100 (New total: ₹4,900)</span>',
              teacher: 'Matrix addition adds matching entries: [20, 15] + [5, 5] = [25, 20]. The extra cost is 500 + 600 = 1,100 rupees, raising Branch 1’s total to 4,900 rupees.'
            }
          ]
        },
        {
          id: 'cs_m3_em_5',
          num: 5,
          title: 'Ribbon Cutting — GCD & LCM of Expressions',
          concept: 'GCD & LCM Relationship',
          mathForm: 'f(x) × g(x) = GCD × LCM',
          realLife: 'Suppose a textbook sum gives f(x) = 12x²y and g(x) = 18xy² and asks for GCD and LCM. Students often wonder: ‘Why find GCD and LCM of letters like x and y?’ Look at a real-time problem: a craft workshop cuts two ribbon rolls of adjustable lengths into equal pieces with zero waste! Tailors, carpenters, and chip designers use algebraic GCD and LCM rules that work for ANY chosen size x and y without redoing the calculation!',
          scenario: 'A craft teacher designs two adjustable decorative ribbon rolls of lengths:<br><span class="cs-formula">f(x) = 12x²y</span> and <span class="cs-formula">g(x) = 18xy²</span> (where x, y &gt; 0 are unit sizes in cm).',
          questions: [
            {
              q: 'Q1. Find the GCD (largest common piece length) of 12x²y and 18xy².',
              ans: 'GCD(12, 18) = 6; lowest powers = x¹y¹<br><span class="cs-ans-box">GCD = 6xy</span>',
              teacher: 'For GCD, take the greatest common factor of the numbers (6) and the LOWEST power of each common variable (x to the 1 and y to the 1). Result: 6xy.'
            },
            {
              q: 'Q2. Find the LCM (smallest common repeating length) of 12x²y and 18xy².',
              ans: 'LCM(12, 18) = 36; highest powers = x²y²<br><span class="cs-ans-box">LCM = 36x²y²</span>',
              teacher: 'For LCM, take the least common multiple of the numbers (36) and the HIGHEST power of each variable (x² and y²). Result: 36x²y².'
            },
            {
              q: 'Q3. Verify the identity f(x) × g(x) = GCD × LCM.',
              ans: 'LHS: 12x²y × 18xy² = 216x³y³<br>RHS: 6xy × 36x²y² = 216x³y³<br><span class="cs-ans-box">LHS = RHS (Verified!)</span>',
              teacher: 'Multiply 12 by 18 to get 216, and add exponents to get x³y³. On the right side, 6 times 36 is also 216 with x³y³. Both sides match perfectly!'
            },
            {
              q: 'Q4. If x = 2 cm and y = 3 cm, find both actual lengths and their GCD.',
              ans: 'f = 12(4)(3) = 144 cm, g = 18(2)(9) = 324 cm<br>GCD = 6(2)(3) = <span class="cs-ans-box">36 cm</span>',
              teacher: 'Plug x = 2 and y = 3 straight into the formulas! That is the power of algebra — one GCD formula 6xy works for every size instantly.'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. Canteen Snacks', concept: 'Simultaneous Linear Equations' },
        { caseName: '2. School Garden', concept: 'Quadratic Equations & Factorisation' },
        { caseName: '3. Toy Rocket', concept: 'Discriminant (Δ = b² − 4ac)' },
        { caseName: '4. Bookstore Billing', concept: 'Matrix Multiplication' },
        { caseName: '5. Ribbon Cutting', concept: 'GCD × LCM = f(x) × g(x)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 3 — இயற்கணிதம் (TAMIL MEDIUM — IDENTICAL VALUES!)
       ----------------------------------------------------------------------- */
    math_tm_u3: {
      lang: 'ta-IN',
      isEm: false,
      title: 'இயற்கணிதம் — 5 சூழ்நிலை வினாக்கள் (Case Studies)',
      subtitle: 'பாடம் 3 • முதலில் நீங்களே யோசித்துப் பாருங்கள் + நிஜ வாழ்க்கைப் பயன்பாடு! விடைகள் மறைக்கப்பட்டுள்ளன.',
      revTitle: 'பாடம் 3 – சூழ்நிலை வினாக்கள் திருப்புதல்',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m3_tm_1',
          num: 1,
          title: 'பள்ளி உணவகச் சிற்றுண்டி விற்பனை (Canteen Combo)',
          concept: 'இரு மாறிகளில் நேரிய சமன்பாடுகள்',
          mathForm: 'x + y = 30,  10x + 20y = 400',
          realLife: 'பாடப்புத்தகத்தில் x + y = 30, 10x + 20y = 400 எனக் கொடுத்தால் ‘ஏன் x, y கண்டுபிடிக்க வேண்டும்? நிஜ வாழ்க்கையில் இது உதவுமா?’ எனப் பல மாணவர்கள் கேட்பார்கள். ஒரு நிஜ வாழ்க்கை எடுத்துக்காட்டு: பள்ளி உணவகத்தில் ₹10 சமோசாவும் ₹20 பழச்சாறும் சேர்த்து 30 பொருட்கள் விற்று ₹400 கிடைக்கிறது! கடைக்காரர்கள், திருவிழாக் கடைகள், டிக்கெட் கவுண்டர்கள் மற்றும் பில்லிங் ஆப்கள் மொத்தத் தொகையிலிருந்து ஒவ்வொரு பொருளின் எண்ணிக்கையையும் காண இதே சமன்பாடுகளைத்தான் பயன்படுத்துகின்றன!',
          scenario: 'விளையாட்டு தினத்தன்று, பள்ளி உணவகத்தில் <b>ஒரு சமோசா ₹10</b> மற்றும் <b>ஒரு பழச்சாறு கோப்பை ₹20</b> என விற்கப்படுகிறது.<br>ஒரு இடைவேளையில் மொத்தம் <b>30 பொருட்கள்</b> விற்கப்பட்டு <b>₹400</b> வசூலானது. <b>x</b> = சமோசா, <b>y</b> = பழச்சாறு கோப்பை எனக் கொள்க.',
          table: {
            headers: ['பொருள்', 'ஒன்றின் விலை', 'விற்பனை எண்ணிக்கை'],
            rows: [['சமோசா', '₹10', 'x'], ['பழச்சாறு கோப்பை', '₹20', 'y'], ['மொத்தம்', '₹400', '30 பொருட்கள்']]
          },
          questions: [
            {
              q: 'Q1. மொத்த எண்ணிக்கை மற்றும் மொத்த வசூலுக்கான இரு நேரிய சமன்பாடுகளை எழுதுக.',
              ans: '<span class="cs-ans-box">x + y = 30</span> மற்றும் <span class="cs-ans-box">10x + 20y = 400</span> (சுருக்கமாக: x + 2y = 40)',
              teacher: 'எண்ணிக்கைச் சமன்பாடு: x + y = 30. தொகைச் சமன்பாடு: 10x + 20y = 400. இதை 10-ஆல் வகுத்தால் எளிமையாக x + 2y = 40 எனக் கிடைக்கும்.'
            },
            {
              q: 'Q2. விற்கப்பட்ட பழச்சாறு கோப்பைகளின் எண்ணிக்கையை (y) காண்க.',
              ans: '(x + 2y) - (x + y) = 40 - 30<br><span class="cs-ans-box">y = 10 பழச்சாறு கோப்பைகள்</span>',
              teacher: 'x + 2y = 40 சமன்பாட்டிலிருந்து x + y = 30-ஐக் கழிக்கவும். x நீக்கப்பட்டு, நேரடியாக y = 10 கோப்பைகள் எனக் கிடைக்கும்.'
            },
            {
              q: 'Q3. விற்கப்பட்ட சமோசாக்களின் எண்ணிக்கையை (x) காண்க.',
              ans: 'x = 30 - 10 = <span class="cs-ans-box">20 சமோசாக்கள்</span>',
              teacher: 'x + y = 30-இல் y = 10 எனப் பிரதியிட்டு 30-இலிருந்து 10-ஐக் கழித்தால் 20 சமோசாக்கள் கிடைக்கும்.'
            },
            {
              q: 'Q4. x = 20, y = 10 என்பதைப் பயன்படுத்தி மொத்த வசூலைச் சரிபார்க்கவும்.',
              ans: '10(20) + 20(10) = 200 + 200 = <span class="cs-ans-box">₹400 (சரிபார்க்கப்பட்டது!)</span>',
              teacher: '20 சமோசா = 200 ரூபாய்; 10 பழச்சாறு = 200 ரூபாய். இரண்டும் சேர்த்துச் சரியாக ₹400 வருகிறது!'
            }
          ]
        },
        {
          id: 'cs_m3_tm_2',
          num: 2,
          title: 'செவ்வகப் பள்ளித் தோட்டத்திற்கு வேலி (School Garden)',
          concept: 'இருபடிச் சமன்பாடு & காரணிப்படுத்தல்',
          mathForm: 'x² + 4x − 60 = 0',
          realLife: 'பாடப்புத்தகத்தில் x² + 4x − 60 = 0-ஐத் தீர்க்கச் சொன்னால் ‘நிஜ வாழ்க்கையில் x² எங்கே வருகிறது?’ என்று மாணவர்கள் யோசிப்பார்கள். பாருங்கள்: ஒரு பள்ளியில் அகலத்தை விட நீளம் 4 மீ அதிகமாக உள்ள 60 மீ² செவ்வகத் தோட்டம் அமைக்கப்படுகிறது! கட்டடப் பொறியாளர்கள், விவசாயிகள் மற்றும் உள் அலங்கார வடிவமைப்பாளர்கள் பரப்பளவிலிருந்து சரியான நீளம், அகலம் மற்றும் வேலிக் கம்பியின் அளவைக் கணக்கிட இருபடிச் சமன்பாடுகளைத்தான் பயன்படுத்துகிறார்கள்!',
          scenario: 'ஒரு பள்ளியின் செவ்வக மூலிகைத் தோட்டத்தின் <b>நீளம் அதன் அகலத்தை விட 4 மீ அதிகம்</b>.<br>தோட்டத்தின் மொத்தப் பரப்பளவு <b>60 மீ²</b>. அகலம் = <b>x மீ</b>, நீளம் = <b>(x + 4) மீ</b> என்க.',
          questions: [
            {
              q: 'Q1. தோட்டத்தின் பரப்பளவிற்கான இருபடிச் சமன்பாட்டை உருவாக்குக.',
              ans: 'x(x + 4) = 60 ⇒ <span class="cs-ans-box">x² + 4x - 60 = 0</span>',
              teacher: 'செவ்வகப் பரப்பளவு = நீளம் × அகலம். x × (x + 4) = 60 என விரிவுபடுத்தி 60-ஐ இடதுபுறம் கொண்டுவந்தால் x² + 4x - 60 = 0 கிடைக்கும்.'
            },
            {
              q: 'Q2. காரணிப்படுத்தி அகலம் x-ஐக் காண்க.',
              ans: '(x + 10)(x - 6) = 0 ⇒ x = -10 (தவிர்க்கவும்) அல்லது <span class="cs-ans-box">x = 6 மீ</span>',
              teacher: 'பெருக்கற்பலன் -60 மற்றும் கூடுதல் +4 தரும் இரு எண்கள் +10 மற்றும் -6. அகலம் குறை எண்ணாக இருக்க முடியாது என்பதால் x = 6 மீ ஆகும்.'
            },
            {
              q: 'Q3. தோட்டத்தின் நீளத்தைக் காண்க.',
              ans: 'நீளம் = x + 4 = 6 + 4 = <span class="cs-ans-box">10 மீ</span>',
              teacher: 'அகலம் 6-உடன் 4-ஐக் கூட்டினால் 10 மீ. சரிபார்ப்பு: 6 × 10 = 60 மீ²!'
            },
            {
              q: 'Q4. சுற்றி வேலி அமைக்கத் தேவைப்படும் மொத்தக் கம்பியின் நீளத்தை (சுற்றளவு) காண்க.',
              ans: 'சுற்றளவு = 2(l + b) = 2(10 + 6) = 2 × 16 = <span class="cs-ans-box">32 மீ</span>',
              teacher: 'நான்கு பக்கங்களுக்கும் சேர்த்து 2 × (நீளம் + அகலம்). 10 + 6 = 16; 2 × 16 = 32 மீட்டர் கம்பி தேவைப்படும்.'
            }
          ]
        },
        {
          id: 'cs_m3_tm_3',
          num: 3,
          title: 'விளையாட்டு ராக்கெட் — மூலங்களின் தன்மை',
          concept: 'தன்மைகாட்டி (Δ = b² − 4ac)',
          mathForm: 'Δ = b² − 4ac',
          realLife: 'பாடப்புத்தகத்தில் Δ = b² − 4ac கண்டு மூலங்களின் தன்மை கேட்டால் ‘Δ > 0, Δ = 0, Δ < 0 எனக் கற்று என்ன பயன்?’ எனத் தோன்றும். ஒரு நிஜ வாழ்க்கை எடுத்துக்காட்டு: அறிவியல் மன்றம் h(t) = −5t² + 20t என்ற உயரத்தில் ஒரு பொம்மை ராக்கெட்டை ஏவுகிறது! விளையாட்டுப் பயிற்சியாளர்கள், நீரூற்று வடிவமைப்பாளர்கள் மற்றும் விண்வெளிப் பொறியாளர்கள் ஒரு பந்து அல்லது ராக்கெட் குறிப்பிட்ட உயரத்தை எட்டுமா என்பதை Δ மூலம்தான் உடனடியாகக் கணிக்கிறார்கள்!',
          scenario: 'ஒரு அறிவியல் மன்றம் ஏவும் பொம்மை ராக்கெட்டின் உயரம்: <span class="cs-formula">h(t) = -5t² + 20t</span> (உயரம் மீட்டரில், நேரம் t நொடிகளில்).<br><b>k</b> மீட்டர் உயரத்தை அடையும் நேரத்தைக் காண <b>5t² - 20t + k = 0</b> சமன்பாட்டைத் தீர்க்கவும்.',
          questions: [
            {
              q: 'Q1. k = 15 மீ எனில் t² - 4t + 3 = 0 சமன்பாட்டின் தன்மைகாட்டி Δ-வைக் காண்க.',
              ans: 'Δ = (-4)² - 4(1)(3) = 16 - 12 = <span class="cs-ans-box">Δ = 4 &gt; 0 (2 வெவ்வேறு மெய் மூலங்கள்)</span>',
              teacher: 'இங்கே a = 1, b = -4, c = 3. b² - 4ac = 16 - 12 = 4. Δ மிகை எண் என்பதால் ராக்கெட் இரு வெவ்வேறு நேரங்களில் 15 மீட்டர் உயரத்தில் இருக்கும்!'
            },
            {
              q: 'Q2. ராக்கெட் 15 மீ உயரத்தை அடையும் இரு நேரங்களைக் காண்க.',
              ans: '(t - 1)(t - 3) = 0 ⇒ <span class="cs-ans-box">t = 1 நொடி (மேலே) &amp; t = 3 நொடி (கீழே)</span>',
              teacher: 'காரணிப்படுத்தினால் (t - 1)(t - 3) = 0. மேலே செல்லும்போது 1-ஆம் நொடியிலும், கீழே வரும்போது 3-ஆம் நொடியிலும் 15 மீ உயரத்தைக் கடக்கும்.'
            },
            {
              q: 'Q3. k = 20 மீ (t² - 4t + 4 = 0) எனில் Δ என்ன? அதன் நிஜ அர்த்தம் என்ன?',
              ans: 'Δ = (-4)² - 4(1)(4) = 16 - 16 = <span class="cs-ans-box">Δ = 0 (உச்ச உயரம் = 20 மீ, t = 2 நொடி)</span>',
              teacher: 'Δ = 0 எனில் ஒரே ஒரு சம மூலம் மட்டுமே — t = 2 நொடி. அதாவது ராக்கெட் அடையும் அதிகபட்ச உச்ச உயரமே 20 மீட்டர்!'
            },
            {
              q: 'Q4. ராக்கெட் 25 மீ உயரத்தை எட்டுமா? (t² - 4t + 5 = 0)',
              ans: 'Δ = (-4)² - 4(1)(5) = 16 - 20 = <span class="cs-ans-box">Δ = -4 &lt; 0 (இல்லை — 25 மீ எட்டாது)</span>',
              teacher: 'Δ குறை எண் என்பதால் மெய் மூலங்கள் இல்லை. அதாவது அந்த ராக்கெட் 25 மீட்டர் உயரத்தை ஒருபோதும் அடைய முடியாது!'
            }
          ]
        },
        {
          id: 'cs_m3_tm_4',
          num: 4,
          title: 'அணிகள் மூலம் புத்தகக் கடைக் கட்டணம்',
          concept: 'அணிகளின் பெருக்கல்',
          mathForm: 'Q₂ₓ₂ × P₂ₓ₁ = Bill₂ₓ₁',
          realLife: 'பாடப்புத்தகத்தில் அணிகளை (Matrices) நிரை × நிரல் எனப் பெருக்குவதைப் பார்த்து ‘ஏன் எண்களை அடைப்புக்குறிக்குள் எழுத வேண்டும்?’ என்று மாணவர்கள் கேட்பார்கள். ஒரு நிஜ வாழ்க்கை எடுத்துக்காட்டு: இரு பள்ளிக் கிளைகள் கணித (₹100) மற்றும் அறிவியல் (₹120) புத்தகங்களை வாங்குகின்றன! சூப்பர்மார்க்கெட்டுகள், Excel கணக்குத் தாள்கள், GST ரசீதுகள் மற்றும் 3D வீடியோ கேம்கள் ஆயிரக்கணக்கான கணக்குகளை ஒரு நொடிக்குள் முடிக்க அணிகளின் பெருக்கலைத்தான் பயன்படுத்துகின்றன!',
          scenario: 'இரு பள்ளிக் கிளைகள் கணிதப் புத்தகங்கள் (<b>₹100</b>) மற்றும் அறிவியல் புத்தகங்கள் (<b>₹120</b>) வாங்குகின்றன.<br>எண்ணிக்கை அணி: <span class="cs-formula">Q = [[20, 15], [30, 10]]</span> &nbsp;•&nbsp; விலை அணி: <span class="cs-formula">P = [[100], [120]]</span>',
          table: {
            headers: ['கிளை', 'கணிதப் புத்தகம் (₹100)', 'அறிவியல் புத்தகம் (₹120)'],
            rows: [['கிளை 1', '20', '15'], ['கிளை 2', '30', '10']]
          },
          questions: [
            {
              q: 'Q1. Q மற்றும் P அணிகளின் வரிசைகளைக் கூறுக. QP பெருக்கல் சாத்தியமா?',
              ans: 'Q வரிசை = 2 × 2, P வரிசை = 2 × 1.<br><span class="cs-ans-box">ஆம், QP சாத்தியம் (வரிசை 2 × 1)</span>',
              teacher: 'Q-இன் நிரல்களின் எண்ணிக்கையும் (2), P-இன் நிரைகளின் எண்ணிக்கையும் (2) சமமாக இருப்பதால் QP பெருக்கல் சாத்தியமாகும்.'
            },
            {
              q: 'Q2. கிளை 1-இன் மொத்தக் கட்டணத்தைக் காண்க (நிரை 1 × P).',
              ans: '20(100) + 15(120) = 2000 + 1800 = <span class="cs-ans-box">₹3,800</span>',
              teacher: '20 × 100 = 2000 மற்றும் 15 × 120 = 1800. இரண்டையும் கூட்டினால் கிளை 1-க்கு ₹3,800 ஆகும்.'
            },
            {
              q: 'Q3. கிளை 2-இன் மொத்தக் கட்டணத்தைக் காண்க (நிரை 2 × P).',
              ans: '30(100) + 10(120) = 3000 + 1200 = <span class="cs-ans-box">₹4,200</span>',
              teacher: '30 × 100 = 3000 மற்றும் 10 × 120 = 1200. மொத்தக் கட்டணம் ₹4,200 ஆகும்.'
            },
            {
              q: 'Q4. கிளை 1 கூடுதலாக 5 கணித மற்றும் 5 அறிவியல் புத்தகங்கள் வாங்கினால் புதிய நிரை மற்றும் கூடுதல் செலவு என்ன?',
              ans: 'புதிய நிரை = [25, 20]<br>கூடுதல் செலவு = 5(100) + 5(120) = 500 + 600 = <span class="cs-ans-box">₹1,100 (புதிய மொத்தம்: ₹4,900)</span>',
              teacher: 'அணிக் கூட்டலின்படி [20, 15] + [5, 5] = [25, 20]. கூடுதல் செலவு ₹1,100; புதிய மொத்தம் ₹4,900.'
            }
          ]
        },
        {
          id: 'cs_m3_tm_5',
          num: 5,
          title: 'ரிப்பன் வெட்டுதல் — கோவைகளின் மீ.பொ.வ & மீ.பொ.ம',
          concept: 'மீ.பொ.வ மற்றும் மீ.பொ.ம தொடர்பு',
          mathForm: 'f(x) × g(x) = மீ.பொ.வ × மீ.பொ.ம',
          realLife: 'பாடப்புத்தகத்தில் 12x²y மற்றும் 18xy² ஆகியவற்றின் மீ.பொ.வ, மீ.பொ.ம கேட்டால் ‘x, y எழுத்துகளுக்கு எதற்கு மீ.பொ.வ?’ என மாணவர்கள் யோசிப்பார்கள். நிஜ வாழ்க்கையில் பாருங்கள்: ஒரு கைவினை ஆசிரியர் இரு நீள ரிப்பன்களை வீணாகாமல் சம துண்டுகளாக வெட்டுகிறார்! தையல்காரர்கள், தச்சர்கள் மற்றும் மின்னணு வடிவமைப்பாளர்கள் எந்த x, y அளவு கொடுத்தாலும் மீண்டும் கணக்கிடாமல் உடனடியாக வெட்டு அளவைக் காண இவ்விதியைப் பயன்படுத்துகிறார்கள்!',
          scenario: 'ஒரு கைவினை ஆசிரியர் இரு அலங்கார ரிப்பன் சுருள்களைத் தயாரிக்கிறார்:<br><span class="cs-formula">f(x) = 12x²y</span> மற்றும் <span class="cs-formula">g(x) = 18xy²</span> (x, y &gt; 0 அலகு நீளங்கள் செ.மீ-ல்).',
          questions: [
            {
              q: 'Q1. 12x²y மற்றும் 18xy²-இன் மீ.பொ.வ (GCD) காண்க.',
              ans: 'மீ.பொ.வ(12, 18) = 6; குறைந்த அடுக்குகள் = x¹y¹<br><span class="cs-ans-box">மீ.பொ.வ = 6xy</span>',
              teacher: 'எண்களின் மீ.பொ.வ 6, பொது மாறிகளின் குறைந்த அடுக்கு x¹, y¹. எனவே மீ.பொ.வ = 6xy.'
            },
            {
              q: 'Q2. 12x²y மற்றும் 18xy²-இன் மீ.பொ.ம (LCM) காண்க.',
              ans: 'மீ.பொ.ம(12, 18) = 36; அதிக அடுக்குகள் = x²y²<br><span class="cs-ans-box">மீ.பொ.ம = 36x²y²</span>',
              teacher: 'எண்களின் மீ.பொ.ம 36, மாறிகளின் அதிக அடுக்குகள் x², y². எனவே மீ.பொ.ம = 36x²y².'
            },
            {
              q: 'Q3. f(x) × g(x) = மீ.பொ.வ × மீ.பொ.ம என்பதைச் சரிபார்க்கவும்.',
              ans: 'LHS: 12x²y × 18xy² = 216x³y³<br>RHS: 6xy × 36x²y² = 216x³y³<br><span class="cs-ans-box">LHS = RHS (சரிபார்க்கப்பட்டது!)</span>',
              teacher: '12 × 18 = 216; அடுக்குகளைக் கூட்ட x³y³. வலதுபுறம் 6 × 36 = 216; x³y³. இருபுறமும் சமம்!'
            },
            {
              q: 'Q4. x = 2 செ.மீ, y = 3 செ.மீ எனில் இரு ரிப்பன்களின் உண்மையான நீளங்கள் மற்றும் மீ.பொ.வ காண்க.',
              ans: 'f = 12(4)(3) = 144 செ.மீ, g = 18(2)(9) = 324 செ.மீ<br>மீ.பொ.வ = 6(2)(3) = <span class="cs-ans-box">36 செ.மீ</span>',
              teacher: 'சூத்திரத்தில் x = 2, y = 3 எனப் பிரதியிட்டாலே உடனடி விடை கிடைக்கும் — அதுவே இயற்கணிதத்தின் வலிமை!'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. உணவகச் சிற்றுண்டி', concept: 'இரு மாறி நேரிய சமன்பாடுகள்' },
        { caseName: '2. பள்ளித் தோட்டம்', concept: 'இருபடிச் சமன்பாடு & காரணிப்படுத்தல்' },
        { caseName: '3. விளையாட்டு ராக்கெட்', concept: 'தன்மைகாட்டி (Δ = b² − 4ac)' },
        { caseName: '4. புத்தகக் கடைக் கட்டணம்', concept: 'அணிகளின் பெருக்கல்' },
        { caseName: '5. ரிப்பன் வெட்டுதல்', concept: 'மீ.பொ.வ × மீ.பொ.ம = f(x) × g(x)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 4 — GEOMETRY (ENGLISH MEDIUM)
       ----------------------------------------------------------------------- */
    math_em_u4: {
      lang: 'en-IN',
      isEm: true,
      title: 'Geometry — 5 Case Studies',
      subtitle: 'Chapter 4 • Think First + Real-Life Use! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      revTitle: 'Chapter 4 – Case Study Revision',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m4_em_1',
          num: 1,
          title: 'Sun Shadow & School Flagpole',
          concept: 'Similar Triangles',
          mathForm: 'ΔABC ~ ΔPQR  ⇒  h₁ / s₁ = h₂ / s₂',
          realLife: 'Suppose a textbook sum draws two triangles and says ΔABC ~ ΔPQR. Students often wonder: ‘Why compare triangles on paper?’ Look at a real-time problem: how do you measure a tall flagpole or tree WITHOUT climbing it? At the same morning sun angle, a 2 m stick and a tall flagpole cast proportional shadows! Surveyors, forest rangers, and ancient astronomers measure heights safely from the ground using similar triangles!',
          scenario: 'At 10:00 AM, a vertical <b>2 m stick</b> casts a <b>1.5 m shadow</b>.<br>At the same instant, the school <b>flagpole</b> casts a <b>9 m shadow</b> on flat ground.',
          table: {
            headers: ['Object', 'Height', 'Shadow Length'],
            rows: [['Stick', '2 m', '1.5 m'], ['Flagpole', 'h (to find)', '9 m']]
          },
          questions: [
            {
              q: 'Q1. Why are the two right triangles (stick & shadow, flagpole & shadow) similar?',
              ans: 'Both have a <b>90° angle</b> with the ground and the <b>same sun angle</b>.<br><span class="cs-ans-box">Similar by AA Similarity</span>',
              teacher: 'Two pairs of equal angles are enough to prove similarity! Both stand upright (90°) and sunlight hits both at the exact same angle at 10:00 AM.'
            },
            {
              q: 'Q2. Write the proportion connecting heights and shadows.',
              ans: '<span class="cs-ans-box">h / 2 = 9 / 1.5</span> (or h / 9 = 2 / 1.5)',
              teacher: 'In similar triangles, corresponding sides stay in the same ratio: Flagpole height over Stick height equals Flagpole shadow over Stick shadow.'
            },
            {
              q: 'Q3. Find the height of the school flagpole.',
              ans: 'h = (2 × 9) ÷ 1.5 = 18 ÷ 1.5 = <span class="cs-ans-box">12 m</span>',
              teacher: 'Cross-multiply to get h equals 18 divided by 1.5. Since 1.5 goes into 18 twelve times, the flagpole is 12 metres tall!'
            },
            {
              q: 'Q4. If a nearby tree is 6 m tall, find its shadow length at the same time.',
              ans: 's = 6 × (1.5 ÷ 2) = 6 × 0.75 = <span class="cs-ans-box">4.5 m</span>',
              teacher: 'The stick’s shadow is 0.75 times its height. Multiply the tree’s height 6 by 0.75 to get a 4.5-metre shadow.'
            }
          ]
        },
        {
          id: 'cs_m4_em_2',
          num: 2,
          title: 'Triangular Park Parallel Pathway',
          concept: 'Basic Proportionality Theorem (Thales / BPT)',
          mathForm: 'AD / DB = AE / EC  (DE ∥ BC)',
          realLife: 'Suppose a textbook sum says: In ΔABC, DE ∥ BC, find EC using AD/DB = AE/EC. Students often ask: ‘When will I ever draw a line parallel inside a triangle?’ Look at a real-time problem: city planners lay a straight walking path DE parallel to main road BC inside a triangular park! Civil engineers, bridge designers, and architects use Thales’ Theorem to split roof trusses, plots, and road lanes proportionally!',
          scenario: 'In a triangular park <b>ΔABC</b>, a straight walking path <b>DE</b> is built parallel to main road <b>BC</b> (D on AB, E on AC).<br>Given: <b>AD = 4 m</b>, <b>DB = 6 m</b>, and <b>AE = 6 m</b>.',
          questions: [
            {
              q: 'Q1. Write the BPT ratio for DE ∥ BC.',
              ans: '<span class="cs-ans-box">AD / DB = AE / EC</span>',
              teacher: 'By Thales Theorem (BPT), a line parallel to one side of a triangle divides the other two sides in the exact same ratio.'
            },
            {
              q: 'Q2. Find the length of EC.',
              ans: '4 / 6 = 6 / EC ⇒ 4 × EC = 36 ⇒ <span class="cs-ans-box">EC = 9 m</span>',
              teacher: 'Substitute AD = 4, DB = 6, AE = 6. Cross-multiply: 4 times EC equals 36. Divide 36 by 4 to get 9 metres.'
            },
            {
              q: 'Q3. Find the total boundary length AC.',
              ans: 'AC = AE + EC = 6 + 9 = <span class="cs-ans-box">15 m</span>',
              teacher: 'Add the two pieces AE and EC along side AC: 6 plus 9 equals 15 metres.'
            },
            {
              q: 'Q4. If main road BC = 20 m, find the length of the parallel path DE.',
              ans: 'DE / BC = AD / AB = 4 / (4 + 6) = 4 / 10<br>DE = (4 × 20) ÷ 10 = <span class="cs-ans-box">8 m</span>',
              teacher: 'Careful! To compare the parallel line DE with BC, use AD over the FULL side AB (not DB)! Four tenths of 20 metres equals 8 metres.'
            }
          ]
        },
        {
          id: 'cs_m4_em_3',
          num: 3,
          title: 'Dividing a Triangular Plot (Angle Bisector)',
          concept: 'Angle Bisector Theorem (ABT)',
          mathForm: 'BD / DC = AB / AC',
          realLife: 'Suppose a textbook sum asks you to split side BC using AD as the angle bisector of ∠A. Students wonder: ‘Why split an angle in half?’ Look at a real-time problem: two paths of lengths 10 m and 15 m meet at corner A of a triangular plot, and a centre fence AD splits angle A equally! Surveyors and landscape planners use ABT to calculate exact fence points BD and DC along the front road without re-measuring angles!',
          scenario: 'In a triangular plot <b>ΔABC</b>, sides are <b>AB = 10 m</b>, <b>AC = 15 m</b>, and base <b>BC = 20 m</b>.<br>A divider fence <b>AD</b> bisects <b>∠A</b> internally and meets BC at point D.',
          questions: [
            {
              q: 'Q1. Write the ratio BD : DC using the Angle Bisector Theorem.',
              ans: 'BD / DC = AB / AC = 10 / 15 = <span class="cs-ans-box">2 : 3</span>',
              teacher: 'The internal angle bisector divides the opposite side in the exact ratio of the two adjacent sides AB and AC. Simplify 10 : 15 by dividing both by 5 to get 2 : 3.'
            },
            {
              q: 'Q2. Find the length of BD.',
              ans: 'BD = (2 ÷ (2 + 3)) × 20 = (2/5) × 20 = <span class="cs-ans-box">8 m</span>',
              teacher: 'Add ratio parts 2 + 3 = 5. BD gets 2 out of 5 parts of 20 metres, which is 8 metres.'
            },
            {
              q: 'Q3. Find the length of DC.',
              ans: 'DC = (3 ÷ 5) × 20 = <span class="cs-ans-box">12 m</span>',
              teacher: 'DC gets the remaining 3 out of 5 parts of 20 metres, which is 12 metres.'
            },
            {
              q: 'Q4. Verify that BD + DC = BC and BD / DC = AB / AC.',
              ans: '8 + 12 = 20 m = BC<br>8 / 12 = 2/3 = 10 / 15 = AB / AC<br><span class="cs-ans-box">Verified!</span>',
              teacher: 'Always do this quick two-line check in exams: segments add up to 20, and 8 over 12 simplifies to 2 over 3, matching AB over AC!'
            }
          ]
        },
        {
          id: 'cs_m4_em_4',
          num: 4,
          title: 'Ladder Leaning Against a School Wall',
          concept: 'Pythagoras Theorem',
          mathForm: 'AC² = AB² + BC²',
          realLife: 'Suppose a textbook sum says: AC² = AB² + BC². Most students memorize it blindly — but is it useful? YES, everywhere! When a 10 m ladder leans against a wall, firefighters and painters calculate safe reach using Pythagoras! Carpenters use the 3-4-5 rule to make exact 90° room corners, and even TV screen sizes (like 43-inch or 55-inch) are measured along the diagonal with Pythagoras!',
          scenario: 'A <b>10 m ladder</b> leans against a vertical school wall.<br>Its foot is placed <b>6 m away</b> from the base of the wall on flat ground.',
          questions: [
            {
              q: 'Q1. Which side is the hypotenuse in this right triangle?',
              ans: '<span class="cs-ans-box">The 10 m ladder</span> (opposite the 90° wall–ground angle)',
              teacher: 'The hypotenuse is always the longest side, sitting directly opposite the 90° right angle between the wall and the ground.'
            },
            {
              q: 'Q2. Find the height the ladder reaches on the wall.',
              ans: 'h² = 10² - 6² = 100 - 36 = 64<br>h = √64 = <span class="cs-ans-box">8 m</span>',
              teacher: 'Since we are finding a shorter side, subtract: 100 minus 36 equals 64. The square root of 64 is 8 metres.'
            },
            {
              q: 'Q3. If the foot slides out to 8 m from the wall, how far down does the top drop?',
              ans: 'New h = √(10² - 8²) = √(100 - 64) = √36 = 6 m<br>Drop = 8 - 6 = <span class="cs-ans-box">2 m</span>',
              teacher: 'Sliding the foot out by 2 m (from 6 m to 8 m) drops the top from 8 m down to 6 m — a 2-metre drop! That is why ladder placement matters for safety.'
            },
            {
              q: 'Q4. A rectangular assembly hall is 12 m × 5 m. Find its diagonal length.',
              ans: 'd = √(12² + 5²) = √(144 + 25) = √169 = <span class="cs-ans-box">13 m</span>',
              teacher: '5, 12, 13 is a classic Pythagorean triple! Here we add the squares because we are finding the diagonal (hypotenuse).'
            }
          ]
        },
        {
          id: 'cs_m4_em_5',
          num: 5,
          title: 'Two Roads Touching a Roundabout (Tangents)',
          concept: 'Tangents to a Circle',
          mathForm: 'PA = PB  |  OA ⊥ PA',
          realLife: 'Suppose a textbook sum draws a circle with two lines PA and PB from an outside point P. Students ask: ‘Where do circle tangents happen in real life?’ Look around you! Two straight roads touching a traffic roundabout, a bicycle chain wrapping around gears, pulley belts in flour mills, and even satellites beaming signals to the Earth’s horizon all follow tangent geometry!',
          scenario: 'A circular park roundabout has centre <b>O</b> and radius <b>OA = 5 m</b>.<br>From a lamp post <b>P</b> located <b>13 m</b> from O (<b>OP = 13 m</b>), two straight tangent roads <b>PA</b> and <b>PB</b> touch the roundabout at A and B.',
          questions: [
            {
              q: 'Q1. What is the angle ∠OAP between radius OA and tangent PA?',
              ans: '<span class="cs-ans-box">∠OAP = 90°</span> (Radius is perpendicular to tangent at contact point)',
              teacher: 'A tangent always touches a circle at exactly one point and forms a crisp 90° right angle with the radius at that point.'
            },
            {
              q: 'Q2. Find the length of tangent road PA.',
              ans: 'PA = √(OP² - OA²) = √(13² - 5²) = √(169 - 25) = √144 = <span class="cs-ans-box">12 m</span>',
              teacher: 'In right triangle OAP, OP = 13 m is the hypotenuse. Subtract 5² from 13² to get 144, whose square root is 12 metres.'
            },
            {
              q: 'Q3. What is the length of the other tangent road PB? Why?',
              ans: '<span class="cs-ans-box">PB = 12 m</span> (Tangents from an external point are equal)',
              teacher: 'By the equal-tangents theorem, any two tangents drawn from the same outside point P to a circle always have identical lengths: PA = PB = 12 m.'
            },
            {
              q: 'Q4. Find the perimeter of kite-shaped quadrilateral OAPB.',
              ans: 'OA + OB + PA + PB = 5 + 5 + 12 + 12 = <span class="cs-ans-box">34 m</span>',
              teacher: 'Add all four outer sides of OAPB: two radii (5 + 5 = 10) plus two equal tangents (12 + 12 = 24) equals 34 metres.'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. Flagpole Shadow', concept: 'Similar Triangles (AA)' },
        { caseName: '2. Park Pathway', concept: 'BPT / Thales Theorem' },
        { caseName: '3. Dividing a Plot', concept: 'Angle Bisector Theorem (ABT)' },
        { caseName: '4. School Ladder', concept: 'Pythagoras Theorem' },
        { caseName: '5. Roundabout Roads', concept: 'Tangents to a Circle' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 4 — வடிவியல் (TAMIL MEDIUM — IDENTICAL VALUES!)
       ----------------------------------------------------------------------- */
    math_tm_u4: {
      lang: 'ta-IN',
      isEm: false,
      title: 'வடிவியல் — 5 சூழ்நிலை வினாக்கள் (Case Studies)',
      subtitle: 'பாடம் 4 • முதலில் நீங்களே யோசித்துப் பாருங்கள் + நிஜ வாழ்க்கைப் பயன்பாடு! விடைகள் மறைக்கப்பட்டுள்ளன.',
      revTitle: 'பாடம் 4 – சூழ்நிலை வினாக்கள் திருப்புதல்',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m4_tm_1',
          num: 1,
          title: 'சூரிய நிழலும் பள்ளிக் கொடிக்கம்பமும் (Flagpole)',
          concept: 'வடிவொத்த முக்கோணங்கள்',
          mathForm: 'ΔABC ~ ΔPQR  ⇒  h₁ / s₁ = h₂ / s₂',
          realLife: 'பாடப்புத்தகத்தில் ΔABC ~ ΔPQR என இரு முக்கோணங்களை ஒப்பிடச் சொன்னால் ‘இதனால் நிஜ வாழ்க்கையில் என்ன பயன்?’ என்று தோன்றலாம். ஒரு உயரமான கொடிக்கம்பத்தின் மேல் ஏறாமலேயே அதன் உயரத்தை எப்படி அளப்பது? காலை ஒரே நேரத்தில் 2 மீ குச்சியின் நிழலையும் கொடிக்கம்பத்தின் நிழலையும் ஒப்பிட்டு அளக்கலாம்! நில அளவையாளர்களும் வானியலாளர்களும் உயரங்களைப் பாதுகாப்பாக அளக்க வடிவொத்த முக்கோணங்களைத்தான் பயன்படுத்துகிறார்கள்!',
          scenario: 'காலை 10:00 மணிக்கு செங்குத்தான <b>2 மீ குச்சி</b> <b>1.5 மீ நிழலை</b> உருவாக்குகிறது.<br>அதே நேரத்தில் பள்ளிக் <b>கொடிக்கம்பம்</b> சமதளத்தில் <b>9 மீ நிழலை</b> உருவாக்குகிறது.',
          table: {
            headers: ['பொருள்', 'உயரம்', 'நிழலின் நீளம்'],
            rows: [['குச்சி', '2 மீ', '1.5 மீ'], ['கொடிக்கம்பம்', 'h (காண்க)', '9 மீ']]
          },
          questions: [
            {
              q: 'Q1. இவ்விரு செங்கோண முக்கோணங்களும் ஏன் வடிவொத்தவை?',
              ans: 'இரண்டும் தரையுடன் <b>90° கோணம்</b> மற்றும் <b>ஒரே சூரியக் கோணம்</b> கொண்டுள்ளன.<br><span class="cs-ans-box">AA வடிவொத்த விதிப்படி வடிவொத்தவை</span>',
              teacher: 'இரு ஜோடி கோணங்கள் சமமாக இருந்தாலே வடிவொத்தவை! செங்குத்து 90° மற்றும் ஒரே நேரத்தில் சூரிய ஒளிக் கோணம் சமமாக இருக்கும்.'
            },
            {
              q: 'Q2. உயரம் மற்றும் நிழலை இணைக்கும் விகிதத்தை எழுதுக.',
              ans: '<span class="cs-ans-box">h / 2 = 9 / 1.5</span> (அல்லது h / 9 = 2 / 1.5)',
              teacher: 'வடிவொத்த முக்கோணங்களின் ஒத்த பக்கங்கள் சம விகிதத்தில் இருக்கும்: கொடிக்கம்ப உயரம் / குச்சி உயரம் = கொடிக்கம்ப நிழல் / குச்சி நிழல்.'
            },
            {
              q: 'Q3. பள்ளிக் கொடிக்கம்பத்தின் உயரத்தைக் காண்க.',
              ans: 'h = (2 × 9) ÷ 1.5 = 18 ÷ 1.5 = <span class="cs-ans-box">12 மீ</span>',
              teacher: 'குறுக்குப் பெருக்கல் செய்தால் h = 18 ÷ 1.5 = 12 மீட்டர் கிடைக்கும்!'
            },
            {
              q: 'Q4. அருகிலுள்ள ஒரு மரம் 6 மீ உயரமெனில் அதே நேரத்தில் அதன் நிழலின் நீளம் என்ன?',
              ans: 's = 6 × (1.5 ÷ 2) = 6 × 0.75 = <span class="cs-ans-box">4.5 மீ</span>',
              teacher: 'குச்சியின் நிழல் அதன் உயரத்தின் 0.75 மடங்கு. எனவே 6 × 0.75 = 4.5 மீட்டர் நிழல்!'
            }
          ]
        },
        {
          id: 'cs_m4_tm_2',
          num: 2,
          title: 'முக்கோணப் பூங்காவின் இணை நடைபாதை',
          concept: 'அடிப்படை விகிதசமத் தேற்றம் (தேல்ஸ் / BPT)',
          mathForm: 'AD / DB = AE / EC  (DE ∥ BC)',
          realLife: 'பாடப்புத்தகத்தில் ΔABC-யில் DE ∥ BC எனக் கொடுத்து AD/DB = AE/EC கேட்டால் ‘முக்கோணத்தில் இணைகோடு வரைந்து என்ன பயன்?’ என்று தோன்றும். ஒரு நிஜ வாழ்க்கை எடுத்துக்காட்டு: முக்கோணப் பூங்காவில் முக்கியச் சாலை BC-க்கு இணையாக நடைபாதை DE அமைக்கப்படுகிறது! கட்டடப் பொறியாளர்கள், பால வடிவமைப்பாளர்கள் மற்றும் நகரத் திட்டமிடுபவர்கள் சாலைகளையும் கூரைச் சட்டங்களையும் சம விகிதத்தில் பிரிக்க தேல்ஸ் தேற்றத்தைப் பயன்படுத்துகிறார்கள்!',
          scenario: 'ஒரு முக்கோணப் பூங்கா <b>ΔABC</b>-யில் முக்கியச் சாலை <b>BC</b>-க்கு இணையாக <b>DE</b> நடைபாதை அமைந்துள்ளது (D ∈ AB, E ∈ AC).<br>கொடுக்கப்பட்டவை: <b>AD = 4 மீ</b>, <b>DB = 6 மீ</b>, <b>AE = 6 மீ</b>.',
          questions: [
            {
              q: 'Q1. DE ∥ BC என்பதால் BPT தரும் விகிதத்தை எழுதுக.',
              ans: '<span class="cs-ans-box">AD / DB = AE / EC</span>',
              teacher: 'தேல்ஸ் தேற்றத்தின்படி, ஒரு பக்கத்திற்கு இணையாக வரையப்படும் கோடு மற்ற இரு பக்கங்களைச் சம விகிதத்தில் பிரிக்கும்.'
            },
            {
              q: 'Q2. EC-இன் நீளத்தைக் காண்க.',
              ans: '4 / 6 = 6 / EC ⇒ 4 × EC = 36 ⇒ <span class="cs-ans-box">EC = 9 மீ</span>',
              teacher: 'குறுக்குப் பெருக்கல் செய்தால் 4 × EC = 36. 36-ஐ 4-ஆல் வகுத்தால் EC = 9 மீட்டர் கிடைக்கும்.'
            },
            {
              q: 'Q3. AC பக்கத்தின் மொத்த நீளத்தைக் காண்க.',
              ans: 'AC = AE + EC = 6 + 9 = <span class="cs-ans-box">15 மீ</span>',
              teacher: 'AE மற்றும் EC ஆகிய இரு பகுதிகளையும் கூட்டினால் 6 + 9 = 15 மீட்டர்.'
            },
            {
              q: 'Q4. முக்கியச் சாலை BC = 20 மீ எனில் இணை நடைபாதை DE-இன் நீளத்தைக் காண்க.',
              ans: 'DE / BC = AD / AB = 4 / (4 + 6) = 4 / 10<br>DE = (4 × 20) ÷ 10 = <span class="cs-ans-box">8 மீ</span>',
              teacher: 'கவனம்! DE-ஐ BC-உடன் ஒப்பிட AD / முழுப் பக்கம் AB பயன்படுத்த வேண்டும். (4/10) × 20 = 8 மீட்டர்.'
            }
          ]
        },
        {
          id: 'cs_m4_tm_3',
          num: 3,
          title: 'முக்கோண நிலத்தைப் பிரித்தல் (கோண இருசமவெட்டி)',
          concept: 'கோண இருசமவெட்டித் தேற்றம் (ABT)',
          mathForm: 'BD / DC = AB / AC',
          realLife: 'பாடப்புத்தகத்தில் ∠A-இன் கோண இருசமவெட்டி AD மூலம் BD, DC காணக் கேட்டால் ‘கோணத்தைப் பாதியாகப் பிரித்து என்ன பயன்?’ என மாணவர்கள் யோசிப்பார்கள். 10 மீ மற்றும் 15 மீ பக்கங்கள் சந்திக்கும் முக்கோண நிலத்தில் AD என்ற பிரிப்பு வேலி அமைக்கும்போது, முன் சாலையை எந்தப் புள்ளியில் பிரிக்க வேண்டும் என்பதை நில அளவையாளர்கள் ABT தேற்றத்தின் மூலம் எளிதாகக் கணக்கிடுகிறார்கள்!',
          scenario: 'ஒரு முக்கோண நிலம் <b>ΔABC</b>-யில் <b>AB = 10 மீ</b>, <b>AC = 15 மீ</b>, அடிப்பக்கம் <b>BC = 20 மீ</b>.<br>பிரிப்பு வேலி <b>AD</b> என்பது <b>∠A</b>-ஐ உட்புறமாக இருசமமாகப் பிரித்து BC-ஐ D-யில் சந்திக்கிறது.',
          questions: [
            {
              q: 'Q1. கோண இருசமவெட்டித் தேற்றப்படி BD : DC விகிதத்தை எழுதுக.',
              ans: 'BD / DC = AB / AC = 10 / 15 = <span class="cs-ans-box">2 : 3</span>',
              teacher: 'உட்புறக் கோண இருசமவெட்டி எதிர்ப் பக்கத்தை அடுத்துள்ள இரு பக்கங்களின் விகிதத்தில் பிரிக்கும். 10 : 15-ஐ 5-ஆல் வகுத்தால் 2 : 3.'
            },
            {
              q: 'Q2. BD-இன் நீளத்தைக் காண்க.',
              ans: 'BD = (2 ÷ (2 + 3)) × 20 = (2/5) × 20 = <span class="cs-ans-box">8 மீ</span>',
              teacher: 'விகிதக் கூடுதல் 2 + 3 = 5. 20 மீட்டரில் 2/5 பங்கு = 8 மீட்டர்.'
            },
            {
              q: 'Q3. DC-இன் நீளத்தைக் காண்க.',
              ans: 'DC = (3 ÷ 5) × 20 = <span class="cs-ans-box">12 மீ</span>',
              teacher: 'மீதமுள்ள 3/5 பங்கு: (3/5) × 20 = 12 மீட்டர்.'
            },
            {
              q: 'Q4. BD + DC = BC மற்றும் BD / DC = AB / AC எனச் சரிபார்க்கவும்.',
              ans: '8 + 12 = 20 மீ = BC<br>8 / 12 = 2/3 = 10 / 15 = AB / AC<br><span class="cs-ans-box">சரிபார்க்கப்பட்டது!</span>',
              teacher: 'தேர்வில் எப்போதும் இவ்விரு வரிகளில் சரிபாருங்கள்: கூடுதல் 20 மீ மற்றும் விகிதம் 2/3 சமமாக உள்ளன!'
            }
          ]
        },
        {
          id: 'cs_m4_tm_4',
          num: 4,
          title: 'பள்ளிச் சுவரில் சாய்ந்த ஏணி (Pythagoras)',
          concept: 'பிதாகரஸ் தேற்றம்',
          mathForm: 'AC² = AB² + BC²',
          realLife: 'AC² = AB² + BC² எனப் பலர் மனப்பாடம் மட்டுமே செய்வார்கள். ஆனால் இது நிஜ வாழ்க்கையில் எங்கும் இருக்கிறது! 10 மீ ஏணி சுவரில் எவ்வளவு உயரம் எட்டும் என்பதைத் தீயணைப்புப் படையினரும் பெயிண்டர்களும் இதனால் கணக்கிடுகிறார்கள். தச்சர்கள் 3-4-5 விதியால் சரியான 90° மூலைகளை உருவாக்குகிறார்கள்; டிவி திரையின் அளவும் (43-inch, 55-inch) மூலைவிட்டமாகப் பிதாகரஸ் மூலமே அளக்கப்படுகிறது!',
          scenario: 'ஒரு <b>10 மீ நீள ஏணி</b> செங்குத்தான பள்ளிச் சுவரில் சாய்ந்துள்ளது.<br>அதன் அடிப்பகுதி சமதளத்தில் சுவரிலிருந்து <b>6 மீ தொலைவில்</b> உள்ளது.',
          questions: [
            {
              q: 'Q1. இச்செங்கோண முக்கோணத்தில் கர்ணம் (Hypotenuse) எது?',
              ans: '<span class="cs-ans-box">10 மீ நீள ஏணி</span> (சுவர்–தரை 90° கோணத்திற்கு எதிரானது)',
              teacher: '90° செங்கோணத்திற்கு நேர் எதிராக உள்ள மிக நீளமான பக்கமே கர்ணம்.'
            },
            {
              q: 'Q2. ஏணி சுவரைத் தொடும் உயரத்தைக் காண்க.',
              ans: 'h² = 10² - 6² = 100 - 36 = 64<br>h = √64 = <span class="cs-ans-box">8 மீ</span>',
              teacher: 'சிறிய பக்கத்தைக் காணக் கழிக்க வேண்டும்: 100 - 36 = 64; 64-இன் வர்க்கமூலம் 8 மீட்டர்.'
            },
            {
              q: 'Q3. ஏணியின் அடிப்பகுதி 8 மீ தூரத்திற்கு நழுவினால், மேல் நுனி எவ்வளவு கீழே இறங்கும்?',
              ans: 'புதிய h = √(10² - 8²) = √(100 - 64) = √36 = 6 மீ<br>இறக்கம் = 8 - 6 = <span class="cs-ans-box">2 மீ</span>',
              teacher: 'அடிப்பகுதியை 2 மீ வெளியே நகர்த்தினால் மேல் நுனி 8 மீ-லிருந்து 6 மீ-க்கு (2 மீ) இறங்கிவிடும்! ஏணியைப் பாதுகாப்பாக வைக்க இதுவே காரணம்.'
            },
            {
              q: 'Q4. ஒரு செவ்வகக் கூடம் 12 மீ × 5 மீ எனில் அதன் மூலைவிட்ட நீளத்தைக் காண்க.',
              ans: 'd = √(12² + 5²) = √(144 + 25) = √169 = <span class="cs-ans-box">13 மீ</span>',
              teacher: '5, 12, 13 ஒரு பிரபல பிதாகரஸ் மூன்றெண் தொகுதி! மூலைவிட்டம் காண வர்க்கங்களைக் கூட்ட வேண்டும்.'
            }
          ]
        },
        {
          id: 'cs_m4_tm_5',
          num: 5,
          title: 'வட்டப் பூங்காவைத் தொடும் இரு சாலைகள் (தொடுகோடுகள்)',
          concept: 'வட்டத்தின் தொடுகோடுகள்',
          mathForm: 'PA = PB  |  OA ⊥ PA',
          realLife: 'வெளிப்புள்ளி P-இலிருந்து வட்டத்திற்கு PA, PB தொடுகோடுகள் வரைந்தால் ‘இதனால் நிஜ வாழ்க்கையில் என்ன பயன்?’ என்று தோன்றலாம். போக்குவரத்து ரவுண்டானாவைத் தொடும் இரு நேரான சாலைகள், மிதிவண்டிச் சங்கிலி (bicycle chain), மாவு ஆலை பெல்ட் மற்றும் செயற்கைக்கோள் பூமியைப் பார்க்கும் தொடுகோட்டுப் பார்வை அனைத்தும் இதே தொடுகோட்டுக் கணிதம்தான்!',
          scenario: 'மையம் <b>O</b> கொண்ட வட்டப் பூங்கா ரவுண்டானாவின் ஆரம் <b>OA = 5 மீ</b>.<br>மையத்திலிருந்து <b>13 மீ</b> தொலைவிலுள்ள மின்விளக்குக் கம்பம் <b>P</b>-இலிருந்து (<b>OP = 13 மீ</b>) இரு தொடுகோட்டுச் சாலைகள் <b>PA, PB</b> செல்கின்றன.',
          questions: [
            {
              q: 'Q1. ஆரம் OA மற்றும் தொடுகோடு PA-க்கு இடைப்பட்ட கோணம் ∠OAP என்ன?',
              ans: '<span class="cs-ans-box">∠OAP = 90°</span> (தொடுபுள்ளி ஆரமும் தொடுகோடும் செங்குத்து)',
              teacher: 'தொடுகோடு வட்டத்தை ஒரே ஒரு புள்ளியில் மட்டுமே தொட்டு, அங்கு செல்லும் ஆரத்திற்கு எப்போதும் 90° செங்குத்தாக இருக்கும்.'
            },
            {
              q: 'Q2. தொடுகோட்டுச் சாலை PA-இன் நீளத்தைக் காண்க.',
              ans: 'PA = √(OP² - OA²) = √(13² - 5²) = √(169 - 25) = √144 = <span class="cs-ans-box">12 மீ</span>',
              teacher: 'செங்கோண முக்கோணம் OAP-இல் OP = 13 கர்ணம். 169 - 25 = 144; அதன் வர்க்கமூலம் 12 மீட்டர்.'
            },
            {
              q: 'Q3. மற்றொரு தொடுகோட்டுச் சாலை PB-இன் நீளம் என்ன? ஏன்?',
              ans: '<span class="cs-ans-box">PB = 12 மீ</span> (வெளிப்புள்ளியிலிருந்து தொடுகோடுகள் சமம்)',
              teacher: 'தேற்றத்தின்படி ஒரே வெளிப்புள்ளியிலிருந்து வட்டத்திற்கு வரையப்படும் இரு தொடுகோடுகளின் நீளங்கள் சமம் (PA = PB = 12 மீ).'
            },
            {
              q: 'Q4. OAPB நாற்கரத்தின் சுற்றளவைக் காண்க.',
              ans: 'OA + OB + PA + PB = 5 + 5 + 12 + 12 = <span class="cs-ans-box">34 மீ</span>',
              teacher: 'இரு ஆரங்கள் (5 + 5 = 10) மற்றும் இரு தொடுகோடுகள் (12 + 12 = 24) சேர்த்தால் 34 மீட்டர்.'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. கொடிக்கம்ப நிழல்', concept: 'வடிவொத்த முக்கோணங்கள் (AA)' },
        { caseName: '2. பூங்கா நடைபாதை', concept: 'தேல்ஸ் தேற்றம் (BPT)' },
        { caseName: '3. நிலத்தைப் பிரித்தல்', concept: 'கோண இருசமவெட்டித் தேற்றம் (ABT)' },
        { caseName: '4. பள்ளி ஏணி', concept: 'பிதாகரஸ் தேற்றம்' },
        { caseName: '5. ரவுண்டானா சாலைகள்', concept: 'வட்டத்தின் தொடுகோடுகள்' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 5 — COORDINATE GEOMETRY (ENGLISH MEDIUM)
       ----------------------------------------------------------------------- */
    math_em_u5: {
      lang: 'en-IN',
      isEm: true,
      title: 'Coordinate Geometry — 5 Case Studies',
      subtitle: 'Chapter 5 • Think First + Real-Life Use! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      revTitle: 'Chapter 5 – Case Study Revision',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m5_em_1',
          num: 1,
          title: 'Triangular Playground on a City Map',
          concept: 'Area of a Triangle (Coordinates)',
          mathForm: 'Area = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|',
          realLife: 'Suppose a textbook sum gives three points A(1,2), B(7,2), C(4,6) and asks for the area of ΔABC. Students often wonder: ‘Why use such a long coordinate formula instead of ½bh?’ Look at a real-time problem: GPS maps like Google Maps store land corners as coordinates! Surveyors calculate areas of uneven plots, lakes, and farms straight from satellite coordinates without ever dragging a tape through water or walls!',
          scenario: 'On a city coordinate map (<b>1 unit = 10 m</b>), a triangular playground has corners at <b>A(1, 2)</b>, <b>B(7, 2)</b>, and <b>C(4, 6)</b>.',
          questions: [
            {
              q: 'Q1. Find the area of ΔABC in square units using the coordinate formula.',
              ans: 'Area = ½|1(2 - 6) + 7(6 - 2) + 4(2 - 2)|<br>= ½|-4 + 28 + 0| = ½(24) = <span class="cs-ans-box">12 sq. units</span>',
              teacher: 'Plug (1, 2), (7, 2), and (4, 6) into the formula carefully with signs. Inside the modulus we get -4 + 28 + 0 = 24, and half of 24 is 12 square units.'
            },
            {
              q: 'Q2. Verify the same area using base AB and vertical height from C.',
              ans: 'Base AB = 7 - 1 = 6 units; Height = 6 - 2 = 4 units<br>Area = ½ × 6 × 4 = <span class="cs-ans-box">12 sq. units</span>',
              teacher: 'Since A and B share y = 2, AB is horizontal with length 6, and C sits 4 units above it. Half of 6 × 4 is 12 — matches the coordinate formula!'
            },
            {
              q: 'Q3. If 1 grid unit = 10 m, find the actual playground area in m².',
              ans: '1 sq. unit = 10 × 10 = 100 m²<br>Area = 12 × 100 = <span class="cs-ans-box">1,200 m²</span>',
              teacher: 'Careful! When length scales by 10, area scales by 10 × 10 = 100 (not 10!). So 12 square units becomes 1,200 square metres.'
            },
            {
              q: 'Q4. Are points A, B, and C collinear? Give a reason.',
              ans: '<b>No.</b> Area = <b>12 ≠ 0</b> (Collinear points always give Area = 0).',
              teacher: 'If three points lie on one straight line, they cannot enclose any triangle, so the area must be zero. Here the area is 12, so they form a real triangle!'
            }
          ]
        },
        {
          id: 'cs_m5_em_2',
          num: 2,
          title: 'Three Street Lamps on One Straight Road',
          concept: 'Collinearity & Slope',
          mathForm: 'm = (y₂ − y₁) / (x₂ − x₁)',
          realLife: 'Suppose a textbook sum asks: Check if P(1,3), Q(3,7), R(5,11) are collinear using slope. Students ask: ‘Why check slopes of three dots?’ Look at a real-time problem: street lamps, electric poles, and railway lines must stand perfectly straight! Road engineers compare slopes between consecutive poles — if m(PQ) = m(QR), every pole lines up straight with zero crooked bends!',
          scenario: 'On a campus map, three street lamps stand at <b>P(1, 3)</b>, <b>Q(3, 7)</b>, and <b>R(5, 11)</b>.',
          questions: [
            {
              q: 'Q1. Find the slope of line segment PQ.',
              ans: 'm(PQ) = (7 - 3) ÷ (3 - 1) = 4 ÷ 2 = <span class="cs-ans-box">2</span>',
              teacher: 'Slope equals rise over run: (y₂ - y₁) divided by (x₂ - x₁). Subtract 3 from 7 to get 4, divide by (3 - 1 = 2), giving slope 2.'
            },
            {
              q: 'Q2. Find the slope of line segment QR.',
              ans: 'm(QR) = (11 - 7) ÷ (5 - 3) = 4 ÷ 2 = <span class="cs-ans-box">2</span>',
              teacher: 'Do the exact same rise-over-run for Q and R: 11 minus 7 is 4, 5 minus 3 is 2, so the slope is again 2.'
            },
            {
              q: 'Q3. Do all three lamps lie on one straight road? Explain.',
              ans: '<b>Yes (Collinear).</b> m(PQ) = m(QR) = <b>2</b> and point Q is common.',
              teacher: 'Equal slopes sharing a common point Q prove that P, Q, and R lie on one unbroken straight line!'
            },
            {
              q: 'Q4. If a 4th lamp is placed at S(7, k) on the same straight road, find k.',
              ans: '(k - 11) ÷ (7 - 5) = 2 ⇒ k - 11 = 4 ⇒ <span class="cs-ans-box">k = 15</span>',
              teacher: 'Keep the slope equal to 2! Moving 2 units right (from 5 to 7) means moving 2 × 2 = 4 units up: 11 + 4 = 15.'
            }
          ]
        },
        {
          id: 'cs_m5_em_3',
          num: 3,
          title: 'Wheelchair Ramp Steepness',
          concept: 'Slope & Inclination Angle (m = tan θ)',
          mathForm: 'm = rise / run = tan θ',
          realLife: 'Suppose a textbook sum says: m = tan θ and asks you to find slope from θ = 30° or 45°. Many students ask: ‘Who cares about ramp angles?’ Ask anyone building a wheelchair ramp, mountain road, staircase, or rainwater roof! If slope m is too steep, wheelchairs slide back; if a roof is too flat, rainwater leaks! Architects use m = rise/run = tan θ to design safe, comfortable slopes every day.',
          scenario: 'A school builds Ramp 1 from <b>A(0, 0)</b> to <b>B(√3, 1)</b> and a steeper Ramp 2 from <b>C(0, 0)</b> to <b>D(2, 2)</b> (in metres).',
          questions: [
            {
              q: 'Q1. Find the slope m of Ramp 1 (from A(0, 0) to B(√3, 1)).',
              ans: 'm = (1 - 0) ÷ (√3 - 0) = <span class="cs-ans-box">1/√3</span>',
              teacher: 'Vertical rise is 1 metre and horizontal run is √3 metres, so slope m = rise / run = 1/√3.'
            },
            {
              q: 'Q2. Find the angle of inclination θ of Ramp 1.',
              ans: 'tan θ = 1/√3 ⇒ <span class="cs-ans-box">θ = 30°</span>',
              teacher: 'From the standard tangent table, tan 30° equals 1/√3. So Ramp 1 tilts upward at 30 degrees.'
            },
            {
              q: 'Q3. Find the slope and inclination angle of Ramp 2 (from C(0, 0) to D(2, 2)).',
              ans: 'm = 2 ÷ 2 = 1; tan θ = 1 ⇒ <span class="cs-ans-box">m = 1, θ = 45°</span>',
              teacher: 'Equal rise and run (2 over 2) gives slope 1, which corresponds to 45 degrees — much steeper than Ramp 1!'
            },
            {
              q: 'Q4. For a gentle wheelchair ramp of slope m = 0.12 and height 0.6 m, what horizontal run is needed?',
              ans: 'run = rise ÷ m = 0.6 ÷ 0.12 = <span class="cs-ans-box">5 m</span>',
              teacher: 'Safety rules limit wheelchair ramps to gentle slopes like 0.12 (12 cm rise per 1 m run). To climb 0.6 m safely, divide 0.6 by 0.12 to get a 5-metre run.'
            }
          ]
        },
        {
          id: 'cs_m5_em_4',
          num: 4,
          title: 'Parallel & Perpendicular City Roads',
          concept: 'Parallel (m₁ = m₂) & Perpendicular (m₁·m₂ = −1)',
          mathForm: 'm₁ = m₂  |  m₁ · m₂ = −1',
          realLife: 'Suppose a textbook sum gives 2x − y + 4 = 0 and x + 2y − 6 = 0 and asks if they are parallel or perpendicular. Students wonder: ‘Why compute m = −a/b for straight-line equations?’ Look at a city blueprint! Urban planners, railway track engineers, and CAD design apps check m₁ = m₂ to keep tracks parallel (never colliding!) and m₁ · m₂ = −1 to create exact 90° cross-street junctions!',
          scenario: 'On a city plan, three roads follow these equations:<br>• Main Road: <span class="cs-formula">2x - y + 4 = 0</span><br>• Market Road: <span class="cs-formula">4x - 2y + 7 = 0</span><br>• Hospital Road: <span class="cs-formula">x + 2y - 6 = 0</span>',
          questions: [
            {
              q: 'Q1. Find the slope m₁ of Main Road (2x - y + 4 = 0).',
              ans: 'm₁ = -a / b = -2 ÷ (-1) = <span class="cs-ans-box">m₁ = 2</span>',
              teacher: 'For any line ax + by + c = 0, use the shortcut slope m = -a/b. Here a = 2 and b = -1, so -2 divided by -1 equals +2.'
            },
            {
              q: 'Q2. Check whether Market Road (4x - 2y + 7 = 0) is parallel to Main Road.',
              ans: 'm₂ = -4 ÷ (-2) = 2 = m₁ ⇒ <span class="cs-ans-box">Yes, Parallel!</span>',
              teacher: 'Both roads have the exact same slope 2! Parallel lines always have equal slopes and never meet.'
            },
            {
              q: 'Q3. Check whether Hospital Road (x + 2y - 6 = 0) is perpendicular to Main Road.',
              ans: 'm₃ = -1/2; m₁ × m₃ = 2 × (-1/2) = -1 ⇒ <span class="cs-ans-box">Yes, Perpendicular (90°)!</span>',
              teacher: 'Multiply the two slopes together: 2 times minus one-half equals -1. Whenever the product of slopes is -1, two roads cross at an exact 90° right angle!'
            },
            {
              q: 'Q4. Write the equation of a new road parallel to Main Road passing through (0, 3).',
              ans: 'm = 2, y-intercept c = 3<br><span class="cs-ans-box">y = 2x + 3</span> (or 2x - y + 3 = 0)',
              teacher: 'Keep the same slope m = 2 and substitute the y-intercept c = 3 into y = mx + c. Done in one step!'
            }
          ]
        },
        {
          id: 'cs_m5_em_5',
          num: 5,
          title: 'Water Tank Filling Line Equation',
          concept: 'Equation of a Straight Line (y = mx + c)',
          mathForm: 'y = mx + c',
          realLife: 'Suppose a textbook sum asks: Find the equation of the line passing through (0, 200) and (5, 300). Students ask: ‘Why turn two points into y = mx + c?’ Look at a real-time problem: an overhead water tank starts with 200 L and fills steadily! Smart water-tank sensors, phone fast-charging indicators (‘80% in 20 mins’), and business sales forecasts all fit y = mx + c to predict exact completion times!',
          scenario: 'An overhead water tank holds <b>200 litres</b> at t = 0 min, <b>300 litres</b> after 5 min, and <b>400 litres</b> after 10 min.<br>(x = time in minutes, y = water in litres.)',
          table: {
            headers: ['Time x (min)', 'Water y (litres)'],
            rows: [['0', '200'], ['5', '300'], ['10', '400']]
          },
          questions: [
            {
              q: 'Q1. Find the slope m (the pump’s filling rate in litres per minute).',
              ans: 'm = (300 - 200) ÷ (5 - 0) = 100 ÷ 5 = <span class="cs-ans-box">20 litres/min</span>',
              teacher: 'The slope m always tells you the real-world rate of change! Here water grows by 100 litres in 5 minutes, which is 20 litres every minute.'
            },
            {
              q: 'Q2. Write the straight-line equation y = mx + c for the water level.',
              ans: 'm = 20, y-intercept c = 200<br><span class="cs-ans-box">y = 20x + 200</span>',
              teacher: 'At x = 0 minutes, y = 200 litres — so c is 200. Plug m = 20 and c = 200 into y = mx + c.'
            },
            {
              q: 'Q3. How much water is in the tank after 15 minutes?',
              ans: 'y = 20(15) + 200 = 300 + 200 = <span class="cs-ans-box">500 litres</span>',
              teacher: 'Replace x with 15: 20 × 15 = 300 new litres, plus the starting 200 litres gives 500 litres total.'
            },
            {
              q: 'Q4. If the tank capacity is 1,000 litres, how long will it take to fill completely?',
              ans: '20x + 200 = 1000 ⇒ 20x = 800 ⇒ x = 800 ÷ 20 = <span class="cs-ans-box">40 minutes</span>',
              teacher: 'Subtract the starting 200 litres to see 800 litres still need to be pumped. At 20 litres per minute, 800 ÷ 20 = 40 minutes!'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. City Map Playground', concept: 'Area of a Triangle (Coordinates)' },
        { caseName: '2. Street Lamps', concept: 'Collinearity & Slope' },
        { caseName: '3. Wheelchair Ramp', concept: 'Slope & Inclination (m = tan θ)' },
        { caseName: '4. City Roads', concept: 'Parallel & Perpendicular Lines' },
        { caseName: '5. Water Tank Filling', concept: 'Straight Line (y = mx + c)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 5 — ஆயத்தொலை வடிவியல் (TAMIL MEDIUM — IDENTICAL VALUES!)
       ----------------------------------------------------------------------- */
    math_tm_u5: {
      lang: 'ta-IN',
      isEm: false,
      title: 'ஆயத்தொலை வடிவியல் — 5 சூழ்நிலை வினாக்கள் (Case Studies)',
      subtitle: 'பாடம் 5 • முதலில் நீங்களே யோசித்துப் பாருங்கள் + நிஜ வாழ்க்கைப் பயன்பாடு! விடைகள் மறைக்கப்பட்டுள்ளன.',
      revTitle: 'பாடம் 5 – சூழ்நிலை வினாக்கள் திருப்புதல்',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m5_tm_1',
          num: 1,
          title: 'நகர வரைபடத்தில் முக்கோண விளையாட்டு மைதானம்',
          concept: 'முக்கோணத்தின் பரப்பளவு (ஆயத்தொலைவு)',
          mathForm: 'பரப்பு = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|',
          realLife: 'பாடப்புத்தகத்தில் A(1,2), B(7,2), C(4,6) என மூன்று புள்ளிகளைக் கொடுத்துப் பரப்பளவு கேட்டால் ‘ஏன் இத்தனை நீளமான சூத்திரம்?’ என்று தோன்றலாம். Google Maps போன்ற GPS செயலிகள் நிலத்தின் மூலைகளை ஆயத்தொலைவுகளாகவே சேமிக்கின்றன! ஏரி அல்லது சுவர் வழியாக அளவு நாடா இழுக்காமலேயே நில அளவையாளர்கள் இச்சூத்திரம் மூலம் துல்லியப் பரப்பளவைக் கணக்கிடுகிறார்கள்!',
          scenario: 'ஒரு நகர வரைபடத்தில் (<b>1 அலகு = 10 மீ</b>), முக்கோண விளையாட்டு மைதானத்தின் மூலைகள் <b>A(1, 2)</b>, <b>B(7, 2)</b>, <b>C(4, 6)</b> ஆகும்.',
          questions: [
            {
              q: 'Q1. ஆயத்தொலைவுச் சூத்திரத்தைப் பயன்படுத்தி ΔABC-இன் பரப்பளவைக் காண்க.',
              ans: 'பரப்பு = ½|1(2 - 6) + 7(6 - 2) + 4(2 - 2)|<br>= ½|-4 + 28 + 0| = ½(24) = <span class="cs-ans-box">12 ச.அலகுகள்</span>',
              teacher: 'புள்ளிகளைச் சரியான குறியீடுகளுடன் பிரதியிட்டால் உள்ளே -4 + 28 + 0 = 24 கிடைக்கும்; அதில் பாதி 12 சதுர அலகுகள்.'
            },
            {
              q: 'Q2. அடிப்பக்கம் AB மற்றும் உயரம் வழியாக அதே பரப்பளவைச் சரிபார்க்கவும்.',
              ans: 'அடிப்பக்கம் AB = 7 - 1 = 6; உயரம் = 6 - 2 = 4<br>பரப்பு = ½ × 6 × 4 = <span class="cs-ans-box">12 ச.அலகுகள்</span>',
              teacher: 'A, B இரண்டிலும் y = 2 என்பதால் அடிப்பக்கம் 6, உயரம் 4. ½ × 6 × 4 = 12 — சூத்திர விடையுடன் பொருந்துகிறது!'
            },
            {
              q: 'Q3. 1 அலகு = 10 மீ எனில் மைதானத்தின் உண்மையான பரப்பளவை மீ²-இல் காண்க.',
              ans: '1 ச.அலகு = 10 × 10 = 100 மீ²<br>பரப்பு = 12 × 100 = <span class="cs-ans-box">1,200 மீ²</span>',
              teacher: 'கவனம்! நீளம் 10 மடங்கானால் பரப்பளவு 10 × 10 = 100 மடங்காகும். எனவே 12 × 100 = 1,200 மீ².'
            },
            {
              q: 'Q4. A, B, C புள்ளிகள் ஒரே நேர்க்கோட்டில் அமைந்துள்ளனவா? காரணம் கூறுக.',
              ans: '<b>இல்லை.</b> பரப்பளவு = <b>12 ≠ 0</b> (ஒரே நேர்க்கோட்டிலமை புள்ளிகளுக்குப் பரப்பளவு = 0).',
              teacher: 'மூன்று புள்ளிகள் ஒரே நேர்க்கோட்டில் இருந்தால் முக்கோணமே உருவாகாது, பரப்பு 0 வரும். இங்கே 12 என்பதால் இல்லை!'
            }
          ]
        },
        {
          id: 'cs_m5_tm_2',
          num: 2,
          title: 'ஒரே நேர்ச் சாலையில் மூன்று தெரு விளக்குகள்',
          concept: 'ஒரே நேர்க்கோட்டிலமையும் புள்ளிகள் & சாய்வு',
          mathForm: 'm = (y₂ − y₁) / (x₂ − x₁)',
          realLife: 'பாடப்புத்தகத்தில் P(1,3), Q(3,7), R(5,11) ஒரே நேர்க்கோட்டில் உள்ளதா எனச் சாய்வு மூலம் கேட்டால் ‘இதனால் என்ன பயன்?’ என்று தோன்றும். தெரு விளக்குக் கம்பங்கள், மின் கம்பங்கள், இரயில் தண்டவாளங்கள் ஆகியவை வளைவின்றி நேராக இருக்க, பொறியாளர்கள் அடுத்தடுத்த கம்பங்களின் சாய்வு சமமா (m(PQ) = m(QR)) என்றே சரிபார்க்கிறார்கள்!',
          scenario: 'ஒரு வளாக வரைபடத்தில் மூன்று தெரு விளக்குகள் <b>P(1, 3)</b>, <b>Q(3, 7)</b>, <b>R(5, 11)</b> ஆகிய இடங்களில் உள்ளன.',
          questions: [
            {
              q: 'Q1. PQ கோட்டுத்துண்டின் சாய்வைக் காண்க.',
              ans: 'm(PQ) = (7 - 3) ÷ (3 - 1) = 4 ÷ 2 = <span class="cs-ans-box">2</span>',
              teacher: 'சாய்வு = (y₂ - y₁) / (x₂ - x₁). 4-ஐ 2-ஆல் வகுத்தால் சாய்வு 2 கிடைக்கும்.'
            },
            {
              q: 'Q2. QR கோட்டுத்துண்டின் சாய்வைக் காண்க.',
              ans: 'm(QR) = (11 - 7) ÷ (5 - 3) = 4 ÷ 2 = <span class="cs-ans-box">2</span>',
              teacher: 'Q மற்றும் R-க்கும் அதே போல் கணக்கிட்டால் 4 ÷ 2 = 2 வருகிறது.'
            },
            {
              q: 'Q3. மூன்று விளக்குகளும் ஒரே நேர்ச் சாலையில் உள்ளனவா? விளக்குக.',
              ans: '<b>ஆம் (ஒரே நேர்க்கோட்டில்).</b> m(PQ) = m(QR) = <b>2</b> மற்றும் Q பொதுப்புள்ளி.',
              teacher: 'சாய்வுகள் சமமாகவும் Q பொதுப்புள்ளியாகவும் இருப்பதால் மூன்று விளக்குகளும் ஒரே நேர்க்கோட்டில் அமைகின்றன!'
            },
            {
              q: 'Q4. நான்காவது விளக்கு S(7, k) அதே நேர்ச் சாலையில் இருந்தால் k-ஐக் காண்க.',
              ans: '(k - 11) ÷ (7 - 5) = 2 ⇒ k - 11 = 4 ⇒ <span class="cs-ans-box">k = 15</span>',
              teacher: 'சாய்வு 2 மாறாமல் இருக்க x-இல் 2 அலகு நகர்ந்தால் y-இல் 4 அலகு உயரும்: 11 + 4 = 15.'
            }
          ]
        },
        {
          id: 'cs_m5_tm_3',
          num: 3,
          title: 'சக்கர நாற்காலி சாய்வுதளத்தின் (Ramp) சாய்வு',
          concept: 'சாய்வு & சாய்வுக்கோணம் (m = tan θ)',
          mathForm: 'm = உயரம் / கிடைமட்டத் தூரம் = tan θ',
          realLife: 'm = tan θ எனப் படித்தால் ‘இதை நிஜத்தில் யார் பயன்படுத்துகிறார்கள்?’ என்று மாணவர்கள் கேட்பார்கள். சக்கர நாற்காலி சாய்வுதளம், மலைச் சாலைகள், படிக்கட்டுகள் மற்றும் மழைநீர் வடியும் கூரைகளை வடிவமைக்கும் அனைவரும்! சாய்வு அதிகமானால் ஆபத்து; மிகவும் தட்டையானால் தண்ணீர் தேங்கும்! எனவே கட்டட வடிவமைப்பாளர்கள் m = tan θ-ஐத் தினமும் பயன்படுத்துகிறார்கள்.',
          scenario: 'ஒரு பள்ளியில் சாய்வுதளம் 1 <b>A(0, 0)</b>-இலிருந்து <b>B(√3, 1)</b> வரையும், சாய்வுதளம் 2 <b>C(0, 0)</b>-இலிருந்து <b>D(2, 2)</b> வரையும் (மீட்டரில்) அமைக்கப்பட்டுள்ளது.',
          questions: [
            {
              q: 'Q1. சாய்வுதளம் 1-இன் சாய்வு m-ஐக் காண்க (A(0, 0) முதல் B(√3, 1)).',
              ans: 'm = (1 - 0) ÷ (√3 - 0) = <span class="cs-ans-box">1/√3</span>',
              teacher: 'செங்குத்து உயரம் 1 மீ, கிடைமட்டத் தூரம் √3 மீ. எனவே சாய்வு m = 1/√3.'
            },
            {
              q: 'Q2. சாய்வுதளம் 1-இன் சாய்வுக்கோணம் θ-ஐக் காண்க.',
              ans: 'tan θ = 1/√3 ⇒ <span class="cs-ans-box">θ = 30°</span>',
              teacher: 'முக்கோணவியல் அட்டவணையில் tan 30° = 1/√3 என்பதால் சாய்வுக்கோணம் 30°.'
            },
            {
              q: 'Q3. சாய்வுதளம் 2-இன் சாய்வு மற்றும் சாய்வுக்கோணத்தைக் காண்க (C(0, 0) முதல் D(2, 2)).',
              ans: 'm = 2 ÷ 2 = 1; tan θ = 1 ⇒ <span class="cs-ans-box">m = 1, θ = 45°</span>',
              teacher: 'உயரமும் தூரமும் சமமாக இருப்பதால் சாய்வு 1, கோணம் 45° — இது முதல் சாய்வுதளத்தை விடச் செங்குத்தானது!'
            },
            {
              q: 'Q4. சாய்வு m = 0.12 கொண்ட பாதுகாப்பான சக்கர நாற்காலிப் பாதையில் 0.6 மீ உயரத்திற்குத் தேவையான கிடைமட்டத் தூரம் என்ன?',
              ans: 'தூரம் = உயரம் ÷ m = 0.6 ÷ 0.12 = <span class="cs-ans-box">5 மீ</span>',
              teacher: 'பாதுகாப்பிற்காகச் சக்கர நாற்காலிப் பாதைக்குக் குறைந்த சாய்வு 0.12 தேவை. 0.6 ÷ 0.12 = 5 மீட்டர் நீளம் வேண்டும்.'
            }
          ]
        },
        {
          id: 'cs_m5_tm_4',
          num: 4,
          title: 'இணை & செங்குத்து நகரச் சாலைகள்',
          concept: 'இணை (m₁ = m₂) & செங்குத்துக் கோடுகள் (m₁·m₂ = −1)',
          mathForm: 'm₁ = m₂  |  m₁ · m₂ = −1',
          realLife: '2x − y + 4 = 0 மற்றும் x + 2y − 6 = 0 ஆகியவை இணையா அல்லது செங்குத்தா எனக் கேட்டால் ‘ஏன் m = −a/b காண வேண்டும்?’ என்று தோன்றலாம். நகர வரைபடத்தில் இரயில் தண்டவாளங்கள் மோதாமல் இணையாகச் செல்ல m₁ = m₂ என்றும், சாலைச் சந்திப்புகள் சரியான 90° கோணத்தில் அமைய m₁ · m₂ = −1 என்றும் பொறியாளர்களும் CAD மென்பொருட்களும் சரிபார்க்கிறார்கள்!',
          scenario: 'ஒரு நகரத் திட்டத்தில் மூன்று சாலைகளின் சமன்பாடுகள்:<br>• முக்கியச் சாலை: <span class="cs-formula">2x - y + 4 = 0</span><br>• சந்தைச் சாலை: <span class="cs-formula">4x - 2y + 7 = 0</span><br>• மருத்துவமனைச் சாலை: <span class="cs-formula">x + 2y - 6 = 0</span>',
          questions: [
            {
              q: 'Q1. முக்கியச் சாலையின் (2x - y + 4 = 0) சாய்வு m₁-ஐக் காண்க.',
              ans: 'm₁ = -a / b = -2 ÷ (-1) = <span class="cs-ans-box">m₁ = 2</span>',
              teacher: 'ax + by + c = 0 வடிவத்திற்குச் சாய்வு m = -a/b. இங்கே a = 2, b = -1 என்பதால் m₁ = 2.'
            },
            {
              q: 'Q2. சந்தைச் சாலை (4x - 2y + 7 = 0) முக்கியச் சாலைக்கு இணையா எனச் சோதிக்கவும்.',
              ans: 'm₂ = -4 ÷ (-2) = 2 = m₁ ⇒ <span class="cs-ans-box">ஆம், இணை!</span>',
              teacher: 'இரு சாலைகளுக்கும் ஒரே சாய்வு 2 உள்ளதால் அவை ஒன்றுக்கொன்று இணையாக உள்ளன.'
            },
            {
              q: 'Q3. மருத்துவமனைச் சாலை (x + 2y - 6 = 0) முக்கியச் சாலைக்குச் செங்குத்தா?',
              ans: 'm₃ = -1/2; m₁ × m₃ = 2 × (-1/2) = -1 ⇒ <span class="cs-ans-box">ஆம், செங்குத்து (90°)!</span>',
              teacher: 'இரு சாய்வுகளின் பெருக்கற்பலன் 2 × (-1/2) = -1 என்பதால் இரு சாலைகளும் 90° கோணத்தில் வெட்டும்!'
            },
            {
              q: 'Q4. முக்கியச் சாலைக்கு இணையாக (0, 3) வழிச் செல்லும் புதிய சாலையின் சமன்பாட்டை எழுதுக.',
              ans: 'm = 2, y-வெட்டுத்துண்டு c = 3<br><span class="cs-ans-box">y = 2x + 3</span> (அல்லது 2x - y + 3 = 0)',
              teacher: 'அதே சாய்வு m = 2 மற்றும் c = 3-ஐ y = mx + c-இல் பிரதியிட்டாலே உடனடி விடை!'
            }
          ]
        },
        {
          id: 'cs_m5_tm_5',
          num: 5,
          title: 'நீர் தொட்டி நிரம்பும் நேர்க்கோட்டுச் சமன்பாடு',
          concept: 'நேர்க்கோட்டின் சமன்பாடு (y = mx + c)',
          mathForm: 'y = mx + c',
          realLife: '(0, 200) மற்றும் (5, 300) வழியே செல்லும் கோட்டின் சமன்பாடு கேட்டால் ‘இதை நிஜத்தில் எங்கே பயன்படுத்துவது?’ என்று மாணவர்கள் கேட்பார்கள். ஒரு மேல்நிலை நீர் தொட்டி 200 லிட்டருடன் தொடங்கிச் சீராக நிரம்புகிறது! தானியங்கி நீர் மோட்டார்கள், மொபைல் பேட்டரி சார்ஜ் ஆகும் நேரக் கணிப்பு மற்றும் விற்பனைக் கணிப்புக் கருவிகள் அனைத்தும் y = mx + c சமன்பாட்டின் மூலமே முடியும் நேரத்தைக் கணிக்கின்றன!',
          scenario: 'ஒரு மேல்நிலை நீர் தொட்டியில் t = 0 நிமிடத்தில் <b>200 லிட்டர்</b>, 5 நிமிடங்களில் <b>300 லிட்டர்</b>, 10 நிமிடங்களில் <b>400 லிட்டர்</b> நீர் உள்ளது.<br>(x = நேரம் நிமிடங்களில், y = நீர் லிட்டரில்.)',
          table: {
            headers: ['நேரம் x (நிமி)', 'நீர் y (லிட்டர்)'],
            rows: [['0', '200'], ['5', '300'], ['10', '400']]
          },
          questions: [
            {
              q: 'Q1. சாய்வு m (ஒரு நிமிடத்தில் நிரம்பும் நீரின் வீதம்) காண்க.',
              ans: 'm = (300 - 200) ÷ (5 - 0) = 100 ÷ 5 = <span class="cs-ans-box">20 லிட்டர்/நிமி</span>',
              teacher: 'சாய்வு என்பது மாற்ற வீதம்! 5 நிமிடத்தில் 100 லிட்டர் உயர்வதால் நிமிடத்திற்கு 20 லிட்டர் நிரம்புகிறது.'
            },
            {
              q: 'Q2. நீர் மட்டத்திற்கான y = mx + c சமன்பாட்டை எழுதுக.',
              ans: 'm = 20, y-வெட்டுத்துண்டு c = 200<br><span class="cs-ans-box">y = 20x + 200</span>',
              teacher: 'தொடக்க நீர் 200 என்பதால் c = 200; சாய்வு m = 20. எனவே y = 20x + 200.'
            },
            {
              q: 'Q3. 15 நிமிடங்களுக்குப் பிறகு தொட்டியில் எவ்வளவு நீர் இருக்கும்?',
              ans: 'y = 20(15) + 200 = 300 + 200 = <span class="cs-ans-box">500 லிட்டர்</span>',
              teacher: 'x = 15 எனப் பிரதியிட 20 × 15 = 300; அதனுடன் தொடக்க 200 கூட்டினால் 500 லிட்டர்.'
            },
            {
              q: 'Q4. தொட்டியின் கொள்ளளவு 1,000 லிட்டர் எனில் முழுமையாக நிரம்ப எவ்வளவு நேரம் ஆகும்?',
              ans: '20x + 200 = 1000 ⇒ 20x = 800 ⇒ x = 800 ÷ 20 = <span class="cs-ans-box">40 நிமிடங்கள்</span>',
              teacher: 'இன்னும் 800 லிட்டர் நிரம்ப வேண்டும். நிமிடத்திற்கு 20 லிட்டர் எனில் 800 ÷ 20 = 40 நிமிடங்கள்!'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. விளையாட்டு மைதானம்', concept: 'முக்கோணத்தின் பரப்பளவு' },
        { caseName: '2. தெரு விளக்குகள்', concept: 'நேர்க்கோட்டிலமையும் புள்ளிகள் & சாய்வு' },
        { caseName: '3. சக்கர நாற்காலிப் பாதை', concept: 'சாய்வு & கோணம் (m = tan θ)' },
        { caseName: '4. நகரச் சாலைகள்', concept: 'இணை & செங்குத்துக் கோடுகள்' },
        { caseName: '5. நீர் தொட்டி நிரம்புதல்', concept: 'நேர்க்கோடு (y = mx + c)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 6 — TRIGONOMETRY (ENGLISH MEDIUM)
       ----------------------------------------------------------------------- */
    math_em_u6: {
      lang: 'en-IN',
      isEm: true,
      title: 'Trigonometry — 5 Case Studies',
      subtitle: 'Chapter 6 • Think First + Real-Life Use! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      revTitle: 'Chapter 6 – Case Study Revision',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m6_em_1',
          num: 1,
          title: 'Measuring a Mobile Tower Height',
          concept: 'Angle of Elevation',
          mathForm: 'tan θ = Opposite / Adjacent',
          realLife: 'Suppose a textbook sum says: tan 60° = h / 30, find h. Students often ask: ‘Why memorize sin, cos, tan values?’ Look at a real-time problem: an engineer needs the height of a huge mobile tower or hill without risking a climb! Standing 30 m away and measuring the upward angle (60°), tan 60° = h / 30 reveals the exact height safely from the ground!',
          scenario: 'A student stands <b>30 m</b> away from the foot of a vertical mobile tower and looks at the top at an <b>angle of elevation of 60°</b>. (Use <b>√3 = 1.732</b>; ignore eye height.)',
          questions: [
            {
              q: 'Q1. Which trigonometric ratio connects tower height (Opposite) and ground distance (Adjacent)?',
              ans: '<span class="cs-ans-box">tan θ = Height / Distance</span>',
              teacher: 'Opposite side divided by Adjacent side is always tangent (tan θ). We do not need the hypotenuse to find height here!'
            },
            {
              q: 'Q2. Find the exact height of the tower (in terms of √3).',
              ans: 'tan 60° = h / 30 ⇒ √3 = h / 30 ⇒ <span class="cs-ans-box">h = 30√3 m</span>',
              teacher: 'Remember tan 60° = √3. Multiply both sides by 30 to get the exact height 30√3 metres.'
            },
            {
              q: 'Q3. Estimate the height in metres using √3 = 1.732.',
              ans: 'h = 30 × 1.732 = <span class="cs-ans-box">51.96 m</span>',
              teacher: 'Multiply 1.732 by 3 to get 5.196, then shift the decimal point one place right (× 10) to get 51.96 metres.'
            },
            {
              q: 'Q4. Find the direct line-of-sight distance (hypotenuse L) from the student to the tower top.',
              ans: 'cos 60° = 30 / L ⇒ 1/2 = 30 / L ⇒ <span class="cs-ans-box">L = 60 m</span>',
              teacher: 'Cosine links Adjacent (30 m) and Hypotenuse (L). Since cos 60° is 1/2, cross-multiply to get L = 60 metres.'
            }
          ]
        },
        {
          id: 'cs_m6_em_2',
          num: 2,
          title: 'Lighthouse & Approaching Fishing Boat',
          concept: 'Angle of Depression',
          mathForm: 'tan θ = h / d  (Alt. Interior ∠)',
          realLife: 'Suppose a textbook sum talks about an angle of depression from the top of a building. Students ask: ‘How does looking down help in real life?’ Look at a real-time problem: a lighthouse keeper spots a fishing boat first at 30°, then closer at 45°! Coast guards, air-traffic controllers, and drone cameras use angles of depression to track how far away boats and aircraft are — and how fast they are moving!',
          scenario: 'From the top of a <b>60 m tall lighthouse</b>, a keeper spots a fishing boat at an angle of depression of <b>30°</b>.<br>After a few minutes, the boat sails closer and the angle becomes <b>45°</b>. (Use <b>√3 = 1.732</b>.)',
          questions: [
            {
              q: 'Q1. Why does the angle of depression from the top equal the angle of elevation from the boat?',
              ans: 'The top horizontal line and sea level are <b>parallel</b>.<br><span class="cs-ans-box">Equal Alternate Interior Angles</span>',
              teacher: 'Remember the Z-angle rule! Parallel horizontal lines turn the downward depression angle directly into the upward elevation angle inside the right triangle.'
            },
            {
              q: 'Q2. Find the boat’s distance d₁ when the angle is 30°.',
              ans: 'tan 30° = 60 / d₁ ⇒ 1/√3 = 60 / d₁ ⇒ d₁ = 60√3 ≈ <span class="cs-ans-box">103.92 m</span>',
              teacher: 'Cross-multiply to get d₁ = 60√3. Multiply 60 by 1.732 to get 103.92 metres from the lighthouse.'
            },
            {
              q: 'Q3. Find the boat’s distance d₂ when the angle becomes 45°.',
              ans: 'tan 45° = 60 / d₂ ⇒ 1 = 60 / d₂ ⇒ <span class="cs-ans-box">d₂ = 60 m</span>',
              teacher: 'Easy favourite: tan 45° is always 1! Whenever the angle is 45°, horizontal distance equals vertical height — 60 metres.'
            },
            {
              q: 'Q4. How far did the boat sail toward the lighthouse?',
              ans: 'Distance = d₁ - d₂ = 60(√3 - 1) ≈ 60 × 0.732 = <span class="cs-ans-box">43.92 m</span>',
              teacher: 'Subtract the closer distance 60 m from the starting distance 103.92 m to get 43.92 metres travelled.'
            }
          ]
        },
        {
          id: 'cs_m6_em_3',
          num: 3,
          title: 'Kite String Length & Wind Lift',
          concept: 'Sine & Cosine Ratios',
          mathForm: 'sin θ = h / L  |  cos θ = d / L',
          realLife: 'Suppose a textbook sum says: sin 30° = 50 / L, find L. Students wonder: ‘Who actually uses sin and cos outside class?’ Engineers building cable cars, zip-lines, bridge suspension cables, and playground slides use sine and cosine every day to buy the exact length of steel rope needed before lifting anything into the air!',
          scenario: 'Ravi flies a kite at a vertical height of <b>50 m</b>. The straight tight string makes an angle of <b>30°</b> with the ground. (Use <b>√3 = 1.732</b>.)',
          questions: [
            {
              q: 'Q1. Which ratio connects vertical height (50 m, Opposite) and string length (L, Hypotenuse)?',
              ans: '<span class="cs-ans-box">sin θ = Opposite / Hypotenuse</span>',
              teacher: 'Height is opposite the 30° angle, and the kite string is the slanted hypotenuse — so sine (sin θ) is the exact match!'
            },
            {
              q: 'Q2. Find the length of the kite string L at 30°.',
              ans: 'sin 30° = 50 / L ⇒ 1/2 = 50 / L ⇒ <span class="cs-ans-box">L = 100 m</span>',
              teacher: 'Because sin 30° equals 1/2, the hypotenuse is always double the opposite side: 2 × 50 = 100 metres of string.'
            },
            {
              q: 'Q3. With the same 100 m string, if wind lifts the angle to 60°, find the new height.',
              ans: 'h = 100 × sin 60° = 100 × (√3/2) = 50√3 ≈ <span class="cs-ans-box">86.6 m</span>',
              teacher: 'Half of 100 is 50, times √3 (1.732) equals 86.6 metres — a steeper angle lifts the kite much higher!'
            },
            {
              q: 'Q4. At 30°, how far horizontally is the spot directly below the kite from Ravi?',
              ans: 'd = 100 × cos 30° = 100 × (√3/2) = 50√3 ≈ <span class="cs-ans-box">86.6 m</span>',
              teacher: 'Cosine connects the flat ground distance (Adjacent) with the string (Hypotenuse). Notice cos 30° equals sin 60°!'
            }
          ]
        },
        {
          id: 'cs_m6_em_4',
          num: 4,
          title: 'Two Students Viewing a Street Tower',
          concept: 'Comparison of Angles (30° vs 45°)',
          mathForm: 'tan 30° = 1/√3  |  tan 45° = 1',
          realLife: 'Suppose a textbook sum places two observers on opposite sides of a tower at 45° and 30°. Students ask: ‘Why solve two triangles in one sum?’ Look at a real-time problem: stadium floodlight crews, cricket camera operators, and film directors view a stage or tower from opposite sides to find the exact gap between stands and set bright lights with zero blind spots!',
          scenario: 'A <b>20 m tall street tower</b> stands between two students on opposite sides.<br><b>Anu</b> sees the top at <b>45°</b>, and <b>Bala</b> sees the top at <b>30°</b>. (Use <b>√3 = 1.732</b>.)',
          questions: [
            {
              q: 'Q1. Find Anu’s distance d₁ from the base of the tower (angle 45°).',
              ans: 'tan 45° = 20 / d₁ ⇒ 1 = 20 / d₁ ⇒ <span class="cs-ans-box">d₁ = 20 m</span>',
              teacher: 'At 45 degrees, height equals horizontal distance immediately: d₁ = 20 metres.'
            },
            {
              q: 'Q2. Find Bala’s distance d₂ from the base of the tower (angle 30°).',
              ans: 'tan 30° = 20 / d₂ ⇒ d₂ = 20√3 ≈ <span class="cs-ans-box">34.64 m</span>',
              teacher: 'Since tan 30° = 1/√3, cross-multiply to get 20 × 1.732 = 34.64 metres.'
            },
            {
              q: 'Q3. Find the total distance between Anu and Bala.',
              ans: 'd₁ + d₂ = 20 + 34.64 = <span class="cs-ans-box">54.64 m</span>',
              teacher: 'Because Anu and Bala stand on OPPOSITE sides of the tower, we ADD their distances: 20 + 34.64 = 54.64 metres!'
            },
            {
              q: 'Q4. Who stands closer to the tower — Anu (45°) or Bala (30°)? State the rule.',
              ans: '<span class="cs-ans-box">Anu (20 m &lt; 34.64 m)</span><br>Rule: <b>Larger angle of elevation = closer to the object!</b>',
              teacher: 'Think of sitting in a movie hall: the closer you sit to the screen, the higher you must tilt your head up!'
            }
          ]
        },
        {
          id: 'cs_m6_em_5',
          num: 5,
          title: 'Solar Panel Tilt & Trig Identities',
          concept: 'Pythagorean Identity (sin²θ + cos²θ = 1)',
          mathForm: 'sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ',
          realLife: 'Suppose a textbook sum says: Given sin θ = 3/5, find cos θ and verify 1 + tan²θ = sec²θ. Students ask: ‘Why prove identities with sin² and cos²?’ Look at a real-time problem: a rooftop solar panel tilted at sin θ = 3/5! Solar installers, electrical engineers, and game-physics coders use trig identities to split slanted panels, ramps, and forces into exact horizontal base and vertical height instantly!',
          scenario: 'An engineer tilts a rooftop solar panel at angle <b>θ</b> where <span class="cs-formula">sin θ = 3/5</span> (height-to-slant ratio is 3 : 5).',
          questions: [
            {
              q: 'Q1. Find cos θ using sin²θ + cos²θ = 1.',
              ans: 'cos²θ = 1 - (3/5)² = 1 - 9/25 = 16/25<br><span class="cs-ans-box">cos θ = 4/5</span>',
              teacher: 'Subtract 9/25 from 1 (which is 25/25) to get 16/25. Take the positive square root (acute angle) to get 4/5.'
            },
            {
              q: 'Q2. Find tan θ using tan θ = sin θ / cos θ.',
              ans: 'tan θ = (3/5) ÷ (4/5) = <span class="cs-ans-box">3/4</span>',
              teacher: 'The denominator 5 cancels out on top and bottom, leaving 3 over 4.'
            },
            {
              q: 'Q3. Verify 1 + tan²θ = sec²θ using your values.',
              ans: 'LHS = 1 + (3/4)² = 1 + 9/16 = 25/16<br>sec θ = 1/cos θ = 5/4 ⇒ RHS = (5/4)² = 25/16<br><span class="cs-ans-box">LHS = RHS (Verified!)</span>',
              teacher: 'Both sides equal 25/16! Trig identities always hold true for every acute angle θ.'
            },
            {
              q: 'Q4. If the solar panel slant length is 2.5 m, find its raised height and horizontal base.',
              ans: 'Height = 2.5 × (3/5) = <span class="cs-ans-box">1.5 m</span><br>Base = 2.5 × (4/5) = <span class="cs-ans-box">2.0 m</span>',
              teacher: 'Multiply the slant length 2.5 m by sin θ (3/5) for height and by cos θ (4/5) for base. Check: 1.5² + 2.0² = 2.25 + 4 = 6.25 = 2.5²!'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. Mobile Tower', concept: 'Angle of Elevation (tan θ)' },
        { caseName: '2. Lighthouse & Boat', concept: 'Angle of Depression' },
        { caseName: '3. Kite String', concept: 'Sine & Cosine Ratios' },
        { caseName: '4. Two Observers', concept: 'Comparing 30° vs 45°' },
        { caseName: '5. Solar Panel Tilt', concept: 'Trig Identities (sin²θ + cos²θ = 1)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 6 — முக்கோணவியல் (TAMIL MEDIUM — IDENTICAL VALUES!)
       ----------------------------------------------------------------------- */
    math_tm_u6: {
      lang: 'ta-IN',
      isEm: false,
      title: 'முக்கோணவியல் — 5 சூழ்நிலை வினாக்கள் (Case Studies)',
      subtitle: 'பாடம் 6 • முதலில் நீங்களே யோசித்துப் பாருங்கள் + நிஜ வாழ்க்கைப் பயன்பாடு! விடைகள் மறைக்கப்பட்டுள்ளன.',
      revTitle: 'பாடம் 6 – சூழ்நிலை வினாக்கள் திருப்புதல்',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m6_tm_1',
          num: 1,
          title: 'செல்போன் கோபுர உயரத்தை அளத்தல் (Mobile Tower)',
          concept: 'ஏற்றக்கோணம் (Angle of Elevation)',
          mathForm: 'tan θ = எதிர்பக்கம் / அடுத்துள்ள பக்கம்',
          realLife: 'பாடப்புத்தகத்தில் tan 60° = h / 30 எனப் பார்த்தால் ‘ஏன் sin, cos, tan மதிப்புகளைக் கற்க வேண்டும்?’ எனத் தோன்றும். ஒரு உயரமான செல்போன் கோபுரத்தின் மேல் ஏறாமலேயே அதன் உயரத்தை எப்படி அறிவது? 30 மீ தூரத்தில் நின்று 60° கோணத்தைப் பார்த்தால் tan 60° = h / 30 மூலம் தரையிலிருந்தே பாதுகாப்பாக உயரத்தைக் காணலாம்!',
          scenario: 'ஒரு மாணவன் செங்குத்தான செல்போன் கோபுர அடியிலிருந்து <b>30 மீ</b> தொலைவில் நின்று, அதன் உச்சியை <b>60° ஏற்றக்கோணத்தில்</b> பார்க்கிறான். (<b>√3 = 1.732</b> கொள்க.)',
          questions: [
            {
              q: 'Q1. உயரம் (எதிர்பக்கம்) மற்றும் தூரத்தை (அடுத்துள்ள பக்கம்) இணைக்கும் விகிதம் எது?',
              ans: '<span class="cs-ans-box">tan θ = உயரம் / தொலைவு</span>',
              teacher: 'எதிர்பக்கம் / அடுத்துள்ள பக்கம் எப்போதும் tan θ ஆகும்!'
            },
            {
              q: 'Q2. கோபுரத்தின் துல்லியமான உயரத்தை √3 வடிவில் காண்க.',
              ans: 'tan 60° = h / 30 ⇒ √3 = h / 30 ⇒ <span class="cs-ans-box">h = 30√3 மீ</span>',
              teacher: 'tan 60° = √3 என்பதைப் பிரதியிட்டு 30-ஆல் பெருக்கினால் 30√3 மீட்டர் கிடைக்கும்.'
            },
            {
              q: 'Q3. √3 = 1.732 பயன்படுத்தி உயரத்தை மீட்டரில் கணக்கிடுக.',
              ans: 'h = 30 × 1.732 = <span class="cs-ans-box">51.96 மீ</span>',
              teacher: '3 × 1.732 = 5.196; அதை 10-ஆல் பெருக்கினால் 51.96 மீட்டர்.'
            },
            {
              q: 'Q4. மாணவனிடமிருந்து கோபுர உச்சிக்கு உள்ள நேரடி பார்வைத் தொலைவை (கர்ணம் L) காண்க.',
              ans: 'cos 60° = 30 / L ⇒ 1/2 = 30 / L ⇒ <span class="cs-ans-box">L = 60 மீ</span>',
              teacher: 'cos 60° = 1/2. குறுக்குப் பெருக்கல் செய்தால் L = 60 மீட்டர்.'
            }
          ]
        },
        {
          id: 'cs_m6_tm_2',
          num: 2,
          title: 'கலங்கரை விளக்கமும் நெருங்கும் படகும்',
          concept: 'இறக்கக்கோணம் (Angle of Depression)',
          mathForm: 'tan θ = h / d  (ஒன்றுவிட்ட கோணங்கள்)',
          realLife: 'பாடப்புத்தகத்தில் இறக்கக்கோணம் பற்றிப் படித்தால் ‘கீழே பார்ப்பதால் நிஜத்தில் என்ன பயன்?’ என்று தோன்றும். ஒரு கலங்கரை விளக்கக் காவலர் மீன்பிடிப் படகை 30° கோணத்திலும் பிறகு 45° கோணத்திலும் பார்க்கிறார்! கடலோரக் காவல் படையினர், விமானக் கட்டுப்பாட்டாளர்கள் மற்றும் ட்ரோன் கேமராக்கள் படகு/விமானத்தின் தூரத்தையும் வேகத்தையும் இறக்கக்கோணம் மூலமே கணிக்கிறார்கள்!',
          scenario: '<b>60 மீ உயரக் கலங்கரை விளக்கத்தின்</b> உச்சியிலிருந்து ஒரு படகு <b>30° இறக்கக்கோணத்தில்</b> தெரிகிறது.<br>சற்று நேரத்தில் படகு நெருங்கி இறக்கக்கோணம் <b>45°</b> ஆகிறது. (<b>√3 = 1.732</b>.)',
          questions: [
            {
              q: 'Q1. உச்சியிலுள்ள இறக்கக்கோணம் ஏன் படகிலிருந்து பார்க்கும் ஏற்றக்கோணத்திற்குச் சமம்?',
              ans: 'மேல் கிடைமட்டக் கோடும் கடல் மட்டமும் <b>இணைகோடுகள்</b>.<br><span class="cs-ans-box">ஒன்றுவிட்ட உட்கோணங்கள் சமம்</span>',
              teacher: 'இரு இணைகோடுகளை ஒரு குறுக்குவெட்டி வெட்டும் போது ஒன்றுவிட்ட கோணங்கள் (Z-கோணம்) சமமாக இருக்கும்!'
            },
            {
              q: 'Q2. 30° கோணத்தில் படகின் தூரம் d₁-ஐக் காண்க.',
              ans: 'tan 30° = 60 / d₁ ⇒ 1/√3 = 60 / d₁ ⇒ d₁ = 60√3 ≈ <span class="cs-ans-box">103.92 மீ</span>',
              teacher: '60 × 1.732 = 103.92 மீட்டர் தொலைவு.'
            },
            {
              q: 'Q3. 45° கோணத்தில் படகின் தூரம் d₂-ஐக் காண்க.',
              ans: 'tan 45° = 60 / d₂ ⇒ 1 = 60 / d₂ ⇒ <span class="cs-ans-box">d₂ = 60 மீ</span>',
              teacher: 'tan 45° = 1 என்பதால் கிடைமட்டத் தூரமும் உயரத்திற்குச் சமமான 60 மீட்டர்!'
            },
            {
              q: 'Q4. படகு கலங்கரை விளக்கத்தை நோக்கி எவ்வளவு தூரம் நகர்ந்தது?',
              ans: 'தூரம் = d₁ - d₂ = 60(√3 - 1) ≈ 60 × 0.732 = <span class="cs-ans-box">43.92 மீ</span>',
              teacher: 'முந்தைய தூரம் 103.92 மீ-லிருந்து 60 மீ-ஐக் கழித்தால் 43.92 மீட்டர் நகர்ந்துள்ளது.'
            }
          ]
        },
        {
          id: 'cs_m6_tm_3',
          num: 3,
          title: 'பட்டத்தின் நூல் நீளம் & காற்றின் உயர்வு',
          concept: 'சைன் & கொசைன் விகிதங்கள்',
          mathForm: 'sin θ = h / L  |  cos θ = d / L',
          realLife: 'sin 30° = 50 / L எனப் படித்தால் ‘sin, cos நிஜத்தில் எங்கே உதவும்?’ என்று தோன்றலாம். கேபிள் கார், ஜிப்-லைன் (zip-line), தொங்கு பாலக் கம்பிகள் மற்றும் சறுக்குப் பலகைகளை அமைக்கும் பொறியாளர்கள், சரியான கம்பி/நூல் நீளத்தைத் துல்லியமாக வாங்க sin, cos விகிதங்களையே பயன்படுத்துகிறார்கள்!',
          scenario: 'ரவி விடும் பட்டம் தரையிலிருந்து <b>50 மீ</b> செங்குத்து உயரத்தில் பறக்கிறது. நேராக இறுக்கமாக உள்ள நூல் தரையுடன் <b>30°</b> கோணத்தை உருவாக்குகிறது. (<b>√3 = 1.732</b>.)',
          questions: [
            {
              q: 'Q1. உயரம் (50 மீ, எதிர்பக்கம்) மற்றும் நூல் நீளத்தை (L, கர்ணம்) இணைக்கும் விகிதம் எது?',
              ans: '<span class="cs-ans-box">sin θ = எதிர்பக்கம் / கர்ணம்</span>',
              teacher: 'எதிர்பக்கத்தையும் கர்ணத்தையும் இணைப்பது sin θ ஆகும்!'
            },
            {
              q: 'Q2. 30° கோணத்தில் பட்ட நூலின் நீளம் L-ஐக் காண்க.',
              ans: 'sin 30° = 50 / L ⇒ 1/2 = 50 / L ⇒ <span class="cs-ans-box">L = 100 மீ</span>',
              teacher: 'sin 30° = 1/2 என்பதால் கர்ணம் எதிர்பக்கத்தின் இருமடங்கு: 2 × 50 = 100 மீட்டர்.'
            },
            {
              q: 'Q3. அதே 100 மீ நூலுடன் காற்று கோணத்தை 60°-ஆக உயர்த்தினால் புதிய உயரம் என்ன?',
              ans: 'h = 100 × sin 60° = 100 × (√3/2) = 50√3 ≈ <span class="cs-ans-box">86.6 மீ</span>',
              teacher: '50 × 1.732 = 86.6 மீட்டர்! கோணம் அதிகரிக்கும்போது பட்டம் இன்னும் உயரமாகச் செல்லும்.'
            },
            {
              q: 'Q4. 30° கோணத்தில் பட்டத்திற்கு நேர் கீழே உள்ள புள்ளி ரவியிலிருந்து எவ்வளவு கிடைமட்டத் தொலைவில் உள்ளது?',
              ans: 'd = 100 × cos 30° = 100 × (√3/2) = 50√3 ≈ <span class="cs-ans-box">86.6 மீ</span>',
              teacher: 'கிடைமட்டத் தூரத்திற்கு cos θ பயன்படுத்தவும். cos 30° = sin 60° = √3/2!'
            }
          ]
        },
        {
          id: 'cs_m6_tm_4',
          num: 4,
          title: 'இரு மாணவர்களும் தெருக் கோபுரமும்',
          concept: 'கோணங்களின் ஒப்பீடு (30° vs 45°)',
          mathForm: 'tan 30° = 1/√3  |  tan 45° = 1',
          realLife: 'ஒரு கோபுரத்தின் இரு பக்கங்களிலும் இருவர் 45°, 30° கோணத்தில் நின்றால் ‘இதை ஏன் கற்க வேண்டும்?’ எனத் தோன்றலாம். விளையாட்டு மைதான மின்விளக்குகள், கிரிக்கெட் கேமராக்கள் மற்றும் திரைப்படப் படப்பிடிப்புக் குழுக்கள் இரு புறமிருந்தும் பார்க்கும் கோணத்தைக் கொண்டு இடைவெளியைக் கணக்கிட்டுத் துல்லியமான இடத்தில் விளக்குகளை அமைக்கிறார்கள்!',
          scenario: '<b>20 மீ உயரக் கோபுரத்தின்</b> இரு எதிரெதிர் பக்கங்களில் இரு மாணவர்கள் நிற்கின்றனர்.<br><b>அனு</b> உச்சியை <b>45°</b> கோணத்திலும், <b>பாலா</b> <b>30°</b> கோணத்திலும் பார்க்கின்றனர். (<b>√3 = 1.732</b>.)',
          questions: [
            {
              q: 'Q1. கோபுர அடியிலிருந்து அனுவின் தூரம் d₁-ஐக் காண்க (45°).',
              ans: 'tan 45° = 20 / d₁ ⇒ 1 = 20 / d₁ ⇒ <span class="cs-ans-box">d₁ = 20 மீ</span>',
              teacher: '45° கோணத்தில் தூரமும் உயரமும் சமம்: d₁ = 20 மீட்டர்.'
            },
            {
              q: 'Q2. கோபுர அடியிலிருந்து பாலாவின் தூரம் d₂-ஐக் காண்க (30°).',
              ans: 'tan 30° = 20 / d₂ ⇒ d₂ = 20√3 ≈ <span class="cs-ans-box">34.64 மீ</span>',
              teacher: '20 × 1.732 = 34.64 மீட்டர் தொலைவில் பாலா நிற்கிறார்.'
            },
            {
              q: 'Q3. அனு மற்றும் பாலா இருவருக்கும் இடைப்பட்ட மொத்தத் தூரம் என்ன?',
              ans: 'd₁ + d₂ = 20 + 34.64 = <span class="cs-ans-box">54.64 மீ</span>',
              teacher: 'எதிரெதிர் பக்கங்களில் நிற்பதால் இரு தூரங்களையும் கூட்ட வேண்டும்: 20 + 34.64 = 54.64 மீ.'
            },
            {
              q: 'Q4. கோபுரத்திற்கு அருகில் நிற்பவர் யார் — அனுவா (45°), பாலாவா (30°)? விதியைக் கூறுக.',
              ans: '<span class="cs-ans-box">அனு (20 மீ &lt; 34.64 மீ)</span><br>விதி: <b>அதிக ஏற்றக்கோணம் = பொருளுக்கு மிக அருகில்!</b>',
              teacher: 'திரையரங்கில் திரைக்கு அருகில் அமர்ந்தால் தலையை இன்னும் உயரமாகத் தூக்கிப் பார்க்க வேண்டும் — அதே விதிதான்!'
            }
          ]
        },
        {
          id: 'cs_m6_tm_5',
          num: 5,
          title: 'சூரிய மின் தகடு (Solar Panel) சாய்வும் முற்றொருமைகளும்',
          concept: 'பிதாகரஸ் முற்றொருமை (sin²θ + cos²θ = 1)',
          mathForm: 'sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ',
          realLife: 'sin θ = 3/5 எனக் கொடுத்து cos θ, 1 + tan²θ = sec²θ நிறுவச் சொன்னால் ‘இந்த முற்றொருமைகளால் என்ன பயன்?’ என்று மாணவர்கள் கேட்பார்கள். கூரையில் சாய்வாகப் பொருத்தும் சூரிய மின் தகடுகள், மின் பொறியியல் AC சுற்றுகள் மற்றும் கேம் இயற்பியல் நிரல்களில், சாய்வான அளவைக் கிடைமட்ட அடிப்பக்கமாகவும் செங்குத்து உயரமாகவும் உடனடியாகப் பிரிக்க இம்முற்றொருமைகள் பயன்படுகின்றன!',
          scenario: 'ஒரு பொறியாளர் கூரைச் சூரிய மின் தகட்டை <span class="cs-formula">sin θ = 3/5</span> என்ற சாய்வுக் கோணத்தில் பொருத்துகிறார்.',
          questions: [
            {
              q: 'Q1. sin²θ + cos²θ = 1 பயன்படுத்தி cos θ-ஐக் காண்க.',
              ans: 'cos²θ = 1 - (3/5)² = 1 - 9/25 = 16/25<br><span class="cs-ans-box">cos θ = 4/5</span>',
              teacher: '1 - 9/25 = 16/25. வர்க்கமூலம் எடுத்தால் cos θ = 4/5.'
            },
            {
              q: 'Q2. tan θ = sin θ / cos θ மதிப்பைக் காண்க.',
              ans: 'tan θ = (3/5) ÷ (4/5) = <span class="cs-ans-box">3/4</span>',
              teacher: 'பகுதி 5 நீக்கப்பட்டு tan θ = 3/4 எனக் கிடைக்கும்.'
            },
            {
              q: 'Q3. உங்கள் மதிப்புகளைக் கொண்டு 1 + tan²θ = sec²θ என்பதைச் சரிபார்க்கவும்.',
              ans: 'LHS = 1 + (3/4)² = 1 + 9/16 = 25/16<br>sec θ = 1/cos θ = 5/4 ⇒ RHS = (5/4)² = 25/16<br><span class="cs-ans-box">LHS = RHS (சரிபார்க்கப்பட்டது!)</span>',
              teacher: 'இரு பக்கமும் 25/16 எனச் சமமாக வருகிறது!'
            },
            {
              q: 'Q4. தகட்டின் சாய்வு நீளம் 2.5 மீ எனில் அதன் செங்குத்து உயரமும் அடிப்பக்க நீளமும் என்ன?',
              ans: 'உயரம் = 2.5 × (3/5) = <span class="cs-ans-box">1.5 மீ</span><br>அடிப்பக்கம் = 2.5 × (4/5) = <span class="cs-ans-box">2.0 மீ</span>',
              teacher: 'சரிபார்ப்பு: 1.5² + 2.0² = 2.25 + 4 = 6.25 = 2.5²!'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. செல்போன் கோபுரம்', concept: 'ஏற்றக்கோணம் (tan θ)' },
        { caseName: '2. கலங்கரை விளக்கம்', concept: 'இறக்கக்கோணம்' },
        { caseName: '3. பட்ட நூல் நீளம்', concept: 'சைன் & கொசைன்' },
        { caseName: '4. இரு மாணவர்கள்', concept: '30° vs 45° ஒப்பீடு' },
        { caseName: '5. சூரிய மின் தகடு', concept: 'முற்றொருமை (sin²θ + cos²θ = 1)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 7 — MENSURATION (ENGLISH MEDIUM)
       ----------------------------------------------------------------------- */
    math_em_u7: {
      lang: 'en-IN',
      isEm: true,
      title: 'Mensuration — 5 Case Studies',
      subtitle: 'Chapter 7 • Think First + Real-Life Use! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      revTitle: 'Chapter 7 – Case Study Revision',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m7_em_1',
          num: 1,
          title: 'School Cylindrical Water Tank',
          concept: 'Cylinder (CSA & Volume)',
          mathForm: 'CSA = 2πrh  |  V = πr²h',
          realLife: 'Suppose a textbook sum says: A cylinder has r = 0.7 m, h = 2 m, find CSA and Volume. Students often ask: ‘Why memorize 2πrh and πr²h?’ Look at a real-time problem: every school, home, and apartment has cylindrical water tanks! Tank makers use πr²h to print exact litre capacity (like ‘3,000 L’) on the label, and painters use 2πrh to charge the right painting cost for the outer wall!',
          scenario: 'A school installs a cylindrical water tank with radius <b>r = 0.7 m</b> and height <b>h = 2 m</b>. (Take <b>π = 22/7</b>.)',
          questions: [
            {
              q: 'Q1. Find the curved surface area (outer wall) of the tank.',
              ans: 'CSA = 2πrh = 2 × <span class="cs-frac"><span>22</span><span>7</span></span> × 0.7 × 2 = <span class="cs-ans-box">8.8 m²</span>',
              teacher: 'Cancel 0.7 with 7 to get 0.1! Then 2 × 22 × 0.1 × 2 gives 8.8 square metres.'
            },
            {
              q: 'Q2. Find the cost of painting the curved outer wall at ₹50 per m².',
              ans: 'Cost = 8.8 × 50 = <span class="cs-ans-box">₹440</span>',
              teacher: 'Multiply the curved surface area 8.8 by the paint rate 50 rupees per square metre to get 440 rupees.'
            },
            {
              q: 'Q3. Find the volume of the tank in cubic metres (m³).',
              ans: 'V = πr²h = <span class="cs-frac"><span>22</span><span>7</span></span> × 0.7 × 0.7 × 2 = <span class="cs-ans-box">3.08 m³</span>',
              teacher: 'Cancel one 0.7 with 7 to get 0.1. Then 22 × 0.1 × 0.7 × 2 equals 3.08 cubic metres.'
            },
            {
              q: 'Q4. How many litres of water can this tank hold? (1 m³ = 1,000 litres)',
              ans: 'Capacity = 3.08 × 1,000 = <span class="cs-ans-box">3,080 litres</span>',
              teacher: 'One cubic metre holds exactly 1,000 litres! Shift the decimal point three places right to get 3,080 litres.'
            }
          ]
        },
        {
          id: 'cs_m7_em_2',
          num: 2,
          title: 'Science Fair Conical Hats',
          concept: 'Right Circular Cone (l, CSA & Volume)',
          mathForm: 'l = √(r² + h²)  |  CSA = πrl  |  V = (1/3)πr²h',
          realLife: 'Suppose a textbook sum gives r = 7 cm, h = 24 cm and asks for slant height l and CSA. Students wonder: ‘Why do we need a special slant height l?’ Because when you flatten a party hat, ice-cream cone, funnel, or circus tent to cut the paper or cloth, the sloping edge IS the slant height l — not the straight height h! Factories use πrl to cut exact sheet sizes with zero waste.',
          scenario: 'Students make conical cardboard hats for a science fair. Each hat has base radius <b>r = 7 cm</b> and vertical height <b>h = 24 cm</b>. (Take <b>π = 22/7</b>.)',
          questions: [
            {
              q: 'Q1. Find the slant height l of one conical hat.',
              ans: 'l = √(r² + h²) = √(7² + 24²) = √(49 + 576) = √625 = <span class="cs-ans-box">25 cm</span>',
              teacher: 'Remember the famous Pythagorean triple 7, 24, 25! The slant height is 25 centimetres.'
            },
            {
              q: 'Q2. Find the coloured paper needed for 1 hat (CSA, open bottom).',
              ans: 'CSA = πrl = <span class="cs-frac"><span>22</span><span>7</span></span> × 7 × 25 = <span class="cs-ans-box">550 cm²</span>',
              teacher: 'The 7 cancels neatly with 7! Just multiply 22 times 25 to get 550 square centimetres.'
            },
            {
              q: 'Q3. How much paper is needed to make 10 identical hats?',
              ans: '10 × 550 = <span class="cs-ans-box">5,500 cm²</span>',
              teacher: 'Multiply the paper for one hat (550 cm²) by 10 to get 5,500 square centimetres.'
            },
            {
              q: 'Q4. Find the air volume inside 1 conical hat.',
              ans: 'V = <span class="cs-frac"><span>1</span><span>3</span></span> × <span class="cs-frac"><span>22</span><span>7</span></span> × 7 × 7 × 24 = 22 × 7 × 8 = <span class="cs-ans-box">1,232 cm³</span>',
              teacher: 'Cancel 7 with 7, and divide 24 by 3 to get 8! Now multiply 22 × 7 × 8 = 1,232 cubic centimetres.'
            }
          ]
        },
        {
          id: 'cs_m7_em_3',
          num: 3,
          title: 'Household Plastic Bucket (Frustum)',
          concept: 'Frustum of a Cone',
          mathForm: 'V = (1/3)πh(R² + r² + Rr)',
          realLife: 'Suppose a textbook sum gives a scary frustum formula with R, r, and h! Students ask: ‘Does a frustum even exist in real life?’ Look in your bathroom or tea shop! Every bucket, flower pot, paper coffee cup, tumbler, and lampshade is a frustum (a cone with its tip cut off). Manufacturers use this exact formula to stamp ‘20 L’ on buckets and cut the right plastic sheet!',
          scenario: 'A plastic bucket is shaped like a frustum of a cone with top radius <b>R = 21 cm</b>, bottom radius <b>r = 14 cm</b>, and height <b>h = 24 cm</b>. (Take <b>π = 22/7</b>.)',
          questions: [
            {
              q: 'Q1. Find the slant height l of the bucket.',
              ans: 'l = √[h² + (R - r)²] = √[24² + (21 - 14)²]<br>= √(576 + 49) = √625 = <span class="cs-ans-box">25 cm</span>',
              teacher: 'First subtract R - r = 21 - 14 = 7. Again we see the 7, 24, 25 right triangle! So slant height l = 25 cm.'
            },
            {
              q: 'Q2. Find the outer curved surface area (CSA) of the bucket.',
              ans: 'CSA = π(R + r)l = <span class="cs-frac"><span>22</span><span>7</span></span> × (21 + 14) × 25 = 22 × 5 × 25 = <span class="cs-ans-box">2,750 cm²</span>',
              teacher: 'Add 21 + 14 = 35. Cancel 35 ÷ 7 = 5! Then 22 × 5 × 25 gives 2,750 square centimetres.'
            },
            {
              q: 'Q3. Find the total plastic sheet needed (open top, closed bottom circle).',
              ans: 'Base = πr² = <span class="cs-frac"><span>22</span><span>7</span></span> × 14 × 14 = 616 cm²<br>Total = 2,750 + 616 = <span class="cs-ans-box">3,366 cm²</span>',
              teacher: 'A real bucket has an open top and a closed flat bottom, so add only ONE circle area (πr² = 616 cm²) to the CSA (2,750 cm²).'
            },
            {
              q: 'Q4. Find the bucket’s volume in cm³ and litres (1,000 cm³ = 1 L).',
              ans: 'V = <span class="cs-frac"><span>1</span><span>3</span></span> × <span class="cs-frac"><span>22</span><span>7</span></span> × 24 × (441 + 196 + 294)<br>= 22 × 8 × 133 = <span class="cs-ans-box">23,408 cm³ = 23.408 litres</span>',
              teacher: 'Sum inside brackets: 441 + 196 + 294 = 931. Divide 931 by 7 to get 133, and 24 by 3 to get 8. Multiply 22 × 8 × 133 = 23,408 cm³, about 23.4 litres!'
            }
          ]
        },
        {
          id: 'cs_m7_em_4',
          num: 4,
          title: 'Melting a Metal Sphere into Ball Bearings',
          concept: 'Conversion & Conservation of Volume',
          mathForm: 'n = Big Volume ÷ Small Volume = R³ / r³',
          realLife: 'Suppose a textbook sum says: A sphere of radius R = 8 cm is melted into small spheres of r = 2 cm; find n. Students ask: ‘Why do textbook sums keep melting spheres?’ Because real workshops DO this every day! Goldsmiths melt old bangles into new rings, foundries melt scrap steel into bearings, and candle makers melt wax blocks into small diyas — conserving volume tells them exact counts BEFORE melting!',
          scenario: 'A workshop melts a solid metal sphere of radius <b>R = 8 cm</b> and recasts it into small ball bearings each of radius <b>r = 2 cm</b> (zero wastage).',
          questions: [
            {
              q: 'Q1. Why is the total volume equal before and after melting?',
              ans: 'Melting only changes the <b>shape and size</b>, not the <b>amount of metal</b>.<br><span class="cs-ans-box">Conservation of Volume</span>',
              teacher: 'Same metal means same total volume! Only surface area changes when one big solid is split into many smaller pieces.'
            },
            {
              q: 'Q2. Find the number of small ball bearings made.',
              ans: 'n = <span class="cs-frac"><span>(4/3)πR³</span><span>(4/3)πr³</span></span> = <span class="cs-frac"><span>8³</span><span>2³</span></span> = <span class="cs-frac"><span>512</span><span>8</span></span> = <span class="cs-ans-box">64 ball bearings</span>',
              teacher: 'Notice (4/3)π cancels completely! Simply divide R³ by r³ (or compute (8/2)³ = 4³ = 64).'
            },
            {
              q: 'Q3. Compare the surface area of the big sphere with 1 small sphere (in terms of π).',
              ans: 'Big SA = 4π(8²) = 256π cm²; Small SA = 4π(2²) = 16π cm²<br><span class="cs-ans-box">Ratio = 256π : 16π = 16 : 1</span>',
              teacher: 'Surface area depends on radius squared (r²). Since R is 4 times r, surface area of one big sphere is 4² = 16 times one small sphere.'
            },
            {
              q: 'Q4. Find the total surface area of all 64 small spheres together (in terms of π).',
              ans: '64 × 16π = <span class="cs-ans-box">1,024π cm²</span> (4 times the original!)',
              teacher: 'Look at that surprise: volume stayed equal, yet total surface area multiplied by 4 (from 256π to 1,024π)! That is why crushed ice melts faster and finely chopped food cooks faster.'
            }
          ]
        },
        {
          id: 'cs_m7_em_5',
          num: 5,
          title: 'Grain Silo — Cylinder + Hemisphere Dome',
          concept: 'Combined Solids',
          mathForm: 'V = πr²h + (2/3)πr³',
          realLife: 'Suppose a textbook sum joins a cylinder and a hemisphere and asks for total surface area and volume. Students wonder: ‘Why join two shapes together?’ Look around factories, farms, and petrol stations! Grain silos, milk tankers, medicine capsules, fuel tanks, and even gulab jamuns combine simple 3D shapes — splitting them back into cylinder + hemisphere lets engineers design and price them accurately!',
          scenario: 'A grain storage silo consists of a cylinder of radius <b>r = 2.1 m</b> and height <b>h = 5 m</b>, topped with a hemispherical dome of the same radius <b>2.1 m</b>. (Take <b>π = 22/7</b>.)',
          questions: [
            {
              q: 'Q1. Find the total height of the silo including the dome.',
              ans: 'Total height = h + r = 5 + 2.1 = <span class="cs-ans-box">7.1 m</span>',
              teacher: 'A hemisphere’s height is simply its radius r = 2.1 m! Add it to the cylinder height 5 m to get 7.1 metres.'
            },
            {
              q: 'Q2. Find the outer curved surface area to be painted (cylinder wall + dome).',
              ans: 'Cylinder CSA = 2 × (22/7) × 2.1 × 5 = 66 m²<br>Dome CSA = 2 × (22/7) × 2.1 × 2.1 = 27.72 m²<br><span class="cs-ans-box">Total = 66 + 27.72 = 93.72 m²</span>',
              teacher: 'Never add the hidden circle where the cylinder meets the dome! Only add outer cylinder CSA (66 m²) and outer dome CSA (27.72 m²).'
            },
            {
              q: 'Q3. Find the volume of the cylinder and the hemisphere separately.',
              ans: 'Cylinder V = (22/7) × 2.1² × 5 = <span class="cs-ans-box">69.3 m³</span><br>Dome V = (2/3)(22/7) × 2.1³ = <span class="cs-ans-box">19.404 m³</span>',
              teacher: 'For the dome, cancel 2.1 with 7 (giving 0.3) and divide 0.3 by 3 (giving 0.1)! Then 2 × 22 × 0.1 × 4.41 = 19.404 m³.'
            },
            {
              q: 'Q4. Find the total storage volume of the silo.',
              ans: '69.3 + 19.404 = <span class="cs-ans-box">88.704 m³</span>',
              teacher: 'Simply add the two separate volumes together: 69.3 + 19.404 = 88.704 cubic metres.'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. School Water Tank', concept: 'Cylinder (CSA & Volume)' },
        { caseName: '2. Conical Party Hats', concept: 'Cone (l, CSA & Volume)' },
        { caseName: '3. Plastic Bucket', concept: 'Frustum of a Cone' },
        { caseName: '4. Ball Bearings', concept: 'Melting / Volume Conservation' },
        { caseName: '5. Grain Silo', concept: 'Combined Solids (Cyl + Hemi)' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 7 — அளவியல் (TAMIL MEDIUM — IDENTICAL VALUES!)
       ----------------------------------------------------------------------- */
    math_tm_u7: {
      lang: 'ta-IN',
      isEm: false,
      title: 'அளவியல் — 5 சூழ்நிலை வினாக்கள் (Case Studies)',
      subtitle: 'பாடம் 7 • முதலில் நீங்களே யோசித்துப் பாருங்கள் + நிஜ வாழ்க்கைப் பயன்பாடு! விடைகள் மறைக்கப்பட்டுள்ளன.',
      revTitle: 'பாடம் 7 – சூழ்நிலை வினாக்கள் திருப்புதல்',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m7_tm_1',
          num: 1,
          title: 'பள்ளியின் உருளை நீர் தொட்டி (Cylinder)',
          concept: 'உருளை (வளைபரப்பு & கனஅளவு)',
          mathForm: 'CSA = 2πrh  |  V = πr²h',
          realLife: 'பாடப்புத்தகத்தில் 2πrh, πr²h எனப் பார்த்தால் ‘ஏன் இவற்றை மனப்பாடம் செய்ய வேண்டும்?’ என்று தோன்றலாம். ஒவ்வொரு பள்ளி மற்றும் வீட்டிலும் உருளை நீர் தொட்டிகள் உள்ளன! தொட்டியில் ‘3,000 L’ எனக் கொள்ளளவை அச்சிடத் தொழிற்சாலைகள் πr²h-ஐயும், வெளிச் சுவருக்குப் பெயிண்ட் செலவைக் கணக்கிட 2πrh-ஐயும் பயன்படுத்துகின்றன!',
          scenario: 'ஒரு பள்ளியில் ஆரம் <b>r = 0.7 மீ</b> மற்றும் உயரம் <b>h = 2 மீ</b> கொண்ட உருளை நீர் தொட்டி நிறுவப்படுகிறது. (<b>π = 22/7</b>.)',
          questions: [
            {
              q: 'Q1. தொட்டியின் வெளி வளைபரப்பைக் (CSA) காண்க.',
              ans: 'CSA = 2πrh = 2 × <span class="cs-frac"><span>22</span><span>7</span></span> × 0.7 × 2 = <span class="cs-ans-box">8.8 மீ²</span>',
              teacher: '0.7-ஐ 7-ஆல் வகுத்தால் 0.1! 2 × 22 × 0.1 × 2 = 8.8 சதுர மீட்டர்.'
            },
            {
              q: 'Q2. 1 மீ²-க்கு ₹50 வீதம் வெளி வளைபரப்பிற்குப் பெயிண்ட் அடிக்க ஆகும் செலவு என்ன?',
              ans: 'செலவு = 8.8 × 50 = <span class="cs-ans-box">₹440</span>',
              teacher: '8.8 × 50 = 440 ரூபாய் செலவாகும்.'
            },
            {
              q: 'Q3. தொட்டியின் கனஅளவைக் கன மீட்டரில் (மீ³) காண்க.',
              ans: 'V = πr²h = <span class="cs-frac"><span>22</span><span>7</span></span> × 0.7 × 0.7 × 2 = <span class="cs-ans-box">3.08 மீ³</span>',
              teacher: '22 × 0.1 × 0.7 × 2 = 3.08 கன மீட்டர்.'
            },
            {
              q: 'Q4. இதில் எத்தனை லிட்டர் நீர் கொள்ளும்? (1 மீ³ = 1,000 லிட்டர்)',
              ans: 'கொள்ளளவு = 3.08 × 1,000 = <span class="cs-ans-box">3,080 லிட்டர்</span>',
              teacher: '1 கன மீட்டர் = 1,000 லிட்டர் என்பதால் 3.08 × 1,000 = 3,080 லிட்டர் நீர் கொள்ளும்.'
            }
          ]
        },
        {
          id: 'cs_m7_tm_2',
          num: 2,
          title: 'அறிவியல் கண்காட்சிக் கூம்புத் தொப்பிகள்',
          concept: 'நேர்வட்டக் கூம்பு (l, CSA & கனஅளவு)',
          mathForm: 'l = √(r² + h²)  |  CSA = πrl  |  V = (1/3)πr²h',
          realLife: 'r = 7 செ.மீ, h = 24 செ.மீ எனக் கொடுத்து சாய்வுயரம் l மற்றும் வளைபரப்பு கேட்டால் ‘ஏன் l வேண்டும்?’ என்று தோன்றலாம். பிறந்தநாள் தொப்பி, ஐஸ்கிரீம் கூம்பு, புனல் அல்லது சர்க்கஸ் கூடாரத்திற்கு அட்டை/துணி வெட்டும்போது சாய்வான நீளம் l-தான் தேவைப்படுகிறது! பொருள் வீணாகாமல் வெட்டத் தொழிற்சாலைகள் πrl-ஐப் பயன்படுத்துகின்றன.',
          scenario: 'மாணவர்கள் அறிவியல் கண்காட்சிக்குக் கூம்பு வடிவத் தொப்பிகள் செய்கின்றனர். ஒவ்வொன்றின் ஆரம் <b>r = 7 செ.மீ</b>, உயரம் <b>h = 24 செ.மீ</b>. (<b>π = 22/7</b>.)',
          questions: [
            {
              q: 'Q1. ஒரு கூம்புத் தொப்பியின் சாய்வுயரம் l-ஐக் காண்க.',
              ans: 'l = √(r² + h²) = √(7² + 24²) = √(49 + 576) = √625 = <span class="cs-ans-box">25 செ.மீ</span>',
              teacher: '7, 24, 25 ஒரு பிரபல பிதாகரஸ் தொகுதி! சாய்வுயரம் 25 செ.மீ.'
            },
            {
              q: 'Q2. ஒரு தொப்பிக்குத் தேவையான வண்ணக் காகிதத்தின் பரப்பளவை (CSA) காண்க.',
              ans: 'CSA = πrl = <span class="cs-frac"><span>22</span><span>7</span></span> × 7 × 25 = <span class="cs-ans-box">550 செ.மீ²</span>',
              teacher: '7 மற்றும் 7 நீங்கிவிடும்; 22 × 25 = 550 சதுர செ.மீ.'
            },
            {
              q: 'Q3. இதுபோன்ற 10 தொப்பிகள் செய்ய எவ்வளவு காகிதம் தேவைப்படும்?',
              ans: '10 × 550 = <span class="cs-ans-box">5,500 செ.மீ²</span>',
              teacher: '550 × 10 = 5,500 சதுர செ.மீ காகிதம் தேவை.'
            },
            {
              q: 'Q4. ஒரு தொப்பியின் உள்ளே உள்ள காற்றின் கனஅளவைக் காண்க.',
              ans: 'V = <span class="cs-frac"><span>1</span><span>3</span></span> × <span class="cs-frac"><span>22</span><span>7</span></span> × 7 × 7 × 24 = 22 × 7 × 8 = <span class="cs-ans-box">1,232 செ.மீ³</span>',
              teacher: '24 ÷ 3 = 8; 22 × 7 × 8 = 1,232 கன செ.மீ.'
            }
          ]
        },
        {
          id: 'cs_m7_tm_3',
          num: 3,
          title: 'வீட்டுப் பிளாஸ்டிக் வாளி (இடைக்கண்டம்)',
          concept: 'கூம்பின் இடைக்கண்டம் (Frustum)',
          mathForm: 'V = (1/3)πh(R² + r² + Rr)',
          realLife: 'இடைக்கண்டத்தின் பெரிய சூத்திரத்தைப் பார்த்து மாணவர்கள் பயப்படுவதுண்டு: ‘இது நிஜ வாழ்க்கையில் எங்கே இருக்கிறது?’ உங்கள் குளியலறை அல்லது தேநீர் கடையில் பாருங்கள்! வாளி, பூந்தொட்டி, காகிதக் காபி கோப்பை, டம்ளர் அனைத்தும் இடைக்கண்டம் வடிவமே! வாளியில் ‘20 L’ கொள்ளளவை அச்சிடவும் பிளாஸ்டிக் தாளின் அளவைக் காணவும் நிறுவனங்கள் இச்சூத்திரத்தையே பயன்படுத்துகின்றன!',
          scenario: 'ஒரு பிளாஸ்டிக் வாளியின் மேல் ஆரம் <b>R = 21 செ.மீ</b>, அடி ஆரம் <b>r = 14 செ.மீ</b>, உயரம் <b>h = 24 செ.மீ</b>. (<b>π = 22/7</b>.)',
          questions: [
            {
              q: 'Q1. வாளியின் சாய்வுயரம் l-ஐக் காண்க.',
              ans: 'l = √[h² + (R - r)²] = √[24² + (21 - 14)²]<br>= √(576 + 49) = √625 = <span class="cs-ans-box">25 செ.மீ</span>',
              teacher: 'R - r = 21 - 14 = 7. எனவே √(24² + 7²) = 25 செ.மீ.'
            },
            {
              q: 'Q2. வாளியின் வெளி வளைபரப்பைக் (CSA) காண்க.',
              ans: 'CSA = π(R + r)l = <span class="cs-frac"><span>22</span><span>7</span></span> × (21 + 14) × 25 = 22 × 5 × 25 = <span class="cs-ans-box">2,750 செ.மீ²</span>',
              teacher: '21 + 14 = 35; 35 ÷ 7 = 5. 22 × 5 × 25 = 2,750 சதுர செ.மீ.'
            },
            {
              q: 'Q3. வாளி செய்யத் தேவையான மொத்தப் பிளாஸ்டிக் தாள் பரப்பளவைக் காண்க (மேல் திறந்தது, அடி மூடியது).',
              ans: 'அடிப்பகுதி = πr² = <span class="cs-frac"><span>22</span><span>7</span></span> × 14 × 14 = 616 செ.மீ²<br>மொத்தம் = 2,750 + 616 = <span class="cs-ans-box">3,366 செ.மீ²</span>',
              teacher: 'வாளியின் மேற்புறம் திறந்திருப்பதால் அடி வட்டப் பரப்பு 616 செ.மீ²-ஐ மட்டும் கூட்ட வேண்டும்.'
            },
            {
              q: 'Q4. வாளியின் கனஅளவை செ.மீ³ மற்றும் லிட்டரில் காண்க (1,000 செ.மீ³ = 1 L).',
              ans: 'V = <span class="cs-frac"><span>1</span><span>3</span></span> × <span class="cs-frac"><span>22</span><span>7</span></span> × 24 × (441 + 196 + 294)<br>= 22 × 8 × 133 = <span class="cs-ans-box">23,408 செ.மீ³ = 23.408 லிட்டர்</span>',
              teacher: 'அடைப்புக்குறிக்குள் 931 வரும்; 931 ÷ 7 = 133; 24 ÷ 3 = 8. 22 × 8 × 133 = 23,408 செ.மீ³ (சுமார் 23.4 லிட்டர்).'
            }
          ]
        },
        {
          id: 'cs_m7_tm_4',
          num: 4,
          title: 'உலோகக் கோளத்தை உருக்கிச் சிறிய குண்டுகள் செய்தல்',
          concept: 'உருமாற்றம் & கனஅளவு மாறாத்தன்மை',
          mathForm: 'n = பெரிய கனஅளவு ÷ சிறிய கனஅளவு = R³ / r³',
          realLife: '‘பாடப்புத்தகத்தில் ஏன் எப்போதும் கோளங்களை உருக்கி மாற்றுகிறார்கள்?’ என மாணவர்கள் கேட்பார்கள். நிஜப் பட்டறைகளில் இது தினமும் நடக்கிறது! பொற்கொல்லர்கள் பழைய நகைகளை உருக்கிப் புதிய மோதிரங்கள் செய்கிறார்கள்; தொழிற்சாலைகள் உலோகத்தைப் பால்பேரிங்காக மாற்றுகின்றன; மெழுகுவர்த்தி செய்வோர் மெழுகை உருக்கிக் கோப்பை விளக்குகள் செய்கிறார்கள் — எத்தனை உருப்படிகள் வரும் என்பதை முன்கூட்டியே காண இக்கணக்கு உதவுகிறது!',
          scenario: 'ஆரம் <b>R = 8 செ.மீ</b> கொண்ட திண்ம உலோகக் கோளம் உருக்கப்பட்டு, ஆரம் <b>r = 2 செ.மீ</b> கொண்ட சிறிய கோளக் குண்டுகளாக (ball bearings) வார்க்கப்படுகிறது.',
          questions: [
            {
              q: 'Q1. உருக்கி வார்ப்பதற்கு முன்னும் பின்னும் மொத்தக் கனஅளவு ஏன் சமமாக உள்ளது?',
              ans: 'உருகுவதால் <b>வடிவம்</b> மட்டுமே மாறும்; <b>உலோகத்தின் அளவு</b> மாறாது.<br><span class="cs-ans-box">கனஅளவு மாறாத்தன்மை</span>',
              teacher: 'ஒரே உலோகம் என்பதால் மொத்தக் கனஅளவு மாறாது; ஆனால் சிறிய துண்டுகளாகும் போது புறப்பரப்பு அதிகரிக்கும்.'
            },
            {
              q: 'Q2. உருவாகும் சிறிய கோளக் குண்டுகளின் எண்ணிக்கையைக் காண்க.',
              ans: 'n = <span class="cs-frac"><span>(4/3)πR³</span><span>(4/3)πr³</span></span> = <span class="cs-frac"><span>8³</span><span>2³</span></span> = <span class="cs-frac"><span>512</span><span>8</span></span> = <span class="cs-ans-box">64 குண்டுகள்</span>',
              teacher: '(4/3)π நீங்கிவிடும்! 512 ÷ 8 = 64 (அல்லது (8/2)³ = 4³ = 64).'
            },
            {
              q: 'Q3. பெரிய கோளம் மற்றும் 1 சிறிய கோளத்தின் புறப்பரப்பை π வடிவில் ஒப்பிடுக.',
              ans: 'பெரியது = 4π(8²) = 256π செ.மீ²; சிறியது = 4π(2²) = 16π செ.மீ²<br><span class="cs-ans-box">விகிதம் = 256π : 16π = 16 : 1</span>',
              teacher: 'புறப்பரப்பு ஆரத்தின் வர்க்கத்தைப் பொறுத்தது. ஆரம் 4 மடங்கு என்பதால் புறப்பரப்பு 4² = 16 மடங்கு.'
            },
            {
              q: 'Q4. 64 சிறிய குண்டுகளின் மொத்தப் புறப்பரப்பை π வடிவில் காண்க.',
              ans: '64 × 16π = <span class="cs-ans-box">1,024π செ.மீ²</span> (முன்பை விட 4 மடங்கு!)',
              teacher: 'ஆச்சரியம்: கனஅளவு மாறவில்லை; ஆனால் மொத்தப் புறப்பரப்பு 256π-லிருந்து 1,024π-ஆக 4 மடங்கு உயர்ந்துள்ளது! இதனால்தான் பொடித்த ஐஸ் விரைவில் உருகுகிறது.'
            }
          ]
        },
        {
          id: 'cs_m7_tm_5',
          num: 5,
          title: 'தானியக் கிடங்கு (உருளை + அரைக்கோளக் கூரை)',
          concept: 'இணைந்த திண்மங்கள் (Combined Solids)',
          mathForm: 'V = πr²h + (2/3)πr³',
          realLife: 'இரு வடிவங்களைச் சேர்த்துக் கணக்கு கேட்டால் ‘இதனால் என்ன பயன்?’ என மாணவர்கள் யோசிப்பார்கள். தானியக் கிடங்குகள் (silos), பெட்ரோல் டேங்கர்கள், மாத்திரை காப்ஸ்யூல்கள் மற்றும் குலாப் ஜாமூன் வரை நிஜ வாழ்க்கைப் பொருட்கள் பலவும் உருளை + அரைக்கோளம் போன்ற இணைந்த வடிவங்களே! அவற்றைத் தனித்தனியாகப் பிரித்துக் கணக்கிட்டுத்தான் பொறியாளர்கள் வடிவமைக்கிறார்கள்!',
          scenario: 'ஒரு தானியக் கிடங்கு ஆரம் <b>r = 2.1 மீ</b>, உயரம் <b>h = 5 மீ</b> கொண்ட உருளையும், அதன் மேல் அதே <b>2.1 மீ</b> ஆரமுள்ள அரைக்கோளக் கூரையும் இணைந்தது ஆகும். (<b>π = 22/7</b>.)',
          questions: [
            {
              q: 'Q1. கூரை உட்படக் கிடங்கின் மொத்த உயரத்தைக் காண்க.',
              ans: 'மொத்த உயரம் = h + r = 5 + 2.1 = <span class="cs-ans-box">7.1 மீ</span>',
              teacher: 'அரைக்கோளக் கூரையின் உயரம் அதன் ஆரம் 2.1 மீ தான்! 5 + 2.1 = 7.1 மீட்டர்.'
            },
            {
              q: 'Q2. வண்ணம் பூச வேண்டிய வெளி வளைபரப்பைக் காண்க (உருளை + கூரை).',
              ans: 'உருளை CSA = 2 × (22/7) × 2.1 × 5 = 66 மீ²<br>கூரை CSA = 2 × (22/7) × 2.1 × 2.1 = 27.72 மீ²<br><span class="cs-ans-box">மொத்தம் = 66 + 27.72 = 93.72 மீ²</span>',
              teacher: 'உள்ளே மறையும் வட்டத்தைக் கூட்டக் கூடாது; வெளிப்புற வளைபரப்புகளை மட்டும் கூட்ட 93.72 மீ².'
            },
            {
              q: 'Q3. உருளை மற்றும் அரைக்கோளத்தின் கனஅளவுகளைத் தனித்தனியாகக் காண்க.',
              ans: 'உருளை V = (22/7) × 2.1² × 5 = <span class="cs-ans-box">69.3 மீ³</span><br>கூரை V = (2/3)(22/7) × 2.1³ = <span class="cs-ans-box">19.404 மீ³</span>',
              teacher: '2.1 ÷ 7 = 0.3; 0.3 ÷ 3 = 0.1. எனவே கூரை கனஅளவு 2 × 22 × 0.1 × 4.41 = 19.404 மீ³.'
            },
            {
              q: 'Q4. கிடங்கின் மொத்தக் கொள்ளளவைக் காண்க.',
              ans: '69.3 + 19.404 = <span class="cs-ans-box">88.704 மீ³</span>',
              teacher: 'இரு கனஅளவுகளையும் கூட்டினால் 88.704 கன மீட்டர்.'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. பள்ளி நீர் தொட்டி', concept: 'உருளை (வளைபரப்பு & கனஅளவு)' },
        { caseName: '2. கூம்புத் தொப்பிகள்', concept: 'கூம்பு (l, CSA & கனஅளவு)' },
        { caseName: '3. பிளாஸ்டிக் வாளி', concept: 'இடைக்கண்டம் (Frustum)' },
        { caseName: '4. கோளக் குண்டுகள்', concept: 'உருமாற்றம் / கனஅளவு மாறாமை' },
        { caseName: '5. தானியக் கிடங்கு', concept: 'இணைந்த திண்மங்கள்' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 8 — STATISTICS AND PROBABILITY (ENGLISH MEDIUM)
       ----------------------------------------------------------------------- */
    math_em_u8: {
      lang: 'en-IN',
      isEm: true,
      title: 'Statistics and Probability — 5 Case Studies',
      subtitle: 'Chapter 8 • Think First + Real-Life Use! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      revTitle: 'Chapter 8 – Case Study Revision',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m8_em_1',
          num: 1,
          title: 'Weekly Daily Rainfall Record',
          concept: 'Range & Coefficient of Range',
          mathForm: 'R = L − S  |  Coeff = (L − S) / (L + S)',
          realLife: 'Suppose a textbook sum gives a list of numbers and asks for Range and Coefficient of Range. Students wonder: ‘Why subtract smallest from largest?’ Look at a real-time problem: a weather station checks daily rainfall across a week! Meteorologists, doctors tracking blood-pressure swings, and shopkeepers watching daily sales use Range to spot immediately how steady or extreme the week really was!',
          scenario: 'A school weather station records daily rainfall (in mm) for 7 days:<br><span class="cs-formula">10, 25, 22, 40, 12, 30, 15</span>',
          questions: [
            {
              q: 'Q1. Identify L (largest), S (smallest), and calculate the Range R.',
              ans: 'L = 40 mm, S = 10 mm<br>R = 40 - 10 = <span class="cs-ans-box">30 mm</span>',
              teacher: 'Always scan carefully for the biggest and smallest values first! Here L is 40 and S is 10, so Range is 40 minus 10 equals 30 millimetres.'
            },
            {
              q: 'Q2. Find the Coefficient of Range.',
              ans: 'Coeff = <span class="cs-frac"><span>L - S</span><span>L + S</span></span> = <span class="cs-frac"><span>40 - 10</span><span>40 + 10</span></span> = <span class="cs-frac"><span>30</span><span>50</span></span> = <span class="cs-ans-box">0.6</span>',
              teacher: 'Divide difference (30) by sum (50). Simplify 3/5 to get 0.6 — a unitless number useful for comparing different weeks or cities.'
            },
            {
              q: 'Q3. Find the mean daily rainfall for the week.',
              ans: 'Sum = 10 + 25 + 22 + 40 + 12 + 30 + 15 = 154<br>Mean = 154 ÷ 7 = <span class="cs-ans-box">22 mm</span>',
              teacher: 'Add all 7 values to get 154, then divide by 7 days to get an exact average of 22 millimetres per day.'
            },
            {
              q: 'Q4. If one sudden storm day records 50 mm (new L = 50), what is the new Range?',
              ans: 'New R = 50 - 10 = <span class="cs-ans-box">40 mm</span>',
              teacher: 'Just one extreme storm day jumped the Range from 30 mm to 40 mm! That teaches us why scientists also use Standard Deviation (not only Range).'
            }
          ]
        },
        {
          id: 'cs_m8_em_2',
          num: 2,
          title: 'Picking the Most Consistent Batsman',
          concept: 'Standard Deviation (σ) & C.V.',
          mathForm: 'σ = √(Σd² / n)  |  C.V. = (σ / x̄) × 100%',
          realLife: 'Suppose a textbook sum calculates σ and C.V. = (σ / x̄) × 100%. Many students ask: ‘Why go through this big table when we already have Average?’ Look at Arjun and Karthik — BOTH average 50 runs! Yet Arjun scores steadily (44–56) while Karthik swings wildly (20–80)! Cricket selectors, factory quality teams, and investors use SD and C.V. to pick steady, reliable performers instead of trusting average alone!',
          scenario: 'Two school cricketers compare their last 5 innings scores:<br>• <b>Arjun:</b> 44, 48, 50, 52, 56<br>• <b>Karthik:</b> 20, 40, 50, 60, 80 (given σ = 20 runs)',
          table: {
            headers: ['Player', 'Mean (x̄)', 'Std. Deviation (σ)', 'C.V.'],
            rows: [['Arjun', '50', 'Find in Q2', 'Find in Q3'], ['Karthik', '50', '20', 'Find in Q3']]
          },
          questions: [
            {
              q: 'Q1. Verify the mean score x̄ of both Arjun and Karthik.',
              ans: 'Arjun: (44+48+50+52+56) ÷ 5 = 250 ÷ 5 = 50<br>Karthik: (20+40+50+60+80) ÷ 5 = 250 ÷ 5 = <span class="cs-ans-box">50 runs (both!)</span>',
              teacher: 'Both batsmen add up to 250 runs in 5 matches, so BOTH have the exact same average of 50! Averages alone cannot separate them.'
            },
            {
              q: 'Q2. Find Arjun’s Variance (σ²) and Standard Deviation (σ).',
              ans: 'd = -6, -2, 0, 2, 6 ⇒ Σd² = 36 + 4 + 0 + 4 + 36 = 80<br>σ² = 80 ÷ 5 = 16 ⇒ <span class="cs-ans-box">σ = √16 = 4 runs</span>',
              teacher: 'Subtract mean 50 from each score to get d, square every d (making all positive), add to get 80, divide by 5 to get Variance 16, and take square root to get σ = 4!'
            },
            {
              q: 'Q3. Calculate C.V. = (σ / x̄) × 100% for both players.',
              ans: 'Arjun: (4 ÷ 50) × 100% = <span class="cs-ans-box">8%</span><br>Karthik: (20 ÷ 50) × 100% = <span class="cs-ans-box">40%</span>',
              teacher: 'Divide σ by mean 50 and multiply by 100. Arjun’s variation is only 8%, while Karthik’s swings wildly at 40%!'
            },
            {
              q: 'Q4. Whom should the captain pick for a high-pressure final match? Why?',
              ans: '<span class="cs-ans-box">Arjun</span> — <b>Smaller C.V. (8% &lt; 40%)</b> means more consistent and reliable.',
              teacher: 'In Statistics, LOWER C.V. always wins for consistency! Arjun is far more dependable when the team needs a steady score.'
            }
          ]
        },
        {
          id: 'cs_m8_em_3',
          num: 3,
          title: 'Coloured Marbles in a Lucky-Draw Bag',
          concept: 'Classical & Complementary Probability',
          mathForm: 'P(A) = n(A) / n(S)  |  P(A′) = 1 − P(A)',
          realLife: 'Suppose a textbook sum picks coloured balls out of a bag and asks for P(Red) and P(Not Red). Students ask: ‘Why study marbles in a bag?’ Because the exact same math checks fairness in lucky draws, measures chances of rain (‘30% chance today’), tests whether a new medicine works, and estimates defective items in a factory box of 1,000 parts!',
          scenario: 'A school charity lucky-draw bag contains <b>5 Red</b>, <b>3 Blue</b>, and <b>2 Green</b> identical marbles. One marble is drawn at random.',
          questions: [
            {
              q: 'Q1. Find n(S) (total marbles) and P(Red).',
              ans: 'n(S) = 5 + 3 + 2 = 10<br>P(Red) = 5/10 = <span class="cs-ans-box">1/2 (or 0.5)</span>',
              teacher: 'Total outcomes n(S) is 10 marbles. Favourable red marbles are 5, so 5 divided by 10 simplifies to 1/2.'
            },
            {
              q: 'Q2. Find P(Blue) and P(Green).',
              ans: 'P(Blue) = <span class="cs-ans-box">3/10</span> &nbsp;•&nbsp; P(Green) = 2/10 = <span class="cs-ans-box">1/5</span>',
              teacher: 'Keep simplifying fractions to lowest terms: 3/10 stays 3/10, and 2/10 simplifies to 1/5.'
            },
            {
              q: 'Q3. Find P(Not Red) using the complementary rule P(A′) = 1 - P(A).',
              ans: 'P(Not Red) = 1 - 1/2 = <span class="cs-ans-box">1/2</span>',
              teacher: 'Check: Blue + Green = 3 + 2 = 5 marbles out of 10 = 1/2! The shortcut 1 - P(Red) saves time when there are many colours.'
            },
            {
              q: 'Q4. What is P(Yellow marble)? What is such an event called?',
              ans: 'P(Yellow) = 0/10 = <span class="cs-ans-box">0 (Impossible Event)</span>',
              teacher: 'Since there are zero yellow marbles inside the bag, the event can never happen — its probability is strictly 0.'
            }
          ]
        },
        {
          id: 'cs_m8_em_4',
          num: 4,
          title: 'School Survey: Cricket, Football & Both',
          concept: 'Addition Theorem of Probability',
          mathForm: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
          realLife: 'Suppose a textbook sum says: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Students ask: ‘Why subtract P(A ∩ B)?’ Look at our class survey of 40 students! If you add 24 Cricket players + 16 Football players = 40, you accidentally counted the 8 students who play BOTH games TWICE! Banks, hospitals, and shopping apps use this theorem daily so they never double-count people belonging to two groups (like UPI and Card users)!',
          scenario: 'In a class of <b>40 students</b>, <b>24</b> play Cricket (<b>A</b>), <b>16</b> play Football (<b>B</b>), and <b>8</b> play <b>BOTH</b> Cricket and Football (<b>A ∩ B</b>). One student is picked at random.',
          questions: [
            {
              q: 'Q1. Write P(A), P(B), and P(A ∩ B) in lowest form.',
              ans: 'P(A) = 24/40 = <span class="cs-ans-box">3/5</span>, P(B) = 16/40 = <span class="cs-ans-box">2/5</span>, P(A ∩ B) = 8/40 = <span class="cs-ans-box">1/5</span>',
              teacher: 'Divide each count by the class total 40, then reduce each fraction by dividing top and bottom by 8.'
            },
            {
              q: 'Q2. Find P(Cricket OR Football), i.e. P(A ∪ B).',
              ans: 'P(A ∪ B) = 3/5 + 2/5 - 1/5 = <span class="cs-ans-box">4/5</span> (32 out of 40 students)',
              teacher: 'Subtract 1/5 once so the 8 dual-sport students are counted only once! That gives 32 students out of 40, or 4/5.'
            },
            {
              q: 'Q3. Find the probability that the student plays NEITHER game.',
              ans: 'P(Neither) = 1 - P(A ∪ B) = 1 - 4/5 = <span class="cs-ans-box">1/5</span> (8 students)',
              teacher: 'Out of 40 students, 32 play at least one sport, leaving 40 - 32 = 8 students who play neither: 8/40 = 1/5.'
            },
            {
              q: 'Q4. Find the probability that the student plays ONLY Cricket.',
              ans: 'Cricket only = 24 - 8 = 16 students<br>P(Cricket only) = 16/40 = <span class="cs-ans-box">2/5</span>',
              teacher: 'Remove the 8 students who also play Football from the 24 Cricket players to get 16 Cricket-only players: 16/40 = 2/5.'
            }
          ]
        },
        {
          id: 'cs_m8_em_5',
          num: 5,
          title: 'Maths Fest Board Game with Two Dice',
          concept: 'Two-Dice Sample Space & Mutually Exclusive Events',
          mathForm: 'n(S) = 6 × 6 = 36  |  P(A ∪ B) = P(A) + P(B)',
          realLife: 'Suppose a textbook sum rolls two dice and lists 36 pairs! Students wonder: ‘Who rolls two dice to study Maths?’ Game designers balance Ludo, Monopoly, and video-game rewards using exact probabilities; insurance companies price risks fairly; and cyber-security teams calculate the chance of guessing a PIN or password using the same outcome-counting rules!',
          scenario: 'In a school maths fest game, a player rolls <b>two fair 6-sided dice</b> together.',
          questions: [
            {
              q: 'Q1. What is the total number of outcomes n(S)?',
              ans: 'n(S) = 6 × 6 = <span class="cs-ans-box">36 outcomes</span>',
              teacher: 'Each of the 6 faces on Die 1 pairs with all 6 faces on Die 2, giving 6 × 6 = 36 equally likely pairs.'
            },
            {
              q: 'Q2. Find the probability of rolling a doublet (same number on both dice).',
              ans: 'Doublets = {(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)} (6 pairs)<br>P(Doublet) = 6/36 = <span class="cs-ans-box">1/6</span>',
              teacher: 'There are 6 matching pairs out of 36 total outcomes, so 6/36 simplifies neatly to 1/6.'
            },
            {
              q: 'Q3. Find the probability of getting a total sum of 7.',
              ans: 'Sum 7 = {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)} (6 pairs)<br>P(Sum 7) = 6/36 = <span class="cs-ans-box">1/6</span>',
              teacher: 'Sum 7 is actually the MOST likely sum when rolling two dice! That is why smart board-game rules treat 7 specially.'
            },
            {
              q: 'Q4. Are “doublet” and “sum 7” mutually exclusive? Find P(doublet OR sum 7).',
              ans: '<b>Yes</b> (every doublet has an even sum, never 7; P(A ∩ B) = 0).<br>P(A ∪ B) = 6/36 + 6/36 = 12/36 = <span class="cs-ans-box">1/3</span>',
              teacher: 'Since no pair can be both a doublet AND add up to 7, they never overlap — just add 1/6 + 1/6 = 2/6 = 1/3!'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. Weekly Rainfall', concept: 'Range & Coefficient of Range' },
        { caseName: '2. Cricket Consistency', concept: 'Standard Deviation & C.V.' },
        { caseName: '3. Lucky-Draw Marbles', concept: 'Classical & Complementary Prob.' },
        { caseName: '4. Sports Survey', concept: 'Addition Theorem of Probability' },
        { caseName: '5. Two-Dice Game', concept: 'Sample Space & Mutually Exclusive' }
      ]
    },

    /* -----------------------------------------------------------------------
       MATHS UNIT 8 — புள்ளியியலும் நிகழ்தகவும் (TAMIL MEDIUM — IDENTICAL VALUES!)
       ----------------------------------------------------------------------- */
    math_tm_u8: {
      lang: 'ta-IN',
      isEm: false,
      title: 'புள்ளியியலும் நிகழ்தகவும் — 5 சூழ்நிலை வினாக்கள் (Case Studies)',
      subtitle: 'பாடம் 8 • முதலில் நீங்களே யோசித்துப் பாருங்கள் + நிஜ வாழ்க்கைப் பயன்பாடு! விடைகள் மறைக்கப்பட்டுள்ளன.',
      revTitle: 'பாடம் 8 – சூழ்நிலை வினாக்கள் திருப்புதல்',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m8_tm_1',
          num: 1,
          title: 'வாரந்திர தினசரி மழைப்பொழிவுப் பதிவு',
          concept: 'வீச்சு (Range) & வீச்சுக் கெழு',
          mathForm: 'R = L − S  |  கெழு = (L − S) / (L + S)',
          realLife: 'பாடப்புத்தகத்தில் சில எண்களைக் கொடுத்து வீச்சு (L − S) கேட்டால் ‘இதனால் என்ன பயன்?’ என்று தோன்றலாம். வானிலை நிலையம் ஒரு வார மழை அளவைப் பதிவு செய்கிறது! வானிலை ஆய்வாளர்கள், இரத்த அழுத்த மாற்றத்தைப் பார்க்கும் மருத்துவர்கள் மற்றும் தினசரி விற்பனையைக் கவனிக்கும் கடைக்காரர்கள் ஏற்ற இறக்கம் எவ்வளவு பெரியது என்பதை வீச்சு மூலம்தான் உடனே அறிகிறார்கள்!',
          scenario: 'ஒரு பள்ளி வானிலை நிலையம் 7 நாட்களின் தினசரி மழை அளவை (மி.மீ) பதிவு செய்கிறது:<br><span class="cs-formula">10, 25, 22, 40, 12, 30, 15</span>',
          questions: [
            {
              q: 'Q1. மிகப் பெரிய மதிப்பு L, மிகச் சிறிய மதிப்பு S மற்றும் வீச்சு R காண்க.',
              ans: 'L = 40 மி.மீ, S = 10 மி.மீ<br>R = 40 - 10 = <span class="cs-ans-box">30 மி.மீ</span>',
              teacher: 'மிகப் பெரிய மதிப்பு 40, மிகச் சிறிய மதிப்பு 10. எனவே வீச்சு 40 - 10 = 30 மி.மீ.'
            },
            {
              q: 'Q2. வீச்சுக் கெழுவைக் காண்க.',
              ans: 'வீச்சுக் கெழு = <span class="cs-frac"><span>L - S</span><span>L + S</span></span> = <span class="cs-frac"><span>40 - 10</span><span>40 + 10</span></span> = <span class="cs-frac"><span>30</span><span>50</span></span> = <span class="cs-ans-box">0.6</span>',
              teacher: '30-ஐ 50-ஆல் வகுத்தால் 0.6 கிடைக்கும்.'
            },
            {
              q: 'Q3. அந்த வாரத்தின் சராசரி தினசரி மழை அளவைக் காண்க.',
              ans: 'கூடுதல் = 10 + 25 + 22 + 40 + 12 + 30 + 15 = 154<br>சராசரி = 154 ÷ 7 = <span class="cs-ans-box">22 மி.மீ</span>',
              teacher: '7 நாட்களின் கூடுதல் 154; 154 ÷ 7 = சரியாக 22 மி.மீ.'
            },
            {
              q: 'Q4. திடீர் புயலால் ஒரு நாள் 50 மி.மீ மழை பதிவானால் (புதிய L = 50), புதிய வீச்சு என்ன?',
              ans: 'புதிய R = 50 - 10 = <span class="cs-ans-box">40 மி.மீ</span>',
              teacher: 'ஒரே ஒரு புயல் நாள் வீச்சை 30-லிருந்து 40-ஆக உயர்த்திவிட்டது! எனவேதான் வீச்சை விடத் திட்டவிலக்கம் சிறந்தது!'
            }
          ]
        },
        {
          id: 'cs_m8_tm_2',
          num: 2,
          title: 'மிகவும் சீரான கிரிக்கெட் வீரரைத் தேர்ந்தெடுத்தல்',
          concept: 'திட்டவிலக்கம் (σ) & மாறுபாட்டுக் கெழு (C.V.)',
          mathForm: 'σ = √(Σd² / n)  |  C.V. = (σ / x̄) × 100%',
          realLife: '‘சராசரி இருக்கும்போது ஏன் திட்டவிலக்கமும் மாறுபாட்டுக் கெழுவும் (C.V.) கற்க வேண்டும்?’ எனப் பல மாணவர்கள் கேட்பார்கள். அர்ஜுன், கார்த்திக் இருவருக்கும் சராசரி 50 ஓட்டங்கள்தான்! ஆனால் அர்ஜுன் சீராக (44–56) ஆடுகிறார்; கார்த்திக் (20–80) எனத் தடுமாறுகிறார்! கிரிக்கெட் தேர்வாளர்கள், தொழிற்சாலைத் தரக் கட்டுப்பாட்டாளர்கள் மற்றும் முதலீட்டாளர்கள் சராசரியை மட்டும் நம்பாமல் நிலைத்தன்மையைப் பார்க்க C.V.-ஐப் பயன்படுத்துகிறார்கள்!',
          scenario: 'இரு பள்ளி கிரிக்கெட் வீரர்களின் கடந்த 5 ஆட்ட ஓட்டங்கள்:<br>• <b>அர்ஜுன்:</b> 44, 48, 50, 52, 56<br>• <b>கார்த்திக்:</b> 20, 40, 50, 60, 80 (கொடுக்கப்பட்டது: σ = 20 ஓட்டங்கள்)',
          table: {
            headers: ['வீரர்', 'சராசரி (x̄)', 'திட்டவிலக்கம் (σ)', 'மாறுபாட்டுக் கெழு (C.V.)'],
            rows: [['அர்ஜுன்', '50', 'Q2-இல் காண்க', 'Q3-இல் காண்க'], ['கார்த்திக்', '50', '20', 'Q3-இல் காண்க']]
          },
          questions: [
            {
              q: 'Q1. அர்ஜுன் மற்றும் கார்த்திக் இருவரின் சராசரியைச் (x̄) சரிபார்க்கவும்.',
              ans: 'அர்ஜுன்: (44+48+50+52+56) ÷ 5 = 250 ÷ 5 = 50<br>கார்த்திக்: (20+40+50+60+80) ÷ 5 = 250 ÷ 5 = <span class="cs-ans-box">50 ஓட்டங்கள் (இருவரும்!)</span>',
              teacher: 'இருவருக்கும் கூடுதல் 250 என்பதால் சராசரி 50 சமம்! எனவே சராசரியால் மட்டும் வேறுபடுத்த முடியாது.'
            },
            {
              q: 'Q2. அர்ஜுனின் விலக்க வர்க்கச் சராசரி (σ²) மற்றும் திட்டவிலக்கம் (σ) காண்க.',
              ans: 'd = -6, -2, 0, 2, 6 ⇒ Σd² = 36 + 4 + 0 + 4 + 36 = 80<br>σ² = 80 ÷ 5 = 16 ⇒ <span class="cs-ans-box">σ = √16 = 4 ஓட்டங்கள்</span>',
              teacher: 'ஒவ்வொரு மதிப்பிலிருந்தும் சராசரி 50-ஐக் கழித்து வர்க்கப்படுத்தி கூட்டினால் 80. 80 ÷ 5 = 16; √16 = 4!'
            },
            {
              q: 'Q3. இருவருக்கும் மாறுபாட்டுக் கெழு C.V. = (σ / x̄) × 100% காண்க.',
              ans: 'அர்ஜுன்: (4 ÷ 50) × 100% = <span class="cs-ans-box">8%</span><br>கார்த்திக்: (20 ÷ 50) × 100% = <span class="cs-ans-box">40%</span>',
              teacher: 'அர்ஜுனின் மாறுபாடு வெறும் 8% மட்டுமே; கார்த்திக்கின் மாறுபாடு 40%!'
            },
            {
              q: 'Q4. முக்கியமான இறுதிப் போட்டிக்குத் தலைவர் யாரைத் தேர்ந்தெடுக்க வேண்டும்? ஏன்?',
              ans: '<span class="cs-ans-box">அர்ஜுன்</span> — <b>குறைந்த C.V. (8% &lt; 40%)</b> அதிக நிலைத்தன்மையையும் நம்பகத்தன்மையையும் குறிக்கும்.',
              teacher: 'புள்ளியியலில் குறைந்த C.V. உடையவரே எப்போதும் அதிக நிலைத்தன்மை (consistent) கொண்டவர்!'
            }
          ]
        },
        {
          id: 'cs_m8_tm_3',
          num: 3,
          title: 'அதிர்ஷ்டக் குலுக்கல் பையில் வண்ணக் கோலிகள்',
          concept: 'தொன்மை & நிரப்பு நிகழ்தகவு',
          mathForm: 'P(A) = n(A) / n(S)  |  P(A′) = 1 − P(A)',
          realLife: '‘பையில் கோலி எடுப்பதைப் படித்து என்ன பயன்?’ என மாணவர்கள் கேட்பார்கள். அதிர்ஷ்டக் குலுக்கல் நேர்மையாக உள்ளதா எனச் சோதிக்கவும், மழை வாய்ப்பு (‘இன்று 30% மழை’) கணிக்கவும், புதிய மருந்தின் பலனை அளக்கவும், தொழிற்சாலையில் பழுதான பொருட்களைக் கணக்கிடவும் இதே n(A)/n(S) நிகழ்தகவே பயன்படுகிறது!',
          scenario: 'ஒரு பள்ளி நிதித் திரட்டும் குலுக்கல் பையில் <b>5 சிவப்பு</b>, <b>3 நீலம்</b>, <b>2 பச்சை</b> கோலிகள் உள்ளன. சமவாய்ப்பு முறையில் ஒன்று எடுக்கப்படுகிறது.',
          questions: [
            {
              q: 'Q1. மொத்தக் கோலிகள் n(S) மற்றும் P(சிவப்பு) காண்க.',
              ans: 'n(S) = 5 + 3 + 2 = 10<br>P(சிவப்பு) = 5/10 = <span class="cs-ans-box">1/2 (அல்லது 0.5)</span>',
              teacher: 'மொத்தம் 10 கோலிகள்; சிவப்பு 5 என்பதால் 5/10 = 1/2.'
            },
            {
              q: 'Q2. P(நீலம்) மற்றும் P(பச்சை) காண்க.',
              ans: 'P(நீலம்) = <span class="cs-ans-box">3/10</span> &nbsp;•&nbsp; P(பச்சை) = 2/10 = <span class="cs-ans-box">1/5</span>',
              teacher: 'சுருக்கிய பின்னத்தில் எழுதவும்: 2/10 = 1/5.'
            },
            {
              q: 'Q3. நிரப்பு விதி 1 - P(A) பயன்படுத்தி P(சிவப்பு அல்லாதது) காண்க.',
              ans: 'P(சிவப்பு அல்லாதது) = 1 - 1/2 = <span class="cs-ans-box">1/2</span>',
              teacher: 'சரிபார்ப்பு: நீலம் + பச்சை = 3 + 2 = 5; 5/10 = 1/2!'
            },
            {
              q: 'Q4. P(மஞ்சள் கோலி) என்ன? இது எவ்வகை நிகழ்ச்சி?',
              ans: 'P(மஞ்சள்) = 0/10 = <span class="cs-ans-box">0 (நடக்க இயலாத நிகழ்ச்சி)</span>',
              teacher: 'பையில் மஞ்சள் கோலியே இல்லாததால் நிகழ்தகவு சரியாக 0.'
            }
          ]
        },
        {
          id: 'cs_m8_tm_4',
          num: 4,
          title: 'கணக்கெடுப்பு: கிரிக்கெட், கால்பந்து & இரண்டும்',
          concept: 'நிகழ்தகவின் கூட்டல் தேற்றம்',
          mathForm: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
          realLife: 'கூட்டல் தேற்றத்தில் ஏன் P(A ∩ B)-ஐக் கழிக்க வேண்டும்? 40 மாணவர்களில் 24 பேர் கிரிக்கெட் + 16 பேர் கால்பந்து = 40 எனக் கூட்டினால், இரு விளையாட்டும் ஆடும் 8 பேரை இருமுறை எண்ணிவிடுவோம்! வங்கிகள், மருத்துவமனைகள் மற்றும் ஆன்லைன் கடைகள் இரு குழுவிலும் உள்ளவர்களை (UPI & Card பயனர்கள் போல) இருமுறை எண்ணாமல் இருக்கக் கூட்டல் தேற்றத்தைப் பயன்படுத்துகின்றன!',
          scenario: '<b>40 மாணவர்கள்</b> கொண்ட வகுப்பில், <b>24 பேர்</b> கிரிக்கெட் (<b>A</b>), <b>16 பேர்</b> கால்பந்து (<b>B</b>), <b>8 பேர்</b> இரண்டையும் (<b>A ∩ B</b>) விளையாடுகிறார்கள்.',
          questions: [
            {
              q: 'Q1. P(A), P(B), மற்றும் P(A ∩ B) மதிப்புகளைச் சுருக்கிய வடிவில் எழுதுக.',
              ans: 'P(A) = 24/40 = <span class="cs-ans-box">3/5</span>, P(B) = 16/40 = <span class="cs-ans-box">2/5</span>, P(A ∩ B) = 8/40 = <span class="cs-ans-box">1/5</span>',
              teacher: 'தொகுதியையும் பகுதியையும் 8-ஆல் வகுத்து எளிமைப்படுத்தவும்.'
            },
            {
              q: 'Q2. கிரிக்கெட் அல்லது கால்பந்து ஆடும் நிகழ்தகவு P(A ∪ B) காண்க.',
              ans: 'P(A ∪ B) = 3/5 + 2/5 - 1/5 = <span class="cs-ans-box">4/5</span> (32 / 40 மாணவர்கள்)',
              teacher: '8 பேரை இருமுறை எண்ணாமல் இருக்க 1/5-ஐ ஒருமுறை கழிக்கவும்; மொத்தம் 32/40 = 4/5.'
            },
            {
              q: 'Q3. இரு விளையாட்டுகளில் எதையும் ஆடாதவர் கிடைக்கும் நிகழ்தகவு என்ன?',
              ans: 'P(இரண்டுமில்லை) = 1 - 4/5 = <span class="cs-ans-box">1/5</span> (8 மாணவர்கள்)',
              teacher: '40 - 32 = 8 மாணவர்கள் எதையும் ஆடவில்லை: 8/40 = 1/5.'
            },
            {
              q: 'Q4. கிரிக்கெட் மட்டும் (கால்பந்து அல்லாமல்) ஆடும் நிகழ்தகவு என்ன?',
              ans: 'கிரிக்கெட் மட்டும் = 24 - 8 = 16 மாணவர்கள்<br>P(கிரிக்கெட் மட்டும்) = 16/40 = <span class="cs-ans-box">2/5</span>',
              teacher: 'கிரிக்கெட் 24-லிருந்து இரு விளையாட்டும் ஆடும் 8 பேரைக் கழித்தால் 16/40 = 2/5.'
            }
          ]
        },
        {
          id: 'cs_m8_tm_5',
          num: 5,
          title: 'கணித விழா — இரு பகடைகள் விளையாட்டு',
          concept: 'இரு பகடைக் கூறுவெளி & ஒன்றையொன்று விலக்கும் நிகழ்ச்சி',
          mathForm: 'n(S) = 6 × 6 = 36  |  P(A ∪ B) = P(A) + P(B)',
          realLife: 'இரு பகடைகளின் 36 ஜோடிகளைப் பார்த்து ‘இதனால் என்ன பயன்?’ என்று தோன்றலாம். லூடோ, மோனோபாலி மற்றும் வீடியோ கேம்களின் விதிகளை நேர்மையாக வடிவமைக்கவும், காப்பீட்டு நிறுவனங்கள் இடரைக் கணக்கிடவும், சைபர் பாதுகாப்பு நிபுணர்கள் கடவுச்சொல் (PIN) கணிப்பு வாய்ப்பை அளக்கவும் இதே கூறுவெளிக் கணக்கீடுகள் பயன்படுகின்றன!',
          scenario: 'ஒரு பள்ளி கணித விழா விளையாட்டில் <b>இரு சீரான பகடைகள்</b> ஒரே நேரத்தில் உருட்டப்படுகின்றன.',
          questions: [
            {
              q: 'Q1. மொத்த வாய்ப்புகளின் எண்ணிக்கை n(S) என்ன?',
              ans: 'n(S) = 6 × 6 = <span class="cs-ans-box">36 வாய்ப்புகள்</span>',
              teacher: 'முதல் பகடையின் 6 முகங்களும் இரண்டாம் பகடையின் 6 முகங்களுடன் சேர்ந்து 36 ஜோடிகளைத் தரும்.'
            },
            {
              q: 'Q2. இரு பகடைகளிலும் ஒரே எண் (Doublet) கிடைக்க நிகழ்தகவு என்ன?',
              ans: 'Doublets = {(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)} (6 ஜோடிகள்)<br>P(Doublet) = 6/36 = <span class="cs-ans-box">1/6</span>',
              teacher: '36-இல் 6 வாய்ப்புகள் சம எண்கள்; எனவே 6/36 = 1/6.'
            },
            {
              q: 'Q3. இரு எண்களின் கூடுதல் 7 கிடைக்க நிகழ்தகவு என்ன?',
              ans: 'கூடுதல் 7 = {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)} (6 ஜோடிகள்)<br>P(கூடுதல் 7) = 6/36 = <span class="cs-ans-box">1/6</span>',
              teacher: 'இரு பகடைகளில் அதிக வாய்ப்பு உள்ள கூடுதல் 7 தான்! எனவே 6/36 = 1/6.'
            },
            {
              q: 'Q4. “ஒரே எண்” மற்றும் “கூடுதல் 7” ஒன்றையொன்று விலக்கும் நிகழ்ச்சிகளா? P(A ∪ B) காண்க.',
              ans: '<b>ஆம்</b> (ஒரே எண் ஜோடிகளின் கூடுதல் எப்போதும் இரட்டை எண்; 7 வராது; P(A ∩ B) = 0).<br>P(A ∪ B) = 6/36 + 6/36 = 12/36 = <span class="cs-ans-box">1/3</span>',
              teacher: 'பொதுவான ஜோடிகள் இல்லாததால் நேரடியாகக் கூட்டலாம்: 1/6 + 1/6 = 2/6 = 1/3!'
            }
          ]
        }
      ],
      revision: [
        { caseName: '1. வார மழைப்பொழிவு', concept: 'வீச்சு & வீச்சுக் கெழு' },
        { caseName: '2. கிரிக்கெட் நிலைத்தன்மை', concept: 'திட்டவிலக்கம் & C.V.' },
        { caseName: '3. குலுக்கல் கோலிகள்', concept: 'தொன்மை & நிரப்பு நிகழ்தகவு' },
        { caseName: '4. விளையாட்டுக் கணக்கெடுப்பு', concept: 'நிகழ்தகவு கூட்டல் தேற்றம்' },
        { caseName: '5. இரு பகடை விளையாட்டு', concept: 'கூறுவெளி & விலக்கும் நிகழ்ச்சி' }
      ]
    }
  };

  /* -------------------------------------------------------------------------
     Self-contained UI Styles, Banner & Interactive Modal (zero bloat!)
     ------------------------------------------------------------------------- */
  let activeLessonId = null;
  let speakingBtn = null;

  function ensureStyles() {
    if (document.getElementById('samCsStyles')) return;
    const st = document.createElement('style');
    st.id = 'samCsStyles';
    st.textContent = `
      .sam-cs-banner {
        margin: 12px 0;
        background: linear-gradient(135deg, #0f766e 0%, #115e59 100%);
        color: #fff;
        border-radius: 14px;
        padding: 13px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        box-shadow: 0 4px 14px rgba(15, 118, 110, 0.25);
      }
      .sam-cs-modal {
        position: fixed;
        inset: 0;
        z-index: 1200;
        background: rgba(2, 6, 23, 0.8);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 10px;
      }
      .sam-cs-modal.open { display: flex; }
      .sam-cs-dialog {
        width: 100%;
        max-width: 780px;
        max-height: 92vh;
        background: var(--bg-card, #ffffff);
        color: var(--text-main, #0f172a);
        border-radius: 18px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
      }
      .sam-cs-head {
        background: linear-gradient(135deg, #0f766e 0%, #0d9488 100%);
        color: #fff;
        padding: 14px 16px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
      }
      .sam-cs-close {
        background: rgba(255,255,255,0.2);
        border: 1px solid rgba(255,255,255,0.35);
        color: #fff;
        width: 34px; height: 34px; border-radius: 10px;
        font-size: 16px; font-weight: 800; cursor: pointer; flex-shrink: 0;
      }
      .sam-cs-body { padding: 14px 16px 24px; overflow-y: auto; flex: 1; }
      .sam-cs-note {
        background: #fffbeb;
        border: 1px solid #fcd34d;
        color: #92400e;
        border-radius: 12px;
        padding: 10px 12px;
        font-size: 12.5px;
        line-height: 1.5;
        font-weight: 600;
        margin-bottom: 14px;
      }
      body.dark .sam-cs-note { background: rgba(245,158,11,0.14); color: #fde68a; border-color: rgba(251,191,36,0.35); }
      .sam-cs-card {
        border: 1.5px solid var(--border, #e2e8f0);
        border-radius: 16px;
        padding: 14px;
        margin-bottom: 14px;
        background: var(--bg-page, #f8fafc);
      }
      .sam-cs-card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 8px;
      }
      .sam-cs-pill {
        display: inline-block;
        font-size: 11px;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        background: #ccfbf1;
        color: #0f766e;
      }
      body.dark .sam-cs-pill { background: rgba(20,184,166,0.22); color: #5eead4; }
      .sam-cs-title { font-size: 16px; font-weight: 800; margin: 4px 0 6px; }
      .sam-cs-scenario { font-size: 14px; line-height: 1.65; margin-bottom: 10px; }
      .cs-formula {
        display: inline-block;
        background: var(--bg-card, #fff);
        border: 1.5px solid #0d9488;
        border-radius: 8px;
        padding: 3px 9px;
        font-weight: 800;
        margin: 3px 0;
      }
      .cs-frac { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; font-size: 0.9em; line-height: 1.05; margin: 0 2px; }
      .cs-frac span:first-child { border-bottom: 1.5px solid currentColor; padding: 0 3px; }
      .sam-cs-table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; font-size: 13px; background: var(--bg-card, #fff); }
      .sam-cs-table th, .sam-cs-table td { border: 1px solid var(--border, #cbd5e1); padding: 7px 10px; text-align: left; }
      .sam-cs-table th { background: #ccfbf1; color: #0f766e; font-weight: 800; }
      body.dark .sam-cs-table th { background: rgba(20,184,166,0.2); color: #5eead4; }
      .sam-cs-subq {
        background: var(--bg-card, #fff);
        border: 1px solid var(--border, #e2e8f0);
        border-radius: 12px;
        padding: 11px 12px;
        margin-top: 9px;
      }
      .sam-cs-subq-text { font-size: 14px; font-weight: 700; line-height: 1.5; margin-bottom: 8px; }
      .sam-cs-btn-row { display: flex; flex-wrap: wrap; gap: 6px; }
      .sam-cs-btn {
        border: 1px solid var(--border, #cbd5e1);
        background: var(--bg-page, #f1f5f9);
        color: var(--text-main, #0f172a);
        border-radius: 8px;
        padding: 6px 11px;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .sam-cs-btn.ans-btn { background: #dcfce7; color: #166534; border-color: #86efac; }
      .sam-cs-btn.teach-btn { background: #dbeafe; color: #1d4ed8; border-color: #93c5fd; }
      .sam-cs-btn.teach-btn.speaking { background: #dc2626; color: #fff; border-color: #dc2626; }
      .sam-cs-ans {
        display: none;
        margin-top: 9px;
        background: #ecfdf5;
        border-left: 4px solid #10b981;
        border-radius: 8px;
        padding: 9px 11px;
        font-size: 13.5px;
        line-height: 1.6;
        color: #064e3b;
      }
      body.dark .sam-cs-ans { background: rgba(16,185,129,0.14); color: #d1fae5; }
      .sam-cs-ans.open { display: block; }
      .cs-ans-box {
        display: inline-block;
        margin-top: 4px;
        padding: 3px 9px;
        border: 2px solid #059669;
        border-radius: 7px;
        background: #fff;
        color: #0f172a;
        font-weight: 800;
      }
      .sam-cs-teacher {
        display: none;
        margin-top: 8px;
        background: #eff6ff;
        border-left: 4px solid #2563eb;
        border-radius: 8px;
        padding: 9px 11px;
        font-size: 13px;
        line-height: 1.6;
        color: #1e3a8a;
      }
      body.dark .sam-cs-teacher { background: rgba(59,130,246,0.16); color: #dbeafe; }
      .sam-cs-teacher.open { display: block; }
      .sam-cs-rev {
        margin-top: 12px;
        background: var(--bg-page, #f8fafc);
        border: 1.5px solid #0d9488;
        border-radius: 14px;
        padding: 12px;
      }
      .sam-cs-jump {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      .sam-cs-jump-btn {
        border: 1px solid #99f6e4;
        background: #f0fdfa;
        color: #0f766e;
        border-radius: 999px;
        padding: 5px 10px;
        font-size: 11.5px;
        font-weight: 800;
        cursor: pointer;
      }
      .sam-cs-jump-btn:hover { background: #ccfbf1; }
      body.dark .sam-cs-jump-btn { background: rgba(20,184,166,0.16); color: #5eead4; border-color: rgba(45,212,191,0.35); }
      .sam-cs-rl-intro {
        background: #eff6ff;
        border: 1px solid #93c5fd;
        border-left: 4px solid #2563eb;
        color: #1e3a8a;
        border-radius: 12px;
        padding: 10px 12px;
        font-size: 12.5px;
        line-height: 1.55;
        font-weight: 600;
        margin-bottom: 12px;
      }
      body.dark .sam-cs-rl-intro {
        background: rgba(59,130,246,0.14);
        border-color: rgba(96,165,250,0.4);
        border-left-color: #60a5fa;
        color: #dbeafe;
      }
      .sam-cs-reallife {
        background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
        border: 1.5px solid #fcd34d;
        border-left: 4px solid #d97706;
        border-radius: 12px;
        padding: 10px 12px;
        margin: 8px 0 11px;
        color: #78350f;
      }
      body.dark .sam-cs-reallife {
        background: rgba(245,158,11,0.13);
        border-color: rgba(251,191,36,0.35);
        border-left-color: #f59e0b;
        color: #fde68a;
      }
      .sam-cs-rl-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 6px;
      }
      .sam-cs-rl-title {
        font-size: 12.5px;
        font-weight: 800;
        color: #92400e;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      body.dark .sam-cs-rl-title { color: #fcd34d; }
      .sam-cs-rl-form {
        display: inline-block;
        background: #ffffff;
        color: #1e3a8a;
        border: 1px solid #f59e0b;
        border-radius: 6px;
        padding: 1px 7px;
        font-size: 11.5px;
        font-weight: 800;
        font-family: 'Cambria Math', Georgia, serif;
      }
      body.dark .sam-cs-rl-form { background: rgba(15,23,42,0.75); color: #93c5fd; border-color: rgba(251,191,36,0.45); }
      .sam-cs-rl-text {
        font-size: 13px;
        line-height: 1.62;
        font-weight: 600;
      }
      .sam-cs-btn.rl-btn {
        background: #fef3c7;
        color: #92400e;
        border-color: #f59e0b;
        padding: 4px 10px;
        font-size: 11.5px;
      }
      .sam-cs-btn.rl-btn.speaking { background: #dc2626; color: #fff; border-color: #dc2626; }
      body.dark .sam-cs-btn.rl-btn { background: rgba(245,158,11,0.22); color: #fde68a; border-color: rgba(251,191,36,0.5); }
      body.dark .sam-cs-btn.rl-btn.speaking { background: #dc2626; color: #fff; border-color: #dc2626; }
    `;
    document.head.appendChild(st);
  }

  function stopCaseStudyVoice() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (speakingBtn) {
      speakingBtn.classList.remove('speaking');
      speakingBtn.textContent = speakingBtn.dataset.origLabel || '👨‍🏫 Teacher Explains';
      speakingBtn = null;
    }
  }

  function cleanForVoice(rawHtml, lang) {
    const isEn = lang === 'en-IN';
    const ofWord = isEn ? 'of' : 'ஆஃப்';
    let text = String(rawHtml || '')
      .replace(/<span class="cs-frac">\s*<span>([\s\S]*?)<\/span>\s*<span>([\s\S]*?)<\/span>\s*<\/span>/gi, isEn ? ' $1 by $2 ' : ' $1 கீழ் $2 ')
      .replace(/₹/g, isEn ? ' rupees ' : ' ரூபாய் ')
      .replace(/°C/g, isEn ? ' degrees Celsius ' : ' டிகிரி செல்சியஸ் ')
      .replace(/°F/g, isEn ? ' degrees Fahrenheit ' : ' டிகிரி ஃபாரன்ஹீட் ')
      .replace(/(\d+)\s*°/g, isEn ? '$1 degrees ' : '$1 டிகிரி ')
      .replace(/செ\.மீ³/g, isEn ? ' cubic centimetres ' : ' கன சென்டிமீட்டர் ')
      .replace(/செ\.மீ²/g, isEn ? ' square centimetres ' : ' சதுர சென்டிமீட்டர் ')
      .replace(/மீ³/g, isEn ? ' cubic metres ' : ' கன மீட்டர் ')
      .replace(/மீ²/g, isEn ? ' square metres ' : ' சதுர மீட்டர் ')
      .replace(/cm³/g, isEn ? ' cubic centimetres ' : ' கன சென்டிமீட்டர் ')
      .replace(/cm²/g, isEn ? ' square centimetres ' : ' சதுர சென்டிமீட்டர் ')
      .replace(/m³/g, isEn ? ' cubic metres ' : ' கன மீட்டர் ')
      .replace(/m²/g, isEn ? ' square metres ' : ' சதுர மீட்டர் ')
      .replace(/sq\.\s*units?/gi, isEn ? ' square units ' : ' சதுர அலகுகள் ')
      .replace(/ச\.அலகுகள்/g, isEn ? ' square units ' : ' சதுர அலகுகள் ')
      .replace(/Δ/g, isEn ? ' triangle or delta ' : ' டெல்டா ')
      .replace(/√/g, isEn ? ' square root of ' : ' வர்க்கமூலம் ')
      .replace(/π/g, isEn ? ' pi ' : ' பை ')
      .replace(/θ/g, isEn ? ' theta ' : ' தீட்டா ')
      .replace(/σ/g, isEn ? ' sigma ' : ' சிக்மா ')
      .replace(/x̄/g, isEn ? ' x bar ' : ' எக்ஸ் பார் ')
      .replace(/Σ/g, isEn ? ' sum of ' : ' கூடுதல் ')
      .replace(/∠/g, isEn ? ' angle ' : ' கோணம் ')
      .replace(/⊥/g, isEn ? ' perpendicular to ' : ' செங்குத்து ')
      .replace(/∥/g, isEn ? ' parallel to ' : ' இணை ')
      .replace(/∪/g, isEn ? ' union ' : ' சேர்ப்பு ')
      .replace(/∩/g, isEn ? ' intersection ' : ' வெட்டு ')
      .replace(/≡/g, isEn ? ' is congruent to ' : ' ஒருங்கிசைவு ')
      .replace(/≈/g, isEn ? ' approximately ' : ' தோராயமாக ')
      .replace(/≠/g, isEn ? ' not equal to ' : ' சமமில்லை ')
      .replace(/≤/g, isEn ? ' less than or equal to ' : ' குறைவு அல்லது சமம் ')
      .replace(/≥/g, isEn ? ' greater than or equal to ' : ' அதிகம் அல்லது சமம் ')
      .replace(/⇒|→/g, isEn ? ' gives ' : ' எனில் ')
      .replace(/÷/g, isEn ? ' divided by ' : ' வகுத்தல் ')
      .replace(/×/g, isEn ? ' times ' : ' பெருக்கல் ')
      .replace(/²/g, isEn ? ' squared ' : ' வர்க்கம் ')
      .replace(/³/g, isEn ? ' cubed ' : ' கனம் ')
      .replace(/(\d)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/g, isEn ? '$1 times $2' : '$1 பெருக்கல் $2');
    if (window.teacherAudioPlayer && typeof window.teacherAudioPlayer.formatMathForSpeech === 'function') {
      text = window.teacherAudioPlayer.formatMathForSpeech(text, lang);
    } else {
      text = text.replace(/<[^>]+>/g, ' ');
    }
    text = text.replace(/(^|[^a-zA-Z0-9_])([fghqP])\s*\(([^()]{1,28})\)/g, `$1$2 ${ofWord} $3`)
               .replace(/(^|[^a-zA-Z0-9_])p\s*\(\s*([-\u2212]?\s*[a-zA-Z0-9]+(?:\s*(?:\/|by)\s*\d+)?)\s*\)/g, `$1p ${ofWord} $2`);
    if (isEn) {
      text = text.replace(/\bEzhil\b/gi, 'Elil')
                 .replace(/\bNo\.+(?!\s*\d)/gi, 'no,')
                 .replace(/\bno,\s*\.+/gi, 'no,');
    }
    return text.replace(/[\.,:;\s\-]+$/, '').replace(/\s+/g, ' ').trim();
  }

  function speakCaseStudyText(text, lang, btn) {
    if (speakingBtn === btn) {
      stopCaseStudyVoice();
      return;
    }
    stopCaseStudyVoice();
    if (window.teacherAudioPlayer && typeof window.teacherAudioPlayer.stop === 'function') {
      try { window.teacherAudioPlayer.stop(false); } catch (e) {}
    }
    if (!('speechSynthesis' in window)) return;
    const cleaned = cleanForVoice(text, lang);
    if (!cleaned) return;
    if (btn) {
      btn.dataset.origLabel = btn.textContent;
      btn.classList.add('speaking');
      btn.textContent = lang === 'en-IN' ? '⏹ Stop' : '⏹ நிறுத்து';
      speakingBtn = btn;
    }
    const u = new SpeechSynthesisUtterance(cleaned);
    u.lang = lang;
    u.rate = lang === 'en-IN' ? 0.88 : 0.92;
    if (window.teacherAudioPlayer && typeof window.teacherAudioPlayer.getBestVoice === 'function') {
      const v = window.teacherAudioPlayer.getBestVoice(lang);
      if (v) u.voice = v;
    }
    u.onend = () => { if (speakingBtn === btn) stopCaseStudyVoice(); };
    u.onerror = () => { if (speakingBtn === btn) stopCaseStudyVoice(); };
    window.speechSynthesis.speak(u);
  }

  function ensureModal() {
    let modal = document.getElementById('samCsModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'samCsModal';
    modal.className = 'sam-cs-modal';
    modal.innerHTML = `
      <div class="sam-cs-dialog">
        <div class="sam-cs-head">
          <div>
            <div id="samCsTitle" style="font-size:17px;font-weight:800;line-height:1.25;"></div>
            <div id="samCsSub" style="font-size:12px;color:#ccfbf1;margin-top:3px;font-weight:600;"></div>
          </div>
          <button type="button" class="sam-cs-close" onclick="closeSamacheerCaseStudies()" aria-label="Close">✕</button>
        </div>
        <div class="sam-cs-body" id="samCsBody"></div>
      </div>
    `;
    modal.addEventListener('click', (e) => { if (e.target === modal) window.closeSamacheerCaseStudies(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) window.closeSamacheerCaseStudies(); });
    document.body.appendChild(modal);
    return modal;
  }

  window.renderSamacheerCaseStudyBanner = function (lesson, isEm) {
    if (!lesson || !lesson.id) return '';
    const pack = window.SAMACHEER_CASE_STUDIES[lesson.id];
    if (!pack || !pack.cases || !pack.cases.length) return '';
    ensureStyles();
    const heading = isEm ? 'Case Study Questions (For Concept Understanding)' : 'சூழ்நிலை வினாக்கள் (பாடப் புரிதலுக்கான பயிற்சி)';
    const noteBadge = isEm ? 'Not Public Exam Qns' : 'பொதுத்தேர்வு வினாக்கள் அல்ல';
    const desc = isEm
      ? 'This section helps you understand this chapter clearly through real-life examples. These are NOT public exam questions. Answers stay hidden until you tap Show Answer or Teacher Explains.'
      : 'இந்தப் பகுதி நிஜ வாழ்க்கை எடுத்துக்காட்டுகள் மூலம் இப்பாடத்தைத் தெளிவாகப் புரிந்துகொள்ள உதவும். இவை அரசுப் பொதுத்தேர்வு வினாக்கள் அல்ல. முதலில் நீங்களே யோசித்துப் பாருங்கள் — தேவைப்படும்போது விடையைக் காட்டு அல்லது ஆசிரியர் விளக்கம் அழுத்தவும்.';
    const btnLbl = isEm ? `🎯 Open ${pack.cases.length} Case Studies` : `🎯 ${pack.cases.length} சூழ்நிலை வினாக்களைத் திறக்க`;
    return `
      <div class="sam-cs-banner">
        <div style="flex:1;min-width:220px;">
          <div style="font-size:15px;font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span>🧩 ${heading}</span>
            <span style="background:#fde047;color:#713f12;font-size:11px;font-weight:800;padding:2px 8px;border-radius:8px;">${pack.cases.length} Case Studies • ${pack.cases.reduce((n,c)=>n+c.questions.length,0)} Qs</span>
            <span style="background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.45);color:#fff;font-size:11px;font-weight:800;padding:2px 8px;border-radius:8px;">ℹ️ ${noteBadge}</span>
          </div>
          <div style="font-size:12px;color:#ccfbf1;margin-top:4px;font-weight:600;line-height:1.45;">${desc}</div>
        </div>
        <button type="button" onclick="openSamacheerCaseStudies('${lesson.id}')" style="background:#fff;color:#0f766e;border:none;border-radius:10px;padding:10px 16px;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.16);">${btnLbl}</button>
      </div>
    `;
  };

  window.openSamacheerCaseStudies = function (lessonId) {
    const pack = window.SAMACHEER_CASE_STUDIES[lessonId];
    if (!pack) return;
    ensureStyles();
    const modal = ensureModal();
    activeLessonId = lessonId;
    const isEm = pack.isEm;
    const chMatch = String(lessonId || '').match(/_u(\d+)$/);
    const chLabel = chMatch ? (isEm ? `Chapter ${chMatch[1]}` : `பாடம் ${chMatch[1]}`) : '';
    document.getElementById('samCsTitle').textContent = pack.title;
    document.getElementById('samCsSub').textContent = isEm
      ? `${chLabel ? chLabel + ' • ' : ''}This section is designed to help students understand this chapter clearly. These are NOT public exam questions.`
      : `${chLabel ? chLabel + ' • ' : ''}இந்தப் பகுதி மாணவர்கள் இப்பாடத்தைத் தெளிவாகப் புரிந்துகொள்வதற்காக மட்டுமே. இவை அரசுப் பொதுத்தேர்வு வினாக்கள் அல்ல.`;
    const rlIntro = isEm
      ? '💡 <b>Why Real-Life Examples?</b> Many students wonder: <i>“What is the use of learning these sums — will they help in real life?”</i> Every case study below starts by connecting a textbook sum to a real-time everyday problem so you understand clearly before solving!'
      : '💡 <b>ஏன் நிஜ வாழ்க்கை எடுத்துக்காட்டுகள்?</b> <i>“இந்தக் கணக்குகளைப் படித்து என்ன பயன்? நிஜ வாழ்க்கையில் இவை உதவுமா?”</i> என்று பல மாணவர்கள் நினைப்பார்கள். ஒவ்வொரு சூழ்நிலை வினாவிலும் பாடப்புத்தகக் கணக்கு நிஜ வாழ்க்கையுடன் எவ்வாறு இணைகிறது என்பதை ஆசிரியர் முதலில் விளக்குகிறார்!';
    let html = `<div class="sam-cs-note">ℹ️ ${pack.disclaimer}</div>`;
    html += `<div class="sam-cs-rl-intro">${rlIntro}</div>`;
    html += `<div class="sam-cs-jump">${pack.cases.map(c => `<button type="button" class="sam-cs-jump-btn" onclick="csJumpTo('${c.id}')">${c.num}. ${c.title.split('(')[0].split('—')[0].trim()}</button>`).join('')}</div>`;
    pack.cases.forEach((c) => {
      const tableHtml = c.table ? `
        <table class="sam-cs-table">
          <tr>${c.table.headers.map(h => `<th>${h}</th>`).join('')}</tr>
          ${c.table.rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}
        </table>
      ` : '';
      const realLifeHtml = c.realLife ? `
        <div class="sam-cs-reallife">
          <div class="sam-cs-rl-head">
            <div class="sam-cs-rl-title">
              <span>🌍 ${isEm ? 'Why Learn This? (Textbook Sum → Real Life)' : 'இதைக் கற்று என்ன பயன்? (கணக்கு → நிஜ வாழ்க்கை)'}</span>
              ${c.mathForm ? `<span class="sam-cs-rl-form">📘 ${c.mathForm}</span>` : ''}
            </div>
            <button type="button" class="sam-cs-btn rl-btn" onclick="csTeacherRealLife('${c.id}', this)">🔊 ${isEm ? 'Teacher Explains' : 'ஆசிரியர் விளக்கம்'}</button>
          </div>
          <div class="sam-cs-rl-text">${c.realLife}</div>
        </div>
      ` : '';
      html += `
        <div class="sam-cs-card" id="card_${c.id}">
          <div class="sam-cs-card-head">
            <span class="sam-cs-pill">${isEm ? 'Case Study' : 'சூழ்நிலை வினா'} ${c.num} • ${c.concept}</span>
            <div class="sam-cs-btn-row">
              <button type="button" class="sam-cs-btn" onclick="csReadScenario('${c.id}', this)">🔊 ${isEm ? 'Read Case' : 'வாசி'}</button>
              <button type="button" class="sam-cs-btn" onclick="csToggleAllInCard('${c.id}', true)">${isEm ? 'Show All' : 'அனைத்து விடை'}</button>
              <button type="button" class="sam-cs-btn" onclick="csToggleAllInCard('${c.id}', false)">${isEm ? 'Hide All' : 'மறைக்க'}</button>
            </div>
          </div>
          <div class="sam-cs-title">${c.num}. ${c.title}</div>
          ${realLifeHtml}
          <div class="sam-cs-scenario">${c.scenario}</div>
          ${tableHtml}
          ${c.questions.map((item, idx) => `
            <div class="sam-cs-subq">
              <div class="sam-cs-subq-text">${item.q}</div>
              <div class="sam-cs-btn-row">
                <button type="button" class="sam-cs-btn ans-btn" onclick="csToggleAns('${c.id}_${idx}', this)">👁 ${isEm ? 'Show Answer' : 'விடையைக் காட்டு'}</button>
                <button type="button" class="sam-cs-btn teach-btn" onclick="csTeacherExplain('${c.id}', ${idx}, this)">👨‍🏫 ${isEm ? 'Teacher Explains' : 'ஆசிரியர் விளக்கம்'}</button>
              </div>
              <div class="sam-cs-ans" id="ans_${c.id}_${idx}">
                <div style="font-size:11px;font-weight:800;text-transform:uppercase;margin-bottom:3px;">${isEm ? '✓ Answer' : '✓ விடை'}</div>
                ${item.ans}
              </div>
              <div class="sam-cs-teacher" id="tea_${c.id}_${idx}">
                <div style="font-size:11px;font-weight:800;text-transform:uppercase;margin-bottom:3px;">${isEm ? '👨‍🏫 Teacher Explanation' : '👨‍🏫 ஆசிரியர் விளக்கம்'}</div>
                ${item.teacher}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    });

    if (pack.revision && pack.revision.length) {
      html += `
        <div class="sam-cs-rev">
          <div style="font-size:14.5px;font-weight:800;color:#0f766e;margin-bottom:8px;">
            ⚡ ${pack.revTitle || (isEm ? 'Chapter 1 – Case Study Revision' : 'பாடம் 1 – சூழ்நிலை வினாக்கள் திருப்புதல்')}
          </div>
          <table class="sam-cs-table" style="margin:0;">
            <tr><th>${isEm ? 'Case Study' : 'சூழ்நிலை வினா'}</th><th>${isEm ? 'Main Concept' : 'முக்கியக் கருத்து'}</th></tr>
            ${pack.revision.map(r => `<tr><td><strong>${r.caseName}</strong></td><td>${r.concept}</td></tr>`).join('')}
          </table>
        </div>
      `;
    }

    document.getElementById('samCsBody').innerHTML = html;
    modal.classList.add('open');
  };

  window.closeSamacheerCaseStudies = function () {
    stopCaseStudyVoice();
    const modal = document.getElementById('samCsModal');
    if (modal) modal.classList.remove('open');
  };

  window.csToggleAns = function (key, btn) {
    const pack = window.SAMACHEER_CASE_STUDIES[activeLessonId];
    const isEm = pack ? pack.isEm : true;
    const ansEl = document.getElementById('ans_' + key);
    if (!ansEl) return;
    const open = ansEl.classList.toggle('open');
    if (btn) btn.textContent = open ? (isEm ? '🙈 Hide Answer' : '🙈 விடையை மறைக்க') : (isEm ? '👁 Show Answer' : '👁 விடையைக் காட்டு');
  };

  window.csToggleAllInCard = function (caseId, show) {
    const pack = window.SAMACHEER_CASE_STUDIES[activeLessonId];
    if (!pack) return;
    const cs = pack.cases.find(c => c.id === caseId);
    if (!cs) return;
    const card = document.getElementById('card_' + caseId);
    if (!card) return;
    card.querySelectorAll('.sam-cs-ans').forEach(el => el.classList.toggle('open', show));
    card.querySelectorAll('.sam-cs-teacher').forEach(el => el.classList.toggle('open', show));
    card.querySelectorAll('.sam-cs-btn.ans-btn').forEach(b => {
      b.textContent = show ? (pack.isEm ? '🙈 Hide Answer' : '🙈 விடையை மறைக்க') : (pack.isEm ? '👁 Show Answer' : '👁 விடையைக் காட்டு');
    });
    if (!show) stopCaseStudyVoice();
  };

  window.csTeacherExplain = function (caseId, qIdx, btn) {
    const pack = window.SAMACHEER_CASE_STUDIES[activeLessonId];
    if (!pack) return;
    const cs = pack.cases.find(c => c.id === caseId);
    if (!cs || !cs.questions[qIdx]) return;
    const item = cs.questions[qIdx];
    const ansEl = document.getElementById(`ans_${caseId}_${qIdx}`);
    const teaEl = document.getElementById(`tea_${caseId}_${qIdx}`);
    if (ansEl) ansEl.classList.add('open');
    if (teaEl) teaEl.classList.add('open');
    const ansBtn = btn && btn.parentNode ? btn.parentNode.querySelector('.ans-btn') : null;
    if (ansBtn) ansBtn.textContent = pack.isEm ? '🙈 Hide Answer' : '🙈 விடையை மறைக்க';
    const speakText = `${item.q}. ${pack.isEm ? 'Answer:' : 'விடை:'} ${item.ans}. ${pack.isEm ? 'Teacher explanation:' : 'ஆசிரியர் விளக்கம்:'} ${item.teacher}`;
    speakCaseStudyText(speakText, pack.lang, btn);
  };

  window.csJumpTo = function (caseId) {
    const el = document.getElementById('card_' + caseId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.csTeacherRealLife = function (caseId, btn) {
    const pack = window.SAMACHEER_CASE_STUDIES[activeLessonId];
    if (!pack) return;
    const cs = pack.cases.find(c => c.id === caseId);
    if (!cs || !cs.realLife) return;
    const text = `${pack.isEm ? 'Why learn this in real life?' : 'இதைக் கற்று நிஜ வாழ்க்கையில் என்ன பயன்?'} ${cs.title}. ${cs.realLife}`;
    speakCaseStudyText(text, pack.lang, btn);
  };

  window.csReadScenario = function (caseId, btn) {
    const pack = window.SAMACHEER_CASE_STUDIES[activeLessonId];
    if (!pack) return;
    const cs = pack.cases.find(c => c.id === caseId);
    if (!cs) return;
    let tblText = '';
    if (cs.table) {
      tblText = cs.table.rows.map(r => `${r[0]}: ${r[1]}`).join('. ') + '.';
    }
    const text = `${pack.isEm ? 'Case Study' : 'சூழ்நிலை வினா'} ${cs.num}. ${cs.title}. ${cs.scenario}. ${tblText}`;
    speakCaseStudyText(text, pack.lang, btn);
  };
})();
