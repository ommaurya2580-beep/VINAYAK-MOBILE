"use client";

import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Loader2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Smartphone,
  X,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SmartphoneQueryResult } from "@/lib/smartphones-repo";
import {
  BRAND_CATALOG_META,
  BRAND_ORDER,
  BrandSlug,
  PRICE_BUCKETS,
} from "@/types/smartphone";
import { SmartphoneCard } from "./SmartphoneCard";

const RAM_OPTIONS = ["4GB", "6GB", "8GB", "12GB", "16GB"];
const STORAGE_OPTIONS = ["64GB", "128GB", "256GB", "512GB", "1TB"];
const CAMERA_OPTIONS = [
  { key: "", label: "All Cameras" },
  { key: "50mp", label: "50MP+ Main Camera" },
  { key: "108mp", label: "108MP+ Ultra High Res" },
  { key: "200mp", label: "200MP Flagship Sensor" },
  { key: "ois", label: "OIS (Optical Stabilization)" },
  { key: "telephoto", label: "Telephoto / Periscope Zoom" },
];
const BATTERY_OPTIONS = [
  { key: "", label: "Any Battery" },
  { key: "4500", label: "4500 mAh & Above" },
  { key: "5000", label: "5000 mAh & Above" },
  { key: "5500", label: "5500 mAh & Above" },
  { key: "6000", label: "6000 mAh & Above" },
];
const PROCESSOR_OPTIONS = [
  { key: "snapdragon", label: "Qualcomm Snapdragon" },
  { key: "dimensity", label: "MediaTek Dimensity" },
  { key: "apple", label: "Apple A-Series Bionic" },
  { key: "exynos", label: "Samsung Exynos" },
];

export interface InitialFilterState {
  category?: "all" | "smartphone" | "keypad";
  brands: BrandSlug[];
  prices: string[];
  rams: string[];
  storages: string[];
  is5g: boolean;
  camera: string;
  battery: string;
  processors: string[];
  latest: boolean;
  inStock: boolean;
  q: string;
  sort: "popular" | "latest" | "price-asc" | "price-desc" | "discount";
  page: number;
}

interface MobilesCatalogueClientProps {
  initialResult: SmartphoneQueryResult;
  initialFilters: InitialFilterState;
  lockedBrand?: BrandSlug;
  brandCounts?: Record<BrandSlug, number>;
}

function toggleArrayItem<T extends string>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value];
}

