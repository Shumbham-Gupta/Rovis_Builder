import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Sun,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Info
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

const vastuDirectionsEn = [
  {
    id: 'east',
    name: 'East Facing (पूर्वाभिमुख)',
    tag: 'Highest Demand • Auspicious',
    color: 'border-amber-500',
    description: 'Receives the golden early morning sunlight (Surya Udaya). Highly auspicious for family prosperity, positive health vibrations, and vibrant vitality.',
    keyBenefits: [
      'Abundant natural sunlight throughout morning hours',
      'Ideal for front entrance verandah & welcoming living areas',
      'Promotes positive family energy and holistic wellbeing'
    ],
    roomPlacement: {
      entrance: 'East / North-East',
      pooja: 'North-East (Ishan Cone)',
      kitchen: 'South-East (Agni Cone)',
      masterBed: 'South-West (Nairutya)'
    }
  },
  {
    id: 'north',
    name: 'North Facing (उत्तराभिमुख)',
    tag: 'Kubera Direction • Wealth & Growth',
    color: 'border-emerald-500',
    description: 'Governed by Lord Kubera (the lord of wealth) and Mercury. Provides balanced ambient light without excessive afternoon heat.',
    keyBenefits: [
      'Consistent pleasant northern daylight without harsh glare',
      'Auspicious for commercial success & professional growth',
      'Cooler interiors during peak summer months'
    ],
    roomPlacement: {
      entrance: 'North / North-East',
      pooja: 'North-East Corner',
      kitchen: 'South-East',
      masterBed: 'South-West'
    }
  },
  {
    id: 'northeast',
    name: 'North-East Facing (ईशान कोण)',
    tag: 'Divine Sanctum • Peace & Wisdom',
    color: 'border-rovis-accent',
    description: 'The most sacred quadrant of Vastu Shastra where the magnetic energy of the earth converges. Optimal for spiritual tranquility and intellectual clarity.',
    keyBenefits: [
      'Maximum divine prana energy and morning sun',
      'Perfect for temple / pooja mandir and study libraries',
      'High long-term residential resale value in Prayagraj'
    ],
    roomPlacement: {
      entrance: 'North-East',
      pooja: 'Sacred Corner',
      kitchen: 'South-East',
      masterBed: 'South-West'
    }
  }
];

const vastuDirectionsHi = [
  {
    id: 'east',
    name: 'पूर्वाभिमुख (East Facing)',
    tag: 'सर्वाधिक मांग • परम शुभ',
    color: 'border-amber-500',
    description: 'प्रातःकाल की सूर्य किरणों का सीधा प्रवेश। परिवार में सुख-समृद्धि, उत्तम स्वास्थ्य एवं सकारात्मक ऊर्जा के संचार हेतु सर्वोत्तम माना गया है।',
    keyBenefits: [
      'सुबह के समय प्राकृतिक धूप एवं शुद्ध प्रकाश की प्रचुरता',
      'मुख्य द्वार और बरामदे के निर्माण के लिए आदर्श',
      'पारिवारिक शांति एवं दीर्घायु हेतु उत्तम वास्तु'
    ],
    roomPlacement: {
      entrance: 'पूर्व / ईशान कोण',
      pooja: 'ईशान कोण (उत्तर-पूर्व)',
      kitchen: 'आग्नेय कोण (दक्षिण-पूर्व)',
      masterBed: 'नैऋत्य कोण (दक्षिण-पश्चिम)'
    }
  },
  {
    id: 'north',
    name: 'उत्तराभिमुख (North Facing)',
    tag: 'कुबेर दिशा • धन एवं व्यापार वृद्धि',
    color: 'border-emerald-500',
    description: 'धन के स्वामी भगवान कुबेर और बुध ग्रह द्वारा शासित दिशा। संतुलित प्राकृतिक प्रकाश एवं ग्रीष्म ऋतु में शीतलता प्रदान करती है।',
    keyBenefits: [
      'बिना तेज धूप के पूरे दिन सुखद रोशनी',
      'व्यापारिक सफलता और करियर में तरक्की हेतु शुभ',
      'गर्मियों के दिनों में घर के अंदर ठंडक'
    ],
    roomPlacement: {
      entrance: 'उत्तर / उत्तर-पूर्व',
      pooja: 'ईशान कोण',
      kitchen: 'आग्नेय कोण',
      masterBed: 'नैऋत्य कोण'
    }
  },
  {
    id: 'northeast',
    name: 'ईशान कोण (North-East Facing)',
    tag: 'देव स्थान • आत्मिक शांति एवं ज्ञान',
    color: 'border-rovis-accent',
    description: 'वास्तु शास्त्र का सर्वाधिक पवित्र कोण जहाँ चुंबकीय एवं सौर ऊर्जा का संगम होता है। पूजा-अर्चना और अध्ययन हेतु अत्यंत श्रेष्ठ।',
    keyBenefits: [
      'दिव्य प्राण ऊर्जा और प्रातःकालीन सूर्य का पूर्ण लाभ',
      'घर के मंदिर एवं अध्ययन कक्ष हेतु सर्वोत्तम स्थान',
      'प्रयागराज में उच्च पुनर्विक्रय मूल्य'
    ],
    roomPlacement: {
      entrance: 'उत्तर-पूर्व द्वार',
      pooja: 'पवित्र ईशान कोण',
      kitchen: 'आग्नेय कोण',
      masterBed: 'नैऋत्य कोण'
    }
  }
];

