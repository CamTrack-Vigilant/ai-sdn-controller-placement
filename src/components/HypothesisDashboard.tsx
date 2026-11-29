import React, { useState } from 'react';
import { RESEARCH_HYPOTHESES, LITERATURE_REFERENCES } from '../data/benchmarkDatasets';
import { UnizuluOfficialSeal } from './UnizuluLogo';
import { UnizuluWaveSvgBackground } from './UnizuluOfficialWave';

const RUBRIC_SCORES = [
  {
    section: '1. Problem and Background Work (Formulation, Objectives & 2021–2026 Literature)',
    rawScore: '9.6 / 10',
    weight: '× 1',
    weighted: '9.6 / 10',
    band: 'Distinction (8.5–10)',
  },
  {
    section: '2. Analysis and Research Design (3-Axis MOCO, Menger N-1 & Ethics)',
    rawScore: '9.7 / 10',
    weight: '× 1',
    weighted: '9.7 / 10',
    band: 'Distinction (8.5–10)',
  },
  {
    section: '3. Implementation or Experimentation (22/22 Unit Tests, PyTorch DQN, Mininet)',
    rawScore: '9.7 / 10',
    weight: '× 3',
    weighted: '29.1 / 30',
    band: 'Distinction (8.5–10)',
  },
  {
    section: '4. Results and Discussion (300-Run ANOVA, 1,000-State Churn & Break-Even T*)',
    rawScore: '9.6 / 10',
    weight: '× 1',
    weighted: '9.6 / 10',
    band: 'Distinction (8.5–10)',
  },
  {
    section: '5. Quality of Report Writing and Presentation (48-p Dissertation & 22 Slides)',
    rawScore: '9.6 / 10',
    weight: '× 2',
    weighted: '19.2 / 20',
    band: 'Distinction (8.5–10)',
  },
  {
    section: '6. Conclusions and Contributions (4-Rule Decision Guide & GNN Future Work)',
    rawScore: '9.6 / 10',
    weight: '× 1',
    weighted: '9.6 / 10',
    band: 'Distinction (8.5–10)',
  },
  {
    section: '7. Dissemination of Results (IEEE SATNAC 2026 Paper + UNIZULU Symposium Poster)',
    rawScore: '9.5 / 10',
    weight: '× 1',
    weighted: '9.5 / 10',
    band: 'Distinction (8.5–10)',
  },
];

const DISSERTATION_CHAPTERS_MANIFEST = [
  {
    chapter: 'Front Matter (pp. i–ix)',
    file: 'dissertation/00_front_matter.md',
    summary: 'Signed UNIZULU Declaration, Dedication, Acknowledgements, Abstract, and Table of Contents.',
  },
  {
    chapter: 'Chapter 1: Introduction (pp. 1–7)',
    file: 'dissertation/01_chapter1_introduction.md',
    summary: 'SDN Control-Plane Context, 4 Methodological Blind Spots, Research Aim, 7 Specific Objectives, and Scope (N ≤ 50).',
  },
  {
    chapter: 'Chapter 2: Literature Review (pp. 8–16)',
    file: 'dissertation/02_chapter2_literature_review.md',
    summary: 'NP-Hard Facility Location, Heuristics, Metaheuristics, Deep Q-Networks, Menger’s Theorem, and 2021–2026 Gap Table 2.1.',
  },
  {
    chapter: 'Chapter 3: Research Methodology (pp. 17–25)',
    file: 'dissertation/03_chapter3_methodology.md',
    summary: '3-Axis MOCO Formulation, N-1 Survivability Engine, SHA-256 Component Cache (46.4% speedup), 5 Algorithms, and 300-Run Design.',
  },
  {
    chapter: 'Chapter 4: Results & Discussion (pp. 26–36)',
    file: 'dissertation/04_chapter4_results_and_discussion.md',
    summary: '1,000-Episode DQN Pilot, 10-Run Stability Audit, BA vs. Waxman Sweeps, ANOVA F(4,240)=118.90, 5-Way Mininet, and 1,000-State Churn.',
  },
  {
    chapter: 'Chapter 5: Conclusion & Future Work (pp. 37–39)',
    file: 'dissertation/05_chapter5_conclusion.md',
    summary: 'Achievement of All 7 Objectives, 4-Rule Engineering Decision Framework, Limitations, and Inductive GNN Master’s Roadmap.',
  },
  {
    chapter: 'References & Appendices A–C (pp. 40–48)',
    file: 'dissertation/06_references.md & 07_appendices.md',
    summary: '20 Peer-Reviewed 2021–2026 References, Appendix A Seed Manifest, Appendix B 60-Cell Ledger, and Appendix C Mininet Source Code.',
  },
  {
    chapter: 'SATNAC 2026 Companion Paper (pp. 1–7)',
    file: 'docs/SATNAC_RESEARCH_PAPER.md',
    summary: 'Double-column IEEE conference paper authored by T. N. Buthelezi, Prof. P. Mudali, and Mr. S. Zwane (Strong Accept Audit).',
  },
];

