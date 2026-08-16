import React from 'react';
import { ShieldCheck, AlertCircle, FileText } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function TermsPage() {
  return (
    <div className="pt-28 pb-20 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rovis-gold-light dark:bg-rovis-accent/15 text-rovis-accent text-xs font-semibold uppercase tracking-wider mb-3">
            <FileText className="w-4 h-4" />
            <span>Developer Terms & Disclaimers</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-rovis-primary dark:text-white">
            Terms & Conditions
          </h1>
          <p className="text-xs text-rovis-muted mt-2">
            Rovis Builder & Developers Pvt. Ltd. • Prayagraj, Uttar Pradesh
          </p>
        </div>

        <div className="bg-white dark:bg-[#111622] p-8 sm:p-12 rounded-3xl border border-rovis-border dark:border-gray-800 shadow-lg space-y-8 text-sm text-rovis-text dark:text-gray-300 leading-relaxed">
          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary dark:text-white mb-3">
              1. General Disclaimer
            </h2>
            <p>
              The visual imagery, architectural concepts, maps, and specifications featured on this website are representational and intended to provide a general understanding of our developments. They do not constitute an offer, contract, or warranty of any kind.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary dark:text-white mb-3">
              2. Project Specifications & Plot Dimensions
            </h2>
            <p>
              All plot sizes, road dimensions, layout plans, and pricing are subject to on-ground verification, municipal approvals, and contractual terms executed between the buyer and Rovis Builder & Developers Pvt. Ltd. at the time of agreement.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary dark:text-white mb-3">
              3. On-Ground Verification
            </h2>
            <p>
              Prospective buyers are strongly advised to inspect the physical demarcations, review legal title deeds, and clarify zoning details in person with our authorized representatives prior to financial commitments.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary dark:text-white mb-3">
              4. Governing Law & Jurisdiction
            </h2>
            <p>
              Any legal matters or disputes arising out of the use of this website or real estate transactions with Rovis Builder & Developers Pvt. Ltd. shall be governed by the laws of India and subject exclusively to the courts of Prayagraj, Uttar Pradesh.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
