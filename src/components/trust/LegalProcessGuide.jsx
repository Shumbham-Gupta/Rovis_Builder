import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileCheck,
  ShieldCheck,
  Scale,
  Landmark,
  Key,
  BadgeCheck,
  ExternalLink,
  Phone,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { siteData } from '../../data/siteData';

const legalStepsEn = [
  {
    step: '01',
    title: 'Khasra & Revenue Records Verification',
    summary: 'Direct inspection of government land ledger & certified non-encumbrance.',
    desc: 'Before any plot is opened for allotment, our legal cell cross-verifies Khatauni, revenue map geometry, and Sub-Registrar 12-year non-encumbrance status.',
    icon: FileCheck,
    tag: 'Govt. Record Verified'
  },
  {
    step: '02',
    title: 'Physical Surveyor Demarcation',
    summary: 'Ground cornerstones planted with exact GPS coordinates and road widths.',
    desc: 'Our surveyors mark your exact plot boundaries on-site with concrete numbered pillars, ensuring zero overlap and verified 30ft/25ft road frontages.',
    icon: ShieldCheck,
    tag: 'On-Ground Pillars'
  },
  {
    step: '03',
    title: 'Transparent Agreement to Sale (ATS)',
    summary: 'Standardized legal documentation with clear schedule and pricing.',
    desc: 'Formal execution of ATS outlining exact plot dimensions, Gaj area, consideration breakdown, and guaranteed registration timeline with zero hidden fees.',
    icon: Scale,
    tag: 'Standardized Terms'
  },
  {
    step: '04',
    title: 'Sub-Registrar Registry (बैनामा)',
    summary: 'Official registration at Naini Sub-Registrar Office with biometric authentication.',
    desc: 'Direct execution and formal registration of the sale deed in your name before the Sub-Registrar, providing irrevocable freehold ownership title.',
    icon: Landmark,
    tag: 'Sub-Registrar Naini'
  },
  {
    step: '05',
    title: 'Mutation & Dakhil-Kharij (दाखिल-खारिज)',
    summary: 'Updating government revenue records with your legal ownership name.',
    desc: 'Our team assists you through the complete revenue mutation process (Dakhil-Kharij) so your name is permanently recorded in the official Uttar Pradesh Bhulekh portal.',
    icon: BadgeCheck,
    tag: 'UP Bhulekh Portal'
  },
  {
    step: '06',
    title: 'Immediate Physical Possession (कब्जा)',
    summary: 'Handover of demarcated site and construction permission assistance.',
    desc: 'Immediate on-ground possession of your plot with boundary coordinates. You are free to commence boundary wall construction or villa development.',
    icon: Key,
    tag: 'Ready for Construction'
  }
];

const legalStepsHi = [
  {
    step: '01',
    title: 'खसरा एवं राजस्व अभिलेख सत्यापन',
    summary: 'सरकारी खतौनी एवं 12-वर्षीय गैर-भार प्रमाण पत्र (Non-Encumbrance) की जांच।',
    desc: 'भूखंड आवंटन से पूर्व हमारी कानूनी टीम खतौनी, राजस्व नक्शा और उप-निबंधक अभिलेखों की गहन जांच करती है ताकि स्वामित्व पूरी तरह स्पष्ट रहे।',
    icon: FileCheck,
    tag: 'सरकारी खतौनी प्रमाणित'
  },
  {
    step: '02',
    title: 'सर्वेयर द्वारा मौके पर भौतिक पैमाइश',
    summary: 'जीपीएस निर्देशांक एवं 30 फीट सड़क के साथ कंक्रीट पिलर लगाना।',
    desc: 'अनुभवी सर्वेयर द्वारा मौके पर आपके भूखंड की वास्तविक पैमाइश कर पक्के पिलर गाड़े जाते हैं ताकि सीमा को लेकर कोई संशय न रहे।',
    icon: ShieldCheck,
    tag: 'पक्की पैमाइश पिलर'
  },
  {
    step: '03',
    title: 'पारदर्शी बिक्री अनुबंध (Agreement to Sale)',
    summary: 'बिना किसी छुपे शुल्क के स्पष्ट नियमों व शर्तों वाला कानूनी अनुबंध।',
    desc: 'प्लॉट साइज, गज़, भुगतान विवरण और रजिस्ट्री की समयसीमा के साथ औपचारिक अनुबंध तैयार किया जाता है।',
    icon: Scale,
    tag: '100% पारदर्शी शर्तें'
  },
  {
    step: '04',
    title: 'उप-निबंधक कार्यालय नैनी में रजिस्ट्री (बैनामा)',
    summary: 'सरकारी उप-निबंधक के समक्ष बायोमेट्रिक सत्यापन के साथ पक्की रजिस्ट्री।',
    desc: 'नैनी सब-रजिस्ट्रार कार्यालय में आपके नाम पर पंजीकृत विक्रय विलेख (बैनामा) निष्पादित किया जाता है, जिससे आपको पूर्ण वैधानिक मालिकाना हक मिलता है।',
    icon: Landmark,
    tag: 'सब-रजिस्ट्रार नैनी'
  },
  {
    step: '05',
    title: 'दाखिल-खारिज एवं नामान्तरण (Mutation)',
    summary: 'उत्तर प्रदेश भूलेख पोर्टल में आपका नाम सरकारी तौर पर दर्ज होना।',
    desc: 'रजिस्ट्री के पश्चात राजस्व विभाग द्वारा आपके नाम दाखिल-खारिज (नामान्तरण) की प्रक्रिया में हमारी टीम पूर्ण सहायता प्रदान करती है।',
    icon: BadgeCheck,
    tag: 'यूपी भूलेख में नाम दर्ज'
  },
  {
    step: '06',
    title: 'तत्काल भौतिक कब्जा (Immediate Possession)',
    summary: 'प्लॉट पर वास्तविक कब्जा और बाउंड्री / मकान निर्माण की पूर्ण स्वतंत्रता।',
    desc: 'रजिस्ट्री उपरांत तत्काल मौके पर कब्जा सुपुर्द। आप तुरंत अपनी बाउंड्री वॉल या सुंदर मकान का निर्माण प्रारंभ कर सकते हैं।',
    icon: Key,
    tag: 'तत्काल निर्माण योग्य'
  }
];