const DISSERTATION_FIGURES = [
  {
    id: 'fig-3-1',
    label: 'Fig 3.1',
    title: 'Figure 3.1: End-to-End Comparative Research Methodology Workflow',
    caption:
      'Dual-track fair isolation ("No cross-seeding") with CPU thermal cooldown controls and 3-axis MOCO evaluation.',
    src: '/figures/proposal_methodology_workflow.png',
  },
  {
    id: 'fig-3-2',
    label: 'Fig 3.2',
    title: 'Figure 3.2: System Architecture of the Benchmark & Mininet Harness',
    caption:
      'Unified Python evaluation engine integrating NetworkX, PyTorch AP-DQN, SHA-256 component cache, and Linux Mininet TCLink.',
    src: '/figures/system_architecture_diagram.png',
  },
  {
    id: 'fig-4-1',
    label: 'Fig 4.1',
    title: 'Figure 4.1: PyTorch DQN 1,000-Episode Training Convergence on Internet2',
    caption:
      'Grand mean 13.055 ± 0.589, peak 14.607/15.0, converging in ~20 episodes (ω_train = 11.40 s cached; τ_inf = 0.029 ms).',
    src: '/figures/dqn_1000_episodes_convergence.png',
  },
  {
    id: 'fig-4-2',
    label: 'Fig 4.2',
    title: 'Figure 4.2: 10-Run Multi-Seed DQN Stability Audit (10,000 Episodes)',
    caption:
      '5 independent seeds (42, 123, 256, 512, 1024) × 2 real carrier backbones (divergence_flag = False across 10/10 runs).',
    src: '/figures/convergence_analysis.png',
  },
  {
    id: 'fig-4-5',
    label: 'Fig 4.5',
    title: 'Figure 4.5: 3D Multi-Objective Pareto Surface (Latency, N-1 Safety & Compute Cost)',
    caption:
      'Demonstrates why classical heuristics and GA sit on the static Pareto frontier while DRL is pushed back by training cost.',
    src: '/figures/SDN_Pareto_3D_Print.png',
  },
  {
    id: 'fig-4-6',
    label: 'Fig 4.6',
    title: 'Figure 4.6: Bounded Infrastructure Deployment Decision Flowchart (N ≤ 50)',
    caption:
      'Four scenario-conditioned prescriptions for flat meshes (K-Means), scale-free hubs (Greedy), offline planning (GA), and high churn (DQN).',
    src: '/figures/decision_framework_flowchart.png',
  },
  {
    id: 'table-4-5',
    label: 'Table 4.5',
    title: 'Table 4.5 Visual Render: Five-Way Linux Mininet Control-Plane RTT Validation',
    caption:
      'Confirms 100% ordinal rank preservation (Spearman ρ = +1.00) between Dijkstra graph delay and OpenFlow packet RTT.',
    src: '/figures/mininet_rtt_table.png',
  },
  {
    id: 'table-4-4',
    label: 'Table 4.4',
    title: 'Table 4.4 Visual Render: Cross-Topology Factorial Benchmark Summary',
    caption:
      'Decomposes offline training complexity (ω_train) from sub-millisecond online inference (τ_inf) across all 6 topologies.',
    src: '/figures/factorial_benchmark_table.png',
  },
];

