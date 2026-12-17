export type CarCategory = 'All' | 'Hatchback' | 'Sedan' | 'SUV' | 'Luxury';

export interface CarItem {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CarCategory, 'All'>;
  image: string;
  fallbackImage: string;
  pricePerDay: string;
  transmission: string;
  fuel: string;
  seats: number;
  ac: boolean;
  badge?: string;
  description: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'key'
    | 'user-check'
    | 'plane'
    | 'heart'
    | 'map-pin'
    | 'briefcase';
  highlight: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  fallbackSrc: string;
  title: string;
  category: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  tripType: string;
  text: string;
}

export const businessConfig = {
  name: 'Car Junction',
  fullName: 'Car Junction Rental Cars Goa',
  tagline: 'Self-Drive, Chauffeur & Luxury Wedding Car Rentals in Goa',
  heroHeadline: 'OWN EVERY ROAD IN GOA',
  heroSubheadline:
    'Well-maintained hatchbacks, SUVs, 4x4 Thars, and chauffeur-driven luxury wedding cars delivered across Calangute, Baga, Candolim, and Goa Airports — 24/7.',
  locationShort: 'Calangute, North Goa',
  address: 'Near Shanta Durga Temple, Naika Vaddo Road, Calangute, Goa – 403516',
  hours: 'Open 24 Hours (Mon – Sun)',
  logoUrl: '', // Leave empty to use the custom sharp Black & Red CJ monogram SVG
  heroImage: '/images/hero-car.jpg',
  heroFallbackImage: '/images/gallery-coastal-goa.jpg',
  googleMapsUrl: 'https://share.google/uZ1ySMG0VwXPYZ3Sf',
  contact: {
    primaryPhone: '+91 9850159133',
    primaryPhoneRaw: '919850159133',
    primaryDisplay: '+91 98501 59133',
    primaryTel: 'tel:+919850159133',
    secondaryPhone: '+91 8668633990',
    secondaryPhoneRaw: '918668633990',
    secondaryDisplay: '+91 86686 33990',
    secondaryTel: 'tel:+918668633990',
    whatsappNumber: '919850159133',
  },
  tripTypes: [
    'Self-Drive Rental',
    'Chauffeur-Driven',
    'Airport Pickup / Drop',
    'Wedding / Event Car',
    'Outstation Trip',
  ],
  carCategories: ['All', 'Hatchback', 'Sedan', 'SUV', 'Luxury'] as CarCategory[],
  fleet: [
    {
      id: 'swift',
      name: 'Maruti Suzuki Swift',
      brand: 'Maruti Suzuki',
      category: 'Hatchback',
      image: '/images/car-swift.jpg',
      fallbackImage: '/images/gallery-fleet-lineup.jpg',
      pricePerDay: '₹1,200 / day',
      transmission: 'Manual / AMT',
      fuel: 'Petrol',
      seats: 5,
      ac: true,
      badge: 'Most Popular',
      description:
        'Nimble, fuel-efficient hatchback built for effortless coastal cruising through Calangute, Baga, Anjuna, and tight Goan lanes.',
      highlights: [
        'Valid Rent-a-Car black plate permit',
        'Chilled AC & clean sanitized cabin',
        'Doorstep delivery in North Goa',
        'Flexible pickup & return slots',
      ],
    },
    {
      id: 'dzire',
      name: 'Maruti Suzuki Dzire',
      brand: 'Maruti Suzuki',
      category: 'Sedan',
      image: '/images/car-dzire.jpg',
      fallbackImage: '/images/gallery-fleet-lineup.jpg',
      pricePerDay: '₹1,500 / day',
      transmission: 'Manual / Auto',
      fuel: 'Petrol / CNG',
      seats: 5,
      ac: true,
      badge: 'Airport Favorite',
      description:
        'Spacious boot and smooth ride quality—ideal for couples, small families, and Dabolim or Mopa airport transfers.',
      highlights: [
        'Generous luggage trunk space',
        'Available with self-drive or chauffeur',
        '24/7 roadside assistance across Goa',
        'Zero hidden charges',
      ],
    },
    {
      id: 'ertiga',
      name: 'Maruti Suzuki Ertiga',
      brand: 'Maruti Suzuki',
      category: 'SUV',
      image: '/images/car-ertiga.jpg',
      fallbackImage: '/images/gallery-fleet-lineup.jpg',
      pricePerDay: '₹2,200 / day',
      transmission: 'Manual / Auto',
      fuel: 'Petrol / CNG',
      seats: 7,
      ac: true,
      badge: '7-Seater Value',
      description:
        'Versatile 7-seater family MPV with rear AC vents and foldable seating—perfect for friend squads exploring North and South Goa.',
      highlights: [
        'Dual-zone cabin cooling',
        '7 comfortable passenger seats',
        'Great highway & city mileage',
        'Self-drive & chauffeur options',
      ],
    },
    {
      id: 'innova-crysta',
      name: 'Toyota Innova Crysta',
      brand: 'Toyota',
      category: 'SUV',
      image: '/images/car-innova.jpg',
      fallbackImage: '/images/gallery-coastal-goa.jpg',
      pricePerDay: '₹3,200 / day',
      transmission: 'Manual / Auto',
      fuel: 'Diesel',
      seats: 7,
      ac: true,
      badge: 'Executive Choice',
      description:
        'Goa’s gold-standard highway tourer with plush captain seats, commanding road presence, and effortless long-distance comfort.',
      highlights: [
        'Captain seats & premium legroom',
        'Ideal for South Goa & outstation tours',
        'Experienced uniformed chauffeurs available',
        'Full commercial permit & insurance',
      ],
    },
    {
      id: 'thar-4x4',
      name: 'Mahindra Thar 4x4',
      brand: 'Mahindra',
      category: 'SUV',
      image: '/images/car-thar.jpg',
      fallbackImage: '/images/gallery-coastal-goa.jpg',
      pricePerDay: '₹3,800 / day',
      transmission: 'Manual / Auto',
      fuel: 'Diesel / Petrol',
      seats: 4,
      ac: true,
      badge: 'Goa Icon',
      description:
        'Bold open-top attitude and unstoppable 4x4 stance for unforgettable sunset drives along Vagator, Chapora, and coastal cliffs.',
      highlights: [
        'Convertible / hard-top variants',
        '4x4 capability & high ground clearance',
        'Bluetooth infotainment & chilled AC',
        'Instant WhatsApp reservation',
      ],
    },
    {
      id: 'wedding-luxury',
      name: 'Luxury Wedding Sedan',
      brand: 'Mercedes-Benz / BMW',
      category: 'Luxury',
      image: '/images/car-wedding-luxury.jpg',
      fallbackImage: '/images/gallery-cockpit.jpg',
      pricePerDay: 'On Request',
      transmission: 'Automatic',
      fuel: 'Petrol / Diesel',
      seats: 5,
      ac: true,
      badge: 'Wedding Special',
      description:
        'Make an unforgettable grand entrance. Chauffeur-driven luxury sedans available with custom floral ribbon decoration for Goa weddings.',
      highlights: [
        'Custom wedding ribbon & floral decor',
        'Trained uniformed executive chauffeur',
        'Spotless leather interior & ambient lighting',
        'Flexible hourly & full-day packages',
      ],
    },
  ] as CarItem[],
  services: [
    {
      id: 'self-drive',
      title: 'Self-Drive Car Rentals',
      description:
        'Pick up in Calangute or get doorstep delivery across North Goa with clean, commercial-permit hatchbacks, sedans, and 4x4 SUVs.',
      icon: 'key',
      highlight: 'Instant ID Verification',
    },
    {
      id: 'chauffeur',
      title: 'Chauffeur-Driven & Sightseeing',
      description:
        'Sit back and enjoy North & South Goa beaches, forts, and nightlife with courteous, route-experienced local drivers.',
      icon: 'user-check',
      highlight: 'Local Goa Experts',
    },
    {
      id: 'airport',
      title: 'Airport & Railway Transfers',
      description:
        'Punctual 24/7 pickups and drops for Manohar International Airport (Mopa - GOX), Dabolim (GOI), Thivim, and Madgaon stations.',
      icon: 'plane',
      highlight: '24/7 Flight Tracking',
    },
    {
      id: 'wedding',
      title: 'Wedding & Event Car Rentals',
      description:
        'Premium luxury sedans and SUVs tailored for baraat entries, destination beach weddings, and VIP guest hospitality with decor.',
      icon: 'heart',
      highlight: 'Floral Decor Options',
    },
    {
      id: 'outstation',
      title: 'Outstation & Tempo Travellers',
      description:
        'Comfortable 7-seater SUVs and group tempo travellers for Dudhsagar trips, Gokarna, Mumbai, Pune, and multi-day family tours.',
      icon: 'map-pin',
      highlight: 'Group & Family Ready',
    },
    {
      id: 'corporate',
      title: 'Monthly & Corporate Leasing',
      description:
        'Flexible weekly and monthly rental packages for remote workers, extended Goa stays, film shoots, and business teams.',
      icon: 'briefcase',
      highlight: 'Custom Long-Stay Rates',
    },
  ] as ServiceItem[],
  gallery: [
    {
      id: 'gal-1',
      src: '/images/hero-car.jpg',
      fallbackSrc: '/images/gallery-coastal-goa.jpg',
      title: 'Night Fleet Showcase — North Goa',
      category: 'Fleet',
    },
    {
      id: 'gal-2',
      src: '/images/gallery-coastal-goa.jpg',
      fallbackSrc: '/images/hero-car.jpg',
      title: 'Coastal Sunset Cruise — Calangute Belt',
      category: 'Experience',
    },
    {
      id: 'gal-3',
      src: '/images/gallery-fleet-lineup.jpg',
      fallbackSrc: '/images/car-dzire.jpg',
      title: 'Sanitized Fleet Ready for Delivery',
      category: 'Showroom',
    },
    {
      id: 'gal-4',
      src: '/images/car-wedding-luxury.jpg',
      fallbackSrc: '/images/gallery-cockpit.jpg',
      title: 'Decorated Luxury Wedding Entry Car',
      category: 'Weddings',
    },
    {
      id: 'gal-5',
      src: '/images/gallery-cockpit.jpg',
      fallbackSrc: '/images/car-innova.jpg',
      title: 'Clean, Leather-Trimmed Cabin Comfort',
      category: 'Interiors',
    },
    {
      id: 'gal-6',
      src: '/images/car-thar.jpg',
      fallbackSrc: '/images/gallery-coastal-goa.jpg',
      title: 'Mahindra Thar 4x4 — Beach & Fort Runs',
      category: '4x4 SUV',
    },
  ] as GalleryPhoto[],
  reviewsSectionMeta: {
    showSampleBadge: true,
    note: 'Sample showcase testimonials — connect or update with verified Google Business reviews in src/config/business.ts.',
    overallRating: '4.9',
    reviewPromptText: 'Rated by travelers across Calangute, Baga & Goa Airports',
  },
  reviews: [
    {
      id: 'rev-1',
      author: 'Rohan Deshmukh',
      location: 'Pune • Self-Drive Swift',
      rating: 5,
      date: 'Recent Guest',
      tripType: 'Self-Drive Rental',
      text: 'Smooth handover right near Calangute. The Swift was spotless, AC cooled fast in the Goa heat, and deposit return on drop-off was completely hassle-free.',
    },
    {
      id: 'rev-2',
      author: 'Ananya & Kabir Nair',
      location: 'Mumbai • Wedding Sedan',
      rating: 5,
      date: 'Recent Guest',
      tripType: 'Wedding Car',
      text: 'Booked a decorated luxury car for our North Goa destination wedding. Punctual chauffeur, crisp white-and-red floral styling, and zero last-minute stress.',
    },
    {
      id: 'rev-3',
      author: 'Siddharth Verma',
      location: 'Bengaluru • Innova Crysta',
      rating: 5,
      date: 'Recent Guest',
      tripType: 'Airport + Sightseeing',
      text: 'Early-morning Mopa airport pickup at 5 AM sharp. Very polite driver and comfortable Crysta for our 4-day family trip covering both North and South Goa.',
    },
    {
      id: 'rev-4',
      author: 'Meera Kulkarni',
      location: 'Hyderabad • Mahindra Thar',
      rating: 5,
      date: 'Recent Guest',
      tripType: 'Self-Drive SUV',
      text: 'Confirmed the Thar on WhatsApp in 5 minutes. Transparent fuel policy, proper black-plate rental documents, and quick delivery near Naika Vaddo.',
    },
  ] as ReviewItem[],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${businessConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
