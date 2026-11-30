# VÉRON — Phase 01 Audit & Next.js Migration Plan

- **Branch audited:** `feature/nextjs-architecture` @ `ef1ce3d`
- **Audit date:** 2026-11-30
- **Scope:** Read-only audit. No application code, config, dependencies or database were changed.
- **Verification run during audit:** `npm run lint` (`tsc --noEmit`) passes; `vite build` passes (27 modules, JS 323 kB / 92 kB gzip, CSS 48 kB / 8 kB gzip).

Labels used throughout:
- **[EXISTING]** is what the code does today.
- **[PROPOSED]** is a recommendation for later phases.

---

## 1. Current Architecture Overview [EXISTING]

VÉRON is a **single-page, client-only React application** that was generated from a Google Stitch / AI Studio design export. There is no routing library, no backend, no persistence and no network calls apart from images and Google Fonts.

```
index.html  ── loads Google Fonts (Playfair, Poppins, Red Hat Mono, Material Symbols)
  └─ src/main.tsx         createRoot(<App/>)
      └─ src/App.tsx      ALL application state (17 useState hooks) + handlers
          ├─ Navbar                 sticky header, scroll-spy highlight, mobile menu
          ├─ <main>
          │   ├─ HeroCampaign       3-slide auto-advancing campaign
          │   ├─ CollectionsSection Women / Men / New Arrivals editorial grid
          │   ├─ FeaturedCatalog    product grid + category/capsule filters
          │   ├─ BrandStorySection  manifesto
          │   ├─ Atelier3DSection   pointer-driven tilt "3D" material stage
          │   └─ TrendingAndSocial  capsules, social gallery, newsletter
          ├─ Footer                 nav, support links, currency selector
          ├─ Toast                  inline in App.tsx
          └─ DrawersAndModals.tsx   BagDrawer (bag → checkout → confirmed), ProductModal,
                                    SearchModal, WishlistDrawer, AccountDrawer,
                                    LookbookModal, SupportModal
src/data/veronData.ts   types + every piece of content (products, slides, capsules,
                        social looks, support articles, currency rates)
src/index.css           Tailwind v4 @theme design tokens + hero/tilt CSS
```

| Area | Finding |
|---|---|
| Source size | 11 TS/TSX files, ~3,230 lines. `DrawersAndModals.tsx` alone is 1,074 lines. |
| Routing | None. Navigation is `#hash` anchors with `preventDefault()` and `scrollIntoView({behavior:'smooth'})`. A scroll listener in `App.tsx` drives `activeSection`. |
| State management | Local `useState` in `App.tsx`, prop-drilled one level. No context, store, URL state or persistence. |
| Data | 100% static in `veronData.ts`. 6 products, 3 hero slides, 3 trending capsules, 4 social looks, 7 support articles, 3 currencies. |
| Images | 21 hot-linked `lh3.googleusercontent.com/aida/...` URLs (AI-Studio-generated assets). `ResilientImage` shows a branded placeholder on load failure. |
| Icons | Material Symbols Outlined via Google Fonts CSS ligatures. |
| Backend | **None.** No Express server, API routes, or server files. |
| Tests / lint | No tests. "lint" is just `tsc --noEmit`. No ESLint/Prettier. |
| Deployment | Vercel (Vite preset, no `vercel.json`). GitHub Actions `verify` job: `npm ci` → `tsc --noEmit` → `vite build` on push/PR to `main` and `staging`. |

### Dependencies

| Package | Declared | Used? | Purpose / note |
|---|---|---|---|
| react, react-dom | ^19.0.1 (19.3.1 installed) | ✅ | UI |
| vite, @vitejs/plugin-react, @tailwindcss/vite | deps | ✅ build only | Should be devDependencies; removed by migration |
| tailwindcss | ^4.3.3 (4.3.5) | ✅ | Styling (CSS-first `@theme`) |
| typescript | **^7.0.2** | ✅ | Native (Go) compiler. No JS compiler API (verified: `require('typescript').createProgram` is `undefined`). |
| **motion** | ^12.23.24 | ❌ **not imported anywhere** | All animation today is CSS transitions + React state |
| **lucide-react** | ^0.546.0 | ❌ **not imported** | Icons are Material Symbols |
| @google/genai | ^2.4.0 | ❌ | AI Studio leftover |
| express, @types/express | ^4.21.2 | ❌ | AI Studio leftover; no server code exists |
| dotenv, tsx, esbuild, autoprefixer | | ❌ | Unused (autoprefixer is unnecessary with Tailwind v4) |

