# COMPLETE FEATURE LIST — VINAYAK MOBILE

> **Document Status:** Planning & Analysis Stage  
> **Coverage:** Customer Website, Customer Account, Catalogue, Repairing, Shop Owner Dashboard (25 Modules), Employee Dashboard (RBAC), Super Admin Dashboard

---

## 1. Customer-Facing Website & Features (Pillars A, B, C, D)

### 1.1 Discovery, Navigation & Store Trust
| Feature | Priority | Description & Functional Behavior |
| :--- | :---: | :--- |
| **Announcement Bar** | P1 | Top ribbon highlighting active shop offers, EMI availability, or repair turnarounds (configurable in Owner Dashboard). |
| **Main Navigation & Mega/Category Menu** | P1 | Clean navigation for Smartphones, Laptops & Tablets, Smartwatches, Audio, Accessories, Repairing, Offers, Exchange, About/Contact. |
| **Global Product Search** | P1 | Live autocomplete search across product name, brand, model, category, RAM/storage, and accessory type with keyboard & mobile support. |
| **Hero Carousel** | P1 | Multi-slide showcase referencing Main Hero Banner, Latest Smartphones Banner, and Mobile Accessories Banner. |
| **Brand Showcase** | P1 | Interactive logo strip (Apple, Samsung, OnePlus, Xiaomi, Vivo, Oppo, Realme, Motorola, Google, Nothing, etc.) linking to brand-filtered pages. |
| **Curated Homepage Merchandising** | P1 | Focused sections: Trending Smartphones, Latest Launches, Best Sellers, Budget-Based Shopping, Mobile Accessories, Repairing Services, EMI & Exchange, Special Offers. |
| **Authentic Store Gallery** | P1 | Actual Vinayak Mobile Exterior, Interior, and Product Display photos (zero AI shop replacements). |
| **Customer Reviews** | P1 | Verified buyer & repair customer ratings and testimonials; ability for logged-in customers to submit reviews. |
| **Google Maps & Store Location** | P1 | Embedded interactive map, Get Directions link, store address, landmarks, and opening hours. |
| **Click to Call & Floating/Sticky Contact** | P1 | One-tap `tel:` link for mobile users and visible phone number copy/dial on desktop. |

### 1.2 Product Catalogue & Decision Tools
| Feature | Priority | Description & Functional Behavior |
| :--- | :---: | :--- |
| **All Smartphones & Brand-Wise Views** | P1 | Dedicated `/smartphones` and `/smartphones/[brand]` listings with pagination/infinite load and sort options (Price, Latest, Popularity). |
| **15+ Accessory Subcategories** | P1 | Dedicated browsing for Chargers, Cables, Earphones, Headphones, TWS Earbuds, Smartwatches, Speakers, Power Banks, Mobile Covers, Tempered Glass, Screen Protectors, Memory Cards, Pendrives, Mobile Holders, and Other Accessories. |
| **Advanced Multi-Facet Filters** | P1 | Filter by Brand, Price Range (`₹` slider/buckets), RAM, Storage, 5G Support, Battery, Camera, Display Type, Color, In-Stock Status, and EMI Eligibility. |
| **Product Details Page (PDP)** | P1 | High-res gallery, variant selector (RAM/Storage/Color), live store availability badge, key highlights, full technical specification table, EMI teaser, warranty summary, related products. |
| **Real-Time Store Availability** | P1 | Shows "In Stock at Vinayak Mobile", "Limited Stock", or "Available on Order / Call to Confirm" based on live inventory count (or demo flag in staging). |
| **Product Comparison** | P1 | Side-by-side comparison tray (up to 3–4 devices) highlighting differences in processor, display, camera, battery, 5G bands, and price. |
| **Budget-Based Mobile Finder** | P1 | Interactive budget selector (e.g., Under ₹10k, ₹10k–₹15k, ₹15k–₹25k, ₹25k–₹40k, ₹40k–₹70k, Flagship ₹70k+) + top-priority chips (Camera, Gaming, Battery, 5G). |
| **Compatible Accessories Finder** | P1 | On a smartphone PDP or dedicated finder: select phone model (e.g., iPhone 15 / Galaxy S24) → lists exact-fit Covers, Tempered Glass, Fast Chargers, and Cables. |
| **AI Product Recommendation** | P2 | Guided smart assistant ("Find My Ideal Phone"): takes budget, usage (gaming/camera/student/business), brand preference, and storage need → scores and recommends top 3 matches from live catalogue with reasoning. |
| **WhatsApp Product Enquiry** | P1 | Pre-filled `https://wa.me/...` message containing Product Name, Variant, Displayed Price/Reference, and Page URL for instant store enquiry. |
| **EMI Calculator** | P1 | Interactive tenure (3/6/9/12/18/24 months), down payment, and interest/no-cost EMI breakdown calculator (clearly marked indicative pending bank approval). |
| **Exchange Enquiry** | P1 | Submit current phone brand, model, storage, condition grade, and contact info to request an in-store exchange valuation via DB + WhatsApp alert. |

