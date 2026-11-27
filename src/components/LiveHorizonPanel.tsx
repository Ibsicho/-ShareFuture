import React, { useState, useEffect } from 'react';
import { ViewTab } from '../types';
import {
  Radio,
  Search,
  Sparkles,
  ExternalLink,
  Loader2,
  ArrowRight,
  Globe2,
  ShieldCheck,
  Clock,
  Lightbulb,
  AlertCircle
} from 'lucide-react';

interface LiveHorizonPanelProps {
  onSelectTab: (tab: ViewTab) => void;
  initialQuery?: string;
  compact?: boolean;
}

interface GroundedSource {
  title: string;
  uri: string;
}

interface BriefingResponse {
  briefingMarkdown: string;
  sources: GroundedSource[];
  generatedAt: string;
}

const PRESET_QUERIES = [
  {
    label: 'Global AI Governance & Safety Treaties',
    query: 'Latest United Nations and multilateral AI safety governance frameworks and autonomous weapons talks 2025 2026',
    focusArea: 'Technology & AI Safety (IASA)',
  },
  {
    label: 'African Union Agenda 2063 & Nile Cooperation',
    query: 'African Union Agenda 2063 peace integration and Nile Basin transboundary water diplomacy updates',
    focusArea: 'Horn of Africa & Gadaa Diplomacy',
  },
  {
    label: 'Clean Energy & Carbon Pricing Momentum',
    query: 'Global renewable electricity capacity growth carbon pricing and climate adaptation finance latest data',
    focusArea: 'Planetary Health & Carbon Price',
  },
  {
    label: 'Peacekeeping & Global Military Spending',
    query: 'SIPRI global military expenditure trends and multilateral ceasefire diplomacy efforts',
    focusArea: 'Global Peace Dividend ($200B/yr)',
  },
];

