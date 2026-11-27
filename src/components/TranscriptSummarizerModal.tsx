import React, { useState, useRef } from 'react';
import {
  DialogueCircle,
  CircleDiscussionArchive,
  CircleMeetingAgenda,
  AgendaDiscussionPoint,
} from '../types';
import { INITIAL_CIRCLE_ARCHIVES } from '../data/circleChatArchiveData';
import { INITIAL_CIRCLE_AGENDAS, getCircleDefaultAgenda } from '../data/circleAgendaData';
import {
  summarizeMeetingTranscript,
  TranscriptSummaryResult,
} from '../utils/aiTranscriptSummarizer';
import {
  X,
  Upload,
  FileText,
  Sparkles,
  CheckCircle2,
  ListChecks,
  Loader2,
  AlertCircle,
  Copy,
  Check,
  CalendarPlus,
  Archive,
  Trash2,
  UserCheck,
  Clock,
} from 'lucide-react';

interface TranscriptSummarizerModalProps {
  circle: DialogueCircle;
  onClose: () => void;
  onShowToast: (toast: {
    type: 'archive' | 'agenda_suggest' | 'info';
    title: string;
    message: string;
    circleName?: string;
  }) => void;
  onSaved?: (archive: CircleDiscussionArchive, pushedAgendaCount: number) => void;
}

