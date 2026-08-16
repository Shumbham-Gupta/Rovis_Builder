import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Compass,
  Building,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function LocationSection() {
  const [activeTab, setActiveTab] = useState('connectivity');

  const hubs = [
    {
      category: 'Transit & Highways',
      icon: Compass,
      items: [
        { name: 'Rewa Road Arterial Link', desc: 'Direct regional highway connectivity' },
        { name: 'Naini Railway Station', desc: '10 mins transit distance' },
        { name: 'New Yamuna Bridge', desc: '15-18 mins to Prayagraj Civil Lines' },
      ]
    },
    {
      category: 'Education & Institutions',
      icon: GraduationCap,
      items: [
        { name: 'SHUATS University', desc: 'Premier educational hub in Naini' },
        { name: 'Prominent CBSE Schools', desc: 'Reputed convent & public schools nearby' },
        { name: 'Technical & Degree Colleges', desc: 'Active student & academic ecosystem' },
      ]
    },
    {
      category: 'Daily Living & Healthcare',
      icon: HeartPulse,
      items: [
        { name: 'ADA Colony Commercial Complex', desc: 'Retail, markets, & essential stores' },
        { name: 'Multi-specialty Hospitals & Clinics', desc: 'Immediate medical assistance' },
        { name: 'Banks, ATMs & Public Utilities', desc: 'Comprehensive civic infrastructure' },
      ]
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                Strategic Geographic Advantage
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
              A LOCATION WITH <br />
              <span className="gold-gradient-text italic font-normal">ROOM TO GROW.</span>
            </h2>
            <p className="text-sm text-rovis-muted mt-3 max-w-xl">
              Naini, Prayagraj, Uttar Pradesh • Positioned in the prime southern residential expansion corridor with unmatched city connectivity.
            </p>
          </div>

          <Link
            to="/locations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#121721] border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-200 hover:text-rovis-accent text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>Explore All Corridors</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 2-Column Split: Map & Landmarks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Interactive Map Box */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="bg-white dark:bg-[#111622] rounded-2xl border border-rovis-border dark:border-gray-800 p-6 shadow-md flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-rovis-border dark:border-gray-800">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-rovis-accent" />
                    <div>
                      <h4 className="text-sm font-bold text-rovis-primary dark:text-white">
                        Naini & South Prayagraj Belt
                      </h4>
                      <p className="text-[11px] text-rovis-muted">Uttar Pradesh, 211010</p>
                    </div>
                  </div>

                  <a
                    href={siteData.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-rovis-accent hover:underline flex items-center gap-1"
                  >
                    <span>View Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Map Visual Representation Embed / Container */}
                <div className="relative rounded-xl overflow-hidden h-72 sm:h-80 bg-gray-100 dark:bg-gray-800 border border-rovis-border dark:border-gray-700">
                  <iframe
                    title="Rovis Builder Prayagraj Location Map"
                    src={siteData.contact.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="filter contrast-[1.05] grayscale-[0.2] dark:invert dark:hue-rotate-180 dark:brightness-90"
                  />
                  <div className="absolute top-3 left-3 bg-rovis-deep/90 text-white px-3 py-1.5 rounded-lg text-[10px] font-semibold tracking-wider uppercase backdrop-blur-xs border border-white/10">
                    ADA Colony • Naini
                  </div>
                </div>
              </div>

              {/* Office Address Bar */}
              <div className="mt-4 pt-4 border-t border-rovis-border dark:border-gray-800 flex items-center justify-between text-xs text-rovis-muted">
                <span>Rovis Office: Shop No. 18, Commercial Complex</span>
                <span className="font-semibold text-rovis-accent">Naini, Prayagraj</span>
              </div>
            </div>
          </div>

          {/* Right Column: Key Infrastructure Cards */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            {hubs.map((hub) => {
              const Icon = hub.icon;
              return (
                <div
                  key={hub.category}
                  className="bg-white dark:bg-[#111622] rounded-2xl border border-rovis-border dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-rovis-gold-light dark:bg-rovis-accent/10 text-rovis-accent flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-rovis-primary dark:text-white">
                      {hub.category}
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {hub.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-start justify-between py-1.5 border-b border-rovis-border/40 dark:border-gray-800/60 last:border-0"
                      >
                        <div>
                          <span className="text-xs font-semibold text-rovis-text dark:text-gray-200">
                            {item.name}
                          </span>
                          <p className="text-[11px] text-rovis-muted">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
