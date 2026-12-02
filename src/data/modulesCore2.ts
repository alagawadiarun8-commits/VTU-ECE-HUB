import type { ModuleData } from '../types/curriculum.ts';

export const MODULES_CORE_2: ModuleData[] = [
  // ===================== BEC503: DIGITAL COMMUNICATION =====================
  {
    id: 'BEC503-M1',
    subjectCode: 'BEC503',
    moduleNumber: 1,
    unitLabel: 'Module',
    title: 'Lowpass Equivalent Signals, AWGN Channel, Gram-Schmidt & Optimum Receivers',
    introduction:
      'Module 1 builds the geometric and probabilistic foundation of modern digital communication: Hilbert transforms and complex envelopes of bandpass signals, Gram-Schmidt orthogonalization, signal-space constellation representation, and Maximum Likelihood (ML) / Matched Filter optimum receivers over AWGN channels.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1R5REZ5_grM18R7UbktIru0iKShz_9rhE',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC503)',
    topics: [
      {
        id: 'bec503-m1-t1',
        number: '1.1',
        title: 'Bandpass-to-Lowpass Representation & Gram-Schmidt Orthogonalization',
        summary: 'Pre-envelope, complex envelope, I/Q components, and constructing orthonormal basis vectors for M-ary signals.',
        explanation: [
          'Any real bandpass signal s(t) centered around carrier f_c can be written in quadrature form s(t) = s_I(t) cos(2*pi*f_c*t) - s_Q(t) sin(2*pi*f_c*t) = Re{ s_l(t) e^{j 2*pi*f_c*t} }, where s_l(t) = s_I(t) + j s_Q(t) is the baseband complex envelope. This allows baseband simulation independent of GHz carrier frequencies.',
          'The analytic pre-envelope s_+(t) = s(t) + j s_hat(t) uses the Hilbert Transform s_hat(t) (a -90 degree phase shifter) to eliminate negative-frequency spectral components.',
          'The Gram-Schmidt Orthogonalization Procedure converts any set of M finite-energy waveforms {s_1(t), ..., s_M(t)} into N <= M orthonormal basis functions {phi_1(t), ..., phi_N(t)} satisfying integral phi_i(t) phi_j(t) dt = delta_{ij}. Each signal becomes an N-dimensional Euclidean vector s_m = [s_{m1}, ..., s_{mN}]^T.'
        ],
        definitions: [
          { term: 'Complex Envelope', definition: 'Baseband signal s_l(t) = s_I(t) + j s_Q(t) capturing amplitude and phase modulation independent of carrier frequency f_c.' },
          { term: 'Orthonormal Basis', definition: 'Unit-energy mutually orthogonal functions spanning the M-ary signal space.' }
        ],
        terminology: ['Hilbert Transform', 'Pre-Envelope', 'In-Phase & Quadrature (I/Q)', 'Gram-Schmidt Procedure', 'Euclidean Distance'],
        workedExample: {
          problem: 'Given s1(t) = 2 over [0, 1] and s2(t) = 2 over [0, 0.5] and -2 over [0.5, 1], find orthonormal basis functions.',
          solutionSteps: [
            '1. Energy E1 = integral_0^1 4 dt = 4 => phi1(t) = s1(t)/sqrt(4) = 1 over [0, 1].',
            '2. Projection s21 = integral_0^1 s2(t)*phi1(t) dt = integral_0^0.5 (2) dt + integral_0.5^1 (-2) dt = 1 - 1 = 0.',
            '3. Residual g2(t) = s2(t) - 0*phi1(t) = s2(t). Energy E_g2 = 4 => phi2(t) = s2(t)/2 = +1 on [0,0.5], -1 on [0.5,1].'
          ],
          answer: 'phi1(t) = 1 on [0,1], phi2(t) = +1 on [0,0.5] and -1 on [0.5,1]; vectors s1=[2,0], s2=[0,2].'
        },
        applications: [
          'Baseband I/Q SDR receiver DSP architectures and constellation mapping.'
        ],
        examTips: [
          'Verify integral phi_1(t)*phi_2(t) dt = 0 and integral |phi_i(t)|^2 dt = 1 after completing Gram-Schmidt steps.'
        ]
      },
      {
        id: 'bec503-m1-t2',
        number: '1.2',
        title: 'AWGN Optimum Receiver: Correlator & Matched Filter',
        summary: 'MAP vs. ML detection, Correlator bank, Matched Filter impulse response h(t) = s(T - t), and maximum SNR = 2E/N0.',
        explanation: [
          'In an Additive White Gaussian Noise (AWGN) channel, r(t) = s_m(t) + w(t), where w(t) has two-sided PSD N_0/2. Projecting r(t) onto the N basis functions yields observation vector r = s_m + n, where noise components n_j are i.i.d. Gaussian N(0, N_0/2).',
          'Under equiprobable symbols, Maximum A Posteriori (MAP) simplifies to Maximum Likelihood (ML) detection: choose the signal s_m minimizing squared Euclidean distance ||r - s_m||^2.',
          'This optimum receiver is physically realized either as a bank of N Correlators or equivalently as Matched Filters with impulse response h_i(t) = phi_i(T - t), sampled at t = T. A matched filter maximizes output signal-to-noise ratio to SNR_max = 2 E_s / N_0 regardless of pulse shape.'
        ],
        definitions: [
          { term: 'Matched Filter', definition: 'Linear time-reversed filter h(t) = s(T - t) maximizing peak SNR at sampling instant t = T in white Gaussian noise.' },
          { term: 'Union Bound', definition: 'Upper bound on M-ary symbol error probability summed over pairwise Q-function error events.' }
        ],
        terminology: ['AWGN', 'ML Criterion', 'MAP Detector', 'Matched Filter', 'Q-Function'],
        derivations: [
          {
            title: 'Matched Filter Impulse Response via Cauchy-Schwarz Inequality',
            steps: [
              'Output signal at t=T: y_s(T) = integral H(f) S(f) e^{j 2*pi*f*T} df.',
              'Output noise variance: sigma_n^2 = (N_0 / 2) integral |H(f)|^2 df.',
              'SNR = |integral H(f) S(f) e^{j 2*pi*f*T} df|^2 / [ (N_0/2) integral |H(f)|^2 df ].',
              'By Cauchy-Schwarz, equality holds when H(f) = k * S*(f) e^{-j 2*pi*f*T} => h(t) = k * s(T - t), yielding SNR_max = 2E / N_0.'
            ]
          }
        ],
        applications: [
          'Pulse compression in radar and root-raised-cosine (RRC) matched filtering in cellular modems.'
        ],
        examTips: [
          'State clearly that Correlator and Matched Filter outputs are IDENTICAL ONLY at the sampling instant t = T.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec503-m1-d1',
        topicId: 'bec503-m1-t2',
        title: 'Correlator vs. Matched Filter Optimum AWGN Receiver',
        type: 'Block Diagram',
        caption: 'Parallel basis-projection correlator bank and equivalent time-reversed matched filter detector feeding the ML minimum-distance decision rule.',
        labels: ['r(t)', 'phi_1(t)...phi_N(t)', 'Integrate [0,T]', 'h(t)=s(T-t)', 'ML Decision'],
        kind: 'svg',
        diagramKey: 'bec503-matched-filter',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC503 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec503-m1-f1',
        name: 'Matched Filter Maximum Output SNR',
        latex: '\\left(\\frac{S}{N}\\right)_{\\max} = \\frac{2E}{N_0}',
        plainText: 'SNR_max = 2E / N0',
        variables: [
          { symbol: 'E', meaning: 'Energy of transmitted pulse s(t)' },
          { symbol: 'N_0/2', meaning: 'Two-sided white noise power spectral density' }
        ],
        explanation: 'Peak SNR depends solely on pulse energy E and noise density N_0, not waveform shape.',
        application: 'Designing energy-efficient baseband waveforms.'
      },
      {
        id: 'bec503-m1-f2',
        name: 'Pairwise Error Probability (AWGN)',
        latex: 'P_e = Q\\left(\\frac{d_{12}}{\\sqrt{2 N_0}}\\right)',
        plainText: 'Pe = Q( d12 / sqrt(2 * N0) )',
        variables: [
          { symbol: 'd_{12}', meaning: 'Euclidean distance between constellation vectors s1 and s2' },
          { symbol: 'Q(x)', meaning: 'Gaussian tail integral' }
        ],
        explanation: 'Exact error probability between two equiprobable signals separated by d_12.',
        application: 'Evaluating antipodal vs. orthogonal binary signalling.'
      }
    ],
    importantPoints: [
      'Matched filter impulse response h(t) = s(T - t) is causal if s(t) is confined to [0, T].',
      'Antipodal signals (d = 2*sqrt(E)) outperform orthogonal signals (d = sqrt(2*E)) by 3 dB in Eb/N0.',
      'Minimum Euclidean distance dictates high-SNR bit error performance.'
    ],
    examQuestions: [
      {
        id: 'bec503-m1-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Define the pre-envelope and complex envelope of a real bandpass signal.',
        answerOutline: ['Pre-envelope: s_+(t) = s(t) + j s_hat(t).', 'Complex envelope: s_l(t) = s_+(t) exp(-j 2*pi*f_c*t).']
      },
      {
        id: 'bec503-m1-q2',
        marks: 5,
        type: 'Derivation',
        question: 'Prove that the maximum output SNR of a matched filter is 2E/N0.',
        answerOutline: ['Apply Cauchy-Schwarz inequality in frequency domain.', 'Show optimal H(f) = S*(f) exp(-j 2*pi*f*T).']
      },
      {
        id: 'bec503-m1-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Apply the Gram-Schmidt orthogonalization procedure to three rectangular waveforms over [0, T] and sketch their signal-space vectors.',
        answerOutline: ['Compute phi1, projection coefficients, residuals, and normalize sequentially.']
      }
    ],
    mcqs: [
      {
        id: 'bec503-m1-mcq1',
        question: 'The impulse response of a filter matched to s(t) over [0, T] is:',
        options: ['s(t)', 's(t - T)', 's(T - t)', 's(-t - T)'],
        correctIndex: 2,
        explanation: 'Time-reversal and causal shift by T yields h(t) = s(T - t).'
      },
      {
        id: 'bec503-m1-mcq2',
        question: 'The peak output SNR of a matched filter depends on:',
        options: ['Pulse bandwidth only', 'Pulse energy E and N0', 'Peak amplitude only', 'Carrier phase only'],
        correctIndex: 1,
        explanation: 'SNR_max = 2E / N0 depends solely on total energy E and noise PSD N0.'
      },
      {
        id: 'bec503-m1-mcq3',
        question: 'For two equiprobable signals, MAP detection reduces to ML detection when:',
        options: ['Noise is colored', 'Prior probabilities are equal', 'Signal energy is zero', 'Channel is fading'],
        correctIndex: 1,
        explanation: 'Equal prior probabilities P(m_1) = P(m_2) cancel out in Bayes’ rule, making MAP identical to ML.'
      },
      {
        id: 'bec503-m1-mcq4',
        question: 'Antipodal signalling outperforms orthogonal signalling by how many dB for identical bit error rate?',
        options: ['1 dB', '3 dB', '6 dB', '10 dB'],
        correctIndex: 1,
        explanation: 'd^2_antipodal = 4E vs d^2_orthogonal = 2E, a factor of 2 = 3.01 dB power advantage.'
      }
    ],
    resources: [
      {
        id: 'bec503-m1-r1',
        title: 'VTUGO BEC503 Page (Digital Communication)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme directory for BEC503.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m1-r2',
        title: 'BEC503 Module 1 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 1 PDF hosted via VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1R5REZ5_grM18R7UbktIru0iKShz_9rhE',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m1-r3',
        title: 'Printable Module 1 Digital Comm Handout',
        kind: 'Authorized PDF',
        description: 'Gram-Schmidt steps, Matched Filter derivation, and Q-function summary.',
        url: '/api/subjects/BEC503/modules/1/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC503-M2',
    subjectCode: 'BEC503',
    moduleNumber: 2,
    unitLabel: 'Module',
    title: 'Digital Modulation Techniques: BPSK, QPSK, M-PSK, M-QAM, BFSK & DPSK',
    introduction:
      'Module 2 covers passband digital modulation schemes—generation, coherent and non-coherent detection, signal constellations, power spectral densities, bandwidth efficiency, and exact bit/symbol error probability expressions for BPSK, QPSK, OQPSK, M-PSK, M-QAM, BFSK, and DPSK.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1YEZJbgYr9tosGuNStjkbcO9qmpBsSB9X',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC503)',
    topics: [
      {
        id: 'bec503-m2-t1',
        number: '2.1',
        title: 'Coherent BPSK, QPSK, M-PSK & M-QAM Constellations & Error Performance',
        summary: 'Phase-shift and quadrature-amplitude constellations, Gray coding, null-to-null bandwidth, and BER curves.',
        explanation: [
          'In Binary Phase Shift Keying (BPSK), bits 1 and 0 map to +sqrt(E_b) phi_1(t) and -sqrt(E_b) phi_1(t) (180 degree phase reversal). With minimum distance d = 2*sqrt(E_b), bit error probability is P_b = Q(sqrt(2 E_b / N_0)).',
          'Quadrature Phase Shift Keying (QPSK) transmits 2 bits per symbol (E_s = 2 E_b) across orthogonal I and Q carriers at phases {45°, 135°, 225°, 315°}. Using Gray bit mapping (adjacent constellation points differ by only 1 bit), QPSK achieves the SAME bit error rate P_b = Q(sqrt(2 E_b / N_0)) as BPSK while doubling spectral efficiency to 2 bps/Hz!',
          'M-ary QAM varies both amplitude and phase across a rectangular grid (e.g., 16-QAM, 64-QAM, 256-QAM), packing log2(M) bits per symbol. Unlike M-PSK where points crowd on a single circle, M-QAM uses two-dimensional area more efficiently, giving superior power efficiency for M >= 16.'
        ],
        definitions: [
          { term: 'Gray Coding', definition: 'Bit-to-symbol assignment ensuring adjacent constellation neighbors differ in exactly one bit, minimizing BER from nearest-neighbor symbol errors.' },
          { term: 'Spectral Efficiency', definition: 'Bit rate per unit passband bandwidth R_b / B (bps/Hz).' }
        ],
        terminology: ['BPSK', 'QPSK', 'OQPSK', '16-QAM', 'Gray Mapping', 'Euclidean Distance', 'Bandwidth Efficiency'],
        workedExample: {
          problem: 'Compare the symbol rate and required null-to-null passband bandwidth for a 10 Mbps bitstream transmitted using BPSK vs. 16-QAM.',
          solutionSteps: [
            '1. BPSK (k = 1 bit/symbol): Symbol rate R_s = 10 Msps; Null-to-null BW = 2 * R_s = 20 MHz.',
            '2. 16-QAM (k = log2(16) = 4 bits/symbol): Symbol rate R_s = 10 / 4 = 2.5 Msps; Null-to-null BW = 2 * R_s = 5 MHz.'
          ],
          answer: 'BPSK: 20 MHz; 16-QAM: 5 MHz (4x bandwidth savings).'
        },
        applications: [
          '5G NR / LTE PDSCH adaptive modulation (QPSK, 16-QAM, 64-QAM, 256-QAM).'
        ],
        examTips: [
          'Always sketch the I/Q constellation diagram with labeled Gray bit pairs (00, 01, 11, 10) for QPSK and 16-QAM questions.'
        ]
      },
      {
        id: 'bec503-m2-t2',
        number: '2.2',
        title: 'BFSK, Non-Coherent Detection & Differential PSK (DPSK)',
        summary: 'Orthogonal frequency spacing, coherent vs. non-coherent BFSK, and differential encoding eliminating carrier phase recovery.',
        explanation: [
          'Binary Frequency Shift Keying (BFSK) switches between carrier frequencies f_1 and f_2. Orthogonality over bit interval T_b requires |f_1 - f_2| = n / (2 T_b) for coherent detection (minimum separation 1/(2 T_b) -> MSK) and 1 / T_b for non-coherent envelope detection. Coherent BFSK achieves P_b = Q(sqrt(E_b / N_0)), 3 dB worse than BPSK.',
          'Differential PSK (DPSK) avoids complex Costas-loop carrier phase recovery by encoding the message in phase DIFFERENCES between consecutive symbols (d_k = b_k XNOR d_{k-1}). At the receiver, r(t) is multiplied by its one-bit delayed replica r(t - T_b), achieving P_b = 0.5 * exp(-E_b / N_0)—within ~1 dB of coherent BPSK at high SNR.'
        ],
        definitions: [
          { term: 'DPSK (Differential PSK)', definition: 'Differentially encoded PSK detected by comparing consecutive received symbol phases without an absolute carrier phase reference.' }
        ],
        terminology: ['Coherent BFSK', 'Non-Coherent Envelope Detector', 'DPSK Differential Encoder', 'Costas Loop'],
        applications: [
          'Bluetooth Low Energy (GFSK) and legacy IEEE 802.11b (DBPSK/DQPSK).'
        ],
        examTips: [
          'Remember the 4 error formulas cold: Coherent BPSK/QPSK Q(sqrt(2Eb/N0)), Coherent BFSK Q(sqrt(Eb/N0)), Non-coherent BFSK 0.5 exp(-Eb/2N0), DPSK 0.5 exp(-Eb/N0).'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec503-m2-d1',
        topicId: 'bec503-m2-t1',
        title: 'QPSK Transmitter Architecture & I/Q Constellation',
        type: 'System Architecture',
        caption: 'Serial-to-parallel demultiplexer, NRZ polar level mapping, quadrature carrier mixers, and Gray-coded QPSK constellation.',
        labels: ['Serial Data', 'S/P Even/Odd', 'cos(wc t)', '-sin(wc t)', 'QPSK Constellation'],
        kind: 'svg',
        diagramKey: 'bec503-qpsk-constellation',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC503 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec503-m2-f1',
        name: 'BPSK & Gray-Coded QPSK Bit Error Probability',
        latex: 'P_b = Q\\left(\\sqrt{\\frac{2 E_b}{N_0}}\\right)',
        plainText: 'Pb = Q( sqrt(2 * Eb / N0) )',
        variables: [
          { symbol: 'E_b', meaning: 'Energy per transmitted bit' },
          { symbol: 'N_0', meaning: 'One-sided noise power spectral density' }
        ],
        explanation: 'Benchmark BER performance for antipodal coherent BPSK and orthogonal I/Q QPSK.',
        application: 'Link budget Eb/N0 threshold calculation for BER = 10^-5.'
      },
      {
        id: 'bec503-m2-f2',
        name: 'DPSK Bit Error Probability',
        latex: 'P_b = \\frac{1}{2} \\exp\\left(-\\frac{E_b}{N_0}\\right)',
        plainText: 'Pb = 0.5 * exp(-Eb / N0)',
        variables: [{ symbol: 'E_b/N_0', meaning: 'Bit energy-to-noise PSD ratio' }],
        explanation: 'Non-coherent differential phase comparison BER without carrier phase lock.',
        application: 'Low-complexity RF receiver design.'
      }
    ],
    importantPoints: [
      'QPSK doubles spectral efficiency over BPSK at zero Eb/N0 penalty.',
      'OQPSK offsets the Q stream by T_b/2 to prevent 180-degree instantaneous phase jumps, limiting spectral regrowth in nonlinear power amplifiers.',
      'For M >= 16, M-QAM significantly outperforms M-PSK in power efficiency.'
    ],
    examQuestions: [
      {
        id: 'bec503-m2-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Why does Offset QPSK (OQPSK) limit maximum phase transition to 90 degrees?',
        answerOutline: ['Staggering the Q channel by half a symbol period (T_b) prevents simultaneous I and Q sign inversions, eliminating 180-degree zero-crossings.']
      },
      {
        id: 'bec503-m2-q2',
        marks: 5,
        type: 'Diagram-Based',
        question: 'Draw the block diagram of a DPSK transmitter and differential receiver, and work out an example bit sequence.',
        answerOutline: ['Differential encoder d_k = b_k XNOR d_{k-1} + BPSK modulator; Delay-and-multiply detector + LPF + slicer.']
      },
      {
        id: 'bec503-m2-q3',
        marks: 10,
        type: 'Long Essay',
        question: 'Explain QPSK generation, coherent detection, signal-space constellation, and derive its symbol error probability.',
        answerOutline: ['Block diagram of S/P + quadrature modulators + coherent I/Q correlators.', 'Derive P_s = 2Q(sqrt(2Eb/N0)) - Q^2(sqrt(2Eb/N0)).']
      }
    ],
    mcqs: [
      {
        id: 'bec503-m2-mcq1',
        question: 'At equal bit rate and Eb/N0, compared to BPSK, QPSK requires:',
        options: ['Twice the bandwidth', 'Half the bandwidth', 'Four times the bandwidth', 'Same bandwidth'],
        correctIndex: 1,
        explanation: 'QPSK packs 2 bits per symbol, halving the symbol rate and halving passband bandwidth.'
      },
      {
        id: 'bec503-m2-mcq2',
        question: 'Minimum carrier frequency separation |f1 - f2| for coherent orthogonal BFSK is:',
        options: ['1 / (4*Tb)', '1 / (2*Tb)', '1 / Tb', '2 / Tb'],
        correctIndex: 1,
        explanation: 'Coherent BFSK achieves orthogonality at minimum spacing 1/(2*T_b) (also known as Sunde’s FSK / MSK).'
      },
      {
        id: 'bec503-m2-mcq3',
        question: 'Which modulation scheme uses BOTH amplitude and phase variations?',
        options: ['BPSK', '8-PSK', '16-QAM', 'BFSK'],
        correctIndex: 2,
        explanation: '16-QAM places constellation points across multiple concentric amplitude rings and phases.'
      },
      {
        id: 'bec503-m2-mcq4',
        question: 'The primary advantage of DPSK over coherent BPSK is:',
        options: ['Higher spectral efficiency', 'Lower BER at all SNRs', 'No need for carrier phase recovery circuit', 'Zero phase transitions'],
        correctIndex: 2,
        explanation: 'DPSK uses the previous symbol as a phase reference, avoiding Costas-loop carrier phase recovery.'
      }
    ],
    resources: [
      {
        id: 'bec503-m2-r1',
        title: 'VTUGO BEC503 Page (Digital Communication)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme directory for BEC503.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m2-r2',
        title: 'BEC503 Module 2 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 2 PDF hosted via VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1YEZJbgYr9tosGuNStjkbcO9qmpBsSB9X',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m2-r3',
        title: 'Printable Module 2 Digital Comm Handout',
        kind: 'Authorized PDF',
        description: 'Modulation constellations, BER table, and block diagrams.',
        url: '/api/subjects/BEC503/modules/2/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC503-M3',
    subjectCode: 'BEC503',
    moduleNumber: 3,
    unitLabel: 'Module',
    title: 'Information Theory, Source Coding & Shannon Channel Capacity',
    introduction:
      'Module 3 explores Claude Shannon’s mathematical theory of communication: self-information, entropy, Kraft-McMillan inequality, Source Coding Theorem (Huffman & Shannon-Fano compression), Discrete Memoryless Channels (DMC), mutual information, and the Shannon-Hartley Channel Capacity Theorem.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1ktiLjp20mCcHLgQHw4eShdnP5OBu52Ug',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC503)',
    topics: [
      {
        id: 'bec503-m3-t1',
        number: '3.1',
        title: 'Entropy, Source Coding Theorem & Huffman Coding',
        summary: 'Information measure I(x_k), source entropy H(X), prefix-free Kraft inequality, and optimal variable-length Huffman trees.',
        explanation: [
          'The self-information of an event x_k occurring with probability p_k is I(x_k) = log2(1/p_k) bits—rarer events carry greater surprise and information. Source Entropy H(X) = -Sum_{k=1}^{M} p_k log2(p_k) is the average information per symbol, bounded by 0 <= H(X) <= log2(M) (maximum when all M symbols are equiprobable).',
          'Shannon’s Source Coding Theorem proves that lossless compression cannot achieve an average codeword length L_avg strictly below H(X), and instantaneous prefix-free codes exist satisfying H(X) <= L_avg < H(X) + 1.',
          'Huffman Coding constructs an optimal prefix-free binary tree bottom-up by repeatedly merging the two lowest-probability symbols until a single root remains.'
        ],
        definitions: [
          { term: 'Prefix-Free (Instantaneous) Code', definition: 'No codeword is the prefix of any other codeword, enabling unambiguous left-to-right decoding without separator symbols.' },
          { term: 'Coding Efficiency', definition: 'Ratio eta = H(X) / L_avg, approaching 100% as redundancy approaches zero.' }
        ],
        terminology: ['Self-Information', 'Entropy H(X)', 'Kraft Inequality', 'Huffman Tree', 'Coding Redundancy (1 - eta)'],
        workedExample: {
          problem: 'A discrete source emits {A, B, C, D} with probabilities {0.4, 0.3, 0.2, 0.1}. Find Entropy H(X), build a Huffman code, and compute coding efficiency.',
          solutionSteps: [
            '1. H(X) = -(0.4 log2 0.4 + 0.3 log2 0.3 + 0.2 log2 0.2 + 0.1 log2 0.1) = 0.5288 + 0.5211 + 0.4644 + 0.3322 = 1.8465 bits/symbol.',
            '2. Merge C(0.2) and D(0.1) -> CD(0.3). Merge B(0.3) and CD(0.3) -> BCD(0.6). Merge A(0.4) and BCD(0.6) -> Root(1.0).',
            '3. Assign codes: A=0 (len 1), B=10 (len 2), C=110 (len 3), D=111 (len 3).',
            '4. L_avg = 0.4(1) + 0.3(2) + 0.2(3) + 0.1(3) = 1.9 bits/symbol.',
            '5. Efficiency eta = 1.8465 / 1.9 = 97.18%.'
          ],
          answer: 'H(X) = 1.8465 bits/sym, L_avg = 1.9 bits/sym, Efficiency = 97.18%.'
        },
        applications: [
          'DEFLATE (ZIP/PNG), JPEG entropy coding, and lossless telemetry compression.'
        ],
        examTips: [
          'Always verify the Kraft Inequality Sum 2^{-l_k} <= 1 when checking whether a code can be prefix-free.'
        ]
      },
      {
        id: 'bec503-m3-t2',
        number: '3.2',
        title: 'Discrete Memoryless Channels, Mutual Information & Shannon-Hartley Theorem',
        summary: 'Channel transition matrix, equivoction H(X|Y), Mutual Information I(X;Y), BSC capacity, and bandwidth-SNR trade-off.',
        explanation: [
          'A Discrete Memoryless Channel (DMC) is specified by transition probabilities P(y_j | x_i). Mutual Information I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) measures uncertainty about X removed by observing channel output Y.',
          'Channel Capacity C = max_{P(x)} I(X;Y) is the supremum reliable data rate. For a Binary Symmetric Channel (BSC) with crossover probability p, C = 1 - H_2(p) bits/channel use.',
          'For a bandlimited AWGN continuous channel of bandwidth B Hz and signal-to-noise ratio S/N, the Shannon-Hartley Theorem states C = B log2(1 + S/N) bits/sec. As B -> infinity, capacity approaches the fundamental Shannon Limit Eb/N0 >= ln(2) = -1.59 dB!'
        ],
        definitions: [
          { term: 'Equivocation H(X|Y)', definition: 'Conditional entropy representing residual uncertainty about transmitted symbol X after observing Y.' },
          { term: 'Shannon Limit', definition: 'Minimum theoretical Eb/N0 = -1.59 dB required for arbitrarily reliable communication as bandwidth approaches infinity.' }
        ],
        terminology: ['Mutual Information', 'Binary Symmetric Channel', 'Shannon-Hartley Law', 'Shannon Limit (-1.59 dB)'],
        applications: [
          'Computing maximum theoretical fiber and 5G wireless link bitrates.'
        ],
        examTips: [
          'Remember that as B -> inf in AWGN, noise power N = N_0 * B grows proportionally, so C saturates at 1.44 * (S / N_0), NOT infinity!'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec503-m3-d1',
        topicId: 'bec503-m3-t1',
        title: 'Huffman Prefix-Free Tree & Binary Symmetric Channel (BSC)',
        type: 'Flowchart & Tree',
        caption: 'Optimal Huffman merge tree for {0.4, 0.3, 0.2, 0.1} alongside BSC crossover probability graph.',
        labels: ['Root 1.0', 'A=0 (0.4)', 'B=10 (0.3)', 'C=110 (0.2)', 'D=111 (0.1)', '1-p', 'p'],
        kind: 'svg',
        diagramKey: 'bec503-huffman-bsc',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC503 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec503-m3-f1',
        name: 'Source Entropy H(X)',
        latex: 'H(X) = -\\sum_{k=1}^{M} p_k \\log_2(p_k) \\quad \\text{bits/symbol}',
        plainText: 'H(X) = -sum( p_k * log2(p_k) )',
        variables: [{ symbol: 'p_k', meaning: 'Probability of source symbol k' }],
        explanation: 'Fundamental lower bound on average lossless codeword length.',
        application: 'Evaluating compression headroom.'
      },
      {
        id: 'bec503-m3-f2',
        name: 'Shannon-Hartley Channel Capacity',
        latex: 'C = B \\log_2\\left(1 + \\frac{S}{N}\\right) \\quad \\text{bps}',
        plainText: 'C = B * log2(1 + S/N)',
        variables: [
          { symbol: 'B', meaning: 'Channel bandwidth in Hz' },
          { symbol: 'S/N', meaning: 'Linear Signal-to-Noise Power Ratio' }
        ],
        explanation: 'Maximum error-free information rate over an AWGN channel of bandwidth B.',
        application: 'Designing satellite and cellular link capacity targets.'
      }
    ],
    importantPoints: [
      'Mutual information is symmetric: I(X;Y) = I(Y;X) >= 0.',
      'Huffman coding is optimal among instantaneous variable-length symbol-by-symbol codes.',
      'Increasing bandwidth indefinitely cannot push AWGN capacity to infinity because noise power N = N0 * B also increases.'
    ],
    examQuestions: [
      {
        id: 'bec503-m3-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'When does a discrete memoryless source achieve maximum entropy?',
        answerOutline: ['When all M source symbols are statistically independent and equally probable (p_k = 1/M), yielding H_max = log2(M).']
      },
      {
        id: 'bec503-m3-q2',
        marks: 5,
        type: 'Numerical',
        question: 'An AWGN channel has bandwidth 4 kHz and SNR = 31 (linear). Calculate the Shannon channel capacity.',
        answerOutline: ['C = 4000 * log2(1 + 31) = 4000 * log2(32) = 4000 * 5 = 20,000 bps (20 kbps).']
      },
      {
        id: 'bec503-m3-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Construct a Huffman code for 6 symbols with probabilities {0.30, 0.25, 0.20, 0.12, 0.08, 0.05}. Find H(X), L_avg, and efficiency.',
        answerOutline: ['Sort descending, merge bottom-up.', 'Compute entropy and average length accurately.']
      }
    ],
    mcqs: [
      {
        id: 'bec503-m3-mcq1',
        question: 'For a Binary Symmetric Channel with crossover probability p = 0.5, the channel capacity C is:',
        options: ['1 bit/use', '0.5 bits/use', '0 bits/use', '2 bits/use'],
        correctIndex: 2,
        explanation: 'At p = 0.5, output is completely independent of input: H_2(0.5) = 1, so C = 1 - 1 = 0.'
      },
      {
        id: 'bec503-m3-mcq2',
        question: 'According to Shannon’s Channel Coding Theorem, reliable transmission is possible if rate R satisfies:',
        options: ['R > C', 'R < C', 'R = 2C', 'R >= B'],
        correctIndex: 1,
        explanation: 'Arbitrarily low error probability is achievable using long error-correcting codes whenever R < C.'
      },
      {
        id: 'bec503-m3-mcq3',
        question: 'What is the fundamental Shannon Limit for Eb/N0 as bandwidth approaches infinity?',
        options: ['0 dB', '+3.0 dB', '-1.59 dB', '-10 dB'],
        correctIndex: 2,
        explanation: '10 log10(ln 2) = 10 log10(0.6931) = -1.59 dB.'
      },
      {
        id: 'bec503-m3-mcq4',
        question: 'Which condition guarantees a set of binary codeword lengths l_i can form a prefix-free code?',
        options: ['Sum 2^(-l_i) <= 1', 'Sum 2^(l_i) <= 1', 'Sum l_i = M', 'Product l_i = 1'],
        correctIndex: 0,
        explanation: 'The Kraft-McMillan inequality states Sum 2^{-l_i} <= 1.'
      }
    ],
    resources: [
      {
        id: 'bec503-m3-r1',
        title: 'VTUGO BEC503 Page (Digital Communication)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme directory for BEC503.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m3-r2',
        title: 'BEC503 Module 3 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 3 PDF hosted via VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1ktiLjp20mCcHLgQHw4eShdnP5OBu52Ug',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m3-r3',
        title: 'Printable Module 3 Information Theory Handout',
        kind: 'Authorized PDF',
        description: 'Entropy, Huffman tree guide, and Shannon-Hartley solved examples.',
        url: '/api/subjects/BEC503/modules/3/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC503-M4',
    subjectCode: 'BEC503',
    moduleNumber: 4,
    unitLabel: 'Module',
    title: 'Error Control Coding: Linear Block Codes, Hamming & Cyclic Codes',
    introduction:
      'Module 4 develops algebraic Forward Error Correction (FEC): Generator and Parity-Check matrices for systematic (n, k) Linear Block Codes, syndrome decoding, Hamming distance and error-correction capability, and shift-register encoding/syndrome circuits for Cyclic Codes.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1bN4tSCMp-RzjhnV-Eqw_nn4aKGobCm0R',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC503)',
    topics: [
      {
        id: 'bec503-m4-t1',
        number: '4.1',
        title: 'Linear Block Codes, Syndrome Decoding & Hamming Codes',
        summary: 'Systematic G = [I_k | P] and H = [P^T | I_{n-k}] matrices, minimum Hamming distance d_min, and single-bit error correction.',
        explanation: [
          'An (n, k) Linear Block Code maps a k-bit message vector m into an n-bit codeword c = m G (modulo-2), adding r = n - k parity bits. In systematic form, G = [I_k | P], so c = [m | b] preserves the original message bits intact.',
          'The Parity-Check Matrix H = [P^T | I_{n-k}] satisfies G H^T = 0, meaning every valid codeword satisfies c H^T = 0. When a received word r = c + e arrives with error pattern e, the Syndrome s = r H^T = (c + e) H^T = e H^T depends ONLY on the error pattern e!',
          'If the minimum Hamming distance between distinct codewords is d_min, the code can detect up to (d_min - 1) errors or correct up to t = floor((d_min - 1)/2) errors. Single-error-correcting Hamming Codes have n = 2^m - 1, k = 2^m - 1 - m, and d_min = 3.'
        ],
        definitions: [
          { term: 'Syndrome Vector (s)', definition: 'r H^T = e H^T of length n - k; s = 0 indicates a valid codeword, while non-zero s identifies the coset leader error pattern.' },
          { term: 'Minimum Hamming Distance (d_min)', definition: 'Minimum Hamming weight among all non-zero codewords of a linear block code.' }
        ],
        terminology: ['Generator Matrix G', 'Parity-Check Matrix H', 'Syndrome Table', 'Hamming Weight', '(7, 4) Hamming Code'],
        workedExample: {
          problem: 'For a (7,4) Hamming code, received vector r = [1 0 1 1 0 1 0] produces syndrome s = [1 1 0], which matches column 3 of H. Correct the received word.',
          solutionSteps: [
            '1. Syndrome s matches the 3rd column of H -> single-bit error at position 3 (1-indexed).',
            '2. Error vector e = [0 0 1 0 0 0 0].',
            '3. Corrected codeword c_hat = r XOR e = [1 0 0 1 0 1 0].'
          ],
          answer: 'Corrected codeword is 1001010.'
        },
        applications: [
          'ECC DRAM memory (SECDED Hamming codes) and telemetry packet headers.'
        ],
        examTips: [
          'Always verify G * H^T = 0 (mod 2) immediately after constructing H from G in any exam problem.'
        ]
      },
      {
        id: 'bec503-m4-t2',
        number: '4.2',
        title: 'Cyclic Codes: Generator Polynomials & Shift-Register Encoders',
        summary: 'Algebraic polynomial representation over GF(2), g(X) dividing X^n + 1, systematic division encoding, and LFSR circuits.',
        explanation: [
          'Cyclic codes are linear block codes where any cyclic shift of a valid codeword yields another valid codeword. Representing n-bit codewords as degree-(n-1) polynomials over GF(2), every (n,k) cyclic code is generated by a unique monic polynomial g(X) of degree n - k that divides X^n + 1.',
          'Systematic cyclic encoding computes parity polynomial b(X) = remainder of [X^{n-k} m(X)] divided by g(X), forming codeword c(X) = X^{n-k} m(X) + b(X).',
          'Both polynomial division for encoding and syndrome calculation s(X) = rem[r(X)/g(X)] are implemented directly in hardware using Linear Feedback Shift Registers (LFSRs) with (n - k) flip-flops and XOR gates.'
        ],
        definitions: [
          { term: 'Generator Polynomial g(X)', definition: 'Degree-(n-k) divisor of X^n + 1 over GF(2) uniquely defining an (n,k) cyclic code.' }
        ],
        terminology: ['GF(2) Polynomials', 'CRC', 'LFSR Encoder', 'Syndrome Polynomial s(X)'],
        applications: [
          'CRC-32 in Ethernet/USB frames and BCH/Reed-Solomon codes in SSD NAND flash.'
        ],
        examTips: [
          'Remember that in GF(2) arithmetic, addition and subtraction are identical (XOR: +1 = -1).'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec503-m4-d1',
        topicId: 'bec503-m4-t2',
        title: 'Systematic (n, k) Cyclic Code LFSR Encoder & Syndrome Calculator',
        type: 'Circuit & Hardware',
        caption: 'Hardware shift-register implementation of polynomial division by g(X) = 1 + g_1 X + ... + X^{n-k} using D flip-flops and modulo-2 adders.',
        labels: ['m(X) Input', 'Gate Enable', 'D Flip-Flops (r0..rn-k-1)', 'XOR Tap g_i', 'c(X) Output'],
        kind: 'svg',
        diagramKey: 'bec503-cyclic-lfsr',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC503 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec503-m4-f1',
        name: 'Error Detection & Correction Bounds',
        latex: 't = \\left\\lfloor \\frac{d_{\\min} - 1}{2} \\right\\rfloor, \\quad e_{\\text{detect}} = d_{\\min} - 1',
        plainText: 't = floor((d_min - 1)/2); e_detect = d_min - 1',
        variables: [{ symbol: 'd_{\\min}', meaning: 'Minimum Hamming distance of the code' }],
        explanation: 'Relates minimum distance directly to guaranteed error-correction t and detection capability.',
        application: '(7,4) Hamming code has d_min = 3 -> detects 2 errors, corrects 1 error.'
      },
      {
        id: 'bec503-m4-f2',
        name: 'Syndrome Equation',
        latex: '\\mathbf{s} = \\mathbf{r}\\mathbf{H}^T = (\\mathbf{c} + \\mathbf{e})\\mathbf{H}^T = \\mathbf{e}\\mathbf{H}^T',
        plainText: 's = r * H^T = e * H^T',
        variables: [
          { symbol: '\\mathbf{r}', meaning: 'Received n-bit vector' },
          { symbol: '\\mathbf{e}', meaning: 'Channel error vector' }
        ],
        explanation: 'Syndrome depends exclusively on the channel error pattern, not the transmitted codeword.',
        application: 'Fast lookup-table syndrome decoding.'
      }
    ],
    importantPoints: [
      'A linear block code always includes the all-zero codeword.',
      'Code rate R_c = k / n measures bandwidth efficiency of FEC.',
      'Cyclic generator polynomial g(X) MUST divide X^n + 1 without remainder.'
    ],
    examQuestions: [
      {
        id: 'bec503-m4-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Define Code Rate and Minimum Hamming Distance for an (n,k) block code.',
        answerOutline: ['Code rate R = k/n.', 'd_min = smallest Hamming distance between any two distinct codewords (equals min non-zero weight for linear codes).']
      },
      {
        id: 'bec503-m4-q2',
        marks: 5,
        type: 'Diagram-Based',
        question: 'Design the (7,4) cyclic encoder circuit for g(X) = 1 + X + X^3 and find the codeword for m = [1 0 1 1].',
        answerOutline: ['Draw 3-stage LFSR with feedback tap at stage 1.', 'Divide X^3 * (1 + X^2 + X^3) by (1 + X + X^3).']
      },
      {
        id: 'bec503-m4-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Given G for a (6,3) systematic linear block code, find H, all 8 codewords, d_min, and decode r = [1 0 1 0 1 1].',
        answerOutline: ['Construct H = [P^T | I_3].', 'List all 8 codewords and verify d_min = 3.', 'Compute syndrome s = r*H^T and flip matching bit.']
      }
    ],
    mcqs: [
      {
        id: 'bec503-m4-mcq1',
        question: 'A linear block code with minimum Hamming distance d_min = 5 can reliably correct up to:',
        options: ['1 error', '2 errors', '4 errors', '5 errors'],
        correctIndex: 1,
        explanation: 't = floor((5 - 1)/2) = 2 errors.'
      },
      {
        id: 'bec503-m4-mcq2',
        question: 'If c is a valid codeword and H is the parity-check matrix, then c * H^T equals:',
        options: ['1', '0 vector', 'm', 'G'],
        correctIndex: 1,
        explanation: 'Every valid codeword lies in the null space of H, so c H^T = 0.'
      },
      {
        id: 'bec503-m4-mcq3',
        question: 'For a (15, 11) Hamming code, how many parity check bits are appended?',
        options: ['3', '4', '5', '11'],
        correctIndex: 1,
        explanation: 'Number of parity bits r = n - k = 15 - 11 = 4.'
      },
      {
        id: 'bec503-m4-mcq4',
        question: 'Every generator polynomial g(X) of an (n, k) cyclic code must be a factor of:',
        options: ['X^k + 1', 'X^n + 1', 'X^{n-k} + 1', 'X^2 + 1'],
        correctIndex: 1,
        explanation: 'By the fundamental theorem of cyclic codes, g(X) divides X^n + 1 over GF(2).'
      }
    ],
    resources: [
      {
        id: 'bec503-m4-r1',
        title: 'VTUGO BEC503 Page (Digital Communication)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme directory for BEC503.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m4-r2',
        title: 'BEC503 Module 4 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 4 PDF hosted via VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1bN4tSCMp-RzjhnV-Eqw_nn4aKGobCm0R',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m4-r3',
        title: 'Printable Module 4 Coding Handout',
        kind: 'Authorized PDF',
        description: 'Linear block, Hamming, and Cyclic LFSR reference sheet.',
        url: '/api/subjects/BEC503/modules/4/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC503-M5',
    subjectCode: 'BEC503',
    moduleNumber: 5,
    unitLabel: 'Module',
    title: 'Convolutional Codes, State/Tree/Trellis Diagrams & Viterbi Decoding',
    introduction:
      'Module 5 covers continuous-stream Convolutional Coding: encoder parameters (n, k, K), generator polynomials, time-domain & transform-domain encoding, Code Tree, State Diagram, Trellis Diagram, free distance d_free, and Maximum-Likelihood Viterbi Decoding.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1ICxmYyI1C3wt2JmCPq4jYC-ZUYOMW5es',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC503)',
    topics: [
      {
        id: 'bec503-m5-t1',
        number: '5.1',
        title: 'Convolutional Encoder Architecture, State Diagram & Trellis Representation',
        summary: 'Constraint length K, rate k/n encoders, generator sequences g^(1), g^(2), and unfolding state transitions into a Trellis.',
        explanation: [
          'Unlike block codes that partition data into independent blocks, an (n, k, K) Convolutional Encoder passes a continuous k-bit stream through shift registers of constraint length K (memory m = K - 1 stages), producing n output bits via modulo-2 adders.',
          'Encoder behavior is captured equivalently by: (1) Generator vectors g^(1), g^(2) (time-domain impulse responses or polynomial domain c(X) = m(X) g(X)), (2) State Transition Diagram (2^m states, labeled with input/output), (3) Infinite Code Tree, and (4) Trellis Diagram—which folds identical states together at each time step t, limiting growth to 2^m nodes per stage.'
        ],
        definitions: [
          { term: 'Constraint Length (K)', definition: 'Number of shift-register stages (current input + memory m) influencing each encoded output block.' },
          { term: 'Free Distance (d_free)', definition: 'Minimum Hamming weight among all non-zero paths diverging from and re-merging to the all-zero state in the trellis.' }
        ],
        terminology: ['Rate 1/2 Encoder', 'Constraint Length K', 'State Diagram', 'Trellis Diagram', 'Free Distance d_free'],
        workedExample: {
          problem: 'A rate 1/2 convolutional encoder has g^(1) = (1, 1, 1) and g^(2) = (1, 0, 1). Find the encoded output for input message m = 1 0 1 1 (initially zero state, zero-tail flushed).',
          solutionSteps: [
            '1. State (s1, s2) starts at 00.',
            '2. Input 1 -> reg [1 0 0]: v1 = 1^0^0=1, v2 = 1^0=1 -> output 11, next state 10.',
            '3. Input 0 -> reg [0 1 0]: v1 = 0^1^0=1, v2 = 0^0=0 -> output 10, next state 01.',
            '4. Input 1 -> reg [1 0 1]: v1 = 1^0^1=0, v2 = 1^1=0 -> output 00, next state 10.',
            '5. Input 1 -> reg [1 1 0]: v1 = 1^1^0=0, v2 = 1^0=1 -> output 01, next state 11.'
          ],
          answer: 'Encoded sequence: 11 10 00 01 (before 00 tail flush).'
        },
        applications: [
          'Deep-space Voyager/Mars telemetry and 4G LTE/Wi-Fi physical layer FEC.'
        ],
        examTips: [
          'Use solid lines for input=0 transitions and dashed lines for input=1 transitions in your State and Trellis diagrams!'
        ]
      },
      {
        id: 'bec503-m5-t2',
        number: '5.2',
        title: 'Maximum-Likelihood Viterbi Decoding Algorithm',
        summary: 'Branch metrics, path metrics (Add-Compare-Select), survivor path pruning, and hard vs. soft-decision decoding.',
        explanation: [
          'Andrew Viterbi’s 1967 algorithm performs exact Maximum-Likelihood sequence estimation across the trellis in linear time O(T * 2^m) instead of exponential O(2^T).',
          'At every trellis stage t and each state, two incoming branches compete: (1) Add: add incoming branch Hamming distance (hard decision) or Euclidean distance (soft decision) to the preceding state’s cumulative path metric; (2) Compare: compare the two candidate path metrics; (3) Select: retain only the path with MINIMUM cumulative metric as the Survivor Path and prune the loser.',
          'After traversing the received sequence (plus zero-flush tail bits returning to state 00), traceback from the winning terminal state recovers the maximum-likelihood transmitted message.'
        ],
        definitions: [
          { term: 'Survivor Path', definition: 'Unique lowest-metric path entering a trellis state at time t retained for future extensions.' },
          { term: 'Soft-Decision Viterbi', definition: 'Viterbi decoding using unquantized analog matched-filter outputs (Euclidean metric), yielding ~2 dB coding gain over hard-decision Hamming decoding.' }
        ],
        terminology: ['Branch Metric', 'Path Metric', 'Add-Compare-Select (ACS)', 'Survivor Traceback', 'Soft vs. Hard Decision'],
        applications: [
          'Hardware ACS Viterbi decoder IP cores in DVB-S satellite receivers and GSM voice channels.'
        ],
        examTips: [
          'Show cumulative Hamming metrics clearly inside boxes above each trellis node at every stage when solving Viterbi problems.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec503-m5-d1',
        topicId: 'bec503-m5-t1',
        title: 'Rate 1/2 (K=3) Convolutional Encoder & 4-State Trellis Diagram',
        type: 'Signal Flow',
        caption: 'Shift-register convolutional encoder (g1=111, g2=101) paired with its unfolded 4-state trellis showing solid (input 0) and dashed (input 1) survivor branches.',
        labels: ['State 00', 'State 10', 'State 01', 'State 11', 'Input 0 (Solid)', 'Input 1 (Dashed)'],
        kind: 'svg',
        diagramKey: 'bec503-viterbi-trellis',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC503 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec503-m5-f1',
        name: 'Viterbi Add-Compare-Select (ACS) Update',
        latex: '\\Gamma_t(s) = \\min_{s\' \\to s} \\left[ \\Gamma_{t-1}(s\') + \\lambda_t(s\' \\to s) \\right]',
        plainText: 'Gamma_t(s) = min( Gamma_{t-1}(s\') + lambda_t(s\' -> s) )',
        variables: [
          { symbol: '\\Gamma_t(s)', meaning: 'Survivor path metric at state s and stage t' },
          { symbol: '\\lambda_t', meaning: 'Branch Hamming (hard) or Euclidean (soft) metric' }
        ],
        explanation: 'Dynamic programming optimality principle pruning suboptimal trellis paths at every node.',
        application: 'Real-time ML decoding of convolutional streams.'
      },
      {
        id: 'bec503-m5-f2',
        name: 'Effective Convolutional Code Rate (with Tail Flush)',
        latex: 'R_{\\text{eff}} = \\frac{L}{n(L + m)}',
        plainText: 'R_eff = L / (n * (L + m))',
        variables: [
          { symbol: 'L', meaning: 'Information message length' },
          { symbol: 'm', meaning: 'Encoder memory order (K - 1)' }
        ],
        explanation: 'Accounts for fractional rate loss due to m zero-tail flushing bits.',
        application: 'Packet-framed wireless convolutional coding.'
      }
    ],
    importantPoints: [
      'A constraint-length K encoder with k=1 has 2^{K-1} trellis states.',
      'Soft-decision Viterbi decoding provides approximately 2 dB SNR gain over hard-decision decoding.',
      'Convolutional error correction capability is t = floor((d_free - 1)/2).'
    ],
    examQuestions: [
      {
        id: 'bec503-m5-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'How many states exist in the trellis of a rate 1/3 convolutional encoder with constraint length K = 4?',
        answerOutline: ['Memory m = K - 1 = 3; Number of states = 2^m = 2^3 = 8 states.']
      },
      {
        id: 'bec503-m5-q2',
        marks: 5,
        type: 'Diagram-Based',
        question: 'Draw the state transition diagram for the rate 1/2 encoder g^(1) = [1 1 1], g^(2) = [1 0 1] and determine d_free.',
        answerOutline: ['Draw 4-state transitions (00, 10, 01, 11).', 'Trace 00 -> 10 (11) -> 01 (10) -> 00 (11) => d_free = 2 + 1 + 2 = 5.']
      },
      {
        id: 'bec503-m5-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Apply the Viterbi algorithm to decode the received sequence r = [11 01 11 00 01] for the (2,1,3) encoder above.',
        answerOutline: ['Compute branch Hamming metrics at each stage t=1..5.', 'Select survivor paths at each state and traceback from state 00.']
      }
    ],
    mcqs: [
      {
        id: 'bec503-m5-mcq1',
        question: 'In a trellis diagram for a (2, 1, 3) convolutional encoder, how many branches leave each state?',
        options: ['1', '2', '3', '4'],
        correctIndex: 1,
        explanation: 'With k=1 input bit per step, each state has 2^1 = 2 outgoing branches (input 0 and input 1).'
      },
      {
        id: 'bec503-m5-mcq2',
        question: 'The Viterbi algorithm implements which decoding principle?',
        options: ['Syndrome coset lookup', 'Maximum-Likelihood sequence estimation via dynamic programming', 'Zero-forcing equalization', 'Cyclic polynomial division'],
        correctIndex: 1,
        explanation: 'Viterbi uses dynamic programming on the trellis to find the global Maximum-Likelihood path.'
      },
      {
        id: 'bec503-m5-mcq3',
        question: 'What is the free distance d_free of the standard rate 1/2 K=3 convolutional code (g1=111, g2=101)?',
        options: ['2', '3', '5', '7'],
        correctIndex: 2,
        explanation: 'The minimum-weight non-zero detour from 00 -> 10 -> 01 -> 00 accumulates 2 + 1 + 2 = 5.'
      },
      {
        id: 'bec503-m5-mcq4',
        question: 'Switching from hard-decision to soft-decision Viterbi decoding provides roughly what SNR coding gain?',
        options: ['0.2 dB', '2 dB', '10 dB', '0 dB'],
        correctIndex: 1,
        explanation: 'Soft-decision decoding preserves channel reliability information, yielding ~2 dB coding gain.'
      }
    ],
    resources: [
      {
        id: 'bec503-m5-r1',
        title: 'VTUGO BEC503 Page (Digital Communication)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme directory for BEC503.',
        url: 'https://vtugo.in/notes/ece/5th-sem/digital-communication-bec503',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m5-r2',
        title: 'BEC503 Module 5 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct Module 5 PDF hosted via VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1ICxmYyI1C3wt2JmCPq4jYC-ZUYOMW5es',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec503-m5-r3',
        title: 'Printable Module 5 Viterbi Handout',
        kind: 'Authorized PDF',
        description: 'Convolutional encoder, trellis walkthrough, and Viterbi ACS steps.',
        url: '/api/subjects/BEC503/modules/5/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },

  // ===================== BEC515A: INTELLIGENT SYSTEMS & ML ALGORITHMS =====================
  {
    id: 'BEC515A-M1',
    subjectCode: 'BEC515A',
    moduleNumber: 1,
    unitLabel: 'Module',
    title: 'Introduction to Artificial Intelligence & Intelligent Agents',
    introduction:
      'Module 1 introduces the foundations and history of Artificial Intelligence (Russell & Norvig four approaches: Thinking/Acting Humanly vs. Rationally) and the architecture of Intelligent Agents: Agent-Environment interaction, Concept of Rationality, PEAS task environment specification, and Agent structures (Simple Reflex, Model-Based, Goal-Based, Utility-Based, and Learning Agents).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515A)',
    topics: [
      {
        id: 'bec515a-m1-t1',
        number: '1.1',
        title: 'What is AI? Foundations, History & Four Dimensions',
        summary: 'Turing Test, Cognitive Modeling, Laws of Thought, Rational Agent approach, and interdisciplinary AI foundations.',
        explanation: [
          'Artificial Intelligence definitions organize along two orthogonal axes: Thought Processes/Reasoning vs. Behavior (vertical), and Human-like Fidelity vs. Ideal Rationality (horizontal). Acting Humanly is benchmarked by Alan Turing’s Test (requiring NLP, Knowledge Representation, Automated Reasoning, and Machine Learning); Acting Rationally builds agents that achieve the best expected outcome.',
          'AI draws upon Philosophy (formal logic, dualism/materialism), Mathematics (Boolean logic, computability, probability/Bayes), Economics (decision theory, utility maximization), Neuroscience, Psychology, Computer Engineering, Control Theory (cybernetics/homeostasis), and Linguistics.'
        ],
        definitions: [
          { term: 'Turing Test', definition: 'Operational behavioral test proposed by Alan Turing (1950) where a human interrogator cannot reliably distinguish a computer’s written responses from a human’s.' },
          { term: 'Rationality vs. Omniscience', definition: 'Rationality maximizes EXPECTED performance given current percept sequence and prior knowledge; omniscience knows the actual outcome (impossible in uncertainty).' }
        ],
        terminology: ['Turing Test', 'Total Turing Test', 'Cognitive Science', 'Rational Agent', 'McCulloch-Pitts (1943)'],
        applications: [
          'Autonomous robotic inspection, intelligent RF spectrum sensing, and semiconductor yield prediction.'
        ],
        examTips: [
          'Draw the 2x2 matrix of AI definitions (Thinking Humanly | Thinking Rationally / Acting Humanly | Acting Rationally) at the start of any Module 1 essay.'
        ]
      },
      {
        id: 'bec515a-m1-t2',
        number: '1.2',
        title: 'Intelligent Agents, Rationality, Environments (PEAS) & Agent Structures',
        summary: 'Percepts/Actions, PEAS descriptor, Environment properties (Observable, Deterministic, Episodic, Static, Discrete, Multi-agent), and 5 Agent Architectures.',
        explanation: [
          'An agent perceives its environment through Sensors and acts upon it through Actuators, implementing an Agent Function f: P* -> A mapped onto physical Architecture + Agent Program. A Rational Agent selects actions maximizing its Performance Measure given percept history, prior environment knowledge, and available actions.',
          'Task Environments are formally specified via PEAS (Performance measure, Environment, Actuators, Sensors) and categorized along six dimensions: Fully vs. Partially Observable, Single- vs. Multi-Agent, Deterministic vs. Stochastic, Episodic vs. Sequential, Static vs. Dynamic, and Discrete vs. Continuous.',
          'Five canonical agent structures increase in capability: (1) Simple Reflex Agents (condition-action rules on current percept only), (2) Model-Based Reflex Agents (maintain internal state for partial observability), (3) Goal-Based Agents (search/planning toward goal states), (4) Utility-Based Agents (maximize expected utility across conflicting/uncertain goals), and (5) Learning Agents (Critic, Learning Element, Performance Element, Problem Generator).'
        ],
        definitions: [
          { term: 'PEAS Framework', definition: 'Structured task-environment specification detailing Performance measure, Environment, Actuators, and Sensors.' },
          { term: 'Episodic Environment', definition: 'Environment where agent experience divides into atomic independent episodes; current decisions do not affect future episodes.' }
        ],
        terminology: ['PEAS Specification', 'Internal State', 'Simple Reflex Agent', 'Utility-Based Agent', 'Learning Element & Critic'],
        workedExample: {
          problem: 'Specify the PEAS description and classify the task environment for an Automated Taxi Driver.',
          solutionSteps: [
            '1. Performance: Safety, speed, legal compliance, passenger comfort, fuel/battery efficiency.',
            '2. Environment: Urban roads, traffic, pedestrians, weather, customers.',
            '3. Actuators: Steering, accelerator, brake, turn signals, horn, display.',
            '4. Sensors: Cameras, LiDAR, radar, GPS, speedometer, IMU, microphones.',
            '5. Properties: Partially observable, Multi-agent (competitive/cooperative), Stochastic, Sequential, Dynamic, Continuous.'
          ],
          answer: 'PEAS defined; Dynamic, Continuous, Partially Observable, Stochastic, Sequential, Multi-agent environment.'
        },
        applications: [
          'Autonomous EV navigation stacks, smart HVAC controllers, and automated Wafer-Handler robotics.'
        ],
        examTips: [
          'Contrast Simple Reflex (memoryless, fails in partial observability) vs. Model-Based vs. Goal-Based vs. Utility-Based agents with block diagrams.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec515a-m1-d1',
        topicId: 'bec515a-m1-t2',
        title: 'Intelligent Agent Interaction Loop & Learning Agent Architecture',
        type: 'System Architecture',
        caption: 'Sensor-Percept-Program-Actuator loop alongside the 4-component Learning Agent (Critic, Learning Element, Problem Generator, Performance Element).',
        labels: ['Sensors', 'Internal State / Model', 'Performance Element', 'Critic Feedback', 'Learning Element', 'Actuators'],
        kind: 'svg',
        diagramKey: 'bec515a-agents-peas',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515A Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515a-m1-f1',
        name: 'Agent Function Mapping',
        latex: 'f: \\mathcal{P}^* \\to \\mathcal{A}, \\quad \\text{Agent} = \\text{Architecture} + \\text{Program}',
        plainText: 'f: P* -> A; Agent = Architecture + Program',
        variables: [
          { symbol: '\\mathcal{P}^*', meaning: 'Complete percept history sequence up to current time' },
          { symbol: '\\mathcal{A}', meaning: 'Set of executable actuator actions' }
        ],
        explanation: 'Distinguishes abstract mathematical mapping (agent function) from concrete hardware/software execution (agent program).',
        application: 'Formalizing autonomous embedded controllers.'
      }
    ],
    importantPoints: [
      'Rationality depends on four factors: Performance measure, Prior environment knowledge, Percept sequence to date, and Available actions.',
      'A Simple Reflex Agent enters infinite loops in partially observable environments unless actions are randomized or internal state is added.',
      'Utility-based agents handle trade-offs between conflicting goals (e.g., speed vs. safety) under uncertainty.'
    ],
    examQuestions: [
      {
        id: 'bec515a-m1-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Distinguish between Rationality and Omniscience in intelligent agents.',
        answerOutline: ['Rationality maximizes expected performance based on percepts seen so far; omniscience implies knowing actual future outcomes in advance.']
      },
      {
        id: 'bec515a-m1-q2',
        marks: 5,
        type: 'Short Answer',
        question: 'Define PEAS and classify the task environment properties of a Medical Diagnosis System.',
        answerOutline: ['Performance (healthy patient, low cost), Environment (patient, hospital), Actuators (screen questions/tests/Rx), Sensors (keyboard symptoms/lab values).', 'Partially observable, Stochastic, Sequential, Dynamic, Continuous, Single/Multi-agent.']
      },
      {
        id: 'bec515a-m1-q3',
        marks: 10,
        type: 'Diagram-Based',
        question: 'Explain Model-Based, Goal-Based, Utility-Based, and Learning Agent architectures with neat block diagrams.',
        answerOutline: ['Draw internal state/transition model, goal test, utility function, and Critic/Problem Generator feedback loop.']
      }
    ],
    mcqs: [
      {
        id: 'bec515a-m1-mcq1',
        question: 'In the PEAS specification of an autonomous warehouse robot, the "S" stands for:',
        options: ['Strategy', 'Sensors', 'Software', 'Speed'],
        correctIndex: 1,
        explanation: 'PEAS stands for Performance measure, Environment, Actuators, and Sensors.'
      },
      {
        id: 'bec515a-m1-mcq2',
        question: 'Which agent architecture is strictly required when goals conflict or outcomes are probabilistic?',
        options: ['Simple Reflex Agent', 'Table-Driven Agent', 'Utility-Based Agent', 'Stateless Agent'],
        correctIndex: 2,
        explanation: 'Utility-based agents map states to scalar utility values to compare expected payoffs across uncertain or competing goals.'
      },
      {
        id: 'bec515a-m1-mcq3',
        question: 'In a Learning Agent, which component suggests exploratory actions leading to informative new experiences?',
        options: ['Critic', 'Problem Generator', 'Performance Standard', 'Actuator'],
        correctIndex: 1,
        explanation: 'The Problem Generator proposes exploratory actions rather than merely exploiting known optimal moves.'
      },
      {
        id: 'bec515a-m1-mcq4',
        question: 'Chess with a clock is best classified as:',
        options: ['Fully observable, Strategic/Deterministic, Dynamic, Discrete', 'Partially observable, Continuous, Episodic', 'Stochastic, Static, Single-agent', 'Episodic, Continuous, Unobservable'],
        correctIndex: 0,
        explanation: 'All pieces are visible (fully observable), moves are discrete, rules deterministic, and the timer runs continuously (semi-dynamic/dynamic).'
      }
    ],
    resources: [
      {
        id: 'bec515a-m1-r1',
        title: 'VTUGO BEC515A Page (Intelligent Systems & ML)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m1-r2',
        title: 'BEC515A Complete Module 1–5 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct full-subject PDF download linked from VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m1-r3',
        title: 'Printable Module 1 Intelligent Agents Handout',
        kind: 'Authorized PDF',
        description: 'AI foundations, PEAS environments, and 5 agent structures.',
        url: '/api/subjects/BEC515A/modules/1/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC515A-M2',
    subjectCode: 'BEC515A',
    moduleNumber: 2,
    unitLabel: 'Module',
    title: 'Problem-Solving Agents & Uninformed Search Strategies',
    introduction:
      'Module 2 covers goal-based Problem-Solving Agents: problem formulation (initial state, actions, transition model, goal test, path cost), toy vs. real-world problems (8-puzzle, 8-queens, route-finding, TSP), search tree infrastructure (frontier/explored set), and Uninformed (Blind) Search Strategies: BFS, Uniform-Cost Search (UCS), DFS, Depth-Limited Search, and Iterative Deepening DFS (IDDFS).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515A)',
    topics: [
      {
        id: 'bec515a-m2-t1',
        number: '2.1',
        title: 'Problem-Solving Agents, Toy & Real-World Problems & Searching for Solutions',
        summary: '5-tuple problem formulation, Graph Search vs. Tree Search, frontier queues (FIFO, LIFO, Priority), and performance criteria.',
        explanation: [
          'A goal-based Problem-Solving Agent executes four phases: Goal Formulation -> Problem Formulation -> Search (finding an action sequence) -> Execution. A well-defined search problem has five components: (1) Initial State, (2) Actions(s), (3) Transition Model Result(s, a), (4) Goal Test, and (5) Path Cost c(s, a, s\').',
          'Standard Toy Problems benchmark algorithms cleanly: Vacuum World (8 states), 8-Puzzle (9!/2 = 181,440 reachable states), 8-Queens (incremental vs. complete-state formulation), and Knuth’s 4-problem. Real-world problems include Route-Finding (Romania map), Touring/TSP, VLSI Cell Layout, and Robot Navigation.',
          'Tree Search may revisit redundant states indefinitely in loopy graphs; Graph Search adds an Explored Set (closed list) alongside the Frontier (open list) to guarantee termination on finite state spaces. Algorithms are evaluated on Completeness, Optimality, Time Complexity, and Space Complexity using branching factor b, shallowest goal depth d, and maximum path depth m.'
        ],
        definitions: [
          { term: 'Frontier (Open List)', definition: 'Collection of leaf nodes generated during search that have not yet been expanded.' },
          { term: 'Completeness & Optimality', definition: 'Completeness guarantees finding a solution if one exists; Optimality guarantees finding the lowest path-cost solution.' }
        ],
        terminology: ['State Space vs. Search Tree', 'Branching Factor (b)', 'Frontier & Explored Set', '8-Puzzle / 8-Queens', 'VLSI Layout'],
        applications: [
          'GPS shortest-path navigation, automated FPGA/ASIC maze routing, and robot motion planning.'
        ],
        examTips: [
          'Always distinguish between State Space (physical configurations) and Search Tree (action sequences with nodes containing parent pointers, state, depth, and path cost g(n)).'
        ]
      },
      {
        id: 'bec515a-m2-t2',
        number: '2.2',
        title: 'Uninformed Search Strategies: BFS, UCS, DFS, DLS & IDDFS',
        summary: 'FIFO Breadth-First, Dijkstra-style Uniform-Cost Search, LIFO Depth-First, Depth-Limited, and memory-optimal Iterative Deepening.',
        explanation: [
          'Uninformed (blind) search strategies use NO domain-specific clue about goal proximity beyond the problem definition itself.',
          'Breadth-First Search (BFS) expands the shallowest node via a FIFO queue: Complete and Optimal (when step costs are equal), with O(b^d) time and exponential O(b^d) space! Uniform-Cost Search (UCS) expands the lowest path-cost g(n) node using a min-priority queue, guaranteeing Optimality for any positive step costs >= epsilon.',
          'Depth-First Search (DFS) expands the deepest node via a LIFO stack, achieving linear O(b*m) memory, but is NOT optimal and NOT complete in infinite/cyclic spaces. Depth-Limited Search (DLS) caps depth at limit l. Iterative Deepening DFS (IDDFS) runs DLS for l = 0, 1, 2, ..., d—combining BFS’s completeness/optimality with DFS’s tiny O(b*d) linear space overhead!'
        ],
        definitions: [
          { term: 'Iterative Deepening DFS (IDDFS)', definition: 'Hybrid blind search running progressively deeper DFS passes (l=0,1,2...) to achieve BFS optimality with O(bd) space.' }
        ],
        terminology: ['BFS (FIFO)', 'Uniform-Cost Search (UCS)', 'DFS (LIFO)', 'Depth-Limited Search', 'IDDFS', 'Bidirectional Search'],
        workedExample: {
          problem: 'With branching factor b = 10 and shallowest goal depth d = 5, compare number of nodes generated by BFS vs. IDDFS.',
          solutionSteps: [
            '1. BFS generates 10 + 10^2 + 10^3 + 10^4 + 10^5 = 111,110 nodes (keeping all in RAM!).',
            '2. IDDFS generates: 5*10 + 4*10^2 + 3*10^3 + 2*10^4 + 1*10^5 = 50 + 400 + 3,000 + 20,000 + 100,000 = 123,450 nodes.',
            '3. Overhead ratio = 123,450 / 111,110 = 1.11 (only ~11% extra time, while memory drops from 100,000 nodes to just 50 nodes!).'
          ],
          answer: 'IDDFS incurs only ~11% extra node expansions while reducing RAM from O(b^d) to O(b*d).'
        },
        applications: [
          'Large state-space puzzle solvers (15-puzzle) and deep protocol state-space verification.'
        ],
        examTips: [
          'Include the 4-criterion comparison table (Completeness | Optimality | Time | Space) for BFS, UCS, DFS, DLS, IDDFS, and Bidirectional Search.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec515a-m2-d1',
        topicId: 'bec515a-m2-t2',
        title: 'Uninformed Search Order: BFS (FIFO) vs. DFS (LIFO) vs. IDDFS',
        type: 'Flowchart & Tree',
        caption: 'Level-by-level FIFO expansion (BFS), deepest-branch LIFO traversal (DFS), and iterative depth-limit rings of IDDFS.',
        labels: ['Root (Depth 0)', 'BFS Level 1..d', 'DFS Branch First', 'IDDFS l=0,1,2', 'O(bd) Memory'],
        kind: 'svg',
        diagramKey: 'bec515a-uninformed-search',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515A Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515a-m2-f1',
        name: 'BFS & IDDFS Asymptotic Complexities',
        latex: '\\text{BFS}:\\; O(b^d)\\;\\text{time},\\; O(b^d)\\;\\text{space} \\qquad \\text{IDDFS}:\\; O(b^d)\\;\\text{time},\\; O(bd)\\;\\text{space}',
        plainText: 'BFS: Time O(b^d), Space O(b^d); IDDFS: Time O(b^d), Space O(b*d)',
        variables: [
          { symbol: 'b', meaning: 'Maximum branching factor' },
          { symbol: 'd', meaning: 'Depth of shallowest goal node' }
        ],
        explanation: 'Because most nodes in an exponential tree lie on the bottom level, IDDFS matches BFS asymptotic time while avoiding memory exhaustion.',
        application: 'Choosing the default uninformed search for large branching factor graphs.'
      }
    ],
    importantPoints: [
      'Memory exhaustion—not CPU time—is the primary bottleneck of Breadth-First Search.',
      'Uniform-Cost Search performs the Goal Test when a node is POPPED for expansion, NOT when first generated (since a shorter path may still enter the priority queue).',
      'IDDFS is the preferred uninformed search method when search space is large and solution depth is unknown.'
    ],
    examQuestions: [
      {
        id: 'bec515a-m2-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Why does Uniform-Cost Search apply the goal test upon popping a node from the frontier rather than upon generation?',
        answerOutline: ['Because the first generated path to a goal might have higher cost g(n) than a cheaper multi-hop path still sitting in the priority queue.']
      },
      {
        id: 'bec515a-m2-q2',
        marks: 5,
        type: 'Numerical',
        question: 'Formulate the 8-Puzzle and Vacuum World as formal 5-component search problems.',
        answerOutline: ['Define States, Initial State, Actions, Transition Model Result(s,a), Goal Test, and Path Cost.']
      },
      {
        id: 'bec515a-m2-q3',
        marks: 10,
        type: 'Long Essay',
        question: 'Explain BFS, Uniform-Cost Search, DFS, and Iterative Deepening DFS (IDDFS) and compare their Completeness, Optimality, Time, and Space complexities.',
        answerOutline: ['Include search traces, queue/stack structures, complexity table, and why IDDFS wastes very little time.' ]
      }
    ],
    mcqs: [
      {
        id: 'bec515a-m2-mcq1',
        question: 'Which uninformed search algorithm is both Optimal (for unit step costs) AND uses only O(bd) linear space?',
        options: ['Breadth-First Search', 'Depth-First Search', 'Iterative Deepening DFS', 'Uniform-Cost Search'],
        correctIndex: 2,
        explanation: 'IDDFS combines BFS optimality (unit cost) with DFS linear memory O(b*d).'
      },
      {
        id: 'bec515a-m2-mcq2',
        question: 'Uniform-Cost Search (UCS) prioritizes nodes in the frontier based on:',
        options: ['LIFO stack order', 'FIFO queue order', 'Lowest cumulative path cost g(n)', 'Heuristic estimate h(n)'],
        correctIndex: 2,
        explanation: 'UCS is essentially Dijkstra’s algorithm expanding nodes in increasing order of cumulative path cost g(n).'
      },
      {
        id: 'bec515a-m2-mcq3',
        question: 'Depth-First Search can fail to be Complete when the state space contains:',
        options: ['Dead ends only', 'Cycles or infinite paths without explored-set tracking', 'Unit step costs', 'Multiple goal nodes'],
        correctIndex: 1,
        explanation: 'Unchecked DFS can get trapped indefinitely down an infinite path or cycle.'
      },
      {
        id: 'bec515a-m2-mcq4',
        question: 'For a search graph with b = 4 and goal depth d = 3, DFS maximum stack size is proportional to:',
        options: ['b^d = 64', 'b * m', 'd^2', '4^m'],
        correctIndex: 1,
        explanation: 'DFS only stores the current path and unexplored siblings along depth m: O(b*m).'
      }
    ],
    resources: [
      {
        id: 'bec515a-m2-r1',
        title: 'VTUGO BEC515A Page (Intelligent Systems & ML)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m2-r2',
        title: 'BEC515A Complete Module 1–5 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct full-subject PDF download linked from VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m2-r3',
        title: 'Printable Module 2 Uninformed Search Handout',
        kind: 'Authorized PDF',
        description: 'Problem formulation, BFS/UCS/DFS/IDDFS complexity table.',
        url: '/api/subjects/BEC515A/modules/2/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC515A-M3',
    subjectCode: 'BEC515A',
    moduleNumber: 3,
    unitLabel: 'Module',
    title: 'Informed Search Strategies (A*) & Logical Agents (Propositional Logic)',
    introduction:
      'Module 3 covers Informed (Heuristic) Search—Greedy Best-First Search, A* Search, Admissible & Consistent Heuristics (Manhattan distance, straight-line distance)—followed by Knowledge-Based Logical Agents: Wumpus World, Propositional Logic syntax/semantics, Equivalence/Inference Rules (Modus Ponens, Resolution), and Forward/Backward Chaining.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515A)',
    topics: [
      {
        id: 'bec515a-m3-t1',
        number: '3.1',
        title: 'Informed Search Strategies: Heuristic Functions, Greedy Best-First & A* Search',
        summary: 'Evaluation f(n) = g(n) + h(n), Greedy vs. A*, admissibility h(n) <= h*(n), consistency (triangle inequality), and heuristic dominance.',
        explanation: [
          'Informed search exploits a problem-specific Heuristic Function h(n): estimated cost of the cheapest path from state n to a goal. Greedy Best-First Search minimizes f(n) = h(n) alone—fast, but incomplete in loops and NOT optimal.',
          'A* Search combines backward path cost g(n) and forward heuristic estimate h(n): f(n) = g(n) + h(n) = estimated total cost of the cheapest solution through node n.',
          'A* guarantees optimality on Tree Search if h(n) is Admissible (never overestimates true remaining cost h*(n): 0 <= h(n) <= h*(n)), and on Graph Search if h(n) is Consistent / Monotonic: h(n) <= c(n, a, n\') + h(n\'). For the 8-puzzle, h1 (misplaced tiles) and h2 (Manhattan distance) are both admissible, and h2 dominates h1 (h2 >= h1), expanding strictly fewer nodes!'
        ],
        definitions: [
          { term: 'Admissible Heuristic', definition: 'Optimistic heuristic h(n) satisfying 0 <= h(n) <= h*(n) for every node n, never overestimating true cost to goal.' },
          { term: 'Consistent (Monotonic) Heuristic', definition: 'Heuristic obeying triangle inequality h(n) <= c(n,a,n\') + h(n\'), ensuring f(n) never decreases along any path.' }
        ],
        terminology: ['Heuristic h(n)', 'Greedy Best-First', 'A* Search (g+h)', 'Admissibility', 'Consistency', 'Manhattan Distance'],
        workedExample: {
          problem: 'In an 8-puzzle state, tile 1 belongs at (0,1) but sits at (1,2), and tile 2 belongs at (0,2) but sits at (2,0). All other tiles are in place. Compare h1 (misplaced) vs. h2 (Manhattan).',
          solutionSteps: [
            '1. Misplaced tiles h1 = 2 (tiles 1 and 2 are out of place).',
            '2. Manhattan distance for tile 1: |1-0| + |2-1| = 2 moves.',
            '3. Manhattan distance for tile 2: |2-0| + |0-2| = 4 moves.',
            '4. Total h2 = 2 + 4 = 6 moves (>= h1 = 2, hence h2 dominates h1).'
          ],
          answer: 'h1 = 2, h2 = 6 (both admissible; h2 provides tighter lower bound).'
        },
        applications: [
          'Autonomous drone waypoint planning, robot SLAM pathfinding, and PCB trace routing.'
        ],
        examTips: [
          'Prove why an admissible heuristic ensures A* optimality: before A* pops a suboptimal goal G2 (f(G2)=C2 > C*), any node n on the optimal path satisfies f(n) = g(n)+h(n) <= C* < C2.'
        ]
      },
      {
        id: 'bec515a-m3-t2',
        number: '3.2',
        title: 'Logical Agents, Wumpus World, Propositional Logic & Inference',
        summary: 'Knowledge Base (KB), TELL/ASK loop, Entailment (|=), Truth Tables, Resolution Refutation, and Horn Clauses.',
        explanation: [
          'A Knowledge-Based Agent maintains a Knowledge Base (KB) of formal sentences and uses TELL (add percepts) and ASK (infer rational actions). In the classic Wumpus World (4x4 grid with Pits->Breeze, Wumpus->Stench, Gold->Glitter), logical inference deduces safe adjacent squares without stepping blindly into hazards.',
          'Propositional Logic represents atomic propositions connected via NOT (~), AND (&), OR (|), Implication (=>), and Biconditional (<=>). Knowledge Base KB entails query alpha (KB |= alpha) iff alpha is true in every model where KB is true.',
          'Inference algorithms are Sound (derive only entailed conclusions) and Complete (can derive every entailed sentence). Key methods include Model Checking (truth tables), Resolution Refutation (convert KB & ~alpha to Conjunctive Normal Form CNF and derive empty clause []), and O(n) Forward/Backward Chaining over Horn Clauses.'
        ],
        definitions: [
          { term: 'Entailment (KB |= alpha)', definition: 'Semantic relationship meaning in every truth assignment (world model) where KB is true, sentence alpha is also true.' },
          { term: 'Resolution Rule', definition: 'Sound and refutation-complete inference rule combining (A | B) and (~B | C) to deduce resolvent (A | C).' }
        ],
        terminology: ['Knowledge Base (KB)', 'Wumpus World', 'Entailment vs. Inference', 'Modus Ponens', 'CNF Resolution', 'Horn Clauses'],
        applications: [
          'Automated circuit equivalence verification (SAT solvers) and deterministic robotic safety interlocks.'
        ],
        examTips: [
          'Remember: P => Q is logically equivalent to ~P | Q (critical first step when converting rules to CNF for Resolution proofs!).'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec515a-m3-d1',
        topicId: 'bec515a-m3-t1',
        title: 'A* Search Contours (f = g + h) & Wumpus World Logical Inference',
        type: 'Flowchart & Tree',
        caption: 'Left: A* heuristic-guided expansion expanding f-cost contours toward Goal. Right: 4x4 Wumpus World Breeze/Stench logical deduction.',
        labels: ['Start S', 'f(n) = g(n) + h(n)', 'Goal G', 'Breeze -> Pit', 'Stench -> Wumpus', 'Safe Move'],
        kind: 'svg',
        diagramKey: 'bec515a-astar-logic',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515A Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515a-m3-f1',
        name: 'A* Evaluation & Consistency Condition',
        latex: 'f(n) = g(n) + h(n), \\qquad h(n) \\le c(n, a, n\') + h(n\')',
        plainText: 'f(n) = g(n) + h(n); Consistency: h(n) <= c(n,a,n\') + h(n\')',
        variables: [
          { symbol: 'g(n)', meaning: 'Exact accumulated cost from start to node n' },
          { symbol: 'h(n)', meaning: 'Estimated remaining cost from n to goal' }
        ],
        explanation: 'Every consistent heuristic is automatically admissible and keeps f(n) non-decreasing along any path.',
        application: 'Optimal pathfinding in weighted navigation graphs.'
      },
      {
        id: 'bec515a-m3-f2',
        name: 'Propositional Resolution Inference Rule',
        latex: '\\frac{l_1 \\lor \\dots \\lor l_k \\lor m, \\quad \\neg m \\lor n_1 \\lor \\dots \\lor n_j}{l_1 \\lor \\dots \\lor l_k \\lor n_1 \\lor \\dots \\lor n_j}',
        plainText: '(A v m) AND (~m v B) |- (A v B)',
        variables: [{ symbol: 'm, \\neg m', meaning: 'Complementary literals cancelled during CNF resolution' }],
        explanation: 'Refutation-complete inference over Conjunctive Normal Form clauses.',
        application: 'Automated SAT theorem proving.'
      }
    ],
    importantPoints: [
      'Greedy Best-First Search is NOT optimal; A* is optimal with an admissible (tree) / consistent (graph) heuristic.',
      'Consistency is strictly stronger than Admissibility.',
      'Forward Chaining runs in linear O(n) time on propositional Definite/Horn clauses.'
    ],
    examQuestions: [
      {
        id: 'bec515a-m3-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'Define an Admissible Heuristic and give one example for the 8-puzzle problem.',
        answerOutline: ['A heuristic h(n) that never overestimates true cost h*(n) to goal.', 'Example: h1 (number of misplaced tiles) or h2 (Manhattan distance).']
      },
      {
        id: 'bec515a-m3-q2',
        marks: 5,
        type: 'Numerical',
        question: 'Using Resolution Refutation, prove that KB = {P => Q, Q => R, P} entails R.',
        answerOutline: ['Convert to CNF: (~P|Q), (~Q|R), (P), and negated goal (~R). Resolve (~Q|R) & (~R)->(~Q), then (~P|Q) & (~Q)->(~P), then (P) & (~P)->[].']
      },
      {
        id: 'bec515a-m3-q3',
        marks: 10,
        type: 'Long Essay',
        question: 'Explain A* search algorithm, prove its optimality with admissible/consistent heuristics, and illustrate Logical Agent inference in the Wumpus World.',
        answerOutline: ['A* pseudocode/trace + admissibility optimality proof + Wumpus World Breeze/Pit propositional rules.']
      }
    ],
    mcqs: [
      {
        id: 'bec515a-m3-mcq1',
        question: 'In A* Search, when heuristic h(n) = 0 for all nodes, A* reduces identically to:',
        options: ['Depth-First Search', 'Uniform-Cost Search', 'Greedy Best-First Search', 'Hill Climbing'],
        correctIndex: 1,
        explanation: 'When h(n)=0, f(n) = g(n), which is exact Uniform-Cost Search.'
      },
      {
        id: 'bec515a-m3-mcq2',
        question: 'Which condition guarantees A* optimality even under Graph Search (with an explored set)?',
        options: ['Admissibility only', 'Consistency (Monotonicity)', 'Greedy evaluation f(n)=h(n)', 'Infinite branching factor'],
        correctIndex: 1,
        explanation: 'Consistency ensures the first time A* pops any node from the frontier, its shortest g(n) path has already been found.'
      },
      {
        id: 'bec515a-m3-mcq3',
        question: 'The propositional implication P => Q is logically equivalent to which CNF clause?',
        options: ['P AND ~Q', '~P OR Q', 'P OR Q', '~P AND Q'],
        correctIndex: 1,
        explanation: 'Material implication P => Q is equivalent to ~P | Q.'
      },
      {
        id: 'bec515a-m3-mcq4',
        question: 'In the Wumpus World, a square adjacent to a Pit always emits a percept of:',
        options: ['Stench', 'Breeze', 'Glitter', 'Scream'],
        correctIndex: 1,
        explanation: 'Pits generate a Breeze in orthogonal adjacent squares; the Wumpus generates a Stench.'
      }
    ],
    resources: [
      {
        id: 'bec515a-m3-r1',
        title: 'VTUGO BEC515A Page (Intelligent Systems & ML)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m3-r2',
        title: 'BEC515A Complete Module 1–5 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct full-subject PDF download linked from VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m3-r3',
        title: 'Printable Module 3 A* & Logical Agents Handout',
        kind: 'Authorized PDF',
        description: 'A* search, heuristics, Wumpus World, and CNF resolution notes.',
        url: '/api/subjects/BEC515A/modules/3/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC515A-M4',
    subjectCode: 'BEC515A',
    moduleNumber: 4,
    unitLabel: 'Module',
    title: 'Introduction to Machine Learning & Concept Learning (Find-S & Candidate Elimination)',
    introduction:
      'Module 4 bridges AI and Machine Learning (Aurélien Géron & Tom Mitchell): What is Machine Learning? Why use ML? Types of ML Systems (Supervised/Unsupervised/Semisupervised/RL, Batch vs. Online, Instance- vs. Model-based), Main Challenges of ML, Well-Posed Learning Systems, and Concept Learning via Find-S, Version Spaces, Candidate Elimination, and Inductive Bias.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515A)',
    topics: [
      {
        id: 'bec515a-m4-t1',
        number: '4.1',
        title: 'Introduction to Machine Learning Landscape & Main Challenges',
        summary: 'ML definition, Batch vs. Online learning, Instance-based vs. Model-based generalization, and data/algorithm pitfalls.',
        explanation: [
          'Machine Learning programs computers to learn from data rather than hard-coded rules. Why use ML? It excels where traditional rules become brittle/unmaintainable (spam filters), adapts to fluctuating environments, and uncovers hidden patterns via data mining.',
          'ML systems classify along three axes: (1) Supervision (Supervised, Unsupervised, Semisupervised, Reinforcement), (2) Incremental learning (Batch/offline vs. Online/incremental out-of-core), and (3) Generalization style (Instance-based k-NN similarity vs. Model-based parameterized prediction).',
          'Main challenges fall into Data Challenges (insufficient quantity, non-representative sampling bias, poor quality outliers/missing values, irrelevant features) and Algorithm Challenges (Overfitting training noise vs. Underfitting simple models).'
        ],
        definitions: [
          { term: 'Instance-Based vs. Model-Based Learning', definition: 'Instance-based systems memorize examples and compare new queries via similarity (e.g., k-NN); Model-based systems fit parameters from training data to make predictions.' },
          { term: 'Sampling Bias', definition: 'Error caused when training data fails to represent the true deployment population.' }
        ],
        terminology: ['Online vs. Batch Learning', 'Instance vs. Model-Based', 'Overfitting & Underfitting', 'Feature Engineering', 'Data Leakage'],
        applications: [
          'Real-time spam filtering (Online ML), predictive wafer yield monitoring, and RF spectrum anomaly detection.'
        ],
        examTips: [
          'Structure "Main Challenges of ML" clearly under two headings: Bad Data (5 points) and Bad Algorithm (Overfitting/Underfitting).'
        ]
      },
      {
        id: 'bec515a-m4-t2',
        number: '4.2',
        title: 'Concept Learning: Find-S, Version Spaces & Candidate Elimination Algorithm',
        summary: 'Well-posed learning (T,P,E), General-to-Specific ordering, Find-S maximally specific hypothesis, S & G boundaries, and Inductive Bias.',
        explanation: [
          'Concept Learning infers a Boolean-valued function from positive and negative training examples over a hypothesis space H (conjunctions of attribute constraints: exact value, "?" don’t-care, or "phi" empty/reject). Hypotheses follow a General-to-Specific partial ordering.',
          'The Find-S algorithm initializes h to the most specific hypothesis <phi, phi, ..., phi>, ignores negative examples completely, and generalizes h minimally on each positive example. However, Find-S cannot tell whether the target concept is uniquely learned or detect noisy negative contradictions.',
          'The Candidate Elimination Algorithm maintains the complete Version Space (all hypotheses consistent with training data D) via two boundary sets: Specific boundary S and General boundary G. Positive examples generalize S minimally and prune inconsistent G; negative examples specialize G minimally and prune inconsistent S. Without Inductive Bias (restricting H), a learner cannot generalize to unseen instances!'
        ],
        definitions: [
          { term: 'Version Space (VS_{H,D})', definition: 'Subset of all hypotheses in H that are consistent with every observed training example in D, bounded by Specific S and General G sets.' },
          { term: 'Inductive Bias', definition: 'Set of assumptions (e.g., assuming target concept lies in conjunctive H) enabling a learner to classify unseen instances beyond training data.' }
        ],
        terminology: ['More-General-Than', 'Find-S Algorithm', 'Specific Boundary (S)', 'General Boundary (G)', 'Candidate Elimination', 'Inductive Bias'],
        workedExample: {
          problem: 'Apply Find-S to EnjoySport training examples: (1) <Sunny, Warm, Normal, Strong, Warm, Same> = Yes; (2) <Sunny, Warm, High, Strong, Warm, Same> = Yes; (3) <Rainy, Cold, High, Strong, Warm, Change> = No.',
          solutionSteps: [
            '1. Initialize h0 = <phi, phi, phi, phi, phi, phi>.',
            '2. Example 1 (+): h1 = <Sunny, Warm, Normal, Strong, Warm, Same>.',
            '3. Example 2 (+): 3rd attribute Normal != High -> generalize to "?": h2 = <Sunny, Warm, ?, Strong, Warm, Same>.',
            '4. Example 3 (-): Ignored by Find-S! Final h = <Sunny, Warm, ?, Strong, Warm, Same>.'
          ],
          answer: 'h = <Sunny, Warm, ?, Strong, Warm, Same>.'
        },
        applications: [
          'Rule induction and interpretable fault-diagnosis decision rules.'
        ],
        examTips: [
          'Always trace Candidate Elimination carefully for ALL rows showing BOTH S_i and G_i sets—especially verifying every hypothesis in G remains more general than some hypothesis in S!'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec515a-m4-d1',
        topicId: 'bec515a-m4-t2',
        title: 'Version Space General-to-Specific Lattice (S & G Boundaries)',
        type: 'Flowchart & Tree',
        caption: 'Candidate Elimination Version Space sandwiched between Maximally General boundary G and Maximally Specific boundary S.',
        labels: ['Most General <?, ?, ?>', 'G Boundary', 'Version Space VS', 'S Boundary', 'Most Specific <phi, phi>'],
        kind: 'svg',
        diagramKey: 'bec515a-candidate-elim',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515A Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515a-m4-f1',
        name: 'EnjoySport Instance & Hypothesis Space Cardinality',
        latex: '|X| = 3 \\cdot 2^5 = 96, \\quad |H_{\\text{syntactic}}| = 5 \\cdot 4^5 + 1 = 5121, \\quad |H_{\\text{semantic}}| = 1 + 4 \\cdot 3^5 = 973',
        plainText: '|X| = 96 instances; |H_semantic| = 973 distinct hypotheses',
        variables: [
          { symbol: 'X', meaning: 'Total attribute combinations' },
          { symbol: 'H', meaning: 'Syntactic vs. semantically distinct hypotheses (all phi collapse to 1)' }
        ],
        explanation: 'Illustrates why restricting H provides the inductive bias making concept learning tractable.',
        application: 'Analyzing hypothesis space complexity.'
      }
    ],
    importantPoints: [
      'Find-S ignores negative examples completely; Candidate Elimination uses BOTH positive and negative examples to narrow S and G.',
      'An unbiased learner whose H equals the full power set 2^X can never generalize to unseen test examples!',
      'Testing/validation errors must be kept isolated from training (data leakage prevention).'
    ],
    examQuestions: [
      {
        id: 'bec515a-m4-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'State two limitations of the Find-S Concept Learning algorithm.',
        answerOutline: ['Cannot tell if Find-S converged to the unique consistent hypothesis; ignores negative examples so it fails silently on noisy contradictory labels.']
      },
      {
        id: 'bec515a-m4-q2',
        marks: 5,
        type: 'Short Answer',
        question: 'Compare Instance-Based vs. Model-Based Learning and Batch vs. Online Learning with examples.',
        answerOutline: ['k-NN vs. Linear Regression; offline full-dataset training vs. streaming incremental updates.']
      },
      {
        id: 'bec515a-m4-q3',
        marks: 10,
        type: 'Numerical',
        question: 'Trace the Candidate Elimination Algorithm step-by-step on the 4-row EnjoySport dataset to find the final Version Space boundaries S4 and G4.',
        answerOutline: ['Start S0=<phi..>, G0=<?..>.', 'Update S & G on row 1(+), row 2(+), row 3(-), row 4(+). Show S4=<Sunny,Warm,?,Strong,?,?> and G4={<Sunny,?,?,?,?,?>, <?,Warm,?,?,?,?>}.']
      }
    ],
    mcqs: [
      {
        id: 'bec515a-m4-mcq1',
        question: 'In Concept Learning, how does the Find-S algorithm process negative training examples?',
        options: ['Specializes h minimally', 'Ignores them completely', 'Deletes all hypotheses', 'Converts them to "?"'],
        correctIndex: 1,
        explanation: 'Find-S assumes a noise-free consistent hypothesis exists in H and only generalizes on positive examples.'
      },
      {
        id: 'bec515a-m4-mcq2',
        question: 'In Candidate Elimination, when a NEGATIVE training example arrives, the algorithm:',
        options: ['Generalizes S', 'Minimally specializes G and removes inconsistent members of S', 'Initializes S to <?>', 'Stops immediately'],
        correctIndex: 1,
        explanation: 'Negative examples rule out overly general hypotheses in G, requiring minimal specialization of G.'
      },
      {
        id: 'bec515a-m4-mcq3',
        question: 'A learner with ZERO Inductive Bias can classify an unseen test instance only by:',
        options: ['Exact match in training data (zero generalization)', 'Maximum-margin hyperplane', 'Find-S', 'Cross-validation'],
        correctIndex: 0,
        explanation: 'Without inductive bias restricting H, unseen instances match equally many positive and negative hypotheses.'
      },
      {
        id: 'bec515a-m4-mcq4',
        question: 'k-Nearest Neighbors (k-NN) is a classic example of:',
        options: ['Model-based learning', 'Instance-based learning', 'Reinforcement learning', 'Unsupervised clustering'],
        correctIndex: 1,
        explanation: 'k-NN stores training instances directly and compares new samples by similarity distance.'
      }
    ],
    resources: [
      {
        id: 'bec515a-m4-r1',
        title: 'VTUGO BEC515A Page (Intelligent Systems & ML)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m4-r2',
        title: 'BEC515A Complete Module 1–5 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct full-subject PDF download linked from VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m4-r3',
        title: 'Printable Module 4 Concept Learning Handout',
        kind: 'Authorized PDF',
        description: 'ML landscape, Find-S, Version Spaces & Candidate Elimination.',
        url: '/api/subjects/BEC515A/modules/4/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  },
  {
    id: 'BEC515A-M5',
    subjectCode: 'BEC515A',
    moduleNumber: 5,
    unitLabel: 'Module',
    title: 'End-to-End Machine Learning Project & Classification (MNIST, ROC & Multiclass)',
    introduction:
      'Module 5 covers the complete End-to-End ML Engineering Workflow (Frame the problem, Stratified test split, EDA visualization, Data cleaning/Imputation/Pipelines, Model selection, Cross-Validation & GridSearch fine-tuning) and Classification Systems (MNIST benchmark, Binary Classifier, Confusion Matrix, Precision-Recall Trade-off, ROC-AUC, Multiclass OvO/OvR, Error Analysis, Multi-Label & Multi-Output Classification).',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
    sourcePdfUrl: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
    sourceAttribution: 'Reference Portal · vtugo.in (2022 Scheme BEC515A)',
    topics: [
      {
        id: 'bec515a-m5-t1',
        number: '5.1',
        title: 'End-to-End Machine Learning Project Pipeline',
        summary: '8-stage ML workflow: Big picture (RMSE/MAE), Stratified sampling, Data transformation pipelines, CV & Grid Search.',
        explanation: [
          'An End-to-End ML Project follows eight disciplined steps: (1) Frame the problem & pick performance measure (RMSE penalizes large errors more heavily than MAE), (2) Fetch data & immediately create an untouched Test Set using Stratified Sampling so class/income distributions stay representative (preventing snooping bias).',
          '(3) Explore & visualize correlations on training data only, (4) Prepare data via reproducible Scikit-Learn Pipelines: SimpleImputer (median/mode for missing attributes), OneHotEncoder for categorical text, Min-Max / StandardScaler feature scaling, and custom transformers.',
          '(5) Shortlist promising models using k-Fold Cross-Validation, (6) Fine-tune hyperparameters via GridSearchCV or RandomizedSearchCV, (7) Evaluate once on the untouched Test Set, and (8) Deploy, monitor drift, and automate retraining.'
        ],
        definitions: [
          { term: 'Stratified Sampling', definition: 'Splitting dataset into homogeneous strata (subgroups) and sampling proportional counts from each to eliminate skew in test evaluation.' },
          { term: 'Data Snooping Bias', definition: 'Unintentionally leaking test-set patterns into feature engineering or model selection, causing overly optimistic test estimates.' }
        ],
        terminology: ['RMSE vs. MAE', 'Stratified Split', 'Pipeline / ColumnTransformer', 'One-Hot Encoding', 'GridSearchCV'],
        applications: [
          'Production housing price valuation, automated IC wafer yield forecasting, and predictive telecom traffic models.'
        ],
        examTips: [
          'Explain why One-Hot Encoding is preferred over Ordinal Encoding for nominal categories (no artificial numeric distance between categories).'
        ]
      },
      {
        id: 'bec515a-m5-t2',
        number: '5.2',
        title: 'Classification: MNIST, Performance Measures (Precision/Recall/ROC) & Multiclass',
        summary: 'Binary SGDClassifier, Confusion Matrix, Precision-Recall threshold trade-off, ROC-AUC curve, OvR vs. OvO, Multi-label & Multi-output.',
        explanation: [
          'Using the 70,000-image MNIST handwritten digits dataset (28x28 = 784 pixel features), accuracy alone can mislead on skewed classes (a dumb "not-5" classifier gets 90% accuracy!). Instead, build a Confusion Matrix (TN, FP, FN, TP) and compute Precision = TP/(TP+FP) and Recall = TP/(TP+FN). Raising the decision threshold boosts Precision at the expense of Recall.',
          'The ROC Curve plots True Positive Rate (Recall) against False Positive Rate (FPR = 1 - Specificity) across thresholds; a random classifier scores AUC = 0.5 while an ideal classifier scores AUC = 1.0 (use PR curves when positives are rare!).',
          'Multiclass classification extends binary learners via One-versus-Rest (OvR: K classifiers, fast) or One-versus-One (OvO: K(K-1)/2 pairwise classifiers, great for SVMs). Multi-label assigns multiple binary tags per instance (e.g., [is_odd, is_>=7]), while Multi-output predicts a vector of multi-valued labels (e.g., image denoising pixel grid).'
        ],
        definitions: [
          { term: 'ROC Curve & AUC', definition: 'Receiver Operating Characteristic curve plotting TPR (Recall) vs. FPR across all decision thresholds; Area Under Curve (AUC) summarizes separability.' },
          { term: 'OvR vs. OvO Multiclass', definition: 'OvR trains K one-vs-all binary classifiers; OvO trains K(K-1)/2 pairwise binary classifiers.' }
        ],
        terminology: ['MNIST (784 Features)', 'Confusion Matrix', 'Precision-Recall Trade-off', 'ROC-AUC', 'OvO / OvR', 'Multi-label vs. Multi-output'],
        workedExample: {
          problem: 'A Confusion Matrix for a "5-detector" on 60,000 MNIST digits reports TN=53,892, FP=687, FN=1,891, TP=3,530. Calculate Precision, Recall, and F1-score.',
          solutionSteps: [
            '1. Precision = 3,530 / (3,530 + 687) = 3,530 / 4,217 = 0.8371 (83.7%).',
            '2. Recall = 3,530 / (3,530 + 1,891) = 3,530 / 5,421 = 0.6512 (65.1%).',
            '3. F1 = 2 * (0.8371 * 0.6512) / (0.8371 + 0.6512) = 0.7325.'
          ],
          answer: 'Precision = 83.7%, Recall = 65.1%, F1-score = 0.733.'
        },
        applications: [
          'OCR digit recognition, multi-label medical diagnostics, and image denoising autoencoders.'
        ],
        examTips: [
          'State the rule of thumb: prefer PR curve when positive class is rare or False Positives matter more than False Negatives; otherwise use ROC-AUC.'
        ]
      }
    ],
    diagrams: [
      {
        id: 'bec515a-m5-d1',
        topicId: 'bec515a-m5-t2',
        title: 'End-to-End ML Pipeline, Confusion Matrix & ROC-AUC Classification Curve',
        type: 'Mathematical Plot',
        caption: 'Stratified Data Pipeline feeding Classifier evaluation via 2x2 Confusion Matrix and ROC True-Positive vs. False-Positive curves.',
        labels: ['Stratified Split', 'Pipeline + CV', 'Confusion Matrix', 'TPR (Recall)', 'FPR', 'ROC AUC'],
        kind: 'svg',
        diagramKey: 'bec515a-mnist-pipeline',
        attribution: 'Original Educational Diagram · VTU ECE HUB (BEC515A Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'bec515a-m5-f1',
        name: 'Precision, Recall & Harmonic F1-Score',
        latex: '\\text{Precision} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}}, \\quad \\text{Recall} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}, \\quad F_1 = \\frac{2 \\cdot \\text{Prec} \\cdot \\text{Rec}}{\\text{Prec} + \\text{Rec}}',
        plainText: 'Precision = TP/(TP+FP); Recall = TP/(TP+FN); F1 = 2*P*R/(P+R)',
        variables: [
          { symbol: '\\text{TP}, \\text{FP}, \\text{FN}', meaning: 'True Positive, False Positive, and False Negative counts' }
        ],
        explanation: 'Core threshold-sensitive classification metrics capturing false-alarm vs. missed-detection trade-offs.',
        application: 'Evaluating imbalanced binary & multiclass classifiers.'
      },
      {
        id: 'bec515a-m5-f2',
        name: 'One-vs-One (OvO) Pairwise Classifiers',
        latex: 'N_{\\text{OvO}} = \\frac{K(K - 1)}{2}',
        plainText: 'N_OvO = K * (K - 1) / 2',
        variables: [{ symbol: 'K', meaning: 'Number of distinct target classes (e.g., 10 for MNIST -> 45 classifiers)' }],
        explanation: 'Trains many small binary classifiers on balanced subsets, ideal for kernel SVMs.',
        application: 'Multiclass SVM digit classification.'
      }
    ],
    importantPoints: [
      'RMSE is preferred over MAE when large prediction errors are disproportionately undesirable.',
      'For 10-class MNIST, OvR trains 10 classifiers whereas OvO trains 45 pairwise classifiers.',
      'Multi-label outputs multiple binary flags per sample; Multi-output generalizes to multiple multi-class targets per sample.'
    ],
    examQuestions: [
      {
        id: 'bec515a-m5-q1',
        marks: 2,
        type: 'Short Answer',
        question: 'How many binary classifiers are trained for a 10-class problem under OvR vs. OvO strategies?',
        answerOutline: ['OvR: K = 10 classifiers. OvO: K(K-1)/2 = 10*9/2 = 45 classifiers.']
      },
      {
        id: 'bec515a-m5-q2',
        marks: 5,
        type: 'Short Answer',
        question: 'Explain the Precision-Recall trade-off and contrast PR curves with ROC curves.',
        answerOutline: ['Raising decision threshold raises Precision and lowers Recall; ROC plots TPR vs FPR while PR is preferred for imbalanced rare-positive datasets.']
      },
      {
        id: 'bec515a-m5-q3',
        marks: 10,
        type: 'Long Essay',
        question: 'Describe all steps of an End-to-End Machine Learning Project including stratified sampling, transformation pipelines, cross-validation, and fine-tuning.',
        answerOutline: ['8-step pipeline with RMSE formula, Imputer/OneHotEncoder/StandardScaler, k-fold CV, and GridSearchCV.']
      }
    ],
    mcqs: [
      {
        id: 'bec515a-m5-mcq1',
        question: 'To prevent class-distribution skew when holding out a test set, which splitting strategy is recommended?',
        options: ['First-20% slicing', 'Stratified sampling', 'Random shuffling without seed', 'Testing on training data'],
        correctIndex: 1,
        explanation: 'Stratified sampling preserves key category proportions in both train and test sets.'
      },
      {
        id: 'bec515a-m5-mcq2',
        question: 'How many binary classifiers does One-versus-One (OvO) train for K = 6 classes?',
        options: ['6', '12', '15', '36'],
        correctIndex: 2,
        explanation: '6 * (6 - 1) / 2 = 15 pairwise classifiers.'
      },
      {
        id: 'bec515a-m5-mcq3',
        question: 'A completely random binary classifier achieves an ROC Area Under Curve (AUC) of:',
        options: ['0.0', '0.5', '0.75', '1.0'],
        correctIndex: 1,
        explanation: 'Random guessing tracks the diagonal line TPR = FPR, giving AUC = 0.5.'
      },
      {
        id: 'bec515a-m5-mcq4',
        question: 'Predicting an entire 28x28 denoised grayscale pixel grid from a noisy MNIST image is an example of:',
        options: ['Binary classification', 'Multiclass classification', 'Multi-output classification', 'OvR regression'],
        correctIndex: 2,
        explanation: 'Each of the 784 outputs can take multiple intensity classes (0..255), forming Multi-output classification.'
      }
    ],
    resources: [
      {
        id: 'bec515a-m5-r1',
        title: 'VTUGO BEC515A Page (Intelligent Systems & ML)',
        kind: 'External Link',
        description: 'Official VTUGO 5th Sem ECE 2022 Scheme syllabus & notes portal.',
        url: 'https://vtugo.in/notes/ece/5th-sem/intelligent-systems-and-machine-learning-algorithms-bec515a',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m5-r2',
        title: 'BEC515A Complete Module 1–5 PDF (VTUGO Drive Link)',
        kind: 'Authorized PDF',
        description: 'Direct full-subject PDF download linked from VTUGO 2022 Scheme portal.',
        url: 'https://drive.google.com/uc?export=download&id=1eifeM60trm7V2LaI-cbVGbMi3nEph1fR',
        attribution: 'Reference Portal · vtugo.in'
      },
      {
        id: 'bec515a-m5-r3',
        title: 'Printable Module 5 ML Project & Classification Handout',
        kind: 'Authorized PDF',
        description: 'End-to-end ML pipeline, confusion matrix, ROC, and multiclass notes.',
        url: '/api/subjects/BEC515A/modules/5/handout',
        attribution: 'Original Compilation · VTU ECE HUB'
      }
    ]
  }
];
