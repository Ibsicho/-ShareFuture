import React, { useState, useEffect } from 'react';
import { ViewTab } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CrisesAndScenarios } from './components/CrisesAndScenarios';
import { TenSolutionsExplorer } from './components/TenSolutionsExplorer';
import { ActionRoadmap } from './components/ActionRoadmap';
import { MetricsDashboard } from './components/MetricsDashboard';
import { ManifestoAndResolution } from './components/ManifestoAndResolution';
import { HealingFramework } from './components/HealingFramework';
import { DialogueCirclesApp } from './components/DialogueCirclesApp';
import { DailyActionTracker } from './components/DailyActionTracker';
import { AIDialogueGuide } from './components/AIDialogueGuide';
import { CampaignStrategy } from './components/CampaignStrategy';
import { SpeechCollection } from './components/SpeechCollection';
import { PressReleaseModule } from './components/PressReleaseModule';
import { OrgChartGovernance } from './components/OrgChartGovernance';
import { FundingModel } from './components/FundingModel';
import { ExecutionAndInnovation } from './components/ExecutionAndInnovation';
import { ResourceLibrary } from './components/ResourceLibrary';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { LiveHorizonPanel } from './components/LiveHorizonPanel';
import { Footer } from './components/Footer';
import {
  ArrowRight,
  Users,
  Lightbulb,
  BarChart3,
  Flame,
  HeartHandshake,
  FileText,
  CheckCircle2,
  Megaphone,
  Mic,
  Scale,
  DollarSign,
  Zap,
  Radio,
  ChevronRight,
  Home
} from 'lucide-react';

const TAB_JOURNEY_META: Record<ViewTab, { group: string; label: string; nextTab?: ViewTab; nextLabel?: string }> = {
  overview: { group: 'Home', label: 'Overview' },
  manifesto: { group: 'Blueprint', label: 'Declaration of Interdependence', nextTab: 'crises', nextLabel: 'Next: 10 Interconnected Crises' },
  crises: { group: 'Blueprint', label: '10 Interconnected Crises', nextTab: 'solutions', nextLabel: 'Next: 10 Structural Solutions' },
  solutions: { group: 'Blueprint', label: '10 Structural Solutions', nextTab: 'roadmap', nextLabel: 'Next: 4-Phase Roadmap (2025–2075)' },
  roadmap: { group: 'Blueprint', label: '4-Phase Roadmap (2025–2075)', nextTab: 'dashboard', nextLabel: 'Next: 2025–2075 Metrics Dashboard' },
  'un-resolution': { group: 'Blueprint', label: 'Draft UN Resolution', nextTab: 'solutions', nextLabel: 'Next: 10 Structural Solutions' },
  healing: { group: 'Blueprint', label: 'Historical Healing Process', nextTab: 'circles', nextLabel: 'Next: Dialogue Circles Directory' },
  dashboard: { group: 'Horizon & Data', label: '2025–2075 Progress Dashboard', nextTab: 'horizon', nextLabel: 'Next: Live Web-Grounded Horizon Pulse' },
  horizon: { group: 'Horizon & Data', label: 'Live Horizon Pulse (Web AI)', nextTab: 'circles', nextLabel: 'Next: Join a Dialogue Circle' },
  resources: { group: 'Horizon & Data', label: 'Research & Treaty Library', nextTab: 'circles', nextLabel: 'Next: Dialogue Circles Directory' },
  circles: { group: 'Circles & Action', label: 'Dialogue Circles Directory', nextTab: 'actions', nextLabel: 'Next: 7 Daily Peace Actions' },
  actions: { group: 'Circles & Action', label: '7 Daily Peace Actions', nextTab: 'dialogue-guide', nextLabel: 'Next: AI Dialogue & Empathy Coach' },
  'dialogue-guide': { group: 'Circles & Action', label: 'AI Dialogue Coach', nextTab: 'execution-innovation', nextLabel: 'Next: Execution & Innovation Suite' },
  'execution-innovation': { group: 'Operations', label: 'Execution & Innovation (8 Fast-Track Engines)', nextTab: 'funding', nextLabel: 'Next: Funding & $200B Calculator' },
  campaign: { group: 'Operations', label: 'Campaign Strategy', nextTab: 'speech', nextLabel: 'Next: 18-Min Speech & Teleprompter' },
  speech: { group: 'Operations', label: '18-Min Speech & Teleprompter', nextTab: 'press-release', nextLabel: 'Next: Press Release & Newsroom' },
  'press-release': { group: 'Operations', label: 'Official Press & Newsroom', nextTab: 'governance', nextLabel: 'Next: Governance & Legal Architecture' },
  governance: { group: 'Operations', label: 'Governance Architecture', nextTab: 'funding', nextLabel: 'Next: Funding & $200B Calculator' },
  funding: { group: 'Operations', label: 'Funding Model ($200B Peace Dividend)', nextTab: 'manifesto', nextLabel: 'Return to Declaration & Sign' },
};

