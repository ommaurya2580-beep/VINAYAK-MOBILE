import json
import os
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone

sys.path.append(os.path.dirname(__file__))
from data_part1 import MODELS_PART1
from data_part2 import MODELS_PART2

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
IMG_DIR = os.path.join(ROOT_DIR, "public", "images", "phones")
SQL_PATH = os.path.join(ROOT_DIR, "migrations", "0002_seed_smartphones.sql")

os.makedirs(IMG_DIR, exist_ok=True)


def make_slug(brand: str, model: str) -> str:
    b_low = brand.strip().lower()
    m_low = model.strip().lower()
    if m_low.startswith(b_low + " ") or m_low.startswith(b_low + "-"):
        raw = m_low
    else:
        raw = f"{b_low} {m_low}"
    raw = raw.replace("+", "-plus")
    raw = re.sub(r"[^a-z0-9]+", "-", raw)
    return raw.strip("-")


def sql_str(value: str) -> str:
    return "'" + str(value).replace("'", "''") + "'"


def is_valid_image(data: bytes) -> bool:
    if len(data) < 3000:
        return False
    # JPEG, PNG, or WEBP magic bytes
    if data[:3] == b"\xff\xd8\xff":
        return True
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return True
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return True
    return False


def download_url(url: str) -> bytes | None:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "Referer": "https://www.gsmarena.com/",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            if resp.status != 200:
                return None
            data = resp.read()
            return data if is_valid_image(data) else None
    except Exception:
        return None


def search_gsmarena_bigpic(brand: str, model: str) -> tuple[str | None, str | None]:
    """Look up official GSM Arena slug via quick search when direct slug is non-standard."""
    import time
    import urllib.parse

    query = f"{brand} {model}".replace("5G", "").strip()
    search_url = "https://www.gsmarena.com/res.php3?sSearch=" + urllib.parse.quote(query)
    req = urllib.request.Request(
        search_url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
            "Referer": "https://www.gsmarena.com/",
        },
    )
    try:
        time.sleep(0.4)
        with urllib.request.urlopen(req, timeout=15) as resp:
            html = resp.read().decode("utf-8", "ignore")
        # Extract matching bigpic URL from search results
        matches = re.findall(r"https://fdn2\.gsmarena\.com/vv/bigpic/([a-z0-9_-]+)\.jpg", html)
        if matches:
            gsm_found = matches[0]
            return gsm_found, f"https://fdn2.gsmarena.com/vv/bigpic/{gsm_found}.jpg"
    except Exception:
        pass
    return None, None


def fetch_model_images(item: dict) -> tuple[str, list[str], str]:
    slug = make_slug(item["brand_slug"], item["model"])
    gsm_brand = item["gsm_brand"]
    gsm_slug = item["gsm_slug"]

    saved_paths: list[str] = []
    source_used = "none"

    # Try high-res studio shots (-1.jpg and -2.jpg)
    candidates = [
        (f"https://fdn2.gsmarena.com/vv/pics/{gsm_brand}/{gsm_slug}-1.jpg", f"{slug}-1.jpg", "pics-1"),
        (f"https://fdn2.gsmarena.com/vv/pics/{gsm_brand}/{gsm_slug}-2.jpg", f"{slug}-2.jpg", "pics-2"),
    ]

    for idx, (url, fname, tag) in enumerate(candidates):
        out_path = os.path.join(IMG_DIR, fname)
        if os.path.exists(out_path) and os.path.getsize(out_path) >= 3000:
            saved_paths.append(f"/images/phones/{fname}")
            if idx == 0:
                source_used = tag
            continue
        data = download_url(url)
        if data:
            with open(out_path, "wb") as f:
                f.write(data)
            saved_paths.append(f"/images/phones/{fname}")
            if idx == 0:
                source_used = tag

    # Try alternate naming patterns
    if not saved_paths:
        for alt in [f"{gsm_slug}-01.jpg", f"{gsm_slug}-0.jpg", f"{gsm_slug}-11.jpg", f"{gsm_slug}-5g-1.jpg"]:
            url = f"https://fdn2.gsmarena.com/vv/pics/{gsm_brand}/{alt}"
            data = download_url(url)
            if data:
                fname = f"{slug}-1.jpg"
                with open(os.path.join(IMG_DIR, fname), "wb") as f:
                    f.write(data)
                saved_paths.append(f"/images/phones/{fname}")
                source_used = "pics-alt"
                break

    # Fallback to clean white-background bigpic for that exact model slug
    if not saved_paths:
        url = f"https://fdn2.gsmarena.com/vv/bigpic/{gsm_slug}.jpg"
        data = download_url(url)
        if data:
            fname = f"{slug}-1.jpg"
            with open(os.path.join(IMG_DIR, fname), "wb") as f:
                f.write(data)
            saved_paths.append(f"/images/phones/{fname}")
            source_used = "bigpic"

    # Last resort: GSM Arena search page lookup to get exact bigpic/pics slug
    if not saved_paths:
        found_slug, big_url = search_gsmarena_bigpic(item["brand"], item["model"])
        if found_slug:
            # First try high-res pics with resolved slug
            for idx, suffix in enumerate(["-1.jpg", "-2.jpg"], start=1):
                pic_url = f"https://fdn2.gsmarena.com/vv/pics/{gsm_brand}/{found_slug}{suffix}"
                data = download_url(pic_url)
                if data:
                    fname = f"{slug}-{idx}.jpg"
                    with open(os.path.join(IMG_DIR, fname), "wb") as f:
                        f.write(data)
                    saved_paths.append(f"/images/phones/{fname}")
                    if idx == 1:
                        source_used = "search-pics"
            if not saved_paths and big_url:
                data = download_url(big_url)
                if data:
                    fname = f"{slug}-1.jpg"
                    with open(os.path.join(IMG_DIR, fname), "wb") as f:
                        f.write(data)
                    saved_paths.append(f"/images/phones/{fname}")
                    source_used = "search-bigpic"

    return slug, saved_paths, source_used


