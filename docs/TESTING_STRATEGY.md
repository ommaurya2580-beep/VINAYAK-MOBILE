# TESTING STRATEGY — VINAYAK MOBILE

> **Document Status:** Quality Assurance & Verification Plan  
> **Coverage:** Unit Tests, API Integration Tests, RBAC Security Tests, Visual Reference QA, Responsive & Performance Testing, UAT

---

## 1. Testing Pyramid & Toolchain (Proposed)

| Layer | Recommended Tools | Focus Areas |
| :--- | :--- | :--- |
| **Static & Type Safety** | TypeScript (`tsc --noEmit`), ESLint | Strict null checks, Zod schema alignment, zero unused code |
| **Unit Tests** | Vitest / Jest | GST calculation (CGST/SGST/IGST), EMI math, P&L COGS formulas, Indian currency formatters, AI recommender scoring, Luhn IMEI validation |
| **API & DB Integration** | Vitest + Test PostgreSQL DB | POS atomic checkout, concurrent IMEI double-sale lock, stock movement ledger integrity, purchase intake, repair booking & status transition rules |
| **RBAC & Security** | Automated API Auth Matrix Tests | Every `/api/v1/admin/*` and `/api/v1/super-admin/*` route tested against `CUSTOMER`, `CASHIER`, `SALES`, `TECHNICIAN`, `MANAGER`, `SHOP_OWNER`, `SUPER_ADMIN` |
| **End-to-End (E2E)** | Playwright | Complete user journeys across Desktop (`1440×900`) and Mobile (`390×844`) |
| **Performance & Accessibility** | Lighthouse CI / Axe-core | Core Web Vitals (LCP, CLS, INP), keyboard navigation, contrast checks, image optimization |

---

## 2. Critical Business Logic Test Cases

### 2.1 POS Billing, IMEI & GST Integrity
- Attempting to sell an IMEI already marked `SOLD` or `DEFECTIVE` must fail cleanly (`409 Conflict`).
- Two simultaneous cashiers checking out the same IMEI must allow only one transaction (`SELECT ... FOR UPDATE` / Prisma interactive transaction) and reject the second.
- Split payment sum (`Cash + UPI + Card + EMI + Exchange`) must equal `grand_total`; partial underpayment without credit mode must be blocked.
- GST Invoice math: Verify inclusive vs exclusive tax extraction, HSN code presence, sequential invoice numbering with zero gaps, and credit-note reversal restoring stock.

### 2.2 Repair Booking & Job Card Workflow
- Online booking creates a unique Ticket ID and notifies technicians/owner.
- Repair status tracking (`/repair/track`) must reject mismatched Ticket ID + Phone Number (prevents unauthorized customer data lookup).
- Adding spare parts to a Job Card must deduct accessory/part stock and record a `REPAIR_PART_OUT` movement.

### 2.3 Employee RBAC Isolation Matrix
Verify **server-side** denial (`403 Forbidden`) AND **UI** sidebar hiding for unauthorized modules:
- **Cashier:** Allowed POS Billing & Invoice Print; Blocked from P&L, Cost Price visibility, Expenses, Purchase Bills, Staff Mgmt, Settings.
- **Sales Employee:** Allowed Products & Customers; Blocked from P&L, Expenses, Invoices deletion, Staff Mgmt.
- **Technician:** Allowed Repair Mgmt & Job Cards; Blocked from POS Billing, Sales Reports, P&L, Settings.
- **Manager:** Allowed Inventory/Purchases/Repairs/Reports; Blocked from Settings & Owner permission escalation.

---

## 3. Visual Reference & Responsive QA Protocol

1. **Side-by-Side Reference Comparison:** Compare implemented `/`, `/smartphones`, `/accessories`, and `/login` screenshots directly against Refs #1–#8.
2. **Real Shop Photo Verification:** Confirm `StoreGallery`, `/about`, and `/location` render actual Vinayak Mobile photos with crisp aspect ratios and no broken URLs.
3. **Viewport Matrix:**
   - `1440 × 900` (Primary Desktop)
   - `1280 × 800` (Laptop)
   - `768 × 1024` (Tablet Portrait)
   - `390 × 844` (Mobile)
4. **Homepage Density Check:** Confirm advanced tools (AI finder, full filter drawer, EMI calculator, repair estimator) remain on dedicated pages so `/` stays clean and fast.

---

## 4. Phase-Gate & UAT Sign-Off

Before Phase 6 Go-Live:
- Shop Owner executes real-world UAT scripts: (a) Add 1 real smartphone with IMEI → (b) Sell via POS & print GST bill → (c) Create & complete 1 repair job card → (d) Verify P&L and daily cash summary → (e) Purge all `is_demo = true` test records.
