import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Stamp,
  Award,
  ChevronDown,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

const stepsEn = [
  {
    step: '01',
    title: 'Revenue Records & Khasra Verification',
    shortHindi: 'खतौनी एवं खसरा मिलान',
    desc: 'Every land parcel is cross-verified against official Uttar Pradesh Revenue Department portal (Bhulekh). Clear non-agricultural / residential zoning.',
    deliverable: 'Verified 12-Year Title Trace & Khasra Map',
    icon: FileText
  },
  {
    step: '02',
    title: 'Non-Encumbrance & Legal Scrutiny',
    shortHindi: 'भारमुक्त प्रमाण व टाइटल सर्च',
    desc: 'Thorough legal search ensuring the property is free from mortgages, court litigations, or institutional encumbrances.',
    deliverable: '100% Clear-Title Guarantee',
    icon: Lock
  },
  {
    step: '03',
    title: 'On-Ground Physical Demarcation',
    shortHindi: 'मौके पर पक्की पैमाइश व पिलर',
    desc: 'Before any documentation, our senior surveyor visits the site with the buyer to measure exact plot dimensions and fix numbered corner boundary pillars.',
    deliverable: 'Physical Corner Pillar Confirmation',
    icon: ShieldCheck
  },
  {
    step: '04',
    title: 'Sub-Registrar Office Registry',
    shortHindi: 'निबंधन कार्यालय में रजिस्ट्री',
    desc: 'Formal execution of sale deed at the Naini Sub-Registrar Office with complete legal stamp duty and biometric registration support.',
    deliverable: 'Official Registered Sale Deed (बैनामा)',
    icon: Stamp
  },
  {
    step: '05',
    title: 'Dakhil-Kharij (Revenue Mutation)',
    shortHindi: 'दाखिल-खारिज एवं नामांतरण सहयोग',
    desc: 'Dedicated end-to-end guidance for official name mutation in government revenue records, securing legal title transfer.',
    deliverable: 'Updated Revenue Record (दाखिल-खारिज)',
    icon: Award
  },
  {
    step: '06',
    title: 'Physical Possession & Construction',
    shortHindi: 'भौतिक कब्जा एवं निर्माण अनुमति',
    desc: 'Immediate unconditional possession handed over for boundary wall construction or architectural home development.',
    deliverable: 'Immediate Handover & Utility Connection',
    icon: CheckCircle2
  }
];

const stepsHi = [
  {
    step: '01',
    title: 'सरकारी राजस्व अभिलेख व खसरा मिलान',
    shortHindi: 'भूलेख रिकॉर्ड सत्यापन',
    desc: 'प्रत्येक भूखंड का उत्तर प्रदेश सरकार के राजस्व पोर्टल (भूलेख) से पूर्ण मिलान। स्पष्ट, निष्कंटक एवं आवासीय भूखंड की वैधानिक पुष्टि।',
    deliverable: '12-वर्षीय टाइटल ट्रेस एवं प्रमाणित खसरा नक्शा',
    icon: FileText
  },
  {
    step: '02',
    title: 'भारमुक्त प्रमाण व कानूनी जांच (Title Search)',
    shortHindi: 'भारमुक्त व विवादरहित गारंटी',
    desc: 'कानूनी जांच द्वारा यह सुनिश्चित किया जाता है कि जमीन पर कोई बैंक ऋण, कोर्ट केस या अन्य कानूनी अड़चन नहीं है।',
    deliverable: '100% स्पष्ट स्वामित्व प्रमाण',
    icon: Lock
  },
  {
    step: '03',
    title: 'मौके पर पक्की पैमाइश एवं पिलर निर्माण',
    shortHindi: 'स्थल सीमांकन',
    desc: 'दस्तावेजीकरण से पूर्व, हमारे अनुभवी सर्वेयर ग्राहक के समक्ष फीता डालकर जमीन नापते हैं और कोने पर पक्के पिलर गाड़ते हैं।',
    deliverable: 'संख्या अंकित कंक्रीट बाउंड्री पिलर',
    icon: ShieldCheck
  },
  {
    step: '04',
    title: 'नैनी निबंधन कार्यालय में पक्की रजिस्ट्री',
    shortHindi: 'पक्का बैनामा',
    desc: 'नैनी सब-रजिस्ट्रार कार्यालय में पूर्ण स्टाम्प शुल्क और बायोमेट्रिक सत्यापन के साथ आपके नाम पर पक्के बैनामे की प्रक्रिया।',
    deliverable: 'पंजीकृत बैनामा (Registered Sale Deed)',
    icon: Stamp
  },
  {
    step: '05',
    title: 'दाखिल-खारिज एवं राजस्व नामांतरण',
    shortHindi: 'नामांतरण में पूर्ण सहयोग',
    desc: 'सरकारी खतौनी में आपका नाम दर्ज कराने (दाखिल-खारिज) की प्रक्रिया में हमारी विधिक टीम द्वारा अंत तक पूर्ण मार्गदर्शन।',
    deliverable: 'सरकारी खतौनी में नाम दर्ज (दाखिल-खारिज)',
    icon: Award
  },
  {
    step: '06',
    title: 'तत्काल भौतिक कब्जा एवं मकान निर्माण',
    shortHindi: 'कब्जा एवं गृह निर्माण',
    desc: 'रजिस्ट्री के तत्काल बाद बिना किसी रुकावट के मौके पर कब्जा और अपनी पसंद का सुंदर मकान बनाने की पूर्ण स्वतंत्रता।',
    deliverable: 'तत्काल कब्जा एवं बिजली/पानी कनेक्शन सुविधा',
    icon: CheckCircle2
  }
];

