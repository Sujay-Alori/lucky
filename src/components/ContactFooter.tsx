import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { buildWhatsAppUrl, businessConfig } from '../config/business';
import { Logo } from './Logo';

export function ContactFooter() {
  const quickChatUrl = buildWhatsAppUrl(
    `Hello ${businessConfig.fullName}! I would like to inquire about renting a car in Goa.`
  );

  return (
    <footer id="contact" className="bg-[#0A0A0A] pt-20 pb-10 border-t border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Contact & Location Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-[#141414] border border-[#2A2A2A] p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">
                24/7 Booking Desk
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                Visit or <span className="text-red-500">Call Us</span>
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3A3]">
                Need an instant car delivery in Calangute, Baga, Candolim, Anjuna, or Goa Airport? Call or message us directly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Primary Phone */}
              <a
                href={businessConfig.contact.primaryTel}
                className="group rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] hover:border-red-600/70 p-4 transition-all flex items-center gap-3.5"
              >
                <div className="h-11 w-11 rounded-xl bg-red-600/15 border border-red-600/40 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                    Primary / WhatsApp
                  </span>
                  <span className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
                    {businessConfig.contact.primaryPhone}
                  </span>
                </div>
              </a>

              {/* Secondary Phone */}
              <a
                href={businessConfig.contact.secondaryTel}
                className="group rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] hover:border-red-600/70 p-4 transition-all flex items-center gap-3.5"
              >
                <div className="h-11 w-11 rounded-xl bg-red-600/15 border border-red-600/40 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                    Secondary Desk
                  </span>
                  <span className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
                    {businessConfig.contact.secondaryPhone}
                  </span>
                </div>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={quickChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all red-glow red-glow-hover"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <a
                href={businessConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1C1C1C] hover:bg-[#242424] border border-[#2A2A2A] hover:border-red-600/60 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all"
              >
                <Navigation className="h-4 w-4 text-red-500" />
                Get Directions on Google Maps
              </a>
            </div>
          </div>

          {/* Location & Hours Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-[#141414] border border-[#2A2A2A] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <Logo size="lg" />

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                      Office Address
                    </h3>
                    <p className="text-sm sm:text-base text-white mt-0.5 leading-relaxed">
                      {businessConfig.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                      Business Hours
                    </h3>
                    <p className="text-sm sm:text-base text-white mt-0.5">
                      {businessConfig.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] p-4 space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                Service Coverage
              </span>
              <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">
                Calangute • Baga • Candolim • Anjuna • Vagator • Panaji • Mopa Airport (GOX) • Dabolim Airport (GOI)
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>
            © {new Date().getFullYear()} {businessConfig.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#fleet" className="hover:text-white transition-colors">
              Fleet
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
