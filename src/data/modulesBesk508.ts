import type { ModuleData } from '../types/curriculum.ts';

const BESK508_VTUGO_URL =
  'https://vtugo.in/notes/ece/5th-sem/environmental-studies-besk508';
const BESK508_PDF_URL =
  'https://drive.google.com/uc?export=download&id=1Q3nq76sc4r2CH46Em__Sf4vlGYUIUUPe';

export const MODULES_BESK508: ModuleData[] = [
  {
    id: 'BESK508-M1',
    subjectCode: 'BESK508',
    moduleNumber: 1,
    unitLabel: 'Module',
    title: 'Ecosystem and Sustainability (Ecosystems & 17 UN SDGs)',
    introduction:
      'Module 1 covers the structure and functional energy/nutrient flows of terrestrial and aquatic ecosystems (Forest, Desert, Wetlands, River, Oceanic, and Lake), alongside the history, targets, implementation, and capacity development of the 17 Sustainable Development Goals (SDGs).',
    vtugoUrl: BESK508_VTUGO_URL,
    sourcePdfUrl: BESK508_PDF_URL,
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BESK508)',
    topics: [
      {
        id: 'besk508-m1-t1',
        number: '1.1',
        title: 'Ecosystems: Structure, Function & Major Biomes',
        summary: 'Biotic/abiotic components, trophic food chains, and Forest, Desert, Wetland, River, Oceanic & Lake ecosystems.',
        explanation: [
          'An ecosystem is a self-regulating functional unit of nature combining biotic communities (Producers/autotrophs, Consumers/heterotrophs, and Decomposers/saprotrophs) with abiotic physical factors (solar radiation, moisture, minerals, pH). Energy flows unidirectionally following Lindeman’s 10% trophic transfer rule, while carbon, nitrogen, and phosphorus recycle biogeochemically.',
          'Terrestrial ecosystems include Forest ecosystems (high biodiversity, stratified canopy regulating carbon sinks and watershed retention) and Desert ecosystems (<250 mm annual rainfall, xerophytic flora, extreme diurnal temperature swings).',
          'Aquatic ecosystems encompass Lentic systems (lakes, ponds with thermal stratification), Lotic systems (flowing rivers, streams), Wetlands (marshes/mangroves acting as natural bio-filters and flood buffers), and Marine/Oceanic ecosystems (covering 71% of Earth, driven by phytoplankton primary productivity).'
        ],
        definitions: [
          { term: '10% Ecological Law', definition: 'Only ~10% of stored chemical energy transfers from one trophic level to the next; ~90% dissipates as metabolic heat.' },
          { term: 'Wetlands', definition: 'Ecotone habitats seasonally or permanently saturated with water, crucial for groundwater recharge and heavy-metal phytoremediation.' }
        ],
        terminology: ['Autotrophs & Heterotrophs', 'Trophic Pyramids', 'Lentic vs. Lotic', 'Mangrove Wetlands', 'Biogeochemical Cycles'],
        applications: ['Environmental Impact Assessment (EIA) baseline surveys for electronics fabrication parks.'],
        examTips: ['Always draw the upright Pyramid of Energy vs. potentially inverted Pyramid of Biomass (oceanic phytoplankton).']
      },
      {
        id: 'besk508-m1-t2',
        number: '1.2',
        title: 'Sustainability & The 17 UN Sustainable Development Goals (SDGs)',
        summary: 'Brundtland definition, 2030 Agenda, 17 SDGs, 169 targets, and capacity development for engineers.',
        explanation: [
          'The 1987 Brundtland Report defined Sustainable Development as meeting present needs without compromising future generations’ ability to meet theirs, resting on Environmental, Social, and Economic pillars.',
          'Adopted by all UN member states in 2015 as the 2030 Agenda, the 17 SDGs span poverty eradication (SDG 1–2), clean water & sanitation (SDG 6), affordable clean energy (SDG 7), industry, innovation & infrastructure (SDG 9), responsible consumption/production (SDG 12), climate action (SDG 13), and life below water/on land (SDG 14–15).'
        ],
        definitions: [
          { term: 'Capacity Development', definition: 'Strengthening institutional, technical, and human skills so communities and industries sustain SDG targets independently.' }
        ],
        terminology: ['Brundtland Commission', 'Agenda 2030', '17 SDGs & 169 Targets', 'Circular Economy'],
        applications: ['Aligning green semiconductor packaging and energy-efficient IoT grids with SDG 7, SDG 9, and SDG 12.'],
        examTips: ['Memorize key engineering-linked SDGs: SDG 6 (Water), SDG 7 (Clean Energy), SDG 9 (Infrastructure), SDG 12 (Responsible Production), SDG 13 (Climate).']
      }
    ],
    diagrams: [
      {
        id: 'besk508-m1-d1',
        topicId: 'besk508-m1-t1',
        title: 'Ecosystem Trophic Energy Flow & Sustainability Triad',
        type: 'System Architecture',
        caption: 'Unidirectional 10% trophic energy pyramid paired with the three overlapping pillars of SDG sustainability.',
        labels: ['Producers', 'Primary Consumers', 'Decomposers', 'People', 'Planet', 'Prosperity'],
        kind: 'svg',
        diagramKey: 'besk508-ecosystem-sdg',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BESK508 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'besk508-m1-f1',
        name: 'Lindeman Trophic Energy Transfer',
        latex: 'E_n = E_1 \\cdot (0.10)^{n-1}',
        plainText: 'E_n = E_1 * (0.10)^(n - 1)',
        variables: [
          { symbol: 'E_1', meaning: 'Net primary producer energy (kcal/m^2/yr)' },
          { symbol: 'n', meaning: 'Trophic level index (1, 2, 3...)' }
        ],
        explanation: 'Explains why food chains rarely exceed 4–5 trophic levels.',
        application: 'Ecological carrying-capacity estimation.'
      }
    ],
    importantPoints: [
      'Energy flow in ecosystems is strictly unidirectional and non-cyclic; nutrient flow is cyclic.',
      'The 17 UN SDGs replaced the Millennium Development Goals (MDGs) in 2015 with a 2030 target horizon.'
    ],
    examQuestions: [
      { id: 'besk508-m1-q1', marks: 2, type: 'Short Answer', question: 'Differentiate between Lentic and Lotic aquatic ecosystems.', answerOutline: ['Lentic: standing water (lakes, ponds). Lotic: flowing water (rivers, streams).'] },
      { id: 'besk508-m1-q2', marks: 5, type: 'Short Answer', question: 'Explain the structure and ecological significance of Wetland ecosystems.', answerOutline: ['Flood control, silt trapping, bioremediation of nitrates/heavy metals, migratory biodiversity.'] },
      { id: 'besk508-m1-q3', marks: 10, type: 'Long Essay', question: 'Discuss the 17 Sustainable Development Goals (SDGs), their targets, implementation mechanisms, and role of engineering capacity development.', answerOutline: ['Brundtland definition, key SDGs (6, 7, 9, 11, 12, 13), indicators, and capacity building.'] }
    ],
    mcqs: [
      { id: 'besk508-m1-mcq1', question: 'Which ecological pyramid is ALWAYS upright across all ecosystems?', options: ['Pyramid of Numbers', 'Pyramid of Biomass', 'Pyramid of Energy', 'Pyramid of Species'], correctIndex: 2, explanation: 'Due to the Second Law of Thermodynamics, usable energy strictly decreases at higher trophic levels.' },
      { id: 'besk508-m1-mcq2', question: 'How many Sustainable Development Goals (SDGs) were adopted in the UN 2030 Agenda?', options: ['8', '12', '17', '25'], correctIndex: 2, explanation: 'The UN 2030 Agenda comprises 17 SDGs and 169 targets.' },
      { id: 'besk508-m1-mcq3', question: 'Which SDG specifically targets Affordable and Clean Energy?', options: ['SDG 3', 'SDG 7', 'SDG 11', 'SDG 15'], correctIndex: 1, explanation: 'SDG 7 is Affordable and Clean Energy.' },
      { id: 'besk508-m1-mcq4', question: 'Flowing freshwater habitats such as rivers and streams are classified as:', options: ['Lentic ecosystems', 'Lotic ecosystems', 'Pelagic deserts', 'Abyssal zones'], correctIndex: 1, explanation: 'Lotic refers to continuously flowing continental waters.' }
    ],
    resources: [
      { id: 'besk508-m1-r1', title: 'VTUGO BESK508 Page (Environmental Studies)', kind: 'External Link', description: 'Official VTUGO subject syllabus and reference portal.', url: BESK508_VTUGO_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m1-r2', title: 'BESK508 Complete Notes PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Direct PDF download linked from VTUGO 5th Sem ECE portal.', url: BESK508_PDF_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m1-r3', title: 'Printable Module 1 Study Handout', kind: 'Authorized PDF', description: 'Ecosystems & 17 UN SDGs summary.', url: '/api/subjects/BESK508/modules/1/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BESK508-M2',
    subjectCode: 'BESK508',
    moduleNumber: 2,
    unitLabel: 'Module',
    title: 'Natural Resource Management & Advances in Energy Systems',
    introduction:
      'Module 2 evaluates advanced clean energy systems—Hydrogen fuel cells, Solar PV/Thermal, OTEC, Tidal, and Wind power (merits, demerits, global status, and applications)—alongside Disaster Management, Sustainable Mining case studies, and Carbon Trading.',
    vtugoUrl: BESK508_VTUGO_URL,
    sourcePdfUrl: BESK508_PDF_URL,
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BESK508)',
    topics: [
      {
        id: 'besk508-m2-t1',
        number: '2.1',
        title: 'Advances in Clean Energy Systems: Hydrogen, Solar, OTEC, Tidal & Wind',
        summary: 'Working principles, merits, demerits, and deployment status of five major renewable energy pathways.',
        explanation: [
          'Solar Energy harnesses photovoltaic (PV) silicon/perovskite cells or Concentrated Solar Power (CSP) mirrors. Merits include abundant availability and falling LCOE; demerits include intermittency and land/storage requirements.',
          'Wind Energy converts kinetic energy via Betz-limit-bounded turbines (max theoretical efficiency 59.3%). Green Hydrogen (H2 generated by renewable electrolysis) powers PEM fuel cells yielding only water exhaust, ideal for heavy transport and steel decarbonization.',
          'Ocean Thermal Energy Conversion (OTEC) exploits >= 20°C temperature gradients between warm surface seawater and deep cold ocean water. Tidal Energy utilizes lunar-driven coastal tidal barrages or underwater kinetic turbines with highly predictable multi-decade schedules.'
        ],
        definitions: [
          { term: 'OTEC (Ocean Thermal Energy Conversion)', definition: 'Heat engine generating baseload electricity from the thermal gradient between warm tropical surface water and cold deep seawater (~1000 m).' },
          { term: 'Green Hydrogen', definition: 'Hydrogen produced via water electrolysis powered exclusively by renewable electricity with zero direct CO2 emissions.' }
        ],
        terminology: ['Solar PV / CSP', 'PEM Fuel Cell', 'OTEC', 'Tidal Barrage', 'Betz Limit (59.3%)'],
        applications: ['Off-grid solar-hydrogen telecom tower microgrids and offshore wind farms.'],
        examTips: ['Present Solar, Wind, Hydrogen, OTEC, and Tidal in a clean 5-row comparison table (Principle | Merits | Demerits | Application).']
      },
      {
        id: 'besk508-m2-t2',
        number: '2.2',
        title: 'Disaster Management, Sustainable Mining & Carbon Trading',
        summary: 'Mitigation/preparedness cycles, ecological mining reclamation, and Cap-and-Trade carbon credits.',
        explanation: [
          'Disaster Management follows a four-phase continuum: Mitigation & Prevention, Preparedness (early warning telemetry), Response (emergency rescue), and Recovery/Rehabilitation.',
          'Sustainable Mining minimizes acid mine drainage, tailings contamination, and topsoil loss through progressive backfilling, phytoremediation, and water recycling (e.g., Bellary/Kudremukh restoration case studies).',
          'Carbon Trading creates market incentives for emissions reduction under Cap-and-Trade systems: one Carbon Credit (CER) equals 1 metric ton of CO2-equivalent prevented or sequestered, tradable between low-emission innovators and high-emission facilities.'
        ],
        definitions: [
          { term: 'Carbon Credit', definition: 'Tradable permit representing reduction or removal of 1 metric ton of CO2-equivalent greenhouse gas.' }
        ],
        terminology: ['Disaster Cycle', 'Tailings Remediation', 'Cap-and-Trade', '1 CER = 1 Ton CO2e'],
        applications: ['Corporate net-zero accounting and automated landslide/flood telemetry sensor networks.'],
        examTips: ['State clearly: 1 Carbon Credit = 1 metric ton of CO2 equivalent.']
      }
    ],
    diagrams: [
      {
        id: 'besk508-m2-d1',
        topicId: 'besk508-m2-t1',
        title: 'Clean Energy Pathways & Carbon Credit Cap-and-Trade Flow',
        type: 'System Architecture',
        caption: 'Solar/Wind/Hydro electrolysis for Green Hydrogen alongside Closed-Cycle OTEC heat-exchanger loop.',
        labels: ['Solar PV / Wind', 'Electrolyzer', 'H2 Fuel Cell', 'Warm Surface 26°C', 'Cold Deep 5°C', '1 Ton CO2e Credit'],
        kind: 'svg',
        diagramKey: 'besk508-energy-carbon',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BESK508 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'besk508-m2-f1',
        name: 'Wind Turbine Available Power (Betz Limit)',
        latex: 'P_{\\text{max}} = \\frac{16}{27} \\cdot \\frac{1}{2} \\rho A v^3 \\approx 0.593 \\cdot \\frac{1}{2} \\rho A v^3',
        plainText: 'P_max = 0.593 * 0.5 * rho * A * v^3',
        variables: [
          { symbol: '\\rho', meaning: 'Air density (~1.225 kg/m^3)' },
          { symbol: 'A', meaning: 'Rotor swept area pi*r^2' },
          { symbol: 'v', meaning: 'Wind speed (m/s)' }
        ],
        explanation: 'Wind power scales with the CUBE of wind velocity and never exceeds Betz’s 59.3% efficiency limit.',
        application: 'Sizing wind micro-turbines.'
      }
    ],
    importantPoints: [
      'Tidal power is astronomically predictable years in advance unlike stochastic wind/solar.',
      'Carbon trading caps aggregate emissions while rewarding cleaner technological upgrades.'
    ],
    examQuestions: [
      { id: 'besk508-m2-q1', marks: 2, type: 'Short Answer', question: 'What is a Carbon Credit?', answerOutline: ['A tradable certificate permitting emission of 1 metric ton of CO2 or equivalent greenhouse gas.'] },
      { id: 'besk508-m2-q2', marks: 5, type: 'Short Answer', question: 'Explain the working principle, merits, and limitations of OTEC.', answerOutline: ['Uses 20°C+ surface-to-deep thermal gradient to vaporize ammonia/working fluid; continuous baseload vs. high offshore capital cost.'] },
      { id: 'besk508-m2-q3', marks: 10, type: 'Long Essay', question: 'Compare Hydrogen, Solar, Wind, and Tidal energy systems and explain Sustainable Mining case studies.', answerOutline: ['Principle, merits, demerits, global status, plus mining rehabilitation practices.'] }
    ],
    mcqs: [
      { id: 'besk508-m2-mcq1', question: 'One Carbon Credit corresponds to reducing how much CO2 equivalent?', options: ['1 kg', '100 kg', '1 metric ton (1,000 kg)', '100 metric tons'], correctIndex: 2, explanation: 'By international Kyoto/UNFCCC standard, 1 credit = 1 metric ton CO2e.' },
      { id: 'besk508-m2-mcq2', question: 'The maximum theoretical efficiency of any horizontal-axis wind turbine (Betz limit) is:', options: ['25.0%', '59.3%', '85.0%', '100%'], correctIndex: 1, explanation: '16/27 = 59.26% is the Betz kinetic extraction limit.' },
      { id: 'besk508-m2-mcq3', question: 'OTEC plants require a minimum ocean thermal gradient between surface and 1,000 m depth of roughly:', options: ['2°C', '5°C', '20°C', '80°C'], correctIndex: 2, explanation: 'A 20°C thermal difference makes Rankine/closed-cycle OTEC thermodynamically viable.' },
      { id: 'besk508-m2-mcq4', question: 'Which renewable resource has the highest long-term scheduling predictability?', options: ['Wind', 'Solar PV', 'Tidal energy', 'Run-of-river rain'], correctIndex: 2, explanation: 'Tidal cycles follow deterministic lunar-solar orbital mechanics.' }
    ],
    resources: [
      { id: 'besk508-m2-r1', title: 'VTUGO BESK508 Page (Environmental Studies)', kind: 'External Link', description: 'Official VTUGO subject syllabus and reference portal.', url: BESK508_VTUGO_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m2-r2', title: 'BESK508 Complete Notes PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Direct PDF download linked from VTUGO 5th Sem ECE portal.', url: BESK508_PDF_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m2-r3', title: 'Printable Module 2 Energy & Resources Handout', kind: 'Authorized PDF', description: 'Energy systems, disaster management & carbon trading.', url: '/api/subjects/BESK508/modules/2/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BESK508-M3',
    subjectCode: 'BESK508',
    moduleNumber: 3,
    unitLabel: 'Module',
    title: 'Environmental Pollution & Solid / Hazardous / E-Waste Management',
    introduction:
      'Module 3 investigates sources, health/ecological impacts, and preventive/corrective technologies for Water, Noise, Soil, and Air pollution, plus modern handling of Bio-medical, Municipal Solid, Hazardous, Industrial Sludge, and Electronic Waste (E-Waste).',
    vtugoUrl: BESK508_VTUGO_URL,
    sourcePdfUrl: BESK508_PDF_URL,
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BESK508)',
    topics: [
      {
        id: 'besk508-m3-t1',
        number: '3.1',
        title: 'Air, Water, Soil & Noise Pollution: Sources, Impacts & Control',
        summary: 'PM2.5/NOx/SOx scrubbers, BOD/COD eutrophication, decibel noise limits, and soil remediation.',
        explanation: [
          'Air Pollution stems from primary pollutants (SO2, NOx, CO, PM2.5/PM10) and secondary photochemical smog/ground-level ozone. Control devices include Electrostatic Precipitators (ESPs), Cyclone Separators, Baghouse Filters, and Catalytic Converters.',
          'Water Pollution (Surface & Groundwater) arises from sewage (high BOD/COD causing algal blooms and dissolved-oxygen depletion), industrial heavy metals (Pb, Hg, Cr), and agricultural nitrate runoff. Wastewater treatment proceeds through Primary screening, Secondary biological activated sludge, and Tertiary UV/membrane polishing.',
          'Noise Pollution (>85 dB(A) sustained causes NIHL; CPCB residential limits 55 dB day / 45 dB night) and Soil Pollution (pesticides, leachate, heavy-metal industrial tailings) require acoustic barriers and bioremediation.'
        ],
        definitions: [
          { term: 'BOD (Biochemical Oxygen Demand)', definition: 'Dissolved oxygen consumed by aerobic microbes decomposing organic matter over 5 days at 20°C (mg/L).' },
          { term: 'Eutrophication', definition: 'Excessive nutrient enrichment (N, P) triggering algal blooms that suffocate aquatic fish populations.' }
        ],
        terminology: ['BOD vs. COD', 'Electrostatic Precipitator', 'CPCB Noise dB(A)', 'Eutrophication', 'Leachate'],
        applications: ['Cleanroom fab exhaust scrubbing and wastewater zero-liquid-discharge (ZLD) recycling.'],
        examTips: ['Always cite CPCB ambient noise limits (Industrial 75/70 dB, Commercial 65/55, Residential 55/45, Silence Zone 50/40 dB day/night).']
      },
      {
        id: 'besk508-m3-t2',
        number: '3.2',
        title: 'Waste Management: Solid, Bio-Medical, Hazardous, Sludge & E-Waste',
        summary: '3R hierarchy, color-coded bio-medical waste segregation, secure hazardous landfills, and urban mining of E-waste.',
        explanation: [
          'Integrated Solid Waste Management follows Reduce -> Reuse -> Recycle -> Energy Recovery (composting, biomethanation, waste-to-energy) -> Sanitary Landfill.',
          'Bio-Medical Waste requires strict color-coded segregation at source: Yellow (infectious/anatomical for incineration), Red (contaminated recyclable plastics for autoclaving), White (translucent puncture-proof sharps), and Blue (glassware).',
          'Electronic Waste (E-Waste—PCBs, CRTs, Li-ion batteries) contains toxic Pb, Cd, Hg, and brominated flame retardants alongside valuable Au, Cu, and Pd. Extended Producer Responsibility (EPR) mandates certified dismantling and hydrometallurgical recovery rather than acid open burning.'
        ],
        definitions: [
          { term: 'E-Waste & EPR', definition: 'Discarded electrical/electronic equipment governed by Extended Producer Responsibility requiring OEM collection and authorized recycling.' }
        ],
        terminology: ['Color-Coded Biomedical Bins', 'Sanitary Landfill', 'E-Waste Recovery', 'EPR', 'Industrial Sludge'],
        applications: ['RoHS lead-free solder adoption and PCB precious-metal urban mining.'],
        examTips: ['Draw a neat 4-box diagram of Bio-Medical Waste color bags (Yellow, Red, White, Blue)—high scoring in VTU exams.']
      }
    ],
    diagrams: [
      {
        id: 'besk508-m3-d1',
        topicId: 'besk508-m3-t2',
        title: 'Pollution Control Chain & Integrated E-Waste / Bio-Medical Segregation',
        type: 'Flowchart & Tree',
        caption: 'Wastewater Primary-Secondary-Tertiary treatment train paired with color-coded Bio-Medical & EPR E-Waste recycling.',
        labels: ['ESP / Scrubber', 'Primary + Activated Sludge', 'Yellow / Red / White / Blue', 'E-Waste EPR Recovery'],
        kind: 'svg',
        diagramKey: 'besk508-pollution-waste',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BESK508 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'besk508-m3-f1',
        name: 'Combined Sound Pressure Level (Decibels)',
        latex: 'L_{\\text{total}} = 10\\log_{10}\\left(\\sum_{i=1}^{n} 10^{L_i / 10}\\right)\\;\\text{dB}',
        plainText: 'L_total = 10 * log10( sum( 10^(Li / 10) ) ) dB',
        variables: [{ symbol: 'L_i', meaning: 'Sound pressure level of i-th noise source (dB)' }],
        explanation: 'Two identical 60 dB noise sources combine logarithmically to 63 dB, not 120 dB.',
        application: 'Industrial acoustic impact calculations.'
      }
    ],
    importantPoints: [
      'COD is always greater than or equal to BOD because chemical oxidation breaks down both biodegradable and non-biodegradable organics.',
      'Open burning of PCBs releases carcinogenic dioxins and furans.'
    ],
    examQuestions: [
      { id: 'besk508-m3-q1', marks: 2, type: 'Short Answer', question: 'Why is COD generally higher than BOD for industrial wastewater?', answerOutline: ['COD oxidizes both biodegradable and non-biodegradable organic matter chemically, whereas BOD measures only biologically degradable organics.'] },
      { id: 'besk508-m3-q2', marks: 5, type: 'Short Answer', question: 'List the color-coded categories for Bio-Medical Waste segregation.', answerOutline: ['Yellow (infectious/anatomical), Red (recyclable plastics), White (sharps), Blue (glassware).'] },
      { id: 'besk508-m3-q3', marks: 10, type: 'Long Essay', question: 'Explain sources, health impacts, and control measures of E-Waste and Air Pollution with relevant environmental acts.', answerOutline: ['Toxic heavy metals in E-waste + EPR recycling; ESP/scrubbers/catalytic converters + Air Act 1981.'] }
    ],
    mcqs: [
      { id: 'besk508-m3-mcq1', question: 'Which bio-medical waste container is designated for metallic sharps like needles and scalpels?', options: ['Yellow bag', 'Red bag', 'White puncture-proof container', 'Black bin'], correctIndex: 2, explanation: 'White translucent puncture-proof containers store sharps safely.' },
      { id: 'besk508-m3-mcq2', question: 'Excessive nitrate and phosphate runoff into lakes primarily triggers:', options: ['Ozone formation', 'Eutrophication', 'Acid rain', 'Radioactive decay'], correctIndex: 1, explanation: 'Nutrient overload drives algal blooms and oxygen depletion (eutrophication).' },
      { id: 'besk508-m3-mcq3', question: 'Two equal independent machines each emit 70 dB noise. Their combined sound level is:', options: ['140 dB', '73 dB', '76 dB', '70 dB'], correctIndex: 1, explanation: 'Doubling acoustic power adds 10*log10(2) = 3.01 dB -> 73 dB.' },
      { id: 'besk508-m3-mcq4', question: 'Which toxic element is historically prevalent in leaded PCB solders and CRT monitor glass?', options: ['Silicon', 'Lead (Pb)', 'Neon', 'Argon'], correctIndex: 1, explanation: 'Legacy Sn-Pb solder and CRT funnel glass contain hazardous Lead.' }
    ],
    resources: [
      { id: 'besk508-m3-r1', title: 'VTUGO BESK508 Page (Environmental Studies)', kind: 'External Link', description: 'Official VTUGO subject syllabus and reference portal.', url: BESK508_VTUGO_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m3-r2', title: 'BESK508 Complete Notes PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Direct PDF download linked from VTUGO 5th Sem ECE portal.', url: BESK508_PDF_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m3-r3', title: 'Printable Module 3 Pollution & Waste Handout', kind: 'Authorized PDF', description: 'Air/water/soil/noise control & E-waste management.', url: '/api/subjects/BESK508/modules/3/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BESK508-M4',
    subjectCode: 'BESK508',
    moduleNumber: 4,
    unitLabel: 'Module',
    title: 'Global Environmental Issues, Drinking Water Toxins & Toxicology',
    introduction:
      'Module 4 examines global environmental crises and policy responses: Groundwater depletion & artificial recharging, Climate Change, Acid Rain, Stratospheric Ozone Depletion, Radon & Fluoride contamination in drinking water, Resettlement & Rehabilitation, and Environmental Toxicology.',
    vtugoUrl: BESK508_VTUGO_URL,
    sourcePdfUrl: BESK508_PDF_URL,
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BESK508)',
    topics: [
      {
        id: 'besk508-m4-t1',
        number: '4.1',
        title: 'Climate Change, Acid Rain, Ozone Depletion & Groundwater Recharging',
        summary: 'Greenhouse radiative forcing, pH < 5.6 acid deposition, CFC ozone depletion (Montreal Protocol), and rainwater harvesting.',
        explanation: [
          'Climate Change results from anthropogenic Greenhouse Gases (CO2, CH4, N2O, SF6) trapping outgoing infrared radiation, driving sea-level rise and extreme weather events (addressed by UNFCCC Paris Agreement).',
          'Acid Rain occurs when industrial SO2 and NOx react with atmospheric moisture to form H2SO4 and HNO3 (precipitation pH < 5.6), corroding marble monuments (Taj Mahal) and acidifying soils/lakes.',
          'Stratospheric Ozone Depletion (measured in Dobson Units) was driven by CFC/Halon chlorine radicals catalyzing O3 destruction over Antarctica; the 1987 Montreal Protocol phased out CFCs successfully. Groundwater depletion is mitigated via rooftop rainwater harvesting, percolation tanks, and recharge wells.'
        ],
        definitions: [
          { term: 'Acid Rain Threshold', definition: 'Precipitation with pH below 5.6 (normal rainwater is weakly acidic at ~5.6 due to dissolved CO2).' },
          { term: 'Dobson Unit (DU)', definition: 'Unit measuring stratospheric ozone column thickness (normal ~300 DU; <220 DU defines an ozone hole).' }
        ],
        terminology: ['Greenhouse Effect', 'Acid Rain (pH < 5.6)', 'Montreal Protocol', 'Rainwater Harvesting', 'Paris Agreement'],
        applications: ['GIS watershed mapping and automated groundwater piezometer telemetry.'],
        examTips: ['Contrast the Kyoto/Paris Agreements (Climate/GHGs) vs. Montreal Protocol (Ozone/CFCs).']
      },
      {
        id: 'besk508-m4-t2',
        number: '4.2',
        title: 'Fluoride/Radon in Drinking Water, Rehabilitation & Toxicology',
        summary: 'Dental/skeletal fluorosis (>1.5 mg/L), indoor radon decay risk, project displacement ethics, and LD50 toxicology.',
        explanation: [
          'Geogenic Fluoride in drinking water prevents dental caries at 0.5–1.0 mg/L, but exceeding BIS permissible limit (1.5 mg/L) causes dental mottling and crippling skeletal fluorosis (treated via Nalgonda alum-lime defluoridation or activated alumina).',
          'Radon-222 (colorless radioactive noble gas from uranium-238 decay in granite aquifers/soil) accumulates in poorly ventilated basements and elevates lung cancer risk.',
          'Environmental Toxicology studies dose-response relationships (LD50 / LC50, bioaccumulation, biomagnification). Infrastructure development must provide fair Resettlement and Rehabilitation (R&R) preserving livelihoods and cultural continuity.'
        ],
        definitions: [
          { term: 'LD50 (Median Lethal Dose)', definition: 'Single toxin dose (mg/kg body weight) lethal to 50% of a test population.' },
          { term: 'Biomagnification', definition: 'Progressive concentration increase of persistent toxins (e.g., DDT, methylmercury) up successive trophic food-chain levels.' }
        ],
        terminology: ['Nalgonda Defluoridation', 'BIS Limit 1.5 mg/L', 'Radon-222', 'LD50', 'Resettlement & Rehabilitation'],
        applications: ['Real-time IoT water TDS/fluoride monitoring kiosks in rural Karnataka.'],
        examTips: ['Quote Fluoride safe limit (~1.0 mg/L desirable, 1.5 mg/L max) and Nalgonda technique for 5-mark answers.']
      }
    ],
    diagrams: [
      {
        id: 'besk508-m4-d1',
        topicId: 'besk508-m4-t1',
        title: 'Stratospheric Ozone Cycle, Acid Rain Chemistry & Groundwater Recharge',
        type: 'System Architecture',
        caption: 'SOx/NOx acid rain formation, CFC chlorine catalytic O3 cycle, and urban rooftop rainwater percolation well.',
        labels: ['SO2 + H2O -> H2SO4', 'Cl + O3 -> ClO + O2', 'Rooftop Filter', 'Aquifer Recharge'],
        kind: 'svg',
        diagramKey: 'besk508-global-issues',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BESK508 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'besk508-m4-f1',
        name: 'Bioconcentration Factor (BCF)',
        latex: '\\text{BCF} = \\frac{C_{\\text{organism}}}{C_{\\text{water}}}',
        plainText: 'BCF = C_organism / C_water',
        variables: [
          { symbol: 'C_{\\text{organism}}', meaning: 'Toxin concentration in aquatic tissue (mg/kg)' },
          { symbol: 'C_{\\text{water}}', meaning: 'Ambient water concentration (mg/L)' }
        ],
        explanation: 'Quantifies bioaccumulation potential of hydrophobic persistent pollutants.',
        application: 'Environmental toxicology risk assessment.'
      }
    ],
    importantPoints: [
      'Normal unpolluted rain has pH ~5.6; Acid Rain has pH < 5.6.',
      'Nalgonda technique uses Aluminum Sulfate (alum) + Lime for community-level fluoride removal.'
    ],
    examQuestions: [
      { id: 'besk508-m4-q1', marks: 2, type: 'Short Answer', question: 'What is the maximum permissible limit of Fluoride in drinking water as per BIS?', answerOutline: ['1.5 mg/L (1.0 mg/L desirable limit).'] },
      { id: 'besk508-m4-q2', marks: 5, type: 'Short Answer', question: 'Explain Acid Rain causes, chemical reactions, and ecological consequences.', answerOutline: ['SO2/NOx oxidation to H2SO4/HNO3; pH < 5.6; soil leaching, aquatic death, monument corrosion.'] },
      { id: 'besk508-m4-q3', marks: 10, type: 'Long Essay', question: 'Discuss Radon & Fluoride contamination in groundwater, Nalgonda defluoridation, and Resettlement & Rehabilitation challenges.', answerOutline: ['Health effects, mitigation methods, and equitable R&R policy principles.'] }
    ],
    mcqs: [
      { id: 'besk508-m4-mcq1', question: 'Which international treaty successfully phased out ozone-depleting CFCs?', options: ['Kyoto Protocol', 'Montreal Protocol', 'Basel Convention', 'Stockholm Declaration'], correctIndex: 1, explanation: 'The 1987 Montreal Protocol governs substances that deplete the ozone layer.' },
      { id: 'besk508-m4-mcq2', question: 'Rainwater is classified as Acid Rain when its pH falls below:', options: ['7.0', '5.6', '8.2', '6.5'], correctIndex: 1, explanation: 'Dissolved atmospheric CO2 gives clean rain pH ~5.6; lower values indicate acid rain.' },
      { id: 'besk508-m4-mcq3', question: 'Excess Fluoride (>1.5 mg/L) in drinking water primarily causes:', options: ['Minamata disease', 'Dental and Skeletal Fluorosis', 'Itai-Itai disease', 'Silicosis'], correctIndex: 1, explanation: 'Chronic high fluoride damages tooth enamel and bone density.' },
      { id: 'besk508-m4-mcq4', question: 'Which radioactive gas seeps from granitic rocks and groundwater into poorly ventilated basements?', options: ['Helium', 'Radon-222', 'Krypton', 'Neon'], correctIndex: 1, explanation: 'Radon-222 is a decay product of Uranium-238/Radium-226.' }
    ],
    resources: [
      { id: 'besk508-m4-r1', title: 'VTUGO BESK508 Page (Environmental Studies)', kind: 'External Link', description: 'Official VTUGO subject syllabus and reference portal.', url: BESK508_VTUGO_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m4-r2', title: 'BESK508 Complete Notes PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Direct PDF download linked from VTUGO 5th Sem ECE portal.', url: BESK508_PDF_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m4-r3', title: 'Printable Module 4 Global Issues Handout', kind: 'Authorized PDF', description: 'Climate change, acid rain, ozone & toxicology.', url: '/api/subjects/BESK508/modules/4/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BESK508-M5',
    subjectCode: 'BESK508',
    moduleNumber: 5,
    unitLabel: 'Module',
    title: 'Environmental Legislation & Indian Waste Management Rules',
    introduction:
      'Module 5 outlines India’s statutory environmental governance framework: the Water Act (1974), Air Act (1981), Environment Protection Act (EPA 1986), Solid Waste Management Rules (2016), E-Waste (Management) Rules (2022), and Bio-Medical Waste Management Rules (2016).',
    vtugoUrl: BESK508_VTUGO_URL,
    sourcePdfUrl: BESK508_PDF_URL,
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BESK508)',
    topics: [
      {
        id: 'besk508-m5-t1',
        number: '5.1',
        title: 'Water Act 1974, Air Act 1981 & Environment Protection Act 1986',
        summary: 'Roles of CPCB/SPCBs, consent-to-establish/operate, and umbrella EPA powers after Bhopal.',
        explanation: [
          'The Water (Prevention and Control of Pollution) Act, 1974 created the Central Pollution Control Board (CPCB) and State Pollution Control Boards (SPCBs) to regulate industrial effluent discharges and maintain stream wholesomeness.',
          'The Air (Prevention and Control of Pollution) Act, 1981 empowered CPCB/SPCBs to declare Air Pollution Control Areas, enforce stack emission limits, and regulate vehicular/industrial exhaust (expanded in 1987 to include Noise).',
          'The Environment (Protection) Act, 1986 (referred to as the umbrella act enacted in the wake of the 1984 Bhopal gas tragedy) gives the Central Government sweeping authority to set emission standards, mandate Environmental Impact Assessments (EIA), and close non-compliant plants.'
        ],
        definitions: [
          { term: 'CPCB & SPCB', definition: 'Central and State Pollution Control Boards responsible for monitoring, consenting, and enforcing environmental compliance across India.' }
        ],
        terminology: ['Water Act 1974', 'Air Act 1981', 'EPA 1986 Umbrella Act', 'Consent to Operate (CTO)'],
        applications: ['Securing SPCB Consent-to-Establish before commissioning PCB electroplating or semiconductor labs.'],
        examTips: ['Note that the syllabus mentions 1984/1986 EPA context—mention both the 1984 Bhopal catalyst and the 1986 enactment accurately.']
      },
      {
        id: 'besk508-m5-t2',
        number: '5.2',
        title: 'Solid Waste (2016), E-Waste (2022) & Bio-Medical Waste Rules (2016)',
        summary: 'Source segregation mandates, digitized EPR portals for electronics OEMs, and 4-color hospital waste tracking.',
        explanation: [
          'Solid Waste Management Rules, 2016 mandate three-stream segregation at source (wet biodegradable, dry recyclable, domestic hazardous) across urban and peri-urban generators and enforce "Polluter Pays" user fees.',
          'E-Waste (Management) Rules, 2022 replace legacy dismantler registrations with a fully digitized CPCB Extended Producer Responsibility (EPR) certificate framework covering 106+ electrical/electronic categories—including solar PV panels—and enforce RoHS hazardous substance limits.',
          'Bio-Medical Waste Management Rules, 2016 simplify waste into four color-coded categories (Yellow, Red, White, Blue), mandate barcoding, and phase out chlorinated plastic bags.'
        ],
        definitions: [
          { term: 'E-Waste Rules 2022 (EPR Certificates)', definition: 'Digital compliance mechanism requiring electronics manufacturers to purchase EPR recycling certificates proportional to market sales.' }
        ],
        terminology: ['SWM Rules 2016', 'E-Waste Rules 2022', 'BMW Rules 2016', 'Extended Producer Responsibility'],
        applications: ['Compliance auditing for electronics manufacturing startups under E-Waste Rules 2022.'],
        examTips: ['Highlight what is NEW in E-Waste Rules 2022: solar PV modules added + online CPCB EPR certificate trading.']
      }
    ],
    diagrams: [
      {
        id: 'besk508-m5-d1',
        topicId: 'besk508-m5-t1',
        title: 'Indian Environmental Legislation & EPR Compliance Hierarchy',
        type: 'Flowchart & Tree',
        caption: 'Timeline and enforcement structure linking Water Act 1974, Air Act 1981, EPA Umbrella Act, and 2016/2022 Waste Rules.',
        labels: ['Water Act 1974', 'Air Act 1981', 'EPA Umbrella Act', 'SWM & BMW 2016', 'E-Waste Rules 2022'],
        kind: 'svg',
        diagramKey: 'besk508-legislation',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BESK508 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'besk508-m5-f1',
        name: 'EPR Recycling Target Obligation (E-Waste Rules 2022)',
        latex: 'W_{\\text{target}}(t) = \\sum_{k} Q_{\\text{sold}}(t - L_k) \\cdot r_k',
        plainText: 'W_target(t) = sum( Q_sold(t - L_k) * r_k )',
        variables: [
          { symbol: 'L_k', meaning: 'Average product life of category k (years)' },
          { symbol: 'r_k', meaning: 'Statutory annual collection/recycling percentage' }
        ],
        explanation: 'Determines annual tonnage of EPR certificates an electronics OEM must fulfill.',
        application: 'Consumer electronics regulatory compliance.'
      }
    ],
    importantPoints: [
      'Water Act (1974) established CPCB/SPCBs; Air Act (1981) extended their mandate to air & noise; EPA serves as the umbrella framework.',
      'E-Waste Rules 2022 expanded scope to solar photovoltaic cells/panels and digital EPR certificates.'
    ],
    examQuestions: [
      { id: 'besk508-m5-q1', marks: 2, type: 'Short Answer', question: 'Which Act is known as the "Umbrella Act" for environmental protection in India and why?', answerOutline: ['Environment Protection Act (1986), providing overarching central authority to coordinate Water, Air, and Hazardous rules.'] },
      { id: 'besk508-m5-q2', marks: 5, type: 'Short Answer', question: 'Summarize the key provisions of the E-Waste (Management) Rules, 2022.', answerOutline: ['106 EEE items + solar PV panels, online CPCB EPR portal, EPR certificates, RoHS limits on Pb/Hg/Cd.'] },
      { id: 'besk508-m5-q3', marks: 10, type: 'Long Essay', question: 'Explain the objectives, powers, and penalties under the Water Act 1974, Air Act 1981, and Solid Waste Management Rules 2016.', answerOutline: ['CPCB/SPCB powers, Consent to Establish/Operate, 3-stream waste segregation, and Polluter Pays principle.'] }
    ],
    mcqs: [
      { id: 'besk508-m5-mcq1', question: 'Which Indian legislation originally created the Central Pollution Control Board (CPCB)?', options: ['Air Act 1981', 'Water Act 1974', 'E-Waste Rules 2022', 'Wildlife Act 1972'], correctIndex: 1, explanation: 'CPCB was constituted under the Water (Prevention and Control of Pollution) Act, 1974.' },
      { id: 'besk508-m5-mcq2', question: 'Under Solid Waste Management Rules 2016, generators must segregate waste into which three streams?', options: ['Plastic, Metal, Paper', 'Wet, Dry, Domestic Hazardous', 'Hot, Cold, Neutral', 'Liquid, Gas, Ash'], correctIndex: 1, explanation: 'SWM Rules 2016 mandate Wet (biodegradable), Dry (recyclable), and Domestic Hazardous segregation.' },
      { id: 'besk508-m5-mcq3', question: 'Which new clean-energy equipment category was explicitly brought under E-Waste Rules 2022?', options: ['Coal boilers', 'Solar photovoltaic modules/panels', 'Hydro turbines', 'Steam pipes'], correctIndex: 1, explanation: 'E-Waste (Management) Rules 2022 explicitly include solar PV modules/cells.' },
      { id: 'besk508-m5-mcq4', question: 'Noise pollution regulation was formally added via amendment to which Act in 1987?', options: ['Water Act 1974', 'Air Act 1981', 'Forest Act 1927', 'Motor Vehicles Tax Act'], correctIndex: 1, explanation: 'The 1987 amendment to the Air Act 1981 expanded "air pollutant" to include noise.' }
    ],
    resources: [
      { id: 'besk508-m5-r1', title: 'VTUGO BESK508 Page (Environmental Studies)', kind: 'External Link', description: 'Official VTUGO subject syllabus and reference portal.', url: BESK508_VTUGO_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m5-r2', title: 'BESK508 Complete Notes PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Direct PDF download linked from VTUGO 5th Sem ECE portal.', url: BESK508_PDF_URL, attribution: 'Reference Portal · vtugo.in' },
      { id: 'besk508-m5-r3', title: 'Printable Module 5 Environmental Legislation Handout', kind: 'Authorized PDF', description: 'Water/Air/EPA acts & 2016/2022 waste rules.', url: '/api/subjects/BESK508/modules/5/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  }
];
