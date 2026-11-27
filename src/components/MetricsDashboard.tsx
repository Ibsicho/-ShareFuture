import React, { useState, useMemo } from 'react';
import { PROGRESS_METRICS } from '../data/frameworkData';
import { ProgressMetric, ViewTab } from '../types';
import {
  BarChart3,
  Download,
  Radio,
  ArrowRight,
  SlidersHorizontal
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

interface MetricsDashboardProps {
  onSelectTab: (tab: ViewTab) => void;
}

export const MetricsDashboard: React.FC<MetricsDashboardProps> = ({ onSelectTab }) => {
  const [targetYear, setTargetYear] = useState<'2025' | '2030' | '2040' | '2075'>('2030');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMetricId, setSelectedMetricId] = useState<string>(PROGRESS_METRICS[6]?.id || 'clean-energy-share');

  const categories = ['All', 'Peace & Security', 'Prosperity & Equality', 'Planetary Health', 'Governance & Trust'];

  const filteredMetrics = selectedCategory === 'All'
    ? PROGRESS_METRICS
    : PROGRESS_METRICS.filter(m => m.category === selectedCategory);

  const selectedMetric: ProgressMetric = useMemo(() => {
    return PROGRESS_METRICS.find(m => m.id === selectedMetricId) || filteredMetrics[0] || PROGRESS_METRICS[0];
  }, [selectedMetricId, filteredMetrics]);

  // Build 2025 -> 2030 -> 2040 -> 2050 -> 2075 divergence curve (Path B vs Path A)
  const trajectoryData = useMemo(() => {
    const m = selectedMetric;
    const val2025 = m.currentVal;
    const val2030 = m.target2030Val;
    const val2040 = m.target2040Val;
    const val2075 = m.target2075Val ?? val2040;
    const val2050B = Number(((val2040 + val2075) / 2).toFixed(1));

    // Path A (business-as-usual / fragmentation) drifts the unfavorable direction
    const driftFactor = m.higherIsBetter ? -1 : 1;
    const magnitude = Math.max(Math.abs(val2025) * 0.18, 1);

    const clampNonNeg = (n: number) => Math.max(0, Number(n.toFixed(1)));

    return [
      {
        year: '2025',
        pathB: val2025,
        pathA: val2025,
      },
      {
        year: '2030',
        pathB: val2030,
        pathA: clampNonNeg(val2025 + driftFactor * magnitude * 0.45),
      },
      {
        year: '2040',
        pathB: val2040,
        pathA: clampNonNeg(val2025 + driftFactor * magnitude * 1.15),
      },
      {
        year: '2050',
        pathB: val2050B,
        pathA: clampNonNeg(val2025 + driftFactor * magnitude * 1.85),
      },
      {
        year: '2075',
        pathB: val2075,
        pathA: clampNonNeg(val2025 + driftFactor * magnitude * 2.5),
      },
    ];
  }, [selectedMetric]);

  const downloadReport = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(PROGRESS_METRICS, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `shared_future_metrics_${targetYear}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <section className="py-16 bg-[#FBFBFA] text-[#1E2530]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10 pb-6 border-b border-gray-200">
          <div>
            <span className="text-xs font-sans font-bold uppercase tracking-widest text-[#1E6091] block mb-2">
              Part 5 · Open Verification Ledger (2025–2075)
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A2463] tracking-tight">
              Global Progress &amp; Planetary Health Dashboard
            </h2>
            <p className="text-sm text-[#6C757D] font-sans mt-2 max-w-2xl leading-relaxed">
              Independent indicators tracking humanity&apos;s multi-decade trajectory from current systemic fragility toward 2075 ecological balance and peace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onSelectTab('horizon')}
              className="bg-[#0A2463] hover:bg-[#1E6091] text-white px-4 py-2 rounded-xl text-xs font-sans font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Radio className="w-3.5 h-3.5 text-[#95D5B2]" />
              Live Web-Grounded Pulse
            </button>
            <button
              onClick={downloadReport}
              className="bg-white hover:bg-gray-50 border border-gray-300 text-[#0A2463] px-3.5 py-2 rounded-xl text-xs font-sans font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#1E6091]" />
              Export Open Data
            </button>
          </div>
        </div>

        {/* Interactive 50-Year Trajectory Comparator Chart */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-gray-100 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>2025–2075 Scenario Simulator</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0A2463] mt-1">
                {selectedMetric.name} ({selectedMetric.unit})
              </h3>
              <p className="text-xs text-[#6C757D] mt-0.5">
                Comparing <strong className="text-[#2D6A4F]">Path B (Cooperation Target)</strong> against <strong className="text-red-700">Path A (Unmitigated Fragmentation)</strong>.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="metric-trajectory-select" className="text-xs font-semibold text-[#6C757D] whitespace-nowrap">
                Select Indicator:
              </label>
              <select
                id="metric-trajectory-select"
                value={selectedMetric.id}
                onChange={(e) => setSelectedMetricId(e.target.value)}
                className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-semibold text-[#0A2463] bg-[#FBFBFA] focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
              >
                {PROGRESS_METRICS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.category})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trajectoryData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="pathBFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="pathAFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#B91C1C" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#B91C1C" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#4B5563' }} />
                <YAxis tick={{ fontSize: 12, fill: '#4B5563' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E5E7EB',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="pathB"
                  name={`Path B: Shared Future (${selectedMetric.unit})`}
                  stroke="#2D6A4F"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#pathBFill)"
                />
                <Area
                  type="monotone"
                  dataKey="pathA"
                  name={`Path A: Fragmentation (${selectedMetric.unit})`}
                  stroke="#B91C1C"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#pathAFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6C757D]">
            <span>
              2075 Target: <strong className="text-[#2D6A4F] tabular-nums">{selectedMetric.target2075 || selectedMetric.target2040}</strong>
              {selectedMetric.pathABaseline2050 && (
                <> · Unmitigated 2050 Risk: <strong className="text-red-700 tabular-nums">{selectedMetric.pathABaseline2050}</strong></>
              )}
            </span>
            <span className="italic">Source: {selectedMetric.source}</span>
          </div>
        </div>

        {/* Target Horizon Selector & Category Filters */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#0A2463] text-white'
                    : 'bg-gray-100 text-[#6C757D] hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 self-end lg:self-auto">
            <span className="text-xs font-sans font-semibold text-[#6C757D] mr-1">
              Horizon:
            </span>
            <div className="bg-gray-100 p-1 rounded-xl flex items-center gap-1 border border-gray-200 tabular-nums">
              {(['2025', '2030', '2040', '2075'] as const).map((yr) => (
                <button
                  key={yr}
                  onClick={() => setTargetYear(yr)}
                  className={`px-3 py-1 rounded-lg text-xs font-sans font-bold transition-colors ${
                    targetYear === yr
                      ? yr === '2075' || yr === '2040'
                        ? 'bg-[#2D6A4F] text-white'
                        : yr === '2030'
                        ? 'bg-[#0A2463] text-white'
                        : 'bg-white text-[#0A2463] shadow-2xs'
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  {yr === '2025' ? '2025 Base' : `${yr}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMetrics.map((metric) => {
            const displayTarget =
              targetYear === '2025'
                ? metric.current2025
                : targetYear === '2030'
                ? metric.target2030
                : targetYear === '2040'
                ? metric.target2040
                : metric.target2075 || metric.target2040;

            const isCharted = selectedMetric.id === metric.id;

            return (
              <div
                key={metric.id}
                id={`metric-card-${metric.id}`}
                onClick={() => setSelectedMetricId(metric.id)}
                className={`bg-white border rounded-2xl p-6 transition-all flex flex-col justify-between cursor-pointer ${
                  isCharted
                    ? 'border-[#1E6091] ring-2 ring-[#1E6091]/15 shadow-sm'
                    : 'border-gray-200 hover:border-[#1E6091]/60'
                }`}
              >
                <div>
                  {/* Clean typographic status & category metadata */}
                  <div className="flex items-center justify-between gap-2 mb-3 text-[11px] font-sans">
                    <span className="font-bold uppercase tracking-wider text-[#1E6091]">
                      {metric.category}
                    </span>
                    <span
                      className={`font-bold ${
                        metric.status === 'on-track'
                          ? 'text-emerald-700'
                          : metric.status === 'needs-work'
                          ? 'text-amber-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {metric.status === 'on-track'
                        ? '· On Track'
                        : metric.status === 'needs-work'
                        ? '· Needs Acceleration'
                        : '· Critical Priority'}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-[#0A2463] leading-snug">
                    {metric.name}
                  </h3>
                  <p className="text-xs text-[#6C757D] font-sans mt-2 leading-relaxed">
                    {metric.description}
                  </p>

                  {/* Highlight Values Box */}
                  <div className="mt-5 p-4 rounded-xl bg-[#FBFBFA] border border-gray-200 tabular-nums">
                    <div className="flex items-center justify-between text-xs font-sans text-gray-500 mb-1">
                      <span>2025 Baseline</span>
                      <span className="font-bold text-[#0A2463]">{targetYear} Target</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-sans font-semibold text-gray-700">
                        {metric.current2025}
                      </span>
                      <span className={`text-lg font-serif font-bold text-right ${
                        targetYear === '2025' ? 'text-gray-900' : 'text-[#2D6A4F]'
                      }`}>
                        {displayTarget}
                      </span>
                    </div>

                    <div className="mt-3 text-[11px] font-sans text-gray-500 flex items-center justify-between pt-2 border-t border-gray-200/70">
                      <span>2030: {metric.target2030}</span>
                      <span>2075: {metric.target2075 || metric.target2040}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-sans text-[#6C757D]">
                  <span className="italic truncate max-w-[190px]">{metric.source}</span>
                  <span className="text-[#1E6091] font-semibold">
                    {isCharted ? 'Showing in chart' : 'Plot curve →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Progress Summary Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#0A2463] to-[#1E6091] text-white rounded-2xl p-6 sm:p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-sans uppercase tracking-wider text-[#D4A017] font-bold">
              Independent Civic Verification
            </span>
            <h3 className="font-serif text-2xl font-bold text-white mt-1">
              Open Ledger Accountability · Tracked Live to 2075
            </h3>
            <p className="text-xs sm:text-sm text-[#A8DADC] mt-1.5 max-w-2xl font-sans">
              No nation or consortium self-reports without independent academic, satellite, and citizen audit. Click any metric above to plot its 50-year Path A vs Path B divergence.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onSelectTab('actions')}
              className="bg-[#D4A017] hover:bg-[#b98a12] text-[#0A2463] px-5 py-3 rounded-xl text-xs font-sans font-bold transition-colors flex items-center gap-1.5"
            >
              <span>Contribute Today</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
