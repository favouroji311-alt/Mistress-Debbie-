import { motion } from 'motion/react';
import { Shield, CheckCircle2, AlertTriangle, Heart, RefreshCw, Compass, Users } from 'lucide-react';

export const SafetyConsent = () => {
  return (
    <div className="space-y-16" id="safety-consent-page">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-mono tracking-widest text-[#ff0000] uppercase font-bold">[THE SANCTUARY FOUNDATION]</span>
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter font-sans">SAFETY, CONSENT & AFTERCARE</h2>
        <p className="text-xs font-mono text-zinc-500 tracking-widest uppercase font-bold mt-1">
          [THE UNBENDING SACRED LAWS OF SAFE, SANE, AND CONSENSUAL POWER DYNAMICS]
        </p>
      </div>

      {/* SSC Philosophy Manifesto */}
      <div className="p-6 md:p-8 bg-[#0a0a0a] border border-white/10 rounded-none relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#ff0000]/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="max-w-4xl space-y-4">
          <div className="flex items-center gap-3">
            <Shield className="text-[#ff0000] w-6 h-6 shrink-0" />
            <h3 className="text-xl md:text-2xl font-black text-white uppercase font-sans tracking-tight">THE SSC & RACK CHARTER</h3>
          </div>
          <p className="text-xs text-zinc-400 font-mono leading-relaxed uppercase">
            MISTRESS DEBBIE OPERATES STRICTLY UNDER THE STANDARDS OF SAFE, SANE, AND CONSENSUAL (SSC) AND RISK-AWARE CONSENSUAL KINK (RACK). UNDER NO CIRCUMSTANCES IS REAL HARASSMENT, NON-CONSENSUAL VIOLENCE, OR BOUNDARY VIOLATION TOLERATED inside this sanctuary. True dominance requires absolute trust. By surrendering your autonomy, you are placing your physical and mental well-being into expert hands, demanding the highest degree of professional ethics and responsibility.
          </p>
        </div>
      </div>

      {/* Three Pillars: Negotiation, Safe Words, Aftercare */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Pillar 1: Negotiation & Boundaries */}
        <div className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-none border border-[#ff0000] text-[#ff0000] font-black text-xs font-mono flex items-center justify-center">
                [01]
              </span>
              <h3 className="text-lg font-black text-white uppercase font-sans tracking-tight">LIMIT NEGOTIATION</h3>
            </div>
            
            <p className="text-xs text-zinc-400 font-mono leading-relaxed uppercase">
              PRIOR TO ANY SESSION, A RIGOROUS PRE-SCREENING AND LIMIT REVIEW PROTOCOL IS LAUNCHED. WE DISSECT SENSORY TOLERANCES IN THREE CHANNELS:
            </p>

            <ul className="space-y-3 font-mono text-[11px] text-zinc-400 uppercase">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={12} className="text-[#ff0000] shrink-0 mt-0.5" />
                <span><strong className="text-white">HARD LIMITS:</strong> ABSOLUTELY FORBIDDEN PROTOCOLS, TRIGGERS, PHOBIAS, OR PHYSICAL RESTRICTIONS THAT WILL NEVER BE TOUCHED.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={12} className="text-[#ff0000] shrink-0 mt-0.5" />
                <span><strong className="text-white">SOFT LIMITS:</strong> ZONES OF CAUTION AND POTENTIAL Gradual EXPLORATION, ONLY ENGAGED UNDER ACTIVE, STEP-BY-STEP CONSENT.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={12} className="text-[#ff0000] shrink-0 mt-0.5" />
                <span><strong className="text-white">MEDICAL DECLARATIONS:</strong> MANDATORY DISCLOSURES OF PRIOR INJURIES, CARDIOVASCULAR HISTORY, AND SKIN SENSITIVITIES.</span>
              </li>
            </ul>
          </div>
          
          <div className="border-t border-white/5 pt-4 text-[10px] text-zinc-600 font-mono uppercase">
            [PRE-SESSION REVIEW MANDATORY]
          </div>
        </div>

        {/* Pillar 2: Safe Word System */}
        <div className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-none border border-[#ff0000] text-[#ff0000] font-black text-xs font-mono flex items-center justify-center">
                [02]
              </span>
              <h3 className="text-lg font-black text-white uppercase font-sans tracking-tight">THE TRAFFIC LIGHT SYSTEM</h3>
            </div>
            
            <p className="text-xs text-zinc-400 font-mono leading-relaxed uppercase">
              THE ACTIVE SANCTUARY SYSTEM IMPLEMENTS A RIGID TRAFFIC LIGHT CODE DESIGNED TO COMMUNICATE THRESHOLDS IN REAL TIME:
            </p>

            <ul className="space-y-3 font-mono text-[11px] text-zinc-400 uppercase">
              <li className="flex items-start gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-red-600 shrink-0 mt-0.5"></span>
                <span><strong className="text-white">RED [HALT]:</strong> IMMEDIATE CESSATION OF ALL ACTION. ROPES ARE RELEASED, BLINDFOLDS ARE REMOVED, COGNITIVE RESET COMMENCES.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-yellow-500 shrink-0 mt-0.5"></span>
                <span><strong className="text-white">YELLOW [MODERATE]:</strong> PAUSE ACTIVE INCREASES IN INTENSITY. CHECK-IN PROTOCOL LAUNCHED TO REDIRECTION.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-green-500 shrink-0 mt-0.5"></span>
                <span><strong className="text-white">GREEN [PROCEED]:</strong> FULL SURRENDER AND COMFORT WITHIN THE BOUNDARY ENVELOPE. PROCEED WITH RIGOR.</span>
              </li>
            </ul>

            <p className="text-[10px] text-zinc-500 font-mono leading-relaxed uppercase bg-black border border-white/5 p-2">
              NON-VERBAL RIGS: FOR GAGGED CONSTRAINTS, A HEAVY BALL-DROP TRIGGER OR MULTIPLE HAND SQUEEZES ACT AS AN UNCONDITIONAL RED LIGHT.
            </p>
          </div>
          
          <div className="border-t border-white/5 pt-4 text-[10px] text-zinc-600 font-mono uppercase">
            [ZERO COMPROMISE ON SIGNALS]
          </div>
        </div>

        {/* Pillar 3: Aftercare Protocols */}
        <div className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-none border border-[#ff0000] text-[#ff0000] font-black text-xs font-mono flex items-center justify-center">
                [03]
              </span>
              <h3 className="text-lg font-black text-white uppercase font-sans tracking-tight">IMPECCABLE AFTERCARE</h3>
            </div>
            
            <p className="text-xs text-zinc-400 font-mono leading-relaxed uppercase">
              SESSIONS DO NOT TERMINATE AT THE SOUND OF RELEASE. AFTERCARE IS THE MOST VITAL PHASE OF POWER EXCHANGE, RETURNING YOU SAFELY TO REALITY:
            </p>

            <ul className="space-y-3 font-mono text-[11px] text-zinc-400 uppercase">
              <li className="flex items-start gap-2">
                <Heart size={12} className="text-[#ff0000] shrink-0 mt-0.5" />
                <span><strong className="text-white">PHYSICAL RESTORATION:</strong> METICULOUS UNTYING, THERMAL WRAPS, REHYDRATION (WATER/ELECTROLYTES), AND SUGAR LEVEL RECOVERY.</span>
              </li>
              <li className="flex items-start gap-2">
                <RefreshCw size={12} className="text-[#ff0000] shrink-0 mt-0.5" />
                <span><strong className="text-white">COGNITIVE GROUNDING:</strong> REASSURING VERBAL DE-BRIEFING, RE-ESTABLISHING DUAL LOGIC, AND INTENTIONAL DE-COMPRESSION TALK.</span>
              </li>
              <li className="flex items-start gap-2">
                <Users size={12} className="text-[#ff0000] shrink-0 mt-0.5" />
                <span><strong className="text-white">24-HOUR CHECK-IN:</strong> FOLLOW-UP COMMUNICATION TO OBSERVE DELAYED MENTAL DRIFT OR MUSCLE FATIGUE, MAINTAINING TOTAL SYSTEM CARE.</span>
              </li>
            </ul>
          </div>
          
          <div className="border-t border-white/5 pt-4 text-[10px] text-zinc-600 font-mono uppercase">
            [FULL MENTAL RE-INTEGRATION]
          </div>
        </div>

      </div>

      {/* Safety & Hygiene Policy */}
      <div className="p-6 md:p-8 bg-[#0a0a0a] border border-white/10 rounded-none">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="p-3 bg-red-950/20 border border-[#ff0000]/40 text-[#ff0000] shrink-0">
            <AlertTriangle size={24} />
          </div>
          <div className="space-y-2">
            <h4 className="text-md font-black text-white uppercase font-sans tracking-tight">HYGIENE & PRO-LEVEL STANDARDS</h4>
            <p className="text-xs text-zinc-400 font-mono leading-relaxed uppercase">
              MISTRESS DEBBIE HOLDS AN UNCOMPROMISING STANDARD OF SANITARY HYGIENE. ALL ROPES AND CUFFS ARE THOROUGHLY STERILIZED, AND CERTAIN IMPLEMENTS ARE SINGLE-USE ONLY. THE SUBMISSIVE MUST ARRIVE IN METICULOUS PHYSICAL CLEANLINESS. ANY VIOLATION OF REASONABLE HYGIENE OR BREACH OF THE INITIAL DECLARED HEALTH PROFILE WILL TERMINATE THE SESSIONS IMMEDIATELY, WITH THE PRE-PAID TRIBUTE RETAINED WITHOUT REFUND.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
