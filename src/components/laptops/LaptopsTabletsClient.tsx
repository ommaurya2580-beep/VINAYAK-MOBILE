"use client";

import { Cpu, Laptop, MessageCircle, Monitor, Phone, Search, Tablet } from "lucide-react";
import { useMemo, useState } from "react";

interface LaptopTabletItem {
  id: string;
  type: "laptop" | "tablet";
  brand: string;
  name: string;
  specs: string;
  processor: string;
  display: string;
  priceRef: string;
  useCase: string;
}

const ITEMS: LaptopTabletItem[] = [
  {
    id: "lt-1",
    type: "laptop",
    brand: "HP",
    name: "HP 15s (12th/13th Gen Intel Core i3 / i5)",
    specs: "8GB / 16GB RAM • 512GB NVMe SSD • Windows 11 + MS Office",
    processor: "Intel Core i3 / i5",
    display: "15.6-inch FHD Anti-Glare",
    priceRef: "₹36,990 – ₹54,990",
    useCase: "Student & Office",
  },
  {
    id: "lt-2",
    type: "laptop",
    brand: "Lenovo",
    name: "Lenovo IdeaPad Slim 3",
    specs: "8GB / 16GB RAM • 512GB SSD • Rapid Charge",
    processor: "Intel Core i3 / Ryzen 5",
    display: "15.6-inch FHD IPS",
    priceRef: "₹34,990 – ₹49,990",
    useCase: "College & Daily Work",
  },
  {
    id: "lt-3",
    type: "laptop",
    brand: "ASUS",
    name: "ASUS VivoBook 15 / Go 15 OLED",
    specs: "16GB RAM • 512GB SSD • Fingerprint Sensor",
    processor: "Intel Core i5 / Ryzen 5",
    display: "15.6-inch FHD / OLED",
    priceRef: "₹38,990 – ₹58,990",
    useCase: "Work & Multimedia",
  },
  {
    id: "lt-4",
    type: "laptop",
    brand: "Dell",
    name: "Dell Inspiron 15 / Vostro 3520",
    specs: "8GB / 16GB RAM • 512GB SSD • Windows 11",
    processor: "Intel Core i3 / i5 12th/13th Gen",
    display: "15.6-inch 120Hz WVA FHD",
    priceRef: "₹37,990 – ₹56,990",
    useCase: "Business & Accounting",
  },
  {
    id: "lt-5",
    type: "laptop",
    brand: "Apple",
    name: "Apple MacBook Air M2 / M3 (13-inch)",
    specs: "8GB / 16GB Unified Memory • 256GB / 512GB SSD",
    processor: "Apple M2 / M3 Silicon",
    display: "13.6-inch Liquid Retina",
    priceRef: "₹79,900 – ₹1,14,900",
    useCase: "Creators & Professionals",
  },
  {
    id: "lt-6",
    type: "tablet",
    brand: "Apple",
    name: "Apple iPad (10th Gen) Wi-Fi / 5G",
    specs: "64GB / 256GB • USB-C • Landscape Front Camera",
    processor: "Apple A14 Bionic",
    display: "10.9-inch Liquid Retina",
    priceRef: "₹34,900 – ₹49,900",
    useCase: "Study & Entertainment",
  },
  {
    id: "lt-7",
    type: "tablet",
    brand: "Samsung",
    name: "Samsung Galaxy Tab A9+ 5G",
    specs: "8GB RAM • 128GB Storage • Quad Speakers (Dolby Atmos)",
    processor: "Snapdragon 695 5G",
    display: "11.0-inch WUXGA 90Hz",
    priceRef: "₹20,999 – ₹24,999",
    useCase: "Online Classes & OTT",
  },
  {
    id: "lt-8",
    type: "tablet",
    brand: "Xiaomi",
    name: "Redmi Pad SE / Xiaomi Pad 6",
    specs: "6GB / 8GB RAM • 128GB / 256GB • 8000–8840 mAh",
    processor: "Snapdragon 680 / 870",
    display: "11.0-inch FHD+ / 2.8K 144Hz",
    priceRef: "₹12,999 – ₹26,999",
    useCase: "Notes & Productivity",
  },
  {
    id: "lt-9",
    type: "tablet",
    brand: "OnePlus",
    name: "OnePlus Pad Go",
    specs: "8GB RAM • 128GB / 256GB • LTE / Wi-Fi • 8000 mAh",
    processor: "MediaTek Helio G99",
    display: "11.35-inch 2.4K ReadFit",
    priceRef: "₹19,999 – ₹23,999",
    useCase: "Reading & Entertainment",
  },
];

export function LaptopsTabletsClient({ initialType = "all" }: { initialType?: string }) {
  const [typeFilter, setTypeFilter] = useState<"all" | "laptop" | "tablet">(
    initialType === "laptop" || initialType === "tablet" ? initialType : "all"
  );
  const [searchQ, setSearchQ] = useState("");

  const filtered = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    return ITEMS.filter((item) => {
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.processor.toLowerCase().includes(q) ||
          item.specs.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [typeFilter, searchQ]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3 py-6 sm:px-6 lg:px-8">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { key: "all", label: "All Laptops & Tablets" },
              { key: "laptop", label: "Laptops Only" },
              { key: "tablet", label: "Tablets & iPads" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setTypeFilter(tab.key)}
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                typeFilter === tab.key
                  ? "bg-[#C90012] text-white"
                  : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-[#C90012]/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search HP, Dell, Lenovo, iPad, Tab..."
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2 pl-9 pr-3 text-xs font-medium text-[#171717] outline-none focus:border-[#C90012]"
          />
        </div>
      </div>

      {/* Responsive Product Grid */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
        {filtered.map((item) => {
          const Icon = item.type === "laptop" ? Laptop : Tablet;
          const waUrl = `https://wa.me/919616931943?text=${encodeURIComponent(
            `Hello Vinayak Mobile,\n\nI want to enquire about:\n${item.type.toUpperCase()}: ${item.name}\n\nPlease share latest store price, variants, and EMI options.`
          )}`;

          return (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs transition-all hover:border-[#C90012]/40 hover:shadow-md sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-[#C90012]">
                  <Icon className="h-3.5 w-3.5" />
                  {item.brand} {item.type}
                </span>
                <span className="rounded-md bg-[#FFD000]/40 px-2 py-0.5 text-[10.5px] font-bold text-[#171717]">
                  {item.useCase}
                </span>
              </div>

              <h2 className="mt-3 text-base font-extrabold text-[#171717] sm:text-lg">
                {item.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-neutral-600">{item.specs}</p>

              <div className="mt-3 space-y-1.5 text-xs text-neutral-700">
                <div className="flex items-center gap-2">
                  <Cpu className="h-3.5 w-3.5 shrink-0 text-[#C90012]" />
                  <span>{item.processor}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Monitor className="h-3.5 w-3.5 shrink-0 text-[#C90012]" />
                  <span>{item.display}</span>
                </div>
              </div>

              <div className="mt-auto pt-4">
                <div className="border-t border-neutral-100 pt-3">
                  <div className="text-lg font-black text-[#C90012]">
                    {item.priceRef}
                  </div>
                  <p className="text-[11px] text-neutral-500">
                    Reference MRP Range • Confirm Store &amp; EMI Offer on WhatsApp
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="tel:+919616931943"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-300 px-3 py-2 text-xs font-extrabold text-[#171717] hover:border-[#C90012]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C90012]" />
                    <span>Call Store</span>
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
