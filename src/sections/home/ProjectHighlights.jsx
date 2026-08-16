import React from 'react';
import { motion } from 'framer-motion';
import {
  Grid,
  Car,
  Trees,
  Compass,
  Zap,
  MapPin,
  ShieldCheck,
  Award
} from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

const iconMap = {
  Grid,
  Car,
  Compass,
  Trees,
  MapPin,
  Zap
};

export default function ProjectHighlights() {
  const { isHindi } = useLanguage();
  const project = siteData.projects[0];

  return (
    <section className="py-20 bg-white transition-colors border-t border-rovis-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-0.5 w-6 bg-rovis-accent" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'योजना की विशेषताएं • बुनियादी ढांचा' : 'Enclave Infrastructure & Planning'}
            </span>
            <span className="h-0.5 w-6 bg-rovis-accent" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary tracking-tight">
            {isHindi ? 'रोविस रॉयल सिटी की प्रमुख विशेषताएं' : 'INFRASTRUCTURE DESIGNED FOR LIFE'}
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-rovis-muted max-w-2xl mx-auto leading-relaxed">
            {isHindi
              ? 'चौड़ी आंतरिक सड़कों से लेकर पक्की पैमाइश और हरित वातावरण तक — हर पहलू को दीर्घकालिक पारिवारिक सुरक्षा को ध्यान में रखकर तैयार किया गया है।'
              : 'From wide asphalt avenue roads to on-ground boundary demarcation and natural green buffers, every facet is engineered for enduring peace of mind.'}
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.highlights.map((hl, idx) => {
            const Icon = iconMap[hl.icon] || ShieldCheck;
            return (
              <motion.div
                key={hl.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-7 rounded-3xl bg-[#F8FAFC] border border-rovis-border hover:border-rovis-accent transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-2xl bg-rovis-gold-light text-rovis-accent flex items-center justify-center group-hover:bg-rovis-accent group-hover:text-white transition-colors duration-300 shadow-xs mb-5">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-serif text-lg font-bold text-rovis-primary group-hover:text-rovis-accent transition-colors">
                  {hl.title}
                </h3>

                <p className="mt-2.5 text-xs text-rovis-muted leading-relaxed">
                  {hl.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
