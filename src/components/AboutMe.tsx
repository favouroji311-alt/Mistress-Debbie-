import { motion } from 'motion/react';
import { Quote, Shield, Award, Star, Compass, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export const AboutMe = () => {
  return (
    <div className="space-y-16" id="about-me-section">
      {/* Hero Header for About Section */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-mono tracking-widest text-[#ff0000] uppercase font-bold">[THE MISTRESS BIOGRAPHY]</span>
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter font-sans">PORTRAIT OF MISTRESS DEBBIE</h2>
        <p className="text-xs font-mono text-zinc-500 tracking-widest uppercase font-bold mt-1">
          [DECADE-LONG PROFESSIONAL SUPREMACY, METICULOUS CALIBRATION, AND ABSOLUTE DOMINANCE]
        </p>
      </div>

      {/* Main Bio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column - Large Image / Portrait Placeholder Style */}
        <div className="lg:col-span-5 relative overflow-hidden border border-white/10 bg-zinc-950 flex flex-col justify-between p-8 min-h-[400px]">
          <div className="absolute inset-0">
            <img 
              src="/src/assets/images/debbie_about_portrait_1784187230162.jpg" 
              alt="Mistress Debbie Portrait" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-75 filter brightness-90 contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          </div>
          
          <div className="relative z-10 self-start">
            <span className="px-3 py-1.5 bg-[#ff0000] text-black font-mono font-black text-[10px] uppercase tracking-widest">
              EST. 2014
            </span>
          </div>

          <div className="relative z-10 space-y-3">
            <h3 className="text-3xl font-black text-white uppercase font-sans tracking-tight">DEBBIE</h3>
            <p className="text-xs font-mono text-zinc-400 leading-relaxed uppercase">
              “TRUE DOMINATION IS NOT AN ACT OF COERCION; IT IS THE ARCHITECTURE OF POWER, CALIBRATED TO FREEDOM.”
            </p>
            <div className="flex gap-2 pt-2">
              <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-zinc-500 bg-black/60 border border-white/5 px-2.5 py-1 uppercase">
                <Award size={10} className="text-[#ff0000]" /> 12+ YEARS EXP
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-zinc-500 bg-black/60 border border-white/5 px-2.5 py-1 uppercase">
                <Shield size={10} className="text-[#ff0000]" /> SSC EXPERT
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Written Bio Sections */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            
            {/* Philosophical Approach */}
            <div className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none space-y-3">
              <div className="flex items-center gap-2">
                <Compass className="text-[#ff0000] w-4 h-4" />
                <h4 className="text-sm font-bold font-mono tracking-wider text-white uppercase">[PHILOSOPHICAL APPROACH]</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono uppercase">
                MISTRESS DEBBIE TREATS KINK NOT AS MERELY PHYSICAL STIMULATION, BUT AS A SOPHISTICATED ART OF MENTAL AND SENSORY RE-ALIGNMENT. HER METHOD FOCUSES ON METICULOUS VERBAL DEGRADATION, DETAILED PHYSICAL RESTRAINT (SHIBARI), AND DYNAMIC TRIBUTE SACRIFICES. BY SUBMITTING ENTIRELY TO HER AUTOCRACY, THE SUBMISSIVE GAINS A DEEP, CATHARTIC ESCAPE FROM THE OPPRESSIVE WEIGHT OF EVERYDAY LEADERSHIP AND RESPONSIBILITY.
              </p>
            </div>

            {/* Experience & Mastery */}
            <div className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none space-y-3">
              <div className="flex items-center gap-2">
                <Award className="text-[#ff0000] w-4 h-4" />
                <h4 className="text-sm font-bold font-mono tracking-wider text-white uppercase">[EXPERIENCE & MASTERY]</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono uppercase">
                WITH A REPUTATION BUILT OVER A DECADE WITHIN EUROPEAN SANCTUARIES, DEBBIE HAS MASTERED SECURE PHYSICAL SUSPENSION, ADVANCED DUNGEON TECHNOLOGY, AND PSYCHOLOGICAL CALIBRATION. HER EXPERIENCE SPANS INTENSE PAIN TITRATION, ABSOLUTE TEMPERATURE PLAY, AND SUBSTANTIAL FINANCIAL DOMINATION CONTRACTS, MAKING HER ONE OF THE MOST SOUGHT-AFTER AND HIGHLY ACCREDITED PRACTITIONERS.
              </p>
            </div>

            {/* What to Expect */}
            <div className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="text-[#ff0000] w-4 h-4" />
                <h4 className="text-sm font-bold font-mono tracking-wider text-white uppercase">[WHAT YOU WILL ENCOUNTER]</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono uppercase">
                UPON STEPPING INTO HER SANCTUARY, EXPECT A METICULOUSLY PRE-DETERMINED AND UNCOMPROMISING PARADIGM. THE SESSION IS TAILORED SPECIFICALLY TO YOUR DECLARED SENSORY THRESHOLDS AND LIMITS. EXPECT AN ALLURING YET COMMANDING PRESENCE, UNYIELDING ENFORCEMENT OF DUNGEON CODES, AND A COMPASSIONATE, DEEPLY REASSURING AFTERCARE PROCESS TO SAFELY REINTEGRATE YOUR MIND AND BODY.
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Testimonials Section */}
      <div className="space-y-8 pt-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-[#ff0000] uppercase font-bold">[SUBMISSIVE RECORD LOGS]</span>
          <h3 className="text-3xl font-black text-white uppercase font-sans tracking-tighter">CLIENT TESTIMONIALS</h3>
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest font-bold">
            [VERIFIED ACCOUNTABILITY LOGS DECLARED BY HER CHOSEN SERVANTS]
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((test) => (
            <div 
              key={test.id}
              className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none flex flex-col justify-between space-y-6 relative overflow-hidden"
            >
              {/* Corner quote icon */}
              <div className="absolute top-4 right-4 text-zinc-900 pointer-events-none">
                <Quote size={40} className="stroke-[1.5]" />
              </div>

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-black text-[#ff0000] tracking-wider">
                      {test.alias}
                    </span>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase font-bold">
                      [{test.role}]
                    </span>
                  </div>
                  {test.verified && (
                    <span className="flex items-center gap-1 text-[9px] font-mono font-bold text-green-400 bg-green-950/20 border border-green-800 px-2 py-0.5 uppercase">
                      <CheckCircle2 size={10} /> VERIFIED SUB
                    </span>
                  )}
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-mono uppercase">
                  “{test.text}”
                </p>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-zinc-600 relative z-10 border-t border-white/5 pt-4">
                <span>AUTHENTICATION DATE: {test.date}</span>
                <span className="text-zinc-500 font-bold">[RECORD ACTIVE]</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
