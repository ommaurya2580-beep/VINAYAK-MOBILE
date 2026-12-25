"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { ReactNode, useState } from "react";

interface BrandItem {
  id: string;
  name: string;
  tagline: string;
  renderLogo: () => ReactNode;
}

const BRANDS: BrandItem[] = [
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
    tagline: "Redmi Note, Xiaomi & POCO Models",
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

export function BrandShowcase() {
  const [selectedBrand, setSelectedBrand] = useState<BrandItem | null>(null);

  return (
    <section
      id="shop-by-brand"
      aria-label="Shop by Brand"
      className="w-full bg-white py-7"
    >
      <div className="mx-auto max-w-[1480px] px-6">
        {/* Section Heading matching Master Reference */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-6 w-1 rounded-full bg-[#C90012]" aria-hidden="true" />
            <h2 className="text-[21px] font-extrabold tracking-tight text-[#171717]">
              Shop by Brand
            </h2>
          </div>

          <a
            href="#promotional-slider"
            className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#C90012] transition-colors hover:text-[#870000]"
          >
            <span>View All Brands</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* 8 Horizontal Brand Cards */}
        <div className="grid grid-cols-4 gap-3.5 lg:grid-cols-8">
          {BRANDS.map((brand) => {
            const isSelected = selectedBrand?.id === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() =>
                  setSelectedBrand((prev) => (prev?.id === brand.id ? null : brand))
                }
                aria-pressed={isSelected}
                aria-label={`Shop ${brand.name}`}
                className={`flex h-[68px] items-center justify-center rounded-xl border bg-white px-3 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-[#C90012] ring-2 ring-[#C90012]/20 shadow-md -translate-y-0.5"
                    : "border-neutral-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:border-[#C90012]/50 hover:shadow-md"
                }`}
              >
                {brand.renderLogo()}
              </button>
            );
          })}
        </div>

        {/* Clean Interactive Brand Enquiry Drawer when a brand card is clicked */}
        {selectedBrand && (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-[#C90012]/25 bg-red-50/60 px-5 py-3 text-[13.5px]">
            <div>
              <span className="font-bold text-[#C90012]">{selectedBrand.name}</span>
              <span className="mx-2 text-neutral-400">•</span>
              <span className="text-[#171717]">{selectedBrand.tagline}</span>
              <span className="ml-2 rounded bg-[#FFD500]/50 px-2 py-0.5 text-[11px] font-bold text-[#171717]">
                Demo Preview — Full brand catalogue opens in next phase
              </span>
            </div>
            <a
              href={`https://wa.me/919616931943?text=${encodeURIComponent(
                `Hello Vinayak Mobile, please share latest price and availability for ${selectedBrand.name} smartphones.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C90012] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#870000]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Enquire {selectedBrand.name} on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
