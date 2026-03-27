import React,{useState,useEffect,useMemo}from"react";

/* ══════════════ AAMC MCAT CONTENT OUTLINE DATA ══════════════ */
const SECTIONS=[
{id:"bb",name:"Bio/Biochem (B/B)",qs:59,mins:95,color:"#2B8A3E",
 disc:[{n:"Introductory Biology",p:65},{n:"1st-Sem Biochemistry",p:25},{n:"General Chemistry",p:5},{n:"Organic Chemistry",p:5}],
 fcs:[
  {id:"FC1",name:"Biomolecules",p:55,cats:[
    {id:"1A",name:"Proteins & Amino Acids",topics:["Amino acid classification & properties","Protein structure (1°–4°)","Enzyme structure, function & kinetics","Enzyme inhibition (competitive, non-competitive, mixed, uncompetitive)","Control of enzyme activity (allosteric, covalent modification, zymogens)"],courses:["BIOC 202","CHEM 233"],covered:true},
    {id:"1B",name:"Gene → Protein",topics:["DNA/RNA structure","DNA replication & repair","Genetic code & mutations","Transcription (eukaryotic vs prokaryotic)","Translation & post-translational modification","Gene regulation (operons, epigenetics)"],courses:["BIOL 112","BIOL 200","BIOL 234"],covered:true},
    {id:"1C",name:"Heritable Information & Genetic Diversity",topics:["Mendelian genetics","Meiosis & genetic variability","Hardy-Weinberg equilibrium","Evolution (natural selection, genetic drift, gene flow)","Analytic methods (chi-square, pedigrees, linkage)"],courses:["BIOL 234","BIOL 121"],covered:true},
    {id:"1D",name:"Bioenergetics & Metabolism",topics:["Thermodynamics (ΔG, ATP, coupled reactions)","Carbohydrate metabolism (glycolysis, gluconeogenesis, pentose phosphate)","Citric acid cycle & acetyl-CoA","Oxidative phosphorylation & ETC","Fatty acid & amino acid metabolism","Metabolic regulation"],courses:["BIOC 202","BIOL 112","CHEM 123"],covered:true},
  ]},
  {id:"FC2",name:"Cells & Organisms",p:20,cats:[
    {id:"2A",name:"Cell Assemblies & Membranes",topics:["Plasma membrane structure (lipid bilayer, transport)","Membrane-bound organelles","Cytoskeleton","Cell-cell communication & signaling","Tissue types (epithelial, connective, muscle, nerve)"],courses:["BIOL 112","BIOL 200"],covered:true},
    {id:"2B",name:"Prokaryotes & Viruses",topics:["Cell theory","Prokaryotic cell structure & growth","Bacterial genetics (transformation, transduction, conjugation)","Virus structure & life cycles","Prions & viroids"],courses:["BIOL 112"],covered:true},
    {id:"2C",name:"Cell Division & Development",topics:["Mitosis & cell cycle control","Biosignaling","Reproductive system (gametogenesis)","Embryogenesis","Mechanisms of development (cell specialization, determination)"],courses:["BIOL 112","BIOL 121","BIOL 200","CAPS 206"],covered:true},
  ]},
  {id:"FC3",name:"Organ Systems",p:25,cats:[
    {id:"3A",name:"Nervous & Endocrine Systems",topics:["Neuron structure & action potentials","Synaptic transmission & neurotransmitters","CNS & PNS organization","Endocrine system & hormone types","Biosignaling pathways"],courses:["CAPS 205","CAPS 206"],covered:true},
    {id:"3B",name:"Main Organ Systems",topics:["Respiratory system","Circulatory system (heart, blood vessels, blood)","Lymphatic & immune system","Digestive system","Excretory system (kidneys, nephron)","Reproductive system","Muscle & skeletal systems","Skin (integumentary system)"],courses:["CAPS 205","CAPS 206"],covered:true},
  ]},
]},
{id:"cp",name:"Chem/Phys (C/P)",qs:59,mins:95,color:"#1971C2",
 disc:[{n:"General Chemistry",p:30},{n:"1st-Sem Biochemistry",p:25},{n:"Introductory Physics",p:25},{n:"Organic Chemistry",p:15},{n:"Introductory Biology",p:5}],
 fcs:[
  {id:"FC4",name:"Physical Processes in Living Systems",p:40,cats:[
    {id:"4A",name:"Motion, Forces, Work & Energy",topics:["Translational motion (kinematics)","Forces (Newton's laws, friction, inclines)","Equilibrium (torques, lever arms)","Work & energy (KE, PE, conservation)","Periodic motion (springs, pendulums)"],courses:["PHYS 100"],covered:true},
    {id:"4B",name:"Fluids & Gas Exchange",topics:["Fluids (density, pressure, buoyancy, Bernoulli)","Circulatory system physics","Gas phase (ideal gas law, kinetic molecular theory)","Henry's law"],courses:["PHYS 131","CAPS 205","CHEM 123"],covered:true},
    {id:"4C",name:"Electrochemistry & Circuits",topics:["Electrostatics (Coulomb's law, electric fields, potential)","Circuit elements (resistors, capacitors, Kirchhoff's laws)","Magnetism","Electrochemistry (galvanic/electrolytic cells, Nernst equation)","Nerve cell electrochemistry"],courses:["PHYS 100","CHEM 123","CHEM 205","CAPS 205"],covered:true},
    {id:"4D",name:"Light & Sound",topics:["Sound (production, intensity, Doppler effect)","EM radiation (wavelength, frequency, energy)","Molecular absorption spectra (UV-Vis, IR)","Geometrical optics (mirrors, lenses, refraction)"],courses:["PHYS 131","CHEM 205"],covered:true},
    {id:"4E",name:"Atoms & Nuclear Decay",topics:["Atomic nucleus (mass number, isotopes, radioactive decay)","Electronic structure (orbitals, quantum numbers)","Periodic table (groups, trends)","Stoichiometry (molecular weight, empirical formula)"],courses:["CHEM 121","CHEM 205","PHYS 131"],covered:true},
  ]},
  {id:"FC5",name:"Chemical Principles",p:60,cats:[
    {id:"5A",name:"Water & Solutions",topics:["Acid-base equilibria (pH, pKa, buffers, Henderson-Hasselbalch)","Ions in solution (solubility product, common ion effect)","Titration curves","Colligative properties"],courses:["CHEM 121","CHEM 123","BIOC 202"],covered:true},
    {id:"5B",name:"Molecules & Intermolecular Forces",topics:["Covalent bonding (Lewis structures, VSEPR, hybridization)","Intermolecular forces (H-bonding, van der Waals, dipole-dipole)","Liquid & solid phase properties"],courses:["CHEM 121"],covered:true},
    {id:"5C",name:"Separation & Purification",topics:["Extraction, distillation, chromatography (TLC, column, GC, HPLC)","Electrophoresis","Racemic mixture separation"],courses:["CHEM 233","CHEM 235"],covered:true},
    {id:"5D",name:"Biologically Relevant Molecules",topics:["Nucleotides & nucleic acids","Amino acids & peptide bond chemistry","3D protein structure","Lipids (fatty acids, terpenes, steroids)","Carbohydrate structure & reactions","Aldehydes, ketones, carboxylic acids & derivatives"],courses:["BIOC 202","CHEM 233"],covered:true},
    {id:"5E",name:"Thermodynamics & Kinetics",topics:["Enzyme kinetics (Michaelis-Menten)","Thermodynamics (enthalpy, entropy, Gibbs free energy)","Rate laws & reaction orders","Equilibrium constants","Le Chatelier's principle"],courses:["CHEM 123","CHEM 205"],covered:true},
  ]},
]},
{id:"ps",name:"Psych/Soc (P/S)",qs:59,mins:95,color:"#862E9C",
 disc:[{n:"Introductory Psychology",p:65},{n:"Introductory Sociology",p:30},{n:"Introductory Biology",p:5}],
 fcs:[
  {id:"FC6",name:"Perceiving & Reacting",p:25,cats:[
    {id:"6A",name:"Sensing the Environment",topics:["Sensory processing (thresholds, Weber's law, signal detection)","Vision (eye structure, phototransduction, visual processing)","Hearing (ear structure, auditory processing)","Other senses (somatosensation, taste, smell, kinesthesia, vestibular)","Perception (bottom-up vs top-down, Gestalt principles)"],courses:[],covered:false},
    {id:"6B",name:"Cognition & Consciousness",topics:["Attention (selective, divided)","Information processing models","Cognition & problem-solving (heuristics, biases)","Consciousness (states, sleep stages, circadian rhythms)","Memory (encoding, storage, retrieval, types)","Language (Broca's, Wernicke's, theories of development)"],courses:[],covered:false},
    {id:"6C",name:"Emotion & Stress",topics:["Theories of emotion (James-Lange, Cannon-Bard, Schachter-Singer)","Stress physiology (HPA axis, cortisol)","Appraisal & coping strategies"],courses:[],covered:false},
  ]},
  {id:"FC7",name:"Behavior & Change",p:35,cats:[
    {id:"7A",name:"Individual Influences on Behavior",topics:["Biological bases of behavior (neurotransmitters, brain regions)","Personality theories (psychoanalytic, humanistic, trait, social cognitive)","Psychological disorders (anxiety, mood, schizophrenia, personality, dissociative)","Drug dependence & addiction","Motivation (drive reduction, incentive, Maslow's hierarchy)"],courses:[],covered:false},
    {id:"7B",name:"Social Processes & Behavior",topics:["Group behavior (conformity, obedience, bystander effect, deindividuation)","Socialization & agents of socialization","Group decision-making (groupthink, group polarization)","Social norms & deviance","Peer pressure & social control"],courses:[],covered:false},
    {id:"7C",name:"Attitude & Behavior Change",topics:["Classical conditioning (Pavlov, acquisition, extinction, generalization)","Operant conditioning (reinforcement schedules, shaping, punishment)","Observational learning (Bandura, modeling)","Habituation & dishabituation","Theories of attitude change (elaboration likelihood, cognitive dissonance)"],courses:[],covered:false},
  ]},
  {id:"FC8",name:"Self & Others",p:20,cats:[
    {id:"8A",name:"Self-Identity",topics:["Self-concept & self-esteem","Identity formation (Erikson, Marcia)","Locus of control","Self-efficacy","Looking-glass self & social identity"],courses:[],covered:false},
    {id:"8B",name:"Social Thinking",topics:["Attribution theory (fundamental attribution error, self-serving bias)","Prejudice, discrimination & stereotypes","Implicit vs explicit attitudes","Stigma & ethnocentrism"],courses:[],covered:false},
    {id:"8C",name:"Social Interactions",topics:["Status, roles & role conflict","Groups (primary/secondary, in-group/out-group)","Networks & organizations","Impression management (dramaturgical approach)","Verbal & nonverbal communication"],courses:[],covered:false},
  ]},
  {id:"FC9",name:"Culture & Social Differences",p:15,cats:[
    {id:"9A",name:"Social Structure",topics:["Sociological theories (functionalism, conflict theory, symbolic interactionism)","Social institutions (family, education, religion, government, economy, healthcare)","Culture (material/symbolic, culture lag/shock, assimilation, multiculturalism)","Medicalization & sick role"],courses:[],covered:false},
    {id:"9B",name:"Demographics",topics:["Age, gender & sex (social construction, gender segregation)","Race & ethnicity (social construction, racialization)","Immigration & demographic shifts","Fertility/mortality/migration rates","Demographic transition model"],courses:[],covered:false},
  ]},
  {id:"FC10",name:"Social Stratification",p:5,cats:[
    {id:"10A",name:"Social Inequality",topics:["Social class & socioeconomic status","Social mobility (intergenerational, intragenerational)","Poverty (absolute vs relative)","Health disparities by class, gender & race","Spatial inequality","Global inequality & globalization"],courses:[],covered:false},
  ]},
]},
{id:"cars",name:"CARS",qs:53,mins:90,color:"#E8590C",
 disc:[{n:"Humanities",p:50},{n:"Social Sciences",p:50}],
 fcs:[{id:"CARS",name:"Critical Analysis & Reasoning",p:100,cats:[
    {id:"CR1",name:"Foundations of Comprehension",topics:["Main idea & theme identification","Cause-effect relationships","Author tone & attitude","Meaning of words in context"],courses:[],covered:false},
    {id:"CR2",name:"Reasoning Within the Text",topics:["Drawing inferences","Evaluating arguments","Identifying assumptions","Judging credibility & relevance"],courses:[],covered:false},
    {id:"CR3",name:"Reasoning Beyond the Text",topics:["Applying passage ideas to new contexts","Evaluating impact of new information","Predicting outcomes","Comparing perspectives"],courses:[],covered:false},
 ]}],
}];

