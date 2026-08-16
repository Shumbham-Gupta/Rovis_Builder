import React from 'react';
import { FileText, ShieldAlert, CheckCircle, Scale } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function TermsPage() {
  const { isHindi } = useLanguage();

  return (
    <div className="pt-28 pb-20 bg-rovis-bg transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rovis-gold-light text-rovis-accent text-xs font-bold uppercase tracking-wider mb-3">
            <Scale className="w-4 h-4" />
            <span>{isHindi ? 'नियम एवं शर्तें' : 'Terms & Conditions'}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-rovis-primary">
            {isHindi ? 'नियम एवं शर्तें (Terms of Use)' : 'Terms of Use'}
          </h1>
          <p className="text-xs text-rovis-muted mt-2">
            Last Updated: August 2026 • Rovis Builder & Developers Pvt. Ltd.
          </p>
        </div>

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-rovis-border shadow-lg space-y-8 text-sm text-rovis-text leading-relaxed">
          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary mb-3">
              1. General Disclaimer
            </h2>
            <p>
              The visual renders, layout drawings, maps, and specifications published on this website are conceptual representations created to guide prospective purchasers. All final boundaries, plot dimensions, and road alignments are governed by surveyor-verified revenue records and registered sale deeds executed at the competent Sub-Registrar office.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary mb-3">
              2. Plotted Land Allocation & Registry
            </h2>
            <p>
              Allotment of residential plots in Rovis developments (including Rovis Royal City, Naini) is subject to mutual execution of formal booking documentation, receipt of consideration, and compliance with statutory registration regulations in the state of Uttar Pradesh.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary mb-3">
              3. Intellectual Property
            </h2>
            <p>
              All brand marks, logos, visual layouts, and content presented on this website are the proprietary assets of Rovis Builder & Developers Pvt. Ltd. Unauthorized reproduction is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary mb-3">
              4. Governing Jurisdiction
            </h2>
            <p>
              Any disputes or claims arising in connection with this website or property inquiries shall be subject to the exclusive jurisdiction of the competent courts in Prayagraj, Uttar Pradesh, India.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
