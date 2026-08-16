import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Sparkles,
  Grid,
  Car,
  Trees,
  Compass,
  Zap,
  Phone,
  MessageCircle,
  Maximize2,
  ShieldCheck,
  CheckCircle,
  FileText,
  Calculator,
  ArrowRight,
  ExternalLink,
  Sun,
  Download
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import LightboxModal from '../components/gallery/LightboxModal';
import InteractiveMasterPlan from '../components/layout/InteractiveMasterPlan';
import EmiAndGrowthCalculator from '../components/calculator/EmiAndGrowthCalculator';
import PlotComparisonMatrix from '../components/comparison/PlotComparisonMatrix';
import VastuCompassVisualizer from '../components/vastu/VastuCompassVisualizer';

export default function ProjectDetailPage() {
  const { openSiteVisit, openEnquiry, openBrochure } = useModal();
  const project = siteData.projects[0]; // Rovis Royal City
  const [activeSubNav, setActiveSubNav] = useState('overview');
  const [selectedPlotIdx, setSelectedPlotIdx] = useState(1); // 1,200 sq.ft. (~133 Gaj)
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const subNavItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'master-plan', label: 'Master Layout' },
    { id: 'plot-options', label: 'Gaj & Dimensions' },
    { id: 'emi-calculator', label: 'EMI & Growth' },
    { id: 'vastu-alignment', label: 'Vastu' },
    { id: 'connectivity', label: 'Connectivity' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'booking', label: 'Site Visit' },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSubNav(id);
    }
  };

  const selectedPlot = project.plotSizes[selectedPlotIdx];
  const sqFt = parseInt(selectedPlot.size.replace(/\D/g, ''), 10) || 1200;
  const gajVal = Math.round(sqFt / 9);
  const sqMeters = Math.round(sqFt * 0.092903);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="bg-rovis-bg dark:bg-[#070D14] transition-colors">
      {/* Project Hero */}
      <section className="relative min-h-[75vh] flex items-center justify-center bg-rovis-deep text-white pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={project.heroImage}
            alt={project.name}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070D14] via-[#070D14]/75 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl pt-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-rovis-accent/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
              Signature Plotted Community • नैनी, प्रयागराज
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
            {project.name}
          </h1>

          <p className="mt-4 font-serif text-xl sm:text-2xl text-rovis-champagne italic font-normal">
            "{project.tagline}"
          </p>

          <p className="mt-6 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            A master-planned residential plotted enclave with demarcated plots, wide 30ft avenue roads, Vastu-aligned options, and seamless daily access to Prayagraj city center.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => openSiteVisit(project)}
              className="px-8 py-4 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-xl flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book A Site Visit</span>
            </button>

            <button
              onClick={() => openBrochure(project)}
              className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-widest uppercase transition-all backdrop-blur-sm border border-white/20 flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-rovis-champagne" />
              <span>Download Factsheet & Map</span>
            </button>
          </div>
        </div>
      </section>

      {/* Sticky Project Sub-Navigation */}
      <div className="sticky top-[68px] z-30 bg-white/95 dark:bg-[#0E1520]/95 backdrop-blur-md border-y border-rovis-border dark:border-gray-800 shadow-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 sm:gap-6 overflow-x-auto py-3">
              {subNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-xs font-semibold uppercase tracking-wider py-1 px-2 rounded transition-colors whitespace-nowrap cursor-pointer ${
                    activeSubNav === item.id
                      ? 'text-rovis-accent font-bold'
                      : 'text-rovis-muted hover:text-rovis-primary dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => openBrochure(project)}
                className="px-3.5 py-1.5 rounded-full border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-200 text-xs font-semibold uppercase tracking-wider hover:border-rovis-accent flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-rovis-accent" />
                <span>Brochure</span>
              </button>
              <button
                onClick={() => openSiteVisit(project)}
                className="px-4 py-1.5 rounded-full bg-rovis-accent text-white text-[11px] font-bold uppercase tracking-wider hover:bg-rovis-accent-hover transition-colors shadow"
              >
                Book Visit
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Section 1: Overview */}
        <section id="overview" className="scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-0.5 w-6 bg-rovis-accent" />
                <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                  Project Overview • सम्पूर्ण योजना विवरण
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white">
                Thoughtfully Planned for Independent Living & Vastu Harmony
              </h2>
              <p className="mt-5 text-sm sm:text-base text-rovis-muted leading-relaxed">
                {project.overview}
              </p>
              <p className="mt-4 text-sm sm:text-base text-rovis-muted leading-relaxed">
                Whether you plan to construct a contemporary independent villa immediately or secure clear-title land for generational preservation, Rovis Royal City delivers the ideal foundation.
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0F1722] border border-rovis-border dark:border-gray-800">
                  <span className="text-xs text-rovis-muted block uppercase font-medium">Location</span>
                  <span className="font-serif text-base font-bold text-rovis-primary dark:text-white mt-0.5 block">Naini, Prayagraj</span>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0F1722] border border-rovis-border dark:border-gray-800">
                  <span className="text-xs text-rovis-muted block uppercase font-medium">Plot Range</span>
                  <span className="font-serif text-base font-bold text-rovis-accent mt-0.5 block">111 – 222+ Gaj</span>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0F1722] border border-rovis-border dark:border-gray-800">
                  <span className="text-xs text-rovis-muted block uppercase font-medium">Status</span>
                  <span className="font-serif text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 block">Booking Open</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl group border-2 border-rovis-border dark:border-gray-800">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop"
                  alt="Rovis Royal City Planning"
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-rovis-champagne">
                    Planned Avenue Grid • चौड़ी सड़कें
                  </p>
                  <p className="font-serif text-lg font-bold">
                    Wide blacktop internal roads for 2-way traffic & easy parking
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Master Plan Subdivision Layout */}
        <div id="master-plan" className="scroll-mt-32 -mx-4 sm:-mx-6 lg:-mx-8">
          <InteractiveMasterPlan />
        </div>

        {/* Section 3: Plot Dimensions & Area Calculator */}
        <section id="plot-options" className="scroll-mt-32 pt-10 border-t border-rovis-border dark:border-gray-800">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 mb-2">
              <Calculator className="w-4 h-4 text-rovis-accent" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                Plot Configuration Matrix
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white">
              Plot Dimensions & Area Estimator (गज़ एवं वर्ग फीट)
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-rovis-muted">
              Select a plot size below to view dimensions in Gaj (गज़), Sq. Yards, and recommended Vastu-friendly villa layout options.
            </p>
          </div>

          {/* Plot Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {project.plotSizes.map((plot, idx) => (
              <button
                key={plot.label}
                onClick={() => setSelectedPlotIdx(idx)}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                  selectedPlotIdx === idx
                    ? 'bg-rovis-accent text-white border-rovis-accent shadow-lg scale-[1.02]'
                    : 'bg-white dark:bg-[#0F1722] border-rovis-border dark:border-gray-800 text-rovis-text dark:text-gray-200 hover:border-rovis-accent/60'
                }`}
              >
                <div className="flex items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-wider opacity-80">
                  <span>{plot.label}</span>
                </div>
                <span className="font-serif text-2xl font-bold mt-1 block">
                  {plot.size}
                </span>
                <span className={`text-xs font-bold mt-0.5 block ${selectedPlotIdx === idx ? 'text-amber-100' : 'text-rovis-accent'}`}>
                  ≈ {plot.gaj} ({plot.dimensions})
                </span>
              </button>
            ))}
          </div>

          {/* Selected Plot Detailed Blueprint Card */}
          <div className="bg-white dark:bg-[#0F1722] rounded-3xl border border-rovis-border dark:border-gray-800 p-8 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1 rounded-full bg-rovis-gold-light dark:bg-rovis-accent/15 text-rovis-accent text-xs font-bold uppercase tracking-wider">
                  {selectedPlot.label} Configuration
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold flex items-center gap-1">
                  <Sun className="w-3.5 h-3.5" /> Vastu-Friendly East/North Facing
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-rovis-primary dark:text-white">
                {selectedPlot.size} ≈ {selectedPlot.gaj} ({selectedPlot.dimensions})
              </h3>

              <p className="text-sm text-rovis-muted leading-relaxed">
                <strong className="text-rovis-primary dark:text-white">Recommended Blueprint:</strong> {selectedPlot.idealFor}. Designed for peaceful family living, ample car parking porch, Vastu-compliant pooja room placement, and natural ventilation.
              </p>

              {/* Converted Area Specs */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-rovis-bg dark:bg-[#16202E] border border-rovis-border dark:border-gray-800 text-center">
                  <span className="text-[10px] uppercase font-bold text-rovis-muted block">Plot Area (Sq.Ft.)</span>
                  <span className="font-serif text-lg font-bold text-rovis-primary dark:text-white">{sqFt}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-rovis-bg dark:bg-[#16202E] border border-rovis-border dark:border-gray-800 text-center">
                  <span className="text-[10px] uppercase font-bold text-rovis-muted block">Land Area (गज़ / Gaj)</span>
                  <span className="font-serif text-lg font-bold text-rovis-accent">~{gajVal} Gaj</span>
                </div>
                <div className="p-3.5 rounded-xl bg-rovis-bg dark:bg-[#16202E] border border-rovis-border dark:border-gray-800 text-center">
                  <span className="text-[10px] uppercase font-bold text-rovis-muted block">Area (Sq. Mtr)</span>
                  <span className="font-serif text-lg font-bold text-rovis-primary dark:text-white">~{sqMeters}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <button
                  onClick={() => openEnquiry({ name: `Rovis Royal City - ${selectedPlot.size} (~${selectedPlot.gaj})` })}
                  className="px-6 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-md"
                >
                  Request Plot Map & Price Guidance
                </button>

                <button
                  onClick={() => openSiteVisit(project)}
                  className="px-6 py-3 rounded-full border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  Schedule On-Site Inspection
                </button>
              </div>
            </div>

            {/* Layout Diagram Concept */}
            <div className="lg:col-span-5 bg-rovis-bg dark:bg-[#16202E] p-6 rounded-2xl border-2 border-dashed border-rovis-accent/40 flex flex-col items-center justify-center text-center">
              <div className="w-full max-w-[240px] aspect-[3/4] border-2 border-rovis-accent rounded-2xl p-4 flex flex-col justify-between bg-white dark:bg-[#0F1722] shadow-inner relative">
                <div className="text-[10px] font-mono text-rovis-muted uppercase tracking-widest text-center border-b pb-1">
                  Frontage: {selectedPlot.dimensions.split('×')[0]} (Road Facing)
                </div>
                <div className="text-center py-6">
                  <Grid className="w-8 h-8 text-rovis-accent/40 mx-auto mb-1" />
                  <span className="font-serif text-sm font-bold text-rovis-primary dark:text-white">
                    Private Villa Footprint
                  </span>
                  <p className="text-[10px] text-rovis-muted mt-0.5">Independent Construction • {selectedPlot.gaj}</p>
                </div>
                <div className="text-[10px] font-mono text-rovis-muted uppercase tracking-widest text-center border-t pt-1">
                  Depth: {selectedPlot.dimensions.split('×')[1]}
                </div>
              </div>
              <span className="text-[11px] text-rovis-muted mt-3">
                * Boundary blueprint for {selectedPlot.dimensions} ({selectedPlot.gaj}) plot
              </span>
            </div>
          </div>
        </section>

        {/* Section 4: Side-by-Side Plot Comparison */}
        <div className="-mx-4 sm:-mx-6 lg:-mx-8">
          <PlotComparisonMatrix />
        </div>

        {/* Section 5: Land EMI & Investment Growth Estimator */}
        <div id="emi-calculator" className="scroll-mt-32 -mx-4 sm:-mx-6 lg:-mx-8">
          <EmiAndGrowthCalculator />
        </div>

        {/* Section 6: Vastu Compass Direction */}
        <div id="vastu-alignment" className="scroll-mt-32 -mx-4 sm:-mx-6 lg:-mx-8">
          <VastuCompassVisualizer />
        </div>

        {/* Section 7: Connectivity */}
        <section id="connectivity" className="scroll-mt-32 pt-10 border-t border-rovis-border dark:border-gray-800">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent block mb-2">
              Strategic Proximity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white">
              Seamless Daily Connectivity across Prayagraj
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-rovis-muted">
              Strategically situated in Naini with rapid transit corridors to key Prayagraj hubs and spiritual landmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.connectivity.map((conn) => (
              <div
                key={conn.landmark}
                className="p-6 rounded-2xl bg-white dark:bg-[#0F1722] border border-rovis-border dark:border-gray-800 shadow-sm flex items-start justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-accent block mb-1">
                    {conn.type}
                  </span>
                  <h4 className="text-sm font-bold text-rovis-primary dark:text-white">
                    {conn.landmark}
                  </h4>
                </div>
                <span className="px-3 py-1 rounded-full bg-rovis-gold-light dark:bg-rovis-accent/15 text-rovis-accent text-xs font-bold whitespace-nowrap">
                  {conn.distance}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 8: Dedicated Gallery */}
        <section id="gallery" className="scroll-mt-32 pt-10 border-t border-rovis-border dark:border-gray-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent block mb-2">
                Visual Inspection
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white">
                Project Gallery
              </h2>
            </div>
            <span className="text-xs text-rovis-muted">
              Click any image for full-screen inspection
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.gallery.map((imgItem, idx) => (
              <div
                key={imgItem.title}
                onClick={() => handleOpenLightbox(idx)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md h-64 bg-gray-900"
                data-cursor="OPEN"
              >
                <img
                  src={imgItem.url}
                  alt={imgItem.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-champagne block">
                    {imgItem.category}
                  </span>
                  <h4 className="font-serif text-base font-bold mt-0.5">
                    {imgItem.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 9: Booking & Site Visit Callout */}
        <section id="booking" className="scroll-mt-32 pt-10 border-t border-rovis-border dark:border-gray-800">
          <div className="bg-rovis-deep text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center max-w-4xl mx-auto border border-rovis-accent/30">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-rovis-champagne" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
                On-Ground Experience • स्थल निरीक्षण
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              Experience Rovis Royal City In Person
            </h2>

            <p className="mt-4 text-sm text-gray-300 max-w-xl mx-auto font-light leading-relaxed">
              Walk through the internal avenue roads, inspect physical plot boundary markers, and assess sunlight orientation with our dedicated field executive.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => openSiteVisit(project)}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" /> Book A Free Site Visit
              </button>

              <button
                onClick={() => openBrochure(project)}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-widest uppercase transition-all border border-white/20 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-rovis-champagne" /> Download Brochure
              </button>
            </div>
          </div>
        </section>

        {/* Regulatory Project Disclaimer */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F1722] border border-rovis-border dark:border-gray-800 text-xs text-rovis-muted flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-rovis-accent flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-rovis-primary dark:text-white uppercase tracking-wider block mb-1">
              Project Verification Note
            </span>
            <p className="leading-relaxed">
              {siteData.disclaimer.text}
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={project.gallery}
        currentIndex={lightboxIndex}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : project.gallery.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < project.gallery.length - 1 ? prev + 1 : 0))}
      />
    </div>
  );
}
