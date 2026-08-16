import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  Calendar,
  Building,
  Sparkles,
  MapPin,
  TrendingUp,
  ExternalLink
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

const milestonesEn = [
  {
    title: 'Plot Pillar Demarcation & Boundary Stones',
    desc: 'All individual corner boundary stones surveyor-verified and numbered on ground.',
    percent: 100,
    status: 'Completed',
    date: 'Verified'
  },
  {
    title: '30ft & 25ft Wide Blacktop Avenue Roads',
    desc: 'Wide asphalt internal avenue road construction completed for two-way vehicle transit.',
    percent: 100,
    status: 'Completed',
    date: 'Operational'
  },
  {
    title: 'Systematic Storm Water Drainage Channels',
    desc: 'Underground conduit alignment along sector road boundaries to prevent waterlogging.',
    percent: 85,
    status: 'In Progress',
    date: 'Phase I Complete'
  },
  {
    title: 'Electrification Infrastructure & Street Light Cabling',
    desc: 'Grid power line conduits and dedicated transformer spacing along the main boulevard.',
    percent: 70,
    status: 'Active Work',
    date: 'Target Q3'
  },
  {
    title: 'Green Buffer Belts & Tree-Lined Plantation',
    desc: 'Avenue tree saplings planted along internal walkways for natural shade and clean air.',
    percent: 60,
    status: 'Active Planting',
    date: 'Ongoing'
  }
];

const milestonesHi = [
  {
    title: 'प्लॉट पिलर सीमांकन एवं कोने के पत्थर (पक्की पैमाइश)',
    desc: 'प्रत्येक भूखंड पर संख्या अंकित कंक्रीट पिलर एवं सर्वेयर द्वारा मौके पर पैमाइश पूर्ण।',
    percent: 100,
    status: 'सम्पन्न (100%)',
    date: 'सत्यापित'
  },
  {
    title: '30 फीट एवं 25 फीट चौड़ी पक्की डामर सड़कें',
    desc: 'कॉलोनी के भीतर चौड़ी पक्की मुख्य सड़क का निर्माण पूर्ण, दोतरफा वाहनों का सुगम आवागमन।',
    percent: 100,
    status: 'सम्पन्न (100%)',
    date: 'चालू'
  },
  {
    title: 'सुव्यवस्थित बरसाती जल निकासी नाली',
    desc: 'सड़कों के दोनों किनारों पर पक्की ढकी हुई नालियों का निर्माण प्रगति पर।',
    percent: 85,
    status: 'प्रगति पर (85%)',
    date: 'प्रथम चरण पूर्ण'
  },
  {
    title: 'विद्युतीकरण एवं स्ट्रीट लाइट पोल वायरिंग',
    desc: 'मुख्य बुलेवार्ड पर बिजली लाइन, पोल और ट्रांसफार्मर स्पेसिंग का कार्य सक्रिय।',
    percent: 70,
    status: 'सक्रिय कार्य (70%)',
    date: 'तीसरी तिमाही'
  },
  {
    title: 'ग्रीन बफर जोन एवं छायादार वृक्षारोपण',
    desc: 'सड़क के किनारों पर स्वच्छ वायु और हरियाली हेतु सुंदर वृक्षारोपण जारी।',
    percent: 60,
    status: 'वृक्षारोपण जारी (60%)',
    date: 'प्रगति पर'
  }
];

export default function DevelopmentProgressTracker() {
  const { openSiteVisit } = useModal();
  const { isHindi } = useLanguage();
  const milestones = isHindi ? milestonesHi : milestonesEn;

  return (
    <section className="py-20 bg-white dark:bg-[#0A101A] transition-colors border-y border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'वास्तविक विकास स्थिति • रोविस रॉयल सिटी' : 'On-Ground Development Status • Rovis Royal City'}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
              {isHindi ? 'स्थल निर्माण एवं विकास प्रगति' : 'ON-SITE CONSTRUCTION PROGRESS'}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-rovis-muted max-w-xl">
              {isHindi
                ? 'हम केवल कागजों पर योजनाएं नहीं बनाते, मौके पर वास्तविक बुनियादी ढांचा तैयार करते हैं। नीचे हमारी निर्माण प्रगति देखें:'
                : 'We believe in verifiable on-ground infrastructure rather than abstract promises. Track our ongoing development benchmarks below:'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-rovis-bg dark:bg-[#121A28] border border-rovis-border dark:border-gray-800 text-xs">
              <span className="text-rovis-muted block uppercase text-[10px] font-bold">
                {isHindi ? 'अंतिम स्थल सत्यापन:' : 'Last Field Verification:'}
              </span>
              <span className="font-bold text-rovis-primary dark:text-white mt-0.5 block flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                {isHindi ? 'अगस्त 2026 (नैनी, प्रयागराज)' : 'August 2026 (Naini, Prayagraj)'}
              </span>
            </div>

            <button
              onClick={() => openSiteVisit({ name: 'On-Ground Progress Inspection' })}
              className="px-6 py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer flex-shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>{isHindi ? 'मौके पर प्रगति देखें' : 'Inspect On-Site'}</span>
            </button>
          </div>
        </div>

        {/* Progress Bars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {milestones.map((m, idx) => (
              <div
                key={m.title}
                className="bg-rovis-bg dark:bg-[#0E1522] p-5 sm:p-6 rounded-2xl border border-rovis-border dark:border-gray-800 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      m.percent === 100
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rovis-accent/15 text-rovis-accent'
                    }`}>
                      {m.percent === 100 ? <CheckCircle2 className="w-4 h-4" /> : `${idx + 1}`}
                    </div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-rovis-primary dark:text-white">
                      {m.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <span className="text-[11px] font-mono text-rovis-muted">{m.date}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                      m.percent === 100
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                    }`}>
                      {m.status}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-rovis-muted mb-3 leading-relaxed">
                  {m.desc}
                </p>

                {/* Animated Progress Bar */}
                <div className="w-full h-2.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${m.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: idx * 0.15 }}
                    className={`h-full rounded-full ${
                      m.percent === 100
                        ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                        : 'bg-gradient-to-r from-amber-500 to-rovis-accent'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Right Live Visual Evidence Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-rovis-deep text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-rovis-accent/30 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rovis-champagne">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isHindi ? '100% वास्तविक गारंटी' : 'Verified Reality'}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-white">
                  {isHindi ? 'जो कहा, वही जमीन पर मिलेगा' : 'What We Promise, We Build on Ground.'}
                </h3>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {isHindi
                    ? 'रोविस में हम ग्राहकों को केवल ब्रोशर नहीं दिखाते। हम आपको नैनी साइट पर ले जाकर मौके पर 30 फीट सड़क और अपने प्लॉट का पिलर दिखाते हैं।'
                    : 'We encourage every prospective buyer to visit our Naini enclave and measure the road widths and boundary coordinates with their own surveyor before taking any decision.'}
                </p>

                <div className="pt-2 space-y-2 text-xs text-gray-300 border-t border-white/15">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{isHindi ? 'नि:शुल्क साइट वाहन सुविधा' : 'Complimentary site visit vehicle'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{isHindi ? 'ऑन-साइट तकनीकी इंजीनियर मौजूद' : 'Field surveyor on site for demarcation'}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => openSiteVisit({ name: 'Verified Ground Demarcation Inspection' })}
                    className="w-full py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md text-center cursor-pointer"
                  >
                    {isHindi ? 'स्थल निरीक्षण बुक करें' : 'Schedule Physical Visit'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
