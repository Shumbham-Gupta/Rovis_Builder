import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  MapPin,
  Compass,
  FileCheck,
  Award,
  Sun
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { siteData } from '../../data/siteData';

export default function AboutSection() {
  const { t, isHindi } = useLanguage();

  return (
    <section id="about" className="py-20 lg:py-28 bg-rovis-bg transition-colors relative overflow-hidden">
      {/* Background Indian Jali & Subtle Glows */}
      <div className="absolute inset-0 bg-jali-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-rovis-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Storytelling Box */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-rovis-border group">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
                alt="Rovis Builder Development Vision"
                className="w-full h-[420px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Floating Quality Badge */}
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full border border-rovis-border shadow-lg flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-rovis-primary uppercase tracking-wider">
                  {isHindi ? '2016 से स्थापित' : 'Est. 2016 • Prayagraj'}
                </span>
              </div>

              {/* Bottom Vastu & Trust Callout */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-1.5 text-rovis-champagne text-xs font-semibold tracking-wider uppercase mb-1">
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>{isHindi ? 'स्थापत्य, सुरक्षा एवं विश्वास' : 'Architecture, Security & Trust'}</span>
                </div>
                <p className="font-serif text-xl sm:text-2xl font-bold">
                  {t('hero.tagline', 'Build Your Future on the Right Foundation.')}
                </p>
              </div>
            </div>

            {/* Experience Counter Floating Pill */}
            <div className="hidden sm:flex absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-xl border border-rovis-border items-center gap-4 max-w-xs">
              <div className="w-12 h-12 rounded-xl bg-rovis-gold-light text-rovis-accent flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-rovis-primary">
                  8+ {isHindi ? 'वर्ष' : 'Years'}
                </div>
                <p className="text-xs text-rovis-muted mt-0.5">
                  {isHindi ? 'प्रयागराज में विश्वसनीय अनुभव' : 'Trusted Real-Estate Legacy'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {t('about.eyebrow', 'About Rovis Builder & Developers')}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary leading-[1.15]">
              {t('about.title1', 'PLANNED PLOTTED COMMUNITIES')} <br />
              <span className="gold-gradient-text italic font-normal">
                {t('about.title2', 'ENGINEERED FOR GENERATIONS.')}
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-rovis-muted leading-relaxed">
              {t('about.p1', 'Based in Naini, Prayagraj, Rovis Builder & Developers Pvt. Ltd. was founded with a singular commitment: delivering clear-title, Vastu-compliant residential plots with complete legal transparency.')}
            </p>

            <p className="mt-4 text-xs sm:text-sm text-rovis-muted leading-relaxed">
              {t('about.p2', 'We bridge the gap between traditional land acquisition and modern residential planning — providing wide internal roads, concrete boundary demarcation, and dedicated advisory.')}
            </p>

            {/* 3 Core Highlight Bullets */}
            <div className="mt-8 space-y-3.5">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-rovis-border shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                    {t('about.h1', '100% Clear-Title & Verified Land Records')}
                  </h4>
                  <p className="text-xs text-rovis-muted mt-0.5">
                    {t('about.h1d', 'Complete legal scrutiny, Khasra verification, and registry assistance at Naini Sub-Registrar office.')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-rovis-border shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-rovis-gold-light text-rovis-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                    {t('about.h2', 'Vastu-Compliant East & North Facing Plots')}
                  </h4>
                  <p className="text-xs text-rovis-muted mt-0.5">
                    {t('about.h2d', 'Architecturally surveyed plot dimensions (111 to 222+ Gaj) optimized for natural sunlight and positive energy.')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-rovis-border shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-rovis-terracotta/10 text-rovis-terracotta flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary">
                    {t('about.h3', 'Strategic Growth Corridor in Naini, Prayagraj')}
                  </h4>
                  <p className="text-xs text-rovis-muted mt-0.5">
                    {t('about.h3d', 'Direct connectivity to Rewa Road, New Yamuna Bridge, SHUATS, and ADA Colony commercial centers.')}
                  </p>
                </div>
              </div>
            </div>

            {/* Read More Link */}
            <div className="mt-8 pt-4 border-t border-rovis-border">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rovis-accent hover:text-rovis-primary transition-colors group"
              >
                <span>{isHindi ? 'संस्था का सम्पूर्ण परिचय पढ़ें' : 'Read Our Full Heritage & Story'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
