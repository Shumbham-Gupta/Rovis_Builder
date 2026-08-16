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

export default function ContactPage() {
  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      {/* Hero Header */}
      <section className="relative py-20 bg-rovis-deep text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
            alt="Rovis Office Prayagraj"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
              Office & Inquiries
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            CONNECT WITH <br />
            <span className="gold-gradient-text italic font-normal">ROVIS ADVISORY.</span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-gray-300 font-light leading-relaxed">
            Our team is available at our ADA Colony office in Naini for personalized consultations, documentation guidance, and on-site visits.
          </p>
        </div>
      </section>

      {/* Main Split Section with Interactive Form & Map */}
      <ContactSplit />

      {/* Interactive Google Map Embed Full Width */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-white dark:bg-[#111622] rounded-3xl border border-rovis-border dark:border-gray-800 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-rovis-border dark:border-gray-800 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                Physical Office Location
              </span>
              <h3 className="font-serif text-2xl font-bold text-rovis-primary dark:text-white mt-1">
                Shop No. 18, Commercial Complex, ADA Colony, Naini
              </h3>
              <p className="text-xs text-rovis-muted mt-1">
                Opposite Mohit Medical Store, Prayagraj, Uttar Pradesh – 211010
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={siteData.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-rovis-primary dark:bg-white text-white dark:text-black hover:bg-black dark:hover:bg-gray-200 text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={`https://wa.me/${siteData.contact.whatsapp.number}?text=${encodeURIComponent('Hello, I am on my way to your Naini office. Please share exact location.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Pin</span>
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-80 sm:h-96 border border-rovis-border dark:border-gray-700">
            <iframe
              title="Rovis Office Google Maps"
              src={siteData.contact.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="filter contrast-[1.05] grayscale-[0.2] dark:invert dark:hue-rotate-180 dark:brightness-90"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