export default function LegalProcessGuide() {
  const { openEnquiry } = useModal();
  const { isHindi } = useLanguage();
  const steps = isHindi ? stepsHi : stepsEn;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-20 bg-rovis-bg dark:bg-[#070D14] transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-rovis-accent" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'कानूनी पारदर्शिता • विधिक प्रक्रिया' : '100% Legal Transparency & Registry Guide'}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
            {isHindi ? '6 चरणों में सुरक्षित भूमि स्वामित्व' : 'OUR 6-STEP TRANSPARENT REGISTRY PROCESS'}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {isHindi
              ? 'प्रयागराज में जमीन खरीदते समय कोई संशय न रहे। जानिए खसरा मिलान से लेकर दाखिल-खारिज और कब्जे तक की पूर्ण वैधानिक प्रक्रिया:'
              : 'Zero ambiguity, zero surprises. Step-by-step transparency from revenue verification to legal registry and boundary handover:'}
          </p>
        </div>

        {/* 6-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isActive = activeStep === idx;

            return (
              <div
                key={s.step}
                onClick={() => setActiveStep(idx)}
                className={`p-6 sm:p-7 rounded-3xl border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-white dark:bg-[#111824] border-rovis-accent shadow-xl scale-[1.02]'
                    : 'bg-white/80 dark:bg-[#0E1522]/80 border-rovis-border dark:border-gray-800 hover:border-rovis-accent/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-bold text-rovis-accent">
                      {s.step}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-rovis-gold-light dark:bg-rovis-accent/15 text-rovis-accent flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent block mb-1">
                    {s.shortHindi}
                  </span>

                  <h3 className="font-serif text-lg font-bold text-rovis-primary dark:text-white leading-snug">
                    {s.title}
                  </h3>

                  <p className="text-xs text-rovis-muted mt-2.5 leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-rovis-border dark:border-gray-800 flex items-center gap-2 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span className="font-semibold text-rovis-primary dark:text-gray-200 text-[11px]">
                    {s.deliverable}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Assurance Card */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111622] border border-rovis-border dark:border-gray-800 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-rovis-primary dark:text-white">
                {isHindi ? 'विधिक एवं दस्तावेजीकरण सहायता डेस्क' : 'Legal & Documentation Guidance Desk'}
              </h4>
              <p className="text-xs text-rovis-muted mt-0.5">
                {isHindi
                  ? 'हमारे विधिक सलाहकार से सीधे बात करें और खसरा/खतौनी की प्रतिलिपि समझें।'
                  : 'Have questions regarding registry fees, stamp duties, or mutation? Our legal team is here to assist.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => openEnquiry({ name: 'Legal & Documentation Assistance' })}
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isHindi ? 'विधिक सलाह लें' : 'Consult Legal Desk'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
