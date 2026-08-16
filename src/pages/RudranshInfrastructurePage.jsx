import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowLeft,
  Sparkles,
  Phone,
  MessageCircle,
  Building2,
  Compass,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import { useLanguage } from '../context/LanguageContext';

export default function RudranshInfrastructurePage() {
  const { openEnquiry } = useModal();
  const { isHindi } = useLanguage();

  const rudranshData = siteData.projects.find((p) => p.id === 'rudransh-infrastructure') || {
    name: 'M/s Rudransh Infrastructure',
    hindiName: 'म/स रुद्रांश इंफ्रास्ट्रक्चर',
    location: 'Dandi, Rewa Road, Prayagraj',
    fullAddress: '264, Dandi, Rewa Road, Prayagraj, Uttar Pradesh, Bharat – 211008',
    city: 'Prayagraj',
    state: 'Uttar Pradesh',
    country: 'Bharat / India',
    pincode: '211008',
    secondaryPincode: '211007'
  };

  useEffect(() => {
    document.title = 'Rudransh Infrastructure | Dandi, Rewa Road, Prayagraj';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore M/s Rudransh Infrastructure located at Dandi, Rewa Road, Prayagraj, Uttar Pradesh.'
      );
    }
  }, []);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    '264, Dandi, Rewa Road, Prayagraj, Uttar Pradesh 211008'
  )}`;

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg transition-colors">
      {/* 1. Breadcrumbs & Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-rovis-muted">
            <Link to="/" className="hover:text-rovis-accent transition-colors">
              {isHindi ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <Link to="/projects" className="hover:text-rovis-accent transition-colors">
              {isHindi ? 'परियोजनाएं' : 'Projects'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <span className="text-rovis-primary font-bold">
              {rudranshData.name}
            </span>
          </nav>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rovis-muted hover:text-rovis-accent transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>{isHindi ? 'परियोजनाओं पर वापस जाएं' : 'BACK TO PROJECTS'}</span>
          </Link>
        </div>
      </div>

      {/* 2. Project Hero Section */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary border-y border-[#E2D8C6] overflow-hidden">
        {/* Soft Background Architectural Image Overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop"
            alt="Rudransh Infrastructure Dandi Corridor"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-rovis-accent/30 shadow-xs mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-rovis-accent">
              RUDRANSH INFRASTRUCTURE
            </span>
          </motion.div>

          {/* Large Heading (English + Hindi Presentation) */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-rovis-primary leading-tight"
          >
            {rudranshData.name}
          </motion.h1>

          {/* Supporting Hindi Text */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-sans text-xl sm:text-2xl font-bold text-rovis-accent mt-2 tracking-wide font-['Noto_Sans_Devanagari',sans-serif]"
          >
            {rudranshData.hindiName}
          </motion.p>

          {/* Location Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full bg-white/70 border border-[#E2D8C6] text-xs font-bold uppercase tracking-[0.2em] text-rovis-muted"
          >
            <MapPin className="w-3.5 h-3.5 text-rovis-accent" />
            <span>DANDI · REWA ROAD · PRAYAGRAJ</span>
          </motion.div>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-6 text-sm sm:text-base text-rovis-muted max-w-2xl mx-auto leading-relaxed"
          >
            A strategically located development opportunity in Prayagraj, Uttar Pradesh.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => openEnquiry({ name: 'M/s Rudransh Infrastructure (Dandi, Rewa Road)' })}
              className="px-8 py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isHindi ? 'विवरण प्राप्त करें' : 'GET DETAILS'}</span>
            </button>

            <a
              href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
              className="px-8 py-3.5 rounded-full bg-white hover:bg-gray-50 text-rovis-primary border border-[#E2D8C6] text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-xs hover:border-rovis-accent flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-rovis-accent" />
              <span>{isHindi ? 'संपर्क करें' : 'CONTACT US'}</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* 3. Address Display Card & Location Highlight */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Premium Project Location Card */}
          <div className="lg:col-span-5 bg-white p-8 sm:p-10 rounded-3xl border border-rovis-border shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-rovis-accent" />
                <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                  {isHindi ? 'परियोजना स्थल' : 'PROJECT LOCATION'}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-rovis-primary mt-2 mb-6">
                {isHindi ? 'आधिकारिक पता विवरण' : 'Verified Address'}
              </h2>

              {/* Exact Provided Address Display */}
              <div className="p-6 rounded-2xl bg-[#FAF5EC] border border-[#E2D8C6] space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-white text-rovis-accent border border-[#E2D8C6] flex-shrink-0 shadow-2xs mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rovis-accent block mb-1">
                      {isHindi ? 'मुख्य पता' : 'Primary Registered Address'}
                    </span>
                    <p className="font-serif text-base sm:text-lg font-bold text-rovis-primary leading-relaxed whitespace-pre-line">
                      264, Dandi, Rewa Road,{"\n"}
                      Prayagraj, Uttar Pradesh,{"\n"}
                      Bharat – 211008
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2D8C6] flex items-center justify-between text-xs text-rovis-muted">
                  <span>Prayagraj, Uttar Pradesh, India</span>
                  <span className="font-mono text-[11px] font-bold text-rovis-accent">PIN: 211008</span>
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <div className="mt-8 pt-6 border-t border-rovis-border">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-rovis-primary hover:bg-black text-white text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <MapPin className="w-4 h-4 text-rovis-accent" />
                <span>{isHindi ? 'दिशानिर्देश देखें' : 'GET DIRECTIONS'}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Right: Located in Prayagraj Visual & Map Section */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-rovis-border shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-rovis-accent" />
                <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                  {isHindi ? 'प्रयागराज में अवस्थिति' : 'LOCATED IN PRAYAGRAJ'}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-rovis-primary mt-2 mb-4">
                Dandi · Rewa Road Corridor
              </h2>

              <p className="text-xs sm:text-sm text-rovis-muted leading-relaxed mb-6">
                <strong>264, Dandi, Rewa Road, Prayagraj, Uttar Pradesh, Bharat – 211008</strong>
              </p>

              {/* Large Visual Map / Landscape Representation */}
              <div className="relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[300px] border border-[#E2D8C6] group">
                <img
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop"
                  alt="Dandi Rewa Road Prayagraj"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Animated Interactive Map Pin Badge */}
                <div className="absolute bottom-6 left-6 right-6 text-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-rovis-accent text-white flex items-center justify-center shadow-lg animate-bounce">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-white">M/s Rudransh Infrastructure</h4>
                      <p className="text-xs text-rovis-champagne">Dandi, Rewa Road, Prayagraj</p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-mono text-white border border-white/20">
                    211008
                  </span>
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="mt-6 pt-4 border-t border-rovis-border flex items-center gap-2 text-xs text-rovis-muted">
              <Info className="w-4 h-4 text-rovis-accent flex-shrink-0" />
              <span>
                {isHindi
                  ? 'आधिकारिक एवं सत्यापन योग्य विवरण। आगे की जानकारी हेतु हमारी परामर्श डेस्क से संपर्क करें।'
                  : 'Official and verified location data. Contact our advisory desk for development inquiries.'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Structured Information Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-rovis-border shadow-md">
          <div className="flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
              {isHindi ? 'संरचित सूचना तालिका' : 'DEVELOPMENT SPECIFICATIONS'}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#E2D8C6]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-muted block mb-1">
                DEVELOPMENT
              </span>
              <p className="font-serif text-sm sm:text-base font-bold text-rovis-primary leading-snug">
                M/s Rudransh Infrastructure
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#E2D8C6]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-muted block mb-1">
                LOCATION
              </span>
              <p className="font-serif text-sm sm:text-base font-bold text-rovis-primary leading-snug">
                Dandi, Rewa Road
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#E2D8C6]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-muted block mb-1">
                CITY
              </span>
              <p className="font-serif text-sm sm:text-base font-bold text-rovis-primary leading-snug">
                Prayagraj
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#E2D8C6]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-muted block mb-1">
                STATE
              </span>
              <p className="font-serif text-sm sm:text-base font-bold text-rovis-primary leading-snug">
                Uttar Pradesh
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#E2D8C6]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-muted block mb-1">
                COUNTRY
              </span>
              <p className="font-serif text-sm sm:text-base font-bold text-rovis-primary leading-snug">
                Bharat / India
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#E2D8C6]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-muted block mb-1">
                PIN CODE
              </span>
              <p className="font-serif text-sm sm:text-base font-bold text-rovis-primary leading-snug">
                211008
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contact CTA Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#FAF5EC] via-[#F6EFE5] to-[#EAE0CE] p-8 sm:p-14 border-2 border-[#E2D8C6] shadow-xl overflow-hidden text-center">
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rovis-accent/30 shadow-2xs mb-4">
              <Sparkles className="w-3.5 h-3.5 text-rovis-accent" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-rovis-accent">
                {isHindi ? 'परामर्श एवं पूछताछ' : 'OFFICIAL INQUIRY DESK'}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary leading-tight">
              {isHindi
                ? 'रुद्रांश इंफ्रास्ट्रक्चर के बारे में पूछताछ करें?'
                : 'INTERESTED IN RUDRANSH INFRASTRUCTURE?'}
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-rovis-muted leading-relaxed">
              {isHindi
                ? 'परियोजना और उपलब्ध जानकारी के बारे में अधिक जानने के लिए हमारी टीम से संपर्क करें।'
                : 'Get in touch with our team to learn more about the development and available information.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {/* Enquire Now CTA Button */}
              <button
                onClick={() => openEnquiry({ name: 'M/s Rudransh Infrastructure' })}
                className="px-8 py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isHindi ? 'पूछताछ करें' : 'ENQUIRE NOW'}</span>
              </button>

              {/* Call Us CTA Button */}
              <a
                href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
                className="px-8 py-3.5 rounded-full bg-white hover:bg-gray-50 text-rovis-primary border border-rovis-border text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-xs hover:border-rovis-accent flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-rovis-accent" />
                <span>{isHindi ? 'कॉल करें' : 'CALL US'}</span>
              </a>

              {/* WhatsApp CTA Button */}
              <a
                href={`https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(
                  'Hello Rovis Builder, I would like more information regarding M/s Rudransh Infrastructure, Dandi, Rewa Road, Prayagraj.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isHindi ? 'व्हाट्सएप' : 'WHATSAPP'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