The brief lists Motion and Lucide as part of the stack. They are installed, but **no code uses them**. Preserving the current UI means preserving CSS-driven animation, not Motion animation.

---

## 2. Existing Frontend Functionality Inventory [EXISTING]

### 2.1 Sections (all on one page)

| Section (id) | Interactivity |
|---|---|
| Navbar | Sticky, `backdrop-blur-md`; scroll-spy underline for hero/featured/collections/story; Men/Women links set the catalog filter and then scroll; mobile toggle menu; search, account, wishlist (filled heart + dot when non-empty) and bag (count badge) buttons |
| `#hero` HeroCampaign | 3 slides, 5.5 s auto-advance, pauses on hover or via the Pause/Auto toggle; prev/next; tab buttons; text cross-fade (180 ms copy-out → swap → in); slide clip-path + scale reveal; progress bar; pointer-tilted orbital SVG ring (md+) |
| `#collections` | Asymmetric 12-col grid; clicking a card sets the category and scrolls to the catalog; image hover-zoom 1.03 |
| `#featured` FeaturedCatalog | Category pills (All/Women/Men/New Arrivals); capsule chip with clear; "Shop All Pieces"/"Show Curated 4" toggle; per-card swatch selection; hover swaps to the alt image (opacity cross-fade); wishlist toggle; Quick Add (always size **M**); opens ProductModal |
| `#story` BrandStory | Static; CTA scrolls to 3D |
| `#immersive-3d` Atelier3D | 3 material finishes (CSS filter + gradient tint + optional SVG mesh); pointer-tilt with a stronger multiplier while pressed |
| `#trending` + social + newsletter | Capsule cards set the capsule filter; 4 social looks open LookbookModal; newsletter sets a local "subscribed" flag only |
| Footer | Category links, 7 support articles (modal), **currency selector USD/EUR/KRW** |

### 2.2 Commerce features: how each works today

| Feature | Current behavior | Real or mock |
|---|---|---|
| Catalog | `PRODUCTS` array; client-side filter by category, capsule, `featured` | Static |
| Product detail | Modal with front/detail image toggle, colour swatches, size buttons, provenance | Static; no URL, not shareable or indexable |
| Search | Substring match on name/material/colour/category | Client-only |
| Bag (cart) | `BagItem{key: id__color__size, qty}`; add/increment/decrement/remove; subtotal; $25 shipping under a $400 threshold; progress bar | In-memory; **pre-seeded with 2 items**; lost on refresh |
| Checkout | 5-field form (name, email, address, city, postal) → "Confirm Order" | **Fake.** Order id `VRN-${Math.random()}`, **hard-coded date `'Nov 28, 2026'`**, UI says "TOTAL CHARGED" but no payment happens |
| Orders / Account | AccountDrawer lists `orders` state | **Seeded mock order VRN-3819**; no login, no user |
| Wishlist | Array of product ids | In-memory; **pre-seeded** with 1 item |
| Currency | Static rates (EUR 0.92, KRW 1380), `Math.round` | Display only; rates hard-coded |
| Inventory / stock | Not modelled | — |
| Newsletter | Sets local boolean | Fake |
| Support/legal | Static articles | Static. The privacy text says "bag and wishlist preferences remain stored locally in your browser", which is **not true today**. |

### 2.3 Reusable UI elements

`ResilientImage` is the only extracted primitive. The following patterns are repeated inline many times and are good candidates to extract **without visual change**:

- Drawer shell (backdrop + right `aside`, max-w-md): Bag, Wishlist, Account
- Centered modal shell: Product, Search, Lookbook, Support
- Primary, secondary, inverse and pill buttons
- Section eyebrow (`font-mono text-mono-sm uppercase tracking-widest text-light-primary`) + heading
- Product line item (thumb + title + price): Bag, Wishlist, Search
- Swatch button, size button, quantity stepper

---

## 3. Design System & UI Preservation

### 3.1 Design tokens [EXISTING] (`src/index.css`, Tailwind v4 `@theme`)

