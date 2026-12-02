import type { ModuleData } from '../types/curriculum.ts';

export const MODULES_LAB: ModuleData[] = [
  {
    id: 'BECL504-M1',
    subjectCode: 'BECL504',
    moduleNumber: 1,
    unitLabel: 'Experiment',
    title: 'Verification of Sampling Theorem & Pulse Amplitude Modulation (PAM)',
    introduction:
      'Experiment 1 verifies the Nyquist-Shannon Sampling Theorem experimentally in hardware and MATLAB/Scilab, observing natural and flat-top PAM waveforms, under-sampled aliasing distortion, and analog lowpass reconstruction.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'becl504-m1-t1',
        number: 'Exp 1.1',
        title: 'Apparatus, Procedure, Waveform Observation & Reconstruction',
        summary: 'Testing f_s < 2f_m (aliasing), f_s = 2f_m (Nyquist), and f_s > 2f_m (oversampling) on CRO/DSO.',
        explanation: [
          'Aim: To verify the Sampling Theorem for a sinusoidal message m(t) using natural and flat-top sampling and reconstruct the original signal via a 2nd/4th-order active lowpass filter.',
          'Procedure: (1) Set modulating sine wave f_m = 1 kHz, 2 V_pp. (2) Set clock pulse train f_s = 1.5 kHz (< 2f_m), 2 kHz (= 2f_m), and 8 kHz (> 2f_m). (3) Observe PAM output and reconstructed LPF waveform on the Digital Storage Oscilloscope (DSO).',
          'Observation: At f_s = 1.5 kHz, the reconstructed tone collapses to |1.5 - 1.0| = 500 Hz (aliasing). At f_s >= 8 kHz, clean 1 kHz sine recovery is achieved.'
        ],
        definitions: [
          { term: 'Aperture Effect', definition: 'High-frequency sinc(f*tau) spectral roll-off introduced by finite pulse-width tau in flat-top PAM, compensated by an inverse-sinc equalizer.' }
        ],
        terminology: ['Natural Sampling', 'Flat-Top PAM', 'Nyquist Criterion', 'Reconstruction LPF', 'Aperture Effect'],
        applications: ['Audio/sensor ADC front-end verification on DSO testbenches.'],
        examTips: ['In lab viva, always distinguish Natural Sampling (pulse tops follow m(t)) from Flat-Top Sample-and-Hold PAM (constant pulse top).']
      }
    ],
    diagrams: [
      {
        id: 'becl504-m1-d1',
        topicId: 'becl504-m1-t1',
        title: 'PAM Sampling & LPF Reconstruction Bench Setup & Waveforms',
        type: 'Waveform & Graph',
        caption: 'Message sine m(t), clock pulses c(t), flat-top PAM output, and reconstructed LPF waveform comparing f_s > 2f_m vs. aliasing.',
        labels: ['Message m(t)', 'Clock f_s', 'Flat-Top PAM', 'LPF Output', 'Aliased Tone'],
        kind: 'svg',
        diagramKey: 'becl504-sampling-pam',
        attribution: 'Original Lab Schematic · VTU ECE HUB (BECL504 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'becl504-m1-f1',
        name: 'Minimum Nyquist Sampling Frequency',
        latex: 'f_s \\ge 2 f_m, \\quad f_{\\text{alias}} = |f_m - k f_s|',
        plainText: 'f_s >= 2*f_m; f_alias = |f_m - k*f_s|',
        variables: [
          { symbol: 'f_m', meaning: 'Highest message frequency component' },
          { symbol: 'f_s', meaning: 'Sampling pulse rate' }
        ],
        explanation: 'Determines exact alias frequency observed on DSO FFT when undersampling.',
        application: 'Lab viva numerical checks.'
      }
    ],
    importantPoints: [
      'Flat-top PAM introduces aperture attenuation sinc(f*tau) absent in ideal impulse sampling.',
      'Practical audio systems sample at 2.2x to 4x f_max to relax analog LPF transition steepness.'
    ],
    examQuestions: [
      { id: 'becl504-m1-q1', marks: 2, type: 'Short Answer', question: 'Viva: What happens to the reconstructed waveform when f_s = 1.5 kHz for f_m = 1 kHz?', answerOutline: ['Severe aliasing produces a 500 Hz distorted output waveform.'] },
      { id: 'becl504-m1-q2', marks: 5, type: 'Diagram-Based', question: 'Sketch the circuit/block diagram and waveforms for Flat-Top PAM generation and demodulation.', answerOutline: ['Sample-and-Hold MOSFET switch + Hold Capacitor + Active Butterworth LPF.'] }
    ],
    mcqs: [
      { id: 'becl504-m1-mcq1', question: 'For f_m = 2 kHz, sampling at f_s = 3 kHz yields an aliased frequency of:', options: ['0.5 kHz', '1 kHz', '2 kHz', '5 kHz'], correctIndex: 1, explanation: '|2 kHz - 3 kHz| = 1 kHz.' },
      { id: 'becl504-m1-mcq2', question: 'Flat-top PAM is typically generated in hardware using a:', options: ['Schmitt trigger', 'Sample-and-Hold circuit', 'VCO', 'PLL'], correctIndex: 1, explanation: 'Sample-and-Hold holds capacitor voltage flat during pulse duration tau.' },
      { id: 'becl504-m1-mcq3', question: 'Which filter reconstructs the analog message from PAM samples?', options: ['Highpass filter', 'Lowpass filter with cutoff f_m', 'Notch filter', 'All-pass filter'], correctIndex: 1, explanation: 'LPF passes baseband [-f_m, f_m] and rejects replicas at multiples of f_s.' },
      { id: 'becl504-m1-mcq4', question: 'Guard band between f_m and f_s - f_m widens when:', options: ['f_s decreases', 'f_s increases above 2f_m', 'Pulse width increases', 'Amplitude drops'], correctIndex: 1, explanation: 'Oversampling separates spectral copies, simplifying LPF design.' }
    ],
    resources: [
      { id: 'becl504-m1-r1', title: 'VTUGO 5th Sem ECE Lab Reference (BECL504)', kind: 'External Link', description: 'External VTU ECE lab resource portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'becl504-m1-r2', title: 'Printable Experiment 1 Lab Sheet', kind: 'Authorized PDF', description: 'Aim, procedure, waveforms, and viva prep.', url: '/api/subjects/BECL504/modules/1/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BECL504-M2',
    subjectCode: 'BECL504',
    moduleNumber: 2,
    unitLabel: 'Experiment',
    title: 'Time Division Multiplexing (TDM) & Demultiplexing of Bandlimited Signals',
    introduction:
      'Experiment 2 demonstrates multichannel Time Division Multiplexing (TDM) of two or more analog signals over a single shared line using synchronized commutator/decommutator switches and frame sync markers.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'becl504-m2-t1',
        number: 'Exp 2.1',
        title: 'TDM Commutator, Synchronization & Crosstalk Verification',
        summary: 'Interleaving Ch1 & Ch2 samples in non-overlapping time slots and synchronized demultiplexing.',
        explanation: [
          'Aim: To multiplex two independent analog signals (e.g., 500 Hz sine and 1 kHz triangle/sine) into a single TDM composite waveform and recover both cleanly without inter-channel crosstalk.',
          'Procedure: Connect Ch1 and Ch2 to the analog multiplexer (e.g., CD4051 / trainer kit commutator) driven by clock f_clk = 2 * f_s. Route composite TDM signal + sync clock to the demultiplexer and pass each separated channel through its reconstruction LPF.'
        ],
        definitions: [
          { term: 'Crosstalk', definition: 'Unwanted leakage of Channel 1 energy into Channel 2 caused by finite channel bandwidth (ISI) or clock timing skew.' }
        ],
        terminology: ['Commutator', 'Decommutator', 'Time Slot', 'Frame Sync', 'Guard Time'],
        applications: ['E1/T1 digital telephony multiplexing and multi-sensor ADC telemetry.'],
        examTips: ['Explain why TDM requires larger transmission bandwidth proportional to the number of multiplexed channels N.']
      }
    ],
    diagrams: [
      {
        id: 'becl504-m2-d1',
        topicId: 'becl504-m2-t1',
        title: '2-Channel TDM Multiplexer / Demultiplexer Timing Diagram',
        type: 'Waveform & Graph',
        caption: 'Channel 1 & 2 inputs interleaved into alternating time slots within TDM frame and recovered via synchronized LPFs.',
        labels: ['Ch1 m1(t)', 'Ch2 m2(t)', 'TDM Composite', 'Sync Clock', 'Recovered Ch1 & Ch2'],
        kind: 'svg',
        diagramKey: 'becl504-tdm-waveforms',
        attribution: 'Original Lab Schematic · VTU ECE HUB (BECL504 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'becl504-m2-f1',
        name: 'Composite TDM Sampling Rate & Bandwidth',
        latex: 'f_{\\text{TDM}} = N \\cdot f_s, \\quad B_{\\text{TDM}} \\ge \\frac{N f_s}{2}',
        plainText: 'f_TDM = N * f_s; B_TDM >= N*fs / 2',
        variables: [{ symbol: 'N', meaning: 'Number of multiplexed channels' }],
        explanation: 'Total frame pulse rate scales linearly with channel count N.',
        application: 'Sizing TDM transmission line bandwidth.'
      }
    ],
    importantPoints: [
      'Synchronization between transmitter commutator and receiver decommutator is mandatory to prevent channel swapping.',
      'TDM separates channels in TIME using the full channel bandwidth; FDM separates in FREQUENCY.'
    ],
    examQuestions: [
      { id: 'becl504-m2-q1', marks: 2, type: 'Short Answer', question: 'Viva: What happens if TX and RX clocks lose synchronization in TDM?', answerOutline: ['Channels swap slots or suffer severe inter-channel crosstalk.'] },
      { id: 'becl504-m2-q2', marks: 5, type: 'Diagram-Based', question: 'Draw the block diagram of a 4-channel TDM transmitter and receiver with waveforms.', answerOutline: ['4-to-1 Mux + Clock/Sync generator + 1-to-4 Demux + 4 LPFs.'] }
    ],
    mcqs: [
      { id: 'becl504-m2-mcq1', question: 'If 4 voice channels each sampled at 8 kHz are TDM multiplexed, total samples/sec on the line is:', options: ['8 ksps', '16 ksps', '32 ksps', '64 ksps'], correctIndex: 2, explanation: '4 * 8 kHz = 32,000 samples/sec.' },
      { id: 'becl504-m2-mcq2', question: 'Inter-channel crosstalk in TDM is primarily caused by:', options: ['Excessive bandwidth', 'Bandlimited channel pulse smearing (ISI) and timing jitter', 'Low carrier frequency', 'DC offset'], correctIndex: 1, explanation: 'Pulse tails spilling into adjacent time slots cause crosstalk.' },
      { id: 'becl504-m2-mcq3', question: 'TDM allocates:', options: ['Same time, different frequencies', 'Full bandwidth per channel during its brief time slot', 'Different polarizations', 'Random frequencies'], correctIndex: 1, explanation: 'Each channel uses the entire frequency band exclusively during its assigned slot.' },
      { id: 'becl504-m2-mcq4', question: 'A guard interval between adjacent TDM slots helps reduce:', options: ['Thermal noise', 'Crosstalk due to timing dispersion', 'Signal amplitude', 'Sampling frequency'], correctIndex: 1, explanation: 'Guard time absorbs pulse tail decay before the next channel slot begins.' }
    ],
    resources: [
      { id: 'becl504-m2-r1', title: 'VTUGO 5th Sem ECE Lab Reference (BECL504)', kind: 'External Link', description: 'External VTU lab resource portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'becl504-m2-r2', title: 'Printable Experiment 2 TDM Lab Sheet', kind: 'Authorized PDF', description: 'TDM procedure, timing diagram & viva notes.', url: '/api/subjects/BECL504/modules/2/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BECL504-M3',
    subjectCode: 'BECL504',
    moduleNumber: 3,
    unitLabel: 'Experiment',
    title: 'Generation & Detection of ASK, FSK & BPSK Modulation Schemes',
    introduction:
      'Experiment 3 constructs and tests Amplitude Shift Keying (ASK), Frequency Shift Keying (FSK), and Binary Phase Shift Keying (BPSK) modulators and envelope/PLL/coherent demodulators on hardware trainer kits and DSO.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'becl504-m3-t1',
        number: 'Exp 3.1',
        title: 'ASK, FSK & BPSK Hardware Circuits & Waveform Verification',
        summary: 'Analog switch ASK, VCO/555 FSK, balanced modulator BPSK, and envelope/coherent data recovery.',
        explanation: [
          'ASK switches carrier A*cos(2*pi*f_c*t) on/off (OOK) with unipolar NRZ data; demodulated via diode envelope detector + Schmitt comparator. FSK switches between mark (f_1) and space (f_2) frequencies; demodulated via PLL (CD4046) or tuned discriminator.',
          'BPSK multiplies bipolar NRZ data (+/-1 V) with carrier cos(2*pi*f_c*t) via balanced modulator (e.g., IC1496 or CMOS analog mux selecting 0° vs. 180° carrier), demodulated coherently by multiplying with synchronized local carrier + LPF + comparator.'
        ],
        definitions: [
          { term: 'On-Off Keying (OOK)', definition: 'Special case of binary ASK where bit 1 transmits carrier and bit 0 transmits zero amplitude.' }
        ],
        terminology: ['ASK Envelope Detector', 'FSK Mark/Space', 'Balanced Modulator', '180° Phase Reversal', 'Schmitt Trigger Slicer'],
        applications: ['RFID 13.56 MHz ASK, FSK caller-ID/telemetry, and BPSK satellite beacons.'],
        examTips: ['On the CRO, verify 180-degree carrier phase inversion cleanly at every 0->1 and 1->0 bit boundary in BPSK!']
      }
    ],
    diagrams: [
      {
        id: 'becl504-m3-d1',
        topicId: 'becl504-m3-t1',
        title: 'ASK, FSK & BPSK Modulated Waveforms Comparison',
        type: 'Waveform & Graph',
        caption: 'Synchronized NRZ binary data stream driving amplitude-gated ASK, two-tone FSK, and 180-degree phase-inverted BPSK waveforms.',
        labels: ['Data 1 0 1 0', 'ASK (OOK)', 'FSK (f1 / f2)', 'BPSK (0 / 180 deg)'],
        kind: 'svg',
        diagramKey: 'becl504-ask-fsk-bpsk',
        attribution: 'Original Lab Schematic · VTU ECE HUB (BECL504 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'becl504-m3-f1',
        name: 'ASK, FSK & BPSK Passband Bandwidths',
        latex: 'B_{\\text{ASK}} = B_{\\text{BPSK}} = 2 R_b, \\quad B_{\\text{FSK}} = |f_1 - f_2| + 2 R_b',
        plainText: 'B_ASK = B_BPSK = 2*Rb; B_FSK = |f1 - f2| + 2*Rb',
        variables: [{ symbol: 'R_b', meaning: 'Bit rate (1 / T_b)' }],
        explanation: 'Null-to-null passband bandwidth requirements observed on spectrum analyzer.',
        application: 'Comparing spectral efficiency in lab report.'
      }
    ],
    importantPoints: [
      'BPSK requires coherent carrier recovery, which exhibits a 180-degree phase ambiguity unless differentially encoded.',
      'ASK is simplest to demodulate non-coherently but suffers highest noise sensitivity.'
    ],
    examQuestions: [
      { id: 'becl504-m3-q1', marks: 2, type: 'Short Answer', question: 'Viva: Which of ASK, FSK, and BPSK gives best BER performance in AWGN and why?', answerOutline: ['BPSK, because antipodal +/-180 deg signals maximize Euclidean distance 2*sqrt(Eb).'] },
      { id: 'becl504-m3-q2', marks: 5, type: 'Diagram-Based', question: 'Sketch the ASK, FSK, and BPSK waveforms for the bit pattern 10110.', answerOutline: ['Accurate amplitude, frequency, and 180-degree phase-flip transitions aligned to bit edges.'] }
    ],
    mcqs: [
      { id: 'becl504-m3-mcq1', question: 'At each bit transition from 1 to 0 in BPSK, the carrier phase shifts by:', options: ['45 degrees', '90 degrees', '180 degrees', '360 degrees'], correctIndex: 2, explanation: 'Multiplying +1 by -1 flips carrier phase by 180 degrees.' },
      { id: 'becl504-m3-mcq2', question: 'An FSK demodulator commonly uses which IC to track mark/space frequency shifts?', options: ['741 op-amp integrator', 'CD4046 Phase-Locked Loop (PLL)', '555 monostable', '7408 AND gate'], correctIndex: 1, explanation: 'PLL VCO error voltage directly outputs demodulated NRZ binary levels.' },
      { id: 'becl504-m3-mcq3', question: 'Which modulation is most vulnerable to channel amplitude fading?', options: ['BPSK', 'BFSK', 'ASK', 'MSK'], correctIndex: 2, explanation: 'Information in ASK resides purely in carrier amplitude.' },
      { id: 'becl504-m3-mcq4', question: 'In BPSK coherent demodulation, multiplying r(t) by cos(wc*t) produces baseband data plus a component at:', options: ['DC only', '2*f_c (rejected by LPF)', 'f_c / 2', '3*f_c'], correctIndex: 1, explanation: 'cos^2(wc*t) = 0.5*(1 + cos(2*wc*t)); LPF removes 2*f_c.' }
    ],
    resources: [
      { id: 'becl504-m3-r1', title: 'VTUGO 5th Sem ECE Lab Reference (BECL504)', kind: 'External Link', description: 'External VTU lab resource portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'becl504-m3-r2', title: 'Printable Experiment 3 ASK/FSK/BPSK Lab Sheet', kind: 'Authorized PDF', description: 'Trainer kit wiring & waveform verification.', url: '/api/subjects/BECL504/modules/3/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BECL504-M4',
    subjectCode: 'BECL504',
    moduleNumber: 4,
    unitLabel: 'Experiment',
    title: 'Pulse Code Modulation (PCM) & Differential PCM (DPCM)',
    introduction:
      'Experiment 4 explores analog-to-digital waveform coding: Sampling, uniform/non-uniform Quantization (quantization noise & SQNR), Binary Encoding (8-bit PCM), and Differential PCM (DPCM) encoding sample-to-sample prediction residuals.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'becl504-m4-t1',
        number: 'Exp 4.1',
        title: 'PCM Quantizer, Serial Bitstream, SQNR & DPCM',
        summary: 'Measuring step size Delta = 2*V_p / 2^n, 6 dB per bit SQNR scaling, and DPCM bitrate compression.',
        explanation: [
          'Aim: To generate an n-bit PCM serial bitstream from an analog sine wave, verify quantization levels and bit rate R_b = n * f_s, and reconstruct via DAC + LPF.',
          'Quantization maps continuous sample amplitudes onto L = 2^n discrete levels spaced by step Delta = 2*V_p / L, introducing uniform quantization error in [-Delta/2, +Delta/2] with variance Delta^2 / 12. Each additional bit boosts Signal-to-Quantization-Noise Ratio (SQNR) by 6.02 dB.',
          'DPCM exploits strong correlation between adjacent samples by quantizing only the prediction error e[n] = x[n] - x_hat[n], achieving identical perceptual fidelity with fewer bits per sample.'
        ],
        definitions: [
          { term: 'SQNR (PCM)', definition: 'Ratio of signal power to quantization noise power: (1.76 + 6.02*n) dB for full-scale sine wave.' }
        ],
        terminology: ['Uniform Quantizer', 'Quantization Step Delta', 'SQNR (6.02n + 1.76 dB)', 'mu-Law Companding', 'DPCM Predictor'],
        applications: ['64 kbps G.711 PSTN digital voice (8 kHz x 8 bits) and lossless audio codecs.'],
        examTips: ['Remember the 6.02 dB per bit rule of thumb for all PCM/ADC viva questions!']
      }
    ],
    diagrams: [
      {
        id: 'becl504-m4-d1',
        topicId: 'becl504-m4-t1',
        title: 'PCM Encoder/Decoder & DPCM Differential Loop',
        type: 'Block Diagram',
        caption: 'Sampler -> L-level Quantizer -> Encoder -> Serial TX -> DAC -> LPF alongside DPCM feedback predictor loop.',
        labels: ['Sampler', 'Quantizer (L=2^n)', 'Binary Encoder', 'Predictor x_hat[n]', 'DAC + LPF'],
        kind: 'svg',
        diagramKey: 'becl504-pcm-dpcm',
        attribution: 'Original Lab Schematic · VTU ECE HUB (BECL504 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'becl504-m4-f1',
        name: 'PCM Full-Scale Sinusoidal SQNR & Bit Rate',
        latex: '\\text{SQNR}_{\\text{dB}} = 1.76 + 6.02\\,n, \\quad R_b = n \\cdot f_s',
        plainText: 'SQNR_dB = 1.76 + 6.02*n; Rb = n * f_s',
        variables: [{ symbol: 'n', meaning: 'Bits per quantized sample' }],
        explanation: 'Every added resolution bit increases dynamic range by 6.02 dB.',
        application: '8-bit PCM yields 49.9 dB SQNR; 16-bit CD audio yields 98.1 dB.'
      }
    ],
    importantPoints: [
      'Non-uniform mu-law / A-law companding gives fine step sizes for quiet speech signals and coarse steps for loud peaks.',
      'DPCM reduces quantization dynamic range by encoding sample differences.'
    ],
    examQuestions: [
      { id: 'becl504-m4-q1', marks: 2, type: 'Short Answer', question: 'Viva: Calculate the SQNR of an 8-bit uniform PCM system for a full-scale sine wave.', answerOutline: ['1.76 + 6.02*(8) = 49.92 dB.'] },
      { id: 'becl504-m4-q2', marks: 5, type: 'Diagram-Based', question: 'Draw the block diagram of DPCM transmitter and receiver and explain how it saves bitrate over PCM.', answerOutline: ['Subtractor + Quantizer + Local Decoder Predictor loop; lower variance error requires fewer bits.'] }
    ],
    mcqs: [
      { id: 'becl504-m4-mcq1', question: 'Adding 1 extra bit per sample in uniform PCM improves SQNR by approximately:', options: ['1.5 dB', '3.0 dB', '6.02 dB', '12.0 dB'], correctIndex: 2, explanation: '20 log10(2) = 6.02 dB per bit.' },
      { id: 'becl504-m4-mcq2', question: 'Standard PSTN voice PCM (8 kHz sampling, 8 bits/sample) has a bit rate of:', options: ['8 kbps', '32 kbps', '64 kbps', '128 kbps'], correctIndex: 2, explanation: '8000 * 8 = 64,000 bps = 64 kbps.' },
      { id: 'becl504-m4-mcq3', question: 'Quantization noise is introduced in which stage of PCM?', options: ['Sampling', 'Quantization (irreversible)', 'Line coding', 'Reconstruction LPF'], correctIndex: 1, explanation: 'Rounding continuous amplitude to finite levels introduces irreversible quantization error.' },
      { id: 'becl504-m4-mcq4', question: 'DPCM encodes:', options: ['Absolute amplitude directly', 'Difference between actual sample and predicted sample', 'Carrier phase', 'Frequency deviation'], correctIndex: 1, explanation: 'DPCM quantizes the prediction residual e[n] = x[n] - x_hat[n].' }
    ],
    resources: [
      { id: 'becl504-m4-r1', title: 'VTUGO 5th Sem ECE Lab Reference (BECL504)', kind: 'External Link', description: 'External VTU lab resource portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'becl504-m4-r2', title: 'Printable Experiment 4 PCM/DPCM Lab Sheet', kind: 'Authorized PDF', description: 'Quantizer tables & SQNR measurements.', url: '/api/subjects/BECL504/modules/4/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BECL504-M5',
    subjectCode: 'BECL504',
    moduleNumber: 5,
    unitLabel: 'Experiment',
    title: 'Delta Modulation (DM) & Adaptive Delta Modulation (ADM)',
    introduction:
      'Experiment 5 implements 1-bit Delta Modulation (DM) and Adaptive Delta Modulation (ADM), demonstrating Slope Overload Distortion and Granular Noise on the oscilloscope when varying step size Delta and input amplitude/frequency.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'becl504-m5-t1',
        number: 'Exp 5.1',
        title: '1-Bit Staircase Tracking, Slope Overload & Granular Noise',
        summary: 'Comparator + Integrator DM feedback loop, condition Delta * f_s >= 2*pi*f_m*A_m, and adaptive step scaling.',
        explanation: [
          'Delta Modulation is a 1-bit DPCM system oversampled at f_s >> 2f_m. A comparator checks m(t) against staircase approximation m_hat(t) and outputs +1 (step up +Delta) or 0 (step down -Delta).',
          'Two competing distortions arise: (1) Slope Overload Distortion occurs when step rate Delta * f_s is smaller than maximum signal slope 2*pi*f_m*A_m (staircase lags rapid rises); (2) Granular Noise occurs when Delta is too large for slow/flat regions (staircase hunts +/-Delta around constant segments).',
          'Adaptive Delta Modulation (ADM) dynamically scales step size Delta[n] upward during consecutive identical bits (111 or 000) and shrinks Delta[n] during alternating bits (1010).'
        ],
        definitions: [
          { term: 'Slope Overload', definition: 'DM tracking failure where staircase slope Delta*f_s < |dm(t)/dt|_max.' },
          { term: 'Granular Noise', definition: 'Idle-channel hunting ripple caused by overly large fixed step size Delta.' }
        ],
        terminology: ['1-Bit DM', 'Staircase Integrator', 'Slope Overload', 'Granular Noise', 'CVSD / ADM'],
        applications: ['Bluetooth CVSD voice coding and Sigma-Delta oversampling ADCs.'],
        examTips: ['Draw the classic DM staircase overlay on a sine wave showing both slope overload on steep slopes and granular hunting near peaks!']
      }
    ],
    diagrams: [
      {
        id: 'becl504-m5-d1',
        topicId: 'becl504-m5-t1',
        title: 'Delta Modulation Staircase Tracking: Slope Overload vs. Granular Noise',
        type: 'Waveform & Graph',
        caption: 'Sine wave m(t) overlaid with DM staircase approximation highlighting steep-slope lag and peak-region granular oscillation.',
        labels: ['m(t)', 'Staircase m_hat(t)', 'Slope Overload', 'Granular Hunting', '1-bit TX'],
        kind: 'svg',
        diagramKey: 'becl504-delta-mod',
        attribution: 'Original Lab Schematic · VTU ECE HUB (BECL504 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'becl504-m5-f1',
        name: 'No-Slope-Overload Criterion (Sinusoidal)',
        latex: '\\Delta \\cdot f_s \\ge 2\\pi f_m A_m',
        plainText: 'Delta * f_s >= 2*pi * f_m * A_m',
        variables: [
          { symbol: '\\Delta', meaning: 'Quantization step size (Volts)' },
          { symbol: 'A_m, f_m', meaning: 'Message sine amplitude and frequency' }
        ],
        explanation: 'Minimum step-rate product required for staircase to track sinusoidal slope.',
        application: 'Selecting lab clock f_s for DM trainer.'
      }
    ],
    importantPoints: [
      'Increasing Delta fixes Slope Overload but worsens Granular Noise in fixed-step DM.',
      'ADM resolves this trade-off automatically by adapting step size based on consecutive bit runs.'
    ],
    examQuestions: [
      { id: 'becl504-m5-q1', marks: 2, type: 'Short Answer', question: 'Viva: What is the trade-off in selecting step size Delta in Delta Modulation?', answerOutline: ['Large Delta avoids slope overload but increases granular noise; small Delta reduces granular noise but causes slope overload.'] },
      { id: 'becl504-m5-q2', marks: 5, type: 'Numerical', question: 'A 1 kHz, 2 V amplitude sine wave is delta modulated at f_s = 32 kHz. Find minimum step size Delta to prevent slope overload.', answerOutline: ['Delta >= (2*pi*1000*2) / 32000 = 0.393 V.'] }
    ],
    mcqs: [
      { id: 'becl504-m5-mcq1', question: 'How many bits per sample does standard Delta Modulation transmit?', options: ['1 bit', '4 bits', '8 bits', '16 bits'], correctIndex: 0, explanation: 'DM transmits only 1 sign bit (+Delta or -Delta) per oversampled clock tick.' },
      { id: 'becl504-m5-mcq2', question: 'Slope overload occurs when:', options: ['Signal changes too slowly', 'Signal slope exceeds Delta * f_s', 'Clock is too fast', 'LPF cutoff is too high'], correctIndex: 1, explanation: 'Staircase cannot climb fast enough to match steep signal derivatives.' },
      { id: 'becl504-m5-mcq3', question: 'In Adaptive Delta Modulation, consecutive identical bits (e.g., 1111) cause step size Delta to:', options: ['Shrink to zero', 'Increase progressively', 'Invert polarity', 'Stay constant'], correctIndex: 1, explanation: 'Repeated same-sign bits indicate slope overload, prompting step expansion.' },
      { id: 'becl504-m5-mcq4', question: 'A Delta Modulation receiver consists of an integrator followed by a:', options: ['Differentiator', 'Lowpass reconstruction filter', 'Highpass filter', 'Multiplier'], correctIndex: 1, explanation: 'Integrator reconstructs staircase; LPF smooths out high-frequency step transitions.' }
    ],
    resources: [
      { id: 'becl504-m5-r1', title: 'VTUGO 5th Sem ECE Lab Reference (BECL504)', kind: 'External Link', description: 'External VTU lab resource portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'becl504-m5-r2', title: 'Printable Experiment 5 DM/ADM Lab Sheet', kind: 'Authorized PDF', description: 'DM circuit, slope-overload math & ADM logic.', url: '/api/subjects/BECL504/modules/5/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BECL504-M6',
    subjectCode: 'BECL504',
    moduleNumber: 6,
    unitLabel: 'Experiment',
    title: 'Line Coding Formats (NRZ, RZ, Manchester, AMI) & Eye Diagram Analysis',
    introduction:
      'Experiment 6 implements and compares baseband Line Codes—Unipolar/Polar NRZ, RZ, Bipolar AMI, and Split-Phase Manchester—and evaluates Inter-Symbol Interference (ISI) and timing jitter via Eye Pattern measurements in MATLAB/Python.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'becl504-m6-t1',
        number: 'Exp 6.1',
        title: 'Line Code Waveforms, PSD Comparison & Eye Opening Metrics',
        summary: 'DC wander, clock recovery self-synchronization, Raised-Cosine pulse shaping, and Eye Diagram interpretation.',
        explanation: [
          'Line coding maps raw binary bits onto physical baseband voltage pulses. Polar NRZ (+/-V) has strong DC content and loses clock sync on long runs of 0s/1s. Bipolar AMI (+V, 0, -V alternating marks) eliminates DC wander entirely. Manchester coding encodes 1 as High->Low and 0 as Low->High mid-bit transition, guaranteeing clock recovery at every single bit at the cost of 2x bandwidth.',
          'An Eye Diagram superimposes consecutive symbol intervals on a CRO/simulation triggered at symbol rate. Vertical eye height measures Noise Margin; horizontal width indicates Timing Sensitivity; slope sharpness shows Timing Jitter sensitivity.'
        ],
        definitions: [
          { term: 'Eye Diagram', definition: 'Overlay of received baseband waveform slices over 1–2 symbol periods used to diagnose ISI, noise margin, and clock jitter.' }
        ],
        terminology: ['Polar NRZ', 'Bipolar AMI', 'Manchester', 'Raised Cosine Roll-off', 'Eye Opening'],
        applications: ['10BASE-T Ethernet (Manchester), E1 trunks (HDB3/AMI), and high-speed SerDes PCIe Eye testing.'],
        examTips: ['Draw a clean Eye Diagram labeling Vertical Eye Opening (Noise Margin), Zero-Crossing Jitter, and Optimal Sampling Instant!']
      }
    ],
    diagrams: [
      {
        id: 'becl504-m6-d1',
        topicId: 'becl504-m6-t1',
        title: 'Baseband Line Codes (NRZ, AMI, Manchester) & ISI Eye Diagram',
        type: 'Waveform & Graph',
        caption: 'Line code voltage waveforms for bitstream 1011001 paired with an open vs. ISI-degraded Eye Pattern.',
        labels: ['Polar NRZ', 'Bipolar AMI', 'Manchester', 'Eye Height (Noise Margin)', 'Timing Jitter'],
        kind: 'svg',
        diagramKey: 'becl504-linecode-eye',
        attribution: 'Original Lab Schematic · VTU ECE HUB (BECL504 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'becl504-m6-f1',
        name: 'Raised-Cosine Nyquist Bandwidth',
        latex: 'B = \\frac{R_s}{2}(1 + \\alpha), \\quad 0 \\le \\alpha \\le 1',
        plainText: 'B = (Rs / 2) * (1 + alpha)',
        variables: [
          { symbol: 'R_s', meaning: 'Symbol rate (baud)' },
          { symbol: '\\alpha', meaning: 'Excess bandwidth roll-off factor' }
        ],
        explanation: 'Determines ISI-free passband/baseband pulse-shaping bandwidth.',
        application: 'Simulation parameter selection in MATLAB/Python.'
      }
    ],
    importantPoints: [
      'Manchester coding has zero DC component and guaranteed mid-bit transition for clock recovery.',
      'Closed eye vertically or horizontally indicates severe ISI or channel noise.'
    ],
    examQuestions: [
      { id: 'becl504-m6-q1', marks: 2, type: 'Short Answer', question: 'Viva: What does vertical eye closure in an Eye Diagram indicate?', answerOutline: ['Reduced noise margin caused by Inter-Symbol Interference (ISI) or additive channel noise.'] },
      { id: 'becl504-m6-q2', marks: 5, type: 'Diagram-Based', question: 'Sketch Unipolar NRZ, Polar NRZ, Bipolar AMI, and Manchester waveforms for bits `1100101`.', answerOutline: ['Ensure AMI alternates +V and -V on every 1; Manchester has mid-bit transitions.'] }
    ],
    mcqs: [
      { id: 'becl504-m6-mcq1', question: 'Which line code guarantees a transition in the middle of EVERY bit cell for clock recovery?', options: ['Unipolar NRZ', 'Polar NRZ', 'Manchester', 'AMI'], correctIndex: 2, explanation: 'Manchester transitions mid-bit (+ to - for 1, - to + for 0).' },
      { id: 'becl504-m6-mcq2', question: 'Bipolar AMI avoids DC buildup by:', options: ['Doubling clock rate', 'Alternating polarity (+V, -V) for successive 1s', 'Encoding 0s as +V', 'Using 3V DC bias'], correctIndex: 1, explanation: 'Alternating mark inversion cancels long-term DC average.' },
      { id: 'becl504-m6-mcq3', question: 'The optimal symbol sampling instant on an Eye Diagram corresponds to:', options: ['Zero crossing', 'Point of maximum vertical eye opening', 'Bit boundary', 'Smallest amplitude'], correctIndex: 1, explanation: 'Maximum vertical opening provides greatest immunity to additive noise.' },
      { id: 'becl504-m6-mcq4', question: 'For roll-off factor alpha = 0.5 and R_s = 2 Msps, Raised-Cosine baseband bandwidth is:', options: ['1.0 MHz', '1.5 MHz', '2.0 MHz', '3.0 MHz'], correctIndex: 1, explanation: 'B = (2/2)*(1 + 0.5) = 1.5 MHz.' }
    ],
    resources: [
      { id: 'becl504-m6-r1', title: 'VTUGO 5th Sem ECE Lab Reference (BECL504)', kind: 'External Link', description: 'External VTU lab resource portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'becl504-m6-r2', title: 'Printable Experiment 6 Line Coding Lab Sheet', kind: 'Authorized PDF', description: 'Line code waveforms & Eye pattern guide.', url: '/api/subjects/BECL504/modules/6/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BECL504-M7',
    subjectCode: 'BECL504',
    moduleNumber: 7,
    unitLabel: 'Experiment',
    title: 'Software Simulation of QPSK / 16-QAM Constellations & BER vs. Eb/N0',
    introduction:
      'Experiment 7 simulates baseband equivalent QPSK and 16-QAM transmitters/receivers over AWGN channels using MATLAB/Scilab/Python, plotting noisy I/Q scatter constellations and comparing simulated Monte-Carlo BER curves against theoretical Q-function bounds.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'becl504-m7-t1',
        number: 'Exp 7.1',
        title: 'Monte-Carlo AWGN Simulation, Constellation Scatter & BER Waterfall',
        summary: 'Generating Gray-coded symbols, scaling AWGN variance N0/2, ML slicing, and log-scale BER plotting.',
        explanation: [
          'Aim: Simulate 10^5–10^6 random bits mapped to Gray-coded QPSK and 16-QAM symbols, add complex Gaussian noise with variance scaled for Eb/N0 from 0 to 14 dB, decode via minimum-distance ML detector, and plot semilogy(EbN0_dB, BER).',
          'Key Check: For unit-energy QPSK symbols (E_s = 1, E_b = 0.5), complex noise variance per real/imag dimension is sigma^2 = N_0 / 2 = E_b / (2 * 10^{EbN0_dB/10}). At low Eb/N0 (2 dB), constellation clouds overlap quadrants; at 12 dB, tight clusters appear cleanly inside decision regions.'
        ],
        definitions: [
          { term: 'Monte-Carlo BER Simulation', definition: 'Transmitting N >= 100 / P_b_target random bits to estimate empirical bit error probability with statistical confidence.' }
        ],
        terminology: ['Complex Baseband', 'AWGN Variance', 'Scatter Constellation', 'Semilogy BER Curve', 'Gray Mapping'],
        applications: ['Validating SDR PHY chains before FPGA synthesis.'],
        examTips: ['Explain why 16-QAM requires roughly 4 dB higher Eb/N0 than QPSK for the same BER = 10^-4 (smaller normalized distance between constellation points).']
      }
    ],
    diagrams: [
      {
        id: 'becl504-m7-d1',
        topicId: 'becl504-m7-t1',
        title: 'Noisy QPSK Scatter Constellation & Theoretical vs. Simulated BER Waterfall',
        type: 'Mathematical Plot',
        caption: 'I/Q scatter plot at Eb/N0 = 10 dB alongside semilogy BER curves for BPSK/QPSK vs. 16-QAM.',
        labels: ['I-Axis', 'Q-Axis', 'Decision Boundaries', 'QPSK Waterfall', '16-QAM Waterfall'],
        kind: 'svg',
        diagramKey: 'becl504-ber-simulation',
        attribution: 'Original Lab Schematic · VTU ECE HUB (BECL504 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'becl504-m7-f1',
        name: 'Complex AWGN Noise Scaling per Dimension',
        latex: '\\sigma = \\sqrt{\\frac{E_s}{2 \\cdot k \\cdot (E_b / N_0)_{\\text{lin}}}}, \\quad k = \\log_2 M',
        plainText: 'sigma = sqrt(Es / (2 * log2(M) * EbN0_lin))',
        variables: [
          { symbol: 'E_s', meaning: 'Average symbol energy' },
          { symbol: 'k', meaning: 'Bits per symbol' }
        ],
        explanation: 'Exact standard deviation for randn() in I and Q noise components.',
        application: 'MATLAB/Python BER simulation script.'
      }
    ],
    importantPoints: [
      'Always plot BER on a logarithmic vertical axis (`semilogy`) to visualize waterfall drops from 10^-1 to 10^-5.',
      'To observe ~100 errors at BER = 10^-4, simulate at least 10^6 bits.'
    ],
    examQuestions: [
      { id: 'becl504-m7-q1', marks: 2, type: 'Short Answer', question: 'Viva: Why do we use `semilogy` instead of linear plot for BER vs. Eb/N0?', answerOutline: ['BER spans orders of magnitude (10^-1 down to 10^-6), which would flatten to zero on a linear axis.'] },
      { id: 'becl504-m7-q2', marks: 5, type: 'Long Essay', question: 'Write MATLAB/Python pseudocode to simulate BPSK BER over AWGN from 0 to 10 dB.', answerOutline: ['Generate bits -> +/-1 map -> scale sigma -> add randn -> threshold at 0 -> count errors / N.'] }
    ],
    mcqs: [
      { id: 'becl504-m7-mcq1', question: 'To statistically observe ~100 bit errors at BER = 10^-3, minimum simulated bits should be:', options: ['100', '1,000', '10,000', '100,000'], correctIndex: 3, explanation: '100 / 10^-3 = 100,000 bits.' },
      { id: 'becl504-m7-mcq2', question: 'As Eb/N0 increases, points on a QPSK scatter constellation:', options: ['Spread uniformly across plane', 'Cluster tightly around (+/-1, +/-1) centers', 'Rotate continuously', 'Collapse to origin'], correctIndex: 1, explanation: 'Lower noise variance shrinks Gaussian clouds around ideal symbol centers.' },
      { id: 'becl504-m7-mcq3', question: 'Which modulation packs 4 bits per symbol?', options: ['BPSK', 'QPSK', '8-PSK', '16-QAM'], correctIndex: 3, explanation: 'log2(16) = 4 bits/symbol.' },
      { id: 'becl504-m7-mcq4', question: 'Comparing simulated BER against Q(sqrt(2*Eb/N0)) verifies:', options: ['Hardware clock drift', 'Correct noise-power normalization in the simulation', 'Filter order', 'Antenna height'], correctIndex: 1, explanation: 'Exact overlap proves simulation energy and noise variance match theory.' }
    ],
    resources: [
      { id: 'becl504-m7-r1', title: 'VTUGO 5th Sem ECE Lab Reference (BECL504)', kind: 'External Link', description: 'External VTU lab resource portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'becl504-m7-r2', title: 'Printable Experiment 7 Simulation Lab Sheet', kind: 'Authorized PDF', description: 'AWGN BER script logic & constellation guide.', url: '/api/subjects/BECL504/modules/7/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  },
  {
    id: 'BECL504-M8',
    subjectCode: 'BECL504',
    moduleNumber: 8,
    unitLabel: 'Experiment',
    title: 'Software Simulation of Source Coding (Huffman) & FEC (Hamming / Viterbi)',
    introduction:
      'Experiment 8 implements lossless Huffman source compression and Forward Error Correction (Hamming(7,4) syndrome decoding and Rate 1/2 Viterbi convolutional decoding) in software, verifying coding gain on noisy channels.',
    vtugoUrl: 'https://vtugo.in/notes/ece/5th-sem',
    topics: [
      {
        id: 'becl504-m8-t1',
        number: 'Exp 8.1',
        title: 'Huffman Compression Efficiency & FEC Coding Gain Verification',
        summary: 'Measuring empirical entropy vs. average codeword length and demonstrating single/multi-bit error correction.',
        explanation: [
          'Aim: Implement Huffman dictionary generation & lossless round-trip decoding for a discrete alphabet, plus (7,4) Hamming syndrome error correction and Rate-1/2 Viterbi decoding over BSC/AWGN.',
          'Verification: Inject 1-bit errors into (7,4) codewords, compute syndrome s = r * H^T mod 2, lookup error column, and verify 100% error recovery. On AWGN BER plots, verify Viterbi coded curve crosses below uncoded BPSK beyond ~3 dB Eb/N0 (coding gain).'
        ],
        definitions: [
          { term: 'Coding Gain', definition: 'Reduction in required Eb/N0 (in dB) to achieve a target BER (e.g., 10^-5) using FEC compared to uncoded transmission.' }
        ],
        terminology: ['Huffman Dictionary', 'Syndrome Lookup', 'Hamming(7,4)', 'Viterbi Coding Gain', 'Crossover SNR'],
        applications: ['End-to-end digital telemetry software stacks combining compression and FEC.'],
        examTips: ['In viva, explain why coded BER is slightly WORSE than uncoded BER at very low Eb/N0 (< 2 dB): channel error density overwhelms code correction capability and parity overhead reduces energy per channel bit!']
      }
    ],
    diagrams: [
      {
        id: 'becl504-m8-d1',
        topicId: 'becl504-m8-t1',
        title: 'Coded vs. Uncoded BER Coding Gain & End-to-End Lab Stack',
        type: 'Mathematical Plot',
        caption: 'Source Encoder -> Channel Encoder -> Channel -> Viterbi/Syndrome Decoder -> Source Decoder alongside coding gain curve.',
        labels: ['Uncoded BPSK', 'Coded Viterbi', 'Coding Gain (dB)', 'Crossover Threshold'],
        kind: 'svg',
        diagramKey: 'becl504-coding-gain',
        attribution: 'Original Lab Schematic · VTU ECE HUB (BECL504 Syllabus)'
      }
    ],
    formulas: [
      {
        id: 'becl504-m8-f1',
        name: 'Energy per Coded Channel Bit',
        latex: 'E_c = R_c \\cdot E_b = \\frac{k}{n} E_b',
        plainText: 'Ec = (k/n) * Eb',
        variables: [{ symbol: 'R_c', meaning: 'Channel code rate k/n' }],
        explanation: 'Must scale channel noise relative to E_b, not E_c, for fair coded-vs-uncoded comparison.',
        application: 'Validating FEC simulation scripts.'
      }
    ],
    importantPoints: [
      'Fair BER comparison plots Coded vs. Uncoded against Eb/N0 (information bit energy), accounting for rate penalty 10*log10(k/n).',
      'Huffman decoding must recover the EXACT input string bit-for-bit (lossless).'
    ],
    examQuestions: [
      { id: 'becl504-m8-q1', marks: 2, type: 'Short Answer', question: 'Viva: Define Coding Gain.', answerOutline: ['dB reduction in Eb/N0 needed by an error-correcting code to match uncoded BER at a specified error rate (e.g., 10^-5).'] },
      { id: 'becl504-m8-q2', marks: 5, type: 'Numerical', question: 'In a (7,4) Hamming decoder, what happens if TWO bits flip in the same 7-bit block?', answerOutline: ['Single-error syndrome lookup misidentifies a 1-bit coset leader and flips a 3rd bit, causing decoding failure.'] }
    ],
    mcqs: [
      { id: 'becl504-m8-mcq1', question: 'For fair comparison with uncoded BPSK, a rate 1/2 code reduces energy per channel symbol E_c relative to E_b by:', options: ['1 dB', '3 dB (factor 1/2)', '6 dB', '0 dB'], correctIndex: 1, explanation: 'E_c = 0.5 * E_b (-3.01 dB).' },
      { id: 'becl504-m8-mcq2', question: 'When a (7,4) Hamming decoder computes syndrome s = [0 0 0], it concludes:', options: ['3 errors occurred', 'No detectable error occurred (valid codeword)', 'Parity bits are missing', 'Clock failed'], correctIndex: 1, explanation: 'Zero syndrome means r satisfies all parity-check equations.' },
      { id: 'becl504-m8-mcq3', question: 'Huffman coding is classified as:', options: ['Lossy source coding', 'Lossless variable-length source coding', 'Channel block coding', 'Line coding'], correctIndex: 1, explanation: 'Huffman assigns shorter bits to frequent symbols with zero information loss.' },
      { id: 'becl504-m8-mcq4', question: 'At very low Eb/N0 (< 1 dB), FEC often performs worse than uncoded BPSK because:', options: ['Viterbi fails to run', 'Too many channel errors overwhelm error correction + rate energy loss', 'Bitrate doubles', 'Huffman expands data'], correctIndex: 1, explanation: 'Below the crossover threshold, parity overhead lowers Ec/N0 below FEC error-correction threshold.' }
    ],
    resources: [
      { id: 'becl504-m8-r1', title: 'VTUGO 5th Sem ECE Lab Reference (BECL504)', kind: 'External Link', description: 'External VTU lab resource portal.', url: 'https://vtugo.in/notes/ece/5th-sem', attribution: 'Reference Portal · vtugo.in' },
      { id: 'becl504-m8-r2', title: 'Printable Experiment 8 Coding Simulation Lab Sheet', kind: 'Authorized PDF', description: 'Huffman + Hamming + Viterbi simulation notes.', url: '/api/subjects/BECL504/modules/8/handout', attribution: 'Original Compilation · VTU ECE HUB' }
    ]
  }
];
