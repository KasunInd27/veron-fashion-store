# VÉRON 2.0 — Phase 0 Repository, Technology, Git & Deployment Audit

| | |
|---|---|
| **Document ID** | AUD-V2-00 |
| **Version** | 1.0 (Draft, for review) |
| **Date** | 2026-12-02 |
| **Branch audited** | `chore/sdd-foundation` @ `ecd2837` (identical to `staging` @ `ecd2837`) |
| **Scope** | Read-only. No code, configuration, dependency, Git or deployment change was made. |
| **Covers Phase 0 deliverables** | 1 Repository audit · 2 Technology inventory · 3 Frontend architecture · 4 Git & deployment · 5 Current vs proposed technology |

> This audit is a point-in-time snapshot (2026-12-02). Owner decisions made after it, such as DEC-01 (production promotion rejected) and DEC-02 (Better Auth), are recorded in the [decision log](../decisions/README.md), which takes precedence.

Labels: **[FACT]** verified in this audit · **[ASSUMPTION]** not verifiable from here · **[CORRECTION]** contradicts the Phase 0 brief.

---

## 0. Headline findings

1. **[CORRECTION] The repository is no longer a Vite application.** The Vite → Next.js App Router migration (phases M0–M5) was completed, parity-tested and merged into `staging` via PRs #3, #4 and #5. The brief's assumption ("the repository currently contains a Vite + React + TypeScript application") is out of date. **No framework migration is needed.** The v2 work is an *application rebuild inside the existing Next.js 16 foundation*.
2. **[FACT] Production still serves the original Vite build.** `https://veron-fashion-store.vercel.app/` returns a Vite bundle (`/assets/index-Bw2hEwrk.js`, 1.7 kB HTML shell). `main` is still at `303088f` (the initial commit). Everything since is only on `staging`.
3. **[FACT] Staging is behind Vercel Deployment Protection.** The staging URL returns the Vercel login page to anonymous requests. This matters for PayHere: its server-to-server `notify_url` POST would be blocked (see RISK-03).
4. **[FACT] The current site is a demo.** No backend, database, auth, payment, email or persistence. Cart, wishlist, orders and checkout are in-memory React state seeded with fake data.
5. **[FACT] The tooling baseline is current and healthy.** Next 16.4.6, React 19.3.1, TypeScript 6.0.3 and Tailwind 4.3.5 are the latest stable releases on npm today. CI is green on every recent run, and `main` and `staging` are branch-protected.
6. **[FACT] Protected assets exist.** 17 approved WebP images (24 files with variants) plus `public/images/CREDITS.md` must stay byte-identical. Aggregate SHA-256 of all tracked `public/images` files at audit time: `6852db0f5fdf9f3d4cb014e265c67094c98e1cdceb9d272620dbd36aba7795e4`.

---

## 1. Repository audit

### 1.1 Tracked content (305 files)

| Path | Contents | Status for v2 |
|---|---|---|
| `src/app/` | `layout.tsx`, `page.tsx`, `not-found.tsx`, `globals.css` (Tailwind v4 `@theme` tokens), `icon.svg` | Shell is kept. Page content is replaced. |
| `src/App.tsx` | 319 lines, `'use client'`, the whole storefront state (≈17 `useState`) | Replaced by the route-based app. |
| `src/components/` | 9 components, 2,787 lines. `DrawersAndModals.tsx` alone is 1,081 lines. | Reference only. Rebuilt against the new design system. |
| `src/data/veronData.ts` | 462 lines: types, 6 products, 3 hero slides, capsules, looks, support articles, currency config | Becomes seed data for the database (copy and approved images). |
| `public/images/` | 24 approved WebP files + `CREDITS.md` | **Protected.** Reused where suitable. |
| `docs/audit/phase-01-audit.md`, `docs/plans/*` | Earlier migration audit and plans, image plans | Historical. Kept as is. |
| `qa/visual-baseline/next-*` | Parity evidence and dependency-free CDP scripts | Read-only evidence. |
| `design/` | Original Stitch HTML export and prompt | Historical reference. |
| `.github/workflows/ci.yml` | `verify` job | Kept and extended. |
| `playwright.config.ts` | E2E config with `testDir ./tests/e2e`, **zero tests** (deleted on 2026-12-02 ahead of the redesign) | Kept. Tests are written against v2. |

### 1.2 Untracked and ignored local content

`dist/` (legacy Vite output, ignored), `node_modules/`, `test-results/`, `tsconfig.tsbuildinfo`, `AGENTS.md` (written by `next dev`, excluded through `.git/info/exclude`), and local QA screenshot folders (excluded through `.git/info/exclude`). The working tree is clean.

### 1.3 Quality observations

