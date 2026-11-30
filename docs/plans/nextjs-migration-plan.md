# VÉRON — Next.js Migration Plan

- **Migration branch:** `feature/nextjs-migration` @ `439a4c4` (= `staging`; tree identical to the audited `84d8283`)
- **Date:** 2026-11-30 · **Revision 2:** 2026-11-30, incorporating the review corrections
- **Status:** **Approved in principle (parity-first). Not started.** M0 and all implementation wait for explicit approval. Nothing in this plan has been implemented.
- **Findings referenced as F-xx / R-x** are in [`nextjs-migration-audit.md`](nextjs-migration-audit.md); version evidence is in its §10.

---

## 0. Decision record (revision 2)

| # | Decision | Detail | Evidence / reason |
|---|---|---|---|
| D1 | **Next.js 16.4.6** (exact) | Current `latest` dist-tag, published 2026-11-09. Peer `react` `^18.2.0 \|\| ^19.0.0` is satisfied by the existing 19.3.1; Node `>=20.9.0` is satisfied locally (22.22.0) and in CI (22). | Audit §10.1 |
| D2 | **TypeScript 6.0.3** (exact pin; replaces 7.0.2) | Latest 6.x release. It ships the JavaScript Compiler API (`lib/typescript.js`) that Next.js needs; 7.0.2 does not. Build-time type checking stays **on**. **No** `typescript.ignoreBuildErrors`. **No** reliance on `experimental.useTypeScriptCli`, no dual compiler installs, no TS 7 workarounds. `npm run lint` stays `tsc --noEmit` through the parity phases. | Next.js 16.4.6 throws "does not provide the compiler API required by Next.js … install TypeScript 6 instead" for an API-less TypeScript (`verify-typescript-setup.js:129-130`); `ignoreBuildErrors` still runs TypeScript detection (`type-check.js:119-131`); `typescript-eslint@8.74.0` needs `typescript <6.1.0`. Note: 16.4.6's default config enables an *experimental* CLI checker that has TS 7 handling; per this decision it is not relied on. TS 6.0.3 works in both modes. |
| D3 | **Vercel: branch-scoped `vercel.json`** | `{"$schema": "https://openapi.vercel.sh/vercel.json", "framework": "nextjs"}` committed on `feature/nextjs-migration` only. No dashboard changes during M0–M3 (none planned in M4 either). Production keeps deploying Vite. **Merging this branch into the production branch brings `vercel.json` with it, which is what makes the Next.js preset effective in production.** | Dashboard settings were **not inspected** (not readable from the repo). Whether Build Command / Output Directory overrides are enabled there is unknown; verified from the first preview's build log in M4. |
| D4 | **Branch: existing `feature/nextjs-migration`** | Created by the user from `staging` (includes the approved image integration, PR #2). No new branch, no switch to `feature/nextjs-architecture`, **no Git tag**. | `feature/nextjs-migration` = `staging` = `origin/staging` = `439a4c4`. |
| D5 | **M1 + M2 executed as one implementation unit** | Documented as two technical steps, applied together so the working tree is never left Vite-less without an `app/` directory. `vercel.json` is part of the same unit. The implementer does not commit or push; the user commits and pushes manually. | Avoids a broken intermediate state (a push of M1 alone would deploy a project with Next.js installed but no pages). |
| D6 | **`#root` wrapper is conditional** | Kept only if M2/M3 confirm zero layout change and that all existing QA selectors match. Otherwise removed, with selectors adapted in the **new** QA folder only. | Audit F-26. |
| D7 | **Explicitly deferred** | All of **M5** (separate approval): removing unused deps, deleting AI Studio files (`metadata.json`, Gemini entries in `.env.example`, README rewrite), ESLint, favicon, `not-found` page, script renames, `tsconfig` hygiene, `'use client'` on child components. All of **M6** (each item approved individually): restructure, Server Components, `next/font`, image loading, SEO extras, accessibility fixes, easing-token fix, Hero updater fix, `strict`. | Review §5–§6. No redesign or optional improvements during parity. |

---

## 1. Executive summary

Migrate the VÉRON storefront from Vite to the Next.js App Router **with zero visual or behavioural change**. The app is one page with no router, no server code and no environment variables. The migration is therefore a toolchain swap, a TypeScript 7 → 6.0.3 pin, three new app files (`layout.tsx`, `page.tsx`, `globals.css`) and a branch-scoped `vercel.json`. Existing components stay where they are.

**Phases:**

1. **M0:** fresh Vite baseline on the migration branch.
2. **M1 + M2 (one unit):** toolchain swap and App Router shell.
3. **M3:** parity verification with the existing QA scripts; user sign-off.
4. **M4:** Vercel preview check.
5. **M5:** cleanup. Separate approval.
6. **M6:** optional improvements. Each approved individually.

**Out of scope:** database, authentication, payments, email, new routes, redesign, new animations.

**Estimated effort:** about 2 focused working days for M0–M4. M5 is about 0.5 day once approved.

---

## 2. Proposed architecture

### 2.1 Target tree at the end of the parity phases (M0–M4)

★ new · ✎ changed · ✗ removed. Everything else is untouched, including all 24 WebP files and `public/images/CREDITS.md`.

```
.
├─ vercel.json               ★ {"$schema": "https://openapi.vercel.sh/vercel.json", "framework": "nextjs"}
├─ next.config.ts            ★ empty config (no ignoreBuildErrors, no experimental flags)
├─ postcss.config.mjs        ★ { plugins: { "@tailwindcss/postcss": {} } }
├─ next-env.d.ts             ★ generated by Next.js
├─ package.json              ✎ next 16.4.6, typescript 6.0.3, @tailwindcss/postcss, postcss; Vite packages out; scripts
├─ package-lock.json         ✎
├─ tsconfig.json             ✎ drop "vite/client"; Next.js-generated additions (reviewed)
├─ vite.config.ts            ✗
├─ index.html                ✗ → contents move to src/app/layout.tsx
├─ public/images/**          unchanged (24 WebP + CREDITS.md)
└─ src/
   ├─ app/
   │  ├─ layout.tsx          ★ Server: <html>, metadata, font <link>s, body classes, conditional <div id="root">
   │  ├─ page.tsx            ★ Server: renders <App />
   │  └─ globals.css         ★ verbatim copy of src/index.css
   ├─ App.tsx                ✎ adds 'use client' (only change)
   ├─ main.tsx               ✗
   ├─ index.css             ✗ (moved verbatim to app/globals.css)
   ├─ components/*.tsx       unchanged, except ResilientImage.tsx ✎ (F-16, see below)
   └─ data/veronData.ts      unchanged
```

**`ResilientImage.tsx` (F-16)** is the only component change. It is a **parity fix, not an improvement**: under server rendering an image can fail before React attaches `onError`, so the approved branded placeholder would never appear. The fix adds a `ref` and a mount-time check (`img.complete && img.naturalWidth === 0` → error state). It changes no markup or classes. It is called out separately so it can be approved or declined on its own; if declined, record the fallback behaviour change as an accepted deviation.

**Why files don't move:** a parity change should be reviewable as "toolchain swap + three new files". Moving files at the same time hides real changes in rename noise and makes reverting harder.

### 2.2 Future structure (M6-a, deferred)

Only if approved after parity sign-off. Sized to the actual storefront (one page, ~10 components, one data file):

```
src/
├─ app/                        layout.tsx, page.tsx, globals.css (+ not-found.tsx, icon, robots/sitemap from M5/M6)
├─ features/storefront/        StorefrontProvider ('use client'), StorefrontOverlays, sections/*
├─ components/                 Navbar, overlays/* (split from DrawersAndModals.tsx), ui/ (ResilientImage, ScrollLink, OverlayShell)
├─ hooks/                      useActiveSection, useEscapeKey, useToast (from App.tsx)
├─ lib/                        formatPrice, CURRENCY_CONFIG (from veronData.ts)
└─ data/veronData.ts           content only
```

**No `app/(store)/` route group yet.** It only helps when several routes share a layout that others don't. With one page it would be an empty folder. Add it with the second storefront route or the first non-store area.

### 2.3 Server and Client Component boundaries (parity)

```
src/app/layout.tsx  (Server)  html, head links, metadata, body classes, [#root wrapper]
└─ src/app/page.tsx (Server)
   └─ src/App.tsx   ('use client')  ← single client boundary
      ├─ Navbar, HeroCampaign, CollectionsSection, FeaturedCatalog,
      │  BrandStorySection, Atelier3DSection, TrendingAndSocial, Footer
      └─ BagDrawer, ProductModal, SearchModal, WishlistDrawer,
         AccountDrawer, LookbookModal, SupportModal, ResilientImage
```

- The whole tree is still **server-rendered to HTML**, then hydrated, so crawlers get full content.
- Children are client components because `App.tsx` imports them; they don't need their own directive to work. Adding `'use client'` to each child file is deferred to M5 (it doesn't change output, but it is an edit to application files).
- `veronData.ts` stays a shared module with no directive.
- Pushing the boundary down (Server Components for static sections) is M6-b, deferred. Audit §4 explains why the gain is small today.

