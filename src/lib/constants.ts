import type { ServiceItem, TestimonialItem, StatItem, NavLink } from "@/types";

export interface SampleProduct {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  priceInCents: number;
  compareAtCents: number | null;
  isNew: boolean;
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  emoji: string;
  bgColor: string;
  spec1?: string;
  spec2?: string;
}

export const SAMPLE_PRODUCTS: SampleProduct[] = [
  {
    id: "p1",
    name: "Toyota Genuine Motor Oil 5W-30 (4L)",
    category: "Lubricants",
    categorySlug: "lubricants",
    priceInCents: 250000,
    compareAtCents: 310000,
    isNew: false,
    isFeatured: true,
    rating: 5,
    reviewCount: 48,
    emoji: "🛢️",
    bgColor: "#FFF7ED",
    spec1: "5W-30 Synthetic",
    spec2: "4 Litre",
  },
  {
    id: "p2",
    name: "Castrol EDGE 5W-40 Full Synthetic (4L)",
    category: "Lubricants",
    categorySlug: "lubricants",
    priceInCents: 420000,
    compareAtCents: 490000,
    isNew: true,
    isFeatured: true,
    rating: 5,
    reviewCount: 32,
    emoji: "🛢️",
    bgColor: "#FFF1F2",
    spec1: "5W-40 Full Synthetic",
    spec2: "4 Litre",
  },
  {
    id: "p3",
    name: "Bosch Oil Filter — Toyota / Honda",
    category: "Oil Filters",
    categorySlug: "oil-filters",
    priceInCents: 85000,
    compareAtCents: 110000,
    isNew: false,
    isFeatured: true,
    rating: 4,
    reviewCount: 61,
    emoji: "⚙️",
    bgColor: "#F0FDF4",
    spec1: "Universal Fit",
    spec2: "OEM Quality",
  },
  {
    id: "p4",
    name: "NGK Iridium Spark Plugs (Set of 4)",
    category: "Spare Parts",
    categorySlug: "spare-parts",
    priceInCents: 350000,
    compareAtCents: 420000,
    isNew: false,
    isFeatured: true,
    rating: 5,
    reviewCount: 27,
    emoji: "⚡",
    bgColor: "#FFFBEB",
    spec1: "Iridium Tip",
    spec2: "Set of 4",
  },
  {
    id: "p5",
    name: "3M Pro Series Car Wax & Polish Kit",
    category: "Accessories",
    categorySlug: "accessories",
    priceInCents: 180000,
    compareAtCents: 220000,
    isNew: true,
    isFeatured: false,
    rating: 4,
    reviewCount: 19,
    emoji: "✨",
    bgColor: "#EFF6FF",
    spec1: "500ml",
    spec2: "Pro Series",
  },
  {
    id: "p6",
    name: "Bosch Cabin Air Filter — Suzuki / Nissan",
    category: "Cabin Filters",
    categorySlug: "cabin-filters",
    priceInCents: 120000,
    compareAtCents: null,
    isNew: true,
    isFeatured: false,
    rating: 4,
    reviewCount: 14,
    emoji: "💨",
    bgColor: "#F5F3FF",
    spec1: "HEPA Grade",
    spec2: "OEM Fit",
  },
  {
    id: "p7",
    name: "KYB Excel-G Shock Absorber (Front Pair)",
    category: "Shock Absorbers",
    categorySlug: "shock-absorbers",
    priceInCents: 1200000,
    compareAtCents: 1450000,
    isNew: false,
    isFeatured: true,
    rating: 5,
    reviewCount: 9,
    emoji: "🔩",
    bgColor: "#FDF4FF",
    spec1: "Gas-Charged",
    spec2: "Front Pair",
  },
  {
    id: "p8",
    name: "Bosch AEROTWIN Wiper Blades (Pair)",
    category: "Accessories",
    categorySlug: "accessories",
    priceInCents: 145000,
    compareAtCents: 175000,
    isNew: false,
    isFeatured: false,
    rating: 4,
    reviewCount: 33,
    emoji: "🌧️",
    bgColor: "#F0FDF4",
    spec1: "Flat Beam",
    spec2: "Universal Fit",
  },
  {
    id: "p9",
    name: "Honda Genuine Brake Pads (Front Set)",
    category: "Spare Parts",
    categorySlug: "spare-parts",
    priceInCents: 450000,
    compareAtCents: 520000,
    isNew: false,
    isFeatured: false,
    rating: 5,
    reviewCount: 22,
    emoji: "🔴",
    bgColor: "#FFF1F2",
    spec1: "OEM Genuine",
    spec2: "Front Set",
  },
  {
    id: "p10",
    name: "Mobil Super 3000 10W-40 (4L)",
    category: "Lubricants",
    categorySlug: "lubricants",
    priceInCents: 310000,
    compareAtCents: 360000,
    isNew: false,
    isFeatured: false,
    rating: 4,
    reviewCount: 41,
    emoji: "🛢️",
    bgColor: "#FFF7ED",
    spec1: "10W-40 Semi-Syn",
    spec2: "4 Litre",
  },
  {
    id: "p11",
    name: "Toyota Genuine Air Filter — Aqua / Vitz",
    category: "Air Filters",
    categorySlug: "air-filters",
    priceInCents: 95000,
    compareAtCents: 120000,
    isNew: false,
    isFeatured: false,
    rating: 5,
    reviewCount: 55,
    emoji: "🌬️",
    bgColor: "#ECFDF5",
    spec1: "OEM Genuine",
    spec2: "Toyota Aqua / Vitz",
  },
  {
    id: "p12",
    name: "Liqui Moly Engine Flush + Oil Additive",
    category: "Lubricants",
    categorySlug: "lubricants",
    priceInCents: 220000,
    compareAtCents: 265000,
    isNew: true,
    isFeatured: false,
    rating: 4,
    reviewCount: 17,
    emoji: "🧪",
    bgColor: "#FFFBEB",
    spec1: "Engine Flush",
    spec2: "300ml",
  },
];

