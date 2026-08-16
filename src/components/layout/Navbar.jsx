import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Phone,
  Sparkles,
  Download,
  Building2,
  MapPin,
  ImageIcon,
  Compass,
  FileText,
  Globe,
  ArrowRight
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { siteData } from '../../data/siteData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { openEnquiry, openBrochure } = useModal();
  const { lang, toggleLang, setLang, isHindi, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: t('nav.about', 'About'), path: '/about', icon: FileText },
    { name: t('nav.projects', 'Projects'), path: '/projects', icon: Building2 },
    { name: isHindi ? '3D अनुभव' : '3D View', path: '/#3d-viewer', isHash: true, icon: Compass },
    { name: t('nav.whyRovis', 'Why Rovis'), path: '/#why-rovis', isHash: true, icon: Compass },
    { name: t('nav.locations', 'Locations'), path: '/locations', icon: MapPin },
    { name: t('nav.gallery', 'Gallery'), path: '/gallery', icon: ImageIcon },
    { name: t('nav.contact', 'Contact'), path: '/contact', icon: Phone },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 bg-white/90 backdrop-blur-md border-b border-[#E2D8C6]/80 text-rovis-primary ${
        isScrolled ? 'py-3 shadow-md' : 'py-3.5'
      }`}
    >
      <div className="w-full px-3 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex flex-col items-start transition-transform duration-300 hover:scale-[1.02]"
        >
          <div className="flex items-center gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.2em] uppercase leading-none text-rovis-primary">
              ROVIS
            </span>
            <span className="w-2 h-2 rounded-full bg-rovis-accent inline-block" />
          </div>
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] font-semibold uppercase mt-0.5 text-rovis-accent">
            {isHindi ? 'बिल्डर एंड डेवलपर्स' : 'Builder & Developers'}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            if (link.isHash) {
              return (
                <a
                  key={link.name}
                  href={link.path}
                  className="text-xs font-bold uppercase tracking-wider text-rovis-text hover:text-rovis-accent transition-colors duration-200 relative group py-1"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rovis-accent transition-all duration-300 group-hover:w-full" />
                </a>
              );
            }
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs font-bold uppercase tracking-wider transition-colors duration-200 relative group py-1 ${
                  isActive ? 'text-rovis-accent font-black' : 'text-rovis-text hover:text-rovis-accent'
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-rovis-accent transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Action Utilities */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher Pill Button (EN / HI) */}
          <button
            onClick={toggleLang}
            aria-label="Switch Language (English / Hindi)"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 border border-rovis-border text-rovis-text hover:border-rovis-accent bg-white shadow-xs cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-rovis-accent" />
            <span className={!isHindi ? 'text-rovis-accent font-black' : 'opacity-70'}>EN</span>
            <span className="opacity-40">|</span>
            <span className={isHindi ? 'text-rovis-accent font-black' : 'opacity-70'}>हिन्दी</span>
          </button>

          {/* Brochure Trigger Button (Desktop) */}
          <button
            onClick={() => openBrochure()}
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border text-rovis-text border-rovis-border bg-white hover:border-rovis-accent shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-rovis-accent" />
            <span>{t('nav.brochure', 'Brochure')}</span>
          </button>

          {/* Quick Phone shortcut with Advisory Active pulse */}
          <a
            href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
            className="hidden xl:flex items-center gap-2 text-xs font-bold tracking-wider text-rovis-text hover:text-rovis-accent transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <Phone className="w-3.5 h-3.5 text-rovis-accent" />
            <span>{siteData.contact.phoneDisplay}</span>
          </a>

          {/* Enquire Now CTA Button */}
          <button
            onClick={() => openEnquiry()}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('nav.enquireNow', 'Enquire Now')}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open Mobile Menu"
            className="lg:hidden p-2 rounded-lg text-rovis-text hover:bg-gray-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-rovis-primary" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-50 lg:hidden shadow-2xl flex flex-col justify-between p-6 border-l border-rovis-border"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-rovis-border">
                  <div className="flex flex-col">
                    <span className="font-serif text-xl font-bold tracking-widest uppercase text-rovis-primary">
                      ROVIS
                    </span>
                    <span className="text-[9px] tracking-[0.25em] text-rovis-accent uppercase font-bold">
                      {isHindi ? 'बिल्डर एंड डेवलपर्स' : 'Builder & Developers'}
                    </span>
                  </div>

                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close Mobile Menu"
                    className="p-2 text-rovis-muted hover:text-rovis-primary rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <div className="mt-6 flex flex-col space-y-1">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    if (link.isHash) {
                      return (
                        <a
                          key={link.name}
                          href={link.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-rovis-text hover:bg-[#FAF5EC] hover:text-rovis-accent transition-colors"
                        >
                          <Icon className="w-4 h-4 text-rovis-accent" />
                          <span>{link.name}</span>
                        </a>
                      );
                    }
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                          isActive
                            ? 'bg-[#FAF5EC] text-rovis-accent font-black'
                            : 'text-rovis-text hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-rovis-accent" />
                        <span>{link.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Drawer Bottom Actions */}
              <div className="pt-6 border-t border-rovis-border space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openEnquiry();
                  }}
                  className="w-full py-3.5 rounded-full bg-rovis-accent text-white text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t('nav.enquireNow', 'Enquire Now')}</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBrochure();
                  }}
                  className="w-full py-3 rounded-full border border-rovis-border text-rovis-text hover:bg-gray-50 text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <Download className="w-4 h-4 text-rovis-accent" />
                  <span>{t('nav.downloadBrochure', 'Download Brochure')}</span>
                </button>

                <a
                  href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
                  className="w-full py-2.5 flex items-center justify-center gap-2 text-xs font-bold text-rovis-primary hover:text-rovis-accent transition-colors"
                >
                  <Phone className="w-4 h-4 text-rovis-accent" />
                  <span>{siteData.contact.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
