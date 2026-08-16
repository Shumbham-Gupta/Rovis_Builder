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
import { useLanguage } from '../context/LanguageContext';

export default function ProjectsPage() {
  const { openEnquiry, openSiteVisit } = useModal();
  const { t, isHindi } = useLanguage();
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? siteData.projects
    : siteData.projects.filter((p) => {
        if (filter === 'Available') return p.status === 'Available for Booking' || p.status.includes('Overview');
        return p.status.includes('Upcoming') || p.status.includes('Planning');
      });

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-rovis-bg transition-colors">
      {/* Hero Header in Warm Luminous Light Luxury */}
      <section className="relative py-20 bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary overflow-hidden border-b border-[#E2D8C6]">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop"
            alt="Rovis Projects"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-rovis-accent/30 shadow-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-rovis-accent" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-rovis-accent">
              {isHindi ? 'आवासीय भूखंड परियोजनाएं' : 'Residential Plotted Portfolios'}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-rovis-primary leading-tight">
            {isHindi ? 'हमारी आवासीय' : 'OUR RESIDENTIAL'} <br />
            <span className="gold-gradient-text italic font-normal">
              {isHindi ? 'परियोजनाएं एवं भूखंड।' : 'DEVELOPMENTS.'}
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-rovis-muted font-normal leading-relaxed">
            {isHindi
              ? 'प्रयागराज के प्रमुख विकास कॉरिडोर में स्थित वास्तु-सम्मत, सुनियोजित एवं स्पष्ट स्वामित्व वाले आवासीय भूखंड।'
              : 'Thoughtfully engineered residential plots and communities situated across key growth sectors of Prayagraj.'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-3 mb-14">
          {[
            { id: 'All', label: isHindi ? 'सभी योजनाएं' : 'All Projects' },
            { id: 'Available', label: isHindi ? 'बुकिंग चालू' : 'Available for Booking' },
            { id: 'Upcoming', label: isHindi ? 'आगामी चरण' : 'Upcoming Phases' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                filter === tab.id
                  ? 'bg-rovis-accent text-white shadow-md'
                  : 'bg-white text-rovis-text border border-rovis-border hover:border-rovis-accent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Project Cards List */}
        <div className="space-y-16">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl border border-rovis-border shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Column: Image */}
              <div className="lg:col-span-7 relative group min-h-[360px] lg:min-h-[460px]">
                <img
                  src={project.heroImage}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-rovis-accent text-white text-[11px] font-bold uppercase tracking-wider shadow">
                    {project.badge}
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium tracking-wider border border-white/20">
                    {project.type}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center gap-2 text-rovis-champagne text-xs font-semibold uppercase tracking-wider mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                    {project.name}
                  </h3>
                  {project.hindiName && (
                    <p className="text-sm font-bold text-rovis-champagne mt-0.5 font-['Noto_Sans_Devanagari',sans-serif]">
                      {project.hindiName}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: Project Info */}
              <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-rovis-border">
                    <span className="text-xs font-bold uppercase tracking-widest text-rovis-accent">
                      {project.status}
                    </span>
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      {isHindi ? 'ऑन-साइट सत्यापन उपलब्ध' : 'Verified Enclave'}
                    </span>
                  </div>

                  <h4 className="font-serif text-2xl font-bold text-rovis-primary mt-4">
                    {project.subtitle}
                  </h4>

                  <p className="mt-3 text-xs sm:text-sm text-rovis-muted leading-relaxed">
                    {project.overview}
                  </p>

                  {/* Highlights Grid */}
                  <div className="mt-6 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-rovis-primary block mb-2">
                      {isHindi ? 'मुख्य विशेषताएं' : 'Key Highlights'}
                    </span>
                    {project.highlights.slice(0, 3).map((hl) => (
                      <div key={hl.title} className="flex items-start gap-2 text-xs text-rovis-text">
                        <CheckCircle className="w-4 h-4 text-rovis-accent flex-shrink-0 mt-0.5" />
                        <span><strong className="text-rovis-primary">{hl.title}:</strong> {hl.description}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-8 pt-6 border-t border-rovis-border flex flex-col sm:flex-row gap-3">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="flex-1 py-3 px-4 rounded-xl bg-rovis-primary hover:bg-black text-white text-xs font-bold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <span>{isHindi ? 'विस्तार से देखें' : 'View Full Details'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => openSiteVisit(project)}
                    className="flex-1 py-3 px-4 rounded-xl bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{isHindi ? 'साइट विजिट बुक करें' : 'Book Site Visit'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
