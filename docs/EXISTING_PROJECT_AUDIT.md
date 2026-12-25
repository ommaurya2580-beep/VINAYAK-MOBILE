# EXISTING PROJECT AUDIT — VINAYAK MOBILE

> **Audit Date:** 2026-12-25  
> **Inspected Workspace:** `c:\Users\ommau\OneDrive\Desktop\vinayak mobile`  
> **Audit Method:** Direct directory listing and local CLI toolchain inspection (read-only)

---

## 1. Workspace Inspection Summary

| Audit Dimension | Finding | Notes |
| :--- | :--- | :--- |
| **Existing Framework** | **None** | Workspace directory is completely empty (greenfield project). |
| **Project Structure** | **None** | No `src/`, `app/`, `pages/`, `public/`, or config files present. |
| **Package Manager** | **npm `11.11.0` available** | `pnpm` is not installed (`pnpm: command not found`). |
| **Existing Dependencies** | **None** | No `package.json`, `package-lock.json`, or `requirements.txt`. |
| **Existing Components** | **None** | No UI components, layouts, or style files exist. |
| **Existing Assets** | **None (CRITICAL GAP)** | Reference designs and actual shop photographs are **not** in the workspace. |
| **Current Routes** | **None** | No frontend or API routes exist yet. |
| **Existing Backend** | **None** | No server, ORM, or API handlers exist. |
| **Database** | **None configured** | No local schema, migrations, or connection strings found. |
| **Authentication** | **None** | No auth provider or session layer configured. |
| **API Integrations** | **None** | No `.env` files, WhatsApp, Maps, or Payment SDKs configured. |
| **Current Build Status** | **N/A (Not initialized)** | No build pipeline or Git repository initialized yet. |

---

## 2. Local Environment & Toolchain Check

Verified via read-only terminal inspection on Windows:

| Tool | Detected Version / Status | Assessment |
| :--- | :--- | :--- |
| **Operating System** | Windows | Compatible with Next.js & PostgreSQL local/cloud dev |
| **Node.js** | `v24.14.1` | Modern LTS/Current runtime; verify Next.js/Prisma compatibility (Node 20/22/24) |
| **npm** | `11.11.0` | Ready to use immediately; or install `pnpm` later if preferred |
| **Git** | `git version 2.51.2.windows.1` | Installed; recommend `git init` in Phase 1 |
| **Python** | `3.14.2` | Installed (useful for data/seed helper scripts if needed) |
| **pnpm** | Not installed | Not currently on PATH |
| **PostgreSQL / Docker** | *Not verified / Not initialized* | Need to confirm whether local PostgreSQL or managed cloud DB (e.g., Supabase/Neon/RDS) will be used |

---

## 3. Critical Gap Identified During Audit

### Missing Visual References & Shop Photography
The project brief states that 8 visual reference sets and real shop photographs already exist:
1. Main Homepage Design
2. Main Hero Banner – Vinayak Mobile
3. Latest Smartphones Banner
4. Mobile Accessories Banner
5. Complete Shop Exterior Image
6. Shop Interior Images
7. Product Display Images
8. Login Page Design

**Audit Finding:** None of these files are currently inside `c:\Users\ommau\OneDrive\Desktop\vinayak mobile`.  
Because the UI implementation must faithfully reproduce the approved visual designs and use genuine Vinayak Mobile photographs (never AI substitutes for shop photos), **UI implementation cannot be finalized until these assets are placed in the workspace or shared for inspection**.

---

## 4. Recommended Clean-Slate Architecture (Proposed)

Since the workspace is a clean slate, there is no legacy technical debt to migrate or refactor. We recommend initializing a unified, production-grade monorepo-friendly full-stack Next.js architecture:

- **Frontend & BFF:** Next.js 15+ (App Router), React 19, TypeScript (strict mode), Tailwind CSS
- **UI Primitives:** Accessible headless primitives (Radix UI / shadcn/ui pattern, customized strictly to Vinayak Mobile's reference design tokens — **not** generic default styling)
- **Backend / API:** Next.js Route Handlers (`/api/v1/*`) + Zod schema validation + Service-Repository layer
- **Database & ORM:** PostgreSQL + Prisma ORM (versioned migrations, strong relational constraints for IMEI/GST/RBAC)
- **Authentication:** Auth.js / JWT HTTP-only session cookies with role + granular permission checks
- **Media Storage:** Local `public/uploads` for dev + S3/R2-compatible object storage for production
- **PDF & Reporting:** Server-side GST Invoice PDF generation (`@react-pdf/renderer` or Puppeteer/Playwright print template) + CSV/Excel exports

---

## 5. Pre-Phase-1 Audit Checklist

Before running `create-next-app` or installing any packages (awaiting user approval):
- [ ] Confirm package manager choice (`npm` already available vs installing `pnpm`)
- [ ] Confirm database hosting preference (Local PostgreSQL vs Cloud Managed PostgreSQL such as Supabase/Neon)
- [ ] Upload/copy all 8 reference image sets and actual shop photos into a dedicated reference folder (e.g., `design-references/` and `shop-assets/`)
- [ ] Approve the proposed technology stack and Phase 1 scope
