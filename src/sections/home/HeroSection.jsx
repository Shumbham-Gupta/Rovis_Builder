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
  Maximize2
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { siteData } from '../../data/siteData';

const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000&auto=format&fit=crop',
    title: 'Rovis Royal City',
    subtitle: 'Signature Plotted Community • 111 – 222+ Gaj',
    location: 'Naini, Prayagraj',
    tag: 'Signature Enclave'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop',
    title: 'Vastu-Harmonious Plots',
    subtitle: 'Clear Demarcation • East & North Facing',
    location: 'Naini Residential Corridor',
    tag: 'Vastu Compliant'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=2000&auto=format&fit=crop',
    title: '30ft Planned Avenues',
    subtitle: 'Wide Blacktop Roads & Structured Utilities',
    location: 'Naini, Prayagraj',
    tag: 'Infrastructure'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
    title: 'Independent Villa Living',
    subtitle: 'Bespoke Architectural Land Parcels',
    location: 'Prayagraj South Expansion',
    tag: 'Villa Plots'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop',
    title: 'Green Breathing Buffers',
    subtitle: 'Tranquil Surroundings with Swift Bridge Linkage',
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-rovis-deep text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slides Carousel with Crossfade & Slow Ken-Burns Scale */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlideData.id}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={activeSlideData.image}
              alt={activeSlideData.title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Layered cinematic vignettes with subtle Kesar & Peacock Indigo undertones */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060E18] via-[#060E18]/70 to-[#060E18]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060E18]/95 via-[#060E18]/50 to-transparent" />
      </div>

      {/* Decorative Traditional Golden Glows */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-rovis-accent/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-rovis-terracotta/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 lg:pt-36 lg:pb-28 w-full flex flex-col justify-center min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Brand Typography & Headlines */}
          <div className="lg:col-span-8 max-w-3xl">
            {/* Indian Heritage Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-rovis-accent/30 mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-rovis-accent animate-pulse" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
                {t('hero.eyebrow', 'Rovis Builder & Developers Pvt. Ltd.')}
              </span>
              <span className="text-[10px] text-rovis-accent/90 border-l border-white/20 pl-2.5 hidden sm:inline">
                {t('hero.locationTag', 'प्रयागराज • Naini')}
              </span>
            </motion.div>

            {/* Large Editorial Headline with Indian Royal Serif */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white"
            >
              {t('hero.headlineLine1', 'BUILD YOUR FUTURE')} <br />
              <span className="gold-gradient-text italic font-normal">
                {t('hero.headlineLine2', 'ON THE RIGHT')}
              </span> <br />
              {t('hero.headlineLine3', 'FOUNDATION.')}
            </motion.h1>

            {/* Supporting Brand Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-gray-300 font-light leading-relaxed max-w-2xl"
            >
              {t('hero.subheadline', 'Discover thoughtfully planned, Vastu-harmonious residential plots (111 – 222+ Gaj) in strategically located, high-growth communities across Prayagraj.')}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                onClick={scrollToProjects}
                className="px-8 py-4 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                <span>{t('hero.exploreBtn', 'Explore Plots & Land')}</span>
              </button>

              <button
                onClick={() => openEnquiry()}
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-rovis-accent/60 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-rovis-champagne" />
                <span>{t('hero.enquireBtn', 'Direct Developer Enquiry')}</span>
              </button>
            </motion.div>

            {/* Trust Highlights Strip under CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-6 sm:gap-8 text-xs text-gray-300"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-rovis-accent" />
                <span>{t('hero.trustDemarcation', 'Clear Demarcation (पक्की पैमाइश)')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-400" />
                <span>{t('hero.trustVastu', 'Vastu-Aligned East/North Facing')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rovis-champagne" />
                <span>{t('hero.trustEst', 'Established in 2016')}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Floating Property Spotlight Card & Carousel Controls */}
          <div className="lg:col-span-4 hidden lg:flex flex-col items-end justify-end">
            <motion.div
              key={activeSlideData.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="p-5 rounded-2xl bg-[#0F1722]/85 backdrop-blur-md border border-rovis-accent/30 shadow-2xl max-w-sm w-full"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded-full bg-rovis-accent/20 text-rovis-champagne text-[10px] font-bold uppercase tracking-wider border border-rovis-accent/30">
                  {activeSlideData.tag}
                </span>
                <span className="text-[11px] text-gray-400 font-mono">
                  0{currentSlide + 1} / 0{heroSlides.length}
                </span>
              </div>

              <h3 className="font-serif text-lg font-bold text-white">
                {activeSlideData.title}
              </h3>
              <p className="text-xs text-rovis-champagne mt-0.5">
                {activeSlideData.subtitle}
              </p>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rovis-accent" />
                  {activeSlideData.location}
                </span>
              </div>
            </motion.div>

            {/* Thumbnail Navigation Row */}
            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous Slide"
                className="p-2 rounded-full bg-white/10 hover:bg-rovis-accent text-white transition-colors border border-white/15 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 px-2">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      currentSlide === idx
                        ? 'w-8 bg-rovis-accent shadow-sm'
                        : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                aria-label="Next Slide"
                className="p-2 rounded-full bg-white/10 hover:bg-rovis-accent text-white transition-colors border border-white/15 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Carousel Indicators & Controls */}
      <div className="lg:hidden absolute bottom-20 left-4 right-4 z-20 flex items-center justify-between bg-[#0F1722]/80 backdrop-blur-md p-3 rounded-2xl border border-white/10">
        <div className="truncate pr-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent block">
            {activeSlideData.tag}
          </span>
          <span className="text-xs font-semibold text-white truncate block">
            {activeSlideData.title} • {activeSlideData.location}
          </span>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="p-1.5 rounded-full bg-white/10 text-white"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[10px] font-mono text-gray-300 px-1">
            {currentSlide + 1}/{heroSlides.length}
          </span>
          <button
            onClick={handleNext}
            aria-label="Next Slide"
            className="p-1.5 rounded-full bg-white/10 text-white"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <motion.button
        onClick={scrollToProjects}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[10px] tracking-[0.25em] uppercase text-gray-400 hover:text-white transition-colors group cursor-pointer"
      >
        <span>{t('hero.scrollPrompt', 'Scroll To Explore')}</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-rovis-accent" />
        </motion.div>
      </motion.button>
    </section>
  );
}
