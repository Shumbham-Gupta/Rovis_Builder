import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Maximize2,
  MapPin,
  Sparkles,
  Info,
  ChevronLeft,
  ChevronRight,
  Sun,
  Eye,
  RotateCw
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

const hotspots = [
  {
    id: 1,
    x: 20, // percentage position
    y: 55,
    title: '30ft Main Avenue Entrance',
    titleHi: '30 फीट मुख्य प्रवेश द्वार',
    desc: 'Grand entrance gate with wide two-way blacktop road and planned security post.',
    descHi: 'दोतरफा सुगम आवागमन हेतु 30 फीट चौड़ी पक्की डामर सड़क एवं सुरक्षा द्वार।',
    tag: 'Entrance'
  },
  {
    id: 2,
    x: 42,
    y: 40,
    title: 'Sector A: East-Facing Villa Plots',
    titleHi: 'सेक्टर ए: पूर्वाभिमुख विला प्लॉट',
    desc: 'Auspicious East-facing demarcated plots (111 - 167 Gaj) receiving prime morning sun.',
    descHi: 'प्रातःकालीन सूर्य की किरणों से परिपूर्ण 111 से 167 गज़ के वास्तु-सम्मत आवासीय प्लॉट।',
    tag: '111-167 Gaj'
  },
  {
    id: 3,
    x: 65,
    y: 60,
    title: 'Sector B: North-Facing Grand Plots',
    titleHi: 'सेक्टर बी: उत्तराभिमुख भव्य भूखंड',
    desc: 'Spacious 133 – 222+ Gaj plots along internal 25ft sector roads for independent homes.',
    descHi: '25 फीट आंतरिक सड़क पर स्वतंत्र मकान निर्माण हेतु 133 से 222+ गज़ के प्लॉट।',
    tag: '133-222+ Gaj'
  },
  {
    id: 4,
    x: 82,
    y: 35,
    title: 'Green Buffer Zone & Park',
    titleHi: 'ग्रीन बफर जोन एवं पार्क',
    desc: 'Open landscaped breathing space and tree-lined walkway ensuring clean environment.',
    descHi: 'स्वच्छ वायु और शांतिपूर्ण वातावरण हेतु विकसित खुला ग्रीन एरिया व वॉकिंग ट्रैक।',
    tag: 'Eco Buffer'
  }
];

