import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Sparkles, 
  ExternalLink, 
  Lock, 
  Flame, 
  HelpCircle, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  Coins, 
  Mail, 
  Send,
  Plus,
  Compass,
  AlertTriangle,
  Menu,
  X,
  PhoneCall,
  LockKeyhole
} from 'lucide-react';

import { SERVICE_PRICES, KINK_CATEGORIES, GALLERY_ITEMS, RULES_OF_THE_DUNGEON } from './data';
import { BookingInquiry } from './types';
import { GalleryGrid } from './components/GalleryGrid';
import { BookingForm } from './components/BookingForm';
import { BookingManager } from './components/BookingManager';
import { AboutMe } from './components/AboutMe';
import { SafetyConsent } from './components/SafetyConsent';

// Try to load hero image dynamically if it exists, otherwise fall back to premium styling
const HERO_BG = "/src/assets/images/dominatrix_hero_1784185622281.jpg";

export default function App() {
  const [inquiries, setInquiries] = useState<BookingInquiry[]>([]);
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'safety' | 'gallery' | 'rates' | 'rules' | 'admin'>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAgeVerification, setShowAgeVerification] = useState(true);

  // Load inquiries from localStorage if available
  useEffect(() => {
    const saved = localStorage.getItem('debbie_inquiries');
    if (saved) {
      try {
        setInquiries(JSON.parse(saved));
      } catch (e) {
        console.error("Error reading from localstorage", e);
      }
    }
  }, []);

  const handleAddInquiry = (newInq: BookingInquiry) => {
    const updated = [newInq, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('debbie_inquiries', JSON.stringify(updated));
  };

  const handleUpdateStatus = (id: string, status: 'Approved' | 'Declined') => {
    const updated = inquiries.map(inq => 
      inq.id === id ? { ...inq, status } : inq
    );
    setInquiries(updated);
    localStorage.setItem('debbie_inquiries', JSON.stringify(updated));
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(inq => inq.id !== id);
    setInquiries(updated);
    localStorage.setItem('debbie_inquiries', JSON.stringify(updated));
  };

  const handleAgeVerify = (verified: boolean) => {
    if (verified) {
      setShowAgeVerification(false);
    } else {
      window.location.href = "https://www.google.com";
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans relative selection:bg-[#ff0000] selection:text-white">
      
      {/* Age Verification Overlay */}
      <AnimatePresence>
        {showAgeVerification && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/98 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-md w-full bg-[#0a0a0a] border border-white/10 p-8 rounded-none text-center space-y-6 shadow-none relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ff0000]"></div>
              
              <div className="flex justify-center">
                <div className="p-4 bg-[#ff0000]/10 border border-[#ff0000]/30 rounded-none text-[#ff0000] animate-pulse">
                  <LockKeyhole size={44} />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl font-black text-white tracking-tighter uppercase font-sans">ADULT CHAMBER</h2>
                <p className="text-xs font-mono text-[#ff0000] tracking-widest uppercase font-bold">[MISTRESS DEBBIE PORTFOLIO]</p>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed font-mono text-left bg-black border border-white/5 p-4 rounded-none">
                THIS DIGITAL CHAMBER HOSTS PREMIUM KINK PORTFOLIO DISPLAYS, THEMED DUNGEONS, AND ADULT SERVICE CONFIGURATIONS. YOU MUST BE AT LEAST 18 YEARS OF AGE OR THE LEGAL AGE OF YOUR JURISDICTION TO INSPECT THIS SCROLL.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-4">
                <button
                  onClick={() => handleAgeVerify(true)}
                  className="py-4 bg-[#ff0000] hover:bg-white hover:text-black text-white text-xs font-mono font-black tracking-widest uppercase rounded-none transition-colors cursor-pointer border border-[#ff0000]"
                >
                  I AM 18 OR OLDER
                </button>
                <button
                  onClick={() => handleAgeVerify(false)}
                  className="py-4 bg-zinc-900 hover:bg-[#ff0000] hover:text-white hover:border-[#ff0000] text-zinc-400 text-xs font-mono font-black tracking-widest uppercase rounded-none transition-colors cursor-pointer border border-white/10"
                >
                  EXIT SANCTUARY
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid Pattern Background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_80%,transparent_100%)] pointer-events-none -z-10"></div>

      {/* Decorative Glow elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#ff0000]/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-[800px] right-10 w-80 h-80 bg-[#ff0000]/2 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Header / Navigation */}
      <header className="sticky top-0 z-40 bg-black/95 border-b border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="px-4 py-2.5 bg-[#ff0000] text-black font-black font-mono tracking-tighter text-xl rounded-none leading-none select-none">
              D
            </span>
            <div>
              <h1 className="text-xl font-black text-white tracking-tighter uppercase leading-none font-sans">MISTRESS DEBBIE</h1>
              <p className="text-[9px] font-mono text-[#ff0000] tracking-[0.2em] uppercase mt-1 font-bold">[PROFESSIONAL DOMINATRIX]</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center bg-black border border-white/10 p-1 rounded-none">
            {[
              { id: 'home', label: 'SANCTUARY' },
              { id: 'about', label: 'ABOUT DEBBIE' },
              { id: 'safety', label: 'SAFETY & CONSENT' },
              { id: 'gallery', label: 'THEMED SESSIONS' },
              { id: 'rates', label: 'RATES & SERVICES' },
              { id: 'rules', label: 'DUNGEON RULES' },
              { id: 'admin', label: 'ADMIN LOGS' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-none text-[11px] font-mono tracking-widest uppercase transition-all duration-150 cursor-pointer font-bold ${
                  activeTab === tab.id
                    ? 'bg-white text-black border border-white'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Booking Button */}
          <div className="hidden lg:flex">
            <button
              onClick={() => {
                const formSection = document.getElementById('booking-section');
                if (formSection) {
                  formSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-6 py-3 bg-[#ff0000] hover:bg-white hover:text-black text-white font-mono font-black uppercase tracking-widest text-xs rounded-none transition-colors border border-[#ff0000] cursor-pointer"
            >
              Book Servitude
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-white/10 bg-black/98 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2">
                {[
                  { id: 'home', label: 'SANCTUARY' },
                  { id: 'about', label: 'ABOUT DEBBIE' },
                  { id: 'safety', label: 'SAFETY & CONSENT' },
                  { id: 'gallery', label: 'THEMED SESSIONS' },
                  { id: 'rates', label: 'RATES & SERVICES' },
                  { id: 'rules', label: 'DUNGEON RULES' },
                  { id: 'admin', label: 'ADMIN LOGS' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id as any);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-none text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer font-bold ${
                      activeTab === tab.id
                        ? 'bg-[#ff0000] text-white border border-[#ff0000]'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    const formSection = document.getElementById('booking-section');
                    if (formSection) {
                      formSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full text-center py-4 bg-[#ff0000] hover:bg-white hover:text-black text-white text-xs font-mono font-black tracking-widest uppercase rounded-none border border-[#ff0000] cursor-pointer"
                >
                  Book Servitude
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Areas */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full space-y-16">
        
        {/* Dynamic content rendering based on selected Tab */}
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-16"
            >
              {/* Hero Banner with Custom Background */}
              <div className="relative rounded-none overflow-hidden border border-white/10 bg-black shadow-none">
                <div className="absolute inset-0">
                  <img
                    src={HERO_BG}
                    alt="Debbie Dungeon Hero"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-30 filter brightness-50 contrast-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent"></div>
                </div>
 
                <div className="relative z-10 px-6 py-16 md:p-20 max-w-4xl space-y-6">
                  <div className="inline-flex items-center gap-1.5 bg-[#ff0000]/10 border border-[#ff0000]/30 rounded-none px-3.5 py-1.5 text-xs font-mono text-[#ff0000] tracking-widest uppercase font-bold">
                    <Shield size={12} /> EXQUISITE MENTAL & PHYSICAL CONTROL
                  </div>
 
                  <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.85] uppercase font-sans">
                    BOW TO YOUR <span className="text-[#ff0000]">MISTRESS</span>.
                  </h2>
 
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-mono uppercase">
                    WELCOME TO THE PRIVATE DIGITAL DOMAIN OF DOMINATRIX DEBBIE. ELEVATING CLASSIC BDSM PROTOCOLS THROUGH BESPOKE CONDITIONING, HIGH-IMPACT CALIBRATION, AND PROFOUND FINANCIAL SUBMISSION LOOPS. SELECT YOUR SERVITUDE OPTIONS AND APPLY BELOW.
                  </p>
 
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => setActiveTab('gallery')}
                      className="px-6 py-4 bg-[#ff0000] hover:bg-white hover:text-black text-white font-mono font-black uppercase tracking-widest text-xs rounded-none transition-all border border-[#ff0000] cursor-pointer"
                    >
                      INSPECT CHAMBERS
                    </button>
                    <button
                      onClick={() => {
                        const formSection = document.getElementById('booking-section');
                        if (formSection) {
                          formSection.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="px-6 py-4 bg-transparent hover:bg-white hover:text-black text-white font-mono font-black uppercase tracking-widest text-xs rounded-none border border-white/20 transition-all cursor-pointer"
                    >
                      ENLIST / REGISTER
                    </button>
                  </div>
                </div>
              </div>
 
              {/* Direct Info Section - Kink categories teaser */}
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase font-sans">CURATED KINK & DOMINATION</h3>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest font-bold mt-1">[MISTRESS DEBBIE'S SPECIALIZED DISCIPLINES]</p>
                </div>
 
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {KINK_CATEGORIES.slice(0, 3).map((k) => (
                    <div key={k.id} className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none space-y-4 hover:border-[#ff0000]/60 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold">[CATEGORY]</span>
                        <span className={`px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-widest rounded-none border font-bold ${
                          k.intensity === 'Hard' 
                            ? 'bg-red-950/20 border-[#ff0000] text-[#ff0000]' 
                            : 'bg-zinc-950 border-white/10 text-zinc-400'
                        }`}>
                          {k.intensity} Play
                        </span>
                      </div>
                      <h4 className="text-xl font-black font-sans text-white tracking-tighter uppercase">{k.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed font-mono uppercase">{k.description}</p>
                    </div>
                  ))}
                </div>
 
                <div className="text-center pt-2">
                  <button
                    onClick={() => setActiveTab('rates')}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ff0000] hover:text-white transition-colors uppercase tracking-widest cursor-pointer font-bold"
                  >
                    VIEW ALL SERVICE DISCIPLINES <ChevronRight size={14} />
                  </button>
                </div>
              </div>
 
              {/* Contact Channels Card */}
              <div className="p-6 md:p-8 bg-black border border-white/10 rounded-none relative overflow-hidden" id="direct-contact-channel">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff0000]/5 rounded-full blur-2xl pointer-events-none -z-10"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#ff0000] uppercase font-bold">[DIRECT SECURE CHANNELS]</span>
                    <h3 className="text-2xl font-black text-white tracking-tighter font-sans uppercase">ENCRYPTED COMMUNICATION PROTOCOLS</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-mono max-w-2xl uppercase">
                      MISTRESS ACCEPTS DIRECT INQUIRIES VIA SECURED CHANNELS. USE THESE ONLY FOR TRIBUTE SUBMISSIONS OR HIGH-PRIORITY INQUIRIES. ALL BASIC BOOKING REQUESTS MUST GO THROUGH THE APPLICATION FORM BELOW FIRST.
                    </p>
                  </div>
 
                  <div className="grid grid-cols-2 gap-3 min-w-[280px]">
                    <div className="p-4 bg-[#0a0a0a] border border-white/5 rounded-none space-y-1">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold">[TELEGRAM]</span>
                      <a href="https://t.me/dominitrixdebbie" target="_blank" rel="noreferrer" className="text-xs text-[#ff0000] font-mono hover:underline hover:text-white block truncate uppercase font-bold">
                        @dominitrixdebbie
                      </a>
                    </div>
                    <div className="p-4 bg-[#0a0a0a] border border-white/5 rounded-none space-y-1">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold">[ZANGI ENCRYPTED]</span>
                      <span className="text-xs text-white font-mono block font-bold">
                        5567253964
                      </span>
                    </div>
                    <div className="p-4 bg-[#0a0a0a] border border-white/5 rounded-none space-y-1 col-span-2">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold">[MISTRESS EMAIL]</span>
                      <a href="mailto:dominitrixdebbie@gmail.com" className="text-xs text-[#ff0000] font-mono hover:underline hover:text-white block truncate uppercase font-bold">
                        dominitrixdebbie@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <AboutMe />
            </motion.div>
          )}

          {activeTab === 'safety' && (
            <motion.div
              key="safety-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <SafetyConsent />
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              key="gallery-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              <div className="text-center max-w-xl mx-auto space-y-2">
                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase font-sans">CHAMBERS & RITUALS</h2>
                <p className="text-xs font-mono text-zinc-500 tracking-widest uppercase font-bold mt-1">
                  [A VISUAL REGISTER OF THE SETUPS, ENVIRONMENTS, AND BONDAGE CUSTOM CONFIGURATIONS]
                </p>
              </div>

              <GalleryGrid items={GALLERY_ITEMS} />
            </motion.div>
          )}

          {activeTab === 'rates' && (
            <motion.div
              key="rates-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-12"
            >
              <div className="text-center max-w-xl mx-auto space-y-2">
                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase font-sans">RATES OF TRIBUTE</h2>
                <p className="text-xs font-mono text-zinc-500 tracking-widest uppercase font-bold mt-1">
                  [FINE PHYSICAL CALIBRATING AND SENSORY SERVITUDE SESSIONS CONFIGURED TO YOUR PROTOCOL]
                </p>
              </div>

              {/* Session Pricing structure */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICE_PRICES.map((s, idx) => (
                  <div 
                    key={s.duration} 
                    className="p-6 bg-[#0a0a0a] border border-white/10 rounded-none relative overflow-hidden flex flex-col justify-between hover:border-[#ff0000] hover:bg-[#111111] transition-all group"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold">[TRIBUTE PROTOCOL]</span>
                        {idx === 0 && (
                          <span className="bg-red-955/20 border border-[#ff0000] text-[#ff0000] px-2.5 py-0.5 rounded-none text-[9px] font-mono uppercase tracking-widest font-bold">
                            Briefing
                          </span>
                        )}
                        {idx === 4 && (
                          <span className="bg-yellow-950/20 border border-yellow-800 text-yellow-400 px-2.5 py-0.5 rounded-none text-[9px] font-mono uppercase tracking-widest font-bold">
                            Full Ownership
                          </span>
                        )}
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-xl font-black font-sans text-white tracking-tighter uppercase group-hover:text-[#ff0000] transition-colors">
                          {s.duration}
                        </h4>
                        <div className="flex items-baseline gap-1 pt-1">
                          <span className="text-4xl font-mono font-black text-white">€{s.price}</span>
                          <span className="text-xs text-zinc-500 font-mono uppercase font-bold">/ Tribute</span>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-400 leading-relaxed font-mono border-t border-white/10 pt-4 uppercase">
                        {s.description}
                      </p>
                    </div>

                    <div className="pt-8">
                      <button
                        onClick={() => {
                          const formSection = document.getElementById('booking-section');
                          if (formSection) {
                            formSection.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="w-full py-4 bg-zinc-900 hover:bg-[#ff0000] text-zinc-300 hover:text-white border border-white/10 hover:border-[#ff0000] font-mono text-xs font-black uppercase tracking-widest rounded-none transition-all cursor-pointer"
                      >
                        Enlist for {s.duration}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Extended Kink descriptions details */}
              <div className="p-6 md:p-8 bg-black border border-white/10 rounded-none space-y-6">
                <h3 className="text-2xl font-black text-white tracking-tighter uppercase font-sans border-b border-white/10 pb-4">DETAILED DOMINATION CATEGORIES</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {KINK_CATEGORIES.map((category) => (
                    <div key={category.id} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#ff0000]"></div>
                        <h4 className="text-md font-black text-white font-sans uppercase tracking-tight">{category.title}</h4>
                        <span className="text-[9px] font-mono font-bold text-zinc-500 bg-[#0a0a0a] border border-white/5 px-2 py-0.5 rounded-none uppercase">
                          [{category.intensity.toUpperCase()} PLAY]
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed pl-4 font-mono uppercase">
                        {category.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'rules' && (
            <motion.div
              key="rules-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8 max-w-3xl mx-auto"
            >
              <div className="text-center space-y-2">
                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase font-sans">DUNGEON RULES & SAFETY PROTOCOLS</h2>
                <p className="text-xs font-mono text-zinc-500 tracking-widest uppercase font-bold mt-1">
                  [BEFORE APPROACHING MISTRESS DEBBIE, THE SUBMISSIVE MUST ACKNOWLEDGE AND ACCEPT THE CORE RULES]
                </p>
              </div>

              <div className="p-6 md:p-8 bg-[#0a0a0a] border border-white/10 rounded-none space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff0000]/5 rounded-full blur-2xl pointer-events-none -z-10"></div>
                
                <div className="flex justify-center">
                  <div className="p-4 bg-[#ff0000]/10 border border-[#ff0000]/30 rounded-none text-[#ff0000]">
                    <Shield size={32} />
                  </div>
                </div>

                <div className="space-y-4">
                  {RULES_OF_THE_DUNGEON.map((rule, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-black border border-white/5 rounded-none">
                      <span className="text-xs font-mono text-[#ff0000] bg-[#ff0000]/10 border border-[#ff0000]/30 w-8 h-8 rounded-none flex items-center justify-center shrink-0 font-black">
                        [{idx + 1}]
                      </span>
                      <p className="text-xs text-zinc-300 leading-relaxed font-mono uppercase">
                        {rule}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-[#ff0000]/5 border border-[#ff0000]/20 rounded-none flex items-start gap-3 text-xs leading-relaxed text-zinc-300 font-mono">
                  <AlertTriangle className="shrink-0 text-[#ff0000] mt-0.5" size={16} />
                  <div>
                    <strong className="block text-[#ff0000] font-black uppercase mb-1">[SAFETY PROTOCOL & BOUNDARIES]</strong>
                    MISTRESS DEBBIE RUNS A COMPLETELY SAFE, PROFESSIONAL SANCTUARY ENVIRONMENT. ZERO-TOLERANCE POLICY FOR ILLEGAL SOLICITATION OR BOUNDARY INFRINGEMENT. SAFE WORDS AND PROTOCOLS ARE DESIGNED TO BE ESTABLISHED PRIOR TO SESSION START.
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'admin' && (
            <motion.div
              key="admin-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-2xl mx-auto"
            >
              <BookingManager 
                inquiries={inquiries}
                onUpdateStatus={handleUpdateStatus}
                onDeleteInquiry={handleDeleteInquiry}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Persistent Booking Intake Form Section */}
        <section className="border-t border-white/10 pt-16 space-y-8 scroll-mt-24" id="booking-section">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-[#ff0000] uppercase font-bold">[ENLISTMENT DECK]</span>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter font-sans">SUBMISSION SCROLL APPLICATION</h2>
            <p className="text-xs font-mono text-zinc-500 tracking-widest uppercase font-bold">
              DECLARE YOUR CHOSEN DURATION, LIST LIMITS CLEARLY, AND SUBMIT YOUR APPLICATION SCROLL FOR EVALUATION.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <BookingForm onAddInquiry={handleAddInquiry} />
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12 mt-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex justify-center items-center gap-2">
            <span className="text-xs font-mono text-[#ff0000] font-black tracking-widest uppercase font-mono">MISTRESS DEBBIE SANCTUARY © 2026</span>
          </div>
          <p className="text-[10px] font-mono text-zinc-600 max-w-2xl mx-auto leading-relaxed uppercase tracking-wider">
            CURATED CUSTOM DOMINATION, BONDAGE PLAY, AND SENSORY TRAINING LOOPS. STRICTLY PROFESSIONAL. PRE-SCREENING AND FINANCIAL TRIBUTE RULES APPLY.
          </p>
        </div>
      </footer>

    </div>
  );
}