export default function VastuCompassVisualizer() {
  const { openEnquiry } = useModal();
  const { t, isHindi } = useLanguage();
  const vastuList = isHindi ? vastuDirectionsHi : vastuDirectionsEn;
  const [selectedDir, setSelectedDir] = useState(vastuList[0]);

  return (
    <section className="py-20 bg-white dark:bg-[#0A101A] transition-colors border-y border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <Sun className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
              {t('vastu.eyebrow', 'Vastu-Shastra Harmony • वास्तु सम्मत भूखंड')}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
            {t('vastu.title', 'VASTU & SUNLIGHT ORIENTATION')}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {t('vastu.subtitle', 'At Rovis, every plotted enclave is surveyed with cardinal alignments in mind — ensuring optimal sunlight, natural air ventilation, and auspicious living.')}
          </p>
        </div>

        {/* Direction Switcher Tabs */}
        <div className="flex justify-center gap-3 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {vastuList.map((dir) => (
            <button
              key={dir.id}
              onClick={() => setSelectedDir(dir)}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                selectedDir.id === dir.id
                  ? 'bg-rovis-accent text-white shadow-lg scale-105'
                  : 'bg-rovis-bg dark:bg-[#121A28] text-rovis-muted hover:text-rovis-primary dark:hover:text-white border border-rovis-border dark:border-gray-800'
              }`}
            >
              {dir.name}
            </button>
          ))}
        </div>

        {/* Visualizer Card */}
        <div className="bg-rovis-bg dark:bg-[#070D14] p-8 sm:p-12 rounded-3xl border-2 border-rovis-border dark:border-gray-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
                {selectedDir.tag}
              </span>
            </div>

            <h3 className="font-serif text-3xl font-bold text-rovis-primary dark:text-white">
              {selectedDir.name}
            </h3>

            <p className="text-sm text-rovis-muted leading-relaxed">
              {selectedDir.description}
            </p>

            <div className="space-y-2.5 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary dark:text-gray-200">
                {t('vastu.whyPrefer', 'Why Discerning Buyers Prefer This Orientation:')}
              </h4>
              {selectedDir.keyBenefits.map((b) => (
                <div key={b} className="flex items-start gap-2.5 text-xs text-rovis-text dark:text-gray-300">
                  <CheckCircle className="w-4 h-4 text-rovis-accent flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>

            {/* Room Placement Matrix */}
            <div className="mt-6 pt-4 border-t border-rovis-border dark:border-gray-800">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-rovis-accent mb-3">
                {t('vastu.blueprintTitle', 'Recommended Vastu Spatial Blueprint:')}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs text-center">
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#121A28] border border-rovis-border dark:border-gray-700">
                  <span className="text-[10px] text-rovis-muted block uppercase">{t('vastu.mainGate', 'Main Gate')}</span>
                  <span className="font-bold text-rovis-primary dark:text-white mt-0.5 block">{selectedDir.roomPlacement.entrance}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#121A28] border border-rovis-border dark:border-gray-700">
                  <span className="text-[10px] text-rovis-muted block uppercase">{t('vastu.poojaMandir', 'Pooja Mandir')}</span>
                  <span className="font-bold text-amber-500 mt-0.5 block">{selectedDir.roomPlacement.pooja}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#121A28] border border-rovis-border dark:border-gray-700">
                  <span className="text-[10px] text-rovis-muted block uppercase">{t('vastu.kitchen', 'Kitchen')}</span>
                  <span className="font-bold text-rovis-primary dark:text-white mt-0.5 block">{selectedDir.roomPlacement.kitchen}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#121A28] border border-rovis-border dark:border-gray-700">
                  <span className="text-[10px] text-rovis-muted block uppercase">{t('vastu.masterSuite', 'Master Suite')}</span>
                  <span className="font-bold text-rovis-primary dark:text-white mt-0.5 block">{selectedDir.roomPlacement.masterBed}</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => openEnquiry({ name: `Vastu Consultation (${selectedDir.name})` })}
                className="px-7 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> {t('vastu.requestBtn', 'Request Vastu Plot Availability')}
              </button>
            </div>
          </div>

          {/* Right Visual Compass Diagram */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-72 h-72 rounded-full border-4 border-dashed border-rovis-accent/40 relative flex items-center justify-center p-6 bg-white dark:bg-[#0F1722] shadow-2xl">
              {/* Center Vastu Core */}
              <div className="w-32 h-32 rounded-full bg-rovis-gold-light/60 dark:bg-rovis-accent/15 border-2 border-rovis-accent flex flex-col items-center justify-center text-center p-2">
                <Sun className="w-8 h-8 text-amber-500 animate-spin-slow mb-1" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-primary dark:text-white">
                  ब्रह्मस्थान
                </span>
                <span className="text-[9px] text-rovis-muted">Brahmasthan</span>
              </div>

              {/* Cardinal Labels */}
              <div className="absolute top-2 text-xs font-bold text-rovis-accent font-mono">NORTH (उत्तर)</div>
              <div className="absolute right-2 text-xs font-bold text-amber-500 font-mono">EAST (पूर्व)</div>
              <div className="absolute bottom-2 text-xs font-bold text-rovis-muted font-mono">SOUTH (दक्षिण)</div>
              <div className="absolute left-2 text-xs font-bold text-rovis-muted font-mono">WEST (पश्चिम)</div>

              {/* Glowing Indicator for selected direction */}
              <div className="absolute top-4 right-8 text-[9px] font-bold bg-rovis-accent text-white px-2 py-0.5 rounded-full shadow">
                ईशान कोण
              </div>
            </div>
            <span className="text-xs text-rovis-muted mt-4 text-center">
              * Cardinal alignment schematic for Rovis Royal City plotted layout
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
