import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Maximize2,
  Calendar,
  Grid,
  Trees,
  Compass,
  Sun
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { siteData } from '../../data/siteData';

export default function FeaturedProject() {
  const { openEnquiry, openSiteVisit } = useModal();
  const { t, isHindi } = useLanguage();
  const project = siteData.projects[0]; // Rovis Royal City

  return (
    <section id="featured-project" className="py-20 lg:py-28 bg-rovis-bg dark:bg-[#070D14] transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                {t('featured.eyebrow', 'Our Signature Development • नैनी, प्रयागराज')}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
              {t('featured.title', 'ROVIS ROYAL CITY')}
            </h2>
            <p className="text-sm text-rovis-muted mt-2">
              {t('featured.subtitle', 'Naini, Prayagraj • Planned Vastu-Compliant Plotted Residential Enclave')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/projects/rovis-royal-city"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rovis-accent hover:text-rovis-primary dark:hover:text-white transition-colors group"
            >
              <span>{isHindi ? 'विस्तृत माइक्रोसाइट देखें' : 'Explore Dedicated Microsite'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Featured Project Showcase Container */}
        <div className="bg-white dark:bg-[#0F1722] rounded-3xl border border-rovis-border dark:border-gray-800 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Big Project Photo */}
          <div className="lg:col-span-7 relative group">
            <img
              src={project.heroImage}
              alt="Rovis Royal City Naini"
              className="w-full h-full min-h-[380px] sm:min-h-[480px] lg:min-h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

            {/* Badges on image */}
            <div className="absolute top-6 left-6 flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-rovis-accent text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                {isHindi ? 'प्रमुख आवासीय कॉलोनी' : 'Signature Plotted Enclave'}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium tracking-wider border border-white/20">
                Naini, Prayagraj
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-amber-500/90 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-md flex items-center gap-1">
                <Sun className="w-3 h-3" /> {isHindi ? 'वास्तु-सम्मत प्लॉट' : 'Vastu Aligned'}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="font-serif text-2xl sm:text-3xl font-bold">
                {t('featured.quote', '"Your space to build what comes next."')}
              </p>
              <p className="text-xs text-gray-300 mt-1">
                {t('featured.tagline', 'Thoughtfully sized plots (111 Gaj to 222+ Gaj) with planned 30ft & 25ft avenues.')}
              </p>
            </div>
          </div>

          {/* Right Column: Project Details & Quick Specs with Gaj conversions */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-rovis-border dark:border-gray-800">
                <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                  {t('featured.overviewTitle', 'Project Overview')}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {t('featured.bookingBadge', 'Booking Open • भूखंड उपलब्ध')}
                </span>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-rovis-muted leading-relaxed">
                {isHindi
                  ? 'रोविस रॉयल सिटी नैनी के तीव्र विकासशील आवासीय क्षेत्र में स्थित है। यह चौड़ी आंतरिक सड़कों, स्पष्ट सीमांकन और प्रयागराज मुख्य शहर से सुगम संपर्क के साथ शांतिपूर्ण जीवन हेतु तैयार की गई है।'
                  : 'Rovis Royal City is thoughtfully situated in the high-growth residential belt of Naini. Engineered for peaceful independent living, clear demarcations, wide internal roads, and excellent daily connectivity to Prayagraj city center.'}
              </p>

              {/* Plot Configurations Matrix with Gaj Units */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary dark:text-gray-200">
                    {t('featured.sizesTitle', 'Plot Sizes (Sq.Ft. & Gaj)')}
                  </h4>
                  <span className="text-[11px] text-rovis-accent font-semibold">1 Gaj ≈ 9 Sq.Ft. (1 गज़ = 9 वर्ग फीट)</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {project.plotSizes.map((plot) => (
                    <div
                      key={plot.label}
                      className="p-3 rounded-xl bg-rovis-bg dark:bg-[#16202E] border border-rovis-border dark:border-gray-800"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-rovis-primary dark:text-white">
                          {plot.size}
                        </span>
                        <span className="text-[10px] text-rovis-accent font-bold bg-rovis-gold-light dark:bg-rovis-accent/15 px-1.5 py-0.5 rounded">
                          {plot.gaj}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-rovis-muted mt-1">
                        <span>{plot.dimensions}</span>
                        <span className="text-[10px]">{plot.label.split(' ')[0]}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features List */}
              <div className="mt-6 space-y-2.5 text-xs text-rovis-text dark:text-gray-300">
                <div className="flex items-center gap-2.5">
                  <Grid className="w-4 h-4 text-rovis-accent" />
                  <span>{isHindi ? 'मौके पर तत्काल पक्की पैमाइश एवं सीमांकन' : 'Immediate on-ground plot boundary demarcation (पक्की पैमाइश)'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Compass className="w-4 h-4 text-rovis-accent" />
                  <span>{isHindi ? 'रीवा रोड एवं एडीए कॉलोनी मुख्य बाजार से सुगम संपर्क' : 'Direct connectivity to Rewa Road & ADA Colony market'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>{isHindi ? 'सूर्य के प्रकाश से परिपूर्ण पूर्व एवं उत्तर मुखी भूखंड' : 'Auspicious East & North facing plots with abundant sunlight'}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 pt-6 border-t border-rovis-border dark:border-gray-800 flex flex-col sm:flex-row gap-3">
              <Link
                to="/projects/rovis-royal-city"
                className="flex-1 py-3 px-4 rounded-xl bg-rovis-primary hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-1.5"
              >
                <span>{t('featured.viewDetails', 'View Full Details')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <button
                onClick={() => openSiteVisit(project)}
                className="flex-1 py-3 px-4 rounded-xl bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{t('featured.bookVisit', 'Book Site Visit')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
