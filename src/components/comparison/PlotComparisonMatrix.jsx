import React from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Sparkles,
  ArrowRight,
  Maximize2,
  Car,
  Home,
  Trees,
  Sun
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

const comparisonDataEn = [
  {
    feature: 'Dimensions (Frontage × Depth)',
    p1000: "25' × 40'",
    p1200: "30' × 40'",
    p1500: "30' × 50'",
    p2000: "40' × 50'+"
  },
  {
    feature: 'Land Area in Gaj (गज़)',
    p1000: '111 Gaj',
    p1200: '133 Gaj',
    p1500: '167 Gaj',
    p2000: '222+ Gaj'
  },
  {
    feature: 'Recommended Construction',
    p1000: '3BHK Duplex Home',
    p1200: '3-4 BHK Spacious Villa',
    p1500: '4-5 BHK Luxury Residence',
    p2000: 'Bespoke Joint Family Mansion'
  },
  {
    feature: 'Vehicular Parking Capacity',
    p1000: '1 Covered Sedan / SUV',
    p1200: '1 Large SUV + 2-Wheeler',
    p1500: '2 Dedicated Cars Porch',
    p2000: '3+ Vehicles Private Portico'
  },
  {
    feature: 'Private Garden / Lawn Buffer',
    p1000: 'Front & Side Planters',
    p1200: 'Compact Lawn & Balcony',
    p1500: 'Spacious Private Lawn',
    p2000: 'Expansive Garden & Courtyard'
  },
  {
    feature: 'Vastu Alignment Options',
    p1000: 'East & North Available',
    p1200: 'East / North / Corner',
    p1500: 'East / North / Corner',
    p2000: 'Prime Corner / North-East'
  },
  {
    feature: 'Ideal For',
    p1000: 'Compact Family Living',
    p1200: 'Growing Modern Family',
    p1500: 'Luxury Independent Villa',
    p2000: 'Generational Family Estate'
  }
];

const comparisonDataHi = [
  {
    feature: 'पैमाइश (लंबाई × चौड़ाई)',
    p1000: "25' × 40'",
    p1200: "30' × 40'",
    p1500: "30' × 50'",
    p2000: "40' × 50'+"
  },
  {
    feature: 'भूमि क्षेत्रफल (गज़ / Gaj)',
    p1000: '111 गज़',
    p1200: '133 गज़',
    p1500: '167 गज़',
    p2000: '222+ गज़'
  },
  {
    feature: 'प्रस्तावित मकान निर्माण',
    p1000: '3BHK डुप्लेक्स मकान',
    p1200: '3-4 BHK स्वतंत्र विला',
    p1500: '4-5 BHK लक्जरी विला',
    p2000: 'संयुक्त परिवार हेतु भव्य बंगला'
  },
  {
    feature: 'कार पार्किंग क्षमता',
    p1000: '1 कवर्ड कार पार्किंग',
    p1200: '1 SUV + दोपहिया वाहन',
    p1500: '2 कारों का भव्य पोर्च',
    p2000: '3+ वाहनों का प्राइवेट पार्किंग एरिया'
  },
  {
    feature: 'ओपन गार्डन / हरियाली स्पेस',
    p1000: 'फ्रंट एवं साइड क्यारी',
    p1200: 'छोटा लॉन एवं बालकनी',
    p1500: 'खुला सुंदर लॉन',
    p2000: 'बड़ा प्राइवेट गार्डन एवं कोर्टयार्ड'
  },
  {
    feature: 'वास्तु दिशा विकल्प',
    p1000: 'पूर्व एवं उत्तर उपलब्ध',
    p1200: 'पूर्व / उत्तर / कॉर्नर',
    p1500: 'पूर्व / उत्तर / कॉर्नर',
    p2000: 'प्राइम कॉर्नर / ईशान कोण'
  },
  {
    feature: 'उपयुक्तता',
    p1000: 'छोटे सुखी परिवार हेतु',
    p1200: 'आधुनिक बढ़ते परिवार हेतु',
    p1500: 'स्वतंत्र लक्जरी विला हेतु',
    p2000: 'पीढ़ियों के स्थायी निवास हेतु'
  }
];

