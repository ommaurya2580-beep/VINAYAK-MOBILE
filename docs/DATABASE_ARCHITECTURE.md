# DATABASE ARCHITECTURE — VINAYAK MOBILE

> **Document Status:** Proposed Relational Schema (PostgreSQL + Prisma ORM)  
> **Key Design Priorities:** Serialized IMEI traceability, GST compliance, granular Employee RBAC, non-destructive demo isolation (`is_demo`), and full auditability.

---

## 1. Database Engine & Core Conventions

- **Engine:** PostgreSQL 16+ (Relational ACID guarantees essential for POS billing, IMEI uniqueness, and stock ledger consistency).
- **ORM:** Prisma ORM (`prisma/schema.prisma`) with strict migration history.
- **Primary Keys:** `UUID` (`uuid_generate_v4()` / `cuid()`) for external safety + human-readable sequential business codes (`invoice_no`, `ticket_no`, `po_no`).
- **Monetary Values:** `NUMERIC(12, 2)` (never floating-point) in INR (`₹`).
- **Soft Deletes & Demo Flag:** `deleted_at` for critical business entities (invoices/customers/products never hard-deleted after billing) and `is_demo BOOLEAN DEFAULT false` so demo data can be safely purged prior to live shop launch.

---

## 2. Entity-Relationship Overview

```mermaid
erDiagram
    USERS ||--o| EMPLOYEE_PROFILES : "has staff details"
    USERS ||--o| CUSTOMERS : "links customer profile"
    ROLES ||--o{ ROLE_PERMISSIONS : "grants"
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : "defined in"

    CATEGORIES ||--o{ PRODUCTS : "contains"
    BRANDS ||--o{ PRODUCTS : "manufactures"
    PRODUCTS ||--o{ PRODUCT_VARIANTS : "has SKUs"
    PRODUCT_VARIANTS ||--o{ INVENTORY_ITEMS : "tracked by IMEI/Serial"
    PRODUCT_VARIANTS ||--o{ STOCK_MOVEMENTS : "logs qty changes"

    SUPPLIERS ||--o{ PURCHASE_ORDERS : "supplies"
    PURCHASE_ORDERS ||--o{ PURCHASE_ORDER_ITEMS : "contains"

    CUSTOMERS ||--o{ SALES_ORDERS : "places"
    SALES_ORDERS ||--o{ SALES_ORDER_ITEMS : "includes"
    SALES_ORDERS ||--|| GST_INVOICES : "generates"
    SALES_ORDERS ||--o{ PAYMENTS : "settled via"
    SALES_ORDERS ||--o| EMI_RECORDS : "financed by"
    SALES_ORDERS ||--o| EXCHANGE_RECORDS : "offsets via trade-in"

    CUSTOMERS ||--o{ REPAIR_BOOKINGS : "books"
    REPAIR_BOOKINGS ||--o| REPAIR_JOB_CARDS : "converted to"
    REPAIR_JOB_CARDS ||--o{ REPAIR_JOB_PARTS : "consumes stock"
    REPAIR_JOB_CARDS ||--o{ REPAIR_STATUS_HISTORY : "tracks timeline"
```

---

## 3. Detailed Table Specifications

### 3.1 Authentication, Users, RBAC & Staff Attendance
| Table | Key Columns | Purpose |
| :--- | :--- | :--- |
| `users` | `id`, `name`, `phone` (unique), `email` (unique), `password_hash`, `role` (`CUSTOMER`, `EMPLOYEE`, `SHOP_OWNER`, `SUPER_ADMIN`), `is_active`, `last_login_at`, `created_at` | Unified identity table across website and dashboards. |
| `permissions` | `id`, `module_key` (e.g., `pos_billing`, `imei`, `pnl`), `action` (`read`, `create`, `update`, `delete`, `export`), `description` | Master catalog of granular dashboard permissions. |
| `user_permissions` | `id`, `user_id` (FK), `permission_id` (FK), `granted_by` (FK → `users`) | Per-employee permission assignments controlled by Shop Owner. |
| `employee_profiles` | `id`, `user_id` (FK unique), `staff_code`, `preset_role` (`CASHIER`, `SALES`, `TECHNICIAN`, `MANAGER`), `designation`, `salary_monthly`, `joined_at`, `emergency_contact` | HR metadata for staff members. |
| `attendance_records` | `id`, `employee_id` (FK), `date`, `status` (`PRESENT`, `ABSENT`, `HALF_DAY`, `LEAVE`), `check_in_at`, `check_out_at`, `marked_by`, `notes` | Daily attendance register (unique on `employee_id + date`). |
| `audit_logs` | `id`, `actor_user_id`, `action`, `entity_type`, `entity_id`, `old_value` (JSONB), `new_value` (JSONB), `ip_address`, `created_at` | Immutable trail of price changes, IMEI edits, bill cancellations, and permission changes. |

