import React, { useState, useMemo } from 'react';
import { DialogueCircle } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { 
  Globe2, 
  Sparkles, 
  Languages, 
  Users, 
  BarChart3, 
  PieChart as PieIcon, 
  CheckCircle2, 
  Plus, 
  HeartHandshake,
  TrendingUp,
  Award
} from 'lucide-react';

interface CircleLanguageDiversityBannerProps {
  circles: DialogueCircle[];
  onStartCircle: () => void;
  currentLanguage?: string;
}

// Distinct accessible palette matching Shared Future styling
const PALETTE = [
  '#0A2463', // Deep Navy
  '#1E6091', // Marine Blue
  '#059669', // Emerald Green
  '#D4A017', // Gold
  '#7C3AED', // Purple
  '#DC2626', // Crimson Red
  '#EA580C', // Orange
  '#0284C7', // Sky Blue
  '#0D9488', // Teal
  '#BE185D', // Pink
  '#4F46E5', // Indigo
  '#65A30D'  // Lime
];

export const CircleLanguageDiversityBanner: React.FC<CircleLanguageDiversityBannerProps> = ({
  circles,
  onStartCircle
}) => {
  const [chartType, setChartType] = useState<'bar' | 'pie'>('bar');

  // Compute language distribution statistics across circles
  const { 
    languageData, 
    totalUniqueLanguages, 
    multilingualPercentage, 
    topLanguage, 
    totalLanguageInstances 
  } = useMemo(() => {
    const langCounts: Record<string, number> = {};
    let multiCount = 0;
    let totalInstances = 0;

    circles.forEach(c => {
      const langs = c.languages || ['English'];
      if (langs.length > 1) {
        multiCount++;
      }
      langs.forEach(lang => {
        const trimmed = lang.trim();
        langCounts[trimmed] = (langCounts[trimmed] || 0) + 1;
        totalInstances++;
      });
    });

    const sorted = Object.entries(langCounts)
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / circles.length) * 100)
      }))
      .sort((a, b) => b.count - a.count);

    const multiPct = circles.length > 0 ? Math.round((multiCount / circles.length) * 100) : 0;
    const top = sorted[0]?.name || 'English';

    return {
      languageData: sorted,
      totalUniqueLanguages: sorted.length,
      multilingualPercentage: multiPct,
      topLanguage: top,
      totalLanguageInstances: totalInstances
    };
  }, [circles]);

  // Custom Recharts Tooltip for high clarity
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0A2463] text-white p-3 rounded-xl shadow-xl border border-blue-400/30 text-xs font-sans">
          <div className="font-bold text-sm text-[#D4A017] flex items-center gap-1.5 mb-1">
            <Languages className="w-4 h-4 text-[#D4A017]" />
            <span>{data.name}</span>
          </div>
          <div className="text-gray-200">
            Active in <strong className="text-white">{data.count}</strong> dialogue circle{data.count !== 1 ? 's' : ''}
          </div>
          <div className="text-emerald-400 text-[11px] font-semibold mt-0.5">
            Spoken in {data.percentage}% of all registered global hubs
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-7 mb-10 shadow-xs">
      
      {/* Top Banner Header & Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-sans font-bold uppercase tracking-wider mb-2 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Linguistic Pluralism &amp; Cultural Equity
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#0A2463]">
            Global Dialogue Language Distribution
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-sans mt-1 max-w-2xl leading-relaxed">
            Encouraging circles to speak in mother tongues and local dialects. Real-time AI interpretation ensures zero communication barriers across diverse socio-cultural backgrounds.
          </p>
        </div>

        {/* Action & Toggle Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Chart Type Toggle */}
          <div className="inline-flex bg-gray-100 p-1 rounded-xl border border-gray-200">
            <button
              onClick={() => setChartType('bar')}
              title="Bar Chart View"
              className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold flex items-center gap-1.5 transition-all ${
                chartType === 'bar'
                  ? 'bg-white text-[#0A2463] shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Rankings</span>
            </button>
            <button
              onClick={() => setChartType('pie')}
              title="Donut / Share View"
              className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold flex items-center gap-1.5 transition-all ${
                chartType === 'pie'
                  ? 'bg-white text-[#0A2463] shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <PieIcon className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>

          <button
            onClick={onStartCircle}
            className="px-4 py-2 bg-[#0A2463] hover:bg-[#1E6091] text-white rounded-xl text-xs font-sans font-bold flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
          >
            <Plus className="w-3.5 h-3.5 text-[#D4A017]" />
            <span>Host in Your Native Tongue</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 my-6">
        
        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200">
          <div className="flex items-center justify-between text-gray-500 mb-1">
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider">Unique Languages</span>
            <Globe2 className="w-4 h-4 text-[#1E6091]" />
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#0A2463]">
            {totalUniqueLanguages}
          </div>
          <div className="text-[11px] text-gray-500 font-sans mt-0.5">
            Spoken across {circles.length} global hubs
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200">
          <div className="flex items-center justify-between text-gray-500 mb-1">
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider">Multilingual Hubs</span>
            <HeartHandshake className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-emerald-700">
            {multilingualPercentage}%
          </div>
          <div className="text-[11px] text-gray-500 font-sans mt-0.5">
            Circles supporting 2+ languages
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200">
          <div className="flex items-center justify-between text-gray-500 mb-1">
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider">Regional Hub Voices</span>
            <Languages className="w-4 h-4 text-[#D4A017]" />
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#0A2463]">
            8+
          </div>
          <div className="text-[11px] text-gray-500 font-sans mt-0.5">
            Nairobi Swahili, Cairo Arabic, São Paulo PT
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200">
          <div className="flex items-center justify-between text-gray-500 mb-1">
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider">AI Live Translation</span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-purple-700">
            100%
          </div>
          <div className="text-[11px] text-gray-500 font-sans mt-0.5">
            Zero-barrier sub-second translation
          </div>
        </div>

      </div>

      {/* Main Recharts Visualization Area */}
      <div className="bg-[#FAFBFD] p-5 sm:p-6 rounded-2xl border border-gray-200">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h4 className="font-sans font-bold text-sm text-[#0A2463] flex items-center gap-1.5">
              <span>{chartType === 'bar' ? 'Circle Representation by Spoken Language' : 'Language Share in Active Dialogue Circles'}</span>
              <span className="text-[10px] font-mono bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-semibold">
                Live Network Data
              </span>
            </h4>
            <p className="text-xs text-gray-500 font-sans mt-0.5">
              Hover over bars to see circles representation count and percentage
            </p>
          </div>

          <div className="text-xs font-sans text-gray-500 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0A2463]"></span>
            <span>Primary Global Hubs</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669]"></span>
            <span>Regional Native Tongues</span>
          </div>
        </div>

        {/* Chart View */}
        <div className="h-64 sm:h-72 w-full">
          {chartType === 'bar' ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={languageData}
                margin={{ top: 15, right: 15, left: -10, bottom: 25 }}
              >
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#4B5563', fontSize: 11, fontFamily: 'sans-serif' }}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                />
                <YAxis 
                  allowDecimals={false}
                  tick={{ fill: '#6B7280', fontSize: 11, fontFamily: 'sans-serif' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {languageData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={PALETTE[index % PALETTE.length]} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip content={<CustomTooltip />} />
                <Pie
                  data={languageData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={3}
                >
                  {languageData.map((entry, index) => (
                    <Cell 
                      key={`pie-cell-${index}`} 
                      fill={PALETTE[index % PALETTE.length]} 
                    />
                  ))}
                </Pie>
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  formatter={(value) => <span className="text-xs font-sans text-gray-700">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Diversity Insight Callout */}
        <div className="mt-4 pt-4 border-t border-gray-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-sans text-gray-600">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Diversity Milestone:</strong> Over <strong>{multilingualPercentage}%</strong> of active dialogue circles intentionally pair a global lingua franca with a local indigenous tongue (e.g., Swahili in Nairobi, Portuguese in Brazil, Salish in Vancouver).
            </span>
          </div>

          <div className="text-[11px] text-[#0A2463] font-bold bg-blue-50/80 px-2.5 py-1 rounded-lg border border-blue-200 shrink-0">
            {totalUniqueLanguages} Active Linguistic Bridges
          </div>
        </div>

      </div>

    </div>
  );
};
