import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, CheckCircle, ShieldCheck, Phone, Sparkles, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useModal } from '../../context/ModalContext';
import { siteData } from '../../data/siteData';

export default function DownloadBrochureModal() {
  const { isBrochureOpen, closeModals, modalProject } = useModal();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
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
      setIsDownloaded(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C5942B', '#DFCB98', '#A74B2A']
      });

      // Generate instant download summary text file / factsheet
      const projectDetails = modalProject?.name || 'Rovis Royal City';
      const content = `=====================================================
ROVIS BUILDER & DEVELOPERS PVT. LTD.
Official Project Factsheet & Plotted Summary
=====================================================
Project: ${projectDetails}
Location: Naini, Prayagraj, Uttar Pradesh - 211010
Registered Office: Shop No. 18, Commercial Complex, EA-1 Block, ADA Colony, Naini

PLOT CONFIGURATIONS & GAJ SIZES:
- Standard Plot: 1,000 sq.ft. (~111 Gaj) | 25' × 40'
- Medium Plot: 1,200 sq.ft. (~133 Gaj) | 30' × 40'
- Premium Plot: 1,500 sq.ft. (~167 Gaj) | 30' × 50'
- Grand Estate: 2,000+ sq.ft. (~222+ Gaj) | 40' × 50'+

KEY DEVELOPMENT HIGHLIGHTS:
✓ Clear Title & Physical Ground Demarcation (पक्की पैमाइश)
✓ Vastu-Compliant East and North Facing Plot Layouts
✓ Wide 30ft & 25ft Blacktop Internal Avenues
✓ Tree-Lined Boulevards & Green Buffer Zones
✓ Electricity Line Provision & Planned Storm Drainage
✓ Prompt Registry & Dakhil-Kharij Documentation Guidance

CONTACT & VERIFIED INQUIRIES:
Phone: ${siteData.contact.phoneDisplay}
Office Address: ${siteData.contact.address.fullAddress}
Website: https://rovisbuilder.com

DISCLAIMER:
Specifications and approvals are subject to change and on-ground verification.
Downloaded by: ${formData.name} (${formData.phone})
=====================================================`;

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Rovis-Royal-City-Factsheet-${formData.name.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 700);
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
          className="fixed inset-0 bg-rovis-deep/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-lg bg-white dark:bg-[#0F1722] rounded-3xl shadow-2xl border border-rovis-border dark:border-gray-800 overflow-hidden z-10 my-8"
        >
          {/* Header */}
          <div className="bg-rovis-deep text-white px-6 py-5 flex items-center justify-between border-b border-rovis-accent/20">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rovis-accent/20 text-rovis-champagne flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] tracking-widest uppercase font-bold text-rovis-accent">
                  Official Factsheet & Brochure
                </span>
                <h3 className="text-lg font-serif font-bold text-white mt-0.5">
                  Download Project Summary
                </h3>
              </div>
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
            {isDownloaded ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-500/15 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-rovis-primary dark:text-white">
                  Brochure Downloaded!
                </h4>
                <p className="text-xs sm:text-sm text-rovis-muted mt-2 max-w-sm mx-auto">
                  Thank you, <strong className="text-rovis-primary dark:text-white">{formData.name}</strong>. Your project summary has downloaded. Our advisory team will also send the full digital booklet to your WhatsApp at <span className="font-semibold text-rovis-accent">{formData.phone}</span>.
                </p>

                <div className="mt-6 pt-6 border-t border-rovis-border dark:border-gray-800 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${siteData.contact.whatsapp.number}?text=${encodeURIComponent(`Hello, I downloaded the Rovis brochure for ${formData.name}. Please share the detailed master layout PDF.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp Master Plan
                  </a>
                  <button
                    onClick={closeModals}
                    className="w-full sm:w-auto px-6 py-3 rounded-full border border-rovis-border dark:border-gray-700 text-rovis-text dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDownload} className="space-y-4">
                <div className="p-3.5 rounded-xl bg-rovis-gold-light/40 dark:bg-rovis-accent/10 border border-rovis-accent/20 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-rovis-accent flex-shrink-0" />
                  <p className="text-xs text-rovis-muted">
                    Includes: Plot dimensions (Sq.Ft. & Gaj), 30ft avenue road blueprints, Vastu guidelines, and location transit charts.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Alok Verma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-rovis-bg dark:bg-[#070D14] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent ${
                      errors.name ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-rovis-text dark:text-gray-300 uppercase tracking-wider mb-1.5">
                    WhatsApp / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-rovis-bg dark:bg-[#070D14] text-rovis-text dark:text-white focus:outline-none focus:ring-2 focus:ring-rovis-accent ${
                      errors.phone ? 'border-red-500' : 'border-rovis-border dark:border-gray-700'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="text-[11px] text-rovis-muted flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-rovis-accent" /> Instant download.
                  </span>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-rovis-accent hover:bg-rovis-accent-hover text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-md"
                  >
                    {isSubmitting ? (
                      'Preparing...'
                    ) : (
                      <>
                        <Download className="w-4 h-4" /> Download PDF Factsheet
                      </>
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
