import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Calendar as CalendarIcon, Clock, MapPin, Car, Phone, ShieldCheck, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useModal } from '../../context/ModalContext';
import { siteData } from '../../data/siteData';

export default function SiteVisitModal() {
  const { isSiteVisitOpen, closeModals, modalProject } = useModal();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: 'Rovis Royal City',
    visitDate: '',
    preferredTimeSlot: 'Morning (10:00 AM - 1:00 PM)',
    pickupRequired: false,
    pickupLocation: '',
    numberOfVisitors: '2',
    notes: '',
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
    if (isSiteVisitOpen) {
      setIsSubmitted(false);
      setErrors({});
      // Set default tomorrow date
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];
      setFormData(prev => ({ ...prev, visitDate: tomorrowStr }));
    }
  }, [modalProject, isSiteVisitOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!formData.visitDate) newErrors.visitDate = 'Please select a date';
    if (formData.pickupRequired && !formData.pickupLocation.trim()) {
      newErrors.pickupLocation = 'Please mention pickup landmark in Prayagraj';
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
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#C5942B', '#1E4E36', '#DFCB98']
      });
    }, 800);
  };

  if (!isSiteVisitOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModals}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-rovis-border overflow-hidden z-10 my-8"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary px-6 py-5 flex items-center justify-between border-b border-[#E2D8C6]">
            <div>
              <span className="text-[11px] tracking-widest uppercase font-bold text-rovis-accent">
                Complimentary Ground Tour
              </span>
              <h3 className="text-xl font-serif font-bold text-rovis-primary mt-0.5">
                Schedule An On-Site Inspection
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
                  Site Visit Confirmed
                </h4>
                <p className="text-rovis-muted mt-2 max-w-md mx-auto text-sm sm:text-base">
                  Your appointment for <strong className="text-rovis-primary">{formData.project}</strong> on <strong className="text-rovis-accent">{formData.visitDate}</strong> ({formData.preferredTimeSlot}) is registered. Our site representative will coordinate the itinerary.
                </p>

                <div className="mt-8 pt-6 border-t border-rovis-border flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={`https://wa.me/${siteData.contact.whatsapp.number}?text=Hello,%20I%20have%20scheduled%20a%20site%20visit%20for%20${formData.visitDate}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold tracking-wider uppercase transition-colors shadow-md"
                  >
                    Confirm via WhatsApp
                  </a>
                  <button
                    onClick={closeModals}
                    className="px-6 py-3 rounded-full border border-rovis-border text-rovis-text hover:bg-gray-50 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Done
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
                      placeholder="Your full name"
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
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      value={formData.visitDate}
                      onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all ${
                        errors.visitDate ? 'border-red-500' : 'border-rovis-border'
                      }`}
                    />
                    {errors.visitDate && <p className="text-xs text-red-500 mt-1">{errors.visitDate}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-rovis-text uppercase tracking-wider mb-1.5">
                      Time Slot
                    </label>
                    <select
                      value={formData.preferredTimeSlot}
                      onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-rovis-border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent transition-all shadow-xs"
                    >
                      <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                      <option value="Afternoon (1:00 PM - 4:00 PM)">Afternoon (1:00 PM - 4:00 PM)</option>
                      <option value="Evening (4:00 PM - 6:30 PM)">Evening (4:00 PM - 6:30 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-rovis-border space-y-3">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="pickupRequired"
                      checked={formData.pickupRequired}
                      onChange={(e) => setFormData({ ...formData, pickupRequired: e.target.checked })}
                      className="w-4 h-4 accent-rovis-accent rounded cursor-pointer"
                    />
                    <label htmlFor="pickupRequired" className="text-xs font-bold text-rovis-text cursor-pointer flex items-center gap-1.5">
                      <Car className="w-4 h-4 text-rovis-accent" />
                      Request complimentary pickup & drop within Prayagraj city
                    </label>
                  </div>

                  {formData.pickupRequired && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                      <input
                        type="text"
                        placeholder="Pickup address / landmark (e.g. Civil Lines, Naini Bridge, etc.)"
                        value={formData.pickupLocation}
                        onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-rovis-border text-xs bg-white text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent"
                      />
                    </motion.div>
                  )}
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-rovis-border">
                  <div className="flex items-center gap-1.5 text-xs text-rovis-muted font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Free Guided Surveyor Tour</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      'Registering...'
                    ) : (
                      <span className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4" /> Confirm Site Visit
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
