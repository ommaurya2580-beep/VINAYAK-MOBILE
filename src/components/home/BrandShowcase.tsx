"use client";

import { ArrowRight, Loader2, MessageCircle, Smartphone, X } from "lucide-react";
import Link from "next/link";
import { ReactNode, useRef, useState } from "react";
import { SmartphoneCard } from "@/components/mobiles/SmartphoneCard";
import type { SmartphoneQueryResult } from "@/lib/smartphones-repo";
import { BrandSlug, SmartphoneRecord } from "@/types/smartphone";

interface BrandItem {
  id: BrandSlug;
  name: string;
  tagline: string;
  isKeypad?: boolean;
  renderLogo: () => ReactNode;
}

const SMARTPHONE_BRANDS: BrandItem[] = [
  {
    id: "realme",
    name: "Realme",
    tagline: "Latest 5G Narzo, GT & Number Series",
    renderLogo: () => (
      <span className="inline-flex items-center justify-center rounded-md bg-[#FFD100] px-4 py-1.5 text-[18px] font-extrabold tracking-tight text-[#171717]">
        realme
      </span>
    ),
  },
  {
    id: "motorola",
    name: "Motorola",
    tagline: "Edge, G-Series & Razr Smartphones",
    renderLogo: () => (
      <span className="inline-flex items-center gap-1.5 text-[#171717]">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] text-white">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
            <path d="M12 3L7.5 18h2.2l2.3-7.6L14.3 18h2.2L12 3z" />
          </svg>
        </span>
        <span className="text-[15.5px] font-bold tracking-tight">motorola</span>
      </span>
    ),
  },
  {
    id: "oppo",
    name: "OPPO",
    tagline: "Reno, F-Series & A-Series Camera Phones",
    renderLogo: () => (
      <span className="text-[22px] font-extrabold tracking-tight text-[#008B45]">
        oppo
      </span>
    ),
  },
  {
    id: "oneplus",
    name: "OnePlus",
    tagline: "Flagship, R-Series & Nord 5G Lineup",
    renderLogo: () => (
      <span className="inline-flex items-center gap-1.5 text-[#EB0028]">
        <span className="flex h-6 w-6 items-center justify-center border-2 border-[#EB0028] text-[12px] font-black leading-none">
          1+
        </span>
        <span className="text-[14px] font-extrabold tracking-wider">ONEPLUS</span>
      </span>
    ),
  },
  {
    id: "samsung",
    name: "Samsung",
    tagline: "Galaxy S, Z, A & M Series",
    renderLogo: () => (
      <span className="text-[16px] font-black tracking-[0.09em] text-[#1428A0]">
        SAMSUNG
      </span>
    ),
  },
  {
    id: "vivo",
    name: "Vivo",
    tagline: "V-Series, X-Series & T-Series",
    renderLogo: () => (
      <span className="text-[23px] font-extrabold tracking-tight text-[#415FFF]">
        vivo
      </span>
    ),
  },
  {
    id: "xiaomi",
    name: "Xiaomi",
    tagline: "Redmi Note, Xiaomi & Value 5G Models",
    renderLogo: () => (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF6900] text-[15px] font-black tracking-tight text-white">
        mi
      </span>
    ),
  },
  {
    id: "apple",
    name: "Apple iPhone",
    tagline: "iPhone 16, 15, 14 & Original Accessories",
    renderLogo: () => (
      <span className="inline-flex items-center gap-1.5 text-[#171717]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
        </svg>
        <span className="text-[16.5px] font-bold tracking-tight">iPhone</span>
      </span>
    ),
  },
];

const KEYPAD_BRANDS: BrandItem[] = [
  {
    id: "nokia",
    name: "Nokia Keypad",
    tagline: "Nokia 105, 106 4G, 110 4G, 150, 2660 Flip & UPI Keypad Phones",
    isKeypad: true,
    renderLogo: () => (
      <span className="text-[14px] font-black tracking-[0.12em] text-[#005AFF]">
        NOKIA
      </span>
    ),
  },
  {
    id: "itel",
    name: "itel Keypad",
    tagline: "Power 120, it2175P, Muzik 110 & Super Guru 4G Keypad Phones",
    isKeypad: true,
    renderLogo: () => (
      <span className="text-[16px] font-black italic tracking-tight text-[#E11D48]">
        itel
      </span>
    ),
  },
  {
    id: "lava",
    name: "Lava Keypad",
    tagline: "A1 Josh, A3 Vibe, Hero 600i & Gem Power Keypad Phones",
    isKeypad: true,
    renderLogo: () => (
      <span className="text-[14px] font-black tracking-widest text-[#D97706]">
        LAVA
      </span>
    ),
  },
  {
    id: "jio",
    name: "JioBharat / JioPhone",
    tagline: "JioBharat V2 4G, B1, K1 & JioPhone Prima 2 4G",
    isKeypad: true,
    renderLogo: () => (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0A2885] text-[11px] font-black text-white">
        Jio
      </span>
    ),
  },
];

