import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Fuel,
  MessageCircle,
  Phone,
  Settings2,
  Snowflake,
  Users,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, businessConfig, type CarItem } from '../config/business';

interface CarModalProps {
  car: CarItem | null;
  onClose: () => void;
}

export function CarModal({ car, onClose }: CarModalProps) {
  const [imgSrc, setImgSrc] = useState(car?.image ?? '');

  useEffect(() => {
    if (car) {
      setImgSrc(car.image);
    }
  }, [car]);

  useEffect(() => {
    if (!car) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [car, onClose]);

  if (!car) return null;

  const whatsappLink = buildWhatsAppUrl(
    `Hello ${businessConfig.fullName}! I want to book the *${car.name}* (${car.category} • ${car.pricePerDay}). Please share availability and booking details.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#141414] border border-[#2A2A2A] overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close car details"
          className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#0A0A0A]/80 border border-[#2A2A2A] text-white hover:border-red-500 hover:text-red-400 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Header */}
        <div className="relative h-60 sm:h-72 bg-[#0A0A0A]">
          <img
            src={imgSrc || car.image}
            onError={() => setImgSrc(car.fallbackImage)}
            alt={car.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="inline-block rounded-md bg-red-600/20 border border-red-600/40 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-red-400 mb-1.5">
                {car.category}
              </span>
              <h3
                id="car-modal-title"
                className="font-display text-3xl font-extrabold uppercase tracking-wide text-white"
              >
                {car.name}
              </h3>
            </div>
            <div className="rounded-xl bg-[#0A0A0A]/90 border border-[#2A2A2A] px-3.5 py-2 text-right">
              <span className="block text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                Starting From
              </span>
              <span className="text-lg font-bold text-red-500">{car.pricePerDay}</span>
            </div>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
            {car.description}
          </p>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] p-3">
              <Settings2 className="h-4 w-4 text-red-500 mb-1" />
              <span className="block text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                Gearbox
              </span>
              <span className="text-sm font-semibold text-white">{car.transmission}</span>
            </div>
            <div className="rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] p-3">
              <Fuel className="h-4 w-4 text-red-500 mb-1" />
              <span className="block text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                Fuel
              </span>
              <span className="text-sm font-semibold text-white">{car.fuel}</span>
            </div>
            <div className="rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] p-3">
              <Users className="h-4 w-4 text-red-500 mb-1" />
              <span className="block text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                Capacity
              </span>
              <span className="text-sm font-semibold text-white">{car.seats} Seats</span>
            </div>
            <div className="rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] p-3">
              <Snowflake className="h-4 w-4 text-red-500 mb-1" />
              <span className="block text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                Climate
              </span>
              <span className="text-sm font-semibold text-white">
                {car.ac ? 'Chilled AC' : 'Standard'}
              </span>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#A3A3A3]">
              Included with Rental
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {car.highlights.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 text-red-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all red-glow red-glow-hover"
            >
              <MessageCircle className="h-4 w-4" />
              Book via WhatsApp
            </a>
            <a
              href={businessConfig.contact.primaryTel}
              className="sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#1C1C1C] hover:bg-[#242424] border border-[#2A2A2A] hover:border-red-600/60 px-5 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              <Phone className="h-4 w-4 text-red-500" />
              Call {businessConfig.contact.primaryDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
