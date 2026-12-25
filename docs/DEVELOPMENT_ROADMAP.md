# DEVELOPMENT ROADMAP — VINAYAK MOBILE

> **Execution Rule:** Each phase ends with a formal **Review & Approval Gate**. Do **not** begin the next phase automatically without explicit owner approval.

---

## Phase 0: Discovery, Reference Asset Ingestion & Business Sign-Off (Current Gate)

- **Objective:** Inspect all 8 visual reference designs & actual shop photos, confirm business details (address, WhatsApp/phone, GSTIN, policies), and lock technical stack & DB hosting.
- **Required Pages / Components / Features:** None (planning & inspection only).
- **Dependencies:** User upload of reference images & shop photographs + answers to owner questionnaire.
- **Database / API Requirements:** None.
- **Design References:** All 8 named references (`01`–`08`) + uploaded shop photos.
- **Testing Requirements:** Update [REFERENCE_IMAGE_MAPPING.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/REFERENCE_IMAGE_MAPPING.md) and [UI_UX_DESIGN_PLAN.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/UI_UX_DESIGN_PLAN.md) with verified HEX colors, typography, and layout specs.
- **Completion Criteria:** All planning docs signed off, reference assets inspected, and explicit go-ahead given for Phase 1.

---

## Phase 1: Project Foundation, Design System & Database Core

- **Objective:** Initialize Next.js + TypeScript + Tailwind CSS repository, establish Red/White/Gold design tokens matching the reference designs, configure PostgreSQL + Prisma schema, and build core layout shell.
- **Required Pages:** Base layout shell + healthcheck route + placeholder `/login` & `/register` structure.
- **Components:** `AnnouncementBar`, `MainHeader`, `SearchBarShell`, `CategoryNav`, `Footer`, `BrandLogo`, `Button`, `Badge`, `ProductCardSkeleton`, `DemoModeBanner`.
- **Features:** Design token system, Indian currency formatter (`en-IN`), responsive navigation drawer, auth session foundation (`users`, RBAC permission middleware).
- **Dependencies:** Phase 0 approval; PostgreSQL instance URL; Node.js `v24` + `npm` (or `pnpm`).
- **Database Requirements:** Initial Prisma migration (`users`, `permissions`, `user_permissions`, `categories`, `brands`, `products`, `product_variants`, `product_specifications`, `product_images`, `store_settings`, `banners`, `store_gallery`).
- **API Requirements:** `GET /api/v1/health`, `POST /api/v1/auth/login`, `POST /api/v1/auth/register`, `POST /api/v1/auth/logout`, `GET /api/v1/auth/me`.
- **Design References:** Ref #1 (Header/Footer/Colors), Ref #8 (Login/Register layout).
- **Testing Requirements:** TypeScript strict check, lint, DB migration verification, auth unit & RBAC middleware tests, visual review of Header/Footer/Login against Refs #1 & #8.
- **Completion Criteria:** App builds cleanly, DB migrates, Login/Register matches Ref #8, Header/Footer matches Ref #1 across desktop/tablet/mobile.

---

## Phase 2: Public Storefront, Homepage & Complete Product Catalogue