- **Colour:** a warm Material-3-style light palette. Surface `#F7F5F0` (warm ivory), on-surface `#252525` (deep charcoal), primary `#7F3015`, primary-container/accent `#9E472A` (burnished terracotta), tertiary `#00515B`, outline-variant `#DCC1B9`, plus 5 surface-container steps. Light theme only; no dark mode.
- **Typography:** Playfair (display/headline, the variable font with `opsz` 5–1200), Poppins 300–600 (title/body/label), Red Hat Mono 400–500 (prices, eyebrows, meta). 16 named sizes with tuned line-height, tracking and weight, including `*-mobile` variants (e.g. `display-xl` 72/76 → `display-xl-mobile` 32/38).
- **Spacing:** `gutter-xs…xl` (4/8/16/24/32), `section` 96px, `page-margin` 48px. Container `max-w-[1440px]`, `px-gutter-lg lg:px-page-margin`.
- **Radius:** sharp editorial corners: `xs` 2px and `sm` 4px dominate.
- **Motion tokens:** `state-change` 180 ms, `image-reveal` 500 ms, `surface-enter` 320 ms, each with its own cubic-bezier.
- **Breakpoints:** Tailwind defaults (sm 640 / md 768 / lg 1024). Desktop nav at `lg`; product grid 1/2/4 columns.

### 3.2 Animations & interactions inventory [EXISTING]

| Animation | Mechanism |
|---|---|
| Hero slide reveal | CSS classes `.hero-slide-*` (opacity 900 ms, clip-path 950 ms, scale 5500 ms), inside `prefers-reduced-motion: no-preference` |
| Hero copy swap | `.hero-copy-out` + 180 ms timeout |
| Hero ring and Atelier stage tilt | Inline `transform: rotateX/rotateY` from pointer position, `.perspective-stage` / `.tilt-surface` |
| Image hover zoom / alt-image fade | Tailwind `group-hover:scale-[1.03]`, opacity transitions |
| Material finish | CSS `filter` utilities + gradient overlay |
| Colour/border hovers, arrow nudge | `transition-colors`, `group-hover:translate-x-1` |
| Drawers/modals | **No enter/exit animation.** They mount and unmount instantly. |

### 3.3 Latent design-token bug (important for "preservation")

`ease-image-reveal` and `ease-state-change` **generate no CSS** (verified in the built stylesheet). Tailwind v4 reads easing tokens from the `--ease-*` namespace, while the theme declares `--transition-timing-function-*`. The `duration-*` tokens do work. As a result, every element using those classes animates with the browser-default easing instead of the designed curves.

**Recommendation:** migrate the tokens *as they are* first so the site looks identical. Then fix the easing as a separate, deliberate, reviewable change, because fixing it slightly changes how the animations feel.

### 3.4 How to preserve the UI during migration [PROPOSED]

1. Copy `src/index.css` **verbatim** into `app/globals.css`. Tailwind v4 works the same in Next.js through `@tailwindcss/postcss`, so no token renaming is needed.
2. Move the `<body>` classes from `index.html` into `app/layout.tsx`. Keep `class="scroll-smooth"` on `<html>`.
3. **Fonts:** keep the existing Google Fonts `<link>` tags in the first migration step to guarantee identical rendering, especially Playfair's `opsz` axis. Moving to `next/font/google` (self-hosted, no layout shift) is a separate step, verified with screenshots.
4. Keep `ResilientImage` on a plain `<img>` at first. `next/image` changes the box model and loading behaviour; adopt it later with `remotePatterns`, or after images are re-hosted.
5. Mark the existing components `'use client'` and render them unchanged. Do not "improve" markup during the port.
6. Guard visual parity with **Playwright screenshot baselines** taken from the current Vite build at 375 / 768 / 1440 widths before migrating, then compared after.
7. Motion is the right tool for *new* animation (drawer enter/exit, route transitions), but only after parity has been signed off.

---

## 4. Technical Debt & Architectural Concerns [EXISTING]

### High
1. **No data layer.** Prices, totals, order ids and stock are all computed on the client. Nothing can be trusted for a real checkout.
2. **Mock-seeded state.** The bag, wishlist and order history start with fake data. The checkout shows "TOTAL CHARGED" and a hard-coded date.
3. **No URLs for products, categories or checkout.** Nothing is shareable or SEO-indexable, the browser back button does nothing, and deep linking is impossible.
4. **Hot-linked AI-Studio image URLs** (`lh3.googleusercontent.com/aida/...`) are not under project control and may expire. Re-host them before production use.
5. **`tsconfig` has no `strict` mode** and carries AI-Studio leftovers (`experimentalDecorators`, `useDefineForClassFields:false`, `allowJs`, `@/*` mapped to the repo root).

