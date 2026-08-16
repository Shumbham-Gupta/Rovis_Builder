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
import { useLanguage } from '../../context/LanguageContext';

export default function LocationSection() {
  const { isHindi } = useLanguage();

  const hubs = [
    {
      category: isHindi ? 'मार्ग एवं हाईवे कनेक्टिविटी' : 'Transit & Highways',
      icon: Compass,
      items: [
        { name: isHindi ? 'रीवा रोड मुख्य संपर्क मार्ग' : 'Rewa Road Arterial Link', desc: isHindi ? 'प्रमुख राष्ट्रीय राजमार्ग से सीधा संपर्क' : 'Direct regional highway connectivity' },
        { name: isHindi ? 'नैनी रेलवे स्टेशन' : 'Naini Railway Station', desc: isHindi ? 'मात्र 10 मिनट की दूरी' : '10 mins transit distance' },
        { name: isHindi ? 'न्यू यमुना ब्रिज' : 'New Yamuna Bridge', desc: isHindi ? 'सिविल लाइंस व मुख्य शहर 15-18 मिनट' : '15-18 mins to Prayagraj Civil Lines' },
      ]
    },
    {
      category: isHindi ? 'शिक्षा एवं प्रमुख संस्थान' : 'Education & Institutions',
      icon: GraduationCap,
      items: [
        { name: isHindi ? 'शुआट्स (SHUATS) यूनिवर्सिटी' : 'SHUATS University', desc: isHindi ? 'नैनी का प्रतिष्ठित विश्वविद्यालय' : 'Premier educational hub in Naini' },
        { name: isHindi ? 'प्रमुख सीबीएसई एवं कॉन्वेंट स्कूल' : 'Prominent CBSE Schools', desc: isHindi ? 'निकटवर्ती प्रतिष्ठित विद्यालय' : 'Reputed convent & public schools nearby' },
        { name: isHindi ? 'डिग्री एवं तकनीकी कॉलेज' : 'Technical & Degree Colleges', desc: isHindi ? 'सक्रिय शैक्षिक वातावरण' : 'Active student & academic ecosystem' },
      ]
    },
    {
      category: isHindi ? 'दैनिक सुविधाएं व स्वास्थ्य सेवाएं' : 'Daily Living & Healthcare',
      icon: HeartPulse,
      items: [
        { name: isHindi ? 'एडीए कॉलोनी कमर्शियल कॉम्प्लेक्स' : 'ADA Colony Commercial Complex', desc: isHindi ? 'दुकानें, बाजार एवं दैनिक आवश्यकताएं' : 'Retail, markets, & essential stores' },
        { name: isHindi ? 'मल्टी-स्पेशियलिटी अस्पताल व क्लीनिक' : 'Multi-specialty Hospitals & Clinics', desc: isHindi ? 'त्वरित आपातकालीन व चिकित्सा सेवा' : 'Immediate medical assistance' },
        { name: isHindi ? 'बैंक, एटीएम व नागरिक सेवाएं' : 'Banks, ATMs & Public Utilities', desc: isHindi ? 'सुदृढ़ नागरिक आधारभूत ढांचा' : 'Comprehensive civic infrastructure' },
      ]
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-rovis-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'रणनीतिक भौगोलिक लाभ' : 'Strategic Geographic Advantage'}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
              {isHindi ? 'तीव्र विकासशील एवं' : 'A LOCATION WITH'} <br />
              <span className="gold-gradient-text italic font-normal">
                {isHindi ? 'सुगम संपर्क वाला क्षेत्र।' : 'ROOM TO GROW.'}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-rovis-muted mt-3 max-w-xl leading-relaxed">
              {isHindi
                ? 'नैनी, प्रयागराज, उत्तर प्रदेश • दक्षिण प्रयागराज के प्रमुख आवासीय विस्तार क्षेत्र में स्थित अद्वितीय कनेक्टिविटी।'
                : 'Naini, Prayagraj, Uttar Pradesh • Positioned in the prime southern residential expansion corridor with unmatched city connectivity.'}
            </p>
          </div>

          <Link
            to="/locations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-rovis-border text-rovis-text hover:text-rovis-accent hover:border-rovis-accent text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
          >
            <span>{isHindi ? 'सभी कॉरिडोर देखें' : 'Explore All Corridors'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 2-Column Split: Map & Landmarks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Interactive Map Box */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="bg-white rounded-3xl border border-rovis-border p-6 sm:p-8 shadow-md flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-rovis-border">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-rovis-accent" />
                    <div>
                      <h4 className="text-sm font-bold text-rovis-primary">
                        {isHindi ? 'नैनी एवं दक्षिण प्रयागराज क्षेत्र' : 'Naini & South Prayagraj Belt'}
                      </h4>
                      <p className="text-[11px] text-rovis-muted">Uttar Pradesh, 211010</p>
                    </div>
                  </div>

                  <a
                    href={siteData.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-rovis-accent hover:underline flex items-center gap-1"
                  >
                    <span>{isHindi ? 'मानचित्र देखें' : 'View Map'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Map Visual Representation Embed / Container */}
                <div className="relative rounded-2xl overflow-hidden h-72 sm:h-80 bg-gray-50 border border-rovis-border">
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
                  <div className="absolute top-3 left-3 bg-white/95 text-rovis-primary px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase backdrop-blur-xs border border-rovis-border shadow-xs">
                    ADA Colony • Naini
                  </div>
                </div>
              </div>

              {/* Office Address Bar */}
              <div className="mt-4 pt-4 border-t border-rovis-border flex items-center justify-between text-xs text-rovis-muted">
                <span>{isHindi ? 'कार्यालय: शॉप नं. 18, कमर्शियल कॉम्प्लेक्स' : 'Rovis Office: Shop No. 18, Commercial Complex'}</span>
                <span className="font-bold text-rovis-accent">Naini, Prayagraj</span>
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
                  className="bg-white rounded-3xl border border-rovis-border p-6 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-rovis-gold-light text-rovis-accent flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                      {hub.category}
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {hub.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-start justify-between py-1.5 border-b border-rovis-border/50 last:border-0"
                      >
                        <div>
                          <span className="text-xs font-bold text-rovis-text">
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
