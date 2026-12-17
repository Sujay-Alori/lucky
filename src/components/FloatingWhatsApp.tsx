import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, businessConfig } from '../config/business';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello ${businessConfig.fullName}! I need a rental car in Goa. Please share available cars and rates.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Car Junction Goa on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white px-4 py-3.5 shadow-[0_10px_30px_rgba(220,38,38,0.55)] transition-all duration-300 hover:scale-105"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/60 opacity-75" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline text-sm font-bold tracking-wide">
        WhatsApp Us
      </span>
    </a>
  );
}
