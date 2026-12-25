"use client";

import { ArrowRight, Headset, IndianRupee, ShieldCheck } from "lucide-react";
import { HeroImageGallery } from "./HeroImageGallery";

export function HeroSection() {
  return (
    <section
      id="hero-section"
      aria-label="Vinayak Mobile Showcase"
      className="relative w-full bg-[#870000]"
    >
      <div className="mx-auto flex h-[430px] max-w-[1920px] items-stretch overflow-hidden lg:h-[455px] xl:h-[485px] 2xl:h-[535px]">
        {/* Left Panel: Red branded hero panel with curved golden divider */}
        <div className="relative z-20 flex w-[33%] min-w-[400px] max-w-[590px] shrink-0 flex-col items-center justify-center bg-[radial-gradient(circle_at_35%_42%,#E00018_0%,#C90012_45%,#870000_100%)] px-6 py-6 text-center text-white">
          {/* Subtle golden ambient glow along bottom */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FFD500]/15 to-transparent"
            aria-hidden="true"
          />

          {/* Curved Yellow + White Arc overlapping cleanly onto the Center shop photo */}
          <svg
            viewBox="0 0 90 540"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -right-[42px] top-0 z-20 h-full w-[46px]"
            aria-hidden="true"
          >
            <path
              d="M0,0 L16,0 C74,160 76,375 16,540 L0,540 Z"
              fill="#A8000D"
            />
            <path
              d="M12,0 C70,160 72,375 12,540 L26,540 C86,375 84,160 26,0 Z"
              fill="#FFD500"
            />
          </svg>

          {/* Brand Emblem: Smartphone top outline + crescent + Hindi Shop Name */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex flex-col items-center px-6 pt-3 pb-1">
              {/* Top Smartphone Frame Outline */}
              <svg
                viewBox="0 0 220 50"
                fill="none"
                className="pointer-events-none -mb-3 h-[34px] w-[180px] xl:h-[38px] xl:w-[205px]"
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

              {/* Left White Crescent Arc */}
              <svg
                viewBox="0 0 46 130"
                fill="none"
                className="pointer-events-none -left-2 top-5 absolute h-[96px] w-[34px] xl:h-[112px]"
                aria-hidden="true"
              >
                <path
                  d="M42,6 C10,28 8,96 36,124"
                  stroke="#FFFFFF"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>

              <h1 className="flex flex-col items-center font-extrabold tracking-tight drop-shadow-[0_3px_10px_rgba(0,0,0,0.35)]">
                <span className="text-[44px] leading-[1.02] text-white xl:text-[54px] 2xl:text-[62px]">
                  विनायक
                </span>
                <span className="mt-0.5 text-[44px] leading-[1.02] text-[#FFD500] xl:text-[54px] 2xl:text-[62px]">
                  मोबाइल
                </span>
              </h1>
            </div>

            {/* Product Categories Row */}
            <p className="mt-2.5 border-b border-[#FFD500]/40 pb-2.5 text-[13.5px] font-medium tracking-wide text-white/95 xl:text-[15px]">
              Mobiles <span className="mx-1.5 text-white/50">|</span> Accessories{" "}
              <span className="mx-1.5 text-white/50">|</span> Laptops{" "}
              <span className="mx-1.5 text-white/50">|</span> Repairing
            </p>

            {/* Three Hero Highlights */}
            <div className="mt-3.5 grid w-full max-w-[390px] grid-cols-3 divide-x divide-white/20">
              <div className="flex flex-col items-center px-2">
                <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFD500]/70 text-[#FFD500]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <span className="text-[11.5px] font-medium leading-tight text-white xl:text-[12.5px]">
                  Genuine
                  <br />
                  Products Only
                </span>
              </div>

              <div className="flex flex-col items-center px-2">
                <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFD500]/70 text-[#FFD500]">
                  <IndianRupee className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <span className="text-[11.5px] font-medium leading-tight text-white xl:text-[12.5px]">
                  Best Prices
                  <br />
                  &amp; Offers
                </span>
              </div>

              <div className="flex flex-col items-center px-2">
                <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFD500]/70 text-[#FFD500]">
                  <Headset className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <span className="text-[11.5px] font-medium leading-tight text-white xl:text-[12.5px]">
                  After-Sales
                  <br />
                  Support
                </span>
              </div>
            </div>

            {/* Yellow Shop Now CTA Button */}
            <a
              href="#promotional-slider"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FFD500] px-8 py-2.5 text-[15px] font-extrabold text-[#171717] shadow-[0_6px_18px_rgba(0,0,0,0.3)] transition-all hover:bg-[#ffe142] hover:shadow-[0_8px_22px_rgba(255,213,0,0.35)] active:scale-[0.98]"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </a>
          </div>
        </div>

        {/* Center + Right Panels: Actual Vinayak Mobile Interior Photographs */}
        <HeroImageGallery />
      </div>
    </section>
  );
}
