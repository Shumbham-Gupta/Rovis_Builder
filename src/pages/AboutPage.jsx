import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  Users,
  Compass,
  CheckCircle2,
  Trees,
  Car,
  FileCheck,
  Building,
  Sparkles,
  MapPin,
  Calendar
} from 'lucide-react';
import { siteData } from '../data/siteData';
import StoryTimeline from '../sections/home/StoryTimeline';
import DevelopmentProgressTracker from '../components/trust/DevelopmentProgressTracker';
import LegalProcessGuide from '../components/trust/LegalProcessGuide';
import { useModal } from '../context/ModalContext';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { openSiteVisit, openEnquiry } = useModal();
  const { isHindi } = useLanguage();

  const coreValues = [
    {
      title: isHindi ? '100% स्पष्ट मालिकाना हक' : '100% Clear-Title Deeds',
      desc: isHindi ? 'प्रत्येक भूखंड का राजस्व रिकॉर्ड, खसरा सत्यापन एवं उप-निबंधक कार्यालय नैनी में प्रत्यक्ष रजिस्ट्री।' : 'Absolute ownership clarity with direct Sub-Registrar registration in Naini and certified mutation records.',
      icon: FileCheck,
    },
    {
      title: isHindi ? 'वास्तविक ऑन-ग्राउंड बुनियादी ढांचा' : 'On-Ground Infrastructure',
      desc: isHindi ? '30 फीट एवं 25 फीट चौड़ी पक्की सड़कें, कंक्रीट पैमाइश पिलर एवं सुव्यवस्थित जल निकासी।' : 'Physical boundary demarcation pillars, wide 30ft asphalt avenues, and organized drainage grids.',
      icon: Building,
    },
    {
      title: isHindi ? 'प्राचीन वास्तु शास्त्र सम्मत' : 'Vastu Shastra Alignment',
      desc: isHindi ? 'सूर्य के प्रकाश एवं सकारात्मक ऊर्जा से भरपूर पूर्व एवं उत्तर मुखी भूखंडों का विशेष नियोजन।' : 'Scientific cardinal orientation maximizing morning solar energy and positive family vibrations.',
      icon: Compass,
    },
    {
      title: isHindi ? 'सदाबहार हरित एवं खुला वातावरण' : 'Generous Green Buffers',
      desc: isHindi ? 'पर्यावरण संरक्षण हेतु वृक्षारोपण, स्वच्छ वायु एवं शांतिपूर्ण आवासीय जीवन।' : 'Dedicated park alignments, perimeter tree-lines, and peaceful suburban ambiance in Prayagraj.',
      icon: Trees,
    },
  ];

  const leadershipPrinciples = [
    {
      title: isHindi ? 'सत्यनिष्ठा एवं ईमानदारी' : 'Integrity & Legal Purity',
      desc: isHindi ? 'हम किसी भी विवादित भूमि पर कार्य नहीं करते। 100% शुद्ध एवं पारदर्शी सौदे हमारी पहचान हैं।' : 'We only develop unencumbered, clear-title parcels with complete documentation presented upfront.',
    },
    {
      title: isHindi ? 'दीर्घकालिक मूल्य सृजन' : 'Generational Value Creation',
      desc: isHindi ? 'प्रयागराज के दक्षिण विकास क्षेत्र में स्थित भूखंड जो भविष्य में आपके परिवार की अमूल्य पूंजी बनते हैं।' : 'Positioning land acquisitions in corridors poised for steady capital appreciation and civic expansion.',
    },
    {
      title: isHindi ? 'ग्राहक-प्रथम सेवा भाव' : 'Customer-First Relationship',
      desc: isHindi ? 'साइट विजिट से लेकर रजिस्ट्री व दाखिल-खारिज तक हमारी टीम आपके साथ खड़ी रहती है।' : 'From free site inspection transport to final mutation assistance, our team walks alongside you.',
    },
  ];

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg transition-colors">
      {/* Hero Header in Warm Luminous Light Luxury */}
      <section className="relative py-20 bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary overflow-hidden border-b border-[#E2D8C6]">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
            alt="Rovis Heritage"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-rovis-accent/30 shadow-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'रोविस की विरासत एवं मूल्य' : 'Heritage & Ethos • Prayagraj'}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-rovis-primary leading-tight">
            {isHindi ? 'विश्वास, पारदर्शिता एवं' : 'HONEST GROUNDWORK,'} <br />
            <span className="gold-gradient-text italic font-normal">
              {isHindi ? 'सुरक्षित भूमि विकास की परंपरा।' : 'ENDURING HOMES.'}
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-rovis-muted font-normal leading-relaxed">
            {isHindi
              ? '2016 से प्रयागराज में स्थापित रोविस बिल्डर एंड डेवलपर्स स्पष्ट स्वामित्व वाले आवासीय भूखंडों एवं विश्वसनीय विकास का पर्याय है।'
              : 'Founded in Prayagraj in 2016, Rovis Builder & Developers Pvt. Ltd. represents absolute title clarity, on-ground demarcations, and dedicated customer transparency.'}
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'हमारी स्थापना का उद्देश्य' : 'Our Foundation & Purpose'}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary tracking-tight leading-snug">
              {isHindi
                ? 'कागजों की अस्पष्टता को दूर कर, जमीन पर वास्तविक सुरक्षा देना।'
                : 'Eliminating Land Ambiguity in Prayagraj with Absolute Transparency.'}
            </h2>

            <p className="text-xs sm:text-sm text-rovis-muted leading-relaxed">
              {isHindi
                ? 'पारंपरिक भूमि खरीद में अक्सर नक्शों और धरातल की स्थिति में अंतर पाया जाता है। रोविस में हमने इस परिपाटी को पूरी तरह बदला है — हम प्रत्येक भूखंड की भौतिक पैमाइश, सीमांकन पिलर और राजस्व अभिलेखों का सत्यापन करके ही आवंटन करते हैं।'
                : 'In traditional land transactions, buyers frequently struggle with unverified borders and documentation ambiguity. Rovis was founded to deliver an institutional standard: pre-surveyed coordinates, physical boundary cornerstones, and complete revenue record verification.'}
            </p>

            <p className="text-xs sm:text-sm text-rovis-muted leading-relaxed">
              {isHindi
                ? 'नैनी, प्रयागराज स्थित हमारा पंजीकृत कार्यालय ग्राहकों को कानूनी सलाह, मौके पर साइट विजिट और पारदर्शी मूल्य निर्धारण प्रदान करता है।'
                : 'Headquartered in ADA Colony, Naini, our team bridges traditional local knowledge with modern planning — providing clear-title freehold residential plots designed for immediate villa construction or long-term wealth preservation.'}
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => openSiteVisit()}
                className="px-6 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md cursor-pointer"
              >
                {isHindi ? 'व्यक्तिगत साइट विजिट बुक करें' : 'Schedule Physical Tour'}
              </button>
              <button
                onClick={() => openEnquiry()}
                className="px-6 py-3 rounded-full border border-rovis-border text-rovis-text hover:bg-gray-50 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
              >
                {isHindi ? 'दस्तावेज परामर्श लें' : 'Consult On Titles'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coreValues.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="p-6 rounded-3xl bg-white border border-rovis-border shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-2xl bg-rovis-gold-light text-rovis-accent flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-rovis-primary">
                    {v.title}
                  </h3>
                  <p className="text-xs text-rovis-muted mt-2 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Progress Tracker Integrated */}
      <DevelopmentProgressTracker />

      {/* Legal Process Guide Integrated */}
      <LegalProcessGuide />

      {/* Story Timeline */}
      <StoryTimeline />

      {/* Leadership Principles */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent block mb-2">
            {isHindi ? 'कार्य सिद्धांत' : 'Guiding Pillars'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary">
            {isHindi ? 'रोविस के मार्गदर्शक सिद्धांत' : 'OUR COMMITMENT TO CLIENTS'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadershipPrinciples.map((p) => (
            <div
              key={p.title}
              className="p-8 rounded-3xl bg-white border border-rovis-border shadow-xs hover:shadow-md transition-shadow"
            >
              <h3 className="font-serif text-base sm:text-lg font-bold text-rovis-primary">
                {p.title}
              </h3>
              <p className="text-xs sm:text-sm text-rovis-muted mt-3 leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
