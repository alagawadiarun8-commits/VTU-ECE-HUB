import type { ModuleData } from '../types/curriculum.ts';

export const MODULES_ELECTIVES: ModuleData[] = [
  // ===================== BEC515B: DIGITAL SWITCHING & FINITE AUTOMATA THEORY =====================
  {
    id: 'BEC515B-M1',
    subjectCode: 'BEC515B',
    moduleNumber: 1,
    unitLabel: 'Module',
    title: 'Logic Design & Threshold Logic (Unate Functions & Map Synthesis)',
    introduction:
      'Module 1 (Zvi Kohavi 2022 Scheme) covers Combinational Logic Design—basic logic gates, integrated circuit realization, NAND/NOR gate transformations, high-speed Carry-Lookahead Adders, and MOS/CMOS transistor gates—followed by Threshold Logic: threshold elements (weights & threshold T), capabilities & limitations, elementary properties, Unate functions, and identification/map synthesis of linearly separable functions.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515B)',
    topics: [
      {
        id: 'bec515b-m1-t1',
        number: '1.1',
        title: 'Logic Design: NAND/NOR Synthesis, High-Speed Adders & MOS Gates',
        summary: 'Universal gate conversion, Carry-Lookahead Adder (P_i, G_i) propagation speed, and NMOS/CMOS static logic realizations.',
        explanation: [
          'Two-level Sum-of-Products (SOP) translates directly to NAND-NAND circuits, while Product-of-Sums (POS) translates to NOR-NOR logic via De Morgan’s laws. Integrated circuit design optimizes propagation delay, fan-in, fan-out, and noise margin.',
          'Ripple-Carry Adders suffer O(n) worst-case carry delay. High-speed Carry-Lookahead Adders (CLA) compute Generate G_i = A_i * B_i and Propagate P_i = A_i XOR B_i terms simultaneously, yielding all carries in constant two-level gate delay: C_{i+1} = G_i + P_i C_i.',
          'MOS transistor logic realizes static CMOS gates with dual pull-up PMOS (parallel for OR/NAND) and pull-down NMOS (series for AND/NAND) networks achieving near-zero static power dissipation.'
        ],
        definitions: [
          { term: 'Carry-Lookahead Generate (G_i)', definition: 'Signal G_i = A_i B_i indicating bit stage i creates a carry-out regardless of carry-in.' },
          { term: 'Universal Gate', definition: 'Gate (NAND or NOR) capable of implementing any arbitrary Boolean switching function.' }
        ],
        terminology: ['NAND/NOR Realization', 'Carry-Lookahead Adder', 'Generate & Propagate', 'CMOS Pull-Up/Down', 'Fan-Out'],
        applications: ['32-bit/64-bit microprocessor ALU datapaths and standard-cell ASIC synthesis.'],
        examTips: ['Write the expanded C_1, C_2, C_3, C_4 Boolean equations explicitly when explaining a 4-bit Carry-Lookahead Adder!']
      },
      {
        id: 'bec515b-m1-t2',
        number: '1.2',
        title: 'Threshold Logic: Linear Separability, Unate Functions & Map Synthesis',
        summary: 'Threshold T-gate weighted sum, monotone/unate properties, Chow parameters, and K-map synthesis of threshold networks.',
        explanation: [
          'A Threshold Element (T-gate) computes f(x_1,...,x_n) = 1 iff Sum_{i=1}^n w_i x_i >= T, and 0 otherwise, where w_i are real input weights and T is the threshold. A single T-gate is far more expressive than an AND/OR gate (e.g., majority voter w=[1,1,1], T=2), yet cannot realize non-linearly separable functions such as XOR (x1 XOR x2).',
          'Key properties: inverting an input x_i flips weight sign w_i -> -w_i and shifts threshold T -> T - w_i. Every Linearly Separable (Threshold) function MUST be Unate (monotonic in every variable—each variable appears exclusively uncomplemented OR exclusively complemented in minimal SOP!).',
          'For small n <= 4, threshold identification and realization use K-map geometric separation and Chow parameter ordering; non-threshold functions like XOR are synthesized using multi-gate threshold cascades.'
        ],
        definitions: [
          { term: 'Unate Function', definition: 'Switching function in which each variable x_i appears either only in true form (positive unate) or only in complemented form (negative unate) in its minimal SOP.' },
          { term: 'Threshold Gate (T-Gate)', definition: 'Switching element producing 1 when weighted input sum meets or exceeds threshold T: Sum w_i x_i >= T.' }
        ],
        terminology: ['Threshold Element', 'Weight-Threshold Vector', 'Linear Separability', 'Unateness Condition', 'Map Synthesis'],
        workedExample: {
          problem: 'Realize the switching function f(A,B,C) = AB + BC + AC (3-input Majority gate) and g(A,B,C) = A + B\'C using single Threshold Elements.',
          solutionSteps: [
            '1. For f = AB + BC + AC: symmetric positive unate -> choose w_A = 1, w_B = 1, w_C = 1, T = 2.',
            '   Check: any two inputs = 1 gives 1+1 = 2 >= 2 -> f=1; one input = 1 gives 1 < 2 -> f=0.',
            '2. For g = A + B\'C: negative unate in B (so w_B < 0). First convert B\' to D: g = A + CD.',
            '   Weight conditions: w_A >= T, w_C + w_D >= T, while w_C < T and w_D < T. Pick w_A=2, w_C=1, w_D=1, T=2.',
            '3. Invert D = B\' back: w_B = -w_D = -1, T_new = T - w_D = 2 - 1 = 1 -> Weights [2, -1, 1], T = 1.'
          ],
          answer: 'Majority f: [1, 1, 1; T=2]. g = A + B\'C: [2, -1, 1; T=1].'
        },
        applications: ['Analog/digital neuromorphic hardware neurons and fault-tolerant majority voting circuits (TMR).'],
        examTips: ['Always test Unateness FIRST! If any variable appears as both x_i and x_i\' in irredundant minimal SOP (like XOR), it is immediately NOT realizable by a single threshold gate.']
      }
    ],
    diagrams: [
      {
        id: 'bec515b-m1-d1',
        topicId: 'bec515b-m1-t2',
        title: 'Threshold Logic Element (T-Gate) & Unate K-Map Separation',
        type: 'Circuit & Hardware',
        caption: 'Weighted-sum threshold element Sum(w_i x_i) >= T paired with linearly separable vs. non-separable XOR Boolean hypercube.',
        labels: ['Inputs x1..xn', 'Weights w1..wn', 'Threshold T', 'Linearly Separable', 'XOR Non-Separable'],
        kind: 'svg',
        diagramKey: 'bec515b-threshold-logic',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515B Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515b-m1-f1',
        name: 'Threshold Logic Switching Inequality',
        latex: 'f(x_1, \\dots, x_n) = 1 \\iff \\sum_{i=1}^{n} w_i x_i \\ge T',
        plainText: 'f(x) = 1 iff sum(w_i * x_i) >= T',
        variables: [
          { symbol: 'w_i', meaning: 'Real weight assigned to input variable x_i' },
          { symbol: 'T', meaning: 'Activation threshold value' }
        ],
        explanation: 'Defines the hyperplane separating true minterms from false minterms in {0,1}^n.',
        application: 'Single-gate threshold synthesis and linear separability testing.'
      },
      {
        id: 'bec515b-m1-f2',
        name: 'Threshold Gate Input Inversion Rule',
        latex: 'x_j \\to \\overline{x}_j \\implies w_j\' = -w_j, \\quad T\' = T - w_j',
        plainText: 'Complementing x_j: w_j\' = -w_j, T\' = T - w_j',
        variables: [{ symbol: 'T\'', meaning: 'Adjusted threshold after complementing input x_j' }],
        explanation: 'Converts negative-unate variables into positive-unate form during threshold synthesis.',
        application: 'Simplifying threshold weight assignment.'
      }
    ],
    importantPoints: [
      'Unateness is a NECESSARY condition for linear separability, though for n >= 4 not always sufficient (e.g., x1x2 + x3x4 is unate yet NOT a threshold function!).',
      'Carry-Lookahead Adders eliminate O(n) ripple delay by precomputing Generate and Propagate signals.'
    ],
    examQuestions: [
      {
        id: 'bec515b-m1-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Define a Unate Switching Function and state its relation to Threshold Logic.',
        answerOutline: ['A function where no variable appears in both true and complemented forms in minimal SOP; every threshold function is necessarily unate.']
      },
      {
        id: 'bec515b-m1-q2',
        marks: 5,
        type: 'Numerical',
        question: 'Test whether f(A,B,C,D) = AB + CD is realizable by a single threshold element.',
        answerOutline: ['Show f is positive unate, write inequalities wA+wB>=T, wC+wD>=T while wA+wC<T and wB+wD<T -> adding yields contradiction 2T <= wA+wB+wC+wD < 2T, so NOT linearly separable!']
      },
      {
        id: 'bec515b-m1-q3',
        marks: 10,
        type: 'Diagram-Based',
        question: 'Design a 4-bit Carry-Lookahead Adder with complete Boolean equations and explain Threshold Logic map synthesis.',
        answerOutline: ['Derive G_i, P_i, C1..C4 and explain unate ordering + weight/threshold determination on K-maps.']
      }
    ],
    mcqs: [
      {
        id: 'bec515b-m1-mcq1',
        question: 'Which 2-variable Boolean function CANNOT be realized by a single Threshold Element?',
        options: ['AND', 'OR', 'NAND', 'XOR'],
        correctIndex: 3,
        explanation: 'XOR is not unate and not linearly separable on the 2D unit square.'
      },
      {
        id: 'bec515b-m1-mcq2',
        question: 'If input x1 in threshold gate [w1, w2, w3; T] = [3, 2, 1; 4] is complemented to x1\', the new weight-threshold vector becomes:',
        options: ['[-3, 2, 1; 1]', '[-3, 2, 1; 4]', '[3, 2, 1; 1]', '[-3, -2, -1; 4]'],
        correctIndex: 0,
        explanation: 'w1\' = -3 and T\' = T - w1 = 4 - 3 = 1.'
      },
      {
        id: 'bec515b-m1-mcq3',
        question: 'In a Carry-Lookahead Adder, the Carry Generate term G_i equals:',
        options: ['A_i XOR B_i', 'A_i AND B_i', 'A_i OR B_i', 'A_i NAND B_i'],
        correctIndex: 1,
        explanation: 'Both bits equal to 1 (A_i * B_i) unconditionally generate a carry-out.'
      },
      {
        id: 'bec515b-m1-mcq4',
        question: 'The function f = x1 x2 + x3 x4 is:',
        options: ['Non-unate and threshold', 'Unate and threshold', 'Unate but NOT a threshold function', 'Constant zero'],
        correctIndex: 2,
        explanation: 'f is positive unate, yet fails linear separability due to 2-summability contradiction (x1x2 + x3x4 vs x1x3 + x2x4).'
      }
    ],
    resources: [
      { id: 'bec515b-m1-r1', title: 'VTUGO BEC515B Page (Digital Switching & Finite Automata)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m1-r2', title: 'BEC515B Full Notes Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 1 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m1-r3', title: 'BEC515B Full Notes Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 2 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1eagUriCjrgwplUnWCkTYWufmey8n5aY2', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m1-r4', title: 'Printable Module 1 Logic & Threshold Handout', kind: 'Authorized PDF', description: 'Logic design, CLA & Threshold Logic synthesis notes.', url: '/api/subjects/BEC515B/modules/1/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515B-M2',
    subjectCode: 'BEC515B',
    moduleNumber: 2,
    unitLabel: 'Module',
    title: 'Testing for Combinational Circuits (Faults, IDDQ, Delay & Nanotech)',
    introduction:
      'Module 2 (Zvi Kohavi 2022 Scheme) focuses on Digital Circuit Testing and Design-for-Testability (DFT): Fault Models (Stuck-at SA0/SA1, Bridging, Open/CMOS faults), Structural Testing (Fault Table, Boolean Difference, Path Sensitization / D-Algorithm), IDDQ Quiescent Current Testing, Delay Fault Testing (Transition & Path Delay), Synthesis for Testability, and Testing for Nanotechnologies.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515B)',
    topics: [
      {
        id: 'bec515b-m2-t1',
        number: '2.1',
        title: 'Fault Models & Structural Testing (Fault Table, Boolean Difference & Path Sensitization)',
        summary: 'SA0/SA1, fault equivalence/dominance, Fault Table minimal test sets, Boolean Difference dF/dx_i, and 1D/multi-path sensitization.',
        explanation: [
          'Physical manufacturing defects (broken traces, solder shorts, oxide pinholes) are abstracted into logical Fault Models: Single Stuck-At-0 (SA0) and Stuck-At-1 (SA1), Wired-AND/Wired-OR Bridging Faults, and Stuck-Open CMOS faults requiring two-pattern test sequences.',
          'Structural Testing computes minimal test vectors via: (1) Fault Table Method (finding a minimal set cover detecting all single faults), (2) Boolean Difference dF/dx_i = F(x_i=0) XOR F(x_i=1), where a vector tests line i SA0 iff x_i * (dF/dx_i) = 1, and (3) Path Sensitization (Fault Activation -> Fault Propagation using non-controlling inputs AND=1, OR=0 -> Line Justification).'
        ],
        definitions: [
          { term: 'Boolean Difference (dF/dx_i)', definition: 'Algebraic sensitivity F(...,0,...) XOR F(...,1,...) identifying all input assignments where output F depends directly on internal line x_i.' },
          { term: 'Fault Equivalence', definition: 'Two faults f1 and f2 that produce identical faulty output functions across every possible input vector (e.g., AND input SA0 is equivalent to AND output SA0).' }
        ],
        terminology: ['SA0 / SA1 Faults', 'Fault Collapsing', 'Fault Table', 'Boolean Difference', 'Path Sensitization', 'D-Notation'],
        workedExample: {
          problem: 'Using Boolean Difference, find all test vectors detecting input A stuck-at-0 (A SA0) in F(A,B,C) = AB + BC.',
          solutionSteps: [
            '1. Compute F(A=1) = B + BC = B.',
            '2. Compute F(A=0) = 0 + BC = BC.',
            '3. Boolean Difference dF/dA = F(1) XOR F(0) = B XOR BC = B * C\'.',
            '4. For A SA0, we must activate A = 1 AND sensitize path (dF/dA = 1): A * B * C\' = 1.',
            '5. Unique vector (A,B,C) = (1, 1, 0): fault-free F = 1, faulty F_SA0 = 0.'
          ],
          answer: 'Test vector (A, B, C) = (1, 1, 0).'
        },
        applications: ['ATPG test vector generation in VLSI semiconductor ATE testers.'],
        examTips: ['State fault collapsing rules: an n-input gate needs only n+2 uncollapsed single stuck-at tests (e.g., 2-input AND collapses SA0 on inputs with SA0 on output).']
      },
      {
        id: 'bec515b-m2-t2',
        number: '2.2',
        title: 'IDDQ Testing, Delay Fault Testing, Synthesis for Testability & Nanotech Testing',
        summary: 'Quiescent CMOS current monitoring, Transition/Path Delay 2-vector tests, redundancy removal, and nanoscale BIST/fault tolerance.',
        explanation: [
          'IDDQ Testing exploits the negligible quiescent static supply current (< microamperes) of healthy CMOS logic. Bridging shorts or gate-oxide leaks cause elevated IDDQ current even when no logical output error propagates to a primary pin—detecting subtle physical defects invisible to voltage-only stuck-at tests.',
          'Delay Fault Testing verifies timing at rated clock speed using two-pattern sequences <V1, V2> (initializing node to 0/1 with V1, then launching transition with V2): Transition Delay Faults model slow rise/fall at a single gate, whereas Path Delay Faults check cumulative delay along critical combinational paths.',
          'Synthesis for Testability eliminates untestable redundant logic (which masks faults and causes undetectable hazards), inserts Controllability/Observability test points, and prepares circuits for Scan/BIST. Testing for Nanotechnologies (CNT/QCA/molecular crossbars) addresses ultra-high defect densities using built-in self-test, reconfigurable spares, and probabilistic error-tolerant architectures.'
        ],
        definitions: [
          { term: 'IDDQ Testing', definition: 'Measuring quiescent power-supply current (I_DDQ) in static CMOS states to catch internal bridging/leakage defects without propagating logic errors to outputs.' },
          { term: 'Untestable Redundant Fault', definition: 'Fault that cannot change the circuit truth table because of redundant hardware logic; removable by logic minimization.' }
        ],
        terminology: ['IDDQ Current Testing', 'Transition vs. Path Delay Fault', '2-Vector <V1, V2> Test', 'Redundancy Removal', 'Nanotechnology Defect Tolerance'],
        applications: ['Automotive zero-DPPM ASIC qualification, at-speed CPU screening, and nano-crossbar memory repair.'],
        examTips: ['Contrast Stuck-at tests (single vector V, checks steady logic) vs. Delay & CMOS Stuck-Open tests (require ordered vector pair <V1, V2> at rated clock period).']
      }
    ],
    diagrams: [
      {
        id: 'bec515b-m2-d1',
        topicId: 'bec515b-m2-t1',
        title: 'Combinational Fault Path Sensitization, IDDQ & Delay Testing',
        type: 'Circuit & Hardware',
        caption: 'SA0 fault activation/propagation chain paired with CMOS IDDQ bridging current spike and two-pattern <V1, V2> delay test.',
        labels: ['SA0 Fault Site', 'Boolean Diff dF/dx', 'CMOS IDDQ Current', 'V1 Init -> V2 Launch', 'Primary Output'],
        kind: 'svg',
        diagramKey: 'bec515b-fault-testing',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515B Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515b-m2-f1',
        name: 'Boolean Difference Fault Test Equations',
        latex: '\\text{SA0 on } x_i: \\; x_i \\cdot \\frac{\\partial F}{\\partial x_i} = 1, \\qquad \\text{SA1 on } x_i: \\; \\overline{x_i} \\cdot \\frac{\\partial F}{\\partial x_i} = 1',
        plainText: 'SA0: x_i * (dF/dx_i) = 1; SA1: x_i\' * (dF/dx_i) = 1',
        variables: [
          { symbol: '\\frac{\\partial F}{\\partial x_i}', meaning: 'F(x_i=0) XOR F(x_i=1)' }
        ],
        explanation: 'Generates exact algebraic test vectors by enforcing opposite fault-free vs. faulty line values and observable output propagation.',
        application: 'Exact ATPG vector computation.'
      }
    ],
    importantPoints: [
      'A redundant circuit has at least one untestable stuck-at fault; removing redundant terms makes the circuit 100% single-fault testable.',
      'IDDQ testing requires a static CMOS design with no DC contention paths.',
      'Delay fault testing requires two consecutive test vectors <V1, V2> applied at operational clock speed.'
    ],
    examQuestions: [
      { id: 'bec515b-m2-q1', marks: 2, type: 'Short Answer', question: 'Why does IDDQ testing complement stuck-at voltage testing in CMOS ICs?', answerOutline: ['It detects physical bridging and oxide defects via quiescent supply current spikes even without propagating a logic error to outputs.'] },
      { id: 'bec515b-m2-q2', marks: 5, type: 'Numerical', question: 'Use Boolean Difference to derive test vectors for line B stuck-at-1 in F = A\'B + BC\'.', answerOutline: ['F(B=1) = A\' + C\', F(B=0) = 0; dF/dB = A\' + C\'; B SA1 requires B\'(A\' + C\') = 1 -> (0,0,0), (0,0,1), (1,0,0).'] },
      { id: 'bec515b-m2-q3', marks: 10, type: 'Long Essay', question: 'Explain Delay Fault Testing (Transition & Path delay), Synthesis for Testability, and Testing challenges for Nanotechnologies.', answerOutline: ['Two-pattern <V1, V2> launch-capture timing, redundancy removal, controllability/observability, and nanoscale defect tolerance.'] }
    ],
    mcqs: [
      { id: 'bec515b-m2-mcq1', question: 'To test a primary input or internal net x for Stuck-At-1 (SA1) using Boolean Difference, we solve:', options: ['x * (dF/dx) = 1', 'x\' * (dF/dx) = 1', 'dF/dx = 0', 'x + dF/dx = 0'], correctIndex: 1, explanation: 'We must drive net x to 0 (x\'=1) while sensitizing output (dF/dx=1).' },
      { id: 'bec515b-m2-mcq2', question: 'IDDQ testing measures:', options: ['Maximum toggle frequency', 'Quiescent static CMOS power-supply current', 'Package pin capacitance', 'Clock skew'], correctIndex: 1, explanation: 'IDDQ monitors steady-state VDD supply current when inputs are static.' },
      { id: 'bec515b-m2-mcq3', question: 'How many test patterns are required to detect a single Transition or Path Delay fault?', options: ['1 vector', '2 ordered vectors <V1, V2>', '4 vectors', '0 vectors'], correctIndex: 1, explanation: 'V1 initializes the net state and V2 launches the transition toward capture.' },
      { id: 'bec515b-m2-mcq4', question: 'In combinational circuits, an untestable stuck-at fault typically indicates:', options: ['High clock speed', 'Logical redundancy', 'IDDQ failure', 'Optimal synthesis'], correctIndex: 1, explanation: 'If a stuck-at fault never alters output truth table, the corresponding gate/literal is logically redundant.' }
    ],
    resources: [
      { id: 'bec515b-m2-r1', title: 'VTUGO BEC515B Page (Digital Switching & Finite Automata)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m2-r2', title: 'BEC515B Full Notes Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 1 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m2-r3', title: 'BEC515B Full Notes Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 2 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1eagUriCjrgwplUnWCkTYWufmey8n5aY2', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m2-r4', title: 'Printable Module 2 Circuit Testing Handout', kind: 'Authorized PDF', description: 'Fault models, Boolean difference, IDDQ & delay fault notes.', url: '/api/subjects/BEC515B/modules/2/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515B-M3',
    subjectCode: 'BEC515B',
    moduleNumber: 3,
    unitLabel: 'Module',
    title: 'Finite-State Machines, Synthesis & Machine Minimization',
    introduction:
      'Module 3 (Zvi Kohavi 2022 Scheme) develops Synchronous Sequential Circuits & Iterative Networks, Finite-State Model (Mealy & Moore), Memory Elements (SR, JK, D, T Flip-Flops & Excitation Tables), Synthesis of Synchronous Sequential Circuits, Capabilities/Transformation/Minimization of Completely Specified Machines (k-equivalence partitioning), and Simplification of Incompletely Specified Machines (Merger Graph & Compatibility).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515B)',
    topics: [
      {
        id: 'bec515b-m3-t1',
        number: '3.1',
        title: 'Synchronous Sequential Synthesis, Mealy/Moore Models & Flip-Flop Excitation',
        summary: 'Iterative vs. clocked sequential networks, state tables, SR/JK/D/T excitation functions, and Mealy-to-Moore transformation.',
        explanation: [
          'A Finite-State Machine (FSM) is formally defined as M = (I, O, S, delta, lambda) with input alphabet I, output alphabet O, finite state set S, next-state function delta: S x I -> S, and output function lambda. In a Mealy machine lambda: S x I -> O; in a Moore machine lambda: S -> O (often requiring more states but isolating outputs from combinational input glitches).',
          'Synthesizing synchronous sequential circuits follows: Word Problem -> State Diagram / State Table -> State Minimization -> Binary State Assignment -> Flip-Flop Selection (D, T, JK, SR) -> Excitation Maps -> Gate Implementation.'
        ],
        definitions: [
          { term: 'Mealy vs. Moore Machine', definition: 'Mealy outputs depend on present state and input (edge-labeled x/z); Moore outputs depend solely on present state (node-labeled S/z).' },
          { term: 'Iterative Network', definition: 'Spatial cascade of identical combinational cells analogous to unrolling a synchronous sequential FSM across time steps.' }
        ],
        terminology: ['Mealy & Moore FSM', 'Excitation Table', 'Iterative Network', 'State Assignment', 'Sequence Detector'],
        applications: ['UART/SPI protocol controllers, traffic-light FSMs, and FPGA Verilog state machines.'],
        examTips: ['State clearly the JK excitation rows: 0->0 (0,X), 0->1 (1,X), 1->0 (X,1), 1->1 (X,0).']
      },
      {
        id: 'bec515b-m3-t2',
        number: '3.2',
        title: 'State Equivalence, Completely & Incompletely Specified Machine Minimization',
        summary: 'k-equivalence Partition Refinement (P_0, P_1, ...) and Merger Graph / Compatibility Tables for don’t-care FSMs.',
        explanation: [
          'For Completely Specified Machines, states p and q are equivalent (p ~ q) iff they produce identical output strings for EVERY input sequence. The Equivalence Partition algorithm groups states into P_0 (all states), P_1 (identical length-1 outputs), P_2 (transitions stay in same P_1 blocks), halting when P_{k+1} = P_k. Equivalence is transitive!',
          'For Incompletely Specified Machines (containing "-" don’t-care next states or outputs), compatibility (~) replaces equivalence—and compatibility is NOT transitive! Using an Implication Table and Merger Graph, we determine all Maximal Compatibles and select a Minimal Closed Cover satisfying covering, compatibility, and closure conditions.'
        ],
        definitions: [
          { term: 'Compatible States', definition: 'Two states that produce no conflicting outputs wherever both are specified for every applicable input sequence.' },
          { term: 'Closed Cover', definition: 'Set of compatible state groups covering all original states such that every implied next-state group is contained within the cover.' }
        ],
        terminology: ['k-Equivalence', 'Partition Refinement', 'Implication Table', 'Merger Graph', 'Maximal Compatibles'],
        applications: ['Minimizing flip-flop count and LUT area in control-unit FSM synthesis.'],
        examTips: ['Always verify the Closure condition in Merger Graphs after picking Maximal Compatibles for incompletely specified machines!']
      }
    ],
    diagrams: [
      {
        id: 'bec515b-m3-d1',
        topicId: 'bec515b-m3-t1',
        title: 'Mealy vs. Moore Sequence Detector FSM (101 Overlapping)',
        type: 'Signal Flow',
        caption: 'Side-by-side 3-state Mealy machine and 4-state Moore machine detecting overlapping "101" bitstreams.',
        labels: ['State S0', 'State S1 (1)', 'State S2 (10)', 'Mealy 1/1 Edge', 'Moore S3/1'],
        kind: 'svg',
        diagramKey: 'bec515b-mealy-moore',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515B Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515b-m3-f1',
        name: 'Minimum Flip-Flops & Distinguishing Bound',
        latex: 'n_{\\text{FF}} = \\lceil \\log_2 |S| \\rceil, \\qquad L_{\\text{dist}} \\le |S| - 1',
        plainText: 'n_FF = ceil(log2(|S|)); max distinguishing length <= |S| - 1',
        variables: [{ symbol: '|S|', meaning: 'Number of distinct minimized states' }],
        explanation: 'At most |S| - 1 partition steps are needed to separate all distinguishable states in an |S|-state machine.',
        application: 'Bounding FSM minimization runtime.'
      }
    ],
    importantPoints: [
      'A Mealy machine typically needs fewer states than an equivalent Moore machine.',
      'Equivalence is transitive for completely specified FSMs; Compatibility is NOT transitive when don’t-cares exist.'
    ],
    examQuestions: [
      { id: 'bec515b-m3-q1', marks: 2, type: 'Short Answer', question: 'Differentiate State Equivalence and State Compatibility.', answerOutline: ['Equivalence applies to completely specified FSMs (transitive); Compatibility applies to incompletely specified FSMs with don’t-cares (not transitive).'] },
      { id: 'bec515b-m3-q2', marks: 5, type: 'Diagram-Based', question: 'Synthesize a synchronous sequence detector for overlapping "1011" using D flip-flops.', answerOutline: ['State diagram -> State table -> Binary assignment -> K-map D1, D0, Z equations.'] },
      { id: 'bec515b-m3-q3', marks: 10, type: 'Numerical', question: 'Minimize a given 6-state incompletely specified FSM using an Implication Table and Merger Graph.', answerOutline: ['Cross out output conflicts, propagate implied pairs, draw Merger Graph, find Maximal Compatibles & Minimal Closed Cover.'] }
    ],
    mcqs: [
      { id: 'bec515b-m3-mcq1', question: 'In a Moore machine, output depends on:', options: ['Present input only', 'Present state only', 'Present state and present input', 'Future input'], correctIndex: 1, explanation: 'Moore output is strictly a function of current state.' },
      { id: 'bec515b-m3-mcq2', question: 'A minimized FSM with 9 states requires how many flip-flops with binary encoding?', options: ['3', '4', '5', '9'], correctIndex: 1, explanation: 'ceil(log2(9)) = 4 flip-flops.' },
      { id: 'bec515b-m3-mcq3', question: 'Which method finds maximal compatibles of an incompletely specified sequential machine?', options: ['Partitioning P_k only', 'Implication Table & Merger Graph', 'Boolean Difference', 'IDDQ'], correctIndex: 1, explanation: 'Implication Tables and Merger Graphs handle non-transitive compatibility with don’t-cares.' },
      { id: 'bec515b-m3-mcq4', question: 'For a completely specified n-state machine, state partitioning converges in at most:', options: ['n - 1 steps', '2^n steps', 'n^2 steps', '1 step'], correctIndex: 0, explanation: 'Each refinement step adds at least one block until at most n singleton blocks exist.' }
    ],
    resources: [
      { id: 'bec515b-m3-r1', title: 'VTUGO BEC515B Page (Digital Switching & Finite Automata)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m3-r2', title: 'BEC515B Full Notes Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 1 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m3-r3', title: 'BEC515B Full Notes Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 2 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1eagUriCjrgwplUnWCkTYWufmey8n5aY2', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m3-r4', title: 'Printable Module 3 FSM & Minimization Handout', kind: 'Authorized PDF', description: 'Mealy/Moore synthesis & machine minimization notes.', url: '/api/subjects/BEC515B/modules/3/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515B-M4',
    subjectCode: 'BEC515B',
    moduleNumber: 4,
    unitLabel: 'Module',
    title: 'Asynchronous Sequential Circuits & Structure of Sequential Machines',
    introduction:
      'Module 4 (Zvi Kohavi 2022 Scheme) covers two core pillars: (1) Asynchronous Sequential Circuits—fundamental vs. pulse modes, Static/Dynamic/Essential Hazards, Primitive Flow Tables, Races, and Synthesis of Single-Input-Change (SIC) Fundamental-Mode Circuits; and (2) Structure of Sequential Machines—State Assignment using Closed Partitions (Substitution Property), Lattice of Closed Partitions, Output/Input Dependency Reduction, Covers & Implication Graphs, and Parallel/Serial Decomposition.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515B)',
    topics: [
      {
        id: 'bec515b-m4-t1',
        number: '4.1',
        title: 'Asynchronous Sequential Circuits: Hazards, Races & SIC Fundamental-Mode Synthesis',
        summary: 'Fundamental-mode operation, Static-1/Static-0/Essential hazards via consensus terms, and race-free state assignment.',
        explanation: [
          'Asynchronous sequential circuits operate without a global clock under Fundamental Mode (inputs change only when stable; Single-Input-Change SIC restricts transitions to one primary input bit at a time). Simultaneous changes in two or more state variables trigger a Race: Non-Critical if all delay orderings reach the intended stable state, Critical if gate delays decide different final states.',
          'Static-1 and Static-0 combinational hazards (momentary glitches on single input toggles) are eliminated by adding redundant consensus terms bridging adjacent K-map prime implicants. Essential Hazards arise from feedback skew in sequential loops and require inserting inertial delay elements in feedback paths.'
        ],
        definitions: [
          { term: 'Critical Race', definition: 'Asynchronous transition involving two or more changing state bits whose final stable state depends unpredictably on relative gate delays.' },
          { term: 'Substitution Property (Closed Partition)', definition: 'Partition pi on states S such that for every input I, states in the same block of pi transition into a common block of pi.' }
        ],
        terminology: ['Fundamental Mode', 'SIC Circuits', 'Critical Race', 'Static/Essential Hazard', 'Closed Partition pi', 'Lattice L_M'],
        applications: ['Clock-domain crossing (CDC) arbiters and low-complexity state-assigned microprogrammed controllers.'],
        examTips: ['State clearly the two algebraic conditions for reduced dependency: a partition pi is CLOSED iff pi(s) -> pi(delta(s, I)) for every input I!']
      },
      {
        id: 'bec515b-m4-t2',
        number: '4.2',
        title: 'Structure of Sequential Machines: Closed Partitions, Lattice & Parallel Decomposition',
        summary: 'Hartmanis-Stearns Algebraic Structure Theory: Closed partitions, partition pairs, Covers, Implication Graphs, and Parallel/Serial decomposition.',
        explanation: [
          'Hartmanis-Stearns Structure Theory exploits Closed Partitions (Substitution Property, S.P.) to simplify next-state logic and decompose large FSMs into smaller communicating submachines.',
          'All closed partitions of a machine M form an algebraic Lattice under meet (pi_1 . pi_2) and join (pi_1 + pi_2). Assigning state variables using blocks of a closed partition pi ensures those state bits depend ONLY on themselves (reducing input/state dependencies!).',
          'If M possesses two non-trivial closed partitions pi_1 and pi_2 whose meet pi_1 . pi_2 = pi(0) (identity zero partition), M decomposes into a PARALLEL connection of two independent smaller submachines M_1 and M_2! When disjoint partitions lack exact closure, Partition Pairs (tau, pi) and Covers (Set Systems) via Implication Graphs enable state splitting and serial/parallel decomposition.'
        ],
        definitions: [
          { term: 'Parallel Decomposition Condition', definition: 'Machine M decomposes into two parallel independent submachines iff there exist non-trivial closed partitions pi_1 and pi_2 with pi_1 . pi_2 = 0.' },
          { term: 'Serial Decomposition Condition', definition: 'Machine M decomposes serially (M1 feeding M2) whenever there exists at least one non-trivial closed partition pi (0 < pi < I).' }
        ],
        terminology: ['Closed Partition (S.P.)', 'Partition Meet & Join', 'Lattice of Partitions', 'Parallel Decomposition', 'Implication Graph & Covers'],
        applications: ['Modular RTL decomposition of complex protocol engines into decoupled sub-FSMs.'],
        examTips: ['Memorize the golden rule: Non-trivial closed partition pi => Serial decomposition; Two closed partitions with pi_1 . pi_2 = 0 => Parallel decomposition!']
      }
    ],
    diagrams: [
      {
        id: 'bec515b-m4-d1',
        topicId: 'bec515b-m4-t2',
        title: 'Closed Partition Lattice & Parallel/Serial Machine Decomposition',
        type: 'Flowchart & Tree',
        caption: 'Implication partition lattice (pi_1 . pi_2 = 0) decomposing FSM M into parallel submachines M1 and M2 alongside SIC asynchronous flow.',
        labels: ['pi(I)', 'Closed pi1', 'Closed pi2', 'pi1 . pi2 = pi(0)', 'Parallel M1 || M2'],
        kind: 'svg',
        diagramKey: 'bec515b-implication-table',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515B Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515b-m4-f1',
        name: 'Hartmanis-Stearns Parallel Decomposition Criterion',
        latex: '\\pi_1, \\pi_2 \\text{ closed (S.P.)} \\quad \\text{and} \\quad \\pi_1 \\cdot \\pi_2 = \\pi(0) \\implies M \\cong M_1 \\parallel M_2',
        plainText: 'pi1, pi2 closed AND pi1 * pi2 = pi(0) => Parallel Decomposition',
        variables: [
          { symbol: '\\pi_1, \\pi_2', meaning: 'Closed state partitions with Substitution Property' },
          { symbol: '\\pi(0)', meaning: 'Zero partition where every state sits in its own singleton block' }
        ],
        explanation: 'Guarantees independent parallel submachines M1 and M2 with no cross-feedback.',
        application: 'Decoupled sequential state assignment.'
      }
    ],
    importantPoints: [
      'A non-trivial closed partition always yields a Serial Decomposition; pi_1 . pi_2 = 0 yields Parallel Decomposition.',
      'To make a Primitive Flow Table race-free, ensure every transition between stable states changes only 1 state bit (or uses non-critical races / shared row cycles).'
    ],
    examQuestions: [
      { id: 'bec515b-m4-q1', marks: 2, type: 'Short Answer', question: 'State the condition for an FSM to have a Parallel Decomposition.', answerOutline: ['Existence of two non-trivial closed partitions pi_1 and pi_2 whose product (meet) pi_1 . pi_2 = pi(0).'] },
      { id: 'bec515b-m4-q2', marks: 5, type: 'Short Answer', question: 'Distinguish between Critical Races and Essential Hazards in Asynchronous Sequential Circuits.', answerOutline: ['Critical race: unequal delay across multiple changing state variables. Essential hazard: feedback delay faster than primary input inverter delay.'] },
      { id: 'bec515b-m4-q3', marks: 10, type: 'Numerical', question: 'Compute all closed partitions for a given 4-state sequential machine, construct its Lattice, and state-assign for reduced dependency.', answerOutline: ['Test pairwise state identifications using implication graph, close sets under transition, compute meet/join lattice, assign binary bits from pi_1 and tau.'] }
    ],
    mcqs: [
      { id: 'bec515b-m4-mcq1', question: 'Two closed partitions pi_1 and pi_2 enable Parallel Decomposition of an FSM when:', options: ['pi_1 + pi_2 = 0', 'pi_1 . pi_2 = pi(0)', 'pi_1 = pi_2', 'No closed partition exists'], correctIndex: 1, explanation: 'Their intersection (meet) must distinguish every individual state: pi_1 . pi_2 = pi(0).' },
      { id: 'bec515b-m4-mcq2', question: 'Static-1 hazards in Sum-of-Products asynchronous logic are eliminated by:', options: ['Adding redundant consensus terms', 'Removing clock dividers', 'Using JK flip-flops', 'Increasing fan-out'], correctIndex: 0, explanation: 'Consensus terms bridge adjacent K-map 1-cells during input transitions.' },
      { id: 'bec515b-m4-mcq3', question: 'A partition pi has the Substitution Property (closed) if:', options: ['All blocks have equal size', 'Each input maps every block of pi into a single block of pi', 'Outputs are constant', 'States are minimized'], correctIndex: 1, explanation: 'Closure requires next states of any block under any input to stay grouped within one block of pi.' },
      { id: 'bec515b-m4-mcq4', question: 'SIC Fundamental-Mode asynchronous operation permits:', options: ['Multiple simultaneous input toggles', 'Only a single input variable change after circuit stabilization', 'Gated clock pulses', 'Zero feedback'], correctIndex: 1, explanation: 'SIC stands for Single-Input-Change while in a stable state.' }
    ],
    resources: [
      { id: 'bec515b-m4-r1', title: 'VTUGO BEC515B Page (Digital Switching & Finite Automata)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m4-r2', title: 'BEC515B Full Notes Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 1 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m4-r3', title: 'BEC515B Full Notes Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 2 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1eagUriCjrgwplUnWCkTYWufmey8n5aY2', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m4-r4', title: 'Printable Module 4 Async & Structure Handout', kind: 'Authorized PDF', description: 'Asynchronous hazards, SIC synthesis & closed partition decomposition.', url: '/api/subjects/BEC515B/modules/4/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515B-M5',
    subjectCode: 'BEC515B',
    moduleNumber: 5,
    unitLabel: 'Module',
    title: 'Memory, Definiteness & Information Losslessness of Finite Automata',
    introduction:
      'Module 5 (Zvi Kohavi 2022 Scheme) studies advanced structural classifications of Finite Automata: Finite-Memory Machines (order mu depending only on last mu inputs and outputs), Definite Machines (order mu depending solely on last mu inputs, tested via Contracting / Homing trees), Output-Span Memory, and Information-Lossless Machines (recovering unknown input sequences from observed outputs, Testing Table method, and Finite-Order Lossless inverse circuits).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515B)',
    topics: [
      {
        id: 'bec515b-m5-t1',
        number: '5.1',
        title: 'Finite-Memory, Definite & Output-Span Memory Machines',
        summary: 'Order-mu finite-memory tests, Definite Machine input shift-register canonical form, and Output-Span memory.',
        explanation: [
          'A sequential machine is a Finite-Memory Machine of order mu if its present output z(t) is uniquely determined by the last mu input symbols AND last mu output symbols: z(t) = f(x(t), x(t-1), ..., x(t-mu); z(t-1), ..., z(t-mu)). Thus it can be realized as a feedback shift-register circuit with bounded delay memory <= mu.',
          'A Definite Machine of order mu is a special case whose present state and output depend SOLELY on the last mu inputs (requiring NO output feedback—realizable purely as a feedforward tapped shift register!). Definiteness is tested via the Pairwise Testing Graph: M is definite iff its testing graph is completely loop-free (acyclic), with order mu equal to 1 + longest directed path length.',
          'Similarly, an Output-Span Machine determines state/output purely from the most recent mu output observations.'
        ],
        definitions: [
          { term: 'Definite Machine (Order mu)', definition: 'Finite automaton whose current output depends solely on the last mu inputs x(t-mu)...x(t), irrespective of initial state.' },
          { term: 'Finite-Memory Machine', definition: 'Machine whose current output is a function of a fixed finite window of past inputs AND past outputs.' }
        ],
        terminology: ['Finite-Memory Order mu', 'Definite Machine', 'Testing Graph (Loop-Free)', 'Output-Span Memory', 'Tapped Shift Register'],
        applications: ['Self-synchronizing digital scramblers, FIR sequence recognizers, and finite-window fault monitors.'],
        examTips: ['Always construct the Testing Table & Testing Graph carefully: ANY directed cycle (including self-loop) in the Testing Graph immediately proves the machine is NOT Finite-Memory / NOT Definite!']
      },
      {
        id: 'bec515b-m5-t2',
        number: '5.2',
        title: 'Information-Lossless Machines (IL) & Lossless of Finite Order (ILF)',
        summary: 'Unique input recovery from output + initial/final states, Implied-State Testing Table, and Order-mu inverse decoders.',
        explanation: [
          'A Finite Automaton is Information-Lossless (IL) if knowledge of its initial state, final state, and output sequence uniquely determines the entire transmitted input sequence (i.e., no two distinct input strings from any state S_i can reach the SAME next state S_j while emitting identical outputs!).',
          'To test for Information Losslessness, construct the Lossless Testing Table listing all state pairs (S_a, S_b) implied by states having identical outputs on different inputs: M is Information-Lossless iff NO diagonal pair (S_k, S_k) ever appears in the implication closure!',
          'A machine is Information-Lossless of Finite Order (ILF) of order mu if any input symbol x(t - mu) can be decoded immediately after observing only mu future outputs (without waiting for the final state). ILF holds iff the IL testing graph contains NO cycles/loops—enabling construction of a causal finite-delay Inverse Machine (decoder)!'
        ],
        definitions: [
          { term: 'Information-Lossless (IL) Machine', definition: 'Automaton where no two distinct input sequences starting at state s_i and ending at s_j produce identical output sequences.' },
          { term: 'IL of Finite Order mu (ILF)', definition: 'Information-lossless machine whose inverse decoder requires a bounded lookahead delay of at most mu time steps.' }
        ],
        terminology: ['Information-Lossless (IL)', 'ILF Order mu', 'Compatible Output Pairs', 'Diagonal Pair (S_k, S_k)', 'Inverse Machine'],
        workedExample: {
          problem: 'Check a 2-state Mealy machine for Information Losslessness where from S_A: input 0 -> (S_B, z=0), input 1 -> (S_A, z=1); and from S_B: input 0 -> (S_A, z=1), input 1 -> (S_B, z=0).',
          solutionSteps: [
            '1. From S_A, outputs on input 0 (z=0) and input 1 (z=1) are distinct -> no compatible pairs from S_A.',
            '2. From S_B, outputs on input 0 (z=1) and input 1 (z=0) are distinct -> no compatible pairs from S_B.',
            '3. Therefore, testing table has zero implied pairs and zero loops -> Machine is BOTH Information-Lossless (IL) AND Finite-Order ILF (order mu = 0)!'
          ],
          answer: 'Machine is Information-Lossless of Order mu = 0 (instantaneously invertible).'
        },
        applications: ['Reversible convolutional encoders, cryptographic stream ciphers, and lossless data compression automata.'],
        examTips: ['State the crisp 2-part rule for Information Losslessness: (1) IL iff Testing Table never reaches a repeated diagonal pair (S_i, S_i); (2) ILF iff Testing Graph has NO loops!']
      }
    ],
    diagrams: [
      {
        id: 'bec515b-m5-d1',
        topicId: 'bec515b-m5-t2',
        title: 'Definite & Information-Lossless Testing Graph vs. Inverse Machine',
        type: 'Signal Flow',
        caption: 'Pairwise state Testing Graph (acyclic = Finite Order; cycle-free ILF) feeding a bounded-delay Inverse Automaton.',
        labels: ['Original FSM M', 'Output Stream z(t)', 'Testing Graph (No Loops)', 'mu-Step Delay', 'Inverse Machine M^-1'],
        kind: 'svg',
        diagramKey: 'bec515b-lossless-memory',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515B Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515b-m5-f1',
        name: 'Finite-Memory Order Bound (Pairwise Graph)',
        latex: '\\mu = \\begin{cases} L_{\\max} + 1 & \\text{if Testing Graph is Acyclic} \\\\ \\infty \\;(\\text{Not Finite-Memory}) & \\text{if any Cycle exists} \\end{cases}',
        plainText: 'mu = L_max + 1 (if Testing Graph is acyclic); infinite if cyclic',
        variables: [{ symbol: 'L_{\\max}', meaning: 'Longest directed path length in pairwise Testing Graph' }],
        explanation: 'Determines exact memory order mu for Definite, Finite-Memory, and ILF automata.',
        application: 'Sizing shift-register realizations and inverse decoders.'
      }
    ],
    importantPoints: [
      'Every Definite Machine is automatically a Finite-Memory Machine, though the converse is false.',
      'A Finite-State Machine is Information-Lossless of Finite Order (ILF) iff its Testing Graph contains NO directed cycles and NO diagonal pairs (S_k, S_k).'
    ],
    examQuestions: [
      { id: 'bec515b-m5-q1', marks: 2, type: 'Short Answer', question: 'Differentiate between a Finite-Memory Machine and a Definite Machine.', answerOutline: ['Definite depends only on last mu inputs; Finite-Memory depends on last mu inputs AND last mu outputs.'] },
      { id: 'bec515b-m5-q2', marks: 5, type: 'Short Answer', question: 'Explain the Testing Table condition for Information Losslessness (IL) and Finite-Order Losslessness (ILF).', answerOutline: ['IL: no diagonal pair (S_k, S_k) reachable; ILF: IL AND Testing Graph is acyclic, with order mu = max path length + 1.'] },
      { id: 'bec515b-m5-q3', marks: 10, type: 'Numerical', question: 'Test a given 4-state Mealy machine for Definiteness, Finite Memory, and Information Losslessness using Testing Tables and Graphs.', answerOutline: ['Construct state-pair testing table, draw directed graph, check cycles & diagonal pairs, and compute exact order mu.'] }
    ],
    mcqs: [
      { id: 'bec515b-m5-mcq1', question: 'A sequential machine is Information-Lossless (IL) if its Testing Table contains:', options: ['At least one self-loop', 'NO diagonal repeated state pair (S_i, S_i)', 'Only diagonal pairs', 'Don’t-care outputs'], correctIndex: 1, explanation: 'Reaching (S_i, S_i) means two different input paths merge into the same state S_i with identical outputs, losing input information.' },
      { id: 'bec515b-m5-mcq2', question: 'If the Testing Graph of a machine has a directed cycle, the machine is:', options: ['Definite of order 1', 'NOT Finite-Order (infinite memory/order)', 'Always Moore', 'Instantaneously invertible'], correctIndex: 1, explanation: 'Any cycle permits arbitrarily long indistinguishable sequences, preventing finite-order memory or bounded ILF delay.' },
      { id: 'bec515b-m5-mcq3', question: 'Which machine can be realized purely as a feedforward tapped shift register on inputs with zero feedback?', options: ['Arbitrary Mealy FSM', 'Definite Machine', 'Turing Machine', 'Ring Counter'], correctIndex: 1, explanation: 'Definite machines depend solely on the last mu input symbols.' },
      { id: 'bec515b-m5-mcq4', question: 'If the longest path in an acyclic ILF Testing Graph has length L = 2, the lossless order mu equals:', options: ['1', '2', '3', 'Infinity'], correctIndex: 2, explanation: 'Order mu = L_max + 1 = 2 + 1 = 3.' }
    ],
    resources: [
      { id: 'bec515b-m5-r1', title: 'VTUGO BEC515B Page (Digital Switching & Finite Automata)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/digital-switching-and-finite-automata-theory-bec515b', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m5-r2', title: 'BEC515B Full Notes Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 1 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1zhWwELj3ENEvmaN2_NOepDMu_QpfwLUN', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m5-r3', title: 'BEC515B Full Notes Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Set 2 full-subject PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1eagUriCjrgwplUnWCkTYWufmey8n5aY2', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515b-m5-r4', title: 'Printable Module 5 Memory & Losslessness Handout', kind: 'Authorized PDF', description: 'Finite-memory, definite & information-lossless automata notes.', url: '/api/subjects/BEC515B/modules/5/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },

  // ===================== BEC515C: DATA STRUCTURES USING C++ =====================
  {
    id: 'BEC515C-M1',
    subjectCode: 'BEC515C',
    moduleNumber: 1,
    unitLabel: 'Module',
    title: 'C++ OOP Foundations, Pointers, Dynamic Memory & Asymptotic Complexity',
    introduction:
      'Module 1 refreshes C++ object-oriented abstractions—classes, constructors/destructors, pointers, references, dynamic heap allocation (new/delete), templates—and introduces Big-O time/space complexity analysis for embedded and systems software.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'bec515c-m1-t1',
        number: '1.1',
        title: 'Pointers, Dynamic Memory (new/delete), Classes & Templates',
        summary: 'Stack vs. Heap memory, pointer arithmetic, RAII destructors, deep vs. shallow copy, and generic templates.',
        explanation: [
          'C++ provides deterministic memory control crucial for resource-constrained ECE firmware. Local variables live on the Stack, whereas dynamic arrays/nodes allocated with `new` / `new[]` live on the Heap and must be released with `delete` / `delete[]` to prevent memory leaks and dangling pointers.',
          'Classes encapsulate private data with public methods. Whenever a class owns dynamic heap pointers, the Rule of Three applies: implement a custom Destructor (~Class), Copy Constructor (performing Deep Copy rather than shallow pointer aliasing), and Copy Assignment Operator. C++ `template <typename T>` enables type-safe generic containers.'
        ],
        definitions: [
          { term: 'Deep Copy vs. Shallow Copy', definition: 'Shallow copy duplicates only the pointer address (risking double-free crashes); Deep copy allocates fresh heap memory and copies elements.' },
          { term: 'Time Complexity O(f(n))', definition: 'Asymptotic upper bound describing worst-case growth of primitive operations as input size n -> infinity.' }
        ],
        terminology: ['Heap vs. Stack', 'Dangling Pointer', 'RAII', 'Copy Constructor', 'Big-O / Theta / Omega'],
        applications: ['Writing leak-free C++ ring buffers and device drivers for ARM/ESP32 microcontrollers.'],
        examTips: ['Always explain both memory leaks (forgetting delete) and dangling pointers (accessing after delete, fixed by setting ptr = nullptr).']
      }
    ],
    diagrams: [
      {
        id: 'bec515c-m1-d1',
        topicId: 'bec515c-m1-t1',
        title: 'C++ Stack vs. Heap Layout & Big-O Complexity Growth',
        type: 'System Architecture',
        caption: 'Pointer variable on Stack referencing dynamic Heap block alongside O(1), O(log n), O(n), O(n log n), and O(n^2) curves.',
        labels: ['Stack Frame', 'Pointer ptr', 'Heap Allocation', 'O(log n)', 'O(n log n)', 'O(n^2)'],
        kind: 'svg',
        diagramKey: 'bec515c-memory-bigo',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515C Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515c-m1-f1',
        name: '2D Row-Major Array Address Calculation',
        latex: '\\text{Addr}(A[i][j]) = B + w\\left(i \\cdot C + j\\right)',
        plainText: 'Addr(A[i][j]) = Base + w * (i * Cols + j)',
        variables: [
          { symbol: 'B', meaning: 'Base address of array' },
          { symbol: 'w', meaning: 'Element size in bytes (e.g., 4 for int)' },
          { symbol: 'C', meaning: 'Number of columns' }
        ],
        explanation: 'Computes exact byte offset in C++ contiguous row-major memory.',
        application: 'Direct DMA framebuffer indexing.'
      }
    ],
    importantPoints: [
      'Always pair `new[]` with `delete[]` and `new` with `delete`.',
      'Pass large objects by `const T&` reference to avoid expensive deep copies.'
    ],
    examQuestions: [
      { id: 'bec515c-m1-q1', marks: 2, type: 'Short Answer', question: 'Differentiate between a pointer and a reference in C++.', answerOutline: ['Pointer holds an address, can be null/reassigned; Reference is a non-null alias bound at initialization.'] },
      { id: 'bec515c-m1-q2', marks: 5, type: 'Short Answer', question: 'Why is a custom copy constructor needed when a C++ class allocates dynamic memory?', answerOutline: ['Default memberwise shallow copy causes two objects to share and double-free the same heap block.'] },
      { id: 'bec515c-m1-q3', marks: 10, type: 'Long Essay', question: 'Explain dynamic memory allocation in C++ and compare Big-O, Omega, and Theta asymptotic notations with examples.', answerOutline: ['new/delete lifecycle + formal mathematical bounds + recurrence example.'] }
    ],
    mcqs: [
      { id: 'bec515c-m1-mcq1', question: 'Which operator properly frees memory allocated via `int* arr = new int[50];`?', options: ['delete arr;', 'delete[] arr;', 'free(arr);', 'remove arr;'], correctIndex: 1, explanation: 'Array allocations with new[] require delete[] to invoke destructors and avoid UB.' },
      { id: 'bec515c-m1-mcq2', question: 'Which complexity grows slowest as n -> infinity?', options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n^2)'], correctIndex: 2, explanation: 'Logarithmic time O(log n) grows dramatically slower than linear or polynomial bounds.' },
      { id: 'bec515c-m1-mcq3', question: 'A pointer referencing memory that has already been deallocated is called:', options: ['Null pointer', 'Void pointer', 'Dangling pointer', 'Smart pointer'], correctIndex: 2, explanation: 'Accessing a dangling pointer causes undefined behavior.' },
      { id: 'bec515c-m1-mcq4', question: 'C++ templates achieve polymorphism at:', options: ['Runtime', 'Compile time', 'Link time only', 'OS kernel boot'], correctIndex: 1, explanation: 'Templates instantiate type-specific code at compile time (zero runtime overhead).' }
    ],
    resources: [
      { id: 'bec515c-m1-r1', title: 'VTUGO 5th Sem ECE Notes (BEC515C Module 1)', kind: 'External Link', description: 'External VTU study portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515c-m1-r2', title: 'Printable Module 1 C++ Handout', kind: 'Authorized PDF', description: 'Pointers, OOP memory & complexity cheat sheet.', url: '/api/subjects/BEC515C/modules/1/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515C-M2',
    subjectCode: 'BEC515C',
    moduleNumber: 2,
    unitLabel: 'Module',
    title: 'Stacks, Queues, Circular Queues & Expression Evaluation',
    introduction:
      'Module 2 implements Linear Abstract Data Types in C++: LIFO Stacks (Infix-to-Postfix conversion, Postfix evaluation, Recursion call stacks) and FIFO Linear/Circular/Priority Queues using modulo wrap-around arrays.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'bec515c-m2-t1',
        number: '2.1',
        title: 'Stacks, Infix-to-Postfix Conversion & Circular Queues',
        summary: 'O(1) push/pop, Shunting-Yard precedence rules, and Circular Queue `(rear + 1) % CAP` ring buffers.',
        explanation: [
          'A Stack enforces Last-In-First-Out (LIFO) discipline with `push()`, `pop()`, and `top()` all running in O(1) time. Classic applications include balanced parentheses validation, function call frames, and Shunting-Yard Infix-to-Postfix conversion (handling operator precedence `^` > `* /` > `+ -` and right-associativity of `^`).',
          'A naive array Queue suffers "false full" when `rear == CAP - 1` despite emptied front slots. A Circular Queue (Ring Buffer) solves this via modulo arithmetic: `rear = (rear + 1) % CAP` and `front = (front + 1) % CAP`, leaving 1 sentinel slot or tracking `count` to distinguish Full vs. Empty.'
        ],
        definitions: [
          { term: 'Circular Queue (Ring Buffer)', definition: 'Fixed-size FIFO array wrapping front and rear indices modulo capacity for continuous O(1) streaming.' }
        ],
        terminology: ['LIFO Stack', 'Infix / Postfix / Prefix', 'Circular Queue', 'Overflow / Underflow'],
        workedExample: {
          problem: 'Convert Infix `A + B * C - D / E` to Postfix and evaluate `5 3 2 * + 8 4 / -`.',
          solutionSteps: [
            '1. Operator precedence: * and / bind tighter than + and -.',
            '2. `A + (B*C) - (D/E)` -> Postfix: `A B C * + D E / -`.',
            '3. Evaluate `5 3 2 * + 8 4 / -`: push 5,3,2 -> `*` gives 6 -> `+` gives 11 -> push 8,4 -> `/` gives 2 -> `-` gives 11 - 2 = 9.'
          ],
          answer: 'Postfix: A B C * + D E / - ; Evaluation result = 9.'
        },
        applications: ['UART serial RX/TX DMA ring buffers and RTOS task message queues.'],
        examTips: ['Write the trace table (Scanned Token | Stack | Postfix Output) step-by-step for full marks!']
      }
    ],
    diagrams: [
      {
        id: 'bec515c-m2-d1',
        topicId: 'bec515c-m2-t1',
        title: 'LIFO Stack Operations & Modulo Circular Queue Ring Buffer',
        type: 'System Architecture',
        caption: 'Stack push/pop pointer mechanics alongside an 8-slot Circular Queue wrapping rear -> 0.',
        labels: ['top', 'push()', 'pop()', 'front', 'rear = (rear+1)%N'],
        kind: 'svg',
        diagramKey: 'bec515c-stack-queue',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515C Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515c-m2-f1',
        name: 'Circular Queue Full & Advance Conditions',
        latex: '\\text{Full}: (\\text{rear} + 1) \\bmod N == \\text{front}, \\quad \\text{Empty}: \\text{front} == -1',
        plainText: 'Full: (rear + 1) % N == front',
        variables: [{ symbol: 'N', meaning: 'Fixed buffer capacity' }],
        explanation: 'Enables wrap-around O(1) enqueue and dequeue without array shifting.',
        application: 'Interrupt-safe embedded ring buffers.'
      }
    ],
    importantPoints: [
      'Postfix expressions require NO parentheses and evaluate in a single left-to-right stack pass.',
      'Infix `^` (exponentiation) is right-associative; `+ - * /` are left-associative.'
    ],
    examQuestions: [
      { id: 'bec515c-m2-q1', marks: 2, type: 'Short Answer', question: 'Why is a Circular Queue superior to a linear array queue?', answerOutline: ['Reuses freed front slots via modulo wrap-around, eliminating false overflow.'] },
      { id: 'bec515c-m2-q2', marks: 5, type: 'Numerical', question: 'Convert `(A + B) * (C - D / E)` to Postfix showing stack contents at each token.', answerOutline: ['Result: A B + C D E / - *.'] },
      { id: 'bec515c-m2-q3', marks: 10, type: 'Long Essay', question: 'Write a complete C++ template class for Circular Queue supporting enqueue, dequeue, peek, and wrap-around checks.', answerOutline: ['Provide full C++ class with front, rear, count/modulo checks, and O(1) complexity analysis.'] }
    ],
    mcqs: [
      { id: 'bec515c-m2-mcq1', question: 'Which data structure handles nested function calls and return addresses?', options: ['Queue', 'Stack', 'Hash Table', 'BST'], correctIndex: 1, explanation: 'Call frames unwind in LIFO order on the execution stack.' },
      { id: 'bec515c-m2-mcq2', question: 'What is the postfix value of `6 2 3 + - 3 8 2 / + *`?', options: ['5', '7', '1', '14'], correctIndex: 1, explanation: '6 - (2+3) = 1; 3 + (8/2) = 7; 1 * 7 = 7.' },
      { id: 'bec515c-m2-mcq3', question: 'In a circular queue of size N=6 (1 sentinel slot), maximum storable items is:', options: ['4', '5', '6', '7'], correctIndex: 1, explanation: 'Reserving 1 empty slot to distinguish full from empty leaves N - 1 = 5 usable slots.' },
      { id: 'bec515c-m2-mcq4', question: 'The worst-case time complexity of `push()` on an array-backed bounded stack is:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], correctIndex: 0, explanation: 'Direct index increment and assignment takes constant O(1) time.' }
    ],
    resources: [
      { id: 'bec515c-m2-r1', title: 'VTUGO 5th Sem ECE Notes (BEC515C Module 2)', kind: 'External Link', description: 'External VTU study portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515c-m2-r2', title: 'Printable Module 2 Stacks & Queues Handout', kind: 'Authorized PDF', description: 'C++ stack/queue code & postfix conversion.', url: '/api/subjects/BEC515C/modules/2/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515C-M3',
    subjectCode: 'BEC515C',
    moduleNumber: 3,
    unitLabel: 'Module',
    title: 'Linked Lists: Singly, Doubly, Circular & Polynomial Applications',
    introduction:
      'Module 3 covers dynamic pointer-linked node structures in C++: Singly Linked Lists (SLL), Doubly Linked Lists (DLL), Circular Linked Lists (CLL), head/tail insertion & deletion pointer rewiring, and sparse polynomial addition.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'bec515c-m3-t1',
        number: '3.1',
        title: 'Singly, Doubly & Circular Linked Lists in C++',
        summary: 'Node structs, O(1) head insertion, bidirectional DLL traversal, and O(1) tail-referenced CLL.',
        explanation: [
          'Unlike contiguous arrays, Linked Lists store elements in non-contiguous Heap nodes connected by pointers, enabling O(1) insertion/deletion given a predecessor pointer without shifting n elements, at the cost of O(n) sequential search and extra pointer memory.',
          'A Doubly Linked List (DLL) stores both `prev` and `next` pointers, allowing O(1) deletion of an arbitrary node pointer and bidirectional traversal. A Circular Linked List (CLL) connects the last node’s `next` back to `head` (maintaining a `tail` pointer makes both front and back insertion O(1)!).'
        ],
        definitions: [
          { term: 'Doubly Linked List', definition: 'Linked list whose nodes maintain both forward (`next`) and backward (`prev`) pointers.' }
        ],
        terminology: ['SLL', 'DLL', 'CLL', 'Sentinel Head Node', 'Polynomial Linked List'],
        applications: ['OS round-robin task schedulers (CLL) and LRU cache eviction lists (DLL + Hash Map).'],
        examTips: ['Always update `newNode->next` BEFORE overwriting `prev->next` so you never lose the remainder of the list!']
      }
    ],
    diagrams: [
      {
        id: 'bec515c-m3-d1',
        topicId: 'bec515c-m3-t1',
        title: 'Singly, Doubly & Circular Linked List Pointer Rewiring',
        type: 'System Architecture',
        caption: 'Memory node diagrams showing data fields, prev/next pointers, nullptr termination, and circular tail->head link.',
        labels: ['head', 'data | next', 'prev | data | next', 'nullptr', 'tail->next = head'],
        kind: 'svg',
        diagramKey: 'bec515c-linked-lists',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515C Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515c-m3-f1',
        name: 'Linked List Complexity Profile',
        latex: '\\text{Insert Head}: O(1), \\quad \\text{Search}: O(n), \\quad \\text{Delete Middle (given ptr in DLL)}: O(1)',
        plainText: 'Head insert O(1); Search O(n); DLL delete with ptr O(1)',
        variables: [{ symbol: 'n', meaning: 'Number of nodes in list' }],
        explanation: 'Contrasts pointer manipulation efficiency against lack of O(1) random indexing.',
        application: 'Dynamic memory allocation pools.'
      }
    ],
    importantPoints: [
      'Always handle empty-list (`head == nullptr`) and single-node edge cases explicitly in C++ destructors and delete methods.',
      'DLL uses twice the pointer overhead of SLL but enables O(1) deletion without searching for predecessor.'
    ],
    examQuestions: [
      { id: 'bec515c-m3-q1', marks: 2, type: 'Short Answer', question: 'What is the advantage of maintaining a `tail` pointer instead of `head` in a Circular Linked List?', answerOutline: ['Allows O(1) insertion at both front (`tail->next`) and rear (`tail`).'] },
      { id: 'bec515c-m3-q2', marks: 5, type: 'Short Answer', question: 'Write a C++ function to reverse a Singly Linked List iteratively in O(n) time and O(1) space.', answerOutline: ['Use three pointers: prev=nullptr, curr=head, next=nullptr; reverse links in one loop.'] },
      { id: 'bec515c-m3-q3', marks: 10, type: 'Long Essay', question: 'Implement Doubly Linked List insertion, deletion, and display in C++ and show how sparse polynomials are added using linked lists.', answerOutline: ['Full DLL Node struct, prev/next rewiring, and two-pointer merge of sorted exponent lists.'] }
    ],
    mcqs: [
      { id: 'bec515c-m3-mcq1', question: 'Time complexity to search for a key in an unsorted Singly Linked List of n nodes is:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correctIndex: 2, explanation: 'Sequential pointer traversal checks up to n nodes in worst case.' },
      { id: 'bec515c-m3-mcq2', question: 'Which linked list allows O(1) backward traversal from any node?', options: ['Singly Linked List', 'Doubly Linked List', 'Array list', 'Queue'], correctIndex: 1, explanation: 'DLL stores a `prev` pointer per node.' },
      { id: 'bec515c-m3-mcq3', question: 'In a non-empty Circular Singly Linked List, the last node’s `next` pointer holds:', options: ['nullptr', 'Address of head node', 'Address of itself', '-1'], correctIndex: 1, explanation: 'Last node links back to head, forming a closed cycle.' },
      { id: 'bec515c-m3-mcq4', question: 'Deleting the first node of a Singly Linked List takes:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], correctIndex: 0, explanation: 'Save head, advance head = head->next, delete old head: O(1).' }
    ],
    resources: [
      { id: 'bec515c-m3-r1', title: 'VTUGO 5th Sem ECE Notes (BEC515C Module 3)', kind: 'External Link', description: 'External VTU study portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515c-m3-r2', title: 'Printable Module 3 Linked Lists Handout', kind: 'Authorized PDF', description: 'SLL, DLL, CLL C++ pointer diagrams.', url: '/api/subjects/BEC515C/modules/3/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515C-M4',
    subjectCode: 'BEC515C',
    moduleNumber: 4,
    unitLabel: 'Module',
    title: 'Trees: Binary Trees, BST Operations, Traversals & AVL Rotations',
    introduction:
      'Module 4 covers hierarchical tree structures: Binary Tree properties and DFS/BFS traversals (Preorder, Inorder, Postorder, Level-Order), Binary Search Trees (BST search, insert, delete), and height-balanced AVL Trees (LL, RR, LR, RL rotations).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'bec515c-m4-t1',
        number: '4.1',
        title: 'Binary Search Trees (BST), Traversals & Self-Balancing AVL Trees',
        summary: 'Inorder sorted output, BST deletion (3 cases), balance factor BF = h_L - h_R in {-1,0,+1}, and LL/RR/LR/RL rotations.',
        explanation: [
          'A Binary Search Tree maintains the invariant `left->key < node->key < right->key`. Consequently, Inorder traversal (Left-Root-Right) visits keys in ascending sorted order! Deletion handles three cases: (1) Leaf -> delete directly, (2) One child -> replace with child, (3) Two children -> replace with Inorder Successor (minimum in right subtree) and delete successor.',
          'An unbalanced skewed BST degrades to O(n). An AVL Tree enforces height balance: Balance Factor BF = height(Left) - height(Right) must stay in {-1, 0, +1} at every node, guaranteeing O(log n) worst-case height. Imbalances are restored via O(1) single (LL, RR) or double (LR, RL) rotations.'
        ],
        definitions: [
          { term: 'Balance Factor (AVL)', definition: 'Height of left subtree minus height of right subtree; valid AVL nodes satisfy |BF| <= 1.' }
        ],
        terminology: ['Inorder / Preorder / Postorder', 'Inorder Successor', 'AVL Rotation (LL/RR/LR/RL)', 'Complete Binary Tree'],
        workedExample: {
          problem: 'Insert keys {10, 20, 30} sequentially into an initially empty AVL tree.',
          solutionSteps: [
            '1. Insert 10 -> root=10 (BF=0).',
            '2. Insert 20 -> right child of 10 (BF(10)=-1).',
            '3. Insert 30 -> right child of 20 -> BF(10) = -2 (Right-Right imbalance!).',
            '4. Perform Left (RR) Rotation around 10 -> 20 becomes new root with Left=10, Right=30 (all BF=0).'
          ],
          answer: 'Balanced AVL tree with root 20, left child 10, right child 30.'
        },
        applications: ['Expression AST compilers, embedded routing tables, and C++ std::map balanced trees.'],
        examTips: ['Remember LR rotation = Left-rotate left child, then Right-rotate root!']
      }
    ],
    diagrams: [
      {
        id: 'bec515c-m4-d1',
        topicId: 'bec515c-m4-t1',
        title: 'Binary Search Tree & AVL Left-Right Rotation Mechanics',
        type: 'Flowchart & Tree',
        caption: 'BST ordering invariant alongside RR single left rotation restoring |BF| <= 1.',
        labels: ['Root 20 (BF=0)', 'Left 10', 'Right 30', 'RR Left Rotation'],
        kind: 'svg',
        diagramKey: 'bec515c-bst-avl',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515C Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515c-m4-f1',
        name: 'Binary Tree Maximum Nodes & AVL Height Bound',
        latex: 'n_{\\max}(h) = 2^{h+1} - 1, \\quad h_{\\text{AVL}} < 1.44 \\log_2(n + 2)',
        plainText: 'n_max = 2^(h+1) - 1; h_AVL < 1.44 * log2(n+2)',
        variables: [{ symbol: 'h', meaning: 'Tree height (root at height 0)' }],
        explanation: 'Guarantees logarithmic search, insertion, and deletion in AVL trees.',
        application: 'Worst-case latency bounds for indexed symbol tables.'
      }
    ],
    importantPoints: [
      'Inorder traversal of a valid BST ALWAYS produces keys in ascending sorted order.',
      'Preorder + Inorder (or Postorder + Inorder) uniquely reconstructs any binary tree.'
    ],
    examQuestions: [
      { id: 'bec515c-m4-q1', marks: 2, type: 'Short Answer', question: 'What is the Balance Factor of an AVL node and what values are permitted?', answerOutline: ['BF = height(Left) - height(Right); permitted values are -1, 0, +1.'] },
      { id: 'bec515c-m4-q2', marks: 5, type: 'Numerical', question: 'Given Preorder: A B D E C F and Inorder: D B E A F C, construct the binary tree and write its Postorder.', answerOutline: ['Root A; Left subtree {D,B,E}; Right subtree {F,C}. Postorder: D E B F C A.'] },
      { id: 'bec515c-m4-q3', marks: 10, type: 'Diagram-Based', question: 'Insert {30, 20, 40, 10, 25, 5, 15} into an AVL tree showing balance factors and rotations.', answerOutline: ['Step-by-step insertion with BF updates and rotations where |BF| = 2.'] }
    ],
    mcqs: [
      { id: 'bec515c-m4-mcq1', question: 'Which traversal of a Binary Search Tree prints keys in sorted ascending order?', options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'], correctIndex: 1, explanation: 'Inorder visits Left -> Root -> Right.' },
      { id: 'bec515c-m4-mcq2', question: 'When inserting into the Left subtree of the Right child causes an AVL imbalance, which rotation is needed?', options: ['LL', 'RR', 'LR', 'RL'], correctIndex: 3, explanation: 'Right-Left (RL) double rotation fixes an imbalance in the Left child of the Right subtree.' },
      { id: 'bec515c-m4-mcq3', question: 'Worst-case search time in a degenerate skewed BST of n nodes is:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correctIndex: 2, explanation: 'A skewed BST degenerates into a linked list of length n.' },
      { id: 'bec515c-m4-mcq4', question: 'A full binary tree with 15 nodes has height (counting root at 0):', options: ['2', '3', '4', '5'], correctIndex: 1, explanation: '2^(3+1) - 1 = 15 => height = 3.' }
    ],
    resources: [
      { id: 'bec515c-m4-r1', title: 'VTUGO 5th Sem ECE Notes (BEC515C Module 4)', kind: 'External Link', description: 'External VTU study portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515c-m4-r2', title: 'Printable Module 4 Trees & AVL Handout', kind: 'Authorized PDF', description: 'Traversals, BST deletion & AVL rotations.', url: '/api/subjects/BEC515C/modules/4/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515C-M5',
    subjectCode: 'BEC515C',
    moduleNumber: 5,
    unitLabel: 'Module',
    title: 'Graphs (BFS & DFS), Sorting Algorithms & Hashing Techniques',
    introduction:
      'Module 5 covers Graph representations (Adjacency Matrix vs. Adjacency List), Breadth-First Search (BFS) and Depth-First Search (DFS), efficient Sorting algorithms (Merge Sort, Quick Sort, Heap Sort), and Hash Tables with collision resolution.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'bec515c-m5-t1',
        number: '5.1',
        title: 'Graph Representations, BFS/DFS, Sorting & Hashing',
        summary: 'O(V+E) BFS/DFS traversals, QuickSort/MergeSort divide-and-conquer, and Hash Collision resolution.',
        explanation: [
          'Sparse graphs (E << V^2) are stored efficiently via Adjacency Lists in O(V + E) space. Breadth-First Search (BFS) uses a Queue to explore level-by-level and finds shortest unweighted paths; Depth-First Search (DFS) uses Recursion/Stack for cycle detection and topological sorting. Both run in O(V + E) time.',
          'Merge Sort guarantees O(n log n) worst-case stable sorting using O(n) auxiliary space; Quick Sort averages O(n log n) in-place (O(n^2) worst case on sorted pivots); Heap Sort achieves O(n log n) worst-case in-place.',
          'Hashing maps keys via h(k) = k mod m in O(1) expected time. Collisions are resolved via Separate Chaining (linked lists per bucket) or Open Addressing (Linear Probing, Quadratic Probing, Double Hashing).'
        ],
        definitions: [
          { term: 'Load Factor (alpha)', definition: 'Ratio n / m of stored elements to hash table bucket capacity; keeping alpha < 0.75 preserves O(1) lookup.' }
        ],
        terminology: ['Adjacency List', 'BFS (Queue)', 'DFS (Stack)', 'Quick Sort', 'Merge Sort', 'Separate Chaining', 'Linear Probing'],
        applications: ['Network shortest-path routing, PCB netlist connectivity checks, and O(1) compiler symbol tables.'],
        examTips: ['Compare Merge Sort vs. Quick Sort clearly on stability, auxiliary memory, and worst-case vs. average-case complexity.']
      }
    ],
    diagrams: [
      {
        id: 'bec515c-m5-d1',
        topicId: 'bec515c-m5-t1',
        title: 'Graph BFS Queue Traversal & Hash Table Separate Chaining',
        type: 'Flowchart & Tree',
        caption: 'Directed graph level-order BFS exploration paired with modulo-7 Separate Chaining hash bucket chains.',
        labels: ['Adjacency List', 'BFS Queue', 'h(k) = k mod 7', 'Bucket Chain'],
        kind: 'svg',
        diagramKey: 'bec515c-graph-hash',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515C Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515c-m5-f1',
        name: 'Linear Probing & Load Factor',
        latex: 'h_i(k) = (h(k) + i) \\bmod m, \\quad \\alpha = \\frac{n}{m}',
        plainText: 'h_i(k) = (h(k) + i) % m; alpha = n / m',
        variables: [
          { symbol: 'm', meaning: 'Hash table size (preferably prime)' },
          { symbol: 'i', meaning: 'Probe attempt index 0, 1, 2...' }
        ],
        explanation: 'Resolves open-addressing collisions sequentially; susceptible to primary clustering.',
        application: 'Compact embedded lookup tables.'
      }
    ],
    importantPoints: [
      'BFS uses a Queue; DFS uses a Stack (or call stack).',
      'Merge Sort is stable and O(n log n) worst-case; Quick Sort is in-place O(n log n) average.'
    ],
    examQuestions: [
      { id: 'bec515c-m5-q1', marks: 2, type: 'Short Answer', question: 'What is Primary Clustering in Hashing?', answerOutline: ['Long contiguous runs of occupied slots formed by Linear Probing that increase subsequent probe lengths.'] },
      { id: 'bec515c-m5-q2', marks: 5, type: 'Numerical', question: 'Insert keys {22, 15, 29, 8, 36} into a hash table of size m=7 using h(k)=k mod 7 and Linear Probing.', answerOutline: ['22->1, 15->1(collision)->2, 29->1->3, 8->1->4, 36->1->5.'] },
      { id: 'bec515c-m5-q3', marks: 10, type: 'Long Essay', question: 'Trace BFS and DFS on a 6-vertex graph and write C++ code for Merge Sort.', answerOutline: ['Adjacency list + queue/stack trace + recursive mergeSort/merge C++ functions.'] }
    ],
    mcqs: [
      { id: 'bec515c-m5-mcq1', question: 'Which data structure is used internally by Breadth-First Search (BFS)?', options: ['Stack', 'Queue', 'AVL Tree', 'Max Heap'], correctIndex: 1, explanation: 'BFS visits vertices in FIFO level order using a Queue.' },
      { id: 'bec515c-m5-mcq2', question: 'Which sorting algorithm guarantees O(n log n) worst-case time AND stability?', options: ['Quick Sort', 'Bubble Sort', 'Merge Sort', 'Selection Sort'], correctIndex: 2, explanation: 'Merge Sort always divides in half and merges stably in O(n log n).' },
      { id: 'bec515c-m5-mcq3', question: 'What is the time complexity of BFS and DFS using an Adjacency List?', options: ['O(V)', 'O(V + E)', 'O(V^2)', 'O(V * E)'], correctIndex: 1, explanation: 'Each vertex and edge is inspected once in O(V + E).' },
      { id: 'bec515c-m5-mcq4', question: 'Double hashing eliminates primary and secondary clustering by:', options: ['Using linked lists', 'Using a second hash function for probe step size', 'Sorting keys first', 'Increasing alpha > 1'], correctIndex: 1, explanation: 'Step size h2(k) depends on the key, dispersing probe sequences.' }
    ],
    resources: [
      { id: 'bec515c-m5-r1', title: 'VTUGO 5th Sem ECE Notes (BEC515C Module 5)', kind: 'External Link', description: 'External VTU study portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515c-m5-r2', title: 'Printable Module 5 Graphs & Hashing Handout', kind: 'Authorized PDF', description: 'BFS/DFS, sorting comparison, and hashing.', url: '/api/subjects/BEC515C/modules/5/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },

  // ===================== BEC515D: SATELLITE & OPTICAL COMMUNICATION =====================
  {
    id: 'BEC515D-M1',
    subjectCode: 'BEC515D',
    moduleNumber: 1,
    unitLabel: 'Module',
    title: 'Orbital Mechanics, Geostationary Orbits & Satellite Subsystems',
    introduction:
      'Module 1 introduces satellite communications: Kepler’s three laws of planetary motion, orbital elements, Geostationary Earth Orbit (GEO ~35,786 km) look angles (azimuth/elevation), launch vehicles, and spacecraft subsystems (Power, TTC, AOCS, Transponders).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=11noSjfqhQeTQBJiiXOR9Km37qX_aRN9_',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515D)',
    topics: [
      {
        id: 'bec515d-m1-t1',
        number: '1.1',
        title: 'Kepler’s Laws, GEO Orbits, Look Angles & Spacecraft Subsystems',
        summary: 'Orbital period T^2 proportional to a^3, GEO altitude 35,786 km, Elevation/Azimuth geometry, and Bent-Pipe Transponders.',
        explanation: [
          'Kepler’s First Law states satellite orbits are ellipses with Earth’s center at one focus. The Second Law states the radius vector sweeps equal areas in equal times (faster at perigee, slower at apogee). The Third Law relates orbital period T to semi-major axis a: T^2 = (4*pi^2 / mu) a^3, where mu = 3.986 x 10^14 m^3/s^2.',
          'Matching Earth’s sidereal rotation (23h 56m 4s) in a circular equatorial prograde orbit yields the Geostationary Orbit (GEO) at radius 42,164 km (altitude 35,786 km above equator), allowing fixed dish antennas without active tracking.',
          'Core spacecraft bus subsystems include Attitude & Orbit Control (AOCS), Telemetry, Tracking & Command (TT&C), Solar/Battery Power, Thermal Control, and the Communications Payload (LNA, Frequency Translator 6/4 GHz C-band or 14/12 GHz Ku-band, and TWTA/SSPA high-power amplifiers).'
        ],
        definitions: [
          { term: 'Geostationary Orbit (GEO)', definition: 'Circular equatorial orbit at 35,786 km altitude with zero inclination and 23h56m period so satellite appears stationary from Earth.' },
          { term: 'Transponder', definition: 'RF repeater channel aboard a satellite receiving weak uplink, translating frequency, and amplifying downlink.' }
        ],
        terminology: ['Kepler’s 3rd Law', 'Apogee / Perigee', 'Azimuth & Elevation', 'TT&C', 'AOCS', 'C/Ku/Ka Bands'],
        workedExample: {
          problem: 'Calculate the orbital radius and altitude of a geostationary satellite using mu = 3.986 x 10^5 km^3/s^2 and T = 86,164 s.',
          solutionSteps: [
            '1. a^3 = (mu * T^2) / (4 * pi^2) = (3.986e5 * 86164^2) / 39.4784 = 7.4959 x 10^13 km^3.',
            '2. a = (7.4959 x 10^13)^(1/3) = 42,164 km.',
            '3. Altitude h = a - R_earth = 42,164 - 6,378 = 35,786 km.'
          ],
          answer: 'Orbital radius = 42,164 km; Altitude = 35,786 km.'
        },
        applications: ['INSAT/GSAT DTH broadcasting and maritime broadband backhaul.'],
        examTips: ['Use sidereal day 86,164 s (NOT solar day 86,400 s) when deriving GEO altitude!']
      }
    ],
    diagrams: [
      {
        id: 'bec515d-m1-d1',
        topicId: 'bec515d-m1-t1',
        title: 'Keplerian Ellipse, GEO Orbit & Bent-Pipe Transponder Architecture',
        type: 'System Architecture',
        caption: 'Elliptical orbit showing Apogee/Perigee foci and a 6/4 GHz satellite transponder RF chain (BPF -> LNA -> Mixer -> TWTA).',
        labels: ['Earth Focus', 'Perigee / Apogee', '6 GHz Uplink', 'LNA + LO 2.225 GHz', 'TWTA', '4 GHz Downlink'],
        kind: 'svg',
        diagramKey: 'bec515d-geo-transponder',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515D Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515d-m1-f1',
        name: 'Kepler’s Third Law (Orbital Period)',
        latex: 'T = 2\\pi \\sqrt{\\frac{a^3}{\\mu}}, \\quad \\mu = GM_E = 3.986 \\times 10^5\\;\\text{km}^3/\\text{s}^2',
        plainText: 'T = 2*pi * sqrt(a^3 / mu)',
        variables: [
          { symbol: 'a', meaning: 'Semi-major axis (km)' },
          { symbol: '\\mu', meaning: 'Earth gravitational parameter' }
        ],
        explanation: 'Relates orbital period strictly to semi-major axis size.',
        application: 'Determining LEO, MEO, and GEO orbital periods.'
      }
    ],
    importantPoints: [
      'One-way GEO propagation delay is ~120 ms (round-trip ~240–270 ms).',
      'Uplink frequency is always higher than downlink frequency (e.g., 6/4 GHz, 14/12 GHz) because rain/path loss is higher at higher frequencies where ground stations have ample transmitter power.'
    ],
    examQuestions: [
      { id: 'bec515d-m1-q1', marks: 2, type: 'Short Answer', question: 'Why is the uplink frequency higher than the downlink frequency in satellite transponders?', answerOutline: ['Free-space/rain loss scales with f^2; high-power ground stations overcome higher uplink loss while power-limited satellites transmit on lower downlink frequencies.'] },
      { id: 'bec515d-m1-q2', marks: 5, type: 'Numerical', question: 'Calculate one-way propagation delay to a GEO satellite at slant range 38,500 km.', answerOutline: ['t = d / c = 38,500,000 / (3 x 10^8) = 128.3 ms.'] },
      { id: 'bec515d-m1-q3', marks: 10, type: 'Long Essay', question: 'State Kepler’s three laws, derive GEO orbital radius, and explain TT&C and AOCS spacecraft subsystems.', answerOutline: ['Laws 1–3, GEO derivation (42,164 km), and subsystem block functions.'] }
    ],
    mcqs: [
      { id: 'bec515d-m1-mcq1', question: 'Approximate altitude of a Geostationary satellite above Earth’s equator is:', options: ['500 km', '2,000 km', '20,200 km', '35,786 km'], correctIndex: 3, explanation: '42,164 - 6,378 = 35,786 km.' },
      { id: 'bec515d-m1-mcq2', question: 'Where does a satellite move fastest in an elliptical orbit?', options: ['Apogee', 'Perigee', 'Minor axis', 'Stationary everywhere'], correctIndex: 1, explanation: 'By Kepler’s 2nd Law, speed peaks at closest approach (Perigee).' },
      { id: 'bec515d-m1-mcq3', question: 'In a C-band 6/4 GHz transponder, the local oscillator frequency shifting 6 GHz to 4 GHz is:', options: ['2 GHz', '2.225 GHz', '10 GHz', '4 GHz'], correctIndex: 1, explanation: 'Standard C-band LO is 2225 MHz (2.225 GHz): 6.175 - 2.225 = 3.950 GHz.' },
      { id: 'bec515d-m1-mcq4', question: 'Which subsystem stabilizes satellite orientation using reaction wheels and thrusters?', options: ['TWTA', 'AOCS', 'LNA', 'Mux'], correctIndex: 1, explanation: 'Attitude and Orbit Control System (AOCS) maintains antenna pointing.' }
    ],
    resources: [
      { id: 'bec515d-m1-r1', title: 'VTUGO BEC515D Page (Satellite & Optical Comm)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m1-r2', title: 'BEC515D Module 1 Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 1 Set 1 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=11noSjfqhQeTQBJiiXOR9Km37qX_aRN9_', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m1-r3', title: 'BEC515D Module 1 Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 1 Set 2 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1PUrIiV8S1yBg_fAxn-AXeHj7Y3gRd4sR', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m1-r4', title: 'Printable Module 1 Satellite Orbits Handout', kind: 'Authorized PDF', description: 'Kepler laws, GEO derivation & subsystems.', url: '/api/subjects/BEC515D/modules/1/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515D-M2',
    subjectCode: 'BEC515D',
    moduleNumber: 2,
    unitLabel: 'Module',
    title: 'Satellite Subsystems (Power, AOCS, TT&C, Payload) & Earth Stations',
    introduction:
      'Module 2 (2022 Scheme BEC515D) examines the Space Segment and Ground Segment in detail: Satellite Bus Subsystems (Solar/Battery Power Supply, Attitude & Orbit Control AOCS, Telemetry, Tracking & Command TT&C, Thermal Control, and Bent-Pipe/Regenerative Communication Payload) alongside Earth Station engineering (Types, Architecture, RF/Baseband Design, System Testing, Antenna Hardware, and Satellite Tracking techniques).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1DGgMpYNKctMhiWcwiaS-ycPqRuOVg2Ta',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515D)',
    topics: [
      {
        id: 'bec515d-m2-t1',
        number: '2.1',
        title: 'Satellite Bus & Payload Subsystems: Power, AOCS, TT&C, Thermal & Transponders',
        summary: 'Solar arrays/eclipse NiH2-Li-ion batteries, 3-axis vs. spin stabilization, TT&C housekeeping, and multi-channel transponders.',
        explanation: [
          'A communication satellite consists of the Bus (support infrastructure) and the Payload (antennas and transponders). The Power Subsystem combines GaAs/silicon solar arrays with rechargeable batteries (NiH2 / Li-ion) that power the spacecraft during equinoctial eclipses lasting up to 72 minutes.',
          'The Attitude and Orbit Control System (AOCS) maintains antenna pointing within < 0.1 deg using spin stabilization or 3-axis reaction wheels/momentum wheels plus hydrazine thrusters for North-South and East-West station-keeping. Telemetry, Tracking & Command (TT&C) reports spacecraft health sensors, measures range/range-rate, and executes ground telecommands.',
          'The Communications Payload receives weak uplink RF via wideband Low-Noise Amplifiers (LNA), splits channels through Input Multiplexers (IMUX), shifts frequency (e.g., 6/4 GHz C-band), amplifies via Traveling Wave Tube Amplifiers (TWTA) or Solid-State Power Amplifiers (SSPA), and recombines via OMUX.'
        ],
        definitions: [
          { term: 'TT&C Subsystem', definition: 'Telemetry, Tracking, and Command link monitoring satellite temperature/voltage/attitude, ranging orbital position, and executing ground control commands.' },
          { term: '3-Axis Stabilization', definition: 'Attitude control using internal orthogonally mounted momentum/reaction wheels and sun/earth sensors without spinning the entire satellite body.' }
        ],
        terminology: ['Power Subsystem & Eclipse', 'AOCS (Spin vs. 3-Axis)', 'Station Keeping', 'TT&C', 'IMUX / TWTA / OMUX'],
        applications: ['GEO communication satellites (GSAT/Intelsat) and regenerative Ka-band broadband payloads.'],
        examTips: ['Always explain both Thermal Control (MLI blankets, heat pipes, optical solar reflectors) and Power eclipse storage when describing Spacecraft Bus Subsystems.']
      },
      {
        id: 'bec515d-m2-t2',
        number: '2.2',
        title: 'Earth Station: Types, Architecture, Design, Testing, Hardware & Tracking',
        summary: 'Transmit-only, receive-only (TVRO), and interactive duplex Earth stations, RF front-end G/T & EIRP design, and Step-Track / Monopulse tracking.',
        explanation: [
          'Earth Stations classify by mission: Fixed/Gateway Teleports (11–30 m Cassegrain dishes), VSAT enterprise terminals, Mobile/Maritime/Aeronautical terminals, and Direct-to-Home TV Receive-Only (TVRO) terminals.',
          'Earth Station Architecture cascades Baseband Modems -> IF (70/140 MHz) -> Up/Down-Converters -> High Power Amplifiers (Klystron/TWTA/SSPA) or Cryogenic/Cooled LNAs mounted directly behind the Cassegrain/Gregorian sub-reflector to maximize Figure of Merit G/T.',
          'Earth Station Design & Testing verifies EIRP, G/T via Y-factor radio-star/cold-sky measurements, cross-polarization isolation (> 30 dB), and sidelobe envelopes. Large non-stationary or inclined-orbit satellites require Tracking Hardware: Program Tracking, Step-Track (hill-climbing signal peak), or precision Monopulse closed-loop RF tracking.'
        ],
        definitions: [
          { term: 'G/T Figure of Merit', definition: 'Ratio of Earth station receive antenna gain to system noise temperature (dB/K), quantifying receive sensitivity.' },
          { term: 'Cassegrain Dual-Reflector Antenna', definition: 'Parabolic main dish paired with hyperbolic sub-reflector allowing heavy LNA/HPA feeds to sit behind the main vertex.' }
        ],
        terminology: ['TVRO & VSAT', 'Cassegrain Antenna', 'Up/Down Converter', 'HPA & LNA', 'G/T Measurement', 'Step-Track / Monopulse'],
        workedExample: {
          problem: 'An Earth station antenna has gain G = 52 dBi, waveguide feeder loss L_f = 1.2 dB (1.318 linear), T_ant = 45 K, T_LNA = 60 K, and T_0 = 290 K. Find System Noise Temperature T_s and G/T.',
          solutionSteps: [
            '1. System noise temperature referred to antenna output: T_s = T_ant + (L_f - 1)*T_0 + L_f * T_LNA.',
            '2. T_s = 45 + (1.318 - 1)*290 + 1.318*60 = 45 + 92.22 + 79.08 = 216.3 K.',
            '3. 10 log10(T_s) = 10 log10(216.3) = 23.35 dB-K.',
            '4. G/T = 52.0 - 23.35 = 28.65 dB/K.'
          ],
          answer: 'T_s = 216.3 K; Figure of Merit G/T = 28.65 dB/K.'
        },
        applications: ['ISRO ISTRAC TT&C ground hubs, DTH broadcast uplinks, and maritime VSAT stabilization.'],
        examTips: ['Draw the complete Duplex Earth Station block diagram showing Tx (Baseband->Mod->Upconv->HPA->Diplexer->Dish) and Rx (Dish->LNA->Downconv->Demod)!']
      }
    ],
    diagrams: [
      {
        id: 'bec515d-m2-d1',
        topicId: 'bec515d-m2-t2',
        title: 'Satellite Subsystems Bus & Duplex Earth Station Architecture',
        type: 'System Architecture',
        caption: 'Spacecraft AOCS/Power/TT&C/Payload blocks linked to Duplex Earth Station Tx HPA / Rx LNA / Tracking RF hardware.',
        labels: ['Solar + Battery Power', 'AOCS & TT&C', 'TWTA Payload', 'Cassegrain Dish', 'LNA & HPA', 'Step-Track / Monopulse'],
        kind: 'svg',
        diagramKey: 'bec515d-link-budget',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515D Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515d-m2-f1',
        name: 'Earth Station System Noise Temperature & G/T',
        latex: 'T_s = T_{\\text{ant}} + (L_f - 1)T_0 + L_f T_{\\text{LNA}}, \\qquad \\frac{G}{T}\\;(\\text{dB/K}) = G_{\\text{dBi}} - 10\\log_{10}(T_s)',
        plainText: 'T_s = T_ant + (Lf - 1)*T0 + Lf*T_LNA; G/T = G_dBi - 10*log10(T_s)',
        variables: [
          { symbol: 'L_f', meaning: 'Linear waveguide/feeder loss between antenna and LNA' },
          { symbol: 'T_{\\text{LNA}}', meaning: 'Equivalent noise temperature of Low-Noise Amplifier (K)' }
        ],
        explanation: 'Shows why mounting the LNA directly at the antenna feed minimizes L_f and dramatically improves G/T.',
        application: 'Earth station front-end RF sensitivity design.'
      }
    ],
    importantPoints: [
      'GEO satellites experience solar eclipses near vernal and autumnal equinoxes lasting up to 72 minutes per day.',
      'Mounting the LNA close to the feed horn minimizes feeder loss L_f, drastically lowering system noise temperature T_s.',
      'Monopulse tracking offers instantaneous pointing error correction compared to slower sequential Step-Track.'
    ],
    examQuestions: [
      { id: 'bec515d-m2-q1', marks: 2, type: 'Short Answer', question: 'State the functions of TT&C and AOCS subsystems aboard a geostationary satellite.', answerOutline: ['TT&C: housekeeping telemetry, orbital ranging, telecommands. AOCS: reaction wheels and thrusters keeping antennas aimed at Earth.'] },
      { id: 'bec515d-m2-q2', marks: 5, type: 'Short Answer', question: 'Compare Spin Stabilization and 3-Axis Body Stabilization in satellite attitude control.', answerOutline: ['Mechanical simplicity vs. solar panel area/power capacity and pointing accuracy.'] },
      { id: 'bec515d-m2-q3', marks: 10, type: 'Diagram-Based', question: 'Draw the block diagram of a Duplex Earth Station and explain its RF architecture, testing parameters, and antenna tracking techniques.', answerOutline: ['Tx/Rx IF-RF chains, Cassegrain optics, G/T & EIRP tests, Program/Step/Monopulse tracking.'] }
    ],
    mcqs: [
      { id: 'bec515d-m2-mcq1', question: 'To maximize Earth station G/T sensitivity, the Low-Noise Amplifier (LNA) should be mounted:', options: ['Inside the basement control room', 'Directly at the antenna feed horn', 'After 50m coax run', 'At the IF demodulator'], correctIndex: 1, explanation: 'Minimizing pre-LNA waveguide loss prevents thermal noise (L_f - 1)*T_0 from degrading T_s.' },
      { id: 'bec515d-m2-mcq2', question: 'Which Earth station tracking method senses azimuth and elevation errors simultaneously from a single received pulse/signal?', options: ['Manual cranking', 'Step-Track', 'Monopulse tracking', 'Fixed mount'], correctIndex: 2, explanation: 'Monopulse uses sum and difference feed patterns for instantaneous closed-loop tracking.' },
      { id: 'bec515d-m2-mcq3', question: 'Maximum daily solar eclipse duration experienced by a GEO satellite around equinox is approximately:', options: ['5 minutes', '72 minutes', '6 hours', '12 hours'], correctIndex: 1, explanation: 'Earth’s shadow cone intercepts GEO for a maximum of ~72 minutes around equinoxes.' },
      { id: 'bec515d-m2-mcq4', question: '3-axis stabilized satellites maintain high DC power generation over spinners primarily because:', options: ['They spin at 600 rpm', 'Deployable flat solar wings continuously track the Sun', 'They avoid batteries', 'They orbit at 200 km'], correctIndex: 1, explanation: 'Sun-tracking deployable solar wings expose 100% of solar cell area continuously unlike cylindrical body arrays.' }
    ],
    resources: [
      { id: 'bec515d-m2-r1', title: 'VTUGO BEC515D Page (Satellite & Optical Comm)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m2-r2', title: 'BEC515D Module 2 Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 2 Set 1 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1DGgMpYNKctMhiWcwiaS-ycPqRuOVg2Ta', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m2-r3', title: 'BEC515D Module 2 Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 2 Set 2 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1blaCdM3q2-ytWE3adTUMMP5Wtw8uELy7', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m2-r4', title: 'Printable Module 2 Subsystems & Earth Station Handout', kind: 'Authorized PDF', description: 'Power, AOCS, TT&C, Earth station hardware & tracking notes.', url: '/api/subjects/BEC515D/modules/2/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515D-M3',
    subjectCode: 'BEC515D',
    moduleNumber: 3,
    unitLabel: 'Module',
    title: 'Communication Satellites: Frequency Bands, Payloads & Regional Systems',
    introduction:
      'Module 3 (2022 Scheme BEC515D) covers Communication Satellites in practice: Space Applications, allocated Frequency Bands (L, S, C, X, Ku, Ka), Communication Payloads (Transparent Bent-Pipe vs. On-Board Processing), Satellite vs. Terrestrial Networks (cost, delay, broadcast advantage), Satellite Telephony, Television (DTH/DBS), and Radio Services, plus International, Regional, and National Satellite Systems (Intelsat, Inmarsat, INSAT, GSAT).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1KVgAXP0UofNZ1yoKl8nGUM-Nlr-CS7Fb',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515D)',
    topics: [
      {
        id: 'bec515d-m3-t1',
        number: '3.1',
        title: 'Satellite Applications, Frequency Bands, Payloads & Network Comparison',
        summary: 'ITU bands (L/S/C/X/Ku/Ka), Transparent vs. Regenerative payloads, and Satellite vs. Terrestrial fiber trade-offs.',
        explanation: [
          'Communication satellites serve Fixed Satellite Service (FSS), Broadcast Satellite Service (BSS/DTH), and Mobile Satellite Service (MSS) across standardized ITU bands: L-band (1–2 GHz, GPS/Inmarsat—rain-immune), S-band (2–4 GHz, mobile TV/INSAT MSS), C-band (6/4 GHz, high rain reliability, large dishes), X-band (8/7 GHz, defense), Ku-band (14/12 GHz, DTH TV, compact dishes), and Ka-band (30/20 GHz, high-throughput multi-spot-beam broadband with rain-fade mitigation).',
          'Payloads divide into Transparent (Bent-Pipe) Repeaters (frequency translation + amplification, modulation-agnostic) and Regenerative / On-Board Processing (OBP) Payloads (demodulate uplink to baseband, switch packets across spot beams, and remodulate downlink for higher link SNR).',
          'Compared to Terrestrial fiber/microwave networks, Satellites offer distance-independent cost, instant point-to-multipoint broadcast reach over oceans/mountains/disaster zones, and rapid deployment, whereas terrestrial fiber offers ultra-low latency (< 20 ms vs. ~250 ms GEO RTT) and multi-terabit capacity.'
        ],
        definitions: [
          { term: 'Transparent (Bent-Pipe) Payload', definition: 'Satellite repeater shifting uplink frequency to downlink frequency and amplifying without baseband demodulation.' },
          { term: 'Spot Beam Frequency Reuse', definition: 'Partitioning coverage area into non-overlapping narrow antenna beams reusing the same C/Ku/Ka spectrum.' }
        ],
        terminology: ['ITU Frequency Bands (L/S/C/X/Ku/Ka)', 'FSS / BSS / MSS', 'Bent-Pipe vs. OBP', 'Rain Fade', 'Satellite vs. Terrestrial'],
        applications: ['Rural VSAT banking, maritime broadband, disaster recovery communications, and high-throughput HTS Ka-band backhaul.'],
        examTips: ['Draw a neat Frequency Bands summary table (Band | Uplink/Downlink GHz | Rain Sensitivity | Typical Dish/Application) for guaranteed 5-mark precision!']
      },
      {
        id: 'bec515d-m3-t2',
        number: '3.2',
        title: 'Satellite Telephony, TV/Radio Services & National/Regional Systems (INSAT/GSAT)',
        summary: 'VSAT & MSS telephony, MPEG DBS/DTH television, digital satellite radio, and Intelsat / Inmarsat / INSAT / GSAT architectures.',
        explanation: [
          'Satellite Telephony supports remote PSTN trunking, VSAT rural exchanges, and LEO/GEO Mobile Satellite phones (Iridium, Globalstar, Inmarsat). Satellite Television uses high-power Ku-band transponders carrying MPEG-2/H.264 DVB-S2 streams directly to 45–60 cm home DTH dishes; Satellite Radio (S-band) delivers nationwide automotive digital audio.',
          'Global and Regional networks span INTELSAT (global transoceanic C/Ku FSS backbone), INMARSAT (maritime/aeronautical L-band safety & broadband), EUTELSAT/ARABSAT (regional European/Middle-East services), and India’s multipurpose INSAT & GSAT constellations operated by ISRO—combining C/Extended-C/Ku/Ka communication transponders with VHRR meteorological imaging and GAGAN navigation payloads.'
        ],
        definitions: [
          { term: 'Direct-to-Home (DTH / DBS)', definition: 'Ku-band Broadcast Satellite Service delivering compressed digital TV directly to small consumer rooftop dishes.' },
          { term: 'INSAT / GSAT System', definition: 'India’s indigenous multipurpose geostationary satellite series supporting telecommunications, DTH broadcasting, telemedicine, EduSat, and meteorology.' }
        ],
        terminology: ['Satellite Telephony', 'DBS / DTH (DVB-S2)', 'INTELSAT', 'INMARSAT', 'INSAT / GSAT', 'Telemedicine & EduSat'],
        applications: ['Tata Play / DD Free Dish DTH, ISRO GSAT-11/19 HTS broadband, and GramSat e-governance.'],
        examTips: ['Highlight India’s INSAT/GSAT multipurpose payloads (Comms + Meteorology + Search-and-Rescue/GAGAN) when answering Regional & National Satellite Systems questions.']
      }
    ],
    diagrams: [
      {
        id: 'bec515d-m3-d1',
        topicId: 'bec515d-m3-t1',
        title: 'Communication Satellite Spectrum, Multi-Service Payloads & INSAT/GSAT',
        type: 'System Architecture',
        caption: 'FSS/BSS/MSS frequency allocation bands paired with Transparent vs. OBP payload services (Telephony, DTH TV, Broadband).',
        labels: ['L/S MSS (1-4 GHz)', 'C-Band FSS (6/4)', 'Ku-Band DTH (14/12)', 'Ka HTS (30/20)', 'Bent-Pipe / OBP', 'INSAT / GSAT Services'],
        kind: 'svg',
        diagramKey: 'bec515d-multiple-access',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515D Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515d-m3-f1',
        name: 'GEO Round-Trip Propagation Delay vs. Terrestrial Fiber',
        latex: '\\tau_{\\text{RTT, GEO}} = \\frac{4 \\cdot d_{\\text{slant}}}{c} \\approx \\frac{4 \\times 36,000\\;\\text{km}}{3 \\times 10^5\\;\\text{km/s}} \\approx 480\\;\\text{ms}',
        plainText: 'GEO Double-Hop RTT ~ 480 ms (Single-hop ~ 240-270 ms)',
        variables: [
          { symbol: 'd_{\\text{slant}}', meaning: 'Earth-to-GEO slant range (~35,786 to 41,680 km)' },
          { symbol: 'c', meaning: 'Speed of light in vacuum (3 x 10^8 m/s)' }
        ],
        explanation: 'Quantifies the primary latency constraint of GEO satellite telephony relative to terrestrial optical fiber.',
        application: 'Designing echo cancellers and TCP PEP proxies for GEO satellite voice/data.'
      }
    ],
    importantPoints: [
      'C-band suffers minimal rain fade compared to Ku/Ka bands, making it vital for tropical telemetry and broadcast feeds.',
      'Satellites dominate point-to-multipoint broadcasting and remote disaster recovery where terrestrial fiber is absent or damaged.',
      'India’s INSAT/GSAT system integrates telecommunications, DTH television, telemedicine, and meteorology on a single GEO platform.'
    ],
    examQuestions: [
      { id: 'bec515d-m3-q1', marks: 2, type: 'Short Answer', question: 'Why is C-band preferred over Ku-band in heavy tropical monsoon regions?', answerOutline: ['Longer C-band wavelengths (6/4 GHz) suffer much lower rain attenuation than Ku-band (14/12 GHz).'] },
      { id: 'bec515d-m3-q2', marks: 5, type: 'Short Answer', question: 'Compare Satellite Communication networks with Terrestrial Optical Fiber networks.', answerOutline: ['Broadcast reach, distance-independent cost, terrain immunity vs. low fiber latency and multi-Tbps bandwidth.'] },
      { id: 'bec515d-m3-q3', marks: 10, type: 'Long Essay', question: 'Explain Satellite Frequency Bands, Telephony/TV/Radio services, and Regional/National Satellite Systems (INSAT/GSAT & Intelsat).', answerOutline: ['L/S/C/X/Ku/Ka table, DTH/VSAT telephony applications, Intelsat/Inmarsat & ISRO INSAT/GSAT multipurpose architecture.'] }
    ],
    mcqs: [
      { id: 'bec515d-m3-mcq1', question: 'Which satellite frequency band uses 14 GHz uplink / 12 GHz downlink predominantly for home DTH television?', options: ['L-band', 'C-band', 'Ku-band', 'VHF'], correctIndex: 2, explanation: 'Ku-band (~14/12 GHz) allows small 45–60 cm consumer parabolic antennas.' },
      { id: 'bec515d-m3-mcq2', question: 'Which international satellite organization specializes in L-band maritime, aeronautical, and mobile safety communications?', options: ['INTELSAT', 'INMARSAT', 'ARABSAT', 'EDUSAT'], correctIndex: 1, explanation: 'Inmarsat provides global mobile maritime and aviation L-band services.' },
      { id: 'bec515d-m3-mcq3', question: 'A major operational advantage of a satellite network over terrestrial fiber is:', options: ['Zero propagation delay', 'Distance-independent broadcast coverage across inaccessible terrain', 'Unlimited terabit capacity per transponder', 'Immune to solar eclipses'], correctIndex: 1, explanation: 'One GEO satellite covers ~1/3 of Earth’s surface regardless of mountains, oceans, or terrestrial infrastructure.' },
      { id: 'bec515d-m3-mcq4', question: 'Extended C-band and Ku/Ka broadband communication satellites operated by ISRO belong primarily to the:', options: ['PSLV series', 'INSAT / GSAT series', 'Cryogenic GSLV stage', 'VHF beacon'], correctIndex: 1, explanation: 'ISRO’s INSAT and GSAT series deliver India’s national telecommunications, DTH, and meteorology payloads.' }
    ],
    resources: [
      { id: 'bec515d-m3-r1', title: 'VTUGO BEC515D Page (Satellite & Optical Comm)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m3-r2', title: 'BEC515D Module 3 Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 3 Set 1 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1KVgAXP0UofNZ1yoKl8nGUM-Nlr-CS7Fb', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m3-r3', title: 'BEC515D Module 3 Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 3 Set 2 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1KDy4pasIHzBybo3pOd07_poZpC3KJ8f-', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m3-r4', title: 'Printable Module 3 Comm Satellites Handout', kind: 'Authorized PDF', description: 'Frequency bands, Telephony/TV/Radio & INSAT/GSAT notes.', url: '/api/subjects/BEC515D/modules/3/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515D-M4',
    subjectCode: 'BEC515D',
    moduleNumber: 4,
    unitLabel: 'Module',
    title: 'Optical Fiber Waveguides: Ray Theory, Numerical Aperture, Attenuation & Dispersion',
    introduction:
      'Module 4 transitions to Optical Fiber Communication: Total Internal Reflection (Snell’s law), Acceptance Angle and Numerical Aperture (NA), Step-Index vs. Graded-Index Single-Mode and Multi-Mode fibers, attenuation (Rayleigh scattering, OH- peaks, bending), and intramodal/intermodal dispersion.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=10U8fwtU1p0TkJ8mv0sW_6WsO3NdtR-ug',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515D)',
    topics: [
      {
        id: 'bec515d-m4-t1',
        number: '4.1',
        title: 'Light Propagation, Numerical Aperture, V-Number, Attenuation & Dispersion',
        summary: 'Total internal reflection n1 > n2, NA = sqrt(n1^2 - n2^2), Single-Mode cutoff V < 2.405, and pulse broadening.',
        explanation: [
          'An optical fiber consists of a high-index silica core (n_1) surrounded by lower-index cladding (n_2 < n_1). Rays entering within the Acceptance Cone theta_a undergo Total Internal Reflection at the core-cladding boundary. Numerical Aperture NA = n_0 sin(theta_a) = sqrt(n_1^2 - n_2^2) = n_1 sqrt(2 * Delta) quantifies light-gathering ability.',
          'Normalized frequency V = (2*pi*a/lambda) * NA governs mode propagation: Single-Mode Fiber (SMF) requires V < 2.405 (zero intermodal dispersion, supporting 100+ Gbps long-haul links at 1310 nm zero-dispersion and 1550 nm minimum-attenuation ~0.2 dB/km windows).',
          'Signal degradation stems from Attenuation (Rayleigh scattering proportional to lambda^{-4}, hydroxyl OH- absorption at 1383 nm, macro/microbending) and Dispersion (Intermodal delay spread in MMF, plus Chromatic/Material + Waveguide dispersion and PMD in SMF).'
        ],
        definitions: [
          { term: 'Numerical Aperture (NA)', definition: 'Sine of maximum half-acceptance angle measuring fiber light-collection efficiency: NA = sqrt(n1^2 - n2^2).' },
          { term: 'V-Number (Normalized Frequency)', definition: 'Dimensionless waveguide parameter V = (2*pi*a/lambda)*NA; V < 2.405 guarantees single-mode operation.' }
        ],
        terminology: ['Snell’s Law', 'Total Internal Reflection', 'Numerical Aperture', 'V-Number (<2.405)', 'Rayleigh Scattering', 'Chromatic Dispersion'],
        workedExample: {
          problem: 'A step-index fiber has core index n1 = 1.48 and cladding index n2 = 1.46 in air (n0 = 1). Find NA, Acceptance Angle, and Critical Angle at core-cladding interface.',
          solutionSteps: [
            '1. NA = sqrt(1.48^2 - 1.46^2) = sqrt(2.1904 - 2.1316) = sqrt(0.0588) = 0.2425.',
            '2. Acceptance angle theta_a = arcsin(0.2425) = 14.03 degrees.',
            '3. Critical angle phi_c = arcsin(n2 / n1) = arcsin(1.46 / 1.48) = 80.57 degrees.'
          ],
          answer: 'NA = 0.2425, Acceptance Angle = 14.03 deg, Critical Angle = 80.57 deg.'
        },
        applications: ['Submarine transoceanic 1550 nm SMF backbones and FTTH GPON access networks.'],
        examTips: ['Know the three optical windows: 850 nm (first window), 1310 nm (zero chromatic dispersion), 1550 nm (lowest attenuation ~0.2 dB/km).']
      }
    ],
    diagrams: [
      {
        id: 'bec515d-m4-d1',
        topicId: 'bec515d-m4-t1',
        title: 'Optical Fiber Total Internal Reflection & Step vs. Graded Index Rays',
        type: 'Circuit & Hardware',
        caption: 'Acceptance cone theta_a, critical angle phi_c, and SMF vs. Step-Index MMF vs. Graded-Index MMF pulse-broadening comparison.',
        labels: ['Core n1', 'Cladding n2', 'Acceptance Cone theta_a', 'Critical Angle phi_c', 'SMF V<2.405'],
        kind: 'svg',
        diagramKey: 'bec515d-optical-tir',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515D Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515d-m4-f1',
        name: 'Numerical Aperture & Relative Index Difference',
        latex: '\\text{NA} = \\sqrt{n_1^2 - n_2^2} \\approx n_1\\sqrt{2\\Delta}, \\quad \\Delta = \\frac{n_1 - n_2}{n_1}',
        plainText: 'NA = sqrt(n1^2 - n2^2) ~ n1 * sqrt(2*Delta)',
        variables: [
          { symbol: 'n_1, n_2', meaning: 'Core and cladding refractive indices' },
          { symbol: '\\Delta', meaning: 'Relative refractive index difference' }
        ],
        explanation: 'Determines light coupling efficiency and cone angle.',
        application: 'Laser-to-fiber coupling design.'
      },
      {
        id: 'bec515d-m4-f2',
        name: 'Normalized Frequency (V-Number)',
        latex: 'V = \\frac{2\\pi a}{\\lambda}\\text{NA}, \\quad M \\approx \\frac{V^2}{2}\\;(\\text{step-index MMF})',
        plainText: 'V = (2*pi*a/lambda) * NA',
        variables: [
          { symbol: 'a', meaning: 'Fiber core radius' },
          { symbol: '\\lambda', meaning: 'Operating optical wavelength' }
        ],
        explanation: 'Determines single-mode cutoff (V < 2.405) and approximate number of guided modes M.',
        application: 'Single-mode fiber core diameter sizing.'
      }
    ],
    importantPoints: [
      'Rayleigh scattering decreases rapidly with wavelength (~ 1/lambda^4), explaining why 1550 nm has far lower loss than 850 nm.',
      'Single-mode fiber completely eliminates intermodal dispersion.'
    ],
    examQuestions: [
      { id: 'bec515d-m4-q1', marks: 2, type: 'Short Answer', question: 'What is the cutoff V-number for Single-Mode step-index optical fiber?', answerOutline: ['V < 2.405.'] },
      { id: 'bec515d-m4-q2', marks: 5, type: 'Numerical', question: 'Compute the attenuation coefficient (dB/km) if 1 mW optical input drops to 10 uW after 10 km of fiber.', answerOutline: ['alpha = (10/10) * log10(1 mW / 0.01 mW) = 1 * 20 = 2.0 dB/km.'] },
      { id: 'bec515d-m4-q3', marks: 10, type: 'Derivation', question: 'Derive the expression for Numerical Aperture from Snell’s law and explain Attenuation and Dispersion mechanisms in optical fibers.', answerOutline: ['TIR derivation + Rayleigh/absorption/bending + Intermodal vs. Chromatic dispersion.'] }
    ],
    mcqs: [
      { id: 'bec515d-m4-mcq1', question: 'Standard silica single-mode fiber exhibits its lowest attenuation (~0.2 dB/km) at:', options: ['650 nm', '850 nm', '1310 nm', '1550 nm'], correctIndex: 3, explanation: '1550 nm sits at the attenuation minimum between Rayleigh scattering and infrared silica absorption.' },
      { id: 'bec515d-m4-mcq2', question: 'A step-index fiber supports strictly single-mode propagation when V is:', options: ['> 10', '< 2.405', '= 5.0', 'Infinite'], correctIndex: 1, explanation: 'Only the fundamental LP_01 mode propagates when V < 2.405.' },
      { id: 'bec515d-m4-mcq3', question: 'Rayleigh scattering loss in glass fibers scales with wavelength lambda as:', options: ['lambda^2', '1 / lambda', '1 / lambda^4', 'Constant'], correctIndex: 2, explanation: 'Microscopic density fluctuations scatter shorter wavelengths much more strongly (~ lambda^-4).' },
      { id: 'bec515d-m4-mcq4', question: 'Graded-index (GRIN) fibers reduce intermodal pulse broadening by:', options: ['Blocking cladding modes', 'Equalizing optical transit times via parabolic index profile', 'Increasing core diameter to 1 mm', 'Using plastic cores'], correctIndex: 1, explanation: 'Outer-path rays travel faster through lower-index regions, catching up with axial rays.' }
    ],
    resources: [
      { id: 'bec515d-m4-r1', title: 'VTUGO BEC515D Page (Satellite & Optical Comm)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m4-r2', title: 'BEC515D Module 4 Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 4 Set 1 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=10U8fwtU1p0TkJ8mv0sW_6WsO3NdtR-ug', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m4-r3', title: 'BEC515D Module 4 Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 4 Set 2 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1ehztOLwTJ36Xnw3VMXu32ndyIwChajWI', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m4-r4', title: 'Printable Module 4 Optical Fiber Handout', kind: 'Authorized PDF', description: 'NA, V-number, attenuation & dispersion notes.', url: '/api/subjects/BEC515D/modules/4/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BEC515D-M5',
    subjectCode: 'BEC515D',
    moduleNumber: 5,
    unitLabel: 'Module',
    title: 'Optical Sources (LED/Laser), Detectors (PIN/APD) & WDM Systems',
    introduction:
      'Module 5 completes optical link engineering: Surface/Edge-Emitting LEDs vs. Laser Diodes (stimulated emission, narrow linewidth), PIN vs. Avalanche Photodiodes (responsivity, quantum efficiency, avalanche multiplication), Optical Power/Rise-Time Budgets, EDFAs, and DWDM networking.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1p-MWMEFOhSwZU9DkXj5Tcs3QQ0XM6X8y',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515D)',
    topics: [
      {
        id: 'bec515d-m5-t1',
        number: '5.1',
        title: 'LED vs. Laser Diode, PIN vs. APD Detectors & WDM Optical Networks',
        summary: 'Spontaneous vs. stimulated emission, Responsivity R, Avalanche gain M, EDFA 1550nm amplification, and WDM multiplexing.',
        explanation: [
          'Optical transmitters use either Light Emitting Diodes (LEDs—spontaneous emission, incoherent wide spectrum ~40 nm, lower coupling into SMF, low cost for short MMF links) or Laser Diodes (LDs—stimulated emission above threshold current, coherent narrow linewidth < 1 nm, >10 GHz modulation speed, efficient SMF coupling).',
          'At the receiver, Photodiodes convert photons to photocurrent I_p = R * P_opt, where Responsivity R = (eta * q) / (h * nu) = (eta * lambda_um) / 1.24 A/W. PIN photodiodes offer low bias and fast linear response; Avalanche Photodiodes (APDs) provide internal impact-ionization gain M (10–100x) for ultra-sensitive long-haul receivers.',
          'Wavelength Division Multiplexing (WDM/DWDM) combines dozens of independent 1550 nm laser wavelengths down one single-mode fiber, amplified all-optically every 80 km by Erbium-Doped Fiber Amplifiers (EDFAs) pumped at 980 nm or 1480 nm without O-E-O conversion.'
        ],
        definitions: [
          { term: 'Responsivity (R)', definition: 'Photocurrent generated per watt of incident optical power: R = (eta * lambda_um) / 1.24 A/W.' },
          { term: 'EDFA', definition: 'Erbium-Doped Fiber Amplifier providing all-optical gain across the 1530–1565 nm C-band without electronic regeneration.' }
        ],
        terminology: ['Stimulated Emission', 'Laser Threshold Current', 'PIN vs. APD', 'Quantum Efficiency', 'EDFA', 'DWDM'],
        workedExample: {
          problem: 'An InGaAs PIN photodiode operating at 1550 nm has quantum efficiency eta = 80%. Find its Responsivity R and photocurrent for 20 uW incident power.',
          solutionSteps: [
            '1. R = (eta * lambda_um) / 1.24 = (0.80 * 1.55) / 1.24 = 1.24 / 1.24 = 1.0 A/W.',
            '2. Photocurrent I_p = R * P_opt = 1.0 * 20 uW = 20 uA.'
          ],
          answer: 'Responsivity R = 1.0 A/W; Photocurrent = 20 uA.'
        },
        applications: ['100G/400G coherent DWDM metro optical rings and EDFA undersea repeaters.'],
        examTips: ['Remember the magic shortcut R = eta * lambda(in micrometers) / 1.24 A/W!']
      }
    ],
    diagrams: [
      {
        id: 'bec515d-m5-d1',
        topicId: 'bec515d-m5-t1',
        title: 'DWDM Optical Link with Laser Array, EDFA & PIN/APD Receiver',
        type: 'System Architecture',
        caption: 'Multi-wavelength laser multiplexer, single-mode fiber span, 980 nm pumped EDFA optical amplifier, and demultiplexed photodiode detectors.',
        labels: ['LD lambda_1..N', 'WDM Mux', 'SMF Span', 'EDFA (980nm Pump)', 'WDM Demux', 'PIN / APD'],
        kind: 'svg',
        diagramKey: 'bec515d-wdm-edfa',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515D Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515d-m5-f1',
        name: 'Photodiode Responsivity & Quantum Efficiency',
        latex: 'R = \\frac{I_p}{P_{\\text{opt}}} = \\frac{\\eta q}{h\\nu} = \\frac{\\eta \\cdot \\lambda(\\mu\\text{m})}{1.24}\\;\\text{A/W}',
        plainText: 'R = (eta * lambda_um) / 1.24 A/W',
        variables: [
          { symbol: '\\eta', meaning: 'Quantum efficiency (0 to 1)' },
          { symbol: '\\lambda(\\mu\\text{m})', meaning: 'Wavelength in micrometers' }
        ],
        explanation: 'Converts optical input power directly into electrical photocurrent.',
        application: 'Optical receiver sensitivity calculations.'
      }
    ],
    importantPoints: [
      'Laser diodes rely on stimulated emission and optical cavity feedback; LEDs rely on spontaneous emission.',
      'EDFAs amplify 1550 nm C-band signals optically using 980 nm / 1480 nm pump lasers.'
    ],
    examQuestions: [
      { id: 'bec515d-m5-q1', marks: 2, type: 'Short Answer', question: 'Distinguish between Spontaneous and Stimulated emission.', answerOutline: ['Spontaneous: random-phase incoherent photon (LED); Stimulated: coherent phase-locked photon triggered by incident photon (Laser).'] },
      { id: 'bec515d-m5-q2', marks: 5, type: 'Short Answer', question: 'Compare PIN photodiode and Avalanche Photodiode (APD) characteristics.', answerOutline: ['Bias voltage, internal gain M, excess avalanche noise, and sensitivity trade-offs.'] },
      { id: 'bec515d-m5-q3', marks: 10, type: 'Diagram-Based', question: 'Explain the working of an Erbium-Doped Fiber Amplifier (EDFA) and DWDM optical transport link with neat diagrams.', answerOutline: ['Pump laser at 980/1480 nm, Er3+ metastable population inversion, WDM mux/demux.'] }
    ],
    mcqs: [
      { id: 'bec515d-m5-mcq1', question: 'Which optical source exhibits narrowest spectral linewidth and highest modulation bandwidth?', options: ['Surface-emitting LED', 'Edge-emitting LED', 'Laser Diode (LD)', 'Incandescent lamp'], correctIndex: 2, explanation: 'Resonant optical cavity in an LD yields <1 nm coherent linewidth.' },
      { id: 'bec515d-m5-mcq2', question: 'An Avalanche Photodiode achieves higher sensitivity than a PIN diode due to:', options: ['Lower bias voltage', 'Internal avalanche impact-ionization current gain M', 'Zero dark current', 'Wider optical window'], correctIndex: 1, explanation: 'High reverse bias triggers carrier multiplication M = 10..100.' },
      { id: 'bec515d-m5-mcq3', question: 'What pump wavelengths are standard in a C-band EDFA?', options: ['650 nm and 850 nm', '980 nm and 1480 nm', '1550 nm only', '2000 nm'], correctIndex: 1, explanation: 'Erbium ions absorb efficiently at 980 nm and 1480 nm to amplify 1550 nm signals.' },
      { id: 'bec515d-m5-mcq4', question: 'For eta = 1 at lambda = 1.24 um, theoretical maximum photodiode responsivity R is:', options: ['0.5 A/W', '1.0 A/W', '1.24 A/W', '2.0 A/W'], correctIndex: 1, explanation: 'R = (1 * 1.24) / 1.24 = 1.0 A/W.' }
    ],
    resources: [
      { id: 'bec515d-m5-r1', title: 'VTUGO BEC515D Page (Satellite & Optical Comm)', kind: 'External Link', description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.', url: 'https://vtugo.in/notes/ece/5th-sem/satellite-and-optical-communication-bec515d', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m5-r2', title: 'BEC515D Module 5 Set 1 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 5 Set 1 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1p-MWMEFOhSwZU9DkXj5Tcs3QQ0XM6X8y', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m5-r3', title: 'BEC515D Module 5 Set 2 PDF (VTUGO Drive Link)', kind: 'Authorized PDF', description: 'Module 5 Set 2 PDF download linked from VTUGO 2022 Scheme portal.', url: 'https://drive.google.com/uc?export=download&id=1o_iLeEjS0amLkPANwllWpZyxiwq2YgW-', attribution: 'Reference Portal · vtugo.in' },
      { id: 'bec515d-m5-r4', title: 'Printable Module 5 Optical Links & WDM Handout', kind: 'Authorized PDF', description: 'LED/LD, PIN/APD & EDFA WDM notes.', url: '/api/subjects/BEC515D/modules/5/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  }
];
