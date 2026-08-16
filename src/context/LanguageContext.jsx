import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('rovis-lang');
      if (saved === 'en' || saved === 'hi') return saved;
    }
    return 'en';
  });

  useEffect(() => {
    localStorage.setItem('rovis-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang) => {
    if (newLang === 'en' || newLang === 'hi') {
      setLangState(newLang);
    }
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  // Translation helper: t('hero.headlineLine1', 'Fallback')
  const t = (keyPath, fallback = '') => {
    const keys = keyPath.split('.');
    let current = translations[lang];

    for (let k of keys) {
      if (current && current[k] !== undefined) {
        current = current[k];
      } else {
        // Try fallback to English
        let enCurrent = translations.en;
        for (let ek of keys) {
          if (enCurrent && enCurrent[ek] !== undefined) {
            enCurrent = enCurrent[ek];
          } else {
            return fallback || keyPath;
          }
        }
        return enCurrent;
      }
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, isHindi: lang === 'hi', t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
