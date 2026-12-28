import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";
import {
  InitialFilterState,
  MobilesCatalogueClient,
} from "@/components/mobiles/MobilesCatalogueClient";
import { SmartphoneCard } from "@/components/mobiles/SmartphoneCard";
import {
  querySmartphones,
  type SmartphoneFilterParams,
} from "@/lib/smartphones-repo";
import {
  BRAND_CATALOG_META,
  BRAND_ORDER,
  BrandSlug,
} from "@/types/smartphone";

export const dynamic = "force-dynamic";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand } = await params;
  const slug = brand.toLowerCase() as BrandSlug;
  const meta = BRAND_CATALOG_META[slug];
  if (!meta) {
    return { title: "Brand Not Found | Vinayak Mobile" };
  }

  return {
    title: `${meta.displayName} Smartphones Price List & Specs | Vinayak Mobile`,
    description: `Explore latest ${meta.displayName} smartphones at Vinayak Mobile, Rampur (Jaunpur). ${meta.tagline}. Compare RAM, Storage, Camera, Battery, MRP & Enquire on WhatsApp.`,
    alternates: {
      canonical: `/mobiles/${slug}`,
    },
  };
}

export default async function BrandCataloguePage({
  params,
  searchParams,
}: {
  params: Promise<{ brand: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { brand } = await params;
  const slug = brand.toLowerCase() as BrandSlug;
  const meta = BRAND_CATALOG_META[slug];
  if (!meta) {
    notFound();
  }

  const sp = await searchParams;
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

  const initialFilters: InitialFilterState = {
    brands: [slug],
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

  const [initialResult, popularBrandResult] = await Promise.all([
    querySmartphones({
      brand: slug,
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
    querySmartphones({
      brand: slug,
      sort: "popular",
      page: 1,
      limit: 4,
    }),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <TopBar />
      <MainHeader />
      <NavigationBar />

      {/* Brand Banner */}
      <section
        className={`border-b border-neutral-200 bg-gradient-to-r ${meta.bannerGradient} text-white`}
      >
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <nav className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/80">
                <Link href="/" className="hover:text-[#FFD500]">
                  Home
                </Link>
                <span>/</span>
                <Link href="/mobiles" className="hover:text-[#FFD500]">
                  Smartphones
                </Link>
                <span>/</span>
                <span className="font-bold text-[#FFD500]">
                  {meta.displayName}
                </span>
              </nav>

              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-black tracking-tight sm:text-4xl">
                  {meta.displayName} Smartphones
                </h1>
                <span className="rounded-full bg-[#FFD500] px-3 py-0.5 text-xs font-extrabold text-[#171717]">
                  {popularBrandResult.total} Models
                </span>
              </div>

              <p className="mt-1.5 max-w-2xl text-sm text-white/90">
                {meta.tagline}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {meta.popularSeries.map((sName) => (
                  <span
                    key={sName}
                    className="rounded-md border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-bold text-white"
                  >
                    {sName}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/mobiles"
                className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
              >
                All Brands Catalogue
              </Link>
              <a
                href={`https://wa.me/919616931943?text=${encodeURIComponent(
                  `Hello Vinayak Mobile, please share latest store offers on ${meta.displayName} smartphones.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#FFD500] px-5 py-2 text-xs font-extrabold text-[#171717] shadow-sm transition-colors hover:bg-[#ffe142]"
              >
                WhatsApp {meta.name} Desk
              </a>
            </div>
          </div>

          {/* Switch Brand Strip */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/15 pt-4">
            {BRAND_ORDER.map((bSlug) => {
              const bMeta = BRAND_CATALOG_META[bSlug];
              const isCurrent = bSlug === slug;
              return (
                <Link
                  key={bSlug}
                  href={`/mobiles/${bSlug}`}
                  className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                    isCurrent
                      ? "bg-[#FFD500] text-[#171717]"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {bMeta.displayName}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* Popular Models Highlight Strip */}
        {popularBrandResult.items.length > 0 && pageNum === 1 && (
          <section className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-6 w-1.5 rounded-full bg-[#C90012]" />
                <h2 className="text-xl font-extrabold text-[#171717]">
                  Popular {meta.displayName} Models
                </h2>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Top Store Picks
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              {popularBrandResult.items.map((phone) => (
                <SmartphoneCard key={`pop-${phone.id}`} phone={phone} />
              ))}
            </div>
          </section>
        )}

        {/* Complete Brand Listing with Filters */}
        <MobilesCatalogueClient
          initialResult={initialResult}
          initialFilters={initialFilters}
          lockedBrand={slug}
        />
      </main>

      <StoreFooter />
    </div>
  );
}