export default function PlotComparisonMatrix() {
  const { openEnquiry } = useModal();
  const { t, isHindi } = useLanguage();
  const matrixData = isHindi ? comparisonDataHi : comparisonDataEn;

  return (
    <section className="py-20 bg-rovis-bg dark:bg-[#070D14] transition-colors border-t border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent block mb-2">
            {t('comparison.eyebrow', 'Side-by-Side Evaluation • भूखंड तुलना सारणी')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
            {t('comparison.title', 'PLOT COMPARISON MATRIX')}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {t('comparison.subtitle', 'Compare all available plot dimensions, Gaj equivalents, and construction recommendations to identify the perfect fit for your family.')}
          </p>
        </div>

        {/* Responsive Table Container */}
        <div className="bg-white dark:bg-[#0F1722] rounded-3xl border border-rovis-border dark:border-gray-800 shadow-xl overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-[#182333] text-white divide-x divide-white/10">
                <th className="p-5 text-xs font-bold uppercase tracking-widest text-rovis-champagne w-1/4">
                  {t('comparison.configHeader', 'Plot Configuration')}
                </th>
                <th className="p-5 text-center w-[18.75%]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent block">{isHindi ? 'कॉम्पैक्ट' : 'Compact'}</span>
                  <span className="font-serif text-lg font-bold">1,000 sq.ft.</span>
                  <span className="text-xs text-rovis-champagne block">≈ 111 Gaj (गज़)</span>
                </th>
                <th className="p-5 text-center w-[18.75%] bg-rovis-accent/20 border-b-2 border-rovis-accent">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">{isHindi ? 'सर्वाधिक लोकप्रिय' : 'Most Popular'}</span>
                  <span className="font-serif text-lg font-bold">1,200 sq.ft.</span>
                  <span className="text-xs text-amber-300 block">≈ 133 Gaj (गज़)</span>
                </th>
                <th className="p-5 text-center w-[18.75%]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent block">{isHindi ? 'प्रीमियम' : 'Premium'}</span>
                  <span className="font-serif text-lg font-bold">1,500 sq.ft.</span>
                  <span className="text-xs text-rovis-champagne block">≈ 167 Gaj (गज़)</span>
                </th>
                <th className="p-5 text-center w-[18.75%]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent block">{isHindi ? 'भव्य एस्टेट' : 'Grand Estate'}</span>
                  <span className="font-serif text-lg font-bold">2,000+ sq.ft.</span>
                  <span className="text-xs text-rovis-champagne block">≈ 222+ Gaj (गज़)</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rovis-border dark:divide-gray-800 text-xs">
              {matrixData.map((row, idx) => (
                <tr
                  key={row.feature}
                  className={`divide-x divide-rovis-border dark:divide-gray-800 ${
                    idx % 2 === 0 ? 'bg-transparent' : 'bg-rovis-bg/50 dark:bg-[#121A28]/50'
                  }`}
                >
                  <td className="p-4 font-semibold text-rovis-primary dark:text-gray-200">
                    {row.feature}
                  </td>
                  <td className="p-4 text-center text-rovis-muted dark:text-gray-300">
                    {row.p1000}
                  </td>
                  <td className="p-4 text-center font-bold text-rovis-primary dark:text-white bg-rovis-gold-light/20 dark:bg-rovis-accent/5">
                    {row.p1200}
                  </td>
                  <td className="p-4 text-center text-rovis-muted dark:text-gray-300">
                    {row.p1500}
                  </td>
                  <td className="p-4 text-center font-medium text-rovis-primary dark:text-gray-200">
                    {row.p2000}
                  </td>
                </tr>
              ))}

              {/* Action Buttons Row */}
              <tr className="divide-x divide-rovis-border dark:divide-gray-800 bg-rovis-bg dark:bg-[#070D14]">
                <td className="p-5 font-bold uppercase text-[10px] tracking-widest text-rovis-muted">
                  {isHindi ? 'सीधा कॉलबैक' : 'Direct Callback'}
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => openEnquiry({ name: 'Rovis Royal City - 1,000 sq.ft. (111 Gaj)' })}
                    className="w-full py-2 px-3 rounded-lg bg-rovis-primary hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200 text-white text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {t('comparison.selectBtn', 'Select')} 111 Gaj
                  </button>
                </td>
                <td className="p-4 text-center bg-rovis-gold-light/20 dark:bg-rovis-accent/5">
                  <button
                    onClick={() => openEnquiry({ name: 'Rovis Royal City - 1,200 sq.ft. (133 Gaj)' })}
                    className="w-full py-2.5 px-3 rounded-lg bg-rovis-accent hover:bg-rovis-accent-hover text-white text-[11px] font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                  >
                    {t('comparison.selectBtn', 'Select')} 133 Gaj
                  </button>
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => openEnquiry({ name: 'Rovis Royal City - 1,500 sq.ft. (167 Gaj)' })}
                    className="w-full py-2 px-3 rounded-lg bg-rovis-primary hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200 text-white text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {t('comparison.selectBtn', 'Select')} 167 Gaj
                  </button>
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => openEnquiry({ name: 'Rovis Royal City - 2,000+ sq.ft. (222+ Gaj)' })}
                    className="w-full py-2 px-3 rounded-lg bg-rovis-primary hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200 text-white text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {t('comparison.selectBtn', 'Select')} 222+ Gaj
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
