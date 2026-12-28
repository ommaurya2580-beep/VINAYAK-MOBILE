import type { Metadata } from "next";
import Link from "next/link";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";
import {
  InitialFilterState,
  MobilesCatalogueClient,
} from "@/components/mobiles/MobilesCatalogueClient";
import {
  getBrandCounts,
  querySmartphones,
  type SmartphoneFilterParams,
} from "@/lib/smartphones-repo";
import {
  BRAND_CATALOG_META,
  BRAND_ORDER,
  BrandSlug,
} from "@/types/smartphone";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "All Smartphones | Samsung, iPhone, Vivo, OPPO, Realme, OnePlus, Motorola & Xiaomi | Vinayak Mobile",
  description:
    "Browse the complete verified smartphone catalogue at Vinayak Mobile, Rampur (Jaunpur). Compare Samsung, Apple iPhone, Vivo, OPPO, Realme, OnePlus, Motorola & Xiaomi specs, MRP prices, EMI & WhatsApp offers.",
  alternates: {
    canonical: "/mobiles",
  },
};

function parseList(val?: string | string[]): string[] {
  if (!val) return [];
  const raw = Array.isArray(val) ? val.join(",") : val;
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function getSingle(val?: string | string[]): string {
  if (!val) return "";
  return Array.isArray(val) ? val[0] ?? "" : val;
}

export default async function AllMobilesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;

  const brandList = parseList(sp.brand).filter((b): b is BrandSlug =>
    BRAND_ORDER.includes(b as BrandSlug)
  );
  const sortRaw = getSingle(sp.sort) || "popular";
  const validSorts = [
    "popular",
    "latest",
    "price-asc",
    "price-desc",
    "discount",
  ] as const;
  const sort = validSorts.includes(sortRaw as (typeof validSorts)[number])
    ? (sortRaw as SmartphoneFilterParams["sort"])
    : "popular";

  const pageNum = Math.max(1, parseInt(getSingle(sp.page) || "1", 10) || 1);
  const catRaw = getSingle(sp.category);
  const category: InitialFilterState["category"] =
    catRaw === "smartphone" || catRaw === "keypad" ? catRaw : "all";

  const initialFilters: InitialFilterState = {
    category,
    brands: brandList,
    prices: parseList(sp.price),
    rams: parseList(sp.ram),
    storages: parseList(sp.storage),
    is5g: getSingle(sp.is5g) === "1",
    camera: getSingle(sp.camera),
    battery: getSingle(sp.battery),
    processors: parseList(sp.processor),
    latest: getSingle(sp.latest) === "1",
    inStock: getSingle(sp.inStock) === "1",
    q: getSingle(sp.q),
    sort: sort ?? "popular",
    page: pageNum,
  };

  const [initialResult, brandCounts] = await Promise.all([
    querySmartphones({
      category: initialFilters.category,
      brand: initialFilters.brands.join(","),
      price: initialFilters.prices.join(","),
      ram: initialFilters.rams.join(","),
      storage: initialFilters.storages.join(","),
      is5g: initialFilters.is5g,
      camera: initialFilters.camera,
      battery: initialFilters.battery,
      processor: initialFilters.processors.join(","),
      latest: initialFilters.latest,
      inStock: initialFilters.inStock,
      q: initialFilters.q,
      sort: initialFilters.sort,
      page: initialFilters.page,
      limit: 24,
    }),
    getBrandCounts(),
  ]);

  const totalCatalogCount = Object.values(brandCounts).reduce(
    (sum, c) => sum + c,
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <TopBar />
      <MainHeader />
      <NavigationBar />

      {/* Page Header Banner */}
      <section className="border-b border-neutral-200 bg-gradient-to-r from-[#870000] via-[#C90012] to-[#9E000E] text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#FFD500] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]">
                Official Brand Catalogue • {totalCatalogCount} Models
              </span>
              <h1 className="mt-2.5 text-2xl font-black tracking-tight sm:text-3xl">
                {category === "keypad"
                  ? "Keypad & Feature Phones at Vinayak Mobile"
                  : category === "smartphone"
                  ? "All Smartphones at Vinayak Mobile"
                  : "All Smartphones & Keypad Phones at Vinayak Mobile"}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-white/90">
                100% genuine GST-billed smartphones with Easy Bajaj Finserv EMI,
                Exchange Offers &amp; Instant WhatsApp Price Confirmation.
              </p>
            </div>
            <Link
              href="/"
              className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              ← Back to Homepage
            </Link>
          </div>

          {/* Quick Brand Page Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/mobiles?category=keypad"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD500] px-3.5 py-1.5 text-xs font-extrabold text-[#171717] shadow-xs transition-all hover:bg-[#ffe142]"
            >
              <span>Keypad Phones</span>
              <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#C90012]">
                {(brandCounts.nokia ?? 0) +
                  (brandCounts.itel ?? 0) +
                  (brandCounts.lava ?? 0) +
                  (brandCounts.jio ?? 0)}
              </span>
            </Link>
            {BRAND_ORDER.map((slug) => {
              const meta = BRAND_CATALOG_META[slug];
              return (
                <Link
                  key={slug}
                  href={`/mobiles/${slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#171717] shadow-xs transition-all hover:bg-[#FFD500]"
                >
                  <span>{meta.displayName}</span>
                  <span className="rounded-full bg-neutral-100 px-1.5 py-0.5 text-[10px] font-bold text-[#C90012]">
                    {brandCounts[slug] ?? 0}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <main className="flex-1">
        <MobilesCatalogueClient
          initialResult={initialResult}
          initialFilters={initialFilters}
          brandCounts={brandCounts}
        />
      </main>

      <StoreFooter />
    </div>
  );
}
