import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  Sparkles,
  Calendar,
  Grid,
  Trees,
  Car,
  Compass,
  ShieldCheck,
  CheckCircle
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { useModal } from '../context/ModalContext';

export default function ProjectsPage() {
  const { openEnquiry, openSiteVisit } = useModal();
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? siteData.projects
    : siteData.projects.filter((p) => (filter === 'Available' ? p.status === 'Available for Booking' : p.status.includes('Upcoming')));

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      {/* Hero Header */}
      <section className="relative py-20 bg-rovis-deep text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop"
            alt="Rovis Projects"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
              Residential Plotted Portfolios
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            OUR RESIDENTIAL <br />
            <span className="gold-gradient-text italic font-normal">DEVELOPMENTS.</span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-gray-300 font-light leading-relaxed">
            Thoughtfully engineered residential plots and communities situated across key growth sectors of Prayagraj.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-3 mb-14">
          {['All', 'Available', 'Upcoming'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                filter === tab
                  ? 'bg-rovis-accent text-white shadow-md'
                  : 'bg-white dark:bg-[#121721] text-rovis-muted hover:text-rovis-text dark:hover:text-white border border-rovis-border dark:border-gray-800'
              }`}
            >
              {tab === 'All' ? 'All Developments' : tab === 'Available' ? 'Ready for Booking' : 'Upcoming Phases'}
            </button>
          ))}
        </div>

        {/* Projects List */}
        <div className="space-y-16">
          {filteredProjects.map((proj, idx) => (
            <div
              key={proj.id}
              className="bg-white dark:bg-[#111622] rounded-3xl border border-rovis-border dark:border-gray-800 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Image Section */}
              <div className="lg:col-span-6 relative group overflow-hidden" data-cursor="VIEW">
                <img
                  src={proj.heroImage}
                  alt={proj.name}
                  className="w-full h-full min-h-[350px] sm:min-h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-rovis-accent text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                    {proj.badge}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium tracking-wider border border-white/20">
                    {proj.type}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-semibold text-rovis-champagne uppercase tracking-wider block">
                    {proj.location}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                    {proj.name}
                  </h3>
                </div>
              </div>

              {/* Information Section */}
              <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-rovis-border dark:border-gray-800">
                    <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                      {proj.subtitle}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      {proj.status}
                    </span>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-rovis-muted leading-relaxed">
                    {proj.overview}
                  </p>

                  {/* Plot Dimensions Grid */}
                  <div className="mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-rovis-primary dark:text-gray-200 mb-3">
                      Plot Configurations
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {proj.plotSizes.map((plot) => (
                        <div
                          key={plot.label}
                          className="p-3 rounded-xl bg-rovis-bg dark:bg-[#181F2C] border border-rovis-border dark:border-gray-800 text-xs"
                        >
                          <div className="flex items-center justify-between font-bold text-rovis-primary dark:text-white">
                            <span>{plot.size}</span>
                            <span className="text-rovis-accent text-[11px]">{plot.dimensions}</span>
                          </div>
                          <p className="text-[11px] text-rovis-muted mt-1 truncate">
                            {plot.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Amenities Highlights */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {proj.amenities.slice(0, 4).map((am) => (
                      <span
                        key={am.title}
                        className="px-3 py-1 rounded-full bg-rovis-gold-light/60 dark:bg-rovis-accent/10 text-rovis-primary dark:text-gray-200 text-[11px] font-medium border border-rovis-border dark:border-gray-700"
                      >
                        ✓ {am.title}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 pt-6 border-t border-rovis-border dark:border-gray-800 flex flex-col sm:flex-row gap-3">
                  {proj.id === 'rovis-royal-city' ? (
                    <Link
                      to="/projects/rovis-royal-city"
                      className="flex-1 py-3 px-4 rounded-xl bg-rovis-primary hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Explore Microsite</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <button
                      onClick={() => openEnquiry(proj)}
                      className="flex-1 py-3 px-4 rounded-xl bg-rovis-primary hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Register Early Interest</span>
                      <Sparkles className="w-3.5 h-3.5 text-rovis-accent" />
                    </button>
                  )}

                  <button
                    onClick={() => openSiteVisit(proj)}
                    className="flex-1 py-3 px-4 rounded-xl bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Site Visit</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legal Disclaimer Box */}
        <div className="mt-16 p-6 rounded-2xl bg-white dark:bg-[#121721] border border-rovis-border dark:border-gray-800 text-xs text-rovis-muted flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-rovis-accent flex-shrink-0 mt-0.5" />
          <p>
            <strong className="text-rovis-primary dark:text-white">{siteData.disclaimer.title}:</strong> {siteData.disclaimer.text}
          </p>
        </div>
      </section>
    </div>
  );
}