export const BUSINESS = {
  name: "Speed Edge Auto Care",
  tagline: "Precision. Performance. Trust.",
  phone: "+94 711 234 567",
  whatsapp: "94711234567",
  email: "info@speededgeautocare.lk",
  address: "123 Motor Avenue, Colombo 05, Sri Lanka",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.5769255267835!2d79.85944!3d6.91497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae259e0f0f0f0f1%3A0x0!2zNsKwNTQnNTQuMCJOIDc5wrA1MScyNi4wIkU!5e0!3m2!1sen!2slk!4v1234567890",
  hours: "Monday – Saturday: 8:00 AM – 6:00 PM | Sunday: Closed",
  social: {
    facebook: "https://facebook.com/speededgeautocare",
    instagram: "https://instagram.com/speededgeautocare",
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "maintenance",
    icon: "🔧",
    title: "Periodic Maintenance",
    description:
      "Oil changes, filter replacements, fluid top-ups, and full inspection to keep your vehicle in peak condition. Recommended every 5,000–10,000 km.",
  },
  {
    id: "repairs",
    icon: "🛠️",
    title: "General Repairs",
    description:
      "From engine diagnostics to suspension work, our certified technicians handle all types of mechanical faults with precision and speed.",
  },
  {
    id: "ac",
    icon: "❄️",
    title: "AC Maintenance & Repair",
    description:
      "Gas recharging, compressor servicing, leak detection, and full air conditioning system overhaul to keep you cool on the road.",
  },
  {
    id: "paint",
    icon: "🎨",
    title: "Body Paint & Dent Repair",
    description:
      "Professional-grade colour matching and dent removal to restore your vehicle's exterior to showroom condition.",
  },
  {
    id: "alignment",
    icon: "⭕",
    title: "Wheel Alignment & Balancing",
    description:
      "Precision laser alignment and wheel balancing to prevent tyre wear and ensure a smoother, safer, more fuel-efficient drive.",
  },
  {
    id: "detailing",
    icon: "✨",
    title: "Full Body Wash & Detailing",
    description:
      "Interior and exterior detailing services that clean, polish, and protect your vehicle — leaving it looking and feeling brand new.",
  },
  {
    id: "inspection",
    icon: "🔍",
    title: "Vehicle Inspections",
    description:
      "Pre-purchase inspections, emission checks, and full diagnostic scans to give you a complete picture of your vehicle's health.",
  },
  {
    id: "accident",
    icon: "🛡️",
    title: "Accident Repairs",
    description:
      "Structural repairs, panel beating, and full restoration work performed to manufacturer standards after collisions or accidents.",
  },
];

export const STATS: StatItem[] = [
  { value: 500, suffix: "+", label: "Happy Customers" },
  { value: 10, suffix: "+", label: "Years of Service" },
  { value: 8, suffix: "", label: "Services Offered" },
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Kasun Perera",
    vehicle: "Toyota Aqua, 2020",
    rating: 5,
    quote:
      "Speed Edge completely transformed my car's condition. The team was professional, honest, and delivered on time. I won't take my car anywhere else in Colombo!",
  },
  {
    id: "t2",
    name: "Dilini Jayawardena",
    vehicle: "Honda Fit, 2018",
    rating: 5,
    quote:
      "Excellent AC repair service — quick diagnosis, genuine parts, and fair pricing. I was back on the road within a few hours. Highly recommended!",
  },
  {
    id: "t3",
    name: "Nimal Fernando",
    vehicle: "Suzuki Swift, 2021",
    rating: 5,
    quote:
      "I was nervous about the body paint repair after my accident, but the result was flawless. You genuinely cannot tell there was any damage. Outstanding craftsmanship!",
  },
  {
    id: "t4",
    name: "Ruwan Dissanayake",
    vehicle: "Mitsubishi Outlander, 2017",
    rating: 5,
    quote:
      "Brought in my SUV for its 50,000 km service. Thorough inspection report, transparent billing, and the car drives better than it has in years. Great team!",
  },
];

export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Speed Edge Auto Care, I would like to book a service."
);
