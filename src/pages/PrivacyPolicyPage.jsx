import React from 'react';
import { ShieldCheck, Lock, FileText, CheckCircle } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-20 bg-rovis-bg dark:bg-[#080A0D] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rovis-gold-light dark:bg-rovis-accent/15 text-rovis-accent text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Legal & Privacy</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-rovis-primary dark:text-white">
            Privacy Policy
          </h1>
          <p className="text-xs text-rovis-muted mt-2">
            Last Updated: January 2026 • Rovis Builder & Developers Pvt. Ltd.
          </p>
        </div>

        <div className="bg-white dark:bg-[#111622] p-8 sm:p-12 rounded-3xl border border-rovis-border dark:border-gray-800 shadow-lg space-y-8 text-sm text-rovis-text dark:text-gray-300 leading-relaxed">
          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary dark:text-white mb-3">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry, schedule a site visit, or contact Rovis Builder & Developers Pvt. Ltd., we may collect personal details including your name, phone number, email address, preferred plot size, and specific property requirements.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary dark:text-white mb-3">
              2. How We Use Your Information
            </h2>
            <p>
              The information you provide is utilized solely to:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-rovis-muted">
              <li>Coordinate requested on-ground site visits to our developments.</li>
              <li>Provide verified plot specifications, documentation assistance, and price guidance.</li>
              <li>Communicate directly regarding updates to your enquiry.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary dark:text-white mb-3">
              3. Zero-Spam Policy & Data Protection
            </h2>
            <p>
              We do not sell, rent, or lease your contact information to third-party telemarketers. Your phone number is strictly used for direct communications from our registered office in Naini, Prayagraj.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-rovis-primary dark:text-white mb-3">
              4. Contact for Privacy Inquiries
            </h2>
            <p>
              If you have any questions regarding how your data is handled or wish to have your contact details updated, please write to us at{' '}
              <a href={`mailto:${siteData.contact.email}`} className="text-rovis-accent font-semibold hover:underline">
                {siteData.contact.email}
              </a>{' '}
              or visit our office at {siteData.contact.address.fullAddress}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