export default function LegalProcessGuide() {
  const { openEnquiry } = useModal();
  const { isHindi } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const steps = isHindi ? legalStepsHi : legalStepsEn;

  return (
    <section className="py-20 bg-rovis-bg transition-colors relative border-y border-rovis-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <Scale className="w-4 h-4 text-rovis-accent" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? '100% पारदर्शी कानूनी प्रक्रिया • छह चरण' : 'Transparent 6-Step Land Registry Process'}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
            {isHindi ? 'जमीन खरीद से कब्जे तक की पूरी प्रक्रिया' : 'HOW WE GUARANTEE CLEAR TITLE'}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-2xl mx-auto">
            {isHindi
              ? 'प्रयागराज में जमीन खरीदते समय सुरक्षा सबसे महत्वपूर्ण है। रोविस में हमारी 6-चरणीय प्रक्रिया सुनिश्चित करती है कि आपकी मेहनत की कमाई 100% सुरक्षित रहे:'
              : 'Every residential land purchase with Rovis adheres to a rigorous 6-step verification workflow — from revenue vetting to Sub-Registrar registry and government mutation.'}
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isActive = activeStep === idx;

            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => setActiveStep(idx)}
                className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-white border-rovis-accent shadow-xl scale-[1.02]'
                    : 'bg-white border-rovis-border hover:border-rovis-accent/60 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-bold text-rovis-accent">
                      {s.step}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-rovis-gold-light text-rovis-accent flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-500/10 px-2.5 py-1 rounded-full inline-block mb-2.5">
                    {s.tag}
                  </span>

                  <h3 className="font-serif text-lg font-bold text-rovis-primary leading-snug">
                    {s.title}
                  </h3>

                  <p className="text-xs text-rovis-muted mt-2 leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-rovis-border flex items-center gap-2 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span className="font-semibold text-rovis-primary text-[11px]">
                    {s.summary}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white border border-rovis-border shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-rovis-primary">
                {isHindi ? 'कानूनी दस्तावेजों की नि:शुल्क जांच कराएं' : 'Have Title Questions? Speak with our Legal Cell'}
              </h4>
              <p className="text-xs text-rovis-muted mt-0.5">
                {isHindi
                  ? 'हमारे एडीए कॉलोनी (नैनी) कार्यालय में आकर सभी खसरा अभिलेख स्वयं देखें।'
                  : 'Inspect certified Khasra records and revenue maps directly at our registered office in Naini.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => openEnquiry({ name: 'Legal Documentation & Title Scrutiny Inquiry' })}
            className="px-6 py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md flex items-center gap-2 flex-shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isHindi ? 'दस्तावेज परामर्श लें' : 'Consult Legal Cell'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
