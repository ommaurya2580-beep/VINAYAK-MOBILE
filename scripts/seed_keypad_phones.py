import json
import os
import re
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone

sys.path.append(os.path.dirname(__file__))
from fetch_and_seed import IMG_DIR, download_url, sql_str

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SQL_PATH = os.path.join(ROOT_DIR, "migrations", "0003_add_keypad_phones.sql")

KEYPAD_MODELS = [
    # ================= NOKIA (10) =================
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "105 Classic (2023)", "series": "Classic Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-105-2023",
        "price": 999, "mrp": 1299, "ram": "4MB", "storage": "4MB",
        "colours": [("Charcoal", "#2A2C2F"), ("Cyan", "#1E88E5")],
        "display": "1.77-inch QQVGA Color Display", "processor": "Unisoc 6531F",
        "rear_camera": "No Camera (UPI Built-In)", "front_camera": "None",
        "battery": "800 mAh Removable, Built-in UPI", "battery_mah": 800, "camera_mp": 0, "is_5g": False,
        "os": "Series 30+ (UPI Ready)", "featured": True, "latest": False, "best_deal": True, "pop": 98, "launch": "2023-10-18",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "105 (2024)", "series": "Classic Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-105-2024",
        "price": 1299, "mrp": 1599, "ram": "4MB", "storage": "4MB",
        "colours": [("Charcoal", "#2A2C2F"), ("Purple", "#6E4B8A"), ("Blue", "#2E5A92")],
        "display": "2.0-inch QQVGA Display", "processor": "Unisoc 6531F",
        "rear_camera": "No Camera (Torch + Wireless FM)", "front_camera": "None",
        "battery": "1000 mAh Removable", "battery_mah": 1000, "camera_mp": 0, "is_5g": False,
        "os": "Series 30+", "featured": True, "latest": True, "best_deal": False, "pop": 95, "launch": "2024-06-12",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "106 (2023)", "series": "Classic Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-106-2023",
        "price": 1349, "mrp": 1699, "ram": "4MB", "storage": "4MB",
        "colours": [("Charcoal", "#2A2C2F"), ("Terracotta Red", "#B23B3B"), ("Cyan", "#1E88E5")],
        "display": "1.8-inch QQVGA Display", "processor": "Unisoc 6531F",
        "rear_camera": "MP3 Player + Wireless FM Radio", "front_camera": "None",
        "battery": "1000 mAh Removable", "battery_mah": 1000, "camera_mp": 0, "is_5g": False,
        "os": "Series 30+ (UPI & MP3)", "featured": False, "latest": False, "best_deal": True, "pop": 89, "launch": "2023-05-05",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "106 4G (2023)", "series": "4G Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-106-4g-2023",
        "price": 2199, "mrp": 2599, "ram": "48MB", "storage": "128MB",
        "colours": [("Charcoal", "#2A2C2F"), ("Dark Blue", "#1D3C6A")],
        "display": "1.8-inch QQVGA IPS Display", "processor": "Unisoc T107 4G VoLTE",
        "rear_camera": "UPI Scan & Pay + Cloud Apps", "front_camera": "None",
        "battery": "1450 mAh Removable", "battery_mah": 1450, "camera_mp": 0, "is_5g": False,
        "os": "Series 30+ 4G VoLTE", "featured": True, "latest": False, "best_deal": True, "pop": 92, "launch": "2023-05-05",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "110 (2023)", "series": "Classic Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-110-2023",
        "price": 1549, "mrp": 1999, "ram": "4MB", "storage": "4MB",
        "colours": [("Charcoal", "#2A2C2F"), ("Cloudy Purple", "#8E7FA8")],
        "display": "1.8-inch QQVGA Display", "processor": "Unisoc 6531F",
        "rear_camera": "QVGA Camera + Auto Call Recording", "front_camera": "None",
        "battery": "1000 mAh Removable", "battery_mah": 1000, "camera_mp": 1, "is_5g": False,
        "os": "Series 30+ (UPI Ready)", "featured": False, "latest": False, "best_deal": True, "pop": 87, "launch": "2023-05-05",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "110 4G (2023)", "series": "4G Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-110-4g-2023",
        "price": 2499, "mrp": 2999, "ram": "48MB", "storage": "128MB",
        "colours": [("Midnight Blue", "#23395B"), ("Arctic Purple", "#9B89B3")],
        "display": "1.8-inch QQVGA Display", "processor": "Unisoc T107 4G VoLTE",
        "rear_camera": "QVGA Camera + HD Voice Calling", "front_camera": "None",
        "battery": "1450 mAh Removable", "battery_mah": 1450, "camera_mp": 1, "is_5g": False,
        "os": "Series 30+ 4G VoLTE", "featured": True, "latest": False, "best_deal": True, "pop": 94, "launch": "2023-05-05",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "150 (2023)", "series": "Music & Premium Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-150-2023",
        "price": 2699, "mrp": 3199, "ram": "4MB", "storage": "4MB (MicroSD up to 32GB)",
        "colours": [("Charcoal", "#2A2C2F"), ("Cyan", "#1E88E5"), ("Red", "#B23B3B")],
        "display": "2.4-inch QVGA Display", "processor": "MediaTek MT6261D",
        "rear_camera": "VGA Camera with Flash", "front_camera": "None",
        "battery": "1450 mAh Removable, MP3 & Wireless FM", "battery_mah": 1450, "camera_mp": 1, "is_5g": False,
        "os": "Series 30+", "featured": True, "latest": False, "best_deal": False, "pop": 91, "launch": "2023-08-18",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "215 4G (2024)", "series": "4G Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-215-4g-2024",
        "price": 3299, "mrp": 3699, "ram": "64MB", "storage": "128MB",
        "colours": [("Black", "#232528"), ("Dark Blue", "#1F3B68"), ("Peach", "#E7A188")],
        "display": "2.8-inch QVGA IPS Display", "processor": "Unisoc T107 4G",
        "rear_camera": "Cloud Apps & YouTube Shorts Ready", "front_camera": "None",
        "battery": "1450 mAh USB-C Removable", "battery_mah": 1450, "camera_mp": 0, "is_5g": False,
        "os": "Series 30+ 4G VoLTE", "featured": True, "latest": True, "best_deal": False, "pop": 90, "launch": "2024-04-30",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "2660 Flip 4G", "series": "Flip 4G Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-2660-flip",
        "price": 4499, "mrp": 5899, "ram": "48MB", "storage": "128MB",
        "colours": [("Black", "#232528"), ("Lush Green", "#3D705F"), ("Pop Pink", "#D6608A")],
        "display": "2.8-inch Main + 1.77-inch External Clamshell", "processor": "Unisoc T107 4G VoLTE",
        "rear_camera": "0.3MP Camera with LED Flash + Emergency Button", "front_camera": "None",
        "battery": "1450 mAh Removable (Big Keys + Charging Cradle)", "battery_mah": 1450, "camera_mp": 1, "is_5g": False,
        "os": "Series 30+ 4G", "featured": True, "latest": False, "best_deal": True, "pop": 96, "launch": "2022-08-12",
    },
    {
        "brand": "Nokia", "brand_slug": "nokia", "model": "6310 (2024)", "series": "Classic Keypad",
        "gsm_brand": "nokia", "gsm_slug": "nokia-6310-2024",
        "price": 3299, "mrp": 3799, "ram": "8MB", "storage": "16MB",
        "colours": [("Charcoal", "#2A2C2F"), ("Dark Green", "#2B5648")],
        "display": "2.8-inch Curved Screen Display", "processor": "Unisoc 6531F",
        "rear_camera": "0.3MP VGA Camera with Flash", "front_camera": "None",
        "battery": "1450 mAh USB-C (27 Days Standby)", "battery_mah": 1450, "camera_mp": 1, "is_5g": False,
        "os": "Series 30+", "featured": False, "latest": True, "best_deal": False, "pop": 85, "launch": "2024-04-11",
    },

    # ================= ITEL (6) =================
    {
        "brand": "itel", "brand_slug": "itel", "model": "it2175P Pro", "series": "Value Keypad",
        "gsm_brand": "itel", "gsm_slug": "itel-it2175p",
        "price": 949, "mrp": 1199, "ram": "4MB", "storage": "4MB",
        "colours": [("Black", "#232528"), ("Deep Blue", "#254572")],
        "display": "2.0-inch Bright Display", "processor": "SC6531E",
        "rear_camera": "0.3MP Camera + King Voice Support", "front_camera": "None",
        "battery": "1200 mAh Big Battery + Super Battery Mode", "battery_mah": 1200, "camera_mp": 1, "is_5g": False,
        "os": "RTOS (8 Regional Languages)", "featured": True, "latest": False, "best_deal": True, "pop": 93, "launch": "2024-02-10",
    },
    {
        "brand": "itel", "brand_slug": "itel", "model": "Power 120", "series": "Power Battery Series",
        "gsm_brand": "itel", "gsm_slug": "itel-power-120",
        "price": 1249, "mrp": 1499, "ram": "4MB", "storage": "4MB",
        "colours": [("Deep Blue", "#254572"), ("Dark Grey", "#4D5055")],
        "display": "2.0-inch Display", "processor": "SC6531E",
        "rear_camera": "VGA Camera + Big LED Torch", "front_camera": "None",
        "battery": "2500 mAh Mega Battery (Up to 15 Days Backup)", "battery_mah": 2500, "camera_mp": 1, "is_5g": False,
        "os": "RTOS (King Voice)", "featured": True, "latest": True, "best_deal": True, "pop": 91, "launch": "2024-07-05",
    },
    {
        "brand": "itel", "brand_slug": "itel", "model": "Muzik 110", "series": "Muzik Series",
        "gsm_brand": "itel", "gsm_slug": "itel-muzik-110",
        "price": 1099, "mrp": 1399, "ram": "4MB", "storage": "4MB",
        "colours": [("Black", "#232528"), ("Cyan Blue", "#2E7DB2")],
        "display": "1.8-inch Display", "processor": "SC6531E",
        "rear_camera": "0.3MP Camera + Loud Boom Speaker", "front_camera": "None",
        "battery": "1000 mAh (Wireless FM with Recording)", "battery_mah": 1000, "camera_mp": 1, "is_5g": False,
        "os": "RTOS (Auto Call Recorder)", "featured": False, "latest": False, "best_deal": True, "pop": 88, "launch": "2024-01-20",
    },
    {
        "brand": "itel", "brand_slug": "itel", "model": "it5027", "series": "Big Screen Keypad",
        "gsm_brand": "itel", "gsm_slug": "itel-it5027",
        "price": 1199, "mrp": 1449, "ram": "4MB", "storage": "4MB",
        "colours": [("Black", "#232528"), ("Light Green", "#77A88E"), ("Blue", "#3B6296")],
        "display": "2.4-inch Big QQVGA Display", "processor": "SC6531E",
        "rear_camera": "0.3MP Camera + King Voice", "front_camera": "None",
        "battery": "1200 mAh Type-C Charging", "battery_mah": 1200, "camera_mp": 1, "is_5g": False,
        "os": "RTOS (Type-C & Auto Call Recording)", "featured": False, "latest": True, "best_deal": True, "pop": 90, "launch": "2024-05-15",
    },
    {
        "brand": "itel", "brand_slug": "itel", "model": "Ace 2 Power", "series": "Ace Series",
        "gsm_brand": "itel", "gsm_slug": "itel-ace-2-power",
        "price": 1049, "mrp": 1299, "ram": "4MB", "storage": "4MB",
        "colours": [("Blue", "#2E5A92"), ("Dark Green", "#2B5648"), ("Black", "#232528")],
        "display": "1.8-inch Display", "processor": "SC6531E",
        "rear_camera": "No Camera + Big Vibration + Torch", "front_camera": "None",
        "battery": "2500 mAh Ultra Power Battery", "battery_mah": 2500, "camera_mp": 0, "is_5g": False,
        "os": "RTOS (King Voice)", "featured": False, "latest": True, "best_deal": True, "pop": 89, "launch": "2024-06-18",
    },
    {
        "brand": "itel", "brand_slug": "itel", "model": "Super Guru 4G", "series": "Super Guru 4G",
        "gsm_brand": "itel", "gsm_slug": "itel-super-guru-4g",
        "price": 1799, "mrp": 2199, "ram": "64MB", "storage": "128MB",
        "colours": [("Black", "#232528"), ("Dark Blue", "#1D3C6A"), ("Green", "#2E6A52")],
        "display": "2.0-inch Display (Cloud YouTube Shorts)", "processor": "Unisoc T107 4G VoLTE",
        "rear_camera": "VGA Camera (Scan & Pay UPI Support)", "front_camera": "None",
        "battery": "1000 mAh Dual 4G SIM", "battery_mah": 1000, "camera_mp": 1, "is_5g": False,
        "os": "Mocor RTOS 4G", "featured": True, "latest": True, "best_deal": True, "pop": 94, "launch": "2024-04-22",
    },

    # ================= LAVA (5) =================
    {
        "brand": "Lava", "brand_slug": "lava", "model": "A1 Josh (2024)", "series": "A-Series Keypad",
        "gsm_brand": "lava", "gsm_slug": "lava-a1-josh",
        "price": 1049, "mrp": 1349, "ram": "4MB", "storage": "4MB",
        "colours": [("Black Blue", "#243554"), ("Rose Gold", "#D19C8B")],
        "display": "1.8-inch Polycarbonate Durable Display", "processor": "MTK6261D",
        "rear_camera": "0.3MP Camera + Instant Torch", "front_camera": "None",
        "battery": "1000 mAh (Auto Call Recording + 1 Yr Replacement)", "battery_mah": 1000, "camera_mp": 1, "is_5g": False,
        "os": "RTOS (22 Languages Read/Write)", "featured": True, "latest": True, "best_deal": True, "pop": 92, "launch": "2024-03-14",
    },
    {
        "brand": "Lava", "brand_slug": "lava", "model": "A3 Vibe", "series": "A-Series Keypad",
        "gsm_brand": "lava", "gsm_slug": "lava-a3-vibe",
        "price": 1199, "mrp": 1499, "ram": "4MB", "storage": "4MB",
        "colours": [("Blue", "#2E5A92"), ("Grey", "#55585C")],
        "display": "1.8-inch Display", "processor": "MTK6261D",
        "rear_camera": "VGA Camera + Super Torch", "front_camera": "None",
        "battery": "1750 mAh Super Battery (Auto Call Recording)", "battery_mah": 1750, "camera_mp": 1, "is_5g": False,
        "os": "RTOS (Wireless FM + Recording)", "featured": False, "latest": False, "best_deal": True, "pop": 87, "launch": "2024-01-10",
    },
    {
        "brand": "Lava", "brand_slug": "lava", "model": "Hero 600i", "series": "Hero Series",
        "gsm_brand": "lava", "gsm_slug": "lava-hero-600i",
        "price": 949, "mrp": 1149, "ram": "4MB", "storage": "4MB",
        "colours": [("Black Green", "#2A473E"), ("Midnight Blue", "#23395B")],
        "display": "1.8-inch Bright Display", "processor": "Spreadtrum 6531E",
        "rear_camera": "No Camera + Dual SIM", "front_camera": "None",
        "battery": "620 mAh Compact Light Body", "battery_mah": 620, "camera_mp": 0, "is_5g": False,
        "os": "RTOS (Auto Call Recording)", "featured": False, "latest": False, "best_deal": True, "pop": 83, "launch": "2023-08-05",
    },
    {
        "brand": "Lava", "brand_slug": "lava", "model": "Gem Power", "series": "Gem Series",
        "gsm_brand": "lava", "gsm_slug": "lava-gem-power",
        "price": 1599, "mrp": 1999, "ram": "4MB", "storage": "4MB",
        "colours": [("Black Gold", "#9B7B3C"), ("Blue", "#2E5A92")],
        "display": "2.8-inch Big Display", "processor": "MTK6261D",
        "rear_camera": "1.3MP Camera + Stereo Sound", "front_camera": "None",
        "battery": "2575 mAh Dual SIM Big Battery", "battery_mah": 2575, "camera_mp": 1, "is_5g": False,
        "os": "RTOS (Auto Call Recording + Number Talker)", "featured": True, "latest": False, "best_deal": True, "pop": 90, "launch": "2023-11-12",
    },
    {
        "brand": "Lava", "brand_slug": "lava", "model": "A7 Star", "series": "A-Series Keypad",
        "gsm_brand": "lava", "gsm_slug": "lava-a7-star",
        "price": 1449, "mrp": 1799, "ram": "4MB", "storage": "4MB",
        "colours": [("Metallic Blue", "#2E5A92"), ("Metallic Grey", "#6C7076")],
        "display": "2.4-inch Display", "processor": "MTK6261D",
        "rear_camera": "0.3MP Camera with Flash", "front_camera": "None",
        "battery": "1800 mAh Removable (6 Days Backup)", "battery_mah": 1800, "camera_mp": 1, "is_5g": False,
        "os": "RTOS (22 Languages + Wireless FM)", "featured": False, "latest": True, "best_deal": True, "pop": 86, "launch": "2024-04-01",
    },

    # ================= JIO (4) =================
    {
        "brand": "Jio", "brand_slug": "jio", "model": "JioBharat V2 4G", "series": "JioBharat 4G",
        "gsm_brand": "jio", "gsm_slug": "jio-jiobharat-v2",
        "price": 999, "mrp": 1499, "ram": "512MB", "storage": "4GB",
        "colours": [("Ash Blue", "#3D5A80"), ("Fiery Red", "#C90012")],
        "display": "1.77-inch TFT Display", "processor": "Qualcomm / ASR 4G VoLTE",
        "rear_camera": "0.3MP VGA (JioPay UPI Soundbox + JioTV)", "front_camera": "None",
        "battery": "1000 mAh (Supports JioBharat ₹123 Plans)", "battery_mah": 1000, "camera_mp": 1, "is_5g": False,
        "os": "ThreadX RTOS (JioCinema, JioSaavn, JioPay)", "featured": True, "latest": False, "best_deal": True, "pop": 97, "launch": "2023-07-07",
    },
    {
        "brand": "Jio", "brand_slug": "jio", "model": "JioBharat B1 4G", "series": "JioBharat 4G",
        "gsm_brand": "jio", "gsm_slug": "jio-jiobharat-b1",
        "price": 1299, "mrp": 1699, "ram": "512MB", "storage": "4GB",
        "colours": [("Black", "#232528"), ("Blue", "#2E5A92")],
        "display": "2.4-inch Big Display", "processor": "4G VoLTE Chipset",
        "rear_camera": "0.3MP Camera + JioPay UPI", "front_camera": "None",
        "battery": "2000 mAh Big Battery", "battery_mah": 2000, "camera_mp": 1, "is_5g": False,
        "os": "ThreadX RTOS (JioTV, JioCinema, UPI)", "featured": True, "latest": False, "best_deal": True, "pop": 95, "launch": "2023-10-12",
    },
    {
        "brand": "Jio", "brand_slug": "jio", "model": "JioBharat K1 Karbonn 4G", "series": "JioBharat 4G",
        "gsm_brand": "jio", "gsm_slug": "jio-jiobharat-k1",
        "price": 999, "mrp": 1499, "ram": "512MB", "storage": "4GB",
        "colours": [("Grey Black", "#4D5055"), ("Red Black", "#9E2A3B")],
        "display": "1.77-inch TFT Display", "processor": "4G VoLTE Chipset",
        "rear_camera": "0.3MP Camera + UPI Payments", "front_camera": "None",
        "battery": "1000 mAh Removable", "battery_mah": 1000, "camera_mp": 1, "is_5g": False,
        "os": "ThreadX RTOS (23 Indian Languages)", "featured": False, "latest": False, "best_deal": True, "pop": 91, "launch": "2023-07-07",
    },
    {
        "brand": "Jio", "brand_slug": "jio", "model": "JioPhone Prima 2 4G", "series": "JioPhone Prima",
        "gsm_brand": "jio", "gsm_slug": "jio-jiophone-prima-2",
        "price": 2799, "mrp": 3299, "ram": "512MB", "storage": "4GB",
        "colours": [("Luxe Blue", "#234978")],
        "display": "2.4-inch Curved TFT Screen", "processor": "Qualcomm Snapdragon 4G",
        "rear_camera": "0.3MP Rear + Direct Video Call Front Cam", "front_camera": "0.3MP Video Call",
        "battery": "2000 mAh (YouTube, WhatsApp, JioPay UPI)", "battery_mah": 2000, "camera_mp": 1, "is_5g": False,
        "os": "KaiOS 2.5.3 (Google Assistant, WhatsApp, YouTube)", "featured": True, "latest": True, "best_deal": True, "pop": 96, "launch": "2024-09-09",
    },
]


