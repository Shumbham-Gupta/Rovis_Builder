import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, MapPin, Sparkles, Sun } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function AboutSection() {
  const { t, isHindi } = useLanguage();

  const highlights = isHindi
    ? [
        'प्रयागराज के प्रमुख नैनी कॉरिडोर में स्पष्ट स्वामित्व वाले आवासीय प्लॉट',
        '30 फीट और 25 फीट चौड़ी पक्की सड़कों के साथ पक्की पैमाइश',
        'वास्तु-सम्मत पूर्व एवं उत्तर मुखी (पूर्वाभिमुख एवं उत्तराभिमुख) भूखंड',
        'दाखिल-खारिज और रजिस्ट्री दस्तावेजीकरण में पारदर्शी सहयोग',
        '2016 से स्थापित स्थानीय बाजार में अटूट विश्वसनीयता'
      ]
    : [
        'Specialized residential plotted land in high-growth Naini corridors',
        'Physically demarcated plots with wide 30ft & 25ft internal roads',
        'Vastu-harmonious East and North facing plot alignments',
        'Transparent registry assistance, Dakhil-Kharij guidance & zero ambiguity',
        'Deeply rooted local market expertise in Prayagraj since 2016'
      ];

  return (
    <section className="py-20 lg:py-28 bg-rovis-bg dark:bg-[#070D14] transition-colors overflow-hidden relative">
      {/* Subtle Indian Jali texture in background */}
      <div className="absolute inset-0 bg-jali-pattern opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Architectural Property Image & Traditional Floating Badge */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group border-2 border-rovis-border dark:border-gray-800"
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
                alt="Rovis Architectural Plotted Development"
                className="w-full h-[460px] sm:h-[540px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

              {/* Floating Verified Trust Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 dark:bg-[#0F1722]/95 backdrop-blur-md border border-rovis-accent/30 shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rovis-accent/15 text-rovis-accent flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-rovis-primary dark:text-white">
                      {t('about.standardsTag', 'Rovis Plotted Standards')}
                    </p>
                    <p className="text-[11px] text-rovis-muted">
                      {t('about.standardsSub', 'प्रयागराज की विश्वसनीय भूमि विकास संस्था')}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-rovis-accent bg-rovis-gold-light dark:bg-rovis-accent/10 px-3 py-1 rounded-full uppercase tracking-wider border border-rovis-accent/30">
                  Est. 2016
                </span>
              </div>
            </motion.div>

            {/* Decorative Gold & Terracotta Indian Frame Border Offset */}
            <div className="absolute -bottom-4 -right-4 w-48 h-48 border-2 border-rovis-accent/40 rounded-3xl -z-10 hidden sm:block pointer-events-none" />
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-2 mb-3">
                <span className="h-0.5 w-6 bg-rovis-accent" />
                <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                  {t('about.eyebrow', 'About Rovis • स्थापत्य एवं विश्वास')}
                </span>
              </div>

              {/* Headline */}
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white leading-[1.15]">
                {t('about.heading', 'BUILDING MORE THAN PROPERTY.')} <br />
                <span className="gold-gradient-text italic font-normal">
                  {t('about.headingSub', 'BUILDING GENERATIONAL LEGACIES.')}
                </span>
              </h2>

              {/* Body Text */}
              <p className="mt-6 text-sm sm:text-base text-rovis-muted leading-relaxed">
                {t('about.para1', 'Rovis Builder & Developers Pvt. Ltd. is a Prayagraj-based real-estate development firm focused on residential land, Vastu-compliant plotted layouts, and customized property solutions.')}
              </p>

              <p className="mt-4 text-sm sm:text-base text-rovis-muted leading-relaxed">
                {t('about.para2', 'Grounded in the rich cultural ethos of Prayagraj, our mission is to connect families and discerning investors with clear-title, surveyed plots in strategically expanding corridors — ensuring long-term prosperity, peaceful living, and enduring capital appreciation.')}
              </p>

              {/* Feature Points */}
              <div className="mt-8 space-y-3">
                {highlights.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-rovis-accent flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-rovis-text dark:text-gray-300 font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Link */}
              <div className="mt-10 pt-6 border-t border-rovis-border dark:border-gray-800 flex items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-rovis-primary hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200 text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md group"
                >
                  <span>{t('about.discoverBtn', 'Discover Rovis')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-rovis-accent" />
                </Link>

                <div className="flex items-center gap-2 text-xs text-rovis-muted">
                  <MapPin className="w-4 h-4 text-rovis-accent" />
                  <span>{t('about.basedIn', 'Naini, Prayagraj (U.P.)')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
