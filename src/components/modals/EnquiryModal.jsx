import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Phone, Send, ShieldCheck, Clock, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useModal } from '../../context/ModalContext';
import { siteData } from '../../data/siteData';

export default function EnquiryModal() {
  const { isEnquiryOpen, closeModals, modalProject } = useModal();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: 'Rovis Royal City',
    preferredPlotSize: '1,200 sq.ft.',
    preferredLocation: 'Naini, Prayagraj',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (modalProject) {
      setFormData(prev => ({
        ...prev,
        project: modalProject.name || modalProject,
      }));
    }
    if (isEnquiryOpen) {
      setIsSubmitted(false);
      setErrors({});
    }
  }, [modalProject, isEnquiryOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
        colors: ['#B89B5E', '#D8C59A', '#111111']
      });
    }, 800);
  };

  if (!isEnquiryOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModals}
          className="fixed inset-0 bg-rovis-deep/80 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-white dark:bg-[#121721] rounded-2xl shadow-2xl border border-rovis-border dark:border-[#1E2638] overflow-hidden z-10 my-8"
        >
          {/* Header Bar */}
          <div className="bg-rovis-deep text-white px-6 py-5 flex items-center justify-between border-b border-white/10">
            <div>
              <span className="text-[11px] tracking-widest uppercase font-semibold text-rovis-accent">
                Direct Developer Enquiry
              </span>
              <h3 className="text-xl font-serif font-bold text-white mt-0.5">
                Connect With Rovis Advisory
              </h3>
            </div>
            <button
              onClick={closeModals}
              aria-label="Close Modal"
              className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-rovis-accent/15 text-rovis-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-rovis-primary dark:text-white">
                  Enquiry Received
                </h4>
                <p className="text-rovis-muted mt-2 max-w-md mx-auto text-sm sm:text-base">
                  Thank you for your interest in Rovis properties. Our senior property advisor will get in touch with you shortly at <span className="font-semibold text-rovis-accent">{formData.phone}</span>.
                </p>

                <div className="mt-8 pt-6 border-t border-rovis-border dark:border-gray-800 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    <Phone className="w-4 h-4" /> Call Directly: {siteData.contact.phoneDisplay}
                  </a>
                  <button
                    onClick={closeModals}
                    className="px-6 py-3 rounded-full border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                        errors.name ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                        errors.phone ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                        errors.email ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Selected Development
                    </label>
                    <select
                      value={formData.project}
                      onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
                    >
                      <option value="Rovis Royal City">Rovis Royal City (Naini)</option>
                      <option value="Upcoming Phase II">Upcoming Plotted Phase II (Mungari)</option>
                      <option value="General Residential Query">General Land / Plot Enquiry</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Preferred Plot Size
                    </label>
                    <select
                      value={formData.preferredPlotSize}
                      onChange={(e) => setFormData({ ...formData, preferredPlotSize: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
                    >
                      <option value="1,000 sq.ft. (25x40)">1,000 sq.ft. (25' × 40')</option>
                      <option value="1,200 sq.ft. (30x40)">1,200 sq.ft. (30' × 40')</option>
                      <option value="1,500 sq.ft. (30x50)">1,500 sq.ft. (30' × 50')</option>
                      <option value="2,000+ sq.ft.">2,000+ sq.ft. (Grand Estate)</option>
                      <option value="Not Sure / Need Consultation">Flexible / Consultation Needed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Preferred Location
                    </label>
                    <input
                      type="text"
                      value={formData.preferredLocation}
                      onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                    Any Specific Requirements (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your timeline, orientation preference (East/North), or construction plans..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-[11px] text-rovis-muted">
                    <ShieldCheck className="w-4 h-4 text-rovis-accent" />
                    <span>Zero spam. Direct developer callback.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md hover:shadow-lg disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4 animate-spin" /> Processing...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" /> Request Callback
                      </span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
