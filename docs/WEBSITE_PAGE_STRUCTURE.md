# WEBSITE PAGE STRUCTURE & SITEMAP — VINAYAK MOBILE

> **Document Status:** Planning & Analysis Stage  
> **Architecture:** Next.js App Router (Route Groups for Public Storefront, Auth, Customer Account, Owner Admin, Staff Portal, Super Admin)

---

## 1. Complete Route Map

### 1.1 Public Customer Website (`(storefront)` route group)

| Route | Page Name | Primary Purpose & Key Sections |
| :--- | :--- | :--- |
| `/` | **Homepage** | Curated showcase matching Reference #1: Announcement Bar, Header/Search/Category Nav, Hero Carousel (Refs #2, #3, #4), Brand Showcase, Trending Smartphones, Latest Launches, Best Sellers, Budget-Based Shopping, Mobile Accessories, Repairing Services, EMI & Exchange, Special Offers, Store Gallery (Refs #5, #6, #7), Customer Reviews, Google Maps, Footer. |
| `/smartphones` | **All Smartphones** | Full smartphone catalog with left/drawer filter sidebar (Brand, Price, RAM, Storage, 5G, Availability), sort bar, comparison checkboxes, and budget quick-pills. |
| `/smartphones/[brand]` | **Brand-Wise Smartphones** | Brand hero banner/header (e.g., `/smartphones/apple`, `/smartphones/samsung`, `/smartphones/oneplus`), brand-specific models, and series filters. |
| `/laptops` | **Laptops** | Multi-brand laptop catalogue with processor/RAM/SSD/screen filters. |
| `/tablets` | **Tablets** | iPads and Android tablets catalogue. |
| `/products/[slug]` | **Product Details Page** | Gallery, RAM/Storage/Color variants, live store availability, WhatsApp Enquiry, Click-to-Call, Add to Wishlist, Compare toggle, EMI teaser, Compatible Accessories widget, Full Specs, Customer Reviews, Related Products. |
| `/compare` | **Product Comparison** | Side-by-side spec comparison (2–4 devices) with "Show Differences Only" toggle. |
| `/search` | **Search Results** | Unified search across smartphones, laptops, tablets, accessories, and repair services with category tabs & filters. |
| `/finder` | **Smart Phone Finder & AI Advisor** | Dedicated interactive Budget-Based Mobile Finder + AI Product Recommendation questionnaire (kept off homepage to keep homepage uncluttered). |
| `/accessories` | **All Mobile Accessories** | Overview of all 15 accessory categories + Compatible Accessories Finder ("Select your phone model"). |
| `/accessories/[category]` | **Category Accessories** | Subcategories: `chargers`, `cables`, `earphones`, `headphones`, `tws-earbuds`, `smartwatches`, `speakers`, `power-banks`, `mobile-covers`, `tempered-glass`, `screen-protectors`, `memory-cards`, `pendrives`, `mobile-holders`, `other`. |
| `/repair` | **Repairing Services Hub** | Overview of all 7 service types (Mobile Repairing, Display, Battery, Charging Port, Software, Hardware, Accessories Installation), shop repair desk photos, turnaround promise, links to Estimator / Booking / Tracking. |
| `/repair/estimator` | **Repair Price Estimator** | Interactive Brand → Model → Issue selector showing estimated repair price & time. |
| `/repair/book` | **Online Repair Booking** | Booking form generating a Repair Ticket ID + optional WhatsApp confirmation. |
| `/repair/track` | **Repair Status Tracking** | Lookup repair progress by Ticket ID + Mobile Number with step timeline. |
| `/emi` | **EMI Options & Calculator** | Interactive EMI calculator, required documents checklist (ID/address proof, etc. subject to store confirmation), and enquiry CTA. |
| `/exchange` | **Mobile Exchange Program** | How in-store exchange works + online Exchange Valuation Enquiry form. |
| `/offers` | **Special Offers & Deals** | Active festival deals, combo accessory offers, bank/cashback highlights, clearance deals. |
| `/about` | **About Vinayak Mobile** | Store story, real Exterior & Interior shop photos, commitment to genuine products & transparent repair service. |
| `/contact` | **Contact Us** | Phone numbers, Click-to-Call, WhatsApp quick chat, enquiry form, store hours. |
| `/location` | **Store Location & Directions** | Embedded Google Maps, nearby landmarks, parking/landmark info, full address, and store gallery preview. |

### 1.2 Authentication & Customer Account (`(auth)` & `(account)` route groups)

| Route | Page Name | Primary Purpose |
| :--- | :--- | :--- |
| `/login` | **Login Page** | Faithful to Reference #8 Login Page Design; supports Customer login (and role-aware redirect or dedicated staff/admin portal link). |
| `/register` | **Registration Page** | Customer account registration matching Reference #8 design language. |
| `/forgot-password` | **Password Reset** | Email/OTP recovery flow. |
| `/account` | **Account Overview** | Customer profile, quick summary of active repairs, recent purchases, and saved items. |
| `/account/orders` | **Purchase History** | List of past purchases and downloadable GST invoices. |
| `/account/repairs` | **My Repairs & History** | Active & historical repair tickets, job summaries, and repair invoices. |
| `/account/wishlist` | **Saved Wishlist** | Saved smartphones and accessories with live price/stock status. |
| `/account/warranty` | **Warranty Tracker** | Active OEM & repair service warranties by device/IMEI. |
| `/account/notifications` | **Notifications** | Repair updates, enquiry replies, and offer alerts. |

