export type AvailabilityStatus =
  | "IN_STOCK"
  | "CHECK_STORE"
  | "ON_ORDER"
  | "OUT_OF_STOCK";

export type PhoneCategory = "smartphone" | "keypad";

export type BrandSlug =
  | "samsung"
  | "apple"
  | "vivo"
  | "oppo"
  | "realme"
  | "oneplus"
  | "motorola"
  | "xiaomi"
  | "nokia"
  | "itel"
  | "lava"
  | "jio";

export interface SmartphoneColour {
  name: string;
  hex: string;
}

export interface SmartphoneVariant {
  id: string;
  smartphone_id: string;
  ram: string;
  storage: string;
  colour: string;
  colour_hex: string;
  price: number;
  mrp: number;
  discount: number;
  availability: AvailabilityStatus;
}

export interface SmartphoneRecord {
  id: string;
  category: PhoneCategory;
  brand: string;
  brand_slug: BrandSlug;
  model: string;
  slug: string;
  series: string;
  description: string;
  images: string[];
  price: number;
  mrp: number;
  discount: number;
  price_note: string;
  ram: string;
  storage: string;
  colours: SmartphoneColour[];
  display: string;
  processor: string;
  rear_camera: string;
  front_camera: string;
  battery: string;
  battery_mah: number;
  camera_mp: number;
  network: string;
  is_5g: boolean;
  operating_system: string;
  availability: AvailabilityStatus;
  featured: boolean;
  latest_arrival: boolean;
  best_deal: boolean;
  popular_score: number;
  launch_date: string;
  key_features: string[];
  variants?: SmartphoneVariant[];
  created_at: string;
  updated_at: string;
}

export interface BrandMetadata {
  slug: BrandSlug;
  name: string;
  displayName: string;
  tagline: string;
  bannerGradient: string;
  accentColor: string;
  popularSeries: string[];
}

export const BRAND_CATALOG_META: Record<BrandSlug, BrandMetadata> = {
  samsung: {
    slug: "samsung",
    name: "Samsung",
    displayName: "Samsung",
    tagline: "Galaxy S Flagships, Z Foldables, A-Series & M-Series 5G",
    bannerGradient: "from-[#0A194E] via-[#1428A0] to-[#1E3A8A]",
    accentColor: "#1428A0",
    popularSeries: ["Galaxy S", "Galaxy Z", "Galaxy A", "Galaxy M", "Galaxy F"],
  },
  apple: {
    slug: "apple",
    name: "Apple",
    displayName: "Apple iPhone",
    tagline: "Latest iPhone 16 Pro, iPhone 16, iPhone 15 & Classic Lineup",
    bannerGradient: "from-[#111827] via-[#1F2937] to-[#374151]",
    accentColor: "#171717",
    popularSeries: ["iPhone 16", "iPhone 15", "iPhone 14", "iPhone 13", "iPhone SE"],
  },
  vivo: {
    slug: "vivo",
    name: "Vivo",
    displayName: "Vivo",
    tagline: "ZEISS Flagship X-Series, V-Series Portraits & T-Series 5G",
    bannerGradient: "from-[#1E3A8A] via-[#2563EB] to-[#415FFF]",
    accentColor: "#415FFF",
    popularSeries: ["X Series", "V Series", "T Series", "Y Series"],
  },
  oppo: {
    slug: "oppo",
    name: "OPPO",
    displayName: "OPPO",
    tagline: "Find X Flagships, Reno AI Portrait & Durable F / A Series",
    bannerGradient: "from-[#064E3B] via-[#047857] to-[#008B45]",
    accentColor: "#008B45",
    popularSeries: ["Find X", "Reno Series", "F Series", "K Series", "A Series"],
  },
  realme: {
    slug: "realme",
    name: "Realme",
    displayName: "Realme",
    tagline: "GT Flagship Killers, Number Pro+ & Narzo Gaming 5G",
    bannerGradient: "from-[#92400E] via-[#D97706] to-[#F59E0B]",
    accentColor: "#EAB308",
    popularSeries: ["GT Series", "Number Series", "Narzo Series", "P Series", "C Series"],
  },
  oneplus: {
    slug: "oneplus",
    name: "OnePlus",
    displayName: "OnePlus",
    tagline: "Fast & Smooth Flagships, R-Series & Nord 5G Performers",
    bannerGradient: "from-[#7F1D1D] via-[#B91C1C] to-[#EB0028]",
    accentColor: "#EB0028",
    popularSeries: ["Flagship Series", "R Series", "Nord Series", "Nord CE"],
  },
  motorola: {
    slug: "motorola",
    name: "Motorola",
    displayName: "Motorola",
    tagline: "Razr Foldables, Edge Pantone Design & Clean Stock G-Series",
    bannerGradient: "from-[#1E1B4B] via-[#312E81] to-[#4338CA]",
    accentColor: "#3730A3",
    popularSeries: ["Razr Series", "Edge Series", "Moto G Series", "Moto E Series"],
  },
  xiaomi: {
    slug: "xiaomi",
    name: "Xiaomi",
    displayName: "Xiaomi / Redmi",
    tagline: "Leica Xiaomi Flagships, Redmi Note Series & Value 5G",
    bannerGradient: "from-[#7C2D12] via-[#C2410C] to-[#FF6900]",
    accentColor: "#FF6900",
    popularSeries: ["Xiaomi Series", "Redmi Note", "Redmi Number", "Redmi A"],
  },
  nokia: {
    slug: "nokia",
    name: "Nokia",
    displayName: "Nokia (Keypad & 4G)",
    tagline: "Iconic Long-Battery Keypad Phones, 4G Feature Phones & UPI Ready",
    bannerGradient: "from-[#0F172A] via-[#1E3A8A] to-[#005AFF]",
    accentColor: "#005AFF",
    popularSeries: ["Classic 105 / 106", "Music & 150", "4G Keypad", "Flip 4G"],
  },
  itel: {
    slug: "itel",
    name: "itel",
    displayName: "itel Keypad",
    tagline: "India's Popular King Voice, Big Battery Power & Super Guru Keypad Phones",
    bannerGradient: "from-[#7F1D1D] via-[#B91C1C] to-[#E11D48]",
    accentColor: "#E11D48",
    popularSeries: ["Power Series", "Muzik Series", "Ace Series", "Super Guru"],
  },
  lava: {
    slug: "lava",
    name: "Lava",
    displayName: "Lava Keypad",
    tagline: "Made in India Durable Keypad Phones with Super Battery & Auto Call Recording",
    bannerGradient: "from-[#7C2D12] via-[#D97706] to-[#F59E0B]",
    accentColor: "#D97706",
    popularSeries: ["A-Series", "Hero Series", "Gem Series"],
  },
  jio: {
    slug: "jio",
    name: "Jio",
    displayName: "JioBharat / JioPhone",
    tagline: "Affordable 4G Keypad Phones with JioPay UPI, JioTV & Unlimited Calling Plans",
    bannerGradient: "from-[#0F172A] via-[#1D4ED8] to-[#0A2885]",
    accentColor: "#0A2885",
    popularSeries: ["JioBharat 4G", "JioPhone Prima 4G"],
  },
};

