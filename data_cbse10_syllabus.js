/* ============================================================================
   Vunnal Mudiyum — CBSE Class 10 (English Medium) Official 2026-27 Syllabus
   Main Reference: Official CBSE Curriculum & Rationalised NCERT Textbooks
   ============================================================================ */
window.CBSE10_SYLLABUS = {
  session: "2026–27",
  board: "CBSE",
  className: "Class 10",
  medium: "English Medium",
  theoryMarks: 80,
  internalMarks: 20,
  note: "Based on the official CBSE Class 10 syllabus (2026–27) and rationalised NCERT prescribed textbooks. Always verify minor circular updates on cbseacademic.nic.in.",

  subjects: [
    {
      id: "maths",
      name: "Mathematics",
      codes: "Standard: 041 • Basic: 241",
      icon: "📐",
      color: "#2563eb",
      bg: "#eff6ff",
      status: "ready",
      statusLabel: "14 Chapters Ready",
      textbooks: ["NCERT Mathematics — Class X (Rationalised Edition)"],
      weightageNote: "Both Mathematics Standard (041) and Basic (241) follow the exact same NCERT chapters and unit-wise marks distribution; they differ only in question paper difficulty.",
      internalBreakdown: [
        { label: "Pen Paper Test & Multiple Assessment (5 + 5)", marks: 10 },
        { label: "Portfolio", marks: 5 },
        { label: "Lab Practical / Activities", marks: 5 }
      ],
      units: [
        { unit: "I", name: "Number Systems", chapters: [1], marks: 6 },
        { unit: "II", name: "Algebra", chapters: [2, 3, 4, 5], marks: 20 },
        { unit: "III", name: "Coordinate Geometry", chapters: [7], marks: 6 },
        { unit: "IV", name: "Geometry", chapters: [6, 10], marks: 15 },
        { unit: "V", name: "Trigonometry", chapters: [8, 9], marks: 12 },
        { unit: "VI", name: "Mensuration", chapters: [11, 12], marks: 10 },
        { unit: "VII", name: "Statistics & Probability", chapters: [13, 14], marks: 11 }
      ],
      paperBlueprint: [
        { sec: "Section A", qRange: "Q1 – Q20", type: "MCQs & Assertion-Reason", count: 20, markEach: 1, total: 20 },
        { sec: "Section B", qRange: "Q21 – Q25", type: "Very Short Answer (VSA)", count: 5, markEach: 2, total: 10 },
        { sec: "Section C", qRange: "Q26 – Q31", type: "Short Answer (SA)", count: 6, markEach: 3, total: 18 },
        { sec: "Section D", qRange: "Q32 – Q35", type: "Long Answer (LA)", count: 4, markEach: 5, total: 20 },
        { sec: "Section E", qRange: "Q36 – Q38", type: "Case-Based / Source-Based", count: 3, markEach: 4, total: 12 }
      ],
      removedNote: "Rationalised out (NOT in Board Exam): Euclid's Division Lemma & decimal expansions (Ch 1), Division Algorithm for Polynomials (Ch 2), Cross-Multiplication method (Ch 3), Completing the Square method (Ch 4), Area of Similar Triangles & Pythagoras proof (Ch 6), Area of a Triangle (Ch 7), Trigonometric Ratios of Complementary Angles (Ch 8), entire chapter Constructions (old Ch 11), Conversion/Frustum of a Cone (Ch 12), Ogive / Cumulative Frequency Graphs (Ch 13).",
      chapters: []
    },
    {
      id: "science",
      name: "Science",
      codes: "Code: 086",
      icon: "🔬",
      color: "#059669",
      bg: "#ecfdf5",
      status: "ready",
      statusLabel: "13 Chapters Ready",
      textbooks: ["NCERT Science — Class X (Rationalised Edition)"],
      weightageNote: "All 13 rationalised NCERT chapters are included (Chemistry: 25M, Biology: 25M, Physics — Light & Eye: 12M, Electricity & Magnetism: 13M, Our Environment: 5M).",
      internalBreakdown: [
        { label: "Periodic Assessment (Best 2 of 3)", marks: 5 },
        { label: "Multiple Assessment", marks: 5 },
        { label: "Subject Enrichment (Practical Work)", marks: 5 },
        { label: "Portfolio", marks: 5 }
      ],
      units: [
        { unit: "I", name: "Chemical Substances — Nature and Behaviour", chapters: [1, 2, 3, 4], marks: 25 },
        { unit: "II", name: "World of Living", chapters: [5, 6, 7, 8], marks: 25 },
        { unit: "III", name: "Natural Phenomena", chapters: [9, 10], marks: 12 },
        { unit: "IV", name: "Effects of Current", chapters: [11, 12], marks: 13 },
        { unit: "V", name: "Natural Resources", chapters: [13], marks: 5 }
      ],
      paperBlueprint: [
        { sec: "Section A", qRange: "Q1 – Q20", type: "MCQs & Assertion-Reason", count: 20, markEach: 1, total: 20 },
        { sec: "Section B", qRange: "Q21 – Q26", type: "Very Short Answer (VSA)", count: 6, markEach: 2, total: 12 },
        { sec: "Section C", qRange: "Q27 – Q33", type: "Short Answer (SA)", count: 7, markEach: 3, total: 21 },
        { sec: "Section D", qRange: "Q34 – Q36", type: "Long Answer (LA)", count: 3, markEach: 5, total: 15 },
        { sec: "Section E", qRange: "Q37 – Q39", type: "Case-Based / Source-Based", count: 3, markEach: 4, total: 12 }
      ],
      removedNote: "Rationalised out (NOT in Board Exam): Periodic Classification of Elements (old Ch 5), Evolution portion in Heredity (old Ch 9), Colour of the Sun at sunrise & sunset / two-eye vision & visual system damage boxes (Ch 10), Electric Motor / Electromagnetic Induction / Fleming's Right-Hand Rule / Electric Generator (Ch 12), Sources of Energy (old Ch 14), and Management of Natural Resources (old Ch 16 — internal assessment only).",
      plannedChapters: [
        { num: 1, title: "Chemical Reactions and Equations", unit: "Unit I (Chemistry)" },
        { num: 2, title: "Acids, Bases and Salts", unit: "Unit I (Chemistry)" },
        { num: 3, title: "Metals and Non-metals", unit: "Unit I (Chemistry)" },
        { num: 4, title: "Carbon and its Compounds", unit: "Unit I (Chemistry)" },
        { num: 5, title: "Life Processes", unit: "Unit II (Biology)" },
        { num: 6, title: "Control and Coordination", unit: "Unit II (Biology)" },
        { num: 7, title: "How do Organisms Reproduce?", unit: "Unit II (Biology)" },
        { num: 8, title: "Heredity", unit: "Unit II (Biology)" },
        { num: 9, title: "Light – Reflection and Refraction", unit: "Unit III (Physics)" },
        { num: 10, title: "The Human Eye and the Colourful World", unit: "Unit III (Physics)" },
        { num: 11, title: "Electricity", unit: "Unit IV (Physics)" },
        { num: 12, title: "Magnetic Effects of Electric Current", unit: "Unit IV (Physics)" },
        { num: 13, title: "Our Environment", unit: "Unit V (Environment)" }
      ]
    },
    {
      id: "social",
      name: "Social Science",
      codes: "Code: 087",
      icon: "🌍",
      color: "#d97706",
      bg: "#fffbeb",
      status: "soon",
      statusLabel: "Coming Soon",
      textbooks: [
        "India and the Contemporary World – II (History)",
        "Contemporary India – II (Geography)",
        "Democratic Politics – II (Political Science)",
        "Understanding Economic Development (Economics)"
      ],
      units: [
        { unit: "I", name: "India and the Contemporary World – II (History)", chapters: [], marks: 20 },
        { unit: "II", name: "Contemporary India – II (Geography)", chapters: [], marks: 20 },
        { unit: "III", name: "Democratic Politics – II (Political Science)", chapters: [], marks: 20 },
        { unit: "IV", name: "Understanding Economic Development (Economics)", chapters: [], marks: 20 }
      ],
      plannedChapters: [
        { num: "H1", title: "The Rise of Nationalism in Europe", unit: "History" },
        { num: "H2", title: "Nationalism in India", unit: "History" },
        { num: "H3", title: "The Making of a Global World (selected sub-topics)", unit: "History" },
        { num: "H4", title: "The Age of Industrialisation (Periodic Assessment only)", unit: "History" },
        { num: "H5", title: "Print Culture and the Modern World", unit: "History" },
        { num: "G1", title: "Resources and Development", unit: "Geography" },
        { num: "G2", title: "Forest and Wildlife Resources", unit: "Geography" },
        { num: "G3", title: "Water Resources", unit: "Geography" },
        { num: "G4", title: "Agriculture", unit: "Geography" },
        { num: "G5", title: "Minerals and Energy Resources", unit: "Geography" },
        { num: "G6", title: "Manufacturing Industries", unit: "Geography" },
        { num: "G7", title: "Lifelines of National Economy (Map / Interdisciplinary Project)", unit: "Geography" },
        { num: "P1", title: "Power-sharing", unit: "Political Science" },
        { num: "P2", title: "Federalism", unit: "Political Science" },
        { num: "P3", title: "Gender, Religion and Caste", unit: "Political Science" },
        { num: "P4", title: "Political Parties", unit: "Political Science" },
        { num: "P5", title: "Outcomes of Democracy", unit: "Political Science" },
        { num: "E1", title: "Development", unit: "Economics" },
        { num: "E2", title: "Sectors of the Indian Economy", unit: "Economics" },
        { num: "E3", title: "Money and Credit", unit: "Economics" },
        { num: "E4", title: "Globalisation and the Indian Economy (selected sub-topics)", unit: "Economics" },
        { num: "E5", title: "Consumer Rights (Project Work)", unit: "Economics" }
      ]
    },
    {
      id: "english",
      name: "English (Lang & Lit)",
      codes: "Code: 184",
      icon: "📚",
      color: "#7c3aed",
      bg: "#f5f3ff",
      status: "soon",
      statusLabel: "Coming Soon",
      textbooks: [
        "First Flight (Prose & Poems)",
        "Footprints Without Feet (Supplementary Reader)"
      ],
      units: [
        { unit: "A", name: "Reading Skills", chapters: [], marks: 20 },
        { unit: "B", name: "Writing Skills with Grammar", chapters: [], marks: 20 },
        { unit: "C", name: "Language through Literature", chapters: [], marks: 40 }
      ],
      plannedChapters: [
        { num: "FF1", title: "A Letter to God (+ Dust of Snow, Fire and Ice)", unit: "First Flight" },
        { num: "FF2", title: "Nelson Mandela: Long Walk to Freedom (+ A Tiger in the Zoo)", unit: "First Flight" },
        { num: "FF3", title: "Two Stories about Flying (+ How to Tell Wild Animals, The Ball Poem)", unit: "First Flight" },
        { num: "FF4", title: "From the Diary of Anne Frank (+ Amanda!)", unit: "First Flight" },
        { num: "FF5", title: "Glimpses of India (+ The Trees)", unit: "First Flight" },
        { num: "FF6", title: "Mijbil the Otter (+ Fog)", unit: "First Flight" },
        { num: "FF7", title: "Madam Rides the Bus (+ The Tale of Custard the Dragon)", unit: "First Flight" },
        { num: "FF8", title: "The Sermon at Benares (+ For Anne Gregory)", unit: "First Flight" },
        { num: "FF9", title: "The Proposal (Play)", unit: "First Flight" },
        { num: "FW1", title: "A Triumph of Surgery", unit: "Footprints Without Feet" },
        { num: "FW2", title: "The Thief's Story", unit: "Footprints Without Feet" },
        { num: "FW3", title: "The Midnight Visitor", unit: "Footprints Without Feet" },
        { num: "FW4", title: "A Question of Trust", unit: "Footprints Without Feet" },
        { num: "FW5", title: "Footprints Without Feet", unit: "Footprints Without Feet" },
        { num: "FW6", title: "The Making of a Scientist", unit: "Footprints Without Feet" },
        { num: "FW7", title: "The Necklace", unit: "Footprints Without Feet" },
        { num: "FW8", title: "Bholi", unit: "Footprints Without Feet" },
        { num: "FW9", title: "The Book That Saved the Earth", unit: "Footprints Without Feet" }
      ]
    }
  ]
};

window.CBSE10_MATHS_CHAPTERS = [];
window.CBSE10_SCIENCE_CHAPTERS = [];
