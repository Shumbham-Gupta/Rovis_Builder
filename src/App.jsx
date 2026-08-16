import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider } from './context/ModalContext';
import { LanguageProvider } from './context/LanguageContext';

// Common Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/common/ScrollProgress';
import ScrollToTop from './components/common/ScrollToTop';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import EnquiryModal from './components/modals/EnquiryModal';
import SiteVisitModal from './components/modals/SiteVisitModal';
import DownloadBrochureModal from './components/modals/DownloadBrochureModal';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import RudranshInfrastructurePage from './pages/RudranshInfrastructurePage';
import LocationsPage from './pages/LocationsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ModalProvider>
          <Router>
            <div className="flex flex-col min-h-screen relative selection:bg-rovis-accent selection:text-white">
              {/* Top Swarna Gold Scroll Progress Bar */}
              <ScrollProgress />

              {/* Scroll to Top on route change */}
              <ScrollToTop />

              {/* Global Navbar */}
              <Navbar />

              {/* Page Content Routes */}
              <div className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/rovis-royal-city" element={<ProjectDetailPage />} />
                  <Route path="/projects/rudransh-infrastructure" element={<RudranshInfrastructurePage />} />
                  <Route path="/locations" element={<LocationsPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>

              {/* Global Modals */}
              <EnquiryModal />
              <SiteVisitModal />
              <DownloadBrochureModal />

              {/* Floating WhatsApp CTA */}
              <FloatingWhatsApp />

              {/* Global Luxury Footer */}
              <Footer />
            </div>
          </Router>
        </ModalProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
