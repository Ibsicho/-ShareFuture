import React, { useState } from 'react';
import { ViewTab } from '../types';
import compassArtwork from '../assets/images/shared_future_compass_1794861624797.jpg';
import {
  ArrowRight,
  Sparkles,
  Flame,
  ShieldAlert,
  TrendingUp,
  FileText,
  Zap,
  Radio,
  Leaf,
  Globe2,
  Landmark,
  ShieldCheck
} from 'lucide-react';

interface HeroSectionProps {
  onSelectTab: (tab: ViewTab) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectTab }) => {
  const [activePath, setActivePath] = useState<'b' | 'a'>('b');

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#051538] via-[#0A2463] to-[#0D2B6B] text-white py-14 sm:py-20 border-b border-[#1E6091]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Museum-grade Two-Column Hero Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="text-xs font-sans font-semibold uppercase tracking-widest text-[#D4A017] mb-3">
              Planetary Framework · 2025–2075 Transition Horizon
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.12] mb-5">
              A Framework for Global Cooperation &amp; Shared Prosperity
            </h1>

            <p className="text-base sm:text-lg text-[#A8DADC] font-sans leading-relaxed max-w-2xl mb-8">
              Humanity stands at a civilizational fork. We choose to shift from zero-sum domination to positive-sum co-elevation — healing ancestral wounds, securing frontier AI and ecological boundaries, and building a flourishing world for generations unborn.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                id="hero-read-manifesto-btn"
                onClick={() => onSelectTab('manifesto')}
                className="bg-[#D4A017] hover:bg-[#b98a12] text-[#0A2463] font-sans font-bold px-5 py-3 rounded-xl shadow-md transition-colors flex items-center gap-2 text-sm"
              >
                <FileText className="w-4 h-4" />
                Read &amp; Sign Declaration
              </button>

              <button
                id="hero-horizon-pulse-btn"
                onClick={() => onSelectTab('horizon')}
                className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-sans font-semibold px-4 py-3 rounded-xl transition-colors flex items-center gap-2 text-sm"
              >
                <Radio className="w-4 h-4 text-[#95D5B2]" />
                Live 2025–2075 Pulse
              </button>

              <button
                id="hero-execution-innovation-btn"
                onClick={() => onSelectTab('execution-innovation')}
                className="text-amber-300 hover:text-amber-200 font-sans font-semibold px-3 py-3 text-sm flex items-center gap-1.5 transition-colors"
              >
                <Zap className="w-4 h-4" />
                <span>Fast-Track Suite</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Clean metadata strip */}
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A8DADC] font-sans tabular-nums">
              <span>10 Interconnected Crises</span>
              <span className="text-white/30">·</span>
              <span>10 Structural Solutions</span>
              <span className="text-white/30">·</span>
              <span>50-Year Verified Metrics (to 2075)</span>
              <span className="text-white/30">·</span>
              <button
                onClick={() => onSelectTab('actions')}
                className="text-[#95D5B2] hover:underline font-semibold inline-flex items-center gap-1"
              >
                <Flame className="w-3.5 h-3.5 text-[#D4A017]" /> Take Today&apos;s Action
              </button>
            </div>
          </div>

          {/* Bespoke Editorial Illustration Frame */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#051538] shadow-2xl">
              <img
                src={compassArtwork}
                alt="Armillary sphere and world meridian globe illustrating global cooperation"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="p-4 bg-[#051538]/95 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="font-serif italic text-[#D4A017]">
                  &quot;Compete to elevate; never to eliminate.&quot;
                </span>
                <button
                  onClick={() => onSelectTab('circles')}
                  className="text-[#A8DADC] hover:text-white font-semibold flex items-center gap-1 shrink-0"
                >
                  <span>Dialogue Circles</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Core Paradigm Shift Architecture */}
        <div className="bg-white/5 border border-white/15 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs uppercase font-sans tracking-wider font-bold text-[#D4A017]">
                Core Philosophy
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                From Negative Rivalry to Positive Competition
              </h2>
            </div>
            <p className="font-serif italic text-sm text-[#A8DADC] max-w-md">
              Competition is healthy when it raises everyone&apos;s standard of excellence, and destructive when it seeks the elimination of a neighbor.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <div className="bg-[#051538]/80 border border-white/10 rounded-xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-red-300 font-semibold mb-1">Old Zero-Sum Model</div>
              <div className="text-xs text-white/60 line-through">I win only if you lose</div>
              <div className="my-2.5 flex items-center gap-1.5 text-xs text-[#D4A017] font-semibold">
                <TrendingUp className="w-3.5 h-3.5" /> Shift To
              </div>
              <div className="text-sm font-bold text-[#95D5B2]">Positive-Sum Co-Elevation</div>
            </div>

            <div className="bg-[#051538]/80 border border-white/10 rounded-xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-red-300 font-semibold mb-1">Old Dominance Model</div>
              <div className="text-xs text-white/60 line-through">Extraction &amp; Subjugation</div>
              <div className="my-2.5 flex items-center gap-1.5 text-xs text-[#D4A017] font-semibold">
                <TrendingUp className="w-3.5 h-3.5" /> Shift To
              </div>
              <div className="text-sm font-bold text-[#95D5B2]">Mutual Sovereignty &amp; Commons</div>
            </div>

            <div className="bg-[#051538]/80 border border-white/10 rounded-xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-red-300 font-semibold mb-1">Old Grievance Model</div>
              <div className="text-xs text-white/60 line-through">Cycle of Ancestral Revenge</div>
              <div className="my-2.5 flex items-center gap-1.5 text-xs text-[#D4A017] font-semibold">
                <TrendingUp className="w-3.5 h-3.5" /> Shift To
              </div>
              <div className="text-sm font-bold text-[#95D5B2]">Truth, Araara &amp; Shared Repair</div>
            </div>

            <div className="bg-[#051538]/80 border border-white/10 rounded-xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-red-300 font-semibold mb-1">Old Tribal Model</div>
              <div className="text-xs text-white/60 line-through">Neighbor as Existential Threat</div>
              <div className="my-2.5 flex items-center gap-1.5 text-xs text-[#D4A017] font-semibold">
                <TrendingUp className="w-3.5 h-3.5" /> Shift To
              </div>
              <div className="text-sm font-bold text-[#95D5B2]">Ubuntu &amp; Safuu Stewardship</div>
            </div>
          </div>
        </div>

        {/* The Fork in the Road: Interactive Comparison */}
        <div className="bg-[#051538] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
            <div>
              <span className="text-xs uppercase font-sans tracking-wider font-bold text-[#A8DADC]">
                Civilizational Scenario Modeler
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                The Fork in the Road (2025–2075)
              </h3>
            </div>

            <div className="bg-black/35 p-1 rounded-xl inline-flex border border-white/10 self-start md:self-auto">
              <button
                id="toggle-path-b-btn"
                onClick={() => setActivePath('b')}
                className={`px-4 py-2 rounded-lg text-xs font-sans font-bold transition-colors flex items-center gap-2 ${
                  activePath === 'b'
                    ? 'bg-[#2D6A4F] text-white'
                    : 'text-[#A8DADC] hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
                Path B: Renaissance (2075)
              </button>
              <button
                id="toggle-path-a-btn"
                onClick={() => setActivePath('a')}
                className={`px-4 py-2 rounded-lg text-xs font-sans font-bold transition-colors flex items-center gap-2 ${
                  activePath === 'a'
                    ? 'bg-red-950 text-red-200 border border-red-500/40'
                    : 'text-[#A8DADC] hover:text-white'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                Path A: Fragmentation (2050)
              </button>
            </div>
          </div>

          {activePath === 'b' ? (
            <div className="bg-[#0A2463]/55 border border-[#95D5B2]/30 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#95D5B2]">
                    Target Civilization Trajectory · Horizon 2075
                  </div>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                    Path B: Positive Competition, Historical Healing &amp; Renaissance 2.0
                  </h4>
                </div>
                <span className="text-xl font-bold text-[#D4A017] font-serif tabular-nums shrink-0">
                  2025 → 2075
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 text-[#95D5B2] font-bold mb-1.5 text-xs uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" /> Zero Active Wars
                  </div>
                  <p className="text-xs text-[#A8DADC] leading-relaxed">
                    Disputes arbitrated prior to kinetic escalation; permanent neutral hubs and GCSF crisis treaties prevent great-power conflict.
                  </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 text-[#95D5B2] font-bold mb-1.5 text-xs uppercase tracking-wider">
                    <Globe2 className="w-4 h-4" /> Universal Prosperity Floor
                  </div>
                  <p className="text-xs text-[#A8DADC] leading-relaxed">
                    Extreme poverty eradicated globally via Peace Dividend infrastructure and citizen automation dividends.
                  </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 text-[#95D5B2] font-bold mb-1.5 text-xs uppercase tracking-wider">
                    <Leaf className="w-4 h-4" /> Net-Negative Carbon &amp; Clean Grid
                  </div>
                  <p className="text-xs text-[#A8DADC] leading-relaxed">
                    99% clean global electricity and biosphere rewilding draw atmospheric CO2 back toward safe pre-crisis thresholds (365 ppm).
                  </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 text-[#95D5B2] font-bold mb-1.5 text-xs uppercase tracking-wider">
                    <Landmark className="w-4 h-4" /> Intergenerational Healing
                  </div>
                  <p className="text-xs text-[#A8DADC] leading-relaxed">
                    Truth commissions and Shared Future Investment Funds heal colonial and wartime trauma without revanchism.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#A8DADC] italic">
                  &quot;We did not inherit the Earth from our ancestors; we hold it in sacred trust for our children.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => onSelectTab('dashboard')}
                    className="text-xs font-bold text-[#95D5B2] hover:underline flex items-center gap-1"
                  >
                    Compare 2075 Metric Curves <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onSelectTab('roadmap')}
                    className="text-xs font-bold text-[#D4A017] hover:underline flex items-center gap-1"
                  >
                    Explore 4-Phase Roadmap <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-red-950/35 border border-red-500/35 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-red-300">
                    Baseline Warning · Unmitigated Trajectory
                  </div>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                    Path A: Fragmentation, Autonomous Escalation &amp; Collapse
                  </h4>
                </div>
                <span className="text-xl font-bold text-red-400 font-serif tabular-nums shrink-0">
                  2035–2050 Risk
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="bg-black/40 p-4 rounded-xl border border-red-500/20">
                  <div className="text-red-300 font-bold mb-1 text-xs uppercase">Nuclear Misalignment</div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Treaty expiration and hair-trigger autonomous warning loops escalate regional flashes into irreversible exchange.
                  </p>
                </div>
                <div className="bg-black/40 p-4 rounded-xl border border-red-500/20">
                  <div className="text-red-300 font-bold mb-1 text-xs uppercase">+2.5°C Ecosystem Breach</div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Simultaneous breadbasket failures, 500M+ displaced people, and militarized conflicts over shrinking aquifers.
                  </p>
                </div>
                <div className="bg-black/40 p-4 rounded-xl border border-red-500/20">
                  <div className="text-red-300 font-bold mb-1 text-xs uppercase">Unchecked AI Arms Race</div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Autonomous drone swarms and synthetic reality fracture destroy public truth and democratic oversight.
                  </p>
                </div>
                <div className="bg-black/40 p-4 rounded-xl border border-red-500/20">
                  <div className="text-red-300 font-bold mb-1 text-xs uppercase">Multilateral Collapse</div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Cooperative treaties shatter into hostile mercantilist blocs unable to coordinate pandemic or orbital safety.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-red-500/20 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-red-200 font-medium">
                  We have a decisive 10-year window to bend every curve toward Path B.
                </p>
                <button
                  onClick={() => onSelectTab('solutions')}
                  className="text-xs font-bold text-white bg-red-800 hover:bg-red-700 px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  Inspect the 10 Counter-Solutions <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