### 1.3 Repairing & Service Features
| Feature | Priority | Description & Functional Behavior |
| :--- | :---: | :--- |
| **Repair Services Catalogue** | P1 | Service pages for Display Replacement, Battery Replacement, Charging Port Repair, Software Services, Hardware Repairing, and Accessories Installation. |
| **Repair Price Estimator** | P1 | Select Brand → Model → Issue Type → displays estimated price range (Original/OEM vs Compatible tier if applicable) and estimated turnaround time. |
| **Online Repair Booking** | P1 | Book a repair slot (Walk-in date/time, device model, issue description, alternate contact) → generates unique **Repair Ticket ID** (e.g., `VM-REP-2026-0042`). |
| **Live Repair Tracking** | P1 | Track by Repair Ticket ID + Phone Number (or inside Customer Account): Received → Diagnosed → Waiting for Parts → Repairing → Quality Check → Ready for Pickup → Delivered. |
| **Repair History & Warranty** | P2 | Customer views past repairs, parts replaced, invoice reference, and service warranty validity. |

### 1.4 Customer Account System (Pillar B)
| Feature | Priority | Description & Functional Behavior |
| :--- | :---: | :--- |
| **Registration & Login** | P1 | Customer sign-up/login (Phone/Email + Password, with OTP-ready architecture) matching Reference #8 Login Design. |
| **Wishlist** | P1 | Save/remove products across sessions (persisted in DB when logged in; `localStorage` merged upon login). |
| **Recently Viewed Products** | P1 | Automatic history strip of recently browsed devices/accessories. |
| **Purchase History & Digital Bills** | P2 | View in-store/online purchases linked to customer phone/account, including GST invoice download. |
| **Warranty Information** | P2 | Manufacturer warranty + Vinayak Mobile repair warranty status and expiry countdown per IMEI/invoice. |
| **Notifications Center** | P2 | In-app + email alerts for repair status updates, booking confirmations, warranty reminders, and exclusive offers. |

---

## 2. Shop Owner Dashboard — All 25 Modules (Pillar E)

Every module below is accessible to `SHOP_OWNER` (and selectively delegable to `EMPLOYEE` via RBAC):

