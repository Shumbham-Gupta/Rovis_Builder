import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Sparkles, Filter, Calendar } from 'lucide-react';
import { siteData } from '../data/siteData';
import LightboxModal from '../components/gallery/LightboxModal';
import { useModal } from '../context/ModalContext';
import { useLanguage } from '../context/LanguageContext';

export default function GalleryPage() {
  const { openSiteVisit } = useModal();
  const { isHindi } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = [
    { id: 'All', label: isHindi ? 'सभी फोटो' : 'All' },
    { id: 'Plots', label: isHindi ? 'भूखंड एवं पैमाइश' : 'Plots' },
    { id: 'Infrastructure', label: isHindi ? 'सड़क एवं नाली' : 'Infrastructure' },
    { id: 'Development', label: isHindi ? 'विला परिकल्पना' : 'Development' },
    { id: 'Lifestyle', label: isHindi ? 'पर्यावरण व हरियाली' : 'Lifestyle' },
    { id: 'Location', label: isHindi ? 'लोकेशन' : 'Location' },
  ];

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
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg transition-colors">
      {/* Hero Header in Warm Luminous Light Luxury */}
      <section className="relative py-20 bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary overflow-hidden border-b border-[#E2D8C6]">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop"
            alt="Rovis Gallery"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-rovis-accent/30 shadow-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'प्रोजेक्ट गैलरी • प्रयागराज' : 'Editorial Gallery • Prayagraj'}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-rovis-primary leading-tight">
            {isHindi ? 'स्थल छायाचित्र एवं' : 'VISUAL REPOSITORY &'} <br />
            <span className="gold-gradient-text italic font-normal">
              {isHindi ? 'भूखंड गैलरी।' : 'PLOT SHOWCASE.'}
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-rovis-muted font-normal leading-relaxed">
            {isHindi
              ? 'नैनी एवं प्रयागराज में विकसित हमारे आवासीय भूखंडों, 30 फीट चौड़ी सड़कों एवं प्राकृतिक वातावरण के उच्च-रिज़ॉल्यूशन छायाचित्र।'
              : 'High-resolution photography showcasing our surveyed plots, avenue infrastructure, and residential community landscapes.'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-rovis-accent text-white shadow-md'
                  : 'bg-white text-rovis-text border border-rovis-border hover:border-rovis-accent'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => handleOpenLightbox(index)}
              className="group relative rounded-3xl overflow-hidden bg-white border border-rovis-border shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-4/3 overflow-hidden bg-gray-100 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-rovis-primary text-[10px] font-bold uppercase tracking-wider shadow">
                    {item.category}
                  </span>
                </div>

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] text-rovis-champagne font-medium block">
                    {item.location}
                  </span>
                  <h3 className="font-serif text-lg font-bold mt-0.5 group-hover:text-rovis-champagne transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Booking Trigger */}
        <div className="mt-16 text-center">
          <button
            onClick={() => openSiteVisit()}
            className="px-8 py-4 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>{isHindi ? 'व्यक्तिगत रूप से साइट देखें' : 'Experience The Ground In Person'}</span>
          </button>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={filteredItems}
        currentIndex={lightboxIndex}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
