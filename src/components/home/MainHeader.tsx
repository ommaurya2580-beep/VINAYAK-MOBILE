"use client";

import {
  Cable,
  Gift,
  Grid2X2,
  Headphones,
  Home,
  Laptop,
  MapPin,
  Menu,
  Phone,
  Smartphone,
  Tablet,
  User,
  Watch,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SearchBar } from "./SearchBar";

const MOBILE_DRAWER_LINKS = [
  { label: "Home", href: "/", icon: Home },
  { label: "All Smartphones (145 Models)", href: "/mobiles?category=smartphone", icon: Smartphone },
  { label: "Keypad Phones (25 Models)", href: "/mobiles?category=keypad", icon: Smartphone },
  { label: "Mobile Accessories", href: "/accessories", icon: Cable },
  { label: "Audio & Speakers", href: "/accessories?cat=audio", icon: Headphones },
  { label: "Smartwatches", href: "/accessories?cat=smartwatch", icon: Watch },
  { label: "Laptops & Tablets", href: "/laptops-tablets", icon: Laptop },
  { label: "Mobile Repairing Services", href: "/repairing", icon: Wrench },
  { label: "All Store Categories", href: "/categories", icon: Grid2X2 },
  { label: "Special Offers & EMI", href: "/offers", icon: Gift },
  { label: "Visit Store Location", href: "/#store-location", icon: MapPin },
  { label: "Customer Account", href: "/account", icon: User },
];

export function MainHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 bg-white shadow-xs lg:static lg:shadow-none">
      {/* Desktop Header (1024px+): Preserved 100% identically */}
      <div className="mx-auto hidden h-[78px] max-w-[1480px] items-center justify-between gap-8 px-6 lg:flex">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label="Vinayak Mobile Home"
        >
          <BrandSvgLogo />
          <div className="flex flex-col leading-none">
            <span className="text-[26px] font-extrabold leading-[1.05] tracking-tight text-[#C90012]">
              विनायक मोबाइल
            </span>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-[1.5px] flex-1 bg-neutral-700/70" />
              <span className="text-[13px] font-bold tracking-wide text-[#171717]">
                Vinayak Mobile
              </span>
              <span className="h-[1.5px] flex-1 bg-neutral-700/70" />
            </div>
          </div>
        </Link>

        <div className="flex flex-1 justify-center">
          <SearchBar />
        </div>

        <div className="hidden w-[220px] shrink-0 xl:block" aria-hidden="true" />
      </div>

      {/* Mobile & Tablet Header (< 1024px): Matching Approved Mobile Reference */}
      <div className="px-3 pb-2.5 pt-2 sm:px-5 lg:hidden">
        <div className="flex items-center justify-between gap-2">
          {/* Left: Hamburger Menu */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#171717] transition-colors hover:bg-neutral-100 active:scale-95"
          >
            <Menu className="h-6 w-6" strokeWidth={2.3} />
          </button>

          {/* Center: Vinayak Mobile Hindi + English Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Vinayak Mobile Home"
          >
            <div className="h-9 w-7 shrink-0">
              <BrandSvgLogo />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[19px] font-extrabold leading-[1.05] tracking-tight text-[#C90012] sm:text-[22px]">
                विनायक मोबाइल
              </span>
              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="h-[1px] flex-1 bg-neutral-600/70" />
                <span className="text-[10.5px] font-bold tracking-wide text-[#171717] sm:text-[11.5px]">
                  Vinayak Mobile
                </span>
                <span className="h-[1px] flex-1 bg-neutral-600/70" />
              </div>
            </div>
          </Link>

          {/* Right: WhatsApp + Direct Call circular buttons */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href="https://wa.me/919616931943"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs transition-transform active:scale-95"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5" aria-hidden="true">
                <path d="M12.031 2C6.51 2 2.018 6.492 2.018 12.013c0 1.766.462 3.49 1.339 5.012L2 22l5.098-1.336a9.975 9.975 0 0 0 4.933 1.3h.004c5.52 0 10.013-4.492 10.013-10.013C22.048 6.492 17.552 2 12.031 2Zm5.83 14.23c-.246.693-1.44 1.326-1.995 1.404-.507.072-1.163.103-1.876-.123-.432-.137-.986-.321-1.693-.627-2.977-1.287-4.92-4.294-5.069-4.492-.149-.198-1.21-1.61-1.21-3.071 0-1.461.766-2.18 1.038-2.477.272-.298.594-.372.792-.372.198 0 .396.002.569.01.183.009.428-.07.67.512.248.594.842 2.054.916 2.203.074.149.124.322.025.52-.099.198-.149.322-.297.495-.149.174-.313.388-.446.52-.149.148-.304.31-.13.607.173.297.772 1.273 1.658 2.063 1.14 1.016 2.101 1.331 2.398 1.48.297.149.47.124.644-.074.173-.198.742-.866.94-1.163.198-.298.396-.248.668-.149.273.099 1.732.817 2.03.965.297.149.495.223.569.347.074.124.074.718-.172 1.411Z" />
              </svg>
            </a>
            <a
              href="tel:+919616931943"
              aria-label="Call +91 9616931943"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C90012] text-white shadow-xs transition-transform active:scale-95"
            >
              <Phone className="h-4 w-4" strokeWidth={2.3} />
            </a>
          </div>
        </div>

        {/* Row 2: Full-width Search Bar */}
        <div className="mt-2">
          <SearchBar />
        </div>
      </div>

      {/* Mobile & Tablet Slide-Out Hamburger Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            aria-label="Mobile Navigation Drawer"
            className="relative z-10 flex h-full w-[82%] max-w-[320px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#870000] to-[#C90012] px-4 py-4 text-white">
              <div>
                <div className="text-lg font-extrabold text-[#FFD000]">
                  विनायक मोबाइल
                </div>
                <div className="text-xs font-medium text-white/90">
                  Vinayak Mobile • Since 2018
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white hover:bg-white/25"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-3">
              <ul className="space-y-1">
                {MOBILE_DRAWER_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold text-[#171717] transition-colors hover:bg-red-50 hover:text-[#C90012]"
                      >
                        <Icon className="h-4.5 w-4.5 shrink-0 text-[#C90012]" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-neutral-200 bg-neutral-50 p-4 text-xs">
              <p className="font-bold text-[#171717]">
                Rampur, Jaunpur, UP – 222203
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <a
                  href="tel:+919616931943"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C90012] bg-white py-2 font-bold text-[#C90012]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/919616931943"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] py-2 font-bold text-white"
                >
                  <Tablet className="hidden" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

function BrandSvgLogo() {
  return (
    <div className="relative flex h-[48px] w-[38px] items-center justify-center">
      <svg
        viewBox="0 0 42 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <g transform="rotate(-8 21 27)">
          <rect
            x="6"
            y="3"
            width="30"
            height="48"
            rx="5.5"
            stroke="#C90012"
            strokeWidth="3.2"
            fill="#FFFFFF"
          />
          <line
            x1="15"
            y1="8.5"
            x2="27"
            y2="8.5"
            stroke="#C90012"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M14 23C16.5 18 22.5 15 28 16.5"
            stroke="#C90012"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="21" cy="43.5" r="2" fill="#C90012" />
        </g>
      </svg>
    </div>
  );
}
