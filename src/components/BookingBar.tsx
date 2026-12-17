import { useState, type FormEvent } from 'react';
import { Calendar, Car, Compass, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, businessConfig } from '../config/business';

function formatDateInput(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
}

export function BookingBar() {
  const [tripType, setTripType] = useState(businessConfig.tripTypes[0]);
  const [pickupDate, setPickupDate] = useState(() => formatDateInput(0));
  const [dropDate, setDropDate] = useState(() => formatDateInput(2));
  const [carType, setCarType] = useState('SUV');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello ${businessConfig.fullName}!`,
      `I would like to book a car in Goa:`,
      `• Trip Type: ${tripType}`,
      `• Car Category: ${carType}`,
      `• Pickup Date: ${pickupDate || 'Flexible'}`,
      `• Drop Date: ${dropDate || 'Flexible'}`,
      `Please share availability and best rates.`,
    ].join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl bg-[#141414]/95 backdrop-blur-xl border border-[#2A2A2A] p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
        {/* Trip Type */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-trip-type"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]"
          >
            <Compass className="h-3.5 w-3.5 text-red-500" />
            Trip Type
          </label>
          <select
            id="booking-trip-type"
            value={tripType}
            onChange={(e) => setTripType(e.target.value)}
            className="w-full rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] focus:border-red-600 focus:outline-none px-3.5 py-3 text-sm text-white transition-colors"
          >
            {businessConfig.tripTypes.map((type) => (
              <option key={type} value={type} className="bg-[#141414]">
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Pickup Date */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-pickup-date"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]"
          >
            <Calendar className="h-3.5 w-3.5 text-red-500" />
            Pickup Date
          </label>
          <input
            id="booking-pickup-date"
            type="date"
            value={pickupDate}
            min={formatDateInput(0)}
            onChange={(e) => {
              const nextPickup = e.target.value;
              setPickupDate(nextPickup);
              if (dropDate && nextPickup > dropDate) {
                setDropDate(nextPickup);
              }
            }}
            className="w-full rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] focus:border-red-600 focus:outline-none px-3.5 py-3 text-sm text-white transition-colors [color-scheme:dark]"
          />
        </div>

        {/* Drop Date */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-drop-date"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]"
          >
            <Calendar className="h-3.5 w-3.5 text-red-500" />
            Drop Date
          </label>
          <input
            id="booking-drop-date"
            type="date"
            value={dropDate}
            min={pickupDate || formatDateInput(0)}
            onChange={(e) => setDropDate(e.target.value)}
            className="w-full rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] focus:border-red-600 focus:outline-none px-3.5 py-3 text-sm text-white transition-colors [color-scheme:dark]"
          />
        </div>

        {/* Car Type */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-car-type"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A3A3A3]"
          >
            <Car className="h-3.5 w-3.5 text-red-500" />
            Car Type
          </label>
          <select
            id="booking-car-type"
            value={carType}
            onChange={(e) => setCarType(e.target.value)}
            className="w-full rounded-xl bg-[#1C1C1C] border border-[#2A2A2A] focus:border-red-600 focus:outline-none px-3.5 py-3 text-sm text-white transition-colors"
          >
            {businessConfig.carCategories
              .filter((c) => c !== 'All')
              .map((category) => (
                <option key={category} value={category} className="bg-[#141414]">
                  {category}
                </option>
              ))}
          </select>
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          className="w-full sm:col-span-2 lg:col-span-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 active:bg-red-700 px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all duration-200 red-glow red-glow-hover cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          Book on WhatsApp
        </button>
      </div>
    </form>
  );
}
