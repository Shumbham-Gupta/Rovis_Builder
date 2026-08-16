import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  Sparkles,
  Maximize2,
  Filter,
  CheckCircle,
  Search
} from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useModal } from '../../context/ModalContext';

export default function PropertyExplorer() {
  const { openEnquiry } = useModal();
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');

  const locations = ['All', 'Naini', 'Mungari'];
  const propertyTypes = ['All', 'Residential Plots', 'Residential Land'];
  const sizeOptions = ['All', '1,000 sq.ft.', '1,200 sq.ft.', '1,500 sq.ft.', '2,000+ sq.ft.'];

  // Flatten searchable plot configurations
  const propertyList = useMemo(() => {
    const list = [];
    siteData.projects.forEach((proj) => {
      proj.plotSizes.forEach((plot, index) => {
        list.push({
          id: `${proj.id}-${index}`,
          projectId: proj.id,
          projectSlug: proj.slug,
          projectName: proj.name,
          location: proj.location,
          locationArea: proj.location.includes('Mungari') ? 'Mungari' : 'Naini',
          type: proj.type,
          sizeLabel: plot.label,
          sizeVal: plot.size,
          dimensions: plot.dimensions,
          idealFor: plot.idealFor,
          image: proj.gallery[index % proj.gallery.length]?.url || proj.heroImage,
          status: proj.status,
          priceNote: plot.priceNote || 'Price on Request',
          badge: proj.badge
        });
      });
    });
    return list;
  }, []);

  const filteredProperties = useMemo(() => {
    return propertyList.filter((item) => {
      const matchLoc = selectedLocation === 'All' || item.locationArea === selectedLocation;
      const matchType = selectedType === 'All' || item.type === selectedType;
      const matchSize = selectedSize === 'All' || item.sizeVal === selectedSize;
      return matchLoc && matchType && matchSize;
    });
  }, [propertyList, selectedLocation, selectedType, selectedSize]);

  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-[#0B0F17] transition-colors border-y border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-rovis-accent" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
              Plotted Opportunities
            </span>
            <span className="h-0.5 w-6 bg-rovis-accent" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-rovis-primary dark:text-white tracking-tight">
            FIND YOUR NEXT ADDRESS.
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            Browse verified plotted residential configurations across Prayagraj. Filter by location and preferred plot size.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-rovis-bg dark:bg-[#121722] p-4 sm:p-6 rounded-2xl border border-rovis-border dark:border-gray-800 mb-12 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rovis-primary dark:text-white mb-4">
            <Filter className="w-4 h-4 text-rovis-accent" />
            <span>Refine Search Criteria</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Location Selector */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-rovis-muted mb-1.5">
                Location Area
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rovis-border dark:border-gray-700 bg-white dark:bg-[#0A0D14] text-xs text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === 'All' ? 'All Locations (Prayagraj)' : loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-rovis-muted mb-1.5">
                Property Category
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rovis-border dark:border-gray-700 bg-white dark:bg-[#0A0D14] text-xs text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
              >
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === 'All' ? 'All Categories' : type}
                  </option>
                ))}
              </select>
            </div>

            {/* Plot Size */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-rovis-muted mb-1.5">
                Plot Dimension / Area
              </label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rovis-border dark:border-gray-700 bg-white dark:bg-[#0A0D14] text-xs text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
              >
                {sizeOptions.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz === 'All' ? 'All Plot Dimensions' : sz}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProperties.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white dark:bg-[#121721] rounded-2xl border border-rovis-border dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1"
                data-cursor="EXPLORE"
              >
                {/* Image Container with Zoom & Badges */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.sizeLabel}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-rovis-accent text-white text-[10px] font-bold uppercase tracking-wider shadow">
                      {item.badge}
                    </span>
                  </div>

                  {/* Size Indicator Badge bottom */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="font-serif text-lg font-bold">{item.sizeVal}</span>
                    <span className="bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-medium border border-white/20">
                      {item.dimensions}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-rovis-muted mb-1">
                      <MapPin className="w-3.5 h-3.5 text-rovis-accent" />
                      <span>{item.location}</span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-rovis-primary dark:text-white group-hover:text-rovis-accent transition-colors">
                      {item.projectName}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-rovis-accent mt-0.5">
                      {item.sizeLabel}
                    </p>

                    <p className="mt-3 text-xs text-rovis-muted leading-relaxed line-clamp-2">
                      {item.idealFor}
                    </p>
                  </div>

                  {/* Footer Bar & CTAs */}
                  <div className="mt-6 pt-4 border-t border-rovis-border dark:border-gray-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-rovis-muted block">
                        Verified Pricing
                      </span>
                      <span className="text-xs font-bold text-rovis-primary dark:text-white">
                        {item.priceNote}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={item.projectId === 'rovis-royal-city' ? '/projects/rovis-royal-city' : '/projects'}
                        className="px-3.5 py-2 rounded-lg bg-rovis-bg dark:bg-[#181F2C] hover:bg-rovis-accent hover:text-white text-rovis-text dark:text-gray-200 text-xs font-semibold uppercase tracking-wider transition-colors border border-rovis-border dark:border-gray-700"
                      >
                        Details
                      </Link>

                      <button
                        onClick={() => openEnquiry({ name: `${item.projectName} - ${item.sizeVal}` })}
                        className="p-2 rounded-lg bg-rovis-accent hover:bg-rovis-accent-hover text-white transition-colors"
                        aria-label="Enquire for this plot"
                      >
                        <Sparkles className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-16 bg-rovis-bg dark:bg-[#121722] rounded-2xl border border-rovis-border dark:border-gray-800">
            <Search className="w-10 h-10 text-rovis-muted mx-auto mb-3" />
            <h4 className="font-serif text-lg font-bold text-rovis-primary dark:text-white">
              No matching configurations found
            </h4>
            <p className="text-xs text-rovis-muted mt-1">
              Try resetting your filters or contact our team directly for custom land parcels.
            </p>
            <button
              onClick={() => {
                setSelectedLocation('All');
                setSelectedType('All');
                setSelectedSize('All');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-rovis-accent text-white text-xs font-semibold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
