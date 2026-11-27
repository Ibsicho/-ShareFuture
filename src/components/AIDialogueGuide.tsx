import React, { useState } from 'react';
import { ViewTab } from '../types';
import {
  Send,
  Bot,
  ShieldCheck,
  RefreshCw,
  Lightbulb,
  Copy,
  Check,
  Sparkles,
  Loader2,
  AlertCircle
} from 'lucide-react';

interface AIDialogueGuideProps {
  onSelectTab: (tab: ViewTab) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  tips?: string[];
  reframedQuestion?: string;
  wisdomNote?: string;
}

export const AIDialogueGuide: React.FC<AIDialogueGuideProps> = ({ onSelectTab }) => {
  const [targetPerson, setTargetPerson] = useState('Relative or colleague with opposing views');
  const [topic, setTopic] = useState('Climate Policy & Economic Future');
  const [intention, setIntention] = useState<'understand' | 'connect' | 'change_mind'>('understand');
  const [primaryFear, setPrimaryFear] = useState<'angry' | 'polarized' | 'awkward'>('angry');
  const [wisdomLens, setWisdomLens] = useState<'ubuntu-nvc' | 'gadaa-araara' | 'diplomatic'>('ubuntu-nvc');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: `Welcome to your live Shared Future Dialogue Coach. Having conversations across political, cultural, or generational divides takes courage—and the right opening question transforms adversaries into conversation partners.\n\nDescribe what you're worried they might say, or test an opening line below.`,
      tips: [
        'Aim to understand their lived concern before debating policy.',
        'Ask about personal experience rather than abstract partisan talking points.',
        'Lower your vocal pace and volume if emotions rise.',
      ],
      wisdomNote: 'Ubuntu: "I am because we are" · Araara: Seek restoration of relationship ahead of rhetorical victory.',
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [coachError, setCoachError] = useState<string | null>(null);

  const sampleQuestions: Record<string, string[]> = {
    'Climate Policy & Economic Future': [
      '"When you think about the future of local jobs and energy costs, what concerns you most for your family?"',
      '"What personal experiences shaped how you look at environmental rules versus economic stability?"',
      '"Where do you feel we already agree on protecting clean water and soil for the next generation?"',
    ],
    'Political Polarization & Elections': [
      '"Could you share which everyday issue affects your household the most right now?"',
      '"What is one concern your side sees clearly that people across the aisle keep overlooking?"',
      '"Even when we vote differently, what do we both want our town to look like in 2040?"',
    ],
    'Historical Injustice & Healing': [
      '"How do you feel unaddressed history still shapes trust in our community today?"',
      '"What would sincere acknowledgment look like to you that builds dignity rather than blame?"',
      '"What concrete project could our communities build together this year?"',
    ],
    'AI, Work & Rapid Technological Change': [
      '"As AI changes how we work and learn, what excites or worries you most about your field?"',
      '"What human roles do you think must remain anchored in empathy and judgment?"',
    ],
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputMessage.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: trimmed,
    };

    const nextHistory = [...chatMessages, userMsg];
    setChatMessages(nextHistory);
    setInputMessage('');
    setIsTyping(true);
    setCoachError(null);

    try {
      const res = await fetch('/api/gemini/dialogue-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetPerson,
          topic,
          intention,
          primaryFear,
          wisdomLens,
          userMessage: trimmed,
          history: chatMessages.map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not reach the Live AI Dialogue Coach.');
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: data.reply || 'Stay curious and anchor the dialogue in shared human concerns.',
          tips: Array.isArray(data.coachingTips) ? data.coachingTips : undefined,
          reframedQuestion: data.reframedQuestion,
          wisdomNote: data.wisdomNote,
        },
      ]);
    } catch (err: any) {
      setCoachError(err?.message || 'Unable to reach Live AI Dialogue Coach right now.');
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <section className="py-16 bg-[#F5F6F8] text-[#1E2530]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 pb-6 border-b border-gray-200">
          <div className="text-xs font-sans font-bold uppercase tracking-widest text-[#1E6091] mb-2 flex items-center gap-1.5">
            <Bot className="w-3.5 h-3.5" />
            Live AI Dialogue Coach · Cross-Divide Facilitation
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0A2463] tracking-tight">
            Prepare for Difficult Conversations
          </h2>
          <p className="text-sm sm:text-base text-[#6C757D] font-sans mt-2 leading-relaxed">
            Configure your real conversation context below and rehearse with our live AI coach grounded in Nonviolent Communication, Gadaa Araara mediation, and Ubuntu consensus.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Setup & Question Starters */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-[#0A2463] mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#2D6A4F]" />
                1. Conversation Context &amp; Lens
              </h3>

              <div className="space-y-4 font-sans text-xs">
                <div>
                  <label className="block font-bold text-[#0A2463] mb-1">
                    Who are you speaking with?
                  </label>
                  <input
                    type="text"
                    value={targetPerson}
                    onChange={(e) => setTargetPerson(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#1E6091] focus:outline-none"
                    placeholder="e.g. Co-worker, parent, city council member..."
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0A2463] mb-1">
                    Topic Triggering Polarization
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#1E6091] focus:outline-none bg-white"
                  >
                    <option value="Climate Policy & Economic Future">Climate Policy &amp; Economic Future</option>
                    <option value="Political Polarization & Elections">Political Polarization &amp; Elections</option>
                    <option value="Historical Injustice & Healing">Historical Injustice &amp; Healing</option>
                    <option value="AI, Work & Rapid Technological Change">AI, Work &amp; Rapid Technological Change</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[#0A2463] mb-1">
                      Primary Risk
                    </label>
                    <select
                      value={primaryFear}
                      onChange={(e) => setPrimaryFear(e.target.value as any)}
                      className="w-full px-2.5 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#1E6091] focus:outline-none bg-white"
                    >
                      <option value="angry">Heated Anger</option>
                      <option value="polarized">Entrenched Talking Points</option>
                      <option value="awkward">Awkward Silence / Avoidance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#0A2463] mb-1">
                      Mediation Wisdom Lens
                    </label>
                    <select
                      value={wisdomLens}
                      onChange={(e) => setWisdomLens(e.target.value as any)}
                      className="w-full px-2.5 py-2 rounded-lg border border-gray-300 text-xs focus:ring-2 focus:ring-[#1E6091] focus:outline-none bg-white"
                    >
                      <option value="ubuntu-nvc">Ubuntu &amp; NVC Empathy</option>
                      <option value="gadaa-araara">Gadaa Araara Mediation</option>
                      <option value="diplomatic">Chatham House Diplomacy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#0A2463] mb-1">
                    Your Intention
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {([
                      { id: 'understand', label: 'Understand' },
                      { id: 'connect', label: 'Build Trust' },
                      { id: 'change_mind', label: 'Find Common Ground' },
                    ] as const).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setIntention(item.id)}
                        className={`p-2 rounded-lg border font-semibold text-center transition-colors ${
                          intention === item.id
                            ? 'bg-[#0A2463] text-white border-[#0A2463]'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Curious Question Starters */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-[#0A2463] mb-2 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-[#D4A017]" />
                Curious Question Starters
              </h3>
              <p className="text-xs text-[#6C757D] font-sans mb-3">
                Select any prompt to rehearse or adapt it with the live AI coach:
              </p>

              <div className="space-y-2">
                {(sampleQuestions[topic] || sampleQuestions['Climate Policy & Economic Future']).map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setInputMessage(`If I ask: ${q} — how should I follow up if they push back?`)}
                    className="w-full text-left p-3 rounded-xl bg-[#FBFBFA] hover:bg-blue-50/60 border border-gray-200 hover:border-[#1E6091] transition-colors text-xs font-sans text-[#2B2D42]"
                  >
                    <span className="text-[#1E6091] font-bold mr-1.5">Q{idx + 1}.</span>
                    <span className="italic">{q}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Gemini Coach Stream */}
          <div className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col h-[650px] overflow-hidden">
            <div className="bg-[#0A2463] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#1E6091] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#D4A017]" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-white">
                    Live Empathy &amp; Mediation Coach
                  </h4>
                  <p className="text-[11px] text-[#A8DADC] font-sans">
                    Context-aware roleplay &amp; reframing ({wisdomLens === 'gadaa-araara' ? 'Gadaa Araara' : wisdomLens === 'diplomatic' ? 'Diplomatic' : 'Ubuntu & NVC'})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatMessages([chatMessages[0]])}
                className="text-xs text-white/80 hover:text-white flex items-center gap-1 bg-white/10 px-2.5 py-1.5 rounded-lg transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 font-sans text-xs bg-[#FBFBFA]">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-lg bg-[#0A2463] text-[#D4A017] flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 ${
                      msg.sender === 'user'
                        ? 'bg-[#0A2463] text-white rounded-tr-sm'
                        : 'bg-white border border-gray-200 text-[#2B2D42] rounded-tl-sm shadow-2xs'
                    }`}
                  >
                    <p className="whitespace-pre-line leading-relaxed text-xs sm:text-sm">{msg.text}</p>

                    {msg.reframedQuestion && (
                      <div className="mt-3 p-3 rounded-xl bg-blue-50/70 border border-blue-200 flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E6091] block">
                            Suggested Open Question
                          </span>
                          <p className="text-xs font-serif italic text-[#0A2463] mt-0.5">
                            &quot;{msg.reframedQuestion}&quot;
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.reframedQuestion!, msg.id)}
                          className="p-1.5 rounded-lg bg-white border border-blue-200 text-[#0A2463] hover:bg-blue-100 shrink-0"
                          title="Copy question"
                        >
                          {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    )}

                    {msg.tips && msg.tips.length > 0 && (
                      <div className="mt-3 p-3 rounded-xl bg-amber-50/60 border border-amber-200/70 text-[11px] text-amber-950 space-y-1">
                        <strong className="block text-[#0A2463] font-bold uppercase tracking-wider text-[10px]">
                          Key Practice Rules
                        </strong>
                        <ul className="list-disc list-inside space-y-0.5">
                          {msg.tips.map((t, idx) => (
                            <li key={idx}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {msg.wisdomNote && (
                      <div className="mt-2.5 pt-2 border-t border-gray-100 text-[11px] italic text-[#2D6A4F]">
                        {msg.wisdomNote}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-xs text-[#6C757D] p-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#1E6091]" />
                  <span>Preparing coaching guidance...</span>
                </div>
              )}

              {coachError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <strong className="block font-semibold">Live AI Coach Unavailable</strong>
                    <span>{coachError}</span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSendMessage} className="p-3.5 bg-white border-t border-gray-200 flex items-center gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Share what they might say, or test your opening statement..."
                className="flex-1 px-4 py-2.5 text-xs sm:text-sm font-sans rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
              />
              <button
                type="submit"
                disabled={isTyping || !inputMessage.trim()}
                className="bg-[#0A2463] hover:bg-[#1E6091] disabled:opacity-60 text-white p-2.5 rounded-xl transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
