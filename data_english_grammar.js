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
      }
    ]
  };

  global.ENGLISH_GRAMMAR_DATA = ENGLISH_GRAMMAR_DATA;
})(typeof window !== 'undefined' ? window : this);
