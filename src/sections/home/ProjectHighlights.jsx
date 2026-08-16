import React from 'react';
import { motion } from 'framer-motion';
import {
  Grid,
  MapPin,
  Car,
  Trees,
  ShieldCheck,
  Zap,
  CheckCircle,
  FileText
} from 'lucide-react';

export default function ProjectHighlights() {
  const highlights = [
    {
      title: "Clear-Title Residential Plots",
      description: "Every plot is individually demarcated with concrete boundary markers and verified surveyor coordinates.",
      icon: Grid,
      tag: "Demarcation"
    },
    {
      title: "Planned Wide Avenue Roads",
      description: "Spacious 30ft and 25ft internal roads designed to facilitate effortless two-way vehicular transit and parking.",
      icon: Car,
      tag: "Infrastructure"
    },
    {
      title: "Strategic Naini Location",
      description: "Quick access to Rewa Road, ADA Colony commercial markets, schools, and the New Yamuna Bridge corridor.",
      icon: MapPin,
      tag: "Connectivity"
    },
    {
      title: "Green & Serene Setting",
      description: "Peaceful residential atmosphere with dedicated open breathing buffers away from heavy industrial noise.",
      icon: Trees,
      tag: "Environment"
    },
    {
      title: "End-to-End Registry Support",
      description: "Complete legal documentation guidance, title checking assistance, and hassle-free registration process.",
      icon: FileText,
      tag: "Transparency"
    },
    {
      title: "Utility & Electrification Planning",
      description: "Provisioned street lighting lines and systematic storm water disposal conduits planned throughout the enclave.",
      icon: Zap,
      tag: "Planning"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-[#0B0F17] transition-colors border-t border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-0.5 w-6 bg-rovis-accent" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rovis-accent">
              Development Standards
            </span>
            <span className="h-0.5 w-6 bg-rovis-accent" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rovis-primary dark:text-white tracking-tight">
            PLANNED FOR TODAY, <br />
            <span className="gold-gradient-text italic font-normal">VALUED FOR A LIFETIME.</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-rovis-muted max-w-xl mx-auto">
            Discover the hallmarks that make Rovis plotted developments the preferred choice for homeowners and long-term land investors in Prayagraj.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-7 rounded-2xl bg-rovis-bg dark:bg-[#121721] border border-rovis-border dark:border-gray-800/80 hover:border-rovis-accent/40 dark:hover:border-rovis-accent/40 transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-rovis-gold-light dark:bg-rovis-accent/10 text-rovis-accent flex items-center justify-center group-hover:bg-rovis-accent group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-rovis-muted group-hover:text-rovis-accent transition-colors">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-rovis-primary dark:text-white group-hover:text-rovis-accent transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-rovis-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
