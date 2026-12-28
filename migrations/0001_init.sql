-- Vinayak Mobile Smartphone Catalogue Schema (Cloudflare D1 / SQLite)

CREATE TABLE IF NOT EXISTS smartphones (
  id TEXT PRIMARY KEY,
  brand TEXT NOT NULL,
  brand_slug TEXT NOT NULL,
  model TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  series TEXT NOT NULL,
  description TEXT NOT NULL,
  images TEXT NOT NULL DEFAULT '[]',
  price INTEGER NOT NULL,
  mrp INTEGER NOT NULL,
  discount INTEGER NOT NULL DEFAULT 0,
  price_note TEXT NOT NULL DEFAULT 'Official Indian MRP / Launch Price — Confirm Live Store Offer on WhatsApp',
  ram TEXT NOT NULL,
  storage TEXT NOT NULL,
  colours TEXT NOT NULL DEFAULT '[]',
  display TEXT NOT NULL,
  processor TEXT NOT NULL,
  rear_camera TEXT NOT NULL,
  front_camera TEXT NOT NULL,
  battery TEXT NOT NULL,
  battery_mah INTEGER NOT NULL DEFAULT 5000,
  camera_mp INTEGER NOT NULL DEFAULT 50,
  network TEXT NOT NULL,
  is_5g INTEGER NOT NULL DEFAULT 1,
  operating_system TEXT NOT NULL,
  availability TEXT NOT NULL DEFAULT 'CHECK_STORE',
  featured INTEGER NOT NULL DEFAULT 0,
  latest_arrival INTEGER NOT NULL DEFAULT 0,
  best_deal INTEGER NOT NULL DEFAULT 0,
  popular_score INTEGER NOT NULL DEFAULT 50,
  launch_date TEXT NOT NULL,
  key_features TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_smartphones_brand_slug ON smartphones(brand_slug);
CREATE INDEX IF NOT EXISTS idx_smartphones_price ON smartphones(price);
CREATE INDEX IF NOT EXISTS idx_smartphones_launch_date ON smartphones(launch_date);
CREATE INDEX IF NOT EXISTS idx_smartphones_featured ON smartphones(featured);
CREATE INDEX IF NOT EXISTS idx_smartphones_latest ON smartphones(latest_arrival);

CREATE TABLE IF NOT EXISTS smartphone_variants (
  id TEXT PRIMARY KEY,
  smartphone_id TEXT NOT NULL,
  ram TEXT NOT NULL,
  storage TEXT NOT NULL,
  colour TEXT NOT NULL,
  colour_hex TEXT NOT NULL DEFAULT '#171717',
  price INTEGER NOT NULL,
  mrp INTEGER NOT NULL,
  discount INTEGER NOT NULL DEFAULT 0,
  availability TEXT NOT NULL DEFAULT 'CHECK_STORE',
  FOREIGN KEY (smartphone_id) REFERENCES smartphones(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_variants_smartphone_id ON smartphone_variants(smartphone_id);
CREATE INDEX IF NOT EXISTS idx_variants_ram_storage ON smartphone_variants(ram, storage);

CREATE TABLE IF NOT EXISTS media_assets (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  data_base64 TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);
