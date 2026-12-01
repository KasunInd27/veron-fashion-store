# VÉRON 2.0 — Initial Database Domain & Entity Inventory

| | |
|---|---|
| **Document ID** | DOM-V2-00 |
| **Version** | 0.1 (Inventory only — **not** a schema; the Drizzle schema is designed and approved in Phase 3) |
| **Date** | 2026-12-02 |
| **Phase 0 deliverable** | 10 Initial database domain/entity inventory |

Conventions planned for Phase 3: UUIDv7 primary keys, `created_at`/`updated_at` timestamptz, money as `integer` minor units plus a `currency` char(3), soft delete only where history matters (products, categories), and an owning module for each table.

## 1. Entities by module

| Module | Entity | Purpose / key attributes | Key relationships |
|---|---|---|---|
| identity | **User** | email (unique, citext), email_verified_at, name, image, password_hash (nullable for OAuth-only), role, status (active/suspended) | 1–N Account, Session, Address, Order |
| identity | **Account** | OAuth link: provider, provider_account_id (unique pair) | N–1 User |
| identity | **Session** | Session token, expires, ip, user_agent (database sessions under Better Auth, ADR-0003 accepted) | N–1 User |
| identity | **VerificationToken** | Hashed token, purpose (verify_email / reset_password), expires, consumed_at | N–1 User |
| customers | **Address** | name, phone, line1/2, city, district, postal_code, country, is_default_shipping/billing | N–1 User |
| catalog | **Category** | Tree (parent_id): Men › Shirts…, Women, Kids, Leather; slug, sort, SEO | self-ref; N–N Product |
| catalog | **Collection** | Curated sets: New Arrivals, Best Sellers, campaign capsules; manual or rule-based | N–N Product via CollectionProduct |
| catalog | **Product** | slug, name, description, material/care, gender/audience, status (draft/active/archived), base_price, compare_at_price, badges, SEO, published_at | 1–N Variant, ProductMedia |
| catalog | **ProductOption / OptionValue** | Colour (with swatch hex), Size (with size chart) | per product |
| catalog | **ProductVariant** | **SKU** (unique), option values, price override, compare_at, weight, barcode, is_active | N–1 Product; 1–1 InventoryItem |
| catalog | **ProductMedia** | Ordered images and video per product or colour, alt text, role (primary/hover/detail/on-model/try-on-garment) | → MediaAsset |
| inventory | **InventoryItem** | variant_id, on_hand, reserved, low_stock_threshold | 1–1 Variant |
| inventory | **InventoryMovement** | delta, reason (order_reserved / order_released / order_paid / admin_adjust / return), ref | ledger, append-only |
| cart | **Cart** | user_id nullable, anonymous_token_hash, currency, discount_code_id, expires_at | 1–N CartItem |
| cart | **CartItem** | variant_id, quantity, added_price_snapshot | N–1 Cart |
| wishlist | **WishlistItem** | user_id, product_id (+ optional variant) unique | — |
| catalog | **RecentlyViewed** | **Proposed client-side only** (localStorage), synced later if needed | — |
| promotions | **Promotion / DiscountCode** | code (unique, case-insensitive), type (percent/fixed/free_shipping), value, min_subtotal, starts/ends, usage_limit, per_customer_limit, scope (all/category/collection/product) | 1–N Redemption |
| promotions | **PromotionRedemption** | promotion_id, order_id, user_id/email | — |
| shipping | **ShippingZone / ShippingRate** | Sri Lanka districts or zones, flat or weight-based rate, free-shipping threshold, ETA text | — |
| orders | **Order** | number (human: VRN-xxxxx), user_id nullable (guest), email, status, currency, subtotal, discount_total, shipping_total, grand_total, placed_at | 1–N OrderItem, Payment, StatusHistory |
| orders | **OrderItem** | **snapshots**: product name, variant label, SKU, unit_price, qty, image | N–1 Order |
| orders | **OrderAddress** | Snapshot of shipping and billing address | N–1 Order |
| orders | **OrderStatusHistory** | from → to, actor (system/admin/payhere), note, at | N–1 Order |
| payments | **Payment** | provider = payhere, provider_payment_id, method, amount, currency, status, status_code, masked card (as sent by PayHere; **never PAN/CVV**) | N–1 Order |
| payments | **PaymentEvent** | Raw notify payload (sanitised), signature_valid, processed_at, outcome. Unique idempotency key | N–1 Payment |
| content | **Campaign / HeroSlide** | Placement (home_hero), position (1–3), headline, sub, CTA label and link, desktop/mobile media, schedule, theme (light/dark text) | → MediaAsset |
| content | **HomepageSection** | type (product_rail/video/editorial/look/promo), order, config JSON, active | — |
| content | **Look** (Shop the Look) | title, slug, media, status | 1–N LookItem |
| content | **LookItem** | product/variant, hotspot x/y (%) | N–1 Look |
| media | **MediaAsset** | bucket, key, mime, width, height, bytes, derivatives JSON, alt, uploaded_by | — |
| tryon | **TryOnJob** | user_id, garment variant/product, provider, provider_job_id, status, error, consent_at, expires_at | → TryOnAsset |
| tryon | **TryOnAsset** | kind (person_upload/result), private bucket key, sha256, deleted_at | N–1 TryOnJob |
| notifications | **EmailOutbox** | template, to, payload, status, attempts, last_error, sent_at, provider_id | — |
| marketing | **NewsletterSubscriber** | email, status (pending/confirmed/unsubscribed), token, source | — |
| platform | **AuditLog** | actor_id, action, entity, entity_id, before/after JSON, ip, at | — |
| platform | **RateLimitBucket** | key, window, count (if no Redis, see SVC table) | — |

## 2. Lifecycles that need state machines (specified in Phase 4)

Order, Payment, TryOnJob, EmailOutbox, NewsletterSubscriber, Product (draft → active → archived), Promotion (scheduled → active → expired).

## 3. Data decisions (resolved by owner 2026-12-02) and remaining questions

- **DEC-03 approved:** guest checkout allowed, with optional account creation after checkout. `Order.user_id` is nullable and `Order.email` is required. Guest orders can be linked to a newly created account by verified email.
- **DEC-05 approved:** LKR is the only store currency in v2.0. `currency` columns stay (fixed to `LKR` by constraint) so the design remains future-proof.
- **DEC-06 approved:** inventory is reserved for 30 minutes during payment (`InventoryItem.reserved` plus `InventoryMovement` `order_reserved` / `order_released`, released on expiry, cancel or failure).
- **DEC-02 approved:** Better Auth with Drizzle. The identity tables (User, Account, Session, Verification) follow the Better Auth Drizzle schema and are reviewed in Phase 3. Sessions are database-backed.
- **DEC-10 / DEC-11 approved:** TryOnJob and TryOnAsset may not reference children's products. Assets carry an `expires_at` ≤ 24 h and support immediate deletion.
- *Still open (Phase 1/3):* size systems (separate size charts for men, women, kids and leather).