const PHASES=[
  {id:"fin",l:"Finals",e:"📝",c:"#D9480F",s:"2026-04-16",f:"2026-04-24",d:"CAPS 206, CPSC 203, Bioc 202, Chem 205"},
  {id:"p1",l:"Phase 1 — Content",e:"🧠",c:"#5B5FC7",s:"2026-04-25",f:"2026-05-15",d:"P/S from scratch (KA 300-pg doc) · Daily CARS · Science gaps"},
  {id:"p2",l:"Phase 2 — Practice",e:"🔬",c:"#2B8A3E",s:"2026-05-16",f:"2026-05-28",d:"Full-lengths begin · AAMC Qbanks · Section Banks"},
  {id:"pdx",l:"Portland",e:"🌲",c:"#2B8A3E",s:"2026-05-29",f:"2026-06-01",d:"Jocelyn Memorial · Bend — Anki only"},
  {id:"p3",l:"Phase 3 — AAMC",e:"⚗️",c:"#E8590C",s:"2026-06-02",f:"2026-06-09",d:"Section Banks · AAMC FL 1"},
  {id:"yyz",l:"Toronto",e:"🍁",c:"#C92A2A",s:"2026-06-10",f:"2026-06-12",d:"Julia's Graduation — Anki only"},
  {id:"p4",l:"Phase 4 — Final",e:"⚡",c:"#862E9C",s:"2026-06-13",f:"2026-06-25",d:"AAMC FLs 2–4 · Error journal · Wind down"},
  {id:"md",l:"MCAT Day",e:"🎯",c:"#E03131",s:"2026-06-26",f:"2026-06-26",d:"June 26"},
  {id:"br",l:"Fvded + Recovery",e:"🎶",c:"#0CA678",s:"2026-06-27",f:"2026-07-05",d:"Fvded In the Park Jul 3–4"},
  {id:"su",l:"Summer Courses + BCCRH",e:"📚",c:"#1971C2",s:"2026-07-06",f:"2026-08-22",d:"UBC Term 2 · Pneumonia QoC research"},
];

const WK=[
  {w:1,dt:"Apr 25–May 1",ph:"Content",c:"#5B5FC7",fo:"P/S: Sensation, Perception, Vision (FC6)",
    bk:[{t:"AM 3.5h",d:"P/S: KA 300-pg doc — 6A (Sensing the Environment). Make Anki cards for every term.",x:"ps"},{t:"MID 2h",d:"CARS: 3 Jack Westin passages timed (10 min). Review logic of every wrong answer.",x:"cars"},{t:"PM 2.5h",d:"Review: Orgo mechanisms (SN1/SN2, E1/E2, carbonyls) from CHEM 233. Revisit amino acid structures & properties (1A).",x:"sci"}],
    ml:"6A complete. Orgo refreshed. Amino acids revisited. CARS habit established."},
  {w:2,dt:"May 2–8",ph:"Content",c:"#5B5FC7",fo:"P/S: Cognition, Memory, Language, Emotion (FC6–7)",
    bk:[{t:"AM 3.5h",d:"P/S: 6B (Cognition, Memory, Consciousness) + 6C (Emotion, Stress) + Anki.",x:"ps"},{t:"MID 2h",d:"CARS: 3 passages. Start annotating main idea per paragraph.",x:"cars"},{t:"PM 2.5h",d:"Review: CAPS 205/206 organ systems — cardiovascular, renal, respiratory. Revisit metabolism pathways (1D) & molecular bio (1B).",x:"sci"}],
    ml:"FC6 complete. 120+ Anki cards. Physiology + metabolism reviewed."},
  {w:3,dt:"May 9–15",ph:"Content",c:"#5B5FC7",fo:"P/S: Behavior, Personality, Disorders, Learning (FC7)",
    bk:[{t:"AM 3.5h",d:"P/S: 7A (Personality, Disorders, Motivation) + 7B (Social Processes) + 7C (Learning).",x:"ps"},{t:"MID 2h",d:"CARS: 3 passages. Target 8–9 min/passage.",x:"cars"},{t:"PM 2.5h",d:"Review: Physics equations (4A–4E) + Gen Chem calculations + Bio passages. Revisit genetics (1C) & organ systems (3A–3B).",x:"sci"}],
    ml:"FC7 complete. 250+ Anki cards. Covered topics revisited. Sat: Diagnostic FL (3rd party)."},
  {w:4,dt:"May 16–22",ph:"Practice",c:"#2B8A3E",fo:"P/S: Self, Social, Culture (FC8–10) + FL Review",
    bk:[{t:"AM 3h",d:"P/S: 8A–8C (Self & Social) + 9A–9B (Culture, Demographics) + 10A (Inequality).",x:"ps"},{t:"MID 2h",d:"CARS: Begin AAMC CARS Qbank. Review reasoning behind every answer.",x:"cars"},{t:"PM 3h",d:"FL1 deep review + AAMC Qbanks (Bio, Chem, P/S). Revisit covered B/B topics (1A–1D, 2A–2C) with practice passages. BCCRH lit review evenings.",x:"sci"}],
    ml:"ALL P/S content complete. FL 1 reviewed. Covered topics reinforced. BCCRH started."},
  {w:5,dt:"May 23–28",ph:"Practice",c:"#2B8A3E",fo:"Section Banks + FL 2 + P/S Consolidation",
    bk:[{t:"AM 3h",d:"AAMC Section Banks: B/B + C/P (focus on passage reasoning, not recall).",x:"sci"},{t:"MID 2h",d:"CARS: AAMC CARS Qbank daily.",x:"cars"},{t:"PM 3h",d:"P/S: Anki review + AAMC P/S Section Bank. 45 min dedicated review of covered C/P topics (5A–5E) & Gen Chem (4A–4E). BCCRH draft.",x:"ps"}],
    ml:"Sat May 23: FL 2. Section Banks ~40%. Old topics revisited. BCCRH intro drafted."},
  {w:6,dt:"Jun 2–9",ph:"AAMC",c:"#E8590C",fo:"Finish Section Banks + AAMC FL 1",
    bk:[{t:"AM 3h",d:"Finish all AAMC Section Banks. Review every wrong answer by content category.",x:"sci"},{t:"MID 2h",d:"CARS: Finish AAMC CARS Qbank.",x:"cars"},{t:"PM 3h",d:"P/S: Weak areas from SB + Anki + targeted KA videos for hard FC7/FC8 topics. 1h cumulative review: cycle through all covered topics from Wk 1–5 using practice passages.",x:"ps"}],
    ml:"Sat Jun 6: AAMC FL 1. All Section Banks done. Comprehensive review of old topics."},
  {w:7,dt:"Jun 13–19",ph:"Final",c:"#862E9C",fo:"AAMC FLs 2 & 3 + Error Journal",
    bk:[{t:"AM 2.5h",d:"FL review → error journal: categorize misses by CC (1A, 5E, 7B, etc).",x:"fl"},{t:"MID 2h",d:"CARS: AAMC materials only. Tighten passage strategy.",x:"cars"},{t:"PM 3.5h",d:"Targeted drills on FL weak CCs. 1.5h dedicated review rotation: Orgo mechanisms (5C–5D), Bio systems (3A–3B), metabolism (1D), genetics (1C). Cycle through all old topics by CC.",x:"sci"}],
    ml:"Tue Jun 16: AAMC FL 2. Sat Jun 20: AAMC FL 3. Old topics systematically revisited."},
  {w:8,dt:"Jun 20–25",ph:"Final",c:"#862E9C",fo:"AAMC FL 4 + Wind Down",
    bk:[{t:"Jun 20–22",d:"AAMC FL 4 + thorough review + final pass on weakest CCs.",x:"fl"},{t:"Jun 23–24",d:"Light: error journal review, P/S Anki, CARS timing. No new content.",x:"cars"},{t:"Jun 25",d:"REST — no studying. Prep materials, ID, snacks. Sleep early.",x:"rest"}],
    ml:"All AAMC FLs done. Ready for June 26."},
];

