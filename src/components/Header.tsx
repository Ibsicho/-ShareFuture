import React, { useState, useRef, useEffect } from 'react';
import { ViewTab } from '../types';
import {
  Globe,
  Menu,
  X,
  Sparkles,
  FileText,
  AlertTriangle,
  Lightbulb,
  Milestone,
  BarChart3,
  Users,
  Flame,
  HeartHandshake,
  MessageSquare,
  Landmark,
  Megaphone,
  Mic,
  Scale,
  DollarSign,
  BookOpen,
  Zap,
  Search,
  ChevronDown,
  Radio
} from 'lucide-react';

interface HeaderProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  signatoryCount: number;
  onOpenSearch?: () => void;
}

interface NavGroupItem {
  id: ViewTab;
  label: string;
  desc: string;
  icon: React.ReactNode;
}

interface NavGroup {
  key: string;
  label: string;
  items: NavGroupItem[];
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  signatoryCount,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const navGroups: NavGroup[] = [
    {
      key: 'blueprint',
      label: 'Blueprint',
      items: [
        { id: 'manifesto', label: 'Declaration of Interdependence', desc: 'Founding manifesto & global signatory ledger', icon: <FileText className="w-4 h-4 text-[#D4A017]" /> },
        { id: 'un-resolution', label: 'Draft UN Resolution', desc: 'A/RES/SHARED-FUTURE 10-clause multilateral charter', icon: <Landmark className="w-4 h-4 text-[#0A2463]" /> },
        { id: 'crises', label: '10 Interconnected Crises', desc: 'Risk matrix & 2035–2050 divergence scenarios', icon: <AlertTriangle className="w-4 h-4 text-red-600" /> },
        { id: 'solutions', label: '10 Structural Solutions', desc: 'GCSF, IASA, Peace Dividend, Carbon Price & more', icon: <Lightbulb className="w-4 h-4 text-[#2D6A4F]" /> },
        { id: 'roadmap', label: '4-Phase Roadmap (2025–2075)', desc: 'Awaken → Restructure → Flourish → Transcend', icon: <Milestone className="w-4 h-4 text-[#1E6091]" /> },
        { id: 'healing', label: 'Historical Healing Process', desc: '5-step reconciliation model & proven precedents', icon: <HeartHandshake className="w-4 h-4 text-[#2D6A4F]" /> },
      ],
    },
    {
      key: 'metrics',
      label: 'Horizon & Data',
      items: [
        { id: 'dashboard', label: '2025–2075 Progress Dashboard', desc: 'Path A vs Path B trajectory simulator & open ledger', icon: <BarChart3 className="w-4 h-4 text-[#0A2463]" /> },
        { id: 'horizon', label: 'Live Horizon Pulse (Web AI)', desc: 'Real-time Search-grounded global treaty & climate briefings', icon: <Radio className="w-4 h-4 text-[#2D6A4F]" /> },
        { id: 'resources', label: 'Research & Treaty Library', desc: 'Shared papers, field guides & open commons uploads', icon: <BookOpen className="w-4 h-4 text-[#D4A017]" /> },
      ],
    },
    {
      key: 'community',
      label: 'Circles & Action',
      items: [
        { id: 'circles', label: 'Dialogue Circles Directory', desc: 'Global hubs (Addis Ababa Gadaa, Nairobi), QR & translation', icon: <Users className="w-4 h-4 text-[#1E6091]" /> },
        { id: 'actions', label: '7 Daily Peace Actions', desc: 'Bridge-building streak tracker & scripts', icon: <Flame className="w-4 h-4 text-[#D4A017]" /> },
        { id: 'dialogue-guide', label: 'AI Dialogue & Empathy Coach', desc: 'Live Gemini roleplay across NVC, Ubuntu & Araara', icon: <MessageSquare className="w-4 h-4 text-[#1E6091]" /> },
      ],
    },
    {
      key: 'operations',
      label: 'Operations',
      items: [
        { id: 'execution-innovation', label: 'Execution & Innovation Suite', desc: '8 fast-track engines, radar, micro-grants & 7 growth tactics', icon: <Zap className="w-4 h-4 text-[#D4A017]" /> },
        { id: 'campaign', label: 'Campaign & Outreach Kit', desc: '4-phase launch arc, ambassadors & comms playbook', icon: <Megaphone className="w-4 h-4 text-[#1E6091]" /> },
        { id: 'speech', label: '18-Minute Speech & Teleprompter', desc: 'Stage manuscripts with vocal preview & pace timer', icon: <Mic className="w-4 h-4 text-[#0A2463]" /> },
        { id: 'press-release', label: 'Official Press & Newsroom', desc: 'Wire dispatch, spokesperson roster & Q&A soundbites', icon: <FileText className="w-4 h-4 text-slate-600" /> },
        { id: 'governance', label: 'Governance & Legal Architecture', desc: 'Consent decision flow, Swiss foundation & 10 principles', icon: <Scale className="w-4 h-4 text-[#2D6A4F]" /> },
        { id: 'funding', label: 'Funding & $200B Calculator', desc: 'Peace dividend reallocation engine & transparency screens', icon: <DollarSign className="w-4 h-4 text-[#D4A017]" /> },
      ],
    },
  ];

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNavigate = (tab: ViewTab) => {
    onSelectTab(tab);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const isGroupActive = (group: NavGroup) => group.items.some((item) => item.id === currentTab);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-[#0A2463]/95 backdrop-blur-md border-b border-[#1E6091]/35 text-white shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Wordmark */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavigate('overview')}
            className="flex items-center gap-3 group text-left focus:outline-none shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-[#051538] border border-[#D4A017]/50 flex items-center justify-center group-hover:border-[#D4A017] transition-colors">
              <Globe className="w-5 h-5 text-[#D4A017]" />
            </div>
            <div>
              <div className="font-serif font-bold text-base sm:text-lg text-white tracking-tight leading-none">
                SHARED FUTURE
              </div>
              <p className="text-[11px] text-[#A8DADC] font-sans tracking-wide mt-0.5 tabular-nums">
                2025–2075 Blueprint · {signatoryCount.toLocaleString()} Signatories
              </p>
            </div>
          </button>

          {/* Clean 5-Hub Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            <button
              id="nav-tab-overview"
              onClick={() => handleNavigate('overview')}
              className={`px-3 py-2 rounded-lg text-xs font-sans font-semibold transition-colors ${
                currentTab === 'overview'
                  ? 'bg-[#1E6091] text-white'
                  : 'text-[#A8DADC] hover:text-white hover:bg-white/10'
              }`}
            >
              Overview
            </button>

            {navGroups.map((group) => {
              const active = isGroupActive(group);
              const isOpen = openDropdown === group.key;
              return (
                <div key={group.key} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.key)}
                    aria-expanded={isOpen}
                    className={`px-3 py-2 rounded-lg text-xs font-sans font-semibold transition-colors flex items-center gap-1 ${
                      active || isOpen
                        ? 'bg-[#1E6091] text-white'
                        : 'text-[#A8DADC] hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 mt-2 w-80 bg-white text-[#1E2530] rounded-xl shadow-2xl border border-gray-200 py-2 z-50 animate-in fade-in">
                      <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6C757D] border-b border-gray-100">
                        {group.label} Modules
                      </div>
                      <div className="py-1">
                        {group.items.map((item) => {
                          const itemActive = currentTab === item.id;
                          return (
                            <button
                              key={item.id}
                              id={`nav-tab-${item.id}`}
                              onClick={() => handleNavigate(item.id)}
                              className={`w-full px-3.5 py-2.5 text-left flex items-start gap-3 transition-colors ${
                                itemActive ? 'bg-[#0A2463]/5' : 'hover:bg-gray-50'
                              }`}
                            >
                              <div className="w-7 h-7 rounded-lg bg-[#F5F6F8] border border-gray-200 flex items-center justify-center shrink-0 mt-0.5">
                                {item.icon}
                              </div>
                              <div className="min-w-0">
                                <div className={`text-xs font-semibold ${itemActive ? 'text-[#0A2463]' : 'text-[#1E2530]'}`}>
                                  {item.label}
                                </div>
                                <div className="text-[11px] text-[#6C757D] leading-snug mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs text-[#A8DADC] hover:text-white transition-colors"
                title="Quick search & jump (Ctrl/Cmd+K)"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
                <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-[#051538] text-white/70 font-mono">
                  ⌘K
                </kbd>
              </button>
            )}

            <button
              id="header-sign-manifesto-btn"
              onClick={() => handleNavigate('manifesto')}
              className="flex items-center gap-1.5 bg-[#D4A017] hover:bg-[#b98a12] text-[#0A2463] px-3.5 py-2 rounded-lg text-xs font-sans font-bold shadow-sm transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0A2463]" />
              <span>Sign Declaration</span>
            </button>
          </div>

          {/* Mobile Search + Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="p-2 rounded-lg text-[#A8DADC] hover:text-white hover:bg-white/10"
                aria-label="Quick search"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#071b4a] border-t border-[#1E6091]/40 px-4 pt-3 pb-6 space-y-4 shadow-2xl max-h-[82vh] overflow-y-auto">
          <button
            onClick={() => handleNavigate('overview')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-left ${
              currentTab === 'overview' ? 'bg-[#1E6091] text-white' : 'text-[#A8DADC] hover:bg-white/5'
            }`}
          >
            <Globe className="w-4 h-4 text-[#D4A017]" />
            Overview Home
          </button>

          {navGroups.map((group) => (
            <div key={group.key} className="pt-2 border-t border-white/10">
              <span className="text-[10px] uppercase font-sans font-bold text-[#D4A017] tracking-wider block mb-2">
                {group.label}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {group.items.map((item) => {
                  const active = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`mobile-nav-tab-${item.id}`}
                      onClick={() => handleNavigate(item.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                        active
                          ? 'bg-[#1E6091] text-white font-semibold'
                          : 'text-[#A8DADC] hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className="shrink-0">{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-3 border-t border-white/10">
            <button
              onClick={() => handleNavigate('manifesto')}
              className="w-full bg-[#D4A017] hover:bg-[#b98a12] text-[#0A2463] py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Sign Declaration of Interdependence
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