- **Objective:** Build the high-conversion customer storefront, all 19 homepage sections, full catalogue pages (Smartphones, Laptops, Tablets, 15 Accessory categories), search, filters, comparison, and load realistic Demo Data.
- **Required Pages:** `/`, `/smartphones`, `/smartphones/[brand]`, `/laptops`, `/tablets`, `/accessories`, `/accessories/[category]`, `/products/[slug]`, `/compare`, `/search`, `/about`, `/contact`, `/location`, `/offers`.
- **Components:** `HeroCarousel`, `BrandShowcase`, `ProductCard`, `ProductGrid`, `FilterSidebar`, `SortBar`, `VariantSelector`, `SpecsTable`, `CompareTray`, `CompareMatrix`, `StoreGallery`, `GoogleMapEmbed`, `CustomerReviewsSection`, `WhatsAppEnquiryButton`, `ClickToCallButton`.
- **Features:** Global live search, multi-facet filtering, product comparison (up to 4 items), WhatsApp pre-filled product enquiry, Click-to-Call, real shop photo gallery, Google Maps, demo catalog seeding (~185 demo items clearly marked `[DEMO]`).
- **Dependencies:** Phase 1 completion; actual shop photos (Refs #5, #6, #7) and hero banners (Refs #2, #3, #4).
- **Database Requirements:** Full catalog tables + `compatible_accessories`, `offers`, `product_reviews`, `enquiries`, plus demo catalog seed script (`is_demo = true`).
- **API Requirements:** `/api/v1/storefront/home`, `/api/v1/products`, `/api/v1/products/[slug]`, `/api/v1/products/compare`, `/api/v1/search/suggest`, `/api/v1/enquiries`.
- **Design References:** Refs #1, #2, #3, #4, #5, #6, #7.
- **Testing Requirements:** Filter/search API tests, responsive layout visual QA at `1440px`, `1024px`, `768px`, `375px`, Lighthouse performance/accessibility check, verify zero AI shop photos used.
- **Completion Criteria:** Homepage and all catalog pages visually match references, demo catalog loads accurately, WhatsApp/Call/Map actions work end-to-end.

---

## Phase 3: Customer Engagement, Smart Finders, Accounts & Repairing Portal

- **Objective:** Deliver customer retention tools, interactive decision aids, Customer Account portal, and public Repairing Estimator/Booking/Tracking flows.
- **Required Pages:** `/finder`, `/emi`, `/exchange`, `/repair`, `/repair/estimator`, `/repair/book`, `/repair/track`, `/account`, `/account/orders`, `/account/repairs`, `/account/wishlist`, `/account/warranty`, `/account/notifications`.
- **Components:** `BudgetMobileFinder`, `AIProductAdvisor`, `CompatibleAccessoriesFinder`, `EMICalculator`, `ExchangeEnquiryForm`, `RepairPriceEstimator`, `RepairBookingForm`, `RepairTrackingTimeline`, `WishlistButton`, `RecentlyViewedStrip`, `ReviewForm`.
- **Features:** Wishlist & Recently Viewed persistence, Budget Finder + AI Product Recommendation, Compatible Accessories Finder, EMI Calculator, Exchange Enquiry, Online Repair Booking with Ticket ID, Live Repair Tracking, Customer Account dashboard, Email/In-app notifications.
- **Dependencies:** Phase 2 completion; confirmation of repair base categories/disclaimers & SMTP email credentials (optional fallback to in-app logs in dev).
- **Database Requirements:** `customers`, `wishlists`, `recently_viewed`, `repair_services`, `repair_bookings`, `repair_job_cards`, `repair_status_history`, `warranties`, `notifications`, `exchange_records`.
- **API Requirements:** `/api/v1/recommendations/phone-finder`, `/api/v1/accessories/compatible`, `/api/v1/repairs/*`, `/api/v1/account/*`, `/api/v1/emi/calculate`.
- **Design References:** Ref #1 & Ref #8 design tokens applied consistently across sub-pages and account portal.
- **Testing Requirements:** Booking ticket creation & tracking security tests (ticket + phone match), wishlist merge on login, AI finder edge-case tests, EMI math unit tests.
- **Completion Criteria:** Customers can log in, save wishlists, use smart finders, book & track repairs, and submit exchange/EMI enquiries cleanly.

---

## Phase 4: Shop Owner Dashboard — Inventory, IMEI, Purchases, POS Billing & GST

- **Objective:** Build the core retail back-office allowing Vinayak Mobile to manage inventory, IMEIs, suppliers, purchase bills, counter POS checkout, GST invoices, and customer records.
- **Required Pages:** `/admin` (Overview), `/admin/products`, `/admin/smartphones`, `/admin/accessories`, `/admin/inventory`, `/admin/imei`, `/admin/stock`, `/admin/purchases`, `/admin/suppliers`, `/admin/pos`, `/admin/invoices`, `/admin/sales`, `/admin/customers`, `/admin/warranty`.
- **Components:** `AdminSidebar`, `KpiCards`, `ProductEditorModal`, `ImeiScannerInput`, `PurchaseOrderForm`, `PosBillingWorkspace`, `GstInvoicePrintTemplate`, `CustomerQuickModal`, `StockAdjustmentModal`.
- **Features:** Owner Modules 1–13 & 16: Serialized IMEI lifecycle tracking (`IN_STOCK` → `SOLD`), supplier & purchase order intake, fast POS billing with split payments (Cash/UPI/Card/EMI), automatic CGST/SGST calculation & PDF GST invoice printing, customer ledger, and warranty creation on sale.
- **Dependencies:** Phase 3 completion; shop GSTIN, invoice numbering format, and invoice terms confirmation.
- **Database Requirements:** `suppliers`, `purchase_orders`, `purchase_order_items`, `inventory_items`, `stock_movements`, `sales_orders`, `sales_order_items`, `gst_invoices`, `payments`, `audit_logs`.
- **API Requirements:** `/api/v1/admin/overview`, `/api/v1/admin/products/*`, `/api/v1/admin/inventory/*`, `/api/v1/admin/imei/*`, `/api/v1/admin/purchases/*`, `/api/v1/admin/suppliers/*`, `/api/v1/admin/pos/checkout`, `/api/v1/admin/invoices/[id]/pdf`, `/api/v1/admin/sales/*`, `/api/v1/admin/customers/*`.
- **Design References:** Clean Red/White/Gold administrative UI aligned with primary brand identity.
- **Testing Requirements:** Atomic transaction tests for POS checkout (concurrent IMEI double-sell prevention), GST CGST/SGST math verification, PDF invoice layout check, stock rollback on sale return.
- **Completion Criteria:** Shop owner can purchase stock with IMEIs, bill a customer via POS, print a valid GST invoice, and see real-time inventory & customer history update.

---

## Phase 5: Repair Workbench, Finance/P&L, Staff RBAC & Super Admin

- **Objective:** Complete remaining Shop Owner modules (Repairs, EMI/Exchange, Expenses, P&L, Analytics, Offers, Staff, Attendance, Notifications, Settings), Employee Dashboard (`/staff`), and Super Admin Dashboard (`/super-admin`).
- **Required Pages:** `/admin/repairs`, `/admin/repairs/job-cards`, `/admin/emi-exchange`, `/admin/expenses`, `/admin/profit-loss`, `/admin/reports`, `/admin/offers`, `/admin/staff`, `/admin/attendance`, `/admin/notifications`, `/admin/settings`; `/staff/*`; `/super-admin/*`.
- **Components:** `RepairJobCardBoard`, `IntakeChecklistForm`, `RepairPhotoUploader`, `PnlStatementView`, `AnalyticsCharts`, `OfferBannerManager`, `RbacPermissionMatrix`, `AttendanceSheet`, `AuditLogViewer`.
- **Features:** Owner Modules 14–15 & 17–25; full Employee RBAC enforcement (Cashier, Sales, Technician, Manager); Super Admin health, audit logs, and demo-data purge tool.
- **Dependencies:** Phase 4 completion; staff role definitions confirmed by owner.
- **Database Requirements:** `employee_profiles`, `attendance_records`, `expense_categories`, `expenses`, `emi_records`, `repair_job_parts`, `repair_images`.
- **API Requirements:** `/api/v1/admin/repairs/*`, `/api/v1/admin/expenses/*`, `/api/v1/admin/reports/*`, `/api/v1/admin/staff/*`, `/api/v1/admin/attendance/*`, `/api/v1/admin/settings`, `/api/v1/super-admin/*`.
- **Design References:** Consistent dashboard design language across Owner, Employee, and Super Admin views.
- **Testing Requirements:** Strict RBAC penetration tests (ensure Cashier cannot hit P&L API, Technician cannot hit POS/Settings API), P&L COGS + Expense math tests, repair part inventory deduction tests.
- **Completion Criteria:** All 25 Owner modules, Employee permissioned views, and Super Admin controls work seamlessly with verified RBAC isolation.

---

## Phase 6: QA, Performance Optimization, Real Data Onboarding & Launch

- **Objective:** Full end-to-end verification, security hardening, Core Web Vitals optimization, purge of demo records (`is_demo = true`), import of real Vinayak Mobile catalogue/prices/IMEIs, and production deployment.
- **Required Pages / Features:** Full platform regression & production polish.
- **Testing Requirements:** Playwright E2E suite (Customer journey, Repair flow, POS billing, Staff RBAC), load/performance profiling, mobile cross-device testing, Owner UAT sign-off.
- **Completion Criteria:** Zero critical/high bugs, real shop data verified by owner, `is_demo` data purged, SSL + automated DB backups active, and production site live.