const TRACKER=[
  {id:"ps",s:"Psych/Soc (P/S)",tag:"Learn from scratch",c:"#862E9C",pri:true,
    ts:[{n:"KA 300-pg Doc (full read + Anki)",h:0,t:40},{n:"Anki Daily Review",h:0,t:35},{n:"Sociology & Culture (FC9–10)",h:0,t:12},{n:"AAMC P/S Section Bank",h:0,t:10},{n:"P/S Practice Passages",h:0,t:12}]},
  {id:"cars",s:"CARS",tag:"Daily practice, no content",c:"#E8590C",pri:true,
    ts:[{n:"Daily Passage Practice (2/day)",h:0,t:45},{n:"AAMC CARS Qbank",h:0,t:10},{n:"Strategy & Timing Drills",h:0,t:8}]},
  {id:"sr",s:"Science Review (Orgo + Physio + Gaps)",tag:"Targeted brush-up",c:"#D9480F",pri:true,
    ts:[{n:"Orgo Mechanisms (5D, 5C topics)",h:0,t:10},{n:"Spectroscopy & Lab Techniques",h:0,t:4},{n:"Organ Systems (3A, 3B)",h:0,t:8},{n:"Physics Equations & Units (4A–4E)",h:0,t:5}]},
  {id:"bb",s:"Bio/Biochem (B/B)",tag:"Practice mode",c:"#2B8A3E",pri:false,
    ts:[{n:"AAMC B/B Section Bank",h:0,t:8},{n:"Practice Passages",h:0,t:14},{n:"Metabolism & Pathways (1D)",h:0,t:5}]},
  {id:"cp",s:"Chem/Phys (C/P)",tag:"Practice mode",c:"#1971C2",pri:false,
    ts:[{n:"AAMC C/P Section Bank",h:0,t:8},{n:"Practice Passages",h:0,t:12},{n:"Equation Sheet Drills",h:0,t:4}]},
  {id:"fl",s:"Full-Length Exams",tag:"6 total",c:"#E03131",pri:false,
    ts:[{n:"FL 1 — 3rd Party (Wk 3)",h:0,t:10},{n:"FL 2 — 3rd Party (Wk 5)",h:0,t:10},{n:"AAMC FL 1 (Wk 6)",h:0,t:10},{n:"AAMC FL 2 (Wk 7)",h:0,t:10},{n:"AAMC FL 3 (Wk 7)",h:0,t:10},{n:"AAMC FL 4 (Wk 8)",h:0,t:10}]},
];

const RES=[
  {cat:"📖 Content Review",items:[
    {n:"Kaplan 7-Book Set",u:"Primary science review. Bio & Biochem volumes strongest. Use for FC1–5 gaps.",p:"Essential",s:["B/B","C/P"]},
    {n:"KA 300-pg P/S Document",u:"Read cover-to-cover for FC6–10. Make Anki cards. The single best P/S resource.",p:"Essential",s:["P/S"]},
    {n:"Khan Academy MCAT (free)",u:"AAMC-partnered. Watch all P/S videos. Use for science gap topics.",p:"Essential",s:["All"]},
    {n:"AAMC Content Outline Course (free)",u:"Maps every testable topic with KA links. Use as your master checklist.",p:"Essential",s:["All"]},
  ]},
  {cat:"🃏 Anki Decks",items:[
    {n:"MilesDown (2,900 cards)",u:"Best starting deck. Concise cloze cards, tagged by topic, KA video links.",p:"Essential",s:["All"]},
    {n:"JackSparrow2048 (5,978 cards)",u:"Deep content for 515+ goals. Dense but excellent for science sections.",p:"Recommended",s:["B/B","C/P"]},
    {n:"Mr. Pankow P/S Deck",u:"Focused P/S deck — excellent for FC6–10 terminology from scratch.",p:"Recommended",s:["P/S"]},
    {n:"Ortho528 (4,351 cards)",u:"Image-heavy cloze alternative if MilesDown feels light.",p:"Optional",s:["All"]},
  ]},
  {cat:"📝 Practice Questions",items:[
    {n:"AAMC Official Prep Bundle",u:"FLs 1–6, Section Banks, Qbanks. Gold standard. Save AAMC FLs for last 3 weeks.",p:"Essential",s:["All"]},
    {n:"UWorld MCAT Qbank",u:"Best 3rd-party Qbank. Exceptional passage explanations. Use for all science sections.",p:"Essential",s:["B/B","C/P","P/S"]},
    {n:"Jack Westin Daily CARS (free)",u:"Free daily passage. Build CARS habit in weeks 1–4 before switching to AAMC.",p:"Essential",s:["CARS"]},
    {n:"Blueprint/Kaplan FLs (×2)",u:"Use as diagnostic exams weeks 3 & 5. Less representative but good baseline.",p:"Recommended",s:["All"]},
  ]},
  {cat:"📺 YouTube Channels",items:[
    {n:"Khan Academy MCAT",u:"AAMC-partnered. Essential for P/S. Every FC6–10 video.",p:"Essential",s:["P/S"]},
    {n:"AK Lectures",u:"Detailed biochemistry (metabolism, pathways). Use for specific 1D gaps.",p:"Recommended",s:["B/B"]},
    {n:"The Organic Chemistry Tutor",u:"Orgo mechanisms, physics problems, Gen Chem. Great for 4A–5E review.",p:"Recommended",s:["C/P"]},
    {n:"Science Simplified",u:"Concise MCAT-specific explainers for C/P & B/B topics.",p:"Recommended",s:["C/P","B/B"]},
    {n:"Armando Hasudungan",u:"Hand-drawn physiology. Perfect for 3A/3B organ systems review.",p:"Recommended",s:["B/B"]},
    {n:"CrashCourse Psychology",u:"Fast engaging Psych overview. Good supplement to 300-pg doc for FC6–7.",p:"Recommended",s:["P/S"]},
    {n:"Leah4Sci",u:"MCAT math, equations, Gen Chem & Orgo problem walkthroughs.",p:"Optional",s:["C/P"]},
    {n:"SecondChance MCAT",u:"CARS-specific strategy & passage walkthroughs.",p:"Optional",s:["CARS"]},
  ]},
];

const RESEARCH={t:"BCCRH Dry Lab",s:"Pneumonia QoC study — introduction authoring",ts:[{n:"Literature search",t:3},{n:"Read & annotate papers",t:4},{n:"Draft introduction",t:3},{n:"Revisions",t:2}]};
const FINALS=[{n:"CAPS 206 Final",d:"2026-04-16",t:"3:30 PM"},{n:"CPSC 203 Final",d:"2026-04-20",t:"9:00 AM"},{n:"Bioc 202 Final",d:"2026-04-22",t:"12:00 PM"},{n:"Chem 205 Final",d:"2026-04-24",t:"8:30 AM"}];

/* ══════════════ PER-CATEGORY RESOURCE MAP ══════════════ */
const TOPIC_RESOURCES={
  "1A":{anki:"MilesDown: Amino Acids & Proteins",video:"KA: Amino Acids & Proteins",practice:"UWorld B/B: Proteins",book:"Kaplan Biochemistry Ch 1–4"},
  "1B":{anki:"MilesDown: Molecular Bio",video:"KA: DNA & Gene Expression",practice:"UWorld B/B: Molecular Bio",book:"Kaplan Biochemistry Ch 6–7"},
  "1C":{anki:"MilesDown: Genetics",video:"KA: Heredity",practice:"UWorld B/B: Genetics",book:"Kaplan Biology Ch 12"},
  "1D":{anki:"MilesDown: Metabolism",video:"AK Lectures: Metabolism Pathway",practice:"UWorld B/B: Metabolism",book:"Kaplan Biochemistry Ch 9–12"},
  "2A":{anki:"MilesDown: Cell Biology",video:"KA: Cells",practice:"UWorld B/B: Cell Bio",book:"Kaplan Biology Ch 1–3"},
  "2B":{anki:"MilesDown: Microbiology",video:"KA: Viruses & Bacteria",practice:"UWorld B/B: Micro",book:"Kaplan Biology Ch 1"},
  "2C":{anki:"MilesDown: Cell Division",video:"KA: Cell Division & Embryo",practice:"UWorld B/B: Reproduction",book:"Kaplan Biology Ch 4–5"},
  "3A":{anki:"MilesDown: Neuro & Endocrine",video:"Armando Hasudungan: Neuro",practice:"UWorld B/B: Nervous System",book:"Kaplan Biology Ch 6–7"},
  "3B":{anki:"MilesDown: Organ Systems",video:"Armando Hasudungan: Physiology",practice:"UWorld B/B: Organ Systems",book:"Kaplan Biology Ch 6–10"},
  "4A":{anki:"MilesDown: Kinematics & Forces",video:"The Organic Chemistry Tutor: Physics",practice:"UWorld C/P: Mechanics",book:"Kaplan Physics Ch 1–3"},
  "4B":{anki:"MilesDown: Fluids & Gases",video:"KA: Fluids",practice:"UWorld C/P: Fluids",book:"Kaplan Physics Ch 4–5"},
  "4C":{anki:"MilesDown: Circuits & Electro",video:"The Organic Chemistry Tutor: Circuits",practice:"UWorld C/P: Electrochemistry",book:"Kaplan Physics Ch 6–8"},
  "4D":{anki:"MilesDown: Light & Sound",video:"KA: Waves & Optics",practice:"UWorld C/P: Light & Sound",book:"Kaplan Physics Ch 9–10"},
  "4E":{anki:"MilesDown: Atomic Structure",video:"KA: Atomic Structure",practice:"UWorld C/P: Atoms",book:"Kaplan Gen Chem Ch 1–2"},
  "5A":{anki:"MilesDown: Acids & Bases",video:"Leah4Sci: Acid-Base",practice:"UWorld C/P: Solutions",book:"Kaplan Gen Chem Ch 10–11"},
  "5B":{anki:"MilesDown: Bonding & IMFs",video:"KA: Chemical Bonds",practice:"UWorld C/P: Bonding",book:"Kaplan Gen Chem Ch 3–4"},
  "5C":{anki:"MilesDown: Lab Techniques",video:"KA: Separations",practice:"UWorld C/P: Lab Techniques",book:"Kaplan Orgo Ch 11"},
  "5D":{anki:"MilesDown: Bio Molecules",video:"KA: Biomolecules",practice:"UWorld C/P: Orgo Reactions",book:"Kaplan Orgo Ch 1–10"},
  "5E":{anki:"MilesDown: Thermo & Kinetics",video:"The Organic Chemistry Tutor: Kinetics",practice:"UWorld C/P: Thermo",book:"Kaplan Gen Chem Ch 5–7"},
  "6A":{anki:"MilesDown + Mr. Pankow: Sensation",video:"KA P/S: Sensation & Perception",practice:"UWorld P/S: Sensation",book:"KA 300-pg Doc Ch 1"},
  "6B":{anki:"MilesDown + Mr. Pankow: Cognition",video:"KA P/S: Cognition & Memory",practice:"UWorld P/S: Cognition",book:"KA 300-pg Doc Ch 2–3"},
  "6C":{anki:"MilesDown + Mr. Pankow: Emotion",video:"KA P/S: Emotion & Stress",practice:"UWorld P/S: Emotion",book:"KA 300-pg Doc Ch 4"},
  "7A":{anki:"MilesDown + Mr. Pankow: Personality",video:"KA P/S: Personality & Disorders",practice:"UWorld P/S: Individual Behavior",book:"KA 300-pg Doc Ch 5–6"},
  "7B":{anki:"Mr. Pankow: Social Processes",video:"KA P/S: Social Influence",practice:"UWorld P/S: Social",book:"KA 300-pg Doc Ch 7"},
  "7C":{anki:"MilesDown: Learning & Conditioning",video:"KA P/S: Learning",practice:"UWorld P/S: Learning",book:"KA 300-pg Doc Ch 8"},
  "8A":{anki:"Mr. Pankow: Self & Identity",video:"KA P/S: Self & Identity",practice:"UWorld P/S: Self-Identity",book:"KA 300-pg Doc Ch 9"},
  "8B":{anki:"Mr. Pankow: Social Thinking",video:"KA P/S: Social Thinking",practice:"UWorld P/S: Attribution",book:"KA 300-pg Doc Ch 10"},
  "8C":{anki:"Mr. Pankow: Social Interaction",video:"KA P/S: Social Interaction",practice:"UWorld P/S: Social Interaction",book:"KA 300-pg Doc Ch 10"},
  "9A":{anki:"Mr. Pankow: Social Structure",video:"CrashCourse Sociology",practice:"UWorld P/S: Social Structure",book:"KA 300-pg Doc Ch 11"},
  "9B":{anki:"Mr. Pankow: Demographics",video:"KA P/S: Demographics",practice:"UWorld P/S: Demographics",book:"KA 300-pg Doc Ch 12"},
  "10A":{anki:"Mr. Pankow: Inequality",video:"KA P/S: Social Inequality",practice:"UWorld P/S: Inequality",book:"KA 300-pg Doc Ch 12"},
  "CR1":{anki:"—",video:"SecondChance MCAT: CARS Strategy",practice:"Jack Westin Daily CARS",book:"AAMC CARS Qbank"},
  "CR2":{anki:"—",video:"SecondChance MCAT: Reasoning",practice:"AAMC CARS Qbank",book:"Jack Westin: Reasoning Drills"},
  "CR3":{anki:"—",video:"SecondChance MCAT: Beyond Text",practice:"AAMC CARS Qbank",book:"AAMC Official Practice"},
};

