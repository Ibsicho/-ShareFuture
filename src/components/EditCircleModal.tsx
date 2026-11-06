import React, { useState } from 'react';
import { DialogueCircle } from '../types';
import { 
  X, 
  Edit3, 
  Save, 
  MapPin, 
  Calendar, 
  Users, 
  ShieldCheck, 
  Globe, 
  BookOpen,
  Sparkles,
  AlertCircle
} from 'lucide-react';

interface EditCircleModalProps {
  circle: DialogueCircle;
  onClose: () => void;
  onSaveCircle: (updatedCircle: DialogueCircle) => void;
  onShowToast: (toast: {
    type: 'meeting_update' | 'info';
    title: string;
    message: string;
    circleName?: string;
  }) => void;
}

export const EditCircleModal: React.FC<EditCircleModalProps> = ({
  circle,
  onClose,
  onSaveCircle,
  onShowToast
}) => {
  const [name, setName] = useState(circle.name);
  const [city, setCity] = useState(circle.city);
  const [country, setCountry] = useState(circle.country);
  const [format, setFormat] = useState<'in-person' | 'online' | 'hybrid'>(circle.format);
  const [meetingTime, setMeetingTime] = useState(circle.meetingTime);
  const [topic, setTopic] = useState(circle.topic);
  const [contactPerson, setContactPerson] = useState(circle.contactPerson);
  const [description, setDescription] = useState(circle.description);
  const [maxMembers, setMaxMembers] = useState(circle.maxMembers || 8);
  const [languageInput, setLanguageInput] = useState(circle.languages.join(', '));
  const [indigenousSystem, setIndigenousSystem] = useState(circle.indigenousSystem || '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setValidationError('Circle name is required.');
      return;
    }

    const updatedLanguages = languageInput
      .split(',')
      .map(l => l.trim())
      .filter(Boolean);

    const updated: DialogueCircle = {
      ...circle,
      name: name.trim(),
      city: city.trim(),
      country: country.trim(),
      format,
      meetingTime: meetingTime.trim(),
      topic: topic.trim(),
      contactPerson: contactPerson.trim(),
      description: description.trim(),
      maxMembers: Number(maxMembers) || 8,
      languages: updatedLanguages.length > 0 ? updatedLanguages : circle.languages,
      indigenousSystem: indigenousSystem.trim() || undefined
    };

    onSaveCircle(updated);
    onShowToast({
      type: 'meeting_update',
      title: 'Circle Details Updated',
      message: `Updated profile and settings for ${updated.name}.`,
      circleName: updated.name
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-gray-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b border-gray-200 flex items-start justify-between bg-gradient-to-r from-amber-50/60 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-sm">
              <Edit3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-lg text-[#0A2463]">
                  Edit Circle (Host Admin)
                </h3>
                <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-amber-700" />
                  Host Control
                </span>
              </div>
              <p className="text-xs text-gray-500 font-sans mt-0.5">
                Update scheduling, topic covenants, and location settings for your circle.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
          {validationError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
              Circle Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
                City / Metropolitan Hub
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
                Country
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
                Meeting Format
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as any)}
                className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
              >
                <option value="in-person">In-Person (Physical Hub)</option>
                <option value="hybrid">Hybrid (Local + Stream)</option>
                <option value="online">Online / Global Virtual</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
                Max Members (Target: 6–8)
              </label>
              <input
                type="number"
                min={4}
                max={16}
                value={maxMembers}
                onChange={(e) => setMaxMembers(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
              Recurring Meeting Cadence &amp; Time
            </label>
            <input
              type="text"
              value={meetingTime}
              onChange={(e) => setMeetingTime(e.target.value)}
              placeholder="e.g. 1st Saturday monthly · 10:00 AM EAT"
              className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
              Primary Dialogue Focus &amp; Topic
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
              Lead Facilitator / Host Name
            </label>
            <input
              type="text"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
              Circle Languages (comma separated)
            </label>
            <input
              type="text"
              value={languageInput}
              onChange={(e) => setLanguageInput(e.target.value)}
              placeholder="e.g. English, Swahili, French"
              className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
            />
          </div>

          <div>
            <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Indigenous Governance System (Optional)</span>
              </span>
              <span className="text-[10px] text-gray-500 font-normal">e.g. Gadaa, Ubuntu</span>
            </label>
            <input
              type="text"
              value={indigenousSystem}
              onChange={(e) => setIndigenousSystem(e.target.value)}
              placeholder="e.g. Gadaa, Ubuntu, Sumak Kawsay"
              className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
            />
          </div>

          <div>
            <label className="block text-xs font-sans font-bold text-[#0A2463] mb-1">
              Circle Mission &amp; Community Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091] resize-none"
            />
          </div>

          <div className="pt-2">
            <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs font-sans text-amber-900 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Changes take effect across the global map and circles directory immediately.
              </span>
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-sans font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#0A2463] hover:bg-[#1E6091] text-white rounded-xl text-xs font-sans font-bold flex items-center gap-1.5 shadow-sm transition-all active:scale-95"
            >
              <Save className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