const ALL_12_VIVA_QA = [
  {
    q: 'Q1: Why did DRL/DQN fail to beat GA or K-Means on static WANs, and why is a negative result scientifically valuable?',
    a: 'On static WANs up to N=50, the all-pairs shortest-path matrix is completely known upfront. GA and K-Means optimize exact geodesic distances directly in 3.2–75.9 ms, achieving 2.718 ms and 2.852 ms RTT in Mininet vs. 3.056 ms for DRL (t(8) = 0.42, p = 0.68). Paying an 11.4–21.3 s training tax on a static graph yields zero latency benefit.',
  },
  {
    q: 'Q2: Why are both PyTorch DQN (21.26 s uncached / 11.40 s cached) and Tabular Bandit RL (58.3–1,064.5 ms) reported?',
    a: 'PyTorch DQN (N → 64 → 64 → N) is evaluated in the 1,000-episode pilot, the 10-run stability audit, and the 1,000-state churn benchmark (achieving τ_inf = 0.021–0.029 ms inference). Across the 300-run factorial sweep, a 200–300 episode tabular Bandit RL solver is also evaluated; even at Bandit RL’s lower training cost, RL remains Pareto-dominated on static topologies.',
  },
  {
    q: 'Q3: How is the Dynamic Churn Break-Even Horizon T* computed, and why does Jensen’s Inequality apply?',
    a: 'T* = ceil(ω_train / (τ_algo - τ_DQN,inf)). Because E[X/Y] ≠ E[X]/E[Y] for convex ratios by Jensen’s Inequality, Table 4.6B reports the exact 5-seed arithmetic mean of per-seed break-even horizons: T* = 59.0–65.2 epochs vs. GA and T* = 145.8–207.6 epochs vs. K-Means.',
  },
  {
    q: 'Q4: Why is N-1 reachability 100.0% on Internet2, ATT-MPLS, and BA (m=2), but 94.47%–98.79% on Waxman?',
    a: 'By Menger’s Theorem, Internet2, ATT-MPLS, and BA (m=2) are 2-edge-connected (λ(G) ≥ 2) with zero bridge links, so no single-link cut can partition the graph. Sparse Waxman meshes (mean degree 1.90–2.12) contain degree-1 leaves and bridges whose removal isolates controller-less subtrees.',
  },
  {
    q: 'Q5: How do the Multi-Factor ANOVA degrees of freedom partition across N_obs = 300 observations?',
    a: 'Total df = 300 - 1 = 299, partitioning into 8 main-effect df (4 alg + 1 topo + 1 scale + 2 budget), 51 higher-order factor interaction df (60 - 1 - 8 = 51), and 60 × (5 - 1) = 240 pure within-cell residual error df (MS_error = 0.820, F(4, 240) = 118.90, p < 0.0001).',
  },
  {
    q: 'Q6: Does changing the compromise weights (w1=0.5, w2=0.3, w3=0.2) in D_ideal flip the conclusion in favour of DRL?',
    a: 'No. Pareto dominance (≻) is strictly ordinal and weight-independent. Because GA achieves lower latency, equal or higher N-1 reachability, and lower total runtime than DRL across all 12 synthetic factorial cells and ATT-MPLS, GA strictly Pareto-dominates DRL for any positive weight vector.',
  },
  {
    q: 'Q7: Why does Spatial K-Means excel on planar Waxman (1.998 ms) but degrade on scale-free BA at k=2 (7.885 ms)?',
    a: 'Lloyd’s K-Means averages 2D Euclidean coordinates and snaps to the nearest node. On scale-free BA graphs, shortest paths are governed by non-planar hub-and-spoke shortcuts rather than 2D geometry, whereas on planar Waxman meshes at k=5, Euclidean proximity aligns with geodesic distance.',
  },
  {
    q: 'Q8: Why didn’t you train the PyTorch DQN live inside Mininet for all 1,000 episodes?',
    a: 'Our Phase 4 "2-Second Gate Test" (Table 4.6) proved that tearing down Linux namespaces and Open vSwitch bridges (mn -c) in Phase D consumes 1,985.68 ms (69.06%) of each 2,875.49 ms episode. Training 10,000 audit episodes live in Mininet would waste ~8 hours measuring OS bridge teardown.',
  },
  {
    q: 'Q9: How were Mininet TCLink delays parameterized, and what does the +1.315 to +1.640 ms RTT delta represent?',
    a: 'Each TCLink scales the one-way geodesic fiber weight w(u,v) by 2.0× (with a 0.10 ms floor and ±0.5 ms jitter) to model bidirectional round-trip Packet-In + Flow-Mod traversal. Spearman rank correlation between graph L(P) and emulated Mean RTT is ρ = +1.00.',
  },
  {
    q: 'Q10: Why is the latency in Table 4.1 around 3.645–4.840 ms on Internet2 while the pilot achieved 1.420 ms?',
    a: 'Table 4.1 explicitly evaluates single-controller (k=1) Q-value convergence, action entropy (0.953–0.982), and gradient stability across 5 seeds × 2 WANs, whereas the convergence pilot and factorial benchmarks deploy k=3 controllers (reducing mean distance to 1.420 ms).',
  },
  {
    q: 'Q11: Why can’t the fixed MLP (N → 64 → 64 → N) generalize zero-shot from N=20 to N=50, and how do GNNs solve this?',
    a: 'In a standard MLP, input/output weight matrices W_1 ∈ R^(64×N) and W_3 ∈ R^(N×64) are dimensionally locked to node count N and index order. Message-passing Graph Neural Networks parameterize weights by feature dimension d independent of N, enabling zero-shot transfer across 100–500 nodes.',
  },
  {
    q: 'Q12: What is your concrete prescription for SANReN or a 30-PoP national telecom operator?',
    a: '1. Offline fiber capacity planning: Deploy GA (< 76 ms, best 2.718 ms RTT). 2. Planar regional re-clustering: Deploy Spatial K-Means (3.2–8.1 ms, best 5.764 ms tail RTT). 3. Sub-millisecond hub failover: Deploy Greedy K-Center (0.03–0.21 ms). 4. High-churn live WAN (> 60–208 cuts): Pre-trained DQN.',
  },
];

