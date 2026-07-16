import { KinkCategory, SessionGalleryItem, ServicePrice, Testimonial } from './types';

export const SERVICE_PRICES: ServicePrice[] = [
  { duration: "1 Hour", price: 300, description: "Intense high-impact starter session or psychological degradation briefing." },
  { duration: "2 Hours", price: 550, description: "Complete conditioning loop including wax play, bondage, and sensory deprivation." },
  { duration: "3 Hours", price: 825, description: "Deeper physical submersion. Advanced dungeon toys, custom roleplays, and prolonged servitude." },
  { duration: "5 Hours", price: 1100, description: "Ultimate endurance challenge. Thorough degradation, sensory overload, and personalized submission training." },
  { duration: "A Night (Overnight)", price: 2500, description: "Absolute ownership. Twelve hours of continuous psychological and sensory control. Pre-screening required." }
];

export const KINK_CATEGORIES: KinkCategory[] = [
  {
    id: "bondage",
    title: "Bondage & Rope Play",
    description: "Expert shibari, leather straps, suspension, and complete physical immobilization.",
    intensity: "Medium",
    icon: "ShieldAlert"
  },
  {
    id: "femdom",
    title: "Financial Domination (Findom)",
    description: "Absolute control of your financial resources, cash tributes, and luxury drains.",
    intensity: "Soft",
    icon: "Coins"
  },
  {
    id: "sensory",
    title: "Sensory Deprivation & Play",
    description: "Blindfolds, gags, leather hoods, hot wax, and custom temperature play.",
    intensity: "Medium",
    icon: "EyeOff"
  },
  {
    id: "psychological",
    title: "Humiliation & Mind Games",
    description: "Verbal chastising, psychological demotion, sissy training, and absolute obedience loops.",
    intensity: "Hard",
    icon: "BrainCircuit"
  },
  {
    id: "worship",
    title: "Foot Worship & Trampling",
    description: "Devote yourself entirely to the heels, arch, and leather boots of Mistress Debbie.",
    intensity: "Soft",
    icon: "Flame"
  },
  {
    id: "impact",
    title: "Impact Play",
    description: "Cane, paddle, whip, and crops tailored perfectly to your pain thresholds.",
    intensity: "Hard",
    icon: "Zap"
  }
];

export const GALLERY_ITEMS: SessionGalleryItem[] = [
  {
    id: "gal-1",
    title: "The Iron Sanctuary",
    category: "Bondage & Rope Play",
    imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop",
    description: "A showcase of custom leather suspension rigs and pristine silver chain cuffs."
  },
  {
    id: "gal-2",
    title: "Tribute Rituals",
    category: "Financial Domination",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=600&auto=format&fit=crop",
    description: "Capturing the raw submission of wallets drained to elevate Debbie's standard."
  },
  {
    id: "gal-3",
    title: "The Velvet Hood",
    category: "Sensory Deprivation",
    imageUrl: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=600&auto=format&fit=crop",
    description: "Complete dark sensory loops framed with rich wax candles and deep crimson silk."
  },
  {
    id: "gal-4",
    title: "Gothic Obedience",
    category: "Humiliation & Mind Games",
    imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop",
    description: "A visual study of posture, gaze restriction, and absolute kneeling discipline."
  },
  {
    id: "gal-5",
    title: "The Velvet Boot",
    category: "Foot Worship",
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    description: "Custom thigh-high patent leather boots receiving their proper morning worship."
  },
  {
    id: "gal-6",
    title: "Mark of Crimson",
    category: "Impact Play",
    imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop",
    description: "Symmetrical patterns left on submissive skin with heavy premium leather paddles."
  }
];

export const RULES_OF_THE_DUNGEON = [
  "Consent is paramount: Mistress operates on a strict Safe Word system (Red/Yellow/Green).",
  "Respect the boundaries: Debbie's personal safety, privacy, and identity are non-negotiable.",
  "Financial tribute is required prior to any custom consultation or session finalization.",
  "Hygiene must be immaculate. Hard limits must be clearly and honestly submitted in advance.",
  "No touching of Mistress unless explicitly ordered to perform worship or massage tasks."
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    alias: "SUBMISSIVE_402",
    role: "Rope & Sensation Play",
    text: "THE ABSOLUTE PINNACLE OF PROFESSIONAL DOMINATION. MISTRESS DEBBIE'S EXECUTION OF SHIBARI IS ELEGANT AND METICULOUSLY CALIBRATED. EVERY BOUNDARY NEGOTIATED IN THE PRE-SCREENING PROTOCOL WAS RESPECTED WITH FLAWLESS DISCIPLINE.",
    date: "JUNE 2026",
    verified: true
  },
  {
    id: "test-2",
    alias: "SLAVE_J",
    role: "Psychological Obedience",
    text: "AN EXTRAORDINARY MIND-CONTROL EXPERIENCE. HER PSYCHOLOGICAL CALIBRATION IS INTENSE AND DEEPLY REWARDING. HER ATTENTION TO SECURED VERBAL CONTRACTS AND DETAILED LIMIT DISCUSSIONS SETS HER APART IN THE PROFESSIONAL COMMUNITY.",
    date: "MAY 2026",
    verified: true
  },
  {
    id: "test-3",
    alias: "TRIBUTE_SUB_X",
    role: "Financial Devotion",
    text: "HER FINANCIAL DOMINATION IS EXQUISITE. DEBBIE COMMANDS TOTAL RESPECT AND ABSOLUTE DEVOTION. DRAINING MY LIMITS TO SERVE HER STANDARDS AND TRIBUTES IS A SUBLIME PRIVILEGE INDEED.",
    date: "JULY 2026",
    verified: true
  },
  {
    id: "test-4",
    alias: "KESSLER_H",
    role: "Sensory Deprivation & Impact",
    text: "IMPECCABLE ATTENTION TO SAFETY. SHE IS AUTHORITATIVE AND UNYIELDING, BUT THE PRE-SESSION LIMIT PROTOCOL AND SSC PRINCIPLES GAVE ME ABSOLUTE PEACE OF MIND. HER POST-SESSION AFTERCARE IS COMPASSIONATE, GROUNDING, AND IMMENSELY PROFESSIONAL.",
    date: "APRIL 2026",
    verified: true
  }
];

