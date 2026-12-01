# VÉRON 2.0 — Recommended Architecture & Migration Plan

| | |
|---|---|
| **Document ID** | ARCH-V2-00 |
| **Version** | 0.2 (Approved in principle 2026-12-02, with owner decisions applied; detailed design happens in Phases 3–4) |
| **Date** | 2026-12-02 |
| **Phase 0 deliverable** | 6 Recommended architecture and migration plan |
| **Related** | [Audit](../audit/v2-phase-00-repository-audit.md) · [Decision log](../decisions/README.md) · [Domain inventory](v2-domain-inventory.md) |

This is a direction-setting document. It fixes the architectural *style*, module boundaries and the cross-cutting rules. Schemas, API contracts and sequence diagrams are produced and approved later in Phases 3 and 4.

---

## 1. Architectural style: modular monolith on Next.js 16

One deployable Next.js application, internally split into **domain modules** with explicit public interfaces. There are no microservices and no separate API server (ADR-0001).

```
                         ┌──────────────────────── Vercel (one Next.js 16 project) ────────────────────────┐
 Browser ── HTTPS ──►    │  proxy.ts (optimistic auth redirects only — never the only authorisation check)  │
                         │                                                                                  │
                         │  app/  ── routes (RSC pages, Server Actions, Route Handlers) — thin              │
                         │    (storefront)  (account)  (checkout)  admin/  api/{payhere,tryon,uploads,auth} │
                         │                              │ calls                                             │
                         │  src/modules/<domain>/ ── application services (use cases, authorisation, txns)  │
                         │        catalog · search · cart · wishlist · checkout · orders · payments ·       │
                         │        promotions · shipping · identity · customers · content · media ·          │
                         │        tryon · notifications                                                     │
                         │                              │                                                   │
                         │  src/server/  db (Drizzle) · env (Zod) · storage (R2) · mail (Resend) · log      │
                         └───────────┬──────────────────┬──────────────────┬───────────────┬────────────────┘
                                     │                  │                  │               │
                          Neon PostgreSQL     Cloudflare R2       Resend           PayHere (sandbox)
                          (Drizzle, migrations) (media, try-on)   (transactional)  checkout + notify_url
                                                                                    │
                                                                         Try-on provider (adapter, ADR-0005)
```

### 1.1 Proposed source layout (finalised in Phase 3)

```
src/
  app/
    (storefront)/        home, [gender]/[category], collections/[slug], products/[slug], search, look/[slug], try-on
    (auth)/              sign-in, sign-up, forgot-password, reset-password, verify-email
    (account)/account/   profile, addresses, orders/[id], wishlist, security
    (checkout)/          cart, checkout, checkout/return, checkout/cancel, order-confirmation/[id]
    admin/               dashboard, products, categories, collections, inventory, orders, customers,
                         promotions, campaigns, looks  (layout enforces admin role server-side)
    api/                 payhere/notify, tryon/*, uploads/presign, auth/[...] , cron/*
  modules/<domain>/
    domain/              pure types, invariants, state machines (unit-tested, no I/O)
    application/         use-case functions; the ONLY entry point other modules/routes may import
    infrastructure/      Drizzle repositories, provider adapters
    schema.ts            Drizzle tables owned by this module
  components/ui/         design-system primitives (Phase 2)
  server/                db client, env schema, storage, mailer, rate-limit, logger, auth glue (server-only)
drizzle/                 generated SQL migrations (committed, reviewed)
specs/                   SDD source of truth
```

### 1.2 Boundary rules (enforced by lint rules and review)

1. Routes, Server Actions and Route Handlers stay **thin**. They parse input with Zod, call one application service and map the result.
2. Modules import one another **only through `application/`**. A module never writes another module's tables.
3. Every application service that reads or writes user-scoped or admin data performs its **own authorisation check** (Data Access Layer pattern from the Next 16 auth guide). `proxy.ts` is used only for optimistic redirects.
4. Anything secret lives in `server/` and modules marked `import 'server-only'`. The client receives DTOs, never DB rows.
5. Money is stored as **integer minor units** (cents) with an explicit currency. Amounts are never stored as floats.
6. Orders snapshot product name, variant, price and address at purchase time.

## 2. Key cross-cutting designs (to be detailed in Phases 3–4)

### 2.1 Rendering and data
- Storefront pages are Server Components using the Next 16 caching model. Catalogue reads are cached and tag-invalidated when admin edits data.
- Client components only where interaction requires them: carousel, drawers, variant picker, cart drawer and the try-on uploader.
- Cart: a DB-persisted cart keyed by a signed anonymous cart cookie, merged into the user's cart on sign-in.

### 2.2 Identity and access
- Providers: email/password (Argon2id via `@node-rs/argon2`) and Google OAuth.
- Roles: `customer`, `admin` (optionally `staff` later). Admin routes are checked in the layout, in every admin Server Action and in every service. RBAC is tested with an authorisation matrix.
- Email verification, password reset with single-use, hashed, time-limited tokens, and session revocation on password change.
- **Library: Better Auth 1.7.x with the Drizzle integration** (ADR-0003, accepted by owner 2026-12-02), with database sessions. Auth stays behind the `identity` module interface, so features never import the library directly.

### 2.3 Checkout and PayHere (sandbox)
State machine (finalised in the Phase 4 spec):

```
Order:   DRAFT → PENDING_PAYMENT → PAID → FULFILLING → SHIPPED → DELIVERED
                        │  └──────► PAYMENT_FAILED (retry allowed → PENDING_PAYMENT)
                        └─────────► CANCELLED / EXPIRED (stock released)
         PAID → REFUNDED / CHARGEBACK (admin, manual in v2)
Payment: INITIATED → PENDING(0) → SUCCESS(2) | CANCELLED(-1) | FAILED(-2) | CHARGEDBACK(-3)
```

