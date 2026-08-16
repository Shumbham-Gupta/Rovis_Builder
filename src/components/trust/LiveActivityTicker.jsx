import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, CheckCircle2, MapPin, Calendar, Star, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const activitiesEn = [
  {
    icon: CheckCircle2,
    text: "Recent Registry Completed: Plot #108 (133 Gaj) • ADA Colony Resident",
    tag: "Verified Registry",
    time: "August 2026"
  },
  {
    icon: Calendar,
    text: "3 Site Inspection Visits Scheduled for Today (Civil Lines & George Town buyers)",
    tag: "Active Field Visits",
    time: "Live Today"
  },
  {
    icon: Star,
    text: "Rated 4.8★ by 10+ Property Owners across Prayagraj on Google Reviews",
    tag: "Customer Trust",
    time: "Verified Reviews"
  },
  {
    icon: ShieldCheck,
    text: "100% Boundary Pillar Demarcation Complete for Sector A Plots in Naini",
    tag: "On-Ground Status",
    time: "On-Site Verified"
  }
];

const activitiesHi = [
  {
    icon: CheckCircle2,
    text: "हालिया रजिस्ट्री सम्पन्न: प्लॉट #108 (133 गज़) • एडीए कॉलोनी निवासी",
    tag: "प्रमाणित रजिस्ट्री",
    time: "अगस्त 2026"
  },
  {
    icon: Calendar,
    text: "आज 3 परिवारों का नि:शुल्क ऑन-साइट स्थल निरीक्षण निर्धारित (सिविल लाइंस व जॉर्ज टाउन)",
    tag: "सक्रिय विजिट",
    time: "आज लाइव"
  },
  {
    icon: Star,
    text: "गूगल पर 4.8★ रेटिंग एवं 10+ संतुष्ट प्लॉट खरीदारों की सकारात्मक समीक्षा",
    tag: "ग्राहक विश्वास",
    time: "सत्यापित समीक्षा"
  },
  {
    icon: ShieldCheck,
    text: "रोविस रॉयल सिटी सेक्टर ए में 100% पक्की पैमाइश व पिलर निर्माण पूर्ण",
    tag: "मौके पर स्थिति",
    time: "स्थल प्रमाणित"
  }
];

export default function LiveActivityTicker() {
  const { isHindi } = useLanguage();
  const activities = isHindi ? activitiesHi : activitiesEn;
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % activities.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activities.length]);

  const current = activities[currentIdx];
  const Icon = current.icon;

  return (
    <div className="bg-white/95 dark:bg-[#0C121D]/95 border-y border-rovis-border/80 dark:border-gray-800/80 py-2.5 px-4 sm:px-6 relative z-20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-bold uppercase tracking-wider text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
            {isHindi ? 'लाइव अपडेट' : 'Live Activity'}
          </span>
        </div>

        <div className="h-5 overflow-hidden flex items-center justify-center flex-1 max-w-2xl px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 text-center text-rovis-primary dark:text-gray-200 font-medium truncate"
            >
              <Icon className="w-3.5 h-3.5 text-rovis-accent flex-shrink-0" />
              <span className="truncate">{current.text}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hidden md:flex items-center gap-3 text-[11px] text-rovis-muted font-mono">
          <span>{current.time}</span>
          <span>•</span>
          <span className="text-rovis-accent font-semibold">{current.tag}</span>
        </div>
      </div>
    </div>
  );
}
