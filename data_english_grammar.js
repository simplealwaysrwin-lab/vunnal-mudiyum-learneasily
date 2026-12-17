/**
 * 10th Standard English Grammar — Dedicated Interactive Question Bank
 * Tamil Nadu Samacheer Kalvi Syllabus
 *
 * Easy to extend: append a new topic object to `ENGLISH_GRAMMAR_DATA.topics`
 * following the same structure:
 *   - id, number, title, shortTitle, icon, accent, summary
 *   - intro (explanation paragraphs, bullet points, table, rules)
 *   - practiceSectionTitle, practiceQuestions ([{ id, prompt, sentence, answer, explanation }])
 *   - examPractice ({ title, subtitle, badge, buttonLabel, questions: [{ id, q, options, ans, explanation }] })
 *   - voiceNarration ({ title, text })
 */
(function (global) {
  'use strict';

  const ENGLISH_GRAMMAR_DATA = {
    title: '10th Standard – English Grammar',
    subtitle: 'Separate Grammar Section • Simple Explanations, Practice Questions, Interactive Tests & Teacher Voice Narration',
    topics: [
      {
        id: 'parts_of_speech',
        number: 1,
        title: 'Topic 1: Parts of Speech',
        shortTitle: 'Parts of Speech',
        icon: '🧩',
        accent: '#2563eb',
        summary: 'Learn the 8 main parts of speech with meanings, examples, 10 practice questions, 5 MCQs, and Teacher Voice Narration.',
        intro: {
          heading: 'Simple Explanation',
          description: 'Parts of Speech are the different types of words used in a sentence. There are eight main parts of speech.',
          table: {
            caption: 'Eight Main Parts of Speech',
            headers: ['Part of Speech', 'Meaning', 'Example'],
            rows: [
              ['Noun', 'Name of a person, place or thing', 'Ravi, Chennai'],
              ['Pronoun', 'Used instead of a noun', 'He, She, They'],
              ['Verb', 'Shows an action or state', 'Run, Eat, Is'],
              ['Adjective', 'Describes a noun', 'Beautiful, Tall'],
              ['Adverb', 'Describes a verb, adjective or another adverb', 'Slowly, Very'],
              ['Preposition', 'Shows position or relationship', 'In, On, Under'],
              ['Conjunction', 'Joins words or sentences', 'And, But, Because'],
              ['Interjection', 'Expresses sudden feelings', 'Wow!, Alas!']
            ]
          },
          rulesHeading: '',
          rules: []
        },
        practiceSectionTitle: 'A. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'pos_p1',
            prompt: 'Identify the noun in the sentence:',
            sentence: 'Chennai is a beautiful city.',
            answer: 'Chennai, city.',
            explanation: 'Both are naming words.'
          },
          {
            id: 'pos_p2',
            prompt: 'Identify the pronoun:',
            sentence: 'She is reading a book.',
            answer: 'She.',
            explanation: "She is used instead of a person's name."
          },
          {
            id: 'pos_p3',
            prompt: 'Identify the verb:',
            sentence: 'The children are playing football.',
            answer: 'Are playing.',
            explanation: 'It shows the action performed by the children.'
          },
          {
            id: 'pos_p4',
            prompt: 'Identify the adjective:',
            sentence: 'Ravi is an intelligent boy.',
            answer: 'Intelligent.',
            explanation: "It describes the noun 'boy'."
          },
          {
            id: 'pos_p5',
            prompt: 'Identify the adverb:',
            sentence: 'The tortoise walks slowly.',
            answer: 'Slowly.',
            explanation: 'It tells us how the tortoise walks.'
          },
          {
            id: 'pos_p6',
            prompt: 'Identify the preposition:',
            sentence: 'The cat is under the table.',
            answer: 'Under.',
            explanation: 'It shows the position of the cat.'
          },
          {
            id: 'pos_p7',
            prompt: 'Identify the conjunction:',
            sentence: 'Rani and Meena are friends.',
            answer: 'And.',
            explanation: 'It joins two names.'
          },
          {
            id: 'pos_p8',
            prompt: 'Identify the interjection:',
            sentence: 'Wow! What a beautiful painting!',
            answer: 'Wow!',
            explanation: 'It expresses a feeling of surprise or admiration.'
          },
          {
            id: 'pos_p9',
            prompt: 'Identify the adjective:',
            sentence: 'The old man walks with a stick.',
            answer: 'Old.',
            explanation: "It describes the noun 'man'."
          },
          {
            id: 'pos_p10',
            prompt: 'Identify the adverb:',
            sentence: 'The student answered correctly.',
            answer: 'Correctly.',
            explanation: 'It tells us how the student answered.'
          }
        ],
        examPractice: {
          title: 'B. Additional Exam Practice',
          subtitle: 'Choose the correct answer',
          badge: '5 Questions',
          buttonLabel: 'Check My Answers',
          questions: [
            {
              id: 'pos_m1',
              q: 'Which part of speech describes a noun?',
              options: ['Verb', 'Adjective', 'Adverb', 'Conjunction'],
              ans: 1,
              explanation: 'An adjective describes a noun (e.g., beautiful city, tall boy).'
            },
            {
              id: 'pos_m2',
              q: "Choose the pronoun: 'They went to school.'",
              options: ['Went', 'School', 'They', 'To'],
              ans: 2,
              explanation: "'They' is used instead of the names of people, so it is a pronoun."
            },
            {
              id: 'pos_m3',
              q: "Identify the preposition: 'The book is on the desk.'",
              options: ['Book', 'Is', 'On', 'Desk'],
              ans: 2,
              explanation: "'On' shows the position of the book in relation to the desk."
            },
            {
              id: 'pos_m4',
              q: 'Which word is an interjection?',
              options: ['Because', 'Alas!', 'Under', 'Quickly'],
              ans: 1,
              explanation: "'Alas!' expresses a sudden feeling of sorrow or regret."
            },
            {
              id: 'pos_m5',
              q: "Identify the verb: 'Birds fly in the sky.'",
              options: ['Birds', 'Fly', 'Sky', 'The'],
              ans: 1,
              explanation: "'Fly' is the action word performed by the birds."
            }
          ]
        },
        voiceNarration: {
          title: 'C. Teacher Voice Narration',
          text: 'Dear students, every word in English has a particular function. A naming word is called a noun. A word used instead of a noun is called a pronoun. An action word is called a verb. A describing word is called an adjective. An adverb explains how an action happens. A preposition shows position. A conjunction joins words or sentences. An interjection expresses sudden feelings. Learn these eight parts of speech with examples.'
        }
      },
      {
        id: 'tenses',
        number: 2,
        title: 'Topic 2: Tenses',
        shortTitle: 'Tenses',
        icon: '⏳',
        accent: '#059669',
        summary: 'Present, Past, and Future tenses with the 4-form table, rules A–I, 10 practice questions, 5-mark Mini Test, and Teacher Voice Narration.',
        intro: {
          heading: '1. What are Tenses?',
          description: 'Tense tells us when an action takes place.',
          pointsHeading: 'There are three main tenses:',
          points: [
            'Present Tense – Action happening now.',
            'Past Tense – Action that happened already.',
            'Future Tense – Action that will happen later.'
          ],
          table: {
            caption: 'Each tense has four forms.',
            headers: ['Form', 'Present', 'Past', 'Future'],
            rows: [
              ['Simple', 'I write', 'I wrote', 'I will write'],
              ['Continuous', 'I am writing', 'I was writing', 'I will be writing'],
              ['Perfect', 'I have written', 'I had written', 'I will have written'],
              ['Perfect Continuous', 'I have been writing', 'I had been writing', 'I will have been writing']
            ]
          },
          rulesHeading: '2. Important Rules and Examples',
          rules: [
            {
              label: 'A',
              name: 'Simple Present Tense',
              formula: 'Subject + V1 (add s/es for he, she, it).',
              examples: ['He plays cricket.', 'They play cricket.']
            },
            {
              label: 'B',
              name: 'Simple Past Tense',
              formula: 'Subject + V2.',
              examples: ['She went to school.', 'They played football.']
            },
            {
              label: 'C',
              name: 'Simple Future Tense',
              formula: 'Subject + will + V1.',
              examples: ['I will study tomorrow.', 'He will come next week.']
            },
            {
              label: 'D',
              name: 'Present Continuous Tense',
              formula: 'Subject + am/is/are + V-ing.',
              examples: ['I am reading.', 'They are playing.']
            },
            {
              label: 'E',
              name: 'Past Continuous Tense',
              formula: 'Subject + was/were + V-ing.',
              examples: ['She was cooking.', 'They were sleeping.']
            },
            {
              label: 'F',
              name: 'Future Continuous Tense',
              formula: 'Subject + will be + V-ing.',
              examples: ['I will be studying.', 'They will be travelling.']
            },
            {
              label: 'G',
              name: 'Present Perfect Tense',
              formula: 'Subject + has/have + V3.',
              examples: ['She has completed her homework.', 'They have finished the work.']
            },
            {
              label: 'H',
              name: 'Past Perfect Tense',
              formula: 'Subject + had + V3.',
              examples: ['The train had left before we reached the station.']
            },
            {
              label: 'I',
              name: 'Future Perfect Tense',
              formula: 'Subject + will have + V3.',
              examples: ['She will have completed the work by tomorrow.']
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'ten_p1',
            prompt: 'Fill in the blank:',
            sentence: 'He _____ to school every day. (go/goes)',
            answer: 'goes.',
            explanation: "He is a singular subject. In simple present tense, we add 's' or 'es' to the verb."
          },
          {
            id: 'ten_p2',
            prompt: 'Fill in the blank:',
            sentence: 'They _____ cricket yesterday. (play/played)',
            answer: 'played.',
            explanation: 'Yesterday indicates past tense.'
          },
          {
            id: 'ten_p3',
            prompt: 'Fill in the blank:',
            sentence: 'I _____ visit Chennai tomorrow. (will/would)',
            answer: 'will.',
            explanation: 'Tomorrow indicates future tense.'
          },
          {
            id: 'ten_p4',
            prompt: 'Fill in the blank:',
            sentence: 'She _____ cooking now. (is/are)',
            answer: 'is.',
            explanation: "She takes 'is' in the present continuous tense."
          },
          {
            id: 'ten_p5',
            prompt: 'Fill in the blank:',
            sentence: 'The children _____ playing when it started raining. (was/were)',
            answer: 'were.',
            explanation: "Children is plural, so we use 'were'."
          },
          {
            id: 'ten_p6',
            prompt: 'Fill in the blank:',
            sentence: 'I _____ completed my homework. (has/have)',
            answer: 'have.',
            explanation: "We use 'have' with I."
          },
          {
            id: 'ten_p7',
            prompt: 'Fill in the blank:',
            sentence: 'He _____ already left before I arrived. (has/had)',
            answer: 'had.',
            explanation: 'The earlier past action takes past perfect tense.'
          },
          {
            id: 'ten_p8',
            prompt: 'Fill in the blank:',
            sentence: 'She will _____ finished the project by Monday. (has/have)',
            answer: 'have.',
            explanation: "Future perfect tense uses 'will have + V3'."
          },
          {
            id: 'ten_p9',
            prompt: 'Change into past tense:',
            sentence: 'She sings a song.',
            answer: 'She sang a song.',
            explanation: "The past form of 'sing' is 'sang'."
          },
          {
            id: 'ten_p10',
            prompt: 'Change into future tense:',
            sentence: 'They are playing football.',
            answer: 'They will be playing football.',
            explanation: 'The sentence is changed into future continuous tense.'
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Correct Answer',
          subtitle: 'Tenses – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'ten_m1',
              q: 'My father _____ to office every day.',
              options: ['go', 'goes', 'going', 'gone'],
              ans: 1,
              explanation: "'Every day' shows simple present tense, and 'My father' is singular, so we use 'goes'."
            },
            {
              id: 'ten_m2',
              q: 'She _____ a letter yesterday.',
              options: ['writes', 'write', 'wrote', 'writing'],
              ans: 2,
              explanation: "'Yesterday' shows simple past tense. The past form (V2) of 'write' is 'wrote'."
            },
            {
              id: 'ten_m3',
              q: 'I _____ watching television now.',
              options: ['am', 'is', 'are', 'were'],
              ans: 0,
              explanation: "In present continuous tense, 'I' always takes 'am'."
            },
            {
              id: 'ten_m4',
              q: 'They _____ completed the work.',
              options: ['has', 'have', 'is', 'was'],
              ans: 1,
              explanation: "'They' is plural, so present perfect tense uses 'have + V3'."
            },
            {
              id: 'ten_m5',
              q: 'We _____ visit our grandparents tomorrow.',
              options: ['visited', 'will', 'visits', 'visiting'],
              ans: 1,
              explanation: "'Tomorrow' shows simple future tense, which uses 'will + V1'."
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, tense tells us when an action happens. There are three main tenses: present, past and future. Present means now or regularly. Past means an action that has already happened. Future means an action that will happen later. Remember the verb forms: V1 is the base form, V2 is the past form and V3 is the past participle. Learn the helping verbs carefully. They help you identify the correct tense in examination questions.'
        }
      },
      {
        id: 'articles',
        number: 3,
        title: 'Topic 3: Articles',
        shortTitle: 'Articles',
        icon: '📰',
        accent: '#7c3aed',
        summary: 'Master a, an, the, and zero article using vowel/consonant sounds, rules A–D, 10 practice questions, 5 MCQs, and Teacher Voice Narration.',
        intro: {
          heading: '1. What are Articles?',
          description: 'Articles are short words placed before nouns to show whether we mean a general item or a specific one. Choose "a" or "an" by the STARTING SOUND of the next word, not just its first letter!',
          pointsHeading: 'There are two types of articles:',
          points: [
            'Indefinite Articles (a, an) – Used before singular countable nouns mentioned for the first time or in general.',
            'Definite Article (the) – Used before a specific, already mentioned, or unique noun.'
          ],
          table: {
            caption: 'Quick Guide to Using a, an, the, and No Article',
            headers: ['Article', 'When to Use', 'Examples'],
            rows: [
              ['a', 'Singular countable noun starting with a consonant SOUND', 'a book, a university ("yu"), a one-rupee coin ("wa")'],
              ['an', 'Singular countable noun starting with a vowel SOUND', 'an apple, an hour (silent h), an honest man, an MLA ("em")'],
              ['the', 'Specific noun, unique thing, superlative, ordinal, river, ocean, holy book, newspaper', 'the sun, the tallest boy, the first prize, the Cauvery, the Hindu'],
              ['No article (Zero)', 'General plural/uncountable nouns, proper names, languages, sports, meals', 'Water is essential. Ravi plays cricket. She speaks Tamil.']
            ]
          },
          rulesHeading: '2. Important Rules and Examples',
          rules: [
            {
              label: 'A',
              name: 'Use "a" for Consonant Sounds',
              formula: 'a + singular noun with consonant sound (includes "yu" and "wa" sounds).',
              examples: ['He studies at a university.', 'She gave me a one-rupee coin.']
            },
            {
              label: 'B',
              name: 'Use "an" for Vowel Sounds',
              formula: 'an + singular noun with vowel sound (includes silent "h" and acronyms like MLA, MP, SMS).',
              examples: ['We waited for an hour.', 'Her uncle is an MLA.']
            },
            {
              label: 'C',
              name: 'Use "the" for Specific & Unique Nouns',
              formula: 'the + unique object / superlative / ordinal / river / musical instrument / second mention.',
              examples: ['The earth revolves around the sun.', 'Mount Everest is the highest peak.']
            },
            {
              label: 'D',
              name: 'Omit Articles (Zero Article)',
              formula: 'No article before names of people, cities, languages, subjects, sports, or general plurals.',
              examples: ['Chennai is in Tamil Nadu.', 'Children love milk.']
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'art_p1',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'He is _____ honest man.',
            answer: 'an',
            explanation: "The 'h' in 'honest' is silent, so the word begins with the vowel sound 'o'."
          },
          {
            id: 'art_p2',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'My sister studies in _____ university in Madurai.',
            answer: 'a',
            explanation: "'University' starts with the consonant sound 'yu' (/juː/), so we use 'a'."
          },
          {
            id: 'art_p3',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: '_____ sun rises in the east.',
            answer: 'The',
            explanation: "The sun is a unique heavenly body, so we always use 'the'."
          },
          {
            id: 'art_p4',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'She waited for _____ hour at the bus stop.',
            answer: 'an',
            explanation: "The 'h' in 'hour' is silent; it begins with a vowel sound."
          },
          {
            id: 'art_p5',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'I saw _____ one-eyed beggar near the gate.',
            answer: 'a',
            explanation: "'One' begins with the consonant sound 'wa' (/wʌn/), so 'a' is correct."
          },
          {
            id: 'art_p6',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'Ravi is _____ tallest boy in our class.',
            answer: 'the',
            explanation: "Superlative adjectives like 'tallest' always take 'the'."
          },
          {
            id: 'art_p7',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'Take _____ umbrella; it looks like rain.',
            answer: 'an',
            explanation: "'Umbrella' begins with the vowel sound 'uh' (/ʌ/), so we use 'an'."
          },
          {
            id: 'art_p8',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'He bought a pen. _____ pen writes very smoothly.',
            answer: 'The',
            explanation: "When a noun is mentioned a second time, it becomes specific, so we use 'the'."
          },
          {
            id: 'art_p9',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'Her brother is _____ MLA from our constituency.',
            answer: 'an',
            explanation: "'MLA' begins with the vowel sound 'em' (/em/), so it takes 'an'."
          },
          {
            id: 'art_p10',
            prompt: 'Fill in the blank with a suitable article:',
            sentence: 'Priya loves to play _____ violin every evening.',
            answer: 'the',
            explanation: "Names of musical instruments take 'the' when we talk about playing them."
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Correct Article',
          subtitle: 'Articles – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'art_m1',
              q: 'He met _____ European tourist near the temple.',
              options: ['a', 'an', 'the', 'no article'],
              ans: 0,
              explanation: "'European' starts with the consonant sound 'yu', so it takes 'a'."
            },
            {
              id: 'art_m2',
              q: 'Please wait for _____ minute.',
              options: ['an', 'a', 'the', 'no article'],
              ans: 1,
              explanation: "'Minute' is a singular countable noun starting with the consonant sound 'm'."
            },
            {
              id: 'art_m3',
              q: '_____ Ganga is a sacred river in India.',
              options: ['A', 'An', 'No article', 'The'],
              ans: 3,
              explanation: "Names of rivers always take the definite article 'the'."
            },
            {
              id: 'art_m4',
              q: 'Kalai is _____ M.A. in English Literature.',
              options: ['a', 'the', 'an', 'no article'],
              ans: 2,
              explanation: "'M.A.' starts with the vowel sound 'em', so 'an' is correct."
            },
            {
              id: 'art_m5',
              q: 'We usually play _____ cricket on Sundays.',
              options: ['a', 'no article', 'an', 'the'],
              ans: 1,
              explanation: 'Names of sports and games do not take an article.'
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, articles are very easy when you listen to the starting sound of the word. Use a before consonant sounds like a book, a university, and a one-rupee coin. Use an before vowel sounds like an apple, an hour, an honest man, and an M L A. Use the for specific nouns, unique things like the sun and the moon, rivers, newspapers, superlatives, and musical instruments. Do not use any article before general plurals, people’s names, languages, or games. Always say the word aloud in your mind before choosing!'
        }
      },
      {
        id: 'prepositions',
        number: 4,
        title: 'Topic 4: Prepositions',
        shortTitle: 'Prepositions',
        icon: '📍',
        accent: '#d97706',
        summary: 'Learn prepositions of place, time, movement, and common fixed pairs with tables, 10 practice Q&As, 5 MCQs, and Teacher Voice Narration.',
        intro: {
          heading: '1. What are Prepositions?',
          description: 'A preposition is a word placed before a noun or pronoun to show its relationship with another word — usually place, time, direction, or cause.',
          pointsHeading: 'Main uses of prepositions:',
          points: [
            'Place / Position – in, on, at, under, over, behind, between, among, beside.',
            'Time – at (clock time), on (day/date), in (month/year/season), since, for, by.',
            'Direction / Agent – into, onto, across, through, to, from, by, with.'
          ],
          table: {
            caption: 'High-Scoring Preposition Rules (Place & Time)',
            headers: ['Preposition', 'Usage Rule', 'Examples'],
            rows: [
              ['at', 'Exact clock time, night, small point/address', 'at 6 a.m., at noon, at the bus stop'],
              ['on', 'Days, dates, surfaces', 'on Monday, on 15th August, on the table'],
              ['in', 'Months, years, seasons, cities/countries, enclosed space', 'in June, in 2026, in Chennai, in the box'],
              ['since / for', 'since = starting point of time; for = total duration', 'since 2020, since Monday | for 3 hours, for 2 years'],
              ['between / among', 'between = two items; among = three or more items', 'between Ravi and Arun | among the students'],
              ['by / with', 'by = doer or transport; with = tool/instrument', 'written by Tagore, by bus | cut with a knife']
            ]
          },
          rulesHeading: '2. Important Fixed Prepositions & Contrasts',
          rules: [
            {
              label: 'A',
              name: 'Time Triangle: AT → ON → IN',
              formula: 'at (specific hour) | on (day/date) | in (month/year/long period).',
              examples: ['The exam starts at 10 a.m. on Monday in March.']
            },
            {
              label: 'B',
              name: 'SINCE vs FOR',
              formula: 'since + exact starting point | for + length of time.',
              examples: ['She has lived here since 2019.', 'He waited for two hours.']
            },
            {
              label: 'C',
              name: 'IN vs INTO',
              formula: 'in = position inside | into = movement from outside to inside.',
              examples: ['The frogs are in the pond.', 'He jumped into the pool.']
            },
            {
              label: 'D',
              name: 'Common Exam Fixed Pairs',
              formula: 'good at | afraid of | fond of | agree with (person) | listen to | proud of.',
              examples: ['Meena is good at maths.', 'He is afraid of snakes.']
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'prep_p1',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'The train arrives _____ 6:30 a.m.',
            answer: 'at',
            explanation: "Exact clock time always takes 'at'."
          },
          {
            id: 'prep_p2',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'Our school reopens _____ Monday.',
            answer: 'on',
            explanation: "Days of the week always take 'on'."
          },
          {
            id: 'prep_p3',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'We usually have holidays _____ May.',
            answer: 'in',
            explanation: "Months, years, and seasons take 'in'."
          },
          {
            id: 'prep_p4',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'It has been raining _____ morning.',
            answer: 'since',
            explanation: "'Morning' is a starting point of time, so we use 'since'."
          },
          {
            id: 'prep_p5',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'They have been studying _____ two hours.',
            answer: 'for',
            explanation: "'Two hours' is a period (duration) of time, so we use 'for'."
          },
          {
            id: 'prep_p6',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'Share the sweets _____ Arun and Bala.',
            answer: 'between',
            explanation: "When only two people are mentioned, we use 'between'."
          },
          {
            id: 'prep_p7',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'The teacher distributed the prizes _____ the winners.',
            answer: 'among',
            explanation: "For more than two people, we use 'among'."
          },
          {
            id: 'prep_p8',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'The boy jumped _____ the river to save the dog.',
            answer: 'into',
            explanation: "Movement from outside to inside requires 'into'."
          },
          {
            id: 'prep_p9',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'Kavya cut the apple _____ a sharp knife.',
            answer: 'with',
            explanation: "We use 'with' for the tool or instrument used to perform an action."
          },
          {
            id: 'prep_p10',
            prompt: 'Fill in the blank with a suitable preposition:',
            sentence: 'My friend is very good _____ science.',
            answer: 'at',
            explanation: "The fixed expression for skill or ability is 'good at'."
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Correct Preposition',
          subtitle: 'Prepositions – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'prep_m1',
              q: 'India got independence _____ 15th August 1947.',
              options: ['in', 'on', 'at', 'by'],
              ans: 1,
              explanation: "Specific dates always take the preposition 'on'."
            },
            {
              id: 'prep_m2',
              q: 'The cat hid _____ the bed during the storm.',
              options: ['under', 'among', 'since', 'into'],
              ans: 0,
              explanation: "'Under' shows a position directly beneath the bed."
            },
            {
              id: 'prep_m3',
              q: 'He has worked in this school _____ 2018.',
              options: ['for', 'from', 'at', 'since'],
              ans: 3,
              explanation: "'2018' is a starting point of time, so we use 'since'."
            },
            {
              id: 'prep_m4',
              q: 'We travelled to Ooty _____ bus.',
              options: ['with', 'in', 'by', 'on'],
              ans: 2,
              explanation: "Modes of transport without an article take 'by' (by bus, by train, by car)."
            },
            {
              id: 'prep_m5',
              q: 'Are you afraid _____ walking in the dark?',
              options: ['of', 'at', 'with', 'for'],
              ans: 0,
              explanation: "The fixed adjective-preposition pair is 'afraid of'."
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, prepositions tell us where, when, and how things are connected. Remember the golden time rule: at for exact clock time, on for days and dates, and in for months, years, and seasons. Use since for a starting point like since 2020, and for for a duration like for three hours. Use between for two people, and among for more than two. Use into when there is movement inside. Also learn common fixed pairs such as good at, afraid of, proud of, and fond of — they appear very often in exams!'
        }
      },
      {
        id: 'conjunctions',
        number: 5,
        title: 'Topic 5: Conjunctions',
        shortTitle: 'Conjunctions',
        icon: '🔗',
        accent: '#0891b2',
        summary: 'Join words and sentences cleanly using Coordinating (FANBOYS), Subordinating, and Correlative conjunctions with 10 Q&As and 5 MCQs.',
        intro: {
          heading: '1. What are Conjunctions?',
          description: 'A conjunction is a joining word (linker) that connects words, phrases, or clauses to make smooth, meaningful sentences.',
          pointsHeading: 'There are three main types of conjunctions:',
          points: [
            'Coordinating Conjunctions (FANBOYS) – for, and, nor, but, or, yet, so (join equal parts).',
            'Subordinating Conjunctions – because, although, though, if, unless, when, while, until, before, after, as soon as.',
            'Correlative Conjunctions (always in pairs) – either…or, neither…nor, both…and, not only…but also.'
          ],
          table: {
            caption: 'Common Conjunctions by Meaning',
            headers: ['Relationship', 'Conjunctions', 'Example'],
            rows: [
              ['Addition', 'and, both…and, not only…but also', 'She sings and dances gracefully.'],
              ['Contrast', 'but, yet, although, though, even though', 'Though he ran fast, he missed the bus.'],
              ['Reason / Cause', 'because, as, since, for', 'We stayed indoors because it rained.'],
              ['Result', 'so, therefore', 'He studied well, so he scored high marks.'],
              ['Choice', 'or, either…or, neither…nor', 'Either take the bus or walk home.'],
              ['Condition / Time', 'if, unless, when, while, until, before, after, as soon as', 'Wait here until I return.']
            ]
          },
          rulesHeading: '2. Important Rules and Exam Tips',
          rules: [
            {
              label: 'A',
              name: 'Do NOT Mix "Although" and "but"',
              formula: 'Use "Although / Though" OR "but" — never both in the same sentence.',
              examples: ['Correct: Although he was tired, he finished his homework.', 'Correct: He was tired, but he finished his homework.']
            },
            {
              label: 'B',
              name: '"Unless" Means "If … not"',
              formula: 'Do not add "not" inside the unless-clause.',
              examples: ['Unless you study hard, you will not pass.']
            },
            {
              label: 'C',
              name: 'Paired (Correlative) Conjunctions',
              formula: 'either → or | neither → nor | not only → but also | both → and.',
              examples: ['Neither Ravi nor his brother came to the party.']
            },
            {
              label: 'D',
              name: 'Reason ("because") vs Result ("so")',
              formula: 'Result + because + Reason  |  Reason + so + Result.',
              examples: ['She was late because the bus broke down.', 'The bus broke down, so she was late.']
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'conj_p1',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: 'Rani _____ Meena are best friends.',
            answer: 'and',
            explanation: "'And' joins two equal nouns showing addition."
          },
          {
            id: 'conj_p2',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: 'He worked hard, _____ he failed to reach the target.',
            answer: 'but',
            explanation: "'But' shows contrast between hard work and failure."
          },
          {
            id: 'conj_p3',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: 'I stayed at home _____ it was raining heavily.',
            answer: 'because',
            explanation: "'Because' introduces the reason for staying at home."
          },
          {
            id: 'conj_p4',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: 'It was raining heavily, _____ we cancelled the picnic.',
            answer: 'so',
            explanation: "'So' introduces the result of the heavy rain."
          },
          {
            id: 'conj_p5',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: '_____ he is poor, he is very honest.',
            answer: 'Although (or Though)',
            explanation: "'Although' shows contrast between being poor and being honest."
          },
          {
            id: 'conj_p6',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: '_____ you practise daily, you cannot win the match.',
            answer: 'Unless',
            explanation: "'Unless' means 'if you do not', expressing a negative condition."
          },
          {
            id: 'conj_p7',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: 'You can take _____ tea _____ coffee.',
            answer: 'either … or',
            explanation: "'Either…or' gives a choice between two items."
          },
          {
            id: 'conj_p8',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: '_____ the captain _____ the players attended the meeting.',
            answer: 'Neither … nor (or Both … and)',
            explanation: "Both pairs match the grammar! 'Neither…nor' means none of them attended; 'Both…and' means everyone attended."
          },
          {
            id: 'conj_p9',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: 'Please wait here _____ the doctor calls you.',
            answer: 'until',
            explanation: "'Until' means 'up to the time that'."
          },
          {
            id: 'conj_p10',
            prompt: 'Fill in the blank with a suitable conjunction:',
            sentence: '_____ the bell rang, the students rushed out.',
            answer: 'As soon as',
            explanation: "'As soon as' shows one action happened immediately after another."
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Correct Conjunction',
          subtitle: 'Conjunctions – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'conj_m1',
              q: '_____ she woke up late, she reached school on time.',
              options: ['Because', 'So', 'Though', 'Unless'],
              ans: 2,
              explanation: "Waking up late and reaching on time are contrasting ideas, so 'Though' is correct."
            },
            {
              id: 'conj_m2',
              q: 'Work carefully _____ you will make mistakes.',
              options: ['and', 'or', 'because', 'while'],
              ans: 1,
              explanation: "'Or' warns of the alternative negative result (otherwise)."
            },
            {
              id: 'conj_m3',
              q: 'He is not only clever _____ also hardworking.',
              options: ['but', 'and', 'or', 'so'],
              ans: 0,
              explanation: "The fixed correlative pair is 'not only … but also'."
            },
            {
              id: 'conj_m4',
              q: 'Don’t disturb him _____ he is studying.',
              options: ['so', 'but', 'unless', 'while'],
              ans: 3,
              explanation: "'While' connects an ongoing action ('is studying') with another action."
            },
            {
              id: 'conj_m5',
              q: 'She passed with distinction _____ she studied sincerely.',
              options: ['because', 'although', 'yet', 'nor'],
              ans: 0,
              explanation: "'Because' clearly introduces the reason she passed with distinction."
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, conjunctions are bridge words that join ideas together. Remember FANBOYS for coordinating conjunctions: for, and, nor, but, or, yet, and so. Use because for reason, so for result, although or though for contrast, and unless for if not. Never use although and but together in the same sentence! And always keep paired conjunctions together: either with or, neither with nor, and not only with but also.'
        }
      },
      {
        id: 'active_passive',
        number: 6,
        title: 'Topic 6: Active Voice and Passive Voice',
        shortTitle: 'Active & Passive',
        icon: '🔄',
        accent: '#dc2626',
        summary: 'Convert sentences smoothly between Active and Passive Voice across all major tenses, modals, and imperatives with 10 Q&As and 5 MCQs.',
        intro: {
          heading: '1. Active vs Passive Voice',
          description: 'In Active Voice, the subject performs the action ("Ravi wrote a letter"). In Passive Voice, the object becomes the focus and receives the action ("A letter was written by Ravi").',
          pointsHeading: 'Four Golden Steps (Active → Passive):',
          points: [
            'Step 1: Move the OBJECT to the front (new subject).',
            'Step 2: Add the correct "be" verb matching the original tense and new subject.',
            'Step 3: Always change the main verb into V3 (Past Participle).',
            'Step 4: Add "by + original subject" (change pronouns: I → me, he → him, she → her, we → us, they → them).'
          ],
          table: {
            caption: 'Tense-by-Tense Active to Passive Table',
            headers: ['Tense', 'Active Structure', 'Passive Structure', 'Example (Passive)'],
            rows: [
              ['Simple Present', 'V1 / V1+s', 'am / is / are + V3', 'A song is sung by her.'],
              ['Present Continuous', 'am/is/are + V-ing', 'am/is/are + being + V3', 'A song is being sung by her.'],
              ['Present Perfect', 'has/have + V3', 'has/have + been + V3', 'The work has been finished by him.'],
              ['Simple Past', 'V2', 'was / were + V3', 'A letter was written by Ravi.'],
              ['Past Continuous', 'was/were + V-ing', 'was/were + being + V3', 'The room was being cleaned by them.'],
              ['Past Perfect', 'had + V3', 'had + been + V3', 'The cake had been baked by Mom.'],
              ['Simple Future', 'will + V1', 'will + be + V3', 'The prize will be won by us.'],
              ['Modals', 'can/must/should + V1', 'modal + be + V3', 'Rules must be obeyed by everyone.']
            ]
          },
          rulesHeading: '2. Pronoun Changes & Special Forms',
          rules: [
            {
              label: 'A',
              name: 'Subject ↔ Object Pronouns',
              formula: 'I ↔ me | we ↔ us | he ↔ him | she ↔ her | they ↔ them | you ↔ you | it ↔ it.',
              examples: ['Active: She helps me.', 'Passive: I am helped by her.']
            },
            {
              label: 'B',
              name: 'Imperative Sentences (Commands)',
              formula: 'Let + object + be + V3  (or "You are requested to + V1" for "Please").',
              examples: ['Open the door. → Let the door be opened.', 'Please help me. → You are requested to help me.']
            },
            {
              label: 'C',
              name: 'Yes/No & Wh- Questions',
              formula: 'Keep question order; move helping verb before the new subject.',
              examples: ['Did he break the glass? → Was the glass broken by him?', 'Who wrote this? → By whom was this written?']
            },
            {
              label: 'D',
              name: 'Tenses Not Used in Passive',
              formula: 'Present/Past/Future Perfect Continuous and Future Continuous rarely form passive.',
              examples: ['Also note: Intransitive verbs (sleep, go, arrive) have no object, so no passive!']
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'ap_p1',
            prompt: 'Change into Passive Voice:',
            sentence: 'The cat chased the mouse.',
            answer: 'The mouse was chased by the cat.',
            explanation: "Simple past ('chased') changes to 'was/were + V3' ('was chased')."
          },
          {
            id: 'ap_p2',
            prompt: 'Change into Passive Voice:',
            sentence: 'She sings a lovely song.',
            answer: 'A lovely song is sung by her.',
            explanation: "Simple present ('sings') changes to 'is + V3' ('is sung'), and 'she' becomes 'her'."
          },
          {
            id: 'ap_p3',
            prompt: 'Change into Passive Voice:',
            sentence: 'They are painting the classroom.',
            answer: 'The classroom is being painted by them.',
            explanation: "Present continuous adds 'being + V3'. 'Classroom' is singular, so we use 'is being painted'."
          },
          {
            id: 'ap_p4',
            prompt: 'Change into Passive Voice:',
            sentence: 'Ravi has completed the project.',
            answer: 'The project has been completed by Ravi.',
            explanation: "Present perfect changes to 'has/have + been + V3'."
          },
          {
            id: 'ap_p5',
            prompt: 'Change into Passive Voice:',
            sentence: 'The students will plant fifty trees.',
            answer: 'Fifty trees will be planted by the students.',
            explanation: "Simple future ('will + V1') becomes 'will be + V3'."
          },
          {
            id: 'ap_p6',
            prompt: 'Change into Passive Voice:',
            sentence: 'We must follow the traffic rules.',
            answer: 'The traffic rules must be followed by us.',
            explanation: "Modal verb 'must + V1' changes to 'must be + V3'."
          },
          {
            id: 'ap_p7',
            prompt: 'Change into Passive Voice (Imperative):',
            sentence: 'Close the window.',
            answer: 'Let the window be closed.',
            explanation: "Commands take the structure 'Let + object + be + V3'."
          },
          {
            id: 'ap_p8',
            prompt: 'Change into Passive Voice (Request):',
            sentence: 'Please lend me your pen.',
            answer: 'You are requested to lend me your pen.',
            explanation: "Polite requests starting with 'Please' begin with 'You are requested to'."
          },
          {
            id: 'ap_p9',
            prompt: 'Change into Passive Voice (Question):',
            sentence: 'Who broke the vase?',
            answer: 'By whom was the vase broken?',
            explanation: "'Who' becomes 'By whom', followed by 'was + object + V3'."
          },
          {
            id: 'ap_p10',
            prompt: 'Change into Active Voice:',
            sentence: 'The cricket match was won by India.',
            answer: 'India won the cricket match.',
            explanation: "Remove 'by' and 'was'; change V3 'won' to simple past V2 'won' with 'India' as subject."
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Correct Voice Form',
          subtitle: 'Active & Passive Voice – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'ap_m1',
              q: "Passive form of 'He writes a story.'",
              options: ['A story was written by him.', 'A story is being written by him.', 'A story is written by him.', 'A story has been written by him.'],
              ans: 2,
              explanation: "Simple present ('writes') becomes 'is + V3' ('is written')."
            },
            {
              id: 'ap_m2',
              q: "Passive form of 'They were watching a movie.'",
              options: ['A movie was being watched by them.', 'A movie is being watched by them.', 'A movie was watched by them.', 'A movie had been watched by them.'],
              ans: 0,
              explanation: "Past continuous ('were watching') changes to 'was being watched' for singular 'a movie'."
            },
            {
              id: 'ap_m3',
              q: "Passive form of 'Clean the blackboard.'",
              options: ['The blackboard is cleaned.', 'Let the blackboard be cleaned.', 'You are cleaning the blackboard.', 'The blackboard will be cleaned.'],
              ans: 1,
              explanation: "An imperative command changes to 'Let + object + be + V3'."
            },
            {
              id: 'ap_m4',
              q: "Passive form of 'She has bought two books.'",
              options: ['Two books has been bought by her.', 'Two books were bought by her.', 'Two books are bought by her.', 'Two books have been bought by her.'],
              ans: 3,
              explanation: "'Two books' is plural, so present perfect passive uses 'have been bought'."
            },
            {
              id: 'ap_m5',
              q: "Active form of 'The letter will be posted by Arun.'",
              options: ['Arun posted the letter.', 'Arun posts the letter.', 'Arun will post the letter.', 'Arun has posted the letter.'],
              ans: 2,
              explanation: "'Will be + V3' reverses directly to simple future 'will + V1' ('will post')."
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, remember one golden rule of Passive Voice: Passive Voice always uses a be-verb plus V3, the past participle! Swap the subject and object, change pronouns like I to me and they to them, and keep the EXACT same tense. Present simple uses am, is, or are plus V3. Continuous adds the word being. Perfect adds the word been. Future and modals add the word be. For commands, start with Let plus object plus be plus V3. Practice this carefully for full marks!'
        }
      },
      {
        id: 'direct_indirect',
        number: 7,
        title: 'Topic 7: Direct and Indirect Speech',
        shortTitle: 'Direct & Indirect',
        icon: '💬',
        accent: '#9333ea',
        summary: 'Report statements, questions, commands, and exclamations accurately with tense backshift & time-word tables, 10 Q&As, and 5 MCQs.',
        intro: {
          heading: '1. What is Direct and Indirect Speech?',
          description: 'Direct Speech repeats the exact words of a speaker inside quotation marks (" "). Indirect (Reported) Speech reports what the speaker said in our own words without quotation marks.',
          pointsHeading: 'Four steps to convert Direct → Indirect Speech:',
          points: [
            'Remove quotation marks and choose the right linker (that / if / whether / to / wh-word).',
            'Change pronouns to match the speaker and listener (I → he/she, my → his/her, we → they).',
            'If the reporting verb is in the PAST tense ("said", "told"), shift the verb tense one step back.',
            'Change time and place words (today → that day, tomorrow → the next day, here → there).'
          ],
          table: {
            caption: 'Tense Backshift & Time-Word Changes (Past Reporting Verb)',
            headers: ['Direct Speech', 'Indirect Speech', 'Time / Place Change'],
            rows: [
              ['Simple Present (write / writes)', 'Simple Past (wrote)', 'now → then'],
              ['Present Continuous (is writing)', 'Past Continuous (was writing)', 'today → that day'],
              ['Present Perfect (has written)', 'Past Perfect (had written)', 'yesterday → the previous day'],
              ['Simple Past (wrote)', 'Past Perfect (had written)', 'tomorrow → the next day'],
              ['will / can / may', 'would / could / might', 'this / these → that / those'],
              ['must', 'had to', 'here → there | ago → before']
            ]
          },
          rulesHeading: '2. Rules by Sentence Type',
          rules: [
            {
              label: 'A',
              name: 'Statements',
              formula: 'said (that) | told + listener + that + Statement.',
              examples: ['He said, "I am busy." → He said that he was busy.']
            },
            {
              label: 'B',
              name: 'Yes/No Questions',
              formula: 'asked + (listener) + if / whether + Subject + Verb (NO question mark!).',
              examples: ['She asked, "Are you ready?" → She asked if I was ready.']
            },
            {
              label: 'C',
              name: 'Wh- Questions',
              formula: 'asked + wh-word + Subject + Verb (statement order!).',
              examples: ['He asked, "Where do you live?" → He asked where I lived.']
            },
            {
              label: 'D',
              name: 'Commands, Requests & Advice',
              formula: 'ordered / requested / advised + object + to + V1  (Negative: not to + V1).',
              examples: ['She said, "Please help me." → She requested me to help her.', 'He said, "Don’t run." → He told me not to run.']
            },
            {
              label: 'E',
              name: 'Exclamations & Universal Truths',
              formula: 'exclaimed with joy/sorrow that... | Universal truths: DO NOT change tense!',
              examples: ['The teacher said, "The sun rises in the east." → The teacher said that the sun rises in the east.']
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'di_p1',
            prompt: 'Change into Indirect Speech (Statement):',
            sentence: 'Ravi said, "I am reading a novel."',
            answer: 'Ravi said that he was reading a novel.',
            explanation: "'I' changes to 'he', and present continuous 'am reading' shifts to past continuous 'was reading'."
          },
          {
            id: 'di_p2',
            prompt: 'Change into Indirect Speech (Statement):',
            sentence: 'Meena said to me, "I will visit you tomorrow."',
            answer: 'Meena told me that she would visit me the next day.',
            explanation: "'said to' becomes 'told', 'will' becomes 'would', and 'tomorrow' becomes 'the next day'."
          },
          {
            id: 'di_p3',
            prompt: 'Change into Indirect Speech (Universal Truth):',
            sentence: 'The teacher said, "Water boils at 100°C."',
            answer: 'The teacher said that water boils at 100°C.',
            explanation: 'Scientific facts and universal truths never change their tense.'
          },
          {
            id: 'di_p4',
            prompt: 'Change into Indirect Speech (Yes/No Question):',
            sentence: 'He asked her, "Do you like music?"',
            answer: 'He asked her if she liked music.',
            explanation: "Use 'if' or 'whether' for Yes/No questions and switch to statement order with past tense 'liked'."
          },
          {
            id: 'di_p5',
            prompt: 'Change into Indirect Speech (Wh- Question):',
            sentence: 'She asked me, "Where are you going?"',
            answer: 'She asked me where I was going.',
            explanation: "Keep the wh-word 'where', remove question order, and change 'are going' to 'was going'."
          },
          {
            id: 'di_p6',
            prompt: 'Change into Indirect Speech (Command):',
            sentence: 'The captain said to the soldiers, "Stand straight."',
            answer: 'The captain ordered the soldiers to stand straight.',
            explanation: "Commands take 'ordered + object + to + V1'."
          },
          {
            id: 'di_p7',
            prompt: 'Change into Indirect Speech (Negative Command):',
            sentence: 'Mother said to me, "Do not waste water."',
            answer: 'Mother advised me not to waste water.',
            explanation: "Negative commands/advice use 'not to + V1'."
          },
          {
            id: 'di_p8',
            prompt: 'Change into Indirect Speech (Request):',
            sentence: 'Anu said to Bala, "Please give me your notes."',
            answer: 'Anu requested Bala to give her his notes.',
            explanation: "Remove 'Please' and use 'requested + listener + to + V1', matching pronouns properly."
          },
          {
            id: 'di_p9',
            prompt: 'Change into Indirect Speech (Exclamation):',
            sentence: 'They said, "Hurrah! We won the match."',
            answer: 'They exclaimed with joy that they had won the match.',
            explanation: "'Hurrah!' expresses joy, and simple past 'won' shifts back to past perfect 'had won'."
          },
          {
            id: 'di_p10',
            prompt: 'Change into Direct Speech:',
            sentence: 'He said that he had finished his work the previous day.',
            answer: 'He said, "I finished my work yesterday."',
            explanation: "'had finished' reverses to simple past 'finished', 'he' to 'I', and 'the previous day' to 'yesterday'."
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Best Reported Form',
          subtitle: 'Direct & Indirect Speech – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'di_m1',
              q: "Indirect form of: She said, \"I wrote a letter yesterday.\"",
              options: [
                'She said that she wrote a letter yesterday.',
                'She said that she had written a letter the previous day.',
                'She said that she has written a letter the previous day.',
                'She said that she was writing a letter the previous day.'
              ],
              ans: 1,
              explanation: "Simple past 'wrote' shifts to past perfect 'had written', and 'yesterday' becomes 'the previous day'."
            },
            {
              id: 'di_m2',
              q: "Indirect form of: He asked, \"Can you swim?\"",
              options: [
                'He asked if I can swim.',
                'He asked that I could swim.',
                'He asked if I could swim.',
                'He asked where I could swim.'
              ],
              ans: 2,
              explanation: "Yes/No question takes 'if', and 'can' shifts back to 'could'."
            },
            {
              id: 'di_m3',
              q: "Indirect form of: Father said, \"Honesty is the best policy.\"",
              options: [
                'Father said that honesty is the best policy.',
                'Father said that honesty was the best policy.',
                'Father asked if honesty was the best policy.',
                'Father told that honesty has been the best policy.'
              ],
              ans: 0,
              explanation: 'Proverbs and universal truths stay in the simple present tense.'
            },
            {
              id: 'di_m4',
              q: "In indirect speech, 'now' changes to _____.",
              options: ['there', 'today', 'before', 'then'],
              ans: 3,
              explanation: "The time word 'now' shifts to 'then' in indirect speech."
            },
            {
              id: 'di_m5',
              q: "Indirect form of: She said to him, \"Please sit down.\"",
              options: [
                'She ordered him sit down.',
                'She requested him to sit down.',
                'She asked him if he sat down.',
                'She said him to sit down.'
              ],
              ans: 1,
              explanation: "'Please' signals a polite request: 'requested + him + to sit down'."
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, in Direct Speech we quote the exact words inside inverted commas. In Indirect Speech we report them smoothly without inverted commas. When the reporting verb is in the past tense like said or told, shift present tense verbs one step back into past, and simple past into past perfect. Always change time words: today becomes that day, yesterday becomes the previous day, and tomorrow becomes the next day. For universal truths and proverbs, NEVER change the tense. For questions, always remove the question mark and use statement word order!'
        }
      },
      {
        id: 'degrees_of_comparison',
        number: 8,
        title: 'Topic 8: Degrees of Comparison',
        shortTitle: 'Degrees',
        icon: '📊',
        accent: '#0d9488',
        summary: 'Master Positive, Comparative, and Superlative degrees, irregular adjectives, and the 3 Samacheer transformation models with 10 Q&As and 5 MCQs.',
        intro: {
          heading: '1. What are Degrees of Comparison?',
          description: 'Adjectives and adverbs change form to compare qualities of people, places, or things. There are three degrees of comparison.',
          pointsHeading: 'The three degrees:',
          points: [
            'Positive Degree – Shows equal quality (as … as / so … as) with no ranking.',
            'Comparative Degree – Compares two items or one against others (-er than / more … than).',
            'Superlative Degree – Shows the highest degree among three or more (the -est / the most …).'
          ],
          table: {
            caption: 'Common Regular & Irregular Forms',
            headers: ['Positive', 'Comparative', 'Superlative'],
            rows: [
              ['tall / smart', 'taller / smarter', 'tallest / smartest'],
              ['happy / easy', 'happier / easier', 'happiest / easiest'],
              ['beautiful / useful', 'more beautiful / more useful', 'most beautiful / most useful'],
              ['good / well', 'better', 'best'],
              ['bad / ill', 'worse', 'worst'],
              ['much / many', 'more', 'most'],
              ['little', 'less', 'least'],
              ['far', 'farther / further', 'farthest / furthest']
            ]
          },
          rulesHeading: '2. Three Core Samacheer Transformation Models',
          rules: [
            {
              label: 'A',
              name: 'Model 1: Comparing Two Items',
              formula: 'A is -er than B  ↔  B is not so/as + Positive + as A  (No superlative!).',
              examples: ['Arun is taller than Bala.', 'Bala is not so tall as Arun.']
            },
            {
              label: 'B',
              name: 'Model 2: The Single Best (Singular Noun)',
              formula: 'No other … as + Pos + as  ↔  -er than any other  ↔  the + Sup.',
              examples: [
                'No other peak in the world is as high as Everest.',
                'Everest is higher than any other peak in the world.',
                'Everest is the highest peak in the world.'
              ]
            },
            {
              label: 'C',
              name: 'Model 3: One of the Best (Plural Noun!)',
              formula: 'Very few … as + Pos + as  ↔  -er than most other  ↔  one of the + Sup + plural noun.',
              examples: [
                'Very few cities in India are as big as Chennai.',
                'Chennai is bigger than most other cities in India.',
                'Chennai is one of the biggest cities in India.'
              ]
            },
            {
              label: 'D',
              name: 'No Double Comparatives',
              formula: 'Never write "more taller" or "most tallest" — choose "-er/est" OR "more/most".',
              examples: ['Correct: faster (not more faster), most honest (not most honestest).']
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'deg_p1',
            prompt: 'Fill in the blank with the correct degree of the adjective:',
            sentence: 'Gold is _____ than silver. (precious)',
            answer: 'more precious',
            explanation: "Comparing two metals uses the comparative degree; long adjectives take 'more'."
          },
          {
            id: 'deg_p2',
            prompt: 'Fill in the blank with the correct degree of the adjective:',
            sentence: 'The Nile is the _____ river in the world. (long)',
            answer: 'longest',
            explanation: "'The' before a ranking among all rivers signals the superlative degree 'longest'."
          },
          {
            id: 'deg_p3',
            prompt: 'Change into Positive Degree:',
            sentence: 'Ravi is taller than Arun.',
            answer: 'Arun is not so tall as Ravi.',
            explanation: "Swap the two names and negate using 'not so + positive + as' (also acceptable: 'not as tall as')."
          },
          {
            id: 'deg_p4',
            prompt: 'Change into Comparative Degree:',
            sentence: 'No other metal is as useful as iron.',
            answer: 'Iron is more useful than any other metal.',
            explanation: "Model 2 pattern: 'No other … as + pos + as' changes to 'more + pos + than any other'."
          },
          {
            id: 'deg_p5',
            prompt: 'Change into Superlative Degree:',
            sentence: 'No other animal on land is as fast as the cheetah.',
            answer: 'The cheetah is the fastest animal on land.',
            explanation: "Model 2 pattern: 'No other' becomes 'the + superlative + singular noun'."
          },
          {
            id: 'deg_p6',
            prompt: 'Change into Comparative Degree:',
            sentence: 'Very few poets are as great as Thiruvalluvar.',
            answer: 'Thiruvalluvar is greater than most other poets.',
            explanation: "Model 3 pattern: 'Very few' changes to 'comparative + than most other + plural noun'."
          },
          {
            id: 'deg_p7',
            prompt: 'Change into Superlative Degree:',
            sentence: 'Very few leaders are as inspiring as APJ Abdul Kalam.',
            answer: 'APJ Abdul Kalam is one of the most inspiring leaders.',
            explanation: "Model 3 pattern uses 'one of the + superlative + plural noun' ('leaders')."
          },
          {
            id: 'deg_p8',
            prompt: 'Change into Positive Degree:',
            sentence: 'Shakespeare is one of the greatest dramatists.',
            answer: 'Very few dramatists are as great as Shakespeare.',
            explanation: "'one of the + superlative' reverses to 'Very few + plural noun + are as + positive + as'."
          },
          {
            id: 'deg_p9',
            prompt: 'Fill in the blank with the correct irregular form:',
            sentence: 'Her handwriting is _____ than mine. (good)',
            answer: 'better',
            explanation: "The comparative form of the irregular adjective 'good' is 'better'."
          },
          {
            id: 'deg_p10',
            prompt: 'Change into Superlative Degree:',
            sentence: 'Mount Everest is higher than any other peak in the world.',
            answer: 'Mount Everest is the highest peak in the world.',
            explanation: "'higher than any other' matches Model 2, so superlative is 'the highest peak'."
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Correct Form',
          subtitle: 'Degrees of Comparison – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'deg_m1',
              q: 'Prevention is _____ than cure.',
              options: ['good', 'better', 'best', 'more good'],
              ans: 1,
              explanation: "Comparing two things uses 'better', the irregular comparative of 'good'."
            },
            {
              id: 'deg_m2',
              q: 'Chennai is one of the _____ cities in India.',
              options: ['hot', 'hotter', 'hottest', 'most hottest'],
              ans: 2,
              explanation: "'one of the' always takes the superlative form ('hottest'), never double 'most hottest'."
            },
            {
              id: 'deg_m3',
              q: 'Very few games _____ as popular as cricket.',
              options: ['are', 'is', 'was', 'being'],
              ans: 0,
              explanation: "'Very few' is followed by a plural noun ('games') and plural verb ('are')."
            },
            {
              id: 'deg_m4',
              q: "Superlative of 'No other student is as clever as Priya.'",
              options: [
                'Priya is cleverer than any other student.',
                'Priya is one of the cleverest students.',
                'Priya is clever than all students.',
                'Priya is the cleverest student.'
              ],
              ans: 3,
              explanation: "'No other' is Model 2 (single best), so it changes to 'the cleverest student'."
            },
            {
              id: 'deg_m5',
              q: 'Which sentence is grammatically CORRECT?',
              options: [
                'He is more stronger than his brother.',
                'She is the most tallest girl.',
                'This box is heavier than that box.',
                'Gold is most costly than copper.'
              ],
              ans: 2,
              explanation: "Never use double comparatives/superlatives. 'heavier than' is the only correct form."
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, Degrees of Comparison are simple once you spot the three exam patterns! Pattern one compares two items: taller than swaps into not so tall as. Pattern two means the single best: No other matches with than any other and the superlative. Pattern three means one of the best: Very few matches with than most other and one of the superlative — always keep the noun PLURAL in Pattern three! Remember irregular forms like good, better, best and bad, worse, worst, and never write more taller or most tallest.'
        }
      },
      {
        id: 'question_tags',
        number: 9,
        title: 'Topic 9: Question Tags',
        shortTitle: 'Question Tags',
        icon: '❓',
        accent: '#db2777',
        summary: 'Master positive/negative tags, "aren’t I?", imperatives, "Let’s", and semi-negative words with 10 practice Q&As, 5 MCQs, and Teacher Voice.',
        intro: {
          heading: '1. What is a Question Tag?',
          description: 'A question tag is a short question added at the end of a statement to confirm information or ask for agreement (e.g., "You are a student, aren’t you?").',
          pointsHeading: 'Golden Rules of Question Tags:',
          points: [
            'Positive statement → NEGATIVE tag (using short form n’t).',
            'Negative statement → POSITIVE tag.',
            'Always end with a PRONOUN (he, she, it, they, we, you, I, there) — NEVER repeat a noun!',
            'Put a comma (,) before the tag and a question mark (?) at the end.'
          ],
          table: {
            caption: 'Helping Verbs & Tricky Special Cases',
            headers: ['Statement Pattern', 'Question Tag', 'Example'],
            rows: [
              ['I am … (positive)', "aren't I?", "I am late, aren't I?"],
              ['I am not … (negative)', 'am I?', "I am not late, am I?"],
              ['No auxiliary (V1 / V1+s / V2)', "don't / doesn't / didn't", "She sings well, doesn't she?"],
              ["Let's …", 'shall we?', "Let's go home, shall we?"],
              ['Command / Request (Imperative)', 'will you?', "Open the door, will you?"],
              ['never / hardly / seldom / rarely / nobody', 'POSITIVE tag!', "He never lies, does he?"],
              ['everyone / somebody / nobody', 'use pronoun "they"', "Everyone came, didn't they?"],
              ['this / that  |  these / those', 'it  |  they', "This is nice, isn't it?"]
            ]
          },
          rulesHeading: '2. Exam Traps to Watch Out For',
          rules: [
            {
              label: 'A',
              name: 'Never Write "amn’t I?"',
              formula: "Always use \"aren't I?\" for positive 'I am' sentences.",
              examples: ["I am your friend, aren't I?", "I am not angry, am I?"]
            },
            {
              label: 'B',
              name: 'Hidden Negative Words',
              formula: 'never, seldom, rarely, hardly, scarcely, barely, little, few, nothing, nobody → POSITIVE tag!',
              examples: ['She seldom visits us, does she?', 'Nothing is wrong, is it?']
            },
            {
              label: 'C',
              name: '"a few / a little" vs "few / little"',
              formula: '"few / little" = negative (positive tag) | "a few / a little" = positive (negative tag).',
              examples: ['Few students knew it, did they?', "A few students knew it, didn't they?"]
            },
            {
              label: 'D',
              name: 'No Helping Verb? Use DO / DOES / DID',
              formula: 'V1 → don’t | V1+s/es → doesn’t | V2 → didn’t.',
              examples: ["They play chess, don't they?", "He went home, didn't he?"]
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'qt_p1',
            prompt: 'Add a suitable question tag:',
            sentence: 'She is a clever girl, _____?',
            answer: "isn't she",
            explanation: "Positive statement with 'is' takes negative tag 'isn't' + pronoun 'she'."
          },
          {
            id: 'qt_p2',
            prompt: 'Add a suitable question tag:',
            sentence: 'They are not playing today, _____?',
            answer: 'are they',
            explanation: "Negative statement with 'are not' takes positive tag 'are they'."
          },
          {
            id: 'qt_p3',
            prompt: 'Add a suitable question tag:',
            sentence: 'I am selected for the team, _____?',
            answer: "aren't I",
            explanation: "Special rule: positive 'I am' always takes 'aren't I?' (never 'amn't I?')."
          },
          {
            id: 'qt_p4',
            prompt: 'Add a suitable question tag:',
            sentence: 'Ravi speaks English fluently, _____?',
            answer: "doesn't he",
            explanation: "Simple present verb 'speaks' has no auxiliary, so we use 'doesn't', and replace 'Ravi' with 'he'."
          },
          {
            id: 'qt_p5',
            prompt: 'Add a suitable question tag:',
            sentence: 'You finished your homework, _____?',
            answer: "didn't you",
            explanation: "Simple past verb 'finished' takes 'didn't' + pronoun 'you'."
          },
          {
            id: 'qt_p6',
            prompt: 'Add a suitable question tag:',
            sentence: 'He never comes late to school, _____?',
            answer: 'does he',
            explanation: "'never' makes the statement negative, so the tag must be POSITIVE ('does he')."
          },
          {
            id: 'qt_p7',
            prompt: 'Add a suitable question tag:',
            sentence: "Let's plant more trees, _____?",
            answer: 'shall we',
            explanation: "Suggestions starting with \"Let's\" always take 'shall we?'."
          },
          {
            id: 'qt_p8',
            prompt: 'Add a suitable question tag:',
            sentence: 'Please pass me the salt, _____?',
            answer: 'will you',
            explanation: "Imperative commands and requests take 'will you?'."
          },
          {
            id: 'qt_p9',
            prompt: 'Add a suitable question tag:',
            sentence: 'Everyone enjoyed the magic show, _____?',
            answer: "didn't they",
            explanation: "'Everyone' takes the plural pronoun 'they' in the question tag, and past 'enjoyed' takes 'didn't'."
          },
          {
            id: 'qt_p10',
            prompt: 'Add a suitable question tag:',
            sentence: 'There are twenty students in the hall, _____?',
            answer: "aren't there",
            explanation: "Sentences starting with 'There' keep 'there' in the question tag."
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Correct Question Tag',
          subtitle: 'Question Tags – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'qt_m1',
              q: 'I am right, _____?',
              options: ["amn't I", "isn't I", "aren't I", 'am I'],
              ans: 2,
              explanation: "The standard question tag for positive 'I am' is always \"aren't I?\"."
            },
            {
              id: 'qt_m2',
              q: 'Barking dogs seldom bite, _____?',
              options: ['do they', "don't they", "doesn't it", 'are they'],
              ans: 0,
              explanation: "'seldom' is a negative word, and 'dogs' is plural ('they'), so the tag is positive 'do they'."
            },
            {
              id: 'qt_m3',
              q: "Let's start the quiz, _____?",
              options: ['will you', 'shall we', "don't we", "can't we"],
              ans: 1,
              explanation: "All \"Let's\" suggestions take the tag 'shall we?'."
            },
            {
              id: 'qt_m4',
              q: 'Nobody called me yesterday, _____?',
              options: ["didn't they", 'did he', "didn't he", 'did they'],
              ans: 3,
              explanation: "'Nobody' is negative AND takes pronoun 'they', so the positive tag is 'did they?'."
            },
            {
              id: 'qt_m5',
              q: 'Your brother can drive a car, _____?',
              options: ["can't he", 'can he', "doesn't he", "isn't he"],
              ans: 0,
              explanation: "Keep the modal verb 'can', make it negative ('can't'), and replace 'Your brother' with 'he'."
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, question tags are easy guaranteed marks! Remember: positive sentence gets a negative tag, and negative sentence gets a positive tag. Always use a pronoun, never a noun. Watch out for four favourite exam traps: positive I am always takes aren’t I; Let’s always takes shall we; commands take will you; and hidden negative words like never, seldom, hardly, and nobody ALWAYS take a positive tag. Also, everyone and nobody use the pronoun they!'
        }
      },
      {
        id: 'conditional_clauses',
        number: 10,
        title: 'Topic 10: Conditional Clauses',
        shortTitle: 'Conditionals',
        icon: '🎯',
        accent: '#ea580c',
        summary: 'Master Zero, Type 1, Type 2, and Type 3 If-Clauses, "were" wishes, "unless", and inverted conditionals with 10 Q&As and 5 MCQs.',
        intro: {
          heading: '1. What are Conditional Clauses (If-Clauses)?',
          description: 'A conditional sentence has two parts: an "If-clause" (the condition) and a "Main clause" (the result). Matching the two verb tenses accurately is the key to full marks!',
          pointsHeading: 'Comma Tip:',
          points: [
            'When the If-clause comes FIRST, put a comma after it: "If it rains, we will stay inside."',
            'When the Main clause comes FIRST, no comma is needed: "We will stay inside if it rains."'
          ],
          table: {
            caption: 'The 4 Conditional Types — One-Glance Formula Table',
            headers: ['Type', 'Meaning', 'If-Clause Tense', 'Main Clause Tense', 'Example'],
            rows: [
              ['Type 0 (Zero)', 'General truth / Science fact', 'Simple Present (V1)', 'Simple Present (V1)', 'If you heat ice, it melts.'],
              ['Type 1 (Open)', 'Real / Likely future', 'Simple Present (V1)', 'will / can / may + V1', 'If you study, you will pass.'],
              ['Type 2 (Unreal)', 'Imaginary / Improbable', 'Simple Past (V2 / were)', 'would / could + V1', 'If I were a bird, I would fly.'],
              ['Type 3 (Past)', 'Unfulfilled past regret', 'Past Perfect (had + V3)', 'would / could + have + V3', 'If he had studied, he would have passed.']
            ]
          },
          rulesHeading: '2. Special Exam Rules & Shortcuts',
          rules: [
            {
              label: 'A',
              name: 'Type 2 Always Prefers "were"',
              formula: 'If I / he / she / it + were …, subject + would + V1.',
              examples: ['If I were you, I would accept the offer.']
            },
            {
              label: 'B',
              name: '"Unless" = "If … not"',
              formula: 'Replace "If … not" with "Unless" (keep the main clause unchanged!).',
              examples: ['If you do not hurry, you will miss the train.', 'Unless you hurry, you will miss the train.']
            },
            {
              label: 'C',
              name: 'Never Put "will" or "would" Inside the If-Clause',
              formula: 'Keep "will / would / would have" in the RESULT clause only!',
              examples: ['Correct: If it rains, I will stay home. (NOT: If it will rain…)']
            },
            {
              label: 'D',
              name: 'Inverted Conditionals (High-Scoring!)',
              formula: 'Had + Subject + V3 = If + Subject + had + V3 | Were + Subject = If + Subject + were.',
              examples: ['Had you worked hard, you would have won. (= If you had worked hard…)']
            }
          ]
        },
        practiceSectionTitle: '3. Practice Questions with Answers',
        practiceQuestions: [
          {
            id: 'cc_p1',
            prompt: 'Complete using the correct verb form (Type 0):',
            sentence: 'If you heat water to 100°C, it _____ (boil).',
            answer: 'boils',
            explanation: 'Scientific facts use Zero Conditional: Simple Present in both clauses.'
          },
          {
            id: 'cc_p2',
            prompt: 'Complete using the correct verb form (Type 1):',
            sentence: 'If she works hard, she _____ (win) the scholarship.',
            answer: 'will win',
            explanation: "If-clause is simple present ('works'), so Type 1 main clause uses 'will + V1'."
          },
          {
            id: 'cc_p3',
            prompt: 'Complete using the correct verb form (Type 1):',
            sentence: 'If it _____ (rain) today, we will cancel the match.',
            answer: 'rains',
            explanation: "Main clause has 'will cancel', so the Type 1 if-clause takes simple present 'rains'."
          },
          {
            id: 'cc_p4',
            prompt: 'Complete using the correct verb form (Type 2):',
            sentence: 'If I _____ (be) a bird, I would fly across the sea.',
            answer: 'were',
            explanation: "For unreal present wishes in Type 2, use 'were' for all subjects (I, he, she, it)."
          },
          {
            id: 'cc_p5',
            prompt: 'Complete using the correct verb form (Type 2):',
            sentence: 'If I had wings, I _____ (fly) to the mountains.',
            answer: 'would fly',
            explanation: "Here 'had' is simple past (V2 of 'have'), so main clause uses 'would + V1'."
          },
          {
            id: 'cc_p6',
            prompt: 'Complete using the correct verb form (Type 3):',
            sentence: 'If he had left early, he _____ (catch) the bus.',
            answer: 'would have caught',
            explanation: "If-clause is past perfect ('had left'), so Type 3 main clause uses 'would have + V3'."
          },
          {
            id: 'cc_p7',
            prompt: 'Complete using the correct verb form (Type 3):',
            sentence: 'If you _____ (study) well, you would have scored 95%.',
            answer: 'had studied',
            explanation: "Main clause has 'would have scored', so the Type 3 if-clause requires 'had + V3'."
          },
          {
            id: 'cc_p8',
            prompt: 'Rewrite using "Unless":',
            sentence: 'If you do not water the plants, they will dry up.',
            answer: 'Unless you water the plants, they will dry up.',
            explanation: "Replace 'If you do not' directly with 'Unless you'; keep the rest unchanged."
          },
          {
            id: 'cc_p9',
            prompt: 'Identify the Conditional Type:',
            sentence: 'Had I known about the exam, I would have prepared earlier.',
            answer: 'Type 3 Conditional (Inverted form).',
            explanation: "'Had I known' means 'If I had known' — past perfect paired with 'would have + V3'."
          },
          {
            id: 'cc_p10',
            prompt: 'Complete using the correct verb form (Type 2):',
            sentence: 'If she knew his address, she _____ (write) to him.',
            answer: 'would write',
            explanation: "Simple past 'knew' pairs with 'would + V1' ('would write')."
          }
        ],
        examPractice: {
          title: '4. Additional Exam Practice – Choose the Correct Verb Form',
          subtitle: 'Conditional Clauses – Mini Test',
          badge: '5 Marks',
          buttonLabel: 'Submit Answers',
          questions: [
            {
              id: 'cc_m1',
              q: 'If you touch fire, it _____ you.',
              options: ['burns', 'will burn', 'would burn', 'had burned'],
              ans: 0,
              explanation: 'A universal fact uses Zero Conditional: simple present + simple present.'
            },
            {
              id: 'cc_m2',
              q: 'If they invite me, I _____ attend the function.',
              options: ['would', 'will', 'would have', 'had'],
              ans: 1,
              explanation: "Type 1 ('invite' = simple present) pairs with 'will + V1'."
            },
            {
              id: 'cc_m3',
              q: 'If I _____ you, I would apologise immediately.',
              options: ['am', 'was', 'were', 'had been'],
              ans: 2,
              explanation: "In Type 2 imaginary advice, always use 'were' ('If I were you…')."
            },
            {
              id: 'cc_m4',
              q: 'If she _____ harder, she would have passed the test.',
              options: ['studied', 'studies', 'will study', 'had studied'],
              ans: 3,
              explanation: "'would have passed' signals Type 3, which requires 'had + V3' in the if-clause."
            },
            {
              id: 'cc_m5',
              q: '_____ you start early, you will miss the train.',
              options: ['Unless', 'If', 'Because', 'Although'],
              ans: 0,
              explanation: "'Unless' means 'If you do not' — missing the train happens only if you do NOT start early."
            }
          ]
        },
        voiceNarration: {
          title: '5. Teacher Voice Narration',
          text: 'Dear students, Conditional Clauses are all about matching the two halves of a sentence! Type zero is for science facts: present pairs with present. Type one is for real future chances: present pairs with will plus V1. Type two is for imaginary wishes: past simple or were pairs with would plus V1. Type three is for past regrets: had plus V3 pairs with would have plus V3. Remember, never put will inside the if-clause, and remember that unless simply means if not!'
        }
      }
    ]
  };

  global.ENGLISH_GRAMMAR_DATA = ENGLISH_GRAMMAR_DATA;
})(typeof window !== 'undefined' ? window : this);
