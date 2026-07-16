import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  Unlock, 
  Trash2, 
  Clock, 
  ShieldAlert, 
  Sparkles,
  UserCheck
} from 'lucide-react';
import { BookingInquiry } from '../types';

interface BookingManagerProps {
  inquiries: BookingInquiry[];
  onUpdateStatus: (id: string, status: 'Approved' | 'Declined') => void;
  onDeleteInquiry: (id: string) => void;
}

export const BookingManager: React.FC<BookingManagerProps> = ({ 
  inquiries, 
  onUpdateStatus, 
  onDeleteInquiry 
}) => {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'debbie44' || password === 'mistress') {
      setIsUnlocked(true);
      setErrorMsg('');
    } else {
      setErrorMsg('UNAUTHORIZED ACCESS. NOT MISTRESS DEBBIE.');
    }
  };

  return (
    <div className="bg-[#0a0a0a] border border-white/10 rounded-none p-6 md:p-8 relative overflow-hidden" id="booking-manager-panel">
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#ff0000]/5 rounded-full blur-2xl -z-10"></div>

      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <ShieldAlert className="text-[#ff0000] w-6 h-6" />
          <h3 className="text-2xl font-black tracking-tighter text-white uppercase font-sans">ADMIN CONTROL CHAMBER</h3>
        </div>
        <div className="flex items-center gap-1.5 bg-black px-3.5 py-1.5 rounded-none border border-white/10 text-xs text-zinc-400 font-mono font-bold">
          {isUnlocked ? (
            <>
              <Unlock size={12} className="text-green-500" />
              <span className="text-green-400 uppercase">[UNLOCKED]</span>
            </>
          ) : (
            <>
              <Lock size={12} className="text-[#ff0000] animate-pulse" />
              <span className="text-[#ff0000] uppercase">[SECURED]</span>
            </>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <motion.div
            key="lockscreen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4 max-w-sm mx-auto text-center py-6"
          >
            <p className="text-xs text-zinc-400 leading-relaxed font-mono uppercase">
              TO DISCLOSE THE SUBMISSIVE RECORDS, ENLISTMENT RATES AND LIMIT SPECIFICATIONS, DEPLOY THE PASSCODE IN THE INPUT BOX BELOW.
            </p>
            <p className="text-[10px] text-zinc-600 font-mono uppercase">
              (CREDENTIALS: "debbie44" OR "mistress")
            </p>
            <form onSubmit={handleUnlock} className="flex flex-col gap-3">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="INPUT ACCESS PASSCODE..."
                className="w-full bg-black border border-white/10 rounded-none py-3.5 px-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] text-xs font-mono text-center tracking-widest"
              />
              {errorMsg && (
                <p className="text-xs text-[#ff0000] font-mono font-bold uppercase">[{errorMsg}]</p>
              )}
              <button
                type="submit"
                className="py-4 bg-white text-black hover:bg-[#ff0000] hover:text-white font-mono font-black tracking-widest text-xs uppercase rounded-none transition-colors cursor-pointer"
              >
                ACCESS SECURED VAULT
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <p className="text-xs text-zinc-400 font-mono uppercase font-bold">
                [RECORD COUNT: {inquiries.length} REGISTERED INQUIRIES]
              </p>
              <button
                onClick={() => setIsUnlocked(false)}
                className="text-[10px] text-zinc-400 hover:text-white font-mono uppercase border border-white/10 px-3 py-1.5 rounded-none hover:bg-[#ff0000] hover:border-[#ff0000] hover:text-white transition-all cursor-pointer font-bold"
              >
                LOCK CHAMBER
              </button>
            </div>

            {inquiries.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-white/10 rounded-none bg-black">
                <Sparkles className="w-8 h-8 text-zinc-700 mx-auto mb-3" />
                <p className="text-sm text-zinc-400 font-mono uppercase font-bold">[THE SCROLL IS CURRENTLY EMPTY]</p>
                <p className="text-xs text-zinc-600 font-mono uppercase mt-1">NO INQUIRIES FILED TO LOCAL STORAGE CACHE.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[450px] overflow-y-auto pr-1">
                {inquiries.map((inq) => (
                  <div 
                    key={inq.id} 
                    className="p-5 bg-black border border-white/10 rounded-none space-y-4 relative overflow-hidden"
                  >
                    {/* Status badge */}
                    <div className="absolute top-5 right-5 flex items-center">
                      <span className={`px-2.5 py-1 text-[10px] font-mono tracking-widest uppercase font-bold border ${
                        inq.status === 'Approved' 
                          ? 'bg-green-950/20 border-green-800 text-green-400' 
                          : inq.status === 'Declined'
                          ? 'bg-red-950/20 border-[#ff0000] text-[#ff0000]'
                          : 'bg-yellow-950/20 border-yellow-800 text-yellow-400'
                      }`}>
                        [{inq.status}]
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-md font-black text-white font-sans uppercase tracking-tight">{inq.name}</h4>
                      <p className="text-xs text-[#ff0000] font-mono font-bold">{inq.email.toUpperCase()}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-zinc-400 bg-[#0a0a0a] p-4 rounded-none border border-white/10">
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase font-bold tracking-wider">[DURATION & RATE]</span>
                        <span className="text-white font-bold block mt-1">{inq.selectedDuration.toUpperCase()} (€{inq.basePrice})</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase font-bold tracking-wider">[CONTACT PROTOCOLS]</span>
                        <span className="text-zinc-300 block mt-1">
                          TELEGRAM: @{inq.telegram ? inq.telegram.toUpperCase() : 'N/A'}
                        </span>
                        {inq.zangi && (
                          <span className="text-zinc-300 block">
                            ZANGI CODE: {inq.zangi}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1 text-xs">
                      <span className="text-zinc-500 font-mono block text-[9px] uppercase font-bold tracking-wider">[HARD LIMITATIONS]</span>
                      <p className="text-[#ff0000] bg-red-950/10 border border-[#ff0000]/20 p-3 rounded-none text-xs font-mono">
                        {inq.hardLimits.toUpperCase()}
                      </p>
                    </div>

                    {inq.specialRequests && (
                      <div className="space-y-1 text-xs">
                        <span className="text-zinc-500 font-mono block text-[9px] uppercase font-bold tracking-wider">[SUBMISSIVE PERSPECTIVE & NOTES]</span>
                        <p className="text-zinc-300 bg-[#0a0a0a] border border-white/5 p-3 rounded-none text-xs font-mono leading-relaxed">
                          {inq.specialRequests.toUpperCase()}
                        </p>
                      </div>
                    )}

                    {inq.fetishes.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {inq.fetishes.map((f) => (
                          <span key={f} className="bg-zinc-950 border border-white/10 text-zinc-400 text-[10px] px-2.5 py-1 font-mono uppercase font-bold">
                            [{f.toUpperCase()}]
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/5 pt-4 mt-2">
                      <span className="text-[10px] text-zinc-500 font-mono uppercase">
                        RECORDED: {inq.submittedAt}
                      </span>
                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        {inq.status === 'Pending' && (
                          <>
                            <button
                              onClick={() => onUpdateStatus(inq.id, 'Approved')}
                              className="px-3 py-1.5 bg-green-950/20 hover:bg-green-800 hover:text-white text-green-400 border border-green-800 text-[10px] font-mono font-bold uppercase tracking-widest rounded-none transition-colors cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => onUpdateStatus(inq.id, 'Declined')}
                              className="px-3 py-1.5 bg-red-950/20 hover:bg-[#ff0000] hover:text-white text-[#ff0000] border border-[#ff0000] text-[10px] font-mono font-bold uppercase tracking-widest rounded-none transition-colors cursor-pointer"
                            >
                              Decline
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => onDeleteInquiry(inq.id)}
                          className="p-2 text-zinc-500 hover:text-[#ff0000] hover:bg-[#ff0000]/5 border border-transparent hover:border-[#ff0000]/20 transition-all rounded-none cursor-pointer"
                          title="Delete inquiry"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