### Medium
6. `App.tsx` is a god component (17 state hooks); `DrawersAndModals.tsx` is 1,074 lines.
7. **Impure state updater in `HeroCampaign`:** the auto-advance interval calls `setCopyOut` and schedules timers *inside* the `setCurrentSlide` updater. React StrictMode, which Next.js enables in development, double-invokes updaters. This can cause flicker or double timers in dev, so fix it during the port.
8. **Accessibility gaps:** modals have no focus trap, no initial focus or focus restore, and no body scroll lock. Backdrop click targets are mouse-only. `role="tablist"` is used without tabpanels or arrow-key support. Hero auto-rotation ignores `prefers-reduced-motion` (only the CSS transitions respect it). Swatch buttons are 14 px touch targets.
9. Quick Add and Move-to-Bag always use size `M`, whether or not the product offers that size.
10. Currency conversion uses hard-coded rates, and `formatPrice` has two identical branches.
11. Dead tokens and content: the Trending card counts ("Explore 14 Pieces") don't match the data (2 pieces each).

### Low / hygiene
12. 9 unused dependencies (see §1). The package is named `react-example`. The README, `metadata.json` and `.env.example` (`GEMINI_API_KEY`) are AI Studio boilerplate.
13. `vite.config.ts` has a `copy-unbundled-src-assets` plugin for a `src/assets` folder that doesn't exist, plus comments about AI Studio HMR. The `clean` script references `server.js` and uses `rm -rf`, which doesn't work on Windows.
14. `design/` contains the Stitch HTML export (CDN Tailwind). It is useful as a reference; keep it out of the build.
15. No ESLint, Prettier, tests or error monitoring.

---

## 5. Backend Readiness [EXISTING → PROPOSED]

**Current state:** there is no backend. Express is a dependency but **no server code exists**. There are no API calls, `fetch`, env-var reads or storage.

**Everything below is mock/static today and needs a backend:**

| Frontend feature | Backend capability required |
|---|---|
| Catalog, search, filters | Product/variant/category/collection queries; search (Postgres full-text or trigram is enough) |
| Product modal | Product-by-slug, variant availability per colour × size |
| Bag | Persistent cart (guest + user), server-side price recalculation, stock validation |
| Checkout | Address capture, shipping rules, order creation, stock reservation, payment initiation |
| Orders / Account | Auth, order history, order detail, status lifecycle |
| Wishlist | Per-user persisted wishlist, merged from guest on login |
| Currency | Base-currency prices in DB, rate table (or a periodic fetch), defined charge currency |
| Newsletter | Subscriber table + double opt-in email (Resend) |
| Support / legal | Optional CMS or MDX; static is fine |
| Admin | Product/variant/stock CRUD, image upload, order management, user/role management |

**Express is not recommended.** Next.js Route Handlers and Server Actions cover every requirement above. A separate Express server would add a second deployment, CORS and a session bridge for no benefit on Vercel. Remove the Express dependencies during migration.

---

## 6. Next.js Migration Assessment [PROPOSED]

**Feasibility:** high. The app is small, has no router to replace, no server code and no env usage, and Tailwind v4 is framework-agnostic.

**Target stack:** Next.js (current stable, App Router) · React 19 · TypeScript (strict) · Tailwind v4 via `@tailwindcss/postcss` · Motion for new animation.

**TypeScript 7 note:** current Next.js runs the project-local `tsc` CLI for build type checking. That is the default (`experimental.useTypeScriptCli`), and it is how TS 7 is supported while TS 7 has no JS API. This works, but:
- Use a Next.js version that includes the CLI checker.
- **Typed ESLint rules (`typescript-eslint` with type info) need the TS JS API** and won't work against TS 7. Either use non-type-aware lint rules, or pin TS 6 as a dev tool for linting only. Decide this in Phase 02.

### Strategy: in-place, parity-first, incremental

1. **Shell port (parity):** replace Vite with Next.js in the same repo. `app/layout.tsx` + `app/page.tsx` render the existing `App` as a client component. The UI is byte-for-byte the same and sign-off comes from screenshot diffs.
2. **Decompose state:** move cart, wishlist and currency into a client provider (Context + reducer, persisted to `localStorage`). Remove the seeded mock data. `App.tsx` shrinks.
3. **Introduce routes** while keeping the home page's scrolling sections and the drawers exactly as they are:
   - `/` home (sections unchanged, still hash-scroll)
   - `/shop`, `/shop/[category]`, `/collections/[capsule]`
   - `/products/[slug]` (full page; optionally an intercepted-route modal on top of `/shop` so the current modal UX survives)
   - `/checkout`, `/checkout/return`, `/checkout/cancel`
   - `/account`, `/account/orders/[id]`, `/wishlist`
   - `/login`, `/register`, `/verify-email`, `/forgot-password`, `/reset-password`
   - `/support/[slug]`
   - `/admin/**`
