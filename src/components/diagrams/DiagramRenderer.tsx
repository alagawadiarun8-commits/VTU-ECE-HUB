import React from 'react';

interface DiagramRendererProps {
  diagramKey?: string;
  title: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

/**
 * Renders domain-authentic, high-precision vector engineering schematics
 * for all VTU 5th Semester ECE subjects (2022 Scheme).
 */
export function DiagramRenderer({ diagramKey, title, svgRef }: DiagramRendererProps) {
  const renderScene = () => {
    switch (diagramKey) {
      case 'bec501-katz-skills':
        return (
          <g>
            <text x="360" y="34" textAnchor="middle" className="fill-slate-900 font-bold text-[15px]">
              Robert Katz Managerial Skills Distribution Across Engineering Tiers
            </text>
            {/* Three Horizontal Tiers */}
            <rect x="60" y="65" width="380" height="58" rx="6" fill="#0B1F3A" stroke="#1E3A8A" />
            <text x="78" y="88" fill="#FFFFFF" fontSize="12" fontWeight="700">TOP MANAGEMENT (CTO / VP Eng.)</text>
            <rect x="78" y="96" width="210" height="16" rx="3" fill="#06B6D4" />
            <rect x="292" y="96" width="90" height="16" rx="3" fill="#2563EB" />
            <rect x="386" y="96" width="38" height="16" rx="3" fill="#94A3B8" />

            <rect x="60" y="138" width="380" height="58" rx="6" fill="#1E3A8A" stroke="#2563EB" />
            <text x="78" y="161" fill="#FFFFFF" fontSize="12" fontWeight="700">MIDDLE MANAGEMENT (Project Leads)</text>
            <rect x="78" y="169" width="115" height="16" rx="3" fill="#06B6D4" />
            <rect x="197" y="169" width="130" height="16" rx="3" fill="#2563EB" />
            <rect x="331" y="169" width="93" height="16" rx="3" fill="#94A3B8" />

            <rect x="60" y="211" width="380" height="58" rx="6" fill="#EFF6FF" stroke="#2563EB" />
            <text x="78" y="234" fill="#0B1F3A" fontSize="12" fontWeight="700">FIRST-LINE SUPERVISORS (Lab / Validation)</text>
            <rect x="78" y="242" width="46" height="16" rx="3" fill="#06B6D4" />
            <rect x="128" y="242" width="106" height="16" rx="3" fill="#2563EB" />
            <rect x="238" y="242" width="186" height="16" rx="3" fill="#64748B" />

            {/* Legend */}
            <rect x="60" y="286" width="14" height="14" rx="2" fill="#06B6D4" />
            <text x="80" y="297" fill="#0F172A" fontSize="11">Conceptual</text>
            <rect x="165" y="286" width="14" height="14" rx="2" fill="#2563EB" />
            <text x="185" y="297" fill="#0F172A" fontSize="11">Human</text>
            <rect x="245" y="286" width="14" height="14" rx="2" fill="#64748B" />
            <text x="265" y="297" fill="#0F172A" fontSize="11">Technical</text>

            {/* POSDCORB Cycle */}
            <circle cx="575" cy="175" r="88" fill="#F8FAFC" stroke="#0891B2" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="575" y="170" textAnchor="middle" fill="#0B1F3A" fontSize="13" fontWeight="700">POSDCORB</text>
            <text x="575" y="187" textAnchor="middle" fill="#475569" fontSize="10">Management Loop</text>
            {[
              { x: 575, y: 78, lbl: 'Plan' },
              { x: 663, y: 145, lbl: 'Organize' },
              { x: 635, y: 252, lbl: 'Staff' },
              { x: 515, y: 252, lbl: 'Direct' },
              { x: 487, y: 145, lbl: 'Control' },
            ].map((node, i) => (
              <g key={i}>
                <rect x={node.x - 32} y={node.y - 13} width="64" height="24" rx="4" fill="#1D4ED8" />
                <text x={node.x} y={node.y + 3} textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="600">
                  {node.lbl}
                </text>
              </g>
            ))}
          </g>
        );

      case 'bec501-decision-flow':
        return (
          <g>
            <text x="360" y="32" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              Rational Decision-Making Pipeline & Hierarchy of Plans
            </text>
            {['1. Identify Problem', '2. Criteria & Weights', '3. Generate Options', '4. EMV Evaluation', '5. Select & Execute'].map(
              (step, idx) => (
                <g key={step}>
                  <rect x="48" y={54 + idx * 48} width="240" height="34" rx="6" fill={idx === 3 ? '#0891B2' : '#1E3A8A'} />
                  <text x="168" y={75 + idx * 48} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                    {step}
                  </text>
                  {idx < 4 && <path d={`M168 ${88 + idx * 48} L168 ${102 + idx * 48}`} stroke="#0891B2" strokeWidth="2" markerEnd="url(#arrow)" />}
                </g>
              )
            )}
            <path d="M288 263 L318 263 L318 71 L292 71" fill="none" stroke="#64748B" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#arrow)" />
            <text x="326" y="170" fill="#475569" fontSize="11">Control Feedback</text>

            {/* Hierarchy Pyramid */}
            {[
              { w: 120, y: 56, txt: 'Mission', fill: '#0B1F3A' },
              { w: 170, y: 94, txt: 'Objectives & Strategies', fill: '#1E3A8A' },
              { w: 220, y: 132, txt: 'Policies & Procedures', fill: '#1D4ED8' },
              { w: 270, y: 170, txt: 'Rules & Programs', fill: '#0284C7' },
              { w: 320, y: 208, txt: 'Quantified Budgets', fill: '#06B6D4' },
            ].map((tier) => (
              <g key={tier.txt}>
                <rect x={545 - tier.w / 2} y={tier.y} width={tier.w} height="32" rx="4" fill={tier.fill} />
                <text x="545" y={tier.y + 20} textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
                  {tier.txt}
                </text>
              </g>
            ))}
            <text x="545" y="266" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
              Hierarchy of Organizational Plans
            </text>
          </g>
        );

      case 'bec501-maslow-herzberg':
        return (
          <g>
            <text x="360" y="32" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              Maslow’s Hierarchy of Needs vs. Herzberg Two-Factor Alignment
            </text>
            {[
              { w: 150, y: 55, txt: 'Self-Actualization', c: '#0891B2' },
              { w: 210, y: 98, txt: 'Esteem & Recognition', c: '#0284C7' },
              { w: 270, y: 141, txt: 'Social & Belonging', c: '#1D4ED8' },
              { w: 330, y: 184, txt: 'Safety & Job Security', c: '#1E3A8A' },
              { w: 390, y: 227, txt: 'Physiological (Pay & Essentials)', c: '#0B1F3A' },
            ].map((lvl) => (
              <g key={lvl.txt}>
                <rect x={250 - lvl.w / 2} y={lvl.y} width={lvl.w} height="36" rx="5" fill={lvl.c} />
                <text x="250" y={lvl.y + 22} textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="600">
                  {lvl.txt}
                </text>
              </g>
            ))}
            {/* Herzberg Brackets */}
            <rect x="470" y="55" width="205" height="82" rx="6" fill="#ECFEFF" stroke="#0891B2" strokeWidth="1.8" />
            <text x="572" y="82" textAnchor="middle" fill="#0E7490" fontSize="13" fontWeight="700">HERZBERG MOTIVATORS</text>
            <text x="572" y="102" textAnchor="middle" fill="#1E293B" fontSize="11">Growth, R&amp;D Ownership,</text>
            <text x="572" y="118" textAnchor="middle" fill="#1E293B" fontSize="11">Patent Credit, Achievement</text>

            <rect x="470" y="150" width="205" height="113" rx="6" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.8" />
            <text x="572" y="178" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">HYGIENE FACTORS</text>
            <text x="572" y="198" textAnchor="middle" fill="#334155" fontSize="11">Base Pay, Lab Safety,</text>
            <text x="572" y="214" textAnchor="middle" fill="#334155" fontSize="11">Company Policies, Supervision</text>
            <text x="572" y="240" textAnchor="middle" fill="#64748B" fontSize="10">(Prevent Dissatisfaction)</text>
          </g>
        );

      case 'bec501-csr-pyramid':
      case 'bec501-design-ipr':
      case 'bec501-bmc-breakeven':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {diagramKey === 'bec501-csr-pyramid'
                ? 'Carroll’s 4-Tier CSR Pyramid & Triple Bottom Line'
                : diagramKey === 'bec501-design-ipr'
                ? 'Design Thinking Loop & Engineering IPR Protection Matrix'
                : '9-Block Business Model Canvas & Breakeven Analysis'}
            </text>
            {diagramKey === 'bec501-bmc-breakeven' ? (
              <>
                <rect x="40" y="55" width="320" height="215" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <line x1="104" y1="55" x2="104" y2="215" stroke="#94A3B8" />
                <line x1="168" y1="55" x2="168" y2="215" stroke="#94A3B8" />
                <line x1="232" y1="55" x2="232" y2="215" stroke="#94A3B8" />
                <line x1="296" y1="55" x2="296" y2="215" stroke="#94A3B8" />
                <line x1="40" y1="215" x2="360" y2="215" stroke="#1E3A8A" />
                <line x1="200" y1="215" x2="200" y2="270" stroke="#94A3B8" />
                <text x="72" y="135" textAnchor="middle" fontSize="10" fill="#0B1F3A" fontWeight="600">Partners</text>
                <text x="136" y="100" textAnchor="middle" fontSize="10" fill="#0B1F3A" fontWeight="600">Activities</text>
                <text x="136" y="175" textAnchor="middle" fontSize="10" fill="#0B1F3A" fontWeight="600">Resources</text>
                <text x="200" y="135" textAnchor="middle" fontSize="10" fill="#0891B2" fontWeight="700">Value Prop</text>
                <text x="264" y="100" textAnchor="middle" fontSize="10" fill="#0B1F3A" fontWeight="600">Relations</text>
                <text x="264" y="175" textAnchor="middle" fontSize="10" fill="#0B1F3A" fontWeight="600">Channels</text>
                <text x="328" y="135" textAnchor="middle" fontSize="10" fill="#0B1F3A" fontWeight="600">Segments</text>
                <text x="120" y="246" textAnchor="middle" fontSize="10.5" fill="#1E293B" fontWeight="600">Cost Structure</text>
                <text x="280" y="246" textAnchor="middle" fontSize="10.5" fill="#0891B2" fontWeight="700">Revenue Streams</text>

                {/* Breakeven Plot */}
                <line x1="420" y1="255" x2="675" y2="255" stroke="#0F172A" strokeWidth="2" />
                <line x1="420" y1="255" x2="420" y2="65" stroke="#0F172A" strokeWidth="2" />
                <line x1="420" y1="200" x2="660" y2="200" stroke="#94A3B8" strokeDasharray="4 4" />
                <line x1="420" y1="200" x2="660" y2="115" stroke="#1D4ED8" strokeWidth="2.5" />
                <line x1="420" y1="255" x2="660" y2="75" stroke="#06B6D4" strokeWidth="2.5" />
                <circle cx="534" cy="160" r="6" fill="#0B1F3A" stroke="#06B6D4" strokeWidth="2.5" />
                <text x="534" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0B1F3A">BEP (Q*)</text>
                <text x="640" y="88" fontSize="10.5" fill="#0891B2" fontWeight="700">TR = P·Q</text>
                <text x="635" y="132" fontSize="10.5" fill="#1D4ED8" fontWeight="700">TC = F+V·Q</text>
                <text x="550" y="275" textAnchor="middle" fontSize="11" fill="#334155">Units Sold (Q)</text>
              </>
            ) : (
              <>
                {['Empathize', 'Define', 'Ideate', 'Prototype', 'Test'].map((s, i) => (
                  <g key={s}>
                    <rect x={48 + i * 128} y="70" width="108" height="44" rx="6" fill={i % 2 === 0 ? '#1E3A8A' : '#0891B2'} />
                    <text x={102 + i * 128} y="97" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">{s}</text>
                    {i < 4 && <path d={`M${156 + i * 128} 92 L${176 + i * 128} 92`} stroke="#0F172A" strokeWidth="2" markerEnd="url(#arrow)" />}
                  </g>
                ))}
                {[
                  { t: 'Patent', d: '20 Years', s: 'Hardware / Circuit / Process' },
                  { t: 'SICLD Act', d: '10 Years', s: 'VLSI Mask Layout Topography' },
                  { t: 'Copyright', d: 'Life + 60y', s: 'Firmware Source & Docs' },
                  { t: 'Trademark', d: '10y Renew', s: 'Brand Logo & Product Name' },
                ].map((c, i) => (
                  <g key={c.t}>
                    <rect x={48 + i * 160} y="152" width="146" height="106" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
                    <text x={121 + i * 160} y="180" textAnchor="middle" fill="#0B1F3A" fontSize="13" fontWeight="700">{c.t}</text>
                    <text x={121 + i * 160} y="204" textAnchor="middle" fill="#0891B2" fontSize="14" fontWeight="700">{c.d}</text>
                    <text x={121 + i * 160} y="232" textAnchor="middle" fill="#475569" fontSize="10.5">{c.s}</text>
                  </g>
                ))}
              </>
            )}
          </g>
        );

      case 'bec502-sampling-chain':
      case 'bec502-lti-lccde':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {diagramKey === 'bec502-sampling-chain'
                ? 'Analog-to-Digital Sampling Chain & Nyquist Spectrum'
                : 'Discrete-Time LTI Direct Realization (LCCDE)'}
            </text>
            {diagramKey === 'bec502-sampling-chain' ? (
              <>
                {['x_a(t)', 'Anti-Alias LPF', 'Sampler Fs', 'DSP H(z)', 'DAC + LPF', 'y_a(t)'].map((blk, i) => (
                  <g key={blk}>
                    <rect x={38 + i * 112} y="70" width="92" height="44" rx="6" fill={i === 3 ? '#0891B2' : i === 0 || i === 5 ? '#F1F5F9' : '#1E3A8A'} stroke="#1E3A8A" />
                    <text x={84 + i * 112} y="96" textAnchor="middle" fill={i === 0 || i === 5 ? '#0B1F3A' : '#FFF'} fontSize="11.5" fontWeight="700">{blk}</text>
                    {i < 5 && <path d={`M${130 + i * 112} 92 L${150 + i * 112} 92`} stroke="#0F172A" strokeWidth="2" markerEnd="url(#arrow)" />}
                  </g>
                ))}
                {/* Spectrum */}
                <line x1="70" y1="255" x2="650" y2="255" stroke="#0F172A" strokeWidth="2" />
                <polygon points="150,255 180,175 210,255" fill="#1D4ED8" opacity="0.25" stroke="#1D4ED8" strokeWidth="2" />
                <polygon points="330,255 360,175 390,255" fill="#06B6D4" opacity="0.3" stroke="#0891B2" strokeWidth="2" />
                <polygon points="510,255 540,175 570,255" fill="#1D4ED8" opacity="0.25" stroke="#1D4ED8" strokeWidth="2" />
                <text x="180" y="274" textAnchor="middle" fontSize="11" fill="#0F172A">0 (Baseband)</text>
                <text x="360" y="274" textAnchor="middle" fontSize="11" fill="#0891B2" fontWeight="700">Fs (&gt;= 2Fm)</text>
                <text x="540" y="274" textAnchor="middle" fontSize="11" fill="#0F172A">2Fs</text>
                <text x="270" y="210" textAnchor="middle" fontSize="11" fill="#059669" fontWeight="700">Guard Band (No Aliasing)</text>
              </>
            ) : (
              <>
                <line x1="60" y1="90" x2="640" y2="90" stroke="#0F172A" strokeWidth="2" />
                <text x="45" y="94" fontSize="13" fontWeight="700" fill="#0B1F3A">x[n]</text>
                <text x="655" y="94" fontSize="13" fontWeight="700" fill="#0B1F3A">y[n]</text>
                <circle cx="360" cy="90" r="14" fill="#0891B2" />
                <text x="360" y="95" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="700">+</text>
                <rect x="175" y="135" width="44" height="36" rx="4" fill="#1E3A8A" />
                <text x="197" y="158" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">z^-1</text>
                <path d="M197 90 L197 135" stroke="#1E3A8A" strokeWidth="2" />
                <path d="M197 171 L197 215 L360 215 L360 104" fill="none" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="260" y="206" fontSize="12" fontWeight="700" fill="#1D4ED8">b1 (Feedforward)</text>
                <rect x="495" y="135" width="44" height="36" rx="4" fill="#0B1F3A" />
                <text x="517" y="158" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">z^-1</text>
                <path d="M517 90 L517 135" stroke="#0B1F3A" strokeWidth="2" />
                <path d="M517 171 L517 215 L370 215" fill="none" stroke="#DC2626" strokeWidth="2" />
                <text x="445" y="206" fontSize="12" fontWeight="700" fill="#DC2626">-a1 (Feedback)</text>
              </>
            )}
          </g>
        );

      case 'bec502-zplane-roc':
      case 'bec502-circular-conv':
      case 'bec502-8pt-fft':
      case 'bec502-fir-structure':
      case 'bec502-iir-bilinear-df2':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {diagramKey === 'bec502-zplane-roc'
                ? 'Complex Z-Plane Unit Circle, Poles/Zeros & Causal ROC'
                : diagramKey === 'bec502-circular-conv'
                ? '4-Point Circular Convolution Concentric Sequence Indexing'
                : diagramKey === 'bec502-8pt-fft'
                ? '8-Point Radix-2 DIT-FFT 3-Stage Butterfly Signal Flow'
                : diagramKey === 'bec502-fir-structure'
                ? 'Folded Linear-Phase FIR Symmetric Realization & Window Spectra'
                : 'Bilinear s-to-z Mapping & Canonic Direct-Form II IIR Biquad'}
            </text>
            {diagramKey === 'bec502-zplane-roc' && (
              <>
                <rect x="60" y="50" width="600" height="230" rx="8" fill="#EFF6FF" />
                <circle cx="360" cy="165" r="78" fill="#FFFFFF" stroke="#0891B2" strokeWidth="2.5" strokeDasharray="5 4" />
                <circle cx="360" cy="165" r="52" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="1.5" />
                <line x1="210" y1="165" x2="510" y2="165" stroke="#334155" strokeWidth="1.5" />
                <line x1="360" y1="60" x2="360" y2="270" stroke="#334155" strokeWidth="1.5" />
                <text x="385" y="135" fill="#DC2626" fontSize="16" fontWeight="700">✕</text>
                <text x="385" y="203" fill="#DC2626" fontSize="16" fontWeight="700">✕</text>
                <circle cx="315" cy="165" r="5" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
                <text x="455" y="90" fill="#1D4ED8" fontSize="12" fontWeight="700">Causal Stable ROC: |z| &gt; |p_max|</text>
                <text x="444" y="160" fill="#0891B2" fontSize="11" fontWeight="700">|z|=1</text>
              </>
            )}
            {diagramKey === 'bec502-8pt-fft' && (
              <>
                {['x[0]', 'x[4]', 'x[2]', 'x[6]', 'x[1]', 'x[5]', 'x[3]', 'x[7]'].map((lbl, i) => (
                  <g key={lbl}>
                    <text x="58" y={68 + i * 28} fontSize="11" fontWeight="700" fill="#0B1F3A">{lbl}</text>
                    <line x1="95" y1={64 + i * 28} x2="625" y2={64 + i * 28} stroke="#CBD5E1" strokeWidth="1.5" />
                    <text x="635" y={68 + i * 28} fontSize="11" fontWeight="700" fill="#0891B2">X[{i}]</text>
                  </g>
                ))}
                {/* Stage 1 butterflies */}
                {[0, 2, 4, 6].map((i) => (
                  <g key={i}>
                    <line x1="130" y1={64 + i * 28} x2="210" y2={64 + (i + 1) * 28} stroke="#1D4ED8" strokeWidth="1.6" />
                    <line x1="130" y1={64 + (i + 1) * 28} x2="210" y2={64 + i * 28} stroke="#0891B2" strokeWidth="1.6" />
                  </g>
                ))}
                {/* Stage 2 butterflies */}
                {[0, 1, 4, 5].map((i) => (
                  <g key={i}>
                    <line x1="270" y1={64 + i * 28} x2="380" y2={64 + (i + 2) * 28} stroke="#1D4ED8" strokeWidth="1.6" />
                    <line x1="270" y1={64 + (i + 2) * 28} x2="380" y2={64 + i * 28} stroke="#0891B2" strokeWidth="1.6" />
                  </g>
                ))}
                {/* Stage 3 butterflies */}
                {[0, 1, 2, 3].map((i) => (
                  <g key={i}>
                    <line x1="440" y1={64 + i * 28} x2="575" y2={64 + (i + 4) * 28} stroke="#1E3A8A" strokeWidth="1.6" />
                    <line x1="440" y1={64 + (i + 4) * 28} x2="575" y2={64 + i * 28} stroke="#06B6D4" strokeWidth="1.6" />
                  </g>
                ))}
                <text x="170" y="294" textAnchor="middle" fontSize="11" fill="#475569">Stage 1 (2-pt)</text>
                <text x="325" y="294" textAnchor="middle" fontSize="11" fill="#475569">Stage 2 (4-pt)</text>
                <text x="508" y="294" textAnchor="middle" fontSize="11" fill="#475569">Stage 3 (8-pt, W_8^r)</text>
              </>
            )}
            {(diagramKey === 'bec502-circular-conv' || diagramKey === 'bec502-fir-structure' || diagramKey === 'bec502-iir-bilinear-df2') && (
              <>
                <rect x="65" y="65" width="240" height="190" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="185" y="95" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B1F3A">
                  {diagramKey === 'bec502-circular-conv' ? 'Concentric Circle Wrap' : diagramKey === 'bec502-fir-structure' ? 'Window Sidelobe Attenuation' : 's-Plane to z-Plane BLT'}
                </text>
                <circle cx="185" cy="175" r="56" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
                <circle cx="185" cy="175" r="34" fill="none" stroke="#0891B2" strokeWidth="2" strokeDasharray="4 3" />
                <text x="185" y="179" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0B1F3A">|z| &lt; 1 / Mod N</text>

                <rect x="355" y="65" width="305" height="190" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="507" y="95" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B1F3A">Signal Flow Realization</text>
                <line x1="380" y1="130" x2="635" y2="130" stroke="#0F172A" strokeWidth="2" markerEnd="url(#arrow)" />
                <rect x="485" y="152" width="44" height="32" rx="4" fill="#1E3A8A" />
                <text x="507" y="172" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">z^-1</text>
                <path d="M507 130 L507 152 M507 184 L507 220 L425 220 L425 130" fill="none" stroke="#0891B2" strokeWidth="2" />
                <text x="507" y="240" textAnchor="middle" fontSize="11" fill="#0E7490" fontWeight="600">Canonic Delay-Sharing Path</text>
              </>
            )}
          </g>
        );

