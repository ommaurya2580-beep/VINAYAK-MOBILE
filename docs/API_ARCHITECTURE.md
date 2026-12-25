# API ARCHITECTURE — VINAYAK MOBILE

> **Document Status:** Proposed REST API Blueprint  
> **Runtime:** Node.js via Next.js Route Handlers (`/api/v1/*`)  
> **Validation & Security:** Zod request/response schemas, HTTP-only session cookies, Role + Module-Permission middleware, Rate Limiting on auth/enquiry endpoints.

---

## 1. API Design Standards

- **Base Path:** `/api/v1`
- **Envelope Format:**
  - Success: `{ "success": true, "data": ..., "meta": { "page": 1, "limit": 20, "total": 45 } }`
  - Error: `{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [...] } }`
- **Authentication:** HTTP-only `Secure`, `SameSite=Lax` JWT/Session cookie + short-lived refresh rotation.
- **RBAC Enforcement:** Every non-public endpoint runs two guards:
  1. `requireAuth(allowedRoles)` — verifies authenticated session (`CUSTOMER`, `EMPLOYEE`, `SHOP_OWNER`, `SUPER_ADMIN`).
  2. `requirePermission(moduleKey, action)` — for `EMPLOYEE`, checks `user_permissions` in DB; `SHOP_OWNER` and `SUPER_ADMIN` bypass module restrictions within their scope.
- **Public Sensitive Field Stripping:** Public catalogue endpoints **never** expose `cost_price`, `supplier_id`, `imei_1`, or internal profit margins.

---

## 2. Public Storefront & Customer Endpoints

### 2.1 Catalogue, Search & Recommendations
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/storefront/home` | Public | Returns active announcement bar, hero banners, brand list, trending, latest, best sellers, offers, store gallery, and reviews. |
| `GET` | `/api/v1/products` | Public | Paginated listing with filters: `category`, `brand`, `minPrice`, `maxPrice`, `ram`, `storage`, `has5g`, `inStock`, `sort`, `q`. |
| `GET` | `/api/v1/products/[slug]` | Public | Full product details, variants, specs, live store availability badge, related products, and compatible accessories. |
| `GET` | `/api/v1/products/compare?ids=...` | Public | Returns normalized side-by-side specification matrix for up to 4 products. |
| `GET` | `/api/v1/search/suggest?q=...` | Public | Fast typeahead suggestions across products, brands, and repair services. |
| `GET` | `/api/v1/accessories/compatible?deviceId=...` | Public | Returns exact-fit covers, tempered glass, chargers, and cables for a chosen phone model. |
| `POST` | `/api/v1/recommendations/phone-finder` | Public | Budget-Based Mobile Finder & AI Product Advisor: scores catalogue devices against budget, primary usage, and preferences. |

### 2.2 Repair Portal (Public + Customer)
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/repairs/services` | Public | Lists repair service categories & estimator pricing matrix by brand/model/issue. |
| `POST` | `/api/v1/repairs/estimate` | Public | Calculates indicative repair estimate range and estimated turnaround hours. |
| `POST` | `/api/v1/repairs/bookings` | Public | Creates online repair booking, generates `ticket_no`, triggers owner/technician notification. |
| `GET` | `/api/v1/repairs/track?ticketNo=...&phone=...` | Public (Verified) | Returns sanitized timeline & current status when both Ticket No and last 4/full digits of phone match. |