export default function App() {
  const [deepLinkedCircleId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const paramId = params.get('circleId');
    if (paramId) return paramId;
    if (window.location.hash.startsWith('#circle-')) {
      return window.location.hash.replace('#circle-', '');
    }
    return null;
  });

  const [currentTab, setCurrentTab] = useState<ViewTab>(() => {
    if (typeof window === 'undefined') return 'overview';
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab') as ViewTab | null;
    if (tabParam && tabParam in TAB_JOURNEY_META) return tabParam;
    if (params.get('circleId') || window.location.hash.startsWith('#circle-')) {
      return 'circles';
    }
    return 'overview';
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [horizonQuery, setHorizonQuery] = useState<string | undefined>(undefined);

  const [signatoryCount, setSignatoryCount] = useState<number>(() => {
    const saved = localStorage.getItem('shared_future_signatories');
    return saved ? parseInt(saved, 10) : 1248390;
  });

  const [userSigned, setUserSigned] = useState<boolean>(() => {
    return localStorage.getItem('shared_future_user_signed') === 'true';
  });

  const [signerName, setSignerName] = useState<string>(() => {
    return localStorage.getItem('shared_future_signer_name') || '';
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Global Cmd+K / Ctrl+K shortcut for Quick Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSignManifesto = (name: string, _country: string) => {
    const newCount = signatoryCount + 1;
    setSignatoryCount(newCount);
    setUserSigned(true);
    setSignerName(name);
    localStorage.setItem('shared_future_signatories', newCount.toString());
    localStorage.setItem('shared_future_user_signed', 'true');
    localStorage.setItem('shared_future_signer_name', name);
    showToast(`Welcome, ${name}. Your signature is inscribed on the Declaration of Interdependence.`);
  };

  const handleSelectTab = (tab: ViewTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchHorizonQuery = (query: string) => {
    setHorizonQuery(query);
    handleSelectTab('horizon');
  };

  const currentMeta = TAB_JOURNEY_META[currentTab];

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFA] text-[#1E2530] font-sans">
      {/* Global Navigation Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        signatoryCount={signatoryCount}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Global Command / Quick Search Modal */}
      <CommandPaletteModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectTab={handleSelectTab}
        onLaunchHorizonQuery={handleLaunchHorizonQuery}
      />

      {/* Floating Action Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0A2463] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-[#D4A017] flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle2 className="w-5 h-5 text-[#95D5B2]" />
          <span className="text-xs font-sans font-semibold">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-white/60 hover:text-white ml-2 text-sm font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Contextual Wayfinder Bar for Inner Pages */}
      {currentTab !== 'overview' && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-[#6C757D]">
              <button
                onClick={() => handleSelectTab('overview')}
                className="hover:text-[#0A2463] font-semibold flex items-center gap-1 transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Overview</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span>{currentMeta.group}</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="font-semibold text-[#0A2463]">{currentMeta.label}</span>
            </div>

            {currentMeta.nextTab && currentMeta.nextLabel && (
              <button
                onClick={() => handleSelectTab(currentMeta.nextTab!)}
                className="text-[#1E6091] hover:text-[#0A2463] font-semibold flex items-center gap-1 transition-colors"
              >
                <span>{currentMeta.nextLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Content Body */}
      <main className="flex-1">
        {currentTab === 'overview' && (
          <div>
            <HeroSection onSelectTab={handleSelectTab} />

            {/* Framework Modules Directory on Overview */}
            <section className="py-14 bg-white border-b border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-10">
                  <span className="text-xs font-sans font-bold uppercase tracking-widest text-[#1E6091] block mb-1.5">
                    The Complete Operational Suite
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0A2463] tracking-tight">
                    Explore Every Core Module (2025–2075)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6C757D] mt-2 font-sans leading-relaxed">
                    Designed as an integrated civic, diplomatic, and planetary architecture—combining long-horizon metrics, indigenous consensus models, and rapid execution engines.
                  </p>
                </div>

                {/* 6 Core Citizen & Framework Portals */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <button
                    onClick={() => handleSelectTab('manifesto')}
                    className="p-6 rounded-2xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#1E6091] text-left transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <FileText className="w-5 h-5 text-[#1E6091] mb-3" />
                      <h3 className="font-serif font-bold text-lg text-[#0A2463] mb-1">
                        Declaration of Interdependence
                      </h3>
                      <p className="text-xs text-[#6C757D] font-sans leading-relaxed">
                        Read the founding covenant and inscribe your name alongside <span className="tabular-nums font-semibold">{signatoryCount.toLocaleString()}</span> global citizens.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#1E6091] mt-4 flex items-center gap-1 group-hover:underline">
                      Sign Declaration <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    onClick={() => handleSelectTab('solutions')}
                    className="p-6 rounded-2xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#2D6A4F] text-left transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <Lightbulb className="w-5 h-5 text-[#2D6A4F] mb-3" />
                      <h3 className="font-serif font-bold text-lg text-[#0A2463] mb-1">
                        10 Structural Solutions
                      </h3>
                      <p className="text-xs text-[#6C757D] font-sans leading-relaxed">
                        From the Great Power Council and Global Carbon Price to the Peace Dividend ($200B/yr) and International AI Safety Agency.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#2D6A4F] mt-4 flex items-center gap-1 group-hover:underline">
                      Inspect Proposals <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    onClick={() => handleSelectTab('dashboard')}
                    className="p-6 rounded-2xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#D4A017] text-left transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <BarChart3 className="w-5 h-5 text-[#D4A017] mb-3" />
                      <h3 className="font-serif font-bold text-lg text-[#0A2463] mb-1">
                        2025–2075 Trajectory Dashboard
                      </h3>
                      <p className="text-xs text-[#6C757D] font-sans leading-relaxed">
                        Compare Path A vs. Path B projections through 2075 across conflicts, poverty, atmospheric CO2, freshwater compacts, and AI treaties.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#0A2463] mt-4 flex items-center gap-1 group-hover:underline">
                      View Trajectory Simulator <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    onClick={() => handleSelectTab('circles')}
                    className="p-6 rounded-2xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#0A2463] text-left transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <Users className="w-5 h-5 text-[#0A2463] mb-3" />
                      <h3 className="font-serif font-bold text-lg text-[#0A2463] mb-1">
                        Dialogue Circles Directory
                      </h3>
                      <p className="text-xs text-[#6C757D] font-sans leading-relaxed">
                        Join hubs including the Addis Ababa Gadaa &amp; Pan-African Council, use live 15+ language translation, QR attendance, and AI transcript synthesis.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#0A2463] mt-4 flex items-center gap-1 group-hover:underline">
                      Explore Global Circles <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    onClick={() => handleSelectTab('actions')}
                    className="p-6 rounded-2xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#2D6A4F] text-left transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <Flame className="w-5 h-5 text-[#D4A017] mb-3" />
                      <h3 className="font-serif font-bold text-lg text-[#0A2463] mb-1">
                        7 Daily Actions &amp; AI Coach
                      </h3>
                      <p className="text-xs text-[#6C757D] font-sans leading-relaxed">
                        Track daily bridge-building habits or rehearse difficult conversations with our live Gemini Dialogue Coach across NVC &amp; Araara.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#2D6A4F] mt-4 flex items-center gap-1 group-hover:underline">
                      Log Daily Action <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <button
                    onClick={() => handleSelectTab('healing')}
                    className="p-6 rounded-2xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#2D6A4F] text-left transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <HeartHandshake className="w-5 h-5 text-[#2D6A4F] mb-3" />
                      <h3 className="font-serif font-bold text-lg text-[#0A2463] mb-1">
                        Historical Healing Framework
                      </h3>
                      <p className="text-xs text-[#6C757D] font-sans leading-relaxed">
                        Study the 5-step restoration process: Acknowledge → Listen → Apologize → Repair → Integrate, backed by proven historical precedents.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#2D6A4F] mt-4 flex items-center gap-1 group-hover:underline">
                      Study Case Histories <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>

                {/* Two High-Impact Innovation Highlights Side-by-Side */}
                <div className="mt-12 pt-10 border-t border-gray-200 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Execution & Innovation Spotlight */}
                  <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#051538] to-[#0A2463] text-white border border-[#D4A017]/40 flex flex-col justify-between gap-5">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4A017] mb-2 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" /> 8 Fast-Track Engines · 90-Day Sprints
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-white">
                        Execution &amp; Innovation Suite
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A8DADC] mt-2 font-sans leading-relaxed">
                        Compress multi-decade diplomatic lag by 75% with 72h emergency peace liquidity, real-time early-warning radar, 7-day micro-grants, and asymmetric growth tactics.
                      </p>
                    </div>
                    <button
                      onClick={() => handleSelectTab('execution-innovation')}
                      className="self-start px-5 py-2.5 rounded-xl bg-[#D4A017] hover:bg-[#b98a12] text-[#0A2463] font-bold text-xs flex items-center gap-2 transition-colors"
                    >
                      <Zap className="w-4 h-4" />
                      Open Fast-Track Suite
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Live Grounded Horizon Pulse Spotlight */}
                  <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#0A2463] to-[#2D6A4F] text-white border border-[#95D5B2]/35 flex flex-col justify-between gap-5">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#95D5B2] mb-2 flex items-center gap-1.5">
                        <Radio className="w-3.5 h-3.5" /> Always Up-To-Date · Search-Grounded AI
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-white">
                        Live 2025–2075 Horizon Intelligence
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A8DADC] mt-2 font-sans leading-relaxed">
                        Query real-time global developments—from UN AI safety accords and AU Agenda 2063 to clean grid growth—automatically mapped to this framework with verified web citations.
                      </p>
                    </div>
                    <button
                      onClick={() => handleSelectTab('horizon')}
                      className="self-start px-5 py-2.5 rounded-xl bg-white text-[#0A2463] hover:bg-[#F5F6F8] font-bold text-xs flex items-center gap-2 transition-colors"
                    >
                      <Radio className="w-4 h-4 text-[#2D6A4F]" />
                      Launch Live Horizon Pulse
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Operational Launch & Infrastructure Row */}
                <div className="mt-10">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                    <div>
                      <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#6C757D]">
                        Institutional &amp; Media Infrastructure
                      </span>
                      <h3 className="font-serif text-xl font-bold text-[#0A2463] mt-0.5">
                        Operational Launch Kits
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                    <button
                      onClick={() => handleSelectTab('campaign')}
                      className="p-4 rounded-xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#1E6091] text-left transition-colors"
                    >
                      <Megaphone className="w-4 h-4 text-[#1E6091] mb-2" />
                      <h4 className="font-serif font-bold text-sm text-[#0A2463]">Campaign Strategy</h4>
                      <p className="text-[11px] text-[#6C757D] mt-1">Social blueprint, ambassadors &amp; comms playbook.</p>
                    </button>

                    <button
                      onClick={() => handleSelectTab('speech')}
                      className="p-4 rounded-xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#1E6091] text-left transition-colors"
                    >
                      <Mic className="w-4 h-4 text-[#0A2463] mb-2" />
                      <h4 className="font-serif font-bold text-sm text-[#0A2463]">Keynote Speech</h4>
                      <p className="text-[11px] text-[#6C757D] mt-1">18-min manuscript with stage teleprompter.</p>
                    </button>

                    <button
                      onClick={() => handleSelectTab('press-release')}
                      className="p-4 rounded-xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#1E6091] text-left transition-colors"
                    >
                      <FileText className="w-4 h-4 text-slate-700 mb-2" />
                      <h4 className="font-serif font-bold text-sm text-[#0A2463]">Press Release</h4>
                      <p className="text-[11px] text-[#6C757D] mt-1">Global wire draft, spokespersons &amp; Q&amp;A.</p>
                    </button>

                    <button
                      onClick={() => handleSelectTab('governance')}
                      className="p-4 rounded-xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#2D6A4F] text-left transition-colors"
                    >
                      <Scale className="w-4 h-4 text-[#2D6A4F] mb-2" />
                      <h4 className="font-serif font-bold text-sm text-[#0A2463]">Org Governance</h4>
                      <p className="text-[11px] text-[#6C757D] mt-1">Consent decision model &amp; legal structure.</p>
                    </button>

                    <button
                      onClick={() => handleSelectTab('funding')}
                      className="p-4 rounded-xl border border-gray-200 bg-[#FBFBFA] hover:bg-white hover:border-[#D4A017] text-left transition-colors"
                    >
                      <DollarSign className="w-4 h-4 text-[#D4A017] mb-2" />
                      <h4 className="font-serif font-bold text-sm text-[#0A2463]">Funding Model</h4>
                      <p className="text-[11px] text-[#6C757D] mt-1">$200B Peace Dividend calculator &amp; budgets.</p>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Embedded sections preview */}
            <TenSolutionsExplorer onSelectTab={handleSelectTab} />
            <MetricsDashboard onSelectTab={handleSelectTab} />
          </div>
        )}

        {currentTab === 'manifesto' && (
          <ManifestoAndResolution
            signatoryCount={signatoryCount}
            onSign={handleSignManifesto}
            userSigned={userSigned}
            signerName={signerName}
            defaultDoc="manifesto"
          />
        )}

        {currentTab === 'un-resolution' && (
          <ManifestoAndResolution
            signatoryCount={signatoryCount}
            onSign={handleSignManifesto}
            userSigned={userSigned}
            signerName={signerName}
            defaultDoc="un-resolution"
          />
        )}

        {currentTab === 'crises' && <CrisesAndScenarios onSelectTab={handleSelectTab} />}
        {currentTab === 'solutions' && <TenSolutionsExplorer onSelectTab={handleSelectTab} />}
        {currentTab === 'roadmap' && <ActionRoadmap onSelectTab={handleSelectTab} />}
        {currentTab === 'dashboard' && <MetricsDashboard onSelectTab={handleSelectTab} />}
        {currentTab === 'horizon' && (
          <LiveHorizonPanel onSelectTab={handleSelectTab} initialQuery={horizonQuery} />
        )}
        {currentTab === 'circles' && (
          <DialogueCirclesApp
            onSelectTab={handleSelectTab}
            initialCircleId={deepLinkedCircleId}
          />
        )}
        {currentTab === 'resources' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ResourceLibrary
              onShowToast={(toast) => showToast(`${toast.title}: ${toast.message}`)}
            />
          </div>
        )}
        {currentTab === 'actions' && <DailyActionTracker onSelectTab={handleSelectTab} />}
        {currentTab === 'dialogue-guide' && <AIDialogueGuide onSelectTab={handleSelectTab} />}
        {currentTab === 'healing' && <HealingFramework onSelectTab={handleSelectTab} />}
        {currentTab === 'campaign' && <CampaignStrategy onSelectTab={handleSelectTab} />}
        {currentTab === 'speech' && <SpeechCollection onSelectTab={handleSelectTab} />}
        {currentTab === 'press-release' && <PressReleaseModule onSelectTab={handleSelectTab} />}
        {currentTab === 'governance' && <OrgChartGovernance onSelectTab={handleSelectTab} />}
        {currentTab === 'funding' && <FundingModel onSelectTab={handleSelectTab} />}
        {currentTab === 'execution-innovation' && <ExecutionAndInnovation onSelectTab={handleSelectTab} />}
      </main>

      {/* Bottom Guided Journey Bar on Subpages */}
      {currentTab !== 'overview' && currentMeta.nextTab && currentMeta.nextLabel && (
        <div className="bg-white border-t border-gray-200 py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-[#6C757D]">
              Viewing <strong className="text-[#0A2463]">{currentMeta.label}</strong>
            </span>
            <button
              onClick={() => handleSelectTab(currentMeta.nextTab!)}
              className="px-4 py-2 rounded-xl bg-[#0A2463] hover:bg-[#1E6091] text-white text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <span>{currentMeta.nextLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer onSelectTab={handleSelectTab} />
    </div>
  );
}
