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
        colors: ['#C5942B', '#DFCB98', '#A74B2A']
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
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-rovis-border overflow-hidden z-10 my-8"
        >
          {/* Header Bar */}
          <div className="bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary px-6 py-5 flex items-center justify-between border-b border-[#E2D8C6]">
            <div>
              <span className="text-[11px] tracking-widest uppercase font-bold text-rovis-accent">
                Direct Developer Enquiry
              </span>
              <h3 className="text-xl font-serif font-bold text-rovis-primary mt-0.5">
                Connect With Rovis Advisory
              </h3>
            </div>
            <button
              onClick={closeModals}
              aria-label="Close Modal"
              className="p-2 text-rovis-muted hover:text-rovis-primary rounded-full hover:bg-black/5 transition-colors cursor-pointer"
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
                <div className="w-16 h-16 bg-emerald-500/15 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-rovis-primary">
                  Enquiry Received
                </h4>
                <p className="text-rovis-muted mt-2 max-w-md mx-auto text-sm sm:text-base">
                  Thank you for your interest in Rovis properties. Our senior property advisor will get in touch with you shortly at <span className="font-semibold text-rovis-accent">{formData.phone}</span>.
                </p>

                <div className="mt-8 pt-6 border-t border-rovis-border flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-wider uppercase transition-colors shadow-md"
                  >
                    <Phone className="w-4 h-4" /> Call Directly: {siteData.contact.phoneDisplay}
                  </a>
                  <button
                    onClick={closeModals}
                    className="px-6 py-3 rounded-full border border-rovis-border text-rovis-text hover:bg-gray-50 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-rovis-text uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Chandra"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                        errors.name ? 'border-red-500' : 'border-rovis-border'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-rovis-text uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                        errors.phone ? 'border-red-500' : 'border-rovis-border'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-rovis-text uppercase tracking-wider mb-1.5">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                        errors.email ? 'border-red-500' : 'border-rovis-border'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-rovis-text uppercase tracking-wider mb-1.5">
                      Preferred Plot Size
                    </label>
                    <select
                      value={formData.preferredPlotSize}
                      onChange={(e) => setFormData({ ...formData, preferredPlotSize: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-rovis-border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all shadow-xs"
                    >
                      <option value="1,000 sq.ft.">1,000 sq.ft. (≈ 111 Gaj)</option>
                      <option value="1,200 sq.ft.">1,200 sq.ft. (≈ 133 Gaj)</option>
                      <option value="1,500 sq.ft.">1,500 sq.ft. (≈ 167 Gaj)</option>
                      <option value="2,000+ sq.ft.">2,000+ sq.ft. (≈ 222+ Gaj)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-rovis-text uppercase tracking-wider mb-1.5">
                    Message / Special Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tell us if you prefer East/North facing, corner plot, or have a specific timeframe..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-rovis-border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all resize-none shadow-xs"
                  />
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-rovis-border">
                  <div className="flex items-center gap-1.5 text-xs text-rovis-muted font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Direct Developer Transparency</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      'Processing...'
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" /> Submit Enquiry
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
