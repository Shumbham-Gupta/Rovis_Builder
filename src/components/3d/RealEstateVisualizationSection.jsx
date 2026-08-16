import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Layers,
  MapPin,
  Maximize2,
  Minimize2,
  RotateCcw,
  Plus,
  Minus,
  Play,
  Pause,
  Building,
  Car,
  CheckCircle2,
  Sparkles,
  Info,
  Calendar,
  Eye,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import Building3DCanvas from './Building3DCanvas';
import { buildings3DData } from '../../data/buildings3DData';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

export default function RealEstateVisualizationSection() {
  const { openEnquiry, openSiteVisit } = useModal();
  const { isHindi } = useLanguage();
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const [mode, setMode] = useState('single'); // 'single' | 'map'
  const [selectedBuildingId, setSelectedBuildingId] = useState('building-01');
  const [hoveredFloor, setHoveredFloor] = useState(null);
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHint, setShowHint] = useState(true);

  const activeBuilding = buildings3DData.find((b) => b.id === selectedBuildingId) || buildings3DData[0];

  const handleSelectBuilding = (bId) => {
    setSelectedBuildingId(bId);
    setMode('single');
    setHoveredFloor(null);
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleUserInteracted = () => {
    if (showHint) setShowHint(false);
  };

  return (
    <section id="3d-viewer" className="py-20 lg:py-28 bg-[#FAF5EC] transition-colors border-y border-[#E2D8C6] relative overflow-hidden">
      {/* Background Decorative Gold Ambient Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-rovis-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-2.5 px-3.5 py-1 rounded-full bg-white border border-rovis-accent/35 shadow-xs">
              <Compass className="w-3.5 h-3.5 text-rovis-accent animate-spin-slow" />
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-rovis-accent">
                {isHindi ? 'इंटरेक्टिव 3D वर्चुअल दृश्य • प्रयागराज' : 'Interactive 3D Virtual Twin • Prayagraj'}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary">
              {isHindi ? 'परियोजना का सजीव 3D डिजिटल अवलोकन' : 'EXPLORE MULTI-STORY BUILDINGS & SITE IN 3D'}
            </h2>

            <p className="mt-2.5 text-xs sm:text-sm text-rovis-muted max-w-2xl leading-relaxed">
              {isHindi
                ? 'बहुमंजिला टॉवरों को 360° घुमाएं, मंजिलों की पैमाइश जांचें और पूरे टाउनशिप 3D मास्टर प्लान का घर बैठे सजीव अनुभव लें:'
                : 'Freely rotate architectural multi-story towers in 360°, inspect individual floor tiers, or explore the full master township site plan in real-time WebGL.'}
            </p>
          </div>

          {/* Mode Switcher Tabs (3D Buildings vs 3D Site Map) */}
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-white border border-[#E2D8C6] shadow-xs flex-shrink-0">
            <button
              onClick={() => setMode('single')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                mode === 'single'
                  ? 'bg-rovis-accent text-white shadow-md'
                  : 'text-rovis-text hover:text-rovis-accent'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>{isHindi ? '3D टॉवर व्यू' : '3D Building Viewer'}</span>
            </button>

            <button
              onClick={() => {
                setMode('map');
                setHoveredFloor(null);
              }}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                mode === 'map'
                  ? 'bg-rovis-accent text-white shadow-md'
                  : 'text-rovis-text hover:text-rovis-accent'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isHindi ? '3D संपूर्ण साइट मैप' : '3D Master Site Map'}</span>
            </button>
          </div>
        </div>

        {/* Main 3D Canvas Viewport Box */}
        <div
          ref={containerRef}
          className="relative bg-gradient-to-b from-[#F7F2E8] to-[#EDE3D2] rounded-3xl border-2 border-[#E2D8C6] shadow-2xl overflow-hidden min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] flex flex-col justify-between"
        >
          {/* Top Floating Bar: Building Selector in Single Mode */}
          {mode === 'single' && (
            <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
              {/* Building Selector Pill Group */}
              <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2D8C6] shadow-lg pointer-events-auto">
                {buildings3DData.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleSelectBuilding(b.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                      selectedBuildingId === b.id
                        ? 'bg-rovis-accent text-white shadow-xs'
                        : 'text-rovis-text hover:bg-gray-100 hover:text-rovis-accent'
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-80">{b.code}</span>
                    <span>{b.name.split(' ')[1] || b.name}</span>
                  </button>
                ))}
              </div>

              {/* Floor Highlight Hover Notification Pill */}
              <AnimatePresence>
                {hoveredFloor && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="px-4 py-1.5 rounded-full bg-[#182333]/90 text-white backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-2 pointer-events-auto"
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                    <span className="font-serif text-xs font-bold text-rovis-champagne">
                      {isHindi ? hoveredFloor.floorInfo?.nameHi : hoveredFloor.floorInfo?.name}
                    </span>
                    <span className="text-[11px] text-gray-300">
                      • {hoveredFloor.floorInfo?.type} ({hoveredFloor.floorInfo?.availableUnits} {isHindi ? 'इकाइयां' : 'Units'})
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Top Floating Status in Map Mode */}
          {mode === 'map' && (
            <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-[#E2D8C6] shadow-lg pointer-events-auto flex items-center gap-2 text-xs text-rovis-primary">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold uppercase tracking-wider">
                {isHindi ? 'टाउनशिप साइट मैप • किसी भी टॉवर पर क्लिक करें' : 'Master Site Plan • Click any Building Pin to Inspect'}
              </span>
            </div>
          )}

          {/* 3D WebGL Canvas Component */}
          <Building3DCanvas
            ref={canvasRef}
            mode={mode}
            selectedBuildingId={selectedBuildingId}
            onSelectBuilding={handleSelectBuilding}
            onFloorHover={setHoveredFloor}
            onUserInteracted={handleUserInteracted}
            isAutoRotateEnabled={isAutoRotate}
          />

          {/* Floating First-Time Guidance Hint */}
          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="absolute top-20 left-1/2 -translate-x-1/2 z-20 bg-black/75 text-white backdrop-blur-md px-5 py-2 rounded-full text-xs border border-white/20 shadow-xl flex items-center gap-3 pointer-events-auto"
              >
                <span>
                  {isHindi
                    ? '🖱️ ड्रैग करके 360° घुमाएं • स्क्रॉल से ज़ूम करें • डबल क्लिक से फ़ोकस करें'
                    : '🖱️ Drag to rotate 360° • Scroll to zoom • Double click to focus'}
                </span>
                <button
                  onClick={() => setShowHint(false)}
                  className="text-rovis-champagne font-bold hover:underline text-[11px] cursor-pointer"
                >
                  ✕
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Minimal HUD Controls (Bottom Left) */}
          <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2 pointer-events-auto">
            <div className="flex items-center gap-1 p-1 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2D8C6] shadow-lg">
              <button
                onClick={() => canvasRef.current?.zoomIn()}
                aria-label="Zoom In"
                className="w-8 h-8 rounded-xl bg-rovis-bg hover:bg-rovis-accent hover:text-white text-rovis-primary flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>

              <button
                onClick={() => canvasRef.current?.zoomOut()}
                aria-label="Zoom Out"
                className="w-8 h-8 rounded-xl bg-rovis-bg hover:bg-rovis-accent hover:text-white text-rovis-primary flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <button
                onClick={() => canvasRef.current?.resetView()}
                aria-label="Reset Camera View"
                title="Reset Camera"
                className="w-8 h-8 rounded-xl bg-rovis-bg hover:bg-rovis-accent hover:text-white text-rovis-primary flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setIsAutoRotate(!isAutoRotate)}
                aria-label={isAutoRotate ? 'Pause Auto Rotation' : 'Start Auto Rotation'}
                title={isAutoRotate ? 'Pause Rotation' : 'Auto Rotate'}
                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors shadow-2xs cursor-pointer ${
                  isAutoRotate
                    ? 'bg-rovis-gold-light text-rovis-accent border border-rovis-accent/30'
                    : 'bg-rovis-bg text-rovis-muted hover:text-rovis-primary'
                }`}
              >
                {isAutoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                title="Fullscreen 3D Viewer"
                className="w-8 h-8 rounded-xl bg-rovis-bg hover:bg-rovis-accent hover:text-white text-rovis-primary flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Floating Information Panel on Right (Single Mode) */}
          {mode === 'single' && (
            <div className="absolute bottom-6 right-6 z-20 max-w-sm w-full pointer-events-auto hidden sm:block">
              <motion.div
                key={activeBuilding.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="p-5 rounded-3xl bg-white/95 backdrop-blur-md border-2 border-[#E2D8C6] shadow-xl text-rovis-primary space-y-3.5"
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E2D8C6]">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-rovis-accent">
                      Tower {activeBuilding.code} • {isHindi ? activeBuilding.statusHi : activeBuilding.status}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-rovis-primary mt-0.5">
                      {isHindi ? activeBuilding.nameHi : activeBuilding.name}
                    </h3>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                    {activeBuilding.floors} Floors
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-xl bg-[#FAF5EC] border border-[#E2D8C6]">
                    <span className="text-[10px] text-rovis-muted block font-semibold">{isHindi ? 'कुल आवास' : 'Total Units'}</span>
                    <span className="font-serif text-sm font-bold text-rovis-primary">{activeBuilding.units} Units</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#FAF5EC] border border-[#E2D8C6]">
                    <span className="text-[10px] text-rovis-muted block font-semibold">{isHindi ? 'पार्किंग' : 'Parking'}</span>
                    <span className="font-serif text-sm font-bold text-rovis-primary">{activeBuilding.parking.split(' ')[0]} Levels</span>
                  </div>
                </div>

                <p className="text-[11px] text-rovis-muted leading-relaxed">
                  <strong className="text-rovis-primary">{isHindi ? 'प्रकार:' : 'Type:'} </strong>
                  {isHindi ? activeBuilding.typeHi : activeBuilding.type}
                </p>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setMode('map')}
                    className="flex-1 py-2 px-3 rounded-xl border border-rovis-border bg-white hover:bg-gray-50 text-rovis-primary text-[11px] font-bold uppercase tracking-wider transition-colors text-center cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <Layers className="w-3.5 h-3.5 text-rovis-accent" />
                    <span>{isHindi ? 'मैप पर देखें' : 'View on Map'}</span>
                  </button>

                  <button
                    onClick={() => openEnquiry({ name: `${activeBuilding.name} (${activeBuilding.type})` })}
                    className="flex-1 py-2 px-3 rounded-xl bg-rovis-accent hover:bg-rovis-accent-hover text-white text-[11px] font-bold uppercase tracking-wider transition-colors text-center shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isHindi ? 'पूछताछ' : 'Enquire'}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </div>

        {/* Bottom Mobile Drawer for Building Specs when on Mobile */}
        {mode === 'single' && (
          <div className="mt-6 sm:hidden p-5 rounded-3xl bg-white border border-[#E2D8C6] shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-rovis-primary">
                {isHindi ? activeBuilding.nameHi : activeBuilding.name}
              </h3>
              <span className="px-3 py-1 rounded-full bg-rovis-gold-light text-rovis-accent text-xs font-bold">
                {activeBuilding.floors} Floors
              </span>
            </div>

            <p className="text-xs text-rovis-muted">
              {isHindi ? activeBuilding.taglineHi : activeBuilding.tagline}
            </p>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setMode('map')}
                className="flex-1 py-2.5 rounded-xl border border-rovis-border text-rovis-primary text-xs font-bold uppercase tracking-wider text-center"
              >
                {isHindi ? 'साइट मैप पर देखें' : 'View on Map'}
              </button>
              <button
                onClick={() => openEnquiry({ name: activeBuilding.name })}
                className="flex-1 py-2.5 rounded-xl bg-rovis-accent text-white text-xs font-bold uppercase tracking-wider text-center"
              >
                {isHindi ? 'पूछताछ करें' : 'Enquire Now'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
