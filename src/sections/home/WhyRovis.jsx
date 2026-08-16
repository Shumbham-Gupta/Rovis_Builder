import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Home,
  Users,
  Compass,
  ShieldCheck,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { siteData } from '../../data/siteData';

const iconMap = {
  MapPin,
  Home,
  Users,
  Compass,
  ShieldCheck,
  TrendingUp
};

export default function WhyRovis() {
  return (
    <section id="why-rovis" className="py-24 bg-[#070A0F] text-white relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-rovis-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-rovis-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-0.5 w-6 bg-rovis-accent" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
              Our Core Principles
            </span>
            <span className="h-0.5 w-6 bg-rovis-accent" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            WHY CHOOSE ROVIS?
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
            We operate on a philosophy of complete transparency, verified land titles, and strategic selection — ensuring your real estate investment stands on unshakeable ground.
          </p>
        </div>

        {/* 6 Interactive Cards Grid */}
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
                className="group relative p-8 rounded-2xl bg-[#0D121B] border border-white/10 hover:border-rovis-accent/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl overflow-hidden"
              >
                {/* Top Subtle Number / Accent */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-rovis-champagne group-hover:bg-rovis-accent group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-serif text-xl font-bold text-gray-600 group-hover:text-rovis-accent transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-accent block mb-1">
                  {item.shortTitle}
                </span>

                <h3 className="font-serif text-xl font-bold text-white group-hover:text-rovis-champagne transition-colors">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {item.description}
                </p>

                {/* Subtle Hover Indicator */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-semibold text-rovis-champagne opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Verified Standard</span>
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
