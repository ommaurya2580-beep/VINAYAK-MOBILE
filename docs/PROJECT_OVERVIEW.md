# PROJECT OVERVIEW — VINAYAK MOBILE

> **Document Status:** Planning & Analysis Stage (Pre-Implementation)  
> **Project Name:** Vinayak Mobile — Complete E-commerce Website & Mobile Shop Management Platform  
> **Prepared By:** Senior Software Architect / Product & Full-Stack Planner  

---

## 1. Executive Summary

**Vinayak Mobile** is a real Indian multi-brand mobile retail store, electronics accessories outlet, and mobile repairing center. Rather than building a generic online shopping template, this project establishes a unified **digital business ecosystem** connecting online customer discovery directly to physical in-store footfall, WhatsApp enquiries, repair job management, serialized IMEI inventory, POS/GST billing, staff operations, and owner financial visibility.

---

## 2. Business Classification & Offerings

### 2.1 Confirmed Business Scope (From Project Brief)
- **Business Name:** Vinayak Mobile
- **Business Type:** Multi-brand Mobile Retail Store, Electronics Accessories, and Mobile Repairing Services
- **Retail Product Categories:**
  - Smartphones (iPhones & Android Phones across all budgets)
  - Laptops & Tablets
  - Smartwatches
  - Audio: Bluetooth Earphones, TWS Earbuds, Headphones, Speakers
  - Power & Connectivity: Chargers, Data Cables, Power Banks
  - Protection & Storage: Mobile Covers, Tempered Glass, Screen Protectors, Memory Cards, Pendrives
  - Utility: Mobile Holders & Other Mobile Accessories
- **Repair & Technical Services:**
  - General Mobile Repairing
  - Display Replacement
  - Battery Replacement
  - Charging Port Repair
  - Software Services
  - Hardware Repairing
  - Mobile Accessories Installation (e.g., tempered glass, skins, protectors)

### 2.2 Core Business Objectives
1. **Increase Physical Store Visits:** Use local SEO, authentic shop photography, Google Maps integration, and real-time in-store availability indicators to drive walk-in traffic.
2. **Generate High-Intent WhatsApp & Call Leads:** Enable instant one-click WhatsApp product enquiries, exchange estimates, and Click-to-Call flows tailored to Indian retail buyer behavior.
3. **Showcase Complete Catalogue:** Present smartphones, laptops, tablets, and accessories with accurate specifications, filters, comparisons, and compatible accessory suggestions.
4. **Streamline Repair Bookings & Tracking:** Allow customers to estimate repair costs, book slots online, and track live repair status without repeatedly calling the shop.
5. **Digitize Daily Shop Operations:** Replace manual registers/spreadsheets with IMEI-level stock tracking, supplier/purchase logging, POS billing, GST invoicing, customer CRM, repair job cards, expense tracking, and P&L analytics.
6. **Control Employee Access:** Give cashiers, sales staff, technicians, and managers dedicated role-restricted dashboards.

---

## 3. Seven-Pillar Platform Ecosystem

| Pillar | Primary Users | Core Purpose |
| :--- | :--- | :--- |
| **A. Customer Website** | Walk-in & online shoppers | Brand showcase, catalogue browsing, WhatsApp/call enquiries, store discovery, offers, repair info |
| **B. Customer Account System** | Registered buyers & repair customers | Saved wishlist, recently viewed, purchase history, warranty tracking, repair tracking, notifications |
| **C. Product Catalogue** | Shoppers & sales staff | Multi-brand smartphones, laptops, tablets, and 15+ accessory categories with specs & comparison |
| **D. Repairing & Service Management** | Customers, Technicians, Owner | Price estimator, online booking, job cards, intake/delivery photos, live status tracking |
| **E. Shop Owner Dashboard** | Business Owner | 25 administrative modules covering inventory, IMEI, POS/GST billing, P&L, staff, and analytics |
| **F. Employee Dashboard** | Cashier, Sales, Technician, Manager | Permission-scoped workspace showing only modules authorized by the Shop Owner |
| **G. Super Admin Dashboard** | System / Platform Administrator | System configuration, user/owner provisioning, audit logs, security monitoring, backups |

