# PROJECT RISKS, DEPENDENCIES & MITIGATION PLAN — VINAYAK MOBILE

> **Document Status:** Planning & Risk Assessment

---

## 1. Critical Blockers & External Dependencies

| ID | Risk / Dependency | Severity | Impact | Mitigation / Action Required |
| :---: | :--- | :---: | :--- | :--- |
| **R1** | **Reference Images & Shop Photos Missing from Workspace** | **CRITICAL** | Cannot inspect exact layouts, colors, typography, or render real store gallery without Refs #1–#8 and actual shop photos. | **Block Phase 1/2 UI coding** until assets are copied into `design-references/` and `shop-assets/`. |
| **R2** | **Unconfirmed Business & Legal Details** | **HIGH** | Cannot finalize GST invoice header, WhatsApp enquiry target number, Google Maps pin, or warranty terms. | Collect Owner Confirmation Checklist (address, GSTIN, phone, WhatsApp, timings, warranty policy) prior to Phase 2/4. |
| **R3** | **Scope Size (Storefront + 25 Owner Modules + Staff + Super Admin)** | **HIGH** | Trying to build everything in one pass leads to bugs, UI clutter, and delays. | Enforce strict 6-phase incremental delivery with approval gates after each phase. |
| **R4** | **Demo Data vs Real Shop Data Confusion** | **HIGH** | Visitors or staff could mistake demo prices (`₹`) or demo stock for real shop availability. | Flag all seed rows `is_demo = true`, display prominent `[DEMO MODE]` banner in staging, and require explicit purge before production launch. |

---

## 2. Technical & Operational Risks

| ID | Risk | Severity | Mitigation Strategy |
| :---: | :--- | :---: | :--- |
| **T1** | **IMEI Double-Selling / Concurrency Conflict at POS** | **HIGH** | Use PostgreSQL `UNIQUE` constraints on active `imei_1` + row-level transaction locking (`FOR UPDATE`) during POS checkout. |
| **T2** | **GST Calculation & Invoice Compliance Errors** | **HIGH** | Store explicit `hsn_code`, `gst_rate_percent`, and `place_of_supply` per item; validate tax-inclusive vs tax-exclusive pricing rules with the shop's CA/accountant before Phase 4 go-live. |
| **T3** | **Employee Data Leakage / Unauthorized Margin Viewing** | **HIGH** | Enforce RBAC at API middleware level (`requirePermission`) and strip `cost_price` / `profit` fields from Sales/Cashier/Technician DTOs. |
| **T4** | **Large Photo Uploads Slowing Storefront** | **MEDIUM** | Compress and convert uploaded banners, product photos, and repair images to `WebP`/`AVIF`; enforce upload file size limits and MIME validation. |
| **T5** | **WhatsApp / Email / SMS Deliverability & DLT Rules (India)** | **MEDIUM** | Start with zero-dependency `wa.me` deep links + transactional Email in Phases 2–3; defer automated SMS/WhatsApp Cloud API until DLT templates and Meta Business verification are completed. |
| **T6** | **Customer Privacy (India DPDP Act Readiness)** | **MEDIUM** | Protect repair tracking behind Ticket ID + Phone verification; encrypt/hash passwords with Argon2/bcrypt; restrict customer phone lists from unauthorized employee exports. |
| **T7** | **`pnpm` Not Installed Locally** | **LOW** | `npm 11.11.0` and `Node v24.14.1` are already installed and ready; either use `npm` or install `pnpm` if desired during Phase 1 setup. |

---

## 3. Infrastructure & Hosting Dependencies (To Confirm)

1. **Domain & DNS:** Confirm whether `vinayakmobile.in` / `.com` is already registered.
2. **Hosting Target:** Vercel (Next.js frontend/API) + Managed PostgreSQL (Supabase / Neon / RDS) + S3/R2 Storage — OR single VPS (Docker + PostgreSQL + Nginx).
3. **Automated Backups:** Daily PostgreSQL snapshots mandatory once real GST invoices, IMEIs, and repair ledgers go live.
