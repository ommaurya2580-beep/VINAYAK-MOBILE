import { MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { BrandShowcase } from "@/components/home/BrandShowcase";
import { HeroSection } from "@/components/home/HeroSection";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { PromotionalSlider } from "@/components/home/PromotionalSlider";
import { TopBar } from "@/components/home/TopBar";
import { TrustFeatures } from "@/components/home/TrustFeatures";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      {/* 1. Three-tier Header (TopBar + MainHeader + Sticky NavigationBar) */}
      <TopBar />
      <MainHeader />
      <NavigationBar />

      <main className="flex-1">
        {/* 2. Master Reference Hero Section */}
        <HeroSection />

        {/* 3. Trust Features Strip */}
        <TrustFeatures />

        {/* 4. Shop by Brand Showcase */}
        <BrandShowcase />

        {/* 5. Promotional Banner Slider (Refs 3 & 4) */}
        <PromotionalSlider />

        {/* 6. Vinayak Mobile Branded Horizontal Banner (Ref 5) */}
        <section
          id="vinayak-offers"
          aria-label="Vinayak Mobile Multi-Brand & Finance Banner"
          className="w-full bg-white py-8"
        >
          <div className="mx-auto max-w-[1480px] px-6">
            <div className="relative aspect-[2000/353] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-[#870000] shadow-[0_6px_22px_rgba(0,0,0,0.08)]">
              <Image
                src="/images/banners/vinayak-branded-banner.jpg"
                alt="Vinayak Mobile — Bajaj Finserv EMI available on Realme, Motorola, OPPO, OnePlus, Samsung, Vivo smartphones, accessories and repairing"
                fill
                sizes="(min-width: 1480px) 1432px, 95vw"
                className="object-contain object-center"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Store Location Bar */}
      <footer
        id="store-location"
        className="w-full border-t border-neutral-200 bg-[#870000] text-white"
      >
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-6 px-6 py-5 text-[13.5px]">
          <div className="flex items-center gap-3">
            <span className="font-extrabold tracking-wide text-[#FFD500]">
              विनायक मोबाइल • Vinayak Mobile
            </span>
            <span className="text-white/40">|</span>
            <span className="inline-flex items-center gap-1.5 text-white/95">
              <MapPin className="h-4 w-4 text-[#FFD500]" />
              Rampur, Jaunpur, Uttar Pradesh – 222203 (Since 2018)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:+919616931943"
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FFD500]"
            >
              <Phone className="h-4 w-4 text-[#FFD500]" />
              <span>+91 9616931943</span>
            </a>
            <a
              href="https://wa.me/919616931943"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#FFD500] px-4 py-1.5 text-[12.5px] font-bold text-[#171717] transition-colors hover:bg-[#ffe142]"
            >
              WhatsApp Store Enquiry
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
