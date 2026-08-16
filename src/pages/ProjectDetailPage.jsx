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
import { useLanguage } from '../context/LanguageContext';
import LightboxModal from '../components/gallery/LightboxModal';
import InteractiveMasterPlan from '../components/layout/InteractiveMasterPlan';
import EmiAndGrowthCalculator from '../components/calculator/EmiAndGrowthCalculator';
import PlotComparisonMatrix from '../components/comparison/PlotComparisonMatrix';
import VastuCompassVisualizer from '../components/vastu/VastuCompassVisualizer';
import DevelopmentProgressTracker from '../components/trust/DevelopmentProgressTracker';
import LegalProcessGuide from '../components/trust/LegalProcessGuide';

export default function ProjectDetailPage() {
  const { openSiteVisit, openEnquiry, openBrochure } = useModal();
  const { isHindi } = useLanguage();
  const project = siteData.projects[0]; // Rovis Royal City
  const [activeSubNav, setActiveSubNav] = useState('overview');
  const [selectedPlotIdx, setSelectedPlotIdx] = useState(1); // 1,200 sq.ft. (~133 Gaj)
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const subNavItems = [
    { id: 'overview', label: isHindi ? 'विवरण' : 'Overview' },
    { id: 'progress', label: isHindi ? 'निर्माण प्रगति' : 'Progress' },
    { id: 'master-plan', label: isHindi ? 'मास्टर लेआउट' : 'Master Layout' },
    { id: 'plot-options', label: isHindi ? 'गज़ व साइज' : 'Gaj & Dimensions' },
    { id: 'legal', label: isHindi ? 'कानूनी प्रक्रिया' : 'Legal & Registry' },
    { id: 'emi-calculator', label: isHindi ? 'ईएमआई व रिटर्न' : 'EMI & Growth' },
    { id: 'vastu-alignment', label: isHindi ? 'वास्तु' : 'Vastu' },
    { id: 'connectivity', label: isHindi ? 'कनेक्टिविटी' : 'Connectivity' },
    { id: 'gallery', label: isHindi ? 'गैलरी' : 'Gallery' },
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
    <div className="bg-rovis-bg transition-colors">
      {/* Project Hero in Warm Luminous Light Luxury */}
      <section className="relative min-h-[65vh] flex items-center justify-center bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary pt-28 pb-16 overflow-hidden border-b border-[#E2D8C6]">
        <div className="absolute inset-0 opacity-20">
          <img
            src={project.heroImage}
            alt={project.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl pt-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-rovis-accent/40 shadow-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'प्रमुख आवासीय कॉलोनी • नैनी, प्रयागराज' : 'Signature Plotted Community • Naini, Prayagraj'}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-rovis-primary">
            {project.name}
          </h1>

          <p className="mt-4 font-serif text-xl sm:text-2xl text-rovis-accent italic font-normal">
            "{project.tagline}"
          </p>

          <p className="mt-6 text-sm sm:text-base text-rovis-muted max-w-2xl mx-auto font-normal leading-relaxed">
            {isHindi
              ? 'नैनी के तीव्र विकासशील क्षेत्र में स्थित 30 फीट चौड़ी पक्की सड़कों, स्पष्ट सीमांकन और वास्तु-सम्मत भूखंडों से परिपूर्ण टाउनशिप।'
              : 'A master-planned residential plotted enclave with demarcated plots, wide 30ft avenue roads, Vastu-aligned options, and seamless daily access to Prayagraj city center.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => openSiteVisit(project)}
              className="px-8 py-4 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{isHindi ? 'स्थल विजिट बुक करें' : 'Book A Site Visit'}</span>
            </button>

            <button
              onClick={() => openBrochure(project)}
              className="px-8 py-4 rounded-full bg-white hover:bg-gray-50 text-rovis-primary text-xs font-bold tracking-widest uppercase transition-all border border-[#E2D8C6] shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-rovis-accent" />
              <span>{isHindi ? 'फैक्टशीट व नक्शा डाउनलोड करें' : 'Download Factsheet & Map'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Sticky Project Sub-Navigation */}
      <div className="sticky top-[68px] z-30 bg-white/95 backdrop-blur-md border-y border-rovis-border shadow-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 sm:gap-6 overflow-x-auto py-3">
              {subNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-xs font-bold uppercase tracking-wider py-1 px-2 rounded transition-colors whitespace-nowrap cursor-pointer ${
                    activeSubNav === item.id
                      ? 'text-rovis-accent font-black'
                      : 'text-rovis-muted hover:text-rovis-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => openBrochure(project)}
                className="px-3.5 py-1.5 rounded-full border border-rovis-border text-rovis-text text-xs font-bold uppercase tracking-wider hover:border-rovis-accent bg-white shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-rovis-accent" />
                <span>{isHindi ? 'ब्रोशर' : 'Brochure'}</span>
              </button>
              <button
                onClick={() => openSiteVisit(project)}
                className="px-4 py-1.5 rounded-full bg-rovis-accent text-white text-[11px] font-bold uppercase tracking-wider hover:bg-rovis-accent-hover transition-colors shadow-xs cursor-pointer"
              >
                {isHindi ? 'विजिट' : 'Book Visit'}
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
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                  {isHindi ? 'सम्पूर्ण योजना विवरण' : 'Project Overview'}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary">
                {isHindi ? 'स्वतंत्र जीवन एवं वास्तु शांति हेतु नियोजित' : 'Thoughtfully Planned for Independent Living & Vastu Harmony'}
              </h2>
              <p className="mt-5 text-sm sm:text-base text-rovis-muted leading-relaxed">
                {project.overview}
              </p>
              <p className="mt-4 text-sm sm:text-base text-rovis-muted leading-relaxed">
                {isHindi
                  ? 'चाहे आप तत्काल सुंदर स्वतंत्र मकान का निर्माण करना चाहते हों या सुरक्षित भविष्य हेतु निवेश करना चाहते हों — रोविस रॉयल सिटी सर्वश्रेष्ठ विकल्प है।'
                  : 'Whether you plan to construct a contemporary independent villa immediately or secure clear-title land for generational preservation, Rovis Royal City delivers the ideal foundation.'}
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-2xl bg-white border border-rovis-border shadow-xs">
                  <span className="text-xs text-rovis-muted block uppercase font-medium">{isHindi ? 'स्थान' : 'Location'}</span>
                  <span className="font-serif text-base font-bold text-rovis-primary mt-0.5 block">Naini, Prayagraj</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-rovis-border shadow-xs">
                  <span className="text-xs text-rovis-muted block uppercase font-medium">{isHindi ? 'साइज रेंज' : 'Plot Range'}</span>
                  <span className="font-serif text-base font-bold text-rovis-accent mt-0.5 block">111 – 222+ Gaj</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-rovis-border shadow-xs">
                  <span className="text-xs text-rovis-muted block uppercase font-medium">{isHindi ? 'स्थिति' : 'Status'}</span>
                  <span className="font-serif text-base font-bold text-emerald-600 mt-0.5 block">{isHindi ? 'बुकिंग चालू' : 'Booking Open'}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl group border-2 border-rovis-border">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop"
                  alt="Rovis Royal City Planning"
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-rovis-champagne">
                    {isHindi ? 'चौड़ी आंतरिक सड़कें' : 'Planned Avenue Grid'}
                  </p>
                  <p className="font-serif text-lg font-bold">
                    {isHindi ? 'दोतरफा सुगम आवागमन हेतु 30 फीट व 25 फीट चौड़ी सड़कें' : 'Wide blacktop internal roads for 2-way traffic & easy parking'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: On-Ground Progress */}
        <div id="progress" className="scroll-mt-32 -mx-4 sm:-mx-6 lg:-mx-8">
          <DevelopmentProgressTracker />
        </div>

        {/* Section 3: Master Plan Subdivision Layout */}
        <div id="master-plan" className="scroll-mt-32 -mx-4 sm:-mx-6 lg:-mx-8">
          <InteractiveMasterPlan />
        </div>

        {/* Section 4: Plot Dimensions & Area Calculator */}
        <section id="plot-options" className="scroll-mt-32 pt-10 border-t border-rovis-border">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 mb-2">
              <Calculator className="w-4 h-4 text-rovis-accent" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'प्लॉट माप एवं विन्यास' : 'Plot Configuration Matrix'}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary">
              {isHindi ? 'प्लॉट पैमाइश व क्षेत्रफल (गज़ एवं वर्ग फीट)' : 'Plot Dimensions & Area Estimator (गज़ एवं वर्ग फीट)'}
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-rovis-muted">
              {isHindi
                ? 'नीचे किसी भी भूखंड साइज का चयन करके गज़, वर्ग मीटर और प्रस्तावित मकान निर्माण की जानकारी देखें:'
                : 'Select a plot size below to view dimensions in Gaj (गज़), Sq. Yards, and recommended Vastu-friendly villa layout options.'}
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
                    ? 'bg-rovis-accent text-white border-rovis-accent shadow-md scale-105'
                    : 'bg-white text-rovis-text border-rovis-border hover:border-rovis-accent'
                }`}
              >
                <span className="text-xs font-semibold block uppercase tracking-wider opacity-80">
                  {plot.label.split(' ')[0]}
                </span>
                <span className="font-serif text-xl font-bold block mt-0.5">
                  {plot.size}
                </span>
                <span className="text-xs font-medium block mt-0.5 opacity-90">
                  ≈ {plot.gaj}
                </span>
              </button>
            ))}
          </div>

          {/* Selected Plot Detailed Specs Card */}
          <div className="bg-white rounded-3xl border border-rovis-border p-6 sm:p-10 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-rovis-gold-light text-rovis-accent text-xs font-bold uppercase tracking-wider">
                  {selectedPlot.label}
                </span>
                <span className="text-xs font-semibold text-emerald-600">
                  ✓ {isHindi ? 'सीमांकन पूर्ण' : 'Demarcated'}
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-rovis-primary">
                {selectedPlot.size} <span className="text-rovis-accent">({selectedPlot.gaj})</span>
              </h3>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-rovis-bg border border-rovis-border">
                  <span className="text-[11px] text-rovis-muted uppercase block font-medium">{isHindi ? 'लंबाई × चौड़ाई' : 'Dimensions'}</span>
                  <span className="font-serif text-lg font-bold text-rovis-primary">{selectedPlot.dimensions}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-rovis-bg border border-rovis-border">
                  <span className="text-[11px] text-rovis-muted uppercase block font-medium">{isHindi ? 'वर्ग मीटर में' : 'Sq. Meters'}</span>
                  <span className="font-serif text-lg font-bold text-rovis-primary">≈ {sqMeters} m²</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-rovis-muted leading-relaxed">
                <strong className="text-rovis-primary">{isHindi ? 'उपयुक्त निर्माण:' : 'Recommended Structure:'} </strong>
                {selectedPlot.idealFor}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => openEnquiry({ name: `Rovis Royal City - ${selectedPlot.size} (${selectedPlot.gaj})` })}
                  className="flex-1 py-3 px-4 rounded-xl bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold uppercase tracking-wider transition-colors text-center shadow-md cursor-pointer"
                >
                  {isHindi ? 'इस साइज की पूछताछ करें' : 'Enquire This Size'}
                </button>
                <button
                  onClick={() => openSiteVisit({ name: `Site Visit for ${selectedPlot.size} (${selectedPlot.gaj})` })}
                  className="flex-1 py-3 px-4 rounded-xl border border-rovis-border text-rovis-text hover:bg-gray-50 text-xs font-bold uppercase tracking-wider transition-colors text-center cursor-pointer"
                >
                  {isHindi ? 'मौके पर नापें' : 'Inspect on Ground'}
                </button>
              </div>
            </div>

            <div className="md:col-span-6 bg-gradient-to-br from-[#FAF5EC] to-[#EDE2D0] p-6 rounded-2xl border border-[#E2D8C6] space-y-4">
              <h4 className="font-serif text-lg font-bold text-rovis-primary">
                {isHindi ? 'क्षेत्रफल रूपांतरण संदर्भ (Area Reference)' : 'North Indian Land Unit Converter'}
              </h4>

              <div className="space-y-2.5 text-xs text-rovis-text font-medium">
                <div className="flex justify-between py-1.5 border-b border-[#E2D8C6]">
                  <span>1 Gaj (गज़ / Sq. Yard)</span>
                  <span className="font-bold text-rovis-accent">9 Sq.Ft. (वर्ग फीट)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#E2D8C6]">
                  <span>{selectedPlot.size}</span>
                  <span className="font-bold text-rovis-accent">≈ {gajVal} Gaj (गज़)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#E2D8C6]">
                  <span>1 Bigha (Standard UP)</span>
                  <span className="font-bold text-rovis-accent">27,000 Sq.Ft. (~3,000 Gaj)</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span>1 Biswa (Standard UP)</span>
                  <span className="font-bold text-rovis-accent">1,350 Sq.Ft. (150 Gaj)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Transparent Legal Guide */}
        <div id="legal" className="scroll-mt-32 -mx-4 sm:-mx-6 lg:-mx-8">
          <LegalProcessGuide />
        </div>

        {/* Section 6: EMI Calculator */}
        <div id="emi-calculator" className="scroll-mt-32 -mx-4 sm:-mx-6 lg:-mx-8">
          <EmiAndGrowthCalculator />
        </div>

        {/* Section 7: Plot Comparison Matrix */}
        <div className="-mx-4 sm:-mx-6 lg:-mx-8">
          <PlotComparisonMatrix />
        </div>

        {/* Section 8: Vastu Alignment */}
        <div id="vastu-alignment" className="scroll-mt-32 -mx-4 sm:-mx-6 lg:-mx-8">
          <VastuCompassVisualizer />
        </div>

        {/* Section 9: Connectivity & Key Landmarks */}
        <section id="connectivity" className="scroll-mt-32 pt-10 border-t border-rovis-border">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent block mb-2">
              {isHindi ? 'रणनीतिक निकटता' : 'Strategic Transit'}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary">
              {isHindi ? 'प्रमुख शहरों व संस्थानों से सुगम संपर्क' : 'Strategic Connectivity & Vicinity'}
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-rovis-muted">
              {isHindi
                ? 'दैनिक आवश्यकताओं, स्कूलों, रेलवे स्टेशन और शहर के केंद्र तक तीव्र व सुगम आवागमन।'
                : 'Positioned to provide peaceful suburban living while maintaining rapid daily transit to Prayagraj commercial cores.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.connectivity.map((conn) => (
              <div
                key={conn.landmark}
                className="p-5 rounded-2xl bg-white border border-rovis-border shadow-xs hover:shadow-md transition-shadow flex items-center justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent">
                    {conn.type}
                  </span>
                  <h4 className="text-sm font-bold text-rovis-primary mt-0.5">
                    {conn.landmark}
                  </h4>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-rovis-gold-light text-rovis-accent font-mono text-xs font-bold whitespace-nowrap">
                  {conn.distance}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 10: Gallery */}
        <section id="gallery" className="scroll-mt-32 pt-10 border-t border-rovis-border">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent block mb-2">
              {isHindi ? 'छायाचित्र गैलरी' : 'Visual Showcase'}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary">
              {isHindi ? 'रोविस रॉयल सिटी गैलरी' : 'Project Gallery & Actual Views'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.gallery.map((item, index) => (
              <div
                key={item.url}
                onClick={() => handleOpenLightbox(index)}
                className="group relative rounded-3xl overflow-hidden bg-white border border-rovis-border shadow-xs hover:shadow-xl transition-all cursor-pointer aspect-4/3"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase font-bold text-rovis-champagne">{item.category}</span>
                  <h4 className="font-serif text-base font-bold mt-0.5">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={project.gallery}
        currentIndex={lightboxIndex}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : project.gallery.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < project.gallery.length - 1 ? prev + 1 : 0))}
      />
    </div>
  );
}
