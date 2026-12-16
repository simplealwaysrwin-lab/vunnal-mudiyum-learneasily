/* ============================================================================
   CBSE Class 10 Science (Code 086, NCERT 2026–27) — Ch 12: Magnetic Effects of Electric Current
   Note: Electric Motor, EMI, Fleming's Right-Hand Rule, and Generator are rationalised out.
   ============================================================================ */
window.CBSE10_SCIENCE_CHAPTERS = (window.CBSE10_SCIENCE_CHAPTERS || []).concat([
  {
    num: 12, id: "s10_ch12", subject: "science",
    unit: "Unit IV: Physics", unitMarks: 13,
    title: "Magnetic Effects of Electric Current",
    summary: "Magnetic field lines & properties, straight conductor & solenoid fields, Right-Hand Thumb Rule, force on current-carrying conductor, Fleming's Left-Hand Rule, and domestic electric circuits (live, neutral, earth, fuse, overloading).",
    deletedNote: "Removed from NCERT (NOT in 2026–27 Board Exam): Electric Motor, Electromagnetic Induction (EMI), Fleming's Right-Hand Rule, and Electric Generator.",
    formulas: [
      { title: "Right-Hand Thumb Rule", expr: "Thumb = Current (I)  •  Curled fingers = Magnetic field lines (B)" },
      { title: "Fleming's Left-Hand Rule", expr: "Thumb = Force/Motion (F) • Forefinger = Field (B) • Middle = Current (I)" },
      { title: "Indian Domestic Supply", expr: "AC • 220 V • 50 Hz (changes direction 100 times/sec)" },
      { title: "Wire Colours (Standard)", expr: "Live: Red  •  Neutral: Black  •  Earth: Green" },
      { title: "Two Current Ratings", expr: "15 A (geysers/AC)  •  5 A (bulbs/fans)" }
    ],
    revisionTable: [
      { topic: "Field line direction", rule: "Outside magnet: N → S • Inside magnet: S → N (closed loops)" },
      { topic: "Why lines never cross", rule: "Crossing would mean two directions of B at one point (impossible)" },
      { topic: "Inside a solenoid", rule: "Parallel, equidistant straight lines → UNIFORM magnetic field" },
      { topic: "Electromagnet core", rule: "Soft iron core inside solenoid (strong temporary magnet)" },
      { topic: "Earth wire role", rule: "Low-resistance path to ground preventing electric shocks" },
      { topic: "Fuse role", rule: "Prevents damage during short-circuiting & overloading (Joule heating)" }
    ],
    practiceTargets: [
      { type: "PART A – 1 Mark", count: "8 Qs (incl. 2 Assertion–Reason ✓)" },
      { type: "PART B – 2 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART C – 3 Marks", count: "7 Qs (Included ✓)" },
      { type: "PART D – 4 Marks (Case Study)", count: "4 Qs (Included ✓)" },
      { type: "PART E – 5 Marks (Long Answer)", count: "4 Qs (Included ✓)" }
    ],
    questions: [
      { id: "sc12_q01", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q1. Why do two magnetic field lines never intersect each other?",
        ans: "<div class='step-line'>If two field lines crossed, at the point of intersection a compass needle would have to point in <b>two directions at the same time</b>, which is physically impossible.</div><span class='ans-box'>Compass cannot point two ways</span>",
        teacherNote: "Guaranteed 1-mark or 2-mark board exam question!",
        practice: { q: "Are magnetic field lines closed curves?", ans: "<b>Yes</b> — N → S outside, S → N inside." },
        steps: [{ badge: "Proof", html: "Intersection ⇒ 2 field directions (impossible)." }] },
      { id: "sc12_q02", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q2. What is the nature of the magnetic field inside a long current-carrying solenoid?",
        ans: "<div class='step-line'><b>Uniform</b> — represented by parallel, equally spaced straight lines pointing from S to N inside.</div><span class='ans-box'>Uniform (parallel straight lines)</span>",
        teacherNote: "Field outside a solenoid resembles a <b>bar magnet</b>!",
        practice: { q: "What core material makes a strong electromagnet?", ans: "<b>Soft iron</b>." },
        steps: [{ badge: "Field", html: "Parallel &amp; equidistant → uniform everywhere inside." }] },
      { id: "sc12_q03", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q3. What is the frequency and voltage of domestic AC supply in India?",
        ans: "<div class='step-line'>Voltage: <b>220 V</b>. Frequency: <b>50 Hz</b> (reverses direction <b>100 times</b> per second).</div><span class='ans-box'>220 V • 50 Hz (100 reversals/s)</span>",
        teacherNote: "Watch that MCQ trap: 50 Hz = 50 cycles = <b>100 direction changes per second</b>!",
        practice: { q: "Which current flows from a dry cell: AC or DC?", ans: "<b>DC (Direct Current)</b>." },
        steps: [{ badge: "Supply", html: "220 V AC, 50 Hz." }] },
      { id: "sc12_q04", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q4. State the insulation colours of live, neutral, and earth wires.",
        ans: "<div class='step-line'>• <b>Live wire:</b> Red (positive)<br>• <b>Neutral wire:</b> Black (negative)<br>• <b>Earth wire:</b> Green (safety)</div><span class='ans-box'>Red (Live) • Black (Neutral) • Green (Earth)</span>",
        teacherNote: "Easy check: <b>Green = Ground (Earth)</b>, Red = Live danger, Black = Neutral!",
        practice: { q: "On which wire should a switch and fuse always be connected?", ans: "<b>Live wire (Red)</b>." },
        steps: [{ badge: "Colours", html: "Live: Red; Neutral: Black; Earth: Green." }] },
      { id: "sc12_q17", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q17. What is the shape of magnetic field lines around a straight current-carrying conductor?",
        ans: "<div class='step-line'><b>Concentric circles</b> centred on the wire, lying in planes perpendicular to the conductor.</div><span class='ans-box'>Concentric circles</span>",
        teacherNote: "Circles grow farther apart as distance from the wire increases — showing the field weakens!",
        practice: { q: "Which activity demonstrates concentric circular field lines visually?", ans: "Sprinkling <b>iron filings</b> on cardboard pierced by a vertical current-carrying wire." },
        steps: [{ badge: "Pattern", html: "Concentric circles centred on the straight wire." }] },
      { id: "sc12_q18", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark", level: "both",
        q: "Q18. Name the rule used to find the direction of force on a current-carrying conductor placed in a magnetic field.",
        ans: "<div class='step-line'><b>Fleming's Left-Hand Rule</b> (Thumb = Force, Forefinger = Magnetic Field, Middle finger = Current).</div><span class='ans-box'>Fleming's Left-Hand Rule</span>",
        teacherNote: "Keep the two syllabus rules distinct: <b>Thumb Rule</b> = field around wire; <b>Fleming's Left-Hand</b> = force on wire!",
        practice: { q: "At what angle between current and magnetic field is the force zero?", ans: "<b>0° or 180°</b> (parallel to field)." },
        steps: [{ badge: "Rule", html: "<b>Fleming's Left-Hand Rule</b> (F–B–I mutually perpendicular)." }] },
      { id: "sc12_q19", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q19. <b>Assertion (A):</b> Two magnetic field lines never intersect each other.<br><b>Reason (R):</b> If they intersected, a compass needle placed at that point would have to point in two directions simultaneously, which is impossible.",
        ans: "<div class='step-line'>• <b>Assertion (A) is TRUE:</b> Magnetic field lines never cross.</div><div class='step-line'>• <b>Reason (R) is TRUE</b> and gives the exact physical proof of why they cannot cross.</div><span class='ans-box'>Option (a): Both A and R are true, and R is the correct explanation of A</span>",
        teacherNote: "One of the most frequent Assertion–Reason pairs in Class 10 Science pre-boards and boards!",
        practice: { q: "Where do magnetic field lines appear most crowded around a bar magnet?", ans: "Near the <b>two poles (N and S)</b>." },
        steps: [{ badge: "Evaluate A & R", html: "A = True; R = True (two directions impossible)." }, { badge: "Option", html: "<b>(a)</b> R correctly explains A." }] },
      { id: "sc12_q20", part: "PART A – 1 MARK QUESTIONS", marks: 1, type: "1 Mark (Assertion–Reason)", level: "both",
        q: "Q20. <b>Assertion (A):</b> The magnetic field inside a long current-carrying solenoid is uniform at all points.<br><b>Reason (R):</b> Inside a solenoid, the field lines are concentric circles produced by a permanent steel core.",
        ans: "<div class='step-line'>• <b>Assertion (A) is TRUE:</b> Field inside a long solenoid is uniform (parallel, equally spaced straight lines).</div><div class='step-line'>• <b>Reason (R) is FALSE:</b> Field lines inside a solenoid are <b>parallel straight lines</b> (not concentric circles), and an electromagnet uses a <b>soft iron</b> core (not permanent steel).</div><span class='ans-box'>Option (c): A is true, but R is false</span>",
        teacherNote: "Concentric circles belong to a <b>straight wire</b>, whereas parallel straight lines belong to a <b>solenoid</b>!",
        practice: { q: "Which magnet pattern does the external field of a solenoid resemble?", ans: "A <b>bar magnet</b>." },
        steps: [{ badge: "Evaluate A & R", html: "A = True; R = False (lines are parallel straight lines; soft iron core)." }, { badge: "Option", html: "<b>(c)</b> A is true, R is false." }] },

      { id: "sc12_q05", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q5. State the Right-Hand Thumb Rule (Maxwell's corkscrew rule).",
        ans: "<div class='step-line'>Hold a current-carrying straight conductor in your <b>right hand</b> so the <b>thumb</b> points along the direction of <b>current</b>. Then your <b>curled fingers</b> show the direction of <b>magnetic field lines</b> around the wire.</div><span class='ans-box'>Thumb = I • Fingers = B</span>",
        teacherNote: "Remember: Current UP → anticlockwise field; Current DOWN → clockwise field (seen from above)!",
        practice: { q: "How does B change as distance from a straight wire increases?", ans: "It <b>decreases</b> (concentric circles grow wider)." },
        steps: [{ badge: "Rule", html: "Right hand: Thumb → I, Fingers → B." }] },
      { id: "sc12_q06", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q6. State Fleming's Left-Hand Rule and where it is used.",
        ans: "<div class='step-line'>Stretch the <b>thumb, forefinger, and middle finger</b> of your <b>left hand</b> mutually perpendicular: <b>Forefinger</b> = Magnetic Field (B), <b>Middle finger</b> = Current (I), <b>Thumb</b> = Force/Motion (F).</div><div class='step-line'>Used to find direction of force on a current-carrying conductor placed in a magnetic field.</div><span class='ans-box'>F-B-I (Father-Mother-Child)</span>",
        teacherNote: "Memory trick: <b>Thumb = Force (Father)</b>, <b>Fore = B-Field (Mother)</b>, <b>Middle = Current (Child)</b>!",
        practice: { q: "When is the force on a current-carrying wire in a magnetic field maximum?", ans: "When wire is <b>perpendicular (90°)</b> to the field." },
        steps: [{ badge: "Fingers", html: "Thumb: F; Fore: B; Middle: I (all 90°)." }] },
      { id: "sc12_q07", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q7. What is the function of an earth wire? Why is it necessary to earth metallic appliances?",
        ans: "<div class='step-line'>The green <b>earth wire</b> connects the metallic body of appliances (iron, fridge, toaster) to a metal plate buried deep in earth, giving a <b>low-resistance path</b> for leakage current. This keeps the body at earth potential and prevents severe <b>electric shock</b>.</div><span class='ans-box'>Prevents electric shock from leakage</span>",
        teacherNote: "Keywords: <b>low-resistance path</b> + <b>earth potential</b> + <b>prevents shock</b>!",
        practice: { q: "Which appliances use a 3-pin plug with an earth pin?", ans: "Metallic heavy appliances (iron, geyser, fridge)." },
        steps: [{ badge: "Safety", html: "Low-R leak path to earth → no shock." }] },
      { id: "sc12_q08", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q8. Distinguish between short-circuiting and overloading.",
        ans: "<div class='step-line'><b>Short-circuiting:</b> Live and neutral wires come in <b>direct contact</b> (damaged insulation / fault) → resistance drops sharply, huge current flows → sparks/fire.</div><div class='step-line'><b>Overloading:</b> Too many high-power appliances plugged into a <b>single socket</b> (or sudden voltage surge) → total current exceeds safe rating.</div><span class='ans-box'>Direct contact vs Too many appliances</span>",
        teacherNote: "Both produce excess current and are stopped by an <b>electric fuse</b>!",
        practice: { q: "On which effect of current does a fuse work?", ans: "<b>Heating effect</b> (Joule's law)." },
        steps: [{ badge: "Short Circuit", html: "Live touches neutral → huge spike." }, { badge: "Overload", html: "Too many devices in one socket." }] },
      { id: "sc12_q21", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q21. What is an electromagnet? Why is soft iron preferred over steel for its core?",
        ans: "<div class='step-line'>An <b>electromagnet</b> is a strong temporary magnet made by placing a <b>soft iron core</b> inside a current-carrying solenoid.</div><div class='step-line'>Soft iron is preferred because it gets magnetised quickly and <b>loses its magnetism immediately</b> once the current is switched off (unlike steel, which retains permanent magnetism).</div><span class='ans-box'>Soft iron = strong temporary magnet</span>",
        teacherNote: "Key distinction: <b>Soft iron</b> → electromagnets; <b>Steel</b> → permanent magnets!",
        practice: { q: "Name two everyday uses of electromagnets.", ans: "<b>Electric bells, cranes lifting scrap iron</b> (and speakers/relays)." },
        steps: [{ badge: "Definition", html: "Solenoid + soft iron core." }, { badge: "Why soft iron", html: "Magnetises &amp; demagnetises easily." }] },
      { id: "sc12_q22", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q22. A current flows through a horizontal power line from east to west. Using the Right-Hand Thumb Rule, find the direction of the magnetic field (i) directly below the line and (ii) directly above the line.",
        ans: "<div class='step-line'>Point right thumb towards <b>west</b> (direction of current). Looking from the <b>east end</b>, curled fingers turn <b>clockwise</b> around the wire:</div><div class='step-line'>• <b>(i) Directly below the wire:</b> From <b>north to south</b> (towards <b>south</b>).<br>• <b>(ii) Directly above the wire:</b> From <b>south to north</b> (towards <b>north</b>).</div><span class='ans-box'>Below: North → South • Above: South → North</span>",
        teacherNote: "Exact NCERT Ch 12 in-text example! Always specify 'looking from the east end → clockwise'!",
        practice: { q: "If the current reversed (west to east), what would the field directly below the wire be?", ans: "From <b>south to north</b> (towards north)." },
        steps: [{ badge: "Thumb West", html: "From east end, fingers curl clockwise." }, { badge: "Result", html: "Below: <b>South</b>; Above: <b>North</b>." }] },
      { id: "sc12_q23", part: "PART B – 2 MARK QUESTIONS", marks: 2, type: "2 Marks", level: "both",
        q: "Q23. Why does a magnetic compass needle deflect when brought near a bar magnet or a current-carrying wire?",
        ans: "<div class='step-line'>A compass needle is itself a <b>small bar magnet</b> pivoted freely. When brought near a bar magnet, the two magnetic fields interact and exert a force (deflecting it).</div><div class='step-line'>When placed near a current-carrying wire, it deflects because an <b>electric current produces a magnetic field</b> around itself (Oersted's discovery).</div><span class='ans-box'>Compass is a small magnet (Oersted's effect)</span>",
        teacherNote: "Credit <b>Hans Christian Oersted (1820)</b> for discovering the link between electricity and magnetism!",
        practice: { q: "What happens to the compass deflection if current direction is reversed?", ans: "The needle deflects in the <b>opposite direction</b>." },
        steps: [{ badge: "Reason", html: "Compass = small magnet; current creates magnetic field." }] },

      { id: "sc12_q09", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q9. List three properties of magnetic field lines around a bar magnet.",
        ans: "<div class='step-line'>1. Outside the magnet they emerge from <b>North pole</b> and merge at <b>South pole</b> (inside: S → N), forming <b>closed continuous curves</b>.<br>2. Closer/crowded lines near the poles indicate a <b>stronger magnetic field</b>.<br>3. Two field lines <b>never intersect</b> each other.</div><span class='ans-box'>Closed curves • Poles strongest • Never cross</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 520 230' width='520' height='230' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Magnetic field lines around a bar magnet from North to South outside and South to North inside'><defs><marker id='ch12b-a' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1e293b'/></marker><marker id='ch12b-i' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#fde047'/></marker></defs><rect x='0' y='0' width='520' height='230' fill='#f8fafc' rx='8'/><text x='138' y='20' font-size='12.5' font-weight='800' fill='#1e293b'>Magnetic Field Lines Around a Bar Magnet</text><path d='M 180 102 C 130 62, 215 62, 258 62' fill='none' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ch12b-a)'/><path d='M 258 62 C 305 62, 390 62, 340 102' fill='none' stroke='#1e293b' stroke-width='1.8'/><path d='M 180 96 C 72 30, 198 30, 258 30' fill='none' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ch12b-a)'/><path d='M 258 30 C 322 30, 448 30, 340 96' fill='none' stroke='#1e293b' stroke-width='1.8'/><path d='M 180 128 C 130 168, 215 168, 258 168' fill='none' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ch12b-a)'/><path d='M 258 168 C 305 168, 390 168, 340 128' fill='none' stroke='#1e293b' stroke-width='1.8'/><path d='M 180 134 C 72 200, 198 200, 258 200' fill='none' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ch12b-a)'/><path d='M 258 200 C 322 200, 448 200, 340 134' fill='none' stroke='#1e293b' stroke-width='1.8'/><line x1='180' y1='115' x2='116' y2='115' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ch12b-a)'/><line x1='118' y1='115' x2='68' y2='115' stroke='#1e293b' stroke-width='1.8'/><line x1='452' y1='115' x2='398' y2='115' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ch12b-a)'/><line x1='400' y1='115' x2='340' y2='115' stroke='#1e293b' stroke-width='1.8'/><rect x='180' y='92' width='80' height='46' fill='#dc2626' stroke='#0f172a' stroke-width='2.2' rx='2'/><rect x='260' y='92' width='80' height='46' fill='#2563eb' stroke='#0f172a' stroke-width='2.2' rx='2'/><line x1='328' y1='115' x2='245' y2='115' stroke='#fde047' stroke-width='1.8' stroke-dasharray='4 3' marker-end='url(#ch12b-i)'/><line x1='248' y1='115' x2='190' y2='115' stroke='#fde047' stroke-width='1.8' stroke-dasharray='4 3'/><text x='206' y='121' font-size='16' font-weight='800' fill='#ffffff'>N</text><text x='304' y='121' font-size='16' font-weight='800' fill='#ffffff'>S</text><text x='200' y='52' font-size='10.5' font-weight='700' fill='#1e3a8a'>Outside: N → S</text><text x='215' y='154' font-size='10' font-weight='700' fill='#92400e'>Inside: S → N (dashed)</text><text x='38' y='140' font-size='9.5' font-weight='700' fill='#dc2626'>Denser =</text><text x='38' y='152' font-size='9.5' font-weight='700' fill='#dc2626'>Stronger</text><text x='416' y='140' font-size='9.5' font-weight='700' fill='#2563eb'>Lines never</text><text x='416' y='152' font-size='9.5' font-weight='700' fill='#2563eb'>intersect</text><text x='155' y='220' font-size='10.5' font-weight='700' fill='#334155'>Closed continuous curves (strongest at poles N and S)</text></svg><div class='diagram-cap'>Field lines emerge from North and merge at South outside the magnet, and return S → N inside, forming closed loops that never intersect.</div></div>",
        teacherNote: "Always write BOTH outside (N → S) and inside (S → N) directions!",
        practice: { q: "Where is a bar magnet's field strongest?", ans: "At its <b>two poles (N and S)</b>." },
        steps: [{ badge: "3 Properties", html: "Closed loops, strongest at poles, never cross." }] },
      { id: "sc12_q10", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q10. How can you increase the strength of the magnetic field inside a current-carrying solenoid?",
        ans: "<div class='step-line'>1. <b>Increase the current (I)</b> flowing through the coil.<br>2. <b>Increase the number of turns per unit length</b> (tighter winding).<br>3. Insert a <b>soft iron core</b> inside the solenoid (forms a strong electromagnet).</div><span class='ans-box'>↑ Current • ↑ Turns • Soft iron core</span>",
        teacherNote: "Same 3 factors boost the strength of an electromagnet!",
        practice: { q: "Give two advantages of an electromagnet over a permanent magnet.", ans: "Can be <b>switched on/off</b> &amp; its strength/polarity can be changed." },
        steps: [{ badge: "3 Ways", html: "More current, more turns, soft iron core." }] },
      { id: "sc12_q11", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q11. Why is an electric fuse essential in domestic circuits? State its material property and connection.",
        ans: "<div class='step-line'><b>Function:</b> Safety device that melts and <b>breaks the circuit</b> when excessive current flows during short-circuiting or overloading, preventing fires and appliance damage.</div><div class='step-line'><b>Material:</b> Low melting point alloy (tin-lead) with suitable thickness/rating.</div><div class='step-line'><b>Connection:</b> Always connected in <b>series</b> with the <b>live wire</b>.</div><span class='ans-box'>Series on live wire • Low melting point</span>",
        teacherNote: "Never replace a blown fuse with thick copper wire — it defeats protection!",
        practice: { q: "Can an electric oven (2 kW, 220 V) run safely on a 5 A circuit?", ans: "<b>No</b> — I = 2000/220 = 9.09 A &gt; 5 A (needs 15 A circuit)." },
        steps: [{ badge: "Fuse", html: "Melts on excess I; series on live wire; low m.p." }] },
      { id: "sc12_q12", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q12. State three factors affecting the force experienced by a current-carrying conductor in a magnetic field.",
        ans: "<div class='step-line'>1. Magnitude of <b>current (I)</b> — greater I gives greater force.<br>2. Strength of <b>magnetic field (B)</b> — stronger magnet gives greater force.<br>3. <b>Length (L)</b> of conductor inside the field &amp; angle with B (maximum at <b>90°</b>, zero when parallel 0°).</div><span class='ans-box'>Depends on I, B, L &amp; angle (max at 90°)</span>",
        teacherNote: "Reversing EITHER I or B reverses the force; reversing BOTH keeps direction the same!",
        practice: { q: "What is the force if a conductor lies parallel to the magnetic field?", ans: "<b>Zero</b>." },
        steps: [{ badge: "Factors", html: "Current I, field B, length L, angle (90° max)." }] },
      { id: "sc12_q24", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q24. Name the three wires used in Indian domestic electric circuits. State each wire's insulation colour, the standard potential difference between live and neutral, and the safety role of the earth wire.",
        ans: "<div class='step-line'>1. <b>Live wire (Red insulation):</b> High potential (220 V).<br>2. <b>Neutral wire (Black insulation):</b> Zero potential (return path).<br>3. <b>Earth wire (Green insulation):</b> Safety wire connected to a metal plate deep in earth.</div><div class='step-line'>Standard potential difference (live to neutral) = <b>220 V</b> (AC, 50 Hz).</div><div class='step-line'><b>Earth wire role:</b> Provides a low-resistance path for leakage current on metallic bodies, preventing severe electric shocks.</div><span class='ans-box'>Red (Live), Black (Neutral), Green (Earth) • 220 V</span>",
        teacherNote: "Always put <b>switches and fuses on the Red Live wire</b> — never on Neutral!",
        practice: { q: "Why is it dangerous to touch a switch with wet hands?", ans: "Water lowers skin resistance, increasing current flow through the body (shock)." },
        steps: [{ badge: "3 Wires", html: "Red Live, Black Neutral, Green Earth (220 V)." }, { badge: "Safety", html: "Earth wire drains leakage current safely." }] },
      { id: "sc12_q25", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q25. Distinguish between a permanent bar magnet and an electromagnet on three points.",
        ans: "<div class='step-line'>1. <b>Permanence:</b> Bar magnet is <b>permanent</b>; electromagnet is <b>temporary</b> (acts only while current flows).</div><div class='step-line'>2. <b>Strength:</b> Bar magnet has <b>fixed</b> strength; electromagnet strength can be <b>increased/decreased</b> by changing current or coil turns.</div><div class='step-line'>3. <b>Polarity:</b> Bar magnet poles are <b>fixed</b>; electromagnet poles can be <b>reversed</b> by reversing current direction.</div><span class='ans-box'>Temporary • Adjustable strength • Reversible poles</span>",
        teacherNote: "Presentation tip: write as a clean 3-row table in the board exam for instant 3/3!",
        practice: { q: "Which material is used for permanent magnets?", ans: "<b>Steel</b> (or Alnico alloys)." },
        steps: [{ badge: "3 Points", html: "Permanence, strength control, polarity reversal." }] },
      { id: "sc12_q26", part: "PART C – 3 MARK QUESTIONS", marks: 3, type: "3 Marks", level: "both",
        q: "Q26. State how the force on a current-carrying conductor placed perpendicular to a magnetic field changes when: (i) current is doubled, (ii) direction of current is reversed, and (iii) BOTH current and magnetic field directions are reversed.",
        ans: "<div class='step-line'><b>(i) Current doubled:</b> Force becomes <b>twice as large</b> (F ∝ I).</div><div class='step-line'><b>(ii) Only current reversed:</b> Force acts in the <b>opposite direction</b> (reverses).</div><div class='step-line'><b>(iii) Both I and B reversed:</b> The two reversals cancel out — force remains in the <b>same direction</b>!</div><span class='ans-box'>2× Force • Reverses • Same direction</span>",
        teacherNote: "Think of minus × minus = plus! Reversing both I and B keeps F pointing the exact same way.",
        practice: { q: "What happens if only the magnet poles are swapped?", ans: "Force <b>reverses direction</b>." },
        steps: [{ badge: "Magnitude & Flip", html: "2I ⇒ 2F; flip one ⇒ flip F; flip both ⇒ same F." }] },

      { id: "sc12_q13", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q13. An electron enters a magnetic field horizontally from left to right; the magnetic field points vertically upward. (i) Direction of conventional current? (ii) Rule used to find force? (iii) Direction of force on electron? (iv) What if it were a proton?",
        ans: "<div class='step-line'><b>(i) Conventional current:</b> Opposite to electron motion → <b>right to left</b>!</div><div class='step-line'><b>(ii) Rule:</b> <b>Fleming's Left-Hand Rule</b>.</div><div class='step-line'><b>(iii)</b> Left-hand: Forefinger UP (B), Middle LEFT (I) → Thumb points <b>INTO the page</b>.</div><div class='step-line'><b>(iv) Proton (+):</b> Same as current direction → force points <b>OUT of the page</b>.</div><span class='ans-box'>Electron: Into page • Proton: Out of page</span>",
        teacherNote: "Biggest CBSE trap: For <b>electrons (−)</b>, always flip current direction FIRST before using Fleming's Left-Hand Rule!",
        practice: { q: "Does a neutron experience any force in a magnetic field?", ans: "<b>No</b> — it has zero charge." },
        steps: [
          {
            badge: "Flip electron direction for conventional current",
            html: "<div class='bb-factor-box'><div>Electrons carry <b>negative charge (−)</b>. Conventional current flows <b>opposite</b> to electron motion!</div><div style='margin-top:6px;'>Electron: Left → Right ⇒ Conventional I: <b>Right → Left</b></div><div style='margin-top:8px;'><span class='bb-ans-pill'>Conventional current = Right to Left</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Right to left.</div>",
            note: "Students, stop and do this step FIRST before lifting your hand! An electron is negatively charged, so conventional current flows opposite to the electron beam — from right to left!",
            speech: "Students, always do this step first before raising your left hand. Electrons carry negative charge, so conventional current flows opposite to the electron's motion. Since the electron moves left to right, conventional current flows right to left."
          },
          {
            badge: "Identify the rule to find force",
            html: "<div class='bb-factor-box'><div><b>Fleming's Left-Hand Rule</b> — stretch thumb, forefinger, and middle finger of the <b>left hand</b> mutually perpendicular:</div><div style='margin-top:6px;'>• <b>Forefinger</b> = Magnetic Field (B)<br>• <b>Middle finger</b> = Current (I)<br>• <b>Thumb</b> = Force / Motion (F)</div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Fleming's Left-Hand Rule.</div>",
            note: "Memory phrase: Father (Thumb = Force), Mother (Forefinger = Field), Child (Middle finger = Current)!",
            speech: "Answer two: we use Fleming's Left-Hand Rule. Hold your left hand's thumb, forefinger, and middle finger mutually perpendicular: forefinger along magnetic field, middle finger along current, and thumb shows the direction of force."
          },
          {
            badge: "Apply left hand for the electron",
            html: "<div class='bb-factor-box'><div>• Forefinger (B): <b>Vertically UP</b><br>• Middle finger (I): <b>LEFT</b> (right → left)<br>• Thumb (F): Points <b>INTO the page</b>!</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Force on electron = INTO the page</span></div></div>",
            note: "Check physically right now: point your left forefinger up toward the ceiling, rotate your middle finger left — your left thumb points straight away from you, into the page!",
            speech: "Align your left hand carefully. Point your forefinger vertically upward along the magnetic field. Turn your middle finger to the left along conventional current. Your thumb points away from you — straight into the page. Answer three: force on the electron acts into the page."
          },
          {
            badge: "Compare with a proton (+ charge)",
            html: "<div class='bb-factor-box'><div>A <b>proton (+)</b> has positive charge, so conventional current flows <b>with</b> it (left → right) — opposite to the electron case!</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Force on proton = OUT of the page</span></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Flipping particle charge (+ ↔ −) flips the force direction! Neutral particles (<b>neutrons</b>) feel <b>zero force</b>.</div>",
            note: "Since a proton is positive, its current goes left to right, flipping the force outward toward you — out of the page!",
            speech: "Finally, if it were a positively charged proton moving left to right, conventional current would point left to right. Therefore the force flips and acts out of the page. Remember, an uncharged neutron experiences zero force."
          }
        ] },
      { id: "sc12_q14", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q14. Why are two separate circuit ratings (5 A and 15 A) used in homes? Give two appliances for each and mention three precautions to prevent overloading.",
        ans: "<div class='step-line'>• <b>5 A circuit:</b> Low-power devices (bulbs, fans, TV, phone chargers).<br>• <b>15 A circuit:</b> High-power appliances (geysers, AC, electric oven, heater).</div><div class='step-line'><b>Precautions:</b> (1) Avoid plugging many appliances into one socket. (2) Don't run multiple heavy devices together. (3) Use proper fuse/MCB and undamaged insulation.</div><span class='ans-box'>5 A (lights/fans) • 15 A (AC/geyser)</span>",
        teacherNote: "Check current with I = P/220 to pick 5 A vs 15 A cleanly!",
        practice: { q: "Why is live + neutral potential difference in India 220 V?", ans: "Standard Indian household AC voltage specification." },
        steps: [
          {
            badge: "Why two separate ratings are needed",
            html: "<div class='bb-factor-box'><div>Different household appliances draw very different currents (<b>I = P / 220 V</b>). Separating low-power and high-power lines prevents light wiring from overheating and keeps faults isolated.</div></div>",
            note: "Students, a ten watt bulb draws barely zero point zero five amperes, while a two thousand watt geyser draws over nine amperes! Putting them on separate circuits keeps homes safe and economical.",
            speech: "Students, Indian homes use two separate current ratings because different appliances draw vastly different currents. Separating low-power lighting from high-power heating appliances prevents thin wires from overheating and avoids frequent tripping."
          },
          {
            badge: "5 A vs 15 A appliances table",
            html: "<table class='bb-table'><thead><tr><th>Circuit Rating</th><th>Appliance Type</th><th>Examples</th></tr></thead><tbody><tr><td><b>5 A Circuit</b></td><td>Low-power devices</td><td>LED bulbs, ceiling fans, TV, chargers</td></tr><tr><td><b>15 A Circuit</b></td><td>High-power appliances</td><td>Geysers, air conditioners, room heaters, ovens</td></tr></tbody></table>",
            note: "Always write at least two crisp examples under each rating.",
            speech: "The five ampere circuit powers low-wattage items such as bulbs, ceiling fans, televisions, and phone chargers. The fifteen ampere circuit uses thicker wires to power heavy appliances like geysers, air conditioners, room heaters, and ovens."
          },
          {
            badge: "Three precautions against overloading",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>1.</b> Do <b>not</b> plug too many appliances into a single socket (no daisy-chaining).</div><div class='bb-detail-line'><b>2.</b> Avoid switching on multiple heavy-power appliances simultaneously on the same line.</div><div class='bb-detail-line'><b>3.</b> Use properly rated <b>fuses / MCBs</b> and replace damaged or cracked wire insulation immediately.</div></div></div>",
            note: "State three practical, distinct precautions so you pick up all three marks effortlessly.",
            speech: "To prevent overloading, follow three precautions: first, never connect too many appliances to one socket. Second, avoid running multiple high-power devices together on the same circuit. Third, always install a properly rated fuse or circuit breaker and maintain intact wire insulation."
          },
          {
            badge: "Quick check rule (I = P / 220)",
            html: "<div class='bb-tip-box'><b>⚠️ Quick Test:</b> Whenever appliance power exceeds <b>1100 W</b> (1100 ÷ 220 = <b>5 A</b>), always place it on the <b>15 A circuit</b>!</div>",
            note: "Eleven hundred watts is the exact borderline on two hundred twenty volts — remember that handy number!",
            speech: "One handy exam rule: on a two hundred twenty volt supply, eleven hundred watts draws exactly five amperes. Any appliance above eleven hundred watts must go on the fifteen ampere circuit."
          }
        ] },
      { id: "sc12_q27", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q27. A student passes current vertically through a straight copper wire piercing a horizontal sheet of cardboard and sprinkles iron filings around it. (i) What pattern do the iron filings form when tapped gently? (ii) How does the field strength change if the current is doubled? (iii) How does field strength change as we move away from the wire? (iv) If current flows vertically DOWNWARD, is the magnetic field clockwise or anticlockwise when viewed from above?",
        ans: "<div class='step-line'><b>(i)</b> <b>Concentric circles</b> centred on the copper wire.</div><div class='step-line'><b>(ii)</b> Doubling the current <b>doubles the magnetic field strength</b> (more deflection on a compass needle; B ∝ I).</div><div class='step-line'><b>(iii)</b> Field strength <b>decreases</b> as distance from the wire increases (circles spread wider apart).</div><div class='step-line'><b>(iv)</b> Using the Right-Hand Thumb Rule (thumb pointing <b>downward</b>), curled fingers turn <b>clockwise</b> when viewed from above.</div><span class='ans-box'>Concentric circles • 2× stronger • Weaker far away • Clockwise</span>",
        teacherNote: "Quick compass trick: Current <b>UP → Anticlockwise</b>; Current <b>DOWN → Clockwise</b> (viewed from above)!",
        practice: { q: "What happens to the iron-filing circles if current increases without moving the card?", ans: "Field gets <b>stronger</b> (compass needle deflects more strongly)." },
        steps: [
          {
            badge: "Iron filings pattern around straight wire",
            html: "<div class='bb-factor-box'><div>Gently tapping the cardboard allows the iron filings to align along the magnetic field lines, forming neat:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Concentric circles centred on the wire</span></div></div><div class='bb-sub-ans'><b>Answer (i):</b> Concentric circular rings.</div>",
            note: "Students, tapping overcomes friction so the iron filings snap neatly into concentric circles around the straight wire!",
            speech: "Students, when the cardboard is tapped gently, the iron filings arrange themselves into concentric circles centred on the straight copper wire."
          },
          {
            badge: "Effect of doubling the current",
            html: "<div class='bb-factor-box'><div>Magnetic field strength around a straight wire is directly proportional to current (<b>B ∝ I</b>).</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Field strength doubles</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Compass needle shows larger deflection (stronger field).</div>",
            note: "More current means stronger magnetism — doubling the current doubles the magnetic field strength at the same point.",
            speech: "Second, magnetic field strength is directly proportional to current. If you double the current flowing through the wire, the magnetic field strength doubles, producing a stronger deflection in a nearby compass needle."
          },
          {
            badge: "Effect of increasing distance from wire",
            html: "<div class='bb-factor-box'><div>Moving farther from the wire makes the field circles spread wider apart (<b>B ∝ 1/r</b>).</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Field strength decreases</span></div></div><div class='bb-sub-ans'><b>Answer (iii):</b> Magnetic field grows weaker with distance.</div>",
            note: "Just like ripples from a stone, the circles get wider and the magnetic field weakens as you move away from the wire.",
            speech: "Third, as distance from the wire increases, the concentric circles grow larger and the magnetic field strength decreases."
          },
          {
            badge: "Direction for downward current (Thumb Rule)",
            html: "<div class='bb-factor-box'><div>Apply the <b>Right-Hand Thumb Rule</b>: point your right thumb <b>vertically DOWN</b> (along current). Looking from above, your curled fingers turn:</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Clockwise</span></div></div><div class='bb-tip-box'><b>⚠️ Mnemonic:</b> Looking from above — Current <b>UP</b> = Anticlockwise • Current <b>DOWN</b> = Clockwise!</div>",
            note: "Try it right now with your right hand! Thumb straight down toward the floor, look down at your fingers: they curl clockwise!",
            speech: "Fourth, point your right thumb straight downward along the current and look from above. Your curled fingers turn clockwise. Remember: current upward gives anticlockwise field, and current downward gives clockwise field when viewed from above."
          }
        ] },
      { id: "sc12_q28", part: "PART D – 4 MARK CASE STUDY QUESTIONS", marks: 4, type: "4 Marks (Case Study)", level: "both",
        q: "Q28. In a kitchen, a homeowner connects a 2200 W electric kettle, a 1000 W toaster, and a 1200 W microwave simultaneously to a single 15 A, 220 V socket. (i) Calculate the current drawn by each appliance. (ii) Find the total current drawn. (iii) Will the 15 A fuse hold or blow? (iv) Name this hazard and state one precaution.",
        ans: "<div class='step-line'><b>(i)</b> Kettle: I₁ = 2200/220 = <b>10 A</b> • Toaster: I₂ = 1000/220 ≈ <b>4.55 A</b> • Microwave: I₃ = 1200/220 ≈ <b>5.45 A</b>.</div><div class='step-line'><b>(ii)</b> Total current: I = (2200 + 1000 + 1200) / 220 = 4400 / 220 = <b>20 A</b>.</div><div class='step-line'><b>(iii)</b> Since <b>20 A &gt; 15 A</b>, the <b>15 A fuse will blow</b> (melt and break the circuit safely).</div><div class='step-line'><b>(iv)</b> Hazard: <b>Overloading</b>. Precaution: Do not plug multiple high-power appliances into a single socket simultaneously.</div><span class='ans-box'>Total I = 20 A &gt; 15 A → Fuse blows (Overloading)</span>",
        teacherNote: "Neat sum check: 10 + 4.55 + 5.45 = 20.00 A exact (4400 ÷ 220 = 20 A)!",
        practice: { q: "Can the kettle (2200 W) and toaster (1000 W) run together safely on 15 A?", ans: "Total I = 3200 / 220 ≈ <b>14.55 A &lt; 15 A</b> — borderline, technically below 15 A, but risky for continuous use." },
        steps: [
          {
            badge: "Calculate current of each appliance",
            html: "<table class='bb-table'><thead><tr><th>Appliance</th><th>Power (P)</th><th>I = P / 220 V</th></tr></thead><tbody><tr><td>Electric Kettle</td><td>2200 W</td><td><b>10.00 A</b></td></tr><tr><td>Toaster</td><td>1000 W</td><td><b>4.55 A</b></td></tr><tr><td>Microwave</td><td>1200 W</td><td><b>5.45 A</b></td></tr></tbody></table>",
            note: "Students, compute each appliance's current individually using power divided by two hundred twenty volts. Notice how the toaster and microwave decimals neatly add up to ten amperes!",
            speech: "Students, calculate each appliance's current using power divided by two hundred twenty volts. The two thousand two hundred watt kettle draws ten amperes. The one thousand watt toaster draws about four point five five amperes. The one thousand two hundred watt microwave draws about five point four five amperes."
          },
          {
            badge: "Total current drawn from the socket",
            html: "<div class='bb-factor-box'><div>Since appliances are in <b>parallel</b>, currents add directly:</div><div style='margin-top:6px;'>I<sub>total</sub> = (2200 + 1000 + 1200) / 220 = 4400 / 220</div><div style='margin-top:8px;'><span class='bb-ans-pill'>I<sub>total</sub> = 20 A</span></div></div><div class='bb-sub-ans'><b>Answer (ii):</b> Exact total current = 20 A.</div>",
            note: "Adding the powers first gives four thousand four hundred watts! Dividing by two hundred twenty gives an exact twenty amperes!",
            speech: "Because household appliances are connected in parallel, their currents add up. Four thousand four hundred watts divided by two hundred twenty volts equals exactly twenty amperes."
          },
          {
            badge: "Will the 15 A fuse hold or blow?",
            html: "<div class='bb-factor-box'><div>Total current (<b>20 A</b>) exceeds the safe fuse rating (<b>15 A</b>). Excessive Joule heating (H = I²Rt) melts the fuse wire.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>15 A fuse BLOWS (breaks circuit)</span></div></div>",
            note: "That fuse literally saves the kitchen from an electrical fire by melting and cutting off the live supply!",
            speech: "Since twenty amperes exceeds the fifteen ampere rating, excessive Joule heating melts the fuse wire. Therefore, the fifteen ampere fuse will blow and safely cut off the circuit."
          },
          {
            badge: "Name the hazard and precaution",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Hazard:</b> <b>Overloading</b> (too many high-power devices on one socket).</div><div class='bb-detail-line'><b>Precaution:</b> Plug heavy kitchen appliances into separate dedicated sockets or avoid running them simultaneously.</div></div></div><div class='bb-tip-box'><b>⚠️ Contrast:</b> Direct contact of live &amp; neutral wires = <b>Short-circuiting</b>. Too many devices in one socket = <b>Overloading</b>!</div>",
            note: "Never confuse overloading with short-circuiting — examiners check for that exact term!",
            speech: "This hazard is called overloading. The precaution is to never connect multiple high-power appliances to a single socket at the same time."
          }
        ] },

      { id: "sc12_q15", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q15. Compare AC (Alternating Current) and DC (Direct Current) on four points and state one advantage of AC over DC for long-distance power transmission.",
        ans: "<div class='step-line'><b>1. Direction:</b> AC reverses direction periodically; DC flows in one constant direction.<br><b>2. Frequency:</b> AC is 50 Hz in India; DC is 0 Hz.<br><b>3. Sources:</b> AC from power stations/generators; DC from cells/batteries.<br><b>4. Transmission:</b> AC can be transmitted over long distances with <b>much less energy loss</b> (using transformers).</div><span class='ans-box'>AC reverses (50 Hz, low loss) • DC steady</span>",
        teacherNote: "Low energy loss over long distances is the #1 advantage of AC!",
        practice: { q: "How many times does 50 Hz AC reverse direction in 1 second?", ans: "<b>100 times</b>." },
        steps: [
          {
            badge: "Comparison table (Direction & Frequency)",
            html: "<table class='bb-table'><thead><tr><th>Basis</th><th>AC (Alternating Current)</th><th>DC (Direct Current)</th></tr></thead><tbody><tr><td><b>1. Direction</b></td><td>Reverses direction periodically</td><td>Flows in one constant direction</td></tr><tr><td><b>2. Frequency (India)</b></td><td><b>50 Hz</b> (100 reversals/sec)</td><td><b>0 Hz</b></td></tr></tbody></table>",
            note: "Students, watch that classic MCQ trap! Fifty hertz means fifty complete cycles per second — and since each cycle reverses twice, Indian AC reverses direction ONE HUNDRED times every second!",
            speech: "Students, compare alternating current and direct current systematically. First, alternating current reverses direction periodically, whereas direct current flows in one steady direction. Second, in India, alternating current has a frequency of fifty hertz — meaning it changes direction one hundred times every second — whereas direct current has zero hertz frequency."
          },
          {
            badge: "Comparison table (Sources & Waveform)",
            html: "<table class='bb-table'><thead><tr><th>Basis</th><th>AC (Alternating Current)</th><th>DC (Direct Current)</th></tr></thead><tbody><tr><td><b>3. Typical Sources</b></td><td>Mains power stations</td><td>Dry cells, batteries</td></tr><tr><td><b>4. Voltage Supply</b></td><td>Indian domestic: <b>220 V AC</b></td><td>Common cells: 1.5 V, 9 V, 12 V</td></tr></tbody></table>",
            note: "Always give familiar everyday sources: home wall sockets provide 220 V AC, while torches and remotes use DC batteries.",
            speech: "Third, alternating current is supplied from power stations to our home wall sockets at two hundred twenty volts. Direct current is supplied by dry cells and batteries."
          },
          {
            badge: "Key advantage of AC for transmission",
            html: "<div class='bb-factor-box'><div>AC can be transmitted over <b>very long distances with minimal loss of electrical energy</b>.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>Low energy loss over long distances</span></div></div>",
            note: "That single sentence — low loss of energy over long distances — is the exact NCERT textbook advantage examiners look for!",
            speech: "The major advantage of alternating current over direct current is that electric power can be transmitted over long distances without much loss of energy."
          },
          {
            badge: "Exam memory tip",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Trap:</b> Frequency = <b>50 Hz</b>, Direction changes per second = <b>100 times</b> (2 reversals per cycle)!</div>",
            note: "Double-check whether a question asks for frequency (50 Hz) or reversals per second (100).",
            speech: "Watch this favourite exam question: frequency is fifty hertz, so the number of direction reversals per second is one hundred."
          }
        ] },
      { id: "sc12_q16", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q16. Describe the magnetic field produced by a circular current-carrying loop and a solenoid. How does increasing the number of turns affect both?",
        ans: "<div class='step-line'><b>Circular loop:</b> Concentric circles around every segment; straight at the centre of the loop. One face acts as N pole (anticlockwise current), the other as S pole (clockwise).</div><div class='step-line'><b>Solenoid:</b> Many circular turns wound closely as a cylinder → uniform straight parallel field lines inside, bar-magnet pattern outside (one end N, other S).</div><div class='step-line'><b>Effect of turns:</b> With <b>n turns</b>, magnetic field increases <b>n times</b> (fields of all turns add in the same direction).</div><span class='ans-box'>Clock rule: Anticlockwise=N • Clockwise=S</span>",
        visualHtml: "<div class='diagram-box'><svg viewBox='0 0 560 235' width='560' height='235' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Magnetic field lines of a current-carrying solenoid and Right-Hand Thumb Rule schematic'><defs><marker id='ch12s-a' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1e293b'/></marker><marker id='ch12s-r' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#dc2626'/></marker><marker id='ch12s-b' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='5' markerHeight='5' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#2563eb'/></marker></defs><rect x='0' y='0' width='560' height='235' fill='#f8fafc' rx='8'/><rect x='10' y='10' width='306' height='215' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><rect x='326' y='10' width='224' height='215' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='62' y='30' font-size='11.8' font-weight='800' fill='#1e293b'>(a) Current-Carrying Solenoid</text><path d='M 76 112 C 18 46, 128 38, 162 38' fill='none' stroke='#1e293b' stroke-width='1.5' marker-end='url(#ch12s-a)'/><path d='M 162 38 C 198 38, 306 46, 248 112' fill='none' stroke='#1e293b' stroke-width='1.5'/><path d='M 76 112 C 26 164, 128 166, 162 166' fill='none' stroke='#1e293b' stroke-width='1.5' marker-end='url(#ch12s-a)'/><path d='M 162 166 C 198 166, 298 164, 248 112' fill='none' stroke='#1e293b' stroke-width='1.5'/><rect x='84' y='88' width='156' height='48' rx='6' fill='#e0f2fe' fill-opacity='0.6' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='3 3'/><line x1='246' y1='100' x2='156' y2='100' stroke='#047857' stroke-width='1.7' marker-end='url(#ch12s-a)'/><line x1='159' y1='100' x2='78' y2='100' stroke='#047857' stroke-width='1.7'/><line x1='246' y1='112' x2='156' y2='112' stroke='#047857' stroke-width='1.7' marker-end='url(#ch12s-a)'/><line x1='159' y1='112' x2='78' y2='112' stroke='#047857' stroke-width='1.7'/><line x1='246' y1='124' x2='156' y2='124' stroke='#047857' stroke-width='1.7' marker-end='url(#ch12s-a)'/><line x1='159' y1='124' x2='78' y2='124' stroke='#047857' stroke-width='1.7'/><path d='M 98 136 L 98 88 M 130 136 L 130 88 M 162 136 L 162 88 M 194 136 L 194 88 M 226 136 L 226 88' stroke='#b45309' stroke-width='3'/><path d='M 98 88 Q 114 78 130 136 M 130 88 Q 146 78 162 136 M 162 88 Q 178 78 194 136 M 194 88 Q 210 78 226 136' fill='none' stroke='#d97706' stroke-width='1.4' stroke-dasharray='3 2'/><line x1='98' y1='119' x2='98' y2='104' stroke='#dc2626' stroke-width='2' marker-end='url(#ch12s-r)'/><line x1='162' y1='119' x2='162' y2='104' stroke='#dc2626' stroke-width='2' marker-end='url(#ch12s-r)'/><line x1='226' y1='119' x2='226' y2='104' stroke='#dc2626' stroke-width='2' marker-end='url(#ch12s-r)'/><polyline points='98,136 98,190 144,190' fill='none' stroke='#0f172a' stroke-width='2'/><polyline points='226,136 226,190 168,190' fill='none' stroke='#0f172a' stroke-width='2'/><line x1='144' y1='178' x2='144' y2='202' stroke='#0f172a' stroke-width='2.6'/><line x1='152' y1='184' x2='152' y2='196' stroke='#0f172a' stroke-width='2.6'/><line x1='160' y1='178' x2='160' y2='202' stroke='#0f172a' stroke-width='2.6'/><line x1='168' y1='184' x2='168' y2='196' stroke='#0f172a' stroke-width='2.6'/><text x='132' y='179' font-size='9.5' font-weight='800' fill='#dc2626'>+</text><text x='172' y='179' font-size='9.5' font-weight='800' fill='#0f172a'>−</text><rect x='46' y='100' width='22' height='22' rx='4' fill='#dc2626'/><text x='52' y='115' font-size='12' font-weight='800' fill='#ffffff'>N</text><rect x='254' y='100' width='22' height='22' rx='4' fill='#2563eb'/><text x='261' y='115' font-size='12' font-weight='800' fill='#ffffff'>S</text><text x='110' y='74' font-size='9.8' font-weight='700' fill='#047857'>Uniform field inside (S → N)</text><text x='72' y='216' font-size='9.8' font-weight='700' fill='#334155'>Outside: N → S (like a bar magnet)</text><text x='352' y='30' font-size='11.8' font-weight='800' fill='#1e293b'>(b) Right-Hand Thumb Rule</text><ellipse cx='438' cy='124' rx='46' ry='14' fill='none' stroke='#2563eb' stroke-width='1.8'/><ellipse cx='438' cy='124' rx='76' ry='22' fill='none' stroke='#2563eb' stroke-width='1.8'/><line x1='432' y1='138' x2='448' y2='138' stroke='#2563eb' stroke-width='2' marker-end='url(#ch12s-b)'/><line x1='446' y1='102' x2='428' y2='102' stroke='#2563eb' stroke-width='2' marker-end='url(#ch12s-b)'/><line x1='438' y1='180' x2='438' y2='52' stroke='#b45309' stroke-width='4.2'/><line x1='438' y1='86' x2='438' y2='58' stroke='#dc2626' stroke-width='2.6' marker-end='url(#ch12s-r)'/><rect x='344' y='188' width='188' height='28' rx='6' fill='#dbeafe' stroke='#2563eb' stroke-width='1.2'/><text x='354' y='206' font-size='10' font-weight='800' fill='#1e3a8a'>Thumb = I (up) • Fingers = B (ACW)</text><text x='449' y='66' font-size='11' font-weight='800' fill='#dc2626'>Current (I)</text><text x='449' y='80' font-size='9.5' font-weight='700' fill='#334155'>(Thumb ↑)</text><text x='344' y='100' font-size='9.5' font-weight='700' fill='#1d4ed8'>Field lines (B)</text><text x='344' y='162' font-size='9.5' font-weight='700' fill='#1d4ed8'>Anticlockwise</text><text x='344' y='174' font-size='9.5' font-weight='700' fill='#1d4ed8'>(seen from top)</text></svg><div class='diagram-cap'>(a) Solenoid: uniform parallel straight field lines inside (S → N), bar-magnet loops outside (N → S). (b) Right-Hand Thumb Rule: thumb along current I, curled fingers show circular field B.</div></div>",
        teacherNote: "Clock-face rule is a super easy mnemonic: <b>S</b> = clockwise arrows, <b>N</b> = anticlockwise arrows!",
        practice: { q: "What polarity appears at a solenoid end where current flows clockwise?", ans: "<b>South (S) pole</b>." },
        steps: [
          {
            badge: "Magnetic field of a circular loop",
            html: "<div class='bb-factor-box'><div>• Near each wire segment: <b>concentric circles</b> that widen toward the middle.<br>• At the <b>centre of the loop</b>: field lines appear as a <b>straight line</b>.<br>• Clock-face rule: <b>Anticlockwise current = N pole</b> • <b>Clockwise current = S pole</b>.</div></div>",
            note: "Students, picture a circular loop like a thin slice of a bar magnet. Near the wire the lines are curved circles; right at the exact centre they straighten out and all push in the same direction!",
            speech: "Students, around a circular current-carrying loop, magnetic field lines form concentric circles that grow wider until they appear as a straight line at the exact centre. By the clock-face rule, the face with anticlockwise current behaves as a North pole, and the face with clockwise current behaves as a South pole."
          },
          {
            badge: "Magnetic field of a solenoid",
            html: "<div class='bb-factor-box'><div>A <b>solenoid</b> is a coil of many circular turns of insulated copper wire wrapped closely into a cylinder.<br>• <b>Inside:</b> Parallel, equally spaced straight lines ⇒ <b>uniform magnetic field</b> (S → N).<br>• <b>Outside:</b> Identical to a <b>bar magnet</b> (N → S).</div></div>",
            note: "Look at diagram part a: inside the solenoid the green field lines are perfectly parallel and equally spaced — that proves the field is uniform everywhere inside!",
            speech: "A solenoid is a cylindrical coil of many closely wrapped turns of insulated copper wire. Inside the solenoid, the field lines are parallel and equally spaced straight lines pointing South to North, showing a uniform magnetic field. Outside, the pattern matches a bar magnet, running North to South."
          },
          {
            badge: "Effect of increasing the number of turns",
            html: "<div class='bb-factor-box'><div>Current flows in the <b>same sense</b> through every circular turn, so the magnetic field produced by each turn <b>adds up</b> inside the loop/solenoid.</div><div style='margin-top:8px;'><span class='bb-ans-pill'>n turns ⇒ n × stronger magnetic field</span></div></div>",
            note: "Every added turn reinforces the exact same field direction, so ten turns produce ten times the field of one single turn!",
            speech: "Because current flows in the same direction through every turn, the magnetic fields of all turns add together. Thus, increasing the coil to n turns makes the magnetic field n times stronger."
          },
          {
            badge: "Three ways to boost a solenoid",
            html: "<div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Solenoid strength increases with: (1) <b>Higher current (I)</b>, (2) <b>More turns per unit length</b>, and (3) Inserting a <b>soft iron core</b> (electromagnet).</div>",
            note: "Also note diagram part b to verify coil polarity using the Right-Hand Thumb Rule!",
            speech: "Remember the three ways to strengthen a solenoid: increase the current, increase the number of turns per unit length, or insert a soft iron core to create a powerful electromagnet."
          }
        ] },
      { id: "sc12_q29", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q29. Explain the layout and essential safety features of an Indian domestic electric circuit: (i) supply voltage &amp; frequency, (ii) live, neutral, and earth wires, (iii) 5 A and 15 A parallel circuits, (iv) main fuse &amp; electric meter, and (v) how fuse and earth wire protect users from fire and shock.",
        ans: "<div class='step-line'><b>(i) Supply:</b> <b>220 V AC, 50 Hz</b> (reverses 100 times/s) entering the house via overhead/underground mains.</div><div class='step-line'><b>(ii) Wires:</b> <b>Live (Red)</b> = 220 V; <b>Neutral (Black)</b> = 0 V; <b>Earth (Green)</b> = safety connection to ground plate.</div><div class='step-line'><b>(iii) Parallel circuits:</b> Separate <b>5 A</b> (lights, fans) and <b>15 A</b> (geysers, AC, oven) circuits connected in <b>parallel</b> so every appliance gets full 220 V and independent switching.</div><div class='step-line'><b>(iv) Meter &amp; Main Fuse:</b> Live &amp; neutral pass first through the main <b>fuse</b> (protection) and <b>electricity meter (kWh)</b> into the distribution box.</div><div class='step-line'><b>(v) Protection:</b> <b>Fuse</b> melts on excess current (stops fire from overloading/short-circuiting); <b>Earth wire</b> drains leakage current safely to ground (stops shock on metallic bodies).</div><span class='ans-box'>220 V, 50 Hz • R/B/G Wires • 5 A/15 A Parallel • Fuse &amp; Earth</span>",
        teacherNote: "Pair every safety device with the exact hazard it stops: <b>Fuse → fire/overload</b>; <b>Earth wire → electric shock</b>!",
        practice: { q: "Are individual switches placed in series with appliances on the live wire?", ans: "<b>Yes</b> — cuts off the live supply completely when turned off." },
        steps: [
          {
            badge: "Supply specifications, meter & main fuse",
            html: "<div class='bb-factor-box'><div>• Indian AC mains: <b>220 V, 50 Hz</b> (100 reversals/sec)<br>• Entry order: Pole mains → <b>Main fuse</b> → <b>Electricity meter (kWh)</b> → Distribution box (switches &amp; branch fuses).</div></div>",
            note: "Students, trace electricity entering your home step by step: pole supply passes through the main fuse and kilowatt-hour meter before entering the distribution box inside the house.",
            speech: "Students, trace the Indian domestic circuit right from the utility pole. The supply is two hundred twenty volts alternating current at fifty hertz. It passes first through the main fuse and the electricity meter, which measures energy in kilowatt-hours, and then enters the main distribution box."
          },
          {
            badge: "Colour-coded three-wire system",
            html: "<table class='bb-table'><thead><tr><th>Wire</th><th>Colour</th><th>Potential / Role</th></tr></thead><tbody><tr><td><b>Live</b></td><td>Red</td><td>220 V supply (carries switches &amp; fuses)</td></tr><tr><td><b>Neutral</b></td><td>Black</td><td>0 V return path</td></tr><tr><td><b>Earth</b></td><td>Green</td><td>Low-resistance safety line to earth plate</td></tr></tbody></table>",
            note: "Red, Black, Green — never swap these colours or roles!",
            speech: "Three insulated wires run inside the home: the red live wire at two hundred twenty volts, the black neutral wire at zero volts providing the return path, and the green earth wire connected deep into the ground for safety."
          },
          {
            badge: "Two separate parallel circuits (5 A & 15 A)",
            html: "<div class='bb-factor-box'><div>• <b>5 A circuit:</b> Bulbs, fans, TV, chargers<br>• <b>15 A circuit:</b> Geysers, ACs, heaters, microwave ovens<br>• Wired in <b>parallel</b> ⇒ full <b>220 V</b> each + independent ON/OFF switching!</div></div>",
            note: "Parallel wiring guarantees that switching off one bedroom bulb never turns off the kitchen fridge!",
            speech: "Inside the house, two separate parallel circuits are used: a five ampere circuit for light appliances like bulbs and fans, and a fifteen ampere circuit for heavy appliances like geysers and air conditioners. Parallel connection ensures every device gets full two hundred twenty volts and independent switches."
          },
          {
            badge: "How fuse and earth wire protect us",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Electric Fuse:</b> Low m.p. alloy wire in <b>series on live wire</b>; melts during <b>overloading / short-circuiting</b> to prevent fires.</div><div class='bb-detail-line'><b>Earth Wire:</b> Drains <b>leakage current</b> from metallic bodies to earth plate, preventing severe <b>electric shocks</b>.</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Fuse prevents <b>fire/damage</b>; Earth wire prevents <b>electric shock</b>!</div>",
            note: "Finish with that razor-sharp two-line distinction to lock in five out of five.",
            speech: "Finally, both safety devices serve distinct roles. The fuse melts in series with the live wire during short-circuiting or overloading, preventing electrical fires and damage. The earth wire gives leakage current on metallic appliances a low-resistance path into the ground, preventing severe electric shocks."
          }
        ] },
      { id: "sc12_q30", part: "PART E – 5 MARK LONG ANSWER QUESTIONS", marks: 5, type: "5 Marks", level: "both",
        q: "Q30. Describe the activity (suspended aluminium rod AB between the poles of a horseshoe magnet) showing that a current-carrying conductor experiences a force in a magnetic field. State: (i) observation when current flows, (ii) effect of reversing current, (iii) effect of swapping the magnet poles, (iv) rule giving force direction, and (v) when the force is maximum and when it is zero.",
        ans: "<div class='step-line'><b>Setup:</b> Suspend a light aluminium rod AB horizontally using two connecting wires between the N and S poles of a horseshoe magnet (magnetic field vertical, rod horizontal) connected to a battery and key.</div><div class='step-line'><b>(i) Observation:</b> On closing the key, rod AB is <b>displaced sideways</b> (experiences a mechanical force).</div><div class='step-line'><b>(ii) Reverse current:</b> Rod is displaced in the <b>opposite direction</b>.</div><div class='step-line'><b>(iii) Swap magnet poles (reverse B):</b> Direction of displacement <b>reverses again</b>.</div><div class='step-line'><b>(iv) Rule:</b> <b>Fleming's Left-Hand Rule</b> gives the direction of force.</div><div class='step-line'><b>(v) Angle dependence:</b> Force is <b>maximum at 90°</b> (conductor perpendicular to B) and <b>zero at 0° / 180°</b> (parallel to B).</div><span class='ans-box'>Rod kicks sideways • Reverses with I or B • Max at 90°, Zero at 0°</span>",
        teacherNote: "Standard NCERT Activity 12.7 ('kicking wire' experiment) — purely force on conductor, strictly within the 2026–27 rationalised syllabus!",
        practice: { q: "If both current and magnet poles are reversed at the same time, what happens?", ans: "Displacement stays in the <b>same direction</b>." },
        steps: [
          {
            badge: "Experimental setup (NCERT Activity 12.7)",
            html: "<div class='bb-factor-box'><div>Suspend a small light <b>aluminium rod AB</b> horizontally using flexible wires between the poles of a strong <b>horseshoe magnet</b> (vertical field B). Connect AB in series with a battery, switch key, and rheostat.</div></div>",
            note: "Students, this classic kicking-wire activity proves visually that a magnetic field pushes on a current-carrying wire!",
            speech: "Students, let us walk through this classic activity. Suspend a short light aluminium rod horizontally between the North and South poles of a strong horseshoe magnet so the magnetic field runs vertically through the rod. Connect the rod in series with a battery and switch key."
          },
          {
            badge: "Observations (i) Flow, (ii) Flip I, (iii) Flip B",
            html: "<table class='bb-table'><thead><tr><th>Action</th><th>Observation on Rod AB</th></tr></thead><tbody><tr><td><b>(i) Close switch (current flows)</b></td><td>Rod AB <b>swings/kicks sideways</b> due to magnetic force</td></tr><tr><td><b>(ii) Reverse current (I)</b></td><td>Displacement reverses to the <b>opposite side</b></td></tr><tr><td><b>(iii) Swap magnet poles (reverse B)</b></td><td>Displacement <b>reverses</b> again</td></tr></tbody></table>",
            note: "Notice how cleanly this shows the force direction depends on BOTH current direction and magnetic field direction!",
            speech: "Now record three observations. One: when current flows, the aluminium rod is displaced sideways, proving it experiences a mechanical force. Two: reversing the current makes the rod swing in the opposite direction. Three: swapping the North and South poles of the magnet also reverses the displacement."
          },
          {
            badge: "Rule giving direction of force",
            html: "<div class='bb-factor-box'><div><b>Fleming's Left-Hand Rule:</b> Stretch thumb, forefinger, and middle finger of the <b>left hand</b> mutually perpendicular:</div><div style='margin-top:6px;'><b>Forefinger</b> → Field (B) &nbsp;•&nbsp; <b>Middle finger</b> → Current (I) &nbsp;•&nbsp; <b>Thumb</b> → Force (F)</div></div>",
            note: "Keep it strictly to Fleming's Left-Hand Rule — this is the exact rule in the 2026–27 rationalised NCERT syllabus!",
            speech: "The direction of this force is predicted by Fleming's Left-Hand Rule: stretch the thumb, forefinger, and middle finger of your left hand mutually perpendicular. Forefinger gives magnetic field, middle finger gives current, and thumb points along the force."
          },
          {
            badge: "Maximum vs zero force angles",
            html: "<div class='bb-factor-box'><div class='bb-detail-lines'><div class='bb-detail-line'><b>Maximum force:</b> When conductor is <b>perpendicular (90°)</b> to the magnetic field.</div><div class='bb-detail-line'><b>Zero force:</b> When conductor is <b>parallel (0° or 180°)</b> to the magnetic field.</div></div></div><div class='bb-tip-box'><b>⚠️ Exam Tip:</b> Keep the force magnitude factors handy too: greater <b>I</b>, stronger <b>B</b>, and greater length <b>L</b> inside the field all increase force!</div>",
            note: "Finish with both angles — ninety degrees for maximum force and zero degrees for zero force — to lock in full marks!",
            speech: "Finally, displacement and force are maximum when the direction of current is at ninety degrees, perpendicular, to the magnetic field. The force drops to zero when the conductor lies parallel to the magnetic field."
          }
        ] }
    ],
    mcqs: [
      { q: "Magnetic field lines outside a bar magnet go from:", options: ["South to North", "North to South", "East to West", "Both ways"], ans: 1, exp: "N → S outside, S → N inside." },
      { q: "Magnetic field inside a long current-carrying solenoid is:", options: ["Zero", "Decreases towards ends", "Uniform at all points", "Circular"], ans: 2, exp: "Parallel equidistant field lines." },
      { q: "Frequency of domestic AC supply in India is:", options: ["60 Hz", "50 Hz", "100 Hz", "220 Hz"], ans: 1, exp: "50 Hz (100 direction changes/s)." },
      { q: "Colour of the earth wire is:", options: ["Red", "Black", "Green", "Blue"], ans: 2, exp: "Red=Live, Black=Neutral, Green=Earth." },
      { q: "In Fleming's Left-Hand Rule, the thumb points in the direction of:", options: ["Current", "Magnetic field", "Force / Motion", "Resistance"], ans: 2, exp: "Thumb=F, Fore=B, Middle=I." },
      { q: "Which device protects circuits against short-circuiting and overloading?", options: ["Ammeter", "Fuse", "Voltmeter", "Switch"], ans: 1, exp: "Melts and breaks circuit safely." },
      { q: "Best material for the core of an electromagnet:", options: ["Steel", "Soft iron", "Copper", "Plastic"], ans: 1, exp: "Soft iron magnetises & demagnetises easily." },
      { q: "A fuse is always connected in:", options: ["Parallel with neutral", "Series with live wire", "Parallel with live", "Series with earth"], ans: 1, exp: "Disconnects live power immediately." },
      { q: "Magnetic field direction around a straight wire is found by:", options: ["Fleming's left hand", "Right-hand thumb rule", "Ohm's law", "Snell's law"], ans: 1, exp: "Thumb along I, curled fingers along B." },
      { q: "When short-circuiting occurs, current in the circuit:", options: ["Drops to zero", "Does not change", "Increases heavily", "Varies smoothly"], ans: 2, exp: "Very low resistance causes huge current spike." },
      { q: "A positively charged alpha particle projected towards the west is deflected towards the north by a magnetic field. The direction of the magnetic field is:", options: ["Towards south", "Towards east", "Downward", "Upward"], ans: 3, exp: "By Fleming's Left-Hand Rule: Middle = West (I), Thumb = North (F) ⇒ Forefinger (B) points vertically upward." },
      { q: "As we move away from a straight current-carrying wire, the strength of the magnetic field:", options: ["Increases", "Decreases", "Becomes doubled", "Remains constant"], ans: 1, exp: "Concentric circles grow wider apart, showing weaker field." },
      { q: "A 1000 W toaster and a 1200 W microwave operate together on a 220 V line. Total current drawn is:", options: ["5 A", "10 A", "15 A", "22 A"], ans: 1, exp: "I = (1000 + 1200) / 220 = 2200 / 220 = 10 A." },
      { q: "Assertion (A): Metallic bodies of electric irons and geysers are connected to the green earth wire. Reason (R): The earth wire provides a low-resistance conducting path to ground, preventing severe electric shocks during leakage.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 0, exp: "Earthing keeps metallic bodies at earth potential and prevents shocks." },
      { q: "Assertion (A): A thick copper wire should be used to replace a blown fuse wire. Reason (R): A fuse wire must have a low melting point so it melts safely when excessive current flows.", options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is NOT the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], ans: 3, exp: "Copper has high melting point and defeats fuse protection — A is false, R is true." }
    ]
  }
]);
