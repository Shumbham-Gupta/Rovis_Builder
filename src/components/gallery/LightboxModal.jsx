import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin, Tag } from 'lucide-react';

export default function LightboxModal({
  isOpen,
  onClose,
  items,
  currentIndex,
  onPrev,
  onNext
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !items || items.length === 0) return null;

  const currentItem = items[currentIndex] || items[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-40"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="relative z-50 max-w-5xl w-full max-h-[90vh] flex flex-col bg-[#0D121B] rounded-2xl overflow-hidden shadow-2xl border border-white/15"
        >
          {/* Top Bar */}
          <div className="px-6 py-4 flex items-center justify-between border-b border-white/10 bg-black/40">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-rovis-accent text-white text-[10px] font-bold uppercase tracking-widest">
                {currentItem.category || 'Gallery'}
              </span>
              <span className="text-xs text-gray-400">
                {currentIndex + 1} / {items.length}
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close Lightbox"
              className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Image Viewport */}
          <div className="relative flex-1 min-h-[300px] sm:min-h-[480px] flex items-center justify-center bg-black/60 overflow-hidden">
            <img
              src={currentItem.image || currentItem.url}
              alt={currentItem.title}
              className="max-h-[65vh] w-auto max-w-full object-contain mx-auto"
            />

            {/* Navigation Arrows */}
            {items.length > 1 && (
              <>
                <button
                  onClick={onPrev}
                  aria-label="Previous Image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-rovis-accent text-white transition-all backdrop-blur-sm border border-white/10 hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={onNext}
                  aria-label="Next Image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-rovis-accent text-white transition-all backdrop-blur-sm border border-white/10 hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Info Strip */}
          <div className="px-6 py-4 bg-[#0B0F17] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <h4 className="font-serif text-lg font-bold text-white">
                {currentItem.title}
              </h4>
              {currentItem.desc && (
                <p className="text-xs text-gray-400 mt-0.5">{currentItem.desc}</p>
              )}
            </div>

            {currentItem.location && (
              <div className="flex items-center gap-1.5 text-xs text-rovis-champagne flex-shrink-0">
                <MapPin className="w-3.5 h-3.5" />
                <span>{currentItem.location}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
