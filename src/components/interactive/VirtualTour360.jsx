import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Eye,
  Layers,
  Sparkles,
  MapPin,
  Calendar,
  Maximize2,
  CheckCircle2,
  RotateCw,
  Sun
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

const viewpointsEn = [
  {
    id: 'entrance',
    title: '30ft Main Entrance Gate',
    subtitle: 'Arterial Road Frontage & Security Checkpoint',
    desc: 'Grand 30ft asphalt entrance boulevard connecting directly to Naini arterial corridor with ample clearance for two-way transit.',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1600&auto=format&fit=crop',
    hotspots: [
      { x: '25%', y: '45%', label: '30ft Main Avenue Road', info: 'Asphalt blacktop with underground drainage alignment.' },
      { x: '70%', y: '35%', label: 'Gated Security Booth', info: 'Planned 24/7 boom-barrier entrance kiosk.' },
    ]
  },
  {
    id: 'sector-a',
    title: 'Sector A • East Facing 111 - 167 Gaj Plots',
    subtitle: 'Golden Morning Sun & Vastu Orientation',
    desc: 'Prime residential row facing East towards the morning sun, pre-demarcated with surveyor cornerstones and individual plot numbering.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop',
    hotspots: [
      { x: '35%', y: '55%', label: 'Plot #102 Demarcation Stone', info: '30ft × 40ft (133 Gaj) surveyor-verified concrete pillar.' },
      { x: '75%', y: '50%', label: 'Plot #105 Corner Option', info: '167 Gaj North-East Ishan cone plot.' },
    ]
  },
  {
    id: 'sector-b',
    title: 'Sector B • 25ft Internal Road & Park Facing',
    subtitle: 'Serene Residential Enclave with Green Buffer',
    desc: 'Tranquil internal avenue offering 133 to 222+ Gaj plots situated opposite the dedicated tree plantation buffer belt.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    hotspots: [
      { x: '45%', y: '60%', label: '25ft Internal Sector Road', info: 'Quiet residential street with solar street lighting conduits.' },
      { x: '80%', y: '40%', label: 'Green Buffer Plantation', info: 'Native avenue trees for shade, fresh air, and birdsong.' },
    ]
  }
];

const viewpointsHi = [
  {
    id: 'entrance',
    title: '30 फीट चौड़ा मुख्य प्रवेश द्वार',
    subtitle: 'मुख्य सड़क से सीधा संपर्क एवं सुरक्षा चेकपॉइंट',
    desc: 'नैनी के मुख्य संपर्क मार्ग से जुड़ी 30 फीट चौड़ी पक्की डामर सड़क, जहां दोतरफा वाहनों का आवागमन अत्यंत सुगम है।',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1600&auto=format&fit=crop',
    hotspots: [
      { x: '25%', y: '45%', label: '30 फीट मुख्य डामर सड़क', info: 'अंडरग्राउंड जल निकासी के साथ चौड़ा बुलेवार्ड।' },
      { x: '70%', y: '35%', label: 'गेटेड सुरक्षा द्वार', info: '24/7 सुरक्षा कर्मी एवं बूम बैरियर योजना।' },
    ]
  },
  {
    id: 'sector-a',
    title: 'सेक्टर ए • पूर्वाभिमुख 111 - 167 गज़ भूखंड',
    subtitle: 'प्रातःकालीन सूर्योदय एवं उत्तम वास्तु दिशा',
    desc: 'सूर्योदय की किरणों से आलोकित पूर्वाभिमुख भूखंड, जहां पक्के कंक्रीट पिलर द्वारा पैमाइश पूर्ण कर ली गई है।',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop',
    hotspots: [
      { x: '35%', y: '55%', label: 'प्लॉट #102 पैमाइश पिलर', info: '30ft × 40ft (133 गज़) पक्का सीमांकन पिलर।' },
      { x: '75%', y: '50%', label: 'प्लॉट #105 कॉर्नर विकल्प', info: '167 गज़ ईशान कोण भूखंड।' },
    ]
  },
  {
    id: 'sector-b',
    title: 'सेक्टर बी • 25 फीट सड़क एवं पार्क फेसिंग',
    subtitle: 'हरियाली से परिपूर्ण शांत आवासीय वातावरण',
    desc: '25 फीट चौड़ी आंतरिक सड़क पर स्थित 133 से 222+ गज़ के विशाल भूखंड, सामने हरित वृक्षारोपण बेल्ट।',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    hotspots: [
      { x: '45%', y: '60%', label: '25 फीट आंतरिक सड़क', info: 'स्ट्रीट लाइट वायरिंग एवं शांतिपूर्ण कॉलोनी।' },
      { x: '80%', y: '40%', label: 'ग्रीन बफर वृक्षारोपण', info: 'स्वच्छ वायु और छायादार वृक्षों का वातावरण।' },
    ]
  }
];