4. **Server components for data:** product pages and grids read from the DB on the server. Interactive leaves (swatches, add-to-bag, tilt stage, hero) stay client components.
5. Backend features land phase by phase (see §10).

### Recommended project structure

```
src/
  app/
    (storefront)/            layout with Navbar/Footer + drawers
      page.tsx               home
      shop/ products/ collections/ checkout/ account/ support/
    (auth)/                  login, register, verify-email, reset…
    admin/                   role-gated layout
    api/
      auth/[...nextauth]/route.ts
      payments/payhere/notify/route.ts
    layout.tsx  globals.css  not-found.tsx  error.tsx
  components/                existing components (moved, unchanged first)
    ui/                      extracted primitives (Drawer, Modal, Button…)
  features/
    cart/ wishlist/ catalog/ checkout/ account/ admin/   (client hooks, actions, UI)
  server/                    'server-only' code
    db/  (schema, client, migrations, seed)
    auth/ (auth.ts, password.ts, tokens.ts, rbac.ts)
    email/ (resend client, React Email templates)
    payments/payhere/ (hash, verify, types)
    dal/  (data-access layer: every query + authz check lives here)
  lib/                       shared pure utils (money, formatPrice, zod schemas)
```

---

## 7. Database & ORM Assessment [PROPOSED — nothing configured]

### Data shape

The domain is **strongly relational and transactional**: product → variants (colour × size) → inventory; orders → order items (price snapshots) → payments; users → accounts/sessions/roles. Checkout needs ACID transactions and row-level stock guarantees.

### Database options

| Option | Fit for VÉRON | Notes |
|---|---|---|
| **PostgreSQL on Neon** | ⭐ Best | Serverless Postgres, Vercel Marketplace integration, **branching** (a DB branch per `staging`/preview), generous free tier, JSONB for flexible attributes, full-text search built in |
| PostgreSQL on Supabase | Good | Adds auth, storage and realtime, which **overlaps with the agreed custom Auth.js design**; you'd use only the DB |
| MySQL (PlanetScale / TiDB) | OK | Relational and capable; weaker free-tier story; fewer Postgres-native features (JSONB ops, partial indexes) |
| MongoDB Atlas | Poor fit | Orders, inventory and payments want multi-row transactions and relational integrity; document modelling adds friction |
| SQLite / Turso | OK for demo | Simple, but write concurrency and the admin/reporting story are weaker |

**Recommendation: PostgreSQL on Neon.**

### ORM options

| ORM | Strengths | Weaknesses |
|---|---|---|
| **Drizzle ORM** | TS schema with no generate step; SQL-like queries; explicit transactions and `SELECT … FOR UPDATE`; tiny runtime and fast serverless cold starts; first-class Neon driver; `drizzle-kit` migrations; official Auth.js adapter | Fewer guard-rails; relations API is less magical |
| Prisma | Very approachable, excellent Studio and migrations, large community, Auth.js adapter | Generate step; row locking needs raw SQL; heavier abstraction |
| Kysely | Excellent type-safe query builder | No schema or migrations story of its own; more assembly |

**Recommendation: Drizzle ORM + Neon serverless driver.** Inventory reservation and payment idempotency need explicit transactional SQL, and Drizzle keeps that readable and type-safe. Prisma is an acceptable alternative if you prefer its DX; nothing else in this plan depends on the choice.

### Proposed core schema (conceptual)

```
users(id, email unique citext, email_verified_at, password_hash null, name,
      role enum(customer,admin), session_version int, created_at)
accounts(user_id, provider, provider_account_id, …)          -- Auth.js OAuth links
verification_tokens(id, user_id, purpose enum(verify_email,reset_password),
      token_hash, expires_at, used_at)
categories(id, slug, name)          collections(id, slug, title, description)
products(id, slug unique, name, material, description, provenance, badge,
      base_price_minor int, currency char(3), status enum(draft,active,archived))
product_categories(product_id, category_id)
product_images(id, product_id, url, alt, role enum(primary,detail,gallery), position)
colors(id, name, hex, swatch_class)
product_variants(id, product_id, color_id, size, sku unique,
      price_override_minor null, stock_on_hand int, stock_reserved int)
carts(id, user_id null, guest_token null, updated_at)
cart_items(cart_id, variant_id, quantity)                     -- unique(cart_id, variant_id)
wishlist_items(user_id, product_id)
addresses(id, user_id, …)
orders(id, number unique 'VRN-…', user_id null, email, status enum(pending_payment,
      paid, failed, cancelled, fulfilled, refunded), subtotal_minor, shipping_minor,
      total_minor, currency, shipping_address jsonb, created_at)
order_items(order_id, variant_id, product_name, color, size, unit_price_minor, qty)  -- snapshots
payments(id, order_id, provider 'payhere', provider_payment_id, status_code,
      amount_minor, currency, raw_payload jsonb, verified bool, received_at)
          -- unique(provider, provider_payment_id) for idempotency
newsletter_subscribers(email, confirmed_at, token_hash)
audit_log(id, actor_user_id, action, entity, entity_id, data jsonb, at)
```

