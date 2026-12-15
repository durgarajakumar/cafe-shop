import { MessageCircle } from 'lucide-react';
import { CONCIERGE_PHONE_DISPLAY, buildWhatsAppUrl } from '../../data/aurelleData';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hello AURELLE Concierge, I would like to connect regarding a table reservation or tasting inquiry.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message AURELLE Concierge on WhatsApp at ${CONCIERGE_PHONE_DISPLAY}`}
      data-cursor="WHATSAPP"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full border border-[#C6A46C]/45 bg-[#120E0C]/85 px-4 py-3 text-[#F6F1E9] shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-300 hover:border-[#C6A46C] hover:bg-[#1E1714]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C6A46C] text-[#120E0C] transition-transform duration-300 group-hover:scale-105">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden pr-1 text-left sm:block">
        <span className="block text-[9px] uppercase tracking-[0.22em] text-[#C6A46C]">
          WhatsApp Concierge
        </span>
        <span className="block text-xs font-medium text-[#F6F1E9]">
          {CONCIERGE_PHONE_DISPLAY}
        </span>
      </span>
    </a>
  );
}