export default function VirtualTour360() {
  const { openSiteVisit } = useModal();
  const { isHindi } = useLanguage();
  const viewpoints = isHindi ? viewpointsHi : viewpointsEn;
  const [activeVpIndex, setActiveVpIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);

  const currentVp = viewpoints[activeVpIndex];

  return (
    <section className="py-20 bg-white transition-colors border-y border-rovis-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <RotateCw className="w-4 h-4 text-rovis-accent animate-spin-slow" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'इंटरेक्टिव वर्चुअल साइट वॉकथ्रू' : 'Interactive Virtual Site Walkthrough'}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
            {isHindi ? 'घर बैठे करें रोविस रॉयल सिटी का 360° भ्रमण' : 'EXPLORE THE ENCLAVE DIGITALLY'}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-2xl mx-auto">
            {isHindi
              ? 'प्रवेश द्वार से लेकर आंतरिक सड़कों और विभिन्न सेक्टरों के दृश्य देखें। किसी भी हॉटस्पॉट पर क्लिक करके मौके की विस्तृत जानकारी प्राप्त करें:'
              : 'Switch between key vantage points of Rovis Royal City below. Click on interactive hotspots to inspect road widths, boundary pillars, and green buffer alignments.'}
          </p>
        </div>

        {/* Viewpoint Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {viewpoints.map((vp, idx) => (
            <button
              key={vp.id}
              onClick={() => {
                setActiveVpIndex(idx);
                setActiveHotspot(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeVpIndex === idx
                  ? 'bg-rovis-accent text-white shadow-md'
                  : 'bg-[#F8FAFC] text-rovis-text border border-rovis-border hover:border-rovis-accent'
              }`}
            >
              {vp.title.split('•')[0]}
            </button>
          ))}
        </div>

        {/* Main 360° Interactive Canvas Box */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-rovis-border shadow-2xl bg-black min-h-[460px] sm:min-h-[520px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentVp.id}
              src={currentVp.image}
              alt={currentVp.title}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full object-cover absolute inset-0 filter brightness-90"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Top Bar Info Overlay */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <div className="bg-black/70 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15 text-white">
              <span className="text-[10px] uppercase font-bold text-rovis-champagne block">
                {currentVp.subtitle}
              </span>
              <h3 className="font-serif text-sm sm:text-base font-bold">
                {currentVp.title}
              </h3>
            </div>

            <div className="bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-[11px] text-white font-mono flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-rovis-accent" />
              <span>{isHindi ? 'लाइव 360° मोड' : '360° Enclave View'}</span>
            </div>
          </div>

          {/* Interactive Clickable Hotspots */}
          {currentVp.hotspots.map((hs, i) => (
            <div
              key={hs.label}
              style={{ top: hs.y, left: hs.x }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <button
                onClick={() => setActiveHotspot(activeHotspot === i ? null : i)}
                className="relative group cursor-pointer"
              >
                <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-rovis-accent opacity-75" />
                <div className="relative w-8 h-8 rounded-full bg-rovis-accent text-white flex items-center justify-center shadow-xl border-2 border-white group-hover:scale-110 transition-transform">
                  <Eye className="w-4 h-4" />
                </div>
              </button>

              {/* Popover Card */}
              {activeHotspot === i && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute left-1/2 -translate-x-1/2 bottom-10 w-64 bg-white text-rovis-primary p-4 rounded-2xl shadow-2xl border border-rovis-accent/40 z-30 pointer-events-auto"
                >
                  <h4 className="font-serif text-xs font-bold text-rovis-primary">
                    {hs.label}
                  </h4>
                  <p className="text-[11px] text-rovis-muted mt-1 leading-snug">
                    {hs.info}
                  </p>
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="mt-2 text-[10px] font-bold text-rovis-accent uppercase tracking-wider hover:underline block"
                  >
                    {isHindi ? 'बंद करें' : 'Close'}
                  </button>
                </motion.div>
              )}
            </div>
          ))}

          {/* Bottom Bar Description & Booking Trigger */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 text-white z-10">
            <p className="text-xs text-gray-200 max-w-xl leading-relaxed bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
              {currentVp.desc}
            </p>

            <button
              onClick={() => openSiteVisit({ name: `Tour for ${currentVp.title}` })}
              className="px-6 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2 flex-shrink-0 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{isHindi ? 'मौके पर विजिट करें' : 'Book Field Visit'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
