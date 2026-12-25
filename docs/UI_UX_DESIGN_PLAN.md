# UI / UX DESIGN PLAN — VINAYAK MOBILE

> **Document Status:** Design System Framework — **Visual Token Lock Pending Reference Image Inspection**  
> **Brand Identity Confirmed:** Red, White, and Gold/Yellow  
> **Target Experience:** Desktop-first commercial Indian retail storefront + clean high-efficiency operations dashboard

---

## 1. Core Design Principles (From Project Brief)

1. **Reference-First Fidelity:** Reproduce the approved generated mockups (Refs #1, #2, #3, #4, #8) and real Vinayak Mobile photographs (Refs #5, #6, #7) as closely as technically possible. Avoid generic e-commerce templates.
2. **Authentic Brand Identity:** Preserve the **Red, White, and Gold/Yellow** palette across storefront and portals.
3. **Zero AI Shop Substitutes:** Always render genuine uploaded photographs for Vinayak Mobile exterior, interior, and display counters.
4. **Desktop-First, Fully Responsive:** Optimize for `1280px–1440px+` desktop viewports first, with clean breakpoint adaptations for tablets (`768px–1023px`) and smartphones (`360px–767px`).
5. **Visual Restraint on Homepage:** Keep deep interactive tools (multi-facet filters, comparison tables, AI advisor, repair estimator, EMI calculator) on dedicated routes so the homepage breathes with clean whitespace.

---

## 2. Color System & Design Tokens (Provisional — To Be Calibrated From Reference Images)

> **Important:** Exact HEX values below are semantic placeholders to establish token architecture. Once Reference #1 (`Main Homepage Design`), Reference #2 (`Main Hero Banner`), and Reference #8 (`Login Page Design`) are placed in the workspace, exact sampled HEX codes will replace these placeholders in `tailwind.config` and CSS variables.

| Token Name | Role | Target Hue | Usage Guidelines |
| :--- | :--- | :--- | :--- |
| `--brand-red` | Primary Brand / Primary CTA | Deep/Vibrant Retail Red | Primary buttons ("Enquire on WhatsApp", "Book Repair"), active nav underlines, sale badges, header accents |
| `--brand-red-dark` | Hover / Active State | Darker Crimson | Button hover states, announcement bar or dark promo bands |
| `--brand-gold` | Accent / Highlight | Rich Gold / Warm Yellow | Trust badges, star ratings, "Best Seller" / "EMI Available" tags, secondary CTAs, premium borders |
| `--brand-gold-soft` | Subtle Highlight Surface | Pale Warm Gold | Offer callout banners, repair warranty highlights |
| `--surface-white` | Primary Background | Pure White (`#FFFFFF`) | Main canvas, product cards, clean specs tables |
| `--surface-muted` | Alternating Section BG | Cool/Warm Off-White | Alternating homepage bands, filter sidebars, dashboard backdrop |
| `--ink-primary` | Headings & Prices | Charcoal / Near-Black | High-contrast readable text (WCAG AA compliant ≥ 4.5:1) |
| `--ink-secondary` | Descriptions & Specs | Slate Gray | Subtitles, spec labels, muted metadata |
| `--border-subtle` | Card & Table Dividers | Light Neutral Gray | Crisp 1px borders around product cards and dashboard tables |
| `--status-success` | In Stock / Repaired | Emerald Green | "In Stock at Store", "Ready for Pickup", GST Paid |
| `--status-warning` | Low Stock / Pending | Amber | "Only 2 Left", "Waiting for Parts" |
| `--status-danger` | Out of Stock / Error | Alert Red | Validation errors, "Out of Stock" |

---

## 3. Typography & Formatting Standards

- **Font Pairing (Proposed, pending Ref #1/#8 inspection):**
  - Headings / Display: Clean geometric sans-serif (e.g., `Plus Jakarta Sans` or `Outfit`) for bold retail impact.
  - Body / Specs / Dashboard Tables: Crisp high-legibility sans-serif (`Inter`), with `tabular-nums` enabled for all prices (`₹79,900`), IMEI numbers, and GST invoices so digits align vertically.
- **Indian Currency & Number Formatting:**
  - Always format using Indian numbering system (`en-IN`): `₹1,29,999` (lakhs/crores commas, never `₹129,999`).
- **Typography Scale:**
  - Hero Headline: `36px–52px` (desktop), `26px–32px` (mobile)
  - Section Title: `24px–32px` (desktop), `20px–24px` (mobile)
  - Product Card Title: `15px–16px` (2-line clamp max to keep card heights uniform)
  - Price Display: `18px–20px` bold + muted strikethrough MRP + green `% OFF` badge

---

## 4. Component Design Standards

### 4.1 Premium Product Card Anatomy
- Consistent aspect ratio image frame (`4:5` or `1:1` white/soft-neutral stage with subtle zoom on hover)
- Top-left badge slot (max 1–2 badges: e.g., `New`, `Best Seller`, `5G`)
- Top-right quick icons: Wishlist Heart + Compare Checkbox
- Brand label (small uppercase muted text)
- Product Title (2-line clamp)
- Key 1-line spec summary (e.g., `8GB | 256GB | 5000mAh`)
- Store Availability dot (`● In Stock at Store`)
- Price row (`₹24,999` + optional MRP + EMI starting `₹.../mo`)
- Action bar: Primary `View Details` + Quick `WhatsApp` icon/button

### 4.2 Navigation & Search UX
- Desktop Header: Logo (left) | Wide Search Bar with live dropdown results (center) | Store Locator, Login/Account, Wishlist count, Compare count, Click-to-Call/WhatsApp (right).
- Below Header: Clean horizontal Category Bar with hover dropdowns for Smartphone Brands & Accessory Subcategories.
- Mobile Header (`< 768px`): Hamburger drawer + Centered Logo + Search trigger + Sticky bottom quick-action bar (Home, Categories, Repair, WhatsApp).

### 4.3 Dashboard UX (Owner / Employee / Super Admin)
- **High-Efficiency Operations Layout:** Fixed left collapsible sidebar + top context bar (User Role badge, Quick POS button, Notifications bell, Store status).
- **POS Billing Screen (`/admin/pos`):** Keyboard-first workflow (search/scan IMEI or barcode → add to cart → select/create customer by phone → pick payment split → generate & print GST bill in < 30 seconds).
- **Repair Job Card UX (`/admin/repairs/job-cards`):** Step-by-step intake checklist, device photo upload, spare part deduction from inventory, and one-click customer status update.

---

## 5. Responsive Breakpoint Strategy

| Breakpoint | Target Devices | Layout Adaptation |
| :--- | :--- | :--- |
| `>= 1280px` (`xl`) | Desktop Monitors & Laptops | Primary design target; 4–5 column product grids, persistent filter sidebar, full multi-column mega menu & POS split screen |
| `1024px–1279px` (`lg`) | Small Laptops | 4-column grids, compact header spacing |
| `768px–1023px` (`md`) | Tablets | 3-column grids, collapsible filter drawer, icon-collapsible admin sidebar |
| `< 768px` (`sm`) | Mobile Phones | 2-column compact product cards (or 1-col horizontal list for comparison/cart), slide-over filter sheet, sticky WhatsApp/Call bar |

---

## 6. Performance & Accessibility Checklist

- Next.js `<Image>` with explicit `width`/`height`, lazy loading below the fold, and priority preloading on Slide 1 Hero Banner.
- Keyboard-navigable dropdowns, modals, and comparison drawers; visible focus rings in brand gold/red.
- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), descriptive `alt` tags for all shop and product photos.
- Explicit `[DEMO]` indicator badge in staging mode so sample pricing is never mistaken for final shop rates.