### 1.3 Shop Owner Dashboard (`/admin` — Pillar E)

| Route | Module Covered |
| :--- | :--- |
| `/admin` | 1. Overview Dashboard |
| `/admin/products` | 2. Product Management |
| `/admin/smartphones` | 3. Smartphone Management |
| `/admin/accessories` | 4. Accessories Management |
| `/admin/inventory` | 5. Inventory Management |
| `/admin/imei` | 6. IMEI Management |
| `/admin/stock` | 7. Stock Management |
| `/admin/purchases` | 8. Purchase Management |
| `/admin/suppliers` | 9. Supplier Management |
| `/admin/pos` | 10. POS Billing |
| `/admin/invoices` | 11. GST Invoice (Archive & Print) |
| `/admin/sales` | 12. Sales Management |
| `/admin/customers` | 13. Customer Management |
| `/admin/repairs` | 14. Repair Management |
| `/admin/repairs/job-cards` | 15. Repair Job Cards (and `/admin/repairs/job-cards/[id]`) |
| `/admin/warranty` | 16. Warranty Management |
| `/admin/emi-exchange` | 17. EMI and Exchange Records |
| `/admin/expenses` | 18. Expenses |
| `/admin/profit-loss` | 19. Profit and Loss |
| `/admin/reports` | 20. Reports and Analytics |
| `/admin/offers` | 21. Offers and Marketing |
| `/admin/staff` | 22. Staff Management |
| `/admin/attendance` | 23. Attendance |
| `/admin/notifications` | 24. Notifications |
| `/admin/settings` | 25. Settings |

### 1.4 Employee Dashboard (`/staff` — Pillar F) & Super Admin (`/super-admin` — Pillar G)

| Route | Portal | Behavior |
| :--- | :--- | :--- |
| `/staff` | **Employee Home** | Displays role-tailored widgets & allowed quick actions based on RBAC permissions. |
| `/staff/[module]` | **Scoped Module Views** | Reuses authorized admin workspace components under strict `permissionGuard(module)` checks (e.g., `/staff/pos`, `/staff/repairs`, `/staff/customers`, `/staff/inventory`, `/staff/attendance`). |
| `/super-admin` | **Platform Overview** | System health, tenant/branch overview, global audit logs, demo-data toggle, owner provisioning, backups. |
| `/super-admin/audit-logs` | **Security Audit Trail** | Filterable log of sensitive actions across the platform. |
| `/super-admin/owners` | **Owner & Branch Management** | Manage shop owners and multi-branch configuration. |
| `/super-admin/system` | **System Config & Feature Flags** | Toggle payment gateway, SMS, WhatsApp API, and maintenance mode. |

---

## 2. Homepage Section Architecture (Strict Anti-Clutter Plan)

The homepage (`/`) includes all **19 requested sections** in a balanced, scannable vertical cadence without cramming interactive calculators or full catalog filters onto `/` (those live cleanly on `/finder`, `/compare`, `/repair/estimator`, and `/emi`):

1. **Announcement Bar** (Slim top bar)
2. **Main Navigation + Live Search Bar** (Sticky header with Wishlist, Compare badge, Account, WhatsApp/Call CTA)
3. **Category Navigation Bar** (Quick links: Smartphones, Laptops, Tablets, Smartwatches, Audio, Accessories, Repairing)
4. **Hero Carousel** (Full-width desktop banner showcasing Main Hero, Latest Smartphones, Mobile Accessories)
5. **Brand Showcase** (Clean clickable logo row)
6. **Trending Smartphones** (4–5 column desktop grid, max 8 cards + "View All")
7. **Latest Launches** (Highlight cards with "New Arrival" badge)
8. **Best Sellers** (Top-performing devices with quick Compare/WhatsApp)
9. **Budget-Based Shopping** (6 clean budget tiles: `< ₹10k`, `₹10k–15k`, `₹15k–25k`, `₹25k–40k`, `₹40k–70k`, `Flagship` → links to `/smartphones?maxPrice=...` or `/finder`)
10. **Mobile Accessories** (Category icon/photo grid + featured accessories strip)
11. **Repairing Services** (6 service cards + CTA buttons for "Estimate Repair Cost" & "Book Repair" & "Track Repair")
12. **EMI and Exchange** (Dual split highlight banner linking to `/emi` and `/exchange`)
13. **Special Offers** (Promotional offer strip / festival deals banner)
14. **Store Gallery** (Real Vinayak Mobile Exterior, Interior, and Product Display photographs)
15. **Customer Reviews** (3–4 high-trust review cards with aggregate star score)
16. **Google Maps** (Interactive map + address + opening hours + "Get Directions" / "Call Store")
17. **Footer** (Brand summary, quick links, category links, service links, contact details, legal/policies)

*(Note: Exact section order, visual proportions, and background styles will be cross-checked against Reference #1 `Main Homepage Design` once uploaded.)*