export function BrandShowcase() {
  const [selectedBrand, setSelectedBrand] = useState<BrandItem | null>(null);
  const [brandPhones, setBrandPhones] = useState<SmartphoneRecord[]>([]);
  const [loadingBrand, setLoadingBrand] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  function handleSelectBrand(brand: BrandItem) {
    if (selectedBrand?.id === brand.id) {
      abortRef.current?.abort();
      setSelectedBrand(null);
      setBrandPhones([]);
      setLoadingBrand(false);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSelectedBrand(brand);
    setBrandPhones([]);
    setLoadingBrand(true);

    fetch(`/api/mobiles?brand=${brand.id}&limit=30&sort=popular`, {
      signal: controller.signal,
    })
      .then((res) => res.json() as Promise<SmartphoneQueryResult>)
      .then((data) => {
        if (!controller.signal.aborted && data && Array.isArray(data.items)) {
          setBrandPhones(data.items);
        }
      })
      .catch((err) => {
        if ((err as Error)?.name !== "AbortError") {
          console.error("Failed loading brand phones:", err);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingBrand(false);
        }
      });
  }

  return (
    <section
      id="shop-by-brand"
      aria-label="Shop by Brand"
      className="w-full bg-white py-7"
    >
      <div className="mx-auto max-w-[1480px] px-3 sm:px-6">
        {/* Section Heading matching Master Reference */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5 sm:gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-6 w-1 rounded-full bg-[#C90012]" aria-hidden="true" />
            <h2 className="text-[18px] font-extrabold tracking-tight text-[#171717] sm:text-[21px]">
              Shop by Brand
            </h2>
            <span className="hidden rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11.5px] font-semibold text-neutral-600 sm:inline-block">
              Touch any brand to view all phones instantly
            </span>
          </div>

          <Link
            href="/mobiles"
            className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#C90012] transition-colors hover:text-[#870000] sm:text-[13.5px]"
          >
            <span>View All Brands</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Horizontally Scrollable Brand Cards -> Desktop 8 Horizontal Cards */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-8 lg:gap-3.5 lg:overflow-visible lg:pb-0">
          {SMARTPHONE_BRANDS.map((brand) => {
            const isSelected = selectedBrand?.id === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => handleSelectBrand(brand)}
                aria-pressed={isSelected}
                aria-label={`View all ${brand.name} phones`}
                className={`flex h-[60px] min-w-[118px] shrink-0 items-center justify-center rounded-xl border bg-white px-3 transition-all duration-200 cursor-pointer sm:h-[68px] lg:min-w-0 ${
                  isSelected
                    ? "border-[#C90012] ring-2 ring-[#C90012]/25 shadow-md -translate-y-0.5"
                    : "border-neutral-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:border-[#C90012]/50 hover:shadow-md"
                }`}
              >
                {brand.renderLogo()}
              </button>
            );
          })}
        </div>

        {/* Compact Keypad Phone Brands Bar */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-neutral-200/80 bg-neutral-50/80 px-3 py-2.5 sm:mt-3.5 sm:px-4">
          <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 sm:w-auto sm:pb-0">
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#C90012] sm:text-xs">
              <Smartphone className="h-3.5 w-3.5" />
              Keypad Phones:
            </span>
            {KEYPAD_BRANDS.map((kb) => {
              const isSelected = selectedBrand?.id === kb.id;
              return (
                <button
                  key={kb.id}
                  type="button"
                  onClick={() => handleSelectBrand(kb)}
                  aria-pressed={isSelected}
                  className={`inline-flex h-8 shrink-0 items-center gap-2 rounded-lg border bg-white px-3 transition-all cursor-pointer sm:h-9 sm:px-3.5 ${
                    isSelected
                      ? "border-[#C90012] ring-2 ring-[#C90012]/25 shadow-sm"
                      : "border-neutral-200 hover:border-[#C90012]/50"
                  }`}
                >
                  {kb.renderLogo()}
                </button>
              );
            })}
          </div>

          <Link
            href="/mobiles?category=keypad"
            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#171717] hover:text-[#C90012]"
          >
            <span>View All 25 Keypad Phones</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Instant All-Phones Panel for the Tapped Brand */}
        {selectedBrand && (
          <div className="mt-5 rounded-2xl border-2 border-[#C90012]/25 bg-[#F9F9FB] p-5 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-lg font-black text-[#C90012]">
                    {selectedBrand.name}
                  </span>
                  <span className="rounded-full bg-[#FFD500] px-2.5 py-0.5 text-xs font-extrabold text-[#171717]">
                    {loadingBrand
                      ? "Loading..."
                      : `${brandPhones.length} ${
                          selectedBrand.isKeypad ? "Keypad Models" : "Smartphones"
                        }`}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-neutral-600">
                  {selectedBrand.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/mobiles/${selectedBrand.id}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFD500] px-4 py-1.5 text-[12.5px] font-bold text-[#171717] transition-colors hover:bg-[#ffdf33]"
                >
                  <span>Filter &amp; Compare {selectedBrand.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`https://wa.me/919616931943?text=${encodeURIComponent(
                    `Hello Vinayak Mobile, please share latest price and availability for ${selectedBrand.name} phones.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#16A34A] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedBrand(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-600 hover:border-[#C90012] hover:text-[#C90012] cursor-pointer"
                  aria-label="Close brand models drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {loadingBrand ? (
              <div className="flex items-center justify-center gap-2.5 py-12 text-sm font-bold text-neutral-600">
                <Loader2 className="h-5 w-5 animate-spin text-[#C90012]" />
                <span>Loading all {selectedBrand.name} models...</span>
              </div>
            ) : brandPhones.length > 0 ? (
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                {brandPhones.map((phone) => (
                  <SmartphoneCard key={`brand-drawer-${phone.id}`} phone={phone} />
                ))}
              </div>
            ) : (
              <div className="py-10 text-center text-sm text-neutral-500">
                No phones found for {selectedBrand.name} yet.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