export const SMARTPHONE_BRAND_ORDER: BrandSlug[] = [
  "samsung",
  "apple",
  "vivo",
  "oppo",
  "realme",
  "oneplus",
  "motorola",
  "xiaomi",
];

export const KEYPAD_BRAND_ORDER: BrandSlug[] = ["nokia", "itel", "lava", "jio"];

export const BRAND_ORDER: BrandSlug[] = [
  ...SMARTPHONE_BRAND_ORDER,
  ...KEYPAD_BRAND_ORDER,
];

export const PRICE_BUCKETS = [
  { key: "under-2k", label: "Under ₹2,000 (Keypad)", min: 0, max: 1999 },
  { key: "2k-5k", label: "₹2,000 – ₹5,000 (Keypad)", min: 2000, max: 4999 },
  { key: "under-10k", label: "Under ₹10,000", min: 0, max: 9999 },
  { key: "10k-15k", label: "₹10,000 – ₹15,000", min: 10000, max: 15000 },
  { key: "15k-20k", label: "₹15,000 – ₹20,000", min: 15000, max: 20000 },
  { key: "20k-30k", label: "₹20,000 – ₹30,000", min: 20000, max: 30000 },
  { key: "30k-50k", label: "₹30,000 – ₹50,000", min: 30000, max: 50000 },
  { key: "50k-80k", label: "₹50,000 – ₹80,000", min: 50000, max: 80000 },
  { key: "above-80k", label: "Above ₹80,000", min: 80001, max: 9999999 },
] as const;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getAvailabilityMeta(status: AvailabilityStatus): {
  label: string;
  badgeClass: string;
  dotClass: string;
} {
  switch (status) {
    case "IN_STOCK":
      return {
        label: "In Stock at Store",
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
        dotClass: "bg-emerald-500",
      };
    case "ON_ORDER":
      return {
        label: "Available on Order",
        badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
        dotClass: "bg-amber-500",
      };
    case "OUT_OF_STOCK":
      return {
        label: "Currently Out of Stock",
        badgeClass: "bg-neutral-100 text-neutral-600 border-neutral-200",
        dotClass: "bg-neutral-400",
      };
    case "CHECK_STORE":
    default:
      return {
        label: "Check Store Availability",
        badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
        dotClass: "bg-sky-500",
      };
  }
}
