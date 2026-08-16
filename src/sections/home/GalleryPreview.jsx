import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Maximize2, ArrowRight, Sparkles, Image as ImageIcon } from 'lucide-react';
import { siteData } from '../../data/siteData';
import LightboxModal from '../../components/gallery/LightboxModal';
import { useLanguage } from '../../context/LanguageContext';

export default function GalleryPreview() {
  const { isHindi } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const previewItems = siteData.galleryItems.slice(0, 6);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : previewItems.length - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev < previewItems.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-rovis-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'स्थल छायाचित्र गैलरी' : 'Visual Showcase • Prayagraj'}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
              {isHindi ? 'परियोजना एवं भूखंड दृश्य' : 'DEVELOPMENT PORTFOLIO'}
            </h2>
            <p className="text-xs sm:text-sm text-rovis-muted mt-2 max-w-lg">
              {isHindi
                ? 'नैनी में हमारे सुनियोजित भूखंडों, 30 फीट चौड़ी सड़कों एवं प्राकृतिक वातावरण की वास्तविक छवियां।'
                : 'A curated visual preview of our surveyed plotted enclaves, wide access avenues, and surrounding community.'}
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-rovis-border text-rovis-text hover:text-rovis-accent hover:border-rovis-accent text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
          >
            <span>{isHindi ? 'सम्पूर्ण गैलरी देखें' : 'View Full Gallery'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 6-Item Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => handleOpenLightbox(index)}
              className="group relative rounded-3xl overflow-hidden bg-white border border-rovis-border shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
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
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={previewItems}
        currentIndex={lightboxIndex}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