      case 'bec503-matched-filter':
      case 'bec503-qpsk-constellation':
      case 'bec503-huffman-bsc':
      case 'bec503-cyclic-lfsr':
      case 'bec503-viterbi-trellis':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {diagramKey === 'bec503-matched-filter'
                ? 'AWGN Optimum Matched Filter & Correlator Receiver'
                : diagramKey === 'bec503-qpsk-constellation'
                ? 'Gray-Coded QPSK Quadrature Modulator & I/Q Constellation'
                : diagramKey === 'bec503-huffman-bsc'
                ? 'Optimal Huffman Coding Tree & Binary Symmetric Channel'
                : diagramKey === 'bec503-cyclic-lfsr'
                ? 'Systematic Cyclic LFSR Encoder / Syndrome Register'
                : 'Rate 1/2 (K=3) Convolutional Encoder & 4-State Trellis'}
            </text>
            {diagramKey === 'bec503-qpsk-constellation' ? (
              <>
                <rect x="45" y="65" width="330" height="200" rx="8" fill="#F8FAFC" stroke="#1E3A8A" />
                <text x="105" y="170" fontSize="11" fontWeight="700" fill="#0B1F3A">Bits b(t) → S/P</text>
                <rect x="195" y="88" width="120" height="36" rx="5" fill="#1E3A8A" />
                <text x="255" y="110" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">I · cos(ω_c t)</text>
                <rect x="195" y="198" width="120" height="36" rx="5" fill="#0891B2" />
                <text x="255" y="220" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">-Q · sin(ω_c t)</text>
                <circle cx="345" cy="164" r="14" fill="#0B1F3A" />
                <text x="345" y="169" textAnchor="middle" fill="#FFF" fontSize="15">+</text>

                {/* QPSK Constellation */}
                <line x1="430" y1="165" x2="660" y2="165" stroke="#475569" strokeWidth="1.5" />
                <line x1="545" y1="60" x2="545" y2="270" stroke="#475569" strokeWidth="1.5" />
                <circle cx="545" cy="165" r="70" fill="none" stroke="#CBD5E1" strokeDasharray="4 4" />
                {[
                  { x: 595, y: 115, l: '00 (+,+)' },
                  { x: 495, y: 115, l: '01 (-,+)' },
                  { x: 495, y: 215, l: '11 (-,-)' },
                  { x: 595, y: 215, l: '10 (+,-)' },
                ].map((pt) => (
                  <g key={pt.l}>
                    <circle cx={pt.x} cy={pt.y} r="7" fill="#0891B2" stroke="#0B1F3A" strokeWidth="2" />
                    <text x={pt.x} y={pt.y - 12} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0B1F3A">{pt.l}</text>
                  </g>
                ))}
              </>
            ) : diagramKey === 'bec503-viterbi-trellis' ? (
              <>
                {['00', '10', '01', '11'].map((st, r) => (
                  <g key={st}>
                    <text x="65" y={84 + r * 54} fontSize="12" fontWeight="700" fill="#0B1F3A">S={st}</text>
                    {[0, 1, 2, 3].map((col) => (
                      <circle key={col} cx={130 + col * 155} cy={80 + r * 54} r="8" fill="#1D4ED8" />
                    ))}
                  </g>
                ))}
                {/* Solid input=0 & dashed input=1 trellis arcs */}
                {[0, 1, 2].map((c) => (
                  <g key={c}>
                    <line x1={138 + c * 155} y1={80} x2={277 + c * 155} y2={80} stroke="#0B1F3A" strokeWidth="2" />
                    <line x1={138 + c * 155} y1={80} x2={277 + c * 155} y2={134} stroke="#0891B2" strokeWidth="2" strokeDasharray="5 3" />
                    <line x1={138 + c * 155} y1={134} x2={277 + c * 155} y2={188} stroke="#0B1F3A" strokeWidth="2" />
                    <line x1={138 + c * 155} y1={134} x2={277 + c * 155} y2={242} stroke="#0891B2" strokeWidth="2" strokeDasharray="5 3" />
                    <line x1={138 + c * 155} y1={188} x2={277 + c * 155} y2={80} stroke="#0B1F3A" strokeWidth="2" />
                    <line x1={138 + c * 155} y1={242} x2={277 + c * 155} y2={188} stroke="#0B1F3A" strokeWidth="2" />
                  </g>
                ))}
                <text x="360" y="285" textAnchor="middle" fontSize="11" fill="#475569">Solid: Input 0 · Dashed: Input 1 · ACS Survivor Pruning at Every State</text>
              </>
            ) : (
              <>
                <rect x="60" y="85" width="130" height="50" rx="6" fill="#0B1F3A" />
                <text x="125" y="114" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">Input Signal / Stream</text>
                <path d="M190 110 L250 110" stroke="#0891B2" strokeWidth="2.5" markerEnd="url(#arrow)" />
                <rect x="255" y="75" width="185" height="70" rx="6" fill="#1D4ED8" />
                <text x="347" y="106" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">
                  {diagramKey === 'bec503-matched-filter' ? 'Matched Filter h(t)=s(T-t)' : diagramKey === 'bec503-huffman-bsc' ? 'Huffman Tree / DMC' : 'LFSR Division g(X)'}
                </text>
                <text x="347" y="126" textAnchor="middle" fill="#BAE6FD" fontSize="10.5">Optimal ML / Prefix Engine</text>
                <path d="M440 110 L500 110" stroke="#0891B2" strokeWidth="2.5" markerEnd="url(#arrow)" />
                <rect x="505" y="85" width="150" height="50" rx="6" fill="#0891B2" />
                <text x="580" y="114" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">Decision / Output</text>
              </>
            )}
          </g>
        );

      case 'bec515a-agents-peas':
      case 'bec515a-uninformed-search':
      case 'bec515a-astar-logic':
      case 'bec515a-candidate-elim':
      case 'bec515a-mnist-pipeline':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {title}
            </text>
            {diagramKey === 'bec515a-agents-peas' ? (
              <>
                <rect x="48" y="62" width="210" height="196" rx="8" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="153" y="88" textAnchor="middle" fill="#0B1F3A" fontSize="12.5" fontWeight="700">ENVIRONMENT</text>
                <text x="153" y="108" textAnchor="middle" fill="#475569" fontSize="10.5">Observable · Deterministic</text>
                <text x="153" y="124" textAnchor="middle" fill="#475569" fontSize="10.5">Sequential · Dynamic</text>
                <rect x="74" y="150" width="158" height="84" rx="6" fill="#FFFFFF" stroke="#0891B2" strokeWidth="1.5" />
                <text x="153" y="172" textAnchor="middle" fill="#0E7490" fontSize="11.5" fontWeight="700">PEAS Specification</text>
                <text x="153" y="192" textAnchor="middle" fill="#0F172A" fontSize="10.5">Performance · Env</text>
                <text x="153" y="210" textAnchor="middle" fill="#0F172A" fontSize="10.5">Actuators · Sensors</text>

                <rect x="355" y="62" width="315" height="196" rx="8" fill="#F8FAFC" stroke="#0891B2" strokeWidth="1.8" />
                <text x="512" y="88" textAnchor="middle" fill="#0B1F3A" fontSize="12.5" fontWeight="700">RATIONAL AGENT PROGRAM</text>
                <rect x="385" y="105" width="115" height="40" rx="5" fill="#1E3A8A" />
                <text x="442" y="129" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">Sensors</text>
                <rect x="525" y="105" width="120" height="40" rx="5" fill="#0891B2" />
                <text x="585" y="129" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">State / Utility</text>
                <rect x="445" y="185" width="145" height="44" rx="5" fill="#0B1F3A" />
                <text x="517" y="211" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">Actuators (Action)</text>
                <path d="M258 125 L382 125" stroke="#0891B2" strokeWidth="2.4" markerEnd="url(#arrow)" />
                <text x="310" y="114" textAnchor="middle" fill="#0E7490" fontSize="10.5" fontWeight="700">Percepts</text>
                <path d="M500 125 L523 125" stroke="#0F172A" strokeWidth="2" markerEnd="url(#arrow)" />
                <path d="M585 145 L540 183" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#arrow)" />
                <path d="M445 207 L262 207" stroke="#1D4ED8" strokeWidth="2.4" markerEnd="url(#arrow)" />
                <text x="310" y="224" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="700">Actions</text>
              </>
            ) : diagramKey === 'bec515a-uninformed-search' ? (
              <>
                <rect x="52" y="60" width="290" height="205" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="197" y="84" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">State-Space Search Tree</text>
                <circle cx="197" cy="116" r="16" fill="#0B1F3A" />
                <text x="197" y="120" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">S</text>
                <line x1="184" y1="128" x2="125" y2="168" stroke="#1D4ED8" strokeWidth="2" />
                <line x1="210" y1="128" x2="269" y2="168" stroke="#1D4ED8" strokeWidth="2" />
                <circle cx="125" cy="178" r="15" fill="#1D4ED8" />
                <text x="125" y="182" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">A</text>
                <circle cx="269" cy="178" r="15" fill="#1D4ED8" />
                <text x="269" y="182" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">B</text>
                <line x1="115" y1="191" x2="88" y2="226" stroke="#0891B2" strokeWidth="2" />
                <line x1="135" y1="191" x2="162" y2="226" stroke="#0891B2" strokeWidth="2" />
                <circle cx="88" cy="236" r="14" fill="#0891B2" />
                <text x="88" y="240" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">G1</text>
                <circle cx="162" cy="236" r="14" fill="#64748B" />
                <text x="162" y="240" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">C</text>

                <rect x="372" y="60" width="296" height="205" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="520" y="84" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Frontier Queue Policies</text>
                {[
                  { t: 'BFS (FIFO)', s: 'Optimal (unit cost) · O(b^d) mem', c: '#1E3A8A' },
                  { t: 'UCS (Min-Heap g(n))', s: 'Optimal positive costs · O(b^C*/e)', c: '#1D4ED8' },
                  { t: 'DFS / DLS (LIFO)', s: 'O(bm) space · Incomplete in cycles', c: '#475569' },
                  { t: 'IDDFS (Depth 0..d)', s: 'Complete + Optimal + O(bd) space', c: '#0891B2' },
                ].map((q, idx) => (
                  <g key={q.t}>
                    <rect x="390" y={98 + idx * 40} width="260" height="32" rx="5" fill={q.c} />
                    <text x="402" y={118 + idx * 40} fill="#FFF" fontSize="10.5" fontWeight="700">{q.t}: {q.s}</text>
                  </g>
                ))}
              </>
            ) : diagramKey === 'bec515a-astar-logic' ? (
              <>
                <rect x="48" y="62" width="295" height="198" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="195" y="86" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">A* Best-First: f(n) = g(n) + h(n)</text>
                <rect x="75" y="106" width="240" height="42" rx="6" fill="#1E3A8A" />
                <text x="195" y="131" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">Admissible: 0 ≤ h(n) ≤ h*(n)</text>
                <rect x="75" y="164" width="240" height="42" rx="6" fill="#0891B2" />
                <text x="195" y="189" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">Consistent: h(n) ≤ c(n,a,n&apos;) + h(n&apos;)</text>
                <text x="195" y="236" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="600">Guaranteed Optimal Path via Graph Search</text>

                <rect x="372" y="62" width="300" height="198" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="522" y="86" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Knowledge-Based Agent (KB + Entailment)</text>
                <rect x="400" y="106" width="244" height="44" rx="6" fill="#0B1F3A" />
                <text x="522" y="132" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">KB (Propositional Sentences / CNF)</text>
                <path d="M522 150 L522 178" stroke="#0891B2" strokeWidth="2.2" markerEnd="url(#arrow)" />
                <rect x="400" y="182" width="244" height="48" rx="6" fill="#1D4ED8" />
                <text x="522" y="203" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">Inference Engine: KB ⊨ α</text>
                <text x="522" y="220" textAnchor="middle" fill="#BAE6FD" fontSize="10">Resolution · Forward/Backward Chaining</text>
              </>
            ) : diagramKey === 'bec515a-candidate-elim' ? (
              <>
                <rect x="52" y="60" width="616" height="205" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <rect x="175" y="76" width="370" height="40" rx="6" fill="#0B1F3A" />
                <text x="360" y="101" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">
                  General Boundary G: {'{ (?, ?, ?, ?, ?, ?) }'}
                </text>
                <rect x="200" y="138" width="320" height="52" rx="6" fill="#ECFEFF" stroke="#0891B2" strokeWidth="2" />
                <text x="360" y="160" textAnchor="middle" fill="#0E7490" fontSize="12" fontWeight="700">
                  Version Space VS_H,D = {'{ h ∈ H | Consistent(h, D) }'}
                </text>
                <text x="360" y="178" textAnchor="middle" fill="#334155" fontSize="10.5">
                  + Positive updates generalize S · - Negative updates specialize G
                </text>
                <rect x="175" y="210" width="370" height="40" rx="6" fill="#1D4ED8" />
                <text x="360" y="235" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">
                  Specific Boundary S (Find-S): {'{ (∅, ∅, ∅, ∅, ∅, ∅) }'}
                </text>
              </>
            ) : (
              <>
                {[
                  { t: 'Frame & Split', s: 'Stratified Train/Test', c: '#0B1F3A' },
                  { t: 'Prepare', s: 'Impute + Scale Pipeline', c: '#1E3A8A' },
                  { t: 'Train & CV', s: 'k-Fold Cross-Validation', c: '#1D4ED8' },
                  { t: 'Evaluate', s: 'Confusion Matrix / PR / ROC', c: '#0891B2' },
                ].map((blk, i) => (
                  <g key={blk.t}>
                    <rect x={44 + i * 165} y="74" width="138" height="60" rx="6" fill={blk.c} />
                    <text x={113 + i * 165} y="100" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">{blk.t}</text>
                    <text x={113 + i * 165} y="118" textAnchor="middle" fill="#E0F2FE" fontSize="9.5">{blk.s}</text>
                    {i < 3 && <path d={`M${182 + i * 165} 104 L${206 + i * 165} 104`} stroke="#0891B2" strokeWidth="2" markerEnd="url(#arrow)" />}
                  </g>
                ))}
                <rect x="65" y="162" width="265" height="98" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
                <text x="197" y="186" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700">2x2 Confusion Matrix</text>
                <text x="197" y="210" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">[ TN  |  FP ]</text>
                <text x="197" y="232" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">[ FN  |  TP ]</text>
                <rect x="365" y="162" width="290" height="98" rx="8" fill="#EFF6FF" stroke="#0891B2" />
                <text x="510" y="188" textAnchor="middle" fill="#0B1F3A" fontSize="11.5" fontWeight="700">Precision / Recall / ROC-AUC</text>
                <text x="510" y="214" textAnchor="middle" fill="#0E7490" fontSize="10.5" fontWeight="600">Precision = TP/(TP+FP) · Recall = TP/(TP+FN)</text>
                <text x="510" y="236" textAnchor="middle" fill="#334155" fontSize="10.5">OvR &amp; OvO Multiclass · Multi-label Outputs</text>
              </>
            )}
          </g>
        );

      case 'becl504-sampling-pam':
      case 'becl504-tdm-waveforms':
      case 'becl504-ask-fsk-bpsk':
      case 'becl504-pcm-dpcm':
      case 'becl504-delta-mod':
      case 'becl504-linecode-eye':
      case 'becl504-ber-simulation':
      case 'becl504-coding-gain':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {title}
            </text>
            {/* Lab oscilloscope grid */}
            <rect x="60" y="52" width="600" height="218" rx="8" fill="#09111E" stroke="#1E3A8A" strokeWidth="2" />
            {[1, 2, 3, 4, 5].map((i) => (
              <line key={`h-${i}`} x1="60" y1={52 + i * 36} x2="660" y2={52 + i * 36} stroke="#1E293B" strokeWidth="1" />
            ))}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <line key={`v-${i}`} x1={60 + i * 60} y1="52" x2={60 + i * 60} y2="270" stroke="#1E293B" strokeWidth="1" />
            ))}
            {/* Reference Waveform */}
            <path
              d="M80 120 Q140 60 200 120 T320 120 T440 120 T560 120 T640 120"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.5"
            />
            {/* Digital / Staircase / Modulated Trace */}
            <path
              d="M80 215 L140 215 L140 175 L200 175 L200 215 L260 215 L260 175 L380 175 L380 215 L440 215 L440 175 L560 175 L560 215 L640 215"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.5"
            />
            <text x="82" y="75" fill="#22D3EE" fontSize="11" fontWeight="700">CH1: Analog / Envelope Trace</text>
            <text x="82" y="254" fill="#93C5FD" fontSize="11" fontWeight="700">CH2: Digital / Modulated / Staircase Trace</text>
          </g>
        );

      case 'bec515b-threshold-logic':
      case 'bec515b-fault-testing':
      case 'bec515b-mealy-moore':
      case 'bec515b-implication-table':
      case 'bec515b-lossless-memory':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {title}
            </text>
            {diagramKey === 'bec515b-threshold-logic' ? (
              <>
                {[
                  { y: 80, lbl: 'x1 · w1' },
                  { y: 155, lbl: 'x2 · w2' },
                  { y: 230, lbl: 'xn · wn' },
                ].map((inp) => (
                  <g key={inp.lbl}>
                    <rect x="60" y={inp.y - 18} width="105" height="36" rx="5" fill="#0B1F3A" />
                    <text x="112" y={inp.y + 4} textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">{inp.lbl}</text>
                    <path d={`M165 ${inp.y} L280 155`} stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#arrow)" />
                  </g>
                ))}
                <circle cx="315" cy="155" r="36" fill="#1D4ED8" stroke="#0B1F3A" strokeWidth="2" />
                <text x="315" y="152" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="700">Σ wᵢxᵢ</text>
                <text x="315" y="168" textAnchor="middle" fill="#BAE6FD" fontSize="10.5">Weighted Sum</text>
                <path d="M351 155 L425 155" stroke="#0891B2" strokeWidth="2.4" markerEnd="url(#arrow)" />
                <rect x="430" y="105" width="140" height="100" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="2" />
                <text x="500" y="142" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Threshold T</text>
                <text x="500" y="164" textAnchor="middle" fill="#0E7490" fontSize="11" fontWeight="600">Σ ≥ T → f = 1</text>
                <text x="500" y="184" textAnchor="middle" fill="#475569" fontSize="11">Σ &lt; T → f = 0</text>
                <path d="M570 155 L625 155" stroke="#0891B2" strokeWidth="2.4" markerEnd="url(#arrow)" />
                <text x="646" y="160" fill="#0B1F3A" fontSize="13" fontWeight="700">f(X)</text>
              </>
            ) : diagramKey === 'bec515b-lossless-memory' ? (
              <>
                <rect x="52" y="65" width="285" height="190" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="194" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Finite-Memory / Definite Machine</text>
                <rect x="82" y="114" width="225" height="44" rx="5" fill="#1E3A8A" />
                <text x="194" y="140" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">Shift Register: Last μ Inputs &amp; Outputs</text>
                <rect x="82" y="178" width="225" height="44" rx="5" fill="#0891B2" />
                <text x="194" y="204" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">No Autonomous Feedback Loops</text>

                <rect x="372" y="65" width="295" height="190" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="519" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Information Lossless Order μ (ILF)</text>
                <rect x="400" y="122" width="102" height="46" rx="5" fill="#0B1F3A" />
                <text x="451" y="149" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">Encoder M</text>
                <path d="M502 145 L536 145" stroke="#0891B2" strokeWidth="2.2" markerEnd="url(#arrow)" />
                <rect x="540" y="122" width="104" height="46" rx="5" fill="#1D4ED8" />
                <text x="592" y="149" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">Inverse M⁻¹</text>
                <text x="519" y="204" textAnchor="middle" fill="#0E7490" fontSize="10.5" fontWeight="700">Testing Table: No Ambiguous Predecessors</text>
                <text x="519" y="224" textAnchor="middle" fill="#334155" fontSize="10.5">Unique Input Reconstruction in ≤ μ Steps</text>
              </>
            ) : diagramKey === 'bec515b-mealy-moore' ? (
              <>
                <rect x="40" y="55" width="300" height="215" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="190" y="78" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Mealy 101 Detector (3 States)</text>
                {[{ x: 95, l: 'S0' }, { x: 190, l: 'S1' }, { x: 285, l: 'S2' }].map((s) => (
                  <g key={s.l}>
                    <circle cx={s.x} cy="160" r="24" fill="#1D4ED8" />
                    <text x={s.x} y="165" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">{s.l}</text>
                  </g>
                ))}
                <path d="M119 152 L166 152" stroke="#0891B2" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="142" y="144" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0E7490">1/0</text>
                <path d="M214 152 L261 152" stroke="#0891B2" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="237" y="144" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0E7490">0/0</text>
                <path d="M275 182 Q237 225 200 182" fill="none" stroke="#DC2626" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="237" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">1/1 (Detect!)</text>

                <rect x="375" y="55" width="305" height="215" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="527" y="78" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Moore 101 Detector (4 States)</text>
                {[
                  { x: 420, y: 155, l: 'S0/0', c: '#0B1F3A' },
                  { x: 492, y: 155, l: 'S1/0', c: '#1E3A8A' },
                  { x: 564, y: 155, l: 'S2/0', c: '#1D4ED8' },
                  { x: 636, y: 155, l: 'S3/1', c: '#0891B2' },
                ].map((s, idx) => (
                  <g key={s.l}>
                    <circle cx={s.x} cy={s.y} r="23" fill={s.c} />
                    <text x={s.x} y={s.y + 4} textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">{s.l}</text>
                    {idx < 3 && <path d={`M${s.x + 23} 155 L${s.x + 49} 155`} stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arrow)" />}
                  </g>
                ))}
                <text x="527" y="232" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
                  Output encoded inside State Circle (Glitch-Free)
                </text>
              </>
            ) : (
              <>
                <rect x="65" y="65" width="250" height="190" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="190" y="95" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">
                  {diagramKey === 'bec515b-implication-table' ? 'Implication Graph & Closed Partitions' : 'Boolean Difference dF/dxᵢ = 1'}
                </text>
                {[0, 1, 2].map((r) =>
                  [0, 1, 2].map((c) =>
                    c <= r ? (
                      <rect key={`${r}-${c}`} x={110 + c * 52} y={115 + r * 40} width="46" height="34" rx="4" fill={r === c ? '#0891B2' : '#E2E8F0'} stroke="#64748B" />
                    ) : null
                  )
                )}
                <rect x="355" y="65" width="300" height="190" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="505" y="102" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">
                  {diagramKey === 'bec515b-implication-table' ? 'SIC Flow Table & Serial/Parallel Decomp' : 'SA0 / SA1 Path Sensitization'}
                </text>
                <rect x="385" y="128" width="90" height="44" rx="6" fill="#0B1F3A" />
                <text x="430" y="155" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">
                  {diagramKey === 'bec515b-implication-table' ? 'Partition π₁' : 'Activate'}
                </text>
                <path d="M475 150 L535 150" stroke="#0891B2" strokeWidth="2.5" markerEnd="url(#arrow)" />
                <rect x="540" y="128" width="90" height="44" rx="6" fill="#0891B2" />
                <text x="585" y="155" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">
                  {diagramKey === 'bec515b-implication-table' ? 'Partition π₂' : 'Propagate'}
                </text>
                <text x="505" y="218" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
                  {diagramKey === 'bec515b-implication-table' ? 'π₁·π₂ = 0 -> Parallel / Serial Machine Split' : 'Non-controlling side inputs (AND=1, OR=0)'}
                </text>
              </>
            )}
          </g>
        );

      case 'bec515c-memory-bigo':
      case 'bec515c-stack-queue':
      case 'bec515c-linked-lists':
      case 'bec515c-bst-avl':
      case 'bec515c-graph-hash':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {title}
            </text>
            {diagramKey === 'bec515c-memory-bigo' ? (
              <>
                <rect x="48" y="60" width="145" height="195" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="120" y="84" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">STACK FRAME</text>
                <rect x="68" y="110" width="105" height="36" rx="4" fill="#1E3A8A" />
                <text x="120" y="132" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">int* ptr = 0x4A00</text>
                <rect x="240" y="60" width="165" height="195" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="322" y="84" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">HEAP (new int[3])</text>
                <rect x="258" y="110" width="128" height="44" rx="4" fill="#0891B2" />
                <text x="322" y="136" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">[ 10 | 20 | 30 ]</text>
                <path d="M173 128 L254 128" stroke="#0F172A" strokeWidth="2.2" markerEnd="url(#arrow)" />

                {/* Big-O Curves */}
                <line x1="450" y1="250" x2="670" y2="250" stroke="#334155" strokeWidth="2" />
                <line x1="450" y1="250" x2="450" y2="65" stroke="#334155" strokeWidth="2" />
                <path d="M450 245 Q510 230 560 75" fill="none" stroke="#DC2626" strokeWidth="2.5" />
                <path d="M450 245 Q555 205 655 110" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
                <path d="M450 245 Q555 230 660 222" fill="none" stroke="#0891B2" strokeWidth="2.5" />
                <text x="572" y="85" fontSize="10.5" fontWeight="700" fill="#DC2626">O(n²)</text>
                <text x="615" y="112" fontSize="10.5" fontWeight="700" fill="#1D4ED8">O(n log n)</text>
                <text x="618" y="212" fontSize="10.5" fontWeight="700" fill="#0891B2">O(log n)</text>
              </>
            ) : diagramKey === 'bec515c-linked-lists' ? (
              <>
                <text x="60" y="96" fontSize="12" fontWeight="700" fill="#0B1F3A">SLL:</text>
                {[0, 1, 2].map((i) => (
                  <g key={`sll-${i}`}>
                    <rect x={120 + i * 175} y="72" width="115" height="40" rx="5" fill="#1E3A8A" />
                    <line x1={188 + i * 175} y1="72" x2={188 + i * 175} y2="112" stroke="#93C5FD" />
                    <text x={154 + i * 175} y="96" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">{(i + 1) * 10}</text>
                    <text x={212 + i * 175} y="96" textAnchor="middle" fill="#BAE6FD" fontSize="10">{i === 2 ? 'null' : 'next'}</text>
                    {i < 2 && <path d={`M${235 + i * 175} 92 L${292 + i * 175} 92`} stroke="#0891B2" strokeWidth="2.2" markerEnd="url(#arrow)" />}
                  </g>
                ))}
                <text x="60" y="198" fontSize="12" fontWeight="700" fill="#0B1F3A">DLL:</text>
                {[0, 1, 2].map((i) => (
                  <g key={`dll-${i}`}>
                    <rect x={120 + i * 185} y="172" width="132" height="44" rx="5" fill="#0891B2" />
                    <line x1={160 + i * 185} y1="172" x2={160 + i * 185} y2="216" stroke="#CFFAFE" />
                    <line x1={212 + i * 185} y1="172" x2={212 + i * 185} y2="216" stroke="#CFFAFE" />
                    <text x={140 + i * 185} y="198" textAnchor="middle" fill="#FFF" fontSize="9.5">prev</text>
                    <text x={186 + i * 185} y="198" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">{(i + 1) * 10}</text>
                    <text x={232 + i * 185} y="198" textAnchor="middle" fill="#FFF" fontSize="9.5">next</text>
                    {i < 2 && (
                      <>
                        <path d={`M${252 + i * 185} 186 L${302 + i * 185} 186`} stroke="#0B1F3A" strokeWidth="1.8" markerEnd="url(#arrow)" />
                        <path d={`M${302 + i * 185} 204 L${252 + i * 185} 204`} stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#arrow)" />
                      </>
                    )}
                  </g>
                ))}
                <text x="360" y="262" textAnchor="middle" fontSize="11" fill="#475569">Non-contiguous Heap Nodes: O(1) Pointer Rewiring vs. O(n) Traversal</text>
              </>
            ) : diagramKey === 'bec515c-bst-avl' ? (
              <>
                <rect x="45" y="58" width="260" height="205" rx="8" fill="#FEF2F2" stroke="#DC2626" />
                <text x="175" y="82" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700">Skewed RR Imbalance (BF=-2)</text>
                {[{ x: 110, y: 115, v: '10', bf: '-2' }, { x: 170, y: 168, v: '20', bf: '-1' }, { x: 230, y: 221, v: '30', bf: '0' }].map((n, i) => (
                  <g key={n.v}>
                    {i < 2 && <line x1={n.x} y1={n.y} x2={n.x + 60} y2={n.y + 53} stroke="#991B1B" strokeWidth="2" />}
                    <circle cx={n.x} cy={n.y} r="18" fill="#DC2626" />
                    <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">{n.v}</text>
                    <text x={n.x + 28} y={n.y + 4} fill="#991B1B" fontSize="10" fontWeight="700">BF={n.bf}</text>
                  </g>
                ))}
                <path d="M322 162 L392 162" stroke="#0891B2" strokeWidth="3" markerEnd="url(#arrow)" />
                <text x="357" y="148" textAnchor="middle" fill="#0E7490" fontSize="11" fontWeight="700">RR Left</text>
                <text x="357" y="182" textAnchor="middle" fill="#0E7490" fontSize="11" fontWeight="700">Rotate</text>

                <rect x="410" y="58" width="265" height="205" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="542" y="82" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Balanced AVL Tree (|BF| &lt;= 1)</text>
                <line x1="542" y1="130" x2="472" y2="205" stroke="#1E3A8A" strokeWidth="2.2" />
                <line x1="542" y1="130" x2="612" y2="205" stroke="#1E3A8A" strokeWidth="2.2" />
                <circle cx="542" cy="130" r="22" fill="#0891B2" />
                <text x="542" y="135" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">20 (0)</text>
                <circle cx="472" cy="205" r="20" fill="#1E3A8A" />
                <text x="472" y="209" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">10</text>
                <circle cx="612" cy="205" r="20" fill="#1E3A8A" />
                <text x="612" y="209" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">30</text>
              </>
            ) : (
              <>
                <rect x="55" y="65" width="275" height="190" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="192" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">
                  {diagramKey === 'bec515c-stack-queue' ? 'LIFO Stack (top)' : 'Graph BFS Queue Order'}
                </text>
                {[0, 1, 2].map((i) => (
                  <rect key={i} x="115" y={115 + i * 38} width="155" height="32" rx="4" fill={i === 0 ? '#0891B2' : '#1E3A8A'} />
                ))}
                <text x="192" y="136" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">Top / Front Element</text>
                <rect x="375" y="65" width="285" height="190" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="517" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">
                  {diagramKey === 'bec515c-stack-queue' ? 'Modulo Ring Buffer (rear+1)%N' : 'Hash Buckets & Chaining'}
                </text>
                <circle cx="517" cy="175" r="54" fill="none" stroke="#1D4ED8" strokeWidth="6" strokeDasharray="24 6" />
                <text x="517" y="179" textAnchor="middle" fill="#0B1F3A" fontSize="11" fontWeight="700">O(1) Wrap / Lookup</text>
              </>
            )}
          </g>
        );

      case 'bec515d-geo-transponder':
      case 'bec515d-link-budget':
      case 'bec515d-multiple-access':
      case 'bec515d-optical-tir':
      case 'bec515d-wdm-edfa':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {title}
            </text>
            {diagramKey === 'bec515d-geo-transponder' ? (
              <>
                <ellipse cx="185" cy="165" rx="135" ry="72" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="5 3" />
                <circle cx="135" cy="165" r="24" fill="#0B1F3A" />
                <text x="135" y="169" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="700">Earth</text>
                <circle cx="320" cy="165" r="9" fill="#0891B2" />
                <text x="295" y="148" fill="#0E7490" fontSize="10.5" fontWeight="700">Apogee</text>
                <text x="58" y="148" fill="#1D4ED8" fontSize="10.5" fontWeight="700">Perigee</text>

                <rect x="355" y="68" width="320" height="190" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="515" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">6 / 4 GHz Bent-Pipe Transponder</text>
                {['LNA', 'Mixer (LO 2.225G)', 'TWTA HPA'].map((blk, i) => (
                  <g key={blk}>
                    <rect x={375 + i * 100} y="135" width="84" height="44" rx="5" fill={i === 1 ? '#0891B2' : '#1E3A8A'} />
                    <text x={417 + i * 100} y="161" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">{blk}</text>
                    {i < 2 && <path d={`M${459 + i * 100} 157 L${474 + i * 100} 157`} stroke="#0F172A" strokeWidth="1.8" markerEnd="url(#arrow)" />}
                  </g>
                ))}
                <text x="515" y="218" textAnchor="middle" fill="#475569" fontSize="11">GEO Radius a = 42,164 km · Altitude h = 35,786 km</text>
              </>
            ) : diagramKey === 'bec515d-optical-tir' ? (
              <>
                <rect x="195" y="72" width="465" height="175" rx="4" fill="#E2E8F0" stroke="#475569" />
                <rect x="195" y="114" width="465" height="90" fill="#ECFEFF" stroke="#0891B2" strokeWidth="2" />
                <text x="612" y="98" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Cladding (n₂)</text>
                <text x="612" y="163" textAnchor="middle" fill="#0E7490" fontSize="12" fontWeight="700">Core (n₁ &gt; n₂)</text>
                {/* Acceptance Cone & TIR Zig-Zag Ray */}
                <polygon points="75,92 195,159 75,226" fill="#06B6D4" opacity="0.2" />
                <line x1="75" y1="159" x2="645" y2="159" stroke="#64748B" strokeDasharray="5 4" />
                <polyline points="85,105 195,159 310,114 430,204 545,114 640,185" fill="none" stroke="#1D4ED8" strokeWidth="2.8" />
                <text x="122" y="112" fill="#0B1F3A" fontSize="11" fontWeight="700">θ_a</text>
                <text x="310" y="102" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">TIR (φ &gt; φ_c)</text>
                <text x="360" y="275" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600">
                  NA = sin(θ_a) = √(n₁² - n₂²) · Single-Mode Cutoff: V &lt; 2.405
                </text>
              </>
            ) : diagramKey === 'bec515d-wdm-edfa' ? (
              <>
                {['LD λ₁', 'LD λ₂', 'LD λₙ'].map((ld, i) => (
                  <g key={ld}>
                    <rect x="48" y={70 + i * 62} width="76" height="36" rx="5" fill="#0B1F3A" />
                    <text x="86" y={92 + i * 62} textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">{ld}</text>
                    <line x1="124" y1={88 + i * 62} x2="178" y2="150" stroke="#0891B2" strokeWidth="2" />
                  </g>
                ))}
                <rect x="178" y="96" width="84" height="108" rx="6" fill="#1D4ED8" />
                <text x="220" y="148" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">WDM</text>
                <text x="220" y="164" textAnchor="middle" fill="#BAE6FD" fontSize="10.5">MUX</text>
                <line x1="262" y1="150" x2="345" y2="150" stroke="#0891B2" strokeWidth="3" markerEnd="url(#arrow)" />
                <text x="303" y="138" textAnchor="middle" fill="#0B1F3A" fontSize="10" fontWeight="700">SMF 80km</text>

                <rect x="350" y="114" width="110" height="72" rx="6" fill="#0891B2" />
                <text x="405" y="146" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">EDFA</text>
                <text x="405" y="164" textAnchor="middle" fill="#ECFEFF" fontSize="10">980nm Pump</text>
                <line x1="460" y1="150" x2="520" y2="150" stroke="#0891B2" strokeWidth="3" markerEnd="url(#arrow)" />
                <rect x="524" y="96" width="84" height="108" rx="6" fill="#1E3A8A" />
                <text x="566" y="148" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">DEMUX</text>
                <text x="566" y="164" textAnchor="middle" fill="#BAE6FD" fontSize="10">PIN/APD</text>
              </>
            ) : (
              <>
                <rect x="55" y="75" width="145" height="60" rx="6" fill="#0B1F3A" />
                <text x="127" y="109" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">
                  {diagramKey === 'bec515d-link-budget' ? 'Solar/AOCS/TT&C' : 'ITU Bands (L..Ka)'}
                </text>
                <path d="M200 105 L265 105" stroke="#0891B2" strokeWidth="2.5" markerEnd="url(#arrow)" />
                <rect x="270" y="75" width="165" height="60" rx="6" fill="#1D4ED8" />
                <text x="352" y="109" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">
                  {diagramKey === 'bec515d-link-budget' ? 'RF Transponder Bus' : 'Bent-Pipe / OBP'}
                </text>
                <path d="M435 105 L500 105" stroke="#0891B2" strokeWidth="2.5" markerEnd="url(#arrow)" />
                <rect x="505" y="75" width="160" height="60" rx="6" fill="#0891B2" />
                <text x="585" y="109" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">
                  {diagramKey === 'bec515d-link-budget' ? 'Earth Station G/T' : 'INSAT / DTH / VSAT'}
                </text>
                <rect x="55" y="165" width="610" height="90" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
                <text x="360" y="215" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="600">
                  {diagramKey === 'bec515d-link-budget'
                    ? 'T_s = T_ant + (L_f - 1)T_0 + L_f T_LNA  |  Step-Track & Monopulse Tracking'
                    : 'FSS (6/4 GHz C) · BSS/DTH (14/12 GHz Ku) · Ka HTS (30/20 GHz) · INTELSAT / GSAT'}
                </text>
              </>
            )}
          </g>
        );

      case 'besk508-ecosystem-sdg':
      case 'besk508-energy-carbon':
      case 'besk508-pollution-waste':
      case 'besk508-global-issues':
      case 'besk508-legislation':
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {title}
            </text>
            {diagramKey === 'besk508-ecosystem-sdg' ? (
              <>
                {[
                  { t: 'Producers', s: 'Solar -> Biomass (100%)', c: '#059669' },
                  { t: 'Herbivores', s: 'Primary (10%)', c: '#0891B2' },
                  { t: 'Carnivores', s: 'Secondary (1%)', c: '#1D4ED8' },
                  { t: 'Decomposers', s: 'Nutrient Cycling', c: '#0B1F3A' },
                ].map((lvl, idx) => (
                  <g key={lvl.t}>
                    <rect x="52" y={62 + idx * 52} width="265" height="40" rx="6" fill={lvl.c} />
                    <text x="184" y={86 + idx * 52} textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">
                      {lvl.t}: {lvl.s}
                    </text>
                  </g>
                ))}
                <rect x="355" y="62" width="315" height="196" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="512" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12.5" fontWeight="700">3 Pillars of Sustainability &amp; SDGs</text>
                <circle cx="465" cy="155" r="42" fill="#059669" opacity="0.22" stroke="#059669" strokeWidth="2" />
                <circle cx="555" cy="155" r="42" fill="#0891B2" opacity="0.22" stroke="#0891B2" strokeWidth="2" />
                <circle cx="510" cy="205" r="42" fill="#1D4ED8" opacity="0.22" stroke="#1D4ED8" strokeWidth="2" />
                <text x="452" y="150" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">Planet</text>
                <text x="568" y="150" textAnchor="middle" fill="#0E7490" fontSize="10.5" fontWeight="700">People</text>
                <text x="510" y="216" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="700">Profit</text>
              </>
            ) : diagramKey === 'besk508-energy-carbon' ? (
              <>
                <rect x="48" y="64" width="290" height="194" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="193" y="90" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Clean Energy Grid Transition</text>
                {['Solar PV & CSP', 'Wind & Tidal', 'Biomass / Hydro', 'Green H₂ + OTEC'].map((e, i) => (
                  <g key={e}>
                    <rect x="74" y={104 + i * 36} width="238" height="28" rx="4" fill={i % 2 === 0 ? '#0891B2' : '#1D4ED8'} />
                    <text x="193" y={122 + i * 36} textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">{e}</text>
                  </g>
                ))}
                <rect x="372" y="64" width="298" height="194" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="521" y="90" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Carbon Trading &amp; Net-Zero</text>
                <rect x="398" y="114" width="246" height="44" rx="5" fill="#0B1F3A" />
                <text x="521" y="140" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">1 Carbon Credit = 1 Tonne CO₂e</text>
                <rect x="398" y="176" width="246" height="54" rx="5" fill="#FFFFFF" stroke="#0891B2" />
                <text x="521" y="200" textAnchor="middle" fill="#0E7490" fontSize="11" fontWeight="700">Cap-and-Trade + CDM + Solar Grid</text>
                <text x="521" y="218" textAnchor="middle" fill="#475569" fontSize="10">India Net-Zero Target: 2070</text>
              </>
            ) : diagramKey === 'besk508-pollution-waste' ? (
              <>
                {[
                  { t: 'Yellow Bag', s: 'Infectious / Incinerate', c: '#CA8A04' },
                  { t: 'Red Bag', s: 'Recyclable Plastics', c: '#DC2626' },
                  { t: 'White Box', s: 'Metallic Sharps', c: '#475569' },
                  { t: 'Blue Bin', s: 'Glassware', c: '#1D4ED8' },
                ].map((b, i) => (
                  <g key={b.t}>
                    <rect x={50 + i * 158} y="66" width="142" height="72" rx="6" fill={b.c} />
                    <text x={121 + i * 158} y="96" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">{b.t}</text>
                    <text x={121 + i * 158} y="116" textAnchor="middle" fill="#F8FAFC" fontSize="10">{b.s}</text>
                  </g>
                ))}
                <rect x="50" y="164" width="618" height="96" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="359" y="192" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">
                  Wastewater Treatment Train &amp; E-Waste Urban Mining (EPR)
                </text>
                <text x="359" y="218" textAnchor="middle" fill="#0E7490" fontSize="11" fontWeight="600">
                  Primary Screening → Secondary Activated Sludge (BOD↓) → Tertiary UV/RO
                </text>
                <text x="359" y="240" textAnchor="middle" fill="#334155" fontSize="10.5">
                  ESP Scrubbers (PM₂.₅) · RoHS Pb/Cd/Hg Limits · Certified PCB Au/Cu Recovery
                </text>
              </>
            ) : diagramKey === 'besk508-global-issues' ? (
              <>
                <rect x="48" y="64" width="190" height="186" rx="8" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.8" />
                <text x="143" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Acid Rain (pH &lt; 5.6)</text>
                <text x="143" y="124" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">SO₂ + H₂O → H₂SO₄</text>
                <text x="143" y="148" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">NOₓ + H₂O → HNO₃</text>
                <text x="143" y="188" textAnchor="middle" fill="#475569" fontSize="10.5">Normal Rain pH ≈ 5.6</text>

                <rect x="264" y="64" width="190" height="186" rx="8" fill="#EFF6FF" stroke="#0891B2" strokeWidth="1.8" />
                <text x="359" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Ozone &amp; Climate</text>
                <text x="359" y="124" textAnchor="middle" fill="#0E7490" fontSize="11" fontWeight="700">Cl· + O₃ → ClO· + O₂</text>
                <text x="359" y="148" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="600">Montreal Protocol (CFCs)</text>
                <text x="359" y="188" textAnchor="middle" fill="#334155" fontSize="10.5">CO₂/CH₄ · Paris Agreement</text>

                <rect x="480" y="64" width="192" height="186" rx="8" fill="#F8FAFC" stroke="#059669" strokeWidth="1.8" />
                <text x="576" y="92" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontWeight="700">Water &amp; Toxicology</text>
                <text x="576" y="124" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">F⁻ Limit: 1.5 mg/L</text>
                <text x="576" y="148" textAnchor="middle" fill="#065F46" fontSize="10.5">Nalgonda Alum + Lime</text>
                <text x="576" y="188" textAnchor="middle" fill="#334155" fontSize="10.5">Radon-222 · LD50 · R&amp;R</text>
              </>
            ) : (
              <>
                {[
                  { y: '1974', t: 'Water Act', s: 'CPCB & SPCBs Established', c: '#0B1F3A' },
                  { y: '1981', t: 'Air Act (+1987 Noise)', s: 'Stack & Ambient Limits', c: '#1E3A8A' },
                  { y: '1986', t: 'EPA Umbrella Act', s: 'Central Coordination + EIA', c: '#1D4ED8' },
                  { y: '2016', t: 'SWM & BMW Rules', s: 'Wet/Dry/Haz · 4-Color Bags', c: '#0891B2' },
                  { y: '2022', t: 'E-Waste Rules', s: 'Digital EPR + Solar PV', c: '#059669' },
                ].map((act, i) => (
                  <g key={act.t}>
                    <rect x={42 + i * 130} y="82" width="116" height="118" rx="7" fill={act.c} />
                    <text x={100 + i * 130} y="112" textAnchor="middle" fill="#BAE6FD" fontSize="13" fontWeight="700">{act.y}</text>
                    <text x={100 + i * 130} y="138" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="700">{act.t}</text>
                    <text x={100 + i * 130} y="168" textAnchor="middle" fill="#E2E8F0" fontSize="9.5">{act.s}</text>
                    {i < 4 && <path d={`M${158 + i * 130} 141 L${170 + i * 130} 141`} stroke="#0F172A" strokeWidth="2" markerEnd="url(#arrow)" />}
                  </g>
                ))}
                <text x="360" y="244" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">
                  Statutory Compliance Stack: Consent to Establish (CTE) → Consent to Operate (CTO) → CPCB EPR Portal
                </text>
              </>
            )}
          </g>
        );

      default:
        return (
          <g>
            <text x="360" y="30" textAnchor="middle" fill="#0B1F3A" fontSize="15" fontWeight="700">
              {title}
            </text>
            <rect x="65" y="62" width="165" height="64" rx="8" fill="#0B1F3A" />
            <text x="147" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">Input / Source Stage</text>
            <path d="M230 94 L275 94" stroke="#0891B2" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <rect x="280" y="62" width="175" height="64" rx="8" fill="#1D4ED8" />
            <text x="367" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">Processing / Channel</text>
            <path d="M455 94 L500 94" stroke="#0891B2" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <rect x="505" y="62" width="150" height="64" rx="8" fill="#0891B2" />
            <text x="580" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">Output / Decision</text>
            <rect x="65" y="155" width="590" height="108" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <path d="M95 225 Q185 165 275 215 T455 195 T625 215" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
            <path d="M95 235 L210 235 L210 185 L340 185 L340 235 L490 235 L490 185 L625 185" fill="none" stroke="#0891B2" strokeWidth="2" strokeDasharray="5 3" />
            <text x="360" y="252" textAnchor="middle" fill="#475569" fontSize="11">Technical Block &amp; Response Schematic</text>
          </g>
        );
    }
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 720 310"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className="w-full h-auto bg-white rounded-lg"
    >
      <title>{title}</title>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0891B2" />
        </marker>
      </defs>
      {renderScene()}
    </svg>
  );
}
