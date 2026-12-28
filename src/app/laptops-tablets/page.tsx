import type { Metadata } from "next";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";
import { LaptopsTabletsClient } from "@/components/laptops/LaptopsTabletsClient";

export const metadata: Metadata = {
  title: "Laptops & Tablets | HP, Dell, Lenovo, ASUS, Apple iPad & Galaxy Tab | Vinayak Mobile",
  description:
    "Explore student laptops, business laptops, Apple iPads, Samsung Galaxy Tabs & Redmi Pads with Bajaj Finserv EMI at Vinayak Mobile, Rampur (Jaunpur).",
  alternates: { canonical: "/laptops-tablets" },
};

export default async function LaptopsTabletsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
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
            Authorized Multi-Brand Sales &amp; Easy EMI
          </span>
          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            Laptops &amp; Tablets at Vinayak Mobile
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-white/90 sm:text-sm">
            HP, Lenovo, Dell, ASUS, Apple MacBook laptops &amp; iPad, Samsung Galaxy Tab, Xiaomi/OnePlus tablets with official warranty.
          </p>
        </div>
      </section>

      <main className="flex-1">
        <LaptopsTabletsClient initialType={sp.type ?? "all"} />
      </main>

      <StoreFooter />
    </div>
  );
}
