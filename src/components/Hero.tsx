import { useState } from 'react';
import { ArrowRight, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { businessConfig } from '../config/business';
import { BookingBar } from './BookingBar';

export function Hero() {
  const [heroSrc, setHeroSrc] = useState(businessConfig.heroImage);

  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex flex-col justify-end pt-28 pb-10 sm:pb-14 overflow-hidden bg-[#0A0A0A]"
    >
      {/* Background image */}
      <img
        src={heroSrc}
        onError={() => setHeroSrc(businessConfig.heroFallbackImage)}
        alt={`${businessConfig.fullName} fleet showcase in Goa`}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
      />

      {/* Aggressive obsidian & crimson gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-transparent" />
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-red-600/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-600/40 bg-red-600/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-red-400">
            <MapPin className="h-3.5 w-3.5 text-red-500" />
            {businessConfig.locationShort} • {businessConfig.hours}
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white leading-[0.95]">
            {businessConfig.heroHeadline.split('GOA')[0]}
            <span className="text-red-500">GOA</span>
          </h1>

          <p className="text-base sm:text-lg text-[#D4D4D4] max-w-2xl leading-relaxed">
            {businessConfig.heroSubheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm text-[#A3A3A3]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-red-500" />
              Valid Rent-a-Car Permits
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-red-500" />
              24/7 Airport &amp; Hotel Delivery
            </span>
            <a
              href="#fleet"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-red-400 transition-colors"
            >
              Explore Fleet <ArrowRight className="h-4 w-4 text-red-500" />
            </a>
          </div>
        </div>

        <BookingBar />
      </div>
    </section>
  );
}