def make_keypad_slug(brand_slug: str, model: str) -> str:
    raw = f"{brand_slug} {model}".lower().replace("+", "-plus")
    if brand_slug == "jio" and "jio" in model.lower():
        raw = model.lower().replace("+", "-plus")
    raw = re.sub(r"[^a-z0-9]+", "-", raw)
    return raw.strip("-")


def fetch_one(item: dict) -> tuple[str, list[str]]:
    slug = make_keypad_slug(item["brand_slug"], item["model"])
    gsm_b = item["gsm_brand"]
    gsm_s = item["gsm_slug"]
    saved: list[str] = []
    for idx, suffix in enumerate(["-1.jpg", "-2.jpg"], start=1):
        fname = f"{slug}-{idx}.jpg"
        out_path = os.path.join(IMG_DIR, fname)
        if os.path.exists(out_path) and os.path.getsize(out_path) >= 3000:
            saved.append(f"/images/phones/{fname}")
            continue
        url = f"https://fdn2.gsmarena.com/vv/pics/{gsm_b}/{gsm_s}{suffix}"
        data = download_url(url)
        if data:
            with open(out_path, "wb") as f:
                f.write(data)
            saved.append(f"/images/phones/{fname}")
    return slug, saved


def main():
    print(f"Fetching verified keypad phone images ({len(KEYPAD_MODELS)} models)...")
    img_map: dict[str, list[str]] = {}
    with ThreadPoolExecutor(max_workers=8) as pool:
        futs = {pool.submit(fetch_one, m): m for m in KEYPAD_MODELS}
        for f in as_completed(futs):
            slug, imgs = f.result()
            img_map[slug] = imgs
            print(f"  {slug}: {len(imgs)} image(s)")

    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    lines = [
        "-- Vinayak Mobile Keypad / Feature Phones Migration + Seed (25 verified models)",
        "ALTER TABLE smartphones ADD COLUMN category TEXT NOT NULL DEFAULT 'smartphone';",
        "CREATE INDEX IF NOT EXISTS idx_smartphones_category ON smartphones(category);",
        "",
    ]

    for m in KEYPAD_MODELS:
        slug = make_keypad_slug(m["brand_slug"], m["model"])
        phone_id = f"keypad-{slug}"
        price = int(m["price"])
        mrp = int(m["mrp"])
        discount = round((mrp - price) * 100 / mrp) if mrp > price > 0 else 0
        imgs = img_map.get(slug, [])
        colours = [{"name": c[0], "hex": c[1]} for c in m["colours"]]
        network = "4G VoLTE, Dual SIM, FM Radio" if "4G" in m["model"] or "4G" in m["os"] or "4G" in m["series"] else "2G Dual SIM, FM Radio, Bluetooth"
        description = (
            f"{m['brand']} {m['model']} is a reliable Indian keypad phone with {m['display']}, "
            f"{m['battery']}, and {m['os']}. Available at Vinayak Mobile, Rampur (Jaunpur) "
            f"with genuine brand warranty."
        )
        key_features = [
            m["display"],
            f"Battery: {m['battery']}",
            f"Platform: {m['os']}",
            f"Connectivity: {network}",
        ]

        cols = (
            "id, category, brand, brand_slug, model, slug, series, description, images, price, mrp, discount, "
            "price_note, ram, storage, colours, display, processor, rear_camera, front_camera, battery, "
            "battery_mah, camera_mp, network, is_5g, operating_system, availability, featured, "
            "latest_arrival, best_deal, popular_score, launch_date, key_features, created_at, updated_at"
        )
        vals = ", ".join(
            [
                sql_str(phone_id),
                sql_str("keypad"),
                sql_str(m["brand"]),
                sql_str(m["brand_slug"]),
                sql_str(m["model"]),
                sql_str(slug),
                sql_str(m["series"]),
                sql_str(description),
                sql_str(json.dumps(imgs)),
                str(price),
                str(mrp),
                str(discount),
                sql_str("Official Indian MRP / Reference Price — Confirm Store Offer on WhatsApp"),
                sql_str(m["ram"]),
                sql_str(m["storage"]),
                sql_str(json.dumps(colours)),
                sql_str(m["display"]),
                sql_str(m["processor"]),
                sql_str(m["rear_camera"]),
                sql_str(m["front_camera"]),
                sql_str(m["battery"]),
                str(int(m["battery_mah"])),
                str(int(m["camera_mp"])),
                sql_str(network),
                "0",
                sql_str(m["os"]),
                sql_str("CHECK_STORE"),
                "1" if m["featured"] else "0",
                "1" if m["latest"] else "0",
                "1" if m["best_deal"] else "0",
                str(int(m["pop"])),
                sql_str(m["launch"]),
                sql_str(json.dumps(key_features)),
                sql_str(now),
                sql_str(now),
            ]
        )
        lines.append(f"INSERT OR REPLACE INTO smartphones ({cols}) VALUES ({vals});")

        first_col = m["colours"][0] if m["colours"] else ("Black", "#171717")
        v_id = f"var-kp-{slug}-1"
        lines.append(
            "INSERT OR REPLACE INTO smartphone_variants (id, smartphone_id, ram, storage, colour, colour_hex, price, mrp, discount, availability) "
            f"VALUES ({sql_str(v_id)}, {sql_str(phone_id)}, {sql_str(m['ram'])}, {sql_str(m['storage'])}, "
            f"{sql_str(first_col[0])}, {sql_str(first_col[1])}, {price}, {mrp}, {discount}, 'CHECK_STORE');"
        )

    with open(SQL_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    print(f"Wrote {len(KEYPAD_MODELS)} keypad phones to {SQL_PATH}")


if __name__ == "__main__":
    main()
