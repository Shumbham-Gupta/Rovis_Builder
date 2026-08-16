import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Phone,
  Sun,
  Moon,
  ArrowRight,
  Sparkles,
  Building2,
  Compass,
  MapPin,
  Image as ImageIcon,
  Info,
  Download,
  Languages,
  Globe
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { siteData } from '../../data/siteData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { openEnquiry, openBrochure } = useModal();
  const { lang, toggleLang, isHindi, t } = useLanguage();
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: t('nav.about', 'About'), path: '/about', icon: Info },
    { name: t('nav.projects', 'Projects'), path: '/projects', icon: Building2 },
    { name: t('nav.whyRovis', 'Why Rovis'), path: '/#why-rovis', isHash: true, icon: Compass },
    { name: t('nav.locations', 'Locations'), path: '/locations', icon: MapPin },
    { name: t('nav.gallery', 'Gallery'), path: '/gallery', icon: ImageIcon },
    { name: t('nav.contact', 'Contact'), path: '/contact', icon: Phone },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 dark:bg-[#070D14]/95 backdrop-blur-md shadow-md py-3 border-b border-rovis-border/60 dark:border-gray-800/80'
          : isHomePage
          ? 'bg-gradient-to-b from-black/75 via-black/35 to-transparent py-4.5 text-white'
          : 'bg-white/95 dark:bg-[#070D14]/95 py-3.5 border-b border-rovis-border dark:border-gray-800'
      }`}
    >
      <div className="w-full px-3 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex flex-col items-start transition-transform duration-300 hover:scale-[1.02]"
        >
          <div className="flex items-center gap-2">
            <span
              className={`font-serif text-2xl sm:text-3xl font-bold tracking-[0.2em] uppercase leading-none transition-colors ${
                !isScrolled && isHomePage
                  ? 'text-white'
                  : 'text-rovis-primary dark:text-white'
              }`}
            >
              ROVIS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-rovis-accent inline-block" />
          </div>
          <span
            className={`text-[9px] sm:text-[10px] tracking-[0.3em] font-medium uppercase mt-0.5 transition-colors ${
              !isScrolled && isHomePage
                ? 'text-gray-300'
                : 'text-rovis-muted dark:text-gray-400'
            }`}
          >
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
                  className={`text-xs font-semibold uppercase tracking-wider transition-colors duration-200 relative group py-1 ${
                    !isScrolled && isHomePage
                      ? 'text-gray-200 hover:text-rovis-champagne'
                      : 'text-rovis-text dark:text-gray-300 hover:text-rovis-accent'
                  }`}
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
                className={`text-xs font-semibold uppercase tracking-wider transition-colors duration-200 relative group py-1 ${
                  isActive
                    ? 'text-rovis-accent font-bold'
                    : !isScrolled && isHomePage
                    ? 'text-gray-200 hover:text-rovis-champagne'
                    : 'text-rovis-text dark:text-gray-300 hover:text-rovis-accent'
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
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 border cursor-pointer ${
              !isScrolled && isHomePage
                ? 'border-white/30 text-white hover:bg-white/10'
                : 'border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-200 hover:border-rovis-accent'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-rovis-accent" />
            <span className={!isHindi ? 'text-rovis-accent font-black' : 'opacity-70'}>EN</span>
            <span className="opacity-40">|</span>
            <span className={isHindi ? 'text-rovis-accent font-black' : 'opacity-70'}>हिन्दी</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Dark/Light Theme"
            className={`p-2 rounded-full transition-colors ${
              !isScrolled && isHomePage
                ? 'text-white/80 hover:text-white hover:bg-white/10'
                : 'text-rovis-text dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-gray-700" />
            )}
          </button>

          {/* Brochure Trigger Button (Desktop) */}
          <button
            onClick={() => openBrochure()}
            className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors border cursor-pointer ${
              !isScrolled && isHomePage
                ? 'text-white border-white/20 hover:bg-white/10'
                : 'text-rovis-text dark:text-gray-200 border-rovis-border dark:border-gray-700 hover:border-rovis-accent'
            }`}
          >
            <Download className="w-3.5 h-3.5 text-rovis-accent" />
            <span>{t('nav.brochure', 'Brochure')}</span>
          </button>

          {/* Quick Phone shortcut with Advisory Active pulse */}
          <a
            href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
            className={`hidden xl:flex items-center gap-2 text-xs font-semibold tracking-wider transition-colors ${
              !isScrolled && isHomePage
                ? 'text-gray-200 hover:text-white'
                : 'text-rovis-text dark:text-gray-300 hover:text-rovis-accent'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <Phone className="w-3.5 h-3.5 text-rovis-accent" />
            <span>{siteData.contact.phoneDisplay}</span>
          </a>

          {/* Enquire Now CTA Button */}
          <button
            onClick={() => openEnquiry()}
            className="hidden sm:inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('nav.enquireNow', 'Enquire Now')}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open Mobile Menu"
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              !isScrolled && isHomePage
                ? 'text-white hover:bg-white/10'
                : 'text-rovis-text dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-[#070D14] z-50 lg:hidden shadow-2xl flex flex-col justify-between p-6 border-l border-rovis-border dark:border-gray-800"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-rovis-border dark:border-gray-800">
                  <div className="flex flex-col">
                    <span className="font-serif text-xl font-bold tracking-widest uppercase text-rovis-primary dark:text-white">
                      ROVIS
                    </span>
                    <span className="text-[9px] tracking-widest text-rovis-muted dark:text-gray-400 uppercase">
                      {isHindi ? 'बिल्डर एंड डेवलपर्स' : 'Builder & Developers'}
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close Menu"
                    className="p-2 text-gray-500 hover:text-rovis-primary dark:hover:text-white"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Mobile Language Switcher Row */}
                <div className="py-4 border-b border-rovis-border dark:border-gray-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-rovis-muted flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-rovis-accent" /> Language:
                  </span>
                  <div className="flex items-center gap-1 bg-rovis-bg dark:bg-[#121A28] p-1 rounded-full border border-rovis-border dark:border-gray-700">
                    <button
                      onClick={() => setLang('en')}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        !isHindi ? 'bg-rovis-accent text-white shadow' : 'text-rovis-muted'
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => setLang('hi')}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        isHindi ? 'bg-rovis-accent text-white shadow' : 'text-rovis-muted'
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>
                </div>

                {/* Mobile Links */}
                <div className="py-4 space-y-1.5">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    if (link.isHash) {
                      return (
                        <a
                          key={link.name}
                          href={link.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-rovis-text dark:text-gray-200 hover:bg-rovis-gold-light/40 dark:hover:bg-gray-800 transition-colors"
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="w-4 h-4 text-rovis-accent" />
                            {link.name}
                          </span>
                          <ArrowRight className="w-4 h-4 text-gray-400" />
                        </a>
                      );
                    }
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-rovis-accent/10 text-rovis-accent font-bold'
                            : 'text-rovis-text dark:text-gray-200 hover:bg-rovis-gold-light/40 dark:hover:bg-gray-800'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="w-4 h-4 text-rovis-accent" />
                          {link.name}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Drawer Bottom Area */}
              <div className="pt-4 border-t border-rovis-border dark:border-gray-800 space-y-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBrochure();
                  }}
                  className="w-full py-2.5 rounded-xl border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-white text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <Download className="w-4 h-4 text-rovis-accent" /> {t('nav.brochure', 'Brochure')}
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openEnquiry();
                  }}
                  className="w-full py-3 rounded-xl bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md text-center flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> {t('nav.enquireNow', 'Enquire Now')}
                </button>

                <div className="text-center text-xs text-rovis-muted dark:text-gray-400 space-y-0.5 pt-1">
                  <div className="flex items-center justify-center gap-1.5 font-semibold text-rovis-primary dark:text-white">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{t('nav.officeOpen', 'Office Open')}: {siteData.contact.phoneDisplay}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
