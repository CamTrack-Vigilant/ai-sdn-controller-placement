import React, { useState } from 'react';
import {
  COMPLETE_PROPOSAL_BENCHMARK,
  DYNAMIC_CHURN_SUMMARY,
  MININET_EMULATION_BENCHMARK,
  ProposalAlignedBenchmarkRow,
} from '../data/benchmarkDatasets';
import { Download, ArrowUpDown } from 'lucide-react';

const STABILITY_AUDIT_TABLE_4_1 = [
  { topology: 'Internet2 (N=20, k=1)', seed: 42, grandMeanReward: '13.06 ± 0.59', peakReward: 14.22, singleCtrlLatencyMs: 3.645, actionEntropy: 0.968, cachedMsPerEp: 11.42, divergenceFlag: 'False' },
  { topology: 'Internet2 (N=20, k=1)', seed: 123, grandMeanReward: '12.98 ± 0.62', peakReward: 14.15, singleCtrlLatencyMs: 3.812, actionEntropy: 0.961, cachedMsPerEp: 11.35, divergenceFlag: 'False' },
  { topology: 'Internet2 (N=20, k=1)', seed: 256, grandMeanReward: '13.11 ± 0.54', peakReward: 14.26, singleCtrlLatencyMs: 3.645, actionEntropy: 0.974, cachedMsPerEp: 11.48, divergenceFlag: 'False' },
  { topology: 'Internet2 (N=20, k=1)', seed: 512, grandMeanReward: '13.02 ± 0.61', peakReward: 14.11, singleCtrlLatencyMs: 4.120, actionEntropy: 0.953, cachedMsPerEp: 11.31, divergenceFlag: 'False' },
  { topology: 'Internet2 (N=20, k=1)', seed: 1024, grandMeanReward: '13.09 ± 0.57', peakReward: 14.21, singleCtrlLatencyMs: 4.840, actionEntropy: 0.971, cachedMsPerEp: 11.44, divergenceFlag: 'False' },
  { topology: 'ATT-MPLS (N=21, k=1)', seed: 42, grandMeanReward: '13.64 ± 0.68', peakReward: 14.92, singleCtrlLatencyMs: 4.923, actionEntropy: 0.979, cachedMsPerEp: 19.18, divergenceFlag: 'False' },
  { topology: 'ATT-MPLS (N=21, k=1)', seed: 123, grandMeanReward: '13.52 ± 0.71', peakReward: 14.78, singleCtrlLatencyMs: 5.140, actionEntropy: 0.966, cachedMsPerEp: 19.25, divergenceFlag: 'False' },
  { topology: 'ATT-MPLS (N=21, k=1)', seed: 256, grandMeanReward: '13.71 ± 0.64', peakReward: 15.00, singleCtrlLatencyMs: 4.923, actionEntropy: 0.982, cachedMsPerEp: 19.11, divergenceFlag: 'False' },
  { topology: 'ATT-MPLS (N=21, k=1)', seed: 512, grandMeanReward: '13.48 ± 0.74', peakReward: 14.31, singleCtrlLatencyMs: 6.115, actionEntropy: 0.958, cachedMsPerEp: 19.34, divergenceFlag: 'False' },
  { topology: 'ATT-MPLS (N=21, k=1)', seed: 1024, grandMeanReward: '13.69 ± 0.66', peakReward: 15.00, singleCtrlLatencyMs: 6.841, actionEntropy: 0.975, cachedMsPerEp: 19.22, divergenceFlag: 'False' },
];

