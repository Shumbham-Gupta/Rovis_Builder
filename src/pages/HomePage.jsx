import React from 'react';
import HeroSection from '../sections/home/HeroSection';
import LiveActivityTicker from '../components/trust/LiveActivityTicker';
import TrustStrip from '../sections/home/TrustStrip';
import AboutSection from '../sections/home/AboutSection';
import StoryTimeline from '../sections/home/StoryTimeline';
import FeaturedProject from '../sections/home/FeaturedProject';
import DevelopmentProgressTracker from '../components/trust/DevelopmentProgressTracker';
import InteractiveMasterPlan from '../components/layout/InteractiveMasterPlan';
import VirtualTour360 from '../components/interactive/VirtualTour360';
import ProjectHighlights from '../sections/home/ProjectHighlights';
import WhyRovis from '../sections/home/WhyRovis';
import LegalProcessGuide from '../components/trust/LegalProcessGuide';
import VastuCompassVisualizer from '../components/vastu/VastuCompassVisualizer';
import LocationSection from '../sections/home/LocationSection';
import RequestVideoCta from '../components/trust/RequestVideoCta';
import PropertyExplorer from '../sections/home/PropertyExplorer';
import EmiAndGrowthCalculator from '../components/calculator/EmiAndGrowthCalculator';
import PlotComparisonMatrix from '../components/comparison/PlotComparisonMatrix';
import GalleryPreview from '../sections/home/GalleryPreview';
import TestimonialsSection from '../sections/home/TestimonialsSection';
import CtaBanner from '../sections/home/CtaBanner';
import ContactSplit from '../sections/home/ContactSplit';

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      {/* 1. Cinematic Hero with Multi-Property Carousel */}
      <HeroSection />

      {/* 2. Live Social Proof & Activity Ticker */}
      <LiveActivityTicker />

      {/* 3. Trust / Statistics Strip */}
      <TrustStrip />

      {/* 4. About Rovis (Prayagraj Heritage & Vastu Context) */}
      <AboutSection />

      {/* 5. Company Story Timeline */}
      <StoryTimeline />

      {/* 6. Featured Project (Rovis Royal City Showcase) */}
      <FeaturedProject />

      {/* 7. Live On-Ground Construction & Development Progress Tracker */}
      <DevelopmentProgressTracker />

      {/* 8. Interactive Master Subdivision & Plot Grid Explorer */}
      <InteractiveMasterPlan />

      {/* 9. 360° Interactive Virtual Site Tour Panorama */}
      <VirtualTour360 />

      {/* 10. Transparent 6-Step Legal & Land Registry Guide */}
      <LegalProcessGuide />

      {/* 11. Project Highlights */}
      <ProjectHighlights />

      {/* 12. Why Rovis (Dark Luxury Section) */}
      <WhyRovis />

      {/* 13. Interactive Vastu & Sunlight Direction Visualizer */}
      <VastuCompassVisualizer />

      {/* 14. Location & Connectivity Corridor */}
      <LocationSection />

      {/* 15. Direct Drone & Ground Video on WhatsApp Lead Magnet */}
      <RequestVideoCta />

      {/* 16. Interactive Property Discovery Explorer */}
      <PropertyExplorer />

      {/* 17. Land EMI & 5-Year Investment Growth Estimator */}
      <EmiAndGrowthCalculator />

      {/* 18. Side-by-Side Plot Comparison Matrix */}
      <PlotComparisonMatrix />

      {/* 19. Masonry Gallery Preview */}
      <GalleryPreview />

      {/* 20. Testimonials & Google Rating */}
      <TestimonialsSection />

      {/* 21. Conversion CTA Banner */}
      <CtaBanner />

      {/* 22. Contact & Callback Form */}
      <ContactSplit />
    </main>
  );
}
