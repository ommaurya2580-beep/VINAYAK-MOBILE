"use client";

import {
  BatteryCharging,
  Cable,
  Headphones,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Smartphone,
  Speaker,
  Watch,
} from "lucide-react";
import { useMemo, useState } from "react";

export interface AccessoryItem {
  id: string;
  name: string;
  brand: string;
  categoryKey: string;
  categoryLabel: string;
  priceRange: string;
  specs: string;
  availability: string;
}

const CATEGORY_TABS = [
  { key: "all", label: "All Accessories", icon: Cable },
  { key: "headphones", label: "Headphones", icon: Headphones },
  { key: "earphones", label: "Earphones", icon: Headphones },
  { key: "tws", label: "TWS Earbuds", icon: Headphones },
  { key: "chargers", label: "Chargers", icon: BatteryCharging },
  { key: "cables", label: "USB Cables", icon: Cable },
  { key: "covers", label: "Mobile Covers", icon: Smartphone },
  { key: "glass", label: "Tempered Glass", icon: ShieldCheck },
  { key: "smartwatch", label: "Smartwatches", icon: Watch },
  { key: "speakers", label: "Bluetooth Speakers", icon: Speaker },
  { key: "powerbanks", label: "Power Banks", icon: BatteryCharging },
  { key: "other", label: "Other Accessories", icon: Cable },
];

const ACCESSORIES_DATA: AccessoryItem[] = [
  { id: "acc-1", name: "JBL Tune 510BT Wireless On-Ear", brand: "JBL", categoryKey: "headphones", categoryLabel: "Headphones", priceRange: "₹2,499 – ₹2,999", specs: "40H Playtime • Pure Bass • Fast Type-C", availability: "Check Store Availability" },
  { id: "acc-2", name: "boAt Rockerz 450 Bluetooth Headphones", brand: "boAt", categoryKey: "headphones", categoryLabel: "Headphones", priceRange: "₹1,299 – ₹1,699", specs: "40mm Drivers • 15H Playback • Dual Mode", availability: "Check Store Availability" },
  { id: "acc-3", name: "Realme Buds 2 Wired Earphones", brand: "Realme", categoryKey: "earphones", categoryLabel: "Earphones", priceRange: "₹599", specs: "11.2mm Bass Boost Driver • Tangle-Free", availability: "Check Store Availability" },
  { id: "acc-4", name: "boAt BassHeads 100 Wired", brand: "boAt", categoryKey: "earphones", categoryLabel: "Earphones", priceRange: "₹349 – ₹399", specs: "10mm Drivers • In-Line Mic • Hawk Design", availability: "Check Store Availability" },
  { id: "acc-5", name: "OnePlus Nord Buds 2r TWS", brand: "OnePlus", categoryKey: "tws", categoryLabel: "TWS Earbuds", priceRange: "₹1,799 – ₹2,199", specs: "12.4mm Drivers • 38H Battery • IP55", availability: "Check Store Availability" },
  { id: "acc-6", name: "Realme Buds T310 ANC TWS", brand: "Realme", categoryKey: "tws", categoryLabel: "TWS Earbuds", priceRange: "₹1,999 – ₹2,499", specs: "46dB ANC • 40H Playback • Spatial Audio", availability: "Check Store Availability" },
  { id: "acc-7", name: "Original 25W USB-C PD Adapter", brand: "Samsung", categoryKey: "chargers", categoryLabel: "Chargers", priceRange: "₹1,199 – ₹1,499", specs: "Super Fast Charging • Type-C Port", availability: "Check Store Availability" },
  { id: "acc-8", name: "Original 65W / 80W SuperVOOC Charger", brand: "OnePlus / OPPO", categoryKey: "chargers", categoryLabel: "Chargers", priceRange: "₹1,699 – ₹2,499", specs: "High-Speed Flash Charge • Original Cable Ready", availability: "Check Store Availability" },
  { id: "acc-9", name: "20W USB-C Fast Adapter for iPhone", brand: "Apple / Belkin", categoryKey: "chargers", categoryLabel: "Chargers", priceRange: "₹1,499 – ₹1,900", specs: "PD 3.0 Safe Fast Charge", availability: "Check Store Availability" },
  { id: "acc-10", name: "Braided Type-C & Lightning Data Cables", brand: "Multiple Brands", categoryKey: "cables", categoryLabel: "USB Cables", priceRange: "₹199 – ₹699", specs: "Fast Charge & High-Speed Sync • 1m/1.5m", availability: "Check Store Availability" },
  { id: "acc-11", name: "Silicone, MagSafe & Camera Guard Back Covers", brand: "All Models", categoryKey: "covers", categoryLabel: "Mobile Covers", priceRange: "₹149 – ₹599", specs: "iPhone, Samsung, Vivo, OPPO, Realme & Xiaomi", availability: "Check Store Availability" },
  { id: "acc-12", name: "9H Edge-to-Edge & Matte Tempered Glass", brand: "9H / UV Curved", categoryKey: "glass", categoryLabel: "Tempered Glass", priceRange: "₹99 – ₹499", specs: "Free Store Installation • Curved UV & Matte", availability: "Check Store Availability" },
  { id: "acc-13", name: "AMOLED Bluetooth Calling Smartwatches", brand: "Noise / Fire-Boltt", categoryKey: "smartwatch", categoryLabel: "Smartwatches", priceRange: "₹1,499 – ₹3,999", specs: "BT Calling • Health Sensors • 7-Day Battery", availability: "Check Store Availability" },
  { id: "acc-14", name: "JBL Go 3 / Clip & Portable BT Speakers", brand: "JBL / boAt", categoryKey: "speakers", categoryLabel: "Bluetooth Speakers", priceRange: "₹1,299 – ₹4,499", specs: "Waterproof IP67 • Punchy Bass • Type-C", availability: "Check Store Availability" },
  { id: "acc-15", name: "10000mAh & 20000mAh 22.5W Fast Power Banks", brand: "Xiaomi / Ambrane", categoryKey: "powerbanks", categoryLabel: "Power Banks", priceRange: "₹999 – ₹2,199", specs: "22.5W PD + QC Fast Charge • Triple Output", availability: "Check Store Availability" },
  { id: "acc-16", name: "Memory Cards, OTG Pendrives & Mobile Holders", brand: "SanDisk / Portronics", categoryKey: "other", categoryLabel: "Other Accessories", priceRange: "₹249 – ₹1,499", specs: "64GB/128GB SD Cards • Car & Bike Phone Holders", availability: "Check Store Availability" },
];

