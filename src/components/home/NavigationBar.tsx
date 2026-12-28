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
import Link from "next/link";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
  categoryKey: string;
  hasGiftIcon?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Mobiles", href: "/mobiles", categoryKey: "mobiles" },
  { label: "Laptops", href: "/laptops-tablets", categoryKey: "laptops" },
  { label: "Tablets", href: "/laptops-tablets?type=tablet", categoryKey: "tablets" },
  { label: "Accessories", href: "/accessories", categoryKey: "accessories" },
  { label: "Audio", href: "/accessories?cat=audio", categoryKey: "audio" },
  { label: "Smartwatch", href: "/accessories?cat=smartwatch", categoryKey: "smartwatch" },
  { label: "Repairing", href: "/repairing", categoryKey: "repairing" },
  { label: "Offers", href: "/offers", categoryKey: "offers", hasGiftIcon: true },
];

const DROPDOWN_CATEGORIES = [
  { name: "Smartphones (iPhone & Android)", icon: Smartphone, href: "/mobiles?category=smartphone" },
  { name: "Keypad Phones (Nokia, itel, Lava, Jio)", icon: Smartphone, href: "/mobiles?category=keypad" },
  { name: "Laptops", icon: Laptop, href: "/laptops-tablets" },
  { name: "Tablets", icon: Tablet, href: "/laptops-tablets?type=tablet" },
  { name: "Chargers, Cables & Covers", icon: Cable, href: "/accessories" },
  { name: "Audio & Speakers", icon: Headphones, href: "/accessories?cat=audio" },
  { name: "Smartwatches", icon: Watch, href: "/accessories?cat=smartwatch" },
  { name: "Mobile Repairing & Display", icon: Wrench, href: "/repairing" },
];

export function NavigationBar() {
  const [activeKey, setActiveKey] = useState<string>("");
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  return (
    <nav
      aria-label="Primary store navigation"
      className="sticky top-0 z-40 hidden w-full bg-[#C90012] text-white shadow-[0_3px_10px_rgba(0,0,0,0.14)] lg:block"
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
                    <Link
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
                    </Link>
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
                  <Link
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
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Yellow "Visit Our Store" CTA Pill matching Master Reference */}
        <Link
          href="/#store-location"
          onClick={() => setActiveKey("visit")}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFD500] px-4 py-1.5 text-[13px] font-bold text-[#171717] shadow-sm transition-all hover:bg-[#ffdf33] hover:shadow whitespace-nowrap"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 fill-[#171717] text-[#FFD500]" strokeWidth={2.2} />
          <span>Visit Our Store</span>
        </Link>
      </div>
    </nav>
  );
}
