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
    tag: 'सर्वाधिक मांग • सूर्योदय ऊर्जा',
    color: 'border-amber-500',
    description: 'प्रातःकालीन सूर्योदय की पावन किरणों से आलोकित। स्वास्थ्य, यश, पारिवारिक सुख-समृद्धि एवं सकारात्मक ऊर्जा के प्रवाह हेतु अत्यंत शुभ।',
    keyBenefits: [
      'सुबह के समय भरपूर प्राकृतिक धूप एवं शुद्ध वायु',
      'मुख्य द्वार, बैठक व लॉन निर्माण हेतु आदर्श स्थिति',
      'सकारात्मक पारिवारिक वातावरण एवं सुख-शांति'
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
    tag: 'कुबेर दिशा • धन व समृद्धि',
    color: 'border-emerald-500',
    description: 'धन के अधिपति भगवान कुबेर एवं बुध ग्रह की दिशा। व्यवसाय, व्यापारिक उन्नति एवं शीतल, शांत प्राकृतिक प्रकाश से भरपूर।',
    keyBenefits: [
      'वर्षभर सौम्य व सुखद प्राकृतिक प्रकाश',
      'व्यापारिक लाभ व आर्थिक उन्नति हेतु श्रेष्ठ',
      'ग्रीष्मकाल में घर का तापमान संतुलित व सुखद'
    ],
    roomPlacement: {
      entrance: 'उत्तर / ईशान कोण',
      pooja: 'उत्तर-पूर्व कोना',
      kitchen: 'दक्षिण-पूर्व (आग्नेय कोण)',
      masterBed: 'दक्षिण-पश्चिम'
    }
  },
  {
    id: 'northeast',
    name: 'ईशान कोण (North-East Corner)',
    tag: 'देव दिशा • शांति व प्रज्ञा',
    color: 'border-rovis-accent',
    description: 'वास्तु शास्त्र में सबसे पावन एवं ऊर्जावान दिशा। चुंबकीय तरंगों का संगम स्थल जो आत्मिक शांति एवं बौद्धिक समृद्धि लाता है।',
    keyBenefits: [
      'दिव्य प्राण ऊर्जा एवं सूर्योदय की प्रथम किरणें',
      'पूजा मंदिर, ध्यान कक्ष एवं अध्ययन हेतु सर्वोत्तम',
      'प्रयागराज में कॉर्नर भूखंडों का उच्च रीसेल मूल्य'
    ],
    roomPlacement: {
      entrance: 'ईशान कोण',
      pooja: 'पवित्र देव स्थान',
      kitchen: 'आग्नेय कोण',
      masterBed: 'नैऋत्य कोण'
    }
  }
];