export function AccessoriesCatalogueClient({ initialCat = "all" }: { initialCat?: string }) {
  const mappedInitial =
    initialCat === "audio"
      ? "tws"
      : CATEGORY_TABS.some((c) => c.key === initialCat)
      ? initialCat
      : "all";

  const [selectedCat, setSelectedCat] = useState(mappedInitial);
  const [searchQ, setSearchQ] = useState("");

  const filtered = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    return ACCESSORIES_DATA.filter((item) => {
      if (selectedCat !== "all" && item.categoryKey !== selectedCat) {
        return false;
      }
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.specs.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCat, searchQ]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3 py-6 sm:px-6 lg:px-8">
      {/* Search + Category Filter Strip */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-xs sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search chargers, earbuds, covers, tempered glass..."
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-xs font-medium text-[#171717] outline-none focus:border-[#C90012] focus:bg-white sm:text-sm"
            />
          </div>
          <span className="text-xs font-bold text-neutral-600">
            Showing {filtered.length} Accessory Categories / Items
          </span>
        </div>

        {/* Scrollable 11-Category Filter Pills */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORY_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = selectedCat === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedCat(tab.key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C90012] text-white shadow-xs"
                    : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-[#C90012]/40"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive 2-col / 3-col / 4-col Accessories Grid */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item) => {
          const waUrl = `https://wa.me/919616931943?text=${encodeURIComponent(
            `Hello Vinayak Mobile,\n\nI want to check availability and store price for:\nAccessory: ${item.name} (${item.categoryLabel})\n\nPlease share latest details.`
          )}`;
          return (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-neutral-200 bg-white p-3 shadow-xs transition-all hover:border-[#C90012]/40 hover:shadow-md sm:rounded-2xl sm:p-4"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="rounded-md bg-red-50 px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#C90012]">
                  {item.categoryLabel}
                </span>
                <span className="text-[10px] font-semibold text-neutral-500">
                  {item.brand}
                </span>
              </div>

              <h2 className="text-xs font-extrabold leading-snug text-[#171717] sm:text-[15px]">
                {item.name}
              </h2>
              <p className="mt-1.5 text-[11px] leading-snug text-neutral-600 sm:text-xs">
                {item.specs}
              </p>

              <div className="mt-auto pt-3">
                <div className="border-t border-neutral-100 pt-2.5">
                  <div className="text-sm font-black text-[#C90012] sm:text-base">
                    {item.priceRange}
                  </div>
                  <div className="text-[10px] font-medium text-neutral-500">
                    Reference Range &bull; {item.availability}
                  </div>
                </div>

                <div className="mt-2.5 flex flex-col gap-1.5 sm:flex-row">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#16A34A] px-2.5 py-2 text-[11px] font-extrabold text-white hover:bg-[#15803D] sm:text-xs"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Enquire</span>
                  </a>
                  <a
                    href="tel:+919616931943"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-neutral-300 px-2.5 py-2 text-[11px] font-bold text-[#171717] hover:border-[#C90012]"
                  >
                    <Phone className="h-3 w-3 text-[#C90012]" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
