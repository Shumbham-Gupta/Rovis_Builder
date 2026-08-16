import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Phone, MessageCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { siteData } from '../../data/siteData';

export default function CtaBanner() {
  const { openSiteVisit, openEnquiry } = useModal();
  const { t, isHindi } = useLanguage();

  return (
    <section className="py-20 bg-rovis-deep text-white relative overflow-hidden">
      {/* Background Graphic Overlays */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#B89B5E_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-rovis-accent/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-rovis-champagne" />
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
            {t('cta.eyebrow', 'Ready to Take the Next Step?')}
          </span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
          {t('cta.headline1', 'FIND A PLACE WORTH')} <br />
          <span className="gold-gradient-text italic font-normal">
            {t('cta.headline2', 'BUILDING YOUR FUTURE ON.')}
          </span>
        </h2>

        <p className="mt-5 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
          {t('cta.subheadline', 'Schedule an on-ground site visit with our property experts to explore plot orientations, road layouts, and nearby growth hubs in Naini, Prayagraj.')}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => openSiteVisit()}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>{t('cta.bookVisitBtn', 'Book A Free Site Visit')}</span>
          </button>

          <a
            href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 backdrop-blur-sm border border-white/20 flex items-center justify-center gap-2.5"
          >
            <Phone className="w-4 h-4 text-rovis-champagne" />
            <span>{isHindi ? 'कॉल करें' : 'Call'}: {siteData.contact.phoneDisplay}</span>
          </a>

          <a
            href={`https://wa.me/${siteData.contact.whatsapp.number}?text=${encodeURIComponent(siteData.contact.whatsapp.defaultMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t('cta.whatsappBtn', 'WhatsApp Us')}</span>
          </a>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-rovis-accent" />
            <span>{t('cta.trustDirect', 'Direct Developer Transparency')}</span>
          </div>
          <span>•</span>
          <span>{t('cta.trustNoObligation', 'No Obligation Guided Tour')}</span>
        </div>
      </div>
    </section>
  );
}
