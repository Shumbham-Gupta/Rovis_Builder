import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Sparkles, Filter, Calendar } from 'lucide-react';
import { siteData } from '../data/siteData';
import LightboxModal from '../components/gallery/LightboxModal';
import { useModal } from '../context/ModalContext';

export default function GalleryPage() {
  const { openSiteVisit } = useModal();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = ['All', 'Plots', 'Infrastructure', 'Development', 'Lifestyle', 'Location'];

  const filteredItems = selectedCategory === 'All'
    ? siteData.galleryItems
    : siteData.galleryItems.filter((item) => item.category === selectedCategory);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      {/* Hero Header */}
      <section className="relative py-20 bg-rovis-deep text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop"
            alt="Rovis Gallery"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
              Editorial Gallery
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            VISUAL REPOSITORY & <br />
            <span className="gold-gradient-text italic font-normal">PLOT SHOWCASE.</span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-gray-300 font-light leading-relaxed">
            High-resolution photography showcasing our surveyed plots, avenue infrastructure, and residential community landscapes.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-rovis-accent text-white shadow-md'
                    : 'bg-white dark:bg-[#121721] text-rovis-muted hover:text-rovis-text dark:hover:text-white border border-rovis-border dark:border-gray-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => handleOpenLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md bg-[#121721] h-80 sm:h-96"
              data-cursor="OPEN"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/20">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-champagne block mb-1">
                  {item.category} • {item.location}
                </span>
                <h3 className="font-serif text-lg font-bold group-hover:text-rovis-champagne transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 mt-1 line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Site Visit Prompt Banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#111622] border border-rovis-border dark:border-gray-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-rovis-primary dark:text-white">
              Want to see these plots in person?
            </h3>
            <p className="text-sm text-rovis-muted mt-1">
              Join us for a free, guided on-ground inspection in Naini, Prayagraj.
            </p>
          </div>
          <button
            onClick={() => openSiteVisit()}
            className="px-8 py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md flex items-center gap-2 flex-shrink-0"
          >
            <Calendar className="w-4 h-4" /> Schedule Visit
          </button>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={filteredItems}
        currentIndex={lightboxIndex}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
