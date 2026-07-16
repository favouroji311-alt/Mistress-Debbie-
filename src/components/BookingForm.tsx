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
  UserCheck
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
    setSuccessMsg(true);

    // Construct and trigger direct email submission via mailto link
    const mailtoSubject = encodeURIComponent(`[SERVITUDE APPLICATION] - ${name.toUpperCase()}`);
    const mailtoBody = encodeURIComponent(
      `MISTRESS DEBBIE SERVITUDE APPLICATION SCROLL\n` +
      `==========================================\n` +
      `SUBMISSIVE ALIAS/NAME: ${name.toUpperCase()}\n` +
      `EMAIL ADDRESS: ${email}\n` +
      `TELEGRAM HANDLE: ${telegram ? '@' + telegram : 'NONE SPECIFIED'}\n` +
      `ZANGI ENCRYPTED ID: ${zangi || 'NONE SPECIFIED'}\n` +
      `REQUESTED SESSION DURATION: ${selectedDuration} (BASE PRICE: €${basePrice})\n` +
      `PROPOSED DATE: ${sessionDate || 'NOT SPECIFIED'}\n` +
      `PROPOSED TIME: ${sessionTime || 'NOT SPECIFIED'}\n` +
      `SELECTED DISCIPLINES:\n${selectedFetishes.length > 0 ? selectedFetishes.map(f => `- ${f.toUpperCase()}`).join('\n') : 'NONE SELECTED'}\n\n` +
      `HARD LIMITS & PHOBIAS:\n${hardLimits || 'NONE SPECIFIED'}\n\n` +
      `SPECIAL REQUESTS & TRIBUTES:\n${specialRequests || 'NONE SPECIFIED'}\n\n` +
      `------------------------------------------\n` +
      `THE SUBMISSIVE HAS FULLY ACCEPTED ALL RULES AND SAFETY PROTOCOLS.\n` +
      `SUBMITTED AT: ${new Date().toLocaleDateString()}`
    );

    // Open mailto link to email directly
    const mailtoUrl = `mailto:dominitrixdebbie@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    // Trigger the mailto click safely
    const mailtoLink = document.createElement('a');
    mailtoLink.href = mailtoUrl;
    mailtoLink.click();

    // Reset form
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

    setTimeout(() => {
      setSuccessMsg(false);
    }, 6000);
  };

  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-none p-6 md:p-10 relative overflow-hidden" id="booking-form-container">
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#ff0000]/5 rounded-full blur-3xl -z-10"></div>

      <div className="flex items-center gap-3 mb-8">
        <span className="text-[#ff0000] font-mono text-xs font-black">[INQUIRY REGISTRATION]</span>
        <h3 className="text-3xl font-black tracking-tighter text-white uppercase font-sans">Apply for Servitude</h3>
      </div>

      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-8 p-5 bg-black border border-[#ff0000] text-zinc-100 rounded-none text-xs font-mono leading-relaxed"
          >
            <strong className="block text-[#ff0000] font-bold mb-1">[APPLICATION SUBMITTED SUCCESSFULLY]</strong>
            Mistress Debbie has received your submission. Your limits and chosen duration are under evaluation. Expect an email or encrypted message with verification details soon. Keep your tribute ready.
          </motion.div>
        )}
      </AnimatePresence>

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
    </div>
  );
};