Store money as **integer minor units** with an explicit currency. Never use floats.

---

## 8. Authentication & Email Architecture [PROPOSED]

### Components
- **Auth.js v5 (`next-auth@5`)** with **Credentials** (email/password) and **Google** providers, using the Drizzle adapter for `users`/`accounts`.
- **Argon2id** via `@node-rs/argon2` (prebuilt native binary, works on the Vercel Node runtime). Start from OWASP parameters (m = 19 MiB, t = 2, p = 1) and tune toward roughly 250 ms per hash.
- **Resend** + **React Email** templates for verification, password reset, order confirmation and newsletter opt-in.

### Key design points
1. **Session strategy: JWT.** Auth.js's Credentials provider only works with the JWT strategy. Put `{ userId, role, sessionVersion }` in the token. On each `jwt` callback (or with short `maxAge` + refresh), compare `sessionVersion` with the DB, so password resets and admin role changes can **revoke** existing sessions.
2. **Edge/Node split:** keep an edge-safe `auth.config.ts` (providers metadata, callbacks) for proxy/middleware, and put hashing and DB access in Node-runtime code only.
3. **Never rely on middleware/proxy alone for authorization.** Every Server Action, Route Handler and admin page re-checks the session and role in the **data-access layer** (`requireUser()`, `requireAdmin()`).
4. **Email verification:** on register, create a user with `email_verified_at = null`, generate a 32-byte random token, store only its **SHA-256 hash** with a 24 h expiry, and email the link. Credentials login is refused until verified (with a "resend link" option). Google sign-ins come pre-verified.
5. **Password reset:** respond the same way whether or not the email exists (no account enumeration). Tokens are single-use and expire after 30–60 min. A successful reset increments `session_version`, deleting all sessions, and sends a "your password was changed" email.
6. **Account linking:** if a Google sign-in matches an existing credentials email, link it only when Google reports `email_verified`. Prefer an explicit "link account" flow over `allowDangerousEmailAccountLinking`.
7. **RBAC:** `role` enum `customer | admin`. Admins are seeded via a script, never via self-signup. The `/admin` layout and every admin action call `requireAdmin()`.
8. **Rate limiting** on login, register, resend-verification and reset (e.g. Upstash Ratelimit keyed by IP + email).
9. **Resend caveat:** until a sending domain is verified in Resend, mail can only be delivered to the account owner's own address. A portfolio demo needs a verified domain (or subdomain) with SPF/DKIM.

**Dependency risk:** Auth.js v5 has had a long beta, and the project's stewardship has changed (it is now maintained alongside Better Auth). It remains workable for this scope. Keep auth behind `src/server/auth/*` so the library could be swapped (e.g. to Better Auth) without touching UI code.

---

## 9. PayHere Sandbox Integration Architecture [PROPOSED]

### Flow

```
Client: "Pay" on /checkout
  → Server Action createCheckout():
      validate cart (zod) → reload variants & prices from DB → compute totals server-side
      → TX: insert order(status=pending_payment) + order_items snapshots
            + reserve stock (UPDATE variants SET stock_reserved = stock_reserved + q
              WHERE id=? AND stock_on_hand - stock_reserved >= q)
      → hash = UPPER(MD5(merchant_id + order_id + amount(2dp) + currency
                         + UPPER(MD5(merchant_secret))))
      → return checkout params (merchant_id, order_id, amount, currency, hash,
        return_url, cancel_url, notify_url, customer fields)
  → Client auto-submits a form POST to https://sandbox.payhere.lk/pay/checkout
    (or calls the PayHere JS SDK payhere.startPayment)

PayHere → POST /api/payments/payhere/notify  (server-to-server, form-urlencoded)
  → verify md5sig = UPPER(MD5(merchant_id + order_id + payhere_amount + payhere_currency
                              + status_code + UPPER(MD5(merchant_secret))))
  → verify merchant_id, amount and currency match the stored order exactly
  → idempotent upsert into payments (unique payment_id)
  → status_code 2  → order=paid, convert reservation to a stock decrement, send confirmation email
     status_code 0  → pending;  -1 cancelled / -2 failed / -3 chargeback → release reservation
  → respond 200

Browser → return_url (/checkout/return?order_id=…) shows the status **read from the DB**.
It never marks an order paid by itself.
```

