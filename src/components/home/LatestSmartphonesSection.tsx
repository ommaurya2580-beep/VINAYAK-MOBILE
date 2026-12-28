"use client";

import { ArrowRight, Flame, Grid3X3, Sparkles, Star, Tag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SmartphoneCard } from "@/components/mobiles/SmartphoneCard";
import { SmartphoneRecord } from "@/types/smartphone";

interface LatestSmartphonesSectionProps {
  latestArrivals: SmartphoneRecord[];
  popularSmartphones: SmartphoneRecord[];
  bestDeals: SmartphoneRecord[];
  featuredPhones: SmartphoneRecord[];
  keypadPhones: SmartphoneRecord[];
}

type TabKey = "latest" | "popular" | "deals" | "featured" | "keypad";

const TABS: {
  key: TabKey;
  label: string;
  icon: typeof Sparkles;
}[] = [
  { key: "latest", label: "Latest Arrivals", icon: Sparkles },
  { key: "popular", label: "Popular Smartphones", icon: Flame },
  { key: "deals", label: "Best Deals", icon: Tag },
  { key: "featured", label: "Featured Phones", icon: Star },
  { key: "keypad", label: "Keypad Phones", icon: Grid3X3 },
];

export function LatestSmartphonesSection({
  latestArrivals,
  popularSmartphones,
  bestDeals,
  featuredPhones,
  keypadPhones,
}: LatestSmartphonesSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("latest");

  const cardsByTab: Record<TabKey, SmartphoneRecord[]> = {
    latest: latestArrivals,
    popular: popularSmartphones,
    deals: bestDeals,
    featured: featuredPhones,
    keypad: keypadPhones,
  };

  const activeCards = (cardsByTab[activeTab] ?? []).slice(0, 8);

  return (
    <section
      id="latest-smartphones"
      aria-label="Latest Smartphones at Vinayak Mobile"
      className="w-full border-t border-neutral-200/80 bg-[#F9F9FB] py-10"
    >
      <div className="mx-auto max-w-[1480px] px-3 sm:px-6">
        {/* Section Heading + View All CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-6 w-1 rounded-full bg-[#C90012]" />
              <h2 className="text-[18px] font-extrabold tracking-tight text-[#171717] sm:text-[22px]">
                Latest Smartphones &amp; Keypad Phones
              </h2>
            </div>
            <p className="mt-1 pl-3.5 text-[12px] text-neutral-600 sm:text-[13.5px]">
              Verified Indian models across Samsung, Apple iPhone, Vivo, OPPO,
              Realme, OnePlus, Motorola, Xiaomi, Nokia, itel, Lava &amp; Jio
            </p>
          </div>

          <Link
            href="/mobiles"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C90012] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition-colors hover:bg-[#870000] sm:px-5 sm:py-2.5 sm:text-[13.5px]"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        {/* Interactive Tab Selector */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto border-b border-neutral-200 pb-3 sm:mt-5 sm:pb-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all cursor-pointer sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px] ${
                  isActive
                    ? "bg-[#171717] text-[#FFD500] shadow-sm"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:border-[#C90012]/40 hover:text-[#C90012]"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    isActive ? "text-[#FFD500]" : "text-[#C90012]"
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid: 2-Col Mobile, 3-Col Tablet, 4-Col Desktop */}
        {activeCards.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {activeCards.map((phone) => (
              <SmartphoneCard key={`${activeTab}-${phone.id}`} phone={phone} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center text-sm text-neutral-500">
            Smartphones are being synced with our catalogue. Visit{" "}
            <Link href="/mobiles" className="font-bold text-[#C90012] underline">
              All Smartphones
            </Link>{" "}
            to explore the full lineup.
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-7 flex justify-center">
          <Link
            href="/mobiles"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#C90012] bg-white px-7 py-2.5 text-sm font-extrabold text-[#C90012] transition-colors hover:bg-[#C90012] hover:text-white"
          >
            <span>Explore Complete 145+ Smartphone Catalogue</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
