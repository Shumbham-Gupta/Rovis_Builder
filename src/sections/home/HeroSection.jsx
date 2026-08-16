import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  Sparkles,
  Compass,
  ShieldCheck,
  Sun,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Trees,
  Maximize2,
  CheckCircle2
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { siteData } from '../../data/siteData';

const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
    title: 'Rovis Royal City',
    titleHi: 'रोविस रॉयल सिटी • नैनी',
    subtitle: 'Signature Plotted Community • 111 – 222+ Gaj',
    subtitleHi: 'प्रमुख आवासीय कॉलोनी • 111 – 222+ गज़ भूखंड',
    location: 'Naini, Prayagraj',
    tag: 'Signature Enclave'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop',
    title: 'Vastu-Harmonious Plots',
    titleHi: 'वास्तु-सम्मत पूर्व व उत्तर मुखी प्लॉट',
    subtitle: 'Clear Demarcation • East & North Facing',
    subtitleHi: 'पक्की पैमाइश • प्रातःकालीन सूर्य प्रकाश',
    location: 'Naini Residential Corridor',
    tag: 'Vastu Compliant'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=2000&auto=format&fit=crop',
    title: '30ft Planned Avenues',
    titleHi: '30 फीट चौड़ी पक्की सड़कें',
    subtitle: 'Wide Blacktop Roads & Structured Utilities',
    subtitleHi: 'डामर रोड, नाली एवं विद्युतीकरण',
    location: 'Naini, Prayagraj',
    tag: 'Infrastructure'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop',
    title: 'Independent Villa Living',
    titleHi: 'स्वतंत्र विला एवं मकान निर्माण',
    subtitle: 'Bespoke Architectural Land Parcels',
    subtitleHi: 'पीढ़ियों के लिए स्थायी व सुरक्षित भूमि',
    location: 'Prayagraj South Expansion',
    tag: 'Villa Plots'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop',
    title: 'Green Breathing Buffers',
    titleHi: 'हरियाली एवं शांत वातावरण',
    subtitle: 'Tranquil Surroundings with Swift Bridge Linkage',
    subtitleHi: 'न्यू यमुना ब्रिज व मुख्य शहर से तीव्र संपर्क',
    location: 'Naini - Rewa Road Belt',
    tag: 'Serene Lifestyle'
  }
];

