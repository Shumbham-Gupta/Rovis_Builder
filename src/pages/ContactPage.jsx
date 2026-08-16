import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { siteData } from '../data/siteData';
import ContactSplit from '../sections/home/ContactSplit';
import { useLanguage } from '../context/LanguageContext';

export default function ContactPage() {
  const { isHindi } = useLanguage();

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg transition-colors">
      {/* Hero Header in Warm Luminous Light Luxury */}
      <section className="relative py-20 bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary overflow-hidden border-b border-[#E2D8C6]">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
            alt="Rovis Office Prayagraj"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-rovis-accent/30 shadow-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'कार्यालय एवं पूछताछ' : 'Office & Inquiries'}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-rovis-primary leading-tight">
            {isHindi ? 'रोविस परामर्श टीम से' : 'CONNECT WITH'} <br />
            <span className="gold-gradient-text italic font-normal">
              {isHindi ? 'सीधा संपर्क स्थापित करें।' : 'ROVIS ADVISORY.'}
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-rovis-muted font-normal leading-relaxed">
            {isHindi
              ? 'नैनी, प्रयागराज स्थित हमारे पंजीकृत कार्यालय में व्यक्तिगत परामर्श, दस्तावेज सत्यापन एवं साइट विजिट हेतु पधारें।'
              : 'Our team is available at our ADA Colony office in Naini for personalized consultations, documentation guidance, and on-site visits.'}
          </p>
        </div>
      </section>

      {/* Main Split Section with Interactive Form & Map */}
      <ContactSplit />

      {/* Interactive Google Map Embed Full Width */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-white rounded-3xl border border-rovis-border p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-rovis-border gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                {isHindi ? 'पंजीकृत भौतिक कार्यालय पता' : 'Physical Office Location'}
              </span>
              <h3 className="font-serif text-2xl font-bold text-rovis-primary mt-1">
                {isHindi ? 'शॉप नं. 18, कमर्शियल कॉम्प्लेक्स, एडीए कॉलोनी, नैनी' : 'Shop No. 18, Commercial Complex, ADA Colony, Naini'}
              </h3>
              <p className="text-xs text-rovis-muted mt-1">
                {siteData.contact.address.landmark} • {siteData.contact.address.city}, {siteData.contact.address.state} - {siteData.contact.address.pincode}
              </p>
            </div>

            <a
              href={siteData.contact.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rovis-gold-light text-rovis-accent hover:bg-rovis-accent hover:text-white text-xs font-bold uppercase tracking-wider transition-colors border border-rovis-accent/30"
            >
              <span>{isHindi ? 'गूगल मैप्स पर रास्ता देखें' : 'Get Directions on Maps'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-96 w-full border border-rovis-border">
            <iframe
              title="Rovis Builder Office Map"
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
