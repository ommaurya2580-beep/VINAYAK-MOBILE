"use client";

import {
  ChevronDown,
  Gift,
  Headphones,
  Laptop,
  MapPin,
  Menu,
  Smartphone,
  Tablet,
  Watch,
  Wrench,
  Cable,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
  categoryKey: string;
  hasGiftIcon?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Mobiles", href: "#shop-by-brand", categoryKey: "mobiles" },
  { label: "Laptops", href: "#promotional-slider", categoryKey: "laptops" },
  { label: "Tablets", href: "#promotional-slider", categoryKey: "tablets" },
  { label: "Accessories", href: "#promotional-slider", categoryKey: "accessories" },
  { label: "Audio", href: "#promotional-slider", categoryKey: "audio" },
  { label: "Smartwatch", href: "#promotional-slider", categoryKey: "smartwatch" },
  { label: "Repairing", href: "#hero-section", categoryKey: "repairing" },
  { label: "Offers", href: "#vinayak-offers", categoryKey: "offers", hasGiftIcon: true },
];

const DROPDOWN_CATEGORIES = [
  { name: "Smartphones (iPhone & Android)", icon: Smartphone, href: "#shop-by-brand" },
  { name: "Laptops", icon: Laptop, href: "#promotional-slider" },
  { name: "Tablets", icon: Tablet, href: "#promotional-slider" },
  { name: "Chargers, Cables & Covers", icon: Cable, href: "#promotional-slider" },
  { name: "Audio & Speakers", icon: Headphones, href: "#promotional-slider" },
  { name: "Smartwatches", icon: Watch, href: "#promotional-slider" },
  { name: "Mobile Repairing & Display", icon: Wrench, href: "#hero-section" },
];

export function NavigationBar() {
  const [activeKey, setActiveKey] = useState<string>("");
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  return (
    <nav
      aria-label="Primary store navigation"
      className="sticky top-0 z-40 w-full bg-[#C90012] text-white shadow-[0_3px_10px_rgba(0,0,0,0.14)]"
    >
      <div className="mx-auto flex h-[48px] max-w-[1480px] items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-1 lg:gap-2 xl:gap-4">
          {/* All Categories Dropdown Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              className="flex h-[48px] items-center gap-2 rounded-none px-3 text-[14px] font-semibold tracking-wide text-white transition-colors hover:bg-[#870000] cursor-pointer"
            >
              <Menu className="h-4 w-4 shrink-0" strokeWidth={2.3} />
              <span className="whitespace-nowrap">All Categories</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  categoriesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {categoriesOpen && (
              <div className="absolute left-0 top-[48px] z-50 w-[290px] rounded-b-xl border border-neutral-200 bg-white py-2 text-[#171717] shadow-xl">
                {DROPDOWN_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <a
                      key={cat.name}
                      href={cat.href}
                      onClick={() => {
                        setActiveKey(cat.name);
                        setCategoriesOpen(false);
                      }}
                      className="flex items-center gap-3 px-4 py-2.5 text-[13.5px] font-medium transition-colors hover:bg-red-50 hover:text-[#C90012]"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#C90012]" />
                      <span>{cat.name}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Horizontal Category Links */}
          <ul className="flex items-center gap-0.5 lg:gap-1.5 xl:gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeKey === item.categoryKey;
              return (
                <li key={item.categoryKey}>
                  <a
                    href={item.href}
                    onClick={() => setActiveKey(item.categoryKey)}
                    className={`inline-flex h-[48px] items-center gap-1.5 whitespace-nowrap px-2.5 lg:px-3 text-[13.5px] xl:text-[14px] font-medium transition-colors hover:bg-[#870000]/80 hover:text-[#FFD500] ${
                      isActive ? "bg-[#870000] text-[#FFD500] font-semibold" : "text-white"
                    }`}
                  >
                    {item.hasGiftIcon && (
                      <Gift className="h-4 w-4 shrink-0 text-[#FFD500]" strokeWidth={2.2} />
                    )}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Yellow "Visit Our Store" CTA Pill matching Master Reference */}
        <a
          href="#store-location"
          onClick={() => setActiveKey("visit")}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFD500] px-4 py-1.5 text-[13px] font-bold text-[#171717] shadow-sm transition-all hover:bg-[#ffdf33] hover:shadow whitespace-nowrap"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 fill-[#171717] text-[#FFD500]" strokeWidth={2.2} />
          <span>Visit Our Store</span>
        </a>
      </div>
    </nav>
  );
}