export default function VastuCompassVisualizer() {
  const { openEnquiry } = useModal();
  const { t, isHindi } = useLanguage();
  const [selectedDir, setSelectedDir] = useState('east');

  const directions = isHindi ? vastuDirectionsHi : vastuDirectionsEn;
  const current = directions.find((d) => d.id === selectedDir) || directions[0];

  return (
    <section className="py-20 bg-[#F8FAFC] transition-colors border-t border-rovis-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <Compass className="w-4 h-4 text-rovis-accent" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {t('vastu.eyebrow', 'Ancient Vedic Architecture • वास्तु शास्त्र')}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
            {t('vastu.title', 'VASTU & SUNLIGHT DIRECTION VISUALIZER')}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {t('vastu.subtitle', 'Explore cardinal alignments (East, North, North-East) available in Rovis Royal City for prosperity, morning sunlight, and holistic harmony.')}
          </p>
        </div>

        {/* 2-Column Split: Interactive Compass Visualizer & Room Layout Guide */}
        <div className="bg-white rounded-3xl border border-rovis-border shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Interactive Cardinal Selector */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-rovis-border">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-rovis-border">
                <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                  {t('vastu.selectOrientation', 'Select Plot Orientation')}
                </span>
                <span className="text-xs text-rovis-muted flex items-center gap-1 font-medium">
                  <Sun className="w-3.5 h-3.5 text-amber-500" /> {t('vastu.sunlight', 'Sunlight Aligned')}
                </span>
              </div>

              {/* 3 Direction Selection Buttons */}
              <div className="space-y-3">
                {directions.map((dir) => {
                  const isSelected = selectedDir === dir.id;
                  return (
                    <button
                      key={dir.id}
                      onClick={() => setSelectedDir(dir.id)}
                      className={`w-full p-4 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-rovis-gold-light border-rovis-accent shadow-md scale-[1.02]'
                          : 'bg-white border-rovis-border hover:border-rovis-accent/60'
                      }`}
                    >
                      <div>
                        <span className="font-serif text-base font-bold text-rovis-primary block">
                          {dir.name}
                        </span>
                        <span className="text-[11px] font-semibold text-rovis-accent mt-0.5 block">
                          {dir.tag}
                        </span>
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-rovis-accent text-white' : 'bg-gray-100 text-gray-400'
                      }`}>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Description */}
              <div className="mt-6 p-4 rounded-2xl bg-rovis-bg border border-rovis-border">
                <h4 className="font-serif text-base font-bold text-rovis-primary mb-1">
                  {current.name}
                </h4>
                <p className="text-xs text-rovis-muted leading-relaxed">
                  {current.description}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-rovis-border">
              <button
                onClick={() => openEnquiry({ name: `Vastu-Compliant Plot Consultation: ${current.name}` })}
                className="w-full py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t('vastu.enquireBtn', 'Enquire')} {current.name.split(' ')[0]} {t('vastu.plotSuffix', 'Plots')}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Architectural Blueprint Layout in Warm Cashmere */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E2D8C6]">
                <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                  {t('vastu.blueprintTitle', 'Recommended Spatial Blueprint')}
                </span>
                <span className="text-[11px] font-bold text-rovis-primary bg-white px-2.5 py-1 rounded-full border border-[#E2D8C6] shadow-xs">
                  {isHindi ? 'वास्तु अनुसार कमरों की स्थिति' : 'Room Layout'}
                </span>
              </div>

              {/* 4 Quadrants Box */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-4 rounded-2xl bg-white border border-[#E2D8C6] shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent block">
                    {isHindi ? 'मुख्य प्रवेश द्वार' : 'Main Entrance Gate'}
                  </span>
                  <span className="font-serif text-base font-bold text-rovis-primary mt-1 block">
                    {current.roomPlacement.entrance}
                  </span>
                  <span className="text-[10px] text-rovis-muted mt-0.5 block">{isHindi ? 'सकारात्मक ऊर्जा प्रवेश' : 'Optimal Energy Intake'}</span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E2D8C6] shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                    {isHindi ? 'पूजा मंदिर / ध्यान' : 'Pooja Mandir / Temple'}
                  </span>
                  <span className="font-serif text-base font-bold text-rovis-primary mt-1 block">
                    {current.roomPlacement.pooja}
                  </span>
                  <span className="text-[10px] text-rovis-muted mt-0.5 block">{isHindi ? 'ईशान कोण की पावनता' : 'Sacred Quadrant'}</span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E2D8C6] shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
                    {isHindi ? 'रसोई घर (Kitchen)' : 'Kitchen / Culinary'}
                  </span>
                  <span className="font-serif text-base font-bold text-rovis-primary mt-1 block">
                    {current.roomPlacement.kitchen}
                  </span>
                  <span className="text-[10px] text-rovis-muted mt-0.5 block">{isHindi ? 'अग्नि तत्व संतुलन' : 'Agni Element Balance'}</span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E2D8C6] shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent block">
                    {isHindi ? 'मास्टर शयन कक्ष' : 'Master Suite / Bedroom'}
                  </span>
                  <span className="font-serif text-base font-bold text-rovis-primary mt-1 block">
                    {current.roomPlacement.masterBed}
                  </span>
                  <span className="text-[10px] text-rovis-muted mt-0.5 block">{isHindi ? 'स्थिरता व सुरक्षा' : 'Stability & Grounding'}</span>
                </div>
              </div>

              {/* Core Benefits Bullets */}
              <div className="space-y-2 text-xs text-rovis-text font-medium border-t border-[#E2D8C6] pt-4">
                <span className="font-bold uppercase tracking-wider text-rovis-primary block mb-2 text-[11px]">
                  {t('vastu.advantagesTitle', 'Key Architectural Advantages:')}
                </span>
                {current.keyBenefits.map((b) => (
                  <div key={b} className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
