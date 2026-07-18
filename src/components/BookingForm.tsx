import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  User, 
  Mail, 
  MessageSquare, 
  Clock, 
  Calendar, 
  Heart, 
  AlertTriangle, 
  Send, 
  Sparkles,
  UserCheck,
  Copy,
  Check,
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import { SERVICE_PRICES, KINK_CATEGORIES, RULES_OF_THE_DUNGEON } from '../data';
import { BookingInquiry } from '../types';

interface BookingFormProps {
  onAddInquiry: (inquiry: BookingInquiry) => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ onAddInquiry }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [telegram, setTelegram] = useState('');
  const [zangi, setZangi] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(SERVICE_PRICES[0].duration);
  const [sessionDate, setSessionDate] = useState('');
  const [sessionTime, setSessionTime] = useState('');
  const [selectedFetishes, setSelectedFetishes] = useState<string[]>([]);
  const [hardLimits, setHardLimits] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const getBasePrice = (durationStr: string) => {
    const service = SERVICE_PRICES.find(s => s.duration === durationStr);
    return service ? service.price : 300;
  };

  const handleFetishToggle = (fetish: string) => {
    if (selectedFetishes.includes(fetish)) {
      setSelectedFetishes(selectedFetishes.filter(f => f !== fetish));
    } else {
      setSelectedFetishes([...selectedFetishes, fetish]);
    }
  };

  const getMailtoData = (data: BookingInquiry) => {
    const subject = `[SERVITUDE APPLICATION] - ${data.name.toUpperCase()}`;
    const body = `MISTRESS BELLA SERVITUDE APPLICATION SCROLL\n` +
      `==========================================\n` +
      `SUBMISSIVE ALIAS/NAME: ${data.name.toUpperCase()}\n` +
      `EMAIL ADDRESS: ${data.email}\n` +
      `TELEGRAM HANDLE: ${data.telegram ? '@' + data.telegram : 'NONE SPECIFIED'}\n` +
      `ZANGI ENCRYPTED ID: ${data.zangi || 'NONE SPECIFIED'}\n` +
      `REQUESTED SESSION DURATION: ${data.selectedDuration} (BASE PRICE: €${data.basePrice})\n` +
      `PROPOSED DATE: ${data.sessionDate || 'NOT SPECIFIED'}\n` +
      `PROPOSED TIME: ${data.sessionTime || 'NOT SPECIFIED'}\n` +
      `SELECTED DISCIPLINES:\n${data.fetishes.length > 0 ? data.fetishes.map(f => `- ${f.toUpperCase()}`).join('\n') : 'NONE SELECTED'}\n\n` +
      `HARD LIMITS & PHOBIAS:\n${data.hardLimits || 'NONE SPECIFIED'}\n\n` +
      `SPECIAL REQUESTS & TRIBUTES:\n${data.specialRequests || 'NONE SPECIFIED'}\n\n` +
      `------------------------------------------\n` +
      `THE SUBMISSIVE HAS FULLY ACCEPTED ALL RULES AND SAFETY PROTOCOLS.\n` +
      `SUBMITTED AT: ${data.submittedAt}`;

    return {
      subject,
      body,
      url: `mailto:dominitrixbella@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToRules) return;

    const basePrice = getBasePrice(selectedDuration);
    const newInquiry: BookingInquiry = {
      id: `inq-${Date.now()}`,
      name,
      email,
      telegram: telegram || undefined,
      zangi: zangi || undefined,
      selectedDuration,
      basePrice,
      sessionDate,
      sessionTime,
      fetishes: selectedFetishes,
      hardLimits,
      specialRequests,
      status: 'Pending',
      submittedAt: new Date().toLocaleDateString()
    };

    onAddInquiry(newInquiry);
    setSubmittedData(newInquiry);
    setSuccessMsg(true);

    // Attempt automatic mailto link trigger (in case the browser context permits it)
    try {
      const mailData = getMailtoData(newInquiry);
      const mailtoLink = document.createElement('a');
      mailtoLink.href = mailData.url;
      mailtoLink.style.display = 'none';
      document.body.appendChild(mailtoLink);
      mailtoLink.click();
      document.body.removeChild(mailtoLink);
    } catch (err) {
      console.warn("Auto-mailto invocation failed/blocked by security sandbox:", err);
    }

    // Reset form fields so that if they start over, they begin fresh
    setName('');
    setEmail('');
    setTelegram('');
    setZangi('');
    setSelectedDuration(SERVICE_PRICES[0].duration);
    setSessionDate('');
    setSessionTime('');
    setSelectedFetishes([]);
    setHardLimits('');
    setSpecialRequests('');
    setAgreedToRules(false);
  };

  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-none p-6 md:p-10 relative overflow-hidden" id="booking-form-container">
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#ff0000]/5 rounded-full blur-3xl -z-10"></div>

      <div className="flex items-center gap-3 mb-8">
        <span className="text-[#ff0000] font-mono text-xs font-black">[INQUIRY REGISTRATION]</span>
        <h3 className="text-3xl font-black tracking-tighter text-white uppercase font-sans">
          {successMsg ? "Application Created" : "Apply for Servitude"}
        </h3>
      </div>

      <AnimatePresence mode="wait">
        {successMsg && submittedData ? (
          <motion.div
            key="success-panel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="p-5 bg-black border border-[#ff0000] text-zinc-100 rounded-none text-xs font-mono leading-relaxed space-y-3">
              <div className="flex items-center gap-2 text-[#ff0000] font-black">
                <ShieldCheck size={18} />
                <span className="text-sm tracking-widest">[APPLICATION SECURELY COMPILED]</span>
              </div>
              <p className="text-zinc-300 uppercase leading-relaxed">
                Your servitude application has been registered locally. Due to browser security restrictions in sandbox environments, <strong className="text-[#ff0000]">you must trigger your mail client below</strong> to send the official message to Mistress Bella.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={getMailtoData(submittedData).url}
                className="py-4 bg-[#ff0000] hover:bg-[#cc0000] text-white rounded-none font-mono font-black tracking-widest text-xs uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer text-center"
              >
                <ExternalLink size={14} /> Launch Mail App
              </a>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(getMailtoData(submittedData).body);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 3000);
                }}
                className="py-4 bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-white rounded-none font-mono font-black tracking-widest text-xs uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-[#ff0000]" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Copy Application Scroll
                  </>
                )}
              </button>
            </div>

            <div className="space-y-2">
              <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest">[DIRECT DESTINATION EMAIL]</span>
              <div className="bg-black border border-white/5 p-4 font-mono text-xs text-zinc-300 flex justify-between items-center">
                <span className="select-all">dominitrixbella@gmail.com</span>
                <span className="text-[10px] text-zinc-600 uppercase font-bold">[MISTRESS EMAIL]</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest">[GENERATED SCROLL PREVIEW]</span>
                <span className="text-[9px] font-mono text-zinc-600 uppercase">[PREVIEW SCROLL]</span>
              </div>
              <pre className="w-full bg-black border border-white/5 p-4 text-zinc-400 font-mono text-[10px] whitespace-pre-wrap leading-relaxed select-all max-h-60 overflow-y-auto uppercase">
                {getMailtoData(submittedData).body}
              </pre>
            </div>

            <button
              type="button"
              onClick={() => {
                setSuccessMsg(false);
                setSubmittedData(null);
              }}
              className="w-full py-3 bg-transparent border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white rounded-none font-mono text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw size={12} /> Start New Application
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">[01] SUBMISSIVE ALIAS / NAME *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                    <User size={14} />
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="SUBMISSIVE #44"
                    className="w-full bg-black border border-white/10 rounded-none py-3 pl-10 pr-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">[02] EMAIL ADDRESS *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                    <Mail size={14} />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="SUBMISSIVE@EXAMPLE.COM"
                    className="w-full bg-black border border-white/10 rounded-none py-3 pl-10 pr-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Contact Handles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">[03] TELEGRAM (OPTIONAL)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500 text-xs font-mono font-bold">@</span>
                  <input
                    type="text"
                    value={telegram}
                    onChange={(e) => setTelegram(e.target.value)}
                    placeholder="SUBMISSIVE_HANDLE"
                    className="w-full bg-black border border-white/10 rounded-none py-3 pl-8 pr-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">[04] ZANGI ID (ENCRYPTED CHAT)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                    <MessageSquare size={14} />
                  </span>
                  <input
                    type="text"
                    value={zangi}
                    onChange={(e) => setZangi(e.target.value)}
                    placeholder="ZANGI ID CODE"
                    className="w-full bg-black border border-white/10 rounded-none py-3 pl-10 pr-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Duration & Scheduling */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">[05] SESSION DURATION *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                    <Clock size={14} />
                  </span>
                  <select
                    value={selectedDuration}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-none py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors appearance-none cursor-pointer"
                  >
                    {SERVICE_PRICES.map((s) => (
                      <option key={s.duration} value={s.duration} className="bg-black text-white">
                        {s.duration} - €{s.price}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">[06] PREFERRED DATE *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                    <Calendar size={14} />
                  </span>
                  <input
                    type="date"
                    required
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-none py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">[07] PREFERRED SLOT *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                    <Clock size={14} />
                  </span>
                  <input
                    type="time"
                    required
                    value={sessionTime}
                    onChange={(e) => setSessionTime(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-none py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Kink Selection */}
            <div>
              <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-2.5">[08] DESIRED SESSION THEMES (SELECT MULTIPLE)</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {KINK_CATEGORIES.map((k) => {
                  const isSelected = selectedFetishes.includes(k.title);
                  return (
                    <button
                      type="button"
                      key={k.id}
                      onClick={() => handleFetishToggle(k.title)}
                      className={`py-3 px-4 rounded-none text-[11px] font-mono font-bold border text-left transition-all flex items-center justify-between cursor-pointer ${
                        isSelected 
                          ? 'bg-[#ff0000] border-[#ff0000] text-white' 
                          : 'bg-transparent border-white/10 text-zinc-400 hover:border-[#ff0000] hover:text-white'
                      }`}
                    >
                      <span>{k.title.toUpperCase()}</span>
                      {isSelected && <Heart size={10} className="fill-white text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hard Limits */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5 text-[#ff0000]">
                <AlertTriangle size={14} />
                <label className="block text-[10px] font-mono uppercase tracking-widest font-black">[09] DECLARE HARD LIMITS * (NEVER DO)</label>
              </div>
              <textarea
                required
                rows={2}
                value={hardLimits}
                onChange={(e) => setHardLimits(e.target.value)}
                placeholder="DECLARE ANY PHYSICAL, MEDICAL, OR PSYCHOLOGICAL HARD LIMITS CLEARLY AND WITHOUT EXCEPTION..."
                className="w-full bg-black border border-white/10 rounded-none p-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors"
              />
            </div>

            {/* Special Requests / Notes */}
            <div>
              <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">[10] SUBMISSION NOTES & CUSTOM FANTASIES</label>
              <textarea
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="DESCRIBE HOW YOU INTEND TO COMPLETE TRIBUTES, COOPERATE WITH THE SAFETY WORK, OR INTRODUCE CUSTOM FANTASTICAL PROTOCOLS..."
                className="w-full bg-black border border-white/10 rounded-none p-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] focus:ring-0 text-xs font-mono transition-colors"
              />
            </div>

            {/* Rules Agreement */}
            <div className="p-5 bg-black border border-white/10 rounded-none space-y-4">
              <h4 className="text-[10px] font-mono text-[#ff0000] font-black tracking-widest uppercase flex items-center gap-1.5">
                <ShieldCheck size={14} /> [DUNGEONS SAFELINK & SAFETY PROTOCOL]
              </h4>
              <ul className="text-xs text-zinc-400 space-y-2 list-none font-mono">
                {RULES_OF_THE_DUNGEON.slice(0, 3).map((rule, idx) => (
                  <li key={idx} className="flex gap-2 items-start">
                    <span className="text-[#ff0000] font-bold">»</span>
                    <span>{rule.toUpperCase()}</span>
                  </li>
                ))}
              </ul>
              <label className="flex items-start gap-3 pt-3 cursor-pointer select-none border-t border-white/5">
                <input
                  type="checkbox"
                  checked={agreedToRules}
                  onChange={(e) => setAgreedToRules(e.target.checked)}
                  className="mt-0.5 rounded-none border-white/20 text-[#ff0000] focus:ring-[#ff0000] bg-black cursor-pointer w-4 h-4"
                />
                <span className="text-[11px] text-zinc-300 font-mono font-medium leading-normal">
                  I UNCONDITIONALLY ACCEPT THE HIGH-Obedience PROTOCOLS AND ACKNOWLEDGE THAT FINANCIAL TRIBUTE IS REQUIRED PRIOR TO THE ARRANGEMENT OF THE PROTOCOL.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={!agreedToRules}
              className={`w-full py-4 rounded-none font-mono font-black tracking-widest text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer ${
                agreedToRules 
                  ? 'bg-white text-black hover:bg-[#ff0000] hover:text-white' 
                  : 'bg-zinc-900 text-zinc-600 border border-white/5 cursor-not-allowed'
              }`}
            >
              <Send size={14} /> Submit Application for Approval
            </button>
          </form>
        )}
      </AnimatePresence>
    </div>
  );
};
