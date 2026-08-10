import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  DollarSign, 
  Bell, 
  Key, 
  Edit3, 
  Save, 
  CheckCircle2, 
  Lock, 
  Sparkles,
  ExternalLink,
  MessageSquare,
  RefreshCw,
  Eye
} from 'lucide-react';
import { GALLERY_ITEMS, SERVICE_PRICES, RULES_OF_THE_DUNGEON } from '../data';
import { SessionGalleryItem, ServicePrice } from '../types';

export const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'gallery' | 'rates' | 'rules' | 'announcements'>('gallery');
  
  // Local state for editable items
  const [galleryList, setGalleryList] = useState<SessionGalleryItem[]>(GALLERY_ITEMS);
  const [ratesList, setRatesList] = useState<ServicePrice[]>(SERVICE_PRICES);
  const [rulesList, setRulesList] = useState<string[]>(RULES_OF_THE_DUNGEON);
  const [announcement, setAnnouncement] = useState<string>(
    "NEW AUTUMN SESSIONS NOW OPEN. PRE-SCREENING MANDATORY FOR OVERNIGHT BOOKINGS."
  );
  
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  // New gallery item form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Bondage & Rope Play');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [showAddGallery, setShowAddGallery] = useState(false);

  // New rate item form state
  const [newDuration, setNewDuration] = useState('');
  const [newPrice, setNewPrice] = useState<number>(350);
  const [newRateDesc, setNewRateDesc] = useState('');
  const [showAddRate, setShowAddRate] = useState(false);

  // New Rule state
  const [newRule, setNewRule] = useState('');

  const triggerNotice = (msg: string) => {
    setSuccessNotice(msg);
    setTimeout(() => setSuccessNotice(null), 3500);
  };

  const handleAddGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newImageUrl) return;

    const newItem: SessionGalleryItem = {
      id: `gal-admin-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      imageUrl: newImageUrl,
      description: newDesc || 'Private chamber archival visual.'
    };

    setGalleryList([newItem, ...galleryList]);
    setNewTitle('');
    setNewImageUrl('');
    setNewDesc('');
    setShowAddGallery(false);
    triggerNotice("CHAMBER GALLERY ITEM PUBLISHED TO PORTAL");
  };

  const handleDeleteGalleryItem = (id: string) => {
    setGalleryList(galleryList.filter(item => item.id !== id));
    triggerNotice("GALLERY ITEM DELETED FROM ARCHIVE");
  };

  const handleAddRate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDuration || !newPrice) return;

    const newRate: ServicePrice = {
      duration: newDuration,
      price: Number(newPrice),
      description: newRateDesc || 'Custom servitude rate tier.'
    };

    setRatesList([...ratesList, newRate]);
    setNewDuration('');
    setNewPrice(350);
    setNewRateDesc('');
    setShowAddRate(false);
    triggerNotice("NEW TRIBUTE RATE TIER CONSTRUCTED");
  };

  const handleDeleteRate = (duration: string) => {
    setRatesList(ratesList.filter(r => r.duration !== duration));
    triggerNotice("RATE TIER DELETED");
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRule.trim()) return;

    setRulesList([...rulesList, newRule.trim()]);
    setNewRule('');
    triggerNotice("DUNGEON RULE UPDATED AND PUBLISHED");
  };

  const handleDeleteRule = (index: number) => {
    setRulesList(rulesList.filter((_, idx) => idx !== index));
    triggerNotice("RULE REMOVED FROM SAFELINK");
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Top Sovereign Admin Banner */}
      <div className="bg-black border border-[#ff0000] p-6 md:p-8 relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-[#ff0000]/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#ff0000] font-mono text-xs font-bold uppercase tracking-widest">
              <ShieldCheck size={18} />
              <span>[MISTRESS BELLA SOVEREIGN CONTROL PANEL]</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white font-sans uppercase tracking-tight">
              ADMINISTRATION & CHAMBER CONTROL
            </h2>
            <p className="text-xs text-zinc-400 font-mono uppercase">
              LOGGED IN AS SOVEREIGN ADMIN: <strong className="text-white">dominitrixbella@gmail.com</strong>
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="px-3 py-1.5 bg-[#ff0000]/20 border border-[#ff0000] text-[#ff0000] font-mono text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles size={12} /> ACTIVE SESSION
            </span>
          </div>
        </div>
      </div>

      {/* Global Notice */}
      <AnimatePresence>
        {successNotice && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-emerald-950/80 border border-emerald-500 text-emerald-300 font-mono text-xs uppercase flex items-center gap-2"
          >
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span>[{successNotice}]</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Navigation */}
      <div className="flex flex-wrap border-b border-white/10 font-mono text-xs bg-zinc-950">
        <button
          onClick={() => setActiveTab('gallery')}
          className={`px-6 py-4 font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer ${
            activeTab === 'gallery'
              ? 'bg-[#ff0000] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ImageIcon size={14} /> Gallery Management ({galleryList.length})
        </button>
        <button
          onClick={() => setActiveTab('rates')}
          className={`px-6 py-4 font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer ${
            activeTab === 'rates'
              ? 'bg-[#ff0000] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <DollarSign size={14} /> Rates & Tiers ({ratesList.length})
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`px-6 py-4 font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer ${
            activeTab === 'rules'
              ? 'bg-[#ff0000] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ShieldCheck size={14} /> Dungeon Rules ({rulesList.length})
        </button>
        <button
          onClick={() => setActiveTab('announcements')}
          className={`px-6 py-4 font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer ${
            activeTab === 'announcements'
              ? 'bg-[#ff0000] text-white'
              : 'text-zinc-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Bell size={14} /> Direct Announcements
        </button>
      </div>

      {/* Tab 1: Gallery Management */}
      {activeTab === 'gallery' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-black p-4 border border-white/10">
            <div>
              <h3 className="text-sm font-bold font-mono text-white uppercase">[RESTRICTED GALLERY CATALOG]</h3>
              <p className="text-[11px] font-mono text-zinc-500 uppercase">THESE VISUALS ARE SHOWN TO AUTHENTICATED VISITORS ONLY.</p>
            </div>
            <button
              onClick={() => setShowAddGallery(!showAddGallery)}
              className="px-4 py-2.5 bg-[#ff0000] hover:bg-white hover:text-black text-white font-mono text-xs uppercase font-bold tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Plus size={14} /> {showAddGallery ? 'CANCEL' : 'ADD GALLERY IMAGE'}
            </button>
          </div>

          {/* Add Gallery Item Form */}
          <AnimatePresence>
            {showAddGallery && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddGalleryItem}
                className="bg-zinc-950 border border-white/10 p-6 space-y-4 font-mono text-xs"
              >
                <div className="text-[#ff0000] font-bold uppercase tracking-widest text-[11px] mb-2">
                  [NEW CHAMBER VISUAL ARCHIVE]
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[10px] tracking-wider mb-1">IMAGE TITLE *</label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Crimson Leather Cage"
                      className="w-full bg-black border border-white/10 p-3 text-white focus:outline-none focus:border-[#ff0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase text-[10px] tracking-wider mb-1">CATEGORY *</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-black border border-white/10 p-3 text-white focus:outline-none focus:border-[#ff0000]"
                    >
                      <option value="Bondage & Rope Play">Bondage & Rope Play</option>
                      <option value="Financial Domination">Financial Domination</option>
                      <option value="Sensory Deprivation">Sensory Deprivation</option>
                      <option value="Humiliation & Mind Games">Humiliation & Mind Games</option>
                      <option value="Foot Worship">Foot Worship</option>
                      <option value="Impact Play">Impact Play</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] tracking-wider mb-1">IMAGE URL (HTTPS) *</label>
                  <input
                    type="url"
                    required
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-black border border-white/10 p-3 text-white focus:outline-none focus:border-[#ff0000]"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] tracking-wider mb-1">DESCRIPTION</label>
                  <textarea
                    rows={2}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Provide details about the equipment or environment..."
                    className="w-full bg-black border border-white/10 p-3 text-white focus:outline-none focus:border-[#ff0000]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-white text-black hover:bg-[#ff0000] hover:text-white font-bold uppercase tracking-widest text-xs transition-colors cursor-pointer"
                >
                  SAVE & PUBLISH TO GALLERY
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Existing Gallery Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryList.map((item) => (
              <div key={item.id} className="bg-black border border-white/10 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-zinc-900">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2 left-2 bg-black/80 text-[#ff0000] border border-[#ff0000]/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    <h4 className="text-sm font-bold text-white uppercase font-sans tracking-tight">{item.title}</h4>
                    <p className="text-xs text-zinc-400 font-mono uppercase line-clamp-2">{item.description}</p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    onClick={() => handleDeleteGalleryItem(item.id)}
                    className="w-full py-2 bg-zinc-900 hover:bg-[#ff0000] text-zinc-400 hover:text-white border border-white/10 font-mono text-[10px] uppercase font-bold tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 size={12} /> DELETE FROM GALLERY
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Service Rates */}
      {activeTab === 'rates' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-black p-4 border border-white/10">
            <div>
              <h3 className="text-sm font-bold font-mono text-white uppercase">[SERVICE TRIBUTE PRICING]</h3>
              <p className="text-[11px] font-mono text-zinc-500 uppercase">MANAGE DURATION RATES & SESSION EXPECTATIONS.</p>
            </div>
            <button
              onClick={() => setShowAddRate(!showAddRate)}
              className="px-4 py-2.5 bg-[#ff0000] hover:bg-white hover:text-black text-white font-mono text-xs uppercase font-bold tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Plus size={14} /> {showAddRate ? 'CANCEL' : 'ADD NEW TIER'}
            </button>
          </div>

          {/* Add Rate Form */}
          <AnimatePresence>
            {showAddRate && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddRate}
                className="bg-zinc-950 border border-white/10 p-6 space-y-4 font-mono text-xs"
              >
                <div className="text-[#ff0000] font-bold uppercase tracking-widest text-[11px] mb-2">
                  [CREATE RATE TIER]
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[10px] tracking-wider mb-1">DURATION NAME *</label>
                    <input
                      type="text"
                      required
                      value={newDuration}
                      onChange={(e) => setNewDuration(e.target.value)}
                      placeholder="e.g. 4 Hours / Half-Day"
                      className="w-full bg-black border border-white/10 p-3 text-white focus:outline-none focus:border-[#ff0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase text-[10px] tracking-wider mb-1">PRICE (€) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value))}
                      className="w-full bg-black border border-white/10 p-3 text-white focus:outline-none focus:border-[#ff0000]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] tracking-wider mb-1">TIER DESCRIPTION</label>
                  <textarea
                    rows={2}
                    value={newRateDesc}
                    onChange={(e) => setNewRateDesc(e.target.value)}
                    placeholder="Describe what is included in this session tier..."
                    className="w-full bg-black border border-white/10 p-3 text-white focus:outline-none focus:border-[#ff0000]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-white text-black hover:bg-[#ff0000] hover:text-white font-bold uppercase tracking-widest text-xs transition-colors cursor-pointer"
                >
                  SAVE & PUBLISH TIER
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="space-y-3">
            {ratesList.map((rate) => (
              <div key={rate.duration} className="bg-black border border-white/10 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-white font-bold text-sm uppercase">{rate.duration}</span>
                    <span className="text-[#ff0000] font-black text-sm">€{rate.price}</span>
                  </div>
                  <p className="text-xs text-zinc-400 uppercase">{rate.description}</p>
                </div>
                <button
                  onClick={() => handleDeleteRate(rate.duration)}
                  className="px-3 py-2 bg-zinc-900 hover:bg-[#ff0000] text-zinc-400 hover:text-white border border-white/10 text-[10px] uppercase font-bold tracking-widest transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Trash2 size={12} /> REMOVE
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Dungeon Rules */}
      {activeTab === 'rules' && (
        <div className="space-y-6">
          <div className="bg-black p-4 border border-white/10 space-y-4 font-mono">
            <div>
              <h3 className="text-sm font-bold text-white uppercase">[DUNGEON SAFETY & PROTOCOL RULES]</h3>
              <p className="text-[11px] text-zinc-500 uppercase">ADD OR REMOVE NON-NEGOTIABLE SAFETY PROTOCOLS.</p>
            </div>

            <form onSubmit={handleAddRule} className="flex gap-2">
              <input
                type="text"
                required
                value={newRule}
                onChange={(e) => setNewRule(e.target.value)}
                placeholder="Type new dungeon protocol..."
                className="flex-1 bg-zinc-950 border border-white/10 p-3 text-white text-xs focus:outline-none focus:border-[#ff0000]"
              />
              <button
                type="submit"
                className="px-5 bg-[#ff0000] hover:bg-white hover:text-black text-white font-bold uppercase text-xs tracking-wider transition-colors cursor-pointer"
              >
                ADD RULE
              </button>
            </form>
          </div>

          <div className="space-y-2 font-mono">
            {rulesList.map((rule, idx) => (
              <div key={idx} className="bg-black border border-white/10 p-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 text-xs text-zinc-300">
                  <span className="text-[#ff0000] font-bold">[{idx + 1}]</span>
                  <span className="uppercase">{rule}</span>
                </div>
                <button
                  onClick={() => handleDeleteRule(idx)}
                  className="p-2 text-zinc-500 hover:text-[#ff0000] transition-colors cursor-pointer shrink-0"
                  title="Remove Rule"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Direct Announcements */}
      {activeTab === 'announcements' && (
        <div className="bg-black border border-white/10 p-6 space-y-6 font-mono">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white uppercase">[SOVEREIGN ANNOUNCEMENT BANNER]</h3>
            <p className="text-xs text-zinc-400 uppercase">UPDATE PUBLIC BULLETIN ACCESSIBLE TO APPLICANTS AND VISITORS.</p>
          </div>

          <div className="space-y-3">
            <label className="block text-zinc-400 text-[10px] uppercase tracking-wider">CURRENT ANNOUNCEMENT TEXT</label>
            <textarea
              rows={3}
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              className="w-full bg-zinc-950 border border-white/10 p-4 text-white text-xs focus:outline-none focus:border-[#ff0000]"
            />
            <button
              onClick={() => triggerNotice("ANNOUNCEMENT BULLETIN UPDATED")}
              className="px-6 py-3 bg-[#ff0000] hover:bg-white hover:text-black text-white text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
            >
              BROADCAST BULLETIN
            </button>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest">[PREVIEW ANNOUNCEMENT]</span>
            <div className="p-4 bg-[#ff0000]/10 border border-[#ff0000] text-[#ff0000] text-xs font-bold uppercase flex items-center gap-2">
              <Bell size={14} className="shrink-0" />
              <span>{announcement}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