### PayHere-specific considerations
- **`notify_url` must be publicly reachable.** `localhost` won't work, so test on a deployed Vercel environment or through a tunnel. **Vercel Deployment Protection on preview/staging will block PayHere's callback.** Either use a protection bypass for that path or keep `staging` unprotected.
- PayHere **merchant secrets are issued per approved domain/app**. Register the staging and production domains in the sandbox merchant portal and store a secret per Vercel environment.
- **Currency:** PayHere does not support KRW. Recommendation: keep USD/EUR/KRW as *display* currencies and **charge in USD (or LKR)**, stating the charge currency clearly at checkout. Confirm which currencies the sandbox account allows.
- Amounts must be formatted to exactly 2 decimals in both the hash and the comparison.
- Reservation expiry: a scheduled job (Vercel Cron) releases `pending_payment` reservations older than ~30 min.
- Sandbox only: env flag `PAYHERE_MODE=sandbox` selects the base URL. Production credentials are never configured.

---

## 10. Security Considerations [PROPOSED]

| Area | Control |
|---|---|
| Pricing integrity | Client sends only `variantId + qty`. All prices, shipping and totals are computed server-side from the DB. |
| Payments | Verify signature, amount, currency and merchant id; idempotent notify handler; never trust `return_url`; log raw payloads |
| AuthN | Argon2id; verified-email gate; hashed single-use tokens; session revocation via `session_version`; rate limits; no enumeration |
| AuthZ | Role checks in the DAL for every action and handler, not only in proxy/middleware |
| Input | Zod validation on every Server Action and Route Handler; parameterised queries via the ORM |
| CSRF | Auth.js built-in CSRF; Server Actions' origin check; `SameSite=Lax`, `HttpOnly`, `Secure` cookies |
| Headers | CSP (allow Google Fonts, PayHere, image host), HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'` |
| Secrets | Only in Vercel env vars per environment; nothing secret behind `NEXT_PUBLIC_`; `.env*` already git-ignored; add secret scanning |
| Admin | Seeded admins only; audit log for product, price, stock and order changes |
| Privacy | Minimal PII; fix the inaccurate privacy copy; provide account deletion |
| Supply chain | Remove the 9 unused deps; `npm audit` / Dependabot in CI |
| Uploads (admin images) | Signed uploads to Vercel Blob or Cloudinary; content-type and size limits |

---

## 11. Deployment & CI/CD Changes [PROPOSED]

**Current:** `.github/workflows/ci.yml` runs `npm ci` → `tsc --noEmit` → `vite build` for `main`/`staging` pushes and PRs. Vercel auto-detects Vite and outputs to `dist`. Branches: `main` (prod), `staging`, `feature/*`.

Required changes:
1. **Scripts:** `dev: next dev`, `build: next build`, `start: next start`, `typecheck: next typegen && tsc --noEmit`, `lint: eslint .`. Split "lint" from "typecheck".
2. **CI workflow:** run typecheck, lint and `next build`; cache `.next/cache`; provide dummy env values (or `SKIP_ENV_VALIDATION`) so the build doesn't need real secrets. Later add a Playwright smoke and visual-parity job, a `drizzle-kit check` migrations step, and `npm audit --omit=dev`.
3. **Vercel:** switch the Framework Preset from Vite to **Next.js** and clear the `dist` output override. Configure env vars per environment: Production = `main`, Preview = `staging` (branch-scoped values) + feature branches. Optionally give `staging` a fixed domain. Use Neon branches: prod DB for `main`, a `staging` branch, and ephemeral branches for previews.
4. **DB migrations:** run them from CI or a deploy step against the target environment, never from `next build` on every preview without guard-rails.
5. **Node:** CI uses Node 22, which is compatible with current Next.js. Pin it with `engines` + `.nvmrc`.
6. **Branch protection:** require the `verify` check on `main` and `staging`. Promote via PR `feature → staging → main`.

---

## 12. Phased Implementation Roadmap [PROPOSED]

