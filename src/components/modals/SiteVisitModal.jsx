import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Car, CheckCircle, MapPin, Phone, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useModal } from '../../context/ModalContext';
import { siteData } from '../../data/siteData';

export default function SiteVisitModal() {
  const { isSiteVisitOpen, closeModals, modalProject } = useModal();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    visitDate: '',
    timeSlot: 'Morning (10:00 AM - 1:00 PM)',
    pickupRequired: 'Self Drive / Meet at Site',
    attendees: '1-2 Persons',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!formData.visitDate) newErrors.visitDate = 'Please select a preferred date';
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
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#B89B5E', '#D8C59A', '#0B1220']
      });
    }, 800);
  };

  if (!isSiteVisitOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModals}
          className="fixed inset-0 bg-rovis-deep/80 backdrop-blur-md transition-opacity"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-xl bg-white dark:bg-[#121721] rounded-2xl shadow-2xl border border-rovis-border dark:border-[#1E2638] overflow-hidden z-10 my-8"
        >
          {/* Header */}
          <div className="bg-rovis-deep text-white px-6 py-5 flex items-center justify-between border-b border-white/10">
            <div>
              <span className="text-[11px] tracking-widest uppercase font-semibold text-rovis-accent">
                On-Ground Experience
              </span>
              <h3 className="text-xl font-serif font-bold text-white mt-0.5">
                Book a Free Site Visit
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
                className="text-center py-6"
              >
                <div className="w-16 h-16 bg-rovis-accent/15 text-rovis-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-rovis-primary dark:text-white">
                  Site Visit Scheduled!
                </h4>
                <p className="text-rovis-muted mt-2 max-w-md mx-auto text-sm">
                  We have registered your site visit request for <span className="font-semibold text-rovis-accent">{formData.visitDate} ({formData.timeSlot})</span>. Our field executive will contact you to coordinate coordinates and directions.
                </p>

                <div className="mt-8 pt-6 border-t border-rovis-border dark:border-gray-800 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={`https://wa.me/${siteData.contact.whatsapp.number}?text=${encodeURIComponent(`Hello, I booked a site visit for ${formData.visitDate}. Please send location pin.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Get WhatsApp Pin
                  </a>
                  <button
                    onClick={closeModals}
                    className="px-6 py-3 rounded-full border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="bg-rovis-gold-light/40 dark:bg-rovis-accent/10 border border-rovis-accent/20 rounded-xl p-3.5 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-rovis-accent flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-rovis-text dark:text-gray-300">
                    <p className="font-semibold text-rovis-primary dark:text-white">
                      Destination: Rovis Royal City / Naini Corridor
                    </p>
                    <p className="text-rovis-muted text-[11px] mt-0.5">
                      Our site executive will meet you on-ground and guide you through plot layout, dimensions, and road alignments.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Anand Sharma"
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
                      Contact Phone *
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
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-rovis-accent" /> Preferred Date *
                    </label>
                    <input
                      type="date"
                      min={todayStr}
                      value={formData.visitDate}
                      onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                        errors.visitDate ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                      }`}
                    />
                    {errors.visitDate && <p className="text-xs text-red-500 mt-1">{errors.visitDate}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-rovis-accent" /> Time Window
                    </label>
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
                    >
                      <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                      <option value="Afternoon (1:00 PM - 4:00 PM)">Afternoon (1:00 PM - 4:00 PM)</option>
                      <option value="Evening (4:00 PM - 6:30 PM)">Evening (4:00 PM - 6:30 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Car className="w-3.5 h-3.5 text-rovis-accent" /> Mode of Visit
                    </label>
                    <select
                      value={formData.pickupRequired}
                      onChange={(e) => setFormData({ ...formData, pickupRequired: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
                    >
                      <option value="Self Drive / Meet at Site">Self Drive / Meet directly at site</option>
                      <option value="Meet at Rovis Office (ADA Colony)">Meet at Rovis Office First</option>
                      <option value="Assistance Required">Assistance / Direction Call Needed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Number of Visitors
                    </label>
                    <select
                      value={formData.attendees}
                      onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-rovis-border dark:border-gray-700 text-sm bg-rovis-bg dark:bg-[#080A0D] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all"
                    >
                      <option value="1 Person">Just myself</option>
                      <option value="Family (2-4 Persons)">Family (2-4 Persons)</option>
                      <option value="Group / Associates">Group (5+ Persons)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between gap-4">
                  <span className="text-[11px] text-rovis-muted flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-rovis-accent" /> No obligation visit.
                  </span>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md hover:shadow-lg disabled:opacity-50"
                  >
                    {isSubmitting ? 'Scheduling...' : 'Confirm Site Visit'}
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
