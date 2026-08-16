import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Users, Compass, Star } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function TrustStrip() {
  const { t, isHindi } = useLanguage();

  const trustMetrics = [
    {
      label: t('stats.establishedLabel', 'Year Established'),
      hindiLabel: 'स्थापना वर्ष',
      value: '2016',
      sub: t('stats.establishedSub', 'Over 8+ Years Serving Prayagraj'),
      icon: Award,
    },
    {
      label: t('stats.ratingLabel', 'Google Customer Rating'),
      hindiLabel: 'गूगल ग्राहक रेटिंग',
      value: '4.8★',
      sub: t('stats.ratingSub', 'Verified by 10+ Satisfied Families'),
      icon: Star,
    },
    {
      label: t('stats.trustLabel', 'Customer Trust'),
      hindiLabel: 'ग्राहक विश्वास',
      value: '100%',
      sub: t('stats.trustSub', 'Surveyor-Verified Demarcations'),
      icon: ShieldCheck,
    },
    {
      label: t('stats.focusLabel', 'Regional Focus'),
      hindiLabel: 'क्षेत्रीय विशेषज्ञता',
      value: 'Naini, UP',
      sub: t('stats.focusSub', 'South Prayagraj Growth Corridor'),
      icon: Compass,
    },
  ];

  return (
    <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-xl border border-rovis-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-rovis-border transition-colors">
        {trustMetrics.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 sm:p-7 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-rovis-gold-light flex items-center justify-center text-rovis-accent">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary flex items-baseline">
                  {item.value}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-rovis-text">
                  {isHindi ? item.hindiLabel : item.label}
                </p>
                <p className="text-[11px] text-rovis-muted mt-0.5">
                  {item.sub}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
