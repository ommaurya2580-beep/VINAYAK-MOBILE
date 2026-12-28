import Image from "next/image";
import Link from "next/link";
import { BrandShowcase } from "@/components/home/BrandShowcase";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { LatestSmartphonesSection } from "@/components/home/LatestSmartphonesSection";
import { MainHeader } from "@/components/home/MainHeader";
import { MobileQuickCategories } from "@/components/home/MobileQuickCategories";
import { NavigationBar } from "@/components/home/NavigationBar";
import { ProductCategories } from "@/components/home/ProductCategories";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";
import { TrustFeatures } from "@/components/home/TrustFeatures";
import { getHomepageSmartphones } from "@/lib/smartphones-repo";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const {
    latestArrivals,
    popularSmartphones,
    bestDeals,
    featuredPhones,
    keypadPhones,
  } = await getHomepageSmartphones();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      {/* 1. Header + Sticky Navigation */}
      <TopBar />
      <MainHeader />
      <NavigationBar />

      <main className="flex-1">
        {/* 2. ONE Main Hero Carousel (Slide 1: Store, Slide 2: Smartphones, Slide 3: Accessories) */}
        <HeroCarousel />

        {/* Mobile/Tablet Quick Access Category Cards (lg:hidden) */}
        <MobileQuickCategories />

        {/* 3. Trust / Service Benefits */}
        <TrustFeatures />

        {/* 4. Shop by Brand */}
        <BrandShowcase />

        {/* 5. Latest Smartphones & Store Highlights */}
        <LatestSmartphonesSection
          latestArrivals={latestArrivals}
          popularSmartphones={popularSmartphones}
          bestDeals={bestDeals}
          featuredPhones={featuredPhones}
          keypadPhones={keypadPhones}
        />

        {/* 6. Product Categories */}
        <ProductCategories />

        {/* 6. Vinayak Mobile Branded Horizontal Banner (Ref 5) */}
        <section
          id="vinayak-offers"
          aria-label="Vinayak Mobile Multi-Brand & Finance Banner"
          className="w-full bg-white py-5 sm:py-8"
        >
          <div className="mx-auto max-w-[1480px] px-3 sm:px-6">
            <Link
              href="/offers"
              className="relative block aspect-[2000/353] w-full overflow-hidden rounded-xl border border-neutral-200 bg-[#870000] shadow-[0_6px_22px_rgba(0,0,0,0.08)] sm:rounded-2xl"
            >
              <Image
                src="/images/banners/vinayak-branded-banner.jpg"
                alt="Vinayak Mobile — Bajaj Finserv EMI available on Realme, Motorola, OPPO, OnePlus, Samsung, Vivo smartphones, accessories and repairing"
                fill
                sizes="(min-width: 1480px) 1432px, 95vw"
                className="object-contain object-center"
              />
            </Link>
          </div>
        </section>
      </main>

      {/* Store Location Footer */}
      <StoreFooter />
    </div>
  );
}