| # | Observation | Impact on v2 |
|---|---|---|
| Q1 | `tsconfig.json` has `"strict": false`. | Turn on strict for all v2 code from day one (DEC-07). |
| Q2 | No unit or integration test framework (Vitest was removed on 2026-12-02 by decision). | Re-introducing one needs approval (DEC-12). |
| Q3 | Fonts load from the Google Fonts CDN with `<link>`, and icons come from the Material Symbols ligature font (`display=block`). | Move to `next/font` (self-hosted, no layout shift) and SVG icons. |
| Q4 | `ResilientImage` uses a plain `<img>`. `next/image` is unused. | v2 needs a media strategy (ADR-0006). |
| Q5 | Prices are USD base with fixed demo FX rates (USD/EUR/KRW). | v2 needs a real currency decision. LKR is recommended (DEC-05). |
| Q6 | `.env.example` declares no variables. | v2 adds a validated env schema (Zod). |
| Q7 | Known baseline issues (mobile 375 px header overlap, favicon) were documented during migration. | Superseded by the redesign. |

---

## 2. Technology inventory (installed = resolved in `node_modules`, latest = `npm view` on 2026-12-02)

| Package | Declared | Installed | Latest stable | Note |
|---|---|---|---|---|
| next | 16.4.6 (pinned) | 16.4.6 | 16.4.6 | Current. Node ≥ 20.9 required. |
| react / react-dom | ^19.0.1 | 19.3.1 | 19.3.1 | Current. |
| typescript | 6.0.3 (pinned) | 6.0.3 | — | The JS compiler line. Next's type check works. |
| tailwindcss / @tailwindcss/postcss | ^4.3.3 / 4.3.5 | 4.3.5 | — | CSS-first `@theme` config. |
| postcss | 8.5.34 | 8.5.34 | — | |
| eslint / eslint-config-next | 9.39.5 / 16.4.6 | same | — | Flat config, Core Web Vitals + TS presets. |
| @playwright/test | ^1.65.1 | 1.65.1 | 1.65.2 | Patch available. No action in Phase 0. |
| @axe-core/playwright | ^4.14.1 | 4.14.1 | — | |
| @types/node | ^22.14.0 | 22.20.7 | — | Matches Node 22. |

**Runtime:** Node v22.22.0 and npm 10.9.4 locally. CI uses Node `22` and `npm ci` with the npm cache.

**Candidate additions for v2 (not installed; versions as of 2026-12-02, re-verify at implementation):**

| Purpose | Package | Latest | Comment |
|---|---|---|---|
| ORM | drizzle-orm / drizzle-kit | 0.45.4 / 0.31.11 (1.0.0-beta.22 also published) | Use the stable 0.x line. Do not adopt the 1.0 beta. |
| Neon driver | @neondatabase/serverless | 1.2.2 | HTTP/WebSocket driver suited to serverless. |
| Auth (as briefed) | next-auth@beta (Auth.js v5) | 5.0.0-beta.32 (stable tag is still 4.24.15) | **Never released stable.** See ADR-0003. |
| Auth (alternative) | better-auth | 1.7.29 | Stable, actively developed. Now stewards Auth.js. |
| Auth adapter | @auth/drizzle-adapter | 1.11.3 | Only if Auth.js is chosen. |
| Password hashing | @node-rs/argon2 | 2.2.2 | Prebuilt Argon2id binaries, no node-gyp. Works on Vercel. |
| Email | resend | 6.41.0 | |
| R2 (S3 API) | @aws-sdk/client-s3, @aws-sdk/s3-request-presigner | 3.1183.0 | R2 is S3-compatible. |
| Validation | zod | 4.6.7 | Env, forms, API contracts. |
| Unit tests | vitest | 5.1.2 | Needs approval (DEC-12). |

---

## 3. Existing frontend architecture analysis

```
app/layout.tsx  (Server Component: metadata, Google Fonts <link>, <div id="root">)
└─ app/page.tsx (Server Component) → <App/> ('use client' — everything below is client-rendered)
   └─ App.tsx  — all state: bag, wishlist, orders, overlays, currency, filters, toast, scroll-spy
      ├─ Navbar            hash-anchor nav, scroll-spy, mobile menu
      ├─ HeroCampaign      3 slides, auto-advance
      ├─ CollectionsSection, FeaturedCatalog (filters, quick add)
      ├─ BrandStorySection, Atelier3DSection (CSS 3D tilt), TrendingAndSocial (lookbook, newsletter)
      ├─ Footer            currency selector, support links
      └─ DrawersAndModals  Bag→Checkout→Confirmed, Product, Search, Wishlist, Account, Lookbook, Support
```

