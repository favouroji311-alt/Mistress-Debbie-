import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  X, 
  ZoomIn, 
  Heart, 
  Calendar,
  AlertOctagon,
  Sparkles
} from 'lucide-react';
import { SessionGalleryItem } from '../types';

interface GalleryGridProps {
  items: SessionGalleryItem[];
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({ items }) => {
  const [selectedItem, setSelectedItem] = useState<SessionGalleryItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(items.map(i => i.category)))];

  const filteredItems = selectedCategory === 'All' 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-8" id="gallery-grid-wrapper">
      {/* Categories Filter */}
      <div className="flex flex-wrap gap-2 justify-center" id="category-filter-list">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2.5 text-xs font-mono tracking-widest uppercase transition-all duration-250 cursor-pointer ${
              selectedCategory === category
                ? 'bg-[#ff0000] border-2 border-[#ff0000] text-white font-black'
                : 'bg-transparent border border-white/10 text-zinc-400 hover:text-white hover:border-[#ff0000]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div 
        layout 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer bg-[#0a0a0a] border border-white/10 rounded-none overflow-hidden hover:bg-[#111] hover:border-[#ff0000]/60 transition-all duration-300 relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 group-hover:brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-80"></div>
                
                {/* Overlay details */}
                <div className="absolute top-4 left-4 bg-black/90 border border-white/15 px-3 py-1 text-[9px] font-mono tracking-widest text-white uppercase font-bold">
                  [{idx < 9 ? `0${idx + 1}` : idx + 1}] {item.category}
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-[#ff0000] border border-black p-3 rounded-none text-white shadow-xl">
                    <ZoomIn size={18} />
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <div className="text-xs text-[#ff0000] font-mono font-bold tracking-wider">[{idx < 9 ? `0${idx + 1}` : idx + 1}] THE ARCHIVE</div>
                <h4 className="text-xl font-black text-white tracking-tighter uppercase group-hover:text-[#ff0000] transition-colors font-sans">{item.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-mono">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full bg-[#0a0a0a] border border-white/10 rounded-none overflow-hidden shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 bg-black/80 hover:bg-[#ff0000] border border-white/10 hover:border-[#ff0000] text-zinc-400 hover:text-white p-2.5 rounded-none transition-all"
              >
                <X size={18} />
              </button>

              {/* Image Side */}
              <div className="md:w-3/5 relative aspect-[4/3] md:aspect-auto md:min-h-[450px]">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent md:hidden"></div>
              </div>

              {/* Content Side */}
              <div className="p-8 md:w-2/5 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#ff0000] uppercase font-bold">
                      [THE ARCHIVE] • {selectedItem.category}
                    </span>
                    <h3 className="text-3xl font-sans font-black text-white tracking-tighter uppercase mt-2">{selectedItem.title}</h3>
                  </div>
                  
                  <p className="text-xs font-mono text-zinc-300 leading-relaxed">
                    {selectedItem.description}
                  </p>

                  <div className="border-t border-white/10 pt-5 space-y-3">
                    <div className="flex items-start gap-2.5 text-xs text-zinc-400 font-mono">
                      <Calendar size={14} className="text-[#ff0000] mt-0.5 shrink-0" />
                      <span>THEMED SANCTUARY LAYOUTS ARE ARCHITECTED UNIQUELY FOR EACH AUDIENCE.</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-zinc-400 font-mono">
                      <AlertOctagon size={14} className="text-[#ff0000] mt-0.5 shrink-0" />
                      <span>ZERO FILMING. HIGH DISCIPLINE STANDARDS SECURED.</span>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      const bookingSection = document.getElementById('booking-section');
                      if (bookingSection) {
                        bookingSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="w-full py-4 bg-white text-black hover:bg-[#ff0000] hover:text-white font-mono font-black uppercase tracking-widest text-xs rounded-none transition-all cursor-pointer"
                  >
                    REQUEST ARCHIVE THEME
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
