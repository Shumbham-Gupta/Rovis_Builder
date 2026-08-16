import React from 'react';
import HeroSection from '../sections/home/HeroSection';
import LiveActivityTicker from '../components/trust/LiveActivityTicker';
import TrustStrip from '../sections/home/TrustStrip';
import AboutSection from '../sections/home/AboutSection';
import FeaturedProject from '../sections/home/FeaturedProject';
import DevelopmentProgressTracker from '../components/trust/DevelopmentProgressTracker';
import RealEstateVisualizationSection from '../components/3d/RealEstateVisualizationSection';
import InteractiveMasterPlan from '../components/layout/InteractiveMasterPlan';
import VirtualTour360 from '../components/interactive/VirtualTour360';
import WhyRovis from '../sections/home/WhyRovis';
import LocationSection from '../sections/home/LocationSection';
import RequestVideoCta from '../components/trust/RequestVideoCta';
import PropertyExplorer from '../sections/home/PropertyExplorer';
import EmiAndGrowthCalculator from '../components/calculator/EmiAndGrowthCalculator';
import GalleryPreview from '../sections/home/GalleryPreview';
import TestimonialsSection from '../sections/home/TestimonialsSection';
import CtaBanner from '../sections/home/CtaBanner';
import ContactSplit from '../sections/home/ContactSplit';

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      {/* 1. Luminous Hero with Multi-Property Spotlight */}
      <HeroSection />

      {/* 2. Live On-Ground Activity Social Proof Ticker */}
      <LiveActivityTicker />

      {/* 3. Trust & Key Metric Strip */}
      <TrustStrip />

      {/* 4. Brand Narrative & Heritage Overview */}
      <AboutSection />

      {/* 5. Signature Development Showcase (Rovis Royal City) */}
      <FeaturedProject />

      {/* 6. On-Ground Construction & Development Milestone Tracker */}
      <DevelopmentProgressTracker />

      {/* 7. Interactive 3D Real Estate Multi-Story Towers & Site Map Visualization */}
      <RealEstateVisualizationSection />

      {/* 8. Interactive Master Subdivision & Plot Layout Grid */}
      <InteractiveMasterPlan />

      {/* 9. 360° Interactive Virtual Site Tour with Hotspots */}
      <VirtualTour360 />

      {/* 10. Why Choose Rovis (Cashmere Sandstone Luxury Section) */}
      <WhyRovis />

      {/* 11. Strategic Location & Growth Corridor Map */}
      <LocationSection />

      {/* 12. WhatsApp Drone & Site Video Lead Magnet */}
      <RequestVideoCta />

      {/* 13. Smart Plot Discovery Explorer (Filter by Size & Vastu) */}
      <PropertyExplorer />

      {/* 14. Plot Loan EMI & 5-Year Capital Growth Estimator */}
      <EmiAndGrowthCalculator />

      {/* 15. Editorial Photo Gallery Preview */}
      <GalleryPreview />

      {/* 16. Verified Resident Reviews Infinite Marquee */}
      <TestimonialsSection />

      {/* 17. Action CTA Banner */}
      <CtaBanner />

      {/* 18. Direct Developer Contact & Office Location */}
      <ContactSplit />
    </main>
  );
}
