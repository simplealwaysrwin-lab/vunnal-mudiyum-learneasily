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
    let text = String(rawHtml || '')
      .replace(/<span class="cs-frac">\s*<span>([\s\S]*?)<\/span>\s*<span>([\s\S]*?)<\/span>\s*<\/span>/gi, lang === 'en-IN' ? ' $1 by $2 ' : ' $1 கீழ் $2 ')
      .replace(/₹/g, lang === 'en-IN' ? ' rupees ' : ' ரூபாய் ')
      .replace(/°C/g, lang === 'en-IN' ? ' degrees Celsius ' : ' டிகிரி செல்சியஸ் ')
      .replace(/°F/g, lang === 'en-IN' ? ' degrees Fahrenheit ' : ' டிகிரி ஃபாரன்ஹீட் ');
    if (window.teacherAudioPlayer && typeof window.teacherAudioPlayer.formatMathForSpeech === 'function') {
      return window.teacherAudioPlayer.formatMathForSpeech(text, lang);
    }
    return text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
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
            ⚡ ${isEm ? 'Chapter 1 – Case Study Revision' : 'பாடம் 1 – சூழ்நிலை வினாக்கள் திருப்புதல்'}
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
