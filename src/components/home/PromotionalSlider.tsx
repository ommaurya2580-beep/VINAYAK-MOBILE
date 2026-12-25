"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

interface PromoSlide {
  id: string;
  title: string;
  image: string;
  alt: string;
  bgColor: string;
  actionHref: string;
}

const PROMO_SLIDES: PromoSlide[] = [
  {
    id: "latest-smartphones",
    title: "Latest Smartphones from Top Brands",
    image: "/images/banners/promo-latest-smartphones.jpg",
    alt: "Latest Smartphones from Top Brands — Realme, OPPO, Vivo, Samsung, OnePlus, Motorola with 100% genuine products and Easy EMI options",
    bgColor: "#24084C",
    actionHref: "#shop-by-brand",
  },
  {
    id: "mobile-accessories",
    title: "Mobile Accessories & Essential Gadgets",
    image: "/images/banners/promo-mobile-accessories.jpg",
    alt: "Mobile Accessories & Essential Gadgets — Headphones, Earphones, Chargers, Cables, Mobile Covers, Screen Protectors, Smart Watches, Bluetooth Speakers",
    bgColor: "#EAF6F0",
    actionHref: "https://wa.me/919616931943?text=Hello%20Vinayak%20Mobile%2C%20I%20want%20to%20enquire%20about%20mobile%20accessories.",
  },
  {
    id: "new-arrivals",
    title: "Latest Smartphones — New Arrivals",
    image: "/images/banners/promo-new-arrivals.jpg",
    alt: "Latest Smartphones New Arrivals — Top Brands, Best Deals, Great Offers, Easy EMI and Exchange Available",
    bgColor: "#8E0009",
    actionHref: "#shop-by-brand",
  },
  {
    id: "all-needs",
    title: "All Your Mobile Needs in One Place",
    image: "/images/banners/promo-all-needs.jpg",
    alt: "All Your Mobile Needs in One Place — Mobiles, Laptops, Tablets, Accessories, Repairing at Vinayak Mobile since 2018",
    bgColor: "#FFFFFF",
    actionHref: "#store-location",
  },
];

export function PromotionalSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  return (
    <section
      id="promotional-slider"
      aria-label="Promotional Offers Slider"
      className="w-full bg-[#F7F7F7] py-8 border-t border-neutral-200/80"
    >
      <div className="mx-auto max-w-[1480px] px-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-6 w-1 rounded-full bg-[#C90012]" aria-hidden="true" />
            <h2 className="text-[21px] font-extrabold tracking-tight text-[#171717]">
              Featured Promotions
            </h2>
          </div>

          <div className="flex items-center gap-2 text-[12.5px] font-medium text-neutral-600">
            <span>{PROMO_SLIDES[currentIndex].title}</span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 transition-colors hover:border-[#C90012] hover:text-[#C90012] cursor-pointer"
            >
              {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Slider Viewport — preserves full banner proportions without cropping promotional text */}
        <div
          className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {PROMO_SLIDES.map((slide) => {
              const isExternal = slide.actionHref.startsWith("http");
              return (
                <a
                  key={slide.id}
                  href={slide.actionHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="relative block aspect-[1838/442] w-full shrink-0 overflow-hidden"
                  style={{ backgroundColor: slide.bgColor }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1480px) 1432px, 95vw"
                    className="object-contain object-center"
                  />
                </a>
              );
            })}
          </div>

          {/* Previous / Next Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous promotional slide"
            className="absolute left-3.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-md backdrop-blur-sm transition-all hover:bg-[#C90012] hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.4} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next promotional slide"
            className="absolute right-3.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-md backdrop-blur-sm transition-all hover:bg-[#C90012] hover:text-white cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2.4} />
          </button>

          {/* Pagination Indicators */}
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-sm">
            {PROMO_SLIDES.map((slide, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                  aria-current={active ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? "w-7 bg-[#FFD500]"
                      : "w-2 bg-white/70 hover:bg-white"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
