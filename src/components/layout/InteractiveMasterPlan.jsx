import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Compass,
  Grid,
  Sun,
  CheckCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Filter
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

const plotsData = [
  // Block A (East Facing - Main 30ft Avenue)
  { id: '101', number: '101', size: '1,500 sq.ft.', gaj: '167 Gaj', dimensions: "30' × 50'", facing: 'East (पूर्वाभिमुख)', isCorner: true, road: '30ft Main Avenue', status: 'Available', type: 'Premium Villa Plot' },
  { id: '102', number: '102', size: '1,200 sq.ft.', gaj: '133 Gaj', dimensions: "30' × 40'", facing: 'East (पूर्वाभिमुख)', isCorner: false, road: '30ft Main Avenue', status: 'Available', type: 'Standard Villa Plot' },
  { id: '103', number: '103', size: '1,200 sq.ft.', gaj: '133 Gaj', dimensions: "30' × 40'", facing: 'East (पूर्वाभिमुख)', isCorner: false, road: '30ft Main Avenue', status: 'Available', type: 'Standard Villa Plot' },
  { id: '104', number: '104', size: '1,000 sq.ft.', gaj: '111 Gaj', dimensions: "25' × 40'", facing: 'East (पूर्वाभिमुख)', isCorner: false, road: '30ft Main Avenue', status: 'Available', type: 'Compact Villa Plot' },
  { id: '105', number: '105', size: '1,500 sq.ft.', gaj: '167 Gaj', dimensions: "30' × 50'", facing: 'North-East (ईशान कोण)', isCorner: true, road: '30ft Main Avenue', status: 'Available', type: 'Corner Grand Plot' },

  // Block B (North Facing - 25ft Internal Road)
  { id: '106', number: '106', size: '1,200 sq.ft.', gaj: '133 Gaj', dimensions: "30' × 40'", facing: 'North (उत्तराभिमुख)', isCorner: true, road: '25ft Sector Road', status: 'Available', type: 'Standard Villa Plot' },
  { id: '107', number: '107', size: '1,000 sq.ft.', gaj: '111 Gaj', dimensions: "25' × 40'", facing: 'North (उत्तराभिमुख)', isCorner: false, road: '25ft Sector Road', status: 'Available', type: 'Compact Villa Plot' },
  { id: '108', number: '108', size: '1,200 sq.ft.', gaj: '133 Gaj', dimensions: "30' × 40'", facing: 'North (उत्तराभिमुख)', isCorner: false, road: '25ft Sector Road', status: 'Reserved', type: 'Standard Villa Plot' },
  { id: '109', number: '109', size: '1,500 sq.ft.', gaj: '167 Gaj', dimensions: "30' × 50'", facing: 'North (उत्तराभिमुख)', isCorner: false, road: '25ft Sector Road', status: 'Available', type: 'Premium Villa Plot' },
  { id: '110', number: '110', size: '2,000 sq.ft.', gaj: '222 Gaj', dimensions: "40' × 50'", facing: 'North-East (ईशान कोण)', isCorner: true, road: '25ft Sector Road', status: 'Available', type: 'Grand Estate Plot' },

  // Block C (Park Facing / Green Belt)
  { id: '111', number: '111', size: '1,200 sq.ft.', gaj: '133 Gaj', dimensions: "30' × 40'", facing: 'East (पूर्वाभिमुख)', isCorner: false, road: '25ft Boulevard', status: 'Available', type: 'Park View Plot' },
  { id: '112', number: '112', size: '1,500 sq.ft.', gaj: '167 Gaj', dimensions: "30' × 50'", facing: 'East (पूर्वाभिमुख)', isCorner: false, road: '25ft Boulevard', status: 'Available', type: 'Park View Plot' },
  { id: '113', number: '113', size: '1,000 sq.ft.', gaj: '111 Gaj', dimensions: "25' × 40'", facing: 'North (उत्तराभिमुख)', isCorner: false, road: '25ft Boulevard', status: 'Available', type: 'Compact Villa Plot' },
  { id: '114', number: '114', size: '2,000 sq.ft.', gaj: '222 Gaj', dimensions: "40' × 50'", facing: 'North (उत्तराभिमुख)', isCorner: true, road: '25ft Boulevard', status: 'Available', type: 'Grand Estate Plot' },
];