### 2.3 Enquiries, EMI & Reviews
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/enquiries` | Public (Rate-limited) | Logs WhatsApp product enquiry click, Exchange valuation request, EMI enquiry, or Contact form submission. |
| `POST` | `/api/v1/emi/calculate` | Public | Deterministic EMI breakdown calculation (also runnable client-side for zero latency). |
| `GET` | `/api/v1/products/[slug]/reviews` | Public | Lists approved reviews & rating histogram. |
| `POST` | `/api/v1/products/[slug]/reviews` | Customer | Submits customer review (auto-tags `is_verified_buyer` if linked to a completed invoice). |

---

## 3. Authentication & Customer Account Endpoints

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Public | Registers new Customer account. |
| `POST` | `/api/v1/auth/login` | Public | Authenticates Customer, Employee, Owner, or Super Admin. |
| `POST` | `/api/v1/auth/logout` | Authenticated | Clears session cookie. |
| `GET` | `/api/v1/auth/me` | Authenticated | Returns current user profile, role, and granted `permissions[]`. |
| `GET/POST/DELETE` | `/api/v1/account/wishlist` | Customer | Sync and manage saved products. |
| `GET/POST` | `/api/v1/account/recently-viewed` | Customer | Record and retrieve recently viewed products. |
| `GET` | `/api/v1/account/orders` | Customer | List purchases + download GST invoice PDF. |
| `GET` | `/api/v1/account/repairs` | Customer | List personal repair bookings & job card progress. |
| `GET` | `/api/v1/account/warranties` | Customer | View active/expired OEM & repair warranties. |
| `GET/PATCH` | `/api/v1/account/notifications` | Customer | Read and mark notifications as read. |

---

## 4. Shop Owner & Employee Admin Endpoints (`/api/v1/admin/*`)

*(Protected by `requirePermission(module, action)` so Employees only reach authorized endpoints)*

| Module Group | Endpoints | Key Operations |
| :--- | :--- | :--- |
| **Overview** | `GET /api/v1/admin/overview` | Today's revenue, net profit estimate, pending repairs, low stock, recent enquiries |
| **Catalog** | `CRUD /api/v1/admin/products`, `/categories`, `/brands`, `/compatible-accessories` | Create/update smartphones, laptops, tablets, accessories, specs, and compatibility |
| **Inventory & IMEI** | `GET /api/v1/admin/inventory`, `CRUD /api/v1/admin/imei`, `POST /api/v1/admin/stock/adjust` | Lookup/verify IMEI availability, record stock adjustments with audit reason |
| **Purchases & Suppliers** | `CRUD /api/v1/admin/suppliers`, `CRUD /api/v1/admin/purchases` | Log supplier invoices, bulk-import IMEIs on purchase intake, track payables |
| **POS & GST Billing** | `POST /api/v1/admin/pos/checkout`, `GET /api/v1/admin/invoices/[id]/pdf`, `GET /api/v1/admin/sales`, `POST /api/v1/admin/sales/[id]/return` | Atomic DB transaction: validate IMEI/stock → deduct inventory → compute CGST/SGST → create `sales_order` + `gst_invoice` + `payments` + `warranties` |
| **Customers & CRM** | `CRUD /api/v1/admin/customers`, `GET /api/v1/admin/customers/[id]/ledger` | Quick POS customer lookup by mobile number, lifetime purchase & repair history |
| **Repairs & Job Cards** | `CRUD /api/v1/admin/repairs/bookings`, `CRUD /api/v1/admin/repairs/job-cards`, `POST /api/v1/admin/repairs/job-cards/[id]/parts`, `POST /api/v1/admin/repairs/job-cards/[id]/status` | Convert booking to job card, assign technician, deduct spare parts, upload intake/completion images, advance workflow |
| **Warranty, EMI & Exchange** | `CRUD /api/v1/admin/warranties`, `CRUD /api/v1/admin/emi-records`, `CRUD /api/v1/admin/exchange-records` | Manage NBFC EMI records, trade-in phone valuations, and warranty claims |
| **Finance & Reports** | `CRUD /api/v1/admin/expenses`, `GET /api/v1/admin/reports/pnl`, `GET /api/v1/admin/reports/gst`, `GET /api/v1/admin/reports/analytics` | Expense logging, automated COGS/P&L calculation, GSTR-1 summary export, dead-stock & brand margin analytics |
| **Marketing & Storefront** | `CRUD /api/v1/admin/offers`, `CRUD /api/v1/admin/banners`, `CRUD /api/v1/admin/gallery`, `PATCH /api/v1/admin/reviews/[id]` | Update banners, announcement bar, festival deals, real store gallery, moderate reviews |
| **Staff & Attendance** | `CRUD /api/v1/admin/staff`, `PUT /api/v1/admin/staff/[id]/permissions`, `GET/POST /api/v1/admin/attendance` | Manage employees, set per-module RBAC matrix, record daily attendance |
| **Settings & Uploads** | `GET/PATCH /api/v1/admin/settings`, `POST /api/v1/admin/uploads` | Shop GSTIN/contact config, secure signed/validated image uploads |

---

## 5. Super Admin Endpoints (`/api/v1/super-admin/*`)

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/super-admin/health` | DB latency, storage usage, runtime metrics |
| `GET` | `/api/v1/super-admin/audit-logs` | Cross-module security & financial audit log search |
| `CRUD` | `/api/v1/super-admin/owners` | Provision or suspend Shop Owner accounts / store branches |
| `POST` | `/api/v1/super-admin/demo-data/purge` | Safely removes all `is_demo = true` rows prior to production go-live |
| `GET/PATCH` | `/api/v1/super-admin/feature-flags` | Enable/disable Payment Gateway, SMS, or WhatsApp Cloud API integrations |

---

## 6. External Integration Strategy

| Integration | Phase | Implementation Approach |
| :--- | :---: | :--- |
| **WhatsApp Enquiry** | Phase 2–3 | Deep-link generator (`https://wa.me/<shop_whatsapp>?text=...`) with structured product/repair/exchange context; tracked via `/api/v1/enquiries`. |
| **WhatsApp Cloud API** | Future / Optional | Automated template messages for Repair Ready for Pickup & Digital Invoice PDF links. |
| **Google Maps** | Phase 2 | Embedded Maps iframe / Maps JS API with verified shop coordinates and "Get Directions" deep link. |
| **Email Notifications** | Phase 3–4 | Transactional SMTP / Resend API for account verification, repair updates, and invoice PDF delivery. |
| **Payment Gateway (UPI/Cards)** | Future Phase | Razorpay / Cashfree webhook-verified online checkout (deferred until shop confirms online payment policy). |
| **SMS Notifications** | Future Phase | DLT-compliant Indian SMS gateway (MSG91) for OTP & repair alerts (deferred until DLT registration). |
