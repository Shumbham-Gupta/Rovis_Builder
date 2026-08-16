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
    <section className="py-20 bg-rovis-bg transition-colors relative border-t border-rovis-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <Calculator className="w-4 h-4 text-rovis-accent" />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {t('calculator.eyebrow', 'Financial Planning & ROI • वित्तीय आकलन')}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
            {t('calculator.title', 'LAND EMI & 5-YEAR GROWTH ESTIMATOR')}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            {t('calculator.subtitle', 'Simulate monthly plot loan EMI installments and project potential 5-year capital appreciation in Naini and South Prayagraj.')}
          </p>
        </div>

        {/* 2-Column Calculator Box */}
        <div className="bg-white rounded-3xl border border-rovis-border shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Sliders */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <h3 className="font-serif text-xl font-bold text-rovis-primary pb-3 border-b border-rovis-border flex items-center justify-between">
              <span>{t('calculator.sliderTitle', 'Loan & Investment Parameters')}</span>
              <span className="text-xs text-rovis-accent font-semibold">{t('calculator.customLive', 'Live Simulation')}</span>
            </h3>

            {/* Slider 1: Property Cost */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                  {t('calculator.propertyCost', 'Estimated Plot Cost')}
                </label>
                <span className="font-serif text-lg font-bold text-rovis-accent">
                  {formatINR(propertyCost)}
                </span>
              </div>
              <input
                type="range"
                min="1000000"
                max="8000000"
                step="50000"
                value={propertyCost}
                onChange={(e) => setPropertyCost(Number(e.target.value))}
                className="w-full accent-rovis-accent cursor-pointer h-2 bg-gray-100 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-rovis-muted mt-1 font-mono">
                <span>₹10 Lakhs</span>
                <span>₹45 Lakhs</span>
                <span>₹80 Lakhs</span>
              </div>
            </div>

            {/* Slider 2: Down Payment */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                  {t('calculator.downPayment', 'Down Payment (%)')}
                </label>
                <span className="font-serif text-lg font-bold text-rovis-primary">
                  {downPaymentPercent}% ({formatINR(downPaymentAmount)})
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full accent-rovis-accent cursor-pointer h-2 bg-gray-100 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-rovis-muted mt-1 font-mono">
                <span>15%</span>
                <span>35%</span>
                <span>60%</span>
              </div>
            </div>

            {/* Grid for Tenure & Interest Rate */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                    {t('calculator.tenure', 'Loan Tenure')}
                  </label>
                  <span className="font-bold text-rovis-accent text-sm">
                    {tenureYears} {isHindi ? 'वर्ष' : 'Years'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full accent-rovis-accent cursor-pointer h-2 bg-gray-100 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-rovis-muted mt-1 font-mono">
                  <span>1 Yr</span>
                  <span>7 Yrs</span>
                  <span>15 Yrs</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                    {t('calculator.rate', 'Interest Rate (%)')}
                  </label>
                  <span className="font-bold text-rovis-accent text-sm">
                    {interestRate.toFixed(1)}% p.a.
                  </span>
                </div>
                <input
                  type="range"
                  min="7.5"
                  max="14.0"
                  step="0.25"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-rovis-accent cursor-pointer h-2 bg-gray-100 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-rovis-muted mt-1 font-mono">
                  <span>7.5%</span>
                  <span>10.5%</span>
                  <span>14.0%</span>
                </div>
              </div>
            </div>

            {/* Slider 5: Annual Appreciation Growth */}
            <div className="pt-2 border-t border-rovis-border">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <label className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                    {t('calculator.appreciation', 'Expected Corridor Appreciation')}
                  </label>
                </div>
                <span className="font-bold text-emerald-600 text-sm">
                  {appreciationRate}% p.a.
                </span>
              </div>
              <input
                type="range"
                min="8"
                max="20"
                step="1"
                value={appreciationRate}
                onChange={(e) => setAppreciationRate(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-2 bg-gray-100 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-rovis-muted mt-1 font-mono">
                <span>8% (Conservative)</span>
                <span>14% (Moderate)</span>
                <span>20% (High Growth)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Output Summary in Warm Luxury Cashmere */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] p-6 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#E2D8C6]">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-accent block">
                {t('calculator.monthlyBreakdown', 'Monthly Estimated Payment')}
              </span>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary mt-1">
                {formatINR(emi)} <span className="text-xs font-sans text-rovis-muted font-normal">/ {isHindi ? 'मासिक' : 'month'}</span>
              </div>

              {/* Loan Breakdown Table */}
              <div className="mt-6 space-y-2.5 text-xs text-rovis-text font-medium border-t border-[#E2D8C6] pt-4">
                <div className="flex justify-between">
                  <span className="text-rovis-muted">{t('calculator.principal', 'Loan Principal')}</span>
                  <span className="font-bold">{formatINR(loanPrincipal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-rovis-muted">{t('calculator.downPaymentVal', 'Down Payment')}</span>
                  <span className="font-bold">{formatINR(downPaymentAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-rovis-muted">{t('calculator.totalInterest', 'Total Interest')}</span>
                  <span className="font-bold">{formatINR(totalInterest)}</span>
                </div>
              </div>

              {/* 5-Year Capital Growth Projection Box */}
              <div className="mt-6 p-4 rounded-2xl bg-white border border-[#E2D8C6] shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    {t('calculator.fiveYearHeading', '5-Year Projected Value')}
                  </span>
                </div>
                <div className="font-serif text-2xl font-bold text-rovis-primary mt-1">
                  {formatINR(estimated5YearValue)}
                </div>
                <p className="text-[10px] text-rovis-muted mt-1 leading-snug">
                  {t('calculator.fiveYearNote', 'Based on a simulated annual capital appreciation of')} {appreciationRate}% {isHindi ? 'वार्षिक दर' : 'in South Prayagraj corridor.'}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E2D8C6]">
              <button
                onClick={() => openEnquiry({ name: `Land Loan & EMI Consultation (${formatINR(propertyCost)})` })}
                className="w-full py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t('calculator.consultBtn', 'Request Financial Advisory')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