| # | Module | Core Capabilities |
| :---: | :--- | :--- |
| **1** | **Overview Dashboard** | Today's sales, revenue, profit snapshot, pending repairs, low-stock alerts, recent enquiries, quick shortcuts (New Bill / New Repair Job). |
| **2** | **Product Management** | Unified catalog CRUD, categories, brands, SEO slugs, active/featured/trending/best-seller flags, images, and specs. |
| **3** | **Smartphone Management** | Smartphone-specific attributes (RAM, Storage, Color, Processor, Display, Camera, Battery, 5G, Dual SIM, Launch Date) & variant matrix. |
| **4** | **Accessories Management** | Manage all 15 accessory subcategories, compatibility tags (linked phone models), and bulk/SKU pricing. |
| **5** | **Inventory Management** | Real-time stock valuation, reorder thresholds, low-stock/out-of-stock alerts, reserved vs available stock. |
| **6** | **IMEI Management** | Serialized tracking for smartphones/tablets/laptops: IMEI 1, IMEI 2, Serial No., status (`IN_STOCK`, `RESERVED`, `SOLD`, `RETURNED`, `UNDER_REPAIR`), purchase & sale traceability. |
| **7** | **Stock Management** | Stock-in, stock-out, damaged/dead-on-arrival write-offs, physical audit adjustments with mandatory reason & audit trail. |
| **8** | **Purchase Management** | Record supplier purchase bills, batch/IMEI intake, purchase GST input credit, landing cost, and payment status (Paid/Credit). |
| **9** | **Supplier Management** | Distributor/wholesaler directory, GSTIN, credit terms, payable ledger, and purchase history. |
| **10** | **POS Billing** | Fast counter billing screen: barcode/IMEI/SKU search, customer quick-add by mobile number, discounts, split payments (Cash + UPI + Card + EMI), hold/resume bill. |
| **11** | **GST Invoice** | GST-compliant tax invoice (CGST/SGST or IGST breakdown, HSN codes, shop GSTIN, IMEI printed on invoice, A4 & thermal receipt PDF print/export). |
| **12** | **Sales Management** | Daily/monthly sales register, invoice search, returns/credit notes, salesperson attribution, payment settlement status. |
| **13** | **Customer Management** | CRM profile (name, phone, email, address, GSTIN for B2B), purchase history, repair history, exchange history, loyalty/notes. |
| **14** | **Repair Management** | Queue of online repair bookings & walk-in intakes, technician assignment, turnaround SLA tracking, customer status updates. |
| **15** | **Repair Job Cards** | Detailed digital job card: intake checklist (scratches, SIM tray, water damage, passcode/pattern note), before/after photos, spare parts consumed from inventory, labor charges, customer sign-off. |
| **16** | **Warranty Management** | Track OEM warranty dates, extended protection plans, and repair service warranties; handle warranty claim intake. |
| **17** | **EMI and Exchange Records** | Track financed sales (financier name, down payment, loan ref, EMI tenure) and old phone trade-ins (old IMEI, condition, valuation, resale/disposition status). |
| **18** | **Expenses** | Categorized shop expenses (Rent, Electricity, Staff Salaries, Spare Parts Petty Cash, Marketing, Tea/Misc) with receipt attachments. |
| **19** | **Profit and Loss** | Automated P&L statement: Gross Sales − COGS (using purchase cost per IMEI/SKU) + Repair Service Margin − Operating Expenses = Net Profit. |
| **20** | **Reports and Analytics** | Brand-wise sales, top-selling models, dead-stock report, technician productivity, GST summary (GSTR-1 export helper), category margin reports (CSV/PDF export). |
| **21** | **Offers and Marketing** | Manage Hero Banners, Announcement Bar text, promo badges, festival offers, coupon/discount rules, and WhatsApp broadcast templates. |
| **22** | **Staff Management** | Create/edit employee accounts, assign role templates (`CASHIER`, `SALES`, `TECHNICIAN`, `MANAGER`) or granular per-module permissions, deactivate access immediately. |
| **23** | **Attendance** | Daily employee check-in/check-out, present/absent/half-day/leave marking, monthly attendance summary for payroll calculation. |
| **24** | **Notifications** | Owner alerts for low stock, new online repair bookings, exchange enquiries, high-value sales, and overdue repairs. |
| **25** | **Settings** | Shop profile, GSTIN & invoice prefix, WhatsApp/phone contact settings, store timings, warranty terms, backup/export controls, demo-mode banner toggle. |

---

## 3. Employee Dashboard & Granular RBAC (Pillar F)

Employees log into `/staff` and see **only** the sidebar links, API data, and actions granted by the Shop Owner.

### Default Permission Presets (Customizable Per Employee)

| Preset Role | Assigned Modules | Explicitly Restricted From |
| :--- | :--- | :--- |
| **Cashier** | POS Billing, GST Invoice, Customer Quick-Add, Sales (own/today's bills), Attendance (self check-in) | Cost prices, P&L, Expenses, Purchase bills, Staff Mgmt, Settings |
| **Sales Employee** | Products/Smartphones/Accessories (read), Inventory availability (read), Customer Management, Enquiries/Exchange intake, POS Drafts | P&L, Expenses, GST filings, Deleting records, Staff Mgmt |
| **Technician** | Repair Management, Repair Job Cards, Repair Parts Request, Warranty Check, Attendance (self) | POS Billing, Sales Reports, P&L, Customer financial ledgers, Settings |
| **Manager** | Inventory, IMEI, Stock, Purchases, Suppliers, Sales, Repairs, Reports (non-owner-confidential or configurable), Attendance | Changing Owner Settings, deleting audit logs, modifying Owner permissions |

---

## 4. Super Admin Dashboard (Pillar G)

| Module | Purpose |
| :--- | :--- |
| **System Health & Telemetry** | Database connectivity, storage usage, API error rates, background job queue status |
| **Tenant / Store Provisioning** | Manage Vinayak Mobile store instances (future multi-branch readiness: Branch 1, Branch 2, etc.) |
| **Owner & Admin Access Control** | Provision/suspend Shop Owner accounts, enforce 2FA/password policies |
| **Global Audit Logs** | Immutable security trail of logins, IMEI edits, invoice cancellations, price overrides, permission changes |
| **Feature Flags & Demo Data Control** | Toggle future-phase integrations (Payment Gateway, SMS, WhatsApp Cloud API), safely purge `is_demo` seed records |
| **Backup & Data Export** | Scheduled DB backup triggers and full-data export controls |
