import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Home,
  Users,
  Compass,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

const iconMap = {
  MapPin,
  Home,
  Users,
  Compass,
  ShieldCheck,
  TrendingUp
};

export default function WhyRovis() {
  const { isHindi } = useLanguage();

  return (
    <section id="why-rovis" className="py-24 bg-[#F8F5EE] text-rovis-primary relative overflow-hidden border-y border-[#E9E2D4]">
      {/* Subtle Warm Background Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-rovis-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-rovis-terracotta/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-0.5 w-6 bg-rovis-accent" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'हमारे मुख्य सिद्धांत • विश्वसनीयता' : 'Our Core Principles & Ethics'}
            </span>
            <span className="h-0.5 w-6 bg-rovis-accent" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-rovis-primary">
            {isHindi ? 'रोविस ही क्यों चुनें?' : 'WHY CHOOSE ROVIS?'}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-rovis-muted font-normal leading-relaxed max-w-2xl mx-auto">
            {isHindi
              ? 'हम पूर्ण पारदर्शिता, प्रमाणित भूलेख खसरा मिलान एवं रणनीतिक स्थान चयन के सिद्धांत पर कार्य करते हैं — ताकि आपका निवेश सदियों तक सुरक्षित रहे।'
              : 'We operate on a philosophy of complete transparency, verified land titles, and strategic selection — ensuring your real estate investment stands on unshakeable ground.'}
          </p>
        </div>

        {/* 6 Interactive Cards Grid in Warm Light Luxury */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteData.whyChooseUs.map((item, idx) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-8 rounded-3xl bg-white border border-[#E6DEC $\rightarrow$ #E2D8C6] hover:border-rovis-accent transition-all duration-300 hover:-translate-y-1 shadow-xs hover:shadow-xl overflow-hidden"
              >
                {/* Top Subtle Number / Accent */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-rovis-gold-light text-rovis-accent flex items-center justify-center group-hover:bg-rovis-accent group-hover:text-white transition-all duration-300 shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-serif text-2xl font-bold text-gray-300 group-hover:text-rovis-accent transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-accent block mb-1">
                  {item.shortTitle}
                </span>

                <h3 className="font-serif text-xl font-bold text-rovis-primary group-hover:text-rovis-accent transition-colors">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-rovis-muted leading-relaxed">
                  {item.description}
                </p>

                {/* Subtle Hover Indicator */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>{isHindi ? 'प्रमाणित मानक' : 'Verified Standard'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
