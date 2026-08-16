import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ShieldCheck, Sparkles } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function TestimonialsSection() {
  const { isHindi } = useLanguage();

  return (
    <section className="py-20 lg:py-28 bg-white transition-colors border-t border-rovis-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'ग्राहक विश्वास एवं अनुभव' : 'Verified Resident Experiences'}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
              {isHindi ? 'संतुष्ट परिवारों का अटूट भरोसा' : 'TRUSTED BY FAMILIES IN PRAYAGRAJ'}
            </h2>
            <p className="text-xs sm:text-sm text-rovis-muted mt-2 max-w-xl">
              {isHindi
                ? 'जानिए क्यों प्रयागराज के निवासी अपनी जमीन की खरीद और निर्माण हेतु रोविस बिल्डर पर पूर्ण भरोसा करते हैं:'
                : 'Read authentic reflections from property owners who acquired clear-title residential plots with Rovis in Naini.'}
            </p>
          </div>

          {/* Aggregate Rating Pill */}
          <div className="bg-rovis-bg p-5 rounded-3xl border border-rovis-border flex items-center gap-5 shadow-xs flex-shrink-0">
            <div className="flex flex-col items-center justify-center pr-4 border-r border-rovis-border">
              <div className="flex items-baseline gap-1 text-2xl font-serif font-bold text-rovis-primary">
                4.8 <span className="text-sm font-normal text-rovis-muted">/ 5</span>
              </div>
              <span className="text-[10px] text-rovis-muted font-bold uppercase tracking-wider mt-0.5">
                Google Rating
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-500 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-rovis-primary">
                10+ {isHindi ? 'सत्यापित गूगल समीक्षाएं' : 'Verified Google Reviews'}
              </span>
            </div>
          </div>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteData.testimonials.map((testi, idx) => (
            <motion.div
              key={testi.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="h-full bg-rovis-bg p-8 rounded-3xl border border-rovis-border flex flex-col justify-between hover:border-rovis-accent/40 transition-colors shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-rovis-accent/40" />
                </div>

                <p className="text-xs sm:text-sm text-rovis-text leading-relaxed italic">
                  "{testi.quote}"
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-rovis-border/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                    {testi.author}
                  </h4>
                  <p className="text-[11px] text-rovis-muted mt-0.5">
                    {testi.role} • {testi.location}
                  </p>
                </div>
                <span className="text-[10px] font-bold text-rovis-accent bg-rovis-gold-light px-2.5 py-1 rounded-full uppercase">
                  {testi.source}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