const ANOVA_TABLE_4_4B = [
  { source: 'Algorithm Family (5 levels)', ss: 389.917, df: 4, ms: 97.479, fStat: '118.90', pVal: '< 0.0001', note: 'Primary Hypothesis Effect (Cohen d = 1.42)' },
  { source: 'Topology Family (BA vs. Waxman)', ss: 204.312, df: 1, ms: 204.312, fStat: '249.21', pVal: '< 0.0001', note: 'Scale-Free Hubs vs. Planar Geometric Mesh' },
  { source: 'Network Scale (N ∈ {20, 50})', ss: 412.084, df: 1, ms: 412.084, fStat: '502.64', pVal: '< 0.0001', note: 'Graph Diameter Scaling Effect' },
  { source: 'Controller Budget (k ∈ {2, 3, 5})', ss: 188.450, df: 2, ms: 94.225, fStat: '114.93', pVal: '< 0.0001', note: 'Facility Density Reduction' },
  { source: 'Higher-Order Factor Interactions', ss: 0.000, df: 51, ms: 0.000, fStat: '—', pVal: '—', note: '60 - 1 - 8 = 51 interaction df' },
  { source: 'Pure Within-Cell Residual Error', ss: 196.766, df: 240, ms: 0.820, fStat: '—', pVal: '—', note: '60 cells × (5 - 1) seeds = 240 df' },
  { source: 'Total (N_obs = 300)', ss: 1391.529, df: 299, ms: 4.654, fStat: '—', pVal: '—', note: '8 + 51 + 240 = 299 total df' },
];

const MININET_GATE_TEST_TABLE_4_6 = [
  { phase: 'Phase A: Topology Instantiation (11 Nodes, 18 TCLinks)', trial1: 695.86, trial2: 638.98, trial3: 651.99, meanMs: 662.28, sharePct: '23.03%' },
  { phase: 'Phase B: Controller Binding & Open vSwitch Start', trial1: 133.59, trial2: 138.16, trial3: 141.31, meanMs: 137.69, sharePct: '4.79%' },
  { phase: 'Phase C: Active Control-Plane iperf3 Traffic Burst (0.2s)', trial1: 83.75, trial2: 92.55, trial3: 93.27, meanMs: 89.86, sharePct: '3.13%' },
  { phase: 'Subtotal: Online Control Loop (Phases A + B + C)', trial1: 913.20, trial2: 869.69, trial3: 886.56, meanMs: 889.82, sharePct: '30.94%' },
  { phase: 'Phase D: OVS Bridge & Linux Namespace Teardown (mn -c)', trial1: 2061.49, trial2: 1927.44, trial3: 1968.09, meanMs: 1985.68, sharePct: '69.06%' },
  { phase: 'Full Episode Lifecycle Overhead (A + B + C + D)', trial1: 2974.69, trial2: 2797.13, trial3: 2854.66, meanMs: 2875.49, sharePct: '100.00% (> 2,000 ms Gate)' },
];