| Dimension | Current state | Gap to v2 |
|---|---|---|
| Rendering | One route. The entire tree is a client component, so Server Components bring no benefit. | Route-based pages (`/men`, `/products/[slug]`, `/cart`, `/checkout`, `/account`, `/admin`…), mostly Server Components. |
| Routing / IA | Hash anchors with `scrollIntoView`. | Real URLs, shareable PDP and PLP pages, SEO metadata per page. |
| State | Prop drilling from `App.tsx`. Nothing persists. | Server-persisted cart, wishlist and orders. Small client stores for UI state only. |
| Data | Static TS module with 6 products. | Neon PostgreSQL through Drizzle, admin-managed. |
| Design | Stitch-derived "contemporary flagship" look (Playfair/Poppins/Red Hat Mono, warm ivory palette, 3D atelier section). | New Libera-inspired, white/black, editorial system (Phase 2). |
| Accessibility | Dialogs and drawers exist. Esc closes everything globally. Focus trapping was not audited in depth. | WCAG 2.2 AA target, focus management, reduced motion. |
| Performance | All JS ships to the client. Images are unoptimised `<img>`. Fonts are render-blocking. | Server-first, `next/font`, responsive images, budgets. |

**Reusable from the current code:** brand copy and product copy in `veronData.ts`, the approved photography, `globals.css` token naming conventions (as a starting point only), `not-found.tsx` and the `ResilientImage` fallback idea. **Not reused:** component structure, the 3D atelier section, demo checkout and currency FX logic.

---

## 4. Git and deployment audit

### 4.1 Branches (local = remote, nothing ahead or behind)

| Branch | Head | Meaning |
|---|---|---|
| `main` | `303088f` | Initial commit only. **Production deploys from here (still Vite).** |
| `staging` | `ecd2837` | Merge of PR #5. The current Next.js site. |
| `chore/sdd-foundation` | `ecd2837` | **Current branch.** Created for this work, equal to `staging`. |
| `feature/github-actions-ci` | `b57caf9` | Merged (PR #1). |
| `feature/nextjs-architecture` | `84d8283` | Merged (PR #2). |
| `feature/nextjs-migration` | `a59046c` | Merged (PR #3, #4). |
| `feature/premium-ui-transformation` | `db8204f` | Merged (PR #5). Contains only the Playwright infrastructure; the UI transformation was discarded. |

There are no stashes and no uncommitted changes. The remote is `origin` → `github.com/KasunInd27/veron-fashion-store` (public).

### 4.2 GitHub

- **Branch protection:** `main` and `staging` both report `protected: true` (public API). The specific rules (required checks, reviews) are not visible without authentication. The `gh` CLI is not installed locally.
- **Actions:** the last 8 runs (PR and push for staging) all concluded `success`. The workflow runs `npm ci → typecheck → lint → build` on push or PR to `main` and `staging`, with `contents: read` permissions and per-ref concurrency cancellation.
- **Gaps:** no test job, no DB migration check, no dependency or secret scanning, no preview E2E, no Lighthouse or accessibility gate.

### 4.3 Vercel

| Environment | URL | Observed |
|---|---|---|
| Production | `veron-fashion-store.vercel.app` | HTTP 200. Vite bundle from `main`. |
| Staging (branch alias) | `veron-fashion-store-git-staging-kasunind27s-projects.vercel.app` | Vercel login wall (Deployment Protection / Vercel Authentication). |

`vercel.json` only sets `framework: nextjs`. **[ASSUMPTION]** The project is on the Hobby plan, the Node.js version in Vercel project settings is 22.x or a compatible default, and no environment variables are set. These can't be verified without dashboard access and need checking in Phase 5.

---

## 5. Current vs proposed technology

| Layer | Current | Proposed (v2) | Change type |
|---|---|---|---|
| Framework | Next.js 16.4.6 App Router | Same | **Keep** (no migration) |
| UI runtime | React 19.3 | Same, server-first | Keep |
| Language | TypeScript 6.0.3, strict off | Same, **strict on** | Config change (approval) |
| Styling | Tailwind 4.3.5 `@theme` | Same, new token set | Keep tooling, redesign tokens |
| Fonts / icons | Google Fonts `<link>`, Material Symbols | `next/font` (self-hosted), SVG icons (e.g. lucide-react) | Replace |
| Data | Static TS module | Neon PostgreSQL + Drizzle ORM + Drizzle Kit migrations | New |
| Auth | None (UI mock) | Auth.js v5 **or** Better Auth (ADR-0003), Google OAuth, Argon2id. *Resolved 2026-12-02: Better Auth 1.7.x + Drizzle (DEC-02).* | New |
| Storage | `/public/images` | `/public` for brand-static assets + Cloudflare R2 for managed media and try-on uploads | New |
| Email | None | Resend + React Email templates | New |
| Payments | Fake checkout | PayHere Checkout (sandbox) + server notify handler | New |
| Search | Client filter over 6 items | PostgreSQL full-text + `pg_trgm` (no extra service) | New |
| AI try-on | None | Provider-abstracted module (ADR-0005) | New |
| Testing | Playwright config, 0 tests | Vitest (unit/integration) + Playwright + axe + visual | Extend (approval) |
| CI | typecheck, lint, build | + tests, migration check, audit, preview E2E | Extend |
| Hosting | Vercel (Hobby assumed) | Vercel Hobby while it remains a non-commercial portfolio | Keep, with constraints |
