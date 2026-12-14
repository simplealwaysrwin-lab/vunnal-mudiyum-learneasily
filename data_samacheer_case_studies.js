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
      subtitle: 'Chapter 1 • Think First! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m1_em_1',
          num: 1,
          title: 'School Students and Roll Numbers',
          concept: 'Domain and Range',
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
      subtitle: 'பாடம் 1 • முதலில் நீங்களே யோசித்துப் பாருங்கள்! விடை தேவையெனில் "விடையைக் காட்டு" அல்லது "ஆசிரியர் விளக்கம்" அழுத்தவும்.',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m1_tm_1',
          num: 1,
          title: 'பள்ளி மாணவர்களும் வருகைப் பதிவு எண்களும் (Roll Numbers)',
          concept: 'மதிப்பகம் மற்றும் வீச்சகம் (Domain & Range)',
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
      subtitle: 'Chapter 2 • Think First! Answers stay hidden until you tap Show Answer or Teacher Explains.',
      revTitle: 'Chapter 2 – Case Study Revision',
      disclaimer: 'These are additional learning questions, not copied from the textbook or claimed as public examination questions. They are designed to improve understanding and application.',
      cases: [
        {
          id: 'cs_m2_em_1',
          num: 1,
          title: 'Packing Mangoes in Crates',
          concept: "Euclid's Division Lemma & HCF",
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
      subtitle: 'பாடம் 2 • முதலில் நீங்களே யோசித்துப் பாருங்கள்! விடை தேவையெனில் "விடையைக் காட்டு" அல்லது "ஆசிரியர் விளக்கம்" அழுத்தவும்.',
      revTitle: 'பாடம் 2 – சூழ்நிலை வினாக்கள் திருப்புதல்',
      disclaimer: 'இவை புரிதலையும் பயன்பாட்டுத் திறனையும் வளர்ப்பதற்காக உருவாக்கப்பட்ட கூடுதல் கற்றல் வினாக்கள்; பாடப்புத்தகத்திலிருந்து நகலெடுக்கப்பட்டவை அல்ல, அரசுப் பொதுத்தேர்வு வினாக்களாகக் கூறப்பட்டவையும் அல்ல.',
      cases: [
        {
          id: 'cs_m2_tm_1',
          num: 1,
          title: 'மாம்பழங்களைப் பெட்டிகளில் அடுக்குதல் (Mango Crates)',
          concept: 'யூக்ளிடின் வகுத்தல் துணைத்தேற்றம் & மீ.பொ.வ (HCF)',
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
      .replace(/≡/g, isEn ? ' is congruent to ' : ' ஒருங்கிசைவு ')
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
    const heading = isEm ? 'Case Study Questions (Think & Learn)' : 'சூழ்நிலை வினாக்கள் (Case Study — யோசித்து விடை காண்க)';
    const desc = isEm
      ? 'Answers are hidden so you think first. Tap Show Answer or Teacher Explains when ready!'
      : 'நீங்களே யோசிக்கும் வகையில் விடைகள் மறைக்கப்பட்டுள்ளன. தேவைப்படும்போது விடையைக் காட்டு அல்லது ஆசிரியர் விளக்கம் அழுத்தவும்!';
    const btnLbl = isEm ? `🎯 Open ${pack.cases.length} Case Studies` : `🎯 ${pack.cases.length} சூழ்நிலை வினாக்களைத் திறக்க`;
    return `
      <div class="sam-cs-banner">
        <div style="flex:1;min-width:220px;">
          <div style="font-size:15px;font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span>🧩 ${heading}</span>
            <span style="background:#fde047;color:#713f12;font-size:11px;font-weight:800;padding:2px 8px;border-radius:8px;">${pack.cases.length} Case Studies • ${pack.cases.reduce((n,c)=>n+c.questions.length,0)} Qs</span>
          </div>
          <div style="font-size:12px;color:#ccfbf1;margin-top:3px;font-weight:600;">${desc}</div>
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
    document.getElementById('samCsTitle').textContent = pack.title;
    document.getElementById('samCsSub').textContent = pack.subtitle;

    const isEm = pack.isEm;
    let html = `<div class="sam-cs-note">ℹ️ ${pack.disclaimer}</div>`;
    pack.cases.forEach((c) => {
      const tableHtml = c.table ? `
        <table class="sam-cs-table">
          <tr>${c.table.headers.map(h => `<th>${h}</th>`).join('')}</tr>
          ${c.table.rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}
        </table>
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
