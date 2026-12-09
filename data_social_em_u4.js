// 10th Standard Social Science - Economics Unit 1: Gross Domestic Product and its Growth (English Medium)
// Tamil Nadu State Board Samacheer Kalvi Question Bank & Solutions

const SOCIAL_EM_UNIT_4_DATA = {
  unitId: "soc_em_e1",
  unitName: "Economics Unit 1: Gross Domestic Product and its Growth: an Introduction",
  subject: "Social Science (English Medium)",
  syllabus: "Tamil Nadu State Board Samacheer Kalvi Class 10 Social Science - Economics",

  // Key Formulas & Economic Aggregates
  formulas: [
    { title: "Gross Domestic Product (GDP)", rule: "GDP = C + I + G + (X - M) [C = Consumption, I = Investment, G = Government purchases, X-M = Net Exports]" },
    { title: "Gross National Product (GNP)", rule: "GNP = GDP + Net Factor Income from Abroad (NFIA)" },
    { title: "Net National Product (NNP)", rule: "NNP = GNP - Depreciation" },
    { title: "Per Capita Income (PCI)", rule: "Per Capita Income = Total National Income / Total Population of the Country" },
    { title: "Human Development Index (HDI)", rule: "Composite statistic of Life Expectancy, Education Index, and Gross National Income per capita" }
  ],

  subSections: [
    // -------------------------------------------------------------
    // Section 1: Definition of GDP & National Income Concepts
    // -------------------------------------------------------------
    {
      id: "sec_soc_em_4_1",
      title: "Section 1: Definition of GDP & Concepts of National Income",
      author: "Economics - Unit 1: Gross Domestic Product",
      questions: [
        {
          id: "soc_em_4_1",
          type: "1m",
          mark: "1 Mark",
          examTag: "Board Exam",
          q: "GNP is equal to ________.",
          options: ["a) NNP + Depreciation", "b) GDP + Net Factor Income from Abroad (NFIA)", "c) NDP + Exports", "d) GDP - Depreciation"],
          ans: "Answer: <b>b) GDP + Net Factor Income from Abroad (NFIA)</b>",
          explanation: "GNP measures total value of goods and services produced by nationals both inside and outside the country."
        },
        {
          id: "soc_em_4_2",
          type: "1m",
          mark: "1 Mark",
          examYear: "2023",
          examTag: "2023*",
          q: "Which indicator is widely regarded as the most reliable measure of a country's standard of living?",
          options: ["a) Inflation rate", "b) Per Capita Income (PCI)", "c) Gross Foreign Exchange Reserves", "d) Total Agricultural Output"],
          ans: "Answer: <b>b) Per Capita Income (PCI)</b><br>Explanation: Per Capita Income divides total national output by total population, reflecting the average income per person.",
          explanation: "PCI reflects the average economic well-being and purchasing power of citizens."
        },
        {
          id: "soc_em_4_3",
          type: "2m",
          mark: "2 Marks",
          examTag: "Board Model",
          isImportant: true,
          q: "Define Gross Domestic Product (GDP).",
          ans: "<b>Gross Domestic Product (GDP):</b><br>GDP is defined as the total market monetary value of all final goods and services produced within the domestic geographical boundaries of a country during a specific period of time (normally one year).<br><br><b>Equation: GDP = C + I + G + (X - M)</b>",
          explanation: "GDP reflects the total economic output produced domestically within a financial year."
        },
        {
          id: "soc_em_4_4",
          type: "2m",
          mark: "2 Marks",
          q: "What is meant by National Income?",
          ans: "<b>National Income:</b><br>National Income is the total money value of all final goods and services produced by a nation during a year. Commonly known as Net National Product (NNP) at factor cost, it represents the aggregate earnings of factors of production (rent, wages, interest, profit).",
          explanation: "Total value of domestic output plus net foreign income equals national income."
        }
      ]
    },

    // -------------------------------------------------------------
    // Section 2: Three Sectors of the Economy & Methods of GDP
    // -------------------------------------------------------------
    {
      id: "sec_soc_em_4_2",
      title: "Section 2: Three Sectors of the Economy & GDP Estimation Methods",
      author: "Economics - Unit 1: Gross Domestic Product",
      questions: [
        {
          id: "soc_em_4_5",
          type: "1m",
          mark: "1 Mark",
          examTag: "Board Exam",
          q: "Which sector contributes the highest share to India's Gross Domestic Product (GDP)?",
          options: ["a) Primary Sector (Agriculture)", "b) Secondary Sector (Manufacturing)", "c) Tertiary Sector (Services)", "d) Mining Sector"],
          ans: "Answer: <b>c) Tertiary Sector (Services)</b>. It accounts for more than 53% of India's GDP.",
          explanation: "The services sector (finance, IT, telecommunications, hospitality) dominates India's GDP."
        },
        {
          id: "soc_em_4_6",
          type: "2m",
          mark: "2 Marks",
          examYear: "2024",
          examTag: "2024*",
          q: "Name the three methods used to calculate Gross Domestic Product (GDP).",
          ans: `<div style="line-height:1.8;">
            There are <b>three methods</b> of calculating Gross Domestic Product (GDP). They are:<br><br>
            <b>1. Expenditure Approach (செலவின முறை):</b><br>
            • GDP is measured by adding the expenditure on all the <b><u>final goods and services</u></b> produced in the country during a specific period.<br>
            • It includes <u>consumption (C)</u>, <u>investment (I)</u>, <u>government expenditure (G)</u> and <u>net exports (X - M)</u>.<br>
            <div style="margin:5px 0 10px; padding:6px 10px; background:#eff6ff; border-left:3px solid #2563eb; border-radius:6px;"><b>Formula: Y = C + I + G + (X - M)</b></div>
            <b>2. Income Approach (வருமான முறை):</b><br>
            • This method calculates GDP by adding the <b><u>earnings of all men and women</u></b> involved in producing goods and services.<br>
            • It includes <u>wages (W)</u>, <u>rent (R)</u>, <u>interest (I)</u> and <u>profit (P)</u>.<br>
            <div style="margin:5px 0 10px; padding:6px 10px; background:#f0fdf4; border-left:3px solid #16a34a; border-radius:6px;"><b>Formula: Y = W + R + I + P</b></div>
            <b>3. Value-Added Approach (மதிப்பு கூட்டு முறை):</b><br>
            • In this method, the <b><u>value added by each intermediate good</u></b> is calculated.<br>
            • The sum of the value added at all stages of production gives the total value of final goods produced in the economy.<br>
            • <b>Example:</b> Tea powder, milk and sugar are used to prepare a cup of tea. Thus, the value added at each stage is calculated to find the final value.<br>
            <div style="margin:10px 0 6px; padding:8px 12px; background:#fefce8; border-left:3px solid #eab308; border-radius:6px; font-size:13px;"><b>⚡ Easy Revision (3 Keywords):</b> 1. Expenditure = Money spent &nbsp;|&nbsp; 2. Income = Money earned &nbsp;|&nbsp; 3. Value Added = Value increased</div>
            <div style="margin:6px 0; padding:8px 12px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; font-size:13px;"><b>📌 Important Formulas:</b> Expenditure: <b>C + I + G + (X - M)</b> &nbsp;|&nbsp; Income: <b>Wages + Rent + Interest + Profit</b><br><b>🎯 Public Exam Tip:</b> Write all three method names, explain each in two points, include both formulas, and underline the keywords.</div>
          </div>`,
          explanation: "Expenditure, Income, and Value-added methods yield equivalent GDP estimates."
        },
        {
          id: "soc_em_4_7",
          type: "8m",
          mark: "8 Marks",
          examYear: "2023",
          examTag: "2023* (Key 5 Marks)",
          isImportant: true,
          q: "Explain in detail the three major sectors of the Indian economy.",
          ans: `<div style="line-height:1.8;">
            <b>Three Major Sectors of the Indian Economy:</b><br><br>
            <b>1. Primary Sector (Agricultural Sector):</b><br>
            This sector involves direct exploitation and utilization of natural resources to produce raw materials. It includes agriculture, animal husbandry, dairy farming, forestry, fishing, and mining. It continues to be the largest employer of the Indian workforce, although its share in total GDP has reduced over decades.<br><br>
            <b>2. Secondary Sector (Industrial Sector):</b><br>
            This sector transforms raw agricultural and mineral materials into finished consumable or capital goods using machinery, tools, and industrial power. Examples include manufacturing (textiles, automobiles, chemicals), basic metal industries (iron and steel), construction, electricity, gas, and water supply.<br><br>
            <b>3. Tertiary Sector (Services Sector):</b><br>
            This sector does not manufacture physical goods, but provides indispensable services essential for running society and supporting other sectors. It comprises transport, telecommunications, banking and insurance, education, healthcare, tourism, trade, hospitality, and IT software services. It is the fastest growing sector and constitutes more than 53% of India's GDP.
          </div>`,
          explanation: "Primary (nature-based), Secondary (transformation/factory), and Tertiary (service/support) comprise the macroeconomy."
        }
      ]
    }
  ,
    {
      id: "sec_soc_em_4_map",
      title: "Map Identification & Practice: GDP & Industrial Hubs (8M)",
      author: "Economics Unit 1 Map Tutor",
      questions: [
        {
          id: "soc_em_4_map_1",
          type: "8m",
          mark: "5 / 8 Marks Map",
          examYear: "2024",
          examTag: "Board Exam Model Map",
          isImportant: true,
          q: "On the given outline map of India, mark and label the following major economic and industrial growth powerhouses driving India's GDP:<br>1. Mumbai (Financial Capital of India - RBI Headquarters)<br>2. Chennai (Detroit of Asia - Automobile Hub)<br>3. Bengaluru (Silicon Valley of India - IT Software Hub)<br>4. Hyderabad (Cyberabad - Pharma & Biotechnology Hub)<br>5. Ahmedabad (Manchester of India - Textile Hub)<br>6. Jamshedpur (Steel City of India - TISCO)",
          ans: `<div style="line-height:1.8;">
            <b style="color:#0284c7; font-size:15px;">Economic and Industrial Hubs Map Guide:</b><br><br>
            <b>1. Mumbai:</b> Financial Capital of India; headquarters of Reserve Bank of India (RBI), Bombay Stock Exchange (BSE), and premier financial institutions. Marked directly on the western coastal indentation.<br>
            <b>2. Chennai:</b> Detroit of Asia; largest automobile, automotive components, and heavy vehicle manufacturing hub in India (Hyundai, Ford, Ashok Leyland).<br>
            <b>3. Bengaluru:</b> Silicon Valley of India; capital of Karnataka and premier center for Information Technology (IT), software exports, and aerospace research (ISRO).<br>
            <b>4. Hyderabad:</b> Cyberabad; capital of Telangana, global pharmaceutical manufacturing capital and prominent biotechnology hub.<br>
            <b>5. Ahmedabad:</b> Manchester of India; Gujarat's largest commercial city and premier cotton textile industrial center.<br>
            <b>6. Jamshedpur:</b> Steel City of India; located in Jharkhand, home to Tata Iron and Steel Company (TISCO) established in 1907 as India's first modern steel plant.<br><br>
            <div style="background:#eff6ff; border-left:4px solid #2563eb; padding:10px 14px; border-radius:6px; font-size:13px; color:#1e40af;">
              <b>ðŸŽ¯ Board Exam Tip:</b> Secondary (Manufacturing: Chennai, Ahmedabad, Jamshedpur) and Tertiary (Services & Finance: Mumbai, Bengaluru, Hyderabad) sectors contribute more than 75% of non-agricultural GDP in India.
            </div>
          </div>`,
          explanation: "Prime industrial, manufacturing, and financial clusters driving India's Gross Domestic Product (GDP).",
          diagramImg: "images/soc_industry_map.jpg",
          diagramCaption: "India Map: Major Economic and Industrial Hubs Driving India's GDP"
        }
      ]
    },
    {
      id: "sec_soc_em_4_extra",
      title: "Additional Practice Questions (SSLC Public Exam High-Yield Q&A)",
      author: "Economics Unit 1: Gross Domestic Product and its Growth - Additional Practice Guide",
      isAdditionalPractice: true,
      questions: [
        {
          id: "soc_em_4_extra_1m_1",
          subSectionId: "sec_soc_em_4_extra",
          type: "1m",
          mark: "1 Mark",
          examYear: "2025/2026",
          examTag: "Extra Practice (1M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "What is the full form of GDP?",
          options: ["a) Gross Domestic Product","b) General Domestic Production","c) Gross Development Profit","d) Government Domestic Price"],
          ans: `<div style="line-height:1.8;">Answer: <b>a) Gross Domestic Product</b>.<br>GDP stands for Gross Domestic Product, representing the aggregate monetary value of all final goods and services produced within a country's borders in a specific period.</div>`,
          explanation: "GDP stands for Gross Domestic Product.",
          audioScript: "Question: What is the full form of GDP? Answer: Gross Domestic Product."
        },
        {
          id: "soc_em_4_extra_1m_2",
          subSectionId: "sec_soc_em_4_extra",
          type: "1m",
          mark: "1 Mark",
          examYear: "2025/2026",
          examTag: "Extra Practice (1M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "Which economic sector includes agriculture, forestry, and fishing?",
          options: ["a) Primary Sector","b) Secondary Sector","c) Tertiary Sector","d) Quaternary Sector"],
          ans: `<div style="line-height:1.8;">Answer: <b>a) Primary Sector</b>.<br>The Primary Sector (agricultural sector) directly harvests natural resources and comprises farming, animal husbandry, forestry, mining, and fishing.</div>`,
          explanation: "Agriculture and fishing belong to the Primary Sector.",
          audioScript: "Question: Which sector includes agriculture and fishing? Answer: Primary Sector."
        },
        {
          id: "soc_em_4_extra_1m_3",
          subSectionId: "sec_soc_em_4_extra",
          type: "1m",
          mark: "1 Mark",
          examYear: "2025/2026",
          examTag: "Extra Practice (1M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "Which sector includes manufacturing and construction industries?",
          options: ["a) Primary Sector","b) Secondary Sector","c) Tertiary Sector","d) Public Sector"],
          ans: `<div style="line-height:1.8;">Answer: <b>b) Secondary Sector</b>.<br>The Secondary Sector (industrial sector) transforms primary raw materials into finished usable commodities through manufacturing and processing.</div>`,
          explanation: "Manufacturing belongs to the Secondary Sector.",
          audioScript: "Question: Which sector includes manufacturing industries? Answer: Secondary Sector."
        },
        {
          id: "soc_em_4_extra_1m_4",
          subSectionId: "sec_soc_em_4_extra",
          type: "1m",
          mark: "1 Mark",
          examYear: "2025/2026",
          examTag: "Extra Practice (1M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "Which sector provides intangible services such as banking, insurance, and education?",
          options: ["a) Primary Sector","b) Secondary Sector","c) Tertiary Sector","d) Unorganized Sector"],
          ans: `<div style="line-height:1.8;">Answer: <b>c) Tertiary Sector</b>.<br>The Tertiary Sector (services sector) produces vital services including banking, transport, education, health, communication, and information technology.</div>`,
          explanation: "Banking and education belong to the Tertiary Sector.",
          audioScript: "Question: Which sector provides services such as banking and education? Answer: Tertiary Sector."
        },
        {
          id: "soc_em_4_extra_1m_5",
          subSectionId: "sec_soc_em_4_extra",
          type: "1m",
          mark: "1 Mark",
          examYear: "2025/2026",
          examTag: "Extra Practice (1M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "What is Per Capita Income (PCI)?",
          options: ["a) Average income per person in a country","b) Total income of rich families","c) Minimum daily wage of a labourer","d) Total tax collected by government"],
          ans: `<div style="line-height:1.8;">Answer: <b>a) Average income per person in a country</b>.<br>Per Capita Income is obtained by dividing the total National Income by the country's Total Population (<b>PCI = National Income ÷ Population</b>), reflecting living standards.</div>`,
          explanation: "Per Capita Income = National Income / Total Population.",
          audioScript: "Question: What is per capita income? Answer: Average income per person, calculated by dividing national income by total population."
        },
        {
          id: "soc_em_4_extra_2m_1",
          subSectionId: "sec_soc_em_4_extra",
          type: "2m",
          mark: "2 Marks",
          examYear: "2025/2026",
          examTag: "Extra Practice (2M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "Define Gross Domestic Product (GDP).",
          ans: `<div style="line-height:1.8;">
        <b>Gross Domestic Product (GDP):</b><br>
        • GDP is the total monetary value of all <b>final goods and services</b> produced within the domestic geographical territory of a country during a particular period of time (normally one year).<br>
        • <b>Equation: GDP = C + I + G + (X - M)</b><br>
        (where C = Consumption, I = Investment, G = Government expenditure, X - M = Net Exports).
      </div>`,
          explanation: "Total market value of all final goods and services produced domestically within a year.",
          audioScript: "Question: Define GDP. Answer: GDP is the total monetary value of all final goods and services produced within the domestic territory of a country during a particular period, usually one year."
        },
        {
          id: "soc_em_4_extra_2m_2",
          subSectionId: "sec_soc_em_4_extra",
          type: "2m",
          mark: "2 Marks",
          examYear: "2025/2026",
          examTag: "Extra Practice (2M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "Differentiate between economic growth and economic development.",
          ans: `<div style="line-height:1.8;">
        <b>Economic Growth vs Economic Development:</b><br><br>
        <table style="width:100%; border-collapse:collapse; margin-top:6px;">
          <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1;">
            <th style="padding:6px; text-align:left;">Economic Growth</th>
            <th style="padding:6px; text-align:left;">Economic Development</th>
          </tr>
          <tr style="border-bottom:1px solid #e2e8f0;">
            <td style="padding:6px;">Increase in real national output and national income over time.</td>
            <td style="padding:6px;">Progress in standard of living, reduction in poverty, and better health/literacy.</td>
          </tr>
          <tr>
            <td style="padding:6px;">Primarily a quantitative measure (GDP/GNP).</td>
            <td style="padding:6px;">Both quantitative and qualitative measure (Human Development Index - HDI).</td>
          </tr>
        </table>
      </div>`,
          explanation: "Growth is quantitative output rise; development is qualitative socio-economic progress and well-being.",
          audioScript: "Question: Differentiate between economic growth and economic development. Answer: Economic growth is the increase in real national output and is mainly quantitative. Economic development is improvement in overall human well-being and is both quantitative and qualitative."
        },
        {
          id: "soc_em_4_extra_2m_3",
          subSectionId: "sec_soc_em_4_extra",
          type: "2m",
          mark: "3 Marks (Short Answer)",
          examYear: "2025/2026",
          examTag: "Extra Practice (3M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "Explain the three sectors of the economy.",
          ans: `<div style="line-height:1.8;">
        <b>Three Major Sectors of the Economy:</b><br>
        1. <b>Primary Sector (Agriculture):</b> Extracts and gathers raw products directly from nature (farming, animal husbandry, fishing, mining, forestry). Employs the largest workforce in India.<br>
        2. <b>Secondary Sector (Manufacturing & Industry):</b> Processes raw materials into finished consumer and capital goods using machines and technology (textiles, steel, automobiles, electronics, construction).<br>
        3. <b>Tertiary Sector (Services):</b> Provides essential services that support society and industry (banking, education, transport, healthcare, IT). Generates more than 53% of India's GDP.
      </div>`,
          explanation: "Primary (nature), Secondary (processing/factories), Tertiary (services).",
          audioScript: "Question: Explain the three sectors of the economy. Answer: Primary Sector includes agriculture and mining. Secondary Sector includes manufacturing and construction. Tertiary Sector includes services like banking, transport, and education."
        },
        {
          id: "soc_em_4_extra_2m_4",
          subSectionId: "sec_soc_em_4_extra",
          type: "2m",
          mark: "3 Marks (Short Answer)",
          examYear: "2025/2026",
          examTag: "Extra Practice (3M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "What are the limitations of GDP as a measure of welfare?",
          ans: `<div style="line-height:1.8;">
        <b>Limitations of GDP as a Measure of Welfare:</b><br>
        1. <b>Ignores Income Distribution:</b> A high GDP does not show whether national wealth is shared equitably among citizens or accumulated by a tiny wealthy elite.<br>
        2. <b>Excludes Non-Market Services:</b> Productive unpaid household work (housewives' labour, childcare, eldercare) is left uncounted in GDP.<br>
        3. <b>Neglects Environmental Damage:</b> GDP counts industrial production as positive output but ignores negative costs like severe pollution, deforestation, and resource depletion.
      </div>`,
          explanation: "GDP ignores income equity, unpaid domestic work, and environmental costs.",
          audioScript: "Question: What are the limitations of GDP as a measure of welfare? Answer: GDP does not show income distribution, does not measure unpaid household work, and does not account for environmental degradation."
        },
        {
          id: "soc_em_4_extra_5m_1",
          subSectionId: "sec_soc_em_4_extra",
          type: "5m",
          mark: "5 Marks (Detailed)",
          examYear: "2025/2026",
          examTag: "Extra Detailed (5M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "Explain the importance of GDP in measuring economic growth.",
          ans: `<div style="line-height:1.8;">
        <b>Importance of GDP in Measuring Economic Growth:</b><br><br>
        <b>1. Comprehensive Macroeconomic Indicator:</b><br>
        • GDP measures the total market value of all final goods and services produced within the country, serving as the benchmark barometer of economic size and health.<br><br>
        <b>2. Evaluating Productive Performance:</b><br>
        • It helps evaluate how effectively the nation's natural resources, industrial machinery, and labour force are employed in wealth generation.<br><br>
        <b>3. Year-on-Year Growth & Trend Comparison:</b><br>
        • Tracking Real GDP over consecutive quarters and years enables calculation of national growth rates, indicating whether the economy is expanding or entering recession.<br><br>
        <b>4. Framework for Government Policy Formulation:</b><br>
        • GDP trends assist central and state governments in framing fiscal policies (tax rates, infrastructure spending, poverty alleviation) and monetary policies (interest rates, money supply).<br><br>
        <b>5. Understanding Sectoral Transformation:</b><br>
        • By decomposing GDP into Primary (Agriculture), Secondary (Industry), and Tertiary (Services) contributions, policymakers detect structural shifts from farm-dependent to modern service/industrial economies.
      </div>`,
          detailedSolution: {
            step1: "Primary barometer of national economic output and productive strength",
            step2: "Facilitates multi-year growth comparisons and international performance ranking",
            step3: "Essential guide for macroeconomic fiscal/monetary policies and sectoral planning"
          },
          mistake_warning: `🎯 Key Exam Tip:
• Detail: 1. Total Output Barometer, 2. Performance Tracking, 3. Comparative Growth, 4. Policy Planning, 5. Sectoral Composition.
• Highlight that the Services (Tertiary) sector contributes over 53% of India's GDP.`,
          explanation: "GDP tracks overall national output, sectoral trends, economic health, and guides economic policy.",
          audioScript: "Question: Explain the importance of GDP in measuring economic growth. Answer: GDP measures total output, tracks national performance, allows comparison between years, guides government policy, and identifies sectoral contributions."
        },
        {
          id: "soc_em_4_extra_2m_5",
          subSectionId: "sec_soc_em_4_extra",
          type: "2m",
          mark: "2 Marks",
          examYear: "2025/2026",
          examTag: "Extra Practice (2M)",
          sectionTag: "Additional Practice (In-Text)",
          isImportant: true,
          isAdditionalPractice: true,
          q: "Differentiate between Nominal GDP and Real GDP.",
          ans: `<div style="line-height:1.8;">
        <b>Difference between Nominal GDP and Real GDP:</b><br><br>
        <table style="width:100%; border-collapse:collapse; margin-top:6px;">
          <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1;">
            <th style="padding:6px; text-align:left;">Nominal GDP</th>
            <th style="padding:6px; text-align:left;">Real GDP</th>
          </tr>
          <tr style="border-bottom:1px solid #e2e8f0;">
            <td style="padding:6px;">Calculated using current market prices of the same year.</td>
            <td style="padding:6px;">Calculated using constant base-year prices.</td>
          </tr>
          <tr>
            <td style="padding:6px;">Influenced by price changes and inflation.</td>
            <td style="padding:6px;">Adjusted for inflation; reflects genuine physical output growth.</td>
          </tr>
        </table>
      </div>`,
          explanation: "Nominal GDP is evaluated at current market prices; Real GDP is inflation-adjusted at constant base-year prices.",
          audioScript: "Question: Differentiate between Nominal GDP and Real GDP. Answer: Nominal GDP is measured at current market prices including inflation. Real GDP is measured at constant base-year prices and reflects actual output growth."
        }
      ]
    }

  ]
};

if (typeof window !== 'undefined') { window.SOCIAL_EM_UNIT_4_DATA = SOCIAL_EM_UNIT_4_DATA; }
