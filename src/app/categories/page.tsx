import type { Metadata } from "next";
import {
  ArrowRight,
  Cable,
  Gift,
  Headphones,
  Laptop,
  MapPin,
  ShieldCheck,
  Smartphone,
  Tablet,
  Watch,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";
import { getBrandCounts } from "@/lib/smartphones-repo";
import {
  BRAND_CATALOG_META,
  KEYPAD_BRAND_ORDER,
  SMARTPHONE_BRAND_ORDER,
} from "@/types/smartphone";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Categories | Mobiles, Keypad, Accessories, Laptops & Repairing | Vinayak Mobile",
  description:
    "Explore every category at Vinayak Mobile, Rampur (Jaunpur): Smartphones, Keypad Phones, Chargers & Cables, Audio, Smartwatches, Laptops, Tablets & Repairing.",
  alternates: { canonical: "/categories" },
};

const STORE_DEPARTMENTS = [
  {
    title: "All Smartphones",
    subtitle: "Samsung, iPhone, Vivo, OPPO, Realme, OnePlus, Motorola & Xiaomi",
    href: "/mobiles?category=smartphone",
    icon: Smartphone,
    accent: "bg-red-50 text-[#C90012]",
  },
  {
    title: "Keypad & Feature Phones",
    subtitle: "Nokia, itel, Lava & JioBharat 4G Keypad Models",
    href: "/mobiles?category=keypad",
    icon: Smartphone,
    accent: "bg-amber-50 text-amber-700",
  },
  {
    title: "Mobile Accessories",
    subtitle: "Headphones, TWS, Chargers, Cables, Covers, Glass & Power Banks",
    href: "/accessories",
    icon: Cable,
    accent: "bg-sky-50 text-sky-700",
  },
  {
    title: "Audio & Smartwatches",
    subtitle: "JBL Speakers, Neckbands, Earbuds & Calling Smartwatches",
    href: "/accessories?cat=audio",
    icon: Headphones,
    accent: "bg-indigo-50 text-indigo-700",
  },
  {
    title: "Laptops & Tablets",
    subtitle: "Student & Business Laptops, Apple iPad, Galaxy Tab & Redmi Pad",
    href: "/laptops-tablets",
    icon: Laptop,
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Mobile Repairing",
    subtitle: "Display Replacement, Battery, Charging Port, Speaker & Software",
    href: "/repairing",
    icon: Wrench,
    accent: "bg-orange-50 text-orange-700",
  },
  {
    title: "Special Offers & EMI",
    subtitle: "Best Smartphone Discounts, Bajaj Finserv EMI & Exchange Deals",
    href: "/offers",
    icon: Gift,
    accent: "bg-rose-50 text-[#C90012]",
  },
  {
    title: "Smartwatches & Protection",
    subtitle: "AMOLED Smartwatches & 9H Edge-to-Edge Tempered Glass",
    href: "/accessories?cat=smartwatch",
    icon: Watch,
    accent: "bg-purple-50 text-purple-700",
  },
];

export default async function CategoriesPage() {
  const brandCounts = await getBrandCounts();

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <TopBar />
      <MainHeader />
      <NavigationBar />

      <section className="bg-gradient-to-r from-[#870000] via-[#C90012] to-[#9E000E] px-4 py-7 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <span className="inline-block rounded-full bg-[#FFD000] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]">
            Complete Store Directory
          </span>
          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Browse All Store Categories
          </h1>
          <p className="mt-1 text-xs text-white/90 sm:text-sm">
            Shop verified mobiles, accessories, laptops, tablets &amp; book genuine repairs at Vinayak Mobile, Rampur.
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-8 px-3 py-6 sm:px-6 lg:px-8">
        {/* Departments Grid */}
        <section>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-6 w-1 rounded-full bg-[#C90012]" />
            <h2 className="text-lg font-extrabold text-[#171717] sm:text-xl">
              Shop by Department
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-4">
            {STORE_DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              return (
                <Link
                  key={dept.title}
                  href={dept.href}
                  className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#C90012]/40 hover:shadow-md"
                >
                  <div>
                    <div
                      className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl ${dept.accent}`}
                    >
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="text-sm font-extrabold text-[#171717] group-hover:text-[#C90012] sm:text-base">
                      {dept.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-snug text-neutral-600 sm:text-xs">
                      {dept.subtitle}
                    </p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#C90012]">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Smartphone Brands */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-6 w-1 rounded-full bg-[#C90012]" />
              <h2 className="text-lg font-extrabold text-[#171717] sm:text-xl">
                Smartphone Brands
              </h2>
            </div>
            <Link
              href="/mobiles?category=smartphone"
              className="text-xs font-extrabold text-[#C90012] hover:underline"
            >
              View All 145 →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8 sm:gap-3.5">
            {SMARTPHONE_BRAND_ORDER.map((slug) => {
              const meta = BRAND_CATALOG_META[slug];
              return (
                <Link
                  key={slug}
                  href={`/mobiles/${slug}`}
                  className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white px-3 py-4 text-center shadow-xs transition-all hover:border-[#C90012] hover:shadow-md"
                >
                  <span className="text-sm font-extrabold text-[#171717]">
                    {meta.displayName}
                  </span>
                  <span className="mt-1 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-[#C90012]">
                    {brandCounts[slug] ?? 0} Models
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Keypad Brands */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-6 w-1 rounded-full bg-[#C90012]" />
              <h2 className="text-lg font-extrabold text-[#171717] sm:text-xl">
                Keypad Phone Brands
              </h2>
            </div>
            <Link
              href="/mobiles?category=keypad"
              className="text-xs font-extrabold text-[#C90012] hover:underline"
            >
              View All 25 →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
            {KEYPAD_BRAND_ORDER.map((slug) => {
              const meta = BRAND_CATALOG_META[slug];
              return (
                <Link
                  key={slug}
                  href={`/mobiles/${slug}`}
                  className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white px-3 py-4 text-center shadow-xs transition-all hover:border-[#C90012] hover:shadow-md"
                >
                  <span className="text-sm font-extrabold text-[#171717]">
                    {meta.displayName}
                  </span>
                  <span className="mt-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                    {brandCounts[slug] ?? 0} Keypad Models
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Quick Store Info Card */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#C90012]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#171717]">
                  Visit Vinayak Mobile — Rampur, Jaunpur
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-neutral-600 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C90012]" />
                  <span>Rampur, Jaunpur, Uttar Pradesh – 222203 • Trusted Since 2018</span>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/laptops-tablets"
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2 text-xs font-bold text-[#171717] hover:border-[#C90012]"
              >
                <Tablet className="h-3.5 w-3.5 text-[#C90012]" />
                <span>Laptops &amp; Tablets</span>
              </Link>
              <a
                href="https://wa.me/919616931943"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#16A34A] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#15803D]"
              >
                WhatsApp Store Enquiry
              </a>
            </div>
          </div>
        </section>
      </main>

      <StoreFooter />
    </div>
  );
}
