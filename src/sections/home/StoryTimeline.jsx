import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight, CheckCircle, Clock } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function StoryTimeline() {
  const [activeIdx, setActiveIdx] = useState(2); // default to signature development
  const { t, isHindi } = useLanguage();

  const hindiMilestones = [
    {
      year: '2016',
      title: 'संस्था की स्थापना',
      description: 'नैनी, प्रयागराज में पारदर्शी रियल एस्टेट और स्पष्ट स्वामित्व वाली भूमि सेवाएं प्रदान करने के संकल्प के साथ नींव रखी गई।'
    },
    {
      year: '2018',
      title: 'नैनी विकास विस्तार',
      description: 'नैनी विकास बेल्ट में सुनियोजित आवासीय भूखंडों का सफल सीमांकन और रजिस्ट्री का कार्य प्रारंभ।'
    },
    {
      year: '2021',
      title: 'रोविस रॉयल सिटी का शुभारंभ',
      description: '30 फीट चौड़ी सड़कों, पक्की पैमाइश और वास्तु-सम्मत विला भूखंडों के साथ प्रमुख आवासीय योजना का अनावरण।'
    },
    {
      year: 'वर्तमान',
      title: 'विस्तार एवं भावी योजनाएं',
      description: 'मुंगारी एवं प्रयागराज दक्षिण क्षेत्र में सुनियोजित आवासीय प्लॉटों का निरंतर विकास एवं ग्राहक संतुष्टि।'
    }
  ];

  const milestonesList = isHindi ? hindiMilestones : siteData.milestones;

  return (
    <section id="milestones" className="py-20 bg-white dark:bg-[#0B0F17] transition-colors border-y border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-rovis-accent" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
              {t('story.eyebrow', 'Our Journey')}
            </span>
            <span className="h-0.5 w-6 bg-rovis-accent" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white tracking-tight">
            {t('story.heading', 'ROOTED IN TRUST,')} <br />
            <span className="gold-gradient-text italic font-normal">
              {t('story.headingSub', 'FOCUSED ON TOMORROW.')}
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {t('story.subheading', 'From our founding in 2016 to our latest plotted communities, our focus remains clear: transparent land ownership and strategic residential growth across Prayagraj.')}
          </p>
        </div>

        {/* Desktop Interactive Horizontal Timeline */}
        <div className="hidden md:block relative pt-8 pb-4">
          {/* Connecting Track Line */}
          <div className="absolute top-14 left-12 right-12 h-0.5 bg-rovis-border dark:bg-gray-800 z-0" />

          <div className="grid grid-cols-4 gap-4 relative z-10">
            {milestonesList.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.year}
                  onClick={() => setActiveIdx(idx)}
                  className="flex flex-col items-center text-center group cursor-pointer focus:outline-none"
                >
                  {/* Timeline Node Dot */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-rovis-accent text-white ring-4 ring-rovis-accent/20 scale-110 shadow-lg'
                        : 'bg-white dark:bg-[#121721] border-2 border-rovis-border dark:border-gray-700 text-rovis-muted group-hover:border-rovis-accent'
                    }`}
                  >
                    <span className="font-serif font-bold text-sm">{item.year.slice(-2)}</span>
                  </div>

                  {/* Year Tag */}
                  <span
                    className={`mt-4 font-serif text-lg font-bold transition-colors ${
                      isActive ? 'text-rovis-accent' : 'text-rovis-primary dark:text-gray-300'
                    }`}
                  >
                    {item.year}
                  </span>

                  {/* Short Title */}
                  <span className="text-xs font-semibold uppercase tracking-wider text-rovis-muted mt-1">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Card Box */}
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-12 p-8 rounded-2xl bg-rovis-bg dark:bg-[#121722] border border-rovis-border dark:border-gray-800 max-w-3xl mx-auto shadow-sm text-center relative"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
              {t('story.milestoneFocus', 'Milestone Focus')} • {milestonesList[activeIdx].year}
            </span>
            <h3 className="font-serif text-2xl font-bold text-rovis-primary dark:text-white mt-1">
              {milestonesList[activeIdx].title}
            </h3>
            <p className="mt-3 text-sm text-rovis-muted leading-relaxed">
              {milestonesList[activeIdx].description}
            </p>
          </motion.div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden space-y-6 relative pl-6 border-l-2 border-rovis-accent/40 ml-2">
          {milestonesList.map((item) => (
            <div key={item.year} className="relative group">
              {/* Dot on line */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-rovis-accent border-2 border-white dark:border-[#0B0F17]" />
              <div className="bg-rovis-bg dark:bg-[#121722] p-5 rounded-xl border border-rovis-border dark:border-gray-800">
                <span className="text-xs font-bold text-rovis-accent uppercase tracking-widest">
                  {item.year}
                </span>
                <h3 className="font-serif text-lg font-bold text-rovis-primary dark:text-white mt-0.5">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-rovis-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
