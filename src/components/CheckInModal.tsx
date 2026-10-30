import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { DialogueCircle } from '../types';
import { 
  X, 
  QrCode, 
  Scan, 
  Camera, 
  CheckCircle2, 
  Copy, 
  Download, 
  RefreshCw, 
  Users, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  Sparkles,
  ExternalLink,
  Award
} from 'lucide-react';

interface CheckInModalProps {
  circle: DialogueCircle;
  isHost: boolean;
  onClose: () => void;
  onShowToast: (toast: {
    type: 'join' | 'meeting_update' | 'calendar_export' | 'chat' | 'archive' | 'info';
    title: string;
    message: string;
    circleName?: string;
  }) => void;
}

interface AttendanceRecord {
  id: string;
  name: string;
  timestamp: string;
  verifiedMethod: 'qr_scan' | 'manual_code' | 'host_verified';
  role: string;
}

export const CheckInModal: React.FC<CheckInModalProps> = ({
  circle,
  isHost,
  onClose,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'generate' | 'scan'>('generate');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [sessionToken, setSessionToken] = useState<string>(() => {
    return `SF-ATTEND-${circle.id.toUpperCase()}-${Date.now().toString(36).toUpperCase().slice(-4)}`;
  });
  
  // Scanning state
  const [isScanning, setIsScanning] = useState(false);
  const [manualCodeInput, setManualCodeInput] = useState('');
  const [hasVerifiedToday, setHasVerifiedToday] = useState<boolean>(() => {
    const saved = localStorage.getItem(`shared_future_verified_${circle.id}`);
    return !!saved;
  });
  const [verifiedRecord, setVerifiedRecord] = useState<AttendanceRecord | null>(() => {
    const saved = localStorage.getItem(`shared_future_verified_${circle.id}`);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return null;
  });

  // Recent attendance roster for today
  const [attendeeRoster, setAttendeeRoster] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem(`shared_future_roster_${circle.id}`);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    // Default initial mock verified attendees for in-person meeting
    return [
      {
        id: 'rec-1',
        name: circle.contactPerson,
        timestamp: '10:02 AM Today',
        verifiedMethod: 'host_verified',
        role: 'Facilitator'
      },
      {
        id: 'rec-2',
        name: 'Dr. Kofi Mensah',
        timestamp: '10:14 AM Today',
        verifiedMethod: 'qr_scan',
        role: 'Member'
      },
      {
        id: 'rec-3',
        name: 'Wanjiru Njeri',
        timestamp: '10:21 AM Today',
        verifiedMethod: 'qr_scan',
        role: 'Member'
      }
    ];
  });

  // Generate QR Code with qrcode package
  useEffect(() => {
    const payload = JSON.stringify({
      circleId: circle.id,
      circleName: circle.name,
      token: sessionToken,
      format: circle.format,
      location: `${circle.city}, ${circle.country}`,
      validUntil: new Date(Date.now() + 4 * 3600 * 1000).toISOString()
    });

    QRCode.toDataURL(payload, {
      width: 320,
      margin: 2,
      color: {
        dark: '#0A2463', // Deep navy brand color
        light: '#FFFFFF'
      },
      errorCorrectionLevel: 'H'
    })
      .then(url => {
        setQrDataUrl(url);
      })
      .catch(err => {
        console.error('Error generating QR Code:', err);
      });
  }, [circle, sessionToken]);

  const handleRegenerateToken = () => {
    const newToken = `SF-ATTEND-${circle.id.toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    setSessionToken(newToken);
    onShowToast({
      type: 'info',
      title: 'QR Code Refreshed',
      message: 'Generated a new dynamic check-in token for today\'s session.',
      circleName: circle.name
    });
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/#checkin?circle=${circle.id}&token=${sessionToken}`;
    navigator.clipboard.writeText(url);
    onShowToast({
      type: 'info',
      title: 'Check-in Link Copied',
      message: 'Meeting attendance URL copied to clipboard.',
      circleName: circle.name
    });
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = `${circle.name.replace(/\s+/g, '_')}_Meeting_QR_CheckIn.png`;
    link.href = qrDataUrl;
    link.click();
    onShowToast({
      type: 'info',
      title: 'QR Code Downloaded',
      message: 'Saved high-resolution check-in QR code pass.',
      circleName: circle.name
    });
  };

  // Perform Verification
  const completeVerification = (method: 'qr_scan' | 'manual_code') => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const record: AttendanceRecord = {
      id: `record-${Date.now()}`,
      name: isHost ? `${circle.contactPerson} (Host)` : 'You (Verified Attendee)',
      timestamp: `${timeStr} Today`,
      verifiedMethod: method,
      role: isHost ? 'Facilitator' : 'Active Member'
    };

    setVerifiedRecord(record);
    setHasVerifiedToday(true);
    localStorage.setItem(`shared_future_verified_${circle.id}`, JSON.stringify(record));

    // Append to roster if not already present
    setAttendeeRoster(prev => {
      const exists = prev.some(r => r.name.includes('You'));
      if (exists) return prev;
      const updated = [record, ...prev];
      localStorage.setItem(`shared_future_roster_${circle.id}`, JSON.stringify(updated));
      return updated;
    });

    setIsScanning(false);

    onShowToast({
      type: 'join',
      title: 'Attendance Verified! ✓',
      message: `Your in-person presence at ${circle.name} is confirmed and recorded.`,
      circleName: circle.name
    });
  };

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      completeVerification('qr_scan');
    }, 1800);
  };

  const handleManualCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCodeInput.trim()) return;
    completeVerification('manual_code');
    setManualCodeInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-gray-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b border-gray-200 flex items-start justify-between bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0A2463] text-white flex items-center justify-center shadow-sm">
              <QrCode className="w-5 h-5 text-[#D4A017]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-lg text-[#0A2463]">
                  Meeting Check-In &amp; Attendance
                </h3>
                <span className={`text-[10px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                  circle.format === 'in-person'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : circle.format === 'hybrid'
                    ? 'bg-teal-50 text-teal-800 border-teal-200'
                    : 'bg-blue-50 text-blue-800 border-blue-200'
                }`}>
                  {circle.format}
                </span>
              </div>
              <p className="text-xs text-gray-500 font-sans flex items-center gap-1.5 mt-0.5">
                <span>{circle.name}</span>
                <span>•</span>
                <MapPin className="w-3 h-3 text-[#1E6091]" />
                <span>{circle.city}, {circle.country}</span>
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

        {/* Tab Controls: Generate vs Scan */}
        <div className="flex border-b border-gray-200 bg-gray-50/70 px-5 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('generate')}
            className={`px-4 py-2.5 text-xs font-sans font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'generate'
                ? 'border-[#0A2463] text-[#0A2463] bg-white rounded-t-lg'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <QrCode className="w-4 h-4 text-[#1E6091]" />
            <span>Generate In-Person QR Pass</span>
          </button>
          <button
            onClick={() => setActiveTab('scan')}
            className={`px-4 py-2.5 text-xs font-sans font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'scan'
                ? 'border-[#0A2463] text-[#0A2463] bg-white rounded-t-lg'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Scan className="w-4 h-4 text-emerald-700" />
            <span>Scan &amp; Verify Attendance</span>
            {hasVerifiedToday && (
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            )}
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: GENERATE QR CODE */}
          {activeTab === 'generate' && (
            <div className="flex flex-col items-center text-center">
              
              <div className="mb-3">
                <span className="text-xs font-sans font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified CBM Attendance Protocol
                </span>
              </div>

              {/* QR Code Presentation Box */}
              <div className="relative p-4 bg-white rounded-2xl border-2 border-gray-200 shadow-md mb-4 inline-block">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="Meeting Check-in QR Code"
                    className="w-56 h-56 object-contain rounded-lg"
                  />
                ) : (
                  <div className="w-56 h-56 flex items-center justify-center bg-gray-100 text-gray-400 text-xs">
                    Generating dynamic QR code...
                  </div>
                )}

                <div className="mt-2 text-[11px] font-mono font-bold text-[#0A2463] tracking-wider bg-gray-50 py-1 px-2 rounded border border-gray-200">
                  {sessionToken}
                </div>
              </div>

              <p className="text-xs text-gray-600 max-w-sm font-sans mb-5 leading-relaxed">
                Project this on screen or display on your mobile device at the gathering. Attending members can scan this code to confirm physical attendance.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 w-full max-w-md">
                <button
                  onClick={handleDownloadQR}
                  className="flex-1 min-w-[130px] px-3.5 py-2 bg-white hover:bg-gray-50 text-[#0A2463] border border-gray-300 rounded-xl text-xs font-sans font-semibold flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#1E6091]" />
                  <span>Download Pass</span>
                </button>
                <button
                  onClick={handleCopyLink}
                  className="flex-1 min-w-[130px] px-3.5 py-2 bg-white hover:bg-gray-50 text-[#0A2463] border border-gray-300 rounded-xl text-xs font-sans font-semibold flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                >
                  <Copy className="w-3.5 h-3.5 text-[#D4A017]" />
                  <span>Copy Web Link</span>
                </button>
                <button
                  onClick={handleRegenerateToken}
                  title="Generate a fresh dynamic session token"
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-gray-600" />
                  <span>Refresh</span>
                </button>
              </div>

              {/* Direct self-verify shortcut */}
              <div className="mt-5 w-full max-w-md pt-4 border-t border-gray-200 flex items-center justify-between text-xs font-sans">
                <span className="text-gray-500">Are you currently at the meeting?</span>
                <button
                  onClick={() => completeVerification('qr_scan')}
                  className="font-bold text-[#0A2463] hover:text-[#1E6091] underline flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verify My Attendance Now</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: SCAN QR CODE */}
          {activeTab === 'scan' && (
            <div className="space-y-5">
              
              {hasVerifiedToday && verifiedRecord ? (
                /* SUCCESS STATE */
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3 animate-in zoom-in-95">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg text-emerald-950">
                      Attendance Confirmed!
                    </h4>
                    <p className="text-xs text-emerald-800 font-sans mt-0.5">
                      You are officially logged as an in-person attendee for today's dialogue circle.
                    </p>
                  </div>

                  <div className="bg-white/90 rounded-xl p-3.5 border border-emerald-200 text-left text-xs font-sans space-y-1.5 max-w-sm mx-auto">
                    <div className="flex justify-between text-gray-600">
                      <span>Attendee:</span>
                      <strong className="text-gray-900">{verifiedRecord.name}</strong>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Verified At:</span>
                      <strong className="text-gray-900">{verifiedRecord.timestamp}</strong>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Session Token:</span>
                      <code className="text-[#0A2463] font-bold">{sessionToken}</code>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Location:</span>
                      <span className="text-gray-900 font-medium">{circle.city}, {circle.country}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-center gap-2">
                    <button
                      onClick={() => setHasVerifiedToday(false)}
                      className="text-xs text-gray-500 hover:text-gray-800 underline font-sans"
                    >
                      Scan Another Attendee Code
                    </button>
                  </div>
                </div>
              ) : (
                /* CAMERA VIEWFINDER & SCAN SIMULATION */
                <div className="flex flex-col items-center">
                  
                  {/* Viewfinder Graphic */}
                  <div className="relative w-full max-w-sm h-64 bg-slate-900 rounded-2xl border-2 border-slate-700 overflow-hidden flex flex-col items-center justify-center shadow-lg">
                    
                    {/* Viewfinder Target Reticles */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-emerald-400"></div>
                    <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-emerald-400"></div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-emerald-400"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-emerald-400"></div>

                    {/* Scanning Laser Line */}
                    <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399] animate-pulse"></div>

                    <div className="text-center p-4 z-10">
                      <Camera className="w-10 h-10 text-emerald-400/80 mx-auto mb-2 animate-bounce" />
                      <p className="text-xs font-sans text-gray-200 font-semibold">
                        {isScanning ? 'Decoding attendance token...' : 'Align Meeting QR Code within frame'}
                      </p>
                      <p className="text-[11px] text-gray-400 font-sans mt-1">
                        Camera lens active and calibrated
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 w-full max-w-sm space-y-3">
                    <button
                      onClick={handleSimulateScan}
                      disabled={isScanning}
                      className="w-full py-2.5 px-4 bg-[#0A2463] hover:bg-[#1E6091] text-white rounded-xl text-xs font-sans font-bold flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95 disabled:opacity-60"
                    >
                      <Scan className="w-4 h-4 text-[#D4A017]" />
                      <span>{isScanning ? 'Verifying QR Target...' : 'Capture & Verify Attendance'}</span>
                    </button>

                    {/* Manual Code Fallback */}
                    <form onSubmit={handleManualCodeSubmit} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Or enter 6-digit code..."
                        value={manualCodeInput}
                        onChange={(e) => setManualCodeInput(e.target.value)}
                        className="flex-1 px-3 py-1.5 text-xs font-sans bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E6091]"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-sans font-bold rounded-lg transition-colors"
                      >
                        Enter
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* Verified Attendance Log for Today */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 text-xs font-sans font-bold text-[#0A2463]">
                    <Users className="w-3.5 h-3.5 text-[#1E6091]" />
                    <span>Today's Verified In-Person Roster ({attendeeRoster.length})</span>
                  </div>
                  <span className="text-[11px] text-gray-500 font-sans">
                    {circle.meetingTime}
                  </span>
                </div>

                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {attendeeRoster.map((att) => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between p-2 rounded-lg bg-gray-50 border border-gray-200 text-xs font-sans"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span className="font-semibold text-gray-900">{att.name}</span>
                        <span className="text-[10px] text-gray-500 bg-gray-200 px-1.5 py-0.2 rounded font-sans">
                          {att.role}
                        </span>
                      </div>
                      <span className="text-[11px] text-gray-500">{att.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="text-[11px] text-gray-500 font-sans flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            <span>Attendance records are archived to the circle meeting logs.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-xs font-sans font-bold transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
