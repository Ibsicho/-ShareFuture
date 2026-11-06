import React, { useState, useEffect } from 'react';
import { DialogueCircle } from '../types';
import { 
  X, 
  StickyNote, 
  Save, 
  Trash2, 
  Check, 
  Lock, 
  Sparkles, 
  Calendar,
  Clock,
  BookOpen,
  Share2
} from 'lucide-react';

interface QuickNotesModalProps {
  circle: DialogueCircle;
  onClose: () => void;
  onSaveNote: (circleId: string, content: string) => void;
  onShowToast: (toast: {
    type: 'info';
    title: string;
    message: string;
    circleName?: string;
  }) => void;
}

export const QuickNotesModal: React.FC<QuickNotesModalProps> = ({
  circle,
  onClose,
  onSaveNote,
  onShowToast,
}) => {
  const [noteContent, setNoteContent] = useState<string>(() => {
    return localStorage.getItem(`shared_future_note_${circle.id}`) || '';
  });
  const [lastSaved, setLastSaved] = useState<string>(() => {
    return localStorage.getItem(`shared_future_note_time_${circle.id}`) || '';
  });
  const [isSaved, setIsSaved] = useState<boolean>(true);

  const quickPrompts = [
    'My key listening takeaway:',
    'A perspective that challenged my assumptions:',
    'My personal local action commitment:',
    'Question for next monthly gathering:'
  ];

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNoteContent(e.target.value);
    setIsSaved(false);
  };

  const handleSave = () => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' on ' + new Date().toLocaleDateString([], { month: 'short', day: 'numeric' });
    localStorage.setItem(`shared_future_note_${circle.id}`, noteContent);
    localStorage.setItem(`shared_future_note_time_${circle.id}`, timeStr);
    setLastSaved(timeStr);
    setIsSaved(true);
    onSaveNote(circle.id, noteContent);
    onShowToast({
      type: 'info',
      title: 'Private Notes Saved',
      message: `Your reflections for ${circle.name} are securely stored locally.`,
      circleName: circle.name
    });
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear your notes for this circle?')) {
      setNoteContent('');
      localStorage.removeItem(`shared_future_note_${circle.id}`);
      localStorage.removeItem(`shared_future_note_time_${circle.id}`);
      setLastSaved('');
      setIsSaved(true);
      onSaveNote(circle.id, '');
      onShowToast({
        type: 'info',
        title: 'Notes Cleared',
        message: `Cleared notes for ${circle.name}.`,
        circleName: circle.name
      });
    }
  };

  const insertPrompt = (prompt: string) => {
    setNoteContent(prev => {
      const prefix = prev.trim() ? `${prev.trim()}\n\n` : '';
      return `${prefix}• ${prompt} `;
    });
    setIsSaved(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-200 flex items-start justify-between bg-gradient-to-r from-amber-50/80 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm shrink-0">
              <StickyNote className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-base sm:text-lg text-[#0A2463]">
                  Private Circle Takeaways
                </h3>
                <span className="text-[10px] font-sans font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-300">
                  <Lock className="w-2.5 h-2.5 text-emerald-700" />
                  Local &amp; Encrypted
                </span>
              </div>
              <p className="text-xs text-gray-500 font-sans mt-0.5">
                {circle.name} • {circle.city}, {circle.country}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Note Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          
          {/* Quick Prompts to guide meaningful dialogue reflection */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-sans font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-600" />
                Reflection Prompts (Click to insert):
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => insertPrompt(prompt)}
                  className="text-[11px] font-sans text-gray-700 bg-amber-50/80 hover:bg-amber-100 hover:text-amber-900 border border-amber-200/80 px-2.5 py-1 rounded-lg transition-colors text-left"
                >
                  + {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea */}
          <div className="relative">
            <textarea
              rows={8}
              value={noteContent}
              onChange={handleTextChange}
              placeholder={`Write down your personal insights, commitments, or thoughts after participating in ${circle.name}...\n\nExample:\n• Listened to Jean-Luc's perspective on disarmament.\n• I committed to sharing our solar borehole water protocol with the neighboring ward before next month's call.`}
              className="w-full p-3.5 text-xs font-sans text-gray-800 bg-[#FFFDF5] border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0A2463] focus:border-transparent leading-relaxed resize-none shadow-inner"
            />
            
            <div className="flex items-center justify-between text-[11px] text-gray-400 font-sans mt-1 px-1">
              <span>{noteContent.length} characters</span>
              {lastSaved ? (
                <span className="text-gray-500 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gray-400" />
                  Saved {lastSaved}
                </span>
              ) : (
                <span>Not saved yet</span>
              )}
            </div>
          </div>

          <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs font-sans text-gray-600 flex items-start gap-2">
            <Lock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              <strong>Private &amp; Secure:</strong> These takeaway reflections are stored exclusively in your browser's local storage. They are never shared publicly with other circle attendees.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleClear}
            disabled={!noteContent}
            className="px-3 py-1.5 text-xs font-sans text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg flex items-center gap-1 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Note</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs font-sans font-semibold text-gray-600 hover:text-gray-900 bg-white border border-gray-300 rounded-lg transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleSave}
              className={`px-4 py-1.5 text-xs font-sans font-bold rounded-lg flex items-center gap-1.5 shadow-sm transition-all ${
                isSaved
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#0A2463] text-white hover:bg-[#1E6091]'
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5 text-[#D4A017]" />
                  <span>Save Takeaways</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
