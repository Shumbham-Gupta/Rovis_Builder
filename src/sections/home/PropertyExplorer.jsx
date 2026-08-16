import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  MapPin,
  ArrowRight,
  Sparkles,
  RotateCcw,
  SlidersHorizontal,
  Home,
  CheckCircle2,
  Calendar,
  Grid
} from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

export default function PropertyExplorer() {
  const { openEnquiry, openSiteVisit } = useModal();
  const { isHindi } = useLanguage();
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedFacing, setSelectedFacing] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');

  const plotUnits = [
    {
      id: 1,
      title: '1,000 sq.ft. (111 Gaj) Compact Villa Plot',
      titleHi: '1,000 वर्ग फीट (111 गज़) कॉम्पैक्ट विला प्लॉट',
      sizeCategory: '1000',
      size: '1,000 sq.ft.',
      gaj: '111 Gaj',
      dimensions: "25' × 40'",
      facing: 'East (पूर्वाभिमुख)',
      location: 'Naini, Prayagraj',
      project: 'Rovis Royal City',
      status: 'Available',
      badge: 'Fast Selling',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 2,
      title: '1,200 sq.ft. (133 Gaj) Spacious Family Plot',
      titleHi: '1,200 वर्ग फीट (133 गज़) लोकप्रिय फैमिली प्लॉट',
      sizeCategory: '1200',
      size: '1,200 sq.ft.',
      gaj: '133 Gaj',
      dimensions: "30' × 40'",
      facing: 'North (उत्तराभिमुख)',
      location: 'Naini, Prayagraj',
      project: 'Rovis Royal City',
      status: 'Available',
      badge: 'Most Popular',
      image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 3,
      title: '1,500 sq.ft. (167 Gaj) Premium Boulevard Plot',
      titleHi: '1,500 वर्ग फीट (167 गज़) प्रीमियम बुलेवार्ड प्लॉट',
      sizeCategory: '1500',
      size: '1,500 sq.ft.',
      gaj: '167 Gaj',
      dimensions: "30' × 50'",
      facing: 'East (पूर्वाभिमुख)',
      location: 'Naini, Prayagraj',
      project: 'Rovis Royal City',
      status: 'Available',
      badge: 'Main 30ft Road',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 4,
      title: '2,000+ sq.ft. (222+ Gaj) Grand Corner Estate',
      titleHi: '2,000+ वर्ग फीट (222+ गज़) कॉर्नर एस्टेट प्लॉट',
      sizeCategory: '2000',
      size: '2,000+ sq.ft.',
      gaj: '222+ Gaj',
      dimensions: "40' × 50'+",
      facing: 'North-East (ईशान कोण)',
      location: 'Naini, Prayagraj',
      project: 'Rovis Royal City',
      status: 'Available',
      badge: 'Prime Corner',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
    },
  ];

  const filteredPlots = useMemo(() => {
    return plotUnits.filter((p) => {
      if (selectedLocation !== 'All' && !p.location.includes(selectedLocation)) return false;
      if (selectedFacing !== 'All' && !p.facing.includes(selectedFacing)) return false;
      if (selectedSize !== 'All' && p.sizeCategory !== selectedSize) return false;
      return true;
    });
  }, [selectedLocation, selectedFacing, selectedSize]);

  const resetFilters = () => {
    setSelectedLocation('All');
    setSelectedFacing('All');
    setSelectedSize('All');
  };

  return (
    <section className="py-20 lg:py-28 bg-white transition-colors border-y border-rovis-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <SlidersHorizontal className="w-4 h-4 text-rovis-accent" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'भूखंड खोजक • इंटरेक्टिव फिल्टर' : 'Smart Plot Discovery Tool'}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-rovis-primary tracking-tight">
            {isHindi ? 'अपनी पसंद का सही भूखंड चुनें' : 'FIND YOUR IDEAL PLOT IN NAINI'}
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {isHindi
              ? 'आकार (गज़/वर्ग फीट) एवं वास्तु दिशा (पूर्व/उत्तर) के अनुसार फिल्टर करें और तुरंत ऑन-ग्राउंड स्थिति जांचें:'
              : 'Filter residential land options based on size, Gaj area, and Vastu orientations to find the perfect foundation for your home.'}
          </p>
        </div>

        {/* Filter Control Bar */}
        <div className="bg-[#F8FAFC] p-4 sm:p-6 rounded-3xl border border-rovis-border mb-12 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rovis-primary mb-4">
            <Compass className="w-4 h-4 text-rovis-accent" />
            <span>{isHindi ? 'फिल्टर पैरामीटर्स' : 'Filter by Parameters'}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-rovis-muted uppercase tracking-wider mb-1.5">
                {isHindi ? 'स्थान / प्रोजेक्ट' : 'Location / Corridor'}
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rovis-border bg-white text-xs text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all shadow-xs"
              >
                <option value="All">{isHindi ? 'सभी स्थान (प्रयागराज)' : 'All Locations (Prayagraj)'}</option>
                <option value="Naini">Naini (Rovis Royal City)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-rovis-muted uppercase tracking-wider mb-1.5">
                {isHindi ? 'भूखंड का आकार (गज़ व वर्ग फीट)' : 'Plot Area (Gaj / Sq.Ft.)'}
              </label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rovis-border bg-white text-xs text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all shadow-xs"
              >
                <option value="All">{isHindi ? 'सभी साइज (All Sizes)' : 'All Sizes (1,000 - 2,000+ sq.ft.)'}</option>
                <option value="1000">1,000 sq.ft. (≈ 111 Gaj)</option>
                <option value="1200">1,200 sq.ft. (≈ 133 Gaj)</option>
                <option value="1500">1,500 sq.ft. (≈ 167 Gaj)</option>
                <option value="2000">2,000+ sq.ft. (≈ 222+ Gaj)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-rovis-muted uppercase tracking-wider mb-1.5">
                {isHindi ? 'वास्तु दिशा (Orientation)' : 'Vastu Orientation'}
              </label>
              <select
                value={selectedFacing}
                onChange={(e) => setSelectedFacing(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rovis-border bg-white text-xs text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all shadow-xs"
              >
                <option value="All">{isHindi ? 'सभी दिशाएं (All Orientations)' : 'All Orientations'}</option>
                <option value="East">East Facing (पूर्वाभिमुख)</option>
                <option value="North">North Facing (उत्तराभिमुख)</option>
                <option value="North-East">North-East (ईशान कोण)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPlots.map((plot) => (
            <motion.div
              key={plot.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl border border-rovis-border shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-gray-100">
                <img
                  src={plot.image}
                  alt={plot.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rovis-accent text-white text-[10px] font-bold uppercase tracking-wider shadow">
                  {plot.badge}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] text-rovis-champagne font-bold uppercase block">{plot.project}</span>
                  <span className="font-serif text-lg font-bold">{plot.size} ({plot.gaj})</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-base font-bold text-rovis-primary group-hover:text-rovis-accent transition-colors">
                    {isHindi ? plot.titleHi : plot.title}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-rovis-muted">
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span>{isHindi ? 'पैमाइश (Dimensions):' : 'Dimensions:'}</span>
                      <span className="font-mono font-bold text-rovis-primary">{plot.dimensions}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span>{isHindi ? 'वास्तु दिशा:' : 'Vastu Facing:'}</span>
                      <span className="font-bold text-rovis-accent">{plot.facing}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-rovis-border flex items-center gap-2">
                  <button
                    onClick={() => openEnquiry({ name: plot.title })}
                    className="flex-1 py-2 px-3 rounded-xl bg-rovis-accent hover:bg-rovis-accent-hover text-white text-[11px] font-bold uppercase tracking-wider transition-colors text-center shadow-xs cursor-pointer"
                  >
                    {isHindi ? 'पूछताछ करें' : 'Enquire'}
                  </button>
                  <button
                    onClick={() => openSiteVisit({ name: plot.title })}
                    className="flex-1 py-2 px-3 rounded-xl border border-rovis-border text-rovis-text hover:bg-gray-50 text-[11px] font-bold uppercase tracking-wider transition-colors text-center cursor-pointer"
                  >
                    {isHindi ? 'विजिट बुक' : 'Book Visit'}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
