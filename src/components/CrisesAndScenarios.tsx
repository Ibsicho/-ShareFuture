import React, { useState } from 'react';
import { CRISES_DATA, SOLUTIONS_DATA } from '../data/frameworkData';
import { CrisisItem, ViewTab } from '../types';
import {
  Flame,
  TrendingUp,
  ChevronRight,
  ShieldAlert,
  Filter,
  Layers,
  Lightbulb
} from 'lucide-react';

interface CrisesAndScenariosProps {
  onSelectTab: (tab: ViewTab) => void;
}

export const CrisesAndScenarios: React.FC<CrisesAndScenariosProps> = ({ onSelectTab }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCrisis, setSelectedCrisis] = useState<CrisisItem | null>(CRISES_DATA[0]);

  const categories = ['All', 'Geopolitical', 'Economic', 'Environmental', 'Technological', 'Social'];

  const filteredCrises = selectedCategory === 'All'
    ? CRISES_DATA
    : CRISES_DATA.filter(c => c.category === selectedCategory);

  const linkedSolutions = selectedCrisis?.linkedSolutionIds
    ? SOLUTIONS_DATA.filter(s => selectedCrisis.linkedSolutionIds!.includes(s.number))
    : [];

  return (
    <section className="py-16 bg-[#FBFBFA] text-[#1E2530]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 pb-6 border-b border-gray-200">
          <span className="text-xs font-sans font-bold uppercase tracking-widest text-red-700 block mb-2">
            Part 1 · Diagnostic Threat Assessment
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A2463] tracking-tight">
            10 Interconnected Crises Threatening Collapse
          </h2>
          <p className="text-sm sm:text-base text-[#6C757D] font-sans mt-2 leading-relaxed">
            Humanity faces an unprecedented convergence of existential risks. None can be solved inside isolated borders or zero-sum rivalry; each crisis below maps directly to counter-solutions in this framework.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs font-sans font-semibold text-[#6C757D] mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Category:
          </span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0A2463] text-white'
                  : 'bg-white text-[#6C757D] hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Crisis List */}
          <div className="lg:col-span-6 space-y-3">
            {filteredCrises.map((crisis) => {
              const isSelected = selectedCrisis?.id === crisis.id;
              return (
                <button
                  type="button"
                  key={crisis.id}
                  id={`crisis-card-${crisis.id}`}
                  onClick={() => setSelectedCrisis(crisis)}
                  className={`w-full p-4 rounded-xl border transition-all text-left ${
                    isSelected
                      ? 'bg-white border-[#1E6091] shadow-sm ring-2 ring-[#1E6091]/15'
                      : 'bg-white hover:bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#0A2463] text-white flex items-center justify-center text-xs font-bold font-sans tabular-nums">
                        {crisis.id}
                      </span>
                      <h3 className="font-serif font-bold text-base text-[#0A2463]">
                        {crisis.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-sans font-semibold text-[#6C757D] shrink-0">
                      {crisis.category}
                    </span>
                  </div>

                  <p className="text-xs text-[#6C757D] font-sans mt-2 line-clamp-2 leading-relaxed">
                    {crisis.status}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-[11px] font-sans pt-2 border-t border-gray-100 tabular-nums">
                    <span className="font-semibold text-[#1E6091] flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-red-600" />
                      Trend: <span className="capitalize text-red-700">{crisis.trend}</span>
                    </span>
                    <span className="text-[#0A2463] font-bold">
                      {crisis.keyStat}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Deep Dive & Direct Solution Map */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-6">
            {selectedCrisis && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-gray-100 text-xs font-sans">
                  <span className="font-bold uppercase tracking-wider text-[#0A2463]">
                    Crisis #{selectedCrisis.id} · {selectedCrisis.category}
                  </span>
                  <span className="text-red-700 font-semibold flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" /> Severity: <span className="capitalize">{selectedCrisis.severity}</span>
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#0A2463] mt-4 mb-2">
                  {selectedCrisis.title}
                </h3>
                <p className="text-sm font-sans text-[#2B2D42] mb-4 leading-relaxed font-medium">
                  {selectedCrisis.status}
                </p>

                <div className="bg-[#FBFBFA] border border-gray-200 rounded-xl p-4 mb-5 text-xs text-[#6C757D] leading-relaxed">
                  <strong className="text-[#0A2463] block font-sans mb-1 text-xs uppercase tracking-wider">
                    Systemic Root Cause
                  </strong>
                  {selectedCrisis.description}
                </div>

                <div className="bg-red-50/70 border border-red-200 p-4 rounded-xl mb-5">
                  <div className="flex items-center gap-2 text-red-900 font-sans font-bold text-xs uppercase tracking-wide">
                    <ShieldAlert className="w-4 h-4 text-red-700" />
                    Unmitigated 2035–2050 Divergence Risk
                  </div>
                  <p className="text-sm text-red-950 font-sans mt-1.5 font-medium leading-relaxed">
                    {selectedCrisis.worseScenario2050}
                  </p>
                </div>

                {/* Mapped Structural Counter-Solutions */}
                {linkedSolutions.length > 0 && (
                  <div className="mb-5">
                    <div className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#2D6A4F] mb-2 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" />
                      Directly Neutralized By
                    </div>
                    <div className="space-y-2">
                      {linkedSolutions.map((sol) => (
                        <button
                          key={sol.id}
                          onClick={() => onSelectTab('solutions')}
                          className="w-full p-2.5 rounded-xl bg-emerald-50/60 hover:bg-emerald-50 border border-emerald-200/80 text-left flex items-center justify-between gap-2 transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-[#0A2463] block truncate">
                              Solution #{sol.number}: {sol.title}
                            </span>
                            <span className="text-[11px] text-[#2D6A4F] block truncate">{sol.kpi}</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#2D6A4F] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-[#0A2463] text-white p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-sans text-[#A8DADC] uppercase tracking-wider block font-bold">
                      Structural Response
                    </span>
                    <span className="font-serif font-bold text-base text-[#D4A017]">
                      Inspect All 10 Blueprint Solutions
                    </span>
                  </div>
                  <button
                    onClick={() => onSelectTab('solutions')}
                    className="bg-[#D4A017] hover:bg-[#b98a12] text-[#0A2463] px-4 py-2 rounded-lg text-xs font-sans font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    Explore Solutions <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* 8-Point Matrix */}
            <div className="bg-[#051538] text-white rounded-2xl p-6 border border-white/10 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-serif font-bold text-base text-[#A8DADC] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#D4A017]" />
                  8 Escalation Scenarios to Prevent (2035–2050)
                </h4>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-white/85 font-sans tabular-nums">
                <li className="flex items-start gap-2 bg-white/5 p-2.5 rounded-lg">
                  <span className="text-red-400 font-bold">1.</span>
                  <span>Great-power military &amp; nuclear escalation</span>
                </li>
                <li className="flex items-start gap-2 bg-white/5 p-2.5 rounded-lg">
                  <span className="text-red-400 font-bold">2.</span>
                  <span>Climate-driven fragility in tropical belts</span>
                </li>
                <li className="flex items-start gap-2 bg-white/5 p-2.5 rounded-lg">
                  <span className="text-red-400 font-bold">3.</span>
                  <span>Uninspected autonomous conflict loops</span>
                </li>
                <li className="flex items-start gap-2 bg-white/5 p-2.5 rounded-lg">
                  <span className="text-red-400 font-bold">4.</span>
                  <span>Global economic fracture into hostile blocs</span>
                </li>
                <li className="flex items-start gap-2 bg-white/5 p-2.5 rounded-lg">
                  <span className="text-red-400 font-bold">5.</span>
                  <span>Transboundary water &amp; harvest failures</span>
                </li>
                <li className="flex items-start gap-2 bg-white/5 p-2.5 rounded-lg">
                  <span className="text-red-400 font-bold">6.</span>
                  <span>High-lethality pandemic transit paralysis</span>
                </li>
                <li className="flex items-start gap-2 bg-white/5 p-2.5 rounded-lg">
                  <span className="text-red-400 font-bold">7.</span>
                  <span>Forced displacement exceeding 500M people</span>
                </li>
                <li className="flex items-start gap-2 bg-white/5 p-2.5 rounded-lg">
                  <span className="text-red-400 font-bold">8.</span>
                  <span>Breakdown of global treaty coordination</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
