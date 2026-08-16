import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUp,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  MessageCircle,
  ExternalLink,
  Sun
} from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { openEnquiry, openSiteVisit } = useModal();
  const { t, isHindi } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F4EFE6] text-rovis-primary pt-16 lg:pt-20 pb-24 sm:pb-12 border-t border-[#E2D8C6] relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-rovis-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-rovis-terracotta/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Callout / Brand Banner */}
        <div className="pb-12 mb-12 border-b border-[#E2D8C6] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-serif text-3xl sm:text-4xl font-bold tracking-[0.2em] uppercase text-rovis-primary">
                ROVIS
              </span>
              <span className="w-2 h-2 rounded-full bg-rovis-accent inline-block" />
              <span className="text-xs text-rovis-accent font-semibold tracking-widest pl-2 border-l border-[#D6CBB8]">
                {siteData.company.hindiTagline}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-rovis-muted uppercase">
              {isHindi ? 'बिल्डर एंड डेवलपर्स प्रा. लि. • प्रयागराज' : 'Builder & Developers Pvt. Ltd. • Prayagraj'}
            </p>
            <p className="text-rovis-muted text-xs sm:text-sm mt-2 max-w-xl leading-relaxed">
              {t('footer.desc', 'Thoughtfully planned, Vastu-harmonious residential plots and property solutions in Prayagraj.')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openSiteVisit()}
              className="px-6 py-3 rounded-full bg-white hover:bg-gray-50 text-rovis-primary text-xs font-bold tracking-wider uppercase transition-colors border border-[#E2D8C6] shadow-xs cursor-pointer"
            >
              {isHindi ? 'साइट विजिट बुक करें' : 'Book Site Visit'}
            </button>
            <button
              onClick={() => openEnquiry()}
              className="px-6 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> {t('nav.enquireNow', 'Enquire Now')}
            </button>
          </div>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-14 border-b border-[#E2D8C6]">
          {/* Column 1: Company */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-rovis-accent mb-5 flex items-center gap-1.5">
              <span>{t('footer.companyCol', 'Company')}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rovis-accent" />
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <Link to="/about" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'संस्था का परिचय (About Rovis)' : 'About Rovis'}
                </Link>
              </li>
              <li>
                <a href="/#why-rovis" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'रोविस ही क्यों (Why Rovis)' : 'Why Choose Rovis'}
                </a>
              </li>
              <li>
                <Link to="/about#milestones" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'विकास यात्रा (Milestones)' : 'Company Milestones'}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'कार्यालय एवं संपर्क (Contact)' : 'Office & Contact'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Developments */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-rovis-accent mb-5 flex items-center gap-1.5">
              <span>{t('footer.devCol', 'Developments')}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rovis-accent" />
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <Link to="/projects/rovis-royal-city" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  Rovis Royal City (111-222+ Gaj)
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'वास्तु-सम्मत आवासीय भूखंड' : 'Vastu-Aligned Residential Plots'}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'आगामी आवासीय योजनाएं' : 'Upcoming Plotted Phases'}
                </Link>
              </li>
              <li>
                <button
                  onClick={() => openSiteVisit()}
                  className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group text-left cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'नि:शुल्क स्थल निरीक्षण' : 'Free Site Inspection'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Explore & Locations */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-rovis-accent mb-5 flex items-center gap-1.5">
              <span>{t('footer.exploreCol', 'Explore Prayagraj')}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rovis-accent" />
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <Link to="/locations" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'नैनी ग्रोथ कॉरिडोर' : 'Naini Growth Corridor'}
                </Link>
              </li>
              <li>
                <Link to="/locations" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'मुंगारी एवं रीवा रोड विस्तार' : 'Mungari Expansion Zone'}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-rovis-muted hover:text-rovis-accent transition-colors flex items-center gap-1.5 group">
                  <ChevronRight className="w-3 h-3 text-rovis-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isHindi ? 'प्रोजेक्ट गैलरी एवं पैमाइश' : 'Project Gallery & Plots'}
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteData.contact.whatsapp.number}?text=${encodeURIComponent(siteData.contact.whatsapp.defaultMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:text-[#1ebe5d] font-medium transition-colors flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Direct Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-rovis-accent mb-5 flex items-center gap-1.5">
              <span>{t('footer.officeCol', 'Registered Office')}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rovis-accent" />
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-rovis-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rovis-accent flex-shrink-0 mt-1" />
                <p className="leading-relaxed text-xs">
                  {siteData.contact.address.fullAddress}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-rovis-accent flex-shrink-0" />
                <a
                  href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
                  className="hover:text-rovis-accent transition-colors font-medium text-xs sm:text-sm text-rovis-primary"
                >
                  {siteData.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-rovis-accent flex-shrink-0" />
                <a
                  href={`mailto:${siteData.contact.email}`}
                  className="hover:text-rovis-accent transition-colors text-xs text-rovis-primary"
                >
                  {siteData.contact.email}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={siteData.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-rovis-accent hover:underline"
                >
                  <span>{isHindi ? 'गूगल मैप्स पर देखें' : 'Open in Google Maps'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory & Project Disclaimer Notice */}
        <div className="py-6 border-b border-[#E2D8C6] text-[11px] leading-relaxed text-rovis-muted flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-rovis-accent flex-shrink-0 mt-0.5" />
          <p>
            <span className="text-rovis-primary font-bold">{isHindi ? 'वैधानिक सूचना एवं स्पष्टीकरण' : siteData.disclaimer.title}: </span>
            {isHindi
              ? 'वेबसाइट पर प्रदर्शित सभी लेआउट, योजनाएं एवं विवरण सूचनात्मक उद्देश्य हेतु हैं। वास्तविक ऑन-ग्राउंड सत्यापन एवं रजिस्ट्री दस्तावेज वैधानिक रूप से बाध्यकारी होंगे।'
              : siteData.disclaimer.text}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-rovis-muted">
          <p>© {new Date().getFullYear()} {isHindi ? 'रोविस बिल्डर एंड डेवलपर्स प्रा. लि. • सर्वाधिकार सुरक्षित।' : 'Rovis Builder & Developers Pvt. Ltd. • All rights reserved.'}</p>

          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-rovis-accent transition-colors">
              {t('footer.privacy', 'Privacy Policy')}
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-rovis-accent transition-colors">
              {t('footer.terms', 'Terms & Conditions')}
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="flex items-center gap-1.5 text-xs font-bold text-rovis-accent hover:text-rovis-primary transition-colors group cursor-pointer"
          >
            <span>{t('footer.backToTop', 'Back to top')}</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
