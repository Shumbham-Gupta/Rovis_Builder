import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function TestimonialsSection() {
  const { isHindi } = useLanguage();
  const reviews = siteData.testimonials;
  // Duplicate reviews to create seamless infinite loop
  const marqueeReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section className="py-20 lg:py-28 bg-white transition-colors border-t border-rovis-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'सत्यापित ग्राहक समीक्षाएं' : 'Verified Resident Experiences'}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
              {isHindi ? 'संतुष्ट परिवारों का अटूट भरोसा' : 'TRUSTED BY FAMILIES IN PRAYAGRAJ'}
            </h2>
            <p className="text-xs sm:text-sm text-rovis-muted mt-2 max-w-xl">
              {isHindi
                ? 'प्रयागराज के सम्मानित निवासियों एवं निवेशकों के वास्तविक विचार:'
                : 'Authentic feedback from property owners and families who secured clear-title plots in Naini.'}
            </p>
          </div>

          {/* Aggregate Rating Pill */}
          <div className="bg-[#FAF5EC] p-4 sm:p-5 rounded-3xl border border-[#E2D8C6] flex items-center gap-4 shadow-xs flex-shrink-0">
            <div className="flex flex-col items-center justify-center pr-4 border-r border-[#E2D8C6]">
              <div className="flex items-baseline gap-1 text-2xl font-serif font-bold text-rovis-primary">
                4.8 <span className="text-sm font-normal text-rovis-muted">/ 5</span>
              </div>
              <span className="text-[10px] text-rovis-accent font-bold uppercase tracking-wider mt-0.5">
                Google Rating
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-500 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-rovis-primary flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                10+ {isHindi ? 'सत्यापित गूगल समीक्षाएं' : 'Verified Google Reviews'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Track with Subtle Edge Fades */}
      <div className="relative w-full overflow-hidden">
        {/* Left and Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Scrolling Strip Row */}
        <div className="animate-marquee py-3 flex gap-6">
          {marqueeReviews.map((testi, idx) => (
            <div
              key={`${testi.id}-${idx}`}
              className="w-[320px] sm:w-[380px] flex-shrink-0 bg-[#F8FAFC] p-6 sm:p-7 rounded-3xl border border-rovis-border shadow-xs hover:shadow-xl hover:border-rovis-accent/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-rovis-accent/30 group-hover:text-rovis-accent transition-colors" />
                </div>

                <p className="text-xs sm:text-sm text-rovis-text leading-relaxed italic">
                  "{testi.quote}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-rovis-border/70 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary group-hover:text-rovis-accent transition-colors">
                    {testi.author}
                  </h4>
                  <p className="text-[11px] text-rovis-muted mt-0.5">
                    {testi.role} • {testi.location}
                  </p>
                </div>
                <span className="text-[10px] font-bold text-rovis-accent bg-rovis-gold-light px-2.5 py-1 rounded-full uppercase border border-rovis-accent/20">
                  {testi.source}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
