import React, { useMemo, useState } from 'react';
import { AlgorithmResult } from '../types';
import {
  calculateParetoFrontier,
  CompromiseWeights,
  ParetoScope,
  rankIdealPointCompromise,
} from '../utils/sdnSolverEngine';

interface ParetoChartProps {
  results: AlgorithmResult[];
  onSelectAlgorithm?: (algo: AlgorithmResult) => void;
  selectedAlgorithmId?: string;
  topologyName?: string;
  controllerBudget?: number;
  seed?: number;
  weights?: CompromiseWeights;
  excludeRandomBaseline?: boolean;
  onToggleExcludeRandom?: (next: boolean) => void;
}

const SHORT_NAME: Record<string, string> = {
  greedy_k_center: 'Greedy k-Center',
  genetic: 'Genetic (GA)',
  bandit_rl: 'AP-DQN / RL',
  kmeans: 'k-Means',
  random: 'Random',
};

export const ParetoChart: React.FC<ParetoChartProps> = ({
  results,
  onSelectAlgorithm,
  selectedAlgorithmId,
  topologyName = 'Active SDN Topology',
  controllerBudget = 3,
  seed = 42,
  weights = { latency: 0.5, reliability: 0.3, runtime: 0.2 },
  excludeRandomBaseline = true,
  onToggleExcludeRandom,
}) => {
  const [viewMode, setViewMode] = useState<'latency_reliability' | 'latency_runtime'>(
    'latency_reliability'
  );
  const [frontierMode, setFrontierMode] = useState<'projection_2d' | 'tri_objective'>(
    'projection_2d'
  );
  const [hoveredAlgo, setHoveredAlgo] = useState<string | null>(null);

  const activeScope: ParetoScope =
    frontierMode === 'tri_objective'
      ? 'tri_objective'
      : viewMode === 'latency_reliability'
      ? 'latency_reliability'
      : 'latency_runtime';

  // Recompute Pareto frontier & Compromise Ranking dynamically for current view & weights
  const liveResults = useMemo(() => {
    const withFrontier = calculateParetoFrontier(
      results,
      activeScope,
      excludeRandomBaseline
    );
    return rankIdealPointCompromise(withFrontier, weights);
  }, [results, activeScope, excludeRandomBaseline, weights]);

  if (liveResults.length === 0) return null;

  const width = 760;
  const height = 380;
  const padding = { top: 44, right: 56, bottom: 56, left: 72 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const latencies = liveResults
    .map((r) => r.metrics.averageDistance)
    .filter((v) => Number.isFinite(v));
  const rawMinLat = Math.min(...latencies);
  const rawMaxLat = Math.max(...latencies);
  const latSpan = Math.max(0.15, rawMaxLat - rawMinLat);
  const minLat = Math.max(0, rawMinLat - latSpan * 0.18);
  const maxLat = rawMaxLat + latSpan * 0.18;

  const reliabilities = liveResults.map((r) => r.metrics.controlPlaneReliability * 100);
  const rawMinRel = Math.min(...reliabilities);
  const rawMaxRel = Math.max(...reliabilities);
  const minRel = Math.max(0, Math.min(95, rawMinRel - 3));
  const maxRel = Math.min(100, Math.max(rawMaxRel + 1.5, 100));

  const runtimes = liveResults.map((r) => Math.max(0.01, r.metrics.runtimeMs));
  const minRuntime = 0;
  const maxRuntime = Math.max(...runtimes) * 1.16 || 100;

  const scaleX = (val: number) =>
    padding.left + ((val - minLat) / (maxLat - minLat || 1)) * innerWidth;
  const scaleYRel = (val: number) =>
    padding.top + innerHeight - ((val - minRel) / (maxRel - minRel || 1)) * innerHeight;
  const scaleYRuntime = (val: number) =>
    padding.top +
    innerHeight -
    ((val - minRuntime) / (maxRuntime - minRuntime || 1)) * innerHeight;

  const paretoPoints = liveResults
    .filter((r) => r.isParetoOptimal && Number.isFinite(r.metrics.averageDistance))
    .sort((a, b) => a.metrics.averageDistance - b.metrics.averageDistance);

  const dominatedPoints = liveResults.filter((r) => !r.isParetoOptimal);

  const frontierPath = paretoPoints
    .map((p, idx) => {
      const x = scaleX(p.metrics.averageDistance);
      const y =
        viewMode === 'latency_reliability'
          ? scaleYRel(p.metrics.controlPlaneReliability * 100)
          : scaleYRuntime(p.metrics.runtimeMs);
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  // Live Telemetry Analytics for RQ2 & Operational Decision Guidance
  const bestCompromise = liveResults[0]; // sorted by compromiseRank #1
  const randomBaseline = liveResults.find((r) => r.algorithm === 'random');
  const greedyRes = liveResults.find((r) => r.algorithm === 'greedy_k_center');
  const lowestLatencyRes = [...liveResults].sort(
    (a, b) => a.metrics.averageDistance - b.metrics.averageDistance
  )[0];
  const highestReliabilityRes = [...liveResults].sort(
    (a, b) => b.metrics.controlPlaneReliability - a.metrics.controlPlaneReliability
  )[0];

  const randomLat = randomBaseline?.metrics.averageDistance ?? lowestLatencyRes.metrics.averageDistance;
  const bestMetaLat = lowestLatencyRes.metrics.averageDistance;
  const maxGainOverRandom = Math.max(0.001, randomLat - bestMetaLat);
  const greedyGainOverRandom = Math.max(
    0,
    randomLat - (greedyRes?.metrics.averageDistance ?? bestMetaLat)
  );
  const greedyCapturePct = Math.min(
    100,
    Math.max(0, Math.round((greedyGainOverRandom / maxGainOverRandom) * 100))
  );

  const latencyDeltaVsGreedyMs = greedyRes
    ? Math.max(0, greedyRes.metrics.averageDistance - lowestLatencyRes.metrics.averageDistance)
    : 0;
  const latencyDeltaVsGreedyPct = greedyRes
    ? (latencyDeltaVsGreedyMs / Math.max(0.01, greedyRes.metrics.averageDistance)) * 100
    : 0;
  const complexityTaxOmega =
    latencyDeltaVsGreedyPct > 0.05
      ? (lowestLatencyRes.metrics.runtimeMs / latencyDeltaVsGreedyPct).toFixed(1)
      : '0.0';

  // Find specific dominating relationship for each dominated algorithm
  const dominanceReasons = dominatedPoints.map((dom) => {
    const dominator = liveResults.find((cand) => {
      if (cand.algorithm === dom.algorithm) return false;
      if (excludeRandomBaseline && cand.algorithm === 'random') return false;
      const latOK = cand.metrics.averageDistance <= dom.metrics.averageDistance;
      const relOK = cand.metrics.controlPlaneReliability >= dom.metrics.controlPlaneReliability;
      const timeOK = cand.metrics.runtimeMs <= dom.metrics.runtimeMs;
      if (activeScope === 'latency_reliability') {
        return latOK && relOK && (cand.metrics.averageDistance < dom.metrics.averageDistance || cand.metrics.controlPlaneReliability > dom.metrics.controlPlaneReliability);
      }
      if (activeScope === 'latency_runtime') {
        return latOK && timeOK && (cand.metrics.averageDistance < dom.metrics.averageDistance || cand.metrics.runtimeMs < dom.metrics.runtimeMs);
      }
      return latOK && relOK && timeOK;
    });
    return {
      dominated: SHORT_NAME[dom.algorithm] || dom.algorithmName,
      by: dominator
        ? SHORT_NAME[dominator.algorithm] || dominator.algorithmName
        : dom.algorithm === 'random'
        ? 'Stochastic Floor (excluded)'
        : 'Frontier Envelope',
    };
  });

  const inspectedAlgo =
    liveResults.find((r) => r.algorithm === (hoveredAlgo || selectedAlgorithmId)) ||
    bestCompromise;

  const wTotal = weights.latency + weights.reliability + weights.runtime || 1;
  const dominantPriorityLabel =
    weights.runtime >= 0.4
      ? 'Sub-ms Online Control Priority'
      : weights.reliability >= 0.45
      ? 'N-1 Resilience-First Priority'
      : weights.latency >= 0.6
      ? 'Ultra-Low Latency WAN Priority'
      : 'Balanced Tri-Objective Priority';

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
        <div>
          <div className="text-xs text-[#0061AF] font-semibold mb-1">
            Multi-Objective Combinatorial Optimization (MOCO) · {topologyName} (k ={' '}
            {controllerBudget}, Seed = {seed})
          </div>
          <h3 className="font-bold text-slate-900 text-lg tracking-tight">
            Non-Dominated Pareto Frontier &amp; Ideal-Point Distance Analysis
          </h3>
        </div>

        {/* Interactive Axis View + Frontier Scope Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('latency_reliability')}
              className={`px-3 py-1.5 rounded font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'latency_reliability'
                  ? 'bg-[#0061AF] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Latency vs. N-1 Reliability
            </button>
            <button
              onClick={() => setViewMode('latency_runtime')}
              className={`px-3 py-1.5 rounded font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'latency_runtime'
                  ? 'bg-[#0061AF] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Latency vs. Computational Cost
            </button>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200 text-xs">
            <button
              onClick={() => setFrontierMode('projection_2d')}
              className={`px-2.5 py-1.5 rounded font-medium transition-colors whitespace-nowrap ${
                frontierMode === 'projection_2d'
                  ? 'bg-[#84383E] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2D Axis Frontier
            </button>
            <button
              onClick={() => setFrontierMode('tri_objective')}
              className={`px-2.5 py-1.5 rounded font-medium transition-colors whitespace-nowrap ${
                frontierMode === 'tri_objective'
                  ? 'bg-[#84383E] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3D Tri-Objective
            </button>
          </div>

          {onToggleExcludeRandom && (
            <button
              onClick={() => onToggleExcludeRandom(!excludeRandomBaseline)}
              className={`px-2.5 py-1.5 rounded border text-xs font-medium transition-colors whitespace-nowrap ${
                excludeRandomBaseline
                  ? 'bg-[#FAFBFD] border-slate-300 text-slate-700 hover:border-[#0061AF]'
                  : 'bg-amber-50 border-amber-400 text-amber-900'
              }`}
              title="Toggle whether Random stochastic placement is evaluated as a candidate frontier point"
            >
              {excludeRandomBaseline ? 'Random = Reference Floor' : 'Random Included in Frontier'}
            </button>
          )}
        </div>
      </div>

      {/* Live Inspected Solver Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 px-3.5 py-2 bg-[#F8FAFC] border border-slate-200 rounded-md text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-slate-500">Inspected Solver:</span>
          <span className="font-bold text-[#0057A8]">
            {inspectedAlgo.algorithmName}
          </span>
          <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
            Rank #{inspectedAlgo.compromiseRank}
          </span>
          <span
            className={`font-mono text-[11px] font-semibold ${
              inspectedAlgo.isParetoOptimal ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            {inspectedAlgo.isParetoOptimal ? '● Pareto-Optimal' : '○ Dominated'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums text-[11px] text-slate-700">
          <span>L̄: <strong>{inspectedAlgo.metrics.averageDistance.toFixed(3)} ms</strong></span>
          <span>Rel: <strong>{(inspectedAlgo.metrics.controlPlaneReliability * 100).toFixed(2)}%</strong></span>
          <span>Runtime: <strong>{inspectedAlgo.metrics.runtimeMs.toFixed(3)} ms</strong></span>
          <span>D_ideal: <strong className="text-[#84383E]">{inspectedAlgo.idealPointDistance?.toFixed(4)}</strong></span>
        </div>
      </div>

      {/* SVG Plot */}
      <div className="w-full bg-[#FAFBFD] border border-slate-200 rounded-md p-3 overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[540px]">
          {/* Coordinate Grid */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
            const y = padding.top + pct * innerHeight;
            const x = padding.left + pct * innerWidth;
            return (
              <g key={idx}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
                <line
                  x1={x}
                  y1={padding.top}
                  x2={x}
                  y2={height - padding.bottom}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
              </g>
            );
          })}

          {/* Axes */}
          <line
            x1={padding.left}
            y1={height - padding.bottom}
            x2={width - padding.right}
            y2={height - padding.bottom}
            stroke="#475569"
            strokeWidth="1.5"
          />
          <line
            x1={padding.left}
            y1={padding.top}
            x2={padding.left}
            y2={height - padding.bottom}
            stroke="#475569"
            strokeWidth="1.5"
          />

          {/* Axis Labels */}
          <text
            x={width / 2}
            y={height - 12}
            textAnchor="middle"
            fill="#334155"
            fontSize="12"
            fontWeight="600"
          >
            Average Controller-Switch Latency (ms) → [Minimize]
          </text>

          <text
            x={-height / 2}
            y={20}
            transform="rotate(-90)"
            textAnchor="middle"
            fill="#334155"
            fontSize="12"
            fontWeight="600"
          >
            {viewMode === 'latency_reliability'
              ? 'Control Plane Survivability (%) → [Maximize]'
              : 'Computational Runtime Cost (ms) → [Minimize]'}
          </text>

          {/* X Tick Values */}
          {[minLat, (minLat + maxLat) / 2, maxLat].map((val, idx) => (
            <text
              key={idx}
              x={scaleX(val)}
              y={height - padding.bottom + 18}
              textAnchor="middle"
              fill="#475569"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {val.toFixed(2)} ms
            </text>
          ))}

          {/* Y Tick Values */}
          {viewMode === 'latency_reliability'
            ? [minRel, (minRel + maxRel) / 2, maxRel].map((val, idx) => (
                <text
                  key={idx}
                  x={padding.left - 10}
                  y={scaleYRel(val) + 4}
                  textAnchor="end"
                  fill="#475569"
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {val.toFixed(1)}%
                </text>
              ))
            : [minRuntime, (minRuntime + maxRuntime) / 2, maxRuntime].map((val, idx) => (
                <text
                  key={idx}
                  x={padding.left - 10}
                  y={scaleYRuntime(val) + 4}
                  textAnchor="end"
                  fill="#475569"
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {val.toFixed(1)} ms
                </text>
              ))}

          {/* Ideal Vector Line to Compromise Rank #1 */}
          {bestCompromise && (
            <line
              x1={scaleX(rawMinLat)}
              y1={
                viewMode === 'latency_reliability'
                  ? scaleYRel(rawMaxRel)
                  : scaleYRuntime(Math.min(...runtimes))
              }
              x2={scaleX(bestCompromise.metrics.averageDistance)}
              y2={
                viewMode === 'latency_reliability'
                  ? scaleYRel(bestCompromise.metrics.controlPlaneReliability * 100)
                  : scaleYRuntime(bestCompromise.metrics.runtimeMs)
              }
              stroke="#D97706"
              strokeWidth="1.5"
              strokeDasharray="2 3"
            />
          )}

          {/* Pareto Frontier Curve */}
          {paretoPoints.length > 1 && (
            <path
              d={frontierPath}
              fill="none"
              stroke="#0061AF"
              strokeWidth="2.5"
              strokeDasharray="5 3"
            />
          )}

          {/* Utopia Ideal Anchor */}
          <g
            transform={`translate(${scaleX(rawMinLat)}, ${
              viewMode === 'latency_reliability'
                ? scaleYRel(rawMaxRel)
                : scaleYRuntime(Math.min(...runtimes))
            })`}
          >
            <circle r="7" fill="#FFF200" stroke="#231F20" strokeWidth="1.5" />
            <circle r="2.5" fill="#231F20" />
            <text
              x="11"
              y="4"
              fill="#0F172A"
              fontSize="10"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {viewMode === 'latency_reliability'
                ? `Ideal (${rawMinLat.toFixed(2)}ms, ${rawMaxRel.toFixed(1)}%)`
                : `Ideal (${rawMinLat.toFixed(2)}ms, ${Math.min(...runtimes).toFixed(2)}ms)`}
            </text>
          </g>

          {/* Algorithm Data Points */}
          {liveResults.map((res, idx) => {
            const x = scaleX(res.metrics.averageDistance);
            const y =
              viewMode === 'latency_reliability'
                ? scaleYRel(res.metrics.controlPlaneReliability * 100)
                : scaleYRuntime(res.metrics.runtimeMs);

            const isSelected = selectedAlgorithmId === res.algorithm;
            const isHovered = hoveredAlgo === res.algorithm;
            const isPareto = res.isParetoOptimal;

            const pointColor = isPareto
              ? '#0061AF'
              : res.algorithm === 'bandit_rl'
              ? '#844349'
              : '#64748B';

            // Stagger vertically when algorithms share nearly identical (x, y) coordinates
            const closePeers = liveResults.filter(
              (other, oIdx) =>
                oIdx < idx &&
                Math.abs(scaleX(other.metrics.averageDistance) - x) < 42 &&
                Math.abs(
                  (viewMode === 'latency_reliability'
                    ? scaleYRel(other.metrics.controlPlaneReliability * 100)
                    : scaleYRuntime(other.metrics.runtimeMs)) - y
                ) < 18
            ).length;
            const labelOffsetY = -13 - closePeers * 13;

            return (
              <g
                key={res.algorithm}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredAlgo(res.algorithm)}
                onMouseLeave={() => setHoveredAlgo(null)}
                onClick={() => onSelectAlgorithm?.(res)}
              >
                {(isSelected || isHovered) && (
                  <circle
                    cx={x}
                    cy={y}
                    r="17"
                    fill="none"
                    stroke="#844349"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                  />
                )}

                {isPareto && (
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill="rgba(0, 97, 175, 0.14)"
                    stroke="#0061AF"
                    strokeWidth="1.2"
                  />
                )}

                <circle
                  cx={x}
                  cy={y}
                  r={isPareto ? 7.5 : 6}
                  fill={pointColor}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />

                {res.compromiseRank === 1 && (
                  <circle cx={x} cy={y} r="3" fill="#FFF200" />
                )}

                <text
                  x={x}
                  y={y + labelOffsetY}
                  textAnchor="middle"
                  fill={isPareto ? '#004987' : '#334155'}
                  fontSize="11"
                  fontWeight={isPareto ? '700' : '600'}
                >
                  {SHORT_NAME[res.algorithm] || res.algorithmName}
                  {res.compromiseRank === 1 ? ' ★#1' : ''}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Dynamically Computed RQ2 & Operational Decision Verdict */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-5 border-t border-slate-200 text-xs">
        <div className="bg-[#FAFBFD] border border-slate-200 rounded-md p-4">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h4 className="font-bold text-slate-900">
              Non-Dominated Pareto Set Identification (RQ2)
            </h4>
            <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EBF4FC] text-[#0057A8]">
              {paretoPoints.length} / {liveResults.length} Optimal
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            On <strong>{topologyName}</strong> (<em>k = {controllerBudget}</em>, Seed{' '}
            {seed}) under the{' '}
            <strong>
              {activeScope === 'latency_reliability'
                ? '2D Latency × N-1 Survivability'
                : activeScope === 'latency_runtime'
                ? '2D Latency × Runtime'
                : '3D Tri-Objective'}
            </strong>{' '}
            criterion, the non-dominated frontier consists of{' '}
            <strong className="text-[#0057A8]">
              {paretoPoints.map((p) => SHORT_NAME[p.algorithm] || p.algorithmName).join(', ')}
            </strong>
            .
          </p>
          {dominanceReasons.length > 0 && (
            <div className="mt-2 pt-2 border-t border-slate-200/80 text-[11px] text-slate-600 font-mono">
              Dominated:{' '}
              {dominanceReasons
                .map((d) => `${d.dominated} (by ${d.by})`)
                .join(' · ')}
            </div>
          )}
        </div>

        <div className="bg-[#FAFBFD] border border-slate-200 rounded-md p-4">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h4 className="font-bold text-[#84383E]">
              Live Scenario Operational Verdict ({dominantPriorityLabel})
            </h4>
            <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 border border-amber-300 text-[#84383E]">
              w = {Math.round((weights.latency / wTotal) * 100)}/
              {Math.round((weights.reliability / wTotal) * 100)}/
              {Math.round((weights.runtime / wTotal) * 100)}
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            <strong>#1 Compromise Winner:</strong>{' '}
            <span className="text-[#0057A8] font-bold">
              {bestCompromise.algorithmName}
            </span>{' '}
            (L̄ = {bestCompromise.metrics.averageDistance.toFixed(2)} ms, Rel ={' '}
            {(bestCompromise.metrics.controlPlaneReliability * 100).toFixed(1)}%, T ={' '}
            {bestCompromise.metrics.runtimeMs.toFixed(2)} ms).{' '}
            {greedyRes && (
              <>
                <strong>Greedy k-Center</strong> executes in{' '}
                <strong>{greedyRes.metrics.runtimeMs.toFixed(3)} ms</strong> and captures{' '}
                <strong className="text-emerald-700">{greedyCapturePct}%</strong> of
                the latency reduction achieved by{' '}
                <strong>{SHORT_NAME[lowestLatencyRes.algorithm]}</strong>.
              </>
            )}
          </p>
          <div className="mt-2 pt-2 border-t border-slate-200/80 text-[11px] text-slate-600 font-mono flex flex-wrap justify-between gap-2">
            <span>
              Lowest Latency: {SHORT_NAME[lowestLatencyRes.algorithm]} (
              {lowestLatencyRes.metrics.averageDistance.toFixed(2)} ms)
            </span>
            <span>
              Peak N-1 Rel: {SHORT_NAME[highestReliabilityRes.algorithm]} (
              {(highestReliabilityRes.metrics.controlPlaneReliability * 100).toFixed(1)}%)
            </span>
            <span>Complexity Tax ω: {complexityTaxOmega} ms/%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
