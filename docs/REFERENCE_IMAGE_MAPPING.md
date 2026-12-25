# REFERENCE IMAGE MAPPING — VINAYAK MOBILE

> **Document Status:** Template Prepared — **Awaiting Reference Assets in Workspace**  
> **Audit Note:** As verified in [EXISTING_PROJECT_AUDIT.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/EXISTING_PROJECT_AUDIT.md), none of the generated reference designs or actual shop photographs are currently present in `c:\Users\ommau\OneDrive\Desktop\vinayak mobile`.  
> **Strict Rule:** Do **not** fabricate visual details or substitute AI-generated shop photos. Once the user provides these files, each row below must be updated with exact observed colors, typography, dimensions, layout grid, and asset file paths before UI coding begins.

---

## 1. Master Reference-to-Section Mapping Matrix

| Ref # | Reference Asset Name (From Brief) | Workspace Status | Expected Source Path (Proposed) | Target Route(s) & Section(s) | Implementation Rule |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Main Homepage Design** | ❌ Missing from workspace | `design-references/01-main-homepage-design.*` | `/` (Homepage overall layout, section rhythm, header, nav, card styles, footer) | Master structural & visual blueprint. Match section order, spacing, proportions, and card hierarchy closely. |
| **2** | **Main Hero Banner – Vinayak Mobile** | ❌ Missing from workspace | `design-references/02-main-hero-banner.*` (and `public/images/banners/hero-main.*`) | `/` — Hero Carousel (Slide 1 / Primary Banner) | Preserve Red/White/Gold branding, headline placement, CTA contrast, and focal composition. |
| **3** | **Latest Smartphones Banner** | ❌ Missing from workspace | `design-references/03-latest-smartphones-banner.*` (and `public/images/banners/latest-smartphones.*`) | `/` — Hero Carousel (Slide 2) & `/smartphones` top promotional banner | Replicate visual styling and device highlight layout; connect CTA to `/smartphones?sort=latest`. |
| **4** | **Mobile Accessories Banner** | ❌ Missing from workspace | `design-references/04-mobile-accessories-banner.*` (and `public/images/banners/mobile-accessories.*`) | `/` — Hero Carousel (Slide 3) & `/accessories` top promotional banner | Replicate visual styling and accessory showcase; connect CTA to `/accessories`. |
| **5** | **Complete Shop Exterior Image** | ❌ Missing from workspace | `shop-assets/exterior/*` → `public/images/shop/exterior-*` | `/` (Store Gallery primary hero card), `/about`, `/location`, `/contact` | **Use real photograph only.** Never replace with AI-generated storefronts. Display shop signage prominently for local trust. |
| **6** | **Shop Interior Images** | ❌ Missing from workspace | `shop-assets/interior/*` → `public/images/shop/interior-*` | `/` (Store Gallery carousel/grid), `/about`, `/repair` (service counter trust badge), `/location` | **Use real photographs only.** Showcase customer counter, display racks, and repair desk authentically. |
| **7** | **Product Display Images** | ❌ Missing from workspace | `shop-assets/products/*` → `public/images/shop/display-*` | `/` (Store Gallery / Featured Shelf strip), `/smartphones`, `/accessories` | **Use real photographs only** for in-store display credibility alongside clean product cutouts on product cards. |
| **8** | **Login Page Design** | ❌ Missing from workspace | `design-references/08-login-page-design.*` | `/login`, `/register` (and styled consistently for `/admin/login` & `/staff/login`) | Match split-panel/centered card layout, Red/White/Gold accents, input styling, and brand header from the reference. |

---

## 2. Visual Inspection Protocol (To Execute Immediately Upon Asset Delivery)

When the reference images are placed in `design-references/` and `shop-assets/`, the following inspection checklist will be completed and appended to this document before Phase 1 CSS/UI implementation:

1. **Color Token Extraction:**
   - Exact Hex values for Primary Red, Secondary Dark Red / Hover Red, Gold/Yellow Accent, Surface White, Off-White/Warm Gray sections, Border Neutral, and Body Text.
2. **Typography & Hierarchy Extraction:**
   - Font family match (display headings vs body), heading scale, weight contrast, badge/pill styles, and price formatting (`₹` symbol weight and alignment).
3. **Homepage Section-by-Section Visual Audit:**
   - Announcement bar height & background
   - Header height, logo placement, search bar shape, and category bar structure
   - Hero carousel aspect ratio (desktop vs mobile crop) and overlay gradient/CTA placement
   - Product card anatomy (image ratio, badge positions, brand tag, variant pills, price vs MRP strike-through, WhatsApp + View Details actions)
   - Section background alternation (White vs Soft Tint vs Red/Gold highlight bands)
   - Footer column count, store photo/map block, and trust badges
4. **Image Optimization Plan:**
   - Convert high-res real shop photos to responsive `WebP`/`AVIF` via Next.js `<Image>` while preserving original aspect ratios and keeping uncompressed originals archived outside `public/`.
   - Define explicit mobile/tablet crop focal points (`object-position`) so Vinayak Mobile signage and key subjects are never cut off on smaller screens.

---

## 3. Asset Directory Convention (Proposed for Phase 1)

```text
vinayak-mobile/
├── design-references/          # Raw design mockups (NOT served publicly; kept for visual QA)
│   ├── 01-homepage/
│   ├── 02-banners/
│   └── 08-login/
└── public/
    └── images/
        ├── brand/              # Vinayak Mobile logo (SVG/PNG), favicon, watermark
        ├── banners/            # Optimized Hero & Promo banners
        ├── shop/               # Actual Exterior, Interior & Product Display photos
        ├── products/           # Product catalogue images (demo & verified)
        └── repair/             # Repair service category icons/photos
```

---

## 4. Action Required From Business Owner / Team

Please copy or upload the 8 reference image sets and shop photographs into the workspace (for example, inside `design-references/` and `shop-assets/`), and confirm:
- Whether the generated **Main Hero Banner**, **Latest Smartphones Banner**, and **Mobile Accessories Banner** should be used directly as the Hero Carousel slides or adapted into layered HTML/CSS + cutout compositions for sharper text rendering on mobile.
- Whether the Vinayak Mobile logo exists as a vector (`.svg`/`.ai`) or high-res transparent `.png`.
