import {
  ArrowUpRight,
  Briefcase,
  Heart,
  KeyRound,
  MapPin,
  Plane,
  UserCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, businessConfig, type ServiceItem } from '../config/business';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'h-6 w-6 text-red-500';
  switch (icon) {
    case 'key':
      return <KeyRound className={cls} />;
    case 'user-check':
      return <UserCheck className={cls} />;
    case 'plane':
      return <Plane className={cls} />;
    case 'heart':
      return <Heart className={cls} />;
    case 'map-pin':
      return <MapPin className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
  }
}

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-[#141414] border-y border-[#2A2A2A]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">
              What We Offer
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              Tailored Goa <span className="text-red-500">Mobility</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              From budget self-drive runs in Calangute to decorated luxury wedding entries and 24/7 airport transfers.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Hello ${businessConfig.fullName}, I would like to inquire about your car rental services in Goa.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300 transition-colors"
          >
            Inquire on WhatsApp <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessConfig.services.map((service) => (
            <div
              key={service.id}
              className="group rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] hover:border-red-600/70 p-6 transition-all duration-300 hover:-translate-y-1 red-glow-hover flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="h-12 w-12 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center group-hover:bg-red-600/20 transition-colors">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="rounded-full bg-[#141414] border border-[#2A2A2A] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#A3A3A3]">
                    {service.highlight}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white group-hover:text-red-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-[#A3A3A3] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${businessConfig.fullName}, I am interested in *${service.title}*. Please share pricing and availability.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-500 hover:text-red-400 pt-2"
              >
                Book This Service <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
