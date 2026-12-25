# DEMO DATA PLAN — VINAYAK MOBILE

> **CRITICAL DISCLAIMER:**  
> All products, prices, IMEI samples, stock quantities, repair estimates, and transactions defined in this plan are **DEMONSTRATION DATA ONLY**. They exist solely to showcase platform functionality during review and UAT. Every seeded demo record will carry `is_demo = true` in PostgreSQL and a visible `[DEMO]` / sample-price notice in staging until purged and replaced with verified Vinayak Mobile shop data.

---

## 1. Demo Catalogue Volume Blueprint

| Category | Target Range (Prompt) | Planned Seed Count | Brand & Subcategory Distribution |
| :--- | :---: | :---: | :--- |
| **Smartphones** | 40–50 | **46** | Apple (8), Samsung (9), OnePlus (6), Xiaomi/Redmi (6), Vivo (5), Oppo (4), Realme (4), Motorola/Nothing/Google (4) |
| **Laptops** | 10–15 | **12** | Apple MacBook (3), HP (3), Lenovo (2), Dell (2), Asus (2) |
| **Tablets** | 8–10 | **10** | Apple iPad (4), Samsung Galaxy Tab (3), Xiaomi/OnePlus Pad (3) |
| **Smartwatches** | 15–20 | **16** | Apple Watch (3), Samsung Galaxy Watch (3), OnePlus/Amazfit (3), Noise/boAt/Fire-Boltt (7) |
| **Audio Products** | 20 | **20** | TWS Earbuds (10), Neckband/Wired Earphones (5), Over-Ear Headphones (5) — Apple, Samsung, Sony, OnePlus, JBL, boAt, Realme |
| **Chargers & Cables** | 20 | **20** | Fast Wall Chargers 20W–120W (10), Type-C/Lightning/Braided Data Cables (10) — Apple, Samsung, Anker, Belkin, Portronics, boAt |
| **Mobile Covers** | 20 | **20** | MagSafe Clear, Silicone, Rugged Armor, Leatherette across iPhone 13–16, Galaxy S23–S25/A-series, OnePlus 12/13/Nord |
| **Screen Protectors** | 15 | **15** | 9H Tempered Glass, Edge-to-Edge UV/2.5D, Matte Gaming, Privacy Glass across major models |
| **Speakers** | 10 | **10** | Portable Bluetooth & Party Speakers — JBL, Sony, Marshall, boAt, Tribit |
| **Power Banks** | 10 | **10** | 10,000mAh & 20,000mAh PD/MagSafe models — Mi/Xiaomi, Anker, Ambrane, Portronics, Urbn |
| **Other Accessories** | 15 | **15** | Memory Cards (4), Pendrives (4), Mobile Holders/Car Mounts (4), OTG/Audio Adapters (3) |
| **TOTAL CATALOGUE** | **173–195** | **194** | **All 15+ requested accessory groups + Smartphones, Laptops, Tablets** |

---

## 2. Representative Sample Specifications & Demo Pricing Rules

- **Real-World Model Accuracy:** Use genuine Indian-market models (e.g., *Apple iPhone 16 / 15 / 13*, *Samsung Galaxy S25 Ultra / S24 FE / A55 / M35*, *OnePlus 13 / 13R / Nord CE 4*, *Redmi Note 14 Pro*, *Vivo V40*, *Realme GT 6T*, *MacBook Air M3*, *iPad Air M2*, etc.) with accurate chipsets, display sizes, camera MP, battery mAh, and RAM/storage variants.
- **Demo Price Marking:** Prices will be realistic illustrative Indian MRP/selling ranges in INR (`₹`) strictly marked as `"Sample Demo Price — Confirm Store Rate on WhatsApp"` when `DEMO_MODE=true`.
- **Budget Coverage (Smartphones):**
  - Under `₹10,000`: ~6 models (e.g., Redmi A3/13C, Moto G04s, Realme C61)
  - `₹10,000 – ₹15,000`: ~9 models (e.g., Redmi 13 5G, Samsung M15/F15, Moto G45)
  - `₹15,000 – ₹25,000`: ~11 models (e.g., OnePlus Nord CE 4 Lite/CE 4, Realme Narzo/P-series, iQOO Z9, Samsung A25)
  - `₹25,000 – ₹40,000`: ~8 models (e.g., OnePlus Nord 4, Vivo V40, Samsung A55, Nothing Phone 2a Plus)
  - `₹40,000 – ₹70,000`: ~6 models (e.g., OnePlus 13R, Samsung S24 FE, iPhone 14/15, Pixel 8a)
  - `₹70,000+` Flagships: ~6 models (e.g., iPhone 16/16 Pro, Samsung S25 Ultra, OnePlus 13)

---

## 3. Operational & Dashboard Demo Data

To test all 25 Owner modules and Employee RBAC views realistically:
- **Sample Serialized IMEIs:** 60–80 mock 15-digit test IMEIs (strictly synthetic test patterns clearly flagged `is_demo = true`, e.g., `990000...` Luhn-valid test IMEIs) split across `IN_STOCK` and `SOLD`.
- **Sample Suppliers:** 4 demo distributors (Smartphone Distributor, Apple Authorized Reseller Demo, Accessories Wholesaler, Spare Parts Supplier) + 5 sample purchase orders.
- **Sample Customers & Sales:** 15 demo customers, 12 sample POS sales + GST invoices, 4 sample EMI records, 3 sample exchange trade-ins.
- **Sample Repair Services & Job Cards:** 25 repair price estimator entries (Display, Battery, Charging Port, Software, Hardware, Glass installation) + 8 sample job cards spanning all workflow statuses (`RECEIVED` through `DELIVERED`).
- **Sample Staff Accounts (Demo Credentials):**
  - `owner.demo@vinayakmobile.local` (`SHOP_OWNER`)
  - `cashier.demo@vinayakmobile.local` (`EMPLOYEE` — Cashier preset)
  - `sales.demo@vinayakmobile.local` (`EMPLOYEE` — Sales preset)
  - `tech.demo@vinayakmobile.local` (`EMPLOYEE` — Technician preset)
  - `manager.demo@vinayakmobile.local` (`EMPLOYEE` — Manager preset)
  - `superadmin.demo@vinayakmobile.local` (`SUPER_ADMIN`)
- **Sample Expenses & Offers:** 10 monthly shop expenses (Rent, Electricity, Salaries, Misc) so P&L charts render meaningfully, plus 4 sample festival/combo offers.

---

## 4. Safe Demo-to-Production Purge Strategy

1. Every seeded table row includes `is_demo = true`.
2. In Phase 6 (Pre-Launch), the Owner / Super Admin runs `POST /api/v1/super-admin/demo-data/purge` (or CLI `npm run seed:purge-demo`), which deletes all `is_demo = true` records in dependency-safe order while preserving `store_settings`, real `users`, and verified shop photos.
3. Real shop inventory is then imported via CSV/Purchase Order intake before flipping `DEMO_MODE=false`.