### 3.2 Product Catalogue & Compatibility
| Table | Key Columns | Purpose |
| :--- | :--- | :--- |
| `categories` | `id`, `parent_id` (nullable self-FK), `name`, `slug` (unique), `type` (`SMARTPHONE`, `LAPTOP`, `TABLET`, `ACCESSORY`), `sort_order`, `is_active` | Supports top-level categories + all 15 accessory subcategories. |
| `brands` | `id`, `name`, `slug` (unique), `logo_url`, `is_featured`, `sort_order` | Apple, Samsung, OnePlus, Xiaomi, Vivo, Oppo, Realme, etc. |
| `products` | `id`, `category_id`, `brand_id`, `name`, `slug` (unique), `short_desc`, `full_desc`, `hsn_code`, `gst_rate_percent`, `is_trending`, `is_latest`, `is_best_seller`, `is_active`, `is_demo`, `created_at` | Master product record with GST metadata (`hsn_code`, `gst_rate_percent`). |
| `product_variants` | `id`, `product_id`, `sku` (unique), `variant_label` (e.g. `8GB / 256GB / Titanium Black`), `ram_gb`, `storage_gb`, `color_name`, `color_hex`, `mrp`, `selling_price`, `cost_price_default`, `is_serialized`, `stock_qty`, `low_stock_threshold`, `is_active` | Handles color/storage SKUs; `is_serialized = true` for phones/tablets/laptops, `false` for bulk accessories. |
| `product_specifications` | `id`, `product_id`, `spec_group` (`Display`, `Processor`, `Camera`, `Battery`, `Connectivity`), `spec_key`, `spec_value`, `sort_order` | Structured key-value specs powering Product Details & Side-by-Side Comparison. |
| `product_images` | `id`, `product_id`, `variant_id` (nullable), `image_url`, `alt_text`, `is_primary`, `sort_order` | Clean product gallery images. |
| `compatible_accessories` | `id`, `device_product_id` (FK), `accessory_product_id` (FK), `compatibility_note` | Links phones (e.g., iPhone 15) to exact-fit covers, tempered glass, and chargers. |

### 3.3 Serialized IMEI Inventory, Suppliers & Purchases
| Table | Key Columns | Purpose |
| :--- | :--- | :--- |
| `suppliers` | `id`, `name`, `contact_person`, `phone`, `email`, `gstin`, `address`, `credit_days`, `opening_balance`, `is_active` | Wholesalers, brand distributors, and spare-parts vendors. |
| `purchase_orders` | `id`, `po_number` (unique), `supplier_id`, `invoice_no`, `purchase_date`, `subtotal`, `gst_total`, `grand_total`, `payment_status` (`PAID`, `PARTIAL`, `CREDIT`), `notes`, `created_by` | Stock intake & supplier billing records. |
| `purchase_order_items` | `id`, `purchase_order_id`, `variant_id`, `qty`, `unit_cost`, `gst_percent`, `line_total` | Line-level purchase pricing used for accurate COGS & P&L. |
| `inventory_items` | `id`, `variant_id`, `purchase_order_item_id` (nullable), `imei_1` (unique nullable), `imei_2` (unique nullable), `serial_no` (unique nullable), `status` (`IN_STOCK`, `RESERVED`, `SOLD`, `DEFECTIVE`, `RETURNED`), `cost_price`, `location_shelf`, `sold_order_item_id` | Individual device tracking by IMEI/Serial number. |
| `stock_movements` | `id`, `variant_id`, `inventory_item_id` (nullable), `movement_type` (`PURCHASE_IN`, `POS_SALE`, `REPAIR_PART_OUT`, `ADJUSTMENT_ADD`, `ADJUSTMENT_SUB`, `RETURN_IN`), `qty_delta`, `reference_id`, `reason`, `performed_by`, `created_at` | Complete ledger of every stock increment/decrement. |

