import type { Metadata } from "next";
import { AccessoriesCatalogueClient } from "@/components/accessories/AccessoriesCatalogueClient";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";

export const metadata: Metadata = {
  title:
    "Mobile Accessories | Chargers, Earbuds, Covers, Tempered Glass & Smartwatches | Vinayak Mobile",
  description:
    "Original mobile accessories at Vinayak Mobile, Rampur (Jaunpur): JBL headphones, TWS earbuds, 25W/80W chargers, USB cables, covers, tempered glass, smartwatches & power banks.",
  alternates: { canonical: "/accessories" },
};

export default async function AccessoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const sp = await searchParams;
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <TopBar />
      <MainHeader />
      <NavigationBar />

      <section className="bg-gradient-to-r from-[#870000] via-[#C90012] to-[#9E000E] px-4 py-7 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <span className="inline-block rounded-full bg-[#FFD000] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]">
            100% Original Accessories &amp; Gadgets
          </span>
          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Mobile Accessories &amp; Essential Gadgets
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-white/90 sm:text-sm">
            Headphones, Earphones, TWS, Fast Chargers, Data Cables, Back Covers, Free Tempered Glass Installation, Smartwatches &amp; Bluetooth Speakers.
          </p>
        </div>
      </section>

      <main className="flex-1">
        <AccessoriesCatalogueClient initialCat={sp.cat ?? "all"} />
      </main>

      <StoreFooter />
    </div>
  );
}
