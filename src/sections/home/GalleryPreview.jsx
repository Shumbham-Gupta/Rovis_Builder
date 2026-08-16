import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Maximize2, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { siteData } from '../../data/siteData';
import LightboxModal from '../../components/gallery/LightboxModal';

export default function GalleryPreview() {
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
    <section className="py-20 lg:py-28 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                Visual Showcase
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
              PROJECT & PLOT GALLERY
            </h2>
            <p className="text-sm text-rovis-muted mt-2">
              Explore photography of our residential layouts, open landscapes, and infrastructure blueprints.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rovis-accent hover:text-rovis-primary dark:hover:text-white transition-colors group"
          >
            <span>View Full Gallery ({siteData.galleryItems.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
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

        {/* Masonry / Dynamic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.slice(0, 8).map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => handleOpenLightbox(idx)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-md bg-[#121721] ${
                idx % 5 === 0 ? 'sm:col-span-2 sm:row-span-2 min-h-[340px] sm:min-h-[440px]' : 'min-h-[220px]'
              }`}
              data-cursor="OPEN"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Hover Lightbox Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/20">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Bottom Details */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-champagne mb-1 block">
                  {item.category} • {item.location}
                </span>
                <h4 className="font-serif text-base sm:text-lg font-bold leading-tight group-hover:text-rovis-champagne transition-colors">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={filteredItems}
        currentIndex={lightboxIndex}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
