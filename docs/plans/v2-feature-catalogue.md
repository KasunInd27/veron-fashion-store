# VÉRON 2.0 — Feature Catalogue (Draft)

| | |
|---|---|
| **Document ID** | FCAT-V2-00 |
| **Version** | 0.1 (Draft; refined into the PRD and promoted to `specs/product/` in Phase 1) |
| **Date** | 2026-12-02 |
| **Phase 0 deliverable** | 8 Project feature catalogue draft |

Priority uses MoSCoW for **v2.0 release**. The phase column refers to the roadmap. "Reference" notes what was observed on the design reference (Libera.lk, homepage markup read 2026-12-02); VÉRON-original features are marked ★.

## A. Storefront experience

| FS | Feature | Key capabilities | Priority | Phase | Reference |
|---|---|---|---|---|---|
| FS-01 | Storefront shell & navigation | Announcement bar (rotating promos, dismissible); header with logo left, nav centred (Men · Women · Kids · Leather · New Arrivals), icons right (search, account, wishlist, cart with count); mega-menu on hover and keyboard focus; mobile drawer nav + optional bottom bar; sticky header behaviour; footer (service, policies, social, newsletter, payment marks) | Must | 6 | Libera has a two-row header, simple flyouts and a mobile bottom bar |
| FS-02 | Homepage & campaigns | 3-slide hero carousel (auto-rotate, pause on hover/focus, pause control, swipe, indicators, prev/next, desktop/mobile art, reduced motion); product rails (New Arrivals, Men, Women, Best Sellers); full-width campaign video; editorial image blocks; Shop the Look block; service/trust strip; newsletter; **admin-managed** section content | Must | 6 (static) → 11 (managed) | Libera: hero slideshow → rails → video → banners → Shop the Look → trust strip |
| FS-03 | Catalogue browsing (PLP) | Category and collection pages, filter (size, colour, price, category, availability), sort (new, price ↑↓, best-selling), pagination or "load more" with URL state, product counts, empty states | Must | 7 | |
| FS-04 | Product detail page (PDP) | Gallery with zoom (and pinch on mobile), colour and size selection with availability per variant, price/sale price, stock messaging, size guide, description/material/care, add to cart, add to wishlist, related products, "Complete the look", "Try it on" entry ★, breadcrumbs, structured data | Must | 7 | |
| FS-05 | Search | Overlay with debounced autocomplete (products, categories), keyboard navigation, recent searches, results page with filters, no-results suggestions; Postgres FTS + trigram | Must | 7 | Libera: search panel |
| FS-06 | Cart | Cart drawer and cart page, quantity update, remove, stock re-validation, persistent (anonymous cookie → merged on login), subtotal, discount code, shipping estimate, "recently viewed" in drawer | Must | 9 | Libera cart drawer includes note, shipping estimate, discount, recently viewed |
| FS-07 | Wishlist | Add/remove from card and PDP, wishlist page, guest wishlist in local storage merged on login, move to cart | Should | 8–9 | Not on Libera ★ |
| FS-08 | Recently viewed | Client-side list (last 12), shown on PDP and cart drawer | Should | 7 | Libera |
| FS-26 | Content pages | About, Contact, FAQ, Shipping, Returns, Terms, Privacy, Size guides | Must | 6 / 14 | Libera footer |
| FS-23 | Newsletter | Double opt-in sign-up, unsubscribe link, admin export | Could | 11 | |

## B. Customer & identity

| FS | Feature | Key capabilities | Priority | Phase |
|---|---|---|---|---|
| FS-09 | Authentication | Register (email/password), verify email, login, Google OAuth, logout, forgot/reset password, rate limiting, session management, account linking rules | Must | 8 |
| FS-10 | Customer account | Profile, address book (default shipping/billing), order history and details, order status tracking, wishlist, security (change password, sessions, delete account request) | Must | 8 |

## C. Commerce

| FS | Feature | Key capabilities | Priority | Phase |
|---|---|---|---|---|
| FS-11 | Checkout | Guest or registered (DEC-03), contact + shipping address (Sri Lankan districts), shipping method, billing = shipping default, discount application, order review, terms acceptance, order creation with stock reservation | Must | 9 |
| FS-12 | Orders | Order numbering, state machine, confirmation page, status history, customer view, cancellation rules | Must | 9 |
| FS-13 | PayHere payments (sandbox) | Server hash, hosted checkout redirect, verified notify, idempotency, return/cancel handling, reconciliation, payment status display | Must | 10 |
| FS-14 | Promotions & discount codes | Percent / fixed / free-shipping codes, validity windows, limits, scope, compare-at "sale" pricing | Should | 9 (apply) / 11 (manage) |
| FS-15 | Shipping | Zone and rate table, free-shipping threshold, ETA text | Must | 9 |

## D. Administration

| FS | Feature | Key capabilities | Priority | Phase |
|---|---|---|---|---|
| FS-16 | Admin core & RBAC | Admin layout, role checks at every layer, audit log, dashboard stats (orders today, revenue, low stock, pending payments) | Must | 8 (RBAC) / 11 |
| FS-17 | Catalogue management | Products, variants (SKU, price, stock), options, categories, collections, media upload and ordering, publish/draft | Must | 11 |
| FS-18 | Orders, payments & customers | Order list and filters, detail, status updates (with email), payment status and event log view, customer list and detail | Must | 11 |
| FS-19 | Content management | Hero campaign slides, homepage sections, Shop the Look looks with hotspots, announcement bar messages | Should | 11 |
| FS-24 | Media library | R2 uploads, derivatives, alt text, usage | Must | 11 |

## E. Signature & cross-cutting

| FS | Feature | Key capabilities | Priority | Phase |
|---|---|---|---|---|
| FS-20 | Shop the Look ★ | Editorial look image with product hotspots, add the whole look or single items, PDP "complete the look" | Should | 12 |
| FS-21 | Virtual Try-On ★ | Upload photo (with consent) → choose garment → async generation → result → go to PDP / add to cart; provider abstraction; honest failure; retention and delete | Should (feature-flagged) | Spike 5, build 12 |
| FS-22 | Transactional email | Verification, password reset, order confirmation, payment confirmation, status updates; outbox and retry | Must | 8–10 |
| FS-25 | SEO & analytics | Metadata, OG images, sitemap, robots, Product/Breadcrumb JSON-LD, privacy-respecting analytics (Vercel Web Analytics free tier, to be verified) | Should | 13 |
| FS-27 | Accessibility & performance baseline (NFR) | WCAG 2.2 AA, keyboard paths, reduced motion, Core Web Vitals budgets | Must | All, gated in 13 |

## F. Explicitly out of scope for v2.0 (candidates for later)
Multi-currency, multi-language, product reviews and ratings, loyalty programme, gift cards and e-vouchers, BNPL instalments (Mintpay/Koko, as seen on Libera), live payments (PayHere live), returns portal automation, native apps, marketplace or multi-vendor.
