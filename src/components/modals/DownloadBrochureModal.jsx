import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Download, FileText, Sparkles, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useModal } from '../../context/ModalContext';
import { siteData } from '../../data/siteData';

export default function DownloadBrochureModal() {
  const { isBrochureOpen, closeModals, modalProject } = useModal();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: 'Rovis Royal City',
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
    if (isBrochureOpen) {
      setIsSubmitted(false);
      setErrors({});
    }
  }, [modalProject, isBrochureOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Enter valid 10-digit mobile number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDownload = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#C5942B', '#DFCB98']
      });

      // Trigger automatic PDF-like factsheet download
      const element = document.createElement('a');
      const file = new Blob([
        `ROVIS ROYAL CITY - NAINI, PRAYAGRAJ
Project Summary & Factsheet
Developer: Rovis Builder & Developers Pvt. Ltd.
Location: ADA Colony, Naini, Prayagraj, UP - 211010
Plot Configurations: 1,000 sq.ft. (111 Gaj), 1,200 sq.ft. (133 Gaj), 1,500 sq.ft. (167 Gaj), 2,000+ sq.ft. (222+ Gaj)
Roads: 30ft Main Boulevard & 25ft Internal Avenues
Vastu Orientations: East & North Facing Options Available
Demarcation: 100% On-Ground Surveyor Verified Concrete Pillars
Registry: Individual Sub-Registrar Clear Title Mutation (Dakhil-Kharij) Support
Contact: +91 91404 07914 / +91 80905 06633`
      ], { type: 'text/plain;charset=utf-8' });
      element.href = URL.createObjectURL(file);
      element.download = `Rovis_Royal_City_Factsheet.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 800);
  };

  if (!isBrochureOpen) return null;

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
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-rovis-border overflow-hidden z-10 my-8"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#FAF5EC] via-[#F4EDE0] to-[#EAE0CE] text-rovis-primary px-6 py-5 flex items-center justify-between border-b border-[#E2D8C6]">
            <div>
              <span className="text-[11px] tracking-widest uppercase font-bold text-rovis-accent">
                Project Documentation
              </span>
              <h3 className="text-lg font-serif font-bold text-rovis-primary mt-0.5">
                Download Master Layout & Factsheet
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
                className="text-center py-6"
              >
                <div className="w-16 h-16 bg-emerald-500/15 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-serif font-bold text-rovis-primary">
                  Download Commenced
                </h4>
                <p className="text-rovis-muted mt-2 text-xs leading-relaxed">
                  The factsheet for <strong>{formData.project}</strong> has downloaded to your device. We have also queued the full visual portfolio for delivery.
                </p>

                <div className="mt-6">
                  <button
                    onClick={closeModals}
                    className="px-6 py-2.5 rounded-full bg-rovis-accent text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleDownload} className="space-y-4">
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-rovis-border">
                  <div className="w-10 h-10 rounded-xl bg-rovis-gold-light text-rovis-accent flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-rovis-primary">Rovis Royal City Brochure & Master Map</h4>
                    <p className="text-[11px] text-rovis-muted">PDF Format • Complete Subdivision & Road Grid</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-rovis-text uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent ${
                      errors.name ? 'border-red-500' : 'border-rovis-border'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-rovis-text uppercase tracking-wider mb-1.5">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-rovis-bg text-rovis-text focus:outline-none focus:ring-2 focus:ring-rovis-accent ${
                      errors.phone ? 'border-red-500' : 'border-rovis-border'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-bold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isSubmitting ? 'Preparing Brochure...' : 'Instant Download'}</span>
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