| Phase | Goal | Exit criteria |
|---|---|---|
| **02 — Next.js foundation (parity)** | Replace Vite with the Next.js App Router; existing UI rendered unchanged at `/` | Screenshot diff ≈ 0 at 375/768/1440; all interactions work; CI green; Vercel preview deployed with the Next.js preset |
| 03 — Structure & client state | Remove unused deps and AI-Studio leftovers; enable `strict`; extract Drawer/Modal/Button primitives; cart/wishlist/currency provider with `localStorage`; remove mock seed data; fix the HeroCampaign updater; a11y fixes (focus trap, scroll lock, reduced-motion) | No visual regressions; state survives reload |
| 04 — Routes & SEO | `/shop`, `/products/[slug]`, `/collections/[capsule]`, `/support/[slug]`; metadata, OG, sitemap; re-host images and adopt `next/image` | Product URLs shareable; Lighthouse SEO ≥ 95 |
| 05 — Database | Neon + Drizzle schema, migrations, seed from `veronData.ts`; catalog served by Server Components | Catalog rendered from DB; `veronData.ts` product data retired |
| 06 — Auth & email | Auth.js (credentials + Argon2id + Google), verification, reset, RBAC, Resend templates, rate limiting | All auth flows covered by integration tests |
| 07 — Cart, checkout, orders | Server cart (guest + merge), server-priced checkout, orders, stock reservation, account order history | Totals server-authoritative; oversell impossible under concurrency test |
| 08 — PayHere sandbox | Hash generation, notify handler, return/cancel pages, reservation expiry cron, confirmation email | End-to-end sandbox payment on staging; replayed notify is a no-op |
| 09 — Admin | Products/variants/stock/images CRUD, orders management, user roles, audit log | Admin-only access verified by tests |
| 10 — Hardening | Security headers/CSP, observability (Sentry/Vercel Analytics), performance budget, motion polish with Motion, easing-token fix | Security checklist passed; Core Web Vitals green |

---

## 13. Migration Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Visual drift during port (fonts, CSS order, `next/image`, Preflight differences) | High | Verbatim CSS copy, keep `<link>` fonts and `<img>` at first, Playwright screenshot baselines captured **before** migrating |
| Hydration mismatches (`window` use, `Math.random` order ids, timers) | Medium | Keep interactive trees as client components; move randomness and time to event handlers or the server; StrictMode-safe effects |
| StrictMode double-invoke breaks HeroCampaign | Medium | Refactor the updater side-effects (Phase 02/03) |
| TypeScript 7 vs tooling (typed ESLint, some libs expecting the TS API) | Medium | Use a Next.js version with the CLI type checker; non-type-aware ESLint, or a TS 6 dev pin for lint only |
| Hot-linked images expire | High | Re-host to Vercel Blob or Cloudinary in Phase 04 |
| Hash-anchor navigation conflicts with App Router `<Link>` | Low | Keep hash scrolling on `/`; use `<Link href="/#featured">` from other routes |
| Auth.js Credentials + JWT limits (revocation) | Medium | `session_version` check, short-lived tokens; auth isolated behind `server/auth` |
| PayHere notify blocked (Deployment Protection, localhost) or wrong currency | High | Public staging URL with bypass; per-domain secrets; charge in USD/LKR |
| Oversell / race conditions at checkout | High | Conditional atomic stock updates in a transaction; reservation expiry |
| Resend unverified domain | Medium | Verify a domain or subdomain early (Phase 06) |
| Scope creep (redesign during migration) | Medium | Parity-only rule for Phases 02–03; visual changes require a separate PR |

---

## 14. Recommended First Task for Phase 02

**"Next.js App Router shell with pixel-parity rendering of the existing UI."**

On `feature/nextjs-architecture`:
1. Before touching anything, **capture Playwright screenshot baselines** of the current Vite build (home at 375 / 768 / 1440, plus each drawer/modal open state).
2. Add Next.js, `@tailwindcss/postcss` and `postcss`; remove the Vite packages; add `next.config.ts`, `postcss.config.mjs` and a Next-compatible `tsconfig.json` (keep it non-strict for now so the port is not mixed with type fixes).
3. Create `src/app/layout.tsx` (metadata from `index.html`, the font `<link>` tags, `<html class="scroll-smooth">`, body classes) and `src/app/globals.css` (verbatim copy of `src/index.css`).
4. Create `src/app/page.tsx` rendering the existing `App` component, marked `'use client'`, with **no component changes**.
5. Update the `package.json` scripts and the CI workflow (`next build`); switch the Vercel preset to Next.js on a preview deployment.
6. **Acceptance:** screenshot diffs within tolerance; every interaction in §2 works; `typecheck` + `build` pass in CI; the preview URL renders identically to production.

Dependency cleanup, the state refactor and new routes come in follow-up PRs, so the first PR stays a reviewable, parity-only change.
