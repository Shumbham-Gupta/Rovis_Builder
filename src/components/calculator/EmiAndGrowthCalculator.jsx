import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calculator,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Info,
  DollarSign,
  Percent,
  Calendar
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

export default function EmiAndGrowthCalculator() {
  const { openEnquiry } = useModal();
  const { t, isHindi } = useLanguage();
  const [propertyCost, setPropertyCost] = useState(2500000); // 25 Lakhs
  const [downPaymentPercent, setDownPaymentPercent] = useState(25); // 25%
  const [tenureYears, setTenureYears] = useState(5); // 5 Years
  const [interestRate, setInterestRate] = useState(9.0); // 9%
  const [appreciationRate, setAppreciationRate] = useState(12); // 12% annual estimated corridor growth

  const downPaymentAmount = (propertyCost * downPaymentPercent) / 100;
  const loanPrincipal = propertyCost - downPaymentAmount;

  // Monthly EMI Formula: E = P * r * (1+r)^n / ((1+r)^n - 1)
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  const emi =
    monthlyRate > 0
      ? Math.round(
          (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1)
        )
      : Math.round(loanPrincipal / totalMonths);

  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - loanPrincipal;

  // 5-Year Estimated Value
  const estimated5YearValue = Math.round(
    propertyCost * Math.pow(1 + appreciationRate / 100, 5)
  );

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section className="py-20 bg-rovis-bg dark:bg-[#070D14] transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <Calculator className="w-4 h-4 text-rovis-accent" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
              {t('calculator.eyebrow', 'Financial Planning & Growth • ईएमआई एवं निवेश कैलकुलेटर')}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
            {t('calculator.title', 'LAND EMI & INVESTMENT ESTIMATOR')}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {t('calculator.subtitle', 'Plan your land purchase and visualize potential 5-year capital appreciation along Prayagraj\'s southern growth corridor.')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Loan EMI Calculator */}
          <div className="lg:col-span-7 bg-white dark:bg-[#0F1722] p-6 sm:p-8 rounded-3xl border border-rovis-border dark:border-gray-800 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-rovis-border dark:border-gray-800">
                <h3 className="font-serif text-xl font-bold text-rovis-primary dark:text-white flex items-center gap-2">
                  <span>{t('calculator.calcHeading', 'Loan & EMI Calculator')}</span>
                </h3>
                <span className="text-xs text-rovis-accent font-semibold">
                  {t('calculator.approxNote', 'Approx. Estimation')}
                </span>
              </div>

              {/* Slider 1: Estimated Property Cost */}
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
                    <span className="text-rovis-text dark:text-gray-300">{t('calculator.landValue', 'Estimated Land Value')}</span>
                    <span className="text-rovis-accent font-serif text-base">{formatINR(propertyCost)}</span>
                  </div>
                  <input
                    type="range"
                    min="1000000"
                    max="8000000"
                    step="100000"
                    value={propertyCost}
                    onChange={(e) => setPropertyCost(Number(e.target.value))}
                    className="w-full accent-rovis-accent cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-rovis-muted mt-1 font-mono">
                    <span>₹10 Lakhs</span>
                    <span>₹45 Lakhs</span>
                    <span>₹80 Lakhs</span>
                  </div>
                </div>

                {/* Slider 2: Down Payment % */}
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
                    <span className="text-rovis-text dark:text-gray-300">{t('calculator.downPayment', 'Down Payment')} ({downPaymentPercent}%)</span>
                    <span className="text-rovis-primary dark:text-white font-mono">{formatINR(downPaymentAmount)}</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="60"
                    step="5"
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full accent-rovis-accent cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-rovis-muted mt-1 font-mono">
                    <span>15%</span>
                    <span>35%</span>
                    <span>60%</span>
                  </div>
                </div>

                {/* Slider 3: Tenure & Interest Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-rovis-text dark:text-gray-300 mb-1.5">
                      {t('calculator.tenure', 'Loan Tenure')}: {tenureYears} {isHindi ? 'वर्ष' : 'Years'}
                    </label>
                    <select
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-rovis-border dark:border-gray-700 bg-rovis-bg dark:bg-[#16202E] text-xs font-medium text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent"
                    >
                      <option value={3}>3 {isHindi ? 'वर्ष (36 माह)' : 'Years (36 Months)'}</option>
                      <option value={5}>5 {isHindi ? 'वर्ष (60 माह)' : 'Years (60 Months)'}</option>
                      <option value={7}>7 {isHindi ? 'वर्ष (84 माह)' : 'Years (84 Months)'}</option>
                      <option value={10}>10 {isHindi ? 'वर्ष (120 माह)' : 'Years (120 Months)'}</option>
                      <option value={15}>15 {isHindi ? 'वर्ष (180 माह)' : 'Years (180 Months)'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-rovis-text dark:text-gray-300 mb-1.5">
                      {t('calculator.interestRate', 'Interest Rate')}: {interestRate}% p.a.
                    </label>
                    <input
                      type="range"
                      min="7.5"
                      max="12.0"
                      step="0.25"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full mt-2 accent-rovis-accent cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Calculated Monthly EMI Box */}
            <div className="mt-8 pt-6 border-t border-rovis-border dark:border-gray-800 bg-rovis-gold-light/40 dark:bg-rovis-accent/10 p-5 rounded-2xl border border-rovis-accent/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-rovis-muted">
                  {t('calculator.monthlyEmi', 'Estimated Monthly EMI')}
                </span>
                <div className="font-serif text-3xl font-bold text-rovis-primary dark:text-white mt-0.5">
                  {formatINR(emi)}{' '}
                  <span className="text-xs text-rovis-muted font-sans font-normal">/ {isHindi ? 'माह' : 'month'}</span>
                </div>
                <span className="text-[11px] text-rovis-muted mt-0.5 block">
                  {t('calculator.loanAmount', 'Loan Amount:')} {formatINR(loanPrincipal)}
                </span>
              </div>

              <button
                onClick={() => openEnquiry({ name: `Land Purchase Consultation (${formatINR(propertyCost)} - EMI: ${formatINR(emi)}/mo)` })}
                className="px-6 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow flex-shrink-0 cursor-pointer"
              >
                {t('calculator.discussBtn', 'Discuss Financing')}
              </button>
            </div>
          </div>

          {/* Right Column: 5-Year Capital Appreciation Projector */}
          <div className="lg:col-span-5 bg-rovis-deep text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between border border-rovis-accent/30 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rovis-champagne mb-4">
                <TrendingUp className="w-4 h-4" />
                <span>Growth Corridor Projection</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {t('calculator.growthHeading', '5-Year Land Value Potential')}
              </h3>

              <p className="mt-2 text-xs text-gray-300 leading-relaxed">
                {t('calculator.growthDesc', 'Naini & South Prayagraj have consistently outpaced city averages due to industrial corridors, educational expansion, and bridge connectivity.')}
              </p>

              {/* Appreciation Multiplier Card */}
              <div className="mt-6 p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">{t('calculator.initialValue', 'Initial Land Value (Year 0):')}</span>
                  <span className="font-bold text-white">{formatINR(propertyCost)}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">{t('calculator.annualGrowth', 'Assumed Annual Growth:')}</span>
                  <span className="font-bold text-amber-400">~{appreciationRate}% / {isHindi ? 'वर्ष' : 'year'}</span>
                </div>

                <div className="pt-3 border-t border-white/15 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-champagne block">
                      {t('calculator.est5Year', 'Estimated 5-Year Value')}
                    </span>
                    <span className="font-serif text-2xl font-bold text-white">
                      {formatINR(estimated5YearValue)}
                    </span>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                    +{(estimated5YearValue - propertyCost) > 0 ? `+${formatINR(estimated5YearValue - propertyCost)}` : ''}
                  </span>
                </div>
              </div>

              {/* Corridor Growth Drivers */}
              <div className="mt-6 space-y-2 text-xs text-gray-300">
                <p className="font-semibold text-rovis-champagne uppercase text-[10px] tracking-widest">
                  {isHindi ? 'मुख्य विकास कारक:' : 'Key Growth Catalysts:'}
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rovis-accent" />
                  <span>{isHindi ? 'सिविल लाइंस से 6-लेन नए यमुना पुल का सीधा संपर्क' : 'Direct 6-lane bridge transit to Civil Lines'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rovis-accent" />
                  <span>{isHindi ? 'विस्तारित शैक्षणिक एवं स्वास्थ्य संस्थान (SHUATS, आदि)' : 'Expanding academic & healthcare institutions'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rovis-accent" />
                  <span>{isHindi ? 'स्पष्ट स्वामित्व वाले विला प्लॉटों की बढ़ती मांग' : 'Surging demand for clear-title independent villas'}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-[11px] text-gray-400 relative z-10 flex items-start gap-2">
              <Info className="w-4 h-4 text-rovis-accent flex-shrink-0 mt-0.5" />
              <span>
                {t('calculator.disclaimer', 'Calculations are strictly illustrative for financial awareness. Past performance does not guarantee future gains.')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
