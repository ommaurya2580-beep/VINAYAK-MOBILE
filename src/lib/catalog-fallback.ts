import {
  AvailabilityStatus,
  BRAND_ORDER,
  BrandSlug,
  PRICE_BUCKETS,
  SmartphoneColour,
  SmartphoneRecord,
  SmartphoneVariant,
} from "@/types/smartphone";
import type {
  SmartphoneFilterParams,
  SmartphoneQueryResult,
} from "./smartphones-repo";

export interface RawFallbackRow {
  id: string;
  category?: string;
  brand: string;
  brand_slug: string;
  model: string;
  slug: string;
  series: string;
  description: string;
  images: string;
  price: number;
  mrp: number;
  discount: number;
  price_note: string;
  ram: string;
  storage: string;
  colours: string;
  display: string;
  processor: string;
  rear_camera: string;
  front_camera: string;
  battery: string;
  battery_mah: number;
  camera_mp: number;
  network: string;
  is_5g: number;
  operating_system: string;
  availability: string;
  featured: number;
  latest_arrival: number;
  best_deal: number;
  popular_score: number;
  launch_date: string;
  key_features: string;
  created_at: string;
  updated_at: string;
}

interface CatalogData {
  smartphones: SmartphoneRecord[];
  variantsByPhoneId: Map<string, SmartphoneVariant[]>;
}

let cachedCatalog: CatalogData | null = null;

function parseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function loadCatalog(): Promise<CatalogData> {
  if (cachedCatalog) return cachedCatalog;
  const mod = await import("@/data/catalog-fallback.json");
  const raw = (mod.default ?? mod) as {
    smartphones: RawFallbackRow[];
    variants: SmartphoneVariant[];
  };

  const variantsByPhoneId = new Map<string, SmartphoneVariant[]>();
  for (const v of raw.variants) {
    const list = variantsByPhoneId.get(v.smartphone_id) ?? [];
    list.push(v);
    variantsByPhoneId.set(v.smartphone_id, list);
  }
  for (const list of variantsByPhoneId.values()) {
    list.sort((a, b) => a.price - b.price);
  }

  const smartphones: SmartphoneRecord[] = raw.smartphones.map((row) => ({
    id: row.id,
    category: row.category === "keypad" ? "keypad" : "smartphone",
    brand: row.brand,
    brand_slug: row.brand_slug as BrandSlug,
    model: row.model,
    slug: row.slug,
    series: row.series,
    description: row.description,
    images: parseJson<string[]>(row.images, []),
    price: row.price,
    mrp: row.mrp,
    discount: row.discount,
    price_note: row.price_note,
    ram: row.ram,
    storage: row.storage,
    colours: parseJson<SmartphoneColour[]>(row.colours, []),
    display: row.display,
    processor: row.processor,
    rear_camera: row.rear_camera,
    front_camera: row.front_camera,
    battery: row.battery,
    battery_mah: row.battery_mah,
    camera_mp: row.camera_mp,
    network: row.network,
    is_5g: Boolean(row.is_5g),
    operating_system: row.operating_system,
    availability: row.availability as AvailabilityStatus,
    featured: Boolean(row.featured),
    latest_arrival: Boolean(row.latest_arrival),
    best_deal: Boolean(row.best_deal),
    popular_score: row.popular_score,
    launch_date: row.launch_date,
    key_features: parseJson<string[]>(row.key_features, []),
    variants: variantsByPhoneId.get(row.id),
    created_at: row.created_at,
    updated_at: row.updated_at,
  }));

  cachedCatalog = { smartphones, variantsByPhoneId };
  return cachedCatalog;
}

function splitFilterValues(raw?: string, transform: (v: string) => string = (v) => v.toLowerCase()): string[] {
  if (!raw) return [];
  return raw.split(",").map((s) => transform(s.trim())).filter(Boolean);
}