export const TranscriptSummarizerModal: React.FC<TranscriptSummarizerModalProps> = ({
  circle,
  onClose,
  onShowToast,
  onSaved,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>('');
  const [transcriptText, setTranscriptText] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<TranscriptSummaryResult | null>(null);

  // Editable & selectable review states
  const [editedTitle, setEditedTitle] = useState<string>('');
  const [selectedHighlights, setSelectedHighlights] = useState<boolean[]>([]);
  const [selectedActions, setSelectedActions] = useState<boolean[]>([]);
  const [pushToAgenda, setPushToAgenda] = useState<boolean>(true);
  const [attendeesCount, setAttendeesCount] = useState<number>(circle.membersCount || 6);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setFileName(file.name);
    try {
      const content = await file.text();
      setTranscriptText(content);
    } catch (err) {
      setErrorMsg('Could not read the selected file. Please try a .txt, .md, .vtt, or .srt transcript.');
    }
  };

  const handleLoadSampleTranscript = () => {
    setErrorMsg(null);
    setFileName(`${circle.city.toLowerCase().replace(/\s+/g, '_')}_dialogue_transcript.vtt`);
    const indigenousLine = circle.indigenousSystem
      ? `Host (${circle.contactPerson}): Let us open under the principles of ${circle.indigenousSystem}—deep listening without interruption, mutual respect, and shared accountability.\n`
      : `Host (${circle.contactPerson}): Welcome everyone. Remember our Chatham House commitment—we speak honestly about our lived experiences without attribution outside this circle.\n`;

    setTranscriptText(
      `[00:00:12] ${indigenousLine}` +
        `[00:02:05] Community Representative: For years our two neighborhoods argued over local resource access, mostly reacting to rumors on social channels before verifying facts.\n` +
        `[00:05:30] Youth Envoy: Yes! Last month's drought report showed both farming and urban households are facing the exact same seasonal shortfall. Our rivalry is misplaced.\n` +
        `[00:09:42] Technical Advisor: If we deploy two open-data monitoring sensors and publish weekly bilingual briefings, everyone sees the same ground truth.\n` +
        `[00:14:18] Host (${circle.contactPerson}): That is a genuine turning point. Let's turn this consensus into concrete commitments before next month's circle:\n` +
        `1. Youth Envoy and Technical Advisor will publish the bilingual resource dashboard within 10 days.\n` +
        `2. Community Representative will convene an elders-and-youth joint listening breakfast two weeks before our next monthly session.\n` +
        `3. All members will review and sign the shared community trust charter at the next gathering.\n` +
        `[00:18:50] Closing Reflection: Thank you all for transforming defensiveness into joint stewardship around ${circle.topic}.`
    );
  };

  const handleAnalyze = async () => {
    if (!transcriptText.trim()) {
      setErrorMsg('Please upload a transcript file or paste meeting notes before analyzing.');
      return;
    }

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const summary = await summarizeMeetingTranscript({
        transcriptText: transcriptText.trim(),
        fileName: fileName || undefined,
        circleName: circle.name,
        circleTopic: circle.topic,
        indigenousSystem: circle.indigenousSystem,
      });

      setResult(summary);
      setEditedTitle(summary.sessionTitle);
      setSelectedHighlights(summary.highlights.map(() => true));
      setSelectedActions(summary.actionItems.map(() => true));
    } catch (err: any) {
      setErrorMsg(
        err?.message ||
          'Unable to analyze transcript right now. Please verify your connection or server configuration and try again.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopySummary = () => {
    if (!result) return;
    const activeHighlights = result.highlights.filter((_, i) => selectedHighlights[i]);
    const activeActions = result.actionItems.filter((_, i) => selectedActions[i]);
    const text = [
      `# ${editedTitle || result.sessionTitle} (${circle.name})`,
      '',
      `Overview: ${result.summaryOverview}`,
      '',
      'Meeting Highlights:',
      ...activeHighlights.map(h => `- ${h}`),
      '',
      'Agreed Action Items:',
      ...activeActions.map(a => `- ${a.action} (Owner: ${a.owner} | Due: ${a.timeframe})`),
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleSaveToCircle = () => {
    if (!result) return;

    const finalHighlights = result.highlights.filter((_, i) => selectedHighlights[i]);
    const finalActionObjs = result.actionItems.filter((_, i) => selectedActions[i]);

    const insightsToSave =
      result.summaryOverview.trim()
        ? [result.summaryOverview.trim(), ...finalHighlights]
        : finalHighlights;

    const actionsToSave = finalActionObjs.map(
      a => `${a.action} — [${a.owner} · ${a.timeframe}]`
    );

    const monthLabel = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });

    const newArchive: CircleDiscussionArchive = {
      id: `arch-ai-${Date.now()}`,
      circleId: circle.id,
      meetingDate: monthLabel,
      title: editedTitle.trim() || result.sessionTitle,
      topic: circle.topic,
      attendeesCount: attendeesCount || circle.membersCount || 6,
      keyInsights: insightsToSave.length > 0 ? insightsToSave : ['Transcript highlights archived.'],
      agreedActions: actionsToSave,
      loggedBy: 'AI Transcript Scribe · Verified by Member',
      createdAt: new Date().toISOString().split('T')[0],
    };

    // Persist archive to localStorage
    let existingArchives: CircleDiscussionArchive[] = INITIAL_CIRCLE_ARCHIVES[circle.id] || [];
    const savedArchRaw = localStorage.getItem(`shared_future_archives_${circle.id}`);
    if (savedArchRaw) {
      try {
        existingArchives = JSON.parse(savedArchRaw);
      } catch {
        /* ignore */
      }
    }
    const updatedArchives = [newArchive, ...existingArchives];
    localStorage.setItem(
      `shared_future_archives_${circle.id}`,
      JSON.stringify(updatedArchives)
    );

    // Optionally push extracted action items into the Circle's Upcoming Agenda & Points
    let pushedAgendaCount = 0;
    if (pushToAgenda && finalActionObjs.length > 0) {
      let currentAgenda: CircleMeetingAgenda =
        INITIAL_CIRCLE_AGENDAS[circle.id] ||
        getCircleDefaultAgenda(
          circle.id,
          circle.name,
          circle.meetingTime,
          circle.topic,
          circle.contactPerson
        );

      const savedAgendaRaw = localStorage.getItem(`shared_future_agenda_${circle.id}`);
      if (savedAgendaRaw) {
        try {
          currentAgenda = JSON.parse(savedAgendaRaw);
        } catch {
          /* ignore */
        }
      }

      const newAgendaPoints: AgendaDiscussionPoint[] = finalActionObjs.map((item, idx) => ({
        id: `pt-ai-${Date.now()}-${idx}`,
        title: item.action,
        description: `Follow-up action item extracted from "${newArchive.title}". Target timeframe: ${item.timeframe}.`,
        durationMinutes: 15,
        category: item.category || 'action',
        suggestedBy: 'AI Transcript Scribe',
        suggestedRole: 'Follow-up Action',
        votes: 1,
        votedByMe: true,
        status: 'included',
        speakerLead: item.owner,
        createdAt: 'Just now',
      }));

      const updatedAgenda: CircleMeetingAgenda = {
        ...currentAgenda,
        discussionPoints: [...currentAgenda.discussionPoints, ...newAgendaPoints],
        lastEditedBy: 'AI Transcript Scribe',
        lastUpdatedAt: 'Just now',
      };

      localStorage.setItem(
        `shared_future_agenda_${circle.id}`,
        JSON.stringify(updatedAgenda)
      );
      pushedAgendaCount = newAgendaPoints.length;
    }

    onShowToast({
      type: 'archive',
      title: 'Transcript Summarized & Saved!',
      message:
        pushedAgendaCount > 0
          ? `Archived ${finalHighlights.length} highlights to Logs and added ${pushedAgendaCount} action items to Upcoming Agenda.`
          : `Archived "${newArchive.title}" to ${circle.name} Logs.`,
      circleName: circle.name,
    });

    if (onSaved) {
      onSaved(newArchive, pushedAgendaCount);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-[#0A2463] text-white p-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#D4A017]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                  Upload Transcript &amp; AI Summarizer
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
                  Gemini AI
                </span>
              </div>
              <p className="text-xs text-[#A8DADC] mt-0.5">
                {circle.name} · Automatically summarize meeting highlights &amp; extract action items
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 text-xs">
          {/* Upload / Input Stage */}
          {!result && (
            <>
              {/* Drag/Click File Upload Box */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-blue-300 hover:border-[#0A2463] bg-blue-50/40 hover:bg-blue-50/80 rounded-2xl p-5 text-center cursor-pointer transition-all group"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.vtt,.srt,.csv,.json"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="w-11 h-11 rounded-xl bg-white border border-blue-200 text-[#0A2463] flex items-center justify-center mx-auto mb-2.5 shadow-2xs group-hover:scale-105 transition-transform">
                  <Upload className="w-5 h-5 text-[#1E6091]" />
                </div>
                <p className="font-bold text-sm text-[#0A2463]">
                  {fileName ? `Loaded: ${fileName}` : 'Click to upload a meeting transcript file'}
                </p>
                <p className="text-[11px] text-gray-500 mt-1">
                  Supports Zoom / Meet / Teams captions &amp; notes (.txt, .vtt, .srt, .md, .csv)
                </p>
              </div>

              {/* Paste or Edit Transcript Textarea */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="font-bold text-[#0A2463] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#1E6091]" />
                    <span>Transcript Text or Raw Meeting Notes</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleLoadSampleTranscript}
                    className="text-[11px] font-semibold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg border border-indigo-200 transition-colors"
                  >
                    ✨ Load Sample Circle Transcript
                  </button>
                </div>
                <textarea
                  rows={8}
                  value={transcriptText}
                  onChange={(e) => setTranscriptText(e.target.value)}
                  placeholder="Paste meeting transcript, speaker notes, or audio captions here..."
                  className="w-full p-3.5 rounded-xl border border-gray-300 bg-gray-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E6091] font-sans text-xs leading-relaxed text-gray-800"
                />
                <div className="flex items-center justify-between mt-1.5 text-[11px] text-gray-500">
                  <span>{transcriptText.length.toLocaleString()} characters</span>
                  {transcriptText && (
                    <button
                      type="button"
                      onClick={() => {
                        setTranscriptText('');
                        setFileName('');
                      }}
                      className="text-gray-500 hover:text-red-600 flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-bold">AI Analysis Issue</p>
                    <p className="text-[11px] mt-0.5">{errorMsg}</p>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Analyzed Result Review Stage */}
          {result && (
            <div className="space-y-5">
              {/* Session Title & Attendees */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                <div className="sm:col-span-3">
                  <label className="block font-bold text-[#0A2463] mb-1">
                    Archive Session Title
                  </label>
                  <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white font-serif font-bold text-sm text-[#0A2463] focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0A2463] mb-1">
                    Participants
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={attendeesCount}
                    onChange={(e) => setAttendeesCount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white font-semibold text-sm text-gray-800"
                  />
                </div>
              </div>

              {/* Consensus Themes & Executive Overview */}
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[#0A2463] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
                    Executive Dialogue Summary
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {result.consensusThemes.map((theme, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-blue-900 border border-blue-200"
                      >
                        #{theme}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-800 leading-relaxed">
                  {result.summaryOverview}
                </p>
              </div>

              {/* Meeting Highlights */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm text-[#0A2463] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Summarized Meeting Highlights ({selectedHighlights.filter(Boolean).length}/{result.highlights.length})</span>
                </h4>
                <div className="space-y-2">
                  {result.highlights.map((highlight, idx) => (
                    <label
                      key={idx}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                        selectedHighlights[idx]
                          ? 'bg-emerald-50/40 border-emerald-200 text-gray-800'
                          : 'bg-gray-50 border-gray-200 text-gray-400 line-through'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={!!selectedHighlights[idx]}
                        onChange={() =>
                          setSelectedHighlights(prev =>
                            prev.map((v, i) => (i === idx ? !v : v))
                          )
                        }
                        className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="leading-relaxed">{highlight}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Extracted Action Items */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-[#0A2463] flex items-center gap-1.5">
                    <ListChecks className="w-4 h-4 text-indigo-600" />
                    <span>Extracted Action Items ({selectedActions.filter(Boolean).length}/{result.actionItems.length})</span>
                  </h4>
                  <label className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-900 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pushToAgenda}
                      onChange={(e) => setPushToAgenda(e.target.checked)}
                      className="rounded text-indigo-600"
                    />
                    <CalendarPlus className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Also add selected actions to Upcoming Agenda</span>
                  </label>
                </div>

                <div className="space-y-2">
                  {result.actionItems.map((item, idx) => (
                    <label
                      key={idx}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                        selectedActions[idx]
                          ? 'bg-white border-indigo-200 shadow-2xs'
                          : 'bg-gray-50 border-gray-200 opacity-60'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={!!selectedActions[idx]}
                        onChange={() =>
                          setSelectedActions(prev =>
                            prev.map((v, i) => (i === idx ? !v : v))
                          )
                        }
                        className="mt-1 rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="flex-1 space-y-1">
                        <p className="font-semibold text-gray-900 leading-snug">
                          {item.action}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-[10px]">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-semibold">
                            <UserCheck className="w-3 h-3" />
                            {item.owner}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                            <Clock className="w-3 h-3" />
                            {item.timeframe}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-bold uppercase tracking-wider">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:px-6 border-t border-gray-200 bg-gray-50 flex flex-wrap items-center justify-between gap-3">
          {!result ? (
            <>
              <span className="text-[11px] text-gray-500">
                Processed privately on the server; saved logs stay in your circle workspace.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-gray-300 bg-white text-gray-700 font-semibold text-xs hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isAnalyzing || !transcriptText.trim()}
                  onClick={handleAnalyze}
                  className="px-5 py-2 rounded-xl bg-[#0A2463] hover:bg-[#1E6091] disabled:opacity-50 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D4A017]" />
                      <span>Summarizing with AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
                      <span>Summarize &amp; Extract Actions</span>
                    </>
                  )}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="px-3 py-2 rounded-xl border border-gray-300 bg-white text-gray-700 font-semibold text-xs hover:bg-gray-100"
                >
                  ← Re-upload / Edit Transcript
                </button>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="px-3 py-2 rounded-xl border border-gray-300 bg-white text-[#0A2463] font-semibold text-xs hover:bg-gray-100 flex items-center gap-1.5"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#1E6091]" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={handleSaveToCircle}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Archive className="w-3.5 h-3.5" />
                <span>Save to Circle Logs &amp; Agenda</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
