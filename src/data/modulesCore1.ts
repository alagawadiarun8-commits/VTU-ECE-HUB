import type { ModuleData } from '../types/curriculum.ts';

export const MODULES_CORE_1: ModuleData[] = [
  // ===================== BEC501: TECHNOLOGICAL INNOVATION & MANAGEMENT ENTREPRENEURSHIP =====================
  {
    id: 'BEC501-M1',
    subjectCode: 'BEC501',
    moduleNumber: 1,
    unitLabel: 'Module',
    title: 'Management, Managerial Skills, Planning & Decision Making',
    introduction:
      'Module 1 establishes the foundational principles of modern engineering management. It examines the nature, scope, and functions of management (POSDCORB), classifies managerial roles and skill matrices across organizational hierarchies, and details structured planning and rational decision-making frameworks used in technology enterprises.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1C1bW9TTRHcCDx4PtCyNsR-4RDWPg4byI',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC501)',
    topics: [
      {
        id: 'bec501-m1-t1',
        number: '1.1',
        title: 'Nature, Functions of Management & Managerial Skills',
        summary: 'Definitions of management, universality, Henry Mintzberg’s roles, and Robert Katz’s three-skill hierarchy.',
        explanation: [
          'Management is the coordinated process of planning, organizing, staffing, directing, and controlling organizational resources—human, financial, physical, and informational—to achieve stated goals effectively (doing the right things) and efficiently (doing things right with minimal waste).',
          'According to Harold Koontz and Heinz Weihrich, management applies across all levels of an enterprise, from R&D team leads to Chief Technology Officers. Luther Gulick popularized the functional acronym POSDCORB: Planning, Organizing, Staffing, Directing, Coordinating, Reporting, and Budgeting.',
          'Robert Katz identified three essential managerial skills whose relative importance shifts with organizational rank: Technical Skills (engineering domain proficiency, dominant at supervisory/first-line levels), Human Skills (interpersonal empathy and team communication, crucial across all levels), and Conceptual Skills (systemic strategic thinking, dominant at top executive levels).'
        ],
        definitions: [
          { term: 'Effectiveness vs. Efficiency', definition: 'Effectiveness measures goal attainment ("doing the right task"); Efficiency measures input-to-output ratio ("doing the task with minimum cost/time").' },
          { term: 'Mintzberg’s Managerial Roles', definition: 'Ten roles grouped into Interpersonal (Figurehead, Leader, Liaison), Informational (Monitor, Disseminator, Spokesperson), and Decisional (Entrepreneur, Disturbance Handler, Resource Allocator, Negotiator).' }
        ],
        terminology: ['POSDCORB', 'Katz Skill Matrix', 'Top-Line vs. Front-Line Management', 'Span of Control', 'Mintzberg Taxonomy'],
        workedExample: {
          problem: 'An ECE semiconductor validation team consistently meets tape-out deadlines (high goal attainment) but consumes 40% excess FPGA prototyping boards due to poor testbench reuse. Classify their management performance and suggest corrective action.',
          solutionSteps: [
            '1. Goal attainment is achieved (deadlines met) -> High Effectiveness.',
            '2. Resource utilization is excessive (40% excess hardware cost) -> Low Efficiency.',
            '3. Corrective action: Apply Planning & Controlling functions by standardizing modular UVM testbenches and tracking hardware utilization KPIs weekly.'
          ],
          answer: 'High Effectiveness, Low Efficiency; remediate via standardized planning and resource control loops.'
        },
        applications: [
          'Structuring VLSI/Embedded R&D project teams using Katz skill balance.',
          'Transitioning senior ECE engineers into engineering managers.'
        ],
        examTips: [
          'Always draw Robert Katz’s three-layer skill distribution diagram for 8 or 10 mark questions on managerial levels.',
          'Distinguish clearly between Administration (policy-setting) and Management (policy-execution).'
        ]
      },
      {
        id: 'bec501-m1-t2',
        number: '1.2',
        title: 'Planning Process, Hierarchy of Plans & Decision Making',
        summary: 'Steps in organizational planning, strategic vs. tactical plans, MBO, and rational decision-making models.',
        explanation: [
          'Planning is the primary management function that bridges where an enterprise currently stands and where it intends to be. It reduces uncertainty, minimizes overlapping activities, and establishes standards for subsequent control.',
          'A complete hierarchy of plans flows from Mission/Purpose -> Objectives/Goals -> Strategies -> Policies -> Procedures -> Rules -> Programs -> Budgets. Strategic plans span 3–5+ years and set competitive positioning, whereas Operational plans govern day-to-day sprint and lab schedules.',
          'Rational Decision Making follows Herbert Simon’s structured sequence: (1) Problem Identification, (2) Establishing Decision Criteria & Weights, (3) Developing Alternatives, (4) Evaluating Alternatives quantitatively (e.g., Decision Trees, Payoff Matrices), (5) Selecting the Optimal Alternative, and (6) Implementation & Feedback.'
        ],
        definitions: [
          { term: 'Management by Objectives (MBO)', definition: 'A collaborative goal-setting framework introduced by Peter Drucker where managers and engineers jointly define measurable objectives and review progress periodically.' },
          { term: 'Bounded Rationality', definition: 'Decision makers seek satisfactory ("good enough" / satisficing) solutions rather than absolute optima due to time, cost, and cognitive limits.' }
        ],
        terminology: ['Strategic Planning', 'Operational Planning', 'Standing Plans', 'Single-Use Plans', 'Satisficing', 'Decision Tree'],
        derivations: [
          {
            title: 'Expected Monetary Value (EMV) Decision Criterion',
            steps: [
              'Let alternative A_i have possible market states S_j with probability P(S_j) and payoff V_{ij}.',
              'Compute EMV(A_i) = Sum over j of [P(S_j) * V_{ij}].',
              'Select alternative A* = argmax_i EMV(A_i).'
            ]
          }
        ],
        applications: [
          'Make-vs-Buy PCB fabrication and IC packaging decisions.',
          'Setting quarterly product roadmap milestones using OKRs/MBO.'
        ],
        examTips: [
          'Memorize the 8-step Planning Cycle and the Hierarchy of Plans pyramid.',
          'Compare Programmed Decisions (routine, SOP-driven) with Non-Programmed Decisions (novel, strategic).'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec501-m1-d1',
        topicId: 'bec501-m1-t1',
        title: 'Katz Managerial Skills Distribution & Management Functions Cycle',
        type: 'System Architecture',
        caption: 'Relative weight of Conceptual, Human, and Technical skills across supervisory, middle, and top engineering management tiers alongside the continuous POSDCORB loop.',
        labels: ['Top Management', 'Middle Management', 'First-Line Supervisors', 'Conceptual', 'Human', 'Technical'],
        kind: 'svg',
        diagramKey: 'bec501-katz-skills',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC501 Syllabus)'
      },
      {
        id: 'bec501-m1-d2',
        topicId: 'bec501-m1-t2',
        title: 'Rational Decision-Making & Planning Hierarchy Flowchart',
        type: 'Flowchart & Tree',
        caption: 'Closed-loop decision-making pipeline integrating environmental scanning, alternative evaluation, and control feedback.',
        labels: ['Mission', 'Objectives', 'Criteria', 'Alternatives', 'EMV Selection', 'Feedback'],
        kind: 'svg',
        diagramKey: 'bec501-decision-flow',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC501 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec501-m1-f1',
        name: 'Expected Monetary Value (EMV)',
        latex: '\\text{EMV}(A_i) = \\sum_{j=1}^{n} P(S_j) \\cdot V_{ij}',
        plainText: 'EMV(Ai) = sum( P(Sj) * Vij )',
        variables: [
          { symbol: 'P(S_j)', meaning: 'Probability of market or operational state j' },
          { symbol: 'V_{ij}', meaning: 'Net payoff of choosing alternative i under state j' }
        ],
        explanation: 'Quantifies expected value under risk for engineering project selection.',
        application: 'Choosing between in-house ASIC design vs. FPGA prototyping under uncertain market demand.'
      }
    ],
    importantPoints: [
      'Planning is the primary function that precedes Organizing, Staffing, Directing, and Controlling.',
      'Human skills remain consistently vital across all three levels of management.',
      'Policies guide thinking in decision making; Procedures dictate exact chronological steps; Rules allow no discretion.'
    ],
    examQuestions: [
      {
        id: 'bec501-m1-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Distinguish between efficiency and effectiveness in engineering management.',
        answerOutline: [
          'Effectiveness: Degree to which organizational objectives are achieved ("doing the right things").',
          'Efficiency: Ratio of useful output to resource inputs such as cost, power, and time ("doing things right").'
        ]
      },
      {
        id: 'bec501-m1-q2',
        marks: 5,
        type: 'Diagram-Based',
        question: 'Explain Robert Katz’s three managerial skills and illustrate how their proportion changes across management levels.',
        answerOutline: [
          'Define Technical, Human, and Conceptual skills.',
          'Sketch the 3-tier rectangular proportion chart (Supervisory -> Middle -> Top).',
          'Provide ECE examples (e.g., RTL debugging vs. cross-team coordination vs. 5-year silicon roadmap).'
        ]
      },
      {
        id: 'bec501-m1-q3',
        marks: 10,
        type: 'Long Essay',
        question: 'Describe the steps involved in the rational decision-making process and explain the hierarchy of organizational plans.',
        answerOutline: [
          'List and explain all 6 decision-making steps with feedback loop.',
          'Contrast programmed vs. non-programmed decisions.',
          'Draw and explain the 8-tier Hierarchy of Plans from Mission down to Budgets.'
        ]
      }
    ],
    mcqs: [
      {
        id: 'bec501-m1-mcq1',
        question: 'Which managerial skill is most critical for a Chief Technology Officer formulating a 5-year R&D strategy?',
        options: ['Technical coding skill', 'Conceptual skill', 'Clerical skill', 'Machine operation skill'],
        correctIndex: 1,
        explanation: 'Top-level executives rely predominantly on conceptual skills to see the organization as an integrated whole and align long-term strategy.'
      },
      {
        id: 'bec501-m1-mcq2',
        question: 'In the hierarchy of plans, which element specifies an exact chronological sequence of required actions?',
        options: ['Policy', 'Mission', 'Procedure', 'Objective'],
        correctIndex: 2,
        explanation: 'Procedures establish a step-by-step chronological method for handling routine or future activities, whereas policies guide thinking.'
      },
      {
        id: 'bec501-m1-mcq3',
        question: 'Who coined the concept of Management by Objectives (MBO)?',
        options: ['Henry Fayol', 'Peter Drucker', 'F.W. Taylor', 'Abraham Maslow'],
        correctIndex: 1,
        explanation: 'Peter Drucker introduced Management by Objectives (MBO) in his 1954 book "The Practice of Management".'
      },
      {
        id: 'bec501-m1-mcq4',
        question: 'Selecting a "good enough" engineering vendor due to tight project deadlines exemplifies:',
        options: ['Optimization', 'Bounded rationality (Satisficing)', 'Zero-based budgeting', 'Centralization'],
        correctIndex: 1,
        explanation: 'Herbert Simon defined satisficing under bounded rationality as choosing the first acceptable alternative when complete optimization is impractical.'
      }
    ],
    resources: [
      {
        id: 'bec501-m1-r1',
        title: 'VTUGO 5th Sem ECE Notes Portal (BEC501)',
        kind: 'External Link',
        description: 'Official reference directory for VTU 2022 Scheme BEC501 study guides and updates.',
        url: 'https://vtugo.in/notes/ece/5th-sem',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m1-r2',
        title: 'Printable Module 1 Study Handout',
        kind: 'Authorized PDF',
        description: 'Downloadable VTU ECE HUB compiled handout with diagrams, formulas, and 10-mark exam outlines.',
        url: '/api/subjects/BEC501/modules/1/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      },
      {
        id: 'bec501-m1-r3',
        title: 'Principles of Management (OpenStax Open Textbook)',
        kind: 'Reference Book',
        description: 'Peer-reviewed open-license textbook covering planning, organizing, and managerial decision making.',
        url: 'https://openstax.org/details/books/principles-management',
        attribution: 'OpenStax · CC BY 4.0'
      }
    ]
  },
  {
    id: 'BEC501-M2',
    subjectCode: 'BEC501',
    moduleNumber: 2,
    unitLabel: 'Module',
    title: 'Organizing, Staffing, Directing, Controlling & Motivation',
    introduction:
      'Module 2 covers organizational design (line, functional, matrix structures), span of control, staffing lifecycle, motivational theories (Maslow and Herzberg), leadership styles, and closed-loop managerial control systems.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1S4jRhIi1dtChDYx3DNJoI7SJdq3oefrV',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC501)',
    topics: [
      {
        id: 'bec501-m2-t1',
        number: '2.1',
        title: 'Organizing Structures, Delegation & Staffing',
        summary: 'Departmentation, Line vs. Staff vs. Matrix organizations, authority delegation, and scientific recruitment.',
        explanation: [
          'Organizing establishes a formal structure of roles, authority lines, and communication channels. Key structural archetypes include Line Organization (clear chain of command), Functional Organization (specialist authority), Line-and-Staff (advisory specialists supporting line managers), and Matrix Organization (dual reporting across functional departments and product projects, common in aerospace and semiconductor firms).',
          'Span of Management (Span of Control) defines how many subordinates report directly to one manager. Narrow spans create tall hierarchies with close supervision; wide spans create flat agile organizations.',
          'Staffing encompasses Manpower Planning, Recruitment (internal vs. external), Selection (aptitude, technical interviews), Placement, Induction, Training & Development, and Performance Appraisal.'
        ],
        definitions: [
          { term: 'Delegation of Authority', definition: 'Assigning responsibility to a subordinate alongside commensurate authority while retaining ultimate accountability.' },
          { term: 'Unity of Command', definition: 'Fayol’s principle stating each employee should receive orders from only one superior to avoid conflicting instructions.' }
        ],
        terminology: ['Matrix Structure', 'Span of Control', 'Centralization vs. Decentralization', 'Parity of Authority and Responsibility'],
        applications: [
          'Matrix team structure for SoC verification where verification engineers report to both a Functional Verification Lead and a Chip Program Manager.'
        ],
        examTips: [
          'Explain the "Unity of Command" trade-off in Matrix organizations clearly in 5-mark answers.'
        ]
      },
      {
        id: 'bec501-m2-t2',
        number: '2.2',
        title: 'Motivation Theories, Leadership & Controlling',
        summary: 'Maslow’s Hierarchy of Needs, Herzberg’s Two-Factor Theory, Leadership styles, and the 4-step Control Loop.',
        explanation: [
          'Directing activates organizational plans through motivation, leadership, and communication. Abraham Maslow proposed a five-tier Hierarchy of Needs: Physiological -> Safety -> Social/Belonging -> Esteem -> Self-Actualization.',
          'Frederick Herzberg’s Two-Factor Theory separates Hygiene Factors (salary, lab safety, company policy—their absence causes dissatisfaction, but their presence only prevents dissatisfaction) from Motivators (challenging technical work, recognition, autonomy, career growth—which actively drive high performance).',
          'Controlling ensures actual performance aligns with planned standards through four steps: (1) Establishing performance standards, (2) Measuring actual performance, (3) Comparing actual vs. standard to find deviations, and (4) Taking corrective action.'
        ],
        definitions: [
          { term: 'Hygiene Factors', definition: 'Extrinsic job context factors (pay, working conditions) that prevent dissatisfaction when adequate but do not motivate.' },
          { term: 'Management by Exception', definition: 'Control principle focusing managerial attention only on significant deviations from standard tolerances.' }
        ],
        terminology: ['Maslow Pyramid', 'Herzberg Two-Factor', 'Autocratic / Democratic / Laissez-Faire', 'Feedforward vs. Feedback Control'],
        workedExample: {
          problem: 'An engineering lab raises base stipend (Hygiene) but engineers still show low R&D initiative. Diagnose using Herzberg’s theory.',
          solutionSteps: [
            '1. Base pay is a Hygiene factor; increasing it removes dissatisfaction.',
            '2. Initiative and peak performance require Motivators (ownership of design, patent credit, growth opportunities).'
          ],
          answer: 'Introduce intrinsic motivators such as design autonomy, patent recognition, and technical advancement.'
        },
        applications: [
          'Designing agile engineering sprint retrospectives as feedback control mechanisms.'
        ],
        examTips: [
          'Compare Maslow’s 5 levels side-by-side with Herzberg’s Hygiene vs. Motivators for high-scoring answers.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec501-m2-d1',
        topicId: 'bec501-m2-t2',
        title: 'Maslow’s Need Hierarchy vs. Herzberg Two-Factor Alignment',
        type: 'System Architecture',
        caption: 'Visual mapping between Maslow’s five motivational tiers and Herzberg’s Hygiene/Motivator split.',
        labels: ['Physiological', 'Safety', 'Social', 'Esteem', 'Self-Actualization', 'Hygiene', 'Motivators'],
        kind: 'svg',
        diagramKey: 'bec501-maslow-herzberg',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC501 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec501-m2-f1',
        name: 'Graicunas Span of Control Relationship',
        latex: 'R = n\\left(2^{n-1} + n - 1\\right)',
        plainText: 'R = n * (2^(n-1) + n - 1)',
        variables: [
          { symbol: 'n', meaning: 'Number of direct subordinates reporting to a manager' },
          { symbol: 'R', meaning: 'Total direct, cross, and group communication relationships' }
        ],
        explanation: 'Demonstrates how communication complexity grows exponentially as span of control n increases.',
        application: 'Determining optimal engineering team size (typically 5–8 engineers per tech lead).'
      }
    ],
    importantPoints: [
      'Authority can be delegated, but ultimate accountability cannot be abdicated.',
      'Matrix organizations violate strict Unity of Command in favor of cross-functional agility.',
      'Controlling is forward-looking when implemented as feedforward control.'
    ],
    examQuestions: [
      {
        id: 'bec501-m2-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'What is meant by Span of Control?',
        answerOutline: [
          'The number of subordinates who report directly to a single manager.',
          'Determines whether an organizational hierarchy is tall or flat.'
        ]
      },
      {
        id: 'bec501-m2-q2',
        marks: 5,
        type: 'Short Answer',
        question: 'Compare Autocratic, Democratic, and Laissez-Faire leadership styles with engineering examples.',
        answerOutline: [
          'Autocratic: Centralized decision-making, effective in crisis/safety incidents.',
          'Democratic: Participative consensus, ideal for R&D architecture reviews.',
          'Laissez-Faire: High autonomy, suitable for senior research scientists.'
        ]
      },
      {
        id: 'bec501-m2-q3',
        marks: 10,
        type: 'Long Essay',
        question: 'Explain Maslow’s Hierarchy of Needs and Herzberg’s Two-Factor theory. How do they apply to retaining technical talent?',
        answerOutline: [
          'Draw and explain all 5 Maslow levels.',
          'Contrast Herzberg Hygiene factors and Motivators.',
          'Provide concrete R&D engineering retention strategies.'
        ]
      }
    ],
    mcqs: [
      {
        id: 'bec501-m2-mcq1',
        question: 'Which organizational structure intentionally introduces dual reporting lines?',
        options: ['Line organization', 'Matrix organization', 'Purely military structure', 'Flat sole-proprietorship'],
        correctIndex: 1,
        explanation: 'A Matrix organization pairs functional managers with project/product managers, creating dual reporting.'
      },
      {
        id: 'bec501-m2-mcq2',
        question: 'According to Herzberg, which of the following is a Motivator rather than a Hygiene factor?',
        options: ['Company policy', 'Base salary', 'Achievement and recognition', 'Lab air-conditioning'],
        correctIndex: 2,
        explanation: 'Achievement, recognition, responsibility, and advancement are intrinsic Motivators.'
      },
      {
        id: 'bec501-m2-mcq3',
        question: 'Measuring actual defect density against target PPM and adjusting soldering reflow profile is an example of:',
        options: ['Staffing', 'Controlling', 'Departmentation', 'Recruitment'],
        correctIndex: 1,
        explanation: 'Measuring actual output against standards and taking corrective action is the essence of Controlling.'
      },
      {
        id: 'bec501-m2-mcq4',
        question: 'In Maslow’s hierarchy, which need sits at the apex?',
        options: ['Safety needs', 'Esteem needs', 'Self-actualization', 'Social belonging'],
        correctIndex: 2,
        explanation: 'Self-actualization—realizing one’s full creative and intellectual potential—is the highest tier.'
      }
    ],
    resources: [
      {
        id: 'bec501-m2-r1',
        title: 'VTUGO BEC501 Page (Module 2 Notes)',
        kind: 'External Link',
        description: 'External VTU ECE study directory reference.',
        url: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m2-r-pdf1',
        title: 'BEC501 Module 2 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 2 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1S4jRhIi1dtChDYx3DNJoI7SJdq3oefrV',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m2-r-pdf2',
        title: 'BEC501 Module 2 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 2 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1wsgrgBjvnxjeX6ha7B6pX4M1GzqdUPAW',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m2-r2',
        title: 'Printable Module 2 Study Handout',
        kind: 'Authorized PDF',
        description: 'Offline-ready summary sheet of organizational structures and motivational models.',
        url: '/api/subjects/BEC501/modules/2/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC501-M3',
    subjectCode: 'BEC501',
    moduleNumber: 3,
    unitLabel: 'Module',
    title: 'Business Ethics, CSR & Foundations of Entrepreneurship',
    introduction:
      'Module 3 explores Corporate Social Responsibility (CSR), engineering business ethics, corporate governance, and the transition to entrepreneurship—examining entrepreneurial traits, myths, classification, and economic impact.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1-YwtJXjitWZHpky1-sQMjrFWkSyozt1X',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC501)',
    topics: [
      {
        id: 'bec501-m3-t1',
        number: '3.1',
        title: 'Social Responsibility of Business, Ethics & Corporate Governance',
        summary: 'Carroll’s CSR Pyramid, stakeholder accountability, engineering ethics, and transparent governance.',
        explanation: [
          'Corporate Social Responsibility (CSR) holds that enterprises owe ethical, legal, economic, and philanthropic duties beyond maximizing shareholder profit. Archie Carroll’s CSR pyramid stacks Economic -> Legal -> Ethical -> Philanthropic responsibilities.',
          'For electronics and hardware companies, CSR includes RoHS/WEEE e-waste compliance, conflict-free mineral sourcing, energy-efficient silicon design, and transparent product safety disclosures.',
          'Corporate Governance provides the system of rules, board oversight, audits, and whistleblower protections ensuring fairness, accountability, and transparency to investors, employees, and society.'
        ],
        definitions: [
          { term: 'Corporate Governance', definition: 'Framework of board rules, internal controls, and disclosures aligning management behavior with stakeholder interests.' },
          { term: 'Triple Bottom Line', definition: 'Evaluating enterprise success across three dimensions: Profit, People (social impact), and Planet (environmental stewardship).' }
        ],
        terminology: ['CSR Pyramid', 'Triple Bottom Line', 'Stakeholder Theory', 'Code of Ethics', 'RoHS Compliance'],
        applications: [
          'Designing lead-free RoHS PCBs and establishing e-waste take-back programs in consumer electronics firms.'
        ],
        examTips: [
          'Draw Carroll’s 4-tier CSR Pyramid and cite Section 135 of the Indian Companies Act (2% CSR mandate for qualifying firms).'
        ]
      },
      {
        id: 'bec501-m3-t2',
        number: '3.2',
        title: 'Entrepreneurship: Characteristics, Myths & Classification',
        summary: 'Concept of entrepreneur vs. intrapreneur, Clarence Danhof classification, and debunking common startup myths.',
        explanation: [
          'An entrepreneur is an innovator who identifies unmet market needs, mobilizes capital and talent, assumes calculated risk, and builds a scalable enterprise. An intrapreneur drives innovation inside an existing corporation without bearing personal equity risk.',
          'Clarence Danhof classified entrepreneurs into four types: Innovating (introduces new products/technologies), Imitative/Adoptive (adopts proven innovations in new markets), Fabian (cautious, adopts only when survival requires), and Drone (resistant to change even at losses).',
          'Common myths debunked: Entrepreneurs are born not made (false—skills can be learned); Entrepreneurs are reckless gamblers (false—they take calculated, mitigated risks); High capital alone guarantees success (false—product-market fit and execution dominate).'
        ],
        definitions: [
          { term: 'Intrapreneur', definition: 'An employee empowered within an established enterprise to champion new products or business units with entrepreneurial autonomy.' },
          { term: 'Calculated Risk', definition: 'Quantified risk reduced through market validation, MVPs, and staged investment.' }
        ],
        terminology: ['Danhof Classification', 'Intrapreneurship', 'Social Entrepreneur', 'Technopreneur', 'Calculated Risk'],
        workedExample: {
          problem: 'Classify an engineering startup developing an indigenous RISC-V edge AI microcontroller vs. a company assembling licensed smart meters.',
          solutionSteps: [
            '1. Indigenous RISC-V edge AI silicon introduces novel architecture/IP -> Innovating Entrepreneur.',
            '2. Assembling proven smart meters for local utility tenders -> Imitative Entrepreneur.'
          ],
          answer: 'RISC-V startup: Innovating Entrepreneur; Smart meter assembler: Imitative Entrepreneur.'
        },
        applications: [
          'Identifying deep-tech hardware vs. SaaS entrepreneurial opportunities in Indian semiconductor missions.'
        ],
        examTips: [
          'Remember all 4 Danhof entrepreneur categories and contrast Entrepreneur vs. Manager in a neat comparison table.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec501-m3-d1',
        topicId: 'bec501-m3-t1',
        title: 'Carroll’s CSR Pyramid & Triple Bottom Line Framework',
        type: 'System Architecture',
        caption: 'Four-tier CSR hierarchy integrated with Economic, Social, and Environmental sustainability pillars.',
        labels: ['Economic', 'Legal', 'Ethical', 'Philanthropic', 'People', 'Planet', 'Profit'],
        kind: 'svg',
        diagramKey: 'bec501-csr-pyramid',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC501 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec501-m3-f1',
        name: 'Return on Investment (ROI)',
        latex: '\\text{ROI} = \\frac{\\text{Net Profit}}{\\text{Total Investment}} \\times 100\\%',
        plainText: 'ROI = (Net Profit / Total Investment) * 100%',
        variables: [
          { symbol: '\\text{Net Profit}', meaning: 'Revenue minus all operating costs, taxes, and depreciation' },
          { symbol: '\\text{Total Investment}', meaning: 'Total capital deployed in the venture or project' }
        ],
        explanation: 'Measures capital efficiency of an entrepreneurial venture.',
        application: 'Evaluating hardware pilot batch profitability.'
      }
    ],
    importantPoints: [
      'Entrepreneurs focus on innovation and wealth creation; Managers focus on optimizing ongoing operations.',
      'Intrapreneurs innovate within established corporate boundaries.',
      'Ethical corporate governance protects long-term brand trust and stakeholder equity.'
    ],
    examQuestions: [
      {
        id: 'bec501-m3-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Differentiate between an Entrepreneur and an Intrapreneur.',
        answerOutline: [
          'Entrepreneur: Independent owner, raises external capital, bears financial risk.',
          'Intrapreneur: Internal corporate innovator, uses company resources, insulated from personal bankruptcy risk.'
        ]
      },
      {
        id: 'bec501-m3-q2',
        marks: 5,
        type: 'Short Answer',
        question: 'Explain Clarence Danhof’s four-fold classification of entrepreneurs.',
        answerOutline: [
          'Innovating, Imitative, Fabian, and Drone entrepreneurs with real industry examples.'
        ]
      },
      {
        id: 'bec501-m3-q3',
        marks: 10,
        type: 'Long Essay',
        question: 'Discuss the social responsibilities of business toward various stakeholders and explain Carroll’s CSR Pyramid.',
        answerOutline: [
          'Responsibilities toward customers, employees, shareholders, community, and environment.',
          'Diagram and explanation of Carroll’s 4 tiers.'
        ]
      }
    ],
    mcqs: [
      {
        id: 'bec501-m3-mcq1',
        question: 'An entrepreneur who refuses to adopt new manufacturing technologies even when suffering losses is called:',
        options: ['Innovating', 'Imitative', 'Fabian', 'Drone'],
        correctIndex: 3,
        explanation: 'Drone entrepreneurs rigidly resist change and stick to traditional methods regardless of declining returns.'
      },
      {
        id: 'bec501-m3-mcq2',
        question: 'Which layer forms the base of Carroll’s CSR Pyramid?',
        options: ['Philanthropic responsibility', 'Ethical responsibility', 'Economic responsibility', 'Environmental lobbying'],
        correctIndex: 2,
        explanation: 'Being economically viable and profitable is the foundational tier enabling legal, ethical, and philanthropic duties.'
      },
      {
        id: 'bec501-m3-mcq3',
        question: 'The "Triple Bottom Line" evaluates a business on:',
        options: ['Price, Place, Promotion', 'People, Planet, Profit', 'Speed, Cost, Quality', 'Plan, Do, Check'],
        correctIndex: 1,
        explanation: 'John Elkington’s Triple Bottom Line measures Social (People), Environmental (Planet), and Financial (Profit) impact.'
      },
      {
        id: 'bec501-m3-mcq4',
        question: 'Which statement about entrepreneurship is a myth?',
        options: ['Entrepreneurs take calculated risks', 'Entrepreneurs are always born, never made', 'Entrepreneurs validate customer pain points', 'Networking aids venture growth'],
        correctIndex: 1,
        explanation: 'Entrepreneurial competencies—opportunity recognition, financial modeling, and leadership—can be systematically learned.'
      }
    ],
    resources: [
      {
        id: 'bec501-m3-r1',
        title: 'VTUGO BEC501 Page (Module 3 Notes)',
        kind: 'External Link',
        description: 'External VTU curriculum resource portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m3-r-pdf1',
        title: 'BEC501 Module 3 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 3 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1-YwtJXjitWZHpky1-sQMjrFWkSyozt1X',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m3-r-pdf2',
        title: 'BEC501 Module 3 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 3 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1kBtkYRK5v5e093ocN1Ge82IQDPck-Yg8',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m3-r2',
        title: 'Printable Module 3 Study Handout',
        kind: 'Authorized PDF',
        description: 'Complete exam-ready module summary for BEC501 Module 3.',
        url: '/api/subjects/BEC501/modules/3/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC501-M4',
    subjectCode: 'BEC501',
    moduleNumber: 4,
    unitLabel: 'Module',
    title: 'Modern Small Business Enterprises, Idea Generation & Feasibility Analysis',
    introduction:
      'Module 4 covers the role and growth of Small Scale Industries (SSIs), impact of globalization and WTO on SSIs, industrial sickness, ancillary & tiny industries, idea generation, creativity & innovation, market entry strategies, and comprehensive 8-dimension venture feasibility analysis.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1X-zmsPANLXk1gXZg4L-eDo_LvPmDDuZ2',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC501)',
    topics: [
      {
        id: 'bec501-m4-t1',
        number: '4.1',
        title: 'Modern Small Business Enterprises (SSIs), WTO Impact & Industrial Sickness',
        summary: 'Role of SSIs in Indian employment/exports, MSME definitions, Ancillary & Tiny industries, WTO globalization effects, and SSI sickness.',
        explanation: [
          'Small Scale Industries (SSIs / MSMEs under MSMED Act classification) drive regional industrialization, decentralized employment, and import substitution in electronics assembly and PCB manufacturing. Under traditional SSI definitions, Ancillary Industries supply at least 50% of their output to large parent OEMs, while Tiny Enterprises represent micro-scale units with low plant-and-machinery investment.',
          'Globalization and WTO agreements removed quantitative import quotas, exposing domestic SSIs to global price competition while opening international subcontracting opportunities for quality-certified electronics firms.',
          'Industrial Sickness in SSIs occurs when a unit fails to generate internal surplus and defaults on debt continuously due to obsolete tooling, working-capital shortages, poor marketing, or erratic power.'
        ],
        definitions: [
          { term: 'Ancillary Industry', definition: 'Small industrial undertaking supplying >= 50% of its components, sub-assemblies, or tooling to one or more parent OEM enterprises.' },
          { term: 'Industrial Sickness', definition: 'State where an enterprise erodes net worth and incurs persistent cash losses over consecutive accounting years.' }
        ],
        terminology: ['SSI / MSME', 'Ancillary vs. Tiny Industry', 'WTO Trade Impact', 'Industrial Sickness', 'NSIC / DIC'],
        applications: [
          'Establishing an EMS (Electronics Manufacturing Services) ancillary unit supplying SMT assemblies to automotive OEMs.'
        ],
        examTips: [
          'Clearly distinguish Ancillary Industry (>= 50% supply to parent industry) and Tiny Industry in 2-mark/5-mark VTU answers.'
        ]
      },
      {
        id: 'bec501-m4-t2',
        number: '4.2',
        title: 'Idea Generation, Market Entry & Multi-Dimensional Feasibility Analysis',
        summary: 'Creativity & innovation, opportunity identification, entry strategies, and Marketing, Financial, Technical, Political, Social, Legal, Managerial & Location feasibilities.',
        explanation: [
          'Idea Generation combines creativity (divergent ideation such as Brainstorming, SCAMPER, customer pain-point surveys) and innovation (commercializing viable engineering solutions). Market Entry Strategies include greenfield startup, franchising, acquisition, joint ventures, and OEM licensing.',
          'Before committing capital, entrepreneurs execute an eight-pillar Feasibility Analysis: (1) Marketing Feasibility (demand forecasting, competitor pricing), (2) Technical Feasibility (machinery, BOM, technology readiness), (3) Financial Feasibility (Capex, working capital, ROI, BEP), (4) Economic Feasibility (cost-benefit to society), (5) Social & Legal Feasibilities (labor laws, RoHS/BIS certifications), (6) Political Feasibility (policy/PLI stability), (7) Managerial Feasibility (founder team competence), and (8) Location & Utilities Feasibility (power, logistics, talent clusters).'
        ],
        definitions: [
          { term: 'Technical Feasibility', definition: 'Assessment verifying whether required manufacturing processes, components, skilled labor, and engineering tolerances can be reliably executed within budget.' },
          { term: 'Market Entry Strategy', definition: 'Planned commercial pathway (direct launch, licensing, franchise, acquisition, or joint venture) to enter a target market.' }
        ],
        terminology: ['Idea Generation', 'Market Entry Strategy', '8 Feasibility Pillars', 'Location & Utilities'],
        workedExample: {
          problem: 'An electronics team plans a Bengaluru sensor assembly SSI with Fixed Cost F = Rs. 4,50,000, Variable Cost V = Rs. 600/unit, and Selling Price P = Rs. 1,100/unit. Verify Financial Feasibility via Breakeven Quantity.',
          solutionSteps: [
            '1. Contribution margin = P - V = 1100 - 600 = Rs. 500/unit.',
            '2. Breakeven Quantity Q_BEP = 4,50,000 / 500 = 900 units.',
            '3. Compare Q_BEP = 900 against verified Marketing Feasibility demand (e.g., 2,500 units/yr) -> Financially feasible.'
          ],
          answer: 'Q_BEP = 900 units (Rs. 9,90,000 breakeven sales).'
        },
        applications: [
          'Evaluating Bengaluru vs. Tier-2 electronics parks for SMT PCB assembly under Location & Utilities feasibility.'
        ],
        examTips: [
          'Memorize ALL 8 feasibility categories listed in the VTU BEC501 Module 4 syllabus: Marketing, Financial, Political, Economic, Social, Legal, Technical, Managerial, and Location/Utilities.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec501-m4-d1',
        topicId: 'bec501-m4-t2',
        title: '8-Pillar Venture Feasibility Analysis & Idea-to-SSI Funnel',
        type: 'Flowchart & Tree',
        caption: 'Screening engineering ideas through Market Entry and the 8 Feasibility dimensions prior to SSI launch.',
        labels: ['Idea Gen', 'Market Entry', 'Technical & Financial', 'Legal / Political / Social', 'Location & Utilities'],
        kind: 'svg',
        diagramKey: 'bec501-design-ipr',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC501 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec501-m4-f1',
        name: 'Breakeven Point for SSI Financial Feasibility',
        latex: 'Q_{\\text{BEP}} = \\frac{F}{P - V}',
        plainText: 'Q_BEP = F / (P - V)',
        variables: [
          { symbol: 'F', meaning: 'Annual fixed overhead costs' },
          { symbol: 'P - V', meaning: 'Unit contribution margin (Price minus Variable cost)' }
        ],
        explanation: 'Quantifies minimum unit sales required for an SSI venture to avoid operating losses.',
        application: 'Validating Financial Feasibility before applying for MSME term loans.'
      }
    ],
    importantPoints: [
      'SSIs face sickness primarily due to inadequate working capital, poor demand forecasting, and obsolete technology.',
      'Location feasibility weighs proximity to raw materials, skilled workforce, transport, and uninterrupted utilities.'
    ],
    examQuestions: [
      {
        id: 'bec501-m4-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Define Ancillary Industry and Tiny Industry.',
        answerOutline: ['Ancillary: SSI supplying >=50% output to parent OEMs.', 'Tiny: Micro-enterprise with minimal capital investment in plant & machinery.']
      },
      {
        id: 'bec501-m4-q2',
        marks: 5,
        type: 'Short Answer',
        question: 'Explain the causes and remedial measures for Sickness in Small Scale Industries.',
        answerOutline: ['Internal causes (mismanagement, poor financial control) & External causes (WTO competition, power/credit delays); remedies via modernization & SIDBI restructuring.']
      },
      {
        id: 'bec501-m4-q3',
        marks: 10,
        type: 'Long Essay',
        question: 'Describe the different dimensions of Feasibility Analysis (Marketing, Technical, Financial, Legal, Social, Political, Managerial, and Location) for a new electronics SSI.',
        answerOutline: ['Systematic evaluation criteria for each of the 8 feasibility dimensions with ECE examples.']
      }
    ],
    mcqs: [
      {
        id: 'bec501-m4-mcq1',
        question: 'An SSI unit that supplies at least 50% of its production to large parent industries is classified as:',
        options: ['Tiny Enterprise', 'Ancillary Industry', 'Export Processing Zone', 'Conglomerate'],
        correctIndex: 1,
        explanation: 'Ancillary industries specialize in manufacturing parts/sub-assemblies for larger parent OEMs.'
      },
      {
        id: 'bec501-m4-mcq2',
        question: 'Which feasibility study specifically checks BIS/EMC certifications, labor compliance, and environmental clearances?',
        options: ['Location Feasibility', 'Legal Feasibility', 'Managerial Feasibility', 'Market Entry Strategy'],
        correctIndex: 1,
        explanation: 'Legal feasibility evaluates statutory compliance, licenses, safety, and regulatory approvals.'
      },
      {
        id: 'bec501-m4-mcq3',
        question: 'Which major external policy shift exposed Indian SSIs to direct global competition by removing import quotas?',
        options: ['Bretton Woods', 'Globalization & WTO Agreements', 'Five-Year Irrigation Plan', 'Green Revolution'],
        correctIndex: 1,
        explanation: 'WTO tariff reductions and quota removals reshaped SSI competition under globalization.'
      },
      {
        id: 'bec501-m4-mcq4',
        question: 'Assessing electricity reliability, transport connectivity, and industrial estate availability belongs to:',
        options: ['Political Feasibility', 'Location and Utilities Feasibility', 'Social Feasibility', 'Financial Ratio Analysis'],
        correctIndex: 1,
        explanation: 'Location and Utilities Feasibility evaluates site infrastructure, power, water, and logistics.'
      }
    ],
    resources: [
      {
        id: 'bec501-m4-r1',
        title: 'VTUGO BEC501 Page (Module 4 Notes)',
        kind: 'External Link',
        description: 'External VTU study directory.',
        url: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m4-r-pdf1',
        title: 'BEC501 Module 4 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 4 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1X-zmsPANLXk1gXZg4L-eDo_LvPmDDuZ2',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m4-r-pdf2',
        title: 'BEC501 Module 4 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 4 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1GkOLLIuzSaYsyQBdCKNK7f4_-rRsnyhA',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m4-r2',
        title: 'Printable Module 4 Study Handout',
        kind: 'Authorized PDF',
        description: 'Downloadable notes on SSIs, WTO impact & Feasibility Analysis.',
        url: '/api/subjects/BEC501/modules/4/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC501-M5',
    subjectCode: 'BEC501',
    moduleNumber: 5,
    unitLabel: 'Module',
    title: 'Business Model, Business Plan, Project Report & PERT/CPM Network Analysis',
    introduction:
      'Module 5 guides engineering students from Business Model design and Business Plan preparation (Financial, Marketing, HR, and Production plans; why business plans fail) to Project Design and Network Analysis using PERT and CPM.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1IjkI3uGx6_eblnE7UyYO8plzUYzwC-tj',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC501)',
    topics: [
      {
        id: 'bec501-m5-t1',
        number: '5.1',
        title: 'Business Model, Business Plan Formats & Project Report Preparation',
        summary: 'Designing and improvising Business Models, functional sub-plans (Financial, Marketing, HR, Production), Project Report presentation, and failure causes.',
        explanation: [
          'A Business Model describes how an enterprise creates, delivers, and captures value (popularly visualized via the 9-block Business Model Canvas: Value Propositions, Customer Segments, Channels, Revenue Streams, Key Resources/Activities/Partners, and Cost Structure) and is iteratively improvised based on market feedback.',
          'A Business Plan translates the business model into an actionable multi-year roadmap comprising four core functional plans: Marketing Plan (target segments, pricing, distribution), Production/Service Plan (plant capacity, BOM, QC), Human Resource Plan (org chart, hiring, training), and Financial Plan (capex, projected P&L, cash flow, BEP).',
          'A Project Report (DPR) packages these plans for banks, SIDBI, or angel investors. Business plans commonly fail due to unrealistic revenue assumptions, underestimated working capital, ignoring competitor response, and poor execution discipline.'
        ],
        definitions: [
          { term: 'Business Plan vs. Project Report', definition: 'A Business Plan is a living strategic roadmap for founders and equity investors; a Project Report (DPR) is a formal technical-financial appraisal submitted to banks and lenders.' }
        ],
        terminology: ['Business Model', 'Marketing/HR/Financial Plan', 'Project Report (DPR)', 'Plan Failure Causes'],
        applications: ['Preparing a Detailed Project Report (DPR) for an IoT hardware startup loan.'],
        examTips: ['Always explain ALL four internal plans (Financial, Marketing, HR, Production/Service) + 4 reasons why business plans fail.']
      },
      {
        id: 'bec501-m5-t2',
        number: '5.2',
        title: 'Project Design & Network Analysis: PERT and CPM',
        summary: 'Activity-on-Arrow networks, Forward/Backward pass, Critical Path & Slack, PERT 3-time expected duration t_e, and PERT vs. CPM comparison.',
        explanation: [
          'Network Analysis breaks complex engineering projects into interdependent activities and events (nodes) to schedule timelines and optimize resource allocation.',
          'CPM (Critical Path Method) uses deterministic single-time estimates for well-known engineering tasks (e.g., PCB layout -> fabrication -> assembly -> testing). Forward Pass computes Earliest Start/Finish; Backward Pass computes Latest Start/Finish. Activities with zero Total Float (Slack = LS - ES = 0) form the Critical Path—any delay on this path delays the entire project!',
          'PERT (Program Evaluation and Review Technique) handles uncertain R&D timelines using three estimates per activity: Optimistic (t_o), Most Likely (t_m), and Pessimistic (t_p), computing expected duration t_e = (t_o + 4 t_m + t_p) / 6 and variance sigma^2 = ((t_p - t_o) / 6)^2.'
        ],
        definitions: [
          { term: 'Critical Path', definition: 'Longest duration path through a project network with zero slack; dictates minimum total project completion time.' },
          { term: 'PERT Expected Time (t_e)', definition: 'Weighted Beta-distribution mean duration t_e = (t_o + 4 t_m + t_p) / 6.' }
        ],
        terminology: ['PERT', 'CPM', 'Critical Path', 'Total Float / Slack', 'Dummy Activity', 'Crash Time'],
        workedExample: {
          problem: 'An FPGA verification task has t_o = 4 days, t_m = 7 days, and t_p = 16 days. Compute PERT expected time t_e and variance sigma^2.',
          solutionSteps: [
            '1. t_e = (4 + 4*7 + 16) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8 days.',
            '2. Standard deviation sigma = (16 - 4) / 6 = 12 / 6 = 2 days.',
            '3. Variance sigma^2 = 2^2 = 4 days^2.'
          ],
          answer: 'Expected duration t_e = 8 days; Variance = 4 days^2.'
        },
        applications: ['Scheduling ASIC tape-out milestones and hardware product launch rollouts.'],
        examTips: ['Draw a neat comparison table of PERT (probabilistic, event-oriented, R&D) vs. CPM (deterministic, activity-oriented, construction/manufacturing).']
      }
    ],
    diagrams: [
      {
        id: 'bec501-m5-d1',
        topicId: 'bec501-m5-t1',
        title: 'Business Model Canvas & PERT/CPM Project Scheduling Flow',
        type: 'Mathematical Plot',
        caption: '9-block Business Model structure paired with project breakeven & PERT/CPM critical-path scheduling.',
        labels: ['Business Model', 'Financial/Marketing/HR Plan', 'PERT t_e', 'Critical Path (Slack=0)', 'BEP'],
        kind: 'svg',
        diagramKey: 'bec501-bmc-breakeven',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC501 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec501-m5-f1',
        name: 'PERT Expected Duration & Variance',
        latex: 't_e = \\frac{t_o + 4t_m + t_p}{6}, \\quad \\sigma^2 = \\left(\\frac{t_p - t_o}{6}\\right)^2',
        plainText: 't_e = (t_o + 4*t_m + t_p) / 6; sigma^2 = ((t_p - t_o)/6)^2',
        variables: [
          { symbol: 't_o, t_m, t_p', meaning: 'Optimistic, Most Likely, and Pessimistic activity times' }
        ],
        explanation: 'Models probabilistic task duration uncertainty using a Beta distribution.',
        application: 'R&D project scheduling under uncertainty.'
      },
      {
        id: 'bec501-m5-f2',
        name: 'Activity Total Float (Slack)',
        latex: '\\text{Slack} = L_S - E_S = L_F - E_F',
        plainText: 'Slack = LS - ES = LF - EF',
        variables: [
          { symbol: 'E_S, L_S', meaning: 'Earliest Start and Latest Start times' }
        ],
        explanation: 'Critical Path activities have Slack = 0.',
        application: 'Identifying bottleneck tasks in CPM schedules.'
      }
    ],
    importantPoints: [
      'PERT is probabilistic (3 time estimates) and event-oriented; CPM is deterministic (1 time estimate) and activity-oriented.',
      'Critical Path has the LONGEST total duration through the network (and zero slack).'
    ],
    examQuestions: [
      {
        id: 'bec501-m5-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'List four common reasons why some Business Plans fail.',
        answerOutline: ['Unrealistic market forecasts, inadequate working capital, weak competitive analysis, and flawed execution/team gaps.']
      },
      {
        id: 'bec501-m5-q2',
        marks: 5,
        type: 'Short Answer',
        question: 'Compare PERT and CPM network analysis techniques.',
        answerOutline: ['Probabilistic vs. Deterministic, Event vs. Activity oriented, R&D vs. repetitive construction, Cost crashing emphasis in CPM.']
      },
      {
        id: 'bec501-m5-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Draw the project network diagram for a given set of activities with (t_o, t_m, t_p), compute t_e, find the Critical Path, and calculate total project duration.',
        answerOutline: ['Compute t_e = (t_o+4t_m+t_p)/6 for each edge.', 'Perform Forward/Backward passes and highlight Slack=0 Critical Path.']
      }
    ],
    mcqs: [
      {
        id: 'bec501-m5-mcq1',
        question: 'In PERT, an activity with t_o = 2, t_m = 5, and t_p = 14 days has expected time t_e =',
        options: ['5 days', '6 days', '7 days', '8 days'],
        correctIndex: 1,
        explanation: 't_e = (2 + 4*5 + 14) / 6 = 36 / 6 = 6 days.'
      },
      {
        id: 'bec501-m5-mcq2',
        question: 'All activities lying on the Critical Path of a CPM network have Total Slack equal to:',
        options: ['Infinite', 'Zero', 'Negative 1', '10 days'],
        correctIndex: 1,
        explanation: 'By definition, Critical Path activities have LS - ES = 0.'
      },
      {
        id: 'bec501-m5-mcq3',
        question: 'Which technique uses three time estimates (Optimistic, Most Likely, Pessimistic)?',
        options: ['CPM', 'PERT', 'Gantt Bar Chart', 'FIFO Queue'],
        correctIndex: 1,
        explanation: 'PERT models uncertainty via Beta-distributed 3-time estimates.'
      },
      {
        id: 'bec501-m5-mcq4',
        question: 'A dashed arrow with zero duration inserted in an AOA network solely to preserve precedence logic is called a:',
        options: ['Critical path', 'Dummy activity', 'Milestone lag', 'Loop edge'],
        correctIndex: 1,
        explanation: 'Dummy activities enforce logical dependencies without consuming time or resources.'
      }
    ],
    resources: [
      {
        id: 'bec501-m5-r1',
        title: 'VTUGO BEC501 Page (Module 5 Notes)',
        kind: 'External Link',
        description: 'External VTU study resource portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/technological-innovation-and-management-entrepreneurship-bec501',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m5-r-pdf1',
        title: 'BEC501 Module 5 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 5 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1IjkI3uGx6_eblnE7UyYO8plzUYzwC-tj',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m5-r-pdf2',
        title: 'BEC501 Module 5 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 5 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1adCKMqW6NkuGH5pkr7XAwS6bHJLGdPDF',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec501-m5-r2',
        title: 'Printable Module 5 Study Handout',
        kind: 'Authorized PDF',
        description: 'Business Plan, Project Report & PERT/CPM formula sheet.',
        url: '/api/subjects/BEC501/modules/5/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },

  // ===================== BEC502: DIGITAL SIGNAL PROCESSING =====================
  {
    id: 'BEC502-M1',
    subjectCode: 'BEC502',
    moduleNumber: 1,
    unitLabel: 'Module',
    title: 'Introduction to Signals, Frequency Concepts & Discrete-Time LTI Systems',
    introduction:
      'Module 1 introduces Digital Signal Processing fundamentals: sampling and frequency ambiguity in discrete-time sinusoids, classification of signals and systems, linear convolution, correlation, and difference-equation analysis of LTI systems.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1ty5ssAu3lPlNXMHAYMxtgxEgYhWqWcC4',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC502)',
    topics: [
      {
        id: 'bec502-m1-t1',
        number: '1.1',
        title: 'Frequency in Continuous vs. Discrete-Time Signals & Sampling',
        summary: 'Analog frequency F/Omega vs. normalized digital frequency f/omega, periodicity of discrete sinusoids, and aliasing.',
        explanation: [
          'In continuous time, x_a(t) = A cos(2*pi*F*t + theta) has distinct frequencies for every F in (-inf, +inf) and is always periodic with T_p = 1/F. When sampled at rate F_s = 1/T_s, we obtain x[n] = A cos(2*pi*(F/F_s)*n + theta) = A cos(omega*n + theta), where omega = 2*pi*f = 2*pi*F/F_s is the normalized angular frequency (radians/sample).',
          'Unlike continuous sinusoids, discrete-time sinusoids are periodic ONLY if f = k/N is a rational number (where N is the fundamental period in samples). Furthermore, discrete-time frequencies separated by integer multiples of 2*pi are indistinguishable (e^{j(omega + 2*pi*k)n} = e^{j*omega*n}), bounding unique digital frequencies to [-pi, +pi].',
          'By the Nyquist-Shannon Sampling Theorem, an analog signal bandlimited to F_max is uniquely recoverable from its samples if F_s >= 2*F_max. Violation causes high frequencies to fold back into [-F_s/2, F_s/2], producing aliasing distortion.'
        ],
        definitions: [
          { term: 'Normalized Frequency (omega)', definition: 'Digital angular frequency omega = 2*pi*F / F_s in radians per sample, unique over [-pi, pi].' },
          { term: 'Aliasing', definition: 'Irreversible spectral overlap occurring when sampling rate F_s < 2*F_max, causing high-frequency components to masquerade as lower frequencies.' }
        ],
        terminology: ['Nyquist Rate', 'Folding Frequency (Fs/2)', 'Rational Periodicity', 'Anti-Aliasing Filter'],
        workedExample: {
          problem: 'An analog signal x_a(t) = 3 cos(100*pi*t) + 2 cos(300*pi*t) is sampled at F_s = 200 Hz. Determine the discrete-time signal and identify any aliasing.',
          solutionSteps: [
            '1. Analog frequencies: F_1 = 50 Hz, F_2 = 150 Hz. Nyquist rate = 2 * 150 = 300 Hz.',
            '2. Since F_s = 200 Hz < 300 Hz, F_2 = 150 Hz > F_s/2 (100 Hz) will alias.',
            '3. Alias of 150 Hz: |150 - 200| = 50 Hz (omega_2 = 2*pi*(150/200) = 1.5*pi = -0.5*pi -> cos(0.5*pi*n)).',
            '4. Wait: 50 Hz gives omega_1 = 2*pi*(50/200) = pi/2. 150 Hz gives omega_2 = 3*pi/2 -> cos(3*pi*n/2) = cos(-pi*n/2) = cos(pi*n/2)!',
            '5. Therefore x[n] = 3 cos(pi*n/2) + 2 cos(pi*n/2) = 5 cos(pi*n/2).'
          ],
          answer: 'x[n] = 5 cos(pi*n/2); the 150 Hz component aliases onto 50 Hz.'
        },
        applications: [
          'Audio ADC front-ends using 44.1 kHz / 48 kHz sampling with analog anti-aliasing lowpass filters.'
        ],
        examTips: [
          'Always verify rational f = k/N before claiming a discrete-time sequence is periodic (e.g., cos(2n) is NOT periodic because 2/(2*pi) = 1/pi is irrational).'
        ]
      },
      {
        id: 'bec502-m1-t2',
        number: '1.2',
        title: 'Discrete-Time LTI Systems, Linear Convolution & Difference Equations',
        summary: 'Linearity, Time-Invariance, Causality, BIBO Stability, impulse response h[n], and LCCDE solution.',
        explanation: [
          'A discrete-time system is Linear if it satisfies superposition (additivity + homogeneity) and Time-Invariant if shifting the input by k samples shifts the output identically by k samples. Any Linear Time-Invariant (LTI) system is completely characterized by its unit impulse response h[n] = T{delta[n]}.',
          'For an arbitrary input x[n], the zero-state output is the Linear Convolution sum: y[n] = x[n] * h[n] = Sum_{k=-inf}^{inf} x[k] h[n-k]. Causality requires h[n] = 0 for n < 0. BIBO stability holds if and only if the impulse response is absolutely summable: Sum_{n=-inf}^{inf} |h[n]| < infinity.',
          'Causal LTI systems described by Linear Constant-Coefficient Difference Equations (LCCDE) y[n] = -Sum a_k y[n-k] + Sum b_m x[n-m] have total response y[n] = y_zi[n] (zero-input) + y_zs[n] (zero-state), or equivalently Natural + Forced response.'
        ],
        definitions: [
          { term: 'BIBO Stability', definition: 'Every bounded input (|x[n]| <= M_x < inf) produces a bounded output (|y[n]| <= M_y < inf), equivalent to Sum |h[n]| < inf.' },
          { term: 'Cross-Correlation', definition: 'Measure of similarity r_xy[l] = Sum x[n] y[n-l] used for radar echo delay estimation and matched filtering.' }
        ],
        terminology: ['Superposition', 'Impulse Response', 'Linear Convolution', 'FIR vs. IIR', 'LCCDE'],
        derivations: [
          {
            title: 'Convolution Sum Derivation from Sifting Property',
            steps: [
              'Represent input via sifting property: x[n] = Sum_{k=-inf}^{inf} x[k] * delta[n - k].',
              'Apply system operator T: y[n] = T{ Sum_k x[k] delta[n - k] }.',
              'By Linearity: y[n] = Sum_k x[k] * T{ delta[n - k] }.',
              'By Time-Invariance: T{ delta[n - k] } = h[n - k].',
              'Hence y[n] = Sum_{k=-inf}^{inf} x[k] h[n - k] = x[n] * h[n].'
            ]
          }
        ],
        workedExample: {
          problem: 'Compute the linear convolution y[n] = x[n] * h[n] for x[n] = {1, 2, 3} (n=0,1,2) and h[n] = {1, -1, 2} (n=0,1,2).',
          solutionSteps: [
            'Length of y[n] = L + M - 1 = 3 + 3 - 1 = 5 samples (n = 0..4).',
            'y[0] = 1*1 = 1',
            'y[1] = 1*(-1) + 2*1 = 1',
            'y[2] = 1*2 + 2*(-1) + 3*1 = 3',
            'y[3] = 2*2 + 3*(-1) = 1',
            'y[4] = 3*2 = 6'
          ],
          answer: 'y[n] = {1, 1, 3, 1, 6} for n = 0, 1, 2, 3, 4.'
        },
        applications: [
          'Echo cancellation, channel equalization, and seismic/sonar target delay correlation.'
        ],
        examTips: [
          'Always double-check convolution output length N_y = L + M - 1 and verify sum(y) = sum(x) * sum(h) as a quick arithmetic check (here 6 * 2 = 12, and 1+1+3+1+6 = 12!).'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec502-m1-d1',
        topicId: 'bec502-m1-t1',
        title: 'DSP Acquisition Chain & Nyquist Sampling Spectrum',
        type: 'Signal Flow',
        caption: 'Analog pre-filter -> ADC sampler -> DSP processor -> DAC -> Reconstruction filter alongside aliasing vs. Nyquist spectra.',
        labels: ['Anti-Alias LPF', 'Sampler T_s', 'x[n]', 'Nyquist Fs >= 2Fm', 'Aliasing Overlap'],
        kind: 'svg',
        diagramKey: 'bec502-sampling-chain',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC502 Syllabus)'
      },
      {
        id: 'bec502-m1-d2',
        topicId: 'bec502-m1-t2',
        title: 'Discrete-Time LTI Convolution & Difference Equation Structure',
        type: 'Block Diagram',
        caption: 'Direct realization of LCCDE showing unit delay elements z^-1, feedback coefficients a_k, and feedforward coefficients b_m.',
        labels: ['x[n]', 'z^-1 Delay', 'b_m', '-a_k', 'y[n]'],
        kind: 'svg',
        diagramKey: 'bec502-lti-lccde',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC502 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec502-m1-f1',
        name: 'Linear Convolution Sum',
        latex: 'y[n] = x[n] * h[n] = \\sum_{k=-\\infty}^{\\infty} x[k]\\,h[n-k]',
        plainText: 'y[n] = sum_{k=-inf}^{inf} x[k] * h[n-k]',
        variables: [
          { symbol: 'x[n]', meaning: 'Discrete-time input sequence' },
          { symbol: 'h[n]', meaning: 'Unit impulse response of LTI system' }
        ],
        explanation: 'Computes exact zero-state output of any discrete-time LTI system.',
        application: 'Filtering noisy sensor signals through a finite-impulse-response kernel.'
      },
      {
        id: 'bec502-m1-f2',
        name: 'BIBO Stability Condition',
        latex: 'S = \\sum_{n=-\\infty}^{\\infty} |h[n]| < \\infty',
        plainText: 'Sum |h[n]| < infinity',
        variables: [{ symbol: 'h[n]', meaning: 'Unit impulse response' }],
        explanation: 'Necessary and sufficient condition for bounded-input bounded-output stability.',
        application: 'Checking stability of recursive digital filters.'
      }
    ],
    importantPoints: [
      'Sum-of-output check for convolution: sum(y[n]) = sum(x[n]) * sum(h[n]).',
      'Discrete sinusoid cos(omega*n) is periodic iff omega / (2*pi) is rational.',
      'All causal FIR systems with bounded coefficients are unconditionally BIBO stable.'
    ],
    examQuestions: [
      {
        id: 'bec502-m1-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'State the necessary and sufficient condition for BIBO stability of a discrete-time LTI system.',
        answerOutline: ['The impulse response must be absolutely summable: Sum_{n=-inf}^{inf} |h[n]| < infinity.']
      },
      {
        id: 'bec502-m1-q2',
        marks: 5,
        type: 'Numerical',
        question: 'Test whether y[n] = x[n^2] is linear, time-invariant, causal, and stable.',
        answerOutline: ['Linear: Yes', 'Time-invariant: No (time-warping)', 'Causal: No (depends on future samples for n > 1)', 'Stable: Yes']
      },
      {
        id: 'bec502-m1-q3',
        marks: 10,
        type: 'Derivation',
        question: 'Derive the convolution sum for a discrete-time LTI system and compute x[n]*h[n] for x[n] = (0.5)^n u[n] and h[n] = u[n].',
        answerOutline: ['Derive using sifting + linearity + time-invariance.', 'Evaluate geometric sum for n >= 0: y[n] = 2(1 - (0.5)^{n+1}) u[n].']
      }
    ],
    mcqs: [
      {
        id: 'bec502-m1-mcq1',
        question: 'Which discrete-time sequence is NOT periodic?',
        options: ['cos(0.25*pi*n)', 'sin(3*pi*n/4)', 'cos(2*n)', 'exp(j*pi*n/3)'],
        correctIndex: 2,
        explanation: 'For cos(2n), f = 2/(2*pi) = 1/pi is irrational, so no integer N satisfies 2*N = 2*pi*k.'
      },
      {
        id: 'bec502-m1-mcq2',
        question: 'If x[n] has length 5 and h[n] has length 4, the linear convolution y[n] has length:',
        options: ['5', '8', '9', '20'],
        correctIndex: 1,
        explanation: 'Length of linear convolution = L + M - 1 = 5 + 4 - 1 = 8.'
      },
      {
        id: 'bec502-m1-mcq3',
        question: 'An LTI system with h[n] = (1.2)^n u[n] is:',
        options: ['Causal and BIBO stable', 'Causal and unstable', 'Non-causal and stable', 'Memoryless'],
        correctIndex: 1,
        explanation: 'h[n] = 0 for n < 0 (causal), but Sum |1.2|^n diverges to infinity (unstable).'
      },
      {
        id: 'bec502-m1-mcq4',
        question: 'What is the Nyquist sampling rate for an analog signal containing 1 kHz and 3.5 kHz tones?',
        options: ['3.5 kHz', '4.5 kHz', '7.0 kHz', '2.0 kHz'],
        correctIndex: 2,
        explanation: 'Nyquist rate = 2 * F_max = 2 * 3.5 kHz = 7.0 kHz.'
      }
    ],
    resources: [
      {
        id: 'bec502-m1-r1',
        title: 'VTUGO BEC502 Page (Digital Signal Processing)',
        kind: 'External Link',
        description: 'External VTU ECE study directory for DSP Module 1.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m1-r-pdf1',
        title: 'BEC502 Module 1 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 1 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1ty5ssAu3lPlNXMHAYMxtgxEgYhWqWcC4',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m1-r-pdf2',
        title: 'BEC502 Module 1 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 1 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1jnsSvQKLjTDdgTj48TcfzgZwdYCz0Hjk',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m1-r2',
        title: 'Printable Module 1 DSP Handout',
        kind: 'Authorized PDF',
        description: 'Complete definitions, convolution derivation, and exam question outlines.',
        url: '/api/subjects/BEC502/modules/1/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      },
      {
        id: 'bec502-m1-r3',
        title: 'NPTEL Digital Signal Processing Lecture Archive',
        kind: 'Video Lecture',
        description: 'Open-access IIT video lectures covering discrete-time signals and LTI systems.',
        url: 'https://nptel.ac.in/courses/117102060',
        attribution: 'NPTEL · IIT Delhi'
      }
    ]
  },
  {
    id: 'BEC502-M2',
    subjectCode: 'BEC502',
    moduleNumber: 2,
    unitLabel: 'Module',
    title: 'Z-Transforms, Discrete Fourier Transform (DFT) & Circular Convolution',
    introduction:
      'Module 2 transitions from time-domain difference equations to the Z-domain (ROC, poles/zeros, system functions, inverse Z-transform) and introduces the N-point Discrete Fourier Transform (DFT), DFT matrix transformation, and circular convolution.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1DYqukXtOquCpRGLpd8UENWU1mkY9Q7bq',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC502)',
    topics: [
      {
        id: 'bec502-m2-t1',
        number: '2.1',
        title: 'The Z-Transform, Region of Convergence (ROC) & System Stability',
        summary: 'Bilateral/unilateral Z-transform, ROC rules, pole-zero plots, and causal stability inside the unit circle.',
        explanation: [
          'The bilateral Z-transform maps a discrete sequence x[n] into a complex frequency function X(z) = Sum_{n=-inf}^{inf} x[n] z^{-n}. The set of complex values z for which this sum converges is the Region of Convergence (ROC).',
          'Key ROC properties: (1) ROC is a ring or disk in the z-plane centered at the origin and contains NO poles; (2) For finite-duration sequences, ROC is the entire z-plane (possibly excluding 0 and/or inf); (3) For right-sided (causal) sequences, ROC is |z| > r_max (exterior of a circle); (4) An LTI system is BIBO stable iff the ROC of H(z) includes the unit circle |z| = 1. Combining causality and stability requires all poles of H(z) to lie strictly inside the unit circle (|p_k| < 1).'
        ],
        definitions: [
          { term: 'Region of Convergence (ROC)', definition: 'Set of complex z where Sum |x[n] z^{-n}| < infinity; essential to uniquely invert X(z).' },
          { term: 'Unit Circle Stability Criterion', definition: 'A causal LTI system is BIBO stable if and only if every pole of H(z) satisfies |p_k| < 1.' }
        ],
        terminology: ['ROC', 'Pole-Zero Plot', 'Unit Circle', 'Partial Fraction Expansion', 'Contour Integration'],
        workedExample: {
          problem: 'Find the Z-transform and ROC of x[n] = (0.6)^n u[n] - (1.5)^n u[-n-1].',
          solutionSteps: [
            '1. Z{(0.6)^n u[n]} = 1 / (1 - 0.6 z^{-1}), ROC_1: |z| > 0.6.',
            '2. Z{-(1.5)^n u[-n-1]} = 1 / (1 - 1.5 z^{-1}), ROC_2: |z| < 1.5.',
            '3. Combined ROC = ROC_1 intersect ROC_2 => 0.6 < |z| < 1.5 (includes unit circle |z|=1, hence sequence is two-sided and stable).'
          ],
          answer: 'X(z) = 1/(1 - 0.6 z^-1) + 1/(1 - 1.5 z^-1), ROC: 0.6 < |z| < 1.5.'
        },
        applications: [
          'Analyzing digital IIR resonator stability and notch filter pole-zero placement.'
        ],
        examTips: [
          'NEVER write a Z-transform without explicitly stating its ROC—two different sequences (a^n u[n] vs -a^n u[-n-1]) share the exact same algebraic expression!'
        ]
      },
      {
        id: 'bec502-m2-t2',
        number: '2.2',
        title: 'Introduction to DFT, Linear Transformation Matrix & Circular Convolution',
        summary: 'Sampling DTFT to obtain N-point DFT, twiddle factor W_N, matrix form X = W_N x, and N-point circular convolution.',
        explanation: [
          'While the DTFT X(e^{j*omega}) is continuous in frequency omega, computers require discrete frequency samples. Sampling X(e^{j*omega}) uniformly at N points omega_k = 2*pi*k/N yields the N-point Discrete Fourier Transform (DFT): X[k] = Sum_{n=0}^{N-1} x[n] W_N^{kn}, where W_N = e^{-j 2*pi/N} is the twiddle factor.',
          'In matrix notation, X = W_N x where W_N is an N x N symmetric Vandermonde matrix with orthogonal columns (W_N^{-1} = (1/N) W_N^*).',
          'Multiplying two N-point DFTs X_1[k] * X_2[k] corresponds in the time domain to N-point Circular Convolution: y[n] = Sum_{m=0}^{N-1} x_1[m] x_2[(n - m) mod N], visualized via concentric circles or circulant matrices.'
        ],
        definitions: [
          { term: 'Twiddle Factor (W_N)', definition: 'Primitive N-th root of unity W_N = e^{-j 2*pi / N} exhibiting periodicity W_N^{k+N} = W_N^k and symmetry W_N^{k+N/2} = -W_N^k.' },
          { term: 'Circular Convolution', definition: 'Periodic convolution modulo N resulting from multiplying two N-point DFT spectra.' }
        ],
        terminology: ['N-point DFT', 'IDFT', 'Twiddle Factor Matrix', 'Modulo-N Indexing', 'Zero Padding'],
        workedExample: {
          problem: 'Compute the 4-point DFT of x[n] = {1, 2, 0, 1} using the DFT matrix.',
          solutionSteps: [
            '4-point matrix W_4 rows (W_4 = -j): [1,1,1,1], [1,-j,-1,j], [1,-1,1,-1], [1,j,-1,-j].',
            'X[0] = 1 + 2 + 0 + 1 = 4.',
            'X[1] = 1 - j(2) - 0 + j(1) = 1 - j.',
            'X[2] = 1 - 2 + 0 - 1 = -2.',
            'X[3] = 1 + j(2) - 0 - j(1) = 1 + j.'
          ],
          answer: 'X[k] = {4, 1 - j, -2, 1 + j}.'
        },
        applications: [
          'OFDM modulation/demodulation (using IDFT at transmitter and DFT at receiver) in 4G/5G and Wi-Fi.'
        ],
        examTips: [
          'To obtain Linear Convolution of lengths L and M using Circular Convolution, zero-pad both sequences to length N >= L + M - 1.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec502-m2-d1',
        topicId: 'bec502-m2-t1',
        title: 'Z-Plane Pole-Zero Map & Causal Stability ROC',
        type: 'Mathematical Plot',
        caption: 'Unit circle |z|=1, causal ROC |z|>|p_max| shaded, and pole locations showing stable vs. unstable behavior.',
        labels: ['Re(z)', 'Im(z)', '|z|=1 Unit Circle', 'Poles (x)', 'Zeros (o)', 'ROC'],
        kind: 'svg',
        diagramKey: 'bec502-zplane-roc',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC502 Syllabus)'
      },
      {
        id: 'bec502-m2-d2',
        topicId: 'bec502-m2-t2',
        title: '4-Point Circular Convolution Concentric Circle Method',
        type: 'Mathematical Plot',
        caption: 'Outer stationary sequence x1[m] and inner counter-clockwise/folded sequence x2[(n-m) mod N] illustrating cyclic wrap-around.',
        labels: ['m=0', 'm=1', 'm=2', 'm=3', 'Modulo-4 Shift'],
        kind: 'svg',
        diagramKey: 'bec502-circular-conv',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC502 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec502-m2-f1',
        name: 'N-Point DFT & IDFT Pair',
        latex: 'X[k] = \\sum_{n=0}^{N-1} x[n] W_N^{kn}, \\quad x[n] = \\frac{1}{N} \\sum_{k=0}^{N-1} X[k] W_N^{-kn}',
        plainText: 'X[k] = sum_{n=0}^{N-1} x[n] W_N^(kn); x[n] = (1/N) sum X[k] W_N^(-kn)',
        variables: [
          { symbol: 'W_N', meaning: 'exp(-j 2*pi / N), N-th root of unity' },
          { symbol: 'N', meaning: 'DFT transform block length' }
        ],
        explanation: 'Transforms N discrete time samples into N discrete frequency bins and vice versa.',
        application: 'Spectrum estimation and fast block filtering.'
      },
      {
        id: 'bec502-m2-f2',
        name: 'Bilateral Z-Transform',
        latex: 'X(z) = \\sum_{n=-\\infty}^{\\infty} x[n]\\,z^{-n}',
        plainText: 'X(z) = sum_{n=-inf}^{inf} x[n] z^(-n)',
        variables: [{ symbol: 'z', meaning: 'Complex variable r * exp(j*omega)' }],
        explanation: 'Generalizes DTFT onto the entire complex z-plane.',
        application: 'Solving LCCDEs and evaluating digital filter poles/zeros.'
      }
    ],
    importantPoints: [
      'A causal system is BIBO stable iff all poles lie strictly inside |z| = 1.',
      'In a 4-point DFT, X[3] = X*[1] whenever x[n] is purely real-valued.',
      'Circular convolution wraps out-of-bounds indices modulo N (time-domain aliasing if N < L + M - 1).'
    ],
    examQuestions: [
      {
        id: 'bec502-m2-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'State the relationship between DTFT and N-point DFT.',
        answerOutline: ['The N-point DFT equals the DTFT sampled at N equally spaced frequencies omega_k = 2*pi*k/N around the unit circle.']
      },
      {
        id: 'bec502-m2-q2',
        marks: 5,
        type: 'Numerical',
        question: 'Compute the 4-point circular convolution of x1[n] = {1, 2, 2, 1} and x2[n] = {1, -1, 0, 2}.',
        answerOutline: ['Use circulant matrix or concentric circle method.', 'y[n] = {4, 3, 2, 3}.']
      },
      {
        id: 'bec502-m2-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Find the inverse Z-transform of X(z) = 1 / ((1 - 0.5 z^-1)(1 - 0.25 z^-1)) for all three possible ROCs.',
        answerOutline: ['Partial fractions: 2/(1 - 0.5 z^-1) - 1/(1 - 0.25 z^-1).', 'Evaluate for |z|>0.5 (causal), |z|<0.25 (anti-causal), and 0.25<|z|<0.5 (two-sided).']
      }
    ],
    mcqs: [
      {
        id: 'bec502-m2-mcq1',
        question: 'What is the value of the twiddle factor W_4^2?',
        options: ['1', '-1', 'j', '-j'],
        correctIndex: 1,
        explanation: 'W_4^2 = exp(-j * 2*pi * 2 / 4) = exp(-j*pi) = -1.'
      },
      {
        id: 'bec502-m2-mcq2',
        question: 'For a right-sided causal sequence, the ROC of its Z-transform is:',
        options: ['Inside a circle |z| < r', 'Outside a circle |z| > r_max', 'Only at z = 0', 'An annulus r1 < |z| < r2'],
        correctIndex: 1,
        explanation: 'Right-sided sequences converge outside the circle defined by the outermost pole.'
      },
      {
        id: 'bec502-m2-mcq3',
        question: 'To avoid time-domain aliasing when computing linear convolution of two 5-point sequences via DFT, the minimum DFT size N is:',
        options: ['5', '8', '9', '10'],
        correctIndex: 2,
        explanation: 'Minimum DFT size N >= L + M - 1 = 5 + 5 - 1 = 9.'
      },
      {
        id: 'bec502-m2-mcq4',
        question: 'Direct computation of an N-point DFT requires approximately how many complex multiplications?',
        options: ['N', 'N log2 N', 'N^2', '2^N'],
        correctIndex: 2,
        explanation: 'Direct matrix-vector DFT requires N^2 complex multiplications and N(N-1) complex additions.'
      }
    ],
    resources: [
      {
        id: 'bec502-m2-r1',
        title: 'VTUGO BEC502 Page (Module 2 Notes)',
        kind: 'External Link',
        description: 'External VTU ECE study directory.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m2-r-pdf1',
        title: 'BEC502 Module 2 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 2 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1DYqukXtOquCpRGLpd8UENWU1mkY9Q7bq',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m2-r-pdf2',
        title: 'BEC502 Module 2 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 2 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=14G5qmYkF-wBVh2K9B2AZYdwuHFHSX2Fh',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m2-r2',
        title: 'Printable Module 2 DSP Handout',
        kind: 'Authorized PDF',
        description: 'Z-Transform ROC rules, DFT matrix & circular convolution sheet.',
        url: '/api/subjects/BEC502/modules/2/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC502-M3',
    subjectCode: 'BEC502',
    moduleNumber: 3,
    unitLabel: 'Module',
    title: 'DFT Properties, Linear Filtering (Overlap-Add/Save) & Radix-2 FFT',
    introduction:
      'Module 3 covers essential DFT symmetry and Parseval theorems, block convolution of long sequences via Overlap-Save and Overlap-Add methods, and the Radix-2 Decimation-in-Time (DIT) and Decimation-in-Frequency (DIF) Fast Fourier Transform algorithms.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=18U97vmuBqFUD5-pzDSZlNpKPNA2Rr20C',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC502)',
    topics: [
      {
        id: 'bec502-m3-t1',
        number: '3.1',
        title: 'DFT Properties & Long-Sequence Linear Filtering (Overlap-Save & Overlap-Add)',
        summary: 'Circular shift, symmetry for real sequences, Parseval’s relation, and block-based fast convolution.',
        explanation: [
          'Key DFT properties include Periodicity, Linearity, Circular Time/Frequency Shifts, Complex Conjugate Symmetry (for real x[n], X[N-k] = X*[k]), Circular Convolution in time <-> multiplication in frequency, and Parseval’s Energy Theorem: Sum |x[n]|^2 = (1/N) Sum |X[k]|^2.',
          'When filtering a continuous/very long input stream x[n] with an M-tap FIR filter h[n], computing one giant DFT is impractical. Overlap-Save and Overlap-Add partition x[n] into manageable blocks of size L and apply N-point FFTs with N = L + M - 1.',
          'In Overlap-Save, each N-point input block overlaps the previous block by M-1 samples; after N-point circular convolution, the first M-1 corrupted (aliased) samples are discarded and the remaining L samples are concatenated. In Overlap-Add, each block takes L fresh samples padded with M-1 zeros; the M-1 tails of adjacent output blocks are added together.'
        ],
        definitions: [
          { term: 'Overlap-Save Method', definition: 'Block convolution overlapping M-1 input samples per block and discarding the first M-1 aliased output samples.' },
          { term: 'Overlap-Add Method', definition: 'Block convolution zero-padding L-sample blocks to N = L+M-1 and adding overlapping M-1 output tails.' }
        ],
        terminology: ['Parseval Theorem', 'Conjugate Symmetry', 'Bit-Reversal', 'Block Convolution'],
        workedExample: {
          problem: 'Explain why Overlap-Save discards the first M-1 output samples of each N-point circular convolution block.',
          solutionSteps: [
            '1. Circular convolution wraps indices modulo N.',
            '2. For n = 0, 1, ..., M-2, the impulse response h[k] of length M wraps around to multiply uninitialized or future block samples.',
            '3. Because the preceding M-1 samples were placed at the start of the current N-point block, positions n = M-1 to N-1 match linear convolution exactly, while n = 0 to M-2 suffer wrap-around aliasing and are discarded.'
          ],
          answer: 'The first M-1 outputs contain circular wrap-around aliasing and are discarded; the remaining L = N - M + 1 samples are exact.'
        },
        applications: [
          'Real-time audio convolution reverb and software-defined radio (SDR) channelization.'
        ],
        examTips: [
          'Always clearly show the zero-padding vs. input-overlapping step when solving numerical Overlap-Add / Overlap-Save problems.'
        ]
      },
      {
        id: 'bec502-m3-t2',
        number: '3.2',
        title: 'Radix-2 Fast Fourier Transform (DIT-FFT & DIF-FFT)',
        summary: 'Divide-and-conquer reduction from O(N^2) to O(N log2 N), butterfly diagrams, and bit-reversed addressing.',
        explanation: [
          'The Cooley-Tukey Radix-2 FFT exploits periodicity (W_N^{k+N} = W_N^k) and symmetry (W_N^{k+N/2} = -W_N^k) of twiddle factors when N = 2^nu. This reduces complex multiplications from N^2 to (N/2) log2(N) and complex additions from N(N-1) to N log2(N). For N = 1024, that is a >200x speedup!',
          'In Decimation-in-Time (DIT-FFT), x[n] is recursively split into even-indexed and odd-indexed subsequences. The input x[n] is supplied in bit-reversed order (e.g., for N=8: 0,4,2,6,1,5,3,7) and the output X[k] emerges in natural order. Each butterfly computes A + W_N^r B and A - W_N^r B.',
          'In Decimation-in-Frequency (DIF-FFT), X[k] is split into even/odd frequency bins; input is in natural order and output emerges in bit-reversed order, with twiddle multiplication occurring after subtraction in each butterfly.'
        ],
        definitions: [
          { term: 'In-Place Computation', definition: 'Butterfly outputs overwrite the exact memory slots holding the two inputs, minimizing RAM footprint.' },
          { term: 'Speedup Factor', definition: 'Ratio N^2 / ((N/2) log2 N) = 2N / log2 N measuring multiplicative reduction over direct DFT.' }
        ],
        terminology: ['DIT-FFT', 'DIF-FFT', 'Butterfly Stage', 'Bit-Reversed Order', 'In-Place Algorithm'],
        derivations: [
          {
            title: 'Radix-2 DIT-FFT Decomposition Derivation',
            steps: [
              'Split X[k] = Sum_{n=0}^{N-1} x[n] W_N^{nk} into even (n=2r) and odd (n=2r+1) terms.',
              'X[k] = Sum_{r=0}^{N/2-1} x[2r] W_N^{2rk} + W_N^k Sum_{r=0}^{N/2-1} x[2r+1] W_N^{2rk}.',
              'Note W_N^2 = W_{N/2}, so X[k] = G[k] + W_N^k H[k], where G[k], H[k] are (N/2)-point DFTs.',
              'Using periodicity G[k+N/2]=G[k] and W_N^{k+N/2} = -W_N^k: X[k + N/2] = G[k] - W_N^k H[k].'
            ]
          }
        ],
        workedExample: {
          problem: 'Calculate the multiplicative speedup of a 1024-point Radix-2 FFT over a direct DFT.',
          solutionSteps: [
            'Direct DFT complex multiplications = N^2 = 1024^2 = 1,048,576.',
            'FFT complex multiplications = (N/2) * log2(N) = 512 * 10 = 5,120.',
            'Speedup = 1,048,576 / 5,120 = 204.8x.'
          ],
          answer: '5,120 complex multiplications (204.8x reduction).'
        },
        applications: [
          '5G NR OFDM symbol processing, JPEG/MP3 spectral transforms, and radar Doppler FFTs.'
        ],
        examTips: [
          'Draw the complete 8-point DIT-FFT signal flow graph with exact twiddle factors W_8^0, W_8^1, W_8^2, W_8^3 and -1 multipliers on bottom legs!'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec502-m3-d1',
        topicId: 'bec502-m3-t2',
        title: '8-Point Radix-2 DIT-FFT Signal Flow Butterfly Diagram',
        type: 'Signal Flow',
        caption: 'Three butterfly stages (log2 8 = 3) taking bit-reversed inputs x[0,4,2,6,1,5,3,7] to natural-order frequency bins X[0..7].',
        labels: ['Bit-Reversed Input', 'Stage 1 (2-pt)', 'Stage 2 (4-pt)', 'Stage 3 (8-pt)', 'Twiddle W_8^r', 'X[0..7]'],
        kind: 'svg',
        diagramKey: 'bec502-8pt-fft',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC502 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec502-m3-f1',
        name: 'Radix-2 DIT Butterfly Equations',
        latex: 'X[k] = G[k] + W_N^k H[k], \\quad X\\left[k+\\tfrac{N}{2}\\right] = G[k] - W_N^k H[k]',
        plainText: 'X[k] = G[k] + W_N^k H[k]; X[k+N/2] = G[k] - W_N^k H[k]',
        variables: [
          { symbol: 'G[k]', meaning: '(N/2)-point DFT of even-indexed samples' },
          { symbol: 'H[k]', meaning: '(N/2)-point DFT of odd-indexed samples' }
        ],
        explanation: 'Core computational kernel enabling in-place O(N log2 N) FFT evaluation.',
        application: 'DSP processor hardware MAC pipelines.'
      },
      {
        id: 'bec502-m3-f2',
        name: 'Parseval’s Relation for DFT',
        latex: '\\sum_{n=0}^{N-1} |x[n]|^2 = \\frac{1}{N} \\sum_{k=0}^{N-1} |X[k]|^2',
        plainText: 'sum |x[n]|^2 = (1/N) sum |X[k]|^2',
        variables: [{ symbol: 'N', meaning: 'DFT length' }],
        explanation: 'Conserves total signal energy between time and DFT frequency domains.',
        application: 'Verifying correctness of computed FFT magnitudes.'
      }
    ],
    importantPoints: [
      'DIT-FFT: bit-reversed input -> natural output. DIF-FFT: natural input -> bit-reversed output.',
      'Number of stages for N-point Radix-2 FFT is log2(N), with N/2 butterflies per stage.',
      'To compute IDFT using an FFT block: conjugate input, run forward FFT, conjugate output, divide by N.'
    ],
    examQuestions: [
      {
        id: 'bec502-m3-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'List the bit-reversed input order for an 8-point DIT-FFT.',
        answerOutline: ['x[0], x[4], x[2], x[6], x[1], x[5], x[3], x[7].']
      },
      {
        id: 'bec502-m3-q2',
        marks: 5,
        type: 'Short Answer',
        question: 'Compare Overlap-Save and Overlap-Add block filtering methods.',
        answerOutline: ['Input blocking (overlapping M-1 vs zero-padding M-1)', 'Output assembly (discarding M-1 vs adding M-1 tails).']
      },
      {
        id: 'bec502-m3-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Draw the 8-point Radix-2 DIT-FFT flow graph and compute X[k] for x[n] = {1, 1, 1, 1, 0, 0, 0, 0}.',
        answerOutline: ['Draw 3-stage butterfly diagram.', 'Evaluate stage-by-stage: X[0]=4, X[1]=1-j2.414, X[2]=0, X[3]=1-j0.414, X[4]=0, X[5]=1+j0.414, X[6]=0, X[7]=1+j2.414.']
      }
    ],
    mcqs: [
      {
        id: 'bec502-m3-mcq1',
        question: 'How many butterfly stages are present in a 64-point Radix-2 FFT?',
        options: ['4', '6', '8', '32'],
        correctIndex: 1,
        explanation: 'Number of stages = log2(64) = 6 stages.'
      },
      {
        id: 'bec502-m3-mcq2',
        question: 'In a DIF-FFT algorithm, the output sequence X[k] appears in:',
        options: ['Natural order', 'Bit-reversed order', 'Descending order', 'Prime-indexed order'],
        correctIndex: 1,
        explanation: 'DIF-FFT takes natural-order input x[n] and produces bit-reversed output X[k].'
      },
      {
        id: 'bec502-m3-mcq3',
        question: 'In Overlap-Add filtering with block length L=6 and filter length M=3, each block is zero-padded to size:',
        options: ['6', '7', '8', '9'],
        correctIndex: 2,
        explanation: 'N = L + M - 1 = 6 + 3 - 1 = 8.'
      },
      {
        id: 'bec502-m3-mcq4',
        question: 'How many complex additions are needed in a 16-point Radix-2 FFT?',
        options: ['16', '32', '64', '256'],
        correctIndex: 2,
        explanation: 'Complex additions = N * log2(N) = 16 * 4 = 64.'
      }
    ],
    resources: [
      {
        id: 'bec502-m3-r1',
        title: 'VTUGO BEC502 Page (Module 3 Notes)',
        kind: 'External Link',
        description: 'External VTU study resource portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m3-r-pdf1',
        title: 'BEC502 Module 3 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 3 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=18U97vmuBqFUD5-pzDSZlNpKPNA2Rr20C',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m3-r-pdf2',
        title: 'BEC502 Module 3 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 3 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1v7R9ztBtrJjfBsAonW8YUIUHE6jHK3Sj',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m3-r2',
        title: 'Printable Module 3 DSP Handout',
        kind: 'Authorized PDF',
        description: 'FFT butterfly derivations, Overlap-Save/Add, and solved 8-point FFT.',
        url: '/api/subjects/BEC502/modules/3/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC502-M4',
    subjectCode: 'BEC502',
    moduleNumber: 4,
    unitLabel: 'Module',
    title: 'Design & Realization of FIR Digital Filters',
    introduction:
      'Module 4 focuses on Finite Impulse Response (FIR) filters: linear-phase symmetry conditions, Gibbs phenomenon, window design methods (Rectangular, Bartlett, Hanning, Hamming, Blackman), and Direct/Linear-Phase/Cascade FIR realization structures.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1TRyOmpeuChRYI9N52XjQYJP1kCU-CQ_V',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC502)',
    topics: [
      {
        id: 'bec502-m4-t1',
        number: '4.1',
        title: 'Linear-Phase FIR Characteristics & Window Design Methods',
        summary: 'Symmetric/antisymmetric impulse responses, constant group delay, Gibbs oscillation, and Hamming/Hanning/Blackman windows.',
        explanation: [
          'FIR filters have finite impulse response h[n] (n = 0..N-1) and non-recursive difference equations y[n] = Sum_{k=0}^{N-1} h[k] x[n-k]. Because all poles sit at z = 0, FIR filters are always BIBO stable and can achieve exact linear phase—meaning zero phase distortion across the passband!',
          'Exact linear phase holds when h[n] = +/- h[N - 1 - n]. Symmetric impulse responses with odd N (Type I) support all filter types (LPF, HPF, BPF, BSF); even N symmetric (Type II) forces a zero at omega = pi (unsuitable for HPF); antisymmetric odd N (Type III) forces zeros at 0 and pi.',
          'The ideal brick-wall filter h_d[n] is infinite and non-causal. Truncating it with a Rectangular window introduces Gibbs phenomenon (~9% overshoot and -13 dB first sidelobe). Smooth tapered windows—Hanning (-31 dB sidelobe), Hamming (-41 dB sidelobe), and Blackman (-57 dB sidelobe)—trade slightly wider transition bandwidth for dramatically improved stopband attenuation.'
        ],
        definitions: [
          { term: 'Group Delay', definition: 'Negative derivative of phase with respect to frequency; constant tau_g = (N-1)/2 samples for linear-phase FIR filters.' },
          { term: 'Gibbs Phenomenon', definition: 'Oscillatory ripples near passband/stopband discontinuities caused by abrupt truncation of an infinite Fourier series.' }
        ],
        terminology: ['Linear Phase', 'Symmetric Type I–IV', 'Hamming Window', 'Hanning Window', 'Blackman Window', 'Main-Lobe Width'],
        workedExample: {
          problem: 'Design an N = 5 linear-phase lowpass FIR filter with cutoff omega_c = pi/2 using a Rectangular window.',
          solutionSteps: [
            '1. Symmetry center alpha = (N-1)/2 = 2.',
            '2. Ideal LPF impulse response: h_d[n] = sin(omega_c*(n-2)) / (pi*(n-2)) for n != 2, and omega_c/pi for n = 2.',
            '3. At n = 2: h[2] = (pi/2)/pi = 0.5.',
            '4. At n = 1, 3: h[1] = h[3] = sin(pi/2)/(pi) = 1/pi = 0.3183.',
            '5. At n = 0, 4: h[0] = h[4] = sin(pi)/(2*pi) = 0.'
          ],
          answer: 'h[n] = {0, 0.3183, 0.5, 0.3183, 0}.'
        },
        applications: [
          'ECG biomedical filtering and telecommunications pulse-shaping filters requiring zero phase distortion.'
        ],
        examTips: [
          'Memorize the main-lobe width and peak sidelobe attenuation table for Rectangular, Bartlett, Hanning, Hamming, and Blackman windows.'
        ]
      },
      {
        id: 'bec502-m4-t2',
        number: '4.2',
        title: 'FIR Filter Realization Structures (Direct, Linear-Phase & Cascade)',
        summary: 'Tapped delay line (Direct Form), Linear-Phase folded multiplier-saving structure, and Cascade second-order sections.',
        explanation: [
          'The Direct-Form (transversal tapped-delay) FIR structure requires N-1 delay units, N multipliers, and N-1 adders.',
          'Exploiting linear-phase symmetry h[n] = h[N-1-n], we can pre-add symmetric delay taps x[n-k] + x[n-(N-1-k)] BEFORE multiplying by h[k]. This cuts the required hardware multipliers nearly in half: from N down to ceil(N/2), crucial for FPGA/ASIC DSP synthesis.',
          'Cascade realization factors H(z) into second-order sections (SOS) with real coefficients, minimizing finite-wordlength coefficient quantization sensitivity.'
        ],
        definitions: [
          { term: 'Linear-Phase Folded Structure', definition: 'Hardware-efficient FIR topology pairing symmetric taps before multiplication to halve multiplier count.' }
        ],
        terminology: ['Tapped Delay Line', 'Direct Form', 'Folded Linear-Phase', 'Cascade Form'],
        applications: [
          'Hardware-efficient MAC reduction in FPGA/ASIC digital up/down converters.'
        ],
        examTips: [
          'Draw separate Linear-Phase structures for N=odd (single middle tap) and N=even (all taps paired) when asked in VTU exams.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec502-m4-d1',
        topicId: 'bec502-m4-t1',
        title: 'FIR Window Functions & Folded Linear-Phase Realization',
        type: 'Circuit & Hardware',
        caption: 'Window taper shapes (Rectangular, Hamming, Blackman) and multiplier-halving linear-phase FIR realization block diagram.',
        labels: ['w[n]', 'Main Lobe', 'Sidelobe dB', 'z^-1 Delays', 'Symmetric Pre-Adder', 'h[k]'],
        kind: 'svg',
        diagramKey: 'bec502-fir-structure',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC502 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec502-m4-f1',
        name: 'Hamming Window Function',
        latex: 'w[n] = 0.54 - 0.46\\cos\\left(\\frac{2\\pi n}{N-1}\\right), \\quad 0 \\le n \\le N-1',
        plainText: 'w[n] = 0.54 - 0.46 cos(2*pi*n/(N-1))',
        variables: [{ symbol: 'N', meaning: 'Window length (filter taps)' }],
        explanation: 'Raised-cosine window achieving -41 dB first sidelobe attenuation (-53 dB stopband).',
        application: 'Standard speech and audio FIR lowpass filtering.'
      },
      {
        id: 'bec502-m4-f2',
        name: 'Ideal LPF Impulse Response',
        latex: 'h_d[n] = \\frac{\\sin\\left[\\omega_c(n - \\alpha)\\right]}{\\pi(n - \\alpha)}, \\quad \\alpha = \\frac{N-1}{2}',
        plainText: 'h_d[n] = sin(wc*(n-alpha)) / (pi*(n-alpha))',
        variables: [
          { symbol: '\\omega_c', meaning: 'Normalized cutoff frequency (rad/sample)' },
          { symbol: '\\alpha', meaning: 'Symmetry delay (N-1)/2' }
        ],
        explanation: 'Shifted sinc sequence multiplied by window w[n] to obtain causal FIR coefficients.',
        application: 'Window-based FIR filter synthesis.'
      }
    ],
    importantPoints: [
      'FIR filters have all poles at z=0 -> guaranteed stability.',
      'Type II (even N, symmetric) cannot implement a Highpass Filter because H(e^{j*pi}) = 0.',
      'Linear-phase folded realization reduces multipliers from N to ceil(N/2).'
    ],
    examQuestions: [
      {
        id: 'bec502-m4-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Why are FIR filters inherently BIBO stable?',
        answerOutline: ['Their impulse response is finite in duration and all system poles reside at the origin z = 0, well inside the unit circle.']
      },
      {
        id: 'bec502-m4-q2',
        marks: 5,
        type: 'Diagram-Based',
        question: 'Draw the Linear-Phase realization structure of an N=7 symmetric FIR filter and count the multipliers saved.',
        answerOutline: ['Draw 6 delay elements folded in half.', 'Multipliers drop from 7 (Direct Form) to 4 (Linear-Phase Form).']
      },
      {
        id: 'bec502-m4-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Design a 7-tap lowpass FIR filter with cutoff omega_c = pi/4 rad/sample using a Hamming window.',
        answerOutline: ['Compute alpha = 3, h_d[n] for n=0..6, Hamming weights w[n], and h[n] = h_d[n]*w[n].']
      }
    ],
    mcqs: [
      {
        id: 'bec502-m4-mcq1',
        question: 'Which window provides the highest stopband attenuation (~74 dB) at the cost of widest transition band?',
        options: ['Rectangular', 'Bartlett', 'Hanning', 'Blackman'],
        correctIndex: 3,
        explanation: 'Blackman window has main-lobe width 12*pi/N and peak sidelobe -57 dB (~74 dB stopband attenuation).'
      },
      {
        id: 'bec502-m4-mcq2',
        question: 'An N=9 linear-phase FIR filter has a constant group delay of:',
        options: ['4 samples', '4.5 samples', '8 samples', '9 samples'],
        correctIndex: 0,
        explanation: 'Group delay alpha = (N - 1)/2 = (9 - 1)/2 = 4 samples.'
      },
      {
        id: 'bec502-m4-mcq3',
        question: 'Which linear-phase FIR type ALWAYS has a zero at omega = pi and is therefore unsuitable for a Highpass filter?',
        options: ['Type I (odd N, symmetric)', 'Type II (even N, symmetric)', 'Type IV (even N, antisymmetric)', 'All FIR filters'],
        correctIndex: 1,
        explanation: 'Even-length symmetric FIR filters evaluate to zero at z = -1 (omega = pi).'
      },
      {
        id: 'bec502-m4-mcq4',
        question: 'How many multipliers are needed in a folded linear-phase realization of a symmetric 11-tap FIR filter?',
        options: ['11', '6', '5', '22'],
        correctIndex: 1,
        explanation: 'ceil(11 / 2) = 6 multipliers (5 paired taps + 1 center tap).'
      }
    ],
    resources: [
      {
        id: 'bec502-m4-r1',
        title: 'VTUGO BEC502 Page (Module 4 Notes)',
        kind: 'External Link',
        description: 'External VTU ECE study directory.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m4-r-pdf1',
        title: 'BEC502 Module 4 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 4 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1TRyOmpeuChRYI9N52XjQYJP1kCU-CQ_V',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m4-r-pdf2',
        title: 'BEC502 Module 4 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 4 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1xNNESPiEEEiZ7ZQKFX8vb9ALb3ImBIkq',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m4-r2',
        title: 'Printable Module 4 DSP Handout',
        kind: 'Authorized PDF',
        description: 'FIR window equations, comparison table, and realization schematics.',
        url: '/api/subjects/BEC502/modules/4/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC502-M5',
    subjectCode: 'BEC502',
    moduleNumber: 5,
    unitLabel: 'Module',
    title: 'Design & Realization of IIR Digital Filters',
    introduction:
      'Module 5 covers Infinite Impulse Response (IIR) filter synthesis via analog prototype conversion—Butterworth and Chebyshev analog filters, Impulse Invariant and Bilinear Transformations (with frequency pre-warping), and Direct-Form I, Direct-Form II, Cascade, and Parallel IIR realizations.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1MVBm2MJskH7vso0aVfJLO6ZBLDziqVAw',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC502)',
    topics: [
      {
        id: 'bec502-m5-t1',
        number: '5.1',
        title: 'Analog Prototypes (Butterworth & Chebyshev) & IIR Mapping Methods',
        summary: 'Butterworth maximally flat magnitude, Chebyshev equiripple, Impulse Invariance aliasing, and Bilinear Transformation.',
        explanation: [
          'IIR filters achieve sharp transition bands with far fewer coefficients than FIR filters by exploiting recursive feedback poles. Standard IIR design converts a continuous-time prototype H_a(s) into a digital transfer function H(z).',
          'Butterworth filters feature monotonically decreasing, maximally flat magnitude response |H_a(j*Omega)|^2 = 1 / (1 + (Omega/Omega_c)^{2N}) with poles equally spaced on a semicircle of radius Omega_c in the left-half s-plane. Chebyshev Type-I filters achieve steeper roll-off for a given order N by permitting controlled equiripple in the passband.',
          'Impulse Invariance samples h_a(t) directly (z = e^{sT}), which preserves impulse shape but suffers from spectral aliasing—limiting it strictly to bandlimited LPF/BPF designs. The Bilinear Transformation (BLT) uses the conformal algebraic map s = (2/T) * (1 - z^{-1})/(1 + z^{-1}), mapping the entire j*Omega axis one-to-one onto the unit circle without aliasing, at the cost of nonlinear frequency warping (Omega = (2/T) tan(omega/2)), compensated via pre-warping.'
        ],
        definitions: [
          { term: 'Frequency Warping', definition: 'Nonlinear compression of high analog frequencies onto [-pi, pi] in Bilinear Transformation: Omega = (2/T) tan(omega/2).' },
          { term: 'Pre-Warping', definition: 'Adjusting target digital cutoff frequencies via Omega_p = (2/T) tan(omega_p/2) before designing H_a(s) so BLT lands on exact digital specifications.' }
        ],
        terminology: ['Butterworth Order N', 'Chebyshev Ripple', 'Impulse Invariance', 'Bilinear Transformation', 'Frequency Pre-Warping'],
        workedExample: {
          problem: 'Transform the analog filter H_a(s) = 2 / (s + 2) into a digital IIR filter using Bilinear Transformation with T = 1 s.',
          solutionSteps: [
            '1. Substitute s = (2/T)*(1 - z^{-1})/(1 + z^{-1}) = 2*(1 - z^{-1})/(1 + z^{-1}).',
            '2. H(z) = 2 / [ 2*(1 - z^{-1})/(1 + z^{-1}) + 2 ].',
            '3. Divide numerator and denominator by 2: H(z) = 1 / [ (1 - z^{-1})/(1 + z^{-1}) + 1 ] = (1 + z^{-1}) / (1 - z^{-1} + 1 + z^{-1}).',
            '4. Simplify: H(z) = 0.5 * (1 + z^{-1}). (Pole cancelled at z=0!)'
          ],
          answer: 'H(z) = 0.5 (1 + z^-1).'
        },
        applications: [
          'Audio parametric equalizers, DTMF tone detection, and powerline 50/60 Hz IIR notch filters.'
        ],
        examTips: [
          'Always apply pre-warping Omega = (2/T) tan(omega/2) at the VERY FIRST step of any Bilinear Butterworth/Chebyshev design problem!'
        ]
      },
      {
        id: 'bec502-m5-t2',
        number: '5.2',
        title: 'IIR Realization Structures (Direct-Form I, Direct-Form II, Cascade & Parallel)',
        summary: 'Canonic Direct-Form II memory efficiency, Cascade SOS factorization, and Parallel partial-fraction topology.',
        explanation: [
          'Direct-Form I implements zeros first followed by poles, requiring separate delay chains for x[n] and y[n] (M + N delays). Swapping the commutative linear all-pole and all-zero blocks merges the two delay chains into a single shared delay line of max(M, N) delays—this minimum-delay architecture is Direct-Form II (Canonic Form).',
          'For high-order IIR filters, Direct-Form II suffers severe pole movement under fixed-point quantization. Factoring H(z) into Second-Order Sections (Cascade Form) or decomposing via partial fractions into parallel biquads (Parallel Form) drastically improves numerical robustness.'
        ],
        definitions: [
          { term: 'Canonic Realization', definition: 'A filter structure whose number of unit delay elements equals the order of the transfer function (no redundant memory).' }
        ],
        terminology: ['Direct-Form I', 'Direct-Form II (Canonic)', 'Biquad / SOS', 'Cascade Form', 'Parallel Form'],
        applications: [
          'Fixed-point ARM Cortex-M DSP biquad filter chains (CMSIS-DSP).'
        ],
        examTips: [
          'Verify arrow directions and negative signs on feedback multipliers (-a_1, -a_2) when drawing Direct-Form II!'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec502-m5-d1',
        topicId: 'bec502-m5-t1',
        title: 'Bilinear s-to-z Plane Mapping & Canonic Direct-Form II Structure',
        type: 'Block Diagram',
        caption: 'Left: Left-half s-plane mapped inside unit circle |z|<1 via Bilinear Transform. Right: Canonic Direct-Form II biquad sharing z^-1 delays.',
        labels: ['Re(s)<0', '|z|<1 Unit Disk', 's = (2/T)(1-z^-1)/(1+z^-1)', 'w[n]', 'z^-1 Shared Delays'],
        kind: 'svg',
        diagramKey: 'bec502-iir-bilinear-df2',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC502 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec502-m5-f1',
        name: 'Bilinear Transformation & Pre-Warping',
        latex: 's = \\frac{2}{T}\\left(\\frac{1 - z^{-1}}{1 + z^{-1}}\\right), \\quad \\Omega = \\frac{2}{T}\\tan\\left(\\frac{\\omega}{2}\\right)',
        plainText: 's = (2/T) * (1 - z^-1)/(1 + z^-1); Omega = (2/T)*tan(omega/2)',
        variables: [
          { symbol: 'T', meaning: 'Sampling period (seconds)' },
          { symbol: '\\Omega', meaning: 'Pre-warped analog angular frequency (rad/s)' },
          { symbol: '\\omega', meaning: 'Desired digital frequency (rad/sample)' }
        ],
        explanation: 'Alias-free conformal map from analog s-plane to digital z-plane.',
        application: 'Converting analog Butterworth/Chebyshev prototypes to digital IIR filters.'
      },
      {
        id: 'bec502-m5-f2',
        name: 'Butterworth Filter Order N',
        latex: 'N \\ge \\frac{\\log_{10}\\left[\\left(10^{0.1 A_s} - 1\\right) / \\left(10^{0.1 A_p} - 1\\right)\\right]}{2\\log_{10}(\\Omega_s / \\Omega_p)}',
        plainText: 'N >= log10((10^(0.1*As)-1)/(10^(0.1*Ap)-1)) / (2*log10(Omega_s/Omega_p))',
        variables: [
          { symbol: 'A_p, A_s', meaning: 'Passband and stopband attenuation in dB' },
          { symbol: '\\Omega_p, \\Omega_s', meaning: 'Passband and stopband edge frequencies' }
        ],
        explanation: 'Determines minimum integer Butterworth filter order meeting attenuation specs.',
        application: 'First step in Butterworth IIR filter synthesis.'
      }
    ],
    importantPoints: [
      'Bilinear Transformation eliminates aliasing completely, whereas Impulse Invariance suffers aliasing.',
      'Direct-Form II uses max(M, N) delays (canonic), while Direct-Form I uses M + N delays.',
      'In Bilinear Transformation, stability is preserved: all LHP s-plane poles map inside |z| = 1.'
    ],
    examQuestions: [
      {
        id: 'bec502-m5-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Why does Impulse Invariance fail for designing highpass digital filters?',
        answerOutline: ['Highpass analog filters are not bandlimited, so sampling h_a(t) creates severe frequency aliasing around omega = pi.']
      },
      {
        id: 'bec502-m5-q2',
        marks: 5,
        type: 'Diagram-Based',
        question: 'Realize H(z) = (1 + 2z^-1 + z^-2) / (1 - 0.75z^-1 + 0.125z^-2) in Direct-Form II and Cascade form.',
        answerOutline: ['Draw single 2-delay Direct-Form II.', 'Factor denominator (1 - 0.5z^-1)(1 - 0.25z^-1) for Cascade of two first-order sections.']
      },
      {
        id: 'bec502-m5-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Design a digital Butterworth lowpass filter using Bilinear Transformation for alpha_p <= 3 dB at omega_p = 0.2*pi and alpha_s >= 15 dB at omega_s = 0.6*pi (T = 1 s).',
        answerOutline: ['Pre-warp Omega_p = 2 tan(0.1*pi) = 0.6498, Omega_s = 2 tan(0.3*pi) = 2.7528.', 'Compute order N >= 1.2 -> N = 2.', 'Obtain H_a(s) and substitute BLT map to yield H(z).']
      }
    ],
    mcqs: [
      {
        id: 'bec502-m5-mcq1',
        question: 'Which mapping preserves the stability of an analog filter without any frequency aliasing?',
        options: ['Forward Euler approximation', 'Impulse Invariance', 'Bilinear Transformation', 'Zero-order hold'],
        correctIndex: 2,
        explanation: 'Bilinear Transformation maps the entire imaginary axis once onto the unit circle, preventing aliasing.'
      },
      {
        id: 'bec502-m5-mcq2',
        question: 'A Direct-Form II realization of a 4th-order IIR filter (4 poles, 4 zeros) requires how many unit delays?',
        options: ['2', '4', '8', '16'],
        correctIndex: 1,
        explanation: 'Direct-Form II is canonic and requires max(M, N) = 4 unit delays.'
      },
      {
        id: 'bec502-m5-mcq3',
        question: 'In a Chebyshev Type-I filter, equiripple oscillations appear in the:',
        options: ['Stopband only', 'Passband only', 'Transition band', 'Phase response only'],
        correctIndex: 1,
        explanation: 'Chebyshev Type-I has equiripple in the passband and monotonic decay in the stopband (Type-II reverses this).'
      },
      {
        id: 'bec502-m5-mcq4',
        question: 'Under the Bilinear Transformation, the analog frequency Omega = infinity maps to digital frequency omega =',
        options: ['0', 'pi/2', 'pi', '2*pi'],
        correctIndex: 2,
        explanation: 'As Omega -> inf, omega = 2 arctan(Omega*T/2) -> pi (z = -1).'
      }
    ],
    resources: [
      {
        id: 'bec502-m5-r1',
        title: 'VTUGO BEC502 Page (Module 5 Notes)',
        kind: 'External Link',
        description: 'External VTU ECE study resource portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-signal-processing-bec502',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m5-r-pdf1',
        title: 'BEC502 Module 5 PDF – Set 1 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 5 PDF link referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1MVBm2MJskH7vso0aVfJLO6ZBLDziqVAw',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m5-r-pdf2',
        title: 'BEC502 Module 5 PDF – Set 2 (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Alternate Module 5 PDF notes referenced on VTUGO 5th Sem ECE.',
        url: 'https://drive.google.com/uc?export=download&id=1vMTxTYjzKwUOFaOiWlMJDZIP9JC9UOYA',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec502-m5-r2',
        title: 'Printable Module 5 DSP Handout',
        kind: 'Authorized PDF',
        description: 'Butterworth/Chebyshev formulas, BLT pre-warping, and IIR realization structures.',
        url: '/api/subjects/BEC502/modules/5/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  }
];