export default function VirtualTour360() {
  const { openEnquiry, openSiteVisit } = useModal();
  const { isHindi } = useLanguage();
  const [selectedHotspot, setSelectedHotspot] = useState(hotspots[1]);
  const [panOffset, setPanOffset] = useState(0);

  const handlePanLeft = () => {
    setPanOffset((prev) => Math.min(prev + 15, 30));
  };

  const handlePanRight = () => {
    setPanOffset((prev) => Math.max(prev - 15, -30));
  };

  return (
    <section className="py-20 bg-rovis-bg dark:bg-[#070D14] transition-colors border-y border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <RotateCw className="w-4 h-4 text-rovis-accent animate-spin-slow" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? '360° वर्चुअल साइट विजुअलाइज़र' : '360° Interactive Virtual Site Tour'}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
            {isHindi ? 'रोविस रॉयल सिटी 360° परिदृश्य' : 'ROVIS ROYAL CITY VIRTUAL TOUR'}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {isHindi
              ? 'इंटरएक्टिव पैनोरमा में घूमें और विभिन्न सेक्टरों, 30 फीट सड़कों तथा ग्रीन बफर के हॉटस्पॉट पर क्लिक करके विस्तार से देखें:'
              : 'Pan across our actual plotted development vista and click on marked landmark pins to inspect plot sectors and road access:'}
          </p>
        </div>

        {/* 360 Panorama Stage Container */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-rovis-border dark:border-gray-800 shadow-2xl bg-black min-h-[460px] sm:min-h-[520px]">
          {/* Panoramic Image with transform panOffset */}
          <div
            className="absolute inset-0 w-[140%] -left-[20%] transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${panOffset}%)` }}
          >
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2400&auto=format&fit=crop"
              alt="Rovis Royal City 360 Panorama"
              className="w-full h-full object-cover object-center filter contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

            {/* Hotspot Pins */}
            {hotspots.map((hs) => {
              const isSelected = selectedHotspot?.id === hs.id;
              return (
                <div
                  key={hs.id}
                  style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <button
                    onClick={() => setSelectedHotspot(hs)}
                    className="relative flex items-center justify-center group cursor-pointer"
                  >
                    <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-amber-400 opacity-75" />
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-xl transition-all ${
                      isSelected ? 'bg-rovis-accent scale-125 ring-4 ring-white' : 'bg-black/70 border-2 border-amber-400 hover:scale-110'
                    }`}>
                      <MapPin className="w-4 h-4" />
                    </div>

                    <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/85 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase backdrop-blur-md opacity-90 border border-white/20">
                      {isHindi ? hs.titleHi : hs.title}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Top Bar Indicators */}
          <div className="absolute top-5 left-5 right-5 z-30 flex items-center justify-between pointer-events-none">
            <div className="bg-black/70 backdrop-blur-md text-white px-4 py-2 rounded-full border border-white/20 text-xs font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{isHindi ? 'लाइव ऑन-साइट पैनोरमा' : 'Interactive On-Site Panorama'}</span>
            </div>

            <div className="bg-black/70 backdrop-blur-md text-rovis-champagne px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-mono">
              Naini • Sector A & B
            </div>
          </div>

          {/* Bottom Pan Controls */}
          <div className="absolute bottom-5 left-5 z-30 flex items-center gap-2">
            <button
              onClick={handlePanLeft}
              aria-label="Pan Left"
              className="p-3 rounded-full bg-black/70 hover:bg-rovis-accent text-white backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-[11px] text-gray-300 bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 hidden sm:inline">
              {isHindi ? 'पैनोरमा घुमाने के लिए तीर दबाएं' : 'Click arrows to pan view'}
            </span>
            <button
              onClick={handlePanRight}
              aria-label="Pan Right"
              className="p-3 rounded-full bg-black/70 hover:bg-rovis-accent text-white backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Right Floating Active Hotspot Card */}
          <div className="absolute bottom-5 right-5 z-30 max-w-xs sm:max-w-sm w-full">
            <AnimatePresence mode="wait">
              {selectedHotspot && (
                <motion.div
                  key={selectedHotspot.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="bg-[#0C121D]/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-rovis-accent/40 text-white shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-rovis-accent/20 text-rovis-champagne text-[10px] font-bold uppercase tracking-wider border border-rovis-accent/30">
                      {selectedHotspot.tag}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">Hotspot 0{selectedHotspot.id}</span>
                  </div>

                  <h4 className="font-serif text-base sm:text-lg font-bold text-white">
                    {isHindi ? selectedHotspot.titleHi : selectedHotspot.title}
                  </h4>

                  <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                    {isHindi ? selectedHotspot.descHi : selectedHotspot.desc}
                  </p>

                  <div className="mt-3 pt-3 border-t border-white/15 flex items-center gap-2">
                    <button
                      onClick={() => openEnquiry({ name: `Virtual Tour Inquiry: ${selectedHotspot.title}` })}
                      className="flex-1 py-2 px-3 rounded-lg bg-rovis-accent hover:bg-rovis-accent-hover text-white text-[11px] font-bold uppercase tracking-wider transition-colors text-center"
                    >
                      {isHindi ? 'पूछताछ करें' : 'Enquire'}
                    </button>
                    <button
                      onClick={() => openSiteVisit({ name: `Site Visit: ${selectedHotspot.title}` })}
                      className="flex-1 py-2 px-3 rounded-lg border border-white/20 hover:bg-white/10 text-white text-[11px] font-semibold uppercase tracking-wider transition-colors text-center"
                    >
                      {isHindi ? 'स्थल विजिट' : 'Book Visit'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