export const LiveHorizonPanel: React.FC<LiveHorizonPanelProps> = ({
  onSelectTab,
  initialQuery,
  compact = false,
}) => {
  const [queryInput, setQueryInput] = useState(
    initialQuery || PRESET_QUERIES[0].query
  );
  const [selectedFocus, setSelectedFocus] = useState(PRESET_QUERIES[0].focusArea);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [briefing, setBriefing] = useState<BriefingResponse | null>(null);

  const fetchLiveBriefing = async (queryText: string, focusArea?: string) => {
    if (!queryText.trim()) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/gemini/horizon-briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText.trim(), focusArea }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not retrieve live horizon briefing.');
      }
      setBriefing(data);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to connect to live horizon briefing service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      setQueryInput(initialQuery);
      fetchLiveBriefing(initialQuery, 'Global Horizon Inquiry');
    }
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLiveBriefing(queryInput, selectedFocus);
  };

  // Render clean structured blocks from Markdown headings (###) and bullets
  const renderFormattedBriefing = (md: string) => {
    const lines = md.split('\n');
    return (
      <div className="space-y-3 text-sm text-[#1E2530] leading-relaxed font-sans">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) return null;
          if (trimmed.startsWith('### ')) {
            return (
              <h4
                key={idx}
                className="font-serif text-lg font-bold text-[#0A2463] pt-3 first:pt-0 border-b border-gray-100 pb-1.5"
              >
                {trimmed.replace(/^###\s+/, '')}
              </h4>
            );
          }
          if (trimmed.startsWith('## ')) {
            return (
              <h3 key={idx} className="font-serif text-xl font-bold text-[#0A2463] pt-3">
                {trimmed.replace(/^##\s+/, '')}
              </h3>
            );
          }
          if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            const cleanBullet = trimmed.slice(2).replace(/\*\*(.*?)\*\*/g, '$1');
            return (
              <div key={idx} className="flex items-start gap-2.5 pl-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] mt-2 shrink-0" />
                <p className="text-xs sm:text-sm text-[#2B2D42]">{cleanBullet}</p>
              </div>
            );
          }
          const formattedText = trimmed.replace(/\*\*(.*?)\*\*/g, '$1');
          return (
            <p key={idx} className="text-xs sm:text-sm text-[#2B2D42]">
              {formattedText}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <section className={compact ? 'py-8' : 'py-16 bg-[#FBFBFA] text-[#1E2530]'}>
      <div className={compact ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        {/* Header (Full page mode) */}
        {!compact && (
          <div className="max-w-3xl mb-10 pb-6 border-b border-gray-200">
            <span className="text-xs font-sans font-bold uppercase tracking-widest text-[#2D6A4F] block mb-2">
              Real-Time Strategic Intelligence · Google Search Grounded
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A2463] tracking-tight">
              2025–2075 Live Horizon Pulse
            </h2>
            <p className="text-sm sm:text-base text-[#6C757D] font-sans mt-2 leading-relaxed">
              Query live global treaty talks, climate breakthroughs, African Union diplomacy, and frontier AI accords. Every briefing anchors current real-world evidence directly into the 10 Solutions &amp; 50-year Roadmap.
            </p>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-gray-100 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E6091]">
                <Radio className="w-4 h-4 text-[#2D6A4F]" />
                <span>Always Up-to-Date Grounded Research</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0A2463] mt-1">
                Live Global Developments &amp; Framework Alignment
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#6C757D]">
              <ShieldCheck className="w-4 h-4 text-[#2D6A4F]" />
              <span>Cited directly from live web sources</span>
            </div>
          </div>

          {/* Preset Curated Briefings */}
          <div className="mb-5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6C757D] block mb-2.5">
              One-Click Live Briefings:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_QUERIES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setQueryInput(preset.query);
                    setSelectedFocus(preset.focusArea);
                    fetchLiveBriefing(preset.query, preset.focusArea);
                  }}
                  className="px-3.5 py-2 rounded-lg border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#1E6091] text-xs font-semibold text-[#0A2463] transition-colors flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Query Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 mb-6">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Ask about any current treaty, climate milestone, regional mediation, or AI safety update..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1E6091] bg-white"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !queryInput.trim()}
              className="px-5 py-2.5 rounded-xl bg-[#0A2463] hover:bg-[#1E6091] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#D4A017]" />
                  Searching Web &amp; Synthesizing...
                </>
              ) : (
                <>
                  <Globe2 className="w-4 h-4 text-[#D4A017]" />
                  Run Live Briefing
                </>
              )}
            </button>
          </form>

          {/* Error Notice */}
          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 flex items-start gap-2.5 mb-6">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold">Live Briefing Interrupted</strong>
                <span>{errorMsg}</span>
              </div>
            </div>
          )}

          {/* Output Panel */}
          {briefing ? (
            <div className="space-y-6">
              <div className="p-5 sm:p-6 rounded-xl bg-[#FBFBFA] border border-gray-200 max-w-none">
                <div className="flex items-center justify-between text-[11px] text-[#6C757D] mb-4 pb-2.5 border-b border-gray-200">
                  <span>Focus: <strong className="text-[#0A2463]">{selectedFocus}</strong></span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Clock className="w-3 h-3" /> Retrieved {new Date(briefing.generatedAt).toLocaleTimeString()}
                  </span>
                </div>
                {renderFormattedBriefing(briefing.briefingMarkdown)}
              </div>

              {/* Grounded Citations */}
              {briefing.sources.length > 0 && (
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#0A2463] mb-2.5">
                    Verified Web Sources ({briefing.sources.length})
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {briefing.sources.slice(0, 6).map((src, idx) => (
                      <a
                        key={idx}
                        href={src.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl border border-gray-200 bg-white hover:border-[#1E6091] transition-colors flex items-center justify-between gap-2 text-xs group"
                      >
                        <span className="font-medium text-[#0A2463] group-hover:text-[#1E6091] truncate">
                          {src.title}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#1E6091] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Cross-Module Next Steps */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#6C757D]">
                  Connect this intelligence to citizen execution:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onSelectTab('solutions')}
                    className="px-3 py-1.5 rounded-lg bg-[#F5F6F8] hover:bg-gray-200 text-xs font-semibold text-[#0A2463] flex items-center gap-1 transition-colors"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#2D6A4F]" /> 10 Solutions
                  </button>
                  <button
                    onClick={() => onSelectTab('circles')}
                    className="px-3 py-1.5 rounded-lg bg-[#F5F6F8] hover:bg-gray-200 text-xs font-semibold text-[#0A2463] flex items-center gap-1 transition-colors"
                  >
                    Discuss in Dialogue Circles <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            !loading && (
              <div className="p-6 rounded-xl bg-[#FBFBFA] border border-dashed border-gray-300 text-center">
                <Globe2 className="w-8 h-8 text-[#1E6091] mx-auto mb-2" />
                <p className="text-sm font-semibold text-[#0A2463]">
                  Select any briefing topic above or enter a custom global question
                </p>
                <p className="text-xs text-[#6C757D] mt-1 max-w-xl mx-auto">
                  Pulls live web-grounded facts and synthesizes them directly against the 2025–2075 Shared Future targets.
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
