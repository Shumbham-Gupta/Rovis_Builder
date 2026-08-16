import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Star, MapPin, Building } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

function CounterItem({ stat, index, label, description }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState(0);

  const numericValue = parseInt(stat.value, 10);
  const isNumeric = !isNaN(numericValue);

  useEffect(() => {
    if (isInView && isNumeric) {
      let start = 0;
      const end = numericValue;
      const duration = 1500;
      const stepTime = 25;
      const totalSteps = duration / stepTime;
      const stepIncrement = (end - start) / totalSteps;

      const timer = setInterval(() => {
        start += stepIncrement;
        if (start >= end) {
          setDisplayValue(end);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, numericValue, isNumeric]);

  const icons = [Award, Star, MapPin, Building];
  const Icon = icons[index % icons.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="flex flex-col items-center sm:items-start p-6 text-center sm:text-left relative group"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-rovis-gold-light/60 dark:bg-rovis-accent/10 flex items-center justify-center text-rovis-accent">
          <Icon className="w-5 h-5" />
        </div>
        <div className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white flex items-baseline">
          {isNumeric ? displayValue : stat.value}
          <span className="text-rovis-accent ml-0.5">{stat.suffix}</span>
        </div>
      </div>
      <p className="text-xs font-semibold uppercase tracking-widest text-rovis-text dark:text-gray-200">
        {label}
      </p>
      <p className="text-xs text-rovis-muted mt-1 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export default function TrustStrip() {
  const { t } = useLanguage();

  const statsKeys = [
    { labelKey: 'trust.established', descKey: 'trust.establishedDesc' },
    { labelKey: 'trust.rating', descKey: 'trust.ratingDesc' },
    { labelKey: 'trust.clients', descKey: 'trust.clientsDesc' },
    { labelKey: 'trust.focus', descKey: 'trust.focusDesc' },
  ];

  return (
    <section className="relative -mt-8 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white dark:bg-[#111622] rounded-2xl shadow-xl border border-rovis-border dark:border-gray-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-rovis-border dark:divide-gray-800 transition-colors">
        {siteData.stats.map((stat, idx) => (
          <CounterItem
            key={stat.label}
            stat={stat}
            index={idx}
            label={t(statsKeys[idx]?.labelKey, stat.label)}
            description={t(statsKeys[idx]?.descKey, stat.description)}
          />
        ))}
      </div>
    </section>
  );
}
