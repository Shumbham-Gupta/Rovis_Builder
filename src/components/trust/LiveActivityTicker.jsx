import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, MapPin, Calendar, Star, Users, CheckCircle2, Flame } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const activitiesEn = [
  {
    icon: CheckCircle2,
    text: 'Plot #105 (167 Gaj, East Facing) Demarcation Verified & Registry Done',
    location: 'Rovis Royal City, Naini',
    time: '2 hours ago',
    type: 'registry'
  },
  {
    icon: Calendar,
    text: 'Family from Civil Lines scheduled an On-Ground Site Inspection',
    location: 'Pickup from New Yamuna Bridge',
    time: '45 mins ago',
    type: 'visit'
  },
  {
    icon: Star,
    text: 'Rated 5.0★ on Google by Dr. R. Verma ("Clear demarcation & transparent staff")',
    location: 'Google Verified Review',
    time: 'Today',
    type: 'review'
  },
  {
    icon: CheckCircle2,
    text: 'Plot #112 (167 Gaj, Park Facing) Booking Confirmed',
    location: 'Sector A Boulevard, Naini',
    time: '4 hours ago',
    type: 'registry'
  }
];

const activitiesHi = [
  {
    icon: CheckCircle2,
    text: 'प्लॉट #105 (167 गज़, पूर्वाभिमुख) की पक्की पैमाइश व रजिस्ट्री सम्पन्न',
    location: 'रोविस रॉयल सिटी, नैनी',
    time: '2 घंटे पहले',
    type: 'registry'
  },
  {
    icon: Calendar,
    text: 'सिविल लाइंस निवासी परिवार द्वारा ऑन-साइट विजिट बुक की गई',
    location: 'न्यू यमुना ब्रिज से पिकअप',
    time: '45 मिनट पहले',
    type: 'visit'
  },
  {
    icon: Star,
    text: 'डॉ. आर. वर्मा द्वारा गूगल पर 5.0★ रेटिंग ("पारदर्शी प्रक्रिया एवं स्पष्ट पैमाइश")',
    location: 'गूगल सत्यापित समीक्षा',
    time: 'आज',
    type: 'review'
  },
  {
    icon: CheckCircle2,
    text: 'प्लॉट #112 (167 गज़, पार्क फेसिंग) की बुकिंग सुरक्षित हुई',
    location: 'सेक्टर ए बुलेवार्ड, नैनी',
    time: '4 घंटे पहले',
    type: 'registry'
  }
];

export default function LiveActivityTicker() {
  const { isHindi } = useLanguage();
  const activities = isHindi ? activitiesHi : activitiesEn;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % activities.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activities.length]);

  const current = activities[index];
  const Icon = current.icon;

  return (
    <div className="bg-white border-y border-rovis-border/80 py-2.5 px-4 sm:px-6 relative z-20 backdrop-blur-md shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
        {/* Left Live Badge */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-bold uppercase tracking-wider text-[10px] text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-full">
            {isHindi ? 'लाइव ऑन-साइट गतिविधि' : 'Live Site Activity'}
          </span>
        </div>

        {/* Center Animated Activity */}
        <div className="flex-1 overflow-hidden h-6 flex items-center justify-center sm:justify-start px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 text-center text-rovis-primary font-medium truncate"
            >
              <Icon className="w-3.5 h-3.5 text-rovis-accent flex-shrink-0" />
              <span className="truncate text-xs font-semibold">{current.text}</span>
              <span className="text-[11px] text-rovis-muted hidden md:inline">
                • {current.location}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Timestamp */}
        <div className="text-[11px] font-mono text-rovis-muted flex-shrink-0 hidden sm:block">
          {current.time}
        </div>
      </div>
    </div>
  );
}
