import React from 'react';
import { MessageCircle, Phone, Sparkles } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useModal } from '../../context/ModalContext';
import { useLanguage } from '../../context/LanguageContext';

export default function FloatingWhatsApp() {
  const { openEnquiry } = useModal();
  const { isHindi } = useLanguage();
  const whatsappUrl = `https://wa.me/${siteData.contact.whatsapp.number}?text=${encodeURIComponent(
    siteData.contact.whatsapp.defaultMessage
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="CHAT"
          aria-label="Chat on WhatsApp"
          className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-105 hover:bg-[#20ba59] transition-all duration-300 border-2 border-white/40"
        >
          {/* Subtle pulse ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
          <MessageCircle className="w-7 h-7 relative z-10" />

          {/* Tooltip */}
          <span className="absolute right-16 px-3.5 py-1.5 bg-[#182333] text-white text-xs font-bold rounded-xl shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
            {isHindi ? 'व्हाट्सएप पर चैट करें' : 'Chat on WhatsApp'}
          </span>
        </a>
      </div>

      {/* Mobile Sticky Quick Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-lg border-t border-rovis-border px-4 py-2.5 shadow-2xl flex items-center justify-between gap-2">
        <a
          href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-rovis-border bg-rovis-bg text-rovis-text text-xs font-bold uppercase tracking-wider shadow-xs"
        >
          <Phone className="w-3.5 h-3.5 text-rovis-accent" />
          <span>{isHindi ? 'कॉल करें' : 'Call Us'}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider shadow-sm"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={() => openEnquiry()}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-rovis-accent text-white text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isHindi ? 'पूछताछ' : 'Enquire'}</span>
        </button>
      </div>
    </>
  );
}
