import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, Building, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const milestonesEn = [
  {
    year: '2016',
    title: 'Founding of Rovis in Prayagraj',
    desc: 'Established with a focus on ethical property advisory and surveyed land acquisitions in southern Prayagraj.',
  },
  {
    year: '2019',
    title: 'Naini Corridor Expansion',
    desc: 'Acquired core residential development parcels along the Rewa Road and ADA Colony belt.',
  },
  {
    year: '2022',
    title: 'Flagship Plotted Enclave Planning',
    desc: 'Engineered master subdivision with 30ft avenue roads, concrete boundary pillars, and dedicated green zones.',
  },
  {
    year: '2024+',
    title: 'Rovis Royal City Launch',
    desc: 'Active allotment of Vastu-compliant residential plots (111 to 222+ Gaj) with seamless registry and customer confidence.',
  },
];

const milestonesHi = [
  {
    year: '2016',
    title: 'प्रयागराज में रोविस की स्थापना',
    desc: 'पारदर्शी भूमि परामर्श एवं दक्षिण प्रयागराज में स्पष्ट स्वामित्व वाले भूखंडों के विजन के साथ नींव रखी गई।',
  },
  {
    year: '2019',
    title: 'नैनी ग्रोथ कॉरिडोर विस्तार',
    desc: 'रीवा रोड एवं एडीए कॉलोनी से जुड़े प्रमुख आवासीय सेक्टरों में उच्च क्षमता वाले भूखंडों का चयन।',
  },
  {
    year: '2022',
    title: 'मास्टर टाउनशिप की रूपरेखा',
    desc: '30 फीट चौड़ी पक्की सड़कें, पक्की पैमाइश पिलर एवं ग्रीन बफर जोन के साथ सुनियोजित योजना तैयार।',
  },
  {
    year: '2024+',
    title: 'रोविस रॉयल सिटी का सफल शुभारंभ',
    desc: '111 से 222+ गज़ के वास्तु-सम्मत भूखंडों का आवंटन, रजिस्ट्री सहायता एवं ग्राहकों का अटूट विश्वास।',
  },
];

export default function StoryTimeline() {
  const { t, isHindi } = useLanguage();
  const milestones = isHindi ? milestonesHi : milestonesEn;
  const [activeIdx, setActiveIdx] = useState(3);

  return (
    <section id="milestones" className="py-20 bg-white transition-colors border-y border-rovis-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-rovis-accent" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {t('timeline.eyebrow', 'Company Milestones • विकास यात्रा')}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary tracking-tight">
            {t('timeline.title', 'OUR EVOLUTION & TRUST')}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted">
            {t('timeline.subtitle', 'A journey rooted in local Prayagraj expertise, customer satisfaction, and continuous plotted land development.')}
          </p>
        </div>

        {/* Interactive Desktop Timeline Stepper */}
        <div className="relative hidden md:block">
          {/* Horizontal Track Line */}
          <div className="absolute top-14 left-12 right-12 h-0.5 bg-rovis-border z-0" />

          <div className="grid grid-cols-4 gap-6 relative z-10">
            {milestones.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div
                  key={item.year}
                  onClick={() => setActiveIdx(idx)}
                  className="flex flex-col items-center text-center cursor-pointer group"
                >
                  <span className="font-mono text-sm font-bold text-rovis-accent mb-3 block group-hover:scale-110 transition-transform">
                    {item.year}
                  </span>

                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-rovis-accent text-white ring-4 ring-rovis-gold-light shadow-md scale-110'
                        : 'bg-white border-2 border-rovis-border text-rovis-muted group-hover:border-rovis-accent shadow-xs'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </div>

                  <h3
                    className={`font-serif text-base font-bold mt-4 transition-colors ${
                      isActive ? 'text-rovis-accent' : 'text-rovis-primary'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="text-xs text-rovis-muted mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Active Highlight Detail Box */}
          <div
            className="mt-12 p-8 rounded-3xl bg-rovis-bg border border-rovis-border max-w-3xl mx-auto shadow-xs text-center relative"
          >
            <span className="text-[10px] uppercase font-bold tracking-widest text-rovis-accent bg-white px-3 py-1 rounded-full border border-rovis-border inline-block shadow-xs">
              {isHindi ? 'मील का पत्थर' : 'Milestone Focus'}: {milestones[activeIdx].year}
            </span>
            <h3 className="font-serif text-2xl font-bold text-rovis-primary mt-2">
              {milestones[activeIdx].title}
            </h3>
            <p className="text-xs sm:text-sm text-rovis-muted mt-2 max-w-xl mx-auto leading-relaxed">
              {milestones[activeIdx].desc}
            </p>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden space-y-6 border-l-2 border-rovis-border pl-6 ml-4">
          {milestones.map((item) => (
            <div key={item.year} className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-rovis-accent border-2 border-white" />
              <div className="bg-rovis-bg p-5 rounded-2xl border border-rovis-border shadow-xs">
                <span className="font-mono text-xs font-bold text-rovis-accent block mb-0.5">
                  {item.year}
                </span>
                <h3 className="font-serif text-lg font-bold text-rovis-primary mt-0.5">
                  {item.title}
                </h3>
                <p className="text-xs text-rovis-muted mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
