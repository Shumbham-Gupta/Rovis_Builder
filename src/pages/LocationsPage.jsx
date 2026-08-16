import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Compass,
  Building,
  TrendingUp,
  CheckCircle2,
  ExternalLink,
  Clock,
  Car,
  Calendar,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import { useLanguage } from '../context/LanguageContext';

const fallbackImages = {
  'naini-corridor': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
  'mungari-expansion': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop'
};

export default function LocationsPage() {
  const { openSiteVisit, openEnquiry } = useModal();
  const { t, isHindi } = useLanguage();
  const [imageErrors, setImageErrors] = useState({});

  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      {/* Hero Header */}
      <section className="relative py-20 bg-rovis-deep text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
            alt="Prayagraj Growth Corridors"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
              {isHindi ? 'भौगोलिक लाभ • प्रयागराज' : 'Geographic Advantage • Prayagraj'}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            {isHindi ? 'रणनीतिक विकास कॉरिडोर' : 'STRATEGIC CORRIDORS'} <br />
            <span className="gold-gradient-text italic font-normal">
              {isHindi ? 'तीव्र विस्तार एवं निवेश का अवसर।' : 'WITH ROOM TO GROW.'}
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-gray-300 font-light leading-relaxed">
            {isHindi
              ? 'जानिए क्यों दक्षिण प्रयागराज — विशेष रूप से नैनी एवं मुख्य संपर्क मार्ग — आवासीय भूखंडों एवं सुरक्षित भूमि निवेश का सर्वश्रेष्ठ केंद्र है।'
              : 'Understand why southern Prayagraj — anchored by Naini and key arterial highways — is the premier destination for residential land acquisition.'}
          </p>
        </div>
      </section>

      {/* Corridor Profiles */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {siteData.locationsData.map((loc, idx) => {
          const imgSrc = imageErrors[loc.id]
            ? (loc.id === 'naini-corridor'
                ? 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop'
                : 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop')
            : loc.image;

          return (
            <div
              key={loc.id}
              className="bg-white dark:bg-[#111622] rounded-3xl border border-rovis-border dark:border-gray-800 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Image Section */}
              <div className={`lg:col-span-6 relative group min-h-[380px] lg:min-h-[460px] bg-gray-900 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={imgSrc}
                  alt={loc.name}
                  onError={() => handleImageError(loc.id)}
                  className="w-full h-full min-h-[380px] lg:min-h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute top-6 left-6 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-rovis-accent text-white text-[11px] font-bold uppercase tracking-wider shadow">
                    {isHindi ? 'ग्रोथ कॉरिडोर' : 'Growth Corridor'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/60 text-white text-[11px] font-medium backdrop-blur-sm border border-white/20">
                    Prayagraj, UP
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-rovis-champagne">
                    {loc.city}, Uttar Pradesh
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                    {loc.name}
                  </h3>
                </div>
              </div>

              {/* Details Section */}
              <div className={`lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                    {loc.city}, Uttar Pradesh
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-rovis-primary dark:text-white mt-1">
                    {loc.summary}
                  </h3>

                  <p className="mt-4 text-xs sm:text-sm text-rovis-muted leading-relaxed">
                    {loc.description}
                  </p>

                  {/* Key Strengths */}
                  <div className="mt-6 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary dark:text-gray-200">
                      {isHindi ? 'कॉरिडोर की मुख्य विशेषताएं:' : 'Corridor Highlights:'}
                    </h4>
                    {loc.keyStrengths.map((str) => (
                      <div key={str} className="flex items-start gap-2.5 text-xs text-rovis-text dark:text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-rovis-accent flex-shrink-0 mt-0.5" />
                        <span>{str}</span>
                      </div>
                    ))}
                  </div>

                  {/* Distance matrix */}
                  <div className="mt-6 pt-4 border-t border-rovis-border dark:border-gray-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-muted mb-2.5">
                      {isHindi ? 'प्रमुख स्थानों से दूरी:' : 'Transit Distances:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {loc.distanceFromHubs.map((dh) => (
                        <div
                          key={dh.name}
                          className="p-2.5 rounded-lg bg-rovis-bg dark:bg-[#181F2C] border border-rovis-border dark:border-gray-800 text-xs flex justify-between items-center"
                        >
                          <span className="text-rovis-text dark:text-gray-300 truncate mr-2">{dh.name}</span>
                          <span className="font-bold text-rovis-accent whitespace-nowrap">{dh.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-rovis-border dark:border-gray-800 flex gap-3">
                  <button
                    onClick={() => openSiteVisit({ name: `${loc.name} Area Tour` })}
                    className="flex-1 py-3 px-4 rounded-xl bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors shadow-sm cursor-pointer"
                  >
                    {isHindi ? 'क्षेत्र का भ्रमण बुक करें' : 'Book Area Tour'}
                  </button>
                  <button
                    onClick={() => openEnquiry({ name: `${loc.name} Plot Inquiry` })}
                    className="flex-1 py-3 px-4 rounded-xl border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold tracking-wider uppercase text-center transition-colors cursor-pointer"
                  >
                    {isHindi ? 'प्लॉट पूछताछ करें' : 'Enquire Plots'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Interactive Google Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white dark:bg-[#111622] rounded-3xl border border-rovis-border dark:border-gray-800 p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-rovis-border dark:border-gray-800 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                {isHindi ? 'लाइव मानचित्र नेविगेशन' : 'Live Map Navigation'}
              </span>
              <h3 className="font-serif text-2xl font-bold text-rovis-primary dark:text-white mt-0.5">
                {isHindi ? 'नैनी एवं दक्षिण प्रयागराज कॉरिडोर मानचित्र' : 'Naini & South Prayagraj Corridor Map'}
              </h3>
            </div>
            <a
              href={siteData.contact.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rovis-accent/15 text-rovis-accent hover:bg-rovis-accent hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>{isHindi ? 'गूगल मैप्स पर खोलें' : 'Open in Google Maps'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-96 w-full border border-rovis-border dark:border-gray-700">
            <iframe
              title="Rovis Builder Prayagraj Location Map"
              src={siteData.contact.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="filter contrast-[1.05]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
