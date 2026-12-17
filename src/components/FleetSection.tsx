import { useState } from 'react';
import { Fuel, Settings2, Snowflake, Users } from 'lucide-react';
import { businessConfig, type CarCategory, type CarItem } from '../config/business';
import { CarModal } from './CarModal';

function CarCard({ car, onSelect }: { car: CarItem; onSelect: (car: CarItem) => void }) {
  const [imgSrc, setImgSrc] = useState(car.image);

  return (
    <article
      onClick={() => onSelect(car)}
      className="group cursor-pointer rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] hover:border-red-600/70 overflow-hidden transition-all duration-300 hover:-translate-y-1 red-glow-hover flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 bg-[#141414] overflow-hidden">
        <img
          src={imgSrc}
          onError={() => setImgSrc(car.fallbackImage)}
          alt={car.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent opacity-80" />
        {car.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
            {car.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 rounded-full bg-[#0A0A0A]/85 border border-[#2A2A2A] px-3 py-1 text-[11px] font-semibold text-[#D4D4D4]">
          {car.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white group-hover:text-red-400 transition-colors">
              {car.name}
            </h3>
            <span className="text-sm font-bold text-red-500 whitespace-nowrap pt-1">
              {car.pricePerDay}
            </span>
          </div>
          <p className="text-sm text-[#A3A3A3] line-clamp-2 leading-relaxed">
            {car.description}
          </p>
        </div>

        <div className="space-y-4">
          {/* Quick Specs */}
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#2A2A2A] text-xs text-[#A3A3A3]">
            <span className="inline-flex items-center gap-1.5">
              <Settings2 className="h-3.5 w-3.5 text-red-500" />
              {car.transmission}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Fuel className="h-3.5 w-3.5 text-red-500" />
              {car.fuel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-red-500" />
              {car.seats} Seats
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Snowflake className="h-3.5 w-3.5 text-red-500" />
              {car.ac ? 'AC Equipped' : 'Non-AC'}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(car);
            }}
            className="w-full rounded-xl bg-red-600 hover:bg-red-500 active:bg-red-700 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
}

export function FleetSection() {
  const [activeCategory, setActiveCategory] = useState<CarCategory>('All');
  const [selectedCar, setSelectedCar] = useState<CarItem | null>(null);

  const filteredCars =
    activeCategory === 'All'
      ? businessConfig.fleet
      : businessConfig.fleet.filter((car) => car.category === activeCategory);

  return (
    <section id="fleet" className="py-20 sm:py-24 bg-[#0A0A0A] carbon-grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">
              Our Lineup
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              Choose Your <span className="text-red-500">Ride</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              Clean, well-maintained cars inspected before every trip—ready for Calangute pickup or doorstep delivery.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter cars by category">
            {businessConfig.carCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-red-600 text-white red-glow'
                      : 'bg-[#141414] text-[#A3A3A3] border border-[#2A2A2A] hover:text-white hover:border-red-600/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} onSelect={setSelectedCar} />
          ))}
        </div>
      </div>

      <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </section>
  );
}