### 3.4 Customers, POS Billing, GST Invoices, EMI & Exchange
| Table | Key Columns | Purpose |
| :--- | :--- | :--- |
| `customers` | `id`, `user_id` (nullable FK), `full_name`, `phone` (unique), `email`, `address`, `city`, `pincode`, `customer_gstin`, `notes`, `is_demo`, `created_at` | Supports both walk-in POS buyers (phone-only) and registered website users. |
| `sales_orders` | `id`, `order_no` (unique), `customer_id`, `sold_by_user_id`, `channel` (`POS_IN_STORE`, `ONLINE_ENQUIRY`), `subtotal`, `discount_total`, `exchange_deduction`, `tax_total`, `grand_total`, `status` (`COMPLETED`, `HOLD`, `CANCELLED`, `RETURNED`), `sold_at`, `is_demo` | Master sales transaction. |
| `sales_order_items` | `id`, `sales_order_id`, `variant_id`, `inventory_item_id` (nullable), `qty`, `unit_price`, `discount`, `hsn_code`, `gst_rate`, `cgst_amount`, `sgst_amount`, `igst_amount`, `line_total`, `cost_price_snapshot` | Captures tax split & COGS snapshot at sale time for accurate historical P&L. |
| `gst_invoices` | `id`, `sales_order_id` (unique FK), `invoice_number` (unique, e.g., `VM/26-27/00145`), `invoice_date`, `place_of_supply`, `shop_gstin_snapshot`, `customer_gstin_snapshot`, `pdf_url`, `is_credit_note` | Immutable GST tax invoice record. |
| `payments` | `id`, `sales_order_id`, `method` (`CASH`, `UPI`, `CARD`, `BANK_TRANSFER`, `EMI_FINANCE`), `amount`, `reference_no`, `paid_at`, `recorded_by` | Supports split payments on a single POS bill. |
| `emi_records` | `id`, `sales_order_id`, `customer_id`, `financier_name`, `loan_account_no`, `down_payment`, `financed_amount`, `tenure_months`, `monthly_emi`, `approval_status`, `notes` | Tracks NBFC/bank EMI deals done in-store. |
| `exchange_records` | `id`, `sales_order_id` (nullable), `customer_id`, `old_brand`, `old_model`, `old_imei`, `condition_grade`, `quoted_value`, `final_deduction_value`, `disposition` (`RESALE_STOCK`, `PARTS`, `SCRAP`), `status` | Covers both online exchange enquiries and completed in-store trade-ins. |
| `warranties` | `id`, `customer_id`, `sales_order_item_id` (nullable), `repair_job_card_id` (nullable), `warranty_type` (`OEM`, `STORE_REPAIR`, `EXTENDED`), `imei_or_serial`, `start_date`, `end_date`, `terms`, `status` | Customer-facing and admin-searchable warranty tracking. |