export default function HeroSection() {
  const { openEnquiry } = useModal();
  const { isHindi, t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const scrollToProjects = () => {
    const el = document.getElementById('featured-project');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeSlideData = heroSlides[currentSlide];

  return (
    <section
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FAF5EC] via-[#F6EFE5] to-[#EDE3D2] text-rovis-primary transition-colors"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Architectural Slides with Soft Luxury Light Filter */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlideData.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.18, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={activeSlideData.image}
              alt={activeSlideData.title}
              className="w-full h-full object-cover object-center filter saturate-125"
            />
          </motion.div>
        </AnimatePresence>

        {/* Luminous Warm Light Mesh Gradients & Jali Texture */}
        <div className="absolute inset-0 bg-jali-pattern opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF5EC] via-[#FAF5EC]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF5EC] via-[#FAF5EC]/70 to-transparent" />
      </div>

      {/* Decorative Warm Gold Ambient Glow Spheres */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-rovis-accent/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-36 lg:pb-24 w-full flex flex-col justify-center min-h-[92vh] lg:min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Brand Typography & Headlines */}
          <div className="lg:col-span-7 max-w-3xl">
            {/* Elegant Light Pill Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-rovis-accent/35 mb-6 shadow-xs"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-rovis-accent animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {t('hero.eyebrow', 'Rovis Builder & Developers Pvt. Ltd.')}
              </span>
              <span className="text-[10px] font-bold text-rovis-muted border-l border-rovis-border pl-2.5 hidden sm:inline">
                {t('hero.locationTag', 'प्रयागराज • Naini')}
              </span>
            </motion.div>

            {/* Large Editorial Headline in Slate Obsidian */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-rovis-primary"
            >
              {t('hero.headlineLine1', 'BUILD YOUR FUTURE')} <br />
              <span className="gold-gradient-text italic font-normal">
                {t('hero.headlineLine2', 'ON THE RIGHT')}
              </span> <br />
              {t('hero.headlineLine3', 'FOUNDATION.')}
            </motion.h1>

            {/* Supporting Brand Paragraph in Warm Slate */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-[#334155] font-normal leading-relaxed max-w-2xl"
            >
              {t('hero.subheadline', 'Discover thoughtfully planned, Vastu-harmonious residential plots (111 – 222+ Gaj) in strategically located, high-growth communities across Prayagraj.')}
            </motion.p>

            {/* CTA Buttons in Radiant Gold & White Luxury */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                onClick={scrollToProjects}
                className="px-8 py-4 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                <span>{t('hero.exploreBtn', 'Explore Plots & Land')}</span>
              </button>

              <button
                onClick={() => openEnquiry()}
                className="px-8 py-4 rounded-full bg-white hover:bg-[#FAF6EE] text-rovis-primary text-xs font-bold tracking-widest uppercase transition-all duration-300 border-2 border-[#D8C7AA] hover:border-rovis-accent flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-rovis-accent" />
                <span>{t('hero.enquireBtn', 'Direct Developer Enquiry')}</span>
              </button>
            </motion.div>

            {/* Trust Highlights Strip under CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 pt-6 border-t border-[#E2D8C6] flex flex-wrap items-center gap-6 sm:gap-8 text-xs font-semibold text-rovis-text"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t('hero.trustDemarcation', 'Clear Demarcation (पक्की पैमाइश)')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-500" />
                <span>{t('hero.trustVastu', 'Vastu-Aligned East/North Facing')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rovis-accent" />
                <span>{t('hero.trustEst', 'Established in 2016')}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Floating Property Spotlight Card & Live Slider in Clean Luxury Styling */}
          <div className="lg:col-span-5 hidden lg:flex flex-col items-end justify-center">
            <motion.div
              key={activeSlideData.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="p-6 sm:p-7 rounded-3xl bg-white/95 backdrop-blur-md border-2 border-[#E2D8C6] shadow-xl max-w-md w-full relative overflow-hidden"
            >
              {/* Subtle Gold Accent Top Strip */}
              <div className="h-1.5 w-full bg-gradient-to-r from-rovis-accent via-amber-400 to-rovis-accent absolute top-0 left-0" />

              <div className="flex items-center justify-between mb-4 pt-1">
                <span className="px-3 py-1 rounded-full bg-rovis-gold-light text-rovis-accent text-[11px] font-bold uppercase tracking-wider border border-rovis-accent/30">
                  {activeSlideData.tag}
                </span>
                <span className="text-xs text-rovis-muted font-mono font-bold">
                  0{currentSlide + 1} / 0{heroSlides.length}
                </span>
              </div>

              {/* Slide Thumbnail */}
              <div className="relative rounded-2xl overflow-hidden aspect-16/9 mb-4 border border-rovis-border shadow-xs">
                <img
                  src={activeSlideData.image}
                  alt={activeSlideData.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white flex items-center justify-between text-xs">
                  <span className="font-semibold">{activeSlideData.location}</span>
                  <span className="text-[10px] font-bold bg-black/50 px-2 py-0.5 rounded backdrop-blur-xs">
                    Prayagraj
                  </span>
                </div>
              </div>

              <h3 className="font-serif text-xl font-bold text-rovis-primary">
                {isHindi ? activeSlideData.titleHi : activeSlideData.title}
              </h3>
              <p className="text-xs text-rovis-muted mt-1 leading-relaxed">
                {isHindi ? activeSlideData.subtitleHi : activeSlideData.subtitle}
              </p>

              <div className="mt-5 pt-4 border-t border-rovis-border flex items-center justify-between">
                <button
                  onClick={() => openEnquiry({ name: activeSlideData.title })}
                  className="text-xs font-bold uppercase tracking-wider text-rovis-accent hover:text-rovis-primary transition-colors cursor-pointer"
                >
                  {isHindi ? 'विवरण पूछें →' : 'Enquire Enclave →'}
                </button>

                {/* Slider Arrows */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous Slide"
                    className="p-2 rounded-full bg-rovis-bg hover:bg-rovis-accent hover:text-white text-rovis-primary transition-colors border border-rovis-border cursor-pointer shadow-xs"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next Slide"
                    className="p-2 rounded-full bg-rovis-bg hover:bg-rovis-accent hover:text-white text-rovis-primary transition-colors border border-rovis-border cursor-pointer shadow-xs"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Slider Dots */}
            <div className="mt-4 flex items-center gap-2 pr-2">
              {heroSlides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentSlide === idx ? 'w-8 bg-rovis-accent' : 'w-2 bg-[#D4C4AA]'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