export default function InteractiveMasterPlan() {
  const { openEnquiry, openSiteVisit } = useModal();
  const { t, isHindi } = useLanguage();
  const [selectedPlot, setSelectedPlot] = useState(plotsData[0]);
  const [filterFacing, setFilterFacing] = useState('All');

  const filteredPlots = plotsData.filter((p) => {
    if (filterFacing === 'All') return true;
    if (filterFacing === 'East') return p.facing.includes('East') || p.facing.includes('पूर्वाभिमुख');
    if (filterFacing === 'North') return p.facing.includes('North') || p.facing.includes('उत्तराभिमुख');
    if (filterFacing === 'Corner') return p.isCorner;
    return true;
  });

  return (
    <section className="py-20 bg-white dark:bg-[#0A101A] transition-colors border-y border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <Compass className="w-4 h-4 text-rovis-accent" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                {t('masterPlan.eyebrow', 'Interactive Layout Explorer • अभिन्यास मानचित्र')}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white">
              {t('masterPlan.title', 'ROVIS ROYAL CITY MASTER LAYOUT')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-rovis-muted max-w-xl">
              {t('masterPlan.subtitle', 'Click on any demarcated plot on the interactive visual grid below to view live dimensions, Gaj area, and Vastu orientation.')}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-rovis-muted mr-1 hidden sm:inline flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            {[
              { id: 'All', label: t('masterPlan.filterAll', 'All Plots (सभी भूखंड)') },
              { id: 'East', label: t('masterPlan.filterEast', 'East Facing (पूर्वाभिमुख)') },
              { id: 'North', label: t('masterPlan.filterNorth', 'North Facing (उत्तराभिमुख)') },
              { id: 'Corner', label: t('masterPlan.filterCorner', 'Corner Plots') }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterFacing(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  filterFacing === f.id
                    ? 'bg-rovis-accent text-white shadow-md'
                    : 'bg-rovis-bg dark:bg-[#121A28] text-rovis-muted hover:text-rovis-primary dark:hover:text-white border border-rovis-border dark:border-gray-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Master Grid Map & Sidebar Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Visual Layout Map Box */}
          <div className="lg:col-span-8 bg-rovis-bg dark:bg-[#070D14] p-6 sm:p-8 rounded-3xl border-2 border-rovis-border dark:border-gray-800 shadow-xl relative overflow-hidden">
            {/* Top North Indicator */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-rovis-border/80 dark:border-gray-800">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rovis-primary dark:text-white">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Sector A & B Layout • Naini, Prayagraj</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-rovis-accent bg-white dark:bg-[#121A28] px-3 py-1.5 rounded-full border border-rovis-border dark:border-gray-700 shadow-xs">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>↑ NORTH (उत्तर)</span>
              </div>
            </div>

            {/* Road Label Top */}
            <div className="w-full bg-[#182333] text-rovis-champagne text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-center py-2 rounded-xl mb-4 shadow-inner border border-white/10">
              ━━ 30 FT WIDE MAIN ENTRANCE BOULEVARD ━━
            </div>

            {/* Visual Subdivision Plots Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
              {plotsData.slice(0, 10).map((plot) => {
                const isSelected = selectedPlot?.id === plot.id;
                const isMatchFilter = filteredPlots.some((p) => p.id === plot.id);
                const isReserved = plot.status === 'Reserved';

                return (
                  <button
                    key={plot.id}
                    onClick={() => setSelectedPlot(plot)}
                    className={`relative p-3.5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[110px] ${
                      isSelected
                        ? 'bg-rovis-accent text-white border-rovis-accent ring-4 ring-rovis-accent/25 scale-[1.03] shadow-xl z-10'
                        : isReserved
                        ? 'bg-gray-200 dark:bg-gray-900 border-gray-300 dark:border-gray-800 opacity-50 cursor-not-allowed'
                        : isMatchFilter
                        ? 'bg-white dark:bg-[#0F1722] border-rovis-border dark:border-gray-700 text-rovis-primary dark:text-gray-200 hover:border-rovis-accent hover:shadow-md'
                        : 'bg-white/40 dark:bg-[#0F1722]/40 border-dashed border-gray-300 dark:border-gray-800 opacity-40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-xs font-bold ${isSelected ? 'text-white' : 'text-rovis-accent'}`}>
                          #{plot.number}
                        </span>
                        {plot.isCorner && (
                          <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                          }`}>
                            Corner
                          </span>
                        )}
                      </div>
                      <span className="font-serif text-sm font-bold block mt-1">
                        {plot.size}
                      </span>
                    </div>

                    <div className="mt-2 pt-1.5 border-t border-current/15 flex items-center justify-between text-[10px] opacity-90">
                      <span>{plot.gaj}</span>
                      <span>{plot.facing.split(' ')[0]}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Internal 25ft Sector Road */}
            <div className="w-full bg-[#182333] text-gray-400 text-[10px] font-mono uppercase tracking-[0.2em] text-center py-1.5 rounded-lg mb-6 border border-white/5">
              ━━ 25 FT SECTOR ROAD & STORM DRAINAGE ━━
            </div>

            {/* Green Buffer / Park Facing Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {plotsData.slice(10).map((plot) => {
                const isSelected = selectedPlot?.id === plot.id;
                const isMatchFilter = filteredPlots.some((p) => p.id === plot.id);

                return (
                  <button
                    key={plot.id}
                    onClick={() => setSelectedPlot(plot)}
                    className={`relative p-3.5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[105px] ${
                      isSelected
                        ? 'bg-rovis-accent text-white border-rovis-accent ring-4 ring-rovis-accent/25 scale-[1.03] shadow-xl z-10'
                        : isMatchFilter
                        ? 'bg-white dark:bg-[#0F1722] border-rovis-border dark:border-gray-700 text-rovis-primary dark:text-gray-200 hover:border-rovis-accent hover:shadow-md'
                        : 'bg-white/40 dark:bg-[#0F1722]/40 border-dashed border-gray-300 dark:border-gray-800 opacity-40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-xs font-bold ${isSelected ? 'text-white' : 'text-rovis-accent'}`}>
                          #{plot.number}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        }`}>
                          Park Front
                        </span>
                      </div>
                      <span className="font-serif text-sm font-bold block mt-1">
                        {plot.size}
                      </span>
                    </div>

                    <div className="mt-2 pt-1.5 border-t border-current/15 flex items-center justify-between text-[10px] opacity-90">
                      <span>{plot.gaj}</span>
                      <span>{plot.facing.split(' ')[0]}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Legend */}
            <div className="mt-6 pt-4 border-t border-rovis-border dark:border-gray-800 flex flex-wrap items-center justify-between text-xs text-rovis-muted gap-3">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-white dark:bg-[#0F1722] border border-rovis-accent" /> Available Plot
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-amber-500/20 border border-amber-500" /> Corner Option
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-gray-300 dark:bg-gray-800" /> Reserved
                </span>
              </div>
              <span className="text-[11px] font-medium text-rovis-accent">
                * Click on any plot to inspect details
              </span>
            </div>
          </div>

          {/* Right Sidebar Inspector Card */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              {selectedPlot && (
                <motion.div
                  key={selectedPlot.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-[#0F1722] p-6 sm:p-8 rounded-3xl border-2 border-rovis-accent/40 shadow-2xl space-y-6"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-rovis-border dark:border-gray-800">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-accent">
                        {t('masterPlan.selectedSubdivision', 'Selected Subdivision')}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-rovis-primary dark:text-white mt-0.5">
                        Plot #{selectedPlot.number}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase">
                      {selectedPlot.status}
                    </span>
                  </div>

                  {/* Dimension Matrix */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-rovis-bg dark:bg-[#16202E] border border-rovis-border dark:border-gray-800">
                      <span className="text-rovis-muted block uppercase text-[10px] font-bold">{t('masterPlan.totalArea', 'Total Area')}</span>
                      <span className="font-serif text-base font-bold text-rovis-primary dark:text-white mt-0.5 block">{selectedPlot.size}</span>
                      <span className="text-rovis-accent font-semibold text-[11px]">≈ {selectedPlot.gaj}</span>
                    </div>

                    <div className="p-3 rounded-xl bg-rovis-bg dark:bg-[#16202E] border border-rovis-border dark:border-gray-800">
                      <span className="text-rovis-muted block uppercase text-[10px] font-bold">{t('masterPlan.dimensions', 'Dimensions')}</span>
                      <span className="font-serif text-base font-bold text-rovis-primary dark:text-white mt-0.5 block">{selectedPlot.dimensions}</span>
                      <span className="text-rovis-muted text-[11px]">Frontage × Depth</span>
                    </div>
                  </div>

                  {/* Vastu & Road Access Highlights */}
                  <div className="space-y-2.5 text-xs text-rovis-text dark:text-gray-300">
                    <div className="flex items-center justify-between py-2 border-b border-rovis-border/60 dark:border-gray-800">
                      <span className="text-rovis-muted">{t('masterPlan.orientation', 'Orientation:')}</span>
                      <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <Sun className="w-3.5 h-3.5" /> {selectedPlot.facing}
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-2 border-b border-rovis-border/60 dark:border-gray-800">
                      <span className="text-rovis-muted">{t('masterPlan.roadAccess', 'Road Access:')}</span>
                      <span className="font-bold text-rovis-primary dark:text-white">{selectedPlot.road}</span>
                    </div>

                    <div className="flex items-center justify-between py-2">
                      <span className="text-rovis-muted">{t('masterPlan.category', 'Category:')}</span>
                      <span className="font-bold text-rovis-accent">{selectedPlot.type}</span>
                    </div>
                  </div>

                  {/* CTAs for Selected Plot */}
                  <div className="pt-2 space-y-2.5">
                    <button
                      onClick={() => openEnquiry({ name: `Rovis Royal City - Plot #${selectedPlot.number} (${selectedPlot.size} / ${selectedPlot.gaj})` })}
                      className="w-full py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" /> {t('masterPlan.enquirePlot', 'Enquire for Plot')} #{selectedPlot.number}
                    </button>

                    <button
                      onClick={() => openSiteVisit({ name: `Rovis Royal City - Plot #${selectedPlot.number}` })}
                      className="w-full py-3 rounded-full border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      {t('masterPlan.inspectOnSite', 'Inspect Plot on Site')}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
