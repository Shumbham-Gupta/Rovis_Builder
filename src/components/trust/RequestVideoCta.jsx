import React from 'react';
import { motion } from 'framer-motion';
import { Play, MessageCircle, Sparkles, CheckCircle2, ShieldCheck, Eye } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLanguage } from '../../context/LanguageContext';

export default function RequestVideoCta() {
  const { isHindi } = useLanguage();

  const whatsappMessage = encodeURIComponent(
    isHindi
      ? 'नमस्ते, मुझे रोविस रॉयल सिटी (नैनी) का 60-सेकंड का अनएडिटेड ड्रोन व ऑन-ग्राउंड वीडियो व्हाट्सएप पर भेजें।'
      : 'Hello, please send the 60-second raw on-ground & drone video of Rovis Royal City (Naini) to my WhatsApp.'
  );

  return (
    <section className="py-16 bg-white dark:bg-[#0A101A] transition-colors border-y border-rovis-border dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#0F1722] via-[#0B111A] to-[#060A10] rounded-3xl p-8 sm:p-12 text-white border border-rovis-accent/30 shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Subtle Ambient Gold Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-rovis-accent/10 rounded-full blur-3xl pointer-events-none" />

          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
              <Eye className="w-3.5 h-3.5 text-rovis-champagne" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-rovis-champagne">
                {isHindi ? 'वास्तविक ऑन-ग्राउंड वीडियो' : 'Raw Ground & Drone Footage'}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              {isHindi ? 'घर बैठे देखें नैनी साइट का' : 'SEE RAW ON-GROUND FOOTAGE'} <br />
              <span className="gold-gradient-text italic font-normal">
                {isHindi ? 'लाइव वीडियो फुटेज।' : 'BEFORE YOU VISIT.'}
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
              {isHindi
                ? 'विजिट करने से पहले 30 फीट चौड़ी पक्की सड़क, बाउंड्री पिलर और आसपास के वातावरण का 60 सेकंड का वास्तविक वीडियो सीधे अपने व्हाट्सएप पर प्राप्त करें।'
                : 'Want to inspect the asphalt roads, physical boundary stones, and peaceful green surroundings from home? Click below to receive our latest high-definition site video directly on WhatsApp.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-gray-300">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{isHindi ? 'अनकट एवं वास्तविक फुटेज' : 'Uncut 60-Sec Real Video'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{isHindi ? 'बिना किसी शुल्क के' : '100% Free on WhatsApp'}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={`https://wa.me/${siteData.contact.whatsapp.number}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-xl flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isHindi ? 'व्हाट्सएप पर वीडियो मंगाएं' : 'Request Site Video on WhatsApp'}</span>
              </a>
            </div>
          </div>

          {/* Right Video Thumbnail Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <a
              href={`https://wa.me/${siteData.contact.whatsapp.number}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full max-w-md aspect-video rounded-2xl overflow-hidden shadow-2xl group border-2 border-rovis-accent/40 block cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop"
                alt="Rovis Royal City Site Video Preview"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-rovis-accent/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-rovis-accent transition-all">
                  <Play className="w-7 h-7 ml-1" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                <span className="font-semibold">{isHindi ? 'रोविस रॉयल सिटी • नैनी' : 'Rovis Royal City • Naini'}</span>
                <span className="font-mono text-rovis-champagne">0:60 HD</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