/* ═══ HELPERS ═══ */
const dB=(a,b)=>Math.round((new Date(b)-new Date(a))/864e5);
const fm=d=>new Date(d+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"});
const T="2026-03-26";
const LS_PREFIX="MCAT_DASH_";
const loadLS=k=>{try{const v=localStorage.getItem(LS_PREFIX+k);return v?JSON.parse(v):null}catch{return null}};
const saveLS=(k,v)=>{try{localStorage.setItem(LS_PREFIX+k,JSON.stringify(v))}catch{}};
const cc={ps:"#862E9C",cars:"#E8590C",sci:"#D9480F",fl:"#E03131",rest:"#0CA678"};
const scC={cp:"#1971C2",cars:"#E8590C",bb:"#2B8A3E",ps:"#862E9C"};
const scN={cp:"C/P",cars:"CARS",bb:"B/B",ps:"P/S"};
const F=`'Instrument Serif',Georgia,serif`,S=`'DM Sans','Helvetica Neue',sans-serif`,M=`'DM Mono',monospace`;
const bg="#FAFAF8",cd="#FFF",bd="#E8E5E0",tx="#1A1A19",t2="#6B6966",ac="#5B5FC7";

function Ct({v,s=""}){const[d,setD]=useState(0);useEffect(()=>{let x=0;const st=Math.max(1,Math.ceil(v/30)),id=setInterval(()=>{x+=st;if(x>=v){setD(v);clearInterval(id)}else setD(x)},22);return()=>clearInterval(id)},[v]);return<span>{d}{s}</span>}
function Hd({t,s}){return<div style={{marginBottom:10,marginTop:18}}><h2 style={{fontFamily:F,fontSize:22,fontWeight:400,margin:0,fontStyle:"italic"}}>{t}</h2>{s&&<p style={{margin:"2px 0 0",fontSize:13,color:t2}}>{s}</p>}</div>}
function Ck({d}){return<div style={{width:22,height:22,borderRadius:6,border:d?"none":`2px solid ${bd}`,background:d?"#0CA678":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#fff",flexShrink:0}}>{d&&"✓"}</div>}
function Bt({l,o}){return<button onClick={o} style={{width:28,height:28,borderRadius:6,border:`1px solid ${bd}`,background:"transparent",cursor:"pointer",fontSize:15,fontWeight:500,display:"flex",alignItems:"center",justifyContent:"center",color:t2,fontFamily:S}}>{l}</button>}
function Tg({t,c}){return<span style={{fontSize:11,fontFamily:M,color:c||t2,background:(c||t2)+"10",padding:"3px 8px",borderRadius:4,whiteSpace:"nowrap"}}>{t}</span>}

/* ═══ MAIN ═══ */
export default function App(){
  const[tab,setTab]=useState("overview");
  const[cats,setCats]=useState(()=>loadLS("cats")||TRACKER);
  const[fins,setFins]=useState(()=>loadLS("fins")||FINALS.map(f=>({...f,done:false})));
  const[xWk,setXWk]=useState(null);
  const[rH,setRH]=useState(()=>loadLS("rH")||RESEARCH.ts.map(()=>0));
  const[mt,setMt]=useState(false);
  const[xFC,setXFC]=useState(null);
  const[fls,setFls]=useState(()=>loadLS("fls")||Array.from({length:6},(_,i)=>({name:["3rd Party 1","3rd Party 2","AAMC FL 1","AAMC FL 2","AAMC FL 3","AAMC FL 4"][i],cp:"",cars:"",bb:"",ps:""})));
  const[topicStatus,setTopicStatus]=useState(()=>loadLS("topicStatus")||{});
  const[dailyLog,setDailyLog]=useState(()=>loadLS("dailyLog")||[]);
  const[logDraft,setLogDraft]=useState({date:T,hours:"",sections:[],note:""});
  useEffect(()=>setMt(true),[]);

  // Persist state to localStorage
  useEffect(()=>saveLS("cats",cats),[cats]);
  useEffect(()=>saveLS("fins",fins),[fins]);
  useEffect(()=>saveLS("rH",rH),[rH]);
  useEffect(()=>saveLS("fls",fls),[fls]);
  useEffect(()=>saveLS("topicStatus",topicStatus),[topicStatus]);
  useEffect(()=>saveLS("dailyLog",dailyLog),[dailyLog]);

  const dtM=dB(T,"2026-06-26");
  const tS=cats.reduce((a,s)=>a+s.ts.reduce((b,t)=>b+t.h,0),0);
  const tT=cats.reduce((a,s)=>a+s.ts.reduce((b,t)=>b+t.t,0),0);
  const oP=tT?Math.round(tS/tT*100):0;
  const addH=(si,ti,v)=>setCats(p=>p.map((s,i)=>i===si?{...s,ts:s.ts.map((t,j)=>j===ti?{...t,h:Math.max(0,t.h+v)}:t)}:s));
  const updFL=(fi,sec,v)=>setFls(p=>p.map((f,i)=>i===fi?{...f,[sec]:v}:f));

  const flsT=fls.map(f=>{const vs=[f.cp,f.cars,f.bb,f.ps].map(Number).filter(n=>n>=118);return{...f,total:vs.length===4?vs.reduce((a,b)=>a+b,0):null}});
  const done=flsT.filter(f=>f.total);
  const avgs=done.length?{cp:+(done.reduce((a,f)=>a+Number(f.cp),0)/done.length).toFixed(1),cars:+(done.reduce((a,f)=>a+Number(f.cars),0)/done.length).toFixed(1),bb:+(done.reduce((a,f)=>a+Number(f.bb),0)/done.length).toFixed(1),ps:+(done.reduce((a,f)=>a+Number(f.ps),0)/done.length).toFixed(1)}:null;
  const weakK=avgs?Object.entries(avgs).sort((a,b)=>a[1]-b[1])[0]:null;

  // Count coverage
  const allCats=SECTIONS.flatMap(s=>s.fcs.flatMap(fc=>fc.cats));
  const coveredCount=allCats.filter(c=>c.covered).length;
  const totalCats=allCats.length;

  // Topic mastery helpers
  const cycleTopicStatus=(catId,ti)=>setTopicStatus(p=>{const k=`${catId}-${ti}`;return{...p,[k]:((p[k]||0)+1)%3}});
  const getTS=(catId,ti)=>topicStatus[`${catId}-${ti}`]||0;
  // Status legend: 0=Not Started, 1=Learning (yellow), 2=Mastered (green)

  // Per-category mastery stats: {catId: {total, mastered, learning, notStarted}}
  const catMastery=useMemo(()=>{const m={};allCats.forEach(cat=>{const total=cat.topics.length;let mastered=0,learning=0;cat.topics.forEach((_,ti)=>{const s=getTS(cat.id,ti);if(s===2)mastered++;else if(s===1)learning++});m[cat.id]={total,mastered,learning,notStarted:total-mastered-learning}});return m},[topicStatus]);

  // Per-section mastery stats
  const sectionMastery=useMemo(()=>SECTIONS.map(sec=>{let total=0,mastered=0,learning=0;sec.fcs.forEach(fc=>fc.cats.forEach(cat=>{const cm=catMastery[cat.id];total+=cm.total;mastered+=cm.mastered;learning+=cm.learning}));return{id:sec.id,name:sec.name,color:sec.color,total,mastered,learning,notStarted:total-mastered-learning}}),[catMastery]);

  // Category status: covered by coursework, in-progress (some mastery), or new
  const catStatus=useMemo(()=>{const m={};allCats.forEach(cat=>{const cm=catMastery[cat.id];if(cat.covered&&cm.mastered>cm.total*0.5)m[cat.id]="mastered";else if(cat.covered)m[cat.id]="covered";else if(cm.mastered+cm.learning>0)m[cat.id]="progress";else m[cat.id]="new"});return m},[catMastery]);
  const statusColors={mastered:"#0CA678",covered:"#1971C2",progress:"#F76707",new:"#E03131"};
  const statusLabels={mastered:"MASTERED",covered:"COVERED",progress:"IN PROGRESS",new:"NEW"};

  // Daily log helpers
  const addLogEntry=()=>{if(!logDraft.hours)return;setDailyLog(p=>[...p,{...logDraft,hours:Number(logDraft.hours)}]);setLogDraft({date:T,hours:"",sections:[],note:""})};
  const toggleLogSection=s=>setLogDraft(p=>({...p,sections:p.sections.includes(s)?p.sections.filter(x=>x!==s):[...p.sections,s]}));
  const last7=useMemo(()=>{const d=new Date(T);const days=[];for(let i=6;i>=0;i--){const dt=new Date(d);dt.setDate(dt.getDate()-i);days.push(dt.toISOString().slice(0,10))}return days.map(dt=>({date:dt,hours:dailyLog.filter(e=>e.date===dt).reduce((a,e)=>a+e.hours,0)}))},[dailyLog]);
  const streak=useMemo(()=>{let s=0;const d=new Date(T);for(let i=0;i<90;i++){const dt=new Date(d);dt.setDate(dt.getDate()-i);const ds=dt.toISOString().slice(0,10);if(dailyLog.some(e=>e.date===ds))s++;else break}return s},[dailyLog]);

  // Today's focus
  const todayFocus=useMemo(()=>{const curPhase=PHASES.find(p=>T>=p.s&&T<=p.f);const items=[];if(curPhase)items.push({label:"Current Phase",value:curPhase.l,detail:curPhase.d,color:curPhase.c});const topGaps=allCats.filter(c=>catStatus[c.id]==="new").slice(0,3);if(topGaps.length)items.push({label:"Top Gaps",value:topGaps.map(c=>`${c.id}: ${c.name}`).join(", "),detail:"Uncovered content — prioritize these",color:"#E03131"});if(weakK)items.push({label:"Weakest Section",value:scN[weakK[0]],detail:`Avg ${weakK[1]} — focus extra time here`,color:scC[weakK[0]]});return items},[catStatus,weakK]);

  const tabs=[{id:"overview",l:"Overview",i:"◉"},{id:"mcat",l:"MCAT Map",i:"🧪"},{id:"plan",l:"Weekly Plan",i:"📅"},{id:"tracker",l:"Tracker",i:"📊"},{id:"resources",l:"Resources",i:"📚"},{id:"insights",l:"Insights",i:"💡"},{id:"timeline",l:"Timeline",i:"━"}];

  return(
    <div style={{fontFamily:S,background:bg,color:tx,minHeight:"100vh",lineHeight:1.5}}>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>

      {/* HEADER */}
      <div style={{background:"linear-gradient(135deg,#1A1A19,#2D2B28)",padding:"34px 28px 26px",color:"#FAFAF8",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-60,right:-30,fontSize:220,opacity:0.04,fontFamily:F,fontStyle:"italic",pointerEvents:"none"}}>2026</div>
        <p style={{margin:0,fontSize:12,textTransform:"uppercase",letterSpacing:2.5,opacity:0.5,fontWeight:600}}>Summer 2026</p>
        <h1 style={{fontFamily:F,fontSize:36,fontWeight:400,margin:"4px 0 2px",fontStyle:"italic"}}>Jasper's MCAT Dashboard</h1>
        <p style={{margin:0,fontSize:13,opacity:0.4}}>Built from the official AAMC Content Outline · {coveredCount}/{totalCats} categories covered · {sectionMastery.reduce((a,s)=>a+s.mastered,0)}/{sectionMastery.reduce((a,s)=>a+s.total,0)} topics mastered</p>
        <div style={{display:"flex",gap:8,marginTop:14,flexWrap:"wrap"}}>
          {[{l:"MCAT in",v:<Ct v={dtM}/>,u:" days",b:"#E03131"},{l:"Study",v:<Ct v={tS} s={`/${tT}h`}/>,u:"",b:ac},{l:"Progress",v:<Ct v={oP} s="%"/>,u:"",b:"#0CA678"},{l:"Streak",v:streak,u:"d",b:streak>0?"#0CA678":"#6B6966"}].map(p=>
            <div key={p.l} style={{background:p.b,borderRadius:8,padding:"7px 14px",fontSize:13,fontWeight:600,display:"flex",gap:6,alignItems:"center"}}>
              <span style={{opacity:0.7,fontWeight:400}}>{p.l}</span><span style={{fontFamily:M}}>{p.v}{p.u}</span>
            </div>
          )}
        </div>
      </div>

      {/* TABS */}
      <div style={{display:"flex",borderBottom:`1px solid ${bd}`,background:cd,position:"sticky",top:0,zIndex:10,overflowX:"auto"}}>
        {tabs.map(t=><button key={t.id} onClick={()=>setTab(t.id)} style={{flex:"1 0 auto",padding:"12px 8px",border:"none",background:"transparent",fontFamily:S,fontSize:12,fontWeight:tab===t.id?600:400,color:tab===t.id?ac:t2,cursor:"pointer",borderBottom:tab===t.id?`2px solid ${ac}`:"2px solid transparent",display:"flex",alignItems:"center",justifyContent:"center",gap:4,whiteSpace:"nowrap"}}><span style={{fontSize:13}}>{t.i}</span>{t.l}</button>)}
      </div>

      <div style={{padding:"20px 20px 60px",maxWidth:960,margin:"0 auto"}}>

      {/* ═══ OVERVIEW ═══ */}
      {tab==="overview"&&<div style={{opacity:mt?1:0,transition:"all 0.4s"}}>
        {/* Mastery Rings */}
        <div style={{background:"linear-gradient(135deg,#862E9C,#5B5FC7)",borderRadius:16,padding:"28px 24px",color:"#fff",marginBottom:20,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(circle at 20% 80%,rgba(255,255,255,0.08),transparent 50%)"}}/>
          <p style={{margin:0,fontSize:11,textTransform:"uppercase",letterSpacing:3,opacity:0.6}}>Topic Mastery × AAMC Outline</p>
          <p style={{fontFamily:F,fontSize:24,fontStyle:"italic",margin:"5px 0 12px"}}>Your Mastery at a Glance</p>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
            {sectionMastery.map(sm=>{const mPct=sm.total?Math.round(sm.mastered/sm.total*100):0;const lPct=sm.total?Math.round(sm.learning/sm.total*100):0;
              return<div key={sm.id} style={{background:"rgba(255,255,255,0.1)",borderRadius:10,padding:"16px",textAlign:"center"}}>
                <div style={{width:80,height:80,borderRadius:"50%",margin:"0 auto 8px",position:"relative",background:`conic-gradient(#0CA678 0% ${mPct}%, #F59F00 ${mPct}% ${mPct+lPct}%, rgba(255,255,255,0.15) ${mPct+lPct}% 100%)`}}>
                  <div style={{position:"absolute",inset:7,borderRadius:"50%",background:"#6B5FC7",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <span style={{fontFamily:M,fontSize:17,fontWeight:600}}>{mPct}%</span>
                  </div>
                </div>
                <p style={{margin:0,fontWeight:600,fontSize:14}}>{sm.name}</p>
                <p style={{margin:"3px 0 0",fontSize:11,opacity:0.6}}>{sm.mastered} mastered · {sm.learning} learning · {sm.notStarted} new</p>
              </div>})}
          </div>
          <p style={{margin:0,fontSize:12,opacity:0.6}}>Strategy: ~50% time on P/S + CARS (uncovered). ~25% practice & FLs. ~25% review of covered topics (Orgo, Bio, Gen Chem, Physics).</p>
        </div>

        {/* Stats Row */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:20}}>
          <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:"18px 14px",textAlign:"center"}}>
            <p style={{margin:0,fontSize:12,textTransform:"uppercase",letterSpacing:1.5,color:t2}}>MCAT in</p>
            <p style={{fontFamily:M,fontSize:36,fontWeight:600,margin:"4px 0",color:"#E03131"}}><Ct v={dtM}/></p>
            <p style={{margin:0,fontSize:11,color:t2}}>days · Jun 26</p>
          </div>
          <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:"18px 14px",textAlign:"center"}}>
            <p style={{margin:0,fontSize:12,textTransform:"uppercase",letterSpacing:1.5,color:t2}}>Study Hours</p>
            <p style={{fontFamily:M,fontSize:36,fontWeight:600,margin:"4px 0",color:ac}}><Ct v={tS}/></p>
            <p style={{margin:0,fontSize:11,color:t2}}>of {tT}h target</p>
          </div>
          <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:"18px 14px",textAlign:"center"}}>
            <p style={{margin:0,fontSize:12,textTransform:"uppercase",letterSpacing:1.5,color:t2}}>Streak</p>
            <p style={{fontFamily:M,fontSize:36,fontWeight:600,margin:"4px 0",color:streak>0?"#0CA678":t2}}>{streak}</p>
            <p style={{margin:0,fontSize:11,color:t2}}>{streak===1?"day":"days"} in a row</p>
          </div>
        </div>

        {/* Today's Focus */}
        {todayFocus.length>0&&<>
          <Hd t="Today's Focus" s="Based on your phase, gaps & scores"/>
          <div style={{background:cd,borderRadius:12,border:`2px solid ${ac}20`,marginBottom:20,overflow:"hidden"}}>
            {todayFocus.map((item,i)=><div key={i} style={{padding:"14px 18px",borderBottom:i<todayFocus.length-1?`1px solid ${bd}`:"none",display:"flex",gap:10,alignItems:"flex-start"}}>
              <div style={{width:5,height:5,borderRadius:3,background:item.color,marginTop:7,flexShrink:0}}/>
              <div><p style={{margin:0,fontSize:14,fontWeight:600,color:item.color}}>{item.label}: {item.value}</p><p style={{margin:"2px 0 0",fontSize:12,color:t2}}>{item.detail}</p></div>
            </div>)}
          </div>
        </>}

        {/* Priority Gaps */}
        <Hd t="Priority Gaps" s="Uncovered categories sorted by exam weight"/>
        <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,overflow:"hidden",marginBottom:20}}>
          {allCats.filter(c=>catStatus[c.id]==="new"||catStatus[c.id]==="progress").slice(0,6).map((cat,i,arr)=>{const st=catStatus[cat.id];return<div key={cat.id} style={{padding:"12px 18px",borderBottom:i<arr.length-1?`1px solid ${bd}`:"none",display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontFamily:M,fontSize:13,fontWeight:600,color:statusColors[st],width:32}}>{cat.id}</span>
            <span style={{fontSize:14,flex:1}}>{cat.name}</span>
            <span style={{fontSize:10,fontWeight:700,letterSpacing:1,color:statusColors[st],background:statusColors[st]+"10",padding:"2px 7px",borderRadius:4}}>{statusLabels[st]}</span>
            <span style={{fontSize:11,fontFamily:M,color:t2}}>{catMastery[cat.id].mastered}/{catMastery[cat.id].total}</span>
          </div>})}
          {allCats.filter(c=>catStatus[c.id]==="new"||catStatus[c.id]==="progress").length===0&&<div style={{padding:"20px",textAlign:"center"}}><p style={{margin:0,fontSize:13,color:t2}}>All categories have progress — keep it up!</p></div>}
        </div>

        {/* Study Velocity */}
        {dailyLog.length>0&&<>
          <Hd t="Last 7 Days" s={`${last7.reduce((a,d)=>a+d.hours,0)}h total`}/>
          <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:"18px",marginBottom:20}}>
            <div style={{display:"flex",alignItems:"flex-end",gap:6,height:70}}>
              {last7.map((d,i)=>{const maxH=Math.max(...last7.map(x=>x.hours),1);return<div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                {d.hours>0&&<span style={{fontSize:10,fontFamily:M,color:t2}}>{d.hours}h</span>}
                <div style={{width:"100%",height:`${Math.max(3,d.hours/maxH*55)}px`,background:d.hours>0?ac:"#EDEBE8",borderRadius:3}}/>
                <span style={{fontSize:9,color:t2}}>{new Date(d.date+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}).slice(0,2)}</span>
              </div>})}
            </div>
          </div>
        </>}

        <Hd t="Finals" s="Apr 16–24"/>
        <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,overflow:"hidden",marginBottom:20}}>
          {fins.map((f,i)=><div key={i} onClick={()=>setFins(p=>p.map((x,j)=>j===i?{...x,done:!x.done}:x))} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 18px",borderBottom:i<fins.length-1?`1px solid ${bd}`:"none",cursor:"pointer"}} onMouseEnter={e=>e.currentTarget.style.background="#F8F7F5"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
            <Ck d={f.done}/><p style={{margin:0,fontSize:14,fontWeight:500,textDecoration:f.done?"line-through":"none",opacity:f.done?0.4:1,flex:1}}>{f.n}</p><span style={{fontSize:12,color:t2,fontFamily:M}}>{fm(f.d)} · {f.t}</span>
          </div>)}
        </div>

        <Hd t="The Summer" s="Full arc"/>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {PHASES.map(p=>{const now=T>=p.s&&T<=p.f,past=T>p.f;return<div key={p.id} style={{background:cd,borderRadius:10,border:now?`2px solid ${p.c}`:`1px solid ${bd}`,padding:"12px 16px",display:"flex",alignItems:"center",gap:12,opacity:past?0.4:1,position:"relative"}}>
            {now&&<div style={{position:"absolute",top:6,right:10,fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,color:p.c}}>NOW</div>}
            <span style={{fontSize:20}}>{p.e}</span><div style={{flex:1}}><p style={{margin:0,fontWeight:600,fontSize:14}}>{p.l}</p><p style={{margin:"2px 0 0",fontSize:12,color:t2}}>{p.d}</p></div>
            <span style={{fontSize:11,fontFamily:M,color:t2,whiteSpace:"nowrap"}}>{fm(p.s)}–{fm(p.f)}</span></div>})}
        </div>

        <Hd t="BCCRH Research" s="~12h"/>
        <div style={{background:cd,borderRadius:12,border:"1px solid #1971C225",overflow:"hidden"}}>
          {RESEARCH.ts.map((t,i)=><div key={i} style={{display:"flex",alignItems:"center",padding:"12px 18px",borderBottom:i<RESEARCH.ts.length-1?`1px solid ${bd}`:"none",gap:10}}>
            <p style={{margin:0,fontSize:14,flex:1,color:t2}}>{t.n}</p>
            <span style={{fontFamily:M,fontSize:12,color:t2,width:42,textAlign:"right"}}>{rH[i]}/{t.t}h</span>
            <div style={{display:"flex",gap:3}}><Bt l="−" o={()=>setRH(p=>p.map((h,j)=>j===i?Math.max(0,h-1):h))}/><Bt l="+" o={()=>setRH(p=>p.map((h,j)=>j===i?h+1:h))}/></div>
          </div>)}
        </div>
      </div>}

      {/* ═══ MCAT MAP ═══ */}
      {tab==="mcat"&&<div>
        <Hd t="AAMC Content Outline" s="Click topics to cycle: Not Started → Learning → Mastered"/>
        {SECTIONS.map(sec=>{const sm=sectionMastery.find(s=>s.id===sec.id);return<div key={sec.id} style={{marginBottom:20}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
            <div style={{width:12,height:12,borderRadius:3,background:sec.color}}/><span style={{fontWeight:700,fontSize:17}}>{sec.name}</span>
            <Tg t={`${sec.qs} Qs`} c={sec.color}/><Tg t={`${sec.mins} min`} c={sec.color}/>
            {sm&&<Tg t={`${sm.mastered}/${sm.total} mastered`} c={sm.mastered===sm.total?"#0CA678":sec.color}/>}
          </div>
          <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:10}}>
            {sec.disc.map((d,i)=><span key={i} style={{fontSize:11,color:t2,background:"#F5F3F0",padding:"3px 9px",borderRadius:4}}>{d.n} <strong>{d.p}%</strong></span>)}
          </div>
          {sec.fcs.map(fc=>{const isOpen=xFC===fc.id;const fcMast=fc.cats.reduce((a,c)=>a+catMastery[c.id].mastered,0);const fcTotal=fc.cats.reduce((a,c)=>a+catMastery[c.id].total,0);
            return<div key={fc.id} style={{background:cd,borderRadius:10,border:`1px solid ${bd}`,marginBottom:8,overflow:"hidden"}}>
              <div onClick={()=>setXFC(isOpen?null:fc.id)} style={{padding:"13px 16px",cursor:"pointer",display:"flex",alignItems:"center",gap:10}}
                onMouseEnter={e=>e.currentTarget.style.background="#F8F7F5"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{width:34,height:34,borderRadius:7,background:sec.color+"12",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:M,fontSize:12,fontWeight:600,color:sec.color,flexShrink:0}}>{fc.p}%</div>
                <div style={{flex:1}}>
                  <p style={{margin:0,fontSize:14,fontWeight:600}}>{fc.id}: {fc.name}</p>
                  <p style={{margin:"2px 0 0",fontSize:11,color:t2}}>{fc.cats.length} categories · {fcMast}/{fcTotal} topics mastered</p>
                </div>
                <div style={{width:40,height:5,background:"#EDEBE8",borderRadius:100,overflow:"hidden",flexShrink:0}}><div style={{width:`${fcTotal?Math.round(fcMast/fcTotal*100):0}%`,height:"100%",background:sec.color,borderRadius:100}}/></div>
                <span style={{fontSize:16,color:t2,transition:"transform 0.2s",transform:isOpen?"rotate(180deg)":"none"}}>▾</span>
              </div>
              {isOpen&&<div style={{borderTop:`1px solid ${bd}`}}>
                {fc.cats.map(cat=>{const cm=catMastery[cat.id];const st=catStatus[cat.id];const res=TOPIC_RESOURCES[cat.id];return<div key={cat.id} style={{padding:"12px 16px",borderBottom:`1px solid ${bd}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:5,flexWrap:"wrap"}}>
                    <span style={{fontFamily:M,fontSize:12,fontWeight:600,color:sec.color}}>{cat.id}</span>
                    <span style={{fontSize:14,fontWeight:600}}>{cat.name}</span>
                    <span style={{fontSize:9,fontWeight:700,letterSpacing:1,color:statusColors[st],background:statusColors[st]+"10",padding:"2px 6px",borderRadius:3}}>{statusLabels[st]}</span>
                    <span style={{fontSize:10,fontFamily:M,color:t2,marginLeft:"auto"}}>{cm.mastered}/{cm.total} mastered</span>
                  </div>
                  {cat.courses.length>0&&<p style={{margin:"0 0 5px",fontSize:11,color:t2}}>Courses: {cat.courses.join(", ")}</p>}
                  <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:res?8:0}}>
                    {cat.topics.map((tp,ti)=>{const st=getTS(cat.id,ti);return<span key={ti} onClick={e=>{e.stopPropagation();cycleTopicStatus(cat.id,ti)}} style={{fontSize:10,color:st===2?"#fff":tx,background:st===2?"#0CA678":st===1?"#FFF3BF":cat.covered?"#F5F3F0":"#FFF0F0",padding:"3px 8px",borderRadius:4,border:`1px solid ${st===2?"#0CA678":st===1?"#F59F00":cat.covered?bd:"#E0313115"}`,cursor:"pointer",userSelect:"none",transition:"all 0.15s"}}>{st===2&&"✓ "}{tp}</span>})}
                  </div>
                  {res&&<div style={{display:"flex",flexWrap:"wrap",gap:4,marginTop:5}}>
                    {Object.entries(res).filter(([,v])=>v!=="—").map(([k,v])=><span key={k} style={{fontSize:9,color:"#5B5FC7",background:"#5B5FC710",padding:"3px 8px",borderRadius:4,border:"1px solid #5B5FC720"}}>{k==="anki"?"🃏":k==="video"?"📺":k==="practice"?"📝":"📖"} {v}</span>)}
                  </div>}
                </div>})}
              </div>}
            </div>})}
        </div>})}
      </div>}

      {/* ═══ WEEKLY PLAN ═══ */}
      {tab==="plan"&&<div>
        <Hd t="8-Week Study Plan" s="Mapped to AAMC Foundational Concepts · Tap to expand"/>
        <div style={{background:"linear-gradient(135deg,#862E9C12,#E8590C08)",borderRadius:12,padding:"14px 18px",marginBottom:18,border:"1px solid #862E9C20"}}>
          <p style={{margin:0,fontSize:14,fontWeight:600,color:"#862E9C"}}>~8h/day · 6 days/week · Wks 1–4: P/S content (FC6→FC10) + daily review · Wks 4–8: Practice, AAMC FLs & systematic review of covered topics</p>
          <p style={{margin:"3px 0 0",fontSize:12,color:t2}}>Every week's focus maps directly to AAMC Foundational Concepts so you cover the entire P/S outline systematically.</p>
        </div>
        {WK.map((w,wi)=>{const op=xWk===wi;const days=["Mon","Tue","Wed","Thu","Fri","Sat"];return<div key={wi} style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,marginBottom:10,overflow:"hidden"}}>
          <div onClick={()=>setXWk(op?null:wi)} style={{padding:"14px 18px",cursor:"pointer",display:"flex",alignItems:"center",gap:12}}
            onMouseEnter={e=>e.currentTarget.style.background="#F8F7F5"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
            <div style={{width:36,height:36,borderRadius:8,background:w.c+"15",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:M,fontSize:13,fontWeight:600,color:w.c,flexShrink:0}}>W{w.w}</div>
            <div style={{flex:1}}><p style={{margin:0,fontSize:15,fontWeight:600}}>{w.fo}</p><p style={{margin:"2px 0 0",fontSize:12,color:t2}}>{w.dt} · {w.ph}</p></div>
            <span style={{fontSize:16,color:t2,transition:"transform 0.2s",transform:op?"rotate(180deg)":"none"}}>▾</span>
          </div>
          {op&&<div style={{borderTop:`1px solid ${bd}`,padding:"16px 18px"}}>
            <p style={{margin:"0 0 10px",fontSize:12,fontWeight:600,color:t2,textTransform:"uppercase",letterSpacing:1}}>Daily Blocks</p>
            {w.bk.map((d,di)=><div key={di} style={{display:"flex",gap:10,marginBottom:8,alignItems:"flex-start"}}>
              <span style={{fontFamily:M,fontSize:11,color:cc[d.x]||t2,background:(cc[d.x]||t2)+"12",padding:"4px 8px",borderRadius:5,whiteSpace:"nowrap",flexShrink:0,marginTop:1}}>{d.t}</span>
              <p style={{margin:0,fontSize:13,color:tx}}>{d.d}</p>
            </div>)}
            <p style={{margin:"12px 0 8px",fontSize:12,fontWeight:600,color:t2,textTransform:"uppercase",letterSpacing:1}}>Day-by-Day</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6}}>
              {days.map((day,di)=><div key={di} style={{background:di===5?w.c+"08":bg,borderRadius:7,padding:"8px 5px",textAlign:"center",border:`1px solid ${di===5?w.c+"20":bd}`}}>
                <p style={{margin:0,fontSize:11,fontWeight:600,color:di===5?w.c:t2}}>{day}</p>
                {w.bk.filter(b=>!b.t.startsWith("Jun")&&!b.t.startsWith("REST")).map((b,bi)=><div key={bi} style={{marginTop:4,background:cc[b.x]?cc[b.x]+"10":"transparent",borderRadius:4,padding:"3px 4px"}}>
                  <span style={{fontSize:9,fontFamily:M,color:cc[b.x]||t2}}>{b.t.split(" ")[0]}</span>
                </div>)}
                {di===5&&<div style={{marginTop:4}}><span style={{fontSize:9,fontWeight:600,color:w.c}}>FL / Review</span></div>}
              </div>)}
            </div>
            <div style={{marginTop:12,padding:"10px 14px",background:w.c+"08",borderRadius:8,border:`1px solid ${w.c}18`}}>
              <p style={{margin:0,fontSize:13,fontWeight:600,color:w.c}}>🎯 {w.ml}</p>
            </div>
          </div>}
        </div>})}
      </div>}

      {/* ═══ TRACKER ═══ */}
      {tab==="tracker"&&<div>
        {/* Daily Log */}
        <Hd t="Daily Study Log" s="Log your hours each day"/>
        <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:"16px 18px",marginBottom:18}}>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",marginBottom:10}}>
            <input type="date" value={logDraft.date} onChange={e=>setLogDraft(p=>({...p,date:e.target.value}))} style={{border:`1px solid ${bd}`,borderRadius:6,padding:"7px 10px",fontSize:13,fontFamily:M,background:bg,color:tx,outline:"none"}}/>
            <input type="number" min="0" max="16" step="0.5" placeholder="Hours" value={logDraft.hours} onChange={e=>setLogDraft(p=>({...p,hours:e.target.value}))} style={{width:70,border:`1px solid ${bd}`,borderRadius:6,padding:"7px 10px",fontSize:13,fontFamily:M,background:bg,color:tx,outline:"none",textAlign:"center"}}/>
            {["ps","cars","bb","cp"].map(s=><span key={s} onClick={()=>toggleLogSection(s)} style={{fontSize:11,fontFamily:M,padding:"5px 10px",borderRadius:5,cursor:"pointer",border:`1px solid ${logDraft.sections.includes(s)?scC[s]:bd}`,background:logDraft.sections.includes(s)?scC[s]+"15":"transparent",color:logDraft.sections.includes(s)?scC[s]:t2}}>{scN[s]}</span>)}
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <input type="text" placeholder="Note (optional)" value={logDraft.note} onChange={e=>setLogDraft(p=>({...p,note:e.target.value}))} style={{flex:1,border:`1px solid ${bd}`,borderRadius:6,padding:"7px 10px",fontSize:13,fontFamily:S,background:bg,color:tx,outline:"none"}}/>
            <button onClick={addLogEntry} style={{background:ac,color:"#fff",border:"none",borderRadius:6,padding:"7px 18px",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:S}}>Log</button>
          </div>
        </div>

        {/* Last 7 Days Mini Chart */}
        {dailyLog.length>0&&<div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:"16px 18px",marginBottom:18}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <span style={{fontSize:14,fontWeight:600}}>Last 7 Days</span>
            <span style={{fontSize:12,fontFamily:M,color:ac}}>{last7.reduce((a,d)=>a+d.hours,0)}h total</span>
          </div>
          <div style={{display:"flex",alignItems:"flex-end",gap:6,height:55}}>
            {last7.map((d,i)=>{const maxH=Math.max(...last7.map(x=>x.hours),1);return<div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
              {d.hours>0&&<span style={{fontSize:9,fontFamily:M,color:t2}}>{d.hours}</span>}
              <div style={{width:"100%",height:`${Math.max(3,d.hours/maxH*45)}px`,background:d.hours>0?ac:"#EDEBE8",borderRadius:3}}/>
              <span style={{fontSize:9,color:t2}}>{new Date(d.date+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}).slice(0,2)}</span>
            </div>})}
          </div>
        </div>}

        {/* Recent Entries */}
        {dailyLog.length>0&&<div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,overflow:"hidden",marginBottom:18}}>
          {[...dailyLog].reverse().slice(0,5).map((e,i,arr)=><div key={i} style={{padding:"11px 18px",borderBottom:i<arr.length-1?`1px solid ${bd}`:"none",display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:12,fontFamily:M,color:t2,width:65,flexShrink:0}}>{fm(e.date)}</span>
            <span style={{fontSize:13,fontWeight:600,fontFamily:M,color:ac,width:36}}>{e.hours}h</span>
            <div style={{display:"flex",gap:4,flex:1}}>{e.sections.map(s=><Tg key={s} t={scN[s]} c={scC[s]}/>)}</div>
            {e.note&&<span style={{fontSize:11,color:t2,maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{e.note}</span>}
          </div>)}
        </div>}

        {/* Study Hours */}
        <Hd t="Study Hours" s="Priority sections highlighted"/>
        {cats.map((sec,si)=>{const sH=sec.ts.reduce((a,t)=>a+t.h,0),sT=sec.ts.reduce((a,t)=>a+t.t,0),sP=sT?Math.round(sH/sT*100):0;
        return<div key={si} style={{background:cd,borderRadius:12,border:sec.pri?`2px solid ${sec.c}25`:`1px solid ${bd}`,marginBottom:12,overflow:"hidden"}}>
          <div style={{padding:"13px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${bd}`,background:sec.pri?sec.c+"05":"transparent"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <div style={{width:10,height:10,borderRadius:3,background:sec.c}}/><span style={{fontWeight:600,fontSize:15}}>{sec.s}</span>
              {sec.pri&&<span style={{fontSize:10,fontWeight:700,letterSpacing:1,color:sec.c,background:sec.c+"12",padding:"2px 7px",borderRadius:4}}>FOCUS</span>}
              <span style={{fontSize:11,color:t2}}>{sec.tag}</span>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:12,fontFamily:M,color:t2}}>{sH}/{sT}h</span>
              <div style={{width:50,height:4,background:"#EDEBE8",borderRadius:100,overflow:"hidden"}}><div style={{width:`${sP}%`,height:"100%",background:sec.c,borderRadius:100}}/></div>
            </div>
          </div>
          {sec.ts.map((t,ti)=>{const pct=t.t?Math.min(100,Math.round(t.h/t.t*100)):0;return<div key={ti} style={{display:"flex",alignItems:"center",padding:"10px 18px",borderBottom:ti<sec.ts.length-1?`1px solid ${bd}`:"none",gap:10}}>
            <p style={{margin:0,fontSize:13,flex:1,color:t2}}>{t.n}</p>
            <div style={{width:50,height:4,background:"#EDEBE8",borderRadius:100,overflow:"hidden"}}><div style={{width:`${pct}%`,height:"100%",background:sec.c,borderRadius:100}}/></div>
            <span style={{fontFamily:M,fontSize:12,color:t2,width:48,textAlign:"right"}}>{t.h}/{t.t}h</span>
            <div style={{display:"flex",gap:3}}><Bt l="−" o={()=>addH(si,ti,-1)}/><Bt l="+" o={()=>addH(si,ti,1)}/></div>
          </div>})}
        </div>})}
      </div>}

      {/* ═══ RESOURCES ═══ */}
      {tab==="resources"&&<div>
        <Hd t="Resource Map" s="Organized by study phase"/>
        {RES.map((cat,ci)=><div key={ci} style={{marginBottom:18}}>
          <p style={{margin:"0 0 8px",fontSize:16,fontWeight:600}}>{cat.cat}</p>
          <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,overflow:"hidden"}}>
            {cat.items.map((r,ri)=><div key={ri} style={{padding:"14px 18px",borderBottom:ri<cat.items.length-1?`1px solid ${bd}`:"none"}}>
              <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3}}>
                <span style={{fontSize:15,fontWeight:600}}>{r.n}</span>
                <span style={{fontSize:10,fontWeight:700,letterSpacing:1,color:r.p==="Essential"?"#E03131":r.p==="Recommended"?"#D9480F":"#0CA678",background:(r.p==="Essential"?"#E03131":r.p==="Recommended"?"#D9480F":"#0CA678")+"10",padding:"2px 7px",borderRadius:4}}>{r.p}</span>
              </div>
              <p style={{margin:"0 0 5px",fontSize:12,color:t2}}>{r.u}</p>
              <div style={{display:"flex",gap:4}}>{r.s.map((s,si)=><Tg key={si} t={s} c={scC[s==="C/P"?"cp":s==="CARS"?"cars":s==="B/B"?"bb":s==="P/S"?"ps":undefined]}/>)}</div>
            </div>)}
          </div>
        </div>)}
      </div>}

      {/* ═══ INSIGHTS ═══ */}
      {tab==="insights"&&<div>
        <Hd t="Practice Test Insights" s="Enter all 4 section scores (118–132) per FL"/>
        <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:16,marginBottom:18}}>
          <div style={{display:"grid",gridTemplateColumns:"auto repeat(4,1fr) auto",gap:"5px 8px",alignItems:"center"}}>
            <div/>
            {["C/P","CARS","B/B","P/S"].map(s=><p key={s} style={{margin:0,fontSize:11,textTransform:"uppercase",letterSpacing:0.8,color:scC[s==="C/P"?"cp":s==="CARS"?"cars":s==="B/B"?"bb":"ps"],textAlign:"center",fontWeight:600}}>{s}</p>)}<div style={{textAlign:"center",fontSize:11,color:t2,fontWeight:600}}>Total</div>
            {fls.map((f,fi)=><React.Fragment key={fi}>
              <p style={{margin:0,fontSize:12,fontWeight:500,whiteSpace:"nowrap",paddingRight:5}}>{f.name}</p>
              {["cp","cars","bb","ps"].map(sec=><input key={sec} type="number" min="118" max="132" placeholder="—" value={f[sec]} onChange={e=>updFL(fi,sec,e.target.value)}
                style={{width:"100%",textAlign:"center",border:`1px solid ${bd}`,borderRadius:6,padding:"7px 2px",fontSize:15,fontFamily:M,fontWeight:600,background:f[sec]?scC[sec]+"10":bg,color:scC[sec],outline:"none",boxSizing:"border-box"}}/>)}
              <p style={{margin:0,fontSize:14,fontFamily:M,fontWeight:600,color:flsT[fi].total?tx:t2,textAlign:"center"}}>{flsT[fi].total||"—"}</p>
            </React.Fragment>)}
          </div>
        </div>

        {done.length>0?<div>
          {/* Score Trend */}
          <Hd t="Score Trend" s={`${done.length} FL${done.length>1?"s":""} completed`}/>
          <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:18,marginBottom:18}}>
            <div style={{display:"flex",justifyContent:"space-around",alignItems:"flex-end",height:140,paddingBottom:6}}>
              {flsT.map((f,i)=>{if(!f.total)return<div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}><div style={{width:22,height:3,background:"#EDEBE8",borderRadius:2}}/><p style={{margin:0,fontSize:9,color:t2}}>—</p></div>;
                const pct=Math.max(5,Math.min(100,(f.total-472)/(528-472)*100));
                return<div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                  <p style={{margin:0,fontFamily:M,fontSize:13,fontWeight:600}}>{f.total}</p>
                  <div style={{width:24,height:`${pct}%`,background:`linear-gradient(to top,${ac},${ac}88)`,borderRadius:4}}/>
                  <p style={{margin:0,fontSize:10,color:t2,textAlign:"center"}}>{f.name.replace("AAMC ","")}</p>
                </div>})}
            </div>
          </div>

          {avgs&&<>
            <Hd t="Section Averages"/>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:18}}>
              {Object.entries(avgs).map(([k,v])=>{const isW=weakK&&weakK[0]===k;return<div key={k} style={{background:cd,borderRadius:10,border:isW?`2px solid #E03131`:`1px solid ${bd}`,padding:"14px 8px",textAlign:"center",position:"relative"}}>
                {isW&&<div style={{position:"absolute",top:5,right:5,fontSize:9,fontWeight:700,color:"#E03131"}}>FOCUS</div>}
                <p style={{margin:0,fontSize:26,fontFamily:M,fontWeight:600,color:scC[k]}}>{v}</p>
                <p style={{margin:"2px 0 0",fontSize:11,color:t2}}>{scN[k]}</p>
              </div>})}
            </div>

            <Hd t="Study Recommendations"/>
            <div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,overflow:"hidden"}}>
              {weakK&&<div style={{padding:"14px 18px",borderBottom:`1px solid ${bd}`}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><span style={{fontSize:16}}>🎯</span><span style={{fontWeight:600,fontSize:14}}>Priority: {scN[weakK[0]]}</span><Tg t={`avg ${weakK[1]}`} c="#E03131"/></div>
                <p style={{margin:0,fontSize:12,color:t2}}>
                  {weakK[0]==="ps"?"Expected — P/S is new content. Keep Anki daily + review P/S Section Bank wrong answers. Focus on confusing FC7/FC8 terms."
                  :weakK[0]==="cars"?"CARS improves with daily practice. Focus on 10 min/passage timing, main idea annotation, and reviewing reasoning behind wrong answers."
                  :weakK[0]==="cp"?"Review equations (4A–4E), unit conversions, and Orgo mechanisms (5C–5D). Focus on passage reasoning, not just content recall."
                  :"Review organ systems (3A–3B) and metabolism (1D). Focus on experimental reasoning in passages and amino acid properties (1A)."}
                </p>
              </div>}
              {done.length>=2&&<div style={{padding:"14px 18px",borderBottom:`1px solid ${bd}`}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><span style={{fontSize:16}}>📈</span><span style={{fontWeight:600,fontSize:14}}>Trend</span></div>
                <p style={{margin:0,fontSize:12,color:t2}}>
                  {done[done.length-1].total>done[0].total?`+${done[done.length-1].total-done[0].total} points since first FL. Momentum is good.`
                  :"Score plateauing or dipped. Shift strategy: focus on error categorization (content gap vs reasoning vs timing) rather than more questions."}
                </p>
              </div>}
              <div style={{padding:"14px 18px"}}>
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><span style={{fontSize:16}}>⏱️</span><span style={{fontWeight:600,fontSize:14}}>{dtM} days remaining</span></div>
                <p style={{margin:0,fontSize:12,color:t2}}>
                  {dtM>30?"Still in content phase. Build knowledge before worrying about scores."
                  :dtM>14?"Shift fully to AAMC materials. Every question from here should be AAMC."
                  :"Final stretch. Review error journal + light Anki. Trust your preparation."}
                </p>
              </div>
            </div>
          </>}
        </div>
        :<div style={{background:cd,borderRadius:12,border:`1px solid ${bd}`,padding:"32px 24px",textAlign:"center"}}>
          <p style={{margin:0,fontSize:32}}>📊</p>
          <p style={{margin:"8px 0 3px",fontWeight:600,fontSize:16}}>No data yet</p>
          <p style={{margin:0,fontSize:13,color:t2}}>Enter all 4 section scores for any FL to unlock analytics, trends, and recommendations.</p>
        </div>}
      </div>}

      {/* ═══ TIMELINE ═══ */}
      {tab==="timeline"&&<div>
        <Hd t="Timeline" s="Apr 16 – Aug 22"/>
        <div style={{position:"relative",paddingLeft:28}}>
          <div style={{position:"absolute",left:10,top:4,bottom:4,width:3,background:bd,borderRadius:2}}/>
          {PHASES.map((p,i)=>{const now=T>=p.s&&T<=p.f,past=T>p.f,dur=dB(p.s,p.f);return<div key={p.id} style={{position:"relative",paddingBottom:i<PHASES.length-1?14:0,opacity:past?0.4:1}}>
            <div style={{position:"absolute",left:-22,top:7,width:13,height:13,borderRadius:"50%",background:now?p.c:past?"#CCC":cd,border:`2px solid ${now?p.c:past?"#CCC":bd}`,zIndex:1}}/>
            <div style={{background:cd,borderRadius:10,border:now?`2px solid ${p.c}`:`1px solid ${bd}`,padding:"14px 18px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div><span style={{fontSize:18,marginRight:6}}>{p.e}</span><span style={{fontWeight:600,fontSize:15}}>{p.l}</span></div>
                <span style={{fontSize:11,fontFamily:M,color:t2,whiteSpace:"nowrap"}}>{dur===0?fm(p.s):`${fm(p.s)}–${fm(p.f)}`}</span>
              </div>
              <p style={{margin:"4px 0 0",fontSize:13,color:t2}}>{p.d}{dur>0&&` · ${dur}d`}</p>
              <div style={{marginTop:8,height:4,background:"#EDEBE8",borderRadius:100,overflow:"hidden"}}><div style={{width:now?`${Math.round(dB(p.s,T)/dur*100)}%`:past?"100%":"0%",height:"100%",background:p.c,borderRadius:100}}/></div>
            </div>
          </div>})}
        </div>
      </div>}

      </div>
      <style>{`@keyframes pulse{0%,100%{transform:scale(1);opacity:.2}50%{transform:scale(1.8);opacity:0}}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}input[type=number]{-moz-appearance:textfield}textarea:focus,input:focus{border-color:#5B5FC7!important}`}</style>
    </div>
  );
}