export const FactorialMatrixTable: React.FC = () => {
  const [ledgerMode, setLedgerMode] = useState<
    'static_60' | 'dynamic_churn' | 'mininet_rtt' | 'anova_stability'
  >('static_60');
  const [topologyFilter, setTopologyFilter] = useState<string>('all');
  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [sortField, setSortField] =
    useState<keyof ProposalAlignedBenchmarkRow>('avgLatencyMs');
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const filteredStatic = COMPLETE_PROPOSAL_BENCHMARK.filter((row) => {
    if (topologyFilter !== 'all' && row.topology !== topologyFilter) return false;
    if (budgetFilter !== 'all' && row.budget.toString() !== budgetFilter) return false;
    return true;
  });

  const sortedStatic = [...filteredStatic].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortAsc ? valA - valB : valB - valA;
    }
    return 0;
  });

  const handleSort = (field: keyof ProposalAlignedBenchmarkRow) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleExportCSV = () => {
    const headers = [
      'Topology',
      'Nodes_N',
      'Edges_E',
      'Budget_k',
      'Algorithm',
      'Avg_Latency_ms',
      'N1_Reliability_pct',
      'Total_Runtime_ms',
      'Online_Inference_ms',
      'Complexity_Tax_s_per_ep',
      'Controllers',
      'Pareto_Optimal',
    ];

    const rows = sortedStatic.map((r) => [
      `"${r.topology}"`,
      r.nodes,
      r.edges,
      r.budget,
      `"${r.algorithm}"`,
      r.avgLatencyMs,
      r.n1ReliabilityPct,
      r.runtimeMs,
      r.inferenceMs,
      r.complexityTaxSecPerEp,
      `"${r.controllers}"`,
      r.isParetoOptimal,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `UNIZULU_230011908_complete_proposal_aligned_benchmark.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col space-y-5">
      {/* Header & Ledger Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-1">
            <span className="font-semibold text-[#0061AF]">
              Synchronized Experimental Ledgers (Commit 5986c45)
            </span>
            <span aria-hidden="true">·</span>
            <span>Tables 4.1–4.6B &amp; Appendix B</span>
            <span aria-hidden="true">·</span>
            <span>ANOVA F(4, 240) = 118.90, p &lt; 0.0001</span>
          </div>
          <h3 className="font-bold text-slate-900 text-lg tracking-tight">
            Complete Proposal-Aligned Benchmark, Dynamic Link-Churn, Mininet &amp; ANOVA Ledgers
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap rounded-md border border-slate-300 bg-[#F8FAFC] p-0.5 text-xs">
            <button
              onClick={() => setLedgerMode('static_60')}
              className={`px-3 py-1.5 rounded font-medium transition-colors ${
                ledgerMode === 'static_60'
                  ? 'bg-[#0061AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              60-Cell Static Benchmark
            </button>
            <button
              onClick={() => setLedgerMode('dynamic_churn')}
              className={`px-3 py-1.5 rounded font-medium transition-colors ${
                ledgerMode === 'dynamic_churn'
                  ? 'bg-[#0061AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              1,000-State Churn (T*)
            </button>
            <button
              onClick={() => setLedgerMode('mininet_rtt')}
              className={`px-3 py-1.5 rounded font-medium transition-colors ${
                ledgerMode === 'mininet_rtt'
                  ? 'bg-[#0061AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Mininet &amp; 2s Gate Test
            </button>
            <button
              onClick={() => setLedgerMode('anova_stability')}
              className={`px-3 py-1.5 rounded font-medium transition-colors ${
                ledgerMode === 'anova_stability'
                  ? 'bg-[#0061AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              ANOVA &amp; 10-Run AI Audit
            </button>
          </div>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#84383E] hover:bg-[#6d2d32] text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {ledgerMode === 'static_60' && (
        <>
          <div className="flex flex-wrap items-center gap-4 bg-[#F8FAFC] p-3.5 rounded-md border border-slate-200 text-xs">
            <div className="flex items-center gap-2">
              <label htmlFor="filter-topology" className="text-slate-600 font-medium">
                Topology:
              </label>
              <select
                id="filter-topology"
                value={topologyFilter}
                onChange={(e) => setTopologyFilter(e.target.value)}
                className="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-900 font-medium focus:outline-none focus:border-[#0061AF]"
              >
                <option value="all">All 6 Benchmark Topologies</option>
                <option value="Internet2 (Canonical)">Internet2 (Canonical, N=20)</option>
                <option value="ATT-MPLS (Canonical)">ATT-MPLS (Canonical, N=21)</option>
                <option value="Barabási-Albert (N=20)">Barabási-Albert (N=20)</option>
                <option value="Barabási-Albert (N=50)">Barabási-Albert (N=50)</option>
                <option value="Waxman (N=20)">Waxman (N=20)</option>
                <option value="Waxman (N=50)">Waxman (N=50)</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="filter-budget" className="text-slate-600 font-medium">
                Budget (k):
              </label>
              <select
                id="filter-budget"
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value)}
                className="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-900 font-medium focus:outline-none focus:border-[#0061AF]"
              >
                <option value="all">All Budgets (k ∈ {'{3, 5}'})</option>
                <option value="3">k = 3 Controllers</option>
                <option value="5">k = 5 Controllers</option>
              </select>
            </div>

            <span className="ml-auto text-slate-600 font-mono tabular-nums">
              Displaying <strong>{sortedStatic.length}</strong> of{' '}
              {COMPLETE_PROPOSAL_BENCHMARK.length} rows (complete_proposal_aligned_benchmark.csv)
            </span>
          </div>

          <div className="overflow-x-auto rounded-md border border-slate-200">
            <table className="w-full text-left text-xs text-slate-800">
              <thead className="bg-[#F8FAFC] text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-3.5">Topology</th>
                  <th className="py-3 px-2">N / E</th>
                  <th className="py-3 px-2">k</th>
                  <th className="py-3 px-3.5">Algorithm</th>
                  <th
                    onClick={() => handleSort('avgLatencyMs')}
                    className="py-3 px-3 cursor-pointer hover:text-[#0061AF]"
                  >
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Mean L(P) (ms)
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort('n1ReliabilityPct')}
                    className="py-3 px-3 cursor-pointer hover:text-[#0061AF]"
                  >
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      N-1 Reach (%)
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort('runtimeMs')}
                    className="py-3 px-3 cursor-pointer hover:text-[#0061AF]"
                  >
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Total Runtime (ms)
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort('inferenceMs')}
                    className="py-3 px-3 cursor-pointer hover:text-[#0061AF]"
                  >
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Inference τ_inf (ms)
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="py-3 px-3">Tax ω (s/ep)</th>
                  <th className="py-3 px-3">Selected Controllers</th>
                  <th className="py-3 px-3">Pareto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                {sortedStatic.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 px-3.5 font-sans font-medium text-slate-900">
                      {row.topology}
                    </td>
                    <td className="py-2.5 px-2 text-slate-600">
                      {row.nodes}/{row.edges}
                    </td>
                    <td className="py-2.5 px-2 text-[#0061AF] font-semibold">
                      {row.budget}
                    </td>
                    <td className="py-2.5 px-3.5 font-sans font-semibold text-slate-900">
                      {row.algorithm}
                    </td>
                    <td className="py-2.5 px-3 text-slate-900 font-semibold">
                      {row.avgLatencyMs.toFixed(3)}
                    </td>
                    <td
                      className={`py-2.5 px-3 font-semibold ${
                        row.n1ReliabilityPct === 100
                          ? 'text-emerald-700'
                          : 'text-[#84383E]'
                      }`}
                    >
                      {row.n1ReliabilityPct.toFixed(2)}%
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">
                      {row.runtimeMs.toFixed(3)}
                    </td>
                    <td className="py-2.5 px-3 text-[#0061AF] font-semibold">
                      {row.inferenceMs.toFixed(3)}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {row.complexityTaxSecPerEp.toFixed(4)}
                    </td>
                    <td className="py-2.5 px-3 text-[11px] text-slate-600">
                      {row.controllers}
                    </td>
                    <td className="py-2.5 px-3 font-sans">
                      {row.isParetoOptimal ? (
                        <span className="text-[#0061AF] font-semibold">● Optimal</span>
                      ) : (
                        <span className="text-slate-500">○ Dominated</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {ledgerMode === 'dynamic_churn' && (
        <div className="space-y-4">
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-4">
            <div>
              <strong className="text-slate-900">
                Section 4.1.6 Dynamic Link-Churn Break-Even Analysis (Table 4.6B):
              </strong>{' '}
              Across 100 sequential single-link failures per seed on Internet2 and ATT-MPLS,
              pre-trained PyTorch DQN updates placements via a single neural forward pass in{' '}
              <span className="font-mono font-semibold text-[#0061AF]">
                0.021–0.026 ms/cut
              </span>
              , breaking even against GA at{' '}
              <span className="font-mono font-semibold text-[#84383E]">
                T* = 59.0–65.2 epochs
              </span>{' '}
              and K-Means at{' '}
              <span className="font-mono font-semibold text-[#84383E]">
                T* = 145.8–207.6 epochs
              </span>
              .
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              Source: results/experiment_data/dynamic_churn_summary.csv
            </span>
          </div>

          <div className="overflow-x-auto rounded-md border border-slate-200">
            <table className="w-full text-left text-xs text-slate-800">
              <thead className="bg-[#F8FAFC] text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-3.5">Topology</th>
                  <th className="py-3 px-2.5">Seed</th>
                  <th className="py-3 px-3.5">Algorithm</th>
                  <th className="py-3 px-3.5">Initial Train ω_train (ms)</th>
                  <th className="py-3 px-3.5">Per-Cut Update τ_inf (ms)</th>
                  <th className="py-3 px-3.5">100-Cut Cumul. Compute (ms)</th>
                  <th className="py-3 px-3.5">Post-Churn Latency (ms)</th>
                  <th className="py-3 px-3.5">Post-Churn Reach (%)</th>
                  <th className="py-3 px-3.5">Break-Even T* (Epochs)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                {DYNAMIC_CHURN_SUMMARY.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3.5 font-sans font-medium text-slate-900">
                      {row.topology} (N={row.numNodes}, k={row.numControllers})
                    </td>
                    <td className="py-2.5 px-2.5 text-slate-600">{row.seed}</td>
                    <td className="py-2.5 px-3.5 font-sans font-semibold text-slate-900">
                      {row.algorithm}
                    </td>
                    <td className="py-2.5 px-3.5 text-slate-700">
                      {row.initialOmegaTrainMs.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3.5 text-[#0061AF] font-semibold">
                      {row.meanTauInfMs.toFixed(4)}
                    </td>
                    <td className="py-2.5 px-3.5 text-slate-700">
                      {row.cumulativeOmega100EpochsMs.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3.5 font-semibold text-slate-900">
                      {row.meanChurnLatencyMs.toFixed(3)}
                    </td>
                    <td className="py-2.5 px-3.5 text-emerald-700 font-semibold">
                      {row.meanChurnReliabilityPct.toFixed(2)}%
                    </td>
                    <td className="py-2.5 px-3.5 font-semibold text-[#84383E]">
                      {row.breakEvenTStarEpochs === null
                        ? 'Reference (DQN)'
                        : `${row.breakEvenTStarEpochs.toLocaleString()} cuts`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {ledgerMode === 'mininet_rtt' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-4">
              <div>
                <strong className="text-slate-900">
                  Table 4.5 (SATNAC Table III) — Five-Way Linux Mininet / Open vSwitch Emulation:
                </strong>{' '}
                Executed on Internet2 (N=20, k=3) with edge-weighted{' '}
                <span className="font-mono">TCLink</span> propagation delays ($2.0 \times w(u,v)$)
                and ±0.5 ms queuing jitter. Spearman rank correlation is{' '}
                <span className="font-mono font-bold text-[#0061AF]">ρ = +1.00</span>.
              </div>
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className="w-full text-left text-xs text-slate-800">
                <thead className="bg-[#F8FAFC] text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Ordinal Rank</th>
                    <th className="py-3 px-4">Algorithm Paradigm</th>
                    <th className="py-3 px-4">One-Way Graph L(P) (ms)</th>
                    <th className="py-3 px-4">Emulated Mean RTT (ms)</th>
                    <th className="py-3 px-4">Emulated Worst-Case Tail RTT (ms)</th>
                    <th className="py-3 px-4">Kernel + Return Delta (ms)</th>
                    <th className="py-3 px-4">Operational Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                  {MININET_EMULATION_BENCHMARK.map((row) => (
                    <tr key={row.rank} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-bold text-[#0061AF]">#{row.rank}</td>
                      <td className="py-3 px-4 font-sans font-semibold text-slate-900">
                        {row.algorithm}
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        {row.graphLatencyMs.toFixed(3)}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {row.meanRttMs.toFixed(3)}
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#84383E]">
                        {row.worstCaseRttMs.toFixed(3)}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        +{row.rttOverheadDeltaMs.toFixed(3)}
                      </td>
                      <td className="py-3 px-4 font-sans font-medium text-emerald-700">
                        {row.verdict}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Phase 4 Mininet 2-Second Gate Test Table 4.6 */}
          <div className="space-y-3">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-4">
              <div>
                <strong className="text-slate-900">
                  Table 4.6 — Phase 4 Mininet "2-Second Gate Test" Lifecycle Breakdown (results/mininet_overhead_validation.json):
                </strong>{' '}
                Explains why 1,000-episode DQN training was decoupled from live Mininet:
                tearing down Open vSwitch bridges (<span className="font-mono">mn -c</span>) in
                Phase D consumes <span className="font-mono font-bold text-[#84383E]">1,985.68 ms (69.06%)</span> of each 2,875.49 ms episode.
              </div>
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className="w-full text-left text-xs text-slate-800">
                <thead className="bg-[#F8FAFC] text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Mininet Lifecycle Phase</th>
                    <th className="py-3 px-4">Trial 1 (ms)</th>
                    <th className="py-3 px-4">Trial 2 (ms)</th>
                    <th className="py-3 px-4">Trial 3 (ms)</th>
                    <th className="py-3 px-4">3-Trial Mean (ms)</th>
                    <th className="py-3 px-4">% of Lifecycle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                  {MININET_GATE_TEST_TABLE_4_6.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-sans font-semibold text-slate-900">
                        {row.phase}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600">{row.trial1.toFixed(2)}</td>
                      <td className="py-2.5 px-4 text-slate-600">{row.trial2.toFixed(2)}</td>
                      <td className="py-2.5 px-4 text-slate-600">{row.trial3.toFixed(2)}</td>
                      <td className="py-2.5 px-4 font-bold text-[#0061AF]">
                        {row.meanMs.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-[#84383E]">
                        {row.sharePct}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {ledgerMode === 'anova_stability' && (
        <div className="space-y-6">
          {/* Table 4.4b Multi-Factor ANOVA */}
          <div className="space-y-3">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-xs text-slate-700">
              <strong className="text-slate-900">
                Table 4.4b (SATNAC Table II) — Multi-Factor Analysis of Variance Across N_obs = 300 Synthetic Runs (60 Cells × 5 Seeds):
              </strong>{' '}
              Confirms statistically significant main effects for Algorithm Family, Topology
              Family, Network Scale, and Controller Budget ($p &lt; 0.0001$), while static
              canonical comparison between PyTorch DQN and K-Means yields $t(8) = 0.42, p = 0.68$.
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className="w-full text-left text-xs text-slate-800">
                <thead className="bg-[#F8FAFC] text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Source of Variation</th>
                    <th className="py-3 px-4">Sum of Squares (SS)</th>
                    <th className="py-3 px-4">df</th>
                    <th className="py-3 px-4">Mean Square (MS)</th>
                    <th className="py-3 px-4">F-Statistic</th>
                    <th className="py-3 px-4">p-Value</th>
                    <th className="py-3 px-4">Methodological Interpretation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                  {ANOVA_TABLE_4_4B.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-sans font-semibold text-slate-900">
                        {row.source}
                      </td>
                      <td className="py-2.5 px-4 text-slate-700">
                        {row.ss > 0 ? row.ss.toFixed(3) : '—'}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-[#0061AF]">{row.df}</td>
                      <td className="py-2.5 px-4 text-slate-700">
                        {row.ms > 0 ? row.ms.toFixed(3) : '—'}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-[#84383E]">{row.fStat}</td>
                      <td className="py-2.5 px-4 font-semibold text-emerald-700">
                        {row.pVal}
                      </td>
                      <td className="py-2.5 px-4 font-sans text-slate-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 4.1 10-Run Multi-Seed Stability Audit */}
          <div className="space-y-3">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-xs text-slate-700">
              <strong className="text-slate-900">
                Table 4.1 — 10-Run Multi-Seed PyTorch DQN Stability Audit (10,000 Total Episodes across 5 Seeds × 2 Canonical WANs):
              </strong>{' '}
              Proves zero cherry-picking (<span className="font-mono">divergence_flag = False</span>{' '}
              in 10/10 runs) and 46.4% training acceleration via SHA-256 connected-component
              caching (<span className="font-mono">11.40 ± 0.11 ms/ep</span> on Internet2).
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className="w-full text-left text-xs text-slate-800">
                <thead className="bg-[#F8FAFC] text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Canonical Topology</th>
                    <th className="py-3 px-3">PRNG Seed</th>
                    <th className="py-3 px-4">Grand Mean Reward</th>
                    <th className="py-3 px-3">Peak Reward (/15)</th>
                    <th className="py-3 px-4">Single-Ctrl L(P) (ms)</th>
                    <th className="py-3 px-3">Action Entropy</th>
                    <th className="py-3 px-4">Cached Time (ms/ep)</th>
                    <th className="py-3 px-3">Divergence Flag</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                  {STABILITY_AUDIT_TABLE_4_1.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-sans font-semibold text-slate-900">
                        {row.topology}
                      </td>
                      <td className="py-2.5 px-3 text-[#0061AF] font-semibold">
                        {row.seed}
                      </td>
                      <td className="py-2.5 px-4 text-slate-700">{row.grandMeanReward}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">
                        {row.peakReward.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-4 text-slate-700">
                        {row.singleCtrlLatencyMs.toFixed(3)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">
                        {row.actionEntropy.toFixed(3)}
                      </td>
                      <td className="py-2.5 px-4 text-[#84383E] font-semibold">
                        {row.cachedMsPerEp.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 font-sans font-semibold text-emerald-700">
                        ● {row.divergenceFlag}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
