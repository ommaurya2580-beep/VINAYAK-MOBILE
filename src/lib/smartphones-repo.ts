import {
  AvailabilityStatus,
  BRAND_ORDER,
  BrandSlug,
  PhoneCategory,
  PRICE_BUCKETS,
  SmartphoneColour,
  SmartphoneRecord,
  SmartphoneVariant,
} from "@/types/smartphone";

import {
  getFallbackBrandCounts,
  getFallbackHomepageSmartphones,
  getFallbackSmartphoneById,
  getFallbackSmartphoneBySlug,
  queryFallbackSmartphones,
} from "./catalog-fallback";

export interface SmartphoneFilterParams {
  category?: PhoneCategory | "all";
  brand?: string;
  price?: string;
  ram?: string;
  storage?: string;
  is5g?: boolean;
  camera?: string;
  battery?: string;
  processor?: string;
  latest?: boolean;
  inStock?: boolean;
  q?: string;
  sort?: "popular" | "latest" | "price-asc" | "price-desc" | "discount";
  page?: number;
  limit?: number;
}

export interface SmartphoneQueryResult {
  items: SmartphoneRecord[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface RawSmartphoneRow {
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

function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapRow(
  row: RawSmartphoneRow,
  variants?: SmartphoneVariant[]
): SmartphoneRecord {
  return {
    id: row.id,
    category: row.category === "keypad" ? "keypad" : "smartphone",
    brand: row.brand,
    brand_slug: row.brand_slug as BrandSlug,
    model: row.model,
    slug: row.slug,
    series: row.series,
    description: row.description,
    images: safeJsonParse<string[]>(row.images, []),
    price: row.price,
    mrp: row.mrp,
    discount: row.discount,
    price_note: row.price_note,
    ram: row.ram,
    storage: row.storage,
    colours: safeJsonParse<SmartphoneColour[]>(row.colours, []),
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
    key_features: safeJsonParse<string[]>(row.key_features, []),
    variants,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export async function getDB(): Promise<D1Database | null> {
  try {
    const { env } = await import("cloudflare:workers");
    return (env as unknown as { DB?: D1Database }).DB ?? null;
  } catch {
    return null;
  }
}

function buildWhereClause(params: SmartphoneFilterParams): {
  whereSql: string;
  bindings: (string | number)[];
} {
  const clauses: string[] = [];
  const bindings: (string | number)[] = [];

  if (params.category === "smartphone" || params.category === "keypad") {
    clauses.push("s.category = ?");
    bindings.push(params.category);
  }

  if (params.brand) {
    const brands = params.brand
      .split(",")
      .map((b) => b.trim().toLowerCase())
      .filter(Boolean);
    if (brands.length > 0) {
      clauses.push(
        `s.brand_slug IN (${brands.map(() => "?").join(", ")})`
      );
      bindings.push(...brands);
    }
  }

  if (params.price) {
    const bucketKeys = params.price.split(",").map((k) => k.trim());
    const matched = PRICE_BUCKETS.filter((b) => bucketKeys.includes(b.key));
    if (matched.length > 0) {
      const orParts = matched.map(() => "(s.price >= ? AND s.price <= ?)");
      clauses.push(`(${orParts.join(" OR ")})`);
      for (const b of matched) {
        bindings.push(b.min, b.max);
      }
    }
  }

  if (params.ram) {
    const rams = params.ram
      .split(",")
      .map((r) => r.trim().toUpperCase())
      .filter(Boolean);
    if (rams.length > 0) {
      const placeholders = rams.map(() => "?").join(", ");
      clauses.push(
        `(UPPER(s.ram) IN (${placeholders}) OR EXISTS (SELECT 1 FROM smartphone_variants v WHERE v.smartphone_id = s.id AND UPPER(v.ram) IN (${placeholders})))`
      );
      bindings.push(...rams, ...rams);
    }
  }

  if (params.storage) {
    const storages = params.storage
      .split(",")
      .map((st) => st.trim().toUpperCase())
      .filter(Boolean);
    if (storages.length > 0) {
      const placeholders = storages.map(() => "?").join(", ");
      clauses.push(
        `(UPPER(s.storage) IN (${placeholders}) OR EXISTS (SELECT 1 FROM smartphone_variants v WHERE v.smartphone_id = s.id AND UPPER(v.storage) IN (${placeholders})))`
      );
      bindings.push(...storages, ...storages);
    }
  }

  if (params.is5g) {
    clauses.push("s.is_5g = 1");
  }

  if (params.camera) {
    const cam = params.camera.toLowerCase();
    if (cam === "200mp") clauses.push("s.camera_mp >= 200");
    else if (cam === "108mp") clauses.push("s.camera_mp >= 108");
    else if (cam === "50mp") clauses.push("s.camera_mp >= 50");
    else if (cam === "ois") clauses.push("LOWER(s.rear_camera) LIKE '%ois%'");
    else if (cam === "telephoto")
      clauses.push(
        "(LOWER(s.rear_camera) LIKE '%telephoto%' OR LOWER(s.rear_camera) LIKE '%periscope%')"
      );
  }

  if (params.battery) {
    const bat = parseInt(params.battery, 10);
    if (!Number.isNaN(bat) && bat > 0) {
      clauses.push("s.battery_mah >= ?");
      bindings.push(bat);
    }
  }

  if (params.processor) {
    const procs = params.processor
      .split(",")
      .map((p) => p.trim().toLowerCase())
      .filter(Boolean);
    if (procs.length > 0) {
      const orParts = procs.map(() => "LOWER(s.processor) LIKE ?");
      clauses.push(`(${orParts.join(" OR ")})`);
      for (const p of procs) {
        bindings.push(`%${p}%`);
      }
    }
  }

  if (params.latest) {
    clauses.push("s.latest_arrival = 1");
  }

  if (params.inStock) {
    clauses.push("s.availability = 'IN_STOCK'");
  }

  if (params.q && params.q.trim()) {
    const term = `%${params.q.trim().toLowerCase()}%`;
    clauses.push(
      "(LOWER(s.brand) LIKE ? OR LOWER(s.model) LIKE ? OR LOWER(s.series) LIKE ? OR LOWER(s.processor) LIKE ?)"
    );
    bindings.push(term, term, term, term);
  }

  return {
    whereSql: clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "",
    bindings,
  };
}

function getOrderBySql(sort?: SmartphoneFilterParams["sort"]): string {
  switch (sort) {
    case "price-asc":
      return "ORDER BY s.price ASC, s.popular_score DESC";
    case "price-desc":
      return "ORDER BY s.price DESC, s.popular_score DESC";
    case "latest":
      return "ORDER BY s.launch_date DESC, s.popular_score DESC";
    case "discount":
      return "ORDER BY s.discount DESC, s.popular_score DESC";
    case "popular":
    default:
      return "ORDER BY s.popular_score DESC, s.launch_date DESC";
  }
}

export async function querySmartphones(
  params: SmartphoneFilterParams = {}
): Promise<SmartphoneQueryResult> {
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(60, Math.max(1, params.limit ?? 24));
  const offset = (page - 1) * limit;

  const db = await getDB();
  if (!db) {
    return queryFallbackSmartphones(params);
  }

  const { whereSql, bindings } = buildWhereClause(params);
  const orderSql = getOrderBySql(params.sort);

  const countRow = await db
    .prepare(`SELECT COUNT(*) as total FROM smartphones s ${whereSql}`)
    .bind(...bindings)
    .first<{ total: number }>();

  const total = countRow?.total ?? 0;

  const rowsRes = await db
    .prepare(
      `SELECT s.* FROM smartphones s ${whereSql} ${orderSql} LIMIT ? OFFSET ?`
    )
    .bind(...bindings, limit, offset)
    .all<RawSmartphoneRow>();

  const rows = rowsRes.results ?? [];
  return {
    items: rows.map((r) => mapRow(r)),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getSmartphoneBySlug(slug: string): Promise<{
  smartphone: SmartphoneRecord | null;
  similar: SmartphoneRecord[];
}> {
  const db = await getDB();
  if (!db) return getFallbackSmartphoneBySlug(slug);

  const row = await db
    .prepare("SELECT * FROM smartphones WHERE slug = ?")
    .bind(slug)
    .first<RawSmartphoneRow>();

  if (!row) return { smartphone: null, similar: [] };

  const variantsRes = await db
    .prepare(
      "SELECT * FROM smartphone_variants WHERE smartphone_id = ? ORDER BY price ASC"
    )
    .bind(row.id)
    .all<SmartphoneVariant>();

  const minPrice = Math.round(row.price * 0.72);
  const maxPrice = Math.round(row.price * 1.28);

  const cat = row.category === "keypad" ? "keypad" : "smartphone";
  const similarRes = await db
    .prepare(
      `SELECT * FROM smartphones
       WHERE id != ?
         AND category = ?
         AND (brand_slug = ? OR (price >= ? AND price <= ?))
       ORDER BY (CASE WHEN brand_slug = ? THEN 0 ELSE 1 END), ABS(price - ?) ASC
       LIMIT 4`
    )
    .bind(row.id, cat, row.brand_slug, minPrice, maxPrice, row.brand_slug, row.price)
    .all<RawSmartphoneRow>();

  return {
    smartphone: mapRow(row, variantsRes.results ?? []),
    similar: (similarRes.results ?? []).map((r) => mapRow(r)),
  };
}

export async function getSmartphoneById(
  id: string
): Promise<SmartphoneRecord | null> {
  const db = await getDB();
  if (!db) return getFallbackSmartphoneById(id);

  const row = await db
    .prepare("SELECT * FROM smartphones WHERE id = ?")
    .bind(id)
    .first<RawSmartphoneRow>();
  if (!row) return null;

  const variantsRes = await db
    .prepare(
      "SELECT * FROM smartphone_variants WHERE smartphone_id = ? ORDER BY price ASC"
    )
    .bind(row.id)
    .all<SmartphoneVariant>();

  return mapRow(row, variantsRes.results ?? []);
}

export async function getHomepageSmartphones(): Promise<{
  latestArrivals: SmartphoneRecord[];
  popularSmartphones: SmartphoneRecord[];
  bestDeals: SmartphoneRecord[];
  featuredPhones: SmartphoneRecord[];
  keypadPhones: SmartphoneRecord[];
}> {
  const db = await getDB();
  if (!db) {
    return getFallbackHomepageSmartphones();
  }

  const [latestRes, popularRes, dealsRes, featuredRes, keypadRes] =
    await Promise.all([
      db
        .prepare(
          "SELECT * FROM smartphones WHERE category = 'smartphone' AND latest_arrival = 1 ORDER BY launch_date DESC, popular_score DESC LIMIT 8"
        )
        .all<RawSmartphoneRow>(),
      db
        .prepare(
          "SELECT * FROM smartphones WHERE category = 'smartphone' ORDER BY popular_score DESC, launch_date DESC LIMIT 8"
        )
        .all<RawSmartphoneRow>(),
      db
        .prepare(
          "SELECT * FROM smartphones WHERE category = 'smartphone' AND (best_deal = 1 OR discount > 0) ORDER BY discount DESC, popular_score DESC LIMIT 8"
        )
        .all<RawSmartphoneRow>(),
      db
        .prepare(
          "SELECT * FROM smartphones WHERE category = 'smartphone' AND featured = 1 ORDER BY popular_score DESC, launch_date DESC LIMIT 8"
        )
        .all<RawSmartphoneRow>(),
      db
        .prepare(
          "SELECT * FROM smartphones WHERE category = 'keypad' ORDER BY popular_score DESC, launch_date DESC LIMIT 8"
        )
        .all<RawSmartphoneRow>(),
    ]);

  return {
    latestArrivals: (latestRes.results ?? []).map((r) => mapRow(r)),
    popularSmartphones: (popularRes.results ?? []).map((r) => mapRow(r)),
    bestDeals: (dealsRes.results ?? []).map((r) => mapRow(r)),
    featuredPhones: (featuredRes.results ?? []).map((r) => mapRow(r)),
    keypadPhones: (keypadRes.results ?? []).map((r) => mapRow(r)),
  };
}

export async function getBrandCounts(): Promise<Record<BrandSlug, number>> {
  const counts = Object.fromEntries(
    BRAND_ORDER.map((b) => [b, 0])
  ) as Record<BrandSlug, number>;

  const db = await getDB();
  if (!db) return getFallbackBrandCounts();

  const res = await db
    .prepare(
      "SELECT brand_slug, COUNT(*) as cnt FROM smartphones GROUP BY brand_slug"
    )
    .all<{ brand_slug: string; cnt: number }>();

  for (const row of res.results ?? []) {
    if (row.brand_slug in counts) {
      counts[row.brand_slug as BrandSlug] = row.cnt;
    }
  }
  return counts;
}

export interface SmartphoneUpsertInput {
  category?: PhoneCategory;
  brand: string;
  brand_slug: BrandSlug;
  model: string;
  slug: string;
  series: string;
  description: string;
  images: string[];
  price: number;
  mrp: number;
  discount?: number;
  price_note?: string;
  ram: string;
  storage: string;
  colours: SmartphoneColour[];
  display: string;
  processor: string;
  rear_camera: string;
  front_camera: string;
  battery: string;
  battery_mah: number;
  camera_mp: number;
  network: string;
  is_5g: boolean;
  operating_system: string;
  availability: AvailabilityStatus;
  featured: boolean;
  latest_arrival: boolean;
  best_deal?: boolean;
  popular_score?: number;
  launch_date: string;
  key_features: string[];
  variants?: Omit<SmartphoneVariant, "id" | "smartphone_id">[];
}

function computeDiscount(price: number, mrp: number, explicit?: number): number {
  if (typeof explicit === "number" && explicit >= 0) return explicit;
  if (mrp > price && mrp > 0) {
    return Math.round(((mrp - price) / mrp) * 100);
  }
  return 0;
}

export async function createSmartphone(
  input: SmartphoneUpsertInput
): Promise<SmartphoneRecord> {
  const db = await getDB();
  if (!db) throw new Error("D1 database binding is not available.");

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const discount = computeDiscount(input.price, input.mrp, input.discount);

  await db
    .prepare(
      `INSERT INTO smartphones (
        id, category, brand, brand_slug, model, slug, series, description, images,
        price, mrp, discount, price_note, ram, storage, colours, display,
        processor, rear_camera, front_camera, battery, battery_mah, camera_mp,
        network, is_5g, operating_system, availability, featured, latest_arrival,
        best_deal, popular_score, launch_date, key_features, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      id,
      input.category === "keypad" ? "keypad" : "smartphone",
      input.brand,
      input.brand_slug,
      input.model,
      input.slug,
      input.series,
      input.description,
      JSON.stringify(input.images),
      input.price,
      input.mrp,
      discount,
      input.price_note ||
        "Official Indian MRP / Launch Price — Confirm Live Store Offer on WhatsApp",
      input.ram,
      input.storage,
      JSON.stringify(input.colours),
      input.display,
      input.processor,
      input.rear_camera,
      input.front_camera,
      input.battery,
      input.battery_mah,
      input.camera_mp,
      input.network,
      input.is_5g ? 1 : 0,
      input.operating_system,
      input.availability,
      input.featured ? 1 : 0,
      input.latest_arrival ? 1 : 0,
      input.best_deal ? 1 : 0,
      input.popular_score ?? 60,
      input.launch_date,
      JSON.stringify(input.key_features),
      now,
      now
    )
    .run();

  if (input.variants && input.variants.length > 0) {
    for (const v of input.variants) {
      await db
        .prepare(
          `INSERT INTO smartphone_variants (
            id, smartphone_id, ram, storage, colour, colour_hex, price, mrp, discount, availability
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          crypto.randomUUID(),
          id,
          v.ram,
          v.storage,
          v.colour,
          v.colour_hex,
          v.price,
          v.mrp,
          computeDiscount(v.price, v.mrp, v.discount),
          v.availability
        )
        .run();
    }
  }

  const created = await getSmartphoneById(id);
  if (!created) throw new Error("Failed to reload created smartphone.");
  return created;
}

export async function updateSmartphone(
  id: string,
  input: SmartphoneUpsertInput
): Promise<SmartphoneRecord | null> {
  const db = await getDB();
  if (!db) throw new Error("D1 database binding is not available.");

  const existing = await getSmartphoneById(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  const discount = computeDiscount(input.price, input.mrp, input.discount);

  await db
    .prepare(
      `UPDATE smartphones SET
        category = ?, brand = ?, brand_slug = ?, model = ?, slug = ?, series = ?,
        description = ?, images = ?, price = ?, mrp = ?, discount = ?,
        price_note = ?, ram = ?, storage = ?, colours = ?, display = ?,
        processor = ?, rear_camera = ?, front_camera = ?, battery = ?,
        battery_mah = ?, camera_mp = ?, network = ?, is_5g = ?,
        operating_system = ?, availability = ?, featured = ?, latest_arrival = ?,
        best_deal = ?, popular_score = ?, launch_date = ?, key_features = ?,
        updated_at = ?
      WHERE id = ?`
    )
    .bind(
      input.category === "keypad" ? "keypad" : "smartphone",
      input.brand,
      input.brand_slug,
      input.model,
      input.slug,
      input.series,
      input.description,
      JSON.stringify(input.images),
      input.price,
      input.mrp,
      discount,
      input.price_note || existing.price_note,
      input.ram,
      input.storage,
      JSON.stringify(input.colours),
      input.display,
      input.processor,
      input.rear_camera,
      input.front_camera,
      input.battery,
      input.battery_mah,
      input.camera_mp,
      input.network,
      input.is_5g ? 1 : 0,
      input.operating_system,
      input.availability,
      input.featured ? 1 : 0,
      input.latest_arrival ? 1 : 0,
      input.best_deal ? 1 : 0,
      input.popular_score ?? existing.popular_score,
      input.launch_date,
      JSON.stringify(input.key_features),
      now,
      id
    )
    .run();

  if (input.variants) {
    await db
      .prepare("DELETE FROM smartphone_variants WHERE smartphone_id = ?")
      .bind(id)
      .run();

    for (const v of input.variants) {
      await db
        .prepare(
          `INSERT INTO smartphone_variants (
            id, smartphone_id, ram, storage, colour, colour_hex, price, mrp, discount, availability
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          crypto.randomUUID(),
          id,
          v.ram,
          v.storage,
          v.colour,
          v.colour_hex,
          v.price,
          v.mrp,
          computeDiscount(v.price, v.mrp, v.discount),
          v.availability
        )
        .run();
    }
  }

  return getSmartphoneById(id);
}

export async function deleteSmartphone(id: string): Promise<boolean> {
  const db = await getDB();
  if (!db) throw new Error("D1 database binding is not available.");

  const res = await db
    .prepare("DELETE FROM smartphones WHERE id = ?")
    .bind(id)
    .run();

  return (res.meta?.changes ?? 0) > 0;
}
