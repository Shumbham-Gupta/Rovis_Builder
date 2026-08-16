import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  Target,
  Compass,
  CheckCircle,
  ArrowRight,
  Sparkles,
  MapPin,
  Calendar,
  Building,
  FileCheck
} from 'lucide-react';
import { siteData } from '../data/siteData';
import StoryTimeline from '../sections/home/StoryTimeline';
import LegalProcessGuide from '../components/trust/LegalProcessGuide';
import DevelopmentProgressTracker from '../components/trust/DevelopmentProgressTracker';
import { useModal } from '../context/ModalContext';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { openSiteVisit, openEnquiry } = useModal();
  const { isHindi } = useLanguage();

  const coreValues = [
    {
      title: isHindi ? '100% स्पष्ट एवं पारदर्शी दस्तावेज' : 'Transparent Paperwork',
      desc: isHindi ? 'राजस्व खतौनी, खसरा मिलान एवं मौके पर पक्की पैमाइश के साथ शून्य संशय।' : 'Zero ambiguity in land titles, registration documentation, and clear on-ground survey verification.',
      icon: FileCheck
    },
    {
      title: isHindi ? 'ग्राहक-हितैषी परामर्श' : 'Customer-Centric Advisory',
      desc: isHindi ? 'परिवार के बजट एवं सपनों के अनुसार सही दिशा व आकार के भूखंड का चयन।' : 'We assist families in selecting plots matching their architectural vision, budget, and long-term security.',
      icon: Compass
    },
    {
      title: isHindi ? 'नियोजित आधारभूत संरचना' : 'Planned Infrastructure',
      desc: isHindi ? '30 फीट व 25 फीट चौड़ी सड़कें, जल निकासी एवं खुला ग्रीन बफर।' : 'Focus on wide avenue access, proper electrical layout provisions, and open natural buffers.',
      icon: Building
    },
    {
      title: isHindi ? 'रणनीतिक विकास क्षेत्र' : 'Strategic Growth Zones',
      desc: isHindi ? 'नैनी एवं रीवा रोड के तीव्र विकासशील एवं उच्च रिटर्न वाले आवासीय क्षेत्र।' : 'Targeting residential corridors in Naini and southern Prayagraj with enduring appreciation potential.',
      icon: Target
    }
  ];

  const faqs = [
    {
      q: isHindi ? 'रोविस बिल्डर एंड डेवलपर्स का पंजीकृत कार्यालय कहां है?' : 'Where is Rovis Builder & Developers located?',
      a: isHindi ? 'हमारा पंजीकृत कार्यालय: शॉप नं. 18, कमर्शियल कॉम्प्लेक्स, ईए-1 ब्लॉक, मोहित मेडिकल स्टोर के सामने, एडीए कॉलोनी, नैनी, प्रयागराज - 211010 पर स्थित है।' : 'Our registered office is located at Shop No. 18, Commercial Complex, EA-1 Block, Opposite Mohit Medical Store, ADA Colony, Naini, Prayagraj, UP – 211010.'
    },
    {
      q: isHindi ? 'रोविस मुख्य रूप से किस प्रकार की संपत्तियों का विकास करता है?' : 'What types of properties does Rovis specialize in?',
      a: isHindi ? 'हम मुख्य रूप से नैनी, प्रयागराज में सुनियोजित आवासीय भूखंडों (111 गज़ से 222+ गज़) एवं स्वतंत्र विला निर्माण योग्य टाउनशिप का विकास करते हैं।' : 'We specialize primarily in residential plots and thoughtfully planned plotted land developments designed for independent villas, family homes, and long-term property investments.'
    },
    {
      q: isHindi ? 'प्लॉट की ऑन-ग्राउंड सीमांकन (पैमाइश) कैसे की जाती है?' : 'How are plot boundaries verified at Rovis projects?',
      a: isHindi ? 'रजिस्ट्री से पूर्व मौके पर हमारे तकनीकी सर्वेयर द्वारा फीते से नापकर संख्या अंकित कंक्रीट पिलर गाड़े जाते हैं।' : 'Every plot is physically demarcated on-ground with concrete boundary markers and verified surveyor coordinates prior to booking and registration.'
    },
    {
      q: isHindi ? 'क्या मैं स्थल निरीक्षण (साइट विजिट) के लिए समय ले सकता हूँ?' : 'Can I schedule an on-ground site visit?',
      a: isHindi ? 'हाँ! हमारी ओर से नि:शुल्क वाहन एवं स्थल मार्गदर्शन की सुविधा उपलब्ध है। आप +91 94152 24930 पर कॉल या वेबसाइट से सीधे समय चुन सकते हैं।' : 'Yes, our team offers free, no-obligation guided site visits to our developments in Naini. You can schedule a visit through our website or call +91 94152 24930.'
    }
  ];

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      {/* Hero Header */}
      <section className="relative py-20 lg:py-28 bg-rovis-deep text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
            alt="About Rovis Builder"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rovis-deep via-rovis-deep/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
              {isHindi ? 'रोविस बिल्डर एंड डेवलपर्स के बारे में' : 'About Rovis Builder & Developers'}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            {isHindi ? 'मजबूत नींव पर करें' : 'BUILDING YOUR FUTURE'} <br />
            <span className="gold-gradient-text italic font-normal">
              {isHindi ? 'अपने स्वर्णिम भविष्य का निर्माण।' : 'ON THE RIGHT FOUNDATION.'}
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-300 font-light leading-relaxed">
            {isHindi
              ? 'प्रयागराज में 2016 से स्थापित, रोविस स्पष्ट स्वामित्व वाले आवासीय भूखंड और विश्वसनीय ग्राहक परामर्श हेतु समर्पित है।'
              : 'Founded in 2016 in Prayagraj, Rovis is dedicated to delivering clear-title residential land, planned plotted enclaves, and customer-first property solutions.'}
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'हमारा दृष्टिकोण एवं उद्देश्य' : 'Our Vision & Mission'}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white tracking-tight leading-snug">
              {isHindi ? 'प्रयागराज में आवासीय भूमि खरीद को सरल व सुरक्षित बनाना' : 'Transforming Residential Land Acquisition in Prayagraj'}
            </h2>

            <p className="mt-6 text-sm sm:text-base text-rovis-muted leading-relaxed">
              {isHindi
                ? 'रोविस बिल्डर एंड डेवलपर्स में हमारा मानना है कि जमीन सिर्फ एक संपत्ति नहीं, बल्कि परिवार की सुरक्षा और पीढ़ियों की समृद्धि की नींव है।'
                : 'At Rovis Builder & Developers Pvt. Ltd., we recognize that land is more than real estate — it is the cornerstone of family security, generational wealth, and personal independence.'}
            </p>

            <p className="mt-4 text-sm sm:text-base text-rovis-muted leading-relaxed">
              {isHindi
                ? 'नैनी मुख्यालय से संचालित हमारी संस्था चौड़ी सड़कों, पक्के सीमांकन और निष्कंटक विधिक स्वामित्व के साथ हर परिवार को सुरक्षित छत प्रदान करती है।'
                : 'Operating out of Naini, Prayagraj, we focus on identifying emerging growth sectors, ensuring uncompromised legal clarity, and planning communities with generous road widths and natural surroundings.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openSiteVisit()}
                className="px-6 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" /> {isHindi ? 'साइट विजिट बुक करें' : 'Book Site Visit'}
              </button>

              <button
                onClick={() => openEnquiry()}
                className="px-6 py-3 rounded-full border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
              >
                {isHindi ? 'पूछताछ करें' : 'Enquire Now'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreValues.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="p-6 rounded-2xl bg-white dark:bg-[#121721] border border-rovis-border dark:border-gray-800 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-rovis-gold-light dark:bg-rovis-accent/10 text-rovis-accent flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-base font-bold text-rovis-primary dark:text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-xs text-rovis-muted leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* On-Ground Progress Section */}
      <DevelopmentProgressTracker />

      {/* 6-Step Legal Transparency */}
      <LegalProcessGuide />

      {/* Milestones Timeline */}
      <StoryTimeline />

      {/* Frequently Asked Questions */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent block mb-2">
            {isHindi ? 'स्पष्ट मार्गदर्शन' : 'Clear Guidance'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white">
            {isHindi ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="p-6 rounded-2xl bg-white dark:bg-[#121721] border border-rovis-border dark:border-gray-800 shadow-sm"
            >
              <h3 className="font-serif text-base sm:text-lg font-bold text-rovis-primary dark:text-white">
                {faq.q}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-rovis-muted leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