- The **hash** is generated server-side: `UPPER(MD5(merchant_id + order_id + amount(2dp) + currency + UPPER(MD5(merchant_secret))))`.
- **`/api/payhere/notify`** (Route Handler) does the following:
  1. Parses the form body.
  2. Recomputes `md5sig` (`merchant_id + order_id + payhere_amount + payhere_currency + status_code + UPPER(MD5(secret))`) and compares it in constant time.
  3. Checks that merchant id, amount and currency match the stored order.
  4. Stores every raw event in `payment_events`.
  5. Applies the transition idempotently: unique `(provider, provider_payment_id, status_code)`, and the transition only moves forward.
  6. Commits order, payment and inventory in one transaction.
  7. Enqueues the confirmation email.
- The return URL **never** marks an order paid. It shows the status the server holds and polls until a terminal state or timeout.
- Reconciliation: the PayHere Retrieval API (OAuth client-credentials) checks orders stuck in `PENDING_PAYMENT` (ADR-0004).
- Infrastructure constraint: `notify_url` must be **publicly reachable**. Local development needs a tunnel. For staging, DEC-15 stays open until Phase 4/5. The preferred design gives narrowly scoped public access to `/api/payhere/notify` only, after a security assessment, rather than disabling all staging protection (RISK-03).

### 2.4 Media and storage
- Brand-static, versioned assets (approved photography, logo, campaign media used at build time) stay in `public/`.
- Admin-managed media (product images, campaign media, look images) go to an **R2 public-read bucket** via presigned PUT, after server-side MIME, size and dimension validation. Responsive derivatives are generated at upload so the app doesn't depend on Vercel image-optimisation quotas (ADR-0006). Public production delivery from R2 needs a custom domain, which is **deferred (DEC-04)**. The domain requirement and its annual cost must be evaluated and approved before this is needed.
- Try-on uploads and results go to a **separate private R2 bucket**, read through short-lived presigned GET URLs. Retention is enforced by an R2 lifecycle rule (≤ 1 day) plus explicit delete-on-request.

### 2.5 Virtual try-on module
`TryOnProvider` interface: `submit(personImageRef, garmentImageRef, options) → jobId` and `getResult(jobId) → {status, resultRef | error}`.
- Jobs are persisted in `tryon_jobs`. The UI polls. The feature flag `TRYON_PROVIDER = disabled | vertex | fashn | hf-space | …` controls which adapter runs.
- When the provider is `disabled` or fails, the UI says so honestly. It **never** shows a fake or composited "result" (non-negotiable rule from the brief).
- Guardrails:
  - signed-in users only, with an explicit consent checkbox and a per-user daily quota;
  - unavailable for children's products and minors' photos (DEC-10, approved);
  - automatic deletion within 24 h plus immediate user deletion (DEC-11, approved);
  - EXIF stripped before upload to the provider.
- **The provider is not chosen.** DEC-08 is conditionally approved for a Phase 5 feasibility spike only. No real-money cost is allowed without approval, there is no automatic switch to a paid provider, and non-commercial models are never used in a commercial deployment.

### 2.6 Notifications
Emails are written to an `email_outbox` table inside the business transaction and sent by an after-commit step (`after()` in Next) with retry from a cron route. Free-tier limits (100 a day) are respected with a guard.

### 2.7 Security baseline (detailed in Phase 4)
- Zod validation on every boundary.
- CSRF protection (Server Actions have origin checks; Route Handlers check origin or a signature).
- Rate limits on auth, try-on, discount-code and notify endpoints.
- Content Security Policy.
- Secrets only in Vercel environment variables, validated at boot by `server/env.ts`.
- Audit log for admin mutations.
- No card data ever touches VÉRON: PayHere hosts the card form.

---

## 3. Migration plan (from today's codebase)

**Recommended strategy: evolve in place, rebuild the application layer** (ADR-0002). The Next.js foundation, CI, Playwright config, protected images and QA evidence are kept. The single-page `App.tsx` storefront is replaced by route-based v2 pages, step by step through feature branches merged to `staging`. `main` (production) is promoted only at approved milestones.

| Step | What | Gate |
|---|---|---|
| M-0 | ~~Promote today's `staging` to `main`~~. **Rejected by owner 2026-12-02 (DEC-01).** Production (`main`) stays unchanged until the v2.0 release; `staging` is the VÉRON 2.0 development and integration branch. | Closed |
| M-1 | Foundation (implementation phase F, see roadmap): strict TS, env schema, `next/font`, module skeleton, Drizzle and Neon wiring, CI additions, test harness. No visible UI change. | Approved Phase 3–5 specs |
| M-2 | New design system and layout shell (header, footer, announcement bar) behind the existing home route. | Approved design spec |
| M-3 | The new homepage replaces the legacy sections. Legacy components are deleted in the same PR, and `veronData.ts` content moves to the DB seed. | Approved homepage spec + assets |
| M-4…n | Feature by feature (catalogue → accounts → cart and checkout → PayHere → admin → try-on). | Each feature spec approved |
| R-1 | v2 release candidate on `staging` → all release gates (Phase 13) → promote `staging → main` (the first and only promotion). | Explicit owner approval |

Rules carried over: no force-push, no history rewrite, no branch deletion, no changes to Vercel production settings without approval, protected images stay byte-identical, and existing `qa/visual-baseline/*` folders stay read-only.