---

## 4. Boundary Between Confirmed Facts, Proposed Design, and Demo Data

To protect business accuracy, this plan maintains a strict three-way separation:

1. **Confirmed Information (Given by Business):**
   - Shop name: **Vinayak Mobile**
   - Brand colors: **Red, White, and Gold/Yellow**
   - Product & repair service categories listed in Section 2.1
   - Requirement for 7 ecosystem pillars, 25 owner dashboard modules, RBAC employee dashboard, and reference-faithful UI
   - Reference image categories (8 named visual references + actual shop photos — *pending upload to workspace*)

2. **Proposed Architecture & Features (Recommended by Architect — Requires Approval):**
   - Next.js (App Router) + TypeScript + Tailwind CSS + PostgreSQL + Prisma ORM + REST APIs
   - Specific UI component hierarchy, database schema, API endpoints, and 6-phase rollout schedule
   - AI Product Recommendation logic (structured attribute/rule + LLM/scoring hybrid)

3. **Demo Data (Strictly Illustrative — Not Real Shop Data):**
   - 178–200+ sample catalog items across smartphones, laptops, tablets, watches, audio, and accessories
   - Sample INR (`₹`) prices, mock stock counts, sample repair estimates, and sample invoices
   - Every demo item must be flagged `is_demo: true` in the database and visibly labeled in staging/demo mode until replaced by real shop data.

4. **Pending Business Information (Requires Owner Confirmation):**
   - Physical shop address, pin code, Google Maps coordinates, opening hours
   - Official phone numbers, WhatsApp Business number, email address, GSTIN
   - Actual product inventory, live selling prices, IMEI lists, EMI partner banks/NBFCs (e.g., Bajaj Finserv, HDFC, etc.)
   - Repair warranty duration, return/exchange policies, and delivery/pickup rules
   - The 8 reference images and actual shop exterior/interior/product photographs

---

## 5. Planning Document Index

1. [PROJECT_OVERVIEW.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/PROJECT_OVERVIEW.md) — Business vision, scope, and ecosystem boundaries
2. [EXISTING_PROJECT_AUDIT.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/EXISTING_PROJECT_AUDIT.md) — Inspection of workspace, files, and local toolchain
3. [REFERENCE_IMAGE_MAPPING.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/REFERENCE_IMAGE_MAPPING.md) — Mapping of the 8 visual reference sets & gaps found
4. [COMPLETE_FEATURE_LIST.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/COMPLETE_FEATURE_LIST.md) — Full breakdown of Customer, Owner, Employee & Super Admin features
5. [WEBSITE_PAGE_STRUCTURE.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/WEBSITE_PAGE_STRUCTURE.md) — Complete sitemap, routes, and page responsibilities
6. [UI_UX_DESIGN_PLAN.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/UI_UX_DESIGN_PLAN.md) — Design system, Red/White/Gold palette, typography, and layout discipline
7. [DATABASE_ARCHITECTURE.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/DATABASE_ARCHITECTURE.md) — Relational PostgreSQL schema, IMEI tracking, GST & RBAC tables
8. [API_ARCHITECTURE.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/API_ARCHITECTURE.md) — REST API contracts, auth flows, and third-party webhooks
9. [DEVELOPMENT_ROADMAP.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/DEVELOPMENT_ROADMAP.md) — Phase-by-phase build plan with acceptance gates
10. [DEMO_DATA_PLAN.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/DEMO_DATA_PLAN.md) — Realistic Indian market catalog & operational seed blueprint
11. [TESTING_STRATEGY.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/TESTING_STRATEGY.md) — Unit, API, RBAC, UI responsiveness, and UAT test plan
12. [PROJECT_RISKS_AND_DEPENDENCIES.md](file:///c:/Users/ommau/OneDrive/Desktop/vinayak%20mobile/docs/PROJECT_RISKS_AND_DEPENDENCIES.md) — Blockers, compliance risks (GST/IMEI/DPDP), and mitigations