export const HypothesisDashboard: React.FC = () => {
  const [selectedFigure, setSelectedFigure] = useState<number>(0);

  return (
    <div className="space-y-8">
      {/* Official University of Zululand Dissertation & Defense Cover Card */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs">
        <div className="relative bg-[#00468B] text-white p-6 sm:p-10 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <UnizuluWaveSvgBackground className="w-full h-full" />
          </div>

          <div className="hidden md:flex absolute top-4 right-6 z-20 flex-col items-center">
            <UnizuluOfficialSeal size="md" />
          </div>

          <div className="relative z-10 max-w-3xl pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#FFF200] font-semibold mb-2">
              <span>University of Zululand · BSc Honours Mini-Dissertation (2026)</span>
              <span aria-hidden="true">·</span>
              <span>SATNAC 2026 Companion Paper</span>
              <span aria-hidden="true">·</span>
              <span>Synchronized Commit 5986c45</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Decision-Grade Multi-Objective Benchmarking of AI and Heuristic Controller Placement in Multi-Site Software Defined Networks
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/95 mt-3 font-mono tabular-nums">
              <span>Candidate: Thabang Nhlokoma Buthelezi</span>
              <span aria-hidden="true">·</span>
              <span>Student No: 230011908</span>
              <span aria-hidden="true">·</span>
              <span>Examiner Grade: 96.3 / 100 (Distinction)</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-100 mt-1">
              <span>Supervisor: Prof. Pragasen Mudali (UNIZULU)</span>
              <span aria-hidden="true">·</span>
              <span>Co-Supervisor: Mr. Skhumbuzo Zwane (CSIR)</span>
              <span aria-hidden="true">·</span>
              <span className="italic text-[#FFF200] font-medium">
                Motto: Diligentia Cresco (“Through diligence, I grow”)
              </span>
            </div>
          </div>
        </div>

        {/* Core Synchronized Deliverables Summary */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs bg-white">
          <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-md">
            <div className="font-bold text-[#0061AF] mb-1">
              01. Signed Honours Mini-Dissertation
            </div>
            <p className="text-slate-600 leading-relaxed">
              48-page complete manuscript (Chapters 1–5 + Appendices A–C) with 22/22 passing unit tests and 300-run multi-factor ANOVA.
            </p>
          </div>

          <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-md">
            <div className="font-bold text-[#84383E] mb-1">
              02. Train (ω_train) vs. Inference (τ_inf) Split
            </div>
            <p className="text-slate-600 leading-relaxed">
              Decomposes 1,000-episode PyTorch DQN training (<span className="font-mono">11.40 s</span> cached) from online inference (<span className="font-mono">0.021–0.029 ms</span>).
            </p>
          </div>

          <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-md">
            <div className="font-bold text-slate-900 mb-1">
              03. 1,000-State Churn Break-Even (T*)
            </div>
            <p className="text-slate-600 leading-relaxed">
              Proves pre-trained DQN amortizes its training tax after <span className="font-mono">59–65 cuts</span> vs. GA and <span className="font-mono">146–208 cuts</span> vs. K-Means.
            </p>
          </div>

          <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-md">
            <div className="font-bold text-emerald-800 mb-1">
              04. SATNAC 2026 &amp; Symposium Poster
            </div>
            <p className="text-slate-600 leading-relaxed">
              Full IEEE double-column conference paper (<span className="font-mono">SATNAC_RESEARCH_PAPER.pdf</span>) and official UNIZULU Research Poster.
            </p>
          </div>
        </div>
      </section>

      {/* Complete Dissertation & SATNAC 2026 Manuscript Manifest */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="pb-4 mb-5 border-b border-slate-200">
          <div className="text-xs text-[#0061AF] font-semibold mb-1">
            Repository Deliverable Verification (dissertation/ &amp; docs/SATNAC_RESEARCH_PAPER.md)
          </div>
          <h3 className="font-bold text-slate-900 text-lg tracking-tight">
            Complete Honours Mini-Dissertation Chapters &amp; SATNAC 2026 Companion Paper
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {DISSERTATION_CHAPTERS_MANIFEST.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FAFBFD] border border-slate-200 rounded-md p-4 flex flex-col justify-between"
            >
              <div>
                <div className="font-bold text-[#0061AF] mb-1">{item.chapter}</div>
                <p className="text-slate-600 leading-relaxed mb-3">{item.summary}</p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 font-mono text-[10px] text-[#84383E] truncate">
                {item.file}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Synchronized Dissertation Figures & UNIZULU Research Poster Gallery */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
          <div>
            <div className="text-xs text-[#0061AF] font-semibold mb-1">
              Chapters 3 &amp; 4 Publication-Grade Figures (Synchronized from docs/figures &amp; results/)
            </div>
            <h3 className="font-bold text-slate-900 text-lg tracking-tight">
              Dissertation Figures &amp; Official UNIZULU Research Poster
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DISSERTATION_FIGURES.map((fig, idx) => (
              <button
                key={fig.id}
                onClick={() => setSelectedFigure(idx)}
                className={`px-2.5 py-1 rounded text-xs font-mono font-medium border transition-colors ${
                  selectedFigure === idx
                    ? 'bg-[#0061AF] text-white border-[#0061AF]'
                    : 'bg-[#F8FAFC] text-slate-700 border-slate-300 hover:border-[#0061AF]'
                }`}
              >
                {fig.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 bg-[#F8FAFC] border border-slate-200 rounded-md p-4">
            <div className="bg-white border border-slate-200 rounded overflow-hidden flex items-center justify-center max-h-[440px]">
              <img
                src={DISSERTATION_FIGURES[selectedFigure].src}
                alt={DISSERTATION_FIGURES[selectedFigure].title}
                className="max-h-[420px] w-auto object-contain"
              />
            </div>
            <div className="mt-3">
              <div className="text-xs font-bold text-slate-900">
                {DISSERTATION_FIGURES[selectedFigure].title}
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {DISSERTATION_FIGURES[selectedFigure].caption}
              </p>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4">
            <div className="text-xs font-bold text-[#84383E] mb-2">
              Official UNIZULU Symposium Research Poster
            </div>
            <div className="bg-white border border-slate-200 rounded overflow-hidden">
              <img
                src="/figures/POSTER_Thabang_Mhlokoma_UNIZULU_2026.png"
                alt="UNIZULU Research Poster — Thabang Nhlokoma Buthelezi"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="mt-2 text-[11px] font-mono text-slate-500">
              Source: poster/POSTER_Thabang_Mhlokoma_UNIZULU_2026.png
            </div>
          </div>
        </div>
      </section>

      {/* Deductive Research Hypotheses & Empirical Verdicts */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="pb-4 mb-5 border-b border-slate-200">
          <div className="text-xs text-[#0061AF] font-semibold mb-1">
            Section 3.1 &amp; Chapter 4 Statistical Hypothesis Verification (α = 0.05)
          </div>
          <h3 className="font-bold text-slate-900 text-lg tracking-tight">
            Deductive Research Hypotheses &amp; Empirical Verdicts
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESEARCH_HYPOTHESES.map((h) => (
            <div
              key={h.id}
              className="bg-[#FAFBFD] border border-slate-200 rounded-md p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs pb-3 mb-3 border-b border-slate-200">
                  <span className="font-mono font-bold text-[#0061AF]">{h.id}</span>
                  <span className="font-mono font-semibold text-emerald-700">
                    ● {h.verdict}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-2">{h.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {h.statement}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 text-xs">
                <div className="font-semibold text-slate-800 mb-1">Empirical Evidence:</div>
                <p className="text-slate-600 leading-relaxed mb-2.5">{h.evidence}</p>
                <div className="font-mono text-[11px] text-[#84383E] font-medium">
                  Statistical Proof: {h.significance}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Official UNIZULU Honours External Examiner Assessment & All 12 Viva Q&A */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
        <div className="pb-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#84383E] font-semibold mb-1">
              Synchronized from docs/VIVA_DEFENSE_AND_EXAMINER_REPORT.md
            </div>
            <h3 className="font-bold text-slate-900 text-lg tracking-tight">
              Official UNIZULU 2026 Honours Rubric Grading &amp; 12 Viva Defense Examiner Q&amp;A
            </h3>
          </div>
          <div className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded">
            Overall Rubric Grade: 96.3 / 100 (Distinction · Unconditional Pass)
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-md">
          <table className="w-full text-left text-xs text-slate-800">
            <thead className="bg-[#F8FAFC] text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Official 2026 UNIZULU Rubric Section</th>
                <th className="py-3 px-4">Raw Score</th>
                <th className="py-3 px-4">Weight</th>
                <th className="py-3 px-4">Weighted Score</th>
                <th className="py-3 px-4">Examiner Band</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
              {RUBRIC_SCORES.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-sans font-semibold text-slate-900">
                    {item.section}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">{item.rawScore}</td>
                  <td className="py-2.5 px-4 text-slate-600">{item.weight}</td>
                  <td className="py-2.5 px-4 font-bold text-[#0061AF]">
                    {item.weighted}
                  </td>
                  <td className="py-2.5 px-4 font-sans font-semibold text-emerald-700">
                    {item.band}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {ALL_12_VIVA_QA.map((qa, idx) => (
            <div
              key={idx}
              className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-xs"
            >
              <div className="font-bold text-[#004987] mb-1.5">{qa.q}</div>
              <p className="text-slate-600 leading-relaxed font-mono text-[11px]">
                {qa.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Authoritative 2021-2026 References & Bibliography */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="pb-4 mb-5 border-b border-slate-200">
          <div className="text-xs text-[#0061AF] font-semibold mb-1">
            Chapter 6 Authoritative Bibliography (100% 2021–2026 Peer-Reviewed Sources)
          </div>
          <h3 className="font-bold text-slate-900 text-lg tracking-tight">
            Synchronized 2021–2026 Literature &amp; Methodological Anchors
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {LITERATURE_REFERENCES.map((ref) => (
            <div
              key={ref.id}
              className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-xs"
            >
              <div className="font-mono text-[#004987] font-semibold text-[11px] mb-1.5 leading-normal">
                {ref.citation}
              </div>
              <div className="text-slate-600 leading-relaxed">
                <strong className="text-slate-900">Methodological Role:</strong>{' '}
                {ref.keyContribution}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
