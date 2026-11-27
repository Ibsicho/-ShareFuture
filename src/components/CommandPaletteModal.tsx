import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ViewTab } from '../types';
import { CRISES_DATA, SOLUTIONS_DATA, INITIAL_CIRCLES, ROADMAP_PHASES } from '../data/frameworkData';
import {
  Search,
  X,
  ArrowRight,
  Compass,
  AlertTriangle,
  Lightbulb,
  Users,
  Milestone,
  Radio,
  Sparkles,
  FileText,
  BarChart3,
  Zap,
  Globe,
  BookOpen,
  Scale,
  DollarSign,
  HeartHandshake,
  MessageSquare,
  Flame,
  Landmark,
  Megaphone,
  Mic
} from 'lucide-react';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: ViewTab) => void;
  onLaunchHorizonQuery?: (query: string) => void;
}

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  group: 'Modules' | '10 Solutions' | '10 Crises' | 'Dialogue Circles' | 'Roadmap';
  tab: ViewTab;
  keywords: string;
  icon: React.ReactNode;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onLaunchHorizonQuery,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const entries: SearchEntry[] = useMemo(() => {
    const moduleEntries: SearchEntry[] = [
      { id: 'm-overview', title: 'Overview & Framework Home', subtitle: '2025–2075 civilizational blueprint portal', group: 'Modules', tab: 'overview', keywords: 'home start fork road philosophy', icon: <Globe className="w-4 h-4 text-[#1E6091]" /> },
      { id: 'm-horizon', title: 'Live Horizon Intelligence (2025–2075)', subtitle: 'Real-time Web-grounded global treaty, climate & AI pulse', group: 'Modules', tab: 'horizon', keywords: 'live ai gemini search news treaty current updates', icon: <Radio className="w-4 h-4 text-[#2D6A4F]" /> },
      { id: 'm-manifesto', title: 'Declaration of Interdependence', subtitle: 'Founding citizen covenant & digital ledger signatory form', group: 'Modules', tab: 'manifesto', keywords: 'sign manifesto pledge declaration', icon: <FileText className="w-4 h-4 text-[#D4A017]" /> },
      { id: 'm-un', title: 'Draft UN Resolution A/RES/SHARED-FUTURE', subtitle: '10-clause multilateral charter text ready for copy/submission', group: 'Modules', tab: 'un-resolution', keywords: 'un resolution charter treaty', icon: <Landmark className="w-4 h-4 text-[#0A2463]" /> },
      { id: 'm-crises', title: '10 Interconnected Crises', subtitle: 'Existential risks & 2035–2050 scenarios linked to counter-solutions', group: 'Modules', tab: 'crises', keywords: 'problems threats nuclear climate ai poverty', icon: <AlertTriangle className="w-4 h-4 text-red-600" /> },
      { id: 'm-solutions', title: '10 Structural Solutions', subtitle: 'GCSF, IASA, $200B Peace Dividend, Carbon Price, Youth Corps', group: 'Modules', tab: 'solutions', keywords: 'proposals institutions policies budget kpis', icon: <Lightbulb className="w-4 h-4 text-[#2D6A4F]" /> },
      { id: 'm-roadmap', title: '4-Phase Action Roadmap (2025–2075)', subtitle: 'Awaken → Restructure → Flourish → Transcend milestones', group: 'Modules', tab: 'roadmap', keywords: 'timeline 2030 2045 2075 milestones', icon: <Milestone className="w-4 h-4 text-[#1E6091]" /> },
      { id: 'm-dashboard', title: 'Global Progress & Planetary Dashboard', subtitle: 'Trajectory curves (Path A vs Path B) & 2075 verified ledger', group: 'Modules', tab: 'dashboard', keywords: 'metrics stats kpi chart trajectory data', icon: <BarChart3 className="w-4 h-4 text-[#0A2463]" /> },
      { id: 'm-circles', title: 'Dialogue Circles Directory & Map', subtitle: 'Addis Ababa Gadaa Hub, Nairobi, Geneva, live 15+ lang translation, QR check-in', group: 'Modules', tab: 'circles', keywords: 'addis ababa gadaa safuu araara nairobi map qr translate transcript', icon: <Users className="w-4 h-4 text-[#2D6A4F]" /> },
      { id: 'm-resources', title: 'Circle Resource & Treaty Library', subtitle: 'Research papers, field guides, and collaborative uploads', group: 'Modules', tab: 'resources', keywords: 'pdfs docs research library commons', icon: <BookOpen className="w-4 h-4 text-[#D4A017]" /> },
      { id: 'm-actions', title: '7 Daily Actions & Streak Tracker', subtitle: 'Personal bridge-building habits and peace points', group: 'Modules', tab: 'actions', keywords: 'habits daily streak ubuntu checklist', icon: <Flame className="w-4 h-4 text-[#D4A017]" /> },
      { id: 'm-guide', title: 'AI Dialogue & Empathy Coach', subtitle: 'Practice difficult conversations across divides with NVC & Araara wisdom', group: 'Modules', tab: 'dialogue-guide', keywords: 'ai coach roleplay conversation empathy', icon: <MessageSquare className="w-4 h-4 text-[#1E6091]" /> },
      { id: 'm-healing', title: 'Historical Healing 5-Step Process', subtitle: 'Acknowledge · Listen · Apologize · Repair · Integrate + case precedents', group: 'Modules', tab: 'healing', keywords: 'reconciliation rwanda south africa truth justice', icon: <HeartHandshake className="w-4 h-4 text-[#2D6A4F]" /> },
      { id: 'm-exec', title: 'Execution & Innovation (8 Fast-Track Engines)', subtitle: '90-day sprints, conflict radar, micro-grants & breakthrough tactics', group: 'Modules', tab: 'execution-innovation', keywords: 'fast track sprint radar pods tactics', icon: <Zap className="w-4 h-4 text-[#D4A017]" /> },
      { id: 'm-campaign', title: 'Campaign Strategy & Launch Kit', subtitle: '4-phase movement arc, ambassadors, and anti-polarization comms', group: 'Modules', tab: 'campaign', keywords: 'social media ambassadors outreach crisis comms', icon: <Megaphone className="w-4 h-4 text-[#1E6091]" /> },
      { id: 'm-speech', title: '18-Minute Speech & Stage Teleprompter', subtitle: 'Keynote manuscripts with auto-scroll and vocal readout', group: 'Modules', tab: 'speech', keywords: 'ted talk script teleprompter audio', icon: <Mic className="w-4 h-4 text-[#0A2463]" /> },
      { id: 'm-press', title: 'Official Press Release & Newsroom', subtitle: 'Wire dispatch, spokesperson roster, and journalist Q&A', group: 'Modules', tab: 'press-release', keywords: 'media press wire journalist', icon: <FileText className="w-4 h-4 text-slate-700" /> },
      { id: 'm-gov', title: 'Org Chart & Multi-Jurisdiction Governance', subtitle: 'Swiss foundation, consent decision-making, 10 principles', group: 'Modules', tab: 'governance', keywords: 'board legal structure sociocracy recall', icon: <Scale className="w-4 h-4 text-[#2D6A4F]" /> },
      { id: 'm-funding', title: 'Funding Model & $200B Peace Dividend Calculator', subtitle: 'Interactive budget reallocation simulator & transparency screens', group: 'Modules', tab: 'funding', keywords: 'budget money calculator giving transparency', icon: <DollarSign className="w-4 h-4 text-[#D4A017]" /> },
    ];

    const solutionEntries: SearchEntry[] = SOLUTIONS_DATA.map((sol) => ({
      id: `sol-${sol.id}`,
      title: `Solution #${sol.number}: ${sol.title}`,
      subtitle: sol.kpi,
      group: '10 Solutions',
      tab: 'solutions',
      keywords: `${sol.category} ${sol.summary} ${sol.tag}`,
      icon: <Lightbulb className="w-4 h-4 text-[#2D6A4F]" />,
    }));

    const crisisEntries: SearchEntry[] = CRISES_DATA.map((c) => ({
      id: `cri-${c.id}`,
      title: `Crisis #${c.id}: ${c.title}`,
      subtitle: `${c.keyStat} · ${c.category}`,
      group: '10 Crises',
      tab: 'crises',
      keywords: `${c.status} ${c.worseScenario2050}`,
      icon: <AlertTriangle className="w-4 h-4 text-red-600" />,
    }));

    const circleEntries: SearchEntry[] = INITIAL_CIRCLES.slice(0, 8).map((c) => ({
      id: `cir-${c.id}`,
      title: `${c.name} (${c.city})`,
      subtitle: `${c.indigenousSystem ? `${c.indigenousSystem} · ` : ''}${c.languages.join(', ')}`,
      group: 'Dialogue Circles',
      tab: 'circles',
      keywords: `${c.country} ${c.region} ${c.topic}`,
      icon: <Users className="w-4 h-4 text-[#1E6091]" />,
    }));

    const phaseEntries: SearchEntry[] = ROADMAP_PHASES.map((p) => ({
      id: `ph-${p.id}`,
      title: `Phase ${p.phaseNumber}: ${p.name} (${p.years})`,
      subtitle: p.goal,
      group: 'Roadmap',
      tab: 'roadmap',
      keywords: p.tagline,
      icon: <Milestone className="w-4 h-4 text-[#0A2463]" />,
    }));

    return [...moduleEntries, ...solutionEntries, ...circleEntries, ...crisisEntries, ...phaseEntries];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 12);
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.keywords.toLowerCase().includes(q) ||
          e.group.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [query, entries]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        onSelectTab(filtered[activeIndex].tab);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onSelectTab, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#051538]/70 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation and search"
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-gray-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-200">
          <Search className="w-4 h-4 text-[#1E6091] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any module, crisis, solution, roadmap phase, or circle (e.g. Gadaa, AI Safety, Peace Dividend)..."
            className="flex-1 text-sm text-[#1E2530] placeholder:text-gray-400 focus:outline-none bg-transparent"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-gray-100">
          {filtered.length === 0 ? (
            <div className="p-8 text-center">
              <Compass className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">No direct module match for &quot;{query}&quot;</p>
              {onLaunchHorizonQuery && query.trim() && (
                <button
                  onClick={() => {
                    onLaunchHorizonQuery(query.trim());
                    onClose();
                  }}
                  className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0A2463] hover:bg-[#1E6091] text-white text-xs font-semibold transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
                  Ask Live Horizon Intelligence about &quot;{query.trim()}&quot;
                </button>
              )}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onSelectTab(item.tab);
                    onClose();
                  }}
                  className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors ${
                    isActive ? 'bg-[#0A2463]/5' : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#F5F6F8] border border-gray-200 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#0A2463] truncate">
                          {item.title}
                        </span>
                        <span className="text-[11px] font-medium text-[#6C757D] shrink-0">
                          · {item.group}
                        </span>
                      </div>
                      <p className="text-xs text-[#6C757D] truncate">{item.subtitle}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-[#0A2463] translate-x-0.5' : 'text-gray-300'}`} />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#FBFBFA] border-t border-gray-200 flex items-center justify-between text-[11px] text-[#6C757D]">
          <span>Use ↑ ↓ arrows to navigate · Enter to open · Esc to close</span>
          {onLaunchHorizonQuery && query.trim().length > 2 && filtered.length > 0 && (
            <button
              onClick={() => {
                onLaunchHorizonQuery(query.trim());
                onClose();
              }}
              className="text-[#1E6091] hover:underline font-semibold flex items-center gap-1"
            >
              <Radio className="w-3 h-3" /> Search live global pulse
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