def main():
    all_models = MODELS_PART1 + MODELS_PART2
    seen_slugs = set()
    for m in all_models:
        s = make_slug(m["brand_slug"], m["model"])
        if s in seen_slugs:
            raise ValueError(f"Duplicate slug detected: {s}")
        seen_slugs.add(s)

    print(f"Fetching studio product images for {len(all_models)} verified smartphones...")
    images_map: dict[str, list[str]] = {}
    stats = {"pics-1": 0, "pics-alt": 0, "bigpic": 0, "none": 0}
    missing: list[str] = []

    with ThreadPoolExecutor(max_workers=12) as pool:
        future_map = {pool.submit(fetch_model_images, m): m for m in all_models}
        for fut in as_completed(future_map):
            m = future_map[fut]
            slug, paths, src = fut.result()
            images_map[slug] = paths
            stats[src] = stats.get(src, 0) + 1
            if not paths:
                missing.append(f"{slug} ({m['gsm_brand']}/{m['gsm_slug']})")

    print("Image fetch summary:", stats)
    if missing:
        print("Models without image (will use clean Vinayak Mobile placeholder):", missing)

    # Remove old test placeholder names if new -1.jpg versions exist
    for old_name in ["samsung-galaxy-s25-ultra.jpg", "apple-iphone-16-pro-max.jpg", "oneplus-13.jpg"]:
        old_p = os.path.join(IMG_DIR, old_name)
        if os.path.exists(old_p):
            os.remove(old_p)

    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    lines = [
        "-- Vinayak Mobile Verified Indian Smartphone Catalogue Seed (145 models)",
        "DELETE FROM smartphone_variants;",
        "DELETE FROM smartphones;",
        "",
    ]

    for m in all_models:
        slug = make_slug(m["brand_slug"], m["model"])
        phone_id = f"phone-{slug}"
        mrp = int(m["mrp"])
        price = int(m["price"])
        discount = round((mrp - price) * 100 / mrp) if mrp > price > 0 else 0
        imgs = images_map.get(slug, [])
        colours = [{"name": c[0], "hex": c[1]} for c in m["colours"]]
        network = "5G, Dual SIM, Wi-Fi, Bluetooth" if m["is_5g"] else "4G LTE, Dual SIM, Wi-Fi, Bluetooth"
        description = (
            f"{m['brand']} {m['model']} features a {m['display']} screen powered by the {m['processor']} "
            f"processor, {m['rear_camera']} rear camera system, {m['front_camera']} selfie camera, and "
            f"a {m['battery']} battery running {m['os']}. Enquire with Vinayak Mobile, Rampur (Jaunpur) "
            f"for live in-store offer pricing, exchange bonus, and EMI plans."
        )
        key_features = [
            m["display"],
            f"Processor: {m['processor']}",
            f"Rear Camera: {m['rear_camera']}",
            f"Battery: {m['battery']}",
            f"OS: {m['os']}",
        ]

        cols = (
            "id, brand, brand_slug, model, slug, series, description, images, price, mrp, discount, "
            "price_note, ram, storage, colours, display, processor, rear_camera, front_camera, battery, "
            "battery_mah, camera_mp, network, is_5g, operating_system, availability, featured, "
            "latest_arrival, best_deal, popular_score, launch_date, key_features, created_at, updated_at"
        )
        vals = ", ".join(
            [
                sql_str(phone_id),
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
                sql_str("Official Indian MRP / Launch Price — Confirm Live Store Offer on WhatsApp"),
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
                "1" if m["is_5g"] else "0",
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
        lines.append(f"INSERT INTO smartphones ({cols}) VALUES ({vals});")

        # Variants for each RAM/Storage x primary colour (and secondary colour entries cleanly)
        var_idx = 0
        variants = m.get("variants") or [(m["ram"], m["storage"], price, mrp)]
        first_colour = m["colours"][0] if m["colours"] else ("Standard", "#171717")
        for v_ram, v_storage, v_price, v_mrp in variants:
            var_idx += 1
            v_disc = round((v_mrp - v_price) * 100 / v_mrp) if v_mrp > v_price > 0 else 0
            v_id = f"var-{slug}-{var_idx}"
            lines.append(
                "INSERT INTO smartphone_variants (id, smartphone_id, ram, storage, colour, colour_hex, price, mrp, discount, availability) "
                f"VALUES ({sql_str(v_id)}, {sql_str(phone_id)}, {sql_str(v_ram)}, {sql_str(v_storage)}, "
                f"{sql_str(first_colour[0])}, {sql_str(first_colour[1])}, {int(v_price)}, {int(v_mrp)}, {int(v_disc)}, 'CHECK_STORE');"
            )

    with open(SQL_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    print(f"Wrote {len(all_models)} smartphones + variants to {SQL_PATH}")


if __name__ == "__main__":
    main()
