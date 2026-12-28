"use client";

import {
  ArrowRight,
  Award,
  Cable,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Headset,
  IndianRupee,
  ShieldCheck,
  Smartphone,
  Speaker,
  Tag,
  Watch,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TouchEvent, useCallback, useEffect, useRef, useState } from "react";
import { HeroSlide } from "./HeroSlide";

const SLIDE_META = [
  { id: "slide-vinayak-store", label: "Vinayak Mobile Store" },
  { id: "slide-trusted-store", label: "Your Trusted Mobile Store" },
  { id: "slide-mobile-accessories", label: "Mobile Accessories" },
];

const ACCESSORY_CARDS = [
  { title: "Headphones & Earphones", icon: Headphones },
  { title: "Chargers & Cables", icon: Cable },
  { title: "Mobile Covers", icon: Smartphone },
  { title: "Screen Protectors", icon: ShieldCheck },
  { title: "Smart Watches", icon: Watch },
  { title: "Bluetooth Speakers", icon: Speaker },
  { title: "TWS Earbuds", icon: Headset },
  { title: "& More Accessories", icon: Award },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDE_META.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDE_META.length) % SLIDE_META.length);
  }, []);

  function handleTouchStart(e: TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  }

  function handleTouchEnd(e: TouchEvent) {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setIsPaused(false);
    if (startX === null || endX === null) return;
    const diff = startX - endX;
    if (Math.abs(diff) >= 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
  }

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 5500);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  return (
    <section
      id="hero-carousel"
      aria-label="Vinayak Mobile Main Hero Carousel"
      className="relative w-full bg-[#171717]"
    >
      {/* Desktop Carousel (1024px+): Aspect-calibrated clamp height so storefront bottom, counters & podiums stay unclipped */}
      <div
        className="relative mx-auto hidden h-[clamp(560px,38.5vw,690px)] w-full max-w-[1920px] overflow-hidden lg:block"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slides Track — All 3 slides share exact 100% width and height */}
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {/* =========================================================
              SLIDE 1: VINAYAK MOBILE STORE (Flowing S-Curved Division)
              ========================================================= */}
          <HeroSlide id="slide-1" ariaLabel="Slide 1 of 3: Vinayak Mobile Store">
            <div className="relative h-full w-full overflow-hidden bg-[#870000]">
              {/* Right Section: Full Real Shop Interior Photograph */}
              <div className="absolute inset-y-0 right-0 left-[33%] overflow-hidden bg-neutral-100">
                <Image
                  src="/images/shop/shop-interior-main.jpg"
                  alt="Vinayak Mobile store interior showing smartphone brand boards, shelves, and glass counters"
                  fill
                  priority
                  sizes="67vw"
                  className="object-cover object-[center_36%]"
                />
              </div>

              {/* Flowing S-Shaped Curved Boundary + Golden Border (Calibrated to Reference 2) */}
              <svg
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="vmRedGrad" cx="20%" cy="46%" r="64%">
                    <stop offset="0%" stopColor="#EB001B" />
                    <stop offset="58%" stopColor="#C90012" />
                    <stop offset="100%" stopColor="#870000" />
                  </radialGradient>
                  <linearGradient id="vmGoldStroke" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFE033" />
                    <stop offset="50%" stopColor="#FFD500" />
                    <stop offset="100%" stopColor="#F4B400" />
                  </linearGradient>
                  <linearGradient id="vmBottomGlow" x1="0%" y1="100%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFD500" stopOpacity="0" />
                    <stop offset="45%" stopColor="#FFD500" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#FFD500" stopOpacity="0.85" />
                  </linearGradient>
                  <filter id="vmCurveShadow" x="-10%" y="-10%" width="130%" height="120%">
                    <feDropShadow dx="4" dy="0" stdDeviation="6" floodColor="#000000" floodOpacity="0.32" />
                  </filter>
                </defs>

                {/* Deep Red Left Branding Panel clipped by smooth C1-continuous S-curve */}
                <path
                  d="M 0,0 L 366,0 C 332,70 344,140 384,205 C 424,270 412,385 332,500 L 0,500 Z"
                  fill="url(#vmRedGrad)"
                  filter="url(#vmCurveShadow)"
                />

                {/* Subtle warm golden ambient arc along bottom-left matching reference */}
                <path
                  d="M 0,468 Q 185,495 330,472 L 332,500 L 0,500 Z"
                  fill="url(#vmBottomGlow)"
                  opacity="0.45"
                />

                {/* Prominent Yellow Curved Border hugging exact S-curve */}
                <path
                  d="M 366,0 C 332,70 344,140 384,205 C 424,270 412,385 332,500"
                  fill="none"
                  stroke="url(#vmGoldStroke)"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              </svg>

              {/* Left Section Foreground Content */}
              <div className="relative z-20 flex h-full w-[38%] min-w-[430px] flex-col items-center justify-center px-8 text-center text-white">
                {/* Mobile-themed logo + Vinayak Mobile Hindi Branding */}
                <div className="relative flex flex-col items-center px-6 pt-2 pb-1">
                  <svg
                    viewBox="0 0 220 50"
                    fill="none"
                    className="pointer-events-none -mb-3.5 h-[36px] w-[190px] xl:h-[42px] xl:w-[220px]"
                    aria-hidden="true"
                  >
                    <path
                      d="M28,46 V14 C28,7.37 33.37,2 40,2 H180 C186.63,2 192,7.37 192,14 V46"
                      stroke="#FFFFFF"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="92"
                      y1="14"
                      x2="128"
                      y2="14"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>

                  <svg
                    viewBox="0 0 46 130"
                    fill="none"
                    className="pointer-events-none absolute -left-1 top-5 h-[102px] w-[36px] xl:h-[118px]"
                    aria-hidden="true"
                  >
                    <path
                      d="M42,6 C10,28 8,96 36,124"
                      stroke="#FFFFFF"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>

                  <h1 className="flex flex-col items-center font-extrabold tracking-tight drop-shadow-[0_3px_12px_rgba(0,0,0,0.38)]">
                    <span className="text-[48px] leading-[1.02] text-white xl:text-[56px] 2xl:text-[64px]">
                      विनायक
                    </span>
                    <span className="mt-0.5 text-[48px] leading-[1.02] text-[#FFD500] xl:text-[56px] 2xl:text-[64px]">
                      मोबाइल
                    </span>
                  </h1>
                </div>

                {/* Categories */}
                <p className="mt-2.5 border-b border-[#FFD500]/45 pb-2.5 text-[14.5px] font-medium tracking-wide text-white/95 xl:text-[16px]">
                  Mobiles <span className="mx-1.5 text-white/50">|</span> Accessories{" "}
                  <span className="mx-1.5 text-white/50">|</span> Laptops{" "}
                  <span className="mx-1.5 text-white/50">|</span> Repairing
                </p>

                {/* 3 Service Highlights */}
                <div className="mt-4 grid w-full max-w-[400px] grid-cols-3 divide-x divide-white/25">
                  <div className="flex flex-col items-center px-2">
                    <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFD500]/80 text-[#FFD500]">
                      <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
                    </div>
                    <span className="text-[12px] font-medium leading-tight text-white xl:text-[13px]">
                      Genuine
                      <br />
                      Products Only
                    </span>
                  </div>

                  <div className="flex flex-col items-center px-2">
                    <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFD500]/80 text-[#FFD500]">
                      <IndianRupee className="h-4 w-4" strokeWidth={2.2} />
                    </div>
                    <span className="text-[12px] font-medium leading-tight text-white xl:text-[13px]">
                      Best Prices
                      <br />
                      &amp; Offers
                    </span>
                  </div>

                  <div className="flex flex-col items-center px-2">
                    <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFD500]/80 text-[#FFD500]">
                      <Headset className="h-4 w-4" strokeWidth={2.2} />
                    </div>
                    <span className="text-[12px] font-medium leading-tight text-white xl:text-[13px]">
                      After-Sales
                      <br />
                      Support
                    </span>
                  </div>
                </div>

                {/* Yellow Shop Now CTA */}
                <a
                  href="#shop-by-brand"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FFD500] px-9 py-2.5 text-[15.5px] font-extrabold text-[#171717] shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-all hover:bg-[#ffe142] hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
                </a>
              </div>
            </div>
          </HeroSlide>

          {/* =========================================================
              SLIDE 2: YOUR TRUSTED MOBILE STORE (Store Exterior + 5-Phone Podium)
              ========================================================= */}
          <HeroSlide id="slide-2" ariaLabel="Slide 2 of 3: Your Trusted Mobile Store">
            <div className="relative h-full w-full overflow-hidden bg-[#0F244A]">
              {/* Right Section: Complete Vinayak Mobile Store Exterior */}
              <div className="absolute inset-y-0 right-0 left-[35%] overflow-hidden bg-[#0F244A]">
                <Image
                  src="/images/banners/slide2-store-exterior-v4.webp"
                  alt="Vinayak Mobile Store Exterior featuring Realme, Motorola, OPPO, OnePlus, Samsung, Vivo, Bajaj Finserv EMI and glass showroom entrance"
                  fill
                  sizes="65vw"
                  className="object-cover object-[center_42%]"
                />
              </div>

              {/* Matching Flowing S-Shaped Red Branding Panel + Golden Border */}
              <svg
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="vmS2RedGrad" cx="22%" cy="46%" r="64%">
                    <stop offset="0%" stopColor="#EB001B" />
                    <stop offset="58%" stopColor="#C90012" />
                    <stop offset="100%" stopColor="#870000" />
                  </radialGradient>
                  <linearGradient id="vmS2GoldStroke" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFE033" />
                    <stop offset="50%" stopColor="#FFD500" />
                    <stop offset="100%" stopColor="#F4B400" />
                  </linearGradient>
                  <linearGradient id="vmS2BottomGlow" x1="0%" y1="100%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFD500" stopOpacity="0" />
                    <stop offset="45%" stopColor="#FFD500" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#FFD500" stopOpacity="0.85" />
                  </linearGradient>
                  <filter id="vmS2CurveShadow" x="-10%" y="-10%" width="130%" height="120%">
                    <feDropShadow dx="4" dy="0" stdDeviation="6" floodColor="#000000" floodOpacity="0.35" />
                  </filter>
                </defs>

                <path
                  d="M 0,0 L 358,0 C 355,70 362,135 406,205 C 440,275 434,395 376,500 L 0,500 Z"
                  fill="url(#vmS2RedGrad)"
                  filter="url(#vmS2CurveShadow)"
                />
                <path
                  d="M 0,468 Q 200,495 364,472 L 376,500 L 0,500 Z"
                  fill="url(#vmS2BottomGlow)"
                  opacity="0.45"
                />
                <path
                  d="M 358,0 C 355,70 362,135 406,205 C 440,275 434,395 376,500"
                  fill="none"
                  stroke="url(#vmS2GoldStroke)"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              </svg>

              {/* Left Red Panel Foreground Content matching Approved Slide 2 Reference */}
              <div className="relative z-20 flex h-full w-[39%] min-w-[430px] flex-col items-center justify-between pt-5 pr-10 pb-2 pl-7 text-center text-white">
                {/* Top: Vinayak Mobile Hindi + English Lockup */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-7 items-center justify-center rounded border-2 border-white/90 text-[#FFD500]">
                      <Smartphone className="h-5 w-5" strokeWidth={2.2} />
                    </div>
                    <div className="flex flex-col leading-none text-left">
                      <span className="text-[28px] font-extrabold text-white xl:text-[32px] 2xl:text-[36px]">
                        विनायक
                      </span>
                      <span className="text-[26px] font-extrabold text-[#FFD500] xl:text-[30px] 2xl:text-[34px]">
                        मोबाइल
                      </span>
                    </div>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-[11.5px] font-semibold tracking-wider text-white/90 xl:text-[12.5px]">
                    <span className="h-px w-7 bg-white/50" />
                    <span>Vinayak Mobile</span>
                    <span className="h-px w-7 bg-white/50" />
                  </div>
                </div>

                {/* Headline: Your Trusted Mobile Store */}
                <div className="flex flex-col items-center">
                  <h2 className="-rotate-2 text-[30px] font-black italic leading-[1.02] tracking-tight text-white drop-shadow-sm xl:text-[34px] 2xl:text-[38px]">
                    Your Trusted
                    <span className="block text-[#FFD500]">Mobile Store</span>
                  </h2>
                  <div className="mt-1.5 h-1 w-44 -rotate-2 rounded-full bg-gradient-to-r from-[#FFD500]/20 via-[#FFD500] to-[#FFD500]/20" />
                </div>

                {/* 3 Service Highlights matching Reference */}
                <div className="grid w-full max-w-[360px] grid-cols-3 gap-2">
                  <div className="flex flex-col items-center">
                    <span className="mb-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFD500]/85 bg-[#870000]/75 text-[#FFD500]">
                      <Award className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="text-[11px] font-semibold leading-tight text-white xl:text-[12px]">
                      Latest
                      <br />
                      Smartphones
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="mb-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFD500]/85 bg-[#870000]/75 text-[#FFD500]">
                      <Tag className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="text-[11px] font-semibold leading-tight text-white xl:text-[12px]">
                      Best
                      <br />
                      Offers
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="mb-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFD500]/85 bg-[#870000]/75 text-[#FFD500]">
                      <Headset className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="text-[11px] font-semibold leading-tight text-white xl:text-[12px]">
                      Expert
                      <br />
                      Support
                    </span>
                  </div>
                </div>

                {/* Bottom-Left 5 Smartphones on Golden Glow Podium (Transparent Cutout -> /mobiles) */}
                <Link
                  href="/mobiles"
                  aria-label="Browse all smartphones on Vinayak Mobile"
                  className="group relative block h-[185px] w-full max-w-[375px] xl:h-[205px] xl:max-w-[405px] 2xl:h-[235px] 2xl:max-w-[435px]"
                >
                  <Image
                    src="/images/banners/slide2-phones-podium-v3.png"
                    alt="Apple, Samsung, OPPO, Vivo and Realme latest smartphones on golden podium"
                    fill
                    sizes="360px"
                    className="object-contain object-bottom drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>
            </div>
          </HeroSlide>

          {/* =========================================================
              SLIDE 3: MOBILE ACCESSORIES (Vinayak Red/Gold Curved Showcase)
              ========================================================= */}
          <HeroSlide id="slide-3" ariaLabel="Slide 3 of 3: Mobile Accessories">
            <div className="relative h-full w-full overflow-hidden bg-[#1D273B]">
              {/* Right Section: Full-Bleed Studio Shelves & Accessories Showcase */}
              <div className="absolute inset-y-0 right-0 left-[34.5%] overflow-hidden bg-[#1D273B]">
                <Image
                  src="/images/banners/slide3-accessories-v5.webp"
                  alt="Vinayak Mobile accessories including JBL headphones, wired earphones, TWS earbuds, smartwatch, 65W charger, cable, mobile cover, tempered glass, and Bluetooth speaker"
                  fill
                  sizes="65.5vw"
                  className="object-cover object-[center_26%]"
                />
              </div>

              {/* Matching Flowing S-Shaped Red Panel + Golden Border */}
              <svg
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="vmAccRedGrad" cx="20%" cy="46%" r="64%">
                    <stop offset="0%" stopColor="#EB001B" />
                    <stop offset="58%" stopColor="#C90012" />
                    <stop offset="100%" stopColor="#870000" />
                  </radialGradient>
                  <linearGradient id="vmAccGoldStroke" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFE033" />
                    <stop offset="50%" stopColor="#FFD500" />
                    <stop offset="100%" stopColor="#F4B400" />
                  </linearGradient>
                  <linearGradient id="vmAccBottomGlow" x1="0%" y1="100%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFD500" stopOpacity="0" />
                    <stop offset="45%" stopColor="#FFD500" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#FFD500" stopOpacity="0.85" />
                  </linearGradient>
                  <filter id="vmAccCurveShadow" x="-10%" y="-10%" width="130%" height="120%">
                    <feDropShadow dx="4" dy="0" stdDeviation="6" floodColor="#000000" floodOpacity="0.35" />
                  </filter>
                </defs>

                <path
                  d="M 0,0 L 372,0 C 348,75 358,145 392,210 C 426,275 418,390 358,500 L 0,500 Z"
                  fill="url(#vmAccRedGrad)"
                  filter="url(#vmAccCurveShadow)"
                />
                <path
                  d="M 0,468 Q 195,495 346,472 L 358,500 L 0,500 Z"
                  fill="url(#vmAccBottomGlow)"
                  opacity="0.45"
                />
                <path
                  d="M 372,0 C 348,75 358,145 392,210 C 426,275 418,390 358,500"
                  fill="none"
                  stroke="url(#vmAccGoldStroke)"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              </svg>

              {/* Left Red Panel Foreground Content matching Approved Slide 3 Reference */}
              <div className="relative z-20 flex h-full w-[38%] min-w-[430px] flex-col items-center justify-center pr-10 pl-7 text-center text-white">
                {/* Vinayak Mobile Hindi + English Lockup */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-6 items-center justify-center rounded border-2 border-white/90 text-[#FFD500]">
                      <Smartphone className="h-4 w-4" strokeWidth={2.2} />
                    </div>
                    <div className="flex flex-col leading-none text-left">
                      <span className="text-[20px] font-extrabold text-white xl:text-[22px]">
                        विनायक
                      </span>
                      <span className="text-[19px] font-extrabold text-[#FFD500] xl:text-[21px]">
                        मोबाइल
                      </span>
                    </div>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[10.5px] font-semibold tracking-wider text-white/90">
                    <span className="h-px w-6 bg-white/50" />
                    <span>Vinayak Mobile</span>
                    <span className="h-px w-6 bg-white/50" />
                  </div>
                </div>

                {/* Tilted Mobile Accessories Heading + Yellow Ribbon */}
                <div className="mt-2 flex flex-col items-center">
                  <h2 className="-rotate-2 text-[32px] font-black italic leading-[0.98] tracking-tight text-white drop-shadow-sm xl:text-[36px] 2xl:text-[40px]">
                    Mobile
                    <span className="block text-[#FFD500]">Accessories</span>
                  </h2>
                  <div className="mt-1.5 -rotate-2 rounded-md bg-[#FFD500] px-4 py-1 text-[13.5px] font-extrabold text-[#171717] shadow-sm xl:text-[15px]">
                    &amp; Essential Gadgets
                  </div>
                </div>

                {/* 4x2 Circular Category Icons Grid */}
                <div className="mt-3.5 grid w-full max-w-[390px] grid-cols-4 gap-x-2 gap-y-2.5">
                  {ACCESSORY_CARDS.map((card) => {
                    const Icon = card.icon;
                    return (
                      <a
                        key={card.title}
                        href="#product-categories"
                        className="group flex flex-col items-center text-center transition-transform hover:-translate-y-0.5"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFD500]/90 bg-[#870000]/75 text-[#FFD500] shadow-xs transition-colors group-hover:bg-[#FFD500] group-hover:text-[#171717]">
                          <Icon className="h-4 w-4" strokeWidth={2.2} />
                        </span>
                        <span className="mt-1 text-[9.5px] font-semibold leading-[1.15] text-white/95 xl:text-[10.5px]">
                          {card.title}
                        </span>
                      </a>
                    );
                  })}
                </div>

                {/* Yellow Explore Accessories CTA */}
                <a
                  href="#product-categories"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FFD500] px-7 py-2 text-[14px] font-extrabold text-[#171717] shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-all hover:bg-[#ffe142] hover:scale-[1.02]"
                >
                  <span>Explore Accessories</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
                </a>
              </div>
            </div>
          </HeroSlide>
        </div>

        {/* Previous / Next Navigation Buttons */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous hero slide"
          className="absolute left-3.5 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white shadow-md backdrop-blur-sm transition-all hover:bg-[#C90012] cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next hero slide"
          className="absolute right-3.5 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white shadow-md backdrop-blur-sm transition-all hover:bg-[#C90012] cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
        </button>

        {/* Three Slide Indicators */}
        <div
          role="tablist"
          aria-label="Hero slide selection"
          className="absolute bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/40 px-3.5 py-1.5 backdrop-blur-sm"
        >
          {SLIDE_META.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}: ${slide.label}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-8 bg-[#FFD500]"
                    : "w-2.5 bg-white/70 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* =================================================================
          MOBILE & TABLET HERO CAROUSEL (< 1024px): Touch Swipe + Curved S-Split
          ================================================================= */}
      <div
        className="relative w-full overflow-hidden bg-[#870000] lg:hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {/* MOBILE SLIDE 1: VINAYAK MOBILE STORE */}
          <div className="relative h-[230px] w-full shrink-0 overflow-hidden bg-[#870000] sm:h-[290px] md:h-[360px]">
            <div className="absolute inset-y-0 right-0 left-[38%] overflow-hidden bg-neutral-100">
              <Image
                src="/images/shop/shop-interior-main.jpg"
                alt="Vinayak Mobile store interior"
                fill
                priority
                sizes="(max-width: 1024px) 62vw"
                className="object-cover object-[center_22%]"
              />
            </div>

            <MobileRedCurveSvg idSuffix="m1" />

            <div className="relative z-20 flex h-full w-[47%] flex-col items-center justify-center px-2.5 text-center text-white sm:w-[44%] sm:px-5">
              <div className="text-[20px] font-black leading-[1.02] tracking-tight sm:text-[28px] md:text-[36px]">
                <span className="block text-white">विनायक</span>
                <span className="block text-[#FFD000]">मोबाइल</span>
              </div>
              <p className="mt-0.5 text-[7.5px] font-semibold tracking-wider text-white/90 sm:text-[10px]">
                Vinayak Mobile
              </p>
              <p className="mt-1 border-b border-[#FFD000]/45 pb-1 text-[7.5px] font-medium text-white/95 sm:text-[10px] md:text-[12px]">
                Mobiles | Accessories | Laptops | Repairing
              </p>

              <div className="mt-1.5 grid w-full max-w-[230px] grid-cols-3 gap-1 sm:mt-2.5 sm:max-w-[290px]">
                <div className="flex flex-col items-center">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#FFD000] sm:h-4.5 sm:w-4.5" />
                  <span className="mt-0.5 text-[7px] leading-tight sm:text-[9px]">
                    Genuine Products
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <IndianRupee className="h-3.5 w-3.5 text-[#FFD000] sm:h-4.5 sm:w-4.5" />
                  <span className="mt-0.5 text-[7px] leading-tight sm:text-[9px]">
                    Best Offers
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <Headset className="h-3.5 w-3.5 text-[#FFD000] sm:h-4.5 sm:w-4.5" />
                  <span className="mt-0.5 text-[7px] leading-tight sm:text-[9px]">
                    Support
                  </span>
                </div>
              </div>

              <Link
                href="/mobiles"
                className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FFD000] px-3.5 py-1 text-[10px] font-extrabold text-[#171717] shadow-md sm:mt-3 sm:px-5 sm:py-1.5 sm:text-xs"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-3 w-3" strokeWidth={2.6} />
              </Link>
            </div>
          </div>

          {/* MOBILE SLIDE 2: YOUR TRUSTED MOBILE STORE */}
          <div className="relative h-[230px] w-full shrink-0 overflow-hidden bg-[#0F244A] sm:h-[290px] md:h-[360px]">
            <div className="absolute inset-y-0 right-0 left-[38%] overflow-hidden bg-[#0F244A]">
              <Image
                src="/images/banners/slide2-store-exterior-v2.jpg"
                alt="Vinayak Mobile exterior showroom"
                fill
                sizes="(max-width: 1024px) 62vw"
                className="object-cover object-center"
              />
            </div>

            <MobileRedCurveSvg idSuffix="m2" />

            <div className="relative z-20 flex h-full w-[47%] flex-col items-center justify-between px-2.5 pt-2.5 pb-1 text-center text-white sm:w-[44%] sm:px-5 sm:pt-4">
              <div>
                <div className="text-[14px] font-extrabold leading-none text-white sm:text-[18px]">
                  विनायक <span className="text-[#FFD000]">मोबाइल</span>
                </div>
                <h3 className="mt-1 -rotate-2 text-[14px] font-black italic leading-tight sm:text-[20px] md:text-[26px]">
                  Your Trusted
                  <span className="block text-[#FFD000]">Mobile Store</span>
                </h3>
              </div>

              <div className="grid w-full max-w-[230px] grid-cols-3 gap-1 text-[7px] font-semibold sm:max-w-[290px] sm:text-[9px]">
                <div className="flex flex-col items-center">
                  <Award className="h-3.5 w-3.5 text-[#FFD000] sm:h-4.5 sm:w-4.5" />
                  <span>Smartphones</span>
                </div>
                <div className="flex flex-col items-center">
                  <Tag className="h-3.5 w-3.5 text-[#FFD000] sm:h-4.5 sm:w-4.5" />
                  <span>Best Offers</span>
                </div>
                <div className="flex flex-col items-center">
                  <Headset className="h-3.5 w-3.5 text-[#FFD000] sm:h-4.5 sm:w-4.5" />
                  <span>Support</span>
                </div>
              </div>

              <Link
                href="/mobiles"
                aria-label="Shop Smartphones"
                className="relative block h-[72px] w-full max-w-[140px] sm:h-[100px] sm:max-w-[200px] md:h-[130px] md:max-w-[240px]"
              >
                <Image
                  src="/images/banners/slide2-phones-podium-v3.png"
                  alt="Latest smartphones showcase"
                  fill
                  sizes="240px"
                  className="object-contain object-bottom"
                />
              </Link>
            </div>
          </div>

          {/* MOBILE SLIDE 3: MOBILE ACCESSORIES */}
          <div className="relative h-[230px] w-full shrink-0 overflow-hidden bg-[#1D273B] sm:h-[290px] md:h-[360px]">
            <div className="absolute inset-y-0 right-0 left-[38%] overflow-hidden bg-[#1D273B]">
              <Image
                src="/images/banners/slide3-accessories-v2.jpg"
                alt="Mobile accessories and essential gadgets"
                fill
                sizes="(max-width: 1024px) 62vw"
                className="object-cover object-center"
              />
            </div>

            <MobileRedCurveSvg idSuffix="m3" />

            <div className="relative z-20 flex h-full w-[47%] flex-col items-center justify-center px-2.5 text-center text-white sm:w-[44%] sm:px-5">
              <div className="text-[13px] font-extrabold leading-none text-white sm:text-[17px]">
                विनायक <span className="text-[#FFD000]">मोबाइल</span>
              </div>
              <h3 className="mt-1 -rotate-2 text-[15px] font-black italic leading-[1.02] sm:text-[22px] md:text-[28px]">
                Mobile
                <span className="block text-[#FFD000]">Accessories</span>
              </h3>
              <span className="mt-1 -rotate-2 rounded bg-[#FFD000] px-2 py-0.5 text-[7.5px] font-extrabold text-[#171717] sm:text-[10px]">
                &amp; Essential Gadgets
              </span>

              <div className="mt-1.5 grid w-full max-w-[200px] grid-cols-4 gap-1 sm:mt-2.5 sm:max-w-[260px]">
                {ACCESSORY_CARDS.slice(0, 4).map((card) => {
                  const Icon = card.icon;
                  return (
                    <span
                      key={card.title}
                      className="flex flex-col items-center text-[6.5px] leading-tight sm:text-[8.5px]"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#FFD000] text-[#FFD000] sm:h-7 sm:w-7">
                        <Icon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                      </span>
                    </span>
                  );
                })}
              </div>

              <Link
                href="/accessories"
                className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FFD000] px-3 py-1 text-[9.5px] font-extrabold text-[#171717] shadow-md sm:mt-3 sm:px-5 sm:py-1.5 sm:text-xs"
              >
                <span>Explore</span>
                <ArrowRight className="h-3 w-3" strokeWidth={2.6} />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Prev / Next Buttons placed cleanly along bottom corners so hero text stays 100% clear */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute bottom-2.5 left-2.5 z-30 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-md sm:top-1/2 sm:bottom-auto sm:left-2 sm:h-8 sm:w-8 sm:-translate-y-1/2"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-2.5 bottom-2.5 z-30 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-md sm:top-1/2 sm:right-2 sm:bottom-auto sm:h-8 sm:w-8 sm:-translate-y-1/2"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        {/* Mobile Indicator Dots matching Mobile Reference (White pill + Red active dot) */}
        <div className="absolute bottom-2.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 shadow-md">
          {SLIDE_META.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`mob-${slide.id}`}
                type="button"
                aria-label={`Mobile Slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  isActive ? "w-5 bg-[#C90012]" : "w-2 bg-neutral-300"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MobileRedCurveSvg({ idSuffix }: { idSuffix: string }) {
  return (
    <svg
      viewBox="0 0 1000 500"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`vmRed-${idSuffix}`} cx="20%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#EB001B" />
          <stop offset="58%" stopColor="#C90012" />
          <stop offset="100%" stopColor="#870000" />
        </radialGradient>
        <linearGradient id={`vmGold-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE033" />
          <stop offset="50%" stopColor="#FFD500" />
          <stop offset="100%" stopColor="#F4B400" />
        </linearGradient>
      </defs>
      <path
        d="M 0,0 L 455,0 C 420,75 435,145 475,210 C 510,275 495,388 380,500 L 0,500 Z"
        fill={`url(#vmRed-${idSuffix})`}
      />
      <path
        d="M 455,0 C 420,75 435,145 475,210 C 510,275 495,388 380,500"
        fill="none"
        stroke={`url(#vmGold-${idSuffix})`}
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}