export function MobilesCatalogueClient({
  initialResult,
  initialFilters,
  lockedBrand,
  brandCounts,
}: MobilesCatalogueClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  const [result, setResult] = useState<SmartphoneQueryResult>(initialResult);
  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [brands, setBrands] = useState<BrandSlug[]>(
    lockedBrand ? [lockedBrand] : initialFilters.brands
  );
  const [category, setCategory] = useState<"all" | "smartphone" | "keypad">(
    initialFilters.category ?? "all"
  );
  const [prices, setPrices] = useState<string[]>(initialFilters.prices);
  const [rams, setRams] = useState<string[]>(initialFilters.rams);
  const [storages, setStorages] = useState<string[]>(initialFilters.storages);
  const [is5g, setIs5g] = useState<boolean>(initialFilters.is5g);
  const [camera, setCamera] = useState<string>(initialFilters.camera);
  const [battery, setBattery] = useState<string>(initialFilters.battery);
  const [processors, setProcessors] = useState<string[]>(
    initialFilters.processors
  );
  const [latest, setLatest] = useState<boolean>(initialFilters.latest);
  const [inStock, setInStock] = useState<boolean>(initialFilters.inStock);
  const [searchInput, setSearchInput] = useState<string>(initialFilters.q);
  const [debouncedQ, setDebouncedQ] = useState<string>(initialFilters.q);
  const [sort, setSort] = useState<InitialFilterState["sort"]>(
    initialFilters.sort
  );
  const [page, setPage] = useState<number>(initialFilters.page || 1);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQ(searchInput.trim());
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const buildQueryString = useCallback(
    (includeBrandForApi: boolean) => {
      const sp = new URLSearchParams();
      if (!lockedBrand && category !== "all") {
        sp.set("category", category);
      }
      if ((includeBrandForApi || !lockedBrand) && brands.length > 0) {
        sp.set("brand", brands.join(","));
      }
      if (prices.length > 0) sp.set("price", prices.join(","));
      if (rams.length > 0) sp.set("ram", rams.join(","));
      if (storages.length > 0) sp.set("storage", storages.join(","));
      if (is5g) sp.set("is5g", "1");
      if (camera) sp.set("camera", camera);
      if (battery) sp.set("battery", battery);
      if (processors.length > 0) sp.set("processor", processors.join(","));
      if (latest) sp.set("latest", "1");
      if (inStock) sp.set("inStock", "1");
      if (debouncedQ) sp.set("q", debouncedQ);
      if (sort && sort !== "popular") sp.set("sort", sort);
      if (page > 1) sp.set("page", String(page));
      return sp.toString();
    },
    [
      lockedBrand,
      category,
      brands,
      prices,
      rams,
      storages,
      is5g,
      camera,
      battery,
      processors,
      latest,
      inStock,
      debouncedQ,
      sort,
      page,
    ]
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const browserQs = buildQueryString(false);
    router.replace(browserQs ? `${pathname}?${browserQs}` : pathname, {
      scroll: false,
    });

    const apiQs = buildQueryString(true);
    const controller = new AbortController();
    setLoading(true);

    fetch(`/api/mobiles?${apiQs}&limit=24`, { signal: controller.signal })
      .then((res) => res.json() as Promise<SmartphoneQueryResult>)
      .then((data) => {
        if (data && Array.isArray(data.items)) {
          setResult(data);
        }
      })
      .catch((err) => {
        if ((err as Error)?.name !== "AbortError") {
          console.error("Filter fetch failed:", err);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [buildQueryString, pathname, router]);

  const resetAllFilters = () => {
    if (!lockedBrand) {
      setCategory("all");
      setBrands([]);
    }
    setPrices([]);
    setRams([]);
    setStorages([]);
    setIs5g(false);
    setCamera("");
    setBattery("");
    setProcessors([]);
    setLatest(false);
    setInStock(false);
    setSearchInput("");
    setDebouncedQ("");
    setSort("popular");
    setPage(1);
  };

  const activeChips = useMemo(() => {
    const chips: { id: string; label: string; onRemove: () => void }[] = [];
    if (!lockedBrand && category !== "all") {
      chips.push({
        id: `cat-${category}`,
        label: category === "keypad" ? "Keypad Phones" : "Smartphones",
        onRemove: () => {
          setCategory("all");
          setPage(1);
        },
      });
    }
    if (!lockedBrand) {
      for (const b of brands) {
        chips.push({
          id: `b-${b}`,
          label: `Brand: ${BRAND_CATALOG_META[b]?.displayName ?? b}`,
          onRemove: () => {
            setBrands((prev) => prev.filter((x) => x !== b));
            setPage(1);
          },
        });
      }
    }
    for (const p of prices) {
      const found = PRICE_BUCKETS.find((b) => b.key === p);
      if (found) {
        chips.push({
          id: `p-${p}`,
          label: found.label,
          onRemove: () => {
            setPrices((prev) => prev.filter((x) => x !== p));
            setPage(1);
          },
        });
      }
    }
    for (const r of rams) {
      chips.push({
        id: `r-${r}`,
        label: `${r} RAM`,
        onRemove: () => {
          setRams((prev) => prev.filter((x) => x !== r));
          setPage(1);
        },
      });
    }
    for (const s of storages) {
      chips.push({
        id: `s-${s}`,
        label: `${s} Storage`,
        onRemove: () => {
          setStorages((prev) => prev.filter((x) => x !== s));
          setPage(1);
        },
      });
    }
    if (is5g) {
      chips.push({
        id: "is5g",
        label: "5G Phones",
        onRemove: () => {
          setIs5g(false);
          setPage(1);
        },
      });
    }
    if (camera) {
      chips.push({
        id: "camera",
        label: `Camera: ${camera.toUpperCase()}`,
        onRemove: () => {
          setCamera("");
          setPage(1);
        },
      });
    }
    if (battery) {
      chips.push({
        id: "battery",
        label: `${battery}mAh+ Battery`,
        onRemove: () => {
          setBattery("");
          setPage(1);
        },
      });
    }
    for (const pr of processors) {
      chips.push({
        id: `proc-${pr}`,
        label: `Chip: ${pr}`,
        onRemove: () => {
          setProcessors((prev) => prev.filter((x) => x !== pr));
          setPage(1);
        },
      });
    }
    if (latest) {
      chips.push({
        id: "latest",
        label: "Latest Launches",
        onRemove: () => {
          setLatest(false);
          setPage(1);
        },
      });
    }
    if (inStock) {
      chips.push({
        id: "instock",
        label: "In Stock at Store",
        onRemove: () => {
          setInStock(false);
          setPage(1);
        },
      });
    }
    if (debouncedQ) {
      chips.push({
        id: "q",
        label: `Search: "${debouncedQ}"`,
        onRemove: () => {
          setSearchInput("");
          setDebouncedQ("");
          setPage(1);
        },
      });
    }
    return chips;
  }, [
    lockedBrand,
    category,
    brands,
    prices,
    rams,
    storages,
    is5g,
    camera,
    battery,
    processors,
    latest,
    inStock,
    debouncedQ,
  ]);

  const startItem = result.total === 0 ? 0 : (result.page - 1) * result.limit + 1;
  const endItem = Math.min(result.page * result.limit, result.total);

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-3 py-5 sm:px-6 sm:py-8 lg:flex-row lg:gap-6 lg:px-8">
      {/* Left Sidebar Filters (Desktop Sticky + Mobile/Tablet Drawer) */}
      <aside
        className={
          mobileFiltersOpen
            ? "fixed inset-0 z-[60] flex lg:static lg:z-auto lg:block lg:w-[290px] lg:shrink-0"
            : "hidden w-full shrink-0 lg:block lg:w-[290px]"
        }
      >
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileFiltersOpen(false)}
          />
        )}
        <div className="relative z-10 h-full w-[86%] max-w-[330px] overflow-y-auto bg-white p-5 shadow-2xl lg:sticky lg:top-[64px] lg:h-auto lg:w-full lg:max-w-none lg:overflow-visible lg:rounded-2xl lg:border lg:border-neutral-200 lg:shadow-xs">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3.5">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-[#C90012]" />
              <h2 className="text-[15px] font-extrabold text-[#171717]">
                Filter Phones
              </h2>
            </div>
            <div className="flex items-center gap-2.5">
              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#C90012] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 lg:hidden"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-5 text-sm">
            {/* Search Box */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-neutral-500">
                Search Model or Chipset
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setPage(1);
                  }}
                  placeholder="e.g. S25 Ultra, Nord, 16 Pro..."
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2 pl-9 pr-3 text-xs font-medium text-[#171717] outline-none focus:border-[#C90012] focus:bg-white"
                />
              </div>
            </div>

            {/* Phone Type Toggle + Brand Multi-Select */}
            {!lockedBrand && (
              <>
                <div className="border-t border-neutral-100 pt-4">
                  <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                    Phone Type
                  </h3>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { key: "all", label: "All" },
                        { key: "smartphone", label: "Smartphones" },
                        { key: "keypad", label: "Keypad" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          setCategory(opt.key);
                          setPage(1);
                        }}
                        className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors ${
                          category === opt.key
                            ? "border-[#C90012] bg-[#C90012] text-white"
                            : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-neutral-100 pt-4">
                  <h3 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                    Brand
                  </h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {BRAND_ORDER.map((slug) => {
                    const meta = BRAND_CATALOG_META[slug];
                    const checked = brands.includes(slug);
                    const count = brandCounts?.[slug];
                    return (
                      <label
                        key={slug}
                        className={`flex cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          checked
                            ? "border-[#C90012] bg-[#C90012]/8 text-[#C90012]"
                            : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300"
                        }`}
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => {
                              setBrands((prev) => toggleArrayItem(prev, slug));
                              setPage(1);
                            }}
                            className="accent-[#C90012]"
                          />
                          <span className="truncate">{meta.name}</span>
                        </span>
                        {typeof count === "number" && (
                          <span className="ml-1 text-[10px] text-neutral-400">
                            {count}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>
              </>
            )}

            {/* Price Range */}
            <div className="border-t border-neutral-100 pt-4">
              <h3 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                Price Range (MRP / Ref)
              </h3>
              <div className="space-y-1.5">
                {PRICE_BUCKETS.map((bucket) => {
                  const checked = prices.includes(bucket.key);
                  return (
                    <label
                      key={bucket.key}
                      className="flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          setPrices((prev) => toggleArrayItem(prev, bucket.key));
                          setPage(1);
                        }}
                        className="h-3.5 w-3.5 accent-[#C90012]"
                      />
                      <span className={checked ? "font-bold text-[#C90012]" : ""}>
                        {bucket.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* RAM */}
            <div className="border-t border-neutral-100 pt-4">
              <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                RAM
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {RAM_OPTIONS.map((ram) => {
                  const active = rams.includes(ram);
                  return (
                    <button
                      key={ram}
                      type="button"
                      onClick={() => {
                        setRams((prev) => toggleArrayItem(prev, ram));
                        setPage(1);
                      }}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                        active
                          ? "border-[#C90012] bg-[#C90012] text-white"
                          : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300"
                      }`}
                    >
                      {ram}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Storage */}
            <div className="border-t border-neutral-100 pt-4">
              <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                Storage
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {STORAGE_OPTIONS.map((st) => {
                  const active = storages.includes(st);
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setStorages((prev) => toggleArrayItem(prev, st));
                        setPage(1);
                      }}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                        active
                          ? "border-[#C90012] bg-[#C90012] text-white"
                          : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300"
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Quick Toggles */}
            <div className="border-t border-neutral-100 pt-4">
              <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                Highlights & Availability
              </h3>
              <div className="space-y-1.5">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-neutral-700">
                  <input
                    type="checkbox"
                    checked={is5g}
                    onChange={(e) => {
                      setIs5g(e.target.checked);
                      setPage(1);
                    }}
                    className="h-3.5 w-3.5 accent-[#C90012]"
                  />
                  <span>5G Ready Smartphones</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-neutral-700">
                  <input
                    type="checkbox"
                    checked={latest}
                    onChange={(e) => {
                      setLatest(e.target.checked);
                      setPage(1);
                    }}
                    className="h-3.5 w-3.5 accent-[#C90012]"
                  />
                  <span>Latest Launches</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-neutral-700">
                  <input
                    type="checkbox"
                    checked={inStock}
                    onChange={(e) => {
                      setInStock(e.target.checked);
                      setPage(1);
                    }}
                    className="h-3.5 w-3.5 accent-[#C90012]"
                  />
                  <span>In Stock at Store Only</span>
                </label>
              </div>
            </div>

            {/* Camera */}
            <div className="border-t border-neutral-100 pt-4">
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                Camera
              </label>
              <select
                value={camera}
                onChange={(e) => {
                  setCamera(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-2 text-xs font-semibold text-[#171717] outline-none focus:border-[#C90012]"
              >
                {CAMERA_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Battery */}
            <div className="border-t border-neutral-100 pt-4">
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                Battery Capacity
              </label>
              <select
                value={battery}
                onChange={(e) => {
                  setBattery(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-2 text-xs font-semibold text-[#171717] outline-none focus:border-[#C90012]"
              >
                {BATTERY_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Processor */}
            <div className="border-t border-neutral-100 pt-4">
              <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                Processor
              </h3>
              <div className="space-y-1.5">
                {PROCESSOR_OPTIONS.map((proc) => (
                  <label
                    key={proc.key}
                    className="flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-700"
                  >
                    <input
                      type="checkbox"
                      checked={processors.includes(proc.key)}
                      onChange={() => {
                        setProcessors((prev) =>
                          toggleArrayItem(prev, proc.key)
                        );
                        setPage(1);
                      }}
                      className="h-3.5 w-3.5 accent-[#C90012]"
                    />
                    <span>{proc.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 mt-5 border-t border-neutral-200 bg-white pt-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full rounded-xl bg-[#C90012] py-2.5 text-sm font-extrabold text-white shadow-md"
            >
              Show {result.total} Matching Phones
            </button>
          </div>
        </div>
      </aside>

      {/* Main Listing Column */}
      <div className="min-w-0 flex-1">
        {/* Top Control & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-3.5 py-3 shadow-xs sm:rounded-2xl sm:px-5 sm:py-3.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C90012] bg-[#C90012]/8 px-2.5 py-1.5 text-xs font-extrabold text-[#C90012] lg:hidden"
            >
              <Filter className="h-3.5 w-3.5" />
              <span>Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ""}</span>
            </button>
            <SlidersHorizontal className="hidden h-4 w-4 text-[#C90012] lg:block" />
            <span className="font-bold text-[#171717]">
              {result.total === 0
                ? "No phones matched"
                : `Showing ${startItem}–${endItem} of ${result.total} Phones`}
            </span>
            {loading && (
              <Loader2 className="h-4 w-4 animate-spin text-[#C90012]" />
            )}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-mobiles"
              className="text-xs font-bold uppercase tracking-wider text-neutral-500"
            >
              Sort By:
            </label>
            <select
              id="sort-mobiles"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as InitialFilterState["sort"]);
                setPage(1);
              }}
              className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-[#171717] outline-none focus:border-[#C90012]"
            >
              <option value="popular">Popular Models</option>
              <option value="latest">Latest Launches</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C90012]/25 bg-[#C90012]/8 px-3 py-1 text-xs font-bold text-[#C90012] transition-colors hover:bg-[#C90012]/15"
              >
                <span>{chip.label}</span>
                <X className="h-3 w-3" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-bold text-neutral-500 underline hover:text-[#171717]"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Product Grid */}
        {result.items.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#C90012]/10 text-[#C90012]">
              <Smartphone className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-extrabold text-[#171717]">
              No matching smartphones found
            </h3>
            <p className="mt-1 max-w-md text-sm text-neutral-600">
              Try removing one or more filters, or reset filters to browse all
              verified smartphones available through Vinayak Mobile.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 rounded-full bg-[#C90012] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#870000]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            className={`mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 xl:gap-5 transition-opacity duration-200 ${
              loading ? "opacity-60" : "opacity-100"
            }`}
          >
            {result.items.map((phone) => (
              <SmartphoneCard key={phone.id} phone={phone} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {result.totalPages > 1 && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-3.5 shadow-xs">
            <span className="text-xs font-semibold text-neutral-600">
              Page {result.page} of {result.totalPages} ({result.total} models)
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={result.page <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-bold text-[#171717] transition-colors hover:border-[#C90012] hover:text-[#C90012] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map(
                (pNum) => (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => {
                      setPage(pNum);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`h-8 w-8 rounded-lg text-xs font-extrabold transition-colors ${
                      pNum === result.page
                        ? "bg-[#C90012] text-white"
                        : "border border-neutral-200 bg-white text-[#171717] hover:border-[#C90012] hover:text-[#C90012]"
                    }`}
                  >
                    {pNum}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={result.page >= result.totalPages}
                onClick={() => {
                  setPage((p) => Math.min(result.totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-bold text-[#171717] transition-colors hover:border-[#C90012] hover:text-[#C90012] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