function matchesFilters(
  item: SmartphoneRecord,
  variants: SmartphoneVariant[],
  params: SmartphoneFilterParams
): boolean {
  if (params.category === "smartphone" || params.category === "keypad") {
    if (item.category !== params.category) return false;
  }

  const brands = splitFilterValues(params.brand);
  if (brands.length > 0 && !brands.includes(item.brand_slug.toLowerCase())) {
    return false;
  }

  const bucketKeys = splitFilterValues(params.price, (v) => v);
  if (bucketKeys.length > 0) {
    const matched = PRICE_BUCKETS.filter((b) => bucketKeys.includes(b.key));
    if (matched.length > 0 && !matched.some((b) => item.price >= b.min && item.price <= b.max)) {
      return false;
    }
  }

  const rams = splitFilterValues(params.ram, (v) => v.toUpperCase());
  if (rams.length > 0) {
    const hasRam =
      rams.includes(item.ram.toUpperCase()) ||
      variants.some((v) => rams.includes(v.ram.toUpperCase()));
    if (!hasRam) return false;
  }

  const storages = splitFilterValues(params.storage, (v) => v.toUpperCase());
  if (storages.length > 0) {
    const hasStorage =
      storages.includes(item.storage.toUpperCase()) ||
      variants.some((v) => storages.includes(v.storage.toUpperCase()));
    if (!hasStorage) return false;
  }

  if (params.is5g && !item.is_5g) return false;

  if (params.camera) {
    const cam = params.camera.toLowerCase();
    const rear = item.rear_camera.toLowerCase();
    if (cam === "200mp" && item.camera_mp < 200) return false;
    if (cam === "108mp" && item.camera_mp < 108) return false;
    if (cam === "50mp" && item.camera_mp < 50) return false;
    if (cam === "ois" && !rear.includes("ois")) return false;
    if (cam === "telephoto" && !rear.includes("telephoto") && !rear.includes("periscope")) {
      return false;
    }
  }

  if (params.battery) {
    const bat = parseInt(params.battery, 10);
    if (!Number.isNaN(bat) && bat > 0 && item.battery_mah < bat) return false;
  }

  const procs = splitFilterValues(params.processor);
  if (procs.length > 0) {
    const procLower = item.processor.toLowerCase();
    if (!procs.some((p) => procLower.includes(p))) return false;
  }

  if (params.latest && !item.latest_arrival) return false;
  if (params.inStock && item.availability !== "IN_STOCK") return false;

  if (params.q && params.q.trim()) {
    const q = params.q.trim().toLowerCase();
    const hit =
      item.brand.toLowerCase().includes(q) ||
      item.model.toLowerCase().includes(q) ||
      item.series.toLowerCase().includes(q) ||
      item.processor.toLowerCase().includes(q);
    if (!hit) return false;
  }

  return true;
}

function sortRecords(items: SmartphoneRecord[], sort?: SmartphoneFilterParams["sort"]): SmartphoneRecord[] {
  return [...items].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price || b.popular_score - a.popular_score;
      case "price-desc":
        return b.price - a.price || b.popular_score - a.popular_score;
      case "latest":
        return b.launch_date.localeCompare(a.launch_date) || b.popular_score - a.popular_score;
      case "discount":
        return b.discount - a.discount || b.popular_score - a.popular_score;
      case "popular":
      default:
        return b.popular_score - a.popular_score || b.launch_date.localeCompare(a.launch_date);
    }
  });
}

export async function queryFallbackSmartphones(
  params: SmartphoneFilterParams = {}
): Promise<SmartphoneQueryResult> {
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(60, Math.max(1, params.limit ?? 24));
  const { smartphones, variantsByPhoneId } = await loadCatalog();

  const filtered = smartphones.filter((item) =>
    matchesFilters(item, variantsByPhoneId.get(item.id) ?? [], params)
  );
  const sorted = sortRecords(filtered, params.sort);
  const offset = (page - 1) * limit;

  return {
    items: sorted.slice(offset, offset + limit).map((r) => ({ ...r, variants: undefined })),
    total: sorted.length,
    page,
    limit,
    totalPages: Math.ceil(sorted.length / limit),
  };
}

