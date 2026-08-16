import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ShieldCheck,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactSplit() {
  const { t, isHindi } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredLocation: 'Naini, Prayagraj',
    propertyType: 'Residential Plots',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = isHindi ? 'कृपया अपना नाम दर्ज करें' : 'Full name is required';
    if (!formData.phone.trim()) {
      errs.phone = isHindi ? 'कृपया मोबाइल नंबर दर्ज करें' : 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
      errs.phone = isHindi ? 'कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें' : 'Please enter a valid 10-digit mobile number';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = isHindi ? 'कृपया वैध ईमेल आईडी दर्ज करें' : 'Please enter a valid email address';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C5942B', '#DFCB98', '#A74B2A']
      });
    }, 800);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Developer Contact Info & Office Coordinates */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-rovis-accent" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
                {t('contact.eyebrow', 'Direct Contact')}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-rovis-primary dark:text-white leading-[1.15]">
              {t('contact.heading1', "LET'S FIND THE")} <br />
              <span className="gold-gradient-text italic font-normal">{t('contact.heading2', 'RIGHT PLACE FOR YOU.')}</span>
            </h2>

            <p className="mt-4 text-sm text-rovis-muted leading-relaxed">
              {t('contact.subheading', 'Have questions regarding plot availability, registry procedures, or site visits? Reach out directly to our Prayagraj office.')}
            </p>

            {/* Address & Phone Details Card */}
            <div className="mt-8 space-y-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#121721] border border-rovis-border dark:border-gray-800 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-rovis-gold-light dark:bg-rovis-accent/10 text-rovis-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rovis-accent">
                      {t('contact.registeredOffice', 'Registered Office')}
                    </span>
                    <h4 className="text-sm font-bold text-rovis-primary dark:text-white mt-0.5">
                      Rovis Builder & Developers Pvt. Ltd.
                    </h4>
                    <p className="text-xs text-rovis-muted mt-1 leading-relaxed">
                      {siteData.contact.address.fullAddress}
                    </p>
                    <a
                      href={siteData.contact.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-rovis-accent hover:underline mt-2.5"
                    >
                      <span>{isHindi ? 'गूगल मैप्स पर रास्ता देखें' : 'Get Directions on Maps'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-[#121721] border border-rovis-border dark:border-gray-800 shadow-sm">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-rovis-accent" />
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-rovis-muted">
                        {t('contact.phoneLine', 'Phone Line')}
                      </span>
                      <a
                        href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
                        className="text-xs font-bold text-rovis-primary dark:text-white hover:text-rovis-accent transition-colors block mt-0.5"
                      >
                        {siteData.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-[#121721] border border-rovis-border dark:border-gray-800 shadow-sm">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-rovis-accent" />
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-rovis-muted">
                        {t('contact.officeTimings', 'Office Timings')}
                      </span>
                      <p className="text-xs font-bold text-rovis-primary dark:text-white mt-0.5">
                        {isHindi ? 'सोमवार - शनिवार (9:30 AM - 6:30 PM)' : 'Mon – Sat (9:30 AM - 6:30 PM)'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#121721] p-8 sm:p-10 rounded-3xl border border-rovis-border dark:border-gray-800 shadow-xl">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 bg-rovis-accent/15 text-rovis-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-rovis-primary dark:text-white">
                    {t('contact.successTitle', 'Thank You.')}
                  </h3>
                  <p className="text-sm text-rovis-muted mt-2 max-w-md mx-auto">
                    {t('contact.successMsg', 'Our property advisory team has received your enquiry. We will contact you shortly.')}
                  </p>

                  <div className="mt-8 flex justify-center gap-4">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          preferredLocation: 'Naini, Prayagraj',
                          propertyType: 'Residential Plots',
                          message: '',
                        });
                      }}
                      className="px-6 py-2.5 rounded-full border border-rovis-border dark:border-gray-700 text-xs font-semibold uppercase tracking-wider text-rovis-text dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                      {isHindi ? 'दूसरी पूछताछ भेजें' : 'Send Another Query'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="pb-4 mb-2 border-b border-rovis-border dark:border-gray-800">
                    <span className="text-[11px] uppercase tracking-widest font-bold text-rovis-accent">
                      {isHindi ? 'परामर्श एवं पूछताछ फॉर्म' : 'Property Consultation Form'}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-rovis-primary dark:text-white mt-0.5">
                      {t('contact.formTitle', 'Request a Callback')}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                        {t('contact.fullName', 'Full Name')} *
                      </label>
                      <input
                        type="text"
                        placeholder={isHindi ? 'आपका नाम' : 'Your name'}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-rovis-bg dark:bg-[#0A0E17] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                          errors.name ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                        {t('contact.phone', 'Phone Number')} *
                      </label>
                      <input
                        type="tel"
                        placeholder={isHindi ? '10-अंकों का मोबाइल नंबर' : '10-digit mobile number'}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-rovis-bg dark:bg-[#0A0E17] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                          errors.phone ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                        {t('contact.email', 'Email Address')} ({isHindi ? 'वैकल्पिक' : 'Optional'})
                      </label>
                      <input
                        type="email"
                        placeholder="name@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-rovis-bg dark:bg-[#0A0E17] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                          errors.email ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                        {t('contact.preferredLocation', 'Preferred Location')}
                      </label>
                      <select
                        value={formData.preferredLocation}
                        onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#0A0E17] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
                      >
                        <option value="Naini, Prayagraj">{isHindi ? 'नैनी (रोविस रॉयल सिटी)' : 'Naini (Rovis Royal City)'}</option>
                        <option value="Mungari Corridor">{isHindi ? 'मुंगारी कॉरिडोर' : 'Mungari Expansion Zone'}</option>
                        <option value="General Prayagraj">{isHindi ? 'प्रयागराज सामान्य कॉरिडोर' : 'General Prayagraj Corridor'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      {t('contact.message', 'Message / Specific Requirements')}
                    </label>
                    <textarea
                      rows={3}
                      placeholder={isHindi ? 'पसंदीदा प्लॉट साइज (उदा. 111 गज़, 133 गज़, 167 गज़) या कोई प्रश्न लिखें...' : 'Please mention preferred plot size (e.g. 111 Gaj / 133 Gaj / 167 Gaj) or any specific questions...'}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#0A0E17] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all resize-none"
                    />
                  </div>

                  <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-1.5 text-xs text-rovis-muted">
                      <ShieldCheck className="w-4 h-4 text-rovis-accent" />
                      <span>{isHindi ? 'सुरक्षित एवं सीधा रोविस कॉलबैक' : 'Zero Spam • Direct Rovis Callback'}</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        isHindi ? 'भेजा जा रहा है...' : 'Sending...'
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="w-4 h-4" /> {t('contact.requestBtn', 'Request A Callback')}
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