### 2.4 File sketches (for review; not yet written)

`vercel.json` (exactly as approved):

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs"
}
```

`next.config.ts`:

```ts
import type { NextConfig } from 'next';

// Intentionally empty: build-time type checking stays enabled (no ignoreBuildErrors).
const nextConfig: NextConfig = {};

export default nextConfig;
```

`src/app/layout.tsx`:

```tsx
import type { Metadata } from 'next';
import './globals.css';

const description =
  'Contemporary international fashion house blending futuristic streetwear, editorial tailoring, and experimental 3D textile research.';

export const metadata: Metadata = {
  title: 'VÉRON — Contemporary Fashion Flagship',
  description,
  openGraph: { title: 'VÉRON — Contemporary Fashion Flagship', description, type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Same <link>s, same order as index.html (F-27) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair:ital,opsz,wght@0,5..1200,400..700;1,5..1200,400..700&family=Poppins:wght@300;400;500;600&family=Red+Hat+Mono:wght@400;500&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
        {/* Conditional (D6): mirrors Vite's body > div#root > App DOM for QA selectors */}
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
```

`src/app/page.tsx`:

```tsx
import App from '../App';

export default function Page() {
  return <App />;
}
```

`package.json` (relevant parts only):

```jsonc
"scripts": {
  "dev": "next dev -p 3000",
  "build": "next build",
  "preview": "next start -p 3000",
  "clean": "rm -rf dist server.js",  // unchanged until M5
  "lint": "tsc --noEmit"              // unchanged through the parity phases
},
"dependencies":    { "next": "16.4.6", "@tailwindcss/postcss": "4.3.5", "postcss": "<resolved>", ... },
"devDependencies": { "typescript": "6.0.3", ... }
```

Removed in M1: `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite` (replaced by Next.js equivalents). **Kept until M5:** `@google/genai`, `express`, `@types/express`, `dotenv`, `motion`, `lucide-react`, `tsx`, `esbuild`, `autoprefixer`. They are unused but harmless, and removing them is M5 scope.

---

## 3. Migration execution plan

**Rules for every phase:** stop for approval at each phase boundary. The implementer never commits, pushes, tags, changes Git config or changes Vercel settings; the user handles all commits and pushes. Never write into `qa/visual-baseline/vite-2026-11-30/` or `qa/visual-baseline/vite-2026-11-30-images/`.

### M0 — Fresh Vite baseline on the migration branch

| | |
|---|---|
| **Files affected** | New folder only: `qa/visual-baseline/vite-final-<date>/` with copies of `capture.mjs` and `integration-checks.mjs` from `vite-2026-11-30-images/` (default output paths are relative to the script, so copies write only into the new folder). No app files. |
| **Required changes** | Start the existing Vite dev server on `feature/nextjs-migration` (`npm run dev`, port 3000). Run both scripts at 1440 / 768 / 375. Write a short report. Versions (D1, D2) and Vercel strategy (D3) are already decided, so M0 is capture only. |
| **Dependencies** | Existing `node_modules`; Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. |
| **Risks** | None to the app. Screenshots stay out of Git like the existing ones (the user decides whether to extend `.git/info/exclude`). |
| **Validation** | Page heights 7200 / 8955 / 10231 px; 20/20 images loaded; 0 fallbacks; 43/43 integration checks per viewport. These match the `-images` report, which confirms the branch is the approved state. |
| **Rollback** | Delete the new QA folder. |
| **Complexity** | **S** (≈ 0.25 day) |

### M1 + M2 — Toolchain swap and App Router shell (one implementation unit)

The two steps are documented separately because they fail for different reasons. They are **applied together** and validated together, so the tree is never in a half-migrated state (D5).

**Step M1: toolchain**

| | |
|---|---|
| **Files affected** | `package.json`, `package-lock.json`, `tsconfig.json`, ★ `next.config.ts`, ★ `postcss.config.mjs`, ★ `next-env.d.ts` (generated), ★ `vercel.json`, ✗ `vite.config.ts`. |
| **Required changes** | Install exact `next@16.4.6`, `typescript@6.0.3` (dev), `@tailwindcss/postcss@4.3.5`, `postcss`. Uninstall `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`. Update `dev` / `build` / `preview` scripts; `lint` stays `tsc --noEmit`. Remove `types: ["vite/client"]` from `tsconfig.json`. Accept and review the `tsconfig` edits Next.js makes on first run (plugin entry, `next-env.d.ts` and `.next/types` includes, possibly `jsx`); revert any edit that isn't required. Add `vercel.json` exactly as in D3. **Approval needed to install and remove packages.** |

**Step M2: app shell**

| | |
|---|---|
| **Files affected** | ★ `src/app/layout.tsx`, ★ `src/app/page.tsx`, ★ `src/app/globals.css` (byte-identical copy of `src/index.css`), ✎ `src/App.tsx` (`'use client'` only), ✎ `src/components/ResilientImage.tsx` (F-16, if approved), ✗ `index.html`, ✗ `src/main.tsx`, ✗ `src/index.css`. |
| **Required changes** | As sketched in §2.4. Metadata ported 1:1 from `index.html`; no new tags. Body classes and `<html>` attributes identical. Add `data-scroll-behavior="smooth"` **only** if Next.js 16.4.6 warns about smooth scrolling (F-19); it doesn't affect a single-route app. Confirm the `#root` wrapper criteria (D6). |

**Unit-level details**

| | |
|---|---|
| **Dependencies** | M0 baseline captured; approval for package changes and for the F-16 fix. |
| **Risks** | Peer-dependency conflicts (never use `--force` / `--legacy-peer-deps`; stop and report instead). `tsconfig` auto-edits. R3–R5, R7. |
| **Validation** | 1. `npm ci` from the updated lockfile succeeds with no peer errors. 2. `npm run lint` (`tsc --noEmit`, TS 6.0.3) passes. 3. `npm run build` passes, **the output shows the TypeScript step running (not "config validation" only)**, and `/` is listed as static (○). 4. `git diff` confirms no changes to `public/images/**`, `src/components/**` (except `ResilientImage.tsx`), `src/data/**`, or the read-only QA folders; `globals.css` is byte-identical to the old `src/index.css` (`git diff --no-index` or a hash). 5. `next start`: no hydration warnings or console errors; raw HTML (`curl http://127.0.0.1:3000/`) has the original `<title>` and meta tags, the `<h1>`, the section `<h2>`s and product names. 6. `#root` checks (D6): computed style is a plain block with zero margin, padding and border; `body > #root > div > footer` matches. |
| **Rollback** | Nothing is committed by the implementer. Discard the working-tree changes (`git restore` / `git clean` on the listed paths, with approval) and run `npm ci` to restore the Vite lockfile. After the user commits, `git revert` that commit. |
| **Complexity** | **M** (≈ 0.5–1 day) |

### M3 — Parity verification

| | |
|---|---|
| **Files affected** | New folder `qa/visual-baseline/next-<date>/`: copies of `capture.mjs`, `integration-checks.mjs`, an adapted `compare-to-baseline.mjs` that points `before` at the M0 folder, and a report. **No app files.** |
| **Required changes** | Run against `next start` (production build) and spot-check `next dev`. Compare using §5. Fix **only** parity defects; anything else is logged for M5/M6. If the `#root` wrapper fails D6, remove it and adapt selectors in this new folder only. |
| **Dependencies** | M1+M2; M0 baseline. |
| **Risks** | R4, R6, R8, R10. |
| **Validation** | §5.3 sign-off criteria; the user approves the report. |
| **Rollback** | If parity can't be reached, discard M1+M2 and update this plan with the findings. |
| **Complexity** | **M** (≈ 0.5–1 day) |

### M4 — Vercel preview verification

| | |
|---|---|
| **Files affected** | None. (`vercel.json` already landed in M1+M2.) |
| **Required changes** | After the **user** commits and pushes `feature/nextjs-migration`, inspect the resulting preview deployment. Dashboard settings are not changed. |
| **Dependencies** | M3 sign-off; user push. |
| **Risks** | R2: dashboard Build Command / Output Directory overrides, if any, are unknown (D3). If the build log shows a Vite build or a `dist` output, stop and report. Do not change settings without a separate approval. |
| **Validation** | Build log shows the Next.js framework and `next build`, the TypeScript step running and `/` prerendered. The preview URL passes the M3 QA scripts with the same results (run them with the preview URL as the base URL). Production deployment on the production branch is unchanged and still Vite. CI (F-32) runs when a PR into `staging` / `main` is opened, or by manual dispatch; it must pass unchanged. |
| **Rollback** | Preview deployments don't affect production. If needed, the user reverts or deletes the branch commit. |
| **Complexity** | **S** (≈ 0.25 day) |

**Merge note (D3):** when the approved PR merges into the production branch, `vercel.json` goes with it, and production deployments then build with the Next.js preset. Merge only after M4 passes. Use Vercel's instant rollback to the previous production deployment if anything goes wrong after merge.

### M5 — Cleanup (separate approval required; not part of parity)

Proposed sub-commits, each approved individually:

| Sub-item | Change |
|---|---|
| M5-a | Remove unused dependencies (`@google/genai`, `express`, `@types/express`, `dotenv`, `tsx`, `esbuild`, `autoprefixer`, `motion`, `lucide-react`) |
| M5-b | Rename package to `veron-fashion-store` |
| M5-c | `tsconfig` hygiene: drop `experimentalDecorators`, `useDefineForClassFields`, `allowJs`, `allowImportingTsExtensions`; `@/*` → `./src/*` (`strict` stays off) |
| M5-d | Portable `clean` script (removes `.next`) |
| M5-e | AI Studio files: rewrite `README.md`; drop Gemini entries from `.env.example`; delete `metadata.json` |
| M5-f | Favicon from the existing wordmark SVG; `not-found.tsx` using existing tokens (needs design sign-off) |
| M5-g | ESLint with `eslint-config-next@16.4.6` (works with TS 6.0.3); `no-img-element` disabled for `ResilientImage.tsx`; split scripts into `typecheck` + `lint`; update CI in the same commit |
| M5-h | `'use client'` on each child component file (no output change) |

**Complexity:** **S** (≈ 0.5 day in total). Validation: install, typecheck, build and QA scripts give unchanged results.

### M6 — Optional improvements (deferred; each item reviewed and approved individually)

| ID | Item | Complexity |
|---|---|---|
| M6-a | Structural refactor to §2.2 | M |
| M6-b | Server Component extraction (needs M6-a) | M |
| M6-c | StrictMode-safe Hero updater (F-12) | S |
| M6-d | `next/font` for Playfair / Poppins / Red Hat Mono | M |
| M6-e | Image loading (`loading="lazy"`, `fetchPriority`, maybe `next/image`) | S–M |
| M6-f | SEO extras (`metadataBase`, `og:image`, robots, sitemap, JSON-LD) | S |
| M6-g | Accessibility fixes (focus trap/restore, scroll lock, reduced-motion autoplay) | M |
| M6-h | Easing-token fix (`--ease-*`), which changes animation feel | S |
| M6-i | TypeScript `strict` | S–M |

### Recommended sequence

| Order | Phase | Complexity | Estimate | Gate |
|---|---|---|---|---|
| 1 | M0 fresh baseline | S | 0.25 d | Approval to start |
| 2 | M1 + M2 unit | M | 0.5–1 d | Approval for package changes (+ F-16) |
| 3 | M3 parity verification | M | 0.5–1 d | **User signs off the parity report** |
| 4 | M4 preview verification | S | 0.25 d | User commits + pushes |
| 5 | Merge to production branch | — | — | User decision |
| 6 | M5 cleanup | S | 0.5 d | Separate approval per sub-item |
| 7 | M6 items | S–M each | 0.5–1.5 d each | Individual approval |

---

## 4. Rollback strategy

- **Production is untouched until merge.** The production branch keeps deploying Vite; the Next.js preset only applies to deployments that contain `vercel.json`.
- **Nothing is committed by the implementer.** Before the user commits, rollback is discarding working-tree changes plus `npm ci`. After a commit, it is `git revert`. No tags are created (D4); the reference point is `439a4c4` on `staging`.
- **Visual reference** stays in the read-only `qa/visual-baseline/vite-2026-11-30*/` folders and the new M0 folder.
- **After merge:** Vercel instant rollback to the previous production deployment, then revert the merge on the production branch.
- **Assets:** `public/images/**` and `CREDITS.md` are never modified.

---

## 5. Testing strategy

### 5.1 Existing tests to reuse

There are no unit or e2e frameworks. Reuse the dependency-free Chrome DevTools Protocol scripts, **always copied into a new folder**:

| Script (source: `qa/visual-baseline/vite-2026-11-30-images/`) | Covers | Change needed |
|---|---|---|
| `capture.mjs` | Full-page, section, hover, nav, hero transition and overlay screenshots at 3 viewports; `baseline-data.json` with section heights, text boxes and font metrics, grids, images, fallbacks, overflow, failed requests | None if the `#root` wrapper stays (D6) |
| `integration-checks.mjs` | 43 image checks per viewport (cards, hover layers, modal Front/Detail, lookbook, atelier finishes incl. alpha, search, no remote or failed requests) | Same |
| `compare-to-baseline.mjs` | Structural diff of two `baseline-data.json` files | Point `before` at the M0 folder; extend with text/icon box and pixel comparison |

Optional (needs install approval, not planned): Playwright and axe-core.

### 5.2 Test matrix

| Area | How | Pass criteria |
|---|---|---|
| **Production build** | `npm run build` locally (and CI once a PR exists) | Exit 0; TypeScript step runs with type checking enabled; `/` static |
| **TypeScript** | `npm run lint` (`tsc --noEmit`, TS 6.0.3) | Exit 0 |
| **Lint** | Parity phases: `npm run lint` is the type check. ESLint is M5-g. | As above |
| **Desktop visual regression** (1440×900) | `capture.mjs` vs M0 baseline + pixel diff | Height 7200 px; section heights equal; ≤ 0.1 % pixel difference per section crop (excluding the timing-dependent `00-initial-viewport`); remaining differences explained |
| **Tablet visual regression** (768×1024, touch) | Same | Height 8955 px; same tolerance |
| **Mobile visual regression** (375×812, touch) | Same | Height 10231 px; no horizontal overflow |
| **Hero interactions** | Pause/resume, each tab, prev/next wrap, ~320 ms mid-transition shot, 5.5 s auto-advance, hover pause, 180 ms copy fade | Same screenshots; interval 5.5 s ±100 ms in `next start`; no double advance in `next dev` (R7) |
| **Navigation** | Desktop hover, active section on scroll, mobile menu open/close, wordmark → hero, category links filter + scroll, footer currency select | Same screenshots; `aria-expanded` toggles; prices switch USD / EUR / KRW |
| **Product modals** | Open from card, title, search, lookbook; colour, size, Front/Detail; add to bag; wishlist; Escape and backdrop close | Matches `modal-product*.png`; bag count and toast behave as in Vite |
| **Search** | "trench", "wool", "zzz"; select a result | Same matches; empty-state copy; opens the product modal |
| **Wishlist and bag** | Seeded state, Quick Add, quantity ±, remove, move-to-bag, checkout → confirmation → Account | Same counts and totals in all 3 currencies |
| **Atelier** | Each finish; pointer move, drag, leave | `atelier-finish-*` match; `aria-pressed` correct; alpha preserved |
| **Image loading** | `integration-checks.mjs` + network log | 20/20 loaded, 0 fallbacks, 0 remote requests; only the existing favicon 404; served bytes match `CREDITS.md` hashes |
| **Image fallback (F-16)** | Block one product image with CDP `Network.setBlockedURLs`, reload | Branded placeholder appears (if F-16 approved) |
| **Hydration** | Console capture during load in `next dev` and `next start` | No hydration or React errors |
| **Accessibility** | `Accessibility.getFullAXTree` diff Vite vs Next (page + each overlay); keyboard Tab / Escape pass; Lighthouse a11y | Same roles, names and states; score not lower than Vite |
| **SEO metadata** | `curl` SSR HTML; Lighthouse SEO | Title, description, `og:*`, `twitter:card`, `lang="en"` identical to `index.html`; `<h1>` and `<h2>`s in the raw HTML |
| **Fonts and icons** | Font metrics in `baseline-data.json`; throttled first paint | No metric differences; no raw ligature words after the font loads |
| **CSS output** | Diff built CSS rule sets, Vite vs Next | No missing rules; any extras explained |

### 5.3 Parity sign-off criteria (M3 exit)

1. `npm run lint` and `npm run build` pass, with build-time type checking on.
2. Section heights identical at all three viewports.
3. Pixel differences within tolerance; every remaining difference explained.
4. 43/43 integration checks per viewport.
5. No hydration or console errors.
6. Accessibility tree unchanged.
7. Raw HTML contains the ported metadata and headings.
8. `#root` wrapper decision recorded (D6).
9. User approves the report.

---

## 6. Non-goals for this migration

- No database, authentication, email or payments (Neon, Drizzle, Auth.js, Argon2id, Resend, PayHere).
- No new routes.
- No redesign, and no colour, typography, spacing or animation changes.
- No changes to `public/images/**` or `CREDITS.md`.
- No writes to the read-only QA baseline folders.
- No Vercel dashboard changes; no Git commits, pushes, tags or config changes by the implementer.

---

## 7. Open items

1. **Approval to start M0.**
2. **Approval for the M1+M2 package changes:** install `next@16.4.6`, `typescript@6.0.3`, `@tailwindcss/postcss@4.3.5`, `postcss`; uninstall `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`.
3. **Approval of the `ResilientImage.tsx` parity fix (F-16)**, or acceptance of the fallback behaviour change if it is declined.

---

## 8. M1 + M2 implementation record (2026-11-30)

**Status:** implemented and validated in the repository on `feature/nextjs-migration` @ `439a4c4`. Uncommitted; the user commits manually. M3 not started.

- **Installed:** `next` 16.4.6, `typescript` 6.0.3, `@tailwindcss/postcss` 4.3.5, `postcss` 8.5.34 (exact pins). **Removed:** `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`.
- **Validation:** `npm ci` (183 packages, 0 vulnerabilities), `npm run lint` (`tsc --noEmit`, TS 6.0.3) and `npm run build` all pass. The build log shows `Running TypeScript …` / `Finished TypeScript`, so type checking is active. `/` is prerendered as static.
- **`tsconfig.json`:** Next.js applied `strict: false` (explicit; preserves the previous non-strict behaviour), `incremental`, `include`, the `next` plugin, and the mandatory `esModuleInterop` / `resolveJsonModule`. `vite/client` was removed.
- **`#root` wrapper (D6):** kept. It is a plain block with zero margin, padding and border; page and section heights equal M0 at all three viewports; QA selectors match.
- **CSS:** `src/app/globals.css` is byte-identical to the former `src/index.css`. The compiled CSS has the same 536 rules with identical declarations as the Vite build. The only differences are syntax: `min-width:` vs `width>=` in media queries, and merged `::selection` selectors.
- **Expected framework behaviour (accepted):**
  1. The Next.js Metadata API adds `twitter:title` and `twitter:description`, copied from the page title and description.
  2. React 19 adds `<link rel="preload" as="image">` hints for images rendered on the server. This affects download priority only.
- **Git hygiene:** `tsconfig.tsbuildinfo` (generated by `incremental`) and the M0 PNG folders are excluded through `.git/info/exclude`; `.gitignore` is unchanged.

---

## 9. M5 implementation record (2026-11-30 / 2026-12-01)

**Status:** **M5 complete.** All sub-items M5-a to M5-h are implemented and validated on `feature/nextjs-migration` @ `5fc89f7` (tree identical to `staging` @ `b54ea1f`). The M5-f 404 page was built to the design approved on 2026-12-01. Nothing is committed; the user commits manually. QA evidence is in [`qa/visual-baseline/next-m5-2026-11-30/M5-REPORT.md`](../../qa/visual-baseline/next-m5-2026-11-30/M5-REPORT.md).

- **M5-a:** removed `@google/genai`, `express`, `@types/express`, `dotenv`, `tsx`, `esbuild`, `autoprefixer`, `motion`, `lucide-react`. None of them is imported or referenced by any script or config; each was a top-level package only.
- **M5-b:** package renamed to `veron-fashion-store` (version stays `0.0.0`); the lockfile root matches.
- **M5-c (deviation):** removed `experimentalDecorators`, `useDefineForClassFields` and `allowImportingTsExtensions`; `@/*` now maps to `./src/*`. **`allowJs` was kept.** Next.js 16.4.6 treats it as a *suggested* option (`writeConfigurationDefaults.js`) and writes `allowJs: true` back into `tsconfig.json` on every `next dev` / `next build` when the key is missing (verified). Removing it would make the file change on every build, locally, in CI and on Vercel. `strict` stays `false` (M6-i).
- **M5-d:** `clean` = `node -e "require('node:fs').rmSync('.next', { recursive: true, force: true })"`. Built-in Node only; verified from Git Bash and PowerShell/cmd; idempotent.
- **M5-e:** README rewritten (states clearly that checkout is a frontend demo with no backend, database or payments); `.env.example` cleared of the AI Studio `GEMINI_API_KEY` and `APP_URL` entries (no code reads any env var); `metadata.json` deleted.
- **M5-f:** `src/app/icon.svg` uses the existing wordmark mark (same paths and stroke weights as `Navbar.tsx`), `#252525` on a `#F7F5F0` tile. This removes the `/favicon.ico` 404 recorded in M0 and M3. **`src/app/not-found.tsx`** (approved design, unchanged): a Server Component using `next/link` and existing tokens only. Centred brand lockup linking to `/`; eyebrow "Error 404"; heading "This piece is not in the collection."; the approved supporting copy; a "Return to the Flagship" CTA using the hero primary button classes. No header, footer or animation. The only addition beyond the visual proposal is metadata: title "Page Not Found — VÉRON" (Next.js adds `noindex`). Verified: HTTP 404 for unknown URLs, 51/51 browser checks at 1440, 768 and 375, both home links navigate to the storefront, no console or hydration errors, and the homepage suites re-run unchanged (0 exact diffs vs M3 and M0).
- **M5-g:** `eslint@9.39.5` + `eslint-config-next@16.4.6` (exact pins). ESLint 10 was not used: `eslint-plugin-react`, `eslint-plugin-import` and `eslint-plugin-jsx-a11y` (dependencies of `eslint-config-next`) declare peers only up to ESLint 9. `typescript-eslint@8.74.0` accepts TS 6.0.3. Flat config with the `core-web-vitals` and `typescript` presets; `no-img-element` is off only for `ResilientImage.tsx`. Scripts: `typecheck` = `tsc --noEmit`, `lint` = `eslint . --max-warnings=0`. The CI `verify` job now runs `npm ci` → typecheck → ESLint → build.
- **Lint findings handled with targeted, commented suppressions** (no rule disabled globally):
  1. `layout.tsx`: `no-page-custom-font` ×2. False positive; the rule only bails out for paths containing `pages`, and the root layout is site-wide.
  2. `layout.tsx`: `google-font-display` on Material Symbols. `display=block` is intentional (F-18).
  3. `DrawersAndModals.tsx`: `react-hooks/purity` on `Math.random()`. False positive; it runs only in the submit handler (F-14).
  4. `DrawersAndModals.tsx`: `react-hooks/set-state-in-effect` in `ProductModal`. A real but harmless pattern. **Follow-up:** move the selection reset out of the effect (for example, a `key` on `ProductModal` or adjusting state during render), with QA, as an M6 item.
- **M5-h:** `'use client'` added to all 10 files in `src/components/`. Each uses state, effects, event handlers or `document`.