export async function getFallbackSmartphoneBySlug(slug: string): Promise<{
  smartphone: SmartphoneRecord | null;
  similar: SmartphoneRecord[];
}> {
  const { smartphones } = await loadCatalog();
  const smartphone = smartphones.find((s) => s.slug === slug) ?? null;
  if (!smartphone) return { smartphone: null, similar: [] };

  const minPrice = Math.round(smartphone.price * 0.72);
  const maxPrice = Math.round(smartphone.price * 1.28);

  const similar = smartphones
    .filter(
      (s) =>
        s.id !== smartphone.id &&
        s.category === smartphone.category &&
        (s.brand_slug === smartphone.brand_slug ||
          (s.price >= minPrice && s.price <= maxPrice))
    )
    .sort((a, b) => {
      const aBrand = a.brand_slug === smartphone.brand_slug ? 0 : 1;
      const bBrand = b.brand_slug === smartphone.brand_slug ? 0 : 1;
      if (aBrand !== bBrand) return aBrand - bBrand;
      return Math.abs(a.price - smartphone.price) - Math.abs(b.price - smartphone.price);
    })
    .slice(0, 4)
    .map((r) => ({ ...r, variants: undefined }));

  return { smartphone, similar };
}

export async function getFallbackSmartphoneById(id: string): Promise<SmartphoneRecord | null> {
  const { smartphones } = await loadCatalog();
  return smartphones.find((s) => s.id === id) ?? null;
}

export async function getFallbackHomepageSmartphones(): Promise<{
  latestArrivals: SmartphoneRecord[];
  popularSmartphones: SmartphoneRecord[];
  bestDeals: SmartphoneRecord[];
  featuredPhones: SmartphoneRecord[];
  keypadPhones: SmartphoneRecord[];
}> {
  const { smartphones } = await loadCatalog();
  const stripVariants = (list: SmartphoneRecord[]) =>
    list.map((r) => ({ ...r, variants: undefined }));

  const smart = smartphones.filter((s) => s.category === "smartphone");
  const keypad = smartphones.filter((s) => s.category === "keypad");

  return {
    latestArrivals: stripVariants(
      smart
        .filter((s) => s.latest_arrival)
        .sort((a, b) => b.launch_date.localeCompare(a.launch_date) || b.popular_score - a.popular_score)
        .slice(0, 8)
    ),
    popularSmartphones: stripVariants(
      [...smart]
        .sort((a, b) => b.popular_score - a.popular_score || b.launch_date.localeCompare(a.launch_date))
        .slice(0, 8)
    ),
    bestDeals: stripVariants(
      smart
        .filter((s) => s.best_deal || s.discount > 0)
        .sort((a, b) => b.discount - a.discount || b.popular_score - a.popular_score)
        .slice(0, 8)
    ),
    featuredPhones: stripVariants(
      smart
        .filter((s) => s.featured)
        .sort((a, b) => b.popular_score - a.popular_score || b.launch_date.localeCompare(a.launch_date))
        .slice(0, 8)
    ),
    keypadPhones: stripVariants(
      [...keypad]
        .sort((a, b) => b.popular_score - a.popular_score || b.launch_date.localeCompare(a.launch_date))
        .slice(0, 8)
    ),
  };
}

export async function getFallbackBrandCounts(): Promise<Record<BrandSlug, number>> {
  const counts = Object.fromEntries(
    BRAND_ORDER.map((b) => [b, 0])
  ) as Record<BrandSlug, number>;

  const { smartphones } = await loadCatalog();
  for (const s of smartphones) {
    if (s.brand_slug in counts) {
      counts[s.brand_slug] += 1;
    }
  }
  return counts;
}