### 3.5 Repair Services, Bookings & Job Cards
| Table | Key Columns | Purpose |
| :--- | :--- | :--- |
| `repair_services` | `id`, `service_type` (`DISPLAY`, `BATTERY`, `CHARGING_PORT`, `SOFTWARE`, `HARDWARE`, `ACCESSORY_INSTALL`, `GENERAL`), `brand_id` (nullable), `device_model_pattern`, `title`, `estimated_min_price`, `estimated_max_price`, `estimated_hours`, `warranty_days`, `is_active`, `is_demo` | Powers Repair Services pages & Repair Price Estimator. |
| `repair_bookings` | `id`, `ticket_no` (unique), `customer_id`, `repair_service_id` (nullable), `device_brand`, `device_model`, `issue_description`, `preferred_date`, `preferred_slot`, `estimated_quote`, `booking_source` (`ONLINE`, `WALK_IN`, `WHATSAPP`), `status` | Online & walk-in booking intake. |
| `repair_job_cards` | `id`, `job_no` (unique), `booking_id` (nullable), `customer_id`, `technician_id` (FK → `users`), `device_brand`, `device_model`, `imei_or_serial`, `intake_condition_json` (scratches, SIM tray, liquid damage, accessories received), `diagnosis_notes`, `parts_total`, `labor_charge`, `discount`, `final_total`, `status` (`RECEIVED`, `DIAGNOSED`, `WAITING_PARTS`, `IN_PROGRESS`, `QC_DONE`, `READY_FOR_PICKUP`, `DELIVERED`, `CANCELLED`), `promised_at`, `completed_at`, `delivered_at`, `is_demo` | Full operational repair workbench record. |
| `repair_job_parts` | `id`, `job_card_id`, `variant_id`, `qty`, `unit_cost`, `unit_price` | Deducts spare parts from shop inventory when consumed in a repair. |
| `repair_images` | `id`, `job_card_id`, `stage` (`INTAKE`, `DURING`, `COMPLETED`), `image_url`, `caption`, `uploaded_at` | Prevents physical damage disputes with before/after photos. |
| `repair_status_history` | `id`, `job_card_id`, `status`, `note`, `updated_by`, `created_at` | Customer-visible timeline on `/repair/track`. |

### 3.6 Finance, Marketing, Engagement & Settings
| Table | Key Columns | Purpose |
| :--- | :--- | :--- |
| `expense_categories` | `id`, `name` (Rent, Salary, Electricity, Marketing, Parts Petty Cash, Misc) | Categorization for P&L reporting. |
| `expenses` | `id`, `category_id`, `title`, `amount`, `expense_date`, `payment_method`, `receipt_url`, `notes`, `recorded_by`, `is_demo` | Daily shop expenses feeding P&L module. |
| `offers` | `id`, `title`, `slug`, `badge_text`, `discount_type`, `discount_value`, `applicable_scope`, `banner_image_url`, `starts_at`, `ends_at`, `is_active`, `is_demo` | Special offers & marketing campaigns. |
| `banners` | `id`, `placement` (`HERO_CAROUSEL`, `SMARTPHONES_TOP`, `ACCESSORIES_TOP`, `ANNOUNCEMENT`), `title`, `subtitle`, `cta_text`, `cta_url`, `image_url`, `sort_order`, `is_active` | Powers homepage carousel and promotional banners. |
| `store_gallery` | `id`, `category` (`EXTERIOR`, `INTERIOR`, `PRODUCT_DISPLAY`), `title`, `image_url`, `sort_order`, `is_active` | Stores verified real Vinayak Mobile photographs. |
| `wishlists` | `id`, `user_id`, `product_id`, `variant_id` (nullable), `created_at` | Customer saved items. |
| `recently_viewed` | `id`, `user_id`, `product_id`, `viewed_at` | Logged-in recently viewed sync. |
| `product_reviews` | `id`, `product_id`, `customer_id`, `rating` (1–5), `title`, `comment`, `is_verified_buyer`, `is_approved`, `created_at` | Product & store reviews. |
| `enquiries` | `id`, `type` (`PRODUCT_WHATSAPP`, `EXCHANGE`, `CONTACT`, `EMI`), `customer_name`, `phone`, `product_id` (nullable), `payload_json`, `status` (`NEW`, `CONTACTED`, `CONVERTED`, `CLOSED`), `assigned_to`, `created_at` | Tracks all online leads so no customer enquiry is lost. |
| `notifications` | `id`, `user_id` (nullable), `target_role` (nullable), `title`, `message`, `link_url`, `is_read`, `created_at` | In-app notifications for customers, staff, and owner. |
| `store_settings` | `key` (PK), `value_json`, `updated_by`, `updated_at` | Shop name, address, GSTIN, WhatsApp number, invoice prefix, warranty terms, demo mode flag. |